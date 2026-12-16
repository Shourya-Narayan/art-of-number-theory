import { compareContentIds, getContentId, type ContentId } from '../data/contentIdentity';
import type { ItemKind, ProofSummary } from '../data/types';
import {
  assessPrerequisiteReadiness,
  type ItemMasteryState,
  type PrerequisiteReadiness,
} from './mastery';
import type { GraphNodeInfo, ProofGraphIndex, ProofNeighborhood } from './proofGraph';

export type LearningStageId = 'bridges' | 'theory' | 'examples' | 'practice' | 'reference';

export interface LearningStageGroup {
  id: LearningStageId;
  title: string;
  subtitle: string;
  items: ProofSummary[];
}

export interface LearningRecommendationOptions {
  masteryById?: ReadonlyMap<ContentId, ItemMasteryState>;
  readiness?: PrerequisiteReadiness | null;
  graph?: Pick<ProofGraphIndex, 'nodesByKey' | 'dependsOnByKey' | 'usedByByKey'>;
}

export interface NextLearningRecommendation {
  nextInChapter: ProofSummary | null;
  recommendedPractice: ProofSummary | null;
  starterBridge: ProofSummary | null;
  reviewPrerequisite?: ProofSummary | null;
  readiness?: PrerequisiteReadiness | null;
  practiceReason?: string | null;
}

export type StudyRecommendationKind = 'repair_prerequisite' | 'continue_path' | 'reinforce';

export interface StudyTargetRecommendation {
  item: ProofSummary;
  contentId: ContentId;
  kind: StudyRecommendationKind;
  priorityScore: number;
  reason: string;
  mastery: ItemMasteryState;
  readiness: PrerequisiteReadiness;
}

export interface RecommendStudyTargetsOptions {
  activeChapter?: number;
  currentItemId?: ContentId;
  limit?: number;
}

export function classifyLearningStage(kind: ItemKind): LearningStageId {
  switch (kind) {
    case 'Bridge':
      return 'bridges';
    case 'Def':
    case 'Lem':
    case 'Thm':
      return 'theory';
    case 'WE':
      return 'examples';
    case 'L1':
    case 'L2':
    case 'L3':
      return 'practice';
    case 'Ref':
    default:
      return 'reference';
  }
}

const STAGE_META: Record<LearningStageId, { title: string; subtitle: string }> = {
  bridges: {
    title: 'Step 1: Start Here (Foundation Bridges)',
    subtitle: 'Plain-English intuition before formal proofs',
  },
  theory: {
    title: 'Step 2: Core Definitions & Theorems',
    subtitle: 'Essential ideas and visual proofs',
  },
  examples: {
    title: 'Step 3: Guided Worked Examples',
    subtitle: 'Watch the theorems solve real problems',
  },
  practice: {
    title: 'Step 4: Practice Ladder (L1 to L3)',
    subtitle: 'Warm-ups, exam PYQs, and Olympiad challenges',
  },
  reference: {
    title: 'Exam Command Center & Playbooks',
    subtitle: 'Formulas, trigger signals, PYQs, and sprint plans',
  },
};

const STAGE_ORDER: LearningStageId[] = ['bridges', 'theory', 'examples', 'practice', 'reference'];

/**
 * Groups a chapter's items into clear progressive learning stages so newcomers
 * immediately see the intended study order instead of a flat list.
 */
export function groupChapterLearningPath(items: ProofSummary[]): LearningStageGroup[] {
  const buckets = new Map<LearningStageId, ProofSummary[]>();
  for (const id of STAGE_ORDER) {
    buckets.set(id, []);
  }
  for (const item of items) {
    const stageId = classifyLearningStage(item.kind);
    buckets.get(stageId)!.push(item);
  }
  const groups: LearningStageGroup[] = [];
  for (const id of STAGE_ORDER) {
    const stageItems = buckets.get(id)!;
    if (stageItems.length > 0) {
      groups.push({
        id,
        title: STAGE_META[id].title,
        subtitle: STAGE_META[id].subtitle,
        items: stageItems,
      });
    }
  }
  return groups;
}

const PRACTICE_ORDER: readonly ItemKind[] = ['WE', 'L1', 'L2'];

const STAGE_CONTINUE_BONUS: Record<ItemKind, number> = {
  Bridge: 24,
  Def: 20,
  Lem: 18,
  Thm: 18,
  WE: 12,
  L1: 8,
  L2: 4,
  L3: 0,
  Ref: 0,
};

function createUnseenMasteryState(item: ProofSummary, contentId: ContentId): ItemMasteryState {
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

function isCleanlyMastered(state: ItemMasteryState | undefined): boolean {
  return Boolean(state && state.tier === 'mastered' && !state.needsReview);
}

function pickNextInChapter(
  chapterItems: readonly ProofSummary[],
  currentIdx: number,
  masteryById?: ReadonlyMap<ContentId, ItemMasteryState>
): ProofSummary | null {
  if (currentIdx < 0 || currentIdx + 1 >= chapterItems.length) {
    return null;
  }
  if (masteryById) {
    for (let i = currentIdx + 1; i < chapterItems.length; i++) {
      const candidate = chapterItems[i];
      if (!isCleanlyMastered(masteryById.get(getContentId(candidate)))) {
        return candidate;
      }
    }
  }
  return chapterItems[currentIdx + 1];
}

interface PracticeCandidate {
  item: ProofSummary;
  contentId: ContentId;
  readinessStatus: PrerequisiteReadiness['status'] | null;
  masteryState: ItemMasteryState | null;
  isDirect: boolean;
}

function getReadinessOrder(status: PrerequisiteReadiness['status'] | null): number {
  if (status === 'ready') return 0;
  if (status === 'partial') return 1;
  if (status === 'missing_prereqs') return 2;
  return 0;
}

function getPracticeMasteryOrder(state: ItemMasteryState | null): number {
  if (!state) return 1;
  if (state.needsReview) return 0;
  if (state.tier === 'in_progress' || state.tier === 'unseen') return 1;
  return 2;
}

function comparePracticeCandidates(left: PracticeCandidate, right: PracticeCandidate): number {
  const readinessDiff =
    getReadinessOrder(left.readinessStatus) - getReadinessOrder(right.readinessStatus);
  if (readinessDiff !== 0) return readinessDiff;

  const masteryDiff =
    getPracticeMasteryOrder(left.masteryState) - getPracticeMasteryOrder(right.masteryState);
  if (masteryDiff !== 0) return masteryDiff;

  const kindDiff =
    PRACTICE_ORDER.indexOf(left.item.kind) - PRACTICE_ORDER.indexOf(right.item.kind);
  if (kindDiff !== 0) return kindDiff;

  return left.contentId.localeCompare(right.contentId, 'en', { numeric: true });
}

function buildPracticeCandidate(
  item: ProofSummary,
  contentId: ContentId,
  isDirect: boolean,
  masteryById?: ReadonlyMap<ContentId, ItemMasteryState>,
  graph?: LearningRecommendationOptions['graph']
): PracticeCandidate {
  const masteryState = masteryById ? getMasteryOrUnseen(item, contentId, masteryById) : null;
  const readinessStatus =
    graph && masteryById
      ? assessPrerequisiteReadiness(item, graph, masteryById).status
      : null;
  return { item, contentId, readinessStatus, masteryState, isDirect };
}

function formatPracticeReason(candidate: PracticeCandidate): string {
  if (candidate.masteryState?.needsReview) {
    return 'Needs review · solve independently';
  }
  if (candidate.masteryState?.tier === 'practiced') {
    return candidate.readinessStatus === 'ready'
      ? 'Revisit to master · prerequisites met'
      : 'Solved once · revisit to master';
  }
  if (candidate.isDirect) {
    return candidate.readinessStatus === 'ready'
      ? 'Applies this idea directly · prerequisites met'
      : 'Applies this idea directly';
  }
  return candidate.readinessStatus === 'ready'
    ? 'Chapter practice · prerequisites met'
    : 'Practice application';
}

function pickFirstDistinctCandidate(
  candidates: readonly PracticeCandidate[],
  excludedIds: ReadonlySet<ContentId>
): PracticeCandidate | null {
  for (let i = 0; i < candidates.length; i++) {
    if (!excludedIds.has(candidates[i].contentId)) {
      return candidates[i];
    }
  }
  return null;
}

function pickPersonalizedPractice(params: {
  currentId: ContentId;
  nextInChapterId: ContentId | null;
  reviewPrerequisiteId: ContentId | null;
  chapterItems: readonly ProofSummary[];
  neighborhood: Pick<ProofNeighborhood, 'usedBy' | 'discovery'>;
  masteryById?: ReadonlyMap<ContentId, ItemMasteryState>;
  graph?: LearningRecommendationOptions['graph'];
}): { item: ProofSummary | null; reason: string | null } {
  const {
    currentId,
    nextInChapterId,
    reviewPrerequisiteId,
    chapterItems,
    neighborhood,
    masteryById,
    graph,
  } = params;

  const excludedIds = new Set<ContentId>([currentId]);
  if (nextInChapterId) excludedIds.add(nextInChapterId);
  if (reviewPrerequisiteId) excludedIds.add(reviewPrerequisiteId);

  const applications = neighborhood.discovery.outgoing
    .filter((link) => link.kind === 'appliesTo')
    .map((link) => link.node);

  const directPool: GraphNodeInfo[] = [];
  const seenDirect = new Set<ContentId>();
  for (const node of [...neighborhood.usedBy, ...applications]) {
    if (!PRACTICE_ORDER.includes(node.item.kind)) continue;
    if (seenDirect.has(node.key)) continue;
    seenDirect.add(node.key);
    directPool.push(node);
  }

  const eligibleDirect = masteryById
    ? directPool.filter((node) => !isCleanlyMastered(masteryById.get(node.key)))
    : directPool;

  if (eligibleDirect.length > 0) {
    const scoredDirect = eligibleDirect
      .map((node) => buildPracticeCandidate(node.item, node.key, true, masteryById, graph))
      .sort(comparePracticeCandidates);
    const chosen = pickFirstDistinctCandidate(scoredDirect, excludedIds);
    return chosen
      ? { item: chosen.item, reason: formatPracticeReason(chosen) }
      : { item: null, reason: null };
  }

  const chapterCandidates: PracticeCandidate[] = [];
  for (let i = 0; i < chapterItems.length; i++) {
    const item = chapterItems[i];
    const matchesKind = masteryById
      ? PRACTICE_ORDER.includes(item.kind)
      : item.kind === 'WE' || item.kind === 'L1';
    if (!matchesKind) continue;
    const contentId = getContentId(item);
    if (seenDirect.has(contentId)) continue;
    if (masteryById && isCleanlyMastered(masteryById.get(contentId))) continue;
    chapterCandidates.push(
      buildPracticeCandidate(item, contentId, false, masteryById, graph)
    );
  }

  if (masteryById) {
    chapterCandidates.sort(comparePracticeCandidates);
  }

  const chosenFallback = pickFirstDistinctCandidate(chapterCandidates, excludedIds);
  return chosenFallback
    ? { item: chosenFallback.item, reason: formatPracticeReason(chosenFallback) }
    : { item: null, reason: null };
}

/**
 * Computes next-step navigation along the current chapter and direct practice links.
 * When called with 3 arguments (or without mastery/readiness options), preserves the
 * exact baseline behavior used by relation migration checks.
 */
export function getNextLearningRecommendation(
  current: ProofSummary,
  chapterItems: readonly ProofSummary[],
  neighborhood: Pick<ProofNeighborhood, 'usedBy' | 'discovery'>,
  options?: LearningRecommendationOptions
): NextLearningRecommendation {
  const currentId = getContentId(current);
  const idx = chapterItems.findIndex((item) => getContentId(item) === currentId);
  const hasPersonalization = Boolean(options?.masteryById || options?.readiness);

  const nextInChapter = pickNextInChapter(chapterItems, idx, options?.masteryById);
  const nextInChapterId = nextInChapter ? getContentId(nextInChapter) : null;
  const stage = classifyLearningStage(current.kind);
  const firstBridge = chapterItems.find((it) => it.kind === 'Bridge') ?? null;

  if (!hasPersonalization) {
    let recommendedPractice: ProofSummary | null = null;
    if (stage === 'bridges' || stage === 'theory') {
      const applications = neighborhood.discovery.outgoing
        .filter((link) => link.kind === 'appliesTo')
        .map((link) => link.node);
      const candidates = [...neighborhood.usedBy, ...applications]
        .filter((node) => PRACTICE_ORDER.includes(node.item.kind))
        .sort(
          (left, right) =>
            PRACTICE_ORDER.indexOf(left.item.kind) - PRACTICE_ORDER.indexOf(right.item.kind) ||
            left.key.localeCompare(right.key, 'en', { numeric: true })
        );
      recommendedPractice =
        candidates[0]?.item ??
        chapterItems.find((it) => it.kind === 'WE' || it.kind === 'L1') ??
        null;
      if (recommendedPractice && nextInChapterId && getContentId(recommendedPractice) === nextInChapterId) {
        recommendedPractice = null;
      }
    }

    const starterBridge =
      firstBridge && getContentId(firstBridge) !== currentId ? firstBridge : null;

    return {
      nextInChapter,
      recommendedPractice,
      starterBridge,
      reviewPrerequisite: null,
      readiness: options?.readiness ?? null,
      practiceReason: null,
    };
  }

  const masteryById = options?.masteryById;
  const graph = options?.graph;
  const readiness: PrerequisiteReadiness | null =
    options?.readiness ??
    (graph && masteryById ? assessPrerequisiteReadiness(current, graph, masteryById) : null);

  const reviewCandidate =
    readiness && readiness.status !== 'ready' && readiness.weakestFirst.length > 0
      ? readiness.weakestFirst[0].item
      : null;
  const reviewPrerequisite =
    reviewCandidate && getContentId(reviewCandidate) !== currentId ? reviewCandidate : null;
  const reviewPrerequisiteId = reviewPrerequisite ? getContentId(reviewPrerequisite) : null;

  let recommendedPractice: ProofSummary | null = null;
  let practiceReason: string | null = null;
  if (stage === 'bridges' || stage === 'theory') {
    const picked = pickPersonalizedPractice({
      currentId,
      nextInChapterId,
      reviewPrerequisiteId,
      chapterItems,
      neighborhood,
      masteryById,
      graph,
    });
    recommendedPractice = picked.item;
    practiceReason = picked.reason;
  }

  const firstBridgeId = firstBridge ? getContentId(firstBridge) : null;
  const starterBridge =
    firstBridge && firstBridgeId !== currentId && firstBridgeId !== reviewPrerequisiteId
      ? firstBridge
      : null;

  return {
    nextInChapter,
    recommendedPractice,
    starterBridge,
    reviewPrerequisite,
    readiness,
    practiceReason,
  };
}

function computeDownstreamLeverage(
  contentId: ContentId,
  graph: Pick<ProofGraphIndex, 'usedByByKey'>
): number {
  const usedBy = graph.usedByByKey.get(contentId);
  if (!usedBy || usedBy.length === 0) return 0;
  let pyqCount = 0;
  let theoryCount = 0;
  for (let i = 0; i < usedBy.length; i++) {
    if (usedBy[i].isPyq) pyqCount++;
    if (usedBy[i].isTheory) theoryCount++;
  }
  return Math.min(18, pyqCount * 4 + theoryCount * 2 + Math.min(4, usedBy.length));
}

// Score tiers (deterministic, high to low):
//   - Ready/partial repair_prerequisite: ~230..360 (deepest foundations outrank blocked intermediates)
//   - Urgent needsReview reinforce (active chapter): ~180..231
//   - Ready continue_path (active chapter): ~150..202
//   - Practiced reinforce (active chapter) / inactive needsReview: ~125..180
//   - Inactive continue_path / inactive practiced: ~90..140
function scoreRepairPrerequisite(params: {
  mastery: ItemMasteryState;
  readinessStatus: PrerequisiteReadiness['status'];
  blockedDependentsCount: number;
  blocksCurrentItem: boolean;
  blocksActiveChapter: boolean;
  isActiveChapter: boolean;
  leverageScore: number;
}): number {
  const {
    mastery,
    readinessStatus,
    blockedDependentsCount,
    blocksCurrentItem,
    blocksActiveChapter,
    isActiveChapter,
    leverageScore,
  } = params;
  let score = 220;
  if (readinessStatus === 'ready') score += 40;
  else if (readinessStatus === 'partial') score += 10;
  else score -= 110;

  if (blocksCurrentItem) score += 60;
  if (blocksActiveChapter) score += 25;
  if (isActiveChapter) score += 15;
  score += Math.min(30, blockedDependentsCount * 12);
  if (mastery.needsReview) score += 20;
  if (mastery.tier === 'in_progress') score += 10;
  score += leverageScore;
  return score;
}

function scoreContinuePath(params: {
  item: ProofSummary;
  mastery: ItemMasteryState;
  node: GraphNodeInfo | undefined;
  isActiveChapter: boolean;
  leverageScore: number;
}): number {
  const { item, mastery, node, isActiveChapter, leverageScore } = params;
  let score = 100;
  if (isActiveChapter) score += 50;
  score += STAGE_CONTINUE_BONUS[item.kind];
  if (mastery.tier === 'in_progress') score += 12;
  if (item.priority === 'essential' || item.priority === 'both') score += 10;
  else if (item.priority === 'low-prob') score -= 4;
  if (item.isPyq || node?.isPyq) score += 4;
  score += leverageScore;
  return score;
}

function scoreReinforce(params: {
  item: ProofSummary;
  mastery: ItemMasteryState;
  readinessStatus: PrerequisiteReadiness['status'];
  isActiveChapter: boolean;
  leverageScore: number;
}): number {
  const { item, mastery, readinessStatus, isActiveChapter, leverageScore } = params;
  if (mastery.needsReview) {
    let score = 135;
    if (readinessStatus === 'ready') score += 20;
    if (isActiveChapter) score += 40;
    score += Math.round((100 - Math.max(0, Math.min(100, mastery.score))) / 10);
    if (item.priority === 'essential' || item.priority === 'both') score += 8;
    score += leverageScore;
    return score;
  }

  let score = 80;
  if (readinessStatus === 'ready') score += 10;
  if (isActiveChapter) score += 35;
  if (item.priority === 'essential' || item.priority === 'both') score += 6;
  score += Math.floor(leverageScore / 2);
  return score;
}

function buildContinuePathReason(
  item: ProofSummary,
  mastery: ItemMasteryState,
  node: GraphNodeInfo | undefined,
  isActiveChapter: boolean
): string {
  const prefix =
    mastery.tier === 'in_progress'
      ? isActiveChapter
        ? `Prerequisites met · Continue in Ch. ${item.chapter}`
        : `Prerequisites met · Continue Ch. ${item.chapter}`
      : isActiveChapter
        ? `Prerequisites met · Ready next in Ch. ${item.chapter}`
        : `Prerequisites met · Ready in Ch. ${item.chapter}`;

  if (
    (item.kind === 'Thm' || item.kind === 'Lem' || item.kind === 'Def') &&
    (item.priority === 'essential' || item.priority === 'both')
  ) {
    return `${prefix} · Essential theorem`;
  }
  if (
    (item.kind === 'L1' || item.kind === 'L2' || item.kind === 'L3') &&
    (item.isPyq || node?.isPyq)
  ) {
    return `${prefix} · Direct exam practice`;
  }
  return prefix;
}

function compareStudyTargets(
  left: StudyTargetRecommendation,
  right: StudyTargetRecommendation
): number {
  return (
    right.priorityScore - left.priorityScore ||
    left.item.chapter - right.item.chapter ||
    compareContentIds(left.contentId, right.contentId)
  );
}

/**
 * Recommends top study targets across the curriculum (or chapter slice) using
 * honest mastery state and explicit `requires` prerequisite readiness.
 */
export function recommendStudyTargets(
  items: readonly ProofSummary[],
  graph: Pick<ProofGraphIndex, 'nodesByKey' | 'dependsOnByKey' | 'usedByByKey'>,
  masteryById: ReadonlyMap<ContentId, ItemMasteryState>,
  options?: RecommendStudyTargetsOptions
): StudyTargetRecommendation[] {
  const rawLimit = options?.limit;
  const limit =
    rawLimit === undefined
      ? 3
      : Number.isFinite(rawLimit)
        ? Math.max(0, Math.floor(rawLimit))
        : 3;
  if (limit === 0) return [];

  const activeChapter = options?.activeChapter;
  const currentItemId = options?.currentItemId;

  const entries: Array<{
    item: ProofSummary;
    contentId: ContentId;
    mastery: ItemMasteryState;
    readiness: PrerequisiteReadiness;
  }> = [];
  const seenIds = new Set<ContentId>();

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (item.kind === 'Ref') continue;
    const contentId = getContentId(item);
    if (seenIds.has(contentId)) continue;
    seenIds.add(contentId);

    const mastery = getMasteryOrUnseen(item, contentId, masteryById);
    const readiness = assessPrerequisiteReadiness(item, graph, masteryById);
    entries.push({ item, contentId, mastery, readiness });
  }

  const blockedDependentsCountById = new Map<ContentId, number>();
  const blocksCurrentIds = new Set<ContentId>();
  const blocksActiveChapterIds = new Set<ContentId>();

  const recordBlockedPrereqs = (
    dependentId: ContentId,
    dependentChapter: number,
    readiness: PrerequisiteReadiness
  ): void => {
    if (readiness.status === 'ready') return;
    const isCurrent = dependentId === currentItemId;
    const isActiveDep = activeChapter !== undefined && dependentChapter === activeChapter;
    for (let i = 0; i < readiness.weakestFirst.length; i++) {
      const prereqId = readiness.weakestFirst[i].contentId;
      blockedDependentsCountById.set(
        prereqId,
        (blockedDependentsCountById.get(prereqId) ?? 0) + 1
      );
      if (isCurrent) blocksCurrentIds.add(prereqId);
      if (isActiveDep) blocksActiveChapterIds.add(prereqId);
    }
  };

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const isActiveStarted =
      entry.mastery.tier !== 'unseen' && !isCleanlyMastered(entry.mastery);
    const isCurrent = entry.contentId === currentItemId;
    if (!isActiveStarted && !isCurrent) continue;
    recordBlockedPrereqs(entry.contentId, entry.item.chapter, entry.readiness);
  }

  if (currentItemId && !seenIds.has(currentItemId)) {
    const currentNode = graph.nodesByKey.get(currentItemId);
    if (currentNode) {
      const currentReadiness = assessPrerequisiteReadiness(
        currentNode.item,
        graph,
        masteryById
      );
      recordBlockedPrereqs(currentItemId, currentNode.item.chapter, currentReadiness);
    }
  }

  const primary: StudyTargetRecommendation[] = [];
  const fallback: StudyTargetRecommendation[] = [];

  for (let i = 0; i < entries.length; i++) {
    const { item, contentId, mastery, readiness } = entries[i];
    if (contentId === currentItemId) continue;
    if (isCleanlyMastered(mastery)) continue;

    const blockedDependentsCount = blockedDependentsCountById.get(contentId) ?? 0;
    const blocksCurrentItem = blocksCurrentIds.has(contentId);
    const blocksActiveChapter = blocksActiveChapterIds.has(contentId);
    const isActiveChapter = activeChapter !== undefined && item.chapter === activeChapter;
    const node = graph.nodesByKey.get(contentId);
    const leverageScore = computeDownstreamLeverage(contentId, graph);

    if (blockedDependentsCount > 0) {
      const priorityScore = scoreRepairPrerequisite({
        mastery,
        readinessStatus: readiness.status,
        blockedDependentsCount,
        blocksCurrentItem,
        blocksActiveChapter,
        isActiveChapter,
        leverageScore,
      });
      const reason = blocksCurrentItem
        ? mastery.needsReview
          ? 'Prerequisite needed for the current topic · needs review'
          : 'Prerequisite needed for the current topic'
        : `Blocks ${blockedDependentsCount} started ${blockedDependentsCount === 1 ? 'topic' : 'topics'} downstream`;
      primary.push({
        item,
        contentId,
        kind: 'repair_prerequisite',
        priorityScore,
        reason,
        mastery,
        readiness,
      });
      continue;
    }

    if (
      readiness.status === 'ready' &&
      (mastery.tier === 'unseen' || (mastery.tier === 'in_progress' && !mastery.needsReview))
    ) {
      const priorityScore = scoreContinuePath({
        item,
        mastery,
        node,
        isActiveChapter,
        leverageScore,
      });
      primary.push({
        item,
        contentId,
        kind: 'continue_path',
        priorityScore,
        reason: buildContinuePathReason(item, mastery, node, isActiveChapter),
        mastery,
        readiness,
      });
      continue;
    }

    if (
      (mastery.needsReview || mastery.tier === 'practiced') &&
      readiness.status !== 'missing_prereqs'
    ) {
      const priorityScore = scoreReinforce({
        item,
        mastery,
        readinessStatus: readiness.status,
        isActiveChapter,
        leverageScore,
      });
      primary.push({
        item,
        contentId,
        kind: 'reinforce',
        priorityScore,
        reason: mastery.needsReview
          ? 'Needs review · verify understanding'
          : 'Solved independently once · revisit to master',
        mastery,
        readiness,
      });
      continue;
    }

    const fallbackKind: StudyRecommendationKind =
      mastery.needsReview || mastery.tier === 'practiced' ? 'reinforce' : 'continue_path';
    const fallbackScore =
      (isActiveChapter ? 40 : 0) +
      (readiness.status === 'partial' ? 20 : 0) +
      (mastery.needsReview ? 15 : 0) +
      STAGE_CONTINUE_BONUS[item.kind] +
      leverageScore;
    fallback.push({
      item,
      contentId,
      kind: fallbackKind,
      priorityScore: fallbackScore,
      reason:
        fallbackKind === 'reinforce'
          ? 'Needs review · verify prerequisites too'
          : `Review prerequisites first · Ch. ${item.chapter}`,
      mastery,
      readiness,
    });
  }

  const chosen = primary.length > 0 ? primary : fallback;
  chosen.sort(compareStudyTargets);
  return chosen.slice(0, limit);
}
