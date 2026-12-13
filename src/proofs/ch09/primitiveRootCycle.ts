import {
  clamp,
  computePrimitiveRootCycle,
  easeOutCubic,
} from '../../engine/mathUtils';
import {
  drawSummaryCard,
  handLabel,
  roughCircle,
  roughCurvedArrow,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 9: Thm 9.8 (Fig 9.1): Primitive Root & Multiplicative Cycle
// =========================================================================
const PRIM_ROOT_PRESETS: Array<{ p: number; g: number; note: string }> = [
  { p: 13, g: 2, note: 'primitive root' },
  { p: 13, g: 3, note: 'order 3 subgroup' },
  { p: 13, g: 4, note: 'order 6 subgroup' },
  { p: 13, g: 5, note: 'order 4 subgroup' },
  { p: 11, g: 2, note: 'primitive root' },
  { p: 11, g: 3, note: 'order 5 subgroup' },
  { p: 7, g: 3, note: 'primitive root' },
  { p: 7, g: 2, note: 'order 3 subgroup' },
];

const QUICK_PRIM_PILLS = [0, 1, 3, 4, 6];

export const primitiveRootCycleProof: ProofModule = {
  id: 'primitive-root-cycle',
  chapter: 9,
  badge: 'Thm 9.8',
  title: 'Primitive Root Cycle in (ℤ/pℤ)×',
  stage: 'Thm',
  hint: 'Switch prime p & base g (full cycle vs. proper subgroup) to inspect cycle order dividing p − 1',
  slider: {
    label: 'Preset (p, g)',
    min: 0,
    max: PRIM_ROOT_PRESETS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => {
      const pr = PRIM_ROOT_PRESETS[clamp(Math.round(v), 0, PRIM_ROOT_PRESETS.length - 1)];
      return `p = ${pr.p}, g = ${pr.g} (${pr.note})`;
    },
  },
  steps: [
    {
      label: '1 · Unit Circle (ℤ/pℤ)×',
      duration: 2200,
      chips: (idx) => {
        const pr = PRIM_ROOT_PRESETS[clamp(Math.round(idx), 0, PRIM_ROOT_PRESETS.length - 1)];
        return [
          { text: `|(ℤ/${pr.p}ℤ)×| = φ(${pr.p}) = ${pr.p - 1}`, tag: 'units', tone: 'blue' },
          { text: `Base g = ${pr.g}`, tag: 'base', tone: 'gold' },
        ];
      },
    },
    {
      label: '2 · Trace Powers g⁰, g¹, g², …',
      duration: 2700,
      chips: (idx) => {
        const pr = PRIM_ROOT_PRESETS[clamp(Math.round(idx), 0, PRIM_ROOT_PRESETS.length - 1)];
        const cyc = computePrimitiveRootCycle(pr.p, pr.g);
        const preview = cyc.powers.slice(0, 5).join(' → ');
        return [
          { text: `${preview}${cyc.powers.length > 5 ? ' → …' : ' → 1'}`, tag: 'orbit', tone: 'violet' },
          { text: `ord_${pr.p}(${pr.g}) = ${cyc.order}`, tag: 'order', tone: 'blue' },
        ];
      },
    },
    {
      label: '3 · Cycle Closure & Divisibility',
      duration: 2600,
      chips: (idx) => {
        const pr = PRIM_ROOT_PRESETS[clamp(Math.round(idx), 0, PRIM_ROOT_PRESETS.length - 1)];
        const cyc = computePrimitiveRootCycle(pr.p, pr.g);
        const unvisited = pr.p - 1 - cyc.order;
        return [
          { text: `${cyc.order} | ${pr.p - 1} (index ${(pr.p - 1) / cyc.order})`, tag: 'order', tone: 'gold' },
          {
            text: unvisited === 0 ? `All ${pr.p - 1} units hit!` : `${unvisited} units untouched`,
            tag: 'missed',
            tone: unvisited === 0 ? 'green' : 'red',
          },
        ];
      },
    },
    {
      label: '4 · Exact Order Count ψ(d) = φ(d)',
      duration: 2900,
      isResult: true,
      chips: (idx) => {
        const pr = PRIM_ROOT_PRESETS[clamp(Math.round(idx), 0, PRIM_ROOT_PRESETS.length - 1)];
        const cyc = computePrimitiveRootCycle(pr.p, pr.g);
        return [
          {
            text: cyc.isPrimitiveRoot
              ? `g = ${pr.g} IS a primitive root mod ${pr.p}`
              : `g = ${pr.g} is NOT primitive (d = ${cyc.order} < ${pr.p - 1})`,
            tag: 'verdict',
            tone: cyc.isPrimitiveRoot ? 'green' : 'red',
          },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const pIdx = clamp(Math.round(param), 0, PRIM_ROOT_PRESETS.length - 1);
    const pr = PRIM_ROOT_PRESETS[pIdx];
    const cyc = computePrimitiveRootCycle(pr.p, pr.g);
    const prog = easeOutCubic(t);

    // Quick preset pills
    const pillW = 78;
    const gap = 8;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - ((QUICK_PRIM_PILLS.length * (pillW + gap)) - gap) / 2;
    QUICK_PRIM_PILLS.forEach((idxVal, k) => {
      const item = PRIM_ROOT_PRESETS[idxVal];
      const bx = startX + k * (pillW + gap);
      const active = pIdx === idxVal;
      const isPrim = item.note === 'primitive root';
      roughRoundRect(ctx, bx, pillY, pillW, 24, 8, {
        fill: active ? (isPrim ? pal.greenSoft : pal.violetSoft) : pal.cardBg,
        stroke: active ? (isPrim ? pal.green : pal.violet) : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 28010 + k * 17,
      });
      handLabel(ctx, `g=${item.g} % ${item.p}`, bx + pillW / 2, pillY + 12, {
        size: 12,
        color: active ? (isPrim ? pal.green : pal.violet) : pal.muted,
      });
      registerRegion({
        id: `prim-preset-${idxVal}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: 24,
        cursor: 'pointer',
        onClick: () => setParam?.(idxVal),
      });
    });

    const n = pr.p - 1;
    const cx = layout.leftCx + 4;
    const topSpace = pillY + 46;
    const availH = Math.max(180, layout.safeBot - topSpace - 24);
    const cy = topSpace + availH / 2 + 6;
    const R = Math.min(layout.leftW * 0.34, availH * 0.37, 138);

    const orderIndex = new Map<number, number>();
    cyc.powers.forEach((val, idx) => orderIndex.set(val, idx));

    const nodeXY = (residue: number): [number, number] => {
      const angle = -Math.PI / 2 + ((residue - 1) / n) * Math.PI * 2;
      return [cx + Math.cos(angle) * R, cy + Math.sin(angle) * R];
    };

    roughCircle(ctx, cx, cy, R, {
      stroke: hoverTag === 'units' ? pal.blue : pal.ghost,
      lw: hoverTag === 'units' ? 2.4 : 1.4,
      dash: [5, 5],
      seed: 28100,
    });

    handLabel(ctx, `(ℤ/${pr.p}ℤ)×  with  g = ${pr.g}   (order d = ${cyc.order})`, cx, cy - R - 34, {
      size: 18,
      color: pal.blue,
      halo: pal.halo,
    });

    const totalEdges = cyc.order;
    const visibleEdges =
      stepIdx === 0
        ? 0
        : stepIdx === 1
          ? Math.min(totalEdges, Math.max(1, Math.ceil(prog * totalEdges)))
          : totalEdges;

    const orbitColor = cyc.isPrimitiveRoot ? pal.green : pal.violet;
    const edgeDim = hoverTag === 'missed';

    for (let e = 0; e < visibleEdges; e++) {
      const fromVal = cyc.powers[e];
      const toVal = cyc.powers[(e + 1) % totalEdges];
      const [x1, y1] = nodeXY(fromVal);
      const [x2, y2] = nodeXY(toVal);

      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const pad = 17;
      const sx = x1 + (dx / len) * pad;
      const sy = y1 + (dy / len) * pad;
      const ex = x2 - (dx / len) * pad;
      const ey = y2 - (dy / len) * pad;

      const mx = (sx + ex) / 2;
      const my = (sy + ey) / 2;
      const pull = 0.22;
      const cpx = mx + (cx - mx) * pull;
      const cpy = my + (cy - my) * pull;

      const edgeProg = stepIdx === 1 && e === visibleEdges - 1 ? clamp(prog * totalEdges - e, 0.15, 1) : 1;
      const isClosing = e === totalEdges - 1;
      const stroke = isClosing && stepIdx >= 2 ? pal.gold : orbitColor;

      roughCurvedArrow(ctx, sx, sy, cpx, cpy, ex, ey, {
        stroke,
        lw: hoverTag === 'orbit' || hoverTag === 'order' ? 3.1 : 2.1,
        headSize: 7.5,
        progress: edgeProg,
        alpha: edgeDim ? 0.18 : 0.88,
        seed: 28200 + e * 29,
      });
    }

    for (let r = 1; r <= n; r++) {
      const [nx, ny] = nodeXY(r);
      const kIdx = orderIndex.get(r);
      const inOrbit = kIdx !== undefined;
      const revealed = stepIdx === 0 ? true : inOrbit && kIdx <= visibleEdges;
      const isUnvisitedHighlight = stepIdx >= 2 && !inOrbit;

      const fill =
        r === 1
          ? pal.goldSoft
          : revealed && stepIdx >= 1
            ? cyc.isPrimitiveRoot
              ? pal.greenSoft
              : pal.violetSoft
            : isUnvisitedHighlight
              ? pal.redSoft
              : pal.cardBg;
      const stroke =
        r === 1
          ? pal.gold
          : revealed && stepIdx >= 1
            ? orbitColor
            : isUnvisitedHighlight
              ? pal.red
              : pal.ink;

      const dim = (hoverTag === 'missed' && inOrbit) || (hoverTag === 'orbit' && !inOrbit);

      roughCircle(ctx, nx, ny, 15.5, {
        fill,
        stroke,
        lw: r === 1 || r === pr.g ? 2.6 : 1.7,
        alpha: dim ? 0.24 : 1,
        seed: 28500 + r * 19,
      });

      handLabel(ctx, `${r}`, nx, ny + 1, {
        size: 16,
        color: isUnvisitedHighlight ? pal.red : pal.ink,
        alpha: dim ? 0.3 : 1,
      });

      if (stepIdx >= 1 && revealed && kIdx !== undefined) {
        const angle = -Math.PI / 2 + ((r - 1) / n) * Math.PI * 2;
        const lx = cx + Math.cos(angle) * (R + 25);
        const ly = cy + Math.sin(angle) * (R + 25);
        handLabel(ctx, `g^${kIdx}`, lx, ly, {
          size: 12,
          color: kIdx === 0 ? pal.gold : orbitColor,
          alpha: dim ? 0.25 : 0.9,
        });
      }
    }

    if (stepIdx >= 2) {
      handLabel(ctx, cyc.isPrimitiveRoot ? `FULL CYCLE` : `SUBGROUP`, cx, cy - 10, {
        size: 17,
        color: cyc.isPrimitiveRoot ? pal.green : pal.red,
        halo: pal.halo,
      });
      handLabel(ctx, `d = ${cyc.order} | ${n}`, cx, cy + 12, {
        size: 16,
        color: pal.ink,
        halo: pal.halo,
      });
    }

    const phiCount = pr.p === 13 ? 4 : pr.p === 11 ? 4 : 2;
    const summary: SummaryLine[] = [
      { text: `Prime p = ${pr.p},  |(ℤ/pℤ)×| = ${n}`, color: pal.blue, size: 19, tag: 'units' },
      { text: `Base g = ${pr.g},  ord_${pr.p}(${pr.g}) = ${cyc.order}`, color: orbitColor, size: 19, tag: 'order' },
      {
        text: `Orbit: ${cyc.powers.slice(0, 6).join(', ')}${cyc.powers.length > 6 ? ', …' : ''}`,
        color: pal.ink,
        size: 16,
        divider: true,
        tag: 'orbit',
      },
      {
        text: `Missed units: ${n - cyc.order}  (index ${n / cyc.order})`,
        color: n === cyc.order ? pal.green : pal.red,
        size: 18,
        tag: 'missed',
      },
      {
        text: `Thm 9.8: ψ(${n}) = φ(${n}) = ${phiCount} prim. roots`,
        color: pal.gold,
        size: 17,
        divider: true,
        tag: 'verdict',
      },
      {
        text: cyc.isPrimitiveRoot ? `✓ g = ${pr.g} generates ALL of (ℤ/${pr.p}ℤ)×` : `✗ Proper subgroup ⟨${pr.g}⟩ of size ${cyc.order}`,
        color: cyc.isPrimitiveRoot ? pal.green : pal.red,
        size: 18,
        tag: 'verdict',
        highlight: stepIdx === 3 ? (cyc.isPrimitiveRoot ? pal.green : pal.red) : undefined,
      },
    ];

    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'PRIMITIVE ROOT CYCLE', summary, hoverTag, 28900);
  },
};
