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
    const pillW = 64;
    const gapP = 8;
    const pillY = layout.safeTop + 6;
    const pStart = layout.leftCx - ((BEATTY_PRESETS.length * (pillW + gapP)) - gapP) / 2;
    BEATTY_PRESETS.forEach((nVal, idx) => {
      const bx = pStart + idx * (pillW + gapP);
      const active = N === nVal;
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? pal.greenSoft : pal.cardBg,
        stroke: active ? pal.green : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 20010 + idx * 17,
      });
      handLabel(ctx, `N = ${nVal}`, bx + pillW / 2, pillY + 12, {
        size: 13,
        color: active ? pal.green : pal.muted,
      });
      registerRegion({
        id: `beatty-n-${nVal}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setParam?.(nVal),
      });
    });

    const stripW = Math.min(layout.leftW - 36, 560);
    const gap = 5;
    const cellW = (stripW - (N - 1) * gap) / N;
    const cellH = clamp(cellW * 1.18, 36, 48);
    const x0 = layout.leftCx - stripW / 2;

    const topY = layout.leftCy - 58;
    const botY = layout.leftCy + 72;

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

      const fill = !showCell ? pal.cardBg : isA ? pal.blueSoft : pal.goldSoft;
      const stroke = !showCell ? pal.ghost : isA ? pal.blue : pal.gold;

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

    roughLine(ctx, x0, layout.leftCy + 14, x0 + stripW, layout.leftCy + 14, {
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
