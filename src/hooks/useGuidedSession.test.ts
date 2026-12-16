import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { getContentId, type ContentId } from '../data/contentIdentity';
import type { ItemKind, ProofSummary, TypedRelation } from '../data/types';
import type { ItemLearningSummary, LearningEvent } from '../engine/learningHistory';
import {
  advanceGuidedSession,
  recordGuidedSessionOutcome,
  skipGuidedSessionItem,
  summarizeGuidedSession,
  type GuidedSessionState,
} from '../engine/learningSession';
import { buildMasteryIndex, type ItemMasteryState, type ManualProgressInput } from '../engine/mastery';
import { buildProofGraph } from '../engine/proofGraph';
import { toSafeItemKey } from '../lib/studyValidation';
import {
  createGuidedSessionPlanAsync,
  jumpGuidedSessionController,
  mapLearningEventToSessionOutcome,
  startCustomGuidedSessionController,
  startGuidedSessionController,
  transitionGuidedSessionController,
  type CompletedGuidedSessionSummary,
  type GuidedSessionGraphSlice,
} from './useGuidedSession';

function makeItem(
  chapter: number,
  id: string,
  kind: ItemKind,
  relations?: TypedRelation[],
  extra?: Partial<Pick<ProofSummary, 'badge' | 'priority' | 'isPyq'>>
): ProofSummary {
  const stage =
    kind === 'L1' || kind === 'L2' || kind === 'L3'
      ? kind
      : kind === 'WE'
        ? 'Ex'
        : 'Thm';
  return {
    id,
    chapter,
    badge: extra?.badge ?? `${kind} ${id}`,
    title: `Title for ${chapter}/${id}`,
    kind,
    stage,
    mode: 'algebraic',
    ...(relations ? { relations } : {}),
    ...(extra?.priority ? { priority: extra.priority } : {}),
    ...(extra?.isPyq ? { isPyq: true } : {}),
  };
}

function makeSummary(
  contentId: ContentId,
  overrides: Partial<ItemLearningSummary> = {}
): ItemLearningSummary {
  return {
    contentId,
    visitCount: 0,
    totalStudySec: 0,
    quickCheckFirstAttempts: 0,
    quickCheckFirstCorrect: 0,
    lastQuickCheckCorrect: null,
    lastQuickCheckAtMs: null,
    practiceAttempts: 0,
    independentSolves: 0,
    hintedSolves: 0,
    revealedAttempts: 0,
    skippedAttempts: 0,
    lastAttemptOutcome: null,
    lastAttemptAtMs: null,
    lastIndependentSolveAtMs: null,
    latestConfidence: null,
    latestConfidenceAtMs: null,
    firstSeenAtMs: null,
    lastActivityAtMs: null,
    distinctStudyDays: 0,
    ...overrides,
  };
}

function buildMasteryMap(
  items: readonly ProofSummary[],
  summaries: Partial<Record<ContentId, Partial<ItemLearningSummary>>> = {},
  progressMap?: Readonly<Record<string, ManualProgressInput>>
): ReadonlyMap<ContentId, ItemMasteryState> {
  const fullSummaries: Record<ContentId, ItemLearningSummary> = {};
  for (const [id, patch] of Object.entries(summaries) as Array<
    [ContentId, Partial<ItemLearningSummary>]
  >) {
    fullSummaries[id] = makeSummary(id, patch);
  }
  return buildMasteryIndex(items, fullSummaries, progressMap);
}

function makeLearningEvent(
  overrides: Partial<LearningEvent> & { kind: LearningEvent['kind'] }
): LearningEvent {
  const contentId = (overrides.contentId ?? '1/thm-1.1') as ContentId;
  const slashIdx = contentId.indexOf('/');
  const chapter = overrides.chapter ?? Number(contentId.slice(0, slashIdx));
  const localId = contentId.slice(slashIdx + 1);
  return {
    schemaVersion: 1,
    eventId: 'ev_guided_test_01',
    ownerId: 'local',
    contentId,
    itemKey: toSafeItemKey(chapter, localId),
    chapter,
    occurredAtMs: 1_750_000_000_000,
    durationSec: 20,
    ...overrides,
  };
}

test('useGuidedSession stays free of static proofGraph, pyqMeta, firebase, and katex imports and obeys repo prose hygiene', () => {
  const sourcePath = path.resolve(process.cwd(), 'src', 'hooks', 'useGuidedSession.ts');
  const testPath = path.resolve(process.cwd(), 'src', 'hooks', 'useGuidedSession.test.ts');
  const sourceText = fs.readFileSync(sourcePath, 'utf8');
  const testText = fs.readFileSync(testPath, 'utf8');

  const staticImports = Array.from(
    sourceText.matchAll(/^\s*import\s+(type\s+)?[\s\S]*?\s+from\s+['"]([^'"]+)['"]\s*;/gm),
    (match) => ({ isTypeOnly: Boolean(match[1]), spec: match[2] })
  );

  assert.deepEqual(
    staticImports.map((entry) => entry.spec).sort(),
    [
      '../data/contentIdentity',
      '../data/types',
      '../engine/learningHistory',
      '../engine/mastery',
      '../engine/proofGraph',
      '../engine/sessionLifecycle',
      'react',
    ]
  );

  for (const typeOnlySpec of [
    '../data/contentIdentity',
    '../data/types',
    '../engine/learningHistory',
    '../engine/mastery',
    '../engine/proofGraph',
  ]) {
    const entry = staticImports.find((item) => item.spec === typeOnlySpec);
    assert.ok(entry, `Expected import from ${typeOnlySpec}`);
    assert.equal(entry.isTypeOnly, true, `${typeOnlySpec} import must be type-only`);
  }

  for (const entry of staticImports) {
    assert.equal(
      /pyqMeta|firebase|firestore|katex|catalogIndex/i.test(entry.spec),
      false,
      `Forbidden static import: ${entry.spec}`
    );
  }

  assert.equal(/\brequire\s*\(/.test(sourceText), false);
  for (const forbidden of [
    /\bpyqMeta\b/,
    /\bfirebase\b/i,
    /\bfirestore\b/i,
    /\bkatex\b/i,
    /\bcatalogIndex\b/,
  ]) {
    assert.equal(forbidden.test(sourceText), false, `Forbidden reference matched: ${forbidden}`);
  }

  const dynamicImportTargets = Array.from(
    sourceText.matchAll(/\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g),
    (match) => match[1]
  );
  assert.deepEqual([...dynamicImportTargets].sort(), [
    '../engine/learningSession',
    '../engine/mastery',
    '../engine/proofGraph',
  ]);

  const testFilteredText = testText
    .split('\n')
    .filter((line) => !line.includes('em-dash') && !line.includes('buzzRe'))
    .join('\n');

  const emDashChar = String.fromCharCode(0x2014); // em-dash
  assert.equal(sourceText.includes(emDashChar), false, 'em-dash is forbidden in useGuidedSession.ts');
  assert.equal(testFilteredText.includes(emDashChar), false, 'em-dash is forbidden in useGuidedSession.test.ts');

  const buzzRe = /\b(effortlessly|effortless|superpower|superpowers|crush|crushes|crushed|devastating|seamless|seamlessly)\b/i; // buzzRe
  assert.equal(buzzRe.test(sourceText), false, 'Banned buzzword matched in useGuidedSession.ts');
  assert.equal(buzzRe.test(testFilteredText), false, 'Banned buzzword matched in useGuidedSession.test.ts');
});

test('createGuidedSessionPlanAsync uses injected lazy graph loader across all presets', async () => {
  const def = makeItem(1, 'def-1.1', 'Def', undefined, {
    badge: 'Def 1.1',
    priority: 'essential',
  });
  const thm = makeItem(
    1,
    'thm-1.2',
    'Thm',
    [{ kind: 'requires', target: '1/def-1.1' }],
    { badge: 'Thm 1.2', priority: 'essential' }
  );
  const l1 = makeItem(
    1,
    'l1.1',
    'L1',
    [{ kind: 'requires', target: '1/thm-1.2' }],
    { badge: 'L1.1' }
  );
  const ch2L1 = makeItem(2, 'l1.1', 'L1', undefined, { badge: 'L1.1' });
  const ch2We = makeItem(2, 'we-2.1', 'WE', undefined, { badge: 'WE 2.1' });
  const items = [def, thm, l1, ch2L1, ch2We];

  let loaderCalls = 0;
  const loadGraph = async (): Promise<GuidedSessionGraphSlice> => {
    loaderCalls += 1;
    const graph = buildProofGraph(items, []);
    return {
      nodesByKey: graph.nodesByKey,
      dependsOnByKey: graph.dependsOnByKey,
      usedByByKey: graph.usedByByKey,
    };
  };

  // 1. smart_mix
  const smartMastery = buildMasteryMap(items, {
    '1/thm-1.2': { visitCount: 1, totalStudySec: 30 },
    '2/l1.1': {
      practiceAttempts: 1,
      revealedAttempts: 1,
      lastAttemptOutcome: 'revealed_solution',
      lastAttemptAtMs: 500,
    },
  });
  const smartPlan = await createGuidedSessionPlanAsync({
    preset: 'smart_mix',
    items,
    masteryById: smartMastery,
    loadGraph,
    activeChapter: 1,
    maxItems: 4,
    nowMs: 10_000,
  });
  assert.ok(smartPlan);
  assert.equal(loaderCalls, 1);
  assert.equal(smartPlan.preset, 'smart_mix');
  assert.equal(smartPlan.title, 'Ch. 1 Smart Session');
  const smartIds = smartPlan.items.map((e) => e.contentId);
  assert.ok(smartIds.indexOf('1/def-1.1') >= 0);
  if (smartIds.includes('1/thm-1.2')) {
    assert.ok(smartIds.indexOf('1/def-1.1') < smartIds.indexOf('1/thm-1.2'));
  }

  // 2. chapter_drill
  const drillPlan = await createGuidedSessionPlanAsync({
    preset: 'chapter_drill',
    items,
    masteryById: buildMasteryMap(items),
    loadGraph,
    activeChapter: 1,
    maxItems: 3,
    nowMs: 20_000,
  });
  assert.ok(drillPlan);
  assert.equal(loaderCalls, 2);
  assert.equal(drillPlan.preset, 'chapter_drill');
  assert.equal(drillPlan.title, 'Ch. 1 Practice Drill');
  assert.deepEqual(
    drillPlan.items.map((e) => [e.contentId, e.roleLabel]),
    [
      ['1/def-1.1', 'Prereq'],
      ['1/thm-1.2', 'Prereq'],
      ['1/l1.1', 'Drill'],
    ]
  );

  // 3. prereq_repair with explicit targetItem
  const repairPlan = await createGuidedSessionPlanAsync({
    preset: 'prereq_repair',
    items,
    masteryById: buildMasteryMap(items),
    loadGraph,
    targetItem: l1,
    maxItems: 3,
    nowMs: 30_000,
  });
  assert.ok(repairPlan);
  assert.equal(loaderCalls, 3);
  assert.equal(repairPlan.preset, 'prereq_repair');
  assert.equal(repairPlan.title, 'Prerequisites for L1.1');
  assert.deepEqual(
    repairPlan.items.map((e) => [e.contentId, e.roleLabel]),
    [
      ['1/def-1.1', 'Foundation'],
      ['1/thm-1.2', 'Foundation'],
      ['1/l1.1', 'Goal'],
    ]
  );

  // 4. weak_review
  const weakMastery = buildMasteryMap(items, {
    '2/l1.1': {
      practiceAttempts: 1,
      revealedAttempts: 1,
      lastAttemptOutcome: 'revealed_solution',
      lastAttemptAtMs: 500,
    },
    '2/we-2.1': {
      visitCount: 2,
      quickCheckFirstAttempts: 1,
      lastQuickCheckCorrect: false,
      lastQuickCheckAtMs: 700,
    },
  });
  const weakPlan = await createGuidedSessionPlanAsync({
    preset: 'weak_review',
    items,
    masteryById: weakMastery,
    loadGraph,
    activeChapter: 2,
    maxItems: 4,
    nowMs: 40_000,
  });
  assert.ok(weakPlan);
  assert.equal(loaderCalls, 4);
  assert.equal(weakPlan.preset, 'weak_review');
  assert.equal(weakPlan.title, 'Targeted Review Session');
  assert.deepEqual(
    weakPlan.items.map((e) => e.contentId),
    ['2/l1.1', '2/we-2.1']
  );

  // 5. Empty eligible scope returns null cleanly
  const allMastered = buildMasteryMap(
    [def],
    {},
    { [toSafeItemKey(def.chapter, def.id)]: { status: 'mastered', updatedAtMs: 100 } }
  );
  const emptyPlan = await createGuidedSessionPlanAsync({
    preset: 'smart_mix',
    items: [def],
    masteryById: allMastered,
    loadGraph,
    nowMs: 50_000,
  });
  assert.equal(emptyPlan, null);
  assert.equal(loaderCalls, 5);
});

test('mapLearningEventToSessionOutcome maps all 4 LearningEvent kinds and handles invalid payloads', () => {
  // 1. study_visit
  const visitEvent = makeLearningEvent({
    kind: 'study_visit',
    occurredAtMs: 1_750_000_001_000,
  });
  assert.deepEqual(mapLearningEventToSessionOutcome(visitEvent), {
    studied: true,
    recordedAtMs: 1_750_000_001_000,
  });
  assert.deepEqual(
    mapLearningEventToSessionOutcome({
      contentId: '1/def-1.1',
      kind: 'study_visit',
    }),
    { studied: true }
  );

  // 2. quick_check (both correct and incorrect mark item as studied)
  const qcCorrect = makeLearningEvent({
    kind: 'quick_check',
    correct: true,
    selectedIndex: 1,
    occurredAtMs: 1_750_000_002_000,
  });
  assert.deepEqual(mapLearningEventToSessionOutcome(qcCorrect), {
    studied: true,
    recordedAtMs: 1_750_000_002_000,
  });

  const qcIncorrect = makeLearningEvent({
    kind: 'quick_check',
    correct: false,
    selectedIndex: 0,
    occurredAtMs: 1_750_000_002_500,
  });
  assert.deepEqual(mapLearningEventToSessionOutcome(qcIncorrect), {
    studied: true,
    recordedAtMs: 1_750_000_002_500,
  });

  // 3. practice_attempt across all outcomes and optional confidence
  for (const outcome of [
    'solved_independent',
    'solved_with_hints',
    'revealed_solution',
    'skipped',
  ] as const) {
    const attemptEvent = makeLearningEvent({
      kind: 'practice_attempt',
      outcome,
      occurredAtMs: 1_750_000_003_000,
    });
    assert.deepEqual(mapLearningEventToSessionOutcome(attemptEvent), {
      outcome,
      recordedAtMs: 1_750_000_003_000,
    });
  }

  const attemptWithConfidence = makeLearningEvent({
    kind: 'practice_attempt',
    outcome: 'solved_independent',
    confidence: 3,
    occurredAtMs: 1_750_000_003_500,
  });
  assert.deepEqual(mapLearningEventToSessionOutcome(attemptWithConfidence), {
    outcome: 'solved_independent',
    confidence: 3,
    recordedAtMs: 1_750_000_003_500,
  });

  assert.equal(
    mapLearningEventToSessionOutcome({
      contentId: '1/l1.1',
      kind: 'practice_attempt',
      occurredAtMs: 1_750_000_003_900,
    }),
    null
  );

  // 4. self_rating
  for (const confidence of [1, 2, 3] as const) {
    const ratingEvent = makeLearningEvent({
      kind: 'self_rating',
      confidence,
      occurredAtMs: 1_750_000_004_000 + confidence,
    });
    assert.deepEqual(mapLearningEventToSessionOutcome(ratingEvent), {
      confidence,
      recordedAtMs: 1_750_000_004_000 + confidence,
    });
  }

  assert.equal(
    mapLearningEventToSessionOutcome({
      contentId: '1/thm-1.1',
      kind: 'self_rating',
      occurredAtMs: 1_750_000_004_900,
    }),
    null
  );

  // Unknown kind and non-finite timestamp handling
  assert.equal(
    mapLearningEventToSessionOutcome({
      contentId: '1/thm-1.1',
      kind: 'unknown_kind',
      occurredAtMs: 1_750_000_005_000,
    }),
    null
  );
  assert.deepEqual(
    mapLearningEventToSessionOutcome({
      contentId: '1/thm-1.1',
      kind: 'study_visit',
      occurredAtMs: Number.NaN,
    }),
    { studied: true }
  );
});

test('controller helpers handle async start races, empty scope, transitions, jumps, and summary completion', async () => {
  const def = makeItem(1, 'def-1.1', 'Def', undefined, { badge: 'Def 1.1' });
  const l1 = makeItem(1, 'l1.1', 'L1', [{ kind: 'requires', target: '1/def-1.1' }], {
    badge: 'L1.1',
  });
  const items = [def, l1];

  const loadGraph = async (): Promise<GuidedSessionGraphSlice> => {
    const graph = buildProofGraph(items, []);
    return {
      nodesByKey: graph.nodesByKey,
      dependsOnByKey: graph.dependsOnByKey,
      usedByByKey: graph.usedByByKey,
    };
  };

  const sessionBox: { current: GuidedSessionState | null } = { current: null };
  const summaryBox: { current: CompletedGuidedSessionSummary | null } = {
    current: {
      state: {
        sessionId: 'old',
        preset: 'smart_mix',
        title: 'Old',
        subtitle: 'Old',
        startedAtMs: 1,
        endedAtMs: 2,
        activeIndex: 1,
        items: [],
      },
      metrics: {
        totalCount: 0,
        completedCount: 0,
        skippedCount: 0,
        remainingCount: 0,
        solvedIndependentCount: 0,
        reviewCount: 0,
        progressFraction: 0,
        isComplete: true,
      },
    },
  };
  const navigated: ContentId[] = [];
  const toasts: string[] = [];
  const startRequestIdRef = { current: 0 };

  const getSession = (): GuidedSessionState | null => sessionBox.current;
  const getSummary = (): CompletedGuidedSessionSummary | null => summaryBox.current;
  const commitSession = (next: GuidedSessionState | null) => {
    sessionBox.current = next;
  };
  const setCompletedSummary = (summary: CompletedGuidedSessionSummary | null) => {
    summaryBox.current = summary;
  };
  const onNavigateItem = (target: ProofSummary) => {
    navigated.push(getContentId(target));
    return true;
  };
  const showToast = (msg: string) => {
    toasts.push(msg);
  };

  // Race guard: start an earlier slow request, supersede it with a newer request
  let resolveSlow!: (slice: GuidedSessionGraphSlice) => void;
  const slowGraphPromise = new Promise<GuidedSessionGraphSlice>((resolve) => {
    resolveSlow = resolve;
  });

  const firstStartPromise = startGuidedSessionController({
    preset: 'chapter_drill',
    items,
    defaultActiveChapter: 1,
    loadGraph: () => slowGraphPromise,
    startRequestIdRef,
    commitSession,
    setCompletedSummary,
    onNavigateItem,
    showToast,
    nowMs: 1_000,
  });

  const secondPlan = await startGuidedSessionController({
    preset: 'prereq_repair',
    opts: { targetItem: l1 },
    items,
    loadGraph,
    startRequestIdRef,
    commitSession,
    setCompletedSummary,
    onNavigateItem,
    showToast,
    nowMs: 2_000,
  });

  // Resolve superseded first request after second already succeeded
  resolveSlow(await loadGraph());
  const firstResult = await firstStartPromise;
  assert.equal(firstResult, null);
  assert.ok(secondPlan);
  assert.equal(getSession()?.sessionId, secondPlan.sessionId);
  assert.equal(getSummary(), null);
  assert.deepEqual(navigated, ['1/def-1.1']);
  assert.deepEqual(toasts, ['Started Prerequisites for L1.1 (2 items)']);

  // Apply study_visit + practice_attempt via mapLearningEventToSessionOutcome
  const mappedVisit = mapLearningEventToSessionOutcome(
    makeLearningEvent({
      contentId: '1/def-1.1',
      kind: 'study_visit',
      occurredAtMs: 2_500,
    })
  );
  assert.ok(mappedVisit);
  sessionBox.current = recordGuidedSessionOutcome(
    sessionBox.current!,
    '1/def-1.1',
    mappedVisit,
    2_500
  );

  // Advance item 0 -> navigates to item 1
  const afterAdvance0 = advanceGuidedSession(sessionBox.current, undefined, 3_000);
  await transitionGuidedSessionController({
    curr: sessionBox.current,
    next: afterAdvance0,
    commitSession,
    setCompletedSummary,
    onNavigateItem,
    showToast,
  });
  assert.equal(getSession()?.activeIndex, 1);
  assert.deepEqual(navigated, ['1/def-1.1', '1/l1.1']);

  // Jump back to 0, then back to 1
  await jumpGuidedSessionController({
    curr: getSession(),
    index: 0,
    commitSession,
    onNavigateItem,
  });
  assert.equal(getSession()?.activeIndex, 0);
  await jumpGuidedSessionController({
    curr: getSession(),
    index: 99,
    commitSession,
    onNavigateItem,
  });
  assert.equal(getSession()?.activeIndex, 0);
  await jumpGuidedSessionController({
    curr: getSession(),
    index: 1,
    commitSession,
    onNavigateItem,
  });
  assert.equal(getSession()?.activeIndex, 1);

  // Record solved_independent on item 1 and check completion summary
  const mappedSolve = mapLearningEventToSessionOutcome(
    makeLearningEvent({
      contentId: '1/l1.1',
      kind: 'practice_attempt',
      outcome: 'solved_independent',
      confidence: 3,
      occurredAtMs: 3_500,
    })
  );
  assert.ok(mappedSolve);
  const afterFinalAdvance = advanceGuidedSession(getSession()!, mappedSolve, 4_000);
  await transitionGuidedSessionController({
    curr: getSession(),
    next: afterFinalAdvance,
    commitSession,
    setCompletedSummary,
    onNavigateItem,
    showToast,
  });

  assert.equal(getSession(), null);
  const completed1 = getSummary();
  assert.ok(completed1);
  assert.equal(completed1.metrics.completedCount, 2);
  assert.equal(completed1.metrics.solvedIndependentCount, 1);
  assert.equal(toasts[toasts.length - 1], 'Session complete (2/2)');

  // Verify skip transition completion as well (maxItems: 1 gives a 1-item drill queue)
  const skipStart = await startGuidedSessionController({
    preset: 'chapter_drill',
    opts: { maxItems: 1 },
    items: [l1],
    defaultActiveChapter: 1,
    loadGraph,
    startRequestIdRef,
    commitSession,
    setCompletedSummary,
    onNavigateItem,
    showToast,
    nowMs: 5_000,
  });
  assert.ok(skipStart);
  const skippedFinal = skipGuidedSessionItem(skipStart, 5_500);
  await transitionGuidedSessionController({
    curr: skipStart,
    next: skippedFinal,
    commitSession,
    setCompletedSummary,
    onNavigateItem,
    showToast,
  });
  assert.equal(getSession(), null);
  const completed2 = getSummary();
  assert.ok(completed2);
  assert.equal(completed2.metrics.skippedCount, 1);
  assert.equal(completed2.metrics.completedCount, 0);
  assert.deepEqual(
    summarizeGuidedSession(completed2.state),
    completed2.metrics
  );

  // Empty plan shows friendly toast and returns null
  const masteredDef = buildMasteryMap(
    [def],
    {},
    { [toSafeItemKey(def.chapter, def.id)]: { status: 'mastered', updatedAtMs: 100 } }
  );
  assert.equal(masteredDef.get('1/def-1.1')?.tier, 'mastered');
  const emptyResult = await startGuidedSessionController({
    preset: 'smart_mix',
    items: [def],
    progressMap: { [toSafeItemKey(def.chapter, def.id)]: { status: 'mastered', updatedAtMs: 100 } },
    loadGraph,
    startRequestIdRef,
    commitSession,
    setCompletedSummary,
    onNavigateItem,
    showToast,
    nowMs: 6_000,
  });
  assert.equal(emptyResult, null);
  assert.equal(toasts[toasts.length - 1], 'No items need a review session in this scope yet');

  // Custom revision queue launch navigates directly and ignores Ref items
  const refEntry = makeItem(12, 'ch12-formulas', 'Ref');
  const customStarted = await startCustomGuidedSessionController({
    params: {
      preset: 'smart_mix',
      title: 'Adaptive Exam Queue',
      subtitle: 'Today 25m plan',
      entries: [
        { item: refEntry, roleLabel: 'Ref', reason: 'Ignored' },
        { item: l1, roleLabel: 'Review', reason: 'Overdue proof' },
        { item: def, roleLabel: 'Foundation', reason: 'Verify definition' },
      ],
    },
    startRequestIdRef,
    commitSession,
    setCompletedSummary,
    onNavigateItem,
    showToast,
    nowMs: 7_000,
  });
  assert.ok(customStarted);
  assert.equal(customStarted.items.length, 2);
  assert.equal(customStarted.items[0].contentId, getContentId(l1));
  assert.equal(navigated[navigated.length - 1], getContentId(l1));
});
