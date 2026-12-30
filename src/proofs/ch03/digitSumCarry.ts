import { clamp, easeOutCubic } from '../../engine/math/core';
import {
  computeGridLayout,
  computeStageBox,
  drawCellGrid,
  drawPillBar,
  type GridCellSpec,
} from '../../engine/canvasUi';
import { computeDigitSumCarry } from '../../engine/math/models/ch03';
import {
  drawSummaryCard,
  handLabel,
  roughCurvedArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 3: Thm 3.9: Base-b Digit Sum Carry Conservation & Legendre Link
// =========================================================================
const SUP_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const SUB_DIGITS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
const supNum = (n: number): string =>
  String(n)
    .split('')
    .map((ch) => SUP_DIGITS[Number(ch)] ?? ch)
    .join('');
const subNum = (n: number): string =>
  String(n)
    .split('')
    .map((ch) => SUB_DIGITS[Number(ch)] ?? ch)
    .join('');

const CARRY_CASES: Array<{ m: number; n: number; base: number; label: string }> = [
  { m: 68, n: 47, base: 10, label: '68 + 47 (c=2)' },
  { m: 123, n: 456, base: 10, label: '123 + 456 (c=0)' },
  { m: 999, n: 1, base: 10, label: '999 + 1 (c=3)' },
  { m: 248, n: 375, base: 10, label: '248 + 375 (c=2)' },
  { m: 12, n: 5, base: 2, label: 'Base 2: 12+5' },
  { m: 27, n: 19, base: 2, label: 'Base 2: 27+19' },
];

export const digitSumCarryProof: ProofModule = {
  id: 'digit-sum-carry',
  chapter: 3,
  badge: 'Thm 3.9',
  title: 'Digit Sum & Carry Conservation',
  stage: 'Thm',
  hint: 'Switch pair (m, n) or base b ∈ {2, 10} to track every carry drop −(b−1)',
  slider: {
    label: 'Case (m, n, b)',
    min: 0,
    max: CARRY_CASES.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => {
      const c = CARRY_CASES[clamp(Math.round(v), 0, CARRY_CASES.length - 1)];
      return `${c.m} + ${c.n} (b=${c.base})`;
    },
  },
  steps: [
    {
      label: '1 · Columnwise Addition',
      duration: 2400,
      chips: (idx) => {
        const c = CARRY_CASES[clamp(Math.round(idx), 0, CARRY_CASES.length - 1)];
        const info = computeDigitSumCarry(c.m, c.n, c.base);
        return [
          { text: `S${subNum(c.base)}(${c.m}) = ${info.sM}`, tag: 'ds-carry', tone: 'blue' },
          { text: `S${subNum(c.base)}(${c.n}) = ${info.sN}`, tag: 'ds-carry', tone: 'violet' },
        ];
      },
    },
    {
      label: '2 · Carry Drops by b−1',
      duration: 2600,
      chips: (idx) => {
        const c = CARRY_CASES[clamp(Math.round(idx), 0, CARRY_CASES.length - 1)];
        const info = computeDigitSumCarry(c.m, c.n, c.base);
        return [
          { text: `Carries c = ${info.carryCount}`, tag: 'ds-carry', tone: 'red' },
          { text: `Loss = −${c.base - 1}·${info.carryCount} = −${(c.base - 1) * info.carryCount}`, tag: 'ds-carry', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Subadditivity & Product',
      duration: 2600,
      chips: (idx) => {
        const c = CARRY_CASES[clamp(Math.round(idx), 0, CARRY_CASES.length - 1)];
        const info = computeDigitSumCarry(c.m, c.n, c.base);
        return [
          { text: `S(m+n) = ${info.sSum} ≤ ${info.sM + info.sN}`, tag: 'ds-subadd', tone: info.carryCount === 0 ? 'green' : 'gold' },
          { text: `S(mn) = ${info.sProd} ≤ ${info.sM * info.sN}`, tag: 'ds-submul', tone: 'blue' },
        ];
      },
    },
    {
      label: '4 · Legendre Prime Valuation',
      duration: 2800,
      isResult: true,
      chips: (idx) => {
        const c = CARRY_CASES[clamp(Math.round(idx), 0, CARRY_CASES.length - 1)];
        const info = computeDigitSumCarry(c.m, c.n, c.base);
        return info.legendreM !== null
          ? [
              { text: `v${subNum(c.base)}(${c.m}!) = (${c.m}−${info.sM})/${c.base - 1} = ${info.legendreM}`, tag: 'ds-leg', tone: 'green' },
              { text: `□`, tone: 'green' },
            ]
          : [
              { text: `Switch to Base 2 preset for v₂(${c.m}!)`, tag: 'ds-leg', tone: 'violet' },
              { text: `S(${info.sum}) = ${info.sSum} ✓`, tag: 'ds-carry', tone: 'green' },
              { text: `□`, tone: 'green' },
            ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const idx = clamp(Math.round(param), 0, CARRY_CASES.length - 1);
    const c = CARRY_CASES[idx];
    const info = computeDigitSumCarry(c.m, c.n, c.base);
    const prog = easeOutCubic(t);

    // Preset pills at top (2 compact rows of 3)
    const row1 = drawPillBar(
      ctx,
      pal,
      layout,
      CARRY_CASES.slice(0, 3).map((pr, i) => ({
        id: `dscarry-preset-${i}`,
        label: pr.label,
        active: idx === i,
        tone: 'blue',
        onClick: () => setParam?.(i),
      })),
      registerRegion,
      { y: layout.safeTop, pillW: 114, pillH: 22, gap: 7, radius: 7, fontSize: 11, seedBase: 39010, seedStep: 17 }
    );
    const row2 = drawPillBar(
      ctx,
      pal,
      layout,
      CARRY_CASES.slice(3).map((pr, i) => ({
        id: `dscarry-preset-${i + 3}`,
        label: pr.label,
        active: idx === i + 3,
        tone: 'blue',
        onClick: () => setParam?.(i + 3),
      })),
      registerRegion,
      { y: row1.bottomY + 5, pillW: 114, pillH: 22, gap: 7, radius: 7, fontSize: 11, seedBase: 39061, seedStep: 17 }
    );

    // Columnar Addition Tableau (MSB on left, LSB col 0 on right)
    const colsMsb = [...info.columns].reverse();
    const numCols = colsMsb.length;
    const stage = computeStageBox(layout, {
      topY: row2.bottomY + 12,
      bottomPad: 10,
      sidePad: 20,
      maxW: 460,
    });
    const gridTop = stage.y + 38;
    const gridHBudget = Math.max(96, Math.min(144, stage.h - 102));
    const grid = computeGridLayout(layout, 3, numCols, {
      topY: gridTop,
      bottomPad: Math.max(0, layout.safeBot - (gridTop + gridHBudget)),
      sidePad: 42,
      maxCellW: 66,
      maxCellH: 38,
      minCellW: 22,
      minCellH: 24,
      gapX: 8,
      gapY: 12,
      centerShiftX: 16,
    });

    const rowYCarry = grid.gy - 28;
    const rowYSum = grid.gy + 2 * (grid.cellH + grid.gapY);
    const lineY = rowYSum - grid.gapY / 2;

    handLabel(ctx, `Columnar Addition in Base b = ${info.base}`, layout.leftCx, stage.y + 2, {
      size: 14,
      color: pal.ink,
    });

    handLabel(ctx, `ε:`, grid.gx - 18, rowYCarry + 10, { size: 13.5, color: pal.red, align: 'right' });
    handLabel(ctx, `m:`, grid.gx - 18, grid.cellCenter(0, 0)[1], { size: 15, color: pal.blue, align: 'right' });
    handLabel(ctx, `+ n:`, grid.gx - 18, grid.cellCenter(1, 0)[1], { size: 15, color: pal.violet, align: 'right' });
    handLabel(ctx, `sum:`, grid.gx - 18, grid.cellCenter(2, 0)[1], { size: 15, color: pal.green, align: 'right' });

    const digitCells: GridCellSpec[] = [];
    colsMsb.forEach((colObj, posIdx) => {
      const cx = grid.gx + posIdx * (grid.cellW + grid.gapX);
      const colP = stepIdx === 1 ? prog : 1;

      // Incoming carry badge above top row (step 1+)
      if (stepIdx >= 1 && colObj.carryIn === 1) {
        roughRoundRect(ctx, cx + grid.cellW * 0.25, rowYCarry - 2, grid.cellW * 0.5, 20, 6, {
          fill: pal.redSoft,
          stroke: pal.red,
          lw: hoverTag === 'ds-carry' ? 2.4 : 1.7,
          alpha: colP,
          seed: 39100 + posIdx * 19,
        });
        handLabel(ctx, `+1`, cx + grid.cellW / 2, rowYCarry + 8, {
          size: 12.5,
          color: pal.red,
          alpha: colP,
        });
      }

      digitCells.push(
        {
          id: `ds-m-${posIdx}`,
          row: 0,
          col: posIdx,
          label: `${colObj.dx}`,
          tone: 'blue',
          lw: 1.6,
        },
        {
          id: `ds-n-${posIdx}`,
          row: 1,
          col: posIdx,
          label: `${colObj.dy}`,
          tone: 'violet',
          lw: 1.6,
        },
        {
          id: `ds-sum-${posIdx}`,
          row: 2,
          col: posIdx,
          label: `${colObj.dz}`,
          tone: colObj.carryOut ? 'gold' : 'green',
          lw: colObj.carryOut && stepIdx >= 1 ? 2.4 : 1.7,
        }
      );

      // Curved carry arrow leaping from overflow column leftwards into next column
      if (stepIdx >= 1 && colObj.carryOut === 1 && posIdx > 0) {
        const nextCx = grid.gx + (posIdx - 1) * (grid.cellW + grid.gapX);
        roughCurvedArrow(
          ctx,
          cx + grid.cellW * 0.45,
          grid.gy - 2,
          (cx + nextCx + grid.cellW) / 2,
          rowYCarry - 18,
          nextCx + grid.cellW * 0.55,
          rowYCarry + 18,
          {
            stroke: pal.red,
            lw: 1.9,
            headSize: 7,
            progress: colP,
            alpha: colP,
            seed: 39500 + posIdx * 23,
          }
        );
      }

      handLabel(ctx, `b${supNum(colObj.col)}`, cx + grid.cellW / 2, rowYSum + grid.cellH + 12, {
        size: 11.5,
        color: pal.muted,
      });
    });

    drawCellGrid(ctx, pal, grid, digitCells, registerRegion, {
      inset: 0,
      radius: 6,
      fontSize: 17.5,
      seedBase: 39200,
    });

    // Horizontal sum bar
    roughLine(ctx, grid.gx - 8, lineY, grid.gx + grid.totalW + 8, lineY, {
      stroke: pal.ink,
      lw: 2.1,
      seed: 39600,
    });

    // Bottom formula strip depending on step
    const botY = rowYSum + grid.cellH + 28;
    const dropVal = (info.base - 1) * info.carryCount;
    const bannerFill =
      stepIdx >= 3 && info.legendreM !== null
        ? pal.greenSoft
        : stepIdx >= 2 && info.carryCount === 0
        ? pal.greenSoft
        : pal.goldSoft;
    const bannerStroke =
      stepIdx >= 3 && info.legendreM !== null
        ? pal.green
        : info.carryCount === 0
        ? pal.green
        : pal.gold;
    const boxW = Math.min(layout.leftW - 44, 460);
    roughRoundRect(ctx, layout.leftCx - boxW / 2, botY - 4, boxW, 50, 8, {
      fill: bannerFill,
      stroke: bannerStroke,
      lw: 1.9,
      seed: 39700,
    });

    if (stepIdx <= 1) {
      handLabel(
        ctx,
        `S${subNum(info.base)}(${info.sum}) = ${info.sM} + ${info.sN} − (${info.base}−1)·${info.carryCount} = ${info.sSum}`,
        layout.leftCx,
        botY + 14,
        { size: 14, color: pal.ink }
      );
      handLabel(
        ctx,
        `Each carry turns ${info.base} units into 1 unit (−${info.base - 1} each; total −${dropVal})`,
        layout.leftCx,
        botY + 34,
        { size: 12, color: pal.red }
      );
    } else if (stepIdx === 2) {
      handLabel(
        ctx,
        info.carryCount === 0
          ? `Zero carries: equality holds, S(${info.sum}) = ${info.sSum} = ${info.sM} + ${info.sN}`
          : `Subadditivity: S(${info.sum}) = ${info.sSum} < ${info.sM + info.sN} = S(${info.m}) + S(${info.n})`,
        layout.leftCx,
        botY + 14,
        { size: 13.5, color: pal.ink }
      );
      handLabel(
        ctx,
        `Submultiplicativity check: S(${info.m}·${info.n}) = ${info.sProd} ≤ ${info.sM}·${info.sN} = ${info.sM * info.sN}`,
        layout.leftCx,
        botY + 34,
        { size: 12.5, color: pal.blue }
      );
    } else {
      const legMsg =
        info.legendreM !== null
          ? `Prime p=${info.base}: v${subNum(info.base)}(${info.m}!) = (${info.m} − S${subNum(info.base)}(${info.m}))/(${info.base}−1) = (${info.m}−${info.sM})/${info.base - 1} = ${info.legendreM} ✓`
          : `At prime base p = 2: v₂(m!) = (m − S₂(m))/(2−1) (try a Base 2 preset above)`;
      handLabel(ctx, legMsg, layout.leftCx, botY + 14, { size: 13, color: pal.green });
      handLabel(
        ctx,
        `Addition carries c${subNum(info.base)}(m, n) = ${info.carryCount} extend directly to Kummer in Ch. 8`,
        layout.leftCx,
        botY + 34,
        { size: 12, color: pal.ink }
      );
    }

    const summary: SummaryLine[] = [
      { text: `${info.m} + ${info.n} = ${info.sum} (base ${info.base})`, color: pal.blue, tag: 'ds-carry' },
      { text: `S(${info.m})=${info.sM},  S(${info.n})=${info.sN}`, color: pal.ink, size: 17, tag: 'ds-carry' },
      {
        text: `Carries c = ${info.carryCount}  (−${dropVal})`,
        color: pal.red,
        size: 17.5,
        divider: true,
        tag: 'ds-carry',
        highlight: stepIdx === 1 ? pal.gold : undefined,
      },
      {
        text: `S(m+n) = ${info.sSum} ${info.carryCount === 0 ? '=' : '<'} ${info.sM + info.sN}`,
        color: info.carryCount === 0 ? pal.green : pal.gold,
        size: 17,
        tag: 'ds-subadd',
        highlight: stepIdx === 2 ? pal.green : undefined,
      },
      {
        text: `S(mn) = ${info.sProd} ≤ ${info.sM * info.sN}`,
        color: pal.blue,
        size: 16.5,
        tag: 'ds-submul',
      },
      {
        text:
          info.legendreM !== null
            ? `v${subNum(info.base)}(${info.m}!) = (${info.m}−${info.sM})/${info.base - 1} = ${info.legendreM}`
            : `Base p: vₚ(n!) = (n − Sₚ(n))/(p−1)`,
        color: pal.green,
        size: 15.5,
        divider: true,
        tag: 'ds-leg',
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
      'CARRY CONSERVATION LAW',
      summary,
      hoverTag,
      39900
    );
  },
};
