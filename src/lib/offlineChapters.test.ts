import assert from 'node:assert/strict';
import test from 'node:test';
import { getOfflineIndicatorState } from '../components/OfflineIndicator';
import {
  loadChapterBundleModules,
  loadProof,
  loadWithRejectedEviction,
  preloadInitialProof,
} from '../data/loadProof';
import { DEFAULT_INITIAL_ITEM } from '../data/catalogIndex';
import type { StorageLike } from './localStudyStore';
import {
  clearOfflineChapterDownloads,
  createEmptyOfflineChapterManifest,
  downloadChapterOffline,
  downloadChaptersOffline,
  loadOfflineChapterManifest,
  OFFLINE_CHAPTERS_CHANGED,
  OFFLINE_CHAPTERS_STORAGE_KEY,
  reconcileOfflineChapterManifest,
  saveOfflineChapterManifest,
  type OfflineChapterManifest,
  type OfflinePackStore,
} from './offlineChapters';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => (map.has(key) ? map.get(key)! : null),
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    },
  };
}

function createDeferred<T>() {
  let resolve!: (value: T | PromiseLike<T>) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

function installMockWindow(t: test.TestContext, extras: Record<string, unknown> = {}) {
  const target = new EventTarget();
  const prevWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');
  const mockWindow = Object.assign(target, {
    addEventListener: target.addEventListener.bind(target),
    removeEventListener: target.removeEventListener.bind(target),
    dispatchEvent: target.dispatchEvent.bind(target),
    ...extras,
  });
  Object.defineProperty(globalThis, 'window', {
    value: mockWindow,
    configurable: true,
  });
  t.after(() => {
    if (prevWindow) Object.defineProperty(globalThis, 'window', prevWindow);
    else Reflect.deleteProperty(globalThis, 'window');
  });
  return mockWindow;
}

function createMemoryPackBackend(initialVersion = 'build-v1') {
  let version = initialVersion;
  const cachedAssets = new Map<number, boolean>();
  const store: OfflinePackStore = {
    get version() {
      return version;
    },
    async ensureChapter(chapter: number) {
      cachedAssets.set(chapter, true);
    },
    async verifyChapter(chapter: number) {
      return cachedAssets.get(chapter) === true;
    },
  };
  return {
    store,
    cachedAssets,
    setVersion: (next: string) => {
      version = next;
    },
    openOfflinePackStore: async () => store,
    clearOfflinePackStore: async () => {
      cachedAssets.clear();
    },
  };
}

test('loadOfflineChapterManifest treats legacy v1 entries and forged metadata as unverified', () => {
  const storage = createMemoryStorage();
  storage.setItem(OFFLINE_CHAPTERS_STORAGE_KEY, '{not-valid-json');
  assert.deepEqual(loadOfflineChapterManifest(storage), createEmptyOfflineChapterManifest());

  // Legacy v1 metadata without packVersion must be treated as unverified
  storage.setItem(
    OFFLINE_CHAPTERS_STORAGE_KEY,
    JSON.stringify({
      schemaVersion: 1,
      updatedAtMs: 1_760_000_000_000,
      chapters: {
        1: {
          chapter: 1,
          cachedAtMs: 1_760_000_000_000,
          itemCount: 51,
          liveCount: 8,
          swCacheVerified: true,
        },
      },
    })
  );
  assert.deepEqual(loadOfflineChapterManifest(storage).chapters, {});

  // Forged entries (bad schema, mismatched key, swCacheVerified !== true, itemCount: 0, wrong version)
  storage.setItem(
    OFFLINE_CHAPTERS_STORAGE_KEY,
    JSON.stringify({
      schemaVersion: 1,
      packVersion: 'build-v1',
      updatedAtMs: 1_760_000_000_000,
      chapters: {
        '99': {
          chapter: 99,
          cachedAtMs: 100,
          itemCount: 5,
          liveCount: 1,
          swCacheVerified: true,
          packVersion: 'build-v1',
        },
        '2': {
          chapter: 3,
          cachedAtMs: 100,
          itemCount: 10,
          liveCount: 1,
          swCacheVerified: true,
          packVersion: 'build-v1',
        },
        '4': {
          chapter: 4,
          cachedAtMs: 100,
          itemCount: 10,
          liveCount: 1,
          swCacheVerified: 'true',
          packVersion: 'build-v1',
        },
        '5': {
          chapter: 5,
          cachedAtMs: 100,
          itemCount: 0,
          liveCount: 0,
          swCacheVerified: true,
          packVersion: 'build-v1',
        },
        '6': {
          chapter: 6,
          cachedAtMs: 100,
          itemCount: 12,
          liveCount: 2,
          swCacheVerified: true,
          packVersion: 'build-old',
        },
        '1': {
          chapter: 1,
          cachedAtMs: 1_760_000_000_000,
          itemCount: 51,
          liveCount: 8,
          swCacheVerified: true,
          packVersion: 'build-v1',
        },
      },
    })
  );
  const loaded = loadOfflineChapterManifest(storage);
  assert.deepEqual(Object.keys(loaded.chapters), ['1']);
  assert.equal(loaded.packVersion, 'build-v1');
  assert.equal(loaded.chapters[1].swCacheVerified, true);
  assert.equal(loaded.chapters[1].packVersion, 'build-v1');
});

test('downloadChapterOffline verifies pack assets, bundle usability, and reader warmup without swallowing failures', async () => {
  const storage = createMemoryStorage();
  const backend = createMemoryPackBackend('build-v1');
  let warmed = 0;

  const manifest = await downloadChapterOffline(4, {
    storage,
    nowMs: 1_760_100_000_000,
    openOfflinePackStore: backend.openOfflinePackStore,
    loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 49, liveCount: 4 }),
    warmSharedReader: async () => {
      warmed += 1;
    },
  });

  assert.equal(warmed, 1);
  assert.equal(manifest.packVersion, 'build-v1');
  assert.equal(manifest.chapters[4].itemCount, 49);
  assert.equal(manifest.chapters[4].liveCount, 4);
  assert.equal(manifest.chapters[4].swCacheVerified, true);
  assert.equal(manifest.chapters[4].packVersion, 'build-v1');

  // Seed Chapter 5 as well, then fail Chapter 4 re-download on reader warmup: no swallowing, no stale ch 4 flag
  await downloadChapterOffline(5, {
    storage,
    nowMs: 1_760_100_001_000,
    openOfflinePackStore: backend.openOfflinePackStore,
    loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 40, liveCount: 5 }),
    warmSharedReader: async () => {},
  });

  await assert.rejects(
    downloadChapterOffline(4, {
      storage,
      nowMs: 1_760_100_002_000,
      openOfflinePackStore: backend.openOfflinePackStore,
      loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 49, liveCount: 4 }),
      warmSharedReader: async () => {
        throw new Error('Reader chunk failed');
      },
    }),
    /Reader chunk failed/
  );
  const afterReaderFail = loadOfflineChapterManifest(storage);
  assert.equal(afterReaderFail.chapters[4], undefined);
  assert.ok(afterReaderFail.chapters[5]?.swCacheVerified);

  // Unusable bundle rejects and never persists ready metadata
  await assert.rejects(
    downloadChapterOffline(6, {
      storage,
      openOfflinePackStore: backend.openOfflinePackStore,
      loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 0, liveCount: 0 }),
      warmSharedReader: async () => {},
    }),
    /unusable/i
  );
  assert.equal(loadOfflineChapterManifest(storage).chapters[6], undefined);

  // Explicit asset miss after ensureChapter rejects and clears stale entry
  await assert.rejects(
    downloadChapterOffline(5, {
      storage,
      openOfflinePackStore: async () => ({
        version: 'build-v1',
        ensureChapter: async () => {},
        verifyChapter: async () => false,
      }),
      loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 40, liveCount: 5 }),
      warmSharedReader: async () => {},
    }),
    /verification failed/i
  );
  assert.equal(loadOfflineChapterManifest(storage).chapters[5], undefined);

  // Unavailable SW / manifest rejects cleanly without storing ready state
  await assert.rejects(
    downloadChapterOffline(1, {
      storage,
      openOfflinePackStore: async () => {
        throw new Error('Service Worker unavailable');
      },
      loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 51, liveCount: 8 }),
      warmSharedReader: async () => {},
    }),
    /Service Worker unavailable/
  );
  assert.deepEqual(loadOfflineChapterManifest(storage).chapters, {});
});

test('downloadChapterOffline supports re-download and recovery when modules are already in memory', async () => {
  const storage = createMemoryStorage();
  const cachedAssets = new Map<number, boolean>();
  let networkOnline = true;
  let ensureCalls = 0;
  let verifyCalls = 0;

  // Simulate modules already cached in memory across calls
  const memoizedBundle = { chapter: 1, itemCount: 51, liveCount: 8 };
  const resolvedWarm = Promise.resolve();
  const deps = {
    storage,
    loadChapterBundle: async () => memoizedBundle,
    warmSharedReader: () => resolvedWarm,
    openOfflinePackStore: async (): Promise<OfflinePackStore> => ({
      version: 'build-v1',
      ensureChapter: async (ch) => {
        ensureCalls += 1;
        if (!networkOnline) throw new Error('Network offline');
        cachedAssets.set(ch, true);
      },
      verifyChapter: async (ch) => {
        verifyCalls += 1;
        return cachedAssets.get(ch) === true;
      },
    }),
  };

  const first = await downloadChapterOffline(1, { ...deps, nowMs: 1_760_150_000_000 });
  assert.equal(first.chapters[1].swCacheVerified, true);
  assert.equal(ensureCalls, 1);
  assert.equal(verifyCalls, 1);

  // External cache eviction while modules remain in memory and network is offline -> fails and clears ready flag
  cachedAssets.delete(1);
  networkOnline = false;
  await assert.rejects(downloadChapterOffline(1, { ...deps, nowMs: 1_760_150_001_000 }), /Network offline/);
  assert.equal(loadOfflineChapterManifest(storage).chapters[1], undefined);

  // Network returns -> re-download runs ensureChapter & verifyChapter again even with modules in memory
  networkOnline = true;
  const recovered = await downloadChapterOffline(1, { ...deps, nowMs: 1_760_150_002_000 });
  assert.equal(recovered.chapters[1].swCacheVerified, true);
  assert.equal(recovered.chapters[1].cachedAtMs, 1_760_150_002_000);
  assert.equal(ensureCalls, 3);
  assert.equal(verifyCalls, 2);
});

test('downloadChaptersOffline tracks progress, keeps partial successes, and removes stale flags on failed chapters', async () => {
  const storage = createMemoryStorage();
  const backend = createMemoryPackBackend('build-v1');
  const seenProgress: Array<number | null> = [];

  // Pre-seed Chapter 2 so we verify failure clears stale ready flag from returned manifest too
  await downloadChapterOffline(2, {
    storage,
    nowMs: 1_760_190_000_000,
    openOfflinePackStore: backend.openOfflinePackStore,
    loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 44, liveCount: 6 }),
    warmSharedReader: async () => {},
  });

  const result = await downloadChaptersOffline([1, 2, 2, 3], {
    storage,
    nowMs: 1_760_200_000_000,
    openOfflinePackStore: async () => ({
      version: 'build-v1',
      ensureChapter: async (ch) => {
        if (ch === 2) throw new Error('Network offline');
        backend.cachedAssets.set(ch, true);
      },
      verifyChapter: async (ch) => backend.cachedAssets.get(ch) === true,
    }),
    loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 50, liveCount: 5 }),
    warmSharedReader: async () => {},
    onProgress: (p) => seenProgress.push(p.currentChapter),
  });

  assert.equal(result.completedChapters, 2);
  assert.deepEqual(result.failedChapters, [2]);
  assert.deepEqual(seenProgress, [1, 2, 3, null]);
  assert.ok(result.manifest.chapters[1]?.swCacheVerified);
  assert.equal(result.manifest.chapters[2], undefined);
  assert.ok(result.manifest.chapters[3]?.swCacheVerified);

  // Supports cancellation mid-batch
  let cancelAfterFirst = false;
  const cancelled = await downloadChaptersOffline([4, 5, 6], {
    storage,
    nowMs: 1_760_200_010_000,
    openOfflinePackStore: backend.openOfflinePackStore,
    loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 30, liveCount: 3 }),
    warmSharedReader: async () => {},
    isCancelled: () => cancelAfterFirst,
    onProgress: (p) => {
      if (p.completedChapters >= 1) cancelAfterFirst = true;
    },
  });
  assert.equal(cancelled.completedChapters, 1);
  assert.ok(cancelled.manifest.chapters[4]);
  assert.equal(cancelled.manifest.chapters[5], undefined);
});

test('reconcileOfflineChapterManifest handles partial eviction, version changes, forged entries, and unavailable SW', async () => {
  const storage = createMemoryStorage();
  const backend = createMemoryPackBackend('build-v1');

  for (const ch of [1, 2, 3]) {
    await downloadChapterOffline(ch, {
      storage,
      nowMs: 1_760_300_000_000,
      openOfflinePackStore: backend.openOfflinePackStore,
      loadChapterBundle: async (c) => ({ chapter: c, itemCount: 35, liveCount: 4 }),
      warmSharedReader: async () => {},
    });
  }

  // Evict Chapter 1 explicitly, and simulate Chapter 3 verify throwing, while Chapter 2 remains verified
  backend.cachedAssets.delete(1);
  const partialReconcile = await reconcileOfflineChapterManifest({
    storage,
    nowMs: 1_760_300_001_000,
    openOfflinePackStore: async () => ({
      version: 'build-v1',
      ensureChapter: backend.store.ensureChapter,
      verifyChapter: async (ch) => {
        if (ch === 3) throw new Error('Corrupt cache entry');
        return backend.cachedAssets.get(ch) === true;
      },
    }),
  });
  assert.equal(partialReconcile.supported, true);
  assert.equal(partialReconcile.changed, true);
  assert.deepEqual(partialReconcile.removedChapters, [1, 3]);
  assert.deepEqual(Object.keys(partialReconcile.manifest.chapters), ['2']);
  assert.equal(partialReconcile.manifest.chapters[2].swCacheVerified, true);

  // Build version upgrade evicts old-version packs
  backend.setVersion('build-v2');
  const versionReconcile = await reconcileOfflineChapterManifest({
    storage,
    nowMs: 1_760_300_002_000,
    openOfflinePackStore: backend.openOfflinePackStore,
  });
  assert.equal(versionReconcile.version, 'build-v2');
  assert.deepEqual(versionReconcile.removedChapters, [2]);
  assert.deepEqual(versionReconcile.manifest.chapters, {});

  // Forged metadata claiming current build-v2 without cached assets is purged on reconcile
  saveOfflineChapterManifest(
    {
      schemaVersion: 1,
      packVersion: 'build-v2',
      updatedAtMs: 1_760_300_003_000,
      chapters: {
        8: {
          chapter: 8,
          cachedAtMs: 1_760_300_003_000,
          itemCount: 30,
          liveCount: 5,
          swCacheVerified: true,
          packVersion: 'build-v2',
        },
      },
    },
    storage
  );
  const forgedReconcile = await reconcileOfflineChapterManifest({
    storage,
    openOfflinePackStore: backend.openOfflinePackStore,
  });
  assert.deepEqual(forgedReconcile.removedChapters, [8]);
  assert.deepEqual(forgedReconcile.manifest.chapters, {});

  // A failed handshake hides all claims, but retains metadata for a later verification.
  await downloadChapterOffline(7, {
    storage,
    nowMs: 1_760_300_004_000,
    openOfflinePackStore: backend.openOfflinePackStore,
    loadChapterBundle: async (c) => ({ chapter: c, itemCount: 28, liveCount: 4 }),
    warmSharedReader: async () => {},
  });
  const unavailableReconcile = await reconcileOfflineChapterManifest({
    storage,
    openOfflinePackStore: async () => {
      throw new Error('Build manifest corrupt');
    },
  });
  assert.equal(unavailableReconcile.supported, false);
  assert.equal(unavailableReconcile.changed, false);
  assert.deepEqual(unavailableReconcile.removedChapters, []);
  assert.deepEqual(unavailableReconcile.manifest.chapters, {});
  assert.match(unavailableReconcile.error ?? '', /Build manifest corrupt/);
  const recovered = await reconcileOfflineChapterManifest({
    storage, openOfflinePackStore: backend.openOfflinePackStore,
  });
  assert.deepEqual(Object.keys(recovered.manifest.chapters), ['7']);
});

test('metadata quota and cache deletion failures cannot produce a success notice', async () => {
  const backend = createMemoryPackBackend();
  const storage = createMemoryStorage();
  const deps = {
    storage,
    openOfflinePackStore: backend.openOfflinePackStore,
    loadChapterBundle: async (chapter: number) => ({ chapter, itemCount: 20, liveCount: 3 }),
    warmSharedReader: async () => {},
  };
  await assert.rejects(downloadChapterOffline(1, {
    ...deps,
    storage: { ...storage, setItem: () => { throw new Error('quota exceeded'); } },
  }), /device storage/);
  assert.deepEqual(loadOfflineChapterManifest(storage).chapters, {});
  await assert.rejects(downloadChapterOffline(1, { ...deps, storage: null }), /storage is unavailable/);
  await downloadChapterOffline(1, deps);
  await assert.rejects(clearOfflineChapterDownloads({
    storage, clearOfflinePackStore: async () => { throw new Error('cache locked'); },
  }), /cache locked/);
  assert.ok(loadOfflineChapterManifest(storage).chapters[1]);
  await clearOfflineChapterDownloads({ storage, clearOfflinePackStore: backend.clearOfflinePackStore });
  assert.deepEqual(loadOfflineChapterManifest(storage).chapters, {});
});

test('an unavailable worker stops the entire batch after one handshake', async () => {
  let attempts = 0;
  await assert.rejects(downloadChaptersOffline([1, 2, 3], {
    storage: createMemoryStorage(),
    openOfflinePackStore: async () => {
      attempts++;
      throw new Error('Offline support is updating');
    },
  }), /support is updating/);
  assert.equal(attempts, 1);
});

test('a cross-tab write during verification is checked before pruning or showing its new entry', async () => {
  const storage = createMemoryStorage();
  const backend = createMemoryPackBackend();
  const manifest = await downloadChapterOffline(1, {
    storage, openOfflinePackStore: backend.openOfflinePackStore,
    loadChapterBundle: async (chapter) => ({ chapter, itemCount: 40, liveCount: 4 }),
    warmSharedReader: async () => {},
  });
  const verified = new Set<number>();
  const check = await reconcileOfflineChapterManifest({
    storage,
    openOfflinePackStore: async () => ({
      ...backend.store,
      async verifyChapter(ch) {
        if (!verified.size) {
          saveOfflineChapterManifest({ ...manifest, chapters: {
            ...manifest.chapters,
            2: { ...manifest.chapters[1], chapter: 2 },
            3: { ...manifest.chapters[1], chapter: 3 },
          } }, storage);
        }
        verified.add(ch);
        return ch !== 3;
      },
    }),
  });
  assert.deepEqual([...verified], [1, 2, 3]);
  assert.deepEqual(check.removedChapters, [3]);
  assert.deepEqual(Object.keys(check.manifest.chapters), ['1', '2']);
});

test('clearOfflineChapterDownloads awaits pack cleanup, clears metadata, and leaves unrelated caches untouched', async (t) => {
  const storage = createMemoryStorage();
  const backend = createMemoryPackBackend('build-v1');
  const deletedCaches: string[] = [];
  const unrelatedCaches = new Map<string, string[]>([
    ['unrelated-user-cache', ['/custom/asset.png']],
    ['google-fonts-cache', ['https://fonts.googleapis.com/css2']],
  ]);

  installMockWindow(t, {
    caches: {
      keys: async () => [...unrelatedCaches.keys()],
      delete: async (name: string) => {
        deletedCaches.push(name);
        return unrelatedCaches.delete(name);
      },
      open: async () => ({
        keys: async () => [{ url: 'https://example.test/unrelated' }],
      }),
    },
  });

  await downloadChapterOffline(1, {
    storage,
    nowMs: 1_760_400_000_000,
    openOfflinePackStore: backend.openOfflinePackStore,
    loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 51, liveCount: 8 }),
    warmSharedReader: async () => {},
  });

  // Unrelated cache entries must never trick reconcile into thinking missing pack assets are present
  backend.cachedAssets.delete(1);
  const reconciled = await reconcileOfflineChapterManifest({
    storage,
    openOfflinePackStore: backend.openOfflinePackStore,
  });
  assert.deepEqual(reconciled.manifest.chapters, {});

  await downloadChapterOffline(2, {
    storage,
    nowMs: 1_760_400_001_000,
    openOfflinePackStore: backend.openOfflinePackStore,
    loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 44, liveCount: 6 }),
    warmSharedReader: async () => {},
  });

  let clearFinished = false;
  const clearDeferred = createDeferred<void>();
  const clearPromise = clearOfflineChapterDownloads({
    storage,
    clearOfflinePackStore: async () => {
      await clearDeferred.promise;
      await backend.clearOfflinePackStore();
      clearFinished = true;
    },
  });

  await Promise.resolve();
  assert.equal(clearFinished, false);
  clearDeferred.resolve();
  const clearedManifest = await clearPromise;

  assert.equal(clearFinished, true);
  assert.deepEqual(clearedManifest, createEmptyOfflineChapterManifest());
  assert.equal(storage.getItem(OFFLINE_CHAPTERS_STORAGE_KEY), null);
  assert.equal(backend.cachedAssets.size, 0);
  assert.deepEqual(deletedCaches, []);
  assert.equal(unrelatedCaches.has('unrelated-user-cache'), true);
  assert.equal(unrelatedCaches.has('google-fonts-cache'), true);
});

test('OFFLINE_CHAPTERS_CHANGED emits only on meaningful manifest changes and avoids reconciliation loops', async (t) => {
  const storage = createMemoryStorage();
  const backend = createMemoryPackBackend('build-v1');
  const win = installMockWindow(t);

  const receivedEvents: OfflineChapterManifest[] = [];
  let reconcileLoopGuard = 0;
  win.addEventListener(OFFLINE_CHAPTERS_CHANGED, (event) => {
    const custom = event as CustomEvent<OfflineChapterManifest>;
    receivedEvents.push(custom.detail);
    // Simulate a listener that triggers reconcile on change: must not loop infinitely
    if (reconcileLoopGuard < 5) {
      reconcileLoopGuard += 1;
      void reconcileOfflineChapterManifest({
        storage,
        openOfflinePackStore: backend.openOfflinePackStore,
      });
    }
  });

  await downloadChapterOffline(1, {
    storage,
    nowMs: 1_760_500_000_000,
    openOfflinePackStore: backend.openOfflinePackStore,
    loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 51, liveCount: 8 }),
    warmSharedReader: async () => {},
  });
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(receivedEvents.length, 1);
  assert.ok(receivedEvents[0].chapters[1]);

  // Repeated reconciles when unchanged produce zero events
  await reconcileOfflineChapterManifest({
    storage,
    openOfflinePackStore: backend.openOfflinePackStore,
  });
  await reconcileOfflineChapterManifest({
    storage,
    openOfflinePackStore: backend.openOfflinePackStore,
  });
  assert.equal(receivedEvents.length, 1);

  // Evicting ch 1 triggers one reconcile event, then clearing empty manifest emits zero extra events
  backend.cachedAssets.delete(1);
  await reconcileOfflineChapterManifest({
    storage,
    openOfflinePackStore: backend.openOfflinePackStore,
  });
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(receivedEvents.length, 2);
  assert.deepEqual(receivedEvents[1].chapters, {});

  await clearOfflineChapterDownloads({
    storage,
    clearOfflinePackStore: backend.clearOfflinePackStore,
  });
  assert.equal(receivedEvents.length, 2);
});

test('concurrency coordination prevents stale completions/errors, clear races, and unhandled rejections', async () => {
  const storage = createMemoryStorage();
  const backend = createMemoryPackBackend('build-v1');

  // 1. Concurrent downloads of distinct chapters keep both
  await Promise.all([
    downloadChapterOffline(1, {
      storage,
      nowMs: 1_760_600_000_000,
      openOfflinePackStore: backend.openOfflinePackStore,
      loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 51, liveCount: 8 }),
      warmSharedReader: async () => {},
    }),
    downloadChapterOffline(2, {
      storage,
      nowMs: 1_760_600_000_100,
      openOfflinePackStore: backend.openOfflinePackStore,
      loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 44, liveCount: 6 }),
      warmSharedReader: async () => {},
    }),
  ]);
  assert.deepEqual(Object.keys(loadOfflineChapterManifest(storage).chapters).sort(), ['1', '2']);

  // 2. Slow-failing older download for ch 3 must not delete newer verified ch 3
  const slowEnsure = createDeferred<void>();
  const slowEntered = createDeferred<void>();
  const slowFailPromise = downloadChapterOffline(3, {
    storage,
    nowMs: 1_760_600_001_000,
    openOfflinePackStore: async () => ({
      version: 'build-v1',
      ensureChapter: async () => {
        slowEntered.resolve();
        await slowEnsure.promise;
        throw new Error('Slow failure');
      },
      verifyChapter: async () => false,
    }),
    loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 30, liveCount: 4 }),
    warmSharedReader: async () => {},
  });

  await slowEntered.promise;
  const fastSuccess = await downloadChapterOffline(3, {
    storage,
    nowMs: 1_760_600_002_000,
    openOfflinePackStore: backend.openOfflinePackStore,
    loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 30, liveCount: 4 }),
    warmSharedReader: async () => {},
  });
  assert.ok(fastSuccess.chapters[3]?.swCacheVerified);

  slowEnsure.resolve();
  await assert.rejects(slowFailPromise, /Slow failure/);
  assert.ok(loadOfflineChapterManifest(storage).chapters[3]?.swCacheVerified);

  // 3. In-flight download interrupted by clear cannot resurrect stale chapter entry
  const blockedEnsure = createDeferred<void>();
  const blockedEntered = createDeferred<void>();
  const interruptedDownload = downloadChapterOffline(4, {
    storage,
    nowMs: 1_760_600_003_000,
    openOfflinePackStore: async () => ({
      version: 'build-v1',
      ensureChapter: async (ch) => {
        blockedEntered.resolve();
        await blockedEnsure.promise;
        backend.cachedAssets.set(ch, true);
      },
      verifyChapter: async (ch) => backend.cachedAssets.get(ch) === true,
    }),
    loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 49, liveCount: 4 }),
    warmSharedReader: async () => {},
  });

  await blockedEntered.promise;
  const clearGate = createDeferred<void>();
  const clearPromise = clearOfflineChapterDownloads({
    storage,
    clearOfflinePackStore: async () => {
      await clearGate.promise;
      await backend.clearOfflinePackStore();
    },
  });

  // Download queued while clear is running must wait for clear to finish first
  const postClearDownload = downloadChapterOffline(5, {
    storage,
    nowMs: 1_760_600_004_000,
    openOfflinePackStore: backend.openOfflinePackStore,
    loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 40, liveCount: 5 }),
    warmSharedReader: async () => {},
  });

  blockedEnsure.resolve();
  await assert.rejects(interruptedDownload, /cancelled by cache clear/i);
  clearGate.resolve();
  const cleared = await clearPromise;
  assert.deepEqual(cleared.chapters, {});

  const afterPostClear = await postClearDownload;
  assert.deepEqual(Object.keys(afterPostClear.chapters), ['5']);
  assert.equal(backend.cachedAssets.get(4), undefined);
  assert.equal(backend.cachedAssets.get(5), true);

  // 4. Concurrent reconcile cannot clobber a newer download completing mid-reconcile
  const reconcileGate = createDeferred<boolean>();
  const reconcilePromise = reconcileOfflineChapterManifest({
    storage,
    openOfflinePackStore: async () => ({
      version: 'build-v1',
      ensureChapter: backend.store.ensureChapter,
      verifyChapter: async (ch) => {
        if (ch === 5) return reconcileGate.promise;
        return backend.cachedAssets.get(ch) === true;
      },
    }),
  });

  await downloadChapterOffline(6, {
    storage,
    nowMs: 1_760_600_005_000,
    openOfflinePackStore: backend.openOfflinePackStore,
    loadChapterBundle: async (ch) => ({ chapter: ch, itemCount: 32, liveCount: 3 }),
    warmSharedReader: async () => {},
  });
  reconcileGate.resolve(true);
  const reconciled = await reconcilePromise;
  assert.deepEqual(Object.keys(reconciled.manifest.chapters).sort(), ['5', '6']);
});

test('loadProof evicts rejected promise caches while preserving deep links and laziness', async () => {
  const cache = new Map<number, Promise<string>>();
  let attempt = 0;

  await assert.rejects(
    loadWithRejectedEviction(cache, 1, async () => {
      attempt += 1;
      throw new Error('Transient chunk failure');
    }),
    /Transient chunk failure/
  );
  assert.equal(cache.has(1), false);

  const recovered = await loadWithRejectedEviction(cache, 1, async () => {
    attempt += 1;
    return 'loaded-ok';
  });
  assert.equal(attempt, 2);
  assert.equal(recovered, 'loaded-ok');
  assert.equal(cache.has(1), true);

  // Deep links & legacy alias routing stay intact
  const splitLink = await preloadInitialProof('#ch1/thm-1.10?view=split');
  assert.equal(splitLink.item.chapter, 1);
  assert.equal(splitLink.item.id, 'thm-1.10');
  assert.equal(splitLink.view, 'split');
  assert.equal(splitLink.renderer?.id, 'euclid-tiling');

  const legacyAlias = await preloadInitialProof('#ch1/euclid-tiling@2');
  assert.equal(legacyAlias.item.id, 'thm-1.10');
  assert.equal(legacyAlias.stepIdx, 2);

  // Invalid chapter rejects without poisoning subsequent valid loads
  await assert.rejects(
    loadProof({ ...DEFAULT_INITIAL_ITEM, chapter: 99, mode: 'algebraic', liveModuleId: undefined, id: 'bad-ch' }),
    /Unknown chapter 99/
  );
  const bundle = await loadChapterBundleModules(1);
  assert.equal(bundle.chapter, 1);
  assert.ok(bundle.itemCount > 0);
  assert.ok(bundle.liveCount > 0);
});

test('getOfflineIndicatorState surfaces queued changes offline and retry sync button online', () => {
  const offlineClean = getOfflineIndicatorState({ isOnline: false });
  assert.equal(offlineClean.mode, 'offline');
  assert.match(offlineClean.label, /Offline Mode/);
  assert.equal(offlineClean.showSyncButton, false);

  const offlineQueued = getOfflineIndicatorState({ isOnline: false, pendingSyncCount: 3 });
  assert.equal(offlineQueued.mode, 'offline');
  assert.match(offlineQueued.label, /3 queued to sync/);

  const syncing = getOfflineIndicatorState({
    isOnline: true,
    pendingSyncCount: 2,
    isSyncing: true,
  });
  assert.equal(syncing.mode, 'syncing');
  assert.equal(syncing.showSyncButton, false);

  const onlinePending = getOfflineIndicatorState({ isOnline: true, pendingSyncCount: 2 });
  assert.equal(onlinePending.mode, 'pending_online');
  assert.equal(onlinePending.showSyncButton, true);

  const onlineIdle = getOfflineIndicatorState({ isOnline: true, pendingSyncCount: 0 });
  assert.equal(onlineIdle.visible, false);
});
