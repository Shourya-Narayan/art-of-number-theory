import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeEisensteinQR } from '../../engine/math/models/ch09';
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
// Ch. 9: Thm 9.15: Eisenstein Lattice for Quadratic Reciprocity
// =========================================================================
const QR_PAIRS: Array<[number, number]> = [
  [7, 11],
  [5, 7],
  [5, 11],
  [7, 13],
  [11, 13],
];

export const eisensteinQrProof: ProofModule = {
  id: 'eisenstein-qr',
  chapter: 9,
  badge: 'Thm 9.15',
  title: 'Eisenstein Lattice for QR',
  stage: 'Thm',
  hint: 'Switch odd prime pair (p, q) (pills or slider) to test reciprocity sign (−1)^((p−1)/2 · (q−1)/2)',
  slider: {
    label: 'Odd Primes',
    min: 0,
    max: QR_PAIRS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => {
      const [p, q] = QR_PAIRS[clamp(Math.round(v), 0, QR_PAIRS.length - 1)];
      return `(p, q) = (${p}, ${q})`;
    },
  },
  steps: [
    {
      label: '1 · Half-Box (0,p/2)×(0,q/2)',
      duration: 2400,
      chips: (idx) => {
        const [p, q] = QR_PAIRS[clamp(Math.round(idx), 0, QR_PAIRS.length - 1)];
        const qr = computeEisensteinQR(p, q);
        return [
          { text: `R = {1..${qr.halfP}} × {1..${qr.halfQ}}`, tag: 'box', tone: 'blue' },
          { text: `|R| = ${qr.halfP}·${qr.halfQ} = ${qr.totalPts}`, tag: 'box', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Diagonal y = (q/p)x',
      duration: 2500,
      chips: (idx) => {
        const [p, q] = QR_PAIRS[clamp(Math.round(idx), 0, QR_PAIRS.length - 1)];
        return [
          { text: `y = (${q}/${p})x`, tag: 'diag', tone: 'red' },
          { text: `p ≠ q primes ⇒ 0 pts on diag`, tag: 'diag', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Split μ(q,p) + μ(p,q)',
      duration: 2600,
      chips: (idx) => {
        const [p, q] = QR_PAIRS[clamp(Math.round(idx), 0, QR_PAIRS.length - 1)];
        const qr = computeEisensteinQR(p, q);
        return [
          { text: `μ(${q},${p}) = ${qr.muQP} (below)`, tag: 'below', tone: 'blue' },
          { text: `μ(${p},${q}) = ${qr.muPQ} (above)`, tag: 'above', tone: 'violet' },
        ];
      },
    },
    {
      label: '4 · Quadratic Reciprocity',
      duration: 2900,
      isResult: true,
      chips: (idx) => {
        const [p, q] = QR_PAIRS[clamp(Math.round(idx), 0, QR_PAIRS.length - 1)];
        const qr = computeEisensteinQR(p, q);
        return [
          { text: `(${q}/${p})(${p}/${q}) = (−1)^${qr.totalPts} = ${qr.sign === 1 ? '+1' : '−1'}`, tag: 'qr', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const pIdx = clamp(Math.round(param), 0, QR_PAIRS.length - 1);
    const [pVal, qVal] = QR_PAIRS[pIdx];
    const qr = computeEisensteinQR(pVal, qVal);
    const prog = easeOutCubic(t);

    // Quick pair pills
    const pillW = 72;
    const gap = 8;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - ((QR_PAIRS.length * (pillW + gap)) - gap) / 2;
    QR_PAIRS.forEach(([pv, qv], idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = idx === pIdx;
      const flips = pv % 4 === 3 && qv % 4 === 3;
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? (flips ? pal.redSoft : pal.greenSoft) : pal.cardBg,
        stroke: active ? (flips ? pal.red : pal.green) : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 12010 + idx * 17,
      });
      handLabel(ctx, `(${pv}, ${qv})`, bx + pillW / 2, pillY + 12, {
        size: 13,
        color: active ? (flips ? pal.red : pal.green) : pal.muted,
      });
      registerRegion({
        id: `qr-pair-${idx}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setParam?.(idx),
      });
    });

    const halfP = pVal / 2;
    const halfQ = qVal / 2;
    const topSpace = pillY + 42;
    const availW = Math.min(layout.leftW - 104, 420);
    const availH = Math.min(layout.safeBot - topSpace - 38, 290);
    const cell = Math.min(availW / halfP, availH / halfQ);

    const rectW = halfP * cell;
    const rectH = halfQ * cell;
    const ox = layout.leftCx - rectW / 2 + 12;
    const oy = topSpace + (availH + rectH) / 2 - 4;

    const toXY = (x: number, y: number): [number, number] => [ox + x * cell, oy - y * cell];

    if (stepIdx >= 2) {
      const belowPts: Array<[number, number]> = [toXY(0, 0), toXY(halfP, 0), toXY(halfP, halfQ)];
      const abovePts: Array<[number, number]> = [toXY(0, 0), toXY(0, halfQ), toXY(halfP, halfQ)];
      const bSpot = hoverTag === 'below' || hoverTag === 'qr';
      const aSpot = hoverTag === 'above' || hoverTag === 'qr';

      roughPolygon(ctx, belowPts, {
        fill: pal.blueSoft,
        alpha: (hoverTag === 'above' ? 0.25 : bSpot ? 0.95 : 0.72) * (stepIdx === 2 ? prog : 1),
        seed: 12100,
      });
      hachurePolygon(ctx, belowPts, {
        stroke: pal.blue,
        gap: 10,
        alpha: (bSpot ? 0.44 : 0.22) * (stepIdx === 2 ? prog : 1),
        seed: 12110,
      });

      roughPolygon(ctx, abovePts, {
        fill: pal.violetSoft,
        alpha: (hoverTag === 'below' ? 0.25 : aSpot ? 0.95 : 0.72) * (stepIdx === 2 ? prog : 1),
        seed: 12120,
      });
      hachurePolygon(ctx, abovePts, {
        stroke: pal.violet,
        gap: 10,
        alpha: (aSpot ? 0.44 : 0.22) * (stepIdx === 2 ? prog : 1),
        seed: 12130,
      });
    }

    roughRoundRect(ctx, ox, oy - rectH, rectW, rectH, 3, {
      stroke: hoverTag === 'box' ? pal.blue : pal.ink,
      lw: hoverTag === 'box' ? 3 : 2.1,
      seed: 12200,
    });

    for (let x = 1; x <= qr.halfP; x++) {
      const [gx] = toXY(x, 0);
      roughLine(ctx, gx, oy, gx, oy - rectH, { stroke: pal.ghost, lw: 1, dash: [3, 4], seed: 12300 + x });
      handLabel(ctx, `${x}`, gx, oy + 16, { size: 15, color: pal.muted });
    }
    for (let y = 1; y <= qr.halfQ; y++) {
      const [, gy] = toXY(0, y);
      roughLine(ctx, ox, gy, ox + rectW, gy, { stroke: pal.ghost, lw: 1, dash: [3, 4], seed: 12400 + y });
      handLabel(ctx, `${y}`, ox - 14, gy, { size: 15, color: pal.muted, align: 'right' });
    }

    handLabel(ctx, `p/2 = ${pVal}/2`, ox + rectW, oy + 20, { size: 17, color: pal.blue });
    handLabel(ctx, `q/2 = ${qVal}/2`, ox - 18, oy - rectH, { size: 17, color: pal.violet, align: 'right' });

    if (stepIdx >= 1) {
      const [x0, y0] = toXY(0, 0);
      const scaleP = stepIdx === 1 ? prog : 1;
      const [x1, y1] = toXY(halfP * scaleP, halfQ * scaleP);
      roughLine(ctx, x0, y0, x1, y1, { stroke: pal.red, lw: hoverTag === 'diag' ? 3.5 : 2.5, seed: 12500 });
      if (scaleP > 0.65) {
        handLabel(ctx, `y = (${qVal}/${pVal})x`, ox + rectW * 0.56, oy - rectH * 0.52 - 16, {
          size: 18,
          color: pal.red,
          halo: pal.halo,
        });
      }
    }

    for (let x = 1; x <= qr.halfP; x++) {
      for (let y = 1; y <= qr.halfQ; y++) {
        const [px, py] = toXY(x, y);
        const isBelow = y * pVal < x * qVal;
        const fill = stepIdx >= 2 ? (isBelow ? pal.blue : pal.violet) : pal.ink;
        const dim = (hoverTag === 'below' && !isBelow) || (hoverTag === 'above' && isBelow);
        ctx.save();
        ctx.globalAlpha = dim ? 0.2 : 1;
        dotPoint(ctx, px, py, 5.4, fill, pal.bg, 1.6);
        ctx.restore();
      }
    }

    if (stepIdx >= 2) {
      handLabel(ctx, `μ(${qVal},${pVal}) = ${qr.muQP}`, ox + rectW * 0.72, oy - rectH * 0.24, {
        size: 19,
        color: pal.blue,
        halo: pal.halo,
      });
      handLabel(ctx, `μ(${pVal},${qVal}) = ${qr.muPQ}`, ox + rectW * 0.28, oy - rectH * 0.76, {
        size: 19,
        color: pal.violet,
        halo: pal.halo,
      });
    }

    const summary: SummaryLine[] = [
      { text: `Primes p = ${pVal}, q = ${qVal}`, color: pal.blue, tag: 'box' },
      { text: `|R| = ((p−1)/2)((q−1)/2) = ${qr.totalPts}`, color: pal.ink, size: 19, tag: 'box' },
      { text: `Below: μ(${qVal},${pVal}) = ${qr.muQP}`, color: pal.blue, divider: true, tag: 'below' },
      { text: `Above: μ(${pVal},${qVal}) = ${qr.muPQ}`, color: pal.violet, tag: 'above' },
      { text: `Eisenstein: (q/p) = (−1)^μ(q,p)`, color: pal.gold, size: 19, divider: true, tag: 'qr' },
      {
        text: `(${qVal}/${pVal})(${pVal}/${qVal}) = (−1)^${qr.totalPts} = ${qr.sign === 1 ? '+1' : '−1'}`,
        color: pal.green,
        tag: 'qr',
        highlight: stepIdx === 3 ? pal.green : undefined,
      },
    ];

    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'EISENSTEIN QR PROOF', summary, hoverTag, 12900);
  },
};
