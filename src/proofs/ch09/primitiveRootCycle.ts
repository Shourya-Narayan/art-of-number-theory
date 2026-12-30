import {
  circleOrbitPoint,
  computeStageBox,
  drawModularWheel,
  drawPillBar,
  type WheelNodeSpec,
} from '../../engine/canvasUi';
import { clamp, easeOutCubic } from '../../engine/math/core';
import { computePrimitiveRootCycle } from '../../engine/math/models/ch09';
import {
  drawSummaryCard,
  handLabel,
  roughCurvedArrow,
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

const SUP_DIGITS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const SUB_DIGITS = '₀₁₂₃₄₅₆₇₈₉';
const toSup = (n: number): string => String(n).replace(/\d/g, (d) => SUP_DIGITS[Number(d)]);
const toSub = (n: number): string => String(n).replace(/\d/g, (d) => SUB_DIGITS[Number(d)]);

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
          { text: `ord${toSub(pr.p)}(${pr.g}) = ${cyc.order}`, tag: 'order', tone: 'blue' },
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
          { text: `${cyc.order} ∣ ${pr.p - 1} (index ${(pr.p - 1) / cyc.order})`, tag: 'order', tone: 'gold' },
          {
            text: unvisited === 0 ? `All ${pr.p - 1} units visited` : `${unvisited} units untouched`,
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
              ? `g = ${pr.g} is a primitive root mod ${pr.p}`
              : `g = ${pr.g} is not primitive (d = ${cyc.order} < ${pr.p - 1})`,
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
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      QUICK_PRIM_PILLS.map((idxVal) => {
        const item = PRIM_ROOT_PRESETS[idxVal];
        return {
          id: `prim-preset-${idxVal}`,
          label: `g=${item.g} mod ${item.p}`,
          active: pIdx === idxVal,
          tone: item.note === 'primitive root' ? 'green' : 'violet',
          onClick: () => setParam?.(idxVal),
        };
      }),
      registerRegion,
      { pillW: 92, gap: 8, fontSize: 12, seedBase: 28010 },
    );

    const n = pr.p - 1;
    const stage = computeStageBox(layout, {
      topY: pillBot + 42,
      bottomPad: 22,
      sidePad: 24,
      centerShiftX: 4,
      centerShiftY: 10,
    });
    const cx = stage.cx;
    const cy = stage.cy;
    const R = Math.min(stage.w * 0.36, stage.h * 0.36, 134);

    const orderIndex = new Map<number, number>();
    cyc.powers.forEach((val, idx) => orderIndex.set(val, idx));

    const nodeXY = (residue: number): [number, number] =>
      circleOrbitPoint(cx, cy, R, residue - 1, n);

    const titleY = Math.max(pillBot + 16, cy - R - (R < 85 ? 40 : 50));
    handLabel(ctx, `(ℤ/${pr.p}ℤ)×  with  g = ${pr.g}   (order d = ${cyc.order})`, cx, titleY, {
      size: R < 85 ? 14 : 18,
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
      const pad = R < 85 ? 13 : 17;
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

    const wheelNodes: WheelNodeSpec[] = [];
    for (let r = 1; r <= n; r++) {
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

      wheelNodes.push({
        id: `prim-node-${r}`,
        slot: r - 1,
        label: `${r}`,
        outerLabel: stepIdx >= 1 && revealed && kIdx !== undefined ? `g${toSup(kIdx)}` : undefined,
        fill,
        stroke,
        labelColor: isUnvisitedHighlight ? pal.red : pal.ink,
        outerColor: kIdx === 0 ? pal.gold : orbitColor,
        lw: r === 1 || r === pr.g ? 2.6 : 1.7,
        alpha: dim ? 0.24 : 1,
      });
    }

    drawModularWheel(ctx, pal, wheelNodes, registerRegion, {
      cx,
      cy,
      radius: R,
      slotCount: n,
      nodeRadius: R < 85 ? 11.5 : 15.5,
      fontSize: R < 85 ? 12 : 16,
      outerFontSize: R < 85 ? 10 : 12,
      outerOffset: R < 85 ? 18 : 25,
      ringStroke: hoverTag === 'units' ? pal.blue : pal.ghost,
      ringLw: hoverTag === 'units' ? 2.4 : 1.4,
      ringDash: [5, 5],
      seedBase: 28100,
    });

    if (stepIdx >= 2) {
      handLabel(ctx, cyc.isPrimitiveRoot ? `Full cycle` : `Subgroup`, cx, cy - 10, {
        size: 17,
        color: cyc.isPrimitiveRoot ? pal.green : pal.red,
        halo: pal.halo,
      });
      handLabel(ctx, `d = ${cyc.order} ∣ ${n}`, cx, cy + 12, {
        size: 16,
        color: pal.ink,
        halo: pal.halo,
      });
    }

    const phiCount = pr.p === 13 ? 4 : pr.p === 11 ? 4 : 2;
    const summary: SummaryLine[] = [
      { text: `Prime p = ${pr.p},  |(ℤ/${pr.p}ℤ)×| = ${n}`, color: pal.blue, size: 19, tag: 'units' },
      { text: `Base g = ${pr.g},  ord${toSub(pr.p)}(${pr.g}) = ${cyc.order}`, color: orbitColor, size: 19, tag: 'order' },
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
        text: cyc.isPrimitiveRoot ? `✓ g = ${pr.g} generates all of (ℤ/${pr.p}ℤ)×` : `✗ Proper subgroup ⟨${pr.g}⟩ of size ${cyc.order}`,
        color: cyc.isPrimitiveRoot ? pal.green : pal.red,
        size: 18,
        tag: 'verdict',
        highlight: stepIdx === 3 ? (cyc.isPrimitiveRoot ? pal.green : pal.red) : undefined,
      },
    ];

    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'PRIMITIVE ROOT CYCLE', summary, hoverTag, 28900);
  },
};
