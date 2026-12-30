import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Lightbulb,
  PencilLine,
  XCircle,
} from 'lucide-react';
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import type { BoardAccent, ConceptBoardSpec, VisualLabSpec } from '../../data/boards/types';
import { shouldShowStepNote } from '../../engine/stepNarrative';
import { MathBlock, MathText } from '../MathText';
import { StructuredMathText } from '../StructuredMathText';

const FOCUS_RING_CLASS =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]';

const ACCENT_VAR: Record<BoardAccent, string> = {
  accent: 'var(--accent)',
  blue: 'var(--blue)',
  gold: 'var(--gold)',
  green: 'var(--green)',
  violet: 'var(--violet)',
  red: 'var(--red)',
};

const SOFT_VAR: Record<BoardAccent, string> = {
  accent: 'var(--accent-soft)',
  blue: 'var(--blue-soft)',
  gold: 'var(--gold-soft)',
  green: 'var(--green-soft)',
  violet: 'var(--violet-soft)',
  red: 'color-mix(in srgb, var(--red) 14%, transparent)',
};

interface BranchArrows {
  width: number;
  height: number;
  sx: number;
  sy: number;
  lx: number;
  ly: number;
  rx: number;
  ry: number;
}

function buildArrowHead(x1: number, y1: number, x2: number, y2: number, len = 10): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  const spread = 0.44;
  const cosA = Math.cos(spread);
  const sinA = Math.sin(spread);
  const p1x = x2 - len * (ux * cosA - uy * sinA);
  const p1y = y2 - len * (ux * sinA + uy * cosA);
  const p2x = x2 - len * (ux * cosA + uy * sinA);
  const p2y = y2 - len * (-ux * sinA + uy * cosA);
  return `M ${p1x.toFixed(1)} ${p1y.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${p2x.toFixed(1)} ${p2y.toFixed(1)}`;
}

function useBranchArrows(
  enabled: boolean,
  containerRef: React.RefObject<HTMLDivElement | null>,
  topRef: React.RefObject<HTMLDivElement | null>,
  leftRef: React.RefObject<HTMLDivElement | null>,
  rightRef: React.RefObject<HTMLDivElement | null>,
  depsKey: string
): BranchArrows | null {
  const [arrows, setArrows] = useState<BranchArrows | null>(null);

  const measure = useCallback(() => {
    if (!enabled) {
      setArrows(null);
      return;
    }
    const root = containerRef.current;
    const topEl = topRef.current;
    const leftEl = leftRef.current;
    const rightEl = rightRef.current;
    if (!root || !topEl || !leftEl || !rightEl) return;

    const rootRect = root.getBoundingClientRect();
    const topRect = topEl.getBoundingClientRect();
    const leftRect = leftEl.getBoundingClientRect();
    const rightRect = rightEl.getBoundingClientRect();

    if (Math.abs(leftRect.top - rightRect.top) > 40 || leftRect.top <= topRect.bottom + 8) {
      setArrows(null);
      return;
    }

    setArrows({
      width: rootRect.width,
      height: rootRect.height,
      sx: topRect.left + topRect.width / 2 - rootRect.left,
      sy: topRect.bottom - rootRect.top + 5,
      lx: leftRect.left + leftRect.width / 2 - rootRect.left,
      ly: leftRect.top - rootRect.top - 6,
      rx: rightRect.left + rightRect.width / 2 - rootRect.left,
      ry: rightRect.top - rootRect.top - 6,
    });
  }, [enabled, containerRef, topRef, leftRef, rightRef]);

  useEffect(() => {
    measure();
    const raf = window.requestAnimationFrame(measure);
    const root = containerRef.current;
    if (!root || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => {
        window.cancelAnimationFrame(raf);
        window.removeEventListener('resize', measure);
      };
    }
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [measure, containerRef, depsKey]);

  return arrows;
}

function normalizeAnswer(raw: string): string {
  return raw.trim().replace(/\s+/g, '').replace(/,/g, '').toLowerCase();
}

function VisualLabBlock({ lab }: { lab: VisualLabSpec }) {
  if (lab.kind === 'step-ladder') {
    return (
      <div className="pt-3 border-t border-[var(--island-border)] space-y-3">
        <div className="space-y-0.5">
          <div className="hand-heading text-[20px] sm:text-[21px] font-bold text-[var(--ink)]">
            <MathText text={lab.heading} disableLinks />
          </div>
          {lab.caption && (
            <p className="m-0 text-[14px] leading-[1.65] text-[var(--muted)]">
              <MathText text={lab.caption} />
            </p>
          )}
        </div>
        <div className="rounded-2xl border border-[var(--island-border)] bg-[var(--bg)] px-4 py-4 space-y-3">
          <div className="flex flex-wrap items-center gap-y-3 gap-x-2">
            {lab.nodes.map((node, idx) => {
              const tone = node.tone ?? 'blue';
              return (
                <div key={idx} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <div className="flex flex-col items-center px-0.5 text-[var(--muted)]">
                      {lab.arrowLabel && (
                        <span className="text-[11px] font-bold text-[var(--accent)] leading-none mb-0.5">
                          <MathText text={lab.arrowLabel} disableLinks />
                        </span>
                      )}
                      <ArrowRight size={15} className="text-[var(--muted)]" />
                    </div>
                  )}
                  <div className="flex flex-col items-center gap-1">
                    <span
                      className="inline-flex items-center px-3 py-1.5 rounded-xl border text-[15px] font-semibold"
                      style={{
                        borderColor: `color-mix(in srgb, ${ACCENT_VAR[tone]} 52%, var(--island-border))`,
                        backgroundColor: `color-mix(in srgb, ${SOFT_VAR[tone]} 32%, var(--bg))`,
                      }}
                    >
                      <MathText text={`$${node.math}$`} disableLinks />
                    </span>
                    {node.sublabel && (
                      <span className="text-[12px] text-[var(--muted)] text-center leading-tight">
                        <MathText text={node.sublabel} disableLinks />
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          {lab.footer && (
            <p className="m-0 pt-2 border-t border-[var(--island-border)]/70 text-[14px] leading-[1.65] text-[var(--ink)]/90">
              <MathText text={lab.footer} />
            </p>
          )}
        </div>
      </div>
    );
  }

  if (lab.kind === 'factor-overlap') {
    return (
      <div className="pt-3 border-t border-[var(--island-border)] space-y-3">
        <div className="space-y-0.5">
          <div className="hand-heading text-[20px] sm:text-[21px] font-bold text-[var(--ink)]">
            <MathText text={lab.heading} disableLinks />
          </div>
          {lab.caption && (
            <p className="m-0 text-[14px] leading-[1.65] text-[var(--muted)]">
              <MathText text={lab.caption} />
            </p>
          )}
        </div>
        <div className="rounded-2xl border border-[var(--island-border)] bg-[var(--bg)] px-4 py-4 space-y-3">
          {lab.rows.map((row, rIdx) => (
            <div
              key={rIdx}
              className={`flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 ${
                rIdx > 0 ? 'pt-2.5 border-t border-[var(--island-border)]/60' : ''
              }`}
            >
              <div className="text-[13px] font-bold text-[var(--muted)] shrink-0 sm:w-[152px]">
                <MathText text={row.label} disableLinks />
              </div>
              <div className="flex-1 flex flex-wrap items-center gap-2">
                {row.items.map((item, iIdx) => {
                  const tone = item.tone ?? (item.highlight ? 'green' : 'blue');
                  return (
                    <span
                      key={iIdx}
                      className={`inline-flex items-center px-2.5 py-1 rounded-lg border text-[14.5px] ${
                        item.highlight ? 'font-bold shadow-sm' : ''
                      }`}
                      style={{
                        borderColor: item.highlight
                          ? `color-mix(in srgb, ${ACCENT_VAR[tone]} 72%, var(--island-border))`
                          : 'var(--island-border)',
                        backgroundColor: item.highlight
                          ? `color-mix(in srgb, ${SOFT_VAR[tone]} 48%, var(--bg))`
                          : 'var(--bg)',
                      }}
                    >
                      <MathText text={`$${item.math}$`} disableLinks />
                    </span>
                  );
                })}
                {row.note && (
                  <span className="text-[13px] text-[var(--muted)] ml-1">
                    <MathText text={row.note} disableLinks />
                  </span>
                )}
              </div>
            </div>
          ))}
          {(lab.takeawayMath || lab.takeawayNote) && (
            <div className="pt-3 border-t border-[var(--island-border)]/70 space-y-1.5">
              {lab.takeawayMath && (
                <div className="math-scroll-box overflow-x-auto">
                  <MathBlock latex={lab.takeawayMath} />
                </div>
              )}
              {lab.takeawayNote && (
                <p className="m-0 text-[14px] leading-[1.66] text-[var(--ink)]/92">
                  <MathText text={lab.takeawayNote} />
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (lab.kind === 'parallel-table') {
    return (
      <div className="pt-3 border-t border-[var(--island-border)] space-y-3">
        <div className="space-y-0.5">
          <div className="hand-heading text-[20px] sm:text-[21px] font-bold text-[var(--ink)]">
            <MathText text={lab.heading} disableLinks />
          </div>
          {lab.caption && (
            <p className="m-0 text-[14px] leading-[1.65] text-[var(--muted)]">
              <MathText text={lab.caption} />
            </p>
          )}
        </div>
        <div className="rounded-2xl border border-[var(--island-border)] bg-[var(--bg)] overflow-x-auto">
          <table className="w-full border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-[var(--island-border)] bg-[var(--chip-bg)]/50">
                {lab.headers.map((header, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-3.5 py-2.5 text-[12px] font-bold tracking-wide text-[var(--accent)]"
                  >
                    <MathText text={header} disableLinks />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lab.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className={`border-b last:border-b-0 border-[var(--island-border)]/65 ${
                    row.highlight ? 'bg-[var(--accent-soft)]/22' : ''
                  }`}
                >
                  {row.cells.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3.5 py-2.5 align-top leading-[1.6] text-[var(--ink)]">
                      <MathText text={cell} disableLinks />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {lab.footer && (
            <div className="px-4 py-2.5 border-t border-[var(--island-border)]/70 text-[13.5px] leading-[1.65] text-[var(--muted)]">
              <MathText text={lab.footer} />
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="pt-3 border-t border-[var(--island-border)] space-y-3">
      <div className="hand-heading text-[20px] sm:text-[21px] font-bold text-[var(--ink)]">
        <MathText text={lab.heading} disableLinks />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {lab.cards.map((card, cIdx) => (
          <div
            key={cIdx}
            className="rounded-xl border bg-[var(--bg)] px-3.5 py-3 space-y-1.5"
            style={{
              borderColor: `color-mix(in srgb, ${ACCENT_VAR[card.tone]} 46%, var(--island-border))`,
            }}
          >
            <div className="text-[15.5px] font-semibold text-[var(--ink)]">
              <MathText text={`$${card.math}$`} disableLinks />
            </div>
            <div className="text-[13.5px] leading-[1.58] text-[var(--muted)]">
              <MathText text={card.label} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export interface ConceptWhiteboardBoardProps {
  boardId: string;
  spec: ConceptBoardSpec;
  formalStatement?: string;
}

/**
 * Reusable interactive whiteboard board implementing the WOP / Sec 1.9 / Induction visual style:
 * - Basic Intuition or Key tip
 * - Decomposed visual statement pills (hypotheses -> conclusion) + one-click exact formal statement
 * - Optional top-only 2-column conceptual comparison with live-measured SVG arrows
 * - Optional Socratic stepping-stone questions
 * - Concrete example with optional live-measured V-arrows checking hypotheses + interactive input
 * - Optional pictorial reduction diagram
 * - Clean sequential full-width proof card with clickable theorem references
 * - Bottom "Think: why does this fail when ...?" boundary reflection
 * - Optional sequential solution-free practice problems
 */
export const ConceptWhiteboardBoard = memo(function ConceptWhiteboardBoard({
  boardId,
  spec,
  formalStatement,
}: ConceptWhiteboardBoardProps) {
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openQuestions, setOpenQuestions] = useState<Record<string, boolean>>({});
  const [answerInput, setAnswerInput] = useState('');
  const [answerStatus, setAnswerStatus] = useState<'idle' | 'correct' | 'wrong' | 'revealed'>('idle');
  const [showThinkAnswer, setShowThinkAnswer] = useState(false);
  const [showFormalStatement, setShowFormalStatement] = useState(false);
  const [proofStepMode, setProofStepMode] = useState<'all' | 'step'>('all');
  const [proofStepIdx, setProofStepIdx] = useState(0);

  // Reset interactive local state when switching between concept boards
  useEffect(() => {
    setOpenHints({});
    setOpenQuestions({});
    setAnswerInput('');
    setAnswerStatus('idle');
    setShowThinkAnswer(false);
    setShowFormalStatement(false);
    setProofStepIdx(0);
  }, [boardId]);

  const compContainerRef = useRef<HTMLDivElement | null>(null);
  const compTopRef = useRef<HTMLDivElement | null>(null);
  const compLeftRef = useRef<HTMLDivElement | null>(null);
  const compRightRef = useRef<HTMLDivElement | null>(null);
  const compArrows = useBranchArrows(
    Boolean(spec.topComparison),
    compContainerRef,
    compTopRef,
    compLeftRef,
    compRightRef,
    boardId
  );

  const exContainerRef = useRef<HTMLDivElement | null>(null);
  const exTopRef = useRef<HTMLDivElement | null>(null);
  const exLeftRef = useRef<HTMLDivElement | null>(null);
  const exRightRef = useRef<HTMLDivElement | null>(null);
  const exArrows = useBranchArrows(
    Boolean(spec.example?.setupMath && spec.example?.branches),
    exContainerRef,
    exTopRef,
    exLeftRef,
    exRightRef,
    `${boardId}:${Object.values(openHints).join(',')}:${answerStatus}`
  );

  const handleCheckAnswer = () => {
    const check = spec.example?.interactiveCheck;
    if (!check) return;
    const normalized = normalizeAnswer(answerInput);
    if (!normalized) return;
    const accepted = check.acceptedAnswers.some((ans) => normalizeAnswer(ans) === normalized);
    setAnswerStatus(accepted ? 'correct' : 'wrong');
  };

  return (
    <div
      id={`conceptBoard-${boardId.replace(/[^a-zA-Z0-9_-]/g, '_')}`}
      data-testid="concept-whiteboard-board"
      data-board-id={boardId}
      className="space-y-5"
    >
      {/* Main Concept Canvas Card */}
      <div className="sketch-card px-4 sm:px-6 py-5 sm:py-6 space-y-6">
        {/* 1. Basic Intuition or Key Tip */}
        {spec.intuition &&
          (spec.intuition.kind === 'key-tip' ? (
            <div className="rounded-xl border border-[var(--gold)]/32 bg-[var(--gold-soft)]/24 px-4 py-3 flex items-start gap-2.5 text-[15px] leading-[1.68] text-[var(--ink)]">
              <Lightbulb size={17} className="text-[var(--gold)] shrink-0 mt-1" />
              <div>
                <strong className="text-[var(--gold)]">Key tip: </strong>
                <MathText text={spec.intuition.text} />
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <div className="hand-heading text-[21px] sm:text-[23px] font-bold text-[var(--ink)] shrink-0 sm:w-[152px]">
                Basic Intuition
              </div>
              <div className="flex-1 rounded-xl border border-[var(--island-border)]/70 bg-[var(--bg)]/75 px-4 py-3 text-[15px] leading-[1.68] text-[var(--ink)]">
                <MathText text={spec.intuition.text} />
              </div>
            </div>
          ))}

        {/* 2. Visual Decomposed Statement Flow */}
        {spec.statementFlow && (
          <div className="space-y-3">
            {spec.statementFlow.parts && spec.statementFlow.parts.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5">
                <div className="hand-heading text-[22px] sm:text-[24px] font-bold text-[var(--ink)] shrink-0 sm:w-[156px]">
                  <MathText text={spec.statementFlow.label} disableLinks />
                </div>
                <div className="flex-1 flex flex-wrap items-center gap-2.5">
                  {spec.statementFlow.parts.map((part, idx) =>
                    part.type === 'pill' ? (
                      <span
                        key={idx}
                        className="inline-flex items-center px-3.5 py-2 rounded-xl border bg-[var(--bg)] text-[15.5px] sm:text-[16px]"
                        style={{
                          borderColor: `color-mix(in srgb, ${ACCENT_VAR[part.tone]} 48%, var(--island-border))`,
                        }}
                      >
                        <MathText text={`$${part.math}$`} disableLinks />
                      </span>
                    ) : (
                      <span
                        key={idx}
                        className="hand-heading text-[21px] sm:text-[22px] font-bold px-0.5"
                        style={{ color: part.tone ? ACCENT_VAR[part.tone] : 'var(--muted)' }}
                      >
                        <MathText text={part.text} disableLinks />
                      </span>
                    )
                  )}
                </div>
              </div>
            )}

            {spec.statementFlow.rows && spec.statementFlow.rows.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <div className="hand-heading text-[22px] sm:text-[24px] font-bold text-[var(--ink)]">
                    <MathText text={spec.statementFlow.label} disableLinks />
                  </div>
                  {spec.statementFlow.subtitle && (
                    <span className="text-[14px] text-[var(--muted)]">
                      <MathText text={spec.statementFlow.subtitle} disableLinks />
                    </span>
                  )}
                </div>
                <div className="space-y-2.5">
                  {spec.statementFlow.rows.map((row, rIdx) => (
                    <div
                      key={row.badge ?? rIdx}
                      className={`rounded-xl border px-3.5 sm:px-4 py-3 flex flex-col lg:flex-row lg:items-center gap-2.5 lg:gap-4 ${
                        row.highlight
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]/25'
                          : 'border-[var(--island-border)] bg-[var(--bg)]/60'
                      }`}
                    >
                      {(row.badge || row.title) && (
                        <div className="flex items-center gap-2 shrink-0 lg:w-[196px]">
                          {row.badge && (
                            <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-md border text-[11.5px] font-bold leading-none tabular-nums select-none min-w-[30px] bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)]">
                              <MathText text={row.badge} disableLinks />
                            </span>
                          )}
                          {row.title && (
                            <span className="hand-heading text-[18px] font-bold text-[var(--ink)] leading-tight">
                              <MathText text={row.title} disableLinks />
                            </span>
                          )}
                        </div>
                      )}
                      <div className="flex-1 flex flex-wrap items-center gap-2">
                        {row.parts.map((part, pIdx) =>
                          part.type === 'pill' ? (
                            <span
                              key={pIdx}
                              className="inline-flex items-center px-3 py-1.5 rounded-xl border bg-[var(--bg)] text-[15px] sm:text-[15.5px]"
                              style={{
                                borderColor: `color-mix(in srgb, ${ACCENT_VAR[part.tone]} 48%, var(--island-border))`,
                              }}
                            >
                              <MathText text={`$${part.math}$`} disableLinks />
                            </span>
                          ) : (
                            <span
                              key={pIdx}
                              className="hand-heading text-[19px] sm:text-[20px] font-bold px-0.5"
                              style={{ color: part.tone ? ACCENT_VAR[part.tone] : 'var(--muted)' }}
                            >
                              <MathText text={part.text} disableLinks />
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {spec.statementFlow.caption && (
              <p
                className={`m-0 text-[14px] leading-[1.66] text-[var(--muted)] ${
                  spec.statementFlow.parts && !spec.statementFlow.rows ? 'sm:pl-[172px]' : ''
                }`}
              >
                <MathText text={spec.statementFlow.caption} />
              </p>
            )}

            {formalStatement && (
              <div
                className={
                  spec.statementFlow.parts && !spec.statementFlow.rows ? 'sm:pl-[172px]' : ''
                }
              >
                <button
                  type="button"
                  data-testid="concept-formal-statement-toggle"
                  aria-expanded={showFormalStatement}
                  onClick={() => setShowFormalStatement((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] transition-colors cursor-pointer ${FOCUS_RING_CLASS}`}
                >
                  <BookOpen size={13} className="text-[var(--accent)]" />
                  <span>{showFormalStatement ? 'Hide exact statement' : 'Exact formal statement'}</span>
                  {showFormalStatement ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                </button>
                {showFormalStatement && (
                  <div
                    data-testid="concept-formal-statement-box"
                    className="mt-2 rounded-xl border border-[var(--accent-border)]/65 bg-[var(--bg)]/90 px-4 py-3"
                  >
                    <StructuredMathText
                      text={formalStatement}
                      className="text-[14.5px] leading-[1.74] text-[var(--ink)]"
                      variant="statement"
                      tone="accent"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 2b. Optional Tailored Concrete Visual Lab */}
        {spec.visualLab && <VisualLabBlock lab={spec.visualLab} />}

        {/* 3. Optional Top-Only 2-Column Conceptual Comparison */}
        {spec.topComparison && (
          <div ref={compContainerRef} className="relative pt-3 border-t border-[var(--island-border)]">
            {compArrows && (
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] overflow-visible"
                width={compArrows.width}
                height={compArrows.height}
                viewBox={`0 0 ${compArrows.width} ${compArrows.height}`}
              >
                <path
                  d={`M ${compArrows.sx.toFixed(1)} ${compArrows.sy.toFixed(1)} L ${compArrows.lx.toFixed(1)} ${compArrows.ly.toFixed(1)}`}
                  fill="none"
                  stroke={ACCENT_VAR[spec.topComparison.left.tone]}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <path
                  d={buildArrowHead(compArrows.sx, compArrows.sy, compArrows.lx, compArrows.ly)}
                  fill="none"
                  stroke={ACCENT_VAR[spec.topComparison.left.tone]}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={`M ${compArrows.sx.toFixed(1)} ${compArrows.sy.toFixed(1)} L ${compArrows.rx.toFixed(1)} ${compArrows.ry.toFixed(1)}`}
                  fill="none"
                  stroke={ACCENT_VAR[spec.topComparison.right.tone]}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <path
                  d={buildArrowHead(compArrows.sx, compArrows.sy, compArrows.rx, compArrows.ry)}
                  fill="none"
                  stroke={ACCENT_VAR[spec.topComparison.right.tone]}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}

            <div className="relative z-[2] flex justify-center pt-1">
              <div
                ref={compTopRef}
                className="inline-flex items-center px-5 sm:px-6 py-2 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg)] hand-heading text-[21px] sm:text-[23px] font-bold text-[var(--ink)] text-center"
              >
                <MathText text={spec.topComparison.rootLabel} disableLinks />
              </div>
            </div>

            <div className="relative z-[2] mt-6 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
              {[
                { ref: compLeftRef, data: spec.topComparison.left },
                { ref: compRightRef, data: spec.topComparison.right },
              ].map(({ ref, data }) => (
                <div
                  key={data.id}
                  ref={ref}
                  className="rounded-2xl border-2 bg-[var(--bg)] p-4 sm:p-5 space-y-2.5"
                  style={{
                    borderColor: `color-mix(in srgb, ${ACCENT_VAR[data.tone]} 55%, var(--island-border))`,
                  }}
                >
                  <div
                    className="hand-heading text-[21px] sm:text-[22px] font-bold leading-tight"
                    style={{ color: ACCENT_VAR[data.tone] }}
                  >
                    <MathText text={data.title} disableLinks />
                  </div>
                  <p className="m-0 text-[14.5px] sm:text-[15px] leading-[1.7] text-[var(--ink)]">
                    <MathText text={data.body} />
                  </p>
                  {data.math && (
                    <div
                      className="math-scroll-box px-3 py-2 rounded-xl border overflow-x-auto"
                      style={{
                        background: `color-mix(in srgb, ${SOFT_VAR[data.tone]} 32%, var(--bg))`,
                        borderColor: `color-mix(in srgb, ${ACCENT_VAR[data.tone]} 30%, var(--island-border))`,
                      }}
                    >
                      <MathBlock latex={data.math} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Optional Socratic Stepping-Stone Questions (sequential) */}
        {spec.questions && spec.questions.length > 0 && (
          <div className="space-y-2.5 pt-1">
            {spec.questions.map((q) => {
              const isOpen = Boolean(openQuestions[q.id]);
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-[var(--island-border)] bg-[var(--bg)] px-4 py-3 space-y-2"
                >
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="text-[15px] leading-[1.68] text-[var(--ink)]">
                      <strong className="text-[var(--blue)]">
                        <MathText text={q.label} disableLinks />{' '}
                      </strong>
                      <em>
                        <MathText text={q.prompt} disableLinks />
                      </em>
                    </div>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenQuestions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className={`tool-btn border border-[var(--chip-border)] text-[11.5px] py-1 px-2.5 shrink-0 ${FOCUS_RING_CLASS}`}
                    >
                      <HelpCircle size={12.5} />
                      <span>{isOpen ? 'Hide' : 'Check why'}</span>
                      {isOpen ? <ChevronUp size={12.5} /> : <ChevronDown size={12.5} />}
                    </button>
                  </div>
                  {isOpen && (
                    <div className="pt-2 border-t border-[var(--island-border)] text-[14px] leading-[1.68] text-[var(--ink)]/92">
                      <MathText text={q.answer} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* 5. Concrete Example + Optional Hypothesis-Check V-Arrows + Interactive Input */}
        {spec.example && (
          <div
            ref={exContainerRef}
            className="relative pt-3 border-t border-[var(--island-border)] space-y-4"
          >
            {exArrows && (
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] overflow-visible"
                width={exArrows.width}
                height={exArrows.height}
                viewBox={`0 0 ${exArrows.width} ${exArrows.height}`}
              >
                <path
                  d={`M ${exArrows.sx.toFixed(1)} ${exArrows.sy.toFixed(1)} L ${exArrows.lx.toFixed(1)} ${exArrows.ly.toFixed(1)}`}
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d={buildArrowHead(exArrows.sx, exArrows.sy, exArrows.lx, exArrows.ly)}
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={`M ${exArrows.sx.toFixed(1)} ${exArrows.sy.toFixed(1)} L ${exArrows.rx.toFixed(1)} ${exArrows.ry.toFixed(1)}`}
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d={buildArrowHead(exArrows.sx, exArrows.sy, exArrows.rx, exArrows.ry)}
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}

            {/* Example Heading + Top Setup Node */}
            <div className="relative z-[2] flex flex-wrap items-center gap-3">
              <div className="hand-heading text-[20px] sm:text-[21px] font-bold text-[var(--ink)]">
                <MathText text={spec.example.heading} disableLinks />
              </div>
              {spec.example.setupMath && (
                <div
                  ref={exTopRef}
                  className="inline-flex items-center px-3.5 py-2 rounded-xl border border-[var(--accent-border)] bg-[var(--bg)] text-[15.5px] sm:text-[16px]"
                >
                  <MathText text={`$${spec.example.setupMath}$`} disableLinks />
                </div>
              )}
            </div>

            {spec.example.setupText && (
              <p className="relative z-[2] m-0 text-[15px] leading-[1.7] text-[var(--ink)]/92">
                <MathText text={spec.example.setupText} disableLinks />
              </p>
            )}

            {/* Optional 2-Branch Hypothesis Check Row */}
            {spec.example.branches && (
              <div className="relative z-[2] mt-4 md:mt-14 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-6 items-start">
                {/* Left Hypothesis Check */}
                <div className="flex flex-col items-start space-y-2.5">
                  <div
                    ref={exLeftRef}
                    className="inline-flex items-center px-3.5 py-2 rounded-xl border bg-[var(--bg)] text-[15.5px]"
                    style={{
                      borderColor: `color-mix(in srgb, ${ACCENT_VAR[spec.example.branches[0].pillTone]} 48%, var(--island-border))`,
                    }}
                  >
                    <MathText text={`$${spec.example.branches[0].pillMath}$`} disableLinks />
                  </div>
                  {spec.example.branches[0].label && (
                    <span className="hand-heading text-[16px] text-[var(--muted)]">
                      <MathText text={spec.example.branches[0].label} disableLinks />
                    </span>
                  )}
                  {spec.example.branches[0].hintLabel && spec.example.branches[0].hintBody && (
                    <>
                      <button
                        type="button"
                        aria-expanded={Boolean(openHints['left'])}
                        onClick={() => setOpenHints((prev) => ({ ...prev, left: !prev.left }))}
                        className={`inline-flex items-center gap-1.5 hand-heading text-[17px] text-[var(--blue)] hover:underline cursor-pointer ${FOCUS_RING_CLASS}`}
                      >
                        <Lightbulb size={14} />
                        <span>
                          <MathText text={spec.example.branches[0].hintLabel} disableLinks />
                        </span>
                        {openHints['left'] ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                      {openHints['left'] && (
                        <div className="w-full rounded-xl border border-[var(--blue)]/35 bg-[var(--blue-soft)]/35 px-3.5 py-2.5 text-[14px] leading-[1.68] text-[var(--ink)]">
                          <MathText text={spec.example.branches[0].hintBody} disableLinks />
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Right Hypothesis Check + Optional Conclusion */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start gap-3">
                    <div className="flex flex-col items-start space-y-2">
                      <div
                        ref={exRightRef}
                        className="inline-flex items-center px-3.5 py-2 rounded-xl border bg-[var(--bg)] text-[15.5px]"
                        style={{
                          borderColor: `color-mix(in srgb, ${ACCENT_VAR[spec.example.branches[1].pillTone]} 48%, var(--island-border))`,
                        }}
                      >
                        <MathText text={`$${spec.example.branches[1].pillMath}$`} disableLinks />
                      </div>
                      {spec.example.branches[1].label && (
                        <span className="hand-heading text-[15.5px] text-[var(--muted)]">
                          <MathText text={spec.example.branches[1].label} disableLinks />
                        </span>
                      )}
                      {spec.example.branches[1].hintLabel && spec.example.branches[1].hintBody && (
                        <>
                          <button
                            type="button"
                            aria-expanded={Boolean(openHints['right'])}
                            onClick={() =>
                              setOpenHints((prev) => ({ ...prev, right: !prev.right }))
                            }
                            className={`inline-flex items-center gap-1.5 hand-heading text-[17px] text-[var(--blue)] hover:underline cursor-pointer ${FOCUS_RING_CLASS}`}
                          >
                            <Lightbulb size={14} />
                            <span>
                              <MathText text={spec.example.branches[1].hintLabel} disableLinks />
                            </span>
                            {openHints['right'] ? (
                              <ChevronUp size={14} />
                            ) : (
                              <ChevronDown size={14} />
                            )}
                          </button>
                          {openHints['right'] && (
                            <div className="w-full rounded-xl border border-[var(--blue)]/35 bg-[var(--blue-soft)]/35 px-3.5 py-2.5 text-[14px] leading-[1.68] text-[var(--ink)]">
                              <MathText text={spec.example.branches[1].hintBody} disableLinks />
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    {spec.example.conclusion && (
                      <div className="inline-flex flex-wrap items-center gap-2.5 max-w-full">
                        <span className="hand-heading text-[21px] font-bold text-[var(--accent)] shrink-0">
                          <MathText text={spec.example.conclusion.connector} disableLinks />
                        </span>
                        <div
                          className="inline-flex items-center px-3.5 py-2 rounded-xl border bg-[var(--bg)] text-[15px] max-w-full"
                          style={{
                            borderColor: `color-mix(in srgb, ${ACCENT_VAR[spec.example.conclusion.pillTone]} 48%, var(--island-border))`,
                          }}
                        >
                          <MathText text={`$${spec.example.conclusion.pillMath}$`} disableLinks />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Interactive "Try to find ..." Prompt */}
            {spec.example.interactiveCheck && (
              <div
                data-testid="concept-interactive-check"
                className="relative z-[2] pt-2.5 border-t border-[var(--island-border)]/70 space-y-2"
              >
                <div className="hand-heading text-[18px] text-[var(--ink)]">
                  <MathText text={spec.example.interactiveCheck.promptText} disableLinks />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[14px] font-semibold text-[var(--muted)]">
                    <MathText text={spec.example.interactiveCheck.inputPrefix} disableLinks />
                  </span>
                  <input
                    type="text"
                    value={answerInput}
                    onChange={(e) => {
                      setAnswerInput(e.target.value);
                      if (answerStatus !== 'idle') setAnswerStatus('idle');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleCheckAnswer();
                    }}
                    placeholder={spec.example.interactiveCheck.placeholder ?? '?'}
                    aria-label="Enter your answer"
                    className={`w-24 px-2.5 py-1.5 rounded-lg border border-[var(--chip-border)] bg-[var(--bg)] text-[14px] font-semibold text-[var(--ink)] tabular-nums ${FOCUS_RING_CLASS}`}
                  />
                  <button
                    type="button"
                    onClick={handleCheckAnswer}
                    className={`tool-btn active text-[12px] py-1 px-3 ${FOCUS_RING_CLASS}`}
                  >
                    Check
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnswerStatus('revealed')}
                    className={`text-[12px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer px-1.5 py-1 ${FOCUS_RING_CLASS}`}
                  >
                    Show answer
                  </button>
                </div>

                {answerStatus === 'correct' && (
                  <div className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--green)]">
                    <CheckCircle2 size={14} className="shrink-0" />
                    <span>
                      <MathText text={spec.example.interactiveCheck.correctFeedback} disableLinks />
                    </span>
                  </div>
                )}
                {answerStatus === 'wrong' && (
                  <div className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--red)]">
                    <XCircle size={14} className="shrink-0" />
                    <span>
                      <MathText text={spec.example.interactiveCheck.wrongFeedback} disableLinks />
                    </span>
                  </div>
                )}
                {answerStatus === 'revealed' && (
                  <div className="text-[13.5px] leading-[1.65] text-[var(--ink)]/92 rounded-lg border border-[var(--green)]/35 bg-[var(--green-soft)]/25 px-3 py-2">
                    <MathText text={spec.example.interactiveCheck.revealAnswer} disableLinks />
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 6. Optional Pictorial / Parallel Chain Box */}
        {spec.pictorial && (
          <div className="pt-3 border-t border-[var(--island-border)] space-y-3">
            <div className="hand-heading text-[20px] sm:text-[21px] font-bold text-[var(--ink)]">
              <MathText text={spec.pictorial.heading} disableLinks />
            </div>
            <div className="rounded-2xl border border-[var(--island-border)] bg-[var(--bg)] px-4 sm:px-5 py-4 space-y-3">
              {spec.pictorial.steps.map((row, rIdx) => (
                <div
                  key={rIdx}
                  className={`space-y-1.5 ${
                    rIdx > 0 ? 'pt-3 border-t border-[var(--island-border)]/70' : ''
                  }`}
                >
                  {row.caption && (
                    <div className="text-[12.5px] font-bold tracking-wide text-[var(--accent)]">
                      <MathText text={row.caption} disableLinks />
                    </div>
                  )}
                  <div className="math-scroll-box overflow-x-auto space-y-1">
                    {row.math.map((latex, mIdx) => (
                      <MathBlock key={mIdx} latex={latex} />
                    ))}
                  </div>
                  {row.note && (
                    <p className="m-0 text-[14px] leading-[1.66] text-[var(--ink)]/88">
                      <MathText text={row.note} disableLinks />
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 7. Clean Full-Width Sequential Proof Card (with optional 1-step-at-a-time focus mode) */}
      {spec.proof && (() => {
        const totalProofSteps = spec.proof.steps.length;
        const clampedProofStepIdx = Math.min(Math.max(0, proofStepIdx), Math.max(0, totalProofSteps - 1));
        const isStepFocus = proofStepMode === 'step' && totalProofSteps > 1;
        const displayedSteps = isStepFocus
          ? [{ step: spec.proof.steps[clampedProofStepIdx], idx: clampedProofStepIdx }]
          : spec.proof.steps.map((step, idx) => ({ step, idx }));

        return (
          <div
            data-testid="concept-proof-card"
            className="sketch-card overflow-hidden"
            style={{
              borderColor: `color-mix(in srgb, ${ACCENT_VAR[spec.proof.tone]} 34%, var(--island-border))`,
            }}
          >
            <div className="px-4 sm:px-6 py-4 flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <div
                  className="text-[11px] font-bold uppercase tracking-wider"
                  style={{ color: ACCENT_VAR[spec.proof.tone] }}
                >
                  <MathText text={spec.proof.eyebrow} disableLinks />
                </div>
                <h3 className="hand-heading text-[23px] sm:text-[25px] font-bold text-[var(--ink)] m-0 leading-tight">
                  <MathText text={spec.proof.title} disableLinks />
                </h3>
              </div>

              {totalProofSteps > 1 && (
                <div
                  role="group"
                  aria-label="Proof reading density"
                  data-testid="concept-proof-mode-toggle"
                  className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-[var(--chip-bg)] border border-[var(--island-border)] shrink-0"
                >
                  <button
                    type="button"
                    aria-pressed={!isStepFocus}
                    onClick={() => setProofStepMode('all')}
                    className={`px-2.5 py-1 rounded-md text-[11.5px] font-semibold transition-colors cursor-pointer ${FOCUS_RING_CLASS} ${
                      !isStepFocus
                        ? 'bg-[var(--bg)] text-[var(--ink)] border border-[var(--island-border)] shadow-2xs'
                        : 'text-[var(--muted)] hover:text-[var(--ink)] border border-transparent'
                    }`}
                  >
                    All steps
                  </button>
                  <button
                    type="button"
                    aria-pressed={isStepFocus}
                    onClick={() => {
                      setProofStepMode('step');
                      setProofStepIdx((curr) => Math.min(curr, totalProofSteps - 1));
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11.5px] font-semibold transition-colors cursor-pointer ${FOCUS_RING_CLASS} ${
                      isStepFocus
                        ? 'bg-[var(--bg)] text-[var(--accent)] border border-[var(--island-border)] shadow-2xs'
                        : 'text-[var(--muted)] hover:text-[var(--ink)] border border-transparent'
                    }`}
                  >
                    1 step at a time
                  </button>
                </div>
              )}
            </div>

            {isStepFocus && (
              <div className="px-4 sm:px-6 pb-3 flex items-center gap-1.5 flex-wrap">
                {spec.proof.steps.map((s, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-current={idx === clampedProofStepIdx ? 'step' : undefined}
                    onClick={() => setProofStepIdx(idx)}
                    className={`px-2.5 py-1 rounded-lg border text-[11.5px] font-semibold transition-colors cursor-pointer tabular-nums ${FOCUS_RING_CLASS} ${
                      idx === clampedProofStepIdx
                        ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                        : idx < clampedProofStepIdx
                          ? 'bg-[var(--bg)] border-[var(--island-border)] text-[var(--ink)]/80 hover:border-[var(--accent-border)]'
                          : 'bg-[var(--chip-bg)] border-[var(--chip-border)] text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {idx + 1}. {s.heading.replace(/^\d+\.\s*/, '').slice(0, 34)}
                  </button>
                ))}
              </div>
            )}

            <div className="px-4 sm:px-6 pb-6 pt-4 border-t border-[var(--island-border)]/75 space-y-6 text-[14.5px] sm:text-[15px] leading-[1.74] text-[var(--ink)]/92">
              {displayedSteps.map(({ step, idx: sIdx }) => {
                const hasLines = Boolean(step.lines && step.lines.length > 0);
                const showClosingBody = shouldShowStepNote({
                  note: step.body,
                  whyMove: step.whyMove,
                  lines: step.lines,
                  label: step.heading,
                });

                return (
                  <div
                    key={sIdx}
                    className={`space-y-3 ${
                      sIdx > 0 && !isStepFocus ? 'pt-5 border-t border-[var(--island-border)]/50' : ''
                    }`}
                  >
                    <div
                      className="font-bold text-[15px] tracking-[-0.01em]"
                      style={{ color: ACCENT_VAR[spec.proof!.tone] }}
                    >
                      <MathText text={step.heading} disableLinks />
                    </div>

                    {step.whyMove && (
                      <p className="m-0 text-[15px] leading-[1.74] text-[var(--ink)]/92">
                        <MathText text={step.whyMove} />
                      </p>
                    )}

                    {hasLines ? (
                      <div className="space-y-4 pt-0.5">
                        {step.lines!.map((line, lIdx) => (
                          <div
                            key={lIdx}
                            className={`space-y-1.5 ${
                              line.highlight
                                ? 'pl-3.5 sm:pl-4 pr-3 py-2.5 border-l-[3px] border-l-[var(--accent)] bg-[var(--accent-soft)]/14 rounded-r-xl'
                                : ''
                            }`}
                          >
                            <div className="math-scroll-box overflow-x-auto py-0.5">
                              <MathBlock latex={line.math} />
                            </div>
                            <p className="m-0 text-[14px] sm:text-[14.5px] leading-[1.68] text-[var(--ink)]/80">
                              <MathText text={line.reason} />
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      step.math &&
                      step.math.length > 0 && (
                        <div className="math-scroll-box px-3.5 py-2.5 rounded-xl bg-[var(--bg)]/80 border border-[var(--island-border)]/65 space-y-1.5 overflow-x-auto">
                          {step.math.map((latex, mIdx) => (
                            <MathBlock key={mIdx} latex={latex} />
                          ))}
                        </div>
                      )
                    )}

                    {showClosingBody && step.body && (
                      <p
                        className={
                          hasLines
                            ? 'm-0 pt-2.5 border-t border-[var(--island-border)]/40 text-[14.5px] leading-[1.7] text-[var(--ink)]/84'
                            : 'm-0'
                        }
                      >
                        <MathText text={step.body} />
                      </p>
                    )}
                  </div>
                );
              })}

              {isStepFocus && (
                <div className="pt-2 border-t border-[var(--island-border)]/65 flex items-center justify-between gap-2 flex-wrap">
                  <button
                    type="button"
                    disabled={clampedProofStepIdx <= 0}
                    onClick={() => setProofStepIdx((curr) => Math.max(0, curr - 1))}
                    className={`tool-btn border border-[var(--chip-border)] ${FOCUS_RING_CLASS}`}
                  >
                    <ArrowLeft size={13} />
                    <span>Previous step</span>
                  </button>
                  <span className="text-[12px] font-semibold text-[var(--muted)] tabular-nums">
                    Step {clampedProofStepIdx + 1} of {totalProofSteps}
                  </span>
                  {clampedProofStepIdx < totalProofSteps - 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setProofStepIdx((curr) => Math.min(totalProofSteps - 1, curr + 1))
                      }
                      className={`tool-btn active ${FOCUS_RING_CLASS}`}
                    >
                      <span>Next step</span>
                      <ArrowRight size={13} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setProofStepMode('all')}
                      className={`tool-btn border border-[var(--chip-border)] ${FOCUS_RING_CLASS}`}
                    >
                      <span>View full proof</span>
                    </button>
                  )}
                </div>
              )}

              {spec.proof.caution && (!isStepFocus || clampedProofStepIdx === totalProofSteps - 1) && (
                <div className="marker-wash-red px-3.5 py-2.5 flex items-start gap-2 text-[13.5px] leading-[1.65] text-[var(--ink)]/92">
                  <AlertTriangle size={15} className="text-[var(--red)] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[var(--red)]">
                      <MathText text={spec.proof.caution.title} disableLinks />:{' '}
                    </strong>
                    <MathText text={spec.proof.caution.text} />
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* 8. Post-Proof Reflections & Edge-Case Check (Chronologically AFTER the Proof) */}
      {(spec.thinkPrompt || (spec.postProofQuestions && spec.postProofQuestions.length > 0)) && (
        <div className="sketch-card px-4 sm:px-6 py-4 sm:py-5 space-y-4">
          {spec.postProofQuestions && spec.postProofQuestions.length > 0 && (
            <div className="space-y-2.5">
              {spec.postProofQuestions.map((q) => {
                const isOpen = Boolean(openQuestions[q.id]);
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/70 px-3.5 sm:px-4 py-3 space-y-2"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenQuestions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className={`w-full flex items-center justify-between gap-3 text-left cursor-pointer ${FOCUS_RING_CLASS}`}
                    >
                      <span className="text-[15px] leading-[1.65] text-[var(--ink)]">
                        <span className="hand-heading text-[18px] font-bold text-[var(--blue)] mr-2">
                          <MathText text={q.label} disableLinks />
                        </span>
                        <MathText text={q.prompt} disableLinks />
                      </span>
                      <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--muted)] shrink-0">
                        <HelpCircle size={13} />
                        <span>{isOpen ? 'Hide' : 'Check why'}</span>
                        {isOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pt-2 border-t border-[var(--island-border)]/70 text-[14px] sm:text-[14.5px] leading-[1.7] text-[var(--ink)]/92">
                        <MathText text={q.answer} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {spec.thinkPrompt && (
            <div
              className={`space-y-2.5 ${
                spec.postProofQuestions && spec.postProofQuestions.length > 0
                  ? 'pt-3 border-t border-[var(--island-border)]'
                  : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="hand-heading text-[20px] sm:text-[22px] font-bold text-[var(--ink)]">
                  <MathText text={spec.thinkPrompt.question} disableLinks />
                </div>
                <button
                  type="button"
                  aria-expanded={showThinkAnswer}
                  onClick={() => setShowThinkAnswer((prev) => !prev)}
                  className={`tool-btn border border-[var(--chip-border)] text-[12px] py-1 px-2.5 ${FOCUS_RING_CLASS}`}
                >
                  <HelpCircle size={13} />
                  <span>{showThinkAnswer ? 'Hide why' : 'See why'}</span>
                </button>
              </div>
              {showThinkAnswer && (
                <div className="rounded-xl border border-[var(--red)]/35 bg-[var(--red)]/8 px-3.5 py-3 text-[14px] leading-[1.68] text-[var(--ink)]">
                  <MathText text={spec.thinkPrompt.answer} />
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 9. Optional Sequential Solution-Free Practice Problems */}
      {spec.practice && spec.practice.problems.length > 0 && (
        <div
          data-testid="concept-practice-list"
          className="sketch-card px-4 sm:px-6 py-5 space-y-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--island-border)]">
            <div className="flex items-center gap-2">
              <PencilLine size={15} className="text-[var(--accent)]" />
              <h3 className="hand-heading text-[22px] font-bold text-[var(--ink)] m-0">
                <MathText text={spec.practice.title} disableLinks />
              </h3>
            </div>
            {spec.practice.subtitle && (
              <span className="text-[11.5px] font-semibold text-[var(--muted)]">
                <MathText text={spec.practice.subtitle} disableLinks />
              </span>
            )}
          </div>

          <ol className="m-0 p-0 list-none space-y-3">
            {spec.practice.problems.map((prob) => (
              <li
                key={prob.num}
                className="rounded-xl border border-[var(--island-border)] bg-[var(--bg)] px-3.5 py-3 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-md text-[11px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] tabular-nums">
                      {prob.num}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                      {prob.tag}
                    </span>
                  </span>
                  {prob.source && (
                    <span className="text-[10.5px] font-medium text-[var(--muted)]">
                      {prob.source}
                    </span>
                  )}
                </div>
                <div className="text-[14px] leading-[1.68] text-[var(--ink)]">
                  <MathText text={prob.prompt} disableLinks />
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
});
