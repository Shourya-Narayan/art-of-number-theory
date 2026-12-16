import { computeGridLayout, drawCellGrid, drawPillBar, type GridCellSpec } from '../../engine/canvasUi';
import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeBeattyPartition } from '../../engine/math/models/ch07';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 7: Thm 7.10 (Fig 7.5): Golden Beatty Partition vs. Rational Trap
// =========================================================================
const BEATTY_PRESETS = [9, 12, 13, 16];

export const beattyPartitionProof: ProofModule = {
  id: 'beatty-partition',
  chapter: 7,
  badge: 'Thm 7.10',
  title: 'Beatty Sequence Partition',
  stage: 'Thm',
  hint: 'Switch N ∈ [8..16] or click any cell k to compare irrational partition against rational trap (3/2, 3)',
  slider: {
    label: 'Strip N',
    min: 8,
    max: 16,
    step: 1,
    defaultValue: 13,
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
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const N = clamp(Math.round(param), 8, 16);
    const beatty = computeBeattyPartition(N);
    const prog = easeOutCubic(t);

    // Strip length presets
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      BEATTY_PRESETS.map((nVal) => ({
        id: `beatty-n-${nVal}`,
        label: `N = ${nVal}`,
        active: N === nVal,
        tone: 'green',
        onClick: () => setParam?.(nVal),
      })),
      registerRegion,
      { pillW: 64, gap: 8, fontSize: 13, seedBase: 20010 }
    );

    const grid = computeGridLayout(layout, 2, N, {
      topY: pillBot + 36,
      bottomPad: 24,
      sidePad: 18,
      maxCellW: 42,
      maxCellH: 48,
      minCellW: 8,
      minCellH: 32,
      gapX: N > 12 ? 3 : 5,
      gapY: layout.safeH < 320 ? 64 : 88,
    });
    const { gx: x0, gy: topY, cellW, cellH, gapX: gap, gapY, totalW: stripW } = grid;
    const botY = topY + cellH + gapY;
    const numFontSize = Math.min(N > 14 ? 17 : 20, Math.max(9, cellW * 0.72));

    handLabel(
      ctx,
      `Irrational Partition: α = φ, β = φ²  (1/φ + 1/φ² = 1  ⇒  ZERO gaps, ZERO collisions)`,
      layout.leftCx,
      topY - 36,
      {
        size: layout.leftW < 340 ? 12 : 16,
        color: pal.green,
        halo: pal.halo,
      }
    );

    const revealTop = stepIdx === 0 ? prog * N : N;
    const goldenSpecs: GridCellSpec[] = [];
    const goldenHachures: Array<{ cx: number; stroke: string; alpha: number; i: number }> = [];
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

      const stroke = !showCell ? pal.ghost : isA ? pal.blue : pal.gold;
      goldenSpecs.push({
        id: `beatty-gold-${cell.k}`,
        row: 0,
        col: i,
        label: `${cell.k}`,
        tone: showCell ? (isA ? 'blue' : 'gold') : undefined,
        fill: !showCell ? pal.cardBg : undefined,
        stroke: !showCell ? pal.ghost : undefined,
        labelColor: !showCell ? pal.muted : undefined,
        lw: isSpot ? 2.8 : showCell ? 1.9 : 1.1,
        alpha: isDim ? 0.25 : 1,
      });

      if (showCell) {
        goldenHachures.push({ cx, stroke, alpha: isDim ? 0.08 : 0.2, i });
        if (isA) {
          handLabel(ctx, `a${cell.nIndex}`, cx + cellW / 2, topY - 14, {
            size: layout.leftW < 340 ? 10 : 13,
            color: pal.blue,
            alpha: isDim ? 0.25 : 0.9,
          });
        } else {
          handLabel(ctx, `b${cell.nIndex}`, cx + cellW / 2, topY + cellH + 14, {
            size: layout.leftW < 340 ? 10 : 13,
            color: pal.gold,
            alpha: isDim ? 0.25 : 0.9,
          });
        }
      }
    });

    drawCellGrid(ctx, pal, grid, goldenSpecs, registerRegion, {
      inset: 0,
      radius: 6,
      fontSize: numFontSize,
      seedBase: 20100,
    });
    for (const h of goldenHachures) {
      hachureRect(ctx, h.cx + 2, topY + 2, Math.max(0, cellW - 4), Math.max(0, cellH - 4), {
        stroke: h.stroke,
        gap: 9,
        alpha: h.alpha,
        seed: 20200 + h.i * 17,
      });
    }

    const dividerY = topY + cellH + gapY * 0.44;
    roughLine(ctx, x0, dividerY, x0 + stripW, dividerY, {
      stroke: pal.ghost,
      lw: 1.4,
      dash: [6, 5],
      seed: 20350,
    });

    const ratAlpha = stepIdx < 3 ? 0.32 : prog;
    handLabel(
      ctx,
      `Rational Trap: α = 3/2, β = 3  (2/3 + 1/3 = 1  ⇒  Collisions 3ℤ & Gaps 2 mod 3!)`,
      layout.leftCx,
      botY - 22,
      {
        size: layout.leftW < 340 ? 12 : 16,
        color: pal.red,
        halo: pal.halo,
        alpha: ratAlpha,
      }
    );

    const solidRationalSpecs: GridCellSpec[] = [];
    beatty.rationalCells.forEach((cell, i) => {
      const cx = x0 + i * (cellW + gap);
      const isColl = cell.status === 'collision';
      const isGap = cell.status === 'gap';

      const spotColl = hoverTag === 'coll' && isColl;
      const spotGap = hoverTag === 'gap' && isGap;
      const dimBot =
        (hoverTag === 'coll' && !isColl) ||
        (hoverTag === 'gap' && !isGap) ||
        hoverTag === 'seqA' ||
        hoverTag === 'seqB';

      const alpha = ratAlpha * (dimBot ? 0.22 : 1);

      if (isGap) {
        roughRoundRect(ctx, cx, botY, cellW, cellH, 6, {
          fill: 'transparent',
          stroke: pal.violet,
          lw: spotGap ? 2.6 : 1.5,
          dash: [4, 4],
          alpha,
          seed: 20500 + i * 29,
        });
        handLabel(ctx, `${cell.k}`, cx + cellW / 2, botY + cellH / 2 + 1, {
          size: numFontSize,
          color: pal.muted,
          halo: pal.halo,
          alpha,
        });
        handLabel(ctx, `∅`, cx + cellW / 2, botY + cellH + 14, {
          size: 14,
          color: pal.violet,
          halo: pal.halo,
          alpha,
        });
      } else {
        solidRationalSpecs.push({
          id: `beatty-rat-${cell.k}`,
          row: 1,
          col: i,
          label: `${cell.k}`,
          tone: isColl ? 'red' : 'blue',
          lw: spotColl || isColl ? 2.6 : 1.5,
          alpha,
        });
        if (isColl) {
          handLabel(ctx, `×2!`, cx + cellW / 2, botY + cellH + 14, {
            size: layout.leftW < 340 ? 10 : 13,
            color: pal.red,
            halo: pal.halo,
            alpha,
          });
        }
      }
    });

    drawCellGrid(ctx, pal, grid, solidRationalSpecs, registerRegion, {
      inset: 0,
      radius: 6,
      fontSize: numFontSize,
      seedBase: 20500,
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
