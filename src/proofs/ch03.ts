import {
  clamp,
  computeAlternatingBlockMod13,
  computeJosephusCircle,
  computeMod13Cycle,
  easeOutCubic,
} from '../engine/mathUtils';
import {
  dotPoint,
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCircle,
  roughCurvedArrow,
  roughLine,
  roughRoundRect,
} from '../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../types/proof';

// =========================================================================
// 4. Ch. 3: Thm 3.5: Cycle of 10^k mod 13 (1001 = 7·11·13)
// =========================================================================
const SAMPLE_NUMS = [143026, 202618, 123456, 711139, 314159, 650013];

export const mod13CycleProof: ProofModule = {
  id: 'mod13-cycle',
  chapter: 3,
  badge: 'Thm 3.8',
  title: 'Cycle of 10^k mod 13',
  stage: 'Thm',
  hint: 'Switch test integer N = A·10³ + B',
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
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const N = SAMPLE_NUMS[clamp(Math.round(param), 0, SAMPLE_NUMS.length - 1)];
    const cycle = computeMod13Cycle();
    const blk = computeAlternatingBlockMod13(N);
    const p = easeOutCubic(t);

    const cx = layout.leftCx;
    const cy = layout.leftCy - (stepIdx >= 3 ? 28 : 4);
    const R = Math.min(layout.leftW * 0.34, layout.safeH * 0.35, 148);

    // Outer wheel circle
    roughCircle(ctx, cx, cy, R, {
      stroke: hoverTag === 'wheel' ? pal.accent : pal.ghost,
      lw: hoverTag === 'wheel' ? 2.8 : 1.8,
      dash: [5, 5],
      seed: 5100,
    });

    // Positions for residues 0..12 around the clock
    const pos = (r: number): [number, number] => {
      const ang = -Math.PI / 2 + (r / 13) * Math.PI * 2;
      return [cx + Math.cos(ang) * R, cy + Math.sin(ang) * R];
    };

    const orbitSet = new Set(cycle.map((c) => c.rem));

    // Step 1+: Draw directed arrows for 10^k -> 10^{k+1}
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
        // Pull control point slightly toward center
        const cpx = mx * 0.78 + cx * 0.22;
        const cpy = my * 0.78 + cy * 0.22;

        roughCurvedArrow(ctx, x1, y1, cpx, cpy, x2, y2, {
          stroke: k < 3 ? pal.blue : pal.violet,
          lw: orbitSpot ? 3.2 : 2.2,
          progress: easeOutCubic(localP),
          headSize: 8,
          alpha: hoverTag && hoverTag !== 'orbit' && hoverTag !== 'anti' ? 0.3 : 0.92,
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
        roughLine(ctx, x1, y1, x2, y2, {
          stroke: idx === 0 ? pal.red : pal.gold,
          lw: antiSpot ? 3.2 : idx === 0 ? 2.5 : 1.7,
          dash: [6, 4],
          alpha: (stepIdx === 2 ? p : 1) * (hoverTag && !antiSpot ? 0.28 : 0.9),
          seed: 5500 + idx * 33,
        });
      });
      handLabel(ctx, `×10³ ≡ −1`, cx, cy, {
        size: 21,
        color: pal.red,
        halo: pal.halo,
        alpha: stepIdx === 2 ? p : 1,
      });
    }

    // Draw all 13 residue nodes
    for (let r = 0; r < 13; r++) {
      const [px, py] = pos(r);
      const inOrbit = orbitSet.has(r);
      const isOne = r === 1;
      const isNegOne = r === 12;
      const fill = isOne
        ? pal.green
        : isNegOne && stepIdx >= 2
        ? pal.red
        : inOrbit && stepIdx >= 1
        ? pal.blue
        : pal.ghost;
      dotPoint(ctx, px, py, inOrbit ? 6.5 : 4.2, fill, pal.bg, 1.8);

      const ang = -Math.PI / 2 + (r / 13) * Math.PI * 2;
      const lx = cx + Math.cos(ang) * (R + 24);
      const ly = cy + Math.sin(ang) * (R + 24);
      const entry = cycle.find((c) => c.rem === r);
      const txt =
        entry && stepIdx >= 1
          ? r === 12
            ? `12 (−1)`
            : `${r}`
          : `${r}`;
      handLabel(ctx, txt, lx, ly, {
        size: inOrbit ? 19 : 15,
        color: isNegOne && stepIdx >= 2 ? pal.red : inOrbit ? pal.ink : pal.muted,
        halo: pal.halo,
      });
    }

    // Step 3: Alternating 3-digit block visual bar below the wheel
    if (stepIdx >= 3) {
      const barY = Math.min(layout.safeBot - 44, cy + R + 42);
      const boxW = 104;
      const boxH = 38;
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
        size: 20,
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
        size: 20,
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
    }

    const summary: SummaryLine[] = [
      { text: `10⁰≡1, 10¹≡10, 10²≡9`, color: pal.blue, size: 19, tag: 'orbit' },
      { text: `10³≡−1, 10⁴≡−10, 10⁵≡−9`, color: pal.violet, size: 19, tag: 'orbit' },
      {
        text: `1001 = 7 · 11 · 13`,
        color: pal.gold,
        divider: true,
        tag: 'anti',
        highlight: stepIdx === 2 ? pal.gold : undefined,
      },
      { text: `N = ${blk.A}·10³ + ${blk.B}`, color: pal.ink, size: 19, tag: 'block' },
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

// =========================================================================
// 18. Ch. 3: L2.13 (Fig 3.5 · ISI UGA 2020 Q9): Power-of-2 Josephus Circle
// =========================================================================
export const josephusCircleProof: ProofModule = {
  id: 'josephus-circle',
  chapter: 3,
  badge: 'L2.13',
  title: 'Power-of-2 Josephus Circle',
  stage: 'L2',
  hint: 'Slide n ∈ [4..16] · watch binary rotation',
  slider: {
    label: 'Circle n',
    min: 4,
    max: 16,
    step: 1,
    defaultValue: 8, // 2^3 = 8 matching Fig 3.5
    formatValue: (v) => {
      const n = Math.round(v);
      const j = computeJosephusCircle(n);
      return `n = ${n} = 2^${j.m}+${j.ell} → J=${j.survivor}`;
    },
  },
  steps: [
    {
      label: '1 · Circle 1, …, n',
      duration: 2300,
      chips: (val) => {
        const j = computeJosephusCircle(clamp(Math.round(val), 4, 16));
        return [
          { text: `n = ${j.n} = 2^${j.m} + ${j.ell}`, tag: 'ring', tone: 'blue' },
          { text: `Skip 1, delete 2, …`, tag: 'ring', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Round 1 Deletes Evens',
      duration: 2600,
      chips: (val) => {
        const j = computeJosephusCircle(clamp(Math.round(val), 4, 16));
        const r1 = j.rounds[0];
        return [
          { text: `Deleted: ${r1.deleted.slice(0, 5).join(', ')}${r1.deleted.length > 5 ? '…' : ''}`, tag: 'round1', tone: 'red' },
          { text: `Remaining: ${r1.survivors.length} odds`, tag: 'round1', tone: 'blue' },
        ];
      },
    },
    {
      label: '3 · Halving to Survivor',
      duration: 2700,
      chips: (val) => {
        const j = computeJosephusCircle(clamp(Math.round(val), 4, 16));
        return [
          { text: `${j.rounds.length} rounds → survivor ${j.survivor}`, tag: 'surv', tone: 'green' },
          { text: j.ell === 0 ? `Power of 2 ⇒ J(${j.n}) = 1!` : `J(${j.n}) = 2(${j.ell})+1 = ${j.survivor}`, tag: 'surv', tone: 'gold' },
        ];
      },
    },
    {
      label: '4 · Binary Left-Rotation',
      duration: 2900,
      isResult: true,
      chips: (val) => {
        const j = computeJosephusCircle(clamp(Math.round(val), 4, 16));
        const paddedRot = j.binaryRotated.padStart(j.binaryN.length, '0');
        return [
          { text: `(${j.binaryN})₂ ⟲ (${paddedRot})₂ = ${j.survivor}`, tag: 'bits', tone: 'violet' },
          { text: `n = 128 = 2⁷ ⇒ J(128) = 1`, tag: 'bits', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const n = clamp(Math.round(param), 4, 16);
    const jos = computeJosephusCircle(n);
    const prog = easeOutCubic(t);

    const cx = layout.leftCx;
    const cy = layout.leftCy - 28;
    const R = Math.min(layout.leftW * 0.33, layout.safeH * 0.32, 134);

    // Base ring
    roughCircle(ctx, cx, cy, R, {
      stroke: hoverTag === 'ring' ? pal.blue : pal.ghost,
      lw: hoverTag === 'ring' ? 2.6 : 1.7,
      dash: [5, 5],
      seed: 18100,
    });

    const nodePos = (k: number): [number, number] => {
      const ang = -Math.PI / 2 + ((k - 1) / n) * Math.PI * 2;
      return [cx + Math.cos(ang) * R, cy + Math.sin(ang) * R];
    };

    // Determine which elements are eliminated at current step
    const r1Deleted = new Set(jos.rounds[0]?.deleted || []);
    const laterDeleted = new Set(
      jos.rounds.slice(1).flatMap((r) => r.deleted)
    );

    // Clockwise arrow arc showing direction from 1 -> 2
    if (stepIdx >= 0) {
      const [x1, y1] = nodePos(1);
      const [x2, y2] = nodePos(2);
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const cpx = cx + (mx - cx) * 1.24;
      const cpy = cy + (my - cy) * 1.24;
      roughCurvedArrow(ctx, x1, y1, cpx, cpy, x2, y2, {
        stroke: pal.gold,
        lw: 2,
        headSize: 7,
        seed: 18150,
      });
    }

    // In Step 2+, draw inner halving polygon connecting Round-1 survivors
    if (stepIdx >= 2 && jos.rounds[0]) {
      const surv = jos.rounds[0].survivors;
      for (let i = 0; i < surv.length; i++) {
        const a = surv[i];
        const b = surv[(i + 1) % surv.length];
        const [ax, ay] = nodePos(a);
        const [bx, by] = nodePos(b);
        roughLine(ctx, ax, ay, bx, by, {
          stroke: pal.blue,
          lw: 1.4,
          dash: [4, 4],
          alpha: 0.45,
          seed: 18200 + i * 17,
        });
      }
    }

    // Draw nodes 1..n
    for (let k = 1; k <= n; k++) {
      const [px, py] = nodePos(k);
      const isSurv = k === jos.survivor;
      const isR1Del = r1Deleted.has(k);
      const isLaterDel = laterDeleted.has(k);

      let eliminated = false;
      let delOrderProgress = 1;
      if (stepIdx === 1 && isR1Del) {
        const idx = jos.rounds[0].deleted.indexOf(k);
        delOrderProgress = clamp(prog * jos.rounds[0].deleted.length - idx, 0, 1);
        eliminated = delOrderProgress > 0.35;
      } else if (stepIdx >= 2 && isR1Del) {
        eliminated = true;
      } else if (stepIdx === 2 && isLaterDel) {
        const idx = jos.eliminationOrder.indexOf(k) - jos.rounds[0].deleted.length;
        const totalLater = Math.max(1, laterDeleted.size);
        delOrderProgress = clamp(prog * totalLater - idx, 0, 1);
        eliminated = delOrderProgress > 0.35;
      } else if (stepIdx >= 3 && isLaterDel) {
        eliminated = true;
      }

      const isFinalWinner = stepIdx >= 2 && isSurv;
      const fill = isFinalWinner
        ? pal.green
        : eliminated
        ? pal.ghost
        : isR1Del && stepIdx === 0
        ? pal.redSoft
        : pal.blue;

      const nodeR = isFinalWinner ? 14 : n > 12 ? 10.5 : 12.5;
      const dim =
        (hoverTag === 'round1' && !isR1Del) ||
        (hoverTag === 'surv' && !isSurv);

      ctx.save();
      ctx.globalAlpha = dim ? 0.25 : eliminated ? 0.42 : 1;
      roughCircle(ctx, px, py, nodeR, {
        fill: isFinalWinner ? pal.greenSoft : eliminated ? pal.cardBg : pal.blueSoft,
        stroke: isFinalWinner ? pal.green : eliminated ? pal.red : fill,
        lw: isFinalWinner ? 3 : 1.9,
        seed: 18300 + k * 23,
      });
      handLabel(ctx, `${k}`, px, py + 1, {
        size: n > 12 ? 15 : 17,
        color: isFinalWinner ? pal.green : eliminated ? pal.muted : pal.ink,
        halo: pal.halo,
      });

      // Red X cross-out on eliminated nodes
      if (eliminated) {
        const cr = nodeR * 0.72;
        roughLine(ctx, px - cr, py - cr, px + cr, py + cr, {
          stroke: pal.red,
          lw: 2,
          alpha: 0.85,
          seed: 18400 + k * 13,
          doubleStroke: false,
        });
        roughLine(ctx, px + cr, py - cr, px - cr, py + cr, {
          stroke: pal.red,
          lw: 2,
          alpha: 0.85,
          seed: 18450 + k * 13,
          doubleStroke: false,
        });
      }
      ctx.restore();
    }

    // Center badge
    handLabel(ctx, stepIdx >= 2 ? `J(${n}) = ${jos.survivor}` : `n = ${n}`, cx, cy - 8, {
      size: 24,
      color: stepIdx >= 2 ? pal.green : pal.blue,
      halo: pal.halo,
    });
    handLabel(
      ctx,
      jos.ell === 0 ? `2^${jos.m} exact power!` : `2^${jos.m} + ${jos.ell}`,
      cx,
      cy + 16,
      {
        size: 16,
        color: jos.ell === 0 ? pal.green : pal.gold,
        halo: pal.halo,
      }
    );

    // Bottom Binary Left-Rotation panel (visible faintly in step 2, highlighted in step 3)
    const binY = Math.min(layout.safeBot - 40, cy + R + 54);
    const binAlpha = stepIdx < 2 ? 0.3 : stepIdx === 3 ? 1 : 0.82;
    const bitSpot = hoverTag === 'bits';
    const bitsN = jos.binaryN.split('');
    const bitsJ = jos.binaryRotated.padStart(bitsN.length, '0').split('');
    const boxW = 28;
    const boxH = 30;
    const bitGap = 5;
    const groupW = bitsN.length * (boxW + bitGap) - bitGap;
    const arrowGap = 44;
    const leftStartX = cx - groupW - arrowGap / 2;
    const rightStartX = cx + arrowGap / 2;

    ctx.save();
    ctx.globalAlpha = binAlpha;
    handLabel(ctx, `n = (${jos.binaryN})₂`, leftStartX + groupW / 2, binY - 24, {
      size: 16,
      color: pal.blue,
      halo: pal.halo,
    });
    handLabel(ctx, `J(n) = (${jos.binaryRotated})₂ = ${jos.survivor}`, rightStartX + groupW / 2, binY - 24, {
      size: 16,
      color: pal.green,
      halo: pal.halo,
    });

    bitsN.forEach((b, i) => {
      const bx = leftStartX + i * (boxW + bitGap);
      const isMSB = i === 0;
      roughRoundRect(ctx, bx, binY - boxH / 2, boxW, boxH, 5, {
        fill: isMSB ? pal.violetSoft : pal.blueSoft,
        stroke: isMSB ? pal.violet : pal.blue,
        lw: bitSpot || isMSB ? 2.4 : 1.5,
        seed: 18600 + i * 19,
      });
      handLabel(ctx, b, bx + boxW / 2, binY + 1, {
        size: 18,
        color: isMSB ? pal.violet : pal.ink,
      });
    });

    roughArrow(ctx, leftStartX + groupW + 6, binY, rightStartX - 6, binY, {
      stroke: pal.violet,
      lw: 2.2,
      headSize: 7,
      seed: 18650,
    });

    bitsJ.forEach((b, i) => {
      const bx = rightStartX + i * (boxW + bitGap);
      const isLSB = i === bitsJ.length - 1;
      roughRoundRect(ctx, bx, binY - boxH / 2, boxW, boxH, 5, {
        fill: isLSB ? pal.violetSoft : pal.greenSoft,
        stroke: isLSB ? pal.violet : pal.green,
        lw: bitSpot || isLSB ? 2.4 : 1.5,
        seed: 18700 + i * 19,
      });
      handLabel(ctx, b, bx + boxW / 2, binY + 1, {
        size: 18,
        color: isLSB ? pal.violet : pal.green,
      });
    });
    ctx.restore();

    const summary: SummaryLine[] = [
      { text: `n = ${n} = 2^${jos.m} + ${jos.ell}`, color: pal.blue, tag: 'ring' },
      { text: `Round 1 kills ${jos.rounds[0]?.deleted.length || 0} evens`, color: pal.red, size: 19, tag: 'round1' },
      {
        text: jos.ell === 0 ? `Pointer resets to 1 every lap!` : `After ${jos.ell} kills → 2^${jos.m} left`,
        color: pal.gold,
        size: 18,
        tag: 'surv',
      },
      {
        text: `J(${n}) = 2·${jos.ell} + 1 = ${jos.survivor}`,
        color: pal.green,
        divider: true,
        tag: 'surv',
        highlight: stepIdx === 2 ? pal.green : undefined,
      },
      {
        text: `Binary: (${jos.binaryN})₂ ⟲ (${jos.binaryRotated})₂`,
        color: pal.violet,
        size: 19,
        tag: 'bits',
      },
      {
        text: `Exam Q: J(128 = 2⁷) = 1`,
        color: pal.green,
        divider: true,
        tag: 'bits',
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
      'JOSEPHUS HALVING',
      summary,
      hoverTag,
      18900
    );
  },
};
