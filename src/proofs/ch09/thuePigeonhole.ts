import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeThueGrid } from '../../engine/math/models/ch09';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughCurvedArrow,
  roughRoundRect,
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
          { text: `(x₀, y₀) = (${c1.x0}, ${c1.y0})`, tag: 'sumsq', tone: 'blue' },
          { text: `${c1.x0}² + (${c1.y0})² = ${c1.sumSq} = ${pr.p}`, tag: 'sumsq', tone: 'green' },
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
    const pillW = 86;
    const gap = 8;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - ((THUE_PRESETS.length * (pillW + gap)) - gap) / 2;
    THUE_PRESETS.forEach((item, idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = idx === pIdx;
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? pal.blueSoft : pal.cardBg,
        stroke: active ? pal.blue : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 21010 + idx * 17,
      });
      handLabel(ctx, `p=${item.p}, a=${item.a}`, bx + pillW / 2, pillY + 12, {
        size: 12,
        color: active ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `thue-preset-${idx}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setParam?.(idx),
      });
    });

    const M = grid.gridSize;
    const topSpace = pillY + 46;
    const maxBoard = Math.min(layout.leftW - 108, layout.safeBot - topSpace - 58, 300);
    const cell = maxBoard / M;
    const boardW = M * cell;
    const ox = layout.leftCx - boardW / 2 + 12;
    const oyBottom = topSpace + boardW + 18;

    const cellCenter = (x: number, y: number): [number, number] => [
      ox + (x + 0.5) * cell,
      oyBottom - (y + 0.5) * cell,
    ];

    const c1 = grid.collisions[0];
    const c2 = grid.collisions[1];
    const isC1 = (x: number, y: number) => c1 && ((c1.p1[0] === x && c1.p1[1] === y) || (c1.p2[0] === x && c1.p2[1] === y));
    const isC2 = (x: number, y: number) => c2 && ((c2.p1[0] === x && c2.p1[1] === y) || (c2.p2[0] === x && c2.p2[1] === y));

    handLabel(ctx, `Grid S = {0,…, ${grid.k}}² (${grid.totalCells} pigeons > ${pr.p} holes)`, ox + boardW / 2, oyBottom - boardW - 14, {
      size: 15,
      color: pal.blue,
      halo: pal.halo,
    });

    grid.cells.forEach((c, idx) => {
      const rx = ox + c.x * cell;
      const ry = oyBottom - (c.y + 1) * cell;
      const hit1 = stepIdx >= 2 && isC1(c.x, c.y);
      const hit2 = stepIdx >= 2 && isC2(c.x, c.y);

      const fill = hit1 ? pal.redSoft : hit2 ? pal.goldSoft : pal.cardBg;
      const stroke = hit1 ? pal.red : hit2 ? pal.gold : hoverTag === 'grid' ? pal.blue : pal.ghost;
      const dim = (hoverTag === 'coll1' && !hit1) || (hoverTag === 'coll2' && !hit2) || (hoverTag === 'sumsq' && !hit1);

      roughRoundRect(ctx, rx + 2, ry + 2, cell - 4, cell - 4, 6, {
        fill,
        stroke,
        lw: hit1 || hit2 ? 2.8 : 1.4,
        alpha: dim ? 0.25 : 1,
        seed: 21100 + idx * 17,
        doubleStroke: hit1,
      });

      if (hit1 || hit2) {
        hachureRect(ctx, rx + 4, ry + 4, cell - 8, cell - 8, {
          stroke: hit1 ? pal.red : pal.gold,
          gap: 9,
          alpha: dim ? 0.08 : 0.26,
          seed: 21200 + idx * 13,
        });
      }
    });

    for (let i = 0; i < M; i++) {
      handLabel(ctx, `${i}`, ox + (i + 0.5) * cell, oyBottom + 16, { size: 15, color: pal.blue });
      handLabel(ctx, `${i}`, ox - 14, oyBottom - (i + 0.5) * cell, { size: 15, color: pal.violet, align: 'right' });
    }
    handLabel(ctx, `x →`, ox + boardW + 22, oyBottom + 14, { size: 16, color: pal.blue });
    handLabel(ctx, `y ↑`, ox - 14, oyBottom - boardW - 10, { size: 16, color: pal.violet, align: 'right' });

    const trimEndpoints = (ax: number, ay: number, bx: number, by: number, pad: number): [number, number, number, number] => {
      const dx = bx - ax;
      const dy = by - ay;
      const len = Math.hypot(dx, dy) || 1;
      const ux = (dx / len) * pad;
      const uy = (dy / len) * pad;
      return [ax + ux, ay + uy, bx - ux, by - uy];
    };
    const arrowPad = Math.max(18, cell * 0.34);

    if (stepIdx >= 2 && c1) {
      const [rx1, ry1] = cellCenter(c1.p2[0], c1.p2[1]);
      const [rx2, ry2] = cellCenter(c1.p1[0], c1.p1[1]);
      const [x1, y1, x2, y2] = trimEndpoints(rx1, ry1, rx2, ry2, arrowPad);
      roughCurvedArrow(ctx, x1, y1, (x1 + x2) / 2 - 22, (y1 + y2) / 2 - 22, x2, y2, {
        stroke: pal.red,
        lw: hoverTag === 'coll1' || hoverTag === 'sumsq' ? 3.5 : 2.5,
        bothEnds: true,
        headSize: 8,
        progress: stepIdx === 2 ? prog : 1,
        alpha: hoverTag === 'coll2' ? 0.25 : 0.95,
        seed: 21500,
      });
    }
    if (stepIdx >= 2 && c2) {
      const [rx1, ry1] = cellCenter(c2.p2[0], c2.p2[1]);
      const [rx2, ry2] = cellCenter(c2.p1[0], c2.p1[1]);
      const [x1, y1, x2, y2] = trimEndpoints(rx1, ry1, rx2, ry2, arrowPad);
      roughCurvedArrow(ctx, x1, y1, (x1 + x2) / 2 + 22, (y1 + y2) / 2 + 22, x2, y2, {
        stroke: pal.gold,
        lw: hoverTag === 'coll2' ? 3.5 : 2.2,
        bothEnds: true,
        headSize: 8,
        dash: [5, 4],
        progress: stepIdx === 2 ? prog : 1,
        alpha: hoverTag === 'coll1' || hoverTag === 'sumsq' ? 0.22 : 0.9,
        seed: 21550,
      });
    }

    grid.cells.forEach((c, idx) => {
      const rx = ox + c.x * cell;
      const ry = oyBottom - (c.y + 1) * cell;
      const hit1 = stepIdx >= 2 && isC1(c.x, c.y);
      const hit2 = stepIdx >= 2 && isC2(c.x, c.y);
      const dim = (hoverTag === 'coll1' && !hit1) || (hoverTag === 'coll2' && !hit2) || (hoverTag === 'sumsq' && !hit1);
      const revealCell = stepIdx === 0 ? false : stepIdx === 1 ? idx < prog * grid.cells.length : true;
      if (revealCell) {
        handLabel(ctx, `${c.r}`, rx + cell / 2, ry + cell / 2 + 1, {
          size: clamp(cell * 0.42, 15, 24),
          color: hit1 ? pal.red : hit2 ? pal.gold : pal.ink,
          halo: pal.halo,
          alpha: dim ? 0.3 : 1,
        });
      } else {
        handLabel(ctx, `(${c.x},${c.y})`, rx + cell / 2, ry + cell / 2 + 1, {
          size: clamp(cell * 0.24, 10, 14),
          color: pal.muted,
        });
      }
    });

    if (stepIdx >= 3 && c1) {
      handLabel(
        ctx,
        `Δ = (${c1.x0}, ${c1.y0})  ⇒  ${c1.x0}² + (${c1.y0})² = ${c1.sumSq} = ${pr.p}`,
        ox + boardW / 2,
        Math.min(layout.safeBot - 14, oyBottom + 38),
        { size: 18, color: pal.green, halo: pal.halo, alpha: prog }
      );
    }

    const summary: SummaryLine[] = [
      { text: `p = ${pr.p},  a = ${pr.a} (${pr.a}² ≡ −1)`, color: pal.blue, size: 19, tag: 'map' },
      { text: `k = ⌊√${pr.p}⌋ = ${grid.k}, |S| = ${grid.totalCells} > ${pr.p}`, color: pal.ink, size: 18, tag: 'grid' },
      { text: `Map: (x,y) ↦ (${pr.a}x − y) mod ${pr.p}`, color: pal.violet, size: 18, tag: 'map' },
      ...(c1 ? [{ text: `Hit 1 (r=${c1.r}): (${c1.p1[0]},${c1.p1[1]})−(${c1.p2[0]},${c1.p2[1]})=(${c1.x0},${c1.y0})`, color: pal.red, size: 16, divider: true, tag: 'coll1' }] : []),
      ...(c2 ? [{ text: `Hit 2 (r=${c2.r}): (${c2.p1[0]},${c2.p1[1]})−(${c2.p2[0]},${c2.p2[1]})=(${c2.x0},${c2.y0})`, color: pal.gold, size: 16, tag: 'coll2' }] : []),
      ...(c1 ? [{ text: `0 < ${c1.x0}²+(${c1.y0})² < 2·${pr.p} ⇒ = ${pr.p}`, color: pal.green, size: 18, divider: true, tag: 'sumsq', highlight: stepIdx === 3 ? pal.green : undefined }] : []),
    ];

    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'THUE PIGEONHOLE', summary, hoverTag, 21900);
  },
};
