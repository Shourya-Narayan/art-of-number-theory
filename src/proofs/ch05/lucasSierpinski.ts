import { clamp, easeOutCubic } from '../../engine/math/core';
import { isBinomOdd, popcount } from '../../engine/math/numberTheory';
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
      chips: () => [{ text: `C(n, k) odd ⇔ (k & ~n) = 0`, tag: 'row', tone: 'violet' }],
    },
    {
      label: '4 · 2^s₂(n) Odd Cells',
      duration: 2500,
      isResult: true,
      chips: (v) => {
        const s2 = popcount(clamp(Math.round(v), 0, 15));
        return [
          { text: `#{odd in row ${Math.round(v)}} = 2^${s2} = ${1 << s2}`, tag: 'row', tone: 'green' },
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

    // Quick row preset pills
    const pillW = 68;
    const pillH = 22;
    const gap = 8;
    const pillY = layout.safeTop + 4;
    const startX = layout.leftCx - ((LUCAS_PRESET_ROWS.length * (pillW + gap)) - gap) / 2;
    LUCAS_PRESET_ROWS.forEach((rVal, idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = selN === rVal;
      roughRoundRect(ctx, bx, pillY, pillW, pillH, 7, {
        fill: active ? pal.violetSoft : pal.cardBg,
        stroke: active ? pal.violet : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 8010 + idx * 17,
      });
      handLabel(ctx, `row ${rVal}`, bx + pillW / 2, pillY + pillH / 2, {
        size: 12,
        color: active ? pal.violet : pal.muted,
      });
      registerRegion({
        id: `lucas-row-${rVal}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setParam?.(rVal),
      });
    });

    const topY = pillY + pillH + 14;
    const availH = Math.max(160, layout.safeBot - topY - 12);
    const cell = Math.min(Math.floor((layout.leftW - 44) / totalRows), Math.floor(availH / totalRows), 26);
    const cx = layout.leftCx;

    const animRows = stepIdx === 0 ? Math.max(1, Math.ceil(prog * totalRows)) : totalRows;

    let hoveredCell: { n: number; k: number; odd: boolean } | null = null;

    for (let n = 0; n < animRows; n++) {
      const rowW = (n + 1) * cell;
      const rx0 = cx - rowW / 2;
      const ry = topY + n * cell;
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

      if (n === selN || solidRows.has(n) || n % 4 === 0) {
        handLabel(ctx, `${n}`, rx0 - 16, ry + cell / 2, {
          size: n === selN ? 17 : 13,
          color: n === selN ? pal.violet : isSolid ? pal.gold : pal.muted,
          align: 'right',
        });
      }

      for (let k = 0; k <= n; k++) {
        const odd = isBinomOdd(n, k);
        const x = rx0 + k * cell;
        const y = ry;
        const pad = 1.6;

        if (pointer && pointer.x >= x && pointer.x <= x + cell && pointer.y >= y && pointer.y <= y + cell) {
          hoveredCell = { n, k, odd };
        }

        const isHov = hoveredCell && hoveredCell.n === n && hoveredCell.k === k;
        const dimForSolid = hoverTag === 'solid' && !solidRows.has(n);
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

        ctx.save();
        ctx.globalAlpha = alpha * (odd ? 0.85 : 0.45);
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.roundRect(x + pad, y + pad, cell - pad * 2, cell - pad * 2, 3);
        if (odd || isSelectedRow) ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = isHov ? 2.4 : odd ? 1.2 : 0.8;
        ctx.stroke();
        ctx.restore();
      }
    }

    const baseHalf = (totalRows * cell) / 2 + 8;
    roughPolygon(
      ctx,
      [
        [cx, topY - 12],
        [cx - baseHalf, topY + totalRows * cell + 6],
        [cx + baseHalf, topY + totalRows * cell + 6],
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
        text: `#{odd} = 2^s₂(${selN}) = 2^${s2} = ${1 << s2}`,
        color: pal.green,
        divider: true,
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
