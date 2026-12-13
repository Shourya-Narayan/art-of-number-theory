import { atlasEntries } from './atlasEntries';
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
export const ITEMS_BY_CHAPTER: Record<number, ProofSummary[]> = Object.fromEntries(
  CHAPTER_METAS.map((ch) => [ch.number, atlasEntries.filter((item) => item.chapter === ch.number)])
);
export const LIVE_PROOF_ITEMS = atlasEntries.filter((item) => item.mode === 'live');

// Precomputed O(1) lookup tables (eliminates repeated 531-item scans during graph & hash resolution)
const BY_CHAPTER_ID = new Map<string, ProofSummary>();
const BY_CHAPTER_LIVE_ID = new Map<string, ProofSummary>();
const BY_GLOBAL_ID = new Map<string, ProofSummary>();
const BY_GLOBAL_LIVE_ID = new Map<string, ProofSummary>();
const FIRST_LIVE_BY_CHAPTER = new Map<number, ProofSummary>();

for (const item of atlasEntries) {
  const idLower = item.id.toLowerCase();
  const chKey = `${item.chapter}/${idLower}`;
  if (!BY_CHAPTER_ID.has(chKey)) BY_CHAPTER_ID.set(chKey, item);
  if (!BY_GLOBAL_ID.has(idLower)) BY_GLOBAL_ID.set(idLower, item);

  if (item.liveModuleId) {
    const liveLower = item.liveModuleId.toLowerCase();
    const chLiveKey = `${item.chapter}/${liveLower}`;
    if (!BY_CHAPTER_LIVE_ID.has(chLiveKey)) BY_CHAPTER_LIVE_ID.set(chLiveKey, item);
    if (!BY_GLOBAL_LIVE_ID.has(liveLower)) BY_GLOBAL_LIVE_ID.set(liveLower, item);
  }

  if (item.mode === 'live' && !FIRST_LIVE_BY_CHAPTER.has(item.chapter)) {
    FIRST_LIVE_BY_CHAPTER.set(item.chapter, item);
  }
}

/**
 * Resolves any `#chN/id` deep link in O(1), supporting BOTH canonical ProofSummary IDs
 * (e.g., `thm-1.10`, `we-1.26`, `l2.9`) AND legacy v1 LIVE module IDs (`euclid-tiling`, `frobenius-lanes`, `vieta-jumping`).
 */
export function resolveProofItem(chapter: number, id: string): ProofSummary | null {
  const norm = id.toLowerCase();
  const chKey = `${chapter}/${norm}`;

  // 1. Exact ID match in target chapter
  const exact = BY_CHAPTER_ID.get(chKey);
  if (exact) return exact;

  // 2. Legacy liveModuleId match in target chapter (e.g. #ch1/euclid-tiling -> thm-1.10)
  const legacyCh = BY_CHAPTER_LIVE_ID.get(chKey);
  if (legacyCh) return legacyCh;

  // 3. Global ID or liveModuleId match across all chapters
  const globalMatch = BY_GLOBAL_ID.get(norm) ?? BY_GLOBAL_LIVE_ID.get(norm);
  if (globalMatch) return globalMatch;

  // 4. Fallback to first LIVE item in requested chapter, or first item in chapter
  return FIRST_LIVE_BY_CHAPTER.get(chapter) || ITEMS_BY_CHAPTER[chapter]?.[0] || null;
}

/** O(1) lookup by ID across all chapters (supports optional `chN/id` prefix and preferredChapter) */
export function findProofItemById(id: string, preferredChapter?: number): ProofSummary | null {
  const norm = id.trim().toLowerCase();
  const qualified = /^ch(\d{1,2})\/([a-z0-9.-]+)$/i.exec(norm);
  if (qualified) {
    const ch = Number.parseInt(qualified[1], 10);
    const targetId = qualified[2].toLowerCase();
    const chKey = `${ch}/${targetId}`;
    return BY_CHAPTER_ID.get(chKey) ?? BY_CHAPTER_LIVE_ID.get(chKey) ?? null;
  }
  if (preferredChapter !== undefined) {
    const chKey = `${preferredChapter}/${norm}`;
    const sameCh = BY_CHAPTER_ID.get(chKey) ?? BY_CHAPTER_LIVE_ID.get(chKey);
    if (sameCh) return sameCh;
  }
  return BY_GLOBAL_ID.get(norm) ?? BY_GLOBAL_LIVE_ID.get(norm) ?? null;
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
  resolveProofItem(1, 'thm-1.10') || LIVE_PROOF_ITEMS[0];
