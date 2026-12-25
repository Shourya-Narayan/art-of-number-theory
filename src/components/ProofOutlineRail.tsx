import { memo, type RefObject } from 'react';

const FOCUS_RING_CLASS =
  'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]';

export interface ProofOutlineSection {
  id: string;
  label: string;
  kind?: 'step' | 'section';
  stepIndex?: number;
}

export interface ProofOutlineRailProps {
  sections: ReadonlyArray<ProofOutlineSection>;
  activeSectionId: string | null;
  scrollProgress: number;
  progressFillRef?: RefObject<HTMLDivElement | null>;
  progressLabelRef?: RefObject<HTMLSpanElement | null>;
  progressBarRef?: RefObject<HTMLDivElement | null>;
  onJumpSection: (id: string) => void;
}

export const ProofOutlineRail = memo(function ProofOutlineRail({
  sections,
  activeSectionId,
  scrollProgress,
  progressFillRef,
  progressLabelRef,
  progressBarRef,
  onJumpSection,
}: ProofOutlineRailProps) {
  if (sections.length === 0) return null;

  const clampedProgress = Number.isFinite(scrollProgress)
    ? Math.min(1, Math.max(0, scrollProgress))
    : 0;
  const progressPct = Math.round(clampedProgress * 100);
  const isStepActive = Boolean(activeSectionId && activeSectionId.startsWith('wb-sec-step-'));

  return (
    <nav
      aria-label="On this proof"
      data-testid="proof-outline-rail"
      className="hidden xl:flex [.notes-open_&]:hidden flex-col fixed right-5 top-[calc(var(--toolbar-bottom)+24px)] z-[20] w-[176px] max-h-[calc(100dvh-var(--toolbar-bottom)-196px)] opacity-65 hover:opacity-100 focus-within:opacity-100 transition-opacity duration-150 select-none"
    >
      <div className="mb-2 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.09em] text-[var(--muted)]">
            On this proof
          </span>
          <span
            ref={progressLabelRef}
            className="text-[10px] font-medium tabular-nums text-[var(--muted)]/80"
          >
            {progressPct}%
          </span>
        </div>
        <div
          ref={progressBarRef}
          className="h-[2px] w-full rounded-full bg-[var(--island-border)] overflow-hidden"
          role="progressbar"
          aria-label="Proof reading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPct}
        >
          <div
            ref={progressFillRef}
            className="h-full w-full bg-[var(--accent)] rounded-full origin-left will-change-transform"
            style={{ transform: `scaleX(${clampedProgress})` }}
          />
        </div>
      </div>

      <ul className="m-0 p-0 list-none border-l border-[var(--island-border)] overflow-y-auto space-y-0.5 pr-1">
        {sections.map((section) => {
          const isActive = section.id === activeSectionId;
          const isStep = section.kind === 'step';
          const isParentOfActiveStep = section.id === 'wb-sec-steps' && isStepActive;

          return (
            <li key={section.id} className="relative">
              <button
                type="button"
                onClick={() => onJumpSection(section.id)}
                aria-current={isActive ? 'location' : undefined}
                title={section.label}
                className={`w-full text-left py-1 pr-1.5 -ml-px border-l-2 transition-colors cursor-pointer flex items-center gap-1.5 leading-snug ${FOCUS_RING_CLASS} ${
                  isStep ? 'pl-4 text-[11px]' : 'pl-2.5 text-[11.5px]'
                } ${
                  isActive
                    ? 'border-[var(--accent)] text-[var(--ink)] font-semibold'
                    : isParentOfActiveStep
                      ? 'border-transparent text-[var(--ink)]/85 hover:text-[var(--ink)] hover:border-[var(--muted)]/45 font-semibold'
                      : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--muted)]/45 font-medium'
                }`}
              >
                {isStep && section.stepIndex !== undefined && (
                  <span
                    className={`shrink-0 text-[10px] tabular-nums ${
                      isActive ? 'text-[var(--accent)] font-bold' : 'text-[var(--muted)]/75'
                    }`}
                  >
                    {section.stepIndex + 1}.
                  </span>
                )}
                <span className="truncate">{section.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
});
