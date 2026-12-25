import type { InkColor, ScribbleStroke } from '../types/proof';
import type { ProofProgressDoc, ProgressChanges, ProgressItem } from './firestoreProgress';
import { sanitizeProgressPayload, toSafeItemKey } from './studyValidation';

export const LOCAL_PROGRESS_STORAGE_KEY = 'aont:local-progress:v1';
export const UID_PROGRESS_STORAGE_KEY_PREFIX = 'aont:local-progress:uid:v1:';
export const GUEST_PROGRESS_IMPORT_LEDGER_KEY = 'aont:local-progress:guest-imports:v1';
export const LOCAL_INK_STORAGE_KEY = 'aont:proof-ink:v1';

export const MAX_INK_PROOFS = 40;
export const MAX_STROKES_PER_PROOF = 80;
export const MAX_POINTS_PER_STROKE = 400;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface NormalizedScribbleStroke {
  tool: 'highlight' | 'pen';
  color: InkColor;
  points: Array<[number, number]>;
}

export interface SavedProofInk {
  updatedAtMs: number;
  strokes: NormalizedScribbleStroke[];
}

const VALID_INK_COLORS = new Set<InkColor>(['gold', 'blue', 'red', 'green']);

function getBrowserStorage(override?: StorageLike | null): StorageLike | null {
  if (override !== undefined) return override;
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function finiteTimestamp(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
    ? Math.trunc(value)
    : fallback;
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

function clampUnit(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

function downsamplePoints(
  points: Array<{ x: number; y: number }>,
  maxPoints: number
): Array<{ x: number; y: number }> {
  if (points.length <= maxPoints) return points;
  const result: Array<{ x: number; y: number }> = [];
  const step = (points.length - 1) / (maxPoints - 1);
  for (let i = 0; i < maxPoints - 1; i++) {
    result.push(points[Math.round(i * step)]);
  }
  result.push(points[points.length - 1]);
  return result;
}

export interface ScopedProgressState {
  schemaVersion: 1;
  ownerId: string;
  localDocs: Record<string, ProofProgressDoc>;
  confirmedDocs: Record<string, ProofProgressDoc>;
  hasConfirmedSnapshot: boolean;
  localSeqByKey: Record<string, number>;
  pendingKeys: string[];
}

interface GuestImportReceipt {
  updatedAtMs: number;
  importedAtMs: number;
}

export interface SaveScopedProgressResult {
  doc: ProofProgressDoc;
  state: ScopedProgressState;
  seq: number;
  persisted: boolean;
}

export interface GuestImportResult {
  importedKeys: string[];
  skippedKeys: string[];
  state: ScopedProgressState;
}

export interface CloudReconcileResult {
  state: ScopedProgressState;
  toUpload: ProofProgressDoc[];
}

export interface CloudAcknowledgeResult {
  acknowledged: boolean;
  doc: ProofProgressDoc;
  latestLocalDoc: ProofProgressDoc | null;
  state: ScopedProgressState;
  serializedRaw?: string | null;
}

export interface ProgressHookSessionSnapshot {
  active: boolean;
  ownerId: string;
  epoch: number;
}

function normalizeOwnerScope(ownerId?: string | null): string {
  const trimmed = typeof ownerId === 'string' ? ownerId.trim() : '';
  if (!trimmed || trimmed === 'local') return 'local';
  if (trimmed === 'incognito') return 'incognito';
  return trimmed;
}

/**
 * Resolves the canonical progress storage owner scope (`'incognito'`, `'local'`, or Firebase UID).
 */
export function normalizeProgressOwner(userUid?: string | null, incognito = false): string {
  if (incognito) return 'incognito';
  return normalizeOwnerScope(userUid);
}

/**
 * Extracts a signed-in non-sentinel Firebase UID, or `undefined` for guest/incognito/empty values.
 */
export function normalizeSignedInProgressUid(userUid?: string | null): string | undefined {
  const scope = normalizeOwnerScope(userUid);
  return scope === 'local' || scope === 'incognito' ? undefined : scope;
}

const inFlightUploadsBySlot = new Map<string, Promise<void>>();
let activeHookRegistryCount = 0;
let currentHookOwnerEpoch = 0;
let currentHookOwnerId = 'local';

/**
 * Serializes async cloud progress writes per `(uid, itemKey)` in FIFO order so concurrent or
 * slower bulk uploads can never execute concurrently with or overwrite newer saves.
 */
export function runSerializedProgressUpload<T>(
  uid: string,
  itemKey: string,
  task: () => Promise<T>
): Promise<T> {
  const scope = normalizeOwnerScope(uid);
  const slot = `${scope}:${itemKey}`;
  const existing = inFlightUploadsBySlot.get(slot);

  if (!existing) {
    let release!: () => void;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    inFlightUploadsBySlot.set(slot, gate);
    let resultPromise: Promise<T>;
    try {
      resultPromise = task();
    } catch (err) {
      release();
      if (inFlightUploadsBySlot.get(slot) === gate) {
        inFlightUploadsBySlot.delete(slot);
      }
      return Promise.reject(err);
    }
    return resultPromise.finally(() => {
      release();
      if (inFlightUploadsBySlot.get(slot) === gate) {
        inFlightUploadsBySlot.delete(slot);
      }
    });
  }

  let release!: () => void;
  const nextGate = new Promise<void>((resolve) => {
    release = resolve;
  });
  const chained = existing.catch(() => undefined).then(() => nextGate);
  inFlightUploadsBySlot.set(slot, chained);

  return existing
    .catch(() => undefined)
    .then(() => task())
    .finally(() => {
      release();
      if (inFlightUploadsBySlot.get(slot) === chained) {
        inFlightUploadsBySlot.delete(slot);
      }
    });
}

/**
 * Registers the active `useProofProgress` hook owner scope so async saves queued from UI actions
 * abort cleanly if the active account changes before they reach the network.
 */
export function registerProgressHookOwner(ownerId: string): {
  epoch: number;
  unregister: () => void;
} {
  activeHookRegistryCount += 1;
  currentHookOwnerEpoch += 1;
  currentHookOwnerId = normalizeOwnerScope(ownerId);
  const registeredEpoch = currentHookOwnerEpoch;
  let unregistered = false;

  return {
    epoch: registeredEpoch,
    unregister: () => {
      if (unregistered) return;
      unregistered = true;
      activeHookRegistryCount = Math.max(0, activeHookRegistryCount - 1);
      currentHookOwnerEpoch += 1;
      if (activeHookRegistryCount === 0) {
        currentHookOwnerId = 'local';
      }
    },
  };
}

/**
 * Captures the currently active hook session so asynchronous writes can detect later owner switches.
 */
export function captureProgressHookSession(): ProgressHookSessionSnapshot {
  return {
    active: activeHookRegistryCount > 0,
    ownerId: currentHookOwnerId,
    epoch: currentHookOwnerEpoch,
  };
}

/**
 * Returns true if a hook session was active at capture time and has since changed owner or unmounted.
 */
export function isProgressHookSessionSuperseded(snapshot: ProgressHookSessionSnapshot): boolean {
  if (!snapshot.active) return false;
  return (
    activeHookRegistryCount === 0 ||
    currentHookOwnerEpoch !== snapshot.epoch ||
    currentHookOwnerId !== snapshot.ownerId
  );
}

/**
 * Returns the isolated durable storage key for a given owner scope, or `null` for Incognito.
 */
export function getProgressStorageKeyForOwner(ownerId?: string | null): string | null {
  const scope = normalizeOwnerScope(ownerId);
  if (scope === 'incognito') return null;
  if (scope === 'local') return LOCAL_PROGRESS_STORAGE_KEY;
  return `${UID_PROGRESS_STORAGE_KEY_PREFIX}${encodeURIComponent(scope)}`;
}

function sameSemanticProgress(
  left: Pick<ProofProgressDoc, 'status' | 'bookmarked' | 'note'>,
  right: Pick<ProofProgressDoc, 'status' | 'bookmarked' | 'note'>
): boolean {
  return (
    left.status === right.status &&
    Boolean(left.bookmarked) === Boolean(right.bookmarked) &&
    left.note === right.note
  );
}

function sanitizeStoredProgressDoc(
  raw: unknown,
  options?: { expectedOwnerId?: string }
): ProofProgressDoc | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  const chapterNum = Number(obj.chapter);
  if (!Number.isFinite(chapterNum)) return null;
  const itemId = typeof obj.itemId === 'string' ? obj.itemId : '';
  if (!itemId.trim()) return null;

  const rawOwner = typeof obj.ownerId === 'string' ? obj.ownerId.trim() : '';
  if (rawOwner === 'incognito') return null;
  const resolvedOwner = rawOwner || 'local';
  if (options?.expectedOwnerId && resolvedOwner !== options.expectedOwnerId) {
    return null;
  }

  const clean = sanitizeProgressPayload({
    ownerId: resolvedOwner,
    chapter: chapterNum,
    itemId,
    badge: typeof obj.badge === 'string' ? obj.badge : 'Item',
    title: typeof obj.title === 'string' ? obj.title : 'Untitled Proof',
    status: obj.status as ProofProgressDoc['status'],
    bookmarked: Boolean(obj.bookmarked),
    note: typeof obj.note === 'string' ? obj.note : '',
  });

  const now = Date.now();
  const createdAtMs = finiteTimestamp(obj.createdAtMs, now);
  const updatedAtMs = Math.max(createdAtMs, finiteTimestamp(obj.updatedAtMs, createdAtMs));
  const itemKey = toSafeItemKey(clean.chapter, clean.itemId);

  return {
    itemKey,
    ...clean,
    createdAtMs,
    updatedAtMs,
  };
}

/**
 * Creates an empty scoped progress state container for the given owner scope.
 */
export function createEmptyScopedProgressState(ownerId = 'local'): ScopedProgressState {
  return {
    schemaVersion: 1,
    ownerId: normalizeOwnerScope(ownerId),
    localDocs: Object.create(null),
    confirmedDocs: Object.create(null),
    hasConfirmedSnapshot: false,
    localSeqByKey: Object.create(null),
    pendingKeys: [],
  };
}

function cloneDocMap(
  docs: Record<string, ProofProgressDoc>,
  expectedOwnerId?: string
): Record<string, ProofProgressDoc> {
  const out: Record<string, ProofProgressDoc> = Object.create(null);
  for (const raw of Object.values(docs)) {
    const clean = sanitizeStoredProgressDoc(raw, expectedOwnerId ? { expectedOwnerId } : undefined);
    if (clean) {
      out[clean.itemKey] = clean;
    }
  }
  return out;
}

function sanitizeScopedUidState(raw: unknown, uid: string): ScopedProgressState {
  const empty = createEmptyScopedProgressState(uid);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return empty;
  const obj = raw as Record<string, unknown>;

  const localDocs: Record<string, ProofProgressDoc> = Object.create(null);
  if (obj.localDocs && typeof obj.localDocs === 'object' && !Array.isArray(obj.localDocs)) {
    for (const val of Object.values(obj.localDocs as Record<string, unknown>)) {
      const clean = sanitizeStoredProgressDoc(val, { expectedOwnerId: uid });
      if (clean) {
        localDocs[clean.itemKey] = clean;
      }
    }
  }

  const confirmedDocs: Record<string, ProofProgressDoc> = Object.create(null);
  if (obj.confirmedDocs && typeof obj.confirmedDocs === 'object' && !Array.isArray(obj.confirmedDocs)) {
    for (const val of Object.values(obj.confirmedDocs as Record<string, unknown>)) {
      const clean = sanitizeStoredProgressDoc(val, { expectedOwnerId: uid });
      if (clean) {
        confirmedDocs[clean.itemKey] = clean;
      }
    }
  }

  const hasConfirmedSnapshot = Boolean(obj.hasConfirmedSnapshot);

  const localSeqByKey: Record<string, number> = Object.create(null);
  if (obj.localSeqByKey && typeof obj.localSeqByKey === 'object' && !Array.isArray(obj.localSeqByKey)) {
    for (const [key, seqVal] of Object.entries(obj.localSeqByKey as Record<string, unknown>)) {
      if ((key in localDocs || key in confirmedDocs) && typeof seqVal === 'number' && Number.isFinite(seqVal) && seqVal > 0) {
        localSeqByKey[key] = Math.trunc(seqVal);
      }
    }
  }

  const pendingSet = new Set<string>();
  if (Array.isArray(obj.pendingKeys)) {
    for (const key of obj.pendingKeys) {
      if (typeof key === 'string' && key in localDocs) {
        pendingSet.add(key);
      }
    }
  }
  // Any local entry missing from confirmedDocs or newer & semantically different remains pending
  for (const [key, localDoc] of Object.entries(localDocs)) {
    const confirmedDoc = confirmedDocs[key];
    if (!confirmedDoc) {
      pendingSet.add(key);
    } else if (!sameSemanticProgress(localDoc, confirmedDoc) && localDoc.updatedAtMs > confirmedDoc.updatedAtMs) {
      pendingSet.add(key);
    }
  }

  return {
    schemaVersion: 1,
    ownerId: uid,
    localDocs,
    confirmedDocs,
    hasConfirmedSnapshot,
    localSeqByKey,
    pendingKeys: Array.from(pendingSet),
  };
}

/**
 * Reads the raw serialized JSON string for `uid`'s isolated progress store, or `null` when unavailable.
 */
export function readUidScopedProgressRawString(
  uid: string,
  storage?: StorageLike | null
): string | null {
  const key = getProgressStorageKeyForOwner(uid);
  const store = getBrowserStorage(storage);
  if (!store || !key) return null;
  try {
    return store.getItem(key);
  } catch {
    return null;
  }
}

/**
 * Parses and sanitizes a raw serialized UID-scoped progress JSON string without re-partitioning legacy storage.
 */
export function parseUidScopedProgressRawString(
  uid: string,
  raw: string | null
): ScopedProgressState {
  if (!raw) return createEmptyScopedProgressState(uid);
  try {
    const parsed = JSON.parse(raw) as unknown;
    return sanitizeScopedUidState(parsed, uid);
  } catch {
    return createEmptyScopedProgressState(uid);
  }
}

/**
 * Reads the existing UID-scoped progress state without triggering legacy partitioning or throwing on blocked storage.
 * Returns `null` when storage is disabled/blocked or the key is empty.
 */
export function readExistingUidProgressState(
  uid: string,
  storage?: StorageLike | null
): ScopedProgressState | null {
  const key = getProgressStorageKeyForOwner(uid);
  const store = getBrowserStorage(storage);
  if (!store || !key) return null;
  try {
    const raw = store.getItem(key);
    if (!raw) return null;
    return parseUidScopedProgressRawString(uid, raw);
  } catch {
    return null;
  }
}

function readUidScopedStateRaw(uid: string, store: StorageLike | null): ScopedProgressState {
  const key = getProgressStorageKeyForOwner(uid);
  if (!store || !key) return createEmptyScopedProgressState(uid);
  try {
    return parseUidScopedProgressRawString(uid, store.getItem(key));
  } catch {
    return createEmptyScopedProgressState(uid);
  }
}

function toPlainRecord<T>(map: Record<string, T>): Record<string, T> {
  const out: Record<string, T> = {};
  for (const [k, v] of Object.entries(map)) {
    out[k] = v;
  }
  return out;
}

function writeUidScopedStateWithRaw(
  uid: string,
  state: ScopedProgressState,
  store: StorageLike | null,
  options?: { trusted?: boolean }
): { persisted: boolean; serializedRaw: string | null } {
  const key = getProgressStorageKeyForOwner(uid);
  if (!store || !key) return { persisted: false, serializedRaw: null };
  try {
    const clean = options?.trusted ? state : sanitizeScopedUidState(state, uid);
    const serializable = {
      schemaVersion: 1 as const,
      ownerId: uid,
      localDocs: toPlainRecord(clean.localDocs),
      confirmedDocs: toPlainRecord(clean.confirmedDocs),
      hasConfirmedSnapshot: clean.hasConfirmedSnapshot,
      localSeqByKey: toPlainRecord(clean.localSeqByKey),
      pendingKeys: clean.pendingKeys,
    };
    const serializedRaw = JSON.stringify(serializable);
    store.setItem(key, serializedRaw);
    return { persisted: true, serializedRaw };
  } catch {
    return { persisted: false, serializedRaw: null };
  }
}

function writeUidScopedStateRaw(
  uid: string,
  state: ScopedProgressState,
  store: StorageLike | null,
  options?: { trusted?: boolean }
): boolean {
  return writeUidScopedStateWithRaw(uid, state, store, options).persisted;
}

function loadGuestImportLedger(store: StorageLike | null): Record<string, GuestImportReceipt> {
  const ledger: Record<string, GuestImportReceipt> = Object.create(null);
  if (!store) return ledger;
  try {
    const raw = store.getItem(GUEST_PROGRESS_IMPORT_LEDGER_KEY);
    if (!raw) return ledger;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return ledger;
    for (const [key, entry] of Object.entries(parsed as Record<string, unknown>)) {
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
      const obj = entry as Record<string, unknown>;
      const updatedAtMs = finiteTimestamp(obj.updatedAtMs, 0);
      const importedAtMs = finiteTimestamp(obj.importedAtMs, 0);
      if (updatedAtMs <= 0) continue;
      ledger[key] = { updatedAtMs, importedAtMs };
    }
  } catch {
    return Object.create(null);
  }
  return ledger;
}

function writeGuestImportLedger(
  ledger: Record<string, GuestImportReceipt>,
  store: StorageLike | null
): boolean {
  if (!store) return false;
  try {
    store.setItem(GUEST_PROGRESS_IMPORT_LEDGER_KEY, JSON.stringify(toPlainRecord(ledger)));
    return true;
  } catch {
    return false;
  }
}

function mergeDocWinner(
  existing: ProofProgressDoc | undefined,
  incoming: ProofProgressDoc
): { winner: ProofProgressDoc; changed: boolean } {
  if (!existing) {
    return { winner: incoming, changed: true };
  }
  const earliestCreatedAt = Math.min(existing.createdAtMs, incoming.createdAtMs);
  if (!sameSemanticProgress(existing, incoming) && incoming.updatedAtMs > existing.updatedAtMs) {
    return {
      winner: {
        ...incoming,
        createdAtMs: earliestCreatedAt,
      },
      changed: true,
    };
  }
  return {
    winner: {
      ...existing,
      createdAtMs: earliestCreatedAt,
    },
    changed: false,
  };
}

/**
 * Safely partitions any legacy mixed-owner records in `LOCAL_PROGRESS_STORAGE_KEY` into their
 * respective isolated per-UID storage keys, leaving only `'local'` guest entries in the legacy key.
 * Incognito entries found in storage are discarded.
 */
export function partitionLegacyLocalProgress(storage?: StorageLike | null): {
  guestDocs: Record<string, ProofProgressDoc>;
  partitionedUids: string[];
} {
  const guestDocs: Record<string, ProofProgressDoc> = Object.create(null);
  const store = getBrowserStorage(storage);
  if (!store) return { guestDocs, partitionedUids: [] };

  let parsedObj: Record<string, unknown>;
  try {
    const raw = store.getItem(LOCAL_PROGRESS_STORAGE_KEY);
    if (!raw) return { guestDocs, partitionedUids: [] };
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { guestDocs, partitionedUids: [] };
    }
    parsedObj = parsed as Record<string, unknown>;
  } catch {
    return { guestDocs, partitionedUids: [] };
  }

  const byUid = new Map<string, Record<string, ProofProgressDoc>>();
  let sawDroppedEntry = false;

  for (const rawEntry of Object.values(parsedObj)) {
    const clean = sanitizeStoredProgressDoc(rawEntry);
    if (!clean) {
      sawDroppedEntry = true;
      continue;
    }
    if (clean.ownerId === 'local') {
      guestDocs[clean.itemKey] = mergeDocWinner(guestDocs[clean.itemKey], clean).winner;
    } else {
      let bucket = byUid.get(clean.ownerId);
      if (!bucket) {
        bucket = Object.create(null) as Record<string, ProofProgressDoc>;
        byUid.set(clean.ownerId, bucket);
      }
      bucket[clean.itemKey] = mergeDocWinner(bucket[clean.itemKey], clean).winner;
    }
  }

  if (byUid.size === 0 && !sawDroppedEntry) {
    return { guestDocs, partitionedUids: [] };
  }

  const persistedUids: string[] = [];
  const failedUids = new Set<string>();

  for (const [uid, uidDocs] of byUid.entries()) {
    const uidState = readUidScopedStateRaw(uid, store);
    const pendingSet = new Set(uidState.pendingKeys);
    for (const [key, doc] of Object.entries(uidDocs)) {
      const merged = mergeDocWinner(uidState.localDocs[key], doc);
      uidState.localDocs[key] = merged.winner;
      if (merged.changed) {
        uidState.localSeqByKey[key] = (uidState.localSeqByKey[key] ?? 0) + 1;
        pendingSet.add(key);
      }
    }
    uidState.pendingKeys = Array.from(pendingSet);
    if (writeUidScopedStateRaw(uid, uidState, store)) {
      persistedUids.push(uid);
    } else {
      failedUids.add(uid);
    }
  }

  try {
    const remaining: Record<string, ProofProgressDoc> = toPlainRecord(guestDocs);
    for (const uid of failedUids) {
      const failedDocs = byUid.get(uid);
      if (!failedDocs) continue;
      for (const [key, doc] of Object.entries(failedDocs)) {
        // Preserve a guest draft for this same proof across repeated reads.
        const slot = key in remaining ? `__unmigrated:${uid}:${key}` : key;
        remaining[slot] = doc;
      }
    }
    if (Object.keys(remaining).length === 0) {
      store.removeItem(LOCAL_PROGRESS_STORAGE_KEY);
    } else {
      store.setItem(LOCAL_PROGRESS_STORAGE_KEY, JSON.stringify(remaining));
    }
  } catch {
    // Ignore storage quota or private-mode security errors gracefully
  }

  return { guestDocs, partitionedUids: persistedUids };
}

/**
 * Loads sanitized guest (`'local'`) study progress records from durable storage.
 * Foreign-owner entries are safely partitioned into their UID keys and never returned to guest.
 * Returns an empty map on corrupt/missing storage.
 */
export function loadLocalProgress(storage?: StorageLike | null): Record<string, ProofProgressDoc> {
  return partitionLegacyLocalProgress(storage).guestDocs;
}

function readUnmigratedForeignLegacyEntries(store: StorageLike | null): ProofProgressDoc[] {
  const foreign: ProofProgressDoc[] = [];
  if (!store) return foreign;
  try {
    const raw = store.getItem(LOCAL_PROGRESS_STORAGE_KEY);
    if (!raw) return foreign;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return foreign;
    for (const entry of Object.values(parsed as Record<string, unknown>)) {
      const clean = sanitizeStoredProgressDoc(entry);
      if (clean && clean.ownerId !== 'local' && clean.ownerId !== 'incognito') {
        foreign.push(clean);
      }
    }
  } catch {
    return [];
  }
  return foreign;
}

function writeGuestDocsSafely(
  guestDocs: Record<string, ProofProgressDoc>,
  store: StorageLike | null,
  options?: { removeWhenEmpty?: boolean }
): boolean {
  if (!store) return false;
  try {
    const preservedForeign = readUnmigratedForeignLegacyEntries(store);
    const merged: Record<string, ProofProgressDoc> = {};
    for (const value of Object.values(guestDocs)) {
      const clean = sanitizeStoredProgressDoc(value, { expectedOwnerId: 'local' });
      if (clean) {
        merged[clean.itemKey] = clean;
      }
    }
    for (const foreignDoc of preservedForeign) {
      const slot =
        foreignDoc.itemKey in merged
          ? `__unmigrated:${foreignDoc.ownerId}:${foreignDoc.itemKey}`
          : foreignDoc.itemKey;
      merged[slot] = foreignDoc;
    }
    if (options?.removeWhenEmpty && Object.keys(merged).length === 0) {
      try {
        store.removeItem(LOCAL_PROGRESS_STORAGE_KEY);
      } catch {
        store.setItem(LOCAL_PROGRESS_STORAGE_KEY, '{}');
      }
    } else {
      store.setItem(LOCAL_PROGRESS_STORAGE_KEY, JSON.stringify(merged));
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Persists a guest (`'local'`) progress map to `LOCAL_PROGRESS_STORAGE_KEY`.
 * Non-local and incognito entries are excluded so user data never leaks into guest storage,
 * while preserving any unmigrated legacy foreign-owner records that could not yet move.
 */
export function saveLocalProgressMap(
  docs: Record<string, ProofProgressDoc>,
  storage?: StorageLike | null
): void {
  const store = getBrowserStorage(storage);
  if (!store) return;
  partitionLegacyLocalProgress(store);
  writeGuestDocsSafely(docs, store);
}

/**
 * Loads the isolated durable progress state for a given owner scope (`'local'` or `uid`).
 * Returns an empty in-memory container for `'incognito'` without touching browser storage.
 */
export function loadScopedProgressState(
  ownerId?: string | null,
  storage?: StorageLike | null
): ScopedProgressState {
  const scope = normalizeOwnerScope(ownerId);
  if (scope === 'incognito') {
    return createEmptyScopedProgressState('incognito');
  }
  const store = getBrowserStorage(storage);
  if (scope === 'local') {
    const guestDocs = partitionLegacyLocalProgress(store).guestDocs;
    return {
      schemaVersion: 1,
      ownerId: 'local',
      localDocs: guestDocs,
      confirmedDocs: Object.create(null),
      hasConfirmedSnapshot: false,
      localSeqByKey: Object.create(null),
      pendingKeys: Object.keys(guestDocs),
    };
  }
  partitionLegacyLocalProgress(store);
  return readUidScopedStateRaw(scope, store);
}

/**
 * Persists an owner-scoped progress state snapshot to durable storage without touching Incognito.
 */
export function persistScopedProgressSnapshot(
  state: ScopedProgressState,
  storage?: StorageLike | null
): boolean {
  const scope = normalizeOwnerScope(state.ownerId);
  if (scope === 'incognito') return false;
  const store = getBrowserStorage(storage);
  if (!store) return false;
  if (scope === 'local') {
    return writeGuestDocsSafely(state.localDocs, store);
  }
  return writeUidScopedStateRaw(scope, state, store);
}

/**
 * Updates or creates a single proof progress entry within an owner-isolated scope,
 * persisting synchronously before async cloud work and advancing the item's monotonic sequence.
 * Never reads or writes storage when `persist: false` or `ownerId === 'incognito'`.
 */
export function saveScopedProgressEntry(
  item: ProgressItem,
  changes: ProgressChanges,
  options?: {
    ownerId?: string | null;
    nowMs?: number;
    storage?: StorageLike | null;
    persist?: boolean;
    existingState?: ScopedProgressState;
    fallbackMap?: Record<string, ProofProgressDoc>;
  }
): SaveScopedProgressResult {
  const scope = normalizeOwnerScope(options?.ownerId);
  const persist = options?.persist !== false && scope !== 'incognito';
  const store = persist ? getBrowserStorage(options?.storage) : null;

  let baseState: ScopedProgressState;
  if (persist) {
    baseState = loadScopedProgressState(scope, store);
    if (options?.fallbackMap) {
      const fallbackFiltered = cloneDocMap(options.fallbackMap, scope);
      for (const [k, v] of Object.entries(fallbackFiltered)) {
        if (!(k in baseState.localDocs)) {
          baseState.localDocs[k] = v;
        }
      }
    }
  } else if (options?.existingState) {
    baseState = {
      ...options.existingState,
      ownerId: scope,
      localDocs: { ...options.existingState.localDocs },
      confirmedDocs: { ...options.existingState.confirmedDocs },
      localSeqByKey: { ...options.existingState.localSeqByKey },
      pendingKeys: [...options.existingState.pendingKeys],
    };
  } else {
    baseState = createEmptyScopedProgressState(scope);
    if (options?.fallbackMap) {
      for (const raw of Object.values(options.fallbackMap)) {
        const clean =
          scope === 'incognito'
            ? sanitizeStoredProgressDoc(
                raw && typeof raw === 'object' ? { ...(raw as object), ownerId: 'local' } : raw
              )
            : sanitizeStoredProgressDoc(raw, { expectedOwnerId: scope });
        if (clean) {
          baseState.localDocs[clean.itemKey] =
            scope === 'incognito' ? { ...clean, ownerId: 'incognito' } : clean;
        }
      }
    }
  }

  const itemKey = toSafeItemKey(item.chapter, item.id);
  const rawPrev = baseState.localDocs[itemKey];
  const previous =
    rawPrev && (rawPrev.ownerId === scope || scope === 'incognito') ? rawPrev : undefined;

  const clean = sanitizeProgressPayload({
    ownerId: scope,
    chapter: item.chapter,
    itemId: item.id,
    badge: item.badge,
    title: item.title,
    status: changes.status ?? previous?.status ?? 'in_progress',
    bookmarked: changes.bookmarked ?? previous?.bookmarked ?? false,
    note: changes.note ?? previous?.note ?? '',
  });

  const explicitNow = options?.nowMs;
  const wallNow = explicitNow ?? Date.now();
  const createdAtMs = previous?.createdAtMs ?? wallNow;
  const prevConfirmed = baseState.confirmedDocs[itemKey];
  const minPrevUpdatedAt = Math.max(previous?.updatedAtMs ?? 0, prevConfirmed?.updatedAtMs ?? 0);
  // The last consumed Guest revision outlives the Guest document. A new
  // note must advance it even when the clock moved backwards after sign-out.
  const consumedRevision = scope === 'local' ? loadGuestImportLedger(store)[itemKey]?.updatedAtMs ?? 0 : 0;
  const updatedAtMs = Math.max(
    createdAtMs, wallNow, consumedRevision + 1,
    explicitNow === undefined ? minPrevUpdatedAt + 1 : 0
  );

  const nextDoc: ProofProgressDoc = {
    itemKey,
    ...clean,
    createdAtMs,
    updatedAtMs,
  };

  const nextSeq = (baseState.localSeqByKey[itemKey] ?? 0) + 1;
  const nextPendingSet = new Set(baseState.pendingKeys);
  if (scope !== 'incognito') {
    nextPendingSet.add(itemKey);
  } else {
    nextPendingSet.clear();
  }

  const nextState: ScopedProgressState = {
    schemaVersion: 1,
    ownerId: scope,
    localDocs: { ...baseState.localDocs, [itemKey]: nextDoc },
    confirmedDocs: baseState.confirmedDocs,
    hasConfirmedSnapshot: baseState.hasConfirmedSnapshot,
    localSeqByKey: { ...baseState.localSeqByKey, [itemKey]: nextSeq },
    pendingKeys: Array.from(nextPendingSet),
  };

  let persisted = false;
  if (persist && store) {
    if (scope === 'local') {
      persisted = writeGuestDocsSafely(nextState.localDocs, store);
    } else {
      persisted = writeUidScopedStateRaw(scope, nextState, store);
    }
  }

  return {
    doc: nextDoc,
    state: nextState,
    seq: nextSeq,
    persisted,
  };
}

/**
 * Updates or creates a single proof progress record locally, preserving createdAtMs.
 */
export function saveLocalProgressEntry(
  item: ProgressItem,
  changes: ProgressChanges,
  options?: {
    existingMap?: Record<string, ProofProgressDoc>;
    ownerId?: string;
    nowMs?: number;
    storage?: StorageLike | null;
    persist?: boolean;
  }
): ProofProgressDoc {
  return saveScopedProgressEntry(item, changes, {
    ownerId: options?.ownerId,
    nowMs: options?.nowMs,
    storage: options?.storage,
    persist: options?.persist,
    fallbackMap: options?.existingMap,
  }).doc;
}

/**
 * Imports eligible unimported guest (`'local'`) entries into a signed-in user's isolated durable store
 * at most once per note revision. Consumed notes are removed from guest storage and recorded in the
 * guest-import ledger so they are never copied into a second account.
 */
export function importGuestProgressToUid(
  uid: string,
  storage?: StorageLike | null,
  options?: { nowMs?: number }
): GuestImportResult {
  const scope = normalizeOwnerScope(uid);
  const store = getBrowserStorage(storage);
  if (scope === 'local' || scope === 'incognito') {
    return {
      importedKeys: [],
      skippedKeys: [],
      state: loadScopedProgressState(scope, store),
    };
  }

  const { guestDocs } = partitionLegacyLocalProgress(store);
  const uidState = readUidScopedStateRaw(scope, store);
  const guestEntries = Object.entries(guestDocs);
  if (guestEntries.length === 0) {
    return {
      importedKeys: [],
      skippedKeys: [],
      state: uidState,
    };
  }

  const ledger = loadGuestImportLedger(store);
  const pendingSet = new Set(uidState.pendingKeys);
  const importedKeys: string[] = [];
  const skippedKeys: string[] = [];
  const remainingGuestDocs: Record<string, ProofProgressDoc> = { ...guestDocs };
  const importTimestamp = options?.nowMs ?? Date.now();

  for (const [itemKey, guestDoc] of guestEntries) {
    const receipt = ledger[itemKey];
    if (receipt && guestDoc.updatedAtMs <= receipt.updatedAtMs) {
      skippedKeys.push(itemKey);
      delete remainingGuestDocs[itemKey];
      continue;
    }

    const candidate: ProofProgressDoc = {
      ...guestDoc,
      ownerId: scope,
    };
    const existing = uidState.localDocs[itemKey];
    const merged = mergeDocWinner(existing, candidate);
    uidState.localDocs[itemKey] = merged.winner;
    if (merged.changed) {
      uidState.localSeqByKey[itemKey] = (uidState.localSeqByKey[itemKey] ?? 0) + 1;
      pendingSet.add(itemKey);
    }

    // The shared ledger only needs revision timestamps. Never copy note text or UIDs here.
    ledger[itemKey] = { updatedAtMs: guestDoc.updatedAtMs, importedAtMs: importTimestamp };
    importedKeys.push(itemKey);
    delete remainingGuestDocs[itemKey];
  }

  uidState.pendingKeys = Array.from(pendingSet);

  if (importedKeys.length > 0) {
    const savedUid = writeUidScopedStateRaw(scope, uidState, store);
    if (!savedUid) {
      // Abort guest consumption if UID store failed to persist so no guest notes are lost
      return {
        importedKeys: [],
        skippedKeys,
        state: readUidScopedStateRaw(scope, store),
      };
    }
  }

  if (importedKeys.length > 0 || skippedKeys.length > 0) {
    writeGuestDocsSafely(remainingGuestDocs, store, { removeWhenEmpty: true });
  }
  // Release consumed drafts before writing receipts on nearly full devices.
  if (importedKeys.length > 0) writeGuestImportLedger(ledger, store);

  return {
    importedKeys,
    skippedKeys,
    state: uidState,
  };
}

/**
 * Merges two `ScopedProgressState` snapshots for the same owner scope, preferring higher local
 * write sequence numbers and adopting confirmed non-pending state when sequences match.
 */
export function mergeScopedProgressStates(
  primary: ScopedProgressState | null,
  secondary: ScopedProgressState | null,
  scope: string
): ScopedProgressState {
  if (!primary || primary.ownerId !== scope) {
    return secondary && secondary.ownerId === scope
      ? secondary
      : createEmptyScopedProgressState(scope);
  }
  if (!secondary || secondary.ownerId !== scope) return primary;

  const localDocs: Record<string, ProofProgressDoc> = { ...primary.localDocs };
  const confirmedDocs: Record<string, ProofProgressDoc> = { ...primary.confirmedDocs };
  const localSeqByKey: Record<string, number> = { ...primary.localSeqByKey };
  const primaryPending = new Set(primary.pendingKeys);
  const secondaryPending = new Set(secondary.pendingKeys);
  const pendingSet = new Set(primary.pendingKeys);

  for (const [key, secConf] of Object.entries(secondary.confirmedDocs)) {
    const priConf = confirmedDocs[key];
    if (!priConf || secConf.updatedAtMs > priConf.updatedAtMs) {
      confirmedDocs[key] = secConf;
    }
  }

  for (const [key, secDoc] of Object.entries(secondary.localDocs)) {
    const priDoc = localDocs[key];
    const secSeq = secondary.localSeqByKey[key] ?? 0;
    const priSeq = localSeqByKey[key] ?? 0;
    const secPend = secondaryPending.has(key);
    const priPend = primaryPending.has(key);

    if (!priDoc) {
      localDocs[key] = secDoc;
      localSeqByKey[key] = secSeq;
      if (secPend) pendingSet.add(key);
      continue;
    }

    if (secSeq > priSeq) {
      localDocs[key] = secDoc;
      localSeqByKey[key] = secSeq;
      if (secPend) pendingSet.add(key);
      else pendingSet.delete(key);
      continue;
    }

    if (priSeq > secSeq) {
      continue;
    }

    // Same local sequence number: resolve whether one side already received a server ack/reconcile
    if (priPend !== secPend) {
      if (!secPend && (sameSemanticProgress(priDoc, secDoc) || secDoc.updatedAtMs >= priDoc.updatedAtMs)) {
        localDocs[key] = secDoc;
        pendingSet.delete(key);
      } else if (!priPend && (sameSemanticProgress(priDoc, secDoc) || priDoc.updatedAtMs >= secDoc.updatedAtMs)) {
        pendingSet.delete(key);
      } else if (secDoc.updatedAtMs > priDoc.updatedAtMs) {
        localDocs[key] = secDoc;
        if (secPend) pendingSet.add(key);
        else pendingSet.delete(key);
      }
      continue;
    }

    if (secDoc.updatedAtMs > priDoc.updatedAtMs) {
      localDocs[key] = secDoc;
      if (secPend) pendingSet.add(key);
    }
  }

  return {
    schemaVersion: 1,
    ownerId: scope,
    localDocs,
    confirmedDocs,
    hasConfirmedSnapshot: primary.hasConfirmedSnapshot || secondary.hasConfirmedSnapshot,
    localSeqByKey,
    pendingKeys: Array.from(pendingSet),
  };
}

function shouldUploadLocalEntry(
  localDoc: ProofProgressDoc,
  cloudDoc: ProofProgressDoc | undefined,
  prevConfirmed: ProofProgressDoc | undefined,
  isPending: boolean
): boolean {
  if (!cloudDoc) {
    return isPending || !prevConfirmed;
  }
  if (sameSemanticProgress(localDoc, cloudDoc)) {
    return false;
  }
  const cloudUnchangedSinceConfirm =
    prevConfirmed !== undefined &&
    prevConfirmed.updatedAtMs === cloudDoc.updatedAtMs &&
    sameSemanticProgress(prevConfirmed, cloudDoc);
  return localDoc.updatedAtMs > cloudDoc.updatedAtMs || (isPending && cloudUnchangedSinceConfirm);
}

/**
 * Reconciles a confirmed cloud snapshot from Firestore against the latest local durable state
 * for `uid`, preserving confirmed cloud docs separately from unconfirmed local edits.
 */
export function reconcileCloudProgressSnapshot(
  uid: string,
  cloudDocs: Record<string, ProofProgressDoc>,
  storage?: StorageLike | null,
  options?: {
    fallbackState?: ScopedProgressState;
    readStartConfirmedKeys?: ReadonlySet<string>;
    readStartSeqByKey?: Readonly<Record<string, number>>;
  }
): CloudReconcileResult {
  const scope = normalizeOwnerScope(uid);
  const store = getBrowserStorage(storage);
  if (scope === 'local' || scope === 'incognito') {
    const empty = createEmptyScopedProgressState(scope);
    return { state: empty, toUpload: [] };
  }

  const cleanCloudDocs = cloneDocMap(cloudDocs, scope);
  const storedState = store ? loadScopedProgressState(scope, store) : null;
  const fallback =
    options?.fallbackState && options.fallbackState.ownerId === scope
      ? sanitizeScopedUidState(options.fallbackState, scope)
      : null;

  const baseState = mergeScopedProgressStates(storedState, fallback, scope);

  const pendingSet = new Set(baseState.pendingKeys);
  const mergedLocal: Record<string, ProofProgressDoc> = Object.create(null);
  const nextConfirmed: Record<string, ProofProgressDoc> = Object.create(null);
  const nextPending = new Set<string>();
  const toUpload: ProofProgressDoc[] = [];

  for (const [key, cloudDoc] of Object.entries(cleanCloudDocs)) {
    const prevConfirmed = baseState.confirmedDocs[key];
    // Preserve a strictly newer server-committed ack received after this snapshot read started
    if (prevConfirmed && prevConfirmed.updatedAtMs > cloudDoc.updatedAtMs) {
      nextConfirmed[key] = prevConfirmed;
      mergedLocal[key] = prevConfirmed;
    } else {
      nextConfirmed[key] = cloudDoc;
      mergedLocal[key] = cloudDoc;
    }
  }

  for (const [key, localDoc] of Object.entries(baseState.localDocs)) {
    const cloudDoc = cleanCloudDocs[key];
    const prevConfirmed = baseState.confirmedDocs[key];
    const isPending = pendingSet.has(key);

    if (!cloudDoc) {
      const confirmedBeforeRead =
        Boolean(prevConfirmed) &&
        (options?.readStartConfirmedKeys ? options.readStartConfirmedKeys.has(key) : true) &&
        (options?.readStartSeqByKey
          ? (baseState.localSeqByKey[key] ?? 0) === (options.readStartSeqByKey[key] ?? 0)
          : true);

      if (isPending || !prevConfirmed) {
        const normalizedLocal: ProofProgressDoc = { ...localDoc, ownerId: scope };
        mergedLocal[key] = normalizedLocal;
        nextPending.add(key);
        toUpload.push(normalizedLocal);
      } else if (!confirmedBeforeRead) {
        // Newly confirmed after readAllProgress started; never treat stale read as remote delete
        nextConfirmed[key] = prevConfirmed;
        mergedLocal[key] = { ...localDoc, ownerId: scope };
      } else {
        delete mergedLocal[key];
      }
      continue;
    }

    const effectiveCloud = nextConfirmed[key] ?? cloudDoc;
    const earliestCreatedAt = Math.min(localDoc.createdAtMs, effectiveCloud.createdAtMs);
    if (sameSemanticProgress(localDoc, effectiveCloud)) {
      mergedLocal[key] = { ...effectiveCloud, createdAtMs: earliestCreatedAt };
      continue;
    }

    if (shouldUploadLocalEntry(localDoc, effectiveCloud, prevConfirmed, isPending)) {
      const winner: ProofProgressDoc = {
        ...localDoc,
        ownerId: scope,
        createdAtMs: earliestCreatedAt,
        updatedAtMs: Math.max(localDoc.updatedAtMs, effectiveCloud.updatedAtMs + 1),
      };
      mergedLocal[key] = winner;
      nextPending.add(key);
      toUpload.push(winner);
    } else {
      mergedLocal[key] = {
        ...effectiveCloud,
        createdAtMs: earliestCreatedAt,
      };
    }
  }

  toUpload.sort((a, b) => b.updatedAtMs - a.updatedAtMs);

  const nextState: ScopedProgressState = {
    schemaVersion: 1,
    ownerId: scope,
    localDocs: mergedLocal,
    confirmedDocs: nextConfirmed,
    hasConfirmedSnapshot: true,
    localSeqByKey: { ...baseState.localSeqByKey },
    pendingKeys: Array.from(nextPending),
  };

  if (store) {
    writeUidScopedStateRaw(scope, nextState, store, { trusted: true });
  }

  return { state: nextState, toUpload };
}

/**
 * Records a confirmed Firestore write into `confirmedDocs`, clearing pending status and adopting
 * server timestamps ONLY if the item's local sequence has not advanced since the write began.
 */
export function acknowledgeCloudProgressEntry(
  uid: string,
  confirmedDoc: ProofProgressDoc,
  expectedSeq?: number,
  storage?: StorageLike | null,
  options?: { fallbackState?: ScopedProgressState; preloadedState?: ScopedProgressState }
): CloudAcknowledgeResult {
  const scope = normalizeOwnerScope(uid);
  const store = getBrowserStorage(storage);
  if (scope === 'local' || scope === 'incognito' || confirmedDoc.ownerId !== scope) {
    const empty = createEmptyScopedProgressState(scope);
    return {
      acknowledged: false,
      doc: confirmedDoc,
      latestLocalDoc: null,
      state: empty,
      serializedRaw: null,
    };
  }

  const preloaded =
    options?.preloadedState && options.preloadedState.ownerId === scope
      ? options.preloadedState
      : null;
  const storedState = preloaded ?? (store ? loadScopedProgressState(scope, store) : null);
  const fallback =
    options?.fallbackState && options.fallbackState.ownerId === scope
      ? options.fallbackState
      : null;
  const baseState = mergeScopedProgressStates(storedState, fallback, scope);

  const key = confirmedDoc.itemKey;
  const currentSeq = baseState.localSeqByKey[key] ?? 0;
  const existingLocal = baseState.localDocs[key];

  const isCurrent =
    expectedSeq !== undefined
      ? currentSeq === expectedSeq
      : !existingLocal || sameSemanticProgress(existingLocal, confirmedDoc);

  const existingConfirmed = baseState.confirmedDocs[key];
  const nextConfirmedDocs = { ...baseState.confirmedDocs };
  if (
    !existingConfirmed ||
    confirmedDoc.updatedAtMs >= existingConfirmed.updatedAtMs ||
    isCurrent
  ) {
    nextConfirmedDocs[key] = confirmedDoc;
  }

  const nextLocalDocs = { ...baseState.localDocs };
  const nextPendingSet = new Set(baseState.pendingKeys);

  if (isCurrent) {
    const earliestCreatedAt = existingLocal
      ? Math.min(existingLocal.createdAtMs, confirmedDoc.createdAtMs)
      : confirmedDoc.createdAtMs;
    nextLocalDocs[key] = {
      ...confirmedDoc,
      createdAtMs: earliestCreatedAt,
    };
    nextPendingSet.delete(key);
  }

  const nextState: ScopedProgressState = {
    schemaVersion: 1,
    ownerId: scope,
    localDocs: nextLocalDocs,
    confirmedDocs: nextConfirmedDocs,
    hasConfirmedSnapshot: baseState.hasConfirmedSnapshot,
    localSeqByKey: { ...baseState.localSeqByKey },
    pendingKeys: Array.from(nextPendingSet),
  };

  let serializedRaw: string | null = null;
  if (store) {
    serializedRaw = writeUidScopedStateWithRaw(scope, nextState, store, {
      trusted: true,
    }).serializedRaw;
  }

  const latestLocalDoc = nextLocalDocs[key] ?? null;
  return {
    acknowledged: isCurrent,
    doc: latestLocalDoc ?? confirmedDoc,
    latestLocalDoc,
    state: nextState,
    serializedRaw,
  };
}

/**
 * Computes the accurate number of unconfirmed local edits/imports waiting for cloud sync.
 */
export function getPendingProgressUploadCount(
  state: ScopedProgressState,
  confirmedSnapshotDocs?: Record<string, ProofProgressDoc> | null
): number {
  if (state.ownerId === 'local' || state.ownerId === 'incognito') return 0;

  if (confirmedSnapshotDocs) {
    const pendingSet = new Set(state.pendingKeys);
    let count = 0;
    for (const [key, localDoc] of Object.entries(state.localDocs)) {
      if (!localDoc || localDoc.ownerId === 'incognito') continue;
      if (localDoc.ownerId !== 'local' && localDoc.ownerId !== state.ownerId) continue;
      const confirmed = confirmedSnapshotDocs[key];
      const prevConfirmed = state.confirmedDocs[key];
      if (shouldUploadLocalEntry(localDoc, confirmed, prevConfirmed, pendingSet.has(key))) {
        count += 1;
      }
    }
    return count;
  }

  return state.pendingKeys.filter((k) => {
    const doc = state.localDocs[k];
    return Boolean(doc && (doc.ownerId === state.ownerId || doc.ownerId === 'local'));
  }).length;
}

export interface ProgressMergePlan {
  toUpload: ProofProgressDoc[];
  merged: Record<string, ProofProgressDoc>;
}

function inferUniformOwner(docs: Record<string, ProofProgressDoc>): string | undefined {
  let found: string | undefined;
  for (const doc of Object.values(docs)) {
    if (!doc || !doc.ownerId || doc.ownerId === 'local' || doc.ownerId === 'incognito') continue;
    if (!found) {
      found = doc.ownerId;
    } else if (found !== doc.ownerId) {
      return undefined;
    }
  }
  return found;
}

/**
 * Computes a conflict-safe merge between local progress and Firestore cloud progress:
 * - Foreign signed-in owners (different UID or incognito) are never merged or uploaded.
 * - Newer `updatedAtMs` wins per proof when semantic fields differ.
 * - Earliest `createdAtMs` is preserved.
 * - Only local entries that are new or strictly newer with semantic differences are queued for upload.
 */
export function computeProgressMergePlan(
  localDocs: Record<string, ProofProgressDoc>,
  cloudDocs: Record<string, ProofProgressDoc>,
  options?: { targetOwnerId?: string }
): ProgressMergePlan {
  const merged: Record<string, ProofProgressDoc> = Object.create(null);
  const toUpload: ProofProgressDoc[] = [];
  const targetOwner = options?.targetOwnerId
    ? normalizeOwnerScope(options.targetOwnerId)
    : inferUniformOwner(cloudDocs);

  for (const [key, cloudDoc] of Object.entries(cloudDocs)) {
    if (!cloudDoc || cloudDoc.ownerId === 'incognito') continue;
    if (targetOwner && targetOwner !== 'local' && cloudDoc.ownerId !== targetOwner) continue;
    merged[key] = cloudDoc;
  }

  for (const [key, localDoc] of Object.entries(localDocs)) {
    if (!localDoc || localDoc.ownerId === 'incognito') continue;
    if (
      targetOwner &&
      targetOwner !== 'local' &&
      localDoc.ownerId !== 'local' &&
      localDoc.ownerId !== targetOwner
    ) {
      continue;
    }

    const cloudDoc = merged[key];
    if (!cloudDoc) {
      const normalizedLocal =
        targetOwner && targetOwner !== 'local' && localDoc.ownerId === 'local'
          ? { ...localDoc, ownerId: targetOwner }
          : localDoc;
      merged[key] = normalizedLocal;
      toUpload.push(normalizedLocal);
      continue;
    }

    const earliestCreatedAt = Math.min(localDoc.createdAtMs, cloudDoc.createdAtMs);
    const semanticallyEqual = sameSemanticProgress(localDoc, cloudDoc);

    if (!semanticallyEqual && localDoc.updatedAtMs > cloudDoc.updatedAtMs) {
      const winner: ProofProgressDoc = {
        ...localDoc,
        ownerId: cloudDoc.ownerId,
        createdAtMs: earliestCreatedAt,
      };
      merged[key] = winner;
      toUpload.push(winner);
    } else {
      merged[key] = {
        ...cloudDoc,
        createdAtMs: earliestCreatedAt,
      };
    }
  }

  // Upload most recently updated local changes first
  toUpload.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  return { toUpload, merged };
}

/**
 * Serializes logical-pixel strokes into compact normalized [0..1] viewport coordinates.
 */
export function serializeStrokesForViewport(
  strokes: ScribbleStroke[],
  viewportWidth: number,
  viewportHeight: number
): NormalizedScribbleStroke[] {
  const safeW = Math.max(1, viewportWidth);
  const safeH = Math.max(1, viewportHeight);
  const kept = strokes.slice(-MAX_STROKES_PER_PROOF);
  const out: NormalizedScribbleStroke[] = [];

  for (const st of kept) {
    if (!st || (st.tool !== 'pen' && st.tool !== 'highlight')) continue;
    if (!VALID_INK_COLORS.has(st.color)) continue;
    if (!Array.isArray(st.points) || st.points.length < 2) continue;

    const sampled = downsamplePoints(st.points, MAX_POINTS_PER_STROKE);
    const points: Array<[number, number]> = sampled.map((pt) => [
      round4(clampUnit(pt.x / safeW)),
      round4(clampUnit(pt.y / safeH)),
    ]);

    out.push({
      tool: st.tool,
      color: st.color,
      points,
    });
  }
  return out;
}

/**
 * Restores normalized [0..1] strokes back to logical pixel coordinates for the active viewport.
 */
export function deserializeStrokesForViewport(
  normalized: NormalizedScribbleStroke[],
  viewportWidth: number,
  viewportHeight: number
): ScribbleStroke[] {
  const safeW = Math.max(1, viewportWidth);
  const safeH = Math.max(1, viewportHeight);
  const out: ScribbleStroke[] = [];

  for (const st of normalized.slice(-MAX_STROKES_PER_PROOF)) {
    if (!st || (st.tool !== 'pen' && st.tool !== 'highlight')) continue;
    if (!VALID_INK_COLORS.has(st.color)) continue;
    if (!Array.isArray(st.points) || st.points.length < 2) continue;

    const points: Array<{ x: number; y: number }> = [];
    for (const pair of st.points.slice(0, MAX_POINTS_PER_STROKE)) {
      if (!Array.isArray(pair) || pair.length !== 2) continue;
      const nx = Number(pair[0]);
      const ny = Number(pair[1]);
      if (!Number.isFinite(nx) || !Number.isFinite(ny)) continue;
      points.push({
        x: clampUnit(nx) * safeW,
        y: clampUnit(ny) * safeH,
      });
    }
    if (points.length >= 2) {
      out.push({
        tool: st.tool,
        color: st.color,
        points,
      });
    }
  }
  return out;
}

function loadRawInkMap(store: StorageLike): Record<string, SavedProofInk> {
  const map: Record<string, SavedProofInk> = Object.create(null);
  try {
    const raw = store.getItem(LOCAL_INK_STORAGE_KEY);
    if (!raw) return map;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return map;

    for (const [key, entry] of Object.entries(parsed as Record<string, unknown>)) {
      if (!entry || typeof entry !== 'object') continue;
      const obj = entry as Record<string, unknown>;
      if (!Array.isArray(obj.strokes) || obj.strokes.length === 0) continue;
      map[key] = {
        updatedAtMs: finiteTimestamp(obj.updatedAtMs, 1),
        strokes: obj.strokes as NormalizedScribbleStroke[],
      };
    }
  } catch {
    return Object.create(null);
  }
  return map;
}

function writeRawInkMap(store: StorageLike, map: Record<string, SavedProofInk>): void {
  const entries = Object.entries(map);
  if (entries.length === 0) {
    try {
      store.removeItem(LOCAL_INK_STORAGE_KEY);
    } catch {
      // ignore
    }
    return;
  }

  // Enforce LRU cap (keep the most recently annotated MAX_INK_PROOFS proofs)
  entries.sort((a, b) => b[1].updatedAtMs - a[1].updatedAtMs);
  const pruned: Record<string, SavedProofInk> = {};
  for (const [key, val] of entries.slice(0, MAX_INK_PROOFS)) {
    pruned[key] = val;
  }

  try {
    store.setItem(LOCAL_INK_STORAGE_KEY, JSON.stringify(pruned));
  } catch {
    // If quota exceeded, shed half the oldest proofs and retry once
    try {
      const reduced: Record<string, SavedProofInk> = {};
      for (const [key, val] of entries.slice(0, Math.max(1, Math.floor(MAX_INK_PROOFS / 2)))) {
        reduced[key] = val;
      }
      store.setItem(LOCAL_INK_STORAGE_KEY, JSON.stringify(reduced));
    } catch {
      // Ignore unrecoverable storage errors
    }
  }
}

export function loadProofInk(
  itemKey: string,
  viewportWidth: number,
  viewportHeight: number,
  storage?: StorageLike | null
): ScribbleStroke[] {
  const store = getBrowserStorage(storage);
  if (!store || !itemKey) return [];
  const map = loadRawInkMap(store);
  const entry = map[itemKey];
  if (!entry) return [];
  return deserializeStrokesForViewport(entry.strokes, viewportWidth, viewportHeight);
}

export function saveProofInk(
  itemKey: string,
  strokes: ScribbleStroke[],
  viewportWidth: number,
  viewportHeight: number,
  options?: { nowMs?: number; storage?: StorageLike | null }
): void {
  const store = getBrowserStorage(options?.storage);
  if (!store || !itemKey) return;
  const map = loadRawInkMap(store);
  const normalized = serializeStrokesForViewport(strokes, viewportWidth, viewportHeight);
  if (normalized.length === 0) {
    delete map[itemKey];
  } else {
    map[itemKey] = {
      updatedAtMs: options?.nowMs ?? Date.now(),
      strokes: normalized,
    };
  }
  writeRawInkMap(store, map);
}

export function clearProofInk(itemKey: string, storage?: StorageLike | null): void {
  const store = getBrowserStorage(storage);
  if (!store || !itemKey) return;
  const map = loadRawInkMap(store);
  if (itemKey in map) {
    delete map[itemKey];
    writeRawInkMap(store, map);
  }
}
