import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_PROOF_ITEMS, resolveProofItem } from '../data/catalogIndex';
import {
  auditProofGraph,
  filterUsedByNodes,
  getCatalogProofGraph,
  getProofNeighborhood,
  getProofNodeKey,
} from './proofGraph';

test('proofGraph is antisymmetric, loop-free, and covers 100% of Ch.1-11 items', () => {
  const graph = getCatalogProofGraph();
  assert.equal(graph.nodesByKey.size, ALL_PROOF_ITEMS.length);

  for (const item of ALL_PROOF_ITEMS) {
    const key = getProofNodeKey(item);
    const deps = graph.dependsOnByKey.get(key) ?? [];
    const uses = graph.usedByByKey.get(key) ?? [];

    // Zero self-loops and zero overlap between dependsOn and usedBy
    const depKeys = new Set(deps.map((d) => d.key));
    const useKeys = new Set(uses.map((u) => u.key));
    assert.equal(depKeys.has(key), false, `Self-loop in dependsOn for ${key}`);
    assert.equal(useKeys.has(key), false, `Self-loop in usedBy for ${key}`);
    for (const dKey of depKeys) {
      assert.equal(useKeys.has(dKey), false, `Overlap between dependsOn and usedBy for ${key} <-> ${dKey}`);
      // Exact symmetry: if B is in dependsOn(A), then A must be in usedBy(B)
      const backUses = new Set((graph.usedByByKey.get(dKey) ?? []).map((u) => u.key));
      assert.equal(backUses.has(key), true, `Missing reverse usedBy edge ${dKey} -> ${key}`);
    }

    // Every Ch.1-11 item has at least one neighbor
    if (item.chapter <= 11) {
      assert.ok(
        deps.length + uses.length > 0,
        `Expected at least 1 graph neighbor for ch${item.chapter}/${item.id}`
      );
    }
  }
});

test('proofGraph is a strict chapter-monotonic DAG with zero forward-chapter violations and zero broken refs', () => {
  const graph = getCatalogProofGraph();
  const audit = auditProofGraph(ALL_PROOF_ITEMS, graph);

  assert.equal(audit.isAcyclic, true, 'Dependency graph must be acyclic');
  assert.deepEqual(audit.forwardChapterViolations, [], 'No item may depend on a strictly later chapter');
  assert.deepEqual(audit.brokenRefs, [], 'No catalog item may contain a broken ref');

  // Verify previously inverted cross-chapter edge (Ch.3 WE 3.17 vs Ch.11 Thm 11.4) is now strictly monotonic
  const we317 = resolveProofItem(3, 'we-3.17')!;
  const thm114 = resolveProofItem(11, 'thm-11.4')!;
  const we317Graph = getProofNeighborhood(we317);
  const thm114Graph = getProofNeighborhood(thm114);
  assert.equal(
    we317Graph.dependsOn.some((d) => d.key === '11/thm-11.4'),
    false,
    'Ch.3 WE 3.17 must not depend on Ch.11 Thm 11.4'
  );
  assert.equal(
    thm114Graph.dependsOn.some((d) => d.key === '3/we-3.17'),
    true,
    'Ch.11 Thm 11.4 should list Ch.3 WE 3.17 as an earlier prerequisite'
  );

  // Verify all curriculum pillars and newly added foundational theorems are wired cleanly into the graph
  const newPillars: Array<[number, string]> = [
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
  for (const [ch, id] of newPillars) {
    const item = resolveProofItem(ch, id);
    assert.ok(item, `Missing curriculum pillar ch${ch}/${id}`);
    const hood = getProofNeighborhood(item);
    assert.ok(hood.dependsOn.length >= 2, `Expected >=2 prerequisites on ch${ch}/${id}`);
  }

  // Verify all 20 Foundation Bridges sit at the base of their chapters and link forward cleanly
  const bridges = ALL_PROOF_ITEMS.filter((it) => it.kind === 'Bridge');
  assert.equal(bridges.length, 20);
  for (const b of bridges) {
    const hood = getProofNeighborhood(b);
    assert.ok(hood.usedBy.length >= 1, `Expected Bridge ch${b.chapter}/${b.id} to feed into >=1 chapter item`);
  }
});

test('proofGraph orients landmark theorems accurately (Euclid, Primes, CRT, Orders)', () => {
  const euclid = resolveProofItem(1, 'thm-1.10')!;
  const euclidGraph = getProofNeighborhood(euclid);
  const euclidDepIds = euclidGraph.dependsOn.map((d) => d.item.id);
  const euclidUseIds = euclidGraph.usedBy.map((u) => u.item.id);
  assert.ok(euclidDepIds.includes('lem-1.9'), 'Euclid depends on GCD invariance lemma');
  assert.ok(euclidDepIds.includes('thm-1.7'), 'Euclid depends on Division Algorithm');
  assert.ok(euclidUseIds.includes('thm-1.12'), 'Euclid is used by Bezout identity');

  const primesDef = resolveProofItem(2, 'def-2.1')!;
  const primesGraph = getProofNeighborhood(primesDef);
  assert.equal(primesGraph.dependsOn.length, 0, 'Foundational Def 2.1 has no earlier prerequisites');
  assert.ok(
    primesGraph.usedBy.some((u) => u.item.id === 'thm-2.7'),
    'Def 2.1 feeds into FTA (Thm 2.7)'
  );

  const crt = resolveProofItem(4, 'thm-4.7')!;
  const crtGraph = getProofNeighborhood(crt);
  assert.ok(crtGraph.dependsOn.some((d) => d.item.id === 'thm-4.5'));
  assert.ok(crtGraph.usedBy.some((u) => u.item.id === 'thm-4.8'));
  assert.ok(crtGraph.directPyqCount > 0, 'Thm 4.7 directly powers official ISI/CMI PYQs');
  assert.ok(
    crtGraph.usedBy.some((u) => u.isPyq && u.pyqLabels.length > 0),
    'PYQ nodes carry official ISI/CMI exam labels'
  );

  const orders = resolveProofItem(9, 'thm-9.2')!;
  const ordersGraph = getProofNeighborhood(orders);
  assert.ok(ordersGraph.dependsOn.some((d) => d.item.id === 'def-9.1'));
  assert.ok(ordersGraph.usedBy.some((u) => u.item.id === 'thm-9.4'));
});

test('proofGraph filters and 2-hop indirect PYQ reach avoid duplicates', () => {
  const euclid = resolveProofItem(1, 'thm-1.10')!;
  const euclidGraph = getProofNeighborhood(euclid);

  // Indirect PYQs never overlap direct usedBy nodes
  const directKeys = new Set(euclidGraph.usedBy.map((u) => u.key));
  for (const ind of euclidGraph.indirectPyqs) {
    assert.equal(ind.node.isPyq, true);
    assert.equal(directKeys.has(ind.node.key), false);
    assert.ok(directKeys.has(ind.via.key), 'Bridge node must be a direct usedBy neighbor');
  }

  const crt = resolveProofItem(4, 'thm-4.7')!;
  const crtGraph = getProofNeighborhood(crt);
  const theoryOnly = filterUsedByNodes(crtGraph, 'theory');
  const pyqsOnly = filterUsedByNodes(crtGraph, 'pyqs');
  const allUses = filterUsedByNodes(crtGraph, 'all');

  assert.equal(allUses.length, crtGraph.usedBy.length);
  assert.ok(theoryOnly.every((n) => n.isTheory));
  assert.ok(pyqsOnly.every((n) => n.isPyq));
  assert.equal(pyqsOnly.length, crtGraph.directPyqCount);
});
