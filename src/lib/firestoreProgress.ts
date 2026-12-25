import {
  collection,
  doc,
  documentId,
  getDocFromServer,
  getDocsFromServer,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  startAfter,
  where,
  type Firestore,
  type QueryDocumentSnapshot,
  type Timestamp,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import {
  sanitizeProgressPayload,
  sanitizeUserProfilePayload,
  toSafeItemKey,
  type ChatModelId,
  type ProgressStatus,
  type TutorRoleId,
} from './studyValidation';

export interface UserProfileDoc {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  preferredModel: ChatModelId;
  preferredRole: TutorRoleId;
  theme: 'light' | 'dark';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface ProofProgressDoc {
  itemKey: string;
  ownerId: string;
  chapter: number;
  itemId: string;
  badge: string;
  title: string;
  status: ProgressStatus;
  bookmarked: boolean;
  note: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export type ProfileDefaults = Pick<UserProfileDoc, 'preferredModel' | 'preferredRole' | 'theme'>;
export type ProgressItem = { chapter: number; id: string; badge: string; title: string };
export type ProgressChanges = Partial<Pick<ProofProgressDoc, 'status' | 'bookmarked' | 'note'>>;

export function ensureProfile(
  db: Firestore,
  user: Pick<User, 'uid' | 'displayName' | 'email' | 'photoURL'>,
  defaults: ProfileDefaults
): Promise<UserProfileDoc> {
  const ref = doc(db, 'users', user.uid);
  return runTransaction(db, async (transaction) => {
    const snap = await transaction.get(ref);
    if (snap.exists()) return snap.data() as UserProfileDoc;

    const profile = sanitizeUserProfilePayload({
      uid: user.uid,
      displayName: user.displayName || user.email?.split('@')[0] || 'Number Theorist',
      email: user.email || `${user.uid}@users.local`,
      photoURL: user.photoURL || undefined,
      ...defaults,
    });
    transaction.set(ref, {
      ...profile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return profile;
  });
}

export interface SnapshotAuthorityMetadata {
  fromCache?: boolean;
  hasPendingWrites?: boolean;
}

export interface AuthoritativeProgressSnapshot {
  id: string;
  metadata?: SnapshotAuthorityMetadata;
  data: () => Record<string, unknown>;
}

export interface AuthoritativeProgressPage<
  TDoc extends AuthoritativeProgressSnapshot = AuthoritativeProgressSnapshot,
> {
  metadata?: SnapshotAuthorityMetadata;
  docs: readonly TDoc[];
  size: number;
}

export interface ReadAllProgressOptions<
  TDoc extends AuthoritativeProgressSnapshot = AuthoritativeProgressSnapshot,
> {
  pageSize?: number;
  fetchPage?: (cursor: TDoc | undefined, pageSize: number) => Promise<AuthoritativeProgressPage<TDoc>>;
}

function assertAuthoritativeSnapshot(
  metadata: SnapshotAuthorityMetadata | undefined,
  context: string
): void {
  if (metadata?.fromCache) {
    throw new Error(`Rejected cache-only Firestore ${context} snapshot.`);
  }
  if (metadata?.hasPendingWrites) {
    throw new Error(`Rejected Firestore ${context} snapshot with pending writes.`);
  }
}

function readMillis(value: unknown): number {
  if (!value || typeof value !== 'object') {
    throw new Error('Incomplete server progress timestamp.');
  }
  const maybeTs = value as { toMillis?: unknown };
  if (typeof maybeTs.toMillis !== 'function') {
    throw new Error('Incomplete server progress timestamp.');
  }
  const ms = (maybeTs.toMillis as () => number)();
  if (typeof ms !== 'number' || !Number.isFinite(ms)) {
    throw new Error('Invalid server progress timestamp.');
  }
  return ms;
}

const VALID_PROGRESS_STATUSES = new Set<ProgressStatus>(['in_progress', 'mastered', 'bookmarked']);

function readProgress(snap: AuthoritativeProgressSnapshot, expectedUid?: string): ProofProgressDoc {
  assertAuthoritativeSnapshot(snap.metadata, 'progress document');
  const data = snap.data();
  if (!data || typeof data !== 'object') {
    throw new Error('Missing Firestore progress document payload.');
  }
  if (typeof data.ownerId !== 'string' || !data.ownerId.trim()) {
    throw new Error('Invalid Firestore progress document owner.');
  }
  if (expectedUid && data.ownerId !== expectedUid) {
    throw new Error('Rejected Firestore progress snapshot for a different owner.');
  }
  if (
    typeof data.chapter !== 'number' ||
    !Number.isInteger(data.chapter) ||
    data.chapter < 1 ||
    data.chapter > 12 ||
    typeof data.itemId !== 'string' ||
    typeof data.badge !== 'string' ||
    typeof data.title !== 'string' ||
    typeof data.status !== 'string' ||
    !VALID_PROGRESS_STATUSES.has(data.status as ProgressStatus) ||
    typeof data.bookmarked !== 'boolean' ||
    typeof data.note !== 'string'
  ) {
    throw new Error('Invalid Firestore progress document fields.');
  }
  const createdAtMs = readMillis(data.createdAt);
  const updatedAtMs = readMillis(data.updatedAt);
  return {
    itemKey: snap.id,
    ownerId: data.ownerId,
    chapter: data.chapter,
    itemId: data.itemId,
    badge: data.badge,
    title: data.title,
    status: data.status as ProgressStatus,
    bookmarked: data.bookmarked,
    note: data.note,
    createdAtMs,
    updatedAtMs,
  };
}

const PAGE_SIZE = 100;

async function paginateProgress<TDoc extends AuthoritativeProgressSnapshot>(
  uid: string,
  pageSize: number,
  fetchPage: (cursor: TDoc | undefined, limitCount: number) => Promise<AuthoritativeProgressPage<TDoc>>
): Promise<Record<string, ProofProgressDoc>> {
  const progress: Record<string, ProofProgressDoc> = Object.create(null);
  const seenCursorIds = new Set<string>();
  let cursor: TDoc | undefined;
  do {
    const page = await fetchPage(cursor, pageSize);
    assertAuthoritativeSnapshot(page.metadata, 'progress query');
    for (const snap of page.docs) {
      progress[snap.id] = readProgress(snap, uid);
    }
    const actualSize = typeof page.size === 'number' ? page.size : page.docs.length;
    const nextCursor =
      actualSize === pageSize && page.docs.length > 0 ? page.docs[page.docs.length - 1] : undefined;
    if (nextCursor) {
      if (seenCursorIds.has(nextCursor.id)) {
        throw new Error('Firestore progress pagination cursor did not advance.');
      }
      seenCursorIds.add(nextCursor.id);
    }
    cursor = nextCursor;
  } while (cursor);
  return progress;
}

export async function readAllProgress<
  TDoc extends AuthoritativeProgressSnapshot = AuthoritativeProgressSnapshot,
>(
  db: Firestore,
  uid: string,
  options?: ReadAllProgressOptions<TDoc>
): Promise<Record<string, ProofProgressDoc>> {
  const pageSize = options?.pageSize && options.pageSize > 0 ? Math.trunc(options.pageSize) : PAGE_SIZE;
  if (options?.fetchPage) {
    return paginateProgress(uid, pageSize, options.fetchPage);
  }
  return paginateProgress<QueryDocumentSnapshot>(uid, pageSize, async (cursor, limitCount) => {
    const base = query(
      collection(db, 'users', uid, 'progress'),
      where('ownerId', '==', uid),
      orderBy(documentId()),
      limit(limitCount)
    );
    return getDocsFromServer(cursor ? query(base, startAfter(cursor)) : base);
  });
}

export async function writeProgress(
  db: Firestore,
  uid: string,
  item: ProgressItem,
  changes: ProgressChanges
): Promise<ProofProgressDoc> {
  const itemKey = toSafeItemKey(item.chapter, item.id);
  const ref = doc(db, 'users', uid, 'progress', itemKey);
  await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(ref);
    const previous = snap.data();
    const clean = sanitizeProgressPayload({
      ownerId: uid,
      chapter: item.chapter,
      itemId: item.id,
      badge: item.badge,
      title: item.title,
      status: changes.status ?? previous?.status ?? 'in_progress',
      bookmarked: changes.bookmarked ?? previous?.bookmarked ?? false,
      note: changes.note ?? previous?.note ?? '',
    });
    if (previous) {
      if (previous.ownerId && previous.ownerId !== uid) {
        throw new Error('This progress key belongs to a different owner.');
      }
      if (previous.chapter !== clean.chapter || previous.itemId !== clean.itemId) {
        throw new Error('This progress key belongs to a different proof.');
      }
      transaction.update(ref, {
        badge: clean.badge,
        title: clean.title,
        status: clean.status,
        bookmarked: clean.bookmarked,
        note: clean.note,
        updatedAt: serverTimestamp(),
      });
    } else {
      transaction.set(ref, {
        ...clean,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  });
  // Server timestamps are resolved after the transaction commits.
  const saved = await getDocFromServer(ref);
  assertAuthoritativeSnapshot(saved.metadata, 'saved progress');
  if (!saved.exists()) throw new Error('The saved progress was deleted.');
  return readProgress(saved, uid);
}
