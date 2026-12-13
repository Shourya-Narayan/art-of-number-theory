import { clamp, computeFiniteDiffRows, easeOutCubic } from '../../engine/mathUtils';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// 12. Ch. 10: Thm 10.11: Finite Difference Tree Δ^k P
// =========================================================================
export const finiteDiffProof: ProofModule = {
  id: 'finite-diff',
  chapter: 10,
  badge: 'Thm 10.11',
  title: 'Finite Difference Tree Δ^k P',
  stage: 'Thm',
  hint: 'Click or slide leading parameter a ∈ [1..5] to inspect Pascal binomial coefficients',
  slider: {
    label: 'Coeff a',
    min: 1,
    max: 5,
    step: 1,
    defaultValue: 1,
    formatValue: (v) => `a = ${Math.round(v)}`,
  },
  steps: [
    {
      label: '1 · Values P(0..5)',
      duration: 2300,
      chips: (aVal) => {
        const a = clamp(Math.round(aVal), 1, 5);
        return [
          { text: `P(n) = ${a}·C(n,2) + n + 1`, tag: 'row0', tone: 'blue' },
          { text: `P(Z) ⊆ Z`, tag: 'row0', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · First Diff Δ¹P',
      duration: 2500,
      chips: (aVal) => {
        const a = clamp(Math.round(aVal), 1, 5);
        return [
          { text: `ΔP(n) = P(n+1) − P(n)`, tag: 'row1', tone: 'violet' },
          { text: `= ${a}·C(n,1) + 1`, tag: 'row1', tone: 'violet' },
        ];
      },
    },
    {
      label: '3 · Constant Δ²P = a',
      duration: 2500,
      chips: (aVal) => {
        const a = clamp(Math.round(aVal), 1, 5);
        return [
          { text: `Δ²P(n) = ${a} (constant!)`, tag: 'row2', tone: 'gold' },
          { text: `Δ³P(n) = 0`, tag: 'row3', tone: 'green' },
        ];
      },
    },
    {
      label: '4 · Newton Binomial Basis',
      duration: 2800,
      isResult: true,
      chips: (aVal) => {
        const a = clamp(Math.round(aVal), 1, 5);
        return [
          { text: `c_k = Δ^k P(0) ∈ Z`, tag: 'spine', tone: 'green' },
          { text: `P(n) = 1·C(n,0) + 1·C(n,1) + ${a}·C(n,2)`, tag: 'spine', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const a = clamp(Math.round(param), 1, 5);
    const rows = computeFiniteDiffRows(a, 6);
    const prog = easeOutCubic(t);

    // Clickable quick parameter pills for a = 1..5
    const pillY = layout.safeTop + 6;
    const pillW = 60;
    const gap = 8;
    const pillStartX = layout.leftCx - (5 * (pillW + gap) - gap) / 2;
    [1, 2, 3, 4, 5].forEach((av, idx) => {
      const bx = pillStartX + idx * (pillW + gap);
      const active = a === av;
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? pal.goldSoft : pal.cardBg,
        stroke: active ? pal.gold : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 29810 + idx * 13,
      });
      handLabel(ctx, `a = ${av}`, bx + pillW / 2, pillY + 12, {
        size: 12,
        color: active ? pal.gold : pal.muted,
      });
      registerRegion({
        id: `finitediff-a-${av}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setParam?.(av),
      });
    });

    const rowColors = [pal.blue, pal.violet, pal.gold, pal.green];
    const rowSofts = [pal.blueSoft, pal.violetSoft, pal.goldSoft, pal.greenSoft];
    const rowNames = ['P(n)', 'Δ¹P', 'Δ²P', 'Δ³P'];

    const maxCols = rows[0].length;
    const cellW = clamp((layout.leftW - 110) / maxCols, 50, 74);
    const boxW = cellW * 0.72;
    const boxH = 38;
    const rowGap = clamp((layout.safeH - 104) / 4, 54, 78);
    const topY = Math.max(pillY + 56, layout.leftCy - (3 * rowGap) / 2 + 10);
    const cx = layout.leftCx + 18;

    const visibleDepth = stepIdx === 0 ? 1 : stepIdx === 1 ? 2 : 4;

    const nodePos = (r: number, i: number): [number, number] => {
      const len = rows[r].length;
      const span = (len - 1) * cellW;
      return [cx - span / 2 + i * cellW, topY + r * rowGap];
    };

    // Draw connecting V-arrows between parent pairs and child difference
    for (let r = 1; r < visibleDepth; r++) {
      const isAnimRow = (stepIdx === 1 && r === 1) || (stepIdx === 2 && r >= 2);
      const rowAlpha = isAnimRow ? prog : 1;
      const col = rowColors[r];
      const tag = `row${r}`;
      const dim = Boolean(hoverTag && hoverTag !== tag && hoverTag !== 'spine');

      for (let i = 0; i < rows[r].length; i++) {
        const [xL, yL] = nodePos(r - 1, i);
        const [xR, yR] = nodePos(r - 1, i + 1);
        const [xC, yC] = nodePos(r, i);

        roughArrow(ctx, xL + 4, yL + boxH / 2 + 2, xC - 8, yC - boxH / 2 - 2, {
          stroke: col,
          lw: 1.5,
          headSize: 6,
          alpha: (dim ? 0.2 : 0.75) * rowAlpha,
          seed: 13100 + r * 91 + i * 17,
        });
        roughArrow(ctx, xR - 4, yR + boxH / 2 + 2, xC + 8, yC - boxH / 2 - 2, {
          stroke: col,
          lw: 1.5,
          headSize: 6,
          alpha: (dim ? 0.2 : 0.75) * rowAlpha,
          seed: 13200 + r * 91 + i * 17,
        });
      }
    }

    // Draw nodes for each depth row
    for (let r = 0; r < visibleDepth; r++) {
      const isAnimRow = (stepIdx === 0 && r === 0) || (stepIdx === 1 && r === 1) || (stepIdx === 2 && r >= 2);
      const rowAlpha = isAnimRow ? prog : 1;
      const col = rowColors[r];
      const soft = rowSofts[r];
      const tag = `row${r}`;

      // Row name label on the left
      const [firstX, rowY] = nodePos(r, 0);
      handLabel(ctx, rowNames[r], firstX - boxW / 2 - 26, rowY, {
        size: 18,
        color: col,
        align: 'right',
        alpha: rowAlpha,
      });

      // Column n headers above row 0
      if (r === 0) {
        rows[0].forEach((_, i) => {
          const [nx, ny] = nodePos(0, i);
          handLabel(ctx, `n=${i}`, nx, ny - boxH / 2 - 14, {
            size: 15,
            color: pal.muted,
          });
        });
      }

      rows[r].forEach((val, i) => {
        const [nx, ny] = nodePos(r, i);
        const isSpine = i === 0 && r <= 2;
        const spineHighlight = stepIdx >= 3 && isSpine;
        const spot = hoverTag === tag || (hoverTag === 'spine' && isSpine);
        const dim =
          Boolean(hoverTag) &&
          ((hoverTag === 'spine' && !isSpine) || (hoverTag !== 'spine' && hoverTag !== tag));

        roughRoundRect(ctx, nx - boxW / 2, ny - boxH / 2, boxW, boxH, 8, {
          fill: spineHighlight ? pal.greenSoft : soft,
          stroke: spineHighlight ? pal.green : col,
          lw: spot || spineHighlight ? 3 : 1.9,
          alpha: (dim ? 0.25 : 1) * rowAlpha,
          seed: 13500 + r * 67 + i * 23,
        });

        handLabel(ctx, `${val}`, nx, ny, {
          size: 22,
          color: spineHighlight ? pal.green : pal.ink,
          alpha: (dim ? 0.25 : 1) * rowAlpha,
        });

        if (spineHighlight && r <= 2) {
          handLabel(ctx, `c_${r}`, nx - boxW / 2 - 6, ny - boxH / 2 - 8, {
            size: 14,
            color: pal.green,
            halo: pal.halo,
          });
        }
      });
    }

    const summary: SummaryLine[] = [
      { text: `P(n) = ${a}·C(n,2) + n + 1`, color: pal.blue, tag: 'row0' },
      { text: `Δ⁰P(0) = ${rows[0][0]}`, color: pal.blue, size: 19, tag: 'spine' },
      { text: `Δ¹P(0) = ${rows[1][0]}`, color: pal.violet, size: 19, tag: 'spine' },
      { text: `Δ²P(0) = ${rows[2][0]} (const)`, color: pal.gold, size: 19, tag: 'spine' },
      { text: `Δ³P ≡ 0`, color: pal.green, size: 19, tag: 'row3' },
      {
        text: `P(n) = ∑ c_k·C(n,k) ∈ Z`,
        color: pal.green,
        divider: true,
        tag: 'spine',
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
      'NEWTON DIFFERENCES',
      summary,
      hoverTag,
      13900
    );
  },
};
