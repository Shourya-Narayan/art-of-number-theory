import { BookOpen, ChevronDown, ChevronUp, HelpCircle, PencilLine } from 'lucide-react';
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { MathBlock, MathText } from '../MathText';

const FOCUS_RING_CLASS =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]';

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

interface DescentExample {
  id: string;
  label: string;
  title: string;
  claim: string;
  measure: string;
  descentSetup: string;
  descentMath: string[];
  contradiction: string;
}

const DESCENT_EXAMPLES: readonly DescentExample[] = [
  {
    id: 'descent-sqrt2',
    label: 'Classic Minimal Denominator',
    title: 'Irrationality of √2',
    claim: 'Prove that $\\sqrt{2}$ cannot be written as $a / b$ with $a, b \\in \\mathbb{Z}_{>0}$.',
    measure:
      'Suppose $\\sqrt{2} \\in \\mathbb{Q}$. Arrest the representation $\\sqrt{2} = a / b$ ($a, b \\in \\mathbb{Z}_{>0}$) with the smallest positive denominator $b$.',
    descentSetup: 'Squaring both sides gives $a^2 = 2b^2$, forcing both $a$ and $b$ to be even:',
    descentMath: [
      'a^2 = 2b^2 \\implies 2 \\mid a^2 \\implies a = 2a_1 \\quad (a_1 \\in \\mathbb{Z}_{>0})',
      '4a_1^2 = 2b^2 \\implies b^2 = 2a_1^2 \\implies b = 2b_1 \\quad (0 < b_1 = b/2 < b)',
      '\\sqrt{2} = \\frac{a_1}{b_1} \\quad \\text{with} \\quad 0 < b_1 < b',
    ],
    contradiction:
      'This produces a valid representation with a strictly smaller positive denominator $b_1 < b$, contradicting the minimality of $b$. Hence $\\sqrt{2} \\notin \\mathbb{Q}$.',
  },
  {
    id: 'descent-cubic-norm',
    label: 'Diophantine Parity Descent',
    title: 'Only the Trivial Solution to a³ + 2b³ + 4c³ = 0',
    claim:
      'Prove that the only integer triple $(a, b, c) \\in \\mathbb{Z}^3$ satisfying $a^3 + 2b^3 + 4c^3 = 0$ is $(0, 0, 0)$.',
    measure:
      'Suppose a nonzero integer solution exists. Choose a nonzero solution $(a, b, c)$ that minimizes the positive integer norm $M = |a| + |b| + |c| > 0$.',
    descentSetup:
      'Trace parity through the equation three times in a row:',
    descentMath: [
      'a^3 = -2(b^3 + 2c^3) \\implies 2 \\mid a \\implies a = 2a_1 \\implies 4a_1^3 + b^3 + 2c^3 = 0',
      'b^3 = -2(2a_1^3 + c^3) \\implies 2 \\mid b \\implies b = 2b_1 \\implies 2a_1^3 + 4b_1^3 + c^3 = 0',
      'c^3 = -2(a_1^3 + 2b_1^3) \\implies 2 \\mid c \\implies c = 2c_1 \\implies a_1^3 + 2b_1^3 + 4c_1^3 = 0',
    ],
    contradiction:
      'Because $(a, b, c) \\neq (0, 0, 0)$, the halved triple $(a_1, b_1, c_1) = (a/2, b/2, c/2)$ is also a nonzero integer solution with strictly smaller positive norm $0 < |a_1| + |b_1| + |c_1| = M / 2 < M$ ($\\bot$).',
  },
];

interface DescentPracticeItem {
  num: number;
  tag: string;
  prompt: string;
}

const DESCENT_PRACTICE_PROBLEMS: readonly DescentPracticeItem[] = [
  {
    num: 1,
    tag: 'Irrationality',
    prompt:
      'Use Minimal Criminal / Infinite Descent to prove that $\\sqrt{3} \\notin \\mathbb{Q}$ and $\\sqrt[3]{2} \\notin \\mathbb{Q}$.',
  },
  {
    num: 2,
    tag: 'Mod-3 Descent',
    prompt:
      'Prove that the only integer solution to $x^2 + y^2 = 3z^2$ is $(x, y, z) = (0, 0, 0)$.',
  },
  {
    num: 3,
    tag: 'Mod-4 Descent',
    prompt:
      'Prove that the only integer solution to $x^2 + y^2 + z^2 = 2xyz$ is $(x, y, z) = (0, 0, 0)$.',
  },
  {
    num: 4,
    tag: 'Cyclic Mod-3',
    prompt:
      'Prove that $x^3 + 3y^3 + 9z^3 = 9xyz$ has no integer solutions other than $(x, y, z) = (0, 0, 0)$.',
  },
  {
    num: 5,
    tag: 'Parity Descent',
    prompt:
      'Prove that $a^2 + b^2 + c^2 = a^2 b^2$ has no integer solutions other than $(a, b, c) = (0, 0, 0)$.',
  },
  {
    num: 6,
    tag: 'Four Variables',
    prompt:
      'Prove that no positive integers $x, y, z, w$ satisfy $x^2 + y^2 = 3(z^2 + w^2)$.',
  },
  {
    num: 7,
    tag: 'Minimal Criminal',
    prompt:
      'Assuming Euclid’s Lemma (if a prime $p$ divides $ab$, then $p \\mid a$ or $p \\mid b$), use the Minimal Criminal method to prove that every integer $n \\ge 2$ has a unique prime factorization up to order.',
  },
  {
    num: 8,
    tag: 'Fermat Challenge',
    prompt:
      'Prove that there are no positive integers $x, y, z$ satisfying $x^4 + y^4 = z^2$ (hint: start with a primitive solution minimizing $z$ and parametrize the Pythagorean triple $(x^2, y^2, z)$).',
  },
];

const DescentExampleCard = memo(function DescentExampleCard({
  example,
  defaultOpen = false,
}: {
  example: DescentExample;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-[var(--green)]/42 bg-[var(--bg)] overflow-hidden transition-colors">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`w-full text-left px-3.5 sm:px-4 py-3 flex items-start justify-between gap-3 cursor-pointer hover:bg-[var(--chip-bg)]/45 transition ${FOCUS_RING_CLASS}`}
      >
        <div className="min-w-0 space-y-1">
          <div className="text-[10.5px] font-bold uppercase tracking-wider text-[var(--green)]">
            {example.label}
          </div>
          <div className="hand-heading text-[19px] font-bold text-[var(--ink)] leading-tight">
            {example.title}
          </div>
          <div className="text-[13.5px] leading-[1.6] text-[var(--ink)]/88">
            <MathText text={example.claim} disableLinks />
          </div>
        </div>
        <span className="shrink-0 mt-1 text-[var(--muted)]">
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </span>
      </button>

      {open && (
        <div className="px-3.5 sm:px-4 py-3.5 border-t border-[var(--island-border)] bg-[var(--green-soft)]/18 space-y-2.5 text-[14px] leading-[1.68] text-[var(--ink)]/92">
          <div>
            <strong className="text-[var(--green)]">Arrest the minimal criminal: </strong>
            <MathText text={example.measure} disableLinks />
          </div>
          <div>
            <strong className="text-[var(--green)]">Descent step: </strong>
            <MathText text={example.descentSetup} disableLinks />
          </div>
          <div className="math-scroll-box px-3 py-2.5 rounded-lg bg-[var(--bg)] border border-[var(--island-border)] space-y-1.5 overflow-x-auto">
            {example.descentMath.map((latex, idx) => (
              <MathBlock key={idx} latex={latex} />
            ))}
          </div>
          <div className="text-[13.5px] text-[var(--ink)]">
            <strong className="text-[var(--red)]">Contradiction: </strong>
            <MathText text={example.contradiction} disableLinks />
          </div>
        </div>
      )}
    </div>
  );
});

/**
 * Interactive hand-drawn board for Thm 1.2b (Minimal Criminal & Method of Infinite Descent).
 * Parallels WopPrincipleBoard and InductionPrincipleBoard: Basic Intuition, branching into
 * Minimal Criminal (WOP view) and Infinite Descent (Fermat view), two worked examples,
 * strict-positivity reflection, and 8 solution-free practice problems.
 */
export const InfiniteDescentBoard = memo(function InfiniteDescentBoard() {
  const [showZeroTrap, setShowZeroTrap] = useState(false);

  const diagramRef = useRef<HTMLDivElement | null>(null);
  const topBoxRef = useRef<HTMLDivElement | null>(null);
  const leftCardRef = useRef<HTMLDivElement | null>(null);
  const rightCardRef = useRef<HTMLDivElement | null>(null);
  const [arrows, setArrows] = useState<BranchArrows | null>(null);

  const measureArrows = useCallback(() => {
    const root = diagramRef.current;
    const topEl = topBoxRef.current;
    const leftEl = leftCardRef.current;
    const rightEl = rightCardRef.current;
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
  }, [measureArrows]);

  return (
    <div
      id="infiniteDescentBoard"
      data-testid="infinite-descent-board"
      className="space-y-5"
    >
      {/* Card 1: Basic Intuition + Branching Diagram + Zero-Boundary Think Check */}
      <div className="sketch-card px-4 sm:px-6 py-5 sm:py-6 space-y-6">
        {/* Basic Intuition */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
          <div className="hand-heading text-[22px] sm:text-[24px] font-bold text-[var(--ink)] shrink-0 sm:w-[156px]">
            Basic Intuition
          </div>
          <div className="flex-1 rounded-xl border border-[var(--island-border)] bg-[var(--bg)] px-4 py-3 text-[15px] leading-[1.68] text-[var(--ink)]">
            <MathText
              text={
                'There is no infinite strictly decreasing sequence of positive integers $x_0 > x_1 > x_2 > \\dots > 0$. So if every positive counterexample forces a strictly smaller positive counterexample, no counterexample can exist.'
              }
              disableLinks
            />
          </div>
        </div>

        {/* Branching Diagram: Minimal Criminal / Infinite Descent -> Two Equivalent Views */}
        <div ref={diagramRef} className="relative pt-2 border-t border-[var(--island-border)]">
          {arrows && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1] overflow-visible"
              width={arrows.width}
              height={arrows.height}
              viewBox={`0 0 ${arrows.width} ${arrows.height}`}
            >
              <path
                d={`M ${arrows.sx.toFixed(1)} ${arrows.sy.toFixed(1)} L ${arrows.lx.toFixed(1)} ${arrows.ly.toFixed(1)}`}
                fill="none"
                stroke="var(--green)"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d={buildArrowHead(arrows.sx, arrows.sy, arrows.lx, arrows.ly)}
                fill="none"
                stroke="var(--green)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={`M ${arrows.sx.toFixed(1)} ${arrows.sy.toFixed(1)} L ${arrows.rx.toFixed(1)} ${arrows.ry.toFixed(1)}`}
                fill="none"
                stroke="var(--gold)"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d={buildArrowHead(arrows.sx, arrows.sy, arrows.rx, arrows.ry)}
                fill="none"
                stroke="var(--gold)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}

          {/* Top Root Node */}
          <div className="relative z-[2] flex justify-center pt-2">
            <div
              ref={topBoxRef}
              id="descentRootNode"
              className="inline-flex items-center px-5 sm:px-6 py-2.5 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg)] hand-heading text-[22px] sm:text-[25px] font-bold text-[var(--ink)] text-center"
            >
              Minimal Criminal / Infinite Descent
            </div>
          </div>

          {/* Two Separated Formulation Cards */}
          <div className="relative z-[2] mt-6 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {/* Left: Minimal Criminal (WOP View) */}
            <div
              ref={leftCardRef}
              id="minimalCriminalCard"
              className="rounded-2xl border-2 border-[var(--green)]/55 bg-[var(--bg)] p-4 sm:p-5 space-y-2.5"
            >
              <div className="hand-heading text-[22px] sm:text-[23px] font-bold text-[var(--green)] leading-tight">
                Minimal Criminal (WOP Form)
              </div>
              <p className="m-0 text-[15px] leading-[1.72] text-[var(--ink)]">
                <MathText
                  text={
                    'Suppose the set of positive counterexamples $C \\subseteq \\mathbb{Z}_{>0}$ is nonempty. Pick the least offender $m = \\min C$, so every $1 \\le k < m$ obeys the claim. Use $m$ to build an even smaller offender $m_1 \\in C$ with $0 < m_1 < m$, contradicting minimality.'
                  }
                  disableLinks
                />
              </p>
              <div className="math-scroll-box px-3 py-2 rounded-xl bg-[var(--green-soft)]/30 border border-[var(--green)]/30 overflow-x-auto">
                <MathBlock
                  latex={
                    '\\begin{aligned} &m = \\min C \\in \\mathbb{Z}_{>0} \\implies \\exists\\, m_1 \\in C,\\; 0 < m_1 < m \\\\ &\\Longrightarrow\\; \\text{contradiction } (\\bot) \\implies C = \\varnothing \\end{aligned}'
                  }
                />
              </div>
            </div>

            {/* Right: Infinite Descent (Fermat View) */}
            <div
              ref={rightCardRef}
              id="infiniteDescentCard"
              className="rounded-2xl border-2 border-[var(--gold)]/60 bg-[var(--bg)] p-4 sm:p-5 space-y-2.5"
            >
              <div className="hand-heading text-[22px] sm:text-[23px] font-bold text-[var(--gold)] leading-tight">
                Infinite Descent (Fermat Form)
              </div>
              <p className="m-0 text-[15px] leading-[1.72] text-[var(--ink)]">
                <MathText
                  text={
                    'Assume a positive integer solution $x_0 \\in \\mathbb{Z}_{>0}$ exists, and show how any positive solution generates another positive solution $x_1$ with $0 < x_1 < x_0$. Repeating the step produces an infinite strictly decreasing chain in $\\mathbb{Z}_{>0}$, which is impossible.'
                  }
                  disableLinks
                />
              </p>
              <div className="math-scroll-box px-3 py-2 rounded-xl bg-[var(--gold-soft)]/30 border border-[var(--gold)]/35 overflow-x-auto">
                <MathBlock latex={'x_0 > x_1 > x_2 > \\dots > 0 \\;\\text{ in }\\; \\mathbb{Z}_{>0} \\quad\\text{is impossible}'} />
              </div>
            </div>
          </div>
        </div>

        {/* Think: Why x_1 > 0 is mandatory */}
        <div className="pt-3 border-t border-[var(--island-border)] space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="hand-heading text-[20px] sm:text-[22px] font-bold text-[var(--ink)]">
              Think: why is <MathText text={'$x_1 > 0$'} disableLinks /> strictly required in every descent step?
            </div>
            <button
              type="button"
              id="descentZeroTrapBtn"
              aria-expanded={showZeroTrap}
              onClick={() => setShowZeroTrap((prev) => !prev)}
              className={`tool-btn border border-[var(--chip-border)] text-[12px] py-1 px-2.5 ${FOCUS_RING_CLASS}`}
            >
              <HelpCircle size={13} />
              <span>{showZeroTrap ? 'Hide why' : 'See why'}</span>
            </button>
          </div>

          {showZeroTrap && (
            <div
              id="descentZeroTrapBox"
              className="rounded-xl border border-[var(--red)]/35 bg-[var(--red)]/8 px-3.5 py-3 space-y-1.5 text-[14px] leading-[1.68] text-[var(--ink)]"
            >
              <p className="m-0">
                <MathText
                  text={
                    'If your construction allows $x_1 = 0$, descent terminates peacefully at $0$ instead of giving a contradiction. In $a^3 + 2b^3 + 4c^3 = 0$, the triple $(0, 0, 0)$ really IS a solution, which is why we must minimize $M = |a| + |b| + |c| > 0$ over nonzero triples and verify $M / 2 > 0$.'
                  }
                  disableLinks
                />
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Card 2: Worked Examples */}
      <div className="sketch-card px-4 sm:px-6 py-5 space-y-3.5">
        <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-wider text-[var(--green)]">
          <BookOpen size={14} />
          <span>Worked Examples</span>
        </div>

        <div className="space-y-3.5">
          {DESCENT_EXAMPLES.map((ex, idx) => (
            <DescentExampleCard key={ex.id} example={ex} defaultOpen={idx === 0} />
          ))}
        </div>
      </div>

      {/* Card 3: 8 Practice Problems on Minimal Criminal / Infinite Descent (strictly no solutions) */}
      <div
        id="descentPracticeList"
        data-testid="descent-practice-list"
        className="sketch-card px-4 sm:px-6 py-5 space-y-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--island-border)]">
          <div className="flex items-center gap-2">
            <PencilLine size={15} className="text-[var(--green)]" />
            <h3 className="hand-heading text-[22px] font-bold text-[var(--ink)] m-0">
              Practice Problems on Minimal Criminal &amp; Infinite Descent
            </h3>
          </div>
          <span className="text-[11.5px] font-semibold text-[var(--muted)]">
            8 problems · work these out on paper (no solutions shown)
          </span>
        </div>

        <ol className="m-0 p-0 list-none space-y-3">
          {DESCENT_PRACTICE_PROBLEMS.map((prob) => (
            <li
              key={prob.num}
              className="rounded-xl border border-[var(--island-border)] bg-[var(--bg)] px-3.5 py-3 space-y-1.5"
            >
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-md text-[11px] font-bold bg-[var(--green-soft)] text-[var(--green)] border border-[var(--green)]/35 tabular-nums">
                  {prob.num}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                  {prob.tag}
                </span>
              </div>
              <div className="text-[14px] leading-[1.68] text-[var(--ink)]">
                <MathText text={prob.prompt} disableLinks />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
});
