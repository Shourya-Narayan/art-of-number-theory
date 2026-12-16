import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { LearningHistoryStats as AccountTabLearningHistoryStats } from '../components/settings/AccountTab';
import type { ContentId } from '../data/contentIdentity';
import {
  appendLearningEventToEnvelope,
  compactLearningEvents,
  createEmptyLearningHistoryEnvelope,
  MAX_LOCAL_LEARNING_EVENTS,
  type LearningEvent,
  type LocalLearningHistoryEnvelope,
} from '../engine/learningHistory';
import {
  getLearningHistoryStorageKey,
  loadLocalLearningHistory,
  LOCAL_LEARNING_HISTORY_GUEST_KEY,
  LOCAL_LEARNING_HISTORY_STORAGE_KEY,
  reduceEnvelopeSummaries,
  saveLocalLearningHistory,
  type StorageLike,
} from '../lib/localLearningStore';
import {
  advanceSyncBusyFlight,
  computeLearningHistoryStats,
  mergeAndSyncHistoryController,
  normalizeLearningHistoryUid,
  reconcileAuthTransitionController,
  recordHistoryEvent,
  releaseSyncBusyFlight,
  resolveLearningHistoryRenderState,
  syncPendingHistoryQueueController,
  syncRecordedEventToCloudController,
  useLearningHistory,
  type LearningHistoryCloudAdapter,
  type SyncInFlightEntry,
} from './useLearningHistory';

const BASE_TS = new Date(2026, 2, 10, 12, 0, 0, 0).getTime();

function createMemoryStorage(initial?: Record<string, string>): StorageLike {
  const data = new Map<string, string>(initial ? Object.entries(initial) : []);
  return {
    getItem: (key) => (data.has(key) ? data.get(key)! : null),
    setItem: (key, value) => {
      data.set(key, value);
    },
    removeItem: (key) => {
      data.delete(key);
    },
  };
}

function makeEvent(
  overrides: Partial<LearningEvent> & { eventId: string; contentId?: ContentId }
): LearningEvent {
  const contentId = (overrides.contentId ?? '1/thm-1.10') as ContentId;
  const slashIdx = contentId.indexOf('/');
  const chapter = overrides.chapter ?? Number(contentId.slice(0, slashIdx));
  const localId = contentId.slice(slashIdx + 1);
  return {
    schemaVersion: 1,
    ownerId: 'local',
    contentId,
    itemKey: `ch${chapter}_${localId.replace(/[^a-zA-Z0-9_-]/g, '_')}`,
    chapter,
    kind: 'study_visit',
    occurredAtMs: BASE_TS,
    durationSec: 30,
    ...overrides,
  };
}

function withMockBrowserStorage<T>(storage: StorageLike, fn: () => T): T {
  const globalTarget = globalThis as { window?: unknown };
  const hadWindow = Object.prototype.hasOwnProperty.call(globalTarget, 'window');
  const prevWindow = globalTarget.window;
  globalTarget.window = { localStorage: storage };
  try {
    return fn();
  } finally {
    if (hadWindow) {
      globalTarget.window = prevWindow;
    } else {
      delete globalTarget.window;
    }
  }
}

test('useLearningHistory stays free of static firebase or firestoreLearningHistory imports and obeys repo hygiene', () => {
  const sourcePath = path.resolve(process.cwd(), 'src', 'hooks', 'useLearningHistory.ts');
  const sourceText = fs.readFileSync(sourcePath, 'utf8');

  const staticImportMatches = Array.from(
    sourceText.matchAll(/^\s*import\s+(?:type\s+)?[\s\S]*?\s+from\s+['"]([^'"]+)['"]\s*;/gm),
    (match) => match[1]
  );

  assert.deepEqual(
    [...staticImportMatches].sort(),
    [
      '../data/contentIdentity',
      '../engine/learningHistory',
      '../lib/localLearningStore',
      'react',
    ]
  );

  for (const specifier of staticImportMatches) {
    assert.equal(/firebase|firestoreLearningHistory/i.test(specifier), false);
  }

  assert.equal(/\brequire\s*\(/.test(sourceText), false);

  const dynamicImportTargets = Array.from(
    sourceText.matchAll(/\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g),
    (match) => match[1]
  );
  assert.deepEqual(dynamicImportTargets, ['../lib/firestoreLearningHistory']);

  assert.equal(sourceText.includes('\u2014'), false);
  const buzzRe = /\b(effortlessly|effortless|superpower|superpowers|crush|crushes|crushed|devastating|seamless|seamlessly)\b/i;
  assert.equal(buzzRe.test(sourceText), false);
});

test('computeLearningHistoryStats matches AccountTab contract and sums archived interactions', () => {
  let env = createEmptyLearningHistoryEnvelope();
  env = appendLearningEventToEnvelope(
    env,
    {
      eventId: 'ev_stat_0001',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS,
      durationSec: 25,
    },
    { maxEvents: 2 }
  ).envelope;
  env = appendLearningEventToEnvelope(
    env,
    {
      eventId: 'ev_stat_0002',
      contentId: '1/thm-1.10',
      kind: 'quick_check',
      occurredAtMs: BASE_TS + 1000,
      durationSec: 12,
      correct: true,
    },
    { maxEvents: 2 }
  ).envelope;
  env = appendLearningEventToEnvelope(
    env,
    {
      eventId: 'ev_stat_0003',
      contentId: '2/def-2.1',
      kind: 'practice_attempt',
      occurredAtMs: BASE_TS + 2000,
      durationSec: 45,
      outcome: 'solved_independent',
    },
    { maxEvents: 2 }
  ).envelope;
  env = appendLearningEventToEnvelope(
    env,
    {
      eventId: 'ev_stat_0004',
      contentId: '3/we-3.17',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 3000,
      durationSec: 30,
    },
    { maxEvents: 2 }
  ).envelope;

  const withSyncTs: LocalLearningHistoryEnvelope = {
    ...env,
    lastSyncedAtMs: BASE_TS + 9000,
  };
  const summaries = reduceEnvelopeSummaries(withSyncTs);

  const statsDefault: AccountTabLearningHistoryStats = computeLearningHistoryStats(
    withSyncTs,
    summaries
  );
  assert.deepEqual(statsDefault, {
    eventCount: 2,
    trackedConcepts: 3,
    archivedCount: 2,
    pendingSyncCount: 2,
    lastSyncedAtMs: BASE_TS + 9000,
    cloudEventsBlocked: false,
  });

  const statsBlocked: AccountTabLearningHistoryStats = computeLearningHistoryStats(
    withSyncTs,
    summaries,
    true
  );
  assert.equal(statsBlocked.cloudEventsBlocked, true);
});

test('useLearningHistory initial render never leaks prior user history to guest, new account, or incognito', () => {
  const aliceEvent = makeEvent({
    eventId: 'ev_cold_alice1',
    ownerId: 'alice',
    contentId: '1/thm-1.10',
    occurredAtMs: BASE_TS + 100,
  });
  const aliceV2 = {
    schemaVersion: 1 as const,
    ownerId: 'alice',
    events: [aliceEvent],
    archivedRollups: {},
    unsyncedRollups: {},
    pendingUploadIds: ['ev_cold_alice1'],
    lastSyncedAtMs: BASE_TS + 200,
  };
  const storage = createMemoryStorage({
    [getLearningHistoryStorageKey('alice')!]: JSON.stringify(aliceV2),
    [LOCAL_LEARNING_HISTORY_STORAGE_KEY]: JSON.stringify({
      ...aliceV2,
      events: [{ ...aliceEvent, eventId: 'ev_cold_aleg1' }],
      pendingUploadIds: ['ev_cold_aleg1'],
    }),
  });

  function probeHook(props: {
    userUid: string | undefined;
    profileReady: boolean;
    incognito: boolean;
  }): {
    ownerId: string | undefined;
    eventIds: string[];
    exportedEventIds: string[];
    isSyncing: boolean;
    cloudEventsBlocked: boolean;
  } {
    let captured: {
      ownerId: string | undefined;
      eventIds: string[];
      exportedEventIds: string[];
      isSyncing: boolean;
      cloudEventsBlocked: boolean;
    } | null = null;

    const Probe = () => {
      const res = useLearningHistory({ ...props });
      const exported = JSON.parse(res.exportHistoryJson()) as { events: LearningEvent[] };
      captured = {
        ownerId: res.envelope.ownerId,
        eventIds: res.events.map((ev) => ev.eventId),
        exportedEventIds: exported.events.map((ev) => ev.eventId),
        isSyncing: res.isSyncing,
        cloudEventsBlocked: res.cloudEventsBlocked,
      };
      return createElement('span', { 'data-count': String(res.stats.eventCount) });
    };

    const html = renderToStaticMarkup(createElement(Probe));
    assert.ok(html.includes('data-count='));
    assert.ok(captured);
    return captured;
  }

  withMockBrowserStorage(storage, () => {
    // 1. Cold load as Guest: zero events shown or exported despite Alice data in v1 and v2
    const guestRender = probeHook({
      userUid: undefined,
      profileReady: false,
      incognito: false,
    });
    assert.equal(guestRender.ownerId, 'local');
    assert.deepEqual(guestRender.eventIds, []);
    assert.deepEqual(guestRender.exportedEventIds, []);
    assert.equal(guestRender.isSyncing, false);
    assert.equal(guestRender.cloudEventsBlocked, false);

    // 2. Cold load as Bob: zero events shown or exported
    const bobRender = probeHook({
      userUid: 'bob',
      profileReady: false,
      incognito: false,
    });
    assert.equal(bobRender.ownerId, 'bob');
    assert.deepEqual(bobRender.eventIds, []);
    assert.deepEqual(bobRender.exportedEventIds, []);

    // 3. Cold load as Alice even with profileReady: false shows Alice's durable local history
    const aliceRender = probeHook({
      userUid: 'alice',
      profileReady: false,
      incognito: false,
    });
    assert.equal(aliceRender.ownerId, 'alice');
    assert.deepEqual(aliceRender.eventIds, ['ev_cold_aleg1', 'ev_cold_alice1']);
    assert.deepEqual(aliceRender.exportedEventIds, ['ev_cold_aleg1', 'ev_cold_alice1']);
    assert.equal(aliceRender.isSyncing, false);
  });

  // 4. Cold load in Incognito never accesses window.localStorage
  const spyStorage: StorageLike = {
    getItem: () => {
      throw new Error('getItem must not be called in incognito initial render');
    },
    setItem: () => {
      throw new Error('setItem must not be called in incognito initial render');
    },
    removeItem: () => {
      throw new Error('removeItem must not be called in incognito initial render');
    },
  };
  withMockBrowserStorage(spyStorage, () => {
    const incogRender = probeHook({
      userUid: 'alice',
      profileReady: true,
      incognito: true,
    });
    assert.equal(incogRender.ownerId, 'incognito');
    assert.deepEqual(incogRender.eventIds, []);
    assert.deepEqual(incogRender.exportedEventIds, []);
    assert.equal(incogRender.isSyncing, false);
    assert.equal(incogRender.cloudEventsBlocked, false);
  });
});

test('resolveLearningHistoryRenderState prevents synchronous transition leaks before effects run', () => {
  const storage = createMemoryStorage();
  const aliceEnv = saveLocalLearningHistory(
    {
      schemaVersion: 1,
      ownerId: 'alice',
      events: [makeEvent({ eventId: 'ev_sync_al1', ownerId: 'alice' })],
      archivedRollups: {},
      unsyncedRollups: {},
      pendingUploadIds: ['ev_sync_al1'],
      lastSyncedAtMs: null,
    },
    { storage, ownerId: 'alice' }
  );
  const bobEnv = saveLocalLearningHistory(
    {
      schemaVersion: 1,
      ownerId: 'bob',
      events: [makeEvent({ eventId: 'ev_sync_bo1', ownerId: 'bob' })],
      archivedRollups: {},
      unsyncedRollups: {},
      pendingUploadIds: ['ev_sync_bo1'],
      lastSyncedAtMs: null,
    },
    { storage, ownerId: 'bob' }
  );

  // Alice signed out -> immediate render sees empty Guest, not Alice, and not Alice's busy/blocked flags
  const toGuest = resolveLearningHistoryRenderState({
    userUid: undefined,
    profileReady: false,
    incognito: false,
    localEnvelope: aliceEnv,
    incognitoEnvelope: createEmptyLearningHistoryEnvelope('incognito'),
    blockedCloudUid: 'alice',
    syncBusy: { uid: 'alice', epoch: 1, count: 1 },
    storage,
  });
  assert.equal(toGuest.activeLocalOwnerId, 'local');
  assert.equal(toGuest.envelope.ownerId, 'local');
  assert.deepEqual(toGuest.envelope.events, []);
  assert.equal(toGuest.cloudEventsBlocked, false);
  assert.equal(toGuest.isSyncing, false);

  // Alice -> Bob immediate render sees Bob's durable data, not Alice's, and not Alice's busy/blocked flags
  const toBob = resolveLearningHistoryRenderState({
    userUid: 'bob',
    profileReady: true,
    incognito: false,
    localEnvelope: aliceEnv,
    incognitoEnvelope: createEmptyLearningHistoryEnvelope('incognito'),
    blockedCloudUid: 'alice',
    syncBusy: { uid: 'alice', epoch: 1, count: 1 },
    storage,
  });
  assert.equal(toBob.activeLocalOwnerId, 'bob');
  assert.equal(toBob.cloudSyncUid, 'bob');
  assert.deepEqual(
    toBob.envelope.events.map((ev) => ev.eventId),
    bobEnv.events.map((ev) => ev.eventId)
  );
  assert.equal(toBob.cloudEventsBlocked, false);
  assert.equal(toBob.isSyncing, false);

  // Profile not ready keeps local ownership on Alice while disabling cloud permission & busy state
  const alicePreProfile = resolveLearningHistoryRenderState({
    userUid: 'alice',
    profileReady: false,
    incognito: false,
    localEnvelope: aliceEnv,
    incognitoEnvelope: createEmptyLearningHistoryEnvelope('incognito'),
    blockedCloudUid: 'alice',
    syncBusy: { uid: 'alice', epoch: 1, count: 1 },
    storage,
  });
  assert.equal(alicePreProfile.activeLocalOwnerId, 'alice');
  assert.equal(alicePreProfile.cloudSyncUid, undefined);
  assert.deepEqual(
    alicePreProfile.envelope.events.map((ev) => ev.eventId),
    ['ev_sync_al1']
  );
  assert.equal(alicePreProfile.cloudEventsBlocked, false);
  assert.equal(alicePreProfile.isSyncing, false);

  // Reserved sentinels cannot masquerade as user UIDs
  assert.equal(normalizeLearningHistoryUid('local'), undefined);
  assert.equal(normalizeLearningHistoryUid('incognito'), undefined);
  assert.equal(normalizeLearningHistoryUid('  '), undefined);
  assert.equal(normalizeLearningHistoryUid('alice'), 'alice');
});

test('mergeAndSyncHistoryController merges cloud + local events, pushes bounded batch, and marks only syncedIds as synced', async () => {
  const storage = createMemoryStorage();
  const uid = 'user_sync_1';

  const sharedLocal = makeEvent({
    eventId: 'ev_shared_01',
    ownerId: uid,
    contentId: '1/thm-1.10',
    occurredAtMs: BASE_TS + 100,
  });
  const localOnly1 = makeEvent({
    eventId: 'ev_local_01',
    ownerId: uid,
    contentId: '1/thm-1.10',
    occurredAtMs: BASE_TS + 200,
  });
  const localOnly2 = makeEvent({
    eventId: 'ev_local_02',
    ownerId: uid,
    contentId: '2/def-2.1',
    occurredAtMs: BASE_TS + 300,
  });
  const localOnly3 = makeEvent({
    eventId: 'ev_local_03',
    ownerId: uid,
    contentId: '3/we-3.17',
    occurredAtMs: BASE_TS + 400,
  });
  const localOnly4 = makeEvent({
    eventId: 'ev_local_04',
    ownerId: uid,
    contentId: '4/thm-4.2',
    occurredAtMs: BASE_TS + 500,
  });

  let localEnvelope = saveLocalLearningHistory(
    {
      schemaVersion: 1,
      ownerId: uid,
      events: [sharedLocal, localOnly1, localOnly2, localOnly3, localOnly4],
      archivedRollups: {},
      pendingUploadIds: [
        sharedLocal.eventId,
        localOnly1.eventId,
        localOnly2.eventId,
        localOnly3.eventId,
        localOnly4.eventId,
      ],
      lastSyncedAtMs: null,
    },
    { storage, ownerId: uid }
  );

  const cloudShared = makeEvent({
    ...sharedLocal,
    ownerId: uid,
  });
  const cloudOnly = makeEvent({
    eventId: 'ev_cloud_01',
    ownerId: uid,
    contentId: '5/thm-5.1',
    occurredAtMs: BASE_TS + 600,
  });

  const pushedBatches: Array<{
    uid: string;
    ids: string[];
    ownerIds: string[];
    maxEventsPerPass?: number;
  }> = [];
  const blockedStates: boolean[] = [];

  const mockAdapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async (targetUid) => {
      assert.equal(targetUid, uid);
      return [cloudShared, cloudOnly];
    },
    pushPendingCloudLearningEvents: async (targetUid, events, maxEventsPerPass) => {
      pushedBatches.push({
        uid: targetUid,
        ids: events.map((ev) => ev.eventId),
        ownerIds: events.map((ev) => ev.ownerId),
        maxEventsPerPass,
      });
      const limit = maxEventsPerPass ?? events.length;
      return {
        syncedIds: events.slice(0, limit).map((ev) => ev.eventId),
        permissionDenied: false,
      };
    },
    isFirestorePermissionDenied: () => false,
  };

  const outcome = await mergeAndSyncHistoryController({
    uid,
    getLatestLocalEnvelope: () => localEnvelope,
    applyLocalEnvelope: (next) => {
      localEnvelope = next;
    },
    setCloudEventsBlocked: (blocked) => {
      blockedStates.push(blocked);
    },
    isCancelled: () => false,
    loadCloudAdapter: async () => mockAdapter,
    storage,
    maxEventsPerPass: 2,
    nowMs: BASE_TS + 10_000,
  });

  assert.equal(outcome.cancelled, false);
  assert.equal(outcome.cloudEventsBlocked, false);
  assert.equal(outcome.syncedCount, 2);
  assert.deepEqual(blockedStates, []);

  assert.equal(pushedBatches.length, 1);
  assert.equal(pushedBatches[0].uid, uid);
  assert.equal(pushedBatches[0].maxEventsPerPass, 2);
  assert.deepEqual(pushedBatches[0].ids, [
    'ev_local_01',
    'ev_local_02',
    'ev_local_03',
    'ev_local_04',
  ]);
  assert.deepEqual(pushedBatches[0].ownerIds, [uid, uid, uid, uid]);

  assert.equal(outcome.envelope.events.length, 6);
  assert.deepEqual(outcome.envelope.pendingUploadIds, ['ev_local_03', 'ev_local_04']);
  assert.equal(outcome.envelope.lastSyncedAtMs, BASE_TS + 10_000);

  const persisted = loadLocalLearningHistory(storage, uid);
  assert.deepEqual(persisted.pendingUploadIds, ['ev_local_03', 'ev_local_04']);
  assert.equal(persisted.events.length, 6);
  // Guest slot remains isolated and empty
  assert.deepEqual(loadLocalLearningHistory(storage).events, []);
});

test('mergeAndSyncHistoryController preserves concurrent local appends made while cloud calls are in flight', async () => {
  const storage = createMemoryStorage();
  const uid = 'user_concurrent_1';
  const localRef = {
    current: saveLocalLearningHistory(
      {
        schemaVersion: 1,
        ownerId: uid,
        events: [
          makeEvent({
            eventId: 'ev_init_0001',
            ownerId: uid,
            occurredAtMs: BASE_TS,
          }),
        ],
        archivedRollups: {},
        pendingUploadIds: ['ev_init_0001'],
        lastSyncedAtMs: null,
      },
      { storage, ownerId: uid }
    ),
  };
  const incognitoRef = { current: createEmptyLearningHistoryEnvelope('incognito') };

  const mockAdapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => [],
    pushPendingCloudLearningEvents: async (_uid, events) => {
      recordHistoryEvent({
        input: {
          eventId: 'ev_midflight_1',
          contentId: '2/def-2.1',
          kind: 'quick_check',
          occurredAtMs: BASE_TS + 5000,
          durationSec: 10,
          correct: true,
        },
        incognito: false,
        localOwnerUid: uid,
        cloudSyncReady: true,
        localEnvelopeRef: localRef,
        incognitoEnvelopeRef: incognitoRef,
        storage,
      });
      return {
        syncedIds: events.map((ev) => ev.eventId),
        permissionDenied: false,
      };
    },
    isFirestorePermissionDenied: () => false,
  };

  const outcome = await mergeAndSyncHistoryController({
    uid,
    getLatestLocalEnvelope: () => localRef.current,
    applyLocalEnvelope: (next) => {
      localRef.current = next;
    },
    setCloudEventsBlocked: () => {},
    isCancelled: () => false,
    loadCloudAdapter: async () => mockAdapter,
    storage,
    nowMs: BASE_TS + 8000,
  });

  assert.equal(outcome.syncedCount, 1);
  assert.deepEqual(
    outcome.envelope.events.map((ev) => ev.eventId),
    ['ev_init_0001', 'ev_midflight_1']
  );
  assert.deepEqual(outcome.envelope.pendingUploadIds, ['ev_midflight_1']);
});

test('mergeAndSyncHistoryController fails soft on permission-denied across read, partial batch write, and thrown errors', async () => {
  const storage = createMemoryStorage();
  const uid = 'user_denied_1';

  const ev1 = makeEvent({ eventId: 'ev_denied_01', ownerId: uid, occurredAtMs: BASE_TS + 100 });
  const ev2 = makeEvent({ eventId: 'ev_denied_02', ownerId: uid, occurredAtMs: BASE_TS + 200 });

  let localEnvelope = saveLocalLearningHistory(
    {
      schemaVersion: 1,
      ownerId: uid,
      events: [ev1, ev2],
      archivedRollups: {},
      pendingUploadIds: [ev1.eventId, ev2.eventId],
      lastSyncedAtMs: null,
    },
    { storage, ownerId: uid }
  );

  // Case A: read throws permission-denied
  let blockedA = false;
  let pushCalled = false;
  const readDeniedAdapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => {
      throw new Error(
        JSON.stringify({
          error: 'Missing or insufficient permissions.',
          operationType: 'list',
          path: `users/${uid}/learningEvents`,
        })
      );
    },
    pushPendingCloudLearningEvents: async () => {
      pushCalled = true;
      return { syncedIds: [], permissionDenied: false };
    },
    isFirestorePermissionDenied: (err) =>
      err instanceof Error && err.message.includes('Missing or insufficient permissions'),
  };

  const outcomeA = await mergeAndSyncHistoryController({
    uid,
    getLatestLocalEnvelope: () => localEnvelope,
    applyLocalEnvelope: (next) => {
      localEnvelope = next;
    },
    setCloudEventsBlocked: (blocked) => {
      blockedA = blocked;
    },
    isCancelled: () => false,
    loadCloudAdapter: async () => readDeniedAdapter,
    storage,
    nowMs: BASE_TS + 5000,
  });

  assert.equal(blockedA, true);
  assert.equal(outcomeA.cloudEventsBlocked, true);
  assert.equal(outcomeA.syncedCount, 0);
  assert.equal(pushCalled, false);
  assert.deepEqual(
    loadLocalLearningHistory(storage, uid).events.map((ev) => ev.eventId),
    ['ev_denied_01', 'ev_denied_02']
  );
  assert.deepEqual(loadLocalLearningHistory(storage, uid).pendingUploadIds, [
    'ev_denied_01',
    'ev_denied_02',
  ]);

  // Case B: read succeeds, push denies mid-batch after syncing ev1
  let blockedB = false;
  const partialWriteDeniedAdapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => [],
    pushPendingCloudLearningEvents: async () => ({
      syncedIds: [ev1.eventId],
      permissionDenied: true,
    }),
    isFirestorePermissionDenied: () => true,
  };

  const outcomeB = await mergeAndSyncHistoryController({
    uid,
    getLatestLocalEnvelope: () => localEnvelope,
    applyLocalEnvelope: (next) => {
      localEnvelope = next;
    },
    setCloudEventsBlocked: (blocked) => {
      blockedB = blocked;
    },
    isCancelled: () => false,
    loadCloudAdapter: async () => partialWriteDeniedAdapter,
    storage,
    nowMs: BASE_TS + 6000,
  });

  assert.equal(blockedB, true);
  assert.equal(outcomeB.cloudEventsBlocked, true);
  assert.equal(outcomeB.syncedCount, 1);
  assert.deepEqual(
    outcomeB.envelope.events.map((ev) => ev.eventId),
    ['ev_denied_01', 'ev_denied_02']
  );
  assert.deepEqual(outcomeB.envelope.pendingUploadIds, ['ev_denied_02']);

  // Case C: transient non-permission error does not throw and does not block cloud sync
  let blockedC = false;
  const transientErrorAdapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => {
      throw new Error('Network offline');
    },
    pushPendingCloudLearningEvents: async () => ({ syncedIds: [], permissionDenied: false }),
    isFirestorePermissionDenied: () => false,
  };

  const outcomeC = await mergeAndSyncHistoryController({
    uid,
    getLatestLocalEnvelope: () => localEnvelope,
    applyLocalEnvelope: (next) => {
      localEnvelope = next;
    },
    setCloudEventsBlocked: (blocked) => {
      blockedC = blocked;
    },
    isCancelled: () => false,
    loadCloudAdapter: async () => transientErrorAdapter,
    storage,
    nowMs: BASE_TS + 7000,
  });

  assert.equal(blockedC, false);
  assert.equal(outcomeC.cloudEventsBlocked, false);
  assert.equal(outcomeC.syncedCount, 0);
  assert.deepEqual(
    localEnvelope.events.map((ev) => ev.eventId),
    ['ev_denied_01', 'ev_denied_02']
  );
});

test('syncRecordedEventToCloudController skips when blocked and aborts cleanly when cancelled mid-upload', async () => {
  const storage = createMemoryStorage();
  const uid = 'user_blocked_1';
  const localRef = { current: createEmptyLearningHistoryEnvelope(uid) };
  const incognitoRef = { current: createEmptyLearningHistoryEnvelope('incognito') };

  const appended = recordHistoryEvent({
    input: {
      eventId: 'ev_blocked_01',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 1000,
      durationSec: 40,
    },
    incognito: false,
    localOwnerUid: uid,
    cloudSyncReady: true,
    localEnvelopeRef: localRef,
    incognitoEnvelopeRef: incognitoRef,
    storage,
  });

  let adapterLoadCount = 0;
  let pushCallCount = 0;

  const outcomeBlocked = await syncRecordedEventToCloudController({
    uid,
    event: appended.event,
    isCloudEventsBlocked: () => true,
    isCancelled: () => false,
    getLatestLocalEnvelope: () => localRef.current,
    applyLocalEnvelope: (next) => {
      localRef.current = next;
    },
    setCloudEventsBlocked: () => {},
    loadCloudAdapter: async () => {
      adapterLoadCount += 1;
      return {
        loadAllCloudLearningEvents: async () => [],
        pushPendingCloudLearningEvents: async () => {
          pushCallCount += 1;
          return { syncedIds: [appended.event.eventId], permissionDenied: false };
        },
        isFirestorePermissionDenied: () => false,
      };
    },
    storage,
    nowMs: BASE_TS + 2000,
  });

  assert.equal(outcomeBlocked.skipped, true);
  assert.equal(outcomeBlocked.cloudEventsBlocked, true);
  assert.equal(outcomeBlocked.syncedCount, 0);
  assert.equal(adapterLoadCount, 0);
  assert.equal(pushCallCount, 0);
  assert.deepEqual(loadLocalLearningHistory(storage, uid).pendingUploadIds, ['ev_blocked_01']);

  const appended2 = recordHistoryEvent({
    input: {
      eventId: 'ev_unblocked_02',
      contentId: '2/def-2.1',
      kind: 'quick_check',
      occurredAtMs: BASE_TS + 2500,
      durationSec: 15,
      correct: true,
    },
    incognito: false,
    localOwnerUid: uid,
    cloudSyncReady: true,
    localEnvelopeRef: localRef,
    incognitoEnvelopeRef: incognitoRef,
    storage,
  });

  let blockedFlag = false;
  const outcomeSynced = await syncRecordedEventToCloudController({
    uid,
    event: appended2.event,
    isCloudEventsBlocked: () => blockedFlag,
    isCancelled: () => false,
    getLatestLocalEnvelope: () => localRef.current,
    applyLocalEnvelope: (next) => {
      localRef.current = next;
    },
    setCloudEventsBlocked: (blocked) => {
      blockedFlag = blocked;
    },
    loadCloudAdapter: async () => ({
      loadAllCloudLearningEvents: async () => [],
      pushPendingCloudLearningEvents: async (_uid, events) => ({
        syncedIds: events.map((ev) => ev.eventId),
        permissionDenied: false,
      }),
      isFirestorePermissionDenied: () => false,
    }),
    storage,
    nowMs: BASE_TS + 3000,
  });

  assert.equal(outcomeSynced.skipped, false);
  assert.equal(outcomeSynced.cloudEventsBlocked, false);
  assert.equal(outcomeSynced.syncedCount, 1);
  assert.equal(blockedFlag, false);
  assert.deepEqual(loadLocalLearningHistory(storage, uid).pendingUploadIds, ['ev_blocked_01']);
  assert.equal(loadLocalLearningHistory(storage, uid).lastSyncedAtMs, BASE_TS + 3000);

  // Negative: if cancelled while upload is in flight (e.g., user switched to Bob),
  // Bob's envelope and storage remain untouched
  let bobEnvelope = createEmptyLearningHistoryEnvelope('bob');
  let staleCancelled = false;
  let bobBlocked = false;
  const cancelledUpload = await syncRecordedEventToCloudController({
    uid,
    event: appended.event,
    isCloudEventsBlocked: () => false,
    isCancelled: () => staleCancelled,
    getLatestLocalEnvelope: () => bobEnvelope,
    applyLocalEnvelope: (next) => {
      bobEnvelope = next;
    },
    setCloudEventsBlocked: (blocked) => {
      bobBlocked = blocked;
    },
    loadCloudAdapter: async () => ({
      loadAllCloudLearningEvents: async () => [],
      pushPendingCloudLearningEvents: async () => {
        staleCancelled = true;
        return { syncedIds: [appended.event.eventId], permissionDenied: true };
      },
      isFirestorePermissionDenied: () => true,
    }),
    storage,
    nowMs: BASE_TS + 4000,
  });
  assert.equal(cancelledUpload.cancelled, true);
  assert.equal(bobBlocked, false);
  assert.equal(bobEnvelope.ownerId, 'bob');
  assert.deepEqual(bobEnvelope.events, []);
});

test('recordHistoryEvent uses userUid for local ownership before profileReady and prevents owner mixing', () => {
  const storage = createMemoryStorage();
  const localRef = { current: createEmptyLearningHistoryEnvelope('local') };
  const incognitoRef = { current: createEmptyLearningHistoryEnvelope('incognito') };
  const emittedLocalSnapshots: LocalLearningHistoryEnvelope[] = [];

  // userUid is known ('alice') while profileReady is still false:
  // local ownership is 'alice', persisted to Alice's slot, NOT uploaded until profileReady
  const preProfile = recordHistoryEvent({
    input: {
      eventId: 'ev_preprof_01',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 50,
      durationSec: 25,
    },
    incognito: false,
    localOwnerUid: 'alice',
    cloudSyncReady: false,
    localEnvelopeRef: localRef,
    incognitoEnvelopeRef: incognitoRef,
    onLocalEnvelopeChange: (next) => emittedLocalSnapshots.push(next),
    storage,
  });

  assert.equal(preProfile.shouldUploadToCloud, false);
  assert.equal(preProfile.event.ownerId, 'alice');
  assert.equal(preProfile.envelope.ownerId, 'alice');
  assert.deepEqual(preProfile.envelope.pendingUploadIds, ['ev_preprof_01']);
  assert.deepEqual(loadLocalLearningHistory(storage, 'local').events, []);
  assert.deepEqual(
    loadLocalLearningHistory(storage, 'alice').events.map((ev) => ev.eventId),
    ['ev_preprof_01']
  );

  // Rapid same-tick appends when profileReady is true queue both for upload
  const first = recordHistoryEvent({
    input: {
      eventId: 'ev_rapid_0001',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 100,
      durationSec: 20,
    },
    incognito: false,
    localOwnerUid: 'uid_rapid',
    cloudSyncReady: true,
    localEnvelopeRef: localRef,
    incognitoEnvelopeRef: incognitoRef,
    onLocalEnvelopeChange: (next) => emittedLocalSnapshots.push(next),
    storage,
  });

  const second = recordHistoryEvent({
    input: {
      eventId: 'ev_rapid_0002',
      contentId: '1/thm-1.10',
      kind: 'quick_check',
      occurredAtMs: BASE_TS + 200,
      durationSec: 8,
      correct: true,
    },
    incognito: false,
    localOwnerUid: 'uid_rapid',
    cloudSyncReady: true,
    localEnvelopeRef: localRef,
    incognitoEnvelopeRef: incognitoRef,
    onLocalEnvelopeChange: (next) => emittedLocalSnapshots.push(next),
    storage,
  });

  assert.equal(first.shouldUploadToCloud, true);
  assert.equal(second.shouldUploadToCloud, true);
  // Switching localRef owner from 'alice' to 'uid_rapid' did NOT carry Alice's event over
  assert.deepEqual(
    localRef.current.events.map((ev) => ev.eventId),
    ['ev_rapid_0001', 'ev_rapid_0002']
  );
  assert.deepEqual(localRef.current.pendingUploadIds, ['ev_rapid_0001', 'ev_rapid_0002']);

  const persistedRapid = loadLocalLearningHistory(storage, 'uid_rapid');
  assert.deepEqual(
    persistedRapid.events.map((ev) => ev.eventId),
    ['ev_rapid_0001', 'ev_rapid_0002']
  );
  assert.deepEqual(
    loadLocalLearningHistory(storage, 'alice').events.map((ev) => ev.eventId),
    ['ev_preprof_01']
  );

  // Incognito rapid appends never touch storage and stay strictly in memory
  const spyStorage: StorageLike = {
    getItem: () => {
      throw new Error('getItem must not be called in incognito mode');
    },
    setItem: () => {
      throw new Error('setItem must not be called in incognito mode');
    },
    removeItem: () => {
      throw new Error('removeItem must not be called in incognito mode');
    },
  };

  const incog1 = recordHistoryEvent({
    input: {
      eventId: 'ev_incog_r1',
      contentId: '3/we-3.17',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 300,
      durationSec: 30,
    },
    incognito: true,
    localOwnerUid: undefined,
    cloudSyncReady: false,
    localEnvelopeRef: localRef,
    incognitoEnvelopeRef: incognitoRef,
    storage: spyStorage,
  });
  const incog2 = recordHistoryEvent({
    input: {
      eventId: 'ev_incog_r2',
      contentId: '3/we-3.17',
      kind: 'self_rating',
      occurredAtMs: BASE_TS + 400,
      durationSec: 5,
      confidence: 3,
    },
    incognito: true,
    localOwnerUid: undefined,
    cloudSyncReady: false,
    localEnvelopeRef: localRef,
    incognitoEnvelopeRef: incognitoRef,
    storage: spyStorage,
  });

  assert.equal(incog1.shouldUploadToCloud, false);
  assert.equal(incog2.shouldUploadToCloud, false);
  assert.equal(incog1.event.ownerId, 'incognito');
  assert.equal(incog2.event.ownerId, 'incognito');
  assert.deepEqual(
    incognitoRef.current.events.map((ev) => ev.eventId),
    ['ev_incog_r1', 'ev_incog_r2']
  );
  assert.deepEqual(incognitoRef.current.pendingUploadIds, []);
  assert.deepEqual(
    localRef.current.events.map((ev) => ev.eventId),
    ['ev_rapid_0001', 'ev_rapid_0002']
  );
});

test('mergeAndSyncHistoryController aborts cleanly when cancelled mid-flight', async () => {
  const storage = createMemoryStorage();
  const uid = 'user_cancel_1';
  let localEnvelope = createEmptyLearningHistoryEnvelope(uid);
  let cancelled = false;
  let pushCalled = false;

  const outcome = await mergeAndSyncHistoryController({
    uid,
    getLatestLocalEnvelope: () => localEnvelope,
    applyLocalEnvelope: (next) => {
      localEnvelope = next;
    },
    setCloudEventsBlocked: () => {},
    isCancelled: () => cancelled,
    loadCloudAdapter: async () => ({
      loadAllCloudLearningEvents: async () => {
        cancelled = true;
        return [
          makeEvent({
            eventId: 'ev_cancel_cloud',
            ownerId: uid,
            occurredAtMs: BASE_TS + 1000,
          }),
        ];
      },
      pushPendingCloudLearningEvents: async () => {
        pushCalled = true;
        return { syncedIds: [], permissionDenied: false };
      },
      isFirestorePermissionDenied: () => false,
    }),
    storage,
  });

  assert.equal(outcome.cancelled, true);
  assert.equal(outcome.syncedCount, 0);
  assert.equal(pushCalled, false);
  assert.equal(localEnvelope.events.length, 0);
  assert.equal(loadLocalLearningHistory(storage, uid).events.length, 0);
});

test('mergeAndSyncHistoryController drains >40 unsynced events alongside 1500 cloud events across passes without double counting', async () => {
  const storage = createMemoryStorage();
  const uid = 'user_multipass_1';

  const cloudEvents: LearningEvent[] = Array.from({ length: MAX_LOCAL_LEARNING_EVENTS }, (_, i) =>
    makeEvent({
      eventId: `ev_mp_cld_${String(i).padStart(4, '0')}`,
      ownerId: uid,
      contentId: '1/thm-1.10',
      occurredAtMs: BASE_TS + 1_000_000 + i * 1000,
      durationSec: 20,
    })
  );

  let guestEnv = createEmptyLearningHistoryEnvelope('local');
  for (let i = 0; i < 80; i++) {
    guestEnv = appendLearningEventToEnvelope(guestEnv, {
      eventId: `ev_mp_gst_${String(i).padStart(4, '0')}`,
      contentId: '2/def-2.1',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + i * 1000,
      durationSec: 30,
    }).envelope;
  }
  let localEnvelope = saveLocalLearningHistory(guestEnv, { storage, ownerId: 'local' });
  const serverEvents = new Map<string, LearningEvent>(
    cloudEvents.map((ev) => [ev.eventId, ev])
  );

  const mockAdapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => Array.from(serverEvents.values()),
    pushPendingCloudLearningEvents: async (_targetUid, events, maxPerPass = 40) => {
      const batch = events.slice(0, maxPerPass);
      for (const ev of batch) {
        serverEvents.set(ev.eventId, ev);
      }
      return {
        syncedIds: batch.map((ev) => ev.eventId),
        permissionDenied: false,
      };
    },
    isFirestorePermissionDenied: () => false,
  };

  // Pass 1: uploads first 40 of 80 unsynced events, retaining all remaining 40
  const pass1 = await mergeAndSyncHistoryController({
    uid,
    getLatestLocalEnvelope: () => localEnvelope,
    applyLocalEnvelope: (next) => {
      localEnvelope = next;
    },
    setCloudEventsBlocked: () => {},
    isCancelled: () => false,
    loadCloudAdapter: async () => mockAdapter,
    storage,
    maxEventsPerPass: 40,
    nowMs: BASE_TS + 5_000_000,
  });
  assert.equal(pass1.syncedCount, 40);
  assert.equal(pass1.envelope.pendingUploadIds.length, 40);

  // Pass 2: uploads remaining 40 unsynced events
  const pass2 = await mergeAndSyncHistoryController({
    uid,
    getLatestLocalEnvelope: () => localEnvelope,
    applyLocalEnvelope: (next) => {
      localEnvelope = next;
    },
    setCloudEventsBlocked: () => {},
    isCancelled: () => false,
    loadCloudAdapter: async () => mockAdapter,
    storage,
    maxEventsPerPass: 40,
    nowMs: BASE_TS + 5_100_000,
  });
  assert.equal(pass2.syncedCount, 40);
  assert.deepEqual(pass2.envelope.pendingUploadIds, []);

  // Pass 3 (reload): zero uploads, exact 1x counts (1500 cloud + 80 guest)
  const pass3 = await mergeAndSyncHistoryController({
    uid,
    getLatestLocalEnvelope: () => localEnvelope,
    applyLocalEnvelope: (next) => {
      localEnvelope = next;
    },
    setCloudEventsBlocked: () => {},
    isCancelled: () => false,
    loadCloudAdapter: async () => mockAdapter,
    storage,
    maxEventsPerPass: 40,
    nowMs: BASE_TS + 5_200_000,
  });
  assert.equal(pass3.syncedCount, 0);
  const summaries = reduceEnvelopeSummaries(pass3.envelope);
  assert.equal(summaries['1/thm-1.10']?.visitCount, 1500);
  assert.equal(summaries['2/def-2.1']?.visitCount, 80);
});

test('mergeAndSyncHistoryController preserves quota-compacted unsyncedRollups without inflation across reloads', async () => {
  const uid = 'user_quota_unsynced';
  let env = createEmptyLearningHistoryEnvelope('local');
  for (let i = 0; i < 90; i++) {
    env = appendLearningEventToEnvelope(env, {
      eventId: `ev_q_gst_${String(i).padStart(4, '0')}`,
      contentId: '3/we-3.17',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + i * 1000,
      durationSec: 20,
    }).envelope;
  }

  const compacted = compactLearningEvents(env.events, env.archivedRollups, 50, {
    protectedIds: new Set(env.pendingUploadIds),
    unsyncedRollups: env.unsyncedRollups,
  });
  const retainedIds = new Set(compacted.events.map((ev) => ev.eventId));
  const quotaEnvelope: LocalLearningHistoryEnvelope = {
    schemaVersion: 1,
    ownerId: 'local',
    events: compacted.events,
    archivedRollups: compacted.archivedRollups,
    unsyncedRollups: compacted.unsyncedRollups,
    pendingUploadIds: env.pendingUploadIds.filter((id) => retainedIds.has(id)),
    lastSyncedAtMs: null,
  };

  const quotaBytes = JSON.stringify(quotaEnvelope).length;
  const storage: StorageLike = (() => {
    const map = new Map<string, string>();
    return {
      getItem: (key) => (map.has(key) ? map.get(key)! : null),
      setItem: (key, value) => {
        if (value.length > quotaBytes) {
          throw new Error('QuotaExceededError');
        }
        map.set(key, value);
      },
      removeItem: (key) => {
        map.delete(key);
      },
    };
  })();

  let localEnvelope = saveLocalLearningHistory(quotaEnvelope, { storage, ownerId: 'local' });
  const serverEvents = new Map<string, LearningEvent>();
  const mockAdapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => Array.from(serverEvents.values()),
    pushPendingCloudLearningEvents: async (_targetUid, events) => {
      for (const ev of events) {
        serverEvents.set(ev.eventId, ev);
      }
      return { syncedIds: events.map((ev) => ev.eventId), permissionDenied: false };
    },
    isFirestorePermissionDenied: () => false,
  };

  await mergeAndSyncHistoryController({
    uid,
    getLatestLocalEnvelope: () => localEnvelope,
    applyLocalEnvelope: (next) => {
      localEnvelope = next;
    },
    setCloudEventsBlocked: () => {},
    isCancelled: () => false,
    loadCloudAdapter: async () => mockAdapter,
    storage,
    maxEventsPerPass: 100,
    nowMs: BASE_TS + 2_000_000,
  });

  const reloadOutcome = await mergeAndSyncHistoryController({
    uid,
    getLatestLocalEnvelope: () => localEnvelope,
    applyLocalEnvelope: (next) => {
      localEnvelope = next;
    },
    setCloudEventsBlocked: () => {},
    isCancelled: () => false,
    loadCloudAdapter: async () => mockAdapter,
    storage,
    maxEventsPerPass: 100,
    nowMs: BASE_TS + 2_100_000,
  });

  assert.equal(reloadOutcome.syncedCount, 0);
  assert.equal(reduceEnvelopeSummaries(reloadOutcome.envelope)['3/we-3.17']?.visitCount, 90);
});

test('reconcileAuthTransitionController isolates guest, preserves pending events across offline sign-out and account switch, and imports guest once', async () => {
  const storage = createMemoryStorage();
  const alicePendingEvent = makeEvent({
    eventId: 'ev_alice_priv1',
    ownerId: 'alice',
    contentId: '1/thm-1.10',
    occurredAtMs: BASE_TS + 100,
  });
  saveLocalLearningHistory(
    {
      schemaVersion: 1,
      ownerId: 'alice',
      events: [alicePendingEvent],
      archivedRollups: {},
      unsyncedRollups: {},
      pendingUploadIds: [alicePendingEvent.eventId],
      lastSyncedAtMs: null,
    },
    { storage, ownerId: 'alice' }
  );

  // 1. Cold load before auth settles: Guest NEVER sees Alice's cached history,
  // while Alice's durable pending event stays intact in Alice's storage slot.
  const localRef = { current: createEmptyLearningHistoryEnvelope('local') };
  const applyLocal = (next: LocalLearningHistoryEnvelope) => {
    localRef.current = next;
  };
  const coldGuest = reconcileAuthTransitionController({
    prevOwnerUid: undefined,
    nextOwnerUid: undefined,
    incognito: false,
    localEnvelopeRef: localRef,
    applyLocalEnvelope: applyLocal,
    storage,
  });
  assert.equal(coldGuest.nextTrackedOwnerUid, undefined);
  assert.equal(localRef.current.events.length, 0);
  assert.deepEqual(
    loadLocalLearningHistory(storage, 'alice').pendingUploadIds,
    ['ev_alice_priv1']
  );

  // 2. Auth settles for Alice (even with profileReady: false): Alice recovers pending event
  const aliceRestored = reconcileAuthTransitionController({
    prevOwnerUid: coldGuest.nextTrackedOwnerUid,
    nextOwnerUid: 'alice',
    incognito: false,
    localEnvelopeRef: localRef,
    applyLocalEnvelope: applyLocal,
    storage,
  });
  assert.equal(aliceRestored.nextTrackedOwnerUid, 'alice');
  assert.deepEqual(
    localRef.current.events.map((ev) => ev.eventId),
    ['ev_alice_priv1']
  );
  assert.deepEqual(localRef.current.pendingUploadIds, ['ev_alice_priv1']);

  // 3. Offline sign-out (alice -> undefined): Guest sees empty, Alice's pending event is PRESERVED
  const offlineSignOut = reconcileAuthTransitionController({
    prevOwnerUid: 'alice',
    nextOwnerUid: undefined,
    incognito: false,
    localEnvelopeRef: localRef,
    applyLocalEnvelope: applyLocal,
    storage,
  });
  assert.equal(offlineSignOut.switched, true);
  assert.equal(offlineSignOut.nextTrackedOwnerUid, undefined);
  assert.equal(localRef.current.events.length, 0);
  assert.deepEqual(
    loadLocalLearningHistory(storage, 'alice').pendingUploadIds,
    ['ev_alice_priv1']
  );

  // 4. Account switch (undefined -> bob, or alice -> bob): Bob sees empty and never absorbs Alice
  const switchToBob = reconcileAuthTransitionController({
    prevOwnerUid: 'alice',
    nextOwnerUid: 'bob',
    incognito: false,
    localEnvelopeRef: localRef,
    applyLocalEnvelope: applyLocal,
    storage,
  });
  assert.equal(switchToBob.switched, true);
  assert.equal(localRef.current.ownerId, 'bob');
  assert.equal(localRef.current.events.length, 0);
  assert.deepEqual(
    loadLocalLearningHistory(storage, 'alice').pendingUploadIds,
    ['ev_alice_priv1']
  );

  // 5. Same user return (bob -> alice): Alice recovers her preserved pending events intact
  const aliceReturns = reconcileAuthTransitionController({
    prevOwnerUid: 'bob',
    nextOwnerUid: 'alice',
    incognito: false,
    localEnvelopeRef: localRef,
    applyLocalEnvelope: applyLocal,
    storage,
  });
  assert.equal(aliceReturns.switched, true);
  assert.equal(localRef.current.ownerId, 'alice');
  assert.deepEqual(
    localRef.current.events.map((ev) => ev.eventId),
    ['ev_alice_priv1']
  );
  assert.deepEqual(localRef.current.pendingUploadIds, ['ev_alice_priv1']);

  // 6. Legitimate guest history imports once on sign-in into Bob and never re-imports into Carol
  const guestRef = { current: createEmptyLearningHistoryEnvelope('local') };
  const incognitoRef = { current: createEmptyLearningHistoryEnvelope('incognito') };
  recordHistoryEvent({
    input: {
      eventId: 'ev_guest_once1',
      contentId: '3/we-3.17',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 500,
      durationSec: 45,
    },
    incognito: false,
    localOwnerUid: undefined,
    cloudSyncReady: false,
    localEnvelopeRef: guestRef,
    incognitoEnvelopeRef: incognitoRef,
    storage,
  });
  assert.ok(storage.getItem(LOCAL_LEARNING_HISTORY_GUEST_KEY) !== null);

  const bobAdoptsGuest = reconcileAuthTransitionController({
    prevOwnerUid: undefined,
    nextOwnerUid: 'bob',
    incognito: false,
    localEnvelopeRef: guestRef,
    applyLocalEnvelope: (next) => {
      guestRef.current = next;
    },
    storage,
  });
  assert.equal(bobAdoptsGuest.importedGuest, true);
  assert.deepEqual(
    guestRef.current.events.map((ev) => ev.eventId),
    ['ev_guest_once1']
  );
  assert.equal(guestRef.current.events[0]?.ownerId, 'bob');
  assert.equal(storage.getItem(LOCAL_LEARNING_HISTORY_GUEST_KEY), null);

  // Bob signs out -> Carol signs in: Guest is empty, Carol does NOT re-import ev_guest_once1
  reconcileAuthTransitionController({
    prevOwnerUid: 'bob',
    nextOwnerUid: undefined,
    incognito: false,
    localEnvelopeRef: guestRef,
    applyLocalEnvelope: (next) => {
      guestRef.current = next;
    },
    storage,
  });
  assert.deepEqual(guestRef.current.events, []);

  const carolSignIn = reconcileAuthTransitionController({
    prevOwnerUid: undefined,
    nextOwnerUid: 'carol',
    incognito: false,
    localEnvelopeRef: guestRef,
    applyLocalEnvelope: (next) => {
      guestRef.current = next;
    },
    storage,
  });
  assert.equal(carolSignIn.importedGuest, false);
  assert.deepEqual(guestRef.current.events, []);

  // 7. Entering Incognito never reads or wipes Alice's or Bob's durable storage
  const spyStorage: StorageLike = {
    getItem: () => {
      throw new Error('Incognito must not read storage');
    },
    setItem: () => {
      throw new Error('Incognito must not write storage');
    },
    removeItem: () => {
      throw new Error('Incognito must not remove storage');
    },
  };
  const enterIncog = reconcileAuthTransitionController({
    prevOwnerUid: 'alice',
    nextOwnerUid: undefined,
    incognito: true,
    localEnvelopeRef: localRef,
    applyLocalEnvelope: applyLocal,
    storage: spyStorage,
  });
  assert.equal(enterIncog.nextTrackedOwnerUid, 'alice');
  assert.deepEqual(
    loadLocalLearningHistory(storage, 'alice').pendingUploadIds,
    ['ev_alice_priv1']
  );
});

test('syncPendingHistoryQueueController scopes single flight per owner/epoch so slow user A read never blocks user B', async () => {
  const storage = createMemoryStorage();
  const aliceEnvInit = appendLearningEventToEnvelope(
    createEmptyLearningHistoryEnvelope('alice'),
    {
      eventId: 'ev_offline_a1',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 1_000,
      durationSec: 30,
    },
    { ownerId: 'alice', maxEvents: 100 }
  ).envelope;
  let aliceEnv = saveLocalLearningHistory(aliceEnvInit, { storage, ownerId: 'alice' });

  const bobEnvInit = appendLearningEventToEnvelope(
    createEmptyLearningHistoryEnvelope('bob'),
    {
      eventId: 'ev_offline_b1',
      contentId: '2/def-2.1',
      kind: 'quick_check',
      occurredAtMs: BASE_TS + 2_000,
      durationSec: 15,
      correct: true,
    },
    { ownerId: 'bob', maxEvents: 100 }
  ).envelope;
  let bobEnv = saveLocalLearningHistory(bobEnvInit, { storage, ownerId: 'bob' });

  // 1. Empty pending queue with forceRetryWhenEmpty: false skips cloud load
  const emptyResult = await syncPendingHistoryQueueController({
    uid: 'alice',
    epoch: 1,
    syncInFlightRef: { current: null },
    getLatestLocalEnvelope: () => createEmptyLearningHistoryEnvelope('alice'),
    applyLocalEnvelope: () => {},
    setCloudEventsBlocked: () => {},
    isCancelled: () => false,
    storage,
  });
  assert.equal(emptyResult.syncedCount, 0);

  // 2. Concurrent calls for same (uid, epoch) coalesce into a single flight
  let sameFlightLoadCount = 0;
  const syncInFlightRef: { current: SyncInFlightEntry | null } = { current: null };
  const aliceParams = {
    uid: 'alice',
    epoch: 1,
    syncInFlightRef,
    getLatestLocalEnvelope: () => aliceEnv,
    applyLocalEnvelope: (next: LocalLearningHistoryEnvelope) => {
      aliceEnv = next;
    },
    setCloudEventsBlocked: () => {},
    isCancelled: () => false,
    storage,
    nowMs: BASE_TS + 50_000,
    loadCloudAdapter: async (): Promise<LearningHistoryCloudAdapter> => {
      sameFlightLoadCount += 1;
      await new Promise((r) => setTimeout(r, 10));
      return {
        loadAllCloudLearningEvents: async () => [],
        pushPendingCloudLearningEvents: async (_uid, events) => ({
          syncedIds: events.map((x) => x.eventId),
          permissionDenied: false,
        }),
        isFirestorePermissionDenied: () => false,
      };
    },
  };

  const [resA1, resA2] = await Promise.all([
    syncPendingHistoryQueueController(aliceParams),
    syncPendingHistoryQueueController(aliceParams),
  ]);
  assert.equal(sameFlightLoadCount, 1);
  assert.equal(resA1.syncedCount, 1);
  assert.equal(resA2.syncedCount, 1);
  assert.deepEqual(aliceEnv.pendingUploadIds, []);
  assert.equal(syncInFlightRef.current, null);

  // 3. Slow read on User A (epoch 2) -> switch to User B (epoch 3):
  // User B must immediately read Bob's Firestore without waiting for slow A,
  // and slow A settling later must never overwrite Bob or clear Bob's flight.
  let resolveSlowAlice!: (events: LearningEvent[]) => void;
  const slowAliceGate = new Promise<LearningEvent[]>((resolve) => {
    resolveSlowAlice = resolve;
  });

  let activeEpoch = 2;
  let activeUid = 'alice';
  let bobCloudReadStarted = false;
  let bobBlocked = false;

  const aliceSlowPromise = syncPendingHistoryQueueController({
    uid: 'alice',
    epoch: 2,
    syncInFlightRef,
    forceRetryWhenEmpty: true,
    getLatestLocalEnvelope: () => aliceEnv,
    applyLocalEnvelope: (next) => {
      // Must never be called for stale Alice into Bob
      if (activeUid !== 'alice') {
        throw new Error('Stale Alice callback mutated active state');
      }
      aliceEnv = next;
    },
    setCloudEventsBlocked: (blocked) => {
      if (activeUid !== 'alice') {
        throw new Error('Stale Alice callback set cloudEventsBlocked on Bob');
      }
      void blocked;
    },
    isCancelled: () => activeEpoch !== 2 || activeUid !== 'alice',
    storage,
    loadCloudAdapter: async () => ({
      loadAllCloudLearningEvents: async () => slowAliceGate,
      pushPendingCloudLearningEvents: async () => ({ syncedIds: [], permissionDenied: false }),
      isFirestorePermissionDenied: () => false,
    }),
  });

  // Yield microtask so Alice's flight is actively waiting inside loadAllCloudLearningEvents
  await new Promise((r) => setTimeout(r, 5));

  // Switch to Bob (epoch 3) while Alice is still hanging
  activeEpoch = 3;
  activeUid = 'bob';

  const bobOutcome = await syncPendingHistoryQueueController({
    uid: 'bob',
    epoch: 3,
    syncInFlightRef,
    forceRetryWhenEmpty: true,
    getLatestLocalEnvelope: () => bobEnv,
    applyLocalEnvelope: (next) => {
      bobEnv = next;
    },
    setCloudEventsBlocked: (blocked) => {
      bobBlocked = blocked;
    },
    isCancelled: () => activeEpoch !== 3 || activeUid !== 'bob',
    storage,
    nowMs: BASE_TS + 60_000,
    loadCloudAdapter: async () => ({
      loadAllCloudLearningEvents: async () => {
        bobCloudReadStarted = true;
        return [
          makeEvent({
            eventId: 'ev_bob_cloud1',
            ownerId: 'bob',
            contentId: '4/thm-4.2',
            occurredAtMs: BASE_TS + 3000,
          }),
        ];
      },
      pushPendingCloudLearningEvents: async (_uid, events) => ({
        syncedIds: events.map((x) => x.eventId),
        permissionDenied: false,
      }),
      isFirestorePermissionDenied: () => false,
    }),
  });

  assert.equal(bobCloudReadStarted, true);
  assert.equal(bobOutcome.cancelled, false);
  assert.equal(bobOutcome.syncedCount, 1);
  assert.equal(bobBlocked, false);
  assert.deepEqual(
    bobEnv.events.map((ev) => ev.eventId),
    ['ev_offline_b1', 'ev_bob_cloud1']
  );
  assert.deepEqual(bobEnv.pendingUploadIds, []);

  // Now release slow Alice: must cancel cleanly without throwing or poisoning Bob
  resolveSlowAlice([
    makeEvent({
      eventId: 'ev_alice_late',
      ownerId: 'alice',
      occurredAtMs: BASE_TS + 4000,
    }),
  ]);
  const slowAliceOutcome = await aliceSlowPromise;
  assert.equal(slowAliceOutcome.cancelled, true);
  assert.equal(slowAliceOutcome.syncedCount, 0);
  assert.deepEqual(
    loadLocalLearningHistory(storage, 'bob').events.map((ev) => ev.eventId),
    ['ev_offline_b1', 'ev_bob_cloud1']
  );
  assert.equal(
    loadLocalLearningHistory(storage, 'alice').events.some((ev) => ev.eventId === 'ev_alice_late'),
    false
  );
});

test('advanceSyncBusyFlight and releaseSyncBusyFlight isolate busy state across owner and epoch transitions', () => {
  // Alice starts flight in epoch 1 (plus a coalesced syncNow in epoch 1)
  let busy = advanceSyncBusyFlight(null, 'alice', 1);
  busy = advanceSyncBusyFlight(busy, 'alice', 1);
  assert.deepEqual(busy, { uid: 'alice', epoch: 1, count: 2 });

  // Switching to Bob in epoch 2 replaces busy state cleanly for Bob
  const bobBusy = advanceSyncBusyFlight(busy, 'bob', 2);
  assert.deepEqual(bobBusy, { uid: 'bob', epoch: 2, count: 1 });

  // Stale Alice epoch 1 release cannot clear Bob epoch 2 busy state
  assert.deepEqual(releaseSyncBusyFlight(bobBusy, 'alice', 1), {
    uid: 'bob',
    epoch: 2,
    count: 1,
  });

  // Returning to Alice in epoch 3 cannot be cleared by stale Alice epoch 1
  const aliceEpoch3 = advanceSyncBusyFlight(null, 'alice', 3);
  assert.deepEqual(releaseSyncBusyFlight(aliceEpoch3, 'alice', 1), {
    uid: 'alice',
    epoch: 3,
    count: 1,
  });

  // Matching (uid, epoch) release clears busy cleanly when count reaches 0
  assert.equal(releaseSyncBusyFlight(aliceEpoch3, 'alice', 3), null);
});

test('computeLearningHistoryStats and resolveLearningHistoryRenderState isolate optional syncError across owners', () => {
  const env = createEmptyLearningHistoryEnvelope('alice');
  const summaries = reduceEnvelopeSummaries(env);

  const withoutSyncError = computeLearningHistoryStats(env, summaries, false);
  assert.equal('syncError' in withoutSyncError, false);

  const withSyncError = computeLearningHistoryStats(env, summaries, false, true);
  assert.equal(withSyncError.syncError, true);
  assert.equal(withSyncError.cloudEventsBlocked, false);

  const bobView = resolveLearningHistoryRenderState({
    userUid: 'bob',
    profileReady: true,
    incognito: false,
    localEnvelope: env,
    incognitoEnvelope: createEmptyLearningHistoryEnvelope('incognito'),
    blockedCloudUid: 'alice',
    syncBusy: null,
    syncErrorUid: 'alice',
    storage: createMemoryStorage(),
  });
  assert.equal(bobView.syncError, false);
  assert.equal(bobView.cloudEventsBlocked, false);

  const alicePreProfile = resolveLearningHistoryRenderState({
    userUid: 'alice',
    profileReady: false,
    incognito: false,
    localEnvelope: env,
    incognitoEnvelope: createEmptyLearningHistoryEnvelope('incognito'),
    blockedCloudUid: null,
    syncBusy: null,
    syncErrorUid: 'alice',
    storage: createMemoryStorage(),
  });
  assert.equal(alicePreProfile.syncError, false);

  const aliceReady = resolveLearningHistoryRenderState({
    userUid: 'alice',
    profileReady: true,
    incognito: false,
    localEnvelope: env,
    incognitoEnvelope: createEmptyLearningHistoryEnvelope('incognito'),
    blockedCloudUid: null,
    syncBusy: null,
    syncErrorUid: 'alice',
    storage: createMemoryStorage(),
  });
  assert.equal(aliceReady.syncError, true);
});

test('syncPendingHistoryQueueController drains >40 pending events in bounded batches and stops on zero progress or permission denial', async () => {
  const storage = createMemoryStorage();
  const uid = 'user_drain_ctrl';
  let env = createEmptyLearningHistoryEnvelope(uid);
  for (let i = 0; i < 95; i++) {
    env = appendLearningEventToEnvelope(
      env,
      {
        eventId: `ev_ctrl_${String(i).padStart(4, '0')}`,
        contentId: '1/thm-1.10',
        kind: 'study_visit',
        occurredAtMs: BASE_TS + i * 1000,
        durationSec: 20,
      },
      { ownerId: uid }
    ).envelope;
  }
  let localEnv = saveLocalLearningHistory(env, { storage, ownerId: uid });
  const batchSizes: number[] = [];
  const syncInFlightRef: { current: SyncInFlightEntry | null } = { current: null };

  const drained = await syncPendingHistoryQueueController({
    uid,
    epoch: 1,
    syncInFlightRef,
    hydrate: true,
    forceRetryWhenEmpty: true,
    drainAllBatches: true,
    getLatestLocalEnvelope: () => localEnv,
    applyLocalEnvelope: (next) => {
      localEnv = next;
    },
    setCloudEventsBlocked: () => {},
    isCancelled: () => false,
    storage,
    nowMs: BASE_TS + 200_000,
    loadCloudAdapter: async () => ({
      loadAllCloudLearningEvents: async () => [],
      pushPendingCloudLearningEvents: async (_u, events, maxPerPass = 40) => {
        const batch = events.slice(0, maxPerPass);
        batchSizes.push(batch.length);
        return {
          syncedIds: batch.map((e) => e.eventId),
          permissionDenied: false,
        };
      },
      isFirestorePermissionDenied: () => false,
    }),
  });

  assert.deepEqual(batchSizes, [40, 40, 15]);
  assert.equal(drained.syncedCount, 95);
  assert.equal(drained.transientError, false);
  assert.deepEqual(localEnv.pendingUploadIds, []);

  // Zero progress must terminate immediately without an infinite loop
  let stalledEnv = createEmptyLearningHistoryEnvelope(uid);
  for (let i = 0; i < 50; i++) {
    stalledEnv = appendLearningEventToEnvelope(
      stalledEnv,
      {
        eventId: `ev_zero_${String(i).padStart(4, '0')}`,
        contentId: '2/def-2.1',
        kind: 'study_visit',
        occurredAtMs: BASE_TS + i * 1000,
        durationSec: 20,
      },
      { ownerId: uid }
    ).envelope;
  }
  let zeroProgressCalls = 0;
  const zeroOutcome = await syncPendingHistoryQueueController({
    uid,
    epoch: 2,
    syncInFlightRef,
    hydrate: false,
    drainAllBatches: true,
    getLatestLocalEnvelope: () => stalledEnv,
    applyLocalEnvelope: (next) => {
      stalledEnv = next;
    },
    setCloudEventsBlocked: () => {},
    isCancelled: () => false,
    storage,
    loadCloudAdapter: async () => ({
      loadAllCloudLearningEvents: async () => [],
      pushPendingCloudLearningEvents: async () => {
        zeroProgressCalls += 1;
        return { syncedIds: [], permissionDenied: false };
      },
      isFirestorePermissionDenied: () => false,
    }),
  });
  assert.equal(zeroProgressCalls, 1);
  assert.equal(zeroOutcome.syncedCount, 0);
  assert.equal(zeroOutcome.transientError, true);
  assert.equal(stalledEnv.pendingUploadIds.length, 50);

  // Permission denial stops draining immediately
  let blockedCalls = 0;
  let blockedFlag = false;
  const blockedOutcome = await syncPendingHistoryQueueController({
    uid,
    epoch: 3,
    syncInFlightRef,
    hydrate: false,
    drainAllBatches: true,
    getLatestLocalEnvelope: () => stalledEnv,
    applyLocalEnvelope: (next) => {
      stalledEnv = next;
    },
    setCloudEventsBlocked: (blocked) => {
      blockedFlag = blocked;
    },
    isCancelled: () => false,
    storage,
    loadCloudAdapter: async () => ({
      loadAllCloudLearningEvents: async () => [],
      pushPendingCloudLearningEvents: async (_u, events) => {
        blockedCalls += 1;
        return {
          syncedIds: [events[0].eventId],
          permissionDenied: true,
        };
      },
      isFirestorePermissionDenied: () => true,
    }),
  });
  assert.equal(blockedCalls, 1);
  assert.equal(blockedFlag, true);
  assert.equal(blockedOutcome.cloudEventsBlocked, true);
  assert.equal(blockedOutcome.syncedCount, 1);
  assert.equal(stalledEnv.pendingUploadIds.length, 49);
});
