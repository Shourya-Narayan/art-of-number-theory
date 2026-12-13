import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeQrMirrorSymmetry } from '../../engine/math/models/ch09';
import {
  drawSummaryCard,
  handLabel,
  roughCurvedArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 9: Thm 9.12 (Fig 9.2): Quadratic Residue Mirror Symmetry around p/2
// =========================================================================
const MIRROR_PRIMES = [5, 7, 11, 13, 17, 19];

export const qrMirrorSymmetryProof: ProofModule = {
  id: 'qr-mirror-symmetry',
  chapter: 9,
  badge: 'Thm 9.12 · Fig 9.2',
  title: 'Quadratic Residue Mirror p/2',
  stage: 'Thm',
  hint: 'Compare primes p ≡ 1 (mod 4) vs p ≡ 3 (mod 4) and click any residue k to inspect its mirror pair (k, p − k)',
  slider: {
    label: 'Odd Prime p',
    min: 0,
    max: MIRROR_PRIMES.length - 1,
    step: 1,
    defaultValue: 2, // p = 11 vs p = 13 (index 2 -> p=11)
    formatValue: (v) => {
      const p = MIRROR_PRIMES[clamp(Math.round(v), 0, MIRROR_PRIMES.length - 1)];
      return `p = ${p} (p ≡ ${p % 4} mod 4)`;
    },
  },
  defaultExtra: { focusK: 1 },
  steps: [
    {
      label: '1 · Euler Criterion index k parity',
      duration: 2100,
      chips: (v) => {
        const p = MIRROR_PRIMES[clamp(Math.round(v), 0, MIRROR_PRIMES.length - 1)];
        return [{ text: `(a/${p}) ≡ a^((${p}−1)/2) (mod ${p})`, tag: 'euler', tone: 'blue' }];
      },
    },
    {
      label: '2 · Bisection: (p−1)/2 QRs & QNRs',
      duration: 2300,
      chips: (v) => {
        const p = MIRROR_PRIMES[clamp(Math.round(v), 0, MIRROR_PRIMES.length - 1)];
        return [{ text: `Exactly ${(p - 1) / 2} QRs & ${(p - 1) / 2} QNRs`, tag: 'bisect', tone: 'gold' }];
      },
    },
    {
      label: '3 · Mirror Symmetry (-a / p) = (-1 / p)(a / p)',
      duration: 2600,
      isResult: true,
      chips: (v) => {
        const p = MIRROR_PRIMES[clamp(Math.round(v), 0, MIRROR_PRIMES.length - 1)];
        return [
          {
            text: p % 4 === 1 ? `p ≡ 1 (mod 4): Symmetric Mirror ✓` : `p ≡ 3 (mod 4): Anti-Mirror (QR ↔ QNR)`,
            tag: 'mirror',
            tone: p % 4 === 1 ? 'green' : 'red',
          },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const pIdx = clamp(Math.round(param), 0, MIRROR_PRIMES.length - 1);
    const p = MIRROR_PRIMES[pIdx];
    const mir = computeQrMirrorSymmetry(p);
    const prog = easeOutCubic(t);

    // Quick prime pills
    const pillW = 62;
    const gap = 8;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - ((MIRROR_PRIMES.length * (pillW + gap)) - gap) / 2;
    MIRROR_PRIMES.forEach((pv, idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = idx === pIdx;
      const isMod1 = pv % 4 === 1;
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? (isMod1 ? pal.greenSoft : pal.redSoft) : pal.cardBg,
        stroke: active ? (isMod1 ? pal.green : pal.red) : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 37010 + idx * 17,
      });
      handLabel(ctx, `p = ${pv}`, bx + pillW / 2, pillY + 12, {
        size: 13,
        color: active ? (isMod1 ? pal.green : pal.red) : pal.muted,
      });
      registerRegion({
        id: `qrmir-p-${pv}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => {
          setParam?.(idx);
          setExtra?.('focusK', 1);
        },
      });
    });

    const focusK = clamp(Math.round(Number(extra?.focusK ?? 1)), 1, p - 1);
    const count = p - 1;
    const stripW = Math.min(layout.leftW - 30, 560);
    const cellGap = count > 14 ? 2 : 4;
    const cellW = (stripW - (count - 1) * cellGap) / count;
    const cellH = 44;
    const sx0 = layout.leftCx - stripW / 2;
    const midY = layout.leftCy + 18;

    // Vertical mirror axis at p/2
    roughLine(ctx, layout.leftCx, midY - 124, layout.leftCx, midY + 72, {
      stroke: pal.violet,
      lw: 2,
      dash: [6, 5],
      seed: 37150,
    });
    handLabel(ctx, `p/2 = ${(p / 2).toFixed(1)}`, layout.leftCx, midY + 86, {
      size: 14,
      color: pal.violet,
      halo: pal.halo,
    });

    const cellX = (k: number) => sx0 + (k - 1) * (cellW + cellGap);

    // Draw curved mirror arches pairing k <-> p - k
    if (stepIdx >= 1) {
      for (let k = 1; k <= mir.half; k++) {
        const opp = p - k;
        const x1 = cellX(k) + cellW / 2;
        const x2 = cellX(opp) + cellW / 2;
        const archH = 26 + ((mir.half - k + 1) / mir.half) * 86;
        const isFocusArch = k === focusK || opp === focusK;
        const col = mir.negOneIsQR ? pal.green : pal.red;
        const alpha = stepIdx === 1 ? prog * 0.45 : isFocusArch ? 1 : 0.42;

        roughCurvedArrow(ctx, x1, midY - 4, (x1 + x2) / 2, midY - archH, x2, midY - 4, {
          stroke: col,
          lw: isFocusArch ? 3 : 1.5,
          bothEnds: true,
          headSize: 6,
          alpha,
          seed: 37200 + k * 23,
        });
      }
    }

    // Draw residue cells 1 .. p-1
    mir.items.forEach((it, idx) => {
      const cx = cellX(it.k);
      const isFoc = it.k === focusK || it.mirror === focusK;
      const col = it.isQR ? pal.green : pal.blue;
      const fill = it.isQR ? pal.greenSoft : pal.cardBg;

      roughRoundRect(ctx, cx, midY, cellW, cellH, 6, {
        fill,
        stroke: isFoc ? pal.violet : col,
        lw: isFoc ? 3 : it.isQR ? 2.1 : 1.3,
        doubleStroke: isFoc,
        seed: 37400 + idx * 19,
      });
      handLabel(ctx, `${it.k}`, cx + cellW / 2, midY + 15, {
        size: count > 14 ? 12 : 16,
        color: pal.ink,
      });
      handLabel(ctx, it.isQR ? 'QR' : '−', cx + cellW / 2, midY + 33, {
        size: count > 14 ? 9 : 11,
        color: it.isQR ? pal.green : pal.muted,
      });

      registerRegion({
        id: `qrmir-cell-${it.k}`,
        x: cx,
        y: midY,
        w: cellW,
        h: cellH,
        cursor: 'pointer',
        onClick: () => setExtra?.('focusK', it.k),
      });
    });

    const fItem = mir.items[focusK - 1];
    const summary: SummaryLine[] = [
      { text: `Prime p = ${p} ≡ ${p % 4} (mod 4)`, color: mir.negOneIsQR ? pal.green : pal.red, tag: 'mirror' },
      { text: `(-1/${p}) = (−1)^${mir.half} = ${mir.negOneIsQR ? '+1' : '−1'}`, color: pal.violet, tag: 'euler' },
      { text: `Focus k = ${fItem.k} ↔ −k ≡ ${fItem.mirror} (mod ${p})`, color: pal.ink, size: 17, divider: true, tag: 'mirror' },
      {
        text: `(${fItem.k}/${p}) = ${fItem.isQR ? '+1' : '−1'},  (${fItem.mirror}/${p}) = ${fItem.mirrorIsQR ? '+1' : '−1'}`,
        color: fItem.isQR === fItem.mirrorIsQR ? pal.green : pal.red,
        size: 17,
        tag: 'mirror',
      },
      {
        text: mir.negOneIsQR ? `Every pair agrees (Symmetric Mirror ✓)` : `Every pair flips sign (Anti-Mirror ↔)`,
        color: mir.negOneIsQR ? pal.green : pal.red,
        size: 17,
        divider: true,
        tag: 'mirror',
        highlight: stepIdx === 2 ? (mir.negOneIsQR ? pal.green : pal.red) : undefined,
      },
    ];

    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'QR MIRROR SYMMETRY', summary, hoverTag, 37900);
  },
};
