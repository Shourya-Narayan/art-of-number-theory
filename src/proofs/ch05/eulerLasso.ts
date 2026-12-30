import { clamp, easeOutCubic } from '../../engine/math/core';
import { gcd } from '../../engine/math/numberTheory';
import { computeEulerLasso } from '../../engine/math/models/ch05';
import {
  circleOrbitPoint,
  computeStageBox,
  drawModularWheel,
  drawPillBar,
  type WheelNodeSpec,
} from '../../engine/canvasUi';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCircle,
  roughCurvedArrow,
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

const SUP_MAP: Record<string, string> = {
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
  '+': '⁺',
  '-': '⁻',
};

function toSup(val: number | string): string {
  return String(val)
    .split('')
    .map((ch) => SUP_MAP[ch] ?? ch)
    .join('');
}

const LASSO_PRESETS: LassoPreset[] = [
  { a: 6, n: 100, targetK: 2025, primeNote: '100 = 2²·5², v₂ = 2' },
  { a: 2, n: 20, targetK: 2025, primeNote: '20 = 2²·5, v₂ = 2' },
  { a: 6, n: 20, targetK: 2025, primeNote: '20 = 2²·5, v₂ = 2' },
  { a: 4, n: 18, targetK: 2025, primeNote: '18 = 2·3², v₂ = 1' },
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
      return `${pr.a}ᵏ mod ${pr.n} (gcd = ${gcd(pr.a, pr.n)})`;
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
        const redK = las.reducedExp(pr.targetK);
        return [
          {
            text: `${pr.a}${toSup(pr.targetK)} ≡ ${pr.a}${toSup(redK)} ≡ ${las.evalMod(pr.targetK)} (mod ${pr.n})`,
            tag: 'eval',
            tone: 'green',
          },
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

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      LASSO_PRESETS.map((item, idx) => ({
        id: `lasso-preset-${idx}`,
        label: `${item.a}ᵏ mod ${item.n}`,
        active: idx === pIdx,
        tone: 'gold' as const,
        onClick: () => setParam?.(idx),
      })),
      registerRegion,
      { pillW: 118, gap: 8, fontSize: 13, seedBase: 19010 }
    );

    const tailCount = las.tail.length;
    const stage = computeStageBox(layout, {
      topY: pillBot + 22,
      bottomPad: 38,
      sidePad: 12,
    });
    const cy = stage.y + stage.h * 0.52;
    const cycleR = Math.min(stage.h * 0.34, layout.leftW * 0.24, 108);
    const tailStep = Math.min(82, Math.max(58, (layout.leftW * 0.42) / Math.max(1, tailCount)));
    const totalW = tailCount * tailStep + cycleR * 2;
    const tailX0 = stage.cx - totalW * 0.46 + 14;
    const cycleCx = tailX0 + tailCount * tailStep + cycleR;

    const cyclePos = (idx: number): [number, number] =>
      circleOrbitPoint(cycleCx, cy, cycleR, idx, las.cycle.length, Math.PI);

    const tailPos = (idx: number): [number, number] => [tailX0 + idx * tailStep, cy];

    const headerY = Math.max(stage.y + 12, cy - cycleR - 48);
    handLabel(ctx, `Transient Tail (k < ${las.preperiod})`, tailX0 + ((tailCount - 1) * tailStep) / 2, headerY, {
      size: 16,
      color: pal.gold,
      halo: pal.halo,
    });
    handLabel(ctx, `Periodic Cycle (L = ${las.period} | φ(${pr.n}) = ${las.phiN})`, cycleCx, headerY, {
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
    const wheelNodes: WheelNodeSpec[] = las.cycle.map((node, i) => {
      const isEntry = i === 0;
      const isTarget = stepIdx >= 3 && node.val === targetVal;
      const fill = isTarget ? pal.greenSoft : isEntry ? pal.violetSoft : pal.blueSoft;
      const stroke = isTarget ? pal.green : isEntry ? pal.violet : pal.blue;
      return {
        id: `lasso-cycle-${i}`,
        slot: i,
        label: `${node.val}`,
        outerLabel: isEntry ? undefined : `k=${node.k}`,
        fill,
        stroke,
        labelColor: isTarget ? pal.green : pal.ink,
        outerColor: isTarget ? pal.green : pal.muted,
        radius: isTarget ? 24 : 21,
        lw: isTarget ? 3.2 : 2.1,
        alpha: stepIdx >= 1 ? 1 : 0.35,
      };
    });
    const wheelPositions = drawModularWheel(ctx, pal, wheelNodes, registerRegion, {
      cx: cycleCx,
      cy,
      radius: cycleR,
      slotCount: las.cycle.length,
      startAngle: Math.PI,
      nodeStyle: 'circle',
      fontSize: 20,
      outerFontSize: 14,
      outerOffset: 35,
      showRing: false,
      seedBase: 19400,
    });
    if (wheelPositions.length > 0) {
      const entryPos = wheelPositions[0];
      handLabel(ctx, `k=${las.cycle[0].k}`, entryPos.x - 6, entryPos.y + 34, {
        size: 14,
        color: stepIdx >= 3 && las.cycle[0].val === targetVal ? pal.green : pal.violet,
        halo: pal.halo,
        alpha: stepIdx >= 1 ? 1 : 0.35,
      });
    }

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
        `${pr.a}${toSup(pr.targetK)} ≡ ${pr.a}${toSup(`${las.phiN}+${pr.targetK % las.phiN}`)} = ${pr.a}${toSup(reducedK)} ≡ ${targetVal} (mod ${pr.n})`,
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
      { text: `${pr.a}ᵏ mod ${pr.n}  (${pr.primeNote})`, color: pal.blue, size: 17, tag: 'tail' },
      {
        text: `Tail: ${las.tail.map((x) => x.val).join(' → ')} (k < ${las.preperiod})`,
        color: pal.gold,
        size: 19,
        tag: 'tail',
      },
      {
        text: `Loop (L = ${las.period}): ${las.cycle.map((x) => x.val).join('→')}`,
        color: pal.blue,
        size: 17,
        tag: 'cycle',
      },
      {
        text: `φ(${pr.n}) = ${las.phiN} ≥ ${las.preperiod} (in cycle)`,
        color: pal.violet,
        size: 19,
        divider: true,
        tag: 'thresh',
        highlight: stepIdx === 2 ? pal.violet : undefined,
      },
      {
        text: `k = ${pr.targetK} → ${las.phiN} + (${pr.targetK} mod ${las.phiN}) = ${reducedK}`,
        color: pal.ink,
        size: 18,
        tag: 'eval',
      },
      {
        text: `${pr.a}${toSup(pr.targetK)} ≡ ${targetVal} (mod ${pr.n})`,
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
