import { clamp, easeOutCubic } from '../../engine/math/core';
import { computePolyDivOrbit } from '../../engine/math/models/ch10';
import {
  circleOrbitPoint,
  computeStageBox,
  drawModularWheel,
  drawPillBar,
} from '../../engine/canvasUi';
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
const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sub = (n: number) => String(n).replace(/\d/g, (d) => SUBS[Number(d)]);
const sup = (n: number) => String(n).replace(/\d/g, (d) => SUPS[Number(d)]);

export const polyDivOrbitProof: ProofModule = {
  id: 'poly-div-orbit',
  chapter: 10,
  badge: 'Thm 10.5',
  title: 'Cycle Length ≤ 2 for Poly Orbits',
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
          { text: `∑ᵢ₌₁${sup(k)} (aᵢ₊₁ − aᵢ) = 0`, tag: 'flip', tone: 'violet' },
          { text: `No flip gives ${k}·${d} = ${k * d} ≠ 0 ⇒ signs must flip`, tag: 'flip', tone: 'gold' },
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
            : { text: `(+${d}) then (−${d}) forces a₃ = a₁ · contradicts distinct k = ${k}`, tag: 'collision', tone: 'red' },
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

    const compactBar = layout.leftW < 470;
    const kPills = [2, 3, 4, 5];
    const dPills = [1, 2, 3];

    const kBar = drawPillBar(
      ctx,
      pal,
      layout,
      kPills.map((kv) => ({
        id: `poly-k-${kv}`,
        label: `k=${kv} ${kv <= 2 ? '✓' : '✗'}`,
        active: k === kv,
        tone: (kv <= 2 ? 'green' : 'red') as 'green' | 'red',
        onClick: () => setParam?.(kv),
      })),
      registerRegion,
      {
        pillW: compactBar ? 54 : 68,
        gap: 6,
        fontSize: compactBar ? 11 : 12,
        centerX: compactBar ? layout.leftCx : layout.leftCx - 90,
        seedBase: 29010,
        seedStep: 13,
      }
    );

    const dBar = drawPillBar(
      ctx,
      pal,
      layout,
      dPills.map((dv) => ({
        id: `poly-d-${dv}`,
        label: `d=${dv}`,
        active: d === dv,
        tone: 'gold' as const,
        onClick: () => setExtra?.('d', dv),
      })),
      registerRegion,
      {
        y: compactBar ? kBar.bottomY + 6 : kBar.y,
        pillW: 48,
        gap: 6,
        fontSize: compactBar ? 11 : 12,
        centerX: compactBar ? layout.leftCx : layout.leftCx + 135,
        seedBase: 29110,
      }
    );

    const topSpace = dBar.bottomY + 14;
    const lowerBandH = 112;
    const stage = computeStageBox(layout, {
      topY: topSpace,
      bottomPad: lowerBandH + 18,
    });
    const cx = stage.cx;
    const cy = stage.cy;
    const ringH = stage.h;
    const R = Math.min(layout.leftW * 0.28, ringH * 0.4, 96);

    const nodeXY = (idx: number): [number, number] => circleOrbitPoint(cx, cy, R, idx, k);

    roughCircle(ctx, cx, cy, R, {
      stroke: hoverTag === 'chain' ? pal.blue : pal.ghost,
      lw: 1.5,
      dash: [6, 5],
      seed: 29200,
    });

    const nodeR = 19;

    // Directed orbit edges around the circle (trimmed cleanly to circle rims)
    for (let i = 0; i < k; i++) {
      const [x1, y1] = nodeXY(i);
      const [x2, y2] = nodeXY((i + 1) % k);
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const cpx = k === 2 ? mx + (i === 0 ? 36 : -36) : mx + (cx - mx) * 0.16;
      const cpy = k === 2 ? my : my + (cy - my) * 0.16;
      const edgeProgress = clamp(prog * k - i * 0.45, 0.2, 1);

      const d1 = Math.hypot(cpx - x1, cpy - y1) || 1;
      const d2 = Math.hypot(cpx - x2, cpy - y2) || 1;
      const sx1 = x1 + ((cpx - x1) / d1) * (nodeR + 2);
      const sy1 = y1 + ((cpy - y1) / d1) * (nodeR + 2);
      const sx2 = x2 + ((cpx - x2) / d2) * (nodeR + 4);
      const sy2 = y2 + ((cpy - y2) / d2) * (nodeR + 4);

      const isCollisionEdge = stepIdx >= 2 && !orb.realizable && i === 1;
      const col = isCollisionEdge ? pal.red : hoverTag === 'equal' ? pal.gold : pal.blue;

      roughCurvedArrow(ctx, sx1, sy1, cpx, cpy, sx2, sy2, {
        stroke: col,
        lw: isCollisionEdge ? 2.6 : 2.0,
        headSize: 8,
        progress: stepIdx === 0 ? edgeProgress : 1,
        seed: 29240 + i * 19,
      });

      const outDx = mx - cx;
      const outDy = my - cy;
      const outLen = Math.hypot(outDx, outDy) || 1;
      const lx = k === 2 ? cpx + (i === 0 ? 22 : -22) : mx + (outDx / outLen) * 24;
      const ly = k === 2 ? cpy : my + (outDy / outLen) * 24;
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

    // Paint opaque backing discs before tinted node circles so ring/edge strokes never bleed through text
    for (let i = 0; i < k; i++) {
      const [nx, ny] = nodeXY(i);
      dotPoint(ctx, nx, ny, nodeR, pal.bg);
    }

    // Orbit nodes a₁..aₖ
    drawModularWheel(
      ctx,
      pal,
      Array.from({ length: k }, (_, i) => {
        const collides = stepIdx >= 2 && !orb.realizable && (i === 0 || i === 2);
        return {
          id: `poly-node-${i}`,
          slot: i,
          label: `a${sub(i + 1)}`,
          fill: collides ? pal.redSoft : i === 0 ? pal.goldSoft : pal.cardBg,
          stroke: collides ? pal.red : i === 0 ? pal.gold : pal.blue,
          labelColor: collides ? pal.red : pal.ink,
          lw: collides ? 2.6 : 2,
        };
      }),
      registerRegion,
      {
        cx,
        cy,
        radius: R,
        slotCount: k,
        showRing: false,
        nodeRadius: nodeR,
        fontSize: 15,
        seedBase: 29200,
      }
    );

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
      handLabel(ctx, `No flip: sum = +${orb.telescopingGap} ≠ 0`, layout.leftCx, bandTop + 18, {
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
        orb.realizable ? `a₃ = a₁ (2-cycle)` : `a₁ = a₃ COLLISION`,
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
          : `✗ a₃ = a₁ breaks distinctness for k = ${k} ≥ 3`,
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
