import 'katex/dist/katex.min.css';
import { Award, BookOpen, Calendar, Compass, Zap } from 'lucide-react';
import { memo, useCallback, useState } from 'react';
import { findExactProofItem } from '../data/catalogIndex';
import type { ProofSummary } from '../data/types';
import { FormulaSheetTab } from './ch12/FormulaSheetTab';
import { PyqExplorerTab, type PyqFilterChip } from './ch12/PyqExplorerTab';
import { SprintPlannerTab } from './ch12/SprintPlannerTab';
import { TriggersTab } from './ch12/TriggersTab';

export type CommandCenterTab = 'formulas' | 'triggers' | 'pyqs' | 'sprint';
export type { PyqFilterChip };

interface Chapter12CommandCenterProps {
  initialTab: CommandCenterTab;
  initialPyqFilter?: PyqFilterChip;
  splitMode?: boolean;
  onNavigateItem: (item: ProofSummary) => void;
}

export const Chapter12CommandCenter = memo(function Chapter12CommandCenter({
  initialTab,
  initialPyqFilter = 'All',
  splitMode = false,
  onNavigateItem,
}: Chapter12CommandCenterProps) {
  const [tab, setTab] = useState<CommandCenterTab>(initialTab);

  const jumpTo = useCallback(
    (chapter: number, id: string) => {
      const target = findExactProofItem(chapter, id);
      if (target) onNavigateItem(target);
    },
    [onNavigateItem]
  );

  return (
    <section
      id="chapter12CommandCenter"
      className={`algebraic-viewport ${splitMode ? 'split-pane' : ''}`}
      aria-label="Chapter 12 Exam Command Center"
    >
      <div className="space-y-3.5 pb-6">
        {/* Command Center Header & 4-Tab Bar */}
        <div className="sketch-card px-4 py-3.5 space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="proof-badge">Ch. 12</span>
                <span className="text-[11px] font-bold text-[var(--gold)] bg-[var(--gold-soft)] px-2 py-0.5 rounded-md">
                  Exam Command Center
                </span>
                <span className="text-[11px] font-semibold text-[var(--muted)]">
                  10 Cards · 36 Signals · 101 ISI + 26 CMI Rows · 28-Day Sprint
                </span>
              </div>
              <h2 className="hand-heading text-[26px] font-bold text-[var(--ink)] leading-tight mt-0.5 m-0">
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

          <div className="flex items-center gap-1.5 flex-wrap" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'formulas'}
              onClick={() => setTab('formulas')}
              className={`step-pill ${tab === 'formulas' ? 'active' : ''}`}
            >
              <BookOpen size={12} />
              <span>10 Formula Cards</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'triggers'}
              onClick={() => setTab('triggers')}
              className={`step-pill ${tab === 'triggers' ? 'active' : ''}`}
            >
              <Zap size={12} />
              <span>36 Trigger Signals</span>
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
          </div>
        </div>

        {tab === 'formulas' && <FormulaSheetTab onJumpTo={jumpTo} />}
        {tab === 'triggers' && <TriggersTab onJumpTo={jumpTo} />}
        {tab === 'pyqs' && (
          <PyqExplorerTab initialPyqFilter={initialPyqFilter} onJumpTo={jumpTo} />
        )}
        {tab === 'sprint' && <SprintPlannerTab onJumpTo={jumpTo} />}
      </div>
    </section>
  );
});
