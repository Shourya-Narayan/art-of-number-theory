import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeDivisorTelescope } from '../../engine/math/models/ch02';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 2: L3.5 (Fig 2.7 · IMO 1998 P3): Binary-Exponent Telescoping Chain
// =========================================================================
const IMO98_PRESETS: Array<{ k: number; label: string }> = [
  { k: 3, label: 'k = 3 (u=1)' },
  { k: 5, label: 'k = 5 (u=3)' },
  { k: 7, label: 'k = 7 (m=3)' },
  { k: 11, label: 'k = 11 (u=3)' },
];

export const divisorTelescopeProof: ProofModule = {
  id: 'divisor-telescope',
  chapter: 2,
  badge: 'L3.5',
  title: 'IMO 98 P3: τ(n²)/τ(n) Telescope',
  stage: 'L3',
  hint: 'Pick odd target k ∈ [3..15] to watch k+1 = 2^m·u build a telescoping prime-power chain',
  slider: {
    label: 'Odd Target k',
    min: 3,
    max: 15,
    step: 2,
    defaultValue: 5,
    formatValue: (v) => {
      let k = clamp(Math.round(v), 3, 15);
      if (k % 2 === 0) k += 1;
      return `k = ${k} · (k+1=${k + 1})`;
    },
  },
  steps: [
    {
      label: '1 · k Odd & Binary Split',
      duration: 2400,
      chips: (val) => {
        const tel = computeDivisorTelescope(clamp(Math.round(val), 3, 15));
        const lvl = tel.levels[0];
        return [
          { text: `τ(n²) odd ⇒ k odd`, tag: 'split', tone: 'blue' },
          { text: `${tel.k}+1 = 2^${lvl.m}·${lvl.nextU}`, tag: 'split', tone: 'gold' },
        ];
      },
    },
    {
      label: '2 · Doubling Block N',
      duration: 2600,
      chips: (val) => {
        const tel = computeDivisorTelescope(clamp(Math.round(val), 3, 15));
        const lvl = tel.levels[0];
        return [
          { text: `a = (2^${lvl.m}−1)·${lvl.nextU}−1 = ${lvl.a}`, tag: 'tele', tone: 'gold' },
          { text: `Exponents: ${lvl.factors.map((f) => f.exp).join(', ')}`, tag: 'tele', tone: 'blue' },
        ];
      },
    },
    {
      label: '3 · Diagonal Collapse k/u',
      duration: 2600,
      chips: (val) => {
        const tel = computeDivisorTelescope(clamp(Math.round(val), 3, 15));
        const lvl = tel.levels[0];
        return [
          { text: `Telescopes → ${lvl.blockRatioNum}/${lvl.blockRatioDen}`, tag: 'hit', tone: 'gold' },
          { text: `= ${tel.k}/${lvl.nextU}`, tag: 'hit', tone: 'green' },
        ];
      },
    },
    {
      label: '4 · Stack Fresh Primes',
      duration: 2800,
      isResult: true,
      chips: (val) => {
        const tel = computeDivisorTelescope(clamp(Math.round(val), 3, 15));
        return [
          { text: `n = ${tel.terms.map((t) => `${t.prime}^${t.exp}`).join('·')}`, tag: 'done', tone: 'green' },
          { text: `τ(n²)/τ(n) = ${tel.tauN2RatioCheck}`, tag: 'done', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const k = clamp(Math.round(param), 3, 15);
    const tel = computeDivisorTelescope(k);
    const lvl0 = tel.levels[0];
    const prog = easeOutCubic(t);

    // Preset pills at top
    const pillW = 104;
    const pillH = 24;
    const rowW = IMO98_PRESETS.length * pillW + (IMO98_PRESETS.length - 1) * 7;
    const pxStart = layout.leftCx - rowW / 2;
    const presetY = layout.safeTop + 2;
    IMO98_PRESETS.forEach((pr, idx) => {
      const bx = pxStart + idx * (pillW + 7);
      const isCur = tel.k === pr.k;
      roughRoundRect(ctx, bx, presetY, pillW, pillH, 8, {
        fill: isCur ? pal.blueSoft : pal.cardBg,
        stroke: isCur ? pal.blue : pal.cardBorder,
        lw: isCur ? 2 : 1.2,
        seed: 35010 + idx * 17,
      });
      handLabel(ctx, pr.label, bx + pillW / 2, presetY + pillH / 2, {
        size: 12,
        color: isCur ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `imo-preset-${pr.k}`,
        x: bx,
        y: presetY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setParam?.(pr.k),
      });
    });

    // Band 1: 2-adic Reduction Header Box
    const stripW = Math.min(layout.leftW - 56, 480);
    const stripX = layout.leftCx - stripW / 2;
    const hdrY = presetY + pillH + 18;
    roughRoundRect(ctx, stripX, hdrY, stripW, 44, 8, {
      fill: pal.blueSoft,
      stroke: hoverTag === 'split' ? pal.blue : pal.cardBorder,
      lw: hoverTag === 'split' ? 2.6 : 1.6,
      seed: 35100,
    });
    handLabel(
      ctx,
      `k + 1 = ${tel.k + 1} = 2^${lvl0.m} · ${lvl0.nextU}   ⇒   a = (2^${lvl0.m} − 1)·${lvl0.nextU} − 1 = ${lvl0.a}`,
      layout.leftCx,
      hdrY + 22,
      { size: 15, color: pal.blue }
    );

    // Band 2: Binary-Exponent Telescoping Domino Cards for lvl0
    const cardsY = hdrY + 66;
    const mCount = lvl0.factors.length;
    const cardW = clamp((stripW - (mCount - 1) * 14) / Math.max(1, mCount), 84, 150);
    const cardH = 82;
    const totalCardsW = mCount * cardW + (mCount - 1) * 14;
    const cStartX = layout.leftCx - totalCardsW / 2;

    handLabel(
      ctx,
      `First Telescope Block (${mCount} fresh prime${mCount === 1 ? '' : 's'} · doubling exponents):`,
      layout.leftCx,
      cardsY - 8,
      { size: 13.5, color: pal.ink }
    );

    const blockAlpha = stepIdx >= 1 ? (stepIdx === 1 ? prog : 1) : 0.35;
    lvl0.factors.forEach((f, j) => {
      const cx = cStartX + j * (cardW + 14);
      const cy = cardsY + 8;
      roughRoundRect(ctx, cx, cy, cardW, cardH, 8, {
        fill: pal.cardBg,
        stroke: hoverTag === 'tele' ? pal.gold : pal.cardBorder,
        lw: hoverTag === 'tele' ? 2.5 : 1.6,
        alpha: blockAlpha,
        seed: 35200 + j * 23,
      });

      // Top badge: q_j^exp
      handLabel(ctx, `q${j}^${f.exp}`, cx + cardW / 2, cy + 16, {
        size: 13.5,
        color: pal.blue,
        alpha: blockAlpha,
      });

      // Fraction num / den
      const fracLineY = cy + 50;
      roughLine(ctx, cx + 18, fracLineY, cx + cardW - 18, fracLineY, {
        stroke: pal.ink,
        lw: 1.8,
        alpha: blockAlpha,
        seed: 35300 + j * 19,
      });

      const keepNum = j === mCount - 1;
      const keepDen = j === 0;
      handLabel(ctx, `${f.num}`, cx + cardW / 2, fracLineY - 12, {
        size: 17,
        color: stepIdx >= 2 && keepNum ? pal.green : stepIdx >= 2 ? pal.red : pal.ink,
        alpha: blockAlpha,
      });
      handLabel(ctx, `${f.den}`, cx + cardW / 2, fracLineY + 14, {
        size: 17,
        color: stepIdx >= 2 && keepDen ? pal.green : stepIdx >= 2 ? pal.red : pal.ink,
        alpha: blockAlpha,
      });

      // Step 2+: Diagonal cancellation slash from prev num -> cur den
      if (stepIdx >= 2 && j < mCount - 1) {
        const nextCx = cStartX + (j + 1) * (cardW + 14);
        const strikeProg = stepIdx === 2 ? prog : 1;
        const x1 = cx + cardW * 0.62;
        const y1 = fracLineY - 18;
        const x2 = nextCx + cardW * 0.38;
        const y2 = fracLineY + 20;
        roughLine(
          ctx,
          x1,
          y1,
          x1 + (x2 - x1) * strikeProg,
          y1 + (y2 - y1) * strikeProg,
          {
            stroke: pal.red,
            lw: 2.3,
            dash: [5, 3],
            alpha: strikeProg,
            seed: 35400 + j * 29,
          }
        );
      }

      if (j < mCount - 1) {
        handLabel(ctx, '·', cx + cardW + 7, cy + cardH / 2 + 4, {
          size: 18,
          color: pal.muted,
          alpha: blockAlpha,
        });
      }
    });

    // Step 2+: Block Collapse Equation
    const collapseY = cardsY + cardH + 28;
    if (stepIdx >= 2) {
      const colP = stepIdx === 2 ? prog : 1;
      const firstDen = lvl0.factors[0].den;
      const lastNum = lvl0.factors[lvl0.factors.length - 1].num;
      roughRoundRect(ctx, stripX, collapseY, stripW, 42, 8, {
        fill: pal.goldSoft,
        stroke: pal.gold,
        lw: hoverTag === 'hit' ? 2.8 : 2,
        alpha: colP,
        seed: 35600,
      });
      handLabel(
        ctx,
        `Block Ratio = ${lastNum} / ${firstDen} = ${tel.k} / ${lvl0.nextU}   (multiplies u = ${lvl0.nextU} → ${tel.k})`,
        layout.leftCx,
        collapseY + 21,
        { size: 14, color: pal.ink, alpha: colP }
      );
    }

    // Step 3: Full Prime Stacking Witness across recursive blocks
    if (stepIdx >= 3) {
      const stackY = collapseY + 56;
      const stackP = prog;
      const chainBlocks = tel.levels
        .map((lv) => `[${lv.factors.map((f) => `${f.prime}^${f.exp}`).join('·')}] (${lv.targetK}/${lv.nextU})`)
        .join('  ×  ');
      roughArrow(ctx, layout.leftCx, collapseY + 42, layout.leftCx, stackY - 2, {
        stroke: pal.green,
        lw: 2,
        headSize: 7,
        alpha: stackP,
        seed: 35700,
      });
      roughRoundRect(ctx, stripX, stackY, stripW, 56, 8, {
        fill: pal.greenSoft,
        stroke: pal.green,
        lw: hoverTag === 'done' ? 3 : 2.1,
        alpha: stackP,
        doubleStroke: true,
        seed: 35750,
      });
      handLabel(ctx, `Witness n = ${tel.terms.map((t) => `${t.prime}^${t.exp}`).join(' · ')}`, layout.leftCx, stackY + 18, {
        size: 14.5,
        color: pal.green,
        alpha: stackP,
      });
      handLabel(ctx, `${chainBlocks}   ⇒   τ(n²)/τ(n) = ${tel.tauN2RatioCheck}`, layout.leftCx, stackY + 40, {
        size: 12.5,
        color: pal.ink,
        alpha: stackP,
      });
    }

    const summary: SummaryLine[] = [
      { text: `Target ratio k = ${tel.k} (odd)`, color: pal.blue, tag: 'split' },
      { text: `k+1 = 2^${lvl0.m} · ${lvl0.nextU}  (m=${lvl0.m}, u=${lvl0.nextU})`, color: pal.gold, size: 16.5, tag: 'split' },
      {
        text: `Block exp a = ${lvl0.a},  chain ${lvl0.factors.map((f) => f.exp).join(', ')}`,
        color: pal.ink,
        size: 16,
        divider: true,
        tag: 'tele',
        highlight: stepIdx === 1 ? pal.gold : undefined,
      },
      {
        text: `Telescopes: (${lvl0.factors[lvl0.factors.length - 1].num})/(${lvl0.factors[0].den}) = ${tel.k}/${lvl0.nextU}`,
        color: pal.gold,
        size: 16.5,
        tag: 'hit',
        highlight: stepIdx === 2 ? pal.gold : undefined,
      },
      {
        text: `Induction blocks: ${tel.levels.length} disjoint prime block${tel.levels.length === 1 ? '' : 's'}`,
        color: pal.ink,
        size: 15.5,
        divider: true,
        tag: 'done',
      },
      {
        text: `τ(n²)/τ(n) = ${tel.tauN2RatioCheck}  ✓`,
        color: pal.green,
        size: 18,
        tag: 'done',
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
      'IMO 1998 P3 TELESCOPE',
      summary,
      hoverTag,
      35900
    );
  },
};
