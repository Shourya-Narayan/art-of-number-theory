import { clamp, easeOutCubic } from '../engine/math/core';
import {
  drawSummaryCard,
  handLabel,
  roughArrow,
  roughRoundRect,
} from '../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../types/proof';

// =========================================================================
// 14. Ch. 12: Fig 12.1: NT Theorem Dependency DAG (Ch. 1 → Ch. 11)
// =========================================================================
interface DagNode {
  chapter: number;
  label: string;
  short: string;
  proofId: string;
  tier: number;
  slot: number;
  countInTier: number;
  partColor: 'blue' | 'violet' | 'gold' | 'green';
}

const DAG_NODES: DagNode[] = [
  { chapter: 1, label: 'Ch.1 Euclid', short: 'Divisibility & Bézout', proofId: 'euclid-tiling', tier: 0, slot: 0, countInTier: 1, partColor: 'blue' },
  { chapter: 2, label: 'Ch.2 Primes', short: 'FTA & v_p Bars', proofId: 'sieve-venn', tier: 1, slot: 0, countInTier: 3, partColor: 'blue' },
  { chapter: 3, label: 'Ch.3 Bases', short: '10^k mod 13', proofId: 'mod13-cycle', tier: 1, slot: 1, countInTier: 3, partColor: 'blue' },
  { chapter: 4, label: 'Ch.4 CRT', short: 'Z/15Z Grid', proofId: 'crt-grid', tier: 1, slot: 2, countInTier: 3, partColor: 'violet' },
  { chapter: 5, label: 'Ch.5 Wilson', short: 'Fermat, Euler, Lucas', proofId: 'wilson-wheel', tier: 2, slot: 0, countInTier: 3, partColor: 'violet' },
  { chapter: 6, label: 'Ch.6 Möbius', short: 'Hasse Poset', proofId: 'hasse-divisors', tier: 2, slot: 1, countInTier: 3, partColor: 'violet' },
  { chapter: 7, label: 'Ch.7 Floors', short: 'Gauss & Hyperbola', proofId: 'gauss-hyperbola', tier: 2, slot: 2, countInTier: 3, partColor: 'gold' },
  { chapter: 8, label: 'Ch.8 LTE', short: 'Legendre & Kummer', proofId: 'legendre-kummer', tier: 3, slot: 0, countInTier: 3, partColor: 'gold' },
  { chapter: 9, label: 'Ch.9 QR', short: 'Orders & Eisenstein', proofId: 'eisenstein-qr', tier: 3, slot: 1, countInTier: 3, partColor: 'gold' },
  { chapter: 10, label: 'Ch.10 Polys', short: 'Finite Diff Δ^k P', proofId: 'finite-diff', tier: 3, slot: 2, countInTier: 3, partColor: 'green' },
  { chapter: 11, label: 'Ch.11 Vieta', short: 'Diophantine Descent', proofId: 'vieta-jumping', tier: 4, slot: 0, countInTier: 1, partColor: 'green' },
];

const DAG_EDGES: Array<[number, number]> = [
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 6],
  [2, 8],
  [3, 8],
  [4, 5],
  [4, 6],
  [4, 9],
  [4, 10],
  [5, 8],
  [5, 9],
  [5, 10],
  [6, 7],
  [7, 8],
  [7, 9],
  [8, 11],
  [9, 11],
  [10, 11],
];

function collectAncestors(target: number): Set<number> {
  const res = new Set<number>();
  const stack = [target];
  while (stack.length) {
    const cur = stack.pop()!;
    for (const [u, v] of DAG_EDGES) {
      if (v === cur && !res.has(u)) {
        res.add(u);
        stack.push(u);
      }
    }
  }
  return res;
}

function collectDescendants(target: number): Set<number> {
  const res = new Set<number>();
  const stack = [target];
  while (stack.length) {
    const cur = stack.pop()!;
    for (const [u, v] of DAG_EDGES) {
      if (u === cur && !res.has(v)) {
        res.add(v);
        stack.push(v);
      }
    }
  }
  return res;
}

export const ntRoadmapDagProof: ProofModule = {
  id: 'nt-roadmap-dag',
  chapter: 12,
  badge: 'Fig 12.1',
  title: 'NT Theorem Dependency DAG',
  stage: 'Thm',
  usesPointerHover: true,
  hint: 'Hover to trace chains · Click node to jump',
  steps: [
    {
      label: '1 · Foundations (Ch 1–3)',
      duration: 2200,
      chips: () => [
        { text: `Ch.1 Euclid → Ch.2 FTA & Ch.3 Bases`, tag: 'part1', tone: 'blue' },
      ],
    },
    {
      label: '2 · Modular Arithmetic (Ch 4–6)',
      duration: 2400,
      chips: () => [
        { text: `Ch.4 CRT → Ch.5 Wilson & Ch.6 Möbius`, tag: 'part2', tone: 'violet' },
      ],
    },
    {
      label: '3 · Deep Tools (Ch 7–9)',
      duration: 2500,
      chips: () => [
        { text: `Ch.7 Gauss → Ch.8 LTE & Ch.9 QR`, tag: 'part3', tone: 'gold' },
      ],
    },
    {
      label: '4 · Synthesis (Ch 10–11)',
      duration: 2700,
      isResult: true,
      chips: () => [
        { text: `Ch.10 Polys & Ch.11 Vieta Descent`, tag: 'part4', tone: 'green' },
        { text: `Click any node ↗`, tone: 'blue' },
      ],
    },
  ],
  render: ({
    ctx,
    pal,
    layout,
    stepIdx,
    t,
    hoverTag,
    pointer,
    registerRegion,
    navigateToProof,
  }) => {
    const prog = easeOutCubic(t);

    const dagW = Math.min(layout.leftW - 56, 560);
    const dagH = Math.min(layout.safeH - 44, 380);
    const leftEdge = layout.leftCx - dagW / 2;
    const topEdge = layout.leftCy - dagH / 2 + 4;

    const tierCount = 5;
    const nodeW = clamp(dagW / 3.55, 108, 146);
    const nodeH = clamp(dagH / 6.4, 42, 54);
    const tierStepY = (dagH - nodeH) / (tierCount - 1);

    const posMap = new Map<number, { x: number; y: number }>();
    for (const node of DAG_NODES) {
      const y = topEdge + node.tier * tierStepY + nodeH / 2;
      let x = layout.leftCx;
      if (node.countInTier === 3) {
        const span = Math.max(nodeW * 2.18, dagW - nodeW);
        x = leftEdge + nodeW / 2 + (node.slot / 2) * span;
      }
      posMap.set(node.chapter, { x, y });
    }

    // Detect hovered chapter node directly from pointer
    let hoveredCh: number | null = null;
    if (pointer) {
      for (const node of DAG_NODES) {
        const pt = posMap.get(node.chapter);
        if (!pt) continue;
        if (
          pointer.x >= pt.x - nodeW / 2 &&
          pointer.x <= pt.x + nodeW / 2 &&
          pointer.y >= pt.y - nodeH / 2 &&
          pointer.y <= pt.y + nodeH / 2
        ) {
          hoveredCh = node.chapter;
          break;
        }
      }
    }

    const ancestors = hoveredCh ? collectAncestors(hoveredCh) : new Set<number>();
    const descendants = hoveredCh ? collectDescendants(hoveredCh) : new Set<number>();

    const maxTierVisible =
      stepIdx === 0 ? 1 : stepIdx === 1 ? 2 : stepIdx === 2 ? 3 : 4;

    const partStroke = (c: DagNode['partColor']) =>
      c === 'blue' ? pal.blue : c === 'violet' ? pal.violet : c === 'gold' ? pal.gold : pal.green;
    const partSoft = (c: DagNode['partColor']) =>
      c === 'blue'
        ? pal.blueSoft
        : c === 'violet'
        ? pal.violetSoft
        : c === 'gold'
        ? pal.goldSoft
        : pal.greenSoft;

    // Draw DAG edges
    DAG_EDGES.forEach(([u, v], idx) => {
      const nu = DAG_NODES.find((n) => n.chapter === u);
      const nv = DAG_NODES.find((n) => n.chapter === v);
      const pu = posMap.get(u);
      const pv = posMap.get(v);
      if (!nu || !nv || !pu || !pv) return;
      if (nv.tier > maxTierVisible) return;

      const isPreEdge =
        hoveredCh !== null &&
        (v === hoveredCh || ancestors.has(v)) &&
        (ancestors.has(u) || u === hoveredCh);
      const isDownEdge =
        hoveredCh !== null &&
        (u === hoveredCh || descendants.has(u)) &&
        (descendants.has(v) || v === hoveredCh);

      let stroke = pal.ghost;
      let lw = 1.5;
      let alpha = 0.72;

      if (hoveredCh !== null) {
        if (isPreEdge) {
          stroke = pal.gold;
          lw = 2.8;
          alpha = 1;
        } else if (isDownEdge) {
          stroke = pal.green;
          lw = 2.8;
          alpha = 1;
        } else {
          alpha = 0.16;
        }
      }

      const animA = nv.tier === maxTierVisible ? prog : 1;
      roughArrow(ctx, pu.x, pu.y + nodeH / 2, pv.x, pv.y - nodeH / 2 - 2, {
        stroke,
        lw,
        headSize: 7,
        alpha: alpha * animA,
        seed: 15100 + idx * 29,
      });
    });

    // Draw DAG nodes and register click regions
    for (const node of DAG_NODES) {
      if (node.tier > maxTierVisible) continue;
      const pt = posMap.get(node.chapter);
      if (!pt) continue;

      const isHov = hoveredCh === node.chapter;
      const isAnc = ancestors.has(node.chapter);
      const isDesc = descendants.has(node.chapter);
      const partTag =
        node.chapter <= 3
          ? 'part1'
          : node.chapter <= 6
          ? 'part2'
          : node.chapter <= 9
          ? 'part3'
          : 'part4';
      const chipDim = Boolean(hoverTag && hoverTag !== partTag);
      const hovDim = hoveredCh !== null && !isHov && !isAnc && !isDesc;

      const stroke = isHov
        ? pal.accent
        : isAnc
        ? pal.gold
        : isDesc
        ? pal.green
        : partStroke(node.partColor);
      const fill = isHov
        ? pal.cardBg
        : isAnc
        ? pal.goldSoft
        : isDesc
        ? pal.greenSoft
        : partSoft(node.partColor);

      const alpha = (node.tier === maxTierVisible ? prog : 1) * (chipDim || hovDim ? 0.25 : 1);

      roughRoundRect(ctx, pt.x - nodeW / 2, pt.y - nodeH / 2, nodeW, nodeH, 10, {
        fill,
        stroke,
        lw: isHov || isAnc || isDesc ? 3 : 1.9,
        alpha,
        seed: 15500 + node.chapter * 43,
      });

      handLabel(ctx, node.label, pt.x, pt.y - 7, {
        size: 18,
        color: isHov ? pal.accent : pal.ink,
        alpha,
      });
      handLabel(ctx, node.short, pt.x, pt.y + 11, {
        size: 13,
        color: pal.muted,
        font: 'ui',
        weight: '500',
        alpha,
      });

      registerRegion({
        id: `dag-ch-${node.chapter}`,
        x: pt.x - nodeW / 2,
        y: pt.y - nodeH / 2,
        w: nodeW,
        h: nodeH,
        cursor: 'pointer',
        onClick: () => {
          navigateToProof?.(node.chapter, node.proofId, 0);
        },
      });
    }

    const activeNode = hoveredCh ? DAG_NODES.find((n) => n.chapter === hoveredCh) : null;
    const summary: SummaryLine[] = activeNode
      ? [
          { text: `${activeNode.label}: ${activeNode.short}`, color: pal.accent, size: 20 },
          {
            text: `Prereqs: ${ancestors.size ? [...ancestors].sort((a, b) => a - b).map((c) => `Ch.${c}`).join(', ') : 'Root'}`,
            color: pal.gold,
            size: 19,
            divider: true,
          },
          {
            text: `Leads to: ${descendants.size ? [...descendants].sort((a, b) => a - b).map((c) => `Ch.${c}`).join(', ') : 'Capstone'}`,
            color: pal.green,
            size: 19,
          },
          {
            text: `Click node → open Ch.${activeNode.chapter}`,
            color: pal.blue,
            divider: true,
            highlight: pal.blue,
          },
        ]
      : [
          { text: `Part I · Ch.1–3 Foundations`, color: pal.blue, size: 19, tag: 'part1' },
          { text: `Part II · Ch.4–6 Modular`, color: pal.violet, size: 19, tag: 'part2' },
          { text: `Part III · Ch.7–9 Deep Tools`, color: pal.gold, size: 19, tag: 'part3' },
          { text: `Part IV · Ch.10–11 Synthesis`, color: pal.green, size: 19, tag: 'part4' },
          { text: `Gold = prereqs · Green = next`, color: pal.muted, size: 18, divider: true },
          { text: `Click any node to jump ↗`, color: pal.accent, size: 19 },
        ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      'DEPENDENCY ATLAS',
      summary,
      hoverTag,
      15900
    );
  },
};
