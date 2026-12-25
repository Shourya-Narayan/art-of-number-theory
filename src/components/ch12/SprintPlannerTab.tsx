import { Calendar, Clock, ExternalLink, Play, ShieldAlert, Sparkles } from 'lucide-react';
import { memo, useMemo, useState } from 'react';
import { CH12_DAILY_DRILL_LOOP, CH12_SPRINT_DAYS, CH12_SPRINT_WEEKS } from '../../data/ch12';
import {
  buildRevisionSessionPlanInput,
  type AdaptiveRevisionItem,
  type AdaptiveRevisionPlan,
  type ExamFocusProfile,
  type RevisionSessionBlock,
} from '../../engine/revisionPlanner';
import type { CreateCustomGuidedSessionParams } from '../../engine/sessionLifecycle';
import { MathText } from '../MathText';

interface SprintPlannerTabProps {
  revisionPlan?: AdaptiveRevisionPlan;
  examFocus?: ExamFocusProfile;
  daysUntilExam?: number;
  dailyMinutes?: number;
  onChangeExamFocus?: (focus: ExamFocusProfile) => void;
  onChangeDaysUntilExam?: (days: number) => void;
  onChangeDailyMinutes?: (minutes: number) => void;
  onStartCustomSession?: (params: CreateCustomGuidedSessionParams) => void;
  onJumpTo: (chapter: number, id: string) => void;
}

const FOCUS_OPTIONS: Array<{ id: ExamFocusProfile; label: string }> = [
  { id: 'balanced', label: 'Balanced ISI + CMI' },
  { id: 'isi_uga_ugb', label: 'ISI UGA / UGB' },
  { id: 'cmi_part_a_b', label: 'CMI Part A / B' },
];

const HORIZON_OPTIONS = [7, 14, 28] as const;
const MINUTE_OPTIONS = [30, 45, 75] as const;

const BUCKET_CLASS: Record<AdaptiveRevisionItem['bucket'], string> = {
  repair_prereq: 'bg-[var(--red-soft)] text-[var(--red)]',
  due_review: 'bg-[var(--gold-soft)] text-[var(--gold)]',
  exam_pyq: 'bg-[var(--blue-soft)] text-[var(--blue)]',
  frontier: 'bg-[var(--accent-soft)] text-[var(--accent)]',
};

export const SprintPlannerTab = memo(function SprintPlannerTab({
  revisionPlan,
  examFocus = 'balanced',
  daysUntilExam = 14,
  dailyMinutes = 45,
  onChangeExamFocus,
  onChangeDaysUntilExam,
  onChangeDailyMinutes,
  onStartCustomSession,
  onJumpTo,
}: SprintPlannerTabProps) {
  const [sprintWeekFilter, setSprintWeekFilter] = useState<number | 'All'>('All');

  const filteredSprintDays = useMemo(() => {
    if (sprintWeekFilter === 'All') return CH12_SPRINT_DAYS;
    return CH12_SPRINT_DAYS.filter((d) => d.week === sprintWeekFilter);
  }, [sprintWeekFilter]);

  const todayBlock = revisionPlan?.dailyPlan[0] ?? null;
  const startBlock = (block: RevisionSessionBlock) => {
    onStartCustomSession?.(buildRevisionSessionPlanInput(block.items, {
      title: `${block.label} Revision (${block.totalMinutes}m)`,
      subtitle: block.focusSummary,
    }));
  };

  return (
    <div className="space-y-3.5">
      {/* Adaptive Exam Revision & Spaced-Repetition Planner */}
      {revisionPlan && (
        <div
          data-testid="adaptive-revision-planner"
          className="sketch-card px-4 py-3.5 space-y-3 border-[var(--accent-border)]"
        >
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="proof-badge">Adaptive Engine</span>
                <span className="text-[11px] font-bold text-[var(--accent)]">
                  Exam Readiness {revisionPlan.summaryStats.examReadyPct}%
                </span>
                <span className="text-[11px] font-semibold text-[var(--muted)]">
                  {revisionPlan.summaryStats.dueNowCount} due ·{' '}
                  {revisionPlan.summaryStats.repairNeededCount} repair ·{' '}
                  {revisionPlan.summaryStats.masteredCount} mastered
                </span>
              </div>
              <h3 className="text-[15px] font-bold text-[var(--ink)] mt-1 mb-0">
                Today&apos;s Adaptive Exam Revision Plan
              </h3>
            </div>

            {onStartCustomSession && todayBlock && (
              <button
                type="button"
                id="startAdaptiveRevisionBtn"
                onClick={() => startBlock(todayBlock)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12px] font-bold bg-[var(--accent)] text-white shadow-sm hover:brightness-105 cursor-pointer"
              >
                <Play size={12} />
                <span>Start Today&apos;s Queue ({todayBlock.items.length})</span>
              </button>
            )}
          </div>

          {/* Focus / Horizon / Daily Budget Controls */}
          <div className="flex items-center gap-3 flex-wrap text-[11px]">
            <div className="flex items-center gap-1 flex-wrap">
              <span className="font-bold text-[var(--muted)] mr-1">Target:</span>
              {FOCUS_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeExamFocus?.(opt.id)}
                  className={`step-pill ${examFocus === opt.id ? 'active' : ''}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 flex-wrap">
              <Calendar size={12} className="text-[var(--muted)]" />
              {HORIZON_OPTIONS.map((days) => (
                <button
                  key={days}
                  type="button"
                  onClick={() => onChangeDaysUntilExam?.(days)}
                  className={`step-pill ${daysUntilExam === days ? 'active' : ''}`}
                >
                  {days}d left
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 flex-wrap">
              <Clock size={12} className="text-[var(--muted)]" />
              {MINUTE_OPTIONS.map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => onChangeDailyMinutes?.(mins)}
                  className={`step-pill ${dailyMinutes === mins ? 'active' : ''}`}
                >
                  {mins}m/day
                </button>
              ))}
            </div>
          </div>

          {/* Today's Priority Queue Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {todayBlock?.items.map((entry) => {
              const recallLabel =
                entry.retention.dueState === 'unseen'
                  ? 'Unseen'
                  : `${Math.round(entry.retention.retention * 100)}% recall`;
              return (
                <div
                  key={entry.contentId}
                  data-revision-id={entry.contentId}
                  className="rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/60 px-3 py-2.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${BUCKET_CLASS[entry.bucket]}`}
                      >
                        {entry.roleLabel}
                      </span>
                      <span className="text-[11px] font-bold text-[var(--accent)]">
                        Ch.{entry.item.chapter} · {entry.item.badge}
                      </span>
                    </div>
                    <span className="text-[10.5px] font-semibold text-[var(--muted)]">
                      {recallLabel} · {entry.estimatedMinutes}m
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpTo(entry.item.chapter, entry.item.id)}
                    className="text-left block w-full text-[12.5px] font-bold text-[var(--ink)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    {entry.item.title}
                  </button>

                  <div className="text-[11px] text-[var(--muted)] leading-snug">
                    {entry.reason}
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                    {entry.examLabels.slice(0, 2).map((lbl) => (
                      <span
                        key={lbl}
                        className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[var(--btn-hover)] text-[var(--ink)]"
                      >
                        {lbl}
                      </span>
                    ))}
                    {entry.weakPrereqItem && (() => {
                      const weakPrereq = entry.weakPrereqItem;
                      return (
                        <button
                          type="button"
                          onClick={() => onJumpTo(weakPrereq.chapter, weakPrereq.id)}
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-[var(--red-soft)] text-[var(--red)] cursor-pointer"
                        >
                          <ShieldAlert size={10} />
                          <span>Fix {weakPrereq.badge} first</span>
                        </button>
                      );
                    })()}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3-Day Schedule Blocks */}
          {revisionPlan.dailyPlan.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {revisionPlan.dailyPlan.map((block) => (
                <div
                  key={block.dayIndex}
                  className="rounded-xl border border-[var(--island-border)] px-3 py-2 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-bold text-[var(--ink)]">
                      {block.label} · {block.totalMinutes}m ({block.items.length})
                    </div>
                    <div className="text-[10.5px] text-[var(--muted)]">
                      {block.focusSummary}
                    </div>
                    <div className="text-[10.5px] text-[var(--ink)] mt-1">
                      {block.items.map(entry => entry.item.badge).join(' · ')}
                    </div>
                  </div>
                  {onStartCustomSession && (
                    <button
                      type="button"
                      aria-label={`Launch ${block.label} revision, ${block.items.length} items, ${block.totalMinutes} minutes`}
                      onClick={() => startBlock(block)}
                      className="shrink-0 px-2 py-1 rounded-lg text-[10.5px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] cursor-pointer"
                    >
                      Launch
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Compact Chapter Readiness Heatmap (Ch. 1-11) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-1.5 pt-1">
            {revisionPlan.chapterHealth.map((ch) => (
              <div
                key={ch.chapter}
                className="rounded-lg border border-[var(--island-border)] px-2.5 py-1.5 text-[10.5px] space-y-1"
                title={ch.focusReason}
              >
                <div className="flex items-center justify-between font-bold text-[var(--ink)]">
                  <span>Ch. {ch.chapter}</span>
                  <span className="text-[var(--accent)]">{ch.readinessPct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--btn-hover)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--accent)]"
                    style={{ width: `${Math.max(4, ch.readinessPct)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[9.5px] text-[var(--muted)]">
                  <span>{ch.weakOrDueCount > 0 ? `${ch.weakOrDueCount} due` : `${ch.pyqCount} PYQs`}</span>
                  <span className="font-bold uppercase">
                    {ch.recommendedAction === 'drill_pyqs' ? 'PYQs' : ch.recommendedAction}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Daily Drill Loop Banner */}
      <div className="sketch-card px-4 py-2.5 bg-[var(--accent-soft)]/40 border-[var(--accent-border)] text-[12.5px] font-bold text-[var(--ink)] flex items-center justify-between gap-2 flex-wrap">
        <span>{CH12_DAILY_DRILL_LOOP}</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSprintWeekFilter('All')}
            className={`step-pill ${sprintWeekFilter === 'All' ? 'active' : ''}`}
          >
            All 4 Weeks
          </button>
          {[1, 2, 3, 4].map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setSprintWeekFilter(w)}
              className={`step-pill ${sprintWeekFilter === w ? 'active' : ''}`}
            >
              Wk {w}
            </button>
          ))}
        </div>
      </div>

      {/* Figure 12.2: 4-Week Progression Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {CH12_SPRINT_WEEKS.map((wk) => (
          <div
            key={wk.week}
            className={`sketch-card px-4 py-3.5 space-y-2.5 ${
              sprintWeekFilter === wk.week ? 'ring-2 ring-[var(--accent)]' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5">
                <span className="proof-badge">Week {wk.week}</span>
                <span className="text-[11px] font-bold text-[var(--muted)]">
                  {wk.daysLabel} · {wk.chaptersLabel}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[var(--gold-soft)] text-[var(--gold)]">
                {wk.pyqQuota}
              </span>
            </div>
            <div className="text-[15px] font-bold text-[var(--ink)]">{wk.title}</div>
            <div className="text-[12px] text-[var(--muted)] leading-relaxed">
              <MathText text={wk.focus} />
            </div>
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              {wk.liveTargets.map((lt) => (
                <button
                  key={`${lt.chapter}-${lt.targetId}`}
                  type="button"
                  onClick={() => onJumpTo(lt.chapter, lt.targetId)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold bg-[var(--green-soft)] text-[var(--green)] border border-[var(--green)]/30 hover:border-[var(--green)] cursor-pointer"
                >
                  <Sparkles size={10} />
                  <span>{lt.label}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Table 12.21: Day-by-Day 28-Day Actionable Revision Table */}
      <div className="sketch-card px-4 py-3.5 space-y-2.5">
        <div>
          <span className="proof-badge">Table 12.21</span>
          <h3 className="text-[15px] font-bold text-[var(--ink)] mt-1 mb-0">
            28-Day Actionable Revision &amp; Mandatory PYQ Drill Targets
          </h3>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[var(--island-border)]">
          <table className="w-full text-left border-collapse text-[12px]">
            <thead>
              <tr className="bg-[var(--btn-hover)]/70 border-b border-[var(--island-border)] text-[11px] uppercase tracking-wide text-[var(--muted)]">
                <th className="py-2 px-3 w-[12%] font-bold">Days</th>
                <th className="py-2 px-3 w-[14%] font-bold">Chapters</th>
                <th className="py-2 px-3 w-[34%] font-bold">Core Theory &amp; Trigger Drills</th>
                <th className="py-2 px-3 w-[40%] font-bold">
                  Mandatory PYQ Target Set (Click to Launch)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--island-border)]/70">
              {filteredSprintDays.map((block) => (
                <tr
                  key={block.days}
                  className="align-top hover:bg-[var(--btn-hover)]/30 transition-colors"
                >
                  <td className="py-2.5 px-3 font-bold text-[var(--accent)] whitespace-nowrap">
                    {block.days}
                    <div className="text-[10px] text-[var(--muted)] font-semibold">
                      Week {block.week}
                    </div>
                  </td>
                  <td className="py-2.5 px-3 font-bold text-[var(--ink)]">
                    {block.chaptersLabel}
                  </td>
                  <td className="py-2.5 px-3 text-[var(--ink)] leading-relaxed">
                    <MathText text={block.coreTheory} />
                  </td>
                  <td className="py-2.5 px-3 space-y-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {block.targets.map((t) => (
                        <button
                          key={`${block.days}-${t.chapter}-${t.targetId}-${t.label}`}
                          type="button"
                          onClick={() => onJumpTo(t.chapter, t.targetId)}
                          className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] hover:brightness-95 cursor-pointer"
                          title={`Jump to #ch${t.chapter}/${t.targetId}`}
                        >
                          <span>{t.label}</span>
                          <ExternalLink size={9} />
                        </button>
                      ))}
                    </div>
                    <div className="text-[11px] text-[var(--muted)] leading-snug">
                      <MathText text={block.mandatorySummary} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
});
