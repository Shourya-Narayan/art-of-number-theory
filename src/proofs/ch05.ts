import {
  clamp,
  computeEulerLasso,
  computeWilsonPairs,
  easeOutCubic,
  isBinomOdd,
  popcount,
} from '../engine/mathUtils';
import {
  dotPoint,
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCircle,
  roughCurvedArrow,
  roughLine,
  roughPolygon,
  roughRoundRect,
} from '../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../types/proof';

// =========================================================================
// 6. Ch. 5: Thm 5.4: Wilson's Inverse-Pairing Wheel (p ∈ {5,7,11,13,17})
// =========================================================================
const WILSON_PRIMES = [5, 7, 11, 13, 17];

export const wilsonWheelProof: ProofModule = {
  id: 'wilson-wheel',
  chapter: 5,
  badge: 'Thm 5.4',
  title: "Wilson's Inverse-Pairing Wheel",
  stage: 'Thm',
  hint: 'Switch prime p ∈ {5, 7, 11, 13, 17}',
  slider: {
    label: 'Prime p',
    min: 0,
    max: WILSON_PRIMES.length - 1,
    step: 1,
    defaultValue: 2, // p = 11
    formatValue: (v) => `p = ${WILSON_PRIMES[clamp(Math.round(v), 0, WILSON_PRIMES.length - 1)]}`,
  },
  steps: [
    {
      label: '1 · Units (Z/pZ)ˣ',
      duration: 2300,
      chips: (idx) => {
        const p = WILSON_PRIMES[clamp(Math.round(idx), 0, WILSON_PRIMES.length - 1)];
        return [
          { text: `(Z/${p}Z)ˣ = {1, …, ${p - 1}}`, tag: 'wheel', tone: 'blue' },
          { text: `p − 1 = ${p - 1} units`, tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Fixed Poles ±1',
      duration: 2500,
      chips: (idx) => {
        const p = WILSON_PRIMES[clamp(Math.round(idx), 0, WILSON_PRIMES.length - 1)];
        return [
          { text: `a² ≡ 1 (mod ${p}) ⇔ a ∈ {1, ${p - 1}}`, tag: 'poles', tone: 'red' },
          { text: `1 · (${p - 1}) ≡ −1`, tag: 'poles', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Inverse Chords',
      duration: 2700,
      chips: (idx) => {
        const p = WILSON_PRIMES[clamp(Math.round(idx), 0, WILSON_PRIMES.length - 1)];
        const { pairs } = computeWilsonPairs(p);
        return [
          { text: `${pairs.length} pairs: a · a⁻¹ ≡ 1`, tag: 'pairs', tone: 'violet' },
          { text: `∏(middle) ≡ 1 (mod ${p})`, tag: 'pairs', tone: 'blue' },
        ];
      },
    },
    {
      label: '4 · (p−1)! ≡ −1',
      duration: 2800,
      isResult: true,
      chips: (idx) => {
        const p = WILSON_PRIMES[clamp(Math.round(idx), 0, WILSON_PRIMES.length - 1)];
        return [
          { text: `(${p - 1})! ≡ 1 · 1^${(p - 3) / 2} · (−1)`, tag: 'poles', tone: 'gold' },
          { text: `(${p - 1})! ≡ −1 (mod ${p})`, tag: 'result', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const prime = WILSON_PRIMES[clamp(Math.round(param), 0, WILSON_PRIMES.length - 1)];
    const { pairs } = computeWilsonPairs(prime);
    const prog = easeOutCubic(t);

    const cx = layout.leftCx;
    const cy = layout.leftCy;
    const R = Math.min(layout.leftW * 0.35, layout.safeH * 0.39, 160);
    const n = prime - 1;

    roughCircle(ctx, cx, cy, R, {
      stroke: hoverTag === 'wheel' ? pal.blue : pal.ghost,
      lw: hoverTag === 'wheel' ? 2.8 : 1.7,
      dash: [5, 5],
      seed: 7100,
    });

    // Place 1 at top (0), p-1 at bottom (n/2), others symmetrically around
    const pos = (a: number): [number, number] => {
      // Arrange 1 at top, p-1 at bottom, 2..(p-2) around
      let slot = 0;
      if (a === 1) slot = 0;
      else if (a === prime - 1) slot = n / 2;
      else if (a <= n / 2) slot = a - 1;
      else slot = a;
      const ang = -Math.PI / 2 + (slot / n) * Math.PI * 2;
      return [cx + Math.cos(ang) * R, cy + Math.sin(ang) * R];
    };

    const chordPalette = [pal.blue, pal.violet, pal.green, pal.gold, pal.accent, pal.blue, pal.violet];

    // Step 2+: Sketchy curved chords pairing a <-> a^-1
    if (stepIdx >= 2) {
      const pairSpot = hoverTag === 'pairs';
      const total = pairs.length;
      const animLimit = stepIdx === 2 ? prog * total : total;

      pairs.forEach(([a, inv], i) => {
        const localP = clamp(animLimit - i, 0, 1);
        if (localP <= 0.01) return;
        const [x1, y1] = pos(a);
        const [x2, y2] = pos(inv);
        const mx = (x1 + x2) * 0.5;
        const my = (y1 + y2) * 0.5;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const chordLen = Math.hypot(dx, dy) || 1;
        // Pull toward center AND bend slightly orthogonally so diametric chords never stack
        const pull = 0.24 + (i % 3) * 0.06;
        const bend = (i % 2 === 0 ? 1 : -1) * Math.min(34, chordLen * 0.14);
        const cpx = mx * (1 - pull) + cx * pull + (-dy / chordLen) * bend;
        const cpy = my * (1 - pull) + cy * pull + (dx / chordLen) * bend;
        const col = chordPalette[i % chordPalette.length];

        roughCurvedArrow(ctx, x1, y1, cpx, cpy, x2, y2, {
          stroke: col,
          lw: pairSpot ? 3.2 : 2.1,
          bothEnds: true,
          headSize: 7,
          progress: easeOutCubic(localP),
          alpha: hoverTag && !pairSpot && hoverTag !== 'result' ? 0.25 : 0.9,
          seed: 7300 + i * 47,
        });

        if (localP > 0.7) {
          // Stagger label along quadratic bezier (u = 0.34 or 0.66) to avoid center crowding
          const u = i % 2 === 0 ? 0.34 : 0.66;
          const mu = 1 - u;
          const lx = mu * mu * x1 + 2 * mu * u * cpx + u * u * x2;
          const ly = mu * mu * y1 + 2 * mu * u * cpy + u * u * y2;
          handLabel(ctx, `${a}·${inv}≡1`, lx, ly, {
            size: prime >= 17 ? 13 : 15,
            color: col,
            halo: pal.halo,
            alpha: hoverTag && !pairSpot ? 0.3 : 0.95,
          });
        }
      });
    }

    // Step 1+: Fixed poles axis 1 <-> p-1
    if (stepIdx >= 1) {
      const [x1, y1] = pos(1);
      const [x2, y2] = pos(prime - 1);
      const poleSpot = hoverTag === 'poles' || hoverTag === 'result';
      roughLine(ctx, x1, y1 + 14, x2, y2 - 14, {
        stroke: pal.red,
        lw: poleSpot ? 3.2 : 2.2,
        dash: [7, 5],
        alpha: (stepIdx === 1 ? prog : 1) * (hoverTag && !poleSpot ? 0.25 : 0.85),
        seed: 7550,
      });
    }

    // Nodes 1 .. p-1
    for (let a = 1; a <= n; a++) {
      const [px, py] = pos(a);
      const isPole = a === 1 || a === prime - 1;
      const fill = isPole
        ? stepIdx >= 1
          ? pal.red
          : pal.blue
        : stepIdx >= 2
        ? pal.violet
        : pal.blue;

      dotPoint(ctx, px, py, isPole ? 8 : 6, fill, pal.bg, 2);

      const dx = px - cx;
      const dy = py - cy;
      const dLen = Math.hypot(dx, dy) || 1;
      const lx = px + (dx / dLen) * 24;
      const ly = py + (dy / dLen) * 24;
      const lbl = a === prime - 1 ? `${a} (−1)` : a === 1 ? `1 (+1)` : `${a}`;
      handLabel(ctx, lbl, lx, ly, {
        size: isPole ? 20 : 18,
        color: isPole && stepIdx >= 1 ? pal.red : pal.ink,
        halo: pal.halo,
      });
    }

    // Result badge inside bottom corner if final step
    if (stepIdx === 3) {
      handLabel(ctx, `(${prime - 1})! ≡ −1 (mod ${prime})`, cx, cy + R + 46, {
        size: 24,
        color: pal.green,
        halo: pal.halo,
        alpha: prog,
      });
    }

    const pairLines: SummaryLine[] = pairs.slice(0, 4).map(([a, inv], i) => ({
      text: `${a} · ${inv} = ${a * inv} ≡ 1`,
      color: chordPalette[i % chordPalette.length],
      size: 19,
      tag: 'pairs',
    }));
    if (pairs.length > 4) {
      pairLines.push({
        text: `… (${pairs.length} inverse pairs)`,
        color: pal.muted,
        size: 17,
        tag: 'pairs',
      });
    }

    const summary: SummaryLine[] = [
      { text: `Prime p = ${prime}`, color: pal.blue, tag: 'wheel' },
      { text: `Fixed poles: 1, ${prime - 1} ≡ −1`, color: pal.red, tag: 'poles' },
      ...pairLines,
      {
        text: `(${prime - 1})! ≡ 1 · (−1) ≡ −1`,
        color: pal.green,
        divider: true,
        tag: 'result',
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
      'WILSON PAIRING',
      summary,
      hoverTag,
      7900
    );
  },
};

// =========================================================================
// 7. Ch. 5: Thm 5.13: Lucas's Theorem & Pascal mod 2 (Rows 0..15)
// =========================================================================
export const lucasSierpinskiProof: ProofModule = {
  id: 'lucas-sierpinski',
  chapter: 5,
  badge: 'Thm 5.13',
  title: "Lucas's Theorem & Pascal mod 2",
  stage: 'Thm',
  hint: 'Slide row n ∈ [0..15] · hover cells',
  slider: {
    label: 'Row n',
    min: 0,
    max: 15,
    step: 1,
    defaultValue: 10,
    formatValue: (v) => {
      const n = clamp(Math.round(v), 0, 15);
      return `n = ${n} (${n.toString(2).padStart(4, '0')}₂)`;
    },
  },
  steps: [
    {
      label: '1 · Pascal mod 2',
      duration: 2400,
      chips: () => [
        { text: `C(n,k) mod 2 ∈ {0, 1}`, tag: 'odd', tone: 'blue' },
        { text: `Rows 0 … 15`, tone: 'ink' },
      ],
    },
    {
      label: '2 · Solid Rows 2ʳ−1',
      duration: 2500,
      chips: () => [
        { text: `n ∈ {1, 3, 7, 15} = 2ʳ − 1`, tag: 'solid', tone: 'gold' },
        { text: `All entries odd!`, tag: 'solid', tone: 'gold' },
      ],
    },
    {
      label: '3 · Bit Inclusion k ⊆ n',
      duration: 2600,
      chips: (val) => {
        const n = clamp(Math.round(val), 0, 15);
        return [
          { text: `n = ${n.toString(2).padStart(4, '0')}₂`, tag: 'row', tone: 'violet' },
          { text: `C(n,k) odd ⇔ (k & ~n) = 0`, tag: 'row', tone: 'blue' },
        ];
      },
    },
    {
      label: '4 · 2^{s₂(n)} Odd Cells',
      duration: 2800,
      isResult: true,
      chips: (val) => {
        const n = clamp(Math.round(val), 0, 15);
        const s2 = popcount(n);
        return [
          { text: `s₂(${n}) = ${s2}`, tag: 'row', tone: 'violet' },
          { text: `#{odd in row ${n}} = 2^${s2} = ${1 << s2}`, tag: 'row', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, pointer }) => {
    const selN = clamp(Math.round(param), 0, 15);
    const prog = easeOutCubic(t);
    const totalRows = 16;

    const triH = Math.min(layout.safeH - 44, 380);
    const cell = clamp(Math.min(triH / totalRows, (layout.leftW - 76) / (totalRows + 1)), 14, 24);
    const topY = layout.leftCy - (totalRows * cell) / 2 + 6;
    const cx = layout.leftCx + 10;

    let hoveredCell: { n: number; k: number; odd: boolean } | null = null;
    const solidRows = new Set([0, 1, 3, 7, 15]);
    const maxRowAnim = stepIdx === 0 ? Math.max(1, Math.ceil(prog * totalRows)) : totalRows;

    for (let n = 0; n < maxRowAnim; n++) {
      const rowW = (n + 1) * cell;
      const rx0 = cx - rowW / 2;
      const ry = topY + n * cell;
      const isSelectedRow = n === selN && stepIdx >= 2;
      const isSolid = solidRows.has(n) && stepIdx >= 1;

      // Subtle row band highlight for selected row n
      if (isSelectedRow) {
        roughRoundRect(ctx, rx0 - 8, ry - 2, rowW + 16, cell + 4, 6, {
          fill: pal.violetSoft,
          stroke: pal.violet,
          lw: 2,
          seed: 8100 + n,
        });
      }

      // Row index label on left edge for key rows
      if (n === selN || solidRows.has(n) || n % 4 === 0) {
        handLabel(ctx, `${n}`, rx0 - 16, ry + cell / 2, {
          size: n === selN ? 17 : 13,
          color: n === selN ? pal.violet : isSolid ? pal.gold : pal.muted,
          align: 'right',
        });
      }

      for (let k = 0; k <= n; k++) {
        const odd = isBinomOdd(n, k);
        const x = rx0 + k * cell;
        const y = ry;
        const pad = 1.6;

        // Check pointer hover
        if (
          pointer &&
          pointer.x >= x &&
          pointer.x <= x + cell &&
          pointer.y >= y &&
          pointer.y <= y + cell
        ) {
          hoveredCell = { n, k, odd };
        }

        const isHov = hoveredCell && hoveredCell.n === n && hoveredCell.k === k;
        const dimForSolid = hoverTag === 'solid' && !solidRows.has(n);
        const dimForRow = hoverTag === 'row' && n !== selN;

        let fill = odd ? pal.blue : 'transparent';
        let stroke = odd ? pal.blue : pal.ghost;
        let alpha = dimForSolid || dimForRow ? 0.22 : 1;

        if (isSelectedRow) {
          fill = odd ? pal.green : pal.cardBg;
          stroke = odd ? pal.green : pal.ghost;
        } else if (isSolid && odd && stepIdx === 1) {
          fill = pal.gold;
          stroke = pal.gold;
        }

        if (isHov) {
          stroke = pal.red;
          alpha = 1;
        }

        ctx.save();
        ctx.globalAlpha = alpha * (odd ? 0.85 : 0.45);
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.roundRect(x + pad, y + pad, cell - pad * 2, cell - pad * 2, 3);
        if (odd || isSelectedRow) ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = isHov ? 2.4 : odd ? 1.2 : 0.8;
        ctx.stroke();
        ctx.restore();
      }
    }

    // Outer Sierpinski triangle frame
    const baseHalf = (totalRows * cell) / 2 + 8;
    roughPolygon(
      ctx,
      [
        [cx, topY - 12],
        [cx - baseHalf, topY + totalRows * cell + 6],
        [cx + baseHalf, topY + totalRows * cell + 6],
      ],
      {
        stroke: pal.ghost,
        lw: 1.5,
        dash: [5, 5],
        seed: 8500,
      }
    );

    const inspectN = hoveredCell ? hoveredCell.n : selN;
    const inspectK = hoveredCell ? hoveredCell.k : Math.min(selN, selN & 0b1010);
    const inspectOdd = isBinomOdd(inspectN, inspectK);
    const s2 = popcount(selN);

    const summary: SummaryLine[] = [
      { text: `Row n = ${selN} = (${selN.toString(2).padStart(4, '0')})₂`, color: pal.violet, tag: 'row' },
      { text: `Solid rows: 0, 1, 3, 7, 15`, color: pal.gold, size: 19, tag: 'solid' },
      {
        text: `Cell (${inspectN}, ${inspectK}):`,
        color: pal.muted,
        size: 18,
        divider: true,
        tag: 'row',
      },
      {
        text: `k = (${inspectK.toString(2).padStart(4, '0')})₂ ${inspectOdd ? '⊆' : '⊈'} (${inspectN.toString(2).padStart(4, '0')})₂`,
        color: inspectOdd ? pal.green : pal.red,
        size: 19,
        tag: 'row',
      },
      {
        text: `C(${inspectN},${inspectK}) ≡ ${inspectOdd ? 1 : 0} (mod 2)`,
        color: inspectOdd ? pal.green : pal.red,
        tag: 'odd',
      },
      {
        text: `#{odd} = 2^s₂(${selN}) = 2^${s2} = ${1 << s2}`,
        color: pal.green,
        divider: true,
        tag: 'row',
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
      'LUCAS BIT-MASK LAW',
      summary,
      hoverTag,
      8900
    );
  },
};

// =========================================================================
// 19. Ch. 5: Lem 5.15 (Fig 5.4): Non-Coprime Euler Stabilization Lasso
// =========================================================================
interface LassoPreset {
  a: number;
  n: number;
  targetK: number;
  primeNote: string;
}

const LASSO_PRESETS: LassoPreset[] = [
  { a: 6, n: 100, targetK: 2025, primeNote: '100 = 2²·5², v₂=2' },
  { a: 2, n: 20, targetK: 2025, primeNote: '20 = 2²·5, v₂=2' },
  { a: 6, n: 40, targetK: 103, primeNote: '40 = 2³·5, v₂=3' },
  { a: 10, n: 24, targetK: 99, primeNote: '24 = 2³·3, v₂=3' },
];

export const eulerLassoProof: ProofModule = {
  id: 'euler-lasso',
  chapter: 5,
  badge: 'Lem 5.15',
  title: 'Non-Coprime Euler Lasso',
  stage: 'Thm',
  hint: 'Switch non-coprime pair (a, n)',
  slider: {
    label: 'Base mod n',
    min: 0,
    max: LASSO_PRESETS.length - 1,
    step: 1,
    defaultValue: 0, // 6^k mod 100 matching Fig 5.4
    formatValue: (v) => {
      const pr = LASSO_PRESETS[clamp(Math.round(v), 0, LASSO_PRESETS.length - 1)];
      return `${pr.a}^k mod ${pr.n} (φ=${computeEulerLasso(pr.a, pr.n).phiN})`;
    },
  },
  steps: [
    {
      label: '1 · Preperiod Tail',
      duration: 2400,
      chips: (idx) => {
        const pr = LASSO_PRESETS[clamp(Math.round(idx), 0, LASSO_PRESETS.length - 1)];
        const las = computeEulerLasso(pr.a, pr.n);
        return [
          { text: `gcd(${pr.a}, ${pr.n}) > 1`, tag: 'tail', tone: 'red' },
          { text: `Tail length k₀ = ${las.preperiod}`, tag: 'tail', tone: 'gold' },
        ];
      },
    },
    {
      label: '2 · Pure Cycle Loop',
      duration: 2600,
      chips: (idx) => {
        const pr = LASSO_PRESETS[clamp(Math.round(idx), 0, LASSO_PRESETS.length - 1)];
        const las = computeEulerLasso(pr.a, pr.n);
        return [
          { text: `Cycle period L = ${las.period}`, tag: 'cycle', tone: 'blue' },
          { text: `L | φ(${pr.n}) = ${las.phiN}`, tag: 'cycle', tone: 'violet' },
        ];
      },
    },
    {
      label: '3 · φ(n) ≥ e Threshold',
      duration: 2600,
      chips: (idx) => {
        const pr = LASSO_PRESETS[clamp(Math.round(idx), 0, LASSO_PRESETS.length - 1)];
        const las = computeEulerLasso(pr.a, pr.n);
        return [
          { text: `φ(${pr.n}) = ${las.phiN} ≥ ${las.preperiod}`, tag: 'thresh', tone: 'green' },
          { text: `k ≥ φ(n) lands inside cycle!`, tag: 'thresh', tone: 'blue' },
        ];
      },
    },
    {
      label: '4 · Universal Reduction',
      duration: 2900,
      isResult: true,
      chips: (idx) => {
        const pr = LASSO_PRESETS[clamp(Math.round(idx), 0, LASSO_PRESETS.length - 1)];
        const las = computeEulerLasso(pr.a, pr.n);
        const red = las.reducedExp(pr.targetK);
        const ans = las.evalMod(pr.targetK);
        return [
          { text: `${pr.a}^${pr.targetK} ≡ ${pr.a}^${red} ≡ ${ans} (mod ${pr.n})`, tag: 'eval', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const pr = LASSO_PRESETS[clamp(Math.round(param), 0, LASSO_PRESETS.length - 1)];
    const las = computeEulerLasso(pr.a, pr.n);
    const prog = easeOutCubic(t);

    const cy = layout.leftCy + 6;
    const cycleR = Math.min(layout.leftW * 0.24, layout.safeH * 0.34, 118);
    const tailCount = las.tail.length;
    const tailStep = Math.min(82, (layout.leftW - cycleR * 2 - 90) / Math.max(1, tailCount));
    const totalW = tailCount * tailStep + cycleR * 2;
    const tailX0 = layout.leftCx - totalW / 2 + 24;
    const cycleCx = tailX0 + tailCount * tailStep + cycleR;

    // Positions of cycle nodes: entry node (k = preperiod) sits at 9 o'clock (angle = π)
    const cyclePos = (idx: number): [number, number] => {
      const ang = Math.PI + (idx / las.cycle.length) * Math.PI * 2;
      return [cycleCx + Math.cos(ang) * cycleR, cy + Math.sin(ang) * cycleR];
    };

    const tailPos = (idx: number): [number, number] => [
      tailX0 + idx * tailStep,
      cy,
    ];

    // Section labels above lasso (generous clearance above top cycle node k-label)
    const headerY = Math.max(layout.safeTop + 16, cy - cycleR - 56);
    handLabel(ctx, `Transient Tail (k < ${las.preperiod})`, tailX0 + ((tailCount - 1) * tailStep) / 2, headerY, {
      size: 16,
      color: pal.gold,
      halo: pal.halo,
    });
    handLabel(ctx, `Periodic Cycle (L = ${las.period} | φ(${pr.n})=${las.phiN})`, cycleCx, headerY, {
      size: 17,
      color: pal.blue,
      halo: pal.halo,
    });

    // Subtle dashed loop guide
    roughCircle(ctx, cycleCx, cy, cycleR, {
      stroke: pal.ghost,
      lw: 1.4,
      dash: [5, 5],
      alpha: stepIdx >= 1 ? 0.8 : 0.3,
      seed: 19100,
    });

    // 1. Tail edges: tail[0] -> tail[1] -> ... -> cycle[0]
    const tailSpot = hoverTag === 'tail';
    const tailAlpha = hoverTag && !tailSpot && hoverTag !== 'thresh' ? 0.28 : 0.95;
    for (let i = 0; i < tailCount; i++) {
      const [x1, y1] = tailPos(i);
      const [x2, y2] = i + 1 < tailCount ? tailPos(i + 1) : cyclePos(0);
      const lp = stepIdx === 0 ? clamp(prog * tailCount - i, 0, 1) : 1;
      if (lp <= 0.02) continue;
      const sx1 = x1 + 22;
      const sx2 = x2 - 24;
      roughArrow(ctx, sx1, y1, sx1 + (sx2 - sx1) * lp, y2, {
        stroke: pal.gold,
        lw: tailSpot ? 3.2 : 2.3,
        dash: [6, 4],
        headSize: 8,
        alpha: tailAlpha,
        seed: 19200 + i * 31,
      });
      if (lp > 0.65) {
        handLabel(ctx, `×${pr.a}`, (sx1 + sx2) / 2, y1 - 15, {
          size: 15,
          color: pal.gold,
          halo: pal.halo,
          alpha: tailAlpha,
        });
      }
    }

    // 2. Cycle curved arrows: cycle[i] -> cycle[(i+1)%L]
    if (stepIdx >= 1) {
      const cycleSpot = hoverTag === 'cycle' || hoverTag === 'eval';
      const cAlpha = hoverTag && !cycleSpot && hoverTag !== 'thresh' ? 0.25 : 0.95;
      const L = las.cycle.length;
      const edgeProg = stepIdx === 1 ? prog * L : L;

      for (let i = 0; i < L; i++) {
        const lp = clamp(edgeProg - i, 0, 1);
        if (lp <= 0.02) continue;
        const [x1, y1] = cyclePos(i);
        const [x2, y2] = cyclePos((i + 1) % L);
        const ang1 = Math.atan2(y1 - cy, x1 - cycleCx);
        const ang2 = Math.atan2(y2 - cy, x2 - cycleCx);
        const sx1 = x1 + Math.cos(ang1 + Math.PI / 2) * 20;
        const sy1 = y1 + Math.sin(ang1 + Math.PI / 2) * 20;
        const sx2 = x2 + Math.cos(ang2 - Math.PI / 2) * 20;
        const sy2 = y2 + Math.sin(ang2 - Math.PI / 2) * 20;

        // Bow outward slightly along the circle
        const midAng = ang1 + Math.PI / L;
        const cpx = cycleCx + Math.cos(midAng) * (cycleR * 1.14);
        const cpy = cy + Math.sin(midAng) * (cycleR * 1.14);

        roughCurvedArrow(ctx, sx1, sy1, cpx, cpy, sx2, sy2, {
          stroke: pal.blue,
          lw: cycleSpot ? 3.2 : 2.3,
          headSize: 8,
          progress: easeOutCubic(lp),
          alpha: cAlpha,
          seed: 19300 + i * 37,
        });
      }
    }

    // 3. Tail nodes
    las.tail.forEach((node, i) => {
      const [px, py] = tailPos(i);
      roughCircle(ctx, px, py, 21, {
        fill: pal.goldSoft,
        stroke: pal.gold,
        lw: tailSpot ? 3 : 2.1,
        alpha: tailAlpha,
        seed: 19400 + i * 29,
      });
      handLabel(ctx, `${node.val}`, px, py + 1, {
        size: 20,
        color: pal.ink,
        halo: pal.halo,
        alpha: tailAlpha,
      });
      handLabel(ctx, `k=${node.k}`, px, py + 33, {
        size: 15,
        color: pal.gold,
        halo: pal.halo,
        alpha: tailAlpha,
      });
    });

    // 4. Cycle nodes
    const targetVal = las.evalMod(pr.targetK);
    const reducedK = las.reducedExp(pr.targetK);
    las.cycle.forEach((node, i) => {
      const [px, py] = cyclePos(i);
      const isEntry = i === 0;
      const isTarget = stepIdx >= 3 && node.val === targetVal;
      const fill = isTarget ? pal.greenSoft : isEntry ? pal.violetSoft : pal.blueSoft;
      const stroke = isTarget ? pal.green : isEntry ? pal.violet : pal.blue;

      roughCircle(ctx, px, py, isTarget ? 24 : 21, {
        fill,
        stroke,
        lw: isTarget ? 3.2 : 2.1,
        alpha: stepIdx >= 1 ? 1 : 0.35,
        seed: 19500 + i * 29,
        doubleStroke: isTarget,
      });
      handLabel(ctx, `${node.val}`, px, py + 1, {
        size: isTarget ? 22 : 20,
        color: isTarget ? pal.green : pal.ink,
        halo: pal.halo,
        alpha: stepIdx >= 1 ? 1 : 0.35,
      });

      const ang = Math.PI + (i / las.cycle.length) * Math.PI * 2;
      const lx = isEntry ? px - 6 : px + Math.cos(ang) * 35;
      const ly = isEntry ? py + 34 : py + Math.sin(ang) * 35;
      handLabel(ctx, `k=${node.k}`, lx, ly, {
        size: 14,
        color: isTarget ? pal.green : isEntry ? pal.violet : pal.muted,
        halo: pal.halo,
        alpha: stepIdx >= 1 ? 1 : 0.35,
      });
    });

    // Center cycle badge
    if (stepIdx >= 2) {
      handLabel(ctx, `k ≥ ${las.preperiod}`, cycleCx, cy - 10, {
        size: 18,
        color: pal.violet,
        halo: pal.halo,
      });
      handLabel(ctx, `φ(${pr.n}) = ${las.phiN}`, cycleCx, cy + 12, {
        size: 17,
        color: pal.green,
        halo: pal.halo,
      });
    }

    // Bottom callout banner in Step 3
    if (stepIdx >= 3) {
      handLabel(
        ctx,
        `${pr.a}^${pr.targetK} ≡ ${pr.a}^(${las.phiN}+${pr.targetK % las.phiN}) = ${pr.a}^${reducedK} ≡ ${targetVal} (mod ${pr.n})`,
        layout.leftCx,
        Math.min(layout.safeBot - 24, cy + cycleR + 54),
        {
          size: 20,
          color: pal.green,
          halo: pal.halo,
          alpha: prog,
        }
      );
    }

    const summary: SummaryLine[] = [
      { text: `${pr.a}^k mod ${pr.n}  (${pr.primeNote})`, color: pal.blue, size: 17, tag: 'tail' },
      {
        text: `Tail: ${las.tail.map((x) => x.val).join(' → ')} (k < ${las.preperiod})`,
        color: pal.gold,
        size: 19,
        tag: 'tail',
      },
      {
        text: `Loop (L=${las.period}): ${las.cycle.map((x) => x.val).join('→')}`,
        color: pal.blue,
        size: 17,
        tag: 'cycle',
      },
      {
        text: `φ(${pr.n}) = ${las.phiN} ≥ ${las.preperiod} (safe!)`,
        color: pal.violet,
        size: 19,
        divider: true,
        tag: 'thresh',
        highlight: stepIdx === 2 ? pal.violet : undefined,
      },
      {
        text: `k=${pr.targetK} → ${las.phiN}+(${pr.targetK} mod ${las.phiN})=${reducedK}`,
        color: pal.ink,
        size: 18,
        tag: 'eval',
      },
      {
        text: `${pr.a}^${pr.targetK} ≡ ${targetVal} (mod ${pr.n})`,
        color: pal.green,
        divider: true,
        tag: 'eval',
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
      'EULER LASSO LAW',
      summary,
      hoverTag,
      19900
    );
  },
};

