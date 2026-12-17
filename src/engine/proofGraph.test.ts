import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_PROOF_ITEMS, findExactProofItem } from '../data/catalogIndex';
import { compareContentIds } from '../data/contentIdentity';
import type { ProofSummary, RelationKind } from '../data/types';
import {
  auditTypedRelationGraph,
  buildProofGraph,
  filterUsedByNodes,
  getCatalogProofGraph,
  getProofNeighborhood,
  getProofNeighborhoodFromGraph,
  getProofNodeKey,
  isTheoryKind,
} from './proofGraph';

test('proofGraph is antisymmetric, loop-free, matches exact corpus counts, and covers all Ch.1-11 items', () => {
  const graph = getCatalogProofGraph();
  assert.equal(graph.nodesByKey.size, 550);
  assert.equal(graph.nodesByKey.size, ALL_PROOF_ITEMS.length);

  let totalRequiresDeps = 0;
  let totalRequiresUses = 0;
  let totalDirectPyqs = 0;
  let totalIndirectPyqs = 0;
  let multiIntermediateIndirectPairs = 0;
  let discoveryOnlyCount = 0;
  const isolatedKeys: string[] = [];

  const authoredByKind: Record<RelationKind, number> = {
    requires: 0,
    appliesTo: 0,
    motivates: 0,
    generalizes: 0,
    alternativeOf: 0,
    commonlyConfusedWith: 0,
  };

  for (const item of ALL_PROOF_ITEMS) {
    for (const rel of item.relations ?? []) {
      authoredByKind[rel.kind] += 1;
    }

    const key = getProofNodeKey(item);
    const hood = getProofNeighborhood(item);
    const deps = graph.dependsOnByKey.get(key) ?? [];
    const uses = graph.usedByByKey.get(key) ?? [];
    const indirect = graph.indirectPyqsByKey.get(key) ?? [];
    const disc = hood.discovery;
    const discTotal = disc.outgoing.length + disc.incoming.length + disc.symmetric.length;

    totalRequiresDeps += deps.length;
    totalRequiresUses += uses.length;
    totalDirectPyqs += hood.directPyqCount;
    totalIndirectPyqs += indirect.length;

    // Zero self-loops and zero overlap between dependsOn and usedBy
    const depKeys = new Set(deps.map((d) => d.key));
    const useKeys = new Set(uses.map((u) => u.key));
    assert.equal(depKeys.has(key), false, `Self-loop in dependsOn for ${key}`);
    assert.equal(useKeys.has(key), false, `Self-loop in usedBy for ${key}`);
    for (const dKey of depKeys) {
      assert.equal(useKeys.has(dKey), false, `Overlap between dependsOn and usedBy for ${key} <-> ${dKey}`);
      const backUses = new Set((graph.usedByByKey.get(dKey) ?? []).map((u) => u.key));
      assert.equal(backUses.has(key), true, `Missing reverse usedBy edge ${dKey} -> ${key}`);
    }

    // Exact discovery inverse and symmetric consistency
    for (const outLink of disc.outgoing) {
      assert.equal(outLink.direction, 'outgoing');
      const targetDisc = graph.discoveryByKey.get(outLink.node.key);
      assert.ok(
        targetDisc?.incoming.some((inc) => inc.kind === outLink.kind && inc.node.key === key),
        `Missing incoming discovery ${outLink.kind} on ${outLink.node.key} from ${key}`
      );
    }
    for (const symLink of disc.symmetric) {
      assert.equal(symLink.direction, 'symmetric');
      const targetDisc = graph.discoveryByKey.get(symLink.node.key);
      assert.ok(
        targetDisc?.symmetric.some((rev) => rev.kind === symLink.kind && rev.node.key === key),
        `Missing symmetric discovery ${symLink.kind} on ${symLink.node.key} <-> ${key}`
      );
    }

    // Indirect PYQ invariants: once-per-exam, disjoint from direct uses, canonical intermediates
    const seenIndirectLeaves = new Set<string>();
    for (const link of indirect) {
      assert.equal(link.node.isPyq, true);
      assert.equal(seenIndirectLeaves.has(link.node.key), false, `Duplicate indirect PYQ ${link.node.key} on ${key}`);
      seenIndirectLeaves.add(link.node.key);
      assert.equal(useKeys.has(link.node.key), false, `Indirect PYQ ${link.node.key} overlaps direct usedBy on ${key}`);
      assert.ok(link.intermediates.length >= 1);
      assert.equal(link.intermediates[0].key, link.via.key);
      if (link.intermediates.length === 2) {
        multiIntermediateIndirectPairs += 1;
      }
      for (let i = 0; i < link.intermediates.length; i++) {
        const mid = link.intermediates[i];
        assert.equal(useKeys.has(mid.key), true, `Intermediate ${mid.key} must be direct usedBy of ${key}`);
        const midUses = graph.usedByByKey.get(mid.key) ?? [];
        assert.equal(
          midUses.some((u) => u.key === link.node.key),
          true,
          `Intermediate ${mid.key} must feed ${link.node.key}`
        );
        if (i > 0) {
          assert.ok(
            compareContentIds(link.intermediates[i - 1].key, mid.key) < 0,
            `Intermediates on ${key} -> ${link.node.key} must be strictly sorted by ContentId`
          );
        }
      }
    }

    if (deps.length === 0 && uses.length === 0) {
      if (discTotal > 0) {
        discoveryOnlyCount += 1;
      } else {
        isolatedKeys.push(key);
      }
    }

    if (item.chapter <= 11) {
      assert.ok(
        deps.length + uses.length + discTotal > 0,
        `Expected at least 1 dependency or discovery neighbor for ch${item.chapter}/${item.id}`
      );
    }
  }

  assert.deepEqual(authoredByKind, {
    requires: 783,
    appliesTo: 47,
    motivates: 194,
    generalizes: 15,
    alternativeOf: 5,
    commonlyConfusedWith: 5,
  });
  const totalAuthored = Object.values(authoredByKind).reduce((acc, n) => acc + n, 0);
  const discoveryAuthored = totalAuthored - authoredByKind.requires;
  assert.equal(totalAuthored, 1049);
  assert.equal(discoveryAuthored, 266);
  assert.equal(totalRequiresDeps, 783);
  assert.equal(totalRequiresUses, 783);
  assert.equal(totalDirectPyqs, 149);
  assert.equal(totalIndirectPyqs, 168);
  assert.equal(multiIntermediateIndirectPairs, 7);
  assert.equal(discoveryOnlyCount, 40);
  assert.equal(isolatedKeys.length, 5);
  assert.equal(
    isolatedKeys.every((k) => k.startsWith('12/')),
    true,
    `Only Ch.12 Ref items should be isolated; got ${isolatedKeys.join(', ')}`
  );
});

test('live catalog passes auditTypedRelationGraph and keeps forward discovery out of dependencies', () => {
  const graph = getCatalogProofGraph();
  const audit = auditTypedRelationGraph(ALL_PROOF_ITEMS, graph);

  assert.equal(audit.ok, true);
  assert.equal(audit.isAcyclic, true);
  assert.deepEqual(audit.cycles, []);
  assert.deepEqual(audit.forwardRequiresViolations, []);
  assert.deepEqual(audit.invalidTargets, []);
  assert.deepEqual(audit.issues, []);

  // Cross-chapter forward discovery links stay strictly in discovery and never enter dependsOn/usedBy
  const forwardDiscoveryPairs: Array<[number, string, number, string]> = [
    [3, 'we-3.17', 11, 'thm-11.4'],
    [2, 'l2.5', 11, 'we-11.16'],
    [9, 'thm-9.18', 11, 'thm-11.17'],
  ];
  for (const [srcCh, srcId, dstCh, dstId] of forwardDiscoveryPairs) {
    const srcHood = getProofNeighborhood(findExactProofItem(srcCh, srcId)!);
    const dstHood = getProofNeighborhood(findExactProofItem(dstCh, dstId)!);
    const srcKey = `${srcCh}/${srcId}`;
    const dstKey = `${dstCh}/${dstId}`;
    assert.equal(srcHood.dependsOn.some((d) => d.key === dstKey), false);
    assert.equal(srcHood.usedBy.some((u) => u.key === dstKey), false);
    assert.equal(dstHood.dependsOn.some((d) => d.key === srcKey), false);
    assert.equal(dstHood.usedBy.some((u) => u.key === srcKey), false);
    assert.equal(
      srcHood.discovery.outgoing.some((link) => link.kind === 'motivates' && link.node.key === dstKey),
      true,
      `Expected ${srcKey} motivates ${dstKey} in discovery.outgoing`
    );
    assert.equal(
      dstHood.discovery.incoming.some((link) => link.kind === 'motivates' && link.node.key === srcKey),
      true,
      `Expected ${dstKey} motivated by ${srcKey} in discovery.incoming`
    );
  }

  // All 22 Foundation Bridges motivate chapter items via discovery without becoming mandatory prerequisites
  const bridges = ALL_PROOF_ITEMS.filter((it) => it.kind === 'Bridge');
  assert.equal(bridges.length, 22);
  for (const b of bridges) {
    const hood = getProofNeighborhood(b);
    assert.equal(hood.dependsOn.length, 0);
    assert.equal(hood.usedBy.length, 0);
    assert.ok(
      hood.discovery.outgoing.length >= 2,
      `Expected Bridge ch${b.chapter}/${b.id} to motivate >=2 chapter items`
    );
  }

  // Verify curriculum pillars remain connected to the syllabus
  const pillars: Array<[number, string]> = [
    [1, 'thm-1.20'],
    [4, 'thm-4.16'],
    [5, 'thm-5.17'],
    [5, 'thm-5.18'],
    [6, 'thm-6.17'],
    [6, 'thm-6.18'],
    [7, 'thm-7.12'],
    [8, 'thm-8.13'],
    [9, 'thm-9.20'],
    [11, 'thm-11.16'],
    [11, 'thm-11.17'],
  ];
  for (const [ch, id] of pillars) {
    const item = findExactProofItem(ch, id);
    assert.ok(item, `Missing curriculum pillar ch${ch}/${id}`);
    const hood = getProofNeighborhood(item);
    const totalLinks =
      hood.dependsOn.length +
      hood.usedBy.length +
      hood.discovery.outgoing.length +
      hood.discovery.incoming.length +
      hood.discovery.symmetric.length;
    assert.ok(totalLinks >= 2, `Expected >=2 graph links on ch${ch}/${id}`);
  }
});

test('proofGraph orients landmark theorems, filters usedBy, and exposes all valid 2-hop intermediates', () => {
  assert.equal(isTheoryKind('Bridge'), true);
  assert.equal(isTheoryKind('Def'), true);
  assert.equal(isTheoryKind('Lem'), true);
  assert.equal(isTheoryKind('Thm'), true);
  assert.equal(isTheoryKind('WE'), false);
  assert.equal(isTheoryKind('L2'), false);
  assert.equal(isTheoryKind('Ref'), false);

  const euclid = findExactProofItem(1, 'thm-1.10')!;
  const euclidGraph = getProofNeighborhood(euclid);
  assert.deepEqual(
    euclidGraph.dependsOn.map((d) => d.key),
    ['1/lem-1.9', '1/thm-1.7']
  );
  assert.ok(euclidGraph.usedBy.some((u) => u.key === '1/thm-1.12'));
  assert.ok(
    euclidGraph.discovery.incoming.some(
      (link) => link.kind === 'motivates' && link.node.key === '1/bridge-1.0'
    )
  );

  // Verify a real corpus 2-intermediate indirect PYQ pair (1/def-1.1 -> 2/l2.9 via 1/thm-1.3 and 2/thm-2.4)
  const def11Graph = getProofNeighborhood(findExactProofItem(1, 'def-1.1')!);
  const toCh2L29 = def11Graph.indirectPyqs.find((link) => link.node.key === '2/l2.9');
  assert.ok(toCh2L29, 'Expected 1/def-1.1 to reach 2/l2.9 in 2 hops');
  assert.equal(toCh2L29.via.key, '1/thm-1.3');
  assert.deepEqual(
    toCh2L29.intermediates.map((mid) => mid.key),
    ['1/thm-1.3', '2/thm-2.4']
  );

  const primesGraph = getProofNeighborhood(findExactProofItem(2, 'def-2.1')!);
  assert.equal(primesGraph.dependsOn.length, 0);
  assert.ok(primesGraph.usedBy.some((u) => u.key === '2/thm-2.7'));

  const crtGraph = getProofNeighborhood(findExactProofItem(4, 'thm-4.7')!);
  assert.ok(crtGraph.dependsOn.some((d) => d.key === '4/thm-4.5'));
  assert.ok(crtGraph.usedBy.some((u) => u.key === '4/thm-4.8'));
  assert.equal(crtGraph.directPyqCount, 5);
  assert.equal(crtGraph.indirectPyqs.length, 2);
  assert.equal(crtGraph.totalPyqCount, 7);
  assert.equal(filterUsedByNodes(crtGraph, 'all').length, crtGraph.usedBy.length);
  assert.ok(filterUsedByNodes(crtGraph, 'theory').every((n) => n.isTheory));
  assert.equal(filterUsedByNodes(crtGraph, 'pyqs').length, crtGraph.directPyqCount);

  const ordersGraph = getProofNeighborhood(findExactProofItem(9, 'thm-9.2')!);
  assert.ok(ordersGraph.dependsOn.some((d) => d.key === '9/def-9.1'));
  assert.ok(ordersGraph.usedBy.some((u) => u.key === '9/thm-9.4'));
});

test('buildProofGraph uses explicit direction only, is invariant to ordering, preserves independent catalogs, and collects all 2-hop intermediates', () => {
  // Intentionally put a same-chapter L2 before/after a Def where the Thm explicitly requires an L2
  // to prove direction comes purely from authored `requires`, never from order, chapter, or kind.
  const syntheticItems: ProofSummary[] = [
    {
      chapter: 1,
      id: 'isolated-note',
      badge: 'Def 1.0',
      title: 'Isolated Note',
      kind: 'Def',
      stage: 'Thm',
      mode: 'algebraic',
    },
    {
      chapter: 1,
      id: 'base-lem',
      badge: 'Lem 1.1',
      title: 'Base Lemma',
      kind: 'Lem',
      stage: 'Thm',
      mode: 'algebraic',
      relations: [
        { kind: 'motivates', target: '1/bridge-idea' },
        { kind: 'commonlyConfusedWith', target: '1/mid-b' },
      ],
    },
    {
      chapter: 1,
      id: 'bridge-idea',
      badge: 'Bridge 1.0',
      title: 'Discovery-Only Bridge',
      kind: 'Bridge',
      stage: 'Thm',
      mode: 'algebraic',
      relations: [
        { kind: 'appliesTo', target: '2/exam-q' },
        { kind: 'motivates', target: '1/mid-b' },
      ],
    },
    {
      chapter: 1,
      id: 'mid-a',
      badge: 'WE 1.1',
      title: 'Canonical First Intermediate (WE kind)',
      kind: 'WE',
      stage: 'Ex',
      mode: 'algebraic',
      relations: [{ kind: 'requires', target: '1/base-lem' }],
    },
    {
      chapter: 1,
      id: 'mid-b',
      badge: 'Thm 1.2',
      title: 'Canonical Second Intermediate (Thm kind)',
      kind: 'Thm',
      stage: 'Thm',
      mode: 'algebraic',
      relations: [
        { kind: 'requires', target: '1/base-lem' },
        { kind: 'generalizes', target: '1/base-lem' },
        { kind: 'alternativeOf', target: '2/alt-method' },
      ],
    },
    {
      chapter: 2,
      id: 'alt-method',
      badge: 'Thm 2.1',
      title: 'Alternative Method',
      kind: 'Thm',
      stage: 'Thm',
      mode: 'algebraic',
      relations: [
        { kind: 'requires', target: '1/mid-b' },
        // External real-repo target absent from this synthetic catalog must be ignored by buildProofGraph
        { kind: 'requires', target: '1/thm-1.10' },
      ],
    },
    {
      chapter: 2,
      id: 'exam-q',
      badge: 'L2.1',
      title: 'Exam PYQ Problem Reached Via Two Intermediates',
      kind: 'L2',
      stage: 'L2',
      mode: 'algebraic',
      isPyq: true,
      relations: [
        { kind: 'requires', target: '1/mid-b' },
        { kind: 'requires', target: '1/mid-a' },
      ],
    },
    {
      chapter: 2,
      id: 'explicit-from-l2',
      badge: 'Thm 2.2',
      title: 'Explicit Same-Chapter Dependency On L2',
      kind: 'Thm',
      stage: 'Thm',
      mode: 'algebraic',
      relations: [{ kind: 'requires', target: '2/exam-q' }],
    },
  ];
  const pyqRows = [{ chapter: 2, targetId: 'exam-q', label: 'Demo Exam 2025 Q1' }];

  const forwardGraph = buildProofGraph(syntheticItems, pyqRows);
  const reversedItems = [...syntheticItems].reverse();
  const reversedGraph = buildProofGraph(reversedItems, pyqRows);

  for (const item of syntheticItems) {
    const forwardHood = getProofNeighborhoodFromGraph(forwardGraph, item);
    const reversedHood = getProofNeighborhoodFromGraph(reversedGraph, item);
    assert.deepEqual(
      forwardHood.dependsOn.map((node) => node.key),
      reversedHood.dependsOn.map((node) => node.key)
    );
    assert.deepEqual(
      forwardHood.usedBy.map((node) => node.key),
      reversedHood.usedBy.map((node) => node.key)
    );
    assert.deepEqual(
      forwardHood.indirectPyqs.map(
        (link) => `${link.node.key}@${link.via.key}[${link.intermediates.map((m) => m.key).join(',')}]`
      ),
      reversedHood.indirectPyqs.map(
        (link) => `${link.node.key}@${link.via.key}[${link.intermediates.map((m) => m.key).join(',')}]`
      )
    );
    assert.deepEqual(
      forwardHood.discovery.outgoing.map((link) => `${link.kind}:${link.node.key}`),
      reversedHood.discovery.outgoing.map((link) => `${link.kind}:${link.node.key}`)
    );
    assert.deepEqual(
      forwardHood.discovery.incoming.map((link) => `${link.kind}:${link.node.key}`),
      reversedHood.discovery.incoming.map((link) => `${link.kind}:${link.node.key}`)
    );
    assert.deepEqual(
      forwardHood.discovery.symmetric.map((link) => `${link.kind}:${link.node.key}`),
      reversedHood.discovery.symmetric.map((link) => `${link.kind}:${link.node.key}`)
    );
  }

  // Independent catalog: 2/alt-method must NOT resolve external repo item 1/thm-1.10
  const altMethodHood = getProofNeighborhoodFromGraph(forwardGraph, syntheticItems[5]);
  assert.deepEqual(
    altMethodHood.dependsOn.map((n) => n.key),
    ['1/mid-b']
  );

  // Explicit direction: Thm 2.2 explicitly requires L2.1 (never flipped by item kind)
  const explicitThmHood = getProofNeighborhoodFromGraph(forwardGraph, syntheticItems[7]);
  assert.deepEqual(
    explicitThmHood.dependsOn.map((n) => n.key),
    ['2/exam-q']
  );

  // Discovery-only node never gains dependency edges or PYQ counts from appliesTo/motivates
  const bridgeHood = getProofNeighborhoodFromGraph(forwardGraph, syntheticItems[2]);
  assert.deepEqual(bridgeHood.dependsOn, []);
  assert.deepEqual(bridgeHood.usedBy, []);
  assert.equal(bridgeHood.directPyqCount, 0);
  assert.equal(bridgeHood.totalPyqCount, 0);
  assert.deepEqual(bridgeHood.indirectPyqs, []);
  assert.deepEqual(
    bridgeHood.discovery.outgoing.map((link) => `${link.kind}:${link.node.key}`),
    ['appliesTo:2/exam-q', 'motivates:1/mid-b']
  );
  assert.deepEqual(
    bridgeHood.discovery.incoming.map((link) => `${link.kind}:${link.node.key}`),
    ['motivates:1/base-lem']
  );

  // Multi-intermediate 2-hop PYQ: once-per-exam count = 1, canonical via = 1/mid-a (despite WE vs Thm rank),
  // and link.intermediates holds both distinct intermediates in canonical ContentId order.
  const baseHood = getProofNeighborhoodFromGraph(forwardGraph, syntheticItems[1]);
  assert.equal(baseHood.directPyqCount, 0);
  assert.equal(baseHood.indirectPyqs.length, 1);
  assert.equal(baseHood.totalPyqCount, 1);
  assert.equal(baseHood.indirectPyqs[0].node.key, '2/exam-q');
  assert.equal(baseHood.indirectPyqs[0].via.key, '1/mid-a');
  assert.deepEqual(
    baseHood.indirectPyqs[0].intermediates.map((mid) => mid.key),
    ['1/mid-a', '1/mid-b']
  );

  // Isolated node stays completely clean
  const isolatedHood = getProofNeighborhoodFromGraph(forwardGraph, syntheticItems[0]);
  assert.deepEqual(isolatedHood.dependsOn, []);
  assert.deepEqual(isolatedHood.usedBy, []);
  assert.deepEqual(isolatedHood.indirectPyqs, []);
  assert.deepEqual(isolatedHood.discovery.outgoing, []);
  assert.deepEqual(isolatedHood.discovery.incoming, []);
  assert.deepEqual(isolatedHood.discovery.symmetric, []);
});

test('auditTypedRelationGraph catches malformed, ambiguous, noncanonical, wrong-chapter, missing, self, duplicate, symmetric-duplicate, forward requires, and closed cycles', () => {
  const invalidItems: ProofSummary[] = [
    {
      chapter: 1,
      id: 'l2.9',
      badge: 'L2.9',
      title: 'Chapter 1 Repeated Item',
      kind: 'L2',
      stage: 'L2',
      mode: 'live',
      liveModuleId: 'cone-alias',
      relations: [{ kind: 'alternativeOf', target: '2/l2.9' }],
    },
    {
      chapter: 2,
      id: 'l2.9',
      badge: 'L2.9',
      title: 'Chapter 2 Repeated Item',
      kind: 'L2',
      stage: 'L2',
      mode: 'algebraic',
      relations: [{ kind: 'alternativeOf', target: '1/l2.9' }],
    },
    {
      chapter: 1,
      id: 'bad-targets',
      badge: 'Thm 1.9',
      title: 'Invalid Target Catalog',
      kind: 'Thm',
      stage: 'Thm',
      mode: 'algebraic',
      relations: [
        null as unknown as NonNullable<ProofSummary['relations']>[number],
        { kind: 'dependsOn' as unknown as RelationKind, target: '1/l2.9' },
        { kind: 'requires', target: 'l2.9' as unknown as `${number}/${string}` },
        { kind: 'requires', target: 'ch1/l2.9' as unknown as `${number}/${string}` },
        { kind: 'requires', target: '1/cone-alias' },
        { kind: 'requires', target: '3/l2.9' },
        { kind: 'requires', target: '1/thm-1.10' },
        { kind: 'requires', target: '1/bad-targets' },
        { kind: 'requires', target: '1/l2.9' },
        { kind: 'requires', target: '1/l2.9' },
        { kind: 'requires', target: '2/l2.9' },
      ],
    },
    {
      chapter: 1,
      id: 'stem-node',
      badge: 'Lem 1.0',
      title: 'Stem Into Cycle',
      kind: 'Lem',
      stage: 'Thm',
      mode: 'algebraic',
      relations: [{ kind: 'requires', target: '1/cycle-alpha' }],
    },
    {
      chapter: 1,
      id: 'cycle-alpha',
      badge: 'Lem 1.1',
      title: 'Cycle Alpha',
      kind: 'Lem',
      stage: 'Thm',
      mode: 'algebraic',
      relations: [{ kind: 'requires', target: '1/cycle-beta' }],
    },
    {
      chapter: 1,
      id: 'cycle-beta',
      badge: 'Lem 1.2',
      title: 'Cycle Beta',
      kind: 'Lem',
      stage: 'Thm',
      mode: 'algebraic',
      relations: [{ kind: 'requires', target: '1/cycle-gamma' }],
    },
    {
      chapter: 1,
      id: 'cycle-gamma',
      badge: 'Lem 1.3',
      title: 'Cycle Gamma',
      kind: 'Lem',
      stage: 'Thm',
      mode: 'algebraic',
      relations: [{ kind: 'requires', target: '1/cycle-alpha' }],
    },
  ];

  const graph = buildProofGraph(invalidItems, []);
  const symmetricOnCh1 = getProofNeighborhoodFromGraph(graph, invalidItems[0]).discovery.symmetric;
  assert.deepEqual(
    symmetricOnCh1.map((link) => `${link.kind}:${link.node.key}`),
    ['alternativeOf:2/l2.9']
  );

  const audit = auditTypedRelationGraph(invalidItems, graph);
  assert.equal(audit.ok, false);
  assert.equal(audit.isAcyclic, false);
  assert.deepEqual(audit.forwardRequiresViolations, ['1/bad-targets requires 2/l2.9']);
  assert.deepEqual(audit.cycles, [['1/cycle-alpha', '1/cycle-beta', '1/cycle-gamma', '1/cycle-alpha']]);

  const hasIssue = (code: string, sourceId: string, field: string, target: string): boolean =>
    audit.issues.some(
      (issue) =>
        issue.code === code &&
        issue.sourceId === sourceId &&
        issue.field === field &&
        issue.target === target
    );

  assert.equal(hasIssue('malformed-relation', '1/bad-targets', 'relations[0]', 'null'), true);
  assert.equal(hasIssue('invalid-relation-kind', '1/bad-targets', 'relations[1].kind', '1/l2.9'), true);
  assert.equal(hasIssue('ambiguous-target', '1/bad-targets', 'relations[2].target', 'l2.9'), true);
  assert.equal(hasIssue('noncanonical-target', '1/bad-targets', 'relations[3].target', 'ch1/l2.9'), true);
  assert.equal(hasIssue('noncanonical-target', '1/bad-targets', 'relations[4].target', '1/cone-alias'), true);
  assert.equal(hasIssue('wrong-chapter-target', '1/bad-targets', 'relations[5].target', '3/l2.9'), true);
  assert.equal(hasIssue('missing-target', '1/bad-targets', 'relations[6].target', '1/thm-1.10'), true);
  assert.equal(hasIssue('self-relation', '1/bad-targets', 'relations[7].target', '1/bad-targets'), true);
  assert.equal(hasIssue('duplicate-relation', '1/bad-targets', 'relations[9]', '1/l2.9'), true);
  assert.equal(hasIssue('forward-requires', '1/bad-targets', 'relations[10].target', '2/l2.9'), true);
  assert.equal(hasIssue('duplicate-symmetric-relation', '2/l2.9', 'relations[0]', '1/l2.9'), true);
  assert.equal(
    audit.issues.some(
      (issue) =>
        issue.code === 'requires-cycle' &&
        issue.field === 'relations' &&
        issue.message.includes('1/cycle-alpha -> 1/cycle-beta -> 1/cycle-gamma -> 1/cycle-alpha')
    ),
    true
  );
});
