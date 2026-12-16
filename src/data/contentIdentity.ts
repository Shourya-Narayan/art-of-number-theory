export type ContentId = `${number}/${string}`;

export interface ContentIdentityRef {
  readonly chapter: number;
  readonly id: string;
}

export interface ContentAliasRef extends ContentIdentityRef {
  readonly liveModuleId?: string;
}

export interface ParsedContentId {
  readonly chapter: number;
  readonly localId: string;
  readonly contentId: ContentId;
}

export type LegacyRefResolutionKind =
  | 'qualified-canonical'
  | 'qualified-alias'
  | 'same-chapter-canonical'
  | 'same-chapter-alias'
  | 'bare-global-canonical'
  | 'bare-global-alias';

export type LegacyRefUnresolvedReason =
  | 'empty'
  | 'invalid-chapter'
  | 'malformed'
  | 'wrong-chapter'
  | 'not-found';

export type LegacyRefResolution<Item extends ContentAliasRef = ContentAliasRef> =
  | {
      readonly status: 'resolved';
      readonly item: Item;
      readonly index: number;
      readonly contentId: ContentId;
      readonly bare: boolean;
      readonly resolutionKind: LegacyRefResolutionKind;
    }
  | {
      readonly status: 'ambiguous';
      readonly candidates: Item[];
      readonly candidateIds: ContentId[];
    }
  | {
      readonly status: 'unresolved';
      readonly reason: LegacyRefUnresolvedReason;
      readonly targetChapter?: number;
      readonly existingCandidates?: Item[];
      readonly existingIds?: ContentId[];
    };

export interface ContentIdentityIndex<Item extends ContentAliasRef = ContentAliasRef> {
  readonly items: readonly Item[];
  readonly byContentId: ReadonlyMap<ContentId, number>;
  readonly byChapterAlias: ReadonlyMap<ContentId, readonly number[]>;
  readonly byGlobalLocalId: ReadonlyMap<string, readonly number[]>;
  readonly byGlobalAlias: ReadonlyMap<string, readonly number[]>;
}

export const MIN_CHAPTER = 1;
export const MAX_CHAPTER = 12;
export const LOCAL_ID_PATTERN = /^[a-z0-9.-]+$/i;

const CANONICAL_CONTENT_ID_PATTERN = /^(\d{1,2})\/([a-z0-9.-]+)$/i;
const QUALIFIED_LEGACY_REF_PATTERN = /^(?:ch)?(\d{1,2})\/([a-z0-9.-]+)$/i;

export function isValidChapterNumber(chapter: number): boolean {
  return Number.isInteger(chapter) && chapter >= MIN_CHAPTER && chapter <= MAX_CHAPTER;
}

export function isValidLocalId(localId: string): boolean {
  return (
    typeof localId === 'string' &&
    localId.length > 0 &&
    localId.trim() === localId &&
    LOCAL_ID_PATTERN.test(localId)
  );
}

export function normalizeLocalId(localId: string): string {
  return typeof localId === 'string' ? localId.trim().toLowerCase() : '';
}

export function toContentId(chapter: number, localId: string): ContentId {
  return `${chapter}/${normalizeLocalId(localId)}` as ContentId;
}

export function getContentId(item: ContentIdentityRef): ContentId {
  return toContentId(item.chapter, item.id);
}

export function parseContentId(raw: string): ParsedContentId | null {
  if (typeof raw !== 'string') return null;
  const match = CANONICAL_CONTENT_ID_PATTERN.exec(raw);
  if (!match) return null;
  const chapter = Number.parseInt(match[1], 10);
  if (!isValidChapterNumber(chapter) || String(chapter) !== match[1]) return null;
  const localId = match[2].toLowerCase();
  return {
    chapter,
    localId,
    contentId: `${chapter}/${localId}` as ContentId,
  };
}

export function normalizeContentId(raw: string): ContentId | null {
  if (typeof raw !== 'string') return null;
  const parsed = parseContentId(raw.trim());
  return parsed ? parsed.contentId : null;
}

export function compareContentIds(left: string, right: string): number {
  const leftSlash = left.indexOf('/');
  const rightSlash = right.indexOf('/');
  const leftRawCh = leftSlash > 0 ? Number(left.slice(0, leftSlash)) : Number.NaN;
  const rightRawCh = rightSlash > 0 ? Number(right.slice(0, rightSlash)) : Number.NaN;
  const leftChapter = Number.isFinite(leftRawCh) ? leftRawCh : 0;
  const rightChapter = Number.isFinite(rightRawCh) ? rightRawCh : 0;
  if (leftChapter !== rightChapter) return leftChapter - rightChapter;
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}

function appendIndex<Key>(map: Map<Key, number[]>, key: Key, itemIndex: number): void {
  const existing = map.get(key);
  if (existing) {
    existing.push(itemIndex);
  } else {
    map.set(key, [itemIndex]);
  }
}

export function buildContentIdentityIndex<Item extends ContentAliasRef>(
  items: readonly Item[]
): ContentIdentityIndex<Item> {
  const byContentId = new Map<ContentId, number>();
  const byChapterAlias = new Map<ContentId, number[]>();
  const byGlobalLocalId = new Map<string, number[]>();
  const byGlobalAlias = new Map<string, number[]>();

  for (let itemIndex = 0; itemIndex < items.length; itemIndex++) {
    const item = items[itemIndex];
    const localLower = normalizeLocalId(item.id);
    if (!localLower) continue;
    const contentId = `${item.chapter}/${localLower}` as ContentId;

    if (!byContentId.has(contentId)) {
      byContentId.set(contentId, itemIndex);
    }
    appendIndex(byGlobalLocalId, localLower, itemIndex);

    if (item.liveModuleId && isValidLocalId(item.liveModuleId)) {
      const aliasLower = normalizeLocalId(item.liveModuleId);
      const chapterAliasId = `${item.chapter}/${aliasLower}` as ContentId;
      appendIndex(byChapterAlias, chapterAliasId, itemIndex);
      appendIndex(byGlobalAlias, aliasLower, itemIndex);
    }
  }

  return {
    items,
    byContentId,
    byChapterAlias,
    byGlobalLocalId,
    byGlobalAlias,
  };
}

export function findExactContentIndex<Item extends ContentAliasRef>(
  index: ContentIdentityIndex<Item>,
  chapter: number,
  localId: string
): number {
  if (!isValidChapterNumber(chapter) || !isValidLocalId(localId)) return -1;
  const foundIndex = index.byContentId.get(toContentId(chapter, localId));
  return foundIndex !== undefined ? foundIndex : -1;
}

export function findExactContentItem<Item extends ContentAliasRef>(
  index: ContentIdentityIndex<Item>,
  chapter: number,
  localId: string
): Item | null {
  const foundIndex = findExactContentIndex(index, chapter, localId);
  return foundIndex >= 0 ? index.items[foundIndex] : null;
}

export function findContentItemByContentId<Item extends ContentAliasRef>(
  index: ContentIdentityIndex<Item>,
  rawContentId: string
): Item | null {
  const parsed = parseContentId(rawContentId);
  if (!parsed) return null;
  const foundIndex = index.byContentId.get(parsed.contentId);
  return foundIndex !== undefined ? index.items[foundIndex] : null;
}

function collectSortedCandidates<Item extends ContentAliasRef>(
  index: ContentIdentityIndex<Item>,
  indices: readonly number[]
): { candidates: Item[]; candidateIds: ContentId[] } {
  const seen = new Set<number>();
  const pairs: Array<{ item: Item; contentId: ContentId }> = [];
  for (let pos = 0; pos < indices.length; pos++) {
    const itemIndex = indices[pos];
    if (seen.has(itemIndex)) continue;
    seen.add(itemIndex);
    const item = index.items[itemIndex];
    pairs.push({ item, contentId: getContentId(item) });
  }
  pairs.sort((left, right) => compareContentIds(left.contentId, right.contentId));
  return {
    candidates: pairs.map((entry) => entry.item),
    candidateIds: pairs.map((entry) => entry.contentId),
  };
}

export function resolveLegacyRef<Item extends ContentAliasRef>(
  index: ContentIdentityIndex<Item>,
  rawRef: string,
  preferredChapter?: number
): LegacyRefResolution<Item> {
  const trimmed = rawRef.trim();
  if (!trimmed) {
    return { status: 'unresolved', reason: 'empty' };
  }

  const normalized = trimmed.toLowerCase();
  if (normalized.includes('/')) {
    const qualifiedMatch = QUALIFIED_LEGACY_REF_PATTERN.exec(normalized);
    if (!qualifiedMatch) {
      return { status: 'unresolved', reason: 'malformed' };
    }
    const targetChapter = Number.parseInt(qualifiedMatch[1], 10);
    const targetLocalId = qualifiedMatch[2];
    if (!isValidChapterNumber(targetChapter)) {
      return { status: 'unresolved', reason: 'invalid-chapter', targetChapter };
    }

    const targetContentId = `${targetChapter}/${targetLocalId}` as ContentId;
    const exactIndex = index.byContentId.get(targetContentId);
    if (exactIndex !== undefined) {
      return {
        status: 'resolved',
        item: index.items[exactIndex],
        index: exactIndex,
        contentId: targetContentId,
        bare: false,
        resolutionKind: 'qualified-canonical',
      };
    }

    const chapterAliasHits = index.byChapterAlias.get(targetContentId);
    if (chapterAliasHits && chapterAliasHits.length === 1) {
      const aliasIndex = chapterAliasHits[0];
      const aliasItem = index.items[aliasIndex];
      return {
        status: 'resolved',
        item: aliasItem,
        index: aliasIndex,
        contentId: getContentId(aliasItem),
        bare: false,
        resolutionKind: 'qualified-alias',
      };
    }
    if (chapterAliasHits && chapterAliasHits.length > 1) {
      const sorted = collectSortedCandidates(index, chapterAliasHits);
      return {
        status: 'ambiguous',
        candidates: sorted.candidates,
        candidateIds: sorted.candidateIds,
      };
    }

    const globalIdHits = index.byGlobalLocalId.get(targetLocalId) ?? [];
    const globalAliasHits = index.byGlobalAlias.get(targetLocalId) ?? [];
    if (globalIdHits.length > 0 || globalAliasHits.length > 0) {
      const sorted = collectSortedCandidates(index, [...globalIdHits, ...globalAliasHits]);
      return {
        status: 'unresolved',
        reason: 'wrong-chapter',
        targetChapter,
        existingCandidates: sorted.candidates,
        existingIds: sorted.candidateIds,
      };
    }

    return { status: 'unresolved', reason: 'not-found', targetChapter };
  }

  if (!LOCAL_ID_PATTERN.test(normalized)) {
    return { status: 'unresolved', reason: 'malformed' };
  }

  if (preferredChapter !== undefined && isValidChapterNumber(preferredChapter)) {
    const sameChapterId = `${preferredChapter}/${normalized}` as ContentId;
    const sameChapterIndex = index.byContentId.get(sameChapterId);
    if (sameChapterIndex !== undefined) {
      return {
        status: 'resolved',
        item: index.items[sameChapterIndex],
        index: sameChapterIndex,
        contentId: sameChapterId,
        bare: true,
        resolutionKind: 'same-chapter-canonical',
      };
    }

    const sameAliasHits = index.byChapterAlias.get(sameChapterId);
    if (sameAliasHits && sameAliasHits.length === 1) {
      const aliasIndex = sameAliasHits[0];
      const aliasItem = index.items[aliasIndex];
      return {
        status: 'resolved',
        item: aliasItem,
        index: aliasIndex,
        contentId: getContentId(aliasItem),
        bare: true,
        resolutionKind: 'same-chapter-alias',
      };
    }
    if (sameAliasHits && sameAliasHits.length > 1) {
      const sorted = collectSortedCandidates(index, sameAliasHits);
      return {
        status: 'ambiguous',
        candidates: sorted.candidates,
        candidateIds: sorted.candidateIds,
      };
    }
  }

  const globalIdHits = index.byGlobalLocalId.get(normalized);
  if (globalIdHits && globalIdHits.length === 1) {
    const hitIndex = globalIdHits[0];
    const hitItem = index.items[hitIndex];
    return {
      status: 'resolved',
      item: hitItem,
      index: hitIndex,
      contentId: getContentId(hitItem),
      bare: true,
      resolutionKind: 'bare-global-canonical',
    };
  }
  if (globalIdHits && globalIdHits.length > 1) {
    const sorted = collectSortedCandidates(index, globalIdHits);
    return {
      status: 'ambiguous',
      candidates: sorted.candidates,
      candidateIds: sorted.candidateIds,
    };
  }

  const globalAliasHits = index.byGlobalAlias.get(normalized);
  if (globalAliasHits && globalAliasHits.length === 1) {
    const aliasIndex = globalAliasHits[0];
    const aliasItem = index.items[aliasIndex];
    return {
      status: 'resolved',
      item: aliasItem,
      index: aliasIndex,
      contentId: getContentId(aliasItem),
      bare: true,
      resolutionKind: 'bare-global-alias',
    };
  }
  if (globalAliasHits && globalAliasHits.length > 1) {
    const sorted = collectSortedCandidates(index, globalAliasHits);
    return {
      status: 'ambiguous',
      candidates: sorted.candidates,
      candidateIds: sorted.candidateIds,
    };
  }

  return { status: 'unresolved', reason: 'not-found' };
}

export function resolveLegacyRefIndex<Item extends ContentAliasRef>(
  index: ContentIdentityIndex<Item>,
  rawRef: string,
  preferredChapter?: number
): number {
  const match = resolveLegacyRef(index, rawRef, preferredChapter);
  return match.status === 'resolved' ? match.index : -1;
}
