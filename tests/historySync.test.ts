import assert from 'node:assert/strict';
import test from 'node:test';
import type { ContentId } from '../src/data/contentIdentity';
import {
  appendLearningEventToEnvelope,
  createEmptyLearningHistoryEnvelope,
  MAX_LOCAL_LEARNING_EVENTS,
  mergeLearningHistories,
  type LearningEvent,
  type LocalLearningHistoryEnvelope,
} from '../src/engine/learningHistory';
import {
  syncPendingHistoryQueueController,
  useLearningHistory,
  type LearningHistoryCloudAdapter,
  type UseLearningHistoryOptions,
} from '../src/hooks/useLearningHistory';
import {
  readPaginatedLearningEvents,
  type LearningEventDocSnapshotLike,
  type LearningEventsPageLike,
} from '../src/lib/firestoreLearningHistory';
import {
  loadLocalLearningHistory,
  LOCAL_LEARNING_HISTORY_GUEST_KEY,
  saveLocalLearningHistory,
} from '../src/lib/localLearningStore';
import { toSafeItemKey } from '../src/lib/studyValidation';
import { hookHarness, memoryStorage } from './helpers/hookHarness';

const BASE_TS = new Date(2026, 2, 10, 12, 0, 0, 0).getTime();

function makeEvent(
  overrides: Partial<LearningEvent> & { eventId: string; contentId?: ContentId }
): LearningEvent {
  const contentId = (overrides.contentId ?? '1/thm-1.10') as ContentId;
  const slashIdx = contentId.indexOf('/');
  const chapter = overrides.chapter ?? Number(contentId.slice(0, slashIdx));
  const localId = contentId.slice(slashIdx + 1);
  return {
    schemaVersion: 1,
    ownerId: 'alice',
    contentId,
    itemKey: toSafeItemKey(chapter, localId),
    chapter,
    kind: 'study_visit',
    occurredAtMs: BASE_TS,
    durationSec: 25,
    ...overrides,
  };
}

function makeDocSnap(
  event: LearningEvent,
  metadata?: { fromCache?: boolean; hasPendingWrites?: boolean }
): LearningEventDocSnapshotLike {
  return {
    id: event.eventId,
    metadata,
    data: () => ({ ...event }),
  };
}

async function flushAsync(
  app: { update: (cb: () => void | Promise<void>) => Promise<void> },
  waitMs = 15
): Promise<void> {
  await app.update(async () => {
    await new Promise((resolve) => setTimeout(resolve, waitMs));
  });
}

async function waitUntil(
  app: { update: (cb: () => void | Promise<void>) => Promise<void> },
  predicate: () => boolean,
  label: string,
  timeoutMs = 1500
): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (!predicate()) {
    if (Date.now() >= deadline) {
      assert.fail(`Timed out waiting for: ${label}`);
    }
    await flushAsync(app, 5);
  }
}

function create1622SyncedEnvelope(uid: string): {
  cloudEvents: LearningEvent[];
  localEnvelope: LocalLearningHistoryEnvelope;
} {
  const cloudEvents: LearningEvent[] = Array.from({ length: 1622 }, (_, i) =>
    makeEvent({
      eventId: `ev_hist_${String(i).padStart(4, '0')}`,
      ownerId: uid,
      contentId: i % 2 === 0 ? '1/thm-1.10' : '2/def-2.1',
      occurredAtMs: BASE_TS + i * 1000,
      durationSec: 20,
    })
  );
  const merged = mergeLearningHistories(
    createEmptyLearningHistoryEnvelope(uid),
    cloudEvents,
    { ownerId: uid, maxEvents: MAX_LOCAL_LEARNING_EVENTS, nowMs: BASE_TS + 2_000_000 }
  ).merged;
  return { cloudEvents, localEnvelope: merged };
}

test('readPaginatedLearningEvents enforces server-confirmed snapshots on every page and rejects cache or pending writes', async () => {
  const uid = 'alice';
  const totalEvents = 250;
  const allEvents = Array.from({ length: totalEvents }, (_, i) =>
    makeEvent({
      eventId: `ev_page_${String(i).padStart(4, '0')}`,
      ownerId: uid,
      occurredAtMs: BASE_TS + (totalEvents - i) * 1000,
    })
  );

  const pageFromRange = (
    start: number,
    end: number,
    metadata?: { fromCache?: boolean; hasPendingWrites?: boolean },
    docOverride?: (idx: number) => { fromCache?: boolean; hasPendingWrites?: boolean } | undefined
  ): LearningEventsPageLike => {
    const docs = allEvents.slice(start, end).map((ev, offset) =>
      makeDocSnap(ev, docOverride ? docOverride(start + offset) : undefined)
    );
    return {
      docs,
      size: docs.length,
      metadata: metadata ?? { fromCache: false, hasPendingWrites: false },
    };
  };

  // Multi-page server-confirmed read (100 + 100 + 50) succeeds and sorts canonically
  let pageCalls = 0;
  const okResult = await readPaginatedLearningEvents(async (cursor) => {
    pageCalls += 1;
    if (!cursor) return pageFromRange(0, 100);
    if (cursor.id === 'ev_page_0099') return pageFromRange(100, 200);
    return pageFromRange(200, 250);
  }, uid);
  assert.equal(pageCalls, 3);
  assert.equal(okResult.length, 250);
  assert.equal(okResult[0].eventId, 'ev_page_0249');
  assert.equal(okResult[249].eventId, 'ev_page_0000');

  // Rejects page 1 fromCache: true
  await assert.rejects(
    () =>
      readPaginatedLearningEvents(
        async () => pageFromRange(0, 5, { fromCache: true, hasPendingWrites: false }),
        uid
      ),
    /unconfirmed cache or pending-writes/
  );

  // Rejects page 2 fromCache: true (never returns partial page 1!)
  await assert.rejects(
    () =>
      readPaginatedLearningEvents(async (cursor) => {
        if (!cursor) return pageFromRange(0, 100);
        return pageFromRange(100, 150, { fromCache: true, hasPendingWrites: false });
      }, uid),
    /unconfirmed cache or pending-writes/
  );

  // Rejects page 2 hasPendingWrites: true
  await assert.rejects(
    () =>
      readPaginatedLearningEvents(async (cursor) => {
        if (!cursor) return pageFromRange(0, 100);
        return pageFromRange(100, 120, { fromCache: false, hasPendingWrites: true });
      }, uid),
    /unconfirmed cache or pending-writes/
  );

  // Rejects individual doc with fromCache or hasPendingWrites even if page metadata claims server
  await assert.rejects(
    () =>
      readPaginatedLearningEvents(
        async () =>
          pageFromRange(0, 10, { fromCache: false, hasPendingWrites: false }, (idx) =>
            idx === 7 ? { fromCache: true, hasPendingWrites: false } : undefined
          ),
        uid
      ),
    /unconfirmed cache or pending-writes/
  );

  // Rejects mid-pagination thrown error without returning partial results
  await assert.rejects(
    () =>
      readPaginatedLearningEvents(async (cursor) => {
        if (!cursor) return pageFromRange(0, 100);
        throw new Error('Failed to get documents from server.');
      }, uid),
    /Failed to get documents from server/
  );
});

test('failed/cache-rejected read never destroys 1622->1500 history or creates false pending, and recovers on manual retry', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_1622';
  const { cloudEvents, localEnvelope } = create1622SyncedEnvelope(uid);
  saveLocalLearningHistory(localEnvelope, { storage, ownerId: uid });

  let readShouldFail = true;
  let readAttempts = 0;
  let pushCalls = 0;

  const adapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => {
      readAttempts += 1;
      if (readShouldFail) {
        throw new Error('Firestore learningEvents read returned an unconfirmed cache or pending-writes snapshot.');
      }
      return cloudEvents;
    },
    pushPendingCloudLearningEvents: async () => {
      pushCalls += 1;
      return { syncedIds: [], permissionDenied: false };
    },
    isFirestorePermissionDenied: () => false,
  };

  const app = hookHarness(
    t,
    (props: UseLearningHistoryOptions) => useLearningHistory(props),
    storage
  );

  await app.render({
    userUid: uid,
    profileReady: true,
    incognito: false,
    loadCloudAdapter: async () => adapter,
    retryDelaysMs: [5, 10],
  });

  await waitUntil(app, () => app.current.stats.syncError === true, 'bounded retries exhausted');

  // Bounded retries ran (initial + 2 retries = 3), zero pushes, zero cloudEventsBlocked
  assert.equal(readAttempts, 3);
  assert.equal(pushCalls, 0);
  assert.equal(app.current.cloudEventsBlocked, false);
  assert.equal(app.current.stats.cloudEventsBlocked, false);
  assert.equal(app.current.stats.syncError, true);
  assert.equal(app.current.isSyncing, false);

  // Archived 122 + retained 1500 preserved intact with zero false pending uploads
  assert.equal(app.current.stats.eventCount, 1500);
  assert.equal(app.current.stats.archivedCount, 122);
  assert.equal(app.current.stats.pendingSyncCount, 0);

  // Recover server read and verify explicit manual syncNow resolves syncError and preserves 1622 total
  readShouldFail = false;
  let synced = -1;
  await app.update(async () => {
    synced = await app.current.syncNow();
  });

  assert.equal(synced, 0);
  assert.equal(app.current.stats.syncError, false);
  assert.equal(app.current.stats.eventCount, 1500);
  assert.equal(app.current.stats.archivedCount, 122);
  assert.equal(app.current.stats.pendingSyncCount, 0);
  assert.equal(app.current.isSyncing, false);
});

test('drains >40 pending events automatically in bounded batches with continuation and preserves archived counts', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_over40';

  // Seed 1500 cloud events and 95 pending local guest events (total 1595 -> 1500 retained + 95 archived)
  const cloudEvents: LearningEvent[] = Array.from({ length: 1500 }, (_, i) =>
    makeEvent({
      eventId: `ev_ov_cld_${String(i).padStart(4, '0')}`,
      ownerId: uid,
      contentId: '1/thm-1.10',
      occurredAtMs: BASE_TS + 1_000_000 + i * 1000,
    })
  );

  let guestEnv = createEmptyLearningHistoryEnvelope('local');
  for (let i = 0; i < 95; i++) {
    guestEnv = appendLearningEventToEnvelope(guestEnv, {
      eventId: `ev_ov_gst_${String(i).padStart(4, '0')}`,
      contentId: '2/def-2.1',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + i * 1000,
      durationSec: 15,
    }).envelope;
  }
  saveLocalLearningHistory(guestEnv, { storage, ownerId: 'local' });

  const serverEvents = new Map<string, LearningEvent>(cloudEvents.map((e) => [e.eventId, e]));
  const batchSizes: number[] = [];
  const toasts: string[] = [];

  const adapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => Array.from(serverEvents.values()),
    pushPendingCloudLearningEvents: async (_u, events, maxPerPass = 40) => {
      assert.ok(events.length <= 40, `Batch exceeded 40: ${events.length}`);
      const batch = events.slice(0, maxPerPass);
      batchSizes.push(batch.length);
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

  const app = hookHarness(
    t,
    (props: UseLearningHistoryOptions) => useLearningHistory(props),
    storage
  );

  await app.render({
    userUid: uid,
    profileReady: true,
    incognito: false,
    showToast: (msg) => toasts.push(msg),
    loadCloudAdapter: async () => adapter,
  });

  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.stats.pendingSyncCount === 0,
    'automatic >40 drain completion'
  );

  assert.deepEqual(batchSizes, [40, 40, 15]);
  assert.equal(serverEvents.size, 1595);
  assert.equal(app.current.stats.eventCount, 1500);
  assert.equal(app.current.stats.archivedCount, 95);
  assert.equal(app.current.stats.pendingSyncCount, 0);
  assert.equal(app.current.stats.syncError, false);
  assert.deepEqual(toasts, ['Synced 95 learning events to cloud']);
  assert.equal(storage.getItem(LOCAL_LEARNING_HISTORY_GUEST_KEY), null);
});

test('ignores acknowledgements for unsent events, bounds one-pass requests and rejects foreign reads', async () => {
  const events = ['ev_ack_001', 'ev_ack_002'].map((eventId) => makeEvent({ eventId }));
  let local = {
    ...createEmptyLearningHistoryEnvelope('alice'),
    events, pendingUploadIds: events.map((e) => e.eventId),
  };
  let pushed = 0;
  const adapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => [makeEvent({ eventId: 'ev_foreign_1', ownerId: 'bob' })],
    pushPendingCloudLearningEvents: async (_uid, batch) => {
      pushed++;
      assert.deepEqual(batch.map((ev) => ev.eventId), ['ev_ack_001']);
      return { syncedIds: ['ev_ack_001', 'ev_ack_001', 'ev_ack_002'], permissionDenied: false };
    },
    isFirestorePermissionDenied: () => false,
  };
  const options = {
    uid: 'alice', maxEventsPerPass: 1, drainAllBatches: false,
    syncInFlightRef: { current: null }, storage: memoryStorage(),
    isCancelled: () => false, setCloudEventsBlocked: () => {},
    getLatestLocalEnvelope: () => local,
    applyLocalEnvelope: (next: LocalLearningHistoryEnvelope) => { local = next; },
    loadCloudAdapter: async () => adapter,
  };
  const rejectedRead = await syncPendingHistoryQueueController(options);
  assert.equal(rejectedRead.transientError, true);
  assert.deepEqual(local.events, events);
  assert.equal(pushed, 0);
  const uploaded = await syncPendingHistoryQueueController({ ...options, hydrate: false });
  assert.equal(pushed, 1);
  assert.equal(uploaded.syncedCount, 1);
  assert.deepEqual(local.pendingUploadIds, ['ev_ack_002']);
});

test('drains other history events before retrying one partial failure twice', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_partial';
  let env = createEmptyLearningHistoryEnvelope(uid);
  for (let i = 0; i < 65; i++) {
    env = appendLearningEventToEnvelope(
      env,
      {
        eventId: `ev_pf_${String(i).padStart(4, '0')}`,
        contentId: '1/thm-1.10',
        kind: 'study_visit',
        occurredAtMs: BASE_TS + i * 1000,
        durationSec: 20,
      },
      { ownerId: uid }
    ).envelope;
  }
  saveLocalLearningHistory(env, { storage, ownerId: uid });

  let failCount = 0;
  const serverIds = new Set<string>();
  const batches: number[] = [];

  const adapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => [],
    pushPendingCloudLearningEvents: async (_u, events, maxPerPass = 40) => {
      const batch = events.slice(0, maxPerPass);
      batches.push(batch.length);
      const syncedIds: string[] = [];
      for (const ev of batch) {
        if (ev.eventId === 'ev_pf_0005' && failCount < 2) {
          failCount += 1;
          continue;
        }
        serverIds.add(ev.eventId);
        syncedIds.push(ev.eventId);
      }
      return { syncedIds, permissionDenied: false };
    },
    isFirestorePermissionDenied: () => false,
  };

  const app = hookHarness(
    t,
    (props: UseLearningHistoryOptions) => useLearningHistory(props),
    storage
  );

  await app.render({
    userUid: uid,
    profileReady: true,
    incognito: false,
    loadCloudAdapter: async () => adapter,
    retryDelaysMs: [10, 20],
  });

  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.stats.pendingSyncCount === 0,
    'partial failure retry resolution'
  );

  assert.equal(serverIds.size, 65);
  assert.deepEqual(batches, [40, 25, 1, 1]);
  assert.equal(failCount, 2);
  assert.equal(app.current.stats.syncError, false);
  assert.equal(app.current.stats.cloudEventsBlocked, false);
});

test('zero-progress history uploads stop after bounded retries and support a manual retry', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_zero_prog';
  let env = createEmptyLearningHistoryEnvelope(uid);
  for (let i = 0; i < 45; i++) {
    env = appendLearningEventToEnvelope(
      env,
      {
        eventId: `ev_zp_${String(i).padStart(4, '0')}`,
        contentId: '3/we-3.17',
        kind: 'study_visit',
        occurredAtMs: BASE_TS + i * 1000,
        durationSec: 20,
      },
      { ownerId: uid }
    ).envelope;
  }
  saveLocalLearningHistory(env, { storage, ownerId: uid });

  let allowPush = false;
  let pushAttempts = 0;
  const adapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => [],
    pushPendingCloudLearningEvents: async (_u, events, maxPerPass = 40) => {
      pushAttempts += 1;
      if (!allowPush) {
        return { syncedIds: [], permissionDenied: false };
      }
      return {
        syncedIds: events.slice(0, maxPerPass).map((ev) => ev.eventId),
        permissionDenied: false,
      };
    },
    isFirestorePermissionDenied: () => false,
  };

  const app = hookHarness(
    t,
    (props: UseLearningHistoryOptions) => useLearningHistory(props),
    storage
  );

  await app.render({
    userUid: uid,
    profileReady: true,
    incognito: false,
    loadCloudAdapter: async () => adapter,
    retryDelaysMs: [5, 10],
  });

  await waitUntil(app, () => app.current.stats.syncError === true, 'zero progress bounded stop');
  assert.equal(pushAttempts, 3);
  assert.equal(app.current.stats.pendingSyncCount, 45);
  assert.equal(app.current.stats.cloudEventsBlocked, false);

  // Extra wait proves no runaway timer loop
  await flushAsync(app, 25);
  assert.equal(pushAttempts, 3);

  // Manual syncNow succeeds once backend recovers
  allowPush = true;
  let synced = 0;
  await app.update(async () => {
    synced = await app.current.syncNow();
  });
  assert.equal(synced, 45);
  assert.equal(app.current.stats.pendingSyncCount, 0);
  assert.equal(app.current.stats.syncError, false);
});

test('permission denial stops history retries until the learner explicitly requests sync', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_perm';
  let env = createEmptyLearningHistoryEnvelope(uid);
  for (let i = 0; i < 45; i++) {
    env = appendLearningEventToEnvelope(
      env,
      {
        eventId: `ev_perm_${String(i).padStart(4, '0')}`,
        contentId: '4/thm-4.2',
        kind: 'study_visit',
        occurredAtMs: BASE_TS + i * 1000,
        durationSec: 20,
      },
      { ownerId: uid }
    ).envelope;
  }
  saveLocalLearningHistory(env, { storage, ownerId: uid });

  let denyWrites = true;
  let pushCalls = 0;
  const accepted = new Map<string, LearningEvent>();
  const adapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => [...accepted.values()],
    pushPendingCloudLearningEvents: async (_u, events, maxPerPass = 40) => {
      pushCalls += 1;
      for (const ev of events.slice(0, denyWrites ? 1 : maxPerPass)) accepted.set(ev.eventId, ev);
      if (denyWrites) {
        return { syncedIds: [events[0].eventId], permissionDenied: true };
      }
      return {
        syncedIds: events.slice(0, maxPerPass).map((ev) => ev.eventId),
        permissionDenied: false,
      };
    },
    isFirestorePermissionDenied: () => denyWrites,
  };

  const app = hookHarness(
    t,
    (props: UseLearningHistoryOptions) => useLearningHistory(props),
    storage
  );

  await app.render({
    userUid: uid,
    profileReady: true,
    incognito: false,
    loadCloudAdapter: async () => adapter,
    retryDelaysMs: [5, 10],
  });

  await waitUntil(app, () => app.current.cloudEventsBlocked === true, 'permission block detected');
  await flushAsync(app, 25);
  assert.equal(pushCalls, 1);
  assert.equal(app.current.stats.cloudEventsBlocked, true);
  assert.equal(app.current.stats.syncError, false);
  assert.equal(app.current.stats.pendingSyncCount, 44);

  denyWrites = false;
  let manualSynced = 0;
  await app.update(async () => {
    manualSynced = await app.current.syncNow();
  });
  assert.equal(manualSynced, 44);
  assert.equal(accepted.size, 45);
  assert.equal(app.current.cloudEventsBlocked, false);
  assert.equal(app.current.stats.cloudEventsBlocked, false);
  assert.equal(app.current.stats.pendingSyncCount, 0);
  assert.equal(app.current.stats.syncError, false);
});

test('enforces single-flight across auto, manual syncNow, online/visibility, and concurrent/mid-flight recordEvent triggers without duplicate uploads', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_single_flight';

  let releaseRead!: () => void;
  const readGate = new Promise<void>((resolve) => {
    releaseRead = resolve;
  });

  let readCalls = 0;
  let activePushCount = 0;
  let maxConcurrentPushes = 0;
  const uploadedIds: string[] = [];

  const adapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => {
      readCalls += 1;
      if (readCalls === 1) {
        await readGate;
      }
      return [];
    },
    pushPendingCloudLearningEvents: async (_u, events) => {
      activePushCount += 1;
      maxConcurrentPushes = Math.max(maxConcurrentPushes, activePushCount);
      await new Promise((resolve) => setTimeout(resolve, 10));
      for (const ev of events) {
        uploadedIds.push(ev.eventId);
      }
      activePushCount -= 1;
      return {
        syncedIds: events.map((ev) => ev.eventId),
        permissionDenied: false,
      };
    },
    isFirestorePermissionDenied: () => false,
  };

  const app = hookHarness(
    t,
    (props: UseLearningHistoryOptions) => useLearningHistory(props),
    storage
  );

  await app.render({
    userUid: uid,
    profileReady: true,
    incognito: false,
    loadCloudAdapter: async () => adapter,
  });

  await waitUntil(app, () => readCalls === 1 && app.current.isSyncing, 'initial flight active');

  // Trigger manual syncNow twice, online, visibilitychange, and two recordEvent calls while initial read is in flight
  let manualPromise1!: Promise<number>;
  let manualPromise2!: Promise<number>;
  await app.update(() => {
    manualPromise1 = app.current.syncNow();
    manualPromise2 = app.current.syncNow();
    app.win.dispatchEvent(new Event('online'));
    app.doc.dispatchEvent(new Event('visibilitychange'));
    app.current.recordEvent({
      eventId: 'ev_mid_0001',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 1000,
      durationSec: 20,
    });
    app.current.recordEvent({
      eventId: 'ev_mid_0002',
      contentId: '2/def-2.1',
      kind: 'quick_check',
      occurredAtMs: BASE_TS + 2000,
      durationSec: 10,
      correct: true,
    });
  });

  assert.equal(readCalls, 1);

  let res1 = 0, res2 = 0;
  await app.update(async () => {
    releaseRead();
    [res1, res2] = await Promise.all([manualPromise1, manualPromise2]);
  });
  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.stats.pendingSyncCount === 0,
    'coalesced single flight finished'
  );

  assert.equal(readCalls, 1);
  assert.equal(res1, 2);
  assert.equal(res2, 2);
  assert.equal(maxConcurrentPushes, 1);
  assert.deepEqual([...uploadedIds].sort(), ['ev_mid_0001', 'ev_mid_0002']);

  // Post-hydration concurrent rapid edits + mid-flight edit deduplicate without extra cloud reads
  const pushCallsBeforeRapid = uploadedIds.length;
  await app.update(() => {
    app.current.recordEvent({
      eventId: 'ev_post_0001',
      contentId: '3/we-3.17',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 3000,
      durationSec: 30,
    });
    app.current.recordEvent({
      eventId: 'ev_post_0002',
      contentId: '3/we-3.17',
      kind: 'self_rating',
      occurredAtMs: BASE_TS + 4000,
      durationSec: 5,
      confidence: 3,
    });
  });

  // Record another event mid-push
  await flushAsync(app, 2);
  await app.update(() => {
    app.current.recordEvent({
      eventId: 'ev_post_0003',
      contentId: '4/thm-4.2',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 5000,
      durationSec: 25,
    });
  });

  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.stats.pendingSyncCount === 0,
    'post-hydration rapid events drained'
  );

  assert.equal(readCalls, 1);
  assert.equal(maxConcurrentPushes, 1);
  assert.deepEqual(uploadedIds.slice(pushCallsBeforeRapid).sort(), [
    'ev_post_0001',
    'ev_post_0002',
    'ev_post_0003',
  ]);
});

test('recovers missed cloud hydration on reconnect after empty offline bootstrap even with zero local queue', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_offline_boot';
  const { cloudEvents } = create1622SyncedEnvelope(uid);
  let readCalls = 0;

  const adapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => {
      readCalls += 1;
      return cloudEvents;
    },
    pushPendingCloudLearningEvents: async () => ({ syncedIds: [], permissionDenied: false }),
    isFirestorePermissionDenied: () => false,
  };

  const app = hookHarness(
    t,
    (props: UseLearningHistoryOptions) => useLearningHistory(props),
    storage
  );
  app.online.onLine = false;

  await app.render({
    userUid: uid,
    profileReady: true,
    incognito: false,
    loadCloudAdapter: async () => adapter,
  });
  await flushAsync(app, 20);

  assert.equal(readCalls, 0);
  assert.equal(app.current.isSyncing, false);
  assert.equal(app.current.stats.eventCount, 0);
  assert.equal(app.current.stats.pendingSyncCount, 0);
  assert.equal(app.current.stats.syncError, false);

  // Reconnect online with zero local pending queue -> hydrates full 1622 cloud history
  app.online.onLine = true;
  await app.update(() => {
    app.win.dispatchEvent(new Event('online'));
  });

  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.stats.eventCount === 1500,
    'empty offline bootstrap recovered on online event'
  );

  assert.equal(readCalls, 1);
  assert.equal(app.current.stats.eventCount, 1500);
  assert.equal(app.current.stats.archivedCount, 122);
  assert.equal(app.current.stats.pendingSyncCount, 0);
  assert.equal(app.current.stats.syncError, false);
});

test('a failed online bootstrap retries on reconnect after exhausting the initial attempts', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_failed_boot';
  const remoteEvents = [
    makeEvent({ eventId: 'ev_boot_rec_01', ownerId: uid, occurredAtMs: BASE_TS + 1000 }),
    makeEvent({ eventId: 'ev_boot_rec_02', ownerId: uid, occurredAtMs: BASE_TS + 2000 }),
  ];
  let serverUp = false;

  const adapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => {
      if (!serverUp) throw new Error('Network unreachable');
      return remoteEvents;
    },
    pushPendingCloudLearningEvents: async () => ({ syncedIds: [], permissionDenied: false }),
    isFirestorePermissionDenied: () => false,
  };

  const app = hookHarness(
    t,
    (props: UseLearningHistoryOptions) => useLearningHistory(props),
    storage
  );

  await app.render({
    userUid: uid,
    profileReady: true,
    incognito: false,
    loadCloudAdapter: async () => adapter,
    retryDelaysMs: [5],
  });

  await waitUntil(app, () => app.current.stats.syncError === true, 'initial read retries exhausted');
  assert.equal(app.current.stats.eventCount, 0);
  assert.equal(app.current.stats.pendingSyncCount, 0);

  serverUp = true;
  await app.update(() => {
    app.win.dispatchEvent(new Event('online'));
  });

  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.stats.eventCount === 2,
    'failed empty bootstrap recovered on online event'
  );
  assert.equal(app.current.stats.syncError, false);
});

test('handles delayed UID with guest adoption and gates cloud calls until profileReady', async (t) => {
  const storage = memoryStorage();
  const serverEvents = new Map<string, LearningEvent>();
  let cloudReads = 0;
  let cloudPushes = 0;

  const adapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async () => {
      cloudReads += 1;
      return Array.from(serverEvents.values());
    },
    pushPendingCloudLearningEvents: async (_u, events) => {
      cloudPushes += 1;
      for (const ev of events) {
        serverEvents.set(ev.eventId, ev);
      }
      return {
        syncedIds: events.map((ev) => ev.eventId),
        permissionDenied: false,
      };
    },
    isFirestorePermissionDenied: () => false,
  };

  const app = hookHarness(
    t,
    (props: UseLearningHistoryOptions) => useLearningHistory(props),
    storage
  );

  // 1. Guest phase: record event locally
  await app.render({
    userUid: undefined,
    profileReady: false,
    incognito: false,
    loadCloudAdapter: async () => adapter,
  });
  await app.update(() => {
    app.current.recordEvent({
      eventId: 'ev_delay_gst_01',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 100,
      durationSec: 20,
    });
  });
  assert.equal(cloudReads, 0);
  assert.equal(cloudPushes, 0);
  assert.equal(app.current.stats.pendingSyncCount, 1);

  // 2. Delayed UID arrives while profileReady is still false: guest adopted locally, still zero cloud calls
  await app.render({
    userUid: 'alice_delay',
    profileReady: false,
    incognito: false,
    loadCloudAdapter: async () => adapter,
  });
  await app.update(() => {
    app.current.recordEvent({
      eventId: 'ev_delay_pre_02',
      contentId: '2/def-2.1',
      kind: 'quick_check',
      occurredAtMs: BASE_TS + 200,
      durationSec: 12,
      correct: true,
    });
  });
  await flushAsync(app, 15);
  assert.equal(cloudReads, 0);
  assert.equal(cloudPushes, 0);
  assert.equal(storage.getItem(LOCAL_LEARNING_HISTORY_GUEST_KEY), null);
  assert.equal(app.current.stats.pendingSyncCount, 2);

  // 3. Profile becomes ready: hydrates cloud and uploads both events
  await app.render({
    userUid: 'alice_delay',
    profileReady: true,
    incognito: false,
    loadCloudAdapter: async () => adapter,
  });
  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.stats.pendingSyncCount === 0,
    'delayed UID synced after profileReady'
  );
  assert.equal(cloudReads, 1);
  assert.equal(serverEvents.size, 2);
  assert.ok(serverEvents.has('ev_delay_gst_01'));
  assert.ok(serverEvents.has('ev_delay_pre_02'));
  assert.equal(serverEvents.get('ev_delay_gst_01')?.ownerId, 'alice_delay');
});

test('clearHistory mid-flight cancels stale writes, isolates post-clear events until manual sync, and isolates owner switches and incognito', async (t) => {
  const storage = memoryStorage();
  const aliceUid = 'alice_clear_sw';
  const bobUid = 'bob_clear_sw';

  let releaseAliceRead!: () => void;
  const aliceReadGate = new Promise<void>((resolve) => {
    releaseAliceRead = resolve;
  });

  const aliceCloud = [
    makeEvent({ eventId: 'ev_al_cloud_01', ownerId: aliceUid, occurredAtMs: BASE_TS + 100 }),
  ];
  const bobCloud = [
    makeEvent({ eventId: 'ev_bob_cloud_01', ownerId: bobUid, occurredAtMs: BASE_TS + 200 }),
  ];
  const uploaded: Array<{ uid: string; ids: string[] }> = [];

  const adapter: LearningHistoryCloudAdapter = {
    loadAllCloudLearningEvents: async (targetUid) => {
      if (targetUid === aliceUid) {
        await aliceReadGate;
        return aliceCloud;
      }
      return bobCloud;
    },
    pushPendingCloudLearningEvents: async (targetUid, events) => {
      uploaded.push({ uid: targetUid, ids: events.map((ev) => ev.eventId) });
      for (const ev of events) {
        if (targetUid === aliceUid) aliceCloud.push(ev);
      }
      return { syncedIds: events.map((ev) => ev.eventId), permissionDenied: false };
    },
    isFirestorePermissionDenied: () => false,
  };

  const app = hookHarness(
    t,
    (props: UseLearningHistoryOptions) => useLearningHistory(props),
    storage
  );

  // 1. Alice starts slow read, then calls clearHistory mid-flight
  await app.render({
    userUid: aliceUid,
    profileReady: true,
    incognito: false,
    loadCloudAdapter: async () => adapter,
  });
  await waitUntil(app, () => app.current.isSyncing, 'Alice flight started');

  await app.update(() => {
    app.current.clearHistory();
  });
  assert.equal(app.current.isSyncing, false);
  assert.equal(app.current.stats.eventCount, 0);
  assert.equal(app.current.stats.syncError, false);

  // Release stale Alice read -> must NOT repopulate cleared local storage or state
  releaseAliceRead();
  await flushAsync(app, 20);
  assert.equal(app.current.stats.eventCount, 0);
  assert.equal(loadLocalLearningHistory(storage, aliceUid).events.length, 0);

  // Recording a new event post-clear uploads only the new event without dragging old cloud history back
  await app.update(() => {
    app.current.recordEvent({
      eventId: 'ev_al_post_clr',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 5000,
      durationSec: 18,
    });
  });
  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.stats.pendingSyncCount === 0,
    'post-clear event uploaded'
  );
  assert.deepEqual(
    app.current.events.map((ev) => ev.eventId),
    ['ev_al_post_clr']
  );

  // Explicit manual syncNow restores cloud history cleanly
  await app.update(async () => {
    await app.current.syncNow();
  });
  assert.deepEqual(
    app.current.events.map((ev) => ev.eventId),
    ['ev_al_cloud_01', 'ev_al_post_clr']
  );

  // 2. Switch to Bob and verify Incognito performs zero storage writes and leaks nothing
  await app.render({
    userUid: bobUid,
    profileReady: true,
    incognito: false,
    loadCloudAdapter: async () => adapter,
  });
  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.events.some((ev) => ev.eventId === 'ev_bob_cloud_01'),
    'Bob hydrated cleanly'
  );
  assert.equal(app.current.events.some((ev) => ev.ownerId === aliceUid), false);

  const storageBeforeIncognito = Array.from({ length: storage.length }, (_, idx) => {
    const key = storage.key(idx)!;
    return [key, storage.getItem(key)];
  });

  await app.render({
    userUid: bobUid,
    profileReady: true,
    incognito: true,
    loadCloudAdapter: async () => adapter,
  });
  await app.update(() => {
    app.current.recordEvent({
      eventId: 'ev_incog_priv1',
      contentId: '5/thm-5.1',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 9000,
      durationSec: 22,
    });
  });
  assert.equal(app.current.events.length, 1);
  assert.equal(app.current.events[0].ownerId, 'incognito');

  const storageAfterIncognito = Array.from({ length: storage.length }, (_, idx) => {
    const key = storage.key(idx)!;
    return [key, storage.getItem(key)];
  });
  assert.deepEqual(storageAfterIncognito, storageBeforeIncognito);
});
