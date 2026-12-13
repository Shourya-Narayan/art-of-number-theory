import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeTotientBuckets } from '../../engine/math/models/ch06';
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
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const pIdx = clamp(Math.round(param), 0, BUCKET_NS.length - 1);
    const n = BUCKET_NS[pIdx];
    const bk = computeTotientBuckets(n);
    const prog = easeOutCubic(t);

    // Top pills
    const pillW = 62;
    const gap = 7;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - ((BUCKET_NS.length * (pillW + gap)) - gap) / 2;
    BUCKET_NS.forEach((val, idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = idx === pIdx;
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? pal.blueSoft : pal.cardBg,
        stroke: active ? pal.blue : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 32010 + idx * 17,
      });
      handLabel(ctx, `n = ${val}`, bx + pillW / 2, pillY + 12, {
        size: 13,
        color: active ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `totient-n-${val}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => {
          setParam?.(idx);
          setExtra?.('selBucketIdx', -1);
        },
      });
    });

    const bCount = bk.buckets.length;
    const rawSel = Math.round(Number(extra?.selBucketIdx ?? -1));
    const selB = rawSel >= 0 && rawSel < bCount ? rawSel : -1;

    // Raw fraction strip at top: 1/n .. n/n colored by reduced denominator bucket
    const stripY = pillY + 38;
    const stripW = Math.min(layout.leftW - 24, 520);
    const cellW = stripW / n;
    const sx0 = layout.leftCx - stripW / 2;
    const bucketColors = [pal.blue, pal.gold, pal.green, pal.violet, pal.red, pal.accent];

    const denomToBucketIdx = new Map<number, number>();
    bk.buckets.forEach((b, bi) => denomToBucketIdx.set(b.d, bi));

    for (let k = 1; k <= n; k++) {
      const rx = sx0 + (k - 1) * cellW + 1.5;
      const cw = Math.max(16, cellW - 3);
      const bucketObj = bk.buckets.find((b) => b.fractions.some((f) => f.rawNum === k))!;
      const bi = denomToBucketIdx.get(bucketObj.d) ?? 0;
      const col = stepIdx >= 1 ? bucketColors[bi % bucketColors.length] : pal.blue;
      const isDim = selB >= 0 && bi !== selB;

      roughRoundRect(ctx, rx, stripY, cw, 34, 5, {
        fill: pal.cardBg,
        stroke: col,
        lw: bi === selB ? 2.5 : 1.4,
        alpha: isDim ? 0.25 : 1,
        seed: 32200 + k * 13,
      });
      handLabel(ctx, `${k}/${n}`, rx + cw / 2, stripY + 17, {
        size: n > 14 ? 9 : 11,
        color: col,
        alpha: isDim ? 0.25 : 1,
      });
    }

    // Denominator buckets below
    const bTop = stripY + 56;
    const bAvailW = Math.min(layout.leftW - 24, 530);
    const bGap = 8;
    const bw = Math.floor((bAvailW - (bCount - 1) * bGap) / bCount);
    const bxStart = layout.leftCx - (bCount * bw + (bCount - 1) * bGap) / 2;
    const maxBHeight = Math.max(120, layout.safeBot - bTop - 44);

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
        `∑_{d|${n}} φ(d) = ${bk.buckets.map((b) => b.phiD).join(' + ')} = ${bk.sumPhiD} ✓`,
        layout.leftCx,
        Math.min(layout.safeBot - 14, bTop + maxBHeight + 22),
        { size: 16, color: pal.green, halo: pal.halo, alpha: prog }
      );
    }

    const focusBucket = selB >= 0 ? bk.buckets[selB] : bk.buckets[bCount - 1];
    const summary: SummaryLine[] = [
      { text: `Partition {1/${n}, …, ${n}/${n}} (${n} total)`, color: pal.blue, tag: 'raw' },
      { text: `Reduced buckets: d ∈ {${bk.buckets.map((b) => b.d).join(',')}}`, color: pal.violet, size: 17, divider: true, tag: 'buckets' },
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
