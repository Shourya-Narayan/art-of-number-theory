import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Download,
  FileText,
  Loader2,
  Search,
  Sparkles,
  Star,
  Tag,
  X,
} from 'lucide-react';
import { memo, useDeferredValue, useEffect, useMemo, useState, type RefObject } from 'react';
import { useOfflineChapters } from '../hooks/useOfflineChapters';
import {
  ALL_PROOF_ITEMS,
  CHAPTER_METAS,
  findExactProofItem,
  ITEMS_BY_CHAPTER,
  LIVE_PROOF_ITEMS,
} from '../data/catalogIndex';
import type { PyqMetaEntry } from '../data/pyqMeta';
import {
  CONCEPT_TAXONOMY,
  searchCatalogByConcept,
  type ConceptSearchHit,
  type TriggerRefRow,
} from '../engine/conceptSearch';
import { getContentId, type ContentId } from '../data/contentIdentity';
import { prefetchProof } from '../data/loadProof';
import type { AtlasFilterTag, ProofSummary } from '../data/types';
import type { GuidedSessionPreset } from '../engine/learningSession';
import type { ItemLearningSummary } from '../engine/learningHistory';
import {
  groupChapterLearningPath,
  recommendStudyTargets,
  type StudyTargetRecommendation,
} from '../engine/learningPath';
import {
  getChapterStudyGuidance,
  getOrderedChapterItems,
  groupChapterStudyArcs,
  type StudyOrderMode,
} from '../engine/studyArcs';
import {
  assessPrerequisiteReadiness,
  buildMasteryIndex,
  summarizeChapterMastery,
  type ManualProgressInput,
} from '../engine/mastery';
import { getCatalogProofGraph } from '../engine/proofGraph';
import {
  getMasteryDisplayMeta,
  MASTERY_BADGE_TONE_CLASSES,
  STUDY_RECOMMENDATION_DISPLAY,
} from './proofNeighborhoodDisplay';

const FOCUS_RING_CLASS =
  'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]';

const EMPTY_SEARCH_INDEX: Record<string, string> = {};
const QUICK_TECHNIQUE_CHIPS = CONCEPT_TAXONOMY.filter((c) =>
  [
    'euclid-bezout',
    'crt-congruence',
    'lte-zsigmondy',
    'quadratic-reciprocity',
    'vieta-jumping',
    'descent-pythagorean',
    'mobius-dirichlet',
    'floor-hyperbola',
  ].includes(c.id)
);

interface AtlasSearchBundle {
  searchText: Record<string, string>;
  triggers: TriggerRefRow[];
  pyqMeta: PyqMetaEntry[];
}

const EMPTY_SEARCH_BUNDLE: AtlasSearchBundle = {
  searchText: EMPTY_SEARCH_INDEX,
  triggers: [],
  pyqMeta: [],
};

let cachedAtlasBundle: AtlasSearchBundle | null = null;
let atlasSearchPromise: Promise<AtlasSearchBundle> | null = null;

function loadAtlasSearchBundle(): Promise<AtlasSearchBundle> {
  if (cachedAtlasBundle) return Promise.resolve(cachedAtlasBundle);
  if (!atlasSearchPromise) {
    atlasSearchPromise = Promise.all([
      import('../data/atlasSearch'),
      import('../data/ch12_triggers'),
      import('../data/pyqMeta'),
    ]).then(([searchMod, trigMod, pyqMod]) => {
      cachedAtlasBundle = {
        searchText: searchMod.atlasSearch,
        triggers: trigMod.CH12_TRIGGER_SIGNALS,
        pyqMeta: pyqMod.pyqMeta,
      };
      return cachedAtlasBundle;
    }).catch((error) => {
      atlasSearchPromise = null;
      throw error;
    });
  }
  return atlasSearchPromise;
}

const FILTER_TAGS: AtlasFilterTag[] = [
  'All',
  'LIVE',
  'Bridge',
  'Algebraic',
  'Thm',
  'Ex',
  'L1',
  'L2',
  'L3',
  'PYQ',
  '★',
];

export interface AtlasDrawerProps {
  open: boolean;
  activeChapterTab: number;
  currentChapter: number;
  currentItemId: string;
  searchQuery: string;
  filterTag: AtlasFilterTag;
  focusOnMount: boolean;
  searchInputRef: RefObject<HTMLInputElement | null>;
  learningSummaries?: Readonly<Record<ContentId, ItemLearningSummary>>;
  progressMap?: Readonly<Record<string, ManualProgressInput>>;
  studyOrderMode?: StudyOrderMode;
  onChangeStudyOrderMode?: (mode: StudyOrderMode) => void;
  activeSessionActive?: boolean;
  onStartGuidedSession?: (
    preset: GuidedSessionPreset,
    options?: { activeChapter?: number; targetItem?: ProofSummary }
  ) => void;
  onClose: () => void;
  onSelectChapterTab: (ch: number) => void;
  onChangeSearch: (q: string) => void;
  onChangeFilter: (tag: AtlasFilterTag) => void;
  onResetFilters: () => void;
  onSelectItem: (item: ProofSummary) => void;
}

export const AtlasDrawer = memo(function AtlasDrawer({
  open,
  activeChapterTab,
  currentChapter,
  currentItemId,
  searchQuery,
  filterTag,
  focusOnMount,
  searchInputRef,
  learningSummaries,
  progressMap,
  studyOrderMode = 'arcs',
  onChangeStudyOrderMode,
  activeSessionActive = false,
  onStartGuidedSession,
  onClose,
  onSelectChapterTab,
  onChangeSearch,
  onChangeFilter,
  onResetFilters,
  onSelectItem,
}: AtlasDrawerProps) {
  const [searchBundle, setSearchBundle] = useState<AtlasSearchBundle>(
    () => cachedAtlasBundle ?? EMPTY_SEARCH_BUNDLE
  );
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [showConceptsBar, setShowConceptsBar] = useState(false);
  const [searchRequested, setSearchRequested] = useState(false);
  const offline = useOfflineChapters({ enabled: open });
  const deferredQuery = useDeferredValue(searchQuery);
  const isGlobalSearch = deferredQuery.trim().length > 0 || selectedConceptId !== null;
  const shouldLoadSearchBundle =
    open && (isGlobalSearch || showConceptsBar || searchRequested || focusOnMount);

  useEffect(() => {
    if (!shouldLoadSearchBundle) return;
    let cancelled = false;
    // Defer the 175 kB search corpus until the reader focuses search, types, or opens concept chips.
    const refresh = () => {
      void loadAtlasSearchBundle().then((bundle) => {
        if (!cancelled) setSearchBundle(bundle);
      }).catch(() => {});
    };
    refresh();
    window.addEventListener('online', refresh);
    return () => {
      cancelled = true;
      window.removeEventListener('online', refresh);
    };
  }, [shouldLoadSearchBundle]);

  const activeMeta = useMemo(
    () => CHAPTER_METAS.find((c) => c.number === activeChapterTab) || CHAPTER_METAS[0],
    [activeChapterTab]
  );

  const searchResult = useMemo(() => {
    if (!open) {
      return {
        hits: [] as ConceptSearchHit<ProofSummary>[],
        matchedConcepts: [],
        matchedTriggers: [],
        usedConceptExpansion: false,
      };
    }
    const sourceItems = isGlobalSearch
      ? ALL_PROOF_ITEMS
      : getOrderedChapterItems(
          activeMeta.number,
          ITEMS_BY_CHAPTER[activeMeta.number] || [],
          studyOrderMode
        );
    return searchCatalogByConcept({
      items: sourceItems,
      query: deferredQuery,
      filterTag,
      searchText: searchBundle.searchText,
      selectedConceptId,
      triggerRows: searchBundle.triggers,
      pyqRows: searchBundle.pyqMeta,
    });
  }, [
    open,
    isGlobalSearch,
    activeMeta.number,
    studyOrderMode,
    deferredQuery,
    filterTag,
    searchBundle,
    selectedConceptId,
  ]);

  const filtered = useMemo(() => searchResult.hits.map((h) => h.item), [searchResult]);
  const hitReasonsById = useMemo(() => {
    const map = new Map<ContentId, string[]>();
    for (const h of searchResult.hits) {
      if (h.matchReasons.length > 0) map.set(h.contentId, h.matchReasons);
    }
    return map;
  }, [searchResult]);

  const showLearningStages = !isGlobalSearch && filterTag === 'All' && activeMeta.number <= 11;
  const chapterGuidance = !isGlobalSearch ? getChapterStudyGuidance(activeMeta.number) : null;
  const groupedSections = useMemo(() => {
    if (!showLearningStages) return [];
    if (studyOrderMode === 'arcs') {
      return groupChapterStudyArcs(activeMeta.number, filtered);
    }
    return groupChapterLearningPath(filtered);
  }, [showLearningStages, studyOrderMode, activeMeta.number, filtered]);

  const hasMasteryInputs = Boolean(learningSummaries || progressMap);
  const masteryById = useMemo(
    () =>
      !open || !hasMasteryInputs
        ? null
        : buildMasteryIndex(ALL_PROOF_ITEMS, learningSummaries, progressMap),
    [open, hasMasteryInputs, learningSummaries, progressMap]
  );
  const chapterSummaries = useMemo(
    () => (masteryById ? summarizeChapterMastery(ALL_PROOF_ITEMS, masteryById) : null),
    [masteryById]
  );
  const recommendations: StudyTargetRecommendation[] = useMemo(() => {
    if (!open || !masteryById) return [];
    const currentContentId = getContentId({ chapter: currentChapter, id: currentItemId });
    return recommendStudyTargets(ALL_PROOF_ITEMS, getCatalogProofGraph(), masteryById, {
      activeChapter: activeMeta.number,
      currentItemId: currentContentId,
      limit: 3,
    });
  }, [open, masteryById, activeMeta.number, currentChapter, currentItemId]);
  const activeChapterSummary =
    !isGlobalSearch && chapterSummaries && activeMeta.number <= 11
      ? chapterSummaries[activeMeta.number] ?? null
      : null;
  const hasReviewOrPracticed = useMemo(() => {
    if (!masteryById) return false;
    for (const item of ALL_PROOF_ITEMS) {
      if (item.chapter === 12 || item.kind === 'Ref') continue;
      const state = masteryById.get(getContentId(item));
      if (state && (state.needsReview || state.tier === 'practiced')) {
        return true;
      }
    }
    return false;
  }, [masteryById]);

  if (!open) return null;

  const renderItemButton = (item: ProofSummary) => {
    const isLive = item.mode === 'live';
    const isCurrent = item.chapter === currentChapter && item.id === currentItemId;
    const isEssential = item.priority === 'essential' || item.priority === 'both';
    const itemContentId = getContentId(item);
    const masteryState = masteryById?.get(itemContentId);
    const masteryDisplay =
      masteryState && (masteryState.tier !== 'unseen' || masteryState.needsReview)
        ? getMasteryDisplayMeta(masteryState)
        : null;
    const prereqReadiness =
      masteryById &&
      item.chapter <= 11 &&
      item.kind !== 'Bridge' &&
      (!masteryState || (masteryState.tier !== 'mastered' && masteryState.tier !== 'practiced'))
        ? assessPrerequisiteReadiness(item, getCatalogProofGraph(), masteryById)
        : null;
    const showPrereqHint =
      prereqReadiness !== null &&
      prereqReadiness.directTotal > 0 &&
      prereqReadiness.directReadyCount < prereqReadiness.directTotal;

    return (
      <button
        key={`${item.chapter}-${item.id}`}
        type="button"
        onClick={() => onSelectItem(item)}
        onMouseEnter={() => prefetchProof(item)}
        onFocus={() => prefetchProof(item)}
        className={`w-full text-left p-2.5 rounded-xl border transition cursor-pointer flex items-start justify-between gap-2 ${FOCUS_RING_CLASS} ${
          isCurrent
            ? 'bg-[var(--accent-soft)] border-[var(--accent)]'
            : 'bg-[var(--chip-bg)] border-[var(--chip-border)] hover:border-[var(--accent)]'
        }`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            {isGlobalSearch && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[var(--btn-hover)] text-[var(--muted)]">
                Ch.{item.chapter}
              </span>
            )}
            <span className="text-[11px] font-bold text-[var(--accent)]">
              {item.badge}
            </span>
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                item.kind === 'Bridge'
                  ? 'bg-[var(--blue)]/12 text-[var(--blue)]'
                  : 'bg-[var(--btn-hover)] text-[var(--muted)]'
              }`}
            >
              {item.kind === 'Bridge' ? 'Bridge · Start Here' : item.kind}
            </span>
            {item.isPyq && (
              <span className="inline-flex items-center gap-0.5 text-[9.5px] font-bold px-1.5 py-0.5 rounded bg-[var(--red)]/12 text-[var(--red)]">
                <Award size={9} />
                PYQ
              </span>
            )}
            {isEssential && (
              <span
                className="inline-flex items-center text-[10px] font-bold text-[var(--gold)]"
                title="★ Essential"
              >
                <Star size={10} fill="currentColor" />
              </span>
            )}
            {masteryDisplay && masteryState && (
              <span
                title={masteryState.reasons[0]}
                className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[9.5px] leading-none tabular-nums ${MASTERY_BADGE_TONE_CLASSES[masteryDisplay.tone]}`}
              >
                {masteryDisplay.label}
              </span>
            )}
            {showPrereqHint && prereqReadiness && (
              <span
                title={prereqReadiness.summaryText}
                className="inline-flex items-center px-1.5 py-0.5 rounded border text-[9.5px] leading-none font-semibold bg-[var(--gold-soft)]/55 text-[var(--gold)] border-[var(--gold)]/35 tabular-nums"
              >
                Prereqs {prereqReadiness.directReadyCount}/{prereqReadiness.directTotal}
              </span>
            )}
            {isGlobalSearch &&
              (hitReasonsById.get(itemContentId) ?? []).slice(0, 1).map((reasonLabel) => (
                <span
                  key={reasonLabel}
                  className="inline-flex items-center px-1.5 py-0.5 rounded border text-[9.5px] leading-none font-semibold bg-[var(--accent-soft)]/70 text-[var(--accent)] border-[var(--accent-border)]"
                >
                  {reasonLabel}
                </span>
              ))}
          </div>
          <div className="text-[13.5px] sm:text-[12.5px] font-bold text-[var(--ink)] mt-0.5 leading-snug line-clamp-2 sm:truncate">
            {item.title}
          </div>
          {item.source && (
            <div className="text-[11.5px] sm:text-[10.5px] text-[var(--muted)] mt-0.5 truncate">
              {item.source}
            </div>
          )}
        </div>

        {isLive ? (
          <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[var(--green-soft)] text-[var(--green)] border border-[var(--green)]/30">
            <Sparkles size={10} />
            LIVE
          </span>
        ) : (
          <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]">
            <FileText size={10} />
            Algebraic
          </span>
        )}
      </button>
    );
  };

  return (
    <>
      <div
        className="drawer-backdrop xl:hidden"
        aria-hidden="true"
        onClick={onClose}
      />
      <aside id="atlasDrawer" className="mobile-bottom-sheet" aria-label="12-Chapter Number Theory Atlas">
      <div className="sheet-grab-bar sm:hidden" aria-hidden="true" onClick={onClose} />
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--island-border)]">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[14px] font-bold text-[var(--ink)] truncate">
              The Art of Number Theory
            </span>
            <span className="shrink-0 whitespace-nowrap px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-[var(--green-soft)] text-[var(--green)]">
              {LIVE_PROOF_ITEMS.length} LIVE
            </span>
            <span className="shrink-0 whitespace-nowrap px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-[var(--accent-soft)] text-[var(--accent)]">
              {ALL_PROOF_ITEMS.length} Total
            </span>
          </div>
          <div className="text-[11px] text-[var(--muted)]">
            Chapters 1–12 · Interactive Visual &amp; Algebraic Proofs
          </div>
        </div>
        <button
          type="button"
          className="tool-btn icon-only"
          onClick={onClose}
          title="Close Atlas (Esc)"
          aria-label="Close Atlas Drawer"
        >
          <X size={16} />
        </button>
      </div>

      {/* Cross-Chapter Search Box */}
      <div className="px-3.5 pt-3 pb-2 space-y-2 border-b border-[var(--island-border)]">
        <div className="relative flex items-center">
          <Search
            size={14}
            className="absolute left-2.5 text-[var(--muted)] pointer-events-none"
          />
          <input
            ref={searchInputRef}
            autoFocus={focusOnMount}
            id="atlasSearch"
            type="text"
            value={searchQuery}
            onFocus={() => {
              setSearchRequested(true);
            }}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Search proofs, concepts, or symbols (e.g. LTE, CRT, Vieta, Bézout, φ)…"
            className="w-full h-8 pl-8 pr-8 rounded-lg text-[12px] bg-[var(--chip-bg)] border border-[var(--chip-border)] text-[var(--ink)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearch('')}
              className="absolute right-1.5 p-1 rounded text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
              aria-label="Clear search"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Upgraded 10-Tag Filter Strip */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 flex-wrap">
            {FILTER_TAGS.map((tag) => {
              const isActive = filterTag === tag;
              const toneStyle = isActive
                ? tag === 'LIVE'
                  ? 'bg-[var(--green-soft)] border-[var(--green)] text-[var(--green)]'
                  : tag === 'Bridge'
                    ? 'bg-[var(--blue)]/12 border-[var(--blue)] text-[var(--blue)]'
                    : tag === 'PYQ'
                      ? 'bg-[var(--red)]/12 border-[var(--red)] text-[var(--red)]'
                      : tag === '★'
                        ? 'bg-[var(--gold-soft)] border-[var(--gold)] text-[var(--gold)]'
                        : 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                : 'bg-transparent border-[var(--chip-border)] text-[var(--muted)] hover:text-[var(--ink)]';

              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onChangeFilter(tag)}
                  className={`px-1.5 py-0.5 rounded-md text-[10.5px] font-bold border transition cursor-pointer ${toneStyle}`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
          <span className="text-[10.5px] font-bold text-[var(--muted)] tabular-nums shrink-0">
            {filtered.length} {isGlobalSearch ? 'all Ch.' : `in Ch.${activeMeta.number}`}
          </span>
        </div>

        {/* Technique / Concept Browse Toggle & Quick Chips */}
        <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
          <button
            type="button"
            id="toggleConceptBrowseBtn"
            onClick={() => setShowConceptsBar((v) => !v)}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-bold border transition cursor-pointer ${FOCUS_RING_CLASS} ${
              showConceptsBar || selectedConceptId !== null
                ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                : 'bg-[var(--chip-bg)] border-[var(--chip-border)] text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            <Tag size={10} />
            <span>
              {selectedConceptId
                ? `Technique: ${CONCEPT_TAXONOMY.find((c) => c.id === selectedConceptId)?.shortLabel ?? selectedConceptId}`
                : 'Concepts & Techniques'}
            </span>
          </button>
          {selectedConceptId && (
            <button
              type="button"
              onClick={() => setSelectedConceptId(null)}
              className="text-[10px] font-bold text-[var(--accent)] hover:underline cursor-pointer"
            >
              Clear technique
            </button>
          )}
        </div>

        {(showConceptsBar || searchResult.matchedConcepts.length > 0) && (
          <div
            data-testid="atlas-concept-pills"
            className="flex items-center gap-1 flex-wrap pt-0.5"
          >
            {(searchResult.matchedConcepts.length > 0
              ? searchResult.matchedConcepts
              : QUICK_TECHNIQUE_CHIPS
            ).map((concept) => {
              const active = selectedConceptId === concept.id;
              return (
                <button
                  key={concept.id}
                  type="button"
                  onClick={() =>
                    setSelectedConceptId((cur) => (cur === concept.id ? null : concept.id))
                  }
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold border transition cursor-pointer ${FOCUS_RING_CLASS} ${
                    active
                      ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                      : 'bg-[var(--bg)] text-[var(--ink)] border-[var(--island-border)] hover:border-[var(--accent)]'
                  }`}
                  title={concept.description}
                >
                  {concept.shortLabel}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Chapter Tabs Ch.1 - Ch.12 */}
      <div className="px-3.5 py-2 border-b border-[var(--island-border)]">
        <div className="grid grid-cols-6 gap-1">
          {CHAPTER_METAS.map((ch) => {
            const isSelected = !isGlobalSearch && ch.number === activeChapterTab;
            const chCount = (ITEMS_BY_CHAPTER[ch.number] || []).length;
            return (
              <button
                key={ch.number}
                type="button"
                onClick={() => {
                  if (isGlobalSearch) onChangeSearch('');
                  onSelectChapterTab(ch.number);
                }}
                className={`h-7 rounded-md text-[11px] font-bold border transition cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                    : 'bg-[var(--chip-bg)] border-[var(--chip-border)] text-[var(--ink)] hover:border-[var(--accent)]'
                }`}
                title={`Ch. ${ch.number} · ${ch.title} (${chCount} items)`}
              >
                Ch. {ch.number}
              </button>
            );
          })}
        </div>
        {!isGlobalSearch && (() => {
          const isActiveChVerified = Boolean(
            offline.verifiedChapters[activeMeta.number]?.swCacheVerified
          );
          const isSavingActiveCh =
            offline.downloadingChapter === activeMeta.number ||
            offline.batchProgress?.currentChapter === activeMeta.number;
          const activeOfflineError =
            offline.error &&
            (offline.error.chapter === undefined ||
              offline.error.chapter === activeMeta.number ||
              offline.error.failedChapters.includes(activeMeta.number))
              ? offline.error
              : null;

          return (
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-[11.5px]">
                <span className="font-bold text-[var(--ink)] truncate">
                  Ch. {activeMeta.number} · {activeMeta.title}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    id="atlasChapterOfflineBtn"
                    data-testid="atlas-chapter-offline-btn"
                    aria-busy={offline.isChecking || isSavingActiveCh}
                    disabled={offline.isChecking || offline.cacheSupported === false ||
                      offline.downloadingChapter !== null || offline.batchProgress !== null || offline.isClearing}
                    onClick={() => {
                      void offline.downloadChapter(activeMeta.number);
                    }}
                    className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border text-[10px] font-bold transition cursor-pointer ${FOCUS_RING_CLASS} ${
                      isActiveChVerified
                        ? 'bg-[var(--green-soft)]/50 border-[var(--green)]/40 text-[var(--green)]'
                        : activeOfflineError
                          ? 'bg-red-500/10 border-red-500/40 text-red-600 dark:text-red-400'
                          : 'bg-[var(--chip-bg)] border-[var(--chip-border)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--accent)]'
                    }`}
                    title={
                      isActiveChVerified
                        ? `Chapter ${activeMeta.number} verified offline (click to refresh)`
                        : offline.isChecking
                          ? `Checking offline cache for Chapter ${activeMeta.number}…`
                          : `Download Chapter ${activeMeta.number} for offline study`
                    }
                  >
                    {isSavingActiveCh ? (
                      <Loader2 size={10} className="animate-spin" />
                    ) : isActiveChVerified ? (
                      <CheckCircle2 size={10} />
                    ) : (
                      <Download size={10} />
                    )}
                    <span>
                      {isSavingActiveCh
                        ? 'Saving…'
                        : isActiveChVerified
                          ? 'Offline ✓'
                          : 'Save offline'}
                    </span>
                  </button>
                  <span className="text-[10.5px] text-[var(--muted)]">{activeMeta.part}</span>
                </div>
              </div>
              {activeOfflineError && (
                <div
                  role="alert"
                  data-testid="atlas-chapter-offline-error"
                  className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg border border-red-500/35 bg-red-500/10 text-[10.5px] text-red-600 dark:text-red-400"
                >
                  <div className="flex items-start gap-1.5 min-w-0 flex-1">
                    <AlertTriangle size={12} className="shrink-0 mt-0.5" />
                    <span className="min-w-0 break-words leading-snug">
                      {activeOfflineError.message}
                    </span>
                  </div>
                  <button
                    type="button"
                    id="retryAtlasOfflineBtn"
                    disabled={isSavingActiveCh || offline.isChecking}
                    onClick={() => {
                      if (
                        activeOfflineError.kind === 'validation_failed' ||
                        (activeOfflineError.kind === 'unsupported' &&
                          activeOfflineError.chapter === undefined &&
                          activeOfflineError.failedChapters.length === 0)
                      ) {
                        void offline.validate({ showChecking: true });
                      } else {
                        void offline.downloadChapter(activeMeta.number);
                      }
                    }}
                    className={`shrink-0 px-2 py-0.5 rounded border border-red-500/40 bg-[var(--bg)] font-bold hover:bg-[var(--btn-hover)] cursor-pointer ${FOCUS_RING_CLASS}`}
                  >
                    Retry
                  </button>
                </div>
              )}
            {activeChapterSummary && activeChapterSummary.totalItems > 0 && (
              <div
                data-testid="atlas-chapter-mastery"
                className="space-y-1"
                title={`Average mastery score: ${activeChapterSummary.averageScore}%`}
              >
                <div className="h-1.5 w-full rounded-full overflow-hidden bg-[var(--chip-border)]/45 flex">
                  {activeChapterSummary.masteredCount > 0 && (
                    <div
                      className="h-full bg-[var(--green)]"
                      style={{
                        width: `${(activeChapterSummary.masteredCount / activeChapterSummary.totalItems) * 100}%`,
                      }}
                    />
                  )}
                  {activeChapterSummary.practicedCount > 0 && (
                    <div
                      className="h-full bg-[var(--blue)]"
                      style={{
                        width: `${(activeChapterSummary.practicedCount / activeChapterSummary.totalItems) * 100}%`,
                      }}
                    />
                  )}
                  {activeChapterSummary.inProgressCount > 0 && (
                    <div
                      className="h-full bg-[var(--gold)]"
                      style={{
                        width: `${(activeChapterSummary.inProgressCount / activeChapterSummary.totalItems) * 100}%`,
                      }}
                    />
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 text-[10.5px] text-[var(--muted)] tabular-nums">
                  <span>
                    {activeChapterSummary.masteredCount}/{activeChapterSummary.totalItems} mastered
                    {activeChapterSummary.practicedCount > 0
                      ? ` · ${activeChapterSummary.practicedCount} practiced`
                      : ''}
                    {activeChapterSummary.needsReviewCount > 0
                      ? ` · ${activeChapterSummary.needsReviewCount} review`
                      : ''}
                  </span>
                  <span className="font-bold text-[var(--ink)]">
                    {activeChapterSummary.averageScore}%
                  </span>
                </div>
              </div>
            )}
          </div>
          );
        })()}
      </div>

      {/* Syllabus Item List (ZERO dead pills: every item is clickable!) */}
      <div className="drawer-scroll flex-1 p-3 space-y-2">
        {chapterGuidance && (
          <div
            data-testid="atlas-study-track-tip"
            className="rounded-xl border border-[var(--blue)]/30 bg-[var(--blue)]/8 px-2.5 py-2 mb-2 flex items-start justify-between gap-2 text-[11px]"
          >
            <div className="min-w-0">
              <div className="font-bold text-[var(--ink)]">Suggested Study Order</div>
              <p className="text-[10.5px] text-[var(--muted)] leading-snug mt-0.5">
                {chapterGuidance.recommendedOrderNote}
              </p>
            </div>
            {chapterGuidance.suggestedPrerequisiteChapter !== undefined && (
              <button
                type="button"
                onClick={() => onSelectChapterTab(chapterGuidance.suggestedPrerequisiteChapter!)}
                className={`shrink-0 px-2 py-1 rounded-lg border border-[var(--blue)]/35 bg-[var(--bg)] hover:border-[var(--accent)] text-[10.5px] font-bold text-[var(--blue)] transition cursor-pointer ${FOCUS_RING_CLASS}`}
              >
                {chapterGuidance.suggestedPrerequisiteLabel ??
                  `Open Ch. ${chapterGuidance.suggestedPrerequisiteChapter}`}
              </button>
            )}
          </div>
        )}
        {showLearningStages && (
          <div
            data-testid="atlas-order-toggle"
            className="flex items-center justify-between gap-2 pb-1"
          >
            <span className="text-[10.5px] font-semibold text-[var(--muted)]">
              {studyOrderMode === 'arcs'
                ? 'Interleaved theory + practice'
                : 'Classic textbook stages'}
            </span>
            <div
              role="group"
              aria-label="Chapter study order"
              className="inline-flex items-center rounded-lg border border-[var(--chip-border)] bg-[var(--chip-bg)] p-0.5 text-[10.5px] font-bold"
            >
              {(
                [
                  { id: 'arcs', label: 'Study Arcs' },
                  { id: 'book', label: 'Book Order' },
                ] as const
              ).map((opt) => {
                const active = studyOrderMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeStudyOrderMode?.(opt.id)}
                    className={`px-2 py-0.5 rounded-md transition cursor-pointer ${FOCUS_RING_CLASS} ${
                      active
                        ? 'bg-[var(--accent)] text-white shadow-xs'
                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
        {!isGlobalSearch &&
          filterTag === 'All' &&
          hasMasteryInputs &&
          (recommendations.length > 0 || Boolean(onStartGuidedSession)) && (
          <div
            id="atlasRecommendationsStrip"
            data-testid="atlas-recommendations"
            className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)]/35 p-2.5 space-y-1.5 mb-2"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wide text-[var(--ink)]">
                  Recommended Next
                </span>
                {activeSessionActive && (
                  <span
                    data-testid="atlas-session-active-badge"
                    className="inline-flex items-center px-1.5 py-0.5 rounded border text-[9.5px] leading-none font-bold bg-[var(--green-soft)] text-[var(--green)] border-[var(--green)]/35"
                  >
                    Active
                  </span>
                )}
              </div>
              <span className="text-[10px] text-[var(--muted)]">Mastery &amp; prerequisites</span>
            </div>
            {recommendations.length > 0 && (
              <div className="space-y-1.5">
                {recommendations.map((rec) => {
                  const recDisplay = STUDY_RECOMMENDATION_DISPLAY[rec.kind];
                  return (
                    <button
                      key={rec.contentId}
                      type="button"
                      onClick={() => onSelectItem(rec.item)}
                      onMouseEnter={() => prefetchProof(rec.item)}
                      onFocus={() => prefetchProof(rec.item)}
                      className={`w-full text-left px-2.5 py-2 rounded-lg border border-[var(--chip-border)] bg-[var(--bg)] hover:border-[var(--accent)] transition cursor-pointer flex flex-col gap-0.5 ${FOCUS_RING_CLASS}`}
                    >
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[9.5px] leading-none ${MASTERY_BADGE_TONE_CLASSES[recDisplay.tone]}`}
                        >
                          {recDisplay.label}
                        </span>
                        <span className="text-[10.5px] font-bold text-[var(--accent)] tabular-nums">
                          Ch.{rec.item.chapter} · {rec.item.badge}
                        </span>
                        <span className="text-[12.5px] sm:text-[11.5px] font-bold text-[var(--ink)] line-clamp-2 sm:truncate">
                          {rec.item.title}
                        </span>
                      </div>
                      <div className="text-[11.5px] sm:text-[10.5px] text-[var(--muted)] leading-snug break-words">
                        {rec.reason}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
            {onStartGuidedSession && (
              <div
                data-testid="atlas-session-launchers"
                className="pt-1.5 border-t border-[var(--accent-border)]/50 flex items-center flex-wrap gap-1.5"
              >
                <span className="text-[10px] font-bold uppercase tracking-wide text-[var(--muted)] mr-0.5">
                  Guided Sessions
                </span>
                <button
                  type="button"
                  id="startSmartSessionBtn"
                  onClick={() =>
                    onStartGuidedSession('smart_mix', { activeChapter: activeMeta.number })
                  }
                  className={`px-2 py-1 rounded-lg border border-[var(--accent-border)] bg-[var(--bg)] hover:border-[var(--accent)] text-[11px] font-bold text-[var(--accent)] transition cursor-pointer ${FOCUS_RING_CLASS}`}
                >
                  Smart Session
                </button>
                {activeMeta.number <= 11 && (
                  <button
                    type="button"
                    id="startChapterDrillBtn"
                    onClick={() =>
                      onStartGuidedSession('chapter_drill', { activeChapter: activeMeta.number })
                    }
                    className={`px-2 py-1 rounded-lg border border-[var(--chip-border)] bg-[var(--bg)] hover:border-[var(--accent)] text-[11px] font-semibold text-[var(--ink)] transition cursor-pointer tabular-nums ${FOCUS_RING_CLASS}`}
                  >
                    Ch.{activeMeta.number} Drill
                  </button>
                )}
                {hasReviewOrPracticed && (
                  <button
                    type="button"
                    id="startWeakReviewBtn"
                    onClick={() =>
                      onStartGuidedSession('weak_review', { activeChapter: activeMeta.number })
                    }
                    className={`px-2 py-1 rounded-lg border border-[var(--gold)]/50 bg-[var(--bg)] hover:border-[var(--gold)] text-[11px] font-semibold text-[var(--gold)] transition cursor-pointer ${FOCUS_RING_CLASS}`}
                  >
                    Review Queue
                  </button>
                )}
              </div>
            )}
          </div>
        )}
        {isGlobalSearch &&
          (searchResult.matchedConcepts.length > 0 || searchResult.matchedTriggers.length > 0) && (
            <div
              data-testid="atlas-concept-matches"
              className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)]/30 px-2.5 py-2 space-y-1.5 mb-2 text-[11px]"
            >
              {searchResult.matchedConcepts[0] && (
                <div>
                  <div className="font-bold text-[var(--ink)]">
                    {searchResult.matchedConcepts[0].label}
                  </div>
                  <div className="text-[10.5px] text-[var(--muted)] leading-snug">
                    {searchResult.matchedConcepts[0].description}
                  </div>
                </div>
              )}
              {searchResult.matchedTriggers[0] && (
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-[var(--accent-border)]/40">
                  <span className="text-[10.5px] font-semibold text-[var(--ink)] truncate">
                    Exam Trigger #{searchResult.matchedTriggers[0].id}: Ch.
                    {searchResult.matchedTriggers[0].chapter} play
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const tr = searchResult.matchedTriggers[0];
                      const target = findExactProofItem(tr.chapter, tr.targetId);
                      if (target) onSelectItem(target);
                    }}
                    className="shrink-0 text-[10.5px] font-bold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    Open Trigger Proof
                  </button>
                </div>
              )}
            </div>
          )}
        {filtered.length === 0 ? (
          <div className="py-10 px-4 text-center space-y-2.5">
            <div className="text-[13px] font-bold text-[var(--muted)]">
              No syllabus matches for &ldquo;{searchQuery || selectedConceptId || filterTag}&rdquo;
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedConceptId(null);
                onResetFilters();
              }}
              className="tool-btn active mx-auto"
            >
              Reset search &amp; filters
            </button>
          </div>
        ) : showLearningStages ? (
          <div className="space-y-4">
            {groupedSections.map((section) => {
              const sectionMastered = masteryById
                ? section.items.reduce(
                    (acc, it) =>
                      acc + (masteryById.get(getContentId(it))?.tier === 'mastered' ? 1 : 0),
                    0
                  )
                : null;
              return (
                <div key={section.id} className="space-y-2">
                  <div className="pb-1 border-b border-[var(--island-border)] flex items-baseline justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[11.5px] sm:text-[11px] font-bold uppercase tracking-wide text-[var(--ink)]">
                        {section.title}
                      </div>
                      <div className="text-[11.5px] sm:text-[10.5px] text-[var(--muted)] leading-snug">
                        {section.subtitle}
                      </div>
                    </div>
                    <span className="text-[10.5px] font-bold text-[var(--muted)] tabular-nums shrink-0">
                      {sectionMastered !== null && sectionMastered > 0
                        ? `${sectionMastered}/${section.items.length}`
                        : section.items.length}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {section.items.map(renderItemButton)}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          filtered.map(renderItemButton)
        )}
      </div>
    </aside>
    </>
  );
});
