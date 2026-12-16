import { ALL_PROOF_ITEMS } from '../src/data/catalogIndex.ts';
import {
  buildContentIdentityIndex,
  compareContentIds,
  findExactContentItem,
  getContentId,
  isValidChapterNumber,
  isValidLocalId,
  normalizeLocalId,
  parseContentId,
  toContentId,
  type ContentId,
  type ContentIdentityIndex,
} from '../src/data/contentIdentity.ts';
import {
  CH12_ALL_PYQ_ROWS,
  CH12_FORMULA_CARDS,
  CH12_SPRINT_DAYS,
  CH12_SPRINT_WEEKS,
  CH12_TRIGGER_SIGNALS,
} from '../src/data/ch12.ts';
import { LEARNING_AIDS } from '../src/data/learningAids.ts';
import { pyqMeta, type PyqMetaEntry } from '../src/data/pyqMeta.ts';
import {
  isRelationKind,
  type ProofSummary,
  type RelationKind,
} from '../src/data/types.ts';
import { CONCEPT_TAXONOMY, type ConceptDefinition } from '../src/engine/conceptSearch.ts';
import {
  auditTypedRelationGraph,
  buildProofGraph,
  getProofNodeKey,
  type DiscoveryRelationKind,
  type TypedRelationGraphAudit,
  type TypedRelationIssue,
} from '../src/engine/proofGraph.ts';
import { BLUEPRINT_LIMITS, toSafeItemKey } from '../src/lib/studyValidation.ts';

export const BASELINE_SCHEMA_VERSION = 1;
export const BASELINE_COMMIT = 'a93b6fe';

export type Ch12TargetSource =
  | 'formula-primary'
  | 'formula-ref'
  | 'trigger-target'
  | 'trigger-ref'
  | 'pyq'
  | 'sprint-week-live'
  | 'sprint-day';

export interface Ch12TargetOccurrence {
  source: Ch12TargetSource;
  location: string;
  chapter: number;
  targetId: string;
}

export interface AuditInput {
  items: readonly ProofSummary[];
  learningAids: Readonly<Record<string, unknown>>;
  ch12Targets: readonly Ch12TargetOccurrence[];
  pyqRows: readonly PyqMetaEntry[];
  conceptTaxonomy?: readonly ConceptDefinition[];
}

export type PairAuthoringKind = 'reciprocal' | 'dependency-only' | 'reversed-only';

export interface InvalidItemIdIssue {
  index: number;
  field: 'chapter' | 'id';
  chapter: number;
  id: string;
  reason: string;
}

export interface KeyCollisionIssue {
  key: string;
  items: string[];
}

export interface AliasCollisionIssue {
  alias: string;
  items: string[];
  reason: string;
}

export interface UnexpectedLegacyRefIssue {
  sourceId: string;
  target: string;
  reason: string;
}

export interface BrokenAidIssue {
  key: string;
  reason: string;
}

export interface BrokenCh12TargetIssue {
  source: Ch12TargetSource;
  location: string;
  chapter: number;
  targetId: string;
  reason: string;
}

export interface BrokenPyqTargetIssue {
  index: number;
  label: string;
  chapter: number;
  targetId: string;
  reason: string;
}

export interface BrokenConceptTargetIssue {
  conceptId: string;
  field: string;
  target: string;
  reason: string;
}

export interface RepeatedLocalIdRecord {
  localId: string;
  count: number;
  contentIds: string[];
}

export interface AliasRecord {
  alias: string;
  contentId: string;
  chapter: number;
  localId: string;
  publicHash: string;
  legacyHash: string;
  storageKey: string;
}

export interface ForwardDiscoveryRelationRecord {
  from: ContentId;
  kind: DiscoveryRelationKind;
  to: ContentId;
}

export interface DirectedDependencyPair {
  dependent: string;
  prerequisite: string;
  authoring: PairAuthoringKind;
}

export interface DirectExamLink {
  from: string;
  examItem: string;
  labels: string[];
}

export interface TwoHopExamLink {
  from: string;
  examItem: string;
  via: string;
  intermediates?: string[];
  labels: string[];
}

export interface CurriculumAuditCounts {
  items: number;
  liveItems: number;
  distinctAliases: number;
  repeatedLocalIdCount: number;
  repeatedLocalIdItemCount: number;
  storageKeys: number;
  learningAids: number;
  ch12TargetOccurrences: number;
  ch12TargetsBySource: Record<Ch12TargetSource, number>;
  pyqRows: number;
  conceptDefinitions: number;
  conceptStarterTargets: number;
  typedRelations: number;
  typedRelationsByKind: Record<RelationKind, number>;
  requiresEdges: number;
  discoveryRelations: number;
  crossChapterRelations: number;
  crossChapterRequires: number;
  crossChapterDiscovery: number;
  forwardDiscoveryRelations: number;
  dependencyConnectedItems: number;
  discoveryOnlyItems: number;
  isolatedItems: number;
  directExamLinkCount: number;
  twoHopExamLinkCount: number;
  twoHopMultiIntermediateCount: number;
}

export interface CurriculumAuditIssues {
  invalidItemIds: InvalidItemIdIssue[];
  canonicalIdCollisions: KeyCollisionIssue[];
  storageKeyCollisions: KeyCollisionIssue[];
  aliasCollisions: AliasCollisionIssue[];
  unexpectedLegacyRefs: UnexpectedLegacyRefIssue[];
  typedRelationIssues: TypedRelationIssue[];
  brokenLearningAids: BrokenAidIssue[];
  brokenCh12Targets: BrokenCh12TargetIssue[];
  brokenPyqTargets: BrokenPyqTargetIssue[];
  brokenConceptTargets: BrokenConceptTargetIssue[];
  graphCycles: ContentId[][];
  forwardRequiresViolations: string[];
}

export interface CurriculumAuditReport {
  ok: boolean;
  counts: CurriculumAuditCounts;
  issues: CurriculumAuditIssues;
  typedRelationAudit: TypedRelationGraphAudit;
  highlights: {
    repeatedLocalIds: RepeatedLocalIdRecord[];
    forwardDiscoveryRelations: ForwardDiscoveryRelationRecord[];
  };
  aliases: AliasRecord[];
}

export interface CompatibilityFixtureItem {
  contentId: string;
  chapter: number;
  localId: string;
  publicHash: string;
  storageKey: string;
  liveModuleId: string | null;
}

export interface IdentityCompatibilitySnapshot {
  items: CompatibilityFixtureItem[];
  aliases: Array<{
    alias: string;
    contentId: string;
    chapter: number;
    publicHash: string;
    legacyHash: string;
    storageKey: string;
  }>;
  repeatedLocalIds: Array<{
    localId: string;
    contentIds: string[];
  }>;
}

export interface CompatibilityFixture extends IdentityCompatibilitySnapshot {
  schemaVersion: number;
  baselineCommit: string;
  summary: {
    items: number;
    liveItems: number;
    distinctAliases: number;
    repeatedLocalIdCount: number;
    repeatedLocalIdItemCount: number;
    storageKeys: number;
    learningAids: number;
    ch12TargetOccurrences: number;
    authoredRefs: number;
    distinctPairs: number;
    reciprocalPairs: number;
    dependencyDirectionOnlyPairs: number;
    reversedOnlyPairs: number;
    crossChapterRefs: number;
    bareCrossChapterRefs: number;
    forwardAuthoredRefs: number;
    aliasAuthoredRefs: number;
    directExamLinkCount: number;
    twoHopExamLinkCount: number;
  };
  directedDependencyPairs: DirectedDependencyPair[];
  directExamLinks: DirectExamLink[];
  twoHopExamLinks: TwoHopExamLink[];
}

export function compareAscii(a: string, b: string): number {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

function pushToMapArray<K, V>(map: Map<K, V[]>, key: K, value: V): void {
  const existing = map.get(key);
  if (existing) {
    existing.push(value);
  } else {
    map.set(key, [value]);
  }
}

export function collectRepoCh12Targets(): Ch12TargetOccurrence[] {
  const targets: Ch12TargetOccurrence[] = [];

  for (const card of CH12_FORMULA_CARDS) {
    targets.push({
      source: 'formula-primary',
      location: `formula-card:${card.num}.primaryTarget`,
      chapter: card.primaryTarget.chapter,
      targetId: card.primaryTarget.targetId,
    });
    card.rows.forEach((row, rowIdx) => {
      row.refs.forEach((ref, refIdx) => {
        targets.push({
          source: 'formula-ref',
          location: `formula-card:${card.num}.row[${rowIdx}].ref[${refIdx}]`,
          chapter: ref.chapter,
          targetId: ref.targetId,
        });
      });
    });
  }

  for (const trigger of CH12_TRIGGER_SIGNALS) {
    targets.push({
      source: 'trigger-target',
      location: `trigger:${trigger.id}.target`,
      chapter: trigger.chapter,
      targetId: trigger.targetId,
    });
    trigger.refs.forEach((ref, refIdx) => {
      targets.push({
        source: 'trigger-ref',
        location: `trigger:${trigger.id}.ref[${refIdx}]`,
        chapter: ref.chapter,
        targetId: ref.targetId,
      });
    });
  }

  for (const row of CH12_ALL_PYQ_ROWS) {
    targets.push({
      source: 'pyq',
      location: `pyq:${row.id}`,
      chapter: row.chapter,
      targetId: row.targetId,
    });
  }

  for (const week of CH12_SPRINT_WEEKS) {
    week.liveTargets.forEach((lt, idx) => {
      targets.push({
        source: 'sprint-week-live',
        location: `sprint-week:${week.week}.liveTargets[${idx}]`,
        chapter: lt.chapter,
        targetId: lt.targetId,
      });
    });
  }

  for (const day of CH12_SPRINT_DAYS) {
    day.targets.forEach((tg, idx) => {
      targets.push({
        source: 'sprint-day',
        location: `sprint-day:${day.days}.targets[${idx}]`,
        chapter: tg.chapter,
        targetId: tg.targetId,
      });
    });
  }

  return targets;
}

export function loadRepoAuditInput(): AuditInput {
  return {
    items: ALL_PROOF_ITEMS,
    learningAids: LEARNING_AIDS,
    ch12Targets: collectRepoCh12Targets(),
    pyqRows: pyqMeta,
    conceptTaxonomy: CONCEPT_TAXONOMY,
  };
}

interface IndexedCatalog {
  identity: ContentIdentityIndex<ProofSummary>;
  canonicalIdEntries: Map<string, string[]>;
  storageKeyEntries: Map<string, string[]>;
  invalidItemIds: InvalidItemIdIssue[];
  aliasCollisions: AliasCollisionIssue[];
  aliases: AliasRecord[];
}

function indexCatalog(items: readonly ProofSummary[]): IndexedCatalog {
  const identity = buildContentIdentityIndex(items);
  const canonicalIdEntries = new Map<string, string[]>();
  const storageKeyEntries = new Map<string, string[]>();
  const invalidItemIds: InvalidItemIdIssue[] = [];
  const aliasCollisions: AliasCollisionIssue[] = [];
  const aliases: AliasRecord[] = [];

  for (let idx = 0; idx < items.length; idx++) {
    const item = items[idx];
    const chapterValid = isValidChapterNumber(item.chapter);
    const idValid = isValidLocalId(item.id);

    if (!chapterValid) {
      invalidItemIds.push({
        index: idx,
        field: 'chapter',
        chapter: item.chapter,
        id: String(item.id ?? ''),
        reason: `chapter ${String(item.chapter)} is outside valid range 1..12`,
      });
    }
    if (!idValid) {
      invalidItemIds.push({
        index: idx,
        field: 'id',
        chapter: item.chapter,
        id: String(item.id ?? ''),
        reason: `local ID "${String(item.id ?? '')}" must match /^[a-z0-9.-]+$/i without surrounding whitespace`,
      });
    } else if (item.id.length > BLUEPRINT_LIMITS.itemIdMax) {
      invalidItemIds.push({
        index: idx,
        field: 'id',
        chapter: item.chapter,
        id: item.id,
        reason: `Progress storage truncates local IDs longer than ${BLUEPRINT_LIMITS.itemIdMax} characters`,
      });
    }

    const contentId = getContentId(item);
    const localLower = normalizeLocalId(item.id);
    const storageKey = toSafeItemKey(item.chapter, item.id);

    pushToMapArray(canonicalIdEntries, contentId, `${item.chapter}/${item.id}#${idx}`);
    pushToMapArray(storageKeyEntries, storageKey, contentId);

    if (item.liveModuleId && isValidLocalId(item.liveModuleId)) {
      const aliasLower = normalizeLocalId(item.liveModuleId);
      if (aliasLower !== localLower) {
        aliases.push({
          alias: aliasLower,
          contentId,
          chapter: item.chapter,
          localId: localLower,
          publicHash: `#ch${item.chapter}/${localLower}`,
          legacyHash: `#ch${item.chapter}/${aliasLower}`,
          storageKey,
        });
      }
    }
  }

  for (const [alias, ownerIndices] of identity.byGlobalAlias) {
    if (ownerIndices.length > 1) {
      aliasCollisions.push({
        alias,
        items: ownerIndices.map((ownerIdx) => getContentId(items[ownerIdx])).sort(compareContentIds),
        reason: `duplicate liveModuleId "${alias}" shared by multiple items`,
      });
    }
  }

  for (const [alias, ownerIndices] of identity.byGlobalAlias) {
    const idOwnerIndices = identity.byGlobalLocalId.get(alias) ?? [];
    for (const ownerIdx of ownerIndices) {
      const aliasKey = getContentId(items[ownerIdx]);
      const conflictingIds = idOwnerIndices
        .map((idOwnerIdx) => getContentId(items[idOwnerIdx]))
        .filter((candidateKey) => candidateKey !== aliasKey);
      if (conflictingIds.length > 0) {
        aliasCollisions.push({
          alias,
          items: [aliasKey, ...conflictingIds].sort(compareContentIds),
          reason: `liveModuleId "${alias}" on ${aliasKey} collides with canonical local ID on ${conflictingIds.join(', ')}`,
        });
      }
    }
  }

  aliases.sort((a, b) => compareAscii(a.alias, b.alias) || compareContentIds(a.contentId, b.contentId));
  aliasCollisions.sort((a, b) => compareAscii(a.alias, b.alias) || compareAscii(a.reason, b.reason));

  return {
    identity,
    canonicalIdEntries,
    storageKeyEntries,
    invalidItemIds,
    aliasCollisions,
    aliases,
  };
}

function diagnoseStrictTarget(
  chapter: number,
  targetId: string,
  index: IndexedCatalog
): string | null {
  if (!isValidChapterNumber(chapter)) {
    return `chapter ${String(chapter)} is outside valid range 1..12`;
  }
  if (!isValidLocalId(targetId)) {
    return `malformed targetId "${String(targetId ?? '')}"`;
  }
  const lower = normalizeLocalId(targetId);
  const exactKey = toContentId(chapter, targetId);
  const exact = findExactContentItem(index.identity, chapter, targetId);
  if (exact) {
    if (exact.id !== targetId) {
      return `case mismatch for ${exactKey}: expected "${exact.id}", got "${targetId}"`;
    }
    return null;
  }

  const chAliasIndices = index.identity.byChapterAlias.get(exactKey);
  if (chAliasIndices && chAliasIndices.length > 0) {
    const canonicalItem = index.identity.items[chAliasIndices[0]];
    return `uses renderer alias "${targetId}" instead of canonical ID "${canonicalItem.id}" in chapter ${chapter}`;
  }

  const globalIdIndices = index.identity.byGlobalLocalId.get(lower);
  if (globalIdIndices && globalIdIndices.length > 0) {
    const locations = globalIdIndices
      .map((itemIdx) => getContentId(index.identity.items[itemIdx]))
      .sort(compareContentIds);
    return `wrong-chapter target "${chapter}/${targetId}": does not exist in chapter ${chapter} (exists at ${locations.join(', ')})`;
  }

  const globalAliasIndices = index.identity.byGlobalAlias.get(lower);
  if (globalAliasIndices && globalAliasIndices.length > 0) {
    const locations = globalAliasIndices
      .map((itemIdx) => getContentId(index.identity.items[itemIdx]))
      .sort(compareContentIds);
    return `wrong-chapter renderer alias "${chapter}/${targetId}": alias belongs to ${locations.join(', ')}`;
  }

  return `target "${chapter}/${targetId}" does not exist in catalog`;
}

function formatSourceId(item: Pick<ProofSummary, 'chapter' | 'id'>): string {
  if (isValidChapterNumber(item.chapter) && isValidLocalId(item.id)) {
    return getContentId(item);
  }
  return `${String(item.chapter)}/${String(item.id ?? '')}`;
}

function analyzeCurriculum(input: AuditInput): {
  report: CurriculumAuditReport;
  identitySnapshot: IdentityCompatibilitySnapshot;
} {
  const index = indexCatalog(input.items);

  const canonicalIdCollisions: KeyCollisionIssue[] = [];
  for (const [key, entries] of index.canonicalIdEntries) {
    if (entries.length > 1) {
      canonicalIdCollisions.push({ key, items: [...entries].sort(compareAscii) });
    }
  }
  canonicalIdCollisions.sort((a, b) => compareContentIds(a.key, b.key));

  const storageKeyCollisions: KeyCollisionIssue[] = [];
  for (const [key, entries] of index.storageKeyEntries) {
    if (entries.length > 1) {
      storageKeyCollisions.push({ key, items: [...entries].sort(compareContentIds) });
    }
  }
  storageKeyCollisions.sort((a, b) => compareAscii(a.key, b.key));

  const repeatedLocalIds: RepeatedLocalIdRecord[] = [];
  let repeatedLocalIdItemCount = 0;
  for (const [localId, ownerIndices] of index.identity.byGlobalLocalId) {
    if (ownerIndices.length > 1) {
      const contentIds = ownerIndices
        .map((ownerIdx) => getContentId(index.identity.items[ownerIdx]))
        .sort(compareContentIds);
      repeatedLocalIds.push({
        localId,
        count: ownerIndices.length,
        contentIds,
      });
      repeatedLocalIdItemCount += ownerIndices.length;
    }
  }
  repeatedLocalIds.sort((a, b) => compareAscii(a.localId, b.localId));

  // Reject any unexpected legacy `refs` field on proof items
  const unexpectedLegacyRefs: UnexpectedLegacyRefIssue[] = [];
  for (const item of input.items) {
    if (Object.prototype.hasOwnProperty.call(item, 'refs') && (item as { refs?: unknown }).refs !== undefined) {
      const rawRefs = (item as { refs?: unknown }).refs;
      const sourceId = formatSourceId(item);
      const targetSummary = Array.isArray(rawRefs) ? rawRefs.map(String).join(', ') : String(rawRefs);
      unexpectedLegacyRefs.push({
        sourceId,
        target: targetSummary,
        reason: `Legacy refs field is removed after Stage 1E cutover; author canonical typed relations on ${sourceId}`,
      });
    }
  }
  unexpectedLegacyRefs.sort(
    (a, b) => compareContentIds(a.sourceId, b.sourceId) || compareAscii(a.target, b.target)
  );

  // Strict Learning Aids validation (no fallback)
  const brokenLearningAids: BrokenAidIssue[] = [];
  const aidKeys = Object.keys(input.learningAids).sort(compareContentIds);
  for (const key of aidKeys) {
    const parsedAid = parseContentId(key);
    if (!parsedAid) {
      brokenLearningAids.push({
        key,
        reason: `malformed learning aid key "${key}" (expected "<chapter>/<localId>")`,
      });
      continue;
    }
    const rawTargetId = key.slice(key.indexOf('/') + 1);
    const err = diagnoseStrictTarget(parsedAid.chapter, rawTargetId, index);
    if (err) {
      brokenLearningAids.push({ key, reason: err });
    }
  }

  // Strict Chapter 12 target validation (no fallback)
  const ch12TargetsBySource: Record<Ch12TargetSource, number> = {
    'formula-primary': 0,
    'formula-ref': 0,
    'trigger-target': 0,
    'trigger-ref': 0,
    pyq: 0,
    'sprint-week-live': 0,
    'sprint-day': 0,
  };
  const brokenCh12Targets: BrokenCh12TargetIssue[] = [];
  for (const occ of input.ch12Targets) {
    ch12TargetsBySource[occ.source] += 1;
    const err = diagnoseStrictTarget(occ.chapter, occ.targetId, index);
    if (err) {
      brokenCh12Targets.push({
        source: occ.source,
        location: occ.location,
        chapter: occ.chapter,
        targetId: occ.targetId,
        reason: err,
      });
    }
  }
  brokenCh12Targets.sort((a, b) => compareAscii(a.location, b.location));

  // Strict pyqRows validation (no fallback)
  const brokenPyqTargets: BrokenPyqTargetIssue[] = [];
  for (let i = 0; i < input.pyqRows.length; i++) {
    const row = input.pyqRows[i];
    const err = diagnoseStrictTarget(row.chapter, row.targetId, index);
    if (err) {
      brokenPyqTargets.push({
        index: i,
        label: row.label,
        chapter: row.chapter,
        targetId: row.targetId,
        reason: err,
      });
    }
  }

  // Strict concept taxonomy validation (no fallback)
  const concepts = input.conceptTaxonomy ?? [];
  const brokenConceptTargets: BrokenConceptTargetIssue[] = [];
  const seenConceptIds = new Set<string>();
  let conceptStarterTargets = 0;

  for (let cIdx = 0; cIdx < concepts.length; cIdx++) {
    const concept = concepts[cIdx];
    const conceptId =
      typeof concept.id === 'string' && concept.id.trim().length > 0
        ? concept.id
        : `concepts[${cIdx}]`;

    if (
      !concept.id ||
      typeof concept.id !== 'string' ||
      concept.id.trim().length === 0 ||
      concept.id !== concept.id.trim()
    ) {
      brokenConceptTargets.push({
        conceptId,
        field: 'id',
        target: String(concept.id ?? ''),
        reason: 'Concept definition must have a non-empty trimmed id',
      });
    } else if (seenConceptIds.has(concept.id)) {
      brokenConceptTargets.push({
        conceptId: concept.id,
        field: 'id',
        target: concept.id,
        reason: `Duplicate concept definition id "${concept.id}"`,
      });
    } else {
      seenConceptIds.add(concept.id);
    }

    if (!Array.isArray(concept.chapters) || concept.chapters.length === 0) {
      brokenConceptTargets.push({
        conceptId,
        field: 'chapters',
        target: '',
        reason: 'Concept definition must declare at least one valid chapter',
      });
    } else {
      for (const ch of concept.chapters) {
        if (!isValidChapterNumber(ch)) {
          brokenConceptTargets.push({
            conceptId,
            field: 'chapters',
            target: String(ch),
            reason: `chapter ${String(ch)} is outside valid range 1..12`,
          });
        }
      }
    }

    if (!Array.isArray(concept.starterIds) || concept.starterIds.length === 0) {
      brokenConceptTargets.push({
        conceptId,
        field: 'starterIds',
        target: '',
        reason: 'Concept definition must declare at least one starterId',
      });
      continue;
    }

    const seenStarters = new Set<string>();
    for (let sIdx = 0; sIdx < concept.starterIds.length; sIdx++) {
      const starterId = concept.starterIds[sIdx];
      conceptStarterTargets += 1;
      if (typeof starterId !== 'string') {
        brokenConceptTargets.push({
          conceptId,
          field: `starterIds[${sIdx}]`,
          target: String(starterId),
          reason: `starterId "${String(starterId)}" must use canonical "<chapter>/<localId>" ContentId format`,
        });
        continue;
      }
      const parsed = parseContentId(starterId);
      if (!parsed || parsed.contentId !== starterId) {
        brokenConceptTargets.push({
          conceptId,
          field: `starterIds[${sIdx}]`,
          target: String(starterId),
          reason: `starterId "${String(starterId)}" must use canonical "<chapter>/<localId>" ContentId format`,
        });
        continue;
      }
      if (seenStarters.has(starterId)) {
        brokenConceptTargets.push({
          conceptId,
          field: `starterIds[${sIdx}]`,
          target: starterId,
          reason: `Duplicate starterId "${starterId}" on concept "${conceptId}"`,
        });
        continue;
      }
      seenStarters.add(starterId);

      const err = diagnoseStrictTarget(
        parsed.chapter,
        starterId.slice(starterId.indexOf('/') + 1),
        index
      );
      if (err) {
        brokenConceptTargets.push({
          conceptId,
          field: `starterIds[${sIdx}]`,
          target: starterId,
          reason: err,
        });
      } else if (Array.isArray(concept.chapters) && !concept.chapters.includes(parsed.chapter)) {
        brokenConceptTargets.push({
          conceptId,
          field: `starterIds[${sIdx}]`,
          target: starterId,
          reason: `starterId "${starterId}" belongs to chapter ${parsed.chapter}, outside concept chapters [${concept.chapters.join(', ')}]`,
        });
      }
    }
  }
  brokenConceptTargets.sort(
    (a, b) =>
      compareAscii(a.conceptId, b.conceptId) ||
      compareAscii(a.field, b.field) ||
      compareAscii(a.target, b.target) ||
      compareAscii(a.reason, b.reason)
  );

  // Build explicit typed graph and audit strictly on supplied input
  const graph = buildProofGraph(input.items, input.pyqRows);
  const typedRelationAudit = auditTypedRelationGraph(input.items, graph);

  const typedRelationsByKind: Record<RelationKind, number> = {
    requires: 0,
    appliesTo: 0,
    motivates: 0,
    generalizes: 0,
    alternativeOf: 0,
    commonlyConfusedWith: 0,
  };
  let typedRelationsCount = 0;
  let crossChapterRelations = 0;
  let crossChapterRequires = 0;
  let crossChapterDiscovery = 0;
  const forwardDiscoveryRelations: ForwardDiscoveryRelationRecord[] = [];

  for (const item of input.items) {
    const rawRelations = (item as { relations?: unknown }).relations;
    if (!Array.isArray(rawRelations) || rawRelations.length === 0) continue;
    const hasValidSource = isValidChapterNumber(item.chapter) && isValidLocalId(item.id);
    const sourceId = hasValidSource ? getContentId(item) : null;
    const seenEdges = new Set<string>();

    for (const rawRel of rawRelations) {
      if (!rawRel || typeof rawRel !== 'object' || Array.isArray(rawRel)) continue;
      const rawKind = (rawRel as { kind?: unknown }).kind;
      const rawTarget = (rawRel as { target?: unknown }).target;
      if (typeof rawKind !== 'string' || !isRelationKind(rawKind)) continue;
      if (typeof rawTarget !== 'string') continue;
      const parsedTarget = parseContentId(rawTarget);
      if (!parsedTarget || parsedTarget.contentId !== rawTarget) continue;
      if (!index.identity.byContentId.has(parsedTarget.contentId)) continue;
      if (sourceId && parsedTarget.contentId === sourceId) continue;

      const edgeKey = `${rawKind}|${parsedTarget.contentId}`;
      if (seenEdges.has(edgeKey)) continue;
      seenEdges.add(edgeKey);

      typedRelationsCount += 1;
      typedRelationsByKind[rawKind] += 1;

      if (hasValidSource && parsedTarget.chapter !== item.chapter) {
        crossChapterRelations += 1;
        if (rawKind === 'requires') {
          crossChapterRequires += 1;
        } else {
          crossChapterDiscovery += 1;
          if (parsedTarget.chapter > item.chapter && sourceId) {
            forwardDiscoveryRelations.push({
              from: sourceId,
              kind: rawKind,
              to: parsedTarget.contentId,
            });
          }
        }
      }
    }
  }

  forwardDiscoveryRelations.sort(
    (a, b) =>
      compareContentIds(a.from, b.from) ||
      compareAscii(a.kind, b.kind) ||
      compareContentIds(a.to, b.to)
  );

  let dependencyConnectedItems = 0;
  let discoveryOnlyItems = 0;
  let isolatedItems = 0;
  let directExamLinkCount = 0;
  let twoHopExamLinkCount = 0;
  let twoHopMultiIntermediateCount = 0;

  for (const key of graph.nodesByKey.keys()) {
    const deps = graph.dependsOnByKey.get(key) ?? [];
    const usedBy = graph.usedByByKey.get(key) ?? [];
    const discovery = graph.discoveryByKey.get(key);
    const discoveryLinkCount =
      (discovery?.outgoing.length ?? 0) +
      (discovery?.incoming.length ?? 0) +
      (discovery?.symmetric.length ?? 0);

    if (deps.length > 0 || usedBy.length > 0) {
      dependencyConnectedItems += 1;
    } else if (discoveryLinkCount > 0) {
      discoveryOnlyItems += 1;
    } else {
      isolatedItems += 1;
    }

    for (const target of usedBy) {
      if (target.isPyq) directExamLinkCount += 1;
    }
    const indirect = graph.indirectPyqsByKey.get(key) ?? [];
    twoHopExamLinkCount += indirect.length;
    for (const link of indirect) {
      if (link.intermediates.length > 1) {
        twoHopMultiIntermediateCount += 1;
      }
    }
  }

  const issues: CurriculumAuditIssues = {
    invalidItemIds: index.invalidItemIds,
    canonicalIdCollisions,
    storageKeyCollisions,
    aliasCollisions: index.aliasCollisions,
    unexpectedLegacyRefs,
    typedRelationIssues: typedRelationAudit.issues,
    brokenLearningAids,
    brokenCh12Targets,
    brokenPyqTargets,
    brokenConceptTargets,
    graphCycles: typedRelationAudit.cycles,
    forwardRequiresViolations: typedRelationAudit.forwardRequiresViolations,
  };

  const ok =
    issues.invalidItemIds.length === 0 &&
    issues.canonicalIdCollisions.length === 0 &&
    issues.storageKeyCollisions.length === 0 &&
    issues.aliasCollisions.length === 0 &&
    issues.unexpectedLegacyRefs.length === 0 &&
    typedRelationAudit.ok &&
    issues.brokenLearningAids.length === 0 &&
    issues.brokenCh12Targets.length === 0 &&
    issues.brokenPyqTargets.length === 0 &&
    issues.brokenConceptTargets.length === 0;

  const liveItemsCount = input.items.filter((it) => it.mode === 'live').length;
  const requiresEdges = typedRelationsByKind.requires;
  const discoveryRelations = typedRelationsCount - requiresEdges;

  const counts: CurriculumAuditCounts = {
    items: input.items.length,
    liveItems: liveItemsCount,
    distinctAliases: index.aliases.length,
    repeatedLocalIdCount: repeatedLocalIds.length,
    repeatedLocalIdItemCount,
    storageKeys: index.storageKeyEntries.size,
    learningAids: aidKeys.length,
    ch12TargetOccurrences: input.ch12Targets.length,
    ch12TargetsBySource,
    pyqRows: input.pyqRows.length,
    conceptDefinitions: concepts.length,
    conceptStarterTargets,
    typedRelations: typedRelationsCount,
    typedRelationsByKind,
    requiresEdges,
    discoveryRelations,
    crossChapterRelations,
    crossChapterRequires,
    crossChapterDiscovery,
    forwardDiscoveryRelations: forwardDiscoveryRelations.length,
    dependencyConnectedItems,
    discoveryOnlyItems,
    isolatedItems,
    directExamLinkCount,
    twoHopExamLinkCount,
    twoHopMultiIntermediateCount,
  };

  const report: CurriculumAuditReport = {
    ok,
    counts,
    issues,
    typedRelationAudit,
    highlights: {
      repeatedLocalIds,
      forwardDiscoveryRelations,
    },
    aliases: index.aliases,
  };

  const fixtureItems: CompatibilityFixtureItem[] = input.items
    .map((item) => {
      const localId = normalizeLocalId(item.id);
      return {
        contentId: getProofNodeKey(item),
        chapter: item.chapter,
        localId,
        publicHash: `#ch${item.chapter}/${localId}`,
        storageKey: toSafeItemKey(item.chapter, item.id),
        liveModuleId: item.liveModuleId ? normalizeLocalId(item.liveModuleId) || null : null,
      };
    })
    .sort((a, b) => compareContentIds(a.contentId, b.contentId));

  const identitySnapshot: IdentityCompatibilitySnapshot = {
    items: fixtureItems,
    aliases: index.aliases.map(({ alias, contentId, chapter, publicHash, legacyHash, storageKey }) => ({
      alias,
      contentId,
      chapter,
      publicHash,
      legacyHash,
      storageKey,
    })),
    repeatedLocalIds: repeatedLocalIds.map(({ localId, contentIds }) => ({
      localId,
      contentIds,
    })),
  };

  return { report, identitySnapshot };
}

export function auditCurriculum(input: AuditInput = loadRepoAuditInput()): CurriculumAuditReport {
  return analyzeCurriculum(input).report;
}

export function buildIdentityCompatibilitySnapshot(
  input: AuditInput = loadRepoAuditInput()
): IdentityCompatibilitySnapshot {
  return analyzeCurriculum(input).identitySnapshot;
}

export function formatAuditReport(report: CurriculumAuditReport): string {
  const c = report.counts;
  const i = report.issues;
  const kinds = c.typedRelationsByKind;
  const lines: string[] = [];

  lines.push('=== The Art of Number Theory: Identity & Typed Relation Audit ===');
  lines.push(`Status: ${report.ok ? 'PASS (zero hard integrity failures)' : 'FAIL (integrity issues detected)'}`);
  lines.push('');

  lines.push('Inventory:');
  lines.push(`  Items:                  ${c.items} (${c.liveItems} live, ${c.distinctAliases} distinct renderer aliases)`);
  lines.push(`  Unique storage keys:    ${c.storageKeys} (${i.storageKeyCollisions.length} collisions)`);
  lines.push(`  Repeated local IDs:     ${c.repeatedLocalIdCount} IDs covering ${c.repeatedLocalIdItemCount} items`);
  lines.push(`  Learning aids:          ${c.learningAids} (${i.brokenLearningAids.length} broken)`);
  lines.push(
    `  Chapter 12 targets:     ${c.ch12TargetOccurrences} (${c.ch12TargetsBySource['formula-primary']} formula-primary, ${c.ch12TargetsBySource['formula-ref']} formula-ref, ${c.ch12TargetsBySource['trigger-target']} trigger-target, ${c.ch12TargetsBySource['trigger-ref']} trigger-ref, ${c.ch12TargetsBySource.pyq} pyq, ${c.ch12TargetsBySource['sprint-week-live']} sprint-week-live, ${c.ch12TargetsBySource['sprint-day']} sprint-day; ${i.brokenCh12Targets.length} broken)`
  );
  lines.push(`  PYQ metadata rows:      ${c.pyqRows} (${i.brokenPyqTargets.length} broken)`);
  lines.push(
    `  Concept taxonomy:       ${c.conceptDefinitions} definitions, ${c.conceptStarterTargets} starter targets (${i.brokenConceptTargets.length} broken)`
  );
  lines.push('');

  lines.push('Typed Knowledge Graph:');
  lines.push(
    `  Authored relations:     ${c.typedRelations} (${c.requiresEdges} requires, ${c.discoveryRelations} discovery)`
  );
  lines.push(
    `  Discovery breakdown:    ${kinds.appliesTo} appliesTo | ${kinds.motivates} motivates | ${kinds.generalizes} generalizes | ${kinds.alternativeOf} alternativeOf | ${kinds.commonlyConfusedWith} commonlyConfusedWith`
  );
  lines.push(
    `  Cross-chapter edges:    ${c.crossChapterRelations} total (${c.crossChapterRequires} requires, ${c.crossChapterDiscovery} discovery, ${c.forwardDiscoveryRelations} forward-chapter discovery)`
  );
  lines.push(
    `  Node connectivity:      ${c.dependencyConnectedItems} dependency-connected | ${c.discoveryOnlyItems} discovery-only | ${c.isolatedItems} isolated`
  );
  lines.push(
    `  Exam link reach:        ${c.directExamLinkCount} direct PYQ links | ${c.twoHopExamLinkCount} two-hop PYQ links (${c.twoHopMultiIntermediateCount} with multiple intermediates)`
  );
  lines.push('');

  lines.push('Hard Integrity Checks:');
  lines.push(`  Invalid item IDs:         ${i.invalidItemIds.length}`);
  lines.push(`  Canonical ID collisions:  ${i.canonicalIdCollisions.length}`);
  lines.push(`  Storage key collisions:   ${i.storageKeyCollisions.length}`);
  lines.push(`  Alias collisions:         ${i.aliasCollisions.length}`);
  lines.push(`  Unexpected legacy refs:   ${i.unexpectedLegacyRefs.length}`);
  lines.push(`  Typed relation issues:    ${i.typedRelationIssues.length}`);
  lines.push(`  Requires cycles:          ${i.graphCycles.length}`);
  lines.push(`  Forward requires errors:  ${i.forwardRequiresViolations.length}`);

  if (report.highlights.forwardDiscoveryRelations.length > 0) {
    lines.push('');
    lines.push(`Forward-Chapter Discovery Relations (${report.highlights.forwardDiscoveryRelations.length}):`);
    for (const rel of report.highlights.forwardDiscoveryRelations) {
      lines.push(`  ${rel.from} ${rel.kind} ${rel.to}`);
    }
  }

  if (!report.ok) {
    lines.push('');
    lines.push('Detected Hard Failures:');
    for (const err of i.invalidItemIds) {
      lines.push(`  [invalid-id] idx=${err.index} ch=${err.chapter} id="${err.id}": ${err.reason}`);
    }
    for (const err of i.canonicalIdCollisions) {
      lines.push(`  [canonical-collision] ${err.key}: ${err.items.join(', ')}`);
    }
    for (const err of i.storageKeyCollisions) {
      lines.push(`  [storage-collision] ${err.key}: ${err.items.join(', ')}`);
    }
    for (const err of i.aliasCollisions) {
      lines.push(`  [alias-collision] ${err.alias}: ${err.reason}`);
    }
    for (const err of i.unexpectedLegacyRefs) {
      lines.push(`  [unexpected-legacy-refs] source=${err.sourceId} field=refs target=${err.target}: ${err.reason}`);
    }
    for (const err of i.typedRelationIssues) {
      lines.push(`  [${err.code}] source=${err.sourceId} field=${err.field} target=${err.target}: ${err.message}`);
    }
    for (const err of i.brokenLearningAids) {
      lines.push(`  [broken-aid] ${err.key}: ${err.reason}`);
    }
    for (const err of i.brokenCh12Targets) {
      lines.push(`  [broken-ch12] ${err.location} (${err.chapter}/${err.targetId}): ${err.reason}`);
    }
    for (const err of i.brokenPyqTargets) {
      lines.push(`  [broken-pyq] #${err.index} (${err.label}, ${err.chapter}/${err.targetId}): ${err.reason}`);
    }
    for (const err of i.brokenConceptTargets) {
      lines.push(
        `  [broken-concept] concept=${err.conceptId} field=${err.field} target=${err.target}: ${err.reason}`
      );
    }
  }

  return lines.join('\n');
}
