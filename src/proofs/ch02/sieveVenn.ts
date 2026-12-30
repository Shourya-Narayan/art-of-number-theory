import { clamp, easeOutCubic } from '../../engine/math/core';
import {
  computeStageBox,
  createPlotFrame,
  drawLegendRow,
  drawPillBar,
  drawPlotGridAndAxes,
  type LegendItemSpec,
} from '../../engine/canvasUi';
import { gcd, lcm } from '../../engine/math/numberTheory';
import { computePadicTowers } from '../../engine/math/models/ch02';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 2: Thm 2.13: p-adic Bars, GCD/LCM & Divisor Count
// =========================================================================
const PADIC_PAIRS: Array<[number, number]> = [
  [600, 90],
  [360, 126],
  [420, 180],
  [504, 210],
  [252, 168],
  [100, 63],
];

const SUP_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const toSup = (n: number): string =>
  String(n)
    .split('')
    .map((ch) => SUP_DIGITS[Number(ch)] ?? ch)
    .join('');

const PADIC_PRESETS: Array<{ idx: number; label: string }> = [
  { idx: 0, label: '(600, 90)' },
  { idx: 1, label: '(360, 126)' },
  { idx: 5, label: '(100, 63) Coprime' },
];

export const sieveVennProof: ProofModule = {
  id: 'sieve-venn',
  chapter: 2,
  badge: 'Thm 2.13',
  title: 'p-adic Bars & GCD/LCM',
  stage: 'Thm',
  hint: 'Switch pair (a, b) or click a prime tower p = 2, 3, 5, 7 to inspect',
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
  defaultExtra: { focusPrime: 0 },
  steps: [
    {
      label: '1 · Prime Towers',
      duration: 2400,
      chips: (idx) => {
        const [a, b] = PADIC_PAIRS[clamp(Math.round(idx), 0, PADIC_PAIRS.length - 1)];
        return [
          { text: `a = ${a}`, tag: 'barA', tone: 'blue' },
          { text: `b = ${b}`, tag: 'barB', tone: 'violet' },
          { text: `vₚ(n) = exp of p`, tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · min(vₚ) = gcd',
      duration: 2500,
      chips: (idx) => {
        const [a, b] = PADIC_PAIRS[clamp(Math.round(idx), 0, PADIC_PAIRS.length - 1)];
        return [
          { text: `vₚ(gcd) = min(vₚ(a), vₚ(b))`, tag: 'gcd', tone: 'green' },
          { text: `gcd = ${gcd(a, b)}`, tag: 'gcd', tone: 'green' },
        ];
      },
    },
    {
      label: '3 · max(vₚ) = lcm',
      duration: 2500,
      chips: (idx) => {
        const [a, b] = PADIC_PAIRS[clamp(Math.round(idx), 0, PADIC_PAIRS.length - 1)];
        return [
          { text: `vₚ(lcm) = max(vₚ(a), vₚ(b))`, tag: 'lcm', tone: 'gold' },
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
        const tauA = computePadicTowers(a, b, [2, 3, 5, 7]).reduce((acc, tw) => acc * (tw.va + 1), 1);
        return [
          { text: `min + max = vₚ(a) + vₚ(b)`, tag: 'sum', tone: 'blue' },
          { text: `gcd·lcm = ${gcd(a, b)}·${lcm(a, b)} = ${a * b}`, tag: 'sum', tone: 'green' },
          { text: `τ(${a}) = ${tauA}`, tag: 'sum', tone: 'gold' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const pairIdx = clamp(Math.round(param), 0, PADIC_PAIRS.length - 1);
    const [a, b] = PADIC_PAIRS[pairIdx];
    const towers = computePadicTowers(a, b, [2, 3, 5, 7]);
    const gVal = gcd(a, b);
    const lVal = lcm(a, b);
    const tauA = towers.reduce((acc, tw) => acc * (tw.va + 1), 1);
    const p = easeOutCubic(t);

    const hoverPrime = hoverTag?.startsWith('prime-') ? Number(hoverTag.slice(6)) : 0;
    const pinnedPrime = extra?.focusPrime ?? 0;
    const activePrime = hoverPrime || pinnedPrime;

    // Preset pills at top
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      PADIC_PRESETS.map((pr) => ({
        id: `padic-preset-${pr.idx}`,
        label: pr.label,
        active: pairIdx === pr.idx,
        tone: 'blue',
        onClick: () => setParam?.(pr.idx),
      })),
      registerRegion,
      { y: layout.safeTop + 2, pillW: 114, pillH: 24, gap: 8, fontSize: 12, seedBase: 4020, seedStep: 19 }
    );

    const legY = pillBot + 18;
    const maxExp = Math.max(3, ...towers.map((tw) => Math.max(tw.va, tw.vb)));
    const stage = computeStageBox(layout, {
      topY: legY + 26,
      bottomPad: 62,
      sidePad: 34,
      maxW: 500,
      maxH: 255,
      centerShiftX: 12,
    });
    const frame = createPlotFrame(stage, { xMin: 0, xMax: towers.length, yMin: 0, yMax: maxExp + 0.5 });
    const chartW = stage.w;
    const chartH = stage.h;
    const baseX = stage.x;
    const baseY = stage.bottom;
    const unitH = baseY - frame.toY(1);

    drawPlotGridAndAxes(ctx, pal, frame, {
      xTicks: [],
      yTicks: Array.from({ length: maxExp }, (_, i) => i + 1),
      yAxisLabel: 'vₚ',
      axisLw: 2,
      headSize: 7,
      axisOverhang: 8,
      tickFontSize: 15,
      axisLabelFontSize: 16.5,
      seedBase: 4100,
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

      const isFocusedCol = activePrime === tw.p;
      const colDim = activePrime > 0 && !isFocusedCol;
      const dimA =
        colDim ||
        Boolean(hoverTag && !hoverTag.startsWith('prime-') && !hoverTag.startsWith('padic-') && hoverTag !== 'barA' && hoverTag !== 'gcd' && hoverTag !== 'lcm' && hoverTag !== 'sum');
      const dimB =
        colDim ||
        Boolean(hoverTag && !hoverTag.startsWith('prime-') && !hoverTag.startsWith('padic-') && hoverTag !== 'barB' && hoverTag !== 'gcd' && hoverTag !== 'lcm' && hoverTag !== 'sum');

      if (isFocusedCol) {
        roughRoundRect(ctx, ax - 10, baseY - chartH - 6, barW * 2 + 26, chartH + 40, 8, {
          fill: pal.goldSoft,
          stroke: pal.gold,
          lw: 1.5,
          alpha: 0.45,
          seed: 4220 + idx * 17,
        });
      }

      // Bar A
      if (hA > 1) {
        roughRoundRect(ctx, ax, baseY - hA, barW, hA, 4, {
          fill: pal.blueSoft,
          stroke: pal.blue,
          lw: hoverTag === 'barA' || isFocusedCol ? 3 : 2,
          alpha: dimA ? 0.25 : 1,
          seed: 4300 + idx * 29,
        });
        handLabel(ctx, `${tw.va}`, ax + barW / 2, baseY - hA - 13, {
          size: 17,
          color: pal.blue,
          halo: pal.halo,
          alpha: dimA ? 0.35 : 1,
        });
      }

      // Bar B
      if (hB > 1) {
        roughRoundRect(ctx, bx, baseY - hB, barW, hB, 4, {
          fill: pal.violetSoft,
          stroke: pal.violet,
          lw: hoverTag === 'barB' || isFocusedCol ? 3 : 2,
          alpha: dimB ? 0.25 : 1,
          seed: 4400 + idx * 29,
        });
        handLabel(ctx, `${tw.vb}`, bx + barW / 2, baseY - hB - 13, {
          size: 17,
          color: pal.violet,
          halo: pal.halo,
          alpha: dimB ? 0.35 : 1,
        });
      }

      // Step 1+: Hachured min(v_p) = gcd band across both towers
      if (stepIdx >= 1 && tw.minV > 0) {
        const minP = stepIdx === 1 ? p : 1;
        const mh = tw.minV * unitH * minP;
        const spotGcd = hoverTag === 'gcd' || hoverTag === 'sum' || isFocusedCol;
        hachureRect(ctx, ax, baseY - mh, barW * 2 + 6, mh, {
          stroke: pal.green,
          gap: 7,
          alpha: colDim ? 0.14 : spotGcd ? 0.55 : 0.36,
          seed: 4500 + idx * 31,
        });
        roughRoundRect(ctx, ax - 2, baseY - mh, barW * 2 + 10, mh, 4, {
          stroke: pal.green,
          lw: spotGcd ? 3.2 : 2.2,
          alpha: colDim ? 0.25 : minP,
          seed: 4550 + idx * 31,
        });
      }

      // Step 2+: Outlined max(v_p) = lcm canopy
      if (stepIdx >= 2 && tw.maxV > 0) {
        const maxP = stepIdx === 2 ? p : 1;
        const maxH = tw.maxV * unitH * maxP;
        const spotLcm = hoverTag === 'lcm' || hoverTag === 'sum' || isFocusedCol;
        roughRoundRect(ctx, ax - 6, baseY - maxH - 3, barW * 2 + 18, maxH + 3, 6, {
          stroke: pal.gold,
          lw: spotLcm ? 3.2 : 2.1,
          dash: [6, 5],
          alpha: colDim ? 0.25 : maxP,
          seed: 4650 + idx * 37,
        });
      }

      // Prime label at bottom
      handLabel(ctx, `p = ${tw.p}`, gx, baseY + 22, {
        size: 19,
        color: isFocusedCol ? pal.gold : pal.ink,
        alpha: colDim ? 0.45 : 1,
      });
      if (stepIdx >= 3) {
        handLabel(ctx, `${tw.minV}+${tw.maxV}=${tw.va + tw.vb}`, gx, baseY + 42, {
          size: 14,
          color: pal.green,
          alpha: colDim ? 0.35 : 1,
        });
      }

      registerRegion({
        id: `prime-${tw.p}`,
        x: ax - 8,
        y: baseY - chartH - 4,
        w: barW * 2 + 22,
        h: chartH + 46,
        hoverTag: `prime-${tw.p}`,
        cursor: 'pointer',
        onClick: () => setExtra?.('focusPrime', pinnedPrime === tw.p ? 0 : tw.p),
      });
    });

    // Legend row above chart
    const legendItems: LegendItemSpec[] = [
      { label: `a = ${a}`, tone: 'blue', swatch: 'box' },
      { label: `b = ${b}`, tone: 'violet', swatch: 'box' },
    ];
    if (stepIdx >= 1) {
      legendItems.push({ label: 'min = gcd', tone: 'green', swatch: 'box' });
    }
    if (stepIdx >= 2) {
      legendItems.push({ label: 'max = lcm', tone: 'gold', swatch: 'line' });
    }
    drawLegendRow(ctx, pal, legendItems, layout.leftCx, legY, {
      fontSize: 15,
      swatchSize: 5,
      maxWidth: Math.max(180, layout.leftW - 28),
      seedBase: 4820,
    });

    // Active prime focus banner at bottom
    const focusTw = towers.find((tw) => tw.p === activePrime);
    if (focusTw) {
      handLabel(
        ctx,
        `Prime p=${focusTw.p}: vₚ(${a})=${focusTw.va}, vₚ(${b})=${focusTw.vb} · min=${focusTw.minV}, max=${focusTw.maxV} · choices: ${focusTw.va + 1}`,
        layout.leftCx,
        baseY + 62,
        { size: 13.5, color: pal.gold, halo: pal.halo }
      );
    } else if (gVal === 1) {
      handLabel(
        ctx,
        `Disjoint prime supports: min = 0 at every p ⇒ gcd = 1, lcm = ab`,
        layout.leftCx,
        baseY + 62,
        { size: 13.5, color: pal.green, halo: pal.halo }
      );
    }

    const fmtFactor = (fn: (tw: (typeof towers)[0]) => number) => {
      const parts = towers
        .filter((tw) => fn(tw) > 0)
        .map((tw) => (fn(tw) === 1 ? `${tw.p}` : `${tw.p}${toSup(fn(tw))}`));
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
        text: `min + max = x + y ⇒ gcd·lcm = ${a * b}`,
        color: pal.ink,
        size: 16.5,
        divider: true,
        tag: 'sum',
      },
      {
        text: `τ(${a}) = ∏(vₚ+1) = ${tauA}`,
        color: pal.green,
        size: 17.5,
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
