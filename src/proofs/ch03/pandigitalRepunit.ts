import { clamp, easeOutCubic } from '../../engine/math/core';
import { computePandigitalBlocks } from '../../engine/math/models/ch03';
import {
  drawSummaryCard,
  handLabel,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 3: WE 3.22 (Fig 3.4): Pandigital 10-Digit Multiples of 11111
// =========================================================================
const PAIR_BASE_CONFIGS: Array<{ top: number[]; label: string }> = [
  { top: [1, 0, 2, 3, 4], label: '10234 + 89765' },
  { top: [4, 2, 0, 3, 1], label: '42031 + 57968' },
  { top: [9, 8, 7, 6, 5], label: '98765 + 01234' },
  { top: [0, 1, 2, 3, 4], label: 'a=0 Trap (9-digit)' },
];

export const pandigitalRepunitProof: ProofModule = {
  id: 'pandigital-repunit',
  chapter: 3,
  badge: 'WE 3.22',
  title: 'Pandigital X + Y = 99999 Pairs',
  stage: 'Ex',
  hint: 'Click any column to swap d ↔ 9−d between X and Y, or test the leading-zero trap',
  slider: {
    label: 'Block Preset',
    min: 0,
    max: PAIR_BASE_CONFIGS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v, extra) => {
      const cfg = PAIR_BASE_CONFIGS[clamp(Math.round(v), 0, PAIR_BASE_CONFIGS.length - 1)];
      const pan = computePandigitalBlocks(cfg.top, extra?.flipMask ?? 0);
      return `${String(pan.X).padStart(5, '0')} + ${String(pan.Y).padStart(5, '0')}`;
    },
  },
  defaultExtra: { flipMask: 0 },
  steps: [
    {
      label: '1 · 11111 → 99999 via S=45',
      duration: 2400,
      chips: () => [
        { text: `S(N) = 0+…+9 = 45 ⇒ 9 | N`, tag: 'pan-99999', tone: 'blue' },
        { text: `gcd(9,11111)=1 ⇒ 99999 | N`, tag: 'pan-99999', tone: 'blue' },
      ],
    },
    {
      label: '2 · Fold X + Y = 99999',
      duration: 2500,
      chips: (val, extra) => {
        const cfg = PAIR_BASE_CONFIGS[clamp(Math.round(val), 0, PAIR_BASE_CONFIGS.length - 1)];
        const pan = computePandigitalBlocks(cfg.top, extra?.flipMask ?? 0);
        return [
          { text: `X = ${String(pan.X).padStart(5, '0')}, Y = ${String(pan.Y).padStart(5, '0')}`, tag: 'pan-split', tone: 'violet' },
          { text: `10⁵X + Y ≡ X + Y = 99999`, tag: 'pan-split', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Max Sum ≤ 17 ⇒ 0 Carries',
      duration: 2600,
      chips: () => [
        { text: `Max pair 8+9 = 17 < 19`, tag: 'pan-nocarry', tone: 'gold' },
        { text: `Every column sums to 9`, tag: 'pan-nocarry', tone: 'green' },
      ],
    },
    {
      label: '4 · Count 9/10 · 5!·2⁵ = 3456',
      duration: 2800,
      isResult: true,
      chips: (val, extra) => {
        const cfg = PAIR_BASE_CONFIGS[clamp(Math.round(val), 0, PAIR_BASE_CONFIGS.length - 1)];
        const pan = computePandigitalBlocks(cfg.top, extra?.flipMask ?? 0);
        return [
          { text: pan.isValid10Digit ? `10 digits ✓ · ${pan.quotient11111}·11111` : `Starts with 0 (excluded!)`, tag: 'pan-count', tone: pan.isValid10Digit ? 'green' : 'red' },
          { text: `Total valid = 3456`, tag: 'pan-count', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const cfgIdx = clamp(Math.round(param), 0, PAIR_BASE_CONFIGS.length - 1);
    const cfg = PAIR_BASE_CONFIGS[cfgIdx];
    const flipMask = extra?.flipMask ?? 0;
    const pan = computePandigitalBlocks(cfg.top, flipMask);
    const prog = easeOutCubic(t);

    // Preset pills above
    const pillW = 114;
    const pillH = 24;
    const rowW = PAIR_BASE_CONFIGS.length * pillW + (PAIR_BASE_CONFIGS.length - 1) * 6;
    const pxStart = layout.leftCx - rowW / 2;
    const presetY = layout.safeTop + 2;
    PAIR_BASE_CONFIGS.forEach((pr, idx) => {
      const bx = pxStart + idx * (pillW + 6);
      const isCur = cfgIdx === idx;
      roughRoundRect(ctx, bx, presetY, pillW, pillH, 8, {
        fill: isCur ? pal.blueSoft : pal.cardBg,
        stroke: isCur ? pal.blue : pal.cardBorder,
        lw: isCur ? 2 : 1.2,
        seed: 32210 + idx * 17,
      });
      handLabel(ctx, pr.label, bx + pillW / 2, presetY + pillH / 2, {
        size: 11,
        color: isCur ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `pan-preset-${idx}`,
        x: bx,
        y: presetY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => {
          setParam?.(idx);
          setExtra?.('flipMask', 0);
        },
      });
    });

    // Band 1: 10-digit N = [X | Y] strip
    const stripW = Math.min(layout.leftW - 44, 460);
    const dW = stripW / 10.6;
    const stripX = layout.leftCx - (10 * dW + dW * 0.6) / 2;
    const stripY = presetY + pillH + 22;

    handLabel(
      ctx,
      `10-Digit String N = ${pan.fullString}   (Click any column below to flip d ↔ 9−d)`,
      layout.leftCx,
      stripY - 8,
      { size: 12.5, color: pal.muted }
    );

    const digitsAll = [...pan.topDigits, ...pan.botDigits];
    const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
    digitsAll.forEach((dig, i) => {
      const gapExtra = i >= 5 ? dW * 0.55 : 0;
      const bx = stripX + i * dW + gapExtra;
      const isLeadingZeroTrap = i === 0 && dig === 0;
      const colFill = isLeadingZeroTrap ? pal.redSoft : i < 5 ? pal.blueSoft : pal.violetSoft;
      const colStroke = isLeadingZeroTrap ? pal.red : i < 5 ? pal.blue : pal.violet;
      roughRoundRect(ctx, bx + 2, stripY + 4, dW - 4, 34, 5, {
        fill: colFill,
        stroke: colStroke,
        lw: isLeadingZeroTrap ? 2.4 : 1.5,
        seed: 32300 + i * 19,
      });
      handLabel(ctx, `${dig}`, bx + dW / 2, stripY + 21, {
        size: 16.5,
        color: colStroke,
      });
      handLabel(ctx, letters[i], bx + dW / 2, stripY + 47, {
        size: 11,
        color: pal.muted,
      });
    });

    // Band 2: Interactive 5-Column Zero-Carry Tableau X + Y = 99999
    const colW = 54;
    const colGap = 12;
    const tabW = 5 * colW + 4 * colGap;
    const tabX = layout.leftCx - tabW / 2 + 12;
    const rowTopY = stripY + 72;
    const rowBotY = rowTopY + 46;
    const addLineY = rowBotY + 46;
    const rowResY = addLineY + 10;

    handLabel(ctx, `X:`, tabX - 18, rowTopY + 18, { size: 15, color: pal.blue, align: 'right' });
    handLabel(ctx, `+ Y:`, tabX - 18, rowBotY + 18, { size: 15, color: pal.violet, align: 'right' });
    handLabel(ctx, `sum:`, tabX - 18, rowResY + 18, { size: 15, color: pal.green, align: 'right' });

    const tabAlpha = stepIdx === 0 ? 0.35 : stepIdx === 1 ? prog : 1;
    for (let i = 0; i < 5; i++) {
      const cx = tabX + i * (colW + colGap);
      const td = pan.topDigits[i];
      const bd = pan.botDigits[i];
      const leadZero = i === 0 && td === 0;
      const isColHover = hoverTag === `pancol-${i}`;

      roughRoundRect(ctx, cx, rowTopY, colW, 38, 7, {
        fill: leadZero ? pal.redSoft : pal.blueSoft,
        stroke: leadZero ? pal.red : isColHover ? pal.gold : pal.blue,
        lw: isColHover || leadZero ? 2.5 : 1.7,
        alpha: tabAlpha,
        seed: 32400 + i * 23,
      });
      handLabel(ctx, `${td}`, cx + colW / 2, rowTopY + 19, {
        size: 18,
        color: leadZero ? pal.red : pal.blue,
        alpha: tabAlpha,
      });

      roughRoundRect(ctx, cx, rowBotY, colW, 38, 7, {
        fill: pal.violetSoft,
        stroke: isColHover ? pal.gold : pal.violet,
        lw: isColHover ? 2.5 : 1.7,
        alpha: tabAlpha,
        seed: 32500 + i * 23,
      });
      handLabel(ctx, `${bd}`, cx + colW / 2, rowBotY + 19, {
        size: 18,
        color: pal.violet,
        alpha: tabAlpha,
      });

      roughRoundRect(ctx, cx, rowResY, colW, 36, 7, {
        fill: pal.greenSoft,
        stroke: hoverTag === 'pan-nocarry' ? pal.gold : pal.green,
        lw: stepIdx >= 2 ? 2.1 : 1.4,
        alpha: stepIdx >= 2 ? 1 : 0.4,
        seed: 32600 + i * 23,
      });
      handLabel(ctx, `9`, cx + colW / 2, rowResY + 18, {
        size: 18,
        color: pal.green,
        alpha: stepIdx >= 2 ? 1 : 0.45,
      });

      if (stepIdx >= 2) {
        handLabel(ctx, `c=0`, cx + colW / 2, rowTopY - 11, {
          size: 11,
          color: pal.gold,
          alpha: stepIdx === 2 ? prog : 1,
        });
      }

      // Clickable column swaps d <-> 9-d
      registerRegion({
        id: `pancol-${i}`,
        x: cx,
        y: rowTopY,
        w: colW,
        h: rowBotY + 38 - rowTopY,
        cursor: 'pointer',
        onClick: () => setExtra?.('flipMask', flipMask ^ (1 << i)),
      });
    }

    roughLine(ctx, tabX - 10, addLineY, tabX + tabW + 10, addLineY, {
      stroke: pal.ink,
      lw: 2,
      alpha: tabAlpha,
      seed: 32700,
    });

    // Bottom Verdict / Count Box
    const footY = rowResY + 50;
    const footW = Math.min(layout.leftW - 44, 460);
    roughRoundRect(ctx, layout.leftCx - footW / 2, footY, footW, 48, 8, {
      fill: pan.isValid10Digit ? pal.greenSoft : pal.redSoft,
      stroke: pan.isValid10Digit ? pal.green : pal.red,
      lw: 1.9,
      seed: 32800,
    });
    handLabel(
      ctx,
      pan.isValid10Digit
        ? `N = ${pan.fullString} = 11111 · ${pan.quotient11111}  (Valid 10-digit ✓)`
        : `a = 0 trap! N = ${pan.fullString} has only 9 digits (excluded from 3840 → 3456)`,
      layout.leftCx,
      footY + 16,
      { size: 13.5, color: pan.isValid10Digit ? pal.green : pal.red }
    );
    handLabel(
      ctx,
      `5 pairs {0,9},{1,8},{2,7},{3,6},{4,5} ⇒ 5!·2⁵ = 3840 strings ⇒ 9/10·3840 = 3456`,
      layout.leftCx,
      footY + 35,
      { size: 12, color: pal.ink }
    );

    const summary: SummaryLine[] = [
      { text: `S(N) = 0+…+9 = 45 ⇒ 9 | N`, color: pal.blue, tag: 'pan-99999' },
      { text: `9·11111 = 99999 | N`, color: pal.blue, size: 17.5, tag: 'pan-99999' },
      {
        text: `${String(pan.X).padStart(5, '0')} + ${String(pan.Y).padStart(5, '0')} = 99999`,
        color: pal.violet,
        size: 16.5,
        divider: true,
        tag: 'pan-split',
        highlight: stepIdx === 1 ? pal.violet : undefined,
      },
      {
        text: `Distinct max 8+9 = 17 < 19 ⇒ 0 carries`,
        color: pal.gold,
        size: 15.5,
        tag: 'pan-nocarry',
        highlight: stepIdx === 2 ? pal.gold : undefined,
      },
      {
        text: `5 pairs ⇒ 5!·2⁵ = 3840 (incl. a=0)`,
        color: pal.ink,
        size: 16,
        divider: true,
        tag: 'pan-count',
      },
      {
        text: `Exclude a=0 (384) ⇒ 3456 ✓`,
        color: pal.green,
        size: 18,
        tag: 'pan-count',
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
      'PANDIGITAL 99999 PAIRS',
      summary,
      hoverTag,
      32900
    );
  },
};
