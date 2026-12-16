import { Columns2, FileText, GitBranch, Sparkles } from 'lucide-react';
import { memo, Suspense } from 'react';
import { getContentId, type ContentId } from '../data/contentIdentity';
import type { LiveViewMode, ProofItemData, ProofSummary } from '../data/types';
import type { ItemLearningSummary } from '../engine/learningHistory';
import type { ManualProgressInput } from '../engine/mastery';
import { useFloatingIsland, type FloatingIslandController } from '../hooks/useFloatingIsland';
import { ChunkBoundary, ChunkFallbackNotice, createRetryableLazy } from './ChunkBoundary';

const ProofDependencyGraph = createRetryableLazy(() =>
  import('./ProofDependencyGraph').then((m) => ({ default: m.ProofDependencyGraph }))
);

interface LiveModeToggleProps {
  activeItem: ProofItemData;
  liveViewMode: LiveViewMode;
  depsPopoverOpen: boolean;
  islandController: FloatingIslandController;
  learningSummaries?: Readonly<Record<ContentId, ItemLearningSummary>>;
  progressMap?: Readonly<Record<string, ManualProgressInput>>;
  onSelectViewMode: (mode: LiveViewMode) => void;
  onToggleDepsPopover: () => void;
  onCloseDepsPopover: () => void;
  onNavigateTarget: (target: ProofSummary) => void;
}

export const LiveModeToggle = memo(function LiveModeToggle({
  activeItem,
  liveViewMode,
  depsPopoverOpen,
  islandController,
  learningSummaries,
  progressMap,
  onSelectViewMode,
  onToggleDepsPopover,
  onCloseDepsPopover,
  onNavigateTarget,
}: LiveModeToggleProps) {
  const modeIsland = useFloatingIsland<HTMLDivElement>('mode', islandController);
  const canShowMap = liveViewMode === 'visual' && activeItem.chapter <= 11;

  return (
    <>
      <div
        id="liveModeToggle"
        {...modeIsland.props}
        className={`island mode-toggle-island ${modeIsland.className}`}
        role="group"
        aria-label="LIVE proof view mode"
      >
        <button
          type="button"
          className={`tool-btn focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${liveViewMode === 'visual' ? 'active' : ''}`}
          onClick={() => onSelectViewMode('visual')}
          title="Interactive HTML5 Canvas Visual Proof (A)"
        >
          <Sparkles size={13} />
          <span>Visual</span>
        </button>
        <button
          type="button"
          className={`tool-btn focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${liveViewMode === 'algebraic' ? 'active' : ''}`}
          onClick={() => onSelectViewMode('algebraic')}
          title="Formal Algebraic Proof Whiteboard (A)"
        >
          <FileText size={13} />
          <span>Algebraic</span>
        </button>
        <button
          type="button"
          className={`tool-btn hide-phone focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${liveViewMode === 'split' ? 'active' : ''}`}
          onClick={() => onSelectViewMode('split')}
          title="Side-by-Side Canvas + Formal Derivation (A)"
        >
          <Columns2 size={13} />
          <span>Split</span>
        </button>
        {canShowMap && (
          <>
            <div className="tool-divider" />
            <button
              type="button"
              id="visualDepsToggleBtn"
              className={`tool-btn focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${depsPopoverOpen ? 'active' : ''}`}
              onClick={onToggleDepsPopover}
              aria-expanded={depsPopoverOpen}
              aria-controls={depsPopoverOpen ? 'visualDepsPopover' : undefined}
              title="Show proof map: prerequisites, uses, and optional connections"
            >
              <GitBranch size={13} />
              <span>Map</span>
            </button>
          </>
        )}
      </div>

      {depsPopoverOpen && canShowMap && (
        <div
          id="visualDepsPopover"
          className="visual-deps-popover"
          role="region"
          aria-label={`Proof map for ${activeItem.badge}`}
        >
          <ChunkBoundary
            key={getContentId(activeItem)}
            onReset={ProofDependencyGraph.reset}
            fallback={({ error, isChunkError, isOffline, retry }) => (
              <div className="p-4">
                <ChunkFallbackNotice
                  feature="Proof map"
                  error={error}
                  isChunkError={isChunkError}
                  isOffline={isOffline}
                  onRetry={retry}
                  onClose={onCloseDepsPopover}
                />
              </div>
            )}
          >
            <Suspense
              fallback={
                <p role="status" className="px-4 py-3 text-[12px] text-[var(--muted)]">
                  Loading…
                </p>
              }
            >
              <ProofDependencyGraph
                item={activeItem}
                learningSummaries={learningSummaries}
                progressMap={progressMap}
                onNavigate={(target) => {
                  onCloseDepsPopover();
                  onNavigateTarget(target);
                }}
                onClose={onCloseDepsPopover}
              />
            </Suspense>
          </ChunkBoundary>
        </div>
      )}
    </>
  );
});
