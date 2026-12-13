import { clamp, easeOutCubic, lerp } from '../../engine/math/core';
import { computeLatticeTriangleCount } from '../../engine/math/models/ch01';
import {
  dotPoint,
  dragHandle,
  drawSummaryCard,
  hachureRect,
  handLabel,
  highlighterStroke,
  roughArrow,
  roughCircle,
  roughCurvedArrow,
  roughLine,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// 5. Ch. 1: WE 1.26 (Fig 1.5): Lattice Triangle Count for ax + by + z = ab
// =========================================================================
export const latticeTriangleProof: ProofModule = {
  id: 'lattice-triangle',
  chapter: 1,
  badge: 'WE 1.26',
  title: 'Lattice Triangle ax + by + z = ab',
  stage: 'Ex',
  hint: 'Drag corner (b, a) or click any dot',
  slider: {
    label: 'Width b',
    min: 2,
    max: 10,
    step: 1,
    defaultValue: 6,
    formatValue: (v) => `b = ${Math.round(v)}`,
  },
  defaultExtra: { a: 4, selX: 2, selY: 1 },
  steps: [
    {
      label: '1 · Triples → Pairs',
      duration: 2500,
      chips: (bParam, extra) => {
        const a = clamp(Math.round(extra.a ?? 4), 2, 9);
        const b = clamp(Math.round(bParam), 2, 10);
        return [
          { text: `z = ${a * b} − ${a}x − ${b}y > 0`, tag: 'pairs', tone: 'green' },
          { text: `${a}x + ${b}y < ${a * b}`, tag: 'diag', tone: 'blue' },
        ];
      },
    },
    {
      label: '2 · Open Rectangle',
      duration: 2600,
      chips: (bParam, extra) => {
        const a = clamp(Math.round(extra.a ?? 4), 2, 9);
        const b = clamp(Math.round(bParam), 2, 10);
        return [
          { text: `1 ≤ x ≤ ${b - 1}, 1 ≤ y ≤ ${a - 1}`, tag: 'rect', tone: 'blue' },
          { text: `|R| = (${a}−1)(${b}−1) = ${(a - 1) * (b - 1)}`, tag: 'rect', tone: 'ink' },
        ];
      },
    },
    {
      label: '3 · 180° Reflection',
      duration: 2800,
      chips: (bParam, extra) => {
        const a = clamp(Math.round(extra.a ?? 4), 2, 9);
        const b = clamp(Math.round(bParam), 2, 10);
        return [
          { text: `(x, y) ↔ (${b}−x, ${a}−y)`, tag: 'pair', tone: 'violet' },
          { text: `a(b−x)+b(a−y) = 2ab − S`, tag: 'pair', tone: 'blue' },
        ];
      },
    },
    {
      label: '4 · Diagonal & Formula',
      duration: 3000,
      isResult: true,
      chips: (bParam, extra) => {
        const a = clamp(Math.round(extra.a ?? 4), 2, 9);
        const b = clamp(Math.round(bParam), 2, 10);
        const info = computeLatticeTriangleCount(a, b);
        return [
          { text: `On line: gcd(${a},${b})−1 = ${info.onLineCount}`, tag: 'diag', tone: 'gold' },
          { text: `(${info.totalBox} − ${info.onLineCount})/2 = ${info.belowCount} triples`, tag: 'ans', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({
    ctx,
    pal,
    layout,
    stepIdx,
    t,
    param,
    extra,
    hoverTag,
    registerHandle,
    registerRegion,
    setExtra,
  }) => {
    const a = clamp(Math.round(extra.a ?? 4), 2, 9);
    const b = clamp(Math.round(param), 2, 10);
    const info = computeLatticeTriangleCount(a, b);
    const prog = easeOutCubic(t);

    // Resolve active selected interior point (gracefully clamp if a/b shrank)
    let selPt = info.points.find(
      (pt) => pt.x === Math.round(extra.selX ?? 2) && pt.y === Math.round(extra.selY ?? 1)
    );
    if (!selPt) {
      selPt =
        info.points.find((pt) => pt.region === 'below' && pt.x !== pt.partnerX) ||
        info.points.find((pt) => pt.region === 'below') ||
        info.points[0];
    }

    // Coordinate grid sizing centered neatly in the left panel
    const padL = 56;
    const padR = 42;
    const padT = 54;
    const padB = 58;
    const availW = Math.max(170, layout.leftW - padL - padR);
    const availH = Math.max(145, layout.safeH - padT - padB);
    const cell = clamp(Math.min(availW / b, availH / a), 22, 64);
    const boxW = b * cell;
    const boxH = a * cell;
    const x0 = layout.leftCx - boxW / 2 + 6;
    const y0 = layout.leftCy + boxH / 2 + 4;

    const toS = (gx: number, gy: number): [number, number] => [x0 + gx * cell, y0 - gy * cell];
    const [oX, oY] = toS(0, 0);
    const [topX, topY] = toS(0, a);
    const [rightX, rightY] = toS(b, 0);
    const [cornerX, cornerY] = toS(b, a);
    const [midX, midY] = toS(b / 2, a / 2);

    // Subtle shaded lower triangle strictly below ax + by = ab
    const triAlpha =
      stepIdx === 0 ? 0.9 * prog : stepIdx === 3 ? 0.85 : stepIdx === 1 ? 0.4 : 0.45;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(oX, oY);
    ctx.lineTo(rightX, rightY);
    ctx.lineTo(topX, topY);
    ctx.closePath();
    ctx.fillStyle = pal.greenSoft;
    ctx.globalAlpha = hoverTag === 'pairs' || hoverTag === 'ans' ? 1 : triAlpha;
    ctx.fill();
    ctx.clip();
    hachureRect(ctx, x0, topY, boxW, boxH, {
      stroke: pal.green,
      gap: 13,
      angle: -45,
      alpha: (hoverTag === 'pairs' || hoverTag === 'ans' ? 0.34 : 0.16) * triAlpha,
      seed: 17100,
    });
    ctx.restore();

    // Soft upper triangle tint on Step 2+ to contrast above vs below symmetry
    if (stepIdx >= 2) {
      const upAlpha = stepIdx === 2 ? 0.55 * prog : 0.25;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.lineTo(cornerX, cornerY);
      ctx.lineTo(rightX, rightY);
      ctx.closePath();
      ctx.fillStyle = pal.redSoft;
      ctx.globalAlpha = hoverTag === 'pair' ? 0.85 : upAlpha;
      ctx.fill();
      ctx.restore();
    }

    // Interior lattice grid lines
    for (let gx = 1; gx < b; gx++) {
      const [lx] = toS(gx, 0);
      roughLine(ctx, lx, topY, lx, oY, {
        stroke: pal.ghost,
        lw: 1,
        dash: [3, 4],
        rough: 0.4,
        doubleStroke: false,
        seed: 17200 + gx * 7,
      });
    }
    for (let gy = 1; gy < a; gy++) {
      const [, ly] = toS(0, gy);
      roughLine(ctx, oX, ly, rightX, ly, {
        stroke: pal.ghost,
        lw: 1,
        dash: [3, 4],
        rough: 0.4,
        doubleStroke: false,
        seed: 17300 + gy * 7,
      });
    }

    // Outer rectangle [0, b] x [0, a]
    roughRoundRect(ctx, x0, topY, boxW, boxH, 2, {
      fill: 'transparent',
      stroke: hoverTag === 'rect' ? pal.blue : pal.ink,
      lw: hoverTag === 'rect' ? 2.8 : 2,
      seed: 17400,
    });

    // Coordinate axes arrows extending slightly past box
    roughArrow(ctx, oX - 6, oY, rightX + 22, oY, {
      stroke: pal.ink,
      lw: 1.8,
      headSize: 7,
      seed: 17410,
    });
    roughArrow(ctx, oX, oY + 6, oX, topY - 22, {
      stroke: pal.ink,
      lw: 1.8,
      headSize: 7,
      seed: 17411,
    });
    handLabel(ctx, 'x', rightX + 26, oY + 1, { size: 17, color: pal.ink, align: 'left' });
    handLabel(ctx, 'y', oX - 2, topY - 32, { size: 17, color: pal.ink });

    // Axis ticks (0..b and 1..a)
    for (let gx = 0; gx <= b; gx++) {
      const [tx] = toS(gx, 0);
      handLabel(ctx, `${gx}`, tx, oY + 16, {
        size: gx === b ? 16 : 13,
        color: gx === b ? pal.blue : pal.muted,
      });
    }
    for (let gy = 1; gy <= a; gy++) {
      const [, ty] = toS(0, gy);
      handLabel(ctx, `${gy}`, oX - 14, ty, {
        size: gy === a ? 16 : 13,
        color: gy === a ? pal.blue : pal.muted,
        align: 'right',
      });
    }

    // Inner open rectangle dashed frame [1, b-1] x [1, a-1] highlighted on Step 1+
    if (stepIdx >= 1 && b >= 2 && a >= 2) {
      const [inL, inB] = toS(1, 1);
      const [inR, inT] = toS(b - 1, a - 1);
      const pad = Math.min(12, cell * 0.28);
      const rectAlpha = stepIdx === 1 ? prog : hoverTag === 'rect' ? 0.95 : 0.45;
      roughRoundRect(ctx, inL - pad, inT - pad, inR - inL + pad * 2, inB - inT + pad * 2, 6, {
        fill: hoverTag === 'rect' ? pal.blueSoft : 'transparent',
        stroke: pal.blue,
        lw: hoverTag === 'rect' ? 2.6 : 1.7,
        dash: [6, 5],
        alpha: rectAlpha,
        seed: 17450,
      });
      if (stepIdx === 1 || hoverTag === 'rect') {
        handLabel(ctx, `b−1 = ${b - 1}`, (inL + inR) / 2, topY - 16, {
          size: 16,
          color: pal.blue,
          halo: pal.halo,
          alpha: rectAlpha,
        });
        handLabel(ctx, `a−1 = ${a - 1}`, rightX + 12, (inT + inB) / 2, {
          size: 16,
          color: pal.blue,
          halo: pal.halo,
          align: 'left',
          alpha: rectAlpha,
        });
      }
    }

    // Diagonal line ax + by = ab from (0, a) to (b, 0)
    const diagSpot = hoverTag === 'diag';
    const diagP = stepIdx === 0 ? prog : 1;
    const diagEndX = lerp(topX, rightX, diagP);
    const diagEndY = lerp(topY, rightY, diagP);
    if (stepIdx === 3 || diagSpot) {
      highlighterStroke(
        ctx,
        topX,
        topY,
        rightX,
        rightY,
        pal.gold,
        12,
        diagSpot ? 0.34 : 0.22 * prog,
        17490
      );
    }
    roughLine(ctx, topX, topY, diagEndX, diagEndY, {
      stroke: stepIdx === 3 || diagSpot ? pal.gold : pal.blue,
      lw: diagSpot ? 3.4 : 2.5,
      seed: 17500,
    });
    dotPoint(ctx, topX, topY, 4.5, pal.blue, pal.bg, 1.4);
    dotPoint(ctx, rightX, rightY, 4.5, pal.blue, pal.bg, 1.4);

    // Clean top title banner showing current equation (generous clearance above +v and b-1 labels)
    handLabel(
      ctx,
      `${a}x + ${b}y = ${info.ab}   (gcd = ${info.d})`,
      x0 + boxW / 2,
      topY - (stepIdx === 1 || stepIdx === 3 || hoverTag === 'rect' ? 38 : 24),
      {
        size: 19,
        color: stepIdx === 3 ? pal.gold : pal.blue,
        halo: pal.halo,
      }
    );

    // Step 2: 180-degree pairing chords through the center M = (b/2, a/2)
    if (stepIdx === 2) {
      const belowPts = info.points.filter((pt) => pt.region === 'below');
      belowPts.forEach((pt, idx) => {
        const localP = clamp(prog * (belowPts.length + 1) - idx * 0.5, 0, 1);
        if (localP <= 0.01) return;
        const [sx, sy] = toS(pt.x, pt.y);
        const [px, py] = toS(pt.partnerX, pt.partnerY);
        const isSelPair =
          selPt &&
          ((pt.x === selPt.x && pt.y === selPt.y) ||
            (pt.partnerX === selPt.x && pt.partnerY === selPt.y));
        if (isSelPair) return; // drawn prominently below
        roughLine(ctx, sx, sy, lerp(sx, px, localP), lerp(sy, py, localP), {
          stroke: pal.violet,
          lw: 1.2,
          dash: [4, 5],
          alpha: hoverTag === 'pair' ? 0.45 : 0.22,
          doubleStroke: false,
          seed: 17600 + idx * 13,
        });
      });

      // Center of symmetry M = (b/2, a/2)
      roughCircle(ctx, midX, midY, 10, {
        fill: pal.violetSoft,
        stroke: pal.violet,
        lw: 2,
        seed: 17680,
      });
      dotPoint(ctx, midX, midY, 4, pal.violet, pal.bg, 1.3);
      if (info.onLinePoints.every((op) => op.x !== b / 2 || op.y !== a / 2)) {
        handLabel(ctx, `M`, midX + 14, midY - 12, {
          size: 14,
          color: pal.violet,
          halo: pal.halo,
        });
      }
    }

    // Step 3: Coprime step triangles (+v, -u) along the diagonal
    if (stepIdx === 3) {
      for (let k = 0; k < info.d; k++) {
        const localP = clamp(prog * info.d - k, 0, 1);
        if (localP <= 0.01) continue;
        const xStart = k * info.v;
        const yStart = (info.d - k) * info.u;
        const xNext = (k + 1) * info.v;
        const yNext = (info.d - k - 1) * info.u;
        const [p1x, p1y] = toS(xStart, yStart);
        const [elbowX, elbowY] = toS(xNext, yStart);
        const [, p2y] = toS(xNext, yNext);

        // Sketchy step bracket (+v right, -u down)
        roughLine(ctx, p1x, p1y, lerp(p1x, elbowX, localP), elbowY, {
          stroke: pal.gold,
          lw: 1.7,
          dash: [4, 3],
          alpha: 0.78,
          doubleStroke: false,
          seed: 17700 + k * 19,
        });
        roughLine(ctx, elbowX, elbowY, elbowX, lerp(elbowY, p2y, localP), {
          stroke: pal.gold,
          lw: 1.7,
          dash: [4, 3],
          alpha: 0.78,
          doubleStroke: false,
          seed: 17750 + k * 19,
        });

        if (k === 0 && localP > 0.7 && cell * info.v >= 34) {
          handLabel(ctx, `+v=${info.v}`, (p1x + elbowX) / 2, p1y - 10, {
            size: 13,
            color: pal.gold,
            halo: pal.halo,
          });
          handLabel(ctx, `−u=−${info.u}`, elbowX + 6, (elbowY + p2y) / 2, {
            size: 13,
            color: pal.gold,
            halo: pal.halo,
            align: 'left',
          });
        }
      }
    }

    // Render all (a-1)(b-1) interior lattice points & make every dot clickable!
    info.points.forEach((pt, idx) => {
      const [px, py] = toS(pt.x, pt.y);
      const isSelected = Boolean(selPt && pt.x === selPt.x && pt.y === selPt.y);
      const isPartner = Boolean(
        selPt &&
          selPt.region !== 'on' &&
          pt.x === selPt.partnerX &&
          pt.y === selPt.partnerY
      );

      // Register clickable region on every interior point
      if (setExtra) {
        registerRegion({
          id: `lat-${pt.x}-${pt.y}`,
          x: px,
          y: py,
          w: Math.max(22, cell * 0.65),
          h: Math.max(22, cell * 0.65),
          shape: 'circle',
          cursor: 'pointer',
          onClick: () => {
            setExtra('selX', pt.x);
            setExtra('selY', pt.y);
          },
        });
      }

      // Visibility & styling per step
      let alpha = 1;
      if (stepIdx === 0) {
        if (pt.region === 'below') {
          alpha = clamp(prog * (info.belowCount + 2) - idx * 0.25, 0.2, 1);
        } else if (pt.region === 'on') {
          alpha = 0.45;
        } else {
          alpha = 0.18;
        }
      } else if (stepIdx === 1) {
        alpha = clamp(prog * 1.4, 0.25, 1);
      } else if (stepIdx === 3) {
        if (pt.region === 'above') alpha = 0.28;
      }

      if (hoverTag === 'pairs' || hoverTag === 'ans') {
        alpha = pt.region === 'below' ? 1 : 0.22;
      } else if (hoverTag === 'diag') {
        alpha = pt.region === 'on' ? 1 : 0.22;
      } else if (hoverTag === 'pair') {
        alpha = isSelected || isPartner ? 1 : pt.region === 'on' ? 0.35 : 0.55;
      }

      const color =
        pt.region === 'below' ? pal.green : pt.region === 'on' ? pal.gold : pal.red;
      const baseR = pt.region === 'on' ? 6.5 : 5.4;
      const r = isSelected || (stepIdx === 2 && isPartner) ? baseR + 2.2 : baseR;

      ctx.save();
      ctx.globalAlpha = alpha;

      // Halo ring on diagonal points in Step 3 or on selected/partner points
      if ((stepIdx === 3 && pt.region === 'on') || isSelected || (stepIdx === 2 && isPartner)) {
        roughCircle(ctx, px, py, r + 5, {
          fill:
            pt.region === 'on'
              ? pal.goldSoft
              : pt.region === 'below'
              ? pal.greenSoft
              : pal.redSoft,
          stroke: color,
          lw: 2,
          seed: 17800 + pt.x * 17 + pt.y * 31,
        });
      }

      dotPoint(ctx, px, py, r, color, pal.bg, 1.6);

      // Show (x, y) coordinate label on diagonal points in Step 3
      if (stepIdx === 3 && pt.region === 'on' && prog > 0.45) {
        handLabel(ctx, `(${pt.x}, ${pt.y})`, px + 10, py - 14, {
          size: 14,
          color: pal.gold,
          halo: pal.halo,
          align: 'left',
        });
      }
      ctx.restore();
    });

    // Active spotlight annotation:
    // - On Step 0: show triple (x, y, z) on selected below point
    // - On Step 2: draw prominent 180° curved pairing arrow between selPt & partner
    if (selPt) {
      const [sx, sy] = toS(selPt.x, selPt.y);
      if (stepIdx === 0 && selPt.region === 'below' && prog > 0.45) {
        const labelY = selPt.y >= a - 1 ? sy + 18 : sy - 16;
        handLabel(
          ctx,
          `(${selPt.x},${selPt.y}) → z=${selPt.z}`,
          sx,
          labelY,
          {
            size: 15,
            color: pal.green,
            halo: pal.halo,
          }
        );
      } else if (stepIdx === 2 && selPt.region !== 'on' && prog > 0.15) {
        const [px, py] = toS(selPt.partnerX, selPt.partnerY);
        const dx = px - sx;
        const dy = py - sy;
        const len = Math.hypot(dx, dy) || 1;
        // Subtle perpendicular bow so the double-headed arrow sweeps gracefully past center M
        const bow = Math.min(28, len * 0.16);
        const cpx = (sx + px) / 2 - (dy / len) * bow;
        const cpy = (sy + py) / 2 + (dx / len) * bow;
        roughCurvedArrow(ctx, sx, sy, cpx, cpy, px, py, {
          stroke: pal.violet,
          lw: 2.6,
          headSize: 9,
          bothEnds: true,
          progress: prog,
          seed: 17910,
        });
        const diff = Math.abs(info.ab - selPt.S);
        const sTag = selPt.z > 0 ? `−${diff}` : `+${diff}`;
        const pTag = selPt.z > 0 ? `+${diff}` : `−${diff}`;
        handLabel(ctx, `(${selPt.x},${selPt.y}) [${sTag}]`, sx, sy + 18, {
          size: 14,
          color: selPt.region === 'below' ? pal.green : pal.red,
          halo: pal.halo,
        });
        handLabel(ctx, `(${selPt.partnerX},${selPt.partnerY}) [${pTag}]`, px, py - 18, {
          size: 14,
          color: selPt.region === 'below' ? pal.red : pal.green,
          halo: pal.halo,
        });
      } else if (stepIdx === 2 && selPt.region === 'on') {
        handLabel(ctx, `(${selPt.x},${selPt.y}) on line (z=0)`, sx, sy - 18, {
          size: 14,
          color: pal.gold,
          halo: pal.halo,
        });
      }
    }

    // Coprime note when d = 1 on Step 3
    if (stepIdx === 3 && info.onLineCount === 0 && prog > 0.5) {
      handLabel(ctx, `gcd(${a},${b})=1 → 0 dots on line!`, midX, midY - 16, {
        size: 15,
        color: pal.gold,
        halo: pal.halo,
      });
    }

    // Bottom color-coded visual legend directly under x-axis ticks
    const legY = oY + 38;
    const legCx = x0 + boxW / 2;
    const legItems: Array<{ color: string; label: string; offset: number }> = [
      { color: pal.green, label: `${info.belowCount} below`, offset: -94 },
      { color: pal.gold, label: `${info.onLineCount} on line`, offset: 0 },
      { color: pal.red, label: `${info.aboveCount} above`, offset: 96 },
    ];
    for (const li of legItems) {
      dotPoint(ctx, legCx + li.offset - 34, legY, 4.5, li.color, pal.bg, 1.3);
      handLabel(ctx, li.label, legCx + li.offset - 25, legY, {
        size: 15,
        color: pal.muted,
        halo: pal.halo,
        align: 'left',
      });
    }

    // Interactive corner drag handle at (b, a) to resize BOTH b (x) and a (y) directly!
    dragHandle(ctx, cornerX, cornerY, pal, `(${b}, ${a})`, hoverTag === 'rect');
    registerHandle({
      id: 'lattice-corner',
      x: cornerX,
      y: cornerY,
      radius: 22,
      onDrag: (nx, ny, _lay, setParam, setEx) => {
        const nextB = clamp(Math.round((nx - x0) / cell), 2, 10);
        const nextA = clamp(Math.round((y0 - ny) / cell), 2, 9);
        setParam(nextB);
        setEx('a', nextA);
      },
    });

    // Right-hand Summary Card synced live with (a, b) and clicked point
    const selDelta = selPt ? info.ab - selPt.S : 0;
    const selSummary = selPt
      ? selPt.region === 'on'
        ? `(${selPt.x},${selPt.y}): S=${selPt.S} = ab (z=0)`
        : `S=${selPt.S} (${selDelta > 0 ? `−${selDelta}` : `+${-selDelta}`}) ↔ S'=${selPt.partnerS}`
      : `a(b−x)+b(a−y) = 2ab−S`;

    const summary: SummaryLine[] = [
      { text: `a = ${a}, b = ${b}  (ab = ${info.ab})`, color: pal.blue, tag: 'rect' },
      {
        text: `Box |R| = ${a - 1}·${b - 1} = ${info.totalBox} pts`,
        color: pal.ink,
        size: 19,
        tag: 'rect',
      },
      {
        text: selPt
          ? `Pair (${selPt.x},${selPt.y}) ↔ (${selPt.partnerX},${selPt.partnerY})`
          : `(x,y) ↔ (${b}−x, ${a}−y)`,
        color: pal.violet,
        size: 18,
        divider: true,
        tag: 'pair',
      },
      {
        text: selSummary,
        color: pal.muted,
        size: 16,
        tag: 'pair',
      },
      {
        text: `d = gcd(${a},${b}) = ${info.d} → ${info.onLineCount} on line`,
        color: pal.gold,
        size: 18,
        divider: true,
        tag: 'diag',
      },
      {
        text: `Triples = (${info.totalBox}−${info.onLineCount})/2 = ${info.belowCount}`,
        color: pal.green,
        divider: true,
        tag: 'ans',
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
      'LATTICE REFLECTION',
      summary,
      hoverTag,
      17950
    );
  },
};
