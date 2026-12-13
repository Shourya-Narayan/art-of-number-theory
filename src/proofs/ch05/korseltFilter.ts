import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeKorseltCheck } from '../../engine/math/models/ch05';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 5: Thm 5.3 (Fig 5.1): Korselt's Criterion & Carmichael Number Filter
// =========================================================================
const KORSELT_CANDIDATES = [
  { n: 561, tag: '561 (Carm.)' },
  { n: 1105, tag: '1105 (Carm.)' },
  { n: 1729, tag: '1729 (Carm.)' },
  { n: 45, tag: '45 (3²·5)' },
  { n: 15, tag: '15 (3·5)' },
  { n: 341, tag: '341 (pseudo)' },
];

export const korseltFilterProof: ProofModule = {
  id: 'korselt-filter',
  chapter: 5,
  badge: 'Thm 5.3 · Fig 5.1',
  title: "Korselt's Criterion & Carmichael",
  stage: 'Thm',
  hint: 'Test composite candidates (561, 1105, 1729 vs 45, 15, 341) through the two Korselt filters',
  slider: {
    label: 'Candidate n',
    min: 0,
    max: KORSELT_CANDIDATES.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => {
      const c = KORSELT_CANDIDATES[clamp(Math.round(v), 0, KORSELT_CANDIDATES.length - 1)];
      return `n = ${c.n} (${c.tag.split(' ')[1]})`;
    },
  },
  defaultExtra: { selFactorIdx: 0 },
  steps: [
    {
      label: '1 · Lift FLT Across Primes',
      duration: 2100,
      chips: (v) => {
        const c = KORSELT_CANDIDATES[clamp(Math.round(v), 0, KORSELT_CANDIDATES.length - 1)];
        return [{ text: `Test n = ${c.n} via CRT`, tag: 'suff', tone: 'blue' }];
      },
    },
    {
      label: '2 · Square-Free Filter p² ∤ n',
      duration: 2300,
      chips: (v) => {
        const res = computeKorseltCheck(KORSELT_CANDIDATES[clamp(Math.round(v), 0, KORSELT_CANDIDATES.length - 1)].n);
        return [{ text: res.isSquareFree ? `p² ∤ ${res.n} ✓` : `p² | ${res.n} ✕`, tag: 'sqfree', tone: res.isSquareFree ? 'green' : 'red' }];
      },
    },
    {
      label: '3 · (p − 1) | (n − 1) Test',
      duration: 2400,
      chips: (v) => {
        const res = computeKorseltCheck(KORSELT_CANDIDATES[clamp(Math.round(v), 0, KORSELT_CANDIDATES.length - 1)].n);
        return [{ text: res.allDivide ? `∀ p: (p−1) | ${res.nMinus1} ✓` : `∃ p: (p−1) ∤ ${res.nMinus1} ✕`, tag: 'primroot', tone: res.allDivide ? 'green' : 'red' }];
      },
    },
    {
      label: '4 · Witness or Carmichael Pass',
      duration: 2500,
      isResult: true,
      chips: (v) => {
        const res = computeKorseltCheck(KORSELT_CANDIDATES[clamp(Math.round(v), 0, KORSELT_CANDIDATES.length - 1)].n);
        return [
          {
            text: res.isCarmichael ? `${res.n} is Carmichael ✓` : `Witness a = ${res.witnessBase} ✕`,
            tag: 'conseq',
            tone: res.isCarmichael ? 'green' : 'red',
          },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const candIdx = clamp(Math.round(param), 0, KORSELT_CANDIDATES.length - 1);
    const n = KORSELT_CANDIDATES[candIdx].n;
    const res = computeKorseltCheck(n);
    const prog = easeOutCubic(t);

    // Preset pills at top
    const pillW = Math.min(96, Math.floor((layout.leftW - 44) / KORSELT_CANDIDATES.length));
    const pillH = 24;
    const gap = 6;
    const totalW = KORSELT_CANDIDATES.length * pillW + (KORSELT_CANDIDATES.length - 1) * gap;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - totalW / 2;

    KORSELT_CANDIDATES.forEach((item, idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = idx === candIdx;
      const isCarm = idx < 3;
      roughRoundRect(ctx, bx, pillY, pillW, pillH, 8, {
        fill: active ? (isCarm ? pal.greenSoft : pal.redSoft) : pal.cardBg,
        stroke: active ? (isCarm ? pal.green : pal.red) : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 28010 + idx * 17,
      });
      handLabel(ctx, `${item.n}`, bx + pillW / 2, pillY + pillH / 2, {
        size: 13,
        color: active ? (isCarm ? pal.green : pal.red) : pal.muted,
      });
      registerRegion({
        id: `korselt-cand-${item.n}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => {
          setParam?.(idx);
          setExtra?.('selFactorIdx', 0);
        },
      });
    });

    const boxW = Math.min(layout.leftW - 40, 440);
    const topY = pillY + pillH + 22;
    const cx = layout.leftCx;

    // Top Header Banner: Prime factorization of n
    const facStr = res.primeChecks
      .map((f) => (f.exp > 1 ? `${f.p}^${f.exp}` : `${f.p}`))
      .join(' · ');
    roughRoundRect(ctx, cx - boxW / 2, topY, boxW, 48, 10, {
      fill: pal.blueSoft,
      stroke: pal.blue,
      lw: 2,
      seed: 28100,
    });
    handLabel(ctx, `n = ${n} = ${facStr}   (n − 1 = ${res.nMinus1})`, cx, topY + 24, {
      size: 19,
      color: pal.ink,
      halo: pal.halo,
    });

    // Gate 1: Square-free check
    const g1Y = topY + 78;
    roughArrow(ctx, cx, topY + 48, cx, g1Y - 2, {
      stroke: pal.blue,
      lw: 2,
      headSize: 7,
      seed: 28140,
    });
    const g1Show = stepIdx >= 1;
    const g1Color = !g1Show ? pal.muted : res.isSquareFree ? pal.green : pal.red;
    roughRoundRect(ctx, cx - boxW / 2, g1Y, boxW, 56, 10, {
      fill: g1Show ? (res.isSquareFree ? pal.greenSoft : pal.redSoft) : pal.cardBg,
      stroke: g1Color,
      lw: hoverTag === 'sqfree' ? 3 : 2,
      alpha: g1Show ? 1 : 0.45,
      seed: 28200,
    });
    handLabel(
      ctx,
      g1Show
        ? res.isSquareFree
          ? `Gate 1: Square-free ✓ (all exponents eᵢ = 1)`
          : `Gate 1: Square factor FAIL ✕ (p² | ${n})`
        : `Gate 1: Square-Free Test (p² ∤ n)`,
      cx,
      g1Y + 28,
      { size: 17, color: g1Color, halo: pal.halo }
    );

    // Gate 2: Per-prime (p - 1) | (n - 1) checks
    const g2Y = g1Y + 86;
    roughArrow(ctx, cx, g1Y + 56, cx, g2Y - 2, {
      stroke: g1Color,
      lw: 2,
      headSize: 7,
      alpha: res.isSquareFree ? 1 : 0.35,
      seed: 28250,
    });

    const pCount = res.primeChecks.length;
    const pGap = 10;
    const pW = Math.min(132, Math.floor((boxW - (pCount - 1) * pGap) / Math.max(1, pCount)));
    const pRowW = pCount * pW + (pCount - 1) * pGap;
    const pStartX = cx - pRowW / 2;
    const selFacIdx = clamp(Math.round(Number(extra?.selFactorIdx ?? 0)), 0, Math.max(0, pCount - 1));

    const g2Show = stepIdx >= 2;
    res.primeChecks.forEach((chk, i) => {
      const px = pStartX + i * (pW + pGap);
      const isSel = i === selFacIdx;
      const pass = chk.dividesNMinus1;
      const stroke = !g2Show ? pal.muted : pass ? pal.green : pal.red;
      const fill = !g2Show ? pal.cardBg : pass ? pal.greenSoft : pal.redSoft;

      roughRoundRect(ctx, px, g2Y, pW, 74, 9, {
        fill,
        stroke: isSel ? pal.violet : stroke,
        lw: isSel ? 2.8 : 1.9,
        alpha: g2Show ? (stepIdx === 2 ? Math.max(0.4, prog) : 1) : 0.4,
        seed: 28300 + i * 29,
      });
      handLabel(ctx, `p = ${chk.p}${chk.exp > 1 ? `^${chk.exp}` : ''}`, px + pW / 2, g2Y + 20, {
        size: 16,
        color: pal.ink,
      });
      handLabel(
        ctx,
        pass ? `${chk.pMinus1} | ${res.nMinus1} ✓` : `${chk.pMinus1} ∤ ${res.nMinus1} ✕`,
        px + pW / 2,
        g2Y + 44,
        { size: 14, color: stroke }
      );
      if (!pass) {
        handLabel(ctx, `rem ${chk.remainder}`, px + pW / 2, g2Y + 62, { size: 12, color: pal.red });
      } else {
        handLabel(ctx, `q = ${res.nMinus1 / chk.pMinus1}`, px + pW / 2, g2Y + 62, { size: 12, color: pal.muted });
      }

      registerRegion({
        id: `korselt-fac-${chk.p}`,
        x: px,
        y: g2Y,
        w: pW,
        h: 74,
        cursor: 'pointer',
        onClick: () => setExtra?.('selFactorIdx', i),
      });
    });

    // Gate 3 / Bottom Verdict & Counter-Witness Box
    const g3Y = g2Y + 102;
    const vCol = res.isCarmichael ? pal.green : pal.red;
    roughRoundRect(ctx, cx - boxW / 2, g3Y, boxW, 66, 10, {
      fill: stepIdx >= 3 || stepIdx === 0 ? (res.isCarmichael ? pal.greenSoft : pal.redSoft) : pal.cardBg,
      stroke: vCol,
      lw: hoverTag === 'conseq' ? 3 : 2.2,
      doubleStroke: res.isCarmichael && stepIdx >= 3,
      seed: 28600,
    });
    if (res.isCarmichael) {
      handLabel(ctx, `PASS: ${n} IS A CARMICHAEL NUMBER ✓`, cx, g3Y + 24, {
        size: 18,
        color: pal.green,
        halo: pal.halo,
      });
      handLabel(ctx, `a^${res.nMinus1} ≡ 1 (mod ${n}) for ALL gcd(a, ${n}) = 1`, cx, g3Y + 48, {
        size: 14,
        color: pal.ink,
      });
    } else {
      handLabel(ctx, `REJECTED: ${n} IS NOT CARMICHAEL ✕`, cx, g3Y + 22, {
        size: 17,
        color: pal.red,
        halo: pal.halo,
      });
      handLabel(
        ctx,
        `Witness base a = ${res.witnessBase}: ${res.witnessBase}^${res.nMinus1} ≡ ${res.witnessPowerModN} ≢ 1 (mod ${n})`,
        cx,
        g3Y + 46,
        { size: 14, color: pal.ink }
      );
    }

    const activeFac = res.primeChecks[selFacIdx] ?? res.primeChecks[0];
    const summary: SummaryLine[] = [
      { text: `Candidate n = ${n} = ${facStr}`, color: pal.blue, tag: 'suff' },
      {
        text: `1) Square-free: ${res.isSquareFree ? 'YES ✓' : 'NO ✕ (p² | n)'}`,
        color: res.isSquareFree ? pal.green : pal.red,
        divider: true,
        tag: 'sqfree',
      },
      {
        text: `2) Focus p=${activeFac.p}: (${activeFac.pMinus1}) ${activeFac.dividesNMinus1 ? 'divides' : '∤'} ${res.nMinus1}`,
        color: activeFac.dividesNMinus1 ? pal.green : pal.red,
        size: 17,
        tag: 'primroot',
      },
      {
        text: `All (p−1) | (n−1): ${res.allDivide ? 'YES ✓' : 'NO ✕'}`,
        color: res.allDivide ? pal.green : pal.red,
        size: 18,
        tag: 'primroot',
      },
      {
        text: res.isCarmichael
          ? `Carmichael (${pCount} odd primes ≥ 3)`
          : `Fermat liar killer: a = ${res.witnessBase}`,
        color: vCol,
        size: 18,
        divider: true,
        tag: 'conseq',
        highlight: stepIdx === 3 ? vCol : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'KORSELT FILTER',
      summary,
      hoverTag,
      28900
    );
  },
};
