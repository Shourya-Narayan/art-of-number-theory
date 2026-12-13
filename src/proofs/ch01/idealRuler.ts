import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeIdealRuler } from '../../engine/math/models/ch01';
import {
  dotPoint,
  drawSummaryCard,
  handLabel,
  roughCurvedArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 1: Thm 1.15 (Fig 1.4): Ideal Subgroups aZ + bZ = gcd*Z & aZ ∩ bZ = lcm*Z
// =========================================================================
const IDEAL_PRESETS: Array<{ a: number; b: number; label: string }> = [
  { a: 6, b: 10, label: '(6, 10) Fig 1.4' },
  { a: 4, b: 6, label: '(4, 6)' },
  { a: 9, b: 12, label: '(9, 12)' },
  { a: 5, b: 7, label: '(5, 7) Coprime' },
];

function getIdealPair(param: number, extra?: Record<string, number>): { a: number; b: number } {
  return {
    a: clamp(Math.round(param), 2, 12),
    b: clamp(Math.round(extra?.b ?? 10), 2, 15),
  };
}

export const idealRulerProof: ProofModule = {
  id: 'ideal-ruler',
  chapter: 1,
  badge: 'Thm 1.15',
  title: 'Ideal Subgroups aℤ + bℤ = gcd·ℤ',
  stage: 'Thm',
  hint: 'Slide a or click a preset pair (a, b)',
  slider: {
    label: 'Generator a',
    min: 2,
    max: 12,
    step: 1,
    defaultValue: 6,
    formatValue: (v, extra) => {
      const b = clamp(Math.round(extra?.b ?? 10), 2, 15);
      return `a=${Math.round(v)}, b=${b}`;
    },
  },
  defaultExtra: { b: 10 },
  steps: [
    {
      label: '1 · Multiples aℤ & bℤ',
      duration: 2400,
      chips: (param, extra) => {
        const { a, b } = getIdealPair(param, extra);
        return [
          { text: `${a}ℤ = {…, 0, ±${a}, ±${2 * a}, …}`, tag: 'idealA', tone: 'blue' },
          { text: `${b}ℤ = {…, 0, ±${b}, ±${2 * b}, …}`, tag: 'idealB', tone: 'violet' },
        ];
      },
    },
    {
      label: '2 · Minimal Gap d',
      duration: 2600,
      chips: (param, extra) => {
        const { a, b } = getIdealPair(param, extra);
        const info = computeIdealRuler(a, b);
        return [
          { text: `d = min(I ∩ ℤ>0) = ${info.d}`, tag: 'gen', tone: 'gold' },
          { text: `${a}(${info.bezoutX}) + ${b}(${info.bezoutY}) = ${info.d}`, tag: 'gen', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Sum aℤ + bℤ = dℤ',
      duration: 2600,
      chips: (param, extra) => {
        const { a, b } = getIdealPair(param, extra);
        const info = computeIdealRuler(a, b);
        return [
          { text: `${a}ℤ + ${b}ℤ = ${info.d}ℤ`, tag: 'sum', tone: 'green' },
          { text: `Every k·${info.d} reachable`, tag: 'sum', tone: 'blue' },
        ];
      },
    },
    {
      label: '4 · Intersection ∩ = lcm·ℤ',
      duration: 2800,
      isResult: true,
      chips: (param, extra) => {
        const { a, b } = getIdealPair(param, extra);
        const info = computeIdealRuler(a, b);
        return [
          { text: `${a}ℤ ∩ ${b}ℤ = ${info.lcmVal}ℤ`, tag: 'inter', tone: 'green' },
          { text: `gcd·lcm = ${info.d}·${info.lcmVal} = ${a * b}`, tag: 'inter', tone: 'violet' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const { a, b } = getIdealPair(param, extra);
    const provisional = computeIdealRuler(a, b, 30);
    const limit = provisional.lcmVal <= 40 ? Math.max(30, provisional.lcmVal) : 30;
    const info = computeIdealRuler(a, b, limit);
    const prog = easeOutCubic(t);

    // Preset pills at top
    const pillW = 104;
    const pillH = 24;
    const rowW = IDEAL_PRESETS.length * pillW + (IDEAL_PRESETS.length - 1) * 8;
    const pxStart = layout.leftCx - rowW / 2;
    const presetY = layout.safeTop + 2;
    IDEAL_PRESETS.forEach((pr, idx) => {
      const bx = pxStart + idx * (pillW + 8);
      const active = a === pr.a && b === pr.b;
      roughRoundRect(ctx, bx, presetY, pillW, pillH, 8, {
        fill: active ? pal.blueSoft : pal.cardBg,
        stroke: active ? pal.blue : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 18050 + idx * 17,
      });
      handLabel(ctx, pr.label, bx + pillW / 2, presetY + pillH / 2, {
        size: 12,
        color: active ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `ideal-preset-${idx}`,
        x: bx,
        y: presetY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => {
          setParam?.(pr.a);
          setExtra?.('b', pr.b);
        },
      });
    });

    // 4 ruler tracks spanning [-limit, limit]
    const trackX0 = layout.leftX + 82;
    const trackW = Math.max(200, layout.leftW - 108);
    const toX = (n: number) => trackX0 + ((n + limit) / (2 * limit)) * trackW;

    const tracksTop = layout.safeTop + 56;
    const trackGap = clamp((layout.safeH - 120) / 4, 54, 82);
    const yA = tracksTop;
    const yB = tracksTop + trackGap;
    const ySum = tracksTop + trackGap * 2;
    const yInt = tracksTop + trackGap * 3;

    // Subtle vertical zero axis
    const zeroX = toX(0);
    roughLine(ctx, zeroX, yA - 20, zeroX, yInt + 24, {
      stroke: pal.ghost,
      lw: 1.4,
      dash: [4, 4],
      seed: 18100,
    });
    handLabel(ctx, `0`, zeroX, yInt + 36, { size: 14, color: pal.muted });

    const drawRulerTrack = (
      y: number,
      label: string,
      marks: number[],
      color: string,
      soft: string,
      alpha: number,
      tagName: string,
      seedBase: number,
      largeDots = false
    ) => {
      const spot = hoverTag === tagName;
      const dim = Boolean(hoverTag && hoverTag !== tagName);
      const effAlpha = alpha * (dim ? 0.25 : 1);
      ctx.save();
      ctx.globalAlpha = effAlpha;

      handLabel(ctx, label, trackX0 - 12, y, {
        size: 16,
        color: spot ? color : pal.ink,
        align: 'right',
        halo: pal.halo,
      });
      roughLine(ctx, trackX0, y, trackX0 + trackW, y, {
        stroke: spot ? color : pal.ghost,
        lw: spot ? 2.4 : 1.6,
        seed: seedBase,
      });

      const showLabels = marks.length <= 15;
      marks.forEach((m, i) => {
        const mx = toX(m);
        dotPoint(ctx, mx, y, largeDots || m === 0 ? 5.8 : 4.2, color, pal.bg, 1.5);
        if (showLabels || m === 0 || m === a || m === b || Math.abs(m) === info.lcmVal || (i % 5 === 0 && marks.length > 15)) {
          handLabel(ctx, `${m}`, mx, y + 15, {
            size: m === 0 || Math.abs(m) === info.lcmVal ? 13 : 11.5,
            color: m === 0 ? pal.ink : color,
            halo: pal.halo,
          });
        } else if (spot) {
          roughRoundRect(ctx, mx - 5, y - 5, 10, 10, 5, {
            fill: soft,
            stroke: color,
            lw: 1.2,
            seed: seedBase + i,
          });
        }
      });
      ctx.restore();
    };

    drawRulerTrack(yA, `${a}ℤ`, info.marksA, pal.blue, pal.blueSoft, 1, 'idealA', 18200, true);
    drawRulerTrack(yB, `${b}ℤ`, info.marksB, pal.violet, pal.violetSoft, 1, 'idealB', 18300, true);

    // Step 1: Subtraction / Bézout gap arrow producing minimal positive d = gcd(a, b)
    if (stepIdx >= 1) {
      const gAlpha = stepIdx === 1 ? prog : 0.85;
      const [axX, bxX, dxX] = [toX(a), toX(b), toX(info.d)];
      const minX = Math.min(axX, bxX);
      const maxX = Math.max(axX, bxX);
      ctx.save();
      ctx.globalAlpha = gAlpha;
      roughCurvedArrow(ctx, maxX, yA + 8, (minX + maxX) / 2, (yA + yB) / 2, dxX, ySum - 10, {
        stroke: pal.gold,
        lw: hoverTag === 'gen' ? 3 : 2.1,
        headSize: 7.5,
        progress: stepIdx === 1 ? prog : 1,
        seed: 18350,
      });
      handLabel(
        ctx,
        `min gap d = ${a}(${info.bezoutX}) + ${b}(${info.bezoutY}) = ${info.d}`,
        layout.leftCx,
        (yA + yB) / 2,
        { size: 15, color: pal.gold, halo: pal.halo }
      );
      ctx.restore();
    }

    // Step 2+: Ideal Sum Track aZ + bZ = dZ
    if (stepIdx >= 2) {
      drawRulerTrack(
        ySum,
        `${a}ℤ+${b}ℤ`,
        info.marksSum,
        pal.gold,
        pal.goldSoft,
        stepIdx === 2 ? prog : 1,
        'sum',
        18400,
        info.d > 2
      );
    }

    // Step 3: Ideal Intersection Track aZ ∩ bZ = lcm*Z + vertical coincidence guides
    if (stepIdx >= 3) {
      drawRulerTrack(
        yInt,
        `${a}ℤ∩${b}ℤ`,
        info.marksIntersection,
        pal.green,
        pal.greenSoft,
        prog,
        'inter',
        18500,
        true
      );
      for (const hit of info.marksIntersection) {
        const hx = toX(hit);
        roughLine(ctx, hx, yA + 6, hx, yInt - 6, {
          stroke: pal.green,
          lw: hoverTag === 'inter' ? 2.4 : 1.5,
          dash: [4, 4],
          alpha: 0.72 * prog,
          seed: 18600 + hit,
        });
      }
    }

    const summary: SummaryLine[] = [
      { text: `Ideals: ${a}ℤ and ${b}ℤ`, color: pal.blue, tag: 'idealA' },
      { text: `Bézout: ${a}(${info.bezoutX})+${b}(${info.bezoutY})=${info.d}`, color: pal.gold, size: 17, tag: 'gen' },
      { text: `Sum: ${a}ℤ + ${b}ℤ = ${info.d}ℤ`, color: pal.gold, divider: true, tag: 'sum' },
      { text: `Min positive gap = gcd = ${info.d}`, color: pal.ink, size: 17.5, tag: 'gen' },
      {
        text: `Cap: ${a}ℤ ∩ ${b}ℤ = ${info.lcmVal}ℤ`,
        color: pal.green,
        divider: true,
        tag: 'inter',
        highlight: stepIdx === 3 ? pal.green : undefined,
      },
      {
        text: `Check: ${info.d}·${info.lcmVal} = ${a * b}`,
        color: pal.violet,
        size: 18,
        tag: 'inter',
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'IDEALS OF ℤ (THM 1.15)',
      summary,
      hoverTag,
      18900
    );
  },
};
