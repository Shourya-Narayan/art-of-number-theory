import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Grid2x2,
  Hand,
  Highlighter,
  Link2,
  Minus,
  PenTool,
  Plus,
  RotateCcw,
  Settings,
  Undo2,
  X,
} from 'lucide-react';
import { memo, type RefObject } from 'react';
import type { HistoryEntry } from '../../engine/navHistory';
import { canZoomIn, canZoomOut, formatZoomPercent } from '../../engine/zoomControl';
import type { InkColor, ThemeMode, ToolMode } from '../../types/proof';
import { PWAInstallButton } from '../PWAInstallButton';
import type { SettingsTabId } from '../SettingsModal';

export const INK_SWATCHES: Array<{ id: InkColor; label: string; light: string; dark: string }> = [
  { id: 'gold', label: 'Gold ink', light: '#e67700', dark: '#ffd43b' },
  { id: 'blue', label: 'Blue ink', light: '#1971c2', dark: '#4dabf7' },
  { id: 'red', label: 'Red ink', light: '#e03131', dark: '#ff6b6b' },
  { id: 'green', label: 'Green ink', light: '#2f9e44', dark: '#51cf66' },
];

interface MobileToolbarSheetsProps {
  historyOpen: boolean;
  mobileToolsOpen: boolean;
  historyEntries: HistoryEntry[];
  historyIndex: number;
  canHistoryForward: boolean;
  nextVisited: HistoryEntry | null;
  mobileHistorySheetRef: RefObject<HTMLDivElement | null>;
  mobileToolsSheetRef: RefObject<HTMLDivElement | null>;
  tool: ToolMode;
  inkColor: InkColor;
  theme: ThemeMode;
  canUndo: boolean;
  zoom: number;
  zoomModified: boolean;
  showGrid: boolean;
  onCloseHistory: () => void;
  onCloseMobileTools: () => void;
  onHistoryJump: (index: number) => void;
  onHistoryForward: () => void;
  onZoomOut: () => void;
  onZoomIn: () => void;
  onResetZoom: () => void;
  onSelectTool: (t: ToolMode) => void;
  onSelectInk: (c: InkColor) => void;
  onUndo: () => void;
  onErase: () => void;
  onReset: () => void;
  onPrevProof: () => void;
  onNextProof: () => void;
  onToggleGrid: () => void;
  onCopyLink: () => void;
  onOpenSettings: (tab?: SettingsTabId) => void;
}

export const MobileToolbarSheets = memo(function MobileToolbarSheets({
  historyOpen,
  mobileToolsOpen,
  historyEntries,
  historyIndex,
  canHistoryForward,
  nextVisited,
  mobileHistorySheetRef,
  mobileToolsSheetRef,
  tool,
  inkColor,
  theme,
  canUndo,
  zoom,
  zoomModified,
  showGrid,
  onCloseHistory,
  onCloseMobileTools,
  onHistoryJump,
  onHistoryForward,
  onZoomOut,
  onZoomIn,
  onResetZoom,
  onSelectTool,
  onSelectInk,
  onUndo,
  onErase,
  onReset,
  onPrevProof,
  onNextProof,
  onToggleGrid,
  onCopyLink,
  onOpenSettings,
}: MobileToolbarSheetsProps) {
  return (
    <>
      {/* Mobile Visited Trail Bottom Sheet (outside backdrop-filtered island so fixed anchors to viewport) */}
      {historyOpen && historyEntries.length > 0 && (
        <div className="sm:hidden">
          <div className="drawer-backdrop" aria-hidden="true" onClick={onCloseHistory} />
          <div
            ref={mobileHistorySheetRef}
            id="mobileHistorySheet"
            role="menu"
            aria-label="Visited tabs history"
            className="mobile-bottom-sheet fixed z-[62] bg-[var(--bg)] border border-[var(--island-border)] shadow-[0_18px_48px_rgba(15,23,42,0.3)] flex flex-col overflow-hidden"
          >
            <div className="sheet-grab-bar" aria-hidden="true" onClick={onCloseHistory} />
            <div className="px-4 py-2.5 border-b border-[var(--island-border)] flex items-center justify-between gap-2 shrink-0">
              <span className="text-[12px] font-bold uppercase tracking-wide text-[var(--muted)]">
                Visited Trail ({historyEntries.length})
              </span>
              <button
                type="button"
                className="tool-btn icon-only"
                onClick={onCloseHistory}
                aria-label="Close visited history"
              >
                <X size={15} />
              </button>
            </div>
            <div className="drawer-scroll p-2 flex flex-col gap-1">
              {[...historyEntries]
                .map((entry, idx) => ({ entry, idx }))
                .reverse()
                .map(({ entry, idx }) => {
                  const isCurrent = idx === historyIndex;
                  const relation =
                    idx < historyIndex ? 'Back' : idx > historyIndex ? 'Fwd' : 'Now';
                  return (
                    <button
                      key={`m-hist-${entry.chapter}-${entry.id}-${idx}`}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onHistoryJump(idx);
                        onCloseHistory();
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        isCurrent
                          ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                          : 'bg-transparent border-transparent hover:bg-[var(--btn-hover)] text-[var(--ink)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-bold truncate">
                          Ch.{entry.chapter} · {entry.badge}{' '}
                          <span className="font-medium text-[var(--muted)]">
                            · {entry.title}
                          </span>
                        </div>
                        <div className="text-[11px] text-[var(--muted)] truncate">
                          #ch{entry.chapter}/{entry.id}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 px-2 py-0.5 rounded text-[10.5px] font-bold ${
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
        </div>
      )}

      {/* Mobile Tools & Zoom Bottom Sheet (outside backdrop-filtered island so fixed anchors to viewport) */}
      {mobileToolsOpen && (
        <>
          <div className="drawer-backdrop" aria-hidden="true" onClick={onCloseMobileTools} />
          <div
            ref={mobileToolsSheetRef}
            id="mobileToolsMenu"
            role="dialog"
            aria-label="Tools, Zoom and Quick Actions"
            className="mobile-bottom-sheet fixed z-[62] bg-[var(--bg)] border border-[var(--island-border)] shadow-[0_18px_48px_rgba(15,23,42,0.3)] px-4 pb-4 pt-1 space-y-3 overflow-y-auto"
          >
            <div className="sheet-grab-bar" aria-hidden="true" onClick={onCloseMobileTools} />
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-bold uppercase tracking-wide text-[var(--muted)]">
                Tools &amp; View
              </span>
              <button
                type="button"
                className="tool-btn icon-only"
                onClick={onCloseMobileTools}
                aria-label="Close tools menu"
              >
                <X size={15} />
              </button>
            </div>

            {/* Workspace Zoom Row */}
            <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[var(--chip-bg)] border border-[var(--chip-border)]">
              <span className="text-[12.5px] font-bold text-[var(--ink)]">
                Text &amp; Board Zoom
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  id="mobileZoomOutBtn"
                  className="tool-btn icon-only"
                  onClick={onZoomOut}
                  disabled={!canZoomOut(zoom)}
                  aria-label="Zoom out"
                >
                  <Minus size={15} />
                </button>
                <button
                  type="button"
                  id="mobileZoomResetBtn"
                  className={`tool-btn tabular-nums min-w-[54px] ${zoomModified ? 'active' : ''}`}
                  onClick={onResetZoom}
                  aria-label={`Zoom ${formatZoomPercent(zoom)}, tap to reset`}
                >
                  {formatZoomPercent(zoom)}
                </button>
                <button
                  type="button"
                  id="mobileZoomInBtn"
                  className="tool-btn icon-only"
                  onClick={onZoomIn}
                  disabled={!canZoomIn(zoom)}
                  aria-label="Zoom in"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>

            {/* Sketching Tools + Ink Colors */}
            <div className="space-y-2">
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  className={`tool-btn justify-center border border-[var(--chip-border)] ${tool === 'drag' ? 'active' : ''}`}
                  onClick={() => {
                    onSelectTool('drag');
                    onCloseMobileTools();
                  }}
                >
                  <Hand size={14} />
                  <span>Drag</span>
                </button>
                <button
                  type="button"
                  className={`tool-btn justify-center border border-[var(--chip-border)] ${tool === 'highlight' ? 'active' : ''}`}
                  onClick={() => {
                    onSelectTool('highlight');
                    onCloseMobileTools();
                  }}
                >
                  <Highlighter size={14} />
                  <span>Highlight</span>
                </button>
                <button
                  type="button"
                  className={`tool-btn justify-center border border-[var(--chip-border)] ${tool === 'pen' ? 'active' : ''}`}
                  onClick={() => {
                    onSelectTool('pen');
                    onCloseMobileTools();
                  }}
                >
                  <PenTool size={14} />
                  <span>Pen</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2.5" role="radiogroup" aria-label="Ink color">
                  {INK_SWATCHES.map((sw) => (
                    <button
                      key={`m-${sw.id}`}
                      type="button"
                      className={`ink-swatch w-6 h-6 ${inkColor === sw.id ? 'active' : ''}`}
                      style={{ backgroundColor: theme === 'dark' ? sw.dark : sw.light }}
                      onClick={() => onSelectInk(sw.id)}
                      aria-label={sw.label}
                      aria-checked={inkColor === sw.id}
                      role="radio"
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    className="tool-btn icon-only"
                    onClick={onUndo}
                    disabled={!canUndo}
                    aria-label="Undo scribble"
                  >
                    <Undo2 size={15} />
                  </button>
                  <button
                    type="button"
                    className="tool-btn icon-only"
                    onClick={onErase}
                    disabled={!canUndo}
                    aria-label="Erase scribbles"
                  >
                    <Eraser size={15} />
                  </button>
                  <button
                    type="button"
                    className="tool-btn icon-only"
                    onClick={() => {
                      onReset();
                      onCloseMobileTools();
                    }}
                    aria-label="Reset proof"
                  >
                    <RotateCcw size={15} />
                  </button>
                </div>
              </div>
            </div>

            {/* Proof Navigation & Utilities */}
            <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-[var(--island-border)]">
              <button
                type="button"
                className="tool-btn justify-center border border-[var(--chip-border)]"
                onClick={() => {
                  onPrevProof();
                  onCloseMobileTools();
                }}
              >
                <ChevronLeft size={15} />
                <span>Prev Proof</span>
              </button>
              <button
                type="button"
                className="tool-btn justify-center border border-[var(--chip-border)]"
                onClick={() => {
                  onNextProof();
                  onCloseMobileTools();
                }}
              >
                <span>Next Proof</span>
                <ChevronRight size={15} />
              </button>
              <button
                type="button"
                className={`tool-btn justify-center border border-[var(--chip-border)] ${showGrid ? 'active' : ''}`}
                onClick={onToggleGrid}
              >
                <Grid2x2 size={14} />
                <span>Grid: {showGrid ? 'ON' : 'OFF'}</span>
              </button>
              <button
                type="button"
                className="tool-btn justify-center border border-[var(--chip-border)]"
                onClick={() => {
                  onCopyLink();
                  onCloseMobileTools();
                }}
              >
                <Link2 size={14} />
                <span>Copy Link</span>
              </button>
            </div>

            {canHistoryForward && (
              <button
                type="button"
                className="tool-btn w-full justify-center border border-[var(--chip-border)]"
                onClick={() => {
                  onHistoryForward();
                  onCloseMobileTools();
                }}
              >
                <ArrowRight size={14} />
                <span>
                  Forward: {nextVisited ? `${nextVisited.badge}` : 'Next visited'}
                </span>
              </button>
            )}

            <button
              type="button"
              className="tool-btn w-full justify-center border border-[var(--chip-border)]"
              onClick={() => {
                onCloseMobileTools();
                onOpenSettings('appearance');
              }}
            >
              <Settings size={14} />
              <span>Settings &amp; Personalizations</span>
            </button>

            <PWAInstallButton fullWidth onAfterAction={onCloseMobileTools} />
          </div>
        </>
      )}
    </>
  );
});
