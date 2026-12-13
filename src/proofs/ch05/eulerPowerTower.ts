import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeEulerPowerTower } from '../../engine/math/models/ch05';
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
interface TowerPreset {
  bases: number[];
  modN: number;
  label: string;
}

const TOWER_PRESETS: TowerPreset[] = [
  { bases: [7, 7, 7, 7], modN: 100, label: '7^(7^(7^7)) mod 100' },
  { bases: [3, 3, 3, 3], modN: 100, label: '3^(3^(3^3)) mod 100' },
  { bases: [7, 7, 7], modN: 100, label: '7^(7^7) mod 100' },
  { bases: [2, 3, 4], modN: 25, label: '2^(3^4) mod 25' },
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

    // Preset pills at top
    const pillW = Math.min(130, Math.floor((layout.leftW - 36) / TOWER_PRESETS.length));
    const pillH = 24;
    const gap = 8;
    const pillY = layout.safeTop + 6;
    const startX = layout.leftCx - ((TOWER_PRESETS.length * (pillW + gap)) - gap) / 2;

    TOWER_PRESETS.forEach((item, idx) => {
      const bx = startX + idx * (pillW + gap);
      const active = idx === pIdx;
      roughRoundRect(ctx, bx, pillY, pillW, pillH, 8, {
        fill: active ? pal.violetSoft : pal.cardBg,
        stroke: active ? pal.violet : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 29010 + idx * 17,
      });
      handLabel(ctx, item.label.replace(' mod ', ' % '), bx + pillW / 2, pillY + pillH / 2, {
        size: 11,
        color: active ? pal.violet : pal.muted,
      });
      registerRegion({
        id: `tower-preset-${idx}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setParam?.(idx),
      });
    });

    const tiers = tower.tiers;
    const nTiers = tiers.length;
    const cx = layout.leftCx;
    const topY = pillY + pillH + 28;
    const availH = Math.max(180, layout.safeBot - topY - 46);
    const boxH = Math.min(54, Math.floor((availH - (nTiers - 1) * 18) / nTiers));
    const rowStep = boxH + 18;
    const boxW = Math.min(layout.leftW - 112, 330);

    handLabel(ctx, '↓ Modulus Ladder (d | λ | φ)', layout.leftX + 88, topY - 14, {
      size: 13,
      color: pal.gold,
    });
    handLabel(ctx, '↑ Lift Result', cx + boxW / 2 + 12, topY - 14, {
      size: 13,
      color: pal.green,
      align: 'left',
    });

    tiers.forEach((tier, i) => {
      const y = topY + (nTiers - 1 - i) * rowStep; // Top of diagram = top exponent, bottom = base mod n
      const active = stepIdx === 0 ? i === 0 : stepIdx === 1 ? i >= 1 : true;
      const isBase = i === 0;
      const col = isBase ? pal.green : i === nTiers - 1 ? pal.violet : pal.blue;
      const fill = isBase && stepIdx === 2 ? pal.greenSoft : active ? pal.cardBg : pal.cardBg;

      roughRoundRect(ctx, cx - boxW / 2, y, boxW, boxH, 9, {
        fill,
        stroke: active ? col : pal.ghost,
        lw: active ? 2.4 : 1.3,
        alpha: active ? 1 : 0.35,
        doubleStroke: isBase && stepIdx === 2,
        seed: 29200 + i * 29,
      });

      const title = isBase
        ? `Tier 0 (Base): ${tier.base}^E₀ mod ${tier.modulus}`
        : i === nTiers - 1
          ? `Top Leaf: ${tier.base} mod ${tier.modulus}`
          : `Tier ${i}: ${tier.base}^E${i} mod ${tier.modulus}`;

      handLabel(ctx, title, cx - boxW / 2 + 14, y + 18, {
        size: 14,
        color: col,
        align: 'left',
        alpha: active ? 1 : 0.45,
      });

      const sub = isBase
        ? `ord=${tier.exactOrder}, φ=${tier.phi}, λ=${tier.lambda}`
        : i === nTiers - 1
          ? `≡ ${tier.result} (mod ${tier.modulus})`
          : `E${i} ≡ ${tier.expValueModModulus} → res ≡ ${tier.result} (mod ${tier.modulus})`;

      handLabel(ctx, sub, cx - boxW / 2 + 14, y + 38, {
        size: 13,
        color: pal.ink,
        align: 'left',
        alpha: active ? 1 : 0.45,
      });

      // Right-hand lifted result pill on step 2
      if (stepIdx >= 1 || i === nTiers - 1) {
        const resAlpha = stepIdx === 2 ? prog : 0.85;
        handLabel(ctx, `≡ ${tier.result} (mod ${tier.modulus})`, cx + boxW / 2 + 12, y + boxH / 2, {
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
    handLabel(
      ctx,
      `${pr.label} ≡ ${tower.finalValue} (mod ${pr.modN}) ✓  (Exponents reduce mod ord/φ, NEVER mod ${pr.modN}!)`,
      cx,
      Math.min(layout.safeBot - 12, botY + 12),
      { size: 15, color: pal.green, halo: pal.halo }
    );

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
        text: `${t0.base}^${t0.expValueModModulus} ≡ ${tower.finalValue} (mod ${pr.modN}) ✓`,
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
