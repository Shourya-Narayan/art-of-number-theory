import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeBalancedTernaryScale } from '../../engine/math/models/ch03';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 3: L3.4 (St. Petersburg 2000): Balanced Ternary Weighing of Powers of 3
// =========================================================================
const SCALE_PRESETS: Array<{ trits: number[]; label: string }> = [
  { trits: [1, -1, 0, 1, -1], label: 'Mixed Trial' },
  { trits: [1, 1, -1, 0, 1], label: 'Heavy Left' },
  { trits: [-1, -1, -1, -1, -1], label: 'All Right (Shift=0)' },
  { trits: [0, 1, -1, 1, 0], label: 'Sparse Balanced' },
];

export const balancedTernaryScaleProof: ProofModule = {
  id: 'balanced-ternary-scale',
  chapter: 3,
  badge: 'L3.4',
  title: 'Balanced Ternary 27-Weight Scale',
  stage: 'L3',
  hint: 'Click any weight tile 3^i to cycle Right (−1) → Aside (0) → Left (+1), or load a preset',
  slider: {
    label: 'Trial Preset',
    min: 0,
    max: SCALE_PRESETS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v, extra) => {
      const idx = clamp(Math.round(v), 0, SCALE_PRESETS.length - 1);
      const base = SCALE_PRESETS[idx].trits;
      const cur = base.map((d, i) => {
        const key = `t${i}`;
        return extra?.[key] !== undefined ? extra[key] : d;
      });
      const bt = computeBalancedTernaryScale(cur);
      return `W = ${bt.readingW >= 0 ? `+${bt.readingW}` : bt.readingW}`;
    },
  },
  steps: [
    {
      label: '1 · Pan Reading W = Σεᵢ3ⁱ',
      duration: 2400,
      chips: (v, extra) => {
        const idx = clamp(Math.round(v), 0, SCALE_PRESETS.length - 1);
        const cur = SCALE_PRESETS[idx].trits.map((d, i) => extra?.[`t${i}`] ?? d);
        const bt = computeBalancedTernaryScale(cur);
        return [
          { text: `W = L − R = ${bt.readingW}`, tag: 'bt-sum', tone: 'blue' },
          { text: `εᵢ ∈ {−1, 0, +1}`, tag: 'bt-sum', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Shift +(3^k−1)/2 Unpacks',
      duration: 2600,
      chips: (v, extra) => {
        const idx = clamp(Math.round(v), 0, SCALE_PRESETS.length - 1);
        const cur = SCALE_PRESETS[idx].trits.map((d, i) => extra?.[`t${i}`] ?? d);
        const bt = computeBalancedTernaryScale(cur);
        return [
          { text: `W + ${bt.offset} = ${bt.shiftedSum}`, tag: 'bt-dec', tone: 'gold' },
          { text: `Base 3: (${[...bt.base3Digits].reverse().join('')})₃`, tag: 'bt-dec', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · 3 Weighings: 3³=27 Codes',
      duration: 2600,
      chips: () => [
        { text: `Addresses vⱼ ∈ {−1, 0, +1}³`, tag: 'bt-up', tone: 'green' },
        { text: `27 distinct codewords!`, tag: 'bt-up', tone: 'green' },
      ],
    },
    {
      label: '4 · Lower Bound: 2 Fail',
      duration: 2800,
      isResult: true,
      chips: () => [
        { text: `2 weighings: ⌈27/9⌉ = 3 tied`, tag: 'bt-low', tone: 'violet' },
        { text: `Min weighings = 3`, tag: 'bt-low', tone: 'green' },
        { text: `□`, tone: 'green' },
      ],
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const idx = clamp(Math.round(param), 0, SCALE_PRESETS.length - 1);
    const curTrits = SCALE_PRESETS[idx].trits.map((d, i) =>
      extra?.[`t${i}`] !== undefined ? extra[`t${i}`] : d
    );
    const bt = computeBalancedTernaryScale(curTrits);
    const prog = easeOutCubic(t);

    // Preset pills at top
    const pillW = 108;
    const pillH = 24;
    const rowW = SCALE_PRESETS.length * pillW + (SCALE_PRESETS.length - 1) * 6;
    const pxStart = layout.leftCx - rowW / 2;
    const presetY = layout.safeTop + 2;
    SCALE_PRESETS.forEach((pr, i) => {
      const bx = pxStart + i * (pillW + 6);
      const isCur = idx === i;
      roughRoundRect(ctx, bx, presetY, pillW, pillH, 8, {
        fill: isCur ? pal.blueSoft : pal.cardBg,
        stroke: isCur ? pal.blue : pal.cardBorder,
        lw: isCur ? 2 : 1.2,
        seed: 34010 + i * 17,
      });
      handLabel(ctx, pr.label, bx + pillW / 2, presetY + pillH / 2, {
        size: 11,
        color: isCur ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `bt-preset-${i}`,
        x: bx,
        y: presetY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => {
          setParam?.(i);
          pr.trits.forEach((val, j) => setExtra?.(`t${j}`, val));
        },
      });
    });

    // Band 1: Balance Scale Visual (Left Pan (+1), Fulcrum Aside (0), Right Pan (-1))
    const scaleTopY = presetY + pillH + 18;
    const panW = 128;
    const panGap = 18;
    const totalPanW = 3 * panW + 2 * panGap;
    const panStartX = layout.leftCx - totalPanW / 2;

    const states = [
      { eps: 1, title: `LEFT PAN (+1)`, total: `${bt.leftSum}`, col: pal.green, soft: pal.greenSoft },
      { eps: 0, title: `ASIDE (0)`, total: `0`, col: pal.muted, soft: pal.cardBg },
      { eps: -1, title: `RIGHT PAN (−1)`, total: `${bt.rightSum}`, col: pal.red, soft: pal.redSoft },
    ];

    handLabel(
      ctx,
      `Interactive 5-Weight Model (scales identically to 27 weights 1..3²⁶) · Click weights below`,
      layout.leftCx,
      scaleTopY,
      { size: 12, color: pal.muted }
    );

    states.forEach((st, sIdx) => {
      const px = panStartX + sIdx * (panW + panGap);
      const py = scaleTopY + 14;
      roughRoundRect(ctx, px, py, panW, 64, 8, {
        fill: st.soft,
        stroke: st.col,
        lw: 1.8,
        seed: 34100 + sIdx * 29,
      });
      handLabel(ctx, st.title, px + panW / 2, py + 15, { size: 12, color: st.col });
      const placed = bt.weights
        .filter((_, wIdx) => bt.signedTrits[wIdx] === st.eps)
        .join(', ');
      handLabel(ctx, placed || 'empty', px + panW / 2, py + 36, { size: 13, color: pal.ink });
      if (st.eps !== 0) {
        handLabel(ctx, `Sum = ${st.total}`, px + panW / 2, py + 53, { size: 11.5, color: st.col });
      }
    });

    // Band 2: Clickable Weight Decoder Strip (MSB 3^4 .. LSB 1)
    const stripY = scaleTopY + 96;
    const tW = 70;
    const tGap = 10;
    const stripW = bt.weights.length * tW + (bt.weights.length - 1) * tGap;
    const tStartX = layout.leftCx - stripW / 2;

    handLabel(ctx, `Scale Reading W = ${bt.leftSum} − ${bt.rightSum} = ${bt.readingW}`, layout.leftCx, stripY, {
      size: 15,
      color: pal.blue,
    });

    const indicesMsb = [...bt.weights.keys()].reverse();
    indicesMsb.forEach((wIdx, posIdx) => {
      const tx = tStartX + posIdx * (tW + tGap);
      const ty = stripY + 14;
      const eps = bt.signedTrits[wIdx];
      const base3D = bt.base3Digits[wIdx];
      const tileFill = eps > 0 ? pal.greenSoft : eps < 0 ? pal.redSoft : pal.cardBg;
      const tileStroke = eps > 0 ? pal.green : eps < 0 ? pal.red : pal.cardBorder;

      roughRoundRect(ctx, tx, ty, tW, 68, 7, {
        fill: tileFill,
        stroke: hoverTag === `wt-${wIdx}` ? pal.gold : tileStroke,
        lw: hoverTag === `wt-${wIdx}` ? 2.6 : 1.7,
        seed: 34300 + posIdx * 19,
      });
      handLabel(ctx, `${bt.weights[wIdx]}`, tx + tW / 2, ty + 15, { size: 14.5, color: pal.ink });
      handLabel(
        ctx,
        `ε = ${eps > 0 ? '+1' : eps}`,
        tx + tW / 2,
        ty + 34,
        { size: 13.5, color: tileStroke }
      );
      if (stepIdx >= 1) {
        handLabel(ctx, `d=${base3D}`, tx + tW / 2, ty + 53, {
          size: 12.5,
          color: pal.gold,
          alpha: stepIdx === 1 ? prog : 1,
        });
      }

      registerRegion({
        id: `wt-${wIdx}`,
        x: tx,
        y: ty,
        w: tW,
        h: 68,
        cursor: 'pointer',
        onClick: () => {
          const next = eps === -1 ? 0 : eps === 0 ? 1 : -1;
          setExtra?.(`t${wIdx}`, next);
        },
      });
    });

    // Band 3: Step-dependent insight (Step 1 decoding, Step 2/3 27-codeword vs Pigeonhole)
    const botY = stripY + 98;
    const botW = Math.min(layout.leftW - 44, 460);
    roughRoundRect(ctx, layout.leftCx - botW / 2, botY, botW, 64, 8, {
      fill: stepIdx >= 2 ? pal.greenSoft : pal.goldSoft,
      stroke: stepIdx >= 2 ? pal.green : pal.gold,
      lw: 1.9,
      seed: 34700,
    });

    if (stepIdx <= 1) {
      const b3Msb = [...bt.base3Digits].reverse().join('');
      handLabel(
        ctx,
        `Shift + (3⁵−1)/2:  ${bt.readingW} + ${bt.offset} = ${bt.shiftedSum} = (${b3Msb})₃`,
        layout.leftCx,
        botY + 21,
        { size: 14, color: pal.ink }
      );
      handLabel(
        ctx,
        `Subtract 1 per base-3 digit → uniquely decodes every pan placement simultaneously!`,
        layout.leftCx,
        botY + 44,
        { size: 12, color: pal.gold }
      );
    } else if (stepIdx === 2) {
      handLabel(
        ctx,
        `3 Weighings assign each of 27 objects a unique address (v₁,v₂,v₃) ∈ {−1, 0, +1}³`,
        layout.leftCx,
        botY + 21,
        { size: 13.5, color: pal.green }
      );
      handLabel(
        ctx,
        `Reading (W₁, W₂, W₃) maps every true power 3ⁱ directly back to its object!`,
        layout.leftCx,
        botY + 44,
        { size: 12.5, color: pal.ink }
      );
    } else {
      roughArrow(ctx, layout.leftCx - 180, botY + 32, layout.leftCx - 166, botY + 32, {
        stroke: pal.violet,
        lw: 2,
        headSize: 6,
        seed: 34800,
      });
      handLabel(
        ctx,
        `Why 2 weighings fail: Round 1 leaves ≥ ⌈27/3⌉ = 9 in one pan; Round 2 leaves ≥ ⌈9/3⌉ = 3 tied!`,
        layout.leftCx + 4,
        botY + 21,
        { size: 12.5, color: pal.violet }
      );
      handLabel(
        ctx,
        `No adaptive split breaks a 9-element tie into singletons in 1 step ⇒ Minimum = 3 weighings ✓`,
        layout.leftCx,
        botY + 44,
        { size: 12.5, color: pal.green }
      );
    }
    roughLine(ctx, layout.leftCx - botW / 2 + 12, botY + 64, layout.leftCx + botW / 2 - 12, botY + 64, {
      stroke: pal.ghost,
      lw: 0.8,
      seed: 34850,
    });

    const b3Str = [...bt.base3Digits].reverse().join('');
    const summary: SummaryLine[] = [
      { text: `Scale reading W = ${bt.readingW}`, color: pal.blue, tag: 'bt-sum' },
      { text: `Shift + ${bt.offset} = ${bt.shiftedSum} = (${b3Str})₃`, color: pal.gold, size: 16, tag: 'bt-dec', highlight: stepIdx === 1 ? pal.gold : undefined },
      { text: `dᵢ − 1 recovers ε ∈ {−1, 0, +1}^k`, color: pal.ink, size: 15.5, divider: true, tag: 'bt-dec' },
      { text: `27 weights: 3 weighings → 3³ codes`, color: pal.green, size: 16.5, tag: 'bt-up', highlight: stepIdx === 2 ? pal.green : undefined },
      { text: `2 weighings ⇒ ≥ ⌈27/9⌉ = 3 tied!`, color: pal.violet, size: 16, tag: 'bt-low' },
      { text: `Minimum weighings = 3  ✓`, color: pal.green, size: 18, divider: true, tag: 'bt-low', highlight: stepIdx === 3 ? pal.green : undefined },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'BALANCED TERNARY SCALE',
      summary,
      hoverTag,
      34900
    );
  },
};
