import {
  AlertCircle,
  BookOpen,
  Download,
  Flame,
  Lightbulb,
  Play,
  Search,
  Sparkles,
  Target,
} from 'lucide-react';
import { memo, useCallback, useMemo, useState } from 'react';
import { ALL_PROOF_ITEMS } from '../data/catalogIndex';
import type { ContentId } from '../data/contentIdentity';
import { loadProof } from '../data/loadProof';
import type { ProofSummary } from '../data/types';
import { MathText } from './MathText';
import type {
  ItemLearningSummary,
  LearningEvent,
} from '../engine/learningHistory';
import type { CreateCustomGuidedSessionParams } from '../engine/sessionLifecycle';
import {
  buildMistakeDrillPlan,
  buildStudyInsights,
  buildStudySheetMarkdown,
  type StudyNoteInput,
} from '../engine/studyInsights';

export interface StudyInsightsTabProps {
  learningSummaries?: Readonly<Record<ContentId, ItemLearningSummary>>;
  learningEvents?: readonly LearningEvent[];
  progressMap?: Readonly<Record<string, StudyNoteInput>>;
  onSelectProofItem: (item: ProofSummary) => void;
  onStartCustomSession?: (params: CreateCustomGuidedSessionParams) => void;
  onOpenConceptSearch?: (query: string) => void;
}

function formatDurationCompact(sec: number): string {
  const safe = Math.max(0, Math.trunc(sec));
  if (safe < 60) return `${safe}s`;
  const mins = Math.floor(safe / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
}

const HEATMAP_BG_CLASSES: Readonly<Record<0 | 1 | 2 | 3 | 4, string>> = {
  0: 'bg-[var(--btn-hover)] border-[var(--island-border)]',
  1: 'bg-[var(--accent)]/20 border-[var(--accent)]/30',
  2: 'bg-[var(--accent)]/45 border-[var(--accent)]/50',
  3: 'bg-[var(--accent)]/70 border-[var(--accent)]/75',
  4: 'bg-[var(--accent)] border-[var(--accent)]',
};

export const StudyInsightsTab = memo(function StudyInsightsTab({
  learningSummaries,
  learningEvents,
  progressMap,
  onSelectProofItem,
  onStartCustomSession,
  onOpenConceptSearch,
}: StudyInsightsTabProps) {
  const [techSort, setTechSort] = useState<'weakest' | 'chapter'>('weakest');
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [loadedHints, setLoadedHints] = useState<Record<string, string | null>>({});
  const [loadingHints, setLoadingHints] = useState<Record<string, boolean>>({});

  const handleToggleMistakeHint = useCallback(
    (cid: ContentId, item: ProofSummary) => {
      setOpenHints((prev) => ({ ...prev, [cid]: !prev[cid] }));
      if (cid in loadedHints || loadingHints[cid]) return;
      setLoadingHints((prev) => ({ ...prev, [cid]: true }));
      loadProof(item)
        .then(({ item: full }) => {
          setLoadedHints((prev) => ({ ...prev, [cid]: full.hint ?? null }));
        })
        .catch(() => {
          setLoadedHints((prev) => ({ ...prev, [cid]: null }));
        })
        .finally(() => {
          setLoadingHints((prev) => ({ ...prev, [cid]: false }));
        });
    },
    [loadedHints, loadingHints]
  );

  const insights = useMemo(
    () =>
      buildStudyInsights({
        items: ALL_PROOF_ITEMS,
        learningSummaries,
        learningEvents,
        progressMap,
      }),
    [learningSummaries, learningEvents, progressMap]
  );

  const mistakeDrill = useMemo(
    () => buildMistakeDrillPlan(insights.mistakes, 6),
    [insights.mistakes]
  );

  const orderedTechniques = useMemo(() => {
    if (techSort === 'chapter') return insights.techniqueStats;
    return [...insights.techniqueStats].sort((a, b) => {
      if (b.needsReviewCount !== a.needsReviewCount) {
        return b.needsReviewCount - a.needsReviewCount;
      }
      if (a.readinessPct !== b.readinessPct) return a.readinessPct - b.readinessPct;
      return a.chapters[0] - b.chapters[0];
    });
  }, [insights.techniqueStats, techSort]);

  const handleExportMarkdown = () => {
    const md = buildStudySheetMarkdown({
      items: ALL_PROOF_ITEMS,
      insights,
      progressMap,
    });
    try {
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'number-theory-study-sheet.md';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setExportNotice('Downloaded number-theory-study-sheet.md');
    } catch {
      setExportNotice('Export prepared; copy unavailable in this environment');
    }
  };

  return (
    <div className="space-y-3 pb-3" data-testid="study-insights-tab">
      {/* KPI Summary Grid */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl p-2.5 bg-[var(--bg)] border border-[var(--island-border)]">
          <div className="text-[10px] font-bold uppercase tracking-wide text-[var(--muted)]">
            Study Time
          </div>
          <div className="text-[16px] font-bold text-[var(--ink)] tabular-nums mt-0.5">
            {formatDurationCompact(insights.totalStudySec)}
          </div>
          <div className="text-[10.5px] text-[var(--muted)]">
            {insights.activeStudyDays} active {insights.activeStudyDays === 1 ? 'day' : 'days'}
          </div>
        </div>

        <div className="rounded-xl p-2.5 bg-[var(--bg)] border border-[var(--island-border)]">
          <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-[var(--muted)]">
            <Flame size={11} className="text-[var(--gold)]" />
            <span>Streak</span>
          </div>
          <div className="text-[16px] font-bold text-[var(--gold)] tabular-nums mt-0.5">
            {insights.currentStreakDays}d
          </div>
          <div className="text-[10.5px] text-[var(--muted)]">
            Best: {insights.bestStreakDays}d
          </div>
        </div>

        <div className="rounded-xl p-2.5 bg-[var(--bg)] border border-[var(--island-border)]">
          <div className="text-[10px] font-bold uppercase tracking-wide text-[var(--muted)]">
            Mastered
          </div>
          <div className="text-[16px] font-bold text-[var(--green)] tabular-nums mt-0.5">
            {insights.masteredCount}/{insights.totalStudyItems}
          </div>
          <div className="text-[10.5px] text-[var(--muted)]">
            {insights.independentSolves} solo {insights.independentSolves === 1 ? 'solve' : 'solves'}
          </div>
        </div>

        <div className="rounded-xl p-2.5 bg-[var(--bg)] border border-[var(--island-border)]">
          <div className="text-[10px] font-bold uppercase tracking-wide text-[var(--muted)]">
            1st-Try Checks
          </div>
          <div className="text-[16px] font-bold text-[var(--accent)] tabular-nums mt-0.5">
            {insights.quickCheckAccuracyPct !== null ? `${insights.quickCheckAccuracyPct}%` : 'N/A'}
          </div>
          <div className="text-[10.5px] text-[var(--muted)]">
            {insights.quickCheckFirstAttempts > 0
              ? `${insights.quickCheckFirstCorrect}/${insights.quickCheckFirstAttempts} correct`
              : 'No checks answered'}
          </div>
        </div>
      </div>

      {/* 14-Day Study Activity Heatmap */}
      <div
        className="rounded-xl p-3 bg-[var(--bg)] border border-[var(--island-border)] space-y-2"
        data-testid="insights-heatmap"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wide text-[var(--muted)]">
            Last 14 Days Activity
          </span>
          <span className="text-[10.5px] text-[var(--muted)]">
            {insights.bookmarkedCount} bookmarks · {insights.notesCount} notes
          </span>
        </div>
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: 'repeat(14, minmax(0, 1fr))' }}
          role="list"
          aria-label="14 day study activity"
        >
          {insights.heatmap14Days.map((day) => (
            <div
              key={day.dayKey}
              role="listitem"
              title={`${day.label}: ${formatDurationCompact(day.studySec)} (${day.eventCount} ${day.eventCount === 1 ? 'action' : 'actions'})`}
              className={`h-5 rounded-[4px] border transition-colors ${HEATMAP_BG_CLASSES[day.intensity]}`}
            />
          ))}
        </div>
        <div className="flex items-center justify-between text-[10px] text-[var(--muted)]">
          <span>{insights.heatmap14Days[0]?.label}</span>
          <span>Today ({insights.heatmap14Days[insights.heatmap14Days.length - 1]?.label})</span>
        </div>
      </div>

      {/* Auto-Curated Mistake Notebook */}
      <div
        className="rounded-xl p-3 bg-[var(--bg)] border border-[var(--island-border)] space-y-2"
        data-testid="mistake-notebook"
      >
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <AlertCircle size={13} className="text-[var(--red)]" />
            <span className="text-[11.5px] font-bold text-[var(--ink)]">
              Mistake Notebook ({insights.mistakes.length})
            </span>
          </div>
          {onStartCustomSession && mistakeDrill && (
            <button
              type="button"
              id="drillMistakesBtn"
              onClick={() => onStartCustomSession(mistakeDrill)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10.5px] font-bold bg-[var(--accent)] text-white cursor-pointer"
            >
              <Play size={10} />
              <span>Drill Top {mistakeDrill.entries.length}</span>
            </button>
          )}
        </div>

        {insights.mistakes.length === 0 ? (
          <p className="text-[11.5px] text-[var(--muted)] m-0 leading-relaxed">
            No active misses or shaky items recorded yet. Missed first-try checks, revealed
            solutions, and shaky self-ratings collect here automatically.
          </p>
        ) : (
          <div className="space-y-1.5 max-h-[240px] overflow-y-auto pr-0.5">
            {insights.mistakes.slice(0, 12).map((entry) => {
              const isProblem =
                entry.item.kind === 'WE' ||
                entry.item.kind === 'L1' ||
                entry.item.kind === 'L2' ||
                entry.item.kind === 'L3';
              const isHintOpen = Boolean(openHints[entry.contentId]);
              const isHintLoading = Boolean(loadingHints[entry.contentId]);
              const hintText = loadedHints[entry.contentId];

              return (
                <div
                  key={entry.contentId}
                  className="rounded-lg px-2.5 py-2 bg-[var(--island-bg)] border border-[var(--island-border)] hover:border-[var(--accent-border)] transition-colors space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProofItem(entry.item)}
                      className="min-w-0 flex-1 text-left cursor-pointer bg-transparent border-0 p-0"
                    >
                      <span className="block text-[11.5px] font-bold text-[var(--ink)] truncate">
                        Ch.{entry.item.chapter} · {entry.item.badge} {entry.item.title}
                      </span>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      {isProblem && (
                        <button
                          type="button"
                          onClick={() => handleToggleMistakeHint(entry.contentId, entry.item)}
                          className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9.5px] font-bold border cursor-pointer transition-colors ${
                            isHintOpen
                              ? 'bg-[var(--gold-soft)] text-[var(--gold)] border-[var(--gold)]/45'
                              : 'bg-[var(--bg)] text-[var(--muted)] border-[var(--island-border)] hover:text-[var(--gold)]'
                          }`}
                          title="Preview spoiler-free opening hint"
                        >
                          <Lightbulb size={9} />
                          <span>{isHintOpen ? 'Hide Hint' : 'Peek Hint'}</span>
                        </button>
                      )}
                      {entry.item.isPyq && (
                        <span className="px-1.5 py-0.5 rounded text-[9.5px] font-bold bg-[var(--gold-soft)] text-[var(--gold)]">
                          PYQ
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-wrap">
                    {entry.reasons.map((reason) => (
                      <span
                        key={reason}
                        className="px-1.5 py-0.5 rounded text-[9.5px] font-semibold bg-[var(--red-soft)] text-[var(--red)]"
                      >
                        {reason}
                      </span>
                    ))}
                  </div>
                  {isProblem && isHintOpen && (
                    <div
                      data-testid="mistake-hint-callout"
                      className="rounded-md px-2.5 py-1.5 bg-[var(--gold-soft)]/55 border border-[var(--gold)]/35 text-[11px] text-[var(--ink)] leading-relaxed"
                    >
                      {isHintLoading ? (
                        <span className="text-[var(--muted)]">Loading hint…</span>
                      ) : hintText ? (
                        <>
                          <strong className="text-[var(--gold)] mr-1">Hint:</strong>
                          <MathText text={hintText} disableLinks />
                        </>
                      ) : (
                        <span className="text-[var(--muted)]">Open item to view full prompt.</span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Technique Mastery Radar */}
      <div
        className="rounded-xl p-3 bg-[var(--bg)] border border-[var(--island-border)] space-y-2"
        data-testid="technique-mastery-radar"
      >
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <Target size={13} className="text-[var(--accent)]" />
            <span className="text-[11.5px] font-bold text-[var(--ink)]">
              Technique Readiness ({insights.techniqueStats.length})
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setTechSort('weakest')}
              className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer border ${
                techSort === 'weakest'
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)]'
                  : 'bg-transparent text-[var(--muted)] border-[var(--island-border)]'
              }`}
            >
              Weakest
            </button>
            <button
              type="button"
              onClick={() => setTechSort('chapter')}
              className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer border ${
                techSort === 'chapter'
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)]'
                  : 'bg-transparent text-[var(--muted)] border-[var(--island-border)]'
              }`}
            >
              By Chapter
            </button>
          </div>
        </div>

        <div className="space-y-1.5 max-h-[230px] overflow-y-auto pr-0.5">
          {orderedTechniques.map((tech) => (
            <button
              key={tech.conceptId}
              type="button"
              onClick={() => onOpenConceptSearch?.(tech.shortLabel)}
              disabled={!onOpenConceptSearch}
              className="w-full text-left rounded-lg px-2.5 py-1.5 bg-[var(--island-bg)] border border-[var(--island-border)] hover:border-[var(--accent-border)] transition-colors cursor-pointer disabled:cursor-default space-y-1"
            >
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-[var(--ink)] truncate inline-flex items-center gap-1">
                  {onOpenConceptSearch && <Search size={10} className="text-[var(--muted)] shrink-0" />}
                  <span className="truncate">{tech.shortLabel}</span>
                </span>
                <span className="shrink-0 font-bold tabular-nums text-[var(--muted)]">
                  {tech.readinessPct}% · {tech.masteredCount}/{tech.totalItems}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[var(--btn-hover)] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, Math.max(0, tech.readinessPct))}%`,
                    background:
                      tech.needsReviewCount > 0
                        ? 'var(--red)'
                        : tech.readinessPct >= 75
                          ? 'var(--green)'
                          : 'var(--accent)',
                  }}
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Local Markdown Study Sheet Export */}
      <div className="rounded-xl p-3 bg-[var(--bg)] border border-[var(--island-border)] flex items-center justify-between gap-2 flex-wrap">
        <div className="min-w-0">
          <div className="text-[11.5px] font-bold text-[var(--ink)] inline-flex items-center gap-1">
            <BookOpen size={12} className="text-[var(--accent)]" />
            <span>Personal Study Sheet</span>
          </div>
          <p className="text-[10.5px] text-[var(--muted)] m-0">
            Export notes, bookmarks, and mistakes as KaTeX-ready Markdown.
          </p>
        </div>
        <button
          type="button"
          id="exportStudySheetBtn"
          onClick={handleExportMarkdown}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] cursor-pointer shrink-0"
        >
          <Download size={11} />
          <span>Export .md</span>
        </button>
        {exportNotice && (
          <div className="w-full text-[10.5px] font-semibold text-[var(--green)] inline-flex items-center gap-1">
            <Sparkles size={10} />
            <span>{exportNotice}</span>
          </div>
        )}
      </div>
    </div>
  );
});
