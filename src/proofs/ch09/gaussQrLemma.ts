import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeGaussQrLemma } from '../../engine/math/models/ch09';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCurvedArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 9: Lem 9.13 (Fig 9.3): Gauss's Lemma Sign-Flip Map
// =========================================================================
const GAUSS_LEMMA_PRESETS = [
  { p: 11, a: 3, label: '(3 / 11)' }, // Fig 9.3 verbatim!
  { p: 11, a: 2, label: '(2 / 11)' },
  { p: 13, a: 2, label: '(2 / 13)' },
  { p: 13, a: 5, label: '(5 / 13)' },
  { p: 7, a: 3, label: '(3 / 7)' },
];

export const gaussQrLemmaProof: ProofModule = {
  id: 'gauss-qr-lemma',
  chapter: 9,
  badge: 'Lem 9.13 · Fig 9.3',
  title: "Gauss's Lemma Sign-Flip Map",
  stage: 'Thm',
  hint: 'Switch (a / p) preset (starts at Fig 9.3 (3/11)) to watch overshooting residues fold across p/2 with a (−1)ⁿ parity count',
  slider: {
    label: 'Symbol (a/p)',
    min: 0,
    max: GAUSS_LEMMA_PRESETS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => GAUSS_LEMMA_PRESETS[clamp(Math.round(v), 0, GAUSS_LEMMA_PRESETS.length - 1)].label,
  },
  steps: [
    {
      label: '1 · Split multiples ja across p/2 & fold upper',
      duration: 2100,
      chips: (v) => {
        const pr = GAUSS_LEMMA_PRESETS[clamp(Math.round(v), 0, GAUSS_LEMMA_PRESETS.length - 1)];
        return [{ text: `Multiply {1..${(pr.p - 1) / 2}} by ${pr.a} mod ${pr.p}`, tag: 'split', tone: 'blue' }];
      },
    },
    {
      label: '2 · Verify folded {uᵢ, p − vᵢ} permutes {1..m}',
      duration: 2400,
      chips: (v) => {
        const pr = GAUSS_LEMMA_PRESETS[clamp(Math.round(v), 0, GAUSS_LEMMA_PRESETS.length - 1)];
        const g = computeGaussQrLemma(pr.p, pr.a);
        return [{ text: `Folded set permutes {1..${g.m}} ✓`, tag: 'perm', tone: 'green' }];
      },
    },
    {
      label: '3 · Multiply, cancel m! & apply Euler Criterion',
      duration: 2600,
      isResult: true,
      chips: (v) => {
        const pr = GAUSS_LEMMA_PRESETS[clamp(Math.round(v), 0, GAUSS_LEMMA_PRESETS.length - 1)];
        const g = computeGaussQrLemma(pr.p, pr.a);
        return [
          { text: `(${pr.a}/${pr.p}) = (−1)^${g.overshootCount} = ${g.legendreSymbol === 1 ? '+1' : '−1'}`, tag: 'sign', tone: g.legendreSymbol === 1 ? 'green' : 'red' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const pIdx = clamp(Math.round(param), 0, GAUSS_LEMMA_PRESETS.length - 1);
    const pr = GAUSS_LEMMA_PRESETS[pIdx];
    const g = computeGaussQrLemma(pr.p, pr.a);
    const prog = easeOutCubic(t);

    // Preset pills
    const pillW = 76;
    const gap = 8;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - ((GAUSS_LEMMA_PRESETS.length * (pillW + gap)) - gap) / 2;
    GAUSS_LEMMA_PRESETS.forEach((item, idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = idx === pIdx;
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? pal.violetSoft : pal.cardBg,
        stroke: active ? pal.violet : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 38010 + idx * 17,
      });
      handLabel(ctx, item.label, bx + pillW / 2, pillY + 12, {
        size: 13,
        color: active ? pal.violet : pal.muted,
      });
      registerRegion({
        id: `gausslem-preset-${idx}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setParam?.(idx),
      });
    });

    // Two rows: top = domain {1..m}, bottom = full residue line {1..p-1} split at p/2
    const stripW = Math.min(layout.leftW - 36, 540);
    const countAll = pr.p - 1;
    const gapC = 4;
    const boxW = (stripW - (countAll - 1) * gapC) / countAll;
    const boxH = 40;
    const rx0 = layout.leftCx - stripW / 2;

    const topRowY = pillY + 62;
    const botRowY = layout.leftCy + 56;
    const boxX = (k: number) => rx0 + (k - 1) * (boxW + gapC);

    handLabel(ctx, `Start {1 .. ${g.m}}`, rx0, topRowY - 18, { size: 14, color: pal.blue, align: 'left' });
    handLabel(ctx, `Full residues {1 .. ${countAll}} split at p/2 = ${(pr.p / 2).toFixed(1)}`, rx0, botRowY - 18, {
      size: 14,
      color: pal.muted,
      align: 'left',
    });

    // Midpoint divider between m and m + 1
    const midDividerX = rx0 + g.m * (boxW + gapC) - gapC / 2;
    roughLine(ctx, midDividerX, botRowY - 26, midDividerX, botRowY + boxH + 62, {
      stroke: pal.red,
      lw: 2,
      dash: [5, 5],
      seed: 38150,
    });
    handLabel(ctx, `p/2 mirror`, midDividerX, botRowY + boxH + 74, {
      size: 13,
      color: pal.red,
      halo: pal.halo,
    });

    // Draw top source boxes j in 1..m (left side aligned cleanly)
    for (let j = 1; j <= g.m; j++) {
      const cx = boxX(j);
      roughRoundRect(ctx, cx, topRowY, boxW, boxH, 6, {
        fill: pal.blueSoft,
        stroke: pal.blue,
        lw: 1.8,
        seed: 38200 + j * 13,
      });
      handLabel(ctx, `${j}`, cx + boxW / 2, topRowY + boxH / 2, { size: 16, color: pal.ink });
    }

    // Draw bottom residue boxes 1..p-1
    const hitResidues = new Set(g.entries.map((e) => e.productModP));
    for (let r = 1; r <= countAll; r++) {
      const cx = boxX(r);
      const isHit = hitResidues.has(r);
      const isUpper = r > g.m;
      const col = isHit ? (isUpper ? pal.red : pal.green) : pal.ghost;
      const fill = isHit ? (isUpper ? pal.redSoft : pal.greenSoft) : pal.cardBg;

      roughRoundRect(ctx, cx, botRowY, boxW, boxH, 6, {
        fill,
        stroke: col,
        lw: isHit ? 2 : 1.1,
        alpha: isHit ? 1 : 0.45,
        seed: 38400 + r * 17,
      });
      handLabel(ctx, `${r}`, cx + boxW / 2, botRowY + boxH / 2, {
        size: countAll > 12 ? 13 : 16,
        color: isHit ? pal.ink : pal.muted,
        alpha: isHit ? 1 : 0.45,
      });
    }

    // Multiplication arrows j -> ja mod p AND folding mirror arcs v_i -> p - v_i
    g.entries.forEach((ent, i) => {
      const x1 = boxX(ent.j) + boxW / 2;
      const x2 = boxX(ent.productModP) + boxW / 2;
      const col = ent.overshoots ? pal.red : pal.green;
      const arrAlpha = stepIdx === 0 ? prog : 0.85;

      roughArrow(ctx, x1, topRowY + boxH + 2, x2, botRowY - 4, {
        stroke: col,
        lw: hoverTag === 'split' ? 2.8 : 1.8,
        headSize: 7,
        alpha: arrAlpha,
        seed: 38600 + i * 23,
      });

      if (stepIdx >= 1 && ent.overshoots) {
        const foldX = boxX(ent.foldedVal) + boxW / 2;
        const archDepth = 26 + i * 9;
        roughCurvedArrow(
          ctx,
          x2,
          botRowY + boxH + 4,
          (x2 + foldX) / 2,
          botRowY + boxH + archDepth + 14,
          foldX,
          botRowY + boxH + 4,
          {
            stroke: pal.red,
            lw: hoverTag === 'perm' || hoverTag === 'sign' ? 2.8 : 2,
            headSize: 7,
            progress: stepIdx === 1 ? prog : 1,
            seed: 38750 + i * 31,
          }
        );
      }
    });

    const resCol = g.legendreSymbol === 1 ? pal.green : pal.red;
    const summary: SummaryLine[] = [
      { text: `Evaluate (${pr.a} / ${pr.p}),  m = ${g.m}`, color: pal.blue, tag: 'split' },
      {
        text: `Multiples: {${g.entries.map((e) => e.productModP).join(', ')}}`,
        color: pal.ink,
        size: 16,
        divider: true,
        tag: 'split',
      },
      {
        text: `Overshoots > ${(pr.p / 2).toFixed(1)}: n = ${g.overshootCount}`,
        color: pal.red,
        size: 18,
        tag: 'split',
      },
      {
        text: `Folded set = {${g.entries.map((e) => e.foldedVal).join(', ')}}`,
        color: pal.green,
        size: 16,
        divider: true,
        tag: 'perm',
      },
      {
        text: `(${pr.a}/${pr.p}) = (−1)^${g.overshootCount} = ${g.legendreSymbol === 1 ? '+1' : '−1'} ✓`,
        color: resCol,
        size: 19,
        divider: true,
        tag: 'sign',
        highlight: stepIdx === 2 ? resCol : undefined,
      },
    ];

    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, "GAUSS'S LEMMA SIGN-FLIP", summary, hoverTag, 38900);
  },
};
