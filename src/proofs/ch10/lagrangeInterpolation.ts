import { clamp, easeOutCubic } from '../../engine/math/core';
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
// Ch. 10: Thm 10.10: Lagrange Interpolation Formula
// =========================================================================
interface InterpPreset {
  pill: string;
  formula: string;
  xs: readonly number[];
  ys: readonly number[];
  inZ: boolean;
}

const PRESETS: readonly InterpPreset[] = [
  { pill: 'P(X)=X²', formula: 'P(X) = X²', xs: [-1, 0, 1, 2], ys: [1, 0, 1, 4], inZ: true },
  { pill: 'Pulse L₂', formula: 'P(X) = L₂(X)', xs: [-1, 0, 1, 2], ys: [0, 0, 1, 0], inZ: false },
  { pill: 'Cubic', formula: 'P(X) = X³ − X² + 1', xs: [-1, 0, 1, 2], ys: [-1, 1, 1, 5], inZ: true },
  { pill: '∉ ℤ[X]', formula: 'P(X) = (1/2)X³−2X²+(5/2)X', xs: [0, 1, 2, 3], ys: [0, 1, 0, 0], inZ: false },
];

function evalBasis(xs: readonly number[], i: number, x: number): number {
  let num = 1;
  let den = 1;
  for (let j = 0; j < xs.length; j++) {
    if (j === i) continue;
    num *= x - xs[j];
    den *= xs[i] - xs[j];
  }
  return num / den;
}

function evalPoly(xs: readonly number[], ys: readonly number[], x: number): number {
  let s = 0;
  for (let i = 0; i < xs.length; i++) {
    s += ys[i] * evalBasis(xs, i, x);
  }
  return s;
}

const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const sub = (n: number) => String(n).replace(/\d/g, (d) => SUBS[Number(d)]);

export const lagrangeInterpolationProof: ProofModule = {
  id: 'lagrange-interpolation',
  chapter: 10,
  badge: 'Thm 10.10',
  title: 'Lagrange Basis & Uniqueness',
  stage: 'Thm',
  hint: 'Switch preset or click a plotted node',
  slider: {
    label: 'Dataset preset',
    min: 0,
    max: PRESETS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => PRESETS[clamp(Math.round(v), 0, PRESETS.length - 1)].formula,
  },
  defaultExtra: { focusIdx: 2 },
  steps: [
    {
      label: '1 · Define Basis Polynomials Lᵢ(X)',
      duration: 2400,
      chips: () => [
        { text: 'Lᵢ(X) = ∏ (j≠i) (X − xⱼ)/(xᵢ − xⱼ)', tag: 'thm-10.10-basis', tone: 'blue' },
        { text: 'deg Lᵢ = d = 3', tag: 'thm-10.10-basis', tone: 'gold' },
      ],
    },
    {
      label: '2 · Kronecker Delta Lᵢ(xⱼ) = δᵢⱼ',
      duration: 2400,
      chips: (_param, st) => {
        const k = clamp(Math.round(st.focusIdx ?? 2), 0, 3);
        return [
          { text: `L${sub(k)}(x${sub(k)}) = 1,  L${sub(k)}(xⱼ) = 0 (j ≠ ${k})`, tag: 'thm-10.10-delta', tone: 'green' },
          { text: 'Zero-pin at every other node', tag: 'thm-10.10-delta', tone: 'red' },
        ];
      },
    },
    {
      label: '3 · Weighted Sum P(X) = ∑ yᵢ Lᵢ(X)',
      duration: 2500,
      chips: (param) => {
        const pr = PRESETS[clamp(Math.round(param), 0, PRESETS.length - 1)];
        return [
          { text: `${pr.formula}`, tag: 'thm-10.10-build', tone: 'violet' },
          { text: pr.inZ ? 'Coefficients ∈ ℤ[X]' : 'Coefficients ∈ ℚ[X] \\ ℤ[X]', tag: 'thm-10.10-build', tone: pr.inZ ? 'green' : 'gold' },
        ];
      },
    },
    {
      label: '4 · Uniqueness: d+1 Roots ⇒ D ≡ 0',
      duration: 2600,
      isResult: true,
      chips: () => [
        { text: 'D = P₁ − P₂ has 4 roots & deg ≤ 3', tag: 'thm-10.10-uniq', tone: 'gold' },
        { text: 'D ≡ 0 ⇒ unique P · □', tag: 'thm-10.10-uniq', tone: 'green' },
      ],
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const idx = clamp(Math.round(param), 0, PRESETS.length - 1);
    const pr = PRESETS[idx];
    const focusIdx = clamp(Math.round(extra.focusIdx ?? 2), 0, pr.xs.length - 1);
    const prog = easeOutCubic(t);

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      PRESETS.map((pItem, k) => ({
        id: `lag-preset-${k}`,
        label: pItem.pill,
        active: idx === k,
        tone: k === 3 ? 'gold' : 'blue',
        onClick: () => setParam?.(k),
      })),
      registerRegion,
      { pillW: 84, gap: 6, fontSize: 11, seedBase: 101010 }
    );

    const footerH = 66;
    const stage = computeStageBox(layout, {
      topY: pillBot + 16,
      bottomPad: footerH + 20,
      sidePad: 38,
      maxW: 450,
    });

    const xMin = pr.xs[0] - 0.5;
    const xMax = pr.xs[pr.xs.length - 1] + 0.5;
    const yMin = -2.2;
    const yMax = 5.4;
    const toX = (x: number) => stage.x + ((x - xMin) / (xMax - xMin)) * stage.w;
    const toY = (y: number) => stage.bottom - ((y - yMin) / (yMax - yMin)) * stage.h;

    // Grid lines
    for (let gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) {
      const px = toX(gx);
      roughLine(ctx, px, stage.y, px, stage.bottom, {
        stroke: gx === 0 ? pal.muted : pal.ghost,
        lw: gx === 0 ? 1.6 : 0.9,
        seed: 101100 + gx * 7,
        doubleStroke: false,
      });
      handLabel(ctx, `${gx}`, px, toY(0) + 14, { size: 11, color: pal.muted });
    }
    for (let gy = -2; gy <= 5; gy++) {
      const py = toY(gy);
      roughLine(ctx, stage.x, py, stage.right, py, {
        stroke: gy === 0 ? pal.muted : pal.ghost,
        lw: gy === 0 ? 1.6 : 0.9,
        seed: 101200 + gy * 11,
        doubleStroke: false,
      });
      if (gy === 0 || gy === 1 || gy === 4 || gy === -1) {
        handLabel(ctx, `${gy}`, stage.x - 14, py, { size: 11, color: pal.muted, align: 'right' });
      }
    }

    const drawCurve = (fn: (x: number) => number, stroke: string, lw: number, alpha: number, dash?: number[], maxFrac = 1) => {
      const steps = 80;
      const limit = Math.max(2, Math.round(steps * clamp(maxFrac, 0, 1)));
      ctx.save();
      ctx.beginPath();
      ctx.rect(stage.x - 4, stage.y, stage.w + 8, stage.h);
      ctx.clip();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      let started = false;
      for (let s = 0; s <= limit; s++) {
        const xv = xMin + (s / steps) * (xMax - xMin);
        const yv = fn(xv);
        if (!Number.isFinite(yv) || yv < yMin - 1 || yv > yMax + 1) {
          started = false;
          continue;
        }
        const px = toX(xv);
        const py = toY(yv);
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.restore();
    };

    // Draw inactive basis curves faintly in Steps 0-1
    if (stepIdx <= 1) {
      for (let i = 0; i < pr.xs.length; i++) {
        if (i === focusIdx) continue;
        drawCurve((x) => evalBasis(pr.xs, i, x), pal.muted, 1.3, 0.3, [4, 4]);
      }
    }

    // Active basis curve L_focus(X)
    drawCurve(
      (x) => evalBasis(pr.xs, focusIdx, x),
      pal.blue,
      stepIdx <= 1 ? 3 : 1.7,
      stepIdx <= 1 ? 0.95 : 0.35,
      stepIdx >= 2 ? [5, 4] : undefined,
      stepIdx === 0 ? prog : 1
    );

    // Assembled interpolant P(X) in Steps 2-3
    if (stepIdx >= 2) {
      drawCurve(
        (x) => evalPoly(pr.xs, pr.ys, x),
        hoverTag === 'thm-10.10-build' ? pal.gold : pal.violet,
        3.2,
        0.95,
        undefined,
        stepIdx === 2 ? prog : 1
      );
    }

    // Step 3: hypothetical rival P2(X) collapsing onto P(X) to show D = P1 - P2 == 0
    if (stepIdx >= 3) {
      const wobbleAmp = 0.65 * (1 - prog * 0.88);
      drawCurve(
        (x) => {
          let w = 1;
          for (const xn of pr.xs) w *= x - xn;
          return evalPoly(pr.xs, pr.ys, x) + wobbleAmp * 0.35 * w;
        },
        pal.gold,
        2.2,
        0.85,
        [6, 4]
      );
    }

    // Plot Kronecker delta markers (Step 1) and clickable node circles
    const nodeSpacing = Math.abs(toX(pr.xs[1]) - toX(pr.xs[0]));
    const hitR = clamp(nodeSpacing * 0.28, 10, 18);

    for (let i = 0; i < pr.xs.length; i++) {
      const nx = toX(pr.xs[i]);
      const yAxisY = toY(0);
      const isFocus = i === focusIdx;

      // In steps 0-1 show L_focus(x_i) pins; in steps 2-3 show target (x_i, y_i) points
      const markerY = stepIdx <= 1 ? toY(isFocus ? 1 : 0) : toY(pr.ys[i]);
      const color =
        stepIdx <= 1
          ? isFocus
            ? pal.green
            : pal.red
          : isFocus
          ? pal.gold
          : pal.violet;

      if (stepIdx >= 2) {
        roughLine(ctx, nx, yAxisY, nx, markerY, {
          stroke: color,
          lw: 1.3,
          dash: [3, 4],
          alpha: 0.6,
          seed: 101400 + i * 17,
          doubleStroke: false,
        });
      }

      roughCircle(ctx, nx, markerY, isFocus ? 8 : 6, {
        fill: isFocus ? pal.greenSoft : pal.cardBg,
        stroke: color,
        lw: isFocus ? 2.5 : 2,
        seed: 101500 + i * 23,
      });
      dotPoint(ctx, nx, markerY, 3, color);

      handLabel(
        ctx,
        stepIdx <= 1 ? (isFocus ? `L${sub(i)}=1` : `0`) : `(${pr.xs[i]},${pr.ys[i]})`,
        nx,
        markerY - 15,
        { size: 11, color, halo: pal.halo }
      );

      registerRegion({
        id: `lag-node-${i}`,
        x: nx,
        y: markerY,
        w: hitR * 2,
        h: hitR * 2,
        shape: 'circle',
        hoverTag: stepIdx <= 1 ? 'thm-10.10-delta' : 'thm-10.10-build',
        cursor: 'pointer',
        onClick: () => setExtra?.('focusIdx', i),
      });
    }

    // Bottom formula strip
    const boxX = layout.leftX + 16;
    const boxW = layout.leftW - 32;
    const boxY = stage.bottom + 12;
    roughRoundRect(ctx, boxX, boxY, boxW, footerH - 4, 11, {
      fill: pal.cardBg,
      stroke: stepIdx === 3 ? pal.gold : stepIdx === 2 ? pal.violet : pal.blue,
      lw: 1.6,
      seed: 101700,
    });
    handLabel(
      ctx,
      stepIdx === 0
        ? `Spotlight L${sub(focusIdx)}(X): degree 3 product vanishing at every xⱼ ≠ ${pr.xs[focusIdx]}`
        : stepIdx === 1
        ? `Kronecker Delta: L${sub(focusIdx)}(${pr.xs[focusIdx]}) = 1 (green) and L${sub(focusIdx)}(xⱼ) = 0 (red)`
        : stepIdx === 2
        ? `Weighted sum ∑ yᵢ Lᵢ(X) ⇒ ${pr.formula} hits all 4 nodes`
        : `Any second deg ≤ 3 curve P₂ forces D = P₁ − P₂ to have 4 roots ⇒ D ≡ 0`,
      layout.leftCx,
      boxY + 22,
      { size: 13, color: stepIdx === 3 ? pal.gold : pal.ink }
    );
    handLabel(
      ctx,
      `Click any plotted node to switch spotlight basis Lᵢ(X) · d + 1 = 4 nodes lock degree ≤ 3`,
      layout.leftCx,
      boxY + 45,
      { size: 12, color: pal.muted }
    );

    const summary: SummaryLine[] = [
      { text: `Nodes: x = (${pr.xs.join(', ')})`, color: pal.blue, size: 15, tag: 'thm-10.10-basis' },
      { text: `Values: y = (${pr.ys.join(', ')})`, color: pal.ink, size: 15, tag: 'thm-10.10-basis' },
      { text: `Spotlight: L${sub(focusIdx)}(xⱼ) = δ${sub(focusIdx)}ⱼ`, color: pal.green, size: 15, divider: true, tag: 'thm-10.10-delta' },
      { text: `${pr.formula}`, color: pal.violet, size: 15, divider: true, tag: 'thm-10.10-build' },
      {
        text: pr.inZ ? `Integer coeffs: P ∈ ℤ[X]` : `Rational coeffs: P ∈ ℚ[X] \\ ℤ[X]`,
        color: pr.inZ ? pal.green : pal.gold,
        size: 14,
        tag: 'thm-10.10-build',
      },
      {
        text: `deg(P₁−P₂) ≤ 3 & 4 roots ⇒ P₁ = P₂`,
        color: pal.gold,
        size: 15,
        divider: true,
        tag: 'thm-10.10-uniq',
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
      'LAGRANGE INTERPOLATION',
      summary,
      hoverTag,
      101900
    );
  },
};
