import { clamp, easeOutCubic, lerp } from '../../engine/math/core';
import { gcd } from '../../engine/math/numberTheory';
import { computeLinearDiophantineLattice } from '../../engine/math/models/ch01';
import {
  dotPoint,
  dragHandle,
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

const DIO_MODES: Array<{ id: number; a: number; b: number; label: string }> = [
  { id: 0, a: 3, b: 5, label: '3x+5y=c (d=1)' },
  { id: 1, a: 6, b: 9, label: '6x+9y=c (d=3)' },
  { id: 2, a: 4, b: 7, label: '4x+7y=c (d=1)' },
];

function getDioCoefs(extra?: Record<string, number>): { id: number; a: number; b: number } {
  const idx = clamp(Math.round(extra?.eqMode ?? 0), 0, DIO_MODES.length - 1);
  return DIO_MODES[idx];
}

// 15. Ch. 1: Thm 1.12 (Fig 1.2): Linear Diophantine Lattice 3x + 5y = c
// =========================================================================
export const linearDiophantineProof: ProofModule = {
  id: 'linear-diophantine',
  chapter: 1,
  badge: 'Thm 1.12',
  title: 'Linear Diophantine Lattice',
  stage: 'L1',
  hint: 'Drag line handle, slide c, or switch equation preset',
  slider: {
    label: 'Target c',
    min: 15,
    max: 58,
    step: 1,
    defaultValue: 43,
    formatValue: (v, extra) => {
      const { a, b } = getDioCoefs(extra);
      return `${a}x + ${b}y = ${Math.round(v)}`;
    },
  },
  defaultExtra: { eqMode: 0 },
  steps: [
    {
      label: '1 · Solvability d | c',
      duration: 2300,
      chips: (c, extra) => {
        const cv = clamp(Math.round(c), 15, 58);
        const { a, b } = getDioCoefs(extra);
        const d = gcd(a, b);
        const ok = cv % d === 0;
        return [
          { text: `${a}x + ${b}y = ${cv}`, tag: 'line', tone: 'blue' },
          { text: ok ? `gcd(${a},${b}) = ${d} | ${cv} ✓` : `gcd(${a},${b}) = ${d} ∤ ${cv} ✗`, tag: 'line', tone: ok ? 'green' : 'red' },
        ];
      },
    },
    {
      label: '2 · Step Vector (+b/d, −a/d)',
      duration: 2600,
      chips: (c, extra) => {
        const { a, b } = getDioCoefs(extra);
        const lat = computeLinearDiophantineLattice(a, b, clamp(Math.round(c), 15, 58));
        if (!lat.solvable) {
          return [{ text: `No integer lattice points (d ∤ c)`, tag: 'line', tone: 'red' }];
        }
        return [
          { text: `x₀ = ${lat.x0}, y₀ = ${lat.y0}`, tag: 'base', tone: 'gold' },
          { text: `v = (+b/d, −a/d) = (+${lat.dx}, ${lat.dy})`, tag: 'step', tone: 'violet' },
        ];
      },
    },
    {
      label: '3 · Nonnegative Quadrant',
      duration: 2700,
      chips: (c, extra) => {
        const { a, b } = getDioCoefs(extra);
        const lat = computeLinearDiophantineLattice(a, b, clamp(Math.round(c), 15, 58));
        if (!lat.solvable) {
          return [{ text: `0 solutions in ℤ²`, tag: 'nonneg', tone: 'red' }];
        }
        return [
          { text: `x ≥ 0, y ≥ 0`, tag: 'quad', tone: 'green' },
          {
            text: lat.nonnegSolutions.length > 0 ? lat.nonnegSolutions.map(([x, y]) => `(${x},${y})`).join(', ') : 'none',
            tag: 'nonneg',
            tone: 'green',
          },
        ];
      },
    },
    {
      label: '4 · Count N≥₀ Formula',
      duration: 2800,
      isResult: true,
      chips: (c, extra) => {
        const cv = clamp(Math.round(c), 15, 58);
        const { a, b } = getDioCoefs(extra);
        const lat = computeLinearDiophantineLattice(a, b, cv);
        if (!lat.solvable) {
          return [
            { text: `d = ${lat.d} ∤ ${cv} ⇒ N≥₀ = 0`, tag: 'count', tone: 'red' },
            { text: `□`, tone: 'red' },
          ];
        }
        const cp = cv / lat.d;
        const prod = (a / lat.d) * (b / lat.d);
        return [
          { text: `L = c'/(a'b') = ${cp}/${prod} = ${lat.intervalLen.toFixed(2)}`, tag: 'count', tone: 'gold' },
          {
            text: `N≥₀ = ${lat.nonnegSolutions.length} ∈ {${lat.floorLen}, ${lat.floorLen + 1}}`,
            tag: 'count',
            tone: 'green',
          },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerHandle, registerRegion, setExtra }) => {
    const c = clamp(Math.round(param), 15, 58);
    const { id: activeModeId, a: aCoef, b: bCoef } = getDioCoefs(extra);
    const lat = computeLinearDiophantineLattice(aCoef, bCoef, c);
    const prog = easeOutCubic(t);

    // Fixed coordinate frame x ∈ [-6, 22], y ∈ [-3, 14] so c ∈ [15..58] fits cleanly
    const xMin = -6;
    const xMax = 22;
    const yMin = -3;
    const yMax = 14;
    const plotW = Math.min(layout.leftW - 76, 510);
    const plotH = Math.min(layout.safeH - 84, 340);
    const px0 = layout.leftCx - plotW / 2 + 12;
    const py0 = layout.leftCy - plotH / 2 + 6;

    const toXY = (x: number, y: number): [number, number] => [
      px0 + ((x - xMin) / (xMax - xMin)) * plotW,
      py0 + ((yMax - y) / (yMax - yMin)) * plotH,
    ];

    const [ox, oy] = toXY(0, 0);
    const [xRight] = toXY(xMax, 0);
    const [, yTop] = toXY(0, yMax);

    // Subtle integer grid
    for (let gx = -4; gx <= 20; gx += 4) {
      const [sx] = toXY(gx, 0);
      roughLine(ctx, sx, py0, sx, py0 + plotH, {
        stroke: pal.ghost,
        lw: 0.9,
        dash: [3, 5],
        alpha: 0.55,
        seed: 15000 + gx * 7,
      });
    }
    for (let gy = -2; gy <= 12; gy += 2) {
      const [, sy] = toXY(0, gy);
      roughLine(ctx, px0, sy, px0 + plotW, sy, {
        stroke: pal.ghost,
        lw: 0.9,
        dash: [3, 5],
        alpha: 0.55,
        seed: 15100 + gy * 7,
      });
    }

    // Shaded Nonnegative Quadrant (x >= 0, y >= 0)
    if (stepIdx >= 2) {
      const qAlpha = stepIdx === 2 ? prog : 1;
      const quadSpot = hoverTag === 'quad' || hoverTag === 'nonneg' || hoverTag === 'count';
      const qw = xRight - ox;
      const qh = oy - yTop;
      roughRoundRect(ctx, ox, yTop, qw, qh, 4, {
        fill: pal.greenSoft,
        stroke: pal.green,
        lw: quadSpot ? 2.6 : 1.4,
        dash: [6, 4],
        alpha: (quadSpot ? 0.9 : 0.6) * qAlpha,
        seed: 15200,
      });
      hachureRect(ctx, ox + 2, yTop + 2, qw - 4, qh - 4, {
        stroke: pal.green,
        gap: 15,
        alpha: (quadSpot ? 0.28 : 0.14) * qAlpha,
        seed: 15210,
      });
      handLabel(ctx, `Nonnegative Quadrant (x ≥ 0, y ≥ 0)`, ox + qw - 10, yTop + 18, {
        size: 16,
        color: pal.green,
        halo: pal.halo,
        align: 'right',
        alpha: qAlpha,
      });
    }

    // Coordinate Axes
    roughArrow(ctx, px0 - 6, oy, xRight + 10, oy, { stroke: pal.ink, lw: 2.1, headSize: 8, seed: 15250 });
    roughArrow(ctx, ox, py0 + plotH + 6, ox, yTop - 10, { stroke: pal.ink, lw: 2.1, headSize: 8, seed: 15260 });
    handLabel(ctx, `x`, xRight + 18, oy, { size: 19, color: pal.ink });
    handLabel(ctx, `y`, ox, yTop - 18, { size: 19, color: pal.ink });

    // Axis ticks
    for (let gx = -4; gx <= 20; gx += 4) {
      if (gx === 0) continue;
      const [sx] = toXY(gx, 0);
      handLabel(ctx, `${gx}`, sx, oy + 16, { size: 14, color: pal.muted, halo: pal.halo });
    }
    for (let gy = 2; gy <= 12; gy += 2) {
      const [, sy] = toXY(0, gy);
      handLabel(ctx, `${gy}`, ox - 14, sy, { size: 14, color: pal.muted, halo: pal.halo, align: 'right' });
    }

    // Clickable equation mode toggle pills: (3,5) vs (6,9) vs (4,7)
    const pillW = 108;
    const pillH = 24;
    const pillY = Math.max(layout.safeTop + 2, py0 - 30);
    DIO_MODES.forEach((m, idx) => {
      const bx = px0 + idx * (pillW + 8);
      const active = activeModeId === m.id;
      roughRoundRect(ctx, bx, pillY, pillW, pillH, 8, {
        fill: active ? pal.blueSoft : pal.cardBg,
        stroke: active ? pal.blue : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 15080 + idx * 17,
      });
      handLabel(ctx, m.label, bx + pillW / 2, pillY + pillH / 2, {
        size: 12.5,
        color: active ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `dio-mode-${m.id}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setExtra?.('eqMode', m.id),
      });
    });

    // Clip line aCoef*x + bCoef*y = c to viewport
    const xL = Math.max(xMin, (c - bCoef * yMax) / aCoef);
    const xR = Math.min(xMax, (c - bCoef * yMin) / aCoef);
    const yL = (c - aCoef * xL) / bCoef;
    const yR = (c - aCoef * xR) / bCoef;
    const [lx1, ly1] = toXY(xL, yL);
    const [lx2, ly2] = toXY(xR, yR);
    const lineSpot = hoverTag === 'line';
    const exLine = lerp(lx1, lx2, stepIdx === 0 ? prog : 1);
    const eyLine = lerp(ly1, ly2, stepIdx === 0 ? prog : 1);
    roughLine(ctx, lx1, ly1, exLine, eyLine, {
      stroke: lat.solvable ? pal.blue : pal.red,
      lw: lineSpot ? 3.8 : 2.6,
      dash: lat.solvable ? undefined : [7, 5],
      alpha: hoverTag && !lineSpot && hoverTag !== 'base' ? 0.45 : 0.95,
      seed: 15300,
    });
    if (!lat.solvable) {
      handLabel(ctx, `d = ${lat.d} ∤ ${c}: line avoids ALL integer lattice points!`, (lx1 + lx2) / 2, (ly1 + ly2) / 2 - 18, {
        size: 16,
        color: pal.red,
        halo: pal.halo,
      });
    }

    // Step vectors v = (+5, -3) shown as right-angled dashed hops between consecutive lattice points
    if (stepIdx >= 1) {
      const stepSpot = hoverTag === 'step';
      const pts = lat.latticePoints.filter((pt) => pt.x >= xMin - 0.5 && pt.x <= xMax + 0.5 && pt.y >= yMin - 0.5 && pt.y <= yMax + 0.5);
      const totalHops = Math.max(1, pts.length - 1);
      const hopProg = stepIdx === 1 ? prog * totalHops : totalHops;

      for (let i = 0; i < pts.length - 1; i++) {
        const localP = clamp(hopProg - i, 0, 1);
        if (localP <= 0.02) continue;
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const [sx1, sy1] = toXY(p1.x, p1.y);
        const [, sy2] = toXY(p2.x, p2.y);
        const [mx] = toXY(p2.x, p1.y); // right-angle corner: Δx=+5 then Δy=-3

        roughLine(ctx, sx1, sy1, lerp(sx1, mx, localP), sy1, {
          stroke: pal.violet,
          lw: stepSpot ? 2.8 : 1.7,
          dash: [5, 4],
          alpha: (hoverTag && !stepSpot ? 0.3 : 0.85),
          seed: 15400 + i * 29,
        });
        roughArrow(ctx, mx, sy1, mx, lerp(sy1, sy2, localP), {
          stroke: pal.violet,
          lw: stepSpot ? 2.8 : 1.7,
          dash: [5, 4],
          headSize: 7,
          alpha: (hoverTag && !stepSpot ? 0.3 : 0.85),
          seed: 15450 + i * 29,
        });

        // Label one clean canonical hop (+5, -3)
        if (i === 1 && localP > 0.7) {
          handLabel(ctx, `Δx = +${lat.dx}`, (sx1 + mx) / 2, sy1 - 12, {
            size: 15,
            color: pal.violet,
            halo: pal.halo,
          });
          handLabel(ctx, `Δy = ${lat.dy}`, mx + 26, (sy1 + sy2) / 2, {
            size: 15,
            color: pal.violet,
            halo: pal.halo,
          });
        }
      }
    }

    // Plot integer lattice points along 3x + 5y = c
    if (stepIdx >= 1) {
      const pts = lat.latticePoints;
      pts.forEach((pt, idx) => {
        if (pt.x < xMin - 0.5 || pt.x > xMax + 0.5 || pt.y < yMin - 0.5 || pt.y > yMax + 0.5) return;
        const [sx, sy] = toXY(pt.x, pt.y);
        const isBase = pt.t === 0;
        const fill = pt.nonneg
          ? isBase && stepIdx === 1
            ? pal.gold
            : pal.green
          : pal.red;
        const dim =
          (hoverTag === 'nonneg' && !pt.nonneg) ||
          (hoverTag === 'base' && !isBase);

        ctx.save();
        ctx.globalAlpha = dim ? 0.25 : 1;
        dotPoint(ctx, sx, sy, pt.nonneg ? 7.2 : 5.5, fill, pal.bg, 2);
        const dyOff = pt.nonneg ? (idx % 2 === 0 ? -18 : 19) : -16;
        const dxOff = pt.x < 0 ? 16 : 20;
        const ptLabel = stepIdx >= 2 && pt.nonneg ? `(${pt.x},${pt.y}) t=${pt.t}` : `(${pt.x},${pt.y})`;
        handLabel(ctx, ptLabel, sx + dxOff, sy + dyOff, {
          size: pt.nonneg ? 15.5 : 13.5,
          color: fill,
          halo: pal.halo,
        });
        ctx.restore();
      });
    }

    // Visual 1D t-parameter interval [-x0/b', y0/a'] bar in Step 2/3
    if (stepIdx >= 2 && lat.solvable) {
      const barY = py0 + plotH + 22;
      const barX0 = px0 + 62;
      const barW = Math.max(180, plotW - 92);
      const ap = aCoef / lat.d;
      const bp = bCoef / lat.d;
      const tLow = -lat.x0 / bp;
      const tHigh = lat.y0 / ap;
      const tSpanMin = -0.8;
      const tSpanMax = Math.max(2.6, Math.ceil(tHigh + 0.6));
      const toT = (tv: number) => barX0 + ((tv - tSpanMin) / (tSpanMax - tSpanMin)) * barW;

      handLabel(ctx, `t-window:`, px0 + 54, barY, { size: 13.5, color: pal.muted, align: 'right' });
      roughLine(ctx, barX0, barY, barX0 + barW, barY, { stroke: pal.ghost, lw: 1.8, seed: 15810 });
      const lxA = toT(tLow);
      const lxB = toT(tHigh);
      roughRoundRect(ctx, lxA, barY - 6, Math.max(4, lxB - lxA), 12, 4, {
        fill: pal.greenSoft,
        stroke: pal.green,
        lw: hoverTag === 'count' ? 2.6 : 1.7,
        seed: 15820,
      });
      for (let ti = 0; ti <= Math.ceil(tSpanMax); ti++) {
        const tx = toT(ti);
        const inside = ti >= tLow - 1e-9 && ti <= tHigh + 1e-9;
        dotPoint(ctx, tx, barY, inside ? 4.8 : 3.2, inside ? pal.green : pal.ghost, pal.bg, 1.3);
        handLabel(ctx, `${ti}`, tx, barY + 14, { size: 12, color: inside ? pal.green : pal.muted });
      }
    }

    // Draggable handle on the x-intercept / mid-segment to slide c directly
    const midX = c / (2 * aCoef);
    const midY = c / (2 * bCoef);
    const [hx, hy] = toXY(midX, midY);
    dragHandle(ctx, hx, hy, pal);
    handLabel(ctx, `c=${c}`, hx - 22, hy + 18, {
      size: 14,
      color: pal.accent,
      halo: pal.halo,
    });
    registerHandle({
      id: 'diophantine-c',
      x: hx,
      y: hy,
      radius: 18,
      onDrag: (nx, ny, _lay, setParam) => {
        const ux = xMin + ((nx - px0) / plotW) * (xMax - xMin);
        const uy = yMax - ((ny - py0) / plotH) * (yMax - yMin);
        const nextC = clamp(Math.round(aCoef * ux + bCoef * uy), 15, 58);
        setParam(nextC);
      },
    });

    const summary: SummaryLine[] = lat.solvable
      ? [
          { text: `Line: ${aCoef}x + ${bCoef}y = ${c}`, color: pal.blue, tag: 'line' },
          { text: `d = ${lat.d} | ${c} ⇒ (${aCoef / lat.d})x + (${bCoef / lat.d})y = ${c / lat.d}`, color: pal.ink, size: 17, tag: 'line' },
          { text: `Base: (x₀, y₀) = (${lat.x0}, ${lat.y0})`, color: pal.gold, tag: 'base' },
          { text: `Family: (${lat.x0}+${lat.dx}t, ${lat.y0}${lat.dy}t)`, color: pal.violet, size: 18, tag: 'step' },
          {
            text: `Nonneg: ${lat.nonnegSolutions.length ? lat.nonnegSolutions.map(([x, y]) => `(${x},${y})`).join(' ') : 'none'}`,
            color: pal.green,
            size: 17,
            divider: true,
            tag: 'nonneg',
          },
          {
            text: `N≥₀ = ${lat.nonnegSolutions.length} ∈ {${lat.floorLen}, ${lat.floorLen + 1}}`,
            color: pal.green,
            divider: true,
            tag: 'count',
            highlight: stepIdx === 3 ? pal.green : undefined,
          },
        ]
      : [
          { text: `Line: ${aCoef}x + ${bCoef}y = ${c}`, color: pal.red, tag: 'line' },
          { text: `d = gcd(${aCoef}, ${bCoef}) = ${lat.d}`, color: pal.gold, tag: 'line' },
          { text: `${lat.d} ∤ ${c} (${c} ≡ ${c % lat.d} mod ${lat.d})`, color: pal.red, size: 18, divider: true, tag: 'line' },
          { text: `LHS always divisible by ${lat.d}`, color: pal.muted, size: 17, tag: 'line' },
          { text: `Zero integer solutions!`, color: pal.red, divider: true, tag: 'count', highlight: pal.red },
        ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'DIOPHANTINE LATTICE',
      summary,
      hoverTag,
      15900
    );
  },
};
