import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeRepeatingBlock6 } from '../../engine/math/models/ch03';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 3: L2.15 (Fig 3.2 · CMI 2013 B3): Repeating Block xyxyxy = 10101 · xy
// =========================================================================
const XY_PRESETS: Array<{ x: number; y: number; label: string }> = [
  { x: 4, y: 2, label: 'xy = 42' },
  { x: 3, y: 7, label: 'xy = 37' },
  { x: 9, y: 1, label: 'xy = 91 (7·13)' },
  { x: 9, y: 9, label: 'xy = 99 (max)' },
];

export const repeatingBlockPowerProof: ProofModule = {
  id: 'repeating-block-power',
  chapter: 3,
  badge: 'L2.15',
  title: 'CMI 2013 B3: xyxyxy Block Power',
  stage: 'L2',
  hint: 'Slide 2-digit prefix xy ∈ [10..99] or click a preset to watch squarefree 10101 force a contradiction',
  slider: {
    label: 'Two-digit xy',
    min: 10,
    max: 99,
    step: 1,
    defaultValue: 42,
    formatValue: (v) => {
      const xy = clamp(Math.round(v), 10, 99);
      return `${xy}${xy}${xy} = 10101 · ${xy}`;
    },
  },
  steps: [
    {
      label: '1 · xyxyxy = 10101 · xy',
      duration: 2400,
      chips: (v) => {
        const xy = clamp(Math.round(v), 10, 99);
        return [
          { text: `${xy}${xy}${xy} = ${xy}·(10⁴+10²+1)`, tag: 'cmi13-fac', tone: 'blue' },
          { text: `10 ≤ xy ≤ 99`, tag: 'cmi13-fac', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · 10101 Squarefree',
      duration: 2600,
      chips: () => [
        { text: `10101 = 3 · 7 · 13 · 37`, tag: 'cmi13-sf', tone: 'violet' },
        { text: `All 4 prime exp = 1`, tag: 'cmi13-sf', tone: 'gold' },
      ],
    },
    {
      label: '3 · Force p | xy (∀ p)',
      duration: 2600,
      chips: (v) => {
        const r = computeRepeatingBlock6(Math.floor(clamp(Math.round(v), 10, 99) / 10), clamp(Math.round(v), 10, 99) % 10);
        return [
          { text: `a^b (b≥2) ⇒ v_p(xy) ≥ 1`, tag: 'cmi13-vp', tone: 'gold' },
          { text: `Missing in ${r.xy}: {${r.missingForPower.join(',')}}`, tag: 'cmi13-vp', tone: 'red' },
        ];
      },
    },
    {
      label: '4 · 10101 > 99 Contradiction',
      duration: 2800,
      isResult: true,
      chips: (v) => {
        const xy = clamp(Math.round(v), 10, 99);
        return [
          { text: `10101 | ${xy} ≤ 99 (Impossible!)`, tag: 'cmi13-con', tone: 'green' },
          { text: `${xy}${xy}${xy} ≠ a^b`, tag: 'cmi13-con', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const xy = clamp(Math.round(param), 10, 99);
    const x = Math.floor(xy / 10);
    const y = xy % 10;
    const info = computeRepeatingBlock6(x, y);
    const prog = easeOutCubic(t);

    // Preset pills at top
    const pillW = 108;
    const pillH = 24;
    const rowW = XY_PRESETS.length * pillW + (XY_PRESETS.length - 1) * 7;
    const pxStart = layout.leftCx - rowW / 2;
    const presetY = layout.safeTop + 2;
    XY_PRESETS.forEach((pr, idx) => {
      const bx = pxStart + idx * (pillW + 7);
      const val = pr.x * 10 + pr.y;
      const isCur = xy === val;
      roughRoundRect(ctx, bx, presetY, pillW, pillH, 8, {
        fill: isCur ? pal.blueSoft : pal.cardBg,
        stroke: isCur ? pal.blue : pal.cardBorder,
        lw: isCur ? 2 : 1.2,
        seed: 21510 + idx * 17,
      });
      handLabel(ctx, pr.label, bx + pillW / 2, presetY + pillH / 2, {
        size: 11.5,
        color: isCur ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `rep-preset-${val}`,
        x: bx,
        y: presetY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setParam?.(val),
      });
    });

    // Band 1: Place-value 3-block visual split xy · [10000 + 100 + 1]
    const boxY = presetY + pillH + 22;
    const blkW = 92;
    const blkGap = 14;
    const stripW = 3 * blkW + 2 * blkGap;
    const bStartX = layout.leftCx - stripW / 2;
    const weights = ['× 10⁴', '× 10²', '× 1'];

    handLabel(ctx, `Base-100 Place-Value Split of ${info.nVal}`, layout.leftCx, boxY - 8, {
      size: 13.5,
      color: pal.ink,
    });

    for (let i = 0; i < 3; i++) {
      const cx = bStartX + i * (blkW + blkGap);
      roughRoundRect(ctx, cx, boxY + 6, blkW, 42, 7, {
        fill: pal.blueSoft,
        stroke: hoverTag === 'cmi13-fac' ? pal.blue : pal.cardBorder,
        lw: hoverTag === 'cmi13-fac' ? 2.6 : 1.7,
        seed: 21560 + i * 23,
      });
      handLabel(ctx, `${xy}`, cx + blkW / 2, boxY + 21, { size: 19, color: pal.blue });
      handLabel(ctx, weights[i], cx + blkW / 2, boxY + 38, { size: 11.5, color: pal.muted });
    }

    // Band 2: Factor Split 10101 = 3 · 7 · 13 · 37
    const sfY = boxY + 66;
    roughArrow(ctx, layout.leftCx, boxY + 49, layout.leftCx, sfY - 2, {
      stroke: pal.violet,
      lw: 1.9,
      headSize: 7,
      seed: 21620,
    });

    const pCards = info.factors10101;
    const pCardW = 86;
    const pGap = 12;
    const pRowW = pCards.length * pCardW + (pCards.length - 1) * pGap;
    const pStartX = layout.leftCx - pRowW / 2;
    const sfAlpha = stepIdx >= 1 ? (stepIdx === 1 ? prog : 1) : 0.3;

    handLabel(ctx, `Squarefree 10101 = 3¹ · 7¹ · 13¹ · 37¹`, layout.leftCx, sfY + 8, {
      size: 14,
      color: pal.violet,
      alpha: sfAlpha,
    });

    pCards.forEach((pr, idx) => {
      const px = pStartX + idx * (pCardW + pGap);
      const py = sfY + 20;
      const divXy = info.xy % pr === 0;
      const expInN = info.nFactors.find((f) => f.p === pr)?.exp ?? 1;
      const needsXy = stepIdx >= 2 && !divXy;

      roughRoundRect(ctx, px, py, pCardW, 64, 7, {
        fill: needsXy ? pal.redSoft : divXy && stepIdx >= 2 ? pal.greenSoft : pal.violetSoft,
        stroke: needsXy ? pal.red : divXy && stepIdx >= 2 ? pal.green : pal.violet,
        lw: hoverTag === 'cmi13-vp' || hoverTag === 'cmi13-sf' ? 2.5 : 1.7,
        alpha: sfAlpha,
        seed: 21700 + idx * 29,
      });
      handLabel(ctx, `p = ${pr}`, px + pCardW / 2, py + 15, {
        size: 15.5,
        color: needsXy ? pal.red : pal.ink,
        alpha: sfAlpha,
      });
      handLabel(ctx, `v_p(10101) = 1`, px + pCardW / 2, py + 34, {
        size: 11.5,
        color: pal.muted,
        alpha: sfAlpha,
      });
      handLabel(
        ctx,
        stepIdx >= 2
          ? divXy
            ? `${pr} | ${xy} (v=${expInN})`
            : `${pr} ∤ ${xy} (v=1!)`
          : `exponent = 1`,
        px + pCardW / 2,
        py + 51,
        {
          size: 11.5,
          color: stepIdx >= 2 ? (divXy ? pal.green : pal.red) : pal.violet,
          alpha: sfAlpha,
        }
      );
    });

    // Band 3: Size Clash Bar (Max 2-digit xy = 99 vs Forced divisor 10101)
    const clashY = sfY + 104;
    if (stepIdx >= 2) {
      const boxW = Math.min(layout.leftW - 44, 460);
      const bx = layout.leftCx - boxW / 2;
      const cAlpha = stepIdx === 3 ? prog : 0.78;
      roughRoundRect(ctx, bx, clashY, boxW, 62, 8, {
        fill: stepIdx >= 3 ? pal.greenSoft : pal.goldSoft,
        stroke: stepIdx >= 3 ? pal.green : pal.gold,
        lw: hoverTag === 'cmi13-con' ? 2.8 : 2,
        alpha: cAlpha,
        seed: 21800,
      });
      handLabel(
        ctx,
        `To reach v_p(N) ≥ b ≥ 2 at every p ∈ {3,7,13,37}, ${xy} needs ALL 4 primes:`,
        layout.leftCx,
        clashY + 18,
        { size: 12.5, color: pal.ink, alpha: cAlpha }
      );
      handLabel(
        ctx,
        `Forced: 10101 = 3·7·13·37 | ${xy}   ⚡   CONTRADICTION since ${xy} ≤ 99 < 10101!`,
        layout.leftCx,
        clashY + 41,
        { size: 13.5, color: stepIdx >= 3 ? pal.green : pal.red, alpha: cAlpha }
      );
    }

    const nFactorStr = info.nFactors
      .map((f) => (f.exp === 1 ? `${f.p}` : `${f.p}^${f.exp}`))
      .join('·');

    const summary: SummaryLine[] = [
      { text: `${xy}${xy}${xy} = 10101 · ${xy}`, color: pal.blue, tag: 'cmi13-fac' },
      { text: `10101 = 3·7·13·37 (squarefree)`, color: pal.violet, size: 16.5, tag: 'cmi13-sf' },
      { text: `N = ${nFactorStr}`, color: pal.ink, size: 14.5, divider: true, tag: 'cmi13-vp' },
      {
        text: `Stranded at v_p = 1: {${info.strandedOddPrimes.join(', ')}}`,
        color: pal.red,
        size: 16,
        tag: 'cmi13-vp',
        highlight: stepIdx === 2 ? pal.gold : undefined,
      },
      {
        text: `a^b (b≥2) forces 10101 | xy`,
        color: pal.gold,
        size: 16.5,
        divider: true,
        tag: 'cmi13-con',
      },
      {
        text: `10 ≤ ${xy} ≤ 99 < 10101 ⇒ Impossible!`,
        color: pal.green,
        size: 16.5,
        tag: 'cmi13-con',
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
      'SQUAREFREE BLOCK 10101',
      summary,
      hoverTag,
      21900
    );
  },
};
