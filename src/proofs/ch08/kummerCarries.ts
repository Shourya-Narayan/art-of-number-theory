import { computeGridLayout, drawCellGrid, drawPillBar, type GridCellSpec } from '../../engine/canvasUi';
import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeKummerCarries } from '../../engine/math/models/ch08';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 8: Thm 8.6 (Fig 8.3): Kummer Base-p Carry Engine
// =========================================================================
const KUMMER_PRIMES = [2, 3, 5];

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

export const kummerCarriesProof: ProofModule = {
  id: 'kummer-carries',
  chapter: 8,
  badge: 'Thm 8.6',
  title: "Kummer's Base-p Carry Engine",
  stage: 'Thm',
  hint: 'Slide k ∈ [1..99] in C(100, k) or switch base p ∈ {2, 3, 5}',
  slider: {
    label: 'Choose k in C(100,k)',
    min: 1,
    max: 99,
    step: 1,
    defaultValue: 37,
    formatValue: (v) => `C(100, ${Math.round(v)})`,
  },
  defaultExtra: { primeIdx: 0 },
  steps: [
    {
      label: '1 · Split N = k + (N − k) in Base p',
      duration: 2300,
      chips: (val, extra) => {
        const k = clamp(Math.round(val), 1, 99);
        const p = KUMMER_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, KUMMER_PRIMES.length - 1)];
        return [
          { text: `${k} + ${100 - k} = 100`, tag: 'digits', tone: 'blue' },
          { text: `Base p = ${p}`, tag: 'digits', tone: 'violet' },
        ];
      },
    },
    {
      label: '2 · Track Column Carries cᵢ ∈ {0, 1}',
      duration: 2600,
      chips: (val, extra) => {
        const k = clamp(Math.round(val), 1, 99);
        const p = KUMMER_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, KUMMER_PRIMES.length - 1)];
        const kum = computeKummerCarries(100, k, p);
        return [
          { text: `Carries = ${kum.totalCarries}`, tag: 'carries', tone: 'red' },
          { text: `Each carry drops S${toSub(p)} by ${p - 1}`, tag: 'carries', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Exact Valuation vₚ(C(100, k))',
      duration: 2800,
      isResult: true,
      chips: (val, extra) => {
        const k = clamp(Math.round(val), 1, 99);
        const p = KUMMER_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, KUMMER_PRIMES.length - 1)];
        const kum = computeKummerCarries(100, k, p);
        return [
          { text: `v${toSub(p)}(C(100, ${k})) = ${kum.totalCarries}`, tag: 'carries', tone: 'green' },
          {
            text:
              kum.totalCarries === 0
                ? `${p} ∤ C(100, ${k}) (Lucas)`
                : `${p}${toSup(kum.totalCarries)} ∥ C(100, ${k})`,
            tag: 'carries',
            tone: 'blue',
          },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setExtra }) => {
    const k = clamp(Math.round(param), 1, 99);
    const pIdx = clamp(Math.round(extra.primeIdx ?? 0), 0, KUMMER_PRIMES.length - 1);
    const p = KUMMER_PRIMES[pIdx];
    const kum = computeKummerCarries(100, k, p);
    const prog = easeOutCubic(t);

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      KUMMER_PRIMES.map((pv, idx) => ({
        id: `kum-prime-${pv}`,
        label: `p = ${pv}`,
        active: idx === pIdx,
        tone: 'violet',
        onClick: () => setExtra?.('primeIdx', idx),
      })),
      registerRegion,
      { pillW: 62, gap: 8, fontSize: 14, seedBase: 26020 }
    );

    const cols = kum.digitsSum.length;
    const compact = layout.leftW < 340;
    const grid = computeGridLayout(layout, 4, cols, {
      topY: pillBot + 26,
      bottomPad: 24,
      sidePad: compact ? 36 : 56,
      centerShiftX: compact ? 18 : 16,
      minCellW: compact ? 18 : 32,
      maxCellW: 52,
      minCellH: compact ? 26 : 32,
      maxCellH: 40,
      gapX: compact ? 4 : 8,
      gapY: compact ? 10 : 14,
    });

    const carryY = grid.cellCenter(0, 0)[1];
    const row1Y = grid.cellCenter(1, 0)[1];
    const row2Y = grid.cellCenter(2, 0)[1];
    const sumY = grid.cellCenter(3, 0)[1];
    const rowLblSz = compact ? 12 : 17;

    handLabel(ctx, `carry`, grid.gx - 12, carryY, { size: compact ? 11 : 15, color: pal.red, align: 'right' });
    handLabel(ctx, `${k} =`, grid.gx - 12, row1Y, { size: rowLblSz, color: pal.blue, align: 'right' });
    handLabel(ctx, `+ ${100 - k} =`, grid.gx - 12, row2Y, { size: rowLblSz, color: pal.violet, align: 'right' });
    handLabel(ctx, `100 =`, grid.gx - 12, sumY, { size: rowLblSz, color: pal.green, align: 'right' });

    const barY = (row2Y + sumY) / 2 - 1.5;
    roughRoundRect(ctx, grid.gx - 4, barY, grid.totalW + 8, 3, 2, {
      fill: pal.ink,
      stroke: pal.ink,
      lw: 1,
      seed: 26100,
    });

    const cells: GridCellSpec[] = [];
    for (let pos = 0; pos < cols; pos++) {
      const colIdx = cols - 1 - pos;
      const [cx] = grid.cellCenter(0, colIdx);
      const dA = kum.digitsK[pos];
      const dB = kum.digitsRest[pos];
      const dS = kum.digitsSum[pos];
      const carryOut = kum.carries[pos];
      const carryIn = pos > 0 ? kum.carries[pos - 1] : 0;

      handLabel(ctx, `${p}${toSup(pos)}`, cx, grid.gy - 14, { size: compact ? 10 : 13, color: pal.muted });

      if (stepIdx >= 1 && carryIn === 1) {
        const rev = stepIdx === 1 ? clamp(prog * cols - (pos - 1) * 0.7, 0, 1) : 1;
        cells.push({
          id: `kum-carry-${pos}`,
          row: 0,
          col: colIdx,
          label: `+1`,
          tone: 'red',
          lw: hoverTag === 'carries' ? 3 : 2,
          alpha: rev,
        });
      }

      cells.push(
        {
          id: `kum-a-${pos}`,
          row: 1,
          col: colIdx,
          label: `${dA}`,
          tone: 'blue',
          labelColor: pal.ink,
          lw: 1.6,
        },
        {
          id: `kum-b-${pos}`,
          row: 2,
          col: colIdx,
          label: `${dB}`,
          tone: 'violet',
          labelColor: pal.ink,
          lw: 1.6,
        },
        {
          id: `kum-s-${pos}`,
          row: 3,
          col: colIdx,
          label: `${dS}`,
          tone: carryOut && stepIdx >= 1 ? 'gold' : 'green',
          labelColor: pal.ink,
          lw: carryOut && stepIdx >= 1 ? 2.4 : 1.7,
        }
      );
    }

    drawCellGrid(ctx, pal, grid, cells, registerRegion, {
      inset: 2,
      radius: 6,
      fontSize: compact ? 14 : 19,
      seedBase: 26300,
    });

    if (stepIdx >= 1) {
      for (let pos = 0; pos < cols; pos++) {
        const colIdx = cols - 1 - pos;
        if (kum.carries[pos] === 1 && colIdx > 0) {
          const [cx] = grid.cellCenter(1, colIdx);
          const [nextCx] = grid.cellCenter(0, colIdx - 1);
          roughArrow(ctx, cx - 4, row1Y - grid.cellH * 0.45, nextCx + 8, carryY + grid.cellH * 0.35, {
            stroke: pal.red,
            lw: 1.8,
            headSize: 6,
            alpha: stepIdx === 1 ? prog : 0.9,
            seed: 26600 + pos * 23,
          });
        }
      }
    }

    const sK = kum.digitsK.reduce((a, b) => a + b, 0);
    const sR = kum.digitsRest.reduce((a, b) => a + b, 0);
    const sN = kum.digitsSum.reduce((a, b) => a + b, 0);
    const pSub = toSub(p);
    const summary: SummaryLine[] = [
      { text: `C(100, ${k}) in base p = ${p}`, color: pal.blue, tag: 'digits' },
      { text: `S${pSub}(${k}) = ${sK},  S${pSub}(${100 - k}) = ${sR}`, color: pal.violet, size: 17, tag: 'digits' },
      { text: `S${pSub}(100) = ${sN}`, color: pal.ink, size: 17, tag: 'digits' },
      { text: `(${sK} + ${sR} − ${sN}) / ${p - 1} = ${kum.totalCarries}`, color: pal.gold, size: 18, divider: true, tag: 'carries' },
      {
        text: `v${pSub}(C(100, ${k})) = ${kum.totalCarries} carries`,
        color: pal.green,
        divider: true,
        tag: 'carries',
        highlight: stepIdx === 2 ? pal.green : undefined,
      },
    ];
    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'KUMMER CARRIES', summary, hoverTag, 26900);
  },
};
