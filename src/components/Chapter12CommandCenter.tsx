import 'katex/dist/katex.min.css';
import { Award, BookOpen, Calendar, Clock, Compass, Zap } from 'lucide-react';
import { memo, useCallback, useMemo, useState } from 'react';
import { ALL_PROOF_ITEMS, findExactProofItem } from '../data/catalogIndex';
import { CH12_ALL_PYQ_ROWS, CH12_FORMULA_CARDS, CH12_TRIGGER_SIGNALS } from '../data/ch12';
import type { ContentId } from '../data/contentIdentity';
import type { ProofSummary } from '../data/types';
import type {
  ItemLearningSummary,
  LearningEventInput,
} from '../engine/learningHistory';
import { buildMasteryIndex, type ManualProgressInput } from '../engine/mastery';
import { getCatalogProofGraph } from '../engine/proofGraph';
import {
  buildAdaptiveRevisionPlan,
  type ExamFocusProfile,
  type RevisionPyqRef,
} from '../engine/revisionPlanner';
import type { CreateCustomGuidedSessionParams } from '../engine/sessionLifecycle';
import { FormulaSheetTab } from './ch12/FormulaSheetTab';
import { MockExamTab } from './ch12/MockExamTab';
import { PyqExplorerTab, type PyqFilterChip } from './ch12/PyqExplorerTab';
import { SprintPlannerTab } from './ch12/SprintPlannerTab';
import { TriggersTab } from './ch12/TriggersTab';

export type CommandCenterTab = 'formulas' | 'triggers' | 'pyqs' | 'sprint' | 'exam';
export type { PyqFilterChip };

const PYQ_PLANNER_REFS: RevisionPyqRef[] = CH12_ALL_PYQ_ROWS.map((row) => ({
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

interface Chapter12CommandCenterProps {
  initialTab: CommandCenterTab;
  initialPyqFilter?: PyqFilterChip;
  splitMode?: boolean;
  hasModeToggle?: boolean;
  learningSummaries?: Readonly<Record<ContentId, ItemLearningSummary>>;
  progressMap?: Readonly<Record<string, ManualProgressInput>>;
  onStartCustomSession?: (params: CreateCustomGuidedSessionParams) => void;
  onRecordExamEvents?: (events: readonly LearningEventInput[]) => void;
  onNavigateItem: (item: ProofSummary) => void;
}

export const Chapter12CommandCenter = memo(function Chapter12CommandCenter({
  initialTab,
  initialPyqFilter = 'All',
  splitMode = false,
  hasModeToggle = false,
  learningSummaries,
  progressMap,
  onStartCustomSession,
  onRecordExamEvents,
  onNavigateItem,
}: Chapter12CommandCenterProps) {
  const [tab, setTab] = useState<CommandCenterTab>(initialTab);
  const [examFocus, setExamFocus] = useState<ExamFocusProfile>(() =>
    initialPyqFilter.startsWith('CMI')
      ? 'cmi_part_a_b'
      : initialPyqFilter.startsWith('ISI')
        ? 'isi_uga_ugb'
        : 'balanced'
  );
  const [daysUntilExam, setDaysUntilExam] = useState<number>(14);
  const [dailyMinutes, setDailyMinutes] = useState<number>(45);

  const needsRevisionData = tab === 'pyqs' || tab === 'sprint' || tab === 'exam';

  const studyItems = useMemo(
    () => ALL_PROOF_ITEMS.filter((item) => item.chapter !== 12 && item.kind !== 'Ref'),
    []
  );

  // Pass ALL_PROOF_ITEMS directly so buildMasteryIndex hits the shared WeakMap cache across sibling views.
  const masteryById = useMemo(
    () =>
      needsRevisionData
        ? buildMasteryIndex(ALL_PROOF_ITEMS, learningSummaries, progressMap)
        : null,
    [needsRevisionData, learningSummaries, progressMap]
  );

  const graph = useMemo(
    () => (needsRevisionData ? getCatalogProofGraph() : null),
    [needsRevisionData]
  );

  const revisionPlan = useMemo(() => {
    if (!needsRevisionData || !masteryById || !graph) return null;
    let latestMs = 0;
    if (learningSummaries) {
      for (const summary of Object.values(learningSummaries)) {
        if (summary?.lastActivityAtMs && summary.lastActivityAtMs > latestMs) {
          latestMs = summary.lastActivityAtMs;
        }
      }
    }
    const anchorNowMs =
      latestMs > 0 ? Math.max(Date.now(), latestMs) : 1_760_000_000_000;
    return buildAdaptiveRevisionPlan({
      items: studyItems,
      masteryById,
      summaries: learningSummaries,
      pyqEntries: PYQ_PLANNER_REFS,
      graph,
      examFocus,
      daysUntilExam,
      dailyMinutes,
      nowMs: anchorNowMs,
    });
  }, [
    needsRevisionData,
    studyItems,
    masteryById,
    learningSummaries,
    graph,
    examFocus,
    daysUntilExam,
    dailyMinutes,
  ]);

  const jumpTo = useCallback(
    (chapter: number, id: string) => {
      const target = findExactProofItem(chapter, id);
      if (target) onNavigateItem(target);
    },
    [onNavigateItem]
  );

  return (
    <>
      {!splitMode && (
        <div
          aria-hidden="true"
          className={`algebraic-top-scrim ${hasModeToggle ? 'has-mode-toggle' : ''}`}
        />
      )}
      <section
        id="chapter12CommandCenter"
        className={`algebraic-viewport ${splitMode ? 'split-pane' : ''} ${hasModeToggle ? 'has-mode-toggle' : ''}`}
        aria-label="Chapter 12 Exam Command Center"
      >
      <div className="space-y-3.5 pb-6">
        {/* Command Center Header & 5-Tab Bar */}
        <div className="sketch-card px-3.5 sm:px-4 py-3.5 space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="proof-badge">Ch. 12</span>
                <span className="text-[11px] font-bold text-[var(--gold)] bg-[var(--gold-soft)] px-2 py-0.5 rounded-md">
                  Exam Command Center
                </span>
                <span className="text-[11.5px] sm:text-[11px] font-semibold text-[var(--muted)]">
                  {CH12_FORMULA_CARDS.length} Cards · {CH12_TRIGGER_SIGNALS.length} Signals · 101 ISI + 26 CMI Rows · 28-Day Sprint
                </span>
              </div>
              <h2 className="hand-heading text-[22px] sm:text-[26px] font-bold text-[var(--ink)] leading-snug sm:leading-tight mt-0.5 m-0">
                Master Formula Sheet, Trigger Playbook &amp; PYQ Cross-Index
              </h2>
            </div>
            <button
              type="button"
              onClick={() => jumpTo(12, 'nt-roadmap-dag')}
              className="tool-btn border border-[var(--accent-border)] text-[var(--accent)]"
            >
              <Compass size={14} />
              <span>Fig 12.1 Live DAG</span>
            </button>
          </div>

          <div
            className="flex items-center gap-1.5 flex-nowrap overflow-x-auto sm:flex-wrap sm:overflow-visible pb-0.5 -mx-0.5 px-0.5"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'formulas'}
              onClick={() => setTab('formulas')}
              className={`step-pill ${tab === 'formulas' ? 'active' : ''}`}
            >
              <BookOpen size={12} />
              <span>{CH12_FORMULA_CARDS.length} Formula Cards</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'triggers'}
              onClick={() => setTab('triggers')}
              className={`step-pill ${tab === 'triggers' ? 'active' : ''}`}
            >
              <Zap size={12} />
              <span>{CH12_TRIGGER_SIGNALS.length} Trigger Signals</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'pyqs'}
              onClick={() => setTab('pyqs')}
              className={`step-pill ${tab === 'pyqs' ? 'active' : ''}`}
            >
              <Award size={12} />
              <span>PYQ Cross-Index (101 ISI · 26 CMI)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'sprint'}
              onClick={() => setTab('sprint')}
              className={`step-pill ${tab === 'sprint' ? 'active' : ''}`}
            >
              <Calendar size={12} />
              <span>4-Week Sprint (28 Days)</span>
            </button>
            <button
              type="button"
              role="tab"
              id="ch12MockExamTabBtn"
              aria-selected={tab === 'exam'}
              onClick={() => setTab('exam')}
              className={`step-pill ${tab === 'exam' ? 'active' : ''}`}
            >
              <Clock size={12} />
              <span>Mock Exam Hall</span>
            </button>
          </div>
        </div>

        {tab === 'formulas' && <FormulaSheetTab onJumpTo={jumpTo} />}
        {tab === 'triggers' && <TriggersTab onJumpTo={jumpTo} />}
        {tab === 'pyqs' && revisionPlan && (
          <PyqExplorerTab
            initialPyqFilter={initialPyqFilter}
            revisionPlan={revisionPlan}
            onStartCustomSession={onStartCustomSession}
            onJumpTo={jumpTo}
          />
        )}
        {tab === 'sprint' && revisionPlan && (
          <SprintPlannerTab
            revisionPlan={revisionPlan}
            examFocus={examFocus}
            daysUntilExam={daysUntilExam}
            dailyMinutes={dailyMinutes}
            onChangeExamFocus={setExamFocus}
            onChangeDaysUntilExam={setDaysUntilExam}
            onChangeDailyMinutes={setDailyMinutes}
            onStartCustomSession={onStartCustomSession}
            onJumpTo={jumpTo}
          />
        )}
        {tab === 'exam' && revisionPlan && masteryById && graph && (
          <MockExamTab
            studyItems={studyItems}
            pyqEntries={PYQ_PLANNER_REFS}
            revisionPlan={revisionPlan}
            masteryById={masteryById}
            graph={graph}
            onStartCustomSession={onStartCustomSession}
            onRecordExamEvents={onRecordExamEvents}
            onJumpTo={jumpTo}
          />
        )}
      </div>
    </section>
    </>
  );
});
