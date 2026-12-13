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
          { text: `H_${N} = {(d,q) : d·q ≤ ${N}}`, tag: 'hyp', tone: 'red' },
          { text: `|H_${N}| = ∑_{k=1}^{${N}} τ(k) = ${d.totalDivisorSum}`, tag: 'hyp', tone: 'blue' },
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
          { text: `Each wing: ∑_{d=1}^{${d.s}} ⌊${N}/d⌋ = ${d.wingCount}`, tag: 'wings', tone: 'violet' },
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
    const pillW = 64;
    const gap = 8;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - ((HYPERBOLA_PRESETS.length * (pillW + gap)) - gap) / 2;
    HYPERBOLA_PRESETS.forEach((nVal, idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = N === nVal;
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? pal.redSoft : pal.cardBg,
        stroke: active ? pal.red : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 25010 + idx * 17,
      });
      handLabel(ctx, `N = ${nVal}`, bx + pillW / 2, pillY + 12, {
        size: 13,
        color: active ? pal.red : pal.muted,
      });
      registerRegion({
        id: `hyp-n-${nVal}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setParam?.(nVal),
      });
    });

    const maxAxis = N + 1;
    const topSpace = pillY + 42;
    const availH = Math.max(160, layout.safeBot - topSpace - 24);
    const size = Math.min(layout.leftW - 96, availH - 22, 325);
    const stepPx = size / maxAxis;
    const ox = layout.leftCx - size / 2 + 8;
    const oy = topSpace + (availH + size) / 2 - 4;
    const toXY = (d: number, q: number): [number, number] => [ox + d * stepPx, oy - q * stepPx];

    roughLine(ctx, ox, oy, ox + size + 10, oy, { stroke: pal.ink, lw: 2, seed: 25100 });
    roughLine(ctx, ox, oy, ox, oy - size - 10, { stroke: pal.ink, lw: 2, seed: 25110 });
    handLabel(ctx, `d`, ox + size + 18, oy, { size: 19, color: pal.ink });
    handLabel(ctx, `q`, ox, oy - size - 18, { size: 19, color: pal.ink });

    if (stepIdx >= 1) {
      const sqW = dir.s * stepPx;
      roughRoundRect(ctx, ox, oy - sqW, sqW, sqW, 3, {
        fill: pal.goldSoft,
        stroke: pal.gold,
        lw: hoverTag === 'overlap' ? 3.2 : 2.3,
        alpha: stepIdx === 1 ? prog : 1,
        seed: 25200,
      });
      hachureRect(ctx, ox + 2, oy - sqW + 2, sqW - 4, sqW - 4, {
        stroke: pal.gold,
        gap: 8,
        alpha: 0.35 * (stepIdx === 1 ? prog : 1),
        seed: 25210,
      });
      handLabel(ctx, `s×s = ${dir.overlap}`, ox + sqW * 0.5, oy - sqW - 14, {
        size: 16,
        color: pal.gold,
        halo: pal.halo,
      });
    }

    roughLine(ctx, ox, oy, ox + size * 0.85, oy - size * 0.85, {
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
      const [hx, hy] = toXY(dVal, qValH);
      if (!started) {
        ctx.moveTo(hx, hy);
        started = true;
      } else {
        ctx.lineTo(hx, hy);
      }
    }
    ctx.stroke();
    ctx.restore();

    const dotR = N > 18 ? 3.3 : 4.5;
    for (let d = 1; d <= N; d++) {
      for (let q = 1; q <= Math.floor(N / d); q++) {
        const [px, py] = toXY(d, q);
        const inOverlap = d <= dir.s && q <= dir.s;
        const inLowerWing = d > dir.s;
        const col = stepIdx === 0 ? pal.blue : inOverlap ? pal.gold : inLowerWing ? pal.blue : pal.violet;
        dotPoint(ctx, px, py, inOverlap && stepIdx >= 1 ? dotR + 0.8 : dotR, col, pal.bg, 1.2);
      }
    }

    handLabel(ctx, `d·q = ${N}`, ox + size * 0.64, oy - size * 0.25, {
      size: 20,
      color: pal.red,
      halo: pal.halo,
    });

    const summary: SummaryLine[] = [
      { text: `Hyperbola: d·q ≤ ${N}`, color: pal.red, tag: 'hyp' },
      { text: `Split at s = ⌊√${N}⌋ = ${dir.s}`, color: pal.gold, tag: 'overlap' },
      { text: `Wing sum ∑_{d=1}^${dir.s} ⌊${N}/d⌋ = ${dir.wingCount}`, color: pal.blue, size: 18, tag: 'wings' },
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
