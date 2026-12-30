import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeStageBox, drawPillBar } from '../../engine/canvasUi';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughArrow,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 6: Thm 6.5: Euclid-Euler Theorem on Even Perfect Numbers
// =========================================================================
interface PerfectCase {
  p: number;
  mp: number;
  isPrime: boolean;
  factors: number[];
  sigmaMp: number;
  n: number;
  pill: string;
}

const PERFECT_CASES: readonly PerfectCase[] = [
  { p: 2, mp: 3, isPrime: true, factors: [1, 3], sigmaMp: 4, n: 6, pill: 'p=2 (6)' },
  { p: 3, mp: 7, isPrime: true, factors: [1, 7], sigmaMp: 8, n: 28, pill: 'p=3 (28)' },
  { p: 5, mp: 31, isPrime: true, factors: [1, 31], sigmaMp: 32, n: 496, pill: 'p=5 (496)' },
  { p: 7, mp: 127, isPrime: true, factors: [1, 127], sigmaMp: 128, n: 8128, pill: 'p=7 (8128)' },
  { p: 11, mp: 2047, isPrime: false, factors: [1, 23, 89, 2047], sigmaMp: 2160, n: 2096128, pill: 'p=11 fail' },
];

const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sub = (n: number) => String(n).replace(/\d/g, (d) => SUBS[Number(d)]);
const sup = (n: number) => String(n).replace(/\d/g, (d) => SUPS[Number(d)]);

export const euclidEulerPerfectProof: ProofModule = {
  id: 'euclid-euler-perfect',
  chapter: 6,
  badge: 'Thm 6.5',
  title: 'Euclid-Euler Even Perfect Scale',
  stage: 'Thm',
  hint: 'Switch prime p (or M₁₁) to test σ(n)',
  slider: {
    label: 'Exponent p',
    min: 0,
    max: PERFECT_CASES.length - 1,
    step: 1,
    defaultValue: 1,
    formatValue: (v) => {
      const c = PERFECT_CASES[clamp(Math.round(v), 0, PERFECT_CASES.length - 1)];
      return `p = ${c.p} · M${sub(c.p)} = ${c.mp} (${c.isPrime ? 'prime' : '23·89'})`;
    },
  },
  steps: [
    {
      label: '1 · Euclid Sufficiency σ(2ᵖ⁻¹ Mₚ) = 2n',
      duration: 2400,
      chips: (param) => {
        const c = PERFECT_CASES[clamp(Math.round(param), 0, PERFECT_CASES.length - 1)];
        return [
          { text: `σ(2${sup(c.p - 1)}) = 2${sup(c.p)} − 1 = ${c.mp}`, tag: 'euclid-dir', tone: 'blue' },
          c.isPrime
            ? { text: `σ(${c.mp}) = ${c.sigmaMp} = 2${sup(c.p)} ⇒ σ(n) = 2n`, tag: 'euclid-dir', tone: 'green' }
            : { text: `σ(2047) = 2160 > 2048 ⇒ not perfect`, tag: 'euclid-dir', tone: 'red' },
        ];
      },
    },
    {
      label: '2 · Strip 2-Part: n = 2ᵏ⁻¹ m (m odd)',
      duration: 2400,
      chips: (param) => {
        const c = PERFECT_CASES[clamp(Math.round(param), 0, PERFECT_CASES.length - 1)];
        return [
          { text: `2${sup(c.p)}·m = 2n = σ(n) = (2${sup(c.p)} − 1)·σ(m)`, tag: 'euler-setup', tone: 'blue' },
          { text: `gcd(2${sup(c.p)}, 2${sup(c.p)} − 1) = 1`, tag: 'euler-setup', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Force m = (2ᵏ − 1)q & σ(m) = m + q',
      duration: 2500,
      chips: (param) => {
        const c = PERFECT_CASES[clamp(Math.round(param), 0, PERFECT_CASES.length - 1)];
        return [
          { text: `m = ${c.mp}·q  ⇒  σ(m) = 2${sup(c.p)}·q = m + q`, tag: 'sigma-mq', tone: 'gold' },
          { text: `Both m and proper divisor q divide m`, tag: 'sigma-mq', tone: 'violet' },
        ];
      },
    },
    {
      label: '4 · Three-Divisor Squeeze ⇒ q = 1, m Prime',
      duration: 2600,
      isResult: true,
      chips: (param) => {
        const c = PERFECT_CASES[clamp(Math.round(param), 0, PERFECT_CASES.length - 1)];
        return c.isPrime
          ? [
              { text: `q > 1 ⇒ σ(m) ≥ 1 + q + m > m + q (✗)`, tag: 'q-equals-1', tone: 'red' },
              { text: `q = 1 ⇒ m = ${c.mp} prime`, tag: 'q-equals-1', tone: 'green' },
            ]
          : [
              { text: `Extra divisors 23, 89 add +112 to σ(2047)`, tag: 'q-equals-1', tone: 'red' },
              { text: `2¹⁰·2047 is abundant (not perfect)`, tag: 'q-equals-1', tone: 'red' },
            ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const idx = clamp(Math.round(param), 0, PERFECT_CASES.length - 1);
    const c = PERFECT_CASES[idx];
    const prog = easeOutCubic(t);
    const pow2p = Math.pow(2, c.p);

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      PERFECT_CASES.map((pc, k) => ({
        id: `perf-preset-${k}`,
        label: pc.pill,
        active: idx === k,
        tone: pc.isPrime ? 'green' : 'red',
        onClick: () => setParam?.(k),
      })),
      registerRegion,
      { y: layout.safeTop + 14, pillW: 84, gap: 6, fontSize: 11, seedBase: 61010 }
    );

    const stage = computeStageBox(layout, {
      topY: pillBot + 14,
      bottomPad: 14,
      sidePad: 18,
    });

    const topH = Math.max(94, stage.h * 0.42);
    const gap = 14;
    const botY = stage.y + topH + gap;
    const botH = Math.max(96, stage.h - topH - gap);

    // UPPER LEFT: Binary doubling staircase 1 + 2 + ... + 2^(p-1) = 2^p - 1
    const leftW = (stage.w - 12) * 0.52;
    const rightX = stage.x + leftW + 12;
    const rightW = stage.w - leftW - 12;

    roughRoundRect(ctx, stage.x, stage.y, leftW, topH, 10, {
      fill: pal.cardBg,
      stroke: hoverTag === 'euclid-dir' || hoverTag === 'euler-setup' ? pal.blue : pal.cardBorder,
      lw: hoverTag === 'euclid-dir' ? 2.4 : 1.5,
      seed: 61100,
    });
    const sumTerms =
      c.p <= 5
        ? Array.from({ length: c.p }, (_, j) => String(Math.pow(2, j))).join(' + ')
        : `1 + 2 + … + 2${sup(c.p - 1)}`;
    handLabel(ctx, `σ(2${sup(c.p - 1)}) = ${sumTerms}`, stage.x + leftW / 2, stage.y + 18, {
      size: 13,
      color: pal.blue,
    });

    // Draw proportional binary blocks (up to 6 visible bars; collapse middle with ... for p=7,11)
    const barTerms =
      c.p <= 5
        ? Array.from({ length: c.p }, (_, j) => ({ exp: j, label: `${Math.pow(2, j)}` }))
        : [
            { exp: 0, label: '1' },
            { exp: 1, label: '2' },
            { exp: 2, label: '4' },
            { exp: -1, label: '…' },
            { exp: c.p - 1, label: `2${sup(c.p - 1)}` },
          ];
    const barAreaX = stage.x + 12;
    const barAreaW = leftW - 24;
    const barGap = 5;
    const barW = (barAreaW - barGap * (barTerms.length - 1)) / barTerms.length;
    const barBaseY = stage.y + topH - 36;
    const maxBarH = Math.max(20, topH - 72);

    for (let i = 0; i < barTerms.length; i++) {
      const term = barTerms[i];
      const bx = barAreaX + i * (barW + barGap);
      if (term.exp < 0) {
        handLabel(ctx, '…', bx + barW / 2, barBaseY - maxBarH * 0.45, { size: 16, color: pal.muted });
        continue;
      }
      const frac = (i + 1) / barTerms.length;
      const bh = Math.max(12, maxBarH * frac * prog);
      roughRoundRect(ctx, bx, barBaseY - bh, barW, bh, 5, {
        fill: pal.blueSoft,
        stroke: pal.blue,
        lw: 1.5,
        seed: 61140 + i * 17,
      });
      handLabel(ctx, term.label, bx + barW / 2, barBaseY + 11, {
        size: 11,
        color: pal.ink,
      });
    }
    handLabel(ctx, `= 2${sup(c.p)} − 1 = ${c.mp}`, stage.x + leftW / 2, stage.y + topH - 8, {
      size: 12,
      color: pal.gold,
    });

    // UPPER RIGHT: Divisor inventory of M_p (prime = 2 boxes vs composite = 4 boxes!)
    roughRoundRect(ctx, rightX, stage.y, rightW, topH, 10, {
      fill: pal.cardBg,
      stroke: c.isPrime ? pal.green : pal.red,
      lw: 1.8,
      seed: 61200,
    });
    handLabel(
      ctx,
      `Divisors of M${sub(c.p)} = ${c.mp}`,
      rightX + rightW / 2,
      stage.y + 18,
      { size: 13, color: c.isPrime ? pal.green : pal.red }
    );

    const fCount = c.factors.length;
    const chipGap = 6;
    const chipW = Math.min(62, (rightW - 20 - chipGap * (fCount - 1)) / fCount);
    const totalChipW = fCount * chipW + (fCount - 1) * chipGap;
    const chipStartX = rightX + rightW / 2 - totalChipW / 2;
    const chipY = stage.y + topH * 0.44;
    for (let i = 0; i < fCount; i++) {
      const f = c.factors[i];
      const isExtra = f !== 1 && f !== c.mp;
      const fx = chipStartX + i * (chipW + chipGap);
      roughRoundRect(ctx, fx, chipY - 14, chipW, 28, 7, {
        fill: isExtra ? pal.redSoft : pal.greenSoft,
        stroke: isExtra ? pal.red : pal.green,
        lw: isExtra ? 2.2 : 1.7,
        seed: 61240 + i * 19,
      });
      handLabel(ctx, `${f}`, fx + chipW / 2, chipY, {
        size: chipW < 42 ? 11 : 13,
        color: isExtra ? pal.red : pal.ink,
      });
    }
    handLabel(
      ctx,
      c.isPrime ? `σ(${c.mp}) = 1 + ${c.mp} = 2${sup(c.p)}` : `σ(2047) = 2160 = 2048 + 112 (overflow)`,
      rightX + rightW / 2,
      stage.y + topH - 16,
      { size: 12, color: c.isPrime ? pal.green : pal.red }
    );

    // LOWER PANEL: Step-driven Euclid Balance (Step 0) -> Euler Converse Squeeze (Steps 1-3)
    roughRoundRect(ctx, stage.x, botY, stage.w, botH, 12, {
      fill: pal.cardBg,
      stroke:
        stepIdx === 0
          ? c.isPrime
            ? pal.green
            : pal.red
          : stepIdx === 3
          ? pal.violet
          : pal.gold,
      lw: 1.8,
      seed: 61400,
    });

    if (stepIdx === 0) {
      // Euclid product balance scale
      const barMaxW = stage.w - 64;
      const y1 = botY + botH * 0.34;
      const y2 = botY + botH * 0.68;
      const ratio = c.sigmaMp / pow2p;
      const targetW = barMaxW * 0.82 * prog;
      const sigmaW = Math.min(barMaxW, targetW * ratio);

      handLabel(ctx, `Euclid Sufficiency Check: σ(n) vs 2n`, stage.cx, botY + 18, {
        size: 14,
        color: pal.blue,
      });
      roughRoundRect(ctx, stage.x + 28, y1 - 12, targetW, 24, 6, {
        fill: pal.blueSoft,
        stroke: pal.blue,
        lw: 1.7,
        seed: 61420,
      });
      handLabel(ctx, `2n = 2${sup(c.p)} · ${c.mp}`, stage.x + 36 + targetW / 2, y1, {
        size: 12,
        color: pal.ink,
      });

      roughRoundRect(ctx, stage.x + 28, y2 - 12, sigmaW, 24, 6, {
        fill: c.isPrime ? pal.greenSoft : pal.redSoft,
        stroke: c.isPrime ? pal.green : pal.red,
        lw: 2,
        seed: 61440,
      });
      if (!c.isPrime && sigmaW > targetW + 4) {
        hachureRect(ctx, stage.x + 28 + targetW, y2 - 11, sigmaW - targetW, 22, {
          stroke: pal.red,
          gap: 6,
          alpha: 0.45,
          seed: 61460,
        });
      }
      handLabel(
        ctx,
        c.isPrime ? `σ(n) = ${c.mp} · ${c.sigmaMp} = 2n ✓` : `σ(n) = 2047 · 2160 > 2n (+5.5% excess)`,
        stage.x + 36 + Math.min(barMaxW * 0.45, sigmaW / 2),
        y2,
        { size: 12, color: c.isPrime ? pal.green : pal.red }
      );
    } else {
      // Euler's converse squeeze ladder
      handLabel(
        ctx,
        stepIdx === 1
          ? `Euler Necessity: strip 2-part  n = 2ᵏ⁻¹ m  (k ≥ 2, m odd)`
          : stepIdx === 2
          ? `Coprime Lock: gcd(2ᵏ − 1, 2ᵏ) = 1 ⇒ m = (2ᵏ − 1)q`
          : `Three-Divisor Contradiction Forces q = 1 (and m Prime)`,
        stage.cx,
        botY + 20,
        { size: 14, color: stepIdx === 3 ? pal.violet : pal.gold }
      );

      const boxH = 34;
      const boxY = botY + botH * 0.44;
      const bW = Math.min(130, (stage.w - 64) / 3);
      const b1x = stage.cx - bW * 1.6;
      const b2x = stage.cx - bW * 0.5;
      const b3x = stage.cx + bW * 0.6;

      roughRoundRect(ctx, b1x, boxY - boxH / 2, bW, boxH, 8, {
        fill: pal.blueSoft,
        stroke: pal.blue,
        lw: 1.6,
        seed: 61510,
      });
      handLabel(ctx, `(2ᵏ−1)σ(m) = 2ᵏm`, b1x + bW / 2, boxY, { size: 11, color: pal.ink });

      if (stepIdx >= 2) {
        roughArrow(ctx, b1x + bW + 3, boxY, b2x - 3, boxY, {
          stroke: pal.gold,
          lw: 2,
          headSize: 7,
          seed: 61530,
        });
        roughRoundRect(ctx, b2x, boxY - boxH / 2, bW, boxH, 8, {
          fill: pal.goldSoft,
          stroke: pal.gold,
          lw: 2,
          seed: 61550,
        });
        handLabel(ctx, `σ(m) = m + q`, b2x + bW / 2, boxY, { size: 12, color: pal.gold });
      }

      if (stepIdx >= 3) {
        roughArrow(ctx, b2x + bW + 3, boxY, b3x - 3, boxY, {
          stroke: pal.violet,
          lw: 2,
          headSize: 7,
          seed: 61570,
        });
        roughRoundRect(ctx, b3x, boxY - boxH / 2, bW, boxH, 8, {
          fill: pal.greenSoft,
          stroke: pal.green,
          lw: 2.2,
          seed: 61590,
        });
        handLabel(ctx, `q = 1 ⇒ m prime`, b3x + bW / 2, boxY, { size: 12, color: pal.green });
      }

      handLabel(
        ctx,
        stepIdx === 1
          ? `Multiplicativity: σ(2ᵏ⁻¹ m) = (2ᵏ − 1) σ(m) = 2ᵏ m`
          : stepIdx === 2
          ? `Dividing by (2ᵏ − 1): m = (2ᵏ − 1)q gives σ(m) = 2ᵏ q = (2ᵏ−1)q + q = m + q`
          : `If q > 1, distinct divisors {1, q, m} force σ(m) ≥ 1 + q + m > m + q (contradiction)`,
        stage.cx,
        botY + botH - 18,
        { size: 12, color: stepIdx === 3 ? pal.red : pal.muted }
      );
    }

    const summary: SummaryLine[] = [
      { text: `p = ${c.p},  M${sub(c.p)} = 2${sup(c.p)} − 1 = ${c.mp}`, color: pal.blue, size: 16, tag: 'euclid-dir' },
      {
        text: c.isPrime ? `n = 2${sup(c.p - 1)}·${c.mp} = ${c.n} ✓` : `M₁₁ = 23 · 89 (composite ✗)`,
        color: c.isPrime ? pal.green : pal.red,
        size: 16,
        tag: 'euclid-dir',
      },
      { text: `Strip 2-part: n = 2ᵏ⁻¹ m`, color: pal.blue, size: 15, divider: true, tag: 'euler-setup' },
      { text: `(2ᵏ − 1) σ(m) = 2ᵏ m`, color: pal.ink, size: 15, tag: 'euler-setup' },
      { text: `m = (2ᵏ − 1)q ⇒ σ(m) = m + q`, color: pal.gold, size: 15, divider: true, tag: 'sigma-mq' },
      {
        text: c.isPrime ? `Squeeze: q = 1, m = ${c.mp} prime` : `σ(2047) = 2160 ≠ 2048`,
        color: c.isPrime ? pal.violet : pal.red,
        size: 15,
        tag: 'q-equals-1',
        highlight: stepIdx === 3 ? (c.isPrime ? pal.green : pal.red) : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'EUCLID-EULER PERFECT SCALE',
      summary,
      hoverTag,
      61900
    );
  },
};
