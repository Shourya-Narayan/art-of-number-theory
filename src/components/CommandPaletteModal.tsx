import {
  ArrowRight,
  BookOpen,
  Compass,
  CornerDownLeft,
  Eye,
  Grid2x2,
  History,
  Keyboard,
  Layers,
  Search,
  Settings,
  Sparkles,
  StickyNote,
  SunMoon,
  Target,
  X,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import {
  ALL_PROOF_ITEMS,
  CHAPTER_METAS,
  findExactProofItem,
  ITEMS_BY_CHAPTER,
  LIVE_PROOF_ITEMS,
} from '../data/catalogIndex';
import type { ProofSummary } from '../data/types';
import type { HistoryEntry } from '../engine/navHistory';

export interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
  onSelectItem: (item: ProofSummary) => void;
  historyEntries?: readonly HistoryEntry[];
  currentChapter?: number;
  isLiveItem?: boolean;
  practiceMode?: boolean;
  onTogglePractice?: () => void;
  onCycleLiveViewMode?: () => void;
  onToggleTheme?: () => void;
  onToggleGrid?: () => void;
  onOpenNotes?: () => void;
  onOpenSettings?: () => void;
  onOpenShortcuts?: () => void;
  onOpenChapter12?: () => void;
}

interface QuickActionDef {
  id: string;
  label: string;
  subtitle: string;
  shortcut?: string;
  badge?: string;
  keywords: readonly string[];
  Icon: ComponentType<{ size?: number; className?: string }>;
  run: () => void;
}

interface ChapterJumpTarget {
  chapter: number;
  title: string;
  shortTitle: string;
  itemCount: number;
  landingItem: ProofSummary | null;
}

type PaletteRow =
  | { kind: 'chapter'; key: string; target: ChapterJumpTarget }
  | { kind: 'item'; key: string; item: ProofSummary; section: 'recent' | 'results' }
  | { kind: 'action'; key: string; action: QuickActionDef };

interface PaletteSection {
  id: string;
  label: string;
  rows: PaletteRow[];
}

interface IndexedProofEntry {
  item: ProofSummary;
  catalogOrder: number;
  idNorm: string;
  contentId: string;
  hashId: string;
  chSlashId: string;
  liveIdNorm: string;
  badgeNorm: string;
  badgeCompact: string;
  titleNorm: string;
  titleWords: readonly string[];
  sourceNorm: string;
  kindNorm: string;
  stageNorm: string;
  chapterTitleNorm: string;
  chapterShortNorm: string;
  chapterTokens: readonly string[];
}

const MAX_RECENT_ITEMS = 4;
const MAX_SEARCH_ITEMS = 12;

const CHAPTER_META_BY_NUM = new Map(CHAPTER_METAS.map((meta) => [meta.number, meta]));

const KIND_SYNONYMS: Readonly<Record<string, readonly string[]>> = {
  bridge: ['bridge', 'intuition', 'intro'],
  def: ['def', 'definition'],
  thm: ['thm', 'theorem'],
  lem: ['lem', 'lemma'],
  we: ['we', 'worked', 'example'],
  l1: ['l1', 'level1', 'drill'],
  l2: ['l2', 'level2', 'olympiad'],
  l3: ['l3', 'level3', 'challenge'],
  ref: ['ref', 'reference', 'exam', 'formula'],
};

function normalizeText(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function compactText(raw: string): string {
  return raw.replace(/[\s./#-]+/g, '');
}

let cachedSearchIndex: IndexedProofEntry[] | null = null;

function getSearchIndex(): readonly IndexedProofEntry[] {
  if (cachedSearchIndex) return cachedSearchIndex;
  cachedSearchIndex = ALL_PROOF_ITEMS.map((item, catalogOrder) => {
    const chMeta = CHAPTER_META_BY_NUM.get(item.chapter);
    const idNorm = item.id.toLowerCase();
    const badgeNorm = normalizeText(item.badge);
    const titleNorm = normalizeText(item.title);
    const chapterTitleNorm = normalizeText(chMeta?.title ?? '');
    const chapterShortNorm = normalizeText(chMeta?.shortTitle ?? '');
    return {
      item,
      catalogOrder,
      idNorm,
      contentId: `${item.chapter}/${idNorm}`,
      hashId: `#ch${item.chapter}/${idNorm}`,
      chSlashId: `ch${item.chapter}/${idNorm}`,
      liveIdNorm: item.mode === 'live' ? item.liveModuleId.toLowerCase() : '',
      badgeNorm,
      badgeCompact: compactText(badgeNorm),
      titleNorm,
      titleWords: titleNorm.split(/[^a-z0-9]+/).filter(Boolean),
      sourceNorm: normalizeText(item.source ?? ''),
      kindNorm: item.kind.toLowerCase(),
      stageNorm: item.stage.toLowerCase(),
      chapterTitleNorm,
      chapterShortNorm,
      chapterTokens: [
        `ch${item.chapter}`,
        `ch ${item.chapter}`,
        `ch. ${item.chapter}`,
        `chapter ${item.chapter}`,
        `chapter${item.chapter}`,
        `#ch${item.chapter}`,
      ],
    };
  });
  return cachedSearchIndex;
}

function parseChapterJumpQuery(raw: string): number | null {
  const match = /^#?\s*(?:ch(?:apter)?\.?\s*)(\d{1,2})\s*$/i.exec(raw.trim());
  if (!match) return null;
  const num = Number.parseInt(match[1], 10);
  if (num >= 1 && num <= 12) return num;
  return null;
}

function extractLeadingChapterFilter(normalizedQuery: string): {
  chapter: number | null;
  restTokens: string[];
} {
  const match = /^#?(?:ch(?:apter)?\.?\s*)(\d{1,2})(?:\s+(.*))?$/i.exec(normalizedQuery);
  if (!match) {
    return { chapter: null, restTokens: normalizedQuery.split(' ').filter(Boolean) };
  }
  const num = Number.parseInt(match[1], 10);
  if (num < 1 || num > 12) {
    return { chapter: null, restTokens: normalizedQuery.split(' ').filter(Boolean) };
  }
  const rest = (match[2] ?? '').trim();
  return {
    chapter: num,
    restTokens: rest ? rest.split(' ').filter(Boolean) : [],
  };
}

function getChapterLandingItem(chapter: number): ProofSummary | null {
  if (chapter === 12) {
    return findExactProofItem(12, 'exam-playbook') ?? ITEMS_BY_CHAPTER[12]?.[0] ?? null;
  }
  return (
    LIVE_PROOF_ITEMS.find((entry) => entry.chapter === chapter) ??
    ITEMS_BY_CHAPTER[chapter]?.[0] ??
    null
  );
}

function matchesKindToken(entry: IndexedProofEntry, token: string): boolean {
  if (token === entry.kindNorm || token === entry.stageNorm) return true;
  const aliases = KIND_SYNONYMS[entry.kindNorm];
  return Boolean(aliases && aliases.includes(token));
}

function scoreSingleToken(entry: IndexedProofEntry, token: string): number {
  const tokenNoHash = token.replace(/^#/, '');
  const tokenCompact = compactText(tokenNoHash);

  if (
    token === entry.hashId ||
    tokenNoHash === entry.chSlashId ||
    tokenNoHash === entry.contentId ||
    tokenNoHash === entry.idNorm ||
    (entry.liveIdNorm && tokenNoHash === entry.liveIdNorm)
  ) {
    return 180;
  }
  if (
    tokenNoHash === entry.badgeNorm ||
    (tokenCompact.length >= 2 && tokenCompact === entry.badgeCompact)
  ) {
    return 170;
  }
  if (entry.badgeNorm.startsWith(tokenNoHash) || entry.idNorm.startsWith(tokenNoHash)) {
    return 155;
  }
  if (entry.titleWords.some((word) => word.startsWith(token))) {
    return 140;
  }
  if (entry.titleNorm.includes(token)) {
    return 110;
  }
  if (entry.badgeNorm.includes(tokenNoHash) || entry.idNorm.includes(tokenNoHash)) {
    return 100;
  }
  if (entry.sourceNorm && entry.sourceNorm.includes(token)) {
    return 95;
  }
  if (
    entry.chapterTokens.includes(token) ||
    entry.chapterTitleNorm.includes(token) ||
    entry.chapterShortNorm.includes(token)
  ) {
    return 80;
  }
  if ((token === 'live' || token === 'visual') && entry.item.mode === 'live') {
    return 75;
  }
  if (token === 'algebraic' && entry.item.mode === 'algebraic') {
    return 70;
  }
  if (token === 'pyq' && entry.item.isPyq) {
    return 75;
  }
  if (token === 'essential' && entry.item.priority === 'essential') {
    return 70;
  }
  if (matchesKindToken(entry, token)) {
    return 70;
  }
  return 0;
}

function scoreProofEntry(
  entry: IndexedProofEntry,
  normalizedQuery: string,
  chapterFilter: number | null,
  restTokens: readonly string[],
  currentChapter?: number
): number {
  const q = normalizedQuery;
  const qPath = q.split('?')[0];
  const qNoHash = qPath.replace(/^#/, '');
  const qCompact = compactText(qNoHash);
  const hasSlash = qNoHash.includes('/');

  let tierScore = 0;

  // Tier 1: Exact ID / #chN/id / badge match (900-1000)
  if (
    qPath === entry.hashId ||
    qNoHash === entry.chSlashId ||
    qNoHash === entry.contentId ||
    qNoHash === entry.idNorm ||
    (entry.liveIdNorm && qNoHash === entry.liveIdNorm)
  ) {
    tierScore = 1000;
  } else if (
    qNoHash === entry.badgeNorm ||
    (qCompact.length >= 2 && qCompact === entry.badgeCompact)
  ) {
    tierScore = 960;
  } else if (
    entry.badgeNorm.startsWith(qNoHash) ||
    entry.idNorm.startsWith(qNoHash) ||
    (hasSlash &&
      (entry.chSlashId.startsWith(qNoHash) ||
        entry.contentId.startsWith(qNoHash) ||
        entry.hashId.startsWith(qPath)))
  ) {
    tierScore = 910;
  }
  // Tier 2: Title prefix / word-start match (760-850)
  else if (entry.titleNorm === q) {
    tierScore = 850;
  } else if (entry.titleNorm.startsWith(q)) {
    tierScore = 800;
  } else if (entry.titleWords.some((word) => word.startsWith(q))) {
    tierScore = 760;
  }
  // Tier 3: Title substring match (650)
  else if (entry.titleNorm.includes(q)) {
    tierScore = 650;
  }
  // Tier 4: Badge/ID substring, source, chapter, kind, live/pyq tag match (280-500)
  else if (entry.badgeNorm.includes(qNoHash) || entry.idNorm.includes(qNoHash)) {
    tierScore = 500;
  } else if (entry.sourceNorm && entry.sourceNorm.startsWith(q)) {
    tierScore = 470;
  } else if (entry.sourceNorm && entry.sourceNorm.includes(q)) {
    tierScore = 440;
  } else if (chapterFilter !== null && restTokens.length === 0) {
    tierScore = entry.item.chapter === chapterFilter ? 410 : 0;
  } else if (entry.chapterTitleNorm.includes(q) || entry.chapterShortNorm.includes(q)) {
    tierScore = 380;
  } else if ((q === 'live' || q === 'visual') && entry.item.mode === 'live') {
    tierScore = 340;
  } else if (q === 'pyq' && entry.item.isPyq) {
    tierScore = 340;
  } else if (q === 'algebraic' && entry.item.mode === 'algebraic') {
    tierScore = 320;
  } else if (q === 'essential' && entry.item.priority === 'essential') {
    tierScore = 315;
  } else if (matchesKindToken(entry, q)) {
    tierScore = 310;
  }

  // Multi-token fallback (e.g. "ch 5 wilson", "live crt", "pyq fermat")
  if (tierScore === 0 && (chapterFilter !== null || restTokens.length > 1)) {
    if (chapterFilter !== null && entry.item.chapter !== chapterFilter) {
      return 0;
    }
    let tokenSum = chapterFilter !== null ? 100 : 0;
    for (const token of restTokens) {
      const partScore = scoreSingleToken(entry, token);
      if (partScore === 0) return 0;
      tokenSum += partScore;
    }
    tierScore = Math.min(580, tokenSum);
  }

  if (tierScore === 0) return 0;

  // Small tie-breakers (< 22) that never cross tier boundaries
  let tieBreak = 0;
  if (currentChapter !== undefined && entry.item.chapter === currentChapter) {
    tieBreak += 12;
  }
  if (entry.item.mode === 'live') {
    tieBreak += 6;
  }
  if (entry.item.isPyq) {
    tieBreak += 3;
  }
  return tierScore + tieBreak;
}

function scoreQuickAction(action: QuickActionDef, normalizedQuery: string): number {
  const labelNorm = normalizeText(action.label);
  const subtitleNorm = normalizeText(action.subtitle);
  const keywordNorms = action.keywords.map(normalizeText);

  if (labelNorm === normalizedQuery || keywordNorms.includes(normalizedQuery)) {
    return 900;
  }
  if (labelNorm.startsWith(normalizedQuery) || keywordNorms.some((kw) => kw.startsWith(normalizedQuery))) {
    return 780;
  }
  if (labelNorm.includes(normalizedQuery) || keywordNorms.some((kw) => kw.includes(normalizedQuery))) {
    return 620;
  }
  if (subtitleNorm.includes(normalizedQuery)) {
    return 480;
  }

  const tokens = normalizedQuery.split(' ').filter(Boolean);
  if (tokens.length > 1) {
    const haystack = `${labelNorm} ${subtitleNorm} ${keywordNorms.join(' ')}`;
    if (tokens.every((token) => haystack.includes(token))) {
      return 540;
    }
  }
  return 0;
}

function ShortcutKbd({ children }: { children: string }) {
  return (
    <kbd className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-md border border-[var(--island-border)] bg-[var(--chip-bg)] text-[var(--muted)] font-mono text-[10.5px] font-semibold leading-none whitespace-nowrap">
      {children}
    </kbd>
  );
}

export function CommandPaletteModal({
  open,
  onClose,
  onSelectItem,
  historyEntries,
  currentChapter,
  isLiveItem = false,
  practiceMode = false,
  onTogglePractice,
  onCycleLiveViewMode,
  onToggleTheme,
  onToggleGrid,
  onOpenNotes,
  onOpenSettings,
  onOpenShortcuts,
  onOpenChapter12,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    setQuery('');
    setActiveIndex(0);
    inputRef.current?.focus();
    const frameId =
      typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function'
        ? window.requestAnimationFrame(() => {
            inputRef.current?.focus();
          })
        : null;
    return () => {
      if (frameId !== null && typeof window !== 'undefined') {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open || typeof window === 'undefined') return;
    const onWindowKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape' && !ev.defaultPrevented) {
        ev.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onWindowKeyDown);
    return () => window.removeEventListener('keydown', onWindowKeyDown);
  }, [open, onClose]);

  const quickActions = useMemo<QuickActionDef[]>(() => {
    const actions: QuickActionDef[] = [];

    if (onTogglePractice) {
      actions.push({
        id: 'action-practice',
        label: practiceMode ? 'Exit Practice Mode' : 'Practice Mode',
        subtitle: practiceMode
          ? 'Return to full guided proof steps'
          : 'Hide proof steps to test recall independently',
        shortcut: 'P',
        badge: practiceMode ? 'On' : undefined,
        keywords: ['practice', 'hide', 'recall', 'quiz', 'self', 'test', 'solve', 'mode'],
        Icon: Eye,
        run: onTogglePractice,
      });
    }

    if (isLiveItem && onCycleLiveViewMode) {
      actions.push({
        id: 'action-live-view',
        label: 'Switch Visual / Split / Algebraic',
        subtitle: 'Cycle interactive canvas, split view, and algebraic notes',
        shortcut: 'A',
        keywords: ['visual', 'split', 'algebraic', 'view', 'mode', 'canvas', 'live view', 'cycle'],
        Icon: Layers,
        run: onCycleLiveViewMode,
      });
    }

    if (onOpenChapter12) {
      actions.push({
        id: 'action-chapter-12',
        label: 'Chapter 12 Exam Command Center',
        subtitle: 'Formulas, trigger signals, PYQ index, and mock exams',
        badge: 'Ch. 12',
        keywords: [
          'chapter 12',
          'ch 12',
          'ch12',
          'exam',
          'command center',
          'pyq',
          'isi',
          'cmi',
          'formula',
          'mock',
          'sprint',
          'triggers',
          'playbook',
        ],
        Icon: Target,
        run: onOpenChapter12,
      });
    }

    if (onToggleTheme) {
      actions.push({
        id: 'action-theme',
        label: 'Toggle Light / Dark Theme',
        subtitle: 'Switch between light and dark whiteboard surfaces',
        shortcut: 'D',
        keywords: ['theme', 'dark', 'light', 'night', 'day', 'surface', 'appearance', 'color'],
        Icon: SunMoon,
        run: onToggleTheme,
      });
    }

    if (onToggleGrid) {
      actions.push({
        id: 'action-grid',
        label: 'Toggle Board Grid',
        subtitle: 'Show or hide the background dot, graph, or ruled grid',
        shortcut: 'G',
        keywords: ['grid', 'dots', 'graph', 'ruled', 'background', 'board', 'canvas'],
        Icon: Grid2x2,
        run: onToggleGrid,
      });
    }

    if (onOpenNotes) {
      actions.push({
        id: 'action-notes',
        label: 'Notes & Progress',
        subtitle: 'Open study notes, bookmarks, and mastery tracking',
        keywords: ['notes', 'progress', 'bookmarks', 'mastery', 'journal', 'insights', 'review'],
        Icon: StickyNote,
        run: onOpenNotes,
      });
    }

    if (onOpenSettings) {
      actions.push({
        id: 'action-settings',
        label: 'Reading & Settings',
        subtitle: 'Configure typography, math scale, theme, and floating islands',
        keywords: [
          'settings',
          'reading',
          'preferences',
          'font',
          'typography',
          'scale',
          'appearance',
          'islands',
          'board',
          'account',
        ],
        Icon: Settings,
        run: onOpenSettings,
      });
    }

    if (onOpenShortcuts) {
      actions.push({
        id: 'action-shortcuts',
        label: 'Keyboard Shortcuts',
        subtitle: 'Open the full workspace keyboard reference sheet',
        shortcut: '?',
        keywords: ['shortcuts', 'keyboard', 'keys', 'hotkeys', 'help', 'bindings', 'reference'],
        Icon: Keyboard,
        run: onOpenShortcuts,
      });
    }

    return actions;
  }, [
    isLiveItem,
    practiceMode,
    onTogglePractice,
    onCycleLiveViewMode,
    onOpenChapter12,
    onToggleTheme,
    onToggleGrid,
    onOpenNotes,
    onOpenSettings,
    onOpenShortcuts,
  ]);

  const recentItems = useMemo<ProofSummary[]>(() => {
    if (!historyEntries || historyEntries.length === 0) return [];
    const seen = new Set<string>();
    const resolved: ProofSummary[] = [];
    for (let i = historyEntries.length - 1; i >= 0; i--) {
      const entry = historyEntries[i];
      const key = `${entry.chapter}/${entry.id.toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const item = findExactProofItem(entry.chapter, entry.id);
      if (item) {
        resolved.push(item);
        if (resolved.length >= MAX_RECENT_ITEMS) break;
      }
    }
    return resolved;
  }, [historyEntries]);

  const { sections, flatRows, totalItemMatches } = useMemo(() => {
    const trimmed = query.trim();
    const builtSections: PaletteSection[] = [];

    if (!trimmed) {
      if (recentItems.length > 0) {
        builtSections.push({
          id: 'recent',
          label: 'Recent',
          rows: recentItems.map((item) => ({
            kind: 'item',
            key: `recent-${item.chapter}/${item.id}`,
            item,
            section: 'recent',
          })),
        });
      }
      if (quickActions.length > 0) {
        builtSections.push({
          id: 'actions',
          label: 'Quick Actions',
          rows: quickActions.map((action) => ({
            kind: 'action',
            key: action.id,
            action,
          })),
        });
      }
      return {
        sections: builtSections,
        flatRows: builtSections.flatMap((section) => section.rows),
        totalItemMatches: 0,
      };
    }

    const normalizedQuery = normalizeText(trimmed);
    const chapterJumpNum = parseChapterJumpQuery(trimmed);
    const { chapter: chapterFilter, restTokens } = extractLeadingChapterFilter(normalizedQuery);

    if (chapterJumpNum !== null) {
      const chMeta = CHAPTER_META_BY_NUM.get(chapterJumpNum);
      if (chMeta) {
        const chapterRows = ITEMS_BY_CHAPTER[chapterJumpNum] ?? [];
        builtSections.push({
          id: 'chapter-jump',
          label: 'Chapter Jump',
          rows: [
            {
              kind: 'chapter',
              key: `chapter-${chapterJumpNum}`,
              target: {
                chapter: chapterJumpNum,
                title: chMeta.title,
                shortTitle: chMeta.shortTitle,
                itemCount: chapterRows.length,
                landingItem: getChapterLandingItem(chapterJumpNum),
              },
            },
          ],
        });
      }
    }

    const index = getSearchIndex();
    const scoredItems: Array<{ entry: IndexedProofEntry; score: number }> = [];
    for (let i = 0; i < index.length; i++) {
      const entry = index[i];
      const score = scoreProofEntry(
        entry,
        normalizedQuery,
        chapterFilter,
        restTokens,
        currentChapter
      );
      if (score > 0) {
        scoredItems.push({ entry, score });
      }
    }
    scoredItems.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.entry.catalogOrder - b.entry.catalogOrder;
    });

    const scoredActions = quickActions
      .map((action, idx) => ({
        action,
        idx,
        score: scoreQuickAction(action, normalizedQuery),
      }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.idx - b.idx));

    const topItems = scoredItems.slice(0, MAX_SEARCH_ITEMS);
    const topItemScore = topItems[0]?.score ?? 0;
    const topActionScore = scoredActions[0]?.score ?? 0;

    const actionSection: PaletteSection | null =
      scoredActions.length > 0
        ? {
            id: 'matched-actions',
            label: 'Quick Actions',
            rows: scoredActions.map(({ action }) => ({
              kind: 'action',
              key: action.id,
              action,
            })),
          }
        : null;

    const itemsSection: PaletteSection | null =
      topItems.length > 0
        ? {
            id: 'matched-items',
            label:
              scoredItems.length > MAX_SEARCH_ITEMS
                ? `Proofs & Problems (top ${MAX_SEARCH_ITEMS} of ${scoredItems.length})`
                : 'Proofs & Problems',
            rows: topItems.map(({ entry }) => ({
              kind: 'item',
              key: `item-${entry.contentId}`,
              item: entry.item,
              section: 'results',
            })),
          }
        : null;

    const prioritizeActions =
      actionSection !== null &&
      topActionScore >= 750 &&
      topItemScore < 750;

    if (prioritizeActions) {
      if (actionSection) builtSections.push(actionSection);
      if (itemsSection) builtSections.push(itemsSection);
    } else {
      if (itemsSection) builtSections.push(itemsSection);
      if (actionSection) builtSections.push(actionSection);
    }

    return {
      sections: builtSections,
      flatRows: builtSections.flatMap((section) => section.rows),
      totalItemMatches: scoredItems.length,
    };
  }, [query, recentItems, quickActions, currentChapter]);

  const safeActiveIndex =
    flatRows.length === 0 ? -1 : Math.max(0, Math.min(activeIndex, flatRows.length - 1));

  useEffect(() => {
    if (!open || safeActiveIndex < 0 || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>(
      `[data-palette-index="${safeActiveIndex}"]`
    );
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [open, safeActiveIndex]);

  const executeRow = useCallback(
    (row: PaletteRow) => {
      if (row.kind === 'item') {
        onClose();
        onSelectItem(row.item);
        return;
      }
      if (row.kind === 'action') {
        onClose();
        row.action.run();
        return;
      }
      onClose();
      if (row.target.chapter === 12 && onOpenChapter12) {
        onOpenChapter12();
        return;
      }
      if (row.target.landingItem) {
        onSelectItem(row.target.landingItem);
      }
    },
    [onClose, onSelectItem, onOpenChapter12]
  );

  const handleKeyDown = useCallback(
    (ev: ReactKeyboardEvent<HTMLDivElement>) => {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopPropagation();
        onClose();
        return;
      }
      if (ev.key === 'ArrowDown') {
        if (flatRows.length === 0) return;
        ev.preventDefault();
        setActiveIndex((prev) => {
          const cur = Math.max(0, Math.min(prev, flatRows.length - 1));
          return (cur + 1) % flatRows.length;
        });
        return;
      }
      if (ev.key === 'ArrowUp') {
        if (flatRows.length === 0) return;
        ev.preventDefault();
        setActiveIndex((prev) => {
          const cur = Math.max(0, Math.min(prev, flatRows.length - 1));
          return (cur - 1 + flatRows.length) % flatRows.length;
        });
        return;
      }
      if (ev.key === 'Enter') {
        if (safeActiveIndex < 0 || !flatRows[safeActiveIndex]) return;
        ev.preventDefault();
        executeRow(flatRows[safeActiveIndex]);
      }
    },
    [flatRows, safeActiveIndex, executeRow, onClose]
  );

  if (!open) return null;

  const trimmedQuery = query.trim();
  const activeOptionId =
    safeActiveIndex >= 0 ? `command-palette-option-${safeActiveIndex}` : undefined;

  let runningIndex = 0;

  return (
    <div
      id="commandPaletteModal"
      className="fixed inset-0 z-[75] flex items-start justify-center pt-[10vh] sm:pt-[13vh] px-3"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onKeyDown={handleKeyDown}
    >
      {/* Dimmed blur backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/45 dark:bg-black/65 backdrop-blur-[3px]"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Spotlight modal panel */}
      <div className="relative z-10 w-full max-w-[600px] rounded-2xl border border-[var(--island-border)] bg-[var(--drawer-bg)] shadow-[0_24px_64px_rgba(15,23,42,0.28)] dark:shadow-[0_28px_72px_rgba(0,0,0,0.68)] overflow-hidden flex flex-col">
        {/* Search bar */}
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--island-border)]">
          <Search size={17} className="shrink-0 text-[var(--muted)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(ev) => {
              setQuery(ev.target.value);
              setActiveIndex(0);
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="commandPaletteList"
            aria-activedescendant={activeOptionId}
            aria-autocomplete="list"
            aria-label="Search proofs, chapters, or actions"
            placeholder="Jump to theorem, #ch1/thm-1.10, ch 5, or action..."
            autoComplete="off"
            spellCheck={false}
            className="flex-1 min-w-0 bg-transparent border-0 outline-none text-[14px] font-medium text-[var(--ink)] placeholder:text-[var(--muted)] select-text"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="inline-flex items-center justify-center w-6 h-6 rounded-md text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--btn-hover)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
            >
              <X size={14} />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="shrink-0 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
          >
            <ShortcutKbd>Esc</ShortcutKbd>
          </button>
        </div>

        {/* Scrollable results list */}
        <div
          ref={listRef}
          id="commandPaletteList"
          role="listbox"
          aria-label="Command palette results"
          className="max-h-[min(58vh,440px)] overflow-y-auto p-2 space-y-2.5"
        >
          {sections.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <div className="text-[13px] font-semibold text-[var(--ink)]">
                {trimmedQuery
                  ? `No matching proofs or actions for "${trimmedQuery}"`
                  : 'Type to search proofs, chapters, or workspace actions'}
              </div>
              <p className="mt-1.5 text-[11.5px] text-[var(--muted)]">
                Try a theorem title, badge like Thm 1.10, deep link #ch4/thm-4.5, chapter like ch 5, or action like practice or dark.
              </p>
            </div>
          ) : (
            sections.map((section) => (
              <div key={section.id} role="group" aria-label={section.label}>
                <div className="flex items-center gap-1.5 px-2.5 pt-1 pb-1 text-[10.5px] font-bold uppercase tracking-wider text-[var(--muted)]">
                  {section.id === 'recent' && <History size={11} aria-hidden="true" />}
                  {section.id === 'chapter-jump' && <Compass size={11} aria-hidden="true" />}
                  {(section.id === 'matched-items') && <BookOpen size={11} aria-hidden="true" />}
                  <span>{section.label}</span>
                </div>

                <div className="space-y-0.5">
                  {section.rows.map((row) => {
                    const rowIndex = runningIndex++;
                    const isActive = rowIndex === safeActiveIndex;
                    const optionId = `command-palette-option-${rowIndex}`;

                    if (row.kind === 'chapter') {
                      const { target } = row;
                      return (
                        <button
                          key={row.key}
                          id={optionId}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          data-palette-index={rowIndex}
                          onMouseMove={() => {
                            if (activeIndex !== rowIndex) setActiveIndex(rowIndex);
                          }}
                          onClick={() => executeRow(row)}
                          className={`w-full flex items-center justify-between gap-3 px-2.5 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--ink)]'
                              : 'bg-transparent border-transparent hover:bg-[var(--btn-hover)] text-[var(--ink)]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`shrink-0 inline-flex items-center justify-center px-2 py-0.5 rounded-md border text-[11px] font-bold ${
                                isActive
                                  ? 'bg-[var(--bg)] border-[var(--accent-border)] text-[var(--accent)]'
                                  : 'bg-[var(--chip-bg)] border-[var(--island-border)] text-[var(--ink)]'
                              }`}
                            >
                              Ch. {target.chapter}
                            </span>
                            <div className="min-w-0">
                              <div className="text-[13px] font-semibold truncate leading-tight">
                                Jump to Chapter {target.chapter}: {target.title}
                              </div>
                              <div className="text-[11px] text-[var(--muted)] truncate mt-0.5">
                                {target.itemCount} items
                                {target.landingItem ? ` · Opens ${target.landingItem.badge}` : ''}
                              </div>
                            </div>
                          </div>
                          <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent)]">
                            <span>Jump</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </span>
                        </button>
                      );
                    }

                    if (row.kind === 'item') {
                      const { item } = row;
                      const chMeta = CHAPTER_META_BY_NUM.get(item.chapter);
                      return (
                        <button
                          key={row.key}
                          id={optionId}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          data-palette-index={rowIndex}
                          onMouseMove={() => {
                            if (activeIndex !== rowIndex) setActiveIndex(rowIndex);
                          }}
                          onClick={() => executeRow(row)}
                          className={`w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--ink)]'
                              : 'bg-transparent border-transparent hover:bg-[var(--btn-hover)] text-[var(--ink)]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0 flex-1">
                            <span
                              className={`shrink-0 inline-flex items-center justify-center px-1.5 py-0.5 rounded-md border text-[10.5px] font-bold whitespace-nowrap ${
                                isActive
                                  ? 'bg-[var(--bg)] border-[var(--accent-border)] text-[var(--accent)]'
                                  : 'bg-[var(--chip-bg)] border-[var(--island-border)] text-[var(--muted)]'
                              }`}
                            >
                              {item.badge}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="text-[13px] font-semibold truncate leading-tight">
                                {item.title}
                              </div>
                              <div className="text-[11px] text-[var(--muted)] truncate mt-0.5">
                                Ch. {item.chapter}
                                {chMeta ? ` · ${chMeta.shortTitle}` : ''}
                                {item.source ? ` · ${item.source}` : ''}
                              </div>
                            </div>
                          </div>

                          <div className="shrink-0 flex items-center gap-1.5">
                            {item.mode === 'live' && (
                              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] text-[10px] font-bold">
                                <Sparkles size={10} aria-hidden="true" />
                                LIVE
                              </span>
                            )}
                            {item.isPyq && (
                              <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-[var(--gold-soft)] border border-[var(--island-border)] text-[var(--gold)] text-[10px] font-bold">
                                PYQ
                              </span>
                            )}
                            {isActive && (
                              <CornerDownLeft
                                size={13}
                                className="text-[var(--accent)] ml-0.5"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        </button>
                      );
                    }

                    const { action } = row;
                    const ActionIcon = action.Icon;
                    return (
                      <button
                        key={row.key}
                        id={optionId}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        data-palette-index={rowIndex}
                        onMouseMove={() => {
                          if (activeIndex !== rowIndex) setActiveIndex(rowIndex);
                        }}
                        onClick={() => executeRow(row)}
                        className={`w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--ink)]'
                            : 'bg-transparent border-transparent hover:bg-[var(--btn-hover)] text-[var(--ink)]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <span
                            className={`shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-lg border ${
                              isActive
                                ? 'bg-[var(--bg)] border-[var(--accent-border)] text-[var(--accent)]'
                                : 'bg-[var(--chip-bg)] border-[var(--island-border)] text-[var(--muted)]'
                            }`}
                          >
                            <ActionIcon size={14} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="text-[13px] font-semibold truncate leading-tight">
                              {action.label}
                            </div>
                            <div className="text-[11px] text-[var(--muted)] truncate mt-0.5">
                              {action.subtitle}
                            </div>
                          </div>
                        </div>

                        <div className="shrink-0 flex items-center gap-1.5">
                          {action.badge && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded-md border border-[var(--island-border)] bg-[var(--chip-bg)] text-[10px] font-bold text-[var(--muted)]">
                              {action.badge}
                            </span>
                          )}
                          {action.shortcut && <ShortcutKbd>{action.shortcut}</ShortcutKbd>}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer keyboard hints */}
        <footer className="px-3.5 py-2 border-t border-[var(--island-border)] bg-[var(--chip-bg)]/55 flex items-center justify-between gap-2 text-[11px] text-[var(--muted)]">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1">
              <ShortcutKbd>↑</ShortcutKbd>
              <ShortcutKbd>↓</ShortcutKbd>
              <span>Navigate</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <ShortcutKbd>Enter</ShortcutKbd>
              <span>Open</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <ShortcutKbd>Esc</ShortcutKbd>
              <span>Close</span>
            </span>
          </div>
          <span className="shrink-0 font-medium tabular-nums">
            {trimmedQuery
              ? `${totalItemMatches} ${totalItemMatches === 1 ? 'item' : 'items'}`
              : `${ALL_PROOF_ITEMS.length} catalog items`}
          </span>
        </footer>
      </div>
    </div>
  );
}
