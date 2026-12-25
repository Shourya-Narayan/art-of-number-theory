import { memo } from 'react';

export interface LoadingSkeletonProps {
  variant?: 'page' | 'pane';
}

const SHIMMER = 'animate-pulse motion-reduce:animate-none';

function ProofCardSilhouette() {
  return (
    <div aria-hidden="true" className="w-full space-y-4">
      {/* Header card skeleton */}
      <div className="rounded-[15px] bg-[var(--prose-card-bg)] border border-[var(--island-border)] px-4 sm:px-5 py-4 space-y-2.5">
        <div className="flex items-center gap-2">
          <div className={`h-5 w-20 rounded-md bg-[var(--accent-soft)] ${SHIMMER}`} />
          <div className={`h-3.5 w-36 rounded bg-[var(--chip-bg)] border border-[var(--island-border)] ${SHIMMER}`} />
        </div>
        <div className={`h-7 w-3/4 max-w-[420px] rounded-lg bg-[var(--island-border)] ${SHIMMER}`} />
      </div>

      {/* Statement card skeleton */}
      <div
        className="rounded-[15px] border-[1.5px] border-[var(--accent-soft)] px-4 sm:px-5 py-4 space-y-2.5"
        style={{
          background: 'color-mix(in srgb, var(--accent-soft) 24%, var(--prose-card-bg))',
        }}
      >
        <div className={`h-3 w-32 rounded bg-[var(--accent-soft)] ${SHIMMER}`} />
        <div className={`h-3.5 w-full rounded bg-[var(--island-border)] ${SHIMMER}`} />
        <div className={`h-3.5 w-11/12 rounded bg-[var(--island-border)] ${SHIMMER}`} />
        <div className={`h-3.5 w-2/3 rounded bg-[var(--island-border)] ${SHIMMER}`} />
      </div>

      {/* Core Idea card skeleton */}
      <div className="rounded-[14px] bg-[var(--prose-card-bg)] border border-[var(--island-border)] border-l-4 border-l-[var(--accent-soft)] px-4 sm:px-5 py-3.5 space-y-2.5">
        <div className={`h-3 w-24 rounded bg-[var(--accent-soft)] ${SHIMMER}`} />
        <div className={`h-3.5 w-full rounded bg-[var(--island-border)] ${SHIMMER}`} />
        <div className={`h-3.5 w-5/6 rounded bg-[var(--island-border)] ${SHIMMER}`} />
      </div>

      {/* Two Step card skeletons */}
      {[0, 1].map((idx) => (
        <div
          key={idx}
          className="rounded-[14px] bg-[var(--prose-card-bg)] border border-[var(--island-border)] px-4 sm:px-5 py-4 space-y-3"
        >
          <div className="flex items-center gap-2.5">
            <div className={`h-7 w-7 shrink-0 rounded-full bg-[var(--accent-soft)] ${SHIMMER}`} />
            <div
              className={`h-4 rounded bg-[var(--island-border)] ${idx === 0 ? 'w-44' : 'w-52'} ${SHIMMER}`}
            />
          </div>
          <div className="h-12 w-full rounded-xl bg-[var(--chip-bg)] border border-[var(--island-border)] flex items-center justify-center px-4">
            <div
              className={`h-4 rounded bg-[var(--island-border)] ${idx === 0 ? 'w-3/5 max-w-[260px]' : 'w-1/2 max-w-[220px]'} ${SHIMMER}`}
            />
          </div>
          <div className="space-y-2">
            <div className={`h-3.5 w-full rounded bg-[var(--island-border)] ${SHIMMER}`} />
            <div
              className={`h-3.5 rounded bg-[var(--island-border)] ${idx === 0 ? 'w-4/5' : 'w-3/4'} ${SHIMMER}`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export const LoadingSkeleton = memo(function LoadingSkeleton({
  variant = 'page',
}: LoadingSkeletonProps) {
  if (variant === 'pane') {
    return (
      <div
        role="status"
        aria-label="Loading proof"
        aria-busy="true"
        className="relative z-[12] max-w-[780px] w-full mx-auto px-4 sm:px-6 pt-[calc(var(--toolbar-bottom)+18px)] space-y-4"
      >
        <span className="sr-only">Loading proof…</span>
        <ProofCardSilhouette />
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-label="Loading proof"
      aria-busy="true"
      className="fixed inset-0 bg-[var(--bg)] flex flex-col items-center pt-[calc(var(--toolbar-bottom)+18px)] px-4 sm:px-6 overflow-hidden"
    >
      <span className="sr-only">Loading proof…</span>

      {/* Subtle ghost top-bar strip matching the floating island chrome */}
      <div
        aria-hidden="true"
        className="fixed top-[8px] sm:top-[14px] left-[8px] sm:left-[14px] right-[8px] sm:right-[14px] flex items-center justify-between gap-2 pointer-events-none"
      >
        <div className="h-[42px] w-[156px] sm:w-[248px] rounded-[12px] bg-[var(--island-bg)] border border-[var(--island-border)] flex items-center gap-2 px-3">
          <div className={`h-4 w-12 rounded bg-[var(--chip-bg)] ${SHIMMER}`} />
          <div className={`h-4 w-20 sm:w-28 rounded bg-[var(--island-border)] ${SHIMMER}`} />
        </div>
        <div className="hidden md:flex h-[42px] w-[124px] rounded-[12px] bg-[var(--island-bg)] border border-[var(--island-border)] items-center justify-center px-3">
          <div className={`h-4 w-20 rounded bg-[var(--chip-bg)] ${SHIMMER}`} />
        </div>
        <div className="flex items-center gap-2">
          <div className="h-[42px] w-[96px] sm:w-[138px] rounded-[12px] bg-[var(--island-bg)] border border-[var(--island-border)] flex items-center justify-center gap-2 px-3">
            <div className={`h-4 w-10 rounded bg-[var(--chip-bg)] ${SHIMMER}`} />
            <div className={`hidden sm:block h-4 w-14 rounded bg-[var(--island-border)] ${SHIMMER}`} />
          </div>
          <div className="h-[42px] w-[76px] sm:w-[108px] rounded-[12px] bg-[var(--island-bg)] border border-[var(--island-border)] flex items-center justify-center gap-1.5 px-2.5">
            <div className={`h-5 w-5 rounded bg-[var(--chip-bg)] ${SHIMMER}`} />
            <div className={`h-5 w-5 rounded bg-[var(--chip-bg)] ${SHIMMER}`} />
          </div>
        </div>
      </div>

      <div className="max-w-[780px] w-full space-y-4">
        <ProofCardSilhouette />
      </div>
    </div>
  );
});
