import {
  AlertTriangle,
  ArrowUpRight,
  Compass,
  Maximize2,
  Minimize2,
  MousePointerClick,
  Play,
  RotateCcw,
  Sparkles,
  StickyNote,
  X,
} from 'lucide-react';
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { findProofItemByContentId } from '../../data/catalogIndex';
import type { ContentId } from '../../data/contentIdentity';
import type { ProofSummary } from '../../data/types';
import { MathBlock, MathText } from '../MathText';

const FOCUS_RING_CLASS =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]';

const STAGE_W = 1200;
const STAGE_H = 486;

type NodeId =
  | 'induction'
  | 'induction-domino'
  | 'induction-def'
  | 'strong-induction'
  | 'strong-use'
  | 'weak-induction'
  | 'weak-use'
  | 'wop'
  | 'wop-sets'
  | 'wop-def'
  | 'wop-fails-real'
  | 'wop-use'
  | 'descent'
  | 'descent-criminal'
  | 'descent-def'
  | 'descent-use'
  | 'equiv'
  | 'theorems';

type ToneKey = 'blue' | 'violet' | 'gold' | 'green' | 'accent';

interface NodeDetail {
  id: NodeId;
  eyebrow: string;
  title: string;
  tone: ToneKey;
  summary: string;
  formulaLabel?: string;
  formulas?: string[];
  workedTitle?: string;
  workedSetup?: string;
  workedMath?: string[];
  workedConclusion?: string;
  guard?: string;
  showDominoVisualizer?: boolean;
}

const PILLAR_PAGE_LINKS: Partial<
  Record<NodeId, { cid: ContentId; shortLabel: string; buttonLabel: string }>
> = {
  induction: {
    cid: '1/thm-1.2',
    shortLabel: 'Go to',
    buttonLabel: 'Go to Thm 1.2 · Finite Induction',
  },
  wop: {
    cid: '1/def-1.1',
    shortLabel: 'Go to',
    buttonLabel: 'Go to Def 1.1 · Well-Ordering Principle',
  },
  descent: {
    cid: '1/thm-1.2b',
    shortLabel: 'Go to',
    buttonLabel: 'Go to Thm 1.2b · Minimal Criminal & Descent',
  },
};

const TONE_VARS: Record<ToneKey, { stroke: string; soft: string; border: string; text: string }> = {
  blue: {
    stroke: 'var(--blue)',
    soft: 'var(--blue-soft)',
    border: 'color-mix(in srgb, var(--blue) 45%, var(--island-border))',
    text: 'var(--blue)',
  },
  violet: {
    stroke: 'var(--violet)',
    soft: 'var(--violet-soft)',
    border: 'color-mix(in srgb, var(--violet) 45%, var(--island-border))',
    text: 'var(--violet)',
  },
  gold: {
    stroke: 'var(--gold)',
    soft: 'var(--gold-soft)',
    border: 'color-mix(in srgb, var(--gold) 48%, var(--island-border))',
    text: 'var(--gold)',
  },
  green: {
    stroke: 'var(--green)',
    soft: 'var(--green-soft)',
    border: 'color-mix(in srgb, var(--green) 45%, var(--island-border))',
    text: 'var(--green)',
  },
  accent: {
    stroke: 'var(--accent)',
    soft: 'var(--accent-soft)',
    border: 'var(--accent-border)',
    text: 'var(--accent)',
  },
};

const NODE_DETAILS: Record<NodeId, NodeDetail> = {
  theorems: {
    id: 'theorems',
    eyebrow: 'Shared Foundation · Chapters 1 to 11',
    title: 'Elementary Number Theory Theorems',
    tone: 'accent',
    summary:
      'Induction, the Well-Ordering Principle (WOP), and Infinite Descent are three views of the same discrete lower-bound property of $\\mathbb{Z}_{\\ge 0}$. Pick whichever view matches the structure of the problem: forward stepping for weak induction, divisor splitting for strong induction, minimal positive witness for WOP, or shrinking solutions for descent.',
  },
  equiv: {
    id: 'equiv',
    eyebrow: 'Logical Equivalence Cycle',
    title: 'Induction ≡ WOP ≡ Infinite Descent',
    tone: 'accent',
    summary:
      'All three proof methods prove the exact same theorems over $\\mathbb{Z}_{\\ge 0}$ because each implies the next in a closed loop.',
    formulaLabel: 'The Equivalence Loop',
    formulas: [
      '\\text{WOP} \\implies \\text{Strong Induction} \\implies \\text{Weak Induction} \\implies \\text{Infinite Descent} \\implies \\text{WOP}',
    ],
    workedTitle: 'How the loop closes in one paragraph',
    workedSetup:
      'Assume WOP and suppose $P(n)$ satisfies Strong Induction yet fails for some $n$. Let $S = \\{n \\ge n_0 : P(n) \\text{ is false}\\}$. By WOP, $S$ has a least element $m = \\min(S)$:',
    workedMath: [
      'm > n_0 \\;\\text{ and }\\; \\forall k \\in [n_0, m - 1],\\; P(k) \\text{ holds} \\implies P(m) \\text{ holds} \\implies m \\notin S \\; (\\bot)',
    ],
    workedConclusion:
      'Conversely, if a nonempty $S \\subseteq \\mathbb{Z}_{\\ge 0}$ had no least element, then picking $x_0 \\in S$ would let you choose $x_1 \\in S$ with $0 \\le x_1 < x_0$, generating an infinite strictly decreasing sequence in $\\mathbb{Z}_{\\ge 0}$.',
  },
  induction: {
    id: 'induction',
    eyebrow: 'Pillar 1 · Forward Domino Method',
    title: 'Mathematical Induction (Weak & Strong)',
    tone: 'blue',
    summary:
      'Induction builds truth upward from a base case $n_0$. Clicking this node opens its domino-effect visualization, formal definition, and its two working forms: Weak Induction ($n - 1 \\to n$) and Strong Induction (assume every $k < n$ at once).',
    formulaLabel: 'Core Forward Principle',
    formulas: [
      '\\text{Base case } P(n_0) \\;\\land\\; \\text{Inductive bridge to } P(n) \\implies \\forall n \\ge n_0,\\; P(n)',
    ],
    guard:
      'Both variants require checking enough base cases so the inductive step never reaches below $n_0$.',
  },
  'induction-domino': {
    id: 'induction-domino',
    eyebrow: 'Visual Intuition · Induction',
    title: 'The Domino Effect',
    tone: 'blue',
    summary:
      'Line up infinitely many dominoes labeled $P(1), P(2), P(3), \\dots$. The base case $P(1)$ pushes the first domino over; the inductive step $P(k) \\implies P(k + 1)$ guarantees every domino sits close enough to knock over the next one. Test all three modes below to see why BOTH ingredients are indispensable.',
    showDominoVisualizer: true,
    guard:
      'A classic false proof ("all horses are the same color") has a valid base case $P(1)$ and a step that works for $n \\ge 3$, yet breaks at the link $P(1) \\implies P(2)$ because two 1-element sets have empty overlap.',
  },
  'induction-def': {
    id: 'induction-def',
    eyebrow: 'Formal Definition · Induction',
    title: 'Definition of Mathematical Induction',
    tone: 'blue',
    summary:
      'A subset $T \\subseteq \\mathbb{Z}_{\\ge n_0}$ (the set of integers where statement $P(n)$ holds) equals all of $\\mathbb{Z}_{\\ge n_0}$ whenever $T$ contains the base $n_0$ and is closed under moving forward.',
    formulaLabel: 'Two Equivalent Inductive Steps',
    formulas: [
      '\\text{Weak: } P(n_0) \\;\\land\\; \\forall n \\ge n_0,\\;\\bigl(P(n) \\implies P(n + 1)\\bigr)',
      '\\text{Strong: } P(n_0) \\;\\land\\; \\forall n > n_0,\\;\\bigl((\\forall k \\in [n_0, n - 1],\\; P(k)) \\implies P(n)\\bigr)',
    ],
    guard:
      'Weak and Strong Induction have identical logical power; Strong Induction simply unpacks the entire prefix $P(n_0), \\dots, P(n - 1)$ at once so multiplicative splits $n = ab$ work directly.',
  },
  'strong-induction': {
    id: 'strong-induction',
    eyebrow: 'Induction Variant · Multiplicative & Splitting Proofs',
    title: 'Strong Induction',
    tone: 'blue',
    summary:
      'Instead of assuming only the single predecessor $P(n - 1)$, Strong Induction assumes $P(k)$ for every integer $k$ with $n_0 \\le k < n$. Use it whenever a problem splits $n$ into smaller pieces $a, b < n$ (such as factoring $n = ab$ or dividing by a base $b$).',
    formulaLabel: 'Strong Induction Schema',
    formulas: [
      'P(n_0) \\;\\text{ and }\\; \\Bigl(\\forall k \\in [n_0, n - 1],\\; P(k)\\Bigr) \\implies P(n) \\quad\\Longrightarrow\\quad \\forall n \\ge n_0,\\; P(n)',
    ],
    guard:
      'Verify that the smaller pieces $a, b$ actually lie in $[n_0, n - 1]$ (for example, $n = ab$ requires $a, b \\ge 2$ when $n_0 = 2$).',
  },
  'strong-use': {
    id: 'strong-use',
    eyebrow: 'Strong Induction · Applications',
    title: 'Every Integer n ≥ 2 Factors into Primes (FTA Existence)',
    tone: 'blue',
    summary:
      'Knowing only that $n - 1$ factors into primes tells you nothing about $n = 12$. Strong Induction unlocks factoring immediately because composite $n = ab$ gives strictly smaller factors $2 \\le a, b < n$.',
    workedTitle: 'Worked Proof: Existence in Fundamental Theorem of Arithmetic',
    workedSetup:
      'Let $P(n)$ be the statement that $n$ is a prime or a product of primes. Base case $P(2)$ holds because $2$ is prime. Now assume $P(k)$ holds for every $2 \\le k < n$:',
    workedMath: [
      '\\text{If } n \\text{ is prime, } P(n) \\text{ holds immediately.}',
      '\\text{If } n \\text{ is composite, write } n = ab \\text{ with } 2 \\le a, b < n.',
      '\\text{By Strong IH, } a = p_1\\cdots p_r \\text{ and } b = q_1\\cdots q_s \\implies n = p_1\\cdots p_r q_1\\cdots q_s.',
    ],
    workedConclusion:
      'Notice why Weak Induction stalls here: $a$ and $b$ are far below $n - 1$, so you need the full prefix $P(2), \\dots, P(n - 1)$.',
  },
  'weak-induction': {
    id: 'weak-induction',
    eyebrow: 'Induction Variant · Step-by-Step +1 Proofs',
    title: 'Weak Induction',
    tone: 'violet',
    summary:
      'Weak (ordinary) induction moves one rung at a time from $P(n)$ to $P(n + 1)$. Use it whenever incrementing by $1$ creates a clean algebraic relation, such as binomial expansion $(a + 1)^p$, telescoping sums, or recursive bounds.',
    formulaLabel: 'Weak Induction Schema',
    formulas: [
      'P(n_0) \\;\\text{ and }\\; \\forall n \\ge n_0,\\;\\bigl(P(n) \\implies P(n + 1)\\bigr) \\quad\\Longrightarrow\\quad \\forall n \\ge n_0,\\; P(n)',
    ],
    guard:
      'Make sure the base $n_0$ matches the domain (often $n_0 = 0$ or $n_0 = 1$) and check that the $n \\to n + 1$ step works even for $n = n_0$.',
  },
  'weak-use': {
    id: 'weak-use',
    eyebrow: 'Weak Induction · Applications',
    title: 'Fermat Little Theorem via (a + 1)ᵖ ≡ aᵖ + 1 (mod p)',
    tone: 'violet',
    summary:
      'Stepping $a \\to a + 1$ matches the binomial theorem cleanly, so Weak Induction proves $a^p \\equiv a \\pmod p$ for every integer $a \\ge 0$ in three lines.',
    workedTitle: 'Worked Proof: Binomial Induction Proof of Fermat Little Theorem',
    workedSetup:
      'Fix a prime $p$. Base case $a = 0$: $0^p = 0 \\equiv 0 \\pmod p$. Assume $a^p \\equiv a \\pmod p$ and expand $(a + 1)^p$:',
    workedMath: [
      '(a + 1)^p = a^p + \\sum_{k=1}^{p-1} \\binom{p}{k} a^k + 1 \\equiv a^p + 0 + 1 \\pmod{p}',
      '\\equiv a + 1 \\pmod{p} \\quad \\text{(since } p \\mid \\binom{p}{k} \\text{ for } 1 \\le k \\le p - 1\\text{)}',
    ],
    workedConclusion:
      'Only the single predecessor $P(a)$ was needed to prove $P(a + 1)$, making Weak Induction the sharpest fit.',
  },
  wop: {
    id: 'wop',
    eyebrow: 'Pillar 2 · Minimal Positive Witness',
    title: 'Well-Ordering Principle (WOP)',
    tone: 'gold',
    summary:
      'WOP lets you grab the smallest element of any nonempty set of nonnegative integers directly, without constructing a sequence first. Click WOP to explore its definition, why it fails in $\\mathbb{R}_{>0}$, which other sets are well-ordered, and how it proves Bezout Identity.',
    formulaLabel: 'Well-Ordering Axiom',
    formulas: [
      'S \\subseteq \\mathbb{Z}_{\\ge 0},\\; S \\neq \\emptyset \\implies \\exists\\, m \\in S \\text{ with } m \\le x \\; (\\forall x \\in S)',
    ],
    guard:
      'Always verify BOTH hypotheses before invoking $\\min(S)$: (1) $S$ is nonempty, and (2) $S$ lies in $\\mathbb{Z}_{\\ge 0}$ (discrete and bounded below).',
  },
  'wop-sets': {
    id: 'wop-sets',
    eyebrow: 'Domain Check · Well-Ordering',
    title: 'Does ℤ>0 Matter? Other Well-Ordered Sets',
    tone: 'gold',
    summary:
      'No: $\\mathbb{Z}_{>0}$ is NOT the only set where WOP holds. What actually matters is that the ordered set $(X, <)$ is well-ordered, meaning it contains no infinite strictly decreasing chain $x_0 > x_1 > x_2 > \\dots$.',
    formulaLabel: 'Sets Where WOP Works vs. Sets Where WOP Fails',
    formulas: [
      '\\text{Works: } \\mathbb{Z}_{\\ge -5}, \\quad \\{1, 4, 7, 10, \\dots\\}, \\quad \\frac{1}{2}\\mathbb{Z}_{\\ge 0}, \\quad \\Bigl\\{1 - \\frac{1}{n} : n \\ge 1\\Bigr\\} \\cup \\{1\\}, \\quad (\\mathbb{Z}_{\\ge 0}^2, <_{\\text{lex}})',
      '\\text{Fails: } \\mathbb{Z} \\; (-1 > -2 > \\dots), \\quad \\mathbb{Q}_{>0}, \\quad \\mathbb{R}_{>0}, \\quad \\Bigl\\{\\frac{1}{n} : n \\ge 1\\Bigr\\} \\; (1 > 1/2 > 1/3 > \\dots)',
    ],
    workedTitle: 'Subtle contrast: {1 - 1/n} works, while {1/n} fails',
    workedSetup:
      'Compare two bounded subsets of $[0, 1]$ with infinitely many points:',
    workedMath: [
      'A = \\Bigl\\{1 - \\frac{1}{n} : n \\ge 1\\Bigr\\} = \\{0, 1/2, 2/3, 3/4, \\dots\\} \\quad \\text{(strictly increasing: every nonempty subset has a min)}',
      'B = \\Bigl\\{\\frac{1}{n} : n \\ge 1\\Bigr\\} = \\{1, 1/2, 1/3, 1/4, \\dots\\} \\quad \\text{(strictly decreasing: } B \\text{ itself has NO minimum)}',
    ],
    workedConclusion:
      'Even a set with a limit point ($1$ for $A \\cup \\{1\\}$) can be well-ordered if points only accumulate from below, never from above. In number theory, we map measures into $\\mathbb{Z}_{\\ge 0}$ (or lexicographic pairs $\\mathbb{Z}_{\\ge 0}^2$) because every step down drops by at least $1$.',
  },
  'wop-def': {
    id: 'wop-def',
    eyebrow: 'Formal Definition · WOP',
    title: 'Definition of the Well-Ordering Principle',
    tone: 'gold',
    summary:
      'Every nonempty subset $S \\subseteq \\mathbb{Z}_{\\ge 0}$ contains a least element $m = \\min(S)$. Discreteness and the lower bound at $0$ are both essential.',
    formulaLabel: 'Axiom & Failure Contrasts',
    formulas: [
      'S \\subseteq \\mathbb{Z}_{\\ge 0},\\; S \\neq \\emptyset \\implies \\exists\\, m \\in S,\\; \\forall x \\in S,\\; m \\le x',
      '\\text{Fails on } (0, 1) \\subset \\mathbb{R}_{>0} \\; (1/2 > 1/4 > 1/8 > \\dots) \\quad \\text{and on } \\mathbb{Z} \\; (-1 > -2 > \\dots)',
    ],
    guard:
      'In exam proofs, explicitly exhibit one concrete member of $S$ (like $a^2 + b^2 \\in S$ in Bezout) to prove $S \\neq \\emptyset$ before taking $m = \\min(S)$.',
  },
  'wop-fails-real': {
    id: 'wop-fails-real',
    eyebrow: 'Counterexample · Real Numbers',
    title: 'Why WOP Fails in ℝ>0 (Infimum vs. Minimum)',
    tone: 'gold',
    summary:
      'The positive reals $\\mathbb{R}_{>0}$ are bounded below by $0$, yet WOP fails immediately because $\\mathbb{R}_{>0}$ is dense: between $0$ and any candidate smallest element $x > 0$, you can always insert a strictly smaller positive real.',
    formulaLabel: 'Halving Kills Any Proposed Minimum',
    formulas: [
      '\\text{Candidate } x \\in \\mathbb{R}_{>0} \\implies 0 < \\frac{x}{2} < x \\implies \\frac{x}{2} \\in \\mathbb{R}_{>0} \\implies x \\text{ is NOT minimal}',
      '\\inf(0, 1) = 0 \\notin (0, 1) \\quad \\Longrightarrow \\quad \\min(0, 1) \\text{ does not exist}',
    ],
    workedTitle: 'Why ℤ≥0 survives while ℝ>0 breaks',
    workedSetup:
      'In $\\mathbb{Z}_{\\ge 0}$, distinct elements sit at least $1$ unit apart. Starting from any $x_0 \\in S \\subseteq \\mathbb{Z}_{\\ge 0}$, every strictly smaller element satisfies $x_{k+1} \\le x_k - 1$:',
    workedMath: [
      'x_0 > x_1 > x_2 > \\dots \\ge 0 \\implies \\text{at most } x_0 \\text{ downward steps are possible}',
    ],
    workedConclusion:
      'In $\\mathbb{R}_{>0}$, step sizes can shrink by half forever ($1 > 1/2 > 1/4 > 1/8 > \\dots$), so an infimum ($0$) exists by completeness, but a minimum belonging to the set need not exist.',
    guard:
      'Never apply WOP to a set of positive real numbers or rational numbers unless you first clear denominators or scale into $\\mathbb{Z}_{\\ge 0}$.',
  },
  'wop-use': {
    id: 'wop-use',
    eyebrow: 'WOP · Applications',
    title: 'Bezout Identity: gcd(a, b) = min{ax + by > 0}',
    tone: 'gold',
    summary:
      'Instead of tracking Euclidean remainders step by step, WOP captures the greatest common divisor all at once as the smallest positive linear combination of $a$ and $b$.',
    workedTitle: 'Worked Proof: Minimal-Element Proof of Bezout Identity',
    workedSetup:
      'Let $a, b \\in \\mathbb{Z}$ not both zero, and define $S = \\{ax + by > 0 : x, y \\in \\mathbb{Z}\\}$. Because $a^2 + b^2 = a(a) + b(b) > 0$, $S$ is a nonempty subset of $\\mathbb{Z}_{>0}$, so WOP gives $d = \\min(S) = ax_0 + by_0$:',
    workedMath: [
      'a = dq + r \\; (0 \\le r < d) \\implies r = a(1 - qx_0) + b(-qy_0)',
      'r > 0 \\implies r \\in S \\text{ with } r < d = \\min(S) \\; (\\bot) \\implies r = 0 \\implies d \\mid a',
    ],
    workedConclusion:
      'By symmetry $d \\mid b$, and any common divisor $c \\mid a, b$ divides $ax_0 + by_0 = d$, proving $d = \\gcd(a, b) = ax_0 + by_0$.',
  },
  descent: {
    id: 'descent',
    eyebrow: 'Pillar 3 · Shrinking-Solution Contradiction',
    title: 'Fermat Method of Infinite Descent',
    tone: 'green',
    summary:
      'Infinite Descent proves that an equation has NO positive integer solutions (or forces a minimal solution onto a boundary). Click Infinite Descent to inspect its formal structure, why it is called the Minimal Criminal, and its signature proofs.',
    formulaLabel: 'Descent Contradiction Pattern',
    formulas: [
      '\\text{Pick minimal } x_0 \\in \\mathbb{Z}_{>0} \\quad\\longrightarrow\\quad \\text{Build } 0 < x_1 < x_0 \\quad\\longrightarrow\\quad \\text{Contradiction } (\\bot)',
    ],
    guard:
      'Never skip the positivity check $x_1 > 0$: if $x_1 = 0$ is allowed, descent stops cleanly at $0$ instead of giving a contradiction (which is how Vieta Jumping reaches $k = x^2$).',
  },
  'descent-criminal': {
    id: 'descent-criminal',
    eyebrow: 'Olympiad Nickname · Infinite Descent & WOP',
    title: 'Why It Is Famously Called the "Minimal Criminal"',
    tone: 'green',
    summary:
      'Mathematicians nickname the least-counterexample form of Infinite Descent the Minimal Criminal method because it puts the smallest offender on trial and exposes an even smaller accomplice.',
    formulaLabel: 'The Four-Step Courtroom Script',
    formulas: [
      '\\text{1. Suppose "criminals" exist (set } C \\subseteq \\mathbb{Z}_{>0},\\; C \\neq \\emptyset \\text{)}',
      '\\text{2. Arrest the Minimal Criminal } m = \\min(C) \\;\\text{(every } 1 \\le k < m \\text{ is law-abiding)}',
      '\\text{3. Use } m \\text{ to construct an accomplice } m_1 \\in C \\text{ with } 0 < m_1 < m',
      '\\text{4. Contradiction: } m \\text{ was not minimal} \\implies C = \\emptyset \\text{ (zero criminals exist)}',
    ],
    workedTitle: 'Famous "Minimal Criminal" arrests in this book',
    workedSetup:
      'Each descent proof chooses a specific positive integer size to minimize:',
    workedMath: [
      '\\text{FTA Uniqueness (Thm 2.7): minimize the smallest integer } m \\ge 2 \\text{ with two distinct factorizations}',
      '\\text{FLT } n = 4 \\text{ (Thm 11.9): minimize the hypotenuse } z \\text{ in } x^4 + y^4 = z^2',
      '\\text{Vieta Jumping (Thm 11.11): minimize } a + b \\text{ until the criminal lands on } y = 0',
    ],
    workedConclusion:
      'Framing Infinite Descent as arresting the Minimal Criminal stops you from writing vague "repeat forever" hand-waving and turns the entire proof into one sharp single-step contradiction.',
  },
  'descent-def': {
    id: 'descent-def',
    eyebrow: 'Formal Definition · Infinite Descent',
    title: 'Definition of Infinite Descent',
    tone: 'green',
    summary:
      'Because no strictly decreasing infinite sequence $x_0 > x_1 > x_2 > \\dots > 0$ exists in $\\mathbb{Z}_{>0}$, showing that every positive solution yields a strictly smaller positive solution proves no positive solution can exist.',
    formulaLabel: 'Two Equivalent Formulations',
    formulas: [
      '\\text{WOP Form: choose minimal } x_0 \\in S \\subseteq \\mathbb{Z}_{>0},\\; \\text{produce } x_1 \\in S \\text{ with } 0 < x_1 < x_0 \\implies S = \\emptyset',
      '\\text{Sequence Form: } x_0 > x_1 > x_2 > \\dots \\text{ in } \\mathbb{Z}_{>0} \\text{ is impossible}',
    ],
    guard:
      'Always state which exact positive integer measure is minimized (e.g., denominator $b$, hypotenuse $z$, sum $a + b$, or norm $x^2 + y^2$) and prove the new measure stays strictly positive.',
  },
  'descent-use': {
    id: 'descent-use',
    eyebrow: 'Infinite Descent · Applications',
    title: 'Irrationality of √2 (and Fermat Last Theorem for n = 4)',
    tone: 'green',
    summary:
      'Assuming a solution with smallest positive denominator $b$ produces an even smaller positive denominator $b/2$, colliding directly with Well-Ordering.',
    workedTitle: 'Worked Proof: Infinite Descent on √2 = a / b',
    workedSetup:
      'Suppose $\\sqrt{2} = a / b$ with $a, b \\in \\mathbb{Z}_{>0}$, and choose the representation with minimal positive denominator $b$:',
    workedMath: [
      'a^2 = 2b^2 \\implies 2 \\mid a^2 \\implies a = 2a_1 \\quad (a_1 \\in \\mathbb{Z}_{>0})',
      '4a_1^2 = 2b^2 \\implies b^2 = 2a_1^2 \\implies b = 2b_1 \\quad (0 < b_1 = b/2 < b)',
      '\\sqrt{2} = \\frac{a_1}{b_1} \\;\\text{ with }\\; 0 < b_1 < b \\implies \\text{contradicts minimality of } b',
    ],
    workedConclusion:
      'The exact same minimal-solution pattern scales up to prove Fermat Last Theorem for $n = 4$ ($x^4 + y^4 = z^2$), $x^2 + y^2 = pz^2$, Lagrange Four-Square Theorem, and IMO 1988 Problem 6 (Vieta Jumping).',
  },
};

type DominoScenario = 'valid' | 'no-base' | 'broken-link';

/** Interactive Domino Chain visualizer inside the Detail Inspector for the "Domino Effect" node. */
const DominoVisualizer = memo(function DominoVisualizer() {
  const [scenario, setScenario] = useState<DominoScenario>('valid');
  const [fallenCount, setFallenCount] = useState<number>(0);
  const timerRef = useRef<number | null>(null);
  const totalDominoes = 7;

  const stopAnim = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => stopAnim, [stopAnim]);

  const handleSelectScenario = (next: DominoScenario) => {
    stopAnim();
    setScenario(next);
    setFallenCount(0);
  };

  const handleTopple = () => {
    stopAnim();
    if (scenario === 'no-base') {
      setFallenCount(0);
      return;
    }
    const maxFall = scenario === 'broken-link' ? 3 : totalDominoes;
    setFallenCount(1);
    let cur = 1;
    timerRef.current = window.setInterval(() => {
      cur += 1;
      if (cur > maxFall) {
        stopAnim();
        return;
      }
      setFallenCount(cur);
    }, 190);
  };

  const statusText =
    scenario === 'valid'
      ? fallenCount === totalDominoes
        ? 'Base P(1) pushed + every link P(k) ⇒ P(k+1) holds: all dominoes fall forever.'
        : 'Click Push P(1) to trigger the domino chain across every k ≥ 1.'
      : scenario === 'no-base'
        ? 'Every link P(k) ⇒ P(k+1) is intact, yet without pushing base P(1) not a single domino falls.'
        : fallenCount >= 3
          ? 'Chain stops dead at P(3): missing link P(3) ⇒ P(4) leaves every domino from P(4) onward standing.'
          : 'Push P(1) to see what happens when one inductive link (P(3) ⇒ P(4)) fails.';

  return (
    <div
      id="dominoVisualizer"
      className="rounded-xl px-3.5 sm:px-4 py-3.5 border border-[var(--blue)]/35 bg-[var(--bg)] space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap" role="tablist" aria-label="Domino induction mode">
          {(
            [
              { id: 'valid', label: 'Valid Induction' },
              { id: 'no-base', label: 'No Base Case' },
              { id: 'broken-link', label: 'Broken Step (3 ⇏ 4)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={scenario === tab.id}
              onClick={() => handleSelectScenario(tab.id)}
              className={`px-2.5 py-1 rounded-lg border text-[11.5px] font-semibold transition cursor-pointer ${FOCUS_RING_CLASS} ${
                scenario === tab.id
                  ? 'bg-[var(--blue-soft)] border-[var(--blue)] text-[var(--blue)]'
                  : 'bg-[var(--chip-bg)] border-[var(--chip-border)] text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleTopple}
            className={`tool-btn active text-[11.5px] ${FOCUS_RING_CLASS}`}
          >
            <Play size={12} />
            <span>Push P(1)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              stopAnim();
              setFallenCount(0);
            }}
            className={`tool-btn border border-[var(--chip-border)] text-[11.5px] ${FOCUS_RING_CLASS}`}
            aria-label="Reset dominoes"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      {/* SVG Domino Track */}
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 640 120"
          className="w-full min-w-[440px] max-w-[640px] mx-auto block"
          role="img"
          aria-label="Interactive domino chain demonstrating mathematical induction"
        >
          {/* Baseline floor */}
          <line
            x1="20"
            y1="96"
            x2="620"
            y2="96"
            stroke="var(--island-border)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Base-case push arrow */}
          <g opacity={scenario === 'no-base' ? 0.3 : 1}>
            <path
              d="M 24 54 L 54 54 M 46 47 L 55 54 L 46 61"
              fill="none"
              stroke={scenario === 'no-base' ? 'var(--red)' : 'var(--blue)'}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {scenario === 'no-base' && (
              <path
                d="M 32 45 L 48 63 M 48 45 L 32 63"
                stroke="var(--red)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            )}
          </g>

          {/* Dominoes P(1) .. P(7) */}
          {Array.from({ length: totalDominoes }, (_, idx) => {
            const gapShift = scenario === 'broken-link' && idx >= 3 ? 28 : 0;
            const bx = 76 + idx * 70 + gapShift;
            const fallen = idx < fallenCount;
            const tiltDeg = fallen ? (idx === fallenCount - 1 && scenario === 'broken-link' && idx === 2 ? 64 : 52) : 0;
            const stroke = fallen
              ? 'var(--green)'
              : scenario === 'no-base' && idx === 0
                ? 'var(--red)'
                : 'var(--blue)';
            const fill = fallen ? 'var(--green-soft)' : 'var(--blue-soft)';

            return (
              <g key={idx}>
                {scenario === 'broken-link' && idx === 3 && (
                  <g>
                    <line
                      x1={bx - 30}
                      y1="32"
                      x2={bx - 30}
                      y2="94"
                      stroke="var(--red)"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={bx - 30}
                      y="24"
                      textAnchor="middle"
                      fill="var(--red)"
                      style={{ fontSize: '11px', fontWeight: 700, fontFamily: 'var(--font-ui)' }}
                    >
                      gap
                    </text>
                  </g>
                )}
                <g
                  style={{
                    transformOrigin: `${bx + 12}px 96px`,
                    transform: `rotate(${tiltDeg}deg)`,
                    transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <rect
                    x={bx}
                    y="32"
                    width="22"
                    height="64"
                    rx="4"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="2.1"
                  />
                  <line
                    x1={bx + 4}
                    y1="64"
                    x2={bx + 18}
                    y2="64"
                    stroke={stroke}
                    strokeWidth="1.4"
                    strokeOpacity="0.6"
                  />
                  <circle cx={bx + 11} cy="48" r="2.6" fill={stroke} />
                  <circle cx={bx + 11} cy="80" r="2.6" fill={stroke} />
                </g>
                <text
                  x={bx + 11}
                  y="113"
                  textAnchor="middle"
                  fill={fallen ? 'var(--green)' : 'var(--muted)'}
                  style={{ fontSize: '11px', fontWeight: 700, fontFamily: 'var(--font-ui)' }}
                >
                  P({idx + 1})
                </text>
              </g>
            );
          })}

          <text
            x="604"
            y="68"
            textAnchor="middle"
            fill="var(--muted)"
            style={{ fontSize: '18px', fontWeight: 700 }}
          >
            …
          </text>
        </svg>
      </div>

      <p className="text-[12.5px] text-[var(--muted)] m-0 leading-snug">{statusText}</p>
    </div>
  );
});

/** Hand-drawn double-pass Excalidraw-style oval SVG frame wrapping any node box cleanly. */
const SketchOvalFrame = memo(function SketchOvalFrame({
  stroke,
  fill,
  strokeWidth = 2.1,
  dashed = false,
  seed = 0,
}: {
  stroke: string;
  fill: string;
  strokeWidth?: number;
  dashed?: boolean;
  seed?: number;
}) {
  const dx = ((seed % 5) - 2) * 0.55;
  const dy = (((seed * 7) % 5) - 2) * 0.45;
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
      viewBox="0 0 240 88"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <ellipse
        cx="120"
        cy="44"
        rx="116"
        ry="40"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '6 4' : undefined}
        vectorEffect="non-scaling-stroke"
      />
      <ellipse
        cx={120 + dx}
        cy={44 + dy}
        rx="114.6"
        ry="38.8"
        fill="none"
        stroke={stroke}
        strokeWidth={Math.max(1.1, strokeWidth * 0.62)}
        strokeOpacity="0.58"
        strokeDasharray={dashed ? '6 4' : undefined}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
});

/** Deterministic hand-drawn SVG arrow between two points in the 1200x480 stage. */
function SketchArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  visible = true,
  highlighted = false,
  label,
  labelOffsetX = 0,
  labelOffsetY = 0,
  bend = 0,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  visible?: boolean;
  highlighted?: boolean;
  label?: string;
  labelOffsetX?: number;
  labelOffsetY?: number;
  bend?: number;
}) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = mx + nx * bend;
  const cy = my + ny * bend;

  const tx = x2 - cx;
  const ty = y2 - cy;
  const tLen = Math.hypot(tx, ty) || 1;
  const ux = tx / tLen;
  const uy = ty / tLen;
  const headLen = highlighted ? 13 : 11;
  const headSpread = 0.44;
  const cosA = Math.cos(headSpread);
  const sinA = Math.sin(headSpread);
  const lx = x2 - headLen * (ux * cosA - uy * sinA);
  const ly = y2 - headLen * (ux * sinA + uy * cosA);
  const rx = x2 - headLen * (ux * cosA + uy * sinA);
  const ry = y2 - headLen * (-ux * sinA + uy * cosA);

  const path1 = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
  const path2 = `M ${x1 + nx * 1.1} ${y1 + ny * 1.1} Q ${cx - nx * 0.9} ${cy - ny * 0.9} ${x2} ${y2}`;
  const headPath = `M ${lx} ${ly} L ${x2} ${y2} L ${rx} ${ry}`;

  return (
    <g
      style={{
        opacity: visible ? 1 : 0.13,
        transition: 'opacity 220ms ease, stroke 180ms ease',
      }}
    >
      <path
        d={path1}
        fill="none"
        stroke={color}
        strokeWidth={highlighted ? 2.8 : 2.1}
        strokeLinecap="round"
      />
      <path
        d={path2}
        fill="none"
        stroke={color}
        strokeWidth={highlighted ? 1.5 : 1.1}
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      <path
        d={headPath}
        fill="none"
        stroke={color}
        strokeWidth={highlighted ? 2.7 : 2.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {label && (
        <g
          transform={`translate(${mx + nx * (bend * 0.55) + labelOffsetX}, ${my + ny * (bend * 0.55) + labelOffsetY})`}
        >
          <rect
            x="-32"
            y="-13"
            width="64"
            height="24"
            rx="8"
            fill="var(--prose-card-bg, var(--bg))"
            fillOpacity="0.9"
          />
          <text
            x="0"
            y="4"
            textAnchor="middle"
            fill={highlighted ? color : 'var(--ink)'}
            style={{
              fontFamily: 'var(--font-hand)',
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '0.01em',
            }}
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
}

/** Sketchy hand-drawn equivalence symbol (≡) with "equivalent" caption above. */
function SketchEquivGlyph({
  x,
  y,
  active,
}: {
  x: number;
  y: number;
  active: boolean;
}) {
  const stroke = active ? 'var(--accent)' : 'var(--ink)';
  return (
    <g transform={`translate(${x}, ${y})`}>
      <text
        x="0"
        y="-14"
        textAnchor="middle"
        fill={active ? 'var(--accent)' : 'var(--muted)'}
        style={{
          fontFamily: 'var(--font-hand)',
          fontSize: '17px',
          fontWeight: 700,
        }}
      >
        equivalent
      </text>
      <path
        d="M -18 -3 Q 0 -6 18 -3"
        fill="none"
        stroke={stroke}
        strokeWidth={active ? 2.6 : 2.1}
        strokeLinecap="round"
      />
      <path
        d="M -19 4 Q 0 2 19 4"
        fill="none"
        stroke={stroke}
        strokeWidth={active ? 2.6 : 2.1}
        strokeLinecap="round"
      />
      <path
        d="M -17 11 Q 0 9 18 11"
        fill="none"
        stroke={stroke}
        strokeWidth={active ? 2.6 : 2.1}
        strokeLinecap="round"
      />
    </g>
  );
}

export interface InductionWopDescentFlowchartProps {
  activeStepIdx: number;
  onSelectStep: (idx: number) => void;
  onNavigateRef: (item: ProofSummary) => void;
}

export const InductionWopDescentFlowchart = memo(function InductionWopDescentFlowchart({
  activeStepIdx,
  onSelectStep,
  onNavigateRef,
}: InductionWopDescentFlowchartProps) {
  // Click-only interaction contract:
  // - Clicking Induction, WOP, or Infinite Descent toggles its upper branch open/closed
  // - Only those 3 pillars expose a "Go to" button to their dedicated page in the book
  // - Clicking Fundamental Number Theory Theorems toggles a compact handwritten note
  const [inductionOpen, setInductionOpen] = useState(false);
  const [wopOpen, setWopOpen] = useState(false);
  const [descentOpen, setDescentOpen] = useState(false);
  const [selectedNode, setSelectedNode] = useState<NodeId | null>(null);
  const [theoremsNoteOpen, setTheoremsNoteOpen] = useState(false);

  const prevStepRef = useRef<number>(activeStepIdx);
  const stageWrapRef = useRef<HTMLDivElement | null>(null);
  const [stageScale, setStageScale] = useState(1);

  const allExpanded = inductionOpen && wopOpen && descentOpen;

  useEffect(() => {
    const el = stageWrapRef.current;
    if (!el) return;
    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setStageScale(Math.min(1, Math.max(0.62, w / STAGE_W)));
      }
    };
    updateScale();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateScale);
      return () => window.removeEventListener('resize', updateScale);
    }
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Sync smoothly when the user clicks Steps 1..4 in the bottom StoryDock
  useEffect(() => {
    if (prevStepRef.current === activeStepIdx) return;
    prevStepRef.current = activeStepIdx;
    setTheoremsNoteOpen(false);
    if (activeStepIdx === 0) {
      setSelectedNode('equiv');
    } else if (activeStepIdx === 1) {
      setInductionOpen(true);
      setSelectedNode('induction');
    } else if (activeStepIdx === 2) {
      setWopOpen(true);
      setSelectedNode('wop');
    } else if (activeStepIdx === 3) {
      setDescentOpen(true);
      setSelectedNode('descent');
    }
  }, [activeStepIdx]);

  const handleSelectDetail = useCallback((id: NodeId) => {
    setTheoremsNoteOpen(false);
    setSelectedNode(id);
  }, []);

  const handleGoToTopic = useCallback(
    (pillar: 'induction' | 'wop' | 'descent') => {
      const link = PILLAR_PAGE_LINKS[pillar];
      if (!link) return;
      const target = findProofItemByContentId(link.cid);
      if (target) onNavigateRef(target);
    },
    [onNavigateRef]
  );

  const handleToggleAll = useCallback(() => {
    if (allExpanded) {
      setInductionOpen(false);
      setWopOpen(false);
      setDescentOpen(false);
      setSelectedNode(null);
      setTheoremsNoteOpen(false);
    } else {
      setInductionOpen(true);
      setWopOpen(true);
      setDescentOpen(true);
    }
  }, [allExpanded]);

  const detail = selectedNode ? NODE_DETAILS[selectedNode] : null;
  const detailTone = detail ? TONE_VARS[detail.tone] : null;
  const detailPageLink = selectedNode ? PILLAR_PAGE_LINKS[selectedNode] : undefined;

  // Exact pixel placement inside the 1200x486 stage (uniformly scaled by stageScale)
  const posStyle = (cx: number, cy: number, w: number, h: number) => ({
    left: `${cx}px`,
    top: `${cy}px`,
    width: `${w}px`,
    height: `${h}px`,
    transform: 'translate(-50%, -50%)',
  });

  const isNodeSelected = (id: NodeId) => selectedNode === id;

  return (
    <div
      id="inductionWopDescentFlowchart"
      data-testid="bridge-1-1-flowchart"
      className="space-y-4"
    >
      {/* Main Excalidraw-Style Interactive Flowchart Card */}
      <div className="sketch-card px-3.5 sm:px-5 py-3 sm:py-3.5 space-y-2">
        {/* Compact Two-Row Interaction Header Bar */}
        <div className="space-y-1 pb-2 border-b border-[var(--island-border)]">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px] text-[var(--accent)]">
              <Sparkles size={13} />
              <span>Interactive Proof-Method Flowchart</span>
            </span>

            <button
              type="button"
              id="flowchartExpandAllBtn"
              onClick={handleToggleAll}
              className={`tool-btn shrink-0 border border-[var(--chip-border)] text-[11.5px] py-1 px-2.5 ${FOCUS_RING_CLASS}`}
              title={allExpanded ? 'Collapse all branches back to the base triad' : 'Expand all branches at once'}
            >
              {allExpanded ? <Minimize2 size={12.5} /> : <Maximize2 size={12.5} />}
              <span>{allExpanded ? 'Collapse All' : 'Expand All'}</span>
            </button>
          </div>
          <p className="text-[11.5px] text-[var(--muted)] leading-snug">
            <strong className="text-[var(--ink)]">Click</strong> Induction, WOP, or Infinite Descent to expand its branch · click any oval to inspect · use <strong className="text-[var(--ink)]">Go to</strong> on the three pillars to jump straight to that topic.
          </p>
        </div>

        {/* Proportionally scaled 1200x486 stage so labels, KaTeX, and ovals never wrap or clip at any width */}
        <div ref={stageWrapRef} className="w-full overflow-x-auto pb-0.5">
          <div
            className="relative mx-auto select-none"
            style={{
              width: `${Math.round(STAGE_W * stageScale)}px`,
              height: `${Math.round(STAGE_H * stageScale)}px`,
            }}
          >
            <div
              className="relative"
              style={{
                width: `${STAGE_W}px`,
                height: `${STAGE_H}px`,
                transform: `scale(${stageScale})`,
                transformOrigin: 'top left',
              }}
            >
            {/* Layer 1: Background Hand-Drawn Excalidraw Arrows & Equivalence Symbols */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
              viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
              aria-hidden="true"
            >
              {/* Downward "proves" arrows into Fundamental Number Theory Theorems */}
              <SketchArrow
                x1={382}
                y1={381}
                x2={512}
                y2={421}
                color={
                  inductionOpen || theoremsNoteOpen
                    ? 'var(--blue)'
                    : 'var(--ink)'
                }
                highlighted={inductionOpen || theoremsNoteOpen}
                label="proves"
                labelOffsetX={-10}
                labelOffsetY={2}
                bend={4}
              />
              <SketchArrow
                x1={614}
                y1={382}
                x2={614}
                y2={418}
                color={wopOpen || theoremsNoteOpen ? 'var(--gold)' : 'var(--ink)'}
                highlighted={wopOpen || theoremsNoteOpen}
                label="proves"
                bend={-2}
              />
              <SketchArrow
                x1={834}
                y1={381}
                x2={716}
                y2={421}
                color={
                  descentOpen || theoremsNoteOpen
                    ? 'var(--green)'
                    : 'var(--ink)'
                }
                highlighted={descentOpen || theoremsNoteOpen}
                label="proves"
                labelOffsetX={10}
                labelOffsetY={2}
                bend={-4}
              />

              {/* Equivalence glyphs (≡ equivalent) between Induction, WOP, Infinite Descent */}
              <SketchEquivGlyph
                x={488}
                y={356}
                active={selectedNode === 'equiv'}
              />
              <SketchEquivGlyph
                x={728}
                y={356}
                active={selectedNode === 'equiv'}
              />

              {/* Induction upward & side-branch arrows (visible on click) */}
              <SketchArrow
                x1={272}
                y1={344}
                x2={218}
                y2={322}
                color="var(--blue)"
                visible={inductionOpen}
                highlighted={selectedNode === 'induction-domino'}
                bend={3}
              />
              <SketchArrow
                x1={322}
                y1={330}
                x2={246}
                y2={256}
                color="var(--blue)"
                visible={inductionOpen}
                highlighted={
                  selectedNode === 'induction' || selectedNode === 'induction-def'
                }
                bend={-4}
              />
              <SketchArrow
                x1={190}
                y1={194}
                x2={122}
                y2={152}
                color="var(--blue)"
                visible={inductionOpen}
                highlighted={
                  selectedNode === 'strong-induction' || selectedNode === 'strong-use'
                }
                bend={-4}
              />
              <SketchArrow
                x1={250}
                y1={194}
                x2={304}
                y2={146}
                color="var(--violet)"
                visible={inductionOpen}
                highlighted={
                  selectedNode === 'weak-induction' || selectedNode === 'weak-use'
                }
                bend={4}
              />
              <SketchArrow
                x1={112}
                y1={104}
                x2={114}
                y2={68}
                color="var(--blue)"
                visible={inductionOpen}
                highlighted={selectedNode === 'strong-use'}
                bend={-2}
              />
              <SketchArrow
                x1={324}
                y1={98}
                x2={342}
                y2={66}
                color="var(--violet)"
                visible={inductionOpen}
                highlighted={selectedNode === 'weak-use'}
                bend={2}
              />

              {/* WOP upward & satellite arrows (visible on click) */}
              <SketchArrow
                x1={614}
                y1={330}
                x2={614}
                y2={247}
                color="var(--gold)"
                visible={wopOpen}
                highlighted={selectedNode === 'wop' || selectedNode === 'wop-def'}
                bend={-2}
              />
              <SketchArrow
                x1={652}
                y1={334}
                x2={694}
                y2={311}
                color="var(--gold)"
                visible={wopOpen}
                highlighted={selectedNode === 'wop-sets'}
                bend={3}
              />
              <SketchArrow
                x1={558}
                y1={186}
                x2={520}
                y2={166}
                color="var(--gold)"
                visible={wopOpen}
                highlighted={selectedNode === 'wop-fails-real'}
                bend={-3}
              />
              <SketchArrow
                x1={614}
                y1={185}
                x2={614}
                y2={94}
                color="var(--gold)"
                visible={wopOpen}
                highlighted={selectedNode === 'wop-use'}
                bend={2}
              />

              {/* Infinite Descent upward & Minimal Criminal arrows (visible on click) */}
              <SketchArrow
                x1={874}
                y1={330}
                x2={896}
                y2={247}
                color="var(--green)"
                visible={descentOpen}
                highlighted={
                  selectedNode === 'descent' || selectedNode === 'descent-def'
                }
                bend={3}
              />
              <SketchArrow
                x1={946}
                y1={344}
                x2={974}
                y2={326}
                color="var(--green)"
                visible={descentOpen}
                highlighted={selectedNode === 'descent-criminal'}
                bend={-3}
              />
              <SketchArrow
                x1={898}
                y1={185}
                x2={896}
                y2={94}
                color="var(--green)"
                visible={descentOpen}
                highlighted={selectedNode === 'descent-use'}
                bend={-2}
              />
            </svg>

            {/* Layer 2: Interactive Excalidraw Oval Buttons (click-only) */}

            {/* Clickable hit buttons over the two ≡ equivalent connectors */}
            {[488, 728].map((eqX, idx) => (
              <button
                key={eqX}
                type="button"
                aria-label="Inspect equivalence of Induction, WOP, and Infinite Descent"
                onClick={() => {
                  handleSelectDetail('equiv');
                  onSelectStep(0);
                }}
                className={`absolute z-[5] rounded-xl cursor-pointer transition-colors hover:bg-[var(--accent-soft)]/50 ${FOCUS_RING_CLASS}`}
                style={posStyle(eqX, 354, 84, 50)}
                title="Click to inspect why Induction, WOP, and Infinite Descent are logically equivalent"
              >
                <span className="sr-only">
                  {idx === 0 ? 'Induction equivalent to WOP' : 'WOP equivalent to Infinite Descent'}
                </span>
              </button>
            ))}

            {/* === TIER 4 (TOP): APPLICATION OVALS === */}

            {/* Strong Induction Application */}
            <button
              type="button"
              id="flowchartStrongUseNode"
              tabIndex={inductionOpen ? 0 : -1}
              aria-hidden={!inductionOpen}
              onClick={() => handleSelectDetail('strong-use')}
              className={`absolute z-[4] flex flex-col items-center justify-center text-center px-3 py-1 cursor-pointer transition-all duration-200 ${FOCUS_RING_CLASS}`}
              style={{
                ...posStyle(116, 40, 220, 56),
                opacity: inductionOpen ? 1 : 0.16,
                pointerEvents: inductionOpen ? 'auto' : 'none',
                transform: `translate(-50%, ${inductionOpen ? '-50%' : '-44%'})`,
              }}
            >
              <SketchOvalFrame
                stroke={isNodeSelected('strong-use') ? 'var(--accent)' : 'var(--blue)'}
                fill={
                  isNodeSelected('strong-use')
                    ? 'var(--blue-soft)'
                    : 'var(--prose-card-bg, var(--island-bg))'
                }
                strokeWidth={isNodeSelected('strong-use') ? 2.8 : 2}
                seed={11}
              />
              <span className="relative z-[1] text-[13px] font-bold text-[var(--ink)] leading-tight whitespace-nowrap">
                FTA (<MathText text="$n = ab$" disableLinks />)
              </span>
              <span className="relative z-[1] text-[10.5px] text-[var(--muted)] leading-none mt-0.5 whitespace-nowrap">
                Primes · Base-b · Fibonacci
              </span>
            </button>

            {/* Weak Induction Application */}
            <button
              type="button"
              id="flowchartWeakUseNode"
              tabIndex={inductionOpen ? 0 : -1}
              aria-hidden={!inductionOpen}
              onClick={() => handleSelectDetail('weak-use')}
              className={`absolute z-[4] flex flex-col items-center justify-center text-center px-3 py-1 cursor-pointer transition-all duration-200 ${FOCUS_RING_CLASS}`}
              style={{
                ...posStyle(352, 38, 228, 56),
                opacity: inductionOpen ? 1 : 0.16,
                pointerEvents: inductionOpen ? 'auto' : 'none',
                transform: `translate(-50%, ${inductionOpen ? '-50%' : '-44%'})`,
              }}
            >
              <SketchOvalFrame
                stroke={isNodeSelected('weak-use') ? 'var(--accent)' : 'var(--violet)'}
                fill={
                  isNodeSelected('weak-use')
                    ? 'var(--violet-soft)'
                    : 'var(--prose-card-bg, var(--island-bg))'
                }
                strokeWidth={isNodeSelected('weak-use') ? 2.8 : 2}
                seed={17}
              />
              <span className="relative z-[1] text-[13px] font-bold text-[var(--ink)] leading-tight whitespace-nowrap">
                Fermat&rsquo;s Little Thm
              </span>
              <span className="relative z-[1] text-[10.5px] text-[var(--muted)] leading-none mt-0.5 whitespace-nowrap">
                <MathText text="$(a+1)^p$" disableLinks /> · LTE · Lame
              </span>
            </button>

            {/* WOP Application */}
            <button
              type="button"
              id="flowchartWopUseNode"
              tabIndex={wopOpen ? 0 : -1}
              aria-hidden={!wopOpen}
              onClick={() => handleSelectDetail('wop-use')}
              className={`absolute z-[4] flex flex-col items-center justify-center text-center px-3.5 py-1 cursor-pointer transition-all duration-200 ${FOCUS_RING_CLASS}`}
              style={{
                ...posStyle(614, 66, 240, 56),
                opacity: wopOpen ? 1 : 0.16,
                pointerEvents: wopOpen ? 'auto' : 'none',
                transform: `translate(-50%, ${wopOpen ? '-50%' : '-44%'})`,
              }}
            >
              <SketchOvalFrame
                stroke={isNodeSelected('wop-use') ? 'var(--accent)' : 'var(--gold)'}
                fill={
                  isNodeSelected('wop-use')
                    ? 'var(--gold-soft)'
                    : 'var(--prose-card-bg, var(--island-bg))'
                }
                strokeWidth={isNodeSelected('wop-use') ? 2.8 : 2}
                seed={23}
              />
              <span className="relative z-[1] text-[13px] font-bold text-[var(--ink)] leading-tight whitespace-nowrap">
                Bezout&rsquo;s Identity
              </span>
              <span className="relative z-[1] text-[10.5px] text-[var(--muted)] leading-none mt-0.5 whitespace-nowrap">
                Division Alg · Ideals of <MathText text={'$\\mathbb{Z}$'} disableLinks />
              </span>
            </button>

            {/* Infinite Descent Application */}
            <button
              type="button"
              id="flowchartDescentUseNode"
              tabIndex={descentOpen ? 0 : -1}
              aria-hidden={!descentOpen}
              onClick={() => handleSelectDetail('descent-use')}
              className={`absolute z-[4] flex flex-col items-center justify-center text-center px-3.5 py-1 cursor-pointer transition-all duration-200 ${FOCUS_RING_CLASS}`}
              style={{
                ...posStyle(894, 66, 248, 56),
                opacity: descentOpen ? 1 : 0.16,
                pointerEvents: descentOpen ? 'auto' : 'none',
                transform: `translate(-50%, ${descentOpen ? '-50%' : '-44%'})`,
              }}
            >
              <SketchOvalFrame
                stroke={isNodeSelected('descent-use') ? 'var(--accent)' : 'var(--green)'}
                fill={
                  isNodeSelected('descent-use')
                    ? 'var(--green-soft)'
                    : 'var(--prose-card-bg, var(--island-bg))'
                }
                strokeWidth={isNodeSelected('descent-use') ? 2.8 : 2}
                seed={29}
              />
              <span className="relative z-[1] text-[13px] font-bold text-[var(--ink)] leading-tight whitespace-nowrap">
                <MathText text={'$\\sqrt{2} \\notin \\mathbb{Q}$'} disableLinks />
              </span>
              <span className="relative z-[1] text-[10.5px] text-[var(--muted)] leading-none mt-0.5 whitespace-nowrap">
                FLT <MathText text="$n = 4$" disableLinks /> · Vieta Jumping
              </span>
            </button>

            {/* === TIER 3: STRONG & WEAK INDUCTION + WOP R>0 FAILURE SATELLITE === */}

            {/* Strong Induction */}
            <button
              type="button"
              id="flowchartStrongNode"
              tabIndex={inductionOpen ? 0 : -1}
              aria-hidden={!inductionOpen}
              onClick={() => handleSelectDetail('strong-induction')}
              className={`absolute z-[4] flex flex-col items-center justify-center text-center px-2.5 py-1 cursor-pointer transition-all duration-200 ${FOCUS_RING_CLASS}`}
              style={{
                ...posStyle(112, 128, 192, 48),
                opacity: inductionOpen ? 1 : 0.16,
                pointerEvents: inductionOpen ? 'auto' : 'none',
                transform: `translate(-50%, ${inductionOpen ? '-50%' : '-44%'})`,
              }}
            >
              <SketchOvalFrame
                stroke={isNodeSelected('strong-induction') ? 'var(--accent)' : 'var(--blue)'}
                fill={
                  isNodeSelected('strong-induction')
                    ? 'var(--blue-soft)'
                    : 'var(--prose-card-bg, var(--island-bg))'
                }
                strokeWidth={isNodeSelected('strong-induction') ? 2.8 : 2.1}
                seed={31}
              />
              <span className="relative z-[1] hand-heading text-[18px] font-bold text-[var(--ink)] leading-none whitespace-nowrap">
                Strong Induction
              </span>
              <span className="relative z-[1] text-[10.5px] text-[var(--muted)] leading-none mt-0.5 whitespace-nowrap">
                all <MathText text={'$k < n \\implies n$'} disableLinks />
              </span>
            </button>

            {/* Weak Induction */}
            <button
              type="button"
              id="flowchartWeakNode"
              tabIndex={inductionOpen ? 0 : -1}
              aria-hidden={!inductionOpen}
              onClick={() => handleSelectDetail('weak-induction')}
              className={`absolute z-[4] flex flex-col items-center justify-center text-center px-2.5 py-1 cursor-pointer transition-all duration-200 ${FOCUS_RING_CLASS}`}
              style={{
                ...posStyle(316, 122, 192, 48),
                opacity: inductionOpen ? 1 : 0.16,
                pointerEvents: inductionOpen ? 'auto' : 'none',
                transform: `translate(-50%, ${inductionOpen ? '-50%' : '-44%'})`,
              }}
            >
              <SketchOvalFrame
                stroke={isNodeSelected('weak-induction') ? 'var(--accent)' : 'var(--violet)'}
                fill={
                  isNodeSelected('weak-induction')
                    ? 'var(--violet-soft)'
                    : 'var(--prose-card-bg, var(--island-bg))'
                }
                strokeWidth={isNodeSelected('weak-induction') ? 2.8 : 2.1}
                seed={37}
              />
              <span className="relative z-[1] hand-heading text-[18px] font-bold text-[var(--ink)] leading-none whitespace-nowrap">
                Weak Induction
              </span>
              <span className="relative z-[1] text-[10.5px] text-[var(--muted)] leading-none mt-0.5 whitespace-nowrap">
                step <MathText text={'$n - 1 \\implies n$'} disableLinks />
              </span>
            </button>

            {/* Satellite (up-left of Def of WOP): Why WOP fails in R>0 */}
            <button
              type="button"
              id="flowchartWopFailsRealNode"
              tabIndex={wopOpen ? 0 : -1}
              aria-hidden={!wopOpen}
              onClick={() => handleSelectDetail('wop-fails-real')}
              className={`absolute z-[4] flex flex-col items-center justify-center text-center px-3 py-1 cursor-pointer transition-all duration-200 ${FOCUS_RING_CLASS}`}
              style={{
                ...posStyle(508, 142, 186, 48),
                opacity: wopOpen ? 1 : 0.16,
                pointerEvents: wopOpen ? 'auto' : 'none',
                transform: `translate(-50%, ${wopOpen ? '-50%' : '-44%'})`,
              }}
            >
              <SketchOvalFrame
                stroke={isNodeSelected('wop-fails-real') ? 'var(--accent)' : 'var(--gold)'}
                fill={
                  isNodeSelected('wop-fails-real')
                    ? 'var(--gold-soft)'
                    : 'var(--prose-card-bg, var(--island-bg))'
                }
                strokeWidth={isNodeSelected('wop-fails-real') ? 2.7 : 1.9}
                dashed
                seed={39}
              />
              <span className="relative z-[1] text-[11.5px] font-bold text-[var(--ink)] leading-tight whitespace-nowrap">
                Why it fails in <MathText text={'$\\mathbb{R}_{>0}$'} disableLinks />
              </span>
              <span className="relative z-[1] text-[10px] text-[var(--muted)] leading-none mt-0.5 whitespace-nowrap">
                <MathText text={'$x/2 < x$'} disableLinks /> · no min
              </span>
            </button>

            {/* === TIER 2: DEFINITION OVALS === */}

            {/* Definition of Induction */}
            <button
              type="button"
              id="flowchartInductionDefNode"
              tabIndex={inductionOpen ? 0 : -1}
              aria-hidden={!inductionOpen}
              onClick={() => handleSelectDetail('induction-def')}
              className={`absolute z-[4] flex flex-col items-center justify-center text-center px-4 py-1 cursor-pointer transition-all duration-200 ${FOCUS_RING_CLASS}`}
              style={{
                ...posStyle(220, 224, 292, 62),
                opacity: inductionOpen ? 1 : 0.16,
                pointerEvents: inductionOpen ? 'auto' : 'none',
                transform: `translate(-50%, ${inductionOpen ? '-50%' : '-44%'})`,
              }}
            >
              <SketchOvalFrame
                stroke={isNodeSelected('induction-def') ? 'var(--accent)' : 'var(--blue)'}
                fill={
                  isNodeSelected('induction-def')
                    ? 'var(--blue-soft)'
                    : 'var(--prose-card-bg, var(--island-bg))'
                }
                strokeWidth={isNodeSelected('induction-def') ? 2.8 : 2.1}
                seed={41}
              />
              <span className="relative z-[1] hand-heading text-[18px] font-bold text-[var(--ink)] leading-none whitespace-nowrap">
                Definition of Induction
              </span>
              <span className="relative z-[1] text-[11px] text-[var(--muted)] leading-tight mt-0.5 whitespace-nowrap">
                Base <MathText text="$P(n_0)$" disableLinks /> + step <MathText text={'$\\implies \\forall n \\ge n_0$'} disableLinks />
              </span>
            </button>

            {/* Definition of WOP */}
            <button
              type="button"
              id="flowchartWopDefNode"
              tabIndex={wopOpen ? 0 : -1}
              aria-hidden={!wopOpen}
              onClick={() => handleSelectDetail('wop-def')}
              className={`absolute z-[4] flex flex-col items-center justify-center text-center px-4 py-1 cursor-pointer transition-all duration-200 ${FOCUS_RING_CLASS}`}
              style={{
                ...posStyle(614, 216, 264, 62),
                opacity: wopOpen ? 1 : 0.16,
                pointerEvents: wopOpen ? 'auto' : 'none',
                transform: `translate(-50%, ${wopOpen ? '-50%' : '-44%'})`,
              }}
            >
              <SketchOvalFrame
                stroke={isNodeSelected('wop-def') ? 'var(--accent)' : 'var(--gold)'}
                fill={
                  isNodeSelected('wop-def')
                    ? 'var(--gold-soft)'
                    : 'var(--prose-card-bg, var(--island-bg))'
                }
                strokeWidth={isNodeSelected('wop-def') ? 2.8 : 2.1}
                seed={43}
              />
              <span className="relative z-[1] hand-heading text-[18px] font-bold text-[var(--ink)] leading-none whitespace-nowrap">
                Definition of WOP
              </span>
              <span className="relative z-[1] text-[11px] text-[var(--muted)] leading-tight mt-0.5 whitespace-nowrap">
                Nonempty <MathText text={'$S \\subseteq \\mathbb{Z}_{\\ge 0}$'} disableLinks /> has <MathText text={'$\\min(S)$'} disableLinks />
              </span>
            </button>

            {/* Definition of Infinite Descent */}
            <button
              type="button"
              id="flowchartDescentDefNode"
              tabIndex={descentOpen ? 0 : -1}
              aria-hidden={!descentOpen}
              onClick={() => handleSelectDetail('descent-def')}
              className={`absolute z-[4] flex flex-col items-center justify-center text-center px-4 py-1 cursor-pointer transition-all duration-200 ${FOCUS_RING_CLASS}`}
              style={{
                ...posStyle(902, 216, 278, 62),
                opacity: descentOpen ? 1 : 0.16,
                pointerEvents: descentOpen ? 'auto' : 'none',
                transform: `translate(-50%, ${descentOpen ? '-50%' : '-44%'})`,
              }}
            >
              <SketchOvalFrame
                stroke={isNodeSelected('descent-def') ? 'var(--accent)' : 'var(--green)'}
                fill={
                  isNodeSelected('descent-def')
                    ? 'var(--green-soft)'
                    : 'var(--prose-card-bg, var(--island-bg))'
                }
                strokeWidth={isNodeSelected('descent-def') ? 2.8 : 2.1}
                seed={47}
              />
              <span className="relative z-[1] hand-heading text-[18px] font-bold text-[var(--ink)] leading-none whitespace-nowrap">
                Definition of Infinite Descent
              </span>
              <span className="relative z-[1] text-[11px] text-[var(--muted)] leading-tight mt-0.5 whitespace-nowrap">
                Min <MathText text="$x_0 > 0$" disableLinks /> <MathText text={'$\\implies 0 < x_1 < x_0 \\; (\\bot)$'} disableLinks />
              </span>
            </button>

            {/* === TIER 1.5: SIDE SATELLITES FROM THE THREE PILLARS === */}

            {/* Left-up of Induction: Domino Effect */}
            <button
              type="button"
              id="flowchartDominoNode"
              tabIndex={inductionOpen ? 0 : -1}
              aria-hidden={!inductionOpen}
              onClick={() => handleSelectDetail('induction-domino')}
              className={`absolute z-[4] flex flex-col items-center justify-center text-center px-3.5 py-1 cursor-pointer transition-all duration-200 ${FOCUS_RING_CLASS}`}
              style={{
                ...posStyle(114, 314, 208, 50),
                opacity: inductionOpen ? 1 : 0.16,
                pointerEvents: inductionOpen ? 'auto' : 'none',
                transform: `translate(-50%, ${inductionOpen ? '-50%' : '-44%'})`,
              }}
            >
              <SketchOvalFrame
                stroke={isNodeSelected('induction-domino') ? 'var(--accent)' : 'var(--blue)'}
                fill={
                  isNodeSelected('induction-domino')
                    ? 'var(--blue-soft)'
                    : 'var(--prose-card-bg, var(--island-bg))'
                }
                strokeWidth={isNodeSelected('induction-domino') ? 2.7 : 1.9}
                dashed
                seed={49}
              />
              <span className="relative z-[1] text-[12px] font-bold text-[var(--ink)] leading-tight whitespace-nowrap">
                Domino Effect
              </span>
              <span className="relative z-[1] text-[10px] font-semibold text-[var(--blue)] leading-none mt-0.5 whitespace-nowrap">
                interactive chain
              </span>
            </button>

            {/* Up-right of WOP: Does Z>0 matter? */}
            <button
              type="button"
              id="flowchartWopSetsNode"
              tabIndex={wopOpen ? 0 : -1}
              aria-hidden={!wopOpen}
              onClick={() => handleSelectDetail('wop-sets')}
              className={`absolute z-[4] flex flex-col items-center justify-center text-center px-3.5 py-1 cursor-pointer transition-all duration-200 ${FOCUS_RING_CLASS}`}
              style={{
                ...posStyle(738, 286, 214, 50),
                opacity: wopOpen ? 1 : 0.16,
                pointerEvents: wopOpen ? 'auto' : 'none',
                transform: `translate(-50%, ${wopOpen ? '-50%' : '-44%'})`,
              }}
            >
              <SketchOvalFrame
                stroke={isNodeSelected('wop-sets') ? 'var(--accent)' : 'var(--gold)'}
                fill={
                  isNodeSelected('wop-sets')
                    ? 'var(--gold-soft)'
                    : 'var(--prose-card-bg, var(--island-bg))'
                }
                strokeWidth={isNodeSelected('wop-sets') ? 2.7 : 1.9}
                dashed
                seed={51}
              />
              <span className="relative z-[1] text-[12px] font-bold text-[var(--ink)] leading-tight whitespace-nowrap">
                Does <MathText text={'$\\mathbb{Z}_{>0}$'} disableLinks /> matter?
              </span>
              <span className="relative z-[1] text-[10px] text-[var(--muted)] leading-none mt-0.5 whitespace-nowrap">
                other well-ordered sets
              </span>
            </button>

            {/* Right-up of Infinite Descent: Minimal Criminal */}
            <button
              type="button"
              id="flowchartMinimalCriminalNode"
              tabIndex={descentOpen ? 0 : -1}
              aria-hidden={!descentOpen}
              onClick={() => handleSelectDetail('descent-criminal')}
              className={`absolute z-[4] flex flex-col items-center justify-center text-center px-3.5 py-1 cursor-pointer transition-all duration-200 ${FOCUS_RING_CLASS}`}
              style={{
                ...posStyle(1078, 314, 212, 50),
                opacity: descentOpen ? 1 : 0.16,
                pointerEvents: descentOpen ? 'auto' : 'none',
                transform: `translate(-50%, ${descentOpen ? '-50%' : '-44%'})`,
              }}
            >
              <SketchOvalFrame
                stroke={isNodeSelected('descent-criminal') ? 'var(--accent)' : 'var(--green)'}
                fill={
                  isNodeSelected('descent-criminal')
                    ? 'var(--green-soft)'
                    : 'var(--prose-card-bg, var(--island-bg))'
                }
                strokeWidth={isNodeSelected('descent-criminal') ? 2.7 : 1.9}
                dashed
                seed={52}
              />
              <span className="relative z-[1] text-[11.5px] font-bold text-[var(--ink)] leading-tight whitespace-nowrap">
                Why &ldquo;Minimal Criminal&rdquo;?
              </span>
              <span className="relative z-[1] text-[10px] text-[var(--muted)] leading-none mt-0.5 whitespace-nowrap">
                least counterexample
              </span>
            </button>

            {/* === TIER 1: THREE EQUIVALENT CORE PILLARS (CLICK-ONLY + DEDICATED "GO TO" LINK) === */}

            {/* Induction (click to toggle tree + Go to Thm 1.2) */}
            <div className="absolute z-[5]" style={posStyle(346, 356, 172, 52)}>
              <button
                type="button"
                id="flowchartInductionPillar"
                aria-expanded={inductionOpen}
                onClick={() => {
                  setTheoremsNoteOpen(false);
                  setInductionOpen((open) => {
                    const next = !open;
                    setSelectedNode('induction');
                    if (next) onSelectStep(1);
                    return next;
                  });
                }}
                className={`relative w-full h-full flex flex-col items-center justify-center text-center px-4 py-1 cursor-pointer transition-transform duration-150 hover:scale-[1.03] ${FOCUS_RING_CLASS}`}
                title="Click to expand or collapse Domino Effect, Definition, Strong Induction, and Weak Induction"
              >
                <SketchOvalFrame
                  stroke={inductionOpen || isNodeSelected('induction') ? 'var(--blue)' : 'var(--ink)'}
                  fill={inductionOpen ? 'var(--blue-soft)' : 'var(--prose-card-bg, var(--island-bg))'}
                  strokeWidth={inductionOpen || isNodeSelected('induction') ? 2.8 : 2.2}
                  seed={53}
                />
                <span className="relative z-[1] hand-heading text-[20px] font-bold text-[var(--ink)] leading-none whitespace-nowrap">
                  Induction
                </span>
                <span className="relative z-[1] inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-wider text-[var(--blue)] mt-1 leading-none">
                  <MousePointerClick size={10} />
                  <span>{inductionOpen ? 'open · click' : 'click'}</span>
                </span>
              </button>
              <button
                type="button"
                id="flowchartGoToInduction"
                onClick={() => handleGoToTopic('induction')}
                title="Open Thm 1.2: Principle of Finite Induction (Weak & Strong)"
                aria-label="Go to Thm 1.2: Principle of Finite Induction (Weak & Strong)"
                className={`absolute -top-2.5 right-0 z-[7] inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full border border-[var(--blue)]/65 bg-[var(--prose-card-bg,var(--island-bg))] text-[var(--blue)] hover:bg-[var(--blue-soft)] text-[9.5px] font-bold leading-none shadow-sm transition cursor-pointer ${FOCUS_RING_CLASS}`}
              >
                <span>Go to</span>
                <ArrowUpRight size={10} />
              </button>
            </div>

            {/* WOP (click to toggle tree + Go to Def 1.1) */}
            <div className="absolute z-[5]" style={posStyle(614, 356, 140, 52)}>
              <button
                type="button"
                id="flowchartWopPillar"
                aria-expanded={wopOpen}
                onClick={() => {
                  setTheoremsNoteOpen(false);
                  setWopOpen((open) => {
                    const next = !open;
                    setSelectedNode('wop');
                    if (next) onSelectStep(2);
                    return next;
                  });
                }}
                className={`relative w-full h-full flex flex-col items-center justify-center text-center px-3.5 py-1 cursor-pointer transition-transform duration-150 hover:scale-[1.03] ${FOCUS_RING_CLASS}`}
                title="Click to expand or collapse WOP definition, R>0 failure, well-ordered sets, and applications"
              >
                <SketchOvalFrame
                  stroke={wopOpen || isNodeSelected('wop') ? 'var(--gold)' : 'var(--ink)'}
                  fill={wopOpen ? 'var(--gold-soft)' : 'var(--prose-card-bg, var(--island-bg))'}
                  strokeWidth={wopOpen || isNodeSelected('wop') ? 2.8 : 2.2}
                  seed={59}
                />
                <span className="relative z-[1] hand-heading text-[20px] font-bold text-[var(--ink)] leading-none whitespace-nowrap">
                  WOP
                </span>
                <span className="relative z-[1] inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-wider text-[var(--gold)] mt-1 leading-none">
                  <MousePointerClick size={10} />
                  <span>{wopOpen ? 'open · click' : 'click'}</span>
                </span>
              </button>
              <button
                type="button"
                id="flowchartGoToWop"
                onClick={() => handleGoToTopic('wop')}
                title="Open Def 1.1: The Well-Ordering Principle"
                aria-label="Go to Def 1.1: The Well-Ordering Principle"
                className={`absolute -top-2.5 left-0 z-[7] inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full border border-[var(--gold)]/70 bg-[var(--prose-card-bg,var(--island-bg))] text-[var(--gold)] hover:bg-[var(--gold-soft)] text-[9.5px] font-bold leading-none shadow-sm transition cursor-pointer ${FOCUS_RING_CLASS}`}
              >
                <span>Go to</span>
                <ArrowUpRight size={10} />
              </button>
            </div>

            {/* Infinite Descent (click to toggle tree + Go to Thm 1.2b) */}
            <div className="absolute z-[5]" style={posStyle(866, 356, 186, 52)}>
              <button
                type="button"
                id="flowchartDescentPillar"
                aria-expanded={descentOpen}
                onClick={() => {
                  setTheoremsNoteOpen(false);
                  setDescentOpen((open) => {
                    const next = !open;
                    setSelectedNode('descent');
                    if (next) onSelectStep(3);
                    return next;
                  });
                }}
                className={`relative w-full h-full flex flex-col items-center justify-center text-center px-3.5 py-1 cursor-pointer transition-transform duration-150 hover:scale-[1.03] ${FOCUS_RING_CLASS}`}
                title="Click to expand or collapse Infinite Descent definition, Minimal Criminal, and applications"
              >
                <SketchOvalFrame
                  stroke={descentOpen || isNodeSelected('descent') ? 'var(--green)' : 'var(--ink)'}
                  fill={descentOpen ? 'var(--green-soft)' : 'var(--prose-card-bg, var(--island-bg))'}
                  strokeWidth={descentOpen || isNodeSelected('descent') ? 2.8 : 2.2}
                  seed={61}
                />
                <span className="relative z-[1] hand-heading text-[19.5px] font-bold text-[var(--ink)] leading-none whitespace-nowrap">
                  Infinite Descent
                </span>
                <span className="relative z-[1] inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-wider text-[var(--green)] mt-1 leading-none">
                  <MousePointerClick size={10} />
                  <span>{descentOpen ? 'open · click' : 'click'}</span>
                </span>
              </button>
              <button
                type="button"
                id="flowchartGoToDescent"
                onClick={() => handleGoToTopic('descent')}
                title="Open Thm 1.2b: Minimal Criminal and Infinite Descent"
                aria-label="Go to Thm 1.2b: Minimal Criminal and Infinite Descent"
                className={`absolute -top-2.5 left-2 z-[7] inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full border border-[var(--green)]/65 bg-[var(--prose-card-bg,var(--island-bg))] text-[var(--green)] hover:bg-[var(--green-soft)] text-[9.5px] font-bold leading-none shadow-sm transition cursor-pointer ${FOCUS_RING_CLASS}`}
              >
                <span>Go to</span>
                <ArrowUpRight size={10} />
              </button>
            </div>

            {/* === TIER 0 (BOTTOM ROOT): ELEMENTARY NUMBER THEORY THEOREMS === */}
            <button
              type="button"
              id="flowchartTheoremsRoot"
              aria-expanded={theoremsNoteOpen}
              onClick={() => {
                setTheoremsNoteOpen((open) => !open);
                onSelectStep(0);
              }}
              className={`absolute z-[5] flex flex-col items-center justify-center text-center px-5 py-1.5 cursor-pointer transition-transform duration-150 hover:scale-[1.02] ${FOCUS_RING_CLASS}`}
              style={posStyle(614, 448, 464, 58)}
              title="Click to open a quick note on Elementary Number Theory Theorems"
            >
              <SketchOvalFrame
                stroke={theoremsNoteOpen ? 'var(--accent)' : 'var(--ink)'}
                fill={
                  theoremsNoteOpen
                    ? 'var(--accent-soft)'
                    : 'var(--prose-card-bg, var(--island-bg))'
                }
                strokeWidth={theoremsNoteOpen ? 2.9 : 2.3}
                seed={67}
              />
              <span className="relative z-[1] hand-heading text-[20px] font-bold text-[var(--ink)] leading-tight whitespace-nowrap">
                Elementary Number Theory Theorems
              </span>
              <span className="relative z-[1] text-[10.5px] text-[var(--muted)] leading-none mt-0.5 whitespace-nowrap">
                Division Algorithm · Bezout · FTA · FLT · FLT n = 4 · Vieta Jumping
              </span>
            </button>
            </div>
          </div>
        </div>

        {/* Small Handwritten Note toggled when clicking Elementary Number Theory Theorems */}
        {theoremsNoteOpen && (
          <div
            id="flowchartTheoremsNote"
            data-testid="flowchart-theorems-note"
            className="mx-auto max-w-[540px] rounded-xl border border-dashed border-[var(--accent)]/60 bg-[var(--accent-soft)]/35 px-4 py-3 flex items-start justify-between gap-3"
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <StickyNote size={16} className="text-[var(--accent)] shrink-0 mt-1" />
              <div className="hand-heading text-[16.5px] sm:text-[17.5px] leading-[1.45] text-[var(--ink)] space-y-1">
                <p className="m-0">
                  We can construct all theorems of elementary number theory using{' '}
                  <strong className="text-[var(--accent)] tracking-wide">EITHER ONE</strong> of WOP,
                  Induction, or Minimal Criminal.
                </p>
                <p className="m-0 text-[var(--ink)]/85">
                  WOP, Induction, and Minimal Criminal can themselves be proven standalone by using
                  contradiction... although their proofs are a bit boring.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setTheoremsNoteOpen(false)}
              aria-label="Close note"
              className={`shrink-0 p-1 rounded-md text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bg)]/60 transition cursor-pointer ${FOCUS_RING_CLASS}`}
            >
              <X size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Live KaTeX Detail, Domino Visualizer & Worked Proof Inspector (shown when an oval is clicked) */}
      {detail && detailTone && (
        <div
          id="flowchartDetailInspector"
          data-testid="flowchart-detail-inspector"
          className="sketch-card px-4 sm:px-5 py-4 space-y-3.5 transition-colors"
          style={{
            borderColor: detailTone.border,
          }}
        >
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="space-y-1 min-w-0">
              <div
                className="text-[11px] font-bold uppercase tracking-wider"
                style={{ color: detailTone.text }}
              >
                {detail.eyebrow}
              </div>
              <h3 className="hand-heading text-[22px] sm:text-[24px] font-bold text-[var(--ink)] leading-tight m-0">
                {detail.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {detailPageLink && (
                <button
                  type="button"
                  id="flowchartDetailGoToBtn"
                  onClick={() => {
                    const target = findProofItemByContentId(detailPageLink.cid);
                    if (target) onNavigateRef(target);
                  }}
                  className={`tool-btn border text-[12px] font-semibold ${FOCUS_RING_CLASS}`}
                  style={{
                    borderColor: detailTone.border,
                    background: detailTone.soft,
                    color: detailTone.text,
                  }}
                >
                  <span>{detailPageLink.buttonLabel}</span>
                  <ArrowUpRight size={13} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedNode(null)}
                aria-label="Close detail panel"
                className={`p-1.5 rounded-lg border border-[var(--chip-border)] text-[var(--muted)] hover:text-[var(--ink)] transition cursor-pointer ${FOCUS_RING_CLASS}`}
              >
                <X size={14} />
              </button>
            </div>
          </div>

          <div className="text-[14.5px] sm:text-[15px] leading-[1.74] text-[var(--ink)]/92">
            <MathText text={detail.summary} />
          </div>

          {detail.showDominoVisualizer && <DominoVisualizer />}

          {detail.formulas && detail.formulas.length > 0 && (
            <div className="space-y-1.5">
              {detail.formulaLabel && (
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                  {detail.formulaLabel}
                </div>
              )}
              <div className="math-scroll-box px-3.5 sm:px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--island-border)] space-y-2 overflow-x-auto">
                {detail.formulas.map((latex, idx) => (
                  <MathBlock key={idx} latex={latex} />
                ))}
              </div>
            </div>
          )}

          {detail.workedTitle && detail.workedSetup && (
            <div
              className="rounded-xl px-3.5 sm:px-4 py-3.5 border space-y-2.5"
              style={{
                background: `color-mix(in srgb, ${detailTone.soft} 34%, var(--bg))`,
                borderColor: detailTone.border,
              }}
            >
              <div
                className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider"
                style={{ color: detailTone.text }}
              >
                <Compass size={14} />
                <span>{detail.workedTitle}</span>
              </div>
              <div className="text-[14px] sm:text-[14.5px] leading-[1.7] text-[var(--ink)]/92">
                <MathText text={detail.workedSetup} />
              </div>
              {detail.workedMath && detail.workedMath.length > 0 && (
                <div className="math-scroll-box px-3 sm:px-3.5 py-2.5 rounded-lg bg-[var(--bg)] border border-[var(--island-border)] space-y-1.5 overflow-x-auto">
                  {detail.workedMath.map((latex, idx) => (
                    <MathBlock key={idx} latex={latex} />
                  ))}
                </div>
              )}
              {detail.workedConclusion && (
                <div className="text-[14px] sm:text-[14.5px] leading-[1.7] text-[var(--ink)]">
                  <MathText text={detail.workedConclusion} />
                </div>
              )}
            </div>
          )}

          {detail.guard && (
            <div className="marker-wash-red px-3.5 py-2.5 flex items-start gap-2 text-[13.5px] leading-[1.65] text-[var(--ink)]/92">
              <AlertTriangle size={15} className="text-[var(--red)] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[var(--red)]">Watch out: </strong>
                <MathText text={detail.guard} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
});
