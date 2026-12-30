import { clamp, easeOutCubic } from '../../engine/math/core';
import { eulerPhi, getDivisors, getHasseEdges, mobius } from '../../engine/math/numberTheory';
import { computeStageBox, drawPillBar } from '../../engine/canvasUi';
import {
  drawSummaryCard,
  handLabel,
  roughCircle,
  roughCurvedArrow,
  roughLine,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 6: Thm 6.15: Hasse Divisor Lattice & Möbius (n ∈ {12,18,24,30,36})
// =========================================================================
const HASSE_VALUES = [12, 18, 24, 30, 36];
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup = (k: number) => String(k).replace(/\d/g, (d) => SUPS[Number(d)]);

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
          { text: `${sqf.length} squarefree nodes (Boolean cube)`, tag: 'sqf', tone: 'gold' },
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
          { text: `∑ μ(${n}/d)·d = φ(${n}) = ${phi}  (d | ${n})`, tag: 'mobius', tone: 'green' },
          { text: `∑ μ(d) = 0  (d | ${n})`, tag: 'mobius', tone: 'gold' },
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

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      HASSE_VALUES.map((val, idx) => ({
        id: `hasse-n-${val}`,
        label: `n = ${val}`,
        active: idx === pIdx,
        tone: 'blue' as const,
        onClick: () => {
          setParam?.(idx);
          setExtra?.('focusDiv', 0);
        },
      })),
      registerRegion,
      { y: layout.safeTop + 14, pillW: 66, gap: 8, fontSize: 13, seedBase: 9010 }
    );

    const rawFocus = Math.round(Number(extra?.focusDiv ?? 0));
    const focusDiv = divs.includes(rawFocus) ? rawFocus : 0;

    const maxRank = primeFactorRank(n);
    const levels: number[][] = Array.from({ length: maxRank + 1 }, () => []);
    for (const d of divs) {
      levels[primeFactorRank(d)].push(d);
    }

    const stage = computeStageBox(layout, {
      topY: pillBot + 22,
      bottomPad: 24,
      sidePad: 46,
      maxW: 440,
      maxH: 305,
    });
    const posetH = stage.h;
    const posetW = stage.w;
    const botY = stage.bottom;
    const rankStep = posetH / Math.max(1, maxRank);

    const coords = new Map<number, [number, number]>();
    const nodeMeta = new Map<number, { rank: number; idx: number; count: number }>();
    levels.forEach((row, r) => {
      const y = botY - r * rankStep;
      const count = row.length;
      const span = count > 1 ? Math.min(posetW, (count - 1) * 114) : 0;
      row.forEach((d, i) => {
        const x = count === 1 ? stage.cx : stage.cx - span / 2 + (i / (count - 1)) * span;
        coords.set(d, [x, y]);
        nodeMeta.set(d, { rank: r, idx: i, count });
      });
    });

    const nodeR = divs.length > 9 ? 17 : 20;
    const sqfSpot = hoverTag === 'sqf' || hoverTag === 'mobius';
    const isActiveNode = (d: number) => (stepIdx >= 3 ? mobius(n / d) !== 0 : mobius(d) !== 0);

    edges.forEach(([u, v], idx) => {
      const c1 = coords.get(u);
      const c2 = coords.get(v);
      if (!c1 || !c2) return;
      const bothActive = isActiveNode(u) && isActiveNode(v);
      const touchesFocus = focusDiv > 0 && (u === focusDiv || v === focusDiv);
      const edgeCol = touchesFocus ? pal.violet : stepIdx >= 2 && bothActive ? pal.gold : pal.ghost;
      const lw = touchesFocus ? 2.9 : stepIdx >= 2 && bothActive ? (sqfSpot ? 3.2 : 2.3) : 1.5;
      const alpha =
        stepIdx === 0
          ? clamp(p * 1.4 - idx * 0.03, 0, 1)
          : hoverTag && sqfSpot && !bothActive
            ? 0.2
            : 0.9;

      // Trim edge endpoints cleanly at node circle boundaries so strokes never slice node labels
      const dx = c2[0] - c1[0];
      const dy = c2[1] - c1[1];
      const dist = Math.hypot(dx, dy);
      const pad = nodeR + 1;
      if (dist <= 2 * pad) return;
      const ux = dx / dist;
      const uy = dy / dist;

      roughLine(ctx, c1[0] + ux * pad, c1[1] + uy * pad, c2[0] - ux * pad, c2[1] - uy * pad, {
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
        const cpx = stage.cx + side * (posetW * 0.56);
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

    for (const d of divs) {
      const pt = coords.get(d);
      if (!pt) continue;
      const active = isActiveNode(d);
      const compMu = mobius(n / d);
      const isFocus = d === focusDiv || (focusDiv > 0 && d === n / focusDiv);

      let fill = pal.cardBg;
      let stroke = pal.blue;
      if (isFocus) {
        fill = pal.violetSoft;
        stroke = pal.violet;
      } else if (stepIdx >= 3 && compMu !== 0) {
        fill = compMu === 1 ? pal.greenSoft : pal.redSoft;
        stroke = compMu === 1 ? pal.green : pal.red;
      } else if (stepIdx === 2 && active) {
        fill = pal.goldSoft;
        stroke = pal.gold;
      } else if (stepIdx >= 2 && !active) {
        stroke = pal.ghost;
      }

      const isDim = Boolean(hoverTag && sqfSpot && !active);

      // Opaque background backing guarantees edges and duality arrows never bleed through node numbers
      ctx.save();
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], nodeR, 0, Math.PI * 2);
      ctx.fillStyle = pal.bg;
      ctx.fill();
      ctx.restore();

      roughCircle(ctx, pt[0], pt[1], nodeR, {
        fill,
        stroke,
        lw: isFocus ? 3 : active && stepIdx >= 2 ? 2.6 : 1.7,
        doubleStroke: d === focusDiv,
        alpha: isDim ? 0.28 : 1,
        seed: 9600 + d * 13,
      });

      handLabel(ctx, `${d}`, pt[0], pt[1], {
        size: 19,
        color: active && stepIdx >= 2 ? pal.ink : pal.muted,
        alpha: isDim ? 0.3 : 1,
      });

      if (stepIdx >= 3) {
        const term = compMu * d;
        const termTxt = term > 0 ? `+${term}` : term < 0 ? `−${Math.abs(term)}` : '0';
        const termCol = term > 0 ? pal.green : term < 0 ? pal.red : pal.muted;
        const meta = nodeMeta.get(d);
        let lx = pt[0] + nodeR + 10;
        let ly = pt[1];
        let align: CanvasTextAlign = 'left';
        if (meta && meta.count > 1) {
          if (meta.idx === 0) {
            // Leftmost boundary node: place label cleanly outside on the left
            lx = pt[0] - nodeR - 10;
            align = 'right';
          } else if (meta.idx === meta.count - 1) {
            // Rightmost boundary node: place label cleanly outside on the right
            lx = pt[0] + nodeR + 10;
            align = 'left';
          } else {
            // Interior node: tuck into the open diamond off diagonal edges
            lx = pt[0] + nodeR + 9;
            ly =
              meta.rank > maxRank / 2
                ? pt[1] - 13
                : meta.rank < maxRank / 2
                  ? pt[1] + 13
                  : pt[1];
            align = 'left';
          }
        }
        handLabel(ctx, termTxt, lx, ly, {
          size: 14,
          color: termCol,
          align,
          halo: pal.halo,
          alpha: isDim ? 0.25 : p,
        });
      }

      registerRegion({
        id: `hasse-node-${d}`,
        x: pt[0],
        y: pt[1],
        w: (nodeR + 2) * 2,
        h: (nodeR + 2) * 2,
        shape: 'circle',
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
        text: `∑ μ(d) = (1 − 1)${sup(omega)} = 0`,
        color: pal.muted,
        size: 18,
        tag: 'mobius',
      },
      {
        text: `μ(${inspComp})·${inspected} = ${mobius(inspComp) * inspected < 0 ? `−${Math.abs(mobius(inspComp) * inspected)}` : `${mobius(inspComp) * inspected}`}`,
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
