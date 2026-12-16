import { compareContentIds, getContentId, type ContentId } from '../data/contentIdentity';
import type { ItemKind, ProofSummary } from '../data/types';
import { assessPrerequisiteReadiness, type ItemMasteryState } from './mastery';
import { recommendStudyTargets } from './learningPath';
import type { ProofGraphIndex } from './proofGraph';
import {
  createCustomGuidedSessionState,
  type GuidedSessionPreset,
  type GuidedSessionState,
} from './sessionLifecycle';

export * from './sessionLifecycle';

export interface BuildGuidedSessionPlanParams {
  preset: GuidedSessionPreset;
  items: readonly ProofSummary[];
  graph: Pick<ProofGraphIndex, 'nodesByKey' | 'dependsOnByKey' | 'usedByByKey'>;
  masteryById: ReadonlyMap<ContentId, ItemMasteryState>;
  activeChapter?: number;
  targetItem?: ProofSummary;
  maxItems?: number;
  nowMs: number;
}

interface PlannedQueueEntry {
  item: ProofSummary;
  contentId: ContentId;
  roleLabel: string;
  reason: string;
}

interface BuiltPresetPlan {
  title: string;
  subtitle: string;
  entries: PlannedQueueEntry[];
}

const DEFAULT_MAX_SESSION_ITEMS = 4;
const MIN_SESSION_ITEMS = 1;
const MAX_SESSION_ITEMS = 8;

const PROBLEM_KIND_ORDER: Record<string, number> = {
  L1: 0,
  L2: 1,
  L3: 2,
};

const DRILL_FALLBACK_KIND_ORDER: Record<string, number> = {
  WE: 0,
  Thm: 1,
  Bridge: 2,
};

function sanitizeTimestamp(nowMs: number, fallbackMs: number): number {
  return Number.isFinite(nowMs) ? Math.trunc(nowMs) : fallbackMs;
}

function clampMaxItems(maxItems?: number): number {
  if (maxItems === undefined || !Number.isFinite(maxItems)) {
    return DEFAULT_MAX_SESSION_ITEMS;
  }
  return Math.max(MIN_SESSION_ITEMS, Math.min(MAX_SESSION_ITEMS, Math.trunc(maxItems)));
}

function isRefItem(item: Pick<ProofSummary, 'chapter' | 'kind'>): boolean {
  return item.chapter === 12 || item.kind === 'Ref';
}

function isProblemKind(kind: ItemKind): boolean {
  return kind === 'L1' || kind === 'L2' || kind === 'L3';
}

function createUnseenMasteryState(
  item: ProofSummary,
  contentId: ContentId
): ItemMasteryState {
  return {
    contentId,
    chapter: item.chapter,
    kind: item.kind,
    tier: 'unseen',
    score: 0,
    needsReview: false,
    source: 'none',
    manualStatus: null,
    bookmarked: false,
    reasons: ['Not studied or practiced yet'],
    summary: null,
  };
}

function getMasteryOrUnseen(
  item: ProofSummary,
  contentId: ContentId,
  masteryById: ReadonlyMap<ContentId, ItemMasteryState>
): ItemMasteryState {
  return masteryById.get(contentId) ?? createUnseenMasteryState(item, contentId);
}

function isCleanlyMastered(mastery: ItemMasteryState): boolean {
  return mastery.tier === 'mastered' && !mastery.needsReview;
}

function collectEligibleItems(items: readonly ProofSummary[]): ProofSummary[] {
  const result: ProofSummary[] = [];
  const seenIds = new Set<ContentId>();
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (isRefItem(item)) continue;
    const contentId = getContentId(item);
    if (seenIds.has(contentId)) continue;
    seenIds.add(contentId);
    result.push(item);
  }
  return result;
}

function mapSmartMixRoleLabel(
  kind: 'repair_prerequisite' | 'continue_path' | 'reinforce'
): string {
  switch (kind) {
    case 'repair_prerequisite':
      return 'Prereq';
    case 'continue_path':
      return 'Ready';
    case 'reinforce':
      return 'Reinforce';
  }
}

function orderSmartTargetsTopologically<
  T extends {
    contentId: ContentId;
    readiness: { weakestFirst: readonly { contentId: ContentId }[] };
  },
>(targets: readonly T[]): T[] {
  const count = targets.length;
  if (count <= 1) return [...targets];

  const indexById = new Map<ContentId, number>();
  for (let i = 0; i < count; i++) {
    indexById.set(targets[i].contentId, i);
  }

  const dependentsByIdx: number[][] = Array.from({ length: count }, () => []);
  const inDegree = new Array<number>(count).fill(0);

  for (let depIdx = 0; depIdx < count; depIdx++) {
    const weakest = targets[depIdx].readiness.weakestFirst;
    const seenPrereqIdx = new Set<number>();
    for (let j = 0; j < weakest.length; j++) {
      const prereqIdx = indexById.get(weakest[j].contentId);
      if (prereqIdx === undefined || prereqIdx === depIdx || seenPrereqIdx.has(prereqIdx)) {
        continue;
      }
      seenPrereqIdx.add(prereqIdx);
      dependentsByIdx[prereqIdx].push(depIdx);
      inDegree[depIdx]++;
    }
  }

  const ordered: T[] = [];
  const processed = new Array<boolean>(count).fill(false);

  while (ordered.length < count) {
    let pickIdx = -1;
    for (let i = 0; i < count; i++) {
      if (!processed[i] && inDegree[i] === 0) {
        pickIdx = i;
        break;
      }
    }
    if (pickIdx === -1) {
      let bestDeg = Number.POSITIVE_INFINITY;
      for (let i = 0; i < count; i++) {
        if (!processed[i] && inDegree[i] < bestDeg) {
          bestDeg = inDegree[i];
          pickIdx = i;
        }
      }
    }
    processed[pickIdx] = true;
    ordered.push(targets[pickIdx]);
    const dependents = dependentsByIdx[pickIdx];
    for (let j = 0; j < dependents.length; j++) {
      inDegree[dependents[j]]--;
    }
  }

  return ordered;
}

function buildSmartMixPlan(
  eligibleItems: readonly ProofSummary[],
  params: BuildGuidedSessionPlanParams,
  cap: number
): BuiltPresetPlan | null {
  const validActiveChapter =
    params.activeChapter !== undefined &&
    Number.isFinite(params.activeChapter) &&
    params.activeChapter >= 1
      ? Math.trunc(params.activeChapter)
      : undefined;

  const targets = recommendStudyTargets(
    eligibleItems,
    params.graph,
    params.masteryById,
    { activeChapter: validActiveChapter, limit: cap }
  );
  if (targets.length === 0) return null;

  const ordered = orderSmartTargetsTopologically(targets);
  const title = validActiveChapter
    ? `Ch. ${validActiveChapter} Smart Session`
    : 'Smart Study Session';

  return {
    title,
    subtitle: 'Prerequisites, ready steps, and targeted reinforcement',
    entries: ordered.map((target) => ({
      item: target.item,
      contentId: target.contentId,
      roleLabel: mapSmartMixRoleLabel(target.kind),
      reason: target.reason,
    })),
  };
}

function getDrillStatusSubRank(mastery: ItemMasteryState): number {
  if (mastery.needsReview) return 0;
  if (mastery.tier === 'in_progress') return 1;
  return 2;
}

function formatDrillReason(mastery: ItemMasteryState, chapter: number): string {
  if (mastery.needsReview) return 'Needs review; solve independently';
  if (mastery.tier === 'practiced') return 'Solved once; consolidate in drill';
  if (mastery.tier === 'in_progress') return `In progress in Ch. ${chapter} drill`;
  return `Ch. ${chapter} practice drill`;
}

function buildChapterDrillPlan(
  eligibleItems: readonly ProofSummary[],
  params: BuildGuidedSessionPlanParams,
  cap: number
): BuiltPresetPlan | null {
  const safeChapter =
    params.activeChapter !== undefined && Number.isFinite(params.activeChapter)
      ? Math.trunc(params.activeChapter)
      : 1;

  const chapterEntries = eligibleItems
    .filter((item) => item.chapter === safeChapter)
    .map((item) => {
      const contentId = getContentId(item);
      const mastery = getMasteryOrUnseen(item, contentId, params.masteryById);
      return { item, contentId, mastery };
    })
    .filter((entry) => !isCleanlyMastered(entry.mastery));

  if (chapterEntries.length === 0) return null;

  const problemEntries = chapterEntries.filter((entry) => isProblemKind(entry.item.kind));
  const useProblems = problemEntries.length > 0;
  const pool = useProblems
    ? problemEntries
    : chapterEntries.filter(
        (entry) =>
          entry.item.kind === 'WE' ||
          entry.item.kind === 'Thm' ||
          entry.item.kind === 'Bridge'
      );

  if (pool.length === 0) return null;

  const kindOrder = useProblems ? PROBLEM_KIND_ORDER : DRILL_FALLBACK_KIND_ORDER;
  pool.sort((left, right) => {
    const leftPracticed =
      left.mastery.tier === 'practiced' && !left.mastery.needsReview ? 1 : 0;
    const rightPracticed =
      right.mastery.tier === 'practiced' && !right.mastery.needsReview ? 1 : 0;
    if (leftPracticed !== rightPracticed) return leftPracticed - rightPracticed;

    const kindDiff =
      (kindOrder[left.item.kind] ?? 99) - (kindOrder[right.item.kind] ?? 99);
    if (kindDiff !== 0) return kindDiff;

    const statusDiff =
      getDrillStatusSubRank(left.mastery) - getDrillStatusSubRank(right.mastery);
    if (statusDiff !== 0) return statusDiff;

    return compareContentIds(left.contentId, right.contentId);
  });

  const primary = pool[0];
  const readiness = assessPrerequisiteReadiness(
    primary.item,
    params.graph,
    params.masteryById
  );
  const maxPrereqs = Math.min(2, Math.max(0, cap - 1));
  const prereqDiags = readiness.weakestFirst
    .filter((diag) => !isRefItem(diag.item) && diag.contentId !== primary.contentId)
    .slice(0, maxPrereqs);

  const entries: PlannedQueueEntry[] = [];
  const usedIds = new Set<ContentId>();

  for (let i = 0; i < prereqDiags.length; i++) {
    const diag = prereqDiags[i];
    if (usedIds.has(diag.contentId)) continue;
    usedIds.add(diag.contentId);
    entries.push({
      item: diag.item,
      contentId: diag.contentId,
      roleLabel: 'Prereq',
      reason: `Needed for ${primary.item.badge}: ${diag.blockingReason}`,
    });
  }

  usedIds.add(primary.contentId);
  entries.push({
    item: primary.item,
    contentId: primary.contentId,
    roleLabel: 'Drill',
    reason: formatDrillReason(primary.mastery, safeChapter),
  });

  for (let i = 1; i < pool.length && entries.length < cap; i++) {
    const candidate = pool[i];
    if (usedIds.has(candidate.contentId)) continue;
    usedIds.add(candidate.contentId);
    entries.push({
      item: candidate.item,
      contentId: candidate.contentId,
      roleLabel: 'Drill',
      reason: formatDrillReason(candidate.mastery, safeChapter),
    });
  }

  return {
    title: `Ch. ${safeChapter} Practice Drill`,
    subtitle: 'Prerequisites first, followed by chapter practice',
    entries,
  };
}

function buildPrereqRepairPlan(
  eligibleItems: readonly ProofSummary[],
  params: BuildGuidedSessionPlanParams,
  cap: number
): BuiltPresetPlan | null {
  let target: ProofSummary | null = null;
  let targetReadiness: ReturnType<typeof assessPrerequisiteReadiness> | null = null;

  if (params.targetItem) {
    if (isRefItem(params.targetItem)) return null;
    target = params.targetItem;
    targetReadiness = assessPrerequisiteReadiness(
      target,
      params.graph,
      params.masteryById
    );
  } else {
    const hasActiveChapter =
      params.activeChapter !== undefined && Number.isFinite(params.activeChapter);
    const activeChapter = hasActiveChapter ? Math.trunc(params.activeChapter!) : null;
    const candidateLists =
      activeChapter !== null
        ? [
            eligibleItems.filter((item) => item.chapter === activeChapter),
            eligibleItems,
          ]
        : [eligibleItems];

    for (let listIdx = 0; listIdx < candidateLists.length && !target; listIdx++) {
      const list = candidateLists[listIdx];
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        const contentId = getContentId(item);
        const mastery = getMasteryOrUnseen(item, contentId, params.masteryById);
        if (isCleanlyMastered(mastery)) continue;
        const readiness = assessPrerequisiteReadiness(
          item,
          params.graph,
          params.masteryById
        );
        if (
          (readiness.status === 'missing_prereqs' || readiness.status === 'partial') &&
          readiness.weakestFirst.some(
            (diag) => !isRefItem(diag.item) && diag.contentId !== contentId
          )
        ) {
          target = item;
          targetReadiness = readiness;
          break;
        }
      }
    }
  }

  if (!target || !targetReadiness) return null;

  const targetId = getContentId(target);
  const weakFoundations = targetReadiness.weakestFirst.filter(
    (diag) => !isRefItem(diag.item) && diag.contentId !== targetId
  );
  if (weakFoundations.length === 0) return null;

  const selectedFoundations = weakFoundations.slice(0, Math.max(0, cap - 1));
  const entries: PlannedQueueEntry[] = selectedFoundations.map((diag) => ({
    item: diag.item,
    contentId: diag.contentId,
    roleLabel: 'Foundation',
    reason: diag.blockingReason,
  }));

  entries.push({
    item: target,
    contentId: targetId,
    roleLabel: 'Goal',
    reason: 'Target topic unlocked once foundations are solid',
  });

  return {
    title: `Prerequisites for ${target.badge}`,
    subtitle: 'Foundation-first sequence leading to target proof',
    entries,
  };
}

function buildWeakReviewPlan(
  eligibleItems: readonly ProofSummary[],
  params: BuildGuidedSessionPlanParams,
  cap: number
): BuiltPresetPlan | null {
  const validActiveChapter =
    params.activeChapter !== undefined && Number.isFinite(params.activeChapter)
      ? Math.trunc(params.activeChapter)
      : null;

  const candidates: Array<{
    item: ProofSummary;
    contentId: ContentId;
    mastery: ItemMasteryState;
  }> = [];

  for (let i = 0; i < eligibleItems.length; i++) {
    const item = eligibleItems[i];
    const contentId = getContentId(item);
    const mastery = getMasteryOrUnseen(item, contentId, params.masteryById);
    if (mastery.needsReview || mastery.tier === 'practiced') {
      candidates.push({ item, contentId, mastery });
    }
  }

  if (candidates.length === 0) return null;

  candidates.sort((left, right) => {
    if (left.mastery.needsReview !== right.mastery.needsReview) {
      return left.mastery.needsReview ? -1 : 1;
    }

    if (validActiveChapter !== null) {
      const leftActive = left.item.chapter === validActiveChapter ? 0 : 1;
      const rightActive = right.item.chapter === validActiveChapter ? 0 : 1;
      if (leftActive !== rightActive) return leftActive - rightActive;
    }

    if (left.mastery.score !== right.mastery.score) {
      return left.mastery.score - right.mastery.score;
    }

    const leftProblem = isProblemKind(left.item.kind) ? 0 : 1;
    const rightProblem = isProblemKind(right.item.kind) ? 0 : 1;
    if (leftProblem !== rightProblem) return leftProblem - rightProblem;

    if (left.item.chapter !== right.item.chapter) {
      return left.item.chapter - right.item.chapter;
    }

    return compareContentIds(left.contentId, right.contentId);
  });

  const selected = candidates.slice(0, cap);
  return {
    title: 'Targeted Review Session',
    subtitle: 'Revisit shaky topics and lock in single-solve proofs',
    entries: selected.map(({ item, contentId, mastery }) => ({
      item,
      contentId,
      roleLabel: mastery.needsReview ? 'Review' : 'Consolidate',
      reason: mastery.needsReview
        ? mastery.reasons[0] ?? 'Needs review; verify understanding'
        : 'Solved once cleanly; revisit to lock in mastery',
    })),
  };
}

/**
 * Builds a deterministic, deduplicated multi-item guided session queue for the
 * selected study preset, returning `null` when nothing eligible needs work.
 */
export function buildGuidedSessionPlan(
  params: BuildGuidedSessionPlanParams
): GuidedSessionState | null {
  const cap = clampMaxItems(params.maxItems);
  const safeNowMs = sanitizeTimestamp(params.nowMs, 0);
  const eligibleItems = collectEligibleItems(params.items);

  let built: BuiltPresetPlan | null = null;
  switch (params.preset) {
    case 'smart_mix':
      built = buildSmartMixPlan(eligibleItems, params, cap);
      break;
    case 'chapter_drill':
      built = buildChapterDrillPlan(eligibleItems, params, cap);
      break;
    case 'prereq_repair':
      built = buildPrereqRepairPlan(eligibleItems, params, cap);
      break;
    case 'weak_review':
      built = buildWeakReviewPlan(eligibleItems, params, cap);
      break;
  }

  if (!built || built.entries.length === 0) return null;

  return createCustomGuidedSessionState({
    preset: params.preset,
    title: built.title,
    subtitle: built.subtitle,
    entries: built.entries,
    maxItems: cap,
    nowMs: safeNowMs,
  });
}
