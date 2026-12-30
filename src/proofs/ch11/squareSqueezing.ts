import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeSquareSqueezing } from '../../engine/math/models/ch11';
import { computeGridLayout, computeStageBox, drawPillBar } from '../../engine/canvasUi';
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
const PRESET_LABELS = [
  'P(n) = n⁴ + 2n³ + 2n² + 2n + 1',
  'P(n) = n⁴ + n³ + 2n² + n + 1 (Parity Split)',
  'P(n) = n² + 3n + 5',
] as const;

function formatQExpr(presetIdx: number, parity: 'even' | 'odd'): string {
  if (presetIdx === 0) return 'Q(n) = n² + n';
  if (presetIdx === 1) return parity === 'even' ? 'Q(2k) = 4k² + k' : 'Q(2k+1) = 4k² + 5k + 2';
  return 'Q(n) = n + 1';
}

export const squareSqueezingProof: ProofModule = {
  id: 'square-squeezing',
  chapter: 11,
  badge: 'Thm 11.4',
  title: 'Polynomial Square-Squeezing',
  stage: 'Thm',
  hint: 'Test input n = 0..7 or switch polynomial preset (including parity split) to see P(n) trapped strictly between consecutive squares',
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
          { text: `Gap (${m.qSq}, ${m.qNextSq}) holds zero squares`, tag: 'window', tone: 'red' },
        ];
      },
    },
    {
      label: '2 · Find Q(n) via Binomial Expansion',
      duration: 2400,
      chips: (param, extra) => {
        const m = computeSquareSqueezing(extra?.preset ?? 0, Math.round(param));
        return [
          { text: formatQExpr(m.presetIdx, m.parity), tag: 'qval', tone: 'gold' },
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
            ? { text: `✓ Boundary hit n = ${m.n}: P(${m.n}) = ${m.pVal} = ${Math.round(Math.sqrt(m.pVal))}²`, tag: 'verdict', tone: 'green' }
            : m.isStrictlySqueezed
              ? { text: `✗ Trapped ${m.qSq} < ${m.pVal} < ${m.qNextSq} (threshold N₀ = ${m.threshold})`, tag: 'verdict', tone: 'gold' }
              : { text: `n = ${m.n} < N₀ = ${m.threshold}: P(${m.n}) = ${m.pVal} > (Q+1)² = ${m.qNextSq} (not a square)`, tag: 'verdict', tone: 'violet' },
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
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      PRESET_PILLS.map((lbl, idx) => ({
        id: `squeeze-preset-${idx}`,
        label: lbl,
        active: presetIdx === idx,
        tone: 'gold',
        onClick: () => setExtra?.('preset', idx),
      })),
      registerRegion,
      { pillW: 138, gap: 8, fontSize: 11, seedBase: 31010 },
    );

    // Main interval ruler [Q(n)^2, (Q(n)+1)^2]
    const stage = computeStageBox(layout, {
      topY: pillBot + 22,
      bottomPad: 14,
      sidePad: 32,
      maxW: 440,
    });
    const topSpace = stage.y;
    const barW = stage.w;
    const barX = stage.x;
    const barY = topSpace + 72;
    const barH = 44;
    const hasParitySplit = presetIdx === 1;
    const polyLabel = PRESET_LABELS[presetIdx];
    const qExpr = formatQExpr(presetIdx, m.parity);

    handLabel(ctx, polyLabel, stage.cx, topSpace + 4, {
      size: 15,
      color: pal.blue,
    });
    if (hasParitySplit || stepIdx >= 1) {
      handLabel(
        ctx,
        hasParitySplit ? `${qExpr}  (n ${m.parity})` : qExpr,
        stage.cx,
        topSpace + 24,
        { size: 13, color: hasParitySplit ? pal.violet : pal.gold },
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
    const winGrid = computeGridLayout(layout, 1, 6, {
      topY: barY + barH + 54,
      bottomPad: 16,
      sidePad: 20,
      gapX: 6,
      maxCellW: 58,
      maxCellH: 56,
    });
    const rowY = winGrid.gy;
    const boxW = winGrid.cellW;
    const boxH = winGrid.cellH;
    const rowStartX = winGrid.gx;
    handLabel(ctx, `Finite Window Check n = 0..5 (click any n)`, stage.cx, rowY - 20, {
      size: 12,
      color: pal.muted,
    });

    for (let k = 0; k < 6; k++) {
      const mk = computeSquareSqueezing(presetIdx, k);
      const bx = rowStartX + k * (boxW + winGrid.gapX);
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
      roughRoundRect(ctx, bx, rowY, boxW, boxH, 8, {
        fill,
        stroke,
        lw: isSelected ? 2.6 : 1.3,
        seed: 31300 + k * 19,
      });
      handLabel(ctx, `n=${k}`, bx + boxW / 2, rowY + boxH * 0.24, { size: boxW >= 40 ? 12 : 10, color: pal.ink });
      handLabel(ctx, `${mk.pVal}`, bx + boxW / 2, rowY + boxH * 0.56, {
        size: boxW >= 40 ? 12 : 10,
        color: mk.isExactSquare ? pal.green : pal.gold,
      });
      handLabel(
        ctx,
        mk.isExactSquare ? `✓ square` : mk.isStrictlySqueezed ? `trapped` : `n < N₀`,
        bx + boxW / 2,
        rowY + boxH * 0.84,
        {
          size: boxW >= 40 ? 10 : 8,
          color: mk.isExactSquare ? pal.green : mk.isStrictlySqueezed ? pal.red : pal.violet,
        },
      );
      registerRegion({
        id: `squeeze-n-${k}`,
        x: bx,
        y: rowY,
        w: boxW,
        h: boxH,
        cursor: 'pointer',
        onClick: () => setParam?.(k),
      });
    }

    const summary: SummaryLine[] = [
      { text: polyLabel, color: pal.blue, size: 15, tag: 'qval' },
      {
        text: hasParitySplit ? `Q(${nVal}) = ${m.qVal}  (n ${m.parity})` : `Q(${nVal}) = ${m.qVal}`,
        color: pal.gold,
        size: 18,
        tag: 'qval',
      },
      { text: `Interval: (${m.qSq}, ${m.qNextSq}) has 0 squares`, color: pal.red, size: 16, divider: true, tag: 'window' },
      {
        text: `P(${nVal}) − Q² = ${m.lowerGap},  (Q+1)² − P(${nVal}) = ${m.upperGap}`,
        color: pal.violet,
        size: 15,
        tag: 'squeeze',
      },
      {
        text: m.isExactSquare
          ? `✓ Exact square: P(${nVal}) = ${m.pVal} = ${Math.round(Math.sqrt(m.pVal))}²`
          : !m.isStrictlySqueezed
            ? `n = ${nVal} < N₀ = ${m.threshold}: P(${nVal}) = ${m.pVal} (not a square)`
            : hasParitySplit
              ? `✗ Squeezed for all ${m.parity} n ≥ ${m.threshold}`
              : `✗ Squeezed for all n ≥ ${m.threshold}`,
        color: m.isExactSquare ? pal.green : m.isStrictlySqueezed ? pal.gold : pal.violet,
        size: 16,
        divider: true,
        tag: 'verdict',
        highlight: stepIdx === 2 ? (m.isExactSquare ? pal.green : m.isStrictlySqueezed ? pal.gold : pal.violet) : undefined,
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
