import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CommandCenterTab } from '../components/Chapter12CommandCenter';
import type { WhiteboardCanvasHandle } from '../components/WhiteboardCanvas';
import {
  ALL_PROOF_ITEMS,
  CATALOG_INDEX_BY_CONTENT_ID,
  CHAPTER_METAS,
  LIVE_PROOF_ITEMS,
  isCommandCenterItem,
  resolveProofItem,
} from '../data/catalogIndex';
import { getContentId } from '../data/contentIdentity';
import { loadProof, prefetchProof, type ProofPosition } from '../data/loadProof';
import type { LiveViewMode, ProofItemData, ProofSummary } from '../data/types';
import { parseHash } from '../engine/math/routing';
import { isChunkLoadError, recoverFromChunkError } from '../lib/chunkRecovery';
import {
  canGoBackNav,
  canGoForwardNav,
  createNavHistory,
  goBackNavHistory,
  goForwardNavHistory,
  jumpToNavHistory,
  pushNavHistory,
  updateCurrentHistoryStep,
  type NavHistoryState,
} from '../engine/navHistory';

export type LoadedProof = Awaited<ReturnType<typeof loadProof>>;

export function shouldDefaultPracticeMode(item: ProofItemData): boolean {
  return (
    item.kind === 'WE' ||
    item.kind === 'L1' ||
    item.kind === 'L2' ||
    item.kind === 'L3'
  );
}

export function getCommandCenterInitialTab(item: ProofItemData): CommandCenterTab {
  if (item.id === 'isi-pyq-index' || item.id === 'cmi-pyq-index') return 'pyqs';
  if (item.id === 'study-roadmap') return 'sprint';
  if (item.id === 'exam-playbook') return 'triggers';
  return 'formulas';
}

interface UseProofNavigationOptions {
  initial: LoadedProof;
  orderedItems?: readonly ProofSummary[];
  learnerKey?: string;
  canvasRef: React.RefObject<WhiteboardCanvasHandle | null>;
  currentHashRef: React.RefObject<string>;
  currentStepRef: React.RefObject<number>;
  showToast: (msg: string) => void;
  onStopPlayback: () => void;
  onCloseDrawer: () => void;
  onProofCommitted: (target: LoadedProof) => void;
  onManualNavigation?: () => void;
  loadItem?: typeof loadProof;
}

export function useProofNavigation({
  initial,
  orderedItems = ALL_PROOF_ITEMS,
  learnerKey,
  canvasRef,
  currentHashRef,
  currentStepRef,
  showToast,
  onStopPlayback,
  onCloseDrawer,
  onProofCommitted,
  onManualNavigation,
  loadItem = loadProof,
}: UseProofNavigationOptions) {
  const [loaded, setLoaded] = useState<LoadedProof>(initial);
  const { item: activeItem, renderer: liveModule } = loaded;
  const [liveViewMode, setLiveViewMode] = useState<LiveViewMode>(initial.view);
  const [altSolIdx, setAltSolIdx] = useState<number>(initial.solution);
  const [activeChapterTab, setActiveChapterTab] = useState<number>(initial.item.chapter);

  const navigationRevision = useRef(0);
  const pendingNavigationRef = useRef(false);
  const ownerToken = useMemo(() => ({}), [learnerKey]);
  const ownerRef = useRef(ownerToken);
  const onManualNavigationRef = useRef(onManualNavigation);
  onManualNavigationRef.current = onManualNavigation;

  const mounted = useRef(false);
  useLayoutEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      navigationRevision.current++;
      pendingNavigationRef.current = false;
    };
  }, []);

  const [navHistory, setNavHistory] = useState<NavHistoryState>(() =>
    createNavHistory({
      chapter: initial.item.chapter,
      id: initial.item.id,
      badge: initial.item.badge,
      title: initial.item.title,
      stepIdx: initial.stepIdx,
      view: initial.view,
      solution: initial.solution,
    })
  );
  const navHistoryRef = useRef<NavHistoryState>(navHistory);
  navHistoryRef.current = navHistory;

  useLayoutEffect(() => {
    if (ownerRef.current === ownerToken) return;
    ownerRef.current = ownerToken;
    navigationRevision.current++;
    pendingNavigationRef.current = false;
    const history = createNavHistory({
      chapter: activeItem.chapter, id: activeItem.id, badge: activeItem.badge,
      title: activeItem.title, stepIdx: 0, view: liveViewMode, solution: altSolIdx,
    });
    navHistoryRef.current = history;
    setNavHistory(history);
    setActiveChapterTab(activeItem.chapter);
  }, [ownerToken, activeItem, liveViewMode, altSolIdx]);

  const isLiveItem = liveModule !== null;
  const isCommandCenter =
    isCommandCenterItem(activeItem) ||
    (activeItem.id === 'nt-roadmap-dag' && liveViewMode !== 'visual');
  const showGeometryCanvas = isLiveItem && liveViewMode !== 'algebraic';
  const showAlgebraicPane = !isCommandCenter && (!isLiveItem || liveViewMode !== 'visual');
  const isSplitMode = isLiveItem && liveViewMode === 'split';

  const activeItemRef = useRef(activeItem);
  activeItemRef.current = activeItem;
  const showGeometryCanvasRef = useRef(showGeometryCanvas);
  showGeometryCanvasRef.current = showGeometryCanvas;
  const onStopPlaybackRef = useRef(onStopPlayback);
  onStopPlaybackRef.current = onStopPlayback;
  const onCloseDrawerRef = useRef(onCloseDrawer);
  onCloseDrawerRef.current = onCloseDrawer;
  const onProofCommittedRef = useRef(onProofCommitted);
  onProofCommittedRef.current = onProofCommitted;

  const orderedIndexByContentId = useMemo(() => {
    if (orderedItems === ALL_PROOF_ITEMS) return CATALOG_INDEX_BY_CONTENT_ID;
    const map = new Map<string, number>();
    for (let i = 0; i < orderedItems.length; i++) {
      map.set(getContentId(orderedItems[i]), i);
    }
    return map;
  }, [orderedItems]);

  // Background idle prefetch of neighboring items so Prev/Next navigation is instant
  useEffect(() => {
    if (orderedItems.length === 0) return;
    const idx = orderedIndexByContentId.get(getContentId(activeItem)) ?? -1;
    if (idx < 0) return;
    const nextItem = orderedItems[(idx + 1) % orderedItems.length];
    const prevItem = orderedItems[(idx - 1 + orderedItems.length) % orderedItems.length];

    const run = () => {
      if (nextItem) prefetchProof(nextItem);
      if (prevItem) prefetchProof(prevItem);
    };

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(run, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(run, 350);
    return () => window.clearTimeout(timer);
  }, [activeItem.chapter, activeItem.id, orderedItems, orderedIndexByContentId]);

  const syncHistoryStep = useCallback(
    (clampedStepIdx: number, view: LiveViewMode, solution: number) => {
      setNavHistory((prev) => updateCurrentHistoryStep(prev, clampedStepIdx, view, solution));
    },
    []
  );

  const switchToItem = useCallback(
    async (
      entry: ProofSummary,
      nextStep = 0,
      opts?: ProofPosition & { history?: NavHistoryState; signal?: AbortSignal }
    ): Promise<boolean> => {
      const signal = opts?.signal;
      if (!mounted.current || ownerRef.current !== ownerToken || signal?.aborted) return false;
      // Manual navigation supersedes even a guided plan still loading its graph.
      if (!signal) onManualNavigationRef.current?.();
      const revision = ++navigationRevision.current;
      pendingNavigationRef.current = true;
      onStopPlaybackRef.current();

      const cancel = () => {
        if (revision !== navigationRevision.current) return;
        navigationRevision.current++;
        pendingNavigationRef.current = false;
      };
      signal?.addEventListener('abort', cancel, { once: true });
      let target: LoadedProof;
      try {
        target = await loadItem(entry, { ...opts, step: nextStep });
        if (target.item.chapter !== entry.chapter || target.item.id !== entry.id) {
          throw new Error('The requested proof did not load');
        }
      } catch (err) {
        if (revision === navigationRevision.current && isChunkLoadError(err)) {
          void recoverFromChunkError(false);
        }
        if (revision === navigationRevision.current) {
          pendingNavigationRef.current = false;
          window.history?.replaceState(null, '', currentHashRef.current);
          if (!signal) showToast(`Unable to load ${entry.badge}. Try again.`);
        }
        return false;
      } finally {
        signal?.removeEventListener('abort', cancel);
      }
      if (revision !== navigationRevision.current || signal?.aborted) return false;
      pendingNavigationRef.current = false;

      const { item: nextItem, renderer: nextLiveMod, stepIdx: clampedS } = target;
      const prevItem = activeItemRef.current;
      const isSameItem = nextItem.chapter === prevItem.chapter && nextItem.id === prevItem.id;
      const canSnap = showGeometryCanvasRef.current;
      if (!isSameItem && canSnap && nextLiveMod) {
        canvasRef.current?.snapshotForTransition(280);
      } else if (isSameItem && nextStep !== currentStepRef.current && canSnap) {
        canvasRef.current?.snapshotForTransition(200);
      }

      if (opts?.history) {
        navHistoryRef.current = opts.history;
        setNavHistory(opts.history);
      } else {
        setNavHistory((prev) => {
          const nextState = pushNavHistory(prev, {
            chapter: nextItem.chapter,
            id: nextItem.id,
            badge: nextItem.badge,
            title: nextItem.title,
            stepIdx: clampedS,
            view: target.view,
            solution: target.solution,
          });
          navHistoryRef.current = nextState;
          return nextState;
        });
      }

      setLoaded(target);
      setLiveViewMode(target.view);
      setAltSolIdx(target.solution);
      setActiveChapterTab(nextItem.chapter);
      onProofCommittedRef.current(target);
      return true;
    },
    [canvasRef, currentHashRef, currentStepRef, showToast, ownerToken, loadItem]
  );

  const handleHistoryBack = useCallback(() => {
    const res = goBackNavHistory(navHistoryRef.current);
    if (!res.target) return;
    const found = resolveProofItem(res.target.chapter, res.target.id);
    if (!found) return;
    onCloseDrawerRef.current();
    void switchToItem(found, res.target.stepIdx, { ...res.target, history: res.state });
  }, [switchToItem]);

  const handleHistoryForward = useCallback(() => {
    const res = goForwardNavHistory(navHistoryRef.current);
    if (!res.target) return;
    const found = resolveProofItem(res.target.chapter, res.target.id);
    if (!found) return;
    onCloseDrawerRef.current();
    void switchToItem(found, res.target.stepIdx, { ...res.target, history: res.state });
  }, [switchToItem]);

  const handleHistoryJump = useCallback(
    (targetIndex: number) => {
      const res = jumpToNavHistory(navHistoryRef.current, targetIndex);
      if (!res.target) return;
      const found = resolveProofItem(res.target.chapter, res.target.id);
      if (!found) return;
      onCloseDrawerRef.current();
      void switchToItem(found, res.target.stepIdx, { ...res.target, history: res.state });
    },
    [switchToItem]
  );

  // Listen to external hashchange events
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash(window.location.hash);
      if (!parsed) return;
      const found = resolveProofItem(parsed.chapter, parsed.id);
      if (!found) return;
      onCloseDrawerRef.current();
      void switchToItem(found, parsed.step ?? 0, parsed);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [switchToItem]);

  const handlePrevProof = useCallback(() => {
    if (orderedItems.length === 0) return;
    const idx = orderedIndexByContentId.get(getContentId(activeItem)) ?? 0;
    const nextIdx = (idx - 1 + orderedItems.length) % orderedItems.length;
    void switchToItem(orderedItems[nextIdx], 0);
  }, [activeItem, orderedItems, orderedIndexByContentId, switchToItem]);

  const handleNextProof = useCallback(() => {
    if (orderedItems.length === 0) return;
    const idx = orderedIndexByContentId.get(getContentId(activeItem)) ?? 0;
    const nextIdx = (idx + 1) % orderedItems.length;
    void switchToItem(orderedItems[nextIdx], 0);
  }, [activeItem, orderedItems, orderedIndexByContentId, switchToItem]);

  const handleStepChapter = useCallback(
    (delta: number) => {
      const nextCh =
        ((activeItem.chapter - 1 + delta + CHAPTER_METAS.length) % CHAPTER_METAS.length) + 1;
      const target =
        LIVE_PROOF_ITEMS.find((p) => p.chapter === nextCh) ||
        ALL_PROOF_ITEMS.find((p) => p.chapter === nextCh);
      if (target) void switchToItem(target, 0);
    },
    [activeItem.chapter, switchToItem]
  );

  const handleCycleLiveViewMode = useCallback(() => {
    if (!isLiveItem) return;
    setLiveViewMode((curr) => {
      const next: LiveViewMode =
        curr === 'visual' ? 'split' : curr === 'split' ? 'algebraic' : 'visual';
      onStopPlaybackRef.current();
      return next;
    });
  }, [isLiveItem]);

  const handleNavigateFromDag = useCallback(
    (chapter: number, id: string, step = 0) => {
      const target = resolveProofItem(chapter, id);
      if (target) void switchToItem(target, step);
    },
    [switchToItem]
  );

  return {
    loaded,
    activeItem,
    liveModule,
    liveViewMode,
    setLiveViewMode,
    altSolIdx,
    setAltSolIdx,
    activeChapterTab,
    setActiveChapterTab,
    navHistory,
    canHistoryBack: canGoBackNav(navHistory),
    canHistoryForward: canGoForwardNav(navHistory),
    pendingNavigationRef,
    isLiveItem,
    isCommandCenter,
    showGeometryCanvas,
    showAlgebraicPane,
    isSplitMode,
    syncHistoryStep,
    switchToItem,
    handleHistoryBack,
    handleHistoryForward,
    handleHistoryJump,
    handlePrevProof,
    handleNextProof,
    handleStepChapter,
    handleCycleLiveViewMode,
    handleNavigateFromDag,
  };
}
