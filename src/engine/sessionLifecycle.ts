import type { ContentId } from '../data/contentIdentity';
import type { ItemKind, LiveViewMode, ProofSummary } from '../data/types';
import type { PracticeAttemptOutcome } from './activeProofSession';
import type { ConfidenceLevel, PracticeOutcome } from './learningHistory';

export type UnifiedSessionIntent = 'study' | 'guided_example' | 'practice' | 'reference';
export type UnifiedSessionPhase =
  | 'attempt'
  | 'key_idea'
  | 'step_through'
  | 'reflect'
  | 'explore';

export interface DeriveUnifiedSessionInput {
  kind: ItemKind;
  chapter: number;
  viewMode: LiveViewMode;
  isLiveItem: boolean;
  useCanvasSteps: boolean;
  practiceMode: boolean;
  solutionRevealed: boolean;
  keyIdeaVisible: boolean;
  revealAllSteps: boolean;
  stepIdx: number;
  totalSteps: number;
}

export interface UnifiedSessionView {
  intent: UnifiedSessionIntent;
  phase: UnifiedSessionPhase;
  phaseStep: number;
  phaseTotal: number;
  phaseLabel: string;
  hidePracticeSpoilers: boolean;
  supportsPracticeMode: boolean;
  showPracticeBannerInDock: boolean;
  canStepForward: boolean;
  isAtFinalStep: boolean;
}

export const GUIDED_SESSION_PRESETS = [
  'smart_mix',
  'chapter_drill',
  'prereq_repair',
  'weak_review',
] as const;
export type GuidedSessionPreset = (typeof GUIDED_SESSION_PRESETS)[number];
export type SessionQueueEntryStatus = 'pending' | 'active' | 'completed' | 'skipped';

export interface GuidedSessionOutcomeRecord {
  outcome?: PracticeAttemptOutcome | PracticeOutcome;
  confidence?: ConfidenceLevel;
  studied?: boolean;
  recordedAtMs: number;
}

export type GuidedSessionOutcomeInput = Omit<GuidedSessionOutcomeRecord, 'recordedAtMs'> & {
  recordedAtMs?: number;
};

export const MAX_CUSTOM_SESSION_ITEMS = 8;

export interface CustomGuidedSessionEntry {
  item: ProofSummary;
  contentId?: ContentId;
  roleLabel: string;
  reason: string;
}

export interface CreateCustomGuidedSessionParams {
  preset?: GuidedSessionPreset;
  title: string;
  subtitle: string;
  entries: readonly CustomGuidedSessionEntry[];
  maxItems?: number;
  nowMs?: number;
}

export interface GuidedSessionItem {
  item: ProofSummary;
  contentId: ContentId;
  roleLabel: string;
  reason: string;
  status: SessionQueueEntryStatus;
  result: GuidedSessionOutcomeRecord | null;
}

export interface GuidedSessionState {
  sessionId: string;
  preset: GuidedSessionPreset;
  title: string;
  subtitle: string;
  startedAtMs: number;
  endedAtMs: number | null;
  activeIndex: number;
  items: GuidedSessionItem[];
}

export interface GuidedSessionMetrics {
  totalCount: number;
  completedCount: number;
  skippedCount: number;
  remainingCount: number;
  solvedIndependentCount: number;
  reviewCount: number;
  progressFraction: number;
  isComplete: boolean;
}

function sanitizeStepTotal(totalSteps: number): number {
  return Number.isFinite(totalSteps) ? Math.max(1, Math.trunc(totalSteps)) : 1;
}

function sanitizeStepIndex(stepIdx: number): number {
  return Number.isFinite(stepIdx) ? Math.trunc(stepIdx) : 0;
}

function sanitizeTimestamp(nowMs: number, fallbackMs: number): number {
  return Number.isFinite(nowMs) ? Math.trunc(nowMs) : fallbackMs;
}

function isProblemKind(kind: ItemKind): boolean {
  return kind === 'L1' || kind === 'L2' || kind === 'L3';
}

function resolveSessionIntent(kind: ItemKind, chapter: number): UnifiedSessionIntent {
  if (chapter === 12 || kind === 'Ref') return 'reference';
  if (isProblemKind(kind)) return 'practice';
  if (kind === 'WE') return 'guided_example';
  return 'study';
}

/**
 * Derives the unified per-item lifecycle view (intent, phase, labels, and spoiler
 * guards) across Study, Guided Example, Practice, Visual Canvas, and Reference modes.
 */
export function deriveUnifiedSessionView(
  input: DeriveUnifiedSessionInput
): UnifiedSessionView {
  const {
    kind,
    chapter,
    useCanvasSteps,
    practiceMode,
    solutionRevealed,
    keyIdeaVisible,
    revealAllSteps,
    stepIdx,
    totalSteps,
  } = input;

  const supportsPracticeMode = chapter <= 11 && kind !== 'Ref';
  const intent = resolveSessionIntent(kind, chapter);
  const safeTotalSteps = sanitizeStepTotal(totalSteps);
  const clampedStepIdx = Math.max(
    0,
    Math.min(safeTotalSteps - 1, sanitizeStepIndex(stepIdx))
  );
  const isAtFinalStep = clampedStepIdx >= safeTotalSteps - 1 || revealAllSteps;
  const activePracticeScaffold = practiceMode && !useCanvasSteps && supportsPracticeMode;
  const hidePracticeSpoilers = activePracticeScaffold && !solutionRevealed;
  const showPracticeBannerInDock = activePracticeScaffold;

  if (intent === 'reference') {
    return {
      intent,
      phase: 'explore',
      phaseStep: 1,
      phaseTotal: 1,
      phaseLabel: 'Exam Reference',
      hidePracticeSpoilers,
      supportsPracticeMode,
      showPracticeBannerInDock,
      canStepForward: !isAtFinalStep,
      isAtFinalStep,
    };
  }

  if (activePracticeScaffold) {
    if (!solutionRevealed) {
      return keyIdeaVisible
        ? {
            intent,
            phase: 'key_idea',
            phaseStep: 1,
            phaseTotal: 3,
            phaseLabel: 'Hint Active · Sketch Idea',
            hidePracticeSpoilers,
            supportsPracticeMode,
            showPracticeBannerInDock,
            canStepForward: true,
            isAtFinalStep,
          }
        : {
            intent,
            phase: 'attempt',
            phaseStep: 1,
            phaseTotal: 3,
            phaseLabel: 'Try On Your Own',
            hidePracticeSpoilers,
            supportsPracticeMode,
            showPracticeBannerInDock,
            canStepForward: true,
            isAtFinalStep,
          };
    }

    if (!isAtFinalStep) {
      return {
        intent,
        phase: 'step_through',
        phaseStep: 2,
        phaseTotal: 3,
        phaseLabel: `Step ${clampedStepIdx + 1} of ${safeTotalSteps}`,
        hidePracticeSpoilers,
        supportsPracticeMode,
        showPracticeBannerInDock,
        canStepForward: true,
        isAtFinalStep,
      };
    }

    return {
      intent,
      phase: 'reflect',
      phaseStep: 3,
      phaseTotal: 3,
      phaseLabel: 'Check & Reflect',
      hidePracticeSpoilers,
      supportsPracticeMode,
      showPracticeBannerInDock,
      canStepForward: false,
      isAtFinalStep,
    };
  }

  if (!isAtFinalStep) {
    const phaseLabel = useCanvasSteps
      ? `Visual Step ${clampedStepIdx + 1}/${safeTotalSteps}`
      : `Read Step ${clampedStepIdx + 1}/${safeTotalSteps}`;
    return {
      intent,
      phase: 'step_through',
      phaseStep: 1,
      phaseTotal: 2,
      phaseLabel,
      hidePracticeSpoilers,
      supportsPracticeMode,
      showPracticeBannerInDock,
      canStepForward: clampedStepIdx < safeTotalSteps - 1,
      isAtFinalStep,
    };
  }

  return {
    intent,
    phase: 'reflect',
    phaseStep: 2,
    phaseTotal: 2,
    phaseLabel:
      intent === 'guided_example' ? 'Takeaway & Practice Ready' : 'Understand & Check',
    hidePracticeSpoilers,
    supportsPracticeMode,
    showPracticeBannerInDock,
    canStepForward: false,
    isAtFinalStep,
  };
}

/**
 * Returns the currently active item in the guided session queue, or `null` if the
 * session has ended or `activeIndex` is out of bounds.
 */
export function getActiveGuidedSessionItem(
  state: GuidedSessionState
): GuidedSessionItem | null {
  return state.endedAtMs !== null ? null : (state.items[state.activeIndex] ?? null);
}

function mergeOutcomeRecord(
  existing: GuidedSessionOutcomeRecord | null,
  incoming: GuidedSessionOutcomeInput | null | undefined,
  fallbackNowMs: number
): GuidedSessionOutcomeRecord | null {
  if (!incoming) return existing;

  const recordedAtMs =
    incoming.recordedAtMs !== undefined && Number.isFinite(incoming.recordedAtMs)
      ? Math.trunc(incoming.recordedAtMs)
      : fallbackNowMs;
  const merged: GuidedSessionOutcomeRecord = { recordedAtMs };

  const outcome = incoming.outcome ?? existing?.outcome;
  if (outcome !== undefined) {
    merged.outcome = outcome;
  }

  const confidence = incoming.confidence ?? existing?.confidence;
  if (confidence !== undefined) {
    merged.confidence = confidence;
  }

  const studied = existing?.studied ? true : (incoming.studied ?? existing?.studied);
  if (studied !== undefined) {
    merged.studied = studied;
  }

  return merged;
}

/**
 * Updates an item's recorded outcome in place without advancing `activeIndex` or
 * overwriting existing `'completed'`/`'skipped'` status or prior `studied` flags.
 */
export function recordGuidedSessionOutcome(
  state: GuidedSessionState,
  contentId: ContentId,
  result: GuidedSessionOutcomeInput,
  nowMs: number
): GuidedSessionState {
  const targetIndex = state.items.findIndex((entry) => entry.contentId === contentId);
  if (targetIndex < 0) return state;

  const safeNowMs = sanitizeTimestamp(nowMs, state.startedAtMs);
  const currentEntry = state.items[targetIndex];
  const mergedResult = mergeOutcomeRecord(currentEntry.result, result, safeNowMs);

  const nextItems = state.items.map((entry, idx) =>
    idx === targetIndex ? { ...entry, result: mergedResult } : entry
  );
  return { ...state, items: nextItems };
}

function findNextPendingIndex(
  items: readonly GuidedSessionItem[],
  fromIndex: number
): number {
  for (let i = fromIndex + 1; i < items.length; i++) {
    if (items[i].status === 'pending') return i;
  }
  for (let i = 0; i < fromIndex; i++) {
    if (items[i].status === 'pending') return i;
  }
  return -1;
}

function transitionActiveItemAndAdvance(
  state: GuidedSessionState,
  nextStatus: 'completed' | 'skipped',
  result: GuidedSessionOutcomeInput | null | undefined,
  nowMs: number
): GuidedSessionState {
  if (state.endedAtMs !== null) return state;
  if (state.activeIndex < 0 || state.activeIndex >= state.items.length) return state;

  const safeNowMs = sanitizeTimestamp(nowMs, state.startedAtMs);
  const currentIndex = state.activeIndex;
  const currentEntry = state.items[currentIndex];
  const nextResult =
    nextStatus === 'completed'
      ? mergeOutcomeRecord(currentEntry.result, result, safeNowMs)
      : currentEntry.result;

  const draftItems = state.items.map((entry, idx) =>
    idx === currentIndex
      ? { ...entry, status: nextStatus, result: nextResult }
      : entry
  );

  const nextPendingIdx = findNextPendingIndex(draftItems, currentIndex);
  if (nextPendingIdx < 0) {
    return {
      ...state,
      endedAtMs: safeNowMs,
      activeIndex: draftItems.length,
      items: draftItems,
    };
  }

  draftItems[nextPendingIdx] = {
    ...draftItems[nextPendingIdx],
    status: 'active',
  };
  return {
    ...state,
    endedAtMs: null,
    activeIndex: nextPendingIdx,
    items: draftItems,
  };
}

/**
 * Marks the currently active item `'completed'` (merging any supplied outcome),
 * activates the next `'pending'` item, or ends the session when none remain.
 */
export function advanceGuidedSession(
  state: GuidedSessionState,
  result: GuidedSessionOutcomeInput | null | undefined,
  nowMs: number
): GuidedSessionState {
  return transitionActiveItemAndAdvance(state, 'completed', result, nowMs);
}

/**
 * Marks the currently active item `'skipped'` and advances to the next `'pending'`
 * item, or ends the session when none remain.
 */
export function skipGuidedSessionItem(
  state: GuidedSessionState,
  nowMs: number
): GuidedSessionState {
  return transitionActiveItemAndAdvance(state, 'skipped', null, nowMs);
}

/**
 * Jumps directly to a valid queue index, restoring any previously `'active'` item
 * to `'completed'` (if it already has a result) or `'pending'`.
 */
export function jumpToGuidedSessionIndex(
  state: GuidedSessionState,
  nextIndex: number
): GuidedSessionState {
  if (
    !Number.isInteger(nextIndex) ||
    nextIndex < 0 ||
    nextIndex >= state.items.length
  ) {
    return state;
  }

  if (
    state.endedAtMs === null &&
    state.activeIndex === nextIndex &&
    state.items[nextIndex].status === 'active'
  ) {
    return state;
  }

  const nextItems = state.items.map((entry, idx) => {
    if (idx === nextIndex) {
      return { ...entry, status: 'active' as const };
    }
    if (entry.status === 'active') {
      return {
        ...entry,
        status: (entry.result ? 'completed' : 'pending') as SessionQueueEntryStatus,
      };
    }
    return entry;
  });

  return {
    ...state,
    endedAtMs: null,
    activeIndex: nextIndex,
    items: nextItems,
  };
}

function doesOutcomeNeedReview(result: GuidedSessionOutcomeRecord | null): boolean {
  if (!result) return false;
  if (result.confidence === 1) return true;
  return (
    result.outcome === 'solved_with_hints' ||
    result.outcome === 'revealed_solution' ||
    result.outcome === 'skipped'
  );
}

/**
 * Summarizes completion, skip, independent solve, review, and progress metrics
 * for a guided session queue.
 */
export function summarizeGuidedSession(
  state: GuidedSessionState
): GuidedSessionMetrics {
  const totalCount = state.items.length;
  let completedCount = 0;
  let skippedCount = 0;
  let remainingCount = 0;
  let solvedIndependentCount = 0;
  let reviewCount = 0;

  for (let i = 0; i < totalCount; i++) {
    const entry = state.items[i];
    if (entry.status === 'completed') {
      completedCount++;
    } else if (entry.status === 'skipped') {
      skippedCount++;
    } else {
      remainingCount++;
    }

    if (entry.result?.outcome === 'solved_independent') {
      solvedIndependentCount++;
    }
    if (doesOutcomeNeedReview(entry.result)) {
      reviewCount++;
    }
  }

  return {
    totalCount,
    completedCount,
    skippedCount,
    remainingCount,
    solvedIndependentCount,
    reviewCount,
    progressFraction: totalCount > 0 ? (completedCount + skippedCount) / totalCount : 0,
    isComplete: state.endedAtMs !== null,
  };
}

/**
 * Builds a deduplicated guided-session queue directly from pre-planned entries
 * while keeping non-session reference entries excluded.
 */
export function createCustomGuidedSessionState({
  preset = 'smart_mix',
  title,
  subtitle,
  entries,
  maxItems = MAX_CUSTOM_SESSION_ITEMS,
  nowMs = 0,
}: CreateCustomGuidedSessionParams): GuidedSessionState | null {
  const cap = Number.isFinite(maxItems)
    ? Math.max(1, Math.min(MAX_CUSTOM_SESSION_ITEMS, Math.trunc(maxItems)))
    : MAX_CUSTOM_SESSION_ITEMS;
  const safeNowMs = sanitizeTimestamp(nowMs, 0);
  const seenIds = new Set<ContentId>();
  const queueItems: GuidedSessionItem[] = [];

  for (let i = 0; i < entries.length && queueItems.length < cap; i++) {
    const entry = entries[i];
    if (!entry?.item || entry.item.chapter === 12 || entry.item.kind === 'Ref') {
      continue;
    }
    const contentId =
      entry.contentId ??
      (`${entry.item.chapter}/${entry.item.id.trim().toLowerCase()}` as ContentId);
    if (seenIds.has(contentId)) continue;
    seenIds.add(contentId);
    queueItems.push({
      item: entry.item,
      contentId,
      roleLabel: entry.roleLabel,
      reason: entry.reason,
      status: queueItems.length === 0 ? 'active' : 'pending',
      result: null,
    });
  }

  if (queueItems.length === 0) return null;

  return {
    sessionId: `${preset}-${safeNowMs}-${queueItems[0].contentId}`,
    preset,
    title: title.trim() || 'Guided Study Session',
    subtitle: subtitle.trim() || 'Step through each queued proof in sequence',
    startedAtMs: safeNowMs,
    endedAtMs: null,
    activeIndex: 0,
    items: queueItems,
  };
}
