import {
  clamp,
  computeEuclidTiling,
  easeOutCubic,
} from '../../engine/mathUtils';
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
// 1. Ch. 1: Thm 1.10: Euclidean Square Tiling (56 x 21 default)
// =========================================================================
export const euclidTilingProof: ProofModule = {
  id: 'euclid-tiling',
  chapter: 1,
  badge: 'Thm 1.10',
  title: 'Euclidean Square Tiling',
  stage: 'Thm',
  hint: 'Drag corner or slide a ∈ [28..72]',
  slider: {
    label: 'Width a',
    min: 28,
    max: 72,
    step: 1,
    defaultValue: 56,
    formatValue: (v) => `a = ${Math.round(v)}, b = 21`,
  },
  steps: [
    {
      label: '1 · Rectangle a×b',
      duration: 2400,
      chips: (a) => [
        { text: `a = ${Math.round(a)}`, tag: 'rect', tone: 'blue' },
        { text: `b = 21`, tag: 'rect', tone: 'ink' },
        { text: `d | a, d | b ⇔ d | r`, tone: 'violet' },
      ],
    },
    {
      label: '2 · Carve b×b',
      duration: 2600,
      chips: (a) => {
        const { steps } = computeEuclidTiling(a, 21);
        const s0 = steps[0];
        return [
          { text: `${s0.dividend} = ${s0.count}·${s0.divisor} + ${s0.rem}`, tag: 'step0', tone: 'blue' },
          { text: `gcd(${Math.round(a)}, 21) = gcd(21, ${s0.rem})`, tag: 'rem0', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Carve Remainders',
      duration: 2600,
      chips: (a) => {
        const { steps } = computeEuclidTiling(a, 21);
        const chips = steps.slice(0, 3).map((s, i) => ({
          text: `${s.dividend} = ${s.count}·${s.divisor} + ${s.rem}`,
          tag: `step${i}`,
          tone: (['blue', 'gold', 'violet'] as const)[i % 3],
        }));
        return chips;
      },
    },
    {
      label: '4 · Exact d×d Tile',
      duration: 2800,
      isResult: true,
      chips: (a) => {
        const { gcdVal } = computeEuclidTiling(a, 21);
        return [
          { text: `gcd(${Math.round(a)}, 21) = ${gcdVal}`, tag: 'tile', tone: 'green' },
          { text: `${Math.round(a)}×21 = ${(Math.round(a) / gcdVal) * (21 / gcdVal)} × (${gcdVal}×${gcdVal})`, tag: 'tile', tone: 'blue' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerHandle }) => {
    const a = clamp(Math.round(param), 28, 72);
    const b = 21;
    const { steps, gcdVal } = computeEuclidTiling(a, b);
    const p = easeOutCubic(t);

    const maxW = Math.max(220, layout.leftW - 64);
    const maxH = Math.max(150, layout.safeH - 110);
    const scale = Math.min(maxW / 72, maxH / 28);
    const rectW = a * scale;
    const rectH = b * scale;
    const rx = layout.leftCx - rectW / 2;
    const ry = layout.leftCy - rectH / 2 + 6;

    // Base outer rectangle
    const rectSpot = hoverTag === 'rect';
    roughRoundRect(ctx, rx, ry, rectW, rectH, 3, {
      fill: rectSpot ? pal.blueSoft : pal.cardBg,
      stroke: rectSpot ? pal.blue : pal.ink,
      lw: rectSpot ? 3.2 : 2.3,
      seed: 101,
    });

    // Dimension labels
    handLabel(ctx, `a = ${a}`, rx + rectW / 2, ry - 20, {
      size: 22,
      color: pal.blue,
      halo: pal.halo,
    });
    handLabel(ctx, `b = ${b}`, rx - 14, ry + rectH / 2, {
      size: 20,
      color: pal.ink,
      halo: pal.halo,
      align: 'right',
    });

    const stepColors = [pal.blue, pal.gold, pal.violet, pal.red, pal.green];
    const stepSofts = [pal.blueSoft, pal.goldSoft, pal.violetSoft, pal.redSoft, pal.greenSoft];

    // Determine how many carving waves to display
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
      const isDim = Boolean(hoverTag && hoverTag !== tag && hoverTag !== 'tile' && hoverTag !== 'rect');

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
          handLabel(ctx, `${sq.side}×${sq.side}`, sx + ss / 2, sy + ss / 2, {
            size: clamp(ss * 0.24, 14, 22),
            color,
            halo: pal.halo,
            alpha: isDim ? 0.3 : 1,
          });
        }
      });

      // Highlight remaining strip after wave 0 during step 1
      if (stepIdx === 1 && si === 0 && st.rem > 0) {
        const remX = rx + st.count * st.side * scale;
        const remW = st.rem * scale;
        const remSpot = hoverTag === 'rem0';
        roughRoundRect(ctx, remX, ry, remW, rectH, 2, {
          fill: remSpot ? pal.goldSoft : 'transparent',
          stroke: pal.gold,
          lw: remSpot ? 3 : 2,
          dash: [6, 5],
          seed: 888,
        });
        handLabel(ctx, `r = ${st.rem}`, remX + remW / 2, ry + rectH + 22, {
          size: 19,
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

      // Highlight one canonical d x d tile in bottom-right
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
        `d = gcd(${a}, ${b}) = ${gcdVal}`,
        layout.leftCx,
        ry + rectH + 34,
        {
          size: 24,
          color: pal.green,
          halo: pal.halo,
        }
      );
    }

    // Draggable handle on right edge to resize `a`
    const hx = rx + rectW;
    const hy = ry + rectH / 2;
    dragHandle(ctx, hx, hy, pal, `a=${a}`);
    registerHandle({
      id: 'euclid-width',
      x: hx,
      y: hy,
      radius: 18,
      onDrag: (nx, _ny, lay, setParam) => {
        const halfDist = Math.abs(nx - lay.leftCx);
        const nextA = clamp(Math.round((halfDist * 2) / (scale || 1)), 28, 72);
        setParam(nextA);
      },
    });

    // Right symbolic summary card
    const summary: SummaryLine[] = [
      { text: `Rectangle: ${a} × ${b}`, color: pal.blue, tag: 'rect' },
      ...steps.slice(0, Math.min(steps.length, stepIdx === 0 ? 1 : stepIdx === 1 ? 1 : 5)).map((s, i) => ({
        text: `${s.dividend} = ${s.count}·${s.divisor} + ${s.rem}`,
        color: stepColors[i % stepColors.length],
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
        text: `Tiles: ${(a / gcdVal)} × ${(b / gcdVal)} = ${(a / gcdVal) * (b / gcdVal)}`,
        color: pal.ink,
        size: 19,
        tag: 'tile',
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
