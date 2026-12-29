import { useEffect, useRef } from 'react';
import type { LiveViewMode } from '../data/types';
import type { ToolMode } from '../types/proof';

export interface UseWorkspaceShortcutsOptions {
  commandPaletteOpen?: boolean;
  setCommandPaletteOpen?: (open: boolean) => void;
  shortcutsOpen?: boolean;
  setShortcutsOpen?: (open: boolean) => void;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  notesOpen: boolean;
  setNotesOpen: (open: boolean) => void;
  depsPopoverOpen: boolean;
  setDepsPopoverOpen: (open: boolean) => void;
  focusMode?: boolean;
  setFocusMode?: (open: boolean) => void;
  onToggleFocusMode?: () => void;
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
export function useWorkspaceShortcuts(options: UseWorkspaceShortcutsOptions) {
  const latestRef = useRef(options);
  latestRef.current = options;

  // Global keyboard shortcuts (registered once via latestRef so step playback never churns listeners)
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      const {
        commandPaletteOpen = false,
        setCommandPaletteOpen,
        shortcutsOpen = false,
        setShortcutsOpen,
        settingsOpen,
        setSettingsOpen,
        drawerOpen,
        setDrawerOpen,
        notesOpen,
        setNotesOpen,
        depsPopoverOpen,
        setDepsPopoverOpen,
        focusMode = false,
        setFocusMode,
        onToggleFocusMode,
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
      } = latestRef.current;
      const target = ev.target as HTMLElement | null;
      const isTextInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((ev.ctrlKey || ev.metaKey) && !ev.altKey && ev.key.toLowerCase() === 'k') {
        if (setCommandPaletteOpen) {
          ev.preventDefault();
          const nextOpen = !commandPaletteOpen;
          if (nextOpen) {
            if (shortcutsOpen) setShortcutsOpen?.(false);
            if (settingsOpen) setSettingsOpen(false);
          }
          setCommandPaletteOpen(nextOpen);
          return;
        }
      }

      if (ev.key === 'Escape') {
        if (commandPaletteOpen) {
          ev.preventDefault();
          setCommandPaletteOpen?.(false);
          return;
        }
        if (shortcutsOpen) {
          ev.preventDefault();
          setShortcutsOpen?.(false);
          return;
        }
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
          return;
        }
        if (focusMode && setFocusMode) {
          ev.preventDefault();
          setFocusMode(false);
        }
        return;
      }

      if (
        ev.key === '?' &&
        !isTextInput &&
        !ev.ctrlKey &&
        !ev.metaKey &&
        !ev.altKey &&
        !commandPaletteOpen &&
        !settingsOpen
      ) {
        if (setShortcutsOpen) {
          ev.preventDefault();
          setShortcutsOpen(!shortcutsOpen);
          return;
        }
      }

      if (commandPaletteOpen || shortcutsOpen || settingsOpen) return;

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
      if (ev.altKey && !ev.ctrlKey && !ev.metaKey && ev.key === 'ArrowLeft') {
        ev.preventDefault();
        onHistoryBack();
        return;
      }
      if (ev.altKey && !ev.ctrlKey && !ev.metaKey && ev.key === 'ArrowRight') {
        ev.preventDefault();
        onHistoryForward();
        return;
      }

      // Never intercept browser/OS modifier shortcuts (Ctrl/Cmd+C, Ctrl/Cmd+R, Ctrl/Cmd+A, etc.)
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;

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
        case 'z':
        case 'Z':
          if (onToggleFocusMode) {
            ev.preventDefault();
            onToggleFocusMode();
          }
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
  }, []);

  // Global Alt + Scroll Up/Down zoom controller
  useEffect(() => {
    let wheelAccum = 0;
    let lastWheelTs = 0;
    const onWheel = (ev: WheelEvent) => {
      const {
        commandPaletteOpen = false,
        shortcutsOpen = false,
        settingsOpen,
        onZoomIn,
        onZoomOut,
      } = latestRef.current;
      if (!ev.altKey || commandPaletteOpen || shortcutsOpen || settingsOpen) return;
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
  }, []);
}
