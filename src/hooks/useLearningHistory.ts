import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ContentId } from '../data/contentIdentity';
import {
  createEmptyLearningHistoryEnvelope,
  MAX_LOCAL_LEARNING_EVENTS,
  MAX_SYNC_EVENTS_PER_PASS,
  serializeLearningHistoryExport,
  type ArchivedItemRollup,
  type ItemLearningSummary,
  type LearningEvent,
  type LearningEventInput,
  type LocalLearningHistoryEnvelope,
} from '../engine/learningHistory';
import {
  appendLocalLearningEvent,
  appendLocalLearningEvents,
  clearLocalLearningHistory,
  getLearningHistoryStorageKey,
  importGuestLearningHistoryToUser,
  loadLocalLearningHistory,
  markLearningEventsSynced,
  mergeLearningHistories,
  peekLocalLearningHistory,
  reduceEnvelopeSummaries,
  saveLocalLearningHistory,
  type StorageLike,
} from '../lib/localLearningStore';

const BULK_SYNC_TOAST_THRESHOLD = 5;
const OWNER_ID_PATTERN = /^[a-zA-Z0-9_-]{1,128}$/;

export const DEFAULT_HISTORY_RETRY_DELAYS_MS = [1_000, 2_000, 4_000] as const;
export const MAX_HISTORY_RETRY_DELAY_MS = 30_000;
export const MAX_HISTORY_AUTO_RETRIES = 5;

export type SyncToastMode = 'none' | 'bulk' | 'reconnect' | 'manual';
export type SyncTriggerReason = 'auto' | 'manual' | 'reconnect' | 'visibility' | 'event' | 'retry';

export interface LearningHistoryStats {
  eventCount: number;
  trackedConcepts: number;
  archivedCount: number;
  pendingSyncCount: number;
  lastSyncedAtMs: number | null;
  cloudEventsBlocked?: boolean;
  syncError?: boolean;
}

export interface UseLearningHistoryOptions {
  userUid: string | undefined;
  profileReady: boolean;
  incognito: boolean;
  showToast?: (msg: string) => void;
  /** Optional cloud adapter loader for deterministic testing without Firestore network. */
  loadCloudAdapter?: () => Promise<LearningHistoryCloudAdapter>;
  /** Optional bounded per-batch upload limit (capped at MAX_SYNC_EVENTS_PER_PASS = 40). */
  maxEventsPerPass?: number;
  /** Optional bounded transient retry backoff schedule in milliseconds. */
  retryDelaysMs?: readonly number[];
}

export interface UseLearningHistoryResult {
  envelope: LocalLearningHistoryEnvelope;
  summaries: Readonly<Record<ContentId, ItemLearningSummary>>;
  events: readonly LearningEvent[];
  stats: LearningHistoryStats;
  cloudEventsBlocked: boolean;
  isSyncing: boolean;
  recordEvent: (input: LearningEventInput) => LearningEvent;
  recordEvents: (inputs: readonly LearningEventInput[]) => LearningEvent[];
  syncNow: () => Promise<number>;
  exportHistoryJson: () => string;
  clearHistory: () => void;
}

export interface LearningEventSyncResult {
  syncedIds: string[];
  permissionDenied: boolean;
}

export interface LearningHistoryCloudAdapter {
  loadAllCloudLearningEvents: (uid: string) => Promise<LearningEvent[]>;
  pushPendingCloudLearningEvents: (
    uid: string,
    events: readonly LearningEvent[],
    maxEventsPerPass?: number
  ) => Promise<LearningEventSyncResult>;
  isFirestorePermissionDenied: (error: unknown) => boolean;
}

export interface RecordHistoryEventParams {
  input: LearningEventInput;
  incognito: boolean;
  localOwnerUid?: string | undefined;
  cloudSyncReady?: boolean;
  /** @deprecated Use `localOwnerUid` and `cloudSyncReady` instead. */
  progressUid?: string | undefined;
  localEnvelopeRef: { current: LocalLearningHistoryEnvelope };
  incognitoEnvelopeRef: { current: LocalLearningHistoryEnvelope };
  onLocalEnvelopeChange?: (next: LocalLearningHistoryEnvelope) => void;
  onIncognitoEnvelopeChange?: (next: LocalLearningHistoryEnvelope) => void;
  storage?: StorageLike | null;
}

export interface RecordHistoryEventOutcome {
  event: LearningEvent;
  envelope: LocalLearningHistoryEnvelope;
  shouldUploadToCloud: boolean;
}

export interface MergeAndSyncHistoryParams {
  uid: string;
  getLatestLocalEnvelope: () => LocalLearningHistoryEnvelope;
  applyLocalEnvelope: (next: LocalLearningHistoryEnvelope) => void;
  setCloudEventsBlocked: (blocked: boolean) => void;
  isCancelled: () => boolean;
  loadCloudAdapter?: () => Promise<LearningHistoryCloudAdapter>;
  storage?: StorageLike | null;
  maxEventsPerPass?: number;
  nowMs?: number;
}

export interface MergeAndSyncHistoryOutcome {
  envelope: LocalLearningHistoryEnvelope;
  syncedCount: number;
  cloudEventsBlocked: boolean;
  cancelled: boolean;
  transientError?: boolean;
}

export interface SyncRecordedEventParams {
  uid: string;
  event: LearningEvent;
  isCloudEventsBlocked: () => boolean;
  isCancelled: () => boolean;
  getLatestLocalEnvelope: () => LocalLearningHistoryEnvelope;
  applyLocalEnvelope: (next: LocalLearningHistoryEnvelope) => void;
  setCloudEventsBlocked: (blocked: boolean) => void;
  loadCloudAdapter?: () => Promise<LearningHistoryCloudAdapter>;
  storage?: StorageLike | null;
  nowMs?: number;
}

export interface SyncRecordedEventOutcome {
  syncedCount: number;
  cloudEventsBlocked: boolean;
  skipped: boolean;
  cancelled: boolean;
  transientError?: boolean;
}

export interface ReconcileAuthTransitionParams {
  prevOwnerUid?: string | undefined;
  nextOwnerUid?: string | undefined;
  /** @deprecated Legacy alias for `prevOwnerUid`. */
  prevProgressUid?: string | undefined;
  /** @deprecated Legacy alias for `nextOwnerUid`. */
  nextProgressUid?: string | undefined;
  incognito: boolean;
  forceReload?: boolean;
  localEnvelopeRef: { current: LocalLearningHistoryEnvelope };
  applyLocalEnvelope: (next: LocalLearningHistoryEnvelope) => void;
  storage?: StorageLike | null;
}

export interface ReconcileAuthTransitionOutcome {
  switched: boolean;
  importedGuest: boolean;
  cleared: boolean;
  nextTrackedOwnerUid: string | undefined;
  nextTrackedProgressUid: string | undefined;
  envelope: LocalLearningHistoryEnvelope;
}

export interface SyncInFlightEntry {
  uid: string;
  epoch: number;
  promise: Promise<MergeAndSyncHistoryOutcome>;
  hydrateRequested?: boolean;
  hydrationStarted?: boolean;
  rerunRequested?: boolean;
  manualRequested?: boolean;
  toastMode?: SyncToastMode;
}

export interface SyncBusyState {
  uid: string;
  epoch: number;
  count: number;
}

export interface SyncErrorState {
  uid: string;
  epoch: number;
}

export interface ResolveLearningHistoryRenderParams {
  userUid: string | undefined;
  profileReady: boolean;
  incognito: boolean;
  localEnvelope: LocalLearningHistoryEnvelope;
  incognitoEnvelope: LocalLearningHistoryEnvelope;
  blockedCloudUid: string | null;
  syncBusy: SyncBusyState | null;
  syncErrorUid?: string | null;
  storage?: StorageLike | null;
}

export interface LearningHistoryRenderSnapshot {
  normalizedUid: string | undefined;
  activeLocalOwnerId: string;
  cloudSyncUid: string | undefined;
  envelope: LocalLearningHistoryEnvelope;
  cloudEventsBlocked: boolean;
  isSyncing: boolean;
  syncError: boolean;
}

export interface SyncPendingHistoryQueueParams extends MergeAndSyncHistoryParams {
  syncInFlightRef: { current: SyncInFlightEntry | null };
  epoch?: number;
  forceRetryWhenEmpty?: boolean;
  hydrate?: boolean;
  drainAllBatches?: boolean;
  manual?: boolean;
  toastMode?: SyncToastMode;
  isOffline?: () => boolean;
  onHydrated?: () => void;
  onSettled?: (
    outcome: MergeAndSyncHistoryOutcome,
    meta: { toastMode: SyncToastMode; manual: boolean }
  ) => void;
}

const TOAST_PRIORITY: Record<SyncToastMode, number> = {
  none: 0,
  bulk: 1,
  reconnect: 2,
  manual: 3,
};

function mergeToastMode(current: SyncToastMode, incoming: SyncToastMode): SyncToastMode {
  return TOAST_PRIORITY[incoming] > TOAST_PRIORITY[current] ? incoming : current;
}

function isDefaultOffline(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false;
}

function compareAscii(left: string, right: string): number {
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}

function compareEventsChronological(left: LearningEvent, right: LearningEvent): number {
  return left.occurredAtMs - right.occurredAtMs || compareAscii(left.eventId, right.eventId);
}

function selectPendingEventsForUpload(
  envelope: LocalLearningHistoryEnvelope,
  uid: string,
  excludedIds?: ReadonlySet<string>
): LearningEvent[] {
  if (envelope.ownerId !== undefined && envelope.ownerId !== 'local' && envelope.ownerId !== uid) {
    return [];
  }
  const byId = new Map<string, LearningEvent>();
  for (const ev of envelope.events) {
    if ((ev.ownerId === uid || ev.ownerId === 'local') && !byId.has(ev.eventId)) {
      byId.set(ev.eventId, ev);
    }
  }
  const pending: LearningEvent[] = [];
  const seen = new Set<string>();
  for (const id of envelope.pendingUploadIds) {
    if (seen.has(id) || excludedIds?.has(id)) continue;
    const found = byId.get(id);
    if (!found) continue;
    seen.add(id);
    pending.push(found.ownerId === uid ? found : { ...found, ownerId: uid });
  }
  return pending.sort(compareEventsChronological);
}

function normalizeRetryDelays(delays?: readonly number[]): number[] {
  const source = delays ?? DEFAULT_HISTORY_RETRY_DELAYS_MS;
  const clean: number[] = [];
  for (const raw of source) {
    if (clean.length >= MAX_HISTORY_AUTO_RETRIES) break;
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 0) continue;
    clean.push(Math.min(MAX_HISTORY_RETRY_DELAY_MS, Math.trunc(raw)));
  }
  return clean;
}

function sanitizeBatchLimit(raw?: number, capMax = false): number {
  const base =
    typeof raw === 'number' && Number.isFinite(raw)
      ? Math.max(1, Math.trunc(raw))
      : MAX_SYNC_EVENTS_PER_PASS;
  return capMax ? Math.min(MAX_SYNC_EVENTS_PER_PASS, base) : base;
}

/**
 * Increments the active sync flight count for `(uid, epoch)` when it matches the active owner/epoch.
 */
export function advanceSyncBusyFlight(
  prev: SyncBusyState | null,
  uid: string,
  epoch: number
): SyncBusyState {
  return prev && prev.uid === uid && prev.epoch === epoch
    ? { uid, epoch, count: prev.count + 1 }
    : { uid, epoch, count: 1 };
}

/**
 * Releases a sync flight only when `(uid, epoch)` matches the currently tracked busy state,
 * preventing stale cancelled flights from clearing a newer owner or epoch's busy flag.
 */
export function releaseSyncBusyFlight(
  prev: SyncBusyState | null,
  uid: string,
  epoch: number
): SyncBusyState | null {
  if (!prev || prev.uid !== uid || prev.epoch !== epoch) return prev;
  if (prev.count <= 1) return null;
  return { uid, epoch, count: prev.count - 1 };
}

/**
 * Normalizes a Firebase auth UID for local ownership and cloud sync.
 * Rejects empty strings, reserved sentinels (`'local'`, `'incognito'`), and malformed IDs.
 */
export function normalizeLearningHistoryUid(userUid: string | undefined): string | undefined {
  if (typeof userUid !== 'string') return undefined;
  const trimmed = userUid.trim();
  if (!trimmed || trimmed === 'local' || trimmed === 'incognito') return undefined;
  if (!OWNER_ID_PATTERN.test(trimmed)) return undefined;
  return trimmed;
}

/**
 * Pure render-time view selector ensuring zero cross-owner or Incognito leaks on initial
 * render and synchronous owner transitions before `useEffect` completes.
 */
export function resolveLearningHistoryRenderState(
  params: ResolveLearningHistoryRenderParams
): LearningHistoryRenderSnapshot {
  const normalizedUid = normalizeLearningHistoryUid(params.userUid);
  const activeLocalOwnerId = params.incognito ? 'incognito' : normalizedUid ?? 'local';
  const cloudSyncUid =
    !params.incognito && params.profileReady && normalizedUid ? normalizedUid : undefined;

  if (params.incognito) {
    return {
      normalizedUid,
      activeLocalOwnerId,
      cloudSyncUid: undefined,
      envelope: params.incognitoEnvelope,
      cloudEventsBlocked: false,
      isSyncing: false,
      syncError: false,
    };
  }

  const envelope =
    params.localEnvelope.ownerId === activeLocalOwnerId
      ? params.localEnvelope
      : peekLocalLearningHistory(params.storage, activeLocalOwnerId);

  return {
    normalizedUid,
    activeLocalOwnerId,
    cloudSyncUid,
    envelope,
    cloudEventsBlocked: Boolean(cloudSyncUid && params.blockedCloudUid === cloudSyncUid),
    isSyncing: Boolean(
      cloudSyncUid && params.syncBusy && params.syncBusy.uid === cloudSyncUid && params.syncBusy.count > 0
    ),
    syncError: Boolean(cloudSyncUid && params.syncErrorUid === cloudSyncUid),
  };
}

/**
 * Reconciles durable per-UID and isolated Guest local history across auth transitions
 * without wiping pending events on sign-out or account switches, while importing
 * legitimate local Guest history into a signing-in account at most once.
 */
export function reconcileAuthTransitionController(
  params: ReconcileAuthTransitionParams
): ReconcileAuthTransitionOutcome {
  const {
    prevOwnerUid,
    nextOwnerUid,
    prevProgressUid,
    nextProgressUid,
    incognito,
    forceReload = false,
    localEnvelopeRef,
    applyLocalEnvelope,
    storage,
  } = params;

  const prevOwner = normalizeLearningHistoryUid(
    prevOwnerUid !== undefined ? prevOwnerUid : prevProgressUid
  );
  const nextOwner = normalizeLearningHistoryUid(
    nextOwnerUid !== undefined ? nextOwnerUid : nextProgressUid
  );

  if (incognito) {
    return {
      switched: false,
      importedGuest: false,
      cleared: false,
      nextTrackedOwnerUid: prevOwner,
      nextTrackedProgressUid: prevOwner,
      envelope: localEnvelopeRef.current,
    };
  }

  const targetOwnerId = nextOwner ?? 'local';
  const ownerChanged = prevOwner !== nextOwner || localEnvelopeRef.current.ownerId !== targetOwnerId;

  let nextEnvelope: LocalLearningHistoryEnvelope;
  let importedGuest = false;

  if (nextOwner) {
    const useExistingInMemory =
      !forceReload &&
      !ownerChanged &&
      localEnvelopeRef.current.ownerId === nextOwner
        ? localEnvelopeRef.current
        : undefined;

    const adoption = importGuestLearningHistoryToUser(nextOwner, {
      storage,
      existingUserEnvelope: useExistingInMemory,
    });
    nextEnvelope = adoption.envelope;
    importedGuest = adoption.importedGuest;
  } else if (!ownerChanged && !forceReload && localEnvelopeRef.current.events.length > 0) {
    nextEnvelope = localEnvelopeRef.current;
  } else {
    nextEnvelope = loadLocalLearningHistory(storage, 'local');
  }

  if (ownerChanged || importedGuest || forceReload || nextEnvelope !== localEnvelopeRef.current) {
    localEnvelopeRef.current = nextEnvelope;
    applyLocalEnvelope(nextEnvelope);
  }

  return {
    switched: ownerChanged,
    importedGuest,
    cleared: false,
    nextTrackedOwnerUid: nextOwner,
    nextTrackedProgressUid: nextOwner,
    envelope: nextEnvelope,
  };
}

async function loadDefaultCloudAdapter(): Promise<LearningHistoryCloudAdapter> {
  return import('../lib/firestoreLearningHistory');
}

/**
 * Computes user-facing history and sync statistics from the active envelope and reduced summaries.
 * `archivedCount` sums archived interactions (`visitCount + quickCheckFirstAttempts + practiceAttempts`)
 * across `envelope.archivedRollups` so users see total compacted history volume.
 */
export function computeLearningHistoryStats(
  envelope: LocalLearningHistoryEnvelope,
  summaries: Readonly<Record<ContentId, ItemLearningSummary>>,
  cloudEventsBlocked = false,
  syncError?: boolean
): LearningHistoryStats {
  let archivedCount = 0;
  for (const rollup of Object.values(envelope.archivedRollups) as Array<
    ArchivedItemRollup | undefined
  >) {
    if (!rollup) continue;
    archivedCount +=
      rollup.visitCount + rollup.quickCheckFirstAttempts + rollup.practiceAttempts;
  }

  const stats: LearningHistoryStats = {
    eventCount: envelope.events.length,
    trackedConcepts: Object.keys(summaries).length,
    archivedCount,
    pendingSyncCount: envelope.pendingUploadIds.length,
    lastSyncedAtMs: envelope.lastSyncedAtMs,
    cloudEventsBlocked,
  };
  if (syncError !== undefined) {
    stats.syncError = syncError;
  }
  return stats;
}

/**
 * Synchronously appends a learning event into either the isolated incognito ref (memory-only)
 * or the active owner's persistent local ref so rapid same-tick writes never drop earlier events
 * and two owners are never combined.
 */
export function recordHistoryEvent(
  params: RecordHistoryEventParams
): RecordHistoryEventOutcome {
  const {
    input,
    incognito,
    localOwnerUid,
    cloudSyncReady,
    progressUid,
    localEnvelopeRef,
    incognitoEnvelopeRef,
    onLocalEnvelopeChange,
    onIncognitoEnvelopeChange,
    storage,
  } = params;

  if (incognito) {
    const appended = appendLocalLearningEvent(input, {
      existingEnvelope: incognitoEnvelopeRef.current,
      ownerId: 'incognito',
      markPending: false,
      persist: false,
    });
    incognitoEnvelopeRef.current = appended.envelope;
    onIncognitoEnvelopeChange?.(appended.envelope);
    return {
      event: appended.event,
      envelope: appended.envelope,
      shouldUploadToCloud: false,
    };
  }

  const resolvedLocalUid = normalizeLearningHistoryUid(
    localOwnerUid !== undefined ? localOwnerUid : progressUid
  );
  const effectiveCloudReady =
    cloudSyncReady !== undefined
      ? Boolean(cloudSyncReady && resolvedLocalUid)
      : Boolean(resolvedLocalUid && normalizeLearningHistoryUid(progressUid) === resolvedLocalUid);

  const ownerId = resolvedLocalUid ?? 'local';
  const baseEnvelope =
    localEnvelopeRef.current.ownerId === ownerId
      ? localEnvelopeRef.current
      : resolvedLocalUid
        ? importGuestLearningHistoryToUser(resolvedLocalUid, { storage }).envelope
        : loadLocalLearningHistory(storage, 'local');

  const appended = appendLocalLearningEvent(input, {
    existingEnvelope: baseEnvelope,
    ownerId,
    markPending: true,
    persist: true,
    storage,
  });
  localEnvelopeRef.current = appended.envelope;
  onLocalEnvelopeChange?.(appended.envelope);

  return {
    event: appended.event,
    envelope: appended.envelope,
    shouldUploadToCloud:
      effectiveCloudReady &&
      Boolean(resolvedLocalUid) &&
      appended.envelope.pendingUploadIds.includes(appended.event.eventId),
  };
}

export function recordHistoryEventsBatch(
  params: Omit<RecordHistoryEventParams, 'input'> & { inputs: readonly LearningEventInput[] }
): { events: LearningEvent[]; envelope: LocalLearningHistoryEnvelope; shouldUploadToCloud: boolean } {
  const {
    inputs,
    incognito,
    localOwnerUid,
    cloudSyncReady,
    progressUid,
    localEnvelopeRef,
    incognitoEnvelopeRef,
    onLocalEnvelopeChange,
    onIncognitoEnvelopeChange,
    storage,
  } = params;

  if (inputs.length === 0) {
    return {
      events: [],
      envelope: incognito ? incognitoEnvelopeRef.current : localEnvelopeRef.current,
      shouldUploadToCloud: false,
    };
  }

  if (incognito) {
    const appended = appendLocalLearningEvents(inputs, {
      existingEnvelope: incognitoEnvelopeRef.current,
      ownerId: 'incognito',
      markPending: false,
      persist: false,
    });
    incognitoEnvelopeRef.current = appended.envelope;
    onIncognitoEnvelopeChange?.(appended.envelope);
    return {
      events: appended.events,
      envelope: appended.envelope,
      shouldUploadToCloud: false,
    };
  }

  const resolvedLocalUid = normalizeLearningHistoryUid(
    localOwnerUid !== undefined ? localOwnerUid : progressUid
  );
  const effectiveCloudReady =
    cloudSyncReady !== undefined
      ? Boolean(cloudSyncReady && resolvedLocalUid)
      : Boolean(resolvedLocalUid && normalizeLearningHistoryUid(progressUid) === resolvedLocalUid);

  const ownerId = resolvedLocalUid ?? 'local';
  const baseEnvelope =
    localEnvelopeRef.current.ownerId === ownerId
      ? localEnvelopeRef.current
      : resolvedLocalUid
        ? importGuestLearningHistoryToUser(resolvedLocalUid, { storage }).envelope
        : loadLocalLearningHistory(storage, 'local');

  const appended = appendLocalLearningEvents(inputs, {
    existingEnvelope: baseEnvelope,
    ownerId,
    markPending: true,
    persist: true,
    storage,
  });
  localEnvelopeRef.current = appended.envelope;
  onLocalEnvelopeChange?.(appended.envelope);

  const pendingSet = new Set(appended.envelope.pendingUploadIds);
  return {
    events: appended.events,
    envelope: appended.envelope,
    shouldUploadToCloud:
      effectiveCloudReady &&
      Boolean(resolvedLocalUid) &&
      appended.events.some((ev) => pendingSet.has(ev.eventId)),
  };
}

interface HydratePassResult {
  cancelled: boolean;
  blocked: boolean;
  transientError: boolean;
  toUpload: LearningEvent[];
}

async function hydrateFromCloudOnce(
  adapter: LearningHistoryCloudAdapter,
  params: Pick<
    MergeAndSyncHistoryParams,
    'uid' | 'getLatestLocalEnvelope' | 'applyLocalEnvelope' | 'setCloudEventsBlocked' | 'isCancelled' | 'storage' | 'nowMs'
  >
): Promise<HydratePassResult> {
  const { uid, getLatestLocalEnvelope, applyLocalEnvelope, setCloudEventsBlocked, isCancelled, storage, nowMs } =
    params;

  let cloudEvents: LearningEvent[];
  try {
    cloudEvents = await adapter.loadAllCloudLearningEvents(uid);
    if (!Array.isArray(cloudEvents) || cloudEvents.some((event) => event.ownerId !== uid)) {
      throw new Error('Invalid cloud learning events response.');
    }
  } catch (error) {
    if (isCancelled()) {
      return { cancelled: true, blocked: false, transientError: false, toUpload: [] };
    }
    if (adapter.isFirestorePermissionDenied(error)) {
      setCloudEventsBlocked(true);
      return { cancelled: false, blocked: true, transientError: false, toUpload: [] };
    }
    return { cancelled: false, blocked: false, transientError: true, toUpload: [] };
  }

  if (isCancelled()) {
    return { cancelled: true, blocked: false, transientError: false, toUpload: [] };
  }

  const latestLocal = getLatestLocalEnvelope();
  const plan = mergeLearningHistories(latestLocal, cloudEvents, {
    ownerId: uid,
    nowMs,
  });
  const savedMerged = saveLocalLearningHistory(plan.merged, {
    storage,
    ownerId: uid,
    fallbackOwnerId: uid,
  });
  applyLocalEnvelope(savedMerged);

  return {
    cancelled: false,
    blocked: false,
    transientError: false,
    toUpload: plan.toUpload,
  };
}

interface PushBatchResult {
  cancelled: boolean;
  blocked: boolean;
  transientError: boolean;
  syncedIds: string[];
  ackedPendingCount: number;
}

async function pushEventsBatch(
  adapter: LearningHistoryCloudAdapter,
  events: readonly LearningEvent[],
  maxEventsPerPass: number | undefined,
  params: Pick<
    MergeAndSyncHistoryParams,
    'uid' | 'getLatestLocalEnvelope' | 'applyLocalEnvelope' | 'setCloudEventsBlocked' | 'isCancelled' | 'storage' | 'nowMs'
  >
): Promise<PushBatchResult> {
  const { uid, getLatestLocalEnvelope, applyLocalEnvelope, setCloudEventsBlocked, isCancelled, storage, nowMs } =
    params;

  try {
    const syncResult = await adapter.pushPendingCloudLearningEvents(uid, events, maxEventsPerPass);
    if (isCancelled()) {
      return { cancelled: true, blocked: false, transientError: false, syncedIds: [], ackedPendingCount: 0 };
    }

    const latestBeforeAck = getLatestLocalEnvelope();
    const pendingBeforeSet = new Set(latestBeforeAck.pendingUploadIds);
    const attempted = new Set(events.slice(0, sanitizeBatchLimit(maxEventsPerPass)).map((e) => e.eventId));
    const ackedPendingIds = [...new Set(syncResult.syncedIds)]
      .filter((id) => attempted.has(id) && pendingBeforeSet.has(id));

    if (ackedPendingIds.length > 0) {
      const afterSync = markLearningEventsSynced(ackedPendingIds, {
        existingEnvelope: latestBeforeAck,
        ownerId: uid,
        syncedAtMs: nowMs,
        persist: true,
        storage,
      });
      applyLocalEnvelope(afterSync);
    }

    if (syncResult.permissionDenied) {
      setCloudEventsBlocked(true);
      return {
        cancelled: false,
        blocked: true,
        transientError: false,
        syncedIds: ackedPendingIds,
        ackedPendingCount: ackedPendingIds.length,
      };
    }

    return {
      cancelled: false,
      blocked: false,
      transientError: ackedPendingIds.length < attempted.size,
      syncedIds: ackedPendingIds,
      ackedPendingCount: ackedPendingIds.length,
    };
  } catch (error) {
    if (isCancelled()) {
      return { cancelled: true, blocked: false, transientError: false, syncedIds: [], ackedPendingCount: 0 };
    }
    if (adapter.isFirestorePermissionDenied(error)) {
      setCloudEventsBlocked(true);
      return { cancelled: false, blocked: true, transientError: false, syncedIds: [], ackedPendingCount: 0 };
    }
    return { cancelled: false, blocked: false, transientError: true, syncedIds: [], ackedPendingCount: 0 };
  }
}

/**
 * Hydrates cloud events on sign-in, merges with the latest local envelope for `uid`,
 * persists locally under `uid`, uploads a single bounded batch, and marks only acknowledged IDs as synced.
 * Fails soft on permission-denied or transient errors without throwing or destructively merging local history.
 */
export async function mergeAndSyncHistoryController(
  params: MergeAndSyncHistoryParams
): Promise<MergeAndSyncHistoryOutcome> {
  const {
    getLatestLocalEnvelope,
    isCancelled,
    loadCloudAdapter = loadDefaultCloudAdapter,
    maxEventsPerPass = MAX_SYNC_EVENTS_PER_PASS,
  } = params;

  const cancelledOutcome = (): MergeAndSyncHistoryOutcome => ({
    envelope: getLatestLocalEnvelope(),
    syncedCount: 0,
    cloudEventsBlocked: false,
    cancelled: true,
  });

  if (isCancelled()) return cancelledOutcome();

  let adapter: LearningHistoryCloudAdapter;
  try {
    adapter = await loadCloudAdapter();
  } catch {
    return {
      envelope: getLatestLocalEnvelope(),
      syncedCount: 0,
      cloudEventsBlocked: false,
      cancelled: isCancelled(),
      transientError: !isCancelled(),
    };
  }

  if (isCancelled()) return cancelledOutcome();

  const hydrated = await hydrateFromCloudOnce(adapter, params);
  if (hydrated.cancelled) return cancelledOutcome();
  if (hydrated.blocked) {
    return {
      envelope: getLatestLocalEnvelope(),
      syncedCount: 0,
      cloudEventsBlocked: true,
      cancelled: false,
    };
  }
  if (hydrated.transientError) {
    return {
      envelope: getLatestLocalEnvelope(),
      syncedCount: 0,
      cloudEventsBlocked: false,
      cancelled: false,
      transientError: true,
    };
  }

  if (hydrated.toUpload.length === 0) {
    return {
      envelope: getLatestLocalEnvelope(),
      syncedCount: 0,
      cloudEventsBlocked: false,
      cancelled: false,
      transientError: false,
    };
  }

  const pushed = await pushEventsBatch(adapter, hydrated.toUpload, maxEventsPerPass, params);
  if (pushed.cancelled) return cancelledOutcome();

  return {
    envelope: getLatestLocalEnvelope(),
    syncedCount: pushed.syncedIds.length,
    cloudEventsBlocked: pushed.blocked,
    cancelled: false,
    transientError: pushed.transientError,
  };
}

/**
 * Attempts an asynchronous single-event cloud upload for a newly recorded local event.
 * Skips immediately when `isCloudEventsBlocked()` is true and fails soft on permission errors.
 */
export async function syncRecordedEventToCloudController(
  params: SyncRecordedEventParams
): Promise<SyncRecordedEventOutcome> {
  const {
    uid,
    event,
    isCloudEventsBlocked,
    isCancelled,
    getLatestLocalEnvelope,
    applyLocalEnvelope,
    setCloudEventsBlocked,
    loadCloudAdapter = loadDefaultCloudAdapter,
    storage,
    nowMs,
  } = params;

  if (isCancelled()) {
    return {
      syncedCount: 0,
      cloudEventsBlocked: isCloudEventsBlocked(),
      skipped: true,
      cancelled: true,
    };
  }

  if (isCloudEventsBlocked()) {
    return {
      syncedCount: 0,
      cloudEventsBlocked: true,
      skipped: true,
      cancelled: false,
    };
  }

  let adapter: LearningHistoryCloudAdapter;
  try {
    adapter = await loadCloudAdapter();
  } catch {
    return {
      syncedCount: 0,
      cloudEventsBlocked: isCloudEventsBlocked(),
      skipped: false,
      cancelled: isCancelled(),
      transientError: !isCancelled(),
    };
  }

  if (isCancelled()) {
    return {
      syncedCount: 0,
      cloudEventsBlocked: isCloudEventsBlocked(),
      skipped: true,
      cancelled: true,
    };
  }

  if (isCloudEventsBlocked()) {
    return {
      syncedCount: 0,
      cloudEventsBlocked: true,
      skipped: true,
      cancelled: false,
    };
  }

  const pushed = await pushEventsBatch(adapter, [event], 1, {
    uid,
    getLatestLocalEnvelope,
    applyLocalEnvelope,
    setCloudEventsBlocked,
    isCancelled,
    storage,
    nowMs,
  });

  if (pushed.cancelled) {
    return {
      syncedCount: 0,
      cloudEventsBlocked: isCloudEventsBlocked(),
      skipped: false,
      cancelled: true,
    };
  }

  return {
    syncedCount: pushed.syncedIds.length,
    cloudEventsBlocked: pushed.blocked ? true : pushed.syncedIds.length > 0 ? false : isCloudEventsBlocked(),
    skipped: false,
    cancelled: false,
    transientError: pushed.transientError,
  };
}

/**
 * Executes a single-flight sync pass scoped per `(uid, epoch)` across hydration and bounded batch
 * draining (`<= 40` per batch with continuation), coalescing mid-flight triggers and avoiding
 * infinite loops on zero progress or permission-blocked states.
 */
export async function syncPendingHistoryQueueController(
  params: SyncPendingHistoryQueueParams
): Promise<MergeAndSyncHistoryOutcome> {
  const {
    syncInFlightRef,
    epoch = 0,
    forceRetryWhenEmpty = false,
    hydrate = true,
    drainAllBatches = true,
    manual = false,
    toastMode = 'none',
    isOffline = isDefaultOffline,
    onHydrated,
    onSettled,
    loadCloudAdapter = loadDefaultCloudAdapter,
    ...mergeParams
  } = params;

  const { uid, getLatestLocalEnvelope, isCancelled } = mergeParams;
  const batchLimit = sanitizeBatchLimit(mergeParams.maxEventsPerPass, true);

  const activeFlight = syncInFlightRef.current;
  if (activeFlight && activeFlight.uid === uid && activeFlight.epoch === epoch) {
    if (hydrate && !activeFlight.hydrationStarted) activeFlight.hydrateRequested = true;
    if (manual) activeFlight.manualRequested = true;
    activeFlight.rerunRequested = true;
    activeFlight.toastMode = mergeToastMode(activeFlight.toastMode ?? 'none', toastMode);
    return activeFlight.promise;
  }

  const initialEnvelope = getLatestLocalEnvelope();
  if (!forceRetryWhenEmpty && initialEnvelope.pendingUploadIds.length === 0) {
    return {
      envelope: initialEnvelope,
      syncedCount: 0,
      cloudEventsBlocked: false,
      cancelled: false,
      transientError: false,
    };
  }

  const entry: SyncInFlightEntry = {
    uid,
    epoch,
    hydrateRequested: hydrate,
    rerunRequested: false,
    manualRequested: manual,
    toastMode,
    promise: Promise.resolve({
      envelope: initialEnvelope,
      syncedCount: 0,
      cloudEventsBlocked: false,
      cancelled: false,
    }),
  };

  const run = (async (): Promise<MergeAndSyncHistoryOutcome> => {
    const cancelledOutcome = (): MergeAndSyncHistoryOutcome => ({
      envelope: getLatestLocalEnvelope(),
      syncedCount: 0,
      cloudEventsBlocked: false,
      cancelled: true,
    });

    if (isCancelled()) return cancelledOutcome();

    let adapter: LearningHistoryCloudAdapter;
    try {
      adapter = await loadCloudAdapter();
    } catch {
      const outcome: MergeAndSyncHistoryOutcome = {
        envelope: getLatestLocalEnvelope(),
        syncedCount: 0,
        cloudEventsBlocked: false,
        cancelled: isCancelled(),
        transientError: !isCancelled(),
      };
      onSettled?.(outcome, {
        toastMode: entry.toastMode ?? 'none',
        manual: Boolean(entry.manualRequested),
      });
      return outcome;
    }

    if (isCancelled()) return cancelledOutcome();

    let totalSynced = 0;
    let blocked = false;
    let transientError = false;
    let batchesRun = 0;
    const maxDrainBatches = Math.max(10, Math.ceil(MAX_LOCAL_LEARNING_EVENTS / batchLimit) + 5);

    do {
      entry.rerunRequested = false;

      if (entry.hydrateRequested) {
        entry.hydrateRequested = false;
        entry.hydrationStarted = true;
        const hydrated = await hydrateFromCloudOnce(adapter, mergeParams);
        if (hydrated.cancelled) return cancelledOutcome();
        if (hydrated.blocked) {
          blocked = true;
          break;
        }
        if (hydrated.transientError) {
          transientError = true;
          break;
        }
        onHydrated?.();
      }

      const failedInThisPass = new Set<string>();

      while (!isCancelled() && !isOffline() && batchesRun < maxDrainBatches) {
        const latest = getLatestLocalEnvelope();
        const candidates = selectPendingEventsForUpload(latest, uid, failedInThisPass);
        if (candidates.length === 0) break;

        const batch = candidates.slice(0, batchLimit);
        batchesRun += 1;

        const pushed = await pushEventsBatch(adapter, batch, batchLimit, mergeParams);
        if (pushed.cancelled) return cancelledOutcome();

        totalSynced += pushed.syncedIds.length;
        const ackedSet = new Set(pushed.syncedIds);
        for (const item of batch) {
          if (!ackedSet.has(item.eventId)) {
            failedInThisPass.add(item.eventId);
          }
        }

        if (pushed.blocked) {
          blocked = true;
          break;
        }

        if (pushed.ackedPendingCount === 0) {
          // Zero progress on this batch: stop immediately so we fall back to bounded backoff.
          transientError = true;
          break;
        }

        if (!drainAllBatches) {
          if (pushed.transientError) transientError = true;
          break;
        }

        // Yield between bounded batches so mid-flight events, clearHistory, and owner switches interleave cleanly.
        await Promise.resolve();
      }

      if (isCancelled()) return cancelledOutcome();
      if (blocked) break;

      if (failedInThisPass.size > 0 && getLatestLocalEnvelope().pendingUploadIds.length > 0) {
        transientError = true;
      }

      // If an explicit manual sync upgraded an already-failing push flight, run its hydrate once.
      if (transientError && entry.manualRequested && entry.hydrateRequested) {
        transientError = false;
      }
      if (!drainAllBatches) break;
      if (batchesRun >= maxDrainBatches && getLatestLocalEnvelope().pendingUploadIds.length) {
        transientError = true;
      }
    } while (
      !isCancelled() &&
      !blocked &&
      !transientError &&
      !isOffline() &&
      (entry.hydrateRequested ||
        entry.rerunRequested ||
        selectPendingEventsForUpload(getLatestLocalEnvelope(), uid).length > 0)
    );

    if (isCancelled()) return cancelledOutcome();

    const finalEnvelope = getLatestLocalEnvelope();
    const outcome: MergeAndSyncHistoryOutcome = {
      envelope: finalEnvelope,
      syncedCount: totalSynced,
      cloudEventsBlocked: blocked,
      cancelled: false,
      transientError,
    };

    onSettled?.(outcome, {
      toastMode: entry.toastMode ?? 'none',
      manual: Boolean(entry.manualRequested),
    });

    return outcome;
  })().finally(() => {
    if (syncInFlightRef.current === entry) {
      syncInFlightRef.current = null;
    }
  });

  entry.promise = run;
  syncInFlightRef.current = entry;
  return run;
}

/**
 * Manages offline-first learning history across Guest, Incognito, and Signed-in cloud modes.
 * Keeps `firestoreLearningHistory` dynamically imported only when an authenticated non-incognito
 * session with ready profile is active so initial guest bundles stay free of Firestore code.
 */
export function useLearningHistory({
  userUid,
  profileReady,
  incognito,
  showToast,
  loadCloudAdapter,
  maxEventsPerPass,
  retryDelaysMs,
}: UseLearningHistoryOptions): UseLearningHistoryResult {
  const initialLocalUid = normalizeLearningHistoryUid(userUid);

  const [localEnvelope, setLocalEnvelope] = useState<LocalLearningHistoryEnvelope>(() =>
    incognito
      ? createEmptyLearningHistoryEnvelope('local')
      : peekLocalLearningHistory(undefined, initialLocalUid ?? 'local')
  );
  const [incognitoEnvelope, setIncognitoEnvelope] = useState<LocalLearningHistoryEnvelope>(() =>
    createEmptyLearningHistoryEnvelope('incognito')
  );
  const [blockedCloudUid, setBlockedCloudUid] = useState<string | null>(null);
  const [syncBusy, setSyncBusy] = useState<SyncBusyState | null>(null);
  const [syncErrorState, setSyncErrorState] = useState<SyncErrorState | null>(null);

  const localEnvelopeRef = useRef<LocalLearningHistoryEnvelope>(localEnvelope);
  const incognitoEnvelopeRef = useRef<LocalLearningHistoryEnvelope>(incognitoEnvelope);
  const blockedCloudUidRef = useRef<string | null>(blockedCloudUid);
  const syncErrorStateRef = useRef<SyncErrorState | null>(syncErrorState);
  const syncEpochRef = useRef(0);
  const syncInFlightRef = useRef<SyncInFlightEntry | null>(null);
  const hydratedSessionRef = useRef<{ uid: string; epoch: number } | null>(null);
  const autoHydrateSuppressedEpochRef = useRef<number | null>(null);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const retryCountRef = useRef(0);
  const unmountedRef = useRef(false);
  const prevIncognitoRef = useRef(incognito);
  const prevLocalOwnerUidRef = useRef<string | undefined>(initialLocalUid);
  const didInitialReconcileRef = useRef(false);

  const loadCloudAdapterRef = useRef(loadCloudAdapter ?? loadDefaultCloudAdapter);
  loadCloudAdapterRef.current = loadCloudAdapter ?? loadDefaultCloudAdapter;

  const maxEventsPerPassRef = useRef(sanitizeBatchLimit(maxEventsPerPass, true));
  maxEventsPerPassRef.current = sanitizeBatchLimit(maxEventsPerPass, true);

  const retryDelaysRef = useRef(normalizeRetryDelays(retryDelaysMs));
  retryDelaysRef.current = normalizeRetryDelays(retryDelaysMs);

  const renderState = resolveLearningHistoryRenderState({
    userUid,
    profileReady,
    incognito,
    localEnvelope,
    incognitoEnvelope,
    blockedCloudUid,
    syncBusy,
    syncErrorUid: syncErrorState?.uid ?? null,
  });

  const { normalizedUid, activeLocalOwnerId, cloudSyncUid } = renderState;

  const incognitoRef = useRef(incognito);
  incognitoRef.current = incognito;

  const localOwnerUidRef = useRef<string | undefined>(normalizedUid);
  localOwnerUidRef.current = normalizedUid;

  const activeLocalOwnerIdRef = useRef<string>(activeLocalOwnerId);
  activeLocalOwnerIdRef.current = activeLocalOwnerId;

  const cloudSyncUidRef = useRef<string | undefined>(cloudSyncUid);
  cloudSyncUidRef.current = cloudSyncUid;

  blockedCloudUidRef.current = blockedCloudUid;
  syncErrorStateRef.current = syncErrorState;

  const showToastRef = useRef(showToast);
  showToastRef.current = showToast;

  const clearRetryTimer = useCallback(() => {
    if (retryTimerRef.current !== null) {
      globalThis.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
  }, []);

  const applyLocalEnvelope = useCallback((next: LocalLearningHistoryEnvelope) => {
    localEnvelopeRef.current = next;
    setLocalEnvelope(next);
  }, []);

  const applyIncognitoEnvelope = useCallback((next: LocalLearningHistoryEnvelope) => {
    incognitoEnvelopeRef.current = next;
    setIncognitoEnvelope(next);
  }, []);

  const applyCloudEventsBlockedFor = useCallback((uid: string, blocked: boolean) => {
    if (blocked) {
      blockedCloudUidRef.current = uid;
      setBlockedCloudUid(uid);
    } else if (blockedCloudUidRef.current === uid) {
      blockedCloudUidRef.current = null;
      setBlockedCloudUid(null);
    }
  }, []);

  const applySyncErrorFor = useCallback((uid: string, epoch: number, hasError: boolean) => {
    if (hasError) {
      const next = { uid, epoch };
      syncErrorStateRef.current = next;
      setSyncErrorState(next);
    } else if (syncErrorStateRef.current && syncErrorStateRef.current.uid === uid) {
      syncErrorStateRef.current = null;
      setSyncErrorState(null);
    }
  }, []);

  const beginSyncFlight = useCallback((uid: string, epoch: number) => {
    if (unmountedRef.current || syncEpochRef.current !== epoch || cloudSyncUidRef.current !== uid) {
      return;
    }
    setSyncBusy((prev) => advanceSyncBusyFlight(prev, uid, epoch));
  }, []);

  const endSyncFlight = useCallback((uid: string, epoch: number) => {
    setSyncBusy((prev) => releaseSyncBusyFlight(prev, uid, epoch));
  }, []);

  const getEnvelopeForUid = useCallback((uid: string): LocalLearningHistoryEnvelope => {
    return localEnvelopeRef.current.ownerId === uid
      ? localEnvelopeRef.current
      : loadLocalLearningHistory(undefined, uid);
  }, []);

  const isSessionHydrated = useCallback((uid: string, epoch: number): boolean => {
    return (
      hydratedSessionRef.current !== null &&
      hydratedSessionRef.current.uid === uid &&
      hydratedSessionRef.current.epoch === epoch
    );
  }, []);

  const runUnifiedSync = useCallback(
    (trigger: {
      reason: SyncTriggerReason;
      uid: string;
      epoch: number;
      forceHydrate?: boolean;
    }): Promise<MergeAndSyncHistoryOutcome> => {
      const { reason, uid, epoch, forceHydrate = false } = trigger;
      const isCancelled = () =>
        unmountedRef.current ||
        syncEpochRef.current !== epoch ||
        incognitoRef.current ||
        cloudSyncUidRef.current !== uid;

      if (isCancelled() || isDefaultOffline()) {
        return Promise.resolve({
          envelope: getEnvelopeForUid(uid),
          syncedCount: 0,
          cloudEventsBlocked: false,
          cancelled: isCancelled(),
        });
      }

      const isManual = reason === 'manual';
      if (!isManual && blockedCloudUidRef.current === uid) {
        return Promise.resolve({
          envelope: getEnvelopeForUid(uid),
          syncedCount: 0,
          cloudEventsBlocked: true,
          cancelled: false,
        });
      }

      if (isManual || reason === 'reconnect') {
        clearRetryTimer();
        retryCountRef.current = 0;
      }

      const wasAlreadyErrored =
        syncErrorStateRef.current?.uid === uid && syncErrorStateRef.current?.epoch === epoch;

      if (isManual) {
        applyCloudEventsBlockedFor(uid, false);
        applySyncErrorFor(uid, epoch, false);
      }

      const shouldHydrate =
        forceHydrate ||
        isManual ||
        (!isSessionHydrated(uid, epoch) && autoHydrateSuppressedEpochRef.current !== epoch);

      const toastMode: SyncToastMode =
        reason === 'manual'
          ? 'manual'
          : reason === 'reconnect' || reason === 'visibility'
            ? 'reconnect'
            : reason === 'event'
              ? 'none'
              : 'bulk';

      const alreadyInFlight =
        syncInFlightRef.current !== null &&
        syncInFlightRef.current.uid === uid &&
        syncInFlightRef.current.epoch === epoch;

      if (!alreadyInFlight) {
        beginSyncFlight(uid, epoch);
      }

      const flightPromise = syncPendingHistoryQueueController({
        uid,
        epoch,
        syncInFlightRef,
        forceRetryWhenEmpty: shouldHydrate,
        hydrate: shouldHydrate,
        drainAllBatches: true,
        manual: isManual,
        toastMode,
        maxEventsPerPass: maxEventsPerPassRef.current,
        loadCloudAdapter: () => loadCloudAdapterRef.current(),
        getLatestLocalEnvelope: () => getEnvelopeForUid(uid),
        applyLocalEnvelope: (next) => {
          if (!isCancelled()) {
            applyLocalEnvelope(next);
          }
        },
        setCloudEventsBlocked: (blocked) => {
          if (!isCancelled()) {
            applyCloudEventsBlockedFor(uid, blocked);
            if (blocked) {
              clearRetryTimer();
              applySyncErrorFor(uid, epoch, false);
            }
          }
        },
        isCancelled,
        onHydrated: () => {
          if (!isCancelled()) {
            hydratedSessionRef.current = { uid, epoch };
            autoHydrateSuppressedEpochRef.current = null;
          }
        },
        onSettled: (outcome, meta) => {
          if (isCancelled() || outcome.cancelled) return;

          if (outcome.cloudEventsBlocked) {
            clearRetryTimer();
            applySyncErrorFor(uid, epoch, false);
            return;
          }

          if (outcome.transientError) {
            if (isDefaultOffline()) {
              return;
            }
            const delays = retryDelaysRef.current;
            const allowAutoRetry = !meta.manual && !(reason === 'visibility' && wasAlreadyErrored);
            if (allowAutoRetry && retryCountRef.current < delays.length) {
              const delayMs = delays[retryCountRef.current];
              retryCountRef.current += 1;
              clearRetryTimer();
              retryTimerRef.current = globalThis.setTimeout(() => {
                retryTimerRef.current = null;
                if (!isCancelled() && !isDefaultOffline()) {
                  void runUnifiedSync({ reason: 'retry', uid, epoch });
                }
              }, delayMs);
              return;
            }
            applySyncErrorFor(uid, epoch, true);
            return;
          }

          clearRetryTimer();
          retryCountRef.current = 0;
          applySyncErrorFor(uid, epoch, false);

          if (outcome.syncedCount <= 0) return;
          if (meta.toastMode === 'manual') {
            showToastRef.current?.(
              `Synced ${outcome.syncedCount} ${outcome.syncedCount === 1 ? 'learning event' : 'learning events'} to cloud`
            );
          } else if (meta.toastMode === 'reconnect') {
            showToastRef.current?.(
              `Synced ${outcome.syncedCount} queued ${outcome.syncedCount === 1 ? 'event' : 'events'} to cloud`
            );
          } else if (
            meta.toastMode === 'bulk' &&
            outcome.syncedCount >= BULK_SYNC_TOAST_THRESHOLD
          ) {
            showToastRef.current?.(`Synced ${outcome.syncedCount} learning events to cloud`);
          }
        },
      }).catch((): MergeAndSyncHistoryOutcome => {
        const cancelled = isCancelled();
        if (!cancelled) applySyncErrorFor(uid, epoch, true);
        return {
          envelope: getEnvelopeForUid(uid), syncedCount: 0, cloudEventsBlocked: false,
          cancelled, transientError: !cancelled,
        };
      });

      return alreadyInFlight ? flightPromise : flightPromise.finally(() => endSyncFlight(uid, epoch));
    },
    [
      applyCloudEventsBlockedFor,
      applyLocalEnvelope,
      applySyncErrorFor,
      beginSyncFlight,
      clearRetryTimer,
      endSyncFlight,
      getEnvelopeForUid,
      isSessionHydrated,
    ]
  );

  // Track unmount so all active promises and scheduled backoff timers terminate cleanly.
  useEffect(() => {
    unmountedRef.current = false;
    return () => {
      unmountedRef.current = true;
      syncEpochRef.current += 1;
      clearRetryTimer();
      syncInFlightRef.current = null;
    };
  }, [clearRetryTimer]);

  // Reconcile durable local ownership (`userUid` when known, even before `profileReady`)
  // and memory-only Incognito transitions without wiping durable pending queues.
  useEffect(() => {
    const wasIncognito = prevIncognitoRef.current;
    const isInitialMount = !didInitialReconcileRef.current;
    didInitialReconcileRef.current = true;
    prevIncognitoRef.current = incognito;

    syncEpochRef.current += 1;
    clearRetryTimer();
    retryCountRef.current = 0;
    hydratedSessionRef.current = null;
    autoHydrateSuppressedEpochRef.current = null;

    if (incognito) {
      if (!wasIncognito || isInitialMount) {
        applyIncognitoEnvelope(createEmptyLearningHistoryEnvelope('incognito'));
      }
      setSyncBusy(null);
      blockedCloudUidRef.current = null;
      setBlockedCloudUid(null);
      syncErrorStateRef.current = null;
      setSyncErrorState(null);
      syncInFlightRef.current = null;
      return;
    }

    const exitedIncognito = wasIncognito && !incognito;
    if (exitedIncognito) {
      applyIncognitoEnvelope(createEmptyLearningHistoryEnvelope('incognito'));
    }

    if (blockedCloudUidRef.current !== null && blockedCloudUidRef.current !== normalizedUid) {
      blockedCloudUidRef.current = null;
      setBlockedCloudUid(null);
    }
    if (syncErrorStateRef.current !== null && syncErrorStateRef.current.uid !== normalizedUid) {
      syncErrorStateRef.current = null;
      setSyncErrorState(null);
    }

    const transition = reconcileAuthTransitionController({
      prevOwnerUid: prevLocalOwnerUidRef.current,
      nextOwnerUid: normalizedUid,
      incognito: false,
      forceReload: isInitialMount || exitedIncognito,
      localEnvelopeRef,
      applyLocalEnvelope,
    });
    prevLocalOwnerUidRef.current = transition.nextTrackedOwnerUid;
  }, [
    activeLocalOwnerId,
    normalizedUid,
    incognito,
    applyIncognitoEnvelope,
    applyLocalEnvelope,
    clearRetryTimer,
  ]);

  // Another tab can consume the guest log at sign-in. Discard its old snapshot
  // before a fresh guest event could write those records back into guest storage.
  useEffect(() => {
    if (activeLocalOwnerId !== 'local' || incognito || typeof window === 'undefined') return;
    const onStorage = (event: StorageEvent) => {
      if (activeLocalOwnerIdRef.current !== 'local' || incognitoRef.current) return;
      if (event.key === null || event.key === getLearningHistoryStorageKey('local')) {
        applyLocalEnvelope(peekLocalLearningHistory(undefined, 'local'));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [activeLocalOwnerId, incognito, applyLocalEnvelope]);

  // Hydrate and drain cloud events once `profileReady` grants cloud permission for `cloudSyncUid`.
  useEffect(() => {
    syncEpochRef.current += 1;
    const effectEpoch = syncEpochRef.current;
    clearRetryTimer();
    retryCountRef.current = 0;
    hydratedSessionRef.current = null;
    autoHydrateSuppressedEpochRef.current = null;

    if (!cloudSyncUid) {
      setSyncBusy(null);
      syncErrorStateRef.current = null;
      setSyncErrorState(null);
      return;
    }

    blockedCloudUidRef.current = null;
    setBlockedCloudUid(null);
    syncErrorStateRef.current = null;
    setSyncErrorState(null);

    if (!isDefaultOffline()) {
      void runUnifiedSync({
        reason: 'auto',
        uid: cloudSyncUid,
        epoch: effectEpoch,
        forceHydrate: true,
      });
    }

    return () => {
      clearRetryTimer();
      endSyncFlight(cloudSyncUid, effectEpoch);
      if (
        syncInFlightRef.current &&
        syncInFlightRef.current.uid === cloudSyncUid &&
        syncInFlightRef.current.epoch === effectEpoch
      ) {
        syncInFlightRef.current = null;
      }
    };
  }, [cloudSyncUid, clearRetryTimer, endSyncFlight, runUnifiedSync]);

  const syncNow = useCallback(async (): Promise<number> => {
    const activeUid = incognitoRef.current ? undefined : cloudSyncUidRef.current;
    if (!activeUid || isDefaultOffline()) return 0;

    const callEpoch = syncEpochRef.current;
    const outcome = await runUnifiedSync({
      reason: 'manual',
      uid: activeUid,
      epoch: callEpoch,
      forceHydrate: true,
    });
    return outcome.cancelled || syncEpochRef.current !== callEpoch ? 0 : outcome.syncedCount;
  }, [runUnifiedSync]);

  // Recover missed hydration or queued offline learning events when connectivity returns or tab refocuses.
  useEffect(() => {
    if (typeof window === 'undefined' || !cloudSyncUid || incognito) return;

    const triggerRecovery = (reason: 'reconnect' | 'visibility') => {
      if (isDefaultOffline()) return;
      if (blockedCloudUidRef.current === cloudSyncUid) return;

      const currentEpoch = syncEpochRef.current;
      const latest = getEnvelopeForUid(cloudSyncUid);
      const needsHydrate =
        !isSessionHydrated(cloudSyncUid, currentEpoch) &&
        autoHydrateSuppressedEpochRef.current !== currentEpoch;
      const hasPending = latest.pendingUploadIds.length > 0;
      const hasUnresolvedError =
        reason === 'reconnect' &&
        syncErrorStateRef.current?.uid === cloudSyncUid &&
        syncErrorStateRef.current?.epoch === currentEpoch;

      if (!needsHydrate && !hasPending && !hasUnresolvedError) return;

      void runUnifiedSync({
        reason,
        uid: cloudSyncUid,
        epoch: currentEpoch,
      });
    };

    const onOnline = () => triggerRecovery('reconnect');
    const onVisibility = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        triggerRecovery('visibility');
      }
    };

    window.addEventListener('online', onOnline);
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', onVisibility);
    }
    return () => {
      window.removeEventListener('online', onOnline);
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', onVisibility);
      }
    };
  }, [cloudSyncUid, incognito, getEnvelopeForUid, isSessionHydrated, runUnifiedSync]);

  const recordEvent = useCallback(
    (input: LearningEventInput): LearningEvent => {
      const currentIncognito = incognitoRef.current;
      const activeLocalUid = currentIncognito ? undefined : localOwnerUidRef.current;
      const activeCloudUid = currentIncognito ? undefined : cloudSyncUidRef.current;

      const outcome = recordHistoryEvent({
        input,
        incognito: currentIncognito,
        localOwnerUid: activeLocalUid,
        cloudSyncReady: Boolean(activeCloudUid),
        localEnvelopeRef,
        incognitoEnvelopeRef,
        onLocalEnvelopeChange: applyLocalEnvelope,
        onIncognitoEnvelopeChange: applyIncognitoEnvelope,
      });

      if (
        outcome.shouldUploadToCloud &&
        activeCloudUid &&
        blockedCloudUidRef.current !== activeCloudUid &&
        !isDefaultOffline()
      ) {
        retryCountRef.current = 0;
        clearRetryTimer();
        void runUnifiedSync({
          reason: 'event',
          uid: activeCloudUid,
          epoch: syncEpochRef.current,
        });
      }

      return outcome.event;
    },
    [applyIncognitoEnvelope, applyLocalEnvelope, clearRetryTimer, runUnifiedSync]
  );

  const recordEvents = useCallback(
    (inputs: readonly LearningEventInput[]): LearningEvent[] => {
      if (inputs.length === 0) return [];
      const currentIncognito = incognitoRef.current;
      const activeLocalUid = currentIncognito ? undefined : localOwnerUidRef.current;
      const activeCloudUid = currentIncognito ? undefined : cloudSyncUidRef.current;

      const outcome = recordHistoryEventsBatch({
        inputs,
        incognito: currentIncognito,
        localOwnerUid: activeLocalUid,
        cloudSyncReady: Boolean(activeCloudUid),
        localEnvelopeRef,
        incognitoEnvelopeRef,
        onLocalEnvelopeChange: applyLocalEnvelope,
        onIncognitoEnvelopeChange: applyIncognitoEnvelope,
      });

      if (
        outcome.shouldUploadToCloud &&
        activeCloudUid &&
        blockedCloudUidRef.current !== activeCloudUid &&
        !isDefaultOffline()
      ) {
        retryCountRef.current = 0;
        clearRetryTimer();
        void runUnifiedSync({
          reason: 'event',
          uid: activeCloudUid,
          epoch: syncEpochRef.current,
        });
      }

      return outcome.events;
    },
    [applyIncognitoEnvelope, applyLocalEnvelope, clearRetryTimer, runUnifiedSync]
  );

  const exportHistoryJson = useCallback((): string => {
    if (incognitoRef.current) {
      return serializeLearningHistoryExport(incognitoEnvelopeRef.current);
    }
    const targetOwner = activeLocalOwnerIdRef.current;
    const current =
      localEnvelopeRef.current.ownerId === targetOwner
        ? localEnvelopeRef.current
        : peekLocalLearningHistory(undefined, targetOwner);
    return serializeLearningHistoryExport(current);
  }, []);

  const clearHistory = useCallback((): void => {
    syncEpochRef.current += 1;
    const clearedEpoch = syncEpochRef.current;
    clearRetryTimer();
    retryCountRef.current = 0;
    hydratedSessionRef.current = null;
    autoHydrateSuppressedEpochRef.current = clearedEpoch;
    syncInFlightRef.current = null;
    setSyncBusy(null);
    syncErrorStateRef.current = null;
    setSyncErrorState(null);

    if (incognitoRef.current) {
      applyIncognitoEnvelope(createEmptyLearningHistoryEnvelope('incognito'));
      return;
    }

    const targetOwner = activeLocalOwnerIdRef.current;
    clearLocalLearningHistory(undefined, targetOwner);
    const empty = createEmptyLearningHistoryEnvelope(targetOwner);
    if (localEnvelopeRef.current.ownerId === targetOwner && targetOwner !== 'local') {
      empty.lastSyncedAtMs = localEnvelopeRef.current.lastSyncedAtMs;
    }
    applyLocalEnvelope(empty);
  }, [applyIncognitoEnvelope, applyLocalEnvelope, clearRetryTimer]);

  const {
    envelope,
    cloudEventsBlocked: effectiveCloudBlocked,
    isSyncing: effectiveIsSyncing,
    syncError: effectiveSyncError,
  } = renderState;

  const summaries = useMemo(() => reduceEnvelopeSummaries(envelope), [envelope]);

  const stats = useMemo(
    () =>
      computeLearningHistoryStats(
        envelope,
        summaries,
        effectiveCloudBlocked,
        effectiveSyncError
      ),
    [envelope, summaries, effectiveCloudBlocked, effectiveSyncError]
  );

  return {
    envelope,
    summaries,
    events: envelope.events,
    stats,
    cloudEventsBlocked: effectiveCloudBlocked,
    isSyncing: effectiveIsSyncing,
    recordEvent,
    recordEvents,
    syncNow,
    exportHistoryJson,
    clearHistory,
  };
}
