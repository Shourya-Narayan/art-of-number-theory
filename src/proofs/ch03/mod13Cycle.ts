import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeAlternatingBlockMod13, computeMod13Cycle } from '../../engine/math/models/ch03';
import {
  circleOrbitPoint,
  computeStageBox,
  drawModularWheel,
  drawPillBar,
} from '../../engine/canvasUi';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCircle,
  roughCurvedArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 3: Thm 3.8 (Fig 3.1): Cycle of 10^k mod 13 (1001 = 7·11·13)
// =========================================================================
const SAMPLE_NUMS = [143026, 202618, 123456, 711139, 314159, 650013];

const MOD13_PRESETS: Array<{ idx: number; label: string }> = [
  { idx: 0, label: '143,026 (13 | N)' },
  { idx: 2, label: '123,456' },
  { idx: 3, label: '711,139 (1001)' },
  { idx: 5, label: '650,013 (13 | N)' },
];

const SUP_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const supNum = (n: number): string =>
  String(n)
    .split('')
    .map((ch) => SUP_DIGITS[Number(ch)] ?? ch)
    .join('');
const fmtSigned = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : `${n}`);

export const mod13CycleProof: ProofModule = {
  id: 'mod13-cycle',
  chapter: 3,
  badge: 'Thm 3.8',
  title: 'Cycle of 10ᵏ mod 13',
  stage: 'Thm',
  hint: 'Switch N = A·10³ + B or click any clock node 0..12 to trace ×10 mod 13',
  slider: {
    label: 'Test N',
    min: 0,
    max: SAMPLE_NUMS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => {
      const N = SAMPLE_NUMS[clamp(Math.round(v), 0, SAMPLE_NUMS.length - 1)];
      return `N = ${N.toLocaleString('en-US')}`;
    },
  },
  defaultExtra: { focusRes: -1 },
  steps: [
    {
      label: '1 · 13-Clock',
      duration: 2300,
      chips: () => [
        { text: `Z/13Z residues`, tag: 'wheel', tone: 'ink' },
        { text: `10⁰ ≡ 1 (mod 13)`, tag: 'orbit', tone: 'blue' },
      ],
    },
    {
      label: '2 · ×10 Period-6 Orbit',
      duration: 2600,
      chips: () => [
        { text: `1 → 10 → 9 → 12 → 3 → 4 → 1`, tag: 'orbit', tone: 'blue' },
        { text: `ord₁₃(10) = 6`, tag: 'orbit', tone: 'violet' },
      ],
    },
    {
      label: '3 · Antipode 10³ ≡ −1',
      duration: 2600,
      chips: () => [
        { text: `10³ = 1000 ≡ −1 (mod 13)`, tag: 'anti', tone: 'red' },
        { text: `1001 = 7 · 11 · 13`, tag: 'anti', tone: 'gold' },
      ],
    },
    {
      label: '4 · Block Rule B − A',
      duration: 2800,
      isResult: true,
      chips: (idx) => {
        const N = SAMPLE_NUMS[clamp(Math.round(idx), 0, SAMPLE_NUMS.length - 1)];
        const blk = computeAlternatingBlockMod13(N);
        return [
          { text: `N ≡ ${blk.B} − ${blk.A} = ${fmtSigned(blk.diff)}`, tag: 'block', tone: 'violet' },
          {
            text: blk.divisible ? `13 | ${N} ✓` : `${N} ≡ ${blk.rem} (mod 13)`,
            tag: 'block',
            tone: blk.divisible ? 'green' : 'red',
          },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const pairIdx = clamp(Math.round(param), 0, SAMPLE_NUMS.length - 1);
    const N = SAMPLE_NUMS[pairIdx];
    const cycle = computeMod13Cycle();
    const blk = computeAlternatingBlockMod13(N);
    const p = easeOutCubic(t);

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      MOD13_PRESETS.map((pr) => ({
        id: `mod13-preset-${pr.idx}`,
        label: pr.label,
        active: pairIdx === pr.idx,
        tone: 'blue' as const,
        onClick: () => setParam?.(pr.idx),
      })),
      registerRegion,
      { y: layout.safeTop + 2, pillW: 106, pillH: 24, gap: 7, fontSize: 11.5, seedBase: 5010 }
    );

    const hoverRes = hoverTag?.startsWith('res-') ? Number(hoverTag.slice(4)) : -1;
    const pinnedRes = extra?.focusRes ?? -1;
    const activeRes = hoverRes >= 0 ? hoverRes : pinnedRes;

    const stage = computeStageBox(layout, {
      topY: pillBot + 12,
      bottomPad: 24,
      centerShiftY: stepIdx >= 3 ? -16 : 4,
    });
    const cx = stage.cx;
    const cy = stage.cy;
    const R = Math.min(layout.leftW * 0.32, layout.safeH * 0.31, 134);

    // Outer wheel circle
    roughCircle(ctx, cx, cy, R, {
      stroke: hoverTag === 'wheel' ? pal.accent : pal.ghost,
      lw: hoverTag === 'wheel' ? 2.8 : 1.8,
      dash: [5, 5],
      seed: 5100,
    });

    const pos = (r: number): [number, number] => circleOrbitPoint(cx, cy, R, r, 13);

    const orbitSet = new Set(cycle.map((c) => c.rem));

    // Step 1+: Directed arrows for 10^k -> 10^{k+1}
    if (stepIdx >= 1) {
      const totalEdges = 6;
      const edgeProg = stepIdx === 1 ? p * totalEdges : totalEdges;
      const orbitSpot = hoverTag === 'orbit';

      for (let k = 0; k < totalEdges; k++) {
        const localP = clamp(edgeProg - k, 0, 1);
        if (localP <= 0.01) continue;
        const r1 = cycle[k].rem;
        const r2 = cycle[(k + 1) % 6].rem;
        const [x1, y1] = pos(r1);
        const [x2, y2] = pos(r2);
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const cpx = mx * 0.78 + cx * 0.22;
        const cpy = my * 0.78 + cy * 0.22;
        const isEdgeActive = activeRes === r1;

        roughCurvedArrow(ctx, x1, y1, cpx, cpy, x2, y2, {
          stroke: isEdgeActive ? pal.gold : k < 3 ? pal.blue : pal.violet,
          lw: isEdgeActive || orbitSpot ? 3.2 : 2.1,
          progress: easeOutCubic(localP),
          headSize: 8,
          alpha:
            activeRes >= 0
              ? isEdgeActive
                ? 1
                : 0.25
              : hoverTag && !hoverTag.startsWith('mod13-') && hoverTag !== 'orbit' && hoverTag !== 'anti'
              ? 0.3
              : 0.92,
          seed: 5300 + k * 41,
        });
      }
    }

    // Step 2+: Antipodal negation pairs (1 <-> 12, 10 <-> 3, 9 <-> 4)
    if (stepIdx >= 2) {
      const antiSpot = hoverTag === 'anti';
      const antiPairs: Array<[number, number]> = [
        [1, 12],
        [10, 3],
        [9, 4],
      ];
      antiPairs.forEach(([u, v], idx) => {
        const [x1, y1] = pos(u);
        const [x2, y2] = pos(v);
        const pairFocus = activeRes === u || activeRes === v;
        roughLine(ctx, x1, y1, x2, y2, {
          stroke: idx === 0 ? pal.red : pal.gold,
          lw: antiSpot || pairFocus ? 3.2 : idx === 0 ? 2.5 : 1.7,
          dash: [6, 4],
          alpha: (stepIdx === 2 ? p : 1) * (hoverTag && !antiSpot && activeRes < 0 ? 0.28 : 0.9),
          seed: 5500 + idx * 33,
        });
      });
      handLabel(ctx, `×10³ ≡ −1`, cx, cy, {
        size: 19,
        color: pal.red,
        halo: pal.halo,
        alpha: stepIdx === 2 ? p : 1,
      });
    }

    // Draw all 13 residue nodes with click/hover inspection
    const wheelNodes = Array.from({ length: 13 }, (_, r) => {
      const inOrbit = orbitSet.has(r);
      const isOne = r === 1;
      const isNegOne = r === 12;
      const isAct = activeRes === r;
      const fill = isAct
        ? pal.gold
        : isOne
        ? pal.green
        : isNegOne && stepIdx >= 2
        ? pal.red
        : inOrbit && stepIdx >= 1
        ? pal.blue
        : pal.ghost;
      const entry = cycle.find((c) => c.rem === r);
      const outerLabel = entry && stepIdx >= 1 && r === 12 ? `12 (−1)` : `${r}`;
      return {
        id: `res-${r}`,
        slot: r,
        fill,
        stroke: pal.bg,
        radius: isAct ? 8 : inOrbit ? 6.5 : 4.2,
        lw: isAct ? 2.4 : 1.8,
        hitRadius: 14,
        outerLabel,
        outerColor: isAct ? pal.gold : isNegOne && stepIdx >= 2 ? pal.red : inOrbit ? pal.ink : pal.muted,
        hoverTag: `res-${r}`,
        onClick: () => setExtra?.('focusRes', pinnedRes === r ? -1 : r),
      };
    });
    drawModularWheel(ctx, pal, wheelNodes, registerRegion, {
      cx,
      cy,
      radius: R,
      slotCount: 13,
      nodeStyle: 'dot',
      showRing: false,
      outerOffset: 23,
      outerFontSize: activeRes >= 0 || orbitSet.size > 0 ? 15.5 : 14,
      seedBase: 5600,
    });

    // Active residue readout bar or Step 3 Alternating 3-digit block check across 7, 11, 13
    if (activeRes >= 0) {
      const entry = cycle.find((c) => c.rem === activeRes);
      const nextR = (activeRes * 10) % 13;
      const oppR = (13 - activeRes) % 13;
      const infoLine = entry
        ? `Residue ${activeRes} ≡ 10${supNum(entry.k)} (mod 13) · ×10 → ${nextR} · antipode (−) = ${oppR}`
        : `Residue ${activeRes}: ×10 ≡ ${nextR}, −${activeRes} ≡ ${oppR} (mod 13) · outside powers of 10`;
      handLabel(ctx, infoLine, cx, cy + R + 34, {
        size: 13,
        color: pal.gold,
        halo: pal.halo,
      });
    }

    if (stepIdx >= 3) {
      const barY = Math.min(layout.safeBot - 38, cy + R + 60);
      const boxW = 104;
      const boxH = 34;
      const gap = 34;
      const xA = cx - boxW - gap / 2;
      const xB = cx + gap / 2;
      const blockSpot = hoverTag === 'block';

      roughRoundRect(ctx, xA, barY - boxH / 2, boxW, boxH, 8, {
        fill: pal.redSoft,
        stroke: pal.red,
        lw: blockSpot ? 3 : 2,
        alpha: p,
        seed: 5700,
      });
      handLabel(ctx, `− A = ${blk.A}`, xA + boxW / 2, barY, {
        size: 18.5,
        color: pal.red,
        alpha: p,
      });

      roughRoundRect(ctx, xB, barY - boxH / 2, boxW, boxH, 8, {
        fill: pal.greenSoft,
        stroke: pal.green,
        lw: blockSpot ? 3 : 2,
        alpha: p,
        seed: 5720,
      });
      handLabel(ctx, `+ B = ${String(blk.B).padStart(3, '0')}`, xB + boxW / 2, barY, {
        size: 18.5,
        color: pal.green,
        alpha: p,
      });

      roughArrow(ctx, xA + boxW + 4, barY, xB - 4, barY, {
        stroke: pal.muted,
        lw: 1.8,
        headSize: 7,
        alpha: p,
        seed: 5740,
      });

      const d7 = ((blk.diff % 7) + 7) % 7 === 0 ? '✓' : '×';
      const d11 = ((blk.diff % 11) + 11) % 11 === 0 ? '✓' : '×';
      const d13 = blk.divisible ? '✓' : '×';
      handLabel(ctx, `1001 Test on B − A = ${fmtSigned(blk.diff)}:  7 ${d7} · 11 ${d11} · 13 ${d13}`, cx, barY + 26, {
        size: 12.5,
        color: pal.muted,
        alpha: p,
      });
    }

    const summary: SummaryLine[] = [
      { text: `10⁰ ≡ 1,  10¹ ≡ 10,  10² ≡ 9`, color: pal.blue, size: 17, tag: 'orbit' },
      { text: `10³ ≡ −1,  10⁴ ≡ −10,  10⁵ ≡ −9`, color: pal.violet, size: 16.5, tag: 'orbit' },
      {
        text: `1001 = 7 · 11 · 13`,
        color: pal.gold,
        divider: true,
        tag: 'anti',
        highlight: stepIdx === 2 ? pal.gold : undefined,
      },
      { text: `N = ${blk.A}·10³ + ${blk.B}`, color: pal.ink, size: 18, tag: 'block' },
      { text: `≡ ${blk.B} − ${blk.A} = ${fmtSigned(blk.diff)}`, color: pal.violet, tag: 'block' },
      {
        text: blk.divisible ? `≡ 0 (mod 13) ⇒ 13 | N` : `≡ ${blk.rem} ≠ 0 (mod 13)`,
        color: blk.divisible ? pal.green : pal.red,
        divider: true,
        tag: 'block',
        highlight: stepIdx === 3 ? (blk.divisible ? pal.green : pal.red) : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      '10ᵏ MOD 13 & 1001',
      summary,
      hoverTag,
      5900
    );
  },
};
