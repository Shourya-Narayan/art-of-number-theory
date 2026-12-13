import { lazy, Suspense, type RefObject } from 'react';
import type { AtlasFilterTag, ProofItemData, ProofSummary } from '../data/types';
import type {
  FloatingIslandConfig,
  FloatingIslandId,
  PersonalizationSettings,
  SurfaceThemeId,
} from '../engine/personalization';
import type { ProofProgressDoc } from '../lib/studyStore';
import type { ThemeMode } from '../types/proof';
import { IslandStylePopover } from './IslandStylePopover';
import { OfflineIndicator } from './OfflineIndicator';
import type { SettingsTabId } from './SettingsModal';

const AtlasDrawer = lazy(() =>
  import('./AtlasDrawer').then((m) => ({ default: m.AtlasDrawer }))
);
const NotesDrawer = lazy(() =>
  import('./NotesDrawer').then((m) => ({ default: m.NotesDrawer }))
);
const SettingsModal = lazy(() =>
  import('./SettingsModal').then((m) => ({ default: m.SettingsModal }))
);

interface WorkspaceOverlaysProps {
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
  onProgressUpdated: (doc: ProofProgressDoc) => void;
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
}

/** Lazy-loaded drawers, settings dialog, snap preview, connectivity badge, and transient toast overlays. */
export function WorkspaceOverlays({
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
}: WorkspaceOverlaysProps) {
  return (
    <>
      {notesOpen && (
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
          />
        </Suspense>
      )}

      {drawerOpen && (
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
            onClose={onCloseDrawer}
            onSelectChapterTab={onSelectChapterTab}
            onChangeSearch={onChangeSearch}
            onChangeFilter={onChangeFilter}
            onResetFilters={onResetFilters}
            onSelectItem={onSelectAtlasItem}
          />
        </Suspense>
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
          />
        </Suspense>
      )}

      <OfflineIndicator />

      {toastMsg && (
        <div className="copy-toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </>
  );
}
