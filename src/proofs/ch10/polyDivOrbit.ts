import { clamp, easeOutCubic } from '../../engine/math/core';
import { computePolyDivOrbit } from '../../engine/math/models/ch10';
import {
  dotPoint,
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCircle,
  roughCurvedArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 10: Thm 10.5 (Fig 10.1): Cycle Length <= 2 for Integer Poly Orbits
// =========================================================================
export const polyDivOrbitProof: ProofModule = {
  id: 'poly-div-orbit',
  chapter: 10,
  badge: 'Thm 10.5',
  title: 'Cycle Length <= 2 for Poly Orbits',
  stage: 'Thm',
  hint: 'Switch cycle length k ∈ {2, 3, 4, 5} & gap d to watch k ≥ 3 collapse via backtrack',
  slider: {
    label: 'Cycle length k',
    min: 2,
    max: 5,
    step: 1,
    defaultValue: 3,
    formatValue: (v) => {
      const k = clamp(Math.round(v), 2, 5);
      return `k = ${k} (${k <= 2 ? 'Valid 2-cycle' : 'Impossible for k ≥ 3'})`;
    },
  },
  steps: [
    {
      label: '1 · Circular Divisibility Chain',
      duration: 2400,
      chips: (param, extra) => {
        const k = clamp(Math.round(param), 2, 5);
        const d = clamp(Math.round(extra?.d ?? 2), 1, 3);
        return [
          { text: `(aᵢ₊₁ − aᵢ) | (aᵢ₊₂ − aᵢ₊₁) mod cycle`, tag: 'chain', tone: 'blue' },
          { text: `Forces equal step size |Δᵢ| = d = ${d} (k=${k})`, tag: 'equal', tone: 'gold' },
        ];
      },
    },
    {
      label: '2 · Zero Telescoping Sum Forces Sign Flip',
      duration: 2400,
      chips: (param, extra) => {
        const k = clamp(Math.round(param), 2, 5);
        const d = clamp(Math.round(extra?.d ?? 2), 1, 3);
        return [
          { text: `∑ᵢ₌₁^${k} (aᵢ₊₁ − aᵢ) = 0`, tag: 'flip', tone: 'violet' },
          { text: `No flip gives ${k}·${d} = ${k * d} ≠ 0 ⇒ signs MUST flip!`, tag: 'flip', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Immediate Backtrack Contradicts k ≥ 3',
      duration: 2400,
      isResult: true,
      chips: (param, extra) => {
        const k = clamp(Math.round(param), 2, 5);
        const d = clamp(Math.round(extra?.d ?? 2), 1, 3);
        const m = computePolyDivOrbit(k, d);
        return [
          m.realizable
            ? { text: `k = 2 valid: P(X) = ${m.realizingSum} − X swaps (1, ${1 + d})`, tag: 'verdict', tone: 'green' }
            : { text: `(+${d}) then (−${d}) forces a₃ = a₁! Contradicts distinct k=${k}`, tag: 'collision', tone: 'red' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const k = clamp(Math.round(param), 2, 5);
    const d = clamp(Math.round(extra?.d ?? 2), 1, 3);
    const orb = computePolyDivOrbit(k, d);
    const prog = easeOutCubic(t);

    // Top row clickable cycle length k=2..5 + gap d=1..3 pills
    const pillY = layout.safeTop + 6;
    const kPills = [2, 3, 4, 5];
    const kPillW = 68;
    const dPills = [1, 2, 3];
    const dPillW = 48;
    const totalW = kPills.length * (kPillW + 6) + 14 + dPills.length * (dPillW + 6) - 6;
    const startX = layout.leftCx - totalW / 2;

    kPills.forEach((kv, idx) => {
      const bx = startX + idx * (kPillW + 6);
      const active = k === kv;
      const validK = kv <= 2;
      roughRoundRect(ctx, bx, pillY, kPillW, 24, 8, {
        fill: active ? (validK ? pal.greenSoft : pal.redSoft) : pal.cardBg,
        stroke: active ? (validK ? pal.green : pal.red) : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 29010 + idx * 13,
      });
      handLabel(ctx, `k=${kv} ${validK ? '✓' : '✗'}`, bx + kPillW / 2, pillY + 12, {
        size: 12,
        color: active ? (validK ? pal.green : pal.red) : pal.muted,
      });
      registerRegion({
        id: `poly-k-${kv}`,
        x: bx,
        y: pillY,
        w: kPillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setParam?.(kv),
      });
    });

    const dStartX = startX + kPills.length * (kPillW + 6) + 14;
    dPills.forEach((dv, idx) => {
      const bx = dStartX + idx * (dPillW + 6);
      const active = d === dv;
      roughRoundRect(ctx, bx, pillY, dPillW, 24, 8, {
        fill: active ? pal.goldSoft : pal.cardBg,
        stroke: active ? pal.gold : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 29110 + idx * 17,
      });
      handLabel(ctx, `d=${dv}`, bx + dPillW / 2, pillY + 12, {
        size: 12,
        color: active ? pal.gold : pal.muted,
      });
      registerRegion({
        id: `poly-d-${dv}`,
        x: bx,
        y: pillY,
        w: dPillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setExtra?.('d', dv),
      });
    });

    // Upper region: Cyclic Divisibility Ring
    const topSpace = pillY + 42;
    const lowerBandH = 112;
    const ringH = Math.max(150, layout.safeBot - topSpace - lowerBandH - 18);
    const cx = layout.leftCx;
    const cy = topSpace + ringH * 0.5;
    const R = Math.min(layout.leftW * 0.28, ringH * 0.4, 96);

    const nodeXY = (idx: number): [number, number] => {
      const ang = -Math.PI / 2 + (idx / k) * Math.PI * 2;
      return [cx + Math.cos(ang) * R, cy + Math.sin(ang) * R];
    };

    roughCircle(ctx, cx, cy, R, {
      stroke: hoverTag === 'chain' ? pal.blue : pal.ghost,
      lw: 1.5,
      dash: [6, 5],
      seed: 29200,
    });

    // Directed orbit edges around the circle
    for (let i = 0; i < k; i++) {
      const [x1, y1] = nodeXY(i);
      const [x2, y2] = nodeXY((i + 1) % k);
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const cpx = mx + (cx - mx) * 0.16;
      const cpy = my + (cy - my) * 0.16;
      const edgeProgress = clamp(prog * k - i * 0.45, 0.2, 1);

      const isCollisionEdge = stepIdx >= 2 && !orb.realizable && i === 1;
      const col = isCollisionEdge ? pal.red : hoverTag === 'equal' ? pal.gold : pal.blue;

      roughCurvedArrow(ctx, x1, y1, cpx, cpy, x2, y2, {
        stroke: col,
        lw: isCollisionEdge ? 2.6 : 2.0,
        headSize: 8,
        progress: stepIdx === 0 ? edgeProgress : 1,
        seed: 29240 + i * 19,
      });

      const outDx = mx - cx;
      const outDy = my - cy;
      const outLen = Math.hypot(outDx, outDy) || 1;
      const lx = mx + (outDx / outLen) * (k === 2 ? 32 : 24);
      const ly = my + (outDy / outLen) * (k === 2 ? 32 : 24) + (k === 2 ? (i === 0 ? -12 : 12) : 0);
      const signLabel = orb.realizable
        ? (i === 0 ? `+${d}` : `−${d}`)
        : stepIdx === 0
          ? `|Δ|=${d}`
          : i === 0
            ? `+${d}`
            : i === 1
              ? `−${d}`
              : `±${d}`;
      handLabel(ctx, signLabel, lx, ly, {
        size: 13,
        color: isCollisionEdge ? pal.red : pal.gold,
        halo: pal.halo,
      });
    }

    // Orbit nodes a_1..a_k
    for (let i = 0; i < k; i++) {
      const [nx, ny] = nodeXY(i);
      const collides = stepIdx >= 2 && !orb.realizable && (i === 0 || i === 2);
      roughCircle(ctx, nx, ny, 19, {
        fill: collides ? pal.redSoft : i === 0 ? pal.goldSoft : pal.cardBg,
        stroke: collides ? pal.red : i === 0 ? pal.gold : pal.blue,
        lw: collides ? 2.6 : 2,
        seed: 29300 + i * 17,
      });
      handLabel(ctx, `a${i + 1}`, nx, ny, {
        size: 15,
        color: collides ? pal.red : pal.ink,
      });
    }

    handLabel(
      ctx,
      orb.realizable ? `Valid 2-cycle` : `|Δ₁| = |Δ₂| = … = ${d}`,
      cx,
      cy,
      {
        size: 14,
        color: orb.realizable ? pal.green : pal.gold,
        halo: pal.halo,
      },
    );

    // Lower region: Number-line walk / contradiction strip
    const bandTop = topSpace + ringH + 14;
    const bandX = layout.leftX + 18;
    const bandW = layout.leftW - 36;
    roughRoundRect(ctx, bandX, bandTop, bandW, lowerBandH - 6, 12, {
      fill: pal.cardBg,
      stroke: stepIdx >= 2 ? (orb.realizable ? pal.green : pal.red) : pal.cardBorder,
      lw: stepIdx >= 2 ? 2 : 1.3,
      seed: 29400,
    });

    const lineY = bandTop + 56;
    const lx0 = bandX + 44;
    const lx1 = bandX + bandW - 44;
    roughLine(ctx, lx0, lineY, lx1, lineY, { stroke: pal.muted, lw: 1.5, seed: 29420 });

    const maxStepsOnLine = Math.max(2, k);
    const valToX = (val: number) => {
      const frac = clamp((val - 1) / (maxStepsOnLine * d), 0, 1);
      return lx0 + frac * (lx1 - lx0);
    };

    // Draw step 1's monotonic drift vs step 2's forced +d/-d flip
    const a1Val = 1;
    const a2Val = 1 + d;
    if (stepIdx === 1 && !orb.realizable) {
      // Unflipped monotonic climb fails to return to 0!
      for (let i = 0; i < k - 1; i++) {
        const pxA = valToX(orb.monotonicVertices[i]);
        const pxB = valToX(orb.monotonicVertices[i + 1]);
        roughArrow(ctx, pxA, lineY - 12, pxB, lineY - 12, {
          stroke: pal.violet,
          lw: 2,
          headSize: 7,
          seed: 29450 + i,
        });
      }
      const xEnd = valToX(orb.monotonicVertices[k - 1]);
      roughCurvedArrow(ctx, xEnd, lineY + 6, (lx0 + xEnd) / 2, lineY + 34, lx0, lineY + 6, {
        stroke: pal.red,
        lw: 2,
        dash: [4, 4],
        seed: 29490,
      });
      handLabel(ctx, `No flip: sum = +${orb.telescopingGap} ≠ 0!`, layout.leftCx, bandTop + 18, {
        size: 14,
        color: pal.red,
      });
    } else {
      const xA1 = valToX(a1Val);
      const xA2 = valToX(a2Val);
      roughCurvedArrow(ctx, xA1, lineY - 4, (xA1 + xA2) / 2, lineY - 30, xA2, lineY - 4, {
        stroke: pal.blue,
        lw: 2.3,
        headSize: 8,
        progress: prog,
        seed: 29510,
      });
      handLabel(ctx, `+${d}`, (xA1 + xA2) / 2, lineY - 31, { size: 13, color: pal.blue });

      roughCurvedArrow(ctx, xA2, lineY + 5, (xA1 + xA2) / 2, lineY + 31, xA1, lineY + 5, {
        stroke: orb.realizable ? pal.green : pal.red,
        lw: 2.4,
        headSize: 8,
        progress: prog,
        seed: 29520,
      });
      handLabel(ctx, `−${d}`, (xA1 + xA2) / 2, lineY + 33, {
        size: 13,
        color: orb.realizable ? pal.green : pal.red,
      });

      dotPoint(ctx, xA1, lineY, 5.5, orb.realizable ? pal.green : pal.red);
      dotPoint(ctx, xA2, lineY, 5, pal.blue);
      handLabel(
        ctx,
        orb.realizable ? `a₁ = a₃` : `a₁ = a₃ COLLISION!`,
        xA1 + 8,
        bandTop + 18,
        { size: 13, color: orb.realizable ? pal.green : pal.red },
      );
      handLabel(ctx, `a₂ = ${a2Val}`, xA2, lineY + 20, { size: 12, color: pal.muted });
    }

    const summary: SummaryLine[] = [
      { text: `Cycle k = ${k},  step size d = ${d}`, color: pal.blue, size: 19, tag: 'chain' },
      { text: `|a₂−a₁| = |a₃−a₂| = … = ${d}`, color: pal.gold, size: 18, tag: 'equal' },
      {
        text: `No sign flip ⇒ sum = +${orb.telescopingGap} ≠ 0`,
        color: pal.violet,
        size: 16,
        divider: true,
        tag: 'flip',
      },
      {
        text: `Adjacent flip (+${d}, −${d}) ⇒ a₃ = a₁`,
        color: orb.realizable ? pal.green : pal.red,
        size: 17,
        tag: 'collision',
      },
      {
        text: orb.realizable
          ? `✓ k = 2 OK: P(X) = ${orb.realizingSum} − X swaps (1, ${1 + d})`
          : `✗ a₃ = a₁ breaks distinctness for k = ${k} ≥ 3!`,
        color: orb.realizable ? pal.green : pal.red,
        size: 17,
        divider: true,
        tag: 'verdict',
        highlight: stepIdx === 2 ? (orb.realizable ? pal.green : pal.red) : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'POLY ORBIT CYCLE ≤ 2',
      summary,
      hoverTag,
      29900,
    );
  },
};
