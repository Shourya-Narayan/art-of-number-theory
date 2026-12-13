import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeDivisorTensor, type MultiplicativeFuncId } from '../../engine/math/models/ch06';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 6: Thm 6.9 (Fig 6.2): Coprime Divisor Tensor Bijection
// =========================================================================
const TENSOR_PAIRS: Array<{ m: number; n: number; tag: string }> = [
  { m: 4, n: 9, tag: '(4, 9) coprime' },
  { m: 6, n: 5, tag: '(6, 5) coprime' },
  { m: 8, n: 3, tag: '(8, 3) coprime' },
  { m: 4, n: 6, tag: '(4, 6) non-coprime!' },
];

const FUNC_MODES: Array<{ id: MultiplicativeFuncId; label: string; sym: string }> = [
  { id: 'one', label: 'f = 1 (τ)', sym: '1' },
  { id: 'id', label: 'f = id (σ)', sym: 'd' },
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
          { text: `□`, tone: 'green' },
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

    // Top row: pair pills + function switcher
    const pillY = layout.safeTop + 4;
    const pairPillW = 92;
    const gap = 6;
    const pairStart = layout.leftCx - ((TENSOR_PAIRS.length * (pairPillW + gap)) - gap) / 2;
    TENSOR_PAIRS.forEach((item, idx) => {
      const bx = pairStart + idx * (pairPillW + gap);
      const active = idx === pIdx;
      const isBad = idx === 3;
      roughRoundRect(ctx, bx, pillY, pairPillW, 22, 7, {
        fill: active ? (isBad ? pal.redSoft : pal.blueSoft) : pal.cardBg,
        stroke: active ? (isBad ? pal.red : pal.blue) : pal.cardBorder,
        lw: active ? 2 : 1.1,
        seed: 31010 + idx * 17,
      });
      handLabel(ctx, `(${item.m},${item.n})${isBad ? '!' : ''}`, bx + pairPillW / 2, pillY + 11, {
        size: 12,
        color: active ? (isBad ? pal.red : pal.blue) : pal.muted,
      });
      registerRegion({
        id: `tensor-pair-${idx}`,
        x: bx,
        y: pillY,
        w: pairPillW,
        h: 22,
        cursor: 'pointer',
        onClick: () => {
          setParam?.(idx);
          setExtra?.('selRow', 0);
          setExtra?.('selCol', 0);
        },
      });
    });

    const fY = pillY + 30;
    const fW = 94;
    const fStart = layout.leftCx - ((FUNC_MODES.length * (fW + 8)) - 8) / 2;
    FUNC_MODES.forEach((fm, idx) => {
      const bx = fStart + idx * (fW + 8);
      const active = idx === funcIdx;
      roughRoundRect(ctx, bx, fY, fW, 22, 7, {
        fill: active ? pal.goldSoft : pal.cardBg,
        stroke: active ? pal.gold : pal.cardBorder,
        lw: active ? 2 : 1.1,
        seed: 31100 + idx * 23,
      });
      handLabel(ctx, fm.label, bx + fW / 2, fY + 11, {
        size: 12,
        color: active ? pal.gold : pal.muted,
      });
      registerRegion({
        id: `tensor-func-${idx}`,
        x: bx,
        y: fY,
        w: fW,
        h: 22,
        cursor: 'pointer',
        onClick: () => setExtra?.('funcIdx', idx),
      });
    });

    const rows = ten.divsM.length;
    const cols = ten.divsN.length;
    const selRow = clamp(Math.round(Number(extra?.selRow ?? 1)), 0, rows - 1);
    const selCol = clamp(Math.round(Number(extra?.selCol ?? 1)), 0, cols - 1);

    const gridTop = fY + 58;
    const availW = Math.max(180, layout.leftW - 110);
    const availH = Math.max(140, layout.safeBot - gridTop - 42);
    const cellW = Math.min(Math.floor(availW / cols), 92);
    const cellH = Math.min(Math.floor(availH / rows), 66);
    const gx = layout.leftCx - (cols * cellW) / 2 + 22;
    const gy = gridTop + Math.max(0, (availH - rows * cellH) / 2);

    // Column headers d_2 | n
    handLabel(ctx, `d₂ | ${pr.n}`, gx + (cols * cellW) / 2, gy - 32, { size: 14, color: pal.red });
    for (let j = 0; j < cols; j++) {
      const d2 = ten.divsN[j];
      const f2 = ten.cells[j].fD2;
      handLabel(ctx, `${d2} (${fMode.sym}=${f2})`, gx + j * cellW + cellW / 2, gy - 12, {
        size: 12,
        color: j === selCol ? pal.red : pal.muted,
      });
    }

    // Row headers d_1 | m
    handLabel(ctx, `d₁ | ${pr.m}`, gx - 48, gy - 14, { size: 14, color: pal.gold, align: 'right' });
    for (let i = 0; i < rows; i++) {
      const d1 = ten.divsM[i];
      const f1 = ten.cells[i * cols].fD1;
      handLabel(ctx, `${d1} (${f1})`, gx - 10, gy + i * cellH + cellH / 2, {
        size: 13,
        color: i === selRow ? pal.gold : pal.muted,
        align: 'right',
      });
    }

    // Detect duplicate products if non-coprime
    const seenCounts = new Map<number, number>();
    for (const c of ten.cells) seenCounts.set(c.product, (seenCounts.get(c.product) ?? 0) + 1);

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const cell = ten.cells[i * cols + j];
        const cx = gx + j * cellW + 3;
        const cy = gy + i * cellH + 3;
        const cw = cellW - 6;
        const ch = cellH - 6;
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

        roughRoundRect(ctx, cx, cy, cw, ch, 7, {
          fill,
          stroke,
          lw: isSel ? 3 : isDup ? 2.2 : 1.5,
          alpha: reveal ? 1 : 0.3,
          seed: 31400 + i * 31 + j * 17,
        });

        if (isSel && stepIdx >= 1) {
          hachureRect(ctx, cx + 2, cy + 2, cw - 4, ch - 4, {
            stroke: pal.violet,
            gap: 9,
            alpha: 0.2,
            seed: 31550,
          });
        }

        handLabel(ctx, `${cell.product}${isDup ? '*' : ''}`, cx + cw / 2, cy + ch * 0.38, {
          size: cellW >= 68 ? 19 : 15,
          color: isDup ? pal.red : pal.ink,
          halo: pal.halo,
        });
        if (stepIdx >= 1) {
          handLabel(ctx, `${fMode.sym}=${cell.fProd}`, cx + cw / 2, cy + ch * 0.74, {
            size: 11,
            color: cell.fD1 * cell.fD2 === cell.fProd ? pal.green : pal.red,
          });
        }

        registerRegion({
          id: `tensor-cell-${i}-${j}`,
          x: cx,
          y: cy,
          w: cw,
          h: ch,
          cursor: 'pointer',
          onClick: () => {
            setExtra?.('selRow', i);
            setExtra?.('selCol', j);
          },
        });
      }
    }

    const active = ten.cells[selRow * cols + selCol];
    const prodMatch = active.fD1 * active.fD2 === active.fProd;
    const sumMatch = ten.sumM * ten.sumN === ten.sumMN && ten.isBijection;

    const summary: SummaryLine[] = [
      {
        text: `Pair (${pr.m}, ${pr.n}): gcd = ${ten.coprime ? '1 (coprime)' : '2 (fail!)'}`,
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
        text: `${fMode.sym}(${active.d1})·${fMode.sym}(${active.d2}) = ${active.fD1}·${active.fD2} = ${active.fD1 * active.fD2} ${prodMatch ? '=' : '≠'} ${fMode.sym}(${active.product})=${active.fProd}`,
        color: prodMatch ? pal.green : pal.red,
        size: 16,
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
        text: `Actual F(${ten.mn}) = ${ten.sumMN} ${sumMatch ? '✓' : '≠ grid sum!'}`,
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
