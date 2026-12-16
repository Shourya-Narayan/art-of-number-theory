import {
  collection,
  doc,
  documentId,
  getDocFromServer,
  getDocsFromServer,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  startAfter,
  where,
  type DocumentSnapshot,
  type Firestore,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';
import {
  MAX_SYNC_EVENTS_PER_PASS,
  sanitizeLearningEvent,
  type LearningEvent,
} from '../engine/learningHistory';
import { sanitizeLearningEventPayload } from './studyValidation';

export type { LearningEvent };

export interface LearningEventSyncResult {
  syncedIds: string[];
  permissionDenied: boolean;
}

export interface LearningEventSnapshotMetadata {
  fromCache?: boolean;
  hasPendingWrites?: boolean;
}

export interface LearningEventDocSnapshotLike {
  id: string;
  metadata?: LearningEventSnapshotMetadata;
  data: (options?: {
    serverTimestamps?: 'estimate' | 'previous' | 'none';
  }) => Record<string, unknown> | undefined;
}

export interface LearningEventsPageLike<
  TDoc extends LearningEventDocSnapshotLike = LearningEventDocSnapshotLike,
> {
  docs: readonly TDoc[];
  size?: number;
  metadata?: LearningEventSnapshotMetadata;
}

const PAGE_SIZE = 100;
const MAX_ERROR_INSPECT_DEPTH = 4;

function compareAscii(left: string, right: string): number {
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}

function compareLearningEvents(left: LearningEvent, right: LearningEvent): number {
  return left.occurredAtMs - right.occurredAtMs || compareAscii(left.eventId, right.eventId);
}

function textIndicatesPermissionDenied(text: string): boolean {
  const lower = text.toLowerCase();
  return (
    lower.includes('permission-denied') ||
    lower.includes('permission_denied') ||
    lower.includes('missing or insufficient permissions')
  );
}

function codeIndicatesPermissionDenied(code: unknown): boolean {
  if (typeof code !== 'string') return false;
  const normalized = code.trim().toLowerCase().replace(/^firestore\//, '');
  return normalized === 'permission-denied' || normalized === 'permission_denied';
}

function inspectPermissionDenied(error: unknown, seen: Set<unknown>, depth: number): boolean {
  if (!error || depth > MAX_ERROR_INSPECT_DEPTH) return false;
  if (typeof error === 'string') {
    const trimmed = error.trim();
    if (trimmed.startsWith('{')) {
      try {
        const parsed = JSON.parse(trimmed) as unknown;
        if (parsed && typeof parsed === 'object') {
          return inspectPermissionDenied(parsed, seen, depth + 1);
        }
      } catch {
        // Not valid JSON; fall back to substring matching below.
      }
    }
    return textIndicatesPermissionDenied(trimmed);
  }
  if (typeof error !== 'object') return false;
  if (seen.has(error)) return false;
  seen.add(error);

  const record = error as Record<string, unknown>;
  if (codeIndicatesPermissionDenied(record.code)) {
    return true;
  }
  if (record.error !== undefined && inspectPermissionDenied(record.error, seen, depth + 1)) {
    return true;
  }
  if (typeof record.message === 'string' && inspectPermissionDenied(record.message, seen, depth + 1)) {
    return true;
  }
  if (record.cause !== undefined && inspectPermissionDenied(record.cause, seen, depth + 1)) {
    return true;
  }
  return false;
}

/**
 * Detects Firestore permission-denied failures across FirebaseError codes and
 * JSON-wrapped handleFirestoreError messages.
 */
export function isFirestorePermissionDenied(error: unknown): boolean {
  return inspectPermissionDenied(error, new Set<unknown>(), 0);
}

function readLearningEventSnapshot(
  snap: Pick<DocumentSnapshot, 'id' | 'data'> | LearningEventDocSnapshotLike,
  uid: string
): LearningEvent | null {
  const data = snap.data({ serverTimestamps: 'estimate' });
  if (!data) return null;
  const parsed = sanitizeLearningEvent({ ...data, eventId: snap.id }, uid);
  if (!parsed || parsed.ownerId !== uid) return null;
  return parsed;
}

function assertServerConfirmedSnapshot(snapshot: LearningEventsPageLike): void {
  if (snapshot.metadata?.fromCache || snapshot.metadata?.hasPendingWrites) {
    throw new Error(
      'Firestore learningEvents read returned an unconfirmed cache or pending-writes snapshot.'
    );
  }
  for (const docSnap of snapshot.docs) {
    if (docSnap.metadata?.fromCache || docSnap.metadata?.hasPendingWrites) {
      throw new Error(
        'Firestore learningEvents document read returned an unconfirmed cache or pending-writes snapshot.'
      );
    }
  }
}

/**
 * Paginates, server-verifies, validates, and canonically sorts learning events across pages.
 * Rejects any page or document flagged as `fromCache` or `hasPendingWrites` before returning,
 * preventing partial or cache-only snapshots from triggering destructive merges.
 */
export async function readPaginatedLearningEvents<TDoc extends LearningEventDocSnapshotLike>(
  fetchPage: (cursor?: TDoc) => Promise<LearningEventsPageLike<TDoc>>,
  uid: string
): Promise<LearningEvent[]> {
  const byId = new Map<string, LearningEvent>();
  const seenCursorIds = new Set<string>();
  let cursor: TDoc | undefined;

  do {
    const page = await fetchPage(cursor);
    assertServerConfirmedSnapshot(page);
    for (const snap of page.docs) {
      const parsed = readLearningEventSnapshot(snap, uid);
      if (parsed) {
        byId.set(parsed.eventId, parsed);
      }
    }
    const pageSize = typeof page.size === 'number' ? page.size : page.docs.length;
    const nextCursor = pageSize === PAGE_SIZE ? page.docs[page.docs.length - 1] : undefined;
    if (nextCursor) {
      if (seenCursorIds.has(nextCursor.id)) {
        throw new Error('Firestore learningEvents pagination cursor did not advance.');
      }
      seenCursorIds.add(nextCursor.id);
    }
    cursor = nextCursor;
  } while (cursor);

  return Array.from(byId.values()).sort(compareLearningEvents);
}

/**
 * Reads and canonically sorts all server-confirmed learning events for `uid` across paginated queries.
 */
export async function readAllLearningEvents(db: Firestore, uid: string): Promise<LearningEvent[]> {
  const base = query(
    collection(db, 'users', uid, 'learningEvents'),
    where('ownerId', '==', uid),
    orderBy(documentId()),
    limit(PAGE_SIZE)
  );
  return readPaginatedLearningEvents<QueryDocumentSnapshot>(
    (cursor) => getDocsFromServer(cursor ? query(base, startAfter(cursor)) : base),
    uid
  );
}

/**
 * Appends a single sanitized learning event to `/users/{uid}/learningEvents/{eventId}`.
 * Because security rules disallow updates and require an existing document on `get`,
 * retries that hit update denial verify the already-persisted server document for idempotency.
 */
export async function appendLearningEventToFirestore(
  db: Firestore,
  uid: string,
  event: LearningEvent
): Promise<LearningEvent> {
  // Only the explicit guest adoption step can transfer an event to an account.
  if (event.ownerId !== uid || uid === 'incognito' || uid === 'local') {
    throw new Error('Learning event owner does not match the signed-in learner.');
  }
  const clean = sanitizeLearningEventPayload(event);
  const validated = sanitizeLearningEvent(clean, uid);
  if (!validated) {
    throw new Error('Invalid learning event payload.');
  }

  const ref = doc(db, 'users', uid, 'learningEvents', clean.eventId);
  try {
    await setDoc(ref, {
      ...clean,
      itemKey: validated.itemKey,
      createdAt: serverTimestamp(),
    });
    return validated;
  } catch (error) {
    if (isFirestorePermissionDenied(error)) {
      try {
        const existingSnap = await getDocFromServer(ref);
        if (
          !existingSnap.metadata?.fromCache &&
          !existingSnap.metadata?.hasPendingWrites &&
          existingSnap.exists()
        ) {
          const existingEvent = readLearningEventSnapshot(existingSnap, uid);
          if (existingEvent) {
            return existingEvent;
          }
        }
      } catch {
        // Rethrow the original write denial when the document is absent or unreadable.
      }
    }
    throw error;
  }
}

/**
 * Pushes up to `maxEventsPerPass` pending learning events to Firestore.
 * Stops immediately on permission denial so callers can fail soft without disrupting `/progress`,
 * while skipping transient per-event errors so later retries can resume.
 */
export async function syncPendingLearningEventsToFirestore(
  db: Firestore,
  uid: string,
  events: readonly LearningEvent[],
  maxEventsPerPass = MAX_SYNC_EVENTS_PER_PASS
): Promise<LearningEventSyncResult> {
  const safeLimit = Number.isFinite(maxEventsPerPass)
    ? Math.max(0, Math.trunc(maxEventsPerPass))
    : MAX_SYNC_EVENTS_PER_PASS;

  const syncedIds: string[] = [];
  const seenIds = new Set<string>();
  let attempted = 0;

  for (const event of events) {
    if (attempted >= safeLimit) break;
    if (seenIds.has(event.eventId)) continue;
    seenIds.add(event.eventId);
    attempted += 1;

    try {
      const committed = await appendLearningEventToFirestore(db, uid, event);
      syncedIds.push(committed.eventId);
    } catch (error) {
      if (isFirestorePermissionDenied(error)) {
        return { syncedIds, permissionDenied: true };
      }
      // Skip transient single-event errors so later events and subsequent passes can continue.
    }
  }

  return { syncedIds, permissionDenied: false };
}

/**
 * Loads all cloud learning events using the lazily imported app Firestore singleton.
 */
export async function loadAllCloudLearningEvents(uid: string): Promise<LearningEvent[]> {
  const { db, handleFirestoreError, OperationType } = await import('./firebase');
  try {
    return await readAllLearningEvents(db, uid);
  } catch (error) {
    if (isFirestorePermissionDenied(error)) {
      throw error;
    }
    return handleFirestoreError(error, OperationType.LIST, `users/${uid}/learningEvents`);
  }
}

/**
 * Uploads bounded pending learning events using the lazily imported app Firestore singleton.
 */
export async function pushPendingCloudLearningEvents(
  uid: string,
  events: readonly LearningEvent[],
  maxEventsPerPass = MAX_SYNC_EVENTS_PER_PASS
): Promise<LearningEventSyncResult> {
  const { db, handleFirestoreError, OperationType } = await import('./firebase');
  try {
    return await syncPendingLearningEventsToFirestore(db, uid, events, maxEventsPerPass);
  } catch (error) {
    if (isFirestorePermissionDenied(error)) {
      return { syncedIds: [], permissionDenied: true };
    }
    return handleFirestoreError(error, OperationType.WRITE, `users/${uid}/learningEvents`);
  }
}
