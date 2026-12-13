import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { lazy, memo, Suspense, useRef, type CSSProperties, type RefObject } from 'react';
import { rangeFillPercent } from '../engine/personalization';
import { classifyHorizontalSwipe } from '../engine/touchGestures';
import { useFloatingIsland, type FloatingIslandController } from '../hooks/useFloatingIsland';
import type { FormulaChip } from '../types/proof';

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

interface StoryDockProps {
  badge: string;
  title: string;
  hint?: string;
  steps: DockStepSummary[];
  stepIdx: number;
  isPlaying: boolean;
  progressBarRef: RefObject<HTMLDivElement | null>;
  speed: number;
  hoverTag: string | null;
  collapsed?: boolean;
  practiceMode?: boolean;
  solutionRevealed?: boolean;
  revealAllSteps?: boolean;
  islandController: FloatingIslandController;
  onToggleCollapse?: () => void;
  onSelectStep: (idx: number) => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  onTogglePlay: () => void;
  onReplay: () => void;
  onCycleSpeed: () => void;
  onChangeSpeed: (s: number) => void;
  onHoverTag: (tag: string | null) => void;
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
  hoverTag,
  collapsed = false,
  practiceMode = false,
  solutionRevealed = true,
  revealAllSteps = true,
  islandController,
  onToggleCollapse,
  onSelectStep,
  onPrevStep,
  onNextStep,
  onTogglePlay,
  onReplay,
  onCycleSpeed,
  onChangeSpeed,
  onHoverTag,
}: StoryDockProps) {
  const dockIsland = useFloatingIsland<HTMLElement>('dock', islandController);
  const hideAllPracticeSpoilers = practiceMode && !solutionRevealed;
  const visibleSteps =
    hideAllPracticeSpoilers
      ? []
      : practiceMode && !revealAllSteps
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
      className={`island ${dockIsland.className} ${collapsed ? 'is-collapsed' : ''}`}
      aria-label="Proof playback and symbolic steps"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Smooth-fading GPU-composited playback progress bar (zero React re-renders during playback) */}
      <div
        ref={progressBarRef}
        className={`play-progress ${!isPlaying ? 'idle' : ''}`}
      />

      {/* Single-row top bar: proof metadata + transport controls */}
      <div className="dock-top-row">
        <div className="proof-meta">
          <span className="proof-badge">{badge}</span>
          {collapsed ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="text-left min-w-0 flex-1 flex items-center gap-1.5 bg-transparent border-0 p-0 cursor-pointer"
              aria-label="Expand proof steps and formulas"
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
              <h1 className="proof-title">{title}</h1>
              {hint && (
                <span className="hint-pill">
                  <Sparkles size={11} />
                  <span>{hint}</span>
                </span>
              )}
            </>
          )}
        </div>

        <div className="transport-group">
          {!collapsed && (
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

          {!collapsed && (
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

          {onToggleCollapse && (
            <button
              type="button"
              id="dockCollapseBtn"
              className="tool-btn icon-only dock-collapse-btn"
              onClick={onToggleCollapse}
              title={collapsed ? 'Expand steps & formulas' : 'Collapse dock to mini bar'}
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
                className={`step-pill ${isActive ? 'active' : ''} ${isLast ? 'result' : ''}`}
                onClick={() => onSelectStep(idx)}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Symbolic Formula Strip (hidden in Practice Mode until steps are revealed) */}
      {!collapsed && !hideAllPracticeSpoilers && (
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
                    <Suspense fallback={<span>{chip.text.replace(/\$/g, '')}</span>}>
                      <LazyMathText text={chip.text} />
                    </Suspense>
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
              <Suspense fallback={<span>{step.fallbackLatex}</span>}>
                <LazyMathBlock latex={step.fallbackLatex} inline />
              </Suspense>
            </span>
          ) : null}
        </div>
      )}
    </section>
  );
});

