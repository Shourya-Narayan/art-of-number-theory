import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { IslandStylePopover } from './components/IslandStylePopover';
import { LiveModeToggle } from './components/LiveModeToggle';
import { OfflineIndicator } from './components/OfflineIndicator';
import type { SettingsTabId } from './components/SettingsModal';
import { SliderIsland } from './components/SliderIsland';
import { StoryDock } from './components/StoryDock';
import { TopToolbar } from './components/TopToolbar';
import {
  WhiteboardCanvas,
  type WhiteboardCanvasHandle,
} from './components/WhiteboardCanvas';
import { ZoomIsland } from './components/ZoomIsland';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TheoremLinkProvider } from './context/TheoremLinkContext';
import { DEFAULT_INITIAL_ITEM, resolveProofItem } from './data/catalogIndex';
import { loadProof, preloadInitialProof } from './data/loadProof';
import type { AtlasFilterTag, LiveViewMode, ProofSummary } from './data/types';
import { formatHash, parseHash } from './engine/mathUtils';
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
import {
  getCommandCenterInitialTab,
  useProofNavigation,
  type LoadedProof,
} from './hooks/useProofNavigation';
import { useProofProgress } from './hooks/useProofProgress';
import { useWorkspaceShortcuts } from './hooks/useWorkspaceShortcuts';
import { toSafeItemKey } from './lib/studyValidation';
import type { ThemeMode, ToolMode } from './types/proof';

const AtlasDrawer = lazy(() =>
  import('./components/AtlasDrawer').then((m) => ({ default: m.AtlasDrawer }))
);
const AlgebraicWhiteboard = lazy(() =>
  import('./components/AlgebraicWhiteboard').then((m) => ({ default: m.AlgebraicWhiteboard }))
);
const Chapter12CommandCenter = lazy(() =>
  import('./components/Chapter12CommandCenter').then((m) => ({
    default: m.Chapter12CommandCenter,
  }))
);
const NotesDrawer = lazy(() =>
  import('./components/NotesDrawer').then((m) => ({ default: m.NotesDrawer }))
);
const SettingsModal = lazy(() =>
  import('./components/SettingsModal').then((m) => ({ default: m.SettingsModal }))
);

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(
    () => getSurfaceTheme(loadPersonalizationSettings().surfaceTheme).polarity
  );
  const [initial, setInitial] = useState<LoadedProof | null>(null);
  const [loadError, setLoadError] = useState<Error | null>(null);

  useEffect(() => {
    if (initial) return;
    let revision = 0;

    // Consume the preload promise already kicked off in main.tsx before React mounted
    const initialReq = ++revision;
    preloadInitialProof().then(
      (loaded) => {
        if (initialReq === revision) setInitial(loaded);
      },
      (error) => {
        if (initialReq === revision) setLoadError(error);
      }
    );

    const onHashChange = () => {
      const request = ++revision;
      const position = parseHash(window.location.hash);
      const entry = position && resolveProofItem(position.chapter, position.id);
      loadProof(entry ?? DEFAULT_INITIAL_ITEM, position ?? {}).then(
        (loaded) => {
          if (request === revision) setInitial(loaded);
        },
        (error) => {
          if (request === revision) setLoadError(error);
        }
      );
    };

    window.addEventListener('hashchange', onHashChange);
    return () => {
      revision++;
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [initial]);

  if (loadError) throw loadError;
  return (
    <AuthProvider currentTheme={theme}>
      {initial ? (
        <WhiteboardApp initial={initial} theme={theme} setTheme={setTheme} />
      ) : (
        <p role="status">Loading proof…</p>
      )}
    </AuthProvider>
  );
}

function WhiteboardApp({
  initial,
  theme,
  setTheme,
}: {
  initial: LoadedProof;
  theme: ThemeMode;
  setTheme: React.Dispatch<React.SetStateAction<ThemeMode>>;
}) {
  const { user, profile, profileReady, profileError, retryProfile, incognito, savePreferences } =
    useAuth();

  // Interactive canvas parameter & board interaction state
  const [param, setParam] = useState<number>(initial.renderer?.slider?.defaultValue ?? 0);
  const [extra, setExtra] = useState<Record<string, number>>(
    initial.renderer?.defaultExtra ?? {}
  );
  const [zoom, setZoom] = useState<number>(() => loadSavedZoom());
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [tool, setTool] = useState<ToolMode>('drag');
  const [scribbleCount, setScribbleCount] = useState<number>(0);
  const [hoverTag, setHoverTag] = useState<string | null>(null);

  // Drawers, modals & atlas filter state
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [depsPopoverOpen, setDepsPopoverOpen] = useState<boolean>(false);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [settingsTab, setSettingsTab] = useState<SettingsTabId>('appearance');
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(
    () => typeof window !== 'undefined' && window.innerWidth <= 640
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterTag, setFilterTag] = useState<AtlasFilterTag>('All');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const canvasRef = useRef<WhiteboardCanvasHandle | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const focusAtlasSearch = useRef(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);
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

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 1900);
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

  const { progressMap, progressState, retryProgress, handleProgressUpdated } = useProofProgress({
    userUid: user?.uid,
    profileReady,
    profileError: Boolean(profileError),
    retryProfile,
    incognito,
    showToast,
  });

  const handleCloseDrawer = useCallback(() => setDrawerOpen(false), []);
  const handleStopPlaybackBridge = useCallback(() => stopPlaybackRef.current(), []);
  const handleProofCommitted = useCallback((target: LoadedProof) => {
    resetPlaybackForProofRef.current(target);
    setParam(target.renderer?.slider?.defaultValue ?? 0);
    setExtra(target.renderer?.defaultExtra ?? {});
    setPan({ x: 0, y: 0 });
    setHoverTag(null);
    setDepsPopoverOpen(false);
  }, []);

  const nav = useProofNavigation({
    initial,
    canvasRef,
    currentHashRef,
    currentStepRef,
    showToast,
    onStopPlayback: handleStopPlaybackBridge,
    onCloseDrawer: handleCloseDrawer,
    onProofCommitted: handleProofCommitted,
  });

  const playback = usePlaybackController({
    initial,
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
    const onResize = () => {
      if (window.innerWidth >= 768) setDockCollapsed(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty('--content-zoom', String(zoom));
    if (!incognito) saveZoom(zoom);
  }, [zoom, incognito]);

  useEffect(() => {
    if (!drawerOpen) focusAtlasSearch.current = false;
  }, [drawerOpen]);

  const handleZoomOut = useCallback(() => setZoom((curr) => stepZoomOut(curr)), []);
  const handleZoomIn = useCallback(() => setZoom((curr) => stepZoomIn(curr)), []);
  const handleResetZoom = useCallback(() => {
    setZoom(DEFAULT_ZOOM);
    setPan({ x: 0, y: 0 });
  }, []);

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

  const handleOpenSettings = useCallback((tab: SettingsTabId = 'appearance') => {
    setDrawerOpen(false);
    setNotesOpen(false);
    setDepsPopoverOpen(false);
    setSettingsTab(tab);
    setSettingsOpen(true);
  }, []);

  const handleFocusAtlasSearch = useCallback(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
      searchInputRef.current.select();
    } else {
      focusAtlasSearch.current = true;
      setDrawerOpen(true);
    }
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

  useWorkspaceShortcuts({
    settingsOpen,
    setSettingsOpen,
    drawerOpen,
    setDrawerOpen,
    notesOpen,
    setNotesOpen,
    depsPopoverOpen,
    setDepsPopoverOpen,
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

  return (
    <TheoremLinkProvider currentItem={nav.activeItem} onNavigate={handleNavigateInlineTheorem}>
      <main
        className={`whiteboard-stage ${showGrid ? `show-grid grid-${personalization.gridPattern}` : ''} ${notesOpen ? 'notes-open' : ''} ${dockCollapsed ? 'dock-collapsed' : ''}`}
      >
        {/* Dual Canvas Layers: #geometryCanvas + #scribbleCanvas */}
        <WhiteboardCanvas
          ref={canvasRef}
          proof={nav.liveModule}
          activeItemId={`${nav.activeItem.chapter}/${nav.activeItem.id}`}
          activeItemKey={toSafeItemKey(nav.activeItem.chapter, nav.activeItem.id)}
          persistInk={!incognito}
          visibleGeometry={nav.showGeometryCanvas}
          viewportWidthFraction={nav.isSplitMode ? 0.52 : 1}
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
          tool={tool}
          inkColor={inkColor}
          penWidthPx={getPenWidthPx(personalization.penWidth)}
          reducedMotion={personalization.reducedMotion}
          hoverTag={hoverTag}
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
            onSelectViewMode={handleSelectViewMode}
            onToggleDepsPopover={() => setDepsPopoverOpen((o) => !o)}
            onCloseDepsPopover={() => setDepsPopoverOpen(false)}
            onNavigateTarget={handleNavigateInlineTheorem}
          />
        )}

        {/* Interactive Algebraic Proof Whiteboard */}
        {nav.showAlgebraicPane && (
          <Suspense fallback={<p role="status">Loading…</p>}>
            <AlgebraicWhiteboard
              item={nav.activeItem}
              steps={playback.activeAlgebraicSteps}
              activeStepIdx={playback.clampedStepIdx}
              altSolIdx={nav.altSolIdx}
              practiceMode={playback.practiceMode}
              keyIdeaVisible={playback.keyIdeaVisible}
              solutionRevealed={playback.solutionRevealed}
              revealAllSteps={playback.revealAllSteps}
              hoverTag={hoverTag}
              splitMode={nav.isSplitMode}
              hasModeToggle={nav.isLiveItem && !drawerOpen}
              onSelectStep={playback.jumpToStep}
              onSelectAltSol={(idx) => {
                nav.setAltSolIdx(idx);
                playback.setStepIdx(0);
                playback.stopPlayback();
              }}
              onTogglePracticeMode={playback.handleTogglePractice}
              onShowKeyIdea={() => playback.setKeyIdeaVisible(true)}
              onStartStepping={playback.handleStartStepping}
              onRevealAll={playback.handleRevealAll}
              onNavigateRef={(refItem) => void nav.switchToItem(refItem, 0)}
            />
          </Suspense>
        )}

        {/* Chapter 12 Exam Command Center */}
        {nav.isCommandCenter && (
          <Suspense fallback={<p role="status">Loading…</p>}>
            <Chapter12CommandCenter
              key={`${nav.activeItem.chapter}-${nav.activeItem.id}`}
              initialTab={getCommandCenterInitialTab(nav.activeItem)}
              initialPyqFilter={
                nav.activeItem.id === 'cmi-pyq-index'
                  ? 'CMI'
                  : nav.activeItem.id === 'isi-pyq-index'
                    ? 'ISI'
                    : 'All'
              }
              splitMode={nav.isSplitMode}
              onNavigateItem={(target) => void nav.switchToItem(target, 0)}
            />
          </Suspense>
        )}

        {/* Top Floating Chrome */}
        <TopToolbar
          proof={{
            chapter: nav.activeItem.chapter,
            badge: nav.activeItem.badge,
            title: nav.activeItem.title,
          }}
          drawerOpen={drawerOpen}
          onToggleDrawer={() => {
            setDrawerOpen((o) => {
              const next = !o;
              if (next) {
                nav.setActiveChapterTab(nav.activeItem.chapter);
                if (window.innerWidth < 1180) setNotesOpen(false);
              }
              return next;
            });
          }}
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
          onSelectTool={setTool}
          inkColor={inkColor}
          onSelectInk={setInkColor}
          canUndo={scribbleCount > 0}
          onUndo={handleUndoScribble}
          onErase={() => canvasRef.current?.clearScribbles()}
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
          onToggleNotes={() => {
            setNotesOpen((o) => {
              const next = !o;
              if (next && window.innerWidth < 1180) setDrawerOpen(false);
              return next;
            });
          }}
          userDisplayName={
            user ? profile?.displayName || user.displayName || user.email || 'Signed in' : null
          }
          incognito={incognito}
          onAccountClick={() => handleOpenSettings('account')}
          settingsOpen={settingsOpen}
          onOpenSettings={() => handleOpenSettings('appearance')}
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

        {/* Notes Drawer */}
        {notesOpen && (
          <Suspense fallback={<p role="status">Loading…</p>}>
            <NotesDrawer
              open={notesOpen}
              activeItem={nav.activeItem}
              progressMap={progressMap}
              progressState={progressState}
              onRetryProgress={retryProgress}
              onClose={() => setNotesOpen(false)}
              onProgressUpdated={handleProgressUpdated}
              onSelectProofItem={(item) => {
                void nav.switchToItem(item, 0);
                showToast(`Opened ${item.badge}`);
              }}
            />
          </Suspense>
        )}

        {/* Collapsible 12-Chapter Atlas Drawer */}
        {drawerOpen && (
          <Suspense fallback={<p role="status">Loading…</p>}>
            <AtlasDrawer
              open={drawerOpen}
              activeChapterTab={nav.activeChapterTab}
              currentChapter={nav.activeItem.chapter}
              currentItemId={nav.activeItem.id}
              searchQuery={searchQuery}
              filterTag={filterTag}
              focusOnMount={focusAtlasSearch.current}
              searchInputRef={searchInputRef}
              onClose={() => setDrawerOpen(false)}
              onSelectChapterTab={nav.setActiveChapterTab}
              onChangeSearch={setSearchQuery}
              onChangeFilter={setFilterTag}
              onResetFilters={() => {
                setSearchQuery('');
                setFilterTag('All');
              }}
              onSelectItem={(item) => {
                void nav.switchToItem(item, 0);
                setDrawerOpen(false);
              }}
            />
          </Suspense>
        )}

        {/* Bottom Floating Story Dock */}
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
          hoverTag={hoverTag}
          collapsed={dockCollapsed}
          practiceMode={playback.practiceMode && !playback.useCanvasSteps}
          solutionRevealed={playback.solutionRevealed}
          revealAllSteps={playback.revealAllSteps}
          islandController={islandController}
          onToggleCollapse={() => setDockCollapsed((c) => !c)}
          onSelectStep={playback.jumpToStep}
          onPrevStep={playback.handlePrevStep}
          onNextStep={playback.handleNextStep}
          onTogglePlay={playback.handleTogglePlay}
          onReplay={playback.handleReplay}
          onCycleSpeed={playback.handleCycleSpeed}
          onChangeSpeed={setSpeed}
          onHoverTag={setHoverTag}
        />

        {/* Floating Workspace Zoom Control */}
        {!drawerOpen && (
          <ZoomIsland
            zoom={zoom}
            hasPanOffset={hasPanOffset}
            islandController={islandController}
            onZoomOut={handleZoomOut}
            onZoomIn={handleZoomIn}
            onResetZoom={handleResetZoom}
          />
        )}

        {/* Side-Edge Auto-Rotate Vertical Snap Ghost */}
        {islandSnapSide && (
          <div
            id="toolbarSnapPreview"
            className={`toolbar-snap-preview snap-${islandSnapSide}`}
            aria-hidden="true"
          >
            <span className="toolbar-snap-label">
              {islandSnapSide === 'left' ? 'Vertical Left' : 'Vertical Right'}
            </span>
          </div>
        )}

        {/* Quick Right-Click Floating Island Opacity & Color Tone Popover */}
        {islandContextMenu && (
          <IslandStylePopover
            islandId={islandContextMenu.id}
            anchorX={islandContextMenu.x}
            anchorY={islandContextMenu.y}
            settings={personalization}
            theme={theme}
            onUpdateIsland={handleUpdateIsland}
            onResetIsland={handleResetSingleIsland}
            onOpenAppearanceSettings={() => handleOpenSettings('appearance')}
            onClose={() => setIslandContextMenu(null)}
          />
        )}

        {/* Settings Page Modal */}
        {settingsOpen && (
          <Suspense fallback={null}>
            <SettingsModal
              open={settingsOpen}
              initialTab={settingsTab}
              onClose={() => setSettingsOpen(false)}
              settings={personalization}
              onUpdateSettings={handleUpdatePersonalization}
              onUpdateIsland={handleUpdateIsland}
              onResetIslandStyle={handleResetIslandStyle}
              onResetAllIslandLayouts={handleResetAllIslandLayouts}
              onPreviewIslandChange={setSettingsPreviewIsland}
              onResetSettings={handleResetPersonalization}
              theme={theme}
              onSelectSurfaceTheme={handleSelectSurfaceTheme}
            />
          </Suspense>
        )}

        <OfflineIndicator />

        {toastMsg && (
          <div className="copy-toast" role="status" aria-live="polite">
            {toastMsg}
          </div>
        )}
      </main>
    </TheoremLinkProvider>
  );
}
