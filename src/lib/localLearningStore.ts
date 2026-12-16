import type { ContentId } from '../data/contentIdentity';
import {
  appendLearningEventToEnvelope,
  compactLearningEvents,
  createEmptyLearningHistoryEnvelope,
  MAX_LOCAL_LEARNING_EVENTS,
  mergeLearningHistories,
  normalizeLearningHistoryEnvelope,
  reduceLearningHistory,
  type ArchivedItemRollup,
  type ItemLearningSummary,
  type LearningEvent,
  type LearningEventInput,
  type LocalLearningHistoryEnvelope,
} from '../engine/learningHistory';
import type { StorageLike } from './localStudyStore';

export const LOCAL_LEARNING_HISTORY_STORAGE_KEY = 'aont:learning-history:v1';
export const LOCAL_LEARNING_HISTORY_GUEST_KEY = 'aont:learning-history:v2:guest';
export const LOCAL_LEARNING_HISTORY_UID_KEY_PREFIX = 'aont:learning-history:v2:uid:';

const QUOTA_COMPACTION_TIERS = [750, 250, 50] as const;
const OWNER_ID_PATTERN = /^[a-zA-Z0-9_-]{1,128}$/;

export {
  MAX_LOCAL_LEARNING_EVENTS,
  mergeLearningHistories,
  type ItemLearningSummary,
  type LearningEvent,
  type LearningEventInput,
  type LocalLearningHistoryEnvelope,
  type StorageLike,
};

function compareAscii(left: string, right: string): number {
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function normalizeStorageOwnerId(ownerId?: string | null): string {
  if (typeof ownerId !== 'string') return 'local';
  const trimmed = ownerId.trim();
  if (!trimmed || !OWNER_ID_PATTERN.test(trimmed)) return 'local';
  return trimmed;
}

function isUserUid(ownerId?: string | null): ownerId is string {
  if (typeof ownerId !== 'string') return false;
  const trimmed = ownerId.trim();
  return (
    Boolean(trimmed) &&
    trimmed !== 'local' &&
    trimmed !== 'incognito' &&
    OWNER_ID_PATTERN.test(trimmed)
  );
}

/**
 * Returns the durable storage key for a given owner (`'local'` for Guest, per-UID key for
 * signed-in accounts), or `null` for memory-only `'incognito'` mode.
 */
export function getLearningHistoryStorageKey(ownerId = 'local'): string | null {
  const normalized = normalizeStorageOwnerId(ownerId);
  if (normalized === 'incognito') return null;
  if (normalized === 'local') return LOCAL_LEARNING_HISTORY_GUEST_KEY;
  return `${LOCAL_LEARNING_HISTORY_UID_KEY_PREFIX}${normalized}`;
}

function getBrowserStorage(override?: StorageLike | null): StorageLike | null {
  if (override !== undefined) return override;
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
}

function tryRemoveItem(store: StorageLike, key: string): void {
  try {
    store.removeItem(key);
  } catch {
    // Some storage adapters allow replacing a value but refuse removal.
    // An empty value cannot be reclaimed as guest work on the next sign-in.
    try { store.setItem(key, ''); } catch { /* Storage is now read-only. */ }
  }
}

function isEnvelopeEmpty(envelope: LocalLearningHistoryEnvelope): boolean {
  return (
    envelope.events.length === 0 &&
    Object.keys(envelope.archivedRollups).length === 0 &&
    Object.keys(envelope.unsyncedRollups ?? {}).length === 0
  );
}

function compactEnvelopeToLimit(
  envelope: LocalLearningHistoryEnvelope,
  maxEvents: number
): LocalLearningHistoryEnvelope {
  if (envelope.events.length <= maxEvents) {
    return envelope;
  }
  const compacted = compactLearningEvents(
    envelope.events,
    envelope.archivedRollups,
    maxEvents,
    {
      protectedIds: new Set(envelope.pendingUploadIds),
      unsyncedRollups: envelope.unsyncedRollups,
    }
  );
  const retainedIds = new Set(compacted.events.map((ev) => ev.eventId));
  return {
    schemaVersion: envelope.schemaVersion,
    ownerId: envelope.ownerId,
    events: compacted.events,
    archivedRollups: compacted.archivedRollups,
    unsyncedRollups: compacted.unsyncedRollups,
    pendingUploadIds: envelope.pendingUploadIds.filter((id) => retainedIds.has(id)),
    lastSyncedAtMs: envelope.lastSyncedAtMs,
  };
}

function isCandidateNewer(
  candidateAtMs: number | null,
  candidateEventId: string | undefined,
  currentAtMs: number | null,
  currentEventId: string | undefined
): boolean {
  if (candidateAtMs === null) return false;
  if (currentAtMs === null) return true;
  if (candidateAtMs > currentAtMs) return true;
  if (candidateAtMs < currentAtMs) return false;
  if (candidateEventId !== undefined && currentEventId !== undefined) {
    return compareAscii(candidateEventId, currentEventId) >= 0;
  }
  return candidateEventId !== undefined && currentEventId === undefined;
}

function mergeArchivedItemRollups(
  left: ArchivedItemRollup,
  right: ArchivedItemRollup
): ArchivedItemRollup {
  const useRightQc =
    right.lastQuickCheckCorrect !== null &&
    right.lastQuickCheckAtMs !== null &&
    (left.lastQuickCheckCorrect === null ||
      isCandidateNewer(
        right.lastQuickCheckAtMs,
        right.lastQuickCheckEventId,
        left.lastQuickCheckAtMs,
        left.lastQuickCheckEventId
      ));

  const useRightAttempt =
    right.lastAttemptOutcome !== null &&
    (left.lastAttemptOutcome === null ||
      isCandidateNewer(
        right.lastAttemptAtMs,
        right.lastAttemptEventId,
        left.lastAttemptAtMs,
        left.lastAttemptEventId
      ));

  const useRightConfidence =
    right.latestConfidence !== null &&
    right.latestConfidenceAtMs !== null &&
    (left.latestConfidence === null ||
      isCandidateNewer(
        right.latestConfidenceAtMs,
        right.lastConfidenceEventId,
        left.latestConfidenceAtMs,
        left.lastConfidenceEventId
      ));

  const firstSeenAtMs =
    left.firstSeenAtMs !== null && right.firstSeenAtMs !== null
      ? Math.min(left.firstSeenAtMs, right.firstSeenAtMs)
      : left.firstSeenAtMs ?? right.firstSeenAtMs;

  const lastActivityAtMs =
    left.lastActivityAtMs !== null && right.lastActivityAtMs !== null
      ? Math.max(left.lastActivityAtMs, right.lastActivityAtMs)
      : left.lastActivityAtMs ?? right.lastActivityAtMs;

  const lastIndependentSolveAtMs =
    left.lastIndependentSolveAtMs !== null && right.lastIndependentSolveAtMs !== null
      ? Math.max(left.lastIndependentSolveAtMs, right.lastIndependentSolveAtMs)
      : left.lastIndependentSolveAtMs ?? right.lastIndependentSolveAtMs;

  const merged: ArchivedItemRollup = {
    contentId: left.contentId,
    visitCount: left.visitCount + right.visitCount,
    lastStudyVisitAtMs: Math.max(left.lastStudyVisitAtMs ?? 0, right.lastStudyVisitAtMs ?? 0) || null,
    totalStudySec: left.totalStudySec + right.totalStudySec,
    quickCheckFirstAttempts: left.quickCheckFirstAttempts + right.quickCheckFirstAttempts,
    quickCheckFirstCorrect: left.quickCheckFirstCorrect + right.quickCheckFirstCorrect,
    lastQuickCheckCorrect: useRightQc ? right.lastQuickCheckCorrect : left.lastQuickCheckCorrect,
    lastQuickCheckAtMs: useRightQc ? right.lastQuickCheckAtMs : left.lastQuickCheckAtMs,
    practiceAttempts: left.practiceAttempts + right.practiceAttempts,
    independentSolves: left.independentSolves + right.independentSolves,
    hintedSolves: left.hintedSolves + right.hintedSolves,
    revealedAttempts: left.revealedAttempts + right.revealedAttempts,
    skippedAttempts: left.skippedAttempts + right.skippedAttempts,
    lastAttemptOutcome: useRightAttempt ? right.lastAttemptOutcome : left.lastAttemptOutcome,
    lastAttemptAtMs: useRightAttempt ? right.lastAttemptAtMs : left.lastAttemptAtMs,
    lastIndependentSolveAtMs,
    latestConfidence: useRightConfidence ? right.latestConfidence : left.latestConfidence,
    latestConfidenceAtMs: useRightConfidence ? right.latestConfidenceAtMs : left.latestConfidenceAtMs,
    firstSeenAtMs,
    lastActivityAtMs,
    distinctDayKeys: Array.from(
      new Set([...left.distinctDayKeys, ...right.distinctDayKeys])
    ).sort(compareAscii),
  };

  const qcEventId = useRightQc ? right.lastQuickCheckEventId : left.lastQuickCheckEventId;
  if (qcEventId !== undefined) merged.lastQuickCheckEventId = qcEventId;

  const attemptEventId = useRightAttempt ? right.lastAttemptEventId : left.lastAttemptEventId;
  if (attemptEventId !== undefined) merged.lastAttemptEventId = attemptEventId;

  const confidenceEventId = useRightConfidence
    ? right.lastConfidenceEventId
    : left.lastConfidenceEventId;
  if (confidenceEventId !== undefined) merged.lastConfidenceEventId = confidenceEventId;

  return merged;
}

function mergeArchivedRollupsRecords(
  left?: Record<ContentId, ArchivedItemRollup>,
  right?: Record<ContentId, ArchivedItemRollup>
): Record<ContentId, ArchivedItemRollup> {
  const result: Record<ContentId, ArchivedItemRollup> = {};
  if (left) {
    for (const [key, value] of Object.entries(left) as Array<[ContentId, ArchivedItemRollup]>) {
      if (value) result[key] = value;
    }
  }
  if (right) {
    for (const [key, value] of Object.entries(right) as Array<[ContentId, ArchivedItemRollup]>) {
      if (!value) continue;
      const existing = result[key] as ArchivedItemRollup | undefined;
      result[key] = existing ? mergeArchivedItemRollups(existing, value) : value;
    }
  }
  return result;
}

function mergeSameOwnerRollupMaps(
  left: Partial<Record<ContentId, ArchivedItemRollup>> | undefined,
  right: Partial<Record<ContentId, ArchivedItemRollup>> | undefined
): Partial<Record<ContentId, ArchivedItemRollup>> {
  const result: Partial<Record<ContentId, ArchivedItemRollup>> = {};
  if (left) {
    for (const [key, value] of Object.entries(left) as Array<[ContentId, ArchivedItemRollup]>) {
      if (value) result[key] = value;
    }
  }
  if (right) {
    for (const [key, value] of Object.entries(right) as Array<[ContentId, ArchivedItemRollup]>) {
      if (!value) continue;
      const existing = result[key] as ArchivedItemRollup | undefined;
      if (!existing) {
        result[key] = value;
      } else {
        // Same-owner snapshots share history: keep the richer / newer rollup without summing twice.
        const valueActions =
          value.visitCount + value.quickCheckFirstAttempts + value.practiceAttempts;
        const existingActions =
          existing.visitCount + existing.quickCheckFirstAttempts + existing.practiceAttempts;
        const rightRicher =
          valueActions > existingActions ||
          (valueActions === existingActions && value.totalStudySec > existing.totalStudySec) ||
          (valueActions === existingActions &&
            value.totalStudySec === existing.totalStudySec &&
            (value.lastActivityAtMs ?? 0) > (existing.lastActivityAtMs ?? 0));
        if (rightRicher) {
          result[key] = value;
        }
      }
    }
  }
  return result;
}

function scopeEnvelopeToOwner(
  raw: unknown,
  targetOwnerId: string,
  options?: { adoptLocalEvents?: boolean; strictOwnerMatch?: boolean }
): LocalLearningHistoryEnvelope | null {
  if (!isPlainObject(raw)) return null;
  if (raw.schemaVersion !== undefined && raw.schemaVersion !== 1) return null;

  const rawOwner =
    typeof raw.ownerId === 'string' && OWNER_ID_PATTERN.test(raw.ownerId.trim())
      ? raw.ownerId.trim()
      : 'local';

  if (rawOwner === 'incognito') return null;
  if (rawOwner !== 'local' && rawOwner !== targetOwnerId) {
    return null;
  }
  if (options?.strictOwnerMatch && rawOwner !== targetOwnerId) {
    return null;
  }

  const normalized = normalizeLearningHistoryEnvelope(raw, targetOwnerId);
  const adoptLocal = Boolean(options?.adoptLocalEvents && targetOwnerId !== 'local');
  let changed = normalized.ownerId !== targetOwnerId;
  const scopedEvents: LearningEvent[] = [];

  for (const ev of normalized.events) {
    if (ev.ownerId === targetOwnerId) {
      scopedEvents.push(ev);
    } else if (adoptLocal && ev.ownerId === 'local') {
      scopedEvents.push({ ...ev, ownerId: targetOwnerId });
      changed = true;
    } else {
      changed = true;
    }
  }

  if (!changed) {
    return normalized;
  }

  const retainedIds = new Set(scopedEvents.map((ev) => ev.eventId));
  const pendingUploadIds = normalized.pendingUploadIds.filter((id) => retainedIds.has(id));

  return {
    ...normalized,
    ownerId: targetOwnerId,
    events: scopedEvents,
    pendingUploadIds,
  };
}

function mergeSameOwnerEnvelopes(
  existing: LocalLearningHistoryEnvelope,
  incoming: LocalLearningHistoryEnvelope,
  ownerId: string,
  options?: {
    markIncomingPending?: boolean;
    promoteIncomingArchivedToUnsynced?: boolean;
    maxEvents?: number;
  }
): LocalLearningHistoryEnvelope {
  const byId = new Map<string, LearningEvent>();
  for (const ev of existing.events) {
    if (ev.ownerId === ownerId && !byId.has(ev.eventId)) {
      byId.set(ev.eventId, ev);
    }
  }

  const existingIds = new Set(byId.keys());
  const incomingAcceptedIds: string[] = [];
  for (const ev of incoming.events) {
    if (ev.ownerId !== ownerId && !(ownerId !== 'local' && ev.ownerId === 'local')) {
      continue;
    }
    const prepared = ev.ownerId === ownerId ? ev : { ...ev, ownerId };
    if (!byId.has(prepared.eventId)) {
      byId.set(prepared.eventId, prepared);
      if (!existingIds.has(prepared.eventId)) {
        incomingAcceptedIds.push(prepared.eventId);
      }
    }
  }

  const pendingSet = new Set<string>();
  const pendingUploadIds: string[] = [];
  const addPending = (id: string) => {
    if (byId.has(id) && !pendingSet.has(id)) {
      pendingSet.add(id);
      pendingUploadIds.push(id);
    }
  };

  for (const id of existing.pendingUploadIds) addPending(id);
  for (const id of incoming.pendingUploadIds) addPending(id);
  if (options?.markIncomingPending) {
    for (const id of incomingAcceptedIds) addPending(id);
  }

  const incomingUnsynced =
    Object.keys(incoming.unsyncedRollups ?? {}).length > 0
      ? incoming.unsyncedRollups
      : options?.promoteIncomingArchivedToUnsynced
        ? incoming.archivedRollups
        : undefined;

  const lastSyncedAtMs =
    existing.lastSyncedAtMs !== null && incoming.lastSyncedAtMs !== null
      ? Math.max(existing.lastSyncedAtMs, incoming.lastSyncedAtMs)
      : existing.lastSyncedAtMs ?? incoming.lastSyncedAtMs ?? null;

  const combined = normalizeLearningHistoryEnvelope(
    {
      schemaVersion: 1,
      ownerId,
      events: Array.from(byId.values()),
      archivedRollups: mergeArchivedRollupsRecords(
        existing.archivedRollups,
        incoming.archivedRollups
      ),
      unsyncedRollups: mergeArchivedRollupsRecords(
        existing.unsyncedRollups,
        incomingUnsynced
      ),
      pendingUploadIds,
      lastSyncedAtMs,
    },
    ownerId
  );

  return compactEnvelopeToLimit(combined, options?.maxEvents ?? MAX_LOCAL_LEARNING_EVENTS);
}

function readV2Envelope(store: StorageLike, ownerId: string): LocalLearningHistoryEnvelope | null {
  const key = getLearningHistoryStorageKey(ownerId);
  if (!key) return null;
  try {
    const raw = store.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    return scopeEnvelopeToOwner(parsed, ownerId, { strictOwnerMatch: true });
  } catch {
    return null;
  }
}

function trySaveEnvelopeToKey(
  store: StorageLike,
  ownerId: string,
  envelope: LocalLearningHistoryEnvelope,
  maxEvents = MAX_LOCAL_LEARNING_EVENTS,
  alreadyNormalized = false
): { envelope: LocalLearningHistoryEnvelope; saved: boolean } {
  const normalized = compactEnvelopeToLimit(
    alreadyNormalized ? envelope : normalizeLearningHistoryEnvelope(envelope, ownerId),
    maxEvents
  );
  const key = getLearningHistoryStorageKey(ownerId);
  if (!key) {
    return { envelope: normalized, saved: false };
  }

  try {
    store.setItem(key, JSON.stringify(normalized));
    return { envelope: normalized, saved: true };
  } catch {
    let working = normalized;
    for (const tier of QUOTA_COMPACTION_TIERS) {
      if (working.events.length <= tier) {
        continue;
      }
      working = compactEnvelopeToLimit(working, tier);
      try {
        store.setItem(key, JSON.stringify(working));
        return { envelope: working, saved: true };
      } catch {
        // Continue trying tighter compaction tiers before falling back cleanly
      }
    }
    return { envelope: normalized, saved: false };
  }
}

function extractLegacySliceForOwner(
  rawParsed: unknown,
  targetOwnerId: string
): LocalLearningHistoryEnvelope | null {
  if (!isPlainObject(rawParsed)) return null;
  if (rawParsed.schemaVersion !== undefined && rawParsed.schemaVersion !== 1) return null;

  const rawOwner =
    typeof rawParsed.ownerId === 'string' && OWNER_ID_PATTERN.test(rawParsed.ownerId.trim())
      ? rawParsed.ownerId.trim()
      : 'local';

  if (rawOwner === 'incognito') return null;

  const normalized = normalizeLearningHistoryEnvelope(rawParsed, rawOwner);

  if (isUserUid(rawOwner)) {
    if (targetOwnerId !== rawOwner) return null;
    return scopeEnvelopeToOwner(rawParsed, rawOwner, { adoptLocalEvents: true });
  }

  // Legacy envelope had ownerId === 'local' (or omitted).
  if (targetOwnerId === 'local') {
    const guestEvents = normalized.events.filter((ev) => ev.ownerId === 'local');
    const hasForeignEvents = normalized.events.some((ev) => isUserUid(ev.ownerId));
    const retainedIds = new Set(guestEvents.map((ev) => ev.eventId));
    const hasGuestRollups =
      !hasForeignEvents &&
      (Object.keys(normalized.archivedRollups).length > 0 ||
        Object.keys(normalized.unsyncedRollups ?? {}).length > 0);
    if (guestEvents.length === 0 && !hasGuestRollups) {
      return null;
    }
    return normalizeLearningHistoryEnvelope(
      {
        schemaVersion: 1,
        ownerId: 'local',
        events: guestEvents,
        archivedRollups: hasForeignEvents ? {} : normalized.archivedRollups,
        unsyncedRollups: hasForeignEvents ? {} : normalized.unsyncedRollups,
        pendingUploadIds: normalized.pendingUploadIds.filter((id) => retainedIds.has(id)),
        lastSyncedAtMs: hasForeignEvents ? null : normalized.lastSyncedAtMs,
      },
      'local'
    );
  }

  const uidEvents = normalized.events.filter((ev) => ev.ownerId === targetOwnerId);
  if (uidEvents.length === 0) return null;
  const retainedIds = new Set(uidEvents.map((ev) => ev.eventId));
  return normalizeLearningHistoryEnvelope(
    {
      schemaVersion: 1,
      ownerId: targetOwnerId,
      events: uidEvents,
      archivedRollups: {},
      unsyncedRollups: {},
      pendingUploadIds: normalized.pendingUploadIds.filter((id) => retainedIds.has(id)),
      lastSyncedAtMs: null,
    },
    targetOwnerId
  );
}

/**
 * Safely migrates a legacy v1 envelope at `LOCAL_LEARNING_HISTORY_STORAGE_KEY` into
 * isolated durable v2 storage keys (per-UID and Guest), removing the legacy key only after
 * every non-empty target write succeeds.
 */
export function migrateLegacyLearningHistory(storage?: StorageLike | null): boolean {
  const store = getBrowserStorage(storage);
  if (!store) return false;

  let raw: string | null = null;
  try {
    raw = store.getItem(LOCAL_LEARNING_HISTORY_STORAGE_KEY);
  } catch {
    return false;
  }
  if (!raw) return false;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw) as unknown;
  } catch {
    return false;
  }

  if (!isPlainObject(parsed)) return false;
  if (parsed.schemaVersion !== undefined && parsed.schemaVersion !== 1) return false;

  const rawOwner =
    typeof parsed.ownerId === 'string' && OWNER_ID_PATTERN.test(parsed.ownerId.trim())
      ? parsed.ownerId.trim()
      : 'local';

  if (rawOwner === 'incognito') {
    tryRemoveItem(store, LOCAL_LEARNING_HISTORY_STORAGE_KEY);
    return true;
  }

  const normalized = normalizeLearningHistoryEnvelope(parsed, rawOwner);
  const targets = new Map<string, LocalLearningHistoryEnvelope>();

  if (isUserUid(rawOwner)) {
    const userSlice = extractLegacySliceForOwner(parsed, rawOwner);
    if (userSlice && !isEnvelopeEmpty(userSlice)) {
      targets.set(rawOwner, userSlice);
    }
  } else {
    const uidSet = new Set<string>();
    for (const ev of normalized.events) {
      if (isUserUid(ev.ownerId)) {
        uidSet.add(ev.ownerId);
      }
    }
    for (const uid of uidSet) {
      const uidSlice = extractLegacySliceForOwner(parsed, uid);
      if (uidSlice && !isEnvelopeEmpty(uidSlice)) {
        targets.set(uid, uidSlice);
      }
    }
    // Stage the guest slice last so an interrupted migration cannot expose it
    // for adoption while a signed-in slice still awaits durable storage.
    const guestSlice = extractLegacySliceForOwner(parsed, 'local');
    if (guestSlice && !isEnvelopeEmpty(guestSlice)) targets.set('local', guestSlice);
  }

  if (targets.size === 0) {
    tryRemoveItem(store, LOCAL_LEARNING_HISTORY_STORAGE_KEY);
    return true;
  }

  for (const [ownerId, slice] of targets) {
    const existingV2 = readV2Envelope(store, ownerId);
    const toWrite =
      existingV2 && !isEnvelopeEmpty(existingV2)
        ? mergeSameOwnerEnvelopes(existingV2, slice, ownerId)
        : slice;
    const { saved } = trySaveEnvelopeToKey(store, ownerId, toWrite);
    if (!saved) {
      return false;
    }
  }

  tryRemoveItem(store, LOCAL_LEARNING_HISTORY_STORAGE_KEY);
  return true;
}

/**
 * Read-only owner-scoped load for render paths. Never mutates or deletes browser storage.
 */
export function peekLocalLearningHistory(
  storage?: StorageLike | null,
  ownerId = 'local'
): LocalLearningHistoryEnvelope {
  const targetOwner = normalizeStorageOwnerId(ownerId);
  if (targetOwner === 'incognito') {
    return createEmptyLearningHistoryEnvelope('incognito');
  }

  const store = getBrowserStorage(storage);
  if (!store) {
    return createEmptyLearningHistoryEnvelope(targetOwner);
  }

  const v2Env = readV2Envelope(store, targetOwner);
  let legacySlice: LocalLearningHistoryEnvelope | null = null;
  try {
    const rawV1 = store.getItem(LOCAL_LEARNING_HISTORY_STORAGE_KEY);
    if (rawV1) {
      const parsedV1 = JSON.parse(rawV1) as unknown;
      legacySlice = extractLegacySliceForOwner(parsedV1, targetOwner);
    }
  } catch {
    legacySlice = null;
  }

  if (v2Env && legacySlice && !isEnvelopeEmpty(legacySlice)) {
    return mergeSameOwnerEnvelopes(v2Env, legacySlice, targetOwner);
  }
  if (v2Env) return v2Env;
  if (legacySlice) return legacySlice;
  return createEmptyLearningHistoryEnvelope(targetOwner);
}

/**
 * Loads sanitized, strictly owner-isolated local learning history from durable per-owner
 * browser storage, migrating any legacy v1 envelope safely first.
 * Returns a fresh empty envelope for `ownerId` on missing, corrupt, foreign, or Incognito access.
 */
export function loadLocalLearningHistory(
  storage?: StorageLike | null,
  ownerId = 'local'
): LocalLearningHistoryEnvelope {
  const targetOwner = normalizeStorageOwnerId(ownerId);
  if (targetOwner === 'incognito') {
    return createEmptyLearningHistoryEnvelope('incognito');
  }

  const store = getBrowserStorage(storage);
  if (!store) {
    return createEmptyLearningHistoryEnvelope(targetOwner);
  }

  migrateLegacyLearningHistory(store);

  const v2Env = readV2Envelope(store, targetOwner);
  if (v2Env) {
    return v2Env;
  }

  // If storage is read-only (migration could not write v2), fall back in-memory ONLY to
  // the slice owned by `targetOwner`, never leaking another user's legacy envelope.
  try {
    const rawV1 = store.getItem(LOCAL_LEARNING_HISTORY_STORAGE_KEY);
    if (rawV1) {
      const parsedV1 = JSON.parse(rawV1) as unknown;
      const slice = extractLegacySliceForOwner(parsedV1, targetOwner);
      if (slice) return slice;
    }
  } catch {
    // Fall through to empty envelope
  }

  return createEmptyLearningHistoryEnvelope(targetOwner);
}

/**
 * Normalizes and persists an owner-scoped learning history envelope to durable storage.
 * Refuses to persist `'incognito'` or write one non-guest user's envelope into another user's slot.
 * On quota errors, progressively compacts oldest events into `archivedRollups` (750 -> 250 -> 50).
 */
export function saveLocalLearningHistory(
  envelope: LocalLearningHistoryEnvelope,
  options?: { storage?: StorageLike | null; fallbackOwnerId?: string; ownerId?: string }
): LocalLearningHistoryEnvelope {
  const explicitOwner = options?.ownerId !== undefined ? normalizeStorageOwnerId(options.ownerId) : null;
  const rawEnvOwner =
    typeof envelope.ownerId === 'string' && OWNER_ID_PATTERN.test(envelope.ownerId.trim())
      ? envelope.ownerId.trim()
      : 'local';

  if (explicitOwner === 'incognito' || rawEnvOwner === 'incognito') {
    return createEmptyLearningHistoryEnvelope('incognito');
  }

  const targetOwner =
    explicitOwner ??
    normalizeStorageOwnerId(
      rawEnvOwner !== 'local' ? rawEnvOwner : options?.fallbackOwnerId ?? 'local'
    );

  if (explicitOwner && rawEnvOwner !== 'local' && rawEnvOwner !== explicitOwner) {
    return createEmptyLearningHistoryEnvelope(explicitOwner);
  }

  const scoped = scopeEnvelopeToOwner(
    {
      ...envelope,
      ownerId: targetOwner,
    },
    targetOwner,
    { adoptLocalEvents: targetOwner !== 'local' }
  );
  const cleanEnvelope = scoped ?? createEmptyLearningHistoryEnvelope(targetOwner);

  const store = getBrowserStorage(options?.storage);
  if (!store) {
    return compactEnvelopeToLimit(cleanEnvelope, MAX_LOCAL_LEARNING_EVENTS);
  }

  return trySaveEnvelopeToKey(store, targetOwner, cleanEnvelope, MAX_LOCAL_LEARNING_EVENTS, true)
    .envelope;
}

/**
 * Performs a one-time adoption of legitimate local Guest (`'local'`) history into `uid`,
 * saving to `uid`'s durable store before removing the Guest key so the same guest history
 * can never be re-imported into a second account.
 */
export function importGuestLearningHistoryToUser(
  uid: string,
  options?: {
    storage?: StorageLike | null;
    existingUserEnvelope?: LocalLearningHistoryEnvelope;
    maxEvents?: number;
  }
): { envelope: LocalLearningHistoryEnvelope; importedGuest: boolean } {
  if (!isUserUid(uid)) {
    return {
      envelope: createEmptyLearningHistoryEnvelope('local'),
      importedGuest: false,
    };
  }
  const targetUid = uid.trim();
  const store = getBrowserStorage(options?.storage);

  const existingFromOpt =
    options?.existingUserEnvelope &&
    normalizeStorageOwnerId(options.existingUserEnvelope.ownerId) === targetUid
      ? scopeEnvelopeToOwner(options.existingUserEnvelope, targetUid, { strictOwnerMatch: true })
      : null;

  if (!store) {
    return {
      envelope: existingFromOpt ?? createEmptyLearningHistoryEnvelope(targetUid),
      importedGuest: false,
    };
  }

  migrateLegacyLearningHistory(store);

  const storedUserEnv = readV2Envelope(store, targetUid);
  let userBase: LocalLearningHistoryEnvelope;
  if (existingFromOpt && storedUserEnv) {
    // Same-owner snapshots share history; union events and pending IDs without summing rollups twice.
    const byId = new Map<string, LearningEvent>();
    for (const ev of storedUserEnv.events) byId.set(ev.eventId, ev);
    for (const ev of existingFromOpt.events) {
      if (!byId.has(ev.eventId)) byId.set(ev.eventId, ev);
    }
    const pendingSet = new Set<string>([
      ...storedUserEnv.pendingUploadIds,
      ...existingFromOpt.pendingUploadIds,
    ]);
    userBase = compactEnvelopeToLimit(
      normalizeLearningHistoryEnvelope(
        {
          schemaVersion: 1,
          ownerId: targetUid,
          events: Array.from(byId.values()),
          archivedRollups: mergeSameOwnerRollupMaps(
            storedUserEnv.archivedRollups,
            existingFromOpt.archivedRollups
          ),
          unsyncedRollups: mergeSameOwnerRollupMaps(
            storedUserEnv.unsyncedRollups,
            existingFromOpt.unsyncedRollups
          ),
          pendingUploadIds: Array.from(pendingSet),
          lastSyncedAtMs:
            storedUserEnv.lastSyncedAtMs !== null && existingFromOpt.lastSyncedAtMs !== null
              ? Math.max(storedUserEnv.lastSyncedAtMs, existingFromOpt.lastSyncedAtMs)
              : storedUserEnv.lastSyncedAtMs ?? existingFromOpt.lastSyncedAtMs,
        },
        targetUid
      ),
      options?.maxEvents ?? MAX_LOCAL_LEARNING_EVENTS
    );
  } else {
    userBase = existingFromOpt ?? storedUserEnv ?? loadLocalLearningHistory(store, targetUid);
  }

  const guestEnv = readV2Envelope(store, 'local');
  if (!guestEnv || isEnvelopeEmpty(guestEnv)) {
    return {
      envelope: userBase,
      importedGuest: false,
    };
  }

  const merged = mergeSameOwnerEnvelopes(userBase, guestEnv, targetUid, {
    markIncomingPending: true,
    promoteIncomingArchivedToUnsynced:
      guestEnv.lastSyncedAtMs === null &&
      Object.keys(guestEnv.unsyncedRollups ?? {}).length === 0,
    maxEvents: options?.maxEvents,
  });

  const { envelope: savedEnvelope, saved } = trySaveEnvelopeToKey(
    store,
    targetUid,
    merged,
    options?.maxEvents
  );
  // Do not schedule uploads under this UID if the guest copy still owns the
  // events. A subsequent sign-in may retry the transfer once space is free.
  if (!saved) return { envelope: userBase, importedGuest: false };
  tryRemoveItem(store, LOCAL_LEARNING_HISTORY_GUEST_KEY);

  return {
    envelope: savedEnvelope,
    importedGuest: true,
  };
}

/**
 * Appends a single learning event to the active owner's envelope and persists unless
 * `persist: false` or `ownerId === 'incognito'` (Incognito mode).
 */
export function appendLocalLearningEvent(
  input: LearningEventInput,
  options?: {
    existingEnvelope?: LocalLearningHistoryEnvelope;
    ownerId?: string;
    markPending?: boolean;
    persist?: boolean;
    storage?: StorageLike | null;
    maxEvents?: number;
  }
): { envelope: LocalLearningHistoryEnvelope; event: LearningEvent } {
  const targetOwner = normalizeStorageOwnerId(
    options?.ownerId ?? input.ownerId ?? options?.existingEnvelope?.ownerId ?? 'local'
  );
  const persist = options?.persist !== false && targetOwner !== 'incognito';

  let baseEnvelope: LocalLearningHistoryEnvelope;
  if (targetOwner === 'incognito') {
    if (options?.existingEnvelope && options.existingEnvelope.ownerId === 'incognito') {
      const normalizedIncog = normalizeLearningHistoryEnvelope(
        options.existingEnvelope,
        'incognito'
      );
      const incogEvents = normalizedIncog.events.filter((ev) => ev.ownerId === 'incognito');
      const incogIds = new Set(incogEvents.map((ev) => ev.eventId));
      baseEnvelope = {
        ...normalizedIncog,
        ownerId: 'incognito',
        events: incogEvents,
        pendingUploadIds: normalizedIncog.pendingUploadIds.filter((id) => incogIds.has(id)),
      };
    } else {
      baseEnvelope = createEmptyLearningHistoryEnvelope('incognito');
    }
  } else if (
    options?.existingEnvelope &&
    normalizeStorageOwnerId(options.existingEnvelope.ownerId) === targetOwner
  ) {
    baseEnvelope =
      scopeEnvelopeToOwner(options.existingEnvelope, targetOwner, {
        strictOwnerMatch: true,
      }) ?? createEmptyLearningHistoryEnvelope(targetOwner);
  } else if (persist) {
    baseEnvelope = loadLocalLearningHistory(options?.storage, targetOwner);
  } else {
    baseEnvelope = createEmptyLearningHistoryEnvelope(targetOwner);
  }

  const appended = appendLearningEventToEnvelope(baseEnvelope, input, {
    ownerId: targetOwner,
    markPending: options?.markPending,
    maxEvents: options?.maxEvents,
  });

  if (!persist) {
    return appended;
  }

  const store = getBrowserStorage(options?.storage);
  if (!store) {
    return {
      envelope: compactEnvelopeToLimit(
        appended.envelope,
        options?.maxEvents ?? MAX_LOCAL_LEARNING_EVENTS
      ),
      event: appended.event,
    };
  }

  const saved = trySaveEnvelopeToKey(
    store,
    targetOwner,
    appended.envelope,
    options?.maxEvents ?? MAX_LOCAL_LEARNING_EVENTS,
    true
  ).envelope;
  return {
    envelope: saved,
    event: appended.event,
  };
}

/**
 * Appends a batch of learning events to the active owner's envelope and persists once
 * (unless `persist: false` or `ownerId === 'incognito'`).
 */
export function appendLocalLearningEvents(
  inputs: readonly LearningEventInput[],
  options?: {
    existingEnvelope?: LocalLearningHistoryEnvelope;
    ownerId?: string;
    markPending?: boolean;
    persist?: boolean;
    storage?: StorageLike | null;
    maxEvents?: number;
  }
): { envelope: LocalLearningHistoryEnvelope; events: LearningEvent[] } {
  const targetOwner = normalizeStorageOwnerId(
    options?.ownerId ?? inputs[0]?.ownerId ?? options?.existingEnvelope?.ownerId ?? 'local'
  );
  const persist = options?.persist !== false && targetOwner !== 'incognito';

  let currentEnvelope: LocalLearningHistoryEnvelope;
  if (targetOwner === 'incognito') {
    if (options?.existingEnvelope && options.existingEnvelope.ownerId === 'incognito') {
      const normalizedIncog = normalizeLearningHistoryEnvelope(
        options.existingEnvelope,
        'incognito'
      );
      const incogEvents = normalizedIncog.events.filter((ev) => ev.ownerId === 'incognito');
      const incogIds = new Set(incogEvents.map((ev) => ev.eventId));
      currentEnvelope = {
        ...normalizedIncog,
        ownerId: 'incognito',
        events: incogEvents,
        pendingUploadIds: normalizedIncog.pendingUploadIds.filter((id) => incogIds.has(id)),
      };
    } else {
      currentEnvelope = createEmptyLearningHistoryEnvelope('incognito');
    }
  } else if (
    options?.existingEnvelope &&
    normalizeStorageOwnerId(options.existingEnvelope.ownerId) === targetOwner
  ) {
    currentEnvelope =
      scopeEnvelopeToOwner(options.existingEnvelope, targetOwner, {
        strictOwnerMatch: true,
      }) ?? createEmptyLearningHistoryEnvelope(targetOwner);
  } else if (persist) {
    currentEnvelope = loadLocalLearningHistory(options?.storage, targetOwner);
  } else {
    currentEnvelope = createEmptyLearningHistoryEnvelope(targetOwner);
  }

  const appendedEvents: LearningEvent[] = [];
  for (const input of inputs) {
    const res = appendLearningEventToEnvelope(currentEnvelope, input, {
      ownerId: targetOwner,
      markPending: options?.markPending,
      maxEvents: options?.maxEvents,
    });
    currentEnvelope = res.envelope;
    appendedEvents.push(res.event);
  }

  if (!persist || appendedEvents.length === 0) {
    return { envelope: currentEnvelope, events: appendedEvents };
  }

  const store = getBrowserStorage(options?.storage);
  if (!store) {
    return {
      envelope: compactEnvelopeToLimit(
        currentEnvelope,
        options?.maxEvents ?? MAX_LOCAL_LEARNING_EVENTS
      ),
      events: appendedEvents,
    };
  }

  const saved = trySaveEnvelopeToKey(
    store,
    targetOwner,
    currentEnvelope,
    options?.maxEvents ?? MAX_LOCAL_LEARNING_EVENTS,
    true
  ).envelope;
  return { envelope: saved, events: appendedEvents };
}

/**
 * Removes uploaded event IDs from `pendingUploadIds`, records `lastSyncedAtMs`,
 * and persists the updated owner envelope unless `persist: false` or Incognito.
 */
export function markLearningEventsSynced(
  syncedEventIds: readonly string[],
  options?: {
    existingEnvelope?: LocalLearningHistoryEnvelope;
    ownerId?: string;
    syncedAtMs?: number;
    persist?: boolean;
    storage?: StorageLike | null;
  }
): LocalLearningHistoryEnvelope {
  const targetOwner = normalizeStorageOwnerId(
    options?.ownerId ?? options?.existingEnvelope?.ownerId ?? 'local'
  );
  const persist = options?.persist !== false && targetOwner !== 'incognito';

  let baseEnvelope: LocalLearningHistoryEnvelope;
  if (targetOwner === 'incognito') {
    if (options?.existingEnvelope && options.existingEnvelope.ownerId === 'incognito') {
      const normalizedIncog = normalizeLearningHistoryEnvelope(
        options.existingEnvelope,
        'incognito'
      );
      const incogEvents = normalizedIncog.events.filter((ev) => ev.ownerId === 'incognito');
      const incogIds = new Set(incogEvents.map((ev) => ev.eventId));
      baseEnvelope = {
        ...normalizedIncog,
        ownerId: 'incognito',
        events: incogEvents,
        pendingUploadIds: normalizedIncog.pendingUploadIds.filter((id) => incogIds.has(id)),
      };
    } else {
      baseEnvelope = createEmptyLearningHistoryEnvelope('incognito');
    }
  } else if (options?.existingEnvelope) {
    const existingOwner = normalizeStorageOwnerId(options.existingEnvelope.ownerId);
    if (existingOwner === targetOwner || (existingOwner === 'local' && targetOwner !== 'local')) {
      baseEnvelope =
        scopeEnvelopeToOwner(options.existingEnvelope, targetOwner, {
          adoptLocalEvents: targetOwner !== 'local',
        }) ?? createEmptyLearningHistoryEnvelope(targetOwner);
    } else if (persist) {
      baseEnvelope = loadLocalLearningHistory(options?.storage, targetOwner);
    } else {
      baseEnvelope = createEmptyLearningHistoryEnvelope(targetOwner);
    }
  } else if (persist) {
    baseEnvelope = loadLocalLearningHistory(options?.storage, targetOwner);
  } else {
    baseEnvelope = createEmptyLearningHistoryEnvelope(targetOwner);
  }

  const syncedSet = new Set(syncedEventIds);
  const pendingUploadIds = baseEnvelope.pendingUploadIds.filter((id) => !syncedSet.has(id));
  const rawSyncedAt = options?.syncedAtMs;
  const lastSyncedAtMs =
    typeof rawSyncedAt === 'number' && Number.isFinite(rawSyncedAt)
      ? Math.trunc(rawSyncedAt)
      : Math.trunc(Date.now());

  const updated = normalizeLearningHistoryEnvelope(
    {
      ...baseEnvelope,
      ownerId: targetOwner,
      pendingUploadIds,
      lastSyncedAtMs,
    },
    targetOwner
  );

  if (!persist) {
    return updated;
  }

  return saveLocalLearningHistory(updated, {
    storage: options?.storage,
    ownerId: targetOwner,
    fallbackOwnerId: targetOwner,
  });
}

/**
 * Deletes ONLY the target owner's learning history storage key (migrating any other owner's
 * legacy v1 envelope safely first) without touching other users' durable stores,
 * proof progress (`aont:local-progress:v1`), or proof ink (`aont:proof-ink:v1`).
 */
export function clearLocalLearningHistory(
  storage?: StorageLike | null,
  ownerId = 'local'
): void {
  const targetOwner = normalizeStorageOwnerId(ownerId);
  if (targetOwner === 'incognito') return;

  const store = getBrowserStorage(storage);
  if (!store) return;

  migrateLegacyLearningHistory(store);

  const key = getLearningHistoryStorageKey(targetOwner);
  if (key) {
    tryRemoveItem(store, key);
  }

  // If migration could not persist another key or left a legacy v1 owned by targetOwner,
  // remove v1 ONLY when it belongs to targetOwner so other owners stay preserved.
  try {
    const rawV1 = store.getItem(LOCAL_LEARNING_HISTORY_STORAGE_KEY);
    if (rawV1) {
      const parsed = JSON.parse(rawV1) as unknown;
      if (isPlainObject(parsed)) {
        const rawOwner =
          typeof parsed.ownerId === 'string' && OWNER_ID_PATTERN.test(parsed.ownerId.trim())
            ? parsed.ownerId.trim()
            : 'local';
        if (rawOwner === 'local') {
          // A mixed legacy file may be the only durable copy of another
          // learner's pending events when a quota error blocked migration.
          const legacy = normalizeLearningHistoryEnvelope(parsed, rawOwner);
          const retained = legacy.events.filter((event) => event.ownerId !== targetOwner);
          if (targetOwner === 'local' && retained.length === 0) {
            tryRemoveItem(store, LOCAL_LEARNING_HISTORY_STORAGE_KEY);
          } else if (targetOwner === 'local' || retained.length !== legacy.events.length) {
            const ids = new Set(retained.map((event) => event.eventId));
            const base = targetOwner === 'local' ? createEmptyLearningHistoryEnvelope('local') : legacy;
            store.setItem(LOCAL_LEARNING_HISTORY_STORAGE_KEY, JSON.stringify({
              ...base,
              events: retained,
              pendingUploadIds: legacy.pendingUploadIds.filter((id) => ids.has(id)),
            }));
          }
        } else if (rawOwner === targetOwner) {
          tryRemoveItem(store, LOCAL_LEARNING_HISTORY_STORAGE_KEY);
        }
      }
    }
  } catch {
    // Ignore parse or private-mode removal errors
  }
}

/**
 * Convenience wrapper reducing an envelope's retained events and archived rollups into per-item summaries.
 */
export function reduceEnvelopeSummaries(
  envelope: LocalLearningHistoryEnvelope
): Record<ContentId, ItemLearningSummary> {
  return reduceLearningHistory(envelope.events, envelope.archivedRollups);
}
