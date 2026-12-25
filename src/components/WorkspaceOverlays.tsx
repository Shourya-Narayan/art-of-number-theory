import { memo, Suspense, useCallback, type RefObject } from 'react';
import type { ContentId } from '../data/contentIdentity';
import type { AtlasFilterTag, ProofItemData, ProofSummary } from '../data/types';
import type { StudyOrderMode } from '../engine/studyArcs';
import type {
  ConfidenceLevel,
  ItemLearningSummary,
  LearningEvent,
} from '../engine/learningHistory';
import type { HistoryEntry } from '../engine/navHistory';
import type { GuidedSessionPreset } from '../engine/learningSession';
import type { CreateCustomGuidedSessionParams } from '../engine/sessionLifecycle';
import type {
  FloatingIslandConfig,
  FloatingIslandId,
  PersonalizationSettings,
  SurfaceThemeId,
} from '../engine/personalization';
import type { ProofProgressDoc } from '../lib/studyStore';
import type { UseProofProgressResult } from '../hooks/useProofProgress';
import type { ThemeMode } from '../types/proof';
import { ChunkBoundary, ChunkFallbackNotice, createRetryableLazy } from './ChunkBoundary';
import { IslandStylePopover } from './IslandStylePopover';
import { OfflineIndicator } from './OfflineIndicator';
import type { SettingsTabId } from './SettingsModal';
import type { LearningHistoryStats } from './settings/AccountTab';

const AtlasDrawer = createRetryableLazy(() =>
  import('./AtlasDrawer').then((m) => ({ default: m.AtlasDrawer }))
);
const NotesDrawer = createRetryableLazy(() =>
  import('./NotesDrawer').then((m) => ({ default: m.NotesDrawer }))
);
const SettingsModal = createRetryableLazy(() =>
  import('./SettingsModal').then((m) => ({ default: m.SettingsModal }))
);
const CommandPaletteModal = createRetryableLazy(() =>
  import('./CommandPaletteModal').then((m) => ({ default: m.CommandPaletteModal }))
);
const KeyboardShortcutsModal = createRetryableLazy(() =>
  import('./KeyboardShortcutsModal').then((m) => ({ default: m.KeyboardShortcutsModal }))
);

export interface WorkspaceOverlaysProps {
  activeItem: ProofItemData;
  activeChapterTab: number;
  notesOpen: boolean;
  drawerOpen: boolean;
  settingsOpen: boolean;
  settingsTab: SettingsTabId;
  searchQuery: string;
  filterTag: AtlasFilterTag;
  focusSearchOnMount: boolean;
  searchInputRef: RefObject<HTMLInputElement | null>;
  progressMap: Record<string, ProofProgressDoc>;
  progressState: 'loading' | 'ready' | 'error';
  islandSnapSide: 'left' | 'right' | null;
  islandContextMenu: { id: FloatingIslandId; x: number; y: number } | null;
  personalization: PersonalizationSettings;
  theme: ThemeMode;
  toastMsg: string | null;
  onRetryProgress: () => void;
  onProgressUpdated: UseProofProgressResult['handleProgressUpdated'];
  onSelectChapterTab: (ch: number) => void;
  onChangeSearch: (q: string) => void;
  onChangeFilter: (tag: AtlasFilterTag) => void;
  onResetFilters: () => void;
  onCloseNotes: () => void;
  onCloseDrawer: () => void;
  onCloseSettings: () => void;
  onCloseContextMenu: () => void;
  onSelectNoteItem: (item: ProofSummary) => void;
  onSelectAtlasItem: (item: ProofSummary) => void;
  onUpdateSettings: (patch: Partial<PersonalizationSettings>) => void;
  onUpdateIsland: (id: FloatingIslandId, patch: Partial<FloatingIslandConfig>) => void;
  onResetSingleIsland: (id: FloatingIslandId) => void;
  onResetIslandStyle: (id: FloatingIslandId | 'all') => void;
  onResetAllIslandLayouts: () => void;
  onPreviewIslandChange: (id: FloatingIslandId | 'all' | null) => void;
  onResetSettings: () => void;
  onSelectSurfaceTheme: (id: SurfaceThemeId) => void;
  onOpenAppearanceSettings: () => void;
  learningSummaries?: Readonly<Record<ContentId, ItemLearningSummary>>;
  learningEvents?: readonly LearningEvent[];
  onRecordConfidence?: (confidence: ConfidenceLevel) => void;
  learningHistoryStats?: LearningHistoryStats;
  pendingSyncCount?: number;
  pendingProgressSyncCount?: number;
  isSyncingCloud?: boolean;
  syncBlocked?: boolean;
  progressSyncError?: boolean;
  progressSyncLoading?: boolean;
  onSyncNow?: () => void;
  onExportLearningHistory?: () => void;
  onClearLearningHistory?: () => void;
  guidedSessionActive?: boolean;
  onStartGuidedSession?: (
    preset: GuidedSessionPreset,
    options?: { activeChapter?: number; targetItem?: ProofSummary }
  ) => void;
  onStartCustomSession?: (params: CreateCustomGuidedSessionParams) => void;
  onOpenConceptSearch?: (query: string) => void;
  commandPaletteOpen?: boolean;
  onCloseCommandPalette?: () => void;
  shortcutsOpen?: boolean;
  onCloseShortcuts?: () => void;
  historyEntries?: readonly HistoryEntry[];
  isLiveItem?: boolean;
  practiceMode?: boolean;
  onTogglePractice?: () => void;
  onCycleLiveViewMode?: () => void;
  onToggleTheme?: () => void;
  onToggleGrid?: () => void;
  onOpenNotes?: () => void;
  onOpenShortcuts?: () => void;
  onOpenChapter12?: () => void;
}

/** Lazy-loaded drawers, settings dialog, snap preview, connectivity badge, and transient toast overlays. */
export const WorkspaceOverlays = memo(function WorkspaceOverlays({
  activeItem,
  activeChapterTab,
  notesOpen,
  drawerOpen,
  settingsOpen,
  settingsTab,
  searchQuery,
  filterTag,
  focusSearchOnMount,
  searchInputRef,
  progressMap,
  progressState,
  islandSnapSide,
  islandContextMenu,
  personalization,
  theme,
  toastMsg,
  onRetryProgress,
  onProgressUpdated,
  onSelectChapterTab,
  onChangeSearch,
  onChangeFilter,
  onResetFilters,
  onCloseNotes,
  onCloseDrawer,
  onCloseSettings,
  onCloseContextMenu,
  onSelectNoteItem,
  onSelectAtlasItem,
  onUpdateSettings,
  onUpdateIsland,
  onResetSingleIsland,
  onResetIslandStyle,
  onResetAllIslandLayouts,
  onPreviewIslandChange,
  onResetSettings,
  onSelectSurfaceTheme,
  onOpenAppearanceSettings,
  learningSummaries,
  learningEvents,
  onRecordConfidence,
  learningHistoryStats,
  pendingSyncCount = 0,
  pendingProgressSyncCount = 0,
  isSyncingCloud = false,
  syncBlocked = false,
  progressSyncError,
  progressSyncLoading,
  onSyncNow,
  onExportLearningHistory,
  onClearLearningHistory,
  guidedSessionActive,
  onStartGuidedSession,
  onStartCustomSession,
  onOpenConceptSearch,
  commandPaletteOpen = false,
  onCloseCommandPalette,
  shortcutsOpen = false,
  onCloseShortcuts,
  historyEntries,
  isLiveItem = false,
  practiceMode = false,
  onTogglePractice,
  onCycleLiveViewMode,
  onToggleTheme,
  onToggleGrid,
  onOpenNotes,
  onOpenShortcuts,
  onOpenChapter12,
}: WorkspaceOverlaysProps) {
  const effectiveProgressSyncError = progressSyncError ?? progressState === 'error';
  const effectiveProgressSyncLoading = progressSyncLoading ?? progressState === 'loading';
  const effectiveSyncBlocked = Boolean(syncBlocked || learningHistoryStats?.cloudEventsBlocked);
  const effectiveHistorySyncError = Boolean(learningHistoryStats?.syncError);
  // App only supplies a sync action to signed-in learners. Stale queue or
  // error props during sign-out must never re-enable the cloud controls.
  const isGuestSession = !onSyncNow;
  const indicatorPendingSyncCount = isGuestSession ? 0 : pendingSyncCount;
  const indicatorPendingProgressCount = isGuestSession ? 0 : pendingProgressSyncCount;
  const handleChangeStudyOrderMode = useCallback(
    (studyOrderMode: StudyOrderMode) => onUpdateSettings({ studyOrderMode }),
    [onUpdateSettings]
  );
  const hasInitialHistorySync =
    !onSyncNow || !learningHistoryStats ? true : learningHistoryStats.lastSyncedAtMs !== null;
  return (
    <>
      {notesOpen && (
        <ChunkBoundary
          onReset={NotesDrawer.reset}
          fallback={({ error, isChunkError, isOffline, retry }) => (
            <aside
              id="notesDrawer"
              aria-label="Notes unavailable"
              className="mobile-bottom-sheet fixed right-[14px] bottom-[14px] w-[min(440px,calc(100vw-24px))] z-[46] rounded-[16px] border border-[var(--island-border)] p-4 flex flex-col justify-center"
              style={{
                top: 'var(--toolbar-bottom)',
                background: 'var(--drawer-bg)',
                boxShadow: '0 18px 48px rgba(15, 23, 42, 0.22)',
              }}
            >
              <ChunkFallbackNotice
                feature="Notes"
                error={error}
                isChunkError={isChunkError}
                isOffline={isOffline}
                onRetry={retry}
                onClose={onCloseNotes}
              />
            </aside>
          )}
        >
          <Suspense fallback={<p role="status">Loading…</p>}>
            <NotesDrawer
              open={notesOpen}
              activeItem={activeItem}
              progressMap={progressMap}
              progressState={progressState}
              onRetryProgress={onRetryProgress}
              onClose={onCloseNotes}
              onProgressUpdated={onProgressUpdated}
              onSelectProofItem={onSelectNoteItem}
              learningSummaries={learningSummaries}
              learningEvents={learningEvents}
              onRecordConfidence={onRecordConfidence}
              onStartCustomSession={onStartCustomSession}
              onOpenConceptSearch={onOpenConceptSearch}
            />
          </Suspense>
        </ChunkBoundary>
      )}

      {drawerOpen && (
        <ChunkBoundary
          onReset={AtlasDrawer.reset}
          fallback={({ error, isChunkError, isOffline, retry }) => (
            <aside
              id="atlasDrawer"
              aria-label="Atlas unavailable"
              className="mobile-bottom-sheet p-4 justify-center"
            >
              <ChunkFallbackNotice
                feature="Atlas"
                error={error}
                isChunkError={isChunkError}
                isOffline={isOffline}
                onRetry={retry}
                onClose={onCloseDrawer}
              />
            </aside>
          )}
        >
          <Suspense fallback={<p role="status">Loading…</p>}>
            <AtlasDrawer
              open={drawerOpen}
              activeChapterTab={activeChapterTab}
              currentChapter={activeItem.chapter}
              currentItemId={activeItem.id}
              searchQuery={searchQuery}
              filterTag={filterTag}
              focusOnMount={focusSearchOnMount}
              searchInputRef={searchInputRef}
              learningSummaries={learningSummaries}
              progressMap={progressMap}
              studyOrderMode={personalization.studyOrderMode}
              onChangeStudyOrderMode={handleChangeStudyOrderMode}
              activeSessionActive={guidedSessionActive}
              onStartGuidedSession={onStartGuidedSession}
              onClose={onCloseDrawer}
              onSelectChapterTab={onSelectChapterTab}
              onChangeSearch={onChangeSearch}
              onChangeFilter={onChangeFilter}
              onResetFilters={onResetFilters}
              onSelectItem={onSelectAtlasItem}
            />
          </Suspense>
        </ChunkBoundary>
      )}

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

      {islandContextMenu && (
        <IslandStylePopover
          islandId={islandContextMenu.id}
          anchorX={islandContextMenu.x}
          anchorY={islandContextMenu.y}
          settings={personalization}
          theme={theme}
          onUpdateIsland={onUpdateIsland}
          onResetIsland={onResetSingleIsland}
          onOpenAppearanceSettings={onOpenAppearanceSettings}
          onClose={onCloseContextMenu}
        />
      )}

      {settingsOpen && (
        <ChunkBoundary
          onReset={SettingsModal.reset}
          fallback={({ error, isChunkError, isOffline, retry }) => (
            <div
              id="settingsModal"
              className="fixed inset-0 z-[75] flex items-end sm:items-center justify-center sm:p-5"
              role="dialog"
              aria-modal="true"
              aria-label="Settings unavailable"
            >
              <div
                className="fixed inset-0 bg-slate-950/45 dark:bg-black/65 backdrop-blur-[3px]"
                aria-hidden="true"
                onClick={onCloseSettings}
              />
              <div className="relative z-10 w-full sm:w-[min(92vw,440px)] rounded-t-2xl sm:rounded-2xl border border-[var(--island-border)] bg-[var(--drawer-bg)] p-5 shadow-[0_24px_64px_rgba(15,23,42,0.28)]">
                <ChunkFallbackNotice
                  feature="Settings"
                  error={error}
                  isChunkError={isChunkError}
                  isOffline={isOffline}
                  onRetry={retry}
                  onClose={onCloseSettings}
                />
              </div>
            </div>
          )}
        >
          <Suspense fallback={null}>
            <SettingsModal
              open={settingsOpen}
              initialTab={settingsTab}
              onClose={onCloseSettings}
              settings={personalization}
              onUpdateSettings={onUpdateSettings}
              onUpdateIsland={onUpdateIsland}
              onResetIslandStyle={onResetIslandStyle}
              onResetAllIslandLayouts={onResetAllIslandLayouts}
              onPreviewIslandChange={onPreviewIslandChange}
              onResetSettings={onResetSettings}
              theme={theme}
              onSelectSurfaceTheme={onSelectSurfaceTheme}
              learningHistoryStats={learningHistoryStats}
              pendingProgressSyncCount={pendingProgressSyncCount}
              isSyncingCloud={isSyncingCloud}
              syncBlocked={effectiveSyncBlocked}
              progressSyncError={effectiveProgressSyncError}
              progressSyncLoading={effectiveProgressSyncLoading}
              onSyncNow={onSyncNow}
              onRetryProgress={onRetryProgress}
              onExportLearningHistory={onExportLearningHistory}
              onClearLearningHistory={onClearLearningHistory}
            />
          </Suspense>
        </ChunkBoundary>
      )}

      {commandPaletteOpen && onCloseCommandPalette && (
        <ChunkBoundary
          onReset={CommandPaletteModal.reset}
          fallback={({ error, isChunkError, isOffline, retry }) => (
            <div
              className="fixed inset-0 z-[75] flex items-start justify-center pt-[12vh] px-3"
              role="dialog"
              aria-modal="true"
              aria-label="Command palette unavailable"
            >
              <div
                className="fixed inset-0 bg-slate-950/45 dark:bg-black/65 backdrop-blur-[3px]"
                aria-hidden="true"
                onClick={onCloseCommandPalette}
              />
              <div className="relative z-10 w-full max-w-[440px] rounded-2xl border border-[var(--island-border)] bg-[var(--drawer-bg)] p-5 shadow-[0_24px_64px_rgba(15,23,42,0.28)]">
                <ChunkFallbackNotice
                  feature="Command palette"
                  error={error}
                  isChunkError={isChunkError}
                  isOffline={isOffline}
                  onRetry={retry}
                  onClose={onCloseCommandPalette}
                />
              </div>
            </div>
          )}
        >
          <Suspense fallback={null}>
            <CommandPaletteModal
              open={commandPaletteOpen}
              onClose={onCloseCommandPalette}
              onSelectItem={onSelectAtlasItem}
              historyEntries={historyEntries}
              currentChapter={activeItem.chapter}
              isLiveItem={isLiveItem}
              practiceMode={practiceMode}
              onTogglePractice={onTogglePractice}
              onCycleLiveViewMode={onCycleLiveViewMode}
              onToggleTheme={onToggleTheme}
              onToggleGrid={onToggleGrid}
              onOpenNotes={onOpenNotes}
              onOpenSettings={onOpenAppearanceSettings}
              onOpenShortcuts={onOpenShortcuts}
              onOpenChapter12={onOpenChapter12}
            />
          </Suspense>
        </ChunkBoundary>
      )}

      {shortcutsOpen && onCloseShortcuts && (
        <ChunkBoundary
          onReset={KeyboardShortcutsModal.reset}
          fallback={({ error, isChunkError, isOffline, retry }) => (
            <div
              className="fixed inset-0 z-[75] flex items-center justify-center p-3"
              role="dialog"
              aria-modal="true"
              aria-label="Keyboard shortcuts unavailable"
            >
              <div
                className="fixed inset-0 bg-slate-950/45 dark:bg-black/65 backdrop-blur-[3px]"
                aria-hidden="true"
                onClick={onCloseShortcuts}
              />
              <div className="relative z-10 w-full max-w-[440px] rounded-2xl border border-[var(--island-border)] bg-[var(--drawer-bg)] p-5 shadow-[0_24px_64px_rgba(15,23,42,0.28)]">
                <ChunkFallbackNotice
                  feature="Keyboard shortcuts"
                  error={error}
                  isChunkError={isChunkError}
                  isOffline={isOffline}
                  onRetry={retry}
                  onClose={onCloseShortcuts}
                />
              </div>
            </div>
          )}
        >
          <Suspense fallback={null}>
            <KeyboardShortcutsModal open={shortcutsOpen} onClose={onCloseShortcuts} />
          </Suspense>
        </ChunkBoundary>
      )}

      <OfflineIndicator
        pendingSyncCount={indicatorPendingSyncCount}
        pendingProgressSyncCount={indicatorPendingProgressCount}
        isSyncing={isGuestSession ? false : isSyncingCloud}
        syncBlocked={isGuestSession ? false : effectiveSyncBlocked}
        progressSyncLoading={isGuestSession ? false : effectiveProgressSyncLoading}
        progressSyncError={isGuestSession ? false : effectiveProgressSyncError}
        historySyncError={isGuestSession ? false : effectiveHistorySyncError}
        hasInitialSync={isGuestSession ? true : hasInitialHistorySync}
        isGuest={isGuestSession}
        onSyncNow={isGuestSession ? undefined : onSyncNow}
        onRetryProgress={isGuestSession ? undefined : onRetryProgress}
      />

      {toastMsg && (
        <div className="copy-toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </>
  );
});
