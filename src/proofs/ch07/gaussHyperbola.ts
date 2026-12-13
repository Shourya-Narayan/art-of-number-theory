import { clamp, easeOutCubic } from '../../engine/math/core';
import { gcd } from '../../engine/math/numberTheory';
import { computeGaussLattice } from '../../engine/math/models/ch07';
import {
  dotPoint,
  drawSummaryCard,
  hachurePolygon,
  handLabel,
  roughLine,
  roughPolygon,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 7: Thm 7.7: Gauss Lattice-Point Identity
// =========================================================================
const GAUSS_PAIRS: Array<[number, number]> = [
  [7, 5],
  [9, 5],
  [6, 9],
  [8, 12],
  [11, 7],
];

export const gaussHyperbolaProof: ProofModule = {
  id: 'gauss-hyperbola',
  chapter: 7,
  badge: 'Thm 7.7',
  title: 'Gauss Lattice-Point Identity',
  stage: 'Thm',
  hint: 'Switch coprime vs non-coprime pairs (p, q) to watch diagonal lattice hits change the sum',
  slider: {
    label: 'Pair (p, q)',
    min: 0,
    max: GAUSS_PAIRS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => {
      const [p, q] = GAUSS_PAIRS[clamp(Math.round(v), 0, GAUSS_PAIRS.length - 1)];
      const d = gcd(p, q);
      return `(p, q) = (${p}, ${q}) · d=${d}`;
    },
  },
  steps: [
    {
      label: '1 · Open Box (0,p)×(0,q)',
      duration: 2300,
      chips: (idx) => {
        const [p, q] = GAUSS_PAIRS[clamp(Math.round(idx), 0, GAUSS_PAIRS.length - 1)];
        const d = gcd(p, q);
        return [
          { text: `(p−1)(q−1) = ${(p - 1) * (q - 1)} pts`, tag: 'box', tone: 'blue' },
          { text: `d = gcd(${p}, ${q}) = ${d}`, tone: d === 1 ? 'ink' : 'gold' },
        ];
      },
    },
    {
      label: '2 · Diagonal y = (q/p)x',
      duration: 2500,
      chips: (idx) => {
        const [p, q] = GAUSS_PAIRS[clamp(Math.round(idx), 0, GAUSS_PAIRS.length - 1)];
        const d = gcd(p, q);
        return [
          { text: d === 1 ? `y = (${q}/${p})x avoids lattice!` : `y = (${q}/${p})x hits ${d - 1} lattice pts!`, tag: 'diag', tone: d === 1 ? 'red' : 'gold' },
          { text: `d − 1 = ${d - 1} pts on diagonal`, tag: 'diag', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · General Gauss Sum Formula',
      duration: 2800,
      isResult: true,
      chips: (idx) => {
        const [p, q] = GAUSS_PAIRS[clamp(Math.round(idx), 0, GAUSS_PAIRS.length - 1)];
        const g = computeGaussLattice(p, q);
        const sumFloor = g.below + g.onDiagonal;
        return [
          { text: `Strictly below = ${g.below}, on diag = ${g.onDiagonal}`, tag: 'below', tone: 'blue' },
          { text: `∑⌊kq/p⌋ = ${sumFloor} = ((p−1)(q−1)+d−1)/2`, tag: 'box', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const pairIdx = clamp(Math.round(param), 0, GAUSS_PAIRS.length - 1);
    const [pVal, qVal] = GAUSS_PAIRS[pairIdx];
    const dVal = gcd(pVal, qVal);
    const gauss = computeGaussLattice(pVal, qVal);
    const prog = easeOutCubic(t);

    // Quick pair switcher pills
    const pillW = 72;
    const gap = 8;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - ((GAUSS_PAIRS.length * (pillW + gap)) - gap) / 2;
    GAUSS_PAIRS.forEach(([pv, qv], idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = idx === pairIdx;
      const g = gcd(pv, qv);
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? (g === 1 ? pal.blueSoft : pal.goldSoft) : pal.cardBg,
        stroke: active ? (g === 1 ? pal.blue : pal.gold) : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 10010 + idx * 17,
      });
      handLabel(ctx, `(${pv}, ${qv})`, bx + pillW / 2, pillY + 12, {
        size: 13,
        color: active ? (g === 1 ? pal.blue : pal.gold) : pal.muted,
      });
      registerRegion({
        id: `gauss-pair-${idx}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setParam?.(idx),
      });
    });

    const topSpace = pillY + 46;
    const availW = Math.min(layout.leftW - 96, 430);
    const availH = Math.min(layout.safeBot - topSpace - 38, 290);
    const cell = Math.min(availW / pVal, availH / qVal);
    const rectW = pVal * cell;
    const rectH = qVal * cell;
    const ox = layout.leftCx - rectW / 2 + 8;
    const oy = topSpace + (availH - rectH) / 2 + rectH;

    const toXY = (x: number, y: number): [number, number] => [ox + x * cell, oy - y * cell];

    if (stepIdx >= 2) {
      const belowPts: Array<[number, number]> = [toXY(0, 0), toXY(pVal, 0), toXY(pVal, qVal)];
      const abovePts: Array<[number, number]> = [toXY(0, 0), toXY(0, qVal), toXY(pVal, qVal)];
      const bSpot = hoverTag === 'below';
      const aSpot = hoverTag === 'above';

      roughPolygon(ctx, belowPts, {
        fill: pal.blueSoft,
        alpha: (hoverTag === 'above' ? 0.25 : bSpot ? 1 : 0.72) * prog,
        seed: 10100,
      });
      hachurePolygon(ctx, belowPts, {
        stroke: pal.blue,
        gap: 11,
        alpha: (bSpot ? 0.45 : 0.22) * prog,
        seed: 10110,
      });

      roughPolygon(ctx, abovePts, {
        fill: pal.violetSoft,
        alpha: (hoverTag === 'below' ? 0.25 : aSpot ? 1 : 0.72) * prog,
        seed: 10120,
      });
      hachurePolygon(ctx, abovePts, {
        stroke: pal.violet,
        gap: 11,
        alpha: (aSpot ? 0.45 : 0.22) * prog,
        seed: 10130,
      });
    }

    roughRoundRect(ctx, ox, oy - rectH, rectW, rectH, 3, {
      stroke: hoverTag === 'box' ? pal.blue : pal.ink,
      lw: hoverTag === 'box' ? 3 : 2.1,
      seed: 10200,
    });

    for (let x = 1; x < pVal; x++) {
      const [gx] = toXY(x, 0);
      roughLine(ctx, gx, oy, gx, oy - rectH, {
        stroke: pal.ghost,
        lw: 1,
        dash: [3, 4],
        seed: 10300 + x,
      });
      handLabel(ctx, `${x}`, gx, oy + 16, { size: 14, color: pal.muted });
    }
    for (let y = 1; y < qVal; y++) {
      const [, gy] = toXY(0, y);
      roughLine(ctx, ox, gy, ox + rectW, gy, {
        stroke: pal.ghost,
        lw: 1,
        dash: [3, 4],
        seed: 10400 + y,
      });
      handLabel(ctx, `${y}`, ox - 14, gy, { size: 14, color: pal.muted, align: 'right' });
    }
    handLabel(ctx, `p = ${pVal}`, ox + rectW, oy + 18, { size: 18, color: pal.blue });
    handLabel(ctx, `q = ${qVal}`, ox - 18, oy - rectH, { size: 18, color: pal.violet, align: 'right' });

    if (stepIdx >= 1) {
      const [x0, y0] = toXY(0, 0);
      const [x1, y1] = toXY(pVal * (stepIdx === 1 ? prog : 1), qVal * (stepIdx === 1 ? prog : 1));
      roughLine(ctx, x0, y0, x1, y1, {
        stroke: pal.red,
        lw: hoverTag === 'diag' ? 3.6 : 2.5,
        seed: 10500,
      });
      if (prog > 0.6) {
        handLabel(ctx, `y = (${qVal}/${pVal})x`, ox + rectW * 0.56, oy - rectH * 0.54 - 16, {
          size: 18,
          color: pal.red,
          halo: pal.halo,
        });
      }
    }

    for (let x = 1; x < pVal; x++) {
      for (let y = 1; y < qVal; y++) {
        const [px, py] = toXY(x, y);
        const onDiag = y * pVal === x * qVal;
        const isBelow = y * pVal < x * qVal;
        const fill = onDiag
          ? pal.gold
          : stepIdx >= 2
            ? isBelow
              ? pal.blue
              : pal.violet
            : pal.ink;
        const dim =
          (hoverTag === 'below' && !isBelow && !onDiag) ||
          (hoverTag === 'above' && (isBelow || onDiag)) ||
          (hoverTag === 'diag' && !onDiag);
        ctx.save();
        ctx.globalAlpha = dim ? 0.22 : 1;
        dotPoint(ctx, px, py, onDiag ? 7.2 : 5.2, fill, pal.bg, onDiag ? 2 : 1.5);
        ctx.restore();
      }
    }

    const sumFloor = gauss.below + gauss.onDiagonal;
    const summary: SummaryLine[] = [
      { text: `Box: (0,${pVal}) × (0,${qVal})`, color: pal.blue, tag: 'box' },
      { text: `Total pts = ${(pVal - 1) * (qVal - 1)}`, color: pal.ink, tag: 'box' },
      { text: `d = gcd(${pVal},${qVal}) = ${dVal} ⇒ ${gauss.onDiagonal} on diag`, color: pal.gold, size: 18, tag: 'diag' },
      { text: `Strictly below = above = ${gauss.below}`, color: pal.violet, size: 18, divider: true, tag: 'below' },
      {
        text: `∑⌊k·${qVal}/${pVal}⌋ = ${gauss.below}+${gauss.onDiagonal} = ${sumFloor}`,
        color: pal.green,
        size: 18,
        divider: true,
        tag: 'box',
        highlight: stepIdx === 2 ? pal.green : undefined,
      },
      {
        text: `= ((p−1)(q−1) + d − 1)/2`,
        color: pal.green,
        size: 17,
        tag: 'box',
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'GAUSS LATTICE COUNT',
      summary,
      hoverTag,
      10900
    );
  },
};
