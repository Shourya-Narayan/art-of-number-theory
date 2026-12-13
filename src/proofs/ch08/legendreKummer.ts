import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeLegendreBaseP } from '../../engine/math/models/ch08';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 8: Thm 8.5: Legendre Layer-Cake (n ∈ [6..25], p ∈ {2, 3, 5})
// =========================================================================
const LEG_PRIMES = [2, 3, 5];

export const legendreKummerProof: ProofModule = {
  id: 'legendre-kummer',
  chapter: 8,
  badge: 'Thm 8.5',
  title: 'Legendre Layer-Cake Formula',
  stage: 'Thm',
  hint: 'Slide n ∈ [6..25] or click prime p ∈ {2, 3, 5}',
  slider: {
    label: 'Factorial n!',
    min: 6,
    max: 25,
    step: 1,
    defaultValue: 12,
    formatValue: (v) => `n = ${Math.round(v)}`,
  },
  defaultExtra: { primeIdx: 0 },
  steps: [
    {
      label: '1 · Column Towers vₚ(m)',
      duration: 2400,
      chips: (val, extra) => {
        const n = clamp(Math.round(val), 6, 25);
        const p = LEG_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1)];
        return [
          { text: `v_${p}(${n}!) = ∑_{m=1}^{${n}} v_${p}(m)`, tag: 'cols', tone: 'blue' },
          { text: `Tower height = v_${p}(m)`, tag: 'cols', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Horizontal Layers',
      duration: 2600,
      chips: (val, extra) => {
        const n = clamp(Math.round(val), 6, 25);
        const p = LEG_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1)];
        const leg = computeLegendreBaseP(n, p);
        return [
          {
            text: leg.layers.map((l) => `⌊${n}/${l.power}⌋`).join(' + '),
            tag: 'rows',
            tone: 'gold',
          },
          { text: `= ${leg.layers.map((l) => l.count).join(' + ')} = ${leg.total}`, tag: 'rows', tone: 'green' },
        ];
      },
    },
    {
      label: '3 · Base-p Digit Form',
      duration: 2600,
      isResult: true,
      chips: (val, extra) => {
        const n = clamp(Math.round(val), 6, 25);
        const p = LEG_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1)];
        const leg = computeLegendreBaseP(n, p);
        return [
          { text: `${n} = (${leg.digits})_${p},  S_${p}(${n}) = ${leg.digitSum}`, tag: 'binary', tone: 'violet' },
          { text: `v_${p}(${n}!) = (${n} − ${leg.digitSum})/${p - 1} = ${leg.total}`, tag: 'binary', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setExtra }) => {
    const n = clamp(Math.round(param), 6, 25);
    const pIdx = clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1);
    const prime = LEG_PRIMES[pIdx];
    const leg = computeLegendreBaseP(n, prime);
    const prog = easeOutCubic(t);

    const pillW = 62;
    const pillH = 24;
    const pillY = layout.safeTop + 6;
    const pillStartX = layout.leftCx - ((LEG_PRIMES.length * (pillW + 8)) - 8) / 2;
    LEG_PRIMES.forEach((pv, idx) => {
      const bx = pillStartX + idx * (pillW + 8);
      const active = idx === pIdx;
      roughRoundRect(ctx, bx, pillY, pillW, pillH, 8, {
        fill: active ? pal.blueSoft : pal.cardBg,
        stroke: active ? pal.blue : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 11020 + idx * 17,
      });
      handLabel(ctx, `p = ${pv}`, bx + pillW / 2, pillY + pillH / 2, {
        size: 14,
        color: active ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `leg-prime-${pv}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setExtra?.('primeIdx', idx),
      });
    });

    const numLayers = leg.layers.length;
    const gridW = Math.min(layout.leftW - 92, 540);
    const colW = gridW / n;
    const rowH = clamp(Math.min((layout.safeH - 165) / Math.max(3, numLayers), 42), 26, 42);
    const gx = layout.leftCx - gridW / 2 + 18;
    const baseY = layout.leftCy + (numLayers * rowH) / 2 + 14;

    const layerColors = [pal.blue, pal.gold, pal.violet, pal.red, pal.green];
    const layerSofts = [pal.blueSoft, pal.goldSoft, pal.violetSoft, pal.redSoft, pal.greenSoft];

    leg.layers.forEach((layer, rIdx) => {
      const ry = baseY - (rIdx + 1) * rowH;
      const col = layerColors[rIdx % layerColors.length];
      const soft = layerSofts[rIdx % layerSofts.length];

      if (stepIdx >= 1) {
        const rowSpot = hoverTag === 'rows';
        roughRoundRect(ctx, gx - 4, ry + 2, gridW + 8, rowH - 4, 6, {
          stroke: col,
          lw: rowSpot ? 2.6 : 1.3,
          dash: [5, 5],
          alpha: (stepIdx === 1 ? prog : 1) * (hoverTag && !rowSpot ? 0.25 : 0.72),
          seed: 11100 + rIdx * 37,
        });
      }

      handLabel(ctx, `${prime}^${rIdx + 1}|m`, gx - 12, ry + rowH / 2, {
        size: 16,
        color: col,
        align: 'right',
      });

      if (stepIdx >= 1) {
        handLabel(ctx, `= ${layer.count}`, gx + gridW + 14, ry + rowH / 2, {
          size: 19,
          color: col,
          align: 'left',
          alpha: stepIdx === 1 ? prog : 1,
        });
      }

      for (let m = 1; m <= n; m++) {
        const cx = gx + (m - 1) * colW;
        const active = m % layer.power === 0;
        if (!active) continue;

        const reveal = stepIdx === 0 ? clamp(prog * n - (m - 1) * 0.65, 0, 1) : 1;
        if (reveal <= 0.01) continue;

        const colSpot = hoverTag === 'cols';
        roughRoundRect(ctx, cx + 2, ry + 4, colW - 4, rowH - 8, 4, {
          fill: soft,
          stroke: col,
          lw: colSpot ? 2.6 : 1.7,
          alpha: reveal,
          seed: 11300 + rIdx * 97 + m * 13,
        });
        hachureRect(ctx, cx + 3, ry + 5, colW - 6, rowH - 10, {
          stroke: col,
          gap: 7,
          alpha: 0.28 * reveal,
          seed: 11500 + rIdx * 61 + m * 7,
        });
      }
    });

    for (let m = 1; m <= n; m++) {
      const cx = gx + (m - 1) * colW + colW / 2;
      if (n <= 16 || m % prime === 0 || m === 1) {
        handLabel(ctx, `${m}`, cx, baseY + 16, {
          size: n > 18 ? 13 : 16,
          color: m % prime === 0 ? pal.ink : pal.muted,
        });
      }
    }

    const summary: SummaryLine[] = [
      { text: `n = ${n} = (${leg.digits})_${prime}`, color: pal.violet, tag: 'binary' },
      { text: `S_${prime}(${n}) = ${leg.digitSum}`, color: pal.ink, size: 18, tag: 'binary' },
      ...leg.layers.map((l, i) => ({
        text: `⌊${n}/${l.power}⌋ = ${l.count}`,
        color: layerColors[i % layerColors.length],
        size: 18,
        tag: 'rows',
      })),
      {
        text: `v_${prime}(${n}!) = (${n}−${leg.digitSum})/${prime - 1} = ${leg.total}`,
        color: pal.green,
        divider: true,
        tag: 'binary',
        highlight: stepIdx === 2 ? pal.green : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      `LEGENDRE (p = ${prime})`,
      summary,
      hoverTag,
      11900
    );
  },
};
