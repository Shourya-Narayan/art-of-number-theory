import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeCRT15 } from '../../engine/math/models/ch04';
import { computeGridLayout, drawCellGrid, drawPillBar, type GridCellSpec } from '../../engine/canvasUi';
import {
  dotPoint,
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughArrow,
  roughCurvedArrow,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 4: Thm 4.7: CRT Grid Z/15Z ≅ Z/5Z × Z/3Z
// =========================================================================
const CRT_PRESETS = [
  { val: 6, tag: 'e₅=(1,0)' },
  { val: 10, tag: 'e₃=(0,1)' },
  { val: 11, tag: 'x=11' },
  { val: 14, tag: 'x=14' },
];

export const crtGridProof: ProofModule = {
  id: 'crt-grid',
  chapter: 4,
  badge: 'Thm 4.7',
  title: 'CRT Grid ℤ/15ℤ ≅ ℤ/5ℤ × ℤ/3ℤ',
  stage: 'Thm',
  hint: 'Pick any x in 0..14 (click a grid cell or preset) to reconstruct it via e₅ and e₃',
  slider: {
    label: 'Target x',
    min: 0,
    max: 14,
    step: 1,
    defaultValue: 11,
    formatValue: (v) => `x = ${Math.round(v)} → (${Math.round(v) % 5}, ${Math.round(v) % 3})`,
  },
  steps: [
    {
      label: '1 · 5×3 Product Grid',
      duration: 2100,
      chips: () => [{ text: 'ℤ/15ℤ ≅ ℤ/5ℤ × ℤ/3ℤ', tag: 'grid', tone: 'blue' }],
    },
    {
      label: '2 · Diagonal (+1,+1) Walk',
      duration: 2300,
      chips: () => [{ text: 'k ↦ (k mod 5, k mod 3)', tag: 'walk', tone: 'blue' }],
    },
    {
      label: '3 · Idempotents e₅, e₃',
      duration: 2300,
      chips: () => [
        { text: 'e₅ = 6 ≡ (1, 0)', tag: 'idem5', tone: 'gold' },
        { text: 'e₃ = 10 ≡ (0, 1)', tag: 'idem3', tone: 'red' },
      ],
    },
    {
      label: '4 · x ≡ 6a + 10b',
      duration: 2600,
      isResult: true,
      chips: (paramVal) => {
        const crt = computeCRT15(clamp(Math.round(paramVal), 0, 14));
        return [
          { text: `6·${crt.a} + 10·${crt.b} ≡ ${crt.reconstructed} (mod 15)`, tag: 'target', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const xVal = clamp(Math.round(param), 0, 14);
    const crt = computeCRT15(xVal);
    const p = easeOutCubic(t);

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      CRT_PRESETS.map((pr) => ({
        id: `crt-preset-${pr.val}`,
        label: pr.tag,
        active: xVal === pr.val,
        tone: 'green' as const,
        onClick: () => setParam?.(pr.val),
      })),
      registerRegion,
      { pillW: 86, gap: 8, fontSize: 13, seedBase: 6010 }
    );

    const cols = 5;
    const rows = 3;
    const grid = computeGridLayout(layout, rows, cols, {
      topY: pillBot + 34,
      bottomPad: 24,
      sidePad: 52,
      maxCellW: 84,
      maxCellH: 84,
      square: true,
      centerShiftX: 22,
    });
    const { gx, gy, cellW: cellSize, totalW, totalH } = grid;

    handLabel(ctx, 'a ≡ x (mod 5)', gx + totalW / 2, gy - 32, {
      size: 16,
      color: pal.blue,
    });
    handLabel(ctx, 'b (mod 3)', gx - 34, gy + totalH / 2, {
      size: 14,
      color: pal.red,
      align: 'right',
    });

    for (let c = 0; c < cols; c++) {
      handLabel(ctx, `${c}`, gx + c * cellSize + cellSize / 2, gy - 12, {
        size: 17,
        color: pal.muted,
      });
    }
    for (let r = 0; r < rows; r++) {
      handLabel(ctx, `${r}`, gx - 16, gy + r * cellSize + cellSize / 2, {
        size: 17,
        color: pal.muted,
        align: 'right',
      });
    }

    const cellVal = (a: number, b: number) => (6 * a + 10 * b) % 15;
    const cellCenter = (val: number): [number, number] => grid.cellCenter(val % 3, val % 5);

    const visibleMax = stepIdx === 0 ? -1 : stepIdx === 1 ? Math.floor(p * 15) : 14;
    const gridCells: GridCellSpec[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const val = cellVal(c, r);
        const isTarget = val === crt.x;
        const isE5 = val === 6;
        const isE3 = val === 10;
        const shown = val <= visibleMax;

        let fill = pal.cardBg;
        let stroke = pal.ghost;
        let lw = 1.6;
        let labelColor = shown ? pal.ink : pal.muted;
        let subLabel: string | undefined;
        let subLabelColor: string | undefined;

        if (isTarget && stepIdx >= 1) {
          fill = pal.greenSoft;
          stroke = pal.green;
          lw = 3.2;
          if (shown) labelColor = pal.green;
        } else if (stepIdx >= 2 && isE5) {
          fill = pal.goldSoft;
          stroke = pal.gold;
          lw = hoverTag === 'idem5' ? 3.4 : 2.6;
          if (shown) labelColor = pal.gold;
        } else if (stepIdx >= 2 && isE3) {
          fill = pal.redSoft;
          stroke = pal.red;
          lw = hoverTag === 'idem3' ? 3.4 : 2.6;
          if (shown) labelColor = pal.red;
        }

        if (stepIdx >= 2 && isE5) {
          subLabel = 'e₅';
          subLabelColor = pal.gold;
        } else if (stepIdx >= 2 && isE3) {
          subLabel = 'e₃';
          subLabelColor = pal.red;
        }

        const isDim =
          Boolean(hoverTag) &&
          ((hoverTag === 'idem5' && !isE5) ||
            (hoverTag === 'idem3' && !isE3) ||
            (hoverTag === 'target' && !isTarget));

        gridCells.push({
          id: `crt-cell-${val}`,
          row: r,
          col: c,
          label: shown ? `${val}` : `(${c},${r})`,
          subLabel,
          fill,
          stroke,
          labelColor,
          subLabelColor,
          lw,
          alpha: isDim ? 0.3 : 1,
          onClick: () => setParam?.(val),
        });
      }
    }

    drawCellGrid(ctx, pal, grid, gridCells, registerRegion, {
      inset: 3,
      radius: 8,
      fontSize: cellSize >= 56 ? 22 : 14,
      subFontSize: cellSize >= 56 ? 15 : 11,
      seedBase: 6100,
    });

    if (stepIdx >= 3) {
      const [tcx, tcy] = cellCenter(crt.x);
      hachureRect(ctx, tcx - cellSize / 2 + 5, tcy - cellSize / 2 + 5, cellSize - 10, cellSize - 10, {
        stroke: pal.green,
        gap: 9,
        alpha: 0.25,
        seed: 6250,
      });
    }

    if (stepIdx >= 1) {
      const walkSpot = hoverTag === 'walk';
      const maxEdge = stepIdx === 1 ? Math.min(14, Math.floor(p * 14)) : 14;
      for (let k = 0; k < maxEdge; k++) {
        const a1 = k % 5;
        const b1 = k % 3;
        const a2 = (k + 1) % 5;
        const b2 = (k + 1) % 3;
        if (a2 === a1 + 1 && b2 === b1 + 1) {
          const [x1, y1] = cellCenter(k);
          const [x2, y2] = cellCenter(k + 1);
          const diagOff = Math.min(20, cellSize * 0.24);
          roughArrow(ctx, x1 + diagOff, y1 + diagOff, x2 - diagOff, y2 - diagOff, {
            stroke: pal.blue,
            lw: walkSpot ? 2.8 : 1.7,
            headSize: 7,
            alpha: hoverTag && !walkSpot ? 0.2 : 0.72,
            seed: 6500 + k * 13,
          });
        }
      }
    }

    if (stepIdx >= 3) {
      const [ox, oy] = cellCenter(0);
      const [ax, ay] = grid.cellCenter(0, crt.a);
      const [tx, ty] = cellCenter(crt.x);
      const topLaneY = oy - cellSize * 0.36;
      const rightLaneX = ax + cellSize * 0.33;

      // Route horizontal gold arrow cleanly along the top corridor above row-0 digits
      if (crt.a > 0) {
        const sx = ox + cellSize * 0.24;
        const ex = crt.b > 0 ? rightLaneX - 2 : ax - cellSize * 0.14;
        const cpx = (sx + ex) / 2;
        const cpy = topLaneY - Math.min(14, cellSize * 0.14);
        roughCurvedArrow(ctx, sx, topLaneY, cpx, cpy, ex, topLaneY, {
          stroke: pal.gold,
          lw: 3,
          headSize: 8,
          progress: p,
          seed: 6700,
        });
      }
      // Route vertical red arrow along the right corridor, bowing gently right so intermediate
      // and target digits (e.g. 1 and 11 in column 1) stay 100% unobstructed
      if (crt.b > 0) {
        const sy = crt.a > 0 ? topLaneY + 6 : ay + cellSize * 0.28;
        const ey = ty - cellSize * 0.12;
        const bow = Math.max(10, cellSize * 0.16);
        const cpx = rightLaneX + bow;
        const cpy = (sy + ey) / 2;
        roughCurvedArrow(ctx, rightLaneX, sy, cpx, cpy, rightLaneX, ey, {
          stroke: pal.red,
          lw: 3,
          headSize: 8,
          progress: p,
          seed: 6720,
        });
      }
      // Place landing indicator dot in the open top-right corner of the target cell, off digits
      dotPoint(ctx, tx + cellSize * 0.33, ty - cellSize * 0.33, 4.5, pal.green, pal.bg, 1.8);
    }

    const summary: SummaryLine[] = [
      { text: `ℤ/15ℤ ≅ ℤ/5ℤ × ℤ/3ℤ`, color: pal.blue, tag: 'grid' },
      { text: `e₅ = 6 ≡ (1, 0)`, color: pal.gold, tag: 'idem5' },
      { text: `e₃ = 10 ≡ (0, 1)`, color: pal.red, tag: 'idem3' },
      {
        text: `x = ${crt.x} ↦ (${crt.a}, ${crt.b})`,
        color: pal.violet,
        divider: true,
        tag: 'target',
      },
      {
        text: `6·${crt.a} + 10·${crt.b} = ${6 * crt.a + 10 * crt.b}`,
        color: pal.ink,
        size: 19,
        tag: 'target',
      },
      {
        text: `≡ ${crt.reconstructed} (mod 15) ✓`,
        color: pal.green,
        tag: 'target',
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
      'CRT IDEMPOTENT BASIS',
      summary,
      hoverTag,
      6900
    );
  },
};
