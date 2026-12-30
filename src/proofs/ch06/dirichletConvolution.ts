import { clamp, easeOutCubic } from '../../engine/math/core';
import { getDivisors, mobius } from '../../engine/math/numberTheory';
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
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 6: Thm 6.12: Ring Properties of Dirichlet Convolution
// =========================================================================
interface ConvCase {
  n: number;
  m1: number;
  m2: number;
  label: string;
  pill: string;
}

const CONV_CASES: readonly ConvCase[] = [
  { n: 6, m1: 2, m2: 3, label: '6 = 2 · 3', pill: 'n=6 (2·3)' },
  { n: 10, m1: 2, m2: 5, label: '10 = 2 · 5', pill: 'n=10 (2·5)' },
  { n: 12, m1: 4, m2: 3, label: '12 = 2² · 3', pill: 'n=12 (4·3)' },
  { n: 18, m1: 2, m2: 9, label: '18 = 2 · 3²', pill: 'n=18 (2·9)' },
  { n: 24, m1: 8, m2: 3, label: '24 = 2³ · 3', pill: 'n=24 (8·3)' },
];

function sigma(n: number): number {
  let s = 0;
  for (const d of getDivisors(n)) s += d;
  return s;
}

function fmtSigned(v: number): string {
  return v < 0 ? `(−${Math.abs(v)})` : `${v}`;
}

function fmtVal(v: number): string {
  return v < 0 ? `−${Math.abs(v)}` : `${v}`;
}

export const dirichletConvolutionProof: ProofModule = {
  id: 'dirichlet-convolution',
  chapter: 6,
  badge: 'Thm 6.12',
  title: 'Dirichlet Convolution Lattice',
  stage: 'Thm',
  hint: 'Pick n or click any divisor cell',
  slider: {
    label: 'Composite n = m₁ · m₂',
    min: 0,
    max: CONV_CASES.length - 1,
    step: 1,
    defaultValue: 2,
    formatValue: (v) => {
      const c = CONV_CASES[clamp(Math.round(v), 0, CONV_CASES.length - 1)];
      return `n = ${c.label} · σ(n) = ${sigma(c.n)}`;
    },
  },
  defaultExtra: { focusD: 0 },
  steps: [
    {
      label: '1 · Commutativity, Associativity & ε',
      duration: 2400,
      chips: (param) => {
        const c = CONV_CASES[clamp(Math.round(param), 0, CONV_CASES.length - 1)];
        return [
          { text: `(id * 1)(${c.n}) = ∑ d·1 = σ(${c.n}) = ${sigma(c.n)}`, tag: 'ring-laws', tone: 'blue' },
          { text: `(f * ε)(${c.n}) = f(${c.n})·1`, tag: 'ring-laws', tone: 'violet' },
        ];
      },
    },
    {
      label: '2 · Recursive Dirichlet Inverse f⁻¹',
      duration: 2500,
      chips: (param) => {
        const c = CONV_CASES[clamp(Math.round(param), 0, CONV_CASES.length - 1)];
        return [
          { text: `1\u2004⁻¹ = μ  since  ∑ μ(d) = ε(${c.n}) = 0  (d | ${c.n})`, tag: 'dir-inv', tone: 'green' },
          { text: `Invertible ⇔ f(1) ≠ 0`, tag: 'dir-inv', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Coprime Tensor Split (f*g)(m₁m₂)',
      duration: 2500,
      chips: (param) => {
        const c = CONV_CASES[clamp(Math.round(param), 0, CONV_CASES.length - 1)];
        return [
          { text: `gcd(${c.m1}, ${c.m2}) = 1 ⇒ Div(${c.n}) ≅ Div(${c.m1}) × Div(${c.m2})`, tag: 'mult-closure', tone: 'gold' },
          { text: `σ(${c.m1})·σ(${c.m2}) = ${sigma(c.m1)}·${sigma(c.m2)} = ${sigma(c.n)}`, tag: 'mult-closure', tone: 'green' },
        ];
      },
    },
    {
      label: '4 · Prime-Power Uniqueness ⇒ f⁻¹ Mult.',
      duration: 2600,
      isResult: true,
      chips: (param) => {
        const c = CONV_CASES[clamp(Math.round(param), 0, CONV_CASES.length - 1)];
        return [
          { text: `h(pᵉ) := f\u2004⁻¹(pᵉ) ⇒ (f*h)(pᵉ) = ε(pᵉ)`, tag: 'inv-mult', tone: 'violet' },
          { text: `μ(${c.m1})·μ(${c.m2}) = ${fmtSigned(mobius(c.m1))}·${fmtSigned(mobius(c.m2))} = ${fmtVal(mobius(c.n))}`, tag: 'inv-mult', tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const idx = clamp(Math.round(param), 0, CONV_CASES.length - 1);
    const c = CONV_CASES[idx];
    const prog = easeOutCubic(t);
    const divs1 = getDivisors(c.m1);
    const divs2 = getDivisors(c.m2);
    const allDivs = getDivisors(c.n);
    const focusD = allDivs.includes(extra.focusD) ? extra.focusD : allDivs[allDivs.length - 1];

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      CONV_CASES.map((cc, k) => ({
        id: `conv-preset-${k}`,
        label: cc.pill,
        active: idx === k,
        tone: 'blue',
        onClick: () => {
          setParam?.(k);
          setExtra?.('focusD', cc.n);
        },
      })),
      registerRegion,
      { y: layout.safeTop + 14, pillW: 84, gap: 6, fontSize: 11, seedBase: 62010 }
    );

    const footerH = 82;
    const grid = computeGridLayout(layout, divs1.length, divs2.length, {
      topY: pillBot + 36,
      bottomPad: footerH + 22,
      sidePad: 52,
      maxCellW: 96,
      maxCellH: 64,
      gapX: 6,
      gapY: 6,
      centerShiftX: 10,
    });

    // Axis titles for the divisor tensor grid Div(m1) x Div(m2)
    handLabel(ctx, `d₂ | ${c.m2}`, grid.gx + grid.totalW / 2, grid.gy - 28, {
      size: 14,
      color: pal.gold,
    });
    handLabel(ctx, `d₁ | ${c.m1}`, grid.gx - 38, grid.gy + grid.totalH / 2, {
      size: 13,
      color: pal.blue,
    });

    for (let col = 0; col < divs2.length; col++) {
      handLabel(ctx, `${divs2[col]}`, grid.gx + col * (grid.cellW + grid.gapX) + grid.cellW / 2, grid.gy - 11, {
        size: 13,
        color: pal.muted,
      });
    }
    for (let row = 0; row < divs1.length; row++) {
      handLabel(
        ctx,
        `${divs1[row]}`,
        grid.gx - 12,
        grid.gy + row * (grid.cellH + grid.gapY) + grid.cellH / 2,
        { size: 13, color: pal.muted, align: 'right' }
      );
    }

    const cells: GridCellSpec[] = [];
    for (let r = 0; r < divs1.length; r++) {
      for (let col = 0; col < divs2.length; col++) {
        const d1 = divs1[r];
        const d2 = divs2[col];
        const d = d1 * d2;
        const mu = mobius(d);
        const isFocus = d === focusD;
        const isPrimePowerEdge = r === 0 || col === 0;

        let tone: GridCellSpec['tone'] = 'blue';
        let label = `${d}`;
        let subLabel = `(${d},${c.n / d})`;

        if (stepIdx === 0) {
          tone = d === c.n ? 'violet' : isFocus ? 'gold' : 'blue';
          subLabel = `${d}·${c.n / d}`;
        } else if (stepIdx === 1) {
          tone = mu === 1 ? 'green' : mu === -1 ? 'red' : 'muted';
          label = `μ(${d})=${fmtVal(mu)}`;
          subLabel = d === 1 ? 'base=1' : `d=${d}`;
        } else if (stepIdx === 2) {
          tone = isFocus ? 'gold' : 'green';
          label = `${d}`;
          subLabel = `${d1}×${d2}`;
        } else {
          tone = isPrimePowerEdge ? 'violet' : mu === 0 ? 'muted' : 'green';
          label = `μ(${d})=${fmtVal(mu)}`;
          subLabel = isPrimePowerEdge ? 'pᵉ-edge' : `${fmtSigned(mobius(d1))}·${fmtSigned(mobius(d2))}`;
        }

        const revealLimit = Math.max(1, Math.ceil(prog * divs1.length * divs2.length));
        const linearIdx = r * divs2.length + col;
        const alpha = linearIdx < revealLimit ? 1 : 0.28;

        cells.push({
          id: `conv-cell-${d}`,
          row: r,
          col,
          label,
          subLabel,
          tone,
          active: isFocus,
          lw: isFocus ? 2.6 : 1.5,
          alpha,
          hoverTag: stepIdx === 2 ? 'mult-closure' : stepIdx === 3 ? 'inv-mult' : undefined,
          onClick: () => setExtra?.('focusD', d),
        });
      }
    }

    drawCellGrid(ctx, pal, grid, cells, registerRegion, {
      inset: 2,
      radius: 8,
      fontSize: grid.cellW >= 68 ? 14 : 11,
      subFontSize: grid.cellW >= 68 ? 11 : 9,
      seedBase: 62200,
    });

    // Bottom step callout box
    const footStage = computeStageBox(layout, {
      topY: grid.gy + grid.totalH + 14,
      bottomPad: 10,
      sidePad: 16,
    });
    const boxY = footStage.y;
    const boxH = Math.max(66, Math.min(footerH - 4, footStage.h));
    roughRoundRect(ctx, footStage.x, boxY, footStage.w, boxH, 11, {
      fill: pal.cardBg,
      stroke: stepIdx === 2 ? pal.gold : stepIdx === 3 ? pal.violet : pal.blue,
      lw: 1.6,
      seed: 62500,
    });

    if (stepIdx === 0) {
      handLabel(
        ctx,
        `Focus pair (${focusD}, ${c.n / focusD}):  id(${focusD})·1(${c.n / focusD}) = ${focusD} = 1(${c.n / focusD})·id(${focusD})`,
        footStage.cx,
        boxY + 22,
        { size: 13, color: pal.blue }
      );
      handLabel(
        ctx,
        `Sum over all ${allDivs.length} pairs = σ(${c.n}) = ${sigma(c.n)}  ·  Identity ε picks only d = ${c.n}`,
        footStage.cx,
        boxY + 46,
        { size: 12, color: pal.muted }
      );
    } else if (stepIdx === 1) {
      const prevSum = allDivs.filter((x) => x < focusD && focusD % x === 0).reduce((acc, x) => acc + mobius(x), 0);
      handLabel(
        ctx,
        focusD === 1
          ? `Base case: μ(1) = 1 / 1(1) = 1`
          : `Recursion at d = ${focusD}: μ(${focusD}) = −∑ (k < ${focusD}, k | ${focusD}) μ(k) = −(${fmtVal(prevSum)}) = ${fmtVal(mobius(focusD))}`,
        footStage.cx,
        boxY + 22,
        { size: 13, color: pal.green }
      );
      handLabel(
        ctx,
        `Check (1 * μ)(${c.n}) = ∑ μ(d) = ${allDivs.reduce((a, d) => a + mobius(d), 0)} = ε(${c.n})  (d | ${c.n})`,
        footStage.cx,
        boxY + 46,
        { size: 12, color: pal.muted }
      );
    } else if (stepIdx === 2) {
      handLabel(
        ctx,
        `Every divisor d | ${c.n} splits uniquely as d = d₁·d₂ with d₁ | ${c.m1}, d₂ | ${c.m2}`,
        footStage.cx,
        boxY + 22,
        { size: 13, color: pal.gold }
      );
      handLabel(
        ctx,
        `Grid sum factors: σ(${c.n}) = (${divs1.join('+')}) · (${divs2.join('+')}) = ${sigma(c.m1)} · ${sigma(c.m2)} = ${sigma(c.n)}`,
        footStage.cx,
        boxY + 46,
        { size: 12, color: pal.green }
      );
    } else {
      handLabel(
        ctx,
        `Define multiplicative h on violet pᵉ-edges: h(pᵉ) := μ(pᵉ)`,
        footStage.cx,
        boxY + 22,
        { size: 13, color: pal.violet }
      );
      handLabel(
        ctx,
        `(1 * h)(pᵉ) = (1 * μ)(pᵉ) = ε(pᵉ) ⇒ 1 * h = ε ⇒ μ = h is multiplicative`,
        footStage.cx,
        boxY + 46,
        { size: 12, color: pal.green }
      );
    }

    const summary: SummaryLine[] = [
      { text: `n = ${c.label} (${allDivs.length} divisors)`, color: pal.blue, size: 16, tag: 'ring-laws' },
      { text: `(id * 1)(${c.n}) = σ(${c.n}) = ${sigma(c.n)}`, color: pal.ink, size: 15, tag: 'ring-laws' },
      { text: `f\u2004⁻¹ exists ⇔ f(1) ≠ 0`, color: pal.green, size: 15, divider: true, tag: 'dir-inv' },
      { text: `1\u2004⁻¹ = μ: ∑ μ(d) = 0 (n > 1)`, color: pal.green, size: 15, tag: 'dir-inv' },
      {
        text: `σ(${c.m1})·σ(${c.m2}) = ${sigma(c.m1)}·${sigma(c.m2)} = ${sigma(c.n)}`,
        color: pal.gold,
        size: 15,
        divider: true,
        tag: 'mult-closure',
      },
      {
        text: `f mult. ⇒ f\u2004⁻¹ = h mult. ✓`,
        color: pal.violet,
        size: 16,
        tag: 'inv-mult',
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
      'DIRICHLET RING STRUCTURE',
      summary,
      hoverTag,
      62900
    );
  },
};
