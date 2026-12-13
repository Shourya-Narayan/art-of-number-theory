import {
  clamp,
  computeBeattyPartition,
  computeDirichletHyperbola,
  computeGaussLattice,
  easeOutCubic,
  gcd,
} from '../engine/mathUtils';
import {
  dotPoint,
  drawSummaryCard,
  hachurePolygon,
  hachureRect,
  handLabel,
  roughLine,
  roughPolygon,
  roughRoundRect,
} from '../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../types/proof';

// =========================================================================
// 9. Ch. 7: Thm 7.7: Gauss Lattice & Dirichlet Hyperbola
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
  hint: 'Switch coprime vs non-coprime pairs (p, q)',
  slider: {
    label: 'Pair (p, q)',
    min: 0,
    max: GAUSS_PAIRS.length - 1,
    step: 1,
    defaultValue: 0, // (7, 5)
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
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const [pVal, qVal] = GAUSS_PAIRS[clamp(Math.round(param), 0, GAUSS_PAIRS.length - 1)];
    const dVal = gcd(pVal, qVal);
    const gauss = computeGaussLattice(pVal, qVal);
    const prog = easeOutCubic(t);

    // Gauss open rectangle (0, p) x (0, q)
    const availW = Math.min(layout.leftW - 96, 440);
    const availH = Math.min(layout.safeH - 96, 310);
    const cell = Math.min(availW / pVal, availH / qVal);
    const rectW = pVal * cell;
    const rectH = qVal * cell;
    const ox = layout.leftCx - rectW / 2 + 6;
    const oy = layout.leftCy + rectH / 2 + 4; // origin at bottom-left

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
      handLabel(ctx, `${x}`, gx, oy + 18, { size: 15, color: pal.muted });
    }
    for (let y = 1; y < qVal; y++) {
      const [, gy] = toXY(0, y);
      roughLine(ctx, ox, gy, ox + rectW, gy, {
        stroke: pal.ghost,
        lw: 1,
        dash: [3, 4],
        seed: 10400 + y,
      });
      handLabel(ctx, `${y}`, ox - 16, gy, { size: 15, color: pal.muted, align: 'right' });
    }
    handLabel(ctx, `p = ${pVal}`, ox + rectW, oy + 20, { size: 19, color: pal.blue });
    handLabel(ctx, `q = ${qVal}`, ox - 20, oy - rectH, { size: 19, color: pal.violet, align: 'right' });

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

// =========================================================================
// 25. Ch. 7: Thm 7.9 (Fig 7.4): Dedicated Dirichlet Hyperbola Method
// =========================================================================
export const dirichletHyperbolaProof: ProofModule = {
  id: 'dirichlet-hyperbola',
  chapter: 7,
  badge: 'Thm 7.9',
  title: "Dirichlet's Hyperbola Method",
  stage: 'Thm',
  hint: 'Slide N ∈ [6..25] to watch wings & s×s overlap',
  slider: {
    label: 'Upper bound N',
    min: 6,
    max: 25,
    step: 1,
    defaultValue: 12,
    formatValue: (v) => {
      const N = clamp(Math.round(v), 6, 25);
      const d = computeDirichletHyperbola(N);
      return `N = ${N} (s = ${d.s}, ∑τ = ${d.totalDivisorSum})`;
    },
  },
  steps: [
    {
      label: '1 · Lattice Under dq ≤ N',
      duration: 2300,
      chips: (val) => {
        const N = clamp(Math.round(val), 6, 25);
        const d = computeDirichletHyperbola(N);
        return [
          { text: `H_${N} = {(d,q) : d·q ≤ ${N}}`, tag: 'hyp', tone: 'red' },
          { text: `|H_${N}| = ∑_{k=1}^{${N}} τ(k) = ${d.totalDivisorSum}`, tag: 'hyp', tone: 'blue' },
        ];
      },
    },
    {
      label: '2 · Symmetric Strips d ≤ s, q ≤ s',
      duration: 2600,
      chips: (val) => {
        const N = clamp(Math.round(val), 6, 25);
        const d = computeDirichletHyperbola(N);
        return [
          { text: `s = ⌊√${N}⌋ = ${d.s}`, tag: 'overlap', tone: 'gold' },
          { text: `Each wing: ∑_{d=1}^{${d.s}} ⌊${N}/d⌋ = ${d.wingCount}`, tag: 'wings', tone: 'violet' },
        ];
      },
    },
    {
      label: '3 · Inclusion–Exclusion & Parity',
      duration: 2800,
      isResult: true,
      chips: (val) => {
        const N = clamp(Math.round(val), 6, 25);
        const d = computeDirichletHyperbola(N);
        return [
          { text: `∑τ(k) = 2(${d.wingCount}) − ${d.overlap} = ${d.totalDivisorSum}`, tag: 'hyp', tone: 'green' },
          { text: `Parity ≡ s = ${d.s} (mod 2)`, tag: 'overlap', tone: 'gold' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const N = clamp(Math.round(param), 6, 25);
    const dir = computeDirichletHyperbola(N);
    const prog = easeOutCubic(t);

    const maxAxis = N + 1;
    const size = Math.min(layout.leftW - 96, layout.safeH - 86, 350);
    const stepPx = size / maxAxis;
    const ox = layout.leftCx - size / 2 + 8;
    const oy = layout.leftCy + size / 2 + 8;
    const toXY = (d: number, q: number): [number, number] => [ox + d * stepPx, oy - q * stepPx];

    roughLine(ctx, ox, oy, ox + size + 10, oy, { stroke: pal.ink, lw: 2, seed: 25100 });
    roughLine(ctx, ox, oy, ox, oy - size - 10, { stroke: pal.ink, lw: 2, seed: 25110 });
    handLabel(ctx, `d`, ox + size + 18, oy, { size: 19, color: pal.ink });
    handLabel(ctx, `q`, ox, oy - size - 18, { size: 19, color: pal.ink });

    if (stepIdx >= 1) {
      const sqW = dir.s * stepPx;
      roughRoundRect(ctx, ox, oy - sqW, sqW, sqW, 3, {
        fill: pal.goldSoft,
        stroke: pal.gold,
        lw: hoverTag === 'overlap' ? 3.2 : 2.3,
        alpha: stepIdx === 1 ? prog : 1,
        seed: 25200,
      });
      hachureRect(ctx, ox + 2, oy - sqW + 2, sqW - 4, sqW - 4, {
        stroke: pal.gold,
        gap: 8,
        alpha: 0.35 * (stepIdx === 1 ? prog : 1),
        seed: 25210,
      });
      handLabel(ctx, `s×s = ${dir.overlap}`, ox + sqW * 0.5, oy - sqW - 14, {
        size: 16,
        color: pal.gold,
        halo: pal.halo,
      });
    }

    roughLine(ctx, ox, oy, ox + size * 0.85, oy - size * 0.85, {
      stroke: pal.ghost,
      lw: 1.5,
      dash: [5, 5],
      seed: 25250,
    });

    ctx.save();
    ctx.strokeStyle = pal.red;
    ctx.lineWidth = hoverTag === 'hyp' ? 3.5 : 2.5;
    ctx.beginPath();
    const samples = 72;
    const drawFrac = stepIdx === 0 ? prog : 1;
    const maxD = 1 + (N - 0.5) * drawFrac;
    let started = false;
    for (let i = 0; i <= samples; i++) {
      const dVal = 0.96 + (i / samples) * (maxD - 0.96);
      const qValH = N / dVal;
      if (qValH > maxAxis) continue;
      const [hx, hy] = toXY(dVal, qValH);
      if (!started) {
        ctx.moveTo(hx, hy);
        started = true;
      } else {
        ctx.lineTo(hx, hy);
      }
    }
    ctx.stroke();
    ctx.restore();

    const dotR = N > 18 ? 3.3 : 4.5;
    for (let d = 1; d <= N; d++) {
      for (let q = 1; q <= Math.floor(N / d); q++) {
        const [px, py] = toXY(d, q);
        const inOverlap = d <= dir.s && q <= dir.s;
        const inLowerWing = d > dir.s;
        const col = stepIdx === 0 ? pal.blue : inOverlap ? pal.gold : inLowerWing ? pal.blue : pal.violet;
        dotPoint(ctx, px, py, inOverlap && stepIdx >= 1 ? dotR + 0.8 : dotR, col, pal.bg, 1.2);
      }
    }

    handLabel(ctx, `d·q = ${N}`, ox + size * 0.64, oy - size * 0.25, {
      size: 20,
      color: pal.red,
      halo: pal.halo,
    });

    const summary: SummaryLine[] = [
      { text: `Hyperbola: d·q ≤ ${N}`, color: pal.red, tag: 'hyp' },
      { text: `Split at s = ⌊√${N}⌋ = ${dir.s}`, color: pal.gold, tag: 'overlap' },
      { text: `Wing sum ∑_{d=1}^${dir.s} ⌊${N}/d⌋ = ${dir.wingCount}`, color: pal.blue, size: 18, tag: 'wings' },
      { text: `Double-counted s² = ${dir.overlap}`, color: pal.gold, size: 18, tag: 'overlap' },
      {
        text: `∑τ(k) = 2(${dir.wingCount}) − ${dir.overlap} = ${dir.totalDivisorSum}`,
        color: pal.green,
        size: 18,
        divider: true,
        tag: 'hyp',
        highlight: stepIdx === 2 ? pal.green : undefined,
      },
      { text: `Parity: ${dir.totalDivisorSum} ≡ ${dir.s} (mod 2) ✓`, color: pal.violet, size: 17, tag: 'overlap' },
    ];
    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'DIRICHLET HYPERBOLA', summary, hoverTag, 25900);
  },
};

// =========================================================================
// 20. Ch. 7: Thm 7.10 (Fig 7.5): Golden Beatty Partition vs. Rational Trap
// =========================================================================
export const beattyPartitionProof: ProofModule = {
  id: 'beatty-partition',
  chapter: 7,
  badge: 'Thm 7.10',
  title: 'Beatty Sequence Partition',
  stage: 'Thm',
  hint: 'Slide N ∈ [8..16] to compare Irrational vs. Rational',
  slider: {
    label: 'Strip N',
    min: 8,
    max: 16,
    step: 1,
    defaultValue: 13, // matching Fig 7.5
    formatValue: (v) => `1 … ${Math.round(v)}`,
  },
  steps: [
    {
      label: '1 · Golden A = ⌊nφ⌋',
      duration: 2400,
      chips: (val) => {
        const b = computeBeattyPartition(clamp(Math.round(val), 8, 16));
        return [
          { text: `α = φ ≈ 1.618`, tag: 'seqA', tone: 'blue' },
          { text: `A: ${b.seqA.slice(0, 6).join(', ')}…`, tag: 'seqA', tone: 'blue' },
        ];
      },
    },
    {
      label: '2 · Complement B = ⌊nφ²⌋',
      duration: 2600,
      chips: (val) => {
        const b = computeBeattyPartition(clamp(Math.round(val), 8, 16));
        return [
          { text: `β = φ² ≈ 2.618, 1/α + 1/β = 1`, tag: 'seqB', tone: 'gold' },
          { text: `B: ${b.seqB.join(', ')}`, tag: 'seqB', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Exact Partition A ⊔ B',
      duration: 2600,
      chips: (val) => {
        const N = clamp(Math.round(val), 8, 16);
        return [
          { text: `C(${N}) = ⌊(${N}+1)/φ⌋ + ⌊(${N}+1)/φ²⌋ = ${N}`, tag: 'exact', tone: 'green' },
          { text: `A ∩ B = ∅, A ∪ B = Z>0`, tag: 'exact', tone: 'green' },
        ];
      },
    },
    {
      label: '4 · Rational Trap (3/2, 3)',
      duration: 2900,
      isResult: true,
      chips: (val) => {
        const b = computeBeattyPartition(clamp(Math.round(val), 8, 16));
        return [
          { text: `Collisions A∩B: ${b.collisions.join(', ')}`, tag: 'coll', tone: 'red' },
          { text: `Gaps ∉ A∪B: ${b.gaps.join(', ')}`, tag: 'gap', tone: 'violet' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const N = clamp(Math.round(param), 8, 16);
    const beatty = computeBeattyPartition(N);
    const prog = easeOutCubic(t);

    const stripW = Math.min(layout.leftW - 36, 560);
    const gap = 5;
    const cellW = (stripW - (N - 1) * gap) / N;
    const cellH = clamp(cellW * 1.18, 36, 48);
    const x0 = layout.leftCx - stripW / 2;

    const topY = layout.leftCy - 74;
    const botY = layout.leftCy + 64;

    // --- TOP STRIP: IRRATIONAL GOLDEN BEATTY PARTITION ---
    handLabel(
      ctx,
      `Irrational Partition: α = φ, β = φ²  (1/φ + 1/φ² = 1  ⇒  ZERO gaps, ZERO collisions)`,
      layout.leftCx,
      topY - 38,
      {
        size: 16,
        color: pal.green,
        halo: pal.halo,
      }
    );

    const revealTop = stepIdx === 0 ? prog * N : N;
    beatty.goldenCells.forEach((cell, i) => {
      const cx = x0 + i * (cellW + gap);
      const isA = cell.owner === 'A';
      const showCell =
        stepIdx === 0
          ? isA && i < revealTop
          : stepIdx === 1
          ? isA || i < prog * N
          : true;

      const isSpot =
        (isA && hoverTag === 'seqA') ||
        (!isA && hoverTag === 'seqB') ||
        hoverTag === 'exact';
      const isDim =
        Boolean(hoverTag) &&
        ((hoverTag === 'seqA' && !isA) ||
          (hoverTag === 'seqB' && isA) ||
          hoverTag === 'coll' ||
          hoverTag === 'gap');

      const fill = !showCell
        ? pal.cardBg
        : isA
        ? pal.blueSoft
        : pal.goldSoft;
      const stroke = !showCell
        ? pal.ghost
        : isA
        ? pal.blue
        : pal.gold;

      roughRoundRect(ctx, cx, topY, cellW, cellH, 6, {
        fill,
        stroke,
        lw: isSpot ? 2.8 : showCell ? 1.9 : 1.1,
        alpha: isDim ? 0.25 : 1,
        seed: 20100 + i * 23,
      });

      if (showCell) {
        hachureRect(ctx, cx + 2, topY + 2, cellW - 4, cellH - 4, {
          stroke,
          gap: 9,
          alpha: isDim ? 0.08 : 0.22,
          seed: 20200 + i * 17,
        });
      }

      handLabel(ctx, `${cell.k}`, cx + cellW / 2, topY + cellH / 2 + 1, {
        size: N > 14 ? 17 : 20,
        color: !showCell ? pal.muted : isA ? pal.blue : pal.gold,
        halo: pal.halo,
        alpha: isDim ? 0.3 : 1,
      });

      // Tag above for A, below for B
      if (showCell) {
        if (isA) {
          handLabel(ctx, `a${cell.nIndex}`, cx + cellW / 2, topY - 14, {
            size: 13,
            color: pal.blue,
            alpha: isDim ? 0.25 : 0.9,
          });
        } else {
          handLabel(ctx, `b${cell.nIndex}`, cx + cellW / 2, topY + cellH + 15, {
            size: 13,
            color: pal.gold,
            alpha: isDim ? 0.25 : 0.9,
          });
        }
      }
    });

    // Divider line separating Irrational vs Rational
    roughLine(ctx, x0, layout.leftCy + 4, x0 + stripW, layout.leftCy + 4, {
      stroke: pal.ghost,
      lw: 1.4,
      dash: [6, 5],
      seed: 20350,
    });

    // --- BOTTOM STRIP: RATIONAL TRAP (α = 3/2, β = 3) ---
    const ratAlpha = stepIdx < 3 ? 0.32 : prog;
    handLabel(
      ctx,
      `Rational Trap: α = 3/2, β = 3  (2/3 + 1/3 = 1  ⇒  Collisions 3Z & Gaps 2 mod 3!)`,
      layout.leftCx,
      botY - 28,
      {
        size: 16,
        color: pal.red,
        halo: pal.halo,
        alpha: ratAlpha,
      }
    );

    beatty.rationalCells.forEach((cell, i) => {
      const cx = x0 + i * (cellW + gap);
      const isColl = cell.status === 'collision';
      const isGap = cell.status === 'gap';

      let fill = pal.blueSoft;
      let stroke = pal.blue;
      let textCol = pal.blue;
      let dash: number[] | undefined;

      if (isColl) {
        fill = pal.redSoft;
        stroke = pal.red;
        textCol = pal.red;
      } else if (isGap) {
        fill = 'transparent';
        stroke = pal.violet;
        textCol = pal.muted;
        dash = [4, 4];
      }

      const spotColl = hoverTag === 'coll' && isColl;
      const spotGap = hoverTag === 'gap' && isGap;
      const dimBot =
        (hoverTag === 'coll' && !isColl) ||
        (hoverTag === 'gap' && !isGap) ||
        hoverTag === 'seqA' ||
        hoverTag === 'seqB';

      const alpha = ratAlpha * (dimBot ? 0.22 : 1);

      roughRoundRect(ctx, cx, botY, cellW, cellH, 6, {
        fill,
        stroke,
        lw: spotColl || spotGap || isColl ? 2.6 : 1.5,
        dash,
        alpha,
        seed: 20500 + i * 29,
        doubleStroke: isColl,
      });

      handLabel(ctx, `${cell.k}`, cx + cellW / 2, botY + cellH / 2 + 1, {
        size: N > 14 ? 17 : 20,
        color: textCol,
        halo: pal.halo,
        alpha,
      });

      if (isColl) {
        handLabel(ctx, `×2!`, cx + cellW / 2, botY + cellH + 15, {
          size: 13,
          color: pal.red,
          halo: pal.halo,
          alpha,
        });
      } else if (isGap) {
        handLabel(ctx, `∅`, cx + cellW / 2, botY + cellH + 15, {
          size: 14,
          color: pal.violet,
          halo: pal.halo,
          alpha,
        });
      }
    });

    const summary: SummaryLine[] = [
      { text: `1/φ + 1/φ² = 1  (φ irrational)`, color: pal.blue, size: 19, tag: 'seqA' },
      { text: `A: ${beatty.seqA.slice(0, 7).join(',')}${beatty.seqA.length > 7 ? '…' : ''}`, color: pal.blue, size: 17, tag: 'seqA' },
      { text: `B: ${beatty.seqB.join(',')}`, color: pal.gold, size: 18, tag: 'seqB' },
      {
        text: `C(${N}) = ⌊${N + 1}/φ⌋ + ⌊${N + 1}/φ²⌋ = ${N}`,
        color: pal.green,
        size: 18,
        divider: true,
        tag: 'exact',
        highlight: stepIdx === 2 ? pal.green : undefined,
      },
      {
        text: `Trap (3/2, 3): 2/3 + 1/3 = 1`,
        color: pal.ink,
        size: 18,
        divider: true,
        tag: 'coll',
      },
      {
        text: `Double hits: {${beatty.collisions.join(',')}}`,
        color: pal.red,
        size: 18,
        tag: 'coll',
        highlight: stepIdx === 3 ? pal.red : undefined,
      },
      {
        text: `Missing gaps: {${beatty.gaps.join(',')}}`,
        color: pal.violet,
        size: 18,
        tag: 'gap',
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'BEATTY PARTITION',
      summary,
      hoverTag,
      20900
    );
  },
};
