import {
  clamp,
  computeFrobenius,
  easeOutCubic,
} from '../../engine/mathUtils';
import {
  dotPoint,
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughCurvedArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// 2. Ch. 1: Thm 1.13: Frobenius Coins & Mirror ((4,7) default)
// =========================================================================
const FROB_PAIRS: Array<[number, number]> = [
  [4, 7],
  [3, 5],
  [5, 8],
  [4, 9],
];

export const frobeniusLanesProof: ProofModule = {
  id: 'frobenius-lanes',
  chapter: 1,
  badge: 'Thm 1.13',
  title: 'Frobenius Coins & Mirror',
  stage: 'Thm',
  hint: 'Switch coprime pairs (a, b)',
  slider: {
    label: 'Coin Pair',
    min: 0,
    max: FROB_PAIRS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => {
      const [a, b] = FROB_PAIRS[clamp(Math.round(v), 0, FROB_PAIRS.length - 1)];
      return `(${a}, ${b})`;
    },
  },
  steps: [
    {
      label: '1 · b Residue Lanes',
      duration: 2400,
      chips: (idx) => {
        const [a, b] = FROB_PAIRS[clamp(Math.round(idx), 0, FROB_PAIRS.length - 1)];
        return [
          { text: `gcd(${a}, ${b}) = 1`, tone: 'blue' },
          { text: `${b} lanes (mod ${b})`, tag: 'lanes', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Thresholds k·a',
      duration: 2600,
      chips: (idx) => {
        const [a, b] = FROB_PAIRS[clamp(Math.round(idx), 0, FROB_PAIRS.length - 1)];
        return [
          { text: `x·${a} + y·${b} ≥ 0`, tag: 'reach', tone: 'green' },
          { text: `First hit: k·${a} (0 ≤ k < ${b})`, tag: 'reach', tone: 'blue' },
        ];
      },
    },
    {
      label: '3 · Mirror Involution',
      duration: 2700,
      chips: (idx) => {
        const [a, b] = FROB_PAIRS[clamp(Math.round(idx), 0, FROB_PAIRS.length - 1)];
        const g = a * b - a - b;
        return [
          { text: `n ↔ ${g} − n`, tag: 'mirror', tone: 'violet' },
          { text: `axis = ${(g / 2).toFixed(1)}`, tag: 'mirror', tone: 'gold' },
        ];
      },
    },
    {
      label: '4 · g(a,b) = ab−a−b',
      duration: 2800,
      isResult: true,
      chips: (idx) => {
        const [a, b] = FROB_PAIRS[clamp(Math.round(idx), 0, FROB_PAIRS.length - 1)];
        const g = a * b - a - b;
        return [
          { text: `g(${a},${b}) = ${g}`, tag: 'gap', tone: 'red' },
          { text: `#{gaps} = ${(a - 1) * (b - 1) / 2}`, tag: 'gap', tone: 'gold' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const pairIdx = clamp(Math.round(param), 0, FROB_PAIRS.length - 1);
    const [a, b] = FROB_PAIRS[pairIdx];
    const frob = computeFrobenius(a, b);
    const p = easeOutCubic(t);

    // Top section: b residue lanes (table of rows = residue mod b, cols = quotient)
    const maxCols = Math.ceil((frob.g + b + 2) / b);
    const padX = 24;
    const gridW = Math.min(layout.leftW - padX * 2, 520);
    const topGridY = layout.safeTop + 26;
    const topGridH = Math.min(layout.safeH * 0.56, 250);
    const gridX = layout.leftCx - gridW / 2 + 12;
    const rowH = topGridH / b;
    const colW = gridW / maxCols;

    handLabel(ctx, `Residue Lanes mod ${b}  (step +${b} →)`, gridX + gridW / 2, topGridY - 14, {
      size: 18,
      color: pal.muted,
      font: 'ui',
    });

    for (let r = 0; r < b; r++) {
      const cy = topGridY + r * rowH;
      handLabel(ctx, `≡${r}`, gridX - 22, cy + rowH / 2, {
        size: 17,
        color: pal.muted,
        align: 'right',
      });

      for (let c = 0; c < maxCols; c++) {
        const val = c * b + r;
        const cx = gridX + c * colW;
        const rep = frob.isRep(val);
        const isFrob = val === frob.g;

        const reveal =
          stepIdx === 0
            ? 1
            : stepIdx === 1
            ? clamp(p * (maxCols + 1) - c * 0.7, 0, 1)
            : 1;

        const spotReach = hoverTag === 'reach' && rep;
        const spotGap = hoverTag === 'gap' && !rep;
        const isDim =
          Boolean(hoverTag) &&
          ((hoverTag === 'reach' && !rep) ||
            (hoverTag === 'gap' && rep) ||
            (hoverTag === 'mirror' && val > frob.g));

        let fill = pal.cardBg;
        let stroke = pal.ghost;
        let textCol = pal.muted;

        if (stepIdx >= 1 && reveal > 0.1) {
          if (rep) {
            fill = spotReach ? pal.greenSoft : pal.blueSoft;
            stroke = spotReach ? pal.green : pal.blue;
            textCol = pal.ink;
          } else {
            fill = isFrob ? pal.redSoft : pal.redSoft;
            stroke = pal.red;
            textCol = pal.red;
          }
        }

        roughRoundRect(ctx, cx + 2, cy + 2, colW - 4, rowH - 4, 5, {
          fill,
          stroke: isFrob && stepIdx >= 3 ? pal.red : stroke,
          lw: isFrob && stepIdx >= 3 ? 3 : spotGap || spotReach ? 2.5 : 1.4,
          alpha: isDim ? 0.25 : 1,
          seed: 2100 + r * 31 + c * 17,
          doubleStroke: isFrob,
        });

        if (stepIdx >= 1 && rep && reveal > 0.2) {
          hachureRect(ctx, cx + 4, cy + 4, colW - 8, rowH - 8, {
            stroke: spotReach ? pal.green : pal.blue,
            gap: 8,
            alpha: isDim ? 0.08 : 0.24 * reveal,
            seed: 2400 + val * 7,
          });
        }

        handLabel(ctx, `${val}`, cx + colW / 2, cy + rowH / 2, {
          size: clamp(Math.min(rowH, colW) * 0.48, 13, 21),
          color: textCol,
          halo: pal.halo,
          alpha: isDim ? 0.3 : 1,
        });
      }
    }

    // Bottom section: Mirror Involution number line [0 .. g]
    const lineY = topGridY + topGridH + Math.min(72, (layout.safeBot - (topGridY + topGridH)) * 0.56);
    const lineW = Math.min(layout.leftW - 56, 540);
    const lineX0 = layout.leftCx - lineW / 2;
    const nStep = lineW / Math.max(1, frob.g);

    roughLine(ctx, lineX0, lineY, lineX0 + lineW, lineY, {
      stroke: pal.muted,
      lw: 1.8,
      seed: 2900,
    });

    // Mirror axis at g/2
    if (stepIdx >= 2) {
      const midX = lineX0 + (frob.g / 2) * nStep;
      const mirrorSpot = hoverTag === 'mirror';
      roughLine(ctx, midX, lineY - 46, midX, lineY + 34, {
        stroke: pal.gold,
        lw: mirrorSpot ? 3.2 : 2.2,
        dash: [6, 5],
        alpha: stepIdx === 2 ? p : 1,
        seed: 2950,
      });
      handLabel(ctx, `mirror ${(frob.g / 2).toFixed(1)}`, midX, lineY + 46, {
        size: 16,
        color: pal.gold,
        halo: pal.halo,
      });

      // Curved pairing arcs between n (reachable) and g-n (gap)
      const samplePairs = [0, a, b].filter((v) => v < frob.g / 2);
      samplePairs.forEach((v, idx) => {
        const u = frob.g - v;
        const x1 = lineX0 + v * nStep;
        const x2 = lineX0 + u * nStep;
        const arcH = 22 + idx * 14;
        roughCurvedArrow(
          ctx,
          x1,
          lineY - 8,
          (x1 + x2) / 2,
          lineY - 8 - arcH * 1.4,
          x2,
          lineY - 8,
          {
            stroke: pal.violet,
            lw: mirrorSpot ? 2.6 : 1.7,
            bothEnds: true,
            headSize: 6,
            progress: stepIdx === 2 ? p : 1,
            alpha: hoverTag && hoverTag !== 'mirror' ? 0.25 : 0.88,
            seed: 3100 + idx * 41,
          }
        );
      });
    }

    // Plot points 0..g on the mirror line
    for (let n = 0; n <= frob.g; n++) {
      const px = lineX0 + n * nStep;
      const rep = frob.isRep(n);
      const isG = n === frob.g;
      dotPoint(
        ctx,
        px,
        lineY,
        isG ? 6.5 : 4.2,
        rep ? pal.blue : pal.red,
        isG ? pal.ink : undefined,
        1.8
      );
      if (frob.g <= 20 || n === 0 || n === frob.g || n % 4 === 0) {
        handLabel(ctx, `${n}`, px, lineY + 17, {
          size: isG ? 18 : 13,
          color: isG ? pal.red : rep ? pal.blue : pal.red,
          halo: pal.halo,
        });
      }
    }

    const summary: SummaryLine[] = [
      { text: `Coins: a = ${a}, b = ${b}`, color: pal.blue, tag: 'lanes' },
      { text: `Each lane hits at k·${a}`, color: pal.ink, size: 19, tag: 'reach' },
      { text: `Involution: n ↔ ${frob.g} − n`, color: pal.violet, tag: 'mirror' },
      { text: `Exact 1 of {n, g−n} hits`, color: pal.gold, size: 19, tag: 'mirror' },
      {
        text: `g(${a},${b}) = ${a}·${b}−${a}−${b} = ${frob.g}`,
        color: pal.red,
        divider: true,
        tag: 'gap',
        highlight: stepIdx === 3 ? pal.red : undefined,
      },
      {
        text: `#{gaps} = (${a}−1)(${b}−1)/2 = ${frob.nonRep.length}`,
        color: pal.green,
        size: 19,
        tag: 'gap',
      },
    ];
    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'FROBENIUS MIRROR',
      summary,
      hoverTag,
      2999
    );
  },
};

// =========================================================================
