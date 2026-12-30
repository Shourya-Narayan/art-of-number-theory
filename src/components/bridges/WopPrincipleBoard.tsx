import { CheckCircle2, ChevronDown, ChevronUp, HelpCircle, Lightbulb, XCircle } from 'lucide-react';
import { memo, useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { MathBlock, MathText } from '../MathText';

const FOCUS_RING_CLASS =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]';

interface ArrowCoords {
  width: number;
  height: number;
  sx: number;
  sy: number;
  lx: number;
  ly: number;
  rx: number;
  ry: number;
}

function buildArrowHead(x1: number, y1: number, x2: number, y2: number, len = 11): string {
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

/**
 * Interactive hand-drawn board for Def 1.1 (The Well-Ordering Principle).
 * Separates every logical piece cleanly: Basic Intuition, Statement, the branching
 * quadratic example S = {n^2 - 7n + 15} with live-measured arrows to S ⊆ Z_{>=0}
 * and S != empty, an independent conclusion block for finding m, and Q_{>0} failure.
 */
export const WopPrincipleBoard = memo(function WopPrincipleBoard() {
  const [showSquareHint, setShowSquareHint] = useState(false);
  const [guess, setGuess] = useState('');
  const [guessStatus, setGuessStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showAnswer, setShowAnswer] = useState(false);
  const [showQFailure, setShowQFailure] = useState(false);

  const diagramRef = useRef<HTMLDivElement | null>(null);
  const setBoxRef = useRef<HTMLSpanElement | null>(null);
  const leftTargetRef = useRef<HTMLDivElement | null>(null);
  const rightTargetRef = useRef<HTMLDivElement | null>(null);
  const [arrows, setArrows] = useState<ArrowCoords | null>(null);

  const measureArrows = useCallback(() => {
    const root = diagramRef.current;
    const setEl = setBoxRef.current;
    const leftEl = leftTargetRef.current;
    const rightEl = rightTargetRef.current;
    if (!root || !setEl || !leftEl || !rightEl) return;

    const rootRect = root.getBoundingClientRect();
    const setRect = setEl.getBoundingClientRect();
    const leftRect = leftEl.getBoundingClientRect();
    const rightRect = rightEl.getBoundingClientRect();

    // Only draw diagonal V-arrows when the two hypothesis nodes sit side-by-side (desktop/tablet)
    if (Math.abs(leftRect.top - rightRect.top) > 40 || leftRect.top <= setRect.bottom + 8) {
      setArrows(null);
      return;
    }

    setArrows({
      width: rootRect.width,
      height: rootRect.height,
      sx: setRect.left + setRect.width / 2 - rootRect.left,
      sy: setRect.bottom - rootRect.top + 5,
      lx: leftRect.left + leftRect.width / 2 - rootRect.left,
      ly: leftRect.top - rootRect.top - 6,
      rx: rightRect.left + rightRect.width / 2 - rootRect.left,
      ry: rightRect.top - rootRect.top - 6,
    });
  }, []);

  useEffect(() => {
    measureArrows();
    const raf = window.requestAnimationFrame(measureArrows);
    const root = diagramRef.current;
    if (!root || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measureArrows);
      return () => {
        window.cancelAnimationFrame(raf);
        window.removeEventListener('resize', measureArrows);
      };
    }
    const ro = new ResizeObserver(measureArrows);
    ro.observe(root);
    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [measureArrows, showSquareHint, showAnswer, guessStatus]);

  const handleCheckGuess = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = guess.trim();
    if (!cleaned) return;
    if (cleaned === '3' || Number(cleaned) === 3) {
      setGuessStatus('correct');
      setShowAnswer(true);
    } else {
      setGuessStatus('wrong');
    }
  };

  return (
    <div
      id="wopPrincipleBoard"
      data-testid="wop-principle-board"
      className="sketch-card px-4 sm:px-6 py-5 sm:py-6 space-y-6"
    >
      {/* Row 1: Basic Intuition */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
        <div className="hand-heading text-[22px] sm:text-[24px] font-bold text-[var(--ink)] shrink-0 sm:w-[156px]">
          Basic Intuition
        </div>
        <div className="flex-1 rounded-xl border border-[var(--island-border)] bg-[var(--bg)] px-4 py-3 text-[15px] leading-[1.68] text-[var(--ink)]">
          <MathText
            text={
              'Every nonempty subset of $\\mathbb{Z}_{\\ge 0}$ attains a minimum because the nonnegative integers are discrete and bounded below by $0$.'
            }
            disableLinks
          />
        </div>
      </div>

      {/* Row 2: Formal Statement Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
        <div className="hand-heading text-[22px] sm:text-[24px] font-bold text-[var(--ink)] shrink-0 sm:w-[156px]">
          Statement:
        </div>
        <div className="flex-1 flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="inline-flex items-center px-3.5 py-2 rounded-xl border border-[var(--blue)]/45 bg-[var(--bg)] text-[15px] text-[var(--ink)]">
            <MathText text={'$S \\subseteq \\mathbb{Z}_{\\ge 0}$'} disableLinks />
          </span>
          <span className="hand-heading text-[24px] font-bold text-[var(--muted)] px-0.5">&amp;</span>
          <span className="inline-flex items-center px-3.5 py-2 rounded-xl border border-[var(--gold)]/50 bg-[var(--bg)] text-[15px] text-[var(--ink)]">
            <MathText text={'$S \\neq \\varnothing$'} disableLinks />
          </span>
          <span className="hand-heading text-[21px] font-bold text-[var(--accent)] px-1">
            imply
          </span>
          <span className="inline-flex items-center px-3.5 py-2 rounded-xl border border-[var(--green)]/45 bg-[var(--bg)] text-[15px] text-[var(--ink)]">
            <MathText
              text={'$\\exists\\, m \\in S \\text{ with } m \\le s \\; (\\forall\\, s \\in S)$'}
              disableLinks
            />
          </span>
        </div>
      </div>

      {/* Row 3: Branching Example Diagram (all logical nodes cleanly separated) */}
      <div ref={diagramRef} className="relative pt-3 border-t border-[var(--island-border)]">
        {/* Live-measured diagonal SVG arrows from S = {...} to S ⊆ Z_{>=0} and S != empty */}
        {arrows && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] overflow-visible"
            width={arrows.width}
            height={arrows.height}
            viewBox={`0 0 ${arrows.width} ${arrows.height}`}
          >
            {/* Left arrow: S -> S ⊆ Z_{>=0} */}
            <path
              d={`M ${arrows.sx.toFixed(1)} ${arrows.sy.toFixed(1)} L ${arrows.lx.toFixed(1)} ${arrows.ly.toFixed(1)}`}
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d={buildArrowHead(arrows.sx, arrows.sy, arrows.lx, arrows.ly)}
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Right arrow: S -> S != empty */}
            <path
              d={`M ${arrows.sx.toFixed(1)} ${arrows.sy.toFixed(1)} L ${arrows.rx.toFixed(1)} ${arrows.ry.toFixed(1)}`}
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d={buildArrowHead(arrows.sx, arrows.sy, arrows.rx, arrows.ry)}
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}

        {/* Top Source Node: Example: consider set S = {n^2 - 7n + 15 : n ∈ Z_{>=0}} */}
        <div className="relative z-[2] flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="hand-heading text-[20px] sm:text-[22px] font-bold text-[var(--ink)]">
            Example: consider set
          </span>
          <span
            ref={setBoxRef}
            id="wopExampleSetBox"
            className="inline-flex items-center px-3.5 py-2 rounded-xl border border-[var(--accent-border)] bg-[var(--bg)] text-[15px] text-[var(--ink)]"
          >
            <MathText
              text={'$S = \\{n^2 - 7n + 15 : n \\in \\mathbb{Z}_{\\ge 0}\\}$'}
              disableLinks
            />
          </span>
        </div>

        {/* Three Separated Lower Nodes: [S ⊆ Z_{>=0}]   [S != empty]   imply   [exists m in S ...] */}
        <div className="relative z-[2] mt-6 md:mt-16 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_auto_minmax(0,1.45fr)] gap-5 md:gap-4 items-start">
          {/* Separated Node 1: S ⊆ Z_{>=0} + hint: completing the square */}
          <div className="flex flex-col items-start md:items-center text-left md:text-center space-y-2">
            <div
              ref={leftTargetRef}
              id="wopSubsetHypothesisBox"
              className="inline-flex items-center px-4 py-2 rounded-xl border border-[var(--blue)]/50 bg-[var(--bg)] text-[15px] text-[var(--ink)]"
            >
              <MathText text={'$S \\subseteq \\mathbb{Z}_{\\ge 0}$'} disableLinks />
            </div>

            <button
              type="button"
              id="wopCompletingSquareHintBtn"
              aria-expanded={showSquareHint}
              onClick={() => setShowSquareHint((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 hand-heading text-[18px] font-bold text-[var(--blue)] hover:underline cursor-pointer ${FOCUS_RING_CLASS}`}
            >
              <Lightbulb size={15} className="shrink-0" />
              <span>hint: completing the square</span>
              {showSquareHint ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>

            {showSquareHint && (
              <div
                id="wopCompletingSquareHintBox"
                className="w-full text-left rounded-xl border border-[var(--blue)]/35 bg-[var(--blue-soft)]/35 px-3 py-2.5 space-y-1.5 text-[13.5px] leading-[1.6] text-[var(--ink)]"
              >
                <div className="math-scroll-box overflow-x-auto">
                  <MathBlock
                    latex={
                      'n^2 - 7n + 15 = \\left(n - \\frac{7}{2}\\right)^2 + \\frac{11}{4} \\ge \\frac{11}{4} > 0'
                    }
                  />
                </div>
                <p className="m-0 text-[var(--ink)]/90">
                  <MathText
                    text={
                      'Every term is strictly positive and is an integer whenever $n \\in \\mathbb{Z}_{\\ge 0}$, so $S \\subseteq \\mathbb{Z}_{\\ge 0}$.'
                    }
                    disableLinks
                  />
                </p>
              </div>
            )}
          </div>

          {/* Separated Node 2: S != empty (obvious) */}
          <div className="flex flex-col items-start md:items-center text-left md:text-center space-y-1.5">
            <div
              ref={rightTargetRef}
              id="wopNonemptyHypothesisBox"
              className="inline-flex items-center px-4 py-2 rounded-xl border border-[var(--gold)]/55 bg-[var(--bg)] text-[15px] text-[var(--ink)]"
            >
              <MathText text={'$S \\neq \\varnothing$'} disableLinks />
            </div>
            <span className="hand-heading text-[18px] font-bold text-[var(--muted)] leading-none pt-0.5">
              obvious
            </span>
            <span className="text-[11.5px] text-[var(--muted)]">
              (<MathText text={'$n = 0 \\implies 15 \\in S$'} disableLinks />)
            </span>
          </div>

          {/* Standalone Implication Connector */}
          <div className="flex items-center md:justify-center md:pt-2">
            <span className="hand-heading text-[22px] font-bold text-[var(--accent)] px-1">
              imply
            </span>
          </div>

          {/* Separated Node 3: Conclusion ∃ m ∈ S + Try to find m */}
          <div className="flex flex-col items-start space-y-2.5">
            <div
              id="wopConclusionBox"
              className="inline-flex items-center px-3.5 py-2 rounded-xl border border-[var(--green)]/50 bg-[var(--bg)] text-[15px] text-[var(--ink)]"
            >
              <MathText
                text={'$\\exists\\, m \\in S \\text{ with } m \\le s \\; (\\forall\\, s \\in S)$'}
                disableLinks
              />
            </div>

            <span className="hand-heading text-[18.5px] font-bold text-[var(--ink)] leading-snug">
              Try to find what that <MathText text={'$m$'} disableLinks /> is
            </span>

            <form
              onSubmit={handleCheckGuess}
              className="flex flex-wrap items-center gap-2"
            >
              <label
                htmlFor="wopMinGuessInput"
                className="text-[13px] font-semibold text-[var(--muted)]"
              >
                <MathText text={'$m =$'} disableLinks />
              </label>
              <input
                id="wopMinGuessInput"
                type="text"
                inputMode="numeric"
                value={guess}
                onChange={(e) => {
                  setGuess(e.target.value);
                  if (guessStatus !== 'idle') setGuessStatus('idle');
                }}
                placeholder="?"
                aria-label="Enter the minimum element m of S"
                className={`w-20 px-2.5 py-1 rounded-lg border border-[var(--chip-border)] bg-[var(--bg)] text-[14px] font-semibold text-[var(--ink)] tabular-nums ${FOCUS_RING_CLASS}`}
              />
              <button
                type="submit"
                id="wopCheckMinBtn"
                className={`tool-btn active text-[12px] py-1 px-2.5 ${FOCUS_RING_CLASS}`}
              >
                Check
              </button>
              <button
                type="button"
                id="wopRevealMinBtn"
                onClick={() => setShowAnswer((prev) => !prev)}
                className={`tool-btn border border-[var(--chip-border)] text-[12px] py-1 px-2.5 ${FOCUS_RING_CLASS}`}
              >
                {showAnswer ? 'Hide answer' : 'Show answer'}
              </button>

              {guessStatus === 'correct' && (
                <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[var(--green)]">
                  <CheckCircle2 size={14} />
                  <span>Spot on.</span>
                </span>
              )}
              {guessStatus === 'wrong' && (
                <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[var(--red)]">
                  <XCircle size={14} />
                  <MathText text={'Not yet, check $n = 3$ and $n = 4$'} disableLinks />
                </span>
              )}
            </form>

            {showAnswer && (
              <div
                id="wopMinAnswerBox"
                className="w-full rounded-xl border border-[var(--green)]/35 bg-[var(--green-soft)]/30 px-3 py-2.5 space-y-1.5 text-[13.5px] leading-[1.62] text-[var(--ink)]"
              >
                <div className="math-scroll-box overflow-x-auto">
                  <MathBlock
                    latex={
                      'S = \\{15, 9, 5, 3, 3, 5, 9, \\dots\\}, \\qquad \\min S = 3 \\; (\\text{attained at } n = 3 \\text{ and } n = 4)'
                    }
                  />
                </div>
                <p className="m-0 text-[var(--ink)]/90">
                  <MathText
                    text={
                      'Because $n \\in \\mathbb{Z}$, we have $|n - 7/2| \\ge 1/2$, so $(n - 7/2)^2 + 11/4 \\ge 1/4 + 11/4 = 3$, with equality at $n = 3$ and $n = 4$.'
                    }
                    disableLinks
                  />
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Row 4: Think: why the property fails in Q_{>0} */}
      <div className="pt-3 border-t border-[var(--island-border)] space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="hand-heading text-[21px] sm:text-[23px] font-bold text-[var(--ink)]">
            Think: why the property fails in <MathText text={'$\\mathbb{Q}_{>0}$'} disableLinks />
          </div>
          <button
            type="button"
            id="wopQFailureBtn"
            aria-expanded={showQFailure}
            onClick={() => setShowQFailure((prev) => !prev)}
            className={`tool-btn border border-[var(--chip-border)] text-[12px] py-1 px-2.5 ${FOCUS_RING_CLASS}`}
          >
            <HelpCircle size={13} />
            <span>{showQFailure ? 'Hide why' : 'See why'}</span>
          </button>
        </div>

        {showQFailure && (
          <div
            id="wopQFailureBox"
            className="rounded-xl border border-[var(--red)]/35 bg-[var(--red)]/8 px-3.5 py-3 space-y-1.5 text-[14px] leading-[1.68] text-[var(--ink)]"
          >
            <div className="math-scroll-box overflow-x-auto">
              <MathBlock
                latex={
                  'T = \\left\\{\\frac{1}{n} : n \\in \\mathbb{Z}_{>0}\\right\\} \\subseteq \\mathbb{Q}_{>0} \\implies \\inf T = 0 \\notin T'
                }
              />
            </div>
            <p className="m-0 text-[var(--ink)]/92">
              <MathText
                text={
                  'For any candidate $q \\in \\mathbb{Q}_{>0}$, the rational number $q / 2$ still satisfies $0 < q / 2 < q$, so positive rationals can decrease indefinitely toward $0$ without ever reaching a minimum element in the set.'
                }
                disableLinks
              />
            </p>
          </div>
        )}
      </div>
    </div>
  );
});
