import { computeGridLayout, drawCellGrid, drawPillBar, type GridCellSpec } from '../../engine/canvasUi';
import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeGaussQrLemma } from '../../engine/math/models/ch09';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCurvedArrow,
  roughLine,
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

const SUP_DIGITS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const toSup = (n: number): string => String(n).replace(/\d/g, (d) => SUP_DIGITS[Number(d)]);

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
          { text: `(${pr.a}/${pr.p}) = (−1)${toSup(g.overshootCount)} = ${g.legendreSymbol === 1 ? '+1' : '−1'}`, tag: 'sign', tone: g.legendreSymbol === 1 ? 'green' : 'red' },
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
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      GAUSS_LEMMA_PRESETS.map((item, idx) => ({
        id: `gausslem-preset-${idx}`,
        label: item.label,
        active: idx === pIdx,
        tone: 'violet',
        onClick: () => setParam?.(idx),
      })),
      registerRegion,
      { pillW: 76, gap: 8, fontSize: 13, seedBase: 38010 }
    );

    // Two rows: top = domain {1..m}, bottom = full residue line {1..p-1} split at p/2
    const countAll = pr.p - 1;
    const compact = layout.leftW < 340;
    const grid = computeGridLayout(layout, 2, countAll, {
      topY: pillBot + 26,
      bottomPad: compact ? 86 : 104,
      sidePad: 18,
      maxCellW: 44,
      maxCellH: 40,
      minCellW: 8,
      minCellH: 28,
      gapX: countAll > 10 || compact ? 3 : 4,
      gapY: layout.safeH < 320 ? 54 : 80,
    });
    const topRowY = grid.gy;
    const botRowY = grid.gy + grid.cellH + grid.gapY;
    const boxH = grid.cellH;
    const rx0 = grid.gx;

    handLabel(ctx, `Start {1 .. ${g.m}}`, rx0, topRowY - 16, {
      size: compact ? 11 : 14,
      color: pal.blue,
      align: 'left',
    });

    // Midpoint divider between m and m + 1
    const midDividerX = (grid.cellCenter(1, g.m - 1)[0] + grid.cellCenter(1, g.m)[0]) / 2;
    const belowAvail = Math.max(48, layout.safeBot - (botRowY + boxH));
    const mirrorLineBot = Math.min(50, Math.max(24, belowAvail - 44));
    const maxArchSpace = Math.min(72, Math.max(24, mirrorLineBot * 1.55));
    roughLine(ctx, midDividerX, botRowY - 6, midDividerX, botRowY + boxH + mirrorLineBot, {
      stroke: pal.red,
      lw: 2,
      dash: [5, 5],
      seed: 38150,
    });
    const mirrorLabelY = botRowY + boxH + mirrorLineBot + 12;
    handLabel(ctx, `p/2 mirror`, midDividerX, mirrorLabelY, {
      size: compact ? 11 : 13,
      color: pal.red,
      halo: pal.halo,
    });
    handLabel(
      ctx,
      `Full residues {1 .. ${countAll}} split at p/2 = ${(pr.p / 2).toFixed(1)}`,
      midDividerX,
      Math.min(layout.safeBot - 8, mirrorLabelY + 20),
      {
        size: compact ? 11 : 13,
        color: pal.muted,
        halo: pal.halo,
      }
    );

    // Build top source boxes 1..m and bottom residue boxes 1..p-1
    const cells: GridCellSpec[] = [];
    for (let j = 1; j <= g.m; j++) {
      cells.push({
        id: `gausslem-src-${j}`,
        row: 0,
        col: j - 1,
        label: `${j}`,
        tone: 'blue',
        labelColor: pal.ink,
        lw: 1.8,
      });
    }

    const hitResidues = new Set(g.entries.map((e) => e.productModP));
    for (let r = 1; r <= countAll; r++) {
      const isHit = hitResidues.has(r);
      const isUpper = r > g.m;
      cells.push({
        id: `gausslem-res-${r}`,
        row: 1,
        col: r - 1,
        label: `${r}`,
        fill: isHit ? (isUpper ? pal.redSoft : pal.greenSoft) : pal.cardBg,
        stroke: isHit ? (isUpper ? pal.red : pal.green) : pal.ghost,
        labelColor: isHit ? pal.ink : pal.muted,
        lw: isHit ? 2 : 1.1,
        alpha: isHit ? 1 : 0.45,
      });
    }

    drawCellGrid(ctx, pal, grid, cells, registerRegion, {
      inset: 0,
      radius: 6,
      fontSize: countAll > 12 || grid.cellW < 22 ? 12 : 16,
      seedBase: 38200,
    });

    // Multiplication arrows j -> ja mod p AND folding mirror arcs v_i -> p - v_i
    g.entries.forEach((ent, i) => {
      const [x1] = grid.cellCenter(0, ent.j - 1);
      const [x2] = grid.cellCenter(1, ent.productModP - 1);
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
        const [foldX] = grid.cellCenter(1, ent.foldedVal - 1);
        const archDepth = Math.min(maxArchSpace, 20 + i * (compact ? 6 : 9));
        roughCurvedArrow(
          ctx,
          x2,
          botRowY + boxH + 4,
          (x2 + foldX) / 2,
          botRowY + boxH + archDepth,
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
        text: `(${pr.a}/${pr.p}) = (−1)${toSup(g.overshootCount)} = ${g.legendreSymbol === 1 ? '+1' : '−1'} ✓`,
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
