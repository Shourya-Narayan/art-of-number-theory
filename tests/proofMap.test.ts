import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AtlasDrawer } from '../src/components/AtlasDrawer.tsx';
import { ProofDependencyGraph } from '../src/components/ProofDependencyGraph.tsx';
import { StoryDock } from '../src/components/StoryDock.tsx';
import { StudyInsightsTab } from '../src/components/StudyInsightsTab.tsx';
import { ALL_PROOF_ITEMS, findProofItemByContentId } from '../src/data/catalogIndex.ts';
import { getContentId, type ContentId } from '../src/data/contentIdentity.ts';
import { loadProof } from '../src/data/loadProof.ts';
import type { ItemLearningSummary, LearningEvent } from '../src/engine/learningHistory.ts';
import {
  advanceGuidedSession,
  buildGuidedSessionPlan,
  deriveUnifiedSessionView,
  summarizeGuidedSession,
} from '../src/engine/learningSession.ts';
import { buildMasteryIndex, type ManualProgressInput } from '../src/engine/mastery.ts';
import { getCatalogProofGraph, getProofNeighborhood } from '../src/engine/proofGraph.ts';
import type { FloatingIslandController } from '../src/hooks/useFloatingIsland.ts';
import { useActiveProofSession } from '../src/hooks/useActiveProofSession.ts';
import { toSafeItemKey } from '../src/lib/studyValidation.ts';

function lookup(id: ContentId) {
  const item = findProofItemByContentId(id);
  assert.ok(item, id);
  return item;
}

const noOp = () => {};

function renderMap(id: ContentId, compact: boolean) {
  return renderToStaticMarkup(createElement(ProofDependencyGraph, {
    item: lookup(id), onNavigate: noOp, compact,
  }));
}

test('compact and full maps show every discovery-only proof without invented prerequisites', () => {
  let optionalOnly = 0;
  for (const item of ALL_PROOF_ITEMS) {
    const id = getContentId(item);
    const { dependsOn, usedBy, discovery } = getProofNeighborhood(item);
    if (dependsOn.length || usedBy.length) continue;
    const connections = [...discovery.outgoing, ...discovery.incoming, ...discovery.symmetric];
    if (connections.length) optionalOnly++;
    for (const compact of [true, false]) {
      const html = renderMap(id, compact);
      if (!connections.length) {
        assert.equal(html, '', id);
        continue;
      }
      assert.match(html, /data-testid="dependency-mini-graph"/, id);
      assert.doesNotMatch(html, /Filter downstream uses|Prerequisite Chapter|Used by Chapter/, id);
      assert.ok((html.match(/<button\b/g) ?? []).length >= connections.length, id);
      for (const link of connections) assert.ok(html.includes(link.node.item.badge), id);
    }
  }
  assert.equal(optionalOnly, 40);
});

test('the Euclidean Algorithm map distinguishes its warm-up from its two prerequisites and two exams', () => {
  for (const compact of [true, false]) {
    const html = renderMap('1/thm-1.10', compact);
    assert.equal((html.match(/aria-label="Prerequisite Chapter/g) ?? []).length, 2);
    assert.match(html, /Bridge 1\.0/);
    assert.doesNotMatch(html, /Prerequisite Chapter 1 Bridge 1\.0/);
    assert.match(html, /ISI 2019 UGA Q12/);
    assert.match(html, /ISI 2019 UGA Q23/);
    assert.match(html, /Thm 1\.12/);
  }
});

async function importWithKatexStub<T>(importer: () => Promise<T>): Promise<T> {
  const hooks = registerHooks({
    load(url, context, nextLoad) {
      if (url.endsWith('/katex.min.css')) return { format: 'module', source: '', shortCircuit: true };
      return nextLoad(url, context);
    },
  });
  return importer().finally(() => hooks.deregister());
}

let whiteboardPromise: ReturnType<typeof importWhiteboard> | null = null;

async function importWhiteboard() {
  return importWithKatexStub(() => import('../src/components/AlgebraicWhiteboard.tsx'));
}

function loadAlgebraicWhiteboard() {
  if (!whiteboardPromise) {
    whiteboardPromise = importWhiteboard();
  }
  return whiteboardPromise;
}

let commandCenterPromise: Promise<typeof import('../src/components/Chapter12CommandCenter.tsx')> | null = null;

function loadChapter12CommandCenter() {
  if (!commandCenterPromise) {
    commandCenterPromise = importWithKatexStub(
      () => import('../src/components/Chapter12CommandCenter.tsx')
    );
  }
  return commandCenterPromise;
}

test('Practice Mode gates the map, takeaway and next actions even on single-step alternative solutions', async () => {
  const { AlgebraicWhiteboard } = await loadAlgebraicWhiteboard();

  const cases = [
    { id: '1/bridge-1.0', solution: 0 },
    { id: '1/thm-1.10', solution: 0 },
    { id: '6/l1.2', solution: 0 },
    { id: '11/thm-11.17', solution: 0 },
  ] as const;
  const singleStep = [];
  for (const record of ALL_PROOF_ITEMS.filter(item => item.chapter === 1)) {
    const { item } = await loadProof(record);
    for (const [index, alternative] of (item.altSolutions ?? []).entries()) {
      if (alternative.steps.length === 1) singleStep.push({ id: getContentId(item), solution: index + 1 });
    }
  }
  assert.equal(singleStep.length, 8);
  for (const { id, solution } of [...cases, ...singleStep]) {
    const { item } = await loadProof(lookup(id), { view: 'algebraic', solution });
    const steps = solution ? item.altSolutions![solution - 1].steps : item.steps;
    const render = (revealed: boolean) => renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
      item, steps, altSolIdx: solution, practiceMode: true, solutionRevealed: revealed,
      revealAllSteps: false, activeStepIdx: revealed ? steps.length - 1 : 0,
      keyIdeaVisible: false, hoverTag: null, splitMode: item.mode === 'live',
      onSelectStep: noOp, onSelectAltSol: noOp, onTogglePracticeMode: noOp,
      onShowKeyIdea: noOp, onStartStepping: noOp, onRevealAll: noOp, onNavigateRef: noOp,
    }));
    assert.doesNotMatch(render(false), /jumpToDepsBtn|dependency-mini-graph|continueLearningStrip|Key Takeaway|quickCheckCard|attemptCheckinStrip/, id);
    const revealed = render(true);
    assert.match(revealed, /jumpToDepsBtn/, id);
    assert.match(revealed, /dependency-mini-graph/, id);
    assert.match(revealed, /Key Takeaway/, id);
  }
});

test('AlgebraicWhiteboard renders pre-reveal solve button, post-reveal check-in controls, and non-spoiler prior quick-check chip', async () => {
  const { AlgebraicWhiteboard } = await loadAlgebraicWhiteboard();

  let singleStepCase: { id: ContentId; solution: number } | null = null;
  for (const record of ALL_PROOF_ITEMS.filter(item => item.chapter === 1)) {
    const { item } = await loadProof(record);
    const index = (item.altSolutions ?? []).findIndex(alt => alt.steps.length === 1);
    if (index >= 0) {
      singleStepCase = { id: getContentId(item), solution: index + 1 };
      break;
    }
  }
  assert.ok(singleStepCase, 'expected at least one single-step Chapter 1 alt solution');

  const checkCases = [
    { id: '1/bridge-1.0' as ContentId, solution: 0 },
    { id: '6/l1.2' as ContentId, solution: 0 },
    singleStepCase,
  ];

  for (const { id, solution } of checkCases) {
    const { item } = await loadProof(lookup(id), { view: 'algebraic', solution });
    const steps = solution ? item.altSolutions![solution - 1].steps : item.steps;

    const unrevealed = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
      item, steps, altSolIdx: solution, practiceMode: true, solutionRevealed: false,
      revealAllSteps: false, activeStepIdx: 0,
      keyIdeaVisible: false, hoverTag: null, splitMode: item.mode === 'live',
      onSelectStep: noOp, onSelectAltSol: noOp, onTogglePracticeMode: noOp,
      onShowKeyIdea: noOp, onStartStepping: noOp, onRevealAll: noOp, onNavigateRef: noOp,
    }));
    assert.match(unrevealed, /id="solvedIndependentBtn"/, id);
    assert.match(unrevealed, /I solved it/, id);
    assert.doesNotMatch(unrevealed, /attemptCheckinStrip|quickCheckCard|Key Takeaway/, id);

    const revealed = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
      item, steps, altSolIdx: solution, practiceMode: true, solutionRevealed: true,
      revealAllSteps: false, activeStepIdx: steps.length - 1,
      keyIdeaVisible: false, hoverTag: null, splitMode: item.mode === 'live',
      onSelectStep: noOp, onSelectAltSol: noOp, onTogglePracticeMode: noOp,
      onShowKeyIdea: noOp, onStartStepping: noOp, onRevealAll: noOp, onNavigateRef: noOp,
    }));
    assert.match(revealed, /id="attemptCheckinStrip"/, id);
    assert.match(revealed, /Solved with hints/, id);
    assert.match(revealed, /Needed solution/, id);
    assert.match(revealed, /Shaky/, id);
    assert.match(revealed, /Working/, id);
    assert.match(revealed, /Solid/, id);
  }

  const { item: bridgeItem } = await loadProof(lookup('1/bridge-1.0'), { view: 'algebraic' });
  assert.ok(bridgeItem.quickCheck, '1/bridge-1.0 should include quickCheck');

  const priorCorrectSummary: ItemLearningSummary = {
    contentId: '1/bridge-1.0',
    visitCount: 1,
    totalStudySec: 45,
    quickCheckFirstAttempts: 1,
    quickCheckFirstCorrect: 1,
    lastQuickCheckCorrect: true,
    lastQuickCheckAtMs: 1_750_000_000_000,
    practiceAttempts: 0,
    independentSolves: 0,
    hintedSolves: 0,
    revealedAttempts: 0,
    skippedAttempts: 0,
    lastAttemptOutcome: null,
    lastIndependentSolveAtMs: null,
    latestConfidence: null,
    latestConfidenceAtMs: null,
    firstSeenAtMs: 1_750_000_000_000,
    lastActivityAtMs: 1_750_000_000_000,
    distinctStudyDays: 1,
  };

  const withPriorCorrect = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
    item: bridgeItem, steps: bridgeItem.steps, altSolIdx: 0,
    practiceMode: true, solutionRevealed: true, revealAllSteps: false,
    activeStepIdx: bridgeItem.steps.length - 1,
    keyIdeaVisible: false, hoverTag: null, splitMode: false,
    itemLearningSummary: priorCorrectSummary,
    onSelectStep: noOp, onSelectAltSol: noOp, onTogglePracticeMode: noOp,
    onShowKeyIdea: noOp, onStartStepping: noOp, onRevealAll: noOp, onNavigateRef: noOp,
  }));
  const qcSliceStart = withPriorCorrect.indexOf('id="quickCheckCard"');
  const qcSliceEnd = withPriorCorrect.indexOf('id="attemptCheckinStrip"');
  assert.ok(qcSliceStart >= 0 && qcSliceEnd > qcSliceStart);
  const qcSection = withPriorCorrect.slice(qcSliceStart, qcSliceEnd);
  assert.match(qcSection, /Correct on first try/);
  assert.doesNotMatch(qcSection, /aria-pressed="true"/);

  const priorWrongSummary: ItemLearningSummary = {
    ...priorCorrectSummary,
    quickCheckFirstAttempts: 2,
    lastQuickCheckCorrect: false,
    latestConfidence: 2,
    latestConfidenceAtMs: 1_750_000_010_000,
  };

  const withPriorWrong = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
    item: bridgeItem, steps: bridgeItem.steps, altSolIdx: 0,
    practiceMode: false, solutionRevealed: false, revealAllSteps: false,
    activeStepIdx: 0, keyIdeaVisible: false, hoverTag: null, splitMode: false,
    itemLearningSummary: priorWrongSummary,
    onSelectStep: noOp, onSelectAltSol: noOp, onTogglePracticeMode: noOp,
    onShowKeyIdea: noOp, onStartStepping: noOp, onRevealAll: noOp, onNavigateRef: noOp,
  }));
  const qcSliceStart2 = withPriorWrong.indexOf('id="quickCheckCard"');
  const qcSliceEnd2 = withPriorWrong.indexOf('id="attemptCheckinStrip"');
  assert.ok(qcSliceStart2 >= 0 && qcSliceEnd2 > qcSliceStart2);
  const qcSection2 = withPriorWrong.slice(qcSliceStart2, qcSliceEnd2);
  assert.match(qcSection2, /Missed on first try/);
  assert.doesNotMatch(qcSection2, /aria-pressed="true"/);

  const HookProbe = () => {
    const session = useActiveProofSession({
      activeItem: bridgeItem,
      viewMode: 'algebraic',
      altSolIdx: 0,
      totalSteps: bridgeItem.steps.length,
      practiceMode: false,
      stepIdx: 0,
      revealAllSteps: false,
      keyIdeaVisible: false,
      solutionRevealed: false,
    });
    return createElement('span', { 'data-finalized': String(session.hasAttemptFinalized) });
  };
  assert.equal(renderToStaticMarkup(createElement(HookProbe)), '<span data-finalized="false"></span>');
});

test('AlgebraicWhiteboard hides attempt buttons once finalized, wraps Practice stepper footer, and applies focus-visible rings', async () => {
  const { AlgebraicWhiteboard } = await loadAlgebraicWhiteboard();

  let multiStepWithAlt: { id: ContentId } | null = null;
  for (const record of ALL_PROOF_ITEMS.filter((entry) => entry.chapter === 1)) {
    const { item } = await loadProof(record);
    if (item.kind !== 'Ref' && item.steps.length >= 2 && (item.altSolutions?.length ?? 0) > 0) {
      multiStepWithAlt = { id: getContentId(item) };
      break;
    }
  }
  assert.ok(multiStepWithAlt, 'expected at least one multi-step Chapter 1 item with altSolutions');

  const { item } = await loadProof(lookup(multiStepWithAlt.id), { view: 'algebraic', solution: 0 });
  const altSteps = item.altSolutions![0].steps;

  const preReveal = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
    item,
    steps: item.steps,
    altSolIdx: 0,
    practiceMode: true,
    solutionRevealed: false,
    revealAllSteps: false,
    activeStepIdx: 0,
    keyIdeaVisible: false,
    hoverTag: null,
    splitMode: false,
    onSelectStep: noOp,
    onSelectAltSol: noOp,
    onTogglePracticeMode: noOp,
    onShowKeyIdea: noOp,
    onStartStepping: noOp,
    onRevealAll: noOp,
    onNavigateRef: noOp,
  }));
  assert.match(preReveal, /id="practiceToggleBtn"[^>]*focus-visible:outline-2/);
  assert.match(preReveal, /id="solvedIndependentBtn"[^>]*focus-visible:outline-2/);
  assert.match(preReveal, /id="revealKeyIdeaBtn"[^>]*focus-visible:outline-2/);
  assert.match(preReveal, /id="stepForwardPracticeBtn"[^>]*focus-visible:outline-2/);
  assert.match(preReveal, /id="revealAllBtn"[^>]*focus-visible:outline-2/);

  // Spoiler-free Practice Mode Hint: when item.hint is set, clicking Hint shows ONLY item.hint
  // and keeps item.keyIdea and item.whyItWorks hidden until solutionRevealed becomes true.
  const hintedItem = {
    ...item,
    hint: 'Compare the fixed lower coefficients using Vieta sums before solving for individual roots.',
    keyIdea: 'Unique post-reveal blueprint marker XYZ_KEY_IDEA.',
    whyItWorks: 'Unique post-reveal intuition marker XYZ_WHY_WORKS.',
  };
  const hintHiddenHtml = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
    item: hintedItem,
    steps: hintedItem.steps,
    altSolIdx: 0,
    practiceMode: true,
    solutionRevealed: false,
    revealAllSteps: false,
    activeStepIdx: 0,
    keyIdeaVisible: false,
    hoverTag: null,
    splitMode: false,
    onSelectStep: noOp,
    onSelectAltSol: noOp,
    onTogglePracticeMode: noOp,
    onShowKeyIdea: noOp,
    onStartStepping: noOp,
    onRevealAll: noOp,
    onNavigateRef: noOp,
  }));
  assert.match(hintHiddenHtml, /id="revealKeyIdeaBtn"[^>]*>.*?<span>Hint<\/span>/s);
  assert.doesNotMatch(hintHiddenHtml, /Compare the fixed lower coefficients/);
  assert.doesNotMatch(hintHiddenHtml, /XYZ_KEY_IDEA|XYZ_WHY_WORKS/);

  const hintShownHtml = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
    item: hintedItem,
    steps: hintedItem.steps,
    altSolIdx: 0,
    practiceMode: true,
    solutionRevealed: false,
    revealAllSteps: false,
    activeStepIdx: 0,
    keyIdeaVisible: true,
    hoverTag: null,
    splitMode: false,
    onSelectStep: noOp,
    onSelectAltSol: noOp,
    onTogglePracticeMode: noOp,
    onShowKeyIdea: noOp,
    onStartStepping: noOp,
    onRevealAll: noOp,
    onNavigateRef: noOp,
  }));
  assert.match(hintShownHtml, /data-testid="practice-hint-callout"/);
  assert.match(hintShownHtml, /Compare the fixed lower coefficients/);
  assert.doesNotMatch(hintShownHtml, /XYZ_KEY_IDEA|XYZ_WHY_WORKS/);

  const hintRevealedHtml = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
    item: hintedItem,
    steps: hintedItem.steps,
    altSolIdx: 0,
    practiceMode: true,
    solutionRevealed: true,
    revealAllSteps: false,
    activeStepIdx: 0,
    keyIdeaVisible: true,
    hoverTag: null,
    splitMode: false,
    onSelectStep: noOp,
    onSelectAltSol: noOp,
    onTogglePracticeMode: noOp,
    onShowKeyIdea: noOp,
    onStartStepping: noOp,
    onRevealAll: noOp,
    onNavigateRef: noOp,
  }));
  assert.match(hintRevealedHtml, /data-testid="core-idea-callout"/);
  assert.match(hintRevealedHtml, /XYZ_KEY_IDEA/);
  assert.match(hintRevealedHtml, /XYZ_WHY_WORKS/);

  const stepping = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
    item,
    steps: item.steps,
    altSolIdx: 0,
    practiceMode: true,
    solutionRevealed: true,
    revealAllSteps: false,
    activeStepIdx: 0,
    keyIdeaVisible: true,
    hoverTag: null,
    splitMode: false,
    onSelectStep: noOp,
    onSelectAltSol: noOp,
    onTogglePracticeMode: noOp,
    onShowKeyIdea: noOp,
    onStartStepping: noOp,
    onRevealAll: noOp,
    onNavigateRef: noOp,
  }));
  assert.match(stepping, /role="tab"[^>]*focus-visible:outline-2/);
  assert.match(
    stepping,
    /<div class="flex items-center justify-between flex-wrap gap-2 pt-1"><button[^>]*focus-visible:outline-2[^>]*>.*?Next Step \(2\/\d+\).*?<\/button><button[^>]*focus-visible:outline-2[^>]*>.*?Reveal Remaining Steps.*?<\/button><\/div>/s
  );

  for (const [altIdx, activeSteps] of [
    [0, item.steps],
    [1, altSteps],
  ] as const) {
    const finalizedWithOutcome = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
      item,
      steps: activeSteps,
      altSolIdx: altIdx,
      practiceMode: true,
      solutionRevealed: true,
      revealAllSteps: true,
      activeStepIdx: activeSteps.length - 1,
      keyIdeaVisible: false,
      hoverTag: null,
      splitMode: false,
      hasAttemptFinalized: true,
      loggedAttemptOutcome: 'solved_independent',
      onSelectStep: noOp,
      onSelectAltSol: noOp,
      onTogglePracticeMode: noOp,
      onShowKeyIdea: noOp,
      onStartStepping: noOp,
      onRevealAll: noOp,
      onNavigateRef: noOp,
    }));
    assert.doesNotMatch(finalizedWithOutcome, /attemptSolvedHintsBtn|attemptNeededSolutionBtn/);
    assert.match(finalizedWithOutcome, /id="attemptLoggedChip"/);
    assert.match(finalizedWithOutcome, /Logged: Solved on your own/);
  }

  const finalizedWithoutOutcome = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
    item,
    steps: item.steps,
    altSolIdx: 0,
    practiceMode: true,
    solutionRevealed: true,
    revealAllSteps: true,
    activeStepIdx: item.steps.length - 1,
    keyIdeaVisible: false,
    hoverTag: null,
    splitMode: false,
    hasAttemptFinalized: true,
    loggedAttemptOutcome: null,
    onSelectStep: noOp,
    onSelectAltSol: noOp,
    onTogglePracticeMode: noOp,
    onShowKeyIdea: noOp,
    onStartStepping: noOp,
    onRevealAll: noOp,
    onNavigateRef: noOp,
  }));
  assert.doesNotMatch(finalizedWithoutOutcome, /attemptSolvedHintsBtn|attemptNeededSolutionBtn|attemptLoggedChip/);
  assert.match(finalizedWithoutOutcome, /Attempt recorded for this item/);

  const { item: bridgeItem } = await loadProof(lookup('1/bridge-1.0'), { view: 'algebraic' });
  const bridgeRevealed = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
    item: bridgeItem,
    steps: bridgeItem.steps,
    altSolIdx: 0,
    practiceMode: true,
    solutionRevealed: true,
    revealAllSteps: true,
    activeStepIdx: bridgeItem.steps.length - 1,
    keyIdeaVisible: false,
    hoverTag: null,
    splitMode: false,
    hasAttemptFinalized: true,
    loggedAttemptOutcome: 'solved_independent',
    onSelectStep: noOp,
    onSelectAltSol: noOp,
    onTogglePracticeMode: noOp,
    onShowKeyIdea: noOp,
    onStartStepping: noOp,
    onRevealAll: noOp,
    onNavigateRef: noOp,
  }));
  assert.match(bridgeRevealed, /id="nextInPathBtn"[^>]*focus-visible:outline-2/);
  assert.match(bridgeRevealed, /id="tryPracticeBtn"[^>]*focus-visible:outline-2/);
});

test('ProofDependencyGraph shows prerequisite readiness and mastery badges only when mastery inputs are supplied', () => {
  const thm = lookup('1/thm-1.10');
  const hood = getProofNeighborhood(thm);
  assert.ok(hood.dependsOn.length >= 2);
  const firstPrereq = hood.dependsOn[0].key;
  const secondPrereq = hood.dependsOn[1].key;

  const learningSummaries: Record<ContentId, ItemLearningSummary> = {
    [firstPrereq]: {
      contentId: firstPrereq,
      visitCount: 2,
      totalStudySec: 120,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 1,
      lastQuickCheckCorrect: true,
      lastQuickCheckAtMs: 1_750_000_000_000,
      practiceAttempts: 0,
      independentSolves: 0,
      hintedSolves: 0,
      revealedAttempts: 0,
      skippedAttempts: 0,
      lastAttemptOutcome: null,
      lastIndependentSolveAtMs: null,
      latestConfidence: 3,
      latestConfidenceAtMs: 1_750_000_005_000,
      firstSeenAtMs: 1_749_900_000_000,
      lastActivityAtMs: 1_750_000_005_000,
      distinctStudyDays: 2,
    },
  };
  const progressMap: Record<string, ManualProgressInput> = {
    [toSafeItemKey(hood.dependsOn[1].item.chapter, hood.dependsOn[1].item.id)]: {
      status: 'bookmarked',
      bookmarked: true,
      updatedAtMs: 1_750_000_010_000,
    },
  };

  const baselineHtml = renderToStaticMarkup(createElement(ProofDependencyGraph, {
    item: thm,
    onNavigate: noOp,
  }));
  assert.doesNotMatch(baselineHtml, /map-readiness-badge|map-weakest-prereq-btn/);

  const masteryHtml = renderToStaticMarkup(createElement(ProofDependencyGraph, {
    item: thm,
    onNavigate: noOp,
    learningSummaries,
    progressMap,
  }));
  assert.match(masteryHtml, /data-testid="map-readiness-badge"/);
  assert.match(masteryHtml, /1\/2 prerequisites ready/);
  assert.match(masteryHtml, /data-testid="map-weakest-prereq-btn"/);
  assert.match(masteryHtml, /Start with foundation:<\/span>.*?Ch\.1 · Def 1\.1/);
  assert.match(masteryHtml, /Mastered/);
  assert.match(masteryHtml, /Review/);
  assert.match(masteryHtml, /Unseen/);
  assert.equal((masteryHtml.match(/aria-label="Prerequisite Chapter/g) ?? []).length, 2);
  assert.doesNotMatch(masteryHtml, /Prerequisite Chapter 1 Bridge 1\.0/);
  assert.ok(secondPrereq.length > 0);
});

test('AlgebraicWhiteboard keeps unrevealed Practice Mode spoiler-free under mastery data and exposes readiness & prereq jumps after reveal', async () => {
  const { AlgebraicWhiteboard } = await loadAlgebraicWhiteboard();

  const thmSummary = lookup('1/thm-1.10');
  const practiceSummary = ALL_PROOF_ITEMS.find((entry) => {
    if (entry.kind !== 'L1' && entry.kind !== 'L2') return false;
    return getProofNeighborhood(entry).dependsOn.length > 0;
  });
  assert.ok(practiceSummary, 'expected at least one practice problem with prerequisites');

  const { item: thm } = await loadProof(thmSummary, { view: 'algebraic' });
  const { item: prob } = await loadProof(practiceSummary, { view: 'algebraic' });
  const probDeps = getProofNeighborhood(prob).dependsOn;
  const dep = probDeps[0];

  const learningSummaries: Record<ContentId, ItemLearningSummary> = {
    [getContentId(prob)]: {
      contentId: getContentId(prob),
      visitCount: 1,
      totalStudySec: 45,
      quickCheckFirstAttempts: 0,
      quickCheckFirstCorrect: 0,
      lastQuickCheckCorrect: null,
      lastQuickCheckAtMs: null,
      practiceAttempts: 1,
      independentSolves: 1,
      hintedSolves: 0,
      revealedAttempts: 0,
      skippedAttempts: 0,
      lastAttemptOutcome: 'solved_independent',
      lastIndependentSolveAtMs: 1_750_000_000_000,
      latestConfidence: null,
      latestConfidenceAtMs: null,
      firstSeenAtMs: 1_750_000_000_000,
      lastActivityAtMs: 1_750_000_000_000,
      distinctStudyDays: 1,
    },
  };
  const progressMap: Record<string, ManualProgressInput> = {
    [toSafeItemKey(dep.item.chapter, dep.item.id)]: {
      status: 'bookmarked',
      updatedAtMs: 1_750_000_010_000,
    },
  };

  // Unrevealed Practice Mode: non-spoiler mastery pill is allowed on header, but prerequisite hints and strips stay gated
  const hiddenProb = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
    item: prob,
    steps: prob.steps,
    altSolIdx: 0,
    practiceMode: true,
    solutionRevealed: false,
    revealAllSteps: false,
    activeStepIdx: 0,
    keyIdeaVisible: false,
    hoverTag: null,
    splitMode: false,
    learningSummaries,
    progressMap,
    onSelectStep: noOp,
    onSelectAltSol: noOp,
    onTogglePracticeMode: noOp,
    onShowKeyIdea: noOp,
    onStartStepping: noOp,
    onRevealAll: noOp,
    onNavigateRef: noOp,
  }));
  assert.match(hiddenProb, /data-testid="whiteboard-mastery-pill"/);
  assert.match(hiddenProb, /Practiced/);
  assert.doesNotMatch(hiddenProb, /prereqAlertBanner|learnFirstStrip|reviewPrereqBtn|continueLearningStrip|dependency-mini-graph/);

  // Revealed Practice Mode: weak prerequisite banner and review jump now appear safely
  const revealedProb = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
    item: prob,
    steps: prob.steps,
    altSolIdx: 0,
    practiceMode: true,
    solutionRevealed: true,
    revealAllSteps: true,
    activeStepIdx: prob.steps.length - 1,
    keyIdeaVisible: false,
    hoverTag: null,
    splitMode: false,
    learningSummaries,
    progressMap,
    onSelectStep: noOp,
    onSelectAltSol: noOp,
    onTogglePracticeMode: noOp,
    onShowKeyIdea: noOp,
    onStartStepping: noOp,
    onRevealAll: noOp,
    onNavigateRef: noOp,
  }));
  assert.match(revealedProb, /data-testid="prereq-readiness-banner"/);
  assert.match(revealedProb, /id="reviewPrereqBtn"/);
  assert.match(revealedProb, /id="continueLearningStrip"/);

  // Concept item toggled into unrevealed Practice Mode also hides Learn First strip until revealed
  const hiddenThm = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
    item: thm,
    steps: thm.steps,
    altSolIdx: 0,
    practiceMode: true,
    solutionRevealed: false,
    revealAllSteps: false,
    activeStepIdx: 0,
    keyIdeaVisible: false,
    hoverTag: null,
    splitMode: false,
    learningSummaries,
    progressMap,
    onSelectStep: noOp,
    onSelectAltSol: noOp,
    onTogglePracticeMode: noOp,
    onShowKeyIdea: noOp,
    onStartStepping: noOp,
    onRevealAll: noOp,
    onNavigateRef: noOp,
  }));
  assert.doesNotMatch(hiddenThm, /learnFirstStrip|prereqAlertBanner/);
});

test('AtlasDrawer renders chapter mastery progress, target recommendations, and prerequisite badges', () => {
  const thm = lookup('1/thm-1.10');
  const learningSummaries: Record<ContentId, ItemLearningSummary> = {
    '1/bridge-1.0': {
      contentId: '1/bridge-1.0',
      visitCount: 2,
      totalStudySec: 90,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 1,
      lastQuickCheckCorrect: true,
      lastQuickCheckAtMs: 1_750_000_000_000,
      practiceAttempts: 0,
      independentSolves: 0,
      hintedSolves: 0,
      revealedAttempts: 0,
      skippedAttempts: 0,
      lastAttemptOutcome: null,
      lastIndependentSolveAtMs: null,
      latestConfidence: 3,
      latestConfidenceAtMs: 1_750_000_005_000,
      firstSeenAtMs: 1_749_900_000_000,
      lastActivityAtMs: 1_750_000_005_000,
      distinctStudyDays: 2,
    },
  };
  const progressMap: Record<string, ManualProgressInput> = {
    [toSafeItemKey(thm.chapter, thm.id)]: {
      status: 'bookmarked',
      updatedAtMs: 1_750_000_010_000,
    },
  };

  const html = renderToStaticMarkup(createElement(AtlasDrawer, {
    open: true,
    activeChapterTab: 1,
    currentChapter: 1,
    currentItemId: 'bridge-1.0',
    searchQuery: '',
    filterTag: 'All',
    focusOnMount: false,
    searchInputRef: { current: null },
    learningSummaries,
    progressMap,
    onClose: noOp,
    onSelectChapterTab: noOp,
    onChangeSearch: noOp,
    onChangeFilter: noOp,
    onResetFilters: noOp,
    onSelectItem: noOp,
  }));

  assert.match(html, /data-testid="atlas-chapter-mastery"/);
  assert.match(html, /1\/51 mastered/);
  assert.match(html, /data-testid="atlas-recommendations"/);
  assert.match(html, /Recommended Next/);
  assert.match(html, /Mastered/);
  assert.match(html, /Review/);
  assert.match(html, /Prereqs \d+\/\d+/);

  const htmlWithLaunchers = renderToStaticMarkup(createElement(AtlasDrawer, {
    open: true,
    activeChapterTab: 1,
    currentChapter: 1,
    currentItemId: 'bridge-1.0',
    searchQuery: '',
    filterTag: 'All',
    focusOnMount: false,
    searchInputRef: { current: null },
    learningSummaries,
    progressMap,
    activeSessionActive: true,
    onStartGuidedSession: noOp,
    onClose: noOp,
    onSelectChapterTab: noOp,
    onChangeSearch: noOp,
    onChangeFilter: noOp,
    onResetFilters: noOp,
    onSelectItem: noOp,
  }));
  assert.match(htmlWithLaunchers, /data-testid="atlas-session-launchers"/);
  assert.match(htmlWithLaunchers, /id="startSmartSessionBtn"/);
  assert.match(htmlWithLaunchers, /id="startChapterDrillBtn"/);
  assert.match(htmlWithLaunchers, /id="startWeakReviewBtn"/);
});

test('Phase 4 renders unified session phase & guided queue cleanly in StoryDock and AlgebraicWhiteboard without Practice spoilers', async () => {
  const { AlgebraicWhiteboard } = await loadAlgebraicWhiteboard();
  const probSummary = ALL_PROOF_ITEMS.find((entry) => entry.kind === 'L1' && entry.chapter === 1) ?? lookup('1/thm-1.10');
  const { item: prob } = await loadProof(probSummary, { view: 'algebraic' });

  const graph = getCatalogProofGraph();
  const masteryById = buildMasteryIndex(ALL_PROOF_ITEMS, {}, {});
  const plan = buildGuidedSessionPlan({
    preset: 'chapter_drill',
    items: ALL_PROOF_ITEMS,
    graph,
    masteryById,
    activeChapter: 1,
    maxItems: 3,
    nowMs: 1_750_000_000_000,
  });
  assert.ok(plan && plan.items.length >= 2);
  const planMetrics = summarizeGuidedSession(plan);

  const sessionViewPreReveal = deriveUnifiedSessionView({
    kind: prob.kind,
    chapter: prob.chapter,
    viewMode: 'algebraic',
    isLiveItem: prob.mode === 'live',
    useCanvasSteps: false,
    practiceMode: true,
    solutionRevealed: false,
    keyIdeaVisible: false,
    revealAllSteps: false,
    stepIdx: 0,
    totalSteps: prob.steps.length,
  });

  const islandController: FloatingIslandController = {
    movableToolbar: false,
    globalOpacity: 1,
    islands: {},
    previewIslandId: null,
    onAutoActivateMovable: noOp,
    onCommitPosition: noOp,
    onOpenContextMenu: noOp,
    onSnapSideChange: noOp,
  };

  const dockHtml = renderToStaticMarkup(createElement(StoryDock, {
    badge: prob.badge,
    title: prob.title,
    steps: prob.steps.map((s) => ({ label: s.label, chips: s.chips ?? [] })),
    stepIdx: 0,
    isPlaying: false,
    progressBarRef: { current: null },
    speed: 0.5,
    hoverTag: null,
    practiceMode: true,
    solutionRevealed: false,
    revealAllSteps: false,
    sessionView: sessionViewPreReveal,
    guidedSession: {
      title: plan.title,
      activeIndex: plan.activeIndex,
      completedCount: planMetrics.completedCount,
      totalCount: planMetrics.totalCount,
      onNext: noOp,
      onSkip: noOp,
      onEnd: noOp,
    },
    islandController,
    onSelectStep: noOp,
    onPrevStep: noOp,
    onNextStep: noOp,
    onTogglePlay: noOp,
    onReplay: noOp,
    onCycleSpeed: noOp,
    onChangeSpeed: noOp,
    onHoverTag: noOp,
  }));
  assert.match(dockHtml, /data-testid="dock-guided-session-bar"/);
  assert.match(dockHtml, /id="dockSessionNextBtn"/);
  assert.match(dockHtml, /data-testid="dock-session-phase"/);
  assert.match(dockHtml, /Try On Your Own/);
  assert.doesNotMatch(dockHtml, /id="stepPills"/);

  const wbHtmlPreReveal = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
    item: prob,
    steps: prob.steps,
    altSolIdx: 0,
    practiceMode: true,
    solutionRevealed: false,
    revealAllSteps: false,
    activeStepIdx: 0,
    keyIdeaVisible: false,
    hoverTag: null,
    splitMode: false,
    sessionView: sessionViewPreReveal,
    guidedSessionBar: {
      title: plan.title,
      preset: plan.preset,
      activeIndex: plan.activeIndex,
      items: plan.items,
      metrics: planMetrics,
      onAdvance: noOp,
      onSkip: noOp,
      onJumpIndex: noOp,
      onEnd: noOp,
    },
    onSelectStep: noOp,
    onSelectAltSol: noOp,
    onTogglePracticeMode: noOp,
    onShowKeyIdea: noOp,
    onStartStepping: noOp,
    onRevealAll: noOp,
    onNavigateRef: noOp,
  }));
  assert.match(wbHtmlPreReveal, /data-testid="whiteboard-session-phase"/);
  assert.match(wbHtmlPreReveal, /data-testid="whiteboard-session-queue"/);
  assert.match(wbHtmlPreReveal, /id="wbSessionNextBtn"/);
  assert.doesNotMatch(wbHtmlPreReveal, /prereqAlertBanner|continueLearningStrip|dependency-mini-graph/);

  const renderDockGuided = (flags: { needsResume?: boolean; isNavigating?: boolean }) =>
    renderToStaticMarkup(createElement(StoryDock, {
      badge: prob.badge,
      title: prob.title,
      steps: prob.steps.map((s) => ({ label: s.label, chips: s.chips ?? [] })),
      stepIdx: 0,
      isPlaying: false,
      progressBarRef: { current: null },
      speed: 0.5,
      hoverTag: null,
      practiceMode: true,
      solutionRevealed: false,
      revealAllSteps: false,
      sessionView: sessionViewPreReveal,
      guidedSession: {
        title: plan.title,
        activeIndex: plan.activeIndex,
        completedCount: planMetrics.completedCount,
        totalCount: planMetrics.totalCount,
        needsResume: flags.needsResume,
        isNavigating: flags.isNavigating,
        onNext: noOp,
        onSkip: noOp,
        onEnd: noOp,
      },
      islandController,
      onSelectStep: noOp,
      onPrevStep: noOp,
      onNextStep: noOp,
      onTogglePlay: noOp,
      onReplay: noOp,
      onCycleSpeed: noOp,
      onChangeSpeed: noOp,
      onHoverTag: noOp,
    }));

  const renderWbGuided = (flags: { needsResume?: boolean; isNavigating?: boolean }) =>
    renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
      item: prob,
      steps: prob.steps,
      altSolIdx: 0,
      practiceMode: true,
      solutionRevealed: false,
      revealAllSteps: false,
      activeStepIdx: 0,
      keyIdeaVisible: false,
      hoverTag: null,
      splitMode: false,
      sessionView: sessionViewPreReveal,
      guidedSessionBar: {
        title: plan.title,
        preset: plan.preset,
        activeIndex: plan.activeIndex,
        items: plan.items,
        metrics: planMetrics,
        needsResume: flags.needsResume,
        isNavigating: flags.isNavigating,
        onAdvance: noOp,
        onSkip: noOp,
        onJumpIndex: noOp,
        onEnd: noOp,
      },
      onSelectStep: noOp,
      onSelectAltSol: noOp,
      onTogglePracticeMode: noOp,
      onShowKeyIdea: noOp,
      onStartStepping: noOp,
      onRevealAll: noOp,
      onNavigateRef: noOp,
    }));

  const dockResumeHtml = renderDockGuided({ needsResume: true, isNavigating: false });
  assert.match(dockResumeHtml, /id="dockSessionNextBtn"(?![^>]*disabled)[^>]*>Resume<\/button>/);
  assert.match(dockResumeHtml, /id="dockSessionSkipBtn"[^>]*disabled=""/);

  const wbResumeHtml = renderWbGuided({ needsResume: true, isNavigating: false });
  assert.match(wbResumeHtml, /id="wbSessionNextBtn"(?![^>]*disabled)[^>]*><span>Resume Session<\/span>/);
  assert.match(wbResumeHtml, /id="wbSessionSkipBtn"[^>]*disabled=""/);

  const dockNavHtml = renderDockGuided({ isNavigating: true });
  assert.match(dockNavHtml, /id="dockSessionNextBtn"[^>]*disabled=""[^>]*>Opening…<\/button>/);
  assert.match(dockNavHtml, /id="dockSessionSkipBtn"[^>]*disabled=""/);

  const wbNavHtml = renderWbGuided({ isNavigating: true });
  assert.match(wbNavHtml, /id="wbSessionNextBtn"[^>]*disabled=""[^>]*><span>Opening…<\/span>/);
  assert.match(wbNavHtml, /id="wbSessionSkipBtn"[^>]*disabled=""/);
  const queueStart = wbNavHtml.indexOf('aria-label="Guided session queue"');
  assert.ok(queueStart >= 0, 'Expected guided session queue group');
  const queueEnd = wbNavHtml.indexOf('</div>', queueStart);
  assert.ok(queueEnd > queueStart, 'Expected guided session queue closing div');
  const queueButtons = wbNavHtml.slice(queueStart, queueEnd).match(/<button\b[^>]*>/g) ?? [];
  assert.equal(queueButtons.length, plan.items.length);
  for (const btnTag of queueButtons) {
    assert.match(btnTag, /\bdisabled=""/);
  }

  // Finished guided session summary card renders outcomes cleanly
  let completedState = plan;
  while (completedState.endedAtMs === null) {
    completedState = advanceGuidedSession(
      completedState,
      { outcome: 'solved_independent', studied: true },
      1_750_000_010_000
    );
  }
  const summaryHtml = renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
    item: prob,
    steps: prob.steps,
    altSolIdx: 0,
    practiceMode: false,
    solutionRevealed: true,
    revealAllSteps: true,
    activeStepIdx: prob.steps.length - 1,
    keyIdeaVisible: false,
    hoverTag: null,
    splitMode: false,
    completedSessionSummary: {
      state: completedState,
      metrics: summarizeGuidedSession(completedState),
      onRestart: noOp,
      onDismiss: noOp,
      onNavigateItem: noOp,
    },
    onSelectStep: noOp,
    onSelectAltSol: noOp,
    onTogglePracticeMode: noOp,
    onShowKeyIdea: noOp,
    onStartStepping: noOp,
    onRevealAll: noOp,
    onNavigateRef: noOp,
  }));
  assert.match(summaryHtml, /data-testid="guided-session-summary"/);
  assert.match(summaryHtml, /id="restartGuidedSessionBtn"/);
  assert.match(summaryHtml, /id="dismissSessionSummaryBtn"/);
  assert.match(summaryHtml, /Solved on your own/);
});

test('Phase 6 Chapter12CommandCenter renders adaptive revision plan, readiness heatmap, and PYQ priorities cleanly', async () => {
  const { Chapter12CommandCenter } = await loadChapter12CommandCenter();
  const learningSummaries: Record<ContentId, ItemLearningSummary> = {
    '1/l2.2': {
      contentId: '1/l2.2',
      visitCount: 2,
      totalStudySec: 120,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 0,
      lastQuickCheckCorrect: false,
      lastQuickCheckAtMs: 1_759_800_000_000,
      practiceAttempts: 1,
      independentSolves: 0,
      hintedSolves: 0,
      revealedAttempts: 1,
      skippedAttempts: 0,
      lastAttemptOutcome: 'revealed_solution',
      lastIndependentSolveAtMs: null,
      latestConfidence: 1,
      latestConfidenceAtMs: 1_759_800_000_000,
      firstSeenAtMs: 1_759_800_000_000,
      lastActivityAtMs: 1_759_800_000_000,
      distinctStudyDays: 1,
    },
    '1/thm-1.10': {
      contentId: '1/thm-1.10',
      visitCount: 3,
      totalStudySec: 210,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 1,
      lastQuickCheckCorrect: true,
      lastQuickCheckAtMs: 1_759_990_000_000,
      practiceAttempts: 2,
      independentSolves: 2,
      hintedSolves: 0,
      revealedAttempts: 0,
      skippedAttempts: 0,
      lastAttemptOutcome: 'solved_independent',
      lastIndependentSolveAtMs: 1_759_990_000_000,
      latestConfidence: 3,
      latestConfidenceAtMs: 1_759_990_000_000,
      firstSeenAtMs: 1_759_900_000_000,
      lastActivityAtMs: 1_759_990_000_000,
      distinctStudyDays: 2,
    },
  };

  const sprintHtml = renderToStaticMarkup(createElement(Chapter12CommandCenter, {
    initialTab: 'sprint',
    learningSummaries,
    progressMap: {},
    onStartCustomSession: noOp,
    onNavigateItem: noOp,
  }));
  assert.match(sprintHtml, /data-testid="adaptive-revision-planner"/);
  const plannerStart = sprintHtml.indexOf('data-testid="adaptive-revision-planner"');
  const plannerEnd = sprintHtml.indexOf('Table 12.21', plannerStart);
  assert.ok(plannerStart >= 0 && plannerEnd > plannerStart);
  const plannerSlice = sprintHtml.slice(plannerStart, plannerEnd);
  assert.match(plannerSlice, /id="startAdaptiveRevisionBtn"/);
  assert.match(plannerSlice, /data-revision-id="[^"]+"/);
  assert.match(sprintHtml, /Adaptive Exam Revision Plan/);
  assert.match(sprintHtml, /Ch\. 1/);
  assert.match(sprintHtml, /Table 12\.21/);

  const pyqHtml = renderToStaticMarkup(createElement(Chapter12CommandCenter, {
    initialTab: 'pyqs',
    initialPyqFilter: 'All',
    learningSummaries,
    progressMap: {},
    onStartCustomSession: noOp,
    onNavigateItem: noOp,
  }));
  assert.match(pyqHtml, /id="drillPriorityPyqsBtn"/);
  assert.match(pyqHtml, /Needs Review/);
  assert.match(pyqHtml, /Sort: Adaptive Priority/);

  const atlasOfflineHtml = renderToStaticMarkup(createElement(AtlasDrawer, {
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
  }));
  assert.match(atlasOfflineHtml, /data-testid="atlas-chapter-offline-btn"/);
  assert.match(atlasOfflineHtml, /Save offline/);

  const atlasConceptSearchHtml = renderToStaticMarkup(createElement(AtlasDrawer, {
    open: true,
    activeChapterTab: 1,
    currentChapter: 1,
    currentItemId: 'bridge-1.0',
    searchQuery: 'lte',
    filterTag: 'All',
    focusOnMount: false,
    searchInputRef: { current: null },
    onClose: noOp,
    onSelectChapterTab: noOp,
    onChangeSearch: noOp,
    onChangeFilter: noOp,
    onResetFilters: noOp,
    onSelectItem: noOp,
  }));
  assert.match(atlasConceptSearchHtml, /data-testid="atlas-concept-matches"/);
  assert.match(atlasConceptSearchHtml, /data-testid="atlas-concept-pills"/);
  assert.match(atlasConceptSearchHtml, /Lifting the Exponent \(LTE\)/);
  assert.match(atlasConceptSearchHtml, /Thm 8\.9/);
});

test('Phase 9 renders Mock Exam Hall lobby cleanly without spoilers and StudyInsightsTab with Mistake Notebook and Technique Radar', async () => {
  const { Chapter12CommandCenter } = await loadChapter12CommandCenter();
  const nowMs = 1_760_000_000_000;
  const learningSummaries: Record<ContentId, ItemLearningSummary> = {
    '1/l2.2': {
      contentId: '1/l2.2',
      visitCount: 2,
      totalStudySec: 180,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 0,
      lastQuickCheckCorrect: false,
      lastQuickCheckAtMs: nowMs - 10_000,
      practiceAttempts: 1,
      independentSolves: 0,
      hintedSolves: 0,
      revealedAttempts: 1,
      skippedAttempts: 0,
      lastAttemptOutcome: 'revealed_solution',
      lastIndependentSolveAtMs: null,
      latestConfidence: 1,
      latestConfidenceAtMs: nowMs - 5_000,
      firstSeenAtMs: nowMs - 86_400_000,
      lastActivityAtMs: nowMs - 5_000,
      distinctStudyDays: 2,
    },
  };
  const learningEvents: LearningEvent[] = [
    {
      schemaVersion: 1,
      eventId: 'ev_phase9_test_01',
      ownerId: 'local',
      contentId: '1/l2.2',
      itemKey: toSafeItemKey(1, 'l2.2'),
      chapter: 1,
      kind: 'practice_attempt',
      occurredAtMs: nowMs - 10_000,
      durationSec: 180,
      outcome: 'revealed_solution',
    },
  ];
  const progressMap = {
    [toSafeItemKey(1, 'l2.2')]: {
      status: 'bookmarked' as const,
      notes: 'Watch parity split carefully.',
      updatedAtMs: nowMs - 2_000,
    },
  };

  const examHtml = renderToStaticMarkup(createElement(Chapter12CommandCenter, {
    initialTab: 'exam',
    learningSummaries,
    progressMap,
    onStartCustomSession: noOp,
    onRecordExamEvents: noOp,
    onNavigateItem: noOp,
  }));
  assert.match(examHtml, /id="ch12MockExamTabBtn"/);
  assert.match(examHtml, /data-testid="mock-exam-setup"/);
  assert.match(examHtml, /id="startMockExamBtn"/);
  assert.match(examHtml, /data-exam-preset="isi_uga_sprint"/);
  assert.match(examHtml, /data-exam-preset="isi_ugb_proof"/);
  assert.match(examHtml, /data-exam-preset="cmi_mixed"/);
  assert.match(examHtml, /data-exam-preset="adaptive_weak_spot"/);
  assert.doesNotMatch(examHtml, /Key Idea:|Takeaway:/);

  const insightsHtml = renderToStaticMarkup(createElement(StudyInsightsTab, {
    learningSummaries,
    learningEvents,
    progressMap,
    onSelectProofItem: noOp,
    onStartCustomSession: noOp,
    onOpenConceptSearch: noOp,
  }));
  assert.match(insightsHtml, /data-testid="study-insights-tab"/);
  assert.match(insightsHtml, /data-testid="insights-heatmap"/);
  assert.match(insightsHtml, /data-testid="mistake-notebook"/);
  assert.match(insightsHtml, /id="drillMistakesBtn"/);
  assert.match(insightsHtml, /data-testid="technique-mastery-radar"/);
  assert.match(insightsHtml, /id="exportStudySheetBtn"/);
  assert.match(insightsHtml, /Missed 1st-try check/);
  assert.match(insightsHtml, /Revealed solution/);
});

test('AtlasDrawer renders Study Arcs vs Book Order toggle and Chapter 3 study-track guidance', () => {
  const ch1ArcsHtml = renderToStaticMarkup(createElement(AtlasDrawer, {
    open: true,
    activeChapterTab: 1,
    currentChapter: 1,
    currentItemId: 'bridge-1.0',
    searchQuery: '',
    filterTag: 'All',
    focusOnMount: false,
    searchInputRef: { current: null },
    studyOrderMode: 'arcs',
    onClose: noOp,
    onSelectChapterTab: noOp,
    onChangeSearch: noOp,
    onChangeFilter: noOp,
    onResetFilters: noOp,
    onSelectItem: noOp,
  }));
  assert.match(ch1ArcsHtml, /data-testid="atlas-order-toggle"/);
  assert.match(ch1ArcsHtml, /Study Arcs/);
  assert.match(ch1ArcsHtml, /Book Order/);
  assert.match(ch1ArcsHtml, /Arc 1: Well-Ordering, Division &amp; Divisibility/);
  assert.match(ch1ArcsHtml, /Exam Practice \(L2 PYQs\)/);
  assert.doesNotMatch(ch1ArcsHtml, /data-testid="atlas-study-track-tip"/);

  const ch1BookHtml = renderToStaticMarkup(createElement(AtlasDrawer, {
    open: true,
    activeChapterTab: 1,
    currentChapter: 1,
    currentItemId: 'bridge-1.0',
    searchQuery: '',
    filterTag: 'All',
    focusOnMount: false,
    searchInputRef: { current: null },
    studyOrderMode: 'book',
    onClose: noOp,
    onSelectChapterTab: noOp,
    onChangeSearch: noOp,
    onChangeFilter: noOp,
    onResetFilters: noOp,
    onSelectItem: noOp,
  }));
  assert.match(ch1BookHtml, /Step 1: Start Here \(Foundation Bridges\)/);
  assert.match(ch1BookHtml, /Step 2: Core Definitions &amp; Theorems/);

  const ch3Html = renderToStaticMarkup(createElement(AtlasDrawer, {
    open: true,
    activeChapterTab: 3,
    currentChapter: 3,
    currentItemId: 'bridge-3.0',
    searchQuery: '',
    filterTag: 'All',
    focusOnMount: false,
    searchInputRef: { current: null },
    studyOrderMode: 'arcs',
    onClose: noOp,
    onSelectChapterTab: noOp,
    onChangeSearch: noOp,
    onChangeFilter: noOp,
    onResetFilters: noOp,
    onSelectItem: noOp,
  }));
  assert.match(ch3Html, /data-testid="atlas-study-track-tip"/);
  assert.match(ch3Html, /Open Ch\. 4 first/);
});

test('Chapter 12 tabs mount only a single responsive layout instead of duplicate desktop+mobile MathText trees', async () => {
  const { Chapter12CommandCenter } = await loadChapter12CommandCenter();

  const renderTabs = () => ({
    formulas: renderToStaticMarkup(createElement(Chapter12CommandCenter, {
      initialTab: 'formulas',
      onNavigateItem: noOp,
    })),
    triggers: renderToStaticMarkup(createElement(Chapter12CommandCenter, {
      initialTab: 'triggers',
      onNavigateItem: noOp,
    })),
    pyqs: renderToStaticMarkup(createElement(Chapter12CommandCenter, {
      initialTab: 'pyqs',
      onNavigateItem: noOp,
    })),
  });

  // Desktop default (Node SSR fallback = true): only desktop tables mount, zero mobile card wrappers
  const desktop = renderTabs();
  assert.match(desktop.formulas, /<table\b/);
  assert.doesNotMatch(desktop.formulas, /Formula Cards"/);
  assert.match(desktop.triggers, /<table\b/);
  assert.doesNotMatch(desktop.triggers, /aria-label="Trigger Signal Cards"/);
  assert.match(desktop.pyqs, /<table\b/);
  assert.doesNotMatch(desktop.pyqs, /aria-label="PYQ Directory Cards"/);

  // Mobile breakpoint (< 640px): only mobile card lists mount, zero duplicate desktop tables
  const prevWindow = (globalThis as { window?: unknown }).window;
  (globalThis as { window?: unknown }).window = {
    matchMedia: () => ({
      matches: false,
      addEventListener: () => {},
      removeEventListener: () => {},
    }),
  };
  try {
    const mobile = renderTabs();
    assert.doesNotMatch(mobile.formulas, /<table\b/);
    assert.match(mobile.formulas, /Formula Cards"/);
    assert.doesNotMatch(mobile.triggers, /<table\b/);
    assert.match(mobile.triggers, /aria-label="Trigger Signal Cards"/);
    assert.match(mobile.pyqs, /aria-label="PYQ Directory Cards"/);
    // Table 12.20 summary stays visible below the cards, while the 127-row PYQ directory table is omitted
    assert.doesNotMatch(mobile.pyqs, /Core Technique \/ Key Idea/);
  } finally {
    if (prevWindow === undefined) {
      delete (globalThis as { window?: unknown }).window;
    } else {
      (globalThis as { window?: unknown }).window = prevWindow;
    }
  }
});

test('hoverTagStore isolates updates and ProofOutlineRail uses compositor-only scaleX progress', async () => {
  const { createHoverTagStore } = await import('../src/engine/hoverTagStore');
  const { ProofOutlineRail } = await import('../src/components/ProofOutlineRail');

  const store = createHoverTagStore();
  const seen: Array<string | null> = [];
  const unsubscribe = store.subscribe((tag) => seen.push(tag));

  assert.equal(store.get(), null);
  store.set('step-1');
  store.set('step-1'); // duplicate write is a no-op
  store.set(null);
  unsubscribe();
  store.set('step-2');

  assert.deepEqual(seen, ['step-1', null]);
  assert.equal(store.get(), 'step-2');

  const railHtml = renderToStaticMarkup(createElement(ProofOutlineRail, {
    sections: [
      { id: 'wb-sec-statement', label: 'Statement', kind: 'section' },
      { id: 'wb-sec-step-0', label: 'Step 1', kind: 'step', stepIndex: 0 },
    ],
    activeSectionId: 'wb-sec-statement',
    scrollProgress: 0.42,
    onJumpSection: noOp,
  }));
  assert.match(railHtml, /transform:scaleX\(0\.42\)/);
  assert.doesNotMatch(railHtml, /style="width:42%"/);
});
