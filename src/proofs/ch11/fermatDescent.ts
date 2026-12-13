import {
  clamp,
  computeFermatDescentStep,
  easeOutCubic,
} from '../../engine/mathUtils';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 11: Thm 11.9 (Fig 11.3): Fermat Descent for x^4 + y^4 = z^2
// =========================================================================
const SEED_PILLS = ['(4, 3)', '(9, 4)', '(2, 1)', '(25, 4)'];

export const fermatDescentProof: ProofModule = {
  id: 'fermat-descent',
  chapter: 11,
  badge: 'Thm 11.9',
  title: 'Fermat Descent for x⁴ + y⁴ = z²',
  stage: 'Thm',
  hint: 'Switch hypothetical Pythagorean generators (p, q) to inspect nested triples & strict descent z₁ < z₀',
  slider: {
    label: 'Seed generator',
    min: 0,
    max: 3,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => computeFermatDescentStep(Math.round(v)).label,
  },
  steps: [
    {
      label: '1 · Minimal Solution Forces Primitivity',
      duration: 2400,
      chips: (param) => {
        const m = computeFermatDescentStep(Math.round(param));
        return [
          { text: `Minimal z₀ = ${m.z0} ⇒ gcd(x₀, y₀) = 1`, tag: 'outer', tone: 'blue' },
          { text: `(x₀²)² + (y₀²)² = z₀² primitive`, tag: 'outer', tone: 'gold' },
        ];
      },
    },
    {
      label: '2 · First Pythagorean Parametrization',
      duration: 2400,
      chips: (param) => {
        const m = computeFermatDescentStep(Math.round(param));
        return [
          { text: `x₀² = 2st,  y₀² = s²−t²,  z₀ = s²+t²`, tag: 'ppt1', tone: 'violet' },
          { text: `s = ${m.s} (odd),  t = ${m.t} (even)`, tag: 'ppt1', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Second Parametrization t²+y₀²=s²',
      duration: 2400,
      chips: (param) => {
        const m = computeFermatDescentStep(Math.round(param));
        return [
          { text: `t = 2pq=${m.t},  y₀ = p²−q²=${m.y0},  s = p²+q²=${m.s}`, tag: 'ppt2', tone: 'blue' },
          { text: `x₀² = 4pqs forces p=a², q=b², s=z₁²`, tag: 'gates', tone: 'gold' },
        ];
      },
    },
    {
      label: '4 · Strict Descent Contradiction z₁ < z₀',
      duration: 2400,
      isResult: true,
      chips: (param) => {
        const m = computeFermatDescentStep(Math.round(param));
        return [
          { text: `a⁴ + b⁴ = z₁² with z₁ = √s ≤ ${m.z1UpperBound} ≪ ${m.z0} = z₀!`, tag: 'descent', tone: 'red' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const idx = clamp(Math.round(param), 0, 3);
    const m = computeFermatDescentStep(idx);
    const prog = easeOutCubic(t);

    // Top seed pills
    const pillY = layout.safeTop + 6;
    const pillW = 78;
    const gap = 8;
    const startX = layout.leftCx - (4 * (pillW + gap) - gap) / 2;
    SEED_PILLS.forEach((lbl, k) => {
      const bx = startX + k * (pillW + gap);
      const active = idx === k;
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? pal.goldSoft : pal.cardBg,
        stroke: active ? pal.gold : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 32010 + k * 17,
      });
      handLabel(ctx, lbl, bx + pillW / 2, pillY + 12, {
        size: 12,
        color: active ? pal.gold : pal.muted,
      });
      registerRegion({
        id: `fermat-seed-${k}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setParam?.(k),
      });
    });

    const cardW = Math.min(layout.leftW - 44, 420);
    const cardX = layout.leftCx - cardW / 2;
    const topY = pillY + 42;
    const stageH = 56;
    const stageGap = 24;

    // Stage 1 card: Outer Triple (Step 0+)
    roughRoundRect(ctx, cardX, topY, cardW, stageH, 10, {
      fill: hoverTag === 'outer' ? pal.blueSoft : pal.cardBg,
      stroke: pal.blue,
      lw: 1.8,
      seed: 32100,
    });
    handLabel(ctx, `Outer PPT:  (x₀²)² + (y₀²)² = z₀²`, layout.leftCx, topY + 20, {
      size: 15,
      color: pal.blue,
    });
    handLabel(ctx, `y₀ = ${m.y0},  x₀² = 2st = ${m.x0SqHypothetical},  z₀ = ${m.z0}`, layout.leftCx, topY + 41, {
      size: 13,
      color: pal.muted,
    });

    // Stage 2 card: First PPT Parametrization (Step 1+)
    const y2 = topY + stageH + stageGap;
    if (stepIdx >= 1) {
      roughArrow(ctx, layout.leftCx, topY + stageH + 2, layout.leftCx, y2 - 4, {
        stroke: pal.violet,
        lw: 2,
        headSize: 7,
        seed: 32150,
      });
      roughRoundRect(ctx, cardX, y2, cardW, stageH, 10, {
        fill: hoverTag === 'ppt1' ? pal.violetSoft : pal.cardBg,
        stroke: pal.violet,
        lw: 1.8,
        seed: 32200,
      });
      handLabel(ctx, `Param 1:  x₀² = 2st,  y₀² = s²−t²,  z₀ = s²+t²`, layout.leftCx, y2 + 20, {
        size: 14,
        color: pal.violet,
      });
      handLabel(ctx, `s = ${m.s} (odd),   t = ${m.t} (even),   gcd(s, t) = 1`, layout.leftCx, y2 + 41, {
        size: 13,
        color: pal.ink,
      });
    }

    // Stage 3 card: Second PPT on y₀² + t² = s² (Step 2+)
    const y3 = y2 + stageH + stageGap;
    if (stepIdx >= 2) {
      roughArrow(ctx, layout.leftCx, y2 + stageH + 2, layout.leftCx, y3 - 4, {
        stroke: pal.gold,
        lw: 2,
        headSize: 7,
        seed: 32250,
      });
      roughRoundRect(ctx, cardX, y3, cardW, stageH, 10, {
        fill: hoverTag === 'ppt2' ? pal.goldSoft : pal.cardBg,
        stroke: pal.gold,
        lw: 1.8,
        seed: 32300,
      });
      handLabel(ctx, `Inner PPT t² + y₀² = s²:  p=${m.p}, q=${m.q}`, layout.leftCx, y3 + 20, {
        size: 14,
        color: pal.gold,
      });
      handLabel(ctx, `x₀² = 4 p q s  (coprime!) ⇒ MUST force p=□, q=□, s=□`, layout.leftCx, y3 + 41, {
        size: 13,
        color: pal.ink,
      });
    }

    // Stage 4: Coprime square gate badges & descent collapse bar
    const y4 = y3 + stageH + 18;
    const gateW = (cardW - 16) / 3;
    const gates: Array<{ label: string; ok: boolean; desc: string }> = [
      { label: `p = ${m.p}`, ok: m.pIsSquare, desc: m.pIsSquare ? `= ${Math.round(Math.sqrt(m.p))}² ✓` : `not □ ✗` },
      { label: `q = ${m.q}`, ok: m.qIsSquare, desc: m.qIsSquare ? `= ${Math.round(Math.sqrt(m.q))}² ✓` : `not □ ✗` },
      { label: `s = ${m.s}`, ok: m.sIsSquare, desc: m.sIsSquare ? `= ${Math.round(Math.sqrt(m.s))}² ✓` : `not □ ✗` },
    ];
    gates.forEach((g, k) => {
      const gx = cardX + k * (gateW + 8);
      roughRoundRect(ctx, gx, y4, gateW, 40, 8, {
        fill: g.ok ? pal.greenSoft : pal.redSoft,
        stroke: g.ok ? pal.green : pal.red,
        lw: 1.6,
        seed: 32400 + k * 19,
      });
      handLabel(ctx, `${g.label}: ${g.desc}`, gx + gateW / 2, y4 + 20, {
        size: 12,
        color: g.ok ? pal.green : pal.red,
      });
    });

    if (stepIdx >= 3) {
      const barY = y4 + 52;
      const z0W = cardW * 0.92;
      const z1Ratio = Math.max(0.08, Math.log1p(m.z1UpperBound) / Math.log1p(m.z0));
      const z1W = z0W * z1Ratio * prog;
      roughRoundRect(ctx, cardX, barY, z0W, 18, 6, { fill: pal.blueSoft, stroke: pal.blue, lw: 1.4, seed: 32500 });
      handLabel(ctx, `z₀ = ${m.z0}`, cardX + z0W - 44, barY + 9, { size: 11, color: pal.blue });

      roughRoundRect(ctx, cardX, barY + 24, z1W, 18, 6, { fill: pal.redSoft, stroke: pal.red, lw: 1.8, seed: 32510 });
      handLabel(ctx, `z₁ = √s ≤ ${m.z1UpperBound} ≪ z₀  CONTRADICTION!`, cardX + cardW * 0.56, barY + 33, {
        size: 12,
        color: pal.red,
        halo: pal.halo,
      });
    }

    const summary: SummaryLine[] = [
      { text: `Minimal z₀ = ${m.z0},  gcd(x₀, y₀) = 1`, color: pal.blue, size: 17, tag: 'outer' },
      { text: `First PPT: s = ${m.s},  t = ${m.t}`, color: pal.violet, size: 17, tag: 'ppt1' },
      { text: `Second PPT: p = ${m.p},  q = ${m.q}`, color: pal.gold, size: 17, tag: 'ppt2' },
      { text: `Blocked by: ${m.obstruction}`, color: pal.red, size: 15, divider: true, tag: 'gates' },
      {
        text: `a⁴ + b⁴ = z₁² with z₁ < √s ≪ z₀`,
        color: pal.red,
        size: 17,
        tag: 'descent',
      },
      {
        text: `✓ Infinite descent ⇒ ZERO solutions in ℤ₊!`,
        color: pal.green,
        size: 17,
        divider: true,
        tag: 'verdict',
        highlight: stepIdx === 3 ? pal.green : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'FERMAT DESCENT (n = 4)',
      summary,
      hoverTag,
      32900,
    );
  },
};
