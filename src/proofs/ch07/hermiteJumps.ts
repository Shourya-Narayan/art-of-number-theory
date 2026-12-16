import { computeStageBox, drawNumberLine, drawPillBar } from '../../engine/canvasUi';
import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeHermiteJumps } from '../../engine/math/models/ch07';
import {
  dotPoint,
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 7: Thm 7.5 (Fig 7.2): Hermite's Identity Floor-Jump Anatomy
// =========================================================================
const FRAC_PRESETS = [0.7, 0.35, 0.85, 0.15];

export const hermiteJumpsProof: ProofModule = {
  id: 'hermite-jumps',
  chapter: 7,
  badge: 'Thm 7.5 · Fig 7.2',
  title: "Hermite's Floor-Jump Anatomy",
  stage: 'Thm',
  hint: 'Adjust divisor n or switch fractional part {x} (or click any 1/n bin) to watch exactly j terms jump over 1',
  slider: {
    label: 'Divisor n',
    min: 2,
    max: 8,
    step: 1,
    defaultValue: 5, // Fig 7.2 uses n = 5, {x} = 0.70
    formatValue: (v, extra) => {
      const fIdx = clamp(Math.round(Number(extra?.fracIdx ?? 0)), 0, FRAC_PRESETS.length - 1);
      const u = FRAC_PRESETS[fIdx];
      return `n = ${Math.round(v)}, {x} = ${u.toFixed(2)}`;
    },
  },
  defaultExtra: { fracIdx: 0, customBin: -1 },
  steps: [
    {
      label: '1 · Strip ⌊x⌋ by shift invariance',
      duration: 2100,
      chips: (nVal, ex) => {
        const u = getActiveFrac(nVal, ex);
        return [{ text: `Reduce x = ⌊x⌋ + {x}, u = ${u.toFixed(2)} ∈ [0, 1)`, tag: 'strip', tone: 'blue' }];
      },
    },
    {
      label: '2 · Partition [0, 1) into n bins of width 1/n',
      duration: 2300,
      chips: (nVal, ex) => {
        const h = computeHermiteJumps(clamp(Math.round(nVal), 2, 8), 2 + getActiveFrac(nVal, ex));
        return [{ text: `Bin j = ⌊${h.n}·${h.fracX.toFixed(2)}⌋ = ${h.binJ}`, tag: 'bins', tone: 'violet' }];
      },
    },
    {
      label: '3 · Count jumps crossing threshold 1',
      duration: 2500,
      chips: (nVal, ex) => {
        const h = computeHermiteJumps(clamp(Math.round(nVal), 2, 8), 2 + getActiveFrac(nVal, ex));
        return [
          { text: `${h.n - h.binJ} stay in [0,1) → 0`, tag: 'stay', tone: 'blue' },
          { text: `${h.binJ} jump ≥ 1 → +1`, tag: 'jump', tone: 'gold' },
        ];
      },
    },
    {
      label: '4 · Dyadic specialization (n = 2)',
      duration: 2600,
      isResult: true,
      chips: (nVal, ex) => {
        const h = computeHermiteJumps(clamp(Math.round(nVal), 2, 8), 2 + getActiveFrac(nVal, ex));
        return [
          { text: `∑ ⌊x + k/${h.n}⌋ = ⌊${h.n}x⌋ = ${h.rhsFloor}`, tag: 'jump', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setExtra }) => {
    const n = clamp(Math.round(param), 2, 8);
    const u = getActiveFrac(n, extra);
    const baseFloor = 2;
    const xVal = baseFloor + u;
    const h = computeHermiteJumps(n, xVal);
    const prog = easeOutCubic(t);

    // Preset pills for {x}
    const activePreset = Math.round(Number(extra?.customBin ?? -1)) >= 0
      ? -1
      : clamp(Math.round(Number(extra?.fracIdx ?? 0)), 0, FRAC_PRESETS.length - 1);

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      FRAC_PRESETS.map((fVal, idx) => ({
        id: `hermite-frac-${idx}`,
        label: `{x} = ${fVal.toFixed(2)}`,
        active: idx === activePreset,
        tone: 'violet',
        onClick: () => {
          setExtra?.('fracIdx', idx);
          setExtra?.('customBin', -1);
        },
      })),
      registerRegion,
      { pillW: 86, gap: 8, fontSize: 13, seedBase: 33010 }
    );

    // Number line from 0 to 2
    const stage = computeStageBox(layout, {
      topY: pillBot + 18,
      bottomPad: 20,
      sidePad: 27,
      maxW: 510,
    });
    const x0 = stage.x;
    const trackW = stage.w;
    const halfW = trackW / 2; // represents unit length 1
    const lineY = pillBot + 62;

    // Shaded [0, 1) bins of width 1/n
    for (let k = 0; k < n; k++) {
      const bx = x0 + (k / n) * halfW;
      const bw = halfW / n;
      const isCurBin = k === h.binJ;
      roughRoundRect(ctx, bx + 1, lineY - 22, bw - 2, 22, 4, {
        fill: isCurBin && stepIdx >= 1 ? pal.violetSoft : pal.cardBg,
        stroke: isCurBin && stepIdx >= 1 ? pal.violet : pal.ghost,
        lw: isCurBin ? 2.2 : 1,
        seed: 33100 + k * 19,
      });
      handLabel(ctx, `[${k},${k + 1})/${n}`, bx + bw / 2, lineY - 32, {
        size: n > 6 || trackW < 260 ? 9 : 11,
        color: isCurBin ? pal.violet : pal.muted,
      });

      registerRegion({
        id: `hermite-bin-${k}`,
        x: bx,
        y: lineY - 26,
        w: bw,
        h: 32,
        cursor: 'pointer',
        onClick: () => setExtra?.('customBin', k),
      });
    }

    // Highlight threshold zone [1, 2)
    hachureRect(ctx, x0 + halfW + 2, lineY - 22, halfW - 2, 22, {
      stroke: pal.gold,
      gap: 10,
      alpha: stepIdx >= 2 ? 0.22 : 0.08,
      seed: 33200,
    });

    // Axis line 0 .. 1 .. 2
    const { toX } = drawNumberLine(ctx, pal, registerRegion, {
      x: x0,
      y: lineY,
      w: trackW,
      min: 0,
      max: 2,
      ticks: [0, 2],
      tickHeight: 16,
      tickFontSize: 16,
      stroke: pal.ink,
      lw: 2.1,
      seedBase: 33220,
    });
    const x1 = toX(1);
    roughLine(ctx, x1, lineY - 26, x1, lineY + 12, {
      stroke: pal.red,
      lw: 2.8,
      seed: 33251,
    });
    handLabel(ctx, `1`, x1, lineY + 24, { size: 16, color: pal.red });
    handLabel(ctx, `Threshold 1`, x1, lineY - 52, { size: 13, color: pal.red, halo: pal.halo });

    // Shifted points u + k/n stacked cleanly below number line
    const rowTop = lineY + 52;
    const rowStep = Math.min(34, (stage.bottom - rowTop - 16) / n);

    h.terms.forEach((term, k) => {
      const ry = rowTop + k * rowStep;
      const sx = toX(clamp(term.shiftedVal, 0, 2));
      const uX = toX(u);
      const isJump = term.jumpsOne;
      const col = isJump ? pal.gold : pal.blue;
      const alpha = stepIdx === 0 && k > 0 ? 0.25 : 1;

      if (stepIdx >= 1) {
        const curX = uX + (sx - uX) * (stepIdx === 2 ? prog : 1);
        roughArrow(ctx, uX, ry, curX, ry, {
          stroke: col,
          lw: hoverTag === (isJump ? 'jump' : 'stay') ? 3 : 2,
          headSize: 7,
          alpha,
          seed: 33400 + k * 23,
        });
      }
      dotPoint(ctx, sx, ry, 5.5, col, pal.bg, 1.8);
      handLabel(ctx, `k=${k}: {x}+${k}/${n} = ${term.shiftedVal.toFixed(2)}`, layout.leftX + 4, ry, {
        size: n > 6 || trackW < 260 ? 10 : 13,
        color: pal.ink,
        align: 'left',
        alpha,
      });
      if (stepIdx >= 2) {
        handLabel(ctx, `→ +${term.termFloor}`, sx + 12, ry, {
          size: 13,
          color: col,
          align: 'left',
          halo: pal.halo,
        });
      }
    });

    const jumpCount = h.terms.filter((tm) => tm.jumpsOne).length;
    const summary: SummaryLine[] = [
      { text: `x = ${baseFloor} + ${u.toFixed(2)}, divisor n = ${n}`, color: pal.blue, tag: 'strip' },
      { text: `Bin j = ⌊${n}·${u.toFixed(2)}⌋ = ${h.binJ}`, color: pal.violet, divider: true, tag: 'bins' },
      { text: `${n - jumpCount} shifts in [0, 1) → floor 0`, color: pal.blue, size: 17, tag: 'stay' },
      { text: `${jumpCount} shifts in [1, 2) → floor +1`, color: pal.gold, size: 17, tag: 'jump' },
      {
        text: `∑ ⌊x+k/${n}⌋ = ${n}·${baseFloor} + ${jumpCount} = ${h.lhsSum}`,
        color: pal.green,
        size: 17,
        divider: true,
        tag: 'jump',
        highlight: stepIdx >= 2 ? pal.green : undefined,
      },
      {
        text: `⌊${n}x⌋ = ⌊${(n * xVal).toFixed(2)}⌋ = ${h.rhsFloor} ✓`,
        color: pal.green,
        size: 18,
        tag: 'jump',
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'HERMITE JUMP SUM',
      summary,
      hoverTag,
      33900
    );
  },
};

function getActiveFrac(nVal: number, extra?: Record<string, number>): number {
  const n = clamp(Math.round(nVal), 2, 8);
  const customBin = Math.round(Number(extra?.customBin ?? -1));
  if (customBin >= 0 && customBin < n) {
    return (customBin + 0.5) / n;
  }
  const fIdx = clamp(Math.round(Number(extra?.fracIdx ?? 0)), 0, FRAC_PRESETS.length - 1);
  return FRAC_PRESETS[fIdx];
}
