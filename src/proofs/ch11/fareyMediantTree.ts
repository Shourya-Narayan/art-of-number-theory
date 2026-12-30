import { clamp, easeOutCubic } from '../../engine/math/core';
import { gcd } from '../../engine/math/numberTheory';
import { computeStageBox, drawPillBar } from '../../engine/canvasUi';
import {
  dotPoint,
  drawSummaryCard,
  hachurePolygon,
  handLabel,
  roughLine,
  roughPolygon,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 11: Thm 11.20: Farey Sequences, Unimodular Neighbors & Mediants
// =========================================================================
interface Frac {
  a: number;
  b: number;
}

function buildFarey(n: number): Frac[] {
  const out: Frac[] = [];
  for (let b = 1; b <= n; b++) {
    for (let a = 0; a <= b; a++) {
      if (gcd(a, b) === 1) out.push({ a, b });
    }
  }
  out.sort((u, v) => u.a * v.b - v.a * u.b);
  return out;
}

const ORDER_OPTIONS = [2, 3, 4, 5, 6] as const;
const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const sub = (n: number) => String(n).replace(/\d/g, (d) => SUBS[Number(d)]);

export const fareyMediantTreeProof: ProofModule = {
  id: 'farey-mediant-tree',
  chapter: 11,
  badge: 'Thm 11.20',
  title: 'Farey Unimodular Mediant Fan',
  stage: 'Thm',
  hint: 'Pick order n and step Farey pairs',
  slider: {
    label: 'Farey order n',
    min: 2,
    max: 6,
    step: 1,
    defaultValue: 4,
    formatValue: (v) => {
      const n = clamp(Math.round(v), 2, 6);
      return `ℱ${sub(n)} (${buildFarey(n).length} fractions)`;
    },
  },
  defaultExtra: { pairIdx: 2 },
  steps: [
    {
      label: '1 · Unimodular Neighbors bc − ad = 1',
      duration: 2400,
      chips: (param, st) => {
        const n = clamp(Math.round(param), 2, 6);
        const seq = buildFarey(n);
        const pIdx = clamp(Math.round(st.pairIdx ?? 2), 0, seq.length - 2);
        const L = seq[pIdx];
        const R = seq[pIdx + 1];
        return [
          { text: `${L.a}/${L.b} < ${R.a}/${R.b} in ℱ${sub(n)}`, tag: 'thm-11.20-ind', tone: 'blue' },
          { text: `${L.b}·${R.a} − ${L.a}·${R.b} = 1,  ${L.b}+${R.b} = ${L.b + R.b} > ${n}`, tag: 'thm-11.20-ind', tone: 'gold' },
        ];
      },
    },
    {
      label: '2 · Mediant Vector & Area 1/2 Triangle',
      duration: 2500,
      chips: (param, st) => {
        const n = clamp(Math.round(param), 2, 6);
        const seq = buildFarey(n);
        const pIdx = clamp(Math.round(st.pairIdx ?? 2), 0, seq.length - 2);
        const L = seq[pIdx];
        const R = seq[pIdx + 1];
        return [
          { text: `Mediant = ${L.a + R.a}/${L.b + R.b} (reduced)`, tag: 'thm-11.20-med', tone: 'green' },
          { text: `Area Δ = 1/2 · |bc − ad| = 1/2`, tag: 'thm-11.20-med', tone: 'violet' },
        ];
      },
    },
    {
      label: '3 · Sharp Approximation 1/(b(n+1))',
      duration: 2500,
      chips: (param, st) => {
        const n = clamp(Math.round(param), 2, 6);
        const seq = buildFarey(n);
        const pIdx = clamp(Math.round(st.pairIdx ?? 2), 0, seq.length - 2);
        const L = seq[pIdx];
        const R = seq[pIdx + 1];
        const sumD = L.b + R.b;
        return [
          {
            text: `Left half 1/(${L.b}·${sumD}) = 1/${L.b * sumD},  Right half 1/(${R.b}·${sumD}) = 1/${R.b * sumD}`,
            tag: 'thm-11.20-approx',
            tone: 'violet',
          },
          {
            text:
              sumD === n + 1
                ? `Sharp bound: b + d = n + 1 = ${n + 1}`
                : `Strict bound: b + d = ${sumD} > n + 1 = ${n + 1}`,
            tag: 'thm-11.20-approx',
            tone: 'blue',
          },
        ];
      },
    },
    {
      label: '4 · Exact Size |ℱₙ| = 1 + ∑ φ(k)',
      duration: 2600,
      isResult: true,
      chips: (param) => {
        const n = clamp(Math.round(param), 2, 6);
        const seq = buildFarey(n);
        return [
          { text: `|ℱ${sub(n)}| = ${seq.length},  |ℱ${sub(n + 1)}| = ${buildFarey(n + 1).length}`, tag: 'thm-11.20-ex', tone: 'gold' },
          { text: `Unimodular Fan`, tag: 'thm-11.20-ex', tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const n = clamp(Math.round(param), 2, 6);
    const seq = buildFarey(n);
    const maxPair = seq.length - 2;
    const pairIdx = clamp(Math.round(extra.pairIdx ?? Math.min(2, maxPair)), 0, maxPair);
    const L = seq[pairIdx];
    const R = seq[pairIdx + 1];
    const M: Frac = { a: L.a + R.a, b: L.b + R.b };
    const prog = easeOutCubic(t);

    // Top row: Farey order pills + prev/next pair steppers
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      [
        ...ORDER_OPTIONS.map((ord) => ({
          id: `farey-ord-${ord}`,
          label: `ℱ${sub(ord)}`,
          active: n === ord,
          tone: 'blue' as const,
          onClick: () => {
            setParam?.(ord);
            setExtra?.('pairIdx', Math.min(pairIdx, buildFarey(ord).length - 2));
          },
        })),
        {
          id: 'farey-prev-pair',
          label: '◀ Pair',
          active: false,
          tone: 'gold' as const,
          onClick: () => setExtra?.('pairIdx', (pairIdx + maxPair) % (maxPair + 1)),
        },
        {
          id: 'farey-next-pair',
          label: 'Pair ▶',
          active: false,
          tone: 'gold' as const,
          onClick: () => setExtra?.('pairIdx', (pairIdx + 1) % (maxPair + 1)),
        },
      ],
      registerRegion,
      { pillW: 62, gap: 5, fontSize: 11, seedBase: 112010 }
    );

    const numLineH = 74;
    const stage = computeStageBox(layout, {
      topY: pillBot + 14,
      bottomPad: numLineH + 18,
      sidePad: 34,
      maxW: 440,
    });

    // Lattice fan in Z^2: x = denominator (0..maxDen), y = numerator (0..maxNum)
    const maxDen = Math.max(n + 2, M.b);
    const maxNum = Math.max(n + 1, M.a + 1);
    const toX = (x: number) => stage.x + (x / maxDen) * stage.w;
    const toY = (y: number) => stage.bottom - (y / maxNum) * stage.h;

    // Lattice dots (0 <= y <= x <= maxDen)
    for (let x = 0; x <= maxDen; x++) {
      for (let y = 0; y <= Math.min(x, maxNum); y++) {
        dotPoint(ctx, toX(x), toY(y), 2.1, pal.ghost);
      }
    }

    // Axes
    const [ox, oy] = [toX(0), toY(0)];
    roughLine(ctx, ox, oy, stage.right, oy, { stroke: pal.muted, lw: 1.4, seed: 112100, doubleStroke: false });
    roughLine(ctx, ox, oy, ox, stage.y, { stroke: pal.muted, lw: 1.4, seed: 112110, doubleStroke: false });
    handLabel(ctx, 'denom b', stage.right - 26, oy - 12, { size: 11, color: pal.muted });
    handLabel(ctx, 'numer a', ox + 22, stage.y + 8, { size: 11, color: pal.muted });

    // Subtle rays for all fractions in F_n
    for (const f of seq) {
      const [fx, fy] = [toX(f.b), toY(f.a)];
      roughLine(ctx, ox, oy, fx, fy, {
        stroke: pal.ghost,
        lw: 1.1,
        alpha: 0.55,
        seed: 112200 + f.a * 17 + f.b * 31,
        doubleStroke: false,
      });
    }

    // Active unimodular triangle ((0,0), (b,a), (d,c))
    const ptO: [number, number] = [ox, oy];
    const ptL: [number, number] = [toX(L.b), toY(L.a)];
    const ptR: [number, number] = [toX(R.b), toY(R.a)];
    const ptM: [number, number] = [toX(M.b), toY(M.a)];

    roughPolygon(ctx, [ptO, ptL, ptR], {
      fill: pal.blueSoft,
      stroke: hoverTag === 'thm-11.20-ind' ? pal.gold : pal.blue,
      lw: 2.3,
      alpha: 0.85,
      seed: 112300,
    });
    hachurePolygon(ctx, [ptO, ptL, ptR], {
      stroke: pal.blue,
      gap: 9,
      alpha: 0.25,
      seed: 112310,
    });

    // Step 1+: Mediant vector (b+d, a+c) completing the unimodular parallelogram
    if (stepIdx >= 1) {
      const mx = ox + (ptM[0] - ox) * prog;
      const my = oy + (ptM[1] - oy) * prog;
      roughLine(ctx, ptL[0], ptL[1], ptL[0] + (ptM[0] - ptL[0]) * prog, ptL[1] + (ptM[1] - ptL[1]) * prog, {
        stroke: pal.green,
        lw: 1.8,
        dash: [5, 4],
        seed: 112330,
      });
      roughLine(ctx, ptR[0], ptR[1], ptR[0] + (ptM[0] - ptR[0]) * prog, ptR[1] + (ptM[1] - ptR[1]) * prog, {
        stroke: pal.green,
        lw: 1.8,
        dash: [5, 4],
        seed: 112340,
      });
      roughLine(ctx, ox, oy, mx, my, {
        stroke: pal.green,
        lw: 2.6,
        seed: 112350,
      });
      dotPoint(ctx, mx, my, 6, pal.green, pal.bg, 2);
      handLabel(ctx, `(${M.b},${M.a}) → ${M.a}/${M.b}`, mx, my - 14, {
        size: 12,
        color: pal.green,
        halo: pal.halo,
      });
    }

    dotPoint(ctx, ptL[0], ptL[1], 5.5, pal.blue, pal.bg, 2);
    dotPoint(ctx, ptR[0], ptR[1], 5.5, pal.violet, pal.bg, 2);
    handLabel(ctx, `${L.a}/${L.b}`, ptL[0] + 14, ptL[1] + 10, { size: 12, color: pal.blue, halo: pal.halo });
    handLabel(ctx, `${R.a}/${R.b}`, ptR[0] - 14, ptR[1] - 10, { size: 12, color: pal.violet, halo: pal.halo });

    // Lower number-line strip [0, 1] showing F_n and the mediant split
    const boxX = layout.leftX + 16;
    const boxW = layout.leftW - 32;
    const boxY = stage.bottom + 14;
    roughRoundRect(ctx, boxX, boxY, boxW, numLineH - 4, 11, {
      fill: pal.cardBg,
      stroke: stepIdx >= 2 ? pal.violet : pal.blue,
      lw: 1.5,
      seed: 112600,
    });

    const lineX1 = boxX + 20;
    const lineX2 = boxX + boxW - 20;
    const lineY = boxY + 36;
    const mapFrac = (f: Frac) => lineX1 + (f.a / f.b) * (lineX2 - lineX1);

    roughLine(ctx, lineX1, lineY, lineX2, lineY, { stroke: pal.muted, lw: 2, seed: 112620, doubleStroke: false });

    // Highlight active Farey interval [L, R]
    const lx = mapFrac(L);
    const rx = mapFrac(R);
    const mxLine = mapFrac(M);
    roughLine(ctx, lx, lineY, rx, lineY, { stroke: pal.gold, lw: 5, alpha: 0.7, seed: 112630, doubleStroke: false });

    for (const f of seq) {
      const fx = mapFrac(f);
      const isEnd = (f.a === L.a && f.b === L.b) || (f.a === R.a && f.b === R.b);
      roughLine(ctx, fx, lineY - (isEnd ? 8 : 5), fx, lineY + (isEnd ? 8 : 5), {
        stroke: isEnd ? pal.blue : pal.muted,
        lw: isEnd ? 2.4 : 1.3,
        seed: 112640 + f.a * 11 + f.b * 7,
        doubleStroke: false,
      });
    }

    if (stepIdx >= 1) {
      dotPoint(ctx, mxLine, lineY, 5, pal.green, pal.bg, 1.8);
    }

    handLabel(
      ctx,
      `Interval [${L.a}/${L.b}, ${R.a}/${R.b}]  ·  Mediant ${M.a}/${M.b} enters at ℱ${sub(M.b)}  (gap = 1/${L.b * R.b})`,
      layout.leftCx,
      boxY + 15,
      { size: 12, color: pal.ink }
    );
    const isSharpBound = M.b === n + 1;
    handLabel(
      ctx,
      stepIdx >= 2
        ? isSharpBound
          ? `Split at ${M.a}/${M.b}: left 1/${L.b * M.b} = 1/(${L.b}·${n + 1}), right 1/${R.b * M.b} = 1/(${R.b}·${n + 1}) (sharp: b+d = n+1)`
          : `Split at ${M.a}/${M.b}: left 1/${L.b * M.b} < 1/(${L.b}·${n + 1}), right 1/${R.b * M.b} < 1/(${R.b}·${n + 1}) (b+d = ${M.b} > ${n + 1})`
        : `|ℱ${sub(n)}| = ${seq.length} terms in [0, 1] · Use ◀ Pair / Pair ▶ to inspect every neighbor pair`,
      layout.leftCx,
      boxY + 57,
      { size: 11, color: stepIdx >= 2 ? pal.violet : pal.muted }
    );

    const summary: SummaryLine[] = [
      { text: `ℱ${sub(n)}: ${seq.length} reduced fractions`, color: pal.blue, size: 15, tag: 'thm-11.20-ex' },
      { text: `Pair: ${L.a}/${L.b} < ${R.a}/${R.b}`, color: pal.ink, size: 15, tag: 'thm-11.20-ind' },
      {
        text: `det = ${L.b}·${R.a} − ${L.a}·${R.b} = 1,  b+d = ${M.b} > ${n}`,
        color: pal.gold,
        size: 14,
        divider: true,
        tag: 'thm-11.20-ind',
      },
      { text: `Mediant: ${M.a}/${M.b} (Area Δ = 1/2)`, color: pal.green, size: 15, tag: 'thm-11.20-med' },
      {
        text: isSharpBound
          ? `Halves: 1/${L.b * M.b}, 1/${R.b * M.b} (b+d = n+1 = ${n + 1})`
          : `Halves: 1/${L.b * M.b}, 1/${R.b * M.b} (b+d = ${M.b} > ${n + 1})`,
        color: pal.violet,
        size: 14,
        divider: true,
        tag: 'thm-11.20-approx',
      },
      {
        text: `|ℱ${sub(n)}| = 1 + ∑ φ(k) = ${seq.length} ✓`,
        color: pal.green,
        size: 15,
        tag: 'thm-11.20-ex',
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
      'FAREY UNIMODULAR FAN',
      summary,
      hoverTag,
      112900
    );
  },
};
