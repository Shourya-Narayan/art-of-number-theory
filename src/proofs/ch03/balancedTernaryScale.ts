import { clamp, easeOutCubic } from '../../engine/math/core';
import {
  computeGridLayout,
  computeStageBox,
  drawCellGrid,
  drawNumberLine,
  drawPillBar,
} from '../../engine/canvasUi';
import { computeBalancedTernaryScale } from '../../engine/math/models/ch03';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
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
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      SCALE_PRESETS.map((pr, i) => ({
        id: `bt-preset-${i}`,
        label: pr.label,
        active: idx === i,
        tone: 'blue',
        onClick: () => {
          setParam?.(i);
          pr.trits.forEach((val, j) => setExtra?.(`t${j}`, val));
        },
      })),
      registerRegion,
      { y: layout.safeTop + 2, pillW: 108, pillH: 22, gap: 6, fontSize: 11, seedBase: 34010, seedStep: 17 }
    );

    const stage = computeStageBox(layout, {
      topY: pillBot + 10,
      bottomPad: 8,
      sidePad: 16,
      maxW: 480,
      maxH: 330,
    });

    // Band 1: Balance Scale Visual (Left Pan (+1), Fulcrum Aside (0), Right Pan (-1))
    const scaleTopY = stage.y;
    const states = [
      { eps: 1, title: `LEFT (+1)`, total: `${bt.leftSum}`, tone: 'green' as const, col: pal.green },
      { eps: 0, title: `ASIDE (0)`, total: `0`, tone: 'muted' as const, col: pal.muted },
      { eps: -1, title: `RIGHT (−1)`, total: `${bt.rightSum}`, tone: 'red' as const, col: pal.red },
    ];

    handLabel(
      ctx,
      `5-Weight Model (scales to 27 weights 1..3²⁶) · Click weights below`,
      layout.leftCx,
      scaleTopY + 4,
      { size: 12, color: pal.muted }
    );

    const panH = Math.min(56, Math.max(44, stage.h * 0.21));
    const panGrid = computeGridLayout(layout, 1, 3, {
      topY: scaleTopY + 14,
      bottomPad: Math.max(0, layout.safeBot - (scaleTopY + 14 + panH)),
      sidePad: 16,
      maxCellW: 140,
      maxCellH: panH,
      minCellW: 54,
      gapX: 10,
    });

    drawCellGrid(
      ctx,
      pal,
      panGrid,
      states.map((st, sIdx) => {
        const placed = bt.weights
          .filter((_, wIdx) => bt.signedTrits[wIdx] === st.eps)
          .join(', ');
        return {
          id: `bt-pan-${sIdx}`,
          row: 0,
          col: sIdx,
          label: placed || 'empty',
          subLabel: st.eps === 0 ? st.title : `${st.title} Σ=${st.total}`,
          tone: st.tone,
          labelColor: pal.ink,
          subLabelColor: st.col,
          lw: 1.8,
        };
      }),
      registerRegion,
      { inset: 0, radius: 8, fontSize: 12.5, subFontSize: 10.5, seedBase: 34100 }
    );

    // Band 2: Clickable Weight Decoder Strip (MSB 3^4 .. LSB 1)
    const wtTop = panGrid.gy + panGrid.cellH + 18;
    const wtH = Math.min(54, Math.max(42, stage.h * 0.2));
    const wtGrid = computeGridLayout(layout, 1, bt.weights.length, {
      topY: wtTop,
      bottomPad: Math.max(0, layout.safeBot - (wtTop + wtH)),
      sidePad: 16,
      maxCellW: 72,
      maxCellH: wtH,
      minCellW: 28,
      gapX: 8,
    });

    const indicesMsb = [...bt.weights.keys()].reverse();
    drawCellGrid(
      ctx,
      pal,
      wtGrid,
      indicesMsb.map((wIdx, posIdx) => {
        const eps = bt.signedTrits[wIdx];
        const tone = eps > 0 ? 'green' : eps < 0 ? 'red' : 'muted';
        const tileStroke = eps > 0 ? pal.green : eps < 0 ? pal.red : pal.cardBorder;
        return {
          id: `wt-${wIdx}`,
          row: 0,
          col: posIdx,
          label: `${bt.weights[wIdx]}`,
          subLabel: `ε=${eps > 0 ? '+1' : eps}`,
          tone,
          stroke: hoverTag === `wt-${wIdx}` ? pal.gold : tileStroke,
          labelColor: pal.ink,
          subLabelColor: eps === 0 ? pal.muted : tileStroke,
          lw: hoverTag === `wt-${wIdx}` ? 2.6 : 1.7,
          hoverTag: `wt-${wIdx}`,
          onClick: () => {
            const next = eps === -1 ? 0 : eps === 0 ? 1 : -1;
            setExtra?.(`t${wIdx}`, next);
          },
        };
      }),
      registerRegion,
      { inset: 0, radius: 7, fontSize: 14.5, subFontSize: 12, seedBase: 34300 }
    );

    if (stepIdx >= 1) {
      indicesMsb.forEach((wIdx, posIdx) => {
        const [wx] = wtGrid.cellCenter(0, posIdx);
        handLabel(ctx, `d=${bt.base3Digits[wIdx]}`, wx, wtGrid.gy + wtGrid.cellH + 10, {
          size: 12,
          color: pal.gold,
          alpha: stepIdx === 1 ? prog : 1,
        });
      });
    }

    // Band 3: Number Line showing Reading W in [-121, +121] and shifted base-3 sum
    const nlY = wtGrid.gy + wtGrid.cellH + (stepIdx >= 1 ? 36 : 24);
    const nlW = Math.min(stage.w - 32, 420);
    const nlX = layout.leftCx - nlW / 2;
    const wSignStr = bt.readingW >= 0 ? `+${bt.readingW}` : `${bt.readingW}`;
    drawNumberLine(
      ctx,
      pal,
      registerRegion,
      {
        x: nlX,
        y: nlY,
        w: nlW,
        min: -bt.offset,
        max: bt.offset,
        ticks: [-bt.offset, 0, bt.offset],
        arrowEnds: true,
        stroke: pal.muted,
        lw: 1.6,
        tickFontSize: 11,
        labelFontSize: 12.5,
        seedBase: 34500,
      },
      [
        {
          id: 'bt-w-mark',
          value: bt.readingW,
          label: stepIdx >= 1 ? `W=${wSignStr} → ${bt.shiftedSum}` : `W=${wSignStr}`,
          tone: bt.readingW > 0 ? 'green' : bt.readingW < 0 ? 'red' : 'blue',
          style: 'circle',
          radius: 6,
          labelPosition: 'above',
          hoverTag: 'bt-sum',
        },
      ]
    );

    // Band 4: Step-dependent insight (Step 1 decoding, Step 2/3 27-codeword vs Pigeonhole)
    const botY = nlY + 26;
    const botH = Math.max(46, Math.min(60, layout.safeBot - botY - 4));
    const botW = Math.min(stage.w, 460);
    roughRoundRect(ctx, layout.leftCx - botW / 2, botY, botW, botH, 8, {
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
        botY + botH * 0.34,
        { size: 13.5, color: pal.ink }
      );
      handLabel(
        ctx,
        `Subtract 1 per base-3 digit → uniquely decodes every pan placement simultaneously!`,
        layout.leftCx,
        botY + botH * 0.72,
        { size: 11.5, color: pal.gold }
      );
    } else if (stepIdx === 2) {
      handLabel(
        ctx,
        `3 Weighings assign each of 27 objects a unique address (v₁,v₂,v₃) ∈ {−1, 0, +1}³`,
        layout.leftCx,
        botY + botH * 0.34,
        { size: 13, color: pal.green }
      );
      handLabel(
        ctx,
        `Reading (W₁, W₂, W₃) maps every true power 3ⁱ directly back to its object!`,
        layout.leftCx,
        botY + botH * 0.72,
        { size: 12, color: pal.ink }
      );
    } else {
      roughArrow(ctx, layout.leftCx - botW * 0.4, botY + botH * 0.5, layout.leftCx - botW * 0.36, botY + botH * 0.5, {
        stroke: pal.violet,
        lw: 2,
        headSize: 6,
        seed: 34800,
      });
      handLabel(
        ctx,
        `Why 2 weighings fail: Round 1 leaves ≥ ⌈27/3⌉ = 9; Round 2 leaves ≥ ⌈9/3⌉ = 3 tied!`,
        layout.leftCx + 4,
        botY + botH * 0.34,
        { size: 12, color: pal.violet }
      );
      handLabel(
        ctx,
        `No adaptive split breaks a 9-element tie into singletons in 1 step ⇒ Minimum = 3 ✓`,
        layout.leftCx,
        botY + botH * 0.72,
        { size: 12, color: pal.green }
      );
    }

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
