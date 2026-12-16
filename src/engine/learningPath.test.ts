import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import type { AlgebraicProofSummary, ProofSummary, ProofSummaryBase } from '../data/types';
import { getContentId, type ContentId } from '../data/contentIdentity';
import type { ItemLearningSummary } from './learningHistory';
import { buildMasteryIndex, type ItemMasteryState, type ManualProgressInput } from './mastery';
import { buildProofGraph, getProofNeighborhoodFromGraph } from './proofGraph';
import {
  classifyLearningStage,
  getNextLearningRecommendation,
  groupChapterLearningPath,
  recommendStudyTargets,
} from './learningPath';

function makeSummary(
  overrides: Partial<Omit<AlgebraicProofSummary, 'mode' | 'liveModuleId'>> &
    Pick<ProofSummaryBase, 'id' | 'kind'>
): AlgebraicProofSummary {
  return {
    chapter: 1,
    badge: overrides.id.toUpperCase(),
    title: `Title for ${overrides.id}`,
    stage: 'Thm',
    mode: 'algebraic',
    ...overrides,
  };
}

test('classifyLearningStage maps all item kinds into progressive stages', () => {
  assert.equal(classifyLearningStage('Bridge'), 'bridges');
  assert.equal(classifyLearningStage('Def'), 'theory');
  assert.equal(classifyLearningStage('Lem'), 'theory');
  assert.equal(classifyLearningStage('Thm'), 'theory');
  assert.equal(classifyLearningStage('WE'), 'examples');
  assert.equal(classifyLearningStage('L1'), 'practice');
  assert.equal(classifyLearningStage('L2'), 'practice');
  assert.equal(classifyLearningStage('L3'), 'practice');
  assert.equal(classifyLearningStage('Ref'), 'reference');
});

test('groupChapterLearningPath groups items in Bridges -> Theory -> Examples -> Practice order', () => {
  const sample: ProofSummary[] = [
    makeSummary({ id: 'l1.1', kind: 'L1' }),
    makeSummary({ id: 'thm-1.1', kind: 'Thm' }),
    makeSummary({ id: 'bridge-1.0', kind: 'Bridge' }),
    makeSummary({ id: 'we-1.1', kind: 'WE' }),
    makeSummary({ id: 'def-1.1', kind: 'Def' }),
  ];

  const groups = groupChapterLearningPath(sample);
  assert.deepEqual(
    groups.map((g) => g.id),
    ['bridges', 'theory', 'examples', 'practice']
  );
  assert.deepEqual(
    groups[1].items.map((it) => it.id),
    ['thm-1.1', 'def-1.1']
  );
});

test('getNextLearningRecommendation returns next item, downstream practice, and starter bridge without duplicating next', () => {
  const bridge = makeSummary({ id: 'bridge-1.0', kind: 'Bridge' });
  const thm = makeSummary({ id: 'thm-1.1', kind: 'Thm' });
  const we = makeSummary({ id: 'we-1.1', kind: 'WE' });
  const l1 = makeSummary({ id: 'l1.1', kind: 'L1' });
  const chapterItems = [bridge, thm, we, l1];

  const recommend = (exercise: ProofSummary) => {
    const graph = buildProofGraph(chapterItems.map(item => item === exercise
      ? { ...item, relations: [{ kind: 'requires', target: getContentId(thm) }] }
      : item
    ), []);
    return getNextLearningRecommendation(thm, chapterItems, getProofNeighborhoodFromGraph(graph, thm));
  };
  const fromThm = recommend(l1);
  assert.equal(fromThm.nextInChapter?.id, 'we-1.1');
  assert.equal(fromThm.recommendedPractice?.id, 'l1.1');
  assert.equal(fromThm.starterBridge?.id, 'bridge-1.0');

  // If downstream practice equals nextInChapter, avoid showing duplicate buttons
  const fromThmSame = recommend(we);
  assert.equal(fromThmSame.nextInChapter?.id, 'we-1.1');
  assert.equal(fromThmSame.recommendedPractice, null);

  // On a practice problem, do not suggest another practice shortcut
  const fromL1 = getNextLearningRecommendation(l1, chapterItems, getProofNeighborhoodFromGraph(buildProofGraph(chapterItems, []), l1));
  assert.equal(fromL1.nextInChapter, null);
  assert.equal(fromL1.recommendedPractice, null);
});

test('practice combines outgoing applications with actual uses, ignoring context and incoming applications', () => {
  const theorem = makeSummary({
    id: 'thm-1.1',
    kind: 'Thm',
    relations: [
      { kind: 'appliesTo', target: '1/we-1.9' },
      { kind: 'motivates', target: '1/we-1.2' },
      { kind: 'alternativeOf', target: '1/we-1.3' },
    ],
  });
  const topic = makeSummary({ id: 'thm-1.2', kind: 'Thm' });
  const example = (id: string) => makeSummary({ id, kind: 'WE' });
  const incoming = makeSummary({
    id: 'we-1.4', kind: 'WE', relations: [{ kind: 'appliesTo', target: '1/thm-1.1' }],
  });
  const direct = makeSummary({
    id: 'we-1.10', kind: 'WE', relations: [{ kind: 'requires', target: '1/thm-1.1' }],
  });
  const application = example('we-1.9');
  const chapter = [theorem, topic, example('we-1.2'), example('we-1.3'), incoming, direct, application];
  for (const items of [chapter, [...chapter].reverse()]) {
    const graph = buildProofGraph(items, []);
    const neighborhood = getProofNeighborhoodFromGraph(graph, theorem);
    assert.deepEqual(neighborhood.usedBy.map(node => node.key), ['1/we-1.10']);
    const next = getNextLearningRecommendation(theorem, chapter, neighborhood);
    assert.equal(next.recommendedPractice, application);
    assert.equal(next.nextInChapter, topic);
  }
});

function makeLearningSummary(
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
  summaries: Partial<Record<ContentId, Partial<ItemLearningSummary>>>,
  progressMap?: Record<string, ManualProgressInput>
): ReadonlyMap<ContentId, ItemMasteryState> {
  const fullSummaries: Record<ContentId, ItemLearningSummary> = {};
  for (const [id, overrides] of Object.entries(summaries) as Array<
    [ContentId, Partial<ItemLearningSummary> | undefined]
  >) {
    if (overrides) {
      fullSummaries[id] = makeLearningSummary(id, overrides);
    }
  }
  return buildMasteryIndex(items, fullSummaries, progressMap);
}

test('3-arg getNextLearningRecommendation stays backwards-compatible with baseline fields', () => {
  const bridge = makeSummary({ id: 'bridge-1.0', kind: 'Bridge' });
  const thm = makeSummary({ id: 'thm-1.1', kind: 'Thm' });
  const we = makeSummary({
    id: 'we-1.1',
    kind: 'WE',
    relations: [{ kind: 'requires', target: '1/thm-1.1' }],
  });
  const l1 = makeSummary({
    id: 'l1.1',
    kind: 'L1',
    relations: [{ kind: 'requires', target: '1/thm-1.1' }],
  });
  const chapterItems = [bridge, thm, we, l1];
  const graph = buildProofGraph(chapterItems, []);
  const neighborhood = getProofNeighborhoodFromGraph(graph, thm);

  const threeArg = getNextLearningRecommendation(thm, chapterItems, neighborhood);
  assert.equal(threeArg.nextInChapter?.id, 'we-1.1');
  assert.equal(threeArg.recommendedPractice, null);
  assert.equal(threeArg.starterBridge?.id, 'bridge-1.0');
  assert.equal(threeArg.reviewPrerequisite, null);
  assert.equal(threeArg.readiness, null);
  assert.equal(threeArg.practiceReason, null);

  const emptyOptions = getNextLearningRecommendation(thm, chapterItems, neighborhood, {});
  assert.deepEqual(emptyOptions, threeArg);
});

test('getNextLearningRecommendation surfaces deepest missing prerequisite and skips mastered chapter/practice items', () => {
  const bridge = makeSummary({ id: 'bridge-1.0', kind: 'Bridge' });
  const def = makeSummary({
    id: 'def-1.1',
    kind: 'Def',
    relations: [{ kind: 'requires', target: '1/bridge-1.0' }],
  });
  const thm = makeSummary({
    id: 'thm-1.2',
    kind: 'Thm',
    relations: [{ kind: 'requires', target: '1/def-1.1' }],
  });
  const weMastered = makeSummary({
    id: 'we-1.1',
    kind: 'WE',
    relations: [{ kind: 'requires', target: '1/thm-1.2' }],
  });
  const l1NeedsReview = makeSummary({
    id: 'l1.1',
    kind: 'L1',
    relations: [{ kind: 'requires', target: '1/thm-1.2' }],
  });
  const l2Ready = makeSummary({
    id: 'l2.1',
    kind: 'L2',
    relations: [{ kind: 'requires', target: '1/thm-1.2' }],
  });
  const chapterItems = [bridge, def, thm, weMastered, l1NeedsReview, l2Ready];
  const graph = buildProofGraph(chapterItems, []);

  // Scenario A: bridge-1.0 is unseen, def-1.1 is practiced -> deepest missing foundation is bridge-1.0
  // Also verifies starterBridge is suppressed when bridge-1.0 is already surfaced as reviewPrerequisite.
  const masteryA = buildMasteryMap(chapterItems, {
    '1/def-1.1': {
      visitCount: 1,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 1,
      lastQuickCheckCorrect: true,
      latestConfidence: 2,
    },
    '1/we-1.1': {
      visitCount: 2,
      latestConfidence: 3,
    },
    '1/l1.1': {
      practiceAttempts: 1,
      hintedSolves: 1,
      lastAttemptOutcome: 'solved_with_hints',
    },
  });

  const recA = getNextLearningRecommendation(
    thm,
    chapterItems,
    getProofNeighborhoodFromGraph(graph, thm),
    { masteryById: masteryA, graph }
  );
  assert.equal(recA.reviewPrerequisite?.id, 'bridge-1.0');
  assert.equal(recA.starterBridge, null);
  assert.equal(recA.readiness?.status, 'partial');
  // Skips mastered we-1.1 for nextInChapter -> points to l1.1
  assert.equal(recA.nextInChapter?.id, 'l1.1');
  // Skips mastered we-1.1 and avoids duplicating nextInChapter (l1.1) -> picks l2.1
  assert.equal(recA.recommendedPractice?.id, 'l2.1');

  // Scenario B: bridge-1.0 mastered, def-1.1 rated Shaky (needsReview), thm-1.2 mastered
  // Make we-1.1 unmastered nextInChapter and l1.1 needsReview direct practice
  const thm2 = makeSummary({ id: 'thm-1.3', kind: 'Thm' });
  const itemsB = [bridge, def, thm, thm2, weMastered, l1NeedsReview];
  const graphB = buildProofGraph(itemsB, []);
  const masteryB = buildMasteryMap(itemsB, {
    '1/bridge-1.0': { visitCount: 2, latestConfidence: 3 },
    '1/def-1.1': { visitCount: 1, latestConfidence: 1 },
    '1/thm-1.2': { visitCount: 2, latestConfidence: 3 },
    '1/thm-1.3': { visitCount: 1, totalStudySec: 25 },
    '1/we-1.1': { visitCount: 2, latestConfidence: 3 },
    '1/l1.1': { practiceAttempts: 1, hintedSolves: 1, lastAttemptOutcome: 'solved_with_hints' },
  });

  const recB = getNextLearningRecommendation(
    thm,
    itemsB,
    getProofNeighborhoodFromGraph(graphB, thm),
    { masteryById: masteryB, graph: graphB }
  );
  assert.equal(recB.reviewPrerequisite?.id, 'def-1.1');
  assert.equal(recB.starterBridge?.id, 'bridge-1.0');
  assert.equal(recB.nextInChapter?.id, 'thm-1.3');
  assert.equal(recB.recommendedPractice?.id, 'l1.1');
  assert.equal(recB.practiceReason, 'Needs review · solve independently');
});

test('getNextLearningRecommendation prefers ready practice candidates over blocked ones and returns null when all practice is mastered', () => {
  const thm = makeSummary({ id: 'thm-1.1', kind: 'Thm' });
  const blocker = makeSummary({ id: 'lem-1.1', kind: 'Lem' });
  const weBlocked = makeSummary({
    id: 'we-1.1',
    kind: 'WE',
    relations: [
      { kind: 'requires', target: '1/thm-1.1' },
      { kind: 'requires', target: '1/lem-1.1' },
    ],
  });
  const l1Ready = makeSummary({
    id: 'l1.1',
    kind: 'L1',
    relations: [{ kind: 'requires', target: '1/thm-1.1' }],
  });
  const l2Fallback = makeSummary({ id: 'l2.1', kind: 'L2' });
  const chapterItems = [thm, blocker, weBlocked, l1Ready, l2Fallback];
  const graph = buildProofGraph(chapterItems, []);

  // thm is mastered, blocker (lem-1.1) is unseen, so weBlocked is missing_prereqs while l1Ready is ready
  const masteryReadyWin = buildMasteryMap(chapterItems, {
    '1/thm-1.1': { visitCount: 2, latestConfidence: 3 },
    '1/l2.1': {
      practiceAttempts: 2,
      independentSolves: 2,
      lastAttemptOutcome: 'solved_independent',
      latestConfidence: 3,
    },
  });
  const recReadyWin = getNextLearningRecommendation(
    thm,
    chapterItems,
    getProofNeighborhoodFromGraph(graph, thm),
    { masteryById: masteryReadyWin, graph }
  );
  assert.equal(recReadyWin.nextInChapter?.id, 'lem-1.1');
  assert.equal(recReadyWin.recommendedPractice?.id, 'l1.1');
  assert.equal(recReadyWin.practiceReason, 'Applies this idea directly · prerequisites met');

  // When direct weBlocked & l1Ready are mastered, fall back to unmastered chapter L2
  const masteryL2Fallback = buildMasteryMap(chapterItems, {
    '1/thm-1.1': { visitCount: 2, latestConfidence: 3 },
    '1/lem-1.1': { visitCount: 2, latestConfidence: 3 },
    '1/we-1.1': { visitCount: 2, latestConfidence: 3 },
    '1/l1.1': {
      practiceAttempts: 2,
      independentSolves: 2,
      lastAttemptOutcome: 'solved_independent',
      latestConfidence: 3,
    },
  });
  const recL2Fallback = getNextLearningRecommendation(
    thm,
    chapterItems,
    getProofNeighborhoodFromGraph(graph, thm),
    { masteryById: masteryL2Fallback, graph }
  );
  // All after thm except l2Fallback are mastered -> nextInChapter skips to l2.1, so dedup leaves recommendedPractice null
  assert.equal(recL2Fallback.nextInChapter?.id, 'l2.1');
  assert.equal(recL2Fallback.recommendedPractice, null);

  // Add another unmastered item before l2Fallback so nextInChapter != l2Fallback
  const thmAfter = makeSummary({ id: 'thm-1.2', kind: 'Thm' });
  const itemsWithGap = [thm, thmAfter, blocker, weBlocked, l1Ready, l2Fallback];
  const graphWithGap = buildProofGraph(itemsWithGap, []);
  const masteryGap = buildMasteryMap(itemsWithGap, {
    '1/thm-1.1': { visitCount: 2, latestConfidence: 3 },
    '1/lem-1.1': { visitCount: 2, latestConfidence: 3 },
    '1/we-1.1': { visitCount: 2, latestConfidence: 3 },
    '1/l1.1': {
      practiceAttempts: 2,
      independentSolves: 2,
      lastAttemptOutcome: 'solved_independent',
      latestConfidence: 3,
    },
  });
  const recGap = getNextLearningRecommendation(
    thm,
    itemsWithGap,
    getProofNeighborhoodFromGraph(graphWithGap, thm),
    { masteryById: masteryGap, graph: graphWithGap }
  );
  assert.equal(recGap.nextInChapter?.id, 'thm-1.2');
  assert.equal(recGap.recommendedPractice?.id, 'l2.1');
  assert.equal(recGap.practiceReason, 'Chapter practice · prerequisites met');

  // When ALL practice items (direct + chapter) are cleanly mastered, return null for recommendedPractice
  // and fall back to idx + 1 for nextInChapter when everything after thm is mastered.
  const allMasteredItems = [thm, weBlocked, l1Ready, l2Fallback];
  const allMasteredGraph = buildProofGraph(allMasteredItems, []);
  const allMastered = buildMasteryMap(allMasteredItems, {
    '1/thm-1.1': { visitCount: 2, latestConfidence: 3 },
    '1/we-1.1': { visitCount: 2, latestConfidence: 3 },
    '1/l1.1': {
      practiceAttempts: 2,
      independentSolves: 2,
      lastAttemptOutcome: 'solved_independent',
      latestConfidence: 3,
    },
    '1/l2.1': {
      practiceAttempts: 2,
      independentSolves: 2,
      lastAttemptOutcome: 'solved_independent',
      latestConfidence: 3,
    },
  });
  const recAllMastered = getNextLearningRecommendation(
    thm,
    allMasteredItems,
    getProofNeighborhoodFromGraph(allMasteredGraph, thm),
    { masteryById: allMastered, graph: allMasteredGraph }
  );
  assert.equal(recAllMastered.nextInChapter?.id, 'we-1.1');
  assert.equal(recAllMastered.recommendedPractice, null);
  assert.equal(recAllMastered.practiceReason, null);
});

test('recommendStudyTargets surfaces repair_prerequisite for requires blockers without being fooled by discovery edges', () => {
  const thmReq = makeSummary({ id: 'thm-1.1', kind: 'Thm' });
  const thmDisc = makeSummary({
    id: 'thm-1.2',
    kind: 'Thm',
    relations: [{ kind: 'appliesTo', target: '1/l1.1' }],
  });
  const l1Attempted = makeSummary({
    id: 'l1.1',
    kind: 'L1',
    relations: [{ kind: 'requires', target: '1/thm-1.1' }],
  });
  const items = [thmReq, thmDisc, l1Attempted];
  const graph = buildProofGraph(items, []);
  const mastery = buildMasteryMap(items, {
    '1/l1.1': { visitCount: 1, totalStudySec: 40 },
  });

  const recs = recommendStudyTargets(items, graph, mastery, { activeChapter: 1 });
  assert.equal(recs[0]?.contentId, '1/thm-1.1');
  assert.equal(recs[0]?.kind, 'repair_prerequisite');
  assert.match(recs[0]?.reason ?? '', /Blocks 1 started topic downstream/);

  // thm-1.2 only has a discovery edge (`appliesTo`), so it must NOT be flagged as blocking l1.1
  const discRec = recs.find((r) => r.contentId === '1/thm-1.2');
  assert.ok(discRec);
  assert.equal(discRec.kind, 'continue_path');

  // When l1.1 is currentItemId, thm-1.1 cites current topic and excludes l1.1
  const currentRecs = recommendStudyTargets(items, graph, mastery, {
    activeChapter: 1,
    currentItemId: '1/l1.1',
  });
  assert.equal(currentRecs[0]?.contentId, '1/thm-1.1');
  assert.equal(currentRecs[0]?.kind, 'repair_prerequisite');
  assert.equal(currentRecs[0]?.reason, 'Prerequisite needed for the current topic');
  assert.equal(currentRecs.some((r) => r.contentId === '1/l1.1'), false);
});

test('recommendStudyTargets enforces prerequisite readiness for continue_path, surfaces reinforce, and filters Ref/mastered/activeChapter', () => {
  const refItem = makeSummary({ chapter: 1, id: 'ref-1.0', kind: 'Ref' });
  const bridgeMastered = makeSummary({ chapter: 1, id: 'bridge-1.0', kind: 'Bridge' });
  const thmUnseen = makeSummary({
    chapter: 1,
    id: 'thm-1.1',
    kind: 'Thm',
    priority: 'essential',
    relations: [{ kind: 'requires', target: '1/bridge-1.0' }],
  });
  const l2Blocked = makeSummary({
    chapter: 1,
    id: 'l2.1',
    kind: 'L2',
    relations: [{ kind: 'requires', target: '1/thm-1.1' }],
  });
  const wePracticed = makeSummary({
    chapter: 1,
    id: 'we-1.1',
    kind: 'WE',
    relations: [{ kind: 'requires', target: '1/bridge-1.0' }],
  });
  const l1NeedsReview = makeSummary({
    chapter: 2,
    id: 'l1.1',
    kind: 'L1',
  });
  const ch2ThmReady = makeSummary({
    chapter: 2,
    id: 'thm-2.1',
    kind: 'Thm',
    priority: 'essential',
  });
  const items = [
    refItem,
    bridgeMastered,
    thmUnseen,
    l2Blocked,
    wePracticed,
    l1NeedsReview,
    ch2ThmReady,
  ];
  const graph = buildProofGraph(items, []);
  const mastery = buildMasteryMap(items, {
    '1/bridge-1.0': { visitCount: 2, latestConfidence: 3 },
    '1/we-1.1': {
      visitCount: 1,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 1,
      lastQuickCheckCorrect: true,
      latestConfidence: 2,
    },
    '2/l1.1': {
      practiceAttempts: 1,
      hintedSolves: 1,
      lastAttemptOutcome: 'solved_with_hints',
    },
  });

  // Active chapter = 1: thm-1.1 (ready essential continue_path in Ch. 1), l1NeedsReview (needsReview reinforce),
  // wePracticed (practiced reinforce). l2Blocked has missing_prereqs (thm-1.1 unseen) so it must NOT be recommended.
  // Ref and cleanly mastered bridge-1.0 must be excluded.
  const ch1Recs = recommendStudyTargets(items, graph, mastery, {
    activeChapter: 1,
    limit: 5,
  });
  assert.equal(ch1Recs.some((r) => r.item.kind === 'Ref'), false);
  assert.equal(ch1Recs.some((r) => r.contentId === '1/bridge-1.0'), false);
  assert.equal(ch1Recs.some((r) => r.contentId === '1/l2.1'), false);

  const thmRec = ch1Recs.find((r) => r.contentId === '1/thm-1.1');
  assert.ok(thmRec);
  assert.equal(thmRec.kind, 'continue_path');
  assert.match(thmRec.reason, /Prerequisites met · Ready next in Ch\. 1/);

  const reviewRec = ch1Recs.find((r) => r.contentId === '2/l1.1');
  const practicedRec = ch1Recs.find((r) => r.contentId === '1/we-1.1');
  assert.ok(reviewRec && practicedRec);
  assert.equal(reviewRec.kind, 'reinforce');
  assert.equal(practicedRec.kind, 'reinforce');
  assert.ok(
    reviewRec.priorityScore > practicedRec.priorityScore,
    'needsReview should outrank clean practiced item'
  );

  // Active chapter = 2: favors Ch. 2 items at the top and respects default limit = 3
  const ch2Recs = recommendStudyTargets([...items].reverse(), graph, mastery, {
    activeChapter: 2,
  });
  assert.equal(ch2Recs.length, 3);
  assert.equal(ch2Recs[0]?.item.chapter, 2);
  assert.equal(ch2Recs[1]?.item.chapter, 2);

  // Deterministic across input order & honors limit = 0
  const forwardCh2 = recommendStudyTargets(items, graph, mastery, { activeChapter: 2 });
  assert.deepEqual(
    ch2Recs.map((r) => [r.contentId, r.kind, r.priorityScore]),
    forwardCh2.map((r) => [r.contentId, r.kind, r.priorityScore])
  );
  assert.deepEqual(recommendStudyTargets(items, graph, mastery, { limit: 0 }), []);
});

test('recommendStudyTargets orders deepest ready foundation ahead of blocked intermediate and handles readiness-only options', () => {
  const def = makeSummary({ id: 'def-1.1', kind: 'Def' });
  const lem = makeSummary({
    id: 'lem-1.2',
    kind: 'Lem',
    relations: [{ kind: 'requires', target: '1/def-1.1' }],
  });
  const thm = makeSummary({
    id: 'thm-1.3',
    kind: 'Thm',
    relations: [{ kind: 'requires', target: '1/lem-1.2' }],
  });
  const thm2 = makeSummary({ id: 'thm-1.4', kind: 'Thm' });
  const we = makeSummary({
    id: 'we-1.1',
    kind: 'WE',
    relations: [{ kind: 'requires', target: '1/thm-1.3' }],
  });
  const items = [def, lem, thm, thm2, we];
  const graph = buildProofGraph(items, []);
  const mastery = buildMasteryMap(items, {});

  const recs = recommendStudyTargets(items, graph, mastery, {
    activeChapter: 1,
    currentItemId: '1/thm-1.3',
  });
  assert.equal(recs[0]?.contentId, '1/def-1.1');
  assert.equal(recs[0]?.kind, 'repair_prerequisite');
  assert.equal(recs[0]?.readiness.status, 'ready');
  if (recs[1]?.contentId === '1/lem-1.2') {
    assert.ok(recs[0].priorityScore > recs[1].priorityScore);
  }

  // Readiness-only getNextLearningRecommendation option (without masteryById) still avoids duplicates
  const thmOnlyRec = recommendStudyTargets([thm], graph, mastery);
  const readinessOnly = getNextLearningRecommendation(
    thm,
    items,
    getProofNeighborhoodFromGraph(graph, thm),
    { readiness: thmOnlyRec[0]?.readiness ?? null }
  );
  assert.equal(readinessOnly.nextInChapter?.id, 'thm-1.4');
  assert.equal(readinessOnly.reviewPrerequisite?.id, 'def-1.1');
  assert.equal(readinessOnly.recommendedPractice?.id, 'we-1.1');

  // Explicit readiness pointing to we-1.1 avoids duplicate practice button
  const syntheticReadiness = {
    itemContentId: '1/thm-1.3' as ContentId,
    status: 'missing_prereqs' as const,
    directTotal: 1,
    directReadyCount: 0,
    directMasteredCount: 0,
    directUnseenCount: 1,
    directNeedsReviewCount: 0,
    directDiagnostics: [],
    weakestFirst: [
      {
        item: we,
        contentId: '1/we-1.1' as ContentId,
        mastery: mastery.get('1/we-1.1')!,
        depth: 1,
        isDirect: true,
        blockingReason: 'Not started yet',
      },
    ],
    missingCount: 1,
    summaryText: '0 of 1 direct prerequisite ready',
  };
  const deduped = getNextLearningRecommendation(
    thm,
    items,
    getProofNeighborhoodFromGraph(graph, thm),
    { readiness: syntheticReadiness }
  );
  assert.equal(deduped.reviewPrerequisite?.id, 'we-1.1');
  assert.equal(deduped.recommendedPractice, null);
});

test('learningPath stays pure TypeScript and obeys repo prose hygiene', () => {
  const sourcePath = path.resolve(process.cwd(), 'src', 'engine', 'learningPath.ts');
  const testPath = path.resolve(process.cwd(), 'src', 'engine', 'learningPath.test.ts');
  const sourceText = fs.readFileSync(sourcePath, 'utf8');
  const testText = fs.readFileSync(testPath, 'utf8');

  const staticImports = Array.from(
    sourceText.matchAll(/^\s*import\s+(type\s+)?[\s\S]*?\s+from\s+['"]([^'"]+)['"]\s*;/gm),
    (match) => ({ isTypeOnly: Boolean(match[1]), spec: match[2] })
  );

  assert.deepEqual(
    staticImports.map((entry) => entry.spec).sort(),
    ['../data/contentIdentity', '../data/types', './mastery', './proofGraph']
  );

  const proofGraphImport = staticImports.find((entry) => entry.spec === './proofGraph');
  assert.ok(proofGraphImport);
  assert.equal(proofGraphImport.isTypeOnly, true, 'proofGraph import must be type-only');

  for (const forbidden of [
    /\breact\b/i,
    /\bfirebase\b/i,
    /\bfirestoreProgress\b/,
    /\bcatalogIndex\b/,
    /\bkatex\b/i,
    /\bwindow\b/,
    /\bdocument\b/,
    /\blocalStorage\b/,
    /\bsessionStorage\b/,
    /['"]node:/,
    /\bDate\s*\./,
    /\bnew\s+Date\b/,
  ]) {
    assert.equal(forbidden.test(sourceText), false, `Forbidden reference matched: ${forbidden}`);
  }

  const testFilteredText = testText
    .split('\n')
    .filter((line) => !line.includes('em-dash') && !line.includes('buzzRe'))
    .join('\n');

  const emDashChar = String.fromCharCode(0x2014); // em-dash
  assert.equal(sourceText.includes(emDashChar), false, 'em-dash is forbidden in learningPath.ts');
  assert.equal(testFilteredText.includes(emDashChar), false, 'em-dash is forbidden in learningPath.test.ts');

  const buzzRe = /\b(effortlessly|effortless|superpower|superpowers|crush|crushes|crushed|devastating|seamless|seamlessly)\b/i; // buzzRe
  assert.equal(buzzRe.test(sourceText), false, 'Banned buzzword matched in learningPath.ts');
  assert.equal(buzzRe.test(testFilteredText), false, 'Banned buzzword matched in learningPath.test.ts');
});
