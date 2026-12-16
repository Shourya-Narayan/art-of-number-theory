import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_PROOF_ITEMS } from '../data/chapterSources';
import { CH12_ALL_PYQ_ROWS } from '../data/ch12_pyqs';
import { getContentId, type ContentId } from '../data/contentIdentity';
import type { ProofSummary } from '../data/types';
import { type ItemLearningSummary } from './learningHistory';
import { buildMasteryIndex } from './mastery';
import { getCatalogProofGraph } from './proofGraph';
import {
  buildAdaptiveRevisionPlan,
  buildRevisionSessionPlanInput,
  computeMemoryRetention,
  DAY_MS,
  type RevisionPyqRef,
} from './revisionPlanner';
import {
  createCustomGuidedSessionState,
  MAX_CUSTOM_SESSION_ITEMS,
} from './sessionLifecycle';

function makeItem(
  partial: Omit<Partial<ProofSummary>, 'mode'> & { chapter: number; id: string }
): ProofSummary {
  return {
    chapter: partial.chapter,
    id: partial.id,
    badge: partial.badge ?? `Thm ${partial.chapter}.1`,
    title: partial.title ?? `Item ${partial.id}`,
    mode: 'algebraic',
    kind: partial.kind ?? 'L2',
    stage: partial.stage ?? 'L2',
    priority: partial.priority,
    isPyq: partial.isPyq,
    source: partial.source,
  };
}

function makeSummary(
  contentId: ContentId,
  overrides: Partial<ItemLearningSummary>
): ItemLearningSummary {
  return {
    contentId,
    visitCount: 1,
    totalStudySec: 90,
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
    lastIndependentSolveAtMs: null,
    latestConfidence: null,
    latestConfidenceAtMs: null,
    firstSeenAtMs: 1_750_000_000_000,
    lastActivityAtMs: 1_750_000_000_000,
    distinctStudyDays: 1,
    ...overrides,
  };
}

test('computeMemoryRetention gives solid mastered items longer intervals and flags stale reviews overdue', () => {
  const nowMs = 1_760_000_000_000;
  const solidItem = makeItem({ chapter: 1, id: 'thm-1.10', kind: 'Thm' });
  const solidCid = getContentId(solidItem);
  const weakItem = makeItem({ chapter: 1, id: 'l2.2', kind: 'L2', isPyq: true });
  const weakCid = getContentId(weakItem);

  const summaries: Record<ContentId, ItemLearningSummary> = {
    [solidCid]: makeSummary(solidCid, {
      practiceAttempts: 2,
      independentSolves: 2,
      lastAttemptOutcome: 'solved_independent',
      lastIndependentSolveAtMs: nowMs - DAY_MS,
      latestConfidence: 3,
      latestConfidenceAtMs: nowMs - DAY_MS,
      lastActivityAtMs: nowMs - DAY_MS,
      distinctStudyDays: 2,
    }),
    [weakCid]: makeSummary(weakCid, {
      practiceAttempts: 1,
      revealedAttempts: 1,
      lastAttemptOutcome: 'revealed_solution',
      lastAttemptAtMs: nowMs - 3 * DAY_MS,
      latestConfidence: 1,
      latestConfidenceAtMs: nowMs - 3 * DAY_MS,
      lastActivityAtMs: nowMs - 3 * DAY_MS,
    }),
  };

  const mastery = buildMasteryIndex([solidItem, weakItem], summaries);
  const solidRet = computeMemoryRetention(mastery.get(solidCid)!, summaries[solidCid], nowMs);
  const weakRet = computeMemoryRetention(mastery.get(weakCid)!, summaries[weakCid], nowMs);

  assert.equal(solidRet.dueState, 'fresh');
  assert.ok(solidRet.intervalDays >= 18);
  assert.ok(solidRet.retention > 0.9);

  assert.equal(weakRet.dueState, 'weak_foundation');
  assert.ok(weakRet.intervalDays <= 2);
  assert.ok(weakRet.retention < 0.2);
});

test('buildAdaptiveRevisionPlan reweights PYQ targets by ExamFocusProfile', () => {
  const nowMs = 1_760_000_000_000;
  const isiItem = makeItem({ chapter: 1, id: 'l2.4', isPyq: true, source: 'ISI UGB 2023' });
  const cmiItem = makeItem({ chapter: 3, id: 'l2.15', isPyq: true, source: 'CMI Part B 2019' });
  const pyqs: RevisionPyqRef[] = [
    { chapter: 1, targetId: 'l2.4', label: 'ISI 2023 UGB Q2', exam: 'ISI', year: '2023' },
    { chapter: 3, targetId: 'l2.15', label: 'CMI 2019 Part B Q4', exam: 'CMI', year: '2019' },
  ];
  const mastery = buildMasteryIndex([isiItem, cmiItem]);

  const isiPlan = buildAdaptiveRevisionPlan({
    items: [isiItem, cmiItem],
    masteryById: mastery,
    pyqEntries: pyqs,
    examFocus: 'isi_uga_ugb',
    daysUntilExam: 7,
    dailyMinutes: 45,
    nowMs,
  });
  const cmiPlan = buildAdaptiveRevisionPlan({
    items: [isiItem, cmiItem],
    masteryById: mastery,
    pyqEntries: pyqs,
    examFocus: 'cmi_part_a_b',
    daysUntilExam: 7,
    dailyMinutes: 45,
    nowMs,
  });

  assert.equal(isiPlan.pyqPriorities[0].exam, 'ISI');
  assert.equal(cmiPlan.pyqPriorities[0].exam, 'CMI');
});

test('buildAdaptiveRevisionPlan promotes weak prerequisites and packs daily time budget blocks', () => {
  const graph = getCatalogProofGraph();
  const thm110 = ALL_PROOF_ITEMS.find((x) => getContentId(x) === '1/thm-1.10')!;
  const thm113 = ALL_PROOF_ITEMS.find((x) => getContentId(x) === '1/thm-1.13')!;
  const items = ALL_PROOF_ITEMS.slice(0, 30);
  const nowMs = 1_760_000_000_000;
  const thm113Cid = getContentId(thm113);

  const summaries: Record<ContentId, ItemLearningSummary> = {
    [thm113Cid]: makeSummary(thm113Cid, {
      practiceAttempts: 1,
      revealedAttempts: 1,
      lastAttemptOutcome: 'revealed_solution',
      lastActivityAtMs: nowMs - 2 * DAY_MS,
    }),
  };

  const mastery = buildMasteryIndex(items, summaries);
  const plan = buildAdaptiveRevisionPlan({
    items,
    masteryById: mastery,
    summaries,
    graph,
    dailyMinutes: 25,
    daysUntilExam: 14,
    nowMs,
  });

  const target113 = plan.dueQueue.find((d) => d.contentId === thm113Cid);
  assert.ok(target113, 'Expected revealed ch1/thm-1.13 in due queue');
  assert.ok(target113.weakPrereqItem !== null, 'Expected prerequisite warning for unmastered dependency');

  const customInput = buildRevisionSessionPlanInput([target113], { maxItems: 4 });
  const session = createCustomGuidedSessionState({ ...customInput, nowMs });
  assert.ok(session);
  assert.ok(session.items.length >= 1);
  if (target113.weakPrereqItem) {
    assert.equal(session.items[0].contentId, getContentId(target113.weakPrereqItem));
    assert.equal(session.items[0].roleLabel, 'Prereq Repair');
  }
  assert.ok(thm110);
  assert.ok(plan.dailyPlan.length >= 1);
  assert.ok(plan.dailyPlan[0].items.length >= 1);
});

test('buildAdaptiveRevisionPlan handles full 531-item catalog and all 127 PYQ rows deterministically', () => {
  const graph = getCatalogProofGraph();
  const mastery = buildMasteryIndex(ALL_PROOF_ITEMS);
  const pyqRefs: RevisionPyqRef[] = CH12_ALL_PYQ_ROWS.map((r) => ({
    id: r.id,
    exam: r.exam,
    paperType: r.paperType,
    year: r.year,
    paperQ: r.paperQ,
    topicTag: r.topicTag,
    chapter: r.chapter,
    targetId: r.targetId,
    label: `${r.exam} ${r.year} ${r.paperQ}`,
    isRepeat: r.isRepeat,
  }));

  const plan = buildAdaptiveRevisionPlan({
    items: ALL_PROOF_ITEMS,
    masteryById: mastery,
    pyqEntries: pyqRefs,
    graph,
    daysUntilExam: 28,
    dailyMinutes: 45,
    nowMs: 1_760_000_000_000,
  });

  assert.equal(plan.chapterHealth.length, 11);
  assert.equal(plan.pyqPriorities.length, CH12_ALL_PYQ_ROWS.length);
  assert.ok(plan.dueQueue.length > 0);
  assert.ok(plan.dailyPlan.length > 0);
});

test('Stage 8.5D: daily blocks pre-expand prereq repairs within budget and launch 1-for-1 without a 4-item cap', () => {
  const graph = getCatalogProofGraph();
  const thm113 = ALL_PROOF_ITEMS.find((x) => getContentId(x) === '1/thm-1.13')!;
  const items = ALL_PROOF_ITEMS.slice(0, 30);
  const nowMs = 1_760_000_000_000;
  const thm113Cid = getContentId(thm113);

  const summaries: Record<ContentId, ItemLearningSummary> = {
    [thm113Cid]: makeSummary(thm113Cid, {
      practiceAttempts: 1,
      revealedAttempts: 1,
      lastAttemptOutcome: 'revealed_solution',
      lastActivityAtMs: nowMs - 2 * DAY_MS,
    }),
  };

  const mastery = buildMasteryIndex(items, summaries);

  for (const dailyMinutes of [25, 120] as const) {
    const plan = buildAdaptiveRevisionPlan({
      items,
      masteryById: mastery,
      summaries,
      graph,
      dailyMinutes,
      daysUntilExam: 14,
      nowMs,
    });

    const target113 = plan.dueQueue.find((d) => d.contentId === thm113Cid);
    assert.ok(target113?.weakPrereqItem, `Expected weak prereq for ${thm113Cid}`);
    const weakPrereqCid = getContentId(target113.weakPrereqItem);

    assert.ok(plan.dailyPlan.length >= 1, `Expected dailyPlan blocks for ${dailyMinutes}m`);
    for (const block of plan.dailyPlan) {
      const summedMinutes = block.items.reduce((sum, entry) => sum + entry.estimatedMinutes, 0);
      assert.equal(block.totalMinutes, summedMinutes);
      assert.ok(
        block.totalMinutes <= dailyMinutes,
        `Expected block totalMinutes ${block.totalMinutes} <= ${dailyMinutes}`
      );
      assert.ok(block.items.length <= MAX_CUSTOM_SESSION_ITEMS);
    }

    const firstBlock = plan.dailyPlan[0];
    const repairIdx = firstBlock.items.findIndex((entry) => entry.contentId === weakPrereqCid);
    const targetIdx = firstBlock.items.findIndex((entry) => entry.contentId === thm113Cid);
    assert.ok(repairIdx >= 0, `Expected prereq repair ${weakPrereqCid} in dailyPlan[0].items`);
    assert.equal(firstBlock.items[repairIdx].roleLabel, 'Prereq Repair');
    assert.ok(
      firstBlock.items[repairIdx].estimatedMinutes > 0,
      'Expected prereq repair to contribute positive estimatedMinutes'
    );
    assert.ok(
      targetIdx > repairIdx,
      `Expected prereq repair before target (${repairIdx} < ${targetIdx})`
    );

    const launchInput = buildRevisionSessionPlanInput(firstBlock.items);
    const session = createCustomGuidedSessionState({ ...launchInput, nowMs });
    assert.ok(session, `Expected launched session for ${dailyMinutes}m`);
    assert.deepEqual(
      session.items.map((entry) => entry.contentId),
      firstBlock.items.map((entry) => entry.contentId)
    );
    assert.deepEqual(
      session.items.map((entry) => entry.roleLabel),
      firstBlock.items.map((entry) => entry.roleLabel)
    );

    if (dailyMinutes === 120) {
      assert.ok(
        firstBlock.items.length > 4,
        `Expected >4 items under 120m budget, got ${firstBlock.items.length}`
      );
      assert.equal(session.items.length, firstBlock.items.length);
      assert.ok(session.items.length <= MAX_CUSTOM_SESSION_ITEMS);
    }
  }
});
