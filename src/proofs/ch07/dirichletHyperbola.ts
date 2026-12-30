import {
  computeStageBox,
  createPlotFrame,
  drawPillBar,
  drawPlotGridAndAxes,
} from '../../engine/canvasUi';
import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeDirichletHyperbola } from '../../engine/math/models/ch07';
import {
  dotPoint,
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 7: Thm 7.9 (Fig 7.4): Dirichlet's Hyperbola Method
// =========================================================================
const HYPERBOLA_PRESETS = [9, 12, 16, 20, 25];

export const dirichletHyperbolaProof: ProofModule = {
  id: 'dirichlet-hyperbola',
  chapter: 7,
  badge: 'Thm 7.9',
  title: "Dirichlet's Hyperbola Method",
  stage: 'Thm',
  hint: 'Pick N preset or slide N ∈ [6..25] to watch wings & s×s overlap',
  slider: {
    label: 'Upper bound N',
    min: 6,
    max: 25,
    step: 1,
    defaultValue: 12,
    formatValue: (v) => {
      const N = clamp(Math.round(v), 6, 25);
      const d = computeDirichletHyperbola(N);
      return `N = ${N} (s = ${d.s}, ∑τ = ${d.totalDivisorSum})`;
    },
  },
  steps: [
    {
      label: '1 · Lattice Under dq ≤ N',
      duration: 2300,
      chips: (val) => {
        const N = clamp(Math.round(val), 6, 25);
        const d = computeDirichletHyperbola(N);
        return [
          { text: `H(${N}) = {(d, q) : d·q ≤ ${N}}`, tag: 'hyp', tone: 'red' },
          { text: `|H(${N})| = ∑ τ(k) (k = 1..${N}) = ${d.totalDivisorSum}`, tag: 'hyp', tone: 'blue' },
        ];
      },
    },
    {
      label: '2 · Symmetric Strips d ≤ s, q ≤ s',
      duration: 2600,
      chips: (val) => {
        const N = clamp(Math.round(val), 6, 25);
        const d = computeDirichletHyperbola(N);
        return [
          { text: `s = ⌊√${N}⌋ = ${d.s}`, tag: 'overlap', tone: 'gold' },
          { text: `Each wing (d = 1..${d.s}): ∑ ⌊${N}/d⌋ = ${d.wingCount}`, tag: 'wings', tone: 'violet' },
        ];
      },
    },
    {
      label: '3 · Inclusion–Exclusion & Parity',
      duration: 2800,
      isResult: true,
      chips: (val) => {
        const N = clamp(Math.round(val), 6, 25);
        const d = computeDirichletHyperbola(N);
        return [
          { text: `∑τ(k) = 2(${d.wingCount}) − ${d.overlap} = ${d.totalDivisorSum}`, tag: 'hyp', tone: 'green' },
          { text: `Parity ≡ s = ${d.s} (mod 2)`, tag: 'overlap', tone: 'gold' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const N = clamp(Math.round(param), 6, 25);
    const dir = computeDirichletHyperbola(N);
    const prog = easeOutCubic(t);

    // N preset pills at top
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      HYPERBOLA_PRESETS.map((nVal) => ({
        id: `hyp-n-${nVal}`,
        label: `N = ${nVal}`,
        active: N === nVal,
        tone: 'red',
        onClick: () => setParam?.(nVal),
      })),
      registerRegion,
      { pillW: 64, gap: 8, fontSize: 13, seedBase: 25010 }
    );

    const maxAxis = N + 1;
    const stage = computeStageBox(layout, {
      topY: pillBot + 24,
      bottomPad: 28,
      sidePad: 48,
      maxW: 325,
      maxH: 325,
      centerShiftX: 8,
    });
    const size = Math.min(stage.w, stage.h);
    const frame = createPlotFrame(
      {
        x: stage.cx - size / 2,
        y: stage.cy - size / 2,
        w: size,
        h: size,
      },
      { xMin: 0, xMax: maxAxis, yMin: 0, yMax: maxAxis }
    );
    const ox = frame.box.x;
    const oy = frame.box.y + frame.box.h;
    const tickStep = N <= 10 ? 2 : 5;
    const ticks: number[] = [];
    for (let v = tickStep; v <= N; v += tickStep) ticks.push(v);

    drawPlotGridAndAxes(ctx, pal, frame, {
      xTicks: ticks,
      yTicks: ticks,
      xAxisLabel: 'd',
      yAxisLabel: 'q',
      tickFontSize: size < 180 ? 10 : 12,
      axisLabelFontSize: size < 180 ? 15 : 18,
      axisOverhang: 6,
      seedBase: 25100,
    });

    if (stepIdx >= 1) {
      const [sx0, syS] = frame.toXY(0, dir.s);
      const [sxS, sy0] = frame.toXY(dir.s, 0);
      const sqW = sxS - sx0;
      const sqH = sy0 - syS;
      const sqAlpha = stepIdx === 1 ? prog : 1;
      roughRoundRect(ctx, sx0, syS, sqW, sqH, 3, {
        fill: pal.goldSoft,
        stroke: pal.gold,
        lw: hoverTag === 'overlap' ? 3.2 : 2.3,
        alpha: sqAlpha,
        seed: 25200,
      });
      hachureRect(ctx, sx0 + 2, syS + 2, sqW - 4, sqH - 4, {
        stroke: pal.gold,
        gap: 8,
        alpha: 0.35 * sqAlpha,
        seed: 25210,
      });
      const [sqLblX, sqLblY] = frame.toXY(dir.s + 1.15, dir.s + 1.15);
      const lblSqX = Math.max(sxS + 10, sqLblX);
      const lblSqY = Math.min(syS - 16, sqLblY);
      roughLine(ctx, sxS + 1, syS - 1, lblSqX - 3, lblSqY + 4, {
        stroke: pal.gold,
        lw: 1.4,
        alpha: 0.75 * sqAlpha,
        seed: 25220,
      });
      handLabel(ctx, `s×s = ${dir.overlap}`, lblSqX, lblSqY, {
        size: size < 180 ? 13 : 16,
        color: pal.gold,
        align: 'left',
        halo: pal.halo,
        alpha: sqAlpha,
      });
    }

    const [diagX1, diagY1] = frame.toXY(maxAxis * 0.85, maxAxis * 0.85);
    roughLine(ctx, ox, oy, diagX1, diagY1, {
      stroke: pal.ghost,
      lw: 1.5,
      dash: [5, 5],
      seed: 25250,
    });

    ctx.save();
    ctx.strokeStyle = pal.red;
    ctx.lineWidth = hoverTag === 'hyp' ? 3.5 : 2.5;
    ctx.beginPath();
    const samples = 72;
    const drawFrac = stepIdx === 0 ? prog : 1;
    const maxD = 1 + (N - 0.5) * drawFrac;
    let started = false;
    for (let i = 0; i <= samples; i++) {
      const dVal = 0.96 + (i / samples) * (maxD - 0.96);
      const qValH = N / dVal;
      if (qValH > maxAxis) continue;
      const [hx, hy] = frame.toXY(dVal, qValH);
      if (!started) {
        ctx.moveTo(hx, hy);
        started = true;
      } else {
        ctx.lineTo(hx, hy);
      }
    }
    ctx.stroke();
    ctx.restore();

    const dotR = size < 180 ? (N > 16 ? 2.4 : 3.1) : N > 18 ? 3.3 : 4.5;
    for (let d = 1; d <= N; d++) {
      for (let q = 1; q <= Math.floor(N / d); q++) {
        const [px, py] = frame.toXY(d, q);
        const inOverlap = d <= dir.s && q <= dir.s;
        const inLowerWing = d > dir.s;
        const col = stepIdx === 0 ? pal.blue : inOverlap ? pal.gold : inLowerWing ? pal.blue : pal.violet;
        dotPoint(ctx, px, py, inOverlap && stepIdx >= 1 ? dotR + 0.8 : dotR, col, pal.bg, 1.2);
      }
    }

    const [lblX, lblY] = frame.toXY(maxAxis * 0.64, maxAxis * 0.25);
    handLabel(ctx, `d·q = ${N}`, lblX, lblY, {
      size: size < 180 ? 15 : 20,
      color: pal.red,
      halo: pal.halo,
    });

    const summary: SummaryLine[] = [
      { text: `Hyperbola: d·q ≤ ${N}`, color: pal.red, tag: 'hyp' },
      { text: `Split at s = ⌊√${N}⌋ = ${dir.s}`, color: pal.gold, tag: 'overlap' },
      { text: `Wing sum (d = 1..${dir.s}): ∑ ⌊${N}/d⌋ = ${dir.wingCount}`, color: pal.blue, size: 18, tag: 'wings' },
      { text: `Double-counted s² = ${dir.overlap}`, color: pal.gold, size: 18, tag: 'overlap' },
      {
        text: `∑τ(k) = 2(${dir.wingCount}) − ${dir.overlap} = ${dir.totalDivisorSum}`,
        color: pal.green,
        size: 18,
        divider: true,
        tag: 'hyp',
        highlight: stepIdx === 2 ? pal.green : undefined,
      },
      { text: `Parity: ${dir.totalDivisorSum} ≡ ${dir.s} (mod 2) ✓`, color: pal.violet, size: 17, tag: 'overlap' },
    ];
    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'DIRICHLET HYPERBOLA', summary, hoverTag, 25900);
  },
};
