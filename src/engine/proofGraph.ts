import { ALL_PROOF_ITEMS, findProofItemById } from '../data/catalogIndex';
import { pyqMeta, type PyqMetaEntry } from '../data/pyqMeta';
import type { PyqDirectoryRow } from '../data/ch12_pyqs';
import type { ItemKind, ProofSummary } from '../data/types';

export type UsedByFilter = 'all' | 'theory' | 'pyqs';

export interface GraphNodeInfo {
  key: string;
  item: ProofSummary;
  isTheory: boolean;
  isPyq: boolean;
  pyqLabels: string[];
  pyqTopic?: string;
}

export interface IndirectPyqLink {
  node: GraphNodeInfo;
  via: GraphNodeInfo;
}

export interface ProofNeighborhood {
  center: GraphNodeInfo;
  dependsOn: GraphNodeInfo[];
  usedBy: GraphNodeInfo[];
  indirectPyqs: IndirectPyqLink[];
  directPyqCount: number;
  theoryUsedByCount: number;
  totalPyqCount: number;
}

export interface ProofGraphIndex {
  nodesByKey: Map<string, GraphNodeInfo>;
  dependsOnByKey: Map<string, GraphNodeInfo[]>;
  usedByByKey: Map<string, GraphNodeInfo[]>;
  indirectPyqsByKey: Map<string, IndirectPyqLink[]>;
}

const EMPTY_NODES: GraphNodeInfo[] = [];
const EMPTY_INDIRECT: IndirectPyqLink[] = [];
const EMPTY_LABELS: string[] = [];

export function getProofNodeKey(item: Pick<ProofSummary, 'chapter' | 'id'>): string {
  return `${item.chapter}/${item.id.toLowerCase()}`;
}

function getKindTier(kind: ItemKind): number {
  switch (kind) {
    case 'Bridge':
      return -1;
    case 'Def':
      return 0;
    case 'Lem':
    case 'Thm':
      return 1;
    case 'WE':
      return 2;
    case 'L1':
    case 'L2':
    case 'L3':
      return 3;
    case 'Ref':
    default:
      return 4;
  }
}

export function isTheoryKind(kind: ItemKind): boolean {
  return kind === 'Bridge' || kind === 'Def' || kind === 'Lem' || kind === 'Thm';
}

type PyqRowLike = PyqMetaEntry | PyqDirectoryRow;

function getPyqLabel(row: PyqRowLike): string {
  return 'label' in row ? row.label : `${row.exam} ${row.year} ${row.paperQ}`;
}

/**
 * Decides whether `candidate` (at syllabus index `candOrder`) is a prerequisite (`dependsOn`)
 * or a downstream consumer (`usedBy`) of `subject` (at syllabus index `subjOrder`).
 */
function isPrerequisiteIdx(
  candidate: ProofSummary,
  candOrder: number,
  subject: ProofSummary,
  subjOrder: number
): boolean {
  const candRef = candidate.kind === 'Ref';
  const subjRef = subject.kind === 'Ref';
  if (candRef !== subjRef) return subjRef;

  if (candidate.chapter !== subject.chapter) {
    return candidate.chapter < subject.chapter;
  }

  const candTheory = isTheoryKind(candidate.kind);
  const subjTheory = isTheoryKind(subject.kind);
  if (candTheory !== subjTheory) return candTheory;

  if (candOrder !== subjOrder) return candOrder < subjOrder;
  return getKindTier(candidate.kind) < getKindTier(subject.kind);
}

function usedByRank(n: GraphNodeInfo): number {
  if (n.isPyq) return 0;
  if (n.isTheory) return 1;
  if (n.item.kind === 'WE') return 2;
  return 3;
}

/**
 * Fast regex-free local index resolver matching `findProofItemById(rawRef, preferredChapter)`.
 */
function resolveRefIndex(
  rawRef: string,
  preferredChapter: number,
  indexByChId: Map<string, number>,
  indexByChLive: Map<string, number>,
  indexByGlobalId: Map<string, number>,
  indexByGlobalLive: Map<string, number>
): number {
  const norm = rawRef.trim().toLowerCase();
  const slash = norm.indexOf('/');
  if (slash >= 3 && norm.charCodeAt(0) === 99 && norm.charCodeAt(1) === 104) {
    // "chN/id"
    const chNum = Number(norm.slice(2, slash));
    if (chNum >= 1 && chNum <= 12) {
      const key = `${chNum}/${norm.slice(slash + 1)}`;
      const hit = indexByChId.get(key) ?? indexByChLive.get(key);
      if (hit !== undefined) return hit;
    }
    return -1;
  }

  const sameKey = `${preferredChapter}/${norm}`;
  const sameHit = indexByChId.get(sameKey) ?? indexByChLive.get(sameKey);
  if (sameHit !== undefined) return sameHit;

  const globalHit = indexByGlobalId.get(norm) ?? indexByGlobalLive.get(norm);
  return globalHit !== undefined ? globalHit : -1;
}

/**
 * Builds the full directed proof dependency index across all catalog items using
 * dense integer indices, regex-free ref resolution, and Uint32Array visited stamps.
 */
export function buildProofGraph(
  items: ProofSummary[],
  pyqRows: readonly PyqRowLike[]
): ProofGraphIndex {
  const n = items.length;

  const keys = new Array<string>(n);
  const nodes = new Array<GraphNodeInfo>(n);
  const rawAdj = new Array<number[]>(n);
  const indexByChId = new Map<string, number>();
  const indexByChLive = new Map<string, number>();
  const indexByGlobalId = new Map<string, number>();
  const indexByGlobalLive = new Map<string, number>();
  const nodesByKey = new Map<string, GraphNodeInfo>();

  for (let idx = 0; idx < n; idx++) {
    const item = items[idx];
    const idLower = item.id.toLowerCase();
    const key = `${item.chapter}/${idLower}`;
    keys[idx] = key;
    rawAdj[idx] = [];

    if (!indexByChId.has(key)) indexByChId.set(key, idx);
    if (!indexByGlobalId.has(idLower)) indexByGlobalId.set(idLower, idx);
    if (item.liveModuleId) {
      const liveLower = item.liveModuleId.toLowerCase();
      const chLiveKey = `${item.chapter}/${liveLower}`;
      if (!indexByChLive.has(chLiveKey)) indexByChLive.set(chLiveKey, idx);
      if (!indexByGlobalLive.has(liveLower)) indexByGlobalLive.set(liveLower, idx);
    }

    const node: GraphNodeInfo = {
      key,
      item,
      isTheory: isTheoryKind(item.kind),
      isPyq: Boolean(item.isPyq),
      pyqLabels: EMPTY_LABELS,
    };
    nodes[idx] = node;
    nodesByKey.set(key, node);
  }

  // Attach PYQ labels directly onto dense nodes (zero extra string maps)
  for (let i = 0; i < pyqRows.length; i++) {
    const row = pyqRows[i];
    const key = `${row.chapter}/${row.targetId.toLowerCase()}`;
    const idx = indexByChId.get(key);
    if (idx === undefined) continue;
    const node = nodes[idx];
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

  // Collect undirected edges using fast local index lookup (zero regex, zero catalog scan)
  for (let srcIdx = 0; srcIdx < n; srcIdx++) {
    const item = items[srcIdx];
    const refs = item.refs;
    if (!refs || refs.length === 0) continue;
    const srcAdj = rawAdj[srcIdx];
    for (let r = 0; r < refs.length; r++) {
      const dstIdx = resolveRefIndex(
        refs[r],
        item.chapter,
        indexByChId,
        indexByChLive,
        indexByGlobalId,
        indexByGlobalLive
      );
      if (dstIdx < 0 || dstIdx === srcIdx) continue;
      srcAdj.push(dstIdx);
      rawAdj[dstIdx].push(srcIdx);
    }
  }

  const usesIdx = new Array<number[]>(n);
  const pyqUsesIdx = new Array<number[] | null>(n);
  const edgeStamp = new Uint32Array(n);
  let stamp = 0;

  const dependsOnByKey = new Map<string, GraphNodeInfo[]>();
  const usedByByKey = new Map<string, GraphNodeInfo[]>();

  for (let i = 0; i < n; i++) {
    const raw = rawAdj[i];
    if (raw.length === 0) {
      usesIdx[i] = [];
      pyqUsesIdx[i] = null;
      dependsOnByKey.set(keys[i], EMPTY_NODES);
      usedByByKey.set(keys[i], EMPTY_NODES);
      continue;
    }

    stamp++;
    const deps: number[] = [];
    const uses: number[] = [];
    let pyqUses: number[] | null = null;
    const subj = items[i];

    for (let j = 0; j < raw.length; j++) {
      const nb = raw[j];
      if (edgeStamp[nb] === stamp) continue;
      edgeStamp[nb] = stamp;
      if (isPrerequisiteIdx(items[nb], nb, subj, i)) {
        deps.push(nb);
      } else {
        uses.push(nb);
        if (nodes[nb].isPyq) {
          if (!pyqUses) pyqUses = [nb];
          else pyqUses.push(nb);
        }
      }
    }

    if (deps.length > 1) deps.sort((a, b) => a - b);
    if (uses.length > 1) {
      uses.sort((a, b) => {
        const rDiff = usedByRank(nodes[a]) - usedByRank(nodes[b]);
        return rDiff !== 0 ? rDiff : a - b;
      });
    }

    usesIdx[i] = uses;
    pyqUsesIdx[i] = pyqUses;

    if (deps.length === 0) {
      dependsOnByKey.set(keys[i], EMPTY_NODES);
    } else {
      const depNodes = new Array<GraphNodeInfo>(deps.length);
      for (let k = 0; k < deps.length; k++) depNodes[k] = nodes[deps[k]];
      dependsOnByKey.set(keys[i], depNodes);
    }

    if (uses.length === 0) {
      usedByByKey.set(keys[i], EMPTY_NODES);
    } else {
      const useNodes = new Array<GraphNodeInfo>(uses.length);
      for (let k = 0; k < uses.length; k++) useNodes[k] = nodes[uses[k]];
      usedByByKey.set(keys[i], useNodes);
    }
  }

  // Compute 2-hop downstream PYQs iterating ONLY over pre-filtered `pyqUsesIdx[midIdx]`
  const indirectPyqsByKey = new Map<string, IndirectPyqLink[]>();
  const hopStamp = new Uint32Array(n);
  let hStamp = 0;

  for (let i = 0; i < n; i++) {
    const directUses = usesIdx[i];
    if (directUses.length === 0) {
      indirectPyqsByKey.set(keys[i], EMPTY_INDIRECT);
      continue;
    }

    // Fast check: do ANY direct uses have downstream PYQs?
    let anySecondHop = false;
    for (let j = 0; j < directUses.length; j++) {
      if (pyqUsesIdx[directUses[j]] !== null) {
        anySecondHop = true;
        break;
      }
    }
    if (!anySecondHop) {
      indirectPyqsByKey.set(keys[i], EMPTY_INDIRECT);
      continue;
    }

    hStamp++;
    hopStamp[i] = hStamp;
    for (let j = 0; j < directUses.length; j++) {
      hopStamp[directUses[j]] = hStamp;
    }

    let indirectPairs: Array<{ leafIdx: number; viaIdx: number }> | null = null;
    for (let j = 0; j < directUses.length; j++) {
      const midIdx = directUses[j];
      const hop2Pyqs = pyqUsesIdx[midIdx];
      if (!hop2Pyqs) continue;
      for (let k = 0; k < hop2Pyqs.length; k++) {
        const leafIdx = hop2Pyqs[k];
        if (hopStamp[leafIdx] === hStamp) continue;
        hopStamp[leafIdx] = hStamp;
        if (!indirectPairs) indirectPairs = [{ leafIdx, viaIdx: midIdx }];
        else indirectPairs.push({ leafIdx, viaIdx: midIdx });
      }
    }

    if (!indirectPairs) {
      indirectPyqsByKey.set(keys[i], EMPTY_INDIRECT);
      continue;
    }

    if (indirectPairs.length > 1) {
      indirectPairs.sort((a, b) => a.leafIdx - b.leafIdx);
    }

    const indirect = new Array<IndirectPyqLink>(indirectPairs.length);
    for (let k = 0; k < indirectPairs.length; k++) {
      indirect[k] = {
        node: nodes[indirectPairs[k].leafIdx],
        via: nodes[indirectPairs[k].viaIdx],
      };
    }
    indirectPyqsByKey.set(keys[i], indirect);
  }

  return {
    nodesByKey,
    dependsOnByKey,
    usedByByKey,
    indirectPyqsByKey,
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

export function getProofNeighborhood(item: ProofSummary): ProofNeighborhood {
  const key = getProofNodeKey(item);
  const cached = neighborhoodCache.get(key);
  if (cached) return cached;

  const graph = getCatalogProofGraph();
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

  let directPyqCount = 0;
  let theoryUsedByCount = 0;
  for (let i = 0; i < usedBy.length; i++) {
    if (usedBy[i].isPyq) directPyqCount++;
    if (usedBy[i].isTheory) theoryUsedByCount++;
  }

  const result: ProofNeighborhood = {
    center,
    dependsOn,
    usedBy,
    indirectPyqs,
    directPyqCount,
    theoryUsedByCount,
    totalPyqCount: directPyqCount + indirectPyqs.length,
  };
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

export interface ProofGraphAudit {
  isAcyclic: boolean;
  forwardChapterViolations: string[];
  brokenRefs: string[];
}

/**
 * Audits the directed proof graph for DAG acyclicity, chapter-monotonic prerequisite
 * orientation, and zero dangling `refs` across all catalog items.
 */
export function auditProofGraph(
  items: ProofSummary[],
  graph: ProofGraphIndex
): ProofGraphAudit {
  const brokenRefs: string[] = [];
  for (const item of items) {
    for (const rawRef of item.refs ?? []) {
      if (!findProofItemById(rawRef, item.chapter)) {
        brokenRefs.push(`${getProofNodeKey(item)} -> ${rawRef}`);
      }
    }
  }

  const forwardChapterViolations: string[] = [];
  for (const item of items) {
    const key = getProofNodeKey(item);
    for (const dep of graph.dependsOnByKey.get(key) ?? []) {
      if (dep.item.chapter > item.chapter) {
        forwardChapterViolations.push(`${key} dependsOn ${dep.key}`);
      }
    }
  }

  // 3-color DFS cycle detection (0 = unvisited, 1 = active stack, 2 = finished)
  const color = new Map<string, number>();
  let hasCycle = false;
  const dfs = (u: string) => {
    color.set(u, 1);
    for (const v of graph.usedByByKey.get(u) ?? []) {
      const state = color.get(v.key) ?? 0;
      if (state === 1) {
        hasCycle = true;
      } else if (state === 0) {
        dfs(v.key);
      }
    }
    color.set(u, 2);
  };
  for (const item of items) {
    const k = getProofNodeKey(item);
    if ((color.get(k) ?? 0) === 0) dfs(k);
  }

  return {
    isAcyclic: !hasCycle,
    forwardChapterViolations,
    brokenRefs,
  };
}
