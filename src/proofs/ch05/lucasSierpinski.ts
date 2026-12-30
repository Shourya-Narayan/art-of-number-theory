import { clamp, easeOutCubic } from '../../engine/math/core';
import { isBinomOdd, popcount } from '../../engine/math/numberTheory';
import { computeGridLayout, drawCellGrid, drawPillBar, type GridCellSpec } from '../../engine/canvasUi';
import {
  drawSummaryCard,
  handLabel,
  roughPolygon,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 5: Thm 5.13: Lucas's Theorem & Sierpinski Pascal mod 2
// =========================================================================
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

function toSup(n: number): string {
  return String(n)
    .split('')
    .map((ch) => SUP_DIGITS[ch] ?? ch)
    .join('');
}

const LUCAS_PRESET_ROWS = [5, 7, 10, 11, 15];

export const lucasSierpinskiProof: ProofModule = {
  id: 'lucas-sierpinski',
  chapter: 5,
  badge: 'Thm 5.13',
  title: "Lucas's Theorem & Pascal mod 2",
  stage: 'Thm',
  usesPointerHover: true,
  hint: 'Drag row n or hover over any cell in Pascal’s triangle to check bitmask k ⊆ n',
  slider: {
    label: 'Row n',
    min: 0,
    max: 15,
    step: 1,
    defaultValue: 11,
    formatValue: (v) => `n = ${Math.round(v)} = (${Math.round(v).toString(2).padStart(4, '0')})₂`,
  },
  steps: [
    {
      label: '1 · Pascal mod 2',
      duration: 2100,
      chips: () => [{ text: `C(n, k) mod 2 = Sierpiński triangle`, tag: 'odd', tone: 'blue' }],
    },
    {
      label: '2 · Solid Rows 2ʳ−1',
      duration: 2200,
      chips: () => [{ text: `Solid rows: n ∈ {0, 1, 3, 7, 15}`, tag: 'solid', tone: 'gold' }],
    },
    {
      label: '3 · Bit Inclusion k ⊆ n',
      duration: 2300,
      chips: () => [{ text: `C(n, k) odd ⇔ ∀ i, kᵢ ≤ nᵢ (k ⊆ n)`, tag: 'row', tone: 'violet' }],
    },
    {
      label: '4 · Odd Count 2ˢ',
      duration: 2500,
      isResult: true,
      chips: (v) => {
        const s2 = popcount(clamp(Math.round(v), 0, 15));
        return [
          { text: `#{odd in row ${Math.round(v)}} = 2${toSup(s2)} = ${1 << s2}`, tag: 'row', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, pointer, registerRegion, setParam }) => {
    const selN = clamp(Math.round(param), 0, 15);
    const prog = easeOutCubic(t);
    const solidRows = new Set([0, 1, 3, 7, 15]);
    const totalRows = 16;

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      LUCAS_PRESET_ROWS.map((rVal) => ({
        id: `lucas-row-${rVal}`,
        label: `row ${rVal}`,
        active: selN === rVal,
        tone: 'violet' as const,
        onClick: () => setParam?.(rVal),
      })),
      registerRegion,
      { y: layout.safeTop + 4, pillW: 68, pillH: 22, gap: 8, radius: 7, fontSize: 12, seedBase: 8010 }
    );

    const grid = computeGridLayout(layout, totalRows, totalRows, {
      topY: pillBot + 14,
      bottomPad: 12,
      sidePad: 22,
      maxCellW: 26,
      maxCellH: 26,
      square: true,
    });
    const cell = grid.cellW;
    const cx = grid.gx + grid.totalW / 2;
    const topY = grid.gy;

    const animRows = stepIdx === 0 ? Math.max(1, Math.ceil(prog * totalRows)) : totalRows;

    let hoveredCell: { n: number; k: number; odd: boolean } | null = null;
    const gridCells: GridCellSpec[] = [];

    for (let n = 0; n < animRows; n++) {
      const colOffset = (totalRows - 1 - n) / 2;
      const [firstCx, rowCy] = grid.cellCenter(n, colOffset);
      const rx0 = firstCx - cell / 2;
      const ry = rowCy - cell / 2;
      const rowW = (n + 1) * cell;
      const isSelectedRow = n === selN;
      const isSolid = solidRows.has(n);

      if (isSelectedRow) {
        roughRoundRect(ctx, rx0 - 8, ry - 2, rowW + 16, cell + 4, 6, {
          fill: pal.violetSoft,
          stroke: pal.violet,
          lw: 2,
          seed: 8100 + n,
        });
      }

      if (n === selN || isSolid || n % 4 === 0) {
        handLabel(ctx, `${n}`, rx0 - 16, ry + cell / 2, {
          size: n === selN ? 17 : 13,
          color: n === selN ? pal.violet : isSolid ? pal.gold : pal.muted,
          align: 'right',
        });
      }

      for (let k = 0; k <= n; k++) {
        const odd = isBinomOdd(n, k);
        const [cellCx, cellCy] = grid.cellCenter(n, k + colOffset);
        const x = cellCx - cell / 2;
        const y = cellCy - cell / 2;

        if (pointer && pointer.x >= x && pointer.x <= x + cell && pointer.y >= y && pointer.y <= y + cell) {
          hoveredCell = { n, k, odd };
        }

        const isHov = hoveredCell && hoveredCell.n === n && hoveredCell.k === k;
        const dimForSolid = hoverTag === 'solid' && !isSolid;
        const dimForRow = hoverTag === 'row' && n !== selN;

        let fill = odd ? pal.blue : 'transparent';
        let stroke = odd ? pal.blue : pal.ghost;
        let alpha = dimForSolid || dimForRow ? 0.22 : 1;

        if (isSelectedRow) {
          fill = odd ? pal.green : pal.cardBg;
          stroke = odd ? pal.green : pal.ghost;
        } else if (isSolid && odd && stepIdx === 1) {
          fill = pal.gold;
          stroke = pal.gold;
        }

        if (isHov) {
          stroke = pal.red;
          alpha = 1;
        }

        gridCells.push({
          id: `lucas-cell-${n}-${k}`,
          row: n,
          col: k + colOffset,
          label: '',
          fill,
          stroke,
          lw: isHov ? 2.4 : odd ? 1.2 : 0.8,
          alpha: alpha * (odd ? 0.85 : 0.45),
          onClick: () => setParam?.(n),
        });
      }
    }

    drawCellGrid(ctx, pal, grid, gridCells, registerRegion, {
      inset: 1.6,
      radius: 3,
      seedBase: 8200,
    });

    const baseHalf = grid.totalW / 2 + 8;
    roughPolygon(
      ctx,
      [
        [cx, topY - 12],
        [cx - baseHalf, topY + grid.totalH + 6],
        [cx + baseHalf, topY + grid.totalH + 6],
      ],
      {
        stroke: pal.ghost,
        lw: 1.5,
        dash: [5, 5],
        seed: 8500,
      }
    );

    const inspectN = hoveredCell ? hoveredCell.n : selN;
    const inspectK = hoveredCell ? hoveredCell.k : Math.min(selN, selN & 0b1010);
    const inspectOdd = isBinomOdd(inspectN, inspectK);
    const s2 = popcount(selN);

    const summary: SummaryLine[] = [
      { text: `Row n = ${selN} = (${selN.toString(2).padStart(4, '0')})₂`, color: pal.violet, tag: 'row' },
      { text: `Solid rows: 0, 1, 3, 7, 15`, color: pal.gold, size: 19, tag: 'solid' },
      {
        text: `Cell (${inspectN}, ${inspectK}):`,
        color: pal.muted,
        size: 18,
        divider: true,
        tag: 'row',
      },
      {
        text: `k = (${inspectK.toString(2).padStart(4, '0')})₂ ${inspectOdd ? '⊆' : '⊈'} (${inspectN.toString(2).padStart(4, '0')})₂`,
        color: inspectOdd ? pal.green : pal.red,
        size: 19,
        tag: 'row',
      },
      {
        text: `C(${inspectN},${inspectK}) ≡ ${inspectOdd ? 1 : 0} (mod 2)`,
        color: inspectOdd ? pal.green : pal.red,
        tag: 'odd',
      },
      {
        text: `1-bits: s = S₂(${selN}) = ${s2}`,
        color: pal.muted,
        size: 18,
        divider: true,
        tag: 'row',
      },
      {
        text: `#{odd} = 2ˢ = 2${toSup(s2)} = ${1 << s2}`,
        color: pal.green,
        tag: 'row',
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
      'LUCAS BIT-MASK LAW',
      summary,
      hoverTag,
      8900
    );
  },
};
