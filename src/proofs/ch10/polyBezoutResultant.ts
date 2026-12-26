import { clamp, easeOutCubic } from '../../engine/math/core';
import { gcd } from '../../engine/math/numberTheory';
import {
  computeGridLayout,
  computeStageBox,
  drawCellGrid,
  drawPillBar,
  type GridCellSpec,
} from '../../engine/canvasUi';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 10: Thm 10.23: Polynomial GCD & Bézout's Identity in Q[X]
// =========================================================================
interface PolyBezoutCase {
  pill: string;
  fLabel: string;
  gLabel: string;
  euclidLine1: string;
  euclidLine2: string;
  bezoutZ: string;
  cBound: number | null; // null => shares complex root (unbounded gcd)
  gcdPoly: string;
  evalF: (n: number) => number;
  evalG: (n: number) => number;
}

const POLY_CASES: readonly PolyBezoutCase[] = [
  {
    pill: 'X²+1, X³+2',
    fLabel: 'F(X) = X² + 1',
    gLabel: 'G(X) = X³ + 2',
    euclidLine1: 'X³ + 2 = X(X² + 1) + (−X + 2)',
    euclidLine2: 'X² + 1 = (−X − 2)(−X + 2) + 5',
    bezoutZ: '(1 − 2X − X²)F + (X + 2)G = 5',
    cBound: 5,
    gcdPoly: '1',
    evalF: (n) => n * n + 1,
    evalG: (n) => n * n * n + 2,
  },
  {
    pill: 'X²+1, X+3',
    fLabel: 'F(X) = X² + 1',
    gLabel: 'G(X) = X + 3',
    euclidLine1: 'X² + 1 = (X − 3)(X + 3) + 10',
    euclidLine2: 'Constant remainder R₂ = 10 ⇒ D = 1',
    bezoutZ: '1·F + (3 − X)·G = 10',
    cBound: 10,
    gcdPoly: '1',
    evalF: (n) => n * n + 1,
    evalG: (n) => n + 3,
  },
  {
    pill: '2X+1, 3X+2',
    fLabel: 'F(X) = 2X + 1',
    gLabel: 'G(X) = 3X + 2',
    euclidLine1: '3X + 2 = (3/2)(2X + 1) + 1/2',
    euclidLine2: 'Clear denominator 2: 2G − 3F = 1',
    bezoutZ: '(−3)F + 2G = 1',
    cBound: 1,
    gcdPoly: '1',
    evalF: (n) => 2 * n + 1,
    evalG: (n) => 3 * n + 2,
  },
  {
    pill: 'Common Root!',
    fLabel: 'F(X) = X² − 1',
    gLabel: 'G(X) = X² − 3X + 2',
    euclidLine1: 'X² − 1 = 1·(X² − 3X + 2) + 3(X − 1)',
    euclidLine2: 'X² − 3X + 2 = (X − 2)(X − 1) + 0',
    bezoutZ: 'D(X) = X − 1 (common root X = 1!)',
    cBound: null,
    gcdPoly: 'X − 1',
    evalF: (n) => n * n - 1,
    evalG: (n) => n * n - 3 * n + 2,
  },
];

export const polyBezoutResultantProof: ProofModule = {
  id: 'poly-bezout-resultant',
  chapter: 10,
  badge: 'Thm 10.23',
  title: 'Polynomial Bézout & Resultant C',
  stage: 'Thm',
  hint: 'Switch pair or click n = 0..7',
  slider: {
    label: 'Polynomial pair (F, G)',
    min: 0,
    max: POLY_CASES.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => {
      const c = POLY_CASES[clamp(Math.round(v), 0, POLY_CASES.length - 1)];
      return c.cBound ? `${c.pill} · C = ${c.cBound}` : `${c.pill} · D = ${c.gcdPoly}`;
    },
  },
  defaultExtra: { nVal: 2 },
  steps: [
    {
      label: '1 · Degree-Drop Euclid in ℚ[X]',
      duration: 2400,
      chips: (param) => {
        const c = POLY_CASES[clamp(Math.round(param), 0, POLY_CASES.length - 1)];
        return [
          { text: `${c.fLabel},  ${c.gLabel}`, tag: 'thm-10.23-euclid', tone: 'blue' },
          { text: `deg Rₖ strictly drops ⇒ D = ${c.gcdPoly}`, tag: 'thm-10.23-euclid', tone: 'gold' },
        ];
      },
    },
    {
      label: '2 · Back-Substitute AF + BG = D',
      duration: 2400,
      chips: (param) => {
        const c = POLY_CASES[clamp(Math.round(param), 0, POLY_CASES.length - 1)];
        return [
          { text: `A(X)F(X) + B(X)G(X) = ${c.gcdPoly} in ℚ[X]`, tag: 'thm-10.23-bezout', tone: 'green' },
        ];
      },
    },
    {
      label: '3 · Clear Denominators ⇒ A₀F + B₀G = C',
      duration: 2500,
      chips: (param) => {
        const c = POLY_CASES[clamp(Math.round(param), 0, POLY_CASES.length - 1)];
        return c.cBound
          ? [
              { text: `${c.bezoutZ}`, tag: 'thm-10.23-clear', tone: 'violet' },
              { text: `Resultant ceiling C = ${c.cBound}`, tag: 'thm-10.23-clear', tone: 'gold' },
            ]
          : [{ text: `deg D = 1 ≥ 1 ⇒ NO constant C exists!`, tag: 'thm-10.23-clear', tone: 'red' }];
      },
    },
    {
      label: '4 · Uniform Bound gcd(F(n), G(n)) | C',
      duration: 2600,
      isResult: true,
      chips: (param, st) => {
        const c = POLY_CASES[clamp(Math.round(param), 0, POLY_CASES.length - 1)];
        const n = clamp(Math.round(st.nVal ?? 2), 0, 7);
        const g = gcd(Math.abs(c.evalF(n)), Math.abs(c.evalG(n)));
        return c.cBound
          ? [
              { text: `n = ${n}: gcd(${c.evalF(n)}, ${c.evalG(n)}) = ${g} | ${c.cBound}`, tag: 'thm-10.23-bound', tone: 'green' },
              { text: `Uniform ∀ n ∈ ℤ · □`, tag: 'thm-10.23-bound', tone: 'gold' },
            ]
          : [
              { text: `n = ${n}: gcd = ${g} grows with |n − 1|`, tag: 'thm-10.23-bound', tone: 'red' },
              { text: `Unbounded · □`, tag: 'thm-10.23-bound', tone: 'red' },
            ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const idx = clamp(Math.round(param), 0, POLY_CASES.length - 1);
    const c = POLY_CASES[idx];
    const nVal = clamp(Math.round(extra.nVal ?? 2), 0, 7);
    const prog = easeOutCubic(t);

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      POLY_CASES.map((pc, k) => ({
        id: `pb-preset-${k}`,
        label: pc.pill,
        active: idx === k,
        tone: pc.cBound ? 'blue' : 'red',
        onClick: () => setParam?.(k),
      })),
      registerRegion,
      { pillW: 94, gap: 6, fontSize: 11, seedBase: 102310 }
    );

    const stage = computeStageBox(layout, {
      topY: pillBot + 14,
      bottomPad: 14,
      sidePad: 16,
    });

    // Upper Euclid staircase (3 compact tiers)
    const tierH = 38;
    const tierGap = 10;
    const tierW = stage.w - 8;
    const tx = stage.x + 4;
    const t0y = stage.y + 4;
    const t1y = t0y + tierH + tierGap;
    const t2y = t1y + tierH + tierGap;

    roughRoundRect(ctx, tx, t0y, tierW, tierH, 9, {
      fill: pal.blueSoft,
      stroke: pal.blue,
      lw: hoverTag === 'thm-10.23-euclid' ? 2.6 : 1.7,
      seed: 102330,
    });
    handLabel(ctx, `Step 1 · ${c.euclidLine1}`, stage.cx, t0y + tierH / 2, { size: 13, color: pal.ink });

    roughArrow(ctx, stage.cx, t0y + tierH + 1, stage.cx, t1y - 1, {
      stroke: pal.blue,
      lw: 1.8,
      headSize: 6,
      alpha: prog,
      seed: 102340,
    });

    roughRoundRect(ctx, tx, t1y, tierW, tierH, 9, {
      fill: stepIdx >= 1 ? pal.greenSoft : pal.cardBg,
      stroke: stepIdx >= 1 ? pal.green : pal.cardBorder,
      lw: stepIdx >= 1 ? 2 : 1.3,
      seed: 102350,
    });
    handLabel(ctx, `Step 2 · ${c.euclidLine2}`, stage.cx, t1y + tierH / 2, {
      size: 13,
      color: stepIdx >= 1 ? pal.ink : pal.muted,
    });

    roughArrow(ctx, stage.cx, t1y + tierH + 1, stage.cx, t2y - 1, {
      stroke: c.cBound ? pal.violet : pal.red,
      lw: 1.8,
      headSize: 6,
      alpha: stepIdx >= 2 ? prog : 0.35,
      seed: 102360,
    });

    roughRoundRect(ctx, tx, t2y, tierW, tierH, 9, {
      fill: stepIdx >= 2 ? (c.cBound ? pal.violetSoft : pal.redSoft) : pal.cardBg,
      stroke: stepIdx >= 2 ? (c.cBound ? pal.violet : pal.red) : pal.cardBorder,
      lw: stepIdx >= 2 ? 2.2 : 1.3,
      seed: 102370,
    });
    handLabel(ctx, `ℤ[X] Identity · ${c.bezoutZ}`, stage.cx, t2y + tierH / 2, {
      size: 13,
      color: stepIdx >= 2 ? (c.cBound ? pal.violet : pal.red) : pal.muted,
    });

    // Lower live integer verification strip n = 0..7
    const stripTop = t2y + tierH + 26;
    handLabel(
      ctx,
      c.cBound
        ? `Live Check across n = 0..7: every gcd(F(n), G(n)) divides C = ${c.cBound}`
        : `Live Check across n = 0..7: common factor (n − 1) makes gcd unbounded!`,
      stage.cx,
      stripTop - 10,
      { size: 12, color: c.cBound ? pal.gold : pal.red }
    );

    const grid = computeGridLayout(layout, 1, 8, {
      topY: stripTop + 2,
      bottomPad: 46,
      sidePad: 18,
      maxCellW: 58,
      maxCellH: 58,
      gapX: 4,
    });

    const cells: GridCellSpec[] = [];
    for (let n = 0; n < 8; n++) {
      const fn = c.evalF(n);
      const gn = c.evalG(n);
      const g = gcd(Math.abs(fn), Math.abs(gn));
      const hitsMax = c.cBound !== null && g === c.cBound;
      const isSelected = n === nVal;
      cells.push({
        id: `pb-n-${n}`,
        row: 0,
        col: n,
        label: `${g}`,
        subLabel: `n=${n}`,
        tone: c.cBound === null ? (g >= 4 ? 'red' : 'gold') : hitsMax ? 'gold' : 'green',
        active: isSelected,
        lw: isSelected ? 2.8 : 1.5,
        hoverTag: 'thm-10.23-bound',
        onClick: () => setExtra?.('nVal', n),
      });
    }

    drawCellGrid(ctx, pal, grid, cells, registerRegion, {
      inset: 1,
      radius: 7,
      fontSize: grid.cellW >= 42 ? 15 : 12,
      subFontSize: grid.cellW >= 42 ? 10 : 8,
      seedBase: 102500,
    });

    // Selected n readout at bottom
    const fnSel = c.evalF(nVal);
    const gnSel = c.evalG(nVal);
    const gSel = gcd(Math.abs(fnSel), Math.abs(gnSel));
    handLabel(
      ctx,
      `n = ${nVal}:  F(${nVal}) = ${fnSel},  G(${nVal}) = ${gnSel}  ⇒  gcd = ${gSel}${c.cBound ? `  |  C = ${c.cBound} ✓` : '  (divisible by |n−1|)'}`,
      stage.cx,
      grid.gy + grid.totalH + 22,
      { size: 13, color: c.cBound ? pal.green : pal.red }
    );

    const summary: SummaryLine[] = [
      { text: c.fLabel, color: pal.blue, size: 15, tag: 'thm-10.23-euclid' },
      { text: c.gLabel, color: pal.blue, size: 15, tag: 'thm-10.23-euclid' },
      { text: `Monic gcd D(X) = ${c.gcdPoly}`, color: pal.green, size: 15, divider: true, tag: 'thm-10.23-bezout' },
      {
        text: c.cBound ? `Cleared constant C = ${c.cBound}` : `No constant C (shared root 1)`,
        color: c.cBound ? pal.violet : pal.red,
        size: 15,
        tag: 'thm-10.23-clear',
      },
      {
        text: `n = ${nVal}: gcd(${fnSel}, ${gnSel}) = ${gSel}`,
        color: pal.gold,
        size: 15,
        divider: true,
        tag: 'thm-10.23-bound',
      },
      {
        text: c.cBound ? `∀ n ∈ ℤ: gcd(F(n),G(n)) | ${c.cBound} ✓` : `gcd grows without bound ✗`,
        color: c.cBound ? pal.green : pal.red,
        size: 15,
        tag: 'thm-10.23-bound',
        highlight: stepIdx === 3 ? (c.cBound ? pal.green : pal.red) : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'POLYNOMIAL BÉZOUT BOUND',
      summary,
      hoverTag,
      102900
    );
  },
};
