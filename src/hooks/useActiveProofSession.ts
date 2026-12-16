import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getContentId, type ContentId } from '../data/contentIdentity';
import type { LiveViewMode, ProofItemData } from '../data/types';
import {
  ACTIVE_DWELL_THRESHOLD_MS,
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
  type ActiveProofSessionState,
  type ConfidenceRating,
  type PracticeAttemptOutcome,
  type SessionEventPayload,
  type SessionTransitionResult,
} from '../engine/activeProofSession';
import type { ItemLearningSummary } from '../engine/learningHistory';

const DWELL_TICK_INTERVAL_MS = Math.min(5_000, ACTIVE_DWELL_THRESHOLD_MS);

export interface UseActiveProofSessionOptions {
  activeItem: ProofItemData;
  learnerKey?: string;
  viewMode: LiveViewMode;
  altSolIdx: number;
  totalSteps: number;
  practiceMode: boolean;
  stepIdx: number;
  revealAllSteps: boolean;
  keyIdeaVisible: boolean;
  solutionRevealed: boolean;
  incognito?: boolean;
  sessionResetKey?: number | string;
  learningSummaries?: Readonly<Record<ContentId, ItemLearningSummary>>;
  onRecordEvent?: (payload: SessionEventPayload) => void;
}

export interface UseActiveProofSessionResult {
  notifyQuickCheckAnswer: (selectedIndex: number, correct: boolean) => void;
  notifyPracticeAttempt: (
    outcome: PracticeAttemptOutcome,
    confidence?: ConfidenceRating
  ) => void;
  notifyConfidenceRating: (confidence: ConfidenceRating) => void;
  hasAttemptFinalized: boolean;
  loggedAttemptOutcome: PracticeAttemptOutcome | null;
}

interface SyncedSessionProps {
  contentId: ContentId;
  viewMode: LiveViewMode;
  altSolIdx: number;
  totalSteps: number;
  practiceMode: boolean;
  stepIdx: number;
  revealAllSteps: boolean;
  keyIdeaVisible: boolean;
  solutionRevealed: boolean;
}

function isDocumentVisible(): boolean {
  if (typeof document === 'undefined') return true;
  return document.visibilityState !== 'hidden';
}

/**
 * Tracks foreground dwell, practice hints/steps, understanding checks, and
 * self-ratings for the active proof, flushing session events through the pure
 * state machine in `activeProofSession`.
 */
export function useActiveProofSession(
  options: UseActiveProofSessionOptions
): UseActiveProofSessionResult {
  const {
    activeItem,
    learnerKey,
    viewMode,
    altSolIdx,
    totalSteps,
    practiceMode,
    stepIdx,
    revealAllSteps,
    keyIdeaVisible,
    solutionRevealed,
    incognito,
    sessionResetKey,
    learningSummaries,
    onRecordEvent,
  } = options;

  const contentId = getContentId(activeItem);
  const isIncognito = Boolean(incognito);

  const sessionRef = useRef<ActiveProofSessionState | null>(null);
  const sessionToken = useMemo(() => ({}), [contentId, learnerKey, isIncognito, sessionResetKey]);
  const committedTokenRef = useRef<object | null>(null);
  const lastVisitMapRef = useRef<Map<ContentId, number>>(new Map());
  const prevPersistedVisitsRef = useRef<Map<ContentId, number>>(new Map());
  const onRecordEventRef = useRef(onRecordEvent);
  onRecordEventRef.current = onRecordEvent;

  const latestOptionsRef = useRef(options);
  latestOptionsRef.current = options;

  const prevSyncedPropsRef = useRef<SyncedSessionProps | null>(null);
  const [hasAttemptFinalized, setHasAttemptFinalized] = useState(false);
  const [loggedAttemptOutcome, setLoggedAttemptOutcome] =
    useState<PracticeAttemptOutcome | null>(null);

  const emitEvents = useCallback((events: readonly SessionEventPayload[]) => {
    for (const event of events) {
      if (event.kind === 'study_visit') {
        const visitMap = lastVisitMapRef.current;
        const prevTs = visitMap.get(event.contentId);
        if (prevTs === undefined || event.occurredAtMs > prevTs) {
          visitMap.set(event.contentId, event.occurredAtMs);
        }
      }
      onRecordEventRef.current?.(event);
    }
  }, []);

  const commitTransition = useCallback(
    (result: SessionTransitionResult) => {
      const prevFinalized = sessionRef.current?.attemptFinalized ?? false;
      const prevOutcome = sessionRef.current?.loggedOutcome ?? null;
      sessionRef.current = result.state;
      emitEvents(result.events);
      if (result.state.attemptFinalized !== prevFinalized) {
        setHasAttemptFinalized(result.state.attemptFinalized);
      }
      if (result.state.loggedOutcome !== prevOutcome) {
        setLoggedAttemptOutcome(result.state.loggedOutcome);
      }
    },
    [emitEvents]
  );

  // Ignore callbacks retained by a closed proof, including A -> B -> A switches.
  const getCurrentSession = useCallback(() =>
    committedTokenRef.current === sessionToken ? sessionRef.current : null, [sessionToken]);

  // Never inherit the last learner's in-memory visit throttle.
  useEffect(() => {
    lastVisitMapRef.current.clear();
    prevPersistedVisitsRef.current.clear();
  }, [learnerKey, isIncognito]);

  // Sync recent persisted visit timestamps so 30-min study_visit throttling survives reloads
  useEffect(() => {
    // Rating, retry and duration timestamps cannot extend a visit's throttle.
    // A legacy rollup without a visit timestamp is insufficient to suppress one.
    if (!learningSummaries) return;
    const visitMap = lastVisitMapRef.current;
    const prevPersisted = prevPersistedVisitsRef.current;
    const nextPersisted = new Map<ContentId, number>();

    for (const [id, summary] of Object.entries(learningSummaries) as Array<
      [ContentId, ItemLearningSummary | undefined]
    >) {
      if (
        summary &&
        summary.visitCount > 0 &&
        summary.lastStudyVisitAtMs != null &&
        Number.isFinite(summary.lastStudyVisitAtMs)
      ) {
        nextPersisted.set(id, summary.lastStudyVisitAtMs);
        const existing = visitMap.get(id);
        if (existing === undefined || summary.lastStudyVisitAtMs > existing) {
          visitMap.set(id, summary.lastStudyVisitAtMs);
        }
      }
    }

    for (const [prevId, prevTs] of prevPersisted) {
      if (!nextPersisted.has(prevId) && visitMap.get(prevId) === prevTs) {
        visitMap.delete(prevId);
      }
    }

    prevPersistedVisitsRef.current = nextPersisted;
  }, [learningSummaries, isIncognito, learnerKey]);

  // Session lifecycle per active ContentId, incognito state, and reset key: create, tick dwell, sync visibility, and flush on exit
  useEffect(() => {
    const opts = latestOptionsRef.current;
    const wasIncognitoSession = isIncognito;
    committedTokenRef.current = sessionToken;
    const ownsSession = () =>
      latestOptionsRef.current.learnerKey === learnerKey &&
      Boolean(latestOptionsRef.current.incognito) === wasIncognitoSession;
    const activeVisitMap = lastVisitMapRef.current;

    const initialSession = createActiveProofSession({
      contentId,
      chapter: opts.activeItem.chapter,
      itemKind: opts.activeItem.kind,
      viewMode: opts.viewMode,
      altSolIdx: opts.altSolIdx,
      totalSteps: opts.totalSteps,
      practiceMode: opts.practiceMode,
      initialStepIdx: opts.stepIdx,
      isVisible: isDocumentVisible(),
      nowMs: Date.now(),
    });

    sessionRef.current = initialSession;
    prevSyncedPropsRef.current = {
      contentId,
      viewMode: opts.viewMode,
      altSolIdx: opts.altSolIdx,
      totalSteps: opts.totalSteps,
      practiceMode: opts.practiceMode,
      stepIdx: opts.stepIdx,
      revealAllSteps: opts.revealAllSteps,
      keyIdeaVisible: opts.keyIdeaVisible,
      solutionRevealed: opts.solutionRevealed,
    };
    setHasAttemptFinalized(initialSession.attemptFinalized);
    setLoggedAttemptOutcome(initialSession.loggedOutcome);

    let tickTimerId: ReturnType<typeof setInterval> | null = null;
    let exitFinalized = false;

    const stopTickTimer = () => {
      if (tickTimerId !== null) {
        clearInterval(tickTimerId);
        tickTimerId = null;
      }
    };

    const startTickTimer = () => {
      stopTickTimer();
      const current = sessionRef.current;
      if (
        exitFinalized ||
        !current ||
        current.contentId !== contentId ||
        !current.isVisible ||
        current.studyVisitEmitted
      ) {
        return;
      }
      tickTimerId = setInterval(() => {
        const s = sessionRef.current;
        if (
          exitFinalized ||
          !ownsSession() ||
          !s ||
          s.contentId !== contentId ||
          !s.isVisible ||
          s.studyVisitEmitted
        ) {
          stopTickTimer();
          return;
        }
        const res = tickActiveProofSession(s, Date.now(), activeVisitMap);
        sessionRef.current = res.state;
        emitEvents(res.events);
        if (res.state.studyVisitEmitted) {
          stopTickTimer();
        }
      }, DWELL_TICK_INTERVAL_MS);
    };

    startTickTimer();

    const setVisibility = (visible: boolean) => {
      const s = sessionRef.current;
      if (exitFinalized || !ownsSession() || !s || s.contentId !== contentId) return;
      const res = syncSessionVisibility(
        s,
        visible,
        Date.now(),
        activeVisitMap
      );
      sessionRef.current = res.state;
      emitEvents(res.events);
      if (res.state.isVisible && !res.state.studyVisitEmitted) {
        startTickTimer();
      } else {
        stopTickTimer();
      }
    };

    const handleVisibilityChange = () => setVisibility(isDocumentVisible());

    const finalizeExitOnce = () => {
      if (exitFinalized) return;
      exitFinalized = true;
      committedTokenRef.current = null;
      stopTickTimer();
      // Cleanup runs after the new learner's recordEvent callback is installed.
      if (!ownsSession()) return;
      const s = sessionRef.current;
      if (!s || s.contentId !== contentId) return;
      const res = finalizeSessionOnExit(s, Date.now(), activeVisitMap);
      sessionRef.current = res.state;
      emitEvents(res.events);
    };

    // A page placed in the back-forward cache is paused, not closed. Its
    // pending attempt and visit guard must survive restoration.
    const handlePageHide = (event: PageTransitionEvent) => {
      if (event.persisted) setVisibility(false);
      else finalizeExitOnce();
    };
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) setVisibility(isDocumentVisible());
    };

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }
    if (typeof window !== 'undefined') {
      window.addEventListener('pagehide', handlePageHide);
      window.addEventListener('pageshow', handlePageShow);
    }

    return () => {
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
      if (typeof window !== 'undefined') {
        window.removeEventListener('pagehide', handlePageHide);
        window.removeEventListener('pageshow', handlePageShow);
      }
      finalizeExitOnce();
    };
  }, [contentId, isIncognito, learnerKey, sessionToken, emitEvents]);

  // Synchronize view switches, Practice toggles, hints, and step progression for the active proof
  useEffect(() => {
    const prev = prevSyncedPropsRef.current;
    if (!prev || prev.contentId !== contentId) {
      prevSyncedPropsRef.current = {
        contentId,
        viewMode,
        altSolIdx,
        totalSteps,
        practiceMode,
        stepIdx,
        revealAllSteps,
        keyIdeaVisible,
        solutionRevealed,
      };
      return;
    }

    const s0 = sessionRef.current;
    if (!s0 || s0.contentId !== contentId) return;

    let state = s0;
    const pendingEvents: SessionEventPayload[] = [];
    const nowMs = Date.now();
    const activeVisitMap = lastVisitMapRef.current;

    if (prev.practiceMode !== practiceMode) {
      const toggled = recordSessionPracticeToggled(
        state,
        practiceMode,
        nowMs,
        activeVisitMap
      );
      state = toggled.state;
      pendingEvents.push(...toggled.events);
    }

    if (
      prev.viewMode !== viewMode ||
      prev.altSolIdx !== altSolIdx ||
      prev.totalSteps !== totalSteps
    ) {
      state = recordSessionViewSwitch(state, viewMode, altSolIdx, totalSteps, nowMs);
    }

    // Only count an explicit Key Idea reveal, not Reveal All setting keyIdeaVisible in the same render
    if (!prev.keyIdeaVisible && keyIdeaVisible && practiceMode && !revealAllSteps) {
      state = recordSessionHintOpened(state, nowMs);
    }

    const practiceModeUnchanged = prev.practiceMode === practiceMode;
    const studyStepMoved =
      !practiceMode &&
      practiceModeUnchanged &&
      (prev.stepIdx !== stepIdx || (!prev.revealAllSteps && revealAllSteps));
    const practiceStepRevealed =
      practiceMode &&
      practiceModeUnchanged &&
      (solutionRevealed || revealAllSteps) &&
      (!prev.solutionRevealed ||
        (!prev.revealAllSteps && revealAllSteps) ||
        prev.stepIdx !== stepIdx);

    if (studyStepMoved || practiceStepRevealed) {
      const progressed = recordSessionStepProgress(
        state,
        stepIdx,
        totalSteps,
        revealAllSteps,
        nowMs,
        activeVisitMap
      );
      state = progressed.state;
      pendingEvents.push(...progressed.events);
    }

    prevSyncedPropsRef.current = {
      contentId,
      viewMode,
      altSolIdx,
      totalSteps,
      practiceMode,
      stepIdx,
      revealAllSteps,
      keyIdeaVisible,
      solutionRevealed,
    };

    const prevFinalized = s0.attemptFinalized;
    const prevOutcome = s0.loggedOutcome;
    sessionRef.current = state;
    if (pendingEvents.length > 0) {
      emitEvents(pendingEvents);
    }
    if (state.attemptFinalized !== prevFinalized) {
      setHasAttemptFinalized(state.attemptFinalized);
    }
    if (state.loggedOutcome !== prevOutcome) {
      setLoggedAttemptOutcome(state.loggedOutcome);
    }
  }, [
    contentId,
    viewMode,
    altSolIdx,
    totalSteps,
    practiceMode,
    stepIdx,
    revealAllSteps,
    keyIdeaVisible,
    solutionRevealed,
    emitEvents,
  ]);

  const notifyQuickCheckAnswer = useCallback(
    (selectedIndex: number, correct: boolean) => {
      const current = getCurrentSession();
      if (!current) return;
      const res = recordSessionQuickCheck(current, selectedIndex, correct, Date.now());
      commitTransition(res);
    },
    [commitTransition, getCurrentSession]
  );

  const notifyPracticeAttempt = useCallback(
    (outcome: PracticeAttemptOutcome, confidence?: ConfidenceRating) => {
      const current = getCurrentSession();
      if (!current) return;
      const res = recordSessionAttemptOutcome(
        current,
        outcome,
        confidence,
        Date.now()
      );
      commitTransition(res);
    },
    [commitTransition, getCurrentSession]
  );

  const notifyConfidenceRating = useCallback(
    (confidence: ConfidenceRating) => {
      const current = getCurrentSession();
      if (!current) return;
      const res = recordSessionConfidenceRating(current, confidence, Date.now());
      commitTransition(res);
    },
    [commitTransition, getCurrentSession]
  );

  // The previous effect may still be mounted during an account change.
  const sameAttempt = committedTokenRef.current === sessionToken;
  return {
    notifyQuickCheckAnswer,
    notifyPracticeAttempt,
    notifyConfidenceRating,
    hasAttemptFinalized: sameAttempt && hasAttemptFinalized,
    loggedAttemptOutcome: sameAttempt ? loggedAttemptOutcome : null,
  };
}
