import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeDivisorTensor, type MultiplicativeFuncId } from '../../engine/math/models/ch06';
import { computeGridLayout, drawCellGrid, drawPillBar, type GridCellSpec } from '../../engine/canvasUi';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 6: Thm 6.9 (Fig 6.2): Coprime Divisor Tensor Bijection
// =========================================================================
const TENSOR_PAIRS: Array<{ m: number; n: number; tag: string }> = [
  { m: 4, n: 9, tag: '(4, 9) coprime' },
  { m: 6, n: 5, tag: '(6, 5) coprime' },
  { m: 8, n: 3, tag: '(8, 3) coprime' },
  { m: 4, n: 6, tag: '(4, 6) non-coprime' },
];

const FUNC_MODES: Array<{ id: MultiplicativeFuncId; label: string; sym: string }> = [
  { id: 'one', label: 'f = 1 (τ)', sym: '1' },
  { id: 'id', label: 'f = id (σ)', sym: 'id' },
  { id: 'phi', label: 'f = φ', sym: 'φ' },
];

export const divisorTensorProof: ProofModule = {
  id: 'divisor-tensor',
  chapter: 6,
  badge: 'Thm 6.9 · Fig 6.2',
  title: 'Divisor Tensor Matrix (Coprime)',
  stage: 'Thm',
  hint: 'Switch (m, n) or function f ∈ {1, id, φ} and click any cell (d₁, d₂) to watch F(mn) = F(m)F(n) factor',
  slider: {
    label: 'Pair (m, n)',
    min: 0,
    max: TENSOR_PAIRS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => TENSOR_PAIRS[clamp(Math.round(v), 0, TENSOR_PAIRS.length - 1)].tag,
  },
  defaultExtra: { funcIdx: 1, selRow: 1, selCol: 1 },
  steps: [
    {
      label: '1 · Factor Coprime Divisors',
      duration: 2100,
      chips: (v) => {
        const pr = TENSOR_PAIRS[clamp(Math.round(v), 0, TENSOR_PAIRS.length - 1)];
        return [{ text: `d₁ | ${pr.m}, d₂ | ${pr.n} ↦ d₁d₂ | ${pr.m * pr.n}`, tag: 'bij', tone: 'blue' }];
      },
    },
    {
      label: '2 · Tensor Product Grid',
      duration: 2400,
      chips: (v, ex) => {
        const pr = TENSOR_PAIRS[clamp(Math.round(v), 0, TENSOR_PAIRS.length - 1)];
        const fMode = FUNC_MODES[clamp(Math.round(Number(ex?.funcIdx ?? 1)), 0, 2)];
        const ten = computeDivisorTensor(pr.m, pr.n, fMode.id);
        return [
          {
            text: ten.coprime ? `f(d₁d₂) = f(d₁)f(d₂) exact ✓` : `gcd(${pr.m},${pr.n}) > 1 → duplicates ✕`,
            tag: 'grid',
            tone: ten.coprime ? 'green' : 'red',
          },
        ];
      },
    },
    {
      label: '3 · Sum F(mn) = F(m)F(n)',
      duration: 2600,
      isResult: true,
      chips: (v, ex) => {
        const pr = TENSOR_PAIRS[clamp(Math.round(v), 0, TENSOR_PAIRS.length - 1)];
        const fMode = FUNC_MODES[clamp(Math.round(Number(ex?.funcIdx ?? 1)), 0, 2)];
        const ten = computeDivisorTensor(pr.m, pr.n, fMode.id);
        return [
          { text: `F(${ten.mn}) = ${ten.sumMN}, F(${pr.m})·F(${pr.n}) = ${ten.sumM * ten.sumN}`, tag: 'sum', tone: ten.coprime ? 'green' : 'red' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const pIdx = clamp(Math.round(param), 0, TENSOR_PAIRS.length - 1);
    const pr = TENSOR_PAIRS[pIdx];
    const funcIdx = clamp(Math.round(Number(extra?.funcIdx ?? 1)), 0, FUNC_MODES.length - 1);
    const fMode = FUNC_MODES[funcIdx];
    const ten = computeDivisorTensor(pr.m, pr.n, fMode.id);
    const prog = easeOutCubic(t);

    // Top rows: pair pills + function switcher
    const { bottomY: pairBot } = drawPillBar(
      ctx,
      pal,
      layout,
      TENSOR_PAIRS.map((item, idx) => {
        const isBad = idx === 3;
        return {
          id: `tensor-pair-${idx}`,
          label: `(${item.m}, ${item.n})${isBad ? ' ×' : ''}`,
          active: idx === pIdx,
          tone: (isBad ? 'red' : 'blue') as 'red' | 'blue',
          onClick: () => {
            setParam?.(idx);
            setExtra?.('selRow', 0);
            setExtra?.('selCol', 0);
          },
        };
      }),
      registerRegion,
      { y: layout.safeTop + 14, pillW: 94, pillH: 22, gap: 6, radius: 7, fontSize: 12, seedBase: 31010 }
    );

    const { bottomY: funcBot } = drawPillBar(
      ctx,
      pal,
      layout,
      FUNC_MODES.map((fm, idx) => ({
        id: `tensor-func-${idx}`,
        label: fm.label,
        active: idx === funcIdx,
        tone: 'gold' as const,
        onClick: () => setExtra?.('funcIdx', idx),
      })),
      registerRegion,
      { y: pairBot + 8, pillW: 94, pillH: 22, gap: 8, radius: 7, fontSize: 12, seedBase: 31100 }
    );

    const rows = ten.divsM.length;
    const cols = ten.divsN.length;
    const selRow = clamp(Math.round(Number(extra?.selRow ?? 1)), 0, rows - 1);
    const selCol = clamp(Math.round(Number(extra?.selCol ?? 1)), 0, cols - 1);

    const grid = computeGridLayout(layout, rows, cols, {
      topY: funcBot + 36,
      bottomPad: 42,
      sidePad: 56,
      maxCellW: 92,
      maxCellH: 66,
      centerShiftX: 28,
    });
    const { gx, gy, cellW, cellH, totalW } = grid;

    const cellTag = fMode.id === 'one' ? 'f' : fMode.sym;

    // Column headers d_2 | n
    handLabel(ctx, `d₂ | ${pr.n}`, gx + totalW / 2, gy - 32, { size: 14, color: pal.red });
    for (let j = 0; j < cols; j++) {
      const d2 = ten.divsN[j];
      const f2 = ten.cells[j].fD2;
      handLabel(ctx, `${d2} (${cellTag}=${f2})`, gx + j * cellW + cellW / 2, gy - 12, {
        size: 12,
        color: j === selCol ? pal.red : pal.muted,
      });
    }

    // Row headers d_1 | m
    handLabel(ctx, `d₁ | ${pr.m}`, gx - 48, gy - 14, { size: 14, color: pal.gold, align: 'right' });
    for (let i = 0; i < rows; i++) {
      const d1 = ten.divsM[i];
      const f1 = ten.cells[i * cols].fD1;
      handLabel(ctx, `${d1} (${cellTag}=${f1})`, gx - 10, gy + i * cellH + cellH / 2, {
        size: 12,
        color: i === selRow ? pal.gold : pal.muted,
        align: 'right',
      });
    }

    // Detect duplicate products if non-coprime
    const seenCounts = new Map<number, number>();
    for (const c of ten.cells) seenCounts.set(c.product, (seenCounts.get(c.product) ?? 0) + 1);

    const gridCells: GridCellSpec[] = [];
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const cell = ten.cells[i * cols + j];
        const isSel = i === selRow && j === selCol;
        const isDup = !ten.coprime && (seenCounts.get(cell.product) ?? 1) > 1;
        const reveal = stepIdx === 0 ? prog >= (i * cols + j) / ten.cells.length : true;

        const fill = isSel
          ? pal.violetSoft
          : isDup
            ? pal.redSoft
            : stepIdx >= 1 && (i === selRow || j === selCol)
              ? pal.goldSoft
              : pal.cardBg;
        const stroke = isSel ? pal.violet : isDup ? pal.red : ten.coprime ? pal.green : pal.blue;

        gridCells.push({
          id: `tensor-cell-${i}-${j}`,
          row: i,
          col: j,
          label: `${cell.product}${isDup ? '*' : ''}`,
          subLabel: stepIdx >= 1 ? `${cellTag}=${cell.fProd}` : undefined,
          fill,
          stroke,
          labelColor: isDup ? pal.red : pal.ink,
          subLabelColor: cell.fD1 * cell.fD2 === cell.fProd ? pal.green : pal.red,
          lw: isSel ? 3 : isDup ? 2.2 : 1.5,
          alpha: reveal ? 1 : 0.3,
          onClick: () => {
            setExtra?.('selRow', i);
            setExtra?.('selCol', j);
          },
        });
      }
    }

    drawCellGrid(ctx, pal, grid, gridCells, registerRegion, {
      inset: 3,
      radius: 7,
      fontSize: cellW >= 68 ? 19 : cellW >= 44 ? 15 : 12,
      subFontSize: cellW >= 48 ? 11 : 9,
      seedBase: 31400,
    });

    if (stepIdx >= 1) {
      const [scx, scy] = grid.cellCenter(selRow, selCol);
      hachureRect(ctx, scx - cellW / 2 + 5, scy - cellH / 2 + 5, cellW - 10, cellH - 10, {
        stroke: pal.violet,
        gap: 9,
        alpha: 0.2,
        seed: 31550,
      });
    }

    const active = ten.cells[selRow * cols + selCol];
    const prodMatch = active.fD1 * active.fD2 === active.fProd;
    const sumMatch = ten.sumM * ten.sumN === ten.sumMN && ten.isBijection;

    const summary: SummaryLine[] = [
      {
        text: `Pair (${pr.m}, ${pr.n}): gcd = ${ten.coprime ? '1 (coprime)' : '2 (not coprime)'}`,
        color: ten.coprime ? pal.green : pal.red,
        tag: 'bij',
      },
      {
        text: `Cell (${active.d1}, ${active.d2}) ↦ d = ${active.product}`,
        color: pal.violet,
        divider: true,
        tag: 'grid',
      },
      {
        text: prodMatch
          ? `${cellTag}(${active.d1})·${cellTag}(${active.d2}) = ${active.fD1}·${active.fD2} = ${active.fProd} = ${cellTag}(${active.product})`
          : `${cellTag}(${active.d1})·${cellTag}(${active.d2}) = ${active.fD1 * active.fD2} ≠ ${active.fProd} = ${cellTag}(${active.product})`,
        color: prodMatch ? pal.green : pal.red,
        size: 15,
        tag: 'grid',
      },
      {
        text: `F(${pr.m})·F(${pr.n}) = ${ten.sumM}·${ten.sumN} = ${ten.sumM * ten.sumN}`,
        color: pal.gold,
        size: 17,
        divider: true,
        tag: 'sum',
      },
      {
        text: `Actual F(${ten.mn}) = ${ten.sumMN} ${sumMatch ? '✓' : '≠ grid sum'}`,
        color: sumMatch ? pal.green : pal.red,
        size: 18,
        tag: 'sum',
        highlight: stepIdx === 2 ? (sumMatch ? pal.green : pal.red) : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'DIVISOR TENSOR GRID',
      summary,
      hoverTag,
      31900
    );
  },
};
