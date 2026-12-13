import {
  clamp,
  computeSquareSqueezing,
  easeOutCubic,
} from '../../engine/mathUtils';
import {
  dotPoint,
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughCircle,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 11: Thm 11.4 (Fig 11.2): Polynomial Square-Squeezing Principle
// =========================================================================
const PRESET_PILLS = ['n⁴+2n³+2n²+2n+1', 'Parity Split (n⁴+n³…)', 'n²+3n+5'];

export const squareSqueezingProof: ProofModule = {
  id: 'square-squeezing',
  chapter: 11,
  badge: 'Thm 11.4',
  title: 'Polynomial Square-Squeezing',
  stage: 'Thm',
  hint: 'Test input n = 0..7 or switch polynomial preset (including parity split!) to see P(n) trapped strictly between consecutive squares',
  slider: {
    label: 'Input n',
    min: 0,
    max: 7,
    step: 1,
    defaultValue: 3,
    formatValue: (v) => `n = ${clamp(Math.round(v), 0, 7)}`,
  },
  steps: [
    {
      label: '1 · No Square Between Consecutive Squares',
      duration: 2400,
      chips: (param, extra) => {
        const m = computeSquareSqueezing(extra?.preset ?? 0, Math.round(param));
        return [
          { text: `Q(${m.n}) = ${m.qVal}`, tag: 'qval', tone: 'blue' },
          { text: `Gap (${m.qSq}, ${m.qNextSq}) holds ZERO squares!`, tag: 'window', tone: 'red' },
        ];
      },
    },
    {
      label: '2 · Find Q(n) via Binomial Expansion',
      duration: 2400,
      chips: (param, extra) => {
        const m = computeSquareSqueezing(extra?.preset ?? 0, Math.round(param));
        return [
          { text: m.qExprLabel, tag: 'qval', tone: 'gold' },
          { text: `Δ₋ = ${m.lowerGap},  Δ₊ = ${m.upperGap}`, tag: 'squeeze', tone: m.isStrictlySqueezed ? 'green' : 'violet' },
        ];
      },
    },
    {
      label: '3 · Split Parity on Half-Integers',
      duration: 2400,
      isResult: true,
      chips: (param, extra) => {
        const m = computeSquareSqueezing(extra?.preset ?? 0, Math.round(param));
        return [
          m.isExactSquare
            ? { text: `✓ Boundary hit n=${m.n}: P(${m.n}) = ${m.pVal} = ${Math.round(Math.sqrt(m.pVal))}²!`, tag: 'verdict', tone: 'green' }
            : { text: `✗ Trapped ${m.qSq} < ${m.pVal} < ${m.qNextSq} (threshold N₀=${m.threshold})`, tag: 'verdict', tone: 'gold' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const presetIdx = clamp(Math.round(extra?.preset ?? 0), 0, 2);
    const nVal = clamp(Math.round(param), 0, 7);
    const m = computeSquareSqueezing(presetIdx, nVal);
    const prog = easeOutCubic(t);

    // Top preset selector pills (uses setExtra)
    const pillY = layout.safeTop + 6;
    const pillW = Math.min(138, (layout.leftW - 36) / 3);
    const gap = 8;
    const startX = layout.leftCx - (3 * (pillW + gap) - gap) / 2;
    PRESET_PILLS.forEach((lbl, idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = presetIdx === idx;
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? pal.goldSoft : pal.cardBg,
        stroke: active ? pal.gold : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 31010 + idx * 19,
      });
      handLabel(ctx, lbl, bx + pillW / 2, pillY + 12, {
        size: 11,
        color: active ? pal.gold : pal.muted,
      });
      registerRegion({
        id: `squeeze-preset-${idx}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setExtra?.('preset', idx),
      });
    });

    // Main interval ruler [Q(n)^2, (Q(n)+1)^2]
    const topSpace = pillY + 50;
    const barW = Math.min(layout.leftW - 76, 440);
    const barX = layout.leftCx - barW / 2;
    const barY = topSpace + 52;
    const barH = 44;

    handLabel(ctx, m.label, layout.leftCx, topSpace + 4, {
      size: 16,
      color: pal.blue,
    });
    if (presetIdx === 1 || stepIdx >= 2) {
      handLabel(
        ctx,
        `${m.qExprLabel}  (${m.parity} branch)`,
        layout.leftCx,
        topSpace + 24,
        { size: 13, color: presetIdx === 1 ? pal.violet : pal.gold },
      );
    }

    // Hachured forbidden open square-free interval
    hachureRect(ctx, barX + 2, barY, barW - 4, barH, {
      stroke: pal.red,
      gap: 10,
      lw: 1.2,
      alpha: hoverTag === 'window' ? 0.35 : 0.2,
      seed: 31100,
    });
    roughRoundRect(ctx, barX, barY, barW, barH, 8, {
      stroke: hoverTag === 'window' ? pal.red : pal.muted,
      lw: 1.8,
      seed: 31110,
    });

    // Left and right consecutive square posts
    dotPoint(ctx, barX, barY + barH / 2, 7, pal.blue);
    dotPoint(ctx, barX + barW, barY + barH / 2, 7, pal.blue);
    handLabel(ctx, `Q² = ${m.qSq}`, barX + 12, barY + barH + 20, { size: 14, color: pal.blue });
    handLabel(ctx, `(Q+1)² = ${m.qNextSq}`, barX + barW - 12, barY + barH + 20, { size: 14, color: pal.blue });

    // Place P(n) relative to [Q^2, (Q+1)^2]
    const span = Math.max(1, m.qNextSq - m.qSq);
    const rawFrac = (m.pVal - m.qSq) / span;
    const clampedFrac = clamp(rawFrac, -0.08, 1.08);
    const px = barX + (clampedFrac * prog + 0.5 * (1 - prog)) * barW;

    roughLine(ctx, px, barY - 12, px, barY + barH + 4, {
      stroke: m.isExactSquare ? pal.green : pal.gold,
      lw: 2.5,
      seed: 31200,
    });
    roughCircle(ctx, px, barY + barH / 2, 11, {
      fill: m.isExactSquare ? pal.greenSoft : pal.goldSoft,
      stroke: m.isExactSquare ? pal.green : pal.gold,
      lw: 2.4,
      seed: 31210,
    });
    handLabel(ctx, `P(${nVal}) = ${m.pVal}`, px, barY - 22, {
      size: 14,
      color: m.isExactSquare ? pal.green : pal.gold,
      halo: pal.halo,
    });

    // Bottom n = 0..5 scan grid (clickable dots!)
    const rowY = barY + barH + 64;
    const boxW = Math.min(58, (layout.leftW - 56) / 6);
    const rowStartX = layout.leftCx - (6 * (boxW + 6) - 6) / 2;
    handLabel(ctx, `Finite Window Check n = 0..5 (click any n)`, layout.leftCx, rowY - 20, {
      size: 12,
      color: pal.muted,
    });

    for (let k = 0; k < 6; k++) {
      const mk = computeSquareSqueezing(presetIdx, k);
      const bx = rowStartX + k * (boxW + 6);
      const isSelected = k === nVal;
      const fill = mk.isExactSquare
        ? pal.greenSoft
        : mk.isStrictlySqueezed
          ? pal.redSoft
          : pal.violetSoft;
      const stroke = isSelected
        ? pal.ink
        : mk.isExactSquare
          ? pal.green
          : mk.isStrictlySqueezed
            ? pal.red
            : pal.violet;
      roughRoundRect(ctx, bx, rowY, boxW, 56, 8, {
        fill,
        stroke,
        lw: isSelected ? 2.6 : 1.3,
        seed: 31300 + k * 19,
      });
      handLabel(ctx, `n=${k}`, bx + boxW / 2, rowY + 14, { size: 12, color: pal.ink });
      handLabel(ctx, `${mk.pVal}`, bx + boxW / 2, rowY + 32, {
        size: 12,
        color: mk.isExactSquare ? pal.green : pal.gold,
      });
      handLabel(ctx, mk.isExactSquare ? `✓ □` : `trapped`, bx + boxW / 2, rowY + 47, {
        size: 10,
        color: mk.isExactSquare ? pal.green : pal.red,
      });
      registerRegion({
        id: `squeeze-n-${k}`,
        x: bx,
        y: rowY,
        w: boxW,
        h: 56,
        cursor: 'pointer',
        onClick: () => setParam?.(k),
      });
    }

    const summary: SummaryLine[] = [
      { text: `${m.label}`, color: pal.blue, size: 15, tag: 'qval' },
      { text: `Q(${nVal}) = ${m.qVal}  (${m.parity})`, color: pal.gold, size: 18, tag: 'qval' },
      { text: `Interval: (${m.qSq}, ${m.qNextSq}) has 0 squares`, color: pal.red, size: 16, divider: true, tag: 'window' },
      {
        text: `P(${nVal}) − Q² = ${m.lowerGap},  (Q+1)² − P(${nVal}) = ${m.upperGap}`,
        color: pal.violet,
        size: 15,
        tag: 'squeeze',
      },
      {
        text: m.isExactSquare
          ? `✓ EXACT SQUARE: P(${nVal}) = ${m.pVal} = ${Math.round(Math.sqrt(m.pVal))}²`
          : `✗ Squeezed for all n ≥ ${m.threshold} (${m.parity})`,
        color: m.isExactSquare ? pal.green : pal.gold,
        size: 17,
        divider: true,
        tag: 'verdict',
        highlight: stepIdx === 2 ? (m.isExactSquare ? pal.green : pal.gold) : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'SQUARE-SQUEEZING PRINCIPLE',
      summary,
      hoverTag,
      31900,
    );
  },
};
