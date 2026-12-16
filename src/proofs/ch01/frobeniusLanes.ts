import { clamp, easeOutCubic } from '../../engine/math/core';
import {
  computeGridLayout,
  computeStageBox,
  drawCellGrid,
  drawNumberLine,
  type GridCellSpec,
  type NumberLineMark,
} from '../../engine/canvasUi';
import { computeFrobenius, findFundamentalFrobeniusRep } from '../../engine/math/models/ch01';
import {
  drawSummaryCard,
  handLabel,
  roughCircle,
  roughCurvedArrow,
  roughLine,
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
  hint: 'Click or hover any number 0..g to inspect n ↔ g−n',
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
  defaultExtra: { sel: -1 },
  usesPointerHover: true,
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
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, pointer, registerRegion, setExtra }) => {
    const pairIdx = clamp(Math.round(param), 0, FROB_PAIRS.length - 1);
    const [a, b] = FROB_PAIRS[pairIdx];
    const frob = computeFrobenius(a, b);
    const p = easeOutCubic(t);

    // Top section: b residue lanes (table of rows = residue mod b, cols = quotient)
    const maxCols = Math.ceil((frob.g + b + 2) / b);
    const stage = computeStageBox(layout, { topY: layout.safeTop + 26, bottomPad: 14, sidePad: 24 });
    const topGridH = Math.min(stage.h * 0.64, 244);
    const gridBottomPad = Math.max(58, layout.safeBot - (stage.y + topGridH));
    const grid = computeGridLayout(layout, b, maxCols, {
      topY: stage.y,
      bottomPad: gridBottomPad,
      sidePad: 28,
      maxCellW: Math.floor(520 / Math.max(1, maxCols)),
      maxCellH: Math.floor(topGridH / b),
      gapX: 4,
      gapY: 4,
      centerShiftX: 12,
    });

    const lineW = Math.min(stage.w - 8, 540);
    const lineX0 = layout.leftCx - lineW / 2;
    const lineY = grid.gy + grid.totalH + Math.min(68, Math.max(36, (layout.safeBot - (grid.gy + grid.totalH)) * 0.56));
    const nStep = lineW / Math.max(1, frob.g);

    // Detect hovered number from grid cells or mirror line dots
    let hoveredN: number | null = null;
    if (pointer) {
      if (
        pointer.x >= grid.gx &&
        pointer.x <= grid.gx + grid.totalW &&
        pointer.y >= grid.gy &&
        pointer.y <= grid.gy + grid.totalH
      ) {
        const col = Math.floor((pointer.x - grid.gx) / (grid.cellW + grid.gapX));
        const row = Math.floor((pointer.y - grid.gy) / (grid.cellH + grid.gapY));
        const cand = col * b + row;
        if (col >= 0 && col < maxCols && row >= 0 && row < b && cand <= frob.g + b) {
          hoveredN = cand;
        }
      } else if (Math.abs(pointer.y - lineY) <= 18 && pointer.x >= lineX0 - 10 && pointer.x <= lineX0 + lineW + 10) {
        const cand = Math.round((pointer.x - lineX0) / nStep);
        if (cand >= 0 && cand <= frob.g) {
          hoveredN = cand;
        }
      }
    }

    const storedSel = Math.round(extra.sel ?? -1);
    const activeN =
      hoveredN !== null
        ? hoveredN
        : storedSel >= 0 && storedSel <= frob.g + b
          ? storedSel
          : null;
    const activePartner = activeN !== null && activeN <= frob.g ? frob.g - activeN : null;

    handLabel(ctx, `Residue Lanes mod ${b}  (step +${b} →)`, grid.gx + grid.totalW / 2, grid.gy - 14, {
      size: 18,
      color: pal.muted,
      font: 'ui',
    });

    const gridCells: GridCellSpec[] = [];
    for (let r = 0; r < b; r++) {
      const [, laneCy] = grid.cellCenter(r, 0);
      const activeLane = activeN !== null && activeN % b === r;
      handLabel(ctx, `≡${r}`, grid.gx - 20, laneCy, {
        size: 17,
        color: activeLane ? pal.violet : pal.muted,
        align: 'right',
      });

      for (let c = 0; c < maxCols; c++) {
        const val = c * b + r;
        const rep = frob.isRep(val);
        const isFrob = val === frob.g;
        const isSelCell = activeN === val;
        const isPartnerCell = activePartner === val;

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
            fill = pal.redSoft;
            stroke = pal.red;
            textCol = pal.red;
          }
        }

        const finalStroke = isSelCell
          ? pal.violet
          : isPartnerCell
            ? pal.gold
            : isFrob && stepIdx >= 3
              ? pal.red
              : stroke;
        const finalLw = isSelCell || isPartnerCell
          ? 3
          : isFrob && stepIdx >= 3
            ? 3
            : spotGap || spotReach
              ? 2.5
              : 1.4;

        gridCells.push({
          id: `frob-cell-${val}`,
          row: r,
          col: c,
          label: `${val}`,
          fill,
          stroke: finalStroke,
          labelColor: textCol,
          lw: finalLw,
          alpha: isDim ? 0.25 : 1,
          onClick: setExtra ? () => setExtra('sel', storedSel === val ? -1 : val) : undefined,
        });
      }
    }

    drawCellGrid(ctx, pal, grid, gridCells, registerRegion, {
      inset: 0,
      radius: 5,
      fontSize: clamp(Math.min(grid.cellH, grid.cellW) * 0.48, 12, 21),
      seedBase: 2100,
    });

    // Bottom section: Mirror Involution number line [0 .. g]
    const toLineX = (v: number) => lineX0 + (v / Math.max(1, frob.g)) * lineW;
    if (stepIdx >= 2 || activePartner !== null) {
      const midX = toLineX(frob.g / 2);
      const mirrorSpot = hoverTag === 'mirror' || activePartner !== null;
      roughLine(ctx, midX, lineY - 46, midX, lineY + 34, {
        stroke: pal.gold,
        lw: mirrorSpot ? 3 : 2.2,
        dash: [6, 5],
        alpha: stepIdx === 2 && activePartner === null ? p : 1,
        seed: 2950,
      });
      handLabel(ctx, `mirror ${(frob.g / 2).toFixed(1)}`, midX, lineY + 46, {
        size: 16,
        color: pal.gold,
        halo: pal.halo,
      });

      const arcValues =
        activeN !== null && activePartner !== null
          ? [Math.min(activeN, activePartner)]
          : [0, a, b].filter((v) => v < frob.g / 2);

      arcValues.forEach((v, idx) => {
        const u = frob.g - v;
        if (v === u) return;
        const x1 = toLineX(v);
        const x2 = toLineX(u);
        const arcH = activePartner !== null ? 36 : 22 + idx * 14;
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
            headSize: 6.5,
            progress: activePartner !== null ? 1 : stepIdx === 2 ? p : 1,
            alpha: hoverTag && hoverTag !== 'mirror' ? 0.25 : 0.92,
            seed: 3100 + idx * 41,
          }
        );
      });
    }

    // Plot points 0..g on the mirror line via drawNumberLine
    const lineMarks: NumberLineMark[] = [];
    for (let n = 0; n <= frob.g; n++) {
      const rep = frob.isRep(n);
      const isG = n === frob.g;
      const isSelDot = activeN === n || activePartner === n;
      const showLbl = frob.g <= 20 || n === 0 || n === frob.g || n % 4 === 0 || isSelDot;
      lineMarks.push({
        id: `frob-dot-${n}`,
        value: n,
        label: showLbl ? `${n}` : undefined,
        labelPosition: 'below',
        color: isSelDot ? pal.violet : isG ? pal.red : rep ? pal.blue : pal.red,
        radius: isG || isSelDot ? 6.5 : 4.2,
        hitRadius: Math.max(2, Math.min(14, nStep * 0.46)),
        style: 'dot',
        onClick: setExtra ? () => setExtra('sel', storedSel === n ? -1 : n) : undefined,
      });
    }

    const { toX: lineToX } = drawNumberLine(
      ctx,
      pal,
      registerRegion,
      {
        x: lineX0,
        y: lineY,
        w: lineW,
        min: 0,
        max: Math.max(1, frob.g),
        stroke: pal.muted,
        lw: 1.8,
        labelFontSize: 13.5,
        seedBase: 2900,
      },
      lineMarks
    );

    if (activeN !== null && activeN <= frob.g) {
      roughCircle(ctx, lineToX(activeN), lineY, 10, {
        fill: 'transparent',
        stroke: pal.violet,
        lw: 2.2,
        seed: 3200 + activeN,
      });
    }
    if (activePartner !== null) {
      roughCircle(ctx, lineToX(activePartner), lineY, 10, {
        fill: 'transparent',
        stroke: pal.gold,
        lw: 2.2,
        seed: 3250 + activePartner,
      });
    }

    const inspectN = activeN ?? a;
    const inspectRep = findFundamentalFrobeniusRep(a, b, inspectN);
    const witnessLine = `${inspectN} = ${a}·${inspectRep.x} + ${b}·(${inspectRep.y}) ${inspectRep.reachable ? '✓' : '✗'}`;

    const summary: SummaryLine[] = [
      { text: `Coins: a = ${a}, b = ${b}`, color: pal.blue, tag: 'lanes' },
      { text: witnessLine, color: inspectRep.reachable ? pal.green : pal.red, size: 17.5, tag: 'reach' },
      {
        text: activePartner !== null ? `Mirror: ${activeN} ↔ ${activePartner}` : `Involution: n ↔ ${frob.g} − n`,
        color: pal.violet,
        tag: 'mirror',
      },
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
