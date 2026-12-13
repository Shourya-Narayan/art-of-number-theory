import { clamp, easeOutCubic } from '../../engine/math/core';
import { gcd } from '../../engine/math/numberTheory';
import { computeEulerLasso } from '../../engine/math/models/ch05';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCircle,
  roughCurvedArrow,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 5: Lem 5.15: Non-Coprime Euler Stabilization Lasso
// =========================================================================
interface LassoPreset {
  a: number;
  n: number;
  targetK: number;
  primeNote: string;
}

const LASSO_PRESETS: LassoPreset[] = [
  { a: 6, n: 100, targetK: 2025, primeNote: '100 = 2²·5², v₂=2' },
  { a: 2, n: 20, targetK: 2025, primeNote: '20 = 2²·5, v₂=2' },
  { a: 6, n: 20, targetK: 2025, primeNote: '20 = 2²·5, v₂=2' },
  { a: 4, n: 18, targetK: 2025, primeNote: '18 = 2·3², v₃=2' },
];

export const eulerLassoProof: ProofModule = {
  id: 'euler-lasso',
  chapter: 5,
  badge: 'Lem 5.15',
  title: 'Non-Coprime Euler Lasso',
  stage: 'Thm',
  hint: 'Pick any non-coprime pair (a, n) to watch the preperiod tail stabilize into a pure cycle before φ(n)',
  slider: {
    label: 'Preset Pair',
    min: 0,
    max: LASSO_PRESETS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => {
      const pr = LASSO_PRESETS[clamp(Math.round(v), 0, LASSO_PRESETS.length - 1)];
      return `${pr.a}^k mod ${pr.n} (gcd=${gcd(pr.a, pr.n)})`;
    },
  },
  steps: [
    {
      label: '1 · Preperiod Tail',
      duration: 2100,
      chips: (v) => {
        const pr = LASSO_PRESETS[clamp(Math.round(v), 0, LASSO_PRESETS.length - 1)];
        return [{ text: `Prime powers pᵉ ∥ ${pr.n} decay`, tag: 'tail', tone: 'gold' }];
      },
    },
    {
      label: '2 · Pure Cycle Loop',
      duration: 2300,
      chips: (v) => {
        const pr = LASSO_PRESETS[clamp(Math.round(v), 0, LASSO_PRESETS.length - 1)];
        const las = computeEulerLasso(pr.a, pr.n);
        return [{ text: `Loop length L = ${las.period}`, tag: 'cycle', tone: 'blue' }];
      },
    },
    {
      label: '3 · φ(n) ≥ e Threshold',
      duration: 2400,
      chips: (v) => {
        const pr = LASSO_PRESETS[clamp(Math.round(v), 0, LASSO_PRESETS.length - 1)];
        const las = computeEulerLasso(pr.a, pr.n);
        return [{ text: `φ(${pr.n}) = ${las.phiN} ≥ tail ${las.preperiod}`, tag: 'thresh', tone: 'violet' }];
      },
    },
    {
      label: '4 · Universal Reduction',
      duration: 2600,
      isResult: true,
      chips: (v) => {
        const pr = LASSO_PRESETS[clamp(Math.round(v), 0, LASSO_PRESETS.length - 1)];
        const las = computeEulerLasso(pr.a, pr.n);
        return [
          { text: `${pr.a}^k ≡ ${pr.a}^(φ+k mod φ) ≡ ${las.evalMod(pr.targetK)}`, tag: 'eval', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const pIdx = clamp(Math.round(param), 0, LASSO_PRESETS.length - 1);
    const pr = LASSO_PRESETS[pIdx];
    const las = computeEulerLasso(pr.a, pr.n);
    const prog = easeOutCubic(t);

    // Preset pills at top
    const pillW = Math.min(118, Math.floor((layout.leftW - 36) / LASSO_PRESETS.length));
    const pillH = 24;
    const gap = 8;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - ((LASSO_PRESETS.length * (pillW + gap)) - gap) / 2;

    LASSO_PRESETS.forEach((item, idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = idx === pIdx;
      roughRoundRect(ctx, bx, pillY, pillW, pillH, 8, {
        fill: active ? pal.goldSoft : pal.cardBg,
        stroke: active ? pal.gold : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 19010 + idx * 19,
      });
      handLabel(ctx, `${item.a}^k mod ${item.n}`, bx + pillW / 2, pillY + pillH / 2, {
        size: 13,
        color: active ? pal.gold : pal.muted,
      });
      registerRegion({
        id: `lasso-preset-${idx}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setParam?.(idx),
      });
    });

    const tailCount = las.tail.length;
    const topSpace = pillY + pillH + 22;
    const availH = Math.max(170, layout.safeBot - topSpace - 38);
    const cy = topSpace + availH * 0.52;
    const cycleR = Math.min(availH * 0.34, layout.leftW * 0.24, 108);
    const tailStep = Math.min(82, Math.max(58, (layout.leftW * 0.42) / Math.max(1, tailCount)));
    const totalW = tailCount * tailStep + cycleR * 2;
    const tailX0 = layout.leftCx - totalW * 0.46 + 14;
    const cycleCx = tailX0 + tailCount * tailStep + cycleR;

    const cyclePos = (idx: number): [number, number] => {
      const ang = Math.PI + (idx / las.cycle.length) * Math.PI * 2;
      return [cycleCx + Math.cos(ang) * cycleR, cy + Math.sin(ang) * cycleR];
    };

    const tailPos = (idx: number): [number, number] => [tailX0 + idx * tailStep, cy];

    const headerY = Math.max(topSpace + 12, cy - cycleR - 48);
    handLabel(ctx, `Transient Tail (k < ${las.preperiod})`, tailX0 + ((tailCount - 1) * tailStep) / 2, headerY, {
      size: 16,
      color: pal.gold,
      halo: pal.halo,
    });
    handLabel(ctx, `Periodic Cycle (L = ${las.period} | φ(${pr.n})=${las.phiN})`, cycleCx, headerY, {
      size: 17,
      color: pal.blue,
      halo: pal.halo,
    });

    roughCircle(ctx, cycleCx, cy, cycleR, {
      stroke: pal.ghost,
      lw: 1.4,
      dash: [5, 5],
      alpha: stepIdx >= 1 ? 0.8 : 0.3,
      seed: 19100,
    });

    const tailSpot = hoverTag === 'tail';
    const tailAlpha = hoverTag && !tailSpot && hoverTag !== 'thresh' ? 0.28 : 0.95;
    for (let i = 0; i < tailCount; i++) {
      const [x1, y1] = tailPos(i);
      const [x2, y2] = i + 1 < tailCount ? tailPos(i + 1) : cyclePos(0);
      const lp = stepIdx === 0 ? clamp(prog * tailCount - i, 0, 1) : 1;
      if (lp <= 0.02) continue;
      const sx1 = x1 + 22;
      const sx2 = x2 - 24;
      roughArrow(ctx, sx1, y1, sx1 + (sx2 - sx1) * lp, y2, {
        stroke: pal.gold,
        lw: tailSpot ? 3.2 : 2.3,
        dash: [6, 4],
        headSize: 8,
        alpha: tailAlpha,
        seed: 19200 + i * 31,
      });
      if (lp > 0.65) {
        handLabel(ctx, `×${pr.a}`, (sx1 + sx2) / 2, y1 - 15, {
          size: 15,
          color: pal.gold,
          halo: pal.halo,
          alpha: tailAlpha,
        });
      }
    }

    if (stepIdx >= 1) {
      const cycleSpot = hoverTag === 'cycle' || hoverTag === 'eval';
      const cAlpha = hoverTag && !cycleSpot && hoverTag !== 'thresh' ? 0.25 : 0.95;
      const L = las.cycle.length;
      const edgeProg = stepIdx === 1 ? prog * L : L;

      for (let i = 0; i < L; i++) {
        const lp = clamp(edgeProg - i, 0, 1);
        if (lp <= 0.02) continue;
        const [x1, y1] = cyclePos(i);
        const [x2, y2] = cyclePos((i + 1) % L);
        const ang1 = Math.atan2(y1 - cy, x1 - cycleCx);
        const ang2 = Math.atan2(y2 - cy, x2 - cycleCx);
        const sx1 = x1 + Math.cos(ang1 + Math.PI / 2) * 20;
        const sy1 = y1 + Math.sin(ang1 + Math.PI / 2) * 20;
        const sx2 = x2 + Math.cos(ang2 - Math.PI / 2) * 20;
        const sy2 = y2 + Math.sin(ang2 - Math.PI / 2) * 20;

        const midAng = ang1 + Math.PI / L;
        const cpx = cycleCx + Math.cos(midAng) * (cycleR * 1.14);
        const cpy = cy + Math.sin(midAng) * (cycleR * 1.14);

        roughCurvedArrow(ctx, sx1, sy1, cpx, cpy, sx2, sy2, {
          stroke: pal.blue,
          lw: cycleSpot ? 3.2 : 2.3,
          headSize: 8,
          progress: easeOutCubic(lp),
          alpha: cAlpha,
          seed: 19300 + i * 37,
        });
      }
    }

    las.tail.forEach((node, i) => {
      const [px, py] = tailPos(i);
      roughCircle(ctx, px, py, 21, {
        fill: pal.goldSoft,
        stroke: pal.gold,
        lw: tailSpot ? 3 : 2.1,
        alpha: tailAlpha,
        seed: 19400 + i * 29,
      });
      handLabel(ctx, `${node.val}`, px, py + 1, {
        size: 20,
        color: pal.ink,
        halo: pal.halo,
        alpha: tailAlpha,
      });
      handLabel(ctx, `k=${node.k}`, px, py + 33, {
        size: 15,
        color: pal.gold,
        halo: pal.halo,
        alpha: tailAlpha,
      });
    });

    const targetVal = las.evalMod(pr.targetK);
    const reducedK = las.reducedExp(pr.targetK);
    las.cycle.forEach((node, i) => {
      const [px, py] = cyclePos(i);
      const isEntry = i === 0;
      const isTarget = stepIdx >= 3 && node.val === targetVal;
      const fill = isTarget ? pal.greenSoft : isEntry ? pal.violetSoft : pal.blueSoft;
      const stroke = isTarget ? pal.green : isEntry ? pal.violet : pal.blue;

      roughCircle(ctx, px, py, isTarget ? 24 : 21, {
        fill,
        stroke,
        lw: isTarget ? 3.2 : 2.1,
        alpha: stepIdx >= 1 ? 1 : 0.35,
        seed: 19500 + i * 29,
        doubleStroke: isTarget,
      });
      handLabel(ctx, `${node.val}`, px, py + 1, {
        size: isTarget ? 22 : 20,
        color: isTarget ? pal.green : pal.ink,
        halo: pal.halo,
        alpha: stepIdx >= 1 ? 1 : 0.35,
      });

      const ang = Math.PI + (i / las.cycle.length) * Math.PI * 2;
      const lx = isEntry ? px - 6 : px + Math.cos(ang) * 35;
      const ly = isEntry ? py + 34 : py + Math.sin(ang) * 35;
      handLabel(ctx, `k=${node.k}`, lx, ly, {
        size: 14,
        color: isTarget ? pal.green : isEntry ? pal.violet : pal.muted,
        halo: pal.halo,
        alpha: stepIdx >= 1 ? 1 : 0.35,
      });
    });

    if (stepIdx >= 2) {
      handLabel(ctx, `k ≥ ${las.preperiod}`, cycleCx, cy - 10, {
        size: 18,
        color: pal.violet,
        halo: pal.halo,
      });
      handLabel(ctx, `φ(${pr.n}) = ${las.phiN}`, cycleCx, cy + 12, {
        size: 17,
        color: pal.green,
        halo: pal.halo,
      });
    }

    if (stepIdx >= 3) {
      handLabel(
        ctx,
        `${pr.a}^${pr.targetK} ≡ ${pr.a}^(${las.phiN}+${pr.targetK % las.phiN}) = ${pr.a}^${reducedK} ≡ ${targetVal} (mod ${pr.n})`,
        layout.leftCx,
        Math.min(layout.safeBot - 18, cy + cycleR + 50),
        {
          size: 19,
          color: pal.green,
          halo: pal.halo,
          alpha: prog,
        }
      );
    }

    const summary: SummaryLine[] = [
      { text: `${pr.a}^k mod ${pr.n}  (${pr.primeNote})`, color: pal.blue, size: 17, tag: 'tail' },
      {
        text: `Tail: ${las.tail.map((x) => x.val).join(' → ')} (k < ${las.preperiod})`,
        color: pal.gold,
        size: 19,
        tag: 'tail',
      },
      {
        text: `Loop (L=${las.period}): ${las.cycle.map((x) => x.val).join('→')}`,
        color: pal.blue,
        size: 17,
        tag: 'cycle',
      },
      {
        text: `φ(${pr.n}) = ${las.phiN} ≥ ${las.preperiod} (safe!)`,
        color: pal.violet,
        size: 19,
        divider: true,
        tag: 'thresh',
        highlight: stepIdx === 2 ? pal.violet : undefined,
      },
      {
        text: `k=${pr.targetK} → ${las.phiN}+(${pr.targetK} mod ${las.phiN})=${reducedK}`,
        color: pal.ink,
        size: 18,
        tag: 'eval',
      },
      {
        text: `${pr.a}^${pr.targetK} ≡ ${targetVal} (mod ${pr.n})`,
        color: pal.green,
        divider: true,
        tag: 'eval',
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
      'EULER LASSO LAW',
      summary,
      hoverTag,
      19900
    );
  },
};
