import { getContentId, normalizeLocalId, parseContentId, type ContentId } from '../data/contentIdentity';
import type { PyqMetaEntry } from '../data/pyqMeta';
import type { AtlasFilterTag, ProofSummary } from '../data/types';
import { filterProofItems, parseHash } from './math/routing';

export type ConceptCategory = 'technique' | 'theorem' | 'topic';

export interface ConceptDefinition {
  id: string;
  label: string;
  shortLabel: string;
  category: ConceptCategory;
  chapters: readonly number[];
  aliases: readonly string[];
  keywords: readonly string[];
  starterIds: readonly ContentId[];
  description: string;
}

export interface TriggerRefRow {
  id: number;
  part: 'I' | 'II' | 'III';
  chapter: number;
  targetId: string;
  signal: string;
  firstStrike: string;
  secondStrike: string;
  refs: ReadonlyArray<{ label: string; chapter: number; targetId: string }>;
}

export interface ConceptSearchHit<T extends ProofSummary = ProofSummary> {
  item: T;
  contentId: ContentId;
  score: number;
  matchReasons: string[];
  matchedConceptIds: string[];
  matchedTriggerIds: number[];
}

export interface ConceptSearchResult<T extends ProofSummary = ProofSummary> {
  hits: ConceptSearchHit<T>[];
  matchedConcepts: ConceptDefinition[];
  matchedTriggers: TriggerRefRow[];
  usedConceptExpansion: boolean;
}

export interface SearchCatalogByConceptParams<T extends ProofSummary> {
  items: T[];
  query: string;
  filterTag: AtlasFilterTag;
  searchText: Record<string, string>;
  selectedConceptId?: string | null;
  triggerRows?: readonly TriggerRefRow[];
  pyqRows?: readonly PyqMetaEntry[];
  concepts?: readonly ConceptDefinition[];
  limit?: number;
}

export const CONCEPT_TAXONOMY: readonly ConceptDefinition[] = [
  {
    id: 'euclid-bezout',
    label: 'Euclidean & Bezout',
    shortLabel: 'Bezout / GCD',
    category: 'technique',
    chapters: [1, 10],
    aliases: ['bezout', 'euclidean algorithm', 'gcd', 'linear combination', 'principal ideal', 'coprime'],
    keywords: ['euclidean', 'bezout', 'gcd', 'ideal', 'divisibility', 'coprime', 'remainder'],
    starterIds: ['1/thm-1.10', '1/thm-1.12', '1/thm-1.15'],
    description: 'GCD invariance under subtraction, Bezout linear combinations ax + by = d, and ideal structure.',
  },
  {
    id: 'frobenius-coin',
    label: 'Frobenius / Two-Coin',
    shortLabel: 'Two-Coin',
    category: 'theorem',
    chapters: [1],
    aliases: ['frobenius', 'chicken mcnugget', 'two coin', 'two-coin', 'ax + by = c', 'reachability'],
    keywords: ['frobenius', 'coin', 'reachability', 'nonnegative', 'linear diophantine'],
    starterIds: ['1/thm-1.13', '1/we-1.26'],
    description: 'Largest unreachable integer ab - a - b for coprime positive weights and lattice counts.',
  },
  {
    id: 'p-adic-valuation',
    label: 'p-adic Valuations (v_p)',
    shortLabel: 'v_p Valuations',
    category: 'technique',
    chapters: [2, 8],
    aliases: ['vp', 'v_p', 'p-adic', 'padic', 'valuation', 'legendre formula', 'kummer theorem', 'carries'],
    keywords: ['valuation', 'legendre', 'kummer', 'carry', 'carries', 'factorial', 'ultrametric'],
    starterIds: ['2/thm-2.13', '8/thm-8.5', '8/thm-8.6'],
    description: 'Prime-by-prime exponent accounting v_p(n!), Kummer carry count, and min/max lattice identities.',
  },
  {
    id: 'primes-fta',
    label: 'Primes, FTA & Sieve',
    shortLabel: 'FTA / Primes',
    category: 'topic',
    chapters: [2],
    aliases: ['fta', 'fundamental theorem', 'primorial', 'sieve', 'irrationality', 'chebyshev', 'unique factorization'],
    keywords: ['prime', 'factorization', 'primorial', 'sieve', 'irrational', 'squarefree'],
    starterIds: ['2/thm-2.4', '2/thm-2.16'],
    description: 'Unique prime factorization, Euclid primorials, wheel sieves, and prime-exponent irrationality proofs.',
  },
  {
    id: 'bases-repunits',
    label: 'Bases, Digits & Repunits',
    shortLabel: 'Bases / Mod 13',
    category: 'topic',
    chapters: [3],
    aliases: ['base b', 'base-b', 'balanced ternary', 'repunit', 'digit sum', 'cantor base', 'josephus', '1001'],
    keywords: ['base', 'digit', 'repunit', 'ternary', 'decimal', 'periodic', '1001'],
    starterIds: ['3/thm-3.8', '3/thm-3.9'],
    description: 'Base-b expansions, alternating block divisibility (1001 = 7*11*13), repunits, and digit-sum congruences.',
  },
  {
    id: 'crt-congruence',
    label: 'Chinese Remainder (CRT)',
    shortLabel: 'CRT / Mods',
    category: 'theorem',
    chapters: [4],
    aliases: ['crt', 'chinese remainder', 'idempotent', 'non-coprime crt', 'hensel', 'equal sets'],
    keywords: ['chinese', 'remainder', 'congruence', 'mod', 'hensel', 'lifting', 'idempotent'],
    starterIds: ['4/thm-4.7', '4/thm-4.8', '4/lem-4.9', '4/thm-4.16'],
    description: 'System of congruences across coprime/non-coprime moduli, orthogonal idempotents, and Hensel root lifting.',
  },
  {
    id: 'fermat-euler',
    label: 'Fermat, Euler & Carmichael',
    shortLabel: 'FLT / Euler φ',
    category: 'theorem',
    chapters: [5],
    aliases: ['flt', 'fermat little', 'euler theorem', 'totient', 'phi', 'carmichael', 'korselt', 'power tower'],
    keywords: ['fermat', 'euler', 'totient', 'carmichael', 'korselt', 'tower', 'exponent'],
    starterIds: ['5/thm-5.1', '5/thm-5.3', '5/thm-5.10', '5/thm-5.17'],
    description: 'a^(p-1) = 1 mod p, Euler phi reduction for towers, and Carmichael/Korselt pseudoprimes.',
  },
  {
    id: 'wilson-lucas',
    label: 'Wilson & Lucas Theorem',
    shortLabel: 'Wilson / Lucas',
    category: 'theorem',
    chapters: [5, 8],
    aliases: ['wilson', '(p-1)!', 'lucas theorem', 'lucas', 'binomial mod p', 'sierpinski'],
    keywords: ['wilson', 'factorial', 'lucas', 'binomial', 'inverse'],
    starterIds: ['5/thm-5.4', '5/thm-5.13'],
    description: 'Inverse pairing around (p-1)! = -1 mod p and base-p digitwise binomial coefficients.',
  },
  {
    id: 'mobius-dirichlet',
    label: 'Multiplicative & Mobius Inversion',
    shortLabel: 'Mobius μ',
    category: 'technique',
    chapters: [6],
    aliases: ['mobius', 'mu', 'dirichlet convolution', 'convolution', 'divisor sum', 'tau', 'sigma', 'hasse'],
    keywords: ['multiplicative', 'mobius', 'convolution', 'divisor', 'totient', 'inversion'],
    starterIds: ['6/thm-6.9', '6/def-6.11', '6/thm-6.15'],
    description: 'Multiplicative tensors d(n), sigma(n), phi(n), Dirichlet convolution, and Mobius inversion.',
  },
  {
    id: 'floor-hyperbola',
    label: 'Floors, Gauss & Beatty',
    shortLabel: 'Floor / Beatty',
    category: 'technique',
    chapters: [7],
    aliases: ['floor', 'hermite', 'gauss lattice', 'dirichlet hyperbola', 'beatty', 'rayleigh', 'fractional part'],
    keywords: ['floor', 'hermite', 'hyperbola', 'lattice', 'beatty', 'ceiling'],
    starterIds: ['7/thm-7.7', '7/thm-7.9', '7/thm-7.11'],
    description: 'Integer-point lattice counting under curves, Hermite floor identity, and complementary Beatty sequences.',
  },
  {
    id: 'lte-zsigmondy',
    label: 'Lifting the Exponent (LTE)',
    shortLabel: 'LTE / Zsigmondy',
    category: 'technique',
    chapters: [8],
    aliases: ['lte', 'lifting the exponent', 'zsigmondy', 'primitive prime divisor', 'a^n - b^n', 'x^n - y^n'],
    keywords: ['lte', 'exponent', 'zsigmondy', 'primitive', 'valuation', 'cyclotomic'],
    starterIds: ['8/thm-8.9', '8/thm-8.11'],
    description: 'Exact p-adic valuation of a^n +/- b^n across odd primes and p = 2, plus Zsigmondy primitive prime divisors.',
  },
  {
    id: 'quadratic-reciprocity',
    label: 'Quadratic Reciprocity (QR)',
    shortLabel: 'QR / Legendre',
    category: 'theorem',
    chapters: [9],
    aliases: ['qr', 'quadratic reciprocity', 'legendre symbol', 'quadratic residue', 'gauss lemma', 'eisenstein qr', 'thue'],
    keywords: ['quadratic', 'reciprocity', 'legendre', 'residue', 'nonresidue', 'thue'],
    starterIds: ['9/thm-9.12', '9/lem-9.13', '9/thm-9.15', '9/lem-9.17'],
    description: 'Euler criterion, Gauss lattice-reflection lemma, Law of Quadratic Reciprocity, and Thue approximations.',
  },
  {
    id: 'primitive-roots',
    label: 'Primitive Roots & Orders',
    shortLabel: 'Orders / Prim Root',
    category: 'technique',
    chapters: [9],
    aliases: ['ord', 'order mod p', 'primitive root', 'multiplicative order', 'cyclic group', 'index'],
    keywords: ['order', 'primitive', 'root', 'generator', 'cyclic', 'exponent'],
    starterIds: ['9/thm-9.8'],
    description: 'Divisibility ord_m(a) | k iff a^k = 1 mod m, cyclic units mod p, and counting phi(d) elements of order d.',
  },
  {
    id: 'two-squares',
    label: 'Two-Square Theorem & Z[i]',
    shortLabel: 'Two Squares',
    category: 'theorem',
    chapters: [9, 11],
    aliases: ['two squares', 'x^2 + y^2', 'sum of two squares', 'gaussian integers', '4k + 1', '3 mod 4'],
    keywords: ['square', 'squares', 'gaussian', 'thue', 'norm'],
    starterIds: ['9/thm-9.18'],
    description: 'Fermat two-square representation p = 1 mod 4 and Gaussian integer norm multiplicativity.',
  },
  {
    id: 'poly-eisenstein',
    label: 'Integer Polynomials & Eisenstein',
    shortLabel: 'Z[X] / Eisenstein',
    category: 'technique',
    chapters: [10],
    aliases: ['z[x]', 'polynomial', 'eisenstein', 'newton polygon', 'rational root', 'finite difference', 'delta'],
    keywords: ['polynomial', 'eisenstein', 'newton', 'root', 'irreducible', 'difference', 'lagrange'],
    starterIds: ['10/thm-10.5', '10/thm-10.11', '10/thm-10.15'],
    description: '(a - b) | P(a) - P(b), Newton difference polynomials, Rational Root, and Eisenstein irreducibility.',
  },
  {
    id: 'descent-pythagorean',
    label: 'Infinite Descent & Squares',
    shortLabel: 'Descent',
    category: 'technique',
    chapters: [11],
    aliases: ['infinite descent', 'fermat descent', 'descent', 'pythagorean', 'square squeezing', 'parity descent'],
    keywords: ['descent', 'pythagorean', 'squeezing', 'minimal', 'quadruple', 'fourth'],
    starterIds: ['11/thm-11.4', '11/thm-11.7', '11/thm-11.9'],
    description: 'Fermat infinite descent on minimal positive solutions, primitive Pythagorean triples, and consecutive square bounds.',
  },
  {
    id: 'vieta-jumping',
    label: 'Vieta Jumping',
    shortLabel: 'Vieta Jumping',
    category: 'technique',
    chapters: [11],
    aliases: ['vieta', 'vieta jumping', 'root flipping', 'root flip', 'k = (a^2+b^2)/(ab+1)', 'extremal descent'],
    keywords: ['vieta', 'jumping', 'quadratic', 'root', 'hyperbolic'],
    starterIds: ['11/thm-11.11'],
    description: 'Fix the smaller variable and replace the larger root via Vieta formulas to descend on minimal solutions.',
  },
  {
    id: 'pell-equation',
    label: 'Pell Equations & Ladders',
    shortLabel: 'Pell x^2 - Dy^2',
    category: 'technique',
    chapters: [11],
    aliases: ['pell', 'x^2 - d y^2', 'hyperbola', 'fundamental solution', 'recurrence'],
    keywords: ['pell', 'hyperbola', 'norm', 'fundamental', 'recurrence'],
    starterIds: ['11/thm-11.14'],
    description: 'Solving x^2 - Dy^2 = +-1 via fundamental unit powers and linear recurrence ladders.',
  },
  {
    id: 'pigeonhole-mod',
    label: 'Pigeonhole & Modular Obstructions',
    shortLabel: 'Pigeonhole / Mod',
    category: 'technique',
    chapters: [1, 4, 11],
    aliases: ['pigeonhole', 'parity', 'mod 4', 'mod 3', 'mod 8', 'obstruction', 'invariant', 'three squares'],
    keywords: ['pigeonhole', 'parity', 'modulo', 'residue', 'impossible', 'three', 'squares'],
    starterIds: ['4/l2.5', '1/l2.6', '11/thm-11.18'],
    description: 'Finite-residue pigeonhole collisions and small-modulus quadratic obstructions (including 4^a(8b+7)) eliminating integer solutions.',
  },
  {
    id: 'olympiad-constructions',
    label: 'Dirichlet & Olympiad Constructions',
    shortLabel: 'Dirichlet / Build',
    category: 'technique',
    chapters: [2, 4, 9],
    aliases: ['dirichlet', 'arithmetic progression', 'construction', 'prescribed primes', 'linear independence', 'sqrt', 'wishful thinking'],
    keywords: ['dirichlet', 'progression', 'construction', 'prescribed', 'independence', 'fibonacci'],
    starterIds: ['2/thm-2.17', '9/thm-9.24'],
    description: 'Primes in arithmetic progressions, CRT + QR prime construction, and Q-linear independence of square roots.',
  },
  {
    id: 'continued-fractions-farey',
    label: 'Continued Fractions & Farey',
    shortLabel: 'CF / Farey',
    category: 'topic',
    chapters: [11],
    aliases: ['continued fraction', 'convergent', 'farey', 'mediant', 'legendre approximation', 'unimodular', 'diophantine approximation'],
    keywords: ['continued', 'fraction', 'convergent', 'farey', 'mediant', 'approximation'],
    starterIds: ['11/thm-11.19', '11/thm-11.20'],
    description: 'Convergent recurrences, unimodular determinants, Legendre best-approximation criterion, and Farey mediants.',
  },
  {
    id: 'algebraic-integers-kronecker',
    label: 'Algebraic Integers, F_p[X] & Kronecker',
    shortLabel: 'Kronecker / F_p[X]',
    category: 'topic',
    chapters: [10],
    aliases: ['kronecker', 'algebraic integer', 'galois conjugate', 'minimal polynomial', 'indicator polynomial', 'exact splitting', 'polynomial bezout', 'resultant'],
    keywords: ['kronecker', 'conjugate', 'algebraic', 'minimal', 'indicator', 'splitting', 'resultant'],
    starterIds: ['10/thm-10.19', '10/thm-10.23', '10/thm-10.24', '10/thm-10.25'],
    description: 'Polynomial Bezout resultant bounds, F_p[X] splitting and indicator basis, Galois conjugates, and Kronecker unit-circle theorem.',
  },
  {
    id: 'primality-special-numbers',
    label: 'Primality Certificates, Perfect & Fermat',
    shortLabel: 'Primality / Fermat',
    category: 'topic',
    chapters: [5, 6],
    aliases: ['pocklington', 'miller-rabin', 'miller rabin', 'strong pseudoprime', 'proth', 'pepin', 'odd perfect', 'mersenne', 'fermat number'],
    keywords: ['pocklington', 'miller', 'rabin', 'pseudoprime', 'pepin', 'perfect', 'mersenne', 'fermat'],
    starterIds: ['5/thm-5.19', '5/thm-5.20', '6/thm-6.19', '6/thm-6.20'],
    description: 'Lucas-Pocklington primality certificates, Miller-Rabin witnesses, odd perfect structure, Mersenne/Fermat divisors, and Pepin test.',
  },
];

const UNICODE_REPLACEMENTS: ReadonlyArray<readonly [RegExp, string]> = [
  [/[\u03c6\u03d5]/g, ' phi totient '],
  [/\u03bc/g, ' mu mobius '],
  [/\u03c4/g, ' tau divisor '],
  [/\u03c3/g, ' sigma divisor '],
  [/\u2261/g, ' mod congruent '],
  [/[\u230a\u2308]/g, ' floor ceil '],
  [/[\u230b\u2309]/g, ' '],
  [/\u2224/g, ' nmid '],
  [/\u2223/g, ' mid '],
  [/\u00b2/g, '^2'],
  [/\u00b3/g, '^3'],
];

const LATEX_TERM_REPLACEMENTS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\\(?:gcd|lcm|bmod|pmod|equiv|mathbb|mathbf|text|operatorname|frac|binom)\b/g, ' $& '],
  [/\\varphi|\\phi/g, ' phi totient '],
  [/\\mu/g, ' mu mobius '],
  [/v_p|\\nu_p/gi, ' vp valuation '],
  [/z\[x\]|\\mathbb\{z\}\[x\]/gi, ' integer polynomial '],
];

/** Normalizes accents, Greek math glyphs, and LaTeX notation into plain searchable terms. */
export function normalizeConceptText(raw: string): string {
  let normalized = (raw || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  for (const [pattern, replacement] of UNICODE_REPLACEMENTS) {
    normalized = normalized.replace(pattern, replacement);
  }
  for (const [pattern, replacement] of LATEX_TERM_REPLACEMENTS) {
    normalized = normalized.replace(pattern, replacement);
  }

  return normalized
    .replace(/[{}$\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenizeQuery(normalized: string): string[] {
  if (!normalized) return [];
  return Array.from(
    new Set(
      normalized
        .split(/[^a-z0-9_+^-]+/)
        .map((t) => t.replace(/^[-^]+|[-^]+$/g, ''))
        .filter((t) => t.length >= 2 || /^\d+$/.test(t))
    )
  );
}

interface CompiledConceptEntry {
  concept: ConceptDefinition;
  labelNorm: string;
  shortNorm: string;
  aliasNorms: readonly string[];
  keywordNorms: readonly string[];
  bag: string;
  starterSet: ReadonlySet<ContentId>;
  chapterSet: ReadonlySet<number>;
}

const compiledConceptsCache = new WeakMap<
  readonly ConceptDefinition[],
  readonly CompiledConceptEntry[]
>();

function getCompiledConcepts(
  concepts: readonly ConceptDefinition[]
): readonly CompiledConceptEntry[] {
  const cached = compiledConceptsCache.get(concepts);
  if (cached) return cached;
  const compiled = concepts.map((concept) => {
    const labelNorm = normalizeConceptText(concept.label);
    const shortNorm = normalizeConceptText(concept.shortLabel);
    const aliasNorms = concept.aliases.map((a) => normalizeConceptText(a));
    const keywordNorms = concept.keywords
      .map((kw) => normalizeConceptText(kw))
      .filter((kw) => kw.length > 0);
    const bag = `${labelNorm} ${shortNorm} ${aliasNorms.join(' ')} ${keywordNorms.join(' ')}`;
    return {
      concept,
      labelNorm,
      shortNorm,
      aliasNorms,
      keywordNorms,
      bag,
      starterSet: new Set<ContentId>(concept.starterIds),
      chapterSet: new Set<number>(concept.chapters),
    };
  });
  compiledConceptsCache.set(concepts, compiled);
  return compiled;
}

interface CompiledTriggerEntry {
  hayRaw: string;
  normHay: string;
  primaryCid: ContentId;
  refCids: readonly ContentId[];
}

const compiledTriggerCache = new WeakMap<TriggerRefRow, CompiledTriggerEntry>();

function getCompiledTrigger(trigger: TriggerRefRow): CompiledTriggerEntry {
  const cached = compiledTriggerCache.get(trigger);
  if (cached) return cached;
  const hayRaw = [
    trigger.signal,
    trigger.firstStrike,
    trigger.secondStrike,
    `#${trigger.id}`,
    `ch${trigger.chapter}`,
    `ch.${trigger.chapter}`,
    ...trigger.refs.map((r) => r.label),
  ]
    .join(' ')
    .toLowerCase();
  const compiled: CompiledTriggerEntry = {
    hayRaw,
    normHay: normalizeConceptText(hayRaw),
    primaryCid: `${trigger.chapter}/${trigger.targetId.trim().toLowerCase()}` as ContentId,
    refCids: trigger.refs.map(
      (r) => `${r.chapter}/${r.targetId.trim().toLowerCase()}` as ContentId
    ),
  };
  compiledTriggerCache.set(trigger, compiled);
  return compiled;
}

interface CompiledItemFields {
  cid: ContentId;
  normTitle: string;
  normBadge: string;
  normPrefix: string;
}

const compiledItemCache = new WeakMap<ProofSummary, CompiledItemFields>();

function getCompiledItemFields(item: ProofSummary): CompiledItemFields {
  const cached = compiledItemCache.get(item);
  if (cached) return cached;
  const cid = getContentId(item);
  const normTitle = normalizeConceptText(item.title);
  const normBadge = normalizeConceptText(item.badge);
  const normSource = normalizeConceptText(item.source || '');
  const compiled: CompiledItemFields = {
    cid,
    normTitle,
    normBadge,
    normPrefix: `ch${item.chapter} ${item.id.toLowerCase()} ${normBadge} ${normTitle} ${normSource}`,
  };
  compiledItemCache.set(item, compiled);
  return compiled;
}

const normalizedSearchTextCache = new WeakMap<
  Readonly<Record<string, string>>,
  Map<ContentId, string>
>();

function getNormalizedSearchBody(
  searchText: Readonly<Record<string, string>>,
  cid: ContentId
): string {
  let map = normalizedSearchTextCache.get(searchText);
  if (!map) {
    map = new Map();
    normalizedSearchTextCache.set(searchText, map);
  }
  const existing = map.get(cid);
  if (existing !== undefined) return existing;
  const raw = searchText[cid] ?? '';
  const norm = raw ? normalizeConceptText(raw) : '';
  map.set(cid, norm);
  return norm;
}

const compiledPyqTopicsCache = new WeakMap<
  readonly PyqMetaEntry[],
  ReadonlyMap<ContentId, string>
>();

function getNormalizedPyqTopicsMap(
  pyqRows: readonly PyqMetaEntry[]
): ReadonlyMap<ContentId, string> {
  const cached = compiledPyqTopicsCache.get(pyqRows);
  if (cached) return cached;
  const rawByCid = new Map<ContentId, string[]>();
  for (const row of pyqRows) {
    if (!row.topicTag) continue;
    const cid = `${row.chapter}/${row.targetId.trim().toLowerCase()}` as ContentId;
    const arr = rawByCid.get(cid);
    if (arr) arr.push(row.topicTag);
    else rawByCid.set(cid, [row.topicTag]);
  }
  const normByCid = new Map<ContentId, string>();
  for (const [cid, tags] of rawByCid) {
    normByCid.set(cid, normalizeConceptText(tags.join(' ')));
  }
  compiledPyqTopicsCache.set(pyqRows, normByCid);
  return normByCid;
}

function detectMatchingCompiledConcepts(
  norm: string,
  tokens: readonly string[],
  compiledConcepts: readonly CompiledConceptEntry[]
): CompiledConceptEntry[] {
  if (!norm) return [];
  const scored: Array<{ entry: CompiledConceptEntry; score: number }> = [];

  for (const entry of compiledConcepts) {
    let score = 0;

    if (
      entry.labelNorm === norm ||
      entry.shortNorm === norm ||
      entry.aliasNorms.includes(norm)
    ) {
      score += 120;
    } else if (
      entry.labelNorm.includes(norm) ||
      entry.aliasNorms.some((a) => a.includes(norm) || (a.length >= 3 && norm.includes(a)))
    ) {
      score += 70;
    }

    if (tokens.length > 0) {
      let tokHits = 0;
      for (const tok of tokens) {
        if (tok.length >= 2 && entry.bag.includes(tok)) {
          tokHits += 1;
        }
      }
      if (tokHits === tokens.length) {
        score += 45 + tokHits * 10;
      } else if (tokHits > 0 && tokens.length >= 2) {
        score += tokHits * 14;
      }
    }

    if (score >= 40) {
      scored.push({ entry, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.entry.concept.chapters[0] - b.entry.concept.chapters[0]);
  return scored.map((s) => s.entry);
}

/** Identifies taxonomy concepts matching natural exam queries, abbreviations, or notation aliases. */
export function detectMatchingConcepts(
  query: string,
  concepts: readonly ConceptDefinition[] = CONCEPT_TAXONOMY
): ConceptDefinition[] {
  const norm = normalizeConceptText(query);
  if (!norm) return [];
  const tokens = tokenizeQuery(norm);
  const compiled = getCompiledConcepts(concepts);
  return detectMatchingCompiledConcepts(norm, tokens, compiled).map((e) => e.concept);
}

function matchesTriggerWithPreparedQuery(
  trigger: TriggerRefRow,
  rawLower: string,
  qTokens: readonly string[],
  matchedCompiled: readonly CompiledConceptEntry[]
): boolean {
  const compiled = getCompiledTrigger(trigger);
  if (compiled.hayRaw.includes(rawLower)) return true;

  if (qTokens.length > 0 && qTokens.every((tok) => compiled.normHay.includes(tok))) {
    return true;
  }

  for (const entry of matchedCompiled) {
    if (
      entry.starterSet.has(compiled.primaryCid) ||
      compiled.refCids.some((cid) => entry.starterSet.has(cid))
    ) {
      return true;
    }
    if (
      entry.chapterSet.has(trigger.chapter) &&
      entry.keywordNorms.some((kw) => compiled.normHay.includes(kw))
    ) {
      return true;
    }
  }

  return false;
}

/** Filters Chapter 12 trigger signals with accent, Unicode symbol, and concept expansion. */
export function matchesTriggerByConcept(
  trigger: TriggerRefRow,
  query: string,
  concepts: readonly ConceptDefinition[] = CONCEPT_TAXONOMY
): boolean {
  const trimmed = query.trim();
  if (!trimmed) return true;
  const rawLower = trimmed.toLowerCase();
  const normQuery = normalizeConceptText(trimmed);
  const qTokens = tokenizeQuery(normQuery);
  const matchedCompiled = detectMatchingCompiledConcepts(
    normQuery,
    qTokens,
    getCompiledConcepts(concepts)
  );
  return matchesTriggerWithPreparedQuery(trigger, rawLower, qTokens, matchedCompiled);
}

/** Batch-filters Chapter 12 trigger signals while normalizing the query and concepts once. */
export function filterTriggersByConcept<T extends TriggerRefRow>(
  triggers: readonly T[],
  query: string,
  concepts: readonly ConceptDefinition[] = CONCEPT_TAXONOMY
): T[] {
  const trimmed = query.trim();
  if (!trimmed) return [...triggers];
  const rawLower = trimmed.toLowerCase();
  const normQuery = normalizeConceptText(trimmed);
  const qTokens = tokenizeQuery(normQuery);
  const matchedCompiled = detectMatchingCompiledConcepts(
    normQuery,
    qTokens,
    getCompiledConcepts(concepts)
  );
  return triggers.filter((tr) =>
    matchesTriggerWithPreparedQuery(tr, rawLower, qTokens, matchedCompiled)
  );
}

function matchesFilterTag(item: ProofSummary, filterTag: AtlasFilterTag): boolean {
  if (filterTag === 'All') return true;
  if (filterTag === 'LIVE') return item.mode === 'live';
  if (filterTag === 'Bridge') return item.kind === 'Bridge';
  if (filterTag === 'Algebraic') return item.mode === 'algebraic';
  if (filterTag === 'Thm') {
    return (
      item.kind !== 'Bridge' &&
      (item.kind === 'Def' || item.kind === 'Thm' || item.kind === 'Lem' || item.stage === 'Thm')
    );
  }
  if (filterTag === 'Ex') return item.kind === 'WE' || item.stage === 'Ex';
  if (filterTag === 'L1') return item.kind === 'L1' || item.stage === 'L1';
  if (filterTag === 'L2') return item.kind === 'L2' || item.stage === 'L2';
  if (filterTag === 'L3') return item.kind === 'L3' || item.stage === 'L3';
  if (filterTag === 'PYQ') return Boolean(item.isPyq);
  if (filterTag === '★') return item.priority === 'essential' || item.priority === 'both';
  return true;
}

/**
 * Searches and relevance-ranks catalog proofs across exact hashes, packed search bodies,
 * mathematical notation aliases, taxonomy concepts/techniques, and Chapter 12 exam triggers.
 */
export function searchCatalogByConcept<T extends ProofSummary>({
  items,
  query,
  filterTag,
  searchText,
  selectedConceptId = null,
  triggerRows = [],
  pyqRows = [],
  concepts = CONCEPT_TAXONOMY,
  limit,
}: SearchCatalogByConceptParams<T>): ConceptSearchResult<T> {
  const trimmed = query.trim();
  const compiledConcepts = getCompiledConcepts(concepts);
  const activeSelectedEntry = selectedConceptId
    ? compiledConcepts.find((c) => c.concept.id === selectedConceptId) ?? null
    : null;
  const activeSelectedConcept = activeSelectedEntry?.concept ?? null;

  // Preserve exact legacy filter order when neither query nor concept chip is active.
  if (!trimmed && !activeSelectedConcept) {
    const plain = filterProofItems(items, '', filterTag, searchText);
    const sliced = limit !== undefined ? plain.slice(0, limit) : plain;
    return {
      hits: sliced.map((item) => ({
        item,
        contentId: getContentId(item),
        score: 0,
        matchReasons: [],
        matchedConceptIds: [],
        matchedTriggerIds: [],
      })),
      matchedConcepts: [],
      matchedTriggers: [],
      usedConceptExpansion: false,
    };
  }

  // Exact address / hash / ContentId queries bypass concept reordering cleanly.
  if (trimmed.includes('/')) {
    const address = parseHash(trimmed);
    const parsedCid = address ? null : parseContentId(trimmed)?.contentId;
    if (address || parsedCid) {
      const exactMatches = items.filter((item) => {
        if (!matchesFilterTag(item, filterTag)) return false;
        if (address) {
          return (
            item.chapter === address.chapter &&
            (normalizeLocalId(item.id) === address.id ||
              (item.liveModuleId && normalizeLocalId(item.liveModuleId) === address.id))
          );
        }
        return getContentId(item) === parsedCid;
      });
      if (exactMatches.length > 0) {
        return {
          hits: exactMatches.map((item) => ({
            item,
            contentId: getContentId(item),
            score: 1000,
            matchReasons: ['Exact ID'],
            matchedConceptIds: [],
            matchedTriggerIds: [],
          })),
          matchedConcepts: activeSelectedConcept ? [activeSelectedConcept] : [],
          matchedTriggers: [],
          usedConceptExpansion: false,
        };
      }
    }
  }

  const rawLower = trimmed.toLowerCase();
  const normQuery = normalizeConceptText(trimmed);
  const queryTokens = tokenizeQuery(normQuery);

  const queryMatchedCompiled = detectMatchingCompiledConcepts(
    normQuery,
    queryTokens,
    compiledConcepts
  );
  const detectedCompiled = activeSelectedEntry
    ? [
        activeSelectedEntry,
        ...queryMatchedCompiled.filter((c) => c.concept.id !== activeSelectedEntry.concept.id),
      ]
    : queryMatchedCompiled;
  const detectedConcepts = detectedCompiled.map((c) => c.concept);

  const matchedTriggers = trimmed
    ? triggerRows
        .filter((tr) =>
          matchesTriggerWithPreparedQuery(tr, rawLower, queryTokens, queryMatchedCompiled)
        )
        .slice(0, 6)
    : triggerRows.filter((tr) => {
        if (!activeSelectedEntry) return false;
        const compiledTr = getCompiledTrigger(tr);
        return (
          activeSelectedEntry.starterSet.has(compiledTr.primaryCid) ||
          compiledTr.refCids.some((cid) => activeSelectedEntry.starterSet.has(cid))
        );
      });

  // Build trigger and PYQ lookup maps per ContentId for scoring & match explanations.
  const triggersByContentId = new Map<ContentId, TriggerRefRow[]>();
  for (const tr of matchedTriggers) {
    const compiledTr = getCompiledTrigger(tr);
    const targetCids = new Set<ContentId>([compiledTr.primaryCid, ...compiledTr.refCids]);
    for (const cid of targetCids) {
      const arr = triggersByContentId.get(cid);
      if (arr) arr.push(tr);
      else triggersByContentId.set(cid, [tr]);
    }
  }

  const normPyqTopicsByCid = getNormalizedPyqTopicsMap(pyqRows);

  // Run fast built-in routing matcher when query is supplied.
  const directMatches = trimmed
    ? new Set(
        filterProofItems(items, trimmed, filterTag, searchText).map((it) => getContentId(it))
      )
    : new Set<ContentId>();

  const usedConceptExpansion = detectedConcepts.length > 0 || normQuery !== rawLower;

  const scoredHits: ConceptSearchHit<T>[] = [];
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (!matchesFilterTag(item, filterTag)) continue;

    const compiledItem = getCompiledItemFields(item);
    const cid = compiledItem.cid;
    const normBody = getNormalizedSearchBody(searchText, cid);
    const normPyqTopic = normPyqTopicsByCid.get(cid) ?? '';
    const normCombined = `${compiledItem.normPrefix} ${normBody} ${normPyqTopic}`;

    let score = 0;
    const reasons: string[] = [];
    const itemConceptIds: string[] = [];
    const itemTriggers = triggersByContentId.get(cid) ?? [];

    // Strict selected concept chip gate if user tapped a specific concept chip.
    if (activeSelectedEntry) {
      const isStarter = activeSelectedEntry.starterSet.has(cid);
      const isTriggerLinked = itemTriggers.length > 0;
      let keywordHits = 0;
      for (const kw of activeSelectedEntry.keywordNorms) {
        if (normCombined.includes(kw)) keywordHits++;
      }
      const inConceptChapter = activeSelectedEntry.chapterSet.has(item.chapter);
      if (!isStarter && !isTriggerLinked && !(inConceptChapter && keywordHits >= 1) && keywordHits < 2) {
        continue;
      }
    }

    if (directMatches.has(cid)) {
      score += 55;
    }

    if (normQuery) {
      if (compiledItem.normTitle.includes(normQuery) || compiledItem.normBadge.includes(normQuery)) {
        score += 90;
        reasons.push('Title match');
      } else if (queryTokens.length > 0 && queryTokens.every((t) => normCombined.includes(t))) {
        score += 65;
        if (!directMatches.has(cid)) reasons.push('Normalized match');
      }
      if (normPyqTopic && normPyqTopic.includes(normQuery)) {
        score += 40;
        reasons.push('Exam topic tag');
      }
    }

    for (let cIdx = 0; cIdx < detectedCompiled.length; cIdx++) {
      const entry = detectedCompiled[cIdx];
      const concept = entry.concept;
      const weightScale = cIdx === 0 ? 1 : 0.65;
      let conceptMatched = false;
      if (entry.starterSet.has(cid)) {
        score += Math.round(110 * weightScale);
        conceptMatched = true;
      } else {
        let kwHits = 0;
        for (const kw of entry.keywordNorms) {
          if (normCombined.includes(kw)) kwHits++;
        }
        if (
          kwHits >= 2 ||
          (kwHits >= 1 && entry.chapterSet.has(item.chapter))
        ) {
          score += Math.round((36 + kwHits * 14) * weightScale);
          conceptMatched = true;
        }
      }
      if (conceptMatched) {
        itemConceptIds.push(concept.id);
        if (reasons.length < 2) {
          reasons.push(`Concept: ${concept.shortLabel}`);
        }
      }
    }

    if (itemTriggers.length > 0) {
      score += 48;
      if (reasons.length < 2) {
        reasons.push(`Trigger #${itemTriggers[0].id}`);
      }
    }

    if (score <= 0) continue;

    if (item.mode === 'live') {
      score += 14;
      if (reasons.length < 2 && score >= 60) {
        reasons.push('Live visual');
      }
    }
    if (item.kind === 'Bridge') score += 10;
    if (item.priority === 'essential' || item.priority === 'both') score += 8;
    if (item.isPyq) score += 6;

    scoredHits.push({
      item,
      contentId: cid,
      score,
      matchReasons: reasons,
      matchedConceptIds: itemConceptIds,
      matchedTriggerIds: itemTriggers.map((t) => t.id),
    });
  }

  scoredHits.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.item.chapter !== b.item.chapter) return a.item.chapter - b.item.chapter;
    return 0;
  });

  return {
    hits: limit !== undefined ? scoredHits.slice(0, limit) : scoredHits,
    matchedConcepts: detectedConcepts.slice(0, 4),
    matchedTriggers,
    usedConceptExpansion,
  };
}
