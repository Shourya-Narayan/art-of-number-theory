import {
  clamp,
  computeEisensteinQR,
  computePrimitiveRootCycle,
  computeThueGrid,
  easeOutCubic,
} from '../engine/mathUtils';
import {
  dotPoint,
  drawSummaryCard,
  hachurePolygon,
  hachureRect,
  handLabel,
  roughCircle,
  roughCurvedArrow,
  roughLine,
  roughPolygon,
  roughRoundRect,
} from '../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../types/proof';

// =========================================================================
// 11. Ch. 9: Thm 9.15: Eisenstein Lattice for Quadratic Reciprocity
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
  hint: 'Switch odd prime pair (p, q)',
  slider: {
    label: 'Odd Primes',
    min: 0,
    max: QR_PAIRS.length - 1,
    step: 1,
    defaultValue: 0, // (7, 11)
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
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const [pVal, qVal] = QR_PAIRS[clamp(Math.round(param), 0, QR_PAIRS.length - 1)];
    const qr = computeEisensteinQR(pVal, qVal);
    const prog = easeOutCubic(t);

    const halfP = pVal / 2;
    const halfQ = qVal / 2;
    const availW = Math.min(layout.leftW - 104, 420);
    const availH = Math.min(layout.safeH - 104, 320);
    const cell = Math.min(availW / halfP, availH / halfQ);

    const rectW = halfP * cell;
    const rectH = halfQ * cell;
    const ox = layout.leftCx - rectW / 2 + 12;
    const oy = layout.leftCy + rectH / 2 + 8;

    const toXY = (x: number, y: number): [number, number] => [ox + x * cell, oy - y * cell];

    // Step 2+: Shaded Eisenstein regions below & above diagonal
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

    // Half-rectangle frame (0, p/2) x (0, q/2)
    roughRoundRect(ctx, ox, oy - rectH, rectW, rectH, 3, {
      stroke: hoverTag === 'box' ? pal.blue : pal.ink,
      lw: hoverTag === 'box' ? 3 : 2.1,
      seed: 12200,
    });

    // Coordinate grid lines at integer steps
    for (let x = 1; x <= qr.halfP; x++) {
      const [gx] = toXY(x, 0);
      roughLine(ctx, gx, oy, gx, oy - rectH, {
        stroke: pal.ghost,
        lw: 1,
        dash: [3, 4],
        seed: 12300 + x,
      });
      handLabel(ctx, `${x}`, gx, oy + 18, { size: 16, color: pal.muted });
    }
    for (let y = 1; y <= qr.halfQ; y++) {
      const [, gy] = toXY(0, y);
      roughLine(ctx, ox, gy, ox + rectW, gy, {
        stroke: pal.ghost,
        lw: 1,
        dash: [3, 4],
        seed: 12400 + y,
      });
      handLabel(ctx, `${y}`, ox - 16, gy, { size: 16, color: pal.muted, align: 'right' });
    }

    handLabel(ctx, `p/2 = ${pVal}/2`, ox + rectW, oy + 22, { size: 18, color: pal.blue });
    handLabel(ctx, `q/2 = ${qVal}/2`, ox - 20, oy - rectH, {
      size: 18,
      color: pal.violet,
      align: 'right',
    });

    // Diagonal y = (q/p)x from (0,0) to (p/2, q/2)
    if (stepIdx >= 1) {
      const [x0, y0] = toXY(0, 0);
      const scaleP = stepIdx === 1 ? prog : 1;
      const [x1, y1] = toXY(halfP * scaleP, halfQ * scaleP);
      roughLine(ctx, x0, y0, x1, y1, {
        stroke: pal.red,
        lw: hoverTag === 'diag' ? 3.5 : 2.5,
        seed: 12500,
      });
      if (scaleP > 0.65) {
        handLabel(ctx, `y = (${qVal}/${pVal})x`, ox + rectW * 0.56, oy - rectH * 0.52 - 16, {
          size: 19,
          color: pal.red,
          halo: pal.halo,
        });
      }
    }

    // Interior lattice points (1..(p-1)/2) x (1..(q-1)/2)
    for (let x = 1; x <= qr.halfP; x++) {
      for (let y = 1; y <= qr.halfQ; y++) {
        const [px, py] = toXY(x, y);
        const isBelow = y * pVal < x * qVal;
        const fill = stepIdx >= 2 ? (isBelow ? pal.blue : pal.violet) : pal.ink;
        const dim =
          (hoverTag === 'below' && !isBelow) || (hoverTag === 'above' && isBelow);
        ctx.save();
        ctx.globalAlpha = dim ? 0.2 : 1;
        dotPoint(ctx, px, py, 5.6, fill, pal.bg, 1.6);
        ctx.restore();
      }
    }

    // Region count callouts
    if (stepIdx >= 2) {
      handLabel(ctx, `μ(${qVal},${pVal}) = ${qr.muQP}`, ox + rectW * 0.72, oy - rectH * 0.24, {
        size: 21,
        color: pal.blue,
        halo: pal.halo,
      });
      handLabel(ctx, `μ(${pVal},${qVal}) = ${qr.muPQ}`, ox + rectW * 0.28, oy - rectH * 0.76, {
        size: 21,
        color: pal.violet,
        halo: pal.halo,
      });
    }

    const summary: SummaryLine[] = [
      { text: `Primes p = ${pVal}, q = ${qVal}`, color: pal.blue, tag: 'box' },
      { text: `|R| = ((p−1)/2)((q−1)/2) = ${qr.totalPts}`, color: pal.ink, size: 19, tag: 'box' },
      { text: `Below: μ(${qVal},${pVal}) = ${qr.muQP}`, color: pal.blue, divider: true, tag: 'below' },
      { text: `Above: μ(${pVal},${qVal}) = ${qr.muPQ}`, color: pal.violet, tag: 'above' },
      {
        text: `Eisenstein: (q/p) = (−1)^μ(q,p)`,
        color: pal.gold,
        size: 19,
        divider: true,
        tag: 'qr',
      },
      {
        text: `(${qVal}/${pVal})(${pVal}/${qVal}) = (−1)^${qr.totalPts} = ${qr.sign === 1 ? '+1' : '−1'}`,
        color: pal.green,
        tag: 'qr',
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
      'EISENSTEIN QR PROOF',
      summary,
      hoverTag,
      12900
    );
  },
};

// =========================================================================
// 21. Ch. 9: Lem 9.17 (Fig 9.5): Thue's Pigeonhole Grid {0, …, k}²
// =========================================================================
const THUE_PRESETS: Array<{ p: number; a: number }> = [
  { p: 13, a: 5 }, // 5^2 = 25 ≡ -1 (mod 13), matching Fig 9.5 verbatim!
  { p: 5, a: 2 },  // 2^2 = 4 ≡ -1 (mod 5)
  { p: 17, a: 4 }, // 4^2 = 16 ≡ -1 (mod 17)
  { p: 29, a: 12 }, // 12^2 = 144 ≡ -1 (mod 29)
];

export const thuePigeonholeProof: ProofModule = {
  id: 'thue-pigeonhole',
  chapter: 9,
  badge: 'Lem 9.17',
  title: "Thue's Pigeonhole Grid",
  stage: 'Thm',
  hint: 'Switch prime p ≡ 1 (mod 4) with a² ≡ −1',
  slider: {
    label: 'Prime (p, a)',
    min: 0,
    max: THUE_PRESETS.length - 1,
    step: 1,
    defaultValue: 0, // (13, 5)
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
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const pr = THUE_PRESETS[clamp(Math.round(param), 0, THUE_PRESETS.length - 1)];
    const grid = computeThueGrid(pr.p, pr.a);
    const prog = easeOutCubic(t);

    const M = grid.gridSize;
    const maxBoard = Math.min(layout.leftW - 108, layout.safeH - 104, 330);
    const cell = maxBoard / M;
    const boardW = M * cell;
    const ox = layout.leftCx - boardW / 2 + 12;
    const oyBottom = layout.leftCy + boardW / 2 + 8;

    const cellCenter = (x: number, y: number): [number, number] => [
      ox + (x + 0.5) * cell,
      oyBottom - (y + 0.5) * cell,
    ];

    const c1 = grid.collisions[0];
    const c2 = grid.collisions[1];
    const isC1 = (x: number, y: number) =>
      c1 && ((c1.p1[0] === x && c1.p1[1] === y) || (c1.p2[0] === x && c1.p2[1] === y));
    const isC2 = (x: number, y: number) =>
      c2 && ((c2.p1[0] === x && c2.p1[1] === y) || (c2.p2[0] === x && c2.p2[1] === y));

    handLabel(
      ctx,
      `Grid S = {0,…, ${grid.k}}² (${grid.totalCells} pigeons > ${pr.p} holes)`,
      ox + boardW / 2,
      oyBottom - boardW - 22,
      {
        size: 18,
        color: pal.blue,
        halo: pal.halo,
      }
    );

    // Draw grid cell boxes & hatching first
    grid.cells.forEach((c, idx) => {
      const rx = ox + c.x * cell;
      const ry = oyBottom - (c.y + 1) * cell;
      const hit1 = stepIdx >= 2 && isC1(c.x, c.y);
      const hit2 = stepIdx >= 2 && isC2(c.x, c.y);

      const fill = hit1
        ? pal.redSoft
        : hit2
        ? pal.goldSoft
        : pal.cardBg;
      const stroke = hit1
        ? pal.red
        : hit2
        ? pal.gold
        : hoverTag === 'grid'
        ? pal.blue
        : pal.ghost;

      const dim =
        (hoverTag === 'coll1' && !hit1) ||
        (hoverTag === 'coll2' && !hit2) ||
        (hoverTag === 'sumsq' && !hit1);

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

    // Axis indices x along bottom, y along left
    for (let i = 0; i < M; i++) {
      handLabel(ctx, `${i}`, ox + (i + 0.5) * cell, oyBottom + 18, {
        size: 16,
        color: pal.blue,
      });
      handLabel(ctx, `${i}`, ox - 16, oyBottom - (i + 0.5) * cell, {
        size: 16,
        color: pal.violet,
        align: 'right',
      });
    }
    handLabel(ctx, `x →`, ox + boardW + 22, oyBottom + 16, { size: 17, color: pal.blue });
    handLabel(ctx, `y ↑`, ox - 16, oyBottom - boardW - 14, { size: 17, color: pal.violet, align: 'right' });

    // Curved collision arcs in Step 2+ (trimmed away from cell center digits!)
    const trimEndpoints = (
      ax: number,
      ay: number,
      bx: number,
      by: number,
      pad: number
    ): [number, number, number, number] => {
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
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      roughCurvedArrow(ctx, x1, y1, mx - 22, my - 22, x2, y2, {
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
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      roughCurvedArrow(ctx, x1, y1, mx + 22, my + 22, x2, y2, {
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

    // Draw cell residue numbers cleanly ON TOP of collision arcs
    grid.cells.forEach((c, idx) => {
      const rx = ox + c.x * cell;
      const ry = oyBottom - (c.y + 1) * cell;
      const hit1 = stepIdx >= 2 && isC1(c.x, c.y);
      const hit2 = stepIdx >= 2 && isC2(c.x, c.y);
      const dim =
        (hoverTag === 'coll1' && !hit1) ||
        (hoverTag === 'coll2' && !hit2) ||
        (hoverTag === 'sumsq' && !hit1);
      const revealCell = stepIdx === 0 ? false : stepIdx === 1 ? idx < prog * grid.cells.length : true;
      if (revealCell) {
        handLabel(ctx, `${c.r}`, rx + cell / 2, ry + cell / 2 + 1, {
          size: clamp(cell * 0.44, 16, 26),
          color: hit1 ? pal.red : hit2 ? pal.gold : pal.ink,
          halo: pal.halo,
          alpha: dim ? 0.3 : 1,
        });
      } else {
        handLabel(ctx, `(${c.x},${c.y})`, rx + cell / 2, ry + cell / 2 + 1, {
          size: clamp(cell * 0.26, 11, 15),
          color: pal.muted,
        });
      }
    });

    // Bottom sum-of-two-squares verdict in Step 3
    if (stepIdx >= 3 && c1) {
      handLabel(
        ctx,
        `Δ = (${c1.x0}, ${c1.y0})  ⇒  ${c1.x0}² + (${c1.y0})² = ${c1.sumSq} = ${pr.p}`,
        ox + boardW / 2,
        Math.min(layout.safeBot - 16, oyBottom + 44),
        {
          size: 20,
          color: pal.green,
          halo: pal.halo,
          alpha: prog,
        }
      );
    }

    const summary: SummaryLine[] = [
      { text: `p = ${pr.p},  a = ${pr.a} (${pr.a}² ≡ −1)`, color: pal.blue, size: 19, tag: 'map' },
      { text: `k = ⌊√${pr.p}⌋ = ${grid.k}, |S| = ${grid.totalCells} > ${pr.p}`, color: pal.ink, size: 18, tag: 'grid' },
      { text: `Map: (x,y) ↦ (${pr.a}x − y) mod ${pr.p}`, color: pal.violet, size: 18, tag: 'map' },
      ...(c1
        ? [
            {
              text: `Hit 1 (r=${c1.r}): (${c1.p1[0]},${c1.p1[1]})−(${c1.p2[0]},${c1.p2[1]})=(${c1.x0},${c1.y0})`,
              color: pal.red,
              size: 16,
              divider: true,
              tag: 'coll1',
            },
          ]
        : []),
      ...(c2
        ? [
            {
              text: `Hit 2 (r=${c2.r}): (${c2.p1[0]},${c2.p1[1]})−(${c2.p2[0]},${c2.p2[1]})=(${c2.x0},${c2.y0})`,
              color: pal.gold,
              size: 16,
              tag: 'coll2',
            },
          ]
        : []),
      ...(c1
        ? [
            {
              text: `0 < ${c1.x0}²+(${c1.y0})² < 2·${pr.p} ⇒ = ${pr.p}`,
              color: pal.green,
              size: 18,
              divider: true,
              tag: 'sumsq',
              highlight: stepIdx === 3 ? pal.green : undefined,
            },
          ]
        : []),
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'THUE PIGEONHOLE',
      summary,
      hoverTag,
      21900
    );
  },
};

// =========================================================================
// 28. Ch. 9: Thm 9.8 (Fig 9.1): Primitive Root & Multiplicative Cycle
// =========================================================================
const PRIM_ROOT_PRESETS: Array<{ p: number; g: number; note: string }> = [
  { p: 13, g: 2, note: 'primitive root' }, // Fig 9.1 verbatim: ord_13(2) = 12
  { p: 13, g: 3, note: 'order 3 subgroup' },
  { p: 13, g: 4, note: 'order 6 subgroup' },
  { p: 13, g: 5, note: 'order 4 subgroup' },
  { p: 11, g: 2, note: 'primitive root' },
  { p: 11, g: 3, note: 'order 5 subgroup' },
  { p: 7, g: 3, note: 'primitive root' },
  { p: 7, g: 2, note: 'order 3 subgroup' },
];

export const primitiveRootCycleProof: ProofModule = {
  id: 'primitive-root-cycle',
  chapter: 9,
  badge: 'Thm 9.8',
  title: 'Primitive Root Cycle in (ℤ/pℤ)×',
  stage: 'Thm',
  hint: 'Switch prime p & base g (full cycle vs. proper subgroup)',
  slider: {
    label: 'Preset (p, g)',
    min: 0,
    max: PRIM_ROOT_PRESETS.length - 1,
    step: 1,
    defaultValue: 0, // (13, 2)
    formatValue: (v) => {
      const pr = PRIM_ROOT_PRESETS[clamp(Math.round(v), 0, PRIM_ROOT_PRESETS.length - 1)];
      return `p = ${pr.p}, g = ${pr.g} (${pr.note})`;
    },
  },
  steps: [
    {
      label: '1 · Unit Circle (ℤ/pℤ)×',
      duration: 2200,
      chips: (idx) => {
        const pr = PRIM_ROOT_PRESETS[clamp(Math.round(idx), 0, PRIM_ROOT_PRESETS.length - 1)];
        return [
          { text: `|(ℤ/${pr.p}ℤ)×| = φ(${pr.p}) = ${pr.p - 1}`, tag: 'units', tone: 'blue' },
          { text: `Base g = ${pr.g}`, tag: 'base', tone: 'gold' },
        ];
      },
    },
    {
      label: '2 · Trace Powers g⁰, g¹, g², …',
      duration: 2700,
      chips: (idx) => {
        const pr = PRIM_ROOT_PRESETS[clamp(Math.round(idx), 0, PRIM_ROOT_PRESETS.length - 1)];
        const cyc = computePrimitiveRootCycle(pr.p, pr.g);
        const preview = cyc.powers.slice(0, 5).join(' → ');
        return [
          { text: `${preview}${cyc.powers.length > 5 ? ' → …' : ' → 1'}`, tag: 'orbit', tone: 'violet' },
          { text: `ord_${pr.p}(${pr.g}) = ${cyc.order}`, tag: 'order', tone: 'blue' },
        ];
      },
    },
    {
      label: '3 · Cycle Closure & Divisibility',
      duration: 2600,
      chips: (idx) => {
        const pr = PRIM_ROOT_PRESETS[clamp(Math.round(idx), 0, PRIM_ROOT_PRESETS.length - 1)];
        const cyc = computePrimitiveRootCycle(pr.p, pr.g);
        const unvisited = pr.p - 1 - cyc.order;
        return [
          { text: `${cyc.order} | ${pr.p - 1} (index ${(pr.p - 1) / cyc.order})`, tag: 'order', tone: 'gold' },
          {
            text: unvisited === 0 ? `All ${pr.p - 1} units hit!` : `${unvisited} units untouched`,
            tag: 'missed',
            tone: unvisited === 0 ? 'green' : 'red',
          },
        ];
      },
    },
    {
      label: '4 · Exact Order Count ψ(d) = φ(d)',
      duration: 2900,
      isResult: true,
      chips: (idx) => {
        const pr = PRIM_ROOT_PRESETS[clamp(Math.round(idx), 0, PRIM_ROOT_PRESETS.length - 1)];
        const cyc = computePrimitiveRootCycle(pr.p, pr.g);
        return [
          {
            text: cyc.isPrimitiveRoot
              ? `g = ${pr.g} IS a primitive root mod ${pr.p}`
              : `g = ${pr.g} is NOT primitive (d = ${cyc.order} < ${pr.p - 1})`,
            tag: 'verdict',
            tone: cyc.isPrimitiveRoot ? 'green' : 'red',
          },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const pr = PRIM_ROOT_PRESETS[clamp(Math.round(param), 0, PRIM_ROOT_PRESETS.length - 1)];
    const cyc = computePrimitiveRootCycle(pr.p, pr.g);
    const prog = easeOutCubic(t);

    const n = pr.p - 1;
    const cx = layout.leftCx + 4;
    const cy = layout.leftCy + 4;
    const R = Math.min(layout.leftW * 0.36, layout.safeH * 0.37, 146);

    const orderIndex = new Map<number, number>();
    cyc.powers.forEach((val, idx) => orderIndex.set(val, idx));

    const nodeXY = (residue: number): [number, number] => {
      // Place 1, 2, ..., p-1 clockwise starting at top (12 o'clock)
      const angle = -Math.PI / 2 + ((residue - 1) / n) * Math.PI * 2;
      return [cx + Math.cos(angle) * R, cy + Math.sin(angle) * R];
    };

    // Guide circle for (Z/pZ)^x
    roughCircle(ctx, cx, cy, R, {
      stroke: hoverTag === 'units' ? pal.blue : pal.ghost,
      lw: hoverTag === 'units' ? 2.4 : 1.4,
      dash: [5, 5],
      seed: 28100,
    });

    handLabel(
      ctx,
      `(ℤ/${pr.p}ℤ)×  with  g = ${pr.g}   (order d = ${cyc.order})`,
      cx,
      cy - R - 34,
      { size: 19, color: pal.blue, halo: pal.halo }
    );

    // Draw directed orbit arcs in Step 1+
    const totalEdges = cyc.order;
    const visibleEdges =
      stepIdx === 0
        ? 0
        : stepIdx === 1
        ? Math.min(totalEdges, Math.max(1, Math.ceil(prog * totalEdges)))
        : totalEdges;

    const orbitColor = cyc.isPrimitiveRoot ? pal.green : pal.violet;
    const edgeDim = hoverTag === 'missed';

    for (let e = 0; e < visibleEdges; e++) {
      const fromVal = cyc.powers[e];
      const toVal = cyc.powers[(e + 1) % totalEdges];
      const [x1, y1] = nodeXY(fromVal);
      const [x2, y2] = nodeXY(toVal);

      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const pad = 17;
      const sx = x1 + (dx / len) * pad;
      const sy = y1 + (dy / len) * pad;
      const ex = x2 - (dx / len) * pad;
      const ey = y2 - (dy / len) * pad;

      // Slight inward curve toward center so chords don't stack on top of each other
      const mx = (sx + ex) / 2;
      const my = (sy + ey) / 2;
      const pull = 0.22;
      const cpx = mx + (cx - mx) * pull;
      const cpy = my + (cy - my) * pull;

      const edgeProg =
        stepIdx === 1 && e === visibleEdges - 1
          ? clamp(prog * totalEdges - e, 0.15, 1)
          : 1;
      const isClosing = e === totalEdges - 1;
      const stroke = isClosing && stepIdx >= 2 ? pal.gold : orbitColor;

      roughCurvedArrow(ctx, sx, sy, cpx, cpy, ex, ey, {
        stroke,
        lw: hoverTag === 'orbit' || hoverTag === 'order' ? 3.1 : 2.1,
        headSize: 7.5,
        progress: edgeProg,
        alpha: edgeDim ? 0.18 : 0.88,
        seed: 28200 + e * 29,
      });
    }

    // Draw all p-1 unit nodes
    for (let r = 1; r <= n; r++) {
      const [nx, ny] = nodeXY(r);
      const kIdx = orderIndex.get(r);
      const inOrbit = kIdx !== undefined;
      const revealed = stepIdx === 0 ? true : inOrbit && kIdx <= visibleEdges;
      const isUnvisitedHighlight = stepIdx >= 2 && !inOrbit;

      const fill =
        r === 1
          ? pal.goldSoft
          : revealed && stepIdx >= 1
          ? cyc.isPrimitiveRoot
            ? pal.greenSoft
            : pal.violetSoft
          : isUnvisitedHighlight
          ? pal.redSoft
          : pal.cardBg;
      const stroke =
        r === 1
          ? pal.gold
          : revealed && stepIdx >= 1
          ? orbitColor
          : isUnvisitedHighlight
          ? pal.red
          : pal.ink;

      const dim =
        (hoverTag === 'missed' && inOrbit) ||
        (hoverTag === 'orbit' && !inOrbit);

      roughCircle(ctx, nx, ny, 15.5, {
        fill,
        stroke,
        lw: r === 1 || r === pr.g ? 2.6 : 1.7,
        alpha: dim ? 0.24 : 1,
        seed: 28500 + r * 19,
      });

      handLabel(ctx, `${r}`, nx, ny + 1, {
        size: 16,
        color: isUnvisitedHighlight ? pal.red : pal.ink,
        alpha: dim ? 0.3 : 1,
      });

      // Outer exponent badge g^k for visited residues
      if (stepIdx >= 1 && revealed && kIdx !== undefined) {
        const angle = -Math.PI / 2 + ((r - 1) / n) * Math.PI * 2;
        const lx = cx + Math.cos(angle) * (R + 27);
        const ly = cy + Math.sin(angle) * (R + 27);
        handLabel(ctx, `g^${kIdx}`, lx, ly, {
          size: 12.5,
          color: kIdx === 0 ? pal.gold : orbitColor,
          alpha: dim ? 0.25 : 0.9,
        });
      }
    }

    // Center verdict pill inside the circle
    if (stepIdx >= 2) {
      handLabel(
        ctx,
        cyc.isPrimitiveRoot ? `FULL CYCLE` : `SUBGROUP`,
        cx,
        cy - 10,
        {
          size: 17,
          color: cyc.isPrimitiveRoot ? pal.green : pal.red,
          halo: pal.halo,
        }
      );
      handLabel(
        ctx,
        `d = ${cyc.order} | ${n}`,
        cx,
        cy + 12,
        {
          size: 16,
          color: pal.ink,
          halo: pal.halo,
        }
      );
    }

    // Euler totient of p - 1 for summary line (p in {7, 11, 13})
    const phiCount = pr.p === 13 ? 4 : pr.p === 11 ? 4 : 2;
    const summary: SummaryLine[] = [
      { text: `Prime p = ${pr.p},  |(ℤ/pℤ)×| = ${n}`, color: pal.blue, size: 19, tag: 'units' },
      { text: `Base g = ${pr.g},  ord_${pr.p}(${pr.g}) = ${cyc.order}`, color: orbitColor, size: 19, tag: 'order' },
      {
        text: `Orbit: ${cyc.powers.slice(0, 6).join(', ')}${cyc.powers.length > 6 ? ', …' : ''}`,
        color: pal.ink,
        size: 16,
        divider: true,
        tag: 'orbit',
      },
      {
        text: `Missed units: ${n - cyc.order}  (index ${n / cyc.order})`,
        color: n === cyc.order ? pal.green : pal.red,
        size: 18,
        tag: 'missed',
      },
      {
        text: `Thm 9.8: ψ(${n}) = φ(${n}) = ${phiCount} prim. roots`,
        color: pal.gold,
        size: 17,
        divider: true,
        tag: 'verdict',
      },
      {
        text: cyc.isPrimitiveRoot
          ? `✓ g = ${pr.g} generates ALL of (ℤ/${pr.p}ℤ)×`
          : `✗ Proper subgroup ⟨${pr.g}⟩ of size ${cyc.order}`,
        color: cyc.isPrimitiveRoot ? pal.green : pal.red,
        size: 18,
        tag: 'verdict',
        highlight: stepIdx === 3 ? (cyc.isPrimitiveRoot ? pal.green : pal.red) : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'PRIMITIVE ROOT CYCLE',
      summary,
      hoverTag,
      28900
    );
  },
};


