import {
  clamp,
  computePellLadder,
  computeVietaChain,
  easeOutCubic,
} from '../engine/mathUtils';
import {
  dotPoint,
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCurvedArrow,
  roughLine,
} from '../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../types/proof';

// =========================================================================
// 13. Ch. 11: Thm 11.11: Vieta Jumping Descent Staircase (IMO 1988 Q6)
// =========================================================================
const VIETA_KS = [4, 9, 1, 3];

export const vietaJumpingProof: ProofModule = {
  id: 'vieta-jumping',
  chapter: 11,
  badge: 'Thm 11.11',
  title: 'Vieta Jumping Descent Staircase',
  stage: 'Thm',
  hint: 'Switch k ∈ {4, 9, 1} vs non-square k = 3',
  slider: {
    label: 'Quotient k',
    min: 0,
    max: VIETA_KS.length - 1,
    step: 1,
    defaultValue: 0, // k = 4
    formatValue: (v) => {
      const k = VIETA_KS[clamp(Math.round(v), 0, VIETA_KS.length - 1)];
      const c = Math.round(Math.sqrt(k));
      return c * c === k ? `k = ${k} = ${c}²` : `k = ${k} (not a square!)`;
    },
  },
  steps: [
    {
      label: '1 · Hyperbola Curve',
      duration: 2400,
      chips: (idx) => {
        const k = VIETA_KS[clamp(Math.round(idx), 0, VIETA_KS.length - 1)];
        return [
          { text: `a² + b² = ${k}(ab + 1)`, tag: 'curve', tone: 'blue' },
          { text: `Two symmetric branches`, tag: 'curve', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Vieta Root Flip',
      duration: 2600,
      chips: (idx) => {
        const k = VIETA_KS[clamp(Math.round(idx), 0, VIETA_KS.length - 1)];
        return [
          { text: `a₁ + a₂ = ${k}b,  a₁a₂ = b²−${k}`, tag: 'flip', tone: 'red' },
          { text: `(a, b) → (${k}b−a, b)`, tag: 'flip', tone: 'violet' },
        ];
      },
    },
    {
      label: '3 · Staircase Descent',
      duration: 2800,
      chips: (idx) => {
        const k = VIETA_KS[clamp(Math.round(idx), 0, VIETA_KS.length - 1)];
        const chain = computeVietaChain(k, 3);
        if (chain.length === 0) {
          return [{ text: `No lattice base (√${k} ∉ ℤ) ⇒ 0 positive solutions!`, tag: 'stair', tone: 'red' }];
        }
        return [
          {
            text: chain.map(([a, b]) => `(${a},${b})`).join(' → '),
            tag: 'stair',
            tone: 'gold',
          },
        ];
      },
    },
    {
      label: '4 · Base Hit (√k, 0)',
      duration: 2900,
      isResult: true,
      chips: (idx) => {
        const k = VIETA_KS[clamp(Math.round(idx), 0, VIETA_KS.length - 1)];
        const c = Math.round(Math.sqrt(k));
        if (c * c !== k) {
          return [
            { text: `b = 0 ⇒ a² = ${k} impossible in ℤ!`, tag: 'base', tone: 'red' },
            { text: `Non-square k = ${k} has NO integer solutions`, tag: 'base', tone: 'red' },
          ];
        }
        return [
          { text: `b = 0 ⇒ a² = ${k}`, tag: 'base', tone: 'green' },
          { text: `k = ${c}² (perfect square!)`, tag: 'base', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const k = VIETA_KS[clamp(Math.round(param), 0, VIETA_KS.length - 1)];
    const c = Math.round(Math.sqrt(k));
    const isSquareK = c * c === k;
    const chain = isSquareK ? computeVietaChain(k, k === 1 ? 1 : 3) : [];
    const prog = easeOutCubic(t);

    // Use log-like compressed coordinate mapping so wide Vieta chains look crisp & geometric
    const maxCoord = isSquareK ? Math.max(8, chain[0][0]) : 16;
    const mapCoord = (v: number) => Math.log1p(v * 0.42) / Math.log1p(maxCoord * 0.42);

    const plotSize = Math.min(layout.leftW - 96, layout.safeH - 86, 350);
    const ox = layout.leftCx - plotSize / 2 + 12;
    const oy = layout.leftCy + plotSize / 2 + 10;

    const toXY = (a: number, b: number): [number, number] => [
      ox + mapCoord(a) * plotSize,
      oy - mapCoord(b) * plotSize,
    ];

    // Axes
    roughLine(ctx, ox - 8, oy, ox + plotSize + 14, oy, { stroke: pal.ink, lw: 2, seed: 14100 });
    roughLine(ctx, ox, oy + 8, ox, oy - plotSize - 14, { stroke: pal.ink, lw: 2, seed: 14110 });
    handLabel(ctx, `a`, ox + plotSize + 20, oy, { size: 20, color: pal.ink });
    handLabel(ctx, `b`, ox, oy - plotSize - 20, { size: 20, color: pal.ink });

    // Symmetry diagonal a = b
    roughLine(ctx, ox, oy, ox + plotSize, oy - plotSize, {
      stroke: pal.ghost,
      lw: 1.5,
      dash: [6, 5],
      seed: 14140,
    });
    handLabel(ctx, `a = b`, ox + plotSize - 24, oy - plotSize + 22, {
      size: 16,
      color: pal.muted,
    });

    // Plot both positive hyperbola branches:
    // Lower branch (a >= b): a = (k*b + sqrt((k^2 - 4)*b^2 + 4*k)) / 2
    // Upper branch (b >= a): swap a, b
    const curveSpot = hoverTag === 'curve';
    const curveAlpha = stepIdx === 0 ? prog : hoverTag && !curveSpot ? 0.35 : 0.9;
    const drawBranch = (swap: boolean, color: string) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = curveSpot ? 3.5 : 2.3;
      ctx.globalAlpha = curveAlpha;
      ctx.beginPath();
      const samples = 90;
      let started = false;
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const bVal = (Math.expm1(u * Math.log1p(maxCoord * 0.42)) / 0.42);
        const disc = (k * k - 4) * bVal * bVal + 4 * k;
        if (disc < 0) continue;
        const aVal = (k * bVal + Math.sqrt(disc)) / 2;
        if (aVal > maxCoord * 1.05 || bVal > maxCoord * 1.05) continue;
        const [px, py] = swap ? toXY(bVal, aVal) : toXY(aVal, bVal);
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.restore();
    };

    drawBranch(false, pal.blue);
    drawBranch(true, pal.violet);

    // Build full alternating staircase path:
    // Start at (a0, b0) on lower branch -> horizontal flip to (b1, b0) on upper branch -> reflect across a=b to (b0, b1) -> ... -> (c, 0)
    const stairNodes: Array<{ a: number; b: number; kind: 'root' | 'swap' | 'base' }> = [];
    for (let i = 0; i < chain.length - 1; i++) {
      const [aCur, bCur] = chain[i];
      const [aNext, bNext] = chain[i + 1]; // aNext === bCur, bNext = k*bCur - aCur
      if (i === 0) stairNodes.push({ a: aCur, b: bCur, kind: 'root' });
      // Horizontal Vieta jump on fixed y = bCur: (aCur, bCur) -> (bNext, bCur)
      stairNodes.push({ a: bNext, b: bCur, kind: 'swap' });
      // Diagonal reflection across a = b: (bNext, bCur) -> (bCur, bNext) = (aNext, bNext)
      stairNodes.push({
        a: aNext,
        b: bNext,
        kind: i === chain.length - 2 ? 'base' : 'root',
      });
    }

    // Draw staircase segments based on stepIdx
    const totalSegs = stairNodes.length - 1;
    const activeSegs =
      stepIdx === 0
        ? 0
        : stepIdx === 1
        ? Math.min(1, prog)
        : stepIdx === 2
        ? prog * totalSegs
        : totalSegs;

    const flipSpot = hoverTag === 'flip' || hoverTag === 'stair';
    for (let s = 0; s < totalSegs; s++) {
      const localP = clamp(activeSegs - s, 0, 1);
      if (localP <= 0.01) continue;
      const p1 = stairNodes[s];
      const p2 = stairNodes[s + 1];
      const [x1, y1] = toXY(p1.a, p1.b);
      const [x2, y2] = toXY(p2.a, p2.b);
      const ex = x1 + (x2 - x1) * localP;
      const ey = y1 + (y2 - y1) * localP;

      const isHorizFlip = p1.b === p2.b;
      roughArrow(ctx, x1, y1, ex, ey, {
        stroke: isHorizFlip ? pal.red : pal.gold,
        lw: flipSpot ? 3.2 : 2.3,
        dash: isHorizFlip ? undefined : [5, 4],
        headSize: 8,
        seed: 14500 + s * 37,
      });
    }

    if (isSquareK) {
      const visiblePts = stepIdx === 0 ? 1 : Math.min(stairNodes.length, Math.floor(activeSegs) + 2);
      for (let i = 0; i < visiblePts; i++) {
        const node = stairNodes[i];
        const [px, py] = toXY(node.a, node.b);
        const isBase = node.kind === 'base';
        const fill = isBase ? pal.green : node.kind === 'swap' ? pal.violet : pal.red;
        dotPoint(ctx, px, py, isBase ? 8 : 6, fill, pal.bg, 2);

        const dx = node.kind === 'swap' ? -24 : 22;
        const dy = isBase ? 20 : node.kind === 'swap' ? -14 : 16;
        handLabel(ctx, `(${node.a},${node.b})`, px + dx, py + dy, {
          size: isBase ? 20 : 16,
          color: isBase ? pal.green : pal.ink,
          halo: pal.halo,
        });
      }

      if (stepIdx >= 3) {
        const [bx, by] = toXY(c, 0);
        handLabel(ctx, `k = ${c}² = ${k}`, bx + 48, by - 22, {
          size: 22,
          color: pal.green,
          halo: pal.halo,
          alpha: prog,
        });
      }
    } else {
      const [ix, iy] = toXY(Math.sqrt(k), 0);
      dotPoint(ctx, ix, iy, 7, pal.red, pal.bg, 2);
      handLabel(ctx, `(√${k} ≈ ${Math.sqrt(k).toFixed(2)}, 0) ∉ ℤ²`, ix + 56, iy - 22, {
        size: 17,
        color: pal.red,
        halo: pal.halo,
      });
    }

    const summary: SummaryLine[] = isSquareK
      ? [
          { text: `a² + b² = ${k}(ab + 1)`, color: pal.blue, tag: 'curve' },
          { text: `x² − (${k}b)x + (b²−${k}) = 0`, color: pal.ink, size: 18, tag: 'flip' },
          { text: `a' = ${k}b − a = (b²−${k})/a`, color: pal.red, size: 19, tag: 'flip' },
          {
            text: chain.slice(0, 3).map(([a, b]) => `(${a},${b})`).join(' → '),
            color: pal.gold,
            size: 17,
            divider: true,
            tag: 'stair',
          },
          {
            text: `Base hit: (${c}, 0) ⇒ a² = ${k}`,
            color: pal.green,
            divider: true,
            tag: 'base',
            highlight: stepIdx === 3 ? pal.green : undefined,
          },
          { text: `∴ k = ${c}² ∈ □`, color: pal.green, tag: 'base' },
        ]
      : [
          { text: `a² + b² = ${k}(ab + 1)`, color: pal.blue, tag: 'curve' },
          { text: `Vieta descent forces b = 0`, color: pal.ink, size: 18, tag: 'flip' },
          { text: `At b = 0: a² = ${k} (√${k} ∉ ℤ)`, color: pal.red, size: 18, divider: true, tag: 'base', highlight: pal.red },
          { text: `No lattice base exists!`, color: pal.red, size: 18, tag: 'base' },
          { text: `∴ Zero positive integer pairs`, color: pal.gold, divider: true, tag: 'stair' },
        ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'VIETA DESCENT',
      summary,
      hoverTag,
      14900
    );
  },
};

// =========================================================================
// 22. Ch. 11: Thm 11.15 (Fig 11.5): Pell Hyperbolas x² − 2y² = ±1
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
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const maxM = clamp(Math.round(param), 2, 5);
    const lad = computePellLadder(maxM, 2, 1, 1);
    const prog = easeOutCubic(t);

    const maxX = lad.steps[maxM].x * 1.12;
    const maxY = Math.max(lad.steps[maxM].y * 1.18, maxX / Math.SQRT2);

    // Smooth log-compressed mapping so both small (1,0),(1,1),(3,2) and large (17,12)/(41,29) spread cleanly
    const kScale = 0.55;
    const mapX = (x: number) => Math.log1p(Math.max(0, x) * kScale) / Math.log1p(maxX * kScale);
    const mapY = (y: number) => Math.log1p(Math.max(0, y) * kScale) / Math.log1p(maxY * kScale);

    const plotW = Math.min(layout.leftW - 94, 470);
    const plotH = Math.min(layout.safeH - 86, 330);
    const ox = layout.leftCx - plotW / 2 + 12;
    const oy = layout.leftCy + plotH / 2 + 10;

    const toXY = (x: number, y: number): [number, number] => [
      ox + mapX(x) * plotW,
      oy - mapY(y) * plotH,
    ];

    // Axes
    roughArrow(ctx, ox - 8, oy, ox + plotW + 14, oy, { stroke: pal.ink, lw: 2.1, headSize: 8, seed: 22100 });
    roughArrow(ctx, ox, oy + 8, ox, oy - plotH - 14, { stroke: pal.ink, lw: 2.1, headSize: 8, seed: 22110 });
    handLabel(ctx, `x`, ox + plotW + 22, oy, { size: 19, color: pal.ink });
    handLabel(ctx, `y`, ox, oy - plotH - 22, { size: 19, color: pal.ink });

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
    };

    drawHyperbola(true, pal.blue);
    drawHyperbola(false, pal.red);

    // Branch equation labels
    handLabel(ctx, `x²−2y² = +1`, ox + plotW * 0.78, oy - plotH * 0.24, {
      size: 17,
      color: pal.blue,
      halo: pal.halo,
    });
    handLabel(ctx, `x²−2y² = −1`, ox + plotW * 0.28, oy - plotH * 0.76, {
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
