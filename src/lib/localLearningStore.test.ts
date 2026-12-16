import assert from 'node:assert/strict';
import test from 'node:test';
import type { ContentId } from '../data/contentIdentity';
import {
  appendLearningEventToEnvelope,
  compactLearningEvents,
  createEmptyLearningHistoryEnvelope,
  mergeLearningHistories,
  reduceLearningHistory,
  type LearningEvent,
  type LocalLearningHistoryEnvelope,
} from '../engine/learningHistory';
import {
  LOCAL_INK_STORAGE_KEY,
  LOCAL_PROGRESS_STORAGE_KEY,
} from './localStudyStore';
import {
  appendLocalLearningEvent,
  clearLocalLearningHistory,
  getLearningHistoryStorageKey,
  importGuestLearningHistoryToUser,
  loadLocalLearningHistory,
  LOCAL_LEARNING_HISTORY_GUEST_KEY,
  LOCAL_LEARNING_HISTORY_STORAGE_KEY,
  LOCAL_LEARNING_HISTORY_UID_KEY_PREFIX,
  markLearningEventsSynced,
  migrateLegacyLearningHistory,
  peekLocalLearningHistory,
  reduceEnvelopeSummaries,
  saveLocalLearningHistory,
  type StorageLike,
} from './localLearningStore';

const BASE_TS = new Date(2026, 2, 10, 12, 0, 0, 0).getTime();
const DAY_MS = 24 * 60 * 60 * 1000;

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

function makeQuotaStorage(maxBytes: number): {
  storage: StorageLike;
  attemptedSizes: number[];
} {
  const data = new Map<string, string>();
  const attemptedSizes: number[] = [];
  return {
    attemptedSizes,
    storage: {
      getItem: (key) => (data.has(key) ? data.get(key)! : null),
      setItem: (key, value) => {
        attemptedSizes.push(value.length);
        if (value.length > maxBytes) {
          const err = new Error('QuotaExceededError: storage limit exceeded');
          err.name = 'QuotaExceededError';
          throw err;
        }
        data.set(key, value);
      },
      removeItem: (key) => {
        data.delete(key);
      },
    },
  };
}

function buildSyntheticEvents(count: number): LearningEvent[] {
  const items: ContentId[] = [
    '1/thm-1.10',
    '2/def-2.1',
    '3/we-3.17',
    '7/thm-7.8',
    '11/l3.4',
  ];
  const outcomes = [
    'solved_independent',
    'solved_with_hints',
    'revealed_solution',
    'skipped',
  ] as const;

  let env = createEmptyLearningHistoryEnvelope();
  for (let i = 0; i < count; i++) {
    const contentId = items[i % items.length];
    const occurredAtMs = BASE_TS + Math.floor(i / 40) * DAY_MS + i * 1000;
    const kindMod = i % 4;
    const eventId = `ev_store_${String(i).padStart(4, '0')}`;

    if (kindMod === 0) {
      env = appendLearningEventToEnvelope(env, {
        eventId,
        contentId,
        kind: 'study_visit',
        occurredAtMs,
        durationSec: 20 + (i % 60),
        viewMode: i % 2 === 0 ? 'visual' : 'split',
      }).envelope;
    } else if (kindMod === 1) {
      env = appendLearningEventToEnvelope(env, {
        eventId,
        contentId,
        kind: 'quick_check',
        occurredAtMs,
        durationSec: 6 + (i % 15),
        correct: i % 3 !== 0,
        isRetry: i % 8 === 1,
        selectedIndex: i % 4,
      }).envelope;
    } else if (kindMod === 2) {
      env = appendLearningEventToEnvelope(env, {
        eventId,
        contentId,
        kind: 'practice_attempt',
        occurredAtMs,
        durationSec: 45 + (i % 120),
        outcome: outcomes[(i >> 2) % outcomes.length],
        hintsUsed: i % 3,
      }).envelope;
    } else {
      env = appendLearningEventToEnvelope(env, {
        eventId,
        contentId,
        kind: 'self_rating',
        occurredAtMs,
        durationSec: 3,
        confidence: ((i % 3) + 1) as 1 | 2 | 3,
      }).envelope;
    }
  }
  return env.events;
}

test('getLearningHistoryStorageKey isolates guest, per-UID, and memory-only incognito', () => {
  assert.equal(LOCAL_LEARNING_HISTORY_STORAGE_KEY, 'aont:learning-history:v1');
  assert.equal(getLearningHistoryStorageKey(), LOCAL_LEARNING_HISTORY_GUEST_KEY);
  assert.equal(getLearningHistoryStorageKey('local'), LOCAL_LEARNING_HISTORY_GUEST_KEY);
  assert.equal(getLearningHistoryStorageKey(''), LOCAL_LEARNING_HISTORY_GUEST_KEY);
  assert.equal(getLearningHistoryStorageKey('incognito'), null);
  assert.equal(
    getLearningHistoryStorageKey('alice'),
    `${LOCAL_LEARNING_HISTORY_UID_KEY_PREFIX}alice`
  );
  // Even a UID literally named "guest" cannot collide with the Guest slot
  assert.notEqual(getLearningHistoryStorageKey('guest'), LOCAL_LEARNING_HISTORY_GUEST_KEY);
});

test('loadLocalLearningHistory recovers cleanly from missing, corrupt JSON, array, bad version, and inaccessible storage', () => {
  const emptyExpected = createEmptyLearningHistoryEnvelope();

  assert.deepEqual(loadLocalLearningHistory(null), emptyExpected);

  const missingStorage = createMemoryStorage();
  assert.deepEqual(loadLocalLearningHistory(missingStorage), emptyExpected);

  missingStorage.setItem(LOCAL_LEARNING_HISTORY_STORAGE_KEY, '{corrupt json!!!');
  assert.deepEqual(loadLocalLearningHistory(missingStorage), emptyExpected);

  missingStorage.setItem(LOCAL_LEARNING_HISTORY_STORAGE_KEY, '[{"eventId":"ev_12345678"}]');
  assert.deepEqual(loadLocalLearningHistory(missingStorage), emptyExpected);

  missingStorage.setItem(LOCAL_LEARNING_HISTORY_STORAGE_KEY, '42');
  assert.deepEqual(loadLocalLearningHistory(missingStorage), emptyExpected);

  missingStorage.setItem(
    LOCAL_LEARNING_HISTORY_STORAGE_KEY,
    JSON.stringify({ schemaVersion: 99, events: [] })
  );
  assert.deepEqual(loadLocalLearningHistory(missingStorage), emptyExpected);

  missingStorage.setItem(LOCAL_LEARNING_HISTORY_GUEST_KEY, '{bad guest json');
  assert.deepEqual(loadLocalLearningHistory(missingStorage), emptyExpected);

  const throwingStorage: StorageLike = {
    getItem: () => {
      throw new Error('SecurityError: storage blocked');
    },
    setItem: () => {
      throw new Error('SecurityError: storage blocked');
    },
    removeItem: () => {
      throw new Error('SecurityError: storage blocked');
    },
  };
  assert.deepEqual(loadLocalLearningHistory(throwingStorage), emptyExpected);
});

test('saveLocalLearningHistory and loadLocalLearningHistory round-trip events, archivedRollups, pendingUploadIds, and lastSyncedAtMs', () => {
  const storage = createMemoryStorage();

  let env = createEmptyLearningHistoryEnvelope();
  for (let i = 0; i < 6; i++) {
    env = appendLearningEventToEnvelope(
      env,
      {
        eventId: `ev_round_${String(i).padStart(4, '0')}`,
        contentId: i % 2 === 0 ? '1/thm-1.10' : '3/we-3.17',
        kind: i % 2 === 0 ? 'study_visit' : 'practice_attempt',
        occurredAtMs: BASE_TS + i * 60_000,
        durationSec: 25 + i,
        outcome: i % 2 === 1 ? 'solved_independent' : undefined,
      },
      { maxEvents: 4 }
    ).envelope;
  }

  const prepared: LocalLearningHistoryEnvelope = {
    ...env,
    lastSyncedAtMs: BASE_TS + 500_000,
  };

  const saved = saveLocalLearningHistory(prepared, { storage });
  const reloaded = loadLocalLearningHistory(storage);

  assert.equal(saved.events.length, 4);
  assert.ok(Object.keys(saved.archivedRollups).length > 0);
  assert.deepEqual(reloaded, saved);
  assert.deepEqual(reloaded.events, prepared.events);
  assert.deepEqual(reloaded.archivedRollups, prepared.archivedRollups);
  assert.deepEqual(reloaded.pendingUploadIds, prepared.pendingUploadIds);
  assert.equal(reloaded.lastSyncedAtMs, BASE_TS + 500_000);
  assert.deepEqual(
    reduceEnvelopeSummaries(reloaded),
    reduceLearningHistory(prepared.events, prepared.archivedRollups)
  );
});

test('durable per-UID isolation prevents guest and other users from seeing or overwriting another UID slot', () => {
  const storage = createMemoryStorage();

  appendLocalLearningEvent(
    {
      eventId: 'ev_alice_0001',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS,
      durationSec: 40,
    },
    { ownerId: 'alice', storage }
  );
  appendLocalLearningEvent(
    {
      eventId: 'ev_bob_00001',
      contentId: '2/def-2.1',
      kind: 'quick_check',
      occurredAtMs: BASE_TS + 1000,
      durationSec: 12,
      correct: true,
    },
    { ownerId: 'bob', storage }
  );
  appendLocalLearningEvent(
    {
      eventId: 'ev_guest_001',
      contentId: '3/we-3.17',
      kind: 'self_rating',
      occurredAtMs: BASE_TS + 2000,
      durationSec: 3,
      confidence: 3,
    },
    { ownerId: 'local', storage }
  );

  const guestEnv = loadLocalLearningHistory(storage);
  const aliceEnv = loadLocalLearningHistory(storage, 'alice');
  const bobEnv = loadLocalLearningHistory(storage, 'bob');

  assert.equal(guestEnv.ownerId, 'local');
  assert.deepEqual(
    guestEnv.events.map((ev) => ev.eventId),
    ['ev_guest_001']
  );
  assert.equal(aliceEnv.ownerId, 'alice');
  assert.deepEqual(
    aliceEnv.events.map((ev) => ev.eventId),
    ['ev_alice_0001']
  );
  assert.equal(bobEnv.ownerId, 'bob');
  assert.deepEqual(
    bobEnv.events.map((ev) => ev.eventId),
    ['ev_bob_00001']
  );

  // Negative: saving Alice's envelope under Bob's explicit ownerId refuses to overwrite Bob
  const rejected = saveLocalLearningHistory(aliceEnv, { storage, ownerId: 'bob' });
  assert.equal(rejected.ownerId, 'bob');
  assert.deepEqual(rejected.events, []);
  assert.deepEqual(
    loadLocalLearningHistory(storage, 'bob').events.map((ev) => ev.eventId),
    ['ev_bob_00001']
  );

  // Negative: tampered foreign envelope stored inside Bob's key is rejected on load
  storage.setItem(getLearningHistoryStorageKey('bob')!, JSON.stringify(aliceEnv));
  const tamperedRead = loadLocalLearningHistory(storage, 'bob');
  assert.equal(tamperedRead.ownerId, 'bob');
  assert.deepEqual(tamperedRead.events, []);
});

test('migrateLegacyLearningHistory safely moves v1 envelopes to durable per-owner keys without cold-load guest leaks', () => {
  // Case 1: legacy v1 owned by Alice (with an earlier unattributed local event inside it)
  const aliceLegacy = {
    schemaVersion: 1,
    ownerId: 'alice',
    events: [
      {
        schemaVersion: 1,
        eventId: 'ev_leg_alice1',
        ownerId: 'alice',
        contentId: '1/thm-1.10',
        chapter: 1,
        kind: 'study_visit',
        occurredAtMs: BASE_TS,
        durationSec: 30,
      },
      {
        schemaVersion: 1,
        eventId: 'ev_leg_adopt1',
        ownerId: 'local',
        contentId: '2/def-2.1',
        chapter: 2,
        kind: 'quick_check',
        occurredAtMs: BASE_TS + 1000,
        durationSec: 10,
        correct: true,
      },
    ],
    archivedRollups: {},
    unsyncedRollups: {},
    pendingUploadIds: ['ev_leg_alice1', 'ev_leg_adopt1'],
    lastSyncedAtMs: BASE_TS + 5000,
  };
  const storageAliceV1 = createMemoryStorage({
    [LOCAL_LEARNING_HISTORY_STORAGE_KEY]: JSON.stringify(aliceLegacy),
  });

  // Cold load as Guest migrates Alice's v1 safely to Alice's v2 key and shows Guest empty
  const guestCold = loadLocalLearningHistory(storageAliceV1);
  assert.equal(guestCold.ownerId, 'local');
  assert.deepEqual(guestCold.events, []);
  assert.equal(storageAliceV1.getItem(LOCAL_LEARNING_HISTORY_STORAGE_KEY), null);

  const aliceMigrated = loadLocalLearningHistory(storageAliceV1, 'alice');
  assert.equal(aliceMigrated.ownerId, 'alice');
  assert.deepEqual(
    aliceMigrated.events.map((ev) => ev.eventId),
    ['ev_leg_alice1', 'ev_leg_adopt1']
  );
  assert.equal(
    aliceMigrated.events.every((ev) => ev.ownerId === 'alice'),
    true
  );
  assert.deepEqual(aliceMigrated.pendingUploadIds, ['ev_leg_alice1', 'ev_leg_adopt1']);

  // Case 2: legacy v1 with ownerId 'local' containing mixed foreign events partitions cleanly
  const mixedLegacy = {
    schemaVersion: 1,
    ownerId: 'local',
    events: [
      {
        schemaVersion: 1,
        eventId: 'ev_mix_guest1',
        ownerId: 'local',
        contentId: '1/thm-1.10',
        chapter: 1,
        kind: 'study_visit',
        occurredAtMs: BASE_TS,
        durationSec: 25,
      },
      {
        schemaVersion: 1,
        eventId: 'ev_mix_alice1',
        ownerId: 'alice',
        contentId: '2/def-2.1',
        chapter: 2,
        kind: 'study_visit',
        occurredAtMs: BASE_TS + 500,
        durationSec: 20,
      },
    ],
    archivedRollups: {},
    pendingUploadIds: ['ev_mix_guest1', 'ev_mix_alice1'],
    lastSyncedAtMs: null,
  };
  const storageMixed = createMemoryStorage({
    [LOCAL_LEARNING_HISTORY_STORAGE_KEY]: JSON.stringify(mixedLegacy),
  });

  const migrated = migrateLegacyLearningHistory(storageMixed);
  assert.equal(migrated, true);
  assert.equal(storageMixed.getItem(LOCAL_LEARNING_HISTORY_STORAGE_KEY), null);
  assert.deepEqual(
    loadLocalLearningHistory(storageMixed, 'local').events.map((ev) => ev.eventId),
    ['ev_mix_guest1']
  );
  assert.deepEqual(
    loadLocalLearningHistory(storageMixed, 'alice').events.map((ev) => ev.eventId),
    ['ev_mix_alice1']
  );

  // Case 3: legacy v1 tagged incognito is discarded without leaking to Guest or any UID
  const storageIncogV1 = createMemoryStorage({
    [LOCAL_LEARNING_HISTORY_STORAGE_KEY]: JSON.stringify({
      ...aliceLegacy,
      ownerId: 'incognito',
    }),
  });
  assert.deepEqual(loadLocalLearningHistory(storageIncogV1).events, []);
  assert.equal(storageIncogV1.getItem(LOCAL_LEARNING_HISTORY_STORAGE_KEY), null);

  // Case 4: read-only storage fails migration writes gracefully without leaking Alice v1 to Guest
  const readOnlyStorage: StorageLike = {
    getItem: (key) =>
      key === LOCAL_LEARNING_HISTORY_STORAGE_KEY ? JSON.stringify(aliceLegacy) : null,
    setItem: () => {
      throw new Error('SecurityError');
    },
    removeItem: () => {
      throw new Error('SecurityError');
    },
  };
  assert.deepEqual(loadLocalLearningHistory(readOnlyStorage, 'local').events, []);
  assert.deepEqual(
    loadLocalLearningHistory(readOnlyStorage, 'alice').events.map((ev) => ev.eventId),
    ['ev_leg_alice1', 'ev_leg_adopt1']
  );
});

test('peekLocalLearningHistory is strictly read-only and never leaks foreign owners or touches storage in Incognito', () => {
  const writes = { setItem: 0, removeItem: 0, getItem: 0 };
  const backing = new Map<string, string>();
  const aliceSeed = appendLearningEventToEnvelope(
    createEmptyLearningHistoryEnvelope('alice'),
    {
      eventId: 'ev_peek_alice',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS,
      durationSec: 20,
    }
  ).envelope;
  backing.set(LOCAL_LEARNING_HISTORY_STORAGE_KEY, JSON.stringify(aliceSeed));

  const spyStorage: StorageLike = {
    getItem: (key) => {
      writes.getItem += 1;
      return backing.get(key) ?? null;
    },
    setItem: () => {
      writes.setItem += 1;
      throw new Error('peek must not write');
    },
    removeItem: () => {
      writes.removeItem += 1;
      throw new Error('peek must not remove');
    },
  };

  assert.deepEqual(peekLocalLearningHistory(spyStorage, 'local').events, []);
  assert.deepEqual(peekLocalLearningHistory(spyStorage, 'bob').events, []);
  assert.deepEqual(
    peekLocalLearningHistory(spyStorage, 'alice').events.map((ev) => ev.eventId),
    ['ev_peek_alice']
  );
  assert.equal(writes.setItem, 0);
  assert.equal(writes.removeItem, 0);

  const prevGetCount = writes.getItem;
  const incogPeek = peekLocalLearningHistory(spyStorage, 'incognito');
  assert.equal(incogPeek.ownerId, 'incognito');
  assert.deepEqual(incogPeek.events, []);
  assert.equal(writes.getItem, prevGetCount);
});

test('importGuestLearningHistoryToUser adopts legitimate guest history once and never re-imports into a second account', () => {
  const storage = createMemoryStorage();

  // Guest studies two items and has compacted archived rollups
  let guestEnv = createEmptyLearningHistoryEnvelope('local');
  for (let i = 0; i < 5; i++) {
    guestEnv = appendLearningEventToEnvelope(
      guestEnv,
      {
        eventId: `ev_gst_once_${i}`,
        contentId: i < 3 ? '1/thm-1.10' : '2/def-2.1',
        kind: 'study_visit',
        occurredAtMs: BASE_TS + i * 1000,
        durationSec: 30,
      },
      { maxEvents: 3 }
    ).envelope;
  }
  saveLocalLearningHistory(guestEnv, { storage, ownerId: 'local' });

  // Alice already had an offline event and synced rollup from an earlier session
  const aliceExisting = appendLearningEventToEnvelope(
    createEmptyLearningHistoryEnvelope('alice'),
    {
      eventId: 'ev_alice_prev1',
      contentId: '3/we-3.17',
      kind: 'quick_check',
      occurredAtMs: BASE_TS - 5000,
      durationSec: 10,
      correct: true,
    },
    { ownerId: 'alice' }
  ).envelope;
  saveLocalLearningHistory(
    { ...aliceExisting, lastSyncedAtMs: BASE_TS - 1000 },
    { storage, ownerId: 'alice' }
  );

  const firstImport = importGuestLearningHistoryToUser('alice', {
    storage,
    existingUserEnvelope: aliceExisting,
  });
  assert.equal(firstImport.importedGuest, true);
  assert.equal(firstImport.envelope.ownerId, 'alice');
  assert.equal(storage.getItem(LOCAL_LEARNING_HISTORY_GUEST_KEY), null);
  assert.equal(
    firstImport.envelope.events.every((ev) => ev.ownerId === 'alice'),
    true
  );
  assert.equal(reduceEnvelopeSummaries(firstImport.envelope)['1/thm-1.10']?.visitCount, 3);
  assert.equal(reduceEnvelopeSummaries(firstImport.envelope)['2/def-2.1']?.visitCount, 2);
  assert.equal(
    reduceEnvelopeSummaries(firstImport.envelope)['3/we-3.17']?.quickCheckFirstCorrect,
    1
  );

  // Guest is now empty; switching to Bob must NOT re-import those guest events
  assert.deepEqual(loadLocalLearningHistory(storage, 'local').events, []);
  const bobImport = importGuestLearningHistoryToUser('bob', { storage });
  assert.equal(bobImport.importedGuest, false);
  assert.deepEqual(bobImport.envelope.events, []);
  assert.deepEqual(bobImport.envelope.archivedRollups, {});

  // Negative: reserved/invalid UIDs cannot adopt guest data
  appendLocalLearningEvent(
    {
      eventId: 'ev_gst_keep_1',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 9000,
      durationSec: 20,
    },
    { ownerId: 'local', storage }
  );
  assert.equal(importGuestLearningHistoryToUser('incognito', { storage }).importedGuest, false);
  assert.equal(importGuestLearningHistoryToUser('local', { storage }).importedGuest, false);
  assert.equal(importGuestLearningHistoryToUser('bad uid!', { storage }).importedGuest, false);
  assert.deepEqual(
    loadLocalLearningHistory(storage, 'local').events.map((ev) => ev.eventId),
    ['ev_gst_keep_1']
  );
});

test('appendLocalLearningEvent with persist: false or incognito never reads or writes storage', () => {
  const counts = { getItem: 0, setItem: 0, removeItem: 0 };
  const spyStorage: StorageLike = {
    getItem: () => {
      counts.getItem += 1;
      throw new Error('getItem must not be called in incognito mode');
    },
    setItem: () => {
      counts.setItem += 1;
      throw new Error('setItem must not be called in incognito mode');
    },
    removeItem: () => {
      counts.removeItem += 1;
      throw new Error('removeItem must not be called in incognito mode');
    },
  };

  const first = appendLocalLearningEvent(
    {
      eventId: 'ev_incog_0001',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS,
      durationSec: 45,
      viewMode: 'visual',
    },
    { ownerId: 'incognito', persist: false, storage: spyStorage }
  );

  assert.equal(counts.getItem, 0);
  assert.equal(counts.setItem, 0);
  assert.equal(counts.removeItem, 0);
  assert.equal(first.event.eventId, 'ev_incog_0001');
  assert.equal(first.envelope.events.length, 1);

  const second = appendLocalLearningEvent(
    {
      eventId: 'ev_incog_0002',
      contentId: '1/thm-1.10',
      kind: 'quick_check',
      occurredAtMs: BASE_TS + 2000,
      durationSec: 12,
      correct: true,
    },
    {
      existingEnvelope: first.envelope,
      ownerId: 'incognito',
      persist: false,
      storage: spyStorage,
    }
  );

  const syncedInMemory = markLearningEventsSynced(['ev_incog_0001'], {
    existingEnvelope: second.envelope,
    ownerId: 'incognito',
    syncedAtMs: BASE_TS + 5000,
    persist: false,
    storage: spyStorage,
  });

  // Even without persist: false, ownerId: 'incognito' never touches storage
  clearLocalLearningHistory(spyStorage, 'incognito');
  assert.deepEqual(loadLocalLearningHistory(spyStorage, 'incognito').events, []);

  assert.equal(counts.getItem, 0);
  assert.equal(counts.setItem, 0);
  assert.equal(counts.removeItem, 0);
  assert.deepEqual(syncedInMemory.pendingUploadIds, ['ev_incog_0002']);

  const summaries = reduceEnvelopeSummaries(syncedInMemory);
  assert.equal(summaries['1/thm-1.10']?.visitCount, 1);
  assert.equal(summaries['1/thm-1.10']?.quickCheckFirstCorrect, 1);
});

function serializedTierBytes(
  baseEnvelope: LocalLearningHistoryEnvelope,
  tier: number
): number {
  const compacted = compactLearningEvents(
    baseEnvelope.events,
    baseEnvelope.archivedRollups,
    tier,
    {
      protectedIds: new Set(baseEnvelope.pendingUploadIds),
      unsyncedRollups: baseEnvelope.unsyncedRollups,
    }
  );
  const retainedIds = new Set(compacted.events.map((ev) => ev.eventId));
  return JSON.stringify({
    schemaVersion: baseEnvelope.schemaVersion,
    ownerId: baseEnvelope.ownerId ?? 'local',
    events: compacted.events,
    archivedRollups: compacted.archivedRollups,
    unsyncedRollups: compacted.unsyncedRollups,
    pendingUploadIds: baseEnvelope.pendingUploadIds.filter((id) => retainedIds.has(id)),
    lastSyncedAtMs: baseEnvelope.lastSyncedAtMs,
  }).length;
}

test('saveLocalLearningHistory compacts progressively on QuotaExceededError without losing summary counts', () => {
  const fullEvents = buildSyntheticEvents(900);
  const expectedPending = fullEvents
    .slice(0, 10)
    .map((ev) => ev.eventId)
    .concat(fullEvents.slice(-5).map((ev) => ev.eventId));
  const fullEnvelope: LocalLearningHistoryEnvelope = {
    schemaVersion: 1,
    ownerId: 'local',
    events: fullEvents,
    archivedRollups: {},
    unsyncedRollups: {},
    pendingUploadIds: expectedPending,
    lastSyncedAtMs: BASE_TS + 999_000,
  };
  const expectedSummaries = reduceLearningHistory(fullEvents);

  // Tier 1: quota allows 750 events (900 throws, 750 succeeds)
  const quota750 = makeQuotaStorage(serializedTierBytes(fullEnvelope, 750));
  const saved750 = saveLocalLearningHistory(fullEnvelope, { storage: quota750.storage });
  assert.equal(saved750.events.length, 750);
  assert.equal(quota750.attemptedSizes.length, 2);
  assert.deepEqual(saved750.pendingUploadIds, expectedPending);
  assert.deepEqual(saved750.unsyncedRollups, {});
  assert.deepEqual(
    reduceEnvelopeSummaries(loadLocalLearningHistory(quota750.storage)),
    expectedSummaries
  );

  // Tier 2: quota allows 250 events (900 and 750 throw, 250 succeeds) while protecting pending IDs
  const quota250 = makeQuotaStorage(serializedTierBytes(fullEnvelope, 250));
  const saved250 = saveLocalLearningHistory(fullEnvelope, { storage: quota250.storage });
  assert.equal(saved250.events.length, 250);
  assert.equal(quota250.attemptedSizes.length, 3);
  assert.deepEqual(saved250.pendingUploadIds, expectedPending);
  assert.deepEqual(saved250.unsyncedRollups, {});
  assert.deepEqual(
    reduceEnvelopeSummaries(loadLocalLearningHistory(quota250.storage)),
    expectedSummaries
  );

  // Tier 3: tight quota forcing compaction all the way down to the 50-event tier
  const quota50 = makeQuotaStorage(serializedTierBytes(fullEnvelope, 50));
  const saved50 = saveLocalLearningHistory(fullEnvelope, { storage: quota50.storage });
  assert.equal(saved50.events.length, 50);
  assert.equal(quota50.attemptedSizes.length, 4);
  assert.deepEqual(saved50.pendingUploadIds, expectedPending);
  assert.deepEqual(
    reduceEnvelopeSummaries(loadLocalLearningHistory(quota50.storage)),
    expectedSummaries
  );

  // Unrecoverable private-mode storage error must not throw
  const privateModeStorage: StorageLike = {
    getItem: () => null,
    setItem: () => {
      const err = new Error('Private mode disabled');
      err.name = 'SecurityError';
      throw err;
    },
    removeItem: () => {
      throw new Error('Private mode disabled');
    },
  };
  assert.doesNotThrow(() => {
    const result = saveLocalLearningHistory(fullEnvelope, { storage: privateModeStorage });
    assert.deepEqual(reduceEnvelopeSummaries(result), expectedSummaries);
    clearLocalLearningHistory(privateModeStorage);
  });
});

test('saveLocalLearningHistory preserves unsyncedRollups across quota compaction and reconciles 1x on cloud reload', () => {
  const allEvents = buildSyntheticEvents(300).map((ev) => ({
    ...ev,
    ownerId: 'alice',
  }));
  const synced200 = allEvents.slice(0, 200);
  const pending100 = allEvents.slice(200);
  const fullEnvelope: LocalLearningHistoryEnvelope = {
    schemaVersion: 1,
    ownerId: 'alice',
    events: allEvents,
    archivedRollups: {},
    unsyncedRollups: {},
    pendingUploadIds: pending100.map((ev) => ev.eventId),
    lastSyncedAtMs: BASE_TS + 500_000,
  };
  const expectedSummaries = reduceLearningHistory(allEvents);

  // Quota forces compaction to 50 events: all 200 synced evict to archivedRollups only,
  // while 50 oldest pending evict to BOTH archivedRollups and unsyncedRollups.
  const quota50 = makeQuotaStorage(serializedTierBytes(fullEnvelope, 50));
  const saved50 = saveLocalLearningHistory(fullEnvelope, {
    storage: quota50.storage,
    ownerId: 'alice',
    fallbackOwnerId: 'alice',
  });
  assert.equal(saved50.ownerId, 'alice');
  assert.equal(saved50.events.length, 50);
  assert.equal(saved50.pendingUploadIds.length, 50);
  assert.deepEqual(saved50.pendingUploadIds, pending100.slice(50).map((ev) => ev.eventId));
  assert.deepEqual(reduceEnvelopeSummaries(saved50), expectedSummaries);

  // Guest does not see Alice's compacted envelope
  assert.deepEqual(loadLocalLearningHistory(quota50.storage, 'local').events, []);

  const reloaded = loadLocalLearningHistory(quota50.storage, 'alice');
  assert.equal(reloaded.ownerId, 'alice');
  assert.deepEqual(reloaded.unsyncedRollups, saved50.unsyncedRollups);
  assert.deepEqual(
    reduceLearningHistory([], reloaded.unsyncedRollups),
    reduceLearningHistory(pending100.slice(0, 50))
  );

  // Reconciling with cloud (which has the 200 synced events) reconstructs exact 1x counts
  const plan = mergeLearningHistories(reloaded, synced200, {
    ownerId: 'alice',
    nowMs: BASE_TS + 900_000,
  });
  assert.equal(plan.toUpload.length, 50);
  assert.deepEqual(
    reduceLearningHistory(plan.merged.events, plan.merged.archivedRollups),
    expectedSummaries
  );
});

test('markLearningEventsSynced removes synced IDs cleanly and preserves unsynced local events per owner', () => {
  const storage = createMemoryStorage();

  appendLocalLearningEvent(
    {
      eventId: 'ev_sync_0001',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS,
      durationSec: 30,
    },
    { ownerId: 'alice', storage }
  );
  appendLocalLearningEvent(
    {
      eventId: 'ev_sync_0002',
      contentId: '2/def-2.1',
      kind: 'quick_check',
      occurredAtMs: BASE_TS + 5000,
      durationSec: 8,
      correct: true,
    },
    { ownerId: 'alice', storage }
  );
  appendLocalLearningEvent(
    {
      eventId: 'ev_sync_0003',
      contentId: '3/we-3.17',
      kind: 'self_rating',
      occurredAtMs: BASE_TS + 10_000,
      durationSec: 2,
      confidence: 3,
    },
    { ownerId: 'alice', storage }
  );

  const afterPartialSync = markLearningEventsSynced(['ev_sync_0001', 'ev_sync_0003'], {
    ownerId: 'alice',
    syncedAtMs: BASE_TS + 20_000,
    storage,
  });

  assert.deepEqual(afterPartialSync.pendingUploadIds, ['ev_sync_0002']);
  assert.equal(afterPartialSync.lastSyncedAtMs, BASE_TS + 20_000);
  assert.equal(afterPartialSync.events.length, 3);

  // New local event added after sync stays pending alongside previously unsynced events
  appendLocalLearningEvent(
    {
      eventId: 'ev_sync_0004',
      contentId: '5/thm-5.9',
      kind: 'practice_attempt',
      occurredAtMs: BASE_TS + 30_000,
      durationSec: 90,
      outcome: 'solved_with_hints',
    },
    { ownerId: 'alice', storage }
  );

  const reloaded = loadLocalLearningHistory(storage, 'alice');
  assert.deepEqual(reloaded.pendingUploadIds, ['ev_sync_0002', 'ev_sync_0004']);
  assert.equal(reloaded.lastSyncedAtMs, BASE_TS + 20_000);
  assert.deepEqual(loadLocalLearningHistory(storage, 'local').events, []);
});

test('clearLocalLearningHistory removes ONLY the target owner key and keeps other users, progress, and proof ink intact', () => {
  const progressSnapshot = JSON.stringify({ ch1_thm_1_10: { status: 'mastered' } });
  const inkSnapshot = JSON.stringify({
    ch1_thm_1_10: {
      updatedAtMs: BASE_TS,
      strokes: [{ tool: 'pen', color: 'gold', points: [[0.1, 0.1], [0.2, 0.2]] }],
    },
  });

  const storage = createMemoryStorage({
    [LOCAL_PROGRESS_STORAGE_KEY]: progressSnapshot,
    [LOCAL_INK_STORAGE_KEY]: inkSnapshot,
  });

  appendLocalLearningEvent(
    {
      eventId: 'ev_clear_guest',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS,
      durationSec: 40,
    },
    { ownerId: 'local', storage }
  );
  appendLocalLearningEvent(
    {
      eventId: 'ev_clear_alice',
      contentId: '2/def-2.1',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 1000,
      durationSec: 30,
    },
    { ownerId: 'alice', storage }
  );

  assert.ok(storage.getItem(LOCAL_LEARNING_HISTORY_GUEST_KEY) !== null);
  assert.ok(storage.getItem(getLearningHistoryStorageKey('alice')!) !== null);

  // Clearing Guest leaves Alice's durable store, progress, and proof ink untouched
  clearLocalLearningHistory(storage, 'local');

  assert.equal(storage.getItem(LOCAL_LEARNING_HISTORY_GUEST_KEY), null);
  assert.ok(storage.getItem(getLearningHistoryStorageKey('alice')!) !== null);
  assert.equal(storage.getItem(LOCAL_PROGRESS_STORAGE_KEY), progressSnapshot);
  assert.equal(storage.getItem(LOCAL_INK_STORAGE_KEY), inkSnapshot);
  assert.deepEqual(loadLocalLearningHistory(storage, 'local'), createEmptyLearningHistoryEnvelope());
  assert.deepEqual(
    loadLocalLearningHistory(storage, 'alice').events.map((ev) => ev.eventId),
    ['ev_clear_alice']
  );

  // Clearing Alice removes Alice's key only
  clearLocalLearningHistory(storage, 'alice');
  assert.equal(storage.getItem(getLearningHistoryStorageKey('alice')!), null);
  assert.equal(storage.getItem(LOCAL_PROGRESS_STORAGE_KEY), progressSnapshot);
  assert.equal(storage.getItem(LOCAL_INK_STORAGE_KEY), inkSnapshot);
});
