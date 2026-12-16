import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { getContentId, type ContentId } from '../data/contentIdentity';
import type { ItemKind, ProofSummary, TypedRelation } from '../data/types';
import { toSafeItemKey } from '../lib/studyValidation';
import type { ItemLearningSummary } from './learningHistory';
import { buildMasteryIndex, type ItemMasteryState, type ManualProgressInput } from './mastery';
import { buildProofGraph } from './proofGraph';
import {
  GUIDED_SESSION_PRESETS,
  advanceGuidedSession,
  buildGuidedSessionPlan,
  deriveUnifiedSessionView,
  getActiveGuidedSessionItem,
  jumpToGuidedSessionIndex,
  recordGuidedSessionOutcome,
  skipGuidedSessionItem,
  summarizeGuidedSession,
} from './learningSession';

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
  summaries: Partial<Record<ContentId, Partial<ItemLearningSummary>>>,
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

test('learningSession stays pure, framework-free, wall-clock-free, and obeys repo prose hygiene', () => {
  const sourcePath = path.resolve(process.cwd(), 'src', 'engine', 'learningSession.ts');
  const testPath = path.resolve(process.cwd(), 'src', 'engine', 'learningSession.test.ts');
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
      './learningPath',
      './mastery',
      './proofGraph',
      './sessionLifecycle',
    ]
  );

  for (const spec of ['../data/types', './proofGraph']) {
    const entry = staticImports.find((item) => item.spec === spec);
    assert.ok(entry, `Expected import from ${spec}`);
    assert.equal(entry.isTypeOnly, true, `${spec} import must be type-only`);
  }

  const lifecyclePath = path.resolve(process.cwd(), 'src', 'engine', 'sessionLifecycle.ts');
  const lifecycleText = fs.readFileSync(lifecyclePath, 'utf8');
  const lifecycleImports = Array.from(
    lifecycleText.matchAll(/^\s*import\s+(type\s+)?[\s\S]*?\s+from\s+['"]([^'"]+)['"]\s*;/gm),
    (match) => ({ isTypeOnly: Boolean(match[1]), spec: match[2] })
  );
  assert.deepEqual(
    lifecycleImports.map((entry) => entry.spec).sort(),
    ['../data/contentIdentity', '../data/types', './activeProofSession', './learningHistory']
  );
  for (const entry of lifecycleImports) {
    assert.equal(entry.isTypeOnly, true, `sessionLifecycle ${entry.spec} import must be type-only`);
  }

  assert.equal(/\bimport\s*\(/.test(sourceText), false);
  assert.equal(/\brequire\s*\(/.test(sourceText), false);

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
    /\bperformance\b/,
  ]) {
    assert.equal(forbidden.test(sourceText), false, `Forbidden reference matched: ${forbidden}`);
  }

  const testFilteredText = testText
    .split('\n')
    .filter((line) => !line.includes('em-dash') && !line.includes('buzzRe'))
    .join('\n');

  const emDashChar = String.fromCharCode(0x2014); // em-dash
  assert.equal(sourceText.includes(emDashChar), false, 'em-dash is forbidden in learningSession.ts');
  assert.equal(testFilteredText.includes(emDashChar), false, 'em-dash is forbidden in learningSession.test.ts');

  const buzzRe = /\b(effortlessly|effortless|superpower|superpowers|crush|crushes|crushed|devastating|seamless|seamlessly)\b/i; // buzzRe
  assert.equal(buzzRe.test(sourceText), false, 'Banned buzzword matched in learningSession.ts');
  assert.equal(buzzRe.test(testFilteredText), false, 'Banned buzzword matched in learningSession.test.ts');
});

test('deriveUnifiedSessionView handles Study, Guided Example, Practice, Visual canvas, and Reference lifecycles', () => {
  // 1. Study mode (Thm in algebraic/split mode)
  const studyMid = deriveUnifiedSessionView({
    kind: 'Thm',
    chapter: 1,
    viewMode: 'split',
    isLiveItem: true,
    useCanvasSteps: false,
    practiceMode: false,
    solutionRevealed: true,
    keyIdeaVisible: false,
    revealAllSteps: false,
    stepIdx: 1,
    totalSteps: 4,
  });
  assert.deepEqual(studyMid, {
    intent: 'study',
    phase: 'step_through',
    phaseStep: 1,
    phaseTotal: 2,
    phaseLabel: 'Read Step 2/4',
    hidePracticeSpoilers: false,
    supportsPracticeMode: true,
    showPracticeBannerInDock: false,
    canStepForward: true,
    isAtFinalStep: false,
  });

  const studyEnd = deriveUnifiedSessionView({
    kind: 'Bridge',
    chapter: 1,
    viewMode: 'algebraic',
    isLiveItem: false,
    useCanvasSteps: false,
    practiceMode: false,
    solutionRevealed: false,
    keyIdeaVisible: false,
    revealAllSteps: true,
    stepIdx: 0,
    totalSteps: 4,
  });
  assert.equal(studyEnd.intent, 'study');
  assert.equal(studyEnd.phase, 'reflect');
  assert.equal(studyEnd.phaseStep, 2);
  assert.equal(studyEnd.phaseTotal, 2);
  assert.equal(studyEnd.phaseLabel, 'Understand & Check');
  assert.equal(studyEnd.canStepForward, false);
  assert.equal(studyEnd.isAtFinalStep, true);

  // 2. Guided Example (WE) in Study vs Practice
  const weStudyEnd = deriveUnifiedSessionView({
    kind: 'WE',
    chapter: 3,
    viewMode: 'algebraic',
    isLiveItem: false,
    useCanvasSteps: false,
    practiceMode: false,
    solutionRevealed: true,
    keyIdeaVisible: false,
    revealAllSteps: false,
    stepIdx: 3,
    totalSteps: 4,
  });
  assert.equal(weStudyEnd.intent, 'guided_example');
  assert.equal(weStudyEnd.phase, 'reflect');
  assert.equal(weStudyEnd.phaseLabel, 'Takeaway & Practice Ready');
  assert.equal(weStudyEnd.canStepForward, false);

  // 3. Practice mode (L1/L2/L3): attempt -> key_idea -> step_through -> reflect
  const practiceAttempt = deriveUnifiedSessionView({
    kind: 'L2',
    chapter: 4,
    viewMode: 'algebraic',
    isLiveItem: false,
    useCanvasSteps: false,
    practiceMode: true,
    solutionRevealed: false,
    keyIdeaVisible: false,
    revealAllSteps: false,
    stepIdx: 0,
    totalSteps: 5,
  });
  assert.deepEqual(practiceAttempt, {
    intent: 'practice',
    phase: 'attempt',
    phaseStep: 1,
    phaseTotal: 3,
    phaseLabel: 'Try On Your Own',
    hidePracticeSpoilers: true,
    supportsPracticeMode: true,
    showPracticeBannerInDock: true,
    canStepForward: true,
    isAtFinalStep: false,
  });

  const practiceHint = deriveUnifiedSessionView({
    kind: 'L1',
    chapter: 4,
    viewMode: 'split',
    isLiveItem: true,
    useCanvasSteps: false,
    practiceMode: true,
    solutionRevealed: false,
    keyIdeaVisible: true,
    revealAllSteps: false,
    stepIdx: 0,
    totalSteps: 5,
  });
  assert.equal(practiceHint.intent, 'practice');
  assert.equal(practiceHint.phase, 'key_idea');
  assert.equal(practiceHint.phaseStep, 1);
  assert.equal(practiceHint.phaseTotal, 3);
  assert.equal(practiceHint.phaseLabel, 'Hint Active · Sketch Idea');
  assert.equal(practiceHint.hidePracticeSpoilers, true);
  assert.equal(practiceHint.showPracticeBannerInDock, true);
  assert.equal(practiceHint.canStepForward, true);

  const practiceStepping = deriveUnifiedSessionView({
    kind: 'L3',
    chapter: 5,
    viewMode: 'algebraic',
    isLiveItem: false,
    useCanvasSteps: false,
    practiceMode: true,
    solutionRevealed: true,
    keyIdeaVisible: true,
    revealAllSteps: false,
    stepIdx: 2,
    totalSteps: 5,
  });
  assert.deepEqual(practiceStepping, {
    intent: 'practice',
    phase: 'step_through',
    phaseStep: 2,
    phaseTotal: 3,
    phaseLabel: 'Step 3 of 5',
    hidePracticeSpoilers: false,
    supportsPracticeMode: true,
    showPracticeBannerInDock: true,
    canStepForward: true,
    isAtFinalStep: false,
  });

  const practiceReflect = deriveUnifiedSessionView({
    kind: 'L1',
    chapter: 2,
    viewMode: 'algebraic',
    isLiveItem: false,
    useCanvasSteps: false,
    practiceMode: true,
    solutionRevealed: true,
    keyIdeaVisible: false,
    revealAllSteps: true,
    stepIdx: 1,
    totalSteps: 5,
  });
  assert.deepEqual(practiceReflect, {
    intent: 'practice',
    phase: 'reflect',
    phaseStep: 3,
    phaseTotal: 3,
    phaseLabel: 'Check & Reflect',
    hidePracticeSpoilers: false,
    supportsPracticeMode: true,
    showPracticeBannerInDock: true,
    canStepForward: false,
    isAtFinalStep: true,
  });

  // 4. Visual canvas steps suppress practice spoilers and banner
  const visualCanvas = deriveUnifiedSessionView({
    kind: 'WE',
    chapter: 2,
    viewMode: 'visual',
    isLiveItem: true,
    useCanvasSteps: true,
    practiceMode: true,
    solutionRevealed: false,
    keyIdeaVisible: false,
    revealAllSteps: false,
    stepIdx: 1,
    totalSteps: 4,
  });
  assert.deepEqual(visualCanvas, {
    intent: 'guided_example',
    phase: 'step_through',
    phaseStep: 1,
    phaseTotal: 2,
    phaseLabel: 'Visual Step 2/4',
    hidePracticeSpoilers: false,
    supportsPracticeMode: true,
    showPracticeBannerInDock: false,
    canStepForward: true,
    isAtFinalStep: false,
  });

  // 5. Chapter 12 Reference (and Ref kind)
  const refSingle = deriveUnifiedSessionView({
    kind: 'Ref',
    chapter: 12,
    viewMode: 'algebraic',
    isLiveItem: false,
    useCanvasSteps: false,
    practiceMode: true,
    solutionRevealed: false,
    keyIdeaVisible: false,
    revealAllSteps: false,
    stepIdx: 0,
    totalSteps: 1,
  });
  assert.deepEqual(refSingle, {
    intent: 'reference',
    phase: 'explore',
    phaseStep: 1,
    phaseTotal: 1,
    phaseLabel: 'Exam Reference',
    hidePracticeSpoilers: false,
    supportsPracticeMode: false,
    showPracticeBannerInDock: false,
    canStepForward: false,
    isAtFinalStep: true,
  });

  const refMulti = deriveUnifiedSessionView({
    kind: 'Thm',
    chapter: 12,
    viewMode: 'algebraic',
    isLiveItem: false,
    useCanvasSteps: false,
    practiceMode: true,
    solutionRevealed: false,
    keyIdeaVisible: false,
    revealAllSteps: false,
    stepIdx: -3,
    totalSteps: 3,
  });
  assert.equal(refMulti.intent, 'reference');
  assert.equal(refMulti.phase, 'explore');
  assert.equal(refMulti.supportsPracticeMode, false);
  assert.equal(refMulti.canStepForward, true);
  assert.equal(refMulti.isAtFinalStep, false);

  // Clamping invalid step bounds
  const clamped = deriveUnifiedSessionView({
    kind: 'Def',
    chapter: 1,
    viewMode: 'algebraic',
    isLiveItem: false,
    useCanvasSteps: false,
    practiceMode: false,
    solutionRevealed: true,
    keyIdeaVisible: false,
    revealAllSteps: false,
    stepIdx: 99,
    totalSteps: 0,
  });
  assert.equal(clamped.isAtFinalStep, true);
  assert.equal(clamped.canStepForward, false);
  assert.equal(clamped.phase, 'reflect');
});

test('smart_mix preset maps roles, orders prerequisites topologically, dedupes, and returns null when mastered', () => {
  assert.deepEqual(GUIDED_SESSION_PRESETS, [
    'smart_mix',
    'chapter_drill',
    'prereq_repair',
    'weak_review',
  ]);

  const def = makeItem(1, 'def-1.1', 'Def', undefined, { priority: 'essential' });
  const thm = makeItem(
    1,
    'thm-1.2',
    'Thm',
    [{ kind: 'requires', target: '1/def-1.1' }],
    { priority: 'essential' }
  );
  const l1Review = makeItem(2, 'l1.1', 'L1');
  const wePracticed = makeItem(1, 'we-1.1', 'WE');
  const ref = makeItem(12, 'ref-12.1', 'Ref');

  const items = [def, def, thm, l1Review, wePracticed, ref];
  const graph = buildProofGraph(items, []);

  // thm is in_progress (blocking or needing def-1.1), l1Review needsReview, wePracticed is practiced
  const mastery = buildMasteryMap(items, {
    '1/thm-1.2': { visitCount: 1, totalStudySec: 30 },
    '2/l1.1': {
      practiceAttempts: 1,
      revealedAttempts: 1,
      lastAttemptOutcome: 'revealed_solution',
      lastAttemptAtMs: 500,
    },
    '1/we-1.1': {
      practiceAttempts: 1,
      independentSolves: 1,
      lastAttemptOutcome: 'solved_independent',
      lastAttemptAtMs: 600,
    },
  });

  const plan = buildGuidedSessionPlan({
    preset: 'smart_mix',
    items,
    graph,
    masteryById: mastery,
    activeChapter: 1,
    maxItems: 4,
    nowMs: 12_345,
  });

  assert.ok(plan);
  assert.equal(plan.preset, 'smart_mix');
  assert.equal(plan.title, 'Ch. 1 Smart Session');
  assert.equal(plan.startedAtMs, 12_345);
  assert.equal(plan.endedAtMs, null);
  assert.equal(plan.activeIndex, 0);
  assert.equal(plan.items[0]?.status, 'active');
  assert.equal(plan.sessionId, `smart_mix-12345-${plan.items[0].contentId}`);
  assert.equal(plan.items.some((e) => e.item.kind === 'Ref'), false);

  // Deduplicated by ContentId
  const ids = plan.items.map((e) => e.contentId);
  assert.equal(new Set(ids).size, ids.length);

  // Topological check: if both 1/def-1.1 and 1/thm-1.2 are present, def precedes thm
  const defIdx = ids.indexOf('1/def-1.1');
  const thmIdx = ids.indexOf('1/thm-1.2');
  assert.ok(defIdx >= 0);
  if (thmIdx >= 0) {
    assert.ok(defIdx < thmIdx, 'Prerequisite 1/def-1.1 must precede dependent 1/thm-1.2');
  }
  assert.equal(plan.items[defIdx]?.roleLabel, 'Prereq');
  assert.equal(plan.items.find((e) => e.contentId === '2/l1.1')?.roleLabel, 'Reinforce');

  // Verify topological swap specifically when a dependent appears before its weakestFirst prereq
  const baseA = makeItem(1, 'def-1.5', 'Def');
  const midB = makeItem(1, 'thm-1.6', 'Thm', [{ kind: 'requires', target: '1/def-1.5' }]);
  const topC = makeItem(1, 'l1.7', 'L1', [{ kind: 'requires', target: '1/thm-1.6' }]);
  const topoItems = [topC, midB, baseA];
  const topoGraph = buildProofGraph(topoItems, []);
  const topoMastery = buildMasteryMap(topoItems, {
    '1/thm-1.6': {
      visitCount: 1,
      latestConfidence: 1,
      latestConfidenceAtMs: 1000,
    },
    '1/l1.7': {
      practiceAttempts: 1,
      independentSolves: 1,
      lastAttemptOutcome: 'solved_independent',
      lastAttemptAtMs: 900,
      latestConfidence: 1,
      latestConfidenceAtMs: 1100,
    },
  });
  const topoPlan = buildGuidedSessionPlan({
    preset: 'smart_mix',
    items: topoItems,
    graph: topoGraph,
    masteryById: topoMastery,
    activeChapter: 1,
    maxItems: 8,
    nowMs: 2_000,
  });
  assert.ok(topoPlan);
  const topoIds = topoPlan.items.map((e) => e.contentId);
  assert.ok(topoIds.indexOf('1/def-1.5') < topoIds.indexOf('1/thm-1.6'));
  assert.ok(topoIds.indexOf('1/thm-1.6') < topoIds.indexOf('1/l1.7'));

  // Without activeChapter -> generic title
  const genericPlan = buildGuidedSessionPlan({
    preset: 'smart_mix',
    items: [def],
    graph: buildProofGraph([def], []),
    masteryById: buildMasteryMap([def], {}),
    nowMs: 100,
  });
  assert.equal(genericPlan?.title, 'Smart Study Session');

  // Empty / Ref-only / all cleanly mastered -> null
  assert.equal(
    buildGuidedSessionPlan({
      preset: 'smart_mix',
      items: [ref],
      graph: buildProofGraph([ref], []),
      masteryById: buildMasteryMap([ref], {}),
      nowMs: 100,
    }),
    null
  );
  const masteredProgress = {
    [toSafeItemKey(def.chapter, def.id)]: { status: 'mastered' as const, updatedAtMs: 500 },
  };
  assert.equal(
    buildGuidedSessionPlan({
      preset: 'smart_mix',
      items: [def],
      graph: buildProofGraph([def], []),
      masteryById: buildMasteryMap([def], {}, masteredProgress),
      nowMs: 100,
    }),
    null
  );
});

test('chapter_drill prepends missing prerequisites, prioritizes unmastered problems over practiced, and falls back to WE/Thm/Bridge', () => {
  const bridge = makeItem(2, 'bridge-2.0', 'Bridge');
  const thm = makeItem(2, 'thm-2.1', 'Thm', [{ kind: 'requires', target: '2/bridge-2.0' }], {
    badge: 'Thm 2.1',
  });
  const we = makeItem(2, 'we-2.1', 'WE', [{ kind: 'requires', target: '2/thm-2.1' }]);
  const l1Practiced = makeItem(2, 'l1.1', 'L1');
  const l1Unseen = makeItem(
    2,
    'l1.2',
    'L1',
    [{ kind: 'requires', target: '2/thm-2.1' }],
    { badge: 'L1.2' }
  );
  const l2Unseen = makeItem(2, 'l2.1', 'L2');

  const items = [bridge, thm, we, l1Practiced, l1Unseen, l2Unseen];
  const graph = buildProofGraph(items, []);
  const mastery = buildMasteryMap(items, {
    '2/l1.1': {
      practiceAttempts: 1,
      independentSolves: 1,
      lastAttemptOutcome: 'solved_independent',
      lastAttemptAtMs: 500,
    },
  });

  // Unseen l1.2 beats practiced l1.1; top 2 weak prerequisites (bridge-2.0 -> thm-2.1) precede l1.2
  const drillPlan = buildGuidedSessionPlan({
    preset: 'chapter_drill',
    items,
    graph,
    masteryById: mastery,
    activeChapter: 2,
    maxItems: 4,
    nowMs: 9_000,
  });
  assert.ok(drillPlan);
  assert.equal(drillPlan.title, 'Ch. 2 Practice Drill');
  assert.deepEqual(
    drillPlan.items.map((e) => [e.contentId, e.roleLabel]),
    [
      ['2/bridge-2.0', 'Prereq'],
      ['2/thm-2.1', 'Prereq'],
      ['2/l1.2', 'Drill'],
      ['2/l2.1', 'Drill'],
    ]
  );

  // maxItems = 1 always keeps the primary drill item
  const cap1Plan = buildGuidedSessionPlan({
    preset: 'chapter_drill',
    items,
    graph,
    masteryById: mastery,
    activeChapter: 2,
    maxItems: 1,
    nowMs: 9_000,
  });
  assert.deepEqual(
    cap1Plan?.items.map((e) => [e.contentId, e.roleLabel]),
    [['2/l1.2', 'Drill']]
  );

  // maxItems = 2 keeps 1 prereq + primary drill
  const cap2Plan = buildGuidedSessionPlan({
    preset: 'chapter_drill',
    items,
    graph,
    masteryById: mastery,
    activeChapter: 2,
    maxItems: 2,
    nowMs: 9_000,
  });
  assert.deepEqual(
    cap2Plan?.items.map((e) => [e.contentId, e.roleLabel]),
    [
      ['2/bridge-2.0', 'Prereq'],
      ['2/l1.2', 'Drill'],
    ]
  );

  // All problems mastered -> falls back to unmastered WE / Thm / Bridge without duplicating prereqs
  const allProblemsMastered = buildMasteryMap(
    items,
    {},
    {
      [toSafeItemKey(2, 'l1.1')]: { status: 'mastered', updatedAtMs: 100 },
      [toSafeItemKey(2, 'l1.2')]: { status: 'mastered', updatedAtMs: 100 },
      [toSafeItemKey(2, 'l2.1')]: { status: 'mastered', updatedAtMs: 100 },
    }
  );
  const fallbackPlan = buildGuidedSessionPlan({
    preset: 'chapter_drill',
    items,
    graph,
    masteryById: allProblemsMastered,
    activeChapter: 2,
    maxItems: 4,
    nowMs: 10_000,
  });
  assert.ok(fallbackPlan);
  assert.deepEqual(
    fallbackPlan.items.map((e) => [e.contentId, e.roleLabel]),
    [
      ['2/bridge-2.0', 'Prereq'],
      ['2/thm-2.1', 'Prereq'],
      ['2/we-2.1', 'Drill'],
    ]
  );

  // Chapter 12 Ref-only returns null
  const ch12Ref = makeItem(12, 'ref-12.1', 'Ref');
  assert.equal(
    buildGuidedSessionPlan({
      preset: 'chapter_drill',
      items: [ch12Ref],
      graph: buildProofGraph([ch12Ref], []),
      masteryById: buildMasteryMap([ch12Ref], {}),
      activeChapter: 12,
      nowMs: 100,
    }),
    null
  );
});

test('prereq_repair orders foundations bottom-up ending on targetItem and returns null when ready', () => {
  const def = makeItem(1, 'def-1.1', 'Def', undefined, { badge: 'Def 1.1' });
  const lem = makeItem(
    1,
    'lem-1.2',
    'Lem',
    [{ kind: 'requires', target: '1/def-1.1' }],
    { badge: 'Lem 1.2' }
  );
  const thm = makeItem(
    2,
    'thm-2.3',
    'Thm',
    [{ kind: 'requires', target: '1/lem-1.2' }],
    { badge: 'Thm 2.3' }
  );
  const standalone = makeItem(3, 'thm-3.1', 'Thm');
  const items = [def, lem, thm, standalone];
  const graph = buildProofGraph(items, []);
  const emptyMastery = buildMasteryMap(items, {});

  // Explicit targetItem
  const explicitPlan = buildGuidedSessionPlan({
    preset: 'prereq_repair',
    items,
    graph,
    masteryById: emptyMastery,
    targetItem: thm,
    maxItems: 4,
    nowMs: 5_000,
  });
  assert.ok(explicitPlan);
  assert.equal(explicitPlan.title, 'Prerequisites for Thm 2.3');
  assert.deepEqual(
    explicitPlan.items.map((e) => [e.contentId, e.roleLabel]),
    [
      ['1/def-1.1', 'Foundation'],
      ['1/lem-1.2', 'Foundation'],
      ['2/thm-2.3', 'Goal'],
    ]
  );
  assert.equal(
    explicitPlan.items[2]?.reason,
    'Target topic unlocked once foundations are solid'
  );

  // Automatic resolution picks activeChapter item with missing/partial prereqs
  const autoPlan = buildGuidedSessionPlan({
    preset: 'prereq_repair',
    items,
    graph,
    masteryById: emptyMastery,
    activeChapter: 2,
    maxItems: 2,
    nowMs: 5_500,
  });
  assert.ok(autoPlan);
  assert.deepEqual(
    autoPlan.items.map((e) => [e.contentId, e.roleLabel]),
    [
      ['1/def-1.1', 'Foundation'],
      ['2/thm-2.3', 'Goal'],
    ]
  );

  // Target with all foundations ready -> returns null
  const readyMastery = buildMasteryMap(
    items,
    {},
    {
      [toSafeItemKey(1, 'def-1.1')]: { status: 'mastered', updatedAtMs: 100 },
      [toSafeItemKey(1, 'lem-1.2')]: { status: 'mastered', updatedAtMs: 100 },
    }
  );
  assert.equal(
    buildGuidedSessionPlan({
      preset: 'prereq_repair',
      items,
      graph,
      masteryById: readyMastery,
      targetItem: thm,
      nowMs: 6_000,
    }),
    null
  );

  // Ref target returns null
  const ref = makeItem(12, 'ref-12.1', 'Ref');
  assert.equal(
    buildGuidedSessionPlan({
      preset: 'prereq_repair',
      items: [ref],
      graph: buildProofGraph([ref], []),
      masteryById: buildMasteryMap([ref], {}),
      targetItem: ref,
      nowMs: 6_000,
    }),
    null
  );
});

test('weak_review prioritizes needsReview before practiced, favors activeChapter/lower score/problems, and ignores Ref', () => {
  const ch1ReviewThm = makeItem(1, 'thm-1.1', 'Thm'); // needsReview, score ~18
  const ch2ReviewWe = makeItem(2, 'we-2.1', 'WE'); // needsReview, score ~40
  const ch2ReviewL1 = makeItem(2, 'l1.1', 'L1'); // needsReview, score ~20
  const ch2Practiced = makeItem(2, 'l2.1', 'L2'); // practiced cleanly, score ~74
  const ch1Unseen = makeItem(1, 'l1.2', 'L1'); // unseen -> excluded
  const ch12Ref = makeItem(12, 'ref-12.1', 'Ref'); // Ref with needsReview -> excluded

  const items = [
    ch1ReviewThm,
    ch2ReviewWe,
    ch2ReviewL1,
    ch2Practiced,
    ch1Unseen,
    ch12Ref,
  ];
  const graph = buildProofGraph(items, []);
  const mastery = buildMasteryMap(items, {
    '1/thm-1.1': {
      visitCount: 1,
      latestConfidence: 1,
      latestConfidenceAtMs: 100,
    },
    '2/we-2.1': {
      visitCount: 2,
      quickCheckFirstAttempts: 1,
      lastQuickCheckCorrect: false,
      lastQuickCheckAtMs: 200,
    },
    '2/l1.1': {
      practiceAttempts: 1,
      revealedAttempts: 1,
      lastAttemptOutcome: 'revealed_solution',
      lastAttemptAtMs: 300,
    },
    '2/l2.1': {
      practiceAttempts: 1,
      independentSolves: 1,
      lastAttemptOutcome: 'solved_independent',
      lastAttemptAtMs: 400,
    },
    '12/ref-12.1': {
      visitCount: 1,
      latestConfidence: 1,
      latestConfidenceAtMs: 500,
    },
  });

  const forward = buildGuidedSessionPlan({
    preset: 'weak_review',
    items,
    graph,
    masteryById: mastery,
    activeChapter: 2,
    maxItems: 5,
    nowMs: 7_000,
  });
  const reversed = buildGuidedSessionPlan({
    preset: 'weak_review',
    items: [...items].reverse(),
    graph,
    masteryById: mastery,
    activeChapter: 2,
    maxItems: 5,
    nowMs: 7_000,
  });

  assert.ok(forward && reversed);
  assert.equal(forward.title, 'Targeted Review Session');
  assert.deepEqual(
    forward.items.map((e) => [e.contentId, e.roleLabel]),
    [
      ['2/l1.1', 'Review'],
      ['2/we-2.1', 'Review'],
      ['1/thm-1.1', 'Review'],
      ['2/l2.1', 'Consolidate'],
    ]
  );
  assert.deepEqual(
    reversed.items.map((e) => e.contentId),
    forward.items.map((e) => e.contentId)
  );

  // Unseen / mastered only -> null
  assert.equal(
    buildGuidedSessionPlan({
      preset: 'weak_review',
      items: [ch1Unseen, ch12Ref],
      graph: buildProofGraph([ch1Unseen, ch12Ref], []),
      masteryById: buildMasteryMap([ch1Unseen, ch12Ref], {}),
      nowMs: 100,
    }),
    null
  );
});

test('guided session state transitions, jumps, immutability, and summarizeGuidedSession metrics work cleanly', () => {
  const a = makeItem(1, 'def-1.1', 'Def');
  const b = makeItem(1, 'thm-1.2', 'Thm', [{ kind: 'requires', target: '1/def-1.1' }]);
  const c = makeItem(1, 'l1.1', 'L1', [{ kind: 'requires', target: '1/thm-1.2' }]);
  const items = [a, b, c];
  const graph = buildProofGraph(items, []);
  const mastery = buildMasteryMap(items, {});

  const initial = buildGuidedSessionPlan({
    preset: 'prereq_repair',
    items,
    graph,
    masteryById: mastery,
    targetItem: c,
    maxItems: 4,
    nowMs: 1_000,
  });
  assert.ok(initial);
  assert.equal(initial.items.length, 3);
  assert.equal(getActiveGuidedSessionItem(initial)?.contentId, '1/def-1.1');

  // Record in-place outcome without advancing
  const withInPlace = recordGuidedSessionOutcome(
    initial,
    getContentId(a),
    { studied: true, confidence: 2 },
    1_500
  );
  assert.equal(withInPlace.activeIndex, 0);
  assert.equal(initial.items[0]?.result, null); // immutable
  assert.deepEqual(withInPlace.items[0]?.result, {
    studied: true,
    confidence: 2,
    recordedAtMs: 1_500,
  });

  // Unknown contentId is safe no-op
  assert.equal(
    recordGuidedSessionOutcome(withInPlace, '9/missing' as ContentId, { studied: true }, 1_600),
    withInPlace
  );

  // Advance item 0 with outcome, preserving studied: true
  const step1 = advanceGuidedSession(
    withInPlace,
    { outcome: 'solved_independent', confidence: 3 },
    2_000
  );
  assert.equal(step1.items[0]?.status, 'completed');
  assert.deepEqual(step1.items[0]?.result, {
    outcome: 'solved_independent',
    confidence: 3,
    studied: true,
    recordedAtMs: 2_000,
  });
  assert.equal(step1.activeIndex, 1);
  assert.equal(step1.items[1]?.status, 'active');
  assert.equal(getActiveGuidedSessionItem(step1)?.contentId, '1/thm-1.2');

  // Record a new confidence rating on an already completed item without losing completed status
  const updatedCompleted = recordGuidedSessionOutcome(
    step1,
    getContentId(a),
    { studied: false, confidence: 1 },
    2_200
  );
  assert.equal(updatedCompleted.items[0]?.status, 'completed');
  assert.equal(updatedCompleted.items[0]?.result?.studied, true);
  assert.equal(updatedCompleted.items[0]?.result?.confidence, 1);

  // Skip item 1 (index 1 -> moves to index 2)
  const skipped1 = skipGuidedSessionItem(updatedCompleted, 2_500);
  assert.equal(skipped1.items[1]?.status, 'skipped');
  assert.equal(skipped1.activeIndex, 2);
  assert.equal(skipped1.items[2]?.status, 'active');

  // Out-of-bounds jumps are safe no-ops
  assert.equal(jumpToGuidedSessionIndex(skipped1, -1), skipped1);
  assert.equal(jumpToGuidedSessionIndex(skipped1, 99), skipped1);
  assert.equal(jumpToGuidedSessionIndex(skipped1, 1.5), skipped1);

  // Jump back to completed item 0, preserving its result, then jump back to item 2
  const jumpedBack = jumpToGuidedSessionIndex(skipped1, 0);
  assert.equal(jumpedBack.activeIndex, 0);
  assert.equal(jumpedBack.items[0]?.status, 'active');
  assert.equal(jumpedBack.items[0]?.result?.outcome, 'solved_independent');
  assert.equal(jumpedBack.items[2]?.status, 'pending');

  const jumpedTo2 = jumpToGuidedSessionIndex(jumpedBack, 2);
  assert.equal(jumpedTo2.activeIndex, 2);
  assert.equal(jumpedTo2.items[0]?.status, 'completed'); // restored via existing result
  assert.equal(jumpedTo2.items[2]?.status, 'active');

  // Complete final item 2 with revealed_solution -> ends session
  const finished = advanceGuidedSession(
    jumpedTo2,
    { outcome: 'revealed_solution', confidence: 2 },
    3_000
  );
  assert.equal(finished.endedAtMs, 3_000);
  assert.equal(finished.activeIndex, 3);
  assert.equal(getActiveGuidedSessionItem(finished), null);

  // Advancing or skipping an already ended session is a safe no-op
  assert.equal(advanceGuidedSession(finished, { outcome: 'solved_independent' }, 4_000), finished);
  assert.equal(skipGuidedSessionItem(finished, 4_000), finished);

  // Summary metrics check
  const metrics = summarizeGuidedSession(finished);
  assert.deepEqual(metrics, {
    totalCount: 3,
    completedCount: 2,
    skippedCount: 1,
    remainingCount: 0,
    solvedIndependentCount: 1,
    reviewCount: 2, // item 0 (confidence 1) and item 2 (revealed_solution)
    progressFraction: 1,
    isComplete: true,
  });

  // Reactivating an ended session by jumping to skipped index 1 clears endedAtMs
  const reopened = jumpToGuidedSessionIndex(finished, 1);
  assert.equal(reopened.endedAtMs, null);
  assert.equal(reopened.activeIndex, 1);
  assert.equal(getActiveGuidedSessionItem(reopened)?.contentId, '1/thm-1.2');
  const midMetrics = summarizeGuidedSession(reopened);
  assert.deepEqual(midMetrics, {
    totalCount: 3,
    completedCount: 2,
    skippedCount: 0,
    remainingCount: 1,
    solvedIndependentCount: 1,
    reviewCount: 2,
    progressFraction: 2 / 3,
    isComplete: false,
  });

  // Completing the reopened item finishes the session cleanly again
  const refinalized = advanceGuidedSession(reopened, undefined, 3_500);
  assert.equal(refinalized.endedAtMs, 3_500);
  assert.equal(refinalized.items[1]?.status, 'completed');
  assert.equal(refinalized.items[1]?.result, null);

  // Out-of-order jump forward then advance wraps to remaining pending item
  const jumpedEnd = jumpToGuidedSessionIndex(initial, 2);
  assert.equal(jumpedEnd.items[0]?.status, 'pending');
  assert.equal(jumpedEnd.items[2]?.status, 'active');
  const wrapped = advanceGuidedSession(jumpedEnd, { outcome: 'solved_with_hints' }, 1_200);
  assert.equal(wrapped.endedAtMs, null);
  assert.equal(wrapped.activeIndex, 0);
  assert.equal(wrapped.items[0]?.status, 'active');
  assert.equal(wrapped.items[2]?.status, 'completed');

  // Skipping after recording an outcome preserves the recorded result without double-counting review
  const preRecordedSkip = skipGuidedSessionItem(
    recordGuidedSessionOutcome(wrapped, getContentId(a), { outcome: 'skipped', confidence: 1 }, 1_300),
    1_400
  );
  assert.equal(preRecordedSkip.items[0]?.status, 'skipped');
  assert.equal(preRecordedSkip.items[0]?.result?.outcome, 'skipped');
  const wrapMetrics = summarizeGuidedSession(preRecordedSkip);
  assert.equal(wrapMetrics.completedCount, 1);
  assert.equal(wrapMetrics.skippedCount, 1);
  assert.equal(wrapMetrics.remainingCount, 1);
  assert.equal(wrapMetrics.reviewCount, 2); // item 0 (skipped/shaky) + item 2 (solved_with_hints)

  // Empty items edge case for summarizeGuidedSession
  const emptyMetrics = summarizeGuidedSession({
    ...finished,
    items: [],
  });
  assert.equal(emptyMetrics.totalCount, 0);
  assert.equal(emptyMetrics.progressFraction, 0);
  assert.equal(emptyMetrics.isComplete, true);
});

test('buildGuidedSessionPlan clamps maxItems, defaults chapter_drill to Ch. 1, and falls back in prereq_repair', () => {
  const ch1L1 = makeItem(1, 'l1.1', 'L1');
  const ch1L2 = makeItem(1, 'l2.1', 'L2');
  const ch1L3 = makeItem(1, 'l3.1', 'L3');
  const ch2Thm = makeItem(2, 'thm-2.1', 'Thm', [{ kind: 'requires', target: '1/l1.1' }]);
  const manyItems = Array.from({ length: 10 }, (_, idx) =>
    makeItem(1, `l1.${idx + 2}`, 'L1')
  );
  const items = [ch1L3, ch1L2, ch1L1, ch2Thm, ...manyItems];
  const graph = buildProofGraph(items, []);
  const mastery = buildMasteryMap(items, {});

  // Default chapter_drill picks chapter 1 when activeChapter omitted and clamps maxItems to 8
  const maxClamped = buildGuidedSessionPlan({
    preset: 'chapter_drill',
    items,
    graph,
    masteryById: mastery,
    maxItems: 25,
    nowMs: 4_200.9,
  });
  assert.ok(maxClamped);
  assert.equal(maxClamped.title, 'Ch. 1 Practice Drill');
  assert.equal(maxClamped.startedAtMs, 4_200);
  assert.equal(maxClamped.items.length, 8);
  assert.equal(maxClamped.items[0]?.contentId, '1/l1.1');

  // maxItems: 0 clamps to 1
  const minClamped = buildGuidedSessionPlan({
    preset: 'chapter_drill',
    items,
    graph,
    masteryById: mastery,
    maxItems: 0,
    nowMs: 100,
  });
  assert.equal(minClamped?.items.length, 1);

  // prereq_repair falls back from activeChapter (Ch. 3 has none) to corpus (Ch. 2 thm-2.1)
  const repairFallback = buildGuidedSessionPlan({
    preset: 'prereq_repair',
    items,
    graph,
    masteryById: mastery,
    activeChapter: 3,
    nowMs: 200,
  });
  assert.ok(repairFallback);
  assert.deepEqual(
    repairFallback.items.map((e) => [e.contentId, e.roleLabel]),
    [
      ['1/l1.1', 'Foundation'],
      ['2/thm-2.1', 'Goal'],
    ]
  );

  // prereq_repair returns null when nothing in corpus has weak prerequisites
  assert.equal(
    buildGuidedSessionPlan({
      preset: 'prereq_repair',
      items: [ch1L1, ch1L2],
      graph: buildProofGraph([ch1L1, ch1L2], []),
      masteryById: buildMasteryMap([ch1L1, ch1L2], {}),
      nowMs: 300,
    }),
    null
  );
});
