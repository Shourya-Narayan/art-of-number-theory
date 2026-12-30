import {
  computeStageBox,
  createPlotFrame,
  drawLegendRow,
  drawPillBar,
  drawPlotGridAndAxes,
} from '../../engine/canvasUi';
import { clamp, easeOutCubic } from '../../engine/math/core';
import { vp } from '../../engine/math/numberTheory';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 8: Thm 8.9 (Fig 8.4): LTE Valuation Tower & p = 2 Tie-Breaker
// =========================================================================
interface LtePreset {
  short: string;
  label: string;
  p: number;
  x: number;
  y: number;
  n: number;
  note: string;
}

const SUP_DIGITS: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

const SUB_DIGITS: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
};

function toSup(n: number): string {
  return String(n)
    .split('')
    .map((ch) => SUP_DIGITS[ch] ?? ch)
    .join('');
}

function toSub(n: number): string {
  return String(n)
    .split('')
    .map((ch) => SUB_DIGITS[ch] ?? ch)
    .join('');
}

const LTE_PRESETS: LtePreset[] = [
  { short: '7³ − 1 (p=3)', label: 'p=3: 7³ − 1³ (odd p, a=1)', p: 3, x: 7, y: 1, n: 3, note: 'Unique min at k=1 ⇒ +1 lift' },
  { short: '11⁵ − 1 (p=5)', label: 'p=5: 11⁵ − 1⁵ (odd p, a=1)', p: 5, x: 11, y: 1, n: 5, note: 'Unique min at k=1 ⇒ +1 lift' },
  { short: '3² − 1 (tie)', label: 'p=2: 3² − 1² (tie at a=1)', p: 2, x: 3, y: 1, n: 2, note: 'k=1 & k=2 tie at v₂=2 ⇒ jump to 3' },
  { short: '5² − 1 (4 | (x−y))', label: 'p=2: 5² − 1² (4 | (x−y), a=2)', p: 2, x: 5, y: 1, n: 2, note: '4 | (x−y) breaks tie ⇒ +1 lift' },
];

export const lteTowerProof: ProofModule = {
  id: 'lte-tower',
  chapter: 8,
  badge: 'Thm 8.9',
  title: 'LTE Valuation Tower & p=2 Tie',
  stage: 'Thm',
  hint: 'Switch LTE case (pills or slider) to compare odd p unique minimum against the p = 2 tie at v₂(x−y) = 1',
  slider: {
    label: 'LTE Case',
    min: 0,
    max: LTE_PRESETS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => LTE_PRESETS[clamp(Math.round(v), 0, LTE_PRESETS.length - 1)].label,
  },
  steps: [
    {
      label: '1 · Binomial Expansion (y + d)ᵖ − yᵖ',
      duration: 2300,
      chips: (idx) => {
        const pr = LTE_PRESETS[clamp(Math.round(idx), 0, LTE_PRESETS.length - 1)];
        const a = vp(pr.x - pr.y, pr.p);
        const pSup = toSup(pr.p);
        return [
          { text: `d = ${pr.x} − ${pr.y} = ${pr.x - pr.y},  a = v${toSub(pr.p)}(d) = ${a}`, tag: 'base', tone: 'blue' },
          { text: `Expand (y + d)${pSup} − y${pSup}`, tag: 'terms', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Compare Term Valuations k=1 vs k≥2',
      duration: 2600,
      chips: (idx) => {
        const pr = LTE_PRESETS[clamp(Math.round(idx), 0, LTE_PRESETS.length - 1)];
        const a = vp(pr.x - pr.y, pr.p);
        const isTie = pr.p === 2 && a === 1;
        const pSub = toSub(pr.p);
        const yPow = pr.p - 1 === 1 ? 'y' : `y${toSup(pr.p - 1)}`;
        return [
          { text: `k = 1: v${pSub}(p·${yPow}·d) = ${a + 1}`, tag: 'k1', tone: 'gold' },
          { text: `k = ${pr.p}: v${pSub}(d${toSup(pr.p)}) = ${pr.p * a}`, tag: 'kp', tone: isTie ? 'red' : 'violet' },
        ];
      },
    },
    {
      label: '3 · Unique Min Lock vs. p=2 Jump',
      duration: 2800,
      isResult: true,
      chips: (idx) => {
        const pr = LTE_PRESETS[clamp(Math.round(idx), 0, LTE_PRESETS.length - 1)];
        const actual = vp(Math.pow(pr.x, pr.p) - Math.pow(pr.y, pr.p), pr.p);
        const a = vp(pr.x - pr.y, pr.p);
        const isTie = pr.p === 2 && a === 1;
        const pSub = toSub(pr.p);
        const pSup = toSup(pr.p);
        return [
          { text: `v${pSub}(${pr.x}${pSup} − ${pr.y}${pSup}) = ${actual}`, tag: 'result', tone: isTie ? 'red' : 'green' },
          {
            text: isTie
              ? `Tie breaks +1 rule (need 4 | (x−y))`
              : `= v${pSub}(x − y) + 1 = ${a + 1} ✓`,
            tag: 'result',
            tone: isTie ? 'red' : 'green',
          },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const pIdx = clamp(Math.round(param), 0, LTE_PRESETS.length - 1);
    const pr = LTE_PRESETS[pIdx];
    const d = pr.x - pr.y;
    const a = vp(d, pr.p);
    const isTie = pr.p === 2 && a === 1;
    const actualVal = vp(Math.pow(pr.x, pr.p) - Math.pow(pr.y, pr.p), pr.p);
    const prog = easeOutCubic(t);

    // Preset pills at top
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      LTE_PRESETS.map((item, idx) => {
        const tieCase = item.p === 2 && vp(item.x - item.y, 2) === 1;
        return {
          id: `lte-preset-${idx}`,
          label: item.short,
          active: idx === pIdx,
          tone: tieCase ? 'red' : 'blue',
          onClick: () => setParam?.(idx),
        };
      }),
      registerRegion,
      { pillW: 132, gap: 7, fontSize: 11.5, seedBase: 27010 }
    );

    const pSub = toSub(pr.p);
    const pSup = toSup(pr.p);
    const terms: Array<{ k: number; label: string; val: number }> = [];
    for (let k = 1; k <= pr.p; k++) {
      const val = k < pr.p ? 1 + k * a : pr.p * a;
      const yPow = pr.p - 1 === 1 ? 'y' : `y${toSup(pr.p - 1)}`;
      terms.push({
        k,
        label:
          k === 1
            ? `p·${yPow}d`
            : k === pr.p
              ? `d${pSup}`
              : `C(${pr.p},${k})d${toSup(k)}`,
        val,
      });
    }

    const maxVal = Math.max(5, ...terms.map((tm) => tm.val), actualVal);
    const compact = layout.leftW < 340;
    const stage = computeStageBox(layout, {
      topY: pillBot + 24,
      bottomPad: 74,
      sidePad: compact ? 36 : 52,
      maxW: 415,
      maxH: 230,
      centerShiftX: compact ? 10 : -14,
    });
    const frame = createPlotFrame(stage, {
      xMin: 0,
      xMax: terms.length + 1,
      yMin: 0,
      yMax: maxVal,
    });
    const yStep = maxVal > 8 ? 2 : 1;
    const yTicks: number[] = [];
    for (let v = yStep; v <= maxVal; v += yStep) yTicks.push(v);

    drawPlotGridAndAxes(ctx, pal, frame, {
      xTicks: [],
      yTicks,
      yAxisLabel: `v${pSub}(term)`,
      tickFontSize: 12,
      axisLabelFontSize: compact ? 13 : 15,
      axisOverhang: 6,
      seedBase: 27100,
    });

    const oy = frame.toY(0);
    const barSlot = stage.w / (terms.length + 1);
    const barW = Math.min(68, barSlot * 0.68);

    const minY = frame.toY(a + 1);
    roughLine(ctx, stage.x - 4, minY, stage.right + 4, minY, {
      stroke: isTie ? pal.red : pal.gold,
      lw: 1.6,
      dash: [5, 4],
      alpha: stepIdx >= 1 ? 0.72 : 0.3,
      seed: 27150,
    });
    if (compact) {
      handLabel(ctx, `a + 1 = ${a + 1}`, stage.right, stage.y - 6, {
        size: 11,
        color: isTie ? pal.red : pal.gold,
        align: 'right',
        halo: pal.halo,
      });
    } else {
      handLabel(ctx, `a + 1 = ${a + 1}`, stage.right + 10, minY, {
        size: 13,
        color: isTie ? pal.red : pal.gold,
        align: 'left',
        halo: pal.halo,
      });
    }

    terms.forEach((tm, idx) => {
      const bx = stage.x + idx * barSlot + (barSlot - barW) / 2;
      const targetY = frame.toY(tm.val * (stepIdx === 0 ? prog : 1));
      const curH = Math.max(0, oy - targetY);
      const isMin = tm.val === a + 1;
      const col = isMin ? (isTie ? pal.red : pal.gold) : pal.violet;
      const soft = isMin ? (isTie ? pal.redSoft : pal.goldSoft) : pal.violetSoft;
      roughRoundRect(ctx, bx, targetY, barW, curH, 6, {
        fill: soft,
        stroke: col,
        lw: isMin ? 2.8 : 1.8,
        seed: 27200 + idx * 31,
      });
      hachureRect(ctx, bx + 2, targetY + 2, barW - 4, Math.max(2, curH - 4), {
        stroke: col,
        gap: 9,
        alpha: 0.24,
        seed: 27250 + idx * 31,
      });
      handLabel(ctx, `v=${tm.val}`, bx + barW / 2, targetY - 14, {
        size: compact ? 13 : 16,
        color: col,
        halo: pal.halo,
      });
      handLabel(ctx, `k=${tm.k}`, bx + barW / 2, oy + 16, { size: compact ? 12 : 15, color: pal.ink });
      handLabel(ctx, tm.label, bx + barW / 2, oy + 34, { size: compact ? 10 : 12, color: pal.muted });
    });

    if (stepIdx >= 2) {
      const bx = stage.x + terms.length * barSlot + (barSlot - barW) / 2;
      const targetY = frame.toY(actualVal * prog);
      const curH = Math.max(0, oy - targetY);
      const col = isTie ? pal.red : pal.green;
      const soft = isTie ? pal.redSoft : pal.greenSoft;
      roughRoundRect(ctx, bx, targetY, barW, curH, 6, {
        fill: soft,
        stroke: col,
        lw: 3,
        seed: 27500,
      });
      handLabel(ctx, `v=${actualVal}`, bx + barW / 2, targetY - 14, {
        size: compact ? 13 : 17,
        color: col,
        halo: pal.halo,
      });
      handLabel(ctx, `Sum`, bx + barW / 2, oy + 16, { size: compact ? 12 : 15, color: col });
      handLabel(ctx, isTie ? `Jump` : `Locked`, bx + barW / 2, oy + 34, {
        size: compact ? 10 : 12,
        color: col,
      });
    }

    drawLegendRow(
      ctx,
      pal,
      [
        { label: isTie ? 'Tied min' : 'Unique min', tone: isTie ? 'red' : 'gold', swatch: 'box' },
        { label: 'Higher k', tone: 'violet', swatch: 'box' },
        { label: isTie ? 'Jump' : 'Locked', tone: isTie ? 'red' : 'green', swatch: 'box' },
      ],
      layout.leftCx,
      layout.safeBot - 15,
      { fontSize: compact ? 10 : 12, swatchSize: 4, maxWidth: layout.leftW - 24, seedBase: 27800 }
    );

    const summary: SummaryLine[] = [
      { text: `p = ${pr.p},  x = ${pr.x},  y = ${pr.y}`, color: pal.blue, tag: 'base' },
      { text: `a = v${pSub}(x − y) = ${a}`, color: pal.ink, tag: 'base' },
      { text: `k = 1 term: v${pSub} = a + 1 = ${a + 1}`, color: pal.gold, size: 18, divider: true, tag: 'k1' },
      { text: `k = ${pr.p} term: v${pSub} = ${pr.p}a = ${pr.p * a}`, color: isTie ? pal.red : pal.violet, size: 18, tag: 'kp' },
      {
        text: isTie
          ? `Tie (${a + 1} = ${pr.p * a}) ⇒ cancels to v₂ = ${actualVal}`
          : `Unique min ⇒ v${pSub}(x${pSup} − y${pSup}) = ${actualVal}`,
        color: isTie ? pal.red : pal.green,
        size: 17,
        divider: true,
        tag: 'result',
        highlight: stepIdx === 2 ? (isTie ? pal.red : pal.green) : undefined,
      },
      { text: pr.note, color: pal.muted, size: 15, tag: 'result' },
    ];
    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'LTE VALUATION TOWER', summary, hoverTag, 27900);
  },
};
