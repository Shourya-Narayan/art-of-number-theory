import { computeGridLayout, drawCellGrid, drawPillBar } from '../../engine/canvasUi';
import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeQrMirrorSymmetry } from '../../engine/math/models/ch09';
import {
  drawSummaryCard,
  handLabel,
  roughCurvedArrow,
  roughLine,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 9: Thm 9.12 (Fig 9.2): Quadratic Residue Mirror Symmetry around p/2
// =========================================================================
const MIRROR_PRIMES = [5, 7, 11, 13, 17, 19];

const SUP_DIGITS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const toSup = (n: number): string => String(n).replace(/\d/g, (d) => SUP_DIGITS[Number(d)]);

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
        return [{ text: `(a/${p}) ≡ a${toSup((p - 1) / 2)} (mod ${p})`, tag: 'euler', tone: 'blue' }];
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
      label: '3 · Mirror Symmetry (−a / p) = (−1 / p)(a / p)',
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
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      MIRROR_PRIMES.map((pv, idx) => {
        const isMod1 = pv % 4 === 1;
        return {
          id: `qrmir-p-${pv}`,
          label: `p = ${pv}`,
          active: idx === pIdx,
          tone: isMod1 ? 'green' : 'red',
          onClick: () => {
            setParam?.(idx);
            setExtra?.('focusK', 1);
          },
        };
      }),
      registerRegion,
      { pillW: 62, gap: 8, fontSize: 13, seedBase: 37010 }
    );

    const focusK = clamp(Math.round(Number(extra?.focusK ?? 1)), 1, p - 1);
    const count = p - 1;
    const compact = layout.leftW < 340;
    const grid = computeGridLayout(layout, 1, count, {
      topY: pillBot + (compact ? 74 : 108),
      bottomPad: 38,
      sidePad: 15,
      maxCellW: 52,
      maxCellH: 46,
      minCellW: 8,
      minCellH: 36,
      gapX: count > 14 ? 2 : 4,
      centerShiftY: 18,
    });
    const midY = grid.gy;
    const maxArchH = Math.max(48, Math.min(112, midY - pillBot - 18));

    // Vertical mirror axis at p/2
    roughLine(ctx, layout.leftCx, midY - maxArchH - 10, layout.leftCx, midY + grid.cellH + 22, {
      stroke: pal.violet,
      lw: 2,
      dash: [6, 5],
      seed: 37150,
    });
    handLabel(ctx, `p/2 = ${(p / 2).toFixed(1)}`, layout.leftCx, midY + grid.cellH + 34, {
      size: compact ? 12 : 14,
      color: pal.violet,
      halo: pal.halo,
    });

    // Draw curved mirror arches pairing k <-> p - k
    if (stepIdx >= 1) {
      for (let k = 1; k <= mir.half; k++) {
        const opp = p - k;
        const [x1] = grid.cellCenter(0, k - 1);
        const [x2] = grid.cellCenter(0, opp - 1);
        const archH = 22 + ((mir.half - k + 1) / mir.half) * (maxArchH - 24);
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
    drawCellGrid(
      ctx,
      pal,
      grid,
      mir.items.map((it) => {
        const isFoc = it.k === focusK || it.mirror === focusK;
        return {
          id: `qrmir-cell-${it.k}`,
          row: 0,
          col: it.k - 1,
          label: `${it.k}`,
          subLabel: it.isQR ? 'QR' : '−',
          fill: it.isQR ? pal.greenSoft : pal.cardBg,
          stroke: isFoc ? pal.violet : it.isQR ? pal.green : pal.blue,
          labelColor: pal.ink,
          subLabelColor: it.isQR ? pal.green : pal.muted,
          active: isFoc,
          lw: isFoc ? 3 : it.isQR ? 2.1 : 1.3,
          onClick: () => setExtra?.('focusK', it.k),
        };
      }),
      registerRegion,
      {
        inset: grid.cellW < 16 ? 0.5 : 1,
        radius: 6,
        fontSize: grid.cellW < 20 ? 10 : count > 14 ? 12 : 16,
        subFontSize: grid.cellW < 20 ? 8 : count > 14 ? 9 : 11,
        seedBase: 37400,
      }
    );

    const fItem = mir.items[focusK - 1];
    const summary: SummaryLine[] = [
      { text: `Prime p = ${p} ≡ ${p % 4} (mod 4)`, color: mir.negOneIsQR ? pal.green : pal.red, tag: 'mirror' },
      { text: `(−1/${p}) = (−1)${toSup(mir.half)} = ${mir.negOneIsQR ? '+1' : '−1'}`, color: pal.violet, tag: 'euler' },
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
