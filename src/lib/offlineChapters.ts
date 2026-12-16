import { loadChapterBundleModules } from '../data/loadProof';
import type { StorageLike } from './localStudyStore';
import type { OfflinePackStore } from './offlinePack';
export type { OfflinePackStore } from './offlinePack';

// Deployments on the same origin have distinct service workers and pack caches.
const appBase = import.meta.env?.BASE_URL ?? '/';
export const OFFLINE_CHAPTERS_STORAGE_KEY = 'aont:offline-chapters:v1' +
  (appBase === '/' ? '' : ':' + appBase);
export const OFFLINE_CHAPTERS_CHANGED = 'aont:offline-chapters-changed';
export const TOTAL_BOOK_CHAPTERS = 12;
export const OFFLINE_CHAPTER_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

export interface OfflineChapterEntry {
  chapter: number;
  cachedAtMs: number;
  itemCount: number;
  liveCount: number;
  swCacheVerified: boolean;
  packVersion: string;
}

export interface OfflineChapterManifest {
  schemaVersion: 1;
  packVersion: string | null;
  chapters: Record<number, OfflineChapterEntry>;
  updatedAtMs: number | null;
}

export interface OfflineDownloadBatchProgress {
  completedChapters: number;
  totalChapters: number;
  currentChapter: number | null;
  failedChapters: number[];
}

export interface OfflineReconcileResult {
  manifest: OfflineChapterManifest;
  supported: boolean;
  version: string | null;
  removedChapters: number[];
  changed: boolean;
  error?: string;
}

export interface OfflineChapterLoaderDeps {
  loadChapterBundle?: (
    chapter: number
  ) => Promise<{ chapter: number; itemCount: number; liveCount: number }>;
  warmSharedReader?: () => Promise<void>;
  openOfflinePackStore?: () => Promise<OfflinePackStore>;
  clearOfflinePackStore?: () => Promise<void>;
  storage?: StorageLike | null;
  nowMs?: number;
}

interface CoordinatorState {
  epoch: number;
  chapterSeq: Map<number, number>;
  inFlightDownloads: Set<Promise<unknown>>;
  inFlightDefaultDownloads: Map<number, Promise<OfflineChapterManifest>>;
  inFlightReconciles: Set<Promise<unknown>>;
  activeClear: Promise<OfflineChapterManifest> | null;
}

function createCoordinatorState(): CoordinatorState {
  return {
    epoch: 0,
    chapterSeq: new Map<number, number>(),
    inFlightDownloads: new Set<Promise<unknown>>(),
    inFlightDefaultDownloads: new Map<number, Promise<OfflineChapterManifest>>(),
    inFlightReconciles: new Set<Promise<unknown>>(),
    activeClear: null,
  };
}

const storageCoordinators = new WeakMap<StorageLike, CoordinatorState>();
const fallbackCoordinator = createCoordinatorState();
let sharedReaderWarmPromise: Promise<void> | null = null;

function getCoordinator(storage: StorageLike | null): CoordinatorState {
  if (!storage) return fallbackCoordinator;
  let coord = storageCoordinators.get(storage);
  if (!coord) {
    coord = createCoordinatorState();
    storageCoordinators.set(storage, coord);
  }
  return coord;
}

function getBrowserStorage(override?: StorageLike | null): StorageLike | null {
  if (override !== undefined) return override;
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function safeGetRawItem(storage: StorageLike | null, key: string): string | null {
  if (!storage) return null;
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function resolveNowMs(override?: number): number {
  return override !== undefined && Number.isFinite(override) && override > 0
    ? Math.trunc(override)
    : Date.now();
}

function normalizeVersionString(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function createEmptyOfflineChapterManifest(): OfflineChapterManifest {
  return {
    schemaVersion: 1,
    packVersion: null,
    chapters: {},
    updatedAtMs: null,
  };
}

function sanitizeChapterEntry(
  raw: unknown,
  expectedPackVersion: string | null,
  expectedKey?: string
): OfflineChapterEntry | null {
  if (!expectedPackVersion || !raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }
  const obj = raw as Record<string, unknown>;
  const chapter = obj.chapter;
  if (
    typeof chapter !== 'number' ||
    !Number.isInteger(chapter) ||
    chapter < 1 ||
    chapter > TOTAL_BOOK_CHAPTERS
  ) {
    return null;
  }
  if (expectedKey !== undefined && expectedKey !== String(chapter)) {
    return null;
  }
  const cachedAtMs =
    typeof obj.cachedAtMs === 'number' && Number.isFinite(obj.cachedAtMs) && obj.cachedAtMs > 0
      ? Math.trunc(obj.cachedAtMs)
      : 0;
  if (cachedAtMs <= 0) return null;

  const itemCount = obj.itemCount;
  if (typeof itemCount !== 'number' || !Number.isInteger(itemCount) || itemCount <= 0) {
    return null;
  }
  const liveCount = obj.liveCount;
  if (typeof liveCount !== 'number' || !Number.isInteger(liveCount) || liveCount < 0) {
    return null;
  }
  if (obj.swCacheVerified !== true) {
    return null;
  }
  const packVersion = normalizeVersionString(obj.packVersion);
  if (!packVersion || packVersion !== expectedPackVersion) {
    return null;
  }
  return {
    chapter,
    cachedAtMs,
    itemCount,
    liveCount,
    swCacheVerified: true,
    packVersion,
  };
}

function sanitizeManifestObject(raw: unknown): OfflineChapterManifest {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return createEmptyOfflineChapterManifest();
  }
  const obj = raw as Record<string, unknown>;
  if (obj.schemaVersion !== 1) {
    return createEmptyOfflineChapterManifest();
  }
  const packVersion = normalizeVersionString(obj.packVersion);
  if (!packVersion) {
    return createEmptyOfflineChapterManifest();
  }
  const rawChapters =
    obj.chapters && typeof obj.chapters === 'object' && !Array.isArray(obj.chapters)
      ? (obj.chapters as Record<string, unknown>)
      : {};
  const chapters: Record<number, OfflineChapterEntry> = {};
  for (const [key, candidate] of Object.entries(rawChapters)) {
    const clean = sanitizeChapterEntry(candidate, packVersion, key);
    if (clean) chapters[clean.chapter] = clean;
  }
  if (Object.keys(chapters).length === 0) {
    return createEmptyOfflineChapterManifest();
  }
  const updatedAtMs =
    typeof obj.updatedAtMs === 'number' && Number.isFinite(obj.updatedAtMs) && obj.updatedAtMs > 0
      ? Math.trunc(obj.updatedAtMs)
      : null;
  return {
    schemaVersion: 1,
    packVersion,
    chapters,
    updatedAtMs,
  };
}

function hasMeaningfulManifestChange(
  prev: OfflineChapterManifest,
  next: OfflineChapterManifest
): boolean {
  if ((prev.packVersion ?? null) !== (next.packVersion ?? null)) {
    return true;
  }
  const prevKeys = Object.keys(prev.chapters);
  const nextKeys = Object.keys(next.chapters);
  if (prevKeys.length !== nextKeys.length) {
    return true;
  }
  for (const key of prevKeys) {
    const ch = Number(key);
    const a = prev.chapters[ch];
    const b = next.chapters[ch];
    if (!a || !b) return true;
    if (
      a.chapter !== b.chapter ||
      a.itemCount !== b.itemCount ||
      a.liveCount !== b.liveCount ||
      a.swCacheVerified !== b.swCacheVerified ||
      a.packVersion !== b.packVersion ||
      a.cachedAtMs !== b.cachedAtMs
    ) {
      return true;
    }
  }
  return false;
}

function dispatchOfflineChaptersChanged(manifest: OfflineChapterManifest): void {
  if (typeof window === 'undefined' || typeof window.dispatchEvent !== 'function') {
    return;
  }
  try {
    const event =
      typeof CustomEvent === 'function'
        ? new CustomEvent<OfflineChapterManifest>(OFFLINE_CHAPTERS_CHANGED, {
            detail: manifest,
          })
        : typeof Event === 'function'
          ? new Event(OFFLINE_CHAPTERS_CHANGED)
          : ({ type: OFFLINE_CHAPTERS_CHANGED } as unknown as Event);
    window.dispatchEvent(event);
  } catch {
    // Ignore restricted/partial window environments
  }
}

/** Loads persisted offline-chapter readiness state, treating legacy or forged entries as unverified. */
export function loadOfflineChapterManifest(
  storage?: StorageLike | null
): OfflineChapterManifest {
  const store = getBrowserStorage(storage);
  if (!store) return createEmptyOfflineChapterManifest();
  try {
    const raw = store.getItem(OFFLINE_CHAPTERS_STORAGE_KEY);
    if (!raw) return createEmptyOfflineChapterManifest();
    return sanitizeManifestObject(JSON.parse(raw) as unknown);
  } catch {
    return createEmptyOfflineChapterManifest();
  }
}

/** Saves sanitized offline chapter metadata to browser storage. */
export function saveOfflineChapterManifest(
  manifest: OfflineChapterManifest,
  storage?: StorageLike | null
): OfflineChapterManifest {
  const normalized = sanitizeManifestObject(manifest);
  const store = getBrowserStorage(storage);
  if (!store) throw new Error('Browser storage is unavailable for offline downloads.');
  try {
    store.setItem(OFFLINE_CHAPTERS_STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    throw new Error('Could not save offline download details. Free some device storage and retry.');
  }
  return normalized;
}

function commitManifestUpdate(
  prev: OfflineChapterManifest,
  next: OfflineChapterManifest,
  storage: StorageLike | null,
  hadRawStorageEntry = false
): { saved: OfflineChapterManifest; changed: boolean } {
  const saved = sanitizeManifestObject(next);
  const changed = hasMeaningfulManifestChange(prev, saved);
  const needsLegacyCleanup =
    hadRawStorageEntry &&
    Object.keys(saved.chapters).length === 0 &&
    safeGetRawItem(storage, OFFLINE_CHAPTERS_STORAGE_KEY) !== JSON.stringify(saved);
  if (changed || needsLegacyCleanup) {
    saveOfflineChapterManifest(saved, storage);
  }
  if (changed) {
    dispatchOfflineChaptersChanged(saved);
  }
  return { saved, changed };
}

async function defaultOpenOfflinePackStore(): Promise<OfflinePackStore> {
  const mod = await import('./offlinePack');
  return mod.openOfflinePackStore();
}

async function defaultClearOfflinePackStore(): Promise<void> {
  const mod = await import('./offlinePack');
  return mod.clearOfflinePackStore();
}

async function defaultWarmSharedReader(): Promise<void> {
  if (!sharedReaderWarmPromise) {
    const promise = Promise.all([
      import('../components/AlgebraicWhiteboard'),
      import('../components/Chapter12CommandCenter'),
      import('../engine/proofGraph'),
    ])
      .then(() => undefined)
      .catch((err) => {
        if (sharedReaderWarmPromise === promise) {
          sharedReaderWarmPromise = null;
        }
        throw err;
      });
    sharedReaderWarmPromise = promise;
  }
  return sharedReaderWarmPromise;
}

function assertValidPackStore(store: OfflinePackStore): string {
  const version = normalizeVersionString(store?.version);
  if (
    !store ||
    !version ||
    typeof store.ensureChapter !== 'function' ||
    typeof store.verifyChapter !== 'function'
  ) {
    throw new Error('Offline pack store is invalid or incomplete');
  }
  return version;
}

function assertUsableBundleMeta(
  chapter: number,
  bundleMeta: { chapter: number; itemCount: number; liveCount: number }
): void {
  if (
    !bundleMeta ||
    bundleMeta.chapter !== chapter ||
    !Number.isInteger(bundleMeta.itemCount) ||
    bundleMeta.itemCount <= 0 ||
    !Number.isInteger(bundleMeta.liveCount) ||
    bundleMeta.liveCount < 0
  ) {
    throw new Error(`Chapter ${chapter} bundle is unusable for offline study`);
  }
}

/**
 * A successful worker handshake lets us remove stale versions and evicted files.
 * A failed handshake hides all readiness claims until verification is possible again.
 */
export async function reconcileOfflineChapterManifest(
  deps: Pick<OfflineChapterLoaderDeps, 'openOfflinePackStore' | 'storage' | 'nowMs'> = {}
): Promise<OfflineReconcileResult> {
  const store = getBrowserStorage(deps.storage);
  const coord = getCoordinator(store);

  const run = (async (): Promise<OfflineReconcileResult> => {
    while (coord.activeClear) {
      await coord.activeClear.catch(() => undefined);
    }

    const startEpoch = coord.epoch;
    const openPackStore = deps.openOfflinePackStore ?? defaultOpenOfflinePackStore;

    let packStore: OfflinePackStore;
    let currentVersion: string;
    try {
      packStore = await openPackStore();
      currentVersion = assertValidPackStore(packStore);
    } catch (err) {
      // A temporary controller change or failed handshake proves nothing
      // about cached bytes. Hide readiness until the next successful check.
      return {
        manifest: createEmptyOfflineChapterManifest(),
        supported: false,
        version: null,
        removedChapters: [],
        changed: false,
        error: err instanceof Error ? err.message : String(err),
      };
    }

    // Another tab can add a chapter while we are checking the first one. Re-read
    // changed metadata before pruning it, and never publish an unverified flag.
    let latest = loadOfflineChapterManifest(store);
    let observed = safeGetRawItem(store, OFFLINE_CHAPTERS_STORAGE_KEY);
    const verifiedChapters = new Set<number>();
    for (let attempt = 0; ; attempt++) {
      verifiedChapters.clear();
      await Promise.all(Object.values(latest.chapters).map(async (entry) => {
        if (entry.packVersion !== currentVersion) return;
        try {
          if (await packStore.verifyChapter(entry.chapter)) verifiedChapters.add(entry.chapter);
        } catch {
          // An unreadable file invalidates its chapter, not the other downloads.
        }
      }));
      if (coord.epoch !== startEpoch) {
        return {
          manifest: createEmptyOfflineChapterManifest(), supported: true,
          version: currentVersion, removedChapters: [], changed: false,
        };
      }
      if (packStore.isCurrent?.() === false) throw new Error('The app updated. Re-check the cache.');
      const now = safeGetRawItem(store, OFFLINE_CHAPTERS_STORAGE_KEY);
      if (now === observed) break;
      if (attempt >= 2) throw new Error('Downloads changed in another tab. Re-check the cache.');
      observed = now;
      latest = loadOfflineChapterManifest(store);
    }

    const keptChapters: Record<number, OfflineChapterEntry> = {};
    const removedChapters: number[] = [];
    for (const entry of Object.values(latest.chapters)) {
      if (verifiedChapters.has(entry.chapter)) keptChapters[entry.chapter] = entry;
      else removedChapters.push(entry.chapter);
    }
    removedChapters.sort((a, b) => a - b);

    const remainingCount = Object.keys(keptChapters).length;
    const nextManifest: OfflineChapterManifest =
      remainingCount === 0
        ? createEmptyOfflineChapterManifest()
        : removedChapters.length === 0 && latest.packVersion === currentVersion
          ? latest
          : {
              schemaVersion: 1,
              packVersion: currentVersion,
              chapters: keptChapters,
              updatedAtMs: resolveNowMs(deps.nowMs),
            };

    const { saved, changed } = commitManifestUpdate(latest, nextManifest, store, observed !== null);
    return {
      manifest: saved,
      supported: true,
      version: currentVersion,
      removedChapters,
      changed,
    };
  })();

  coord.inFlightReconciles.add(run);
  try {
    return await run;
  } finally {
    coord.inFlightReconciles.delete(run);
  }
}

/** Downloads, warms, verifies, and persists readiness metadata for a single chapter pack. */
export async function downloadChapterOffline(
  chapter: number,
  deps: OfflineChapterLoaderDeps = {}
): Promise<OfflineChapterManifest> {
  if (!Number.isInteger(chapter) || chapter < 1 || chapter > TOTAL_BOOK_CHAPTERS) {
    throw new Error(`Invalid chapter number ${chapter}`);
  }

  const store = getBrowserStorage(deps.storage);
  const coord = getCoordinator(store);
  const useCoalescing =
    deps.loadChapterBundle === undefined &&
    deps.warmSharedReader === undefined &&
    deps.openOfflinePackStore === undefined &&
    deps.clearOfflinePackStore === undefined &&
    deps.nowMs === undefined;

  if (useCoalescing && !coord.activeClear) {
    const existingFlight = coord.inFlightDefaultDownloads.get(chapter);
    if (existingFlight) return existingFlight;
  }

  const run = (async (): Promise<OfflineChapterManifest> => {
    while (coord.activeClear) {
      await coord.activeClear.catch(() => undefined);
    }

    const myEpoch = coord.epoch;
    const mySeq = (coord.chapterSeq.get(chapter) ?? 0) + 1;
    coord.chapterSeq.set(chapter, mySeq);

    const isStale = () =>
      coord.epoch !== myEpoch || coord.chapterSeq.get(chapter) !== mySeq;

    const assertCurrent = () => {
      if (coord.epoch !== myEpoch) {
        throw new Error('Offline download cancelled by cache clear');
      }
      if (coord.chapterSeq.get(chapter) !== mySeq) {
        throw new Error(`Offline download for chapter ${chapter} superseded`);
      }
    };

    const openPackStore = deps.openOfflinePackStore ?? defaultOpenOfflinePackStore;
    const loadBundle = deps.loadChapterBundle ?? loadChapterBundleModules;
    const warmReader = deps.warmSharedReader ?? defaultWarmSharedReader;

    try {
      const packStore = await openPackStore();
      const packVersion = assertValidPackStore(packStore);
      assertCurrent();

      await packStore.ensureChapter(chapter);
      assertCurrent();

      const [bundleMeta] = await Promise.all([loadBundle(chapter), warmReader()]);
      assertCurrent();
      assertUsableBundleMeta(chapter, bundleMeta);

      const verified = await packStore.verifyChapter(chapter);
      if (verified !== true) {
        throw new Error(`Chapter ${chapter} offline asset verification failed`);
      }
      assertCurrent();
      await packStore.publishLaunchPage?.();
      assertCurrent();

      const nowMs = resolveNowMs(deps.nowMs);
      const prev = loadOfflineChapterManifest(store);
      const nextChapters: Record<number, OfflineChapterEntry> = {};
      for (const existing of Object.values(prev.chapters)) {
        if (existing.packVersion === packVersion) {
          nextChapters[existing.chapter] = existing;
        }
      }
      nextChapters[chapter] = {
        chapter,
        cachedAtMs: nowMs,
        itemCount: bundleMeta.itemCount,
        liveCount: bundleMeta.liveCount,
        swCacheVerified: true,
        packVersion,
      };
      const nextManifest: OfflineChapterManifest = {
        schemaVersion: 1,
        packVersion,
        chapters: nextChapters,
        updatedAtMs: nowMs,
      };
      const { saved } = commitManifestUpdate(prev, nextManifest, store);
      return saved;
    } catch (err) {
      if (!isStale()) {
        const hadRawItem = safeGetRawItem(store, OFFLINE_CHAPTERS_STORAGE_KEY) !== null;
        const prev = loadOfflineChapterManifest(store);
        if (prev.chapters[chapter]) {
          const remainingChapters = { ...prev.chapters };
          delete remainingChapters[chapter];
          const remainingCount = Object.keys(remainingChapters).length;
          const nextManifest: OfflineChapterManifest =
            remainingCount > 0
              ? {
                  schemaVersion: 1,
                  packVersion: prev.packVersion,
                  chapters: remainingChapters,
                  updatedAtMs: resolveNowMs(deps.nowMs),
                }
              : createEmptyOfflineChapterManifest();
          commitManifestUpdate(prev, nextManifest, store, hadRawItem);
        } else if (hadRawItem && Object.keys(prev.chapters).length === 0) {
          commitManifestUpdate(prev, createEmptyOfflineChapterManifest(), store, true);
        }
      }
      throw err;
    }
  })();

  coord.inFlightDownloads.add(run);
  if (useCoalescing) {
    coord.inFlightDefaultDownloads.set(chapter, run);
  }
  try {
    return await run;
  } finally {
    coord.inFlightDownloads.delete(run);
    if (coord.inFlightDefaultDownloads.get(chapter) === run) {
      coord.inFlightDefaultDownloads.delete(chapter);
    }
  }
}

/** Downloads multiple chapters sequentially, retaining partial successes and clearing failed entries. */
export async function downloadChaptersOffline(
  chapters: readonly number[] = OFFLINE_CHAPTER_NUMBERS,
  options: OfflineChapterLoaderDeps & {
    onProgress?: (progress: OfflineDownloadBatchProgress) => void;
    isCancelled?: () => boolean;
  } = {}
): Promise<{
  manifest: OfflineChapterManifest;
  completedChapters: number;
  failedChapters: number[];
}> {
  const uniqueChapters = Array.from(
    new Set(
      chapters.filter(
        (ch) => Number.isInteger(ch) && ch >= 1 && ch <= TOTAL_BOOK_CHAPTERS
      )
    )
  ).sort((a, b) => a - b);

  let completed = 0;
  const failed: number[] = [];

  const coord = getCoordinator(getBrowserStorage(options.storage));
  const batchEpoch = coord.epoch;
  const cancelled = () => options.isCancelled?.() || coord.epoch !== batchEpoch;
  // One handshake per batch. A missing worker is a global error, not twelve
  // independent chapter failures with twelve timeouts.
  let pack: OfflinePackStore | undefined;
  for (const ch of uniqueChapters) {
    if (cancelled()) break;
    options.onProgress?.({
      completedChapters: completed,
      totalChapters: uniqueChapters.length,
      currentChapter: ch,
      failedChapters: [...failed],
    });
    if (cancelled()) break;
    if (!pack) {
      pack = await (options.openOfflinePackStore ?? defaultOpenOfflinePackStore)();
      assertValidPackStore(pack);
    }
    if (cancelled()) break;
    const batchPack = pack;
    if (batchPack.isCurrent?.() === false) throw new Error('The app updated. Reload and retry.');
    try {
      await downloadChapterOffline(ch, { ...options, openOfflinePackStore: async () => batchPack });
      completed += 1;
    } catch {
      failed.push(ch);
    }
  }

  options.onProgress?.({
    completedChapters: completed,
    totalChapters: uniqueChapters.length,
    currentChapter: null,
    failedChapters: [...failed],
  });

  return {
    manifest: loadOfflineChapterManifest(options.storage),
    completedChapters: completed,
    failedChapters: failed,
  };
}

/**
 * Coordinates with active downloads/reconciles, awaits explicit pack cache cleanup, and clears
 * persisted chapter readiness metadata without touching unrelated browser caches.
 */
export async function clearOfflineChapterDownloads(
  deps: Pick<OfflineChapterLoaderDeps, 'clearOfflinePackStore' | 'storage'> = {}
): Promise<OfflineChapterManifest> {
  const store = getBrowserStorage(deps.storage);
  const coord = getCoordinator(store);

  while (coord.activeClear) {
    await coord.activeClear.catch(() => undefined);
  }

  const clearRun = (async (): Promise<OfflineChapterManifest> => {
    coord.epoch += 1;

    const pendingOps = [
      ...coord.inFlightDownloads,
      ...coord.inFlightReconciles,
    ];
    if (pendingOps.length > 0) {
      await Promise.allSettled(pendingOps);
    }

    const clearPackStore = deps.clearOfflinePackStore ?? defaultClearOfflinePackStore;
    await clearPackStore();

    const prev = loadOfflineChapterManifest(store);
    store?.removeItem(OFFLINE_CHAPTERS_STORAGE_KEY);
    const empty = createEmptyOfflineChapterManifest();
    if (hasMeaningfulManifestChange(prev, empty)) {
      dispatchOfflineChaptersChanged(empty);
    }
    return empty;
  })();

  coord.activeClear = clearRun;
  try {
    return await clearRun;
  } finally {
    if (coord.activeClear === clearRun) {
      coord.activeClear = null;
    }
  }
}
