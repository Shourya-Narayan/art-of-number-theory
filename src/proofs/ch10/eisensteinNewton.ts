import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeEisensteinNewtonPolygon } from '../../engine/math/models/ch10';
import { computeStageBox, drawPillBar } from '../../engine/canvasUi';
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
const PRESET_DISPLAY_LABELS = [
  'X⁴ + 6X³ + 12X² + 18X + 6 (p = 3)',
  'Φ₅(T+1): T⁴ + 5T³ + 10T² + 10T + 5 (p = 5)',
  '2X³ + 7X² + 14X + 7 (p = 7)',
  'X⁴ + 4 (p = 2, fails p² | a₀)',
  'X⁵ + 2X + 2 (p = 2, missing terms ok)',
] as const;

const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const sub = (n: number) => String(n).replace(/\d/g, (d) => SUBS[Number(d)]);

function formatFailureReason(m: ReturnType<typeof computeEisensteinNewtonPolygon>): string {
  if (!m.failureReason) return '';
  if (m.coeffsAsc[0] % (m.p * m.p) === 0) {
    return `p² = ${m.p * m.p} divides a₀ = ${m.coeffsAsc[0]} (v${sub(m.p)}(a₀) ≥ 2)`;
  }
  const n = m.coeffsAsc.length - 1;
  if (m.coeffsAsc[n] % m.p === 0) {
    return `p = ${m.p} divides leading coeff a${sub(n)} = ${m.coeffsAsc[n]}`;
  }
  return m.failureReason;
}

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
    formatValue: (v) => PRESET_DISPLAY_LABELS[clamp(Math.round(v), 0, PRESET_DISPLAY_LABELS.length - 1)],
  },
  steps: [
    {
      label: '1 · Lift Rational Factorization',
      duration: 2400,
      chips: (param) => {
        const m = computeEisensteinNewtonPolygon(Math.round(param));
        return [
          { text: `Gauss Lemma: P = F·G in ℚ[X] ⇒ B·C in ℤ[X]`, tag: 'poly', tone: 'blue' },
          { text: `p = ${m.p},  v${sub(m.p)}(aₙ) = 0`, tag: 'hull', tone: 'gold' },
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
              { text: `v${sub(m.p)}(a₀) = 1 ⇒ p | b₀c₀, p² ∤ b₀c₀`, tag: 'split', tone: 'violet' },
              { text: `Say p | b₀ and p ∤ c₀`, tag: 'split', tone: 'gold' },
            ]
          : [
              { text: `v${sub(m.p)}(a₀) = 2 ≥ 2: p | b₀ and p | c₀ allowed`, tag: 'split', tone: 'red' },
              { text: `X⁴ + 4 splits over ℤ[X]`, tag: 'verdict', tone: 'red' },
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
            ? { text: `aₖ ≡ bₖ c₀ ≢ 0 (mod ${m.p}) contradicts p | aₖ`, tag: 'verdict', tone: 'green' }
            : { text: `Criteria violated: ${formatFailureReason(m)}`, tag: 'verdict', tone: 'red' },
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
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      PILL_SHORT.map((lbl, k) => ({
        id: `eis-preset-${k}`,
        label: lbl,
        active: idx === k,
        tone: k === 3 ? 'red' : 'green',
        onClick: () => setParam?.(k),
      })),
      registerRegion,
      { pillW: 82, gap: 6, fontSize: 11, seedBase: 30010 },
    );

    // Newton Polygon plot area (shifted cleanly below pill bar so vₚ(aᵢ) never collides)
    const splitBoxH = 98;
    const stage = computeStageBox(layout, {
      topY: pillBot + 34,
      bottomPad: splitBoxH + 48,
      sidePad: 48,
      maxW: 440,
      centerShiftX: 12,
    });
    const plotW = stage.w;
    const plotH = Math.max(136, stage.h);
    const ox = stage.x;
    const oy = stage.y + plotH;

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
      handLabel(ctx, `${deg}`, xx, oy + 22, { size: 13, color: pal.ink });
    }
    handLabel(ctx, `v${sub(model.p)}(aᵢ)`, ox - 8, oy - plotH - 18, { size: 13, color: pal.gold, halo: pal.halo });
    handLabel(ctx, `deg i`, ox + plotW + 30, oy + 4, { size: 13, color: pal.ink });

    // Draw lower convex hull BEFORE opaque-backed node circles so hull never cuts through node digits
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

    // Draw coefficient valuation circles on opaque backing so digits stay crisp
    for (const pt of model.points) {
      const [px, py] = toXY(pt.deg, pt.vp);
      const isEdge = pt.deg === 0 || pt.deg === n;
      const fill = isEdge ? (model.eisensteinValid ? pal.greenSoft : pal.redSoft) : pal.blueSoft;
      const stroke = pt.vp === null ? pal.muted : isEdge ? hullColor : pal.blue;
      dotPoint(ctx, px, py, 14, pal.bg);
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
    }

    if (stepIdx >= 1) {
      const labelX = ox + plotW * 0.42;
      const labelY = oy - Math.max(20, plotH * 0.11);
      handLabel(
        ctx,
        model.eisensteinValid
          ? `Slope −1/${n} · 0 interior lattice pts`
          : `v${sub(model.p)}(4) = 2 → Slope −1/2 breaks in 2`,
        labelX,
        labelY,
        {
          size: 13,
          color: model.eisensteinValid ? pal.green : pal.red,
          halo: pal.halo,
        },
      );
    }

    // Lower step card illustrating a₀ = b₀ c₀ and minimal k contradiction
    const boxY = oy + 36;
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
          : `a₀ = 4 = 2 · 2 allows p | b₀ and p | c₀: contradiction escapes`,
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
          ? `First k < ${n} with ${model.p} ∤ bₖ  (since ${model.p} ∤ aₙ = bᵣ cₛ ⇒ ∃ p ∤ bₖ)`
          : `Failure: ${formatFailureReason(model)}`,
        layout.leftCx,
        boxY + 30,
        { size: 14, color: model.eisensteinValid ? pal.gold : pal.red },
      );
      handLabel(
        ctx,
        model.eisensteinValid
          ? `aₖ = b₀cₖ + … + bₖ₋₁c₁ + bₖc₀ ≡ bₖc₀ ≢ 0 (mod ${model.p}) · contradiction`
          : `Cannot block p | b₀, p | c₀ ⇒ reducible over ℤ[X]`,
        layout.leftCx,
        boxY + 62,
        { size: 13, color: stepIdx === 3 ? (model.eisensteinValid ? pal.green : pal.red) : pal.ink },
      );
    }

    const summary: SummaryLine[] = [
      { text: `${PRESET_DISPLAY_LABELS[idx]}`, color: pal.blue, size: 15, tag: 'poly' },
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
