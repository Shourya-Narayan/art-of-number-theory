import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeAlternatingBlockMod13, computeMod13Cycle } from '../../engine/math/models/ch03';
import {
  dotPoint,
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

export const mod13CycleProof: ProofModule = {
  id: 'mod13-cycle',
  chapter: 3,
  badge: 'Thm 3.8',
  title: 'Cycle of 10^k mod 13',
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
          { text: `N ≡ ${blk.B} − ${blk.A} = ${blk.diff}`, tag: 'block', tone: 'violet' },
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

    // Preset pills above clock
    const pillW = 106;
    const pillH = 24;
    const rowW = MOD13_PRESETS.length * pillW + (MOD13_PRESETS.length - 1) * 7;
    const pxStart = layout.leftCx - rowW / 2;
    const presetY = layout.safeTop + 2;
    MOD13_PRESETS.forEach((pr, idx) => {
      const bx = pxStart + idx * (pillW + 7);
      const isCur = pairIdx === pr.idx;
      roughRoundRect(ctx, bx, presetY, pillW, pillH, 8, {
        fill: isCur ? pal.blueSoft : pal.cardBg,
        stroke: isCur ? pal.blue : pal.cardBorder,
        lw: isCur ? 2 : 1.2,
        seed: 5010 + idx * 17,
      });
      handLabel(ctx, pr.label, bx + pillW / 2, presetY + pillH / 2, {
        size: 11.5,
        color: isCur ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `mod13-preset-${pr.idx}`,
        x: bx,
        y: presetY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setParam?.(pr.idx),
      });
    });

    const hoverRes = hoverTag?.startsWith('res-') ? Number(hoverTag.slice(4)) : -1;
    const pinnedRes = extra?.focusRes ?? -1;
    const activeRes = hoverRes >= 0 ? hoverRes : pinnedRes;

    const cx = layout.leftCx;
    const cy = layout.leftCy - (stepIdx >= 3 ? 16 : -4);
    const R = Math.min(layout.leftW * 0.32, layout.safeH * 0.31, 134);

    // Outer wheel circle
    roughCircle(ctx, cx, cy, R, {
      stroke: hoverTag === 'wheel' ? pal.accent : pal.ghost,
      lw: hoverTag === 'wheel' ? 2.8 : 1.8,
      dash: [5, 5],
      seed: 5100,
    });

    const pos = (r: number): [number, number] => {
      const ang = -Math.PI / 2 + (r / 13) * Math.PI * 2;
      return [cx + Math.cos(ang) * R, cy + Math.sin(ang) * R];
    };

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
    for (let r = 0; r < 13; r++) {
      const [px, py] = pos(r);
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
      dotPoint(ctx, px, py, isAct ? 8 : inOrbit ? 6.5 : 4.2, fill, pal.bg, isAct ? 2.4 : 1.8);

      const ang = -Math.PI / 2 + (r / 13) * Math.PI * 2;
      const lx = cx + Math.cos(ang) * (R + 23);
      const ly = cy + Math.sin(ang) * (R + 23);
      const entry = cycle.find((c) => c.rem === r);
      const txt = entry && stepIdx >= 1 && r === 12 ? `12 (−1)` : `${r}`;
      handLabel(ctx, txt, lx, ly, {
        size: isAct || inOrbit ? 17.5 : 14,
        color: isAct ? pal.gold : isNegOne && stepIdx >= 2 ? pal.red : inOrbit ? pal.ink : pal.muted,
        halo: pal.halo,
      });

      registerRegion({
        id: `res-${r}`,
        x: px - 14,
        y: py - 14,
        w: 28,
        h: 28,
        cursor: 'pointer',
        onClick: () => setExtra?.('focusRes', pinnedRes === r ? -1 : r),
      });
    }

    // Active residue readout bar or Step 3 Alternating 3-digit block check across 7, 11, 13
    if (activeRes >= 0) {
      const entry = cycle.find((c) => c.rem === activeRes);
      const nextR = (activeRes * 10) % 13;
      const oppR = (13 - activeRes) % 13;
      const infoLine = entry
        ? `Residue ${activeRes} ≡ 10^${entry.k} (mod 13) · ×10 → ${nextR} · antipode (−) = ${oppR}`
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
      handLabel(ctx, `1001 Test on B−A = ${blk.diff}:  7 ${d7} · 11 ${d11} · 13 ${d13}`, cx, barY + 26, {
        size: 12.5,
        color: pal.muted,
        alpha: p,
      });
    }

    const summary: SummaryLine[] = [
      { text: `10⁰≡1, 10¹≡10, 10²≡9`, color: pal.blue, size: 18, tag: 'orbit' },
      { text: `10³≡−1, 10⁴≡−10, 10⁵≡−9`, color: pal.violet, size: 18, tag: 'orbit' },
      {
        text: `1001 = 7 · 11 · 13`,
        color: pal.gold,
        divider: true,
        tag: 'anti',
        highlight: stepIdx === 2 ? pal.gold : undefined,
      },
      { text: `N = ${blk.A}·10³ + ${blk.B}`, color: pal.ink, size: 18, tag: 'block' },
      { text: `≡ ${blk.B} − ${blk.A} = ${blk.diff}`, color: pal.violet, tag: 'block' },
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
      '10^k MOD 13 & 1001',
      summary,
      hoverTag,
      5900
    );
  },
};
