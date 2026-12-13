import {
  clamp,
  computeMod30Wheel,
  computePadicTowers,
  easeOutCubic,
  gcd,
  lcm,
} from '../engine/mathUtils';
import {
  dotPoint,
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughCircle,
  roughLine,
  roughRoundRect,
} from '../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../types/proof';

// =========================================================================
// 3. Ch. 2: Thm 2.13: p-adic Bars & GCD/LCM ((600, 90) default)
// =========================================================================
const PADIC_PAIRS: Array<[number, number]> = [
  [600, 90],
  [360, 126],
  [420, 180],
  [504, 210],
  [252, 168],
];

export const sieveVennProof: ProofModule = {
  id: 'sieve-venn',
  chapter: 2,
  badge: 'Thm 2.13',
  title: 'p-adic Bars & GCD/LCM',
  stage: 'Thm',
  hint: 'Switch integer pair (a, b)',
  slider: {
    label: 'Pair (a, b)',
    min: 0,
    max: PADIC_PAIRS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => {
      const [a, b] = PADIC_PAIRS[clamp(Math.round(v), 0, PADIC_PAIRS.length - 1)];
      return `(${a}, ${b})`;
    },
  },
  steps: [
    {
      label: '1 · Prime Towers',
      duration: 2400,
      chips: (idx) => {
        const [a, b] = PADIC_PAIRS[clamp(Math.round(idx), 0, PADIC_PAIRS.length - 1)];
        return [
          { text: `a = ${a}`, tag: 'barA', tone: 'blue' },
          { text: `b = ${b}`, tag: 'barB', tone: 'violet' },
          { text: `v_p(n) = exp of p`, tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · min(v_p) = gcd',
      duration: 2500,
      chips: (idx) => {
        const [a, b] = PADIC_PAIRS[clamp(Math.round(idx), 0, PADIC_PAIRS.length - 1)];
        return [
          { text: `v_p(gcd) = min(v_p(a), v_p(b))`, tag: 'gcd', tone: 'green' },
          { text: `gcd = ${gcd(a, b)}`, tag: 'gcd', tone: 'green' },
        ];
      },
    },
    {
      label: '3 · max(v_p) = lcm',
      duration: 2500,
      chips: (idx) => {
        const [a, b] = PADIC_PAIRS[clamp(Math.round(idx), 0, PADIC_PAIRS.length - 1)];
        return [
          { text: `v_p(lcm) = max(v_p(a), v_p(b))`, tag: 'lcm', tone: 'gold' },
          { text: `lcm = ${lcm(a, b)}`, tag: 'lcm', tone: 'gold' },
        ];
      },
    },
    {
      label: '4 · min + max = sum',
      duration: 2800,
      isResult: true,
      chips: (idx) => {
        const [a, b] = PADIC_PAIRS[clamp(Math.round(idx), 0, PADIC_PAIRS.length - 1)];
        return [
          { text: `min + max = v_p(a) + v_p(b)`, tag: 'sum', tone: 'blue' },
          { text: `gcd·lcm = ${gcd(a, b)}·${lcm(a, b)} = ${a * b}`, tag: 'sum', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const pairIdx = clamp(Math.round(param), 0, PADIC_PAIRS.length - 1);
    const [a, b] = PADIC_PAIRS[pairIdx];
    const towers = computePadicTowers(a, b, [2, 3, 5, 7]);
    const gVal = gcd(a, b);
    const lVal = lcm(a, b);
    const p = easeOutCubic(t);

    const maxExp = Math.max(3, ...towers.map((tw) => Math.max(tw.va, tw.vb)));
    const chartW = Math.min(layout.leftW - 72, 500);
    const chartH = Math.min(layout.safeH - 120, 290);
    const baseX = layout.leftCx - chartW / 2 + 12;
    const baseY = layout.leftCy + chartH / 2 + 10;
    const unitH = chartH / (maxExp + 0.5);

    // Axes
    roughLine(ctx, baseX - 10, baseY, baseX + chartW + 10, baseY, {
      stroke: pal.ink,
      lw: 2.2,
      seed: 4100,
    });
    roughLine(ctx, baseX, baseY + 6, baseX, baseY - chartH - 12, {
      stroke: pal.ink,
      lw: 2,
      seed: 4105,
    });

    // Horizontal exponent grid lines
    for (let e = 1; e <= maxExp; e++) {
      const gy = baseY - e * unitH;
      roughLine(ctx, baseX, gy, baseX + chartW, gy, {
        stroke: pal.ghost,
        lw: 1.1,
        dash: [4, 5],
        seed: 4120 + e,
      });
      handLabel(ctx, `${e}`, baseX - 18, gy, {
        size: 17,
        color: pal.muted,
        align: 'right',
      });
    }
    handLabel(ctx, `v_p`, baseX - 18, baseY - chartH - 12, {
      size: 18,
      color: pal.muted,
      align: 'right',
    });

    const groupW = chartW / towers.length;
    const barW = Math.min(34, groupW * 0.32);

    towers.forEach((tw, idx) => {
      const gx = baseX + idx * groupW + groupW / 2;
      const ax = gx - barW - 3;
      const bx = gx + 3;
      const grow = stepIdx === 0 ? p : 1;

      const hA = tw.va * unitH * grow;
      const hB = tw.vb * unitH * grow;

      const dimA = Boolean(hoverTag && hoverTag !== 'barA' && hoverTag !== 'gcd' && hoverTag !== 'lcm' && hoverTag !== 'sum');
      const dimB = Boolean(hoverTag && hoverTag !== 'barB' && hoverTag !== 'gcd' && hoverTag !== 'lcm' && hoverTag !== 'sum');

      // Bar A
      if (hA > 1) {
        roughRoundRect(ctx, ax, baseY - hA, barW, hA, 4, {
          fill: pal.blueSoft,
          stroke: pal.blue,
          lw: hoverTag === 'barA' ? 3 : 2,
          alpha: dimA ? 0.3 : 1,
          seed: 4300 + idx * 29,
        });
        handLabel(ctx, `${tw.va}`, ax + barW / 2, baseY - hA - 13, {
          size: 18,
          color: pal.blue,
          halo: pal.halo,
        });
      }

      // Bar B
      if (hB > 1) {
        roughRoundRect(ctx, bx, baseY - hB, barW, hB, 4, {
          fill: pal.violetSoft,
          stroke: pal.violet,
          lw: hoverTag === 'barB' ? 3 : 2,
          alpha: dimB ? 0.3 : 1,
          seed: 4400 + idx * 29,
        });
        handLabel(ctx, `${tw.vb}`, bx + barW / 2, baseY - hB - 13, {
          size: 18,
          color: pal.violet,
          halo: pal.halo,
        });
      }

      // Step 1+: Hachured min(v_p) = gcd band across both towers
      if (stepIdx >= 1 && tw.minV > 0) {
        const minP = stepIdx === 1 ? p : 1;
        const mh = tw.minV * unitH * minP;
        const spotGcd = hoverTag === 'gcd' || hoverTag === 'sum';
        hachureRect(ctx, ax, baseY - mh, barW * 2 + 6, mh, {
          stroke: pal.green,
          gap: 7,
          alpha: spotGcd ? 0.55 : 0.36,
          seed: 4500 + idx * 31,
        });
        roughRoundRect(ctx, ax - 2, baseY - mh, barW * 2 + 10, mh, 4, {
          stroke: pal.green,
          lw: spotGcd ? 3.2 : 2.2,
          alpha: minP,
          seed: 4550 + idx * 31,
        });
      }

      // Step 2+: Outlined max(v_p) = lcm canopy
      if (stepIdx >= 2 && tw.maxV > 0) {
        const maxP = stepIdx === 2 ? p : 1;
        const maxH = tw.maxV * unitH * maxP;
        const spotLcm = hoverTag === 'lcm' || hoverTag === 'sum';
        roughRoundRect(ctx, ax - 6, baseY - maxH - 3, barW * 2 + 18, maxH + 3, 6, {
          stroke: pal.gold,
          lw: spotLcm ? 3.2 : 2.1,
          dash: [6, 5],
          alpha: maxP,
          seed: 4650 + idx * 37,
        });
      }

      // Prime label at bottom
      handLabel(ctx, `p = ${tw.p}`, gx, baseY + 24, {
        size: 21,
        color: pal.ink,
      });
      if (stepIdx >= 3) {
        handLabel(ctx, `${tw.minV}+${tw.maxV}=${tw.va + tw.vb}`, gx, baseY + 46, {
          size: 15,
          color: pal.green,
        });
      }
    });

    // Legend at top of diagram
    handLabel(ctx, `■ a = ${a}`, baseX + 52, layout.safeTop + 14, {
      size: 19,
      color: pal.blue,
      align: 'left',
    });
    handLabel(ctx, `■ b = ${b}`, baseX + 175, layout.safeTop + 14, {
      size: 19,
      color: pal.violet,
      align: 'left',
    });
    if (stepIdx >= 1) {
      handLabel(ctx, `▨ min = gcd`, baseX + 295, layout.safeTop + 14, {
        size: 19,
        color: pal.green,
        align: 'left',
      });
    }

    const fmtFactor = (fn: (tw: (typeof towers)[0]) => number) => {
      const parts = towers
        .filter((tw) => fn(tw) > 0)
        .map((tw) => (fn(tw) === 1 ? `${tw.p}` : `${tw.p}^${fn(tw)}`));
      return parts.length ? parts.join('·') : '1';
    };

    const summary: SummaryLine[] = [
      { text: `${a} = ${fmtFactor((x) => x.va)}`, color: pal.blue, tag: 'barA' },
      { text: `${b} = ${fmtFactor((x) => x.vb)}`, color: pal.violet, tag: 'barB' },
      {
        text: `gcd = ${fmtFactor((x) => x.minV)} = ${gVal}`,
        color: pal.green,
        divider: true,
        tag: 'gcd',
        highlight: stepIdx === 1 ? pal.green : undefined,
      },
      {
        text: `lcm = ${fmtFactor((x) => x.maxV)} = ${lVal}`,
        color: pal.gold,
        tag: 'lcm',
        highlight: stepIdx === 2 ? pal.gold : undefined,
      },
      {
        text: `min(x,y) + max(x,y) = x + y`,
        color: pal.ink,
        size: 19,
        divider: true,
        tag: 'sum',
      },
      {
        text: `gcd · lcm = a · b = ${a * b}`,
        color: pal.green,
        tag: 'sum',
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
      'p-ADIC VALUATION LAW',
      summary,
      hoverTag,
      4900
    );
  },
};

// =========================================================================
// 17. Ch. 2: L2.9 (Fig 2.4 · ISI UGA 2024 Q11): Mod-30 Primorial Wheel Sieve
// =========================================================================
export const mod30WheelProof: ProofModule = {
  id: 'mod30-wheel',
  chapter: 2,
  badge: 'L2.9',
  title: 'Mod-30 Primorial Wheel Sieve',
  stage: 'L2',
  hint: 'Slide n ∈ [1..25] for Sₙ = {n+6, …, n+35}',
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
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const n = clamp(Math.round(param), 1, 25);
    const wheel = computeMod30Wheel(n);
    const prog = easeOutCubic(t);

    const cx = layout.leftCx;
    const cy = layout.leftCy + 4;
    const outerR = Math.min(layout.leftW * 0.37, layout.safeH * 0.41, 166);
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

    // Plot all 30 spokes positioned by residue r = val % 30 around the 30-hour wheel
    wheel.items.forEach((slot) => {
      const ang = -Math.PI / 2 + (slot.residue / 30) * Math.PI * 2;
      const ix = cx + Math.cos(ang) * innerR;
      const iy = cy + Math.sin(ang) * innerR;
      const ox = cx + Math.cos(ang) * outerR;
      const oy = cy + Math.sin(ang) * outerR;
      const lx = cx + Math.cos(ang) * (outerR + 22);
      const ly = cy + Math.sin(ang) * (outerR + 22);

      // Determine elimination state based on stepIdx
      const elim2 = stepIdx >= 1 && slot.status === 'div2';
      const elim3 = stepIdx >= 1 && slot.status === 'div3';
      const elim5 = stepIdx >= 2 && slot.status === 'div5';
      const isElim = elim2 || elim3 || elim5;
      const isSurv = slot.coprime30;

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
          lw = slot.isPrime ? 2.8 : 2.1;
          alpha = 1;
        } else {
          spokeCol = pal.blue;
          nodeCol = pal.blue;
          lw = 2.5;
          alpha = 1;
        }
      }

      // Spotlight dimming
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
      }

      roughLine(ctx, ix, iy, ox, oy, {
        stroke: spokeCol,
        lw,
        dash: isElim ? [4, 4] : undefined,
        alpha,
        seed: 17200 + slot.residue * 19,
        doubleStroke: !isElim && isSurv && stepIdx >= 2,
      });

      ctx.save();
      ctx.globalAlpha = alpha;
      dotPoint(
        ctx,
        ox,
        oy,
        isSurv && stepIdx >= 2 ? 6.5 : 4,
        nodeCol,
        pal.bg,
        isSurv && stepIdx >= 2 ? 1.8 : 1.1
      );
      handLabel(ctx, `${slot.val}`, lx, ly, {
        size: isSurv && stepIdx >= 2 ? 18 : 13,
        color: nodeCol,
        halo: pal.halo,
      });
      ctx.restore();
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
      size: 20,
      color: stepIdx >= 3 ? pal.green : pal.blue,
      halo: pal.halo,
    });
    handLabel(ctx, centerSub, cx, cy + 14, {
      size: 14,
      color: pal.muted,
      font: 'ui',
    });

    const summary: SummaryLine[] = [
      { text: `Block S(${n}) = {${n + 6}..${n + 35}}`, color: pal.blue, tag: 'wheel' },
      { text: `2 | x removed: −15 → 15`, color: pal.red, size: 19, tag: 'div2' },
      { text: `3 | x (odd): −5 → 10`, color: pal.gold, size: 19, tag: 'div3' },
      { text: `5 | x (coprime 6): −2 → 8`, color: pal.violet, size: 19, tag: 'div5' },
      {
        text: `8 spokes ≡ {1,7,11,13,17,19,23,29}`,
        color: pal.blue,
        size: 16,
        divider: true,
        tag: 'surv',
      },
      {
        text: `Primes (${wheel.primeCount}): ${wheel.primeSurvivors.join(',') || 'none'}`,
        color: pal.green,
        size: 17,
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

