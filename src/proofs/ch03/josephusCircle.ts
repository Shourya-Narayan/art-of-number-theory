import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeJosephusCircle } from '../../engine/math/models/ch03';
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
// Ch. 3: L2.13 (Fig 3.5 · ISI UGA 2020 Q9): Power-of-2 Josephus Circle
// =========================================================================
const JOS_PRESETS: Array<{ n: number; label: string }> = [
  { n: 8, label: 'n=8 (2³→1)' },
  { n: 16, label: 'n=16 (2⁴→1)' },
  { n: 13, label: 'n=13 (J=11)' },
  { n: 11, label: 'n=11 (J=7)' },
];

export const josephusCircleProof: ProofModule = {
  id: 'josephus-circle',
  chapter: 3,
  badge: 'L2.13',
  title: 'Power-of-2 Josephus Circle',
  stage: 'L2',
  hint: 'Slide n ∈ [4..16], pick a preset, or click any node to inspect when it is deleted',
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
  defaultExtra: { focusNode: 0 },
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
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setParam, setExtra }) => {
    const n = clamp(Math.round(param), 4, 16);
    const jos = computeJosephusCircle(n);
    const prog = easeOutCubic(t);

    // Preset pills above circle
    const pillW = 98;
    const pillH = 24;
    const rowW = JOS_PRESETS.length * pillW + (JOS_PRESETS.length - 1) * 7;
    const pxStart = layout.leftCx - rowW / 2;
    const presetY = layout.safeTop + 2;
    JOS_PRESETS.forEach((pr, idx) => {
      const bx = pxStart + idx * (pillW + 7);
      const isCur = n === pr.n;
      roughRoundRect(ctx, bx, presetY, pillW, pillH, 8, {
        fill: isCur ? pal.blueSoft : pal.cardBg,
        stroke: isCur ? pal.blue : pal.cardBorder,
        lw: isCur ? 2 : 1.2,
        seed: 18010 + idx * 17,
      });
      handLabel(ctx, pr.label, bx + pillW / 2, presetY + pillH / 2, {
        size: 11.5,
        color: isCur ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `jos-preset-${pr.n}`,
        x: bx,
        y: presetY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => {
          setParam?.(pr.n);
          setExtra?.('focusNode', 0);
        },
      });
    });

    const hoverK = hoverTag?.startsWith('jnode-') ? Number(hoverTag.slice(6)) : 0;
    const pinnedK = extra?.focusNode ?? 0;
    const activeK = hoverK || (pinnedK <= n ? pinnedK : 0);

    const cx = layout.leftCx;
    const cy = layout.leftCy - 14;
    const R = Math.min(layout.leftW * 0.31, layout.safeH * 0.29, 124);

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

    const r1Deleted = new Set(jos.rounds[0]?.deleted || []);
    const laterDeleted = new Set(jos.rounds.slice(1).flatMap((r) => r.deleted));

    // Clockwise arrow arc from 1 -> 2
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
      if (stepIdx === 1 && isR1Del) {
        const idx = jos.rounds[0].deleted.indexOf(k);
        const delOrderProgress = clamp(prog * jos.rounds[0].deleted.length - idx, 0, 1);
        eliminated = delOrderProgress > 0.35;
      } else if (stepIdx >= 2 && isR1Del) {
        eliminated = true;
      } else if (stepIdx === 2 && isLaterDel) {
        const idx = jos.eliminationOrder.indexOf(k) - jos.rounds[0].deleted.length;
        const totalLater = Math.max(1, laterDeleted.size);
        const delOrderProgress = clamp(prog * totalLater - idx, 0, 1);
        eliminated = delOrderProgress > 0.35;
      } else if (stepIdx >= 3 && isLaterDel) {
        eliminated = true;
      }

      const isFinalWinner = stepIdx >= 2 && isSurv;
      const isAct = activeK === k;
      const fill = isAct
        ? pal.gold
        : isFinalWinner
        ? pal.green
        : eliminated
        ? pal.ghost
        : isR1Del && stepIdx === 0
        ? pal.redSoft
        : pal.blue;

      const nodeR = isFinalWinner || isAct ? 14 : n > 12 ? 10.5 : 12.5;
      const dim =
        (hoverTag === 'round1' && !isR1Del) ||
        (hoverTag === 'surv' && !isSurv);

      ctx.save();
      ctx.globalAlpha = isAct ? 1 : dim ? 0.25 : eliminated ? 0.42 : 1;
      roughCircle(ctx, px, py, nodeR, {
        fill: isFinalWinner ? pal.greenSoft : eliminated ? pal.cardBg : pal.blueSoft,
        stroke: isAct ? pal.gold : isFinalWinner ? pal.green : eliminated ? pal.red : fill,
        lw: isFinalWinner || isAct ? 3 : 1.9,
        seed: 18300 + k * 23,
      });
      handLabel(ctx, `${k}`, px, py + 1, {
        size: n > 12 ? 14.5 : 16.5,
        color: isAct ? pal.gold : isFinalWinner ? pal.green : eliminated ? pal.muted : pal.ink,
        halo: pal.halo,
      });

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

      registerRegion({
        id: `jnode-${k}`,
        x: px - nodeR - 4,
        y: py - nodeR - 4,
        w: (nodeR + 4) * 2,
        h: (nodeR + 4) * 2,
        cursor: 'pointer',
        onClick: () => setExtra?.('focusNode', pinnedK === k ? 0 : k),
      });
    }

    // Center badge
    handLabel(ctx, stepIdx >= 2 ? `J(${n}) = ${jos.survivor}` : `n = ${n}`, cx, cy - 8, {
      size: 22,
      color: stepIdx >= 2 ? pal.green : pal.blue,
      halo: pal.halo,
    });
    handLabel(
      ctx,
      jos.ell === 0 ? `2^${jos.m} exact power!` : `2^${jos.m} + ${jos.ell}`,
      cx,
      cy + 15,
      {
        size: 15,
        color: jos.ell === 0 ? pal.green : pal.gold,
        halo: pal.halo,
      }
    );

    // Optional node inspection caption right beneath circle
    if (activeK > 0) {
      const roundObj = jos.rounds.find((r) => r.deleted.includes(activeK));
      const orderIdx = jos.eliminationOrder.indexOf(activeK) + 1;
      const msg = roundObj
        ? `Node ${activeK}: deleted in Round ${roundObj.round} (elimination #${orderIdx} of ${n - 1})`
        : `Node ${activeK}: LONE SURVIVOR after ${jos.rounds.length} halving rounds!`;
      handLabel(ctx, msg, cx, cy + R + 24, {
        size: 12.5,
        color: roundObj ? pal.red : pal.green,
        halo: pal.halo,
      });
    }

    // Bottom Binary Left-Rotation panel
    const binY = Math.min(layout.safeBot - 36, cy + R + 58);
    const binAlpha = stepIdx < 2 ? 0.3 : stepIdx === 3 ? 1 : 0.82;
    const bitSpot = hoverTag === 'bits';
    const bitsN = jos.binaryN.split('');
    const bitsJ = jos.binaryRotated.padStart(bitsN.length, '0').split('');
    const boxW = 26;
    const boxH = 28;
    const bitGap = 5;
    const groupW = bitsN.length * (boxW + bitGap) - bitGap;
    const arrowGap = 40;
    const leftStartX = cx - groupW - arrowGap / 2;
    const rightStartX = cx + arrowGap / 2;

    ctx.save();
    ctx.globalAlpha = binAlpha;
    handLabel(ctx, `n = (${jos.binaryN})₂`, leftStartX + groupW / 2, binY - 22, {
      size: 15,
      color: pal.blue,
      halo: pal.halo,
    });
    handLabel(ctx, `J(n) = (${jos.binaryRotated})₂ = ${jos.survivor}`, rightStartX + groupW / 2, binY - 22, {
      size: 15,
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
        size: 17,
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
        size: 17,
        color: isLSB ? pal.violet : pal.green,
      });
    });
    ctx.restore();

    const summary: SummaryLine[] = [
      { text: `n = ${n} = 2^${jos.m} + ${jos.ell}`, color: pal.blue, tag: 'ring' },
      { text: `Round 1 kills ${jos.rounds[0]?.deleted.length || 0} evens`, color: pal.red, size: 18.5, tag: 'round1' },
      {
        text: jos.ell === 0 ? `Pointer resets to 1 every lap!` : `After ${jos.ell} kills → 2^${jos.m} left`,
        color: pal.gold,
        size: 17.5,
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
        size: 18,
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
