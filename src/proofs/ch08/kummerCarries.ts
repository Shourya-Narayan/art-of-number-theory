import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeKummerCarries } from '../../engine/math/models/ch08';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 8: Thm 8.6 (Fig 8.3): Kummer Base-p Carry Engine
// =========================================================================
const KUMMER_PRIMES = [2, 3, 5];

export const kummerCarriesProof: ProofModule = {
  id: 'kummer-carries',
  chapter: 8,
  badge: 'Thm 8.6',
  title: "Kummer's Base-p Carry Engine",
  stage: 'Thm',
  hint: 'Slide k ∈ [1..99] in C(100, k) or switch base p ∈ {2, 3, 5}',
  slider: {
    label: 'Choose k in C(100,k)',
    min: 1,
    max: 99,
    step: 1,
    defaultValue: 37,
    formatValue: (v) => `C(100, ${Math.round(v)})`,
  },
  defaultExtra: { primeIdx: 0 },
  steps: [
    {
      label: '1 · Split N = k + (N − k) in Base p',
      duration: 2300,
      chips: (val, extra) => {
        const k = clamp(Math.round(val), 1, 99);
        const p = KUMMER_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, KUMMER_PRIMES.length - 1)];
        return [
          { text: `${k} + ${100 - k} = 100`, tag: 'digits', tone: 'blue' },
          { text: `Base p = ${p}`, tag: 'digits', tone: 'violet' },
        ];
      },
    },
    {
      label: '2 · Track Column Carries cᵢ ∈ {0, 1}',
      duration: 2600,
      chips: (val, extra) => {
        const k = clamp(Math.round(val), 1, 99);
        const p = KUMMER_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, KUMMER_PRIMES.length - 1)];
        const kum = computeKummerCarries(100, k, p);
        return [
          { text: `Carries = ${kum.totalCarries}`, tag: 'carries', tone: 'red' },
          { text: `Each carry drops S_${p} by ${p - 1}`, tag: 'carries', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Exact Valuation vₚ(C(100, k))',
      duration: 2800,
      isResult: true,
      chips: (val, extra) => {
        const k = clamp(Math.round(val), 1, 99);
        const p = KUMMER_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, KUMMER_PRIMES.length - 1)];
        const kum = computeKummerCarries(100, k, p);
        return [
          { text: `v_${p}(C(100,${k})) = ${kum.totalCarries}`, tag: 'carries', tone: 'green' },
          { text: kum.totalCarries === 0 ? `${p} ∤ C(100,${k}) (Lucas!)` : `${p}^${kum.totalCarries} ∥ C(100,${k})`, tag: 'carries', tone: 'blue' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setExtra }) => {
    const k = clamp(Math.round(param), 1, 99);
    const pIdx = clamp(Math.round(extra.primeIdx ?? 0), 0, KUMMER_PRIMES.length - 1);
    const p = KUMMER_PRIMES[pIdx];
    const kum = computeKummerCarries(100, k, p);
    const prog = easeOutCubic(t);

    const pillW = 62;
    const pillH = 24;
    const pillY = layout.safeTop + 6;
    const pillStartX = layout.leftCx - ((KUMMER_PRIMES.length * (pillW + 8)) - 8) / 2;
    KUMMER_PRIMES.forEach((pv, idx) => {
      const bx = pillStartX + idx * (pillW + 8);
      const active = idx === pIdx;
      roughRoundRect(ctx, bx, pillY, pillW, pillH, 8, {
        fill: active ? pal.violetSoft : pal.cardBg,
        stroke: active ? pal.violet : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 26020 + idx * 17,
      });
      handLabel(ctx, `p = ${pv}`, bx + pillW / 2, pillY + pillH / 2, {
        size: 14,
        color: active ? pal.violet : pal.muted,
      });
      registerRegion({
        id: `kum-prime-${pv}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setExtra?.('primeIdx', idx),
      });
    });

    const cols = kum.digitsSum.length;
    const cellW = clamp(Math.min((layout.leftW - 110) / cols, 56), 34, 56);
    const totalW = cols * cellW;
    const startX = layout.leftCx - totalW / 2 + 16;
    const carryY = layout.leftCy - 72;
    const row1Y = layout.leftCy - 24;
    const row2Y = layout.leftCy + 20;
    const sumY = layout.leftCy + 74;

    handLabel(ctx, `carry`, startX - 18, carryY, { size: 15, color: pal.red, align: 'right' });
    handLabel(ctx, `${k} =`, startX - 18, row1Y, { size: 17, color: pal.blue, align: 'right' });
    handLabel(ctx, `+ ${100 - k} =`, startX - 18, row2Y, { size: 17, color: pal.violet, align: 'right' });
    handLabel(ctx, `100 =`, startX - 18, sumY, { size: 17, color: pal.green, align: 'right' });

    roughRoundRect(ctx, startX - 6, row2Y + 24, totalW + 12, 3, 2, {
      fill: pal.ink,
      stroke: pal.ink,
      lw: 1,
      seed: 26100,
    });

    for (let pos = 0; pos < cols; pos++) {
      const colIdx = cols - 1 - pos;
      const cx = startX + colIdx * cellW + cellW / 2;
      const dA = kum.digitsK[pos];
      const dB = kum.digitsRest[pos];
      const dS = kum.digitsSum[pos];
      const carryOut = kum.carries[pos];
      const carryIn = pos > 0 ? kum.carries[pos - 1] : 0;

      handLabel(ctx, `${p}^${pos}`, cx, carryY - 28, { size: 13, color: pal.muted });

      if (stepIdx >= 1 && carryIn === 1) {
        const rev = stepIdx === 1 ? clamp(prog * cols - (pos - 1) * 0.7, 0, 1) : 1;
        roughRoundRect(ctx, cx - 14, carryY - 14, 28, 28, 7, {
          fill: pal.redSoft,
          stroke: pal.red,
          lw: hoverTag === 'carries' ? 3 : 2,
          alpha: rev,
          seed: 26200 + pos * 19,
        });
        handLabel(ctx, `+1`, cx, carryY, { size: 15, color: pal.red, alpha: rev });
      }

      roughRoundRect(ctx, cx - 16, row1Y - 16, 32, 32, 6, {
        fill: pal.blueSoft,
        stroke: pal.blue,
        lw: 1.6,
        seed: 26300 + pos * 11,
      });
      handLabel(ctx, `${dA}`, cx, row1Y, { size: 19, color: pal.ink });

      roughRoundRect(ctx, cx - 16, row2Y - 16, 32, 32, 6, {
        fill: pal.violetSoft,
        stroke: pal.violet,
        lw: 1.6,
        seed: 26400 + pos * 13,
      });
      handLabel(ctx, `${dB}`, cx, row2Y, { size: 19, color: pal.ink });

      roughRoundRect(ctx, cx - 16, sumY - 16, 32, 32, 6, {
        fill: carryOut && stepIdx >= 1 ? pal.goldSoft : pal.greenSoft,
        stroke: carryOut && stepIdx >= 1 ? pal.gold : pal.green,
        lw: carryOut && stepIdx >= 1 ? 2.4 : 1.7,
        seed: 26500 + pos * 17,
      });
      handLabel(ctx, `${dS}`, cx, sumY, { size: 19, color: pal.ink });

      if (stepIdx >= 1 && carryOut === 1 && colIdx > 0) {
        const nextCx = startX + (colIdx - 1) * cellW + cellW / 2;
        roughArrow(ctx, cx - 6, row1Y - 18, nextCx + 10, carryY + 12, {
          stroke: pal.red,
          lw: 1.8,
          headSize: 6,
          alpha: stepIdx === 1 ? prog : 0.9,
          seed: 26600 + pos * 23,
        });
      }
    }

    const sK = kum.digitsK.reduce((a, b) => a + b, 0);
    const sR = kum.digitsRest.reduce((a, b) => a + b, 0);
    const sN = kum.digitsSum.reduce((a, b) => a + b, 0);
    const summary: SummaryLine[] = [
      { text: `C(100, ${k}) in base p = ${p}`, color: pal.blue, tag: 'digits' },
      { text: `S_${p}(${k}) = ${sK},  S_${p}(${100 - k}) = ${sR}`, color: pal.violet, size: 17, tag: 'digits' },
      { text: `S_${p}(100) = ${sN}`, color: pal.ink, size: 17, tag: 'digits' },
      { text: `(${sK} + ${sR} − ${sN}) / ${p - 1} = ${kum.totalCarries}`, color: pal.gold, size: 18, divider: true, tag: 'carries' },
      {
        text: `v_${p}(C(100,${k})) = ${kum.totalCarries} carries`,
        color: pal.green,
        divider: true,
        tag: 'carries',
        highlight: stepIdx === 2 ? pal.green : undefined,
      },
    ];
    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'KUMMER CARRIES', summary, hoverTag, 26900);
  },
};
