import { ArrowUpDown, ExternalLink, Filter, Play, Search } from 'lucide-react';
import { memo, useDeferredValue, useMemo, useState } from 'react';
import {
  CH12_ALL_PYQ_ROWS,
  CH12_CMI_PYQS,
  CH12_ISI_PYQS,
  CH12_PYQ_SUMMARY,
  CMI_2015_B5_VERIFICATION_NOTE,
  type PyqPaperType,
} from '../../data/ch12';
import { getContentId } from '../../data/contentIdentity';
import type {
  AdaptivePyqTarget,
  AdaptiveRevisionPlan,
} from '../../engine/revisionPlanner';
import type {
  CreateCustomGuidedSessionParams,
  CustomGuidedSessionEntry,
} from '../../engine/sessionLifecycle';
import { SM_BREAKPOINT_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { MathText } from '../MathText';

export type PyqFilterChip = 'All' | 'ISI' | 'CMI' | PyqPaperType;

const PYQ_CHIPS: PyqFilterChip[] = [
  'All',
  'ISI',
  'ISI UGA',
  'ISI UGB',
  'CMI',
  'CMI Part A',
  'CMI Part B',
  'CMI Part C',
];

const AVAILABLE_YEARS = Array.from(new Set(CH12_ALL_PYQ_ROWS.map((r) => r.year)));

const PYQ_CHIP_COUNTS: Record<PyqFilterChip, number> = {
  All: CH12_ALL_PYQ_ROWS.length,
  ISI: CH12_ISI_PYQS.length,
  'ISI UGA': CH12_ISI_PYQS.filter((r) => r.paperType === 'ISI UGA').length,
  'ISI UGB': CH12_ISI_PYQS.filter((r) => r.paperType === 'ISI UGB').length,
  CMI: CH12_CMI_PYQS.length,
  'CMI Part A': CH12_CMI_PYQS.filter((r) => r.paperType === 'CMI Part A').length,
  'CMI Part B': CH12_CMI_PYQS.filter((r) => r.paperType === 'CMI Part B').length,
  'CMI Part C': CH12_CMI_PYQS.filter((r) => r.paperType === 'CMI Part C').length,
};

function getPyqStatusBadgeClass(statusLabel: string): string {
  if (statusLabel === 'Needs Review') {
    return 'bg-[var(--red-soft)] text-[var(--red)]';
  }
  if (statusLabel === 'Solid') {
    return 'bg-[var(--green-soft)] text-[var(--green)]';
  }
  if (statusLabel === 'Due Now') {
    return 'bg-[var(--gold-soft)] text-[var(--gold)]';
  }
  return 'bg-[var(--btn-hover)] text-[var(--muted)]';
}

interface PyqExplorerTabProps {
  initialPyqFilter?: PyqFilterChip;
  revisionPlan?: AdaptiveRevisionPlan;
  onStartCustomSession?: (params: CreateCustomGuidedSessionParams) => void;
  onJumpTo: (chapter: number, id: string) => void;
}

export const PyqExplorerTab = memo(function PyqExplorerTab({
  initialPyqFilter = 'All',
  revisionPlan,
  onStartCustomSession,
  onJumpTo,
}: PyqExplorerTabProps) {
  const [pyqChip, setPyqChip] = useState<PyqFilterChip>(initialPyqFilter);
  const [pyqYear, setPyqYear] = useState<string>('All');
  const [pyqChapter, setPyqChapter] = useState<number | 'All'>('All');
  const [pyqQuery, setPyqQuery] = useState('');
  const [hideRepeats, setHideRepeats] = useState(false);
  const [adaptiveOrder, setAdaptiveOrder] = useState(false);
  const deferredQuery = useDeferredValue(pyqQuery);
  const isDesktop = useMediaQuery(SM_BREAKPOINT_QUERY, true);

  const pyqPriorityById = useMemo(() => {
    const map = new Map<string, AdaptivePyqTarget>();
    if (!revisionPlan) return map;
    for (const p of revisionPlan.pyqPriorities) {
      map.set(p.pyqKey, p);
    }
    return map;
  }, [revisionPlan]);

  const filteredPyqs = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    const matched = CH12_ALL_PYQ_ROWS.filter((row) => {
      if (hideRepeats && row.isRepeat) return false;
      if (pyqChip === 'ISI' && row.exam !== 'ISI') return false;
      if (pyqChip === 'CMI' && row.exam !== 'CMI') return false;
      if (
        pyqChip !== 'All' &&
        pyqChip !== 'ISI' &&
        pyqChip !== 'CMI' &&
        row.paperType !== pyqChip
      ) {
        return false;
      }
      if (pyqYear !== 'All' && row.year !== pyqYear) return false;
      if (pyqChapter !== 'All' && row.chapter !== pyqChapter) return false;
      if (!q) return true;
      return (
        row.year.toLowerCase().includes(q) ||
        row.paperQ.toLowerCase().includes(q) ||
        row.topicTag.toLowerCase().includes(q) ||
        row.keyIdea.toLowerCase().includes(q) ||
        row.locationLabel.toLowerCase().includes(q) ||
        `#ch${row.chapter}/${row.targetId}`.toLowerCase().includes(q) ||
        row.exam.toLowerCase().includes(q)
      );
    });
    if (!adaptiveOrder || pyqPriorityById.size === 0) return matched;
    return [...matched].sort((a, b) => {
      const pa = pyqPriorityById.get(a.id)?.priorityScore ?? 0;
      const pb = pyqPriorityById.get(b.id)?.priorityScore ?? 0;
      return pb - pa;
    });
  }, [
    adaptiveOrder,
    hideRepeats,
    pyqChapter,
    pyqChip,
    pyqPriorityById,
    deferredQuery,
    pyqYear,
  ]);

  const handleLaunchFilteredPyqDrill = () => {
    if (!onStartCustomSession || pyqPriorityById.size === 0) return;
    const candidates = [...filteredPyqs]
      .sort((a, b) => {
        const pa = pyqPriorityById.get(a.id)?.priorityScore ?? 0;
        const pb = pyqPriorityById.get(b.id)?.priorityScore ?? 0;
        return pb - pa;
      })
      .map((row) => pyqPriorityById.get(row.id))
      .filter(
        (entry): entry is AdaptivePyqTarget => Boolean(entry && entry.targetItem)
      );
    const seenContentIds = new Set<string>();
    const entries: CustomGuidedSessionEntry[] = [];
    for (const entry of candidates) {
      const contentId = getContentId(entry.targetItem!);
      if (seenContentIds.has(contentId)) continue;
      seenContentIds.add(contentId);
      entries.push({
        item: entry.targetItem!,
        roleLabel: entry.statusLabel,
        reason: `${entry.label} · ${entry.reason}`,
      });
    }
    if (entries.length === 0) return;
    const launchCount = Math.min(4, entries.length);
    onStartCustomSession({
      preset: 'weak_review',
      title: `PYQ Drill (${pyqChip})`,
      subtitle: `${launchCount} high-yield exam ${launchCount === 1 ? 'target' : 'targets'}`,
      entries,
      maxItems: 4,
    });
  };

  return (
    <div className="space-y-3">
      {/* Search & Multi-Facet Filter Bar */}
      <div className="sketch-card px-3.5 py-3 space-y-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative w-full sm:flex-1 sm:min-w-[230px] min-w-0 flex items-center">
            <Search
              size={14}
              className="absolute left-3 text-[var(--muted)] pointer-events-none"
            />
            <input
              id="pyqSearchInput"
              type="text"
              value={pyqQuery}
              onChange={(e) => setPyqQuery(e.target.value)}
              placeholder="Search 101 ISI & 26 CMI rows (e.g. 2026, UGB Q8, Carrom, Hadamard, Magic Square, ch11/l2.5)…"
              className="w-full h-9 pl-9 pr-3 rounded-xl text-[12.5px] bg-[var(--bg)] border border-[var(--island-border)] text-[var(--ink)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <Filter size={13} className="text-[var(--muted)]" />
            <select
              aria-label="Filter by year"
              value={pyqYear}
              onChange={(e) => setPyqYear(e.target.value)}
              className="h-8 px-2 rounded-lg text-[12px] font-semibold bg-[var(--bg)] border border-[var(--island-border)] text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            >
              <option value="All">All Years</option>
              {AVAILABLE_YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by chapter"
              value={pyqChapter === 'All' ? 'All' : String(pyqChapter)}
              onChange={(e) =>
                setPyqChapter(e.target.value === 'All' ? 'All' : Number(e.target.value))
              }
              className="h-8 px-2 rounded-lg text-[12px] font-semibold bg-[var(--bg)] border border-[var(--island-border)] text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            >
              <option value="All">All Chapters (1–11)</option>
              {CH12_PYQ_SUMMARY.map((s) => (
                <option key={s.chapter} value={s.chapter}>
                  Ch. {s.chapter} ({s.total} unique)
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setHideRepeats((h) => !h)}
              className={`step-pill ${hideRepeats ? 'active' : ''}`}
              title="Toggle hiding the 11 exact cross-paper repeats between 2015/2016/2026 archives"
            >
              {hideRepeats ? 'Unique Only (116)' : 'Show All 127 (+11 rep.)'}
            </button>
          </div>
        </div>

        {/* Paper-Type Filter Chips */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 flex-wrap">
            {PYQ_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setPyqChip(chip)}
                className={`step-pill ${pyqChip === chip ? 'active' : ''}`}
              >
                {chip} ({PYQ_CHIP_COUNTS[chip]})
              </button>
            ))}
          </div>
          <span className="text-[11.5px] font-bold text-[var(--accent)]">
            Showing {filteredPyqs.length} rows
          </span>
          {revisionPlan && (
            <button
              type="button"
              onClick={() => setAdaptiveOrder((v) => !v)}
              className={`step-pill ${adaptiveOrder ? 'active' : ''}`}
            >
              <ArrowUpDown size={11} />
              <span>{adaptiveOrder ? 'Sorted: Exam Priority' : 'Sort: Adaptive Priority'}</span>
            </button>
          )}
          {onStartCustomSession && revisionPlan && filteredPyqs.length > 0 && (
            <button
              type="button"
              id="drillPriorityPyqsBtn"
              onClick={handleLaunchFilteredPyqDrill}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[var(--accent)] text-white cursor-pointer"
            >
              <Play size={11} />
              <span>Drill Top 4 PYQs</span>
            </button>
          )}
        </div>
      </div>

      {/* CMI 2015 B5 Verification Callout when CMI visible */}
      {(pyqChip === 'All' || pyqChip === 'CMI' || pyqChip === 'CMI Part B') && (
        <div className="rounded-xl px-3.5 py-2 bg-[var(--gold-soft)]/70 border border-[var(--gold)]/35 text-[12px] text-[var(--ink)] flex items-center justify-between gap-2 flex-wrap">
          <div className="min-w-0 flex-1">
            <strong className="text-[var(--gold)] mr-1.5">CMI 2015 B5 Verification Note:</strong>
            <MathText text={CMI_2015_B5_VERIFICATION_NOTE} />
          </div>
          <button
            type="button"
            onClick={() => onJumpTo(1, 'l2.2')}
            className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold bg-[var(--island-bg)] text-[var(--accent)] border border-[var(--accent-border)] cursor-pointer"
          >
            <span>Open #ch1/l2.2</span>
            <ExternalLink size={10} />
          </button>
        </div>
      )}

      {/* Main Searchable & Clickable PYQ Directory (single active viewport layout) */}
      {isDesktop ? (
        <div className="sketch-card overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-[var(--btn-hover)]/70 border-b border-[var(--island-border)] text-[11px] uppercase tracking-wide text-[var(--muted)]">
                <th className="py-2 px-3 w-[8%] font-bold">Year</th>
                <th className="py-2 px-3 w-[16%] font-bold">Paper / Q#</th>
                <th className="py-2 px-3 w-[17%] font-bold">Topic Tag</th>
                <th className="py-2 px-3 w-[13%] font-bold">Location</th>
                <th className="py-2 px-3 w-[46%] font-bold">Core Technique / Key Idea</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--island-border)]/70">
              {filteredPyqs.map((row) => {
                const pyqMetaInfo = pyqPriorityById.get(row.id);
                return (
                <tr
                  key={row.id}
                  onClick={() => onJumpTo(row.chapter, row.targetId)}
                  className="align-top hover:bg-[var(--accent-soft)]/45 cursor-pointer transition-colors"
                  title={`Open #ch${row.chapter}/${row.targetId}`}
                >
                  <td className="py-2 px-3 font-bold text-[var(--ink)] whitespace-nowrap">
                    {row.year}
                  </td>
                  <td className="py-2 px-3 whitespace-nowrap">
                    <span
                      className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-bold mr-1.5 ${
                        row.exam === 'ISI'
                          ? 'bg-[var(--blue)]/15 text-[var(--blue)]'
                          : 'bg-[var(--red)]/15 text-[var(--red)]'
                      }`}
                    >
                      {row.exam}
                    </span>
                    <span className="font-bold text-[var(--ink)]">{row.paperQ}</span>
                    {row.isRepeat && (
                      <span className="ml-1.5 px-1 py-0.5 rounded text-[9.5px] font-bold bg-[var(--btn-hover)] text-[var(--muted)]">
                        Repeat
                      </span>
                    )}
                    {pyqMetaInfo && (
                      <span
                        className={`ml-1.5 px-1.5 py-0.5 rounded text-[9.5px] font-bold ${getPyqStatusBadgeClass(
                          pyqMetaInfo.statusLabel
                        )}`}
                      >
                        {pyqMetaInfo.statusLabel}
                      </span>
                    )}
                  </td>
                  <td className="py-2 px-3 font-semibold text-[var(--ink)]">{row.topicTag}</td>
                  <td className="py-2 px-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onJumpTo(row.chapter, row.targetId);
                      }}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] cursor-pointer"
                    >
                      <span>#ch{row.chapter}/{row.targetId}</span>
                      <ExternalLink size={10} />
                    </button>
                  </td>
                  <td className="py-2.5 px-3 text-[var(--ink)]/82 leading-[1.65]">
                    <MathText text={row.keyIdea} />
                  </td>
                </tr>
              );
              })}
              {filteredPyqs.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-[var(--muted)] font-semibold">
                    No PYQ entries match the current filter. Clear search or reset filters above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-2.5" aria-label="PYQ Directory Cards">
          {filteredPyqs.map((row) => {
            const pyqMetaInfo = pyqPriorityById.get(row.id);
            return (
            <button
              key={`m-pyq-${row.id}`}
              type="button"
              onClick={() => onJumpTo(row.chapter, row.targetId)}
              className="sketch-card ch12-cv-row w-full text-left p-3 space-y-1.5 cursor-pointer active:scale-[0.99] transition-transform"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      row.exam === 'ISI'
                        ? 'bg-[var(--blue)]/15 text-[var(--blue)]'
                        : 'bg-[var(--red)]/15 text-[var(--red)]'
                    }`}
                  >
                    {row.exam}
                  </span>
                  <span className="text-[12.5px] font-bold text-[var(--ink)]">
                    {row.year} · {row.paperQ}
                  </span>
                  {row.isRepeat && (
                    <span className="px-1.5 py-0.5 rounded text-[9.5px] font-bold bg-[var(--btn-hover)] text-[var(--muted)]">
                      Repeat
                    </span>
                  )}
                  {pyqMetaInfo && (
                    <span
                      className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold ${getPyqStatusBadgeClass(
                        pyqMetaInfo.statusLabel
                      )}`}
                    >
                      {pyqMetaInfo.statusLabel}
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]">
                  <span>#ch{row.chapter}/{row.targetId}</span>
                  <ExternalLink size={10} />
                </span>
              </div>
              <div className="text-[13.5px] font-bold text-[var(--ink)] leading-snug">{row.topicTag}</div>
              <div className="text-[13px] text-[var(--muted)] leading-relaxed">
                <MathText text={row.keyIdea} />
              </div>
            </button>
            );
          })}
          {filteredPyqs.length === 0 && (
            <div className="sketch-card py-6 px-4 text-center text-[12.5px] text-[var(--muted)] font-semibold">
              No PYQ entries match the current filter. Clear search or reset filters above.
            </div>
          )}
        </div>
      )}

      {/* Table 12.20: Chapter-by-Chapter PYQ Distribution Summary */}
      <div className="sketch-card px-4 py-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <span className="proof-badge">Table 12.20</span>
            <h3 className="text-[14.5px] font-bold text-[var(--ink)] mt-1 mb-0">
              Chapter-by-Chapter Official ISI &amp; CMI PYQ Distribution (2010–2026)
            </h3>
          </div>
          <span className="text-[11.5px] font-semibold text-[var(--muted)]">
            Click any chapter row to filter the directory above
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[var(--island-border)]">
          <table className="w-full text-left border-collapse text-[12px]">
            <thead>
              <tr className="bg-[var(--btn-hover)]/70 border-b border-[var(--island-border)] text-[11px] uppercase tracking-wide text-[var(--muted)]">
                <th className="py-2 px-3 font-bold">Chapter</th>
                <th className="py-2 px-3 font-bold">Chapter Focus</th>
                <th className="py-2 px-3 text-center font-bold">Unique ISI</th>
                <th className="py-2 px-3 text-center font-bold">CMI</th>
                <th className="py-2 px-3 text-center font-bold">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--island-border)]/70">
              {CH12_PYQ_SUMMARY.map((s) => (
                <tr
                  key={s.chapter}
                  onClick={() => {
                    setPyqChapter(s.chapter);
                    setPyqChip('All');
                    setPyqYear('All');
                  }}
                  className={`cursor-pointer transition-colors ${
                    pyqChapter === s.chapter
                      ? 'bg-[var(--accent-soft)]/70'
                      : 'hover:bg-[var(--btn-hover)]/40'
                  }`}
                >
                  <td className="py-2 px-3 font-bold text-[var(--accent)] whitespace-nowrap">
                    Chapter {s.chapter}
                  </td>
                  <td className="py-2 px-3 text-[var(--ink)]">{s.focus}</td>
                  <td className="py-2 px-3 text-center font-semibold text-[var(--ink)] whitespace-nowrap">
                    {s.uniqueIsi}
                    {s.repeatIsi > 0 && (
                      <span className="text-[10.5px] text-[var(--muted)] ml-1">
                        (+{s.repeatIsi} rep.)
                      </span>
                    )}
                  </td>
                  <td className="py-2 px-3 text-center font-semibold text-[var(--ink)]">
                    {s.cmi}
                  </td>
                  <td className="py-2 px-3 text-center font-bold text-[var(--accent)]">
                    {s.total}
                  </td>
                </tr>
              ))}
              <tr
                onClick={() => setPyqChapter('All')}
                className="bg-[var(--btn-hover)]/60 font-bold text-[var(--ink)] cursor-pointer"
              >
                <td className="py-2.5 px-3">All</td>
                <td className="py-2.5 px-3">Total Official PYQs (2010–2026)</td>
                <td className="py-2.5 px-3 text-center">90 (+11 rep.)</td>
                <td className="py-2.5 px-3 text-center">26</td>
                <td className="py-2.5 px-3 text-center text-[var(--accent)]">116</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
});
