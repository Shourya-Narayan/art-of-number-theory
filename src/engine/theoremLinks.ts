import { ALL_PROOF_ITEMS, findExactProofItem } from '../data/catalogIndex';
import { getContentId, normalizeContentId, type ContentId } from '../data/contentIdentity';
import type { ProofSummary } from '../data/types';

export type TheoremLinkSegment =
  | { type: 'text'; text: string }
  | { type: 'link'; text: string; item: ProofSummary };

export interface TheoremLinkOptions {
  currentItemKey?: string | null;
  currentChapter?: number;
}

export function getTheoremItemKey(item: Pick<ProofSummary, 'chapter' | 'id'>): ContentId {
  return getContentId(item);
}

const UNIQUE_ITEM_BY_NUMBER = new Map<string, ProofSummary | undefined>();
for (const item of ALL_PROOF_ITEMS) {
  const dottedMatch = item.id.match(/^(?:thm|lem|def|we|bridge)-(\d+\.\d+[a-z]?)$/i);
  if (!dottedMatch) continue;
  const number = dottedMatch[1].toLowerCase();
  UNIQUE_ITEM_BY_NUMBER.set(number, UNIQUE_ITEM_BY_NUMBER.has(number) ? undefined : item);
}

function getExactItem(chapter: number, id: string): ProofSummary | undefined {
  return findExactProofItem(chapter, id) ?? undefined;
}

function prefixFromWord(word: string): string {
  const c0 = word.charCodeAt(0) | 32; // fast ASCII lowercase
  if (c0 === 100) return 'def'; // 'd'
  if (c0 === 108) return 'lem'; // 'l'
  if (c0 === 119) return 'we'; // 'w'
  if (c0 === 98 || c0 === 102) return 'bridge'; // 'b' | 'f'
  return 'thm';
}

/**
 * Resolves an explicit numbered reference such as ("Theorem", "5.1") or ("Lem.", "2.6")
 * to its exact catalog ProofSummary (returns undefined if no matching item exists).
 */
export function resolveNumberedReference(
  prefixWord: string,
  numStr: string
): ProofSummary | undefined {
  const normNum = numStr.trim().toLowerCase();
  const dot = normNum.indexOf('.');
  if (dot <= 0) return undefined;
  const ch = Number(normNum.slice(0, dot));
  if (!Number.isInteger(ch) || ch < 1 || ch > 12) return undefined;

  const prefix = prefixFromWord(prefixWord);
  const direct = getExactItem(ch, `${prefix}-${normNum}`);
  if (direct) return direct;

  // Fallback if prose wrote e.g. "Theorem 2.6" for "lem-2.6"
  const uniqueItem = UNIQUE_ITEM_BY_NUMBER.get(normNum);
  return uniqueItem?.chapter === ch ? uniqueItem : undefined;
}

interface NamedTargetSpec {
  chapter: number;
  id: string;
  chapterOverrides?: Record<number, { chapter: number; id: string }>;
}

interface PhraseDef extends NamedTargetSpec {
  phrases: string[];
  caseSensitive?: boolean;
}

// Single-source declarative list compiled ONCE into a single combined regex + O(1) lookup table.
// Replaces 55 sequential regex passes per text run with a single compiled engine pass (~20x faster).
const NAMED_THEOREM_DEFS: PhraseDef[] = [
  // Ch. 1
  { phrases: ['Well-Ordering Principle'], chapter: 1, id: 'def-1.1' },
  { phrases: ['Archimedean Property'], chapter: 1, id: 'thm-1.2a' },
  { phrases: ['Method of Infinite Descent', 'Infinite Descent', 'Minimal Criminal'], chapter: 1, id: 'thm-1.2b' },
  { phrases: ['Division Algorithm'], chapter: 1, id: 'thm-1.3' },
  {
    phrases: ["Bezout's Identity", "Bezout's Theorem", "Bezout's Lemma"],
    chapter: 1,
    id: 'thm-1.7',
  },
  { phrases: ["Euclid's Lemma for Primes"], chapter: 2, id: 'lem-2.6' },
  { phrases: ["Euclid's Lemma"], chapter: 1, id: 'thm-1.8' },
  { phrases: ['Euclidean Algorithm'], chapter: 1, id: 'thm-1.10' },
  {
    phrases: [
      'Two-Coin Frobenius Theorem',
      'Chicken McNugget Theorem',
      'Frobenius Coin Theorem',
    ],
    chapter: 1,
    id: 'thm-1.13',
  },
  { phrases: ['Principal Ideal Theorem'], chapter: 1, id: 'thm-1.15' },
  { phrases: ["Lame's Theorem"], chapter: 1, id: 'thm-1.20' },

  // Ch. 2
  { phrases: ['Fundamental Theorem of Arithmetic'], chapter: 2, id: 'thm-2.7' },
  { phrases: ['FTA'], chapter: 2, id: 'thm-2.7', caseSensitive: true },
  { phrases: ["Euclid's Theorem"], chapter: 2, id: 'thm-2.9' },

  // Ch. 4
  { phrases: ['Modular Cancellation Law'], chapter: 4, id: 'thm-4.3' },
  { phrases: ['Generalized Non-Coprime CRT'], chapter: 4, id: 'thm-4.8' },
  { phrases: ['Chinese Remainder Theorem'], chapter: 4, id: 'thm-4.7' },
  { phrases: ['CRT'], chapter: 4, id: 'thm-4.7', caseSensitive: true },
  { phrases: ['Equal Sets Lemma'], chapter: 4, id: 'lem-4.9' },
  { phrases: ["Hensel's Lifting Lemma", "Hensel's Lemma"], chapter: 4, id: 'thm-4.16' },

  // Ch. 5
  { phrases: ["Fermat's Little Theorem"], chapter: 5, id: 'thm-5.1' },
  { phrases: ['FLT'], chapter: 5, id: 'thm-5.1', caseSensitive: true },
  { phrases: ["Korselt's Criterion"], chapter: 5, id: 'thm-5.3' },
  { phrases: ["Wilson's Theorem"], chapter: 5, id: 'thm-5.4' },
  { phrases: ["Gauss's Divisor Identity"], chapter: 5, id: 'thm-5.9' },
  { phrases: ["Euler's Totient Theorem", "Euler's Theorem"], chapter: 5, id: 'thm-5.10' },
  {
    phrases: ["Wolstenholme's Theorem", "Babbage's Congruence"],
    chapter: 5,
    id: 'thm-5.12',
  },
  { phrases: ["Lucas's Theorem", "Lucas' Theorem"], chapter: 5, id: 'thm-5.13' },
  { phrases: ["Carmichael's Theorem"], chapter: 5, id: 'thm-5.17' },

  // Ch. 6
  { phrases: ['Euclid-Euler Theorem'], chapter: 6, id: 'thm-6.5' },
  { phrases: ['Mobius Inversion Formula', 'Mobius Inversion'], chapter: 6, id: 'thm-6.15' },
  {
    phrases: ["Jacobi's Two-Square Counting Formula", "Jacobi's Two-Square Formula"],
    chapter: 6,
    id: 'thm-6.17',
  },

  // Ch. 7
  { phrases: ["Hermite's Identity"], chapter: 7, id: 'thm-7.5' },
  { phrases: ["Gauss's Lattice-Point Identity"], chapter: 7, id: 'thm-7.7' },
  {
    phrases: ["Dirichlet's Hyperbola Method", 'Dirichlet Hyperbola Method'],
    chapter: 7,
    id: 'thm-7.9',
  },
  { phrases: ["Beatty's Theorem"], chapter: 7, id: 'thm-7.10' },
  { phrases: ["Dirichlet's Approximation Theorem"], chapter: 7, id: 'thm-7.12' },

  // Ch. 8
  {
    phrases: ['Ultrametric Triangle Inequality', 'Strong Triangle Inequality'],
    chapter: 8,
    id: 'thm-8.3',
  },
  { phrases: ['Unique Minimum Principle'], chapter: 8, id: 'lem-8.4' },
  { phrases: ["Legendre's Formula"], chapter: 8, id: 'thm-8.5' },
  { phrases: ["Kummer's Theorem"], chapter: 8, id: 'thm-8.6' },
  { phrases: ['Lifting the Exponent Lemma', 'Lifting the Exponent'], chapter: 8, id: 'thm-8.9' },
  { phrases: ['LTE'], chapter: 8, id: 'thm-8.9', caseSensitive: true },
  { phrases: ["Zsigmondy's Theorem"], chapter: 8, id: 'thm-8.11' },
  { phrases: ["Bertrand's Postulate"], chapter: 8, id: 'thm-8.13' },

  // Ch. 9
  { phrases: ['Primitive Root Theorem'], chapter: 9, id: 'thm-9.9' },
  { phrases: ["Euler's Criterion"], chapter: 9, id: 'thm-9.12' },
  { phrases: ['Law of Quadratic Reciprocity', 'Quadratic Reciprocity'], chapter: 9, id: 'thm-9.15' },
  { phrases: ["Thue's Pigeonhole Lemma", "Thue's Lemma"], chapter: 9, id: 'lem-9.17' },
  { phrases: ["Fermat's Two-Square Theorem", 'Two-Square Theorem'], chapter: 9, id: 'thm-9.18' },

  // Ch. 10
  { phrases: ['Rational Root Theorem'], chapter: 10, id: 'thm-10.6' },
  {
    phrases: ["Lagrange's Polynomial Root Theorem", "Lagrange's Theorem"],
    chapter: 10,
    id: 'thm-10.7',
    chapterOverrides: { 9: { chapter: 9, id: 'lem-9.7' } },
  },
  {
    phrases: ['Lagrange Interpolation Formula', 'Lagrange Interpolation'],
    chapter: 10,
    id: 'thm-10.10',
  },
  { phrases: ["Polya's Characterization"], chapter: 10, id: 'thm-10.11' },
  { phrases: ["Schur's Theorem"], chapter: 10, id: 'thm-10.12' },
  {
    phrases: ["Gauss's Lemma"],
    chapter: 9,
    id: 'lem-9.13',
    chapterOverrides: { 10: { chapter: 10, id: 'lem-10.14' } },
  },
  {
    phrases: ["Eisenstein's Irreducibility Criterion", "Eisenstein's Criterion"],
    chapter: 10,
    id: 'thm-10.15',
  },

  // Ch. 11
  { phrases: ["Fermat's Last Theorem"], chapter: 11, id: 'thm-11.9' },
  { phrases: ['Vieta Jumping'], chapter: 11, id: 'thm-11.11' },
  {
    phrases: ["Negative Pell's Equation", 'Negative Pell Equation'],
    chapter: 11,
    id: 'thm-11.15',
  },
  { phrases: ["Pell's Equation"], chapter: 11, id: 'def-11.12' },
  { phrases: ["Lagrange's Four-Square Theorem"], chapter: 11, id: 'thm-11.17' },
];

function normalizeNamedKey(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/é/g, 'e')
    .replace(/[öó]/g, 'o')
    .replace(/–/g, '-');
}

function phraseToRegexSource(phrase: string): string {
  // Expand ASCII canonical characters to match typographic apostrophes, accents, and en-dashes
  let out = '';
  for (let i = 0; i < phrase.length; i++) {
    const ch = phrase[i];
    if (ch === "'") {
      out += "['’]";
    } else if (ch === '-') {
      out += '[–-]';
    } else if (ch === 'e' && (phrase.startsWith('Bezout') || phrase.startsWith('Lame'))) {
      out += '[eé]';
    } else if (ch === 'o' && phrase.startsWith('Mobius') && i === 1) {
      out += '[oö]';
    } else if (ch === 'o' && phrase.startsWith('Polya') && i === 1) {
      out += '[oó]';
    } else if (/[.*+?^${}()|[\]\\]/.test(ch)) {
      out += '\\' + ch;
    } else {
      out += ch;
    }
  }
  return out;
}

const CI_LOOKUP = new Map<string, NamedTargetSpec>();
const CS_LOOKUP = new Map<string, NamedTargetSpec>();
const ciBranches: string[] = [];
const csBranches: string[] = [];

for (const def of NAMED_THEOREM_DEFS) {
  const spec: NamedTargetSpec = {
    chapter: def.chapter,
    id: def.id,
    chapterOverrides: def.chapterOverrides,
  };
  for (const phrase of def.phrases) {
    if (def.caseSensitive) {
      CS_LOOKUP.set(phrase, spec);
      csBranches.push(phrase);
    } else {
      CI_LOOKUP.set(normalizeNamedKey(phrase), spec);
      ciBranches.push(phrase);
    }
  }
}

// Build a first-letter prefix-factored alternation so V8's regex engine uses a single-instruction
// character dispatch table instead of testing 65 branches sequentially at every word boundary.
ciBranches.sort((a, b) => b.length - a.length);
csBranches.sort((a, b) => b.length - a.length);

function buildPrefixFactoredPattern(phrases: string[]): string {
  const groups = new Map<string, string[]>();
  for (const p of phrases) {
    const first = p[0].toLowerCase();
    // Expand accents on the full phrase BEFORE slicing off the first ASCII character
    const fullPattern = phraseToRegexSource(p);
    const rest = fullPattern.slice(1);
    let bucket = groups.get(first);
    if (!bucket) {
      bucket = [rest];
      groups.set(first, bucket);
    } else {
      bucket.push(rest);
    }
  }
  const parts: string[] = [];
  for (const [first, rests] of groups) {
    parts.push(rests.length === 1 ? `${first}${rests[0]}` : `${first}(?:${rests.join('|')})`);
  }
  return `\\b(?:${parts.join('|')})\\b`;
}

const COMBINED_NAMED_CI_RE = new RegExp(buildPrefixFactoredPattern(ciBranches), 'gi');
const COMBINED_ACRONYM_RE = new RegExp(`\\b(?:${csBranches.join('|')})\\b`, 'g');

// Explicit numbered reference pattern (supports singular, plural, abbreviations, alphanumeric IDs like 1.2a, and compound lists)
const NUMBERED_REF_RE =
  /\b(Theorems?|Thms?\.?|Lemmas?|Lems?\.?|Definitions?|Defs?\.?|Worked Examples?|WE|Foundation Bridges?|Bridges?)\s+(\d+\.\d+[a-z]?(?:\s*(?:,|&|and)\s*\d+\.\d+[a-z]?)*)\b/gi;
const NUM_LIST_RE = /\d+\.\d+[a-z]?/gi;
const EXTERNAL_BOOK_PREFIX_RE =
  /\b(?:Burton|MONT|Niven|Apostol|Hardy|Ireland|Rosen|Cox|Davenport)\s*(?:§\s*\d+(?:\.\d+)*\s*)?$/i;
const DIGIT_CHECK_RE = /\d/;
const UPPER_ACRONYM_HINT_RE = /\b(?:FTA|CRT|FLT|LTE)\b/;

interface MatchSpan {
  start: number;
  end: number;
  item: ProofSummary;
  priority: number; // higher wins on overlap (explicit numbered refs > named refs)
}

const MAX_LINK_CACHE = 4000;
const LINK_CACHE = new Map<string, TheoremLinkSegment[]>();

function pushText(out: TheoremLinkSegment[], text: string) {
  if (!text) return;
  const last = out[out.length - 1];
  if (last && last.type === 'text') {
    last.text += text;
  } else {
    out.push({ type: 'text', text });
  }
}

function resolveNamedSpec(spec: NamedTargetSpec, currentChapter?: number): ProofSummary | undefined {
  const targetRef =
    currentChapter !== undefined && spec.chapterOverrides?.[currentChapter]
      ? spec.chapterOverrides[currentChapter]
      : spec;
  return getExactItem(targetRef.chapter, targetRef.id);
}

/**
 * Splits a plain-text (non-LaTeX) prose string into plain text and clickable
 * theorem/lemma/definition/worked-example link segments.
 * Guaranteed lossless: `segments.map(s => s.text).join('') === text`.
 */
export function tokenizeTheoremLinks(
  text: string,
  options: TheoremLinkOptions = {}
): TheoremLinkSegment[] {
  if (!text) return [];
  const currentKey = options.currentItemKey
    ? normalizeContentId(options.currentItemKey) ?? options.currentItemKey.trim().toLowerCase()
    : null;
  const currentChapter = options.currentChapter;
  const cacheKey = `${currentKey ?? ''}|${currentChapter ?? ''}|${text}`;
  const cached = LINK_CACHE.get(cacheKey);
  if (cached) {
    LINK_CACHE.delete(cacheKey);
    LINK_CACHE.set(cacheKey, cached);
    return cached;
  }

  let spans: MatchSpan[] | null = null;

  // 1. Collect explicit numbered references (highest priority, skipped if no digits present)
  if (DIGIT_CHECK_RE.test(text)) {
    NUMBERED_REF_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = NUMBERED_REF_RE.exec(text)) !== null) {
      const fullStart = m.index;
      // Do not hijack external textbook references like "Burton Thm 14.5" or "MONT §8.7 Thm 8.7.1"
      const beforeMatch = text.slice(Math.max(0, fullStart - 40), fullStart);
      if (EXTERNAL_BOOK_PREFIX_RE.test(beforeMatch)) continue;

      const prefixWord = m[1];
      const listStr = m[2];
      const listOffset = fullStart + m[0].indexOf(listStr);

      NUM_LIST_RE.lastIndex = 0;
      let nm: RegExpExecArray | null;
      let idxInList = 0;
      while ((nm = NUM_LIST_RE.exec(listStr)) !== null) {
        const spanEnd = listOffset + nm.index + nm[0].length;
        // Skip 3-part textbook numbers like "7.4.1" or "8.7.1"
        if (text[spanEnd] === '.' && /\d/.test(text[spanEnd + 1] ?? '')) {
          idxInList++;
          continue;
        }
        const target = resolveNumberedReference(prefixWord, nm[0]);
        if (target) {
          const spanStart = idxInList === 0 ? fullStart : listOffset + nm.index;
          const sp: MatchSpan = {
            start: spanStart,
            end: spanEnd,
            item: target,
            priority: 2,
          };
          if (!spans) spans = [sp];
          else spans.push(sp);
        }
        idxInList++;
      }
    }
  }

  // 2. Collect canonical named theorem references in ONE prefix-factored regex pass
  COMBINED_NAMED_CI_RE.lastIndex = 0;
  let nm: RegExpExecArray | null;
  while ((nm = COMBINED_NAMED_CI_RE.exec(text)) !== null) {
    const spec = CI_LOOKUP.get(normalizeNamedKey(nm[0]));
    if (!spec) continue;
    const target = resolveNamedSpec(spec, currentChapter);
    if (!target) continue;
    const sp: MatchSpan = {
      start: nm.index,
      end: nm.index + nm[0].length,
      item: target,
      priority: 1,
    };
    if (!spans) spans = [sp];
    else spans.push(sp);
  }

  // 3. Collect exact-case acronyms (FTA, CRT, FLT, LTE) in ONE single pass
  if (UPPER_ACRONYM_HINT_RE.test(text)) {
    COMBINED_ACRONYM_RE.lastIndex = 0;
    let am: RegExpExecArray | null;
    while ((am = COMBINED_ACRONYM_RE.exec(text)) !== null) {
      const spec = CS_LOOKUP.get(am[0]);
      if (!spec) continue;
      const target = resolveNamedSpec(spec, currentChapter);
      if (!target) continue;
      const sp: MatchSpan = {
        start: am.index,
        end: am.index + am[0].length,
        item: target,
        priority: 1,
      };
      if (!spans) spans = [sp];
      else spans.push(sp);
    }
  }

  if (!spans) {
    const plain: TheoremLinkSegment[] = [{ type: 'text', text }];
    if (LINK_CACHE.size >= MAX_LINK_CACHE) {
      const oldest = LINK_CACHE.keys().next().value;
      if (oldest !== undefined) LINK_CACHE.delete(oldest);
    }
    LINK_CACHE.set(cacheKey, plain);
    return plain;
  }

  // Sort by start asc, priority desc, length desc to resolve overlaps deterministically
  if (spans.length > 1) {
    spans.sort((a, b) => {
      if (a.start !== b.start) return a.start - b.start;
      if (a.priority !== b.priority) return b.priority - a.priority;
      return b.end - b.start - (a.end - a.start);
    });
  }

  const result: TheoremLinkSegment[] = [];
  let cursor = 0;
  let pos = 0;
  for (let i = 0; i < spans.length; i++) {
    const sp = spans[i];
    if (sp.start < cursor) continue;
    cursor = sp.end;
    if (sp.start > pos) {
      pushText(result, text.slice(pos, sp.start));
    }
    const matchedText = text.slice(sp.start, sp.end);
    if (currentKey && getTheoremItemKey(sp.item) === currentKey) {
      pushText(result, matchedText);
    } else {
      result.push({ type: 'link', text: matchedText, item: sp.item });
    }
    pos = sp.end;
  }
  if (pos < text.length) {
    pushText(result, text.slice(pos));
  }

  if (LINK_CACHE.size >= MAX_LINK_CACHE) {
    const oldest = LINK_CACHE.keys().next().value;
    if (oldest !== undefined) LINK_CACHE.delete(oldest);
  }
  LINK_CACHE.set(cacheKey, result);
  return result;
}
