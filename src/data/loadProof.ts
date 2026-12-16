import type { ProofModule } from '../types/proof';
import type { LiveViewMode, ProofItemData, ProofSummary } from './types';
import type { LearningAidEntry } from './learningAids';
import { clamp } from '../engine/math/core';
import { parseHash } from '../engine/math/routing';
import { DEFAULT_INITIAL_ITEM, resolveProofItem } from './catalogIndex';
import { getContentId, type ContentId } from './contentIdentity';

export async function loadChapterData(chapter: number): Promise<ProofItemData[]> {
  switch (chapter) {
    case 1:
      return (await import('./ch01')).CH01_ITEMS;
    case 2:
      return (await import('./ch02')).CH02_ITEMS;
    case 3:
      return (await import('./ch03')).CH03_ITEMS;
    case 4:
      return (await import('./ch04')).CH04_ITEMS;
    case 5:
      return (await import('./ch05')).CH05_ITEMS;
    case 6:
      return (await import('./ch06')).CH06_ITEMS;
    case 7:
      return (await import('./ch07')).CH07_ITEMS;
    case 8:
      return (await import('./ch08')).CH08_ITEMS;
    case 9:
      return (await import('./ch09')).CH09_ITEMS;
    case 10:
      return (await import('./ch10')).CH10_ITEMS;
    case 11:
      return (await import('./ch11')).CH11_ITEMS;
    case 12:
      return (await import('./ch12')).CH12_ITEMS;
    default:
      throw new Error(`Unknown chapter ${chapter}.`);
  }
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

const chapterMapCache = new Map<number, Promise<Map<ContentId, ProofItemData>>>();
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

function loadChapterMap(chapter: number): Promise<Map<ContentId, ProofItemData>> {
  return loadWithRejectedEviction(chapterMapCache, chapter, () =>
    loadChapterData(chapter).then((items) => {
      const byContentId = new Map<ContentId, ProofItemData>();
      for (const item of items) byContentId.set(getContentId(item), item);
      return byContentId;
    })
  );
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

const bridgeLoaders: Record<number, () => Promise<unknown>> = {
  1: () => import('./bridges/ch01'),
  2: () => import('./bridges/ch02'),
  3: () => import('./bridges/ch03'),
  4: () => import('./bridges/ch04'),
  5: () => import('./bridges/ch05'),
  6: () => import('./bridges/ch06'),
  7: () => import('./bridges/ch07'),
  8: () => import('./bridges/ch08'),
  9: () => import('./bridges/ch09'),
  10: () => import('./bridges/ch10'),
  11: () => import('./bridges/ch11'),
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

export async function loadProof(entry: ProofSummary, position: ProofPosition = {}) {
  const [chapterMap, renderer, learningAids] = await Promise.all([
    loadChapterMap(entry.chapter),
    loadRenderer(entry),
    loadChapterLearningAids(entry.chapter),
  ]);
  const contentId = getContentId(entry);
  const rawItem = chapterMap.get(contentId);
  if (!rawItem) throw new Error(`Unable to find ${entry.badge}.`);
  const aid = learningAids[getContentId(rawItem)];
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
 * Warms the chapter data, optional canvas renderer, and per-chapter learning aids
 * in the background so switching proofs hits an already-resolved Promise cache (<1ms).
 */
export function prefetchProof(entry: ProofSummary): void {
  void loadChapterMap(entry.chapter).catch(() => {});
  void loadChapterLearningAids(entry.chapter).catch(() => {});
  if (entry.mode === 'live' && entry.liveModuleId) {
    void loadRenderer(entry).catch(() => {});
  }
}

/**
 * Fetches and caches all runtime ES chunks required to browse, view canvases,
 * and read algebraic derivations/aids/bridges for a single chapter offline.
 */
export async function loadChapterBundleModules(
  chapter: number
): Promise<{ chapter: number; itemCount: number; liveCount: number }> {
  const rendererLoader = rendererLoaders[chapter];
  const bridgeLoader = bridgeLoaders[chapter];
  const [items, , rendererModules] = await Promise.all([
    loadChapterData(chapter),
    loadChapterLearningAids(chapter),
    rendererLoader ? rendererLoader() : Promise.resolve({} as Record<string, ProofModule>),
    bridgeLoader ? bridgeLoader() : Promise.resolve(null),
  ]);
  if (!chapterMapCache.has(chapter)) {
    const byContentId = new Map<ContentId, ProofItemData>();
    for (const item of items) byContentId.set(getContentId(item), item);
    chapterMapCache.set(chapter, Promise.resolve(byContentId));
  }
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
