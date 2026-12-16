import type { ContentId } from '../data/contentIdentity';
import type { ItemKind, LiveViewMode } from '../data/types';

export type SessionEventKind =
  | 'study_visit'
  | 'study_time'
  | 'quick_check'
  | 'practice_attempt'
  | 'self_rating';

export type PracticeAttemptOutcome =
  | 'solved_independent'
  | 'solved_with_hints'
  | 'revealed_solution'
  | 'skipped';

export type ConfidenceRating = 1 | 2 | 3;

export type SessionEventPayload = {
  contentId: ContentId;
  chapter: number;
  kind: SessionEventKind;
  occurredAtMs: number;
  durationSec: number;
  viewMode?: LiveViewMode;
  altSolIdx?: number;
  stepsRevealed?: number;
  totalSteps?: number;
  hintsUsed?: number;
  outcome?: PracticeAttemptOutcome;
  correct?: boolean;
  isRetry?: boolean;
  selectedIndex?: number;
  confidence?: ConfidenceRating;
};

export const ACTIVE_DWELL_THRESHOLD_MS = 15_000;
export const MIN_ATTEMPT_DWELL_MS = 2_000;
export const VISIT_THROTTLE_MS = 30 * 60 * 1000;
export const MAX_SESSION_DURATION_SEC = 7200;

const MAX_SESSION_DWELL_MS = MAX_SESSION_DURATION_SEC * 1000;

export interface ActiveProofSessionState {
  readonly contentId: ContentId;
  readonly chapter: number;
  readonly itemKind: ItemKind;
  readonly viewMode: LiveViewMode;
  readonly altSolIdx: number;
  readonly totalSteps: number;
  readonly startedAtMs: number;
  readonly lastClockAtMs: number;
  readonly activeDwellMs: number;
  // Null until the first action, which can legitimately occur at zero seconds.
  readonly emittedDurationSec: number | null;
  readonly isVisible: boolean;
  readonly practiceMode: boolean;
  readonly keyIdeaUsed: boolean;
  readonly hintsUsed: number;
  readonly stepsRevealed: number;
  readonly maxStepReached: number;
  readonly hasSteppedToEnd: boolean;
  readonly studyVisitEmitted: boolean;
  readonly attemptFinalized: boolean;
  readonly loggedOutcome: PracticeAttemptOutcome | null;
  readonly quickCheckAnsweredInCycle: boolean;
}

export type SessionTransitionResult = {
  state: ActiveProofSessionState;
  events: SessionEventPayload[];
};

export interface CreateActiveProofSessionParams {
  contentId: ContentId;
  chapter: number;
  itemKind: ItemKind;
  viewMode: LiveViewMode;
  altSolIdx?: number;
  totalSteps: number;
  practiceMode: boolean;
  initialStepIdx?: number;
  isVisible?: boolean;
  nowMs: number;
}

function sanitizeTimestamp(nowMs: number, fallbackMs: number): number {
  return Number.isFinite(nowMs) ? Math.trunc(nowMs) : fallbackMs;
}

function sanitizeNonNegativeInt(value: number): number {
  return Number.isFinite(value) ? Math.max(0, Math.trunc(value)) : 0;
}

function getDurationSec(activeDwellMs: number): number {
  const clampedMs = Math.max(0, Math.min(MAX_SESSION_DWELL_MS, activeDwellMs));
  return Math.min(MAX_SESSION_DURATION_SEC, Math.round(clampedMs / 1000));
}

function advanceClock(
  state: ActiveProofSessionState,
  nowMs: number
): ActiveProofSessionState {
  const safeNowMs = sanitizeTimestamp(nowMs, state.lastClockAtMs);
  const nextClockMs = Math.max(state.lastClockAtMs, safeNowMs);
  if (!state.isVisible) {
    return nextClockMs === state.lastClockAtMs
      ? state
      : { ...state, lastClockAtMs: nextClockMs };
  }
  const deltaMs = Math.max(0, nextClockMs - state.lastClockAtMs);
  const nextDwellMs = Math.min(MAX_SESSION_DWELL_MS, state.activeDwellMs + deltaMs);
  if (nextClockMs === state.lastClockAtMs && nextDwellMs === state.activeDwellMs) {
    return state;
  }
  return {
    ...state,
    lastClockAtMs: nextClockMs,
    activeDwellMs: nextDwellMs,
  };
}

// Round the cumulative clock once. Independently rounding the time between
// consecutive actions would lose or invent time on fast interactions.
function emitSessionEvent(
  state: ActiveProofSessionState,
  action: Omit<SessionEventPayload, 'contentId' | 'chapter' | 'occurredAtMs' | 'durationSec'>
): SessionTransitionResult {
  const elapsed = getDurationSec(state.activeDwellMs);
  const durationSec = elapsed - (state.emittedDurationSec ?? 0);
  if (action.kind === 'study_time' && durationSec <= 0) return { state, events: [] };
  return {
    state: { ...state, emittedDurationSec: elapsed },
    events: [{
      contentId: state.contentId,
      chapter: state.chapter,
      occurredAtMs: state.lastClockAtMs,
      durationSec,
      ...action,
    }],
  };
}

function flushStudyTime(state: ActiveProofSessionState): SessionTransitionResult {
  const engaged = state.emittedDurationSec !== null ||
    state.activeDwellMs >= ACTIVE_DWELL_THRESHOLD_MS || state.hasSteppedToEnd;
  return engaged ? emitSessionEvent(state, { kind: 'study_time' }) : { state, events: [] };
}

function viewDetails(state: ActiveProofSessionState) {
  return {
    viewMode: state.viewMode,
    altSolIdx: state.altSolIdx,
    stepsRevealed: state.stepsRevealed,
    ...(state.totalSteps >= 1 && { totalSteps: state.totalSteps }),
  };
}

function emitPracticeAttempt(
  state: ActiveProofSessionState,
  outcome: PracticeAttemptOutcome,
  confidence?: ConfidenceRating
): SessionTransitionResult {
  return emitSessionEvent({ ...state, attemptFinalized: true, loggedOutcome: outcome }, {
    kind: 'practice_attempt',
    ...viewDetails(state),
    hintsUsed: state.hintsUsed,
    outcome,
    ...(confidence !== undefined && { confidence }),
  });
}

/**
 * Checks whether a study_visit event may be emitted for this session given the
 * single-visit session guard and the per-ContentId 30-minute throttle window.
 */
export function canEmitStudyVisit(
  state: ActiveProofSessionState,
  nowMs: number,
  lastVisitByContentId?: ReadonlyMap<ContentId, number>
): boolean {
  if (state.studyVisitEmitted) return false;
  if (!lastVisitByContentId) return true;
  const lastVisitMs = lastVisitByContentId.get(state.contentId);
  if (lastVisitMs === undefined || !Number.isFinite(lastVisitMs)) return true;
  return nowMs - lastVisitMs >= VISIT_THROTTLE_MS;
}

function maybeEmitStudyVisit(
  state: ActiveProofSessionState,
  occurredAtMs: number,
  lastVisitByContentId?: ReadonlyMap<ContentId, number>
): SessionTransitionResult {
  if (!canEmitStudyVisit(state, occurredAtMs, lastVisitByContentId)) {
    return { state, events: [] };
  }
  return emitSessionEvent({ ...state, studyVisitEmitted: true }, {
    kind: 'study_visit',
    ...viewDetails(state),
  });
}

/**
 * Creates the initial state for an active proof study or practice session.
 */
export function createActiveProofSession(
  params: CreateActiveProofSessionParams
): ActiveProofSessionState {
  const safeNowMs = sanitizeTimestamp(params.nowMs, 0);
  const totalSteps = sanitizeNonNegativeInt(params.totalSteps);
  const altSolIdx = sanitizeNonNegativeInt(params.altSolIdx ?? 0);
  const initialStepIdx =
    params.initialStepIdx !== undefined
      ? sanitizeNonNegativeInt(params.initialStepIdx)
      : 0;
  const stepsRevealed = !params.practiceMode
    ? totalSteps
    : initialStepIdx > 0
      ? Math.min(totalSteps, initialStepIdx + 1)
      : 0;
  const maxStepReached =
    totalSteps > 0 ? Math.min(totalSteps - 1, initialStepIdx) : 0;

  return {
    contentId: params.contentId,
    chapter: params.chapter,
    itemKind: params.itemKind,
    viewMode: params.viewMode,
    altSolIdx,
    totalSteps,
    startedAtMs: safeNowMs,
    lastClockAtMs: safeNowMs,
    activeDwellMs: 0,
    emittedDurationSec: null,
    isVisible: params.isVisible ?? true,
    practiceMode: params.practiceMode,
    keyIdeaUsed: false,
    hintsUsed: 0,
    stepsRevealed,
    maxStepReached,
    hasSteppedToEnd: false,
    studyVisitEmitted: false,
    attemptFinalized: false,
    loggedOutcome: null,
    quickCheckAnsweredInCycle: false,
  };
}

/**
 * Synchronizes page/tab visibility, accumulating foreground dwell up to the state
 * change and pausing accumulation while hidden.
 */
export function syncSessionVisibility(
  state: ActiveProofSessionState,
  visible: boolean,
  nowMs: number,
  lastVisitByContentId?: ReadonlyMap<ContentId, number>
): SessionTransitionResult {
  const safeNowMs = sanitizeTimestamp(nowMs, state.lastClockAtMs);
  const clocked = advanceClock(state, safeNowMs);
  const updated: ActiveProofSessionState =
    clocked.isVisible === visible ? clocked : { ...clocked, isVisible: visible };

  if (!state.isVisible) return { state: updated, events: [] };
  if (updated.activeDwellMs >= ACTIVE_DWELL_THRESHOLD_MS &&
      canEmitStudyVisit(updated, updated.lastClockAtMs, lastVisitByContentId)) {
    return maybeEmitStudyVisit(updated, updated.lastClockAtMs, lastVisitByContentId);
  }
  return visible ? { state: updated, events: [] } : flushStudyTime(updated);
}

/**
 * Advances the active dwell clock while visible and emits a study_visit once
 * active dwell reaches ACTIVE_DWELL_THRESHOLD_MS (unless throttled).
 */
export function tickActiveProofSession(
  state: ActiveProofSessionState,
  nowMs: number,
  lastVisitByContentId?: ReadonlyMap<ContentId, number>
): SessionTransitionResult {
  const clocked = advanceClock(state, nowMs);
  if (clocked.isVisible && clocked.activeDwellMs >= ACTIVE_DWELL_THRESHOLD_MS) {
    return maybeEmitStudyVisit(clocked, clocked.lastClockAtMs, lastVisitByContentId);
  }
  return { state: clocked, events: [] };
}

/**
 * Records step progression or Reveal All, updating stepsRevealed and maxStepReached
 * and emitting study_visit when reaching the final step or crossing the dwell threshold.
 */
export function recordSessionStepProgress(
  state: ActiveProofSessionState,
  stepIdx: number,
  totalSteps: number,
  revealAll: boolean,
  nowMs: number,
  lastVisitByContentId?: ReadonlyMap<ContentId, number>
): SessionTransitionResult {
  const clocked = advanceClock(state, nowMs);
  const safeTotalSteps = sanitizeNonNegativeInt(totalSteps);
  const clampedStepIdx =
    safeTotalSteps > 0
      ? Math.min(safeTotalSteps - 1, sanitizeNonNegativeInt(stepIdx))
      : 0;
  const reachedStepForMax =
    revealAll && safeTotalSteps > 0 ? safeTotalSteps - 1 : clampedStepIdx;
  const nextMaxStepReached =
    safeTotalSteps > 0
      ? Math.min(safeTotalSteps - 1, Math.max(clocked.maxStepReached, reachedStepForMax))
      : 0;
  const nextStepsRevealed = !clocked.practiceMode
    ? safeTotalSteps
    : revealAll
      ? safeTotalSteps
      : Math.max(
          clocked.stepsRevealed,
          Math.min(safeTotalSteps, clampedStepIdx + 1)
        );

  const reachedFinalStep =
    revealAll || (safeTotalSteps > 1 && clampedStepIdx >= safeTotalSteps - 1);
  const nextHasSteppedToEnd =
    clocked.hasSteppedToEnd || (!clocked.practiceMode && reachedFinalStep);

  const updated: ActiveProofSessionState = {
    ...clocked,
    totalSteps: safeTotalSteps,
    maxStepReached: nextMaxStepReached,
    stepsRevealed: nextStepsRevealed,
    hasSteppedToEnd: nextHasSteppedToEnd,
  };

  if (reachedFinalStep || updated.activeDwellMs >= ACTIVE_DWELL_THRESHOLD_MS) {
    return maybeEmitStudyVisit(updated, updated.lastClockAtMs, lastVisitByContentId);
  }
  return { state: updated, events: [] };
}

/**
 * Updates viewMode, alternative solution index, and step count after a view switch.
 */
export function recordSessionViewSwitch(
  state: ActiveProofSessionState,
  viewMode: LiveViewMode,
  altSolIdx: number,
  totalSteps: number,
  nowMs: number
): ActiveProofSessionState {
  const clocked = advanceClock(state, nowMs);
  const safeTotalSteps = sanitizeNonNegativeInt(totalSteps);
  const safeAltSolIdx = sanitizeNonNegativeInt(altSolIdx);
  const nextStepsRevealed = !clocked.practiceMode
    ? safeTotalSteps
    : Math.min(clocked.stepsRevealed, safeTotalSteps);
  const nextMaxStepReached =
    safeTotalSteps > 0
      ? Math.min(clocked.maxStepReached, safeTotalSteps - 1)
      : 0;

  return {
    ...clocked,
    viewMode,
    altSolIdx: safeAltSolIdx,
    totalSteps: safeTotalSteps,
    stepsRevealed: nextStepsRevealed,
    maxStepReached: nextMaxStepReached,
  };
}

/**
 * Marks that the learner revealed the Key Idea hint during Practice Mode.
 * Only increments hintsUsed once per Practice Mode cycle.
 */
export function recordSessionHintOpened(
  state: ActiveProofSessionState,
  nowMs: number
): ActiveProofSessionState {
  const clocked = advanceClock(state, nowMs);
  if (!clocked.practiceMode || clocked.keyIdeaUsed) {
    return clocked;
  }
  return {
    ...clocked,
    keyIdeaUsed: true,
    hintsUsed: clocked.hintsUsed + 1,
  };
}

/**
 * Handles toggling Practice Mode ON or OFF with guardrails that protect Worked
 * Examples and untouched practice sessions from false failure logging.
 */
export function recordSessionPracticeToggled(
  state: ActiveProofSessionState,
  nextPracticeMode: boolean,
  nowMs: number,
  lastVisitByContentId?: ReadonlyMap<ContentId, number>
): SessionTransitionResult {
  const clocked = advanceClock(state, nowMs);
  if (clocked.practiceMode === nextPracticeMode) {
    return { state: clocked, events: [] };
  }

  if (nextPracticeMode) {
    return {
      state: {
        ...clocked,
        practiceMode: true,
        hintsUsed: 0,
        keyIdeaUsed: false,
        stepsRevealed: 0,
        maxStepReached: 0,
        hasSteppedToEnd: false,
        attemptFinalized: false,
        loggedOutcome: null,
      },
      events: [],
    };
  }

  // Toggling Practice Mode OFF
  const revealedState: ActiveProofSessionState = {
    ...clocked,
    practiceMode: false,
    stepsRevealed: clocked.totalSteps,
  };

  if (clocked.itemKind === 'WE') {
    if (revealedState.activeDwellMs >= ACTIVE_DWELL_THRESHOLD_MS) {
      return maybeEmitStudyVisit(
        revealedState,
        revealedState.lastClockAtMs,
        lastVisitByContentId
      );
    }
    return { state: revealedState, events: [] };
  }

  if (clocked.attemptFinalized) {
    return { state: revealedState, events: [] };
  }

  if (clocked.hintsUsed > 0 || clocked.stepsRevealed > 0) {
    const outcome: PracticeAttemptOutcome =
      clocked.stepsRevealed > 0 ? 'revealed_solution' : 'skipped';
    const result = emitPracticeAttempt(clocked, outcome);
    return {
      ...result,
      state: { ...result.state, practiceMode: false, stepsRevealed: clocked.totalSteps },
    };
  }

  if (revealedState.activeDwellMs >= ACTIVE_DWELL_THRESHOLD_MS) {
    return maybeEmitStudyVisit(
      revealedState,
      revealedState.lastClockAtMs,
      lastVisitByContentId
    );
  }
  return { state: revealedState, events: [] };
}

/**
 * Records an answer to the 10-second Understanding Check, tagging retries cleanly.
 */
export function recordSessionQuickCheck(
  state: ActiveProofSessionState,
  selectedIndex: number,
  correct: boolean,
  nowMs: number
): SessionTransitionResult {
  const clocked = advanceClock(state, nowMs);
  return emitSessionEvent({ ...clocked, quickCheckAnsweredInCycle: true }, {
    kind: 'quick_check',
    viewMode: clocked.viewMode,
    altSolIdx: clocked.altSolIdx,
    selectedIndex: sanitizeNonNegativeInt(selectedIndex),
    correct,
    isRetry: clocked.quickCheckAnsweredInCycle,
  });
}

/**
 * Explicitly finalizes a practice attempt outcome (single-shot per cycle).
 * Preserves actual hint and step-reveal evidence if solved_independent is requested
 * after hints or steps were already revealed.
 */
export function recordSessionAttemptOutcome(
  state: ActiveProofSessionState,
  outcome: PracticeAttemptOutcome,
  confidence?: ConfidenceRating,
  nowMs?: number
): SessionTransitionResult {
  const clocked =
    nowMs !== undefined ? advanceClock(state, nowMs) : state;

  if (clocked.attemptFinalized) {
    return { state: clocked, events: [] };
  }

  let resolvedOutcome: PracticeAttemptOutcome = outcome;
  if (outcome === 'solved_independent') {
    if (clocked.stepsRevealed > 0) {
      resolvedOutcome = 'revealed_solution';
    } else if (clocked.hintsUsed > 0) {
      resolvedOutcome = 'solved_with_hints';
    }
  }

  return emitPracticeAttempt(clocked, resolvedOutcome, confidence);
}

/**
 * Records a learner's self-reported confidence rating (1 to 3).
 */
export function recordSessionConfidenceRating(
  state: ActiveProofSessionState,
  confidence: ConfidenceRating,
  nowMs: number
): SessionTransitionResult {
  const clocked = advanceClock(state, nowMs);
  return emitSessionEvent(clocked, {
    kind: 'self_rating',
    viewMode: clocked.viewMode,
    altSolIdx: clocked.altSolIdx,
    confidence,
  });
}

/**
 * Finalizes any pending study visit or practice attempt when leaving the active proof.
 * Suppresses quick < 15s flips and never double-logs already finalized attempts.
 */
export function finalizeSessionOnExit(
  state: ActiveProofSessionState,
  nowMs: number,
  lastVisitByContentId?: ReadonlyMap<ContentId, number>
): SessionTransitionResult {
  const clocked = advanceClock(state, nowMs);
  let result: SessionTransitionResult;
  const pendingAttempt = clocked.practiceMode && !clocked.attemptFinalized;
  const eligibleVisit = clocked.activeDwellMs >= ACTIVE_DWELL_THRESHOLD_MS ||
    (!clocked.practiceMode && clocked.hasSteppedToEnd);
  if (pendingAttempt && (clocked.stepsRevealed > 0 || clocked.hintsUsed > 0)) {
    result = emitPracticeAttempt(clocked, clocked.stepsRevealed > 0 ? 'revealed_solution' : 'skipped');
  } else if ((!clocked.practiceMode || pendingAttempt) && eligibleVisit &&
      canEmitStudyVisit(clocked, clocked.lastClockAtMs, lastVisitByContentId)) {
    result = maybeEmitStudyVisit(clocked, clocked.lastClockAtMs, lastVisitByContentId);
  } else {
    result = flushStudyTime(clocked);
  }
  return {
    ...result,
    state: { ...result.state, isVisible: false, attemptFinalized: true, studyVisitEmitted: true },
  };
}
