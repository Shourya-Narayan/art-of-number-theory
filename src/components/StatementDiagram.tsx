interface StatementDiagramProps {
  kind: 'carrom-examples';
}

export function StatementDiagram({ kind }: StatementDiagramProps) {
  if (kind !== 'carrom-examples') return null;

  return (
    <div
      id="carromExamplesDiagram"
      className="mt-3 pt-3 border-t border-[var(--island-border)] flex flex-wrap items-center justify-center gap-6 sm:gap-10"
      aria-label="CMI 2018 Q6 example trajectories on the unit square"
    >
      {/* Example 1: [(0.5, 0.5); (1, 0)]: bounce number 2, return time 2 */}
      <figure className="flex flex-col items-center gap-1.5 m-0">
        <svg
          width="136"
          height="136"
          viewBox="0 0 136 136"
          role="img"
          aria-label="Unit square showing horizontal trajectory from (0.5, 0.5) with velocity (1, 0) and bounce number 2"
          className="overflow-visible"
        >
          {/* Unit square border */}
          <rect
            x="18"
            y="18"
            width="100"
            height="100"
            rx="2"
            fill="var(--chip-bg)"
            stroke="var(--ink)"
            strokeWidth="1.8"
          />
          {/* Corner pockets */}
          {[
            [18, 18],
            [118, 18],
            [18, 118],
            [118, 118],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2.6" fill="var(--muted)" />
          ))}
          {/* Horizontal trajectory y = 0.5 */}
          <line
            x1="18"
            y1="68"
            x2="118"
            y2="68"
            stroke="var(--blue)"
            strokeWidth="2.2"
          />
          {/* Rightward velocity arrow */}
          <path
            d="M 80 62 L 90 68 L 80 74"
            fill="none"
            stroke="var(--blue)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Starting point (0.5, 0.5) */}
          <circle cx="68" cy="68" r="4.2" fill="var(--green)" stroke="var(--bg)" strokeWidth="1.5" />
          {/* Bounce points on x = 0 and x = 1 */}
          <circle cx="18" cy="68" r="3.2" fill="var(--blue)" />
          <circle cx="118" cy="68" r="3.2" fill="var(--blue)" />
        </svg>
        <figcaption className="text-[11.5px] text-[var(--muted)] tabular-nums text-center">
          <span className="font-semibold text-[var(--ink)]">[(.5, .5); (1, 0)]</span>
          <span> · 2 bounces · t = 2</span>
        </figcaption>
      </figure>

      {/* Example 2: [(0.25, 0.75); (1, 1)]: bounce number 4 */}
      <figure className="flex flex-col items-center gap-1.5 m-0">
        <svg
          width="136"
          height="136"
          viewBox="0 0 136 136"
          role="img"
          aria-label="Unit square showing diamond trajectory from (0.25, 0.75) with velocity (1, 1) and bounce number 4"
          className="overflow-visible"
        >
          {/* Unit square border */}
          <rect
            x="18"
            y="18"
            width="100"
            height="100"
            rx="2"
            fill="var(--chip-bg)"
            stroke="var(--ink)"
            strokeWidth="1.8"
          />
          {/* Corner pockets */}
          {[
            [18, 18],
            [118, 18],
            [18, 118],
            [118, 118],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2.6" fill="var(--muted)" />
          ))}
          {/* Diamond trajectory: (0.5,1) -> (1,0.5) -> (0.5,0) -> (0,0.5) -> (0.5,1) */}
          <polygon
            points="68,18 118,68 68,118 18,68"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Down-left direction arrow on lower-right edge (matching exam diagram) */}
          <path
            d="M 97 82 L 90 96 L 104 89"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Starting point (0.25, 0.75) -> x = 18+25 = 43, y = 18+25 = 43 */}
          <circle cx="43" cy="43" r="4.2" fill="var(--green)" stroke="var(--bg)" strokeWidth="1.5" />
          {/* 4 edge bounce points */}
          <circle cx="68" cy="18" r="3.2" fill="var(--gold)" />
          <circle cx="118" cy="68" r="3.2" fill="var(--blue)" />
          <circle cx="68" cy="118" r="3.2" fill="var(--gold)" />
          <circle cx="18" cy="68" r="3.2" fill="var(--blue)" />
        </svg>
        <figcaption className="text-[11.5px] text-[var(--muted)] tabular-nums text-center">
          <span className="font-semibold text-[var(--ink)]">[(.25, .75); (1, 1)]</span>
          <span> · 4 bounces · t = 2</span>
        </figcaption>
      </figure>
    </div>
  );
}
