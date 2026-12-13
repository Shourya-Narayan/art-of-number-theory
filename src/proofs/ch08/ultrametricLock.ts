import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeUltrametricOddHarmonic } from '../../engine/math/models/ch08';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 8: Lem 8.4 (Fig 8.1): Ultrametric Unique Minimum Principle on O_m
// =========================================================================
const ULTRA_PRESETS = [
  { m: 4, p: 3, tie: false, label: 'O₄ (p=3)' },
  { m: 5, p: 3, tie: false, label: 'O₅ (1/9 min)' },
  { m: 7, p: 3, tie: false, label: 'O₇ (p=3)' },
  { m: 4, p: 5, tie: false, label: 'O₄ (p=5)' },
  { m: 3, p: 3, tie: true, label: 'TIE: 3+15=18' },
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
        if (pr.tie) return [{ text: `v₃(3) = 1, v₃(15) = 1 (TIED minimum!)`, tag: 'bundle', tone: 'red' }];
        const u = computeUltrametricOddHarmonic(pr.m, pr.p);
        return [{ text: `v_${pr.p}(B) ≥ 0 > min = ${u.minVp}`, tag: 'bundle', tone: 'blue' }];
      },
    },
    {
      label: '2 · Strict ultrametric equality on sum',
      duration: 2400,
      chips: (v) => {
        const pr = ULTRA_PRESETS[clamp(Math.round(v), 0, ULTRA_PRESETS.length - 1)];
        if (pr.tie) return [{ text: `3 + 15 = 18 ⇒ v₃ jumps from 1 to 2!`, tag: 'lock', tone: 'red' }];
        const u = computeUltrametricOddHarmonic(pr.m, pr.p);
        return [{ text: `v_${pr.p}(${u.sumNumStr}/${u.sumDenStr}) = ${u.sumVp} (LOCKED)`, tag: 'lock', tone: 'green' }];
      },
    },
    {
      label: '3 · Non-integrality when unique min < 0',
      duration: 2600,
      isResult: true,
      chips: (v) => {
        const pr = ULTRA_PRESETS[clamp(Math.round(v), 0, ULTRA_PRESETS.length - 1)];
        if (pr.tie) return [{ text: `Tie escapes unique min lock!`, tag: 'nonint', tone: 'red' }];
        const u = computeUltrametricOddHarmonic(pr.m, pr.p);
        return [
          { text: `v_${pr.p} = ${u.sumVp} < 0 ⇒ O_${pr.m} ∉ ℤ`, tag: 'nonint', tone: 'gold' },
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
    const pillW = Math.min(104, Math.floor((layout.leftW - 36) / ULTRA_PRESETS.length));
    const gap = 6;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - ((ULTRA_PRESETS.length * (pillW + gap)) - gap) / 2;
    ULTRA_PRESETS.forEach((item, idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = idx === pIdx;
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? (item.tie ? pal.redSoft : pal.blueSoft) : pal.cardBg,
        stroke: active ? (item.tie ? pal.red : pal.blue) : pal.cardBorder,
        lw: active ? 2 : 1.1,
        seed: 35010 + idx * 17,
      });
      handLabel(ctx, item.label, bx + pillW / 2, pillY + 12, {
        size: 11,
        color: active ? (item.tie ? pal.red : pal.blue) : pal.muted,
      });
      registerRegion({
        id: `ultra-preset-${idx}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setParam?.(idx),
      });
    });

    const data = pr.tie
      ? {
          terms: [
            { label: '3', vpVal: 1, isUniqueMin: false, isTie: true },
            { label: '15', vpVal: 1, isUniqueMin: false, isTie: true },
          ],
          sumLabel: '3+15=18',
          sumVp: 2,
          minVp: 1,
          hasUniqueMin: false,
          exactStr: '18',
        }
      : (() => {
          const u = computeUltrametricOddHarmonic(pr.m, pr.p);
          return {
            terms: u.terms.map((tm) => ({ label: tm.label, vpVal: tm.vpVal, isUniqueMin: tm.isUniqueMin, isTie: false })),
            sumLabel: `O_${pr.m}`,
            sumVp: u.sumVp,
            minVp: u.minVp,
            hasUniqueMin: u.hasUniqueMin,
            exactStr: `${u.sumNumStr}/${u.sumDenStr}`,
          };
        })();

    const allCols = [
      ...data.terms,
      { label: data.sumLabel, vpVal: data.sumVp, isUniqueMin: false, isTie: pr.tie, isSum: true },
    ];

    const chartW = Math.min(layout.leftW - 60, 490);
    const ox = layout.leftCx - chartW / 2 + 12;
    const topSpace = pillY + 46;
    const availH = Math.max(170, layout.safeBot - topSpace - 38);
    const zeroY = pr.tie ? topSpace + availH - 22 : topSpace + 70;
    const unitPx = Math.min(62, Math.floor((availH - 96) / 2.2));
    const slotW = chartW / allCols.length;
    const barW = Math.min(60, slotW * 0.68);

    // Zero baseline v_p = 0 (Integers live >= 0!)
    roughRoundRect(ctx, ox - 8, zeroY - 1, chartW + 16, 2, 1, {
      fill: pal.ink,
      stroke: pal.ink,
      lw: 1.5,
      seed: 35200,
    });
    handLabel(ctx, `v_${pr.p} = 0 (ℤ threshold)`, ox - 6, zeroY - 12, {
      size: 12,
      color: pal.muted,
      align: 'left',
    });

    // Lock level dashed line at minVp
    const minY = zeroY - data.minVp * unitPx;
    if (stepIdx >= 1) {
      roughRoundRect(ctx, ox - 8, minY - 1, chartW + 16, 2, 1, {
        fill: pr.tie ? pal.red : pal.gold,
        stroke: pr.tie ? pal.red : pal.gold,
        lw: 1.4,
        alpha: 0.72,
        seed: 35250,
      });
      handLabel(
        ctx,
        pr.tie ? `Tied min = 1` : `Unique min = ${data.minVp}`,
        ox + chartW,
        minY + (pr.tie ? -14 : 14),
        { size: 12, color: pr.tie ? pal.red : pal.gold, align: 'right' }
      );
    }

    allCols.forEach((item: { label: string; vpVal: number; isUniqueMin: boolean; isTie: boolean; isSum?: boolean }, i) => {
      const bx = ox + i * slotW + (slotW - barW) / 2;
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
          fill: soft,
          stroke: col,
          lw: 1.6,
          alpha: hoverTag === 'bundle' ? 1 : 0.85,
          seed: 35400 + i * 29,
        });
        handLabel(ctx, `v=0`, bx + barW / 2, zeroY, { size: 12, color: col });
      } else {
        const yTop = item.vpVal > 0 ? zeroY - item.vpVal * unitPx * scaleP : zeroY;
        const h = Math.abs(item.vpVal) * unitPx * scaleP;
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
        handLabel(ctx, `v=${item.vpVal}`, bx + barW / 2, item.vpVal > 0 ? yTop - 13 : yTop + h + 13, {
          size: 13,
          color: col,
          halo: pal.halo,
        });
      }

      handLabel(ctx, item.label, bx + barW / 2, pr.tie ? zeroY + 18 : zeroY - 26, {
        size: 14,
        color: isSum ? col : pal.ink,
      });
    });

    const summary: SummaryLine[] = pr.tie
      ? [
          { text: `Tie Example at p = 3: 3 + 15 = 18`, color: pal.red, tag: 'bundle' },
          { text: `v₃(3) = 1  AND  v₃(15) = 1 (TIED!)`, color: pal.red, divider: true, tag: 'bundle' },
          { text: `Mod 3 cancellation allows extra factor 3:`, color: pal.ink, size: 16, tag: 'lock' },
          { text: `v₃(18) = 2 > min(1, 1) = 1`, color: pal.red, size: 18, divider: true, tag: 'lock', highlight: stepIdx >= 1 ? pal.red : undefined },
        ]
      : [
          { text: `O_${pr.m} = 1 + 1/3 + … + 1/${2 * pr.m - 1} at p = ${pr.p}`, color: pal.blue, size: 17, tag: 'bundle' },
          { text: `Non-minimal B has v_${pr.p}(B) ≥ 0`, color: pal.blue, divider: true, tag: 'bundle' },
          { text: `Unique minimum v_${pr.p} = ${data.minVp} (NO tie!)`, color: pal.gold, size: 18, tag: 'lock' },
          { text: `Exact sum = ${data.exactStr} ⇒ v_${pr.p} = ${data.sumVp}`, color: pal.green, size: 17, divider: true, tag: 'lock', highlight: stepIdx >= 1 ? pal.green : undefined },
          { text: `v_${pr.p} < 0 ⇒ O_${pr.m} ∉ ℤ ✓`, color: pal.gold, size: 18, tag: 'nonint', highlight: stepIdx === 2 ? pal.gold : undefined },
        ];

    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'ULTRAMETRIC LOCK', summary, hoverTag, 35900);
  },
};
