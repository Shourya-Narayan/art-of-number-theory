import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeStageBox, drawPillBar } from '../../engine/canvasUi';
import {
  dotPoint,
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCircle,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 10: Thm 10.25: Galois Conjugates & Kronecker's Unit-Circle Theorem
// =========================================================================
interface ComplexPt {
  re: number;
  im: number;
}

interface KroneckerCase {
  pill: string;
  name: string;
  minPoly: string;
  deg: number;
  isAlgInt: boolean;
  allInDisk: boolean;
  period: number | null;
  conjugates: readonly ComplexPt[];
  boxBoundText: string;
}

function cPow(z: ComplexPt, k: number): ComplexPt {
  const r = Math.hypot(z.re, z.im);
  const ang = Math.atan2(z.im, z.re);
  const rk = Math.pow(r, k);
  return { re: rk * Math.cos(ang * k), im: rk * Math.sin(ang * k) };
}

const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sub = (n: number) => String(n).replace(/\d/g, (d) => SUBS[Number(d)]);
const sup = (n: number) => String(n).replace(/\d/g, (d) => SUPS[Number(d)]);

const K_CASES: readonly KroneckerCase[] = [
  {
    pill: 'ζ₅ (Φ₅)',
    name: 'α = exp(2πi/5)',
    minPoly: 'X⁴ + X³ + X² + X + 1',
    deg: 4,
    isAlgInt: true,
    allInDisk: true,
    period: 5,
    conjugates: [1, 2, 3, 4].map((j) => ({
      re: Math.cos((2 * Math.PI * j) / 5),
      im: Math.sin((2 * Math.PI * j) / 5),
    })),
    boxBoundText: '|cⱼ| ≤ C(4, j) ∈ {4, 6, 4, 1}',
  },
  {
    pill: 'ζ₆ (Φ₆)',
    name: 'α = (1 + i√3)/2',
    minPoly: 'X² − X + 1',
    deg: 2,
    isAlgInt: true,
    allInDisk: true,
    period: 6,
    conjugates: [
      { re: 0.5, im: Math.sqrt(3) / 2 },
      { re: 0.5, im: -Math.sqrt(3) / 2 },
    ],
    boxBoundText: '|c₁| ≤ 2, |c₂| ≤ 1 (≤ 15 polys)',
  },
  {
    pill: '√2−1 FAIL',
    name: 'α = √2 − 1',
    minPoly: 'X² + 2X − 1',
    deg: 2,
    isAlgInt: true,
    allInDisk: false,
    period: null,
    conjugates: [
      { re: Math.SQRT2 - 1, im: 0 },
      { re: -Math.SQRT2 - 1, im: 0 },
    ],
    boxBoundText: '|α₂| = 2.414 > 1 ⇒ escapes disk',
  },
  {
    pill: '(3+4i)/5 FAIL',
    name: 'α = (3 + 4i)/5',
    minPoly: 'X² − (6/5)X + 1 ∉ ℤ[X]',
    deg: 2,
    isAlgInt: false,
    allInDisk: true,
    period: null,
    conjugates: [
      { re: 0.6, im: 0.8 },
      { re: 0.6, im: -0.8 },
    ],
    boxBoundText: 'Pₖ ∉ ℤ[X]: denom 5ᵏ grows forever',
  },
];

export const kroneckerUnitDiskProof: ProofModule = {
  id: 'kronecker-unit-disk',
  chapter: 10,
  badge: 'Thm 10.25',
  title: 'Kronecker Unit-Disk Conjugates',
  stage: 'Thm',
  hint: 'Pick α and slide power k = 1..6',
  slider: {
    label: 'Power exponent k',
    min: 1,
    max: 6,
    step: 1,
    defaultValue: 2,
    formatValue: (v) => {
      const k = Math.round(v);
      return `Power k = ${k} · P${sub(k)}(X) = ∏(X − αᵢ${sup(k)})`;
    },
  },
  defaultExtra: { caseIdx: 0 },
  steps: [
    {
      label: '1 · Galois Conjugates of m(X)',
      duration: 2400,
      chips: (_param, st) => {
        const c = K_CASES[clamp(Math.round(st.caseIdx ?? 0), 0, K_CASES.length - 1)];
        return [
          { text: `${c.name},  m(X) = ${c.minPoly}`, tag: 'thm-10.25-conj', tone: 'blue' },
          { text: `${c.deg} distinct conjugates`, tag: 'thm-10.25-conj', tone: 'gold' },
        ];
      },
    },
    {
      label: '2 · Symmetric Power Polynomials Pₖ(X)',
      duration: 2400,
      chips: (param, st) => {
        const c = K_CASES[clamp(Math.round(st.caseIdx ?? 0), 0, K_CASES.length - 1)];
        const k = clamp(Math.round(param), 1, 6);
        return [
          { text: `P${sub(k)}(X) = ∏(X − αᵢ${sup(k)})`, tag: 'thm-10.25-pk', tone: 'violet' },
          {
            text: c.isAlgInt ? 'Symmetry ⇒ Pₖ ∈ ℤ[X]' : 'Non-integral ⇒ Pₖ ∉ ℤ[X]',
            tag: 'thm-10.25-pk',
            tone: c.isAlgInt ? 'green' : 'red',
          },
        ];
      },
    },
    {
      label: '3 · Unit-Disk Bound |eⱼ| ≤ C(d, j)',
      duration: 2500,
      chips: (_param, st) => {
        const c = K_CASES[clamp(Math.round(st.caseIdx ?? 0), 0, K_CASES.length - 1)];
        return [
          {
            text: c.boxBoundText,
            tag: 'thm-10.25-bound',
            tone: c.isAlgInt && c.allInDisk ? 'green' : 'red',
          },
        ];
      },
    },
    {
      label: '4 · Pigeonhole Collision ⇒ αʳ = 1',
      duration: 2600,
      isResult: true,
      chips: (_param, st) => {
        const c = K_CASES[clamp(Math.round(st.caseIdx ?? 0), 0, K_CASES.length - 1)];
        return c.period
          ? [
              { text: `Finite pool ⇒ α${sup(c.period + 1)} = α¹ ⇒ α${sup(c.period)} = 1`, tag: 'thm-10.25-pigeon', tone: 'gold' },
              { text: `Root of unity · □`, tag: 'thm-10.25-pigeon', tone: 'green' },
            ]
          : [
              { text: `Hypothesis fails ⇒ NOT a root of unity`, tag: 'thm-10.25-pigeon', tone: 'red' },
              { text: `Counterexample · □`, tag: 'thm-10.25-pigeon', tone: 'red' },
            ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setExtra }) => {
    const caseIdx = clamp(Math.round(extra.caseIdx ?? 0), 0, K_CASES.length - 1);
    const c = K_CASES[caseIdx];
    const kPow = clamp(Math.round(param), 1, 6);
    const prog = easeOutCubic(t);
    const valid = c.isAlgInt && c.allInDisk;

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      K_CASES.map((kc, j) => ({
        id: `kron-case-${j}`,
        label: kc.pill,
        active: caseIdx === j,
        tone: kc.period ? 'green' : 'red',
        onClick: () => setExtra?.('caseIdx', j),
      })),
      registerRegion,
      { pillW: 92, gap: 6, fontSize: 11, seedBase: 102510 }
    );

    const footerH = 74;
    const stage = computeStageBox(layout, {
      topY: pillBot + 12,
      bottomPad: footerH + 16,
      sidePad: 18,
    });

    // Complex plane centered in stage; scale shows radius 1 clearly + room up to 2.6 for escape
    const unitR = clamp(Math.min(stage.w * 0.28, stage.h * 0.36), 54, 102);
    const cx = stage.cx + (caseIdx === 2 ? unitR * 0.45 : 0);
    const cy = stage.cy;

    const toXY = (z: ComplexPt): [number, number] => [
      clamp(cx + z.re * unitR, stage.x + 12, stage.right - 12),
      clamp(cy - z.im * unitR, stage.y + 12, stage.bottom - 12),
    ];

    // Axes
    roughLine(ctx, stage.x + 10, cy, stage.right - 10, cy, {
      stroke: pal.ghost,
      lw: 1.3,
      seed: 102530,
      doubleStroke: false,
    });
    roughLine(ctx, cx, stage.y + 8, cx, stage.bottom - 8, {
      stroke: pal.ghost,
      lw: 1.3,
      seed: 102540,
      doubleStroke: false,
    });
    handLabel(ctx, 'Re', stage.right - 16, cy - 12, { size: 12, color: pal.muted });
    handLabel(ctx, 'Im', cx + 14, stage.y + 14, { size: 12, color: pal.muted });

    // Unit disk |z| <= 1
    roughCircle(ctx, cx, cy, unitR, {
      fill: valid ? pal.greenSoft : pal.blueSoft,
      stroke: valid ? pal.green : pal.blue,
      lw: hoverTag === 'thm-10.25-bound' ? 3 : 2,
      dash: [6, 4],
      alpha: 0.72,
      seed: 102550,
    });
    handLabel(ctx, '|z| = 1', cx + unitR * 0.76, cy - unitR * 0.76, {
      size: 12,
      color: valid ? pal.green : pal.blue,
      halo: pal.halo,
    });

    // Plot conjugates α_i and their k-th powers α_i^k
    for (let i = 0; i < c.conjugates.length; i++) {
      const z = c.conjugates[i];
      const [zx, zy] = toXY(z);
      const escapedBase = Math.hypot(z.re, z.im) > 1.001;

      dotPoint(ctx, zx, zy, 5.5, escapedBase ? pal.red : pal.blue, pal.bg, 1.8);
      if (i < 2 || c.conjugates.length <= 4) {
        handLabel(ctx, `α${sub(i + 1)}`, zx + (z.re >= 0 ? 12 : -12), zy - 10, {
          size: 11,
          color: escapedBase ? pal.red : pal.blue,
          halo: pal.halo,
        });
      }

      if (stepIdx >= 1) {
        const zk = cPow(z, kPow);
        const [kx, ky] = toXY(zk);
        const escapedPow = Math.hypot(zk.re, zk.im) > 1.001;
        const ex = zx + (kx - zx) * prog;
        const ey = zy + (ky - zy) * prog;
        if (Math.hypot(ex - zx, ey - zy) > 6) {
          roughArrow(ctx, zx, zy, ex, ey, {
            stroke: escapedPow ? pal.red : pal.gold,
            lw: 1.8,
            headSize: 7,
            alpha: 0.85,
            seed: 102600 + i * 29,
          });
        }
        roughCircle(ctx, ex, ey, 7, {
          fill: escapedPow ? pal.redSoft : pal.goldSoft,
          stroke: escapedPow ? pal.red : pal.gold,
          lw: 2,
          seed: 102650 + i * 19,
        });
        if (i === 0) {
          const side = ex >= cx ? 1 : -1;
          const nearReturnOne = Boolean(c.period && kPow >= c.period && Math.abs(ey - cy) < 12 && ex > cx);
          const lx = clamp(ex + side * 24, stage.x + 22, stage.right - 22);
          const ly = ey + (nearReturnOne ? -16 : 16);
          handLabel(ctx, `α₁${sup(kPow)}`, lx, ly, {
            size: 12,
            color: escapedPow ? pal.red : pal.gold,
            halo: pal.halo,
          });
        }
      }
    }

    // Highlight collision at z = 1 when k is a multiple of period
    if (stepIdx >= 3 && c.period && kPow >= c.period) {
      const [ox, oy] = toXY({ re: 1, im: 0 });
      roughCircle(ctx, ox, oy, 12, {
        fill: pal.greenSoft,
        stroke: pal.green,
        lw: 2.6,
        seed: 102710,
      });
      handLabel(ctx, `1 = α${sup(c.period)}`, ox + 28, oy + 14, {
        size: 12,
        color: pal.green,
        halo: pal.halo,
      });
    }

    // Bottom status card
    const boxX = layout.leftX + 16;
    const boxW = layout.leftW - 32;
    const boxY = stage.bottom + 8;
    roughRoundRect(ctx, boxX, boxY, boxW, footerH - 4, 11, {
      fill: pal.cardBg,
      stroke: valid ? (stepIdx === 3 ? pal.green : pal.violet) : pal.red,
      lw: 1.6,
      seed: 102800,
    });
    handLabel(
      ctx,
      valid
        ? `Power k = ${kPow}: all ${c.deg} powers αᵢ${sup(kPow)} stay on |z| = 1 ⇒ P${sub(kPow)}(X) ∈ ℤ[X] inside finite box`
        : !c.allInDisk
        ? `Conjugate α₂ = −1 − √2 has |α₂| ≈ 2.414 > 1 ⇒ α₂${sup(kPow)} shoots outside |z| ≤ 1`
        : `On |z| = 1, yet m(X) has denominator 5 ⇒ P${sub(kPow)}(X) has denominator 5${sup(kPow)} (not in ℤ[X])`,
      layout.leftCx,
      boxY + 24,
      { size: 12, color: valid ? pal.green : pal.red }
    );
    handLabel(
      ctx,
      valid
        ? `Pigeonhole forces αᵐ = αⁿ ⇒ α${sup(c.period!)} = 1 (slide k up to ${c.period} to watch the return to 1)`
        : `Both hypotheses (α ∈ ℤ̄ and every |αᵢ| ≤ 1) are strictly required for Kronecker`,
      layout.leftCx,
      boxY + 48,
      { size: 12, color: pal.muted }
    );

    const summary: SummaryLine[] = [
      { text: `${c.name}`, color: pal.blue, size: 16, tag: 'thm-10.25-conj' },
      { text: `m(X): ${c.minPoly}`, color: pal.ink, size: 14, tag: 'thm-10.25-conj' },
      {
        text: c.isAlgInt ? `P${sub(kPow)}(X) ∈ ℤ[X] (symmetric)` : `P${sub(kPow)}(X) ∉ ℤ[X] (denom 5${sup(kPow)})`,
        color: c.isAlgInt ? pal.violet : pal.red,
        size: 14,
        divider: true,
        tag: 'thm-10.25-pk',
      },
      { text: c.boxBoundText, color: valid ? pal.green : pal.red, size: 14, tag: 'thm-10.25-bound' },
      {
        text: c.period ? `Exact order r = ${c.period} (α${sup(c.period)} = 1) ✓` : `Not a root of unity ✗`,
        color: c.period ? pal.gold : pal.red,
        size: 15,
        divider: true,
        tag: 'thm-10.25-pigeon',
        highlight: stepIdx === 3 ? (c.period ? pal.green : pal.red) : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'KRONECKER UNIT-DISK TRAP',
      summary,
      hoverTag,
      102950
    );
  },
};
