import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeEulerPowerTower } from '../../engine/math/models/ch05';
import { computeStageBox, drawPillBar } from '../../engine/canvasUi';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 5: WE 5.18 (Fig 5.5): Euler Power Tower mod 100
// =========================================================================
const SUP_MAP: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

const SUB_MAP: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
};

function toSup(val: number | string): string {
  return String(val)
    .split('')
    .map((ch) => SUP_MAP[ch] ?? ch)
    .join('');
}

function toSub(val: number | string): string {
  return String(val)
    .split('')
    .map((ch) => SUB_MAP[ch] ?? ch)
    .join('');
}

interface TowerPreset {
  bases: number[];
  modN: number;
  expr: string;
  label: string;
}

const TOWER_PRESETS: TowerPreset[] = [
  { bases: [7, 7, 7, 7], modN: 100, expr: '7↑(7↑7⁷)', label: '7↑(7↑7⁷) mod 100' },
  { bases: [3, 3, 3, 3], modN: 100, expr: '3↑(3↑3³)', label: '3↑(3↑3³) mod 100' },
  { bases: [7, 7, 7], modN: 100, expr: '7↑(7⁷)', label: '7↑(7⁷) mod 100' },
  { bases: [2, 3, 4], modN: 25, expr: '2↑(3⁴)', label: '2↑(3⁴) mod 25' },
];

export const eulerPowerTowerProof: ProofModule = {
  id: 'euler-power-tower',
  chapter: 5,
  badge: 'WE 5.18 · Fig 5.5',
  title: 'Euler Power Tower mod 100',
  stage: 'Ex',
  hint: 'Switch power-tower presets to watch moduli step down (base → ord/φ → upper) and remainders lift back up',
  slider: {
    label: 'Preset Tower',
    min: 0,
    max: TOWER_PRESETS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => TOWER_PRESETS[clamp(Math.round(v), 0, TOWER_PRESETS.length - 1)].label,
  },
  steps: [
    {
      label: '1 · Spot Base Period d | φ(n)',
      duration: 2100,
      chips: (v) => {
        const pr = TOWER_PRESETS[clamp(Math.round(v), 0, TOWER_PRESETS.length - 1)];
        const tw = computeEulerPowerTower(pr.bases, pr.modN);
        return [{ text: `ord=${tw.tiers[0].exactOrder}, φ=${tw.tiers[0].phi}, λ=${tw.tiers[0].lambda}`, tag: 'period', tone: 'gold' }];
      },
    },
    {
      label: '2 · Reduce Exponent mod d',
      duration: 2400,
      chips: (v) => {
        const pr = TOWER_PRESETS[clamp(Math.round(v), 0, TOWER_PRESETS.length - 1)];
        const tw = computeEulerPowerTower(pr.bases, pr.modN);
        return [{ text: `E₀ ≡ ${tw.tiers[0].expValueModModulus} (mod ${tw.tiers[1]?.modulus ?? 1})`, tag: 'exp', tone: 'violet' }];
      },
    },
    {
      label: '3 · Collapse Back to Base mod',
      duration: 2600,
      isResult: true,
      chips: (v) => {
        const pr = TOWER_PRESETS[clamp(Math.round(v), 0, TOWER_PRESETS.length - 1)];
        const tw = computeEulerPowerTower(pr.bases, pr.modN);
        return [
          { text: `Result ≡ ${tw.finalValue} (mod ${pr.modN})`, tag: 'lift', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag, registerRegion, setParam }) => {
    const pIdx = clamp(Math.round(param), 0, TOWER_PRESETS.length - 1);
    const pr = TOWER_PRESETS[pIdx];
    const tower = computeEulerPowerTower(pr.bases, pr.modN);
    const prog = easeOutCubic(t);

    const { bottomY: pillBot } = drawPillBar(
      ctx,
      pal,
      layout,
      TOWER_PRESETS.map((item, idx) => ({
        id: `tower-preset-${idx}`,
        label: item.label,
        active: idx === pIdx,
        tone: 'violet' as const,
        onClick: () => setParam?.(idx),
      })),
      registerRegion,
      { pillW: 132, gap: 8, fontSize: 11.5, seedBase: 29010 }
    );

    const tiers = tower.tiers;
    const nTiers = tiers.length;
    const stage = computeStageBox(layout, {
      topY: pillBot + 28,
      bottomPad: 46,
      sidePad: 56,
      maxW: 330,
    });
    const cx = stage.cx;
    const topY = stage.y;
    const boxH = Math.max(24, Math.min(54, Math.floor((stage.h - (nTiers - 1) * 18) / nTiers)));
    const rowStep = boxH + 18;
    const boxW = stage.w;

    handLabel(ctx, '↑ Modulus Ladder (d | λ | φ)', layout.leftX + 88, topY - 14, {
      size: 13,
      color: pal.gold,
    });
    handLabel(ctx, '↓ Collapse Result', cx + boxW / 2 + 12, topY - 14, {
      size: 13,
      color: pal.green,
      align: 'left',
    });

    tiers.forEach((tier, i) => {
      const y = topY + (nTiers - 1 - i) * rowStep; // Top of diagram = top exponent, bottom = base mod n
      const active = stepIdx === 0 ? i === 0 : stepIdx === 1 ? i >= 1 : true;
      const isBase = i === 0;
      const isTop = i === nTiers - 1;
      const nextMod = i + 1 < nTiers ? tiers[i + 1].modulus : 0;
      const col = isBase ? pal.green : isTop ? pal.violet : pal.blue;
      const fill = isBase && stepIdx === 2 ? pal.greenSoft : pal.cardBg;

      roughRoundRect(ctx, cx - boxW / 2, y, boxW, boxH, 9, {
        fill,
        stroke: active ? col : pal.ghost,
        lw: active ? 2.4 : 1.3,
        alpha: active ? 1 : 0.35,
        doubleStroke: isBase && stepIdx === 2,
        seed: 29200 + i * 29,
      });

      const title = isBase
        ? `Tier 0 (Base): ${tier.base}↑E₀ mod ${tier.modulus}`
        : isTop
          ? tier.modulus === 1
            ? `Top Leaf: E${toSub(i - 1)} = ${tier.base} (mod 1)`
            : `Top Leaf: ${tier.base} mod ${tier.modulus}`
          : `Tier ${i}: ${tier.base}↑E${toSub(i)} mod ${tier.modulus}`;

      handLabel(ctx, title, cx - boxW / 2 + 14, y + 18, {
        size: 14,
        color: col,
        align: 'left',
        alpha: active ? 1 : 0.45,
      });

      const sub = isBase
        ? `ord = ${tier.exactOrder}, φ = ${tier.phi}, λ = ${tier.lambda}`
        : isTop
          ? tier.modulus === 1
            ? `E${toSub(i - 1)} ≥ 1 (any exponent works: ord = 1)`
            : `≡ ${tier.result} (mod ${tier.modulus})`
          : nextMod === 1
            ? `gcd(${tier.base}, ${tier.modulus}) = 1, ord = 1 → res ≡ ${tier.result} (mod ${tier.modulus})`
            : tier.expValueModModulus === 0
              ? `E${toSub(i)} ≡ 0 (mod ${nextMod}), ord = ${tier.exactOrder} → res ≡ ${tier.result}`
              : `E${toSub(i)} ≡ ${tier.expValueModModulus} (mod ${nextMod}) → ${tier.base}${toSup(tier.expValueModModulus)} ≡ ${tier.result} (mod ${tier.modulus})`;

      handLabel(ctx, sub, cx - boxW / 2 + 14, y + 38, {
        size: 12.5,
        color: pal.ink,
        align: 'left',
        alpha: active ? 1 : 0.45,
      });

      // Right-hand lifted result pill on step 1+
      if (stepIdx >= 1 || isTop) {
        const resAlpha = stepIdx === 2 ? prog : 0.85;
        const rightText =
          isTop && tier.modulus === 1
            ? `E${toSub(i - 1)} = ${tier.base} ≥ 1`
            : `≡ ${tier.result} (mod ${tier.modulus})`;
        handLabel(ctx, rightText, cx + boxW / 2 + 12, y + boxH / 2, {
          size: 14,
          color: isBase && stepIdx === 2 ? pal.green : col,
          align: 'left',
          halo: pal.halo,
          alpha: resAlpha,
        });
      }

      // Downward modulus step & upward lift arrows between tiers
      if (i < nTiers - 1) {
        const upperY = topY + (nTiers - 2 - i) * rowStep;
        roughArrow(ctx, cx - boxW / 2 - 20, y + boxH / 2, cx - boxW / 2 - 20, upperY + boxH / 2, {
          stroke: pal.gold,
          lw: 2,
          headSize: 7,
          alpha: stepIdx >= 1 ? 0.9 : 0.4,
          seed: 29400 + i * 19,
        });
        if (stepIdx >= 2) {
          roughArrow(ctx, cx + boxW / 2 - 22, upperY + boxH, cx + boxW / 2 - 22, y, {
            stroke: pal.green,
            lw: 2.2,
            headSize: 7,
            alpha: prog,
            seed: 29500 + i * 23,
          });
        }
      }
    });

    // Bottom final verdict + trap reminder
    const botY = topY + nTiers * rowStep - 4;
    if (stepIdx >= 2) {
      handLabel(
        ctx,
        `${pr.expr} ≡ ${tower.finalValue} (mod ${pr.modN}) ✓  (Exponents reduce mod ord/φ, not mod ${pr.modN})`,
        cx,
        Math.min(layout.safeBot - 12, botY + 12),
        { size: 15, color: pal.green, halo: pal.halo, alpha: prog }
      );
    }

    const t0 = tiers[0];
    const summary: SummaryLine[] = [
      { text: pr.label, color: pal.blue, size: 19, tag: 'period' },
      {
        text: `φ(${t0.modulus}) = ${t0.phi}, λ = ${t0.lambda}, ord = ${t0.exactOrder}`,
        color: pal.gold,
        size: 17,
        divider: true,
        tag: 'period',
      },
      {
        text: `Reduce E₀ modulo d = ${t0.exactOrder || t0.phi}`,
        color: pal.violet,
        size: 18,
        tag: 'exp',
      },
      {
        text: `Upper exponent E₀ ≡ ${t0.expValueModModulus} (mod ${tiers[1]?.modulus ?? 1})`,
        color: pal.ink,
        size: 17,
        divider: true,
        tag: 'exp',
      },
      {
        text: `${t0.base}${toSup(t0.expValueModModulus)} ≡ ${tower.finalValue} (mod ${pr.modN}) ✓`,
        color: pal.green,
        size: 19,
        divider: true,
        tag: 'lift',
        highlight: stepIdx === 2 ? pal.green : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'POWER TOWER COLLAPSE',
      summary,
      hoverTag,
      29900
    );
  },
};
