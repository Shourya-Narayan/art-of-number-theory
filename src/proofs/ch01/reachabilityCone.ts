import { clamp, easeOutCubic } from '../../engine/math/core';
import {
  computeStageBox,
  createPlotFrame,
  drawPillBar,
  drawPlotGridAndAxes,
} from '../../engine/canvasUi';
import { computeVectorCone } from '../../engine/math/models/ch01';
import {
  dotPoint,
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCircle,
  roughLine,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 1: L2.9 (Fig 1.8 · ISI UGA 2019 Q12): Reachable Cone from (1,2) & (2,1)
// =========================================================================
interface ConePreset {
  x: number;
  y: number;
  label: string;
}

const CONE_PRESETS: ConePreset[] = [
  { x: 7, y: 8, label: 'Auto (by step)' },
  { x: 7, y: 8, label: '(7,8) Reachable' },
  { x: 9, y: 9, label: '(9,9) Reachable' },
  { x: 4, y: 9, label: '(4,9) Out of Cone' },
  { x: 5, y: 5, label: '(5,5) X+Y ≡ 1 (mod 3)' },
  { x: 30, y: 63, label: 'P = (30, 63)' },
  { x: 100, y: 100, label: 'Q = (100, 100)' },
];

function getActiveConeTarget(param: number, extra?: Record<string, number>, stepIdx?: number): { x: number; y: number } {
  if (extra && Number.isFinite(extra.customX) && Number.isFinite(extra.customY) && extra.customActive === 1) {
    return { x: clamp(Math.round(extra.customX), 0, 12), y: clamp(Math.round(extra.customY), 0, 12) };
  }
  const idx = clamp(Math.round(param), 0, CONE_PRESETS.length - 1);
  // On default preset (0 = Auto), spotlight (7,8) on Steps 1-2, P=(30,63) on Step 3, and Q=(100,100) on Step 4
  if (idx === 0 && stepIdx === 2) return CONE_PRESETS[5];
  if (idx === 0 && stepIdx === 3) return CONE_PRESETS[6];
  return CONE_PRESETS[idx];
}

export const reachabilityConeProof: ProofModule = {
  id: 'reachability-cone',
  chapter: 1,
  badge: 'L2.9',
  title: 'Vector Cone (1,2) & (2,1)',
  stage: 'L2',
  hint: 'Switch target preset or click any grid dot on [0..12]²',
  slider: {
    label: 'Target Case',
    min: 0,
    max: CONE_PRESETS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v, extra) => {
      if (extra && extra.customActive === 1 && Number.isFinite(extra.customX) && Number.isFinite(extra.customY)) {
        return `(${Math.round(extra.customX)}, ${Math.round(extra.customY)}) Custom`;
      }
      const pr = CONE_PRESETS[clamp(Math.round(v), 0, CONE_PRESETS.length - 1)];
      return pr.label;
    },
  },
  defaultExtra: { customActive: 0, customX: 7, customY: 8 },
  steps: [
    {
      label: '1 · Basis Cone ½X ≤ Y ≤ 2X',
      duration: 2400,
      chips: () => [
        { text: `v₁ = (1, 2), v₂ = (2, 1)`, tag: 'cone', tone: 'blue' },
        { text: `a, b ≥ 0 ⇔ ½X ≤ Y ≤ 2X`, tag: 'cone', tone: 'gold' },
      ],
    },
    {
      label: '2 · Invert 2×2 Matrix',
      duration: 2600,
      chips: (param, extra) => {
        const tgt = getActiveConeTarget(param, extra, 1);
        const info = computeVectorCone(tgt.x, tgt.y);
        return [
          { text: `a = (2Y−X)/3 = ${info.numA}/3`, tag: 'mat', tone: 'violet' },
          { text: `b = (2X−Y)/3 = ${info.numB}/3`, tag: 'mat', tone: 'blue' },
        ];
      },
    },
    {
      label: '3 · Test P = (30, 63)',
      duration: 2700,
      chips: (param, extra) => {
        const tgt = getActiveConeTarget(param, extra, 2);
        const info = computeVectorCone(tgt.x, tgt.y);
        return [
          { text: `(${tgt.x}, ${tgt.y}): X+Y mod 3 = ${info.sumMod3}`, tag: 'pTest', tone: info.divisible3 ? 'blue' : 'red' },
          { text: info.inCone ? `Inside cone ✓` : `Outside cone (b = ${info.aExact < 0 ? info.numA : info.numB}/3 < 0) ✗`, tag: 'pTest', tone: info.inCone ? 'green' : 'red' },
        ];
      },
    },
    {
      label: '4 · Test Q = (100, 100)',
      duration: 2800,
      isResult: true,
      chips: (param, extra) => {
        const tgt = getActiveConeTarget(param, extra, 3);
        const info = computeVectorCone(tgt.x, tgt.y);
        return [
          { text: `(${tgt.x}, ${tgt.y}) → ${info.reachable ? 'REACHABLE ✓' : 'UNREACHABLE ✗'}`, tag: 'ans', tone: info.reachable ? 'green' : 'red' },
          { text: `Option (D): Neither P nor Q`, tag: 'ans', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const tgt = getActiveConeTarget(param, extra, stepIdx);
    const info = computeVectorCone(tgt.x, tgt.y);
    const prog = easeOutCubic(t);

    const isLargeScale = tgt.x > 12 || tgt.y > 12;
    const axisMax = isLargeScale ? (Math.max(tgt.x, tgt.y) > 70 ? 115 : 72) : 12;

    // Top preset buttons
    const quickPills = [
      { idx: 1, label: '(7,8) ✓' },
      { idx: 5, label: 'P=(30,63)' },
      { idx: 6, label: 'Q=(100,100)' },
    ];
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      quickPills.map((qp) => {
        const pr = CONE_PRESETS[qp.idx];
        return {
          id: `cone-pill-${qp.idx}`,
          label: qp.label,
          active: tgt.x === pr.x && tgt.y === pr.y,
          tone: 'blue',
          onClick: () => {
            setExtra?.('customActive', 0);
            setParam?.(qp.idx);
          },
        };
      }),
      registerRegion,
      { y: layout.safeTop + 2, pillW: 104, pillH: 24, gap: 8, fontSize: 12.5, seedBase: 19050, seedStep: 19 }
    );

    const stage = computeStageBox(layout, {
      topY: pillBot + 24,
      bottomPad: 26,
      sidePad: 36,
      maxW: 360,
      maxH: 360,
      centerShiftX: 10,
    });
    const boxSize = Math.max(60, Math.min(stage.w, stage.h));
    const frame = createPlotFrame(
      { x: stage.cx - boxSize / 2, y: stage.cy - boxSize / 2, w: boxSize, h: boxSize },
      { xMin: 0, xMax: axisMax, yMin: 0, yMax: axisMax }
    );
    const toS = frame.toXY;

    // Shaded nonnegative cone 1/2 X <= Y <= 2X clipped to [0, axisMax]^2
    const [oX, oY] = toS(0, 0);
    const [topRayX, topRayY] = toS(axisMax / 2, axisMax);
    const [cornerX, cornerY] = toS(axisMax, axisMax);
    const [botRayX, botRayY] = toS(axisMax, axisMax / 2);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(oX, oY);
    ctx.lineTo(topRayX, topRayY);
    ctx.lineTo(cornerX, cornerY);
    ctx.lineTo(botRayX, botRayY);
    ctx.closePath();
    ctx.fillStyle = pal.blueSoft;
    ctx.globalAlpha = hoverTag === 'cone' ? 0.92 : 0.56;
    ctx.fill();
    ctx.restore();

    // Axes and grid ticks via PlotFrame helper
    const tickStep = isLargeScale ? (axisMax > 80 ? 25 : 15) : 2;
    const ticks: number[] = [];
    for (let g = tickStep; g <= axisMax; g += tickStep) {
      ticks.push(g);
    }
    drawPlotGridAndAxes(ctx, pal, frame, {
      xTicks: ticks,
      yTicks: ticks,
      showGrid: false,
      xAxisLabel: 'X',
      yAxisLabel: 'Y',
      axisLw: 1.9,
      headSize: 7,
      axisOverhang: 10,
      tickFontSize: 12,
      axisLabelFontSize: 16,
      seedBase: 19120,
    });

    // Cone boundary rays Y = 2X and Y = X/2
    roughLine(ctx, oX, oY, topRayX, topRayY, { stroke: pal.blue, lw: 2, dash: [6, 4], seed: 19110 });
    roughLine(ctx, oX, oY, botRayX, botRayY, { stroke: pal.blue, lw: 2, dash: [6, 4], seed: 19111 });
    handLabel(ctx, `Y = 2X`, topRayX - 4, topRayY - 14, { size: 13.5, color: pal.blue, halo: pal.halo });
    handLabel(ctx, `Y = ½X`, botRayX + 8, botRayY, { size: 13.5, color: pal.blue, align: 'left', halo: pal.halo });

    if (!isLargeScale) {
      const gridStep = boxSize / Math.max(1, axisMax);
      const hitDia = Math.min(20, Math.max(4, gridStep * 0.96));
      // Dense lattice points on [0..12]^2 with clickable selector
      for (let gx = 0; gx <= 12; gx++) {
        for (let gy = 0; gy <= 12; gy++) {
          const [px, py] = toS(gx, gy);
          const ptInfo = computeVectorCone(gx, gy);
          const isTgt = gx === tgt.x && gy === tgt.y;
          if (ptInfo.reachable) {
            dotPoint(ctx, px, py, isTgt ? 7 : 4.3, pal.green, pal.bg, 1.4);
          } else if (gx % 2 === 0 && gy % 2 === 0) {
            dotPoint(ctx, px, py, 2.1, pal.ghost);
          }
          if (setExtra && gx > 0 && gy > 0) {
            registerRegion({
              id: `cone-pt-${gx}-${gy}`,
              x: px,
              y: py,
              w: hitDia,
              h: hitDia,
              shape: 'circle',
              cursor: 'pointer',
              onClick: () => {
                setExtra('customActive', 1);
                setExtra('customX', gx);
                setExtra('customY', gy);
              },
            });
          }
        }
      }

      // Draw basis vectors v1 = (1, 2) and v2 = (2, 1)
      const [v1x, v1y] = toS(1, 2);
      const [v2x, v2y] = toS(2, 1);
      roughArrow(ctx, oX, oY, v1x, v1y, { stroke: pal.violet, lw: 2.5, headSize: 7.5, seed: 19200 });
      roughArrow(ctx, oX, oY, v2x, v2y, { stroke: pal.gold, lw: 2.5, headSize: 7.5, seed: 19201 });
      handLabel(ctx, `v₁(1,2)`, v1x + 7, v1y - 12, { size: 13.5, color: pal.violet, align: 'left', halo: pal.halo });
      handLabel(ctx, `v₂(2,1)`, v2x + 18, v2y + 10, { size: 13.5, color: pal.gold, halo: pal.halo });

      // Stepwise path from (0,0) when reachable
      if (info.reachable && stepIdx >= 1) {
        const aSteps = info.aExact;
        const bSteps = info.bExact;
        const [midPx, midPy] = toS(aSteps, 2 * aSteps);
        const [endPx, endPy] = toS(tgt.x, tgt.y);
        const p1 = clamp(prog * 2, 0, 1);
        const p2 = clamp(prog * 2 - 1, 0, 1);
        roughLine(ctx, oX, oY, oX + (midPx - oX) * p1, oY + (midPy - oY) * p1, {
          stroke: pal.violet,
          lw: 2.6,
          seed: 19250,
        });
        if (p2 > 0.02 && bSteps > 0) {
          roughLine(ctx, midPx, midPy, midPx + (endPx - midPx) * p2, midPy + (endPy - midPy) * p2, {
            stroke: pal.gold,
            lw: 2.6,
            seed: 19251,
          });
        }
      }
    } else {
      // Large-scale view: show both P=(30,63) and Q=(100,100) cleanly with zero duplicate labels
      const [pxS, pyS] = toS(30, 63);
      if (30 <= axisMax && 63 <= axisMax) {
        dotPoint(ctx, pxS, pyS, 5.5, pal.red, pal.bg, 1.6);
        handLabel(ctx, `P(30, 63)`, pxS - 10, pyS - 12, {
          size: 13.5,
          color: pal.red,
          align: 'right',
          halo: pal.halo,
        });
      }
      if (axisMax > 100) {
        const [qxS, qyS] = toS(100, 100);
        dotPoint(ctx, qxS, qyS, 5.5, pal.red, pal.bg, 1.6);
        handLabel(ctx, `Q(100, 100)`, qxS, qyS - 20, {
          size: 14,
          color: pal.red,
          align: 'center',
          halo: pal.halo,
        });
      }
    }

    // Highlight active target
    const [tx, ty] = toS(tgt.x, tgt.y);
    const tCol = info.reachable ? pal.green : pal.red;
    roughCircle(ctx, tx, ty, 11, {
      fill: info.reachable ? pal.greenSoft : pal.redSoft,
      stroke: tCol,
      lw: 2.2,
      seed: 19300,
    });
    dotPoint(ctx, tx, ty, 6, tCol, pal.bg, 1.8);
    const alreadyNamedLargeTarget =
      isLargeScale && ((tgt.x === 30 && tgt.y === 63) || (tgt.x === 100 && tgt.y === 100));
    if (!alreadyNamedLargeTarget) {
      handLabel(ctx, `(${tgt.x}, ${tgt.y})`, tx + 12, ty - 14, {
        size: 14.5,
        color: tCol,
        align: 'left',
        halo: pal.halo,
      });
    }

    const summary: SummaryLine[] = [
      { text: `Target: (${tgt.x}, ${tgt.y})`, color: pal.blue, tag: 'pTest' },
      { text: `a = ${info.numA}/3, b = ${info.numB}/3`, color: pal.violet, size: 18, tag: 'mat' },
      {
        text: info.divisible3
          ? `X+Y = ${tgt.x + tgt.y} ≡ 0 (mod 3) ✓`
          : `X+Y = ${tgt.x + tgt.y} ≡ ${info.sumMod3} (mod 3) ✗`,
        color: info.divisible3 ? pal.green : pal.red,
        divider: true,
        size: 16.5,
        tag: 'pTest',
      },
      {
        text: `Cone (a,b ≥ 0): ${info.inCone ? 'INSIDE ✓' : 'OUTSIDE ✗'}`,
        color: info.inCone ? pal.green : pal.red,
        size: 17,
        tag: 'cone',
      },
      {
        text: info.reachable ? `Reachable in ${info.aExact + info.bExact} steps` : `UNREACHABLE ✗`,
        color: info.reachable ? pal.green : pal.red,
        divider: true,
        tag: 'ans',
        highlight: stepIdx === 3 ? tCol : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'REACHABILITY CONE',
      summary,
      hoverTag,
      19900
    );
  },
};
