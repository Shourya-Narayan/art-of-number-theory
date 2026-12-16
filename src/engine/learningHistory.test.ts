import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import type { ContentId } from '../data/contentIdentity';
import {
  EVENT_ID_PATTERN,
  LEARNING_EVENT_KINDS,
  LEARNING_HISTORY_SCHEMA_VERSION,
  MAX_LOCAL_LEARNING_EVENTS,
  MAX_OCCURRED_AT_MS,
  MAX_SYNC_EVENTS_PER_PASS,
  MIN_OCCURRED_AT_MS,
  PRACTICE_OUTCOMES,
  STUDY_VISIT_DWELL_MS,
  STUDY_VISIT_THROTTLE_MS,
  appendLearningEventToEnvelope,
  compactLearningEvents,
  createEmptyLearningHistoryEnvelope,
  createLearningEventId,
  getLocalDayKey,
  mergeLearningHistories,
  normalizeLearningHistoryEnvelope,
  parseLearningHistoryImport,
  reduceLearningHistory,
  sanitizeLearningEvent,
  serializeLearningHistoryExport,
  type LearningEvent,
  type PracticeOutcome,
} from './learningHistory';

const BASE_TS = new Date(2026, 2, 10, 12, 0, 0, 0).getTime(); // 2026-03-10 local noon (>= MIN_OCCURRED_AT_MS)
const DAY_MS = 24 * 60 * 60 * 1000;

function makeEvent(
  overrides: Partial<LearningEvent> & { eventId: string; kind?: LearningEvent['kind'] }
): LearningEvent {
  const contentId = (overrides.contentId ?? '1/thm-1.10') as ContentId;
  const slashIdx = contentId.indexOf('/');
  const chapter = overrides.chapter ?? Number(contentId.slice(0, slashIdx));
  const localId = contentId.slice(slashIdx + 1);
  return {
    schemaVersion: 1,
    ownerId: 'local',
    itemKey: `ch${chapter}_${localId.replace(/[^a-zA-Z0-9_-]/g, '_')}`,
    chapter,
    contentId,
    kind: 'study_visit',
    occurredAtMs: BASE_TS,
    durationSec: 30,
    ...overrides,
  };
}

test('learningHistory stays dependency-isolated and obeys repo prose hygiene', () => {
  const sourcePath = path.resolve(process.cwd(), 'src', 'engine', 'learningHistory.ts');
  const sourceText = fs.readFileSync(sourcePath, 'utf8');

  const staticImportMatches = Array.from(
    sourceText.matchAll(/^\s*import\s+(?:type\s+)?[\s\S]*?\s+from\s+['"]([^'"]+)['"]\s*;/gm),
    (match) => match[1]
  );
  assert.deepEqual(
    [...staticImportMatches].sort(),
    ['../data/contentIdentity', '../data/types', '../lib/studyValidation']
  );

  assert.equal(/\bimport\s*\(/.test(sourceText), false);
  assert.equal(/\brequire\s*\(/.test(sourceText), false);

  for (const forbidden of [
    /\breact\b/i,
    /\bfirebase\b/i,
    /\bkatex\b/i,
    /\bwindow\b/,
    /\bdocument\b/,
    /\blocalStorage\b/,
    /\bsessionStorage\b/,
    /\bnode:/,
  ]) {
    assert.equal(forbidden.test(sourceText), false, `Forbidden reference matched: ${forbidden}`);
  }

  assert.equal(sourceText.includes('\u2014'), false);
});

test('constants, createLearningEventId, and getLocalDayKey expose expected contracts', () => {
  assert.equal(LEARNING_HISTORY_SCHEMA_VERSION, 1);
  assert.equal(MAX_LOCAL_LEARNING_EVENTS, 1500);
  assert.equal(MAX_SYNC_EVENTS_PER_PASS, 40);
  assert.equal(STUDY_VISIT_DWELL_MS, 15_000);
  assert.equal(STUDY_VISIT_THROTTLE_MS, 1_800_000);
  assert.equal(MIN_OCCURRED_AT_MS, 1_700_000_000_000);
  assert.equal(MAX_OCCURRED_AT_MS, 4_102_444_800_000);
  assert.deepEqual(LEARNING_EVENT_KINDS, [
    'study_visit',
    'quick_check',
    'practice_attempt',
    'self_rating',
    'study_time',
  ]);
  assert.deepEqual(PRACTICE_OUTCOMES, [
    'solved_independent',
    'solved_with_hints',
    'revealed_solution',
    'skipped',
  ]);

  const ids = new Set<string>();
  for (let i = 0; i < 400; i++) {
    const id = createLearningEventId(BASE_TS + i);
    assert.equal(EVENT_ID_PATTERN.test(id), true, `Bad generated ID: ${id}`);
    ids.add(id);
  }
  assert.equal(ids.size, 400);

  const day1 = new Date(2026, 4, 3, 0, 5, 0, 0).getTime();
  const day1Late = new Date(2026, 4, 3, 23, 55, 0, 0).getTime();
  const day2 = new Date(2026, 4, 4, 0, 5, 0, 0).getTime();
  assert.equal(getLocalDayKey(day1), '2026-05-03');
  assert.equal(getLocalDayKey(day1Late), '2026-05-03');
  assert.equal(getLocalDayKey(day2), '2026-05-04');
});

test('sanitizeLearningEvent validates action events and strictly rejects malformed inputs', () => {
  const visit = sanitizeLearningEvent(
    {
      eventId: 'ev_visit_0001',
      contentId: '1/Thm-1.10',
      kind: 'study_visit',
      occurredAtMs: MIN_OCCURRED_AT_MS,
      durationSec: 0,
      viewMode: 'split',
      altSolIdx: 0,
      itemKey: 'stale_wrong_key',
    },
    'user_99'
  );
  assert.deepEqual(visit, {
    schemaVersion: 1,
    eventId: 'ev_visit_0001',
    ownerId: 'user_99',
    contentId: '1/thm-1.10',
    itemKey: 'ch1_thm-1_10',
    chapter: 1,
    kind: 'study_visit',
    occurredAtMs: MIN_OCCURRED_AT_MS,
    durationSec: 0,
    viewMode: 'split',
    altSolIdx: 0,
  });

  const qc = sanitizeLearningEvent({
    schemaVersion: 1,
    eventId: 'ev_qc_000001',
    ownerId: 'uid-abc',
    contentId: '11/thm-11.4',
    chapter: 11,
    kind: 'quick_check',
    occurredAtMs: MAX_OCCURRED_AT_MS,
    durationSec: 7200,
    correct: true,
    isRetry: false,
    selectedIndex: 10,
  });
  assert.deepEqual(qc, {
    schemaVersion: 1,
    eventId: 'ev_qc_000001',
    ownerId: 'uid-abc',
    contentId: '11/thm-11.4',
    itemKey: 'ch11_thm-11_4',
    chapter: 11,
    kind: 'quick_check',
    occurredAtMs: MAX_OCCURRED_AT_MS,
    durationSec: 7200,
    correct: true,
    isRetry: false,
    selectedIndex: 10,
  });

  const practice = sanitizeLearningEvent({
    eventId: 'ev_practice1',
    contentId: '3/we-3.17',
    kind: 'practice_attempt',
    occurredAtMs: BASE_TS,
    durationSec: 185,
    outcome: 'solved_with_hints',
    stepsRevealed: 20,
    totalSteps: 20,
    hintsUsed: 10,
    altSolIdx: 10,
    viewMode: 'algebraic',
  });
  assert.ok(practice);
  assert.equal(practice.outcome, 'solved_with_hints');
  assert.equal(practice.stepsRevealed, 20);
  assert.equal(practice.totalSteps, 20);
  assert.equal(practice.hintsUsed, 10);

  const rating = sanitizeLearningEvent({
    eventId: 'ev_rating_01',
    contentId: '12/nt-roadmap-dag',
    kind: 'self_rating',
    occurredAtMs: BASE_TS,
    durationSec: 5,
    confidence: 3,
  });
  assert.ok(rating);
  assert.equal(rating.confidence, 3);

  const validBase = {
    schemaVersion: 1,
    eventId: 'ev_valid_001',
    contentId: '1/thm-1.10',
    kind: 'study_visit',
    occurredAtMs: BASE_TS,
    durationSec: 25,
  };

  const invalidCases: unknown[] = [
    null,
    undefined,
    'string',
    42,
    [],
    { ...validBase, schemaVersion: 2 },
    { ...validBase, eventId: undefined },
    { ...validBase, eventId: 'short' },
    { ...validBase, eventId: 'a'.repeat(65) },
    { ...validBase, eventId: 'bad event id!' },
    { ...validBase, contentId: 'ch1/thm-1.10' },
    { ...validBase, contentId: '0/thm-1.10' },
    { ...validBase, contentId: '13/thm-1.10' },
    { ...validBase, contentId: '01/thm-1.10' },
    { ...validBase, contentId: ' 1/thm-1.10 ' },
    { ...validBase, contentId: '1/bad id' },
    { ...validBase, chapter: 2 },
    { ...validBase, chapter: 1.5 },
    { ...validBase, kind: 'unknown_kind' },
    { ...validBase, occurredAtMs: MIN_OCCURRED_AT_MS - 1 },
    { ...validBase, occurredAtMs: MAX_OCCURRED_AT_MS + 1 },
    { ...validBase, occurredAtMs: Number.NaN },
    { ...validBase, durationSec: -1 },
    { ...validBase, durationSec: 7201 },
    { ...validBase, durationSec: 12.5 },
    { ...validBase, viewMode: '3d' },
    { ...validBase, altSolIdx: -1 },
    { ...validBase, altSolIdx: 11 },
    { ...validBase, stepsRevealed: -1 },
    { ...validBase, stepsRevealed: 21 },
    { ...validBase, totalSteps: 0 },
    { ...validBase, totalSteps: 21 },
    { ...validBase, hintsUsed: -1 },
    { ...validBase, hintsUsed: 11 },
    { ...validBase, outcome: 'cheated' },
    { ...validBase, correct: 'yes' },
    { ...validBase, isRetry: 1 },
    { ...validBase, selectedIndex: -1 },
    { ...validBase, selectedIndex: 11 },
    { ...validBase, confidence: 0 },
    { ...validBase, confidence: 4 },
    { ...validBase, confidence: 1.5 },
  ];

  for (const invalid of invalidCases) {
    assert.equal(sanitizeLearningEvent(invalid), null, `Expected rejection for ${JSON.stringify(invalid)}`);
  }
});

test('reduceLearningHistory is order-independent, idempotent on duplicate eventIds, and accurately tracks retries, outcomes, and distinctStudyDays', () => {
  const events: LearningEvent[] = [
    makeEvent({
      eventId: 'ev_01_visit_d1',
      kind: 'study_visit',
      occurredAtMs: BASE_TS,
      durationSec: 40,
    }),
    makeEvent({
      eventId: 'ev_02_visit_d1_same_day',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 3600_000,
      durationSec: 20,
    }),
    makeEvent({
      eventId: 'ev_03_qc_first_wrong',
      kind: 'quick_check',
      occurredAtMs: BASE_TS + 1000,
      durationSec: 10,
      correct: false,
      isRetry: false,
      selectedIndex: 0,
    }),
    makeEvent({
      eventId: 'ev_04_qc_retry_right',
      kind: 'quick_check',
      occurredAtMs: BASE_TS + 2000,
      durationSec: 5,
      correct: true,
      isRetry: true,
      selectedIndex: 2,
    }),
    // Same timestamp tie-break: ev_05_qc_tie_b > ev_05_qc_tie_a
    makeEvent({
      eventId: 'ev_05_qc_tie_a',
      kind: 'quick_check',
      occurredAtMs: BASE_TS + DAY_MS,
      durationSec: 8,
      correct: false,
    }),
    makeEvent({
      eventId: 'ev_05_qc_tie_b',
      kind: 'quick_check',
      occurredAtMs: BASE_TS + DAY_MS,
      durationSec: 7,
      correct: true,
    }),
    makeEvent({
      eventId: 'ev_06_prac_indep',
      kind: 'practice_attempt',
      occurredAtMs: BASE_TS + DAY_MS + 1000,
      durationSec: 120,
      outcome: 'solved_independent',
    }),
    makeEvent({
      eventId: 'ev_07_prac_hints',
      kind: 'practice_attempt',
      occurredAtMs: BASE_TS + DAY_MS + 2000,
      durationSec: 90,
      outcome: 'solved_with_hints',
    }),
    makeEvent({
      eventId: 'ev_08_prac_reveal',
      kind: 'practice_attempt',
      occurredAtMs: BASE_TS + 2 * DAY_MS,
      durationSec: 60,
      outcome: 'revealed_solution',
    }),
    makeEvent({
      eventId: 'ev_09_prac_skip',
      kind: 'practice_attempt',
      occurredAtMs: BASE_TS + 2 * DAY_MS + 1000,
      durationSec: 15,
      outcome: 'skipped',
    }),
    makeEvent({
      eventId: 'ev_10_rating_1',
      kind: 'self_rating',
      occurredAtMs: BASE_TS + 100,
      durationSec: 2,
      confidence: 1,
    }),
    makeEvent({
      eventId: 'ev_11_rating_3',
      kind: 'self_rating',
      occurredAtMs: BASE_TS + 2 * DAY_MS + 5000,
      durationSec: 3,
      confidence: 3,
    }),
  ];

  const baseline = reduceLearningHistory(events);
  const s = baseline['1/thm-1.10'];
  assert.ok(s);
  assert.equal(s.visitCount, 2);
  assert.equal(s.totalStudySec, 40 + 20 + 10 + 5 + 8 + 7 + 120 + 90 + 60 + 15 + 2 + 3);
  // 3 first-attempt quick checks (ev_03 false, ev_05_qc_tie_a false, ev_05_qc_tie_b true), 1 retry excluded
  assert.equal(s.quickCheckFirstAttempts, 3);
  assert.equal(s.quickCheckFirstCorrect, 1);
  assert.equal(s.lastQuickCheckCorrect, true);
  assert.equal(s.lastQuickCheckAtMs, BASE_TS + DAY_MS);

  assert.equal(s.practiceAttempts, 4);
  assert.equal(s.independentSolves, 1);
  assert.equal(s.hintedSolves, 1);
  assert.equal(s.revealedAttempts, 1);
  assert.equal(s.skippedAttempts, 1);
  assert.equal(s.lastAttemptOutcome, 'skipped');
  assert.equal(s.lastIndependentSolveAtMs, BASE_TS + DAY_MS + 1000);
  assert.equal(s.latestConfidence, 3);
  assert.equal(s.latestConfidenceAtMs, BASE_TS + 2 * DAY_MS + 5000);
  assert.equal(s.firstSeenAtMs, BASE_TS);
  assert.equal(s.lastActivityAtMs, BASE_TS + 2 * DAY_MS + 5000);
  assert.equal(s.distinctStudyDays, 3);

  // Shuffled order + duplicated eventIds must yield identical summary
  const reversedWithDupes = [...events].reverse().concat([events[0], events[4], events[8]]);
  const fromShuffled = reduceLearningHistory(reversedWithDupes);
  assert.deepEqual(fromShuffled, baseline);
});

test('compactLearningEvents preserves 100% lossless summary parity across 1600+ synthetic events', () => {
  const items: ContentId[] = [
    '1/thm-1.10',
    '2/def-2.1',
    '3/we-3.17',
    '7/thm-7.8',
    '11/l3.4',
    '12/nt-roadmap-dag',
  ];
  const outcomes: PracticeOutcome[] = [
    'solved_independent',
    'solved_with_hints',
    'revealed_solution',
    'skipped',
  ];

  const synthetic: LearningEvent[] = [];
  for (let i = 0; i < 1680; i++) {
    const contentId = items[i % items.length];
    const dayOffset = Math.floor(i / 60);
    // Deliberately create timestamp ties every 7th event
    const ts = BASE_TS + dayOffset * DAY_MS + Math.floor(i / 7) * 5000;
    const mod = i % 4;
    const eventId = `ev_syn_${String(i).padStart(4, '0')}_${(i * 7919) % 1000}`;

    if (mod === 0) {
      synthetic.push(
        makeEvent({
          eventId,
          contentId,
          kind: 'study_visit',
          occurredAtMs: ts,
          durationSec: 15 + (i % 120),
          viewMode: i % 3 === 0 ? 'visual' : i % 3 === 1 ? 'algebraic' : 'split',
        })
      );
    } else if (mod === 1) {
      synthetic.push(
        makeEvent({
          eventId,
          contentId,
          kind: 'quick_check',
          occurredAtMs: ts,
          durationSec: 4 + (i % 20),
          correct: i % 5 !== 0,
          isRetry: i % 8 === 1,
          selectedIndex: i % 4,
        })
      );
    } else if (mod === 2) {
      synthetic.push(
        makeEvent({
          eventId,
          contentId,
          kind: 'practice_attempt',
          occurredAtMs: ts,
          durationSec: 30 + (i % 300),
          outcome: outcomes[(i >> 2) % outcomes.length],
          hintsUsed: i % 3,
          stepsRevealed: i % 6,
          totalSteps: 6,
        })
      );
    } else {
      synthetic.push(
        makeEvent({
          eventId,
          contentId,
          kind: 'self_rating',
          occurredAtMs: ts,
          durationSec: 2,
          confidence: ((i % 3) + 1) as 1 | 2 | 3,
        })
      );
    }
  }

  // Deterministic pseudo-shuffle
  const shuffled = [...synthetic].sort((a, b) => {
    const ha = (a.occurredAtMs * 31 + a.eventId.charCodeAt(8)) % 997;
    const hb = (b.occurredAtMs * 31 + b.eventId.charCodeAt(8)) % 997;
    return ha - hb;
  });

  const before = reduceLearningHistory(shuffled);

  const compacted1500 = compactLearningEvents(shuffled, undefined, MAX_LOCAL_LEARNING_EVENTS);
  assert.equal(compacted1500.events.length, MAX_LOCAL_LEARNING_EVENTS);
  assert.deepEqual(
    reduceLearningHistory(compacted1500.events, compacted1500.archivedRollups),
    before
  );

  // Multi-stage progressive compaction down to 400 and then 0 must remain lossless
  const compacted400 = compactLearningEvents(
    compacted1500.events,
    compacted1500.archivedRollups,
    400
  );
  assert.equal(compacted400.events.length, 400);
  assert.deepEqual(
    reduceLearningHistory(compacted400.events, compacted400.archivedRollups),
    before
  );

  const compactedZero = compactLearningEvents(compacted400.events, compacted400.archivedRollups, 0);
  assert.equal(compactedZero.events.length, 0);
  assert.deepEqual(
    reduceLearningHistory(compactedZero.events, compactedZero.archivedRollups),
    before
  );
});

test('appendLearningEventToEnvelope and normalizeLearningHistoryEnvelope maintain caps, idempotency, and pendingUploadIds', () => {
  let env = createEmptyLearningHistoryEnvelope();
  assert.equal(env.schemaVersion, 1);
  assert.deepEqual(env.events, []);
  assert.deepEqual(env.pendingUploadIds, []);
  assert.equal(env.lastSyncedAtMs, null);

  const r1 = appendLearningEventToEnvelope(
    env,
    {
      eventId: 'ev_append_01',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS,
      durationSec: 25.6, // rounds to 26
    },
    { maxEvents: 2 }
  );
  env = r1.envelope;
  assert.equal(r1.event.durationSec, 26);
  assert.deepEqual(env.pendingUploadIds, ['ev_append_01']);

  // Duplicate eventId is idempotent
  const dup = appendLearningEventToEnvelope(
    env,
    {
      eventId: 'ev_append_01',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS,
      durationSec: 99,
    },
    { maxEvents: 2 }
  );
  assert.equal(dup.envelope.events.length, 1);
  assert.equal(dup.event.durationSec, 26);

  // Appending 2 more pending events evicts ev_append_01 from retained events AND pendingUploadIds
  // while preserving ev_append_01 in both archivedRollups and unsyncedRollups.
  const r2 = appendLearningEventToEnvelope(
    env,
    {
      contentId: '1/thm-1.10',
      kind: 'quick_check',
      occurredAtMs: BASE_TS + 1000,
      durationSec: 5,
      correct: true,
    },
    { maxEvents: 2 }
  );
  env = r2.envelope;
  const r3 = appendLearningEventToEnvelope(
    env,
    {
      contentId: '1/thm-1.10',
      kind: 'self_rating',
      occurredAtMs: BASE_TS + 2000,
      durationSec: 1,
      confidence: 2,
    },
    { maxEvents: 2 }
  );
  env = r3.envelope;

  assert.equal(env.events.length, 2);
  assert.equal(env.pendingUploadIds.includes('ev_append_01'), false);
  assert.deepEqual(env.pendingUploadIds, [r2.event.eventId, r3.event.eventId]);
  assert.equal(reduceLearningHistory(env.events, env.archivedRollups)['1/thm-1.10'].visitCount, 1);
  assert.equal(env.unsyncedRollups?.['1/thm-1.10']?.visitCount, 1);

  // markPending: false keeps the event out of pendingUploadIds (e.g. incognito mode)
  const nonPending = appendLearningEventToEnvelope(
    createEmptyLearningHistoryEnvelope('incognito'),
    {
      contentId: '1/thm-1.10',
      kind: 'self_rating',
      occurredAtMs: BASE_TS + 3000,
      durationSec: 1,
      confidence: 3,
    },
    { ownerId: 'incognito', markPending: false, maxEvents: 2 }
  ).envelope;
  assert.equal(nonPending.events.length, 1);
  assert.deepEqual(nonPending.pendingUploadIds, []);

  assert.throws(() => {
    appendLearningEventToEnvelope(env, {
      contentId: 'bad/id' as ContentId,
      kind: 'study_visit',
      occurredAtMs: BASE_TS,
      durationSec: 10,
    });
  });

  // normalizeLearningHistoryEnvelope filters stale pending IDs, invalid events, and corrupt rollups
  const normalized = normalizeLearningHistoryEnvelope({
    schemaVersion: 1,
    events: [
      r1.event,
      { ...r1.event }, // duplicate
      { eventId: 'bad', contentId: '1/thm-1.10' }, // invalid
    ],
    archivedRollups: {
      '1/Thm-1.10': {
        contentId: '1/thm-1.10',
        visitCount: 3,
        totalStudySec: 90,
        distinctDayKeys: ['2026-03-09', 'not-a-day', '2026-03-09'],
      },
      'bad-key': { visitCount: 99 },
    },
    pendingUploadIds: ['ev_append_01', 'ev_append_01', 'ev_nonexistent'],
    lastSyncedAtMs: BASE_TS + 5000,
  });
  assert.equal(normalized.events.length, 1);
  assert.deepEqual(normalized.pendingUploadIds, ['ev_append_01']);
  assert.deepEqual(normalized.archivedRollups['1/thm-1.10'].distinctDayKeys, ['2026-03-09']);
  assert.equal(Object.keys(normalized.archivedRollups).length, 1);
  assert.equal(normalized.lastSyncedAtMs, BASE_TS + 5000);
});

test('mergeLearningHistories performs CRDT set-union, computes sorted toUpload, and compacts cleanly', () => {
  const localOnlyOld = makeEvent({
    eventId: 'ev_local_001',
    contentId: '1/thm-1.10',
    kind: 'study_visit',
    occurredAtMs: BASE_TS + 1000,
    durationSec: 30,
  });
  const shared = makeEvent({
    eventId: 'ev_shared_01',
    contentId: '1/thm-1.10',
    kind: 'quick_check',
    occurredAtMs: BASE_TS + 2000,
    durationSec: 10,
    correct: true,
  });
  const localOnlyNew = makeEvent({
    eventId: 'ev_local_002',
    contentId: '2/def-2.1',
    kind: 'self_rating',
    occurredAtMs: BASE_TS + 4000,
    durationSec: 2,
    confidence: 3,
  });
  const cloudOnly = makeEvent({
    eventId: 'ev_cloud_001',
    ownerId: 'uid-42',
    contentId: '2/def-2.1',
    kind: 'practice_attempt',
    occurredAtMs: BASE_TS + 3000,
    durationSec: 95,
    outcome: 'solved_independent',
  });

  const localEnv = normalizeLearningHistoryEnvelope({
    schemaVersion: 1,
    events: [localOnlyNew, shared, localOnlyOld],
    archivedRollups: {},
    pendingUploadIds: ['ev_local_001', 'ev_shared_01', 'ev_local_002'],
    lastSyncedAtMs: null,
  });

  const plan = mergeLearningHistories(
    localEnv,
    [{ ...shared, ownerId: 'uid-42' }, cloudOnly],
    { ownerId: 'uid-42', nowMs: BASE_TS + 10_000 }
  );

  assert.deepEqual(
    plan.toUpload.map((ev) => ev.eventId),
    ['ev_local_001', 'ev_local_002']
  );
  assert.equal(plan.toUpload[0].ownerId, 'uid-42');
  assert.equal(plan.toUpload[1].ownerId, 'uid-42');
  assert.deepEqual(
    plan.merged.events.map((ev) => ev.eventId),
    ['ev_local_001', 'ev_shared_01', 'ev_cloud_001', 'ev_local_002']
  );
  assert.deepEqual(plan.merged.pendingUploadIds, ['ev_local_001', 'ev_local_002']);
  assert.equal(plan.merged.lastSyncedAtMs, BASE_TS + 10_000);

  // Re-merging after cloud receives toUpload yields zero uploads and identical summaries
  const secondPlan = mergeLearningHistories(plan.merged, [
    { ...shared, ownerId: 'uid-42' },
    cloudOnly,
    ...plan.toUpload,
  ]);
  assert.deepEqual(secondPlan.toUpload, []);
  assert.deepEqual(secondPlan.merged.pendingUploadIds, []);
  assert.deepEqual(
    reduceLearningHistory(secondPlan.merged.events, secondPlan.merged.archivedRollups),
    reduceLearningHistory(plan.merged.events, plan.merged.archivedRollups)
  );
});

test('serializeLearningHistoryExport and parseLearningHistoryImport round-trip cleanly and reject corrupt payloads', () => {
  let env = createEmptyLearningHistoryEnvelope();
  for (let i = 0; i < 6; i++) {
    env = appendLearningEventToEnvelope(
      env,
      {
        eventId: `ev_exp_000${i}`,
        contentId: i % 2 === 0 ? '1/thm-1.10' : '5/thm-5.9',
        kind: i % 2 === 0 ? 'study_visit' : 'practice_attempt',
        occurredAtMs: BASE_TS + i * 10_000,
        durationSec: 20 + i,
        outcome: i % 2 === 1 ? 'solved_independent' : undefined,
      },
      { maxEvents: 3 }
    ).envelope;
  }

  const json = serializeLearningHistoryExport(env, BASE_TS + 99_000);
  const parsedRaw = JSON.parse(json) as {
    schemaVersion: number;
    exportedAtMs: number;
    events: LearningEvent[];
    archivedRollups: Record<string, unknown>;
  };
  assert.equal(parsedRaw.schemaVersion, 1);
  assert.equal(parsedRaw.exportedAtMs, BASE_TS + 99_000);
  assert.equal(parsedRaw.events.length, 3);
  assert.ok(parsedRaw.archivedRollups['1/thm-1.10']);

  const reimported = parseLearningHistoryImport(json);
  assert.ok(reimported);
  assert.deepEqual(reimported.events, env.events);
  assert.deepEqual(reimported.archivedRollups, env.archivedRollups);
  assert.deepEqual(
    reduceLearningHistory(reimported.events, reimported.archivedRollups),
    reduceLearningHistory(env.events, env.archivedRollups)
  );

  assert.equal(parseLearningHistoryImport(''), null);
  assert.equal(parseLearningHistoryImport('{bad json'), null);
  assert.equal(parseLearningHistoryImport('[]'), null);
  assert.equal(parseLearningHistoryImport(JSON.stringify({ schemaVersion: 2, events: [] })), null);
  assert.equal(parseLearningHistoryImport(JSON.stringify({ schemaVersion: 1 })), null);
  assert.equal(
    parseLearningHistoryImport(
      JSON.stringify({ schemaVersion: 1, events: [], archivedRollups: 'invalid' })
    ),
    null
  );
});

test('repeated mergeLearningHistories over maxEvents keeps exact 1x counts with zero inflation', () => {
  const cloudEvents: LearningEvent[] = Array.from({ length: 10 }, (_, i) =>
    makeEvent({
      eventId: `ev_cloud_${String(i).padStart(4, '0')}`,
      ownerId: 'alice',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + i * 10_000,
      durationSec: 20,
    })
  );

  let env = createEmptyLearningHistoryEnvelope('alice');
  for (let pass = 0; pass < 3; pass++) {
    const plan = mergeLearningHistories(env, cloudEvents, {
      ownerId: 'alice',
      maxEvents: 6,
      nowMs: BASE_TS + 200_000 + pass * 1000,
    });
    assert.deepEqual(plan.toUpload, []);
    assert.equal(plan.merged.events.length, 6);
    assert.equal(plan.merged.archivedRollups['1/thm-1.10']?.visitCount, 4);
    assert.deepEqual(plan.merged.unsyncedRollups, {});
    assert.equal(
      reduceLearningHistory(plan.merged.events, plan.merged.archivedRollups)['1/thm-1.10']?.visitCount,
      10
    );
    env = plan.merged;
  }

  // Quota compaction of synced events followed by cloud reload also stays exact 1x
  const quotaCompacted = compactLearningEvents(env.events, env.archivedRollups, 2, {
    protectedIds: new Set(env.pendingUploadIds),
    unsyncedRollups: env.unsyncedRollups,
  });
  const quotaEnv = {
    ...env,
    events: quotaCompacted.events,
    archivedRollups: quotaCompacted.archivedRollups,
    unsyncedRollups: quotaCompacted.unsyncedRollups,
  };
  const recovered = mergeLearningHistories(quotaEnv, cloudEvents, {
    ownerId: 'alice',
    maxEvents: 6,
    nowMs: BASE_TS + 300_000,
  });
  assert.equal(
    reduceLearningHistory(recovered.merged.events, recovered.merged.archivedRollups)['1/thm-1.10']
      ?.visitCount,
    10
  );

  // Legacy pre-fix envelope lacking unsyncedRollups does not double-count synced archivedRollups
  const legacyEnv = {
    schemaVersion: 1 as const,
    events: quotaCompacted.events,
    archivedRollups: quotaCompacted.archivedRollups,
    pendingUploadIds: [],
    lastSyncedAtMs: BASE_TS + 100_000,
  };
  const recoveredLegacy = mergeLearningHistories(legacyEnv, cloudEvents, {
    ownerId: 'alice',
    maxEvents: 6,
    nowMs: BASE_TS + 400_000,
  });
  assert.equal(
    reduceLearningHistory(recoveredLegacy.merged.events, recoveredLegacy.merged.archivedRollups)[
      '1/thm-1.10'
    ]?.visitCount,
    10
  );
});

test('mergeLearningHistories retains >40 unsynced local events alongside 1500 cloud events across partial uploads', () => {
  const cloudEvents: LearningEvent[] = Array.from({ length: 1500 }, (_, i) =>
    makeEvent({
      eventId: `ev_cld_${String(i).padStart(4, '0')}`,
      ownerId: 'alice',
      contentId: '1/thm-1.10',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 1_000_000 + i * 1000,
      durationSec: 15,
    })
  );

  // Unsynced guest events are older than cloudEvents, so naive eviction would drop them.
  let guestEnv = createEmptyLearningHistoryEnvelope('local');
  for (let i = 0; i < 100; i++) {
    guestEnv = appendLearningEventToEnvelope(guestEnv, {
      eventId: `ev_gst_${String(i).padStart(4, '0')}`,
      contentId: '2/def-2.1',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + i * 1000,
      durationSec: 25,
    }).envelope;
  }

  const plan1 = mergeLearningHistories(guestEnv, cloudEvents, {
    ownerId: 'alice',
    maxEvents: MAX_LOCAL_LEARNING_EVENTS,
    nowMs: BASE_TS + 5_000_000,
  });

  assert.equal(plan1.toUpload.length, 100);
  assert.equal(plan1.merged.events.length, MAX_LOCAL_LEARNING_EVENTS);
  assert.equal(plan1.merged.pendingUploadIds.length, 100);
  assert.deepEqual(plan1.merged.unsyncedRollups, {});

  const summary1 = reduceLearningHistory(plan1.merged.events, plan1.merged.archivedRollups);
  assert.equal(summary1['1/thm-1.10']?.visitCount, 1500);
  assert.equal(summary1['2/def-2.1']?.visitCount, 100);

  // Partial upload of 40 events followed by reload keeps remaining 60 unsynced events protected
  const uploaded40 = plan1.toUpload.slice(0, 40);
  const localAfter40 = {
    ...plan1.merged,
    pendingUploadIds: plan1.merged.pendingUploadIds.slice(40),
  };
  const plan2 = mergeLearningHistories(localAfter40, [...cloudEvents, ...uploaded40], {
    ownerId: 'alice',
    maxEvents: MAX_LOCAL_LEARNING_EVENTS,
    nowMs: BASE_TS + 5_100_000,
  });
  assert.equal(plan2.toUpload.length, 60);
  assert.equal(plan2.merged.pendingUploadIds.length, 60);

  // Final upload completes all 100 guest events with exact 1x counts
  const plan3 = mergeLearningHistories(
    { ...plan2.merged, pendingUploadIds: [] },
    [...cloudEvents, ...plan1.toUpload],
    {
      ownerId: 'alice',
      maxEvents: MAX_LOCAL_LEARNING_EVENTS,
      nowMs: BASE_TS + 5_200_000,
    }
  );
  assert.deepEqual(plan3.toUpload, []);
  assert.deepEqual(plan3.merged.pendingUploadIds, []);
  const summary3 = reduceLearningHistory(plan3.merged.events, plan3.merged.archivedRollups);
  assert.equal(summary3['1/thm-1.10']?.visitCount, 1500);
  assert.equal(summary3['2/def-2.1']?.visitCount, 100);
});

test('mergeLearningHistories isolates foreign ownerId envelopes and individual events', () => {
  let aliceEnv = createEmptyLearningHistoryEnvelope('alice');
  aliceEnv = appendLearningEventToEnvelope(aliceEnv, {
    eventId: 'ev_alice_0001',
    contentId: '1/thm-1.10',
    kind: 'study_visit',
    occurredAtMs: BASE_TS + 1000,
    durationSec: 40,
  }, { ownerId: 'alice', maxEvents: 1 }).envelope;
  aliceEnv = appendLearningEventToEnvelope(aliceEnv, {
    eventId: 'ev_alice_0002',
    contentId: '1/thm-1.10',
    kind: 'quick_check',
    occurredAtMs: BASE_TS + 2000,
    durationSec: 10,
    correct: true,
  }, { ownerId: 'alice', maxEvents: 1 }).envelope;

  const bobCloud = [
    makeEvent({
      eventId: 'ev_bob_cloud1',
      ownerId: 'bob',
      contentId: '2/def-2.1',
      kind: 'study_visit',
      occurredAtMs: BASE_TS + 5000,
      durationSec: 30,
    }),
  ];

  // Foreign envelope ownerId ('alice' -> 'bob') drops local events and unsyncedRollups completely
  const bobPlan = mergeLearningHistories(aliceEnv, bobCloud, {
    ownerId: 'bob',
    nowMs: BASE_TS + 10_000,
  });
  assert.deepEqual(bobPlan.toUpload, []);
  assert.equal(bobPlan.merged.ownerId, 'bob');
  assert.deepEqual(
    bobPlan.merged.events.map((ev) => ev.eventId),
    ['ev_bob_cloud1']
  );
  assert.deepEqual(bobPlan.merged.archivedRollups, {});
  assert.deepEqual(bobPlan.merged.unsyncedRollups, {});

  // Mixed local envelope drops foreign alice events while still uploading local guest events
  const mixedLocal = normalizeLearningHistoryEnvelope({
    schemaVersion: 1,
    ownerId: 'local',
    events: [
      makeEvent({ eventId: 'ev_guest_keep', ownerId: 'local', occurredAtMs: BASE_TS + 100 }),
      makeEvent({ eventId: 'ev_alice_drop', ownerId: 'alice', occurredAtMs: BASE_TS + 200 }),
      makeEvent({ eventId: 'ev_bob_local1', ownerId: 'bob', occurredAtMs: BASE_TS + 300 }),
    ],
    archivedRollups: {},
    pendingUploadIds: ['ev_guest_keep', 'ev_alice_drop', 'ev_bob_local1'],
    lastSyncedAtMs: null,
  });
  const mixedPlan = mergeLearningHistories(mixedLocal, bobCloud, {
    ownerId: 'bob',
    nowMs: BASE_TS + 11_000,
  });
  assert.deepEqual(
    mixedPlan.toUpload.map((ev) => ev.eventId),
    ['ev_guest_keep', 'ev_bob_local1']
  );
  assert.equal(mixedPlan.toUpload.every((ev) => ev.ownerId === 'bob'), true);
  assert.equal(
    mixedPlan.merged.events.some((ev) => ev.eventId === 'ev_alice_drop'),
    false
  );
});

test('ArchivedItemRollup tracks lastAttemptAtMs independently of lastActivityAtMs and breaks timestamp ties cleanly', () => {
  const attemptOld = makeEvent({
    eventId: 'ev_att_old01',
    contentId: '1/thm-1.10',
    kind: 'practice_attempt',
    occurredAtMs: BASE_TS + 1000,
    durationSec: 45,
    outcome: 'skipped',
  });
  const visitLater = makeEvent({
    eventId: 'ev_vis_late1',
    contentId: '1/thm-1.10',
    kind: 'study_visit',
    occurredAtMs: BASE_TS + 5000,
    durationSec: 30,
  });
  const attemptOutOfOrder = makeEvent({
    eventId: 'ev_att_mid01',
    contentId: '1/thm-1.10',
    kind: 'practice_attempt',
    occurredAtMs: BASE_TS + 3000,
    durationSec: 60,
    outcome: 'solved_independent',
  });

  const compacted = compactLearningEvents([attemptOld, visitLater], undefined, 0);
  const rollup = compacted.archivedRollups['1/thm-1.10'];
  assert.ok(rollup);
  assert.equal(rollup.lastActivityAtMs, BASE_TS + 5000);
  assert.equal(rollup.lastAttemptAtMs, BASE_TS + 1000);
  assert.equal(rollup.lastAttemptOutcome, 'skipped');

  const summary = reduceLearningHistory([attemptOutOfOrder], compacted.archivedRollups)['1/thm-1.10'];
  assert.ok(summary);
  assert.equal(summary.lastAttemptOutcome, 'solved_independent');
  assert.equal(summary.lastAttemptAtMs, BASE_TS + 3000);
  assert.equal(summary.lastActivityAtMs, BASE_TS + 5000);

  // Older legacy rollup without lastAttemptAtMs parses safely and allows updating outcome
  const legacyEnv = normalizeLearningHistoryEnvelope({
    schemaVersion: 1,
    events: [],
    archivedRollups: {
      '1/thm-1.10': {
        contentId: '1/thm-1.10',
        practiceAttempts: 1,
        skippedAttempts: 1,
        lastAttemptOutcome: 'skipped',
        lastActivityAtMs: BASE_TS + 5000,
      },
    },
    pendingUploadIds: [],
    lastSyncedAtMs: null,
  });
  assert.equal(legacyEnv.archivedRollups['1/thm-1.10']?.lastAttemptAtMs, null);
  assert.equal(legacyEnv.archivedRollups['1/thm-1.10']?.lastAttemptOutcome, 'skipped');
  const updatedLegacy = reduceLearningHistory([attemptOutOfOrder], legacyEnv.archivedRollups)[
    '1/thm-1.10'
  ];
  assert.equal(updatedLegacy?.lastAttemptOutcome, 'solved_independent');

  // Protected older-ID tie event retained alongside evicted newer-ID tie event preserves canonical winner
  const qcTieA = makeEvent({
    eventId: 'ev_qc_tie_a',
    contentId: '2/def-2.1',
    kind: 'quick_check',
    occurredAtMs: BASE_TS + 9000,
    durationSec: 10,
    correct: false,
  });
  const qcTieB = makeEvent({
    eventId: 'ev_qc_tie_b',
    contentId: '2/def-2.1',
    kind: 'quick_check',
    occurredAtMs: BASE_TS + 9000,
    durationSec: 10,
    correct: true,
  });
  const tieCompacted = compactLearningEvents([qcTieA, qcTieB], undefined, 1, {
    protectedIds: new Set(['ev_qc_tie_a']),
  });
  assert.deepEqual(
    reduceLearningHistory(tieCompacted.events, tieCompacted.archivedRollups),
    reduceLearningHistory([qcTieA, qcTieB])
  );
});

test('retries remain in history without replacing first answers, even across rollups', () => {
  const id = '1/thm-1.10';
  const visit = makeEvent({ eventId: 'ev_visit_start', durationSec: 15 });
  const wrong = makeEvent({ eventId: 'ev_check_first', kind: 'quick_check', isRetry: false,
    correct: false, durationSec: 5, occurredAtMs: BASE_TS + 5000 });
  const retry = makeEvent({ eventId: 'ev_check_retry', kind: 'quick_check', isRetry: true,
    correct: true, durationSec: 5, occurredAtMs: BASE_TS + 10000 });
  const tail = makeEvent({ eventId: 'ev_time_tail', kind: 'study_time', durationSec: 5,
    occurredAtMs: BASE_TS + 15000 });
  const events = [visit, wrong, retry, tail];
  const expected = reduceLearningHistory([...events].reverse())[id];
  assert.equal(expected.lastStudyVisitAtMs, BASE_TS);
  assert.equal(expected.lastActivityAtMs, tail.occurredAtMs);
  assert.equal(expected.totalStudySec, 30);
  assert.equal(expected.visitCount, 1);
  assert.equal(expected.practiceAttempts, 0);
  assert.equal(expected.quickCheckFirstAttempts, 1);
  assert.equal(expected.quickCheckFirstCorrect, 0);
  assert.equal(expected.lastQuickCheckCorrect, false);
  assert.equal(expected.lastQuickCheckAtMs, wrong.occurredAtMs);
  assert.equal(reduceLearningHistory([retry])[id].lastQuickCheckCorrect, null);
  for (let keep = 0; keep <= events.length; keep++) {
    const compacted = compactLearningEvents(events, undefined, keep);
    const normalized = normalizeLearningHistoryEnvelope({ ...createEmptyLearningHistoryEnvelope(), ...compacted });
    assert.deepEqual(reduceLearningHistory(normalized.events, normalized.archivedRollups)[id], expected);
    if (keep >= 2) assert.ok(normalized.events.some(e => e.isRetry));
  }
  const legacy = compactLearningEvents(events, undefined, 0).archivedRollups[id];
  delete legacy.lastStudyVisitAtMs;
  legacy.lastQuickCheckCorrect = true;
  const restored = normalizeLearningHistoryEnvelope({
    ...createEmptyLearningHistoryEnvelope(), archivedRollups: { [id]: legacy },
  });
  const legacySummary = reduceLearningHistory([], restored.archivedRollups)[id];
  assert.equal(legacySummary.lastStudyVisitAtMs, null);
  assert.equal(legacySummary.lastQuickCheckCorrect, false);
  const later = { ...wrong, eventId: 'ev_later_first', correct: true, occurredAtMs: BASE_TS + DAY_MS };
  assert.equal(reduceLearningHistory([later], restored.archivedRollups)[id].lastQuickCheckCorrect, true);
});

test('study_time has no action fields and cannot silently become a visit', () => {
  const event = makeEvent({ eventId: 'ev_quiet_read', kind: 'study_time', durationSec: 1 });
  assert.deepEqual(sanitizeLearningEvent(event), event);
  for (const invalid of [{ durationSec: 0 }, { durationSec: 1.5 }, { durationSec: 7201 },
    { confidence: 3 as const }, { correct: true }, { hintsUsed: 0 }, { viewMode: 'split' as const }]) {
    assert.equal(sanitizeLearningEvent({ ...event, ...invalid }), null);
    assert.throws(() => appendLearningEventToEnvelope(createEmptyLearningHistoryEnvelope(),
      { ...event, ...invalid }), /Invalid learning event input/);
  }
});
