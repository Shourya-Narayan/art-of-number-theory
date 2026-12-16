import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ContentId } from '../data/contentIdentity';
import type { ProofSummary } from '../data/types';
import type {
  ConfidenceLevel,
  ItemLearningSummary,
  LearningEvent,
} from '../engine/learningHistory';
import type { ItemMasteryState, ManualProgressInput } from '../engine/mastery';
import {
  advanceGuidedSession,
  createCustomGuidedSessionState,
  getActiveGuidedSessionItem,
  jumpToGuidedSessionIndex,
  recordGuidedSessionOutcome,
  skipGuidedSessionItem,
  summarizeGuidedSession,
  type CreateCustomGuidedSessionParams,
  type GuidedSessionItem,
  type GuidedSessionMetrics,
  type GuidedSessionOutcomeInput,
  type GuidedSessionPreset,
  type GuidedSessionState,
} from '../engine/sessionLifecycle';
import type { ProofGraphIndex } from '../engine/proofGraph';

export type GuidedSessionGraphSlice = Pick<
  ProofGraphIndex,
  'nodesByKey' | 'dependsOnByKey' | 'usedByByKey'
>;

export type LoadGuidedSessionGraph = () => Promise<GuidedSessionGraphSlice>;

export interface CompletedGuidedSessionSummary {
  state: GuidedSessionState;
  metrics: GuidedSessionMetrics;
}

export type GuidedSessionTrackableEvent =
  | LearningEvent
  | {
      contentId: ContentId;
      kind: string;
      outcome?: GuidedSessionOutcomeInput['outcome'];
      confidence?: ConfidenceLevel;
      occurredAtMs?: number;
    };

export interface CreateGuidedSessionPlanAsyncParams {
  preset: GuidedSessionPreset;
  items: readonly ProofSummary[];
  masteryById: ReadonlyMap<ContentId, ItemMasteryState>;
  loadGraph?: LoadGuidedSessionGraph;
  activeChapter?: number;
  targetItem?: ProofSummary;
  maxItems?: number;
  nowMs?: number;
}

interface GuidedNavigation {
  onNavigateItem: (target: ProofSummary, signal?: AbortSignal) => boolean | Promise<boolean>;
  showToast?: (msg: string) => void;
  signal?: AbortSignal;
}

interface SessionActions extends GuidedNavigation {
  commitSession: (next: GuidedSessionState | null) => void;
  setCompletedSummary: (summary: CompletedGuidedSessionSummary | null) => void;
}

export interface StartGuidedSessionControllerParams extends SessionActions {
  preset: GuidedSessionPreset;
  opts?: { activeChapter?: number; targetItem?: ProofSummary; maxItems?: number };
  items: readonly ProofSummary[];
  learningSummaries?: Readonly<Record<ContentId, ItemLearningSummary>>;
  progressMap?: Readonly<Record<string, ManualProgressInput>>;
  defaultActiveChapter?: number;
  loadGraph?: LoadGuidedSessionGraph;
  startRequestIdRef: { current: number };
  nowMs?: number;
}

export interface TransitionGuidedSessionControllerParams extends SessionActions {
  curr: GuidedSessionState | null;
  next: GuidedSessionState | null;
}

export interface UseGuidedSessionOptions extends Omit<GuidedNavigation, 'signal'> {
  learnerKey?: string;
  activeContentId?: ContentId;
  items: readonly ProofSummary[];
  learningSummaries?: Readonly<Record<ContentId, ItemLearningSummary>>;
  progressMap?: Readonly<Record<string, ManualProgressInput>>;
  activeChapter?: number;
  loadGraph?: LoadGuidedSessionGraph;
}

export interface UseGuidedSessionResult {
  session: GuidedSessionState | null;
  completedSummary: CompletedGuidedSessionSummary | null;
  metrics: GuidedSessionMetrics | null;
  activeQueueItem: GuidedSessionItem | null;
  isNavigating: boolean;
  needsResume: boolean;
  cancelPendingNavigation: () => void;
  startSession: (
    preset: GuidedSessionPreset,
    opts?: StartGuidedSessionControllerParams['opts']
  ) => Promise<GuidedSessionState | null>;
  startCustomSession: (params: CreateCustomGuidedSessionParams) => Promise<GuidedSessionState | null>;
  recordOutcomeForEvent: (event: GuidedSessionTrackableEvent) => void;
  advanceCurrentItem: (result?: GuidedSessionOutcomeInput) => Promise<void>;
  skipCurrentItem: () => Promise<void>;
  jumpToIndex: (index: number) => Promise<void>;
  endSession: () => void;
  dismissCompletedSummary: () => void;
}

async function loadDefaultProofGraph(): Promise<GuidedSessionGraphSlice> {
  const mod = await import('../engine/proofGraph');
  return mod.getCatalogProofGraph();
}

function toValidOutcome(
  raw: unknown
): GuidedSessionOutcomeInput['outcome'] | undefined {
  if (
    raw === 'solved_independent' ||
    raw === 'solved_with_hints' ||
    raw === 'revealed_solution' ||
    raw === 'skipped'
  ) {
    return raw;
  }
  return undefined;
}

function toValidConfidence(raw: unknown): ConfidenceLevel | undefined {
  return raw === 1 || raw === 2 || raw === 3 ? raw : undefined;
}

function toValidTimestamp(raw: unknown): number | undefined {
  return typeof raw === 'number' && Number.isFinite(raw) ? Math.trunc(raw) : undefined;
}

async function openGuidedItem(
  target: ProofSummary,
  { onNavigateItem, signal, showToast }: GuidedNavigation,
  isCurrent: () => boolean = () => true
): Promise<boolean> {
  if (signal?.aborted || !isCurrent()) return false;
  let opened = false;
  try {
    opened = await onNavigateItem(target, signal);
  } catch {
    // The same recovery applies to a rejected import and an explicit load failure.
  }
  if (signal?.aborted || !isCurrent()) return false;
  if (!opened) showToast?.(`Unable to open ${target.badge}. Check your connection and try again.`);
  return opened;
}

/**
 * Maps a tracked learning event into a guided-session outcome patch,
 * returning `null` for unsupported event kinds or incomplete rating payloads.
 */
export function mapLearningEventToSessionOutcome(
  event: GuidedSessionTrackableEvent
): GuidedSessionOutcomeInput | null {
  const recordedAtMs = toValidTimestamp(event.occurredAtMs);
  const outcome = toValidOutcome(event.outcome);
  const confidence = toValidConfidence(event.confidence);

  switch (event.kind) {
    case 'study_visit':
    case 'quick_check': {
      const result: GuidedSessionOutcomeInput = { studied: true };
      if (confidence !== undefined) result.confidence = confidence;
      if (recordedAtMs !== undefined) result.recordedAtMs = recordedAtMs;
      return result;
    }
    case 'practice_attempt': {
      if (outcome === undefined && confidence === undefined) return null;
      const result: GuidedSessionOutcomeInput = {};
      if (outcome !== undefined) result.outcome = outcome;
      if (confidence !== undefined) result.confidence = confidence;
      if (recordedAtMs !== undefined) result.recordedAtMs = recordedAtMs;
      return result;
    }
    case 'self_rating': {
      if (confidence === undefined) return null;
      const result: GuidedSessionOutcomeInput = { confidence };
      if (outcome !== undefined) result.outcome = outcome;
      if (recordedAtMs !== undefined) result.recordedAtMs = recordedAtMs;
      return result;
    }
    default:
      return null;
  }
}

/**
 * Lazily loads the proof dependency graph and builds a deterministic guided
 * session plan for the requested preset and curriculum mastery snapshot.
 */
export async function createGuidedSessionPlanAsync({
  preset,
  items,
  masteryById,
  loadGraph = loadDefaultProofGraph,
  activeChapter,
  targetItem,
  maxItems,
  nowMs = Date.now(),
}: CreateGuidedSessionPlanAsyncParams): Promise<GuidedSessionState | null> {
  const [{ buildGuidedSessionPlan }, graph] = await Promise.all([
    import('../engine/learningSession'),
    loadGraph(),
  ]);
  return buildGuidedSessionPlan({
    preset,
    items,
    graph,
    masteryById,
    activeChapter,
    targetItem,
    maxItems,
    nowMs,
  });
}

async function activateGuidedSessionPlan(
  plan: GuidedSessionState | null,
  actions: SessionActions,
  isCurrent: () => boolean
): Promise<GuidedSessionState | null> {
  if (!isCurrent() || actions.signal?.aborted) return null;
  const first = plan && getActiveGuidedSessionItem(plan);
  if (!plan || !first) {
    actions.showToast?.('No items need a review session in this scope yet');
    return null;
  }
  const opened = await openGuidedItem(first.item, actions, isCurrent);
  if (!opened || !isCurrent() || actions.signal?.aborted) return null;
  actions.setCompletedSummary(null);
  actions.commitSession(plan);
  actions.showToast?.(
    `Started ${plan.title} (${plan.items.length} ${plan.items.length === 1 ? 'item' : 'items'})`
  );
  return plan;
}

export async function startGuidedSessionController({
  preset, opts, items, learningSummaries, progressMap, defaultActiveChapter,
  loadGraph, startRequestIdRef, nowMs, ...actions
}: StartGuidedSessionControllerParams): Promise<GuidedSessionState | null> {
  const requestId = ++startRequestIdRef.current;
  const isCurrent = () => startRequestIdRef.current === requestId && !actions.signal?.aborted;
  let plan: GuidedSessionState | null;
  try {
    const { buildMasteryIndex } = await import('../engine/mastery');
    if (!isCurrent()) return null;
    const masteryById = buildMasteryIndex(items, learningSummaries, progressMap);
    plan = await createGuidedSessionPlanAsync({
      preset, items, masteryById, loadGraph,
      activeChapter: opts?.activeChapter ?? defaultActiveChapter,
      targetItem: opts?.targetItem, maxItems: opts?.maxItems, nowMs,
    });
  } catch {
    if (isCurrent()) actions.showToast?.('Unable to prepare guided session right now');
    return null;
  }
  return activateGuidedSessionPlan(plan, actions, isCurrent);
}

export function startCustomGuidedSessionController({
  params, startRequestIdRef, nowMs, ...actions
}: SessionActions & {
  params: CreateCustomGuidedSessionParams;
  startRequestIdRef: { current: number };
  nowMs?: number;
}): Promise<GuidedSessionState | null> {
  const requestId = ++startRequestIdRef.current;
  const plan = createCustomGuidedSessionState({
    ...params, nowMs: params.nowMs ?? nowMs ?? Date.now(),
  });
  return activateGuidedSessionPlan(plan, actions, () => startRequestIdRef.current === requestId);
}

/** Final completion has no destination. All other moves open their proof first. */
export async function transitionGuidedSessionController({
  curr, next, ...actions
}: TransitionGuidedSessionControllerParams): Promise<void> {
  if (!curr || !next || next === curr || actions.signal?.aborted) return;
  if (next.endedAtMs !== null) {
    const metrics = summarizeGuidedSession(next);
    actions.commitSession(null);
    actions.setCompletedSummary({ state: next, metrics });
    actions.showToast?.(`Session complete (${metrics.completedCount}/${metrics.totalCount})`);
    return;
  }
  const active = getActiveGuidedSessionItem(next);
  if (active && await openGuidedItem(active.item, actions) && !actions.signal?.aborted) {
    actions.commitSession(next);
  }
}

export async function jumpGuidedSessionController({
  curr, index, commitSession, ...navigation
}: GuidedNavigation & {
  curr: GuidedSessionState | null;
  index: number;
  commitSession: SessionActions['commitSession'];
}): Promise<void> {
  if (!curr || !Number.isInteger(index) || index < 0 || index >= curr.items.length) return;
  const opened = await openGuidedItem(curr.items[index].item, navigation);
  if (!opened || navigation.signal?.aborted) return;
  const next = jumpToGuidedSessionIndex(curr, index);
  if (next !== curr) commitSession(next);
}

/** Keep the displayed queue unchanged until navigation confirms its destination. */
export function useGuidedSession(options: UseGuidedSessionOptions): UseGuidedSessionResult {
  const { learnerKey, activeContentId } = options;
  const [session, setSession] = useState<GuidedSessionState | null>(null);
  const [completedSummary, setCompletedSummary] = useState<CompletedGuidedSessionSummary | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);
  const sessionRef = useRef<GuidedSessionState | null>(null);
  const currentOptions = useRef(options);
  currentOptions.current = options;
  const owner = useMemo(() => ({}), [learnerKey]);
  const ownerRef = useRef(owner);
  const startRequestIdRef = useRef(0);
  const pending = useRef<AbortController | null>(null);

  const commitSession = useCallback((next: GuidedSessionState | null) => {
    sessionRef.current = next;
    setSession(next);
  }, []);

  const cancelPendingNavigation = useCallback(() => {
    if (!pending.current) return;
    pending.current.abort();
    pending.current = null;
    setIsNavigating(false);
  }, []);

  useLayoutEffect(() => {
    ownerRef.current = owner;
    commitSession(null);
    setCompletedSummary(null);
    setIsNavigating(false);
    return () => {
      ownerRef.current = {};
      startRequestIdRef.current++;
      pending.current?.abort();
      pending.current = null;
    };
  }, [owner, commitSession]);

  const runNavigation = useCallback(async <T,>(
    task: (actions: SessionActions) => Promise<T>
  ): Promise<T | null> => {
    if (ownerRef.current !== owner) return null;
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setIsNavigating(true);
    try {
      return await task({
        signal: controller.signal, commitSession, setCompletedSummary,
        onNavigateItem: currentOptions.current.onNavigateItem,
        showToast: currentOptions.current.showToast,
      });
    } finally {
      if (pending.current === controller) {
        pending.current = null;
        setIsNavigating(false);
      }
    }
  }, [commitSession, owner]);

  const startSession = useCallback((
    preset: GuidedSessionPreset,
    opts?: StartGuidedSessionControllerParams['opts']
  ) => runNavigation(actions => {
    const { items, learningSummaries, progressMap, activeChapter, loadGraph } = currentOptions.current;
    return startGuidedSessionController({
      ...actions, startRequestIdRef, preset, opts, items, learningSummaries,
      progressMap, defaultActiveChapter: activeChapter, loadGraph,
    });
  }), [runNavigation]);

  const startCustomSession = useCallback((params: CreateCustomGuidedSessionParams) =>
    runNavigation(actions => startCustomGuidedSessionController({
      ...actions, startRequestIdRef, params,
    })), [runNavigation]);

  const recordOutcomeForEvent = useCallback((event: GuidedSessionTrackableEvent) => {
    const curr = sessionRef.current;
    if (ownerRef.current !== owner || !curr || curr.endedAtMs !== null) return;
    if (curr.items[curr.activeIndex]?.contentId !== event.contentId) return;
    const mapped = mapLearningEventToSessionOutcome(event);
    if (mapped) commitSession(recordGuidedSessionOutcome(curr, event.contentId, mapped, Date.now()));
  }, [owner, commitSession]);

  const move = useCallback(async (
    action: 'advance' | 'skip' | 'jump', result?: GuidedSessionOutcomeInput, index?: number
  ) => {
    const curr = sessionRef.current;
    if (!curr || pending.current || ownerRef.current !== owner) return;
    const visible = currentOptions.current.activeContentId;
    const resume = visible !== undefined && visible !== curr.items[curr.activeIndex]?.contentId;
    const jump = action === 'jump' ? index : resume ? curr.activeIndex : undefined;
    const now = Date.now();
    const apply = (state: GuidedSessionState) => jump !== undefined
      ? jumpToGuidedSessionIndex(state, jump)
      : action === 'skip' ? skipGuidedSessionItem(state, now) : advanceGuidedSession(state, result, now);

    await runNavigation(actions => {
      // Ratings and answers can arrive while the next module downloads. Reapply
      // the same move to the latest evidence before committing the queue.
      const commitMove = (next: GuidedSessionState | null) => {
        const latest = sessionRef.current;
        commitSession(next && latest && latest !== curr ? apply(latest) : next);
      };
      if (jump !== undefined) {
        return jumpGuidedSessionController({ ...actions, curr, index: jump, commitSession: commitMove });
      }
      return transitionGuidedSessionController({
        ...actions, curr, next: apply(curr), commitSession: commitMove,
      });
    });
  }, [owner, runNavigation, commitSession]);

  const advanceCurrentItem = useCallback((result?: GuidedSessionOutcomeInput) =>
    move('advance', result), [move]);
  const skipCurrentItem = useCallback(() => move('skip'), [move]);
  const jumpToIndex = useCallback((index: number) => move('jump', undefined, index), [move]);
  const endSession = useCallback(() => {
    if (ownerRef.current !== owner) return;
    cancelPendingNavigation();
    if (!sessionRef.current) return;
    commitSession(null);
    currentOptions.current.showToast?.('Guided session ended');
  }, [owner, cancelPendingNavigation, commitSession]);
  const dismissCompletedSummary = useCallback(() => {
    if (ownerRef.current === owner) setCompletedSummary(null);
  }, [owner]);

  const metrics = useMemo(() => session && summarizeGuidedSession(session), [session]);
  const activeQueueItem = session && getActiveGuidedSessionItem(session);
  const sameLearner = ownerRef.current === owner;
  return {
    session: sameLearner ? session : null,
    completedSummary: sameLearner ? completedSummary : null,
    metrics: sameLearner ? metrics : null,
    activeQueueItem: sameLearner ? activeQueueItem : null,
    isNavigating: sameLearner && isNavigating,
    needsResume: sameLearner && !!activeQueueItem &&
      activeContentId !== undefined && activeContentId !== activeQueueItem.contentId,
    cancelPendingNavigation, startSession, startCustomSession, recordOutcomeForEvent,
    advanceCurrentItem, skipCurrentItem, jumpToIndex, endSession, dismissCompletedSummary,
  };
}
