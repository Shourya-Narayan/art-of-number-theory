import assert from 'node:assert/strict';
import test from 'node:test';
import { getContentId, type ContentId } from '../data/contentIdentity';
import {
  ACTIVE_DWELL_THRESHOLD_MS,
  MAX_SESSION_DURATION_SEC,
  MIN_ATTEMPT_DWELL_MS,
  VISIT_THROTTLE_MS,
  canEmitStudyVisit,
  createActiveProofSession,
  finalizeSessionOnExit,
  recordSessionAttemptOutcome,
  recordSessionConfidenceRating,
  recordSessionHintOpened,
  recordSessionPracticeToggled,
  recordSessionQuickCheck,
  recordSessionStepProgress,
  recordSessionViewSwitch,
  syncSessionVisibility,
  tickActiveProofSession,
} from './activeProofSession';

const THM_ID: ContentId = getContentId({ chapter: 1, id: 'thm-1.10' });
const LEM_ID: ContentId = getContentId({ chapter: 1, id: 'lem-1.9' });
const L1_ID: ContentId = getContentId({ chapter: 2, id: 'l1.1' });
const WE_ID: ContentId = getContentId({ chapter: 3, id: 'we-3.2' });
const REF_ID: ContentId = getContentId({ chapter: 12, id: 'ref-12.1' });

test('exports expected timing and throttle constants', () => {
  assert.equal(ACTIVE_DWELL_THRESHOLD_MS, 15_000);
  assert.equal(MIN_ATTEMPT_DWELL_MS, 2_000);
  assert.equal(VISIT_THROTTLE_MS, 30 * 60 * 1000);
  assert.equal(MAX_SESSION_DURATION_SEC, 7200);
});

test('createActiveProofSession initializes study and practice sessions accurately', () => {
  const study = createActiveProofSession({
    contentId: THM_ID,
    chapter: 1,
    itemKind: 'Thm',
    viewMode: 'split',
    totalSteps: 5,
    practiceMode: false,
    nowMs: 1_000,
  });
  assert.equal(study.activeDwellMs, 0);
  assert.equal(study.lastClockAtMs, 1_000);
  assert.equal(study.stepsRevealed, 5);
  assert.equal(study.maxStepReached, 0);
  assert.equal(study.hintsUsed, 0);
  assert.equal(study.hasSteppedToEnd, false);
  assert.equal(study.studyVisitEmitted, false);
  assert.equal(study.attemptFinalized, false);
  assert.equal(study.loggedOutcome, null);
  assert.equal(study.quickCheckAnsweredInCycle, false);
  assert.equal(study.isVisible, true);

  const practiceFresh = createActiveProofSession({
    contentId: L1_ID,
    chapter: 2,
    itemKind: 'L1',
    viewMode: 'algebraic',
    altSolIdx: 1,
    totalSteps: 4,
    practiceMode: true,
    nowMs: 0,
  });
  assert.equal(practiceFresh.stepsRevealed, 0);
  assert.equal(practiceFresh.altSolIdx, 1);
  assert.equal(practiceFresh.startedAtMs, 0);
  assert.equal(practiceFresh.hasSteppedToEnd, false);
  assert.equal(practiceFresh.loggedOutcome, null);

  const practiceDeepLinked = createActiveProofSession({
    contentId: L1_ID,
    chapter: 2,
    itemKind: 'L1',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: true,
    initialStepIdx: 2,
    isVisible: false,
    nowMs: 5_000,
  });
  assert.equal(practiceDeepLinked.stepsRevealed, 3);
  assert.equal(practiceDeepLinked.maxStepReached, 2);
  assert.equal(practiceDeepLinked.hasSteppedToEnd, false);
  assert.equal(practiceDeepLinked.loggedOutcome, null);
  assert.equal(practiceDeepLinked.isVisible, false);

  const singleStepRef = createActiveProofSession({
    contentId: REF_ID,
    chapter: 12,
    itemKind: 'Ref',
    viewMode: 'algebraic',
    totalSteps: 1,
    practiceMode: false,
    nowMs: 1_000,
  });
  assert.equal(singleStepRef.hasSteppedToEnd, false);
  assert.equal(singleStepRef.loggedOutcome, null);

  const studyDeepLinkedLast = createActiveProofSession({
    contentId: THM_ID,
    chapter: 1,
    itemKind: 'Thm',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: false,
    initialStepIdx: 3,
    nowMs: 1_000,
  });
  assert.equal(studyDeepLinkedLast.maxStepReached, 3);
  assert.equal(studyDeepLinkedLast.hasSteppedToEnd, false);
  assert.equal(studyDeepLinkedLast.loggedOutcome, null);
});

test('visibility pause/resume tracks only foreground dwell and clamps to MAX_SESSION_DURATION_SEC', () => {
  let session = createActiveProofSession({
    contentId: THM_ID,
    chapter: 1,
    itemKind: 'Thm',
    viewMode: 'visual',
    totalSteps: 4,
    practiceMode: false,
    nowMs: 10_000,
  });

  // Visible for 8s, then tab hidden (under 15s threshold)
  const hidden = syncSessionVisibility(session, false, 18_000);
  session = hidden.state;
  assert.equal(session.isVisible, false);
  assert.equal(session.activeDwellMs, 8_000);
  assert.equal(hidden.events.length, 0);

  // Hidden for 10 minutes: ticks while hidden add zero dwell
  const hiddenTick = tickActiveProofSession(session, 618_000);
  session = hiddenTick.state;
  assert.equal(session.activeDwellMs, 8_000);
  assert.equal(hiddenTick.events.length, 0);

  // Resume visibility after hidden gap: gap is excluded
  const resumed = syncSessionVisibility(session, true, 700_000);
  session = resumed.state;
  assert.equal(session.isVisible, true);
  assert.equal(session.activeDwellMs, 8_000);
  assert.equal(session.lastClockAtMs, 700_000);
  assert.equal(resumed.events.length, 0);

  // Visible for 7 more seconds -> reaches 15s exactly -> emits study_visit
  const reached = tickActiveProofSession(session, 707_000);
  session = reached.state;
  assert.equal(session.activeDwellMs, 15_000);
  assert.equal(reached.events.length, 1);
  assert.equal(reached.events[0].kind, 'study_visit');
  assert.equal(reached.events[0].durationSec, 15);
  assert.equal(reached.events[0].occurredAtMs, 707_000);

  // Clamp massive foreground interval to MAX_SESSION_DURATION_SEC
  const hugeJump = syncSessionVisibility(
    session,
    false,
    707_000 + 5 * 60 * 60 * 1000
  );
  assert.equal(hugeJump.state.activeDwellMs, MAX_SESSION_DURATION_SEC * 1000);
  assert.deepEqual(hugeJump.events.map(e => [e.kind, e.durationSec]),
    [['study_time', MAX_SESSION_DURATION_SEC - 15]]);

  const ratingAfterCap = recordSessionConfidenceRating(
    hugeJump.state,
    3,
    707_000 + 5 * 60 * 60 * 1000 + 1_000
  );
  assert.equal(ratingAfterCap.events[0].durationSec, 0);
});

test('suppresses < 15s quick flips in both study mode and untouched practice mode', () => {
  // Study mode flip (< 15s and before final step)
  let study = createActiveProofSession({
    contentId: THM_ID,
    chapter: 1,
    itemKind: 'Thm',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: false,
    nowMs: 1_000,
  });
  const step2 = recordSessionStepProgress(study, 1, 4, false, 6_000);
  study = step2.state;
  assert.equal(step2.events.length, 0);
  assert.equal(study.maxStepReached, 1);

  const studyExit = finalizeSessionOnExit(study, 12_000);
  assert.equal(studyExit.events.length, 0);
  assert.equal(studyExit.state.studyVisitEmitted, true);
  assert.equal(studyExit.state.attemptFinalized, true);

  // Practice mode flip (< 15s, zero hints, zero steps revealed)
  const practice = createActiveProofSession({
    contentId: L1_ID,
    chapter: 2,
    itemKind: 'L1',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: true,
    nowMs: 1_000,
  });
  const practiceTick = tickActiveProofSession(practice, 11_000);
  assert.equal(practiceTick.events.length, 0);

  const practiceExit = finalizeSessionOnExit(practiceTick.state, 15_000);
  assert.equal(practiceExit.events.length, 0);
});

test('emits study_visit at >= 15s dwell (even in unrevealed practice mode) and enforces 30-min throttle per ContentId', () => {
  const lastVisitByContentId = new Map<ContentId, number>();

  // Unrevealed practice mode reading for >= 15s emits study_visit, not an attempt
  let practiceSession = createActiveProofSession({
    contentId: L1_ID,
    chapter: 2,
    itemKind: 'L1',
    viewMode: 'algebraic',
    totalSteps: 3,
    practiceMode: true,
    nowMs: 0,
  });
  const visitTick = tickActiveProofSession(
    practiceSession,
    20_000,
    lastVisitByContentId
  );
  practiceSession = visitTick.state;
  assert.equal(visitTick.events.length, 1);
  assert.equal(visitTick.events[0].kind, 'study_visit');
  assert.equal(visitTick.events[0].durationSec, 20);
  assert.equal(visitTick.events[0].stepsRevealed, 0);

  // Subsequent ticks in the same session never duplicate study_visit
  const secondTick = tickActiveProofSession(
    practiceSession,
    40_000,
    lastVisitByContentId
  );
  assert.equal(secondTick.events.length, 0);

  // Exiting without revealing steps or opening hints emits no practice_attempt
  const exitResult = finalizeSessionOnExit(
    secondTick.state,
    45_000,
    lastVisitByContentId
  );
  assert.deepEqual(exitResult.events.map(e => [e.kind, e.durationSec]), [['study_time', 25]]);

  // Record visit timestamp for L1_ID (at 20_000, including zero-edge test on another key)
  lastVisitByContentId.set(L1_ID, 20_000);
  lastVisitByContentId.set(THM_ID, 0);

  // Re-opening L1_ID 10 minutes later (< 30 min) is throttled
  const reopenSoon = createActiveProofSession({
    contentId: L1_ID,
    chapter: 2,
    itemKind: 'L1',
    viewMode: 'algebraic',
    totalSteps: 3,
    practiceMode: false,
    nowMs: 20_000 + 10 * 60 * 1000,
  });
  assert.equal(
    canEmitStudyVisit(
      reopenSoon,
      20_000 + 25 * 60 * 1000,
      lastVisitByContentId
    ),
    false
  );
  const throttledTick = tickActiveProofSession(
    reopenSoon,
    20_000 + 10 * 60 * 1000 + 20_000,
    lastVisitByContentId
  );
  assert.equal(throttledTick.events.length, 0);

  // Different ContentId (LEM_ID) at the same timestamp is NOT throttled
  const otherProof = createActiveProofSession({
    contentId: LEM_ID,
    chapter: 1,
    itemKind: 'Lem',
    viewMode: 'algebraic',
    totalSteps: 3,
    practiceMode: false,
    nowMs: 20_000 + 10 * 60 * 1000,
  });
  const otherTick = tickActiveProofSession(
    otherProof,
    20_000 + 10 * 60 * 1000 + 16_000,
    lastVisitByContentId
  );
  assert.equal(otherTick.events.length, 1);
  assert.equal(otherTick.events[0].contentId, LEM_ID);

  // THM_ID with lastVisit === 0 still respects timestamp 0 without truthiness bugs
  const thmBefore30m = createActiveProofSession({
    contentId: THM_ID,
    chapter: 1,
    itemKind: 'Thm',
    viewMode: 'algebraic',
    totalSteps: 2,
    practiceMode: false,
    nowMs: VISIT_THROTTLE_MS - 60_000,
  });
  const thmThrottled = tickActiveProofSession(
    thmBefore30m,
    VISIT_THROTTLE_MS - 1,
    lastVisitByContentId
  );
  assert.equal(thmThrottled.events.length, 0);

  // Exactly 30 minutes later (>= VISIT_THROTTLE_MS) allows emitting again
  const thmAfter30m = tickActiveProofSession(
    thmThrottled.state,
    VISIT_THROTTLE_MS,
    lastVisitByContentId
  );
  assert.equal(thmAfter30m.events.length, 1);
  assert.equal(thmAfter30m.events[0].kind, 'study_visit');
});

test('practice_attempt finalization is strictly single-shot across explicit calls and repeated exits', () => {
  let session = createActiveProofSession({
    contentId: L1_ID,
    chapter: 2,
    itemKind: 'L1',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: true,
    nowMs: 1_000,
  });

  // Explicit pre-reveal solve
  const solved = recordSessionAttemptOutcome(
    session,
    'solved_independent',
    3,
    25_000
  );
  assert.equal(solved.events.length, 1);
  assert.equal(solved.events[0].kind, 'practice_attempt');
  assert.equal(solved.events[0].outcome, 'solved_independent');
  assert.equal(solved.events[0].hintsUsed, 0);
  assert.equal(solved.events[0].stepsRevealed, 0);
  assert.equal(solved.events[0].confidence, 3);
  assert.equal(solved.events[0].durationSec, 24);
  assert.equal(solved.state.attemptFinalized, true);
  assert.equal(solved.state.loggedOutcome, 'solved_independent');

  // Second explicit attempt outcome is a no-op
  const duplicateOutcome = recordSessionAttemptOutcome(
    solved.state,
    'revealed_solution',
    1,
    30_000
  );
  assert.equal(duplicateOutcome.events.length, 0);
  assert.equal(duplicateOutcome.state.loggedOutcome, 'solved_independent');

  // Toggling Practice Mode off afterwards does not double-log
  const toggledAfter = recordSessionPracticeToggled(
    duplicateOutcome.state,
    false,
    32_000
  );
  assert.equal(toggledAfter.events.length, 0);
  assert.equal(toggledAfter.state.loggedOutcome, 'solved_independent');

  // Calling finalizeSessionOnExit twice never double-logs
  let revealedSession = createActiveProofSession({
    contentId: L1_ID,
    chapter: 2,
    itemKind: 'L1',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: true,
    nowMs: 1_000,
  });
  revealedSession = recordSessionHintOpened(revealedSession, 4_000);
  revealedSession = recordSessionStepProgress(
    revealedSession,
    1,
    4,
    false,
    10_000
  ).state;

  const firstExit = finalizeSessionOnExit(revealedSession, 12_000);
  assert.equal(firstExit.events.length, 1);
  assert.equal(firstExit.events[0].kind, 'practice_attempt');
  assert.equal(firstExit.events[0].outcome, 'revealed_solution');
  assert.equal(firstExit.events[0].hintsUsed, 1);
  assert.equal(firstExit.events[0].stepsRevealed, 2);
  assert.equal(firstExit.state.loggedOutcome, 'revealed_solution');

  const secondExit = finalizeSessionOnExit(firstExit.state, 14_000);
  assert.equal(secondExit.events.length, 0);
  assert.equal(secondExit.state.loggedOutcome, 'revealed_solution');
});

test('preserves and clamps evidence when hints or steps were revealed before logging outcome', () => {
  // Hint opened once (duplicate Key Idea clicks do not inflate hintsUsed)
  let hinted = createActiveProofSession({
    contentId: L1_ID,
    chapter: 2,
    itemKind: 'L1',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: true,
    nowMs: 0,
  });
  hinted = recordSessionHintOpened(hinted, 3_000);
  hinted = recordSessionHintOpened(hinted, 5_000);
  assert.equal(hinted.hintsUsed, 1);
  assert.equal(hinted.keyIdeaUsed, true);

  // Caller mistakenly logs solved_independent after hint -> clamped to solved_with_hints with hintsUsed preserved
  const hintedAttempt = recordSessionAttemptOutcome(
    hinted,
    'solved_independent',
    2
  );
  assert.equal(hintedAttempt.events.length, 1);
  assert.equal(hintedAttempt.events[0].outcome, 'solved_with_hints');
  assert.equal(hintedAttempt.events[0].hintsUsed, 1);
  assert.equal(hintedAttempt.events[0].stepsRevealed, 0);
  assert.equal(hintedAttempt.events[0].occurredAtMs, 5_000);
  assert.equal(hintedAttempt.state.loggedOutcome, 'solved_with_hints');

  // Steps revealed -> caller logs solved_independent -> clamped to revealed_solution with stepsRevealed preserved
  let stepped = createActiveProofSession({
    contentId: L1_ID,
    chapter: 2,
    itemKind: 'L1',
    viewMode: 'split',
    altSolIdx: 1,
    totalSteps: 5,
    practiceMode: true,
    nowMs: 1_000,
  });
  stepped = recordSessionHintOpened(stepped, 2_000);
  stepped = recordSessionStepProgress(stepped, 2, 5, false, 6_000).state;
  const steppedAttempt = recordSessionAttemptOutcome(
    stepped,
    'solved_independent',
    undefined,
    9_000
  );
  assert.equal(steppedAttempt.events.length, 1);
  assert.equal(steppedAttempt.events[0].outcome, 'revealed_solution');
  assert.equal(steppedAttempt.events[0].hintsUsed, 1);
  assert.equal(steppedAttempt.events[0].stepsRevealed, 3);
  assert.equal(steppedAttempt.events[0].totalSteps, 5);
  assert.equal(steppedAttempt.events[0].altSolIdx, 1);
  assert.equal(steppedAttempt.state.loggedOutcome, 'revealed_solution');

  // Exiting with only a hint opened (zero steps revealed) emits skipped
  let hintOnlyExit = createActiveProofSession({
    contentId: L1_ID,
    chapter: 2,
    itemKind: 'L1',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: true,
    nowMs: 0,
  });
  hintOnlyExit = recordSessionHintOpened(hintOnlyExit, 4_000);
  const skippedExit = finalizeSessionOnExit(hintOnlyExit, 8_000);
  assert.equal(skippedExit.events.length, 1);
  assert.equal(skippedExit.events[0].outcome, 'skipped');
  assert.equal(skippedExit.events[0].hintsUsed, 1);
  assert.equal(skippedExit.events[0].stepsRevealed, 0);
  assert.equal(skippedExit.state.loggedOutcome, 'skipped');
});

test('turning Practice Mode off on a WE gates study_visit on >= 15s dwell or later stepping, never a failed attempt', () => {
  let we = createActiveProofSession({
    contentId: WE_ID,
    chapter: 3,
    itemKind: 'WE',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: true,
    nowMs: 1_000,
  });
  // Even after opening Key Idea or stepping on a Worked Example, toggling Practice OFF under 15s emits nothing yet
  we = recordSessionHintOpened(we, 3_000);
  we = recordSessionStepProgress(we, 0, 4, false, 5_000).state;

  const toggledOff = recordSessionPracticeToggled(we, false, 6_000);
  assert.equal(toggledOff.state.practiceMode, false);
  assert.equal(toggledOff.state.stepsRevealed, 4);
  assert.equal(toggledOff.state.studyVisitEmitted, false);
  assert.equal(toggledOff.state.attemptFinalized, false);
  assert.equal(toggledOff.state.loggedOutcome, null);
  assert.equal(toggledOff.events.length, 0);

  // Quick exit under 15s without stepping to the end emits no study_visit and no failed practice_attempt
  const quickExitAfter = finalizeSessionOnExit(toggledOff.state, 10_000);
  assert.equal(quickExitAfter.events.length, 0);

  // Staying >= 15s after toggling Practice OFF on WE emits study_visit
  const dwellReached = tickActiveProofSession(toggledOff.state, 16_000);
  assert.equal(dwellReached.events.length, 1);
  assert.equal(dwellReached.events[0].kind, 'study_visit');
  assert.equal(dwellReached.state.studyVisitEmitted, true);
  assert.equal(dwellReached.state.loggedOutcome, null);

  // Toggling Practice OFF on a WE after >= 15s dwell emits study_visit immediately
  const weLong = createActiveProofSession({
    contentId: WE_ID,
    chapter: 3,
    itemKind: 'WE',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: true,
    nowMs: 0,
  });
  const offAfter15s = recordSessionPracticeToggled(weLong, false, 16_000);
  assert.equal(offAfter15s.state.practiceMode, false);
  assert.equal(offAfter15s.state.studyVisitEmitted, true);
  assert.equal(offAfter15s.events.length, 1);
  assert.equal(offAfter15s.events[0].kind, 'study_visit');
});

test('Practice Mode toggle guardrails on L1/L2/L3 and cycle reset when toggling back ON', () => {
  // Untouched L1 toggling Practice OFF under 15s emits no premature study_visit or failure
  const untouchedShortL1 = createActiveProofSession({
    contentId: L1_ID,
    chapter: 2,
    itemKind: 'L1',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: true,
    nowMs: 0,
  });
  const shortPassiveToggle = recordSessionPracticeToggled(
    untouchedShortL1,
    false,
    4_000
  );
  assert.equal(shortPassiveToggle.events.length, 0);
  assert.equal(shortPassiveToggle.state.studyVisitEmitted, false);
  assert.equal(shortPassiveToggle.state.attemptFinalized, false);
  assert.equal(shortPassiveToggle.state.loggedOutcome, null);

  // Untouched L1 toggling Practice OFF after >= 15s emits passive study_visit instead of a failure
  const untouchedLongL1 = createActiveProofSession({
    contentId: L1_ID,
    chapter: 2,
    itemKind: 'L1',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: true,
    nowMs: 0,
  });
  const longPassiveToggle = recordSessionPracticeToggled(
    untouchedLongL1,
    false,
    16_000
  );
  assert.equal(longPassiveToggle.events.length, 1);
  assert.equal(longPassiveToggle.events[0].kind, 'study_visit');
  assert.equal(longPassiveToggle.state.attemptFinalized, false);
  assert.equal(longPassiveToggle.state.loggedOutcome, null);

  // Toggling Practice ON resets cycle flags
  const backOn = recordSessionPracticeToggled(longPassiveToggle.state, true, 17_000);
  assert.equal(backOn.events.length, 0);
  assert.equal(backOn.state.practiceMode, true);
  assert.equal(backOn.state.hintsUsed, 0);
  assert.equal(backOn.state.keyIdeaUsed, false);
  assert.equal(backOn.state.stepsRevealed, 0);
  assert.equal(backOn.state.hasSteppedToEnd, false);
  assert.equal(backOn.state.attemptFinalized, false);
  assert.equal(backOn.state.loggedOutcome, null);

  // Opening a hint on L1 then toggling Practice OFF finalizes skipped
  const hintedL1 = recordSessionHintOpened(backOn.state, 19_000);
  const offWithHint = recordSessionPracticeToggled(hintedL1, false, 21_000);
  assert.equal(offWithHint.events.length, 1);
  assert.equal(offWithHint.events[0].kind, 'practice_attempt');
  assert.equal(offWithHint.events[0].outcome, 'skipped');
  assert.equal(offWithHint.events[0].hintsUsed, 1);
  assert.equal(offWithHint.events[0].stepsRevealed, 0);
  assert.equal(offWithHint.state.attemptFinalized, true);
  assert.equal(offWithHint.state.stepsRevealed, 4);
  assert.equal(offWithHint.state.loggedOutcome, 'skipped');

  // Toggling Practice back ON resets loggedOutcome and hasSteppedToEnd, then revealing 2 steps and toggling OFF finalizes revealed_solution
  const retryOn = recordSessionPracticeToggled(offWithHint.state, true, 22_000);
  assert.equal(retryOn.state.loggedOutcome, null);
  assert.equal(retryOn.state.hasSteppedToEnd, false);
  const revealedTwo = recordSessionStepProgress(retryOn.state, 1, 4, false, 24_000);
  const offWithSteps = recordSessionPracticeToggled(revealedTwo.state, false, 26_000);
  assert.equal(offWithSteps.events.length, 1);
  assert.equal(offWithSteps.events[0].kind, 'practice_attempt');
  assert.equal(offWithSteps.events[0].outcome, 'revealed_solution');
  assert.equal(offWithSteps.events[0].stepsRevealed, 2);
  assert.equal(offWithSteps.state.stepsRevealed, 4);
  assert.equal(offWithSteps.state.attemptFinalized, true);
  assert.equal(offWithSteps.state.loggedOutcome, 'revealed_solution');
});

test('quick_check tracks first attempt (isRetry: false) vs Try again answer (isRetry: true)', () => {
  let session = createActiveProofSession({
    contentId: THM_ID,
    chapter: 1,
    itemKind: 'Thm',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: false,
    nowMs: 1_000,
  });

  const first = recordSessionQuickCheck(session, 0, false, 10_000);
  session = first.state;
  assert.equal(first.events.length, 1);
  assert.deepEqual(first.events[0], {
    contentId: THM_ID,
    chapter: 1,
    kind: 'quick_check',
    occurredAtMs: 10_000,
    durationSec: 9,
    viewMode: 'algebraic',
    altSolIdx: 0,
    selectedIndex: 0,
    correct: false,
    isRetry: false,
  });
  assert.equal(session.quickCheckAnsweredInCycle, true);

  const retry = recordSessionQuickCheck(session, 2, true, 14_000);
  assert.equal(retry.events.length, 1);
  assert.equal(retry.events[0].selectedIndex, 2);
  assert.equal(retry.events[0].correct, true);
  assert.equal(retry.events[0].isRetry, true);
  assert.equal(retry.events[0].durationSec, 4);
});

test('recordSessionStepProgress, recordSessionViewSwitch, and recordSessionConfidenceRating maintain state cleanly', () => {
  let session = createActiveProofSession({
    contentId: WE_ID,
    chapter: 3,
    itemKind: 'WE',
    viewMode: 'visual',
    totalSteps: 5,
    practiceMode: true,
    nowMs: 0,
  });

  // Reveal all via step progress emits study_visit
  const revealAll = recordSessionStepProgress(session, 0, 5, true, 5_000);
  session = revealAll.state;
  assert.equal(session.stepsRevealed, 5);
  assert.equal(session.maxStepReached, 4);
  assert.equal(revealAll.events.length, 1);
  assert.equal(revealAll.events[0].kind, 'study_visit');

  // View switch updates viewMode, altSolIdx, and clamps to new totalSteps
  session = recordSessionViewSwitch(session, 'split', 1, 3, 8_000);
  assert.equal(session.viewMode, 'split');
  assert.equal(session.altSolIdx, 1);
  assert.equal(session.totalSteps, 3);
  assert.equal(session.stepsRevealed, 3);
  assert.equal(session.maxStepReached, 2);
  assert.equal(session.activeDwellMs, 8_000);

  // Confidence rating emits self_rating
  const rated = recordSessionConfidenceRating(session, 2, 12_000);
  assert.equal(rated.events.length, 1);
  assert.equal(rated.events[0].kind, 'self_rating');
  assert.equal(rated.events[0].confidence, 2);
  assert.equal(rated.events[0].durationSec, 7);
});

test('study mode reaching final step under 15s emits one study_visit without duplicating on exit', () => {
  let study = createActiveProofSession({
    contentId: THM_ID,
    chapter: 1,
    itemKind: 'Thm',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: false,
    nowMs: 1_000,
  });

  const mid = recordSessionStepProgress(study, 2, 4, false, 4_000);
  study = mid.state;
  assert.equal(mid.events.length, 0);

  const finalStep = recordSessionStepProgress(study, 3, 4, false, 7_000);
  study = finalStep.state;
  assert.equal(finalStep.events.length, 1);
  assert.equal(finalStep.events[0].kind, 'study_visit');
  assert.equal(finalStep.events[0].durationSec, 6);
  assert.equal(study.hasSteppedToEnd, true);
  assert.equal(study.studyVisitEmitted, true);

  const exit = finalizeSessionOnExit(study, 10_000);
  assert.deepEqual(exit.events.map(e => [e.kind, e.durationSec]), [['study_time', 3]]);
});

test('1-step items and deep-linked final steps suppress < 15s quick flips and emit after >= 15s dwell', () => {
  // 1-step Ch.12 Ref item (< 15s exit is a quick flip; >= 15s emits study_visit)
  let refItem = createActiveProofSession({
    contentId: REF_ID,
    chapter: 12,
    itemKind: 'Ref',
    viewMode: 'algebraic',
    totalSteps: 1,
    practiceMode: false,
    nowMs: 1_000,
  });
  const refStep = recordSessionStepProgress(refItem, 0, 1, false, 5_000);
  refItem = refStep.state;
  assert.equal(refItem.hasSteppedToEnd, false);
  assert.equal(refStep.events.length, 0);

  const refQuickExit = finalizeSessionOnExit(refItem, 10_000);
  assert.equal(refQuickExit.events.length, 0);

  const refLongDwell = tickActiveProofSession(refItem, 16_000);
  assert.equal(refLongDwell.events.length, 1);
  assert.equal(refLongDwell.events[0].kind, 'study_visit');
  assert.equal(refLongDwell.events[0].durationSec, 15);

  // Multi-step study item deep-linked directly to the final step (< 15s bounce suppressed)
  const deepLinkedStudy = createActiveProofSession({
    contentId: THM_ID,
    chapter: 1,
    itemKind: 'Thm',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: false,
    initialStepIdx: 3,
    nowMs: 1_000,
  });
  assert.equal(deepLinkedStudy.hasSteppedToEnd, false);
  const deepBounce = finalizeSessionOnExit(deepLinkedStudy, 8_000);
  assert.equal(deepBounce.events.length, 0);

  // Deep-linked item that steps back and back to the final step under 15s emits study_visit
  const steppedBack = recordSessionStepProgress(deepLinkedStudy, 2, 4, false, 4_000);
  assert.equal(steppedBack.state.hasSteppedToEnd, false);
  assert.equal(steppedBack.events.length, 0);

  const steppedToEnd = recordSessionStepProgress(steppedBack.state, 3, 4, false, 7_000);
  assert.equal(steppedToEnd.state.hasSteppedToEnd, true);
  assert.equal(steppedToEnd.events.length, 1);
  assert.equal(steppedToEnd.events[0].kind, 'study_visit');

  // Deep-linked item that stays >= 15s without stepping emits study_visit on exit/tick
  const deepStayed = finalizeSessionOnExit(deepLinkedStudy, 17_000);
  assert.equal(deepStayed.events.length, 1);
  assert.equal(deepStayed.events[0].kind, 'study_visit');
  assert.equal(deepStayed.events[0].durationSec, 16);
});

test('toggling Practice OFF on WE under 15s allows subsequent stepping to emit study_visit', () => {
  let we = createActiveProofSession({
    contentId: WE_ID,
    chapter: 3,
    itemKind: 'WE',
    viewMode: 'algebraic',
    totalSteps: 4,
    practiceMode: true,
    nowMs: 1_000,
  });
  we = recordSessionStepProgress(we, 0, 4, false, 3_000).state;
  const toggledOff = recordSessionPracticeToggled(we, false, 5_000);
  assert.equal(toggledOff.events.length, 0);
  assert.equal(toggledOff.state.practiceMode, false);
  assert.equal(toggledOff.state.hasSteppedToEnd, false);

  const steppedFinal = recordSessionStepProgress(toggledOff.state, 3, 4, false, 7_000);
  assert.equal(steppedFinal.state.hasSteppedToEnd, true);
  assert.equal(steppedFinal.state.studyVisitEmitted, true);
  assert.equal(steppedFinal.events.length, 1);
  assert.equal(steppedFinal.events[0].kind, 'study_visit');
});

test('loggedOutcome resets to null when toggling Practice Mode back ON after exit or explicit attempt', () => {
  const solved = recordSessionAttemptOutcome(
    createActiveProofSession({
      contentId: L1_ID,
      chapter: 2,
      itemKind: 'L1',
      viewMode: 'algebraic',
      totalSteps: 3,
      practiceMode: true,
      nowMs: 0,
    }),
    'solved_independent',
    3,
    5_000
  );
  assert.equal(solved.state.loggedOutcome, 'solved_independent');

  const offAfterSolved = recordSessionPracticeToggled(solved.state, false, 6_000);
  assert.equal(offAfterSolved.state.loggedOutcome, 'solved_independent');

  const restarted = recordSessionPracticeToggled(offAfterSolved.state, true, 8_000);
  assert.equal(restarted.state.loggedOutcome, null);
  assert.equal(restarted.state.hasSteppedToEnd, false);
  assert.equal(restarted.state.attemptFinalized, false);
});

test('the visit, answer, retry and rating allocate exactly 30 foreground seconds', () => {
  const session = createActiveProofSession({
    contentId: THM_ID, chapter: 1, itemKind: 'Thm', viewMode: 'algebraic',
    totalSteps: 4, practiceMode: false, nowMs: 0,
  });
  const visit = tickActiveProofSession(session, 15_000);
  const wrong = recordSessionQuickCheck(visit.state, 1, false, 20_000);
  const switched = recordSessionViewSwitch(wrong.state, 'split', 0, 4, 23_000);
  const retry = recordSessionQuickCheck(switched, 2, true, 25_000);
  const rating = recordSessionConfidenceRating(retry.state, 3, 30_000);
  const exit = finalizeSessionOnExit(rating.state, 30_000);
  const events = [visit, wrong, retry, rating, exit].flatMap(result => result.events);
  assert.deepEqual(events.map(e => e.durationSec), [15, 5, 5, 5]);
  assert.equal(events[2].isRetry, true);
  assert.equal(events.reduce((seconds, e) => seconds + e.durationSec, 0), 30);
});

test('quiet reading and throttled revisits retain fractional foreground time across hide and exit', () => {
  const state = createActiveProofSession({
    contentId: THM_ID, chapter: 1, itemKind: 'Thm', viewMode: 'visual',
    totalSteps: 5, practiceMode: false, nowMs: 10_000,
  });
  const visits = new Map([[THM_ID, 0]]);
  const quiet = tickActiveProofSession(state, 25_400, visits);
  assert.deepEqual(quiet.events, []);
  const hide = syncSessionVisibility(quiet.state, false, 41_400, visits);
  assert.deepEqual(hide.events, [{
    contentId: THM_ID, chapter: 1, kind: 'study_time', durationSec: 31, occurredAtMs: 41_400,
  }]);
  assert.deepEqual(syncSessionVisibility(hide.state, false, 120_000, visits).events, []);
  const visible = syncSessionVisibility(hide.state, true, 130_000, visits);
  const answer = recordSessionQuickCheck(visible.state, 0, true, 130_200);
  assert.equal(answer.events[0].durationSec, 1);
  const back = recordSessionConfidenceRating(answer.state, 2, 129_000);
  assert.equal(back.events[0].durationSec, 0);
  const exit = finalizeSessionOnExit(back.state, 155_200, visits);
  assert.deepEqual(exit.events.map(e => [e.kind, e.durationSec]), [['study_time', 25]]);
  assert.deepEqual(finalizeSessionOnExit(exit.state, 300_000, visits).events, []);
});

test('practice cycles share the proof clock and repeated exit cannot manufacture an attempt', () => {
  const practice = createActiveProofSession({
    contentId: L1_ID, chapter: 2, itemKind: 'L1', viewMode: 'algebraic',
    totalSteps: 3, practiceMode: true, nowMs: 0,
  });
  const hint = recordSessionHintOpened(practice, 2_000);
  const off = recordSessionPracticeToggled(hint, false, 10_000);
  const on = recordSessionPracticeToggled(off.state, true, 11_000);
  const solved = recordSessionAttemptOutcome(on.state, 'solved_independent', 3, 21_000);
  const hide = syncSessionVisibility(solved.state, false, 25_000);
  const exit = finalizeSessionOnExit(hide.state, 40_000);
  assert.deepEqual([off, on, solved, hide, exit].flatMap(r => r.events).map(e => [e.kind, e.durationSec]), [
    ['practice_attempt', 10], ['practice_attempt', 11], ['study_visit', 4],
  ]);
});
