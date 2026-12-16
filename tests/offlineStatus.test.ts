import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AtlasDrawer } from '../src/components/AtlasDrawer';
import {
  getOfflineIndicatorState,
  OfflineIndicator,
} from '../src/components/OfflineIndicator';
import {
  AccountTab,
  resolveAccountSyncDisplayState,
  type LearningHistoryStats,
} from '../src/components/settings/AccountTab';
import { OfflineChaptersCard } from '../src/components/settings/OfflineChaptersCard';
import { WorkspaceOverlays } from '../src/components/WorkspaceOverlays';
import { AuthProvider } from '../src/context/AuthContext';
import { DEFAULT_INITIAL_ITEM, findExactProofItem } from '../src/data/catalogIndex';
import { DEFAULT_PERSONALIZATION } from '../src/engine/personalization';
import {
  useOfflineChapters,
  type UseOfflineChaptersResult,
} from '../src/hooks/useOfflineChapters';
import { loadProof } from '../src/data/loadProof';
import {
  createEmptyOfflineChapterManifest,
  OFFLINE_CHAPTERS_STORAGE_KEY,
  OFFLINE_CHAPTERS_CHANGED,
  type OfflineChapterManifest,
} from '../src/lib/offlineChapters';
import { hookHarness, memoryStorage } from './helpers/hookHarness';

const noOp = () => {};
type OfflineReconcileResult = { manifest: OfflineChapterManifest; supported: boolean };

function makeManifest(
  entries: Array<{ chapter: number; swCacheVerified: boolean; cachedAtMs?: number }>
): OfflineChapterManifest {
  const chapters: OfflineChapterManifest['chapters'] = {};
  let updatedAtMs: number | null = null;
  for (const entry of entries) {
    const cachedAtMs = entry.cachedAtMs ?? 1_760_000_000_000 + entry.chapter * 1000;
    chapters[entry.chapter] = {
      chapter: entry.chapter,
      packVersion: 'build-1',
      cachedAtMs,
      itemCount: 40 + entry.chapter,
      liveCount: 4,
      swCacheVerified: entry.swCacheVerified,
    };
    updatedAtMs = updatedAtMs === null ? cachedAtMs : Math.max(updatedAtMs, cachedAtMs);
  }
  return {
    schemaVersion: 1,
    packVersion: 'build-1',
    chapters,
    updatedAtMs,
  };
}

function withRenderEnv<T>(
  options: { isOnline?: boolean; storage?: Storage },
  fn: () => T
): T {
  const storage = options.storage ?? memoryStorage();
  const win = Object.assign(new EventTarget(), {
    localStorage: storage,
  });
  const doc = Object.assign(new EventTarget(), {
    visibilityState: 'visible',
  });
  const nav = { onLine: options.isOnline ?? true };
  const prev = new Map<string, PropertyDescriptor | undefined>();
  const overrides = { window: win, document: doc, navigator: nav };
  for (const [key, value] of Object.entries(overrides)) {
    prev.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { value, configurable: true });
  }
  try {
    return fn();
  } finally {
    for (const [key, descriptor] of prev) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
}

test('useOfflineChapters starts empty/checking despite stale localStorage and counts only swCacheVerified chapters', async (t) => {
  const storage = memoryStorage();
  storage.setItem(
    OFFLINE_CHAPTERS_STORAGE_KEY,
    JSON.stringify(
      makeManifest([
        { chapter: 1, swCacheVerified: true },
        { chapter: 2, swCacheVerified: false },
      ])
    )
  );

  let resolveReconcile!: (value: OfflineReconcileResult) => void;
  const pendingReconcile = new Promise<OfflineReconcileResult>((resolve) => {
    resolveReconcile = resolve;
  });

  const app = hookHarness(
    t,
    ({ enabled }: { enabled: boolean }) =>
      useOfflineChapters({
        enabled,
        storage,
        reconcile: () => pendingReconcile,
      }),
    storage
  );

  await app.render({ enabled: true });

  // Before async reconcile completes, zero chapters appear ready even with stale localStorage data
  assert.equal(app.current.isChecking, true);
  assert.equal(app.current.hasValidated, false);
  assert.equal(app.current.verifiedCount, 0);
  assert.deepEqual(app.current.verifiedChapters, {});
  assert.equal(app.current.isChapterReady(1), false);
  assert.equal(app.current.isChapterReady(2), false);

  await app.update(async () => {
    resolveReconcile({
      manifest: makeManifest([
        { chapter: 1, swCacheVerified: true },
        { chapter: 2, swCacheVerified: false },
      ]),
      supported: true,
    });
    await pendingReconcile;
  });

  assert.equal(app.current.isChecking, false);
  assert.equal(app.current.hasValidated, true);
  assert.equal(app.current.cacheSupported, true);
  // Only Ch.1 has swCacheVerified === true; Ch.2 must NOT appear ready
  assert.equal(app.current.verifiedCount, 1);
  assert.equal(app.current.isChapterReady(1), true);
  assert.equal(app.current.isChapterReady(2), false);
});

test('useOfflineChapters validates on open, visibility, focus, storage, and custom change event while avoiding stale re-renders', async (t) => {
  let reconcileCalls = 0;
  let currentManifest = makeManifest([{ chapter: 1, swCacheVerified: true }]);
  let renderCount = 0;

  const app = hookHarness(t, ({ enabled }: { enabled: boolean }) => {
    renderCount += 1;
    return useOfflineChapters({
      enabled,
      reconcile: async () => {
        reconcileCalls += 1;
        return {
          manifest: currentManifest,
          supported: true,
        };
      },
    });
  });

  // Closed initially -> does not validate
  await app.render({ enabled: false });
  assert.equal(reconcileCalls, 0);
  assert.equal(app.current.isChecking, false);

  // Opening triggers validation
  await app.render({ enabled: true });
  assert.equal(reconcileCalls, 1);
  assert.equal(app.current.isChapterReady(1), true);

  // Background events with identical state must not trigger extra React re-renders
  const rendersAfterOpen = renderCount;
  await app.update(async () => {
    app.win.dispatchEvent(new Event('focus'));
  });
  assert.equal(reconcileCalls, 2);
  assert.equal(renderCount, rendersAfterOpen);

  // Hidden visibilitychange is ignored; visible visibilitychange validates
  await app.update(async () => {
    app.doc.visibilityState = 'hidden';
    app.doc.dispatchEvent(new Event('visibilitychange'));
  });
  assert.equal(reconcileCalls, 2);

  await app.update(async () => {
    app.doc.visibilityState = 'visible';
    app.doc.dispatchEvent(new Event('visibilitychange'));
  });
  assert.equal(reconcileCalls, 3);
  assert.equal(renderCount, rendersAfterOpen);

  // Unrelated storage key is ignored; offline key triggers validation and reflects wiped cache
  await app.update(async () => {
    app.win.dispatchEvent(Object.assign(new Event('storage'), { key: 'aont:unrelated' }));
  });
  assert.equal(reconcileCalls, 3);

  currentManifest = createEmptyOfflineChapterManifest();
  await app.update(async () => {
    app.win.dispatchEvent(
      Object.assign(new Event('storage'), { key: OFFLINE_CHAPTERS_STORAGE_KEY })
    );
  });
  assert.equal(reconcileCalls, 4);
  assert.equal(app.current.verifiedCount, 0);
  assert.equal(app.current.isChapterReady(1), false);

  // Custom event 'aont:offline-chapters-changed' reconciles updated manifest
  currentManifest = makeManifest([{ chapter: 7, swCacheVerified: true }]);
  await app.update(async () => {
    app.win.dispatchEvent(new Event(OFFLINE_CHAPTERS_CHANGED));
  });
  assert.equal(reconcileCalls, 5);
  assert.equal(app.current.isChapterReady(7), true);

  // Closing resets state so re-opening starts fresh
  await app.render({ enabled: false });
  assert.equal(app.current.verifiedCount, 0);
  await app.render({ enabled: true });
  assert.equal(reconcileCalls, 6);
  assert.equal(app.current.isChapterReady(7), true);
});

test('useOfflineChapters discards stale async reconcile and cleared batch completions', async (t) => {
  let resolveSlowReconcile!: (value: OfflineReconcileResult) => void;
  let reconcileAttempt = 0;

  let resolveBatchStep!: () => void;
  const batchGate = new Promise<void>((resolve) => {
    resolveBatchStep = resolve;
  });

  const app = hookHarness(t, () =>
    useOfflineChapters({
      enabled: true,
      reconcile: () => {
        reconcileAttempt += 1;
        if (reconcileAttempt === 1) {
          return new Promise<OfflineReconcileResult>((resolve) => {
            resolveSlowReconcile = resolve;
          });
        }
        return Promise.resolve({
          manifest: createEmptyOfflineChapterManifest(),
          supported: true,
        });
      },
      downloadChapter: async (ch) => makeManifest([{ chapter: ch, swCacheVerified: true }]),
      downloadChapters: async (chapters = [], opts) => {
        await batchGate;
        if (opts?.isCancelled?.()) {
          return {
            manifest: createEmptyOfflineChapterManifest(),
            completedChapters: 0,
            failedChapters: [],
          };
        }
        return {
          manifest: makeManifest(chapters.map((ch) => ({ chapter: ch, swCacheVerified: true }))),
          completedChapters: chapters.length,
          failedChapters: [],
        };
      },
      clearDownloads: async () => createEmptyOfflineChapterManifest(),
    })
  );

  await app.render({});
  // Slow reconcile #1 is still pending while user downloads Ch.3
  await app.update(async () => {
    const ok = await app.current.downloadChapter(3);
    assert.equal(ok, true);
  });
  assert.equal(app.current.isChapterReady(3), true);

  // Late slow reconcile #1 resolving with empty manifest must NOT overwrite Ch.3
  await app.update(async () => {
    resolveSlowReconcile({
      manifest: createEmptyOfflineChapterManifest(),
      supported: true,
    });
  });
  assert.equal(app.current.isChapterReady(3), true);
  assert.equal(app.current.verifiedCount, 1);

  // In-flight batch download superseded by clearDownloads must not resurrect state
  let batchPromise!: Promise<unknown>;
  await app.update(() => {
    batchPromise = app.current.downloadChapters([1, 2]);
  });
  await app.update(async () => {
    await app.current.clearDownloads();
  });
  await app.update(async () => {
    resolveBatchStep();
    await batchPromise;
  });
  assert.equal(app.current.verifiedCount, 0);
  assert.equal(app.current.isChapterReady(1), false);
});

test('a worker update during download forces a fresh check and hides outdated flags', async (t) => {
  let updated = false;
  let checks = 0;
  const old = makeManifest([{ chapter: 1, swCacheVerified: true }]);
  const app = hookHarness(t, () => useOfflineChapters({
    reconcile: async () => {
      checks++;
      return { supported: true, manifest: updated ? createEmptyOfflineChapterManifest() : old };
    },
    downloadChapter: async () => {
      updated = true;
      window.dispatchEvent(new Event(OFFLINE_CHAPTERS_CHANGED));
      return old;
    },
  }));
  await app.render({});
  assert.equal(app.current.verifiedCount, 1);
  await app.update(async () => { await app.current.downloadChapter(1); });
  assert.equal(checks, 2);
  assert.equal(app.current.verifiedCount, 0);
  assert.equal(app.current.notice, null);
});

test('an interrupted batch preserves its verified subset and stops on request', async (t) => {
  let stopped = false;
  let release!: () => void;
  const ready = new Promise<void>((resolve) => { release = resolve; });
  let manifest = createEmptyOfflineChapterManifest();
  const app = hookHarness(t, () => useOfflineChapters({
    reconcile: async () => ({ supported: true, manifest }),
    downloadChapters: async (_targets, options) => {
      await ready;
      stopped = Boolean(options?.isCancelled?.());
      manifest = makeManifest([{ chapter: 1, swCacheVerified: true }]);
      return { manifest, completedChapters: 1, failedChapters: [] };
    },
  }));
  await app.render({});
  let batch!: Promise<unknown>;
  await app.update(() => { batch = app.current.downloadChapters([1, 2]); });
  await app.update(async () => {
    app.current.stopBatch?.();
    release();
    await batch;
  });
  assert.equal(stopped, true);
  assert.equal(app.current.isChapterReady(1), true);
  assert.equal(app.current.isChapterReady(2), false);
  assert.equal(app.current.error, null);
});

test('useOfflineChapters reports useful errors and retries for failed download, unsupported cache, unverified cache, and partial batch', async (t) => {
  let failCh4 = true;
  let inspectSupported = true;
  let batchAttempt = 0;

  const app = hookHarness(t, () =>
    useOfflineChapters({
      enabled: true,
      reconcile: async () => ({
        manifest: createEmptyOfflineChapterManifest(),
        supported: inspectSupported,
      }),
      downloadChapter: async (ch) => {
        if (ch === 4 && failCh4) {
          throw new Error('Chunk fetch timed out');
        }
        if (ch === 5 || ch === 6) {
          return makeManifest([{ chapter: ch, swCacheVerified: false }]);
        }
        return makeManifest([{ chapter: ch, swCacheVerified: true }]);
      },
      downloadChapters: async (chapters = []) => {
        batchAttempt += 1;
        if (batchAttempt === 1) {
          return {
            manifest: makeManifest([
              { chapter: 1, swCacheVerified: true },
              { chapter: 3, swCacheVerified: true },
            ]),
            completedChapters: 2,
            failedChapters: [2],
          };
        }
        assert.deepEqual([...chapters], [2]);
        return {
          manifest: makeManifest([
            { chapter: 1, swCacheVerified: true },
            { chapter: 2, swCacheVerified: true },
            { chapter: 3, swCacheVerified: true },
          ]),
          completedChapters: 1,
          failedChapters: [],
        };
      },
    })
  );

  await app.render({});

  // 1. Failed download + retry
  await app.update(async () => {
    const ok = await app.current.downloadChapter(4);
    assert.equal(ok, false);
  });
  assert.equal(app.current.error?.kind, 'download_failed');
  assert.equal(app.current.error?.chapter, 4);
  assert.match(app.current.error?.message ?? '', /Chapter 4.*Chunk fetch timed out/);
  assert.equal(app.current.isChapterReady(4), false);

  failCh4 = false;
  await app.update(async () => {
    await app.current.retry();
  });
  assert.equal(app.current.error?.kind ?? null, null);
  assert.equal(app.current.isChapterReady(4), true);

  // 2. Unsupported CacheStorage
  inspectSupported = false;
  await app.update(() => app.current.validate());
  await app.update(async () => {
    const ok = await app.current.downloadChapter(5);
    assert.equal(ok, false);
  });
  assert.equal(app.current.error?.kind, 'unsupported');
  assert.match(app.current.error?.message ?? '', /unsupported/i);
  assert.equal(app.current.isChapterReady(5), false);
  assert.equal(app.current.notice, null);

  // 3. Supported CacheStorage, but SW cache not verified
  inspectSupported = true;
  await app.update(() => app.current.validate());
  await app.update(async () => {
    const ok = await app.current.downloadChapter(6);
    assert.equal(ok, false);
  });
  assert.equal(app.current.error?.kind, 'cache_unverified');
  assert.match(app.current.error?.message ?? '', /Service Worker cache/i);
  assert.equal(app.current.isChapterReady(6), false);

  // 4. Partial batch failure + retry failed subset only
  await app.update(async () => {
    await app.current.downloadChapters([1, 2, 3]);
  });
  assert.equal(app.current.verifiedCount, 2);
  assert.equal(app.current.error?.kind, 'partial_batch');
  assert.deepEqual(app.current.error?.failedChapters, [2]);
  assert.match(app.current.error?.message ?? '', /2\/3 chapters.*Ch\. 2/);

  await app.update(async () => {
    await app.current.retry();
  });
  assert.equal(app.current.error?.kind ?? null, null);
  assert.equal(app.current.verifiedCount, 3);
  assert.equal(app.current.isChapterReady(2), true);
});

test('AtlasDrawer and AccountTab render initial empty/checking state without stale readiness and preserve UI selectors', () => {
  const storage = memoryStorage();
  storage.setItem(
    OFFLINE_CHAPTERS_STORAGE_KEY,
    JSON.stringify(makeManifest([{ chapter: 1, swCacheVerified: true }]))
  );

  withRenderEnv({ isOnline: true, storage }, () => {
    const atlasHtml = renderToStaticMarkup(
      createElement(AtlasDrawer, {
        open: true,
        activeChapterTab: 1,
        currentChapter: 1,
        currentItemId: 'bridge-1.0',
        searchQuery: '',
        filterTag: 'All',
        focusOnMount: false,
        searchInputRef: { current: null },
        onClose: noOp,
        onSelectChapterTab: noOp,
        onChangeSearch: noOp,
        onChangeFilter: noOp,
        onResetFilters: noOp,
        onSelectItem: noOp,
      })
    );
    assert.match(atlasHtml, /data-testid="atlas-chapter-offline-btn"/);
    assert.match(atlasHtml, /Save offline/);
    assert.doesNotMatch(atlasHtml, /Offline ✓/);

    // Even if guest stats happen to have pending counts/flags, Guest AccountTab stays local-only
    const guestStats: LearningHistoryStats = {
      eventCount: 3,
      trackedConcepts: 2,
      archivedCount: 0,
      pendingSyncCount: 3,
      lastSyncedAtMs: null,
      cloudEventsBlocked: true,
      syncError: true,
    };
    const accountHtml = renderToStaticMarkup(
      createElement(
        AuthProvider,
        { currentTheme: 'light', children: createElement(AccountTab, {
          learningHistoryStats: guestStats,
          pendingProgressSyncCount: 2,
          progressSyncError: true,
          onSyncNow: noOp,
          onRetryProgress: noOp,
        }) }
      )
    );
    assert.match(accountHtml, /data-testid="account-offline-card"/);
    assert.match(accountHtml, /id="downloadAllChaptersBtn"/);
    assert.match(accountHtml, /Checking offline chapter cache/);
    assert.doesNotMatch(accountHtml, /\d+\/12 chapters verified offline/);
    assert.match(accountHtml, /Saved on this device/);
    assert.doesNotMatch(accountHtml, /id="manualSyncNowBtn"/);
    assert.doesNotMatch(accountHtml, /id="retryProgressSyncBtn"/);
    assert.doesNotMatch(accountHtml, /id="clearOfflineChaptersBtn"/);
    assert.doesNotMatch(accountHtml, /pending upload|Permission denied|Sync failed/i);
  });
});

test('OfflineChaptersCard surfaces swCacheVerified-only checks, errors, and retry actions', () => {
  const partialMockState: UseOfflineChaptersResult = {
    manifest: makeManifest([
      { chapter: 1, swCacheVerified: true },
      { chapter: 2, swCacheVerified: false },
    ]),
    verifiedChapters: {
      1: makeManifest([{ chapter: 1, swCacheVerified: true }]).chapters[1],
    },
    verifiedCount: 1,
    isChecking: false,
    hasValidated: true,
    cacheSupported: true,
    error: {
      kind: 'partial_batch',
      message: 'Verified 1/2 chapters offline; failed: Ch. 2.',
      failedChapters: [2],
    },
    downloadingChapter: null,
    batchProgress: null,
    isClearing: false,
    notice: null,
    isChapterReady: (ch) => ch === 1,
    validate: async () => {},
    downloadChapter: async () => false,
    downloadChapters: async () => null,
    clearDownloads: async () => {},
    retry: async () => {},
  };

  const cardHtml = renderToStaticMarkup(
    createElement(OfflineChaptersCard, {
      offlineState: partialMockState,
      showManualSyncButton: true,
      manualSyncDisabled: false,
      manualSyncLabel: 'Retry Cloud Sync',
      isSyncingCloud: false,
      onManualSync: noOp,
      showProgressRetryButton: true,
      progressRetryDisabled: false,
      onRetryProgress: noOp,
    })
  );

  assert.match(cardHtml, /data-testid="account-offline-card"/);
  assert.match(cardHtml, /1\/12 chapters verified offline/);
  assert.match(cardHtml, /data-testid="account-offline-error"/);
  assert.match(cardHtml, /id="retryOfflineChaptersBtn"/);
  assert.match(cardHtml, /Retry Failed \(1\)/);
  assert.match(cardHtml, /id="downloadAllChaptersBtn"/);
  assert.match(cardHtml, /id="clearOfflineChaptersBtn"/);
  assert.match(cardHtml, /id="retryProgressSyncBtn"/);
  assert.match(cardHtml, /id="manualSyncNowBtn"/);
  // Ch.1 is verified while Ch.2 (swCacheVerified: false) is failed, not verified
  assert.match(cardHtml, /Chapter 1 verified offline/);
  assert.match(cardHtml, /Chapter 2 failed offline verification/);
});

test('getOfflineIndicatorState and WorkspaceOverlays isolate Guest/Incognito and report honest signed-in sync states', async () => {
  // 1. Guest and Incognito never see pending-cloud prompts or manual sync online or offline
  const guestOnline = getOfflineIndicatorState({
    isOnline: true,
    pendingSyncCount: 5,
    progressSyncError: true,
    historySyncError: true,
    syncBlocked: true,
    hasInitialSync: false,
    isGuest: true,
  });
  assert.equal(guestOnline.visible, false);
  assert.equal(guestOnline.mode, 'hidden');
  assert.equal(guestOnline.showSyncButton, false);

  const guestOffline = getOfflineIndicatorState({
    isOnline: false,
    pendingSyncCount: 4,
    isGuest: true,
  });
  assert.equal(guestOffline.mode, 'offline');
  assert.equal(guestOffline.label, 'Offline Mode: studying cached proofs');
  assert.equal(guestOffline.showSyncButton, false);

  const incogOnline = getOfflineIndicatorState({
    isOnline: true,
    pendingSyncCount: 2,
    incognito: true,
  });
  assert.equal(incogOnline.visible, false);

  // 2. Loading state
  const loadingState = getOfflineIndicatorState({
    isOnline: true,
    progressSyncLoading: true,
  });
  assert.equal(loadingState.mode, 'syncing');
  assert.match(loadingState.label, /Loading cloud progress/);
  assert.equal(loadingState.showSyncButton, false);

  // 3. Permission denied alone keeps explicit manual retry
  const blockedOnly = getOfflineIndicatorState({
    isOnline: true,
    syncBlocked: true,
  });
  assert.equal(blockedOnly.mode, 'blocked');
  assert.match(blockedOnly.label, /permission denied/i);
  assert.equal(blockedOnly.showSyncButton, true);
  assert.equal(blockedOnly.actionKind, 'retry_blocked');

  // 4. Permission denied with pending progress or progress error keeps progress retry actionable
  const blockedWithProgressPending = getOfflineIndicatorState({
    isOnline: true,
    syncBlocked: true,
    pendingSyncCount: 3,
    pendingProgressSyncCount: 2,
  });
  assert.equal(blockedWithProgressPending.mode, 'pending_online');
  assert.match(blockedWithProgressPending.label, /2 note changes pending sync \(history blocked\)/);
  assert.equal(blockedWithProgressPending.showSyncButton, true);
  assert.equal(blockedWithProgressPending.actionKind, 'retry_progress');

  const blockedWithProgressError = getOfflineIndicatorState({
    isOnline: true,
    syncBlocked: true,
    progressSyncError: true,
  });
  assert.equal(blockedWithProgressError.mode, 'error');
  assert.match(blockedWithProgressError.label, /Notes sync failed/);
  assert.equal(blockedWithProgressError.showSyncButton, true);
  assert.equal(blockedWithProgressError.actionKind, 'retry_progress');

  // 5. Unresolved failures & no initial sync yet
  const historyErr = getOfflineIndicatorState({
    isOnline: true,
    historySyncError: true,
    pendingSyncCount: 1,
  });
  assert.equal(historyErr.mode, 'error');
  assert.match(historyErr.label, /History sync failed/);
  assert.equal(historyErr.showSyncButton, true);

  const noInitialSync = getOfflineIndicatorState({
    isOnline: true,
    hasInitialSync: false,
  });
  assert.equal(noInitialSync.mode, 'pending_online');
  assert.match(noInitialSync.label, /not synced yet/i);
  assert.equal(noInitialSync.showSyncButton, true);

  // 6. WorkspaceOverlays wiring with signed-out vs signed-in props
  const loaded = await loadProof(DEFAULT_INITIAL_ITEM);
  const activeItem = findExactProofItem(DEFAULT_INITIAL_ITEM.chapter, DEFAULT_INITIAL_ITEM.id)!;
  assert.ok(activeItem);
  const baseOverlaysProps = {
    activeItem: loaded.item,
    activeChapterTab: 1,
    notesOpen: false,
    drawerOpen: false,
    settingsOpen: false,
    settingsTab: 'account' as const,
    searchQuery: '',
    filterTag: 'All' as const,
    focusSearchOnMount: false,
    searchInputRef: { current: null },
    progressMap: {},
    progressState: 'ready' as const,
    islandSnapSide: null,
    islandContextMenu: null,
    personalization: DEFAULT_PERSONALIZATION,
    theme: 'light' as const,
    toastMsg: null,
    onRetryProgress: noOp,
    onProgressUpdated: noOp,
    onSelectChapterTab: noOp,
    onChangeSearch: noOp,
    onChangeFilter: noOp,
    onResetFilters: noOp,
    onCloseNotes: noOp,
    onCloseDrawer: noOp,
    onCloseSettings: noOp,
    onCloseContextMenu: noOp,
    onSelectNoteItem: noOp,
    onSelectAtlasItem: noOp,
    onUpdateSettings: noOp,
    onUpdateIsland: noOp,
    onResetSingleIsland: noOp,
    onResetIslandStyle: noOp,
    onResetAllIslandLayouts: noOp,
    onPreviewIslandChange: noOp,
    onResetSettings: noOp,
    onSelectSurfaceTheme: noOp,
    onOpenAppearanceSettings: noOp,
  };

  withRenderEnv({ isOnline: true }, () => {
    // Signed out: onSyncNow is undefined -> hides indicator even if stale pending counts exist
    const guestOverlayHtml = renderToStaticMarkup(
      createElement(WorkspaceOverlays, {
        ...baseOverlaysProps,
        pendingSyncCount: 4,
        pendingProgressSyncCount: 0,
        syncBlocked: true,
        progressSyncError: true,
        onSyncNow: undefined,
      })
    );
    assert.doesNotMatch(guestOverlayHtml, /id="offlineIndicator"/);
    assert.doesNotMatch(guestOverlayHtml, /id="retryOfflineSyncBtn"/);

    // Signed in with unresolved history syncError + blocked + progress error
    const errorOverlayHtml = renderToStaticMarkup(
      createElement(WorkspaceOverlays, {
        ...baseOverlaysProps,
        pendingSyncCount: 2,
        pendingProgressSyncCount: 1,
        syncBlocked: true,
        progressSyncError: true,
        learningHistoryStats: {
          eventCount: 5,
          trackedConcepts: 2,
          archivedCount: 0,
          pendingSyncCount: 1,
          lastSyncedAtMs: null,
          cloudEventsBlocked: true,
          syncError: true,
        },
        onSyncNow: noOp,
      })
    );
    assert.match(errorOverlayHtml, /id="offlineIndicator"/);
    assert.match(errorOverlayHtml, /id="retryOfflineSyncBtn"/);
    assert.match(errorOverlayHtml, /Notes sync failed/);
  });

  withRenderEnv({ isOnline: true }, () => {
    const directIndicatorHtml = renderToStaticMarkup(
      createElement(OfflineIndicator, {
        pendingSyncCount: 2,
        isGuest: true,
        onSyncNow: noOp,
      })
    );
    assert.equal(directIndicatorHtml, '');
  });
});

test('resolveAccountSyncDisplayState surfaces honest Settings states for signed-in, guest, and incognito', () => {
  const baseSignedIn = {
    isSignedIn: true,
    incognito: false,
    isOnline: true,
    profileReady: true,
    profileError: false,
    isSyncingCloud: false,
    progressSyncLoading: false,
    progressSyncError: false,
    pendingProgressSyncCount: 0,
    pendingHistorySyncCount: 0,
    lastSyncedAtMs: 1_760_000_000_000,
    hasHistoryStats: true,
    cloudEventsBlocked: false,
    historySyncError: false,
    canSyncNow: true,
    canRetryProgress: true,
  };

  // Healthy synced
  const synced = resolveAccountSyncDisplayState(baseSignedIn);
  assert.equal(synced.notesStatusLabel, 'Synced');
  assert.equal(synced.historyStatusLabel, 'Local + synced to cloud');
  assert.equal(synced.showManualSyncButton, false);
  assert.equal(synced.banner, null);

  // Loading
  const loading = resolveAccountSyncDisplayState({
    ...baseSignedIn,
    profileReady: false,
    progressSyncLoading: true,
  });
  assert.match(loading.notesStatusLabel, /Loading/);
  assert.match(loading.historyStatusLabel, /Waiting for profile/);

  // Offline with pending queue
  const offline = resolveAccountSyncDisplayState({
    ...baseSignedIn,
    isOnline: false,
    pendingProgressSyncCount: 1,
    pendingHistorySyncCount: 2,
  });
  assert.equal(offline.notesStatusLabel, 'Offline (1 pending upload)');
  assert.equal(offline.historyStatusLabel, 'Offline (2 queued locally)');
  assert.equal(offline.showManualSyncButton, true);
  assert.equal(offline.manualSyncDisabled, true);
  assert.ok(offline.banner);

  // Permission denied + progress error allows independent progress retry AND manual sync retry
  const blockedWithProgressError = resolveAccountSyncDisplayState({
    ...baseSignedIn,
    cloudEventsBlocked: true,
    progressSyncError: true,
    pendingProgressSyncCount: 1,
  });
  assert.match(blockedWithProgressError.historyStatusLabel, /Permission denied/);
  assert.match(blockedWithProgressError.notesStatusLabel, /Sync failed/);
  assert.equal(blockedWithProgressError.showManualSyncButton, true);
  assert.equal(blockedWithProgressError.showProgressRetryButton, true);
  assert.equal(blockedWithProgressError.banner?.tone, 'error');

  // Unresolved history error
  const historyError = resolveAccountSyncDisplayState({
    ...baseSignedIn,
    historySyncError: true,
    pendingHistorySyncCount: 2,
  });
  assert.equal(historyError.historyStatusLabel, 'Sync failed (2 pending)');
  assert.equal(historyError.showManualSyncButton, true);
  assert.equal(historyError.manualSyncLabel, 'Retry Cloud Sync');

  // No initial sync yet
  const noInitial = resolveAccountSyncDisplayState({
    ...baseSignedIn,
    lastSyncedAtMs: null,
  });
  assert.equal(noInitial.historyStatusLabel, 'Not yet synced to cloud');
  assert.equal(noInitial.showManualSyncButton, true);
  assert.equal(noInitial.manualSyncLabel, 'Sync Cloud History');

  // Guest & Incognito stay free of cloud prompts
  const guest = resolveAccountSyncDisplayState({
    ...baseSignedIn,
    isSignedIn: false,
    pendingProgressSyncCount: 3,
    pendingHistorySyncCount: 3,
    progressSyncError: true,
    cloudEventsBlocked: true,
  });
  assert.equal(guest.notesStatusLabel, 'Saved on this device');
  assert.equal(guest.historyStatusLabel, 'Saved on this device');
  assert.equal(guest.showManualSyncButton, false);
  assert.equal(guest.banner, null);

  const incog = resolveAccountSyncDisplayState({
    ...baseSignedIn,
    isSignedIn: false,
    incognito: true,
  });
  assert.equal(incog.notesStatusLabel, 'Incognito (in-memory only)');
  assert.equal(incog.historyStatusLabel, 'Incognito (in-memory only)');
  assert.equal(incog.showManualSyncButton, false);
});
