import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeCRT15 } from '../../engine/math/models/ch04';
import {
  dotPoint,
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughArrow,
  roughLine,
  roughRoundRect,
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
  title: 'CRT Grid Z/15Z ≅ Z/5Z × Z/3Z',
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

    // Preset pills above grid
    const pillW = 86;
    const pillH = 24;
    const gap = 8;
    const totalW = CRT_PRESETS.length * pillW + (CRT_PRESETS.length - 1) * gap;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - totalW / 2;

    CRT_PRESETS.forEach((pr, idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = xVal === pr.val;
      roughRoundRect(ctx, bx, pillY, pillW, pillH, 8, {
        fill: active ? pal.greenSoft : pal.cardBg,
        stroke: active ? pal.green : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 6010 + idx * 17,
      });
      handLabel(ctx, pr.tag, bx + pillW / 2, pillY + pillH / 2, {
        size: 13,
        color: active ? pal.green : pal.muted,
      });
      registerRegion({
        id: `crt-preset-${pr.val}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setParam?.(pr.val),
      });
    });

    const cols = 5;
    const rows = 3;
    const topSpace = pillY + pillH + 34;
    const availH = Math.max(150, layout.safeBot - topSpace - 24);
    const cellSize = Math.min(
      Math.floor((layout.leftW - 96) / cols),
      Math.floor(availH / rows),
      84
    );
    const gx = layout.leftCx - (cols * cellSize) / 2 + 12;
    const gy = topSpace + Math.max(0, (availH - rows * cellSize) / 2);

    handLabel(ctx, 'a ≡ x (mod 5)', gx + (cols * cellSize) / 2, gy - 32, {
      size: 16,
      color: pal.blue,
    });
    handLabel(ctx, 'b (mod 3)', gx - 48, gy + (rows * cellSize) / 2, {
      size: 14,
      color: pal.red,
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
    const cellCenter = (val: number): [number, number] => {
      const a = val % 5;
      const b = val % 3;
      return [gx + a * cellSize + cellSize / 2, gy + b * cellSize + cellSize / 2];
    };

    const visibleMax = stepIdx === 0 ? -1 : stepIdx === 1 ? Math.floor(p * 15) : 14;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const val = cellVal(c, r);
        const cx = gx + c * cellSize;
        const cy = gy + r * cellSize;
        const isTarget = val === crt.x;
        const isE5 = val === 6;
        const isE3 = val === 10;
        const shown = val <= visibleMax;

        let fill = pal.cardBg;
        let stroke = pal.ghost;
        let lw = 1.6;

        if (isTarget && stepIdx >= 1) {
          fill = pal.greenSoft;
          stroke = pal.green;
          lw = 3.2;
        } else if (stepIdx >= 2 && isE5) {
          fill = pal.goldSoft;
          stroke = pal.gold;
          lw = hoverTag === 'idem5' ? 3.4 : 2.6;
        } else if (stepIdx >= 2 && isE3) {
          fill = pal.redSoft;
          stroke = pal.red;
          lw = hoverTag === 'idem3' ? 3.4 : 2.6;
        }

        const isDim =
          Boolean(hoverTag) &&
          ((hoverTag === 'idem5' && !isE5) ||
            (hoverTag === 'idem3' && !isE3) ||
            (hoverTag === 'target' && !isTarget));

        roughRoundRect(ctx, cx + 3, cy + 3, cellSize - 6, cellSize - 6, 8, {
          fill,
          stroke,
          lw,
          alpha: isDim ? 0.3 : 1,
          seed: 6100 + r * 37 + c * 19,
        });

        if (isTarget && stepIdx >= 3) {
          hachureRect(ctx, cx + 5, cy + 5, cellSize - 10, cellSize - 10, {
            stroke: pal.green,
            gap: 9,
            alpha: 0.25,
            seed: 6250,
          });
        }

        if (shown) {
          handLabel(ctx, `${val}`, cx + cellSize / 2, cy + cellSize / 2 - (isE5 || isE3 ? 6 : 0), {
            size: isTarget ? 26 : 22,
            color: isTarget ? pal.green : isE5 && stepIdx >= 2 ? pal.gold : isE3 && stepIdx >= 2 ? pal.red : pal.ink,
            halo: pal.halo,
            alpha: isDim ? 0.3 : 1,
          });
        } else {
          handLabel(ctx, `(${c},${r})`, cx + cellSize / 2, cy + cellSize / 2, {
            size: 16,
            color: pal.muted,
          });
        }

        if (stepIdx >= 2 && isE5) {
          handLabel(ctx, `e₅`, cx + cellSize / 2, cy + cellSize - 14, {
            size: 15,
            color: pal.gold,
          });
        }
        if (stepIdx >= 2 && isE3) {
          handLabel(ctx, `e₃`, cx + cellSize / 2, cy + cellSize - 14, {
            size: 15,
            color: pal.red,
          });
        }

        registerRegion({
          id: `crt-cell-${val}`,
          x: cx + 3,
          y: cy + 3,
          w: cellSize - 6,
          h: cellSize - 6,
          cursor: 'pointer',
          onClick: () => setParam?.(val),
        });
      }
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
          roughArrow(ctx, x1 + 12, y1 + 12, x2 - 12, y2 - 12, {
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
      const [ax, ay] = [gx + crt.a * cellSize + cellSize / 2, gy + cellSize / 2];
      const [tx, ty] = cellCenter(crt.x);
      if (crt.a > 0) {
        roughLine(ctx, ox, oy, ox + (ax - ox) * p, oy, {
          stroke: pal.gold,
          lw: 3.2,
          seed: 6700,
        });
      }
      if (crt.b > 0) {
        roughLine(ctx, ax, ay, ax, ay + (ty - ay) * p, {
          stroke: pal.red,
          lw: 3.2,
          seed: 6720,
        });
      }
      dotPoint(ctx, tx, ty, 6, pal.green, pal.bg, 2);
    }

    const summary: SummaryLine[] = [
      { text: `Z/15Z ≅ Z/5Z × Z/3Z`, color: pal.blue, tag: 'grid' },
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
