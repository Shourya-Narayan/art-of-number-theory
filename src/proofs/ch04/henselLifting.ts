import { clamp, easeOutCubic } from '../../engine/math/core';
import { computeHenselLiftTree } from '../../engine/math/models/ch04';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughCircle,
  roughRoundRect,
} from '../../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../../types/proof';

// =========================================================================
// Ch. 4: Thm 4.16: Hensel's Lifting Lemma (Simple & Singular Roots mod p^k)
// =========================================================================
interface HenselPreset {
  label: string;
  polyLabel: string;
  c: number;
  p: number;
  maxK: number;
}

const HENSEL_PRESETS: HenselPreset[] = [
  { label: '√2 mod 7ᵏ', polyLabel: 'x² − 2', c: 2, p: 7, maxK: 3 },
  { label: '√−1 mod 5ᵏ', polyLabel: 'x² + 1', c: -1, p: 5, maxK: 3 },
  { label: '√1 mod 2ᵏ (branch)', polyLabel: 'x² − 1', c: 1, p: 2, maxK: 4 },
  { label: '√5 mod 2ᵏ (dies)', polyLabel: 'x² − 5', c: 5, p: 2, maxK: 3 },
];

export const henselLiftingProof: ProofModule = {
  id: 'hensel-lifting',
  chapter: 4,
  badge: 'Thm 4.16',
  title: "Hensel's p-adic Root Lifting",
  stage: 'Thm',
  hint: 'Switch polynomial preset (simple vs singular mod 2) and click any node to inspect its Taylor lift',
  slider: {
    label: 'Depth k',
    min: 1,
    max: 3,
    step: 1,
    defaultValue: 3,
    formatValue: (v, extra) => {
      const pid = clamp(Math.round(Number(extra?.presetIdx ?? 0)), 0, HENSEL_PRESETS.length - 1);
      const pr = HENSEL_PRESETS[pid];
      return `Up to ${pr.p}^${Math.round(v)} = ${Math.pow(pr.p, Math.round(v))}`;
    },
  },
  defaultExtra: { presetIdx: 0, selLevel: 0, selRootIdx: 0 },
  steps: [
    {
      label: '1 · Taylor Expand mod pᵏ⁺¹',
      duration: 2200,
      chips: () => [{ text: `P(r + t·pᵏ) ≡ P(r) + t·pᵏ·P'(r) (mod pᵏ⁺¹)`, tag: 'taylor', tone: 'blue' }],
    },
    {
      label: '2 · Simple Root Newton Lift',
      duration: 2400,
      chips: () => [{ text: `p ∤ P'(r) ⇒ unique lift t mod p`, tag: 'simple', tone: 'green' }],
    },
    {
      label: '3 · Singular Branch or Kill',
      duration: 2500,
      chips: () => [{ text: `p | P'(r) ⇒ p lifts or 0 lifts`, tag: 'singular', tone: 'gold' }],
    },
    {
      label: '4 · √2 mod 7³ vs √1 mod 2⁴',
      duration: 2600,
      isResult: true,
      chips: (_v, ex) => {
        const pr = HENSEL_PRESETS[clamp(Math.round(Number(ex?.presetIdx ?? 0)), 0, HENSEL_PRESETS.length - 1)];
        return [
          { text: `${pr.polyLabel} (mod ${pr.p}ᵏ)`, tag: 'worked', tone: 'violet' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setExtra }) => {
    const presetIdx = clamp(Math.round(Number(extra?.presetIdx ?? 0)), 0, HENSEL_PRESETS.length - 1);
    const pr = HENSEL_PRESETS[presetIdx];
    const maxK = clamp(Math.round(param), 1, pr.maxK);
    const tree = computeHenselLiftTree(pr.c, pr.p, pr.maxK);
    const prog = easeOutCubic(t);

    // Preset selector pills
    const pillW = Math.min(118, Math.floor((layout.leftW - 36) / 4));
    const pillH = 26;
    const gap = 8;
    const totalW = HENSEL_PRESETS.length * pillW + (HENSEL_PRESETS.length - 1) * gap;
    const pillY = layout.safeTop + 6;
    const pillStartX = layout.leftCx - totalW / 2;

    HENSEL_PRESETS.forEach((item, idx) => {
      const bx = pillStartX + idx * (pillW + gap);
      const active = idx === presetIdx;
      const isSing = item.p === 2;
      roughRoundRect(ctx, bx, pillY, pillW, pillH, 8, {
        fill: active ? (isSing ? pal.goldSoft : pal.blueSoft) : pal.cardBg,
        stroke: active ? (isSing ? pal.gold : pal.blue) : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 26010 + idx * 19,
      });
      handLabel(ctx, item.label, bx + pillW / 2, pillY + pillH / 2, {
        size: 12,
        color: active ? (isSing ? pal.gold : pal.blue) : pal.muted,
      });
      registerRegion({
        id: `hensel-preset-${idx}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => {
          setExtra?.('presetIdx', idx);
          setExtra?.('selLevel', 0);
          setExtra?.('selRootIdx', 0);
        },
      });
    });

    const visDepth = stepIdx === 0 ? 1 : Math.min(pr.maxK, maxK);
    const topY = pillY + pillH + 34;
    const availH = Math.max(170, layout.safeBot - topY - 40);
    const rowGap = availH / Math.max(1, pr.maxK - 1);

    const selLvl = clamp(Math.round(Number(extra?.selLevel ?? 0)), 0, Math.max(0, visDepth - 1));
    const selIdx = clamp(
      Math.round(Number(extra?.selRootIdx ?? 0)),
      0,
      Math.max(0, (tree.levels[selLvl]?.length ?? 1) - 1)
    );

    const nodePositions = new Map<string, [number, number]>();

    for (let li = 0; li < pr.maxK; li++) {
      const nodes = tree.levels[li] ?? [];
      const modK = Math.pow(pr.p, li + 1);
      const ry = topY + li * rowGap;
      const activeLayer = li < visDepth;

      handLabel(ctx, `mod ${pr.p}^${li + 1} (${modK})`, layout.leftX + 6, ry, {
        size: 13,
        color: activeLayer ? pal.blue : pal.muted,
        align: 'left',
        alpha: activeLayer ? 1 : 0.35,
      });

      const areaX = layout.leftX + 108;
      const areaW = Math.max(160, layout.leftW - 116);
      const count = Math.max(1, nodes.length);
      nodes.forEach((nd, ni) => {
        const nx = count === 1 ? areaX + areaW * 0.5 : areaX + ((ni + 0.5) / count) * areaW;
        nodePositions.set(`${li}:${nd.root}`, [nx, ry]);
      });
    }

    // Draw parent -> child edges
    for (let li = 0; li < Math.min(visDepth - 1, pr.maxK - 1); li++) {
      const parents = tree.levels[li] ?? [];
      const edgeP = stepIdx >= 1 && li === visDepth - 2 ? prog : 1;
      parents.forEach((pNode, pi) => {
        const pPos = nodePositions.get(`${li}:${pNode.root}`);
        if (!pPos) return;
        pNode.children.forEach((cRoot, ci) => {
          const cPos = nodePositions.get(`${li + 1}:${cRoot}`);
          if (!cPos) return;
          const col = pNode.isSimple ? pal.green : pal.gold;
          roughArrow(
            ctx,
            pPos[0],
            pPos[1] + 20,
            pPos[0] + (cPos[0] - pPos[0]) * edgeP,
            pPos[1] + 20 + (cPos[1] - 20 - (pPos[1] + 20)) * edgeP,
            {
              stroke: col,
              lw: hoverTag === 'simple' && pNode.isSimple ? 3 : hoverTag === 'singular' && !pNode.isSimple ? 3 : 2,
              headSize: 7,
              alpha: hoverTag && hoverTag !== (pNode.isSimple ? 'simple' : 'singular') && hoverTag !== 'worked' ? 0.28 : 0.88,
              seed: 26300 + li * 43 + pi * 17 + ci * 7,
            }
          );
          if (edgeP > 0.7) {
            const tVal = pNode.tValues[ci] ?? 0;
            handLabel(ctx, `t=${tVal}`, (pPos[0] + cPos[0]) / 2 + (ci === 0 ? -16 : 16), (pPos[1] + cPos[1]) / 2, {
              size: 12,
              color: col,
              halo: pal.halo,
            });
          }
        });
      });
    }

    // Draw level nodes
    for (let li = 0; li < visDepth; li++) {
      const nodes = tree.levels[li] ?? [];
      nodes.forEach((nd, ni) => {
        const pos = nodePositions.get(`${li}:${nd.root}`);
        if (!pos) return;
        const [nx, ny] = pos;
        const isSel = li === selLvl && ni === selIdx;
        const isDead = nd.status === 'dead-singular';
        const isSing = !nd.isSimple;

        const fill = isSel
          ? pal.violetSoft
          : isDead
            ? pal.redSoft
            : isSing
              ? pal.goldSoft
              : pal.greenSoft;
        const stroke = isSel
          ? pal.violet
          : isDead
            ? pal.red
            : isSing
              ? pal.gold
              : pal.green;

        const r = nodes.length > 5 ? 16 : 20;
        roughCircle(ctx, nx, ny, r, {
          fill,
          stroke,
          lw: isSel ? 3 : 2.1,
          doubleStroke: isSel,
          seed: 26600 + li * 31 + ni * 13,
        });
        handLabel(ctx, `${nd.root}`, nx, ny + 1, {
          size: nd.root >= 100 ? 12 : 16,
          color: pal.ink,
          halo: pal.halo,
        });
        if (isDead) {
          handLabel(ctx, `✕ dead`, nx, ny + r + 13, {
            size: 12,
            color: pal.red,
            halo: pal.halo,
          });
        } else if (!nd.isSimple && li === visDepth - 1) {
          handLabel(ctx, `${nd.children.length} lifts`, nx, ny + r + 13, {
            size: 11,
            color: pal.gold,
            halo: pal.halo,
          });
        }

        registerRegion({
          id: `hensel-node-${li}-${ni}`,
          x: nx - r - 2,
          y: ny - r - 2,
          w: (r + 2) * 2,
          h: (r + 2) * 2,
          cursor: 'pointer',
          onClick: () => {
            setExtra?.('selLevel', li);
            setExtra?.('selRootIdx', ni);
          },
        });
      });
    }

    const activeNode = tree.levels[selLvl]?.[selIdx] ?? tree.levels[0]?.[0];
    const pk = activeNode ? activeNode.modulus : pr.p;
    const r = activeNode ? activeNode.root : 0;
    const pVal = activeNode ? activeNode.pVal : 0;
    const deriv = activeNode ? activeNode.deriv : 0;
    const pValQ = Math.trunc(pVal / pk);

    const summary: SummaryLine[] = [
      { text: `P(x) = ${pr.polyLabel} (mod ${pr.p}ᵏ)`, color: pal.blue, tag: 'taylor' },
      {
        text: `Root r = ${r} (mod ${pk})`,
        color: pal.violet,
        divider: true,
        tag: 'worked',
      },
      {
        text: `P(${r})/p^${selLvl + 1} = ${pValQ}, P'(${r}) = ${deriv}`,
        color: pal.ink,
        size: 17,
        tag: 'taylor',
      },
      {
        text: activeNode?.isSimple
          ? `${pValQ} + ${deriv}·t ≡ 0 (mod ${pr.p}) → 1 lift`
          : `p | P'(r): singular ${activeNode?.children.length ?? 0}-lift!`,
        color: activeNode?.isSimple ? pal.green : activeNode?.children.length ? pal.gold : pal.red,
        size: 17,
        divider: true,
        tag: activeNode?.isSimple ? 'simple' : 'singular',
      },
      {
        text: activeNode?.children.length
          ? `Next: ${activeNode.children.join(', ')} (mod ${pk * pr.p})`
          : `No lift exists mod ${pk * pr.p}`,
        color: activeNode?.children.length ? pal.green : pal.red,
        size: 18,
        divider: true,
        tag: 'worked',
        highlight: stepIdx >= 1 ? (activeNode?.children.length ? pal.green : pal.red) : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'HENSEL TAYLOR LIFT',
      summary,
      hoverTag,
      26900
    );
  },
};
