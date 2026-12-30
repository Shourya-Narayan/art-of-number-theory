import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeWilsonPairs } from '../../engine/math/models/ch05';
import {
  circleOrbitPoint,
  computeStageBox,
  drawModularWheel,
  drawPillBar,
  type WheelNodeSpec,
} from '../../engine/canvasUi';
import {
  drawSummaryCard,
  handLabel,
  roughCircle,
  roughCurvedArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 5: Thm 5.4: Wilson's Inverse-Pairing Wheel
// =========================================================================
const WILSON_PRIMES = [5, 7, 11, 13, 17];

export const wilsonWheelProof: ProofModule = {
  id: 'wilson-wheel',
  chapter: 5,
  badge: 'Thm 5.4',
  title: "Wilson's Inverse-Pairing Wheel",
  stage: 'Thm',
  hint: 'Switch prime p (pills or slider) to watch every interior residue pair with its modular inverse',
  slider: {
    label: 'Prime p',
    min: 0,
    max: WILSON_PRIMES.length - 1,
    step: 1,
    defaultValue: 2,
    formatValue: (v) => `p = ${WILSON_PRIMES[clamp(Math.round(v), 0, WILSON_PRIMES.length - 1)]}`,
  },
  steps: [
    {
      label: '1 · Units (ℤ/pℤ)ˣ',
      duration: 2000,
      chips: (v) => [{ text: `{1, ..., ${WILSON_PRIMES[clamp(Math.round(v), 0, WILSON_PRIMES.length - 1)] - 1}}`, tag: 'wheel', tone: 'blue' }],
    },
    {
      label: '2 · Fixed Poles ±1',
      duration: 2200,
      chips: (v) => {
        const p = WILSON_PRIMES[clamp(Math.round(v), 0, WILSON_PRIMES.length - 1)];
        return [{ text: `a² ≡ 1 ⇒ a ∈ {1, ${p - 1}}`, tag: 'poles', tone: 'red' }];
      },
    },
    {
      label: '3 · Inverse Chords',
      duration: 2400,
      chips: () => [{ text: `a · a⁻¹ ≡ 1 (pair interior units)`, tag: 'pairs', tone: 'violet' }],
    },
    {
      label: '4 · (p−1)! ≡ −1',
      duration: 2600,
      isResult: true,
      chips: (v) => {
        const p = WILSON_PRIMES[clamp(Math.round(v), 0, WILSON_PRIMES.length - 1)];
        return [
          { text: `${p - 1}! ≡ −1 (mod ${p})`, tag: 'result', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const pIdx = clamp(Math.round(param), 0, WILSON_PRIMES.length - 1);
    const prime = WILSON_PRIMES[pIdx];
    const { pairs } = computeWilsonPairs(prime);
    const prog = easeOutCubic(t);

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      WILSON_PRIMES.map((pVal, idx) => ({
        id: `wilson-p-${pVal}`,
        label: `p = ${pVal}`,
        active: idx === pIdx,
        tone: 'blue' as const,
        onClick: () => setParam?.(idx),
      })),
      registerRegion,
      { pillW: 64, gap: 8, fontSize: 13, seedBase: 7010 }
    );

    const n = prime - 1;
    const stage = computeStageBox(layout, {
      topY: pillBot + 14,
      bottomPad: 36,
      sidePad: 16,
    });
    const cx = stage.cx;
    const cy = stage.cy;
    const R = Math.min(layout.leftW * 0.34, stage.h * 0.42, 168);

    roughCircle(ctx, cx, cy, R, {
      stroke: pal.ghost,
      lw: 1.5,
      dash: [6, 5],
      seed: 7100,
    });

    const slotOf = (a: number): number => {
      if (a === 1) return 0;
      if (a === prime - 1) return n / 2;
      if (a <= n / 2) return a - 1;
      return a;
    };
    const pos = (a: number): [number, number] => circleOrbitPoint(cx, cy, R, slotOf(a), n);

    const chordPalette = [pal.blue, pal.violet, pal.green, pal.gold, pal.accent, pal.blue, pal.violet];

    interface ChordLabelSpec {
      a: number;
      inv: number;
      x1: number;
      y1: number;
      cpx: number;
      cpy: number;
      x2: number;
      y2: number;
      col: string;
      idx: number;
    }
    const pendingLabels: ChordLabelSpec[] = [];

    if (stepIdx >= 2) {
      const pairSpot = hoverTag === 'pairs';
      const total = pairs.length;
      const animLimit = stepIdx === 2 ? prog * total : total;

      pairs.forEach(([a, inv], i) => {
        const localP = clamp(animLimit - i, 0, 1);
        if (localP <= 0.01) return;
        const [x1, y1] = pos(a);
        const [x2, y2] = pos(inv);
        const mx = (x1 + x2) * 0.5;
        const my = (y1 + y2) * 0.5;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const chordLen = Math.hypot(dx, dy) || 1;
        const pull = 0.24 + (i % 3) * 0.06;
        const bend = (i % 2 === 0 ? 1 : -1) * Math.min(34, chordLen * 0.14);
        const cpx = mx * (1 - pull) + cx * pull + (-dy / chordLen) * bend;
        const cpy = my * (1 - pull) + cy * pull + (dx / chordLen) * bend;
        const col = chordPalette[i % chordPalette.length];

        roughCurvedArrow(ctx, x1, y1, cpx, cpy, x2, y2, {
          stroke: col,
          lw: pairSpot ? 3.2 : 2.1,
          bothEnds: true,
          headSize: 7,
          progress: easeOutCubic(localP),
          alpha: hoverTag && !pairSpot && hoverTag !== 'result' ? 0.25 : 0.9,
          seed: 7300 + i * 47,
        });

        if (localP > 0.7) {
          pendingLabels.push({ a, inv, x1, y1, cpx, cpy, x2, y2, col, idx: i });
        }
      });
    }

    if (stepIdx >= 1) {
      const [x1, y1] = pos(1);
      const [x2, y2] = pos(prime - 1);
      const poleSpot = hoverTag === 'poles' || hoverTag === 'result';
      roughLine(ctx, x1, y1 + 14, x2, y2 - 14, {
        stroke: pal.red,
        lw: poleSpot ? 3.2 : 2.2,
        dash: [7, 5],
        alpha: (stepIdx === 1 ? prog : 1) * (hoverTag && !poleSpot ? 0.25 : 0.85),
        seed: 7550,
      });
    }

    // Draw crisp pill-backed chord labels on top of all chords and the pole line,
    // offset cleanly away from the chord curve, pole axis, wheel rim, and sibling pills.
    if (pendingLabels.length > 0) {
      const pairSpot = hoverTag === 'pairs';
      const labelAlpha = hoverTag && !pairSpot && hoverTag !== 'result' ? 0.3 : 0.96;
      const compact = R < 110 && prime >= 17;
      const fontSize = compact ? 10 : prime >= 17 || R < 118 ? 11.5 : 13.5;
      const pillH = Math.ceil(fontSize + (compact ? 5 : 7));
      const placedRects: Array<{ x: number; y: number; w: number; h: number }> = [];
      const uCandidates = [0.28, 0.72, 0.36, 0.64, 0.5, 0.2, 0.8];
      const normalOffsets = compact ? [11, -11, 18, -18, 25, -25, 0] : [13, -13, 21, -21, 0];

      for (const spec of pendingLabels) {
        const text = compact ? `${spec.a}·${spec.inv}≡1` : `${spec.a}·${spec.inv} ≡ 1`;
        const pillW = Math.max(compact ? 36 : 46, Math.min(86, Math.ceil(text.length * fontSize * 0.52) + (compact ? 8 : 12)));
        let bestX = (spec.x1 + spec.x2) * 0.5;
        let bestY = (spec.y1 + spec.y2) * 0.5;
        let bestCost = Infinity;

        for (const u of uCandidates) {
          const mu = 1 - u;
          const bx = mu * mu * spec.x1 + 2 * mu * u * spec.cpx + u * u * spec.x2;
          const by = mu * mu * spec.y1 + 2 * mu * u * spec.cpy + u * u * spec.y2;
          const tx = 2 * mu * (spec.cpx - spec.x1) + 2 * u * (spec.x2 - spec.cpx);
          const ty = 2 * mu * (spec.cpy - spec.y1) + 2 * u * (spec.y2 - spec.cpy);
          const tLen = Math.hypot(tx, ty) || 1;
          const nx = -ty / tLen;
          const ny = tx / tLen;

          for (const off of normalOffsets) {
            const lx = bx + nx * off;
            const ly = by + ny * off;
            const rx = lx - pillW / 2;
            const ry = ly - pillH / 2;

            let cost = off === 0 ? 110 : Math.abs(off) * 2.5 + Math.abs(u - 0.5) * 18;

            // Keep clear of the central red vertical pole line
            const poleClear = pillW / 2 + 7;
            if (Math.abs(lx - cx) < poleClear && Math.abs(ly - cy) < R - 14) {
              cost += (poleClear - Math.abs(lx - cx)) * 55;
            }

            // Keep away from the central intersection hub
            const centerDist = Math.hypot(lx - cx, ly - cy);
            if (centerDist < 26) {
              cost += (26 - centerDist) * 16;
            }

            // Keep cleanly inside the circle rim away from nodes
            const rimLimit = Math.max(24, R - 26);
            if (centerDist > rimLimit) {
              cost += (centerDist - rimLimit) * 40;
            }

            // Keep away from the chord's own endpoints
            const d1 = Math.hypot(lx - spec.x1, ly - spec.y1);
            const d2 = Math.hypot(lx - spec.x2, ly - spec.y2);
            if (d1 < 28) cost += (28 - d1) * 35;
            if (d2 < 28) cost += (28 - d2) * 35;

            // Prevent overlap with already-placed label pills
            for (const pr of placedRects) {
              const ox = Math.min(rx + pillW + 4, pr.x + pr.w + 4) - Math.max(rx - 4, pr.x - 4);
              const oy = Math.min(ry + pillH + 4, pr.y + pr.h + 4) - Math.max(ry - 4, pr.y - 4);
              if (ox > 0 && oy > 0) {
                cost += 12000 + ox * oy * 25;
              }
            }

            if (cost < bestCost) {
              bestCost = cost;
              bestX = lx;
              bestY = ly;
            }
          }
        }

        const rx = bestX - pillW / 2;
        const ry = bestY - pillH / 2;
        placedRects.push({ x: rx, y: ry, w: pillW, h: pillH });

        roughRoundRect(ctx, rx, ry, pillW, pillH, 6, {
          fill: pal.bg,
          stroke: spec.col,
          lw: 1.15,
          rough: 0.35,
          doubleStroke: false,
          alpha: labelAlpha,
          seed: 7400 + spec.idx * 31,
        });
        handLabel(ctx, text, bestX, bestY + 0.5, {
          size: fontSize,
          color: spec.col,
          alpha: labelAlpha,
        });
      }
    }

    const wheelNodes: WheelNodeSpec[] = [];
    for (let a = 1; a <= n; a++) {
      const isPole = a === 1 || a === prime - 1;
      const fill = isPole
        ? stepIdx >= 1
          ? pal.red
          : pal.blue
        : stepIdx >= 2
          ? pal.violet
          : pal.blue;
      wheelNodes.push({
        id: `wilson-node-${a}`,
        slot: slotOf(a),
        fill,
        stroke: pal.bg,
        radius: isPole ? 8 : 6,
        lw: 2,
        outerLabel: a === prime - 1 ? `${a} (−1)` : a === 1 ? `1 (+1)` : `${a}`,
        outerColor: isPole && stepIdx >= 1 ? pal.red : pal.ink,
        hoverTag: isPole ? 'poles' : 'pairs',
      });
    }
    drawModularWheel(ctx, pal, wheelNodes, registerRegion, {
      cx,
      cy,
      radius: R,
      slotCount: n,
      nodeStyle: 'dot',
      nodeRadius: 6,
      outerFontSize: 18,
      outerOffset: 24,
      showRing: false,
      seedBase: 7600,
    });

    if (stepIdx === 3) {
      handLabel(ctx, `${prime - 1}! ≡ −1 (mod ${prime})`, cx, cy + R + 42, {
        size: 22,
        color: pal.green,
        halo: pal.halo,
        alpha: prog,
      });
    }

    const pairLines: SummaryLine[] = pairs.slice(0, 4).map(([a, inv], i) => ({
      text: `${a} · ${inv} = ${a * inv} ≡ 1`,
      color: chordPalette[i % chordPalette.length],
      size: 19,
      tag: 'pairs',
    }));
    if (pairs.length > 4) {
      pairLines.push({
        text: `… (${pairs.length} inverse pairs)`,
        color: pal.muted,
        size: 17,
        tag: 'pairs',
      });
    }

    const summary: SummaryLine[] = [
      { text: `Prime p = ${prime}`, color: pal.blue, tag: 'wheel' },
      { text: `Fixed poles: 1, ${prime - 1} ≡ −1`, color: pal.red, tag: 'poles' },
      ...pairLines,
      {
        text: `${prime - 1}! ≡ 1 · (−1) ≡ −1`,
        color: pal.green,
        divider: true,
        tag: 'result',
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
      'WILSON PAIRING',
      summary,
      hoverTag,
      7900
    );
  },
};
