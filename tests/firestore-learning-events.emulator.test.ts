import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestContext,
} from '@firebase/rules-unit-testing';
import {
  collection,
  deleteDoc,
  doc,
  documentId,
  disableNetwork,
  enableNetwork,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
  type DocumentReference,
  type Firestore,
} from 'firebase/firestore';
import type { ContentId } from '../src/data/contentIdentity';
import {
  appendLearningEventToEnvelope,
  createEmptyLearningHistoryEnvelope,
  type LearningEvent,
  type LocalLearningHistoryEnvelope,
} from '../src/engine/learningHistory';
import {
  appendLearningEventToFirestore,
  isFirestorePermissionDenied,
  readAllLearningEvents,
  syncPendingLearningEventsToFirestore,
} from '../src/lib/firestoreLearningHistory';
import { ensureProfile } from '../src/lib/firestoreProgress';
import {
  appendLocalLearningEvent,
  loadLocalLearningHistory,
  reduceEnvelopeSummaries,
  saveLocalLearningHistory,
  type StorageLike,
} from '../src/lib/localLearningStore';
import {
  computeLearningHistoryStats,
  mergeAndSyncHistoryController,
  type LearningHistoryCloudAdapter,
} from '../src/hooks/useLearningHistory';
import { toSafeItemKey } from '../src/lib/studyValidation';

function createMemoryStorage(): StorageLike {
  const data = new Map<string, string>();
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

function pinServerDocInCache(ref: DocumentReference): Promise<() => void> {
  return new Promise((resolve, reject) => {
    let settled = false;
    let unsubscribe: () => void = () => {};
    unsubscribe = onSnapshot(
      ref,
      (snap) => {
        if (!settled && snap.exists() && !snap.metadata.fromCache) {
          settled = true;
          resolve(unsubscribe);
        }
      },
      (err) => {
        if (!settled) {
          settled = true;
          unsubscribe();
          reject(err);
        }
      }
    );
  });
}

/**
 * Unwraps the exact modular Firestore delegate configured by @firebase/rules-unit-testing
 * (with its loopback emulator connection and mockUserToken) without constructing a separate
 * unconfigured Firestore instance via getFirestore(getApp(...)).
 */
function toModularFirestore(compatDb: ReturnType<RulesTestContext['firestore']>): Firestore {
  const delegate = (compatDb as unknown as { _delegate?: Firestore })._delegate;
  assert.ok(delegate, 'Expected rules-unit-testing Firestore compat wrapper to expose _delegate');
  return delegate;
}

const BASE_OCCURRED_AT_MS = 1_750_000_000_000;

function makeLearningEvent(
  overrides: Partial<LearningEvent> & { eventId: string; kind?: LearningEvent['kind'] }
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
    occurredAtMs: BASE_OCCURRED_AT_MS,
    durationSec: 45,
    ...overrides,
  };
}

function makeRawEventDoc(
  eventId: string,
  ownerId: string,
  overrides: Record<string, unknown> = {}
): Record<string, unknown> {
  return {
    schemaVersion: 1,
    eventId,
    ownerId,
    contentId: '1/thm-1.10',
    itemKey: 'ch1_thm-1_10',
    chapter: 1,
    kind: 'study_visit',
    occurredAtMs: BASE_OCCURRED_AT_MS,
    durationSec: 30,
    createdAt: serverTimestamp(),
    ...overrides,
  };
}

async function seedAliceProfile(db: Firestore): Promise<void> {
  await ensureProfile(
    db,
    { uid: 'alice', displayName: 'Alice', email: 'alice@example.org', photoURL: null },
    { preferredModel: 'gemini-4-hydrogen', preferredRole: 'socratic', theme: 'light' }
  );
}

test('isFirestorePermissionDenied detects FirebaseError codes and wrapped error JSON without false positives', () => {
  assert.equal(isFirestorePermissionDenied({ code: 'permission-denied', message: 'Denied' }), true);
  assert.equal(isFirestorePermissionDenied({ code: 'PERMISSION_DENIED', message: 'Denied' }), true);
  assert.equal(
    isFirestorePermissionDenied({ code: 'firestore/permission-denied', message: 'Denied' }),
    true
  );
  assert.equal(
    isFirestorePermissionDenied(
      new Error(
        JSON.stringify({
          error: '7 PERMISSION_DENIED: Missing or insufficient permissions.',
          operationType: 'list',
          path: 'users/alice/learningEvents',
          authInfo: {},
        })
      )
    ),
    true
  );
  assert.equal(
    isFirestorePermissionDenied(new Error('Missing or insufficient permissions.')),
    true
  );
  assert.equal(
    isFirestorePermissionDenied(
      new Error('Wrapped error', { cause: { code: 'permission-denied' } })
    ),
    true
  );
  assert.equal(
    isFirestorePermissionDenied(
      new Error(
        JSON.stringify({
          error: 'Service unavailable',
          operationType: 'list',
          path: 'users/permission-denied-fixture/learningEvents',
        })
      )
    ),
    false
  );
  assert.equal(isFirestorePermissionDenied({ code: 'unavailable', message: 'Offline' }), false);
  assert.equal(isFirestorePermissionDenied(null), false);
});

test('learningEvents Firestore emulator suite', async (t) => {
  const env = await initializeTestEnvironment({
    projectId: 'demo-number-theory',
    firestore: { rules: await readFile(new URL('../firestore.rules', import.meta.url), 'utf8') },
  });

  try {
    await t.test(
      'verified owner appends action events, paginates 105 events, and retries idempotently',
      async () => {
        await env.clearFirestore();
        const aliceDb = toModularFirestore(
          env.authenticatedContext('alice', { email_verified: true }).firestore()
        );
        await seedAliceProfile(aliceDb);

        const visit = makeLearningEvent({
          eventId: 'ev_kind_visit_001',
          kind: 'study_visit',
          contentId: '1/thm-1.10',
          occurredAtMs: BASE_OCCURRED_AT_MS + 1000,
          durationSec: 40,
          viewMode: 'visual',
        });
        const quickCheck = makeLearningEvent({
          eventId: 'ev_kind_check_002',
          kind: 'quick_check',
          contentId: '2/def-2.1',
          occurredAtMs: BASE_OCCURRED_AT_MS + 2000,
          durationSec: 15,
          correct: true,
          isRetry: false,
          selectedIndex: 1,
        });
        const practice = makeLearningEvent({
          eventId: 'ev_kind_practice_003',
          kind: 'practice_attempt',
          contentId: '6/thm-6.2',
          occurredAtMs: BASE_OCCURRED_AT_MS + 3000,
          durationSec: 210,
          viewMode: 'split',
          altSolIdx: 1,
          stepsRevealed: 3,
          totalSteps: 5,
          hintsUsed: 1,
          outcome: 'solved_with_hints',
        });
        const selfRating = makeLearningEvent({
          eventId: 'ev_kind_rating_004',
          kind: 'self_rating',
          contentId: '12/pyq-2019',
          occurredAtMs: BASE_OCCURRED_AT_MS + 4000,
          durationSec: 12,
          confidence: 3,
        });

        const savedVisit = await appendLearningEventToFirestore(aliceDb, 'alice', visit);
        const savedCheck = await appendLearningEventToFirestore(aliceDb, 'alice', quickCheck);
        const savedPractice = await appendLearningEventToFirestore(aliceDb, 'alice', practice);
        const savedRating = await appendLearningEventToFirestore(aliceDb, 'alice', selfRating);

        assert.deepEqual(savedVisit, visit);
        assert.deepEqual(savedCheck, quickCheck);
        assert.deepEqual(savedPractice, practice);
        assert.deepEqual(savedRating, selfRating);

        // Idempotent retry with the same eventId (even if client passes altered duration) preserves server record.
        const retriedVisit = await appendLearningEventToFirestore(aliceDb, 'alice', {
          ...visit,
          durationSec: 999,
        });
        assert.deepEqual(retriedVisit, visit);

        // Seed 101 additional events (105 total), including same-timestamp tie-break and one invalid doc,
        // to exercise >100-doc cursor pagination, canonical sorting, and invalid-doc filtering.
        await env.withSecurityRulesDisabled(async (ctx) => {
          const seed = toModularFirestore(ctx.firestore());
          const batch = writeBatch(seed);
          for (let i = 0; i < 99; i++) {
            const eventId = `ev_page_seed_${String(i).padStart(3, '0')}`;
            batch.set(doc(seed, 'users', 'alice', 'learningEvents', eventId), {
              schemaVersion: 1,
              eventId,
              ownerId: 'alice',
              contentId: '3/thm-3.1',
              itemKey: 'ch3_thm-3_1',
              chapter: 3,
              kind: 'study_visit',
              occurredAtMs: BASE_OCCURRED_AT_MS + 10_000 + i * 100,
              durationSec: 20,
              createdAt: Timestamp.now(),
            });
          }
          const tieTs = BASE_OCCURRED_AT_MS + 50_000;
          batch.set(doc(seed, 'users', 'alice', 'learningEvents', 'ev_tie_z_001'), {
            schemaVersion: 1,
            eventId: 'ev_tie_z_001',
            ownerId: 'alice',
            contentId: '3/thm-3.1',
            itemKey: 'ch3_thm-3_1',
            chapter: 3,
            kind: 'study_visit',
            occurredAtMs: tieTs,
            durationSec: 20,
            createdAt: Timestamp.now(),
          });
          batch.set(doc(seed, 'users', 'alice', 'learningEvents', 'ev_tie_a_002'), {
            schemaVersion: 1,
            eventId: 'ev_tie_a_002',
            ownerId: 'alice',
            contentId: '3/thm-3.1',
            itemKey: 'ch3_thm-3_1',
            chapter: 3,
            kind: 'study_visit',
            occurredAtMs: tieTs,
            durationSec: 20,
            createdAt: Timestamp.now(),
          });
          batch.set(doc(seed, 'users', 'alice', 'learningEvents', 'ev_corrupt_skip_01'), {
            schemaVersion: 1,
            eventId: 'ev_corrupt_skip_01',
            ownerId: 'alice',
            contentId: '3/thm-3.1',
            itemKey: 'ch3_thm-3_1',
            chapter: 3,
            kind: 'unsupported_kind',
            occurredAtMs: BASE_OCCURRED_AT_MS + 60_000,
            durationSec: 20,
            createdAt: Timestamp.now(),
          });
          await batch.commit();
        });

        const allEvents = await readAllLearningEvents(aliceDb, 'alice');
        assert.equal(allEvents.length, 105);
        assert.equal(allEvents[0].eventId, 'ev_kind_visit_001');
        assert.equal(allEvents[1].eventId, 'ev_kind_check_002');
        assert.equal(allEvents[2].eventId, 'ev_kind_practice_003');
        assert.equal(allEvents[3].eventId, 'ev_kind_rating_004');
        assert.equal(allEvents[103].eventId, 'ev_tie_a_002');
        assert.equal(allEvents[104].eventId, 'ev_tie_z_001');

        for (let i = 1; i < allEvents.length; i++) {
          assert.ok(allEvents[i].occurredAtMs >= allEvents[i - 1].occurredAtMs);
        }
      }
    );

    await t.test(
      'owner isolation blocks Bob from reading, listing, appending, or deleting Alice events',
      async () => {
        await env.clearFirestore();
        const aliceDb = toModularFirestore(
          env.authenticatedContext('alice', { email_verified: true }).firestore()
        );
        const bobDb = toModularFirestore(
          env.authenticatedContext('bob', { email_verified: true }).firestore()
        );
        await seedAliceProfile(aliceDb);

        const aliceEvent = makeLearningEvent({
          eventId: 'ev_alice_private_001',
          occurredAtMs: BASE_OCCURRED_AT_MS + 500,
        });
        await appendLearningEventToFirestore(aliceDb, 'alice', aliceEvent);

        await assertFails(getDoc(doc(bobDb, 'users/alice/learningEvents', aliceEvent.eventId)));
        await assertFails(getDocs(collection(bobDb, 'users/alice/learningEvents')));
        await assertFails(readAllLearningEvents(bobDb, 'alice'));
        const foreignEvent = makeLearningEvent({ eventId: 'ev_bob_forged_002', ownerId: 'bob' });
        // Even Alice's valid credentials cannot reassign someone else's queued event.
        await assert.rejects(appendLearningEventToFirestore(aliceDb, 'alice', foreignEvent), /owner/);
        await assertFails(setDoc(doc(bobDb, 'users/alice/learningEvents', foreignEvent.eventId), {
          ...foreignEvent, createdAt: serverTimestamp(),
        }));
        await assertFails(
          appendLearningEventToFirestore(bobDb, 'alice', aliceEvent)
        );
        await assertFails(deleteDoc(doc(bobDb, 'users/alice/learningEvents', aliceEvent.eventId)));

        // Unverified user and verified user without a parent /users/{uid} doc cannot create events.
        const unverifiedCarolDb = toModularFirestore(
          env.authenticatedContext('carol', { email_verified: false }).firestore()
        );
        await assertFails(
          appendLearningEventToFirestore(
            unverifiedCarolDb,
            'carol',
            makeLearningEvent({ eventId: 'ev_carol_unverified', ownerId: 'carol' })
          )
        );

        const daveNoProfileDb = toModularFirestore(
          env.authenticatedContext('dave', { email_verified: true }).firestore()
        );
        await assertFails(
          appendLearningEventToFirestore(
            daveNoProfileDb,
            'dave',
            makeLearningEvent({ eventId: 'ev_dave_noprofile', ownerId: 'dave' })
          )
        );
      }
    );

    await t.test(
      'update immutability rejects updateDoc and direct setDoc overwrites on existing events',
      async () => {
        await env.clearFirestore();
        const aliceDb = toModularFirestore(
          env.authenticatedContext('alice', { email_verified: true }).firestore()
        );
        await seedAliceProfile(aliceDb);

        const event = makeLearningEvent({
          eventId: 'ev_immutable_001',
          durationSec: 50,
        });
        await appendLearningEventToFirestore(aliceDb, 'alice', event);

        const ref = doc(aliceDb, 'users', 'alice', 'learningEvents', event.eventId);
        await assertFails(updateDoc(ref, { durationSec: 120 }));
        await assertFails(
          setDoc(ref, makeRawEventDoc(event.eventId, 'alice', { durationSec: 120 }))
        );
      }
    );

    await t.test(
      'firestore.rules rejects malformed or forged learning event payloads on direct setDoc',
      async () => {
        await env.clearFirestore();
        const aliceDb = toModularFirestore(
          env.authenticatedContext('alice', { email_verified: true }).firestore()
        );
        await seedAliceProfile(aliceDb);

        const validId = 'ev_valid_baseline_01';
        await assertSucceeds(
          setDoc(
            doc(aliceDb, 'users', 'alice', 'learningEvents', validId),
            makeRawEventDoc(validId, 'alice')
          )
        );

        const invalidCases: Array<{ label: string; docId: string; data: Record<string, unknown> }> = [
          {
            label: 'wrong eventId != docId',
            docId: 'ev_bad_mismatch_doc',
            data: makeRawEventDoc('ev_different_event_id', 'alice'),
          },
          {
            label: 'forged createdAt != request.time',
            docId: 'ev_bad_created_at_01',
            data: makeRawEventDoc('ev_bad_created_at_01', 'alice', {
              createdAt: Timestamp.fromMillis(1_750_000_000_000),
            }),
          },
          {
            label: 'invalid contentId chapter 99/bad',
            docId: 'ev_bad_content_99_01',
            data: makeRawEventDoc('ev_bad_content_99_01', 'alice', {
              contentId: '99/bad',
            }),
          },
          {
            label: 'invalid contentId /bad',
            docId: 'ev_bad_content_slash',
            data: makeRawEventDoc('ev_bad_content_slash', 'alice', {
              contentId: '/bad',
            }),
          },
          {
            label: 'invalid chapter 0',
            docId: 'ev_bad_chapter_zero1',
            data: makeRawEventDoc('ev_bad_chapter_zero1', 'alice', {
              chapter: 0,
            }),
          },
          {
            label: 'invalid chapter 13',
            docId: 'ev_bad_chapter_13_01',
            data: makeRawEventDoc('ev_bad_chapter_13_01', 'alice', {
              chapter: 13,
            }),
          },
          {
            label: 'out-of-range durationSec > 7200',
            docId: 'ev_bad_duration_7201',
            data: makeRawEventDoc('ev_bad_duration_7201', 'alice', {
              durationSec: 7201,
            }),
          },
          {
            label: 'out-of-range confidence > 3',
            docId: 'ev_bad_confidence_4',
            data: makeRawEventDoc('ev_bad_confidence_4', 'alice', {
              kind: 'self_rating',
              confidence: 4,
            }),
          },
          {
            label: 'extra undeclared field',
            docId: 'ev_bad_extra_field_1',
            data: makeRawEventDoc('ev_bad_extra_field_1', 'alice', {
              extraField: 'forged',
            }),
          },
        ];

        for (const testCase of invalidCases) {
          try {
            await assertFails(
              setDoc(
                doc(aliceDb, 'users', 'alice', 'learningEvents', testCase.docId),
                testCase.data
              )
            );
          } catch (err) {
            assert.fail(`Expected rejection for ${testCase.label}: ${String(err)}`);
          }
        }
      }
    );

    await t.test('only an owner can append bounded, action-free study time', async () => {
      await env.clearFirestore();
      const alice = toModularFirestore(env.authenticatedContext('alice', { email_verified: true }).firestore());
      const bob = toModularFirestore(env.authenticatedContext('bob', { email_verified: true }).firestore());
      await seedAliceProfile(alice);
      const events = [1, 7200].map(durationSec =>
        makeLearningEvent({ eventId: 'ev_time_valid_' + durationSec, kind: 'study_time', durationSec })
      );
      for (const ev of events) await appendLearningEventToFirestore(alice, 'alice', ev);
      assert.deepEqual(await readAllLearningEvents(alice, 'alice'), events);
      const invalid = [
        { durationSec: 0 }, { durationSec: 7201 }, { durationSec: 1.5 },
        { viewMode: 'visual' }, { altSolIdx: 1 }, { stepsRevealed: 1 }, { totalSteps: 3 },
        { hintsUsed: 1 }, { outcome: 'solved_independent' }, { correct: true },
        { selectedIndex: 1 }, { isRetry: false }, { confidence: 3 },
      ];
      for (const [i, extra] of invalid.entries()) {
        const id = 'ev_bad_time_' + i;
        await assertFails(setDoc(doc(alice, 'users/alice/learningEvents/' + id),
          makeRawEventDoc(id, 'alice', { kind: 'study_time', ...extra })));
      }
      await assertFails(setDoc(doc(bob, 'users/alice/learningEvents/ev_foreign_time'),
        makeRawEventDoc('ev_foreign_time', 'alice', { kind: 'study_time' })));
      await assertFails(updateDoc(doc(alice, 'users/alice/learningEvents/' + events[0].eventId),
        { durationSec: 2 }));
    });

    await t.test(
      'syncPendingLearningEventsToFirestore caps batch size, skips bad events, and stops on permission denial',
      async () => {
        await env.clearFirestore();
        const aliceDb = toModularFirestore(
          env.authenticatedContext('alice', { email_verified: true }).firestore()
        );
        const bobDb = toModularFirestore(
          env.authenticatedContext('bob', { email_verified: true }).firestore()
        );
        await seedAliceProfile(aliceDb);

        const ev1 = makeLearningEvent({ eventId: 'ev_sync_batch_001', occurredAtMs: BASE_OCCURRED_AT_MS + 10 });
        const badLocal = makeLearningEvent({
          eventId: 'ev_sync_bad_local',
          contentId: '2/thm-2.1',
          chapter: 1,
          occurredAtMs: BASE_OCCURRED_AT_MS + 20,
        });
        const ev2 = makeLearningEvent({ eventId: 'ev_sync_batch_002', occurredAtMs: BASE_OCCURRED_AT_MS + 30 });
        const ev3 = makeLearningEvent({ eventId: 'ev_sync_batch_003', occurredAtMs: BASE_OCCURRED_AT_MS + 40 });

        // Transient single-event validation failure is skipped while respecting maxEventsPerPass = 3.
        const firstPass = await syncPendingLearningEventsToFirestore(
          aliceDb,
          'alice',
          [ev1, badLocal, ev2, ev3],
          3
        );
        assert.deepEqual(firstPass, {
          syncedIds: ['ev_sync_batch_001', 'ev_sync_batch_002'],
          permissionDenied: false,
        });

        const secondPass = await syncPendingLearningEventsToFirestore(aliceDb, 'alice', [ev3], 5);
        assert.deepEqual(secondPass, {
          syncedIds: ['ev_sync_batch_003'],
          permissionDenied: false,
        });

        // Permission denial stops immediately and flags permissionDenied: true.
        const deniedPass = await syncPendingLearningEventsToFirestore(bobDb, 'alice', [ev1, ev2], 5);
        assert.deepEqual(deniedPass, {
          syncedIds: [],
          permissionDenied: true,
        });
      }
    );

    await t.test(
      'authoritative learning-history reads reject offline and partial caches, preserve queued events and archived history, and sync after reconnect',
      async () => {
        await env.clearFirestore();
        const aliceRemoteDb = toModularFirestore(
          env.authenticatedContext('alice', { email_verified: true }).firestore()
        );
        const aliceColdOfflineDb = toModularFirestore(
          env.authenticatedContext('alice', { email_verified: true }).firestore()
        );
        const aliceDb = toModularFirestore(
          env.authenticatedContext('alice', { email_verified: true }).firestore()
        );
        await seedAliceProfile(aliceRemoteDb);

        const evHist1 = makeLearningEvent({
          eventId: 'ev_hist_archived_001',
          contentId: '1/thm-1.10',
          kind: 'study_visit',
          occurredAtMs: BASE_OCCURRED_AT_MS + 1000,
          durationSec: 60,
          viewMode: 'visual',
        });
        const evHist2 = makeLearningEvent({
          eventId: 'ev_hist_archived_002',
          contentId: '1/thm-1.10',
          kind: 'quick_check',
          occurredAtMs: BASE_OCCURRED_AT_MS + 2000,
          durationSec: 20,
          correct: true,
          isRetry: false,
          selectedIndex: 0,
        });
        const evHistRecent = makeLearningEvent({
          eventId: 'ev_hist_recent_003',
          contentId: '2/def-2.1',
          kind: 'practice_attempt',
          occurredAtMs: BASE_OCCURRED_AT_MS + 3000,
          durationSec: 120,
          outcome: 'solved_independent',
          stepsRevealed: 4,
          totalSteps: 4,
          hintsUsed: 0,
        });

        await appendLearningEventToFirestore(aliceRemoteDb, 'alice', evHist1);
        await appendLearningEventToFirestore(aliceRemoteDb, 'alice', evHist2);
        await appendLearningEventToFirestore(aliceRemoteDb, 'alice', evHistRecent);

        // Build synced local history where older server-backed events are compacted into archivedRollups.
        const storage = createMemoryStorage();
        let initialEnvelope = createEmptyLearningHistoryEnvelope('alice');
        initialEnvelope = appendLearningEventToEnvelope(initialEnvelope, evHist1, {
          ownerId: 'alice',
          markPending: false,
          maxEvents: 1,
        }).envelope;
        initialEnvelope = appendLearningEventToEnvelope(initialEnvelope, evHist2, {
          ownerId: 'alice',
          markPending: false,
          maxEvents: 1,
        }).envelope;
        initialEnvelope = appendLearningEventToEnvelope(initialEnvelope, evHistRecent, {
          ownerId: 'alice',
          markPending: false,
          maxEvents: 1,
        }).envelope;
        saveLocalLearningHistory(
          { ...initialEnvelope, lastSyncedAtMs: BASE_OCCURRED_AT_MS + 4000 },
          { storage, ownerId: 'alice' }
        );

        // Cold/empty offline cache: raw getDocs returns empty cache, authoritative read rejects, reconnect succeeds.
        await disableNetwork(aliceColdOfflineDb);
        const coldQuery = query(
          collection(aliceColdOfflineDb, 'users', 'alice', 'learningEvents'),
          where('ownerId', '==', 'alice'),
          orderBy(documentId()),
          limit(100)
        );
        const coldCachedSnap = await getDocs(coldQuery);
        assert.equal(coldCachedSnap.metadata.fromCache, true);
        assert.equal(coldCachedSnap.size, 0);
        await assert.rejects(
          () => readAllLearningEvents(aliceColdOfflineDb, 'alice'),
          (err) => {
            assert.equal(isFirestorePermissionDenied(err), false);
            return true;
          }
        );

        await enableNetwork(aliceColdOfflineDb);
        const coldReconnected = await readAllLearningEvents(aliceColdOfflineDb, 'alice');
        assert.deepEqual(
          coldReconnected.map((ev) => ev.eventId),
          [evHist1.eventId, evHist2.eventId, evHistRecent.eventId]
        );

        // Partial offline cache: aliceDb caches only evHist1, goes offline, and must reject authoritative reads.
        let unpinPartialCache: (() => void) | undefined;
        try {
          unpinPartialCache = await pinServerDocInCache(
            doc(aliceDb, 'users', 'alice', 'learningEvents', evHist1.eventId)
          );
          await disableNetwork(aliceDb);

          const aliceQuery = query(
            collection(aliceDb, 'users', 'alice', 'learningEvents'),
            where('ownerId', '==', 'alice'),
            orderBy(documentId()),
            limit(100)
          );
          const partialCachedSnap = await getDocs(aliceQuery);
          assert.equal(partialCachedSnap.metadata.fromCache, true);
          assert.equal(partialCachedSnap.size, 1);
          assert.equal(partialCachedSnap.docs[0].id, evHist1.eventId);

          await assert.rejects(
            () => readAllLearningEvents(aliceDb, 'alice'),
            (err) => {
              assert.equal(isFirestorePermissionDenied(err), false);
              return true;
            }
          );

          // Remote device appends an event while aliceDb is offline; locally, Alice queues offline events
          // and compacts one pending event into unsyncedRollups alongside synced archivedRollups.
          const evRemoteWhileOffline = makeLearningEvent({
            eventId: 'ev_remote_offline_004',
            contentId: '6/thm-6.2',
            kind: 'self_rating',
            occurredAtMs: BASE_OCCURRED_AT_MS + 5000,
            durationSec: 10,
            confidence: 3,
          });
          await appendLearningEventToFirestore(aliceRemoteDb, 'alice', evRemoteWhileOffline);

          const evLocalArchived = makeLearningEvent({
            eventId: 'ev_local_unsynced_01',
            contentId: '3/thm-3.1',
            kind: 'study_visit',
            occurredAtMs: BASE_OCCURRED_AT_MS + 6000,
            durationSec: 35,
            viewMode: 'algebraic',
          });
          const evQueuedOffline1 = makeLearningEvent({
            eventId: 'ev_queued_offline_005',
            contentId: '5/thm-5.13',
            kind: 'quick_check',
            occurredAtMs: BASE_OCCURRED_AT_MS + 7000,
            durationSec: 18,
            correct: true,
            isRetry: false,
            selectedIndex: 1,
          });
          const evQueuedOffline2 = makeLearningEvent({
            eventId: 'ev_queued_offline_006',
            contentId: '8/thm-8.5',
            kind: 'study_visit',
            occurredAtMs: BASE_OCCURRED_AT_MS + 8000,
            durationSec: 25,
            viewMode: 'split',
          });

          appendLocalLearningEvent(evLocalArchived, {
            ownerId: 'alice',
            markPending: true,
            persist: true,
            storage,
            maxEvents: 2,
          });
          appendLocalLearningEvent(evQueuedOffline1, {
            ownerId: 'alice',
            markPending: true,
            persist: true,
            storage,
            maxEvents: 2,
          });
          appendLocalLearningEvent(evQueuedOffline2, {
            ownerId: 'alice',
            markPending: true,
            persist: true,
            storage,
            maxEvents: 2,
          });

          const envelopeBox: { current: LocalLearningHistoryEnvelope } = {
            current: loadLocalLearningHistory(storage, 'alice'),
          };
          const blockedBox = { current: false };
          const aliceAdapter: LearningHistoryCloudAdapter = {
            loadAllCloudLearningEvents: (uid) => readAllLearningEvents(aliceDb, uid),
            pushPendingCloudLearningEvents: (uid, events, maxEventsPerPass) =>
              syncPendingLearningEventsToFirestore(aliceDb, uid, events, maxEventsPerPass),
            isFirestorePermissionDenied,
          };

          const offlineOutcome = await mergeAndSyncHistoryController({
            uid: 'alice',
            getLatestLocalEnvelope: () => envelopeBox.current,
            applyLocalEnvelope: (next) => {
              envelopeBox.current = next;
            },
            setCloudEventsBlocked: (blocked) => {
              blockedBox.current = blocked;
            },
            isCancelled: () => false,
            loadCloudAdapter: async () => aliceAdapter,
            storage,
            nowMs: BASE_OCCURRED_AT_MS + 9000,
          });

          assert.equal(offlineOutcome.cancelled, false);
          assert.equal(offlineOutcome.cloudEventsBlocked, false);
          assert.equal(blockedBox.current, false);
          assert.equal(offlineOutcome.syncedCount, 0);

          const persistedOffline = loadLocalLearningHistory(storage, 'alice');
          assert.deepEqual(persistedOffline.pendingUploadIds, [
            evQueuedOffline1.eventId,
            evQueuedOffline2.eventId,
          ]);
          assert.equal(persistedOffline.lastSyncedAtMs, BASE_OCCURRED_AT_MS + 4000);
          assert.equal(persistedOffline.archivedRollups['1/thm-1.10']?.visitCount, 1);
          assert.equal(persistedOffline.archivedRollups['1/thm-1.10']?.quickCheckFirstCorrect, 1);
          assert.equal(persistedOffline.archivedRollups['2/def-2.1']?.independentSolves, 1);
          assert.equal(persistedOffline.archivedRollups['3/thm-3.1']?.visitCount, 1);
          assert.equal(persistedOffline.unsyncedRollups?.['3/thm-3.1']?.totalStudySec, 35);

          const offlineSummaries = reduceEnvelopeSummaries(persistedOffline);
          assert.equal(offlineSummaries['1/thm-1.10']?.visitCount, 1);
          assert.equal(offlineSummaries['1/thm-1.10']?.quickCheckFirstCorrect, 1);
          assert.equal(offlineSummaries['2/def-2.1']?.independentSolves, 1);
          assert.equal(offlineSummaries['3/thm-3.1']?.visitCount, 1);
          assert.equal(offlineSummaries['5/thm-5.13']?.quickCheckFirstCorrect, 1);
          assert.equal(offlineSummaries['8/thm-8.5']?.visitCount, 1);

          const offlineStats = computeLearningHistoryStats(
            persistedOffline,
            offlineSummaries,
            blockedBox.current
          );
          assert.equal(offlineStats.eventCount, 2);
          assert.equal(offlineStats.trackedConcepts, 5);
          assert.equal(offlineStats.archivedCount, 4);
          assert.equal(offlineStats.pendingSyncCount, 2);
          assert.equal(offlineStats.cloudEventsBlocked, false);

          // Reconnect: authoritative read fetches all server events and controller flushes queued records.
          unpinPartialCache();
          unpinPartialCache = undefined;
          await enableNetwork(aliceDb);

          const serverBeforeSync = await readAllLearningEvents(aliceDb, 'alice');
          assert.deepEqual(
            serverBeforeSync.map((ev) => ev.eventId),
            [
              evHist1.eventId,
              evHist2.eventId,
              evHistRecent.eventId,
              evRemoteWhileOffline.eventId,
            ]
          );

          envelopeBox.current = loadLocalLearningHistory(storage, 'alice');
          const reconnectOutcome = await mergeAndSyncHistoryController({
            uid: 'alice',
            getLatestLocalEnvelope: () => envelopeBox.current,
            applyLocalEnvelope: (next) => {
              envelopeBox.current = next;
            },
            setCloudEventsBlocked: (blocked) => {
              blockedBox.current = blocked;
            },
            isCancelled: () => false,
            loadCloudAdapter: async () => aliceAdapter,
            storage,
            nowMs: BASE_OCCURRED_AT_MS + 10_000,
          });

          assert.equal(reconnectOutcome.cancelled, false);
          assert.equal(reconnectOutcome.cloudEventsBlocked, false);
          assert.equal(blockedBox.current, false);
          assert.equal(reconnectOutcome.syncedCount, 2);

          const finalStored = loadLocalLearningHistory(storage, 'alice');
          assert.deepEqual(finalStored.pendingUploadIds, []);
          assert.equal(finalStored.lastSyncedAtMs, BASE_OCCURRED_AT_MS + 10_000);
          assert.equal(finalStored.unsyncedRollups?.['3/thm-3.1']?.visitCount, 1);
          assert.equal(finalStored.archivedRollups['3/thm-3.1']?.totalStudySec, 35);

          const finalSummaries = reduceEnvelopeSummaries(finalStored);
          assert.equal(finalSummaries['1/thm-1.10']?.visitCount, 1);
          assert.equal(finalSummaries['1/thm-1.10']?.quickCheckFirstCorrect, 1);
          assert.equal(finalSummaries['2/def-2.1']?.independentSolves, 1);
          assert.equal(finalSummaries['3/thm-3.1']?.visitCount, 1);
          assert.equal(finalSummaries['5/thm-5.13']?.quickCheckFirstCorrect, 1);
          assert.equal(finalSummaries['6/thm-6.2']?.latestConfidence, 3);
          assert.equal(finalSummaries['8/thm-8.5']?.visitCount, 1);

          const finalStats = computeLearningHistoryStats(
            finalStored,
            finalSummaries,
            blockedBox.current
          );
          assert.equal(finalStats.eventCount, 6);
          assert.equal(finalStats.trackedConcepts, 6);
          assert.equal(finalStats.archivedCount, 1);
          assert.equal(finalStats.pendingSyncCount, 0);
          assert.equal(finalStats.cloudEventsBlocked, false);

          const serverAfterSync = await readAllLearningEvents(aliceDb, 'alice');
          assert.deepEqual(
            serverAfterSync.map((ev) => ev.eventId),
            [
              evHist1.eventId,
              evHist2.eventId,
              evHistRecent.eventId,
              evRemoteWhileOffline.eventId,
              evQueuedOffline1.eventId,
              evQueuedOffline2.eventId,
            ]
          );

          const remoteVerify = await readAllLearningEvents(aliceRemoteDb, 'alice');
          assert.deepEqual(
            remoteVerify.map((ev) => ev.eventId),
            serverAfterSync.map((ev) => ev.eventId)
          );
        } finally {
          unpinPartialCache?.();
        }
      }
    );
  } finally {
    await env.cleanup();
  }
});
