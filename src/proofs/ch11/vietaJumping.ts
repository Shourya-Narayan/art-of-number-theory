import {
  clamp,
  computeVietaChain,
  easeOutCubic,
} from '../../engine/mathUtils';
import {
  dotPoint,
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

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
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const kIdx = clamp(Math.round(param), 0, VIETA_KS.length - 1);
    const k = VIETA_KS[kIdx];
    const c = Math.round(Math.sqrt(k));
    const isSquareK = c * c === k;
    const chain = isSquareK ? computeVietaChain(k, k === 1 ? 1 : 3) : [];
    const prog = easeOutCubic(t);

    // Clickable quotient k pills
    const pillY = layout.safeTop + 6;
    const pillW = 78;
    const gap = 8;
    const pillStartX = layout.leftCx - (VIETA_KS.length * (pillW + gap) - gap) / 2;
    VIETA_KS.forEach((kv, idx) => {
      const bx = pillStartX + idx * (pillW + gap);
      const active = kIdx === idx;
      const isSq = Math.round(Math.sqrt(kv)) ** 2 === kv;
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? (isSq ? pal.greenSoft : pal.redSoft) : pal.cardBg,
        stroke: active ? (isSq ? pal.green : pal.red) : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 33010 + idx * 13,
      });
      handLabel(ctx, `k = ${kv} ${isSq ? '□' : '✗'}`, bx + pillW / 2, pillY + 12, {
        size: 12,
        color: active ? (isSq ? pal.green : pal.red) : pal.muted,
      });
      registerRegion({
        id: `vieta-k-${kv}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setParam?.(idx),
      });
    });

    // Use log-like compressed coordinate mapping so wide Vieta chains look crisp & geometric
    const maxCoord = isSquareK ? Math.max(8, chain[0][0]) : 16;
    const mapCoord = (v: number) => Math.log1p(v * 0.42) / Math.log1p(maxCoord * 0.42);

    const plotSize = Math.min(layout.leftW - 96, layout.safeH - 118, 330);
    const ox = layout.leftCx - plotSize / 2 + 12;
    const oy = Math.max(pillY + 54 + plotSize, layout.leftCy + plotSize / 2 + 16);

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
