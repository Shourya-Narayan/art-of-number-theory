import { Award, FileText, Search, Sparkles, Star, X } from 'lucide-react';
import { memo, useDeferredValue, useEffect, useMemo, useState, type RefObject } from 'react';
import {
  ALL_PROOF_ITEMS,
  CHAPTER_METAS,
  ITEMS_BY_CHAPTER,
  LIVE_PROOF_ITEMS,
} from '../data/catalogIndex';
import { prefetchProof } from '../data/loadProof';
import type { AtlasFilterTag, ProofSummary } from '../data/types';
import { groupChapterLearningPath } from '../engine/learningPath';
import { filterProofItems } from '../engine/mathUtils';

const EMPTY_SEARCH_INDEX: Record<string, string> = {};
let cachedAtlasSearch: Record<string, string> | null = null;
let atlasSearchPromise: Promise<Record<string, string>> | null = null;

function loadAtlasSearchIndex(): Promise<Record<string, string>> {
  if (cachedAtlasSearch) return Promise.resolve(cachedAtlasSearch);
  if (!atlasSearchPromise) {
    atlasSearchPromise = import('../data/atlasSearch').then((m) => {
      cachedAtlasSearch = m.atlasSearch;
      return m.atlasSearch;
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

interface AtlasDrawerProps {
  open: boolean;
  activeChapterTab: number;
  currentChapter: number;
  currentItemId: string;
  searchQuery: string;
  filterTag: AtlasFilterTag;
  focusOnMount: boolean;
  searchInputRef: RefObject<HTMLInputElement | null>;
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
  onClose,
  onSelectChapterTab,
  onChangeSearch,
  onChangeFilter,
  onResetFilters,
  onSelectItem,
}: AtlasDrawerProps) {
  const [searchIndex, setSearchIndex] = useState<Record<string, string>>(
    () => cachedAtlasSearch ?? EMPTY_SEARCH_INDEX
  );
  const deferredQuery = useDeferredValue(searchQuery);
  const isGlobalSearch = deferredQuery.trim().length > 0;

  useEffect(() => {
    if (!open || cachedAtlasSearch) return;
    let cancelled = false;
    void loadAtlasSearchIndex().then((idx) => {
      if (!cancelled) setSearchIndex(idx);
    });
    return () => {
      cancelled = true;
    };
  }, [open]);

  const activeMeta = useMemo(
    () => CHAPTER_METAS.find((c) => c.number === activeChapterTab) || CHAPTER_METAS[0],
    [activeChapterTab]
  );

  const filtered = useMemo(() => {
    if (!open) return [];
    const sourceItems = isGlobalSearch
      ? ALL_PROOF_ITEMS
      : ITEMS_BY_CHAPTER[activeMeta.number] || [];
    return filterProofItems(sourceItems, deferredQuery, filterTag, searchIndex);
  }, [open, isGlobalSearch, activeMeta.number, deferredQuery, filterTag, searchIndex]);

  const showLearningStages = !isGlobalSearch && filterTag === 'All' && activeMeta.number <= 11;
  const learningStages = useMemo(
    () => (showLearningStages ? groupChapterLearningPath(filtered) : []),
    [showLearningStages, filtered]
  );

  if (!open) return null;

  const renderItemButton = (item: ProofSummary) => {
    const isLive = item.mode === 'live';
    const isCurrent = item.chapter === currentChapter && item.id === currentItemId;
    const isEssential = item.priority === 'essential' || item.priority === 'both';

    return (
      <button
        key={`${item.chapter}-${item.id}`}
        type="button"
        onClick={() => onSelectItem(item)}
        onMouseEnter={() => prefetchProof(item)}
        onFocus={() => prefetchProof(item)}
        className={`w-full text-left p-2.5 rounded-xl border transition cursor-pointer flex items-start justify-between gap-2 ${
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
          </div>
          <div className="text-[12.5px] font-bold text-[var(--ink)] mt-0.5 truncate">
            {item.title}
          </div>
          {item.source && (
            <div className="text-[10.5px] text-[var(--muted)] mt-0.5 truncate">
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
              if (!cachedAtlasSearch) {
                void loadAtlasSearchIndex().then((idx) => setSearchIndex(idx));
              }
            }}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Search all 12 chapters (e.g. ISI, Frobenius, Burton, vieta)…"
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
        {!isGlobalSearch && (
          <div className="mt-2 flex items-center justify-between text-[11.5px]">
            <span className="font-bold text-[var(--ink)]">
              Ch. {activeMeta.number} · {activeMeta.title}
            </span>
            <span className="text-[10.5px] text-[var(--muted)]">{activeMeta.part}</span>
          </div>
        )}
      </div>

      {/* Syllabus Item List (ZERO dead pills: every item is clickable!) */}
      <div className="drawer-scroll flex-1 p-3 space-y-2">
        {filtered.length === 0 ? (
          <div className="py-10 px-4 text-center space-y-2.5">
            <div className="text-[13px] font-bold text-[var(--muted)]">
              No syllabus matches for &ldquo;{searchQuery || filterTag}&rdquo;
            </div>
            <button
              type="button"
              onClick={onResetFilters}
              className="tool-btn active mx-auto"
            >
              Reset search &amp; filters
            </button>
          </div>
        ) : showLearningStages ? (
          <div className="space-y-4">
            {learningStages.map((stage) => (
              <div key={stage.id} className="space-y-2">
                <div className="pb-1 border-b border-[var(--island-border)] flex items-baseline justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wide text-[var(--ink)]">
                      {stage.title}
                    </div>
                    <div className="text-[10.5px] text-[var(--muted)]">
                      {stage.subtitle}
                    </div>
                  </div>
                  <span className="text-[10.5px] font-bold text-[var(--muted)] tabular-nums shrink-0">
                    {stage.items.length}
                  </span>
                </div>
                <div className="space-y-2">
                  {stage.items.map(renderItemButton)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          filtered.map(renderItemButton)
        )}
      </div>
    </aside>
    </>
  );
});
