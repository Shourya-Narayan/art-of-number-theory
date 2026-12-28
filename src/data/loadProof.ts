import type { ProofModule } from '../types/proof';
import type { LiveViewMode, ProofItemData, ProofSummary } from './types';
import type { LearningAidEntry } from './learningAids';
import { clamp } from '../engine/math/core';
import { parseHash } from '../engine/math/routing';
import { DEFAULT_INITIAL_ITEM, resolveProofItem } from './catalogIndex';
import { getContentId, type ContentId } from './contentIdentity';
import { getLoadedConceptBoardSpec, loadChapterConceptBoards } from './boards/loader';

export type ChapterSection =
  | 'bridges'
  | 'theory'
  | 'examples'
  | 'problems'
  | 'problemsA'
  | 'problemsB'
  | 'ch12';

type SectionLoader = () => Promise<ProofItemData[]>;

const chapterSectionLoaders: Record<number, Partial<Record<ChapterSection, SectionLoader>>> = {
  1: {
    bridges: () => import('./bridges/ch01').then((m) => m.CH01_BRIDGES),
    theory: () => import('./ch01_theory').then((m) => m.CH01_THEORY_ITEMS),
    examples: () => import('./ch01_examples').then((m) => m.CH01_EXAMPLES_ITEMS),
    problems: () => import('./ch01_problems').then((m) => m.CH01_PROBLEMS_ITEMS),
  },
  2: {
    bridges: () => import('./bridges/ch02').then((m) => m.CH02_BRIDGES),
    theory: () => import('./ch02_theory').then((m) => m.CH02_THEORY_ITEMS),
    examples: () => import('./ch02_examples').then((m) => m.CH02_EXAMPLE_L1_ITEMS),
    problems: () => import('./ch02_problems').then((m) => m.CH02_PROBLEM_ITEMS),
  },
  3: {
    bridges: () => import('./bridges/ch03').then((m) => m.CH03_BRIDGES),
    theory: () => import('./ch03_theory').then((m) => m.CH03_THEORY_ITEMS),
    examples: () => import('./ch03_examples').then((m) => m.CH03_EXAMPLE_L1_ITEMS),
    problems: () => import('./ch03_problems').then((m) => m.CH03_PROBLEM_ITEMS),
  },
  4: {
    bridges: () => import('./bridges/ch04').then((m) => m.CH04_BRIDGES),
    theory: () => import('./ch04_theory').then((m) => m.CH04_THEORY_ITEMS),
    examples: () => import('./ch04_examples').then((m) => m.CH04_EXAMPLE_L1_ITEMS),
    problems: () => import('./ch04_problems').then((m) => m.CH04_PROBLEM_ITEMS),
  },
  5: {
    bridges: () => import('./bridges/ch05').then((m) => m.CH05_BRIDGES),
    theory: () => import('./ch05_theory').then((m) => m.CH05_THEORY_ITEMS),
    examples: () => import('./ch05_examples').then((m) => m.CH05_EXAMPLE_L1_ITEMS),
    problems: () => import('./ch05_problems').then((m) => m.CH05_PROBLEM_ITEMS),
  },
  6: {
    bridges: () => import('./bridges/ch06').then((m) => m.CH06_BRIDGES),
    theory: () => import('./ch06_theory').then((m) => m.CH06_THEORY_ITEMS),
    examples: () => import('./ch06_examples').then((m) => m.CH06_EXAMPLE_L1_ITEMS),
    problems: () => import('./ch06_problems').then((m) => m.CH06_PROBLEM_ITEMS),
  },
  7: {
    bridges: () => import('./bridges/ch07').then((m) => m.CH07_BRIDGES),
    theory: () => import('./ch07_theory').then((m) => m.CH07_THEORY_ITEMS),
    examples: () => import('./ch07_examples').then((m) => m.CH07_EXAMPLE_ITEMS),
    problems: () => import('./ch07_problems').then((m) => m.CH07_PROBLEM_ITEMS),
  },
  8: {
    bridges: () => import('./bridges/ch08').then((m) => m.CH08_BRIDGES),
    theory: () => import('./ch08_theory').then((m) => m.CH08_THEORY_ITEMS),
    examples: () => import('./ch08_examples').then((m) => m.CH08_EXAMPLE_ITEMS),
    problems: () => import('./ch08_problems').then((m) => m.CH08_PROBLEM_ITEMS),
  },
  9: {
    bridges: () => import('./bridges/ch09').then((m) => m.CH09_BRIDGES),
    theory: () => import('./ch09_theory').then((m) => m.CH09_THEORY_ITEMS),
    examples: () => import('./ch09_examples').then((m) => m.CH09_EXAMPLE_ITEMS),
    problems: () => import('./ch09_problems').then((m) => m.CH09_PROBLEM_ITEMS),
  },
  10: {
    bridges: () => import('./bridges/ch10').then((m) => m.CH10_BRIDGES),
    theory: () => import('./ch10_theory').then((m) => m.CH10_THEORY_ITEMS),
    examples: () => import('./ch10_examples').then((m) => m.CH10_EXAMPLE_ITEMS),
    problems: () => import('./ch10_problems').then((m) => m.CH10_PROBLEM_ITEMS),
  },
  11: {
    bridges: () => import('./bridges/ch11').then((m) => m.CH11_BRIDGES),
    theory: () => import('./ch11_theory').then((m) => m.CH11_THEORY_ITEMS),
    examples: () => import('./ch11_examples').then((m) => m.CH11_EXAMPLE_ITEMS),
    problemsA: () => import('./ch11_problems_partA').then((m) => m.CH11_PROBLEM_ITEMS_PART_A),
    problemsB: () => import('./ch11_problems_partB').then((m) => m.CH11_PROBLEM_ITEMS_PART_B),
  },
  12: {
    ch12: () => import('./ch12').then((m) => m.CH12_ITEMS),
  },
};

const CHAPTER_SECTIONS_ORDER: Record<number, readonly ChapterSection[]> = {
  1: ['bridges', 'theory', 'examples', 'problems'],
  2: ['bridges', 'theory', 'examples', 'problems'],
  3: ['bridges', 'theory', 'examples', 'problems'],
  4: ['bridges', 'theory', 'examples', 'problems'],
  5: ['bridges', 'theory', 'examples', 'problems'],
  6: ['bridges', 'theory', 'examples', 'problems'],
  7: ['bridges', 'theory', 'examples', 'problems'],
  8: ['bridges', 'theory', 'examples', 'problems'],
  9: ['bridges', 'theory', 'examples', 'problems'],
  10: ['bridges', 'theory', 'examples', 'problems'],
  11: ['bridges', 'theory', 'examples', 'problemsA', 'problemsB'],
  12: ['ch12'],
};

const THEORY_EMBEDDED_WE_IDS = new Set(['2/we-2.5', '3/we-3.6']);

/**
 * Returns the ordered candidate section chunks for a curriculum item so `loadProof`
 * fetches only the targeted 10-100 kB section chunk instead of the entire chapter.
 */
export function resolveProofSections(entry: ProofSummary): readonly ChapterSection[] {
  if (entry.chapter === 12) return ['ch12'];
  if (entry.kind === 'Bridge') return ['bridges'];
  if (entry.kind === 'Def' || entry.kind === 'Thm' || entry.kind === 'Lem') return ['theory'];
  if (entry.kind === 'WE') {
    return THEORY_EMBEDDED_WE_IDS.has(getContentId(entry))
      ? ['theory', 'examples']
      : ['examples', 'theory'];
  }
  if (entry.kind === 'L1') {
    if (entry.chapter <= 6) return ['examples', 'problems'];
    if (entry.chapter === 11) return ['problemsA', 'problemsB'];
    return ['problems', 'examples'];
  }
  if (entry.chapter === 11) {
    if (entry.kind === 'L3') return ['problemsB', 'problemsA'];
    const num = Number(entry.id.replace(/^l2\./, ''));
    return Number.isFinite(num) && num >= 15
      ? ['problemsB', 'problemsA']
      : ['problemsA', 'problemsB'];
  }
  return ['problems'];
}

export async function loadChapterData(chapter: number): Promise<ProofItemData[]> {
  const sections = CHAPTER_SECTIONS_ORDER[chapter];
  if (!sections) throw new Error(`Unknown chapter ${chapter}.`);
  const maps = await Promise.all(
    sections.map((section) => loadChapterSectionMap(chapter, section))
  );
  const items: ProofItemData[] = [];
  for (const map of maps) {
    for (const item of map.values()) items.push(item);
  }
  return items;
}

const chapterAidLoaders: Record<number, () => Promise<Record<string, LearningAidEntry>>> = {
  1: () => import('./aids/ch01').then((m) => m.CH01_LEARNING_AIDS),
  2: () => import('./aids/ch02').then((m) => m.CH02_LEARNING_AIDS),
  3: () => import('./aids/ch03').then((m) => m.CH03_LEARNING_AIDS),
  4: () => import('./aids/ch04').then((m) => m.CH04_LEARNING_AIDS),
  5: () => import('./aids/ch05').then((m) => m.CH05_LEARNING_AIDS),
  6: () => import('./aids/ch06').then((m) => m.CH06_LEARNING_AIDS),
  7: () => import('./aids/ch07').then((m) => m.CH07_LEARNING_AIDS),
  8: () => import('./aids/ch08').then((m) => m.CH08_LEARNING_AIDS),
  9: () => import('./aids/ch09').then((m) => m.CH09_LEARNING_AIDS),
  10: () => import('./aids/ch10').then((m) => m.CH10_LEARNING_AIDS),
  11: () => import('./aids/ch11').then((m) => m.CH11_LEARNING_AIDS),
};

const EMPTY_AIDS: Record<string, LearningAidEntry> = {};

const sectionMapCache = new Map<string, Promise<Map<ContentId, ProofItemData>>>();
const rendererMapCache = new Map<number, Promise<Map<string, ProofModule>>>();
const chapterAidsCache = new Map<number, Promise<Record<string, LearningAidEntry>>>();

/**
 * Caches an in-flight/resolved loader promise by key and evicts it if the promise
 * rejects so transient offline/network failures can recover cleanly on retry.
 */
export function loadWithRejectedEviction<K, V>(
  cache: Map<K, Promise<V>>,
  key: K,
  loader: () => Promise<V>
): Promise<V> {
  const existing = cache.get(key);
  if (existing) return existing;
  const promise = loader().catch((err) => {
    if (cache.get(key) === promise) {
      cache.delete(key);
    }
    throw err;
  });
  cache.set(key, promise);
  return promise;
}

function loadChapterLearningAids(chapter: number): Promise<Record<string, LearningAidEntry>> {
  const loader = chapterAidLoaders[chapter];
  if (!loader) return Promise.resolve(EMPTY_AIDS);
  return loadWithRejectedEviction(chapterAidsCache, chapter, loader);
}

function loadChapterSectionMap(
  chapter: number,
  section: ChapterSection
): Promise<Map<ContentId, ProofItemData>> {
  const loader = chapterSectionLoaders[chapter]?.[section];
  if (!loader) throw new Error(`Unknown chapter ${chapter} section ${section}.`);
  const cacheKey = `${chapter}:${section}`;
  return loadWithRejectedEviction(sectionMapCache, cacheKey, () =>
    loader().then((items) => {
      const byContentId = new Map<ContentId, ProofItemData>();
      for (const item of items) byContentId.set(getContentId(item), item);
      return byContentId;
    })
  );
}

async function loadRawProofItem(entry: ProofSummary): Promise<ProofItemData | undefined> {
  const contentId = getContentId(entry);
  for (const section of resolveProofSections(entry)) {
    const map = await loadChapterSectionMap(entry.chapter, section);
    const found = map.get(contentId);
    if (found) return found;
  }
  return undefined;
}

const rendererLoaders: Record<number, () => Promise<Record<string, ProofModule>>> = {
  1: () => import('../proofs/ch01'),
  2: () => import('../proofs/ch02'),
  3: () => import('../proofs/ch03'),
  4: () => import('../proofs/ch04'),
  5: () => import('../proofs/ch05'),
  6: () => import('../proofs/ch06'),
  7: () => import('../proofs/ch07'),
  8: () => import('../proofs/ch08'),
  9: () => import('../proofs/ch09'),
  10: () => import('../proofs/ch10'),
  11: () => import('../proofs/ch11'),
  12: () => import('../proofs/ch12'),
};

export async function loadRenderer(item: ProofSummary): Promise<ProofModule | null> {
  if (item.mode !== 'live' || !item.liveModuleId) return null;
  const loader = rendererLoaders[item.chapter];
  if (!loader) throw new Error(`Missing visual proof for ${item.badge}.`);
  const byId = await loadWithRejectedEviction(rendererMapCache, item.chapter, () =>
    loader().then((modules) => {
      const map = new Map<string, ProofModule>();
      for (const mod of Object.values(modules)) map.set(mod.id, mod);
      return map;
    })
  );
  const renderer = byId.get(item.liveModuleId);
  if (!renderer) throw new Error(`Missing visual proof for ${item.badge}.`);
  return renderer;
}

export interface ProofPosition {
  step?: number;
  view?: LiveViewMode;
  solution?: number;
}

export type LoadedProofResult = Awaited<ReturnType<typeof loadProof>>;

function needsConceptBoards(entry: ProofSummary): boolean {
  return (
    entry.chapter >= 1 &&
    entry.chapter <= 11 &&
    entry.mode !== 'live' &&
    (entry.kind === 'Def' || entry.kind === 'Thm' || entry.kind === 'Lem')
  );
}

export async function loadProof(entry: ProofSummary, position: ProofPosition = {}) {
  const [rawItem, renderer, learningAids] = await Promise.all([
    loadRawProofItem(entry),
    loadRenderer(entry),
    loadChapterLearningAids(entry.chapter),
    needsConceptBoards(entry) ? loadChapterConceptBoards(entry.chapter) : Promise.resolve(null),
  ]);
  if (!rawItem) throw new Error(`Unable to find ${entry.badge}.`);
  const contentId = getContentId(rawItem);
  if (
    rawItem.interactiveBridge === 'concept-whiteboard' &&
    !getLoadedConceptBoardSpec(contentId)
  ) {
    await loadChapterConceptBoards(rawItem.chapter);
  }
  const aid = learningAids[contentId];
  const item: ProofItemData = aid
    ? {
        ...rawItem,
        whyItWorks: rawItem.whyItWorks ?? aid.whyItWorks,
        toyExample: rawItem.toyExample ?? aid.toyExample,
        quickCheck: rawItem.quickCheck ?? aid.quickCheck,
      }
    : rawItem;
  const view = renderer ? position.view ?? 'visual' : 'algebraic';
  const requestedSolution = position.solution ?? 0;
  const alternate = view !== 'visual' ? item.altSolutions?.[requestedSolution - 1] : undefined;
  const solution = alternate ? requestedSolution : 0;
  const steps = renderer && view === 'visual' ? renderer.steps : alternate?.steps ?? item.steps;
  const stepIdx = clamp(position.step ?? 0, 0, Math.max(0, steps.length - 1));
  return { item, renderer, view, solution, stepIdx };
}

/**
 * Warms only the target proof's section chunk, optional canvas renderer, and per-chapter
 * learning aids in the background so switching proofs hits an already-resolved Promise cache (<1ms).
 */
export function prefetchProof(entry: ProofSummary): void {
  const [primarySection] = resolveProofSections(entry);
  if (primarySection) {
    void loadChapterSectionMap(entry.chapter, primarySection).catch(() => {});
  }
  void loadChapterLearningAids(entry.chapter).catch(() => {});
  if (needsConceptBoards(entry)) {
    void loadChapterConceptBoards(entry.chapter).catch(() => {});
  }
  if (entry.mode === 'live' && entry.liveModuleId) {
    void loadRenderer(entry).catch(() => {});
  }
}

/**
 * Fetches and caches all runtime ES chunks required to browse, view canvases,
 * and read algebraic derivations/aids/bridges/boards for a single chapter offline.
 */
export async function loadChapterBundleModules(
  chapter: number
): Promise<{ chapter: number; itemCount: number; liveCount: number }> {
  const rendererLoader = rendererLoaders[chapter];
  const [items, , , rendererModules] = await Promise.all([
    loadChapterData(chapter),
    loadChapterLearningAids(chapter),
    loadChapterConceptBoards(chapter),
    rendererLoader ? rendererLoader() : Promise.resolve({} as Record<string, ProofModule>),
  ]);
  if (rendererModules && Object.keys(rendererModules).length > 0 && !rendererMapCache.has(chapter)) {
    const byId = new Map<string, ProofModule>();
    for (const mod of Object.values(rendererModules)) byId.set(mod.id, mod);
    rendererMapCache.set(chapter, Promise.resolve(byId));
  }
  return {
    chapter,
    itemCount: items.length,
    liveCount: Object.keys(rendererModules).length,
  };
}

let initialPreloadHash: string | null = null;
let initialPreloadPromise: Promise<LoadedProofResult> | null = null;

/**
 * Starts loading the initial URL-hash proof BEFORE React even mounts, eliminating
 * the mount -> useEffect -> dynamic-import startup waterfall.
 */
export function preloadInitialProof(hash?: string): Promise<LoadedProofResult> {
  const resolvedHash =
    hash ?? (typeof window !== 'undefined' ? window.location.hash : '');
  if (initialPreloadPromise && initialPreloadHash === resolvedHash) {
    return initialPreloadPromise;
  }
  initialPreloadHash = resolvedHash;
  const position = parseHash(resolvedHash);
  const entry = position && resolveProofItem(position.chapter, position.id);
  const promise = loadProof(entry ?? DEFAULT_INITIAL_ITEM, position ?? {}).catch((err) => {
    if (initialPreloadPromise === promise) {
      initialPreloadPromise = null;
      initialPreloadHash = null;
    }
    throw err;
  });
  initialPreloadPromise = promise;
  return promise;
}
