import {
  compareContentIds,
  getContentId,
  type ContentId,
} from '../data/contentIdentity';
import type { ItemKind, ProofSummary } from '../data/types';
import type { ItemLearningSummary } from './learningHistory';
import {
  assessPrerequisiteReadiness,
  type ItemMasteryState,
  type MasteryTier,
} from './mastery';
import type { ProofGraphIndex } from './proofGraph';
import {
  MAX_CUSTOM_SESSION_ITEMS,
  type CreateCustomGuidedSessionParams,
  type CustomGuidedSessionEntry,
  type GuidedSessionPreset,
} from './sessionLifecycle';

export const DAY_MS = 24 * 60 * 60 * 1000;

export const EXAM_FOCUS_PROFILES = [
  'balanced',
  'isi_uga_ugb',
  'cmi_part_a_b',
] as const;

export type ExamFocusProfile = (typeof EXAM_FOCUS_PROFILES)[number];

export type DueState =
  | 'unseen'
  | 'weak_foundation'
  | 'overdue'
  | 'due_today'
  | 'fresh';

export type RevisionBucket =
  | 'repair_prereq'
  | 'due_review'
  | 'exam_pyq'
  | 'frontier';

export type ChapterRecommendedAction =
  | 'repair'
  | 'drill_pyqs'
  | 'maintain'
  | 'start';

export interface RetentionAssessment {
  retention: number;
  intervalDays: number;
  ageDays: number;
  overdueDays: number;
  nextReviewAtMs: number | null;
  dueState: DueState;
}

export interface RevisionPyqRef {
  id?: string;
  exam?: 'ISI' | 'CMI';
  paperType?: string;
  year?: string;
  paperQ?: string;
  topicTag?: string;
  chapter: number;
  targetId: string;
  label: string;
  keyIdea?: string;
  isRepeat?: boolean;
}

export interface AdaptiveRevisionItem {
  item: ProofSummary;
  contentId: ContentId;
  mastery: ItemMasteryState;
  retention: RetentionAssessment;
  bucket: RevisionBucket;
  priorityScore: number;
  estimatedMinutes: number;
  examLabels: string[];
  weakPrereqItem: ProofSummary | null;
  reason: string;
}

export interface ChapterRevisionSummary {
  chapter: number;
  totalItems: number;
  masteredCount: number;
  weakOrDueCount: number;
  unseenCount: number;
  pyqCount: number;
  readinessPct: number;
  urgencyScore: number;
  recommendedAction: ChapterRecommendedAction;
  focusReason: string;
}

export interface AdaptivePyqTarget {
  pyqKey: string;
  exam: 'ISI' | 'CMI';
  label: string;
  paperType: string;
  year: string;
  topicTag: string;
  chapter: number;
  targetId: string;
  targetItem: ProofSummary | null;
  masteryTier: MasteryTier;
  needsReview: boolean;
  retention: number;
  priorityScore: number;
  statusLabel: string;
  reason: string;
}

export interface ScheduledRevisionItem extends AdaptiveRevisionItem {
  roleLabel: string;
}

export interface RevisionSessionBlock {
  dayIndex: number;
  label: string;
  totalMinutes: number;
  focusSummary: string;
  items: ScheduledRevisionItem[];
}

export interface AdaptiveRevisionPlan {
  generatedAtMs: number;
  examFocus: ExamFocusProfile;
  daysUntilExam: number;
  dailyMinutes: number;
  summaryStats: {
    trackedCount: number;
    masteredCount: number;
    dueNowCount: number;
    repairNeededCount: number;
    examReadyPct: number;
  };
  dueQueue: AdaptiveRevisionItem[];
  chapterHealth: ChapterRevisionSummary[];
  pyqPriorities: AdaptivePyqTarget[];
  dailyPlan: RevisionSessionBlock[];
}

export interface BuildAdaptiveRevisionPlanParams {
  items: readonly ProofSummary[];
  masteryById: ReadonlyMap<ContentId, ItemMasteryState>;
  summaries?: Readonly<Record<ContentId, ItemLearningSummary>>;
  pyqEntries?: ReadonlyArray<RevisionPyqRef>;
  graph?: Pick<ProofGraphIndex, 'nodesByKey' | 'dependsOnByKey' | 'usedByByKey'>;
  examFocus?: ExamFocusProfile;
  daysUntilExam?: number;
  dailyMinutes?: number;
  activeChapter?: number;
  nowMs: number;
}

const MINUTES_BY_KIND: Record<ItemKind, number> = {
  Bridge: 6,
  Def: 6,
  Lem: 8,
  Thm: 10,
  WE: 8,
  L1: 10,
  L2: 14,
  L3: 18,
  Ref: 5,
};

function clampUnit(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

function clampInt(value: number | undefined, min: number, max: number, fallback: number): number {
  if (value === undefined || !Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, Math.trunc(value)));
}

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

function inferExamKind(ref: RevisionPyqRef): 'ISI' | 'CMI' {
  if (ref.exam === 'ISI' || ref.exam === 'CMI') return ref.exam;
  if (ref.paperType?.startsWith('CMI') || ref.label.toUpperCase().startsWith('CMI')) {
    return 'CMI';
  }
  return 'ISI';
}

function estimateStudyMinutes(item: ProofSummary): number {
  return MINUTES_BY_KIND[item.kind] ?? 10;
}

function computeBaseIntervalDays(
  mastery: ItemMasteryState,
  summary: ItemLearningSummary | null
): number {
  const confidence = summary?.latestConfidence ?? null;
  const solves = summary?.independentSolves ?? 0;

  if (mastery.tier === 'mastered' && !mastery.needsReview) {
    let interval = 10;
    if (solves >= 2) interval += 4;
    if (confidence === 3) interval += 4;
    if (summary && summary.distinctStudyDays >= 2) interval += 3;
    return Math.min(21, interval);
  }

  if (mastery.tier === 'practiced' && !mastery.needsReview) {
    if (confidence === 3) return 6;
    if (confidence === 2) return 4;
    if (confidence === 1) return 2;
    return 4;
  }

  if (mastery.needsReview) {
    if (confidence === 1 || summary?.lastAttemptOutcome === 'revealed_solution') {
      return 1;
    }
    if (summary?.lastQuickCheckCorrect === false) return 1.25;
    return 1.75;
  }

  if (mastery.tier === 'in_progress') {
    if (confidence === 3) return 3;
    return 1.5;
  }

  return 0;
}

/**
 * Evaluates current memory retention and spaced-repetition review state for an item
 * from its derived mastery tier, confidence rating, and time since last activity.
 */
export function computeMemoryRetention(
  mastery: ItemMasteryState,
  summary: ItemLearningSummary | null | undefined,
  nowMs: number
): RetentionAssessment {
  const resolvedSummary = summary ?? mastery.summary ?? null;
  if (mastery.tier === 'unseen' && !resolvedSummary?.lastActivityAtMs) {
    return {
      retention: 0,
      intervalDays: 0,
      ageDays: 0,
      overdueDays: 0,
      nextReviewAtMs: null,
      dueState: 'unseen',
    };
  }

  const safeNowMs = Number.isFinite(nowMs) ? Math.trunc(nowMs) : Date.now();
  const lastMs = resolvedSummary?.lastActivityAtMs ?? null;
  const intervalDays = computeBaseIntervalDays(mastery, resolvedSummary);

  if (lastMs === null || !Number.isFinite(lastMs) || intervalDays <= 0) {
    const dueState: DueState = mastery.needsReview ? 'weak_foundation' : 'due_today';
    return {
      retention: mastery.tier === 'mastered' ? 0.85 : mastery.tier === 'practiced' ? 0.65 : 0.35,
      intervalDays: Math.max(1, intervalDays),
      ageDays: 0,
      overdueDays: mastery.needsReview ? 1 : 0,
      nextReviewAtMs: lastMs,
      dueState,
    };
  }

  const ageDays = Math.max(0, (safeNowMs - lastMs) / DAY_MS);
  const decay = Math.exp((-Math.LN2 * ageDays) / intervalDays);
  const retention = clampUnit(Number(decay.toFixed(4)));
  const nextReviewAtMs = Math.trunc(lastMs + intervalDays * DAY_MS);
  const overdueDays = Number(((safeNowMs - nextReviewAtMs) / DAY_MS).toFixed(2));

  let dueState: DueState;
  if (mastery.needsReview && (mastery.tier === 'in_progress' || mastery.score < 50)) {
    dueState = 'weak_foundation';
  } else if (overdueDays > 0.25) {
    dueState = 'overdue';
  } else if (overdueDays >= -0.75 || mastery.needsReview) {
    dueState = 'due_today';
  } else {
    dueState = 'fresh';
  }

  return {
    retention,
    intervalDays,
    ageDays: Number(ageDays.toFixed(2)),
    overdueDays,
    nextReviewAtMs,
    dueState,
  };
}

function getExamWeightBonus(
  refs: readonly RevisionPyqRef[],
  examFocus: ExamFocusProfile,
  horizonFactor: number
): number {
  if (refs.length === 0) return 0;
  let score = 0;
  for (const ref of refs) {
    const exam = inferExamKind(ref);
    const repeatWeight = ref.isRepeat ? 0.5 : 1;
    if (examFocus === 'isi_uga_ugb') {
      score += (exam === 'ISI' ? 10 : 3) * repeatWeight;
    } else if (examFocus === 'cmi_part_a_b') {
      score += (exam === 'CMI' ? 12 : 4) * repeatWeight;
    } else {
      score += 7 * repeatWeight;
    }
  }
  return Math.min(26, Math.round(score * (0.85 + 0.3 * horizonFactor)));
}

function classifyBucket(
  mastery: ItemMasteryState,
  retention: RetentionAssessment,
  weakPrereqItem: ProofSummary | null,
  examLabels: readonly string[],
  downstreamCount: number
): RevisionBucket {
  if (weakPrereqItem || (downstreamCount >= 2 && mastery.tier !== 'mastered')) {
    if (retention.dueState === 'weak_foundation' || weakPrereqItem !== null) {
      return 'repair_prereq';
    }
  }
  if (
    retention.dueState === 'overdue' ||
    retention.dueState === 'due_today' ||
    retention.dueState === 'weak_foundation'
  ) {
    return 'due_review';
  }
  if (examLabels.length > 0 && mastery.tier === 'unseen') {
    return 'exam_pyq';
  }
  return 'frontier';
}

function describePriorityReason(
  bucket: RevisionBucket,
  mastery: ItemMasteryState,
  retention: RetentionAssessment,
  weakPrereqItem: ProofSummary | null,
  examLabels: readonly string[]
): string {
  if (weakPrereqItem) {
    return `Strengthen ${weakPrereqItem.badge} prerequisite before revising this step`;
  }
  if (retention.dueState === 'weak_foundation') {
    return mastery.reasons[0] ?? 'Previous attempt needs another clean pass';
  }
  if (retention.dueState === 'overdue') {
    const days = Math.max(1, Math.round(retention.overdueDays));
    return `Due ${days}d ago (${Math.round(retention.retention * 100)}% estimated recall)`;
  }
  if (retention.dueState === 'due_today') {
    return `Ready for spaced review today (${Math.round(retention.retention * 100)}% recall)`;
  }
  if (bucket === 'exam_pyq' && examLabels.length > 0) {
    return `Unseen exam target linked to ${examLabels[0]}`;
  }
  if (mastery.tier === 'unseen') {
    return 'Next high-leverage proof on the study frontier';
  }
  return `Fresh in memory (${Math.round(retention.retention * 100)}% recall)`;
}

const REVISION_ROLES: Record<RevisionBucket, string> = {
  repair_prereq: 'Stabilize',
  due_review: 'Review',
  exam_pyq: 'Exam PYQ',
  frontier: 'Practice',
};

type OrderedEntry = CustomGuidedSessionEntry & { contentId: ContentId };

/** Expand raw targets once. Already scheduled days keep their exact membership. */
function orderRevisionTargets(targets: readonly AdaptiveRevisionItem[]): OrderedEntry[] {
  const entries: OrderedEntry[] = [];
  const seen = new Set<ContentId>();
  const add = (item: ProofSummary, roleLabel: string, reason: string) => {
    const contentId = getContentId(item);
    if (seen.has(contentId) || item.kind === 'Ref' || item.chapter === 12) return;
    seen.add(contentId);
    entries.push({ item, contentId, roleLabel, reason });
  };

  for (const target of targets) {
    if (seen.has(target.contentId)) continue;
    if ('roleLabel' in target && typeof target.roleLabel === 'string') {
      add(target.item, target.roleLabel, target.reason);
      continue;
    }
    if (target.weakPrereqItem) {
      add(target.weakPrereqItem, 'Prereq Repair', `Unlocks ${target.item.badge} (${target.item.title})`);
    }
    add(target.item, REVISION_ROLES[target.bucket], target.reason);
  }
  return entries;
}

function buildDailyBlocks(
  targets: readonly AdaptiveRevisionItem[],
  scored: readonly AdaptiveRevisionItem[],
  dailyMinutes: number,
  daysUntilExam: number
): RevisionSessionBlock[] {
  const byId = new Map(scored.map(entry => [entry.contentId, entry]));
  const queue: ScheduledRevisionItem[] = [];
  for (const entry of orderRevisionTargets(targets)) {
    const source = byId.get(entry.contentId);
    if (!source || source.estimatedMinutes > dailyMinutes) continue;
    const repair = entry.roleLabel === 'Prereq Repair';
    queue.push({
      ...source,
      roleLabel: entry.roleLabel,
      reason: entry.reason,
      bucket: repair ? 'repair_prereq' : source.bucket,
      weakPrereqItem: repair ? null : source.weakPrereqItem,
    });
  }
  const maxDays = Math.min(3, Math.max(1, daysUntilExam));
  const labels = ['Today', 'Tomorrow', 'Day 3'];
  const blocks: RevisionSessionBlock[] = [];
  let cursor = 0;

  for (let d = 0; d < maxDays && cursor < queue.length; d++) {
    const picked: ScheduledRevisionItem[] = [];
    let minutes = 0;
    while (cursor < queue.length) {
      const candidate = queue[cursor];
      if (minutes + candidate.estimatedMinutes > dailyMinutes) {
        break;
      }
      picked.push(candidate);
      minutes += candidate.estimatedMinutes;
      cursor++;
      if (picked.length >= MAX_CUSTOM_SESSION_ITEMS) break;
    }

    if (picked.length === 0) break;
    const repairCount = picked.filter((x) => x.bucket === 'repair_prereq').length;
    const dueCount = picked.filter((x) => x.bucket === 'due_review').length;
    const examCount = picked.filter((x) => x.examLabels.length > 0).length;
    const parts: string[] = [];
    if (repairCount > 0) parts.push(`${repairCount} prereq repair`);
    if (dueCount > 0) parts.push(`${dueCount} spaced review`);
    if (examCount > 0) parts.push(`${examCount} PYQ-linked`);
    if (parts.length === 0) parts.push(`${picked.length} frontier steps`);

    blocks.push({
      dayIndex: d + 1,
      label: labels[d] ?? `Day ${d + 1}`,
      totalMinutes: minutes,
      focusSummary: parts.join(' + '),
      items: picked,
    });
  }

  return blocks;
}

/**
 * Generates an adaptive spaced-repetition and ISI/CMI exam-priority study plan
 * from current learning summaries, mastery states, dependency structure, and PYQ targets.
 */
export function buildAdaptiveRevisionPlan({
  items,
  masteryById,
  summaries,
  pyqEntries = [],
  graph,
  examFocus = 'balanced',
  daysUntilExam,
  dailyMinutes,
  activeChapter,
  nowMs,
}: BuildAdaptiveRevisionPlanParams): AdaptiveRevisionPlan {
  const safeDaysUntilExam = clampInt(daysUntilExam, 1, 90, 14);
  const safeDailyMinutes = clampInt(dailyMinutes, 15, 240, 45);
  const safeNowMs = Number.isFinite(nowMs) ? Math.trunc(nowMs) : Date.now();
  const horizonFactor = clampUnit((28 - Math.min(28, safeDaysUntilExam)) / 21);

  const studyItems = items.filter((item) => item.chapter !== 12 && item.kind !== 'Ref');
  const itemByKey = new Map<ContentId, ProofSummary>();
  const localIndex = new Map<string, ProofSummary>();
  for (const item of studyItems) {
    const cid = getContentId(item);
    itemByKey.set(cid, item);
    localIndex.set(`${item.chapter}/${item.id.toLowerCase()}`, item);
  }

  const pyqsByContentId = new Map<ContentId, RevisionPyqRef[]>();
  for (const ref of pyqEntries) {
    const target = localIndex.get(`${ref.chapter}/${ref.targetId.toLowerCase()}`);
    const cid = target
      ? getContentId(target)
      : (`${ref.chapter}/${ref.targetId.trim().toLowerCase()}` as ContentId);
    const list = pyqsByContentId.get(cid);
    if (list) list.push(ref);
    else pyqsByContentId.set(cid, [ref]);
  }

  let trackedCount = 0;
  let masteredCount = 0;
  let dueNowCount = 0;
  let repairNeededCount = 0;
  let readinessSum = 0;

  const scoredItems: AdaptiveRevisionItem[] = [];
  const itemMapForChapter = new Map<number, AdaptiveRevisionItem[]>();

  for (const item of studyItems) {
    const contentId = getContentId(item);
    const mastery = masteryById.get(contentId) ?? createUnseenMasteryState(item, contentId);
    const summary = summaries?.[contentId] ?? mastery.summary ?? null;
    const retention = computeMemoryRetention(mastery, summary, safeNowMs);

    if (mastery.tier !== 'unseen') trackedCount++;
    if (mastery.tier === 'mastered' && !mastery.needsReview) masteredCount++;
    readinessSum += mastery.score / 100;

    const linkedRefs = pyqsByContentId.get(contentId) ?? [];
    const examLabels = linkedRefs.map((r) => r.label);
    const downstreamCount = graph?.usedByByKey.get(contentId)?.length ?? 0;

    let weakPrereqItem: ProofSummary | null = null;
    if (graph && mastery.tier !== 'mastered') {
      const readiness = assessPrerequisiteReadiness(item, graph, masteryById);
      weakPrereqItem = readiness.weakestFirst.find(entry => itemByKey.has(entry.contentId))?.item ?? null;
    }

    const dueUrgency =
      retention.dueState === 'weak_foundation'
        ? 44
        : retention.dueState === 'overdue'
          ? Math.min(46, 28 + Math.round(retention.overdueDays * 3))
          : retention.dueState === 'due_today'
            ? 30
            : retention.dueState === 'unseen'
              ? 18
              : Math.max(0, Math.round((1 - retention.retention) * 14));

    const prereqBonus = Math.min(18, downstreamCount * 3);
    const priorityBonus =
      item.priority === 'essential' || item.priority === 'both' ? 8 : item.isPyq ? 6 : 0;
    const examBonus = getExamWeightBonus(linkedRefs, examFocus, horizonFactor);
    const weakRepairPenaltyLift = weakPrereqItem ? 10 : 0;
    const bookmarkedBonus = mastery.bookmarked ? 6 : 0;
    const activeChapterBonus = activeChapter && item.chapter === activeChapter ? 5 : 0;
    const freshSuppression =
      retention.dueState === 'fresh' && mastery.tier === 'mastered' && !mastery.needsReview
        ? -35
        : 0;

    const priorityScore = Math.max(
      0,
      dueUrgency +
        prereqBonus +
        priorityBonus +
        examBonus +
        weakRepairPenaltyLift +
        bookmarkedBonus +
        activeChapterBonus +
        freshSuppression
    );

    const bucket = classifyBucket(
      mastery,
      retention,
      weakPrereqItem,
      examLabels,
      downstreamCount
    );

    if (
      retention.dueState === 'overdue' ||
      retention.dueState === 'due_today' ||
      retention.dueState === 'weak_foundation'
    ) {
      dueNowCount++;
    }
    if (bucket === 'repair_prereq' || mastery.needsReview) {
      repairNeededCount++;
    }

    const entry: AdaptiveRevisionItem = {
      item,
      contentId,
      mastery,
      retention,
      bucket,
      priorityScore,
      estimatedMinutes: estimateStudyMinutes(item),
      examLabels,
      weakPrereqItem,
      reason: describePriorityReason(
        bucket,
        mastery,
        retention,
        weakPrereqItem,
        examLabels
      ),
    };
    scoredItems.push(entry);

    const chList = itemMapForChapter.get(item.chapter);
    if (chList) chList.push(entry);
    else itemMapForChapter.set(item.chapter, [entry]);
  }

  scoredItems.sort((a, b) => {
    if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
    if (a.retention.retention !== b.retention.retention) {
      return a.retention.retention - b.retention.retention;
    }
    if (a.item.chapter !== b.item.chapter) return a.item.chapter - b.item.chapter;
    return compareContentIds(a.contentId, b.contentId);
  });

  const dueQueue = scoredItems.filter((x) => x.priorityScore > 0).slice(0, 18);
  const retentionByCid = new Map<ContentId, RetentionAssessment>();
  for (const scored of scoredItems) {
    retentionByCid.set(scored.contentId, scored.retention);
  }

  const chapterHealth: ChapterRevisionSummary[] = [];
  for (let ch = 1; ch <= 11; ch++) {
    const list = itemMapForChapter.get(ch) ?? [];
    const totalItems = list.length;
    let chMastered = 0;
    let weakOrDue = 0;
    let unseenCount = 0;
    let chPyqCount = 0;
    let scoreSum = 0;
    let repairCount = 0;
    let hasWeakFoundation = false;
    let topItemScore = 0;

    for (let i = 0; i < list.length; i++) {
      const x = list[i];
      scoreSum += x.mastery.score;
      if (x.priorityScore > topItemScore) topItemScore = x.priorityScore;
      if (x.mastery.tier === 'mastered' && !x.mastery.needsReview) chMastered++;
      if (x.mastery.tier === 'unseen') unseenCount++;
      if (x.item.isPyq || x.examLabels.length > 0) chPyqCount++;
      if (x.bucket === 'repair_prereq') repairCount++;
      if (x.retention.dueState === 'weak_foundation') hasWeakFoundation = true;
      if (
        x.retention.dueState === 'weak_foundation' ||
        x.retention.dueState === 'overdue' ||
        x.retention.dueState === 'due_today' ||
        x.mastery.needsReview
      ) {
        weakOrDue++;
      }
    }

    const readinessPct = totalItems > 0 ? Math.round(scoreSum / totalItems) : 0;
    const urgencyScore = Math.round(
      weakOrDue * 8 + repairCount * 5 + (100 - readinessPct) * 0.4 + topItemScore * 0.35
    );

    let recommendedAction: ChapterRecommendedAction;
    let focusReason: string;
    if (repairCount > 0 || hasWeakFoundation) {
      recommendedAction = 'repair';
      focusReason = `${weakOrDue} weak or overdue proof${weakOrDue === 1 ? '' : 's'} need stabilization`;
    } else if (weakOrDue > 0 || (unseenCount > 0 && chPyqCount > 0)) {
      recommendedAction = unseenCount === totalItems ? 'start' : 'drill_pyqs';
      focusReason =
        unseenCount === totalItems
          ? `Untouched chapter with ${chPyqCount} exam-linked targets`
          : `${chPyqCount} exam problems ready for timed practice`;
    } else if (chMastered === totalItems && totalItems > 0) {
      recommendedAction = 'maintain';
      focusReason = 'Chapter foundation mastered; light maintenance only';
    } else {
      recommendedAction = 'drill_pyqs';
      focusReason = 'Continue problem-solving consolidation';
    }

    chapterHealth.push({
      chapter: ch,
      totalItems,
      masteredCount: chMastered,
      weakOrDueCount: weakOrDue,
      unseenCount,
      pyqCount: chPyqCount,
      readinessPct,
      urgencyScore,
      recommendedAction,
      focusReason,
    });
  }

  const pyqDecorated = pyqEntries.map((ref, idx) => {
    const normalizedTarget = ref.targetId.trim().toLowerCase();
    const targetItem = localIndex.get(`${ref.chapter}/${normalizedTarget}`) ?? null;
    const cid = targetItem
      ? getContentId(targetItem)
      : (`${ref.chapter}/${normalizedTarget}` as ContentId);
    const mastery =
      masteryById.get(cid) ??
      (targetItem ? createUnseenMasteryState(targetItem, cid) : undefined);
    const tier: MasteryTier = mastery?.tier ?? 'unseen';
    const needsReview = mastery?.needsReview ?? false;
    const retention =
      retentionByCid.get(cid) ??
      (mastery !== undefined
        ? computeMemoryRetention(mastery, summaries?.[cid] ?? null, safeNowMs)
        : {
            retention: 0,
            intervalDays: 0,
            ageDays: 0,
            overdueDays: 0,
            nextReviewAtMs: null,
            dueState: 'unseen' as const,
          });
    const exam = inferExamKind(ref);

    const examMatchBoost =
      examFocus === 'isi_uga_ugb'
        ? exam === 'ISI'
          ? 24
          : 6
        : examFocus === 'cmi_part_a_b'
          ? exam === 'CMI'
            ? 24
            : 6
          : 15;

    const masteryUrgency =
      needsReview || retention.dueState === 'weak_foundation'
        ? 40
        : retention.dueState === 'overdue'
          ? 34
          : tier === 'unseen'
            ? 26
            : tier === 'in_progress'
              ? 24
              : tier === 'practiced'
                ? 16
                : 4;

    const repeatPenalty = ref.isRepeat ? -8 : 0;
    const recencyNum = parseInt(ref.year ?? '0', 10);
    const recencyBonus = Number.isFinite(recencyNum) && recencyNum >= 2022 ? 6 : 0;
    const priorityScore = Math.max(
      1,
      examMatchBoost + masteryUrgency + recencyBonus + repeatPenalty
    );

    let statusLabel: string;
    let reason: string;
    if (needsReview || retention.dueState === 'weak_foundation') {
      statusLabel = 'Needs Review';
      reason = 'Revisit proof idea before timed mock attempt';
    } else if (retention.dueState === 'overdue' || retention.dueState === 'due_today') {
      statusLabel = 'Due Now';
      reason = `Recall decaying (${Math.round(retention.retention * 100)}%); refresh now`;
    } else if (tier === 'unseen') {
      statusLabel = 'High-Yield Unseen';
      reason = `Not yet attempted under ${exam} focus`;
    } else if (tier === 'mastered') {
      statusLabel = 'Solid';
      reason = 'Verified cleanly; keep warm in final week';
    } else {
      statusLabel = 'Consolidate';
      reason = 'Build speed on an independent blind solve';
    }

    return {
      sortCid: cid,
      row: {
        pyqKey: ref.id ?? `${exam}-${ref.chapter}-${ref.targetId}-${idx}`,
        exam,
        label: ref.label,
        paperType: ref.paperType ?? exam,
        year: ref.year ?? '',
        topicTag: ref.topicTag ?? '',
        chapter: ref.chapter,
        targetId: ref.targetId,
        targetItem,
        masteryTier: tier,
        needsReview,
        retention: retention.retention,
        priorityScore,
        statusLabel,
        reason,
      } satisfies AdaptivePyqTarget,
    };
  });

  pyqDecorated.sort((a, b) => {
    if (b.row.priorityScore !== a.row.priorityScore) {
      return b.row.priorityScore - a.row.priorityScore;
    }
    if (a.row.chapter !== b.row.chapter) return a.row.chapter - b.row.chapter;
    return compareContentIds(a.sortCid, b.sortCid);
  });

  const pyqPriorities: AdaptivePyqTarget[] = pyqDecorated.map((d) => d.row);

  const dailyPlan = buildDailyBlocks(dueQueue, scoredItems, safeDailyMinutes, safeDaysUntilExam);
  const examReadyPct =
    studyItems.length > 0 ? Math.round((readinessSum / studyItems.length) * 100) : 0;

  return {
    generatedAtMs: safeNowMs,
    examFocus,
    daysUntilExam: safeDaysUntilExam,
    dailyMinutes: safeDailyMinutes,
    summaryStats: {
      trackedCount,
      masteredCount,
      dueNowCount,
      repairNeededCount,
      examReadyPct,
    },
    dueQueue,
    chapterHealth,
    pyqPriorities,
    dailyPlan,
  };
}

/**
 * Converts adaptive revision targets (expanding prerequisite repairs first when helpful)
 * into a payload compatible with `useGuidedSession.startCustomSession`.
 */
export function buildRevisionSessionPlanInput(
  targets: readonly AdaptiveRevisionItem[],
  options: {
    preset?: GuidedSessionPreset;
    title?: string;
    subtitle?: string;
    maxItems?: number;
  } = {}
): CreateCustomGuidedSessionParams {
  const cap = clampInt(options.maxItems, 1, MAX_CUSTOM_SESSION_ITEMS, MAX_CUSTOM_SESSION_ITEMS);
  const entries = orderRevisionTargets(targets).slice(0, cap);

  return {
    preset: options.preset ?? 'smart_mix',
    title: options.title ?? 'Adaptive Revision Queue',
    subtitle:
      options.subtitle ??
      'Ordered by memory decay, prerequisite readiness, and exam priority',
    entries,
    maxItems: entries.length,
  };
}
