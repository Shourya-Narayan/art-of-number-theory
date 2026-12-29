import { ChevronDown, ChevronUp, HelpCircle, Lightbulb } from 'lucide-react';
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { MathBlock, MathText } from '../MathText';

const FOCUS_RING_CLASS =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]';

interface BracketMetrics {
  width: number;
  height: number;
  ax: number;
  bx: number;
  rx: number;
  topY: number;
  botY: number;
}

/**
 * Interactive hand-drawn board for Sec 1.9 (Euclid's Division Algorithm intuition),
 * placed directly before Lem 1.9 (Euclidean Reduction Invariance).
 * Presents the prime-factor intuition for gcd(m + n), guided Questions 1 & 2,
 * the reduction lemma gcd(a, b) = gcd(r, b), and the pictorial a = b x q + r bracket diagram.
 */
export const EuclidDivisionAlgorithmBoard = memo(function EuclidDivisionAlgorithmBoard() {
  const [showWhyCoprime, setShowWhyCoprime] = useState(false);
  const [showQ1, setShowQ1] = useState(false);
  const [showQ2, setShowQ2] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const aRef = useRef<HTMLSpanElement | null>(null);
  const bRef = useRef<HTMLSpanElement | null>(null);
  const rRef = useRef<HTMLSpanElement | null>(null);
  const [metrics, setMetrics] = useState<BracketMetrics | null>(null);

  const measureBrackets = useCallback(() => {
    const root = stageRef.current;
    const aEl = aRef.current;
    const bEl = bRef.current;
    const rEl = rRef.current;
    if (!root || !aEl || !bEl || !rEl) return;

    const rootRect = root.getBoundingClientRect();
    const aRect = aEl.getBoundingClientRect();
    const bRect = bEl.getBoundingClientRect();
    const rRect = rEl.getBoundingClientRect();

    setMetrics({
      width: rootRect.width,
      height: rootRect.height,
      ax: aRect.left + aRect.width / 2 - rootRect.left,
      bx: bRect.left + bRect.width / 2 - rootRect.left,
      rx: rRect.left + rRect.width / 2 - rootRect.left,
      topY: aRect.top - rootRect.top - 4,
      botY: Math.max(bRect.bottom, rRect.bottom) - rootRect.top + 4,
    });
  }, []);

  useEffect(() => {
    measureBrackets();
    const raf = window.requestAnimationFrame(measureBrackets);
    const root = stageRef.current;
    if (!root || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measureBrackets);
      return () => {
        window.cancelAnimationFrame(raf);
        window.removeEventListener('resize', measureBrackets);
      };
    }
    const ro = new ResizeObserver(measureBrackets);
    ro.observe(root);
    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [measureBrackets]);

  return (
    <div
      id="euclidDivisionAlgorithmBoard"
      data-testid="euclid-division-algorithm-board"
      className="sketch-card px-4 sm:px-6 py-5 sm:py-6 space-y-5"
    >
      {/* Key Tip Banner */}
      <div className="rounded-xl border border-[var(--gold)]/45 bg-[var(--gold-soft)]/35 px-4 py-3 flex items-start gap-2.5 text-[15px] leading-[1.68] text-[var(--ink)]">
        <Lightbulb size={17} className="text-[var(--gold)] shrink-0 mt-1" />
        <div>
          <strong className="text-[var(--gold)]">Key tip: </strong>
          <span>Factor out the greatest common divisor first; the remaining cofactors are coprime.</span>
        </div>
      </div>

      {/* Prime-Factor Motivation Paragraph */}
      <div className="space-y-2.5 text-[15px] sm:text-[15.5px] leading-[1.78] text-[var(--ink)]">
        <p className="m-0">
          <MathText
            text={
              'For intuition (formalized via unique prime factorization in Ch. 2), suppose $p, q, r$ are distinct primes with $m = p^2 q$ and $n = p q^2 r$. Their shared prime powers give $\\gcd(m, n) = pq$, so $m + n = p^2 q + p q^2 r = pq(p + qr) = \\gcd(m, n)(p + qr)$. In general, the largest integer factor common to both terms of $m + n$ is $d = \\gcd(m, n)$, and the two cofactors left inside share no common factor $> 1$ '
            }
          />
          <button
            type="button"
            id="euclidWhyCoprimeBtn"
            aria-expanded={showWhyCoprime}
            onClick={() => setShowWhyCoprime((v) => !v)}
            className={`inline-flex items-center gap-0.5 font-semibold text-[var(--accent)] underline underline-offset-2 cursor-pointer ${FOCUS_RING_CLASS}`}
          >
            <span>(why?)</span>
          </button>
          <span>. Now answer the following:</span>
        </p>

        {showWhyCoprime && (
          <div
            id="euclidWhyCoprimeBox"
            className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)]/30 px-3.5 py-2.5 text-[14px] leading-[1.68] text-[var(--ink)]"
          >
            <MathText
              text={
                'Write $m = d u$ and $n = d v$ where $d = \\gcd(m, n)$. If $u$ and $v$ shared any common factor $c > 1$, then $dc > d$ would divide both $m$ and $n$, contradicting that $d$ is the greatest common divisor. Hence $\\gcd(u, v) = 1$.'
              }
              disableLinks
            />
          </div>
        )}
      </div>

      {/* Guided Questions 1 & 2 */}
      <div className="space-y-2.5">
        <div className="rounded-xl border border-[var(--island-border)] bg-[var(--bg)] px-4 py-3 space-y-2">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="text-[15px] leading-[1.68] text-[var(--ink)]">
              <strong className="text-[var(--blue)]">Question 1. </strong>
              <em>
                <MathText text={'Why is $\\gcd(a + b, b) = \\gcd(a, b)$?'} disableLinks />
              </em>
            </div>
            <button
              type="button"
              id="euclidQ1Btn"
              aria-expanded={showQ1}
              onClick={() => setShowQ1((v) => !v)}
              className={`tool-btn border border-[var(--chip-border)] text-[11.5px] py-1 px-2.5 shrink-0 ${FOCUS_RING_CLASS}`}
            >
              <HelpCircle size={12.5} />
              <span>{showQ1 ? 'Hide' : 'Check why'}</span>
              {showQ1 ? <ChevronUp size={12.5} /> : <ChevronDown size={12.5} />}
            </button>
          </div>
          {showQ1 && (
            <div
              id="euclidQ1Box"
              className="pt-2 border-t border-[var(--island-border)] text-[14px] leading-[1.68] text-[var(--ink)]/92"
            >
              <MathText
                text={
                  'Let $d = \\gcd(a, b)$, so $a = du$ and $b = dv$ with $\\gcd(u, v) = 1$. Then $a + b = d(u + v)$ and $b = dv$. Any prime factor dividing both $u + v$ and $v$ must also divide $(u + v) - v = u$, contradicting $\\gcd(u, v) = 1$. Thus $\\gcd(u + v, v) = 1$, giving $\\gcd(a + b, b) = d = \\gcd(a, b)$.'
                }
                disableLinks
              />
            </div>
          )}
        </div>

        <div className="rounded-xl border border-[var(--island-border)] bg-[var(--bg)] px-4 py-3 space-y-2">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="text-[15px] leading-[1.68] text-[var(--ink)]">
              <strong className="text-[var(--blue)]">Question 2. </strong>
              <em>
                <MathText text={'Why is $\\gcd(a + 3b, b) = \\gcd(a, b)$?'} disableLinks />
              </em>
            </div>
            <button
              type="button"
              id="euclidQ2Btn"
              aria-expanded={showQ2}
              onClick={() => setShowQ2((v) => !v)}
              className={`tool-btn border border-[var(--chip-border)] text-[11.5px] py-1 px-2.5 shrink-0 ${FOCUS_RING_CLASS}`}
            >
              <HelpCircle size={12.5} />
              <span>{showQ2 ? 'Hide' : 'Check why'}</span>
              {showQ2 ? <ChevronUp size={12.5} /> : <ChevronDown size={12.5} />}
            </button>
          </div>
          {showQ2 && (
            <div
              id="euclidQ2Box"
              className="pt-2 border-t border-[var(--island-border)] text-[14px] leading-[1.68] text-[var(--ink)]/92"
            >
              <MathText
                text={
                  'Applying Question 1 three times in a row gives $\\gcd(a + 3b, b) = \\gcd(a + 2b, b) = \\gcd(a + b, b) = \\gcd(a, b)$. Equivalently, factoring $d = \\gcd(a, b)$ yields $a + 3b = d(u + 3v)$, and any common divisor of $u + 3v$ and $v$ divides $(u + 3v) - 3v = u$, so $\\gcd(u + 3v, v) = 1$.'
                }
                disableLinks
              />
            </div>
          )}
        </div>
      </div>

      {/* Generalizing to the Lemma */}
      <div className="space-y-3 pt-1">
        <p className="m-0 text-[15px] text-[var(--muted)] font-medium">
          Generalizing the above problems, we have:
        </p>

        <div className="sketch-statement rounded-2xl border border-[var(--accent-border)] bg-[var(--bg)] px-4 sm:px-5 py-4 space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
            Euclid&rsquo;s Reduction Lemma
          </div>
          <p className="m-0 text-[15px] sm:text-[15.5px] leading-[1.72] text-[var(--ink)]">
            <MathText
              text={
                'Let $a, b$ be integers with $b > 0$. We can write $a = bq + r$ for integers $q, r$ where $0 \\le r < b$. Then:'
              }
              disableLinks
            />
          </p>
          <div className="math-scroll-box py-1 overflow-x-auto">
            <MathBlock latex={'\\gcd(a, b) = \\gcd(r, b)'} />
          </div>
        </div>
      </div>

      {/* Pictorial Bracket Diagram: a = b x q + r with top gcd(a, b) and bottom gcd(b, r) */}
      <div className="pt-2 space-y-2">
        <p className="m-0 text-[15px] text-[var(--ink)]/90">
          It is often helpful to remember things pictorially:
        </p>

        <div className="rounded-2xl border border-[var(--island-border)] bg-[var(--bg)] px-4 py-4 flex justify-center overflow-x-auto">
          <div
            ref={stageRef}
            id="euclidPictorialDiagram"
            data-testid="euclid-pictorial-diagram"
            className="relative inline-flex items-center justify-center px-8 py-14 select-none"
          >
            {metrics && (
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-visible"
                width={metrics.width}
                height={metrics.height}
                viewBox={`0 0 ${metrics.width} ${metrics.height}`}
              >
                {/* Upper bracket connecting a and b -> gcd(a, b) */}
                <path
                  d={`M ${metrics.ax.toFixed(1)} ${metrics.topY.toFixed(1)} L ${metrics.ax.toFixed(1)} ${(metrics.topY - 26).toFixed(1)} L ${metrics.bx.toFixed(1)} ${(metrics.topY - 26).toFixed(1)} L ${metrics.bx.toFixed(1)} ${metrics.topY.toFixed(1)}`}
                  fill="none"
                  stroke="var(--blue)"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Downward arrowheads at a and b */}
                <path
                  d={`M ${(metrics.ax - 4.5).toFixed(1)} ${(metrics.topY - 7).toFixed(1)} L ${metrics.ax.toFixed(1)} ${metrics.topY.toFixed(1)} L ${(metrics.ax + 4.5).toFixed(1)} ${(metrics.topY - 7).toFixed(1)}`}
                  fill="none"
                  stroke="var(--blue)"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={`M ${(metrics.bx - 4.5).toFixed(1)} ${(metrics.topY - 7).toFixed(1)} L ${metrics.bx.toFixed(1)} ${metrics.topY.toFixed(1)} L ${(metrics.bx + 4.5).toFixed(1)} ${(metrics.topY - 7).toFixed(1)}`}
                  fill="none"
                  stroke="var(--blue)"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x={((metrics.ax + metrics.bx) / 2).toFixed(1)}
                  y={(metrics.topY - 34).toFixed(1)}
                  textAnchor="middle"
                  fill="var(--blue)"
                  style={{
                    fontFamily: 'KaTeX_Main, Georgia, serif',
                    fontSize: '16px',
                    fontWeight: 600,
                  }}
                >
                  gcd(a, b)
                </text>

                {/* Lower bracket connecting b and r -> gcd(b, r) */}
                <path
                  d={`M ${metrics.bx.toFixed(1)} ${metrics.botY.toFixed(1)} L ${metrics.bx.toFixed(1)} ${(metrics.botY + 26).toFixed(1)} L ${metrics.rx.toFixed(1)} ${(metrics.botY + 26).toFixed(1)} L ${metrics.rx.toFixed(1)} ${metrics.botY.toFixed(1)}`}
                  fill="none"
                  stroke="var(--green)"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Upward arrowheads at b and r */}
                <path
                  d={`M ${(metrics.bx - 4.5).toFixed(1)} ${(metrics.botY + 7).toFixed(1)} L ${metrics.bx.toFixed(1)} ${metrics.botY.toFixed(1)} L ${(metrics.bx + 4.5).toFixed(1)} ${(metrics.botY + 7).toFixed(1)}`}
                  fill="none"
                  stroke="var(--green)"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={`M ${(metrics.rx - 4.5).toFixed(1)} ${(metrics.botY + 7).toFixed(1)} L ${metrics.rx.toFixed(1)} ${metrics.botY.toFixed(1)} L ${(metrics.rx + 4.5).toFixed(1)} ${(metrics.botY + 7).toFixed(1)}`}
                  fill="none"
                  stroke="var(--green)"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x={((metrics.bx + metrics.rx) / 2).toFixed(1)}
                  y={(metrics.botY + 46).toFixed(1)}
                  textAnchor="middle"
                  fill="var(--green)"
                  style={{
                    fontFamily: 'KaTeX_Main, Georgia, serif',
                    fontSize: '16px',
                    fontWeight: 600,
                  }}
                >
                  gcd(b, r)
                </text>
              </svg>
            )}

            {/* Central Equation Tokens: a = b × q + r */}
            <div className="relative z-[1] flex items-baseline gap-3 sm:gap-4 text-[30px] sm:text-[34px] leading-none text-[var(--ink)]">
              <span ref={aRef} className="inline-block px-1">
                <MathText text={'$a$'} disableLinks />
              </span>
              <span>
                <MathText text={'$=$'} disableLinks />
              </span>
              <span ref={bRef} className="inline-block px-1">
                <MathText text={'$b$'} disableLinks />
              </span>
              <span>
                <MathText text={'$\\times$'} disableLinks />
              </span>
              <span>
                <MathText text={'$q$'} disableLinks />
              </span>
              <span>
                <MathText text={'$+$'} disableLinks />
              </span>
              <span ref={rRef} className="inline-block px-1">
                <MathText text={'$r$'} disableLinks />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
