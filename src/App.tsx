import { AlertTriangle, X } from 'lucide-react';
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChunkBoundary, ChunkFallbackNotice, createRetryableLazy } from './components/ChunkBoundary';
import { LiveModeToggle } from './components/LiveModeToggle';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { SliderIsland } from './components/SliderIsland';
import { SplitViewDivider } from './components/SplitViewDivider';
import { StoryDock, type StoryDockGuidedSession } from './components/StoryDock';
import { TopToolbar } from './components/TopToolbar';
import {
  WhiteboardCanvas,
  type WhiteboardCanvasHandle,
} from './components/WhiteboardCanvas';
import { WorkspaceOverlays } from './components/WorkspaceOverlays';
import { ZoomIsland } from './components/ZoomIsland';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TheoremLinkProvider } from './context/TheoremLinkContext';
import { ALL_PROOF_ITEMS, DEFAULT_INITIAL_ITEM, findExactProofItem } from './data/catalogIndex';
import { getContentId } from './data/contentIdentity';
import { loadProof, preloadInitialProof } from './data/loadProof';
import type { LiveViewMode, ProofSummary } from './data/types';
import { createHoverTagStore } from './engine/hoverTagStore';
import type { LearningEvent, LearningEventInput } from './engine/learningHistory';
import {
  deriveUnifiedSessionView,
  type GuidedSessionPreset,
} from './engine/sessionLifecycle';
import { formatHash } from './engine/math/routing';
import { getOrderedCatalogItems } from './engine/studyArcs';
import {
  getPenWidthPx,
  getSurfaceTheme,
  loadPersonalizationSettings,
} from './engine/personalization';
import {
  DEFAULT_ZOOM,
  loadSavedZoom,
  saveZoom,
  stepZoomIn,
  stepZoomOut,
} from './engine/zoomControl';
import { usePersonalization } from './hooks/usePersonalization';
import { usePlaybackController } from './hooks/usePlaybackController';
import { useActiveProofSession } from './hooks/useActiveProofSession';
import { useGuidedSession } from './hooks/useGuidedSession';
import { useLearningHistory } from './hooks/useLearningHistory';
import {
  getCommandCenterInitialTab,
  useProofNavigation,
  type LoadedProof,
} from './hooks/useProofNavigation';
import { useProofProgress } from './hooks/useProofProgress';
import { useSplitViewRatio } from './hooks/useSplitViewRatio';
import { useWorkspaceOverlays } from './hooks/useWorkspaceOverlays';
import { useWorkspaceShortcuts } from './hooks/useWorkspaceShortcuts';
import { toSafeItemKey } from './lib/studyValidation';
import {
  loadInitialProofWithRecovery,
  resolveStartupTarget,
} from './lib/initialProofRecovery';
import type { ThemeMode, ToolMode } from './types/proof';

const AlgebraicWhiteboard = createRetryableLazy(() =>
  import('./components/AlgebraicWhiteboard').then((m) => ({ default: m.AlgebraicWhiteboard }))
);
const Chapter12CommandCenter = createRetryableLazy(() =>
  import('./components/Chapter12CommandCenter').then((m) => ({
    default: m.Chapter12CommandCenter,
  }))
);

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(
    () => getSurfaceTheme(loadPersonalizationSettings().surfaceTheme).polarity
  );
  const [initial, setInitial] = useState<LoadedProof | null>(null);
  const [loadError, setLoadError] = useState<Error | null>(null);
  const [recoveryNotice, setRecoveryNotice] = useState<string | null>(null);

  useEffect(() => {
    if (initial) return;
    let active = true;
    let revision = 0;

    const loadForHash = (hash: string, usePreload: boolean) => {
      const request = ++revision;
      const isStale = () => !active || request !== revision;
      const target = resolveStartupTarget(hash);

      void loadInitialProofWithRecovery(hash, {
        loadPrimary: () =>
          usePreload
            ? preloadInitialProof(hash)
            : loadProof(target.entry, target.position),
        loadFallback: () => loadProof(DEFAULT_INITIAL_ITEM, {}),
        isStale,
      }).then((result) => {
        if (!active || request !== revision || result.status === 'stale') return;
        if (result.status === 'error') {
          setLoadError(result.error);
          return;
        }
        setLoadError(null);
        if (result.status === 'recovered') {
          const fallbackHash = formatHash(
            result.loaded.item.chapter,
            result.loaded.item.id,
            result.loaded.stepIdx,
            result.loaded.view,
            result.loaded.solution
          );
          if (typeof window !== 'undefined' && window.location.hash !== fallbackHash) {
            window.history?.replaceState?.(null, '', fallbackHash);
          }
          setRecoveryNotice(result.notice);
        } else {
          setRecoveryNotice(null);
        }
        setInitial(result.loaded);
      });
    };

    // Consume the preload promise already kicked off in main.tsx before React mounts
    loadForHash(window.location.hash, true);

    const onHashChange = () => {
      loadForHash(window.location.hash, false);
    };

    window.addEventListener('hashchange', onHashChange);
    return () => {
      active = false;
      revision++;
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [initial]);

  if (loadError) throw loadError;
  return (
    <AuthProvider currentTheme={theme}>
      {initial ? (
        <>
          <WhiteboardApp initial={initial} theme={theme} setTheme={setTheme} />
          {recoveryNotice && (
            <div
              id="initialRecoveryNotice"
              role="status"
              aria-live="polite"
              className="island fixed left-1/2 -translate-x-1/2 z-[36] top-[calc(var(--toolbar-bottom)+90px)] md:top-[calc(var(--toolbar-bottom)+50px)] flex items-center gap-2.5 px-3.5 py-2 w-fit max-w-[min(520px,calc(100vw-24px))] text-[12px] text-[var(--ink)]"
            >
              <AlertTriangle size={14} className="shrink-0 text-[var(--gold)]" aria-hidden="true" />
              <span className="leading-snug min-w-0">{recoveryNotice}</span>
              <button
                type="button"
                className="tool-btn icon-only h-6 w-6 shrink-0"
                onClick={() => setRecoveryNotice(null)}
                aria-label="Dismiss recovery notice"
                title="Dismiss"
              >
                <X size={13} />
              </button>
            </div>
          )}
        </>
      ) : (
        <LoadingSkeleton variant="page" />
      )}
    </AuthProvider>
  );
}

function WhiteboardApp({
  initial,
  theme: normalTheme,
  setTheme: setNormalTheme,
}: {
  initial: LoadedProof;
  theme: ThemeMode;
  setTheme: React.Dispatch<React.SetStateAction<ThemeMode>>;
}) {
  const { user, learnerKey, profile, authReady, profileReady, profileError, retryProfile, incognito, savePreferences } =
    useAuth();

  // Keep the theme used to bootstrap a cloud profile outside the private session.
  const [privateTheme, setPrivateTheme] = useState(normalTheme);
  const theme = incognito ? privateTheme : normalTheme;
  const setTheme = incognito ? setPrivateTheme : setNormalTheme;
  useEffect(() => {
    if (!incognito) setPrivateTheme(normalTheme);
  }, [normalTheme, incognito]);

  // Interactive canvas parameter & board interaction state
  const [param, setParam] = useState<number>(initial.renderer?.slider?.defaultValue ?? 0);
  const [extra, setExtra] = useState<Record<string, number>>(
    initial.renderer?.defaultExtra ?? {}
  );
  const [savedZoom, setSavedZoom] = useState<number>(() => loadSavedZoom());
  const [privateZoom, setPrivateZoom] = useState(savedZoom);
  const zoom = incognito ? privateZoom : savedZoom;
  const setZoom = incognito ? setPrivateZoom : setSavedZoom;
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [tool, setTool] = useState<ToolMode>('drag');
  const [scribbleCount, setScribbleCount] = useState<number>(0);
  const hoverTagStore = useMemo(() => createHoverTagStore(), []);
  const { splitRatio, setSplitRatio, resetSplitRatio } = useSplitViewRatio({ incognito });

  // Drawers, modals, search filters & transient toast state
  const overlays = useWorkspaceOverlays(learnerKey);
  const {
    drawerOpen,
    setDrawerOpen,
    notesOpen,
    setNotesOpen,
    depsPopoverOpen,
    setDepsPopoverOpen,
    settingsOpen,
    setSettingsOpen,
    settingsTab,
    commandPaletteOpen,
    setCommandPaletteOpen,
    shortcutsOpen,
    setShortcutsOpen,
    focusMode,
    setFocusMode,
    dockCollapsed,
    setDockCollapsed,
    searchQuery,
    setSearchQuery,
    filterTag,
    setFilterTag,
    toastMsg,
    focusAtlasSearch,
    searchInputRef,
    showToast,
    closeDrawer,
    handleOpenSettings,
    handleOpenCommandPalette,
    handleOpenShortcuts,
    handleFocusAtlasSearch,
    resetSearchFilters,
  } = overlays;

  const canvasRef = useRef<WhiteboardCanvasHandle | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const currentHashRef = useRef<string>('');
  const currentStepRef = useRef<number>(initial.stepIdx);
  const stopPlaybackRef = useRef<() => void>(() => {});
  const resetPlaybackForProofRef = useRef<(target: LoadedProof) => void>(() => {});

  const setPlayProgressDom = useCallback((p: number) => {
    const el = progressBarRef.current;
    if (el) {
      el.style.transform = `scaleX(${Math.max(0, Math.min(1, p))})`;
    }
  }, []);

  const {
    personalization,
    speed,
    setSpeed,
    showGrid,
    inkColor,
    setInkColor,
    islandContextMenu,
    setIslandContextMenu,
    islandSnapSide,
    setSettingsPreviewIsland,
    islandController,
    handleSelectSurfaceTheme,
    handleToggleLightDark,
    handleToggleGrid,
    handleUpdatePersonalization,
    handleUpdateIsland,
    handleResetSingleIsland,
    handleResetIslandStyle,
    handleResetAllIslandLayouts,
    handleResetPersonalization,
  } = usePersonalization({
    theme,
    setTheme,
    profileTheme: profile?.theme,
    incognito,
    savePreferences,
    showToast,
  });

  const {
    progressMap,
    progressState,
    pendingUploadCount,
    isSyncing: isProgressSyncing,
    retryProgress,
    handleProgressUpdated,
  } = useProofProgress({
    userUid: user?.uid,
    profileReady,
    profileError: Boolean(profileError),
    retryProfile,
    incognito,
    showToast,
  });

  const learningHistory = useLearningHistory({
    userUid: user?.uid,
    profileReady,
    incognito,
    showToast,
  });

  const handleManualSyncNow = useCallback(() => {
    retryProgress();
    void learningHistory.syncNow();
  }, [retryProgress, learningHistory.syncNow]);

  const handleStopPlaybackBridge = useCallback(() => stopPlaybackRef.current(), []);
  const handleProofCommitted = useCallback((target: LoadedProof) => {
    resetPlaybackForProofRef.current(target);
    setParam(target.renderer?.slider?.defaultValue ?? 0);
    setExtra(target.renderer?.defaultExtra ?? {});
    setPan({ x: 0, y: 0 });
    hoverTagStore.set(null);
    setDepsPopoverOpen(false);
  }, [hoverTagStore, setDepsPopoverOpen]);

  const orderedCatalogItems = useMemo(
    () => getOrderedCatalogItems(ALL_PROOF_ITEMS, personalization.studyOrderMode),
    [personalization.studyOrderMode]
  );

  const cancelGuidedMoveRef = useRef<() => void>(() => {});
  const handleManualNavigationBridge = useCallback(() => cancelGuidedMoveRef.current(), []);
  const nav = useProofNavigation({
    initial,
    orderedItems: orderedCatalogItems,
    learnerKey,
    canvasRef,
    currentHashRef,
    currentStepRef,
    showToast,
    onStopPlayback: handleStopPlaybackBridge,
    onCloseDrawer: closeDrawer,
    onProofCommitted: handleProofCommitted,
    onManualNavigation: handleManualNavigationBridge,
  });

  const playback = usePlaybackController({
    initial,
    learnerKey: authReady || incognito ? learnerKey : undefined,
    activeItem: nav.activeItem,
    liveModule: nav.liveModule,
    liveViewMode: nav.liveViewMode,
    altSolIdx: nav.altSolIdx,
    param,
    extra,
    showGeometryCanvas: nav.showGeometryCanvas,
    speed,
    setSpeed,
    canvasRef,
    setPlayProgressDom,
  });

  stopPlaybackRef.current = playback.stopPlayback;
  resetPlaybackForProofRef.current = (target) => {
    playback.resetForProof(target.item, target.stepIdx);
  };
  currentStepRef.current = playback.clampedStepIdx;

  const guidedRecordOutcomeRef = useRef<(ev: LearningEvent) => void>(() => {});
  const handleRecordSessionEvent = useCallback(
    (payload: LearningEventInput) => {
      const recorded = learningHistory.recordEvent(payload);
      guidedRecordOutcomeRef.current(recorded);
    },
    [learningHistory.recordEvent]
  );

  const handleRecordExamEvents = useCallback(
    (events: readonly LearningEventInput[]) => {
      if (events.length === 0) return;
      learningHistory.recordEvents(events);
      showToast(
        `Saved ${events.length} exam ${events.length === 1 ? 'result' : 'results'} to mastery history`
      );
    },
    [learningHistory.recordEvents, showToast]
  );

  const handleToggleDepsPopover = useCallback(() => {
    setDepsPopoverOpen((o) => !o);
  }, [setDepsPopoverOpen]);

  const handleCloseDepsPopover = useCallback(() => {
    setDepsPopoverOpen(false);
  }, [setDepsPopoverOpen]);

  const handleSelectAltSol = useCallback(
    (idx: number) => {
      nav.setAltSolIdx(idx);
      playback.setStepIdx(0);
      playback.stopPlayback();
    },
    [nav.setAltSolIdx, playback.setStepIdx, playback.stopPlayback]
  );

  const handleShowKeyIdea = useCallback(() => {
    playback.setKeyIdeaVisible(true);
  }, [playback.setKeyIdeaVisible]);

  const handleNavigateDirectItem = useCallback(
    (target: ProofSummary) => {
      void nav.switchToItem(target, 0);
    },
    [nav.switchToItem]
  );

  const handleToggleDrawer = useCallback(() => {
    const next = !drawerOpen;
    setDrawerOpen(next);
    if (next) {
      nav.setActiveChapterTab(nav.activeItem.chapter);
      if (window.innerWidth < 1180) setNotesOpen(false);
    }
  }, [drawerOpen, nav.activeItem.chapter, nav.setActiveChapterTab, setDrawerOpen, setNotesOpen]);

  const handleToggleNotes = useCallback(() => {
    const next = !notesOpen;
    setNotesOpen(next);
    if (next && window.innerWidth < 1180) setDrawerOpen(false);
  }, [notesOpen, setDrawerOpen, setNotesOpen]);

  const handleEraseScribbles = useCallback(() => {
    canvasRef.current?.clearScribbles();
  }, []);

  const handleOpenAccountSettings = useCallback(() => {
    handleOpenSettings('account');
  }, [handleOpenSettings]);

  const handleOpenAppearanceSettings = useCallback(() => {
    handleOpenSettings('appearance');
  }, [handleOpenSettings]);

  const handleToggleDockCollapse = useCallback(() => {
    setDockCollapsed((c) => !c);
  }, [setDockCollapsed]);

  const toolbarProof = useMemo(
    () => ({
      chapter: nav.activeItem.chapter,
      badge: nav.activeItem.badge,
      title: nav.activeItem.title,
    }),
    [nav.activeItem.chapter, nav.activeItem.badge, nav.activeItem.title]
  );

  const handleOpenConceptSearch = useCallback(
    (query: string) => {
      setSearchQuery(query);
      setFilterTag('All');
      setDrawerOpen(true);
      if (window.innerWidth < 1180) setNotesOpen(false);
    },
    [setDrawerOpen, setFilterTag, setNotesOpen, setSearchQuery]
  );

  const activeSession = useActiveProofSession({
    learnerKey,
    activeItem: nav.activeItem,
    viewMode: nav.isLiveItem ? nav.liveViewMode : 'algebraic',
    altSolIdx: nav.altSolIdx,
    totalSteps: playback.totalSteps,
    practiceMode: playback.practiceMode && !playback.useCanvasSteps && !nav.isCommandCenter,
    stepIdx: playback.clampedStepIdx,
    revealAllSteps: playback.revealAllSteps,
    keyIdeaVisible: playback.keyIdeaVisible,
    solutionRevealed: playback.solutionRevealed,
    incognito,
    sessionResetKey: playback.sessionResetKey,
    learningSummaries: learningHistory.summaries,
    onRecordEvent: handleRecordSessionEvent,
  });

  const handleNavigateGuidedItem = useCallback(
    async (target: ProofSummary, signal?: AbortSignal) => {
      const opened = await nav.switchToItem(target, 0, { signal });
      if (opened && !signal?.aborted) closeDrawer();
      return opened;
    },
    [closeDrawer, nav.switchToItem]
  );

  const guidedSession = useGuidedSession({
    learnerKey,
    activeContentId: getContentId(nav.activeItem),
    items: ALL_PROOF_ITEMS,
    learningSummaries: learningHistory.summaries,
    progressMap,
    activeChapter: nav.activeChapterTab,
    onNavigateItem: handleNavigateGuidedItem,
    showToast,
  });
  guidedRecordOutcomeRef.current = guidedSession.recordOutcomeForEvent;
  cancelGuidedMoveRef.current = guidedSession.cancelPendingNavigation;

  const sessionView = useMemo(
    () =>
      deriveUnifiedSessionView({
        kind: nav.activeItem.kind,
        chapter: nav.activeItem.chapter,
        viewMode: nav.isLiveItem ? nav.liveViewMode : 'algebraic',
        isLiveItem: nav.isLiveItem,
        useCanvasSteps: playback.useCanvasSteps,
        practiceMode: playback.practiceMode && !nav.isCommandCenter,
        solutionRevealed: playback.solutionRevealed,
        keyIdeaVisible: playback.keyIdeaVisible,
        revealAllSteps: playback.revealAllSteps,
        stepIdx: playback.clampedStepIdx,
        totalSteps: playback.totalSteps,
      }),
    [
      nav.activeItem.kind,
      nav.activeItem.chapter,
      nav.isLiveItem,
      nav.liveViewMode,
      nav.isCommandCenter,
      playback.useCanvasSteps,
      playback.practiceMode,
      playback.solutionRevealed,
      playback.keyIdeaVisible,
      playback.revealAllSteps,
      playback.clampedStepIdx,
      playback.totalSteps,
    ]
  );

  const handleAdvanceGuidedSession = useCallback(() => {
    void guidedSession.advanceCurrentItem({ studied: true });
  }, [guidedSession.advanceCurrentItem]);

  const handleRestartGuidedSession = useCallback(
    (preset: GuidedSessionPreset) => {
      void guidedSession.startSession(preset, { activeChapter: nav.activeChapterTab });
    },
    [guidedSession.startSession, nav.activeChapterTab]
  );

  const handleStartGuidedSession = useCallback(
    (
      preset: GuidedSessionPreset,
      opts?: { activeChapter?: number; targetItem?: ProofSummary }
    ) => {
      void guidedSession.startSession(preset, opts);
    },
    [guidedSession.startSession]
  );

  const whiteboardGuidedSessionBar = useMemo(() => {
    if (!guidedSession.session || !guidedSession.metrics) return null;
    return {
      title: guidedSession.session.title,
      preset: guidedSession.session.preset,
      activeIndex: guidedSession.session.activeIndex,
      items: guidedSession.session.items,
      metrics: guidedSession.metrics,
      needsResume: guidedSession.needsResume,
      isNavigating: guidedSession.isNavigating,
      onAdvance: handleAdvanceGuidedSession,
      onSkip: guidedSession.skipCurrentItem,
      onJumpIndex: guidedSession.jumpToIndex,
      onEnd: guidedSession.endSession,
    };
  }, [
    guidedSession.session,
    guidedSession.metrics,
    guidedSession.needsResume,
    guidedSession.isNavigating,
    handleAdvanceGuidedSession,
    guidedSession.skipCurrentItem,
    guidedSession.jumpToIndex,
    guidedSession.endSession,
  ]);

  const whiteboardCompletedSessionSummary = useMemo(() => {
    if (!guidedSession.completedSummary) return null;
    return {
      state: guidedSession.completedSummary.state,
      metrics: guidedSession.completedSummary.metrics,
      onRestart: handleRestartGuidedSession,
      onDismiss: guidedSession.dismissCompletedSummary,
      onNavigateItem: handleNavigateDirectItem,
    };
  }, [
    guidedSession.completedSummary,
    handleRestartGuidedSession,
    guidedSession.dismissCompletedSummary,
    handleNavigateDirectItem,
  ]);

  const dockGuidedSession: StoryDockGuidedSession | null = useMemo(() => {
    if (!guidedSession.session || !guidedSession.metrics) return null;
    return {
      title: guidedSession.session.title,
      activeIndex: guidedSession.session.activeIndex,
      completedCount: guidedSession.metrics.completedCount,
      totalCount: guidedSession.metrics.totalCount,
      remainingCount: guidedSession.metrics.remainingCount,
      needsResume: guidedSession.needsResume,
      isNavigating: guidedSession.isNavigating,
      onNext: handleAdvanceGuidedSession,
      onSkip: guidedSession.skipCurrentItem,
      onEnd: guidedSession.endSession,
    };
  }, [
    guidedSession.session,
    guidedSession.metrics,
    guidedSession.needsResume,
    guidedSession.isNavigating,
    handleAdvanceGuidedSession,
    guidedSession.skipCurrentItem,
    guidedSession.endSession,
  ]);

  // Canonical deep link hash & history step synchronization
  const currentHash = formatHash(
    nav.activeItem.chapter,
    nav.activeItem.id,
    playback.clampedStepIdx,
    nav.isLiveItem ? nav.liveViewMode : undefined,
    playback.useCanvasSteps ? 0 : nav.altSolIdx
  );
  currentHashRef.current = currentHash;

  useEffect(() => {
    if (!nav.pendingNavigationRef.current && window.location.hash !== currentHash) {
      window.history.replaceState(null, '', currentHash);
    }
  }, [currentHash, nav.pendingNavigationRef]);

  useEffect(() => {
    nav.syncHistoryStep(playback.clampedStepIdx, nav.liveViewMode, nav.altSolIdx);
  }, [nav.syncHistoryStep, playback.clampedStepIdx, nav.liveViewMode, nav.altSolIdx]);

  useEffect(() => {
    document.documentElement.style.setProperty('--content-zoom', String(zoom));
    if (!incognito) {
      saveZoom(zoom);
      setPrivateZoom(zoom);
    }
  }, [zoom, incognito]);

  const handleZoomOut = useCallback(() => setZoom((curr) => stepZoomOut(curr)), [setZoom]);
  const handleZoomIn = useCallback(() => setZoom((curr) => stepZoomIn(curr)), [setZoom]);
  const handleResetZoom = useCallback(() => {
    setZoom(DEFAULT_ZOOM);
    setPan({ x: 0, y: 0 });
  }, [setZoom]);

  const handleCopyLink = useCallback(async () => {
    const url = new URL(window.location.href);
    url.hash = currentHash;
    try {
      await navigator.clipboard.writeText(url.href);
      showToast(`Copied link ${currentHash}`);
    } catch {
      showToast('Copy the link from your address bar.');
    }
  }, [currentHash, showToast]);

  const handleSolvedIndependently = useCallback(() => {
    activeSession.notifyPracticeAttempt('solved_independent');
    playback.handleRevealAll();
  }, [activeSession.notifyPracticeAttempt, playback.handleRevealAll]);

  const handleExportLearningHistory = useCallback(() => {
    if (learningHistory.stats.eventCount === 0 && learningHistory.stats.archivedCount === 0) {
      showToast('No recorded learning history to export yet');
      return;
    }
    const json = learningHistory.exportHistoryJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `art-of-number-theory-history-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Exported learning history JSON');
  }, [
    learningHistory.stats.eventCount,
    learningHistory.stats.archivedCount,
    learningHistory.exportHistoryJson,
    showToast,
  ]);

  const handleClearLearningHistory = useCallback(() => {
    learningHistory.clearHistory();
    showToast('Cleared on-device learning history');
  }, [learningHistory.clearHistory, showToast]);

  const handleReset = useCallback(() => {
    if (nav.showGeometryCanvas) canvasRef.current?.snapshotForTransition(200);
    canvasRef.current?.clearScribbles();
    setParam(nav.liveModule?.slider?.defaultValue ?? 0);
    setExtra(nav.liveModule?.defaultExtra ?? {});
    setPan({ x: 0, y: 0 });
    nav.setAltSolIdx(0);
    playback.resetPlayback();
    showToast('Reset proof & cleared ink');
  }, [nav.showGeometryCanvas, nav.liveModule, nav.setAltSolIdx, playback.resetPlayback, showToast]);

  const handleSetExtra = useCallback((k: string, v: number) => {
    setExtra((prev) => ({ ...prev, [k]: v }));
  }, []);

  const handleUndoScribble = useCallback(() => {
    canvasRef.current?.undoScribble();
  }, []);

  const handleSelectViewMode = useCallback(
    (mode: LiveViewMode) => {
      nav.setLiveViewMode(mode);
      if (mode !== 'visual') setDepsPopoverOpen(false);
      playback.stopPlayback();
    },
    [nav.setLiveViewMode, playback.stopPlayback]
  );

  const handleNavigateInlineTheorem = useCallback(
    (target: ProofSummary) => {
      setDepsPopoverOpen(false);
      void nav.switchToItem(target, 0);
    },
    [nav.switchToItem]
  );

  const handleOpenChapter12 = useCallback(() => {
    const target = findExactProofItem(12, 'exam-playbook');
    if (target) {
      void nav.switchToItem(target, 0);
    }
  }, [nav.switchToItem]);

  const handleCloseNotes = useCallback(() => setNotesOpen(false), [setNotesOpen]);
  const handleCloseSettings = useCallback(() => setSettingsOpen(false), [setSettingsOpen]);
  const handleCloseContextMenu = useCallback(() => setIslandContextMenu(null), [setIslandContextMenu]);
  const handleCloseCommandPalette = useCallback(
    () => setCommandPaletteOpen(false),
    [setCommandPaletteOpen]
  );
  const handleCloseShortcuts = useCallback(() => setShortcutsOpen(false), [setShortcutsOpen]);
  const handleSelectNoteItem = useCallback(
    (item: ProofSummary) => {
      void nav.switchToItem(item, 0);
      showToast(`Opened ${item.badge}`);
    },
    [nav.switchToItem, showToast]
  );
  const handleSelectAtlasItem = useCallback(
    (item: ProofSummary) => {
      void nav.switchToItem(item, 0);
      closeDrawer();
    },
    [nav.switchToItem, closeDrawer]
  );
  const handleStartCustomSessionFromOverlay = useCallback(
    (params: Parameters<typeof guidedSession.startCustomSession>[0]) => {
      void guidedSession.startCustomSession(params);
      if (window.innerWidth < 1180) setNotesOpen(false);
    },
    [guidedSession.startCustomSession, setNotesOpen]
  );

  const handleToggleFocusMode = useCallback(() => {
    setFocusMode((prev) => {
      const next = !prev;
      if (next) {
        setNotesOpen(false);
        setDrawerOpen(false);
        setDepsPopoverOpen(false);
        showToast('Focus mode on (press Z or Esc to exit)');
      } else {
        showToast('Focus mode off');
      }
      return next;
    });
  }, [setFocusMode, setNotesOpen, setDrawerOpen, setDepsPopoverOpen, showToast]);

  useWorkspaceShortcuts({
    settingsOpen,
    setSettingsOpen,
    commandPaletteOpen,
    setCommandPaletteOpen,
    shortcutsOpen,
    setShortcutsOpen,
    drawerOpen,
    setDrawerOpen,
    notesOpen,
    setNotesOpen,
    depsPopoverOpen,
    setDepsPopoverOpen,
    focusMode,
    setFocusMode,
    onToggleFocusMode: handleToggleFocusMode,
    isLiveItem: nav.isLiveItem,
    liveViewMode: nav.liveViewMode,
    onUndoScribble: handleUndoScribble,
    onZoomOut: handleZoomOut,
    onZoomIn: handleZoomIn,
    onResetZoom: handleResetZoom,
    onHistoryBack: nav.handleHistoryBack,
    onHistoryForward: nav.handleHistoryForward,
    onFocusAtlasSearch: handleFocusAtlasSearch,
    onCycleLiveViewMode: nav.handleCycleLiveViewMode,
    onTogglePractice: playback.handleTogglePractice,
    onStepChapter: nav.handleStepChapter,
    onPrevProof: nav.handlePrevProof,
    onNextProof: nav.handleNextProof,
    onPrevStep: playback.handlePrevStep,
    onNextStep: playback.handleNextStep,
    onTogglePlay: playback.handleTogglePlay,
    onCycleSpeed: playback.handleCycleSpeed,
    onNudgeSpeed: playback.handleNudgeSpeed,
    onCopyLink: handleCopyLink,
    onSelectTool: setTool,
    onToggleLightDark: handleToggleLightDark,
    onToggleGrid: handleToggleGrid,
    onReset: handleReset,
  });

  const lastCanvasStep = Math.max(0, (nav.liveModule?.steps.length ?? 1) - 1);
  const hasPanOffset = Math.abs(pan.x) > 0.5 || Math.abs(pan.y) > 0.5;
  const isSelfContainedBoard =
    !nav.showGeometryCanvas &&
    !playback.practiceMode &&
    !dockGuidedSession &&
    Boolean(
      nav.isCommandCenter ||
        (nav.activeItem.interactiveBridge &&
          nav.activeItem.interactiveBridge !== 'wop-induction-descent-flowchart')
    );
  const hideStoryDock = isSelfContainedBoard || (focusMode && !nav.showGeometryCanvas);

  return (
    <TheoremLinkProvider currentItem={nav.activeItem} onNavigate={handleNavigateInlineTheorem}>
      <main
        className={`whiteboard-stage ${showGrid && !focusMode ? `show-grid grid-${personalization.gridPattern}` : ''} ${!nav.showGeometryCanvas ? 'is-reading-mode' : ''} ${focusMode ? 'is-focus-mode' : ''} ${notesOpen ? 'notes-open' : ''} ${hideStoryDock ? 'dock-hidden' : dockCollapsed ? 'dock-collapsed' : !nav.showGeometryCanvas ? 'dock-algebraic-compact' : ''}`}
      >
        {/* Dual Canvas Layers: #geometryCanvas + #scribbleCanvas */}
        <WhiteboardCanvas
          ref={canvasRef}
          proof={nav.liveModule}
          activeItemId={getContentId(nav.activeItem)}
          activeItemKey={toSafeItemKey(nav.activeItem.chapter, nav.activeItem.id)}
          inkOwnerUid={user?.uid}
          persistInk={authReady && !incognito}
          visibleGeometry={nav.showGeometryCanvas}
          viewportWidthFraction={nav.isSplitMode ? splitRatio : 1}
          zoom={zoom}
          pan={pan}
          stepIdx={
            playback.useCanvasSteps
              ? playback.clampedStepIdx
              : playback.totalSteps <= 1
                ? lastCanvasStep
                : Math.round((playback.clampedStepIdx / (playback.totalSteps - 1)) * lastCanvasStep)
          }
          isPlaying={playback.useCanvasSteps && playback.isPlaying}
          speed={speed}
          param={param}
          extra={extra}
          theme={theme}
          tool={authReady || incognito ? tool : 'drag'}
          inkColor={inkColor}
          penWidthPx={getPenWidthPx(personalization.penWidth)}
          reducedMotion={personalization.reducedMotion}
          hoverTagStore={hoverTagStore}
          fontKey={personalization.fontId}
          replayNonce={playback.replayNonce}
          onStepAutoAdvance={playback.handleStepAutoAdvance}
          onPlaybackDone={playback.handlePlaybackDone}
          onPlayProgress={setPlayProgressDom}
          onSetParam={setParam}
          onSetExtra={handleSetExtra}
          onScribbleCountChange={setScribbleCount}
          onNavigateProof={nav.handleNavigateFromDag}
          onPinchZoom={setZoom}
          onPanChange={setPan}
        />

        {/* Dual-Mode Visual | Algebraic | Split Toggle + Dependency Map Popover */}
        {nav.isLiveItem && !drawerOpen && (
          <LiveModeToggle
            activeItem={nav.activeItem}
            liveViewMode={nav.liveViewMode}
            depsPopoverOpen={depsPopoverOpen}
            islandController={islandController}
            learningSummaries={learningHistory.summaries}
            progressMap={progressMap}
            onSelectViewMode={handleSelectViewMode}
            onToggleDepsPopover={handleToggleDepsPopover}
            onCloseDepsPopover={handleCloseDepsPopover}
            onNavigateTarget={handleNavigateInlineTheorem}
          />
        )}

        {/* Resizable Split View Divider (desktop >= 980px) */}
        {nav.isSplitMode && (
          <SplitViewDivider
            ratio={splitRatio}
            onChangeRatio={setSplitRatio}
            onResetRatio={resetSplitRatio}
          />
        )}

        {/* Interactive Algebraic Proof Whiteboard */}
        {nav.showAlgebraicPane && (
          <ChunkBoundary
            onReset={AlgebraicWhiteboard.reset}
            fallback={({ error, isChunkError, isOffline, retry }) => (
              <div
                className="algebraic-viewport flex items-center justify-center p-6"
                style={nav.isSplitMode ? { left: `${Math.round(splitRatio * 1000) / 10}%` } : undefined}
              >
                <div className="sketch-card max-w-[440px] w-full p-5">
                  <ChunkFallbackNotice
                    feature="Algebraic proof reader"
                    error={error}
                    isChunkError={isChunkError}
                    isOffline={isOffline}
                    onRetry={retry}
                  />
                </div>
              </div>
            )}
          >
            <Suspense fallback={<LoadingSkeleton variant="pane" />}>
              <AlgebraicWhiteboard
                key={learnerKey}
                item={nav.activeItem}
                steps={playback.activeAlgebraicSteps}
                activeStepIdx={playback.clampedStepIdx}
                altSolIdx={nav.altSolIdx}
                practiceMode={playback.practiceMode}
                keyIdeaVisible={playback.keyIdeaVisible}
                solutionRevealed={playback.solutionRevealed}
                revealAllSteps={playback.revealAllSteps}
                hoverTagStore={hoverTagStore}
                splitMode={nav.isSplitMode}
                splitWidthRatio={splitRatio}
                notesOpen={notesOpen}
                focusMode={focusMode}
                hasModeToggle={nav.isLiveItem && !drawerOpen}
                studyOrderMode={personalization.studyOrderMode}
                onSelectStep={playback.jumpToStep}
                onSelectAltSol={handleSelectAltSol}
                onTogglePracticeMode={playback.handleTogglePractice}
                onShowKeyIdea={handleShowKeyIdea}
                onStartStepping={playback.handleStartStepping}
                onRevealAll={playback.handleRevealAll}
                onNavigateRef={handleNavigateDirectItem}
                itemLearningSummary={learningHistory.summaries[getContentId(nav.activeItem)] ?? null}
                learningSummaries={learningHistory.summaries}
                progressMap={progressMap}
                hasAttemptFinalized={activeSession.hasAttemptFinalized}
                loggedAttemptOutcome={activeSession.loggedAttemptOutcome}
                onRecordQuickCheck={activeSession.notifyQuickCheckAnswer}
                onRecordPracticeAttempt={activeSession.notifyPracticeAttempt}
                onRecordConfidence={activeSession.notifyConfidenceRating}
                onSolvedIndependently={handleSolvedIndependently}
                sessionView={sessionView}
                guidedSessionBar={whiteboardGuidedSessionBar}
                completedSessionSummary={whiteboardCompletedSessionSummary}
              />
            </Suspense>
          </ChunkBoundary>
        )}

        {/* Chapter 12 Exam Command Center */}
        {nav.isCommandCenter && (
          <ChunkBoundary
            onReset={Chapter12CommandCenter.reset}
            fallback={({ error, isChunkError, isOffline, retry }) => (
              <div className="algebraic-viewport flex items-center justify-center p-6">
                <div className="sketch-card max-w-[440px] w-full p-5">
                  <ChunkFallbackNotice
                    feature="Chapter 12 Command Center"
                    error={error}
                    isChunkError={isChunkError}
                    isOffline={isOffline}
                    onRetry={retry}
                  />
                </div>
              </div>
            )}
          >
            <Suspense fallback={<LoadingSkeleton variant="pane" />}>
              <Chapter12CommandCenter
                key={`${learnerKey}:${nav.activeItem.chapter}-${nav.activeItem.id}`}
                initialTab={getCommandCenterInitialTab(nav.activeItem)}
                initialPyqFilter={
                  nav.activeItem.id === 'cmi-pyq-index'
                    ? 'CMI'
                    : nav.activeItem.id === 'isi-pyq-index'
                      ? 'ISI'
                      : 'All'
                }
                splitMode={nav.isSplitMode}
                hasModeToggle={nav.isLiveItem}
                learningSummaries={learningHistory.summaries}
                progressMap={progressMap}
                onStartCustomSession={guidedSession.startCustomSession}
                onRecordExamEvents={handleRecordExamEvents}
                onNavigateItem={handleNavigateDirectItem}
              />
            </Suspense>
          </ChunkBoundary>
        )}

        {/* Top Floating Chrome */}
        <TopToolbar
          proof={toolbarProof}
          drawerOpen={drawerOpen}
          onToggleDrawer={handleToggleDrawer}
          onPrevProof={nav.handlePrevProof}
          onNextProof={nav.handleNextProof}
          historyEntries={nav.navHistory.entries}
          historyIndex={nav.navHistory.index}
          canHistoryBack={nav.canHistoryBack}
          canHistoryForward={nav.canHistoryForward}
          onHistoryBack={nav.handleHistoryBack}
          onHistoryForward={nav.handleHistoryForward}
          onHistoryJump={nav.handleHistoryJump}
          onCopyLink={handleCopyLink}
          tool={tool}
          isReadingOnly={!nav.showGeometryCanvas}
          focusMode={focusMode}
          onToggleFocusMode={handleToggleFocusMode}
          onSelectTool={setTool}
          inkColor={inkColor}
          onSelectInk={setInkColor}
          canUndo={scribbleCount > 0}
          onUndo={handleUndoScribble}
          onErase={handleEraseScribbles}
          onReset={handleReset}
          zoom={zoom}
          onZoomOut={handleZoomOut}
          onZoomIn={handleZoomIn}
          onResetZoom={handleResetZoom}
          showGrid={showGrid}
          onToggleGrid={handleToggleGrid}
          theme={theme}
          onToggleTheme={handleToggleLightDark}
          notesOpen={notesOpen}
          onToggleNotes={handleToggleNotes}
          userDisplayName={
            user ? profile?.displayName || user.displayName || user.email || 'Signed in' : null
          }
          incognito={incognito}
          onAccountClick={handleOpenAccountSettings}
          settingsOpen={settingsOpen}
          onOpenSettings={handleOpenAppearanceSettings}
          onOpenCommandPalette={handleOpenCommandPalette}
          onOpenShortcuts={handleOpenShortcuts}
          islandController={islandController}
        />

        {/* Contextual Parameter Slider Island */}
        {nav.showGeometryCanvas && nav.liveModule?.slider && !notesOpen && (
          <SliderIsland
            slider={nav.liveModule.slider}
            value={param}
            extra={extra}
            islandController={islandController}
            onChange={setParam}
          />
        )}

        {/* Bottom Floating Story Dock (omitted on self-contained boards and reading Focus Mode so nothing overlaps the proof) */}
        {!hideStoryDock && (
          <StoryDock
            badge={nav.activeItem.badge}
            title={nav.activeItem.title}
            hint={
              playback.useCanvasSteps && nav.liveModule?.hint
                ? nav.liveModule.hint
                : nav.isLiveItem
                  ? 'Press A to toggle Visual / Split / Algebraic'
                  : playback.practiceMode
                    ? 'Press H to toggle Practice Mode'
                    : undefined
            }
            steps={playback.dockSteps}
            stepIdx={playback.clampedStepIdx}
            isPlaying={playback.isPlaying}
            progressBarRef={progressBarRef}
            speed={speed}
            hoverTagStore={hoverTagStore}
            hasVisualCanvas={nav.showGeometryCanvas}
            collapsed={dockCollapsed}
            practiceMode={playback.practiceMode && !playback.useCanvasSteps}
            solutionRevealed={playback.solutionRevealed}
            revealAllSteps={playback.revealAllSteps}
            sessionView={sessionView}
            guidedSession={dockGuidedSession}
            islandController={islandController}
            onToggleCollapse={handleToggleDockCollapse}
            onSelectStep={playback.jumpToStep}
            onPrevStep={playback.handlePrevStep}
            onNextStep={playback.handleNextStep}
            onPrevProof={nav.handlePrevProof}
            onNextProof={nav.handleNextProof}
            onTogglePlay={playback.handleTogglePlay}
            onReplay={playback.handleReplay}
            onCycleSpeed={playback.handleCycleSpeed}
            onChangeSpeed={setSpeed}
          />
        )}

        {/* Floating Workspace Zoom Control (shown on Visual canvases, or when zoomed/panned away from 100%) */}
        {!drawerOpen &&
          !focusMode &&
          (nav.showGeometryCanvas || hasPanOffset || Math.abs(zoom - DEFAULT_ZOOM) >= 0.005) && (
          <ZoomIsland
            zoom={zoom}
            hasPanOffset={hasPanOffset}
            isReadingOnly={!nav.showGeometryCanvas}
            islandController={islandController}
            onZoomOut={handleZoomOut}
            onZoomIn={handleZoomIn}
            onResetZoom={handleResetZoom}
          />
        )}

        <WorkspaceOverlays
          activeItem={nav.activeItem}
          activeChapterTab={nav.activeChapterTab}
          notesOpen={notesOpen}
          drawerOpen={drawerOpen}
          settingsOpen={settingsOpen}
          settingsTab={settingsTab}
          searchQuery={searchQuery}
          filterTag={filterTag}
          focusSearchOnMount={focusAtlasSearch.current}
          searchInputRef={searchInputRef}
          progressMap={progressMap}
          progressState={progressState}
          islandSnapSide={islandSnapSide}
          islandContextMenu={islandContextMenu}
          personalization={personalization}
          theme={theme}
          toastMsg={toastMsg}
          onRetryProgress={retryProgress}
          onProgressUpdated={handleProgressUpdated}
          onSelectChapterTab={nav.setActiveChapterTab}
          onChangeSearch={setSearchQuery}
          onChangeFilter={setFilterTag}
          onResetFilters={resetSearchFilters}
          onCloseNotes={handleCloseNotes}
          onCloseDrawer={closeDrawer}
          onCloseSettings={handleCloseSettings}
          onCloseContextMenu={handleCloseContextMenu}
          onSelectNoteItem={handleSelectNoteItem}
          onSelectAtlasItem={handleSelectAtlasItem}
          onUpdateSettings={handleUpdatePersonalization}
          onUpdateIsland={handleUpdateIsland}
          onResetSingleIsland={handleResetSingleIsland}
          onResetIslandStyle={handleResetIslandStyle}
          onResetAllIslandLayouts={handleResetAllIslandLayouts}
          onPreviewIslandChange={setSettingsPreviewIsland}
          onResetSettings={handleResetPersonalization}
          onSelectSurfaceTheme={handleSelectSurfaceTheme}
          onOpenAppearanceSettings={handleOpenAppearanceSettings}
          learningSummaries={learningHistory.summaries}
          learningEvents={learningHistory.events}
          onRecordConfidence={activeSession.notifyConfidenceRating}
          learningHistoryStats={learningHistory.stats}
          pendingSyncCount={user ? learningHistory.stats.pendingSyncCount + pendingUploadCount : 0}
          pendingProgressSyncCount={user ? pendingUploadCount : 0}
          progressSyncError={Boolean(user && progressState === 'error')}
          progressSyncLoading={Boolean(user && progressState === 'loading')}
          isSyncingCloud={Boolean(user && (learningHistory.isSyncing || isProgressSyncing))}
          syncBlocked={Boolean(user && learningHistory.cloudEventsBlocked)}
          onSyncNow={user ? handleManualSyncNow : undefined}
          onExportLearningHistory={handleExportLearningHistory}
          onClearLearningHistory={handleClearLearningHistory}
          guidedSessionActive={Boolean(guidedSession.session)}
          onStartGuidedSession={handleStartGuidedSession}
          onStartCustomSession={handleStartCustomSessionFromOverlay}
          onOpenConceptSearch={handleOpenConceptSearch}
          commandPaletteOpen={commandPaletteOpen}
          onCloseCommandPalette={handleCloseCommandPalette}
          shortcutsOpen={shortcutsOpen}
          onCloseShortcuts={handleCloseShortcuts}
          historyEntries={nav.navHistory.entries}
          isLiveItem={nav.isLiveItem}
          practiceMode={playback.practiceMode}
          onTogglePractice={playback.handleTogglePractice}
          onCycleLiveViewMode={nav.handleCycleLiveViewMode}
          onToggleTheme={handleToggleLightDark}
          onToggleGrid={handleToggleGrid}
          onOpenNotes={handleToggleNotes}
          onOpenShortcuts={handleOpenShortcuts}
          onOpenChapter12={handleOpenChapter12}
        />
      </main>
    </TheoremLinkProvider>
  );
}
