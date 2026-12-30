import { clamp, easeOutCubic, lerp } from '../../engine/math/core';
import { computeStageBox, createPlotFrame } from '../../engine/canvasUi';
import { computeCarromTrajectory } from '../../engine/math/models/ch01';
import {
  dotPoint,
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// 16. Ch. 1: L2.4 (CMI 2018 Part B, Q6): Carrom Striker Bounce Number
// =========================================================================
interface CarromPreset {
  p: number;
  q: number;
  x0: number;
  y0: number;
  tag: string;
}

const CARROM_PRESETS: CarromPreset[] = [
  { p: 2, q: 1, x0: 0.2, y0: 0.3, tag: 'Coprime (d)' },
  { p: 1, q: 0, x0: 0.5, y0: 0.5, tag: 'Ex 1 · Part (c)' },
  { p: 1, q: 1, x0: 0.25, y0: 0.75, tag: 'Ex 2 · Diamond' },
  { p: 2, q: 0, x0: 0.35, y0: 0.5, tag: 'Part (c) p=2' },
  { p: 1, q: 2, x0: 0.5, y0: 0.5, tag: 'Part (a) q>p' },
  { p: 3, q: 1, x0: 0.25, y0: 0.35, tag: 'Coprime (d)' },
  { p: 3, q: 2, x0: 0.2, y0: 0.3, tag: 'Coprime (d)' },
  { p: 1, q: 1, x0: 0.5, y0: 0.5, tag: 'Corner Pocket' },
];

function getCarromState(idx: number, extra?: Record<string, number>) {
  const presetIdx = clamp(Math.round(idx), 0, CARROM_PRESETS.length - 1);
  const pr = CARROM_PRESETS[presetIdx];
  const hasCustomForPreset =
    extra?.preset === presetIdx && Number.isFinite(extra.x0) && Number.isFinite(extra.y0);
  const x0 = clamp(hasCustomForPreset ? extra.x0 : pr.x0, 0.06, 0.94);
  const y0 = clamp(hasCustomForPreset ? extra.y0 : pr.y0, 0.06, 0.94);
  return { presetIdx, pr, x0, y0 };
}

function fmtCoord(v: number): string {
  return Number(v.toFixed(2)).toString();
}

function fmtReturnTime(g: number): string {
  if (g === 1) return '2';
  if (g === 2) return '1';
  return `2/${g}`;
}

export const carromBilliardProof: ProofModule = {
  id: 'carrom-billiard',
  chapter: 1,
  badge: 'L2.4',
  title: 'CMI 2018 Q6: Carrom Bounce Number',
  stage: 'L2',
  usesPointerHover: true,
  hint: 'Drag P₀ = (x, y) inside the board or switch velocity preset (p, q)',
  slider: {
    label: 'Velocity (p, q)',
    min: 0,
    max: CARROM_PRESETS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v, extra) => {
      const { pr, x0, y0 } = getCarromState(v, extra);
      const traj = computeCarromTrajectory(pr.p, pr.q, x0, y0);
      return `v=(${pr.p},${pr.q}) · ${traj.totalBounces} bounces · ${pr.tag}`;
    },
  },
  steps: [
    {
      label: '1 · Initial State & First Bounce (a)',
      duration: 2400,
      chips: (idx, extra) => {
        const { pr, x0, y0 } = getCarromState(idx, extra);
        const traj = computeCarromTrajectory(pr.p, pr.q, x0, y0);
        const firstText = traj.firstBounceVelocity
          ? `1st bounce → (${traj.firstBounceVelocity[0]}, ${traj.firstBounceVelocity[1]})`
          : `Hits corner pocket`;
        return [
          { text: `State [(${fmtCoord(x0)}, ${fmtCoord(y0)}); (${pr.p}, ${pr.q})]`, tag: 'folded', tone: 'blue' },
          { text: firstText, tag: 'first', tone: traj.firstEdge === 'vertical' ? 'blue' : 'gold' },
        ];
      },
    },
    {
      label: '2 · Even Parity Rule (b)',
      duration: 2600,
      chips: (idx, extra) => {
        const { pr, x0, y0 } = getCarromState(idx, extra);
        const traj = computeCarromTrajectory(pr.p, pr.q, x0, y0);
        return [
          { text: `V = ${traj.verticalBounces} (even), H = ${traj.horizontalBounces} (even)`, tag: 'parity', tone: 'violet' },
          { text: `B = 2a + 2b ≠ 5`, tag: 'parity', tone: 'red' },
        ];
      },
    },
    {
      label: '3 · 1D Return Time 2/p (c)',
      duration: 2700,
      chips: (idx, extra) => {
        const { pr, x0, y0 } = getCarromState(idx, extra);
        const traj = computeCarromTrajectory(pr.p, pr.q, x0, y0);
        return [
          { text: `Return time T = ${fmtReturnTime(traj.gcdVal)}`, tag: 'time', tone: 'blue' },
          { text: `x-period ${pr.p > 0 ? `2/${pr.p}` : '∞'} · y-period ${pr.q > 0 ? `2/${pr.q}` : '∞'}`, tag: 'time', tone: 'gold' },
        ];
      },
    },
    {
      label: '4 · Unfolded Lattice & 2(p+q) (d)',
      duration: 2900,
      isResult: true,
      chips: (idx, extra) => {
        const { pr, x0, y0 } = getCarromState(idx, extra);
        const traj = computeCarromTrajectory(pr.p, pr.q, x0, y0);
        return [
          { text: `Even tile (${2 * traj.reducedP}, ${2 * traj.reducedQ})`, tag: 'target', tone: 'green' },
          {
            text:
              pr.q === 0
                ? `Horizontal loop = 2 bounces (T = ${fmtReturnTime(traj.gcdVal)})`
                : `Bounce number = 2(${traj.reducedP}+${traj.reducedQ}) = ${traj.totalBounces}`,
            tag: 'total',
            tone: 'green',
          },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, pointer, registerHandle }) => {
    const { presetIdx, pr, x0, y0 } = getCarromState(param, extra);

    const traj = computeCarromTrajectory(pr.p, pr.q, x0, y0);
    const prog = easeOutCubic(t);

    // Layout: Folded [0,1]^2 board (left) + Unfolded Z^2 lattice (center) + Summary deck (right)
    const stage = computeStageBox(layout, { topY: layout.safeTop + 18, bottomPad: 28, sidePad: 16 });
    const gap = Math.min(30, Math.max(14, stage.w * 0.06));
    const sqSize = Math.max(60, Math.min(stage.w * 0.34, stage.h * 0.54, 192));
    const sqX = stage.x;
    const sqY = stage.cy - sqSize / 2 + 4;

    const gridCols = Math.max(2, 2 * traj.reducedP + 1);
    const gridRows = Math.max(1, 2 * traj.reducedQ + 1);
    const gridMaxW = Math.max(60, stage.w - sqSize - gap - 18);
    const gridMaxH = Math.min(Math.max(60, stage.h - 54), 316);
    const cell = Math.max(8, Math.min(gridMaxW / gridCols, gridMaxH / gridRows, 74));
    const gridW = gridCols * cell;
    const gridH = gridRows * cell;
    const gx0 = sqX + sqSize + gap + (gridMaxW - gridW) / 2;
    const gyTop = stage.cy - gridH / 2 + 4;
    const gyBottom = gyTop + gridH;

    const foldedFrame = createPlotFrame(
      { x: sqX, y: sqY, w: sqSize, h: sqSize },
      { xMin: 0, xMax: 1, yMin: 0, yMax: 1 }
    );
    const unfoldedFrame = createPlotFrame(
      { x: gx0, y: gyTop, w: gridW, h: gridH },
      { xMin: 0, xMax: gridCols, yMin: 0, yMax: gridRows }
    );
    const toFolded = foldedFrame.toXY;
    const toUnfolded = unfoldedFrame.toXY;

    // --- LEFT PANEL: Interactive Folded [0,1]^2 Board ---
    handLabel(ctx, `Folded Board [0,1]²`, sqX + sqSize / 2, sqY - 22, {
      size: 18,
      color: pal.ink,
      halo: pal.halo,
    });
    roughRoundRect(ctx, sqX, sqY, sqSize, sqSize, 4, {
      fill: pal.cardBg,
      stroke: traj.hitCorner ? pal.red : hoverTag === 'folded' ? pal.blue : pal.ink,
      lw: traj.hitCorner || hoverTag === 'folded' ? 2.8 : 2.1,
      seed: 16100,
    });

    // Subtle unit axes labels (0,0) and (1,1) cleanly outside the border
    handLabel(ctx, `(0,0)`, sqX - 4, sqY + sqSize + 14, {
      size: 12,
      color: pal.muted,
      align: 'left',
      halo: pal.halo,
    });
    handLabel(ctx, `(1,1)`, sqX + sqSize + 4, sqY - 14, {
      size: 12,
      color: pal.muted,
      align: 'right',
      halo: pal.halo,
    });

    // Corner pockets on [0,1]^2
    for (const [cx, cy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const [px, py] = toFolded(cx, cy);
      const isHitPocket =
        traj.hitCorner &&
        traj.cornerPoint &&
        Math.abs(traj.cornerPoint[0] - cx) < 1e-4 &&
        Math.abs(traj.cornerPoint[1] - cy) < 1e-4;
      dotPoint(
        ctx,
        px,
        py,
        isHitPocket ? 7 : 4.5,
        isHitPocket ? pal.red : pal.muted,
        isHitPocket ? pal.bg : pal.ink,
        isHitPocket ? 2 : 1.2
      );
    }

    // Animated folded trajectory segments
    const rayProgress = stepIdx <= 1 ? prog : 1;
    const segCount = Math.max(0, traj.foldedPoints.length - 1);
    const activeFoldSegs = rayProgress * segCount;

    for (let i = 0; i < segCount; i++) {
      const lp = clamp(activeFoldSegs - i, 0, 1);
      if (lp <= 0.01) continue;
      const [x1, y1] = toFolded(traj.foldedPoints[i][0], traj.foldedPoints[i][1]);
      const [x2, y2] = toFolded(traj.foldedPoints[i + 1][0], traj.foldedPoints[i + 1][1]);
      const isFirstSeg = i === 0;
      const strokeCol = traj.hitCorner
        ? pal.red
        : isFirstSeg && hoverTag === 'first'
        ? pal.blue
        : pal.red;
      roughLine(ctx, x1, y1, lerp(x1, x2, lp), lerp(y1, y2, lp), {
        stroke: strokeCol,
        lw: isFirstSeg && (stepIdx === 0 || hoverTag === 'first') ? 3.2 : 2.1,
        alpha: 0.9,
        seed: 16200 + i * 23,
      });
    }

    // Bounce markers on [0,1]^2 edges
    traj.crossings.forEach((cr, i) => {
      if (i + 1 > activeFoldSegs) return;
      const [bx, by] = toFolded(cr.fx, cr.fy);
      const col =
        cr.kind === 'corner' ? pal.red : cr.kind === 'vertical' ? pal.blue : pal.gold;
      dotPoint(ctx, bx, by, cr.kind === 'corner' ? 6.5 : 4.6, col, pal.bg, 1.4);
    });

    // Initial velocity vector arrow from P0 (clarifies direction & Part (a))
    const [f0x, f0y] = toFolded(x0, y0);
    const vLen = Math.hypot(pr.p, pr.q) || 1;
    const arrowPx = Math.min(34, sqSize * 0.22);
    const vxEnd = f0x + (pr.p / vLen) * arrowPx;
    const vyEnd = f0y - (pr.q / vLen) * arrowPx;
    roughArrow(ctx, f0x, f0y, vxEnd, vyEnd, {
      stroke: pal.green,
      lw: 2.5,
      headSize: 7.5,
      seed: 16290,
    });

    // Draggable P0 = (x, y) handle
    const hoveredP0 = pointer ? Math.hypot(pointer.x - f0x, pointer.y - f0y) <= 18 : false;
    ctx.save();
    ctx.beginPath();
    ctx.arc(f0x, f0y, hoveredP0 ? 14 : 11, 0, Math.PI * 2);
    ctx.strokeStyle = pal.green;
    ctx.globalAlpha = hoveredP0 ? 0.65 : 0.34;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.restore();
    dotPoint(ctx, f0x, f0y, hoveredP0 ? 7.5 : 6.2, pal.green, pal.bg, 2);

    // Offset P0 label cleanly above/below the dot and away from the outgoing ray
    const p0LabelY = y0 > 0.78 ? f0y + 22 : f0y - 24;
    const p0Align: CanvasTextAlign = x0 < 0.28 ? 'left' : x0 > 0.72 ? 'right' : 'center';
    const p0LabelX = x0 < 0.28 ? Math.max(sqX + 4, f0x - 16) : x0 > 0.72 ? Math.min(sqX + sqSize - 4, f0x + 16) : f0x;
    handLabel(ctx, `P₀ (${fmtCoord(x0)}, ${fmtCoord(y0)})`, p0LabelX, p0LabelY, {
      size: 13.5,
      color: pal.green,
      halo: pal.halo,
      align: p0Align,
    });

    registerHandle({
      id: 'carrom-start-p0',
      x: f0x,
      y: f0y,
      radius: 16,
      onDrag: (mx, my, _layout, _setParam, setExtra) => {
        let nx = clamp((mx - sqX) / sqSize, 0.06, 0.94);
        let ny = clamp(1 - (my - sqY) / sqSize, 0.06, 0.94);
        // Gentle snap near iconic exam coordinates (0.5, 0.5) & (0.25, 0.75) or 0.05 grid
        if (Math.hypot(nx - 0.5, ny - 0.5) < 0.035) {
          nx = 0.5;
          ny = 0.5;
        } else if (Math.hypot(nx - 0.25, ny - 0.75) < 0.035) {
          nx = 0.25;
          ny = 0.75;
        } else {
          nx = Math.round(nx * 20) / 20;
          ny = Math.round(ny * 20) / 20;
        }
        setExtra('preset', presetIdx);
        setExtra('x0', nx);
        setExtra('y0', ny);
      },
    });

    // Dual-coded legend / warning under folded board
    if (traj.hitCorner) {
      handLabel(
        ctx,
        `▲ Corner pocket hit: striker disappears`,
        sqX + sqSize / 2,
        sqY + sqSize + 28,
        { size: 14, color: pal.red, halo: pal.halo }
      );
    } else {
      handLabel(
        ctx,
        `Drag P₀ · ${traj.verticalBounces} vert (blue) · ${traj.horizontalBounces} horiz (gold)`,
        sqX + sqSize / 2,
        sqY + sqSize + 28,
        { size: 13.5, color: pal.muted, halo: pal.halo }
      );
    }

    // --- CENTER PANEL: Unfolded Z^2 Mirrored Lattice ---
    const unfoldAlpha = stepIdx === 0 ? 0.32 : 1;
    const latticeTitle =
      pr.q === 0
        ? `Unfolded 1D Strip → Return Tile (2, 0) · dist = 2`
        : `Unfolded Z² Lattice → Same-State Tile (${2 * traj.reducedP}, ${2 * traj.reducedQ})`;
    handLabel(ctx, latticeTitle, gx0 + gridW / 2, gyBottom - gridH - 22, {
      size: 16.5,
      color: pal.blue,
      halo: pal.halo,
      alpha: unfoldAlpha,
    });

    for (let ix = 0; ix < gridCols; ix++) {
      for (let iy = 0; iy < gridRows; iy++) {
        const tx = gx0 + ix * cell;
        const ty = gyBottom - (iy + 1) * cell;
        const isOrigin = ix === 0 && iy === 0;
        const isTarget = ix === 2 * traj.reducedP && iy === 2 * traj.reducedQ;
        const fill = isTarget
          ? pal.greenSoft
          : isOrigin
          ? pal.blueSoft
          : (ix + iy) % 2 === 0
          ? pal.cardBg
          : 'transparent';
        roughRoundRect(ctx, tx, ty, cell, cell, 1, {
          fill,
          stroke: isTarget && stepIdx >= 1 ? pal.green : pal.ghost,
          lw: isTarget && stepIdx >= 1 ? 2.4 : 1.1,
          alpha: unfoldAlpha,
          seed: 16400 + ix * 31 + iy * 17,
          doubleStroke: isTarget,
        });
        if (isTarget && stepIdx >= 1) {
          hachureRect(ctx, tx + 2, ty + 2, cell - 4, cell - 4, {
            stroke: pal.green,
            gap: 9,
            alpha: (hoverTag === 'target' ? 0.45 : 0.24) * unfoldAlpha,
            seed: 16480,
          });
        }
      }
    }

    // Coordinate ticks along bottom & left of lattice
    for (let ix = 0; ix <= gridCols; ix++) {
      handLabel(ctx, `${ix}`, gx0 + ix * cell, gyBottom + 15, {
        size: 13.5,
        color: ix === 2 * traj.reducedP ? pal.green : pal.muted,
        alpha: unfoldAlpha,
      });
    }
    for (let iy = 0; iy <= gridRows; iy++) {
      handLabel(ctx, `${iy}`, gx0 - 12, gyBottom - iy * cell, {
        size: 13.5,
        color: iy === 2 * traj.reducedQ ? pal.green : pal.muted,
        align: 'right',
        alpha: unfoldAlpha,
      });
    }

    // Unfolded straight ray from (x0, y0) to target (or corner hit)
    if (stepIdx >= 1) {
      const [ux1, uy1] = toUnfolded(x0, y0);
      const endPoint =
        traj.hitCorner && traj.cornerUnfolded ? traj.cornerUnfolded : traj.unfoldedEnd;
      const [ux2, uy2] = toUnfolded(endPoint[0], endPoint[1]);
      const pRay = stepIdx === 1 ? prog : 1;
      const rxEnd = lerp(ux1, ux2, pRay);
      const ryEnd = lerp(uy1, uy2, pRay);

      roughArrow(ctx, ux1, uy1, rxEnd, ryEnd, {
        stroke: pal.red,
        lw: hoverTag === 'total' || hoverTag === 'target' ? 3.4 : 2.4,
        headSize: 8.5,
        seed: 16600,
      });

      const maxS = traj.hitCorner
        ? traj.crossings[traj.crossings.length - 1]?.s ?? 1
        : 1;

      traj.crossings.forEach((cr, idx) => {
        const normalizedS = maxS > 0 ? cr.s / maxS : 1;
        if (normalizedS > pRay + 0.001) return;
        const [cx, cy] = toUnfolded(cr.X, cr.Y);
        const isV = cr.kind === 'vertical';
        const isCorner = cr.kind === 'corner';
        const col = isCorner ? pal.red : isV ? pal.blue : pal.gold;
        const spot =
          hoverTag === 'parity' ||
          hoverTag === 'total' ||
          (idx === 0 && hoverTag === 'first');
        const dim = Boolean(hoverTag && !spot && hoverTag !== 'time');
        ctx.save();
        ctx.globalAlpha = dim ? 0.28 : 1;
        dotPoint(ctx, cx, cy, isCorner ? 7.5 : spot ? 7 : 5.2, col, pal.bg, 1.7);
        if (stepIdx >= 2 || isCorner) {
          handLabel(ctx, isCorner ? '✕' : `${idx + 1}`, cx, cy - 13, {
            size: 13.5,
            color: col,
            halo: pal.halo,
          });
        }
        ctx.restore();
      });

      dotPoint(ctx, ux1, uy1, 5.8, pal.green, pal.bg, 1.8);
      if (pRay > 0.92) {
        if (traj.hitCorner) {
          handLabel(ctx, `Pocket`, ux2 + 24, uy2 - 12, {
            size: 14,
            color: pal.red,
            halo: pal.halo,
          });
        } else {
          dotPoint(ctx, ux2, uy2, 6.4, pal.green, pal.bg, 1.8);
          handLabel(ctx, `P₀'`, ux2 + 18, uy2 + 10, {
            size: 16,
            color: pal.green,
            halo: pal.halo,
          });
        }
      }
    }

    // --- RIGHT CONCEPT DECK: Live CMI 2018 Parts (a)-(d) Readout ---
    const firstBounceLine = traj.firstBounceVelocity
      ? `(a) 1st hit (${traj.firstEdge === 'vertical' ? 'vert' : 'horiz'}): v → (${traj.firstBounceVelocity[0]}, ${traj.firstBounceVelocity[1]})`
      : `(a) 1st hit: hits corner (1, 1)`;

    const summary: SummaryLine[] = [
      {
        text: `State: [(${fmtCoord(x0)}, ${fmtCoord(y0)}); (${pr.p}, ${pr.q})]`,
        color: pal.blue,
        size: 17.5,
        tag: 'folded',
      },
      {
        text: firstBounceLine,
        color: traj.firstBounceVelocity ? pal.gold : pal.red,
        size: 16.5,
        tag: 'first',
      },
      {
        text: `(b) Parity: ${traj.verticalBounces}V + ${traj.horizontalBounces}H = even (≠ 5)`,
        color: pal.violet,
        size: 16.5,
        divider: true,
        tag: 'parity',
      },
      {
        text:
          pr.q === 0
            ? `(c) Dist = (1−x)+1+x = 2 → T = ${fmtReturnTime(traj.gcdVal)}`
            : `(c) x-per 2/${pr.p}, y-per 2/${pr.q} → T = ${fmtReturnTime(traj.gcdVal)}`,
        color: pal.blue,
        size: 16.5,
        tag: 'time',
      },
      traj.hitCorner
        ? {
            text: `▲ Corner pocket after ${traj.bouncesBeforeCorner} bounces`,
            color: pal.red,
            size: 17,
            divider: true,
            tag: 'total',
            highlight: pal.red,
          }
        : {
            text:
              pr.q === 0
                ? `(d) Bounce number = 2 (pure horiz)`
                : `(d) Bounces = 2(${traj.reducedP}+${traj.reducedQ}) = ${traj.totalBounces}`,
            color: pal.green,
            size: 17.5,
            divider: true,
            tag: 'total',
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
      'CMI 2018 · PART B Q6',
      summary,
      hoverTag,
      16900
    );
  },
};

// =========================================================================
