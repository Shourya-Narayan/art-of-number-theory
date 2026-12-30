import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeCrtLatticeBlock } from '../../engine/math/models/ch04';
import { computeGridLayout, drawCellGrid, drawPillBar, type GridCellSpec } from '../../engine/canvasUi';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 4: L3.3 (Fig 4.5 · USAMO 1995): CRT Invisible n × n Lattice Square
// =========================================================================
const SUB_DIGITS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'] as const;
function toSub(n: number): string {
  return String(Math.round(n))
    .split('')
    .map((ch) => (ch >= '0' && ch <= '9' ? SUB_DIGITS[Number(ch)] : ch))
    .join('');
}

const BLOCK_PRESETS = [
  { n: 2, shuffled: false, label: '2×2 Ordered' },
  { n: 2, shuffled: true, label: '2×2 Swapped' },
  { n: 3, shuffled: false, label: '3×3 Block' },
];

export const crtLatticeBlockProof: ProofModule = {
  id: 'crt-lattice-block',
  chapter: 4,
  badge: 'L3.3 · Fig 4.5',
  title: 'CRT Invisible Lattice Square',
  stage: 'L3',
  hint: 'Pick grid preset or click any cell (i, j) to inspect how row product Aᵢ & column product Bⱼ share prime pᵢ,ⱼ',
  slider: {
    label: 'Block Size n',
    min: 2,
    max: 3,
    step: 1,
    defaultValue: 2,
    formatValue: (v) => `${Math.round(v)}×${Math.round(v)} block (${Math.round(v) ** 2} distinct primes)`,
  },
  defaultExtra: { shuffled: 0, selRow: 0, selCol: 1 },
  steps: [
    {
      label: '1 · Assign n² Distinct Primes',
      duration: 2100,
      chips: (v) => [{ text: `${Math.round(v)}² = ${Math.round(v) ** 2} distinct primes pᵢ,ⱼ`, tag: 'grid', tone: 'blue' }],
    },
    {
      label: '2 · Independent CRT for x₀, y₀',
      duration: 2400,
      chips: () => [
        { text: `Aᵢ | x₀+i (row CRT)`, tag: 'crt2d', tone: 'gold' },
        { text: `Bⱼ | y₀+j (col CRT)`, tag: 'crt2d', tone: 'red' },
      ],
    },
    {
      label: '3 · Shared Prime pᵢ,ⱼ Lock',
      duration: 2600,
      isResult: true,
      chips: () => [
        { text: `pᵢ,ⱼ | gcd(x₀+i, y₀+j)`, tag: 'intersect', tone: 'green' },
        { text: `□`, tone: 'green' },
      ],
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const n = clamp(Math.round(param), 2, 3);
    const shuffled = Number(extra?.shuffled ?? 0) === 1 && n === 2;
    const blk = computeCrtLatticeBlock(n, shuffled);
    const prog = easeOutCubic(t);

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      BLOCK_PRESETS.map((pr, idx) => ({
        id: `crt-blk-preset-${idx}`,
        label: pr.label,
        active: n === pr.n && shuffled === pr.shuffled,
        tone: 'blue' as const,
        onClick: () => {
          setParam?.(pr.n);
          setExtra?.('shuffled', pr.shuffled ? 1 : 0);
          setExtra?.('selRow', 0);
          setExtra?.('selCol', Math.min(1, pr.n - 1));
        },
      })),
      registerRegion,
      { pillW: 104, gap: 8, fontSize: 13, seedBase: 27010 }
    );

    const selRow = clamp(Math.round(Number(extra?.selRow ?? 0)), 0, n - 1);
    const selCol = clamp(Math.round(Number(extra?.selCol ?? 0)), 0, n - 1);

    const headerW = Math.min(100, Math.max(72, layout.leftW * 0.28));
    const headerH = 40;
    const grid = computeGridLayout(layout, n, n, {
      topY: pillBot + 56,
      bottomPad: 42,
      sidePad: headerW * 0.55 + 14,
      maxCellW: n === 2 ? 108 : 80,
      maxCellH: n === 2 ? 108 : 80,
      square: true,
      centerShiftX: headerW * 0.35,
    });
    const { gx, gy, cellW: cellS, totalH } = grid;

    // Column headers: B_j divides y_0 + j
    for (let j = 0; j < n; j++) {
      const isColSel = j === selCol;
      const hx = gx + j * cellS + 4;
      const hy = gy - headerH - 6;
      roughRoundRect(ctx, hx, hy, cellS - 8, headerH, 6, {
        fill: stepIdx >= 1 && isColSel ? pal.redSoft : pal.cardBg,
        stroke: stepIdx >= 1 && isColSel ? pal.red : pal.ghost,
        lw: isColSel ? 2.2 : 1.3,
        seed: 27200 + j * 17,
      });
      handLabel(ctx, `B${toSub(j + 1)} = ${blk.colProducts[j].toString()}`, hx + (cellS - 8) / 2, hy + 13, {
        size: n === 3 ? 11 : 13,
        color: isColSel ? pal.red : pal.muted,
      });
      handLabel(ctx, `| (y₀ + ${j + 1})`, hx + (cellS - 8) / 2, hy + 29, {
        size: 11,
        color: pal.muted,
      });
    }

    // Row headers: A_i divides x_0 + i
    for (let i = 0; i < n; i++) {
      const isRowSel = i === selRow;
      const hx = gx - headerW - 6;
      const hy = gy + i * cellS + 4;
      roughRoundRect(ctx, hx, hy, headerW, cellS - 8, 6, {
        fill: stepIdx >= 1 && isRowSel ? pal.goldSoft : pal.cardBg,
        stroke: stepIdx >= 1 && isRowSel ? pal.gold : pal.ghost,
        lw: isRowSel ? 2.2 : 1.3,
        seed: 27300 + i * 19,
      });
      handLabel(ctx, `A${toSub(i + 1)} = ${blk.rowProducts[i].toString()}`, hx + headerW / 2, hy + (cellS - 8) / 2 - 9, {
        size: n === 3 ? 11 : 13,
        color: isRowSel ? pal.gold : pal.muted,
      });
      handLabel(ctx, `| (x₀ + ${i + 1})`, hx + headerW / 2, hy + (cellS - 8) / 2 + 10, {
        size: 11,
        color: pal.muted,
      });
    }

    // Matrix cells (i, j)
    const gridCells: GridCellSpec[] = [];
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const cell = blk.cells[i * n + j];
        const isSel = i === selRow && j === selCol;
        const inCrosshair = i === selRow || j === selCol;
        const reveal = stepIdx === 0 ? prog >= (i * n + j) / (n * n) : true;

        const fill = isSel
          ? pal.greenSoft
          : stepIdx >= 2 && inCrosshair
            ? pal.violetSoft
            : pal.cardBg;
        const stroke = isSel
          ? pal.green
          : stepIdx >= 2 && i === selRow
            ? pal.gold
            : stepIdx >= 2 && j === selCol
              ? pal.red
              : pal.blue;

        const pairLbl =
          n === 2
            ? `(${cell.rowValStr}, ${cell.colValStr})`
            : `(x₀ + ${i + 1}, y₀ + ${j + 1})`;

        gridCells.push({
          id: `crt-blk-cell-${i}-${j}`,
          row: i,
          col: j,
          label: reveal ? `p = ${cell.prime}` : '',
          subLabel: reveal && stepIdx >= 1 ? pairLbl : undefined,
          fill,
          stroke,
          labelColor: isSel ? pal.green : pal.blue,
          subLabelColor: pal.ink,
          lw: isSel ? 3 : inCrosshair ? 2 : 1.5,
          alpha: reveal ? (hoverTag === 'intersect' && !isSel ? 0.35 : 1) : 0.25,
          onClick: () => {
            setExtra?.('selRow', i);
            setExtra?.('selCol', j);
          },
        });
      }
    }

    drawCellGrid(ctx, pal, grid, gridCells, registerRegion, {
      inset: 4,
      radius: 8,
      fontSize: n === 2 ? (cellS >= 72 ? 22 : 15) : (cellS >= 56 ? 17 : 12),
      subFontSize: n === 2 ? (cellS >= 72 ? 13 : 10) : (cellS >= 56 ? 11 : 9),
      seedBase: 27500,
    });

    if (stepIdx >= 2) {
      const [scx, scy] = grid.cellCenter(selRow, selCol);
      hachureRect(ctx, scx - cellS / 2 + 6, scy - cellS / 2 + 6, cellS - 12, cellS - 12, {
        stroke: pal.green,
        gap: 10,
        alpha: 0.2,
        seed: 27650,
      });
    }

    // Bottom solved anchor banner
    if (stepIdx >= 1) {
      handLabel(
        ctx,
        n === 2
          ? `Solved CRT anchor: (x₀, y₀) = (${blk.x0.toString()}, ${blk.y0.toString()})`
          : `9 distinct primes → 3×3 CRT solution (x₀, y₀) constructed`,
        layout.leftCx,
        Math.min(layout.safeBot - 14, gy + totalH + 26),
        { size: 15, color: pal.green, halo: pal.halo }
      );
    }

    const selCell = blk.cells[selRow * n + selCol];
    const fmtBig = (v: bigint) => (v.toString().length > 10 ? `...${v.toString().slice(-8)}` : v.toString());

    const summary: SummaryLine[] = [
      { text: `${n}×${n} distinct primes (${n * n} total)`, color: pal.blue, tag: 'grid' },
      { text: `x₀ = ${fmtBig(blk.x0)}`, color: pal.gold, size: 17, divider: true, tag: 'crt2d' },
      { text: `y₀ = ${fmtBig(blk.y0)}`, color: pal.red, size: 17, tag: 'crt2d' },
      {
        text: `Cell (${selRow + 1}, ${selCol + 1}): prime p = ${selCell.prime}`,
        color: pal.violet,
        size: 18,
        divider: true,
        tag: 'intersect',
      },
      {
        text: `${selCell.prime} | A${toSub(selRow + 1)} | (x₀ + ${selRow + 1}) & B${toSub(selCol + 1)} | (y₀ + ${selCol + 1})`,
        color: pal.ink,
        size: 15,
        tag: 'intersect',
      },
      {
        text: `gcd(x₀ + ${selRow + 1}, y₀ + ${selCol + 1}) ≥ ${selCell.prime} ✓`,
        color: pal.green,
        size: 18,
        divider: true,
        tag: 'intersect',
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
      'CRT LATTICE BLOCK',
      summary,
      hoverTag,
      27900
    );
  },
};
