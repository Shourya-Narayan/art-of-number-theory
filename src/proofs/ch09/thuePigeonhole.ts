import { computeGridLayout, drawCellGrid, drawLegendRow, drawPillBar } from '../../engine/canvasUi';
import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeThueGrid } from '../../engine/math/models/ch09';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughCurvedArrow,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 9: Lem 9.17 (Fig 9.5): Thue's Pigeonhole Grid {0, …, k}²
// =========================================================================
const THUE_PRESETS: Array<{ p: number; a: number }> = [
  { p: 13, a: 5 },
  { p: 5, a: 2 },
  { p: 17, a: 4 },
  { p: 29, a: 12 },
];

const fmtSigned = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : `${n}`);
const fmtSq = (n: number): string => (n < 0 ? `(−${Math.abs(n)})²` : `${n}²`);

export const thuePigeonholeProof: ProofModule = {
  id: 'thue-pigeonhole',
  chapter: 9,
  badge: 'Lem 9.17',
  title: "Thue's Pigeonhole Grid",
  stage: 'Thm',
  hint: 'Switch prime p ≡ 1 (mod 4) with a² ≡ −1 (pills or slider) to find collisions solving x₀² + y₀² = p',
  slider: {
    label: 'Prime (p, a)',
    min: 0,
    max: THUE_PRESETS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => {
      const pr = THUE_PRESETS[clamp(Math.round(v), 0, THUE_PRESETS.length - 1)];
      return `p = ${pr.p}, a = ${pr.a} (${pr.a}² ≡ −1)`;
    },
  },
  steps: [
    {
      label: '1 · (k+1)×(k+1) Grid',
      duration: 2300,
      chips: (idx) => {
        const pr = THUE_PRESETS[clamp(Math.round(idx), 0, THUE_PRESETS.length - 1)];
        const g = computeThueGrid(pr.p, pr.a);
        return [
          { text: `k = ⌊√${pr.p}⌋ = ${g.k}`, tag: 'grid', tone: 'blue' },
          { text: `|S| = ${g.gridSize}² = ${g.totalCells} > ${pr.p}`, tag: 'grid', tone: 'green' },
        ];
      },
    },
    {
      label: '2 · Map (ax − y) mod p',
      duration: 2600,
      chips: (idx) => {
        const pr = THUE_PRESETS[clamp(Math.round(idx), 0, THUE_PRESETS.length - 1)];
        return [
          { text: `r(x,y) = (${pr.a}x − y) mod ${pr.p}`, tag: 'map', tone: 'violet' },
          { text: `Only ${pr.p} residues mod ${pr.p}`, tag: 'map', tone: 'ink' },
        ];
      },
    },
    {
      label: '3 · Pigeonhole Collisions',
      duration: 2700,
      chips: (idx) => {
        const pr = THUE_PRESETS[clamp(Math.round(idx), 0, THUE_PRESETS.length - 1)];
        const g = computeThueGrid(pr.p, pr.a);
        const c1 = g.collisions[0];
        const c2 = g.collisions[1];
        return [
          { text: `r=${c1.r}: (${c1.p1[0]},${c1.p1[1]}) ↔ (${c1.p2[0]},${c1.p2[1]})`, tag: 'coll1', tone: 'red' },
          ...(c2 ? [{ text: `r=${c2.r}: (${c2.p1[0]},${c2.p1[1]}) ↔ (${c2.p2[0]},${c2.p2[1]})`, tag: 'coll2', tone: 'gold' as const }] : []),
        ];
      },
    },
    {
      label: '4 · Extract x₀² + y₀² = p',
      duration: 2900,
      isResult: true,
      chips: (idx) => {
        const pr = THUE_PRESETS[clamp(Math.round(idx), 0, THUE_PRESETS.length - 1)];
        const g = computeThueGrid(pr.p, pr.a);
        const c1 = g.collisions[0];
        return [
          { text: `(x₀, y₀) = (${fmtSigned(c1.x0)}, ${fmtSigned(c1.y0)})`, tag: 'sumsq', tone: 'blue' },
          { text: `${fmtSq(c1.x0)} + ${fmtSq(c1.y0)} = ${pr.p}`, tag: 'sumsq', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const pIdx = clamp(Math.round(param), 0, THUE_PRESETS.length - 1);
    const pr = THUE_PRESETS[pIdx];
    const grid = computeThueGrid(pr.p, pr.a);
    const prog = easeOutCubic(t);

    // Quick prime pills
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      THUE_PRESETS.map((item, idx) => ({
        id: `thue-preset-${idx}`,
        label: `p=${item.p}, a=${item.a}`,
        active: idx === pIdx,
        tone: 'blue',
        onClick: () => setParam?.(idx),
      })),
      registerRegion,
      { pillW: 86, gap: 8, fontSize: 12, seedBase: 21010 }
    );

    const M = grid.gridSize;
    const compact = layout.leftW < 340;
    const cellGrid = computeGridLayout(layout, M, M, {
      topY: pillBot + 28,
      bottomPad: 60,
      sidePad: compact ? 28 : 48,
      maxCellW: Math.floor(300 / M),
      maxCellH: Math.floor(300 / M),
      minCellW: 16,
      minCellH: 16,
      square: true,
      gapX: 0,
      gapY: 0,
      centerShiftX: 10,
    });
    const cell = cellGrid.cellW;
    const boardW = cellGrid.totalW;
    const ox = cellGrid.gx;
    const oyTop = cellGrid.gy;
    const oyBottom = cellGrid.gy + cellGrid.totalH;

    const cellCenter = (x: number, y: number): [number, number] => cellGrid.cellCenter(M - 1 - y, x);

    const c1 = grid.collisions[0];
    const c2 = grid.collisions[1];
    const isC1 = (x: number, y: number) => c1 && ((c1.p1[0] === x && c1.p1[1] === y) || (c1.p2[0] === x && c1.p2[1] === y));
    const isC2 = (x: number, y: number) => c2 && ((c2.p1[0] === x && c2.p1[1] === y) || (c2.p2[0] === x && c2.p2[1] === y));

    handLabel(ctx, `Grid S = {0,…, ${grid.k}}² (${grid.totalCells} pigeons > ${pr.p} holes)`, ox + boardW / 2, oyTop - 16, {
      size: compact ? 11 : 15,
      color: pal.blue,
      halo: pal.halo,
    });

    drawCellGrid(
      ctx,
      pal,
      cellGrid,
      grid.cells.map((c) => {
        const hit1 = stepIdx >= 2 && isC1(c.x, c.y);
        const hit2 = stepIdx >= 2 && isC2(c.x, c.y);
        const dim = (hoverTag === 'coll1' && !hit1) || (hoverTag === 'coll2' && !hit2) || (hoverTag === 'sumsq' && !hit1);
        return {
          id: `thue-cell-${c.x}-${c.y}`,
          row: M - 1 - c.y,
          col: c.x,
          label: '',
          fill: hit1 ? pal.redSoft : hit2 ? pal.goldSoft : pal.cardBg,
          stroke: hit1 ? pal.red : hit2 ? pal.gold : hoverTag === 'grid' ? pal.blue : pal.ghost,
          lw: hit1 || hit2 ? 2.8 : 1.4,
          alpha: dim ? 0.25 : 1,
        };
      }),
      registerRegion,
      { inset: 2, radius: 6, seedBase: 21100 }
    );

    grid.cells.forEach((c, idx) => {
      const hit1 = stepIdx >= 2 && isC1(c.x, c.y);
      const hit2 = stepIdx >= 2 && isC2(c.x, c.y);
      if (hit1 || hit2) {
        const rx = ox + c.x * cell;
        const ry = oyBottom - (c.y + 1) * cell;
        const dim = (hoverTag === 'coll1' && !hit1) || (hoverTag === 'coll2' && !hit2) || (hoverTag === 'sumsq' && !hit1);
        hachureRect(ctx, rx + 4, ry + 4, Math.max(0, cell - 8), Math.max(0, cell - 8), {
          stroke: hit1 ? pal.red : pal.gold,
          gap: 9,
          alpha: dim ? 0.08 : 0.26,
          seed: 21200 + idx * 13,
        });
      }
    });

    for (let i = 0; i < M; i++) {
      handLabel(ctx, `${i}`, ox + (i + 0.5) * cell, oyBottom + 15, { size: compact ? 12 : 15, color: pal.blue });
      handLabel(ctx, `${i}`, ox - 12, oyBottom - (i + 0.5) * cell, {
        size: compact ? 12 : 15,
        color: pal.violet,
        align: 'right',
      });
    }
    handLabel(ctx, `x →`, ox + boardW + (compact ? 14 : 22), oyBottom + 14, {
      size: compact ? 13 : 16,
      color: pal.blue,
    });
    handLabel(ctx, `y ↑`, ox - 12, oyTop - 10, {
      size: compact ? 13 : 16,
      color: pal.violet,
      align: 'right',
    });

    const trimEndpoints = (ax: number, ay: number, bx: number, by: number, pad: number): [number, number, number, number] => {
      const dx = bx - ax;
      const dy = by - ay;
      const len = Math.hypot(dx, dy) || 1;
      const ux = (dx / len) * pad;
      const uy = (dy / len) * pad;
      return [ax + ux, ay + uy, bx - ux, by - uy];
    };
    const arrowPad = Math.max(12, cell * 0.34);

    if (stepIdx >= 2 && c1) {
      const [rx1, ry1] = cellCenter(c1.p2[0], c1.p2[1]);
      const [rx2, ry2] = cellCenter(c1.p1[0], c1.p1[1]);
      const [x1, y1, x2, y2] = trimEndpoints(rx1, ry1, rx2, ry2, arrowPad);
      roughCurvedArrow(ctx, x1, y1, (x1 + x2) / 2 + 16, (y1 + y2) / 2 + 24, x2, y2, {
        stroke: pal.red,
        lw: hoverTag === 'coll1' || hoverTag === 'sumsq' ? 3.4 : 2.3,
        bothEnds: true,
        headSize: 8,
        progress: stepIdx === 2 ? prog : 1,
        alpha: hoverTag === 'coll2' ? 0.22 : 0.84,
        seed: 21500,
      });
    }
    if (stepIdx >= 2 && c2) {
      const [rx1, ry1] = cellCenter(c2.p2[0], c2.p2[1]);
      const [rx2, ry2] = cellCenter(c2.p1[0], c2.p1[1]);
      const [x1, y1, x2, y2] = trimEndpoints(rx1, ry1, rx2, ry2, arrowPad);
      roughCurvedArrow(ctx, x1, y1, (x1 + x2) / 2 - 14, (y1 + y2) / 2 - 12, x2, y2, {
        stroke: pal.gold,
        lw: hoverTag === 'coll2' ? 3.4 : 2.1,
        bothEnds: true,
        headSize: 8,
        dash: [5, 4],
        progress: stepIdx === 2 ? prog : 1,
        alpha: hoverTag === 'coll1' || hoverTag === 'sumsq' ? 0.2 : 0.82,
        seed: 21550,
      });
    }

    grid.cells.forEach((c, idx) => {
      const [cx, cy] = cellCenter(c.x, c.y);
      const hit1 = stepIdx >= 2 && isC1(c.x, c.y);
      const hit2 = stepIdx >= 2 && isC2(c.x, c.y);
      const dim = (hoverTag === 'coll1' && !hit1) || (hoverTag === 'coll2' && !hit2) || (hoverTag === 'sumsq' && !hit1);
      const revealCell = stepIdx === 0 ? false : stepIdx === 1 ? idx < prog * grid.cells.length : true;
      if (revealCell) {
        if (stepIdx >= 2 && !hit1 && !hit2) {
          ctx.save();
          ctx.globalAlpha = dim ? 0.5 : 0.92;
          ctx.fillStyle = pal.cardBg;
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(9, cell * 0.24), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        handLabel(ctx, `${c.r}`, cx, cy + 1, {
          size: clamp(cell * 0.42, 12, 24),
          color: hit1 ? pal.red : hit2 ? pal.gold : pal.ink,
          halo: pal.halo,
          alpha: dim ? 0.3 : 1,
        });
      } else {
        handLabel(ctx, `(${c.x},${c.y})`, cx, cy + 1, {
          size: clamp(cell * 0.24, 9, 14),
          color: pal.muted,
        });
      }
    });

    if (stepIdx >= 3 && c1) {
      handLabel(
        ctx,
        `Δ = (${fmtSigned(c1.x0)}, ${fmtSigned(c1.y0)})  ⇒  ${fmtSq(c1.x0)} + ${fmtSq(c1.y0)} = ${pr.p}`,
        ox + boardW / 2,
        Math.min(layout.safeBot - 14, oyBottom + 36),
        { size: compact ? 13 : 18, color: pal.green, halo: pal.halo, alpha: prog }
      );
    }

    if (stepIdx >= 2 && c1 && (stepIdx === 2 || layout.safeBot - oyBottom >= 70)) {
      drawLegendRow(
        ctx,
        pal,
        [
          { label: `Collision 1 (r=${c1.r})`, tone: 'red', swatch: 'box' },
          ...(c2 ? [{ label: `Collision 2 (r=${c2.r})`, tone: 'gold' as const, swatch: 'box' as const }] : []),
        ],
        layout.leftCx,
        stepIdx === 2 ? Math.min(layout.safeBot - 14, oyBottom + 36) : layout.safeBot - 14,
        { fontSize: compact ? 10 : 12, swatchSize: 4, maxWidth: layout.leftW - 24, seedBase: 21800 }
      );
    }

    const summary: SummaryLine[] = [
      { text: `p = ${pr.p},  a = ${pr.a} (${pr.a}² ≡ −1)`, color: pal.blue, size: 19, tag: 'map' },
      { text: `k = ⌊√${pr.p}⌋ = ${grid.k}, |S| = ${grid.totalCells} > ${pr.p}`, color: pal.ink, size: 18, tag: 'grid' },
      { text: `Map: (x,y) ↦ (${pr.a}x − y) mod ${pr.p}`, color: pal.violet, size: 18, tag: 'map' },
      ...(c1 ? [{ text: `Hit 1 (r=${c1.r}): (${c1.p1[0]},${c1.p1[1]})−(${c1.p2[0]},${c1.p2[1]})=(${fmtSigned(c1.x0)},${fmtSigned(c1.y0)})`, color: pal.red, size: 16, divider: true, tag: 'coll1' }] : []),
      ...(c2 ? [{ text: `Hit 2 (r=${c2.r}): (${c2.p1[0]},${c2.p1[1]})−(${c2.p2[0]},${c2.p2[1]})=(${fmtSigned(c2.x0)},${fmtSigned(c2.y0)})`, color: pal.gold, size: 16, tag: 'coll2' }] : []),
      ...(c1 ? [{ text: `0 < ${fmtSq(c1.x0)}+${fmtSq(c1.y0)} < 2·${pr.p} ⇒ x₀²+y₀² = ${pr.p}`, color: pal.green, size: 17, divider: true, tag: 'sumsq', highlight: stepIdx === 3 ? pal.green : undefined }] : []),
    ];

    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'THUE PIGEONHOLE', summary, hoverTag, 21900);
  },
};
