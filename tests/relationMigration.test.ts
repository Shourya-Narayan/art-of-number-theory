import assert from 'node:assert/strict';
import test from 'node:test';
import { compareMigrationAgainstBaseline, formatMigrationComparisonReport } from '../scripts/relationMigrationCompare.ts';
import { ALL_PROOF_ITEMS, findProofItemByContentId } from '../src/data/catalogIndex.ts';
import { getContentId, type ContentId } from '../src/data/contentIdentity.ts';
import { pyqMeta } from '../src/data/pyqMeta.ts';
import { isSymmetricRelationKind, type ProofSummary } from '../src/data/types.ts';
import {
  buildProofGraph,
  getProofNeighborhood,
  getProofNeighborhoodFromGraph,
  type ProofNeighborhood,
} from '../src/engine/proofGraph.ts';
import { reviewedPractice } from './fixtures/phase1-relations.ts';
import publishedPractice from './fixtures/phase1-practice.json' with { type: 'json' };

function lookup(id: ContentId) {
  const item = findProofItemByContentId(id);
  assert.ok(item, id);
  return item;
}

function withItem(id: ContentId, update: (item: ProofSummary) => ProofSummary) {
  return ALL_PROOF_ITEMS.map(item => getContentId(item) === id ? update(item) : item);
}

test('every published pair and changed recommendation is accounted for by the final graph', () => {
  const report = compareMigrationAgainstBaseline();
  assert.ok(report.ok, formatMigrationComparisonReport(report));
  assert.equal(report.baselineCommit, 'a93b6fe');
  assert.equal(report.migratedItemCount, 552);
  assert.equal(report.addedItemCount, 22);
  assert.equal(report.retiredItemCount, 1);
  assert.equal(report.totalBaselinePairCount, 995);
  assert.equal(report.totalCandidatePairCount, 785);
  assert.equal(report.preservedOwnedPairCount, 747);
  assert.equal(report.addedPrerequisiteCount, 38);
  assert.equal(report.discoveryCount, 272);
  const changes = Object.values(report.reclassifications);
  assert.equal(changes.length, 246);
  const owners = Array<number>(12).fill(0);
  for (const pair of changes) {
    owners[lookup(pair.dependent as ContentId).chapter - 1]++;
    assert.ok(pair.reason.trim().length > 0);
    assert.deepEqual(new Set([pair.source, pair.target]), new Set([pair.dependent, pair.prerequisite]));
  }
  assert.deepEqual(owners, [14, 21, 13, 18, 24, 26, 19, 26, 31, 24, 30, 0]);
  assert.deepEqual(['reversed-only', 'reciprocal', 'dependency-only'].map(
    kind => changes.filter(pair => pair.authoring === kind).length,
  ), [87, 96, 63]);

  assert.equal(Object.keys(publishedPractice).length, 187);
  assert.equal(report.practiceRecommendationDiffs.length, 9);
  assert.equal(report.addedPracticeRecommendationDiffs.length, 2);
  for (const change of report.practiceRecommendationDiffs) {
    assert.equal(change.after, reviewedPractice[change.itemId]);
    assert.ok(change.previousEdge && report.reclassifications[change.previousEdge]);
  }
  const direct = report.directExamComparison;
  const indirect = report.twoHopExamComparison;
  assert.deepEqual([direct.baselineCount, direct.candidateCount, direct.removed.length], [188, 149, 39]);
  assert.deepEqual([indirect.baselineCount, indirect.candidateCount, indirect.removed.length], [309, 164, 145]);
  assert.equal(report.multipleRoutes, 7);
  for (const link of [...direct.removed, ...indirect.removed]) {
    assert.ok(link.reviewedPairs.length || link.retired);
    for (const edge of link.reviewedPairs) assert.ok(report.reclassifications[edge], edge);
  }
  for (const link of direct.removed) assert.ok(['WE', 'L1', 'L2'].includes(lookup(link.from as ContentId).kind));
  assert.equal(indirect.viaChanged.length, 3);
  for (const change of indirect.viaChanged) {
    const routes = getProofNeighborhood(lookup(change.from as ContentId)).indirectPyqs;
    const link = routes.find(route => route.node.key === change.examItem);
    assert.ok(link);
    assert.equal(link.via.key, change.after);
    assert.ok(link.intermediates.some(node => node.key === change.before));
  }
});

function snapshot(neighborhood: ProofNeighborhood) {
  const { center, dependsOn, usedBy, indirectPyqs, discovery } = neighborhood;
  return {
    center: center.key,
    dependsOn: dependsOn.map(node => node.key),
    usedBy: usedBy.map(node => node.key),
    via: indirectPyqs.map(link => [link.node.key, link.via.key, ...link.intermediates.map(node => node.key)]),
    discovery: [...discovery.outgoing, ...discovery.incoming, ...discovery.symmetric]
      .map(link => [link.direction, link.kind, link.node.key]),
  };
}

test('every public neighborhood matches the authored directions and both input orders', () => {
  const reversed = [...ALL_PROOF_ITEMS].reverse().map(item => ({
    ...item, relations: item.relations && [...item.relations].reverse(),
  }));
  const graph = buildProofGraph(reversed, pyqMeta);
  let optionalOnly = 0;
  const isolated = [];
  for (const item of ALL_PROOF_ITEMS) {
    const id = getContentId(item);
    assert.ok(!('refs' in item), id);
    const neighborhood = getProofNeighborhood(item);
    const actual = snapshot(neighborhood);
    assert.deepEqual(snapshot(getProofNeighborhoodFromGraph(graph, item)), actual, id);
    const required = (item.relations ?? []).filter(link => link.kind === 'requires').map(link => link.target);
    assert.deepEqual([...actual.dependsOn].sort(), required.sort(), id);
    if (!actual.dependsOn.length && !actual.usedBy.length) {
      if (actual.discovery.length) optionalOnly++;
      else isolated.push(id);
    }

    for (const { kind, target } of item.relations ?? []) {
      const inverse = getProofNeighborhood(lookup(target));
      if (kind === 'requires') {
        assert.equal(inverse.usedBy.filter(node => node.key === id).length, 1, id);
      } else {
        const symmetric = isSymmetricRelationKind(kind);
        const forward = symmetric ? neighborhood.discovery.symmetric : neighborhood.discovery.outgoing;
        const backward = symmetric ? inverse.discovery.symmetric : inverse.discovery.incoming;
        assert.equal(forward.filter(link => link.kind === kind && link.node.key === target).length, 1, id);
        assert.equal(backward.filter(link => link.kind === kind && link.node.key === id).length, 1, target);
      }
    }

    const direct = neighborhood.usedBy.filter(node => node.isPyq);
    const exams = new Set(direct.map(node => node.key));
    const routes = new Map<ContentId, Set<ContentId>>();
    for (const via of neighborhood.usedBy) {
      for (const leaf of getProofNeighborhood(via.item).usedBy) {
        if (!leaf.isPyq || exams.has(leaf.key) || leaf.key === id) continue;
        const intermediates = routes.get(leaf.key) ?? new Set<ContentId>();
        intermediates.add(via.key);
        routes.set(leaf.key, intermediates);
      }
    }
    assert.equal(neighborhood.directPyqCount, exams.size, id);
    assert.equal(neighborhood.totalPyqCount, exams.size + routes.size, id);
    for (const link of neighborhood.indirectPyqs) {
      const intermediates = routes.get(link.node.key);
      assert.ok(intermediates, id);
      assert.equal(link.via.key, link.intermediates[0].key);
      assert.equal(link.intermediates.length, intermediates.size, id);
      assert.deepEqual(new Set(link.intermediates.map(node => node.key)), intermediates, id);
      routes.delete(link.node.key);
    }
    assert.equal(routes.size, 0, id);
  }
  assert.equal(optionalOnly, 40);
  assert.equal(isolated.length, 5);
  assert.ok(isolated.every(id => id.startsWith('12/')));
});

test('chapter boundaries keep optional illustrations separate from genuine proof steps', () => {
  for (const [source, target] of [
    ['3/we-3.17', '11/thm-11.4'],
    ['3/thm-3.9', '8/thm-8.5'],
    ['9/thm-9.18', '11/thm-11.17'],
    ['2/l2.5', '11/we-11.16'],
    ['10/thm-10.16', '10/thm-10.18'],
  ] as const) {
    const neighborhood = getProofNeighborhood(lookup(target));
    assert.ok(neighborhood.discovery.incoming.some(link => link.kind === 'motivates' && link.node.key === source));
    assert.ok(!neighborhood.dependsOn.some(node => node.key === source));
  }
  for (const [dependent, prerequisite] of [
    ['1/thm-1.10', '1/lem-1.9'],
    ['3/l2.17', '3/we-3.20'],
    ['8/thm-8.13', '2/l3.4'],
    ['10/thm-10.22', '4/thm-4.7'],
    ['10/we-10.30', '4/thm-4.7'],
    ['11/l3.3', '11/we-11.20'],
  ] as const) {
    assert.ok(getProofNeighborhood(lookup(dependent)).dependsOn.some(node => node.key === prerequisite));
  }
});

test('comparison rejects lost links, unreviewed edges, changed exam labels and new practice choices', () => {
  const removed = withItem('1/l2.7', item => ({ ...item, relations: [] }));
  const dropped = compareMigrationAgainstBaseline(removed);
  assert.equal(dropped.ok, false);
  assert.match(dropped.issues.join('\n'), /Missing prerequisite 1\/l2\.7 -> 1\/def-1\.6/);
  assert.match(dropped.issues.join('\n'), /Unexplained missing exam link 1\/def-1\.6 -> 1\/l2\.7/);
  assert.match(dropped.issues.join('\n'), /Lost direct theory exam link 1\/def-1\.6/);
  assert.match(dropped.issues.join('\n'), /Unreviewed practice change on 1\/def-1\.6/);

  const wrongKind = withItem('1/bridge-1.0', item => ({
    ...item, relations: [{ kind: 'appliesTo', target: '1/thm-1.10' }],
  }));
  const changed = compareMigrationAgainstBaseline(wrongKind);
  assert.equal(changed.ok, false);
  assert.ok(changed.issues.includes('Missing reviewed discovery link 1/bridge-1.0 motivates 1/thm-1.10'));
  assert.ok(changed.issues.includes('Unreviewed discovery link 1/bridge-1.0 appliesTo 1/thm-1.10'));

  const extra = withItem('1/thm-1.10', item => ({
    ...item, relations: [...(item.relations ?? []), { kind: 'requires', target: '1/bridge-1.0' }],
  }));
  assert.ok(compareMigrationAgainstBaseline(extra).issues.includes('Unreviewed prerequisite 1/thm-1.10 -> 1/bridge-1.0'));
  const retagged = pyqMeta.map(row => row.chapter === 1 && row.targetId === 'l2.7'
    ? { ...row, label: 'Incorrect exam' } : row);
  assert.ok(compareMigrationAgainstBaseline(ALL_PROOF_ITEMS, retagged).issues.includes('Changed exam labels for 1/def-1.6 -> 1/l2.7'));
});
