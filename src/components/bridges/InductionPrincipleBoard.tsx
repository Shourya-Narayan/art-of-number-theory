import { AlertTriangle, BookOpen, ChevronDown, ChevronUp, PencilLine } from 'lucide-react';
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

interface WorkedInductionExample {
  id: string;
  principle: 'first' | 'second';
  source: string;
  title: string;
  claim: string;
  baseCase: string;
  stepSetup: string;
  stepMath: string[];
  takeawayNote: string;
  caution?: string;
}

const FIRST_PRINCIPLE_EXAMPLES: readonly WorkedInductionExample[] = [
  {
    id: 'first-powers-of-2',
    principle: 'first',
    source: 'Burton §1.1, p. 4',
    title: 'Sum of Powers of 2',
    claim:
      'For every positive integer $n \\ge 1$, prove that $1 + 2 + 2^2 + 2^3 + \\dots + 2^{n-1} = 2^n - 1$.',
    baseCase: 'At $n = 1$, the left side is $1$ and the right side is $2^1 - 1 = 1$, so the base case holds.',
    stepSetup:
      'Assume the formula holds for $n = k$: $1 + 2 + 2^2 + \\dots + 2^{k-1} = 2^k - 1$. Add the next term $2^k$ to both sides:',
    stepMath: [
      '1 + 2 + 2^2 + \\dots + 2^{k-1} + 2^k = (2^k - 1) + 2^k = 2 \\cdot 2^k - 1 = 2^{k+1} - 1',
    ],
    takeawayNote:
      'Only the single previous case $n = k$ is needed to step to $n = k + 1$, so the First Principle applies directly.',
    caution:
      'Burton’s warning (p. 4): the false formula $1 + 3 + 5 + \\dots + (2n - 1) = n^2 + 3$ also passes the exact same inductive step because $(k^2 + 3) + (2k + 1) = (k + 1)^2 + 3$, yet it fails for every $n \\ge 1$ because no base case exists.',
  },
  {
    id: 'first-binomial',
    principle: 'first',
    source: 'Burton §1.2, Thm 1.3 (pp. 8-10)',
    title: 'The Binomial Theorem',
    claim:
      'For every integer $n \\ge 1$, prove that $(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k$.',
    baseCase:
      'At $n = 1$, $\\binom{1}{0} a + \\binom{1}{1} b = a + b = (a + b)^1$.',
    stepSetup:
      'Assume the expansion holds for $n$. Multiply both sides by $(a + b)$, split into two sums, shift the index in the second sum, and apply Pascal’s rule $\\binom{n}{k} + \\binom{n}{k-1} = \\binom{n+1}{k}$:',
    stepMath: [
      '(a + b)^{n+1} = (a + b)\\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k = a^{n+1} + \\sum_{k=1}^{n}\\left[\\binom{n}{k} + \\binom{n}{k-1}\\right] a^{n+1-k} b^k + b^{n+1}',
      '= \\sum_{k=0}^{n+1} \\binom{n+1}{k} a^{n+1-k} b^k',
    ],
    takeawayNote:
      'Multiplying by one factor $(a + b)$ links row $n$ of Pascal’s triangle directly to row $n + 1$, making the First Principle the exact fit.',
  },
];

const SECOND_PRINCIPLE_EXAMPLES: readonly WorkedInductionExample[] = [
  {
    id: 'second-lucas',
    principle: 'second',
    source: 'Burton §1.1, Example 1.1 (p. 6)',
    title: 'Exponential Bound on the Lucas Sequence',
    claim:
      'Define the Lucas sequence by $a_1 = 1$, $a_2 = 3$, and $a_n = a_{n-1} + a_{n-2}$ for $n \\ge 3$ ($1, 3, 4, 7, 11, 18, 29, \\dots$). Prove that $a_n < (7/4)^n$ for every integer $n \\ge 1$.',
    baseCase:
      'Check two starting values because the recurrence looks two steps back: $a_1 = 1 < 7/4$ and $a_2 = 3 < (7/4)^2 = 49/16$.',
    stepSetup:
      'Fix $k \\ge 3$ and assume $a_j < (7/4)^j$ holds for ALL $1 \\le j \\le k - 1$ (in particular, for both $k - 1$ and $k - 2$):',
    stepMath: [
      'a_k = a_{k-1} + a_{k-2} < \\left(\\frac{7}{4}\\right)^{k-1} + \\left(\\frac{7}{4}\\right)^{k-2} = \\left(\\frac{7}{4}\\right)^{k-2}\\!\\left(\\frac{7}{4} + 1\\right)',
      '= \\left(\\frac{7}{4}\\right)^{k-2}\\!\\left(\\frac{11}{4}\\right) < \\left(\\frac{7}{4}\\right)^{k-2}\\!\\left(\\frac{7}{4}\\right)^2 = \\left(\\frac{7}{4}\\right)^k \\qquad \\left(\\text{since } \\frac{11}{4} = \\frac{44}{16} < \\frac{49}{16}\\right)',
    ],
    takeawayNote:
      'Knowing only $a_{k-1} < (7/4)^{k-1}$ is not enough because $a_k$ also depends on $a_{k-2}$; the Second Principle supplies every earlier index at once.',
  },
  {
    id: 'second-geometric-factor',
    principle: 'second',
    source: 'Burton Problems 1.1 #3 (p. 7)',
    title: 'Factoring aⁿ − 1 via Two-Step Recurrence',
    claim:
      'Using the Second Principle of Induction and the identity $a^{k+1} - 1 = (a + 1)(a^k - 1) - a(a^{k-1} - 1)$, prove that $a^n - 1 = (a - 1)(a^{n-1} + a^{n-2} + \\dots + a + 1)$ for all $n \\ge 1$.',
    baseCase:
      'Check $n = 1$: $a^1 - 1 = (a - 1)(1)$, and $n = 2$: $a^2 - 1 = (a - 1)(a + 1)$.',
    stepSetup:
      'Fix $k \\ge 2$ and assume the identity holds for all $1 \\le j \\le k$. Substitute both the $k$ and $k - 1$ formulas into the two-step recurrence:',
    stepMath: [
      'a^{k+1} - 1 = (a + 1)(a - 1)\\sum_{j=0}^{k-1} a^j - a(a - 1)\\sum_{j=0}^{k-2} a^j',
      '= (a - 1)\\left[\\sum_{j=1}^{k} a^j + \\sum_{j=0}^{k-1} a^j - \\sum_{j=1}^{k-1} a^j\\right] = (a - 1)\\sum_{j=0}^{k} a^j',
    ],
    takeawayNote:
      'Whenever an algebraic recurrence expresses step $k + 1$ in terms of both $k$ and $k - 1$, verifying two base cases and invoking the Second Principle closes the proof cleanly.',
  },
];

interface PracticeProblemItem {
  num: number;
  tag: string;
  source: string;
  prompt: string;
}

const INDUCTION_PRACTICE_PROBLEMS: readonly PracticeProblemItem[] = [
  {
    num: 1,
    tag: 'Strengthen Hypothesis',
    source: 'Burton 1.1 #10(a)',
    prompt:
      'Prove by induction that for every integer $n \\ge 1$, $\\displaystyle \\frac{1}{1^2} + \\frac{1}{2^2} + \\frac{1}{3^2} + \\dots + \\frac{1}{n^2} \\le 2 - \\frac{1}{n}$. (Notice why trying to prove $\\le 2$ directly stalls.)',
  },
  {
    num: 2,
    tag: 'Weighted Series',
    source: 'Burton 1.1 #10(b)',
    prompt:
      'Prove that for every integer $n \\ge 1$, $\\displaystyle \\frac{1}{2} + \\frac{2}{2^2} + \\frac{3}{2^3} + \\dots + \\frac{n}{2^n} = 2 - \\frac{n + 2}{2^n}$.',
  },
  {
    num: 3,
    tag: 'Inequality',
    source: 'Burton 1.1 #9',
    prompt:
      'Establish Bernoulli’s inequality: if $a \\in \\mathbb{R}$ satisfies $1 + a > 0$, then $(1 + a)^n \\ge 1 + na$ for all integers $n \\ge 1$.',
  },
  {
    num: 4,
    tag: 'Shifted Base Case',
    source: 'Burton 1.1 #6',
    prompt:
      'Prove that $n! > n^2$ for every integer $n \\ge 4$, whereas $n! > n^3$ for every integer $n \\ge 6$.',
  },
  {
    num: 5,
    tag: 'Binomial Bounds',
    source: 'Burton 1.2 #9',
    prompt:
      'Prove by induction that $\\displaystyle 2^n < \\binom{2n}{n} < 2^{2n}$ for every integer $n > 1$.',
  },
  {
    num: 6,
    tag: 'Pascal Identity',
    source: 'Burton 1.2 #5(a)',
    prompt:
      'Using induction and Pascal’s rule, prove the Hockey-Stick identity: for every $n \\ge 2$, $\\displaystyle \\binom{2}{2} + \\binom{3}{2} + \\binom{4}{2} + \\dots + \\binom{n}{2} = \\binom{n+1}{3}$.',
  },
  {
    num: 7,
    tag: 'Factorial Product',
    source: 'Burton 1.1 #8',
    prompt:
      'Verify by induction that $\\displaystyle 2 \\cdot 6 \\cdot 10 \\cdot 14 \\cdots (4n - 2) = \\frac{(2n)!}{n!}$ for all $n \\ge 1$, and deduce that $2^n (n!)^2 \\le (2n)!$.',
  },
  {
    num: 8,
    tag: 'Integrality',
    source: 'Burton 1.1 #11',
    prompt:
      'Prove by induction that $\\displaystyle \\frac{(2n)!}{2^n n!}$ is an integer for every integer $n \\ge 0$.',
  },
  {
    num: 9,
    tag: 'Second Principle',
    source: 'Prime Factorization',
    prompt:
      'Using the Second Principle of Induction, prove that every integer $n \\ge 2$ is either a prime number or can be written as a product of prime numbers.',
  },
  {
    num: 10,
    tag: 'Second Principle',
    source: 'Binary Expansion',
    prompt:
      'Using the Second Principle of Induction, prove that every positive integer $n \\ge 1$ can be expressed as a sum of distinct powers of $2$: $n = 2^{e_1} + 2^{e_2} + \\dots + 2^{e_r}$ with $0 \\le e_1 < e_2 < \\dots < e_r$.',
  },
  {
    num: 11,
    tag: 'Multi-Base Strong',
    source: 'Postage Stamps',
    prompt:
      'Prove that every integer $n \\ge 8$ can be written in the form $n = 3x + 5y$ for some nonnegative integers $x, y \\in \\mathbb{Z}_{\\ge 0}$.',
  },
  {
    num: 12,
    tag: 'Spot the Flaw',
    source: 'Classic Paradox',
    prompt:
      'Consider the "proof" that all horses have the same color: for $n = 1$ horse the claim is trivial; assuming any $k$ horses share a color, in a group of $k + 1$ horses the first $k$ share a color and the last $k$ share a color, so all $k + 1$ share that color. Identify the exact value of $k$ where the step breaks and explain why.',
  },
];

const ExampleAccordion = memo(function ExampleAccordion({
  example,
  accentVar,
  softVar,
  defaultOpen = false,
}: {
  example: WorkedInductionExample;
  accentVar: string;
  softVar: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div
      className="rounded-xl border bg-[var(--bg)] overflow-hidden transition-colors"
      style={{ borderColor: `color-mix(in srgb, ${accentVar} 42%, var(--island-border))` }}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`w-full text-left px-3.5 sm:px-4 py-3 flex items-start justify-between gap-3 cursor-pointer hover:bg-[var(--chip-bg)]/45 transition ${FOCUS_RING_CLASS}`}
      >
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className="text-[10.5px] font-bold uppercase tracking-wider"
              style={{ color: accentVar }}
            >
              {example.source}
            </span>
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
        <div
          className="px-3.5 sm:px-4 py-3.5 border-t border-[var(--island-border)] space-y-2.5 text-[14px] leading-[1.68] text-[var(--ink)]/92"
          style={{ background: `color-mix(in srgb, ${softVar} 22%, var(--bg))` }}
        >
          <div>
            <strong style={{ color: accentVar }}>Base case: </strong>
            <MathText text={example.baseCase} disableLinks />
          </div>
          <div>
            <strong style={{ color: accentVar }}>Inductive step: </strong>
            <MathText text={example.stepSetup} disableLinks />
          </div>
          <div className="math-scroll-box px-3 py-2.5 rounded-lg bg-[var(--bg)] border border-[var(--island-border)] space-y-1.5 overflow-x-auto">
            {example.stepMath.map((latex, idx) => (
              <MathBlock key={idx} latex={latex} />
            ))}
          </div>
          <div className="text-[13.5px] text-[var(--ink)]">
            <MathText text={example.takeawayNote} disableLinks />
          </div>
          {example.caution && (
            <div className="marker-wash-red px-3 py-2 flex items-start gap-2 text-[13px] leading-[1.6]">
              <AlertTriangle size={14} className="text-[var(--red)] shrink-0 mt-0.5" />
              <div>
                <MathText text={example.caution} disableLinks />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
});

/**
 * Interactive hand-drawn board for Thm 1.2 (Principle of Finite Induction: Weak & Strong).
 * Branches from Induction into First Principle and Second Principle, presents two worked
 * Burton Chapter 1 examples for each principle, and finishes with 12 solution-free practice problems.
 */
export const InductionPrincipleBoard = memo(function InductionPrincipleBoard() {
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
      id="inductionPrincipleBoard"
      data-testid="induction-principle-board"
      className="space-y-5"
    >
      {/* Card 1: Branching Diagram (Induction -> First Principle & Second Principle) */}
      <div className="sketch-card px-4 sm:px-6 py-5 sm:py-6 space-y-5">
        <div ref={diagramRef} className="relative">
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
                stroke="var(--blue)"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d={buildArrowHead(arrows.sx, arrows.sy, arrows.lx, arrows.ly)}
                fill="none"
                stroke="var(--blue)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={`M ${arrows.sx.toFixed(1)} ${arrows.sy.toFixed(1)} L ${arrows.rx.toFixed(1)} ${arrows.ry.toFixed(1)}`}
                fill="none"
                stroke="var(--violet)"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d={buildArrowHead(arrows.sx, arrows.sy, arrows.rx, arrows.ry)}
                fill="none"
                stroke="var(--violet)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}

          {/* Top Root Node */}
          <div className="relative z-[2] flex justify-center">
            <div
              ref={topBoxRef}
              id="inductionRootNode"
              className="inline-flex items-center px-6 py-2.5 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg)] hand-heading text-[24px] sm:text-[26px] font-bold text-[var(--ink)]"
            >
              Induction
            </div>
          </div>

          {/* Two Separated Principle Cards */}
          <div className="relative z-[2] mt-6 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {/* First Principle of Induction */}
            <div
              ref={leftCardRef}
              id="firstPrincipleCard"
              className="rounded-2xl border-2 border-[var(--blue)]/55 bg-[var(--bg)] p-4 sm:p-5 space-y-2.5"
            >
              <div className="hand-heading text-[22px] sm:text-[23px] font-bold text-[var(--blue)] leading-tight">
                First Principle of Induction
              </div>
              <p className="m-0 text-[15px] leading-[1.72] text-[var(--ink)]">
                <MathText
                  text={
                    'If a statement is true at an initial value $k = a$, and whenever it holds for $k = n$ ($n \\ge a$) it also holds for $k = n + 1$, then the statement is true for all $k \\ge a$.'
                  }
                  disableLinks
                />
              </p>
              <div className="math-scroll-box px-3 py-2 rounded-xl bg-[var(--blue-soft)]/35 border border-[var(--blue)]/30 overflow-x-auto">
                <MathBlock
                  latex={
                    '\\begin{aligned} &P(a) \\;\\land\\; \\bigl(\\forall\\, n \\ge a,\\; P(n) \\Rightarrow P(n + 1)\\bigr) \\\\ &\\Longrightarrow\\; \\forall\\, k \\ge a,\\; P(k) \\end{aligned}'
                  }
                />
              </div>
            </div>

            {/* Second Principle of Induction */}
            <div
              ref={rightCardRef}
              id="secondPrincipleCard"
              className="rounded-2xl border-2 border-[var(--violet)]/55 bg-[var(--bg)] p-4 sm:p-5 space-y-2.5"
            >
              <div className="hand-heading text-[22px] sm:text-[23px] font-bold text-[var(--violet)] leading-tight">
                Second Principle of Induction
              </div>
              <p className="m-0 text-[15px] leading-[1.72] text-[var(--ink)]">
                <MathText
                  text={
                    'If a statement is true at an initial value $k = a$, and whenever it holds for all $a \\le k \\le n$ ($n \\ge a$) it also holds for $k = n + 1$, then the statement is true for all $k \\ge a$.'
                  }
                  disableLinks
                />
              </p>
              <div className="math-scroll-box px-3 py-2 rounded-xl bg-[var(--violet-soft)]/35 border border-[var(--violet)]/30 overflow-x-auto">
                <MathBlock
                  latex={
                    '\\begin{aligned} &P(a) \\;\\land\\; \\bigl(\\forall\\, n \\ge a,\\; (\\forall\\, a \\le k \\le n,\\; P(k)) \\Rightarrow P(n + 1)\\bigr) \\\\ &\\Longrightarrow\\; \\forall\\, k \\ge a,\\; P(k) \\end{aligned}'
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2: Worked Examples from Burton Chapter 1 (2 First Principle + 2 Second Principle) */}
      <div className="sketch-card px-4 sm:px-6 py-5 space-y-4">
        <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-wider text-[var(--accent)]">
          <BookOpen size={14} />
          <span>Worked Examples · Burton Chapter 1</span>
        </div>

        <div className="space-y-5">
          {/* First Principle examples (sequential) */}
          <div className="space-y-3">
            <div className="hand-heading text-[20px] font-bold text-[var(--blue)]">
              First Principle Examples
            </div>
            {FIRST_PRINCIPLE_EXAMPLES.map((ex, idx) => (
              <ExampleAccordion
                key={ex.id}
                example={ex}
                accentVar="var(--blue)"
                softVar="var(--blue-soft)"
                defaultOpen={idx === 0}
              />
            ))}
          </div>

          {/* Second Principle examples (sequential) */}
          <div className="space-y-3 pt-1">
            <div className="hand-heading text-[20px] font-bold text-[var(--violet)]">
              Second Principle Examples
            </div>
            {SECOND_PRINCIPLE_EXAMPLES.map((ex, idx) => (
              <ExampleAccordion
                key={ex.id}
                example={ex}
                accentVar="var(--violet)"
                softVar="var(--violet-soft)"
                defaultOpen={idx === 0}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Card 3: 12 Induction Practice Problems (strictly no solutions) */}
      <div
        id="inductionPracticeList"
        data-testid="induction-practice-list"
        className="sketch-card px-4 sm:px-6 py-5 space-y-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--island-border)]">
          <div className="flex items-center gap-2">
            <PencilLine size={15} className="text-[var(--accent)]" />
            <h3 className="hand-heading text-[22px] font-bold text-[var(--ink)] m-0">
              Practice Problems on Induction
            </h3>
          </div>
          <span className="text-[11.5px] font-semibold text-[var(--muted)]">
            12 problems · work these out on paper (no solutions shown)
          </span>
        </div>

        <ol className="m-0 p-0 list-none space-y-3">
          {INDUCTION_PRACTICE_PROBLEMS.map((prob) => (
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
                <span className="text-[10.5px] font-medium text-[var(--muted)]">
                  {prob.source}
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
