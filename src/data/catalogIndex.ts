import { atlasEntries } from './atlasEntries';
import {
  buildContentIdentityIndex,
  findContentItemByContentId,
  findExactContentItem,
  getContentId,
  isValidChapterNumber,
  normalizeLocalId,
  resolveLegacyRef,
  resolveLegacyRefIndex,
  toContentId,
  type ContentId,
  type LegacyRefResolution,
} from './contentIdentity';
import type { ChapterMeta, ProofSummary } from './types';

export const CHAPTER_METAS: ChapterMeta[] = [
  { number: 1, part: 'Part I · Foundations', title: 'Divisibility & Euclid', shortTitle: 'Euclid' },
  { number: 2, part: 'Part I · Foundations', title: 'Primes, FTA & Valuations', shortTitle: 'Primes' },
  { number: 3, part: 'Part I · Foundations', title: 'Bases, Digits & Repunits', shortTitle: 'Bases' },
  { number: 4, part: 'Part II · Modular Engine', title: 'Congruences & CRT', shortTitle: 'CRT' },
  { number: 5, part: 'Part II · Modular Engine', title: 'Fermat, Euler & Wilson', shortTitle: 'Wilson' },
  { number: 6, part: 'Part II · Modular Engine', title: 'Arithmetic Functions & Möbius', shortTitle: 'Möbius' },
  { number: 7, part: 'Part III · Deep Tools', title: 'Floors, Beatty & Conjugates', shortTitle: 'Floors' },
  { number: 8, part: 'Part III · Deep Tools', title: 'p-adic Valuations & LTE', shortTitle: 'LTE' },
  { number: 9, part: 'Part III · Deep Tools', title: 'Orders, Roots & QR', shortTitle: 'QR' },
  { number: 10, part: 'Part IV · Synthesis', title: 'Integer Polynomials', shortTitle: 'Polys' },
  { number: 11, part: 'Part IV · Synthesis', title: 'Nonlinear Diophantines', shortTitle: 'Vieta' },
  { number: 12, part: 'Part IV · Synthesis', title: 'Formulas & PYQ Index', shortTitle: 'Atlas' },
];

export const ALL_PROOF_ITEMS = atlasEntries;

const itemsByChapterInit: Record<number, ProofSummary[]> = {};
for (const ch of CHAPTER_METAS) {
  itemsByChapterInit[ch.number] = [];
}
const liveProofItemsInit: ProofSummary[] = [];
const FIRST_LIVE_BY_CHAPTER = new Map<number, ProofSummary>();
export const CATALOG_INDEX_BY_CONTENT_ID = new Map<ContentId, number>();

for (let i = 0; i < atlasEntries.length; i++) {
  const item = atlasEntries[i];
  const bucket = itemsByChapterInit[item.chapter];
  if (bucket) bucket.push(item);
  if (item.mode === 'live') {
    liveProofItemsInit.push(item);
    if (!FIRST_LIVE_BY_CHAPTER.has(item.chapter)) {
      FIRST_LIVE_BY_CHAPTER.set(item.chapter, item);
    }
  }
  CATALOG_INDEX_BY_CONTENT_ID.set(getContentId(item), i);
}

export const ITEMS_BY_CHAPTER: Record<number, ProofSummary[]> = itemsByChapterInit;
export const LIVE_PROOF_ITEMS: ProofSummary[] = liveProofItemsInit;
export const CATALOG_IDENTITY_INDEX = buildContentIdentityIndex(atlasEntries);

export function findExactProofItem(chapter: number, id: string): ProofSummary | null {
  return findExactContentItem(CATALOG_IDENTITY_INDEX, chapter, id);
}

export function findProofItemByContentId(contentId: string): ProofSummary | null {
  return findContentItemByContentId(CATALOG_IDENTITY_INDEX, contentId);
}

export function resolveLegacyProofRef(
  rawRef: string,
  preferredChapter?: number
): LegacyRefResolution<ProofSummary> {
  return resolveLegacyRef(CATALOG_IDENTITY_INDEX, rawRef, preferredChapter);
}

/** Redirects explicitly retired legacy IDs to the canonical item that superseded them. */
const RETIRED_CONTENT_REDIRECTS: Readonly<Record<string, ContentId>> = {
  '1/def-1.4': '1/bridge-1.0',
};

/**
 * Resolves any `#chN/id` deep link in O(1), supporting BOTH canonical ProofSummary IDs
 * (e.g., `thm-1.10`, `we-1.26`, `l2.9`), retired-ID redirects, AND legacy v1 LIVE module IDs (`euclid-tiling`, `frobenius-lanes`, `vieta-jumping`).
 */
export function resolveProofItem(chapter: number, id: string): ProofSummary | null {
  const exact = findExactContentItem(CATALOG_IDENTITY_INDEX, chapter, id);
  if (exact) return exact;

  const normalized = normalizeLocalId(id);
  if (isValidChapterNumber(chapter) && normalized) {
    const cid = toContentId(chapter, normalized);
    const redirected = RETIRED_CONTENT_REDIRECTS[cid];
    if (redirected) {
      const target = findContentItemByContentId(CATALOG_IDENTITY_INDEX, redirected);
      if (target) return target;
    }
    const chapterAliasHits = CATALOG_IDENTITY_INDEX.byChapterAlias.get(cid);
    if (chapterAliasHits && chapterAliasHits.length > 0) {
      return atlasEntries[chapterAliasHits[0]];
    }
  }

  const globalMatchIndex =
    CATALOG_IDENTITY_INDEX.byGlobalLocalId.get(normalized)?.[0] ??
    CATALOG_IDENTITY_INDEX.byGlobalAlias.get(normalized)?.[0];
  if (globalMatchIndex !== undefined) return atlasEntries[globalMatchIndex];

  return FIRST_LIVE_BY_CHAPTER.get(chapter) || ITEMS_BY_CHAPTER[chapter]?.[0] || null;
}

export function findProofItemById(id: string, preferredChapter?: number): ProofSummary | null {
  const resolvedIndex = resolveLegacyRefIndex(CATALOG_IDENTITY_INDEX, id, preferredChapter);
  return resolvedIndex >= 0 ? atlasEntries[resolvedIndex] : null;
}

export function isCommandCenterItem(item: ProofSummary): boolean {
  return (
    item.chapter === 12 &&
    (item.id === 'exam-playbook' ||
      item.id === 'isi-pyq-index' ||
      item.id === 'cmi-pyq-index' ||
      item.id === 'study-roadmap')
  );
}

/** Default initial item on fresh launch: Ch.1 Flagship LIVE Euclidean Tiling (Thm 1.10) */
export const DEFAULT_INITIAL_ITEM: ProofSummary =
  findExactProofItem(1, 'thm-1.10') || LIVE_PROOF_ITEMS[0];
