import 'katex/dist/katex.min.css';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  EyeOff,
  GitBranch,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Star,
  XCircle,
} from 'lucide-react';
import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type RefObject,
} from 'react';
import { ALL_PROOF_ITEMS, ITEMS_BY_CHAPTER } from '../data/catalogIndex';
import { getContentId, type ContentId } from '../data/contentIdentity';
import type { AlgebraicStep, ItemKind, ProofItemData, ProofSummary } from '../data/types';
import type { HoverTagStore } from '../engine/hoverTagStore';
import type {
  ConfidenceRating,
  PracticeAttemptOutcome,
} from '../engine/activeProofSession';
import {
  firstAnswerResult,
  type ConfidenceLevel,
  type ItemLearningSummary,
  type PracticeOutcome,
} from '../engine/learningHistory';
import type {
  GuidedSessionItem,
  GuidedSessionMetrics,
  GuidedSessionPreset,
  GuidedSessionState,
  UnifiedSessionView,
} from '../engine/learningSession';
import { getNextLearningRecommendation } from '../engine/learningPath';
import { getOrderedChapterItems, type StudyOrderMode } from '../engine/studyArcs';
import {
  assessPrerequisiteReadiness,
  buildMasteryIndex,
  evaluateItemMastery,
  type ManualProgressInput,
} from '../engine/mastery';
import { getCatalogProofGraph, getProofNeighborhood } from '../engine/proofGraph';
import { toSafeItemKey } from '../lib/studyValidation';
import { MathBlock, MathText } from './MathText';
import { ProofDependencyGraph } from './ProofDependencyGraph';
import { ProofOutlineRail, type ProofOutlineSection } from './ProofOutlineRail';
import {
  formatMapJumpButton,
  getMasteryDisplayMeta,
  getReadinessDisplayMeta,
  hasProofNeighborhoodContent,
  MASTERY_BADGE_TONE_CLASSES,
} from './proofNeighborhoodDisplay';
import { getLoadedConceptBoardSpec, loadChapterConceptBoards } from '../data/boards/loader';
import type { ConceptBoardSpec } from '../data/boards/types';
import { shouldShowStepNote, stripLeadingStepNumber } from '../engine/stepNarrative';
import { StatementDiagram } from './StatementDiagram';
import { StructuredMathText } from './StructuredMathText';
import { ConceptWhiteboardBoard } from './bridges/ConceptWhiteboardBoard';
import { DivisionAlgorithmBoard } from './bridges/DivisionAlgorithmBoard';
import { EuclidDivisionAlgorithmBoard } from './bridges/EuclidDivisionAlgorithmBoard';
import { InductionPrincipleBoard } from './bridges/InductionPrincipleBoard';
import { InductionWopDescentFlowchart } from './bridges/InductionWopDescentFlowchart';
import { InfiniteDescentBoard } from './bridges/InfiniteDescentBoard';
import { WopPrincipleBoard } from './bridges/WopPrincipleBoard';

const FOCUS_RING_CLASS =
  'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]';

const CALLOUT_PARSE_OPTIONS = {
  detectChoices: false,
  allowLooseIntro: false,
} as const;

const CONFIDENCE_OPTIONS: ReadonlyArray<{
  level: ConfidenceLevel;
  label: string;
  activeClass: string;
}> = [
  {
    level: 1,
    label: 'Shaky',
    activeClass: 'bg-[var(--red)]/12 border-[var(--red)]/60 text-[var(--red)] font-bold',
  },
  {
    level: 2,
    label: 'Working',
    activeClass: 'bg-[var(--gold-soft)] border-[var(--gold)]/60 text-[var(--gold)] font-bold',
  },
  {
    level: 3,
    label: 'Solid',
    activeClass: 'bg-[var(--green-soft)] border-[var(--green)]/60 text-[var(--green)] font-bold',
  },
];

const ATTEMPT_OUTCOME_LABELS: Record<PracticeAttemptOutcome, string> = {
  solved_independent: 'Solved on your own',
  solved_with_hints: 'Solved with hints',
  revealed_solution: 'Needed solution',
  skipped: 'Skipped',
};

const ITEM_KIND_LABELS: Record<ItemKind, string> = {
  Bridge: 'Foundation Bridge',
  Def: 'Definition',
  Thm: 'Theorem',
  Lem: 'Lemma',
  WE: 'Worked Example',
  L1: 'Level 1 Problem',
  L2: 'Level 2 Problem',
  L3: 'Level 3 Challenge',
  Ref: 'Reference',
};

interface OutlineRailSyncProps {
  containerRef: RefObject<HTMLElement | null>;
  sectionRefs: RefObject<Record<string, HTMLElement | null>>;
  stepRefs: RefObject<Array<HTMLDivElement | null>>;
  sections: ReadonlyArray<ProofOutlineSection>;
  resetKey: string;
  onJumpSection: (id: string) => void;
}

const OutlineRailSync = memo(function OutlineRailSync({
  containerRef,
  sectionRefs,
  stepRefs,
  sections,
  resetKey,
  onJumpSection,
}: OutlineRailSyncProps) {
  const [activeSectionId, setActiveSectionId] = useState<string | null>(
    () => sections[0]?.id ?? null
  );
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const progressLabelRef = useRef<HTMLSpanElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const lastPctRef = useRef<number>(0);

  // Reset rail highlights and imperative progress cleanly when switching proofs or solutions
  useEffect(() => {
    lastPctRef.current = 0;
    if (progressFillRef.current) {
      progressFillRef.current.style.transform = 'scaleX(0)';
    }
    if (progressLabelRef.current) {
      progressLabelRef.current.textContent = '0%';
    }
    if (progressBarRef.current) {
      progressBarRef.current.setAttribute('aria-valuenow', '0');
    }
    setActiveSectionId(sections[0]?.id ?? null);
  }, [resetKey]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const container = containerRef.current;
    if (!container || sections.length === 0) return;

    let rafId: number | null = null;
    let metricsDirty = true;
    let cachedScrollPadTop = 88;
    let cachedMaxScroll = 0;
    let cachedSectionOffsets: Array<{ id: string; top: number }> = [];

    const getSectionNode = (section: ProofOutlineSection): HTMLElement | null => {
      if (section.kind === 'step' && section.stepIndex !== undefined) {
        return stepRefs.current[section.stepIndex] ?? null;
      }
      return sectionRefs.current[section.id] ?? null;
    };

    const measureLayout = () => {
      metricsDirty = false;
      const el = containerRef.current;
      if (!el) return;
      cachedScrollPadTop = parseFloat(window.getComputedStyle(el).scrollPaddingTop) || 88;
      cachedMaxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      const containerRect = el.getBoundingClientRect();
      const baseScrollTop = el.scrollTop;
      const measured: Array<{ id: string; top: number }> = [];
      for (const section of sections) {
        const node = getSectionNode(section);
        if (!node) continue;
        measured.push({
          id: section.id,
          top: node.getBoundingClientRect().top - containerRect.top + baseScrollTop,
        });
      }
      cachedSectionOffsets = measured;
    };

    const syncFromScroll = () => {
      rafId = null;
      const el = containerRef.current;
      if (!el || sections.length === 0) return;
      if (metricsDirty) measureLayout();

      const scrollTop = el.scrollTop;
      const rawProgress =
        cachedMaxScroll > 1 ? Math.min(1, Math.max(0, scrollTop / cachedMaxScroll)) : 0;
      const nextPct = Math.round(rawProgress * 100);

      // Update rail fill via GPU transform without triggering a React re-render per scroll frame
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${rawProgress})`;
      }
      if (nextPct !== lastPctRef.current) {
        lastPctRef.current = nextPct;
        if (progressLabelRef.current) {
          progressLabelRef.current.textContent = `${nextPct}%`;
        }
        if (progressBarRef.current) {
          progressBarRef.current.setAttribute('aria-valuenow', String(nextPct));
        }
      }

      const activationScrollTop = scrollTop + cachedScrollPadTop + 36;
      let nextActive: string | null = sections[0]?.id ?? null;
      if (cachedMaxScroll > 1 && scrollTop >= cachedMaxScroll - 8) {
        nextActive = sections[sections.length - 1]?.id ?? nextActive;
      } else {
        for (let i = 0; i < cachedSectionOffsets.length; i++) {
          if (cachedSectionOffsets[i].top <= activationScrollTop) {
            nextActive = cachedSectionOffsets[i].id;
          }
        }
      }

      setActiveSectionId((prev) => (prev === nextActive ? prev : nextActive));
    };

    const scheduleSync = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(syncFromScroll);
    };

    const markDirtyAndSync = () => {
      metricsDirty = true;
      scheduleSync();
    };

    markDirtyAndSync();
    container.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', markDirtyAndSync, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(markDirtyAndSync);
      resizeObserver.observe(container);
      if (container.firstElementChild) {
        resizeObserver.observe(container.firstElementChild);
      }
    }

    return () => {
      container.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', markDirtyAndSync);
      resizeObserver?.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [containerRef, sectionRefs, stepRefs, sections, resetKey]);

  const resolvedActiveId =
    activeSectionId && sections.some((s) => s.id === activeSectionId)
      ? activeSectionId
      : (sections[0]?.id ?? null);

  return (
    <ProofOutlineRail
      sections={sections}
      activeSectionId={resolvedActiveId}
      scrollProgress={0}
      progressFillRef={progressFillRef}
      progressLabelRef={progressLabelRef}
      progressBarRef={progressBarRef}
      onJumpSection={onJumpSection}
    />
  );
});

function getCompletedEntryStatusMeta(entry: GuidedSessionItem): {
  label: string;
  pillClass: string;
} {
  if (entry.status === 'skipped' || entry.result?.outcome === 'skipped') {
    return {
      label: 'Skipped',
      pillClass: 'bg-[var(--chip-bg)] text-[var(--muted)] border-[var(--chip-border)]',
    };
  }
  const outcome = entry.result?.outcome;
  if (outcome === 'solved_independent') {
    return {
      label: ATTEMPT_OUTCOME_LABELS[outcome],
      pillClass: 'bg-[var(--green-soft)] text-[var(--green)] border-[var(--green)]/35',
    };
  }
  if (outcome === 'solved_with_hints') {
    return {
      label: ATTEMPT_OUTCOME_LABELS[outcome],
      pillClass: 'bg-[var(--gold-soft)] text-[var(--gold)] border-[var(--gold)]/35',
    };
  }
  if (outcome === 'revealed_solution') {
    return {
      label: ATTEMPT_OUTCOME_LABELS[outcome],
      pillClass: 'bg-[var(--blue)]/12 text-[var(--blue)] border-[var(--blue)]/35',
    };
  }
  if (entry.status === 'completed') {
    return {
      label: entry.result?.studied ? 'Studied' : 'Completed',
      pillClass: 'bg-[var(--green-soft)] text-[var(--green)] border-[var(--green)]/35',
    };
  }
  return {
    label: 'Pending',
    pillClass: 'bg-[var(--chip-bg)] text-[var(--muted)] border-[var(--chip-border)]',
  };
}

export interface AlgebraicWhiteboardProps {
  item: ProofItemData;
  steps: AlgebraicStep[];
  activeStepIdx: number;
  altSolIdx: number;
  practiceMode: boolean;
  keyIdeaVisible: boolean;
  solutionRevealed: boolean;
  revealAllSteps: boolean;
  hoverTag?: string | null;
  hoverTagStore?: HoverTagStore;
  onHoverTag?: (tag: string | null) => void;
  splitMode?: boolean;
  splitWidthRatio?: number;
  notesOpen?: boolean;
  focusMode?: boolean;
  hasModeToggle?: boolean;
  studyOrderMode?: StudyOrderMode;
  itemLearningSummary?: ItemLearningSummary | null;
  learningSummaries?: Readonly<Record<ContentId, ItemLearningSummary>>;
  progressMap?: Readonly<Record<string, ManualProgressInput>>;
  hasAttemptFinalized?: boolean;
  loggedAttemptOutcome?: PracticeOutcome | null;
  onSelectStep: (idx: number) => void;
  onSelectAltSol: (idx: number) => void;
  onTogglePracticeMode: () => void;
  onShowKeyIdea: () => void;
  onStartStepping: () => void;
  onRevealAll: () => void;
  onNavigateRef: (refItem: ProofSummary) => void;
  onRecordQuickCheck?: (selectedIndex: number, correct: boolean) => void;
  onRecordPracticeAttempt?: (
    outcome: PracticeAttemptOutcome,
    confidence?: ConfidenceRating
  ) => void;
  onRecordConfidence?: (confidence: ConfidenceRating) => void;
  onSolvedIndependently?: () => void;
  sessionView?: UnifiedSessionView | null;
  guidedSessionBar?: {
    title: string;
    preset: GuidedSessionPreset;
    activeIndex: number;
    items: readonly GuidedSessionItem[];
    metrics: GuidedSessionMetrics;
    needsResume?: boolean;
    isNavigating?: boolean;
    onAdvance: () => void;
    onSkip: () => void;
    onJumpIndex: (idx: number) => void;
    onEnd: () => void;
  } | null;
  completedSessionSummary?: {
    state: GuidedSessionState;
    metrics: GuidedSessionMetrics;
    onRestart: (preset: GuidedSessionPreset) => void;
    onDismiss: () => void;
    onNavigateItem: (item: ProofSummary) => void;
  } | null;
}

export const AlgebraicWhiteboard = memo(function AlgebraicWhiteboard({
  item,
  steps,
  activeStepIdx,
  altSolIdx,
  practiceMode,
  keyIdeaVisible,
  solutionRevealed,
  revealAllSteps,
  hoverTag: hoverTagProp = null,
  hoverTagStore,
  onHoverTag: onHoverTagProp,
  splitMode = false,
  splitWidthRatio,
  notesOpen = false,
  focusMode = false,
  hasModeToggle = false,
  studyOrderMode = 'arcs',
  itemLearningSummary = null,
  learningSummaries,
  progressMap,
  hasAttemptFinalized = false,
  loggedAttemptOutcome = null,
  onSelectStep,
  onSelectAltSol,
  onTogglePracticeMode,
  onShowKeyIdea,
  onStartStepping,
  onRevealAll,
  onNavigateRef,
  onRecordQuickCheck,
  onRecordPracticeAttempt,
  onRecordConfidence,
  onSolvedIndependently,
  sessionView = null,
  guidedSessionBar = null,
  completedSessionSummary = null,
}: AlgebraicWhiteboardProps) {
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const containerRef = useRef<HTMLDivElement | null>(null);
  const depGraphWrapRef = useRef<HTMLDivElement | null>(null);
  const skipNextAutoStepScrollRef = useRef(false);
  const middlePanRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startScrollLeft: number;
    startScrollTop: number;
  } | null>(null);
  const [isMiddlePanning, setIsMiddlePanning] = useState(false);
  const [selectedCheckOption, setSelectedCheckOption] = useState<number | null>(null);
  const [warmUpOpen, setWarmUpOpen] = useState(false);
  const [loggedOutcome, setLoggedOutcome] = useState<PracticeAttemptOutcome | null>(null);
  const [sessionConfidence, setSessionConfidence] = useState<ConfidenceLevel | null>(null);
  const prevPracticeModeRef = useRef(practiceMode);

  const subscribeHoverTag = useCallback(
    (onStoreChange: () => void) => (hoverTagStore ? hoverTagStore.subscribe(onStoreChange) : () => {}),
    [hoverTagStore]
  );
  const getHoverTagSnapshot = useCallback(
    () => (hoverTagStore ? hoverTagStore.get() : hoverTagProp),
    [hoverTagStore, hoverTagProp]
  );
  const hoverTag = useSyncExternalStore(
    subscribeHoverTag,
    getHoverTagSnapshot,
    getHoverTagSnapshot
  );
  const onHoverTag = useMemo(
    () =>
      hoverTagStore
        ? (tag: string | null) => hoverTagStore.set(tag)
        : onHoverTagProp,
    [hoverTagStore, onHoverTagProp]
  );

  const handleMiddleMouseDown = (e: React.MouseEvent<HTMLElement>) => {
    if (e.button === 1) {
      e.preventDefault();
    }
  };

  const handleMiddlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 1) return;
    const el = containerRef.current;
    if (!el) return;
    e.preventDefault();
    middlePanRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startScrollLeft: el.scrollLeft,
      startScrollTop: el.scrollTop,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unavailable
    }
    setIsMiddlePanning(true);
  };

  const handleMiddlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const mp = middlePanRef.current;
    const el = containerRef.current;
    if (!mp || !el || e.pointerId !== mp.pointerId) return;
    e.preventDefault();
    el.scrollLeft = mp.startScrollLeft - (e.clientX - mp.startX);
    el.scrollTop = mp.startScrollTop - (e.clientY - mp.startY);
  };

  const handleMiddlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    const mp = middlePanRef.current;
    if (!mp || e.pointerId !== mp.pointerId) return;
    middlePanRef.current = null;
    setIsMiddlePanning(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const prevStepScrollRef = useRef({
    itemKey: `${getContentId(item)}/${altSolIdx}`,
    stepIdx: activeStepIdx,
    revealed: solutionRevealed,
  });

  // Scroll cleanly to top on item or alternative solution switch
  useEffect(() => {
    containerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [item.chapter, item.id, altSolIdx]);

  // Reset per-item check-in state only when switching proof items, not across alt solutions
  useEffect(() => {
    setSelectedCheckOption(null);
    setWarmUpOpen(false);
    setLoggedOutcome(null);
    setSessionConfidence(null);
  }, [item.chapter, item.id]);

  const contentId = getContentId(item);
  const effectiveSummary = itemLearningSummary ?? learningSummaries?.[contentId] ?? null;

  // Clear local confidence override when persisted summary updates (e.g. from NotesDrawer)
  useEffect(() => {
    setSessionConfidence(null);
  }, [effectiveSummary?.latestConfidenceAtMs, effectiveSummary?.latestConfidence]);

  // Reset logged attempt flag when re-entering Practice Mode on the same item
  useEffect(() => {
    const wasPractice = prevPracticeModeRef.current;
    prevPracticeModeRef.current = practiceMode;
    if (!wasPractice && practiceMode) {
      setLoggedOutcome(null);
    }
  }, [practiceMode]);

  // Smoothly scroll active step into view ONLY on explicit step navigation or Practice reveal
  useEffect(() => {
    const itemKey = `${getContentId(item)}/${altSolIdx}`;
    const prev = prevStepScrollRef.current;
    prevStepScrollRef.current = { itemKey, stepIdx: activeStepIdx, revealed: solutionRevealed };

    // On initial mount or switching to a different proof/solution, stay at the top
    if (prev.itemKey !== itemKey) return;
    if (!solutionRevealed && practiceMode) return;

    const didStepChange = prev.stepIdx !== activeStepIdx;
    const didRevealPractice = practiceMode && solutionRevealed && !prev.revealed;
    if (!didStepChange && !didRevealPractice) return;

    if (skipNextAutoStepScrollRef.current) {
      skipNextAutoStepScrollRef.current = false;
      return;
    }

    const node = stepRefs.current[activeStepIdx];
    if (node) {
      node.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [item.chapter, item.id, altSolIdx, activeStepIdx, solutionRevealed, practiceMode]);

  const itemManualProgress = useMemo(
    () => progressMap?.[toSafeItemKey(item.chapter, item.id)] ?? null,
    [progressMap, item.chapter, item.id]
  );
  const masteryById = useMemo(
    () =>
      learningSummaries || progressMap
        ? buildMasteryIndex(ALL_PROOF_ITEMS, learningSummaries, progressMap)
        : null,
    [learningSummaries, progressMap]
  );
  const currentMastery = useMemo(() => {
    if (masteryById) {
      return (
        masteryById.get(contentId) ??
        evaluateItemMastery(item, effectiveSummary, itemManualProgress)
      );
    }
    if (effectiveSummary || itemManualProgress) {
      return evaluateItemMastery(item, effectiveSummary, itemManualProgress);
    }
    return null;
  }, [masteryById, contentId, item, effectiveSummary, itemManualProgress]);
  const currentMasteryDisplay = currentMastery ? getMasteryDisplayMeta(currentMastery) : null;
  const readiness = useMemo(
    () =>
      masteryById && item.chapter <= 11
        ? assessPrerequisiteReadiness(item, getCatalogProofGraph(), masteryById)
        : null,
    [masteryById, item]
  );
  const readinessDisplay = readiness ? getReadinessDisplayMeta(readiness) : null;

  const neighborhood = useMemo(() => getProofNeighborhood(item), [item]);
  const hasNeighborhood = hasProofNeighborhoodContent(neighborhood);
  const mapJumpButton = useMemo(() => formatMapJumpButton(neighborhood), [neighborhood]);
  const orderedChapterItems = useMemo(
    () =>
      getOrderedChapterItems(
        item.chapter,
        ITEMS_BY_CHAPTER[item.chapter] || [],
        studyOrderMode
      ),
    [item.chapter, studyOrderMode]
  );
  const nextRec = useMemo(
    () =>
      getNextLearningRecommendation(
        item,
        orderedChapterItems,
        neighborhood,
        masteryById
          ? {
              masteryById,
              graph: getCatalogProofGraph(),
              readiness,
            }
          : undefined
      ),
    [item, orderedChapterItems, neighborhood, masteryById, readiness]
  );

  const isConceptItem =
    item.kind === 'Bridge' ||
    item.kind === 'Def' ||
    item.kind === 'Lem' ||
    item.kind === 'Thm';
  const showEssential = item.priority === 'essential' || item.priority === 'both';
  const showLowProb = item.priority === 'low-prob' || item.priority === 'both';
  const hasAltSolutions = Boolean(item.altSolutions && item.altSolutions.length > 0);
  const showSteps = !practiceMode || solutionRevealed;
  const showPreRevealHintBox = Boolean(practiceMode && !solutionRevealed && keyIdeaVisible);
  const showPracticeHintOnly = Boolean(practiceMode && !solutionRevealed && item.hint);
  const maxVisibleStepIdx =
    !practiceMode || revealAllSteps ? steps.length - 1 : activeStepIdx;
  const visibleSteps = showSteps ? steps.slice(0, maxVisibleStepIdx + 1) : [];
  const visibleStepCount = visibleSteps.length;
  const hasLiveHoverSync =
    splitMode && Boolean(onHoverTag) && visibleSteps.some((s) => Boolean(s.tag));
  const splitPaneStyle: CSSProperties | undefined =
    splitMode && typeof splitWidthRatio === 'number' && Number.isFinite(splitWidthRatio)
      ? ({ '--split-canvas-ratio': String(splitWidthRatio) } as CSSProperties)
      : undefined;
  const showTakeaway =
    !practiceMode || revealAllSteps || (solutionRevealed && activeStepIdx >= steps.length - 1);
  const kindLabel = ITEM_KIND_LABELS[item.kind];
  const hasMasteryPill = Boolean(
    currentMastery &&
      currentMasteryDisplay &&
      (currentMastery.tier !== 'unseen' || currentMastery.needsReview)
  );
  const hasSessionPhasePill = Boolean(
    practiceMode && sessionView && sessionView.supportsPracticeMode
  );
  const showPrereqAlertBanner = Boolean(
    (!practiceMode || showTakeaway) &&
      readiness &&
      readiness.status !== 'ready' &&
      readiness.weakestFirst.length > 0
  );
  const hasHeaderStatusRow = Boolean(
    item.isPyq ||
      showEssential ||
      showLowProb ||
      hasMasteryPill ||
      hasSessionPhasePill ||
      item.bookFigure
  );
  const cachedConceptBoardSpec =
    item.interactiveBridge === 'concept-whiteboard'
      ? getLoadedConceptBoardSpec(contentId)
      : null;
  const [lazyConceptBoardSpec, setLazyConceptBoardSpec] = useState<{
    id: ContentId;
    spec: ConceptBoardSpec | null;
  } | null>(null);
  useEffect(() => {
    if (item.interactiveBridge !== 'concept-whiteboard' || cachedConceptBoardSpec) return;
    let cancelled = false;
    void loadChapterConceptBoards(item.chapter)
      .then((boards) => {
        if (!cancelled) {
          setLazyConceptBoardSpec({ id: contentId, spec: boards[contentId] ?? null });
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [item.interactiveBridge, item.chapter, contentId, cachedConceptBoardSpec]);
  const conceptBoardSpec =
    cachedConceptBoardSpec ??
    (lazyConceptBoardSpec?.id === contentId ? lazyConceptBoardSpec.spec : null);
  const hasInteractiveBridge =
    !splitMode &&
    !practiceMode &&
    Boolean(
      item.interactiveBridge &&
        (item.interactiveBridge !== 'concept-whiteboard' || conceptBoardSpec)
    );
  const isReaderExerciseItem =
    steps.length === 1 &&
    steps[0]?.note.trim() === 'The proofs are left as an exercise to the reader.';
  const showEditorialLead = Boolean(
    !practiceMode && !hasInteractiveBridge && item.keyIdea && item.keyIdea.trim().length > 0
  );
  const outlineSections = useMemo<ProofOutlineSection[]>(() => {
    if (hasInteractiveBridge) {
      const list: ProofOutlineSection[] = [
        { id: 'wb-sec-flowchart', label: 'Flowchart', kind: 'section' },
      ];
      if (showTakeaway && item.quickCheck) {
        list.push({ id: 'wb-sec-check', label: 'Quick Check', kind: 'section' });
      }
      if (showTakeaway && hasNeighborhood) {
        list.push({ id: 'wb-sec-map', label: 'Proof Map', kind: 'section' });
      }
      return list;
    }

    const list: ProofOutlineSection[] = [
      {
        id: 'wb-sec-statement',
        label:
          item.kind === 'Bridge'
            ? 'Setup'
            : item.kind === 'Def'
              ? 'Definition'
              : item.kind === 'Thm' || item.kind === 'Lem'
                ? 'Statement'
                : 'Problem',
        kind: 'section',
      },
    ];

    if (showPreRevealHintBox) {
      list.push({
        id: 'wb-sec-idea',
        label: 'Hint',
        kind: 'section',
      });
    }

    if ((!practiceMode || solutionRevealed) && item.toyExample) {
      list.push({ id: 'wb-sec-example', label: 'Example', kind: 'section' });
    }

    if (showSteps && visibleStepCount > 0) {
      if (steps.length === 1) {
        list.push({ id: 'wb-sec-steps', label: steps[0]?.label || 'Proof', kind: 'section' });
      } else {
        list.push({ id: 'wb-sec-steps', label: 'Steps', kind: 'section' });
        for (let idx = 0; idx < visibleStepCount; idx++) {
          const step = steps[idx];
          if (!step) continue;
          list.push({
            id: `wb-sec-step-${idx}`,
            label: stripLeadingStepNumber(step.label),
            kind: 'step',
            stepIndex: idx,
          });
        }
      }
    }

    if (showTakeaway) {
      list.push({ id: 'wb-sec-takeaway', label: 'Takeaway', kind: 'section' });
      if (item.pitfall) {
        list.push({ id: 'wb-sec-pitfall', label: 'Watch Out', kind: 'section' });
      }
      if (item.quickCheck) {
        list.push({ id: 'wb-sec-check', label: 'Quick Check', kind: 'section' });
      }
      if (hasNeighborhood) {
        list.push({ id: 'wb-sec-map', label: 'Proof Map', kind: 'section' });
      }
    }

    return list;
  }, [
    hasInteractiveBridge,
    item.kind,
    item.toyExample,
    item.pitfall,
    item.quickCheck,
    practiceMode,
    keyIdeaVisible,
    solutionRevealed,
    showPreRevealHintBox,
    showPracticeHintOnly,
    showSteps,
    visibleStepCount,
    steps,
    showTakeaway,
    hasNeighborhood,
  ]);
  const handleJumpOutlineSection = useCallback(
    (id: string) => {
      if (typeof window === 'undefined') return;
      const container = containerRef.current;
      if (!container) return;

      let targetNode: HTMLElement | null = null;
      if (id.startsWith('wb-sec-step-')) {
        const idx = Number.parseInt(id.slice('wb-sec-step-'.length), 10);
        if (!Number.isNaN(idx)) {
          targetNode = stepRefs.current[idx] ?? null;
          if (idx !== activeStepIdx) {
            skipNextAutoStepScrollRef.current = true;
            onSelectStep(idx);
          }
        }
      } else {
        targetNode = sectionRefs.current[id] ?? null;
      }

      if (!targetNode) return;
      const containerRect = container.getBoundingClientRect();
      const targetRect = targetNode.getBoundingClientRect();
      const scrollPadTop = parseFloat(window.getComputedStyle(container).scrollPaddingTop) || 88;
      const top = Math.max(0, container.scrollTop + (targetRect.top - containerRect.top) - scrollPadTop);
      const reducedMotion =
        document.documentElement.dataset.reducedMotion === 'true' ||
        window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;

      container.scrollTo({
        top,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [activeStepIdx, onSelectStep]
  );
  const outlineResetKey = `${contentId}/${altSolIdx}`;
  const activeConfidence: ConfidenceLevel | null =
    sessionConfidence ?? effectiveSummary?.latestConfidence ?? null;
  const effectiveLoggedOutcome = loggedAttemptOutcome ?? loggedOutcome;
  const attemptAlreadyLogged = Boolean(
    hasAttemptFinalized || effectiveLoggedOutcome !== null
  );

  const handleSolvedIndependent = () => {
    setLoggedOutcome(keyIdeaVisible ? 'solved_with_hints' : 'solved_independent');
    if (onSolvedIndependently) {
      onSolvedIndependently();
    } else {
      onRecordPracticeAttempt?.('solved_independent');
      onRevealAll();
    }
  };

  const handleAttemptCheckin = (outcome: PracticeAttemptOutcome) => {
    if (attemptAlreadyLogged) return;
    setLoggedOutcome(outcome);
    onRecordPracticeAttempt?.(outcome, sessionConfidence ?? undefined);
  };

  const handleConfidenceSelect = (level: ConfidenceLevel) => {
    setSessionConfidence(level);
    onRecordConfidence?.(level);
  };

  return (
    <>
      {!splitMode && (
        <div
          aria-hidden="true"
          className={`algebraic-top-scrim ${hasModeToggle ? 'has-mode-toggle' : ''}`}
        />
      )}
      <section
        ref={containerRef}
        id="algebraicWhiteboard"
        style={splitPaneStyle}
        className={`algebraic-viewport ${splitMode ? 'split-pane' : ''} ${hasModeToggle ? 'has-mode-toggle' : ''} ${hasInteractiveBridge ? 'has-interactive-bridge' : ''} ${isMiddlePanning ? 'cursor-grabbing select-none' : ''}`}
        aria-label={`${item.badge} Algebraic Proof Whiteboard`}
        onMouseDown={handleMiddleMouseDown}
        onAuxClick={(e) => {
          if (e.button === 1) e.preventDefault();
        }}
        onPointerDown={handleMiddlePointerDown}
        onPointerMove={handleMiddlePointerMove}
        onPointerUp={handleMiddlePointerUp}
        onPointerCancel={handleMiddlePointerUp}
      >
      <div className="space-y-4 sm:space-y-5 pb-6">
        {/* Completed Guided Session Summary Card */}
        {completedSessionSummary && (
          <div
            data-testid="guided-session-summary"
            className="sketch-card px-4 py-3.5 space-y-3 border-[var(--green)]/40 bg-[var(--green-soft)]/18"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wide text-[var(--green)]">
                  <CheckCircle2 size={14} />
                  <span>Session Complete · {completedSessionSummary.state.title}</span>
                </div>
                <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 text-[12px] text-[var(--muted)] tabular-nums">
                  <span className="font-semibold text-[var(--ink)]">
                    {completedSessionSummary.metrics.completedCount}/
                    {completedSessionSummary.metrics.totalCount} completed
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {completedSessionSummary.metrics.solvedIndependentCount} solved on your own
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{completedSessionSummary.metrics.skippedCount} skipped</span>
                </div>
              </div>
              <div className="flex items-center flex-wrap gap-1.5 shrink-0">
                <button
                  type="button"
                  id="restartGuidedSessionBtn"
                  onClick={() =>
                    completedSessionSummary.onRestart(completedSessionSummary.state.preset)
                  }
                  className={`tool-btn active ${FOCUS_RING_CLASS}`}
                >
                  <RotateCcw size={13} />
                  <span>Run Another Session</span>
                </button>
                <button
                  type="button"
                  id="dismissSessionSummaryBtn"
                  onClick={completedSessionSummary.onDismiss}
                  className={`tool-btn border border-[var(--chip-border)] ${FOCUS_RING_CLASS}`}
                >
                  <span>Dismiss</span>
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              {completedSessionSummary.state.items.map((entry, idx) => {
                const statusMeta = getCompletedEntryStatusMeta(entry);
                return (
                  <button
                    key={entry.contentId}
                    type="button"
                    onClick={() => completedSessionSummary.onNavigateItem(entry.item)}
                    className={`w-full text-left px-3 py-2 rounded-xl border border-[var(--chip-border)] bg-[var(--bg)] hover:border-[var(--accent)] transition cursor-pointer flex items-center justify-between gap-2 flex-wrap ${FOCUS_RING_CLASS}`}
                  >
                    <div className="min-w-0 flex-1 flex items-center gap-2 flex-wrap">
                      <span className="text-[10.5px] font-bold text-[var(--muted)] tabular-nums shrink-0">
                        {idx + 1}.
                      </span>
                      <span className="text-[11px] font-bold text-[var(--accent)] shrink-0">
                        {entry.item.badge}
                      </span>
                      <span className="text-[13px] sm:text-[12px] font-semibold text-[var(--ink)] line-clamp-2 sm:truncate">
                        {entry.item.title}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 inline-flex items-center px-2 py-0.5 rounded-md border text-[10px] font-semibold leading-none ${statusMeta.pillClass}`}
                    >
                      {statusMeta.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Header Strip */}
        <div className="sketch-card px-4 sm:px-5 py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5">
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-x-2 gap-y-1 flex-wrap">
              <span className="proof-badge">{item.badge}</span>
              <span className="text-[12px] font-medium text-[var(--muted)] leading-snug">
                Ch.{item.chapter} · {kindLabel}
                {item.source ? ` · ${item.source}` : ''}
              </span>
            </div>

            <h2 className="hand-heading text-[26px] sm:text-[30px] font-bold text-[var(--ink)] leading-snug sm:leading-tight m-0">
              {item.title}
            </h2>

            {hasHeaderStatusRow && (
              <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                {item.isPyq && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-bold leading-none bg-[var(--red)]/10 text-[var(--red)] border border-[var(--red)]/30">
                    <Award size={11} />
                    PYQ
                  </span>
                )}
                {showEssential && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-semibold leading-none bg-[var(--gold-soft)]/75 text-[var(--gold)] border border-[var(--gold)]/28">
                    <Star size={10} fill="currentColor" />
                    Essential
                  </span>
                )}
                {showLowProb && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-semibold leading-none bg-[var(--violet)]/10 text-[var(--violet)] border border-[var(--violet)]/25">
                    Bonus Deep Proof
                  </span>
                )}
                {hasMasteryPill && currentMastery && currentMasteryDisplay && (
                  <span
                    data-testid="whiteboard-mastery-pill"
                    title={currentMastery.reasons.join(' · ')}
                    className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[10.5px] leading-none tabular-nums ${MASTERY_BADGE_TONE_CLASSES[currentMasteryDisplay.tone]}`}
                  >
                    {currentMasteryDisplay.label}
                  </span>
                )}
                {hasSessionPhasePill && sessionView && (
                  <span
                    data-testid="whiteboard-session-phase"
                    className="inline-flex items-center px-2 py-0.5 rounded-md border text-[10.5px] font-semibold leading-none tabular-nums bg-[var(--accent-soft)]/70 text-[var(--accent)] border-[var(--accent-border)]/75"
                  >
                    {sessionView.phaseStep}/{sessionView.phaseTotal} · {sessionView.phaseLabel}
                  </span>
                )}
                {item.bookFigure && (
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[var(--muted)] pl-0.5">
                    <BookOpen size={12} />
                    <span>{item.bookFigure}</span>
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            {hasNeighborhood && showTakeaway && (
              <button
                type="button"
                id="jumpToDepsBtn"
                onClick={() =>
                  depGraphWrapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="tool-btn shrink-0 border border-[var(--island-border)] tabular-nums text-[var(--muted)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                title={mapJumpButton.title}
              >
                <GitBranch size={13} className="text-[var(--accent)]" />
                <span>{mapJumpButton.label}</span>
              </button>
            )}

            {/* Practice Mode Toggle (H hotkey) */}
            <button
              type="button"
              id="practiceToggleBtn"
              onClick={onTogglePracticeMode}
              className={`tool-btn shrink-0 border border-[var(--island-border)] ${FOCUS_RING_CLASS} ${practiceMode ? 'active' : 'text-[var(--muted)] hover:text-[var(--ink)]'}`}
              title="Toggle Practice Mode: hides solution until revealed (H)"
              aria-pressed={practiceMode}
            >
              {practiceMode ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{practiceMode ? 'Practicing' : 'Practice'}</span>
            </button>
          </div>
        </div>

        {/* Active Guided Session Runner Bar */}
        {guidedSessionBar && (() => {
          const totalCount = guidedSessionBar.metrics.totalCount;
          const stepNumber =
            totalCount > 0 ? Math.min(guidedSessionBar.activeIndex + 1, totalCount) : 0;
          const currentEntry = guidedSessionBar.items[guidedSessionBar.activeIndex] ?? null;
          const hidePreRevealSpoilers = practiceMode && !solutionRevealed;
          const showSessionReason = !practiceMode || showTakeaway;

          return (
            <div
              data-testid="whiteboard-session-queue"
              className="sketch-card px-4 py-3 space-y-2.5 border-[var(--accent-border)] bg-[var(--accent-soft)]/25"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11.5px] font-bold uppercase tracking-wide text-[var(--accent)]">
                      {guidedSessionBar.title}
                    </span>
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded-md border border-[var(--chip-border)] bg-[var(--bg)] text-[10.5px] font-bold text-[var(--ink)] tabular-nums leading-none">
                      {stepNumber}/{totalCount}
                    </span>
                    {currentEntry && (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[10px] font-bold text-[var(--accent)] leading-none">
                        {currentEntry.roleLabel}
                      </span>
                    )}
                  </div>
                  {currentEntry && showSessionReason && (
                    <div className="text-[12px] text-[var(--muted)] leading-snug">
                      {currentEntry.reason}
                    </div>
                  )}
                </div>

                <div className="flex items-center flex-wrap gap-1.5 shrink-0">
                  <button
                    type="button"
                    id="wbSessionNextBtn"
                    disabled={guidedSessionBar.isNavigating}
                    onClick={guidedSessionBar.onAdvance}
                    className={`tool-btn active ${FOCUS_RING_CLASS}`}
                  >
                    <span>
                      {guidedSessionBar.isNavigating ? 'Opening…'
                        : guidedSessionBar.needsResume ? 'Resume Session'
                        : guidedSessionBar.metrics.remainingCount <= 1
                        ? 'Finish Session'
                        : 'Complete & Next'}
                    </span>
                    <ArrowRight size={13} />
                  </button>
                  <button
                    type="button"
                    id="wbSessionSkipBtn"
                    disabled={guidedSessionBar.isNavigating || guidedSessionBar.needsResume}
                    onClick={guidedSessionBar.onSkip}
                    className={`tool-btn border border-[var(--chip-border)] ${FOCUS_RING_CLASS}`}
                  >
                    <span>Skip</span>
                  </button>
                  <button
                    type="button"
                    id="wbSessionEndBtn"
                    onClick={guidedSessionBar.onEnd}
                    className={`tool-btn border border-[var(--chip-border)] text-[var(--muted)] hover:text-[var(--ink)] ${FOCUS_RING_CLASS}`}
                  >
                    <span>End</span>
                  </button>
                </div>
              </div>

              {guidedSessionBar.items.length > 0 && (
                <div
                  className="flex items-center flex-wrap gap-1.5"
                  role="group"
                  aria-label="Guided session queue"
                >
                  {guidedSessionBar.items.map((entry, idx) => {
                    const isCurrent = idx === guidedSessionBar.activeIndex;
                    const isCompleted = entry.status === 'completed';
                    const isSkipped = entry.status === 'skipped';
                    const isUpcoming =
                      idx > guidedSessionBar.activeIndex && entry.status === 'pending';
                    const hideUpcomingIdentity =
                      isUpcoming &&
                      (hidePreRevealSpoilers ||
                        entry.item.kind === 'L1' ||
                        entry.item.kind === 'L2' ||
                        entry.item.kind === 'L3');
                    const pillLabel = hideUpcomingIdentity
                      ? `${idx + 1} · ${entry.roleLabel}`
                      : `${idx + 1}. ${entry.item.badge}`;
                    const pillTitle = hideUpcomingIdentity
                      ? `Jump to queue item ${idx + 1} (${entry.roleLabel})`
                      : `Jump to ${entry.item.badge} (${entry.roleLabel})`;

                    let pillTone =
                      'bg-[var(--bg)] border-[var(--chip-border)] text-[var(--ink)] hover:border-[var(--accent)]';
                    if (isCurrent) {
                      pillTone = 'bg-[var(--accent)] border-[var(--accent)] text-white font-bold';
                    } else if (isCompleted) {
                      pillTone =
                        'bg-[var(--green-soft)] border-[var(--green)]/40 text-[var(--green)] font-semibold';
                    } else if (isSkipped) {
                      pillTone =
                        'bg-[var(--chip-bg)] border-[var(--chip-border)] text-[var(--muted)] opacity-75';
                    }

                    return (
                      <button
                        key={entry.contentId}
                        type="button"
                        aria-current={isCurrent ? 'step' : undefined}
                        disabled={guidedSessionBar.isNavigating}
                        onClick={() => guidedSessionBar.onJumpIndex(idx)}
                        title={pillTitle}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] transition cursor-pointer tabular-nums ${FOCUS_RING_CLASS} ${pillTone}`}
                      >
                        {isCompleted && !isCurrent && <CheckCircle2 size={11} />}
                        <span>{pillLabel}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })()}

        {/* Single Compact Prerequisite Row (deduplicated: shows readiness strip when prereqs need review, otherwise quiet Builds On links) */}
        {!showPrereqAlertBanner &&
          isConceptItem &&
          neighborhood.dependsOn.length > 0 &&
          (!practiceMode || showTakeaway) && (
            <div
              id="learnFirstStrip"
              className="px-1 flex items-center gap-x-2 gap-y-1 flex-wrap text-[12px] text-[var(--muted)]"
            >
              <span className="font-semibold uppercase tracking-wide text-[10.5px] text-[var(--muted)]">
                Builds on:
              </span>
              {neighborhood.dependsOn.slice(0, 4).map((dep, idx) => (
                <span key={dep.key} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <button
                    type="button"
                    onClick={() => onNavigateRef(dep.item)}
                    className={`font-medium text-[var(--ink)]/85 underline decoration-[var(--island-border)] underline-offset-2 hover:text-[var(--accent)] hover:decoration-[var(--accent)] transition cursor-pointer text-left ${FOCUS_RING_CLASS}`}
                    title={`${dep.item.badge}: ${dep.item.title}`}
                  >
                    {dep.item.badge}
                  </button>
                </span>
              ))}
              {neighborhood.dependsOn.length > 4 && (
                <button
                  type="button"
                  onClick={() =>
                    depGraphWrapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className={`text-[11.5px] font-medium text-[var(--accent)] hover:underline cursor-pointer ${FOCUS_RING_CLASS}`}
                >
                  +{neighborhood.dependsOn.length - 4} more
                </button>
              )}
            </div>
          )}

        {/* Prerequisite Readiness Strip (compact single-row, spoiler-safe: hidden before Practice Mode reveal) */}
        {showPrereqAlertBanner && readiness && (
          <div
            id="prereqAlertBanner"
            data-testid="prereq-readiness-banner"
            className="px-3.5 py-2 rounded-xl border border-[var(--gold)]/32 bg-[var(--gold-soft)]/22 flex items-center justify-between gap-2 flex-wrap text-[12px]"
          >
            <div className="flex items-center gap-2 flex-wrap min-w-0">
              {readinessDisplay && (
                <span
                  className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] leading-none tabular-nums ${MASTERY_BADGE_TONE_CLASSES[readinessDisplay.tone]}`}
                >
                  {readinessDisplay.label}
                </span>
              )}
              <span className="text-[var(--muted)]">
                {readiness.weakestFirst.some((d) => !d.isDirect)
                  ? 'Foundation chain:'
                  : 'Review first:'}
              </span>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap shrink-0">
              {readiness.weakestFirst.slice(0, 3).map((diag, idx) => (
                <button
                  key={diag.contentId}
                  type="button"
                  onClick={() => onNavigateRef(diag.item)}
                  title={`${diag.item.badge}: ${diag.item.title} (${diag.blockingReason})`}
                  className={`px-2 py-0.5 rounded-lg text-[11.5px] border bg-[var(--bg)]/80 hover:border-[var(--accent)] transition cursor-pointer tabular-nums ${
                    idx === 0
                      ? 'border-[var(--gold)]/55 font-semibold text-[var(--ink)]'
                      : 'border-[var(--chip-border)] text-[var(--muted)] hover:text-[var(--ink)]'
                  } ${FOCUS_RING_CLASS}`}
                >
                  Ch.{diag.item.chapter} · {diag.item.badge}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Bridge / Principle Board (replaces the standard prose wall) */}
        {hasInteractiveBridge ? (
          <div
            ref={(el) => {
              sectionRefs.current['wb-sec-flowchart'] = el;
            }}
            data-outline-section="wb-sec-flowchart"
          >
            {item.interactiveBridge === 'wop-principle-board' ? (
              <WopPrincipleBoard />
            ) : item.interactiveBridge === 'induction-principle-board' ? (
              <InductionPrincipleBoard />
            ) : item.interactiveBridge === 'infinite-descent-board' ? (
              <InfiniteDescentBoard />
            ) : item.interactiveBridge === 'division-algorithm-board' ? (
              <DivisionAlgorithmBoard />
            ) : item.interactiveBridge === 'euclid-division-algorithm-board' ? (
              <EuclidDivisionAlgorithmBoard />
            ) : item.interactiveBridge === 'concept-whiteboard' && conceptBoardSpec ? (
              <ConceptWhiteboardBoard
                boardId={contentId}
                spec={conceptBoardSpec}
                formalStatement={item.statement}
              />
            ) : (
              <InductionWopDescentFlowchart
                activeStepIdx={activeStepIdx}
                onSelectStep={onSelectStep}
                onNavigateRef={onNavigateRef}
              />
            )}
          </div>
        ) : (
          <>
        {/* Statement / Problem Box */}
        <div
          ref={(el) => {
            sectionRefs.current['wb-sec-statement'] = el;
          }}
          data-outline-section="wb-sec-statement"
          className="sketch-card sketch-statement px-4 sm:px-5 py-4 sm:py-4.5"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)] mb-2">
            {item.kind === 'Bridge'
              ? 'Foundation Bridge · Intuition & Setup'
              : item.kind === 'Def'
                ? 'Definition'
                : item.kind === 'Thm' || item.kind === 'Lem'
                  ? 'Theorem Statement'
                  : 'Problem Statement'}
          </div>
          <StructuredMathText
            text={item.statement}
            className="text-[15.5px] sm:text-[16px] leading-[1.78] text-[var(--ink)]"
            variant="statement"
            tone="accent"
          />
          {item.statementDiagram && <StatementDiagram kind={item.statementDiagram} />}
        </div>

        {/* Calm Editorial Strategy Lead (normal reading mode only; strictly hidden in Practice Mode) */}
        {showEditorialLead && (
          <div
            data-testid="editorial-strategy-lead"
            className="px-1 sm:px-1.5 pt-1 pb-0.5 space-y-1.5"
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.11em] text-[var(--muted)]">
              The idea
            </div>
            <div className="pl-3.5 border-l-2 border-[var(--accent)]/45 text-[15px] sm:text-[15.5px] leading-[1.76] text-[var(--ink)]/92">
              <StructuredMathText
                text={item.keyIdea}
                variant="compact"
                tone="accent"
                parseOptions={CALLOUT_PARSE_OPTIONS}
              />
            </div>
          </div>
        )}

        {/* Practice Mode Gate (when hiding solution) */}
        {practiceMode && !solutionRevealed && (
          <div className="sketch-card px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-dashed border-[var(--accent-border)]">
            <div className="text-[12.5px] text-[var(--muted)] leading-snug">
              <strong className="text-[var(--ink)]">Practice Mode active.</strong> Try sketching
              the proof on the board (Pen{' '}
              <kbd className="px-1 py-0.5 rounded bg-[var(--btn-hover)] border border-[var(--chip-border)] text-[10.5px] font-bold text-[var(--ink)]">
                3
              </kbd>{' '}
              / Highlight{' '}
              <kbd className="px-1 py-0.5 rounded bg-[var(--btn-hover)] border border-[var(--chip-border)] text-[10.5px] font-bold text-[var(--ink)]">
                2
              </kbd>
              ) before revealing hints or steps.
            </div>
            <div className="flex items-center gap-2 flex-wrap shrink-0">
              <button
                type="button"
                id="solvedIndependentBtn"
                onClick={handleSolvedIndependent}
                className={`tool-btn border border-[var(--green)]/45 text-[var(--green)] bg-[var(--green-soft)] hover:bg-[var(--green)]/20 font-semibold ${FOCUS_RING_CLASS}`}
                title="Mark solved on your own and reveal the derivation to verify your proof"
              >
                <CheckCircle2 size={14} />
                <span>I solved it</span>
              </button>
              {!keyIdeaVisible && (
                <button
                  type="button"
                  id="revealKeyIdeaBtn"
                  onClick={onShowKeyIdea}
                  title={
                    item.hint
                      ? 'Reveal a spoiler-free hint without showing the answer or full strategy'
                      : 'Reveal the core idea before stepping through the solution'
                  }
                  className="tool-btn border border-[var(--blue)]/40 text-[var(--blue)] bg-[var(--blue)]/10 hover:bg-[var(--blue)]/15 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                >
                  <Lightbulb size={14} />
                  <span>{item.hint ? 'Hint' : 'Key Idea'}</span>
                </button>
              )}
              <button
                type="button"
                id="stepForwardPracticeBtn"
                onClick={onStartStepping}
                className="tool-btn active focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
              >
                <ArrowRight size={14} />
                <span>Step 1</span>
              </button>
              <button
                type="button"
                id="revealAllBtn"
                onClick={onRevealAll}
                className="tool-btn border border-[var(--chip-border)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
              >
                <Eye size={14} />
                <span>Reveal All</span>
              </button>
            </div>
          </div>
        )}

        {/* Pre-Reveal Practice Mode Hint (never rendered in normal reading or post-reveal view) */}
        {showPreRevealHintBox && (
          <div
            ref={(el) => {
              sectionRefs.current['wb-sec-idea'] = el;
            }}
            data-outline-section="wb-sec-idea"
            data-testid="practice-hint-callout"
            className="marker-wash-blue px-4 sm:px-5 py-4 space-y-2.5"
          >
            <div className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-[var(--blue)]">
              <Lightbulb size={14} />
              <span>Hint</span>
            </div>
            <StructuredMathText
              text={showPracticeHintOnly ? item.hint! : item.keyIdea}
              className="text-[15px] leading-[1.75] text-[var(--ink)]"
              variant="compact"
              tone="blue"
              parseOptions={CALLOUT_PARSE_OPTIONS}
            />
            <p className="text-[12px] text-[var(--muted)] leading-snug pt-0.5 m-0">
              Try working from this nudge first. Open Step 1 or Reveal All above when you are ready for the full proof.
            </p>
          </div>
        )}

        {/* Small Concrete Example (compact collapsible warm-up on Worked Examples so Step 1 stays immediate) */}
        {(!practiceMode || solutionRevealed) && item.toyExample && (() => {
          const isCollapsibleWarmUp = item.kind === 'WE';
          const isExpanded = !isCollapsibleWarmUp || warmUpOpen;
          return (
            <div
              ref={(el) => {
                sectionRefs.current['wb-sec-example'] = el;
              }}
              data-outline-section="wb-sec-example"
              id="toyExampleCard"
              className={`sketch-card px-4 sm:px-5 ${isExpanded ? 'py-4 space-y-3' : 'py-2.5'}`}
            >
              {isCollapsibleWarmUp ? (
                <button
                  type="button"
                  aria-expanded={warmUpOpen}
                  onClick={() => setWarmUpOpen((prev) => !prev)}
                  className={`w-full flex items-center justify-between gap-2 text-left cursor-pointer ${FOCUS_RING_CLASS}`}
                >
                  <span className="flex items-center flex-wrap gap-x-2 gap-y-1 min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--green)] shrink-0">
                      <Compass size={13} />
                      <span>Warm-Up Example</span>
                    </span>
                    <span className="text-[var(--muted)]/60 select-none" aria-hidden="true">·</span>
                    <span className="text-[13.5px] font-medium text-[var(--ink)]/88 leading-snug">
                      <MathText text={item.toyExample.title} disableLinks />
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[var(--muted)] shrink-0">
                    <span>{warmUpOpen ? 'Hide' : 'Show'}</span>
                    {warmUpOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  </span>
                </button>
              ) : (
                <div className="flex items-center flex-wrap gap-x-2 gap-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-[var(--green)] shrink-0">
                    <Compass size={14} />
                    <span>Small Example</span>
                  </span>
                  <span className="text-[var(--muted)]/60 select-none" aria-hidden="true">·</span>
                  <span className="text-[13.5px] font-semibold text-[var(--ink)]/92 leading-snug">
                    <MathText text={item.toyExample.title} disableLinks />
                  </span>
                </div>
              )}
              {isExpanded && (
                <>
                  <div className="text-[14.5px] sm:text-[15px] leading-[1.75] text-[var(--ink)]/92">
                    <MathText text={item.toyExample.setup} />
                  </div>
                  {item.toyExample.math.length > 0 && (
                    <div className="math-scroll-box px-3.5 sm:px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--island-border)] space-y-2 overflow-x-auto">
                      {item.toyExample.math.map((latex, mIdx) => (
                        <MathBlock key={mIdx} latex={latex} />
                      ))}
                    </div>
                  )}
                  <div className="text-[14.5px] sm:text-[15px] leading-[1.75] text-[var(--ink)] pt-0.5">
                    <span className="font-semibold text-[var(--green)]">What this shows: </span>
                    <MathText text={item.toyExample.result} />
                  </div>
                </>
              )}
            </div>
          );
        })()}

        {/* Alt Solution Switcher Tabs */}
        {showSteps && hasAltSolutions && (
          <div className="flex items-center gap-2 flex-wrap" role="tablist" aria-label="Solution method">
            <button
              type="button"
              role="tab"
              aria-selected={altSolIdx === 0}
              onClick={() => onSelectAltSol(0)}
              className={`step-pill ${FOCUS_RING_CLASS} ${altSolIdx === 0 ? 'active' : ''}`}
            >
              Main Solution ({item.steps.length} steps)
            </button>
            {(item.altSolutions ?? []).map((alt, i) => (
              <button
                key={alt.title}
                type="button"
                role="tab"
                aria-selected={altSolIdx === i + 1}
                onClick={() => onSelectAltSol(i + 1)}
                className={`step-pill ${FOCUS_RING_CLASS} ${altSolIdx === i + 1 ? 'active' : ''}`}
              >
                <Sparkles size={11} />
                <span>{alt.title}</span>
              </button>
            ))}
          </div>
        )}

        {/* Alt Solution Summary (if active) */}
        {showSteps && altSolIdx > 0 && item.altSolutions?.[altSolIdx - 1]?.summary && (
          <div className="px-3.5 py-2 rounded-xl text-[12.5px] text-[var(--muted)] bg-[var(--chip-bg)] border border-[var(--chip-border)]">
            <MathText text={item.altSolutions[altSolIdx - 1].summary!} />
          </div>
        )}

        {/* Step-by-Step Algebraic Derivation Cards */}
        {showSteps && (
          <div
            ref={(el) => {
              sectionRefs.current['wb-sec-steps'] = el;
            }}
            data-outline-section="wb-sec-steps"
            className="space-y-3.5"
          >
            {hasLiveHoverSync && (
              <div
                data-testid="split-hover-sync-cue"
                className="text-[11.5px] text-[var(--muted)] flex items-center gap-1.5 px-1"
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[var(--blue)] shrink-0 shadow-[0_0_0_3px_color-mix(in_srgb,var(--blue)_22%,transparent)]"
                />
                <span>Hover any step to spotlight its matching part on the canvas</span>
              </div>
            )}

            <div className="relative">
              {visibleSteps.map((step, idx) => {
                const isActive = idx === activeStepIdx;
                const isCompleted = idx < activeStepIdx;
                const isSpotlight = Boolean(hoverTag && step.tag && hoverTag === step.tag);
                const canHoverSync = Boolean(splitMode && onHoverTag && step.tag);
                const showStepNumbers = steps.length > 1;
                const showStepTimeline = !splitMode && showStepNumbers;
                const hasUpperConnector = idx > 0;
                const hasLowerConnector = idx < visibleStepCount - 1;
                const badgeToneClass = isActive
                  ? 'bg-[var(--accent)] text-white shadow-[0_0_0_3px_var(--accent-soft)]'
                  : isCompleted
                    ? 'bg-[color-mix(in_srgb,var(--accent)_16%,var(--bg))] text-[var(--accent)] border border-[var(--accent)]/60'
                    : 'bg-[var(--prose-card-bg,var(--bg))] text-[var(--muted)] border border-[var(--chip-border)]';

                const hasLines = Boolean(step.lines && step.lines.length > 0);
                const showClosingNote = shouldShowStepNote(step);
                const stepHeading = showStepNumbers
                  ? stripLeadingStepNumber(step.label)
                  : step.label;

                return (
                  <div
                    key={`${step.label}-${idx}`}
                    className={`relative pb-4 last:pb-0 ${showStepTimeline ? 'pl-0 sm:pl-9' : ''}`}
                  >
                    {showStepTimeline && (
                      <>
                        {hasUpperConnector && (
                          <span
                            aria-hidden="true"
                            className={`hidden sm:block absolute left-[11px] top-0 h-[18px] w-[2px] transition-colors duration-200 ${
                              idx <= activeStepIdx
                                ? 'bg-[var(--accent)]'
                                : 'bg-[var(--island-border)]'
                            }`}
                          />
                        )}
                        {hasLowerConnector && (
                          <span
                            aria-hidden="true"
                            className={`hidden sm:block absolute left-[11px] top-[42px] bottom-0 w-[2px] transition-colors duration-200 ${
                              idx < activeStepIdx
                                ? 'bg-[var(--accent)]'
                                : 'bg-[var(--island-border)]'
                            }`}
                          />
                        )}
                        <span
                          aria-hidden="true"
                          onClick={() => onSelectStep(idx)}
                          className={`hidden sm:inline-flex items-center justify-center absolute left-0 top-[18px] z-[1] w-6 h-6 rounded-full text-[11.5px] font-bold tabular-nums cursor-pointer transition-colors duration-150 ${badgeToneClass}`}
                        >
                          {idx + 1}
                        </span>
                      </>
                    )}

                    <div
                      ref={(el) => {
                        stepRefs.current[idx] = el;
                      }}
                      data-outline-section={`wb-sec-step-${idx}`}
                      onClick={() => onSelectStep(idx)}
                      onMouseEnter={canHoverSync ? () => onHoverTag?.(step.tag!) : undefined}
                      onMouseLeave={canHoverSync ? () => onHoverTag?.(null) : undefined}
                      className={`sketch-step-card px-4 sm:px-6 py-4 sm:py-5 cursor-pointer ${
                        isActive ? 'is-active' : ''
                      } ${step.isKeyManipulation ? 'is-key' : ''} ${
                        isSpotlight ? 'is-spotlight' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
                        <span className="text-[15.5px] sm:text-[16px] font-semibold tracking-[-0.012em] text-[var(--ink)] flex items-center gap-2.5 leading-snug">
                          {showStepNumbers && (
                            <span
                              className={`${
                                splitMode ? 'inline-flex' : 'inline-flex sm:hidden'
                              } items-center justify-center w-6 h-6 rounded-full text-[11.5px] font-bold shrink-0 tabular-nums ${badgeToneClass}`}
                            >
                              {idx + 1}
                            </span>
                          )}
                          <span>{stepHeading}</span>
                        </span>
                        {(isSpotlight || step.isKeyManipulation) && (
                          <span className="inline-flex items-center gap-1.5 flex-wrap">
                            {isSpotlight && (
                              <span
                                data-testid="step-spotlight-badge"
                                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10.5px] font-semibold leading-none bg-[var(--blue)]/12 text-[var(--blue)] border border-[var(--blue)]/35 shrink-0"
                              >
                                <span
                                  aria-hidden="true"
                                  className="w-1.5 h-1.5 rounded-full bg-[var(--blue)] shadow-[0_0_6px_var(--blue)]"
                                />
                                <span>{splitMode ? 'Spotlighted on canvas' : 'Spotlighted'}</span>
                              </span>
                            )}
                            {step.isKeyManipulation && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[var(--gold-soft)] text-[var(--gold)] border border-[var(--gold)]/40">
                                <Star size={10} fill="currentColor" />
                                Key Step
                              </span>
                            )}
                          </span>
                        )}
                      </div>

                      {step.whyMove && (
                        <p className="m-0 mt-1 mb-3.5 text-[15px] leading-[1.74] text-[var(--ink)]/92">
                          <MathText text={step.whyMove} />
                        </p>
                      )}

                      {hasLines ? (
                        <div className="mt-2.5 space-y-4">
                          {step.lines!.map((line, lIdx) => (
                            <div
                              key={lIdx}
                              className={`space-y-1.5 ${
                                line.highlight
                                  ? 'pl-3.5 sm:pl-4 pr-3 py-2.5 border-l-[3px] border-l-[var(--accent)] bg-[var(--accent-soft)]/14 rounded-r-xl'
                                  : ''
                              }`}
                            >
                              <div className="math-scroll-box overflow-x-auto py-0.5">
                                <MathBlock latex={line.math} />
                              </div>
                              <p className="m-0 text-[14px] sm:text-[14.5px] leading-[1.68] text-[var(--ink)]/80">
                                <MathText text={line.reason} />
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        step.math &&
                        step.math.length > 0 && (
                          <div className="math-scroll-box my-3 px-3.5 sm:px-4 py-3 rounded-xl bg-[var(--bg)]/80 border border-[var(--island-border)]/65 space-y-2 overflow-x-auto">
                            {step.math.map((latex, mIdx) => (
                              <MathBlock key={mIdx} latex={latex} />
                            ))}
                          </div>
                        )
                      )}

                      {showClosingNote && (
                        <StructuredMathText
                          text={step.note}
                          className={
                            hasLines
                              ? 'mt-4 pt-3 border-t border-[var(--island-border)]/45 text-[14.5px] leading-[1.7] text-[var(--ink)]/84'
                              : 'mt-2 text-[15px] sm:text-[15.5px] leading-[1.78] text-[var(--ink)]/92'
                          }
                          variant="compact"
                          tone="accent"
                          parseOptions={CALLOUT_PARSE_OPTIONS}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Progressive step reveal footer when stepping inside Practice Mode */}
            {practiceMode && !revealAllSteps && activeStepIdx < steps.length - 1 && (
              <div className="flex items-center justify-between flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectStep(activeStepIdx + 1)}
                  className={`tool-btn active ${FOCUS_RING_CLASS}`}
                >
                  <ArrowRight size={14} />
                  <span>
                    Next Step ({activeStepIdx + 2}/{steps.length})
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onRevealAll}
                  className={`tool-btn border border-[var(--chip-border)] ${FOCUS_RING_CLASS}`}
                >
                  <Eye size={14} />
                  <span>Reveal Remaining Steps</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Unified Calm Closing Notes: Key Takeaway + Watch Out */}
        {showTakeaway && (
          <div className="sketch-card px-4 sm:px-5 py-4 space-y-4">
            <div
              ref={(el) => {
                sectionRefs.current['wb-sec-takeaway'] = el;
              }}
              data-outline-section="wb-sec-takeaway"
              className="pl-3.5 border-l-[3px] border-l-[var(--gold)] space-y-1"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
                <Star size={13} fill="currentColor" />
                <span>Key Takeaway</span>
              </div>
              <StructuredMathText
                text={item.takeaway}
                className="text-[14.5px] sm:text-[15px] leading-[1.74] text-[var(--ink)] font-medium"
                variant="compact"
                tone="gold"
                parseOptions={CALLOUT_PARSE_OPTIONS}
              />
            </div>

            {item.pitfall && (
              <div
                ref={(el) => {
                  sectionRefs.current['wb-sec-pitfall'] = el;
                }}
                data-outline-section="wb-sec-pitfall"
                className="pt-3.5 border-t border-[var(--island-border)]/70"
              >
                <div className="pl-3.5 border-l-[3px] border-l-[var(--red)]/85 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--red)]">
                    <AlertTriangle size={13} />
                    <span>Watch Out</span>
                  </div>
                  <StructuredMathText
                    text={item.pitfall}
                    className="text-[14.5px] sm:text-[15px] leading-[1.74] text-[var(--ink)]/90"
                    variant="compact"
                    tone="red"
                    parseOptions={CALLOUT_PARSE_OPTIONS}
                  />
                </div>
              </div>
            )}
          </div>
        )}
          </>
        )}

        {/* Quick Check */}
        {showTakeaway && item.quickCheck && (
          <div
            ref={(el) => {
              sectionRefs.current['wb-sec-check'] = el;
            }}
            data-outline-section="wb-sec-check"
            id="quickCheckCard"
            className="sketch-card px-4 sm:px-5 py-4 space-y-3.5"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wide text-[var(--accent)]">
                  <HelpCircle size={13} />
                  <span>Quick Check</span>
                </div>
                {effectiveSummary &&
                  effectiveSummary.quickCheckFirstAttempts > 0 &&
                  selectedCheckOption === null && (() => {
                    const firstTryCorrect = firstAnswerResult(effectiveSummary) === true;
                    return (
                      <span
                        id="quickCheckHistoryChip"
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-semibold border tabular-nums ${
                          firstTryCorrect
                            ? 'bg-[var(--green-soft)] text-[var(--green)] border-[var(--green)]/35'
                            : 'bg-[var(--chip-bg)] text-[var(--muted)] border-[var(--chip-border)]'
                        }`}
                      >
                        {firstTryCorrect
                          ? 'Correct on first try'
                          : 'Missed on first try'}
                      </span>
                    );
                  })()}
              </div>
              {selectedCheckOption !== null && (
                <button
                  type="button"
                  onClick={() => setSelectedCheckOption(null)}
                  className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                >
                  <RotateCcw size={12} />
                  <span>Try again</span>
                </button>
              )}
            </div>

            <div className="text-[15px] leading-[1.7] font-medium text-[var(--ink)]">
              <MathText text={item.quickCheck.question} />
            </div>

            <div className="space-y-2" role="group" aria-label="Understanding check choices">
              {item.quickCheck.options.map((optionText, optIdx) => {
                const answerIndex = item.quickCheck?.answerIndex ?? -1;
                const isSelected = selectedCheckOption === optIdx;
                const isAnswered = selectedCheckOption !== null;
                const isCorrectOption = optIdx === answerIndex;
                const letter = String.fromCharCode(65 + optIdx);

                let optionClass =
                  'bg-[var(--chip-bg)] border-[var(--chip-border)] text-[var(--ink)] hover:border-[var(--accent)]';
                if (isAnswered) {
                  if (isCorrectOption) {
                    optionClass =
                      'bg-[var(--green-soft)] border-[var(--green)] text-[var(--ink)]';
                  } else if (isSelected) {
                    optionClass =
                      'bg-[var(--red)]/10 border-[var(--red)]/60 text-[var(--ink)]';
                  } else {
                    optionClass =
                      'bg-[var(--chip-bg)] border-[var(--chip-border)] text-[var(--muted)] opacity-75';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedCheckOption(optIdx);
                      onRecordQuickCheck?.(optIdx, optIdx === answerIndex);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl border transition cursor-pointer flex items-start justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${optionClass}`}
                  >
                    <span className="flex items-start gap-2.5 min-w-0">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-md text-[11px] font-bold bg-[var(--bg)]/80 border border-[var(--island-border)] shrink-0 mt-0.5">
                        {letter}
                      </span>
                      <span className="text-[14.5px] leading-[1.62] min-w-0">
                        <MathText text={optionText} disableLinks />
                      </span>
                    </span>
                    {isAnswered && isCorrectOption && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--green)] shrink-0 mt-0.5">
                        <CheckCircle2 size={14} />
                        <span>{isSelected ? 'Correct' : 'Answer'}</span>
                      </span>
                    )}
                    {isAnswered && isSelected && !isCorrectOption && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--red)] shrink-0 mt-0.5">
                        <XCircle size={14} />
                        <span>Not quite</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {selectedCheckOption !== null && (
              <div
                id="quickCheckFeedback"
                className="pt-3 border-t border-[var(--island-border)] text-[14.5px] leading-[1.72] text-[var(--ink)] space-y-1.5"
              >
                <div
                  className={`inline-flex items-center gap-1.5 text-[12px] font-bold ${
                    selectedCheckOption === item.quickCheck.answerIndex
                      ? 'text-[var(--green)]'
                      : 'text-[var(--red)]'
                  }`}
                >
                  {selectedCheckOption === item.quickCheck.answerIndex ? (
                    <>
                      <CheckCircle2 size={14} />
                      <span>Spot on!</span>
                    </>
                  ) : (
                    <>
                      <XCircle size={14} />
                      <span>Good try, here is why:</span>
                    </>
                  )}
                </div>
                <div>
                  <MathText text={item.quickCheck.explanation} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Attempt & Confidence Check-in (strictly gated behind showTakeaway; omitted on interactive concept bridges and reader-exercise pages outside Practice Mode) */}
        {showTakeaway &&
          item.kind !== 'Ref' &&
          !hasInteractiveBridge &&
          (practiceMode || !isReaderExerciseItem) && (
          <div
            id="attemptCheckinStrip"
            className="sketch-card px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
          >
            <div className="flex items-center gap-2 flex-wrap">
              {practiceMode && !attemptAlreadyLogged ? (
                <>
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[var(--muted)]">
                    Attempt:
                  </span>
                  <button
                    type="button"
                    id="attemptSolvedHintsBtn"
                    onClick={() => handleAttemptCheckin('solved_with_hints')}
                    className={`tool-btn border border-[var(--gold)]/45 text-[var(--gold)] bg-[var(--gold-soft)] hover:bg-[var(--gold)]/20 ${FOCUS_RING_CLASS}`}
                  >
                    <Lightbulb size={13} />
                    <span>Solved with hints</span>
                  </button>
                  <button
                    type="button"
                    id="attemptNeededSolutionBtn"
                    onClick={() => handleAttemptCheckin('revealed_solution')}
                    className={`tool-btn border border-[var(--chip-border)] text-[var(--ink)] hover:border-[var(--accent)] ${FOCUS_RING_CLASS}`}
                  >
                    <Eye size={13} />
                    <span>Needed solution</span>
                  </button>
                </>
              ) : effectiveLoggedOutcome ? (
                <span
                  id="attemptLoggedChip"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11.5px] font-semibold bg-[var(--green-soft)] text-[var(--green)] border border-[var(--green)]/35 tabular-nums"
                >
                  <CheckCircle2 size={13} />
                  <span>Logged: {ATTEMPT_OUTCOME_LABELS[effectiveLoggedOutcome]}</span>
                </span>
              ) : hasAttemptFinalized ? (
                <span className="text-[11.5px] font-semibold text-[var(--muted)]">
                  Attempt recorded for this item
                </span>
              ) : (
                <span className="text-[11.5px] font-semibold text-[var(--muted)]">
                  Self-check: how solid does this proof feel?
                </span>
              )}
            </div>

            <div
              className="flex items-center gap-1.5 flex-wrap shrink-0"
              role="group"
              aria-label="Confidence check-in"
            >
              <span className="text-[11px] font-bold uppercase tracking-wide text-[var(--muted)] mr-0.5">
                Confidence:
              </span>
              {CONFIDENCE_OPTIONS.map((opt) => {
                const isSelected = activeConfidence === opt.level;
                return (
                  <button
                    key={opt.level}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleConfidenceSelect(opt.level)}
                    className={`px-2.5 py-1 rounded-lg border text-[11.5px] transition cursor-pointer tabular-nums focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${
                      isSelected
                        ? opt.activeClass
                        : 'bg-[var(--chip-bg)] border-[var(--chip-border)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Interactive Proof Map (hidden in Practice Mode until revealed) */}
        {hasNeighborhood && showTakeaway && (
          <div
            ref={(el) => {
              depGraphWrapRef.current = el;
              sectionRefs.current['wb-sec-map'] = el;
            }}
            data-outline-section="wb-sec-map"
            className="pt-1"
          >
            <ProofDependencyGraph
              item={item}
              onNavigate={onNavigateRef}
              compact={splitMode}
              masteryById={masteryById ?? undefined}
              readiness={readiness ?? undefined}
            />
          </div>
        )}

        {/* Continue Learning Strip */}
        {showTakeaway &&
          (nextRec.reviewPrerequisite || nextRec.nextInChapter || nextRec.recommendedPractice) && (
            <div
              id="continueLearningStrip"
              className="sketch-card px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wide text-[var(--muted)]">
                  Continue Learning
                </div>
                <div className="text-[12.5px] text-[var(--ink)]/90">
                  {nextRec.reviewPrerequisite
                    ? `Review Ch.${nextRec.reviewPrerequisite.chapter} ${nextRec.reviewPrerequisite.badge} to strengthen prerequisites, or keep advancing.`
                    : nextRec.practiceReason ||
                      `Keep momentum along Chapter ${item.chapter} or test the idea on a problem.`}
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap shrink-0">
                {nextRec.reviewPrerequisite && (
                  <button
                    type="button"
                    id="reviewPrereqBtn"
                    onClick={() => onNavigateRef(nextRec.reviewPrerequisite!)}
                    className={`tool-btn border border-[var(--gold)]/55 text-[var(--gold)] font-bold ${FOCUS_RING_CLASS}`}
                    title={`Review prerequisite: Ch.${nextRec.reviewPrerequisite.chapter} ${nextRec.reviewPrerequisite.badge}: ${nextRec.reviewPrerequisite.title}`}
                  >
                    <span>Prereq: {nextRec.reviewPrerequisite.badge}</span>
                  </button>
                )}
                {nextRec.recommendedPractice && (
                <button
                  type="button"
                  id="tryPracticeBtn"
                  onClick={() => onNavigateRef(nextRec.recommendedPractice!)}
                  className={`tool-btn border border-[var(--chip-border)] ${FOCUS_RING_CLASS}`}
                  title={`${nextRec.recommendedPractice.badge}: ${nextRec.recommendedPractice.title}`}
                >
                  <span>Practice: {nextRec.recommendedPractice.badge}</span>
                </button>
              )}
              {nextRec.nextInChapter && (
                <button
                  type="button"
                  id="nextInPathBtn"
                  onClick={() => onNavigateRef(nextRec.nextInChapter!)}
                  className={`tool-btn active max-w-full ${FOCUS_RING_CLASS}`}
                  title={`${nextRec.nextInChapter.badge}: ${nextRec.nextInChapter.title}`}
                >
                  <span className="truncate max-w-[min(240px,calc(100vw-88px))]">
                    Next: {nextRec.nextInChapter.badge} · {nextRec.nextInChapter.title}
                  </span>
                  <ArrowRight size={14} className="shrink-0" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>

    {!splitMode && !notesOpen && !focusMode && !hasInteractiveBridge && outlineSections.length > 0 && (
      <OutlineRailSync
        containerRef={containerRef}
        sectionRefs={sectionRefs}
        stepRefs={stepRefs}
        sections={outlineSections}
        resetKey={outlineResetKey}
        onJumpSection={handleJumpOutlineSection}
      />
    )}
    </>
  );
});
