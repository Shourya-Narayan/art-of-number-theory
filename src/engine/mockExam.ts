import {
  compareContentIds,
  getContentId,
  type ContentId,
} from '../data/contentIdentity';
import type { ProofSummary } from '../data/types';
import {
  CONCEPT_TAXONOMY,
  normalizeConceptText,
  type ConceptDefinition,
} from './conceptSearch';
import {
  MIN_OCCURRED_AT_MS,
  type LearningEventInput,
  type PracticeOutcome,
} from './learningHistory';
import {
  assessPrerequisiteReadiness,
  type ItemMasteryState,
} from './mastery';
import { mulberry32 } from './math/core';
import type { ProofGraphIndex } from './proofGraph';
import type { AdaptivePyqTarget, RevisionPyqRef } from './revisionPlanner';
import type {
  CreateCustomGuidedSessionParams,
  CustomGuidedSessionEntry,
} from './sessionLifecycle';

export const MOCK_EXAM_PRESETS = [
  'isi_uga_sprint',
  'isi_ugb_proof',
  'cmi_mixed',
  'adaptive_weak_spot',
] as const;

export type MockExamPresetId = (typeof MOCK_EXAM_PRESETS)[number];
export type MockExamPhase = 'setup' | 'in_progress' | 'review';
export type MockExamGrade = PracticeOutcome;

export interface MockExamPresetMeta {
  id: MockExamPresetId;
  title: string;
  shortLabel: string;
  examBadge: 'ISI UGA' | 'ISI UGB' | 'CMI' | 'Adaptive';
  questionCount: number;
  durationMinutes: number;
  description: string;
}

export const MOCK_EXAM_PRESET_SPECS: ReadonlyArray<MockExamPresetMeta> = [
  {
    id: 'isi_uga_sprint',
    title: 'ISI UGA Rapid Sprint',
    shortLabel: 'ISI UGA Sprint',
    examBadge: 'ISI UGA',
    questionCount: 6,
    durationMinutes: 30,
    description: 'Six rapid-fire ISI UGA problems built for sharp 5-minute pacing and clean elimination.',
  },
  {
    id: 'isi_ugb_proof',
    title: 'ISI UGB Proof Paper',
    shortLabel: 'ISI UGB Proofs',
    examBadge: 'ISI UGB',
    questionCount: 4,
    durationMinutes: 60,
    description: 'Four subjective ISI UGB proof problems with 15-minute deep-write pacing and full rubric grading.',
  },
  {
    id: 'cmi_mixed',
    title: 'CMI Part A + B Mock',
    shortLabel: 'CMI Mixed Mock',
    examBadge: 'CMI',
    questionCount: 5,
    durationMinutes: 60,
    description: 'Balanced five-problem CMI Part A and Part B paper drawn from official 2010-2026 archives.',
  },
  {
    id: 'adaptive_weak_spot',
    title: 'Adaptive Weak-Spot Stress Test',
    shortLabel: 'Adaptive Stress',
    examBadge: 'Adaptive',
    questionCount: 5,
    durationMinutes: 45,
    description: 'Targets your highest-urgency unseen, overdue, and review-flagged PYQ proofs under a live clock.',
  },
];

export interface MockExamQuestion {
  index: number;
  contentId: ContentId;
  item: ProofSummary;
  pyqLabel: string;
  paperType: string;
  year: string;
  topicTag: string;
  conceptIds: string[];
  elapsedSec: number;
  flagged: boolean;
  hintRevealed: boolean;
  scratchpad: string;
  selfGrade: MockExamGrade | null;
}

export interface MockExamSessionState {
  examId: string;
  preset: MockExamPresetId;
  title: string;
  seed: number;
  phase: MockExamPhase;
  durationSec: number;
  elapsedTotalSec: number;
  startedAtMs: number;
  submittedAtMs: number | null;
  paused: boolean;
  activeIndex: number;
  resultsCommitted: boolean;
  questions: MockExamQuestion[];
}

export interface CreateMockExamSessionParams {
  preset: MockExamPresetId;
  items: readonly ProofSummary[];
  pyqEntries: readonly RevisionPyqRef[];
  pyqPriorities?: readonly AdaptivePyqTarget[];
  concepts?: readonly ConceptDefinition[];
  seed?: number;
  nowMs?: number;
}

export interface MockExamBreakdownRow {
  key: string;
  label: string;
  total: number;
  graded: number;
  earnedPoints: number;
  accuracyPct: number;
}

export interface MockExamReport {
  totalQuestions: number;
  gradedCount: number;
  solvedCleanCount: number;
  partialHintCount: number;
  hintsUsedCount: number;
  missedCount: number;
  blankCount: number;
  earnedPoints: number;
  maxPoints: number;
  scorePct: number;
  elapsedTotalSec: number;
  durationSec: number;
  overtimeSec: number;
  avgSecPerQuestion: number;
  byChapter: MockExamBreakdownRow[];
  byTechnique: MockExamBreakdownRow[];
  eventsToRecord: LearningEventInput[];
  repairSessionInput: CreateCustomGuidedSessionParams | null;
}

export interface BuildMockExamReportParams {
  session: MockExamSessionState;
  masteryById?: ReadonlyMap<ContentId, ItemMasteryState>;
  graph?: Pick<ProofGraphIndex, 'nodesByKey' | 'dependsOnByKey' | 'usedByByKey'>;
  concepts?: readonly ConceptDefinition[];
  nowMs?: number;
}

const MAX_QUESTION_ELAPSED_SEC = 7200;

function sanitizeInt(value: number | undefined, fallback: number): number {
  return value !== undefined && Number.isFinite(value) ? Math.trunc(value) : fallback;
}

function getPresetSpec(preset: MockExamPresetId): MockExamPresetMeta {
  return (
    MOCK_EXAM_PRESET_SPECS.find((spec) => spec.id === preset) ??
    MOCK_EXAM_PRESET_SPECS[0]
  );
}

function inferExamKind(ref: RevisionPyqRef): 'ISI' | 'CMI' {
  if (ref.exam === 'ISI' || ref.exam === 'CMI') return ref.exam;
  if (ref.paperType?.startsWith('CMI') || ref.label.toUpperCase().startsWith('CMI')) {
    return 'CMI';
  }
  return 'ISI';
}

interface CompiledMockConcept {
  id: string;
  starters: ReadonlySet<ContentId>;
  chapters: ReadonlySet<number>;
  keywords: readonly string[];
}

const compiledMockConceptsCache = new WeakMap<
  readonly ConceptDefinition[],
  readonly CompiledMockConcept[]
>();

function getCompiledMockConcepts(
  concepts: readonly ConceptDefinition[]
): readonly CompiledMockConcept[] {
  const cached = compiledMockConceptsCache.get(concepts);
  if (cached) return cached;
  const compiled = concepts.map((c) => ({
    id: c.id,
    starters: new Set<ContentId>(c.starterIds),
    chapters: new Set<number>(c.chapters),
    keywords: c.keywords.map((kw) => normalizeConceptText(kw)).filter((kw) => kw.length > 0),
  }));
  compiledMockConceptsCache.set(concepts, compiled);
  return compiled;
}

function classifyQuestionConcepts(
  item: ProofSummary,
  contentId: ContentId,
  topicTag: string,
  concepts: readonly ConceptDefinition[]
): string[] {
  const compiled = getCompiledMockConcepts(concepts);
  const matched: string[] = [];
  const normHay = normalizeConceptText(`${item.title} ${topicTag}`);

  for (const concept of compiled) {
    if (concept.starters.has(contentId)) {
      matched.push(concept.id);
      continue;
    }
    const inChapter = concept.chapters.has(item.chapter);
    let kwHits = 0;
    for (const kw of concept.keywords) {
      if (normHay.includes(kw)) kwHits++;
    }
    if ((inChapter && kwHits >= 1) || kwHits >= 2) {
      matched.push(concept.id);
    }
  }

  if (matched.length === 0) {
    const chFallback = compiled.find((c) => c.chapters.has(item.chapter));
    if (chFallback) matched.push(chFallback.id);
  }
  return matched.slice(0, 3);
}

interface ResolvedPyqCandidate {
  contentId: ContentId;
  item: ProofSummary;
  pyqLabel: string;
  paperType: string;
  year: string;
  topicTag: string;
  exam: 'ISI' | 'CMI';
  priorityScore: number;
}

function matchesPresetCandidate(preset: MockExamPresetId, cand: ResolvedPyqCandidate): boolean {
  if (preset === 'isi_uga_sprint') return cand.paperType === 'ISI UGA';
  if (preset === 'isi_ugb_proof') return cand.paperType === 'ISI UGB';
  if (preset === 'cmi_mixed') return cand.exam === 'CMI';
  return true;
}

function resolveUniqueCandidates(
  items: readonly ProofSummary[],
  pyqEntries: readonly RevisionPyqRef[],
  pyqPriorities?: readonly AdaptivePyqTarget[],
  presetFilter?: MockExamPresetId
): ResolvedPyqCandidate[] {
  const itemByLocalKey = new Map<string, ProofSummary>();
  for (const item of items) {
    if (item.chapter === 12 || item.kind === 'Ref') continue;
    itemByLocalKey.set(`${item.chapter}/${item.id.toLowerCase()}`, item);
  }

  const priorityByCid = new Map<ContentId, number>();
  if (pyqPriorities) {
    for (const p of pyqPriorities) {
      const cid = `${p.chapter}/${p.targetId.trim().toLowerCase()}` as ContentId;
      const prev = priorityByCid.get(cid) ?? -1;
      if (p.priorityScore > prev) priorityByCid.set(cid, p.priorityScore);
    }
  }

  const deduped = new Map<ContentId, ResolvedPyqCandidate>();
  for (const ref of pyqEntries) {
    const item = itemByLocalKey.get(`${ref.chapter}/${ref.targetId.trim().toLowerCase()}`);
    if (!item) continue;
    const contentId = getContentId(item);
    const exam = inferExamKind(ref);
    const paperType = ref.paperType ?? exam;
    const priorityScore = priorityByCid.get(contentId) ?? (ref.isRepeat ? 10 : 20);
    const candidate: ResolvedPyqCandidate = {
      contentId,
      item,
      pyqLabel: ref.label || `${exam} ${ref.year ?? ''} ${ref.paperQ ?? ''}`.trim(),
      paperType,
      year: ref.year ?? '',
      topicTag: ref.topicTag ?? '',
      exam,
      priorityScore,
    };

    if (presetFilter && !matchesPresetCandidate(presetFilter, candidate)) {
      continue;
    }

    const existing = deduped.get(contentId);
    if (!existing || (!ref.isRepeat && candidate.priorityScore >= existing.priorityScore)) {
      deduped.set(contentId, candidate);
    }
  }

  return Array.from(deduped.values()).sort((a, b) =>
    compareContentIds(a.contentId, b.contentId)
  );
}

function seededShuffle<T>(input: readonly T[], seed: number): T[] {
  const arr = [...input];
  const rand = mulberry32(seed >>> 0);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function selectPresetPool(
  preset: MockExamPresetId,
  primaryPool: readonly ResolvedPyqCandidate[],
  allCandidates: readonly ResolvedPyqCandidate[],
  seed: number,
  targetCount: number
): ResolvedPyqCandidate[] {
  if (allCandidates.length === 0) return [];

  if (preset === 'adaptive_weak_spot') {
    const ranked = [...allCandidates].sort((a, b) => {
      if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
      return compareContentIds(a.contentId, b.contentId);
    });
    const topBand = ranked.slice(0, Math.min(ranked.length, Math.max(targetCount * 2, 12)));
    const rotatedOffset =
      topBand.length > targetCount
        ? Math.abs(seed - 1) % Math.max(1, topBand.length - targetCount + 1)
        : 0;
    const picked: ResolvedPyqCandidate[] = [];
    const pickedIds = new Set<ContentId>();
    const usedChapters = new Set<number>();
    const orderedBand = [...topBand.slice(rotatedOffset), ...topBand.slice(0, rotatedOffset)];
    for (const c of orderedBand) {
      if (picked.length >= targetCount) break;
      if (!usedChapters.has(c.item.chapter)) {
        picked.push(c);
        pickedIds.add(c.contentId);
        usedChapters.add(c.item.chapter);
      }
    }
    for (const c of orderedBand) {
      if (picked.length >= targetCount) break;
      if (!pickedIds.has(c.contentId)) {
        picked.push(c);
        pickedIds.add(c.contentId);
      }
    }
    return picked;
  }

  const shuffledPrimary = seededShuffle(primaryPool, seed * 7919 + 17);
  const picked: ResolvedPyqCandidate[] = [];
  const pickedIds = new Set<ContentId>();
  const chapterCounts = new Map<number, number>();

  // Prefer diverse chapters first so an exam paper spans multiple NT topics.
  for (const cand of shuffledPrimary) {
    if (picked.length >= targetCount) break;
    const chCount = chapterCounts.get(cand.item.chapter) ?? 0;
    if (chCount === 0) {
      picked.push(cand);
      pickedIds.add(cand.contentId);
      chapterCounts.set(cand.item.chapter, 1);
    }
  }

  for (const cand of shuffledPrimary) {
    if (picked.length >= targetCount) break;
    if (!pickedIds.has(cand.contentId)) {
      picked.push(cand);
      pickedIds.add(cand.contentId);
    }
  }

  if (picked.length < targetCount) {
    const fallback = seededShuffle(
      allCandidates.filter((c) => !pickedIds.has(c.contentId)),
      seed * 104729 + 31
    );
    for (const cand of fallback) {
      if (picked.length >= targetCount) break;
      picked.push(cand);
      pickedIds.add(cand.contentId);
    }
  }

  return picked;
}

/**
 * Assembles a deterministic, spoiler-free mock exam session from official ISI/CMI PYQs.
 * Deduplicates catalog ContentIds so no problem appears twice on the same paper.
 */
export function createMockExamSession({
  preset,
  items,
  pyqEntries,
  pyqPriorities,
  concepts = CONCEPT_TAXONOMY,
  seed = 1,
  nowMs = Date.now(),
}: CreateMockExamSessionParams): MockExamSessionState | null {
  const spec = getPresetSpec(preset);
  const safeSeed = Math.max(1, sanitizeInt(seed, 1));
  const safeNowMs = sanitizeInt(nowMs, 0);
  const allCandidates = resolveUniqueCandidates(items, pyqEntries, pyqPriorities);
  const primaryPool =
    preset === 'adaptive_weak_spot'
      ? allCandidates
      : resolveUniqueCandidates(items, pyqEntries, pyqPriorities, preset);
  const chosen = selectPresetPool(preset, primaryPool, allCandidates, safeSeed, spec.questionCount);
  if (chosen.length === 0) return null;

  const questions: MockExamQuestion[] = chosen.map((cand, index) => ({
    index,
    contentId: cand.contentId,
    item: cand.item,
    pyqLabel: cand.pyqLabel,
    paperType: cand.paperType,
    year: cand.year,
    topicTag: cand.topicTag,
    conceptIds: classifyQuestionConcepts(cand.item, cand.contentId, cand.topicTag, concepts),
    elapsedSec: 0,
    flagged: false,
    hintRevealed: false,
    scratchpad: '',
    selfGrade: null,
  }));

  return {
    examId: `exam-${preset}-s${safeSeed}-${safeNowMs}`,
    preset,
    title: spec.title,
    seed: safeSeed,
    phase: 'in_progress',
    durationSec: spec.durationMinutes * 60,
    elapsedTotalSec: 0,
    startedAtMs: safeNowMs,
    submittedAtMs: null,
    paused: false,
    activeIndex: 0,
    resultsCommitted: false,
    questions,
  };
}

/** Advances the active exam timer and current question clock by bounded positive seconds. */
export function tickMockExamTimer(
  state: MockExamSessionState,
  deltaSec: number
): MockExamSessionState {
  if (state.phase !== 'in_progress' || state.paused) return state;
  if (!Number.isFinite(deltaSec) || deltaSec <= 0) return state;
  const safeDelta = Math.min(30, Math.max(0, Math.round(deltaSec)));
  if (safeDelta <= 0) return state;

  const idx = state.activeIndex;
  const activeQ = state.questions[idx];
  if (!activeQ) return state;
  const nextQElapsed = Math.min(MAX_QUESTION_ELAPSED_SEC, activeQ.elapsedSec + safeDelta);
  const actualDelta = nextQElapsed - activeQ.elapsedSec;
  if (actualDelta <= 0) return state;

  const nextQuestions = state.questions.map((q, i) =>
    i === idx ? { ...q, elapsedSec: nextQElapsed } : q
  );
  return {
    ...state,
    elapsedTotalSec: state.elapsedTotalSec + actualDelta,
    questions: nextQuestions,
  };
}

/** Moves focus to another question index without mutating other exam fields. */
export function switchMockExamQuestion(
  state: MockExamSessionState,
  nextIndex: number
): MockExamSessionState {
  if (!Number.isInteger(nextIndex) || nextIndex < 0 || nextIndex >= state.questions.length) {
    return state;
  }
  if (state.activeIndex === nextIndex) return state;
  return { ...state, activeIndex: nextIndex };
}

/** Updates a question's working scratchpad text (capped at 4000 characters). */
export function updateMockExamScratchpad(
  state: MockExamSessionState,
  index: number,
  text: string
): MockExamSessionState {
  if (!Number.isInteger(index) || index < 0 || index >= state.questions.length) {
    return state;
  }
  const clipped = text.slice(0, 4000);
  if (state.questions[index].scratchpad === clipped) return state;
  return {
    ...state,
    questions: state.questions.map((q, i) => (i === index ? { ...q, scratchpad: clipped } : q)),
  };
}

/** Toggles a review flag marker on a question during the exam. */
export function toggleMockExamFlag(
  state: MockExamSessionState,
  index: number
): MockExamSessionState {
  if (!Number.isInteger(index) || index < 0 || index >= state.questions.length) {
    return state;
  }
  return {
    ...state,
    questions: state.questions.map((q, i) =>
      i === index ? { ...q, flagged: !q.flagged } : q
    ),
  };
}

/**
 * Reveals the spoiler-free opening hint for a question while the exam is active and unpaused.
 * One-way per question so post-exam grading honestly caps hint-assisted solves at 0.5 pt.
 */
export function revealMockExamHint(
  state: MockExamSessionState,
  index: number
): MockExamSessionState {
  if (state.phase !== 'in_progress' || state.paused) return state;
  if (!Number.isInteger(index) || index < 0 || index >= state.questions.length) {
    return state;
  }
  if (state.questions[index].hintRevealed) return state;
  return {
    ...state,
    questions: state.questions.map((q, i) =>
      i === index ? { ...q, hintRevealed: true } : q
    ),
  };
}

/** Toggles pause state while the exam is in progress. */
export function toggleMockExamPause(state: MockExamSessionState): MockExamSessionState {
  if (state.phase !== 'in_progress') return state;
  return { ...state, paused: !state.paused };
}

/** Submits the paper, locking the clock and entering the post-exam grading room. */
export function submitMockExam(
  state: MockExamSessionState,
  nowMs: number
): MockExamSessionState {
  if (state.phase === 'review') return state;
  return {
    ...state,
    phase: 'review',
    paused: false,
    submittedAtMs: sanitizeInt(nowMs, state.startedAtMs),
  };
}

/** Records the learner's honest self-grade for a question in the review room. */
export function gradeMockExamQuestion(
  state: MockExamSessionState,
  index: number,
  grade: MockExamGrade
): MockExamSessionState {
  if (state.phase !== 'review' || state.resultsCommitted) return state;
  if (!Number.isInteger(index) || index < 0 || index >= state.questions.length) {
    return state;
  }
  const target = state.questions[index];
  const effectiveGrade: MockExamGrade =
    target.hintRevealed && grade === 'solved_independent' ? 'solved_with_hints' : grade;
  if (target.selfGrade === effectiveGrade) return state;
  return {
    ...state,
    questions: state.questions.map((q, i) =>
      i === index ? { ...q, selfGrade: effectiveGrade } : q
    ),
  };
}

/** Marks exam results as committed to learning history so saving is single-shot. */
export function markMockExamResultsCommitted(
  state: MockExamSessionState
): MockExamSessionState {
  if (state.resultsCommitted) return state;
  return { ...state, resultsCommitted: true };
}

function gradePoints(grade: MockExamGrade | null): number {
  if (grade === 'solved_independent') return 1;
  if (grade === 'solved_with_hints') return 0.5;
  return 0;
}

/**
 * Produces a complete post-exam diagnostic report: score, timing, chapter and technique
 * breakdowns, honest `LearningEventInput` payloads, and a guided weak-spot repair queue.
 */
export function buildMockExamReport({
  session,
  masteryById,
  graph,
  concepts = CONCEPT_TAXONOMY,
  nowMs = session.submittedAtMs ?? Date.now(),
}: BuildMockExamReportParams): MockExamReport {
  const rawNowMs = sanitizeInt(nowMs, 0);
  const safeNowMs =
    rawNowMs >= MIN_OCCURRED_AT_MS ? rawNowMs : Math.max(MIN_OCCURRED_AT_MS, Date.now());
  const conceptLabelMap = new Map(concepts.map((c) => [c.id, c.shortLabel]));

  let gradedCount = 0;
  let solvedCleanCount = 0;
  let partialHintCount = 0;
  let hintsUsedCount = 0;
  let missedCount = 0;
  let blankCount = 0;
  let earnedPoints = 0;

  const chapterAgg = new Map<number, { total: number; graded: number; earned: number }>();
  const techAgg = new Map<string, { label: string; total: number; graded: number; earned: number }>();
  const eventsToRecord: LearningEventInput[] = [];
  const repairEntries: CustomGuidedSessionEntry[] = [];
  const repairSeen = new Set<ContentId>();

  const pushRepair = (item: ProofSummary, roleLabel: string, reason: string) => {
    const cid = getContentId(item);
    if (repairSeen.has(cid) || item.chapter === 12 || item.kind === 'Ref') return;
    repairSeen.add(cid);
    repairEntries.push({ item, contentId: cid, roleLabel, reason });
  };

  for (let i = 0; i < session.questions.length; i++) {
    const q = session.questions[i];
    if (q.hintRevealed) hintsUsedCount++;
    const pts = gradePoints(q.selfGrade);
    if (q.selfGrade !== null) {
      gradedCount++;
      earnedPoints += pts;
      if (q.selfGrade === 'solved_independent') solvedCleanCount++;
      else if (q.selfGrade === 'solved_with_hints') partialHintCount++;
      else if (q.selfGrade === 'revealed_solution') missedCount++;
      else if (q.selfGrade === 'skipped') blankCount++;

      eventsToRecord.push({
        contentId: q.contentId,
        kind: 'practice_attempt',
        outcome: q.selfGrade,
        durationSec: Math.max(0, Math.min(MAX_QUESTION_ELAPSED_SEC, Math.trunc(q.elapsedSec))),
        occurredAtMs: safeNowMs + i,
      });

      if (q.selfGrade !== 'solved_independent') {
        if (graph && masteryById) {
          const readiness = assessPrerequisiteReadiness(q.item, graph, masteryById);
          const weak = readiness.weakestFirst[0]?.item ?? null;
          if (weak) {
            pushRepair(
              weak,
              'Prereq Repair',
              `Foundation for ${q.pyqLabel} (${q.item.badge})`
            );
          }
        }
        pushRepair(
          q.item,
          q.selfGrade === 'solved_with_hints' ? 'Consolidate' : 'Exam Miss',
          `${q.pyqLabel} · ${q.topicTag || q.item.title}`
        );
      }
    }

    const chRec = chapterAgg.get(q.item.chapter) ?? { total: 0, graded: 0, earned: 0 };
    chRec.total++;
    if (q.selfGrade !== null) {
      chRec.graded++;
      chRec.earned += pts;
    }
    chapterAgg.set(q.item.chapter, chRec);

    for (const cid of q.conceptIds) {
      const label = conceptLabelMap.get(cid) ?? cid;
      const tRec = techAgg.get(cid) ?? { label, total: 0, graded: 0, earned: 0 };
      tRec.total++;
      if (q.selfGrade !== null) {
        tRec.graded++;
        tRec.earned += pts;
      }
      techAgg.set(cid, tRec);
    }
  }

  const totalQuestions = session.questions.length;
  const maxPoints = totalQuestions;
  const scorePct = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;
  const overtimeSec = Math.max(0, session.elapsedTotalSec - session.durationSec);
  const avgSecPerQuestion =
    totalQuestions > 0 ? Math.round(session.elapsedTotalSec / totalQuestions) : 0;

  const byChapter: MockExamBreakdownRow[] = Array.from(chapterAgg.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([ch, rec]) => ({
      key: `ch-${ch}`,
      label: `Ch. ${ch}`,
      total: rec.total,
      graded: rec.graded,
      earnedPoints: rec.earned,
      accuracyPct: rec.graded > 0 ? Math.round((rec.earned / rec.graded) * 100) : 0,
    }));

  const byTechnique: MockExamBreakdownRow[] = Array.from(techAgg.entries())
    .map(([key, rec]) => ({
      key,
      label: rec.label,
      total: rec.total,
      graded: rec.graded,
      earnedPoints: rec.earned,
      accuracyPct: rec.graded > 0 ? Math.round((rec.earned / rec.graded) * 100) : 0,
    }))
    .sort((a, b) => a.accuracyPct - b.accuracyPct || b.total - a.total || a.label.localeCompare(b.label));

  const repairSessionInput: CreateCustomGuidedSessionParams | null =
    repairEntries.length > 0
      ? {
          preset: 'weak_review',
          title: `${session.title} Repair`,
          subtitle: `${repairEntries.length} exam follow-up ${repairEntries.length === 1 ? 'step' : 'steps'}`,
          entries: repairEntries,
          maxItems: Math.min(8, repairEntries.length),
        }
      : null;

  return {
    totalQuestions,
    gradedCount,
    solvedCleanCount,
    partialHintCount,
    hintsUsedCount,
    missedCount,
    blankCount,
    earnedPoints,
    maxPoints,
    scorePct,
    elapsedTotalSec: session.elapsedTotalSec,
    durationSec: session.durationSec,
    overtimeSec,
    avgSecPerQuestion,
    byChapter,
    byTechnique,
    eventsToRecord,
    repairSessionInput,
  };
}
