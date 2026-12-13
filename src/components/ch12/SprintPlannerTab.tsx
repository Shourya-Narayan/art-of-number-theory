import { ExternalLink, Sparkles } from 'lucide-react';
import { memo, useMemo, useState } from 'react';
import { CH12_DAILY_DRILL_LOOP, CH12_SPRINT_DAYS, CH12_SPRINT_WEEKS } from '../../data/ch12';
import { MathText } from '../MathText';

interface SprintPlannerTabProps {
  onJumpTo: (chapter: number, id: string) => void;
}

export const SprintPlannerTab = memo(function SprintPlannerTab({ onJumpTo }: SprintPlannerTabProps) {
  const [sprintWeekFilter, setSprintWeekFilter] = useState<number | 'All'>('All');

  const filteredSprintDays = useMemo(() => {
    if (sprintWeekFilter === 'All') return CH12_SPRINT_DAYS;
    return CH12_SPRINT_DAYS.filter((d) => d.week === sprintWeekFilter);
  }, [sprintWeekFilter]);

  return (
    <div className="space-y-3.5">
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
