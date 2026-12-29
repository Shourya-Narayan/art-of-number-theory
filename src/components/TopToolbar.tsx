import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Eraser,
  EyeOff,
  Grid2x2,
  Hand,
  Highlighter,
  History,
  Keyboard,
  Link2,
  Maximize2,
  Minimize2,
  Moon,
  PenTool,
  RotateCcw,
  Search,
  Settings,
  SlidersHorizontal,
  Sun,
  Undo2,
  UserCheck,
  UserCircle2,
  X,
} from 'lucide-react';
import { memo, useEffect, useRef, useState } from 'react';
import type { HistoryEntry } from '../engine/navHistory';
import { useFloatingIsland, type FloatingIslandController } from '../hooks/useFloatingIsland';
import type { InkColor, ThemeMode, ToolMode } from '../types/proof';
import { PWAInstallButton } from './PWAInstallButton';
import type { SettingsTabId } from './SettingsModal';
import { INK_SWATCHES, MobileToolbarSheets } from './toolbar/MobileToolbarSheets';

export interface TopToolbarProps {
  proof: { chapter: number; badge: string; title: string };
  drawerOpen: boolean;
  onToggleDrawer: () => void;
  onPrevProof: () => void;
  onNextProof: () => void;
  historyEntries: HistoryEntry[];
  historyIndex: number;
  canHistoryBack: boolean;
  canHistoryForward: boolean;
  onHistoryBack: () => void;
  onHistoryForward: () => void;
  onHistoryJump: (index: number) => void;
  onCopyLink: () => void;
  tool: ToolMode;
  onSelectTool: (t: ToolMode) => void;
  inkColor: InkColor;
  onSelectInk: (c: InkColor) => void;
  canUndo: boolean;
  onUndo: () => void;
  onErase: () => void;
  onReset: () => void;
  zoom: number;
  onZoomOut: () => void;
  onZoomIn: () => void;
  onResetZoom: () => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  notesOpen: boolean;
  onToggleNotes: () => void;
  userDisplayName: string | null;
  incognito: boolean;
  onAccountClick: () => void;
  settingsOpen: boolean;
  onOpenSettings: (tab?: SettingsTabId) => void;
  islandController: FloatingIslandController;
  isReadingOnly?: boolean;
  focusMode?: boolean;
  onToggleFocusMode?: () => void;
  onOpenCommandPalette?: () => void;
  onOpenShortcuts?: () => void;
}

export const TopToolbar = memo(function TopToolbar({
  proof,
  drawerOpen,
  onToggleDrawer,
  onPrevProof,
  onNextProof,
  historyEntries,
  historyIndex,
  canHistoryBack,
  canHistoryForward,
  onHistoryBack,
  onHistoryForward,
  onHistoryJump,
  onCopyLink,
  tool,
  onSelectTool,
  inkColor,
  onSelectInk,
  canUndo,
  onUndo,
  onErase,
  onReset,
  zoom,
  onZoomOut,
  onZoomIn,
  onResetZoom,
  showGrid,
  onToggleGrid,
  theme,
  onToggleTheme,
  notesOpen,
  onToggleNotes,
  userDisplayName,
  incognito,
  onAccountClick,
  settingsOpen,
  onOpenSettings,
  islandController,
  isReadingOnly = false,
  focusMode = false,
  onToggleFocusMode,
  onOpenCommandPalette,
  onOpenShortcuts,
}: TopToolbarProps) {
  const [historyOpen, setHistoryOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [annotateExpanded, setAnnotateExpanded] = useState(false);
  const historyMenuRef = useRef<HTMLDivElement | null>(null);
  const mobileHistorySheetRef = useRef<HTMLDivElement | null>(null);
  const mobileToolsRef = useRef<HTMLDivElement | null>(null);
  const mobileToolsSheetRef = useRef<HTMLDivElement | null>(null);

  const navIsland = useFloatingIsland<HTMLDivElement>('nav', islandController);
  const toolsIsland = useFloatingIsland<HTMLDivElement>('tools', islandController);
  const studioIsland = useFloatingIsland<HTMLDivElement>('studio', islandController);
  const controlsIsland = useFloatingIsland<HTMLDivElement>('controls', islandController);

  useEffect(() => {
    if (!historyOpen && !mobileToolsOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        historyOpen &&
        historyMenuRef.current &&
        !historyMenuRef.current.contains(target) &&
        !mobileHistorySheetRef.current?.contains(target)
      ) {
        setHistoryOpen(false);
      }
      if (
        mobileToolsOpen &&
        mobileToolsRef.current &&
        !mobileToolsRef.current.contains(target) &&
        !mobileToolsSheetRef.current?.contains(target)
      ) {
        setMobileToolsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHistoryOpen(false);
        setMobileToolsOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [historyOpen, mobileToolsOpen]);

  const prevVisited = canHistoryBack ? historyEntries[historyIndex - 1] : null;
  const nextVisited = canHistoryForward ? historyEntries[historyIndex + 1] : null;
  const shortAccountLabel = incognito
    ? 'Incognito'
    : userDisplayName
    ? userDisplayName.split(/\s+/)[0].slice(0, 12)
    : 'Sign in';
  const zoomModified = Math.abs(zoom - 1) > 0.005;
  const mobileToolsActive = mobileToolsOpen || tool !== 'drag' || zoomModified;
  const showFullTools = !isReadingOnly || annotateExpanded || tool !== 'drag';

  if (focusMode) {
    return (
      <header
        className="top-toolbar is-focus-toolbar"
        role="toolbar"
        aria-label="Focus reading controls"
      >
        <div className="top-toolbar-slot top-toolbar-left">
          <div id="navIsland" className="island left-island is-reading-calm">
            <button
              type="button"
              id="atlasToggleBtn"
              className={`tool-btn ${drawerOpen ? 'active' : ''}`}
              onClick={onToggleDrawer}
              title="Open Chapter Atlas (/ to search)"
              aria-expanded={drawerOpen}
            >
              <BookOpen size={15} />
              <span>Ch. {proof.chapter}</span>
            </button>

            <button
              type="button"
              className="tool-btn icon-only hide-phone"
              onClick={onPrevProof}
              title="Previous syllabus item ([)"
              aria-label="Previous item"
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              className="tool-btn nav-proof-title-btn"
              onClick={onToggleDrawer}
              title={`${proof.badge} · ${proof.title} (click to open Atlas)`}
            >
              <span className="shrink-0 font-bold truncate">{proof.badge}</span>
            </button>

            <button
              type="button"
              className="tool-btn icon-only hide-phone"
              onClick={onNextProof}
              title="Next syllabus item (])"
              aria-label="Next item"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="top-toolbar-slot top-toolbar-right">
          <div className="island controls-island is-reading-calm">
            <button
              type="button"
              id="themeToggleBtn"
              className="tool-btn icon-only"
              onClick={onToggleTheme}
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode (D)`}
              aria-label="Toggle Light/Dark theme"
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            </button>
            {onToggleFocusMode && (
              <button
                type="button"
                id="focusModeToggleBtn"
                className="tool-btn active"
                onClick={onToggleFocusMode}
                title="Exit Focus Mode (Z or Esc)"
                aria-pressed={true}
              >
                <Minimize2 size={14} />
                <span>Exit Focus</span>
              </button>
            )}
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
    <header
      className={`top-toolbar ${islandController.movableToolbar ? 'is-movable' : ''}`}
      role="toolbar"
      aria-label="Whiteboard controls"
    >
      {/* Slot 1: Left: Navigation Island */}
      <div className="top-toolbar-slot top-toolbar-left">
        <div
          id="navIsland"
          {...navIsland.props}
          className={`island left-island ${navIsland.className}`}
        >
          <button
            type="button"
            id="atlasToggleBtn"
            className={`tool-btn ${drawerOpen ? 'active' : ''}`}
            onClick={onToggleDrawer}
            title="Open Chapter Atlas (/ to search)"
            aria-expanded={drawerOpen}
          >
            <BookOpen size={15} />
            <span>Ch. {proof.chapter}</span>
          </button>

          <button
            type="button"
            className="tool-btn icon-only hide-phone"
            onClick={onPrevProof}
            title="Previous syllabus item ([)"
            aria-label="Previous item"
          >
            <ChevronLeft size={16} />
          </button>

          <button
            type="button"
            className="tool-btn nav-proof-title-btn"
            onClick={onToggleDrawer}
            title={`${proof.badge} · ${proof.title} (click to open Atlas)`}
          >
            <span className="shrink-0 font-bold truncate">{proof.badge}</span>
            <span className="nav-proof-full-title truncate text-[var(--muted)] font-medium">
              · {proof.title}
            </span>
          </button>

          <button
            type="button"
            className="tool-btn icon-only hide-phone"
            onClick={onNextProof}
            title="Next syllabus item (])"
            aria-label="Next item"
          >
            <ChevronRight size={16} />
          </button>

          <div className="tool-divider" />

          {/* Visited History Quick Switcher: Back, Recent Trail, Forward */}
          <div ref={historyMenuRef} className="history-group relative flex items-center gap-0.5">
            <button
              type="button"
              id="historyBackBtn"
              className="tool-btn icon-only"
              disabled={!canHistoryBack}
              onClick={onHistoryBack}
              title={
                prevVisited
                  ? `Back to #ch${prevVisited.chapter}/${prevVisited.id} · ${prevVisited.badge} (Alt+←)`
                  : 'No previous visited item (Alt+←)'
              }
              aria-label="Back to previous visited item"
            >
              <ArrowLeft size={15} />
            </button>

            <button
              type="button"
              id="historyTrailBtn"
              className={`tool-btn icon-only ${historyOpen ? 'active' : ''}`}
              disabled={historyEntries.length <= 1}
              onClick={() => {
                setMobileToolsOpen(false);
                setHistoryOpen((o) => !o);
              }}
              title={
                historyEntries.length > 1
                  ? `Recent visited tabs (${historyEntries.length})`
                  : 'Visited tabs trail'
              }
              aria-label="Visited tabs history"
              aria-expanded={historyOpen}
              aria-haspopup="menu"
            >
              <History size={15} />
            </button>

            <button
              type="button"
              id="historyForwardBtn"
              className="tool-btn icon-only hide-phone"
              disabled={!canHistoryForward}
              onClick={onHistoryForward}
              title={
                nextVisited
                  ? `Forward to #ch${nextVisited.chapter}/${nextVisited.id} · ${nextVisited.badge} (Alt+→)`
                  : 'No forward visited item (Alt+→)'
              }
              aria-label="Forward to next visited item"
            >
              <ArrowRight size={15} />
            </button>

            {historyOpen && historyEntries.length > 0 && (
              <div
                id="historyTrailMenu"
                role="menu"
                aria-label="Visited tabs history"
                className="hidden sm:flex bg-[var(--bg)] border border-[var(--island-border)] rounded-xl shadow-[0_14px_38px_rgba(15,23,42,0.18),0_2px_6px_rgba(15,23,42,0.08)] dark:shadow-[0_16px_42px_rgba(0,0,0,0.62)] absolute right-0 sm:left-0 sm:right-auto top-[42px] z-[60] w-[min(310px,calc(100vw-24px))] max-h-[340px] flex-col overflow-hidden"
              >
                <div className="px-3 py-2 border-b border-[var(--island-border)] flex items-center justify-between gap-2 shrink-0">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[var(--muted)]">
                    Visited Trail ({historyEntries.length})
                  </span>
                  <span className="text-[10.5px] font-semibold text-[var(--muted)]">
                    Alt+← / Alt+→
                  </span>
                </div>
                <div className="drawer-scroll p-1.5 flex flex-col gap-1">
                  {[...historyEntries]
                    .map((entry, idx) => ({ entry, idx }))
                    .reverse()
                    .map(({ entry, idx }) => {
                      const isCurrent = idx === historyIndex;
                      const relation =
                        idx < historyIndex ? 'Back' : idx > historyIndex ? 'Fwd' : 'Now';
                      return (
                        <button
                          key={`${entry.chapter}-${entry.id}-${idx}`}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            onHistoryJump(idx);
                            setHistoryOpen(false);
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-lg border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                            isCurrent
                              ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                              : 'bg-transparent border-transparent hover:bg-[var(--btn-hover)] text-[var(--ink)]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-[12px] font-bold truncate">
                              Ch.{entry.chapter} · {entry.badge}{' '}
                              <span className="font-medium text-[var(--muted)]">
                                · {entry.title}
                              </span>
                            </div>
                            <div className="text-[10.5px] text-[var(--muted)] truncate">
                              #ch{entry.chapter}/{entry.id}
                            </div>
                          </div>
                          <span
                            className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              isCurrent
                                ? 'bg-[var(--accent)] text-white'
                                : 'bg-[var(--chip-bg)] text-[var(--muted)] border border-[var(--chip-border)]'
                            }`}
                          >
                            {relation}
                          </span>
                        </button>
                      );
                    })}
                </div>
              </div>
            )}
          </div>

          <div className="tool-divider hide-phone" />

          <button
            type="button"
            id="copyLinkBtn"
            className="tool-btn icon-only hide-phone"
            onClick={onCopyLink}
            title="Copy deep link (C)"
            aria-label="Copy deep link"
          >
            <Link2 size={15} />
          </button>

          <button
            type="button"
            id="commandPaletteBtn"
            className="tool-btn hide-phone"
            onClick={() => {
              setHistoryOpen(false);
              setMobileToolsOpen(false);
              (onOpenCommandPalette ?? onToggleDrawer)();
            }}
            title="Quick search & commands (Ctrl+K or /)"
            aria-label="Open quick search"
          >
            <Search size={14} />
            <span className="search-btn-label text-[var(--muted)]">Search</span>
            <kbd className="search-btn-kbd items-center px-1.5 py-0.5 rounded bg-[var(--chip-bg)] border border-[var(--chip-border)] text-[10px] font-bold text-[var(--muted)] leading-none">
              /
            </kbd>
          </button>
        </div>
      </div>

      {/* Slot 2: Center: Drawing Tools Island (only shown in Visual mode or when Annotate is actively opened, so it never floats over reading text) */}
      <div className="top-toolbar-slot top-toolbar-center">
        {showFullTools && (
          <div
            id="toolsIsland"
            {...toolsIsland.props}
            className={`island center-island ${toolsIsland.className}`}
          >
            <button
              type="button"
              className={`tool-btn ${tool === 'drag' ? 'active' : ''}`}
              onClick={() => onSelectTool('drag')}
              title="Drag handles & click nodes (1)"
              aria-label="Drag"
            >
              <Hand size={15} />
              <span className="btn-text">Drag</span>
            </button>

            <button
              type="button"
              className={`tool-btn ${tool === 'highlight' ? 'active' : ''}`}
              onClick={() => onSelectTool('highlight')}
              title="Highlighter chisel (2)"
              aria-label="Highlight"
            >
              <Highlighter size={15} />
              <span className="btn-text">Highlight</span>
            </button>

            <button
              type="button"
              className={`tool-btn ${tool === 'pen' ? 'active' : ''}`}
              onClick={() => onSelectTool('pen')}
              title="Marker pen (3)"
              aria-label="Pen"
            >
              <PenTool size={15} />
              <span className="btn-text">Pen</span>
            </button>

            <div className="tool-divider" />

            <div className="ink-swatch-group flex items-center gap-1.5 px-1" role="radiogroup" aria-label="Ink color">
              {INK_SWATCHES.map((sw) => (
                <button
                  key={sw.id}
                  type="button"
                  className={`ink-swatch ${inkColor === sw.id ? 'active' : ''}`}
                  style={{ backgroundColor: theme === 'dark' ? sw.dark : sw.light }}
                  onClick={() => onSelectInk(sw.id)}
                  title={sw.label}
                  aria-label={sw.label}
                  aria-checked={inkColor === sw.id}
                  role="radio"
                />
              ))}
            </div>

            <div className="tool-divider" />

            <button
              type="button"
              className="tool-btn"
              onClick={onUndo}
              disabled={!canUndo}
              title="Undo scribble (Ctrl+Z)"
              aria-label="Undo scribble"
            >
              <Undo2 size={15} />
              <span className="btn-text">Undo</span>
            </button>

            <button
              type="button"
              className="tool-btn"
              onClick={onErase}
              disabled={!canUndo}
              title="Clear scribbles"
              aria-label="Erase scribbles"
            >
              <Eraser size={15} />
              <span className="btn-text">Erase</span>
            </button>

            <button
              type="button"
              className="tool-btn"
              onClick={onReset}
              title="Reset proof & clear ink (R)"
              aria-label="Reset proof"
            >
              <RotateCcw size={15} />
              <span className="btn-text">Reset</span>
            </button>

            {isReadingOnly && (
              <>
                <div className="tool-divider" />
                <button
                  type="button"
                  id="annotateCloseBtn"
                  className="tool-btn icon-only annotate-close-btn"
                  onClick={() => {
                    onSelectTool('drag');
                    setAnnotateExpanded(false);
                  }}
                  title="Hide drawing tools"
                  aria-label="Hide drawing tools"
                >
                  <X size={14} />
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Slot 3: Right: Split into two independent floating islands: Notes & Account + Display Controls */}
      <div className="top-toolbar-slot top-toolbar-right">
        {/* Island 3a: Notes & Account */}
        <div
          id="studioIsland"
          {...studioIsland.props}
          ref={(el) => {
            mobileToolsRef.current = el;
            studioIsland.ref.current = el;
          }}
          className={`island studio-island relative ${studioIsland.className}`}
        >
          <button
            type="button"
            id="mobileToolsBtn"
            className={`tool-btn icon-only show-phone-only ${mobileToolsActive ? 'active' : ''}`}
            onClick={() => {
              setHistoryOpen(false);
              setMobileToolsOpen((o) => !o);
            }}
            title="Tools, Zoom & Quick Actions"
            aria-label="Open mobile tools and zoom"
            aria-expanded={mobileToolsOpen}
            aria-haspopup="dialog"
          >
            <SlidersHorizontal size={15} />
          </button>

          <button
            type="button"
            id="notesToggleBtn"
            className={`tool-btn ${notesOpen ? 'active' : ''}`}
            onClick={onToggleNotes}
            title="Open Notes, Bookmarks & Mastery Progress"
            aria-expanded={notesOpen}
            aria-label="Notes"
          >
            <BookmarkCheck size={15} />
            <span className="studio-label">Notes</span>
          </button>

          <button
            type="button"
            id="accountToggleBtn"
            className={`tool-btn account-btn ${userDisplayName || incognito ? 'active' : ''}`}
            onClick={incognito ? () => onOpenSettings('account') : onAccountClick}
            title={
              incognito
                ? 'Incognito session active (click for Account & Privacy settings)'
                : userDisplayName
                ? `Signed in as ${userDisplayName} (open Account settings)`
                : 'Sign in with Google to sync progress & notes'
            }
            aria-label={
              incognito
                ? 'Incognito mode active'
                : userDisplayName
                ? `Account: ${userDisplayName}`
                : 'Sign in with Google'
            }
          >
            {incognito ? (
              <EyeOff size={15} />
            ) : userDisplayName ? (
              <UserCheck size={15} />
            ) : (
              <UserCircle2 size={15} />
            )}
            <span className="account-label">{shortAccountLabel}</span>
          </button>

          <div className="hide-phone">
            <PWAInstallButton compact />
          </div>
        </div>

        {/* Island 3b: Display & Settings Controls (Annotate in reading mode, Focus, Grid, Theme, Shortcuts, Settings) */}
        <div
          id="controlsIsland"
          {...controlsIsland.props}
          className={`island controls-island ${controlsIsland.className}`}
        >
          {isReadingOnly && !showFullTools && (
            <button
              type="button"
              id="annotateToggleBtn"
              className="tool-btn icon-only hide-phone relative"
              onClick={() => setAnnotateExpanded(true)}
              title="Open drawing & highlight tools (2 Highlight, 3 Pen)"
              aria-label="Open drawing tools"
              aria-expanded={false}
            >
              <PenTool size={15} />
              {canUndo && (
                <span
                  className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                  aria-label="Proof has ink annotations"
                />
              )}
            </button>
          )}

          {onToggleFocusMode && (
            <button
              type="button"
              id="focusModeToggleBtn"
              className="tool-btn icon-only hide-phone"
              onClick={onToggleFocusMode}
              title="Focus reading mode: hide peripheral chrome (Z)"
              aria-label="Enter Focus reading mode"
              aria-pressed={false}
            >
              <Maximize2 size={15} />
            </button>
          )}

          <button
            type="button"
            id="gridToggleBtn"
            className={`tool-btn icon-only hide-phone ${showGrid ? 'active' : ''}`}
            onClick={onToggleGrid}
            title="Toggle background grid (G)"
            aria-label="Toggle background grid"
            aria-pressed={showGrid}
          >
            <Grid2x2 size={16} />
          </button>

          <button
            type="button"
            id="themeToggleBtn"
            className="tool-btn icon-only"
            onClick={onToggleTheme}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode (D)`}
            aria-label="Toggle Light/Dark theme"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          {onOpenShortcuts && (
            <button
              type="button"
              id="shortcutsHelpBtn"
              className="tool-btn icon-only hide-phone"
              onClick={() => {
                setHistoryOpen(false);
                setMobileToolsOpen(false);
                onOpenShortcuts();
              }}
              title="Keyboard shortcuts (?)"
              aria-label="Keyboard shortcuts"
            >
              <Keyboard size={15} />
            </button>
          )}

          <button
            type="button"
            id="settingsToggleBtn"
            className={`tool-btn icon-only ${settingsOpen ? 'active' : ''}`}
            onClick={() => {
              setHistoryOpen(false);
              setMobileToolsOpen(false);
              onOpenSettings('appearance');
            }}
            title="Settings & Personalizations"
            aria-label="Open settings"
            aria-expanded={settingsOpen}
          >
            <Settings size={16} />
          </button>
        </div>
      </div>
    </header>

      <MobileToolbarSheets
        historyOpen={historyOpen}
        mobileToolsOpen={mobileToolsOpen}
        historyEntries={historyEntries}
        historyIndex={historyIndex}
        canHistoryForward={canHistoryForward}
        nextVisited={nextVisited}
        mobileHistorySheetRef={mobileHistorySheetRef}
        mobileToolsSheetRef={mobileToolsSheetRef}
        tool={tool}
        inkColor={inkColor}
        theme={theme}
        canUndo={canUndo}
        zoom={zoom}
        zoomModified={zoomModified}
        showGrid={showGrid}
        onCloseHistory={() => setHistoryOpen(false)}
        onCloseMobileTools={() => setMobileToolsOpen(false)}
        onHistoryJump={onHistoryJump}
        onHistoryForward={onHistoryForward}
        onZoomOut={onZoomOut}
        onZoomIn={onZoomIn}
        onResetZoom={onResetZoom}
        onSelectTool={onSelectTool}
        onSelectInk={onSelectInk}
        onUndo={onUndo}
        onErase={onErase}
        onReset={onReset}
        onPrevProof={onPrevProof}
        onNextProof={onNextProof}
        onToggleGrid={onToggleGrid}
        onCopyLink={onCopyLink}
        onOpenSettings={onOpenSettings}
      />
    </>
  );
});
