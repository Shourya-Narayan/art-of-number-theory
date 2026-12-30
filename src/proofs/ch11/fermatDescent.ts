import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeFermatDescentStep } from '../../engine/math/models/ch11';
import { computeStageBox, drawPillBar } from '../../engine/canvasUi';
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
const SEED_LABELS = [
  '(p, q) = (4, 3): p = 2², s = 5² square; only q = 3 blocks',
  '(p, q) = (9, 4): p = 3², q = 2² give 3⁴ + 2⁴ = 97; s = 97 blocks',
  '(p, q) = (2, 1): smallest PPT seed (y₀ = 3, s = 5, z₀ = 41)',
  '(p, q) = (25, 4): 5⁴ + 2⁴ = 641; prime s = 641 blocks',
] as const;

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
    formatValue: (v) => SEED_LABELS[clamp(Math.round(v), 0, SEED_LABELS.length - 1)],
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
        const z1Expr = m.sIsSquare
          ? `z₁ = √s = ${Math.round(Math.sqrt(m.s))}`
          : `z₁ = √s ≈ ${m.z1UpperBound}`;
        return [
          { text: `a⁴ + b⁴ = z₁² with ${z1Expr} ≪ ${m.z0} = z₀`, tag: 'descent', tone: 'red' },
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
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      SEED_PILLS.map((lbl, k) => ({
        id: `fermat-seed-${k}`,
        label: lbl,
        active: idx === k,
        tone: 'gold',
        onClick: () => setParam?.(k),
      })),
      registerRegion,
      { pillW: 78, gap: 8, seedBase: 32010 },
    );

    const stage = computeStageBox(layout, {
      topY: pillBot + 18,
      bottomPad: 16,
      sidePad: 22,
      maxW: 440,
    });
    const cardW = stage.w;
    const cardX = stage.x;
    const cx = stage.cx;
    const topY = stage.y;
    const compact = stage.h < 340;
    const stageH = compact ? 42 : 56;
    const stageGap = compact ? 14 : 24;

    // Stage 1 card: Outer Triple (Step 0+)
    roughRoundRect(ctx, cardX, topY, cardW, stageH, 10, {
      fill: hoverTag === 'outer' ? pal.blueSoft : pal.cardBg,
      stroke: pal.blue,
      lw: 1.8,
      seed: 32100,
    });
    handLabel(ctx, `Outer PPT:  (x₀²)² + (y₀²)² = z₀²`, cx, topY + stageH * 0.35, {
      size: compact ? 13 : 15,
      color: pal.blue,
    });
    handLabel(ctx, `y₀ = ${m.y0},  x₀² = 2st = ${m.x0SqHypothetical},  z₀ = ${m.z0}`, cx, topY + stageH * 0.73, {
      size: compact ? 11 : 13,
      color: pal.muted,
    });

    // Stage 2 card: First PPT Parametrization (Step 1+)
    const y2 = topY + stageH + stageGap;
    if (stepIdx >= 1) {
      roughArrow(ctx, cx, topY + stageH + 2, cx, y2 - 4, {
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
      handLabel(ctx, `Param 1:  x₀² = 2st,  y₀² = s²−t²,  z₀ = s²+t²`, cx, y2 + stageH * 0.35, {
        size: compact ? 12 : 14,
        color: pal.violet,
      });
      handLabel(ctx, `s = ${m.s} (odd),   t = ${m.t} (even),   gcd(s, t) = 1`, cx, y2 + stageH * 0.73, {
        size: compact ? 11 : 13,
        color: pal.ink,
      });
    }

    // Stage 3 card: Second PPT on y₀² + t² = s² (Step 2+)
    const y3 = y2 + stageH + stageGap;
    if (stepIdx >= 2) {
      roughArrow(ctx, cx, y2 + stageH + 2, cx, y3 - 4, {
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
      handLabel(ctx, `Inner PPT t² + y₀² = s²:  p=${m.p}, q=${m.q}`, cx, y3 + stageH * 0.35, {
        size: compact ? 12 : 14,
        color: pal.gold,
      });
      handLabel(ctx, `x₀² = 4pqs (coprime) ⇒ p, q, s must all be squares`, cx, y3 + stageH * 0.73, {
        size: compact ? 11 : 13,
        color: pal.ink,
      });
    }

    // Stage 4: Coprime square gate badges & descent collapse bar
    const y4 = y3 + stageH + (compact ? 10 : 18);
    const gateH = compact ? 34 : 42;
    if (stepIdx >= 2) {
      const gateW = (cardW - 16) / 3;
      const gates: Array<{ ok: boolean; top: string; sub: string }> = [
        {
          ok: m.pIsSquare,
          top: m.pIsSquare ? `p = ${m.p} = ${Math.round(Math.sqrt(m.p))}² ✓` : `p = ${m.p} ✗`,
          sub: m.pIsSquare ? 'perfect square' : 'not a square',
        },
        {
          ok: m.qIsSquare,
          top: m.qIsSquare ? `q = ${m.q} = ${Math.round(Math.sqrt(m.q))}² ✓` : `q = ${m.q} ✗`,
          sub: m.qIsSquare ? 'perfect square' : 'not a square',
        },
        {
          ok: m.sIsSquare,
          top: m.sIsSquare ? `s = ${m.s} = ${Math.round(Math.sqrt(m.s))}² ✓` : `s = ${m.s} ✗`,
          sub: m.sIsSquare ? 'perfect square' : 'not a square',
        },
      ];
      gates.forEach((g, k) => {
        const gx = cardX + k * (gateW + 8);
        roughRoundRect(ctx, gx, y4, gateW, gateH, 8, {
          fill: g.ok ? pal.greenSoft : pal.redSoft,
          stroke: g.ok ? pal.green : pal.red,
          lw: 1.6,
          seed: 32400 + k * 19,
        });
        handLabel(ctx, g.top, gx + gateW / 2, y4 + gateH * 0.34, {
          size: compact ? 10 : 11.5,
          color: g.ok ? pal.green : pal.red,
        });
        handLabel(ctx, g.sub, gx + gateW / 2, y4 + gateH * 0.74, {
          size: compact ? 8.5 : 9.5,
          color: pal.muted,
        });
      });
    }

    if (stepIdx >= 3) {
      const barY = y4 + gateH + (compact ? 8 : 12);
      const z0W = cardW;
      const z1Ratio = Math.max(0.28, Math.log1p(m.z1UpperBound) / Math.log1p(m.z0));
      const z1W = Math.max(120, z0W * z1Ratio) * prog;
      const z1Label = m.sIsSquare
        ? `z₁ = √s = ${Math.round(Math.sqrt(m.s))}`
        : `z₁ = √s ≈ ${m.z1UpperBound}`;
      roughRoundRect(ctx, cardX, barY, z0W, 20, 6, { fill: pal.blueSoft, stroke: pal.blue, lw: 1.4, seed: 32500 });
      handLabel(ctx, `z₀ = ${m.z0}`, cardX + z0W - 10, barY + 10, {
        size: 11,
        color: pal.blue,
        align: 'right',
      });

      roughRoundRect(ctx, cardX, barY + 26, z1W, 20, 6, { fill: pal.redSoft, stroke: pal.red, lw: 1.8, seed: 32510 });
      if (prog > 0.45) {
        handLabel(ctx, z1Label, cardX + z1W / 2, barY + 36, {
          size: 11,
          color: pal.red,
          alpha: clamp((prog - 0.45) / 0.55, 0, 1),
        });
      }
      handLabel(ctx, `≪ z₀ (contradiction)`, cardX + z1W + 12, barY + 36, {
        size: 12,
        color: pal.red,
        align: 'left',
        halo: pal.halo,
      });
    }

    const summary: SummaryLine[] = [
      { text: `Minimal z₀ = ${m.z0},  gcd(x₀, y₀) = 1`, color: pal.blue, size: 17, tag: 'outer' },
      { text: `First PPT: s = ${m.s},  t = ${m.t}`, color: pal.violet, size: 17, tag: 'ppt1' },
      { text: `Second PPT: p = ${m.p},  q = ${m.q}`, color: pal.gold, size: 17, tag: 'ppt2' },
      { text: `Blocked by: ${m.obstruction}`, color: pal.red, size: 15, divider: true, tag: 'gates' },
      {
        text: `a⁴ + b⁴ = z₁² with z₁ = √s ≪ z₀`,
        color: pal.red,
        size: 17,
        tag: 'descent',
      },
      {
        text: `✓ Infinite descent ⇒ no solutions in ℤ₊`,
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
