import { clamp, easeOutCubic } from '../../engine/math/core';
import { primeFactorization } from '../../engine/math/numberTheory';
import { computeMod30Wheel } from '../../engine/math/models/ch02';
import {
  dotPoint,
  drawSummaryCard,
  handLabel,
  roughCircle,
  roughLine,
  roughRoundRect,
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

function formatPrimeFactorExpr(val: number): string {
  const parts = primeFactorization(val);
  if (parts.length === 1 && parts[0].exp === 1) return `${val} (PRIME)`;
  return `${val} = ${parts.map((f) => (f.exp === 1 ? `${f.p}` : `${f.p}^${f.exp}`)).join('·')}`;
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
    const pillW = 118;
    const pillH = 24;
    const rowW = WHEEL_PRESETS.length * pillW + (WHEEL_PRESETS.length - 1) * 8;
    const pxStart = layout.leftCx - rowW / 2;
    const presetY = layout.safeTop + 2;
    WHEEL_PRESETS.forEach((pr, idx) => {
      const bx = pxStart + idx * (pillW + 8);
      const active = n === pr.n;
      roughRoundRect(ctx, bx, presetY, pillW, pillH, 8, {
        fill: active ? pal.blueSoft : pal.cardBg,
        stroke: active ? pal.blue : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 17020 + idx * 17,
      });
      handLabel(ctx, pr.label, bx + pillW / 2, presetY + pillH / 2, {
        size: 11.5,
        color: active ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `wheel-preset-${pr.n}`,
        x: bx,
        y: presetY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => {
          setParam?.(pr.n);
          setExtra?.('inspected', pr.n === 15 ? 49 : 0);
        },
      });
    });

    const hoverVal = hoverTag?.startsWith('slot-') ? Number(hoverTag.slice(5)) : 0;
    const pinnedVal = extra?.inspected ?? 0;
    const inspectedVal = hoverVal || pinnedVal;

    const cx = layout.leftCx;
    const cy = layout.leftCy + 10;
    const outerR = Math.min(layout.leftW * 0.34, layout.safeH * 0.37, 154);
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
    wheel.items.forEach((slot) => {
      const ang = -Math.PI / 2 + (slot.residue / 30) * Math.PI * 2;
      const ix = cx + Math.cos(ang) * innerR;
      const iy = cy + Math.sin(ang) * innerR;
      const ox = cx + Math.cos(ang) * outerR;
      const oy = cy + Math.sin(ang) * outerR;
      const lx = cx + Math.cos(ang) * (outerR + 22);
      const ly = cy + Math.sin(ang) * (outerR + 22);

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

      ctx.save();
      ctx.globalAlpha = alpha;
      dotPoint(
        ctx,
        ox,
        oy,
        isInspected || (isSurv && stepIdx >= 2) ? 6.5 : 4,
        nodeCol,
        pal.bg,
        isInspected || (isSurv && stepIdx >= 2) ? 2 : 1.1
      );
      handLabel(ctx, `${slot.val}`, lx, ly, {
        size: isInspected || (isSurv && stepIdx >= 2) ? 17 : 12.5,
        color: nodeCol,
        halo: pal.halo,
      });
      ctx.restore();

      registerRegion({
        id: `slot-${slot.val}`,
        x: (ox + lx) / 2 - 14,
        y: (oy + ly) / 2 - 14,
        w: 28,
        h: 28,
        cursor: 'pointer',
        onClick: () => setExtra?.('inspected', pinnedVal === slot.val ? 0 : slot.val),
      });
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
      stepIdx < 3 ? `mod 30` : wheel.primeCount === 8 ? `MAX = 8!` : `≤ 8 max`;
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
        ? `${formatPrimeFactorExpr(inspectedSlot.val)} · coprime to 30, composite witness!`
        : inspectedSlot.isPrime
        ? `${inspectedSlot.val} is PRIME · survivor (mod 30 ≡ ${inspectedSlot.residue})`
        : `${formatPrimeFactorExpr(inspectedSlot.val)} · eliminated by ${inspectedSlot.status.replace('div', '')} | x`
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
      { text: `2 | x removed: −15 → 15`, color: pal.red, size: 18.5, tag: 'div2' },
      { text: `3 | x (odd): −5 → 10`, color: pal.gold, size: 18.5, tag: 'div3' },
      { text: `5 | x (coprime 6): −2 → 8`, color: pal.violet, size: 18.5, tag: 'div5' },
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
