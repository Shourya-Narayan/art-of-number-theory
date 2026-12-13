import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeWilsonPairs } from '../../engine/math/models/ch05';
import {
  dotPoint,
  drawSummaryCard,
  handLabel,
  roughCircle,
  roughCurvedArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 5: Thm 5.4: Wilson's Inverse-Pairing Wheel
// =========================================================================
const WILSON_PRIMES = [5, 7, 11, 13, 17];

export const wilsonWheelProof: ProofModule = {
  id: 'wilson-wheel',
  chapter: 5,
  badge: 'Thm 5.4',
  title: "Wilson's Inverse-Pairing Wheel",
  stage: 'Thm',
  hint: 'Switch prime p (pills or slider) to watch every interior residue pair with its modular inverse',
  slider: {
    label: 'Prime p',
    min: 0,
    max: WILSON_PRIMES.length - 1,
    step: 1,
    defaultValue: 2,
    formatValue: (v) => `p = ${WILSON_PRIMES[clamp(Math.round(v), 0, WILSON_PRIMES.length - 1)]}`,
  },
  steps: [
    {
      label: '1 · Units (Z/pZ)ˣ',
      duration: 2000,
      chips: (v) => [{ text: `{1, ..., ${WILSON_PRIMES[clamp(Math.round(v), 0, WILSON_PRIMES.length - 1)] - 1}}`, tag: 'wheel', tone: 'blue' }],
    },
    {
      label: '2 · Fixed Poles ±1',
      duration: 2200,
      chips: (v) => {
        const p = WILSON_PRIMES[clamp(Math.round(v), 0, WILSON_PRIMES.length - 1)];
        return [{ text: `a² ≡ 1 ⇒ a ∈ {1, ${p - 1}}`, tag: 'poles', tone: 'red' }];
      },
    },
    {
      label: '3 · Inverse Chords',
      duration: 2400,
      chips: () => [{ text: `a · a⁻¹ ≡ 1 (pair interior units)`, tag: 'pairs', tone: 'violet' }],
    },
    {
      label: '4 · (p−1)! ≡ −1',
      duration: 2600,
      isResult: true,
      chips: (v) => {
        const p = WILSON_PRIMES[clamp(Math.round(v), 0, WILSON_PRIMES.length - 1)];
        return [
          { text: `(${p - 1})! ≡ −1 (mod ${p})`, tag: 'result', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const pIdx = clamp(Math.round(param), 0, WILSON_PRIMES.length - 1);
    const prime = WILSON_PRIMES[pIdx];
    const { pairs } = computeWilsonPairs(prime);
    const prog = easeOutCubic(t);

    // Quick prime pills at top
    const pillW = 64;
    const pillH = 24;
    const gap = 8;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - ((WILSON_PRIMES.length * (pillW + gap)) - gap) / 2;
    WILSON_PRIMES.forEach((pVal, idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = idx === pIdx;
      roughRoundRect(ctx, bx, pillY, pillW, pillH, 8, {
        fill: active ? pal.blueSoft : pal.cardBg,
        stroke: active ? pal.blue : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 7010 + idx * 17,
      });
      handLabel(ctx, `p = ${pVal}`, bx + pillW / 2, pillY + pillH / 2, {
        size: 13,
        color: active ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `wilson-p-${pVal}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setParam?.(idx),
      });
    });

    const n = prime - 1;
    const cx = layout.leftCx;
    const topSpace = pillY + pillH + 14;
    const availH = Math.max(180, layout.safeBot - topSpace - 36);
    const cy = topSpace + availH / 2;
    const R = Math.min(layout.leftW * 0.34, availH * 0.42, 168);

    roughCircle(ctx, cx, cy, R, {
      stroke: pal.ghost,
      lw: 1.5,
      dash: [6, 5],
      seed: 7100,
    });

    const pos = (a: number): [number, number] => {
      let slot = 0;
      if (a === 1) slot = 0;
      else if (a === prime - 1) slot = n / 2;
      else if (a <= n / 2) slot = a - 1;
      else slot = a;
      const ang = -Math.PI / 2 + (slot / n) * Math.PI * 2;
      return [cx + Math.cos(ang) * R, cy + Math.sin(ang) * R];
    };

    const chordPalette = [pal.blue, pal.violet, pal.green, pal.gold, pal.accent, pal.blue, pal.violet];

    if (stepIdx >= 2) {
      const pairSpot = hoverTag === 'pairs';
      const total = pairs.length;
      const animLimit = stepIdx === 2 ? prog * total : total;

      pairs.forEach(([a, inv], i) => {
        const localP = clamp(animLimit - i, 0, 1);
        if (localP <= 0.01) return;
        const [x1, y1] = pos(a);
        const [x2, y2] = pos(inv);
        const mx = (x1 + x2) * 0.5;
        const my = (y1 + y2) * 0.5;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const chordLen = Math.hypot(dx, dy) || 1;
        const pull = 0.24 + (i % 3) * 0.06;
        const bend = (i % 2 === 0 ? 1 : -1) * Math.min(34, chordLen * 0.14);
        const cpx = mx * (1 - pull) + cx * pull + (-dy / chordLen) * bend;
        const cpy = my * (1 - pull) + cy * pull + (dx / chordLen) * bend;
        const col = chordPalette[i % chordPalette.length];

        roughCurvedArrow(ctx, x1, y1, cpx, cpy, x2, y2, {
          stroke: col,
          lw: pairSpot ? 3.2 : 2.1,
          bothEnds: true,
          headSize: 7,
          progress: easeOutCubic(localP),
          alpha: hoverTag && !pairSpot && hoverTag !== 'result' ? 0.25 : 0.9,
          seed: 7300 + i * 47,
        });

        if (localP > 0.7) {
          const u = i % 2 === 0 ? 0.34 : 0.66;
          const mu = 1 - u;
          const lx = mu * mu * x1 + 2 * mu * u * cpx + u * u * x2;
          const ly = mu * mu * y1 + 2 * mu * u * cpy + u * u * y2;
          handLabel(ctx, `${a}·${inv}≡1`, lx, ly, {
            size: prime >= 17 ? 13 : 15,
            color: col,
            halo: pal.halo,
            alpha: hoverTag && !pairSpot ? 0.3 : 0.95,
          });
        }
      });
    }

    if (stepIdx >= 1) {
      const [x1, y1] = pos(1);
      const [x2, y2] = pos(prime - 1);
      const poleSpot = hoverTag === 'poles' || hoverTag === 'result';
      roughLine(ctx, x1, y1 + 14, x2, y2 - 14, {
        stroke: pal.red,
        lw: poleSpot ? 3.2 : 2.2,
        dash: [7, 5],
        alpha: (stepIdx === 1 ? prog : 1) * (hoverTag && !poleSpot ? 0.25 : 0.85),
        seed: 7550,
      });
    }

    for (let a = 1; a <= n; a++) {
      const [px, py] = pos(a);
      const isPole = a === 1 || a === prime - 1;
      const fill = isPole
        ? stepIdx >= 1
          ? pal.red
          : pal.blue
        : stepIdx >= 2
          ? pal.violet
          : pal.blue;

      dotPoint(ctx, px, py, isPole ? 8 : 6, fill, pal.bg, 2);

      const dx = px - cx;
      const dy = py - cy;
      const dLen = Math.hypot(dx, dy) || 1;
      const lx = px + (dx / dLen) * 24;
      const ly = py + (dy / dLen) * 24;
      const lbl = a === prime - 1 ? `${a} (−1)` : a === 1 ? `1 (+1)` : `${a}`;
      handLabel(ctx, lbl, lx, ly, {
        size: isPole ? 20 : 18,
        color: isPole && stepIdx >= 1 ? pal.red : pal.ink,
        halo: pal.halo,
      });
    }

    if (stepIdx === 3) {
      handLabel(ctx, `(${prime - 1})! ≡ −1 (mod ${prime})`, cx, cy + R + 42, {
        size: 22,
        color: pal.green,
        halo: pal.halo,
        alpha: prog,
      });
    }

    const pairLines: SummaryLine[] = pairs.slice(0, 4).map(([a, inv], i) => ({
      text: `${a} · ${inv} = ${a * inv} ≡ 1`,
      color: chordPalette[i % chordPalette.length],
      size: 19,
      tag: 'pairs',
    }));
    if (pairs.length > 4) {
      pairLines.push({
        text: `… (${pairs.length} inverse pairs)`,
        color: pal.muted,
        size: 17,
        tag: 'pairs',
      });
    }

    const summary: SummaryLine[] = [
      { text: `Prime p = ${prime}`, color: pal.blue, tag: 'wheel' },
      { text: `Fixed poles: 1, ${prime - 1} ≡ −1`, color: pal.red, tag: 'poles' },
      ...pairLines,
      {
        text: `(${prime - 1})! ≡ 1 · (−1) ≡ −1`,
        color: pal.green,
        divider: true,
        tag: 'result',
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
      'WILSON PAIRING',
      summary,
      hoverTag,
      7900
    );
  },
};
