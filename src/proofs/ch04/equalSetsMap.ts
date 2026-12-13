import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeEqualSetsMap } from '../../engine/math/models/ch04';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCircle,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 4: Lem 4.9: Equal Sets Lemma (Shift / Coprime Scaling vs Collapse)
// =========================================================================
const EQ_MODULI = [6, 7, 8, 9, 10];

export const equalSetsMapProof: ProofModule = {
  id: 'equal-sets-map',
  chapter: 4,
  badge: 'Lem 4.9',
  title: 'Equal Sets: Bijection vs Collapse',
  stage: 'Thm',
  hint: 'Switch modulus m and drag multiplier a to watch gcd(a, m) toggle bijection vs d-to-1 collapse',
  slider: {
    label: 'Multiplier a',
    min: 1,
    max: 11,
    step: 1,
    defaultValue: 5,
    formatValue: (v, extra) => {
      const modIdx = clamp(Math.round(Number(extra?.modIdx ?? 2)), 0, EQ_MODULI.length - 1);
      return `a = ${Math.round(v)} (mod ${EQ_MODULI[modIdx]})`;
    },
  },
  defaultExtra: { modIdx: 2 },
  steps: [
    {
      label: '1 · Complete Residue System',
      duration: 2100,
      chips: (_a, ex) => {
        const m = EQ_MODULI[clamp(Math.round(Number(ex?.modIdx ?? 2)), 0, EQ_MODULI.length - 1)];
        return [{ text: `S = ℤ/${m}ℤ`, tag: 'arrows', tone: 'blue' }];
      },
    },
    {
      label: '2 · Coprime Scaling Bijection',
      duration: 2400,
      chips: (aVal, ex) => {
        const m = EQ_MODULI[clamp(Math.round(Number(ex?.modIdx ?? 2)), 0, EQ_MODULI.length - 1)];
        const info = computeEqualSetsMap(clamp(Math.round(aVal), 1, 11), m);
        return [{ text: `d = gcd(${Math.round(aVal)}, ${m}) = ${info.d}`, tag: 'gcd', tone: info.isBijection ? 'green' : 'red' }];
      },
    },
    {
      label: '3 · Image Subgroup dℤ/mℤ',
      duration: 2500,
      isResult: true,
      chips: (aVal, ex) => {
        const m = EQ_MODULI[clamp(Math.round(Number(ex?.modIdx ?? 2)), 0, EQ_MODULI.length - 1)];
        const info = computeEqualSetsMap(clamp(Math.round(aVal), 1, 11), m);
        return [
          { text: `|Im| = ${info.image.length}`, tag: 'image', tone: info.isBijection ? 'green' : 'gold' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setExtra }) => {
    const modIdx = clamp(Math.round(Number(extra?.modIdx ?? 2)), 0, EQ_MODULI.length - 1);
    const m = EQ_MODULI[modIdx];
    const a = clamp(Math.round(param), 1, 11);
    const info = computeEqualSetsMap(a, m);
    const prog = easeOutCubic(t);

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
