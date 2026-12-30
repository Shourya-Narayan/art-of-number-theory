import {
  computeGridLayout,
  drawCellGrid,
  drawPillBar,
  type CanvasTone,
  type GridCellSpec,
} from '../../engine/canvasUi';
import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeLegendreBaseP } from '../../engine/math/models/ch08';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 8: Thm 8.5: Legendre Layer-Cake (n ∈ [6..25], p ∈ {2, 3, 5})
// =========================================================================
const LEG_PRIMES = [2, 3, 5];

const SUP_DIGITS: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

const SUB_DIGITS: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
};

function toSup(n: number): string {
  return String(n)
    .split('')
    .map((ch) => SUP_DIGITS[ch] ?? ch)
    .join('');
}

function toSub(n: number): string {
  return String(n)
    .split('')
    .map((ch) => SUB_DIGITS[ch] ?? ch)
    .join('');
}

export const legendreKummerProof: ProofModule = {
  id: 'legendre-kummer',
  chapter: 8,
  badge: 'Thm 8.5',
  title: 'Legendre Layer-Cake Formula',
  stage: 'Thm',
  hint: 'Slide n ∈ [6..25] or click prime p ∈ {2, 3, 5}',
  slider: {
    label: 'Factorial n!',
    min: 6,
    max: 25,
    step: 1,
    defaultValue: 12,
    formatValue: (v) => `n = ${Math.round(v)}`,
  },
  defaultExtra: { primeIdx: 0 },
  steps: [
    {
      label: '1 · Column Towers vₚ(m)',
      duration: 2400,
      chips: (val, extra) => {
        const n = clamp(Math.round(val), 6, 25);
        const p = LEG_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1)];
        const pSub = toSub(p);
        return [
          { text: `v${pSub}(${n}!) = ∑ v${pSub}(m)  (1 ≤ m ≤ ${n})`, tag: 'cols', tone: 'blue' },
          { text: `Tower height = v${pSub}(m)`, tag: 'cols', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Horizontal Layers',
      duration: 2600,
      chips: (val, extra) => {
        const n = clamp(Math.round(val), 6, 25);
        const p = LEG_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1)];
        const leg = computeLegendreBaseP(n, p);
        return [
          {
            text: leg.layers.map((l) => `⌊${n}/${l.power}⌋`).join(' + '),
            tag: 'rows',
            tone: 'gold',
          },
          {
            text:
              leg.layers.length > 1
                ? `= ${leg.layers.map((l) => l.count).join(' + ')} = ${leg.total}`
                : `= ${leg.total}`,
            tag: 'rows',
            tone: 'green',
          },
        ];
      },
    },
    {
      label: '3 · Base-p Digit Form',
      duration: 2600,
      isResult: true,
      chips: (val, extra) => {
        const n = clamp(Math.round(val), 6, 25);
        const p = LEG_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1)];
        const pSub = toSub(p);
        const leg = computeLegendreBaseP(n, p);
        return [
          { text: `${n} = (${leg.digits})${pSub},  S${pSub}(${n}) = ${leg.digitSum}`, tag: 'binary', tone: 'violet' },
          { text: `v${pSub}(${n}!) = (${n} − ${leg.digitSum})/${p - 1} = ${leg.total}`, tag: 'binary', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setExtra }) => {
    const n = clamp(Math.round(param), 6, 25);
    const pIdx = clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1);
    const prime = LEG_PRIMES[pIdx];
    const leg = computeLegendreBaseP(n, prime);
    const prog = easeOutCubic(t);

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      LEG_PRIMES.map((pv, idx) => ({
        id: `leg-prime-${pv}`,
        label: `p = ${pv}`,
        active: idx === pIdx,
        tone: 'blue',
        onClick: () => setExtra?.('primeIdx', idx),
      })),
      registerRegion,
      { pillW: 62, gap: 8, fontSize: 14, seedBase: 11020 }
    );

    const numLayers = leg.layers.length;
    const compact = layout.leftW < 340;
    const grid = computeGridLayout(layout, numLayers, n, {
      topY: pillBot + 24,
      bottomPad: 36,
      sidePad: compact ? 40 : 66,
      centerShiftX: 6,
      maxCellH: 42,
      minCellH: 22,
      minCellW: compact ? 4 : 8,
      gapX: compact && n > 16 ? 0 : 2,
      gapY: 4,
    });

    const layerColors = [pal.blue, pal.gold, pal.violet, pal.red, pal.green];
    const layerTones: CanvasTone[] = ['blue', 'gold', 'violet', 'red', 'green'];
    const cells: GridCellSpec[] = [];
    const hachureTargets: Array<{ x: number; y: number; col: string; alpha: number; seed: number }> = [];

    leg.layers.forEach((layer, rIdx) => {
      const gridRow = numLayers - 1 - rIdx;
      const ry = grid.gy + gridRow * (grid.cellH + grid.gapY);
      const rowCy = grid.cellCenter(gridRow, 0)[1];
      const col = layerColors[rIdx % layerColors.length];
      const tone = layerTones[rIdx % layerTones.length];

      if (stepIdx >= 1) {
        const rowSpot = hoverTag === 'rows';
        roughRoundRect(ctx, grid.gx - 4, ry, grid.totalW + 8, grid.cellH, 6, {
          stroke: col,
          lw: rowSpot ? 2.6 : 1.3,
          dash: [5, 5],
          alpha: (stepIdx === 1 ? prog : 1) * (hoverTag && !rowSpot ? 0.25 : 0.72),
          seed: 11100 + rIdx * 37,
        });
      }

      handLabel(ctx, `${prime}${toSup(rIdx + 1)} | m`, grid.gx - 10, rowCy, {
        size: compact ? 11 : 16,
        color: col,
        align: 'right',
      });

      if (stepIdx >= 1) {
        handLabel(ctx, `= ${layer.count}`, grid.gx + grid.totalW + 10, rowCy, {
          size: compact ? 12 : 19,
          color: col,
          align: 'left',
          alpha: stepIdx === 1 ? prog : 1,
        });
      }

      for (let m = 1; m <= n; m++) {
        if (m % layer.power !== 0) continue;
        const reveal = stepIdx === 0 ? clamp(prog * n - (m - 1) * 0.65, 0, 1) : 1;
        if (reveal <= 0.01) continue;

        const colSpot = hoverTag === 'cols';
        cells.push({
          id: `leg-cell-${rIdx}-${m}`,
          row: gridRow,
          col: m - 1,
          label: '',
          tone,
          lw: colSpot ? 2.6 : 1.7,
          alpha: reveal,
        });
        if (grid.cellW > 6) {
          hachureTargets.push({
            x: grid.gx + (m - 1) * (grid.cellW + grid.gapX) + 2,
            y: ry + 2,
            col,
            alpha: 0.28 * reveal,
            seed: 11500 + rIdx * 61 + m * 7,
          });
        }
      }
    });

    const cellInset = compact && n > 16 ? 0.5 : 2;
    drawCellGrid(ctx, pal, grid, cells, registerRegion, {
      inset: cellInset,
      radius: 4,
      seedBase: 11300,
    });
    for (const h of hachureTargets) {
      hachureRect(
        ctx,
        h.x,
        h.y,
        Math.max(0, grid.cellW - cellInset * 2),
        Math.max(0, grid.cellH - cellInset * 2),
        {
          stroke: h.col,
          gap: 7,
          alpha: h.alpha,
          seed: h.seed,
        }
      );
    }

    const baseY = grid.gy + grid.totalH;
    for (let m = 1; m <= n; m++) {
      const [cx] = grid.cellCenter(numLayers - 1, m - 1);
      if ((!compact && n <= 16) || m % prime === 0 || m === 1) {
        handLabel(ctx, `${m}`, cx, baseY + 16, {
          size: compact ? 10 : n > 18 ? 13 : 16,
          color: m % prime === 0 ? pal.ink : pal.muted,
        });
      }
    }

    const primeSub = toSub(prime);
    const summary: SummaryLine[] = [
      { text: `n = ${n} = (${leg.digits})${primeSub}`, color: pal.violet, tag: 'binary' },
      { text: `S${primeSub}(${n}) = ${leg.digitSum}`, color: pal.ink, size: 18, tag: 'binary' },
      ...leg.layers.map((l, i) => ({
        text: `⌊${n}/${l.power}⌋ = ${l.count}`,
        color: layerColors[i % layerColors.length],
        size: 18,
        tag: 'rows',
      })),
      {
        text: `v${primeSub}(${n}!) = (${n} − ${leg.digitSum})/${prime - 1} = ${leg.total}`,
        color: pal.green,
        divider: true,
        tag: 'binary',
        highlight: stepIdx === 2 ? pal.green : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      `LEGENDRE (p = ${prime})`,
      summary,
      hoverTag,
      11900
    );
  },
};
