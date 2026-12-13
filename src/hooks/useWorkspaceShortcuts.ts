import { useEffect } from 'react';
import type { LiveViewMode } from '../data/types';
import type { ToolMode } from '../types/proof';

interface UseWorkspaceShortcutsOptions {
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  notesOpen: boolean;
  setNotesOpen: (open: boolean) => void;
  depsPopoverOpen: boolean;
  setDepsPopoverOpen: (open: boolean) => void;
  isLiveItem: boolean;
  liveViewMode: LiveViewMode;
  onUndoScribble: () => void;
  onZoomOut: () => void;
  onZoomIn: () => void;
  onResetZoom: () => void;
  onHistoryBack: () => void;
  onHistoryForward: () => void;
  onFocusAtlasSearch: () => void;
  onCycleLiveViewMode: () => void;
  onTogglePractice: () => void;
  onStepChapter: (delta: number) => void;
  onPrevProof: () => void;
  onNextProof: () => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  onTogglePlay: () => void;
  onCycleSpeed: () => void;
  onNudgeSpeed: (delta: number) => void;
  onCopyLink: () => void;
  onSelectTool: (tool: ToolMode) => void;
  onToggleLightDark: () => void;
  onToggleGrid: () => void;
  onReset: () => void;
}

/**
 * Registers global keyboard shortcuts and Alt+Scroll zoom controls for the whiteboard workspace.
 */
export function useWorkspaceShortcuts({
  settingsOpen,
  setSettingsOpen,
  drawerOpen,
  setDrawerOpen,
  notesOpen,
  setNotesOpen,
  depsPopoverOpen,
  setDepsPopoverOpen,
  isLiveItem,
  liveViewMode,
  onUndoScribble,
  onZoomOut,
  onZoomIn,
  onResetZoom,
  onHistoryBack,
  onHistoryForward,
  onFocusAtlasSearch,
  onCycleLiveViewMode,
  onTogglePractice,
  onStepChapter,
  onPrevProof,
  onNextProof,
  onPrevStep,
  onNextStep,
  onTogglePlay,
  onCycleSpeed,
  onNudgeSpeed,
  onCopyLink,
  onSelectTool,
  onToggleLightDark,
  onToggleGrid,
  onReset,
}: UseWorkspaceShortcutsOptions) {
  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      const target = ev.target as HTMLElement | null;
      const isTextInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (ev.key === 'Escape') {
        if (settingsOpen) {
          ev.preventDefault();
          setSettingsOpen(false);
          return;
        }
        if (depsPopoverOpen) {
          ev.preventDefault();
          setDepsPopoverOpen(false);
          return;
        }
        if (notesOpen) {
          ev.preventDefault();
          setNotesOpen(false);
          return;
        }
        if (drawerOpen) {
          ev.preventDefault();
          setDrawerOpen(false);
        }
        return;
      }

      if (settingsOpen) return;

      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z' && !isTextInput) {
        ev.preventDefault();
        onUndoScribble();
        return;
      }

      if ((ev.ctrlKey || ev.metaKey) && (ev.key === '-' || ev.key === '_')) {
        ev.preventDefault();
        onZoomOut();
        return;
      }
      if ((ev.ctrlKey || ev.metaKey) && (ev.key === '=' || ev.key === '+')) {
        ev.preventDefault();
        onZoomIn();
        return;
      }
      if ((ev.ctrlKey || ev.metaKey) && ev.key === '0') {
        ev.preventDefault();
        onResetZoom();
        return;
      }

      if (isTextInput) return;

      // Alt+← / Alt+→ jump back and forward through visited tabs history
      if (ev.altKey && ev.key === 'ArrowLeft') {
        ev.preventDefault();
        onHistoryBack();
        return;
      }
      if (ev.altKey && ev.key === 'ArrowRight') {
        ev.preventDefault();
        onHistoryForward();
        return;
      }

      if (ev.key === '/') {
        ev.preventDefault();
        ev.stopPropagation();
        onFocusAtlasSearch();
        return;
      }

      switch (ev.key) {
        case 'a':
        case 'A':
          if (isLiveItem) {
            ev.preventDefault();
            onCycleLiveViewMode();
          }
          break;
        case 'h':
        case 'H':
        case 'p':
        case 'P':
          if (!isLiveItem || liveViewMode !== 'visual') {
            ev.preventDefault();
            onTogglePractice();
          }
          break;
        case '{':
          ev.preventDefault();
          onStepChapter(-1);
          break;
        case '}':
          ev.preventDefault();
          onStepChapter(1);
          break;
        case '[':
          ev.preventDefault();
          onPrevProof();
          break;
        case ']':
          ev.preventDefault();
          onNextProof();
          break;
        case 'ArrowLeft':
          ev.preventDefault();
          onPrevStep();
          break;
        case 'ArrowRight':
          ev.preventDefault();
          onNextStep();
          break;
        case ' ':
          ev.preventDefault();
          onTogglePlay();
          break;
        case 's':
        case 'S':
          ev.preventDefault();
          onCycleSpeed();
          break;
        case '-':
        case '_':
          ev.preventDefault();
          onNudgeSpeed(-0.1);
          break;
        case '+':
        case '=':
          ev.preventDefault();
          onNudgeSpeed(0.1);
          break;
        case 'c':
        case 'C':
          ev.preventDefault();
          onCopyLink();
          break;
        case '1':
          ev.preventDefault();
          onSelectTool('drag');
          break;
        case '2':
          ev.preventDefault();
          onSelectTool('highlight');
          break;
        case '3':
          ev.preventDefault();
          onSelectTool('pen');
          break;
        case 'd':
        case 'D':
          ev.preventDefault();
          onToggleLightDark();
          break;
        case 'g':
        case 'G':
          ev.preventDefault();
          onToggleGrid();
          break;
        case 'r':
        case 'R':
          ev.preventDefault();
          onReset();
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    settingsOpen,
    setSettingsOpen,
    drawerOpen,
    setDrawerOpen,
    notesOpen,
    setNotesOpen,
    depsPopoverOpen,
    setDepsPopoverOpen,
    isLiveItem,
    liveViewMode,
    onUndoScribble,
    onZoomOut,
    onZoomIn,
    onResetZoom,
    onHistoryBack,
    onHistoryForward,
    onFocusAtlasSearch,
    onCycleLiveViewMode,
    onTogglePractice,
    onStepChapter,
    onPrevProof,
    onNextProof,
    onPrevStep,
    onNextStep,
    onTogglePlay,
    onCycleSpeed,
    onNudgeSpeed,
    onCopyLink,
    onSelectTool,
    onToggleLightDark,
    onToggleGrid,
    onReset,
  ]);

  // Global Alt + Scroll Up/Down zoom controller
  useEffect(() => {
    let wheelAccum = 0;
    let lastWheelTs = 0;
    const onWheel = (ev: WheelEvent) => {
      if (!ev.altKey || settingsOpen) return;
      ev.preventDefault();
      const now = performance.now();
      if (now - lastWheelTs > 220) wheelAccum = 0;
      lastWheelTs = now;
      wheelAccum += ev.deltaY;
      if (Math.abs(wheelAccum) < 20) return;
      const dir = wheelAccum;
      wheelAccum = 0;
      if (dir < 0) {
        onZoomIn();
      } else if (dir > 0) {
        onZoomOut();
      }
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [settingsOpen, onZoomIn, onZoomOut]);
}
