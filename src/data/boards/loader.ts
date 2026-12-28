import type { ContentId } from '../contentIdentity';
import type { ConceptBoardSpec } from './types';

type ChapterBoardMap = Partial<Record<ContentId, ConceptBoardSpec>>;

const chapterBoardLoaders: Record<number, () => Promise<ChapterBoardMap>> = {
  1: () => import('./ch01Boards').then((m) => m.CH01_CONCEPT_BOARDS),
  2: () => import('./ch02Boards').then((m) => m.CH02_CONCEPT_BOARDS),
  3: () => import('./ch03Boards').then((m) => m.CH03_CONCEPT_BOARDS),
  4: () => import('./ch04Boards').then((m) => m.CH04_CONCEPT_BOARDS),
  5: () => import('./ch05Boards').then((m) => m.CH05_CONCEPT_BOARDS),
  6: () => import('./ch06Boards').then((m) => m.CH06_CONCEPT_BOARDS),
  7: () => import('./ch07Boards').then((m) => m.CH07_CONCEPT_BOARDS),
  8: () => import('./ch08Boards').then((m) => m.CH08_CONCEPT_BOARDS),
  9: () => import('./ch09Boards').then((m) => m.CH09_CONCEPT_BOARDS),
  10: () => import('./ch10Boards').then((m) => m.CH10_CONCEPT_BOARDS),
  11: () => import('./ch11Boards').then((m) => m.CH11_CONCEPT_BOARDS),
};

const EMPTY_BOARDS: ChapterBoardMap = {};
const chapterBoardsCache = new Map<number, Promise<ChapterBoardMap>>();
const loadedBoardsByContentId = new Map<ContentId, ConceptBoardSpec>();

/**
 * Loads a single chapter's Concept Whiteboard specs on demand and populates
 * the synchronous cache read by AlgebraicWhiteboard. Rejected loads are
 * evicted so offline retries recover cleanly.
 */
export function loadChapterConceptBoards(chapter: number): Promise<ChapterBoardMap> {
  const loader = chapterBoardLoaders[chapter];
  if (!loader) return Promise.resolve(EMPTY_BOARDS);
  const existing = chapterBoardsCache.get(chapter);
  if (existing) return existing;
  const promise = loader()
    .then((boards) => {
      for (const [cid, spec] of Object.entries(boards)) {
        if (spec) {
          loadedBoardsByContentId.set(cid as ContentId, spec);
        }
      }
      return boards;
    })
    .catch((err) => {
      if (chapterBoardsCache.get(chapter) === promise) {
        chapterBoardsCache.delete(chapter);
      }
      throw err;
    });
  chapterBoardsCache.set(chapter, promise);
  return promise;
}

export function getLoadedConceptBoardSpec(contentId: ContentId): ConceptBoardSpec | null {
  return loadedBoardsByContentId.get(contentId) ?? null;
}
