import {
  computeStageBox,
  createPlotFrame,
  drawLegendRow,
  drawPillBar,
  drawPlotGridAndAxes,
} from '../../engine/canvasUi';
import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeUltrametricOddHarmonic } from '../../engine/math/models/ch08';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 8: Lem 8.4 (Fig 8.1): Ultrametric Unique Minimum Principle on O_m
// =========================================================================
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

function toSub(n: number): string {
  return String(n)
    .split('')
    .map((ch) => SUB_DIGITS[ch] ?? ch)
    .join('');
}

function fmtSigned(n: number): string {
  return n < 0 ? `−${Math.abs(n)}` : `${n}`;
}

const ULTRA_PRESETS = [
  { m: 4, p: 3, tie: false, label: 'O₄ (p=3)' },
  { m: 5, p: 3, tie: false, label: 'O₅ (1/9 min)' },
  { m: 7, p: 3, tie: false, label: 'O₇ (p=3)' },
  { m: 4, p: 5, tie: false, label: 'O₄ (p=5)' },
  { m: 3, p: 3, tie: true, label: 'Tie: 3+15=18' },
];

export const ultrametricLockProof: ProofModule = {
  id: 'ultrametric-lock',
  chapter: 8,
  badge: 'Lem 8.4 · Fig 8.1',
  title: 'Ultrametric Unique Minimum Lock',
  stage: 'Thm',
  hint: 'Switch between O₄/O₅/O₇ (unique negative min locks sum ∉ ℤ) vs. a tied valuation jump (3 + 15 = 18)',
  slider: {
    label: 'Preset Sum',
    min: 0,
    max: ULTRA_PRESETS.length - 1,
    step: 1,
    defaultValue: 0, // Fig 8.1 uses O_4 at p = 3
    formatValue: (v) => ULTRA_PRESETS[clamp(Math.round(v), 0, ULTRA_PRESETS.length - 1)].label,
  },
  steps: [
    {
      label: '1 · Group non-minimal terms into B',
      duration: 2100,
      chips: (v) => {
        const pr = ULTRA_PRESETS[clamp(Math.round(v), 0, ULTRA_PRESETS.length - 1)];
        if (pr.tie) return [{ text: `v₃(3) = 1, v₃(15) = 1 (tied minimum)`, tag: 'bundle', tone: 'red' }];
        const u = computeUltrametricOddHarmonic(pr.m, pr.p);
        const nonMinBound = Math.min(...u.terms.filter((tm) => !tm.isUniqueMin).map((tm) => tm.vpVal));
        return [{ text: `v${toSub(pr.p)}(B) ≥ ${fmtSigned(nonMinBound)} > min = ${fmtSigned(u.minVp)}`, tag: 'bundle', tone: 'blue' }];
      },
    },
    {
      label: '2 · Strict ultrametric equality on sum',
      duration: 2400,
      chips: (v) => {
        const pr = ULTRA_PRESETS[clamp(Math.round(v), 0, ULTRA_PRESETS.length - 1)];
        if (pr.tie) return [{ text: `3 + 15 = 18 ⇒ v₃ jumps from 1 to 2`, tag: 'lock', tone: 'red' }];
        const u = computeUltrametricOddHarmonic(pr.m, pr.p);
        return [{ text: `v${toSub(pr.p)}(${u.sumNumStr}/${u.sumDenStr}) = ${fmtSigned(u.sumVp)} (fixed)`, tag: 'lock', tone: 'green' }];
      },
    },
    {
      label: '3 · Non-integrality when unique min < 0',
      duration: 2600,
      isResult: true,
      chips: (v) => {
        const pr = ULTRA_PRESETS[clamp(Math.round(v), 0, ULTRA_PRESETS.length - 1)];
        if (pr.tie) return [{ text: `Tie breaks unique minimum`, tag: 'nonint', tone: 'red' }];
        const u = computeUltrametricOddHarmonic(pr.m, pr.p);
        return [
          { text: `v${toSub(pr.p)} = ${fmtSigned(u.sumVp)} < 0 ⇒ O${toSub(pr.m)} ∉ ℤ`, tag: 'nonint', tone: 'gold' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const pIdx = clamp(Math.round(param), 0, ULTRA_PRESETS.length - 1);
    const pr = ULTRA_PRESETS[pIdx];
    const prog = easeOutCubic(t);

    // Preset pills at top
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      ULTRA_PRESETS.map((item, idx) => ({
        id: `ultra-preset-${idx}`,
        label: item.label,
        active: idx === pIdx,
        tone: item.tie ? 'red' : 'blue',
        onClick: () => setParam?.(idx),
      })),
      registerRegion,
      { pillW: 104, gap: 6, fontSize: 11, seedBase: 35010 }
    );

    const pSub = toSub(pr.p);
    const mSub = toSub(pr.m);
    const data = pr.tie
      ? {
          terms: [
            { label: '3', vpVal: 1, isUniqueMin: false, isTie: true },
            { label: '15', vpVal: 1, isUniqueMin: false, isTie: true },
          ],
          sumLabel: '3+15=18',
          sumVp: 2,
          minVp: 1,
          nonMinBound: 1,
          hasUniqueMin: false,
          exactStr: '18',
        }
      : (() => {
          const u = computeUltrametricOddHarmonic(pr.m, pr.p);
          const nonMinBound = Math.min(...u.terms.filter((tm) => !tm.isUniqueMin).map((tm) => tm.vpVal));
          return {
            terms: u.terms.map((tm) => ({ label: tm.label, vpVal: tm.vpVal, isUniqueMin: tm.isUniqueMin, isTie: false })),
            sumLabel: `O${mSub}`,
            sumVp: u.sumVp,
            minVp: u.minVp,
            nonMinBound,
            hasUniqueMin: u.hasUniqueMin,
            exactStr: `${u.sumNumStr}/${u.sumDenStr}`,
          };
        })();

    const allCols = [
      ...data.terms,
      { label: data.sumLabel, vpVal: data.sumVp, isUniqueMin: false, isTie: pr.tie, isSum: true },
    ];

    const compact = layout.leftW < 340;
    const minDomainY = Math.min(0, data.minVp, data.sumVp) - 0.35;
    const maxDomainY = Math.max(1, ...allCols.map((c) => c.vpVal)) + 0.45;
    const stage = computeStageBox(layout, {
      topY: pillBot + 24,
      bottomPad: 44,
      sidePad: compact ? 34 : 52,
      maxW: 440,
      maxH: 250,
      centerShiftX: compact ? 8 : -20,
    });
    const frame = createPlotFrame(stage, {
      xMin: 0,
      xMax: allCols.length,
      yMin: minDomainY,
      yMax: maxDomainY,
    });
    const yTicks: number[] = [];
    for (let v = Math.ceil(minDomainY); v <= Math.floor(maxDomainY); v++) {
      yTicks.push(v);
    }

    drawPlotGridAndAxes(ctx, pal, frame, {
      xTicks: [],
      yTicks,
      yAxisLabel: `v${pSub}`,
      tickFontSize: 12,
      axisLabelFontSize: 14,
      axisOverhang: 6,
      seedBase: 35200,
    });

    const zeroY = frame.toY(0);
    const slotW = stage.w / allCols.length;
    const barW = Math.min(60, slotW * 0.66);

    if (compact) {
      handLabel(ctx, `v${pSub} = 0 (ℤ threshold)`, stage.right, stage.y - 6, {
        size: 10,
        color: pal.muted,
        align: 'right',
        halo: pal.halo,
      });
    } else {
      handLabel(ctx, `v${pSub} = 0`, stage.right + 14, zeroY - 7, {
        size: 12,
        color: pal.muted,
        align: 'left',
        halo: pal.halo,
      });
      handLabel(ctx, `(ℤ threshold)`, stage.right + 14, zeroY + 8, {
        size: 11,
        color: pal.muted,
        align: 'left',
        halo: pal.halo,
      });
    }

    // Lock level dashed line at minVp
    const minY = frame.toY(data.minVp);
    if (stepIdx >= 1) {
      roughLine(ctx, stage.x - 4, minY, stage.right + 4, minY, {
        stroke: pr.tie ? pal.red : pal.gold,
        lw: 1.6,
        dash: [5, 4],
        alpha: 0.78,
        seed: 35250,
      });
      const lockText = pr.tie ? `Tied min = 1` : `Unique min = ${fmtSigned(data.minVp)}`;
      if (compact) {
        handLabel(ctx, lockText, stage.x + 6, pr.tie ? minY - 12 : minY + 14, {
          size: 10,
          color: pr.tie ? pal.red : pal.gold,
          align: 'left',
          halo: pal.halo,
        });
      } else {
        handLabel(ctx, lockText, stage.right + 14, minY, {
          size: 12,
          color: pr.tie ? pal.red : pal.gold,
          align: 'left',
          halo: pal.halo,
        });
      }
    }

    allCols.forEach((item: { label: string; vpVal: number; isUniqueMin: boolean; isTie: boolean; isSum?: boolean }, i) => {
      const bx = stage.x + i * slotW + (slotW - barW) / 2;
      const isSum = Boolean(item.isSum);
      if (isSum && stepIdx === 0) return;

      const scaleP = isSum ? (stepIdx >= 1 ? prog : 0) : 1;
      const col = isSum
        ? pr.tie
          ? pal.red
          : pal.green
        : item.isUniqueMin
          ? pal.gold
          : item.isTie
            ? pal.red
            : pal.blue;
      const soft = isSum
        ? pr.tie
          ? pal.redSoft
          : pal.greenSoft
        : item.isUniqueMin
          ? pal.goldSoft
          : item.isTie
            ? pal.redSoft
            : pal.blueSoft;

      if (item.vpVal === 0) {
        roughRoundRect(ctx, bx, zeroY - 10, barW, 20, 5, {
          fill: pal.cardBg,
          stroke: 'none',
          lw: 0,
          seed: 35390 + i * 29,
        });
        roughRoundRect(ctx, bx, zeroY - 10, barW, 20, 5, {
          fill: soft,
          stroke: col,
          lw: 1.6,
          alpha: hoverTag === 'bundle' ? 1 : 0.9,
          seed: 35400 + i * 29,
        });
        handLabel(ctx, `v=0`, bx + barW / 2, zeroY, { size: compact ? 10 : 12, color: col, halo: pal.halo });
      } else {
        const targetY = frame.toY(item.vpVal * scaleP);
        const yTop = Math.min(zeroY, targetY);
        const h = Math.abs(targetY - zeroY);
        roughRoundRect(ctx, bx, yTop, barW, Math.max(4, h), 7, {
          fill: soft,
          stroke: col,
          lw: item.isUniqueMin || isSum ? 2.8 : 1.8,
          doubleStroke: item.isUniqueMin || (isSum && !pr.tie),
          seed: 35400 + i * 29,
        });
        hachureRect(ctx, bx + 2, yTop + 2, barW - 4, Math.max(2, h - 4), {
          stroke: col,
          gap: 8,
          alpha: 0.25,
          seed: 35450 + i * 29,
        });
        handLabel(ctx, `v=${fmtSigned(item.vpVal)}`, bx + barW / 2, item.vpVal > 0 ? yTop - 13 : yTop + h + 13, {
          size: compact ? 11 : 13,
          color: col,
          halo: pal.halo,
        });
      }

      handLabel(ctx, item.label, bx + barW / 2, pr.tie ? zeroY + 18 : zeroY - 26, {
        size: compact ? 11 : 14,
        color: isSum ? col : pal.ink,
        halo: pal.halo,
      });
    });

    drawLegendRow(
      ctx,
      pal,
      pr.tie
        ? [
            { label: 'Tied min', tone: 'red', swatch: 'box' },
            { label: 'Sum jump', tone: 'red', swatch: 'line' },
          ]
        : [
            { label: 'Unique min', tone: 'gold', swatch: 'box' },
            { label: 'v ≥ 0', tone: 'blue', swatch: 'box' },
            { label: 'Locked sum', tone: 'green', swatch: 'box' },
          ],
      layout.leftCx,
      layout.safeBot - 15,
      { fontSize: compact ? 10 : 12, swatchSize: 4, maxWidth: layout.leftW - 24, seedBase: 35800 }
    );

    const summary: SummaryLine[] = pr.tie
      ? [
          { text: `Tie Example at p = 3: 3 + 15 = 18`, color: pal.red, tag: 'bundle' },
          { text: `v₃(3) = 1 and v₃(15) = 1 (tied)`, color: pal.red, divider: true, tag: 'bundle' },
          { text: `Mod 3 cancellation allows extra factor 3:`, color: pal.ink, size: 16, tag: 'lock' },
          { text: `v₃(18) = 2 > min(1, 1) = 1`, color: pal.red, size: 18, divider: true, tag: 'lock', highlight: stepIdx >= 1 ? pal.red : undefined },
        ]
      : [
          { text: `O${mSub} = 1 + 1/3 + … + 1/${2 * pr.m - 1} at p = ${pr.p}`, color: pal.blue, size: 17, tag: 'bundle' },
          { text: `Non-minimal B has v${pSub}(B) ≥ ${fmtSigned(data.nonMinBound)}`, color: pal.blue, divider: true, tag: 'bundle' },
          { text: `Unique minimum v${pSub} = ${fmtSigned(data.minVp)} (no tie)`, color: pal.gold, size: 18, tag: 'lock' },
          { text: `Exact sum = ${data.exactStr} ⇒ v${pSub} = ${fmtSigned(data.sumVp)}`, color: pal.green, size: 17, divider: true, tag: 'lock', highlight: stepIdx >= 1 ? pal.green : undefined },
          { text: `v${pSub} < 0 ⇒ O${mSub} ∉ ℤ ✓`, color: pal.gold, size: 18, tag: 'nonint', highlight: stepIdx === 2 ? pal.gold : undefined },
        ];

    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'ULTRAMETRIC LOCK', summary, hoverTag, 35900);
  },
};
