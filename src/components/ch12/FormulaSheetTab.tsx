import { ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { memo, useDeferredValue, useMemo, useState } from 'react';
import { CH12_FORMULA_CARDS, CH12_TRIAGE_PROTOCOL } from '../../data/ch12';
import { SM_BREAKPOINT_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { MathText } from '../MathText';

interface FormulaSheetTabProps {
  onJumpTo: (chapter: number, id: string) => void;
}

export const FormulaSheetTab = memo(function FormulaSheetTab({ onJumpTo }: FormulaSheetTabProps) {
  const [formulaCardFilter, setFormulaCardFilter] = useState<number | 'All'>('All');
  const [formulaQuery, setFormulaQuery] = useState('');
  const deferredQuery = useDeferredValue(formulaQuery);
  const isDesktop = useMediaQuery(SM_BREAKPOINT_QUERY, true);

  const filteredFormulaCards = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return CH12_FORMULA_CARDS.filter(
      (c) => formulaCardFilter === 'All' || c.num === formulaCardFilter
    )
      .map((card) => {
        if (!q) return card;
        const cardMatch =
          card.title.toLowerCase().includes(q) ||
          card.tableLabel.toLowerCase().includes(q) ||
          card.caption.toLowerCase().includes(q);
        if (cardMatch) return card;
        const rows = card.rows.filter(
          (r) =>
            r.concept.toLowerCase().includes(q) ||
            r.formula.toLowerCase().includes(q) ||
            r.traps.toLowerCase().includes(q) ||
            r.refs.some((ref) => ref.label.toLowerCase().includes(q))
        );
        return { ...card, rows };
      })
      .filter((card) => card.rows.length > 0);
  }, [formulaCardFilter, deferredQuery]);

  return (
    <div className="space-y-3">
      {/* Search & Quick Card Selector */}
      <div className="sketch-card px-3.5 py-2.5 space-y-2">
        <div className="relative flex items-center">
          <Search
            size={14}
            className="absolute left-3 text-[var(--muted)] pointer-events-none"
          />
          <input
            type="text"
            value={formulaQuery}
            onChange={(e) => setFormulaQuery(e.target.value)}
            placeholder={`Search all ${CH12_FORMULA_CARDS.length} formula cards (e.g. Bézout, Frobenius, Wolstenholme, LTE, Kronecker, Pell)…`}
            className="w-full h-9 pl-9 pr-3 rounded-xl text-[12.5px] bg-[var(--bg)] border border-[var(--island-border)] text-[var(--ink)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)]"
          />
        </div>
        <div className="flex items-center gap-1 flex-wrap">
          <button
            type="button"
            onClick={() => setFormulaCardFilter('All')}
            className={`step-pill ${formulaCardFilter === 'All' ? 'active' : ''}`}
          >
            All {CH12_FORMULA_CARDS.length} Cards
          </button>
          {CH12_FORMULA_CARDS.map((c) => (
            <button
              key={c.num}
              type="button"
              onClick={() => setFormulaCardFilter(c.num)}
              className={`step-pill ${formulaCardFilter === c.num ? 'active' : ''}`}
            >
              {c.chapters.length === 1 ? `Ch.${c.chapters[0]}` : `Ch.${c.chapters.join('&')}`}
            </button>
          ))}
        </div>
      </div>

      {/* Cards List */}
      {filteredFormulaCards.map((card) => (
        <div key={card.num} className="sketch-card ch12-cv-card px-4 py-3.5 space-y-2.5">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="proof-badge">{card.tableLabel}</span>
                <span className="text-[11px] font-bold text-[var(--muted)]">
                  Sec. {card.section} · Card #{card.num}/{CH12_FORMULA_CARDS.length}
                </span>
              </div>
              <h3 className="text-[15.5px] font-bold text-[var(--ink)] mt-1 mb-0">
                {card.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onJumpTo(card.primaryTarget.chapter, card.primaryTarget.targetId)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] hover:underline cursor-pointer"
            >
              <span>Open Chapter Flagship</span>
              <ExternalLink size={11} />
            </button>
          </div>

          {isDesktop ? (
            /* Desktop Table */
            <div className="overflow-x-auto rounded-xl border border-[var(--island-border)]">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead>
                  <tr className="bg-[var(--btn-hover)]/70 border-b border-[var(--island-border)] text-[11px] uppercase tracking-wide text-[var(--muted)]">
                    <th className="py-2.5 px-3.5 w-[23%] font-bold">Concept / Result</th>
                    <th className="py-2.5 px-3.5 w-[42%] font-bold">Exact Formula / Statement</th>
                    <th className="py-2.5 px-3.5 w-[35%] font-bold">Conditions &amp; Edge Cases</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--island-border)]/70">
                  {card.rows.map((row, idx) => (
                    <tr
                      key={`${card.num}-${idx}`}
                      className="align-top hover:bg-[var(--btn-hover)]/30 transition-colors"
                    >
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-[var(--ink)] leading-snug">
                          <MathText text={row.concept} />
                        </div>
                        <div className="flex items-center gap-1 flex-wrap mt-1.5">
                          {row.refs.map((ref) => (
                            <button
                              key={`${ref.chapter}-${ref.targetId}`}
                              type="button"
                              onClick={() => onJumpTo(ref.chapter, ref.targetId)}
                              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10.5px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] hover:brightness-95 cursor-pointer"
                              title={`Jump to #ch${ref.chapter}/${ref.targetId}`}
                            >
                              <span>{ref.label}</span>
                              <ExternalLink size={9} />
                            </button>
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-3.5 text-[var(--ink)] leading-[1.7]">
                        <MathText text={row.formula} />
                      </td>
                      <td className="py-3 px-3.5 text-[var(--ink)]/80 leading-[1.68]">
                        <MathText text={row.traps} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            /* Mobile Stacked Cards */
            <div className="space-y-2.5" aria-label={`${card.title} Formula Cards`}>
              {card.rows.map((row, idx) => (
                <div
                  key={`m-${card.num}-${idx}`}
                  className="ch12-cv-row rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/80 p-3 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div className="text-[14px] font-bold text-[var(--ink)] leading-snug">
                      <MathText text={row.concept} />
                    </div>
                    <div className="flex items-center gap-1 flex-wrap">
                      {row.refs.map((ref) => (
                        <button
                          key={`m-${ref.chapter}-${ref.targetId}`}
                          type="button"
                          onClick={() => onJumpTo(ref.chapter, ref.targetId)}
                          className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[11px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] cursor-pointer"
                        >
                          <span>{ref.label}</span>
                          <ExternalLink size={9} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="text-[14px] text-[var(--ink)] leading-[1.65] px-2.5 py-2 rounded-lg bg-[var(--chip-bg)] border border-[var(--chip-border)] overflow-x-auto">
                    <MathText text={row.formula} />
                  </div>
                  <div className="text-[13px] text-[var(--muted)] leading-relaxed">
                    <span className="font-bold text-[var(--gold)] mr-1">Note:</span>
                    <MathText text={row.traps} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* 90-Second Exam-Hall Triage Protocol */}
      <div className="sketch-card px-4 py-3.5 border-l-4 border-l-[var(--gold)] space-y-2.5">
        <div className="flex items-center gap-2">
          <ShieldCheck size={16} className="text-[var(--gold)]" />
          <h3 className="text-[14.5px] font-bold text-[var(--ink)] m-0">
            Problem-Solving Checklist (First 90 Seconds)
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {CH12_TRIAGE_PROTOCOL.map((step) => (
            <div
              key={step.num}
              className="rounded-xl bg-[var(--bg)]/80 border border-[var(--island-border)] px-3 py-2.5 space-y-1"
            >
              <div className="text-[12px] font-bold text-[var(--accent)]">
                {step.num}. {step.title}
              </div>
              <div className="text-[12px] text-[var(--ink)] leading-relaxed">
                <MathText text={step.body} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});
