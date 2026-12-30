import { clamp, easeOutCubic } from '../../engine/math/core';
import {
  computeStageBox,
  createPlotFrame,
  drawPillBar,
  drawPlotGridAndAxes,
} from '../../engine/canvasUi';
import { computeDivisorInvolutionGrid } from '../../engine/math/models/ch02';
import {
  dotPoint,
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughCurvedArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 2: WE 2.21 (Fig 2.3 · AIME 1995): Divisor Involution d ↔ n²/d
// =========================================================================
const B_PRESETS = [1, 2, 3, 4];
const SUP_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const toSup = (n: number): string =>
  String(n)
    .split('')
    .map((ch) => SUP_DIGITS[Number(ch)] ?? ch)
    .join('');

export const divisorInvolutionProof: ProofModule = {
  id: 'divisor-involution',
  chapter: 2,
  badge: 'WE 2.21',
  title: 'Divisor Involution d ↔ n²/d',
  stage: 'Ex',
  hint: 'Slide exponent a, pick b ∈ {1..4}, or hover/click any lattice point (x, y) to trace twin n²/d',
  slider: {
    label: 'Exp a (2ᵃ)',
    min: 1,
    max: 4,
    step: 1,
    defaultValue: 3,
    formatValue: (v, extra) => {
      const a = clamp(Math.round(v), 1, 4);
      const b = clamp(Math.round(extra?.b ?? 2), 1, 4);
      return `a=${a}, b=${b} · ab=${a * b}`;
    },
  },
  defaultExtra: { b: 2, selX: -1, selY: -1 },
  steps: [
    {
      label: '1 · (2a+1)×(2b+1) Grid',
      duration: 2400,
      chips: (val, extra) => {
        const a = clamp(Math.round(val), 1, 4);
        const b = clamp(Math.round(extra?.b ?? 2), 1, 4);
        return [
          { text: `n = 2${toSup(a)}·3${toSup(b)} (${(2 * a + 1) * (2 * b + 1)} divisors of n²)`, tag: 'grid', tone: 'blue' },
          { text: `AIME n = 2³¹·3¹⁹ ⇒ τ(n²) = 2457`, tag: 'grid', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Involution d ↔ n²/d',
      duration: 2600,
      chips: (val, extra) => {
        const a = clamp(Math.round(val), 1, 4);
        const b = clamp(Math.round(extra?.b ?? 2), 1, 4);
        const info = computeDivisorInvolutionGrid(a, b, 2, 3);
        return [
          { text: `(x,y) ↔ (${2 * a}−x, ${2 * b}−y) about n`, tag: 'inv', tone: 'gold' },
          { text: `#(d < n) = ${info.lessThanN}`, tag: 'inv', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Subtract Proper d | n',
      duration: 2600,
      chips: (val, extra) => {
        const a = clamp(Math.round(val), 1, 4);
        const b = clamp(Math.round(extra?.b ?? 2), 1, 4);
        const info = computeDivisorInvolutionGrid(a, b, 2, 3);
        return [
          { text: `−${info.properDivisorsOfN} proper div of n`, tag: 'boxn', tone: 'violet' },
          { text: `${info.lessThanN} − ${info.properDivisorsOfN} = ${info.targetCount}`, tag: 'target', tone: 'green' },
        ];
      },
    },
    {
      label: '4 · Surviving Wings = ab',
      duration: 2800,
      isResult: true,
      chips: (val, extra) => {
        const a = clamp(Math.round(val), 1, 4);
        const b = clamp(Math.round(extra?.b ?? 2), 1, 4);
        return [
          { text: `Local ab = ${a}·${b} = ${a * b}`, tag: 'target', tone: 'green' },
          { text: `AIME (31,19) ⇒ 31·19 = 589`, tag: 'target', tone: 'gold' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setExtra }) => {
    const a = clamp(Math.round(param), 1, 4);
    const b = clamp(Math.round(extra?.b ?? 2), 1, 4);
    const grid = computeDivisorInvolutionGrid(a, b, 2, 3);
    const prog = easeOutCubic(t);

    // Top selector pills for exponent b
    const bSup = ['¹', '²', '³', '⁴'];
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      B_PRESETS.map((bVal, idx) => ({
        id: `inv-b-${bVal}`,
        label: `b=${bVal} (3${bSup[idx]})`,
        active: b === bVal,
        tone: 'blue',
        onClick: () => {
          setExtra?.('b', bVal);
          setExtra?.('selX', -1);
          setExtra?.('selY', -1);
        },
      })),
      registerRegion,
      { y: layout.safeTop + 2, pillW: 82, pillH: 24, gap: 8, fontSize: 12, seedBase: 22010, seedStep: 17 }
    );

    // Lattice bounding box via StageBox + PlotFrame
    const maxCols = 2 * a;
    const maxRows = 2 * b;
    const stage = computeStageBox(layout, {
      topY: pillBot + 42,
      bottomPad: 56,
      sidePad: 40,
      maxW: 440,
      maxH: 250,
      centerShiftX: 10,
    });
    const frame = createPlotFrame(stage, { xMin: 0, xMax: maxCols, yMin: 0, yMax: maxRows });
    const stepX = stage.w / Math.max(2, maxCols);
    const stepY = stage.h / Math.max(2, maxRows);
    const ox = stage.x;
    const oy = stage.bottom;

    const ptX = frame.toX;
    const ptY = frame.toY;

    // Shaded proper divisor region [0..a] x [0..b]
    const boxNW = a * stepX + 16;
    const boxNH = b * stepY + 16;
    roughRoundRect(ctx, ox - 8, ptY(b) - 8, boxNW, boxNH, 6, {
      fill: stepIdx >= 2 ? pal.violetSoft : pal.blueSoft,
      stroke: hoverTag === 'boxn' ? pal.violet : pal.blue,
      lw: hoverTag === 'boxn' ? 2.6 : 1.6,
      dash: [5, 4],
      alpha: stepIdx >= 2 ? 0.55 : 0.35,
      seed: 22100,
    });
    if (stepIdx >= 2) {
      hachureRect(ctx, ox - 6, ptY(b) - 6, boxNW - 4, boxNH - 4, {
        stroke: pal.violet,
        gap: 9,
        alpha: 0.28 * (stepIdx === 2 ? prog : 1),
        seed: 22140,
      });
    }
    handLabel(ctx, `divisors of n (${grid.tauN})`, ox + boxNW / 2 - 8, oy + 26, {
      size: 13,
      color: pal.violet,
    });

    // Step 3+: Highlight wings A (x>a, y<b) and B (x<a, y>b)
    if (stepIdx >= 3) {
      roughRoundRect(ctx, ptX(a + 1) - 10, ptY(b - 1) - 10, (a - 1) * stepX + 20, (b - 1) * stepY + 20, 6, {
        stroke: pal.gold,
        lw: 1.8,
        dash: [4, 4],
        alpha: 0.8 * prog,
        seed: 22180,
      });
      roughRoundRect(ctx, ptX(0) - 10, ptY(2 * b) - 10, (a - 1) * stepX + 20, (b - 1) * stepY + 20, 6, {
        stroke: pal.gold,
        lw: 1.8,
        dash: [4, 4],
        alpha: 0.8 * prog,
        seed: 22195,
      });
    }

    // Grid lines, axes, and ticks via PlotFrame helper
    drawPlotGridAndAxes(ctx, pal, frame, {
      xTicks: Array.from({ length: maxCols + 1 }, (_, x) => x),
      yTicks: Array.from({ length: maxRows }, (_, y) => y + 1),
      xAxisLabel: 'x=v₂',
      yAxisLabel: 'y=v₃',
      axisColor: pal.muted,
      axisLw: 1.4,
      headSize: 6,
      axisOverhang: 6,
      tickFontSize: 12,
      axisLabelFontSize: 12.5,
      seedBase: 22200,
    });

    // Separating line d = n: (x - a) ln 2 + (y - b) ln 3 = 0
    if (stepIdx >= 1) {
      const slope = -Math.log(2) / Math.log(3);
      const pts: Array<[number, number]> = [];
      const yAt0 = b + slope * (0 - a);
      const yAtMaxX = b + slope * (maxCols - a);
      const xAt0 = a + (0 - b) / slope;
      const xAtMaxY = a + (maxRows - b) / slope;
      if (yAt0 >= -0.2 && yAt0 <= maxRows + 0.2) pts.push([0, clamp(yAt0, 0, maxRows)]);
      if (yAtMaxX >= -0.2 && yAtMaxX <= maxRows + 0.2) pts.push([maxCols, clamp(yAtMaxX, 0, maxRows)]);
      if (xAt0 > 0.05 && xAt0 < maxCols - 0.05) pts.push([xAt0, 0]);
      if (xAtMaxY > 0.05 && xAtMaxY < maxCols - 0.05) pts.push([xAtMaxY, maxRows]);
      pts.sort((p1, p2) => p1[0] - p2[0]);
      if (pts.length >= 2) {
        const p1 = pts[0];
        const p2 = pts[pts.length - 1];
        roughLine(ctx, ptX(p1[0]), ptY(p1[1]), ptX(p2[0]), ptY(p2[1]), {
          stroke: pal.gold,
          lw: hoverTag === 'inv' ? 3 : 2.1,
          dash: [7, 5],
          alpha: stepIdx === 1 ? prog : 0.92,
          seed: 22300,
        });
        handLabel(ctx, `d = n`, ptX(p2[0]) + 18, Math.min(ptY(p2[1]) - 14, oy - 22), {
          size: 13.5,
          color: pal.gold,
          halo: pal.halo,
        });
      }
    }

    // Determine hovered or selected cell for involution pair highlight
    let focusCell = grid.cells.find(
      (c) =>
        hoverTag === `cell-${c.x}-${c.y}` ||
        (extra?.selX === c.x && extra?.selY === c.y)
    );
    if (!focusCell && stepIdx >= 1) {
      // Default showcase pair: (2a, 0) or first below-nondiv witness
      focusCell = grid.cells.find((c) => c.category === 'below-nondiv') ?? grid.cells[0];
    }

    // Plot all lattice dots
    grid.cells.forEach((cell) => {
      const cx = ptX(cell.x);
      const cy = ptY(cell.y);
      const isFocus =
        focusCell &&
        ((cell.x === focusCell.x && cell.y === focusCell.y) ||
          (cell.x === focusCell.twinX && cell.y === focusCell.twinY));

      let col = pal.blue;
      let radius = 4.6;
      let alpha = 0.88;

      if (cell.category === 'center') {
        col = pal.gold;
        radius = 7;
        alpha = 1;
      } else if (cell.category === 'proper-n') {
        col = stepIdx >= 2 ? pal.muted : pal.violet;
        alpha = stepIdx >= 2 ? 0.35 : 0.85;
      } else if (cell.category === 'below-nondiv') {
        col = stepIdx >= 2 ? pal.green : cell.relation === 'less' ? pal.green : pal.blue;
        radius = stepIdx >= 2 ? 6.4 : 4.8;
        alpha = 1;
      } else if (cell.category === 'above-mirrored') {
        col = stepIdx >= 1 ? pal.blue : pal.muted;
        alpha = stepIdx >= 2 ? 0.65 : 0.78;
      } else {
        col = pal.muted;
        alpha = stepIdx >= 1 ? 0.32 : 0.7;
      }

      if (hoverTag === 'target') {
        alpha = cell.category === 'below-nondiv' ? 1 : 0.16;
      } else if (isFocus) {
        radius = 7.2;
        alpha = 1;
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      dotPoint(ctx, cx, cy, radius, col, pal.bg, isFocus ? 2.2 : 1.3);
      ctx.restore();

      registerRegion({
        id: `cell-${cell.x}-${cell.y}`,
        x: cx - 10,
        y: cy - 10,
        w: 20,
        h: 20,
        hoverTag: `cell-${cell.x}-${cell.y}`,
        cursor: 'pointer',
        onClick: () => {
          setExtra?.('selX', cell.x);
          setExtra?.('selY', cell.y);
        },
      });
    });

    // Draw involution twin arrow for focusCell in Step 1+
    if (stepIdx >= 1 && focusCell && focusCell.category !== 'center') {
      const fx = ptX(focusCell.x);
      const fy = ptY(focusCell.y);
      const tx = ptX(focusCell.twinX);
      const ty = ptY(focusCell.twinY);
      const dx = tx - fx;
      const dy = ty - fy;
      const cpx = (fx + tx) / 2 - dy * 0.16;
      const cpy = (fy + ty) / 2 + dx * 0.16;
      roughCurvedArrow(ctx, fx, fy, cpx, cpy, tx, ty, {
        stroke: pal.red,
        lw: 2.1,
        headSize: 8,
        bothEnds: true,
        progress: stepIdx === 1 ? prog : 1,
        alpha: stepIdx === 1 ? prog : 0.9,
        seed: 22450,
      });
      const twinVal = 2 ** focusCell.twinX * 3 ** focusCell.twinY;
      handLabel(
        ctx,
        `Pair (${focusCell.x},${focusCell.y}): d = ${focusCell.val} ↔ n²/d = ${twinVal} at (${focusCell.twinX},${focusCell.twinY})`,
        layout.leftCx,
        oy + 48,
        { size: 13, color: pal.red, halo: pal.halo }
      );
    }

    // Center point label
    handLabel(ctx, `n = ${grid.nVal}`, ptX(a), ptY(b) - 14, {
      size: 13,
      color: pal.gold,
      halo: pal.halo,
    });

    // Directional note on target green dots
    if (stepIdx >= 2) {
      handLabel(
        ctx,
        `● Green (${grid.targetCount} dots): d < n & d ∤ n   (exact = a·b = ${a}·${b})`,
        layout.leftCx,
        pillBot + 16,
        { size: 13, color: pal.green }
      );
    }

    const summary: SummaryLine[] = [
      { text: `n = 2${toSup(a)}·3${toSup(b)} = ${grid.nVal}`, color: pal.blue, tag: 'grid' },
      { text: `τ(n²) = (2a+1)(2b+1) = ${grid.tauN2}`, color: pal.ink, size: 17, tag: 'grid' },
      {
        text: `Divisors < n: (${grid.tauN2}−1)/2 = ${grid.lessThanN}`,
        color: pal.gold,
        size: 16.5,
        divider: true,
        tag: 'inv',
        highlight: stepIdx === 1 ? pal.gold : undefined,
      },
      {
        text: `Proper div of n: τ(n)−1 = ${grid.properDivisorsOfN}`,
        color: pal.violet,
        size: 16.5,
        tag: 'boxn',
        highlight: stepIdx === 2 ? pal.violet : undefined,
      },
      {
        text: `Survivors = ${grid.lessThanN} − ${grid.properDivisorsOfN} = ab = ${grid.targetCount}`,
        color: pal.green,
        size: 16.5,
        divider: true,
        tag: 'target',
        highlight: stepIdx === 3 ? pal.green : undefined,
      },
      {
        text: `AIME (a=31, b=19): 31·19 = 589`,
        color: pal.gold,
        size: 16.5,
        tag: 'target',
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'DIVISOR INVOLUTION d ↔ n²/d',
      summary,
      hoverTag,
      22900
    );
  },
};
