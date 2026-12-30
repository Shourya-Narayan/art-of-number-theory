import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  lazy,
  memo,
  Suspense,
  useCallback,
  useRef,
  useSyncExternalStore,
  type CSSProperties,
  type RefObject,
} from 'react';
import type { HoverTagStore } from '../engine/hoverTagStore';
import type { UnifiedSessionView } from '../engine/learningSession';
import { rangeFillPercent } from '../engine/personalization';
import { classifyHorizontalSwipe } from '../engine/touchGestures';
import { useFloatingIsland, type FloatingIslandController } from '../hooks/useFloatingIsland';
import type { FormulaChip } from '../types/proof';
import { ChunkBoundary } from './ChunkBoundary';

const LazyMathText = lazy(() =>
  import('./LazyMath').then((m) => ({ default: m.LazyMathText }))
);
const LazyMathBlock = lazy(() =>
  import('./LazyMath').then((m) => ({ default: m.LazyMathBlock }))
);

export interface DockStepSummary {
  label: string;
  isResult?: boolean;
  chips: FormulaChip[];
  fallbackLatex?: string;
  tag?: string;
}

export interface StoryDockGuidedSession {
  remainingCount?: number;
  needsResume?: boolean;
  isNavigating?: boolean;
  title: string;
  activeIndex: number;
  completedCount: number;
  totalCount: number;
  onNext: () => void;
  onSkip: () => void;
  onEnd: () => void;
}

export interface StoryDockProps {
  badge: string;
  title: string;
  hint?: string;
  steps: DockStepSummary[];
  stepIdx: number;
  isPlaying: boolean;
  progressBarRef: RefObject<HTMLDivElement | null>;
  speed: number;
  hoverTag?: string | null;
  hoverTagStore?: HoverTagStore;
  collapsed?: boolean;
  hasVisualCanvas?: boolean;
  practiceMode?: boolean;
  solutionRevealed?: boolean;
  revealAllSteps?: boolean;
  sessionView?: UnifiedSessionView | null;
  guidedSession?: StoryDockGuidedSession | null;
  islandController: FloatingIslandController;
  onToggleCollapse?: () => void;
  onPrevProof?: () => void;
  onNextProof?: () => void;
  onSelectStep: (idx: number) => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  onTogglePlay: () => void;
  onReplay: () => void;
  onCycleSpeed: () => void;
  onChangeSpeed: (s: number) => void;
  onHoverTag?: (tag: string | null) => void;
}

function formatSpeed(s: number): string {
  const rounded = Math.round(s * 100) / 100;
  return `${rounded}×`;
}

export const StoryDock = memo(function StoryDock({
  badge,
  title,
  hint,
  steps,
  stepIdx,
  isPlaying,
  progressBarRef,
  speed,
  hoverTag: hoverTagProp = null,
  hoverTagStore,
  collapsed = false,
  hasVisualCanvas = true,
  practiceMode = false,
  solutionRevealed = true,
  revealAllSteps = true,
  sessionView = null,
  guidedSession = null,
  islandController,
  onToggleCollapse,
  onPrevProof,
  onNextProof,
  onSelectStep,
  onPrevStep,
  onNextStep,
  onTogglePlay,
  onReplay,
  onCycleSpeed,
  onChangeSpeed,
  onHoverTag: onHoverTagProp,
}: StoryDockProps) {
  const subscribeHoverTag = useCallback(
    (onStoreChange: () => void) => (hoverTagStore ? hoverTagStore.subscribe(onStoreChange) : () => {}),
    [hoverTagStore]
  );
  const getHoverTagSnapshot = useCallback(
    () => (hoverTagStore ? hoverTagStore.get() : hoverTagProp),
    [hoverTagStore, hoverTagProp]
  );
  const hoverTag = useSyncExternalStore(
    subscribeHoverTag,
    getHoverTagSnapshot,
    getHoverTagSnapshot
  );
  const onHoverTag = useCallback(
    (tag: string | null) => {
      if (hoverTagStore) {
        hoverTagStore.set(tag);
      } else {
        onHoverTagProp?.(tag);
      }
    },
    [hoverTagStore, onHoverTagProp]
  );
  const dockIsland = useFloatingIsland<HTMLElement>('dock', islandController);
  const isAlgebraicCompact = !hasVisualCanvas && !collapsed;
  const hideAllPracticeSpoilers = sessionView
    ? sessionView.hidePracticeSpoilers
    : practiceMode && !solutionRevealed;
  const isPracticeScaffold = sessionView
    ? sessionView.showPracticeBannerInDock
    : practiceMode;
  const visibleSteps =
    hideAllPracticeSpoilers
      ? []
      : isPracticeScaffold && !revealAllSteps
        ? steps.slice(0, stepIdx + 1)
        : steps;
  const step = steps[stepIdx] || steps[0];
  const chips = hideAllPracticeSpoilers ? [] : (step?.chips ?? []);
  const isModifiedSpeed = Math.abs(speed - 0.5) > 0.01;
  const swipeStartRef = useRef<{ x: number; y: number; ts: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    if (e.touches.length !== 1) {
      swipeStartRef.current = null;
      return;
    }
    const target = e.target as HTMLElement | null;
    if (target?.closest('input[type="range"], #stepPills')) {
      swipeStartRef.current = null;
      return;
    }
    swipeStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      ts: performance.now(),
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    const dir = classifyHorizontalSwipe(dx, dy, performance.now() - start.ts);
    if (dir === 'left' && stepIdx < steps.length - 1) {
      onNextStep();
    } else if (dir === 'right' && stepIdx > 0) {
      onPrevStep();
    }
  };

  return (
    <section
      id="storyDock"
      {...dockIsland.props}
      className={`island ${dockIsland.className} ${!hasVisualCanvas ? 'is-algebraic-compact' : ''} ${collapsed ? 'is-collapsed' : ''}`}
      aria-label={hasVisualCanvas ? 'Proof playback and symbolic steps' : 'Proof navigation and steps'}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Smooth-fading GPU-composited playback progress bar (zero React re-renders during playback) */}
      <div
        ref={progressBarRef}
        className={`play-progress ${!isPlaying || !hasVisualCanvas ? 'idle' : ''}`}
      />

      {!collapsed && guidedSession && (
        <div
          data-testid="dock-guided-session-bar"
          className="flex items-center justify-between gap-2 text-[11px] flex-wrap pb-1.5 border-b border-[var(--island-border)]"
        >
          <span
            className="font-semibold text-[var(--ink)] truncate min-w-0"
            title={`${guidedSession.title} (${guidedSession.completedCount}/${guidedSession.totalCount} completed)`}
          >
            {guidedSession.title} · Item{' '}
            {Math.min(guidedSession.activeIndex + 1, guidedSession.totalCount)}/
            {guidedSession.totalCount}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              id="dockSessionNextBtn"
              disabled={guidedSession.isNavigating}
              onClick={guidedSession.onNext}
              className="px-2 py-0.5 rounded-[6px] text-[11px] font-semibold cursor-pointer bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
            >
              {guidedSession.isNavigating ? 'Opening…' : guidedSession.needsResume ? 'Resume'
                : (guidedSession.remainingCount ?? guidedSession.totalCount - guidedSession.activeIndex) <= 1
                  ? 'Finish' : 'Next'}
            </button>
            <button
              type="button"
              id="dockSessionSkipBtn"
              disabled={guidedSession.isNavigating || guidedSession.needsResume}
              onClick={guidedSession.onSkip}
              className="px-2 py-0.5 rounded-[6px] text-[11px] font-medium cursor-pointer bg-[var(--chip-bg)] text-[var(--ink)] border border-[var(--chip-border)] hover:border-[var(--accent-border)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
            >
              Skip
            </button>
            <button
              type="button"
              id="dockSessionEndBtn"
              onClick={guidedSession.onEnd}
              className="px-2 py-0.5 rounded-[6px] text-[11px] font-medium cursor-pointer bg-transparent text-[var(--muted)] border border-[var(--chip-border)] hover:text-[var(--ink)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
            >
              End
            </button>
          </div>
        </div>
      )}

      {/* Single-row top bar: proof metadata + transport controls */}
      <div className="dock-top-row">
        <div className="proof-meta">
          <span className="proof-badge">{badge}</span>
          {collapsed ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="text-left min-w-0 flex-1 flex items-center gap-1.5 bg-transparent border-0 p-0 cursor-pointer"
              aria-label={hasVisualCanvas ? 'Expand proof steps and formulas' : 'Expand proof steps'}
            >
              <span className="text-[12px] font-bold text-[var(--ink)] truncate">
                {hideAllPracticeSpoilers ? title : step?.label || title}
              </span>
              {!hideAllPracticeSpoilers && (
                <span className="shrink-0 text-[11px] font-bold text-[var(--muted)] tabular-nums">
                  {stepIdx + 1}/{Math.max(1, steps.length)}
                </span>
              )}
            </button>
          ) : (
            <>
              <h1 className="proof-title" title={title}>{title}</h1>
              {hint && (
                <span className="hint-pill" title={hint}>
                  <Sparkles size={11} />
                  <span>{hint}</span>
                </span>
              )}
              {sessionView && sessionView.showPracticeBannerInDock && (
                <span
                  data-testid="dock-session-phase"
                  className="hidden sm:inline-flex items-center shrink-0 px-2 py-0.5 rounded-[6px] text-[11px] font-semibold whitespace-nowrap bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]"
                >
                  {sessionView.phaseStep}/{sessionView.phaseTotal} · {sessionView.phaseLabel}
                </span>
              )}
            </>
          )}
        </div>

        <div className="transport-group">
          {!collapsed && hasVisualCanvas && (
            <>
              <button
                type="button"
                id="speedBtn"
                className={`tool-btn ${isModifiedSpeed ? 'modified' : ''}`}
                onClick={onCycleSpeed}
                title="Cycle playback speed (S) · Default 0.5×"
              >
                {formatSpeed(speed)}
              </button>

              <input
                id="speedSlider"
                type="range"
                className="sketch-range w-[64px] hidden sm:block"
                min="0.25"
                max="2"
                step="0.05"
                value={speed}
                style={{ '--range-pct': rangeFillPercent(speed, 0.25, 2) } as CSSProperties}
                onChange={(e) => onChangeSpeed(parseFloat(e.target.value))}
                title="Playback speed (- / + keys)"
                aria-label="Playback speed"
              />

              <div className="tool-divider" />
            </>
          )}

          <button
            type="button"
            className="tool-btn icon-only"
            onClick={onPrevStep}
            disabled={hideAllPracticeSpoilers || stepIdx <= 0}
            title="Previous step (←)"
            aria-label="Previous step"
          >
            <ChevronLeft size={16} />
          </button>

          {hasVisualCanvas ? (
            <button
              type="button"
              id="playPauseBtn"
              className={`tool-btn ${collapsed ? 'icon-only' : ''} ${isPlaying ? 'active' : ''}`}
              onClick={onTogglePlay}
              title="Play / Pause proof animation (Space)"
              aria-label={isPlaying ? 'Pause proof' : 'Play proof'}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              {!collapsed && <span className="play-label">{isPlaying ? 'Pause' : 'Play'}</span>}
            </button>
          ) : isAlgebraicCompact && !hideAllPracticeSpoilers ? (
            <span className="dock-step-counter" aria-live="polite">
              {stepIdx + 1} / {Math.max(1, steps.length)}
            </span>
          ) : null}

          <button
            type="button"
            className="tool-btn icon-only"
            onClick={onNextStep}
            disabled={!hideAllPracticeSpoilers && stepIdx >= steps.length - 1}
            title={hideAllPracticeSpoilers ? 'Reveal Step 1 (→)' : 'Next step (→)'}
            aria-label={hideAllPracticeSpoilers ? 'Reveal Step 1' : 'Next step'}
          >
            <ChevronRight size={16} />
          </button>

          {!collapsed && hasVisualCanvas && (
            <button
              type="button"
              className="tool-btn icon-only"
              onClick={onReplay}
              title="Replay from Step 1"
              aria-label="Replay proof"
            >
              <RotateCcw size={14} />
            </button>
          )}

          {collapsed && !hasVisualCanvas && (onPrevProof || onNextProof) && (
            <div className="show-phone-only items-center">
              <div className="tool-divider show-phone-only" aria-hidden="true" />
              {onPrevProof && (
                <span className={onNextProof ? 'hidden min-[420px]:inline-flex mr-[3px]' : 'inline-flex'}>
                  <button
                    type="button"
                    id="dockPrevItemBtn"
                    className="tool-btn icon-only show-phone-only"
                    onClick={onPrevProof}
                    title="Previous syllabus item"
                    aria-label="Previous syllabus item"
                  >
                    <ArrowLeft size={14} />
                  </button>
                </span>
              )}
              {onNextProof && (
                <button
                  type="button"
                  id="dockNextItemBtn"
                  className="tool-btn icon-only show-phone-only"
                  onClick={onNextProof}
                  title="Next syllabus item"
                  aria-label="Next syllabus item"
                >
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          )}

          {onToggleCollapse && (
            <button
              type="button"
              id="dockCollapseBtn"
              className="tool-btn icon-only dock-collapse-btn"
              onClick={onToggleCollapse}
              title={
                collapsed
                  ? hasVisualCanvas
                    ? 'Expand steps & formulas'
                    : 'Expand proof steps'
                  : 'Collapse dock to mini bar'
              }
              aria-label={collapsed ? 'Expand steps dock' : 'Collapse steps dock'}
              aria-expanded={!collapsed}
            >
              {collapsed ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          )}
        </div>
      </div>

      {/* Step pills row (hidden before Step 1 in Practice Mode; only revealed steps shown while stepping) */}
      {!collapsed && !hideAllPracticeSpoilers && visibleSteps.length > 0 && (
        <div id="stepPills" role="tablist" aria-label="Proof steps">
          {visibleSteps.map((s, idx) => {
            const isLast = idx === steps.length - 1 || Boolean(s.isResult);
            const isActive = idx === stepIdx;
            return (
              <button
                key={`${s.label}-${idx}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                title={s.label}
                className={`step-pill ${isActive ? 'active' : ''} ${isLast ? 'result' : ''}`}
                onClick={() => onSelectStep(idx)}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Symbolic Formula Strip (hidden in compact algebraic mode and in Practice Mode until steps are revealed) */}
      {!collapsed && !isAlgebraicCompact && !hideAllPracticeSpoilers && (
        <div id="formulaStrip" aria-label="Symbolic identities">
          {chips.length > 0 ? (
            chips.map((chip, idx) => {
              const toneClass = chip.tone ? `tone-${chip.tone}` : '';
              const isSpot = Boolean(chip.tag && hoverTag === chip.tag);
              const hasMath = chip.text.includes('$');
              return (
                <span
                  key={`${chip.text}-${idx}`}
                  className={`f-chip ${toneClass} ${isSpot ? 'spotlight' : ''}`}
                  data-tag={chip.tag}
                  onMouseEnter={chip.tag ? () => onHoverTag(chip.tag!) : undefined}
                  onMouseLeave={chip.tag ? () => onHoverTag(null) : undefined}
                  onClick={chip.tag ? () => onHoverTag(isSpot ? null : chip.tag!) : undefined}
                >
                  {hasMath ? (
                    <ChunkBoundary fallback={<span>{chip.text.replace(/\$/g, '')}</span>}>
                      <Suspense fallback={<span>{chip.text.replace(/\$/g, '')}</span>}>
                        <LazyMathText text={chip.text} />
                      </Suspense>
                    </ChunkBoundary>
                  ) : (
                    chip.text
                  )}
                </span>
              );
            })
          ) : step?.fallbackLatex ? (
            <span
              className={`f-chip tone-blue ${step.tag && hoverTag === step.tag ? 'spotlight' : ''}`}
              data-tag={step.tag}
              onMouseEnter={step.tag ? () => onHoverTag(step.tag!) : undefined}
              onMouseLeave={step.tag ? () => onHoverTag(null) : undefined}
              onClick={
                step.tag
                  ? () => onHoverTag(hoverTag === step.tag ? null : step.tag!)
                  : undefined
              }
            >
              <ChunkBoundary fallback={<span>{step.fallbackLatex}</span>}>
                <Suspense fallback={<span>{step.fallbackLatex}</span>}>
                  <LazyMathBlock latex={step.fallbackLatex} inline />
                </Suspense>
              </ChunkBoundary>
            </span>
          ) : null}
        </div>
      )}
    </section>
  );
});

