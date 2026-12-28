import { AlertTriangle } from 'lucide-react';
import { memo } from 'react';
import { MathBlock, MathText } from '../MathText';

/**
 * Interactive hand-drawn board for Thm 1.3 (The Division Algorithm).
 * Presents the Theorem Statement followed directly by the Well-Ordering Principle proof.
 */
export const DivisionAlgorithmBoard = memo(function DivisionAlgorithmBoard() {
  return (
    <div
      id="divisionAlgorithmBoard"
      data-testid="division-algorithm-board"
      className="space-y-5"
    >
      {/* Theorem Statement */}
      <div className="sketch-card px-4 sm:px-6 py-5 sm:py-6 flex justify-center">
        <div
          id="divAlgStatementBox"
          className="w-full max-w-[760px] sketch-statement rounded-2xl border border-[var(--accent-border)] bg-[var(--bg)] px-4 sm:px-5 py-4 space-y-2"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
            Theorem Statement
          </div>
          <div className="text-[15.5px] sm:text-[16px] leading-[1.72] text-[var(--ink)] font-medium">
            <MathText
              text={
                'For any integers $a, b$ with $b \\neq 0$, there exist unique integers $q$ and $r$ such that $a = bq + r$ and $0 \\le r < |b|$. When $b > 0$, explicitly $q = \\lfloor a/b \\rfloor$ and $r = a - b\\lfloor a/b \\rfloor$.'
              }
              disableLinks
            />
          </div>
        </div>
      </div>

      {/* Proof using WOP */}
      <div
        id="divAlgWopProofBox"
        data-testid="div-alg-wop-proof"
        className="sketch-card overflow-hidden"
        style={{
          borderColor: 'color-mix(in srgb, var(--gold) 45%, var(--island-border))',
        }}
      >
        <div className="px-4 sm:px-6 py-4 space-y-0.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
            Well-Ordering Principle
          </div>
          <h3 className="hand-heading text-[23px] sm:text-[25px] font-bold text-[var(--ink)] m-0 leading-tight">
            Proof using WOP
          </h3>
        </div>

        <div className="px-4 sm:px-6 pb-5 pt-3 border-t border-[var(--island-border)] space-y-4 text-[14.5px] sm:text-[15px] leading-[1.74] text-[var(--ink)]/92">
          {/* Step 1 */}
          <div className="space-y-2">
            <div className="font-bold text-[var(--gold)] text-[13.5px] uppercase tracking-wide">
              1. Build a nonempty set of nonnegative remainders
            </div>
            <div className="math-scroll-box px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--island-border)] overflow-x-auto">
              <MathBlock
                latex={'S = \\{a - bx : x \\in \\mathbb{Z},\\; a - bx \\ge 0\\} \\subseteq \\mathbb{Z}_{\\ge 0}'}
              />
            </div>
            <p className="m-0">
              <MathText
                text={
                  'Set $x = -|a| \\cdot \\operatorname{sgn}(b)$. Since $|b| \\ge 1$, we get $a - bx = a + |a| \\cdot |b| \\ge a + |a| \\ge 0$, so $S$ is a nonempty subset of $\\mathbb{Z}_{\\ge 0}$. By the Well-Ordering Principle (Def 1.1), $S$ has a least element $r = \\min S = a - bq \\ge 0$ for some $q \\in \\mathbb{Z}$.'
                }
                disableLinks
              />
            </p>
          </div>

          {/* Step 2 */}
          <div className="space-y-2">
            <div className="font-bold text-[var(--gold)] text-[13.5px] uppercase tracking-wide">
              2. Bound the minimal remainder: 0 ≤ r &lt; |b|
            </div>
            <div className="math-scroll-box px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--island-border)] overflow-x-auto">
              <MathBlock
                latex={
                  'r \\ge |b| \\implies s = r - |b| = a - b\\bigl(q + \\operatorname{sgn}(b)\\bigr) \\in S \\;\\text{ with }\\; 0 \\le s < r \\; (\\bot)'
                }
              />
            </div>
            <p className="m-0">
              <MathText
                text={
                  'If $r \\ge |b|$, then subtracting $|b|$ (shifting $q$ by $\\operatorname{sgn}(b) = \\pm 1$) produces another element $s = r - |b| \\in S$ strictly smaller than $r$, contradicting $r = \\min S$. Hence $0 \\le r < |b|$.'
                }
                disableLinks
              />
            </p>
          </div>

          {/* Step 3 */}
          <div className="space-y-2">
            <div className="font-bold text-[var(--gold)] text-[13.5px] uppercase tracking-wide">
              3. Uniqueness and explicit floor formula (b &gt; 0)
            </div>
            <div className="math-scroll-box px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--island-border)] space-y-1.5 overflow-x-auto">
              <MathBlock
                latex={
                  'bq_1 + r_1 = bq_2 + r_2 \\implies |b|\\cdot|q_1 - q_2| = |r_2 - r_1| < |b| \\implies q_1 = q_2,\\; r_1 = r_2'
                }
              />
              <MathBlock
                latex={
                  'b > 0:\\quad 0 \\le a - bq < b \\iff q \\le \\frac{a}{b} < q + 1 \\iff q = \\left\\lfloor \\frac{a}{b} \\right\\rfloor,\\; r = a - b\\left\\lfloor \\frac{a}{b} \\right\\rfloor'
                }
              />
            </div>
            <p className="m-0">
              <MathText
                text={
                  'Since $0 \\le r_1, r_2 < |b|$, their difference satisfies $|r_2 - r_1| < |b|$, forcing $|q_1 - q_2| < 1$. Because $q_1 - q_2 \\in \\mathbb{Z}$, we must have $q_1 = q_2$ and therefore $r_1 = r_2$.'
                }
                disableLinks
              />
            </p>
          </div>

          {/* Negative sign caution */}
          <div className="marker-wash-red px-3.5 py-2.5 flex items-start gap-2 text-[13.5px] leading-[1.65] text-[var(--ink)]/92">
            <AlertTriangle size={15} className="text-[var(--red)] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[var(--red)]">Watch out with negatives: </strong>
              <MathText
                text={
                  '$-23 = 5(-5) + 2$ (not $5(-4) - 3$), and $-23 = (-7)(4) + 5$ because the remainder must satisfy $0 \\le r < |b|$. The floor formula $q = \\lfloor a/b \\rfloor$ holds only when $b > 0$.'
                }
                disableLinks
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
