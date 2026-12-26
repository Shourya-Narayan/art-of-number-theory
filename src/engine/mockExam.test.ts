import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { atlasEntries } from '../data/atlasEntries';
import { CH12_ALL_PYQ_ROWS } from '../data/ch12_pyqs';
import { getContentId, type ContentId } from '../data/contentIdentity';
import { buildMasteryIndex } from './mastery';
import {
  buildMockExamReport,
  createMockExamSession,
  gradeMockExamQuestion,
  markMockExamResultsCommitted,
  MOCK_EXAM_PRESET_SPECS,
  revealMockExamHint,
  submitMockExam,
  switchMockExamQuestion,
  tickMockExamTimer,
  toggleMockExamFlag,
  toggleMockExamPause,
  updateMockExamScratchpad,
} from './mockExam';
import { getCatalogProofGraph } from './proofGraph';
import { buildAdaptiveRevisionPlan, type RevisionPyqRef } from './revisionPlanner';
import { createCustomGuidedSessionState } from './sessionLifecycle';

const PYQ_REFS: RevisionPyqRef[] = CH12_ALL_PYQ_ROWS.map((row) => ({
  id: row.id,
  exam: row.exam,
  paperType: row.paperType,
  year: row.year,
  paperQ: row.paperQ,
  topicTag: row.topicTag,
  chapter: row.chapter,
  targetId: row.targetId,
  label: `${row.exam} ${row.year} ${row.paperQ}`,
  keyIdea: row.keyIdea,
  isRepeat: row.isRepeat,
}));

test('mockExam stays pure (zero React, DOM, or Firebase imports) and obeys prose hygiene', () => {
  const source = fs.readFileSync(
    path.resolve(process.cwd(), 'src/engine/mockExam.ts'),
    'utf8'
  );
  assert.doesNotMatch(source, /\bfrom\s+['"](react|react-dom|firebase|katex)/);
  assert.doesNotMatch(source, /\b(window|document|localStorage)\b/);
  assert.equal(source.includes('\u2014'), false);
});

test('createMockExamSession assembles deterministic deduplicated papers across all 4 presets', () => {
  const nowMs = 1_760_000_000_000;
  const mastery = buildMasteryIndex(atlasEntries);
  const plan = buildAdaptiveRevisionPlan({
    items: atlasEntries,
    masteryById: mastery,
    pyqEntries: PYQ_REFS,
    nowMs,
  });

  for (const spec of MOCK_EXAM_PRESET_SPECS) {
    const first = createMockExamSession({
      preset: spec.id,
      items: atlasEntries,
      pyqEntries: PYQ_REFS,
      pyqPriorities: plan.pyqPriorities,
      seed: 2,
      nowMs,
    });
    const repeat = createMockExamSession({
      preset: spec.id,
      items: atlasEntries,
      pyqEntries: PYQ_REFS,
      pyqPriorities: plan.pyqPriorities,
      seed: 2,
      nowMs,
    });

    assert.ok(first && repeat, `Expected paper for preset ${spec.id}`);
    assert.equal(first.questions.length, spec.questionCount);
    assert.equal(first.durationSec, spec.durationMinutes * 60);
    assert.deepEqual(
      first.questions.map((q) => q.contentId),
      repeat.questions.map((q) => q.contentId),
      `Expected deterministic draw for ${spec.id}`
    );

    const uniqueIds = new Set(first.questions.map((q) => q.contentId));
    assert.equal(uniqueIds.size, first.questions.length, `No duplicate ContentId in ${spec.id}`);
    assert.ok(
      first.questions.every((q) => q.item.chapter !== 12 && q.item.kind !== 'Ref'),
      `No reference items in ${spec.id}`
    );

    if (spec.id === 'isi_uga_sprint') {
      assert.ok(first.questions.every((q) => q.paperType === 'ISI UGA'));
    } else if (spec.id === 'isi_ugb_proof') {
      assert.ok(first.questions.every((q) => q.paperType === 'ISI UGB'));
    } else if (spec.id === 'cmi_mixed') {
      assert.ok(first.questions.every((q) => q.paperType.startsWith('CMI')));
    }
  }
});

test('mock exam lifecycle enforces timer pause, per-question timing, anti-spoiler grading, and repair queue generation', () => {
  const startMs = 1_760_000_000_000;
  let state = createMockExamSession({
    preset: 'isi_ugb_proof',
    items: atlasEntries,
    pyqEntries: PYQ_REFS,
    seed: 1,
    nowMs: startMs,
  });
  assert.ok(state);
  assert.equal(state.phase, 'in_progress');
  assert.equal(state.questions.length, 4);

  // Grading before submission is ignored
  const premGrade = gradeMockExamQuestion(state, 0, 'solved_independent');
  assert.equal(premGrade.questions[0].selfGrade, null);

  // Timer tracks active question only and pauses cleanly
  state = tickMockExamTimer(state, 15);
  state = tickMockExamTimer(state, 20);
  state = updateMockExamScratchpad(state, 0, 'Try modulo 4 and LTE.');
  state = toggleMockExamFlag(state, 0);
  assert.equal(state.questions[0].elapsedSec, 35);
  assert.equal(state.questions[0].flagged, true);
  assert.equal(state.questions[0].scratchpad, 'Try modulo 4 and LTE.');

  state = toggleMockExamPause(state);
  assert.equal(state.paused, true);
  state = tickMockExamTimer(state, 25);
  assert.equal(state.elapsedTotalSec, 35);

  state = toggleMockExamPause(state);
  state = switchMockExamQuestion(state, 1);
  state = tickMockExamTimer(state, 10);
  assert.equal(state.questions[1].elapsedSec, 10);
  assert.equal(state.elapsedTotalSec, 45);

  // Submit paper and grade questions honestly
  const submitMs = startMs + 45_000;
  state = submitMockExam(state, submitMs);
  assert.equal(state.phase, 'review');
  assert.equal(state.submittedAtMs, submitMs);
  // Ticking in review phase does nothing
  assert.equal(tickMockExamTimer(state, 10).elapsedTotalSec, 45);

  state = gradeMockExamQuestion(state, 0, 'solved_independent');
  state = gradeMockExamQuestion(state, 1, 'solved_with_hints');
  state = gradeMockExamQuestion(state, 2, 'revealed_solution');
  state = gradeMockExamQuestion(state, 3, 'skipped');

  const graph = getCatalogProofGraph();
  const masteryById = buildMasteryIndex(atlasEntries);
  const report = buildMockExamReport({
    session: state,
    masteryById,
    graph,
    nowMs: submitMs,
  });

  assert.equal(report.totalQuestions, 4);
  assert.equal(report.gradedCount, 4);
  assert.equal(report.solvedCleanCount, 1);
  assert.equal(report.partialHintCount, 1);
  assert.equal(report.missedCount, 1);
  assert.equal(report.blankCount, 1);
  assert.equal(report.earnedPoints, 1.5);
  assert.equal(report.scorePct, 38);
  assert.equal(report.overtimeSec, 0);
  assert.equal(report.eventsToRecord.length, 4);
  assert.equal(report.eventsToRecord[0].outcome, 'solved_independent');
  assert.equal(report.eventsToRecord[0].durationSec, 35);
  assert.equal(report.eventsToRecord[1].outcome, 'solved_with_hints');
  assert.equal(report.eventsToRecord[1].durationSec, 10);
  assert.equal(report.eventsToRecord[2].outcome, 'revealed_solution');
  assert.equal(report.eventsToRecord[3].outcome, 'skipped');
  assert.ok(report.byChapter.length >= 1);
  assert.ok(report.byTechnique.length >= 1);

  assert.ok(report.repairSessionInput, 'Expected follow-up repair queue for missed/partial questions');
  const queue = createCustomGuidedSessionState({ ...report.repairSessionInput, nowMs: submitMs });
  assert.ok(queue);
  const repairIds = new Set<ContentId>(queue.items.map((x) => x.contentId));
  // Solved cleanly Q0 should not be forced as an exam miss unless it is a weak prereq of Q1-Q3
  assert.ok(
    repairIds.has(getContentId(state.questions[1].item)) ||
      repairIds.has(getContentId(state.questions[2].item)),
    'Expected missed/partial problems in repair queue'
  );

  const committed = markMockExamResultsCommitted(state);
  assert.equal(committed.resultsCommitted, true);
  assert.equal(markMockExamResultsCommitted(committed), committed);

  // Post-commit grading is locked and cannot mutate recorded outcomes
  const afterCommitAttempt = gradeMockExamQuestion(committed, 0, 'skipped');
  assert.equal(afterCommitAttempt, committed);
  assert.equal(afterCommitAttempt.questions[0].selfGrade, 'solved_independent');

  // Timer never drifts elapsedTotalSec past MAX_QUESTION_ELAPSED_SEC cap
  const cappedStart = {
    ...state,
    phase: 'in_progress' as const,
    paused: false,
    activeIndex: 0,
    elapsedTotalSec: 7195,
    questions: state.questions.map((q, idx) => (idx === 0 ? { ...q, elapsedSec: 7195 } : q)),
  };
  const cappedAfter = tickMockExamTimer(cappedStart, 20);
  assert.equal(cappedAfter.questions[0].elapsedSec, 7200);
  assert.equal(cappedAfter.elapsedTotalSec, 7200);
  assert.equal(tickMockExamTimer(cappedAfter, 20), cappedAfter);

  // Invalid/zero nowMs falls back to a valid LearningEvent timestamp floor (>= MIN_OCCURRED_AT_MS)
  const fallbackReport = buildMockExamReport({ session: state, nowMs: 0 });
  assert.ok(fallbackReport.eventsToRecord.every((ev) => (ev.occurredAtMs ?? 0) >= 1_700_000_000_000));
});

test('createMockExamSession preserves cross-preset PYQ availability without overwriting earlier paper types', () => {
  const sharedItem = atlasEntries.find((e) => e.chapter === 1 && e.id === 'l2.2')!;
  const crossPresetPyqs: RevisionPyqRef[] = [
    {
      id: 'shared-uga',
      exam: 'ISI',
      paperType: 'ISI UGA',
      label: 'ISI 2021 UGA Q5',
      year: '2021',
      topicTag: 'Divisibility',
      chapter: sharedItem.chapter,
      targetId: sharedItem.id,
    },
    {
      id: 'shared-ugb',
      exam: 'ISI',
      paperType: 'ISI UGB',
      label: 'ISI 2022 UGB Q3',
      year: '2022',
      topicTag: 'Divisibility',
      chapter: sharedItem.chapter,
      targetId: sharedItem.id,
    },
  ];
  const ugaPaper = createMockExamSession({
    preset: 'isi_uga_sprint',
    items: [sharedItem],
    pyqEntries: crossPresetPyqs,
    seed: 1,
    nowMs: 1_760_000_000_000,
  });
  const ugbPaper = createMockExamSession({
    preset: 'isi_ugb_proof',
    items: [sharedItem],
    pyqEntries: crossPresetPyqs,
    seed: 1,
    nowMs: 1_760_000_000_000,
  });
  assert.ok(ugaPaper && ugaPaper.questions[0].paperType === 'ISI UGA');
  assert.ok(ugbPaper && ugbPaper.questions[0].paperType === 'ISI UGB');
});

test('revealMockExamHint enforces spoiler-free exam guards and honestly caps clean grades at 0.5 pt', () => {
  const startMs = 1_760_000_000_000;
  let state = createMockExamSession({
    preset: 'isi_ugb_proof',
    items: atlasEntries,
    pyqEntries: PYQ_REFS,
    seed: 3,
    nowMs: startMs,
  });
  assert.ok(state);
  assert.equal(state.questions.every((q) => q.hintRevealed === false), true);

  // Hint cannot be revealed while paused
  const paused = toggleMockExamPause(state);
  assert.equal(revealMockExamHint(paused, 0), paused);

  // Reveal hint on Q0 while active (one-way lock)
  state = revealMockExamHint(state, 0);
  assert.equal(state.questions[0].hintRevealed, true);
  assert.equal(state.questions[1].hintRevealed, false);
  assert.equal(revealMockExamHint(state, 0), state);

  // Submit and attempt to grade Q0 as solved_independent -> honestly capped to solved_with_hints
  const submitMs = startMs + 120_000;
  state = submitMockExam(state, submitMs);
  assert.equal(revealMockExamHint(state, 1), state); // No hint toggling in review phase

  state = gradeMockExamQuestion(state, 0, 'solved_independent');
  state = gradeMockExamQuestion(state, 1, 'solved_independent');
  assert.equal(state.questions[0].selfGrade, 'solved_with_hints');
  assert.equal(state.questions[1].selfGrade, 'solved_independent');

  const report = buildMockExamReport({ session: state, nowMs: submitMs });
  assert.equal(report.hintsUsedCount, 1);
  assert.equal(report.solvedCleanCount, 1);
  assert.equal(report.partialHintCount, 1);
  assert.equal(report.earnedPoints, 1.5);
  assert.ok(report.repairSessionInput);
  assert.ok(
    report.repairSessionInput.entries.some((e) => e.contentId === state!.questions[0].contentId),
    'Hint-assisted question should appear in consolidation repair queue'
  );
});
