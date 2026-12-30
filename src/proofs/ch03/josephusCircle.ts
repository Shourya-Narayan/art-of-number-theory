import { clamp, easeOutCubic } from '../../engine/math/core';
import {
  circleOrbitPoint,
  computeStageBox,
  drawCellGrid,
  drawModularWheel,
  drawPillBar,
  type GridLayout,
  type WheelNodeSpec,
} from '../../engine/canvasUi';
import { computeJosephusCircle } from '../../engine/math/models/ch03';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCircle,
  roughCurvedArrow,
  roughLine,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 3: L2.13 (Fig 3.5 · ISI UGA 2020 Q9): Power-of-2 Josephus Circle
// =========================================================================
const SUP_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const supNum = (n: number): string =>
  String(n)
    .split('')
    .map((ch) => SUP_DIGITS[Number(ch)] ?? ch)
    .join('');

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
      return `n = ${n} = 2${supNum(j.m)}+${j.ell} → J=${j.survivor}`;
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
          { text: `n = ${j.n} = 2${supNum(j.m)} + ${j.ell}`, tag: 'ring', tone: 'blue' },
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
          { text: j.ell === 0 ? `Power of 2 ⇒ J(${j.n}) = 1` : `J(${j.n}) = 2(${j.ell})+1 = ${j.survivor}`, tag: 'surv', tone: 'gold' },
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
    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      JOS_PRESETS.map((pr) => ({
        id: `jos-preset-${pr.n}`,
        label: pr.label,
        active: n === pr.n,
        tone: 'blue',
        onClick: () => {
          setParam?.(pr.n);
          setExtra?.('focusNode', 0);
        },
      })),
      registerRegion,
      { y: layout.safeTop + 2, pillW: 98, pillH: 24, gap: 7, fontSize: 11.5, seedBase: 18010, seedStep: 17 }
    );

    const hoverK = hoverTag?.startsWith('jnode-') ? Number(hoverTag.slice(6)) : 0;
    const pinnedK = extra?.focusNode ?? 0;
    const activeK = hoverK || (pinnedK <= n ? pinnedK : 0);

    const stage = computeStageBox(layout, {
      topY: pillBot + 16,
      bottomPad: 74,
      sidePad: 22,
    });
    const cx = stage.cx;
    const cy = stage.cy;
    const R = Math.max(42, Math.min(stage.w * 0.34, stage.h * 0.42, 124));

    // Base ring
    roughCircle(ctx, cx, cy, R, {
      stroke: hoverTag === 'ring' ? pal.blue : pal.ghost,
      lw: hoverTag === 'ring' ? 2.6 : 1.7,
      dash: [5, 5],
      seed: 18100,
    });

    const nodePos = (k: number): [number, number] => circleOrbitPoint(cx, cy, R, k - 1, n);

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

    // Draw nodes 1..n via drawModularWheel
    const wheelNodes: WheelNodeSpec[] = [];
    for (let k = 1; k <= n; k++) {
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
      const baseStroke = isAct
        ? pal.gold
        : isFinalWinner
        ? pal.green
        : eliminated
        ? pal.red
        : isR1Del && stepIdx === 0
        ? pal.red
        : pal.blue;

      const nodeR = isFinalWinner || isAct ? 14 : n > 12 ? 10.5 : 12.5;
      const dim =
        (hoverTag === 'round1' && !isR1Del) ||
        (hoverTag === 'surv' && !isSurv);

      wheelNodes.push({
        id: `jnode-${k}`,
        slot: k - 1,
        label: `${k}`,
        fill: isFinalWinner ? pal.greenSoft : eliminated ? pal.cardBg : pal.blueSoft,
        stroke: baseStroke,
        labelColor: isAct ? pal.gold : isFinalWinner ? pal.green : eliminated ? pal.muted : pal.ink,
        radius: nodeR,
        hitRadius: nodeR + 4,
        lw: isFinalWinner || isAct ? 3 : 1.9,
        alpha: isAct ? 1 : dim ? 0.25 : eliminated ? 0.42 : 1,
        struckOut: eliminated,
        strikeColor: pal.red,
        hoverTag: `jnode-${k}`,
        onClick: () => setExtra?.('focusNode', pinnedK === k ? 0 : k),
      });
    }

    drawModularWheel(ctx, pal, wheelNodes, registerRegion, {
      cx,
      cy,
      radius: R,
      slotCount: n,
      showRing: false,
      fontSize: n > 12 ? 14.5 : 16.5,
      seedBase: 18300,
    });

    // Center badge
    handLabel(ctx, stepIdx >= 2 ? `J(${n}) = ${jos.survivor}` : `n = ${n}`, cx, cy - 8, {
      size: 22,
      color: stepIdx >= 2 ? pal.green : pal.blue,
      halo: pal.halo,
    });
    handLabel(
      ctx,
      jos.ell === 0 ? `2${supNum(jos.m)} exact power` : `2${supNum(jos.m)} + ${jos.ell}`,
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
        : `Node ${activeK}: lone survivor after ${jos.rounds.length} halving rounds`;
      handLabel(ctx, msg, cx, cy + R + 24, {
        size: 12.5,
        color: roundObj ? pal.red : pal.green,
        halo: pal.halo,
      });
    }

    // Bottom Binary Left-Rotation panel
    const binY = Math.min(layout.safeBot - 30, cy + R + 56);
    const binAlpha = stepIdx < 2 ? 0.3 : stepIdx === 3 ? 1 : 0.82;
    const bitSpot = hoverTag === 'bits';
    const bitsN = jos.binaryN.split('');
    const bitsJ = jos.binaryRotated.padStart(bitsN.length, '0').split('');
    const bitGap = 4;
    const arrowGap = Math.min(40, Math.max(24, layout.leftW * 0.1));
    const boxW = Math.min(26, Math.max(14, Math.floor((layout.leftW - arrowGap - 36) / (bitsN.length * 2) - bitGap)));
    const boxH = 28;
    const groupW = bitsN.length * (boxW + bitGap) - bitGap;
    const leftStartX = cx - groupW - arrowGap / 2;
    const rightStartX = cx + arrowGap / 2;

    const makeBitGrid = (gx: number): GridLayout => ({
      rows: 1,
      cols: bitsN.length,
      gx,
      gy: binY - boxH / 2,
      cellW: boxW,
      cellH: boxH,
      gapX: bitGap,
      gapY: 0,
      totalW: groupW,
      totalH: boxH,
      cellCenter: (_r, c) => [gx + c * (boxW + bitGap) + boxW / 2, binY],
    });

    handLabel(ctx, `n = (${jos.binaryN})₂`, leftStartX + groupW / 2, binY - 22, {
      size: 15,
      color: pal.blue,
      halo: pal.halo,
      alpha: binAlpha,
    });
    handLabel(ctx, `J(n) = (${jos.binaryRotated})₂ = ${jos.survivor}`, rightStartX + groupW / 2, binY - 22, {
      size: 15,
      color: pal.green,
      halo: pal.halo,
      alpha: binAlpha,
    });

    drawCellGrid(
      ctx,
      pal,
      makeBitGrid(leftStartX),
      bitsN.map((b, i) => ({
        id: `jos-bit-n-${i}`,
        row: 0,
        col: i,
        label: b,
        tone: i === 0 ? 'violet' : 'blue',
        labelColor: i === 0 ? pal.violet : pal.ink,
        lw: bitSpot || i === 0 ? 2.4 : 1.5,
        alpha: binAlpha,
      })),
      registerRegion,
      { inset: 0, radius: 5, fontSize: boxW > 20 ? 17 : 13, seedBase: 18600 }
    );

    roughArrow(ctx, leftStartX + groupW + 6, binY, rightStartX - 6, binY, {
      stroke: pal.violet,
      lw: 2.2,
      headSize: 7,
      alpha: binAlpha,
      seed: 18650,
    });

    drawCellGrid(
      ctx,
      pal,
      makeBitGrid(rightStartX),
      bitsJ.map((b, i) => {
        const isLSB = i === bitsJ.length - 1;
        return {
          id: `jos-bit-j-${i}`,
          row: 0,
          col: i,
          label: b,
          tone: isLSB ? 'violet' : 'green',
          labelColor: isLSB ? pal.violet : pal.green,
          lw: bitSpot || isLSB ? 2.4 : 1.5,
          alpha: binAlpha,
        };
      }),
      registerRegion,
      { inset: 0, radius: 5, fontSize: boxW > 20 ? 17 : 13, seedBase: 18700 }
    );

    const summary: SummaryLine[] = [
      { text: `n = ${n} = 2${supNum(jos.m)} + ${jos.ell}`, color: pal.blue, tag: 'ring' },
      { text: `Round 1 removes ${jos.rounds[0]?.deleted.length || 0} evens`, color: pal.red, size: 18.5, tag: 'round1' },
      {
        text: jos.ell === 0 ? `Pointer resets to 1 every lap` : `After ${jos.ell} drops → 2${supNum(jos.m)} left`,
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
