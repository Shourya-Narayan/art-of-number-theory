import { clamp, easeOutCubic } from '../../engine/math/core';
import {
  computeGridLayout,
  computeStageBox,
  drawCellGrid,
  drawPillBar,
  type GridCellSpec,
} from '../../engine/canvasUi';
import { computeChebyshevStage } from '../../engine/math/models/ch02';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 2: L3.4 (Erdos 1932): Elementary Chebyshev Primorial Bound P(n) < 4^n
// =========================================================================
const SUP_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const toSup = (n: number): string =>
  String(n)
    .split('')
    .map((ch) => SUP_DIGITS[Number(ch)] ?? ch)
    .join('');

const CHEB_PRESETS: Array<{ n: number; label: string }> = [
  { n: 5, label: 'n=5 (C(5,2)=10)' },
  { n: 7, label: 'n=7 (C(7,3)=35)' },
  { n: 11, label: 'n=11 (C(11,5)=462)' },
  { n: 12, label: 'n=12 (Even)' },
];

export const chebyshevPrimorialProof: ProofModule = {
  id: 'chebyshev-primorial',
  chapter: 2,
  badge: 'L3.4',
  title: "Erdős's Primorial Bound P(n)<4ⁿ",
  stage: 'L3',
  hint: 'Slide n ∈ [3..13] to watch primes in (m+1, 2m+1] lock inside C(2m+1, m) < 4ᵐ',
  slider: {
    label: 'Bound n',
    min: 3,
    max: 13,
    step: 1,
    defaultValue: 7,
    formatValue: (v) => {
      const n = clamp(Math.round(v), 3, 13);
      return n % 2 === 1 ? `n = ${n} (odd, m=${(n - 1) / 2})` : `n = ${n} (even)`;
    },
  },
  steps: [
    {
      label: '1 · Even Step & Cuts',
      duration: 2400,
      chips: (val) => {
        const c = computeChebyshevStage(clamp(Math.round(val), 3, 13));
        return [
          { text: `P(${c.n}) = ${c.primorialN}`, tag: 'base', tone: 'blue' },
          { text: `4${toSup(c.n)} = ${c.bound4n}`, tag: 'base', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Trap (m+1, 2m+1]',
      duration: 2600,
      chips: (val) => {
        const c = computeChebyshevStage(clamp(Math.round(val), 3, 13));
        return c.isOdd
          ? [
              { text: `Primes (${c.m + 1}, ${c.n}]: ${c.midPrimes.join(',')}`, tag: 'trap', tone: 'gold' },
              { text: `${c.midPrimeProd} | C(${c.n},${c.m}) = ${c.centralBinom}`, tag: 'trap', tone: 'gold' },
            ]
          : [{ text: `Even ${c.n} composite ⇒ P(${c.n}) = P(${c.n - 1})`, tag: 'base', tone: 'blue' }];
      },
    },
    {
      label: '3 · Twin Peak < 4ᵐ',
      duration: 2600,
      chips: (val) => {
        const c = computeChebyshevStage(clamp(Math.round(val), 3, 13));
        return c.isOdd
          ? [
              { text: `2·C(${c.n},${c.m}) < 2${toSup(c.n)} = 2·4${toSup(c.m)}`, tag: 'binom', tone: 'violet' },
              { text: `${c.centralBinom} < ${c.pow4m}`, tag: 'binom', tone: 'green' },
            ]
          : [{ text: `P(${c.n - 1}) < 4${toSup(c.n - 1)} < 4${toSup(c.n)}`, tag: 'ind', tone: 'green' }];
      },
    },
    {
      label: '4 · Induction P(n) < 4ⁿ',
      duration: 2800,
      isResult: true,
      chips: (val) => {
        const c = computeChebyshevStage(clamp(Math.round(val), 3, 13));
        return [
          { text: `P(${c.n}) = ${c.primorialN} < ${c.bound4n} = 4${toSup(c.n)}`, tag: 'ind', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const n = clamp(Math.round(param), 3, 13);
    const info = computeChebyshevStage(n);
    const prog = easeOutCubic(t);

    // Preset pills at top
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      CHEB_PRESETS.map((pr) => ({
        id: `cheb-preset-${pr.n}`,
        label: pr.label,
        active: n === pr.n,
        tone: 'blue',
        onClick: () => setParam?.(pr.n),
      })),
      registerRegion,
      { y: layout.safeTop + 2, pillW: 114, pillH: 24, gap: 7, fontSize: 11.5, seedBase: 34010, seedStep: 17 }
    );

    // Band 1: Integer Strip 1..n showing lower primes (blue) vs mid primes (gold)
    const stage = computeStageBox(layout, {
      topY: pillBot + 22,
      bottomPad: 42,
      sidePad: 24,
      maxW: 490,
    });
    const stripW = stage.w;
    const stripX = stage.x;
    const stripY = stage.y;
    const cutoff = info.leftCutoff;

    const stripGrid = computeGridLayout(layout, 1, n, {
      topY: stripY + 4,
      bottomPad: Math.max(0, layout.safeBot - (stripY + 38)),
      sidePad: 24,
      maxCellW: Math.floor(490 / n),
      maxCellH: 32,
      minCellW: 10,
      minCellH: 24,
      gapX: 4,
    });

    handLabel(
      ctx,
      info.isOdd
        ? `Integer Strip [1, ${n}] · Split at m+1 = ${cutoff}`
        : `Even n = ${n}: Composite end adds zero new primes`,
      layout.leftCx,
      stripGrid.gy - 12,
      { size: 14, color: pal.ink }
    );

    const stripCells: GridCellSpec[] = [];
    for (let k = 1; k <= n; k++) {
      const isP = info.primesUpToN.includes(k);
      const isMidP = info.midPrimes.includes(k);
      const dim = Boolean(hoverTag === 'trap' && !isMidP);
      stripCells.push({
        id: `cheb-k-${k}`,
        row: 0,
        col: k - 1,
        label: `${k}`,
        fill: isMidP ? pal.goldSoft : isP ? pal.blueSoft : pal.cardBg,
        stroke: isMidP ? pal.gold : isP ? pal.blue : pal.ghost,
        labelColor: isMidP ? pal.gold : isP ? pal.blue : pal.muted,
        lw: isMidP ? 2.4 : isP ? 1.8 : 1.1,
        alpha: dim ? 0.25 : 1,
      });
    }
    drawCellGrid(ctx, pal, stripGrid, stripCells, registerRegion, {
      inset: 0,
      radius: 5,
      fontSize: stripGrid.cellW > 26 ? 14.5 : 11.5,
      seedBase: 34100,
    });

    // Split marker at cutoff
    const cutLineX = stripGrid.gx + cutoff * (stripGrid.cellW + stripGrid.gapX) - stripGrid.gapX / 2;
    roughLine(ctx, cutLineX, stripGrid.gy - 4, cutLineX, stripGrid.gy + stripGrid.cellH + 6, {
      stroke: pal.red,
      lw: 2,
      dash: [4, 3],
      seed: 34180,
    });

    // Band 2: Fraction Cancellation (odd) or Even Reduction diagram
    const midY = stripGrid.gy + stripGrid.cellH + 22;
    if (info.isOdd) {
      const boxW = stripW;
      const fracP = stepIdx === 1 ? prog : stepIdx > 1 ? 1 : 0.35;
      roughRoundRect(ctx, stripX, midY, boxW, 68, 8, {
        fill: pal.cardBg,
        stroke: hoverTag === 'trap' ? pal.gold : pal.cardBorder,
        lw: hoverTag === 'trap' ? 2.5 : 1.5,
        alpha: fracP,
        seed: 34250,
      });
      handLabel(
        ctx,
        `C(${n}, ${info.m}) = (1···${info.m + 1} · [${info.midPrimes.join('·')} · composites]) / (${info.m}! · ${info.m + 1}!)`,
        layout.leftCx,
        midY + 21,
        { size: 13.5, color: pal.ink, alpha: fracP }
      );
      const prodExpr =
        info.midPrimes.length > 1
          ? `∏p = ${info.midPrimes.join('·')} = ${info.midPrimeProd}`
          : `∏p = ${info.midPrimeProd}`;
      handLabel(
        ctx,
        `Denom ≤ ${info.m + 1} misses p ∈ (${info.m + 1}, ${n}] ⇒ ${prodExpr} divides C(${n},${info.m}) = ${info.centralBinom}`,
        layout.leftCx,
        midY + 47,
        { size: 13, color: pal.gold, alpha: fracP }
      );
    } else {
      roughRoundRect(ctx, stripX, midY, stripW, 64, 8, {
        fill: pal.blueSoft,
        stroke: pal.blue,
        lw: 1.8,
        seed: 34280,
      });
      handLabel(
        ctx,
        `Since n = ${n} ≥ 4 is even and composite, P(${n}) = P(${n - 1})`,
        layout.leftCx,
        midY + 21,
        { size: 15, color: pal.blue }
      );
      handLabel(
        ctx,
        `By induction P(${n - 1}) < 4${toSup(n - 1)}, so P(${n}) < 4${toSup(n - 1)} < 4${toSup(n)} directly`,
        layout.leftCx,
        midY + 45,
        { size: 13.5, color: pal.green }
      );
    }

    // Band 3: Log-scale growth bars for P(k) vs 4^k (plus Step 2 binomial twin highlight)
    const chartY = midY + 90;
    const chartH = Math.max(85, layout.safeBot - chartY - 46);
    const barSlotW = stripW / n;
    const maxLog = Math.log(info.bound4n);

    handLabel(
      ctx,
      stepIdx === 2 && info.isOdd
        ? `Symmetric Twin Middle Terms: 2·C(${n},${info.m}) = ${2 * info.centralBinom} < ${info.rowSum2m1} = 2·4${toSup(info.m)}`
        : `Growth Gap (log scale): Solid P(k) stays strictly under dashed 4ᵏ`,
      layout.leftCx,
      chartY - 8,
      { size: 13, color: stepIdx === 2 ? pal.violet : pal.muted }
    );

    const baseLineY = chartY + chartH;
    roughLine(ctx, stripX, baseLineY, stripX + stripW, baseLineY, {
      stroke: pal.ink,
      lw: 1.7,
      seed: 34400,
    });

    info.history.forEach((h, idx) => {
      const sx = stripX + idx * barSlotW + barSlotW * 0.14;
      const bw = barSlotW * 0.72;
      const h4 = (Math.log(h.bound4k) / maxLog) * (chartH - 12);
      const hp = Math.max(4, (Math.log(Math.max(1.2, h.pK)) / maxLog) * (chartH - 12)) * (stepIdx === 3 ? prog : 1);

      roughRoundRect(ctx, sx, baseLineY - h4, bw, h4, 3, {
        stroke: pal.ghost,
        dash: [3, 3],
        lw: 1.2,
        seed: 34500 + idx * 11,
      });
      roughRoundRect(ctx, sx + 2, baseLineY - hp, bw - 4, hp, 3, {
        fill: h.isNewPrime ? pal.goldSoft : pal.blueSoft,
        stroke: h.isNewPrime ? pal.gold : pal.blue,
        lw: 1.6,
        seed: 34600 + idx * 13,
      });
      hachureRect(ctx, sx + 3, baseLineY - hp + 1, bw - 6, Math.max(2, hp - 2), {
        stroke: h.isNewPrime ? pal.gold : pal.blue,
        gap: 8,
        alpha: 0.2,
        seed: 34650 + idx * 17,
      });
      handLabel(ctx, `${h.k}`, sx + bw / 2, baseLineY + 14, {
        size: 11.5,
        color: h.k === n ? pal.green : pal.muted,
      });
    });

    // Final induction banner below chart when stepIdx >= 3
    if (stepIdx >= 3) {
      const verdictText = info.isOdd
        ? `P(${n}) = P(${cutoff})·∏p = ${info.leftPrimorial}·${info.midPrimeProd} < 4${toSup(cutoff)}·4${toSup(info.m)} = 4${toSup(n)}`
        : `P(${n}) = P(${n - 1}) = ${info.primorialN} < 4${toSup(n)} = ${info.bound4n}`;
      handLabel(ctx, verdictText, layout.leftCx, baseLineY + 30, {
        size: 13.5,
        color: pal.green,
        alpha: prog,
      });
    }

    const summary: SummaryLine[] = [
      { text: `Primorial P(${n}) = ${info.primorialN}`, color: pal.blue, tag: 'base' },
      { text: `Ceiling 4${toSup(n)} = ${info.bound4n}`, color: pal.ink, tag: 'base' },
      info.isOdd
        ? {
            text: `Primes (${info.m + 1}, ${n}]: prod = ${info.midPrimeProd}`,
            color: pal.gold,
            size: 16.5,
            divider: true,
            tag: 'trap',
            highlight: stepIdx === 1 ? pal.gold : undefined,
          }
        : {
            text: `Even step: P(${n}) = P(${n - 1})`,
            color: pal.blue,
            size: 16.5,
            divider: true,
            tag: 'base',
          },
      info.isOdd
        ? {
            text: `C(${n},${info.m}) = ${info.centralBinom} < ${info.pow4m} = 4${toSup(info.m)}`,
            color: pal.violet,
            size: 16.5,
            tag: 'binom',
            highlight: stepIdx === 2 ? pal.violet : undefined,
          }
        : {
            text: `No prime in 2m ≥ 4; gap grows ×4`,
            color: pal.violet,
            size: 16,
            tag: 'binom',
          },
      {
        text: info.isOdd
          ? `P(${cutoff})·C < 4${toSup(cutoff)}·4${toSup(info.m)}`
          : `P(${n}) = P(${cutoff}) < 4${toSup(cutoff)} < 4${toSup(n)}`,
        color: pal.ink,
        size: 16,
        divider: true,
        tag: 'ind',
      },
      {
        text: `${info.primorialN} < ${info.bound4n}  ✓`,
        color: pal.green,
        size: 18,
        tag: 'ind',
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
      "ERDŐS'S CHEBYSHEV BOUND",
      summary,
      hoverTag,
      34900
    );
  },
};
