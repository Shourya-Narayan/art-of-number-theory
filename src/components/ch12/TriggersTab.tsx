import { AlertTriangle, ExternalLink, Search } from 'lucide-react';
import { memo, useDeferredValue, useMemo, useState } from 'react';
import { CH12_TRIGGER_SIGNALS } from '../../data/ch12';
import { filterTriggersByConcept } from '../../engine/conceptSearch';
import { SM_BREAKPOINT_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { MathText } from '../MathText';

interface TriggersTabProps {
  onJumpTo: (chapter: number, id: string) => void;
}

const TRIGGER_PART_COUNTS = {
  I: CH12_TRIGGER_SIGNALS.filter((tr) => tr.part === 'I').length,
  II: CH12_TRIGGER_SIGNALS.filter((tr) => tr.part === 'II').length,
  III: CH12_TRIGGER_SIGNALS.filter((tr) => tr.part === 'III').length,
};

const TRIGGER_PARTS = [
  { key: 'All', label: `All Signals (${CH12_TRIGGER_SIGNALS.length})` },
  { key: 'I', label: `Part I · Ch.1–4 (${TRIGGER_PART_COUNTS.I})` },
  { key: 'II', label: `Part II · Ch.5–8 (${TRIGGER_PART_COUNTS.II})` },
  { key: 'III', label: `Part III · Ch.9–11 (${TRIGGER_PART_COUNTS.III})` },
] as const;

export const TriggersTab = memo(function TriggersTab({ onJumpTo }: TriggersTabProps) {
  const [triggerQuery, setTriggerQuery] = useState('');
  const [triggerPart, setTriggerPart] = useState<'All' | 'I' | 'II' | 'III'>('All');
  const deferredQuery = useDeferredValue(triggerQuery);
  const isDesktop = useMediaQuery(SM_BREAKPOINT_QUERY, true);

  const filteredTriggers = useMemo(() => {
    const byPart =
      triggerPart === 'All'
        ? CH12_TRIGGER_SIGNALS
        : CH12_TRIGGER_SIGNALS.filter((tr) => tr.part === triggerPart);
    const q = deferredQuery.trim();
    return q ? filterTriggersByConcept(byPart, q) : byPart;
  }, [triggerPart, deferredQuery]);

  return (
    <div className="space-y-3">
      <div className="sketch-card px-3.5 py-2.5 space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative w-full sm:flex-1 sm:min-w-[220px] min-w-0 flex items-center">
            <Search
              size={14}
              className="absolute left-3 text-[var(--muted)] pointer-events-none"
            />
            <input
              id="triggerSearchInput"
              type="text"
              value={triggerQuery}
              onChange={(e) => setTriggerQuery(e.target.value)}
              placeholder={`Filter all ${CH12_TRIGGER_SIGNALS.length} signals (e.g. Dirichlet, Frobenius, Miller-Rabin, LTE, Kronecker, Farey)…`}
              className="w-full h-9 pl-9 pr-3 rounded-xl text-[12.5px] bg-[var(--bg)] border border-[var(--island-border)] text-[var(--ink)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)]"
            />
          </div>
          <span className="text-[11.5px] font-bold text-[var(--muted)]">
            Showing {filteredTriggers.length} / {CH12_TRIGGER_SIGNALS.length} signals
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {TRIGGER_PARTS.map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => setTriggerPart(p.key)}
              className={`step-pill ${triggerPart === p.key ? 'active' : ''}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {isDesktop ? (
        /* Desktop Table */
        <div className="sketch-card overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-[var(--btn-hover)]/70 border-b border-[var(--island-border)] text-[11px] uppercase tracking-wide text-[var(--muted)]">
                <th className="py-2.5 px-3 w-[5%] font-bold">#</th>
                <th className="py-2.5 px-3 w-[27%] font-bold">Pattern</th>
                <th className="py-2.5 px-3 w-[36%] font-bold">First Move</th>
                <th className="py-2.5 px-3 w-[32%] font-bold">Follow-Up &amp; Watch Out</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--island-border)]/70">
              {filteredTriggers.map((tr) => (
                <tr
                  key={tr.id}
                  className="align-top hover:bg-[var(--btn-hover)]/35 transition-colors"
                >
                  <td className="py-2.5 px-3 font-bold text-[var(--accent)]">
                    #{tr.id}
                    <div className="text-[10px] font-semibold text-[var(--muted)] mt-0.5">
                      Ch.{tr.chapter}
                    </div>
                  </td>
                  <td className="py-2.5 px-3 font-semibold text-[var(--ink)] leading-snug">
                    <MathText text={tr.signal} />
                    <div className="flex items-center gap-1 flex-wrap mt-1.5">
                      {tr.refs.map((ref) => (
                        <button
                          key={`${tr.id}-${ref.chapter}-${ref.targetId}`}
                          type="button"
                          onClick={() => onJumpTo(ref.chapter, ref.targetId)}
                          className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10.5px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] hover:brightness-95 cursor-pointer"
                        >
                          <span>{ref.label}</span>
                          <ExternalLink size={9} />
                        </button>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-3.5 text-[var(--ink)] leading-[1.68]">
                    <MathText text={tr.firstStrike} />
                  </td>
                  <td className="py-3 px-3.5 text-[var(--ink)]/82 leading-[1.68]">
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[var(--red)] mr-1">
                      <AlertTriangle size={11} />
                      Watch out:
                    </span>
                    <MathText text={tr.secondStrike} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* Mobile Stacked Signal Cards */
        <div className="space-y-2.5" aria-label="Trigger Signal Cards">
          {filteredTriggers.map((tr) => (
            <div key={`m-tr-${tr.id}`} className="sketch-card ch12-cv-row p-3 space-y-2">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <span className="proof-badge">#{tr.id}</span>
                  <span className="text-[11px] font-bold text-[var(--muted)]">
                    Ch.{tr.chapter}
                  </span>
                </div>
                <div className="flex items-center gap-1 flex-wrap">
                  {tr.refs.map((ref) => (
                    <button
                      key={`m-${tr.id}-${ref.chapter}-${ref.targetId}`}
                      type="button"
                      onClick={() => onJumpTo(ref.chapter, ref.targetId)}
                      className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[10.5px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] cursor-pointer"
                    >
                      <span>{ref.label}</span>
                      <ExternalLink size={9} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="text-[14px] font-bold text-[var(--ink)] leading-snug">
                <MathText text={tr.signal} />
              </div>
              <div className="text-[13.5px] text-[var(--ink)] leading-[1.65] px-2.5 py-2 rounded-lg bg-[var(--chip-bg)] border border-[var(--chip-border)]">
                <span className="text-[10.5px] font-bold uppercase tracking-wide text-[var(--accent)] block mb-0.5">
                  First Move
                </span>
                <MathText text={tr.firstStrike} />
              </div>
              <div className="text-[12px] text-[var(--muted)] leading-relaxed">
                <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[var(--red)] mr-1">
                  <AlertTriangle size={11} />
                  Watch out:
                </span>
                <MathText text={tr.secondStrike} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
});
