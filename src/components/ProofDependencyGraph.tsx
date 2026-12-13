import { ArrowDown, ArrowUpRight, ChevronDown, ChevronUp, GitBranch, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ProofSummary } from '../data/types';
import {
  filterUsedByNodes,
  getProofNeighborhood,
  type GraphNodeInfo,
  type UsedByFilter,
} from '../engine/proofGraph';

interface ProofDependencyGraphProps {
  item: ProofSummary;
  onNavigate: (target: ProofSummary) => void;
  /** Compact stacked layout for narrow split panes */
  compact?: boolean;
  /** Optional close handler when displayed as a floating popover over LIVE canvas */
  onClose?: () => void;
}

interface EdgeGeometry {
  id: string;
  nodeKey: string;
  side: 'left' | 'right';
  isPyq: boolean;
  d: string;
  tipX: number;
  tipY: number;
}

const DEFAULT_VISIBLE_LIMIT = 6;

export function ProofDependencyGraph({
  item,
  onNavigate,
  compact = false,
  onClose,
}: ProofDependencyGraphProps) {
  const [usedByFilter, setUsedByFilter] = useState<UsedByFilter>('all');
  const [showAllDeps, setShowAllDeps] = useState(false);
  const [showAllUses, setShowAllUses] = useState(false);
  const [showAllIndirect, setShowAllIndirect] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [edges, setEdges] = useState<EdgeGeometry[]>([]);
  const [svgSize, setSvgSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const centerRef = useRef<HTMLDivElement | null>(null);
  const leftNodeRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const rightNodeRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const neighborhood = useMemo(() => getProofNeighborhood(item), [item]);

  // Reset local view state whenever the active proof changes
  useEffect(() => {
    setUsedByFilter('all');
    setShowAllDeps(false);
    setShowAllUses(false);
    setShowAllIndirect(false);
    setHoveredKey(null);
  }, [item.chapter, item.id]);

  const filteredUsedBy = useMemo(
    () => filterUsedByNodes(neighborhood, usedByFilter),
    [neighborhood, usedByFilter]
  );

  const visibleDeps = useMemo(
    () =>
      showAllDeps
        ? neighborhood.dependsOn
        : neighborhood.dependsOn.slice(0, DEFAULT_VISIBLE_LIMIT),
    [neighborhood.dependsOn, showAllDeps]
  );
  const hiddenDepsCount = Math.max(0, neighborhood.dependsOn.length - visibleDeps.length);

  const visibleUses = useMemo(
    () =>
      showAllUses ? filteredUsedBy : filteredUsedBy.slice(0, DEFAULT_VISIBLE_LIMIT),
    [filteredUsedBy, showAllUses]
  );
  const hiddenUsesCount = Math.max(0, filteredUsedBy.length - visibleUses.length);

  const showIndirectSection =
    neighborhood.indirectPyqs.length > 0 &&
    (usedByFilter === 'pyqs' || (usedByFilter === 'all' && neighborhood.directPyqCount === 0));
  const visibleIndirect = showAllIndirect
    ? neighborhood.indirectPyqs
    : neighborhood.indirectPyqs.slice(0, 4);
  const hiddenIndirectCount = Math.max(0, neighborhood.indirectPyqs.length - visibleIndirect.length);

  const hasAnyNeighbors =
    neighborhood.dependsOn.length > 0 || neighborhood.usedBy.length > 0;

  const lastGeomSigRef = useRef<string>('');

  // Measure DOM node positions to draw exact curved SVG flow arrows on horizontal layout
  useLayoutEffect(() => {
    if (compact || !hasAnyNeighbors) {
      if (lastGeomSigRef.current !== 'empty') {
        lastGeomSigRef.current = 'empty';
        setEdges([]);
      }
      return;
    }

    const computeEdges = () => {
      const stage = stageRef.current;
      const centerEl = centerRef.current;
      if (!stage || !centerEl) return;

      const stageRect = stage.getBoundingClientRect();
      const scaleX = stage.offsetWidth > 0 ? stageRect.width / stage.offsetWidth : 1;
      const scaleY = stage.offsetHeight > 0 ? stageRect.height / stage.offsetHeight : 1;
      const stageW = stage.offsetWidth || stageRect.width;
      const stageH = stage.offsetHeight || stageRect.height;

      // Only render horizontal SVG edges when the 3-column desktop/tablet layout is active
      if (stageW < 600) {
        if (lastGeomSigRef.current !== 'narrow') {
          lastGeomSigRef.current = 'narrow';
          setEdges([]);
        }
        return;
      }

      const centerRect = centerEl.getBoundingClientRect();
      const cxLeft = (centerRect.left - stageRect.left) / scaleX;
      const cxRight = (centerRect.right - stageRect.left) / scaleX;
      const cy = (centerRect.top - stageRect.top + centerRect.height / 2) / scaleY;

      const nextEdges: EdgeGeometry[] = [];

      for (const dep of visibleDeps) {
        const el = leftNodeRefs.current.get(dep.key);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        const x1 = Math.round((r.right - stageRect.left) / scaleX + 2);
        const y1 = Math.round((r.top - stageRect.top + r.height / 2) / scaleY);
        const x2 = Math.round(cxLeft - 6);
        const y2 = Math.round(cy);
        if (x2 <= x1 + 8) continue;
        const cpx = Math.round((x1 + x2) / 2);
        nextEdges.push({
          id: `L-${dep.key}`,
          nodeKey: dep.key,
          side: 'left',
          isPyq: dep.isPyq,
          d: `M ${x1} ${y1} C ${cpx} ${y1}, ${cpx} ${y2}, ${x2} ${y2}`,
          tipX: x2,
          tipY: y2,
        });
      }

      for (const use of visibleUses) {
        const el = rightNodeRefs.current.get(use.key);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        const x1 = Math.round(cxRight + 2);
        const y1 = Math.round(cy);
        const x2 = Math.round((r.left - stageRect.left) / scaleX - 6);
        const y2 = Math.round((r.top - stageRect.top + r.height / 2) / scaleY);
        if (x2 <= x1 + 8) continue;
        const cpx = Math.round((x1 + x2) / 2);
        nextEdges.push({
          id: `R-${use.key}`,
          nodeKey: use.key,
          side: 'right',
          isPyq: use.isPyq,
          d: `M ${x1} ${y1} C ${cpx} ${y1}, ${cpx} ${y2}, ${x2} ${y2}`,
          tipX: x2,
          tipY: y2,
        });
      }

      const w = Math.round(stageW);
      const h = Math.round(stageH);
      const sig = `${w}x${h}|${nextEdges.map((e) => `${e.id}:${e.d}`).join(';')}`;
      if (sig === lastGeomSigRef.current) return;
      lastGeomSigRef.current = sig;
      setSvgSize({ w, h });
      setEdges(nextEdges);
    };

    computeEdges();

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => computeEdges()) : null;
    if (observer && stageRef.current) {
      observer.observe(stageRef.current);
    }
    window.addEventListener('resize', computeEdges);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', computeEdges);
    };
  }, [compact, hasAnyNeighbors, visibleDeps, visibleUses]);

  if (!hasAnyNeighbors) return null;

  const renderNodeButton = (node: GraphNodeInfo, side: 'left' | 'right') => {
    const isHovered = hoveredKey === node.key;
    const isDimmed = hoveredKey !== null && !isHovered;
    const pyqText = node.pyqLabels[0] || (node.isPyq ? 'Official PYQ' : null);
    const displayTitle =
      pyqText && node.pyqTopic && /^(ISI|CMI)\s+\d{4}/i.test(node.item.title)
        ? node.pyqTopic
        : node.item.title;

    return (
      <button
        key={node.key}
        type="button"
        ref={(el) => {
          const map = side === 'left' ? leftNodeRefs.current : rightNodeRefs.current;
          if (el) map.set(node.key, el);
          else map.delete(node.key);
        }}
        onClick={() => onNavigate(node.item)}
        onMouseEnter={() => setHoveredKey(node.key)}
        onMouseLeave={() => setHoveredKey((curr) => (curr === node.key ? null : curr))}
        onFocus={() => setHoveredKey(node.key)}
        onBlur={() => setHoveredKey((curr) => (curr === node.key ? null : curr))}
        aria-label={`${side === 'left' ? 'Prerequisite' : 'Used by'} Chapter ${node.item.chapter} ${node.item.badge} ${node.item.title}`}
        className={`group w-full text-left px-3 py-2 rounded-lg border transition-all duration-150 cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
          isHovered
            ? side === 'left'
              ? 'bg-[var(--blue)]/10 border-[var(--blue)]/55 shadow-xs'
              : node.isPyq
                ? 'bg-[var(--red)]/10 border-[var(--red)]/55 shadow-xs'
                : 'bg-[var(--accent-soft)] border-[var(--accent-border)] shadow-xs'
            : 'bg-[var(--bg)] border-[var(--island-border)] hover:border-[var(--accent-border)]'
        } ${isDimmed ? 'opacity-65' : 'opacity-100'}`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[11px] leading-snug tabular-nums overflow-hidden">
            <span
              className={`font-bold whitespace-nowrap shrink-0 ${
                side === 'left'
                  ? 'text-[var(--blue)]'
                  : node.isPyq
                    ? 'text-[var(--red)]'
                    : 'text-[var(--accent)]'
              }`}
            >
              Ch.{node.item.chapter} · {node.item.badge}
            </span>
            {pyqText && (
              <>
                <span aria-hidden="true" className="text-[var(--muted)] shrink-0">
                  ·
                </span>
                <span className="font-semibold text-[var(--red)] truncate">{pyqText}</span>
              </>
            )}
          </div>
          <div className="text-[12.5px] font-medium text-[var(--ink)] truncate mt-0.5">
            {displayTitle}
          </div>
        </div>
        <ArrowUpRight
          size={14}
          className={`shrink-0 transition-transform duration-150 ${
            isHovered
              ? 'translate-x-0.5 -translate-y-0.5 text-[var(--accent)]'
              : 'text-[var(--muted)]/60 group-hover:text-[var(--accent)]'
          }`}
        />
      </button>
    );
  };

  return (
    <section
      id="proofDependencyGraph"
      data-testid="dependency-mini-graph"
      aria-label={`Dependency graph for ${item.badge}`}
      className={
        onClose
          ? 'px-4 py-3.5 space-y-3 border border-[var(--island-border)] rounded-2xl bg-[var(--bg)]'
          : 'sketch-card px-4 py-3.5 space-y-3'
      }
    >
      {/* Header & Interactive Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--island-border)]">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <GitBranch size={14} className="text-[var(--accent)] shrink-0" />
            <h3 className="text-[13.5px] font-bold text-[var(--ink)] m-0 leading-tight">
              Dependency Map
            </h3>
          </div>
          <div className="text-[11.5px] text-[var(--muted)] tabular-nums mt-0.5 flex items-center gap-1.5 flex-wrap">
            <span>
              {neighborhood.dependsOn.length}{' '}
              {neighborhood.dependsOn.length === 1 ? 'prerequisite' : 'prerequisites'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {neighborhood.usedBy.length}{' '}
              {neighborhood.usedBy.length === 1 ? 'downstream use' : 'downstream uses'}
            </span>
            {neighborhood.totalPyqCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[var(--red)]">
                  {neighborhood.totalPyqCount} ISI/CMI{' '}
                  {neighborhood.totalPyqCount === 1 ? 'PYQ' : 'PYQs'}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {(neighborhood.usedBy.length > 0 || neighborhood.indirectPyqs.length > 0) && (
            <div
              className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-[var(--chip-bg)] border border-[var(--island-border)]"
              role="group"
              aria-label="Filter downstream uses"
            >
              <button
                type="button"
                aria-pressed={usedByFilter === 'all'}
                onClick={() => {
                  setUsedByFilter('all');
                  setShowAllUses(false);
                }}
                className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  usedByFilter === 'all'
                    ? 'bg-[var(--bg)] text-[var(--ink)] shadow-2xs border border-[var(--island-border)]'
                    : 'text-[var(--muted)] hover:text-[var(--ink)] border border-transparent'
                }`}
              >
                All ({neighborhood.usedBy.length})
              </button>
              {neighborhood.theoryUsedByCount > 0 && (
                <button
                  type="button"
                  aria-pressed={usedByFilter === 'theory'}
                  onClick={() => {
                    setUsedByFilter('theory');
                    setShowAllUses(false);
                  }}
                  className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    usedByFilter === 'theory'
                      ? 'bg-[var(--bg)] text-[var(--accent)] shadow-2xs border border-[var(--island-border)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)] border border-transparent'
                  }`}
                >
                  Theory ({neighborhood.theoryUsedByCount})
                </button>
              )}
              {neighborhood.totalPyqCount > 0 && (
                <button
                  type="button"
                  aria-pressed={usedByFilter === 'pyqs'}
                  onClick={() => {
                    setUsedByFilter('pyqs');
                    setShowAllUses(false);
                  }}
                  className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    usedByFilter === 'pyqs'
                      ? 'bg-[var(--bg)] text-[var(--red)] shadow-2xs border border-[var(--island-border)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)] border border-transparent'
                  }`}
                >
                  PYQs ({neighborhood.totalPyqCount})
                </button>
              )}
            </div>
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dependency map"
              className="tool-btn icon-only"
              title="Close dependency map"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* 3-Column Interactive Flow Stage (stacks cleanly on narrow/split/mobile views) */}
      <div
        ref={stageRef}
        className={`relative grid items-center gap-y-3 ${
          compact
            ? 'grid-cols-1'
            : 'grid-cols-1 md:grid-cols-[minmax(0,1fr)_48px_168px_48px_minmax(0,1fr)]'
        }`}
      >
        {/* Dynamic SVG Bézier Arrows connecting Prerequisites -> Current -> Used By */}
        {!compact && edges.length > 0 && svgSize.w > 0 && (
          <svg
            aria-hidden="true"
            width={svgSize.w}
            height={svgSize.h}
            viewBox={`0 0 ${svgSize.w} ${svgSize.h}`}
            className="hidden md:block pointer-events-none absolute inset-0 overflow-visible"
          >
            {edges.map((edge) => {
              const isHighlighted = hoveredKey === edge.nodeKey;
              const isDimmed = hoveredKey !== null && !isHighlighted;
              const strokeColor =
                edge.side === 'left'
                  ? isHighlighted
                    ? 'var(--blue)'
                    : 'var(--ghost)'
                  : edge.isPyq && isHighlighted
                    ? 'var(--red)'
                    : isHighlighted
                      ? 'var(--accent)'
                      : 'var(--ghost)';
              return (
                <g key={edge.id} style={{ opacity: isDimmed ? 0.25 : 1, transition: 'opacity 140ms ease' }}>
                  <path
                    d={edge.d}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={isHighlighted ? 2.1 : 1.4}
                    strokeLinecap="round"
                  />
                  <polygon
                    points={`${edge.tipX + 5},${edge.tipY} ${edge.tipX - 2},${edge.tipY - 3.5} ${edge.tipX - 2},${edge.tipY + 3.5}`}
                    fill={strokeColor}
                  />
                </g>
              );
            })}
          </svg>
        )}

        {/* Column 1: Depends On (Prerequisites) */}
        <div className="min-w-0 space-y-1.5 relative z-[1]">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[var(--muted)] px-0.5">
            <span>Depends on</span>
            <span className="tabular-nums">{neighborhood.dependsOn.length}</span>
          </div>

          {neighborhood.dependsOn.length === 0 ? (
            <div className="px-3 py-2.5 rounded-lg border border-dashed border-[var(--island-border)] text-[12px] text-[var(--muted)] leading-snug">
              Foundational result with no earlier prerequisites in this syllabus.
            </div>
          ) : (
            <div className="space-y-1.5">
              {visibleDeps.map((dep) => renderNodeButton(dep, 'left'))}
              {hiddenDepsCount > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAllDeps(true)}
                  className="w-full py-1.5 px-2.5 rounded-lg text-[11.5px] font-semibold text-[var(--blue)] hover:bg-[var(--btn-hover)] transition-colors flex items-center justify-center gap-1 cursor-pointer tabular-nums"
                >
                  <ChevronDown size={13} />
                  <span>Show {hiddenDepsCount} more prerequisites</span>
                </button>
              )}
              {showAllDeps && neighborhood.dependsOn.length > DEFAULT_VISIBLE_LIMIT && (
                <button
                  type="button"
                  onClick={() => setShowAllDeps(false)}
                  className="w-full py-1 px-2.5 rounded-lg text-[11px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--btn-hover)] transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <ChevronUp size={13} />
                  <span>Show fewer</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Left Connector Spacer (horizontal) / Down Arrow (stacked) */}
        {!compact && <div className="hidden md:block" aria-hidden="true" />}
        <div
          className={`flex justify-center text-[var(--muted)]/70 ${compact ? '' : 'md:hidden'}`}
          aria-hidden="true"
        >
          <ArrowDown size={15} />
        </div>

        {/* Column 3: Focal Current Proof Node */}
        <div
          ref={centerRef}
          className="relative z-[1] rounded-xl px-3 py-2.5 bg-[var(--accent-soft)] border border-[var(--accent-border)] text-center space-y-0.5"
        >
          <div className="text-[10.5px] font-semibold text-[var(--accent)] tabular-nums">
            Current · Ch.{item.chapter}
          </div>
          <div className="text-[13.5px] font-bold text-[var(--ink)] leading-snug">
            {item.badge}
          </div>
          <div className="text-[11.5px] text-[var(--muted)] leading-snug line-clamp-2">
            {item.title}
          </div>
          {neighborhood.center.pyqLabels.length > 0 && (
            <div className="text-[10.5px] font-semibold text-[var(--red)] pt-0.5 truncate">
              {neighborhood.center.pyqLabels[0]}
            </div>
          )}
        </div>

        {/* Right Connector Spacer (horizontal) / Down Arrow (stacked) */}
        {!compact && <div className="hidden md:block" aria-hidden="true" />}
        <div
          className={`flex justify-center text-[var(--muted)]/70 ${compact ? '' : 'md:hidden'}`}
          aria-hidden="true"
        >
          <ArrowDown size={15} />
        </div>

        {/* Column 5: Used By (Downstream Theorems, Examples & PYQs) */}
        <div className="min-w-0 space-y-1.5 relative z-[1]">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[var(--muted)] px-0.5">
            <span>
              {usedByFilter === 'theory'
                ? 'Used by · Theory'
                : usedByFilter === 'pyqs'
                  ? 'Direct ISI/CMI PYQs'
                  : 'Used by'}
            </span>
            <span className="tabular-nums">{filteredUsedBy.length}</span>
          </div>

          {filteredUsedBy.length === 0 ? (
            <div className="px-3 py-2.5 rounded-lg border border-dashed border-[var(--island-border)] text-[12px] text-[var(--muted)] leading-snug">
              {usedByFilter === 'pyqs' && neighborhood.indirectPyqs.length > 0
                ? 'No direct PYQ links; see 2-hop ISI/CMI exam applications below.'
                : usedByFilter === 'all'
                  ? 'Terminal exercise; no later results depend on this proof.'
                  : 'No direct items in this filter.'}
            </div>
          ) : (
            <div className="space-y-1.5">
              {visibleUses.map((use) => renderNodeButton(use, 'right'))}
              {hiddenUsesCount > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAllUses(true)}
                  className="w-full py-1.5 px-2.5 rounded-lg text-[11.5px] font-semibold text-[var(--accent)] hover:bg-[var(--btn-hover)] transition-colors flex items-center justify-center gap-1 cursor-pointer tabular-nums"
                >
                  <ChevronDown size={13} />
                  <span>Show {hiddenUsesCount} more uses</span>
                </button>
              )}
              {showAllUses && filteredUsedBy.length > DEFAULT_VISIBLE_LIMIT && (
                <button
                  type="button"
                  onClick={() => setShowAllUses(false)}
                  className="w-full py-1 px-2.5 rounded-lg text-[11px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--btn-hover)] transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <ChevronUp size={13} />
                  <span>Show fewer</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 2-Hop ISI/CMI Exam Reach (shown in PYQs filter or when a theorem feeds PYQs via a bridge lemma) */}
      {showIndirectSection && (
        <div className="pt-2.5 border-t border-[var(--island-border)] space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[var(--muted)]">
            <span>Downstream ISI / CMI PYQs (via intermediate theorem)</span>
            <span className="tabular-nums">{neighborhood.indirectPyqs.length}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {visibleIndirect.map(({ node, via }) => (
              <button
                key={`ind-${node.key}`}
                type="button"
                onClick={() => onNavigate(node.item)}
                aria-label={`Downstream PYQ Chapter ${node.item.chapter} ${node.item.badge} via ${via.item.badge}`}
                className="text-left px-3 py-2 rounded-lg border border-[var(--island-border)] bg-[var(--bg)] hover:border-[var(--red)]/50 hover:bg-[var(--red)]/5 transition-colors cursor-pointer flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-[11px] leading-snug tabular-nums truncate">
                    <span className="font-bold text-[var(--red)]">
                      {node.pyqLabels[0] || `Ch.${node.item.chapter} · ${node.item.badge}`}
                    </span>
                    <span className="text-[var(--muted)]"> · via {via.item.badge}</span>
                  </div>
                  <div className="text-[12px] font-medium text-[var(--ink)] truncate mt-0.5">
                    {node.item.title}
                  </div>
                </div>
                <ArrowUpRight size={13} className="shrink-0 text-[var(--muted)]" />
              </button>
            ))}
          </div>
          {hiddenIndirectCount > 0 && (
            <button
              type="button"
              onClick={() => setShowAllIndirect(true)}
              className="text-[11.5px] font-semibold text-[var(--red)] hover:underline cursor-pointer tabular-nums"
            >
              Show {hiddenIndirectCount} more downstream PYQs
            </button>
          )}
        </div>
      )}
    </section>
  );
}
