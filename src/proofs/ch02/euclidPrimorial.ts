import { clamp, easeOutCubic } from '../../engine/math/core';
import {
  computeGridLayout,
  computeStageBox,
  drawCellGrid,
  drawPillBar,
} from '../../engine/canvasUi';
import { computeEuclidPrimorial } from '../../engine/math/models/ch02';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 2: Thm 2.9: Euclid's Primorial Machine & Composite Counterexample
// =========================================================================
const BASE_PRIMES = [2, 3, 5, 7, 11, 13];
const SUP_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const toSup = (n: number): string =>
  String(n)
    .split('')
    .map((ch) => SUP_DIGITS[Number(ch)] ?? ch)
    .join('');

const EUCLID_PRESETS: Array<{ count: number; custom: number; label: string }> = [
  { count: 3, custom: 0, label: '{2,3,5} → 31' },
  { count: 4, custom: 0, label: '{2..7} → 211' },
  { count: 6, custom: 0, label: '6 primes → 30031' },
  { count: 2, custom: 1, label: '{2,7} → 15=3·5' },
];

export const euclidPrimorialProof: ProofModule = {
  id: 'euclid-primorial',
  chapter: 2,
  badge: 'Thm 2.9',
  title: "Euclid's Primorial Machine",
  stage: 'Thm',
  hint: 'Slide prime list size r ∈ [1..6] or click a preset (notice N = 30031 is composite)',
  slider: {
    label: 'List Size r',
    min: 1,
    max: 6,
    step: 1,
    defaultValue: 6,
    formatValue: (v, extra) => {
      if (extra?.custom === 1) return '{2, 7} · N = 15';
      const r = clamp(Math.round(v), 1, 6);
      const list = BASE_PRIMES.slice(0, r);
      const prod = list.reduce((acc, p) => acc * p, 1);
      return `r = ${r} · N = ${prod + 1}`;
    },
  },
  defaultExtra: { custom: 0 },
  steps: [
    {
      label: '1 · Build N = P + 1',
      duration: 2400,
      chips: (val, extra) => {
        const primes = extra?.custom === 1 ? [2, 7] : BASE_PRIMES.slice(0, clamp(Math.round(val), 1, 6));
        const info = computeEuclidPrimorial(primes);
        return [
          { text: `P = ${info.primorial}`, tag: 'build', tone: 'blue' },
          { text: `N = P + 1 = ${info.shifted}`, tag: 'build', tone: 'gold' },
        ];
      },
    },
    {
      label: '2 · N ≡ 1 (mod pᵢ)',
      duration: 2500,
      chips: (val, extra) => {
        const primes = extra?.custom === 1 ? [2, 7] : BASE_PRIMES.slice(0, clamp(Math.round(val), 1, 6));
        const info = computeEuclidPrimorial(primes);
        return [
          { text: `N mod pᵢ = 1 (∀ listed pᵢ)`, tag: 'rem', tone: 'blue' },
          { text: info.isPrime ? `N is prime` : `N = ${info.shifted} is composite`, tag: 'newp', tone: info.isPrime ? 'green' : 'gold' },
        ];
      },
    },
    {
      label: '3 · Extract Prime q | N',
      duration: 2600,
      chips: (val, extra) => {
        const primes = extra?.custom === 1 ? [2, 7] : BASE_PRIMES.slice(0, clamp(Math.round(val), 1, 6));
        const info = computeEuclidPrimorial(primes);
        return [
          { text: `Smallest prime q = ${info.smallestNewPrime} | N`, tag: 'newp', tone: 'green' },
          { text: `${info.smallestNewPrime} ∉ List`, tag: 'newp', tone: 'green' },
        ];
      },
    },
    {
      label: '4 · q | (N − P) = 1 ↯',
      duration: 2800,
      isResult: true,
      chips: (val, extra) => {
        const primes = extra?.custom === 1 ? [2, 7] : BASE_PRIMES.slice(0, clamp(Math.round(val), 1, 6));
        const info = computeEuclidPrimorial(primes);
        return [
          { text: `q = pᵢ ⇒ q | (N − P) = 1`, tag: 'sub', tone: 'red' },
          { text: `New prime q = ${info.smallestNewPrime}`, tag: 'newp', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const isCustom = extra?.custom === 1;
    const r = clamp(Math.round(param), 1, 6);
    const activePrimes = isCustom ? [2, 7] : BASE_PRIMES.slice(0, r);
    const info = computeEuclidPrimorial(activePrimes);
    const prog = easeOutCubic(t);

    // Preset pills at top
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      EUCLID_PRESETS.map((pr, idx) => ({
        id: `euc-preset-${idx}`,
        label: pr.label,
        active: isCustom ? pr.custom === 1 : !isCustom && r === pr.count && pr.custom === 0,
        tone: 'blue',
        onClick: () => {
          setExtra?.('custom', pr.custom);
          setParam?.(pr.count);
        },
      })),
      registerRegion,
      { y: layout.safeTop + 2, pillW: 114, pillH: 24, gap: 7, fontSize: 11.5, seedBase: 29010, seedStep: 17 }
    );

    // Row 1: Finite prime list tiles + (+1) brick -> N box
    const stage = computeStageBox(layout, {
      topY: pillBot + 18,
      bottomPad: 14,
      sidePad: 24,
      maxW: 440,
    });
    const topY = stage.y;
    const gap = 8;
    const shiftBrickW = 46;
    const boxY = topY + 8;
    const boxH = 38;
    const primeGrid = computeGridLayout(layout, 1, activePrimes.length, {
      topY: boxY,
      bottomPad: Math.max(0, layout.safeBot - (boxY + boxH)),
      sidePad: 48,
      maxCellW: 44,
      maxCellH: boxH,
      minCellW: 20,
      gapX: gap,
      centerShiftX: -(shiftBrickW + gap) / 2,
    });

    handLabel(ctx, `Assumed Finite Prime List {${activePrimes.join(', ')}}`, layout.leftCx, topY - 8, {
      size: 14,
      color: pal.muted,
    });

    const dimPrime = Boolean(hoverTag && hoverTag !== 'build' && hoverTag !== 'rem' && hoverTag !== 'sub');
    drawCellGrid(
      ctx,
      pal,
      primeGrid,
      activePrimes.map((pr, idx) => ({
        id: `euc-prime-${pr}`,
        row: 0,
        col: idx,
        label: `${pr}`,
        tone: 'blue',
        lw: hoverTag === 'build' ? 2.6 : 1.7,
        alpha: dimPrime ? 0.35 : 1,
      })),
      registerRegion,
      { inset: 0, radius: 7, fontSize: 17, seedBase: 29100 }
    );
    for (let idx = 0; idx < activePrimes.length - 1; idx++) {
      const [c1x, c1y] = primeGrid.cellCenter(0, idx);
      handLabel(ctx, '·', c1x + primeGrid.cellW / 2 + primeGrid.gapX / 2, c1y, {
        size: 18,
        color: pal.muted,
      });
    }

    // + 1 shift block
    const plusX = primeGrid.gx + primeGrid.totalW + gap;
    const shiftAlpha = stepIdx === 0 ? prog : 1;
    roughRoundRect(ctx, plusX, primeGrid.gy, shiftBrickW, primeGrid.cellH, 7, {
      fill: pal.goldSoft,
      stroke: pal.gold,
      lw: 2.1,
      alpha: shiftAlpha,
      seed: 29200,
    });
    handLabel(ctx, '+ 1', plusX + shiftBrickW / 2, primeGrid.gy + primeGrid.cellH / 2, {
      size: 17,
      color: pal.gold,
      alpha: shiftAlpha,
    });

    // N output banner
    const nBoxY = primeGrid.gy + primeGrid.cellH + 22;
    const nBoxW = Math.min(stage.w, 420);
    const nBoxX = layout.leftCx - nBoxW / 2;
    const nBoxH = 44;
    roughArrow(ctx, layout.leftCx, primeGrid.gy + primeGrid.cellH + 2, layout.leftCx, nBoxY - 2, {
      stroke: pal.gold,
      lw: 2,
      headSize: 8,
      seed: 29250,
    });
    roughRoundRect(ctx, nBoxX, nBoxY, nBoxW, nBoxH, 9, {
      fill: stepIdx >= 2 && !info.isPrime ? pal.goldSoft : pal.cardBg,
      stroke: stepIdx >= 2 ? pal.green : pal.gold,
      lw: 2.3,
      seed: 29300,
    });
    handLabel(
      ctx,
      `N = ${info.primorial} + 1 = ${info.shifted}`,
      layout.leftCx,
      nBoxY + nBoxH / 2,
      { size: 19, color: stepIdx >= 2 ? pal.green : pal.ink }
    );

    // Step 1+: Remainder check cards modulo every p_i in list
    if (stepIdx >= 1) {
      const remY = nBoxY + nBoxH + 20;
      const remP = stepIdx === 1 ? prog : 1;
      const remGrid = computeGridLayout(layout, 1, activePrimes.length, {
        topY: remY + 8,
        bottomPad: Math.max(0, layout.safeBot - (remY + 52)),
        sidePad: 24,
        maxCellW: 82,
        maxCellH: 44,
        minCellW: 28,
        gapX: 6,
      });

      handLabel(ctx, `Divide N = ${info.shifted} by each listed prime:`, layout.leftCx, remGrid.gy - 12, {
        size: 13.5,
        color: pal.blue,
        alpha: remP,
      });

      drawCellGrid(
        ctx,
        pal,
        remGrid,
        info.remainders.map((rm, idx) => ({
          id: `euc-rem-${rm.p}`,
          row: 0,
          col: idx,
          label: `mod ${rm.p}`,
          subLabel: `R = ${rm.rem}`,
          fill: pal.cardBg,
          stroke: hoverTag === 'rem' ? pal.blue : pal.cardBorder,
          labelColor: pal.muted,
          subLabelColor: pal.red,
          lw: hoverTag === 'rem' ? 2.4 : 1.4,
          alpha: remP,
        })),
        registerRegion,
        { inset: 0, radius: 6, fontSize: 12, subFontSize: 14.5, seedBase: 29400 }
      );
    }

    // Step 2+: Factor split revealing brand-new prime factor(s) q | N
    if (stepIdx >= 2) {
      const facY = nBoxY + nBoxH + 86;
      const facP = stepIdx === 2 ? prog : 1;
      const facLabel = info.factors
        .map((f) => (f.exp === 1 ? `${f.p}` : `${f.p}${toSup(f.exp)}`))
        .join(' · ');
      const statusText = info.isPrime
        ? `N = ${info.shifted} is prime → q = ${info.shifted} ∉ List`
        : `N = ${facLabel} (composite) → New primes: ${info.factors.map((f) => f.p).join(', ')} ∉ List`;
      roughRoundRect(ctx, nBoxX, facY, nBoxW, 44, 8, {
        fill: pal.greenSoft,
        stroke: pal.green,
        lw: hoverTag === 'newp' ? 3 : 2.1,
        alpha: facP,
        doubleStroke: !info.isPrime,
        seed: 29600,
      });
      handLabel(ctx, statusText, layout.leftCx, facY + 22, {
        size: info.isPrime ? 15.5 : 14,
        color: pal.green,
        alpha: facP,
      });
    }

    // Step 3: Subtract N - P = 1 visual contradiction bar
    if (stepIdx >= 3) {
      const subY = nBoxY + nBoxH + 142;
      const subP = prog;
      const barW = Math.min(nBoxW - 60, 310);
      const unitW = 42;
      const startBar = layout.leftCx - (barW + unitW + 12) / 2;
      roughRoundRect(ctx, startBar, subY, barW, 28, 6, {
        fill: pal.blueSoft,
        stroke: pal.blue,
        lw: 1.6,
        alpha: subP * 0.75,
        seed: 29700,
      });
      handLabel(ctx, `P = ${info.primorial} (multiple of every pᵢ)`, startBar + barW / 2, subY + 14, {
        size: 13,
        color: pal.blue,
        alpha: subP,
      });
      roughRoundRect(ctx, startBar + barW + 4, subY, unitW, 28, 6, {
        fill: pal.redSoft,
        stroke: pal.red,
        lw: 2.2,
        alpha: subP,
        seed: 29720,
      });
      handLabel(ctx, `+ 1`, startBar + barW + 4 + unitW / 2, subY + 14, {
        size: 14,
        color: pal.red,
        alpha: subP,
      });
      handLabel(
        ctx,
        `q = pᵢ ⇒ q divides N and P ⇒ q divides (N − P) = 1 (impossible)`,
        layout.leftCx,
        subY + 44,
        { size: 13.5, color: pal.red, alpha: subP }
      );
    }

    const factorSummary = info.factors
      .map((f) => (f.exp === 1 ? `${f.p}` : `${f.p}${toSup(f.exp)}`))
      .join('·');

    const summary: SummaryLine[] = [
      { text: `Primes: {${activePrimes.join(', ')}}`, color: pal.blue, tag: 'build' },
      { text: `P = ${info.primorial},  N = ${info.shifted}`, color: pal.gold, tag: 'build' },
      { text: `N ≡ 1 (mod pᵢ) for every listed pᵢ`, color: pal.ink, size: 16.5, divider: true, tag: 'rem' },
      {
        text: info.isPrime ? `N = ${info.shifted} is prime (new)` : `N = ${factorSummary} (composite)`,
        color: info.isPrime ? pal.green : pal.gold,
        size: 16.5,
        tag: 'newp',
      },
      {
        text: `Smallest prime q = ${info.smallestNewPrime} ∉ List`,
        color: pal.green,
        size: 17,
        divider: true,
        tag: 'newp',
        highlight: stepIdx === 2 ? pal.green : undefined,
      },
      {
        text: `q = pᵢ ⇒ q | (N − P) = 1 ↯`,
        color: pal.red,
        size: 18,
        tag: 'sub',
        highlight: stepIdx === 3 ? pal.red : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      "EUCLID'S PRIMORIAL ENGINE",
      summary,
      hoverTag,
      29900
    );
  },
};
