import { clamp, easeOutCubic } from '../../engine/math/core';
import {
  computeGridLayout,
  computeStageBox,
  drawPillBar,
} from '../../engine/canvasUi';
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
const SUB_DIGITS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
const subNum = (n: number): string =>
  String(n)
    .split('')
    .map((ch) => SUB_DIGITS[Number(ch)] ?? ch)
    .join('');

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
          { text: `aₙ reads (n)${subNum(p - 1)} in base ${p}`, tag: 'ap-bij', tone: 'ink' },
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
          { text: `vₚ(d) = r ⇒ col r hits all mod ${p}`, tag: 'ap-c1', tone: 'gold' },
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
    const row1 = drawPillBar(
      ctx,
      pal,
      layout,
      PRIME_PRESETS.map((pOpt, i) => ({
        id: `ap-p-${i}`,
        label: pOpt.label,
        active: pIdx === i,
        tone: 'blue',
        onClick: () => setExtra?.('primeIdx', i),
      })),
      registerRegion,
      { y: layout.safeTop + 2, pillW: 132, pillH: 24, gap: 12, fontSize: 11.5, seedBase: 37010, seedStep: 17 }
    );

    const row2 = drawPillBar(
      ctx,
      pal,
      layout,
      pr.intruders.map((intVal, idx) => ({
        id: `ap-int-${idx}`,
        label: `Test y=${intVal}`,
        active: intIdx === idx,
        tone: 'violet',
        onClick: () => setParam?.(idx),
      })),
      registerRegion,
      { y: row1.bottomY + 6, pillW: 84, pillH: 22, gap: 6, radius: 6, fontSize: 11, seedBase: 37060, seedStep: 17 }
    );

    // Band 1: Bijection Grid n (base p-1) -> b_n (read in base p) for n = 0..8
    const stage = computeStageBox(layout, {
      topY: row2.bottomY + 18,
      bottomPad: 12,
      sidePad: 20,
      maxW: 480,
    });
    const gridH = Math.min(64, Math.max(48, stage.h * 0.25));
    const bijGrid = computeGridLayout(layout, 1, ap.terms.length, {
      topY: stage.y + 8,
      bottomPad: Math.max(0, layout.safeBot - (stage.y + 8 + gridH)),
      sidePad: 20,
      maxCellW: 54,
      maxCellH: gridH,
      minCellW: 16,
      gapX: 5,
    });

    handLabel(
      ctx,
      `Order-Preserving Morphism: Base-(${pr.p - 1}) digits read in Base-${pr.p} (omits digit ${pr.p - 1})`,
      layout.leftCx,
      bijGrid.gy - 12,
      { size: 12.5, color: pal.ink }
    );

    ap.terms.forEach((tm, idx) => {
      const cx = bijGrid.gx + idx * (bijGrid.cellW + bijGrid.gapX);
      const cy = bijGrid.gy;
      const inWitness = stepIdx >= 2 && ap.witnessAp.includes(tm.value);
      roughRoundRect(ctx, cx, cy, bijGrid.cellW, bijGrid.cellH, 6, {
        fill: inWitness ? pal.goldSoft : pal.blueSoft,
        stroke: inWitness ? pal.gold : hoverTag === 'ap-bij' ? pal.blue : pal.cardBorder,
        lw: inWitness ? 2.4 : 1.4,
        seed: 37200 + idx * 19,
      });
      handLabel(ctx, `n=${tm.n}`, cx + bijGrid.cellW / 2, cy + bijGrid.cellH * 0.2, { size: 10.5, color: pal.muted });
      handLabel(ctx, `${tm.basePm1Str}`, cx + bijGrid.cellW / 2, cy + bijGrid.cellH * 0.48, { size: 12, color: pal.blue });
      handLabel(ctx, `${tm.value}`, cx + bijGrid.cellW / 2, cy + bijGrid.cellH * 0.78, {
        size: 14.5,
        color: inWitness ? pal.gold : pal.green,
      });
    });

    // Band 2: Claim 1 vs Claim 2 Visual Proof Panels
    const midY = bijGrid.gy + bijGrid.cellH + 14;
    const panelW = Math.min(stage.w, 468);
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
      `Claim 1 (No AP in S): If d = ${pr.p}ʳ·d′ (${pr.p} ∤ d′), then cᵣ(x₀ + jd) hits {${cycleRes}} mod ${pr.p}`,
      layout.leftCx,
      midY + 19,
      { size: 12.5, color: pal.ink, alpha: c1Alpha }
    );
    handLabel(
      ctx,
      `Since every residue occurs (no carry below col r), digit ${pr.p - 1} must appear ⇒ not all in S`,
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
      `Claim 2 (Blocked y = ${ap.intruderY} = (${ap.intruderDigitsP.join('')})${subNum(pr.p)}):`,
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
      `Common difference d = ${ap.witnessDiff}  (preceding terms lie in S below ${ap.intruderY}, forcing aₙ = bₙ)`,
      layout.leftCx,
      c2Y + 62,
      { size: 12, color: pal.green, alpha: c2Alpha }
    );

    const summary: SummaryLine[] = [
      { text: `Prime p = ${pr.p},  digits ∈ {0..${pr.p - 2}}`, color: pal.blue, tag: 'ap-bij' },
      { text: `bₙ: read (n)${subNum(pr.p - 1)} in base ${pr.p}`, color: pal.ink, size: 16.5, tag: 'ap-bij' },
      {
        text: `Col r = v${subNum(pr.p)}(d) cycles mod ${pr.p} ⇒ no AP`,
        color: pal.gold,
        size: 15.5,
        divider: true,
        tag: 'ap-c1',
        highlight: stepIdx === 1 ? pal.gold : undefined,
      },
      {
        text: `y = ${ap.intruderY} = (${ap.intruderDigitsP.join('')})${subNum(pr.p)} ∉ S`,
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
