import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeStageBox, drawPillBar } from '../../engine/canvasUi';
import { extendedGcd } from '../../engine/math/numberTheory';
import { computeEuclidTiling } from '../../engine/math/models/ch01';
import {
  dragHandle,
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// 1. Ch. 1: Thm 1.10: Euclidean Square Tiling ((56, 21) default)
// =========================================================================
const EUCLID_PRESETS: Array<{ a: number; b: number; label: string }> = [
  { a: 56, b: 21, label: '56×21 (Fig 1.1)' },
  { a: 34, b: 21, label: '34×21 (Lamé)' },
  { a: 48, b: 18, label: '48×18 (d=6)' },
];

function getDims(param: number, extra: Record<string, number>): { a: number; b: number } {
  return {
    a: clamp(Math.round(param), 24, 72),
    b: clamp(Math.round(extra.b ?? 21), 9, 36),
  };
}

export const euclidTilingProof: ProofModule = {
  id: 'euclid-tiling',
  chapter: 1,
  badge: 'Thm 1.10',
  title: 'Euclidean Square Tiling',
  stage: 'Thm',
  hint: 'Drag corner (a, b), slide a, or click a preset rectangle',
  slider: {
    label: 'Width a',
    min: 24,
    max: 72,
    step: 1,
    defaultValue: 56,
    formatValue: (v, extra) => `a=${Math.round(v)}, b=${clamp(Math.round(extra?.b ?? 21), 9, 36)}`,
  },
  defaultExtra: { b: 21 },
  steps: [
    {
      label: '1 · Rectangle a×b',
      duration: 2400,
      chips: (param, extra) => {
        const { a, b } = getDims(param, extra);
        return [
          { text: `a = ${a}`, tag: 'rect', tone: 'blue' },
          { text: `b = ${b}`, tag: 'rect', tone: 'ink' },
          { text: `d | a, d | b ⇔ d | r`, tone: 'violet' },
        ];
      },
    },
    {
      label: '2 · Carve b×b',
      duration: 2600,
      chips: (param, extra) => {
        const { a, b } = getDims(param, extra);
        const { steps } = computeEuclidTiling(a, b);
        const s0 = steps[0];
        return [
          { text: `${s0.dividend} = ${s0.count}·${s0.divisor} + ${s0.rem}`, tag: 'step0', tone: 'blue' },
          { text: `gcd(${a}, ${b}) = gcd(${b}, ${s0.rem})`, tag: 'rem0', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Carve Remainders',
      duration: 2600,
      chips: (param, extra) => {
        const { a, b } = getDims(param, extra);
        const { steps } = computeEuclidTiling(a, b);
        const chips = steps.slice(0, 4).map((s, i) => ({
          text: `${s.dividend} = ${s.count}·${s.divisor} + ${s.rem}`,
          tag: `step${i}`,
          tone: (['blue', 'gold', 'violet', 'red'] as const)[i % 4],
        }));
        if (steps.length > 4) {
          chips.push({ text: `+${steps.length - 4} more`, tag: 'tile', tone: 'blue' });
        }
        return chips;
      },
    },
    {
      label: '4 · Exact d×d Tile',
      duration: 2800,
      isResult: true,
      chips: (param, extra) => {
        const { a, b } = getDims(param, extra);
        const { gcdVal } = computeEuclidTiling(a, b);
        const { x, y } = extendedGcd(a, b);
        return [
          { text: `gcd(${a}, ${b}) = ${gcdVal}`, tag: 'tile', tone: 'green' },
          { text: `${a}(${x}) + ${b}(${y}) = ${gcdVal}`, tag: 'bezout', tone: 'gold' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerHandle, registerRegion, setParam, setExtra }) => {
    const { a, b } = getDims(param, extra);
    const { steps, gcdVal } = computeEuclidTiling(a, b);
    const { x: bezX, y: bezY } = extendedGcd(a, b);
    const p = easeOutCubic(t);

    // Clickable textbook presets (Fig 1.1, Lamé Fibonacci worst case, non-coprime d=6)
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      EUCLID_PRESETS.map((pr, idx) => ({
        id: `euclid-preset-${idx}`,
        label: pr.label,
        active: a === pr.a && b === pr.b,
        tone: 'blue',
        onClick: () => {
          setParam?.(pr.a);
          setExtra?.('b', pr.b);
        },
      })),
      registerRegion,
      { y: layout.safeTop + 2, pillW: 112, pillH: 24, gap: 8, fontSize: 12.5, seedBase: 190, seedStep: 19 }
    );

    const stage = computeStageBox(layout, {
      topY: pillBot + 24,
      bottomPad: 34,
      sidePad: 38,
    });
    const scale = Math.min(stage.w / 72, stage.h / 38);
    const rectW = a * scale;
    const rectH = b * scale;
    const rx = stage.cx - rectW / 2;
    const ry = stage.cy - rectH / 2;

    // Base outer rectangle
    const rectSpot = hoverTag === 'rect';
    roughRoundRect(ctx, rx, ry, rectW, rectH, 3, {
      fill: rectSpot ? pal.blueSoft : pal.cardBg,
      stroke: rectSpot ? pal.blue : pal.ink,
      lw: rectSpot ? 3.2 : 2.3,
      seed: 101,
    });

    // Dimension labels
    handLabel(ctx, `a = ${a}`, rx + rectW / 2, ry - 18, {
      size: 20,
      color: pal.blue,
      halo: pal.halo,
    });
    handLabel(ctx, `b = ${b}`, rx - 14, ry + rectH / 2, {
      size: 19,
      color: pal.ink,
      halo: pal.halo,
      align: 'right',
    });

    const stepColors = [pal.blue, pal.gold, pal.violet, pal.red, pal.green];
    const stepSofts = [pal.blueSoft, pal.goldSoft, pal.violetSoft, pal.redSoft, pal.greenSoft];
    const deferredSquareLabels: Array<{
      text: string;
      x: number;
      y: number;
      size: number;
      color: string;
      alpha: number;
    }> = [];

    const maxStepsToShow =
      stepIdx === 0 ? 0 : stepIdx === 1 ? 1 : steps.length;

    for (let si = 0; si < Math.min(maxStepsToShow, steps.length); si++) {
      const st = steps[si];
      const color = stepColors[si % stepColors.length];
      const soft = stepSofts[si % stepSofts.length];
      const isCurrentWave =
        (stepIdx === 1 && si === 0) ||
        (stepIdx === 2 && si > 0);
      const waveProg = isCurrentWave ? p : 1;
      const tag = `step${si}`;
      const isSpot = hoverTag === tag;
      const isDim = Boolean(hoverTag && hoverTag !== tag && hoverTag !== 'tile' && hoverTag !== 'rect' && hoverTag !== 'bezout');

      st.squares.forEach((sq, qi) => {
        const localP = clamp(waveProg * st.squares.length - qi, 0, 1);
        if (localP <= 0.01) return;
        const sx = rx + sq.x * scale;
        const sy = ry + sq.y * scale;
        const ss = sq.side * scale * easeOutCubic(localP);

        roughRoundRect(ctx, sx, sy, ss, ss, 2, {
          fill: soft,
          stroke: color,
          lw: isSpot ? 3.2 : 2.1,
          alpha: isDim ? 0.25 : 1,
          seed: 300 + si * 71 + qi * 19,
        });
        hachureRect(ctx, sx + 2, sy + 2, ss - 4, ss - 4, {
          stroke: color,
          gap: 10,
          alpha: isDim ? 0.1 : isSpot ? 0.45 : 0.26,
          seed: 500 + si * 53 + qi * 13,
        });

        if (ss > 26 && localP > 0.75) {
          deferredSquareLabels.push({
            text: `${sq.side}×${sq.side}`,
            x: sx + ss / 2,
            y: sy + ss / 2,
            size: clamp(ss * 0.24, 13, 21),
            color,
            alpha: isDim ? 0.3 : 1,
          });
        }
      });

      if (stepIdx === 1 && si === 0 && st.rem > 0) {
        const isHoriz = st.orientation === 'horizontal';
        const remX = isHoriz ? rx + st.count * st.side * scale : rx;
        const remY = isHoriz ? ry : ry + st.count * st.side * scale;
        const remW = isHoriz ? st.rem * scale : rectW;
        const remH = isHoriz ? rectH : st.rem * scale;
        const remSpot = hoverTag === 'rem0';
        roughRoundRect(ctx, remX, remY, remW, remH, 2, {
          fill: remSpot ? pal.goldSoft : 'transparent',
          stroke: pal.gold,
          lw: remSpot ? 3 : 2,
          dash: [6, 5],
          seed: 888,
        });
        handLabel(ctx, `r = ${st.rem}`, remX + remW / 2, remY + remH + 20, {
          size: 18,
          color: pal.gold,
          halo: pal.halo,
        });
      }
    }

    // Final step: overlay exact d x d lattice tiling across the whole rectangle
    if (stepIdx === 3) {
      const tileSpot = hoverTag === 'tile';
      const tileSize = gcdVal * scale;
      const cols = Math.round(a / gcdVal);
      const rows = Math.round(b / gcdVal);
      const alpha = easeOutCubic(t) * (tileSpot ? 0.95 : 0.78);

      for (let c = 1; c < cols; c++) {
        roughLine(ctx, rx + c * tileSize, ry, rx + c * tileSize, ry + rectH, {
          stroke: pal.green,
          lw: tileSpot ? 2.4 : 1.5,
          dash: [4, 4],
          alpha,
          seed: 1200 + c * 11,
        });
      }
      for (let r = 1; r < rows; r++) {
        roughLine(ctx, rx, ry + r * tileSize, rx + rectW, ry + r * tileSize, {
          stroke: pal.green,
          lw: tileSpot ? 2.4 : 1.5,
          dash: [4, 4],
          alpha,
          seed: 1400 + r * 11,
        });
      }

      const bx = rx + (cols - 1) * tileSize;
      const by = ry + (rows - 1) * tileSize;
      roughRoundRect(ctx, bx, by, tileSize, tileSize, 2, {
        fill: pal.greenSoft,
        stroke: pal.green,
        lw: 3,
        alpha,
        seed: 1600,
      });

      handLabel(
        ctx,
        `d = gcd(${a}, ${b}) = ${gcdVal}  (${cols}×${rows} tiles)`,
        layout.leftCx,
        ry + rectH + 30,
        {
          size: 21,
          color: pal.green,
          halo: pal.halo,
        }
      );
    }

    // Draw square labels AFTER tile grid lines so their halos cleanly mask dashed lines
    for (const lbl of deferredSquareLabels) {
      handLabel(ctx, lbl.text, lbl.x, lbl.y, {
        size: lbl.size,
        color: lbl.color,
        halo: pal.halo,
        alpha: lbl.alpha,
      });
    }

    // Draggable 2D corner handle (a, b) on bottom-right corner
    const hx = rx + rectW;
    const hy = ry + rectH;
    dragHandle(ctx, hx, hy, pal, undefined, rectSpot);
    handLabel(ctx, `(${a}, ${b})`, hx + 12, hy + 14, {
      size: 15.5,
      color: pal.accent,
      halo: pal.halo,
      align: 'left',
      weight: '700',
    });
    registerHandle({
      id: 'euclid-corner',
      x: hx,
      y: hy,
      radius: 20,
      onDrag: (nx, ny, lay, setP, setEx) => {
        const dragStage = computeStageBox(lay, {
          topY: lay.safeTop + 50,
          bottomPad: 34,
          sidePad: 38,
        });
        const halfDist = Math.abs(nx - dragStage.cx);
        const halfH = Math.max(4, ny - dragStage.cy);
        const nextA = clamp(Math.round((halfDist * 2) / (scale || 1)), 24, 72);
        const nextB = clamp(Math.round((halfH * 2) / (scale || 1)), 9, 36);
        setP(nextA);
        setEx('b', nextB);
      },
    });

    // Right symbolic summary card
    const summary: SummaryLine[] = [
      { text: `Rectangle: ${a} × ${b} (${steps.length} div)`, color: pal.blue, tag: 'rect' },
      ...steps.slice(0, Math.min(steps.length, stepIdx <= 1 ? 1 : 4)).map((s, i) => ({
        text: `${s.dividend} = ${s.count}·${s.divisor} + ${s.rem}`,
        color: stepColors[i % stepColors.length],
        size: 18,
        tag: `step${i}`,
        highlight: stepIdx === 3 && s.rem === 0 ? pal.green : undefined,
      })),
      {
        text: `d = gcd(${a}, ${b}) = ${gcdVal}`,
        color: pal.green,
        divider: true,
        tag: 'tile',
        highlight: stepIdx === 3 ? pal.green : undefined,
      },
      {
        text: `Bézout: ${a}(${bezX})+${b}(${bezY})=${gcdVal}`,
        color: pal.gold,
        size: 16.5,
        tag: 'bezout',
      },
    ];
    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'EUCLID INVARIANT',
      summary,
      hoverTag,
      1901
    );
  },
};
