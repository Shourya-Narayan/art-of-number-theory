import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  acknowledgeCloudProgressEntry,
  captureProgressHookSession,
  createEmptyScopedProgressState,
  getPendingProgressUploadCount,
  LOCAL_PROGRESS_STORAGE_KEY,
  importGuestProgressToUid,
  loadScopedProgressState,
  mergeScopedProgressStates,
  normalizeProgressOwner,
  normalizeSignedInProgressUid,
  parseUidScopedProgressRawString,
  persistScopedProgressSnapshot,
  readExistingUidProgressState,
  readUidScopedProgressRawString,
  reconcileCloudProgressSnapshot,
  registerProgressHookOwner,
  runSerializedProgressUpload,
  type ScopedProgressState,
  type StorageLike,
} from '../lib/localStudyStore';
import type { ProgressChanges, ProgressItem, ProofProgressDoc } from '../lib/firestoreProgress';

export interface UseProofProgressOptions {
  userUid: string | undefined;
  profileReady: boolean;
  profileError: boolean;
  retryProfile: () => void;
  incognito: boolean;
  showToast: (msg: string) => void;
  cloudAdapter?: ProofProgressCloudAdapter;
  loadCloudAdapter?: () => Promise<ProofProgressCloudAdapter>;
  storage?: StorageLike | null;
  maxUploadsPerPass?: number;
  backoffDelaysMs?: readonly number[];
}

export interface ProgressUpdateOptions {
  cloudConfirmed?: boolean;
  expectedSeq?: number;
  writeSeq?: number;
  cloudError?: boolean;
}

export interface UseProofProgressResult {
  progressMap: Record<string, ProofProgressDoc>;
  progressState: 'loading' | 'ready' | 'error';
  pendingUploadCount: number;
  isSyncing: boolean;
  retryProgress: () => void;
  handleProgressUpdated: (doc: ProofProgressDoc, options?: ProgressUpdateOptions) => void;
}

export interface ConfirmedCloudSnapshot {
  uid: string;
  docs: Record<string, ProofProgressDoc>;
  hasFullSnapshot?: boolean;
  error?: boolean;
}

export interface ProofProgressCloudAdapter {
  loadAllProgress: (uid: string) => Promise<Record<string, ProofProgressDoc>>;
  upsertProofProgress: (
    uid: string,
    item: ProgressItem,
    changes: ProgressChanges
  ) => Promise<ProofProgressDoc>;
}

export interface ReconcileProgressAuthParams {
  userUid: string | undefined;
  incognito: boolean;
  storage?: StorageLike | null;
  nowMs?: number;
}

export interface ReconcileProgressAuthResult {
  activeOwner: string;
  scopedState: ScopedProgressState;
  importedGuestKeys: string[];
}

export interface HydrateProgressParams {
  uid: string;
  isCancelled: () => boolean;
  getLatestState: () => ScopedProgressState;
  applyState: (nextState: ScopedProgressState, confirmed: ConfirmedCloudSnapshot) => void;
  loadCloudAdapter?: () => Promise<ProofProgressCloudAdapter>;
  storage?: StorageLike | null;
  maxUploadsPerPass?: number;
  nowMs?: number;
}

export interface HydrateProgressOutcome {
  cancelled: boolean;
  uploadedCount: number;
  failedCount: number;
  failedSeqByKey: Map<string, number>;
  remainingPendingCount: number;
  hasMore: boolean;
  error: boolean;
}

export interface SyncPendingBatchParams {
  uid: string;
  isCancelled: () => boolean;
  getLatestState: () => ScopedProgressState;
  applyState: (nextState: ScopedProgressState, confirmed: ConfirmedCloudSnapshot) => void;
  loadCloudAdapter?: () => Promise<ProofProgressCloudAdapter>;
  storage?: StorageLike | null;
  maxUploadsPerPass?: number;
  excludeFailedSeqByKey?: ReadonlyMap<string, number>;
  hasFullSnapshot?: boolean;
}

export interface ApplyProgressUpdateParams {
  doc: ProofProgressDoc;
  options?: ProgressUpdateOptions;
  incognito: boolean;
  userUid: string | undefined;
  scopedStateRef: { current: ScopedProgressState };
  incognitoMapRef: { current: Record<string, ProofProgressDoc> };
  confirmedCloudRef: { current: ConfirmedCloudSnapshot | null };
  applyScopedState: (next: ScopedProgressState) => void;
  applyIncognitoMap: (next: Record<string, ProofProgressDoc>) => void;
  applyConfirmedCloud: (next: ConfirmedCloudSnapshot | null) => void;
  storage?: StorageLike | null;
}

export const DEFAULT_MAX_UPLOADS_PER_PASS = 25;
export const DEFAULT_PROGRESS_BACKOFF_DELAYS_MS: readonly number[] = [1000, 2000, 4000, 8000];

async function loadDefaultCloudAdapter(): Promise<ProofProgressCloudAdapter> {
  return import('../lib/studyStore');
}

function clampMaxUploadsPerPass(maxUploadsPerPass?: number): number {
  const raw =
    typeof maxUploadsPerPass === 'number' && Number.isFinite(maxUploadsPerPass)
      ? Math.trunc(maxUploadsPerPass)
      : DEFAULT_MAX_UPLOADS_PER_PASS;
  return Math.min(DEFAULT_MAX_UPLOADS_PER_PASS, Math.max(1, raw));
}

function makeEmptyOutcome(cancelled: boolean, error: boolean): HydrateProgressOutcome {
  return {
    cancelled,
    uploadedCount: 0,
    failedCount: 0,
    failedSeqByKey: new Map(),
    remainingPendingCount: 0,
    hasMore: false,
    error,
  };
}

function buildErrorConfirmedSnapshot(
  uid: string,
  latest: ScopedProgressState
): ConfirmedCloudSnapshot {
  const hasMatchingState = latest.ownerId === uid;
  return {
    uid,
    docs: hasMatchingState ? latest.confirmedDocs : Object.create(null),
    hasFullSnapshot: hasMatchingState ? latest.hasConfirmedSnapshot : false,
    error: true,
  };
}

function countRemainingPending(state: ScopedProgressState): number {
  let count = 0;
  for (const key of state.pendingKeys) {
    if (state.localDocs[key]) count += 1;
  }
  return count;
}

function hasEligiblePendingItems(
  state: ScopedProgressState,
  failedSeqByKey: ReadonlyMap<string, number>
): boolean {
  for (const key of state.pendingKeys) {
    if (!state.localDocs[key]) continue;
    const seq = state.localSeqByKey[key] ?? 0;
    if (failedSeqByKey.get(key) !== seq) {
      return true;
    }
  }
  return false;
}

function getSortedEligiblePendingKeys(
  state: ScopedProgressState,
  excludeFailedSeqByKey?: ReadonlyMap<string, number>
): string[] {
  const candidates: ProofProgressDoc[] = [];
  for (const key of state.pendingKeys) {
    const doc = state.localDocs[key];
    if (!doc) continue;
    const seq = state.localSeqByKey[key] ?? 0;
    if (excludeFailedSeqByKey && excludeFailedSeqByKey.get(key) === seq) {
      continue;
    }
    candidates.push(doc);
  }
  candidates.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  return candidates.map((d) => d.itemKey);
}

async function executeProgressUploadBatch(params: {
  uid: string;
  initialState: ScopedProgressState;
  initialStorageRaw: string | null;
  lastAppliedState: ScopedProgressState;
  candidateKeys: readonly string[];
  adapter: ProofProgressCloudAdapter;
  isCancelled: () => boolean;
  getLatestState: () => ScopedProgressState;
  applyState: (nextState: ScopedProgressState, confirmed: ConfirmedCloudSnapshot) => void;
  storage?: StorageLike | null;
  maxUploadsPerPass: number;
  hasFullSnapshot: boolean;
}): Promise<HydrateProgressOutcome> {
  const {
    uid,
    initialState,
    initialStorageRaw,
    candidateKeys,
    adapter,
    isCancelled,
    getLatestState,
    applyState,
    storage,
    maxUploadsPerPass,
    hasFullSnapshot,
  } = params;

  let workingState = initialState;
  let lastKnownRaw = initialStorageRaw;
  let lastApplied = params.lastAppliedState;
  let uploadedCount = 0;
  let attemptedCount = 0;
  let sawExternalMutation = false;
  const failedSeqByKey = new Map<string, number>();

  const syncWorkingWithMutations = (): ScopedProgressState => {
    const memLatest = getLatestState();
    if (memLatest !== lastApplied && memLatest.ownerId === uid) {
      workingState = mergeScopedProgressStates(workingState, memLatest, uid);
      lastApplied = memLatest;
      sawExternalMutation = true;
    }
    if (storage !== null) {
      const rawNow = readUidScopedProgressRawString(uid, storage);
      if (rawNow !== null && rawNow !== lastKnownRaw) {
        const parsed = parseUidScopedProgressRawString(uid, rawNow);
        workingState = mergeScopedProgressStates(workingState, parsed, uid);
        lastKnownRaw = rawNow;
        sawExternalMutation = true;
      }
    }
    return workingState;
  };

  for (const itemKey of candidateKeys) {
    if (attemptedCount >= maxUploadsPerPass) break;
    if (isCancelled()) {
      return {
        cancelled: true,
        uploadedCount,
        failedCount: failedSeqByKey.size,
        failedSeqByKey,
        remainingPendingCount: countRemainingPending(workingState),
        hasMore: false,
        error: false,
      };
    }

    workingState = syncWorkingWithMutations();
    const preLockDoc = workingState.localDocs[itemKey];
    if (!preLockDoc || !workingState.pendingKeys.includes(itemKey)) {
      continue;
    }

    attemptedCount += 1;

    const itemResult = await runSerializedProgressUpload<'uploaded' | 'skipped' | 'cancelled' | 'failed'>(
      uid,
      itemKey,
      async () => {
        if (isCancelled()) return 'cancelled';

        workingState = syncWorkingWithMutations();
        const latestDoc = workingState.localDocs[itemKey];
        if (!latestDoc || !workingState.pendingKeys.includes(itemKey)) {
          return 'skipped';
        }

        const capturedSeq = workingState.localSeqByKey[itemKey] ?? 0;
        try {
          const committed = await adapter.upsertProofProgress(
            uid,
            {
              chapter: latestDoc.chapter,
              id: latestDoc.itemId,
              badge: latestDoc.badge,
              title: latestDoc.title,
            },
            {
              status: latestDoc.status,
              bookmarked: latestDoc.bookmarked,
              note: latestDoc.note,
            }
          );

          if (isCancelled()) return 'cancelled';

          if (committed.ownerId !== uid || committed.itemKey !== itemKey) {
            failedSeqByKey.set(itemKey, capturedSeq);
            return 'failed';
          }

          workingState = syncWorkingWithMutations();
          const ack = acknowledgeCloudProgressEntry(uid, committed, capturedSeq, storage, {
            preloadedState: workingState,
          });
          workingState = ack.state;
          if (ack.serializedRaw !== undefined && ack.serializedRaw !== null) {
            lastKnownRaw = ack.serializedRaw;
          }
          return 'uploaded';
        } catch {
          failedSeqByKey.set(itemKey, capturedSeq);
          return 'failed';
        }
      }
    );

    if (itemResult === 'cancelled' || isCancelled()) {
      return {
        cancelled: true,
        uploadedCount,
        failedCount: failedSeqByKey.size,
        failedSeqByKey,
        remainingPendingCount: countRemainingPending(workingState),
        hasMore: false,
        error: false,
      };
    }

    if (itemResult === 'uploaded') {
      uploadedCount += 1;
    }
  }

  if (isCancelled()) {
    return {
      cancelled: true,
      uploadedCount,
      failedCount: failedSeqByKey.size,
      failedSeqByKey,
      remainingPendingCount: countRemainingPending(workingState),
      hasMore: false,
      error: false,
    };
  }

  workingState = syncWorkingWithMutations();
  if (uploadedCount > 0 || sawExternalMutation) {
    applyState(workingState, {
      uid,
      docs: workingState.confirmedDocs,
      hasFullSnapshot,
    });
  }

  return {
    cancelled: false,
    uploadedCount,
    failedCount: failedSeqByKey.size,
    failedSeqByKey,
    remainingPendingCount: countRemainingPending(workingState),
    hasMore: hasEligiblePendingItems(workingState, failedSeqByKey),
    error: false,
  };
}

/**
 * Reconciles durable progress state across Guest, Incognito, and Signed-in UID transitions.
 * - Incognito stays purely in memory and never reads or writes storage.
 * - Signed-in sessions use `userUid` immediately (even before `profileReady`) and import
 *   legitimate unimported guest changes at most once per note revision.
 * - Guest sessions load only `'local'` entries after partitioning any legacy mixed-owner records.
 */
export function reconcileProgressAuthTransition(
  params: ReconcileProgressAuthParams
): ReconcileProgressAuthResult {
  const { userUid, incognito, storage, nowMs } = params;
  if (incognito) {
    return {
      activeOwner: 'incognito',
      scopedState: createEmptyScopedProgressState('incognito'),
      importedGuestKeys: [],
    };
  }

  const trimmedUid = normalizeSignedInProgressUid(userUid);
  if (!trimmedUid) {
    return {
      activeOwner: 'local',
      scopedState: loadScopedProgressState('local', storage),
      importedGuestKeys: [],
    };
  }

  const imported = importGuestProgressToUid(trimmedUid, storage, { nowMs });
  return {
    activeOwner: trimmedUid,
    scopedState: imported.state,
    importedGuestKeys: imported.importedKeys,
  };
}

/**
 * Hydrates confirmed cloud progress from Firestore for `uid`, reconciles against live local
 * progress without clobbering mid-flight edits, and uploads a bounded batch of pending local
 * changes with sequence-checked acknowledgements.
 */
export async function hydrateAndSyncProofProgressController(
  params: HydrateProgressParams
): Promise<HydrateProgressOutcome> {
  const {
    uid,
    isCancelled,
    getLatestState,
    applyState,
    loadCloudAdapter = loadDefaultCloudAdapter,
    storage,
    maxUploadsPerPass = DEFAULT_MAX_UPLOADS_PER_PASS,
    nowMs,
  } = params;

  if (isCancelled()) {
    return makeEmptyOutcome(true, false);
  }

  let adapter: ProofProgressCloudAdapter;
  try {
    adapter = await loadCloudAdapter();
  } catch {
    if (!isCancelled()) {
      const latest = getLatestState();
      applyState(latest, buildErrorConfirmedSnapshot(uid, latest));
    }
    return makeEmptyOutcome(isCancelled(), !isCancelled());
  }

  if (isCancelled()) {
    return makeEmptyOutcome(true, false);
  }

  const preReadMem = getLatestState();
  const preReadStored =
    storage !== null ? readExistingUidProgressState(uid, storage) : null;
  const readStartState = mergeScopedProgressStates(preReadStored, preReadMem, uid);
  const readStartConfirmedKeys = new Set(Object.keys(readStartState.confirmedDocs));
  const readStartSeqByKey = { ...readStartState.localSeqByKey };

  let cloudDocs: Record<string, ProofProgressDoc>;
  try {
    cloudDocs = await adapter.loadAllProgress(uid);
  } catch {
    if (!isCancelled()) {
      const latest = getLatestState();
      applyState(latest, buildErrorConfirmedSnapshot(uid, latest));
    }
    return makeEmptyOutcome(isCancelled(), !isCancelled());
  }

  if (isCancelled()) {
    return makeEmptyOutcome(true, false);
  }

  if (storage !== null) {
    importGuestProgressToUid(uid, storage, { nowMs });
  }

  const reconciled = reconcileCloudProgressSnapshot(uid, cloudDocs, storage, {
    fallbackState: getLatestState(),
    readStartConfirmedKeys,
    readStartSeqByKey,
  });
  const initialRaw = storage !== null ? readUidScopedProgressRawString(uid, storage) : null;

  applyState(reconciled.state, {
    uid,
    docs: reconciled.state.confirmedDocs,
    hasFullSnapshot: true,
    error: false,
  });

  if (reconciled.toUpload.length === 0) {
    return makeEmptyOutcome(isCancelled(), false);
  }

  return executeProgressUploadBatch({
    uid,
    initialState: reconciled.state,
    initialStorageRaw: initialRaw,
    lastAppliedState: reconciled.state,
    candidateKeys: reconciled.toUpload.map((candidate) => candidate.itemKey),
    adapter,
    isCancelled,
    getLatestState,
    applyState,
    storage,
    maxUploadsPerPass: clampMaxUploadsPerPass(maxUploadsPerPass),
    hasFullSnapshot: true,
  });
}

/**
 * Uploads one bounded continuation or retry batch of pending local progress entries without
 * re-fetching the entire cloud snapshot.
 */
export async function syncPendingProgressBatchController(
  params: SyncPendingBatchParams
): Promise<HydrateProgressOutcome> {
  const {
    uid,
    isCancelled,
    getLatestState,
    applyState,
    loadCloudAdapter = loadDefaultCloudAdapter,
    storage,
    maxUploadsPerPass = DEFAULT_MAX_UPLOADS_PER_PASS,
    excludeFailedSeqByKey,
    hasFullSnapshot,
  } = params;

  if (isCancelled()) {
    return makeEmptyOutcome(true, false);
  }

  let adapter: ProofProgressCloudAdapter;
  try {
    adapter = await loadCloudAdapter();
  } catch {
    if (!isCancelled()) {
      const latest = getLatestState();
      applyState(latest, buildErrorConfirmedSnapshot(uid, latest));
    }
    return makeEmptyOutcome(isCancelled(), !isCancelled());
  }

  if (isCancelled()) {
    return makeEmptyOutcome(true, false);
  }

  const memLatest = getLatestState();
  const initialRaw = storage !== null ? readUidScopedProgressRawString(uid, storage) : null;
  const storedState =
    storage !== null && initialRaw !== null
      ? parseUidScopedProgressRawString(uid, initialRaw)
      : null;
  const workingState = mergeScopedProgressStates(storedState, memLatest, uid);
  const candidateKeys = getSortedEligiblePendingKeys(workingState, excludeFailedSeqByKey);

  if (candidateKeys.length === 0) {
    return {
      cancelled: isCancelled(),
      uploadedCount: 0,
      failedCount: 0,
      failedSeqByKey: new Map(),
      remainingPendingCount: countRemainingPending(workingState),
      hasMore: false,
      error: false,
    };
  }

  const effectiveFullSnapshot = hasFullSnapshot ?? workingState.hasConfirmedSnapshot;

  return executeProgressUploadBatch({
    uid,
    initialState: workingState,
    initialStorageRaw: initialRaw,
    lastAppliedState: memLatest,
    candidateKeys,
    adapter,
    isCancelled,
    getLatestState,
    applyState,
    storage,
    maxUploadsPerPass: clampMaxUploadsPerPass(maxUploadsPerPass),
    hasFullSnapshot: effectiveFullSnapshot,
  });
}

/**
 * Applies a local or cloud-confirmed progress update into hook state without speculative
 * cloud acknowledgements or cross-owner leakage.
 */
export function applyProgressUpdateController(params: ApplyProgressUpdateParams): void {
  const {
    doc,
    options,
    incognito,
    userUid,
    scopedStateRef,
    incognitoMapRef,
    confirmedCloudRef,
    applyScopedState,
    applyIncognitoMap,
    applyConfirmedCloud,
    storage,
  } = params;

  if (incognito) {
    if (options?.cloudConfirmed) return;
    const nextIncog = {
      ...incognitoMapRef.current,
      [doc.itemKey]: { ...doc, ownerId: 'incognito' },
    };
    incognitoMapRef.current = nextIncog;
    applyIncognitoMap(nextIncog);
    return;
  }

  const activeOwner = normalizeProgressOwner(userUid, false);

  // Reject updates belonging to a different owner or incognito
  if (doc.ownerId !== activeOwner) {
    return;
  }

  const storedLive =
    storage !== null
      ? activeOwner === 'local'
        ? loadScopedProgressState('local', storage)
        : readExistingUidProgressState(activeOwner, storage)
      : null;
  const memState =
    scopedStateRef.current.ownerId === activeOwner
      ? scopedStateRef.current
      : createEmptyScopedProgressState(activeOwner);
  const liveBase = mergeScopedProgressStates(storedLive, memState, activeOwner);

  if (options?.cloudConfirmed) {
    if (activeOwner === 'local') return;
    const ack = acknowledgeCloudProgressEntry(
      activeOwner,
      doc,
      options.expectedSeq,
      storage,
      { fallbackState: liveBase }
    );
    scopedStateRef.current = ack.state;
    applyScopedState(ack.state);

    const prevConf: ConfirmedCloudSnapshot | null =
      confirmedCloudRef.current && confirmedCloudRef.current.uid === activeOwner
        ? confirmedCloudRef.current
        : null;
    const nextConf: ConfirmedCloudSnapshot = {
      uid: activeOwner,
      docs: { ...(prevConf?.docs ?? Object.create(null)), ...ack.state.confirmedDocs },
      hasFullSnapshot: Boolean(prevConf?.hasFullSnapshot),
      error: prevConf?.error,
    };
    confirmedCloudRef.current = nextConf;
    applyConfirmedCloud(nextConf);
    return;
  }

  const key = doc.itemKey;
  const storedSeq = storedLive?.localSeqByKey[key] ?? 0;
  const memSeq = memState.localSeqByKey[key] ?? 0;

  if (options?.cloudError) {
    if (activeOwner === 'local') return;
    const currentSeq = liveBase.localSeqByKey[key] ?? 0;
    if (options.expectedSeq !== undefined && currentSeq > options.expectedSeq) {
      return;
    }
    if (liveBase.localDocs[key] && liveBase.pendingKeys.includes(key)) {
      scopedStateRef.current = liveBase;
      applyScopedState(liveBase);
      return;
    }
    // Fall through only if the failing doc was not yet recorded in liveBase (re-queue failed write).
  }

  // Unconfirmed local edit: NEVER speculatively update confirmedCloud
  const writeSeq = options?.writeSeq;

  if (writeSeq !== undefined && storedSeq > writeSeq) {
    scopedStateRef.current = liveBase;
    applyScopedState(liveBase);
    return;
  }

  const nextSeq =
    writeSeq !== undefined
      ? storedSeq === 0 && memSeq >= writeSeq && memState.localDocs[key] !== doc
        ? memSeq + 1
        : Math.max(storedSeq, memSeq, writeSeq)
      : options?.expectedSeq !== undefined && options.expectedSeq > Math.max(storedSeq, memSeq)
        ? options.expectedSeq
        : Math.max(storedSeq, memSeq) + 1;

  const nextPendingSet = new Set(liveBase.pendingKeys);
  if (activeOwner !== 'local' || !nextPendingSet.has(key)) {
    nextPendingSet.add(key);
  }

  const nextState: ScopedProgressState = {
    schemaVersion: 1,
    ownerId: activeOwner,
    localDocs: { ...liveBase.localDocs, [key]: doc },
    confirmedDocs: liveBase.confirmedDocs,
    hasConfirmedSnapshot: liveBase.hasConfirmedSnapshot,
    localSeqByKey: { ...liveBase.localSeqByKey, [key]: nextSeq },
    pendingKeys: Array.from(nextPendingSet),
  };

  if (writeSeq === undefined && storage !== null) {
    persistScopedProgressSnapshot(nextState, storage);
  }

  scopedStateRef.current = nextState;
  applyScopedState(nextState);
}

/**
 * Manages local-first proof progress, bookmarks, and personal study notes.
 * - Guest: persisted in `LOCAL_PROGRESS_STORAGE_KEY` (`'local'` entries only).
 * - Incognito: strictly in-memory, cleared when entering/exiting Incognito.
 * - Signed-in: persisted in UID-isolated local storage (using `userUid` even before
 *   `profileReady`), imports legitimate guest changes once per note, and gates Firestore
 *   hydration/sync behind `profileReady` with bounded continuation batches and backoff.
 */
export function useProofProgress({
  userUid,
  profileReady,
  profileError,
  retryProfile,
  incognito,
  showToast,
  cloudAdapter,
  loadCloudAdapter,
  storage,
  maxUploadsPerPass = DEFAULT_MAX_UPLOADS_PER_PASS,
  backoffDelaysMs = DEFAULT_PROGRESS_BACKOFF_DELAYS_MS,
}: UseProofProgressOptions): UseProofProgressResult {
  const activeOwner = normalizeProgressOwner(userUid, incognito);
  const normalizedUid = normalizeSignedInProgressUid(userUid);
  const firestoreUid = !incognito && profileReady ? normalizedUid : undefined;

  const [scopedState, setScopedState] = useState<ScopedProgressState>(() =>
    incognito
      ? createEmptyScopedProgressState('incognito')
      : loadScopedProgressState(activeOwner, storage)
  );
  const [incognitoProgress, setIncognitoProgress] = useState<Record<string, ProofProgressDoc>>({});
  const [confirmedCloud, setConfirmedCloud] = useState<ConfirmedCloudSnapshot | null>(null);
  const [syncingUid, setSyncingUid] = useState<string | null>(null);
  const [uploadSyncErrorUid, setUploadSyncErrorUid] = useState<string | null>(null);

  const scopedStateRef = useRef<ScopedProgressState>(scopedState);
  const incognitoMapRef = useRef<Record<string, ProofProgressDoc>>(incognitoProgress);
  const confirmedCloudRef = useRef<ConfirmedCloudSnapshot | null>(confirmedCloud);
  const uploadSyncErrorUidRef = useRef<string | null>(uploadSyncErrorUid);
  const syncEpochRef = useRef(0);
  const unmountedRef = useRef(false);
  const inFlightSyncRef = useRef<{
    uid: string;
    epoch: number;
    hydrateRequested: boolean;
    hydrateInProgress: boolean;
    rerunRequested: boolean;
    manualUpgradePending: boolean;
  } | null>(null);
  const backoffTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const backoffAttemptRef = useRef(0);
  const retriesExhaustedRef = useRef(false);
  const sessionHydratedRef = useRef<{ uid: string; epoch: number } | null>(null);

  const incognitoRef = useRef(incognito);
  incognitoRef.current = incognito;

  const activeOwnerRef = useRef(activeOwner);
  activeOwnerRef.current = activeOwner;

  const userUidRef = useRef(userUid);
  userUidRef.current = userUid;

  const firestoreUidRef = useRef(firestoreUid);
  firestoreUidRef.current = firestoreUid;

  const showToastRef = useRef(showToast);
  showToastRef.current = showToast;

  const storageRef = useRef(storage);
  storageRef.current = storage;

  const maxUploadsPerPassRef = useRef(maxUploadsPerPass);
  maxUploadsPerPassRef.current = maxUploadsPerPass;

  const backoffDelaysRef = useRef(backoffDelaysMs);
  backoffDelaysRef.current = backoffDelaysMs;

  const resolveLoadCloudAdapter = useCallback((): (() => Promise<ProofProgressCloudAdapter>) => {
    if (loadCloudAdapter) return loadCloudAdapter;
    if (cloudAdapter) return async () => cloudAdapter;
    return loadDefaultCloudAdapter;
  }, [cloudAdapter, loadCloudAdapter]);

  const resolveAdapterRef = useRef(resolveLoadCloudAdapter);
  resolveAdapterRef.current = resolveLoadCloudAdapter;

  const applyScopedState = useCallback((next: ScopedProgressState) => {
    scopedStateRef.current = next;
    setScopedState(next);
  }, []);

  const applyIncognitoMap = useCallback((next: Record<string, ProofProgressDoc>) => {
    incognitoMapRef.current = next;
    setIncognitoProgress(next);
  }, []);

  const applyConfirmedCloud = useCallback((next: ConfirmedCloudSnapshot | null) => {
    confirmedCloudRef.current = next;
    setConfirmedCloud(next);
  }, []);

  const applyUploadSyncErrorUid = useCallback((next: string | null) => {
    uploadSyncErrorUidRef.current = next;
    setUploadSyncErrorUid(next);
  }, []);

  const clearBackoffTimer = useCallback(() => {
    if (backoffTimerRef.current !== null) {
      globalThis.clearTimeout(backoffTimerRef.current);
      backoffTimerRef.current = null;
    }
  }, []);

  const isSessionHydrated = useCallback((uid: string, epoch: number): boolean => {
    return (
      sessionHydratedRef.current !== null &&
      sessionHydratedRef.current.uid === uid &&
      sessionHydratedRef.current.epoch === epoch &&
      confirmedCloudRef.current?.uid === uid &&
      Boolean(confirmedCloudRef.current.hasFullSnapshot)
    );
  }, []);

  const executeSyncCycleRef = useRef<
    (uid: string, epoch: number, opts: { manual: boolean; skipHydrateIfConfirmed: boolean }) => Promise<void>
  >(async () => {});

  const scheduleBackoffRetry = useCallback(
    (uid: string, epoch: number): boolean => {
      if (
        unmountedRef.current ||
        syncEpochRef.current !== epoch ||
        incognitoRef.current ||
        firestoreUidRef.current !== uid
      ) {
        return false;
      }
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        return false;
      }
      const delays = backoffDelaysRef.current;
      if (backoffAttemptRef.current >= delays.length) {
        return false;
      }
      const delayMs = Math.max(0, delays[backoffAttemptRef.current] ?? 0);
      backoffAttemptRef.current += 1;
      clearBackoffTimer();
      backoffTimerRef.current = globalThis.setTimeout(() => {
        backoffTimerRef.current = null;
        if (
          unmountedRef.current ||
          syncEpochRef.current !== epoch ||
          incognitoRef.current ||
          firestoreUidRef.current !== uid
        ) {
          return;
        }
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          return;
        }
        void executeSyncCycleRef.current(uid, epoch, {
          manual: false,
          skipHydrateIfConfirmed: isSessionHydrated(uid, epoch),
        });
      }, delayMs);
      return true;
    },
    [clearBackoffTimer, isSessionHydrated]
  );

  const executeSyncCycle = useCallback(
    async (
      uid: string,
      effectEpoch: number,
      opts: { manual: boolean; skipHydrateIfConfirmed: boolean }
    ) => {
      const isCancelled = () =>
        unmountedRef.current ||
        syncEpochRef.current !== effectEpoch ||
        incognitoRef.current ||
        firestoreUidRef.current !== uid;

      if (isCancelled()) return;

      const activeFlight = inFlightSyncRef.current;
      if (activeFlight && activeFlight.uid === uid && activeFlight.epoch === effectEpoch) {
        activeFlight.rerunRequested = true;
        if (opts.manual) {
          if (!activeFlight.hydrateInProgress) {
            activeFlight.manualUpgradePending = true;
            if (!opts.skipHydrateIfConfirmed) {
              activeFlight.hydrateRequested = true;
            }
          }
        } else if (
          !opts.skipHydrateIfConfirmed &&
          !activeFlight.hydrateInProgress &&
          !isSessionHydrated(uid, effectEpoch)
        ) {
          activeFlight.hydrateRequested = true;
        }
        return;
      }

      if (!opts.manual && typeof navigator !== 'undefined' && navigator.onLine === false) {
        applyUploadSyncErrorUid(uid);
        if (confirmedCloudRef.current && confirmedCloudRef.current.uid === uid) {
          applyConfirmedCloud({ ...confirmedCloudRef.current, error: true });
        }
        return;
      }

      clearBackoffTimer();
      const needsHydrateInitially =
        !opts.skipHydrateIfConfirmed || !isSessionHydrated(uid, effectEpoch);

      const flight = {
        uid,
        epoch: effectEpoch,
        hydrateRequested: needsHydrateInitially,
        hydrateInProgress: false,
        rerunRequested: false,
        manualUpgradePending: false,
      };
      inFlightSyncRef.current = flight;
      setSyncingUid(uid);

      if (opts.manual) {
        retriesExhaustedRef.current = false;
        if (uploadSyncErrorUidRef.current === uid) {
          applyUploadSyncErrorUid(null);
        }
        if (confirmedCloudRef.current?.uid === uid && confirmedCloudRef.current.error) {
          applyConfirmedCloud({ ...confirmedCloudRef.current, error: false });
        }
      }

      let totalUploaded = 0;
      let cycleFailed = false;
      let zeroProgress = false;
      let pausedOffline = false;
      const failedSeqByKey = new Map<string, number>();

      try {
        const adapterLoader = resolveAdapterRef.current();
        const batchCap = clampMaxUploadsPerPass(maxUploadsPerPassRef.current);

        do {
          flight.rerunRequested = false;

          if (flight.hydrateRequested) {
            flight.hydrateRequested = false;
            flight.hydrateInProgress = true;
            const hydrateOutcome = await hydrateAndSyncProofProgressController({
              uid,
              isCancelled,
              getLatestState: () => scopedStateRef.current,
              applyState: (nextState, confirmed) => {
                if (isCancelled()) return;
                applyScopedState(nextState);
                applyConfirmedCloud(confirmed);
              },
              loadCloudAdapter: adapterLoader,
              storage: storageRef.current,
              maxUploadsPerPass: batchCap,
            });
            flight.hydrateInProgress = false;
            if (isCancelled()) return;
            totalUploaded += hydrateOutcome.uploadedCount;
            for (const [k, seq] of hydrateOutcome.failedSeqByKey) {
              failedSeqByKey.set(k, seq);
            }
            if (hydrateOutcome.error) {
              cycleFailed = true;
            } else {
              sessionHydratedRef.current = { uid, epoch: effectEpoch };
              if (hydrateOutcome.uploadedCount === 0 && hydrateOutcome.failedCount > 0) {
                zeroProgress = true;
              }
            }
          }

          while (!cycleFailed && !zeroProgress && !isCancelled()) {
            await Promise.resolve();
            if (isCancelled()) return;

            if (typeof navigator !== 'undefined' && navigator.onLine === false) {
              pausedOffline = true;
              break;
            }

            if (flight.manualUpgradePending) {
              flight.manualUpgradePending = false;
              failedSeqByKey.clear();
            }

            if (flight.hydrateRequested) {
              break;
            }

            const currentLatest = scopedStateRef.current;
            const storedNow =
              storageRef.current !== null
                ? readExistingUidProgressState(uid, storageRef.current)
                : null;
            const combinedNow = mergeScopedProgressStates(storedNow, currentLatest, uid);
            if (!hasEligiblePendingItems(combinedNow, failedSeqByKey)) {
              break;
            }

            const batchOutcome = await syncPendingProgressBatchController({
              uid,
              isCancelled,
              getLatestState: () => scopedStateRef.current,
              applyState: (nextState, confirmed) => {
                if (isCancelled()) return;
                applyScopedState(nextState);
                applyConfirmedCloud(confirmed);
              },
              loadCloudAdapter: adapterLoader,
              storage: storageRef.current,
              maxUploadsPerPass: batchCap,
              excludeFailedSeqByKey: failedSeqByKey,
              hasFullSnapshot: isSessionHydrated(uid, effectEpoch),
            });
            if (isCancelled()) return;

            totalUploaded += batchOutcome.uploadedCount;
            for (const [k, seq] of batchOutcome.failedSeqByKey) {
              failedSeqByKey.set(k, seq);
            }
            if (batchOutcome.error) {
              cycleFailed = true;
              break;
            }
            if (batchOutcome.uploadedCount === 0) {
              if (batchOutcome.failedCount > 0) {
                zeroProgress = true;
              }
              break;
            }
          }

          if (isCancelled() || pausedOffline) break;

          if (flight.manualUpgradePending) {
            flight.manualUpgradePending = false;
            cycleFailed = false;
            zeroProgress = false;
            failedSeqByKey.clear();
            flight.hydrateRequested = true;
            continue;
          }
        } while (
          !isCancelled() &&
          !cycleFailed &&
          !zeroProgress &&
          !pausedOffline &&
          (flight.hydrateRequested || flight.rerunRequested)
        );

        if (isCancelled()) return;

        const currentLatestAfter = scopedStateRef.current;
        const storedAfter =
          storageRef.current !== null
            ? readExistingUidProgressState(uid, storageRef.current)
            : null;
        const latestAfter = mergeScopedProgressStates(storedAfter, currentLatestAfter, uid);
        const hasPendingFailedItem = latestAfter.pendingKeys.some(
          (k) =>
            Boolean(latestAfter.localDocs[k]) &&
            failedSeqByKey.has(k) &&
            failedSeqByKey.get(k) === (latestAfter.localSeqByKey[k] ?? 0)
        );
        const hasUnresolvedFailure = cycleFailed || pausedOffline || hasPendingFailedItem;

        if (hasUnresolvedFailure) {
          applyUploadSyncErrorUid(uid);
          if (confirmedCloudRef.current?.uid === uid) {
            applyConfirmedCloud({ ...confirmedCloudRef.current, error: true });
          } else {
            applyConfirmedCloud(buildErrorConfirmedSnapshot(uid, latestAfter));
          }
          const onlineNow = typeof navigator === 'undefined' || navigator.onLine !== false;
          if (!pausedOffline && onlineNow && !scheduleBackoffRetry(uid, effectEpoch)) {
            retriesExhaustedRef.current = true;
          }
        } else {
          backoffAttemptRef.current = 0;
          retriesExhaustedRef.current = false;
          clearBackoffTimer();
          if (uploadSyncErrorUidRef.current === uid) {
            applyUploadSyncErrorUid(null);
          }
          if (confirmedCloudRef.current?.uid === uid && confirmedCloudRef.current.error) {
            applyConfirmedCloud({ ...confirmedCloudRef.current, error: false });
          }
        }

        if (totalUploaded > 0) {
          showToastRef.current(
            `Synced ${totalUploaded} local ${totalUploaded === 1 ? 'note' : 'notes'} to cloud`
          );
        }
      } finally {
        if (inFlightSyncRef.current === flight) {
          inFlightSyncRef.current = null;
        }
        if (!isCancelled()) {
          setSyncingUid((prev) => (prev === uid ? null : prev));
        }
      }
    },
    [
      applyConfirmedCloud,
      applyScopedState,
      applyUploadSyncErrorUid,
      clearBackoffTimer,
      isSessionHydrated,
      scheduleBackoffRetry,
    ]
  );

  executeSyncCycleRef.current = executeSyncCycle;

  // Ensure unmount cancels any in-flight promises and scheduled backoff timers cleanly.
  useEffect(() => {
    unmountedRef.current = false;
    return () => {
      unmountedRef.current = true;
      syncEpochRef.current += 1;
      clearBackoffTimer();
      inFlightSyncRef.current = null;
      sessionHydratedRef.current = null;
    };
  }, [clearBackoffTimer]);

  // Guest drafts consumed during sign-in in another tab must disappear here too.
  useEffect(() => {
    if (activeOwner !== 'local' || typeof window === 'undefined') return;
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === LOCAL_PROGRESS_STORAGE_KEY) {
        applyScopedState(loadScopedProgressState('local', storage));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [activeOwner, storage, applyScopedState]);

  // Register active hook owner so queued UI saves abort cleanly on account switches
  useEffect(() => {
    const handle = registerProgressHookOwner(activeOwner);
    return () => handle.unregister();
  }, [activeOwner]);

  // Reconcile durable local state cleanly on Incognito or userUid changes (even before profileReady)
  useEffect(() => {
    syncEpochRef.current += 1;
    clearBackoffTimer();
    backoffAttemptRef.current = 0;
    retriesExhaustedRef.current = false;
    inFlightSyncRef.current = null;
    sessionHydratedRef.current = null;
    applyConfirmedCloud(null);
    setSyncingUid(null);
    applyUploadSyncErrorUid(null);

    if (incognito) {
      applyIncognitoMap({});
      applyScopedState(createEmptyScopedProgressState('incognito'));
      return;
    }

    applyIncognitoMap({});
    const transition = reconcileProgressAuthTransition({
      userUid,
      incognito: false,
      storage,
    });
    applyScopedState(transition.scopedState);
  }, [
    incognito,
    activeOwner,
    storage,
    applyConfirmedCloud,
    applyIncognitoMap,
    applyScopedState,
    applyUploadSyncErrorUid,
    clearBackoffTimer,
  ]);

  // Hydrate Firestore progress only when signed in, non-incognito, and profileReady
  useEffect(() => {
    if (confirmedCloudRef.current?.uid !== firestoreUid) {
      applyConfirmedCloud(null);
    }
    if (!firestoreUid) {
      setSyncingUid(null);
      return;
    }

    syncEpochRef.current += 1;
    const effectEpoch = syncEpochRef.current;
    backoffAttemptRef.current = 0;
    retriesExhaustedRef.current = false;
    sessionHydratedRef.current = null;
    clearBackoffTimer();

    void executeSyncCycle(firestoreUid, effectEpoch, {
      manual: false,
      skipHydrateIfConfirmed: false,
    });

    return () => {
      syncEpochRef.current += 1;
      clearBackoffTimer();
      inFlightSyncRef.current = null;
      sessionHydratedRef.current = null;
      setSyncingUid(null);
    };
  }, [firestoreUid, applyConfirmedCloud, clearBackoffTimer, executeSyncCycle]);

  const activeScopedState =
    scopedState.ownerId === activeOwner
      ? scopedState
      : createEmptyScopedProgressState(activeOwner);

  const ownConfirmedCloud =
    !incognito && normalizedUid && confirmedCloud && confirmedCloud.uid === normalizedUid
      ? confirmedCloud
      : null;

  const hasUnresolvedUploadError = Boolean(
    !incognito && normalizedUid && uploadSyncErrorUid === normalizedUid
  );

  const progressMap = incognito ? incognitoProgress : activeScopedState.localDocs;

  const progressState: 'loading' | 'ready' | 'error' =
    normalizedUid && !incognito
      ? profileError || ownConfirmedCloud?.error || hasUnresolvedUploadError
        ? 'error'
        : ownConfirmedCloud?.hasFullSnapshot
          ? 'ready'
          : 'loading'
      : 'ready';

  const pendingUploadCount = useMemo(() => {
    if (incognito || !normalizedUid) return 0;
    const authoritativeSnapshot =
      ownConfirmedCloud && ownConfirmedCloud.hasFullSnapshot && !ownConfirmedCloud.error
        ? ownConfirmedCloud.docs
        : null;
    return getPendingProgressUploadCount(activeScopedState, authoritativeSnapshot);
  }, [incognito, normalizedUid, activeScopedState, ownConfirmedCloud]);

  const retryProgress = useCallback(() => {
    if (incognitoRef.current) return;
    if (profileError || !profileReady || !firestoreUidRef.current) {
      retryProfile();
      return;
    }
    const uid = firestoreUidRef.current;
    const epoch = syncEpochRef.current;
    clearBackoffTimer();
    backoffAttemptRef.current = 0;
    retriesExhaustedRef.current = false;
    void executeSyncCycle(uid, epoch, {
      manual: true,
      skipHydrateIfConfirmed: false,
    });
  }, [profileError, profileReady, retryProfile, clearBackoffTimer, executeSyncCycle]);

  // Automatically retry pending cloud note/progress uploads when connectivity returns or tab refocuses.
  useEffect(() => {
    if (typeof window === 'undefined' || incognito || !firestoreUid) return;

    const triggerRetryIfNeeded = (reason: 'reconnect' | 'visibility') => {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
      if (reason === 'visibility' && retriesExhaustedRef.current) return;

      const currentEpoch = syncEpochRef.current;
      const hasFull = isSessionHydrated(firestoreUid, currentEpoch);
      const liveState =
        storageRef.current !== null
          ? mergeScopedProgressStates(
              readExistingUidProgressState(firestoreUid, storageRef.current),
              scopedStateRef.current,
              firestoreUid
            )
          : scopedStateRef.current;
      const hasPending = liveState.pendingKeys.some((k) => Boolean(liveState.localDocs[k]));
      const hasError = Boolean(
        uploadSyncErrorUidRef.current === firestoreUid ||
          (confirmedCloudRef.current?.uid === firestoreUid && confirmedCloudRef.current.error)
      );

      if (!hasFull || hasPending || hasError) {
        if (reason === 'reconnect') {
          clearBackoffTimer();
          backoffAttemptRef.current = 0;
          retriesExhaustedRef.current = false;
        }
        void executeSyncCycle(firestoreUid, currentEpoch, {
          manual: false,
          skipHydrateIfConfirmed: hasFull && !hasError,
        });
      }
    };

    const onOnline = () => triggerRetryIfNeeded('reconnect');
    const onVisibility = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        triggerRetryIfNeeded('visibility');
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
  }, [incognito, firestoreUid, clearBackoffTimer, executeSyncCycle, isSessionHydrated]);

  const handleProgressUpdated = useCallback(
    (doc: ProofProgressDoc, options?: ProgressUpdateOptions) => {
      const currentOwner = activeOwnerRef.current;
      const hookSession = captureProgressHookSession();
      if (hookSession.active && doc.ownerId !== currentOwner && !incognitoRef.current) {
        return;
      }

      applyProgressUpdateController({
        doc,
        options,
        incognito: incognitoRef.current,
        userUid: userUidRef.current,
        scopedStateRef,
        incognitoMapRef,
        confirmedCloudRef,
        applyScopedState,
        applyIncognitoMap,
        applyConfirmedCloud,
        storage: storageRef.current,
      });

      const activeCloudUid = firestoreUidRef.current;
      if (!incognitoRef.current && activeCloudUid && doc.ownerId === activeCloudUid) {
        if (options?.cloudError) {
          const key = doc.itemKey;
          const currentSeq = scopedStateRef.current.localSeqByKey[key] ?? 0;
          const isStaleError =
            options.expectedSeq !== undefined &&
            currentSeq > options.expectedSeq &&
            !scopedStateRef.current.pendingKeys.includes(key);
          if (!isStaleError) {
            applyUploadSyncErrorUid(activeCloudUid);
            if (confirmedCloudRef.current?.uid === activeCloudUid) {
              applyConfirmedCloud({ ...confirmedCloudRef.current, error: true });
            }
            if (!scheduleBackoffRetry(activeCloudUid, syncEpochRef.current)) {
              retriesExhaustedRef.current = true;
            }
          }
        } else if (
          options?.cloudConfirmed &&
          scopedStateRef.current.pendingKeys.length === 0 &&
          isSessionHydrated(activeCloudUid, syncEpochRef.current)
        ) {
          backoffAttemptRef.current = 0;
          retriesExhaustedRef.current = false;
          clearBackoffTimer();
          if (uploadSyncErrorUidRef.current === activeCloudUid) {
            applyUploadSyncErrorUid(null);
          }
          if (confirmedCloudRef.current?.error) {
            applyConfirmedCloud({ ...confirmedCloudRef.current, error: false });
          }
        } else if (
          !options?.cloudConfirmed &&
          options?.writeSeq === undefined &&
          (typeof navigator === 'undefined' || navigator.onLine !== false)
        ) {
          void executeSyncCycle(activeCloudUid, syncEpochRef.current, {
            manual: false,
            skipHydrateIfConfirmed: isSessionHydrated(activeCloudUid, syncEpochRef.current),
          });
        }
      }
    },
    [
      applyConfirmedCloud,
      applyIncognitoMap,
      applyScopedState,
      applyUploadSyncErrorUid,
      clearBackoffTimer,
      executeSyncCycle,
      isSessionHydrated,
      scheduleBackoffRetry,
    ]
  );

  return {
    progressMap,
    progressState,
    pendingUploadCount,
    isSyncing: Boolean(firestoreUid && syncingUid === firestoreUid),
    retryProgress,
    handleProgressUpdated,
  };
}
