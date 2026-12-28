import type { ProofSummary } from '../data/types';
import { groupChapterLearningPath } from './learningPath';

export type StudyOrderMode = 'arcs' | 'book';

export interface StudyArcDefinition {
  id: string;
  title: string;
  subtitle: string;
  itemIds: readonly string[];
}

export interface StudyArcGroup {
  id: string;
  title: string;
  subtitle: string;
  kind: 'arc' | 'exam' | 'olympiad' | 'reference';
  items: ProofSummary[];
}

export interface ChapterStudyGuidance {
  recommendedOrderNote: string;
  suggestedPrerequisiteChapter?: number;
  suggestedPrerequisiteLabel?: string;
}

const CHAPTER_STUDY_GUIDANCE: Readonly<Record<number, ChapterStudyGuidance>> = {
  3: {
    recommendedOrderNote:
      'Chapter 3 uses modular congruence notation (mod m) in its divisibility proofs. If congruences are new to you, study Chapter 4 first, then return here.',
    suggestedPrerequisiteChapter: 4,
    suggestedPrerequisiteLabel: 'Open Ch. 4 first',
  },
};

export function getChapterStudyGuidance(chapter: number): ChapterStudyGuidance | null {
  return CHAPTER_STUDY_GUIDANCE[chapter] ?? null;
}

/**
 * Curated thematic Study Arcs for Chapters 1-11.
 * Each arc pairs the relevant Foundation Bridge, Definitions, Lemmas, Theorems,
 * Worked Examples, and Level-1 warm-ups so students practice each technique right
 * after learning it, while keeping Exam PYQs (L2) and Olympiad Challenges (L3)
 * in dedicated buckets at the end of the chapter.
 */
export const CHAPTER_STUDY_ARCS: Readonly<Record<number, readonly StudyArcDefinition[]>> = {
  1: [
    {
      id: 'ch1-arc-1',
      title: 'Arc 1: Well-Ordering, Division & Divisibility',
      subtitle: 'Induction, division with remainder, and divisibility rules',
      itemIds: [
        'bridge-1.0',
        'bridge-1.1',
        'def-1.1',
        'thm-1.2',
        'thm-1.2a',
        'thm-1.2b',
        'thm-1.3',
        'thm-1.5',
        'l1.1',
        'l1.2',
      ],
    },
    {
      id: 'ch1-arc-2',
      title: 'Arc 2: GCD, Bezout & the Euclidean Algorithm',
      subtitle: 'Greatest common divisors, Bezout combinations, and Euclid steps',
      itemIds: [
        'def-1.6',
        'thm-1.7',
        'thm-1.8',
        'lem-1.8a',
        'lem-1.9',
        'thm-1.10',
        'thm-1.11',
        'thm-1.15',
        'we-1.21',
        'we-1.23',
        'l1.4',
      ],
    },
    {
      id: 'ch1-arc-3',
      title: 'Arc 3: Linear Diophantine Equations & Frobenius Coins',
      subtitle: 'Complete integer solution families and non-negative thresholds',
      itemIds: ['thm-1.12', 'thm-1.13', 'we-1.20', 'we-1.26', 'l1.5', 'l1.6'],
    },
    {
      id: 'ch1-arc-4',
      title: 'Arc 4: Exponential, Fibonacci & Polynomial GCDs',
      subtitle: 'Structural GCD identities for powers, Fibonacci terms, and polynomials',
      itemIds: [
        'lem-1.16',
        'lem-1.17',
        'lem-1.18',
        'lem-1.19',
        'thm-1.20',
        'we-1.22',
        'we-1.24',
        'we-1.25',
        'l1.3',
      ],
    },
  ],
  2: [
    {
      id: 'ch2-arc-1',
      title: 'Arc 1: Primes, Sieving & Fundamental Theorem of Arithmetic',
      subtitle: 'Trial-division cutoff, Euclid Lemma, and unique prime factorization',
      itemIds: ['bridge-2.1', 'def-2.1', 'thm-2.4', 'we-2.5', 'lem-2.6', 'thm-2.7', 'def-2.8', 'l1.1'],
    },
    {
      id: 'ch2-arc-2',
      title: 'Arc 2: Infinitude & Distribution of Primes',
      subtitle: 'Euclid constructions, arithmetic progressions, and prime gaps',
      itemIds: ['thm-2.9', 'thm-2.10', 'thm-2.11', 'thm-2.17', 'thm-2.18'],
    },
    {
      id: 'ch2-arc-3',
      title: 'Arc 3: Exponent Vectors, GCD/LCM & Counting with Primes',
      subtitle: 'Reading prime powers as coordinate vectors and counting divisibility',
      itemIds: [
        'bridge-2.0',
        'def-2.12',
        'thm-2.13',
        'thm-2.14',
        'we-2.20',
        'we-2.21',
        'we-2.23',
        'l1.2',
        'l1.4',
      ],
    },
    {
      id: 'ch2-arc-4',
      title: 'Arc 4: Factoring Identities & FTA Irrationality',
      subtitle: 'Sophie Germain factorizations, algebraic divisors, and irrational roots',
      itemIds: ['thm-2.15', 'we-2.17', 'we-2.18', 'we-2.19', 'l1.3', 'thm-2.16', 'we-2.22', 'l1.5'],
    },
  ],
  3: [
    {
      id: 'ch3-arc-1',
      title: 'Arc 1: Base-b Representations, Digit Counts & Radix Periods',
      subtitle: 'Positional polynomials, digit bounds, and repeating expansions',
      itemIds: ['bridge-3.0', 'thm-3.1', 'def-3.2', 'thm-3.3', 'def-3.4', 'thm-3.5', 'we-3.6', 'we-3.21'],
    },
    {
      id: 'ch3-arc-2',
      title: 'Arc 2: Divisibility Tests & Digit-Sum Invariants',
      subtitle: 'Rules for b - 1, b + 1, trailing blocks, and digit-sum inequalities',
      itemIds: [
        'thm-3.7',
        'thm-3.8',
        'thm-3.9',
        'we-3.15',
        'we-3.16',
        'we-3.19',
        'we-3.20',
        'we-3.22',
        'l1.1',
        'l1.2',
        'l1.3',
        'l1.5',
      ],
    },
    {
      id: 'ch3-arc-3',
      title: 'Arc 3: Repunits & Geometric-Series Divisors',
      subtitle: 'Factoring strings of ones and finding repunit multiples',
      itemIds: ['bridge-3.1', 'def-3.10', 'lem-3.11', 'thm-3.12', 'we-3.17', 'l1.4'],
    },
    {
      id: 'ch3-arc-4',
      title: 'Arc 4: Factorial Base & Zeckendorf Representation',
      subtitle: 'Mixed-radix factorial digits and non-consecutive Fibonacci sums',
      itemIds: ['thm-3.13', 'thm-3.14', 'thm-3.15', 'we-3.18'],
    },
  ],
  4: [
    {
      id: 'ch4-arc-1',
      title: 'Arc 1: Congruences, Cancellation & Linear Equations',
      subtitle: 'Residue classes, safe cancellation, and solving ax = b (mod m)',
      itemIds: [
        'bridge-4.0',
        'def-4.1',
        'thm-4.2',
        'thm-4.3',
        'def-4.4',
        'thm-4.5',
        'lem-4.6',
        'we-4.17',
        'l1.1',
        'l1.4',
      ],
    },
    {
      id: 'ch4-arc-2',
      title: 'Arc 2: Chinese Remainder Theorem & Residue Bijections',
      subtitle: 'Simultaneous congruences, coprime splits, and system gluing',
      itemIds: [
        'bridge-4.1',
        'thm-4.7',
        'thm-4.8',
        'lem-4.9',
        'we-4.16',
        'we-4.18',
        'we-4.21',
        'l1.6',
        'l1.3',
        'l1.5',
      ],
    },
    {
      id: 'ch4-arc-3',
      title: 'Arc 3: Inverse Pairing, Modular Fractions & Pigeonhole',
      subtitle: 'Self-inverses, modular fractions, and zero-sum subsequences',
      itemIds: ['lem-4.10', 'def-4.11', 'lem-4.12', 'we-4.19', 'we-4.20', 'l1.2', 'lem-4.13', 'we-4.22'],
    },
    {
      id: 'ch4-arc-4',
      title: 'Arc 4: Binomial Expansion & Hensel Lifting Modulo p^k',
      subtitle: 'Lifting polynomial roots from mod p to higher prime powers',
      itemIds: ['lem-4.14', 'lem-4.15', 'thm-4.16'],
    },
  ],
  5: [
    {
      id: 'ch5-arc-1',
      title: 'Arc 1: Fermat Little Theorem & Primality Tests',
      subtitle: 'Power reduction modulo primes, pseudoprimes, and Fermat converse',
      itemIds: ['bridge-5.0', 'thm-5.1', 'def-5.2', 'thm-5.3', 'thm-5.20', 'we-5.17', 'we-5.23', 'l1.1', 'l1.5'],
    },
    {
      id: 'ch5-arc-2',
      title: 'Arc 2: Wilson Theorem & x^2 = -1 (mod p)',
      subtitle: 'Pairing inverses in (p - 1)! and the prime-power Wilson criterion',
      itemIds: ['bridge-5.1', 'thm-5.4', 'thm-5.5', 'thm-5.18', 'we-5.19', 'l1.2'],
    },
    {
      id: 'ch5-arc-3',
      title: 'Arc 3: Euler Totient, Euler Theorem & Carmichael lambda(n)',
      subtitle: 'Reduced residue counts, composite exponent reduction, and tight periods',
      itemIds: [
        'def-5.6',
        'lem-5.7',
        'thm-5.8',
        'thm-5.9',
        'thm-5.10',
        'lem-5.15',
        'lem-5.16',
        'thm-5.17',
        'thm-5.19',
        'we-5.18',
        'we-5.20',
        'we-5.21',
        'l1.3',
      ],
    },
    {
      id: 'ch5-arc-4',
      title: 'Arc 4: Binomial Congruences, Lucas & Power Sums',
      subtitle: 'Freshman Dream, Lucas digit theorem, Wolstenholme, and power sums',
      itemIds: ['lem-5.11', 'thm-5.12', 'thm-5.13', 'lem-5.14', 'we-5.22', 'l1.4'],
    },
  ],
  6: [
    {
      id: 'ch6-arc-1',
      title: 'Arc 1: Divisor Functions tau, sigma, and Pairing',
      subtitle: 'Prime-power divisor formulas, divisor products, and square criteria',
      itemIds: ['bridge-6.0', 'def-6.1', 'thm-6.2', 'thm-6.3', 'we-6.19', 'we-6.21', 'we-6.22', 'l1.1', 'l1.2', 'l1.4'],
    },
    {
      id: 'ch6-arc-2',
      title: 'Arc 2: Perfect, Mersenne & Fermat Numbers',
      subtitle: 'Euclid-Euler classification and prime-divisor constraints',
      itemIds: ['def-6.4', 'thm-6.5', 'thm-6.19', 'lem-6.6', 'thm-6.7', 'thm-6.20', 'we-6.23', 'l1.3'],
    },
    {
      id: 'ch6-arc-3',
      title: 'Arc 3: Multiplicative Functions & Divisor Sums',
      subtitle: 'Splitting arithmetic functions across coprime factors and divisor sums',
      itemIds: ['def-6.8', 'thm-6.9', 'thm-6.10', 'thm-6.18', 'we-6.17', 'we-6.18'],
    },
    {
      id: 'ch6-arc-4',
      title: 'Arc 4: Dirichlet Convolution, Mobius Inversion & Jacobi r_2',
      subtitle: 'Inclusion-exclusion inversion and counting sums of two squares',
      itemIds: [
        'bridge-6.1',
        'def-6.11',
        'thm-6.12',
        'def-6.13',
        'lem-6.14',
        'thm-6.15',
        'thm-6.16',
        'thm-6.17',
        'we-6.20',
        'l1.5',
      ],
    },
  ],
  7: [
    {
      id: 'ch7-arc-1',
      title: 'Arc 1: Floor Inequalities & Multiple Counting',
      subtitle: 'Bounding step functions, fractional parts, and counting multiples',
      itemIds: ['bridge-7.0', 'def-7.1', 'thm-7.2', 'lem-7.3', 'thm-7.4', 'we-7.12', 'we-7.20', 'l1.1', 'l1.2'],
    },
    {
      id: 'ch7-arc-2',
      title: 'Arc 2: Lattice Points & Dirichlet Hyperbola Method',
      subtitle: 'Counting grid points under lines, triangles, and hyperbolas',
      itemIds: ['bridge-7.1', 'lem-7.6', 'thm-7.7', 'we-7.15', 'l1.4', 'thm-7.8', 'we-7.16', 'thm-7.9', 'l1.5'],
    },
    {
      id: 'ch7-arc-3',
      title: 'Arc 3: Hermite, Beatty, Conjugates & Approximation',
      subtitle: 'Step-function identities, complementary spectra, and Dirichlet bounds',
      itemIds: ['thm-7.5', 'we-7.13', 'we-7.14', 'we-7.17', 'l1.3', 'thm-7.10', 'we-7.18', 'thm-7.11', 'we-7.19', 'thm-7.12'],
    },
  ],
  8: [
    {
      id: 'ch8-arc-1',
      title: 'Arc 1: Valuation Algebra & the Ultrametric Principle',
      subtitle: 'Exact prime-power exponents and tie-breaking sums',
      itemIds: ['bridge-8.0', 'def-8.1', 'thm-8.2', 'thm-8.3', 'lem-8.4', 'we-8.13', 'l1.5'],
    },
    {
      id: 'ch8-arc-2',
      title: 'Arc 2: Legendre Formula, Kummer Carries & Bertrand Postulate',
      subtitle: 'Factorials, binomial valuations in base p, and central binomial bounds',
      itemIds: ['bridge-8.1', 'thm-8.5', 'we-8.14', 'we-8.15', 'l1.1', 'l1.2', 'thm-8.6', 'we-8.16', 'l1.3', 'thm-8.13'],
    },
    {
      id: 'ch8-arc-3',
      title: 'Arc 3: Lifting the Exponent (LTE) & Zsigmondy',
      subtitle: 'Exact valuations of a^n - b^n, the p = 2 case, and primitive prime divisors',
      itemIds: ['lem-8.7', 'lem-8.8', 'thm-8.9', 'we-8.17', 'thm-8.10', 'we-8.18', 'l1.4', 'thm-8.11', 'we-8.19'],
    },
  ],
  9: [
    {
      id: 'ch9-arc-1',
      title: 'Arc 1: Multiplicative Order & Cyclotomic Divisors',
      subtitle: 'Exact period divisibility, order of powers, and prime divisors of a^n - 1',
      itemIds: ['bridge-9.0', 'def-9.1', 'thm-9.2', 'def-9.3', 'thm-9.4', 'thm-9.5', 'we-9.21', 'we-9.22', 'we-9.24', 'l1.1'],
    },
    {
      id: 'ch9-arc-2',
      title: 'Arc 2: Primitive Roots & Modular Indices',
      subtitle: 'Generators of (Z/nZ)*, discrete logarithms, and k-th power residues',
      itemIds: ['def-9.6', 'lem-9.7', 'thm-9.8', 'thm-9.9', 'def-9.10', 'thm-9.22', 'we-9.20', 'l1.5', 'l1.2'],
    },
    {
      id: 'ch9-arc-3',
      title: 'Arc 3: Quadratic Residues, Reciprocity & Character Sums',
      subtitle: 'Legendre and Jacobi symbols, Gauss Lemma, reciprocity, and point counts',
      itemIds: [
        'bridge-9.1',
        'def-9.11',
        'thm-9.12',
        'lem-9.13',
        'thm-9.14',
        'we-9.23',
        'thm-9.15',
        'we-9.25',
        'l1.3',
        'thm-9.20',
        'thm-9.21',
        'thm-9.23',
        'we-9.26',
        'we-9.27',
      ],
    },
    {
      id: 'ch9-arc-4',
      title: 'Arc 4: Sums of Two Squares & QR Applications',
      subtitle: 'Thue Lemma, Fermat two-square theorem, and non-residue applications',
      itemIds: ['thm-9.16', 'lem-9.17', 'thm-9.18', 'l1.4', 'thm-9.24'],
    },
  ],
  10: [
    {
      id: 'ch10-arc-1',
      title: 'Arc 1: Division, Factoring, GCD & the Divisibility Law',
      subtitle: 'Euclidean division in polynomials, Bezout resultants, and (a - b) | (P(a) - P(b))',
      itemIds: [
        'bridge-10.0',
        'def-10.1',
        'thm-10.2',
        'thm-10.3',
        'thm-10.23',
        'lem-10.20',
        'thm-10.4',
        'we-10.24',
        'l1.1',
      ],
    },
    {
      id: 'ch10-arc-2',
      title: 'Arc 2: Roots, F_p[X] & Integer-Valued Polynomials',
      subtitle: 'Vieta relations, Lagrange root bound, finite-field interpolation, and binomial bases',
      itemIds: [
        'bridge-10.1',
        'thm-10.5',
        'we-10.26',
        'thm-10.6',
        'l1.3',
        'thm-10.7',
        'thm-10.8',
        'we-10.25',
        'l1.2',
        'def-10.9',
        'thm-10.10',
        'thm-10.11',
        'we-10.27',
        'l1.4',
      ],
    },
    {
      id: 'ch10-arc-3',
      title: 'Arc 3: Irreducibility, Gauss, Eisenstein & Cyclotomics',
      subtitle: 'Content lemma, Eisenstein shifts, and cyclotomic polynomial prime factors',
      itemIds: ['def-10.13', 'lem-10.14', 'thm-10.15', 'we-10.28', 'l1.5', 'thm-10.16', 'thm-10.24'],
    },
    {
      id: 'ch10-arc-4',
      title: 'Arc 4: Algebraic Integers, Schur & Prime Divisors of Values',
      subtitle: 'Minimal polynomials, Schur theorem, and bounding prime divisors of P(n)',
      itemIds: ['def-10.17', 'thm-10.18', 'thm-10.19', 'we-10.29', 'thm-10.25', 'thm-10.12', 'thm-10.22', 'we-10.30', 'we-10.31'],
    },
  ],
  11: [
    {
      id: 'ch11-arc-1',
      title: 'Arc 1: Factoring, SFFT & Modular Obstructions',
      subtitle: 'Turning equations into divisor lists and ruling out solutions mod m',
      itemIds: ['bridge-11.0', 'thm-11.1', 'def-11.2', 'we-11.16', 'l1.5', 'l1.1', 'we-11.18'],
    },
    {
      id: 'ch11-arc-2',
      title: 'Arc 2: Ordering & Polynomial Square Squeezing',
      subtitle: 'Bounding variables by size and trapping values between consecutive squares',
      itemIds: ['lem-11.3', 'thm-11.4', 'we-11.17', 'l1.2'],
    },
    {
      id: 'ch11-arc-3',
      title: 'Arc 3: Pythagorean Triples, Fermat Descent & Sums of Squares',
      subtitle: 'Parametrizing triples, infinite descent, and three- or four-square theorems',
      itemIds: [
        'def-11.5',
        'lem-11.6',
        'thm-11.7',
        'lem-11.8',
        'we-11.19',
        'thm-11.9',
        'thm-11.10',
        'we-11.20',
        'l1.3',
        'thm-11.18',
        'thm-11.17',
      ],
    },
    {
      id: 'ch11-arc-4',
      title: 'Arc 4: Vieta Jumping',
      subtitle: 'Root-flipping descent along quadratic families',
      itemIds: ['bridge-11.1', 'thm-11.11', 'we-11.21'],
    },
    {
      id: 'ch11-arc-5',
      title: 'Arc 5: Pell Equation, Farey Fractions & Continued Fractions',
      subtitle: 'Farey mediants, convergent approximations, and Pell solution generators',
      itemIds: [
        'def-11.12',
        'thm-11.14',
        'thm-11.15',
        'thm-11.20',
        'thm-11.19',
        'thm-11.16',
        'we-11.22',
        'we-11.23',
        'l1.4',
      ],
    },
  ],
};

/**
 * Groups a chapter's items into thematic Study Arcs (for Chapters 1-11), followed by
 * Exam Practice (L2) and Olympiad Challenges (L3). Any item not listed explicitly in an
 * arc falls back cleanly so no item can ever be omitted. Chapter 12 uses its reference group.
 */
export function groupChapterStudyArcs(chapter: number, items: readonly ProofSummary[]): StudyArcGroup[] {
  const definitions = CHAPTER_STUDY_ARCS[chapter];
  if (!definitions || definitions.length === 0) {
    return groupChapterLearningPath([...items]).map(stage => ({
      id: stage.id,
      title: stage.title,
      subtitle: stage.subtitle,
      kind: stage.id === 'reference' ? 'reference' : 'arc',
      items: stage.items,
    }));
  }

  const byId = new Map<string, ProofSummary>();
  for (const item of items) {
    byId.set(item.id, item);
  }

  const placed = new Set<string>();
  const groups: StudyArcGroup[] = [];

  for (const def of definitions) {
    const arcItems: ProofSummary[] = [];
    for (const id of def.itemIds) {
      const match = byId.get(id);
      if (match && !placed.has(id)) {
        arcItems.push(match);
        placed.add(id);
      }
    }
    if (arcItems.length > 0) {
      groups.push({
        id: def.id,
        title: def.title,
        subtitle: def.subtitle,
        kind: 'arc',
        items: arcItems,
      });
    }
  }

  const remainingCore: ProofSummary[] = [];
  const examItems: ProofSummary[] = [];
  const olympiadItems: ProofSummary[] = [];

  for (const item of items) {
    if (placed.has(item.id)) continue;
    placed.add(item.id);
    if (item.kind === 'L2') {
      examItems.push(item);
    } else if (item.kind === 'L3') {
      olympiadItems.push(item);
    } else {
      remainingCore.push(item);
    }
  }

  if (remainingCore.length > 0) {
    groups.push({
      id: `ch${chapter}-additional`,
      title: 'Additional Chapter Topics',
      subtitle: 'Extra chapter material outside the primary arcs',
      kind: 'arc',
      items: remainingCore,
    });
  }

  if (examItems.length > 0) {
    groups.push({
      id: `ch${chapter}-exam-practice`,
      title: 'Exam Practice (L2 PYQs)',
      subtitle: 'Timed past-paper problems spanning all arcs in this chapter',
      kind: 'exam',
      items: examItems,
    });
  }

  if (olympiadItems.length > 0) {
    groups.push({
      id: `ch${chapter}-olympiad`,
      title: 'Olympiad Challenges (L3)',
      subtitle: 'Multi-idea contest proofs combining techniques across chapters',
      kind: 'olympiad',
      items: olympiadItems,
    });
  }

  return groups;
}

/**
 * Returns a chapter's items in either thematic Study Arcs order or canonical Book Order.
 */
export function getOrderedChapterItems(
  chapter: number,
  items: readonly ProofSummary[],
  mode: StudyOrderMode
): ProofSummary[] {
  if (mode === 'book') {
    return [...items];
  }
  return groupChapterStudyArcs(chapter, items).flatMap(group => group.items);
}

/**
 * Returns the full catalog ordered by chapter and active StudyOrderMode.
 */
export function getOrderedCatalogItems(
  allItems: readonly ProofSummary[],
  mode: StudyOrderMode
): ProofSummary[] {
  if (mode === 'book') {
    return [...allItems];
  }
  const chapters = new Map<number, ProofSummary[]>();
  const chapterOrder: number[] = [];
  for (const item of allItems) {
    let list = chapters.get(item.chapter);
    if (!list) {
      list = [];
      chapters.set(item.chapter, list);
      chapterOrder.push(item.chapter);
    }
    list.push(item);
  }
  const ordered: ProofSummary[] = [];
  for (const chapter of chapterOrder) {
    ordered.push(...getOrderedChapterItems(chapter, chapters.get(chapter)!, 'arcs'));
  }
  return ordered;
}
