import {
  clamp,
  easeOutCubic,
  eulerPhi,
  getDivisors,
  getHasseEdges,
  mobius,
} from '../engine/mathUtils';
import {
  drawSummaryCard,
  handLabel,
  roughCircle,
  roughCurvedArrow,
  roughLine,
} from '../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../types/proof';

// =========================================================================
// 8. Ch. 6: Thm 6.15: Hasse Divisor Lattice & Möbius (n ∈ {12,18,24,30,36})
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
  hint: 'Switch n ∈ {12, 18, 24, 30, 36}',
  slider: {
    label: 'Integer n',
    min: 0,
    max: HASSE_VALUES.length - 1,
    step: 1,
    defaultValue: 3, // n = 30 = 2·3·5 (3D Boolean hypercube matching Thm 6.15 takeaway)
    formatValue: (v) => `n = ${HASSE_VALUES[clamp(Math.round(v), 0, HASSE_VALUES.length - 1)]}`,
  },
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
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const n = HASSE_VALUES[clamp(Math.round(param), 0, HASSE_VALUES.length - 1)];
    const divs = getDivisors(n);
    const edges = getHasseEdges(divs);
    const p = easeOutCubic(t);

    // Group divisors by total prime factor count (rank)
    const maxRank = primeFactorRank(n);
    const levels: number[][] = Array.from({ length: maxRank + 1 }, () => []);
    for (const d of divs) {
      levels[primeFactorRank(d)].push(d);
    }

    const posetH = Math.min(layout.safeH - 64, 330);
    const posetW = Math.min(layout.leftW - 92, 420);
    const botY = layout.leftCy + posetH / 2;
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

    // Edges
    const sqfSpot = hoverTag === 'sqf' || hoverTag === 'mobius';
    edges.forEach(([u, v], idx) => {
      const c1 = coords.get(u);
      const c2 = coords.get(v);
      if (!c1 || !c2) return;
      const bothSqf = mobius(u) !== 0 && mobius(v) !== 0;
      const edgeCol = stepIdx >= 2 && bothSqf ? pal.gold : pal.ghost;
      const lw = stepIdx >= 2 && bothSqf ? (sqfSpot ? 3.4 : 2.5) : 1.6;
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

    // Step 1: 180° Duality pairing arcs (d <-> n/d)
    if (stepIdx === 1 || hoverTag === 'dual') {
      const dualSpot = hoverTag === 'dual';
      const sample = divs.filter((d) => d < n / d).slice(0, 3);
      sample.forEach((d, idx) => {
        const comp = n / d;
        const c1 = coords.get(d);
        const c2 = coords.get(comp);
        if (!c1 || !c2) return;
        const side = idx % 2 === 0 ? -1 : 1;
        const cpx = layout.leftCx + side * (posetW * 0.56);
        const cpy = (c1[1] + c2[1]) / 2;
        roughCurvedArrow(ctx, c1[0], c1[1], cpx, cpy, c2[0], c2[1], {
          stroke: pal.violet,
          lw: dualSpot ? 2.8 : 1.9,
          bothEnds: true,
          headSize: 7,
          dash: [5, 4],
          progress: stepIdx === 1 ? p : 1,
          alpha: 0.85,
          seed: 9400 + idx * 31,
        });
      });
    }

    // Nodes
    const nodeR = divs.length > 9 ? 17 : 20;
    for (const d of divs) {
      const pt = coords.get(d);
      if (!pt) continue;
      const mu = mobius(d);
      const isSqf = mu !== 0;

      let fill = pal.cardBg;
      let stroke = pal.blue;
      if (stepIdx >= 2 && isSqf) {
        fill = stepIdx >= 3 ? (mu === 1 ? pal.greenSoft : pal.redSoft) : pal.goldSoft;
        stroke = stepIdx >= 3 ? (mu === 1 ? pal.green : pal.red) : pal.gold;
      } else if (stepIdx >= 2 && !isSqf) {
        stroke = pal.ghost;
      }

      const isDim = Boolean(hoverTag && sqfSpot && !isSqf);

      roughCircle(ctx, pt[0], pt[1], nodeR, {
        fill,
        stroke,
        lw: isSqf && stepIdx >= 2 ? 2.6 : 1.7,
        alpha: isDim ? 0.28 : 1,
        seed: 9600 + d * 13,
      });

      handLabel(ctx, `${d}`, pt[0], pt[1], {
        size: 20,
        color: isSqf && stepIdx >= 2 ? pal.ink : pal.muted,
        alpha: isDim ? 0.3 : 1,
      });

      if (stepIdx >= 3) {
        const compMu = mobius(n / d);
        const term = compMu * d;
        const termTxt = term > 0 ? `+${term}` : term < 0 ? `−${Math.abs(term)}` : '0';
        const termCol = term > 0 ? pal.green : term < 0 ? pal.red : pal.muted;
        handLabel(ctx, termTxt, pt[0] + nodeR + 16, pt[1], {
          size: 14,
          color: termCol,
          halo: pal.halo,
          alpha: isDim ? 0.25 : p,
        });
      }
    }

    const sqfDivs = divs.filter((d) => mobius(d) !== 0);
    const omega = Math.round(Math.log2(sqfDivs.length));
    const phi = eulerPhi(n);
    const invTerms = divs
      .map((d) => mobius(n / d) * d)
      .filter((v) => v !== 0)
      .map((v, idx) => (v > 0 ? (idx === 0 ? `${v}` : `+${v}`) : `−${Math.abs(v)}`))
      .join('');

    const summary: SummaryLine[] = [
      { text: `n = ${n}, τ(n) = ${divs.length}`, color: pal.blue, tag: 'poset' },
      { text: `Duality: d ↔ ${n}/d`, color: pal.violet, tag: 'dual' },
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
        text: `Invert F(d)=d: μ(${n}/d)·d`,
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
