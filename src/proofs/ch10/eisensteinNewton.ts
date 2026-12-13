import {
  clamp,
  computeEisensteinNewtonPolygon,
  easeOutCubic,
} from '../../engine/mathUtils';
import {
  dotPoint,
  drawSummaryCard,
  handLabel,
  roughCircle,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 10: Thm 10.15 (Fig 10.4): Eisenstein's Criterion & Newton Polygon
// =========================================================================
const PILL_SHORT = ['p=3 Monic', 'Φ₅(T+1)', 'p=7 Non-monic', 'X⁴+4 FAIL', 'Missing 0s'];

export const eisensteinNewtonProof: ProofModule = {
  id: 'eisenstein-newton',
  chapter: 10,
  badge: 'Thm 10.15',
  title: 'Eisenstein Criterion & Newton Hull',
  stage: 'Thm',
  hint: 'Switch polynomial presets to compare valid Eisenstein single-slope Newton hulls vs. p²|a₀ failure',
  slider: {
    label: 'Preset polynomial',
    min: 0,
    max: 4,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => computeEisensteinNewtonPolygon(Math.round(v)).label,
  },
  steps: [
    {
      label: '1 · Lift Rational Factorization',
      duration: 2400,
      chips: (param) => {
        const m = computeEisensteinNewtonPolygon(Math.round(param));
        return [
          { text: `Gauss Lemma: P = F·G in ℚ[X] ⇒ B·C in ℤ[X]`, tag: 'poly', tone: 'blue' },
          { text: `p = ${m.p},  v_${m.p}(aₙ) = 0`, tag: 'hull', tone: 'gold' },
        ];
      },
    },
    {
      label: '2 · Split Constant a₀ = b₀c₀',
      duration: 2400,
      chips: (param) => {
        const m = computeEisensteinNewtonPolygon(Math.round(param));
        return m.eisensteinValid
          ? [
              { text: `v_${m.p}(a₀) = 1 ⇒ p | b₀c₀, p² ∤ b₀c₀`, tag: 'split', tone: 'violet' },
              { text: `Say p | b₀ and p ∤ c₀`, tag: 'split', tone: 'gold' },
            ]
          : [
              { text: `v_${m.p}(a₀) = 2 ≥ 2: p | b₀ AND p | c₀ allowed!`, tag: 'split', tone: 'red' },
              { text: `X⁴ + 4 splits cleanly over ℤ[X]!`, tag: 'verdict', tone: 'red' },
            ];
      },
    },
    {
      label: '3 · Minimal Index p ∤ bₖ',
      duration: 2400,
      chips: (param) => {
        const m = computeEisensteinNewtonPolygon(Math.round(param));
        return [
          { text: `Leading B · C = aₙ, ${m.p} ∤ aₙ ⇒ ∃ first k < n with ${m.p} ∤ bₖ`, tag: 'minimal', tone: 'blue' },
          { text: `${m.p} | b₀, b₁, …, bₖ₋₁  while  ${m.p} ∤ bₖ`, tag: 'minimal', tone: 'gold' },
        ];
      },
    },
    {
      label: '4 · Coefficient aₖ Contradiction',
      duration: 2400,
      isResult: true,
      chips: (param) => {
        const m = computeEisensteinNewtonPolygon(Math.round(param));
        return [
          m.eisensteinValid
            ? { text: `aₖ ≡ bₖ c₀ ≢ 0 (mod ${m.p}) contradicts p | aₖ!`, tag: 'verdict', tone: 'green' }
            : { text: `Criteria violated: ${m.failureReason}`, tag: 'verdict', tone: 'red' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const idx = clamp(Math.round(param), 0, 4);
    const model = computeEisensteinNewtonPolygon(idx);
    const prog = easeOutCubic(t);
    const n = model.coeffsAsc.length - 1;

    // Top clickable preset pills
    const pillY = layout.safeTop + 6;
    const pillW = Math.min(82, (layout.leftW - 44) / 5);
    const gap = 6;
    const startX = layout.leftCx - (5 * (pillW + gap) - gap) / 2;
    PILL_SHORT.forEach((lbl, k) => {
      const bx = startX + k * (pillW + gap);
      const active = idx === k;
      const isFail = k === 3;
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? (isFail ? pal.redSoft : pal.greenSoft) : pal.cardBg,
        stroke: active ? (isFail ? pal.red : pal.green) : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 30010 + k * 17,
      });
      handLabel(ctx, lbl, bx + pillW / 2, pillY + 12, {
        size: 11,
        color: active ? (isFail ? pal.red : pal.green) : pal.muted,
      });
      registerRegion({
        id: `eis-preset-${k}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setParam?.(k),
      });
    });

    // Newton Polygon plot area
    const topSpace = pillY + 46;
    const splitBoxH = 98;
    const plotW = Math.min(layout.leftW - 96, 440);
    const plotH = Math.max(140, layout.safeBot - topSpace - splitBoxH - 42);
    const ox = layout.leftCx - plotW / 2 + 12;
    const oy = topSpace + plotH;

    const maxVp = 3; // y in {0, 1, 2, 3(=inf)}
    const toXY = (deg: number, vpVal: number | null): [number, number] => [
      ox + (deg / Math.max(1, n)) * plotW,
      oy - ((vpVal === null ? maxVp : Math.min(vpVal, 2.5)) / maxVp) * plotH,
    ];

    // Grid & axes
    for (let v = 0; v <= maxVp; v++) {
      const yy = oy - (v / maxVp) * plotH;
      roughLine(ctx, ox, yy, ox + plotW, yy, {
        stroke: pal.ghost,
        lw: v === 3 ? 1.4 : 1.1,
        dash: v === 3 ? [5, 5] : undefined,
        seed: 30100 + v,
      });
      handLabel(ctx, v === 3 ? `∞` : `${v}`, ox - 18, yy, { size: 13, color: pal.muted });
    }
    for (let deg = 0; deg <= n; deg++) {
      const xx = ox + (deg / n) * plotW;
      roughLine(ctx, xx, oy, xx, oy - plotH, { stroke: pal.ghost, lw: 1, seed: 30130 + deg });
      handLabel(ctx, `${deg}`, xx, oy + 16, { size: 13, color: pal.ink });
    }
    handLabel(ctx, `v_${model.p}(aᵢ)`, ox - 14, oy - plotH - 16, { size: 13, color: pal.gold });
    handLabel(ctx, `deg i`, ox + plotW + 24, oy + 4, { size: 13, color: pal.ink });

    // Draw lower convex hull
    const hullColor = model.eisensteinValid ? pal.green : pal.red;
    for (let i = 0; i < model.hull.length - 1; i++) {
      const p1 = model.hull[i];
      const p2 = model.hull[i + 1];
      const [x1, y1] = toXY(p1.deg, p1.vp);
      const [x2, y2] = toXY(p2.deg, p2.vp);
      roughLine(ctx, x1, y1, x1 + (x2 - x1) * prog, y1 + (y2 - y1) * prog, {
        stroke: hoverTag === 'hull' ? pal.gold : hullColor,
        lw: hoverTag === 'hull' ? 3.4 : 2.8,
        seed: 30200 + i * 29,
      });
    }

    // Draw coefficient valuation dots
    for (const pt of model.points) {
      const [px, py] = toXY(pt.deg, pt.vp);
      const isEdge = pt.deg === 0 || pt.deg === n;
      const fill = isEdge ? (model.eisensteinValid ? pal.greenSoft : pal.redSoft) : pal.blueSoft;
      const stroke = pt.vp === null ? pal.muted : isEdge ? hullColor : pal.blue;
      roughCircle(ctx, px, py, 14, {
        fill,
        stroke,
        lw: isEdge ? 2.4 : 1.7,
        seed: 30300 + pt.deg * 13,
      });
      handLabel(ctx, `${pt.coeff}`, px, py, {
        size: 12,
        color: pt.vp === null ? pal.muted : pal.ink,
      });
      if (pt.vp !== null && pt.vp >= 1 && pt.deg === 0) {
        dotPoint(ctx, px, py, 3, hullColor);
      }
    }

    if (stepIdx >= 1) {
      const midX = ox + plotW * 0.5;
      const midY = oy - plotH * 0.36;
      handLabel(
        ctx,
        model.eisensteinValid ? `Slope −1/${n} · 0 interior lattice pts!` : `v_${model.p}(4) = 2 → Slope −1/2 breaks in 2!`,
        midX,
        midY,
        {
          size: 13,
          color: model.eisensteinValid ? pal.green : pal.red,
          halo: pal.halo,
        },
      );
    }

    // Lower step card illustrating a_0 = b_0 c_0 and minimal k contradiction
    const boxY = oy + 32;
    const boxX = layout.leftX + 18;
    const boxW = layout.leftW - 36;
    roughRoundRect(ctx, boxX, boxY, boxW, splitBoxH - 4, 12, {
      fill: pal.cardBg,
      stroke: stepIdx >= 2 ? (model.eisensteinValid ? pal.gold : pal.red) : pal.cardBorder,
      lw: stepIdx >= 2 ? 2 : 1.3,
      seed: 30400,
    });

    if (stepIdx === 0) {
      handLabel(ctx, `Gauss Lemma: lift P = F · G from ℚ[X] into ℤ[X]`, layout.leftCx, boxY + 34, {
        size: 15,
        color: pal.blue,
      });
      handLabel(ctx, `B(X) = ∑ bᵢ Xⁱ,   C(X) = ∑ cⱼ Xʲ  (deg B, deg C ≥ 1)`, layout.leftCx, boxY + 62, {
        size: 13,
        color: pal.muted,
      });
    } else if (stepIdx === 1) {
      handLabel(
        ctx,
        model.eisensteinValid
          ? `a₀ = b₀ c₀ with p = ${model.p}, p ∥ a₀ ⇒ one gets p (p | b₀, p ∤ c₀)`
          : `a₀ = 4 = 2 · 2 allows p | b₀ AND p | c₀: contradiction escapes!`,
        layout.leftCx,
        boxY + 34,
        { size: 14, color: model.eisensteinValid ? pal.violet : pal.red },
      );
      handLabel(
        ctx,
        model.eisensteinValid
          ? `Modulo ${model.p}: B(0) ≡ 0, C(0) ≢ 0`
          : `Factorization: X⁴ + 4 = (X² − 2X + 2)(X² + 2X + 2)`,
        layout.leftCx,
        boxY + 62,
        { size: 13, color: pal.muted },
      );
    } else {
      handLabel(
        ctx,
        model.eisensteinValid
          ? `First k < ${n} with ${model.p} ∤ bₖ  (since ${model.p} ∤ aₙ = b_r c_s ⇒ ∃ p ∤ bₖ)`
          : `Failure: ${model.failureReason}`,
        layout.leftCx,
        boxY + 30,
        { size: 14, color: model.eisensteinValid ? pal.gold : pal.red },
      );
      handLabel(
        ctx,
        model.eisensteinValid
          ? `aₖ = b₀cₖ + … + bₖ₋₁c₁ + bₖc₀ ≡ bₖc₀ ≢ 0 (mod ${model.p})  CONTRADICTION!`
          : `Cannot block p | b₀, p | c₀ ⇒ reducible over ℤ[X]`,
        layout.leftCx,
        boxY + 62,
        { size: 13, color: stepIdx === 3 ? (model.eisensteinValid ? pal.green : pal.red) : pal.ink },
      );
    }

    const summary: SummaryLine[] = [
      { text: `${model.label}`, color: pal.blue, size: 15, tag: 'poly' },
      {
        text: model.eisensteinValid
          ? `Newton hull: single segment (0,1)→(${n},0)`
          : `Newton hull hits (0, 2) instead of (0, 1)`,
        color: model.eisensteinValid ? pal.green : pal.red,
        size: 16,
        divider: true,
        tag: 'hull',
      },
      { text: `Constant split: a₀ = b₀ c₀ (p ∤ c₀)`, color: pal.violet, size: 16, tag: 'split' },
      { text: `Minimal k < ${n}: p | b₀…bₖ₋₁, p ∤ bₖ`, color: pal.gold, size: 16, tag: 'minimal' },
      {
        text: model.eisensteinValid
          ? `✓ aₖ ≡ bₖ c₀ ≢ 0 (mod ${model.p}) ⇒ IRREDUCIBLE`
          : `✗ Fails Eisenstein: X⁴+4 splits over ℤ`,
        color: model.eisensteinValid ? pal.green : pal.red,
        size: 17,
        divider: true,
        tag: 'verdict',
        highlight: stepIdx === 3 ? (model.eisensteinValid ? pal.green : pal.red) : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'EISENSTEIN & NEWTON HULL',
      summary,
      hoverTag,
      30900,
    );
  },
};
