import { computeGridLayout, drawPillBar } from '../../engine/canvasUi';
import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeOffsetFloorDescent } from '../../engine/math/models/ch07';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCircle,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 7: L2.1 (Fig 7.7 · CMI 2017 B4): f(n) = n + ⌊√n⌋ Square Offset Descent
// =========================================================================
const DESCENT_STARTS = [15, 11, 22, 7, 31];

export const offsetFloorDescentProof: ProofModule = {
  id: 'offset-floor-descent',
  chapter: 7,
  badge: 'L2.1 · Fig 7.7',
  title: 'Iterated n + ⌊√n⌋ Square Descent',
  stage: 'L2',
  hint: 'Switch starting n₀ (try n₀ = 15 from CMI 2017 B4) to watch upper-half offset t shrink by 1 every two steps',
  slider: {
    label: 'Start n₀',
    min: 0,
    max: DESCENT_STARTS.length - 1,
    step: 1,
    defaultValue: 0, // n0 = 15 matching Fig 7.7
    formatValue: (v) => {
      const s = DESCENT_STARTS[clamp(Math.round(v), 0, DESCENT_STARTS.length - 1)];
      const des = computeOffsetFloorDescent(s);
      return `n₀ = ${s} → ${des.hitSquare} in ${des.stepsToSquare} steps`;
    },
  },
  steps: [
    {
      label: '1 · Split [k², k² + 2k] into halves',
      duration: 2100,
      chips: (v) => {
        const s = DESCENT_STARTS[clamp(Math.round(v), 0, DESCENT_STARTS.length - 1)];
        const k = Math.floor(Math.sqrt(s));
        return [{ text: `[${k * k + 1}, ${k * k + 2 * k}] = lower ⊔ upper`, tag: 'split', tone: 'blue' }];
      },
    },
    {
      label: '2 · Lower half jumps to upper',
      duration: 2300,
      chips: () => [{ text: `f(k² + r) = k² + k + r (upper offset t = r)`, tag: 'enter', tone: 'gold' }],
    },
    {
      label: '3 · Upper offset drops t ↦ t − 1',
      duration: 2500,
      chips: () => [{ text: `Every 2 steps: offset t strictly decreases by 1`, tag: 'mono', tone: 'red' }],
    },
    {
      label: '4 · Exact termination at (k + t)²',
      duration: 2600,
      isResult: true,
      chips: (v) => {
        const s = DESCENT_STARTS[clamp(Math.round(v), 0, DESCENT_STARTS.length - 1)];
        const des = computeOffsetFloorDescent(s);
        const root = Math.round(Math.sqrt(des.hitSquare));
        return [
          { text: `${des.nodes.map((nd) => nd.val).join(' → ')} = ${root}²`, tag: 'hit', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const pIdx = clamp(Math.round(param), 0, DESCENT_STARTS.length - 1);
    const startN = DESCENT_STARTS[pIdx];
    const des = computeOffsetFloorDescent(startN);
    const prog = easeOutCubic(t);

    // Preset pills at top
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      DESCENT_STARTS.map((sVal, idx) => ({
        id: `descent-start-${sVal}`,
        label: `n₀ = ${sVal}`,
        active: idx === pIdx,
        tone: 'blue',
        onClick: () => setParam?.(idx),
      })),
      registerRegion,
      { pillW: 72, gap: 8, fontSize: 13, seedBase: 34010 }
    );

    // Unique k-blocks spanned by the orbit
    const ks = Array.from(new Set(des.nodes.map((nd) => nd.k)));
    const grid = computeGridLayout(layout, ks.length, 2, {
      topY: pillBot + 16,
      bottomPad: 20,
      sidePad: 28,
      maxCellW: 233,
      maxCellH: 70,
      minCellH: 48,
      gapX: 14,
      gapY: 16,
    });
    const { gx: bandX, gy: topSpace, cellW: halfW, cellH: bandH, gapX, gapY } = grid;
    const bandStep = bandH + gapY;
    const labelSz = halfW < 120 ? 10 : 12;
    const circleR = Math.min(14, Math.max(11, bandH * 0.2));

    ks.forEach((kVal, ki) => {
      const y = topSpace + ki * bandStep;
      const sq = kVal * kVal;
      const hi = (kVal + 1) * (kVal + 1) - 1;
      const isFinalSq = ki === ks.length - 1;

      if (isFinalSq) {
        roughRoundRect(ctx, bandX, y, halfW, bandH, 9, {
          fill: stepIdx >= 3 ? pal.greenSoft : pal.cardBg,
          stroke: stepIdx >= 3 ? pal.green : pal.muted,
          lw: stepIdx >= 3 ? 2.6 : 1.5,
          doubleStroke: stepIdx >= 3,
          seed: 34200 + ki * 19,
        });
        handLabel(
          ctx,
          halfW < 120 ? `Hit ${sq} = ${kVal}² ✓` : `Hit Perfect Square ${sq} = ${kVal}² ✓`,
          bandX + halfW / 2,
          y + bandH / 2,
          {
            size: halfW < 120 ? 12 : 15,
            color: stepIdx >= 3 ? pal.green : pal.muted,
          }
        );
        return;
      }

      // Lower half band: k^2 + 1 .. k^2 + k
      roughRoundRect(ctx, bandX, y, halfW, bandH, 8, {
        fill: pal.blueSoft,
        stroke: hoverTag === 'split' || hoverTag === 'enter' ? pal.blue : pal.ghost,
        lw: 1.6,
        seed: 34300 + ki * 29,
      });
      handLabel(ctx, `Lower k=${kVal}: [${sq + 1}..${sq + kVal}]`, bandX + halfW / 2, y + 13, {
        size: labelSz,
        color: pal.blue,
      });

      // Upper half band: k^2 + k + 1 .. (k+1)^2 - 1
      const ux = bandX + halfW + gapX;
      roughRoundRect(ctx, ux, y, halfW, bandH, 8, {
        fill: pal.goldSoft,
        stroke: hoverTag === 'mono' || hoverTag === 'split' ? pal.gold : pal.ghost,
        lw: 1.6,
        seed: 34400 + ki * 31,
      });
      handLabel(ctx, `Upper k=${kVal}: [${sq + kVal + 1}..${hi}]`, ux + halfW / 2, y + 13, {
        size: labelSz,
        color: pal.gold,
      });
    });

    // Compute (x, y) for each orbit node inside its k-block half
    const kToIdx = new Map<number, number>();
    ks.forEach((kv, i) => kToIdx.set(kv, i));
    const nodePos = (nd: (typeof des.nodes)[number]): [number, number] => {
      const ki = kToIdx.get(nd.k) ?? 0;
      const boxY = topSpace + ki * bandStep;
      const y = boxY + Math.max(24 + circleR, bandH * 0.63);
      if (nd.zone === 'square') {
        return [bandX + halfW + 4, boxY + bandH * 0.48];
      }
      if (nd.zone === 'lower') {
        return [bandX + halfW * 0.5, y];
      }
      const ux = bandX + halfW + gapX;
      const frac = clamp(nd.offset / Math.max(1, nd.k), 0.16, 0.72);
      return [ux + halfW * frac, y];
    };

    const visSteps = stepIdx === 0 ? 1 : stepIdx === 1 ? Math.min(2, des.nodes.length) : stepIdx === 2 ? Math.max(2, Math.ceil(prog * (des.nodes.length - 1)) + 1) : des.nodes.length;

    // Edges between consecutive orbit nodes
    for (let i = 0; i < Math.min(visSteps - 1, des.nodes.length - 1); i++) {
      const a = des.nodes[i];
      const b = des.nodes[i + 1];
      const [x1, y1] = nodePos(a);
      const [x2, y2] = nodePos(b);
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy) || 1;
      const uxDir = dx / dist;
      const uyDir = dy / dist;
      const startPad = a.zone === 'square' ? 0 : circleR + 2;
      const endPad = b.zone === 'square' ? 0 : circleR + 4;
      const col = a.zone === 'upper' ? pal.red : pal.blue;
      roughArrow(ctx, x1 + uxDir * startPad, y1 + uyDir * startPad, x2 - uxDir * endPad, y2 - uyDir * endPad, {
        stroke: col,
        lw: hoverTag === 'mono' && a.zone === 'upper' ? 3 : 2.1,
        headSize: 7,
        alpha: 0.9,
        seed: 34600 + i * 23,
      });
    }

    // Orbit nodes
    for (let i = 0; i < visSteps; i++) {
      const nd = des.nodes[i];
      const [nx, ny] = nodePos(nd);
      if (nd.zone === 'square') continue;
      const col = nd.zone === 'upper' ? pal.red : pal.blue;
      roughCircle(ctx, nx, ny, circleR, {
        fill: pal.bg,
        stroke: col,
        lw: 2.2,
        seed: 34800 + i * 19,
      });
      handLabel(ctx, `${nd.val}`, nx, ny, { size: 13, color: pal.ink });
      if (nd.zone === 'upper') {
        const uxRight = bandX + halfW + gapX + halfW;
        const lblX = nx + circleR + 28 <= uxRight ? nx + circleR + 18 : nx - circleR - 18;
        handLabel(ctx, `t=${nd.offset}`, lblX, ny, { size: 11, color: pal.red, halo: pal.halo });
      }
    }

    const upperOffsets = des.nodes.filter((nd) => nd.zone === 'upper').map((nd) => `t=${nd.offset}`);
    const summary: SummaryLine[] = [
      { text: `Orbit start: n₀ = ${startN}`, color: pal.blue, tag: 'split' },
      {
        text: `Path: ${des.nodes.map((nd) => nd.val).join(' → ')}`,
        color: pal.ink,
        size: 16,
        divider: true,
        tag: 'hit',
      },
      {
        text: `Upper offsets drop: ${upperOffsets.length ? upperOffsets.join(' → ') : 'direct hit'} → 0`,
        color: pal.red,
        size: 17,
        tag: 'mono',
      },
      {
        text: `Hit square ${des.hitSquare} in ${des.stepsToSquare} steps ✓`,
        color: pal.green,
        size: 18,
        divider: true,
        tag: 'hit',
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
      'FLOOR-SQRT DESCENT',
      summary,
      hoverTag,
      34900
    );
  },
};
