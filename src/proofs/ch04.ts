import { clamp, computeCRT15, computeEqualSetsMap, easeOutCubic } from '../engine/mathUtils';
import {
  dotPoint,
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughArrow,
  roughCircle,
  roughLine,
  roughRoundRect,
} from '../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../types/proof';

// =========================================================================
// 5. Ch. 4: Thm 4.7: CRT Grid Z/15Z ≅ Z/5Z × Z/3Z
// =========================================================================
export const crtGridProof: ProofModule = {
  id: 'crt-grid',
  chapter: 4,
  badge: 'Thm 4.7',
  title: 'CRT Grid Z/15Z ≅ Z/5Z × Z/3Z',
  stage: 'Thm',
  hint: 'Click any cell or slide x ∈ [0..14]',
  slider: {
    label: 'Residue x',
    min: 0,
    max: 14,
    step: 1,
    defaultValue: 11,
    formatValue: (v) => `x = ${Math.round(v)} (mod 15)`,
  },
  steps: [
    {
      label: '1 · 5×3 Product Grid',
      duration: 2300,
      chips: () => [
        { text: `gcd(5, 3) = 1`, tone: 'blue' },
        { text: `|Z/5Z × Z/3Z| = 15`, tag: 'grid', tone: 'ink' },
      ],
    },
    {
      label: '2 · Diagonal (+1,+1) Walk',
      duration: 2700,
      chips: (x) => {
        const crt = computeCRT15(x);
        return [
          { text: `x ↦ (x mod 5, x mod 3)`, tag: 'walk', tone: 'blue' },
          { text: `${crt.x} ↦ (${crt.a}, ${crt.b})`, tag: 'target', tone: 'violet' },
        ];
      },
    },
    {
      label: '3 · Idempotents e₅, e₃',
      duration: 2600,
      chips: () => [
        { text: `e₅ = 6 ↔ (1, 0)`, tag: 'idem5', tone: 'gold' },
        { text: `e₃ = 10 ↔ (0, 1)`, tag: 'idem3', tone: 'red' },
      ],
    },
    {
      label: '4 · x ≡ 6a + 10b',
      duration: 2800,
      isResult: true,
      chips: (x) => {
        const crt = computeCRT15(x);
        return [
          { text: `6·${crt.a} + 10·${crt.b} = ${6 * crt.a + 10 * crt.b}`, tag: 'target', tone: 'violet' },
          { text: `≡ ${crt.reconstructed} (mod 15)`, tag: 'target', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const crt = computeCRT15(param);
    const p = easeOutCubic(t);

    const cols = 5;
    const rows = 3;
    const cellSize = clamp(Math.min((layout.leftW - 96) / cols, (layout.safeH - 120) / rows), 54, 88);
    const gridW = cols * cellSize;
    const gridH = rows * cellSize;
    const gx = layout.leftCx - gridW / 2 + 12;
    const gy = layout.leftCy - gridH / 2 + 8;

    // Axis titles
    handLabel(ctx, `a = x mod 5 →`, gx + gridW / 2, gy - 32, {
      size: 20,
      color: pal.blue,
    });
    handLabel(ctx, `b = x mod 3`, gx - 56, gy + gridH / 2, {
      size: 18,
      color: pal.red,
      align: 'center',
    });

    // Column & row headers
    for (let c = 0; c < cols; c++) {
      handLabel(ctx, `${c}`, gx + c * cellSize + cellSize / 2, gy - 12, {
        size: 17,
        color: pal.muted,
      });
    }
    for (let r = 0; r < rows; r++) {
      handLabel(ctx, `${r}`, gx - 16, gy + r * cellSize + cellSize / 2, {
        size: 17,
        color: pal.muted,
        align: 'right',
      });
    }

    // Map (a, b) -> unique x in 0..14
    const cellVal = (a: number, b: number) => (6 * a + 10 * b) % 15;
    const cellCenter = (val: number): [number, number] => {
      const a = val % 5;
      const b = val % 3;
      return [gx + a * cellSize + cellSize / 2, gy + b * cellSize + cellSize / 2];
    };

    const visibleMax = stepIdx === 0 ? -1 : stepIdx === 1 ? Math.floor(p * 15) : 14;

    // Render 5x3 cells
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const val = cellVal(c, r);
        const cx = gx + c * cellSize;
        const cy = gy + r * cellSize;
        const isTarget = val === crt.x;
        const isE5 = val === 6; // (1,0)
        const isE3 = val === 10; // (0,1)
        const shown = val <= visibleMax;

        let fill = pal.cardBg;
        let stroke = pal.ghost;
        let lw = 1.6;

        if (isTarget && stepIdx >= 1) {
          fill = pal.greenSoft;
          stroke = pal.green;
          lw = 3.2;
        } else if (stepIdx >= 2 && isE5) {
          fill = pal.goldSoft;
          stroke = pal.gold;
          lw = hoverTag === 'idem5' ? 3.4 : 2.6;
        } else if (stepIdx >= 2 && isE3) {
          fill = pal.redSoft;
          stroke = pal.red;
          lw = hoverTag === 'idem3' ? 3.4 : 2.6;
        }

        const isDim =
          Boolean(hoverTag) &&
          ((hoverTag === 'idem5' && !isE5) ||
            (hoverTag === 'idem3' && !isE3) ||
            (hoverTag === 'target' && !isTarget));

        roughRoundRect(ctx, cx + 3, cy + 3, cellSize - 6, cellSize - 6, 8, {
          fill,
          stroke,
          lw,
          alpha: isDim ? 0.3 : 1,
          seed: 6100 + r * 37 + c * 19,
        });

        if (isTarget && stepIdx >= 3) {
          hachureRect(ctx, cx + 5, cy + 5, cellSize - 10, cellSize - 10, {
            stroke: pal.green,
            gap: 9,
            alpha: 0.25,
            seed: 6250,
          });
        }

        if (shown) {
          handLabel(ctx, `${val}`, cx + cellSize / 2, cy + cellSize / 2 - (isE5 || isE3 ? 6 : 0), {
            size: isTarget ? 26 : 22,
            color: isTarget ? pal.green : isE5 && stepIdx >= 2 ? pal.gold : isE3 && stepIdx >= 2 ? pal.red : pal.ink,
            halo: pal.halo,
            alpha: isDim ? 0.3 : 1,
          });
        } else {
          handLabel(ctx, `(${c},${r})`, cx + cellSize / 2, cy + cellSize / 2, {
            size: 16,
            color: pal.muted,
          });
        }

        if (stepIdx >= 2 && isE5) {
          handLabel(ctx, `e₅`, cx + cellSize / 2, cy + cellSize - 14, {
            size: 15,
            color: pal.gold,
          });
        }
        if (stepIdx >= 2 && isE3) {
          handLabel(ctx, `e₃`, cx + cellSize / 2, cy + cellSize - 14, {
            size: 15,
            color: pal.red,
          });
        }

        // Clickable region to select x directly on canvas
        registerRegion({
          id: `crt-cell-${val}`,
          x: cx + 3,
          y: cy + 3,
          w: cellSize - 6,
          h: cellSize - 6,
          cursor: 'pointer',
          onClick: () => setParam?.(val),
        });
      }
    }

    // Step 1+: Diagonal walk arrows connecting k -> k+1 (without wrapping lines cluttering)
    if (stepIdx >= 1) {
      const walkSpot = hoverTag === 'walk';
      const maxEdge = stepIdx === 1 ? Math.min(14, Math.floor(p * 14)) : 14;
      for (let k = 0; k < maxEdge; k++) {
        const a1 = k % 5;
        const b1 = k % 3;
        const a2 = (k + 1) % 5;
        const b2 = (k + 1) % 3;
        if (a2 === a1 + 1 && b2 === b1 + 1) {
          const [x1, y1] = cellCenter(k);
          const [x2, y2] = cellCenter(k + 1);
          roughArrow(ctx, x1 + 12, y1 + 12, x2 - 12, y2 - 12, {
            stroke: pal.blue,
            lw: walkSpot ? 2.8 : 1.7,
            headSize: 7,
            alpha: hoverTag && !walkSpot ? 0.2 : 0.72,
            seed: 6500 + k * 13,
          });
        }
      }
    }

    // Step 3: Orthogonal basis vectors a*e5 + b*e3 to target
    if (stepIdx >= 3) {
      const [ox, oy] = cellCenter(0);
      const [ax, ay] = [gx + crt.a * cellSize + cellSize / 2, gy + cellSize / 2];
      const [tx, ty] = cellCenter(crt.x);
      if (crt.a > 0) {
        roughLine(ctx, ox, oy, ox + (ax - ox) * p, oy, {
          stroke: pal.gold,
          lw: 3.2,
          seed: 6700,
        });
      }
      if (crt.b > 0) {
        roughLine(ctx, ax, ay, ax, ay + (ty - ay) * p, {
          stroke: pal.red,
          lw: 3.2,
          seed: 6720,
        });
      }
      dotPoint(ctx, tx, ty, 6, pal.green, pal.bg, 2);
    }

    const summary: SummaryLine[] = [
      { text: `Z/15Z ≅ Z/5Z × Z/3Z`, color: pal.blue, tag: 'grid' },
      { text: `e₅ = 6 ≡ (1, 0)`, color: pal.gold, tag: 'idem5' },
      { text: `e₃ = 10 ≡ (0, 1)`, color: pal.red, tag: 'idem3' },
      {
        text: `x = ${crt.x} ↦ (${crt.a}, ${crt.b})`,
        color: pal.violet,
        divider: true,
        tag: 'target',
      },
      {
        text: `6·${crt.a} + 10·${crt.b} = ${6 * crt.a + 10 * crt.b}`,
        color: pal.ink,
        size: 19,
        tag: 'target',
      },
      {
        text: `≡ ${crt.reconstructed} (mod 15) ✓`,
        color: pal.green,
        tag: 'target',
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
      'CRT IDEMPOTENT BASIS',
      summary,
      hoverTag,
      6900
    );
  },
};

// =========================================================================
// 24. Ch. 4: Lem 4.9 (Fig 4.2): Equal Sets Bijection vs. d-to-1 Collapse
// =========================================================================
const EQ_MODULI = [7, 6, 12];

export const equalSetsMapProof: ProofModule = {
  id: 'equal-sets-map',
  chapter: 4,
  badge: 'Lem 4.9',
  title: 'Equal Sets: Bijection vs Collapse',
  stage: 'Thm',
  hint: 'Slide multiplier a or switch modulus m ∈ {7, 6, 12}',
  slider: {
    label: 'Multiplier a',
    min: 1,
    max: 11,
    step: 1,
    defaultValue: 3,
    formatValue: (v) => `×${Math.round(v)}`,
  },
  defaultExtra: { modIdx: 0 },
  steps: [
    {
      label: '1 · Complete Residue System',
      duration: 2200,
      chips: (aVal, extra) => {
        const m = EQ_MODULI[clamp(Math.round(extra.modIdx ?? 0), 0, EQ_MODULI.length - 1)];
        const a = clamp(Math.round(aVal), 1, 11);
        return [
          { text: `S = {0, 1, …, ${m - 1}}`, tag: 'domain', tone: 'blue' },
          { text: `Map: x ↦ ${a}x mod ${m}`, tag: 'arrows', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Coprime Scaling Bijection',
      duration: 2500,
      chips: (aVal, extra) => {
        const m = EQ_MODULI[clamp(Math.round(extra.modIdx ?? 0), 0, EQ_MODULI.length - 1)];
        const info = computeEqualSetsMap(clamp(Math.round(aVal), 1, 11), m);
        return [
          { text: `gcd(${info.a}, ${info.m}) = ${info.d}`, tag: 'gcd', tone: info.isBijection ? 'green' : 'red' },
          { text: info.isBijection ? `1-to-1 permutation of ℤ/${m}ℤ ✓` : `${info.d}-to-1 collapse!`, tag: 'arrows', tone: info.isBijection ? 'green' : 'red' },
        ];
      },
    },
    {
      label: '3 · Image Subgroup dℤ/mℤ',
      duration: 2600,
      isResult: true,
      chips: (aVal, extra) => {
        const m = EQ_MODULI[clamp(Math.round(extra.modIdx ?? 0), 0, EQ_MODULI.length - 1)];
        const info = computeEqualSetsMap(clamp(Math.round(aVal), 1, 11), m);
        return [
          { text: `Im = {${info.image.join(', ')}}`, tag: 'image', tone: info.isBijection ? 'green' : 'gold' },
          { text: `|Im| = ${info.m}/${info.d} = ${info.image.length}`, tag: 'image', tone: 'violet' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setExtra }) => {
    const modIdx = clamp(Math.round(extra.modIdx ?? 0), 0, EQ_MODULI.length - 1);
    const m = EQ_MODULI[modIdx];
    const a = clamp(Math.round(param), 1, 11);
    const info = computeEqualSetsMap(a, m);
    const prog = easeOutCubic(t);

    // Modulus switcher pills
    const pillW = 72;
    const pillH = 24;
    const pillY = layout.safeTop + 6;
    const pillStartX = layout.leftCx - ((EQ_MODULI.length * (pillW + 8)) - 8) / 2;
    EQ_MODULI.forEach((modVal, idx) => {
      const bx = pillStartX + idx * (pillW + 8);
      const active = idx === modIdx;
      roughRoundRect(ctx, bx, pillY, pillW, pillH, 8, {
        fill: active ? pal.blueSoft : pal.cardBg,
        stroke: active ? pal.blue : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 24010 + idx * 19,
      });
      handLabel(ctx, `mod ${modVal}`, bx + pillW / 2, pillY + pillH / 2, {
        size: 13,
        color: active ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `eq-mod-${modVal}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setExtra?.('modIdx', idx),
      });
    });

    const colGap = Math.min(layout.leftW * 0.48, 220);
    const leftColX = layout.leftCx - colGap / 2;
    const rightColX = layout.leftCx + colGap / 2;
    const topY = pillY + 46;
    const availH = Math.max(160, layout.safeBot - topY - 26);
    const rowStep = availH / Math.max(1, m - 1);
    const nodeR = m > 9 ? 13 : 16;

    handLabel(ctx, `S = ℤ/${m}ℤ`, leftColX, topY - 18, { size: 16, color: pal.blue });
    handLabel(ctx, `${a}S mod ${m}`, rightColX, topY - 18, { size: 16, color: info.isBijection ? pal.green : pal.red });

    const hitSet = new Set(info.image);

    // Arrows x -> ax mod m
    if (stepIdx >= 1) {
      const arrowCount = stepIdx === 1 ? Math.ceil(prog * m) : m;
      for (let i = 0; i < arrowCount; i++) {
        const { x, y } = info.mapping[i];
        const y1 = topY + x * rowStep;
        const y2 = topY + y * rowStep;
        const col = info.isBijection ? pal.green : pal.red;
        roughArrow(ctx, leftColX + nodeR + 4, y1, rightColX - nodeR - 4, y2, {
          stroke: col,
          lw: hoverTag === 'arrows' ? 2.8 : 1.7,
          headSize: 7,
          alpha: hoverTag && hoverTag !== 'arrows' && hoverTag !== 'image' ? 0.28 : 0.82,
          seed: 24200 + x * 23,
        });
      }
    }

    // Left and right residue nodes
    for (let k = 0; k < m; k++) {
      const ny = topY + k * rowStep;
      roughCircle(ctx, leftColX, ny, nodeR, {
        fill: pal.blueSoft,
        stroke: pal.blue,
        lw: 1.8,
        seed: 24400 + k * 13,
      });
      handLabel(ctx, `${k}`, leftColX, ny, { size: m > 9 ? 14 : 17, color: pal.ink });

      const isHit = hitSet.has(k);
      const rStroke = stepIdx >= 1 ? (isHit ? (info.isBijection ? pal.green : pal.gold) : pal.ghost) : pal.muted;
      const rFill = stepIdx >= 1 && isHit ? (info.isBijection ? pal.greenSoft : pal.goldSoft) : pal.cardBg;
      roughCircle(ctx, rightColX, ny, nodeR, {
        fill: rFill,
        stroke: rStroke,
        lw: stepIdx >= 1 && isHit ? 2.3 : 1.3,
        alpha: stepIdx >= 1 && !isHit ? 0.35 : 1,
        seed: 24600 + k * 17,
      });
      handLabel(ctx, `${k}`, rightColX, ny, {
        size: m > 9 ? 14 : 17,
        color: stepIdx >= 1 && isHit ? pal.ink : pal.muted,
        alpha: stepIdx >= 1 && !isHit ? 0.38 : 1,
      });
      if (stepIdx >= 2 && isHit && !info.isBijection) {
        handLabel(ctx, `×${info.d}`, rightColX + nodeR + 18, ny, { size: 13, color: pal.red, halo: pal.halo });
      }
    }

    const summary: SummaryLine[] = [
      { text: `Map: x ↦ ${a}x (mod ${m})`, color: pal.blue, tag: 'arrows' },
      { text: `d = gcd(${a}, ${m}) = ${info.d}`, color: info.isBijection ? pal.green : pal.red, tag: 'gcd' },
      {
        text: info.isBijection ? `Bijection: ${a}S ≡ S (mod ${m})` : `${info.d}-to-1 collapse onto ${info.d}ℤ/${m}ℤ`,
        color: info.isBijection ? pal.green : pal.red,
        size: 18,
        divider: true,
        tag: 'arrows',
      },
      { text: `Image size = ${m}/${info.d} = ${info.image.length}`, color: pal.violet, size: 18, tag: 'image' },
      {
        text: `Im = {${info.image.join(', ')}}`,
        color: pal.gold,
        size: 17,
        divider: true,
        tag: 'image',
        highlight: stepIdx === 2 ? (info.isBijection ? pal.green : pal.gold) : undefined,
      },
    ];
    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'EQUAL SETS MAP', summary, hoverTag, 24900);
  },
};
