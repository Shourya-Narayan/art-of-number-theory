import { ALL_PROOF_ITEMS } from '../data/catalogIndex';
import {
  buildContentIdentityIndex,
  compareContentIds,
  findExactContentIndex,
  getContentId,
  isValidChapterNumber,
  isValidLocalId,
  LOCAL_ID_PATTERN,
  parseContentId,
  type ContentId,
  type ContentIdentityIndex,
} from '../data/contentIdentity';
import { pyqMeta, type PyqMetaEntry } from '../data/pyqMeta';
import type { PyqDirectoryRow } from '../data/ch12_pyqs';
import {
  RELATION_KINDS,
  isRelationKind,
  isSymmetricRelationKind,
  type ItemKind,
  type ProofSummary,
  type RelationKind,
} from '../data/types';

export type UsedByFilter = 'all' | 'theory' | 'pyqs';
export type DirectedDiscoveryRelationKind = 'appliesTo' | 'motivates' | 'generalizes';
export type DiscoveryRelationKind = Exclude<RelationKind, 'requires'>;

export interface DiscoveryRelationLink {
  kind: DiscoveryRelationKind;
  direction: 'outgoing' | 'incoming' | 'symmetric';
  node: GraphNodeInfo;
}

export interface ProofDiscoveryRelations {
  outgoing: DiscoveryRelationLink[];
  incoming: DiscoveryRelationLink[];
  symmetric: DiscoveryRelationLink[];
}

export interface GraphNodeInfo {
  key: ContentId;
  item: ProofSummary;
  isTheory: boolean;
  isPyq: boolean;
  pyqLabels: string[];
  pyqTopic?: string;
}

export interface IndirectPyqLink {
  node: GraphNodeInfo;
  via: GraphNodeInfo;
  intermediates: GraphNodeInfo[];
}

export interface ProofNeighborhood {
  center: GraphNodeInfo;
  dependsOn: GraphNodeInfo[];
  usedBy: GraphNodeInfo[];
  indirectPyqs: IndirectPyqLink[];
  directPyqCount: number;
  theoryUsedByCount: number;
  totalPyqCount: number;
  discovery: ProofDiscoveryRelations;
}

export interface ProofGraphIndex {
  nodesByKey: Map<string, GraphNodeInfo>;
  dependsOnByKey: Map<string, GraphNodeInfo[]>;
  usedByByKey: Map<string, GraphNodeInfo[]>;
  indirectPyqsByKey: Map<string, IndirectPyqLink[]>;
  discoveryByKey: Map<string, ProofDiscoveryRelations>;
}

const EMPTY_NODES: GraphNodeInfo[] = [];
const EMPTY_INDIRECT: IndirectPyqLink[] = [];
const EMPTY_LABELS: string[] = [];
const EMPTY_DISCOVERY_LINKS: DiscoveryRelationLink[] = [];
const EMPTY_DISCOVERY: ProofDiscoveryRelations = {
  outgoing: EMPTY_DISCOVERY_LINKS,
  incoming: EMPTY_DISCOVERY_LINKS,
  symmetric: EMPTY_DISCOVERY_LINKS,
};

export function getProofNodeKey(item: Pick<ProofSummary, 'chapter' | 'id'>): ContentId {
  return getContentId(item);
}

export function isTheoryKind(kind: ItemKind): boolean {
  return kind === 'Bridge' || kind === 'Def' || kind === 'Lem' || kind === 'Thm';
}

type PyqRowLike = PyqMetaEntry | PyqDirectoryRow;

function getPyqLabel(row: PyqRowLike): string {
  return 'label' in row ? row.label : `${row.exam} ${row.year} ${row.paperQ}`;
}

function usedByRank(n: GraphNodeInfo): number {
  if (n.isPyq) return 0;
  if (n.isTheory) return 1;
  if (n.item.kind === 'WE') return 2;
  return 3;
}

interface InitializedGraphNodes {
  identityIndex: ContentIdentityIndex<ProofSummary>;
  keys: ContentId[];
  nodes: GraphNodeInfo[];
  nodesByKey: Map<string, GraphNodeInfo>;
}

function initializeGraphNodes(
  items: readonly ProofSummary[],
  pyqRows: readonly PyqRowLike[]
): InitializedGraphNodes {
  const itemCount = items.length;
  const identityIndex = buildContentIdentityIndex(items);
  const keys = new Array<ContentId>(itemCount);
  const nodes = new Array<GraphNodeInfo>(itemCount);
  const nodesByKey = new Map<string, GraphNodeInfo>();

  for (let itemIndex = 0; itemIndex < itemCount; itemIndex++) {
    const item = items[itemIndex];
    const key = getContentId(item);
    keys[itemIndex] = key;

    const node: GraphNodeInfo = {
      key,
      item,
      isTheory: isTheoryKind(item.kind),
      isPyq: Boolean(item.isPyq),
      pyqLabels: EMPTY_LABELS,
    };
    nodes[itemIndex] = node;
    nodesByKey.set(key, node);
  }

  for (let rowIndex = 0; rowIndex < pyqRows.length; rowIndex++) {
    const row = pyqRows[rowIndex];
    const matchedIndex = findExactContentIndex(identityIndex, row.chapter, row.targetId);
    if (matchedIndex < 0) continue;
    const node = nodes[matchedIndex];
    const label = getPyqLabel(row);
    if (node.pyqLabels === EMPTY_LABELS) {
      node.pyqLabels = [label];
      node.isPyq = true;
    } else if (!node.pyqLabels.includes(label)) {
      node.pyqLabels.push(label);
    }
    if (row.topicTag && !node.pyqTopic) {
      node.pyqTopic = row.topicTag;
    }
  }

  return { identityIndex, keys, nodes, nodesByKey };
}

function finalizeDependencyGraph(
  nodes: readonly GraphNodeInfo[],
  keys: readonly ContentId[],
  rawDepsByNode: readonly number[][],
  rawUsesByNode: readonly number[][]
): Pick<ProofGraphIndex, 'dependsOnByKey' | 'usedByByKey' | 'indirectPyqsByKey'> {
  const itemCount = nodes.length;
  const usesIdx = new Array<number[]>(itemCount);
  const pyqUsesIdx = new Array<number[] | null>(itemCount);
  const depStamp = new Uint32Array(itemCount);
  const useStamp = new Uint32Array(itemCount);
  let stamp = 0;

  const compareByCanonicalKey = (leftIndex: number, rightIndex: number): number =>
    compareContentIds(keys[leftIndex], keys[rightIndex]);

  const dependsOnByKey = new Map<string, GraphNodeInfo[]>();
  const usedByByKey = new Map<string, GraphNodeInfo[]>();

  for (let nodeIndex = 0; nodeIndex < itemCount; nodeIndex++) {
    const rawDeps = rawDepsByNode[nodeIndex];
    const rawUses = rawUsesByNode[nodeIndex];
    stamp++;

    const deps: number[] = [];
    for (let depPos = 0; depPos < rawDeps.length; depPos++) {
      const depIndex = rawDeps[depPos];
      if (depIndex === nodeIndex || depStamp[depIndex] === stamp) continue;
      depStamp[depIndex] = stamp;
      deps.push(depIndex);
    }

    const uses: number[] = [];
    let pyqUses: number[] | null = null;
    for (let usePos = 0; usePos < rawUses.length; usePos++) {
      const useIndex = rawUses[usePos];
      if (useIndex === nodeIndex || useStamp[useIndex] === stamp) continue;
      useStamp[useIndex] = stamp;
      uses.push(useIndex);
      if (nodes[useIndex].isPyq) {
        if (!pyqUses) pyqUses = [useIndex];
        else pyqUses.push(useIndex);
      }
    }

    if (deps.length > 1) deps.sort(compareByCanonicalKey);
    if (uses.length > 1) {
      uses.sort((leftIndex, rightIndex) => {
        const rankDiff = usedByRank(nodes[leftIndex]) - usedByRank(nodes[rightIndex]);
        return rankDiff !== 0 ? rankDiff : compareByCanonicalKey(leftIndex, rightIndex);
      });
    }
    if (pyqUses && pyqUses.length > 1) {
      pyqUses.sort(compareByCanonicalKey);
    }

    usesIdx[nodeIndex] = uses;
    pyqUsesIdx[nodeIndex] = pyqUses;

    if (deps.length === 0) {
      dependsOnByKey.set(keys[nodeIndex], EMPTY_NODES);
    } else {
      const depNodes = new Array<GraphNodeInfo>(deps.length);
      for (let depPos = 0; depPos < deps.length; depPos++) depNodes[depPos] = nodes[deps[depPos]];
      dependsOnByKey.set(keys[nodeIndex], depNodes);
    }

    if (uses.length === 0) {
      usedByByKey.set(keys[nodeIndex], EMPTY_NODES);
    } else {
      const useNodes = new Array<GraphNodeInfo>(uses.length);
      for (let usePos = 0; usePos < uses.length; usePos++) useNodes[usePos] = nodes[uses[usePos]];
      usedByByKey.set(keys[nodeIndex], useNodes);
    }
  }

  const indirectPyqsByKey = new Map<string, IndirectPyqLink[]>();
  const directExcludeStamp = new Uint32Array(itemCount);
  let currentExcludeStamp = 0;

  for (let nodeIndex = 0; nodeIndex < itemCount; nodeIndex++) {
    const directUses = usesIdx[nodeIndex];
    if (directUses.length === 0) {
      indirectPyqsByKey.set(keys[nodeIndex], EMPTY_INDIRECT);
      continue;
    }

    let anySecondHop = false;
    for (let directPos = 0; directPos < directUses.length; directPos++) {
      if (pyqUsesIdx[directUses[directPos]] !== null) {
        anySecondHop = true;
        break;
      }
    }
    if (!anySecondHop) {
      indirectPyqsByKey.set(keys[nodeIndex], EMPTY_INDIRECT);
      continue;
    }

    currentExcludeStamp++;
    directExcludeStamp[nodeIndex] = currentExcludeStamp;
    for (let directPos = 0; directPos < directUses.length; directPos++) {
      directExcludeStamp[directUses[directPos]] = currentExcludeStamp;
    }

    let intermediatesByLeaf: Map<number, number[]> | null = null;
    for (let directPos = 0; directPos < directUses.length; directPos++) {
      const midIdx = directUses[directPos];
      const hop2Pyqs = pyqUsesIdx[midIdx];
      if (!hop2Pyqs) continue;
      for (let leafPos = 0; leafPos < hop2Pyqs.length; leafPos++) {
        const leafIdx = hop2Pyqs[leafPos];
        if (directExcludeStamp[leafIdx] === currentExcludeStamp) continue;
        if (!intermediatesByLeaf) {
          intermediatesByLeaf = new Map<number, number[]>([[leafIdx, [midIdx]]]);
        } else {
          const existingMids = intermediatesByLeaf.get(leafIdx);
          if (existingMids) existingMids.push(midIdx);
          else intermediatesByLeaf.set(leafIdx, [midIdx]);
        }
      }
    }

    if (!intermediatesByLeaf || intermediatesByLeaf.size === 0) {
      indirectPyqsByKey.set(keys[nodeIndex], EMPTY_INDIRECT);
      continue;
    }

    const sortedLeafIndices = [...intermediatesByLeaf.keys()].sort(compareByCanonicalKey);
    const indirect = new Array<IndirectPyqLink>(sortedLeafIndices.length);
    for (let leafPos = 0; leafPos < sortedLeafIndices.length; leafPos++) {
      const leafIdx = sortedLeafIndices[leafPos];
      const midIndices = intermediatesByLeaf.get(leafIdx)!;
      if (midIndices.length > 1) {
        midIndices.sort(compareByCanonicalKey);
      }
      const intermediates = new Array<GraphNodeInfo>(midIndices.length);
      for (let midPos = 0; midPos < midIndices.length; midPos++) {
        intermediates[midPos] = nodes[midIndices[midPos]];
      }
      indirect[leafPos] = {
        node: nodes[leafIdx],
        via: intermediates[0],
        intermediates,
      };
    }
    indirectPyqsByKey.set(keys[nodeIndex], indirect);
  }

  return {
    dependsOnByKey,
    usedByByKey,
    indirectPyqsByKey,
  };
}

function compareDiscoveryLinks(
  leftLink: DiscoveryRelationLink,
  rightLink: DiscoveryRelationLink
): number {
  const kindDiff = RELATION_KINDS.indexOf(leftLink.kind) - RELATION_KINDS.indexOf(rightLink.kind);
  if (kindDiff !== 0) return kindDiff;
  return compareContentIds(leftLink.node.key, rightLink.node.key);
}

/**
 * Builds the explicit typed proof relationship graph across the supplied items.
 * Only authored `requires` relations enter `dependsOn`, `usedBy`, and PYQ reach;
 * all other typed relations stay separated under `discoveryByKey`.
 */
export function buildProofGraph(
  items: readonly ProofSummary[],
  pyqRows: readonly PyqRowLike[]
): ProofGraphIndex {
  const itemCount = items.length;
  const { identityIndex, keys, nodes, nodesByKey } = initializeGraphNodes(items, pyqRows);
  const rawDepsByNode = new Array<number[]>(itemCount);
  const rawUsesByNode = new Array<number[]>(itemCount);
  const outgoingByNode = new Array<DiscoveryRelationLink[]>(itemCount);
  const incomingByNode = new Array<DiscoveryRelationLink[]>(itemCount);
  const symmetricByNode = new Array<DiscoveryRelationLink[]>(itemCount);
  const seenOutgoing = new Array<Set<string>>(itemCount);
  const seenIncoming = new Array<Set<string>>(itemCount);
  const seenSymmetric = new Array<Set<string>>(itemCount);

  for (let nodeIndex = 0; nodeIndex < itemCount; nodeIndex++) {
    rawDepsByNode[nodeIndex] = [];
    rawUsesByNode[nodeIndex] = [];
    outgoingByNode[nodeIndex] = [];
    incomingByNode[nodeIndex] = [];
    symmetricByNode[nodeIndex] = [];
    seenOutgoing[nodeIndex] = new Set<string>();
    seenIncoming[nodeIndex] = new Set<string>();
    seenSymmetric[nodeIndex] = new Set<string>();
  }

  for (let sourceIndex = 0; sourceIndex < itemCount; sourceIndex++) {
    const sourceItem = items[sourceIndex];
    const rawRelations = (sourceItem as { relations?: unknown }).relations;
    if (!Array.isArray(rawRelations) || rawRelations.length === 0) continue;

    for (let relationIndex = 0; relationIndex < rawRelations.length; relationIndex++) {
      const relationEntry = rawRelations[relationIndex];
      if (!relationEntry || typeof relationEntry !== 'object' || Array.isArray(relationEntry)) {
        continue;
      }
      const rawKind = (relationEntry as { kind?: unknown }).kind;
      const rawTarget = (relationEntry as { target?: unknown }).target;
      if (typeof rawKind !== 'string' || !isRelationKind(rawKind)) continue;
      if (typeof rawTarget !== 'string') continue;
      const parsedTarget = parseContentId(rawTarget);
      if (!parsedTarget || parsedTarget.contentId !== rawTarget) continue;
      const targetIndex = identityIndex.byContentId.get(parsedTarget.contentId);
      if (targetIndex === undefined || targetIndex === sourceIndex) continue;

      if (rawKind === 'requires') {
        rawDepsByNode[sourceIndex].push(targetIndex);
        rawUsesByNode[targetIndex].push(sourceIndex);
        continue;
      }

      if (isSymmetricRelationKind(rawKind)) {
        const forwardKey = `${rawKind}|${keys[targetIndex]}`;
        if (!seenSymmetric[sourceIndex].has(forwardKey)) {
          seenSymmetric[sourceIndex].add(forwardKey);
          symmetricByNode[sourceIndex].push({
            kind: rawKind,
            direction: 'symmetric',
            node: nodes[targetIndex],
          });
        }
        const reverseKey = `${rawKind}|${keys[sourceIndex]}`;
        if (!seenSymmetric[targetIndex].has(reverseKey)) {
          seenSymmetric[targetIndex].add(reverseKey);
          symmetricByNode[targetIndex].push({
            kind: rawKind,
            direction: 'symmetric',
            node: nodes[sourceIndex],
          });
        }
        continue;
      }

      const outgoingKey = `${rawKind}|${keys[targetIndex]}`;
      if (!seenOutgoing[sourceIndex].has(outgoingKey)) {
        seenOutgoing[sourceIndex].add(outgoingKey);
        outgoingByNode[sourceIndex].push({
          kind: rawKind,
          direction: 'outgoing',
          node: nodes[targetIndex],
        });
      }
      const incomingKey = `${rawKind}|${keys[sourceIndex]}`;
      if (!seenIncoming[targetIndex].has(incomingKey)) {
        seenIncoming[targetIndex].add(incomingKey);
        incomingByNode[targetIndex].push({
          kind: rawKind,
          direction: 'incoming',
          node: nodes[sourceIndex],
        });
      }
    }
  }

  const dependencyMaps = finalizeDependencyGraph(nodes, keys, rawDepsByNode, rawUsesByNode);

  const discoveryByKey = new Map<string, ProofDiscoveryRelations>();
  for (let nodeIndex = 0; nodeIndex < itemCount; nodeIndex++) {
    const outgoing = outgoingByNode[nodeIndex];
    const incoming = incomingByNode[nodeIndex];
    const symmetric = symmetricByNode[nodeIndex];
    if (outgoing.length === 0 && incoming.length === 0 && symmetric.length === 0) {
      discoveryByKey.set(keys[nodeIndex], EMPTY_DISCOVERY);
      continue;
    }
    if (outgoing.length > 1) outgoing.sort(compareDiscoveryLinks);
    if (incoming.length > 1) incoming.sort(compareDiscoveryLinks);
    if (symmetric.length > 1) symmetric.sort(compareDiscoveryLinks);
    discoveryByKey.set(keys[nodeIndex], {
      outgoing: outgoing.length > 0 ? outgoing : EMPTY_DISCOVERY_LINKS,
      incoming: incoming.length > 0 ? incoming : EMPTY_DISCOVERY_LINKS,
      symmetric: symmetric.length > 0 ? symmetric : EMPTY_DISCOVERY_LINKS,
    });
  }

  return {
    nodesByKey,
    ...dependencyMaps,
    discoveryByKey,
  };
}

let cachedGraph: ProofGraphIndex | null = null;
const neighborhoodCache = new Map<string, ProofNeighborhood>();

export function getCatalogProofGraph(): ProofGraphIndex {
  if (!cachedGraph) {
    cachedGraph = buildProofGraph(ALL_PROOF_ITEMS, pyqMeta);
  }
  return cachedGraph;
}

export function getProofNeighborhoodFromGraph(
  graph: ProofGraphIndex,
  item: ProofSummary
): ProofNeighborhood {
  const key = getProofNodeKey(item);
  const center =
    graph.nodesByKey.get(key) ?? {
      key,
      item,
      isTheory: isTheoryKind(item.kind),
      isPyq: Boolean(item.isPyq),
      pyqLabels: [],
    };
  const dependsOn = graph.dependsOnByKey.get(key) ?? EMPTY_NODES;
  const usedBy = graph.usedByByKey.get(key) ?? EMPTY_NODES;
  const indirectPyqs = graph.indirectPyqsByKey.get(key) ?? EMPTY_INDIRECT;
  const discovery = graph.discoveryByKey.get(key) ?? EMPTY_DISCOVERY;

  let directPyqCount = 0;
  let theoryUsedByCount = 0;
  for (let usePos = 0; usePos < usedBy.length; usePos++) {
    if (usedBy[usePos].isPyq) directPyqCount++;
    if (usedBy[usePos].isTheory) theoryUsedByCount++;
  }

  return {
    center,
    dependsOn,
    usedBy,
    indirectPyqs,
    directPyqCount,
    theoryUsedByCount,
    totalPyqCount: directPyqCount + indirectPyqs.length,
    discovery,
  };
}

export function getProofNeighborhood(item: ProofSummary): ProofNeighborhood {
  const key = getProofNodeKey(item);
  const cached = neighborhoodCache.get(key);
  if (cached) return cached;

  const result = getProofNeighborhoodFromGraph(getCatalogProofGraph(), item);
  neighborhoodCache.set(key, result);
  return result;
}

export function filterUsedByNodes(
  neighborhood: ProofNeighborhood,
  filter: UsedByFilter
): GraphNodeInfo[] {
  switch (filter) {
    case 'theory':
      return neighborhood.usedBy.filter((n) => n.isTheory);
    case 'pyqs':
      return neighborhood.usedBy.filter((n) => n.isPyq);
    case 'all':
    default:
      return neighborhood.usedBy;
  }
}

export type TypedRelationIssueCode =
  | 'malformed-relations'
  | 'malformed-relation'
  | 'invalid-relation-kind'
  | 'ambiguous-target'
  | 'noncanonical-target'
  | 'wrong-chapter-target'
  | 'missing-target'
  | 'self-relation'
  | 'duplicate-relation'
  | 'duplicate-symmetric-relation'
  | 'forward-requires'
  | 'requires-cycle';

export interface TypedRelationIssue {
  code: TypedRelationIssueCode;
  sourceId: string;
  field: string;
  target: string;
  message: string;
  cyclePath?: ContentId[];
}

export interface TypedRelationGraphAudit {
  ok: boolean;
  isAcyclic: boolean;
  cycles: ContentId[][];
  forwardRequiresViolations: string[];
  invalidTargets: TypedRelationIssue[];
  issues: TypedRelationIssue[];
}

function collectUniqueSortedContentIds(
  identityIndex: ContentIdentityIndex<ProofSummary>,
  indices: readonly number[]
): ContentId[] {
  const uniqueIds = new Set<ContentId>();
  for (let pos = 0; pos < indices.length; pos++) {
    uniqueIds.add(getContentId(identityIndex.items[indices[pos]]));
  }
  return [...uniqueIds].sort(compareContentIds);
}

function diagnoseTypedRelationTarget(
  identityIndex: ContentIdentityIndex<ProofSummary>,
  sourceId: string,
  field: string,
  rawTarget: unknown
):
  | { ok: true; targetId: ContentId; targetItem: ProofSummary }
  | { ok: false; issue: TypedRelationIssue } {
  if (typeof rawTarget !== 'string' || rawTarget.trim().length === 0) {
    return {
      ok: false,
      issue: {
        code: 'noncanonical-target',
        sourceId,
        field,
        target: String(rawTarget ?? ''),
        message: `Relation target on ${sourceId} (${field}) must be a canonical ContentId "<chapter>/<localId>"`,
      },
    };
  }

  const parsedTarget = parseContentId(rawTarget);
  if (!parsedTarget || parsedTarget.contentId !== rawTarget) {
    const trimmed = rawTarget.trim();
    if (!trimmed.includes('/') && LOCAL_ID_PATTERN.test(trimmed)) {
      const normalizedBare = trimmed.toLowerCase();
      const bareMatches = collectUniqueSortedContentIds(identityIndex, [
        ...(identityIndex.byGlobalLocalId.get(normalizedBare) ?? []),
        ...(identityIndex.byGlobalAlias.get(normalizedBare) ?? []),
      ]);
      if (bareMatches.length > 1) {
        return {
          ok: false,
          issue: {
            code: 'ambiguous-target',
            sourceId,
            field,
            target: rawTarget,
            message: `Ambiguous unqualified target "${rawTarget}" on ${sourceId} matches ${bareMatches.join(', ')}`,
          },
        };
      }
      if (bareMatches.length === 1) {
        return {
          ok: false,
          issue: {
            code: 'noncanonical-target',
            sourceId,
            field,
            target: rawTarget,
            message: `Unqualified target "${rawTarget}" on ${sourceId} must use canonical ContentId "${bareMatches[0]}"`,
          },
        };
      }
    }
    return {
      ok: false,
      issue: {
        code: 'noncanonical-target',
        sourceId,
        field,
        target: rawTarget,
        message: `Noncanonical target "${rawTarget}" on ${sourceId} (expected normalized "<1..12>/<lowercase-local-id>")`,
      },
    };
  }

  const exactIndex = identityIndex.byContentId.get(parsedTarget.contentId);
  if (exactIndex !== undefined) {
    return {
      ok: true,
      targetId: parsedTarget.contentId,
      targetItem: identityIndex.items[exactIndex],
    };
  }

  const chapterAliasHits = identityIndex.byChapterAlias.get(parsedTarget.contentId);
  if (chapterAliasHits && chapterAliasHits.length > 0) {
    const aliasOwners = collectUniqueSortedContentIds(identityIndex, chapterAliasHits);
    if (aliasOwners.length > 1) {
      return {
        ok: false,
        issue: {
          code: 'ambiguous-target',
          sourceId,
          field,
          target: rawTarget,
          message: `Ambiguous renderer-alias target "${rawTarget}" on ${sourceId} matches ${aliasOwners.join(', ')}`,
        },
      };
    }
    return {
      ok: false,
      issue: {
        code: 'noncanonical-target',
        sourceId,
        field,
        target: rawTarget,
        message: `Renderer-alias target "${rawTarget}" on ${sourceId} must use canonical ContentId "${aliasOwners[0]}"`,
      },
    };
  }

  const globalMatches = collectUniqueSortedContentIds(identityIndex, [
    ...(identityIndex.byGlobalLocalId.get(parsedTarget.localId) ?? []),
    ...(identityIndex.byGlobalAlias.get(parsedTarget.localId) ?? []),
  ]);
  if (globalMatches.length > 0) {
    return {
      ok: false,
      issue: {
        code: 'wrong-chapter-target',
        sourceId,
        field,
        target: rawTarget,
        message: `Target "${rawTarget}" on ${sourceId} does not exist in chapter ${parsedTarget.chapter} (exists at ${globalMatches.join(', ')})`,
      },
    };
  }

  return {
    ok: false,
    issue: {
      code: 'missing-target',
      sourceId,
      field,
      target: rawTarget,
      message: `Target "${rawTarget}" on ${sourceId} does not exist in the supplied items`,
    },
  };
}

function canonicalCycleSignature(cyclePath: readonly ContentId[]): string {
  const core = cyclePath.slice(0, -1);
  if (core.length === 0) return '';
  let bestIndex = 0;
  for (let pos = 1; pos < core.length; pos++) {
    if (compareContentIds(core[pos], core[bestIndex]) < 0) {
      bestIndex = pos;
    }
  }
  const rotated = [...core.slice(bestIndex), ...core.slice(0, bestIndex)];
  return rotated.join(' -> ');
}

export function auditTypedRelationGraph(
  items: readonly ProofSummary[],
  suppliedGraph?: ProofGraphIndex
): TypedRelationGraphAudit {
  const identityIndex = buildContentIdentityIndex(items);
  const issues: TypedRelationIssue[] = [];
  const invalidTargets: TypedRelationIssue[] = [];
  const forwardRequiresViolations: string[] = [];
  const seenSymmetricOwners = new Map<string, string>();
  const requiresTargetsBySource = new Map<ContentId, ContentId[]>();

  for (let itemIndex = 0; itemIndex < items.length; itemIndex++) {
    const sourceItem = items[itemIndex];
    const hasValidIdentity =
      isValidChapterNumber(sourceItem.chapter) && isValidLocalId(sourceItem.id);
    const sourceId = hasValidIdentity
      ? getContentId(sourceItem)
      : `${String(sourceItem.chapter)}/${String(sourceItem.id ?? '')}`;
    const rawRelations = (sourceItem as { relations?: unknown }).relations;
    if (rawRelations === undefined) continue;
    if (!Array.isArray(rawRelations)) {
      issues.push({
        code: 'malformed-relations',
        sourceId,
        field: 'relations',
        target: String(rawRelations),
        message: `Field relations on ${sourceId} must be an array`,
      });
      continue;
    }

    const seenOnSource = new Set<string>();
    for (let relationIndex = 0; relationIndex < rawRelations.length; relationIndex++) {
      const rawRelation = rawRelations[relationIndex];
      const fieldPrefix = `relations[${relationIndex}]`;
      if (!rawRelation || typeof rawRelation !== 'object' || Array.isArray(rawRelation)) {
        issues.push({
          code: 'malformed-relation',
          sourceId,
          field: fieldPrefix,
          target: String(rawRelation),
          message: `Relation entry ${fieldPrefix} on ${sourceId} must be an object with kind and target`,
        });
        continue;
      }

      const rawKind = (rawRelation as { kind?: unknown }).kind;
      const rawTarget = (rawRelation as { target?: unknown }).target;
      const validKind = typeof rawKind === 'string' && isRelationKind(rawKind);
      if (!validKind) {
        issues.push({
          code: 'invalid-relation-kind',
          sourceId,
          field: `${fieldPrefix}.kind`,
          target: String(rawTarget ?? ''),
          message: `Invalid relation kind "${String(rawKind ?? '')}" on ${sourceId} (allowed: ${RELATION_KINDS.join(', ')})`,
        });
      }

      const targetCheck = diagnoseTypedRelationTarget(
        identityIndex,
        sourceId,
        `${fieldPrefix}.target`,
        rawTarget
      );
      if (!targetCheck.ok) {
        issues.push(targetCheck.issue);
        invalidTargets.push(targetCheck.issue);
        continue;
      }

      const { targetId, targetItem } = targetCheck;
      if (targetId === sourceId) {
        const selfIssue: TypedRelationIssue = {
          code: 'self-relation',
          sourceId,
          field: `${fieldPrefix}.target`,
          target: targetId,
          message: `Self-relation "${targetId}" on ${sourceId} is not allowed`,
        };
        issues.push(selfIssue);
        invalidTargets.push(selfIssue);
        continue;
      }

      if (!validKind) continue;

      const relationKind: RelationKind = rawKind;
      const edgeKey = `${relationKind}|${targetId}`;
      if (seenOnSource.has(edgeKey)) {
        issues.push({
          code: 'duplicate-relation',
          sourceId,
          field: fieldPrefix,
          target: targetId,
          message: `Duplicate ${relationKind} relation from ${sourceId} to ${targetId}`,
        });
        continue;
      }
      seenOnSource.add(edgeKey);

      if (isSymmetricRelationKind(relationKind)) {
        const pairKey =
          compareContentIds(sourceId, targetId) < 0
            ? `${relationKind}|${sourceId}|${targetId}`
            : `${relationKind}|${targetId}|${sourceId}`;
        const existingOwner = seenSymmetricOwners.get(pairKey);
        if (existingOwner) {
          issues.push({
            code: 'duplicate-symmetric-relation',
            sourceId,
            field: fieldPrefix,
            target: targetId,
            message: `Symmetric ${relationKind} relation between ${sourceId} and ${targetId} is already authored on ${existingOwner}`,
          });
        } else {
          seenSymmetricOwners.set(pairKey, sourceId);
        }
        continue;
      }

      if (relationKind === 'requires') {
        if (hasValidIdentity && targetItem.chapter > sourceItem.chapter) {
          const summary = `${sourceId} requires ${targetId}`;
          forwardRequiresViolations.push(summary);
          issues.push({
            code: 'forward-requires',
            sourceId,
            field: `${fieldPrefix}.target`,
            target: targetId,
            message: `Forward-chapter requires relation from ${sourceId} to later chapter item ${targetId}`,
          });
        }
        if (hasValidIdentity) {
          const sourceContentId = sourceId as ContentId;
          const existingTargets = requiresTargetsBySource.get(sourceContentId);
          if (existingTargets) {
            existingTargets.push(targetId);
          } else {
            requiresTargetsBySource.set(sourceContentId, [targetId]);
          }
        }
      }
    }
  }

  if (suppliedGraph) {
    for (const [sourceKey, depNodes] of suppliedGraph.dependsOnByKey) {
      const sourceId = sourceKey as ContentId;
      const existingTargets = requiresTargetsBySource.get(sourceId) ?? [];
      const mergedTargets = new Set<ContentId>(existingTargets);
      for (let depPos = 0; depPos < depNodes.length; depPos++) {
        mergedTargets.add(depNodes[depPos].key);
      }
      if (mergedTargets.size > 0) {
        requiresTargetsBySource.set(sourceId, [...mergedTargets]);
      }
    }
  }

  const sortedSources = [...requiresTargetsBySource.keys()].sort(compareContentIds);
  for (let sourcePos = 0; sourcePos < sortedSources.length; sourcePos++) {
    const sourceId = sortedSources[sourcePos];
    const targetList = requiresTargetsBySource.get(sourceId);
    if (targetList && targetList.length > 1) {
      targetList.sort(compareContentIds);
    }
  }

  const visitState = new Map<ContentId, number>();
  const activeStack: ContentId[] = [];
  const activeIndexById = new Map<ContentId, number>();
  const seenCycleSignatures = new Set<string>();
  const cycles: ContentId[][] = [];

  const exploreRequires = (currentId: ContentId): void => {
    visitState.set(currentId, 1);
    activeIndexById.set(currentId, activeStack.length);
    activeStack.push(currentId);

    const targetIds = requiresTargetsBySource.get(currentId) ?? [];
    for (let targetPos = 0; targetPos < targetIds.length; targetPos++) {
      const targetId = targetIds[targetPos];
      const state = visitState.get(targetId) ?? 0;
      if (state === 1) {
        const cycleStart = activeIndexById.get(targetId) ?? 0;
        const cyclePath: ContentId[] = [...activeStack.slice(cycleStart), targetId];
        const signature = canonicalCycleSignature(cyclePath);
        if (!seenCycleSignatures.has(signature)) {
          seenCycleSignatures.add(signature);
          cycles.push(cyclePath);
          issues.push({
            code: 'requires-cycle',
            sourceId: currentId,
            field: 'relations',
            target: targetId,
            message: `Typed requires cycle detected: ${cyclePath.join(' -> ')}`,
            cyclePath,
          });
        }
      } else if (state === 0) {
        exploreRequires(targetId);
      }
    }

    activeStack.pop();
    activeIndexById.delete(currentId);
    visitState.set(currentId, 2);
  };

  for (let sourcePos = 0; sourcePos < sortedSources.length; sourcePos++) {
    const sourceId = sortedSources[sourcePos];
    if ((visitState.get(sourceId) ?? 0) === 0) {
      exploreRequires(sourceId);
    }
  }

  return {
    ok: issues.length === 0,
    isAcyclic: cycles.length === 0,
    cycles,
    forwardRequiresViolations,
    invalidTargets,
    issues,
  };
}
