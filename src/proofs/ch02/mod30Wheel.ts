import { clamp, easeOutCubic } from '../../engine/math/core';
import {
  circleOrbitPoint,
  computeStageBox,
  drawModularWheel,
  drawPillBar,
  type WheelNodeSpec,
} from '../../engine/canvasUi';
import { primeFactorization } from '../../engine/math/numberTheory';
import { computeMod30Wheel } from '../../engine/math/models/ch02';
import {
  drawSummaryCard,
  handLabel,
  roughCircle,
  roughLine,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 2: L2.9 (Fig 2.4 · ISI UGA 2024 Q11): Mod-30 Primorial Wheel Sieve
// =========================================================================
const WHEEL_PRESETS: Array<{ n: number; label: string }> = [
  { n: 1, label: 'n=1 (8/8 Prime)' },
  { n: 2, label: 'n=2 ({8..37})' },
  { n: 15, label: 'n=15 (49=7² fails)' },
];

const SUP_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const toSup = (n: number): string =>
  String(n)
    .split('')
    .map((ch) => SUP_DIGITS[Number(ch)] ?? ch)
    .join('');

function formatPrimeFactorExpr(val: number): string {
  const parts = primeFactorization(val);
  if (parts.length === 1 && parts[0].exp === 1) return `${val} (prime)`;
  return `${val} = ${parts.map((f) => (f.exp === 1 ? `${f.p}` : `${f.p}${toSup(f.exp)}`)).join('·')}`;
}

export const mod30WheelProof: ProofModule = {
  id: 'mod30-wheel',
  chapter: 2,
  badge: 'L2.9',
  title: 'Mod-30 Primorial Wheel Sieve',
  stage: 'L2',
  hint: 'Slide n ∈ [1..25], click a preset, or inspect any spoke around the wheel',
  slider: {
    label: 'Start n',
    min: 1,
    max: 25,
    step: 1,
    defaultValue: 1,
    formatValue: (v) => {
      const n = Math.round(v);
      return `n = ${n} · {${n + 6}..${n + 35}}`;
    },
  },
  defaultExtra: { inspected: 0 },
  steps: [
    {
      label: '1 · 30 Consecutive Slots',
      duration: 2300,
      chips: (val) => {
        const n = clamp(Math.round(val), 1, 25);
        return [
          { text: `S(${n}) = {${n + 6}, …, ${n + 35}}`, tag: 'wheel', tone: 'blue' },
          { text: `All x ≥ 7 > 5`, tag: 'wheel', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Sieve 2 | x and 3 | x',
      duration: 2600,
      chips: () => [
        { text: `−15 multiples of 2`, tag: 'div2', tone: 'red' },
        { text: `−5 odd multiples of 3`, tag: 'div3', tone: 'gold' },
        { text: `10 left (6k ± 1)`, tag: 'div3', tone: 'ink' },
      ],
    },
    {
      label: '3 · Sieve 5 | x → φ(30)=8',
      duration: 2600,
      chips: () => [
        { text: `−2 multiples of 5`, tag: 'div5', tone: 'violet' },
        { text: `φ(30) = 8 coprime spokes`, tag: 'surv', tone: 'blue' },
      ],
    },
    {
      label: '4 · Prime Survivors ≤ 8',
      duration: 2800,
      isResult: true,
      chips: (val) => {
        const w = computeMod30Wheel(clamp(Math.round(val), 1, 25));
        return [
          { text: `Primes in S(${w.n}): ${w.primeCount} / 8`, tag: 'prime', tone: 'green' },
          { text: w.n === 1 ? `Attains max = 8 ✓` : `Max = 8 at n = 1`, tag: 'prime', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const n = clamp(Math.round(param), 1, 25);
    const wheel = computeMod30Wheel(n);
    const prog = easeOutCubic(t);

    // Preset pills above wheel
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      WHEEL_PRESETS.map((pr) => ({
        id: `wheel-preset-${pr.n}`,
        label: pr.label,
        active: n === pr.n,
        tone: 'blue',
        onClick: () => {
          setParam?.(pr.n);
          setExtra?.('inspected', pr.n === 15 ? 49 : 0);
        },
      })),
      registerRegion,
      { y: layout.safeTop + 2, pillW: 118, pillH: 24, gap: 8, fontSize: 11.5, seedBase: 17020, seedStep: 17 }
    );

    const hoverVal = hoverTag?.startsWith('slot-') ? Number(hoverTag.slice(5)) : 0;
    const pinnedVal = extra?.inspected ?? 0;
    const inspectedVal = hoverVal || pinnedVal;

    const stage = computeStageBox(layout, {
      topY: pillBot + 22,
      bottomPad: 42,
      sidePad: 24,
    });
    const cx = stage.cx;
    const cy = stage.cy;
    const outerR = Math.max(40, Math.min(stage.w * 0.36, stage.h * 0.4, 154));
    const innerR = outerR * 0.32;

    // Outer & inner primorial rings
    roughCircle(ctx, cx, cy, outerR, {
      stroke: hoverTag === 'wheel' ? pal.blue : pal.ghost,
      lw: hoverTag === 'wheel' ? 2.6 : 1.5,
      dash: [5, 5],
      seed: 17100,
    });
    roughCircle(ctx, cx, cy, innerR, {
      fill: pal.cardBg,
      stroke: pal.cardBorder,
      lw: 1.8,
      seed: 17120,
    });

    let inspectedSlot = wheel.items.find((s) => s.val === inspectedVal);
    if (!inspectedSlot && inspectedVal > 0 && (inspectedVal < n + 6 || inspectedVal > n + 35)) {
      inspectedSlot = undefined;
    }

    // Plot all 30 spokes positioned by residue r = val % 30 around the 30-hour wheel
    const wheelNodes: WheelNodeSpec[] = wheel.items.map((slot) => {
      const [ix, iy] = circleOrbitPoint(cx, cy, innerR, slot.residue, 30);
      const [ox, oy] = circleOrbitPoint(cx, cy, outerR, slot.residue, 30);

      const elim2 = stepIdx >= 1 && slot.status === 'div2';
      const elim3 = stepIdx >= 1 && slot.status === 'div3';
      const elim5 = stepIdx >= 2 && slot.status === 'div5';
      const isElim = elim2 || elim3 || elim5;
      const isSurv = slot.coprime30;
      const isInspected = inspectedSlot?.val === slot.val;

      let spokeCol = pal.muted;
      let nodeCol = pal.ink;
      let lw = 1.4;
      let alpha = 0.85;

      if (elim2) {
        spokeCol = pal.red;
        nodeCol = pal.red;
        alpha = stepIdx === 1 ? 1 - 0.72 * prog : 0.24;
      } else if (elim3) {
        spokeCol = pal.gold;
        nodeCol = pal.gold;
        alpha = stepIdx === 1 ? 1 - 0.65 * prog : 0.3;
      } else if (elim5) {
        spokeCol = pal.violet;
        nodeCol = pal.violet;
        alpha = stepIdx === 2 ? 1 - 0.6 * prog : 0.34;
      } else if (stepIdx >= 2 && isSurv) {
        if (stepIdx >= 3) {
          spokeCol = slot.isPrime ? pal.green : pal.gold;
          nodeCol = slot.isPrime ? pal.green : pal.gold;
          lw = slot.isPrime ? 2.8 : 2.2;
          alpha = 1;
        } else {
          spokeCol = pal.blue;
          nodeCol = pal.blue;
          lw = 2.5;
          alpha = 1;
        }
      }

      if (hoverTag === 'div2') {
        alpha = slot.status === 'div2' ? 0.95 : 0.16;
      } else if (hoverTag === 'div3') {
        alpha = slot.status === 'div3' ? 0.95 : 0.16;
      } else if (hoverTag === 'div5') {
        alpha = slot.status === 'div5' ? 0.95 : 0.16;
      } else if (hoverTag === 'surv') {
        alpha = isSurv ? 1 : 0.15;
      } else if (hoverTag === 'prime') {
        alpha = slot.isPrime ? 1 : 0.15;
      } else if (inspectedSlot) {
        alpha = isInspected ? 1 : Math.min(alpha, 0.42);
      }

      if (isInspected) {
        lw = 3.2;
      }

      roughLine(ctx, ix, iy, ox, oy, {
        stroke: spokeCol,
        lw,
        dash: isElim && !isInspected ? [4, 4] : undefined,
        alpha,
        seed: 17200 + slot.residue * 19,
        doubleStroke: isInspected || (!isElim && isSurv && stepIdx >= 2),
      });

      const isProminent = isInspected || (isSurv && stepIdx >= 2);
      return {
        id: `slot-${slot.val}`,
        slot: slot.residue,
        fill: nodeCol,
        outerLabel: `${slot.val}`,
        outerColor: nodeCol,
        radius: isProminent ? 6.5 : 4,
        hitRadius: Math.min(14, Math.max(2, outerR * Math.sin(Math.PI / 30) * 0.96)),
        lw: isProminent ? 2 : 1.1,
        alpha,
        hoverTag: `slot-${slot.val}`,
        onClick: () => setExtra?.('inspected', pinnedVal === slot.val ? 0 : slot.val),
      };
    });

    drawModularWheel(ctx, pal, wheelNodes, registerRegion, {
      cx,
      cy,
      radius: outerR,
      slotCount: 30,
      nodeStyle: 'dot',
      showRing: false,
      outerFontSize: stage.w < 260 ? 10 : 12.5,
      outerOffset: stage.w < 260 ? 15 : 21,
      seedBase: 17250,
    });

    // Center hub readout
    const centerMain =
      stepIdx === 0
        ? `30 slots`
        : stepIdx === 1
        ? `10 left`
        : stepIdx === 2
        ? `φ(30)=8`
        : `${wheel.primeCount} primes`;
    const centerSub =
      stepIdx < 3 ? `mod 30` : wheel.primeCount === 8 ? `MAX = 8` : `≤ 8 max`;
    handLabel(ctx, centerMain, cx, cy - 8, {
      size: 19,
      color: stepIdx >= 3 ? pal.green : pal.blue,
      halo: pal.halo,
    });
    handLabel(ctx, centerSub, cx, cy + 13, {
      size: 13.5,
      color: pal.muted,
      font: 'ui',
    });

    // Spoke inspector footer bar
    const inspectText = inspectedSlot
      ? inspectedSlot.status === 'coprime-composite'
        ? `${formatPrimeFactorExpr(inspectedSlot.val)} · coprime to 30, composite witness`
        : inspectedSlot.isPrime
        ? `${inspectedSlot.val} is prime · survivor (mod 30 ≡ ${inspectedSlot.residue})`
        : `${formatPrimeFactorExpr(inspectedSlot.val)} · eliminated (divisible by ${inspectedSlot.status.replace('div', '')})`
      : `Click any number around the wheel to inspect its prime factors (${wheel.coprimeCount - wheel.primeCount} coprime composite${wheel.coprimeCount - wheel.primeCount === 1 ? '' : 's'} in S(${n}))`;
    const inspectCol = inspectedSlot
      ? inspectedSlot.isPrime
        ? pal.green
        : inspectedSlot.status === 'coprime-composite'
        ? pal.gold
        : pal.red
      : pal.muted;
    handLabel(ctx, inspectText, cx, cy + outerR + 40, {
      size: 13,
      color: inspectCol,
      halo: pal.halo,
    });

    const summary: SummaryLine[] = [
      { text: `Block S(${n}) = {${n + 6}..${n + 35}}`, color: pal.blue, tag: 'wheel' },
      { text: `Multiples of 2: −15 → 15`, color: pal.red, size: 17.5, tag: 'div2' },
      { text: `Odd mults of 3: −5 → 10`, color: pal.gold, size: 17.5, tag: 'div3' },
      { text: `Remaining mults of 5: −2 → 8`, color: pal.violet, size: 17.5, tag: 'div5' },
      {
        text: `8 spokes ≡ {1,7,11,13,17,19,23,29}`,
        color: pal.blue,
        size: 15.5,
        divider: true,
        tag: 'surv',
      },
      {
        text: `Primes (${wheel.primeCount}/8): ${wheel.primeSurvivors.join(',') || 'none'}`,
        color: pal.green,
        size: 16.5,
        divider: true,
        tag: 'prime',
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
      'MOD-30 PRIMORIAL SIEVE',
      summary,
      hoverTag,
      17900
    );
  },
};
