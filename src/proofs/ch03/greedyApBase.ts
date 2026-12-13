import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeGreedyApSequence } from '../../engine/math/models/ch03';
import {
  drawSummaryCard,
  handLabel,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 3: L3.5 (Fig 3.7 · USAMO 1995): Greedy p-Term AP-Free Sequence in Base p
// =========================================================================
const PRIME_PRESETS: Array<{ p: number; intruders: number[]; label: string }> = [
  { p: 3, intruders: [2, 5, 8, 26], label: 'p = 3 (No digit 2)' },
  { p: 5, intruders: [4, 9, 14, 24], label: 'p = 5 (No digit 4)' },
];

export const greedyApBaseProof: ProofModule = {
  id: 'greedy-ap-base',
  chapter: 3,
  badge: 'L3.5',
  title: 'USAMO 95: Base-p AP-Free Builder',
  stage: 'L3',
  hint: 'Switch prime p ∈ {3, 5} or pick an intruder y ∉ S to light up its exact p-term AP inside S',
  slider: {
    label: 'Intruder Index',
    min: 0,
    max: 3,
    step: 1,
    defaultValue: 3,
    formatValue: (v, extra) => {
      const pIdx = clamp(Math.round(extra?.primeIdx ?? 0), 0, PRIME_PRESETS.length - 1);
      const pr = PRIME_PRESETS[pIdx];
      const y = pr.intruders[clamp(Math.round(v), 0, pr.intruders.length - 1)];
      return `p = ${pr.p} · test y = ${y}`;
    },
  },
  defaultExtra: { primeIdx: 0 },
  steps: [
    {
      label: '1 · Base-(p−1) → Base-p Map',
      duration: 2400,
      chips: (_v, extra) => {
        const pIdx = clamp(Math.round(extra?.primeIdx ?? 0), 0, PRIME_PRESETS.length - 1);
        const p = PRIME_PRESETS[pIdx].p;
        return [
          { text: `S: base-${p} digits ∈ {0..${p - 2}}`, tag: 'ap-bij', tone: 'blue' },
          { text: `aₙ reads n₍${p - 1}₎ in base ${p}`, tag: 'ap-bij', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · No p-Term AP Inside S',
      duration: 2600,
      chips: (_v, extra) => {
        const pIdx = clamp(Math.round(extra?.primeIdx ?? 0), 0, PRIME_PRESETS.length - 1);
        const p = PRIME_PRESETS[pIdx].p;
        return [
          { text: `v_p(d) = r ⇒ col r hits ALL mod ${p}`, tag: 'ap-c1', tone: 'gold' },
          { text: `Forces digit ${p - 1} ∉ S`, tag: 'ap-c1', tone: 'red' },
        ];
      },
    },
    {
      label: '3 · Every y ∉ S Makes p-AP',
      duration: 2600,
      chips: (v, extra) => {
        const pIdx = clamp(Math.round(extra?.primeIdx ?? 0), 0, PRIME_PRESETS.length - 1);
        const pr = PRIME_PRESETS[pIdx];
        const y = pr.intruders[clamp(Math.round(v), 0, pr.intruders.length - 1)];
        const ap = computeGreedyApSequence(pr.p, 10, y);
        return [
          { text: `y = ${y} completes: (${ap.witnessAp.join(', ')})`, tag: 'ap-c2', tone: 'violet' },
          { text: `Step d = ${ap.witnessDiff}`, tag: 'ap-c2', tone: 'gold' },
        ];
      },
    },
    {
      label: '4 · Greedy Sequence aₙ = bₙ',
      duration: 2800,
      isResult: true,
      chips: (_v, extra) => {
        const pIdx = clamp(Math.round(extra?.primeIdx ?? 0), 0, PRIME_PRESETS.length - 1);
        const p = PRIME_PRESETS[pIdx].p;
        const ap = computeGreedyApSequence(p, 8);
        return [
          { text: `a₀..a₇: ${ap.terms.slice(0, 6).map((t) => t.value).join(', ')}…`, tag: 'ap-ind', tone: 'green' },
          { text: `aₙ = bₙ ∀ n ≥ 0`, tag: 'ap-ind', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const pIdx = clamp(Math.round(extra?.primeIdx ?? 0), 0, PRIME_PRESETS.length - 1);
    const pr = PRIME_PRESETS[pIdx];
    const intIdx = clamp(Math.round(param), 0, pr.intruders.length - 1);
    const y = pr.intruders[intIdx];
    const ap = computeGreedyApSequence(pr.p, 9, y);
    const prog = easeOutCubic(t);

    // Top row: Prime toggles + Intruder selector pills
    const pillW = 132;
    const pillH = 24;
    const pStart = layout.leftCx - pillW - 6;
    const presetY = layout.safeTop + 2;
    PRIME_PRESETS.forEach((pOpt, i) => {
      const bx = pStart + i * (pillW + 12);
      const isCur = pIdx === i;
      roughRoundRect(ctx, bx, presetY, pillW, pillH, 8, {
        fill: isCur ? pal.blueSoft : pal.cardBg,
        stroke: isCur ? pal.blue : pal.cardBorder,
        lw: isCur ? 2 : 1.2,
        seed: 37010 + i * 17,
      });
      handLabel(ctx, pOpt.label, bx + pillW / 2, presetY + pillH / 2, {
        size: 11.5,
        color: isCur ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `ap-p-${i}`,
        x: bx,
        y: presetY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setExtra?.('primeIdx', i),
      });
    });

    // Intruder y pills row
    const intY = presetY + pillH + 6;
    const iPillW = 72;
    const iRowW = pr.intruders.length * iPillW + (pr.intruders.length - 1) * 6;
    const iStart = layout.leftCx - iRowW / 2 + 26;
    handLabel(ctx, `Test y∉S:`, iStart - 34, intY + 11, { size: 11.5, color: pal.muted });
    pr.intruders.forEach((intVal, idx) => {
      const bx = iStart + idx * (iPillW + 6);
      const isCur = intIdx === idx;
      roughRoundRect(ctx, bx, intY, iPillW, 22, 6, {
        fill: isCur ? pal.violetSoft : pal.cardBg,
        stroke: isCur ? pal.violet : pal.cardBorder,
        lw: isCur ? 2 : 1.1,
        seed: 37060 + idx * 17,
      });
      handLabel(ctx, `y = ${intVal}`, bx + iPillW / 2, intY + 11, {
        size: 11.5,
        color: isCur ? pal.violet : pal.muted,
      });
      registerRegion({
        id: `ap-int-${idx}`,
        x: bx,
        y: intY,
        w: iPillW,
        h: 22,
        cursor: 'pointer',
        onClick: () => setParam?.(idx),
      });
    });

    // Band 1: Bijection Grid n (base p-1) -> b_n (read in base p) for n = 0..8
    const stripW = Math.min(layout.leftW - 44, 480);
    const colW = stripW / ap.terms.length - 5;
    const rowStartX = layout.leftCx - (ap.terms.length * (colW + 5) - 5) / 2;
    const rowY = intY + 42;

    handLabel(
      ctx,
      `Order-Preserving Morphism: Base-(${pr.p - 1}) digits read in Base-${pr.p} (omits digit ${pr.p - 1})`,
      layout.leftCx,
      rowY - 8,
      { size: 12.5, color: pal.ink }
    );

    ap.terms.forEach((tm, idx) => {
      const cx = rowStartX + idx * (colW + 5);
      const inWitness = stepIdx >= 2 && ap.witnessAp.includes(tm.value);
      roughRoundRect(ctx, cx, rowY + 4, colW, 64, 6, {
        fill: inWitness ? pal.goldSoft : pal.blueSoft,
        stroke: inWitness ? pal.gold : hoverTag === 'ap-bij' ? pal.blue : pal.cardBorder,
        lw: inWitness ? 2.4 : 1.4,
        seed: 37200 + idx * 19,
      });
      handLabel(ctx, `n=${tm.n}`, cx + colW / 2, rowY + 16, { size: 11, color: pal.muted });
      handLabel(ctx, `${tm.basePm1Str}`, cx + colW / 2, rowY + 33, { size: 12.5, color: pal.blue });
      handLabel(ctx, `${tm.value}`, cx + colW / 2, rowY + 53, {
        size: 15,
        color: inWitness ? pal.gold : pal.green,
      });
    });

    // Band 2: Claim 1 vs Claim 2 Visual Proof Panels
    const midY = rowY + 84;
    const panelW = Math.min(layout.leftW - 44, 468);
    const pxLeft = layout.leftCx - panelW / 2;

    // Claim 1 card (Column wrap mod p kills p-term APs inside S)
    const c1Alpha = stepIdx >= 1 ? (stepIdx === 1 ? prog : 0.85) : 0.35;
    roughRoundRect(ctx, pxLeft, midY, panelW, 56, 8, {
      fill: pal.goldSoft,
      stroke: hoverTag === 'ap-c1' ? pal.gold : pal.cardBorder,
      lw: hoverTag === 'ap-c1' ? 2.5 : 1.6,
      alpha: c1Alpha,
      seed: 37400,
    });
    const cycleRes = Array.from({ length: pr.p }, (_, j) => j).join(', ');
    handLabel(
      ctx,
      `Claim 1 (No AP in S): If d = ${pr.p}^r·d' (${pr.p}∤d'), then c_r(x₀ + jd) hits {${cycleRes}} mod ${pr.p}`,
      layout.leftCx,
      midY + 19,
      { size: 12.5, color: pal.ink, alpha: c1Alpha }
    );
    handLabel(
      ctx,
      `Since every residue occurs (no carry below col r), digit ${pr.p - 1} MUST appear ⇒ not all in S!`,
      layout.leftCx,
      midY + 40,
      { size: 12, color: pal.red, alpha: c1Alpha }
    );

    // Claim 2 card (Concrete y -> AP witness in S)
    const c2Y = midY + 68;
    const c2Alpha = stepIdx >= 2 ? (stepIdx === 2 ? prog : 1) : 0.35;
    roughRoundRect(ctx, pxLeft, c2Y, panelW, 80, 8, {
      fill: stepIdx >= 3 ? pal.greenSoft : pal.violetSoft,
      stroke: stepIdx >= 3 ? pal.green : pal.violet,
      lw: hoverTag === 'ap-c2' || hoverTag === 'ap-ind' ? 2.6 : 1.8,
      alpha: c2Alpha,
      seed: 37600,
    });
    handLabel(
      ctx,
      `Claim 2 (Blocked y = ${ap.intruderY} = (${ap.intruderDigitsP.join('')})_${pr.p}):`,
      layout.leftCx,
      c2Y + 17,
      { size: 13.5, color: pal.violet, alpha: c2Alpha }
    );
    handLabel(
      ctx,
      `Replace every '${pr.p - 1}' digit with 0..${pr.p - 2} → ${pr.p}-term AP: (${ap.witnessAp.join(', ')})`,
      layout.leftCx,
      c2Y + 40,
      { size: 13.5, color: pal.ink, alpha: c2Alpha }
    );
    handLabel(
      ctx,
      `Common difference d = ${ap.witnessDiff}  (all preceding terms lie in S < ${ap.intruderY}, forcing aₙ = bₙ!)`,
      layout.leftCx,
      c2Y + 62,
      { size: 12, color: pal.green, alpha: c2Alpha }
    );

    const summary: SummaryLine[] = [
      { text: `Prime p = ${pr.p},  digits ∈ {0..${pr.p - 2}}`, color: pal.blue, tag: 'ap-bij' },
      { text: `bₙ: read n_(${pr.p - 1}) in base ${pr.p}`, color: pal.ink, size: 16.5, tag: 'ap-bij' },
      {
        text: `Col r=v_${pr.p}(d) cycles all mod ${pr.p} ⇒ no AP`,
        color: pal.gold,
        size: 15.5,
        divider: true,
        tag: 'ap-c1',
        highlight: stepIdx === 1 ? pal.gold : undefined,
      },
      {
        text: `y = ${ap.intruderY} = (${ap.intruderDigitsP.join('')})_${pr.p} ∉ S`,
        color: pal.violet,
        size: 16.5,
        tag: 'ap-c2',
        highlight: stepIdx === 2 ? pal.violet : undefined,
      },
      {
        text: `AP (d=${ap.witnessDiff}): ${ap.witnessAp.join(', ')}`,
        color: pal.ink,
        size: 15.5,
        tag: 'ap-c2',
      },
      {
        text: `Strong induction ⇒ aₙ = bₙ  ✓`,
        color: pal.green,
        size: 17.5,
        divider: true,
        tag: 'ap-ind',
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
      'USAMO 1995 AP-FREE BASE-p',
      summary,
      hoverTag,
      37900
    );
  },
};
