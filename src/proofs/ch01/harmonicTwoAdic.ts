import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeHarmonicInterval } from '../../engine/math/models/ch01';
import {
  dragHandle,
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 1: L3.4 (Fig 1.12): Unique Highest Power of 2 in [m, m+n]
// =========================================================================
const HARM_PRESETS: Array<{ m: number; n: number; label: string }> = [
  { m: 3, n: 6, label: '[3, 9] (k=3)' },
  { m: 5, n: 6, label: '[5, 11] (k=3)' },
  { m: 2, n: 3, label: '[2, 5] (k=2)' },
];

function getIntervalBounds(param: number, extra?: Record<string, number>): { m: number; n: number } {
  return {
    m: clamp(Math.round(param), 1, 12),
    n: clamp(Math.round(extra?.n ?? 6), 1, 9),
  };
}

export const harmonicTwoAdicProof: ProofModule = {
  id: 'harmonic-2adic',
  chapter: 1,
  badge: 'L3.4',
  title: 'Harmonic Interval 2-adic Peak',
  stage: 'L3',
  hint: 'Slide start m, drag end handle, or click an interval preset',
  slider: {
    label: 'Start m',
    min: 1,
    max: 12,
    step: 1,
    defaultValue: 3,
    formatValue: (v, extra) => {
      const m = clamp(Math.round(v), 1, 12);
      const n = clamp(Math.round(extra?.n ?? 6), 1, 9);
      return `[${m}, ${m + n}]`;
    },
  },
  defaultExtra: { n: 6 },
  steps: [
    {
      label: '1 · Interval [m, m+n]',
      duration: 2400,
      chips: (param, extra) => {
        const { m, n } = getIntervalBounds(param, extra);
        const info = computeHarmonicInterval(m, n);
        return [
          { text: `H = 1/${m} + … + 1/${info.end}`, tag: 'int', tone: 'blue' },
          { text: `k = max v₂(j) = ${info.kMax}`, tag: 'peak', tone: 'gold' },
        ];
      },
    },
    {
      label: '2 · Unique Peak j*',
      duration: 2600,
      chips: (param, extra) => {
        const { m, n } = getIntervalBounds(param, extra);
        const info = computeHarmonicInterval(m, n);
        return [
          { text: `Unique peak j* = ${info.uniqueMaxJ} (2^${info.kMax})`, tag: 'peak', tone: 'gold' },
          { text: `No tie: midpoint ⇒ 2^${info.kMax + 1}`, tag: 'peak', tone: 'violet' },
        ];
      },
    },
    {
      label: '3 · Scale by M = 2^(k−1)·B',
      duration: 2700,
      chips: (param, extra) => {
        const { m, n } = getIntervalBounds(param, extra);
        const info = computeHarmonicInterval(m, n);
        return [
          { text: `B = lcm(odds) = ${info.oddLcmB}`, tag: 'scale', tone: 'blue' },
          { text: `M = 2^${info.kMax - 1}·${info.oddLcmB} = ${info.multiplierM}`, tag: 'scale', tone: 'green' },
        ];
      },
    },
    {
      label: '4 · Int + Odd/2 ∉ ℤ',
      duration: 2800,
      isResult: true,
      chips: (param, extra) => {
        const { m, n } = getIntervalBounds(param, extra);
        const info = computeHarmonicInterval(m, n);
        return [
          { text: `M·H = ${info.integerSum} + ${info.oddNumerator}/2`, tag: 'done', tone: 'red' },
          { text: `H ∉ ℤ (odd/2 never integer)`, tag: 'done', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerHandle, registerRegion, setParam, setExtra }) => {
    const { m, n } = getIntervalBounds(param, extra);
    const info = computeHarmonicInterval(m, n);
    const prog = easeOutCubic(t);

    // Preset pills at top
    const pillW = 112;
    const pillH = 24;
    const rowW = HARM_PRESETS.length * pillW + (HARM_PRESETS.length - 1) * 8;
    const pxStart = layout.leftCx - rowW / 2;
    const presetY = layout.safeTop + 2;
    HARM_PRESETS.forEach((pr, idx) => {
      const bx = pxStart + idx * (pillW + 8);
      const active = m === pr.m && n === pr.n;
      roughRoundRect(ctx, bx, presetY, pillW, pillH, 8, {
        fill: active ? pal.blueSoft : pal.cardBg,
        stroke: active ? pal.blue : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 20050 + idx * 17,
      });
      handLabel(ctx, pr.label, bx + pillW / 2, presetY + pillH / 2, {
        size: 12.5,
        color: active ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `harm-preset-${idx}`,
        x: bx,
        y: presetY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => {
          setParam?.(pr.m);
          setExtra?.('n', pr.n);
        },
      });
    });

    // Bar chart skyline of v_2(j) across [m, m+n]
    const chartW = Math.min(layout.leftW - 76, 520);
    const chartH = Math.min(layout.safeH - 150, 240);
    const chartX = layout.leftCx - chartW / 2;
    const baseY = layout.leftCy + chartH / 2 + 12;
    const count = info.terms.length;
    const slotW = chartW / count;
    const barW = clamp(slotW * 0.62, 18, 52);
    const unitH = chartH / Math.max(2, info.kMax + 0.6);

    handLabel(ctx, `2-adic Valuation Skyline v₂(j) on [${m}, ${info.end}]`, layout.leftCx, baseY - chartH - 22, {
      size: 17,
      color: pal.ink,
      halo: pal.halo,
    });
    roughLine(ctx, chartX - 10, baseY, chartX + chartW + 10, baseY, {
      stroke: pal.ink,
      lw: 1.9,
      seed: 20100,
    });

    info.terms.forEach((term, idx) => {
      const cx = chartX + (idx + 0.5) * slotW;
      const bx = cx - barW / 2;
      const barH = Math.max(10, term.v2 * unitH) * (stepIdx === 0 ? prog : 1);
      const by = baseY - barH;
      const isPeak = term.isUniqueMax;

      const peakSpot = hoverTag === 'peak' && isPeak;
      const scaleSpot = hoverTag === 'scale' && !isPeak;
      const dim =
        Boolean(hoverTag) &&
        ((hoverTag === 'peak' && !isPeak) ||
          (hoverTag === 'scale' && isPeak));

      const fill = isPeak && stepIdx >= 1
        ? stepIdx >= 2 ? pal.redSoft : pal.goldSoft
        : stepIdx >= 2
          ? pal.greenSoft
          : term.v2 > 0
            ? pal.blueSoft
            : pal.cardBg;
      const stroke = isPeak && stepIdx >= 1
        ? stepIdx >= 2 ? pal.red : pal.gold
        : stepIdx >= 2
          ? pal.green
          : term.v2 > 0
            ? pal.blue
            : pal.ghost;

      roughRoundRect(ctx, bx, by, barW, barH, 4, {
        fill,
        stroke,
        lw: isPeak || peakSpot || scaleSpot ? 2.8 : 1.6,
        alpha: dim ? 0.25 : 1,
        doubleStroke: isPeak && stepIdx >= 1,
        seed: 20200 + idx * 29,
      });
      if (term.v2 > 0 || (isPeak && stepIdx >= 1)) {
        hachureRect(ctx, bx + 2, by + 2, barW - 4, barH - 4, {
          stroke,
          gap: 9,
          alpha: dim ? 0.08 : 0.24,
          seed: 20400 + idx * 17,
        });
      }

      handLabel(ctx, `v₂=${term.v2}`, cx, by - 13, {
        size: isPeak ? 14.5 : 12.5,
        color: isPeak && stepIdx >= 1 ? stroke : pal.muted,
        halo: pal.halo,
        alpha: dim ? 0.3 : 1,
      });
      handLabel(ctx, `${term.j}`, cx, baseY + 16, {
        size: isPeak ? 16 : 14,
        color: isPeak && stepIdx >= 1 ? stroke : pal.ink,
        halo: pal.halo,
      });

      // Step 2+: scaled term M / j below number line
      if (stepIdx >= 2) {
        const txt = term.scaledDen === 1 ? `${term.scaledNum}` : `${term.scaledNum}/2`;
        handLabel(ctx, txt, cx, baseY + 37, {
          size: 13.5,
          color: isPeak ? pal.red : pal.green,
          halo: pal.halo,
          alpha: (stepIdx === 2 ? prog : 1) * (dim ? 0.3 : 1),
        });
      }
    });

    if (stepIdx >= 2) {
      handLabel(ctx, `M/j:`, chartX - 14, baseY + 37, {
        size: 13.5,
        color: pal.muted,
        align: 'right',
      });
    }

    // Draggable handle on right end of interval to resize n
    const endHandleX = chartX + chartW;
    const endHandleY = baseY;
    dragHandle(ctx, endHandleX, endHandleY, pal, `n=${n}`);
    registerHandle({
      id: 'harmonic-len',
      x: endHandleX,
      y: endHandleY,
      radius: 18,
      onDrag: (nx, _ny, _lay, _setP, setEx) => {
        const approxCount = clamp(Math.round(((nx - chartX) / chartW) * count), 2, 10);
        setEx('n', clamp(approxCount - 1, 1, 9));
      },
    });

    const summary: SummaryLine[] = [
      { text: `Interval [${m}, ${info.end}] (${count} terms)`, color: pal.blue, tag: 'int' },
      { text: `Peak: j* = ${info.uniqueMaxJ} (v₂ = ${info.kMax})`, color: pal.gold, tag: 'peak' },
      { text: `B = lcm(odds) = ${info.oddLcmB}`, color: pal.blue, size: 17.5, divider: true, tag: 'scale' },
      { text: `M = 2^${info.kMax - 1}·${info.oddLcmB} = ${info.multiplierM}`, color: pal.ink, size: 17, tag: 'scale' },
      {
        text: `M·H = ${info.integerSum} + ${info.oddNumerator}/2`,
        color: pal.red,
        divider: true,
        tag: 'done',
        highlight: stepIdx === 3 ? pal.red : undefined,
      },
      {
        text: `Odd/2 ∉ ℤ ⇒ H ∉ ℤ!`,
        color: pal.green,
        size: 18,
        tag: 'done',
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'HARMONIC 2-ADIC POLE',
      summary,
      hoverTag,
      20900
    );
  },
};
