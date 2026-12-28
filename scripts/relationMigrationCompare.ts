import { pathToFileURL } from 'node:url';
import { ALL_PROOF_ITEMS } from '../src/data/catalogIndex.ts';
import { getContentId, type ContentId } from '../src/data/contentIdentity.ts';
import { pyqMeta } from '../src/data/pyqMeta.ts';
import type { ProofSummary } from '../src/data/types.ts';
import { getNextLearningRecommendation } from '../src/engine/learningPath.ts';
import {
  auditTypedRelationGraph,
  buildProofGraph,
  getProofNeighborhoodFromGraph,
  isTheoryKind,
} from '../src/engine/proofGraph.ts';
import baseline from '../tests/fixtures/phase1-baseline.json' with { type: 'json' };
import publishedPractice from '../tests/fixtures/phase1-practice.json' with { type: 'json' };
import {
  addedCurriculumItems,
  addedItemConnections,
  addedItemPrerequisites,
  addedPracticeChanges,
  additionalConnections,
  reclassifiedPairs,
  retiredCurriculumItems,
  reviewedPractice,
  type ReviewedRelation,
} from '../tests/fixtures/phase1-relations.ts';

type PublishedPair = typeof baseline.directedDependencyPairs[number];
type ExamLink = typeof baseline.directExamLinks[number] & { via?: string };
type ReviewedPair = PublishedPair & {
  source: ContentId;
  kind: ReviewedRelation[1];
  target: ContentId;
  reason: string;
};

const dependencyKey = (dependent: string, prerequisite: string) => `${dependent} -> ${prerequisite}`;
const examKey = (link: ExamLink) => `${link.from} -> ${link.examItem}`;
const discoveryKey = (source: string, kind: string, target: string) => `${source} ${kind} ${target}`;

function indexReviews(issues: string[]) {
  const pairs = new Map(baseline.directedDependencyPairs.map(pair => [
    dependencyKey(pair.dependent, pair.prerequisite), pair,
  ]));
  const changes = new Map<string, ReviewedPair>();
  for (const [source, kind, target, reason] of reclassifiedPairs) {
    const pair = pairs.get(dependencyKey(source, target)) ?? pairs.get(dependencyKey(target, source));
    if (!pair) {
      issues.push(`No original pair for ${discoveryKey(source, kind, target)}`);
      continue;
    }
    const key = dependencyKey(pair.dependent, pair.prerequisite);
    if (changes.has(key) || !reason.trim()) issues.push(`Duplicate or incomplete review for ${key}`);
    changes.set(key, { ...pair, source, kind, target, reason });
  }
  return { pairs, changes };
}

function compareExamLinks(
  previous: readonly ExamLink[],
  current: readonly ExamLink[],
  changes: ReadonlyMap<string, ReviewedPair>,
  retiredIds: ReadonlySet<string>,
  issues: string[],
) {
  const remaining = new Map(current.map(link => [examKey(link), link]));
  const removed = [];
  const viaChanged = [];
  if (remaining.size !== current.length) issues.push('Duplicate exam destinations in one neighborhood');
  for (const link of previous) {
    const key = examKey(link);
    const match = remaining.get(key);
    if (!match) {
      const retiredEndpoint =
        retiredIds.has(link.from) ||
        retiredIds.has(link.examItem) ||
        Boolean(link.via && retiredIds.has(link.via));
      const path = link.via
        ? [dependencyKey(link.via, link.from), dependencyKey(link.examItem, link.via)]
        : [dependencyKey(link.examItem, link.from)];
      const reviewedPairs = path.filter(edge => changes.has(edge));
      if (!reviewedPairs.length && !retiredEndpoint) issues.push(`Unexplained missing exam link ${key}`);
      removed.push({ ...link, reviewedPairs, retired: retiredEndpoint });
      continue;
    }
    remaining.delete(key);
    if ([...match.labels].sort().join('|') !== [...link.labels].sort().join('|')) {
      issues.push(`Changed exam labels for ${key}`);
    }
    if (link.via && match.via && link.via !== match.via) {
      viaChanged.push({ from: link.from, examItem: link.examItem, before: link.via, after: match.via });
    }
  }
  for (const key of remaining.keys()) issues.push(`Unreviewed new exam link ${key}`);
  return { baselineCount: previous.length, candidateCount: current.length, removed, added: [...remaining.values()], viaChanged };
}

export function compareMigrationAgainstBaseline(
  items: ProofSummary[] = ALL_PROOF_ITEMS,
  pyqRows = pyqMeta,
) {
  const graph = buildProofGraph(items, pyqRows);
  const audit = auditTypedRelationGraph(items);
  const issues = audit.issues.map(issue => issue.message);
  const { pairs, changes } = indexReviews(issues);
  const retiredIds = new Set<string>(Object.keys(retiredCurriculumItems));
  const expected = new Set(
    [...pairs.entries()]
      .filter(([key, pair]) => !changes.has(key) && !retiredIds.has(pair.dependent) && !retiredIds.has(pair.prerequisite))
      .map(([key]) => key),
  );
  const addedPrereqs = new Set(addedItemPrerequisites.map(
    ([dependent, prerequisite]) => dependencyKey(dependent, prerequisite),
  ));
  const discovery = new Set([...reclassifiedPairs, ...additionalConnections, ...addedItemConnections].map(
    ([source, kind, target]) => discoveryKey(source, kind, target),
  ));
  const originalIds = new Set(baseline.items.map(item => item.contentId).filter(id => !retiredIds.has(id)));
  const reviewedAddedIds = new Set<string>(addedCurriculumItems);
  const remainingAddedIds = new Set<string>(addedCurriculumItems);
  const practice = new Map<string, string>(Object.entries(publishedPractice));
  const expectedPractice = new Map<string, string>(Object.entries(reviewedPractice));
  const expectedAddedPractice = new Map(Object.entries(addedPracticeChanges));
  const practiceRecommendationDiffs = [];
  const addedPracticeRecommendationDiffs = [];
  const direct: ExamLink[] = [];
  const indirect: ExamLink[] = [];
  const chapters = new Map<number, ProofSummary[]>();
  let totalCandidatePairCount = 0;
  let preservedOwnedPairCount = 0;
  let addedPrerequisiteCount = 0;
  let discoveryCount = 0;
  let multipleRoutes = 0;

  for (const item of items) {
    const id = getContentId(item);
    if (!originalIds.delete(id) && !remainingAddedIds.delete(id)) {
      issues.push(`Unexpected or repeated item ${id}`);
    }
    const chapter = chapters.get(item.chapter) ?? [];
    chapter.push(item);
    chapters.set(item.chapter, chapter);
    for (const { kind, target } of item.relations ?? []) {
      if (kind === 'requires') continue;
      discoveryCount++;
      const key = discoveryKey(id, kind, target);
      if (!discovery.delete(key)) issues.push(`Unreviewed discovery link ${key}`);
    }
  }
  for (const id of originalIds) issues.push(`Missing published item ${id}`);
  for (const id of remainingAddedIds) issues.push(`Missing reviewed added item ${id}`);
  for (const key of discovery) issues.push(`Missing reviewed discovery link ${key}`);

  for (const item of items) {
    const id = getContentId(item);
    const neighborhood = getProofNeighborhoodFromGraph(graph, item);
    for (const prerequisite of neighborhood.dependsOn) {
      totalCandidatePairCount++;
      const key = dependencyKey(id, prerequisite.key);
      if (expected.delete(key)) preservedOwnedPairCount++;
      else if (addedPrereqs.delete(key)) addedPrerequisiteCount++;
      else issues.push(`Unreviewed prerequisite ${key}`);
    }
    for (const node of neighborhood.usedBy) {
      if (node.isPyq) direct.push({ from: id, examItem: node.key, labels: node.pyqLabels });
    }
    for (const { node, via, intermediates } of neighborhood.indirectPyqs) {
      if (intermediates.length > 1) multipleRoutes++;
      indirect.push({ from: id, examItem: node.key, via: via.key, labels: node.pyqLabels });
    }
    if (reviewedAddedIds.has(id)) continue;
    const { recommendedPractice } = getNextLearningRecommendation(item, chapters.get(item.chapter)!, neighborhood);
    const before = practice.get(id) ?? null;
    const after = recommendedPractice ? getContentId(recommendedPractice) : null;
    if (before === after) continue;
    const addedPracticeReview = before === null ? expectedAddedPractice.get(id) : undefined;
    if (addedPracticeReview && addedPracticeReview.after === after) {
      expectedAddedPractice.delete(id);
      addedPracticeRecommendationDiffs.push({ itemId: id, before, after, reason: addedPracticeReview.reason });
      continue;
    }
    const previousEdge = before && dependencyKey(before, id);
    if (!previousEdge || !changes.has(previousEdge) || expectedPractice.get(id) !== after) {
      issues.push(`Unreviewed practice change on ${id} from ${before} to ${after}`);
    }
    expectedPractice.delete(id);
    practiceRecommendationDiffs.push({ itemId: id, before, after, previousEdge });
  }

  for (const edge of expected) issues.push(`Missing prerequisite ${edge}`);
  for (const edge of addedPrereqs) issues.push(`Missing reviewed added prerequisite ${edge}`);
  for (const id of expectedPractice.keys()) issues.push(`Missing reviewed practice change on ${id}`);
  for (const id of expectedAddedPractice.keys()) issues.push(`Missing reviewed added practice change on ${id}`);
  const directExamComparison = compareExamLinks(baseline.directExamLinks, direct, changes, retiredIds, issues);
  const twoHopExamComparison = compareExamLinks(baseline.twoHopExamLinks, indirect, changes, retiredIds, issues);
  const theory = new Set<string>(items.filter(item => isTheoryKind(item.kind)).map(getContentId));
  for (const link of directExamComparison.removed) {
    if (theory.has(link.from)) issues.push(`Lost direct theory exam link ${examKey(link)}`);
  }

  return {
    ok: audit.ok && issues.length === 0,
    issues,
    baselineCommit: baseline.baselineCommit,
    migratedItemCount: items.length,
    addedItemCount: addedCurriculumItems.length - remainingAddedIds.size,
    retiredItemCount: retiredIds.size,
    totalBaselinePairCount: pairs.size,
    totalCandidatePairCount,
    preservedOwnedPairCount,
    addedPrerequisiteCount,
    discoveryCount,
    reclassifications: Object.fromEntries(changes),
    additionalConnections,
    addedItemConnections,
    directExamComparison,
    twoHopExamComparison,
    multipleRoutes,
    practiceRecommendationDiffs,
    addedPracticeRecommendationDiffs,
  };
}

export function formatMigrationComparisonReport(report: ReturnType<typeof compareMigrationAgainstBaseline>): string {
  const direct = report.directExamComparison;
  const indirect = report.twoHopExamComparison;
  return [
    `${report.ok ? 'PASS' : 'FAIL'}  ${report.migratedItemCount} items compared with ${report.baselineCommit}`,
    `${report.totalBaselinePairCount} published pairs, ${report.preservedOwnedPairCount} retained prerequisites, ${Object.keys(report.reclassifications).length} reclassified`,
    `${report.totalCandidatePairCount} prerequisites and ${report.discoveryCount} optional connections`,
    `Direct exam links  ${direct.baselineCount} -> ${direct.candidateCount}`,
    `Two-hop exam links  ${indirect.baselineCount} -> ${indirect.candidateCount} (${report.multipleRoutes} with multiple routes, ${indirect.viaChanged.length} changed first routes)`,
    `${report.practiceRecommendationDiffs.length} changed practice suggestions`,
    ...report.practiceRecommendationDiffs.map(change => `  ${change.itemId}  ${change.before} -> ${change.after}`),
    ...report.issues.map(issue => `  ERROR  ${issue}`),
  ].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const report = compareMigrationAgainstBaseline();
  console.log(process.argv.includes('--json') ? JSON.stringify(report, null, 2) : formatMigrationComparisonReport(report));
  if (!report.ok) process.exitCode = 1;
}
