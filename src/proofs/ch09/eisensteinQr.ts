import {
  computeStageBox,
  createPlotFrame,
  drawPillBar,
  drawPlotGridAndAxes,
} from '../../engine/canvasUi';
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

const SUP_DIGITS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const toSup = (n: number): string => String(n).replace(/\d/g, (d) => SUP_DIGITS[Number(d)]);

export const eisensteinQrProof: ProofModule = {
  id: 'eisenstein-qr',
  chapter: 9,
  badge: 'Thm 9.15',
  title: 'Eisenstein Lattice for QR',
  stage: 'Thm',
  hint: 'Switch odd prime pair (p, q) to inspect Eisenstein lattice counts μ(q,p) + μ(p,q) = ((p−1)/2)·((q−1)/2)',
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
          { text: `(${q}/${p})(${p}/${q}) = (−1)${toSup(qr.totalPts)} = ${qr.sign === 1 ? '+1' : '−1'}`, tag: 'qr', tone: 'green' },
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
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      QR_PAIRS.map(([pv, qv], idx) => {
        const flips = pv % 4 === 3 && qv % 4 === 3;
        return {
          id: `qr-pair-${idx}`,
          label: `(${pv}, ${qv})`,
          active: idx === pIdx,
          tone: flips ? 'red' : 'green',
          onClick: () => setParam?.(idx),
        };
      }),
      registerRegion,
      { pillW: 72, gap: 8, fontSize: 13, seedBase: 12010 }
    );

    const halfP = pVal / 2;
    const halfQ = qVal / 2;
    const compact = layout.leftW < 340;
    const stage = computeStageBox(layout, {
      topY: pillBot + 24,
      bottomPad: 38,
      sidePad: compact ? 42 : 68,
      maxW: 400,
      maxH: 288,
      centerShiftX: compact ? 6 : -10,
    });
    const cell = Math.min(stage.w / halfP, stage.h / halfQ);
    const rectW = halfP * cell;
    const rectH = halfQ * cell;
    const frame = createPlotFrame(
      {
        x: stage.cx - rectW / 2,
        y: stage.cy - rectH / 2,
        w: rectW,
        h: rectH,
      },
      { xMin: 0, xMax: halfP, yMin: 0, yMax: halfQ }
    );
    const ox = frame.box.x;
    const oy = frame.box.y + frame.box.h;

    if (stepIdx >= 2) {
      const belowPts: Array<[number, number]> = [frame.toXY(0, 0), frame.toXY(halfP, 0), frame.toXY(halfP, halfQ)];
      const abovePts: Array<[number, number]> = [frame.toXY(0, 0), frame.toXY(0, halfQ), frame.toXY(halfP, halfQ)];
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

    drawPlotGridAndAxes(ctx, pal, frame, {
      xTicks: Array.from({ length: qr.halfP }, (_, i) => i + 1),
      yTicks: Array.from({ length: qr.halfQ }, (_, i) => i + 1),
      showAxes: false,
      tickFontSize: rectW < 180 ? 11 : 15,
      seedBase: 12300,
    });

    if (compact) {
      handLabel(ctx, `p/2 = ${pVal}/2`, ox + rectW, oy + 32, {
        size: 13,
        color: pal.blue,
        align: 'right',
        halo: pal.halo,
      });
    } else {
      handLabel(ctx, `p/2 = ${pVal}/2`, ox + rectW + 10, oy + 2, {
        size: rectW < 180 ? 14 : 16,
        color: pal.blue,
        align: 'left',
        halo: pal.halo,
      });
    }
    handLabel(ctx, `q/2 = ${qVal}/2`, ox - 18, oy - rectH, {
      size: rectW < 180 ? 13 : 16,
      color: pal.violet,
      align: 'right',
      halo: pal.halo,
    });

    if (stepIdx >= 1) {
      const [x0, y0] = frame.toXY(0, 0);
      const scaleP = stepIdx === 1 ? prog : 1;
      const [x1, y1] = frame.toXY(halfP * scaleP, halfQ * scaleP);
      roughLine(ctx, x0, y0, x1, y1, { stroke: pal.red, lw: hoverTag === 'diag' ? 3.5 : 2.5, seed: 12500 });
      if (scaleP > 0.65) {
        if (compact) {
          handLabel(ctx, `y = (${qVal}/${pVal})x`, ox + rectW, oy - rectH - 14, {
            size: 13,
            color: pal.red,
            align: 'right',
            halo: pal.halo,
          });
        } else {
          handLabel(ctx, `y = (${qVal}/${pVal})x`, ox + rectW + 10, oy - rectH, {
            size: rectW < 180 ? 14 : 17,
            color: pal.red,
            align: 'left',
            halo: pal.halo,
          });
        }
      }
    }

    for (let x = 1; x <= qr.halfP; x++) {
      for (let y = 1; y <= qr.halfQ; y++) {
        const [px, py] = frame.toXY(x, y);
        const isBelow = y * pVal < x * qVal;
        const fill = stepIdx >= 2 ? (isBelow ? pal.blue : pal.violet) : pal.ink;
        const dim = (hoverTag === 'below' && !isBelow) || (hoverTag === 'above' && isBelow);
        ctx.save();
        ctx.globalAlpha = dim ? 0.2 : 1;
        dotPoint(ctx, px, py, rectW < 180 ? 4 : 5.4, fill, pal.bg, 1.6);
        ctx.restore();
      }
    }

    if (stepIdx >= 2) {
      const [bx, by] = frame.toXY(halfP * 0.62, 0.48);
      const [ax, ay] = frame.toXY(halfP * 0.36, qr.halfQ - 0.5);
      handLabel(ctx, `μ(${qVal},${pVal}) = ${qr.muQP}`, bx, by, {
        size: rectW < 180 ? 13 : 17,
        color: pal.blue,
        halo: pal.halo,
      });
      handLabel(ctx, `μ(${pVal},${qVal}) = ${qr.muPQ}`, ax, ay, {
        size: rectW < 180 ? 13 : 17,
        color: pal.violet,
        halo: pal.halo,
      });
    }

    const summary: SummaryLine[] = [
      { text: `Primes p = ${pVal}, q = ${qVal}`, color: pal.blue, tag: 'box' },
      { text: `|R| = ((p−1)/2)((q−1)/2) = ${qr.totalPts}`, color: pal.ink, size: 19, tag: 'box' },
      { text: `Below: μ(${qVal},${pVal}) = ${qr.muQP}`, color: pal.blue, divider: true, tag: 'below' },
      { text: `Above: μ(${pVal},${qVal}) = ${qr.muPQ}`, color: pal.violet, tag: 'above' },
      { text: `Eisenstein: μ(q,p) mod 2 → (q/p)`, color: pal.gold, size: 17, divider: true, tag: 'qr' },
      {
        text: `(${qVal}/${pVal})(${pVal}/${qVal}) = (−1)${toSup(qr.totalPts)} = ${qr.sign === 1 ? '+1' : '−1'}`,
        color: pal.green,
        tag: 'qr',
        highlight: stepIdx === 3 ? pal.green : undefined,
      },
    ];

    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'EISENSTEIN QR PROOF', summary, hoverTag, 12900);
  },
};
