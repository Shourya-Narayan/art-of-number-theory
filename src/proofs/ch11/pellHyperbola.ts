import { clamp, easeOutCubic } from '../../engine/math/core';
import { computePellLadder } from '../../engine/math/models/ch11';
import {
  computeStageBox,
  createPlotFrame,
  drawLegendRow,
  drawPillBar,
  drawPlotGridAndAxes,
} from '../../engine/canvasUi';
import {
  dotPoint,
  drawSummaryCard,
  handLabel,
  roughCurvedArrow,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 11: Thm 11.15: Negative Pell Dual Hyperbolas x² − 2y² = ±1
// =========================================================================
export const pellHyperbolaProof: ProofModule = {
  id: 'pell-hyperbola',
  chapter: 11,
  badge: 'Thm 11.15',
  title: 'Pell Hyperbolas x²−2y²=±1',
  stage: 'Thm',
  hint: 'Slide max power m ∈ [2..5] on (1 + √2)^m',
  slider: {
    label: 'Power m',
    min: 2,
    max: 5,
    step: 1,
    defaultValue: 4, // (1,0) -> (1,1) -> (3,2) -> (7,5) -> (17,12) matching Fig 11.5
    formatValue: (v) => {
      const m = clamp(Math.round(v), 2, 5);
      const lad = computePellLadder(m, 2, 1, 1);
      const top = lad.steps[m];
      return `(1+√2)^${m} = ${top.x}+${top.y}√2`;
    },
  },
  steps: [
    {
      label: '1 · Dual Hyperbolas ±1',
      duration: 2400,
      chips: () => [
        { text: `x² − 2y² = +1 (blue)`, tag: 'pos', tone: 'blue' },
        { text: `x² − 2y² = −1 (red)`, tag: 'neg', tone: 'red' },
        { text: `Asymptote x = √2·y`, tag: 'asym', tone: 'ink' },
      ],
    },
    {
      label: '2 · Minimal Unit α=1+√2',
      duration: 2500,
      chips: () => [
        { text: `α = 1 + √2, N(α) = −1`, tag: 'neg', tone: 'red' },
        { text: `α² = 3 + 2√2, N(α²) = +1`, tag: 'pos', tone: 'blue' },
      ],
    },
    {
      label: '3 · Alternating Ladder αᵐ',
      duration: 2700,
      chips: (val) => {
        const m = clamp(Math.round(val), 2, 5);
        const lad = computePellLadder(m, 2, 1, 1);
        return [
          {
            text: lad.steps.map((s) => `(${s.x},${s.y})`).join(' → '),
            tag: 'ladder',
            tone: 'violet',
          },
        ];
      },
    },
    {
      label: '4 · Odd=−1, Even=+1',
      duration: 2900,
      isResult: true,
      chips: (val) => {
        const m = clamp(Math.round(val), 2, 5);
        const lad = computePellLadder(m, 2, 1, 1);
        const top = lad.steps[m];
        return [
          { text: `N(α^m) = (−1)^m`, tag: 'parity', tone: 'gold' },
          { text: `${top.x}² − 2(${top.y})² = ${top.norm > 0 ? '+1' : '−1'}`, tag: 'parity', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const maxM = clamp(Math.round(param), 2, 5);
    const lad = computePellLadder(maxM, 2, 1, 1);
    const prog = easeOutCubic(t);

    // Clickable power m pills
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      [2, 3, 4, 5].map((mVal) => ({
        id: `pell-m-${mVal}`,
        label: `m=${mVal} (${mVal % 2 === 0 ? '+1' : '−1'})`,
        active: maxM === mVal,
        tone: mVal % 2 === 0 ? 'blue' : 'violet',
        onClick: () => setParam?.(mVal),
      })),
      registerRegion,
      { pillW: 72, gap: 8, fontSize: 11, seedBase: 34010 },
    );

    const maxX = lad.steps[maxM].x * 1.12;
    const maxY = Math.max(lad.steps[maxM].y * 1.18, maxX / Math.SQRT2);

    // Smooth log-compressed mapping so both small (1,0),(1,1),(3,2) and large (17,12)/(41,29) spread cleanly
    const kScale = 0.55;
    const mapX = (x: number) => Math.log1p(Math.max(0, x) * kScale) / Math.log1p(maxX * kScale);
    const mapY = (y: number) => Math.log1p(Math.max(0, y) * kScale) / Math.log1p(maxY * kScale);

    const stage = computeStageBox(layout, {
      topY: pillBot + 30,
      bottomPad: 40,
      sidePad: 46,
      maxW: 460,
      maxH: 305,
      centerShiftX: 10,
    });
    const frame = createPlotFrame(stage, { xMin: 0, xMax: 1, yMin: 0, yMax: 1 });
    const toXY = (x: number, y: number): [number, number] => frame.toXY(mapX(x), mapY(y));

    // Grid & axes
    drawPlotGridAndAxes(ctx, pal, frame, {
      xTicks: [0.25, 0.5, 0.75, 1],
      yTicks: [0.25, 0.5, 0.75, 1],
      showTicks: false,
      xAxisLabel: 'x',
      yAxisLabel: 'y',
      axisColor: pal.ink,
      axisLw: 2.1,
      headSize: 8,
      axisOverhang: 10,
      seedBase: 22100,
    });

    // Asymptote x = sqrt(2) * y
    ctx.save();
    ctx.strokeStyle = hoverTag === 'asym' ? pal.gold : pal.muted;
    ctx.lineWidth = hoverTag === 'asym' ? 2.6 : 1.5;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const yv = (i / 60) * maxY;
      const xv = Math.SQRT2 * yv;
      if (xv > maxX) break;
      const [px, py] = toXY(xv, yv);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
    const [axLbl, ayLbl] = toXY(Math.min(maxX * 0.85, Math.SQRT2 * maxY * 0.85), Math.min(maxY * 0.85, (maxX * 0.85) / Math.SQRT2));
    handLabel(ctx, `x = √2·y`, axLbl - 34, ayLbl - 14, { size: 16, color: pal.muted, halo: pal.halo });

    // Plot both hyperbola branches:
    // +1 branch: x = sqrt(2y^2 + 1) (always below/right of asymptote)
    // -1 branch: y = sqrt((x^2 + 1)/2) (always above/left of asymptote)
    const curveAlpha = stepIdx === 0 ? prog : 1;
    const drawHyperbola = (isPos: boolean, col: string) => {
      const isSpot = (isPos && hoverTag === 'pos') || (!isPos && hoverTag === 'neg');
      const isDim = Boolean(hoverTag && !isSpot && hoverTag !== 'ladder' && hoverTag !== 'parity');
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = isSpot ? 3.5 : 2.3;
      ctx.globalAlpha = curveAlpha * (isDim ? 0.25 : 0.92);
      ctx.beginPath();
      const samples = 90;
      let started = false;
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        let xv: number;
        let yv: number;
        if (isPos) {
          yv = Math.expm1(u * Math.log1p(maxY * kScale)) / kScale;
          xv = Math.sqrt(2 * yv * yv + 1);
        } else {
          xv = Math.expm1(u * Math.log1p(maxX * kScale)) / kScale;
          yv = Math.sqrt((xv * xv + 1) / 2);
        }
        if (xv > maxX * 1.02 || yv > maxY * 1.02) continue;
        const [px, py] = toXY(xv, yv);
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.restore();
    }

    drawLegendRow(
      ctx,
      pal,
      [
        { label: 'x²−2y² = +1', tone: 'blue', swatch: 'line' },
        { label: 'x²−2y² = −1', tone: 'red', swatch: 'line' },
        { label: 'αᵐ hop', tone: 'violet', swatch: 'dot' },
      ],
      stage.cx,
      Math.min(layout.safeBot - 12, stage.bottom + 24),
      { fontSize: 12, maxWidth: layout.leftW - 24, seedBase: 22800 }
    );;

    drawHyperbola(true, pal.blue);
    drawHyperbola(false, pal.red);

    // Branch equation labels
    handLabel(ctx, `x²−2y² = +1`, frame.toX(0.78), frame.toY(0.24), {
      size: 17,
      color: pal.blue,
      halo: pal.halo,
    });
    handLabel(ctx, `x²−2y² = −1`, frame.toX(0.28), frame.toY(0.76), {
      size: 17,
      color: pal.red,
      halo: pal.halo,
    });

    // Animated power-ladder hops (1,0) -> (1,1) -> (3,2) -> ...
    const maxVisibleStep =
      stepIdx === 0
        ? 0
        : stepIdx === 1
        ? 2
        : stepIdx === 2
        ? prog * maxM
        : maxM;

    for (let m = 0; m < maxM; m++) {
      const lp = clamp(maxVisibleStep - m, 0, 1);
      if (lp <= 0.02) continue;
      const s1 = lad.steps[m];
      const s2 = lad.steps[m + 1];
      const [x1, y1] = toXY(s1.x, s1.y);
      const [x2, y2] = toXY(s2.x, s2.y);
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const bow = m % 2 === 0 ? -24 : 24;
      roughCurvedArrow(ctx, x1, y1, mx + bow, my - bow * 0.5, x2, y2, {
        stroke: pal.violet,
        lw: hoverTag === 'ladder' ? 3.2 : 2.1,
        headSize: 8,
        progress: easeOutCubic(lp),
        alpha: hoverTag && hoverTag !== 'ladder' && hoverTag !== 'parity' ? 0.3 : 0.9,
        seed: 22400 + m * 37,
      });
    }

    // Plot lattice nodes on the power ladder
    const visibleNodes = stepIdx === 0 ? 1 : Math.min(lad.steps.length, Math.floor(maxVisibleStep) + 1);
    for (let m = 0; m < visibleNodes; m++) {
      const s = lad.steps[m];
      const [px, py] = toXY(s.x, s.y);
      const isPos = s.norm === 1;
      const col = isPos ? pal.blue : pal.red;
      const isDim =
        (hoverTag === 'pos' && !isPos) ||
        (hoverTag === 'neg' && isPos);

      ctx.save();
      ctx.globalAlpha = isDim ? 0.25 : 1;
      dotPoint(ctx, px, py, m === maxM && stepIdx >= 3 ? 8 : 6.2, col, pal.bg, 2);

      // Offset labels cleanly to avoid branch & arrow overlap: +1 points right/below, -1 points left/above
      const dx = isPos ? 30 : -34;
      const dy = m === 0 ? 18 : isPos ? 16 : -14;
      handLabel(ctx, `(${s.x},${s.y})`, px + dx, py + dy, {
        size: 16,
        color: col,
        halo: pal.halo,
      });
      if (m >= 1) {
        handLabel(ctx, `α^${m}`, px + (isPos ? 26 : -28), py + (isPos ? 31 : -29), {
          size: 13,
          color: pal.violet,
          halo: pal.halo,
        });
      }
      ctx.restore();
    }

    drawLegendRow(
      ctx,
      pal,
      [
        { label: 'x²−2y² = +1', tone: 'blue', swatch: 'line' },
        { label: 'x²−2y² = −1', tone: 'red', swatch: 'line' },
        { label: 'αᵐ hop', tone: 'violet', swatch: 'dot' },
      ],
      stage.cx,
      Math.min(layout.safeBot - 12, stage.bottom + 24),
      { fontSize: 12, maxWidth: layout.leftW - 24, seedBase: 22800 }
    );

    const summary: SummaryLine[] = [
      { text: `α = 1 + √2  (N(α) = −1)`, color: pal.red, tag: 'neg' },
      { text: `α² = 3 + 2√2  (N(α²) = +1)`, color: pal.blue, tag: 'pos' },
      ...lad.steps.slice(1, 5).map((s) => ({
        text: `m=${s.m}: (${s.x}, ${s.y})  →  ${s.norm > 0 ? '+1' : '−1'}`,
        color: s.norm > 0 ? pal.blue : pal.red,
        size: 18,
        tag: s.norm > 0 ? 'pos' : 'neg',
      })),
      {
        text: `Odd m ⇒ −1,  Even m ⇒ +1`,
        color: pal.green,
        size: 19,
        divider: true,
        tag: 'parity',
        highlight: stepIdx === 3 ? pal.green : undefined,
      },
      {
        text: `Recurrence: zₙ₊₁ = 6zₙ − zₙ₋₁`,
        color: pal.violet,
        size: 17,
        tag: 'ladder',
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'PELL POWER LADDER',
      summary,
      hoverTag,
      22900
    );
  },
};
