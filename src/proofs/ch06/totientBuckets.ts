import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeTotientBuckets } from '../../engine/math/models/ch06';
import { computeGridLayout, drawCellGrid, drawPillBar, type GridCellSpec } from '../../engine/canvasUi';
import {
  drawSummaryCard,
  handLabel,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 6: Thm 6.10 (Fig 6.3): Reduced-Fraction Totient Buckets ∑ φ(d) = n
// =========================================================================
const BUCKET_NS = [6, 8, 10, 12, 15, 18];

export const totientBucketsProof: ProofModule = {
  id: 'totient-buckets',
  chapter: 6,
  badge: 'Thm 6.10 · Fig 6.3',
  title: 'Reduced-Fraction Totient Buckets',
  stage: 'Thm',
  hint: 'Switch n or click any denominator bucket d | n to highlight its φ(d) reduced fractions summing to n',
  slider: {
    label: 'Integer n',
    min: 0,
    max: BUCKET_NS.length - 1,
    step: 1,
    defaultValue: 3, // n = 12 matching Fig 6.3
    formatValue: (v) => `n = ${BUCKET_NS[clamp(Math.round(v), 0, BUCKET_NS.length - 1)]}`,
  },
  defaultExtra: { selBucketIdx: -1 },
  steps: [
    {
      label: '1 · Partition {1, …, n} by gcd(k, n)',
      duration: 2100,
      chips: (v) => {
        const n = BUCKET_NS[clamp(Math.round(v), 0, BUCKET_NS.length - 1)];
        return [{ text: `All ${n} fractions 1/${n} … ${n}/${n}`, tag: 'raw', tone: 'blue' }];
      },
    },
    {
      label: '2 · Reduce k/n = m/d in lowest terms',
      duration: 2400,
      chips: (v) => {
        const n = BUCKET_NS[clamp(Math.round(v), 0, BUCKET_NS.length - 1)];
        const bk = computeTotientBuckets(n);
        return [{ text: `${bk.buckets.length} reduced-denominator buckets d | ${n}`, tag: 'buckets', tone: 'violet' }];
      },
    },
    {
      label: '3 · Sum bucket sizes across d | n',
      duration: 2600,
      isResult: true,
      chips: (v) => {
        const n = BUCKET_NS[clamp(Math.round(v), 0, BUCKET_NS.length - 1)];
        const bk = computeTotientBuckets(n);
        return [
          { text: `∑ φ(d) = ${bk.buckets.map((b) => b.phiD).join('+')} = ${n}`, tag: 'sum', tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const pIdx = clamp(Math.round(param), 0, BUCKET_NS.length - 1);
    const n = BUCKET_NS[pIdx];
    const bk = computeTotientBuckets(n);
    const prog = easeOutCubic(t);

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      BUCKET_NS.map((val, idx) => ({
        id: `totient-n-${val}`,
        label: `n = ${val}`,
        active: idx === pIdx,
        tone: 'blue' as const,
        onClick: () => {
          setParam?.(idx);
          setExtra?.('selBucketIdx', -1);
        },
      })),
      registerRegion,
      { y: layout.safeTop + 14, pillW: 62, gap: 7, fontSize: 13, seedBase: 32010 }
    );

    const bCount = bk.buckets.length;
    const rawSel = Math.round(Number(extra?.selBucketIdx ?? -1));
    const selB = rawSel >= 0 && rawSel < bCount ? rawSel : -1;

    // Raw fraction strip at top: 1/n .. n/n colored by reduced denominator bucket
    const stripTop = pillBot + 8;
    const stripGrid = computeGridLayout(layout, 1, n, {
      topY: stripTop,
      bottomPad: Math.max(0, layout.safeBot - (stripTop + 34)),
      sidePad: 12,
      maxCellW: 520 / n,
      maxCellH: 34,
      minCellW: 10,
    });
    const bucketColors = [pal.blue, pal.gold, pal.green, pal.violet, pal.red, pal.accent];

    const denomToBucketIdx = new Map<number, number>();
    bk.buckets.forEach((b, bi) => denomToBucketIdx.set(b.d, bi));

    const stripCells: GridCellSpec[] = [];
    for (let k = 1; k <= n; k++) {
      const bucketObj = bk.buckets.find((b) => b.fractions.some((f) => f.rawNum === k)) ?? bk.buckets[0];
      const bi = denomToBucketIdx.get(bucketObj.d) ?? 0;
      const col = stepIdx >= 1 ? bucketColors[bi % bucketColors.length] : pal.blue;
      const isDim = selB >= 0 && bi !== selB;

      stripCells.push({
        id: `totient-raw-${k}`,
        row: 0,
        col: k - 1,
        label: `${k}/${n}`,
        fill: pal.cardBg,
        stroke: col,
        labelColor: col,
        lw: bi === selB ? 2.5 : 1.4,
        alpha: isDim ? 0.25 : 1,
        onClick: () => setExtra?.('selBucketIdx', selB === bi ? -1 : bi),
      });
    }

    drawCellGrid(ctx, pal, stripGrid, stripCells, registerRegion, {
      inset: 1.5,
      radius: 5,
      fontSize: stripGrid.cellW < 20 ? 8 : n > 14 ? 9 : 11,
      seedBase: 32200,
    });

    // Denominator buckets below
    const bucketGrid = computeGridLayout(layout, 1, bCount, {
      topY: stripGrid.gy + stripGrid.totalH + 20,
      bottomPad: 44,
      sidePad: 12,
      gapX: 8,
      maxCellW: 530 / bCount,
      maxCellH: 245,
      minCellH: 100,
    });
    const bTop = bucketGrid.gy;
    const bw = bucketGrid.cellW;
    const bGap = bucketGrid.gapX;
    const bxStart = bucketGrid.gx;
    const maxBHeight = bucketGrid.cellH;

    bk.buckets.forEach((b, bi) => {
      const bx = bxStart + bi * (bw + bGap);
      const col = bucketColors[bi % bucketColors.length];
      const isSel = selB === bi;
      const alpha = stepIdx === 0 ? 0.28 : stepIdx === 1 ? Math.max(0.25, prog) : selB >= 0 && !isSel ? 0.32 : 1;

      roughRoundRect(ctx, bx, bTop, bw, maxBHeight, 9, {
        fill: isSel ? pal.violetSoft : pal.cardBg,
        stroke: isSel ? pal.violet : col,
        lw: isSel ? 2.8 : 1.8,
        alpha,
        seed: 32500 + bi * 29,
      });

      handLabel(ctx, `d = ${b.d}`, bx + bw / 2, bTop + 18, { size: 15, color: col, alpha });
      handLabel(ctx, `φ(${b.d})=${b.phiD}`, bx + bw / 2, bTop + 36, { size: 12, color: pal.ink, alpha });

      // Reduced fractions stacked inside bucket
      const itemGap = Math.min(26, (maxBHeight - 54) / Math.max(1, b.fractions.length));
      b.fractions.forEach((fr, fi) => {
        const fy = bTop + 56 + fi * itemGap;
        handLabel(ctx, `${fr.num}/${fr.den}`, bx + bw / 2, fy, {
          size: bCount > 5 ? 12 : 14,
          color: col,
          halo: pal.halo,
          alpha,
        });
      });

      registerRegion({
        id: `totient-bucket-${b.d}`,
        x: bx,
        y: bTop,
        w: bw,
        h: maxBHeight,
        cursor: 'pointer',
        onClick: () => setExtra?.('selBucketIdx', isSel ? -1 : bi),
      });
    });

    if (stepIdx >= 2) {
      handLabel(
        ctx,
        `∑ φ(d) = ${bk.buckets.map((b) => b.phiD).join(' + ')} = ${bk.sumPhiD} ✓  (d | ${n})`,
        layout.leftCx,
        Math.min(layout.safeBot - 14, bTop + maxBHeight + 22),
        { size: 16, color: pal.green, halo: pal.halo, alpha: prog }
      );
    }

    const focusBucket = selB >= 0 ? bk.buckets[selB] : bk.buckets[bCount - 1];
    const summary: SummaryLine[] = [
      { text: `Partition {1/${n}, …, ${n}/${n}} (${n} total)`, color: pal.blue, tag: 'raw' },
      { text: `Reduced buckets: d ∈ {${bk.buckets.map((b) => b.d).join(', ')}}`, color: pal.violet, size: 17, divider: true, tag: 'buckets' },
      {
        text: `Bucket d=${focusBucket.d} (g=${focusBucket.g}): {${focusBucket.fractions.map((f) => `${f.num}/${f.den}`).join(', ')}}`,
        color: pal.gold,
        size: 15,
        tag: 'buckets',
      },
      {
        text: `|Bucket d=${focusBucket.d}| = φ(${focusBucket.d}) = ${focusBucket.phiD}`,
        color: pal.ink,
        size: 18,
        tag: 'buckets',
      },
      {
        text: `∑ φ(d) = ${bk.sumPhiD} = n ✓`,
        color: pal.green,
        size: 19,
        divider: true,
        tag: 'sum',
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
      'TOTIENT FRACTION BUCKETS',
      summary,
      hoverTag,
      32900
    );
  },
};
