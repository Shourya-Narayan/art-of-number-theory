import { clamp, easeOutCubic } from '../../engine/math/core';
import { eulerPhi, getDivisors, getHasseEdges, mobius } from '../../engine/math/numberTheory';
import {
  drawSummaryCard,
  handLabel,
  roughCircle,
  roughCurvedArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 6: Thm 6.15: Hasse Divisor Lattice & Möbius (n ∈ {12,18,24,30,36})
// =========================================================================
const HASSE_VALUES = [12, 18, 24, 30, 36];

function primeFactorRank(d: number): number {
  let x = d;
  let r = 0;
  for (let p = 2; p * p <= x; p++) {
    while (x % p === 0) {
      x /= p;
      r++;
    }
  }
  if (x > 1) r++;
  return r;
}

export const hasseDivisorsProof: ProofModule = {
  id: 'hasse-divisors',
  chapter: 6,
  badge: 'Thm 6.15',
  title: 'Hasse Divisor Lattice & Möbius',
  stage: 'Thm',
  hint: 'Switch n ∈ {12, 18, 24, 30, 36} or click any divisor node d to inspect its complement n/d and μ(n/d)·d',
  slider: {
    label: 'Integer n',
    min: 0,
    max: HASSE_VALUES.length - 1,
    step: 1,
    defaultValue: 3,
    formatValue: (v) => `n = ${HASSE_VALUES[clamp(Math.round(v), 0, HASSE_VALUES.length - 1)]}`,
  },
  defaultExtra: { focusDiv: 0 },
  steps: [
    {
      label: '1 · Divisor Poset',
      duration: 2400,
      chips: (idx) => {
        const n = HASSE_VALUES[clamp(Math.round(idx), 0, HASSE_VALUES.length - 1)];
        const divs = getDivisors(n);
        return [
          { text: `D(${n}): τ(${n}) = ${divs.length}`, tag: 'poset', tone: 'blue' },
          { text: `u → v ⇔ v/u prime`, tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · 180° Duality d ↔ n/d',
      duration: 2500,
      chips: (idx) => {
        const n = HASSE_VALUES[clamp(Math.round(idx), 0, HASSE_VALUES.length - 1)];
        return [
          { text: `d ↔ ${n}/d`, tag: 'dual', tone: 'violet' },
          { text: `180° poset symmetry`, tag: 'dual', tone: 'blue' },
        ];
      },
    },
    {
      label: '3 · Squarefree Cube',
      duration: 2600,
      chips: (idx) => {
        const n = HASSE_VALUES[clamp(Math.round(idx), 0, HASSE_VALUES.length - 1)];
        const sqf = getDivisors(n).filter((d) => mobius(d) !== 0);
        return [
          { text: `μ(d) ≠ 0: {${sqf.join(',')}}`, tag: 'sqf', tone: 'gold' },
          { text: `Boolean 2^ω(n) cube`, tag: 'sqf', tone: 'gold' },
        ];
      },
    },
    {
      label: '4 · Möbius Inversion φ = id ∗ μ',
      duration: 2800,
      isResult: true,
      chips: (idx) => {
        const n = HASSE_VALUES[clamp(Math.round(idx), 0, HASSE_VALUES.length - 1)];
        const phi = eulerPhi(n);
        return [
          { text: `∑_{d|${n}} μ(${n}/d)·d = φ(${n}) = ${phi}`, tag: 'mobius', tone: 'green' },
          { text: `∑_{d|${n}} μ(d) = 0`, tag: 'mobius', tone: 'gold' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const pIdx = clamp(Math.round(param), 0, HASSE_VALUES.length - 1);
    const n = HASSE_VALUES[pIdx];
    const divs = getDivisors(n);
    const edges = getHasseEdges(divs);
    const p = easeOutCubic(t);

    // Quick integer pills
    const pillW = 66;
    const pillH = 24;
    const gap = 8;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - ((HASSE_VALUES.length * (pillW + gap)) - gap) / 2;
    HASSE_VALUES.forEach((val, idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = idx === pIdx;
      roughRoundRect(ctx, bx, pillY, pillW, pillH, 8, {
        fill: active ? pal.blueSoft : pal.cardBg,
        stroke: active ? pal.blue : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 9010 + idx * 17,
      });
      handLabel(ctx, `n = ${val}`, bx + pillW / 2, pillY + pillH / 2, {
        size: 13,
        color: active ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `hasse-n-${val}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => {
          setParam?.(idx);
          setExtra?.('focusDiv', 0);
        },
      });
    });

    const rawFocus = Math.round(Number(extra?.focusDiv ?? 0));
    const focusDiv = divs.includes(rawFocus) ? rawFocus : 0;

    const maxRank = primeFactorRank(n);
    const levels: number[][] = Array.from({ length: maxRank + 1 }, () => []);
    for (const d of divs) {
      levels[primeFactorRank(d)].push(d);
    }

    const topSpace = pillY + pillH + 22;
    const posetH = Math.min(layout.safeBot - topSpace - 24, 305);
    const posetW = Math.min(layout.leftW - 92, 420);
    const botY = topSpace + posetH;
    const rankStep = posetH / Math.max(1, maxRank);

    const coords = new Map<number, [number, number]>();
    levels.forEach((row, r) => {
      const y = botY - r * rankStep;
      const count = row.length;
      const span = count > 1 ? Math.min(posetW, (count - 1) * 96) : 0;
      row.forEach((d, i) => {
        const x = count === 1 ? layout.leftCx : layout.leftCx - span / 2 + (i / (count - 1)) * span;
        coords.set(d, [x, y]);
      });
    });

    const sqfSpot = hoverTag === 'sqf' || hoverTag === 'mobius';
    edges.forEach(([u, v], idx) => {
      const c1 = coords.get(u);
      const c2 = coords.get(v);
      if (!c1 || !c2) return;
      const bothSqf = mobius(u) !== 0 && mobius(v) !== 0;
      const touchesFocus = focusDiv > 0 && (u === focusDiv || v === focusDiv);
      const edgeCol = touchesFocus ? pal.violet : stepIdx >= 2 && bothSqf ? pal.gold : pal.ghost;
      const lw = touchesFocus ? 2.9 : stepIdx >= 2 && bothSqf ? (sqfSpot ? 3.4 : 2.5) : 1.6;
      const alpha =
        stepIdx === 0
          ? clamp(p * 1.4 - idx * 0.03, 0, 1)
          : hoverTag && sqfSpot && !bothSqf
            ? 0.2
            : 0.9;

      roughLine(ctx, c1[0], c1[1], c2[0], c2[1], {
        stroke: edgeCol,
        lw,
        alpha,
        seed: 9100 + idx * 19,
      });
    });

    if (stepIdx === 1 || hoverTag === 'dual' || focusDiv > 0) {
      const dualSpot = hoverTag === 'dual';
      const pairs =
        focusDiv > 0 && focusDiv !== n / focusDiv
          ? [Math.min(focusDiv, n / focusDiv)]
          : divs.filter((d) => d < n / d).slice(0, 3);
      pairs.forEach((d, idx) => {
        const comp = n / d;
        const c1 = coords.get(d);
        const c2 = coords.get(comp);
        if (!c1 || !c2) return;
        const side = idx % 2 === 0 ? -1 : 1;
        const cpx = layout.leftCx + side * (posetW * 0.56);
        const cpy = (c1[1] + c2[1]) / 2;
        roughCurvedArrow(ctx, c1[0], c1[1], cpx, cpy, c2[0], c2[1], {
          stroke: pal.violet,
          lw: dualSpot || focusDiv > 0 ? 2.8 : 1.9,
          bothEnds: true,
          headSize: 7,
          dash: [5, 4],
          progress: stepIdx === 1 ? p : 1,
          alpha: 0.88,
          seed: 9400 + idx * 31,
        });
      });
    }

    const nodeR = divs.length > 9 ? 17 : 20;
    for (const d of divs) {
      const pt = coords.get(d);
      if (!pt) continue;
      const mu = mobius(d);
      const isSqf = mu !== 0;
      const isFocus = d === focusDiv || (focusDiv > 0 && d === n / focusDiv);

      let fill = pal.cardBg;
      let stroke = pal.blue;
      if (isFocus) {
        fill = pal.violetSoft;
        stroke = pal.violet;
      } else if (stepIdx >= 2 && isSqf) {
        fill = stepIdx >= 3 ? (mu === 1 ? pal.greenSoft : pal.redSoft) : pal.goldSoft;
        stroke = stepIdx >= 3 ? (mu === 1 ? pal.green : pal.red) : pal.gold;
      } else if (stepIdx >= 2 && !isSqf) {
        stroke = pal.ghost;
      }

      const isDim = Boolean(hoverTag && sqfSpot && !isSqf);

      roughCircle(ctx, pt[0], pt[1], nodeR, {
        fill,
        stroke,
        lw: isFocus ? 3 : isSqf && stepIdx >= 2 ? 2.6 : 1.7,
        doubleStroke: d === focusDiv,
        alpha: isDim ? 0.28 : 1,
        seed: 9600 + d * 13,
      });

      handLabel(ctx, `${d}`, pt[0], pt[1], {
        size: 19,
        color: isSqf && stepIdx >= 2 ? pal.ink : pal.muted,
        alpha: isDim ? 0.3 : 1,
      });

      if (stepIdx >= 3) {
        const compMu = mobius(n / d);
        const term = compMu * d;
        const termTxt = term > 0 ? `+${term}` : term < 0 ? `−${Math.abs(term)}` : '0';
        const termCol = term > 0 ? pal.green : term < 0 ? pal.red : pal.muted;
        handLabel(ctx, termTxt, pt[0] + nodeR + 15, pt[1], {
          size: 14,
          color: termCol,
          halo: pal.halo,
          alpha: isDim ? 0.25 : p,
        });
      }

      registerRegion({
        id: `hasse-node-${d}`,
        x: pt[0] - nodeR - 2,
        y: pt[1] - nodeR - 2,
        w: (nodeR + 2) * 2,
        h: (nodeR + 2) * 2,
        cursor: 'pointer',
        onClick: () => setExtra?.('focusDiv', d === focusDiv ? 0 : d),
      });
    }

    const sqfDivs = divs.filter((d) => mobius(d) !== 0);
    const omega = Math.round(Math.log2(sqfDivs.length));
    const phi = eulerPhi(n);
    const invTerms = divs
      .map((d) => mobius(n / d) * d)
      .filter((v) => v !== 0)
      .map((v, idx) => (v > 0 ? (idx === 0 ? `${v}` : `+${v}`) : `−${Math.abs(v)}`))
      .join('');

    const inspected = focusDiv > 0 ? focusDiv : n;
    const inspComp = n / inspected;
    const summary: SummaryLine[] = [
      { text: `n = ${n}, τ(n) = ${divs.length}`, color: pal.blue, tag: 'poset' },
      {
        text: focusDiv > 0 ? `Focus d = ${inspected} ↔ n/d = ${inspComp}` : `Duality: d ↔ ${n}/d`,
        color: pal.violet,
        tag: 'dual',
      },
      {
        text: `Squarefree: {${sqfDivs.join(', ')}}`,
        color: pal.gold,
        size: 18,
        divider: true,
        tag: 'sqf',
      },
      {
        text: `∑ μ(d) = (1 − 1)^${omega} = 0`,
        color: pal.muted,
        size: 18,
        tag: 'mobius',
      },
      {
        text: `μ(${inspComp})·${inspected} = ${mobius(inspComp) * inspected}`,
        color: pal.ink,
        size: 17,
        divider: true,
        tag: 'mobius',
      },
      {
        text: `${invTerms} = ${phi} = φ(${n})`,
        color: pal.green,
        size: 17,
        tag: 'mobius',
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
      'MÖBIUS SUBLATTICE',
      summary,
      hoverTag,
      9900
    );
  },
};
