import { GripVertical } from 'lucide-react';
import {
  memo,
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import {
  clampSplitRatio,
  MAX_SPLIT_RATIO,
  MIN_SPLIT_RATIO,
} from '../hooks/useSplitViewRatio';

const KEYBOARD_STEP = 0.02;

export interface SplitViewDividerProps {
  ratio: number;
  onChangeRatio: (next: number) => void;
  onResetRatio: () => void;
}

export const SplitViewDivider = memo(function SplitViewDivider({
  ratio,
  onChangeRatio,
  onResetRatio,
}: SplitViewDividerProps) {
  const [isDragging, setIsDragging] = useState(false);
  const dragPointerIdRef = useRef<number | null>(null);

  const safeRatio = clampSplitRatio(ratio);
  const ratioPct = Math.round(safeRatio * 1000) / 10;
  const leftPct = Math.round(safeRatio * 100);
  const rightPct = 100 - leftPct;

  const handlePointerDown = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    dragPointerIdRef.current = e.pointerId;
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
  }, []);

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (dragPointerIdRef.current !== e.pointerId) return;
      if (typeof window === 'undefined' || window.innerWidth <= 0) return;
      onChangeRatio(clampSplitRatio(e.clientX / window.innerWidth));
    },
    [onChangeRatio]
  );

  const finishDrag = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (dragPointerIdRef.current !== e.pointerId) return;
    dragPointerIdRef.current = null;
    setIsDragging(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore if pointer capture was already released
    }
  }, []);

  const handleDoubleClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      e.preventDefault();
      onResetRatio();
    },
    [onResetRatio]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          e.stopPropagation();
          e.nativeEvent?.stopPropagation?.();
          onChangeRatio(clampSplitRatio(safeRatio - KEYBOARD_STEP));
          break;
        case 'ArrowRight':
          e.preventDefault();
          e.stopPropagation();
          e.nativeEvent?.stopPropagation?.();
          onChangeRatio(clampSplitRatio(safeRatio + KEYBOARD_STEP));
          break;
        case 'Home':
          e.preventDefault();
          e.stopPropagation();
          e.nativeEvent?.stopPropagation?.();
          onChangeRatio(MIN_SPLIT_RATIO);
          break;
        case 'End':
          e.preventDefault();
          e.stopPropagation();
          e.nativeEvent?.stopPropagation?.();
          onChangeRatio(MAX_SPLIT_RATIO);
          break;
        case 'Enter':
        case ' ':
          e.preventDefault();
          e.stopPropagation();
          e.nativeEvent?.stopPropagation?.();
          onResetRatio();
          break;
      }
    },
    [onChangeRatio, onResetRatio, safeRatio]
  );

  return (
    <div
      role="separator"
      tabIndex={0}
      data-testid="split-view-divider"
      aria-orientation="vertical"
      aria-label="Resize visual canvas and algebraic proof panes"
      aria-valuemin={Math.round(MIN_SPLIT_RATIO * 100)}
      aria-valuemax={Math.round(MAX_SPLIT_RATIO * 100)}
      aria-valuenow={leftPct}
      title="Drag to resize split view (double-click to reset)"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onLostPointerCapture={finishDrag}
      onDoubleClick={handleDoubleClick}
      onKeyDown={handleKeyDown}
      style={{ left: `calc(${ratioPct}vw - 6px)` }}
      className="hidden min-[980px]:flex fixed top-[calc(var(--toolbar-bottom)+48px)] bottom-[188px] z-[25] w-4 -ml-2 cursor-col-resize items-center justify-center group select-none touch-none focus-visible:outline-none"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none h-full w-[2px] rounded-full transition-colors duration-150 ${
          isDragging
            ? 'bg-[var(--accent)] shadow-[0_0_8px_var(--accent-soft)]'
            : 'bg-[var(--island-border)] group-hover:bg-[var(--accent)] group-focus-visible:bg-[var(--accent)]'
        }`}
      />

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center w-4 h-8 rounded-full border shadow-sm transition-all duration-150 ${
          isDragging
            ? 'bg-[var(--accent)] border-[var(--accent)] text-white scale-110 shadow-[0_0_0_3px_var(--accent-soft)]'
            : 'bg-[var(--island-bg)] border-[var(--island-border)] text-[var(--muted)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] group-focus-visible:border-[var(--accent)] group-focus-visible:text-[var(--accent)] group-focus-visible:outline-2 group-focus-visible:outline-offset-1 group-focus-visible:outline-[var(--accent)]'
        }`}
      >
        <GripVertical size={12} strokeWidth={2.25} />
      </span>

      {isDragging && (
        <span
          aria-hidden="true"
          data-testid="split-view-ratio-tooltip"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[calc(50%+30px)] px-2 py-0.5 rounded-md border border-[var(--accent-border)] bg-[var(--island-bg)] text-[11px] font-bold tabular-nums text-[var(--ink)] shadow-md whitespace-nowrap"
        >
          {leftPct}% | {rightPct}%
        </span>
      )}
    </div>
  );
});
