import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Compass,
  GitBranch,
  X,
} from 'lucide-react';
import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ALL_PROOF_ITEMS } from '../data/catalogIndex';
import type { ContentId } from '../data/contentIdentity';
import type { ProofSummary } from '../data/types';
import type { ItemLearningSummary } from '../engine/learningHistory';
import {
  assessPrerequisiteReadiness,
  buildMasteryIndex,
  type ItemMasteryState,
  type ManualProgressInput,
  type PrerequisiteReadiness,
} from '../engine/mastery';
import {
  filterUsedByNodes,
  getCatalogProofGraph,
  getProofNeighborhood,
  type DiscoveryRelationLink,
  type GraphNodeInfo,
  type UsedByFilter,
} from '../engine/proofGraph';
import {
  formatDiscoveryLinkAriaLabel,
  formatIndirectPyqAriaLabel,
  getDiscoveryRelationDisplay,
  getDistinctIntermediates,
  getMasteryDisplayMeta,
  getNodeDisplayTitle,
  getNodePyqLabel,
  getOrderedDiscoveryLinks,
  getReadinessDisplayMeta,
  hasDependencyLinks,
  hasProofNeighborhoodContent,
  MASTERY_BADGE_TONE_CLASSES,
  type DiscoveryBadgeTone,
} from './proofNeighborhoodDisplay';

export interface ProofDependencyGraphProps {
  item: ProofSummary;
  onNavigate: (target: ProofSummary) => void;
  /** Compact stacked layout for narrow split panes */
  compact?: boolean;
  /** Optional close handler when displayed as a floating popover over LIVE canvas */
  onClose?: () => void;
  masteryById?: ReadonlyMap<ContentId, ItemMasteryState>;
  readiness?: PrerequisiteReadiness;
  learningSummaries?: Readonly<Record<ContentId, ItemLearningSummary>>;
  progressMap?: Readonly<Record<string, ManualProgressInput>>;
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

interface GraphViewState {
  itemKey: string;
  usedByFilter: UsedByFilter;
  showAllDeps: boolean;
  showAllUses: boolean;
  showAllIndirect: boolean;
  showAllDiscovery: boolean;
  collapsed: boolean;
}

const DEFAULT_VISIBLE_LIMIT = 6;
const DEFAULT_INDIRECT_LIMIT = 4;

const DEFAULT_VIEW_STATE: Omit<GraphViewState, 'itemKey'> = {
  usedByFilter: 'all',
  showAllDeps: false,
  showAllUses: false,
  showAllIndirect: false,
  showAllDiscovery: false,
  collapsed: false,
};

const FOCUS_RING_CLASS =
  'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]';

const DISCOVERY_BADGE_TONE_CLASSES: Record<DiscoveryBadgeTone, string> = {
  violet: 'bg-[var(--violet)]/10 text-[var(--violet)] border-[var(--violet)]/35',
  green: 'bg-[var(--green-soft)] text-[var(--green)] border-[var(--green)]/35',
  gold: 'bg-[var(--gold-soft)] text-[var(--gold)] border-[var(--gold)]/35',
};

const DEFAULT_UNSEEN_DISPLAY_STATE: Pick<ItemMasteryState, 'tier' | 'needsReview'> = {
  tier: 'unseen',
  needsReview: false,
};

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export const ProofDependencyGraph = memo(function ProofDependencyGraph({
  item,
  onNavigate,
  compact = false,
  onClose,
  masteryById,
  readiness: providedReadiness,
  learningSummaries,
  progressMap,
}: ProofDependencyGraphProps) {
  const neighborhood = useMemo(() => getProofNeighborhood(item), [item]);
  const itemKey = neighborhood.center.key;

  const [viewState, setViewState] = useState<GraphViewState>(() => ({
    itemKey,
    ...DEFAULT_VIEW_STATE,
  }));
  const [hoverState, setHoverState] = useState<{ itemKey: string; nodeKey: string | null }>({
    itemKey,
    nodeKey: null,
  });
  const [edges, setEdges] = useState<EdgeGeometry[]>([]);
  const [svgSize, setSvgSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const centerRef = useRef<HTMLDivElement | null>(null);
  const leftNodeRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const rightNodeRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const activeViewState =
    viewState.itemKey === itemKey ? viewState : { itemKey, ...DEFAULT_VIEW_STATE };
  const hoveredKey = hoverState.itemKey === itemKey ? hoverState.nodeKey : null;

  const effectiveUsedByFilter: UsedByFilter =
    activeViewState.usedByFilter === 'theory' && neighborhood.theoryUsedByCount === 0
      ? 'all'
      : activeViewState.usedByFilter === 'pyqs' && neighborhood.totalPyqCount === 0
        ? 'all'
        : activeViewState.usedByFilter;

  const updateViewState = (patch: Partial<Omit<GraphViewState, 'itemKey'>>) => {
    setViewState((prev) => ({
      ...(prev.itemKey === itemKey ? prev : { itemKey, ...DEFAULT_VIEW_STATE }),
      ...patch,
    }));
  };

  const selectUsedByFilter = (nextFilter: UsedByFilter) => {
    updateViewState({
      usedByFilter: nextFilter,
      showAllUses: false,
      showAllIndirect: false,
    });
  };

  const setHoveredKey = (next: string | null | ((curr: string | null) => string | null)) => {
    setHoverState((prev) => {
      const current = prev.itemKey === itemKey ? prev.nodeKey : null;
      const resolved = typeof next === 'function' ? next(current) : next;
      if (prev.itemKey === itemKey && prev.nodeKey === resolved) return prev;
      return { itemKey, nodeKey: resolved };
    });
  };

  const hasDeps = hasDependencyLinks(neighborhood);
  const discoveryLinks = useMemo(
    () => getOrderedDiscoveryLinks(neighborhood.discovery),
    [neighborhood.discovery]
  );
  const discoveryCount = discoveryLinks.length;
  const hasAnyContent = hasProofNeighborhoodContent(neighborhood);

  const hasMasteryInputs =
    masteryById !== undefined || learningSummaries !== undefined || progressMap !== undefined;

  const resolvedMasteryById = useMemo<ReadonlyMap<ContentId, ItemMasteryState> | null>(() => {
    if (!hasAnyContent || !hasMasteryInputs) return null;
    if (masteryById !== undefined) return masteryById;
    return buildMasteryIndex(ALL_PROOF_ITEMS, learningSummaries, progressMap);
  }, [hasAnyContent, hasMasteryInputs, masteryById, learningSummaries, progressMap]);

  const readiness = useMemo(
    () =>
      providedReadiness ??
      (resolvedMasteryById
        ? assessPrerequisiteReadiness(item, getCatalogProofGraph(), resolvedMasteryById)
        : null),
    [providedReadiness, item, resolvedMasteryById]
  );

  const filteredUsedBy = useMemo(
    () => filterUsedByNodes(neighborhood, effectiveUsedByFilter),
    [neighborhood, effectiveUsedByFilter]
  );

  const visibleDeps = useMemo(
    () =>
      activeViewState.showAllDeps
        ? neighborhood.dependsOn
        : neighborhood.dependsOn.slice(0, DEFAULT_VISIBLE_LIMIT),
    [neighborhood.dependsOn, activeViewState.showAllDeps]
  );
  const hiddenDepsCount = Math.max(0, neighborhood.dependsOn.length - visibleDeps.length);

  const visibleUses = useMemo(
    () =>
      activeViewState.showAllUses
        ? filteredUsedBy
        : filteredUsedBy.slice(0, DEFAULT_VISIBLE_LIMIT),
    [filteredUsedBy, activeViewState.showAllUses]
  );
  const hiddenUsesCount = Math.max(0, filteredUsedBy.length - visibleUses.length);

  const showIndirectSection =
    hasDeps &&
    neighborhood.indirectPyqs.length > 0 &&
    (effectiveUsedByFilter === 'pyqs' ||
      (effectiveUsedByFilter === 'all' && neighborhood.directPyqCount === 0));
  const visibleIndirect = activeViewState.showAllIndirect
    ? neighborhood.indirectPyqs
    : neighborhood.indirectPyqs.slice(0, DEFAULT_INDIRECT_LIMIT);
  const hiddenIndirectCount = Math.max(
    0,
    neighborhood.indirectPyqs.length - visibleIndirect.length
  );

  const visibleDiscovery = useMemo(
    () =>
      activeViewState.showAllDiscovery
        ? discoveryLinks
        : discoveryLinks.slice(0, DEFAULT_VISIBLE_LIMIT),
    [discoveryLinks, activeViewState.showAllDiscovery]
  );
  const hiddenDiscoveryCount = Math.max(0, discoveryCount - visibleDiscovery.length);

  const lastGeomSigRef = useRef<string>('');

  // Measure DOM node positions to draw exact curved SVG flow arrows on horizontal layout
  useIsomorphicLayoutEffect(() => {
    if (compact || !hasDeps) {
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

    let rafId: number | null = null;
    const scheduleComputeEdges = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        computeEdges();
      });
    };

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(scheduleComputeEdges)
        : null;
    if (observer && stageRef.current) {
      observer.observe(stageRef.current);
    } else {
      window.addEventListener('resize', scheduleComputeEdges);
    }
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      if (!observer) {
        window.removeEventListener('resize', scheduleComputeEdges);
      }
    };
  }, [compact, hasDeps, visibleDeps, visibleUses]);

  if (!hasAnyContent) return null;

  const readinessMeta = readiness ? getReadinessDisplayMeta(readiness) : null;
  const weakestPrereq =
    readiness && readiness.status !== 'ready' ? (readiness.weakestFirst[0] ?? null) : null;
  const weakestNode = weakestPrereq
    ? getCatalogProofGraph().nodesByKey.get(weakestPrereq.contentId)
    : undefined;
  const weakestTitle = weakestNode
    ? getNodeDisplayTitle(weakestNode)
    : (weakestPrereq?.item.title ?? '');

  const getNodeMasteryState = (node: GraphNodeInfo) =>
    resolvedMasteryById
      ? (resolvedMasteryById.get(node.key) ?? DEFAULT_UNSEEN_DISPLAY_STATE)
      : null;

  const renderMasteryPill = (
    nodeState: Pick<ItemMasteryState, 'tier' | 'needsReview'> | null
  ) => {
    if (!nodeState) return null;
    const meta = getMasteryDisplayMeta(nodeState);
    return (
      <span
        title={meta.shortHint}
        className={`inline-flex items-center px-1.5 py-0.5 rounded-md border text-[10px] leading-none whitespace-nowrap shrink-0 tabular-nums ${MASTERY_BADGE_TONE_CLASSES[meta.tone]}`}
      >
        {meta.label}
      </span>
    );
  };

  const renderNodeButton = (node: GraphNodeInfo, side: 'left' | 'right') => {
    const isHovered = hoveredKey === node.key;
    const isDimmed = hoveredKey !== null && !isHovered;
    const pyqText = getNodePyqLabel(node);
    const displayTitle = getNodeDisplayTitle(node);
    const nodeState = getNodeMasteryState(node);
    const isWeakDirectPrereq =
      side === 'left' &&
      nodeState !== null &&
      (nodeState.tier === 'unseen' || nodeState.tier === 'in_progress' || nodeState.needsReview);
    const cardSurfaceClass = isHovered
      ? side === 'left'
        ? 'bg-[var(--blue)]/10 border-[var(--blue)]/55 shadow-xs'
        : node.isPyq
          ? 'bg-[var(--red)]/10 border-[var(--red)]/55 shadow-xs'
          : 'bg-[var(--accent-soft)] border-[var(--accent-border)] shadow-xs'
      : isWeakDirectPrereq
        ? nodeState.needsReview || nodeState.tier === 'in_progress'
          ? 'bg-[var(--bg)] border-[var(--gold)]/50 hover:border-[var(--accent-border)]'
          : 'bg-[var(--bg)] border-dashed border-[var(--island-border)] hover:border-[var(--accent-border)]'
        : 'bg-[var(--bg)] border-[var(--island-border)] hover:border-[var(--accent-border)]';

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
        className={`group w-full text-left px-3 py-2 rounded-lg border transition-all duration-150 cursor-pointer flex items-start justify-between gap-2 ${FOCUS_RING_CLASS} ${cardSurfaceClass} ${isDimmed ? 'opacity-65' : 'opacity-100'}`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] leading-snug tabular-nums">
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
                <span className="font-semibold text-[var(--red)] break-words">{pyqText}</span>
              </>
            )}
            {renderMasteryPill(nodeState)}
          </div>
          <div className="text-[13.5px] sm:text-[12.5px] font-medium text-[var(--ink)] leading-snug break-words mt-0.5">
            {displayTitle}
          </div>
        </div>
        <ArrowUpRight
          size={14}
          className={`shrink-0 mt-0.5 transition-transform duration-150 ${
            isHovered
              ? 'translate-x-0.5 -translate-y-0.5 text-[var(--accent)]'
              : 'text-[var(--muted)]/60 group-hover:text-[var(--accent)]'
          }`}
        />
      </button>
    );
  };

  const renderDiscoveryCard = (link: DiscoveryRelationLink) => {
    const { label, tone } = getDiscoveryRelationDisplay(link.direction, link.kind);
    const { node } = link;
    const pyqText = getNodePyqLabel(node);
    const displayTitle = getNodeDisplayTitle(node);
    const nodeState = getNodeMasteryState(node);

    return (
      <button
        key={`disc-${link.direction}-${link.kind}-${node.key}`}
        type="button"
        onClick={() => onNavigate(node.item)}
        aria-label={formatDiscoveryLinkAriaLabel(link)}
        className={`group w-full text-left px-3 py-2 rounded-lg border border-dashed border-[var(--island-border)] bg-[var(--chip-bg)]/55 hover:bg-[var(--bg)] hover:border-[var(--accent-border)] transition-colors cursor-pointer flex items-start justify-between gap-2 ${FOCUS_RING_CLASS}`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] leading-snug tabular-nums">
            <span
              className={`inline-flex items-center px-1.5 py-0.5 rounded-md border text-[10.5px] font-bold leading-none ${DISCOVERY_BADGE_TONE_CLASSES[tone]}`}
            >
              {label}
            </span>
            <span className="font-bold text-[var(--ink)] whitespace-nowrap shrink-0">
              Ch.{node.item.chapter} · {node.item.badge}
            </span>
            {pyqText && (
              <>
                <span aria-hidden="true" className="text-[var(--muted)] shrink-0">
                  ·
                </span>
                <span className="font-semibold text-[var(--red)] break-words">{pyqText}</span>
              </>
            )}
            {renderMasteryPill(nodeState)}
          </div>
          <div className="text-[12.5px] font-medium text-[var(--ink)] leading-snug break-words mt-1">
            {displayTitle}
          </div>
        </div>
        <ArrowUpRight
          size={13}
          className="shrink-0 mt-0.5 text-[var(--muted)]/70 group-hover:text-[var(--accent)] transition-colors"
        />
      </button>
    );
  };

  const cardGridClass = compact ? 'grid grid-cols-1 gap-1.5' : 'grid grid-cols-1 sm:grid-cols-2 gap-1.5';

  return (
    <section
      id="proofDependencyGraph"
      data-testid="dependency-mini-graph"
      aria-label={
        hasDeps ? `Dependency graph for ${item.badge}` : `Optional connections for ${item.badge}`
      }
      className={
        onClose
          ? 'px-4 py-3.5 space-y-3 border border-[var(--island-border)] rounded-2xl bg-[var(--bg)]'
          : 'sketch-card px-4 py-3.5 space-y-3'
      }
    >
      {/* Header & Interactive Filter Controls */}
      <div
        className={`flex flex-wrap items-start justify-between gap-2 ${
          activeViewState.collapsed && !onClose ? '' : 'pb-2.5 border-b border-[var(--island-border)]'
        }`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            {hasDeps ? (
              <GitBranch size={14} className="text-[var(--accent)] shrink-0" />
            ) : (
              <Compass size={14} className="text-[var(--violet)] shrink-0" />
            )}
            <h3 className="text-[13.5px] font-bold text-[var(--ink)] m-0 leading-tight">
              {hasDeps ? 'Dependency Map' : 'Optional Connections'}
            </h3>
          </div>
          {hasDeps ? (
            <div className="text-[11.5px] text-[var(--muted)] tabular-nums mt-0.5 flex items-center gap-x-1.5 gap-y-0.5 flex-wrap">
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
              {discoveryCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--violet)] font-medium">
                    {discoveryCount} optional{' '}
                    {discoveryCount === 1 ? 'connection' : 'connections'}
                  </span>
                </>
              )}
              {readinessMeta && (
                <span
                  data-testid="map-readiness-badge"
                  title={readiness?.summaryText}
                  className={`inline-flex items-center px-1.5 py-0.5 rounded-md border text-[10.5px] leading-none whitespace-nowrap shrink-0 tabular-nums ${MASTERY_BADGE_TONE_CLASSES[readinessMeta.tone]}`}
                >
                  {readinessMeta.label}
                </span>
              )}
            </div>
          ) : (
            <div className="text-[11.5px] text-[var(--muted)] tabular-nums mt-0.5 flex items-center gap-x-1.5 gap-y-0.5 flex-wrap">
              <span className="font-semibold text-[var(--ink)]">
                Ch.{item.chapter} · {item.badge}
              </span>
              <span aria-hidden="true">·</span>
              <span>No required prerequisites</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--violet)] font-medium">
                {discoveryCount} optional{' '}
                {discoveryCount === 1 ? 'connection' : 'connections'}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 min-w-0 shrink-0">
          {!activeViewState.collapsed &&
            hasDeps &&
            (neighborhood.usedBy.length > 0 || neighborhood.indirectPyqs.length > 0) && (
            <div
              className="inline-flex flex-wrap items-center gap-0.5 p-0.5 rounded-lg bg-[var(--chip-bg)] border border-[var(--island-border)] max-w-full"
              role="group"
              aria-label="Filter downstream uses"
            >
              <button
                type="button"
                aria-pressed={effectiveUsedByFilter === 'all'}
                onClick={() => selectUsedByFilter('all')}
                className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${FOCUS_RING_CLASS} ${
                  effectiveUsedByFilter === 'all'
                    ? 'bg-[var(--bg)] text-[var(--ink)] shadow-2xs border border-[var(--island-border)]'
                    : 'text-[var(--muted)] hover:text-[var(--ink)] border border-transparent'
                }`}
              >
                All ({neighborhood.usedBy.length})
              </button>
              {neighborhood.theoryUsedByCount > 0 && (
                <button
                  type="button"
                  aria-pressed={effectiveUsedByFilter === 'theory'}
                  onClick={() => selectUsedByFilter('theory')}
                  className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${FOCUS_RING_CLASS} ${
                    effectiveUsedByFilter === 'theory'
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
                  aria-pressed={effectiveUsedByFilter === 'pyqs'}
                  onClick={() => selectUsedByFilter('pyqs')}
                  className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${FOCUS_RING_CLASS} ${
                    effectiveUsedByFilter === 'pyqs'
                      ? 'bg-[var(--bg)] text-[var(--red)] shadow-2xs border border-[var(--island-border)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)] border border-transparent'
                  }`}
                >
                  PYQs ({neighborhood.totalPyqCount})
                </button>
              )}
            </div>
          )}

          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dependency map"
              className={`tool-btn icon-only ${FOCUS_RING_CLASS}`}
              title="Close dependency map"
            >
              <X size={15} />
            </button>
          ) : (
            <button
              type="button"
              data-testid="toggle-dependency-map-btn"
              onClick={() => updateViewState({ collapsed: !activeViewState.collapsed })}
              aria-expanded={!activeViewState.collapsed}
              aria-label={activeViewState.collapsed ? 'Show dependency map' : 'Hide dependency map'}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[var(--chip-border)] bg-[var(--chip-bg)]/70 text-[11px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--accent-border)] transition-colors cursor-pointer ${FOCUS_RING_CLASS}`}
            >
              <span>{activeViewState.collapsed ? 'Show' : 'Hide'}</span>
              {activeViewState.collapsed ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
            </button>
          )}
        </div>
      </div>

      {!activeViewState.collapsed && (
        <>

      {/* Weakest Prerequisite Suggestion Strip */}
      {weakestPrereq && (
        <button
          type="button"
          data-testid="map-weakest-prereq-btn"
          onClick={() => onNavigate(weakestPrereq.item)}
          aria-label={`Start with foundation Chapter ${weakestPrereq.item.chapter} ${weakestPrereq.item.badge} ${weakestTitle}, ${weakestPrereq.blockingReason}`}
          className={`w-full text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11.5px] ${
            readiness?.status === 'missing_prereqs'
              ? 'bg-[var(--red)]/10 border-[var(--red)]/35 hover:border-[var(--red)]/60'
              : 'bg-[var(--gold-soft)] border-[var(--gold)]/35 hover:border-[var(--gold)]/65'
          } ${FOCUS_RING_CLASS}`}
        >
          <span className="min-w-0 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 leading-snug">
            <span className="font-semibold text-[var(--ink)]">Start with foundation:</span>
            <span className="font-bold text-[var(--accent)] whitespace-nowrap tabular-nums">
              Ch.{weakestPrereq.item.chapter} · {weakestPrereq.item.badge}
            </span>
            <span className="text-[var(--muted)] break-words">{weakestTitle}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--muted)] shrink-0">
            <span>{weakestPrereq.blockingReason}</span>
            <ArrowUpRight size={13} className="shrink-0" />
          </span>
        </button>
      )}

      {/* 3-Column Interactive Flow Stage (only shown when prerequisites or downstream uses exist) */}
      {hasDeps && (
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
                  <g
                    key={edge.id}
                    style={{ opacity: isDimmed ? 0.25 : 1, transition: 'opacity 140ms ease' }}
                  >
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
                    onClick={() => updateViewState({ showAllDeps: true })}
                    className={`w-full py-1.5 px-2.5 rounded-lg text-[11.5px] font-semibold text-[var(--blue)] hover:bg-[var(--btn-hover)] transition-colors flex items-center justify-center gap-1 cursor-pointer tabular-nums ${FOCUS_RING_CLASS}`}
                  >
                    <ChevronDown size={13} />
                    <span>Show {hiddenDepsCount} more prerequisites</span>
                  </button>
                )}
                {activeViewState.showAllDeps &&
                  neighborhood.dependsOn.length > DEFAULT_VISIBLE_LIMIT && (
                    <button
                      type="button"
                      onClick={() => updateViewState({ showAllDeps: false })}
                      className={`w-full py-1 px-2.5 rounded-lg text-[11px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--btn-hover)] transition-colors flex items-center justify-center gap-1 cursor-pointer ${FOCUS_RING_CLASS}`}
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
            <div className="text-[11.5px] text-[var(--muted)] leading-snug line-clamp-2 break-words">
              {item.title}
            </div>
            {neighborhood.center.pyqLabels.length > 0 && (
              <div className="text-[10.5px] font-semibold text-[var(--red)] pt-0.5 break-words">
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
                {effectiveUsedByFilter === 'theory'
                  ? 'Used by · Theory'
                  : effectiveUsedByFilter === 'pyqs'
                    ? 'Direct ISI/CMI PYQs'
                    : 'Used by'}
              </span>
              <span className="tabular-nums">{filteredUsedBy.length}</span>
            </div>

            {filteredUsedBy.length === 0 ? (
              <div className="px-3 py-2.5 rounded-lg border border-dashed border-[var(--island-border)] text-[12px] text-[var(--muted)] leading-snug">
                {effectiveUsedByFilter === 'pyqs' && neighborhood.indirectPyqs.length > 0
                  ? 'No direct PYQ links; see 2-hop ISI/CMI exam applications below.'
                  : effectiveUsedByFilter === 'all'
                    ? 'Terminal exercise; no later results depend on this proof.'
                    : 'No direct items in this filter.'}
              </div>
            ) : (
              <div className="space-y-1.5">
                {visibleUses.map((use) => renderNodeButton(use, 'right'))}
                {hiddenUsesCount > 0 && (
                  <button
                    type="button"
                    onClick={() => updateViewState({ showAllUses: true })}
                    className={`w-full py-1.5 px-2.5 rounded-lg text-[11.5px] font-semibold text-[var(--accent)] hover:bg-[var(--btn-hover)] transition-colors flex items-center justify-center gap-1 cursor-pointer tabular-nums ${FOCUS_RING_CLASS}`}
                  >
                    <ChevronDown size={13} />
                    <span>Show {hiddenUsesCount} more uses</span>
                  </button>
                )}
                {activeViewState.showAllUses &&
                  filteredUsedBy.length > DEFAULT_VISIBLE_LIMIT && (
                    <button
                      type="button"
                      onClick={() => updateViewState({ showAllUses: false })}
                      className={`w-full py-1 px-2.5 rounded-lg text-[11px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--btn-hover)] transition-colors flex items-center justify-center gap-1 cursor-pointer ${FOCUS_RING_CLASS}`}
                    >
                      <ChevronUp size={13} />
                      <span>Show fewer</span>
                    </button>
                  )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2-Hop ISI/CMI Exam Reach (shown in PYQs filter or when a theorem feeds PYQs via intermediate results) */}
      {showIndirectSection && (
        <div className="pt-2.5 border-t border-[var(--island-border)] space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[var(--muted)]">
            <span>Downstream ISI / CMI PYQs (via intermediate result)</span>
            <span className="tabular-nums">{neighborhood.indirectPyqs.length}</span>
          </div>
          <div className={cardGridClass}>
            {visibleIndirect.map((indirectLink) => {
              const { node } = indirectLink;
              const pyqLabel =
                node.pyqLabels[0] || `Ch.${node.item.chapter} · ${node.item.badge}`;
              const displayTitle = getNodeDisplayTitle(node);
              const intermediates = getDistinctIntermediates(indirectLink);

              return (
                <div
                  key={`ind-${node.key}`}
                  className="rounded-lg border border-[var(--island-border)] bg-[var(--bg)] hover:border-[var(--red)]/45 transition-colors flex flex-col min-w-0"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate(node.item)}
                    aria-label={formatIndirectPyqAriaLabel(indirectLink)}
                    className={`w-full text-left px-3 pt-2 pb-1.5 rounded-t-lg hover:bg-[var(--red)]/5 transition-colors cursor-pointer flex items-start justify-between gap-2 ${FOCUS_RING_CLASS}`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] leading-snug tabular-nums">
                        <span className="font-bold text-[var(--red)] break-words">{pyqLabel}</span>
                        {node.pyqLabels[0] && (
                          <>
                            <span aria-hidden="true" className="text-[var(--muted)] shrink-0">
                              ·
                            </span>
                            <span className="text-[var(--muted)] whitespace-nowrap shrink-0">
                              Ch.{node.item.chapter} · {node.item.badge}
                            </span>
                          </>
                        )}
                        {renderMasteryPill(getNodeMasteryState(node))}
                      </div>
                      <div className="text-[12px] font-medium text-[var(--ink)] leading-snug break-words mt-0.5">
                        {displayTitle}
                      </div>
                    </div>
                    <ArrowUpRight size={13} className="shrink-0 text-[var(--muted)] mt-0.5" />
                  </button>

                  <div className="px-3 pb-2 pt-1.5 border-t border-[var(--island-border)]/60 flex flex-wrap items-center gap-1 text-[11px] text-[var(--muted)]">
                    <span className="font-semibold shrink-0">via</span>
                    {intermediates.map((mid) => (
                      <button
                        key={`via-${node.key}-${mid.key}`}
                        type="button"
                        onClick={() => onNavigate(mid.item)}
                        aria-label={`Intermediate result Chapter ${mid.item.chapter} ${mid.item.badge} ${mid.item.title}`}
                        title={`Ch.${mid.item.chapter} · ${mid.item.badge}: ${mid.item.title}`}
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border border-[var(--island-border)] bg-[var(--chip-bg)] text-[var(--ink)] font-semibold hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors cursor-pointer max-w-full ${FOCUS_RING_CLASS}`}
                      >
                        <span className="tabular-nums break-words">
                          Ch.{mid.item.chapter} · {mid.item.badge}
                        </span>
                        <ArrowUpRight size={11} className="shrink-0 text-[var(--muted)]" />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          {hiddenIndirectCount > 0 && (
            <button
              type="button"
              onClick={() => updateViewState({ showAllIndirect: true })}
              className={`inline-flex items-center gap-1 py-1 px-2 rounded-lg text-[11.5px] font-semibold text-[var(--red)] hover:bg-[var(--btn-hover)] transition-colors cursor-pointer tabular-nums ${FOCUS_RING_CLASS}`}
            >
              <ChevronDown size={13} />
              <span>Show {hiddenIndirectCount} more downstream PYQs</span>
            </button>
          )}
          {activeViewState.showAllIndirect &&
            neighborhood.indirectPyqs.length > DEFAULT_INDIRECT_LIMIT && (
              <button
                type="button"
                onClick={() => updateViewState({ showAllIndirect: false })}
                className={`inline-flex items-center gap-1 py-1 px-2 rounded-lg text-[11px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--btn-hover)] transition-colors cursor-pointer ${FOCUS_RING_CLASS}`}
              >
                <ChevronUp size={13} />
                <span>Show fewer</span>
              </button>
            )}
        </div>
      )}

      {/* Optional Discovery Connections (distinct from prerequisites and exam reach) */}
      {discoveryCount > 0 && (
        <div
          data-testid="optional-connections"
          className={
            hasDeps
              ? 'pt-2.5 border-t border-dashed border-[var(--island-border)] space-y-2'
              : 'space-y-2'
          }
        >
          {hasDeps && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[var(--muted)]">
              <span className="inline-flex flex-wrap items-center gap-1.5">
                <Compass size={12} className="text-[var(--violet)] shrink-0" />
                <span>Optional connections</span>
                <span className="font-normal text-[var(--muted)]">(not prerequisites)</span>
              </span>
              <span className="tabular-nums">{discoveryCount}</span>
            </div>
          )}

          <div className={cardGridClass}>{visibleDiscovery.map(renderDiscoveryCard)}</div>

          {hiddenDiscoveryCount > 0 && (
            <button
              type="button"
              onClick={() => updateViewState({ showAllDiscovery: true })}
              className={`inline-flex items-center gap-1 py-1 px-2 rounded-lg text-[11.5px] font-semibold text-[var(--violet)] hover:bg-[var(--btn-hover)] transition-colors cursor-pointer tabular-nums ${FOCUS_RING_CLASS}`}
            >
              <ChevronDown size={13} />
              <span>Show {hiddenDiscoveryCount} more optional connections</span>
            </button>
          )}
          {activeViewState.showAllDiscovery && discoveryCount > DEFAULT_VISIBLE_LIMIT && (
            <button
              type="button"
              onClick={() => updateViewState({ showAllDiscovery: false })}
              className={`inline-flex items-center gap-1 py-1 px-2 rounded-lg text-[11px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--btn-hover)] transition-colors cursor-pointer ${FOCUS_RING_CLASS}`}
            >
              <ChevronUp size={13} />
              <span>Show fewer</span>
            </button>
          )}
        </div>
      )}
        </>
      )}
    </section>
  );
});
