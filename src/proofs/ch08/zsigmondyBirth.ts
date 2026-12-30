import { computeStageBox, drawLegendRow, drawPillBar } from '../../engine/canvasUi';
import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeZsigmondyChart } from '../../engine/math/models/ch08';
import {
  drawSummaryCard,
  handLabel,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 8: Thm 8.11 (Fig 8.6): Zsigmondy Primitive Prime Birth Chart
// =========================================================================
interface ZsigPreset {
  a: number;
  b: number;
  isSum: boolean;
  label: string;
}

const SUP_DIGITS: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

function toSup(n: number): string {
  return String(n)
    .split('')
    .map((ch) => SUP_DIGITS[ch] ?? ch)
    .join('');
}

const ZSIG_PRESETS: ZsigPreset[] = [
  { a: 2, b: 1, isSum: false, label: '2ⁿ − 1' },
  { a: 2, b: 1, isSum: true, label: '2ⁿ + 1' },
  { a: 3, b: 1, isSum: false, label: '3ⁿ − 1' },
  { a: 3, b: 2, isSum: false, label: '3ⁿ − 2ⁿ' },
];

export const zsigmondyBirthProof: ProofModule = {
  id: 'zsigmondy-birth',
  chapter: 8,
  badge: 'Thm 8.11 · Fig 8.6',
  title: 'Zsigmondy Primitive Prime Birth',
  stage: 'L3',
  hint: 'Switch family (2ⁿ − 1, 2ⁿ + 1, 3ⁿ − 1, 3ⁿ − 2ⁿ) or click a row to inspect brand-new primitive primes vs. exceptions',
  slider: {
    label: 'Family',
    min: 0,
    max: ZSIG_PRESETS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => ZSIG_PRESETS[clamp(Math.round(v), 0, ZSIG_PRESETS.length - 1)].label,
  },
  defaultExtra: { selN: 6 },
  steps: [
    {
      label: '1 · Order bonus p ≡ 1 (mod n) for aⁿ − bⁿ',
      duration: 2200,
      chips: (v) => {
        const pr = ZSIG_PRESETS[clamp(Math.round(v), 0, ZSIG_PRESETS.length - 1)];
        return [{ text: `Every new p | ${pr.label} satisfies p ≡ 1 (mod ${pr.isSum ? '2n' : 'n'})`, tag: 'ord-diff', tone: 'blue' }];
      },
    },
    {
      label: '2 · Sum form p is odd & p ≡ 1 (mod 2n)',
      duration: 2400,
      chips: () => [{ text: `Sum primitive primes of aⁿ + bⁿ are 2n-primes of a²ⁿ − b²ⁿ`, tag: 'ord-sum', tone: 'green' }],
    },
    {
      label: '3 · Exact 3 exceptions: (2,1,6), (n=2, 2ᵏ), (2,1,3)',
      duration: 2600,
      isResult: true,
      chips: () => [
        { text: `Exceptions: 2⁶ − 1 = 63, 2³ + 1 = 9, (n=2, a+b=2ᵏ)`, tag: 'exceptions', tone: 'red' },
        { text: `□`, tone: 'green' },
      ],
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const pIdx = clamp(Math.round(param), 0, ZSIG_PRESETS.length - 1);
    const pr = ZSIG_PRESETS[pIdx];
    const maxN = 8;
    const chart = computeZsigmondyChart(pr.a, pr.b, pr.isSum, maxN);
    const prog = easeOutCubic(t);

    // Preset pills at top
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      ZSIG_PRESETS.map((item, idx) => ({
        id: `zsig-fam-${idx}`,
        label: item.label,
        active: idx === pIdx,
        tone: 'green',
        onClick: () => {
          setParam?.(idx);
          const defaultFocus = item.isSum ? 3 : item.a === 3 && item.b === 1 ? 2 : item.a === 3 && item.b === 2 ? 7 : 6;
          setExtra?.('selN', defaultFocus);
        },
      })),
      registerRegion,
      { pillW: 86, gap: 8, fontSize: 13, seedBase: 36010 }
    );

    const selN = clamp(Math.round(Number(extra?.selN ?? (pr.isSum ? 3 : 6))), 1, maxN);
    const stage = computeStageBox(layout, {
      topY: pillBot + 14,
      bottomPad: 34,
      sidePad: 16,
      maxW: 510,
    });
    const rowGap = 7;
    const rowH = Math.min(44, Math.max(18, Math.floor((stage.h - (maxN - 1) * rowGap) / maxN)));
    const rowStep = rowH + rowGap;
    const totalRowsH = maxN * rowH + (maxN - 1) * rowGap;
    const topY = stage.cy - totalRowsH / 2;
    const rowW = stage.w;
    const rx = stage.x;
    const compact = rowW < 300;

    chart.rows.forEach((row, idx) => {
      const ry = topY + idx * rowStep;
      const isSel = row.n === selN;
      const visAlpha = stepIdx === 0 ? Math.max(0.25, prog) : 1;
      const rowStroke = row.isException
        ? pal.red
        : isSel
          ? pal.violet
          : row.n === 1
            ? pal.ghost
            : pal.green;

      roughRoundRect(ctx, rx, ry, rowW, rowH, 8, {
        fill: row.isException ? pal.redSoft : isSel ? pal.violetSoft : pal.cardBg,
        stroke: rowStroke,
        lw: isSel || row.isException ? 2.4 : 1.4,
        alpha: visAlpha,
        doubleStroke: row.isException && stepIdx >= 2,
        seed: 36200 + idx * 29,
      });

      const nSup = toSup(row.n);
      const expr = `${pr.a}${nSup} ${pr.isSum ? '+' : '−'} ${pr.b === 1 ? '1' : `${pr.b}${nSup}`} = ${row.valStr}`;
      handLabel(ctx, `n=${row.n}:  ${expr}`, rx + 10, ry + rowH / 2, {
        size: compact ? 10 : 13,
        color: row.isException ? pal.red : pal.ink,
        align: 'left',
      });

      // Prime factor badges aligned from left after expression
      let badgeX = rx + (compact ? 116 : 206);
      row.primes.forEach((pm, pi) => {
        const bw = compact
          ? pm.p >= 100
            ? pm.isPrimitive ? 48 : 38
            : pm.p >= 10
              ? pm.isPrimitive ? 42 : 32
              : pm.isPrimitive ? 36 : 26
          : pm.p >= 1000
            ? pm.isPrimitive ? 80 : 64
            : pm.p >= 100
              ? pm.isPrimitive ? 68 : 52
              : pm.p >= 10
                ? pm.isPrimitive ? 58 : 44
                : pm.isPrimitive ? 48 : 36;
        if (badgeX + bw > rx + rowW - 8) return;
        const pCol = pm.isPrimitive ? pal.green : pal.muted;
        roughRoundRect(ctx, badgeX, ry + 5, bw, Math.max(8, rowH - 10), 6, {
          fill: pm.isPrimitive ? pal.greenSoft : pal.bg,
          stroke: pCol,
          lw: pm.isPrimitive ? 2 : 1.1,
          seed: 36400 + idx * 31 + pi * 11,
        });
        handLabel(ctx, pm.isPrimitive ? `${pm.p} ★` : `${pm.p}`, badgeX + bw / 2, ry + rowH / 2, {
          size: compact ? 9.5 : 12,
          color: pCol,
        });
        badgeX += bw + (compact ? 4 : 6);
      });

      if (row.isException && !compact) {
        handLabel(ctx, `Exception (0 new)`, rx + rowW - 10, ry + rowH / 2, {
          size: 12,
          color: pal.red,
          align: 'right',
        });
      }

      registerRegion({
        id: `zsig-row-${row.n}`,
        x: rx,
        y: ry,
        w: rowW,
        h: rowH,
        cursor: 'pointer',
        onClick: () => setExtra?.('selN', row.n),
      });
    });

    drawLegendRow(
      ctx,
      pal,
      [
        { label: 'New ★', tone: 'green', swatch: 'box' },
        { label: 'Recycled', tone: 'muted', swatch: 'box' },
        { label: 'Exception', tone: 'red', swatch: 'box' },
      ],
      layout.leftCx,
      layout.safeBot - 15,
      { fontSize: compact ? 10 : 12, swatchSize: 4, maxWidth: layout.leftW - 24, seedBase: 36800 }
    );

    const activeRow = chart.rows[selN - 1] ?? chart.rows[0];
    const newPrimes = activeRow.primes.filter((x) => x.isPrimitive).map((x) => x.p);
    const modBase = pr.isSum ? 2 * activeRow.n : activeRow.n;

    const summary: SummaryLine[] = [
      { text: `Family: ${pr.label}`, color: pal.blue, tag: 'ord-diff' },
      { text: `Focus n = ${activeRow.n}: value = ${activeRow.valStr}`, color: pal.violet, divider: true, tag: 'ord-diff' },
      {
        text: activeRow.isException
          ? `Exception ✗ (recycles old primes only)`
          : newPrimes.length
            ? `New ★: ${newPrimes.join(', ')} ≡ 1 (mod ${modBase}) ✓`
            : `Base term n = 1`,
        color: activeRow.isException ? pal.red : pal.green,
        size: 17,
        tag: 'ord-sum',
        highlight: stepIdx >= 1 ? (activeRow.isException ? pal.red : pal.green) : undefined,
      },
      {
        text: `3 Exceptions: 2⁶ − 1, (n=2, a+b=2ᵏ), 2³ + 1`,
        color: pal.red,
        size: 15,
        divider: true,
        tag: 'exceptions',
      },
    ];

    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'ZSIGMONDY PRIMITIVES', summary, hoverTag, 36900);
  },
};
