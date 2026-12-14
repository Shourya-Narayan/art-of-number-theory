import { getContentId, normalizeLocalId, parseContentId, type ContentId } from '../../data/contentIdentity';
import type { AtlasFilterTag, LiveViewMode, ProofSummary } from '../../data/types';

// ---------- Deep Link Hash Parsing & Formatting ----------

export interface ParsedHash {
  chapter: number;
  id: string;
  step?: number;
  view?: LiveViewMode;
  solution?: number;
}

export function parseHash(hash: string): ParsedHash | null {
  const cleaned = (hash || '').replace(/^#/, '').trim();
  const [route, params] = cleaned.split('?', 2);
  const match = /^ch(\d{1,2})\/([a-z0-9.-]+)(?:@(\d+))?$/i.exec(route);
  if (!match) return null;
  const chapter = parseInt(match[1], 10);
  const id = match[2].toLowerCase();
  const step = match[3] !== undefined ? parseInt(match[3], 10) : undefined;
  if (!Number.isFinite(chapter) || chapter < 1 || chapter > 12) return null;
  const parsed: ParsedHash = { chapter, id, step };
  const query = new URLSearchParams(params);
  const view = query.get('view');
  if (view === 'visual' || view === 'algebraic' || view === 'split') parsed.view = view;
  const solution = Number(query.get('solution'));
  if (Number.isSafeInteger(solution) && solution > 0) parsed.solution = solution;
  return parsed;
}

export function formatHash(chapter: number, id: string, step?: number, view?: LiveViewMode, solution = 0): string {
  const base = `#ch${chapter}/${id}`;
  const offset = step && Number.isFinite(step) && step > 0 ? `@${Math.floor(step)}` : '';
  const params = new URLSearchParams();
  if (view && view !== 'visual') params.set('view', view);
  if (solution > 0) params.set('solution', String(solution));
  return base + offset + (params.size ? `?${params}` : '');
}

// ---------- Cross-Chapter Search Matcher (Inverted Vocabulary + Trigram Index) ----------

const FILTER_BIT: Record<AtlasFilterTag, number> = {
  All: 0,
  LIVE: 1 << 0,
  Bridge: 1 << 1,
  Algebraic: 1 << 2,
  Thm: 1 << 3,
  Ex: 1 << 4,
  L1: 1 << 5,
  L2: 1 << 6,
  L3: 1 << 7,
  PYQ: 1 << 8,
  '★': 1 << 9,
};

function computeItemFilterMask(item: ProofSummary): number {
  let mask = 0;
  if (item.mode === 'live') mask |= FILTER_BIT.LIVE;
  if (item.kind === 'Bridge') mask |= FILTER_BIT.Bridge;
  if (item.mode === 'algebraic') mask |= FILTER_BIT.Algebraic;
  if (
    item.kind !== 'Bridge' &&
    (item.kind === 'Def' || item.kind === 'Thm' || item.kind === 'Lem' || item.stage === 'Thm')
  ) {
    mask |= FILTER_BIT.Thm;
  }
  if (item.kind === 'WE' || item.stage === 'Ex') mask |= FILTER_BIT.Ex;
  if (item.kind === 'L1' || item.stage === 'L1') mask |= FILTER_BIT.L1;
  if (item.kind === 'L2' || item.stage === 'L2') mask |= FILTER_BIT.L2;
  if (item.kind === 'L3' || item.stage === 'L3') mask |= FILTER_BIT.L3;
  if (item.isPyq) mask |= FILTER_BIT.PYQ;
  if (item.priority === 'essential' || item.priority === 'both') mask |= FILTER_BIT['★'];
  return mask;
}

const META_HAYSTACK_CACHE = new WeakMap<ProofSummary, string>();
const ITEM_KEY_CACHE = new WeakMap<ProofSummary, ContentId>();

function getItemKey(item: ProofSummary): ContentId {
  let cachedKey = ITEM_KEY_CACHE.get(item);
  if (cachedKey === undefined) {
    cachedKey = getContentId(item);
    ITEM_KEY_CACHE.set(item, cachedKey);
  }
  return cachedKey;
}

function getMetaHaystack(item: ProofSummary): string {
  let cached = META_HAYSTACK_CACHE.get(item);
  if (cached === undefined) {
    cached = [
      `ch${item.chapter}`,
      `ch ${item.chapter}`,
      `ch. ${item.chapter}`,
      item.id,
      item.liveModuleId || '',
      item.badge,
      item.title,
      item.kind,
      item.stage,
      item.mode === 'live' ? 'live visual' : 'algebraic',
      item.kind === 'Bridge' ? 'bridge foundation beginner newbie intuition' : '',
      item.source || '',
      item.isPyq ? 'pyq isi cmi' : '',
      item.priority === 'essential' || item.priority === 'both' ? 'essential star' : '',
    ]
      .join(' ')
      .toLowerCase();
    META_HAYSTACK_CACHE.set(item, cached);
  }
  return cached;
}

interface SearchIndex {
  len: number;
  masks: Uint16Array;
  haystacks: string[];
  vocab: string[];
  postings: Int32Array[];
  bigramToVocab: Map<string, number[]>;
  trigramToVocab: Map<string, number[]>;
  tokenCache: Map<string, Int32Array>;
  stampBuf: Uint32Array;
  stamp: number;
}

const INDEX_CACHE = new WeakMap<ProofSummary[], WeakMap<Record<string, string>, SearchIndex>>();
const PURE_ALNUM_RE = /^[a-z0-9]+$/;
const WORD_RE = /[a-z0-9]+/g;

function buildSearchIndex(items: ProofSummary[], searchText: Record<string, string>): SearchIndex {
  const n = items.length;
  const masks = new Uint16Array(n);
  const haystacks = new Array<string>(n);
  const wordToItems = new Map<string, number[]>();

  for (let i = 0; i < n; i++) {
    const item = items[i];
    masks[i] = computeItemFilterMask(item);
    const meta = getMetaHaystack(item);
    const rawBody = searchText[getItemKey(item)];
    const hay = rawBody ? `${meta} ${rawBody.toLowerCase()}` : meta;
    haystacks[i] = hay;

    WORD_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = WORD_RE.exec(hay)) !== null) {
      const w = m[0];
      let list = wordToItems.get(w);
      if (!list) {
        list = [i];
        wordToItems.set(w, list);
      } else if (list[list.length - 1] !== i) {
        list.push(i);
      }
    }
  }

  const vocabCount = wordToItems.size;
  const vocab = new Array<string>(vocabCount);
  const postings = new Array<Int32Array>(vocabCount);
  const bigramToVocab = new Map<string, number[]>();
  const trigramToVocab = new Map<string, number[]>();

  let wIdx = 0;
  for (const [word, itemList] of wordToItems) {
    vocab[wIdx] = word;
    postings[wIdx] = Int32Array.from(itemList);
    const wLen = word.length;
    if (wLen >= 2) {
      for (let j = 0; j <= wLen - 2; j++) {
        const bi = word.slice(j, j + 2);
        let bList = bigramToVocab.get(bi);
        if (!bList) {
          bList = [wIdx];
          bigramToVocab.set(bi, bList);
        } else if (bList[bList.length - 1] !== wIdx) {
          bList.push(wIdx);
        }
      }
    }
    if (wLen >= 3) {
      for (let j = 0; j <= wLen - 3; j++) {
        const tri = word.slice(j, j + 3);
        let vList = trigramToVocab.get(tri);
        if (!vList) {
          vList = [wIdx];
          trigramToVocab.set(tri, vList);
        } else if (vList[vList.length - 1] !== wIdx) {
          vList.push(wIdx);
        }
      }
    }
    wIdx++;
  }

  return {
    len: n,
    masks,
    haystacks,
    vocab,
    postings,
    bigramToVocab,
    trigramToVocab,
    tokenCache: new Map<string, Int32Array>(),
    stampBuf: new Uint32Array(n),
    stamp: 0,
  };
}

function getSearchIndex(items: ProofSummary[], searchText: Record<string, string>): SearchIndex {
  let byCorpus = INDEX_CACHE.get(items);
  if (!byCorpus) {
    byCorpus = new WeakMap<Record<string, string>, SearchIndex>();
    INDEX_CACHE.set(items, byCorpus);
  }
  let idx = byCorpus.get(searchText);
  if (!idx || idx.len !== items.length) {
    idx = buildSearchIndex(items, searchText);
    byCorpus.set(searchText, idx);
  }
  return idx;
}

const EMPTY_INT32 = new Int32Array(0);

/**
 * Resolves the exact sorted list of item indices whose haystack contains `tok`.
 * For pure alphanumeric tokens, every contiguous substring is guaranteed to lie inside
 * a maximal `[a-z0-9]+` word, making inverted vocabulary + n-gram lookup 100% exact.
 */
function lookupTokenItems(index: SearchIndex, tok: string): Int32Array {
  const cached = index.tokenCache.get(tok);
  if (cached !== undefined) return cached;

  let result: Int32Array;
  if (PURE_ALNUM_RE.test(tok)) {
    const { vocab, postings, bigramToVocab, trigramToVocab, stampBuf } = index;
    let candidateVocab: number[] | null = null;

    if (tok.length >= 3) {
      // Pick the rarest 3-gram in the token to minimize vocabulary scan
      let bestList: number[] | undefined;
      for (let j = 0; j <= tok.length - 3; j++) {
        const list = trigramToVocab.get(tok.slice(j, j + 3));
        if (!list) {
          index.tokenCache.set(tok, EMPTY_INT32);
          return EMPTY_INT32;
        }
        if (!bestList || list.length < bestList.length) {
          bestList = list;
          if (bestList.length === 1) break;
        }
      }
      candidateVocab = bestList ?? null;
    } else if (tok.length === 2) {
      const list = bigramToVocab.get(tok);
      if (!list) {
        index.tokenCache.set(tok, EMPTY_INT32);
        return EMPTY_INT32;
      }
      candidateVocab = list;
    }

    const stamp = ++index.stamp;
    const matchedItems: number[] = [];

    if (candidateVocab !== null) {
      for (let i = 0; i < candidateVocab.length; i++) {
        const wordIdx: number = candidateVocab[i];
        if (tok.length > 2 && !vocab[wordIdx].includes(tok)) continue;
        const postList: Int32Array = postings[wordIdx];
        for (let k = 0; k < postList.length; k++) {
          const itemIdx = postList[k];
          if (stampBuf[itemIdx] !== stamp) {
            stampBuf[itemIdx] = stamp;
            matchedItems.push(itemIdx);
          }
        }
      }
    } else {
      for (let wordIdx = 0; wordIdx < vocab.length; wordIdx++) {
        if (!vocab[wordIdx].includes(tok)) continue;
        const postList: Int32Array = postings[wordIdx];
        for (let k = 0; k < postList.length; k++) {
          const itemIdx = postList[k];
          if (stampBuf[itemIdx] !== stamp) {
            stampBuf[itemIdx] = stamp;
            matchedItems.push(itemIdx);
          }
        }
      }
    }

    if (matchedItems.length > 1) matchedItems.sort((a, b) => a - b);
    result = matchedItems.length > 0 ? Int32Array.from(matchedItems) : EMPTY_INT32;
  } else {
    // Punctuated or symbol query (e.g., "1.10", "a/b"): scan pre-joined flat haystacks
    const { haystacks } = index;
    const matchedItems: number[] = [];
    for (let i = 0; i < haystacks.length; i++) {
      if (haystacks[i].includes(tok)) matchedItems.push(i);
    }
    result = matchedItems.length > 0 ? Int32Array.from(matchedItems) : EMPTY_INT32;
  }

  if (index.tokenCache.size >= 512) {
    index.tokenCache.clear();
  }
  index.tokenCache.set(tok, result);
  return result;
}

/** Upgraded cross-chapter search & 10-tag filter over ProofItemData */
export function filterProofItems<T extends ProofSummary>(
  items: T[],
  query: string,
  filter: AtlasFilterTag,
  searchText: Record<string, string>
): T[] {
  const trimmed = query.trim();
  const reqBit = FILTER_BIT[filter];

  // Fast path: filter-only without search query
  if (!trimmed) {
    if (reqBit === 0) return items.slice();
    const out: T[] = [];
    for (let i = 0; i < items.length; i++) {
      if ((computeItemFilterMask(items[i]) & reqBit) !== 0) out.push(items[i]);
    }
    return out;
  }

  if (trimmed.includes('/')) {
    const address = parseHash(trimmed);
    const contentId = address ? null : parseContentId(trimmed)?.contentId;
    if (address || contentId) {
      const matches = items.filter((item) => address
        ? item.chapter === address.chapter && (
          normalizeLocalId(item.id) === address.id ||
          (item.liveModuleId && normalizeLocalId(item.liveModuleId) === address.id)
        )
        : getItemKey(item) === contentId
      );
      if (address || matches.length) {
        return reqBit === 0 ? matches : matches.filter(item => (computeItemFilterMask(item) & reqBit) !== 0);
      }
    }
  }

  const index = getSearchIndex(items, searchText);
  const tokens = trimmed.toLowerCase().split(/\s+/);
  const tokLen = tokens.length;
  const masks = index.masks;

  if (tokLen === 1) {
    const matches = lookupTokenItems(index, tokens[0]);
    const out: T[] = [];
    for (let i = 0; i < matches.length; i++) {
      const idx = matches[i];
      if (reqBit === 0 || (masks[idx] & reqBit) !== 0) {
        out.push(items[idx]);
      }
    }
    return out;
  }

  // Multi-token query: intersect smallest posting list first using reusable stamp buffer
  const lists = new Array<Int32Array>(tokLen);
  let smallestIdx = 0;
  for (let t = 0; t < tokLen; t++) {
    const list = lookupTokenItems(index, tokens[t]);
    if (list.length === 0) return [];
    lists[t] = list;
    if (list.length < lists[smallestIdx].length) smallestIdx = t;
  }

  const { stampBuf } = index;
  let current = lists[smallestIdx];
  for (let t = 0; t < tokLen; t++) {
    if (t === smallestIdx) continue;
    const other = lists[t];
    const stamp = ++index.stamp;
    for (let j = 0; j < other.length; j++) {
      stampBuf[other[j]] = stamp;
    }
    const next: number[] = [];
    for (let j = 0; j < current.length; j++) {
      const idx = current[j];
      if (stampBuf[idx] === stamp) next.push(idx);
    }
    if (next.length === 0) return [];
    current = Int32Array.from(next);
  }

  const out: T[] = [];
  for (let i = 0; i < current.length; i++) {
    const idx = current[i];
    if (reqBit === 0 || (masks[idx] & reqBit) !== 0) {
      out.push(items[idx]);
    }
  }
  return out;
}
