import { clamp, easeOutCubic } from '../../engine/math/core';
import { gcd, mod } from '../../engine/math/numberTheory';
import {
  circleOrbitPoint,
  computeStageBox,
  drawModularWheel,
  drawPillBar,
  type WheelNodeSpec,
} from '../../engine/canvasUi';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughLine,
  roughPolygon,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 4: Thm 4.5: Linear Congruence Criterion & Exact Solution Count
// =========================================================================
interface LinearCongCase {
  a: number;
  b: number;
  m: number;
  pill: string;
}

const CASES: readonly LinearCongCase[] = [
  { a: 4, b: 8, m: 12, pill: '4x≡8 (12)' },
  { a: 4, b: 6, m: 12, pill: '4x≡6 FAIL' },
  { a: 6, b: 3, m: 9, pill: '6x≡3 (9)' },
  { a: 5, b: 7, m: 12, pill: '5x≡7 (12)' },
  { a: 3, b: 6, m: 12, pill: '3x≡6 (12)' },
];

function solveLinearCase(c: LinearCongCase) {
  const d = gcd(c.a, c.m);
  const solvable = mod(c.b, d) === 0;
  const mRed = c.m / d;
  const aRed = c.a / d;
  const bRed = solvable ? c.b / d : 0;
  let x0 = -1;
  if (solvable) {
    for (let x = 0; x < mRed; x++) {
      if (mod(aRed * x - bRed, mRed) === 0) {
        x0 = x;
        break;
      }
    }
  }
  const solutions: number[] = [];
  if (solvable && x0 >= 0) {
    for (let k = 0; k < d; k++) {
      solutions.push(x0 + k * mRed);
    }
  }
  const imageSet = new Set<number>();
  for (let x = 0; x < c.m; x++) {
    imageSet.add(mod(c.a * x, c.m));
  }
  return { d, solvable, mRed, aRed, bRed, x0, solutions, imageSet };
}

export const linearCongruenceWheelProof: ProofModule = {
  id: 'linear-congruence-wheel',
  chapter: 4,
  badge: 'Thm 4.5',
  title: 'Linear Congruence Wheel (ax ≡ b)',
  stage: 'Thm',
  hint: 'Pick preset or click any residue node',
  slider: {
    label: 'Congruence preset',
    min: 0,
    max: CASES.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => {
      const c = CASES[clamp(Math.round(v), 0, CASES.length - 1)];
      const d = gcd(c.a, c.m);
      return `${c.a}x ≡ ${c.b} (mod ${c.m}) · d = ${d}`;
    },
  },
  defaultExtra: { probe: -1 },
  steps: [
    {
      label: '1 · Image Subgroup dℤ/mℤ & Solvability',
      duration: 2400,
      chips: (param) => {
        const c = CASES[clamp(Math.round(param), 0, CASES.length - 1)];
        const sol = solveLinearCase(c);
        return [
          { text: `d = gcd(${c.a}, ${c.m}) = ${sol.d}`, tag: 'dioph', tone: 'blue' },
          sol.solvable
            ? { text: `${sol.d} | ${c.b} ⇒ solvable`, tag: 'dioph', tone: 'green' }
            : { text: `${sol.d} ∤ ${c.b} ⇒ 0 solutions`, tag: 'dioph', tone: 'red' },
        ];
      },
    },
    {
      label: '2 · Reduce Mod m/d & Base Root x₀',
      duration: 2400,
      chips: (param) => {
        const c = CASES[clamp(Math.round(param), 0, CASES.length - 1)];
        const sol = solveLinearCase(c);
        return sol.solvable
          ? [
              { text: `${sol.aRed}x ≡ ${sol.bRed} (mod ${sol.mRed})`, tag: 'bezout', tone: 'gold' },
              { text: `Unique base x₀ = ${sol.x0} (mod ${sol.mRed})`, tag: 'bezout', tone: 'green' },
            ]
          : [{ text: `b = ${c.b} misses image {0, ${sol.d}, ...}`, tag: 'bezout', tone: 'red' }];
      },
    },
    {
      label: '3 · Exact d Equally Spaced Lifts',
      duration: 2600,
      isResult: true,
      chips: (param) => {
        const c = CASES[clamp(Math.round(param), 0, CASES.length - 1)];
        const sol = solveLinearCase(c);
        return sol.solvable
          ? [
              { text: `x ≡ ${sol.x0} + k·${sol.mRed} (k = 0..${sol.d - 1})`, tag: 'lifts', tone: 'violet' },
              { text: `${sol.d} solutions · □`, tag: 'lifts', tone: 'green' },
            ]
          : [
              { text: `No integer lift exists`, tag: 'lifts', tone: 'red' },
              { text: `0 solutions · □`, tag: 'lifts', tone: 'red' },
            ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const idx = clamp(Math.round(param), 0, CASES.length - 1);
    const c = CASES[idx];
    const sol = solveLinearCase(c);
    const prog = easeOutCubic(t);
    const probe = typeof extra.probe === 'number' && extra.probe >= 0 && extra.probe < c.m ? extra.probe : -1;

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      CASES.map((cs, k) => ({
        id: `lc-preset-${k}`,
        label: cs.pill,
        active: idx === k,
        tone: k === 1 ? 'red' : 'blue',
        onClick: () => {
          setParam?.(k);
          setExtra?.('probe', -1);
        },
      })),
      registerRegion,
      { pillW: 84, gap: 6, fontSize: 11, seedBase: 41010 }
    );

    const footerH = 74;
    const stage = computeStageBox(layout, {
      topY: pillBot + 16,
      bottomPad: footerH + 18,
      sidePad: 22,
    });

    const wheelR = clamp(Math.min(stage.w * 0.36, stage.h * 0.38), 64, 126);
    const cx = stage.cx;
    const cy = stage.cy;
    const nodeR = clamp(wheelR * 0.145, 9, 15);
    const solSet = new Set(sol.solutions);
    const targetRes = mod(c.b, c.m);

    // Inscribed d-gon connecting lifts in Step 2 (if d >= 2 and solvable)
    if (stepIdx >= 2 && sol.solvable && sol.solutions.length >= 2) {
      const pts: Array<[number, number]> = sol.solutions.map((s) =>
        circleOrbitPoint(cx, cy, wheelR, s, c.m)
      );
      if (pts.length >= 3) {
        roughPolygon(ctx, pts, {
          fill: pal.violetSoft,
          stroke: hoverTag === 'lifts' ? pal.gold : pal.violet,
          lw: hoverTag === 'lifts' ? 3 : 2.2,
          alpha: 0.78 * prog,
          seed: 41200,
        });
      } else {
        roughLine(ctx, pts[0][0], pts[0][1], pts[1][0], pts[1][1], {
          stroke: pal.violet,
          lw: 2.6,
          alpha: prog,
          seed: 41210,
        });
      }
    }

    // Arrow from x0 to target b (or from clicked probe r to a*r mod m)
    if (probe >= 0) {
      const img = mod(c.a * probe, c.m);
      const [px, py] = circleOrbitPoint(cx, cy, wheelR - nodeR - 4, probe, c.m);
      const [ix, iy] = circleOrbitPoint(cx, cy, wheelR - nodeR - 4, img, c.m);
      if (probe !== img) {
        roughArrow(ctx, px, py, ix, iy, {
          stroke: img === targetRes ? pal.green : pal.gold,
          lw: 2.4,
          headSize: 9,
          seed: 41310 + probe,
        });
      }
    } else if (stepIdx === 1 && sol.solvable && sol.x0 >= 0) {
      const [sx, sy] = circleOrbitPoint(cx, cy, wheelR - nodeR - 5, sol.x0, c.m);
      const [tx, ty] = circleOrbitPoint(cx, cy, wheelR - nodeR - 5, targetRes, c.m);
      if (sol.x0 !== targetRes) {
        roughArrow(
          ctx,
          sx,
          sy,
          sx + (tx - sx) * prog,
          sy + (ty - sy) * prog,
          {
            stroke: pal.green,
            lw: 2.5,
            headSize: 9,
            seed: 41350,
          }
        );
      }
    }

    // Build wheel nodes
    const nodes: WheelNodeSpec[] = [];
    for (let r = 0; r < c.m; r++) {
      const inImage = sol.imageSet.has(r);
      const isTarget = r === targetRes;
      const isBase = sol.solvable && r === sol.x0;
      const isLift = sol.solvable && solSet.has(r);
      const isProbe = r === probe;

      let tone: WheelNodeSpec['tone'] = 'muted';
      let lw = 1.4;
      let outerLabel: string | undefined;
      let struckOut = false;

      if (isProbe) {
        tone = 'gold';
        lw = 2.8;
        outerLabel = `→${mod(c.a * r, c.m)}`;
      } else if (stepIdx >= 2 && isLift) {
        tone = isBase ? 'green' : 'violet';
        lw = 2.6;
        outerLabel = isBase ? 'x₀' : `+${Math.round((r - sol.x0) / sol.mRed)}·${sol.mRed}`;
      } else if (stepIdx >= 1 && isBase) {
        tone = 'green';
        lw = 2.8;
        outerLabel = 'x₀';
      } else if (isTarget && !sol.solvable) {
        tone = 'red';
        lw = 2.6;
        struckOut = true;
        outerLabel = 'b∉Im';
      } else if (isTarget) {
        tone = 'gold';
        lw = 2.4;
        outerLabel = 'b';
      } else if (inImage) {
        tone = 'blue';
        lw = 1.9;
      }

      nodes.push({
        id: `lc-node-${r}`,
        slot: r,
        label: `${r}`,
        outerLabel,
        tone,
        lw,
        struckOut,
        hoverTag: isLift ? 'lifts' : inImage ? 'dioph' : undefined,
        onClick: () => setExtra?.('probe', probe === r ? -1 : r),
      });
    }

    drawModularWheel(ctx, pal, nodes, registerRegion, {
      cx,
      cy,
      radius: wheelR,
      slotCount: c.m,
      nodeRadius: nodeR,
      fontSize: nodeR >= 12 ? 13 : 11,
      outerFontSize: 11,
      outerOffset: nodeR + 13,
      seedBase: 41400,
    });

    // Center badge inside wheel
    handLabel(ctx, `ℤ/${c.m}ℤ`, cx, cy - 12, { size: 17, color: pal.ink });
    handLabel(
      ctx,
      sol.solvable ? `d = ${sol.d} | ${c.b}` : `d = ${sol.d} ∤ ${c.b}`,
      cx,
      cy + 10,
      { size: 14, color: sol.solvable ? pal.green : pal.red }
    );

    // Bottom explanation strip
    const boxX = layout.leftX + 16;
    const boxW = layout.leftW - 32;
    const boxY = stage.bottom + 8;
    roughRoundRect(ctx, boxX, boxY, boxW, footerH - 4, 11, {
      fill: pal.cardBg,
      stroke: sol.solvable ? (stepIdx === 2 ? pal.violet : pal.blue) : pal.red,
      lw: 1.6,
      seed: 41600,
    });

    if (probe >= 0) {
      const img = mod(c.a * probe, c.m);
      handLabel(
        ctx,
        `Probe x = ${probe}:  ${c.a}·${probe} = ${c.a * probe} ≡ ${img} (mod ${c.m})  ${img === targetRes ? '✓ HIT!' : `≠ ${targetRes}`}`,
        layout.leftCx,
        boxY + 24,
        { size: 14, color: img === targetRes ? pal.green : pal.gold }
      );
      handLabel(
        ctx,
        `Click the same node again to clear probe · Blue nodes = multiples of d = ${sol.d}`,
        layout.leftCx,
        boxY + 48,
        { size: 12, color: pal.muted }
      );
    } else if (!sol.solvable) {
      handLabel(
        ctx,
        `Image of x ↦ ${c.a}x mod ${c.m} is {${[...sol.imageSet].sort((u, v) => u - v).join(', ')}} (multiples of d = ${sol.d})`,
        layout.leftCx,
        boxY + 24,
        { size: 13, color: pal.blue }
      );
      handLabel(
        ctx,
        `Target b = ${c.b} is NOT divisible by d = ${sol.d} ⇒ no lift can hit b`,
        layout.leftCx,
        boxY + 48,
        { size: 13, color: pal.red }
      );
    } else if (stepIdx === 0) {
      handLabel(
        ctx,
        `${c.a}x + ${c.m}y = ${c.b}: image hits multiples of d = ${sol.d}, and ${sol.d} | ${c.b}`,
        layout.leftCx,
        boxY + 24,
        { size: 14, color: pal.blue }
      );
      handLabel(
        ctx,
        `Blue nodes on the wheel show the ${sol.mRed} reachable residues in dℤ/${c.m}ℤ`,
        layout.leftCx,
        boxY + 48,
        { size: 12, color: pal.muted }
      );
    } else if (stepIdx === 1) {
      handLabel(
        ctx,
        `Divide by d = ${sol.d}:  ${sol.aRed}x ≡ ${sol.bRed} (mod ${sol.mRed})  with gcd(${sol.aRed}, ${sol.mRed}) = 1`,
        layout.leftCx,
        boxY + 24,
        { size: 14, color: pal.gold }
      );
      handLabel(
        ctx,
        `Bézout inverse gives the unique base solution x₀ ≡ ${sol.x0} (mod ${sol.mRed})`,
        layout.leftCx,
        boxY + 48,
        { size: 13, color: pal.green }
      );
    } else {
      handLabel(
        ctx,
        `Add k·(m/d) = k·${sol.mRed} for k = 0..${sol.d - 1}:  x ≡ ${sol.solutions.join(', ')} (mod ${c.m})`,
        layout.leftCx,
        boxY + 24,
        { size: 14, color: pal.violet }
      );
      handLabel(
        ctx,
        `The ${sol.d} lifts form a regular spacing of step ${sol.mRed} around ℤ/${c.m}ℤ`,
        layout.leftCx,
        boxY + 48,
        { size: 12, color: pal.muted }
      );
    }

    const summary: SummaryLine[] = [
      { text: `${c.a}x ≡ ${c.b} (mod ${c.m})`, color: pal.blue, size: 17, tag: 'dioph' },
      {
        text: `d = gcd(${c.a}, ${c.m}) = ${sol.d}`,
        color: pal.ink,
        size: 16,
        tag: 'dioph',
      },
      {
        text: sol.solvable ? `Criterion: ${sol.d} | ${c.b} ✓` : `Criterion: ${sol.d} ∤ ${c.b} ✗`,
        color: sol.solvable ? pal.green : pal.red,
        size: 16,
        tag: 'dioph',
      },
      {
        text: sol.solvable
          ? `Reduced: ${sol.aRed}x ≡ ${sol.bRed} (mod ${sol.mRed})`
          : `No reduced congruence`,
        color: pal.gold,
        size: 15,
        divider: true,
        tag: 'bezout',
      },
      {
        text: sol.solvable ? `Base root: x₀ = ${sol.x0} (mod ${sol.mRed})` : `Target outside dℤ/${c.m}ℤ`,
        color: sol.solvable ? pal.green : pal.red,
        size: 15,
        tag: 'bezout',
      },
      {
        text: sol.solvable
          ? `Lifts (${sol.d}): {${sol.solutions.join(', ')}}`
          : `Exact count: 0 solutions`,
        color: sol.solvable ? pal.violet : pal.red,
        size: 16,
        divider: true,
        tag: 'lifts',
        highlight: stepIdx === 2 ? (sol.solvable ? pal.green : pal.red) : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'LINEAR CONGRUENCE LIFTS',
      summary,
      hoverTag,
      41900
    );
  },
};
