import { clamp, easeOutCubic } from '../../engine/math/core';
import {
  computeStageBox,
  drawNumberLine,
  drawPillBar,
  type NumberLineMark,
} from '../../engine/canvasUi';
import { computeIdealRuler } from '../../engine/math/models/ch01';
import {
  drawSummaryCard,
  handLabel,
  roughCurvedArrow,
  roughLine,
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
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      IDEAL_PRESETS.map((pr, idx) => ({
        id: `ideal-preset-${idx}`,
        label: pr.label,
        active: a === pr.a && b === pr.b,
        tone: 'blue',
        onClick: () => {
          setParam?.(pr.a);
          setExtra?.('b', pr.b);
        },
      })),
      registerRegion,
      { y: layout.safeTop + 2, pillW: 104, pillH: 24, gap: 8, fontSize: 12, seedBase: 18050, seedStep: 17 }
    );

    // 4 ruler tracks spanning [-limit, limit]
    const stage = computeStageBox(layout, {
      topY: pillBot + 24,
      bottomPad: 28,
      sidePad: 18,
    });
    const labelMargin = Math.min(86, Math.max(66, stage.w * 0.18));
    const trackX0 = stage.x + labelMargin;
    const trackW = Math.max(140, stage.w - labelMargin - 8);
    const trackGap = clamp((stage.h - 24) / 3, 46, 82);
    const yA = stage.y + 8;
    const yB = yA + trackGap;
    const ySum = yA + trackGap * 2;
    const yInt = yA + trackGap * 3;
    const toTrackX = (n: number) => trackX0 + ((n + limit) / (2 * limit)) * trackW;

    // Subtle vertical zero guide (trimmed to visible tracks; each track already labels its own 0)
    const zeroX = toTrackX(0);
    const zeroGuideBottom = stepIdx >= 3 ? yInt + 6 : stepIdx >= 2 ? ySum + 6 : yB + 12;
    roughLine(ctx, zeroX, yA - 18, zeroX, zeroGuideBottom, {
      stroke: pal.ghost,
      lw: 1.4,
      dash: [4, 4],
      seed: 18100,
    });

    const drawRulerTrack = (
      y: number,
      label: string,
      marks: number[],
      color: string,
      alpha: number,
      tagName: string,
      seedBase: number,
      largeDots = false
    ) => {
      const spot = hoverTag === tagName;
      const dim = Boolean(hoverTag && hoverTag !== tagName);
      const effAlpha = alpha * (dim ? 0.25 : 1);
      const showLabels = marks.length <= 15;
      const nlMarks: NumberLineMark[] = marks.map((m, i) => {
        const showLbl =
          showLabels ||
          m === 0 ||
          m === a ||
          m === b ||
          Math.abs(m) === info.lcmVal ||
          (i % 5 === 0 && marks.length > 15);
        return {
          value: m,
          label: showLbl ? `${m}` : undefined,
          labelPosition: 'below',
          color: m === 0 ? pal.ink : color,
          radius: largeDots || m === 0 ? 5.8 : spot ? 5.2 : 4.2,
          style: 'dot',
        };
      });

      return drawNumberLine(
        ctx,
        pal,
        registerRegion,
        {
          x: trackX0,
          y,
          w: trackW,
          min: -limit,
          max: limit,
          trackLabel: label,
          stroke: spot ? color : pal.muted,
          lw: spot ? 2.4 : 1.6,
          alpha: effAlpha,
          labelFontSize: 13,
          seedBase,
        },
        nlMarks
      );
    };

    const { toX } = drawRulerTrack(yA, `${a}ℤ`, info.marksA, pal.blue, 1, 'idealA', 18200, true);
    drawRulerTrack(yB, `${b}ℤ`, info.marksB, pal.violet, 1, 'idealB', 18300, true);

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
        trackX0 + trackW / 2,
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
        text: `Intersect: ${a}ℤ ∩ ${b}ℤ = ${info.lcmVal}ℤ`,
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
