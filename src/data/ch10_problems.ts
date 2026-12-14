import type { ProofItemData } from './types';

/**
 * Chapter 10: Part 3: Tiered Practice Problems (18 items total)
 * - Level 1 (Core Drills): 5 items (l1.1–l1.5)
 * - Level 2 (Official ISI/CMI PYQs): 8 items (l2.1–l2.8, ALL isPyq: true)
 * - Level 3 (Olympiad & Challenge): 5 items (l3.1–l3.5)
 * Original PDF pages 382–395.
 */
export const CH10_PROBLEM_ITEMS: ProofItemData[] = [
  // =========================================================================
  // LEVEL 1: CORE DRILLS (5 items)
  // =========================================================================
  {
    id: 'l1.1',
    chapter: 10,
    badge: 'L1.1',
    title: 'Difference Divisibility & Congruence Squeeze',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 10 · Level 1 Drill',
    priority: 'essential',
    page: 382,
    statement:
      'Let $P \\in \\mathbb{Z}[X]$ satisfy $P(2) = 5$ and $P(5) = 23$.\n(a) Prove that there is no integer $n$ such that $P(n) = 12$.\n(b) Determine all possible remainders of $P(11)$ upon division by $18$, and exhibit a polynomial realizing every possible remainder.',
    keyIdea:
      'Hit BOTH pairs $(n, 2)$ and $(n, 5)$ with the Master Law $(a - b) \\mid (P(a) - P(b))$: for (a) intersect the divisor sets of $7$ and $11$, and for (b) combine mod $9$ and mod $6$ via $\\operatorname{lcm}(9, 6) = 18$!',
    steps: [
      {
        label: '1. Apply Master Law to P(n) = 12',
        math: [
          '(n - 2) \\mid (P(n) - P(2)) = 7, \\qquad (n - 5) \\mid (P(n) - P(5)) = -11',
        ],
        note: 'Any integer $n$ with $P(n) = 12$ must satisfy both $n - 2 \\in \\{\\pm 1, \\pm 7\\}$ and $n - 5 \\in \\{\\pm 1, \\pm 11\\}$.',
        isKeyManipulation: true,
        tag: 'l1.1-div',
        chips: [{ text: '(n−2) | 7 and (n−5) | 11', tone: 'blue' }],
      },
      {
        label: '2. Intersect the Candidate Sets for n',
        math: [
          'n \\in \\{-5, 1, 3, 9\\} \\cap \\{-6, 4, 6, 16\\} = \\emptyset \\quad (\\bot)',
        ],
        note: 'The two finite candidate sets are completely disjoint, proving $P(n) = 12$ has no integer solution!',
        isKeyManipulation: true,
        tag: 'l1.1-empty',
        chips: [{ text: 'Empty intersection ⇒ impossible', tone: 'red' }],
      },
      {
        label: '3. Congruence Squeeze for P(11) mod 18',
        math: [
          '(11 - 2) = 9 \\mid (P(11) - 5), \\qquad (11 - 5) = 6 \\mid (P(11) - 23)',
          'P(11) \\equiv 5 \\pmod{9}, \\quad P(11) \\equiv 23 \\equiv 5 \\pmod{6} \\implies P(11) \\equiv 5 \\pmod{\\operatorname{lcm}(9, 6) = 18}',
        ],
        note: 'Since $5$ satisfies both congruences simultaneously, $\\operatorname{lcm}(9, 6) = 18$ uniquely pins down $P(11) \\equiv 5 \\pmod{18}$.',
        isKeyManipulation: true,
        tag: 'l1.1-mod18',
        chips: [{ text: 'P(11) ≡ 5 (mod 18)', tone: 'green' }],
      },
      {
        label: '4. Explicit Polynomial Witness',
        math: [
          'P(X) = 6X - 7 \\implies P(2) = 5,\\; P(5) = 23,\\; P(11) = 59 = 3 \\cdot 18 + 5',
        ],
        note: 'The linear polynomial $P(X) = 6X - 7 \\in \\mathbb{Z}[X]$ satisfies both given conditions and confirms remainder $5 \\bmod 18$ is realized!',
        tag: 'l1.1-wit',
        chips: [{ text: 'Witness: P(X) = 6X − 7', tone: 'gold' }],
      },
    ],
    takeaway:
      'Whenever two evaluations $P(a), P(b)$ are given, intersecting divisor sets kills impossible target values while taking $\\operatorname{lcm}(c - a, c - b)$ pins down $P(c)$ modulo the combined modulus!',
    relations: [
      { kind: 'requires', target: '10/thm-10.4' },
    ],
  },
  {
    id: 'l1.2',
    chapter: 10,
    badge: 'L1.2',
    title: 'Prime vs. Composite Moduli in 𝔽ₚ[X]',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 10 · Level 1 Drill',
    page: 382,
    statement:
      '(a) Find all solutions to $x^2 \\equiv 1 \\pmod{24}$ in $\\{0, 1, \\dots, 23\\}$ and explain why this does not contradict Lagrange’s Theorem (Thm 10.7).\n(b) Find the unique polynomial $R(X) \\in \\mathbb{F}_5[X]$ of degree $\\le 4$ such that $R(x) \\equiv x^5 - 2x^2 + 3 \\pmod{5}$ for all $x \\in \\mathbb{Z}$.',
    keyIdea:
      'Split mod $24$ via CRT into $\\bmod 8$ ($4$ roots) and $\\bmod 3$ ($2$ roots) for $4 \\times 2 = 8$ roots; over the field $\\mathbb{F}_5$, collapse $X^5 \\to X$ via Fermat’s Little Theorem!',
    steps: [
      {
        label: '1. Split x² ≡ 1 (mod 24) via CRT',
        math: [
          '24 = 8 \\cdot 3, \\quad \\gcd(8, 3) = 1 \\implies x^2 \\equiv 1 \\pmod{8} \\text{ and } x^2 \\equiv 1 \\pmod{3}',
        ],
        note: 'Modulo $8$, every odd residue $x \\in \\{1, 3, 5, 7\\}$ squares to $1$ ($4$ solutions); modulo $3$, $x \\in \\{1, 2\\}$ ($2$ solutions).',
        isKeyManipulation: true,
        tag: 'l1.2-crt',
        chips: [{ text: '4 × 2 = 8 solutions', tone: 'blue' }],
      },
      {
        label: '2. List All 8 Roots & Explain Lagrange Non-Contradiction',
        math: [
          'x \\equiv 1, 5, 7, 11, 13, 17, 19, \\text{ or } 23 \\pmod{24}',
        ],
        note: 'Lagrange’s Theorem requires a PRIME modulus (so $\\mathbb{F}_p$ is an integral domain). In $\\mathbb{Z}/24\\mathbb{Z}$, zero divisors like $6 \\cdot 4 \\equiv 0$ break Euclid’s Lemma and allow $8 > 2$ roots!',
        tag: 'l1.2-roots',
        chips: [{ text: 'Zero divisors break Lagrange', tone: 'red' }],
      },
      {
        label: '3. Function Collapse Modulo 5',
        math: [
          'X^5 - 2X^2 + 3 = (X^5 - X) + (-2X^2 + X + 3) \\equiv 3X^2 + X + 3 \\pmod{5}',
        ],
        note: 'Since $x^5 \\equiv x \\pmod{5}$ for every $x \\in \\mathbb{F}_5$ and $-2 \\equiv 3 \\pmod{5}$, the reduced polynomial is $R(X) = 3X^2 + X + 3$, unique among degree $\\le 4$ polynomials by Thm 10.8(c)!',
        isKeyManipulation: true,
        tag: 'l1.2-mod5',
        chips: [{ text: 'R(X) = 3X² + X + 3', tone: 'green' }],
      },
    ],
    takeaway:
      'Over a composite modulus, split into prime powers via CRT and multiply root counts; over a prime modulus $p$, replace $X^p \\to X$ to obtain the unique canonical polynomial of degree $\\le p - 1$!',
    relations: [
      { kind: 'requires', target: '10/thm-10.7' },
      { kind: 'requires', target: '10/thm-10.8' },
    ],
  },
  {
    id: 'l1.3',
    chapter: 10,
    badge: 'L1.3',
    title: 'Rational Root Theorem & Algebraic Irrationality',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 10 · Level 1 Drill',
    page: 383,
    statement:
      '(a) Factor $P(X) = 6X^3 - 11X^2 - 4X + 4$ completely over $\\mathbb{Z}[X]$ using the Rational Root Theorem.\n(b) Prove that $\\alpha = \\sqrt[3]{2} + \\sqrt[3]{4}$ is irrational.',
    keyIdea:
      'Use RRT with $P(\\pm 1)$ filtering to factor part (a); for part (b), cube $\\alpha$ using $(a + b)^3 = a^3 + b^3 + 3ab(a + b)$ to build the monic integer polynomial $X^3 - 6X - 6 = 0$, then rule out integer roots by trapping $\\alpha$ between $2$ and $3$!',
    steps: [
      {
        label: '1. Find Rational Roots of 6X³ − 11X² − 4X + 4',
        math: [
          'P(2) = 48 - 44 - 8 + 4 = 0 \\implies P(X) = (X - 2)(6X^2 + X - 2)',
          '6X^2 + X - 2 = (2X - 1)(3X + 2) \\implies P(X) = (X - 2)(2X - 1)(3X + 2)',
        ],
        note: 'Here $u \\mid 4, v \\mid 6$ gives $P(2) = 0$ immediately; dividing by $(X - 2)$ leaves $6X^2 + X - 2$, which factors cleanly into $(2X - 1)(3X + 2)$.',
        isKeyManipulation: true,
        tag: 'l1.3-fac',
        chips: [{ text: '(X−2)(2X−1)(3X+2)', tone: 'blue' }],
      },
      {
        label: '2. Build Monic Cubic for α = ∛2 + ∛4',
        math: [
          '\\alpha^3 = 2 + 4 + 3\\sqrt[3]{2}\\sqrt[3]{4}\\,(\\sqrt[3]{2} + \\sqrt[3]{4}) = 6 + 6\\alpha \\implies \\alpha^3 - 6\\alpha - 6 = 0',
        ],
        note: 'Since $\\sqrt[3]{2}\\sqrt[3]{4} = \\sqrt[3]{8} = 2$, cubing closes immediately onto the monic polynomial $M(X) = X^3 - 6X - 6 \\in \\mathbb{Z}[X]$!',
        isKeyManipulation: true,
        tag: 'l1.3-cubic',
        chips: [{ text: 'M(X) = X³ − 6X − 6', tone: 'violet' }],
      },
      {
        label: '3. Trap α Between Consecutive Integers (or Use Eisenstein)',
        math: [
          '1 < 2 < (\\tfrac{4}{3})^3,\\; 1 < 4 < (\\tfrac{5}{3})^3 \\implies 1 < \\sqrt[3]{2} < \\tfrac{4}{3},\\; 1 < \\sqrt[3]{4} < \\tfrac{5}{3} \\implies 2 < \\alpha < 3',
        ],
        note: 'By the Monic Rational Root Theorem (Thm 10.6(c)), any rational root of $M(X) = X^3 - 6X - 6$ must be an INTEGER. Direct cubing bounds give $1 < \\sqrt[3]{2} < 4/3$ and $1 < \\sqrt[3]{4} < 5/3$, so $2 < \\alpha < 3$ and $\\alpha \\notin \\mathbb{Z}$, forcing $\\alpha \\notin \\mathbb{Q}$! (Even faster, $M(X)$ is irreducible over $\\mathbb{Q}$ by Eisenstein at $p = 2$ or $p = 3$.)',
        isKeyManipulation: true,
        tag: 'l1.3-irrat',
        chips: [
          { text: '2 < α < 3 ⇒ α ∉ ℤ', tone: 'green' },
          { text: 'Also Eisenstein at p = 2, 3', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'Whenever you need irrationality of a nested radical like $\\sqrt[3]{2} + \\sqrt[3]{4}$, find its monic annihilator $M \\in \\mathbb{Z}[X]$ and either bound $\\alpha$ strictly between two consecutive integers or apply Eisenstein!',
    relations: [
      { kind: 'requires', target: '10/thm-10.6' },
    ],
  },
  {
    id: 'l1.4',
    chapter: 10,
    badge: 'L1.4',
    title: 'Integer-Valued Polynomials & Finite Differences',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 10 · Level 1 Drill',
    priority: 'essential',
    page: 384,
    statement:
      'Find the unique polynomial $P(X) \\in \\mathbb{Q}[X]$ of degree $\\le 3$ satisfying $P(0) = 1,\\; P(1) = 4,\\; P(2) = 11,\\; P(3) = 26$. Prove that $P(n) \\in \\mathbb{Z}$ for every $n \\in \\mathbb{Z}$ and compute $P(10)$.',
    keyIdea:
      'Build the forward difference table of $(1, 4, 11, 26)$: the left diagonal $(1, 3, 4, 4)$ gives the Newton expansion $P(X) = 1 + 3\\binom{X}{1} + 4\\binom{X}{2} + 4\\binom{X}{3}$ in three seconds!',
    steps: [
      {
        label: '1. Construct the Forward Difference Triangle',
        math: [
          '\\Delta^0:\\; 1,\\; 4,\\; 11,\\; 26 \\qquad \\Delta^1:\\; 3,\\; 7,\\; 15 \\qquad \\Delta^2:\\; 4,\\; 8 \\qquad \\Delta^3:\\; 4',
        ],
        note: 'Each row subtracts consecutive entries of the row above; the left diagonal reads off $c_0 = 1,\\; c_1 = 3,\\; c_2 = 4,\\; c_3 = 4$.',
        isKeyManipulation: true,
        tag: 'l1.4-tri',
        chips: [{ text: 'Left edge = (1, 3, 4, 4)', tone: 'blue' }],
      },
      {
        label: '2. Write Newton Form and Expand',
        math: [
          'P(X) = 1 + 3\\binom{X}{1} + 4\\binom{X}{2} + 4\\binom{X}{3} = 1 + 3X + 2X(X-1) + \\frac{2}{3}X(X-1)(X-2)',
          'P(X) = \\frac{2}{3}X^3 + \\frac{7}{3}X + 1',
        ],
        note: 'Notice that the $X^2$ terms cancel ($2X^2 - 2X^2 = 0$), leaving $P(X) = \\frac{2}{3}X^3 + \\frac{7}{3}X + 1$, unique by Thm 10.10.',
        isKeyManipulation: true,
        tag: 'l1.4-exp',
        chips: [{ text: 'P(X) = (2X³ + 7X + 3)/3', tone: 'violet' }],
      },
      {
        label: '3. Integer-Valuedness & Rapid Evaluation at X = 10',
        math: [
          'P(n) = 1 + 3\\binom{n}{1} + 4\\binom{n}{2} + 4\\binom{n}{3} \\in \\mathbb{Z} \\quad (\\forall n \\in \\mathbb{Z})',
          'P(10) = 1 + 3(10) + 4(45) + 4(120) = 1 + 30 + 180 + 480 = 691',
        ],
        note: 'Because every Newton coefficient $(1, 3, 4, 4)$ is an integer, Pólya’s Theorem (Thm 10.11) guarantees $P(n) \\in \\mathbb{Z}$ for ALL $n \\in \\mathbb{Z}$, and plugging $X = 10$ into the binomial form computes $P(10) = 691$ cleanly without fractions!',
        isKeyManipulation: true,
        tag: 'l1.4-eval',
        chips: [
          { text: 'All cₖ ∈ ℤ ⇒ P(ℤ) ⊆ ℤ', tone: 'green' },
          { text: 'P(10) = 691', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'Never set up a $4 \\times 4$ linear system for consecutive integer inputs; the forward difference triangle produces the exact Newton polynomial and proves integer-valuedness simultaneously!',
    relations: [
      { kind: 'requires', target: '10/def-10.9' },
      { kind: 'requires', target: '10/thm-10.10' },
      { kind: 'requires', target: '10/thm-10.11' },
    ],
  },
  {
    id: 'l1.5',
    chapter: 10,
    badge: 'L1.5',
    title: "Gauss's Lemma & Shifted Eisenstein",
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 10 · Level 1 Drill',
    priority: 'essential',
    page: 385,
    statement:
      'Prove that both of the following polynomials are irreducible in $\\mathbb{Q}[X]$:\n(a) $P(X) = 3X^5 - 10X^3 + 20X^2 - 15X + 5$,\n(b) $Q(X) = X^3 - 3X - 1$.',
    keyIdea:
      'Part (a) falls to Eisenstein directly at $p = 5$; part (b) has constant term $-1$, so shift $X = Y + 1$ to expose $Q(Y + 1) = Y^3 + 3Y^2 - 3$, which falls instantly to Eisenstein at $p = 3$!',
    steps: [
      {
        label: '1. Direct Eisenstein on P(X) at p = 5',
        math: [
          'P(X) = 3X^5 + 0X^4 - 10X^3 + 20X^2 - 15X + 5',
          '5 \\nmid 3, \\qquad 5 \\mid 0, -10, 20, -15, 5, \\qquad 25 \\nmid 5',
        ],
        note: 'All three Eisenstein conditions (Thm 10.15) hold at $p = 5$ (remember $5 \\mid 0$ for the missing $X^4$ term!). Thus $P(X)$ is irreducible in $\\mathbb{Q}[X]$.',
        isKeyManipulation: true,
        tag: 'l1.5-a',
        chips: [{ text: 'Direct Eisenstein at p = 5', tone: 'blue' }],
      },
      {
        label: '2. Shift Q(X) = X³ − 3X − 1 by X = Y + 1',
        math: [
          'Q(Y + 1) = (Y + 1)^3 - 3(Y + 1) - 1 = (Y^3 + 3Y^2 + 3Y + 1) - 3Y - 3 - 1 = Y^3 + 3Y^2 - 3',
        ],
        note: 'Shifting $X = Y + 1$ reveals hidden Eisenstein symmetry: the linear terms $3Y - 3Y$ cancel completely, leaving $Y^3 + 3Y^2 - 3$, where $p = 3$ divides every non-leading coefficient but $9 \\nmid (-3)$!',
        isKeyManipulation: true,
        tag: 'l1.5-shift',
        chips: [{ text: 'Q(Y+1) = Y³ + 3Y² − 3', tone: 'violet' }],
      },
      {
        label: '3. Apply Eisenstein at p = 3 (Plus RRT Check)',
        math: [
          '3 \\nmid 1, \\qquad 3 \\mid 3, 0, -3, \\qquad 9 \\nmid (-3) \\implies Q(Y + 1) \\text{ irreducible} \\implies Q(X) \\text{ irreducible}',
        ],
        note: 'Since $X \\mapsto Y + 1$ is invertible over $\\mathbb{Q}$, irreducibility of $Q(Y+1)$ proves irreducibility of $Q(X)$ (also verifiable for a cubic by checking $Q(\\pm 1) = -3, 1 \\neq 0$).',
        isKeyManipulation: true,
        tag: 'l1.5-b',
        chips: [
          { text: 'Shifted Eisenstein at p = 3', tone: 'green' },
          { text: 'Also cubic RRT check!', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'For degree $2$ or $3$ polynomials, no rational root already implies irreducibility over $\\mathbb{Q}$; for higher degrees (or quick verification), always test direct Eisenstein and shifts $X \\mapsto Y \\pm 1$!',
    relations: [
      { kind: 'requires', target: '10/lem-10.14' },
      { kind: 'requires', target: '10/thm-10.15' },
    ],
  },

  // =========================================================================
  // LEVEL 2: OFFICIAL ISI / CMI PYQs (8 items, ALL isPyq: true)
  // =========================================================================
  {
    id: 'l2.1',
    chapter: 10,
    badge: 'L2.1',
    title: 'Zero-Returning Integer Polynomial Orbit (ISI UGB 2019)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2019, Q7',
    isPyq: true,
    page: 385,
    statement:
      'Let $f(x)$ be a polynomial with integer coefficients. Define a sequence of integers by $a_1 = f(0)$ and $a_n = f(a_{n-1})$ for $n \\ge 2$. Suppose there exists $k \\ge 3$ such that $a_k = 0$. Prove that either $a_1 = 0$ or $a_2 = 0$.',
    keyIdea:
      'Adjoin $a_0 := 0$ so the sequence becomes the orbit of $0$ under $f$; pick the MINIMAL $m \\ge 1$ with $a_m = 0$, forming a cycle of $m$ distinct integers, and invoke Theorem 10.5 to force $m \\le 2$!',
    steps: [
      {
        label: '1. Adjoin a₀ = 0 and Select Minimal Return Index m',
        math: [
          'a_0 := 0, \\quad a_{n} = f(a_{n-1}) \\; (n \\ge 1), \\qquad m := \\min\\{t \\ge 1 : a_t = 0\\}',
        ],
        note: 'Because $a_k = 0$ for some $k \\ge 3$, the set $\\{t \\ge 1 : a_t = 0\\}$ is nonempty, so a smallest positive return time $m \\le k$ exists.',
        tag: 'l2.1-min',
        chips: [{ text: 'a₀ = 0, m minimal', tone: 'blue' }],
      },
      {
        label: '2. Prove a₀, a₁, …, aₘ₋₁ Are Pairwise Distinct',
        math: [
          '0 \\le i < j < m,\\; a_i = a_j \\implies a_{m - (j - i)} = f^{(m - j)}(a_i) = f^{(m - j)}(a_j) = a_m = 0',
        ],
        note: 'Since $0 < m - (j - i) < m$, any repeat among $a_0, \\dots, a_{m-1}$ would force an earlier zero strictly before $m$, contradicting minimality of $m$!',
        isKeyManipulation: true,
        tag: 'l2.1-dist',
        chips: [{ text: 'Pure m-cycle of distinct integers', tone: 'violet' }],
      },
      {
        label: '3. Invoke Cycle-Length Theorem (Thm 10.5)',
        math: [
          'f(a_0) = a_1,\\; f(a_1) = a_2,\\; \\dots,\\; f(a_{m-1}) = a_0 \\implies m \\le 2 \\implies a_1 = 0 \\text{ or } a_2 = 0',
        ],
        note: 'Theorem 10.5 forbids any integer polynomial from ever forming a cycle of length $\\ge 3$, so the orbit returning to $0$ must close in $m = 1$ step ($a_1 = 0$) or $m = 2$ steps ($a_2 = 0$)!',
        isKeyManipulation: true,
        tag: 'l2.1-done',
        chips: [{ text: 'm ≤ 2 ⇒ a₁ = 0 or a₂ = 0', tone: 'green' }],
      },
    ],
    takeaway:
      'ISI UGB 2019 Q7 is a direct application of Theorem 10.5; the ONLY subtlety needed for full credit is passing to the minimal return index $m$ to prove the cycle elements are pairwise distinct!',
    relations: [
      { kind: 'requires', target: '10/thm-10.5' },
    ],
  },
  {
    id: 'l2.2',
    chapter: 10,
    badge: 'L2.2',
    title: 'Two Integer Power Differences Force Integrality (CMI 2014)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2014, B2',
    isPyq: true,
    priority: 'essential',
    page: 386,
    statement:
      'Let $x$ be a real number such that both $x^{2014} - x^{2004}$ and $x^{2009} - x^{2004}$ are integers. Prove that $x$ must be an integer.',
    keyIdea:
      'Notice the exponents differ by $10$ and $5$: divide $m = x^{2004}(x^{10} - 1)$ by $n = x^{2004}(x^5 - 1)$ to force $x^5 \\in \\mathbb{Q}$, then cascade $x^{2004} \\in \\mathbb{Q} \\implies x = (x^5)^{401} / x^{2004} \\in \\mathbb{Q}$, and finish by the Monic Rational Root Theorem!',
    steps: [
      {
        label: '1. Name the Integers and Handle Edge Case n = 0',
        math: [
          'm := x^{2014} - x^{2004} = x^{2004}(x^{10} - 1) \\in \\mathbb{Z}, \\qquad n := x^{2009} - x^{2004} = x^{2004}(x^5 - 1) \\in \\mathbb{Z}',
        ],
        note: 'If $n = 0$, then $x^{2004} = 0$ or $x^5 = 1$. Since $x \\in \\mathbb{R}$, this forces $x = 0$ or $x = 1$, both of which are integers!',
        tag: 'l2.2-edge',
        chips: [{ text: 'n = 0 ⇒ x ∈ {0, 1}', tone: 'ink' }],
      },
      {
        label: '2. Divide m by n to Force x⁵ ∈ ℚ',
        math: [
          'n \\neq 0 \\implies \\frac{m}{n} = \\frac{x^{2004}(x^{10} - 1)}{x^{2004}(x^5 - 1)} = x^5 + 1 \\in \\mathbb{Q} \\implies x^5 \\in \\mathbb{Q}',
        ],
        note: 'Since $n \\neq 0$, we automatically have $x \\neq 0$ and $x^5 \\neq 1$, so canceling $x^{2004}(x^5 - 1)$ is completely legal and immediately proves $x^5 \\in \\mathbb{Q}$!',
        isKeyManipulation: true,
        tag: 'l2.2-x5',
        chips: [{ text: 'm / n = x⁵ + 1 ∈ ℚ', tone: 'blue' }],
      },
      {
        label: '3. Cascade x²⁰⁰⁴ ∈ ℚ and Use gcd(5, 2004) = 1 to Force x ∈ ℚ',
        math: [
          'x^{2004} = \\frac{n}{x^5 - 1} \\in \\mathbb{Q} \\implies x = \\frac{x^{2005}}{x^{2004}} = \\frac{(x^5)^{401}}{x^{2004}} \\in \\mathbb{Q}',
        ],
        note: 'Because $5 \\cdot 401 - 2004 = 1$, dividing $(x^5)^{401} \\in \\mathbb{Q}$ by $x^{2004} \\in \\mathbb{Q} \\setminus \\{0\\}$ proves $x$ is RATIONAL!',
        isKeyManipulation: true,
        tag: 'l2.2-rat',
        chips: [{ text: '5·401 − 2004 = 1 ⇒ x ∈ ℚ', tone: 'violet' }],
      },
      {
        label: '4. Upgrade x ∈ ℚ to x ∈ ℤ via Monic RRT',
        math: [
          'P(X) := X^{2014} - X^{2004} - m \\in \\mathbb{Z}[X] \\text{ monic}, \\qquad P(x) = 0 \\implies x \\in \\mathbb{Z}',
        ],
        note: 'By Theorem 10.6(c), every rational root of a monic integer polynomial MUST be an integer. Hence $x \\in \\mathbb{Z}$!',
        isKeyManipulation: true,
        tag: 'l2.2-int',
        chips: [{ text: 'Monic RRT ⇒ x ∈ ℤ!', tone: 'green' }],
      },
    ],
    takeaway:
      'The golden two-step CMI blueprint: (1) use algebraic ratios + Bézout on exponents to prove $x \\in \\mathbb{Q}$, then (2) invoke the Monic Rational Root Theorem (Thm 10.6(c)) to promote $x \\in \\mathbb{Q}$ to $x \\in \\mathbb{Z}$!',
    relations: [
      { kind: 'requires', target: '10/lem-10.20' },
      { kind: 'requires', target: '10/thm-10.6' },
    ],
  },
  {
    id: 'l2.3',
    chapter: 10,
    badge: 'L2.3',
    title: 'Periodic Zero Divisibility in Linear Recurrences (CMI 2012)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2012, B7',
    isPyq: true,
    priority: 'essential',
    page: 387,
    statement:
      'Let $a, b$ be integers, and define a sequence by $c_0 = 0$, $c_1$ any integer, and $c_{n+2} = a c_{n+1} + b c_n$ for all $n \\ge 0$. Let $k \\ge 1$ be any positive integer with $\\gcd(k, b) = 1$. Prove that $k \\mid c_n$ for infinitely many $n \\ge 0$.',
    keyIdea:
      'Track consecutive residue pairs $u_n = (c_n, c_{n+1}) \\bmod k$: by Pigeonhole some state repeats ($u_i = u_{i+d}$), and because $\\gcd(k, b) = 1$, $b$ is INVERTIBLE mod $k$ so we can run the recurrence BACKWARD all the way to $u_0 = u_d$!',
    steps: [
      {
        label: '1. Pigeonhole on Finite State Pairs mod k',
        math: [
          'u_n := (c_n \\bmod k,\\; c_{n+1} \\bmod k) \\in (\\mathbb{Z}/k\\mathbb{Z})^2 \\quad (k^2 \\text{ total states})',
        ],
        note: 'Among the $k^2 + 1$ pairs $u_0, u_1, \\dots, u_{k^2}$, two must coincide: there exist $0 \\le i < j \\le k^2$ with $u_i = u_j$. Set $d := j - i \\ge 1$.',
        tag: 'l2.3-php',
        chips: [{ text: 'k² + 1 pairs ⇒ uᵢ = uᵢ₊d', tone: 'blue' }],
      },
      {
        label: '2. Invert b mod k to Run the Recurrence Backward',
        math: [
          '\\gcd(k, b) = 1 \\implies \\exists\\, b^{-1} \\bmod k: \\quad c_n \\equiv b^{-1}(c_{n+2} - a c_{n+1}) \\pmod{k}',
        ],
        note: 'Because $b$ is invertible modulo $k$, each state pair $u_{n+1} = (c_{n+1}, c_{n+2})$ uniquely determines the PREVIOUS pair $u_n = (c_n, c_{n+1})$ modulo $k$!',
        isKeyManipulation: true,
        tag: 'l2.3-back',
        chips: [{ text: 'gcd(k, b) = 1 ⇒ reversible!', tone: 'violet' }],
      },
      {
        label: '3. Rewind to Pure Periodicity Starting at Index 0',
        math: [
          'u_i = u_{i+d} \\implies u_{i-1} = u_{i+d-1} \\implies \\dots \\implies u_0 = u_d',
        ],
        note: 'Rewinding $i$ steps reaches $u_0 = u_d$, and stepping forward proves $u_{n+d} = u_n$ for ALL $n \\ge 0$ (pure periodicity with zero pre-period!).',
        isKeyManipulation: true,
        tag: 'l2.3-pure',
        chips: [{ text: 'Purely periodic: uₙ₊d = uₙ', tone: 'green' }],
      },
      {
        label: '4. Harvest Infinitely Many Multiples of k',
        math: [
          'c_{md} \\equiv c_0 = 0 \\pmod{k} \\implies k \\mid c_{md} \\quad (\\forall m \\ge 0)',
        ],
        note: 'Every multiple $n = md$ ($m = 0, 1, 2, \\dots$) satisfies $k \\mid c_{md}$, yielding infinitely many indices divisible by $k$!',
        tag: 'l2.3-done',
        chips: [{ text: 'k | c(md) for all m ≥ 0', tone: 'gold' }],
      },
    ],
    takeaway:
      'Whenever a linear recurrence modulo $k$ has leading/trailing coefficient coprime to $k$, the transition map on state tuples is a BIJECTION; forcing PURE periodicity with no pre-period tail!',
    relations: [
      { kind: 'requires', target: '10/thm-10.4' },
      { kind: 'motivates', target: '10/l2.8' },
    ],
  },
  {
    id: 'l2.4',
    chapter: 10,
    badge: 'L2.4',
    title: 'Integer Polynomial Annihilating i + ω (ISI UGB 2020)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2020, Q1',
    isPyq: true,
    page: 387,
    statement:
      'Let $i = \\sqrt{-1}$ and let $\\omega = e^{2\\pi i/3}$ be a primitive cube root of unity (so $\\omega^2 + \\omega + 1 = 0$). Construct a nonzero polynomial $f(x) \\in \\mathbb{Z}[x]$ such that $f(i + \\omega) = 0$.',
    keyIdea:
      'Set $\\alpha = i + \\omega$, isolate $i = \\alpha - \\omega$, square to kill $i$ and replace $\\omega^2 = -\\omega - 1$: this solves linearly for $\\omega = \\alpha^2 / (2\\alpha + 1)$, which plugs straight into $\\omega^2 + \\omega + 1 = 0$!',
    steps: [
      {
        label: '1. Isolate i and Square to Eliminate It',
        math: [
          '\\alpha = i + \\omega \\implies i = \\alpha - \\omega \\implies -1 = \\alpha^2 - 2\\alpha\\omega + \\omega^2',
        ],
        note: 'Instead of expanding $(i + \\omega)^k$ blindly, isolate the simpler root $i = \\alpha - \\omega$ and square once: $i^2 = -1$ immediately kills $i$ and leaves only $\\omega$ to eliminate!',
        tag: 'l2.4-iso',
        chips: [{ text: 'i = α − ω ⇒ square', tone: 'blue' }],
      },
      {
        label: '2. Replace ω² = −ω − 1 to Express ω Rationally in α',
        math: [
          '-1 = \\alpha^2 - 2\\alpha\\omega + (-\\omega - 1) \\implies (2\\alpha + 1)\\omega = \\alpha^2',
        ],
        note: 'The $-1$ cancels from BOTH sides cleanly! Notice $2\\alpha + 1 = 2i + (2\\omega + 1) = (2 + \\sqrt{3})i \\neq 0$.',
        isKeyManipulation: true,
        tag: 'l2.4-lin',
        chips: [{ text: '(2α + 1)ω = α²', tone: 'violet' }],
      },
      {
        label: '3. Substitute into (2α + 1)²(ω² + ω + 1) = 0',
        math: [
          '\\bigl((2\\alpha + 1)\\omega\\bigr)^2 + (2\\alpha + 1)\\bigl((2\\alpha + 1)\\omega\\bigr) + (2\\alpha + 1)^2 = 0',
          '\\alpha^4 + (2\\alpha + 1)\\alpha^2 + (2\\alpha + 1)^2 = 0',
        ],
        note: 'Plugging the rational expression for $\\omega$ into $\\omega^2 + \\omega + 1 = 0$ and multiplying through by $(2\\alpha + 1)^2$ clears every denominator cleanly into a degree-$4$ integer polynomial!',
        isKeyManipulation: true,
        tag: 'l2.4-sub',
        chips: [{ text: 'Substitute (2α+1)ω = α²', tone: 'green' }],
      },
      {
        label: '4. Expand to Obtain the Monic Quartic f(x)',
        math: [
          'f(x) = x^4 + (2x^3 + x^2) + (4x^2 + 4x + 1) = x^4 + 2x^3 + 5x^2 + 4x + 1',
        ],
        note: 'Quick verification: $i + \\omega = -\\frac{1}{2} + \\bigl(1 + \\frac{\\sqrt{3}}{2}\\bigr)i$ satisfies $f(i+\\omega) = 0$. Moreover, Step 2 gives $\\omega = \\alpha^2/(2\\alpha + 1) \\in \\mathbb{Q}(\\alpha)$ so $i \\in \\mathbb{Q}(\\alpha)$ as well, giving $[\\mathbb{Q}(\\alpha) : \\mathbb{Q}] = [\\mathbb{Q}(i, \\sqrt{3}) : \\mathbb{Q}] = 4$ (as $\\sqrt{3} \\notin \\mathbb{Q}(i)$), so $f$ is indeed the minimal polynomial of $i + \\omega$!',
        tag: 'l2.4-exp',
        chips: [{ text: 'x⁴ + 2x³ + 5x² + 4x + 1', tone: 'gold' }],
      },
    ],
    takeaway:
      'To build an integer polynomial for a sum $\\alpha = \\beta + \\gamma$ of two quadratic algebraic numbers, isolate one term, square using its quadratic relation to solve linearly for the other, and substitute into the second quadratic relation!',
    relations: [
      { kind: 'requires', target: '10/def-10.17' },
      { kind: 'requires', target: '10/thm-10.18' },
    ],
  },
  {
    id: 'l2.5',
    chapter: 10,
    badge: 'L2.5',
    title: 'Parity Obstruction to Integer Roots (ISI Sample UGB)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q29',
    isPyq: true,
    priority: 'essential',
    page: 388,
    statement:
      'Let $P(x) \\in \\mathbb{Z}[x]$ be a monic polynomial such that both $P(0)$ and $P(1)$ are odd integers. Prove that $P(x) = 0$ has no integer root (in fact, no rational root).',
    keyIdea:
      'Every integer $r$ is congruent to either $0$ or $1$ modulo $2$, so by the Master Law (Thm 10.4), $P(r) \\equiv P(0)$ or $P(1) \\equiv 1 \\pmod{2}$; hence $P(r)$ can NEVER equal $0$!',
    steps: [
      {
        label: '1. Split Any Candidate Integer Root by Parity',
        math: [
          'r \\in \\mathbb{Z} \\implies r \\equiv 0 \\pmod{2} \\quad \\text{or} \\quad r \\equiv 1 \\pmod{2}',
        ],
        note: 'There are only two residue classes modulo $2$: even integers ($r \\equiv 0$) and odd integers ($r \\equiv 1$).',
        tag: 'l2.5-par',
        chips: [{ text: 'r ≡ 0 or 1 (mod 2)', tone: 'blue' }],
      },
      {
        label: '2. Apply Master Law Modulo 2',
        math: [
          'r \\equiv 0 \\pmod{2} \\implies P(r) \\equiv P(0) \\equiv 1 \\pmod{2}',
          'r \\equiv 1 \\pmod{2} \\implies P(r) \\equiv P(1) \\equiv 1 \\pmod{2}',
        ],
        note: 'By Theorem 10.4, $P(r) \\equiv P(r \\bmod 2) \\pmod{2}$. In BOTH cases $P(r)$ is odd, whereas $0$ is even!',
        isKeyManipulation: true,
        tag: 'l2.5-mod2',
        chips: [{ text: 'P(r) ≡ 1 ≢ 0 (mod 2)', tone: 'green' }],
      },
      {
        label: '3. Extend to All Rational Roots via Monic RRT',
        math: [
          'P(r) \\neq 0 \\; (\\forall r \\in \\mathbb{Z}) \\quad \\text{and} \\quad P \\text{ monic} \\implies P \\text{ has no rational root}',
        ],
        note: 'Because $P$ is monic, any rational root would have to be an integer by Theorem 10.6(c), so $P$ has no rational roots at all! (Notice that even WITHOUT monicity, $P(0), P(1)$ odd already rules out all integer roots.)',
        tag: 'l2.5-rrt',
        chips: [{ text: 'No integer (or rational) root', tone: 'gold' }],
      },
    ],
    takeaway:
      'Whenever you need to show $P(x) = 0$ has no integer roots, ALWAYS test modulo $2$ first: if $P(0)$ and $P(1)$ are both odd, the problem dies in two lines!',
    relations: [
      { kind: 'requires', target: '10/thm-10.4' },
      { kind: 'requires', target: '10/thm-10.6' },
    ],
  },
  {
    id: 'l2.6',
    chapter: 10,
    badge: 'L2.6',
    title: 'Unique Irrational Root of x⁵ + x = 10 (ISI Sample UGB)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q46(c)',
    isPyq: true,
    page: 388,
    statement:
      'Prove that the equation $x^5 + x = 10$ has a unique real root $r$, and prove that $r$ is irrational.',
    keyIdea:
      'Show $g(x) = x^5 + x - 10$ is strictly increasing ($g\'(x) = 5x^4 + 1 > 0$) with $g(1) < 0 < g(2)$ to trap the unique real root in $(1, 2)$, then apply the Monic Rational Root Theorem!',
    steps: [
      {
        label: '1. Existence and Uniqueness via Calculus',
        math: [
          'g(x) := x^5 + x - 10, \\qquad g\'(x) = 5x^4 + 1 \\ge 1 > 0 \\quad (\\forall x \\in \\mathbb{R})',
        ],
        note: 'Because $g$ is continuous with $\\lim_{x \\to -\\infty} g(x) = -\\infty$, $\\lim_{x \\to +\\infty} g(x) = +\\infty$, and $g\'(x) > 0$ everywhere, the Intermediate Value Theorem plus strict monotonicity give a UNIQUE real root $r$.',
        isKeyManipulation: true,
        tag: 'l2.6-uniq',
        chips: [{ text: 'g′(x) = 5x⁴ + 1 > 0', tone: 'blue' }],
      },
      {
        label: '2. Trap r Strictly Between 1 and 2',
        math: [
          'g(1) = 1 + 1 - 10 = -8 < 0 < 24 = 32 + 2 - 10 = g(2) \\implies 1 < r < 2',
        ],
        note: 'Since $g(1) < 0 < g(2)$ and $g$ is strictly increasing, the unique real root satisfies $1 < r < 2$, so $r$ is NOT an integer!',
        isKeyManipulation: true,
        tag: 'l2.6-trap',
        chips: [{ text: '1 < r < 2 ⇒ r ∉ ℤ', tone: 'violet' }],
      },
      {
        label: '3. Monic Rational Root Theorem Forces Irrationality',
        math: [
          'g(X) = X^5 + X - 10 \\in \\mathbb{Z}[X] \\text{ monic}, \\quad g(r) = 0, \\quad r \\notin \\mathbb{Z} \\implies r \\notin \\mathbb{Q}',
        ],
        note: 'By Theorem 10.6(c), any rational root of a monic integer polynomial must be an integer. Since $r \\in (1, 2)$ is not an integer, $r$ MUST be irrational!',
        isKeyManipulation: true,
        tag: 'l2.6-irrat',
        chips: [{ text: 'r irrational (Q.E.D.)', tone: 'green' }],
      },
    ],
    takeaway:
      'Never waste time testing all divisors of $10$ with RRT when you can just trap $1 < r < 2$: any root strictly between two consecutive integers of a monic $\\mathbb{Z}[X]$ polynomial is INSTANTLY irrational!',
    relations: [
      { kind: 'requires', target: '10/thm-10.6' },
    ],
  },
  {
    id: 'l2.7',
    chapter: 10,
    badge: 'L2.7',
    title: 'Distinct Integer Roots of X³ − X + n = 0 (ISI UGA 2019)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2019, Q28',
    isPyq: true,
    priority: 'essential',
    page: 389,
    statement:
      'The number of integers $n$ for which the polynomial $X^3 - X + n = 0$ has three distinct integer roots is:\n(A) $0$  (B) $1$  (C) $2$  (D) infinitely many.',
    keyIdea:
      'Use Vieta’s formulas to compute the sum of SQUARES of the three roots: $r_1^2 + r_2^2 + r_3^2 = (r_1 + r_2 + r_3)^2 - 2(r_1 r_2 + r_2 r_3 + r_3 r_1) = 0 - 2(-1) = 2$, which pins down $\\{r_1, r_2, r_3\\} = \\{-1, 0, 1\\}$ uniquely!',
    steps: [
      {
        label: '1. Write Vieta’s Elementary Symmetric Sums',
        math: [
          'r_1 + r_2 + r_3 = 0, \\qquad r_1 r_2 + r_2 r_3 + r_3 r_1 = -1, \\qquad r_1 r_2 r_3 = -n',
        ],
        note: 'Vieta’s formulas turn the three distinct integer roots $r_1 < r_2 < r_3$ of $X^3 + 0X^2 - X + n = 0$ into rigid elementary symmetric sums: their sum is $0$ and their pairwise sum is $-1$.',
        tag: 'l2.7-vieta',
        chips: [{ text: 'e₁ = 0, e₂ = −1, e₃ = −n', tone: 'blue' }],
      },
      {
        label: '2. Compute the Sum of Squares r₁² + r₂² + r₃²',
        math: [
          'r_1^2 + r_2^2 + r_3^2 = (r_1 + r_2 + r_3)^2 - 2(r_1 r_2 + r_2 r_3 + r_3 r_1) = 0^2 - 2(-1) = 2',
        ],
        note: 'Squaring the sum gives $r_1^2 + r_2^2 + r_3^2 = 0^2 - 2(-1) = 2$: three distinct integers whose squares sum to just $2$ can ONLY be $\\{-1, 0, 1\\}$, collapsing the whole problem instantly!',
        isKeyManipulation: true,
        tag: 'l2.7-sq',
        chips: [{ text: 'r₁² + r₂² + r₃² = 2!', tone: 'green' }],
      },
      {
        label: '3. Pin Down the Unique Root Triple and Value of n',
        math: [
          'r_i^2 \\le 2 \\implies r_i \\in \\{-1, 0, 1\\} \\implies \\{r_1, r_2, r_3\\} = \\{-1, 0, 1\\} \\implies n = -r_1 r_2 r_3 = 0',
        ],
        note: 'Checking $n = 0$: $X^3 - X = X(X - 1)(X + 1)$ indeed has three distinct integer roots $-1, 0, 1$. Thus there is **exactly $1$** such integer $n$ → **Option (B)**!',
        isKeyManipulation: true,
        tag: 'l2.7-ans',
        chips: [
          { text: 'Unique n = 0', tone: 'violet' },
          { text: 'Answer: (B) 1', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'Whenever a polynomial has missing/small $X^{n-1}$ and $X^{n-2}$ coefficients and integer roots, IMMEDIATELY compute $\\sum r_i^2 = e_1^2 - 2e_2$; it collapses the root search to a handful of tiny integers!',
    relations: [
      { kind: 'requires', target: '10/thm-10.3' },
    ],
  },
  {
    id: 'l2.8',
    chapter: 10,
    badge: 'L2.8',
    title: 'Lucas-Chebyshev Functional Equation on ℤ (ISI UGA 2022)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2022, Q6',
    isPyq: true,
    priority: 'essential',
    page: 390,
    statement:
      'Suppose $f : \\mathbb{Z} \\to \\mathbb{Z}$ satisfies $f(x)f(y) = f(x + y) + f(x - y)$ for all $x, y \\in \\mathbb{Z}$, and $f(1) = 3$. Then $f(7)$ equals:\n(A) $123$  (B) $322$  (C) $843$  (D) $2207$.',
    keyIdea:
      'Plug $y = 0$ to pin down $f(0) = 2$, then plug $y = 1$ to unlock the linear recurrence $f(n + 1) = 3f(n) - f(n - 1)$, which marches directly up to $f(7) = 843$ (the even Lucas sequence $L_{2n}$)!',
    steps: [
      {
        label: '1. Set y = 0 to Determine f(0)',
        math: [
          'f(1)f(0) = f(1) + f(1) \\implies 3 f(0) = 6 \\implies f(0) = 2',
        ],
        note: 'Plugging $x = 1, y = 0$ immediately forces $f(0) = 2$ without needing to rule out $f(0) = 0$ separately.',
        isKeyManipulation: true,
        tag: 'l2.8-f0',
        chips: [{ text: 'f(0) = 2', tone: 'blue' }],
      },
      {
        label: '2. Set y = 1 to Extract the Chebyshev-Lucas Recurrence',
        math: [
          'f(n)f(1) = f(n + 1) + f(n - 1) \\implies f(n + 1) = 3f(n) - f(n - 1)',
        ],
        note: 'This is the exact Chebyshev recurrence $2T_n(3/2)$ (equivalently $f(n) = L_{2n} = \\phi^{2n} + \\phi^{-2n}$, where $\\phi^2 + \\phi^{-2} = 3$).',
        isKeyManipulation: true,
        tag: 'l2.8-rec',
        chips: [{ text: 'f(n+1) = 3f(n) − f(n−1)', tone: 'violet' }],
      },
      {
        label: '3. March Forward to f(7)',
        math: [
          'f(0) = 2,\\; f(1) = 3,\\; f(2) = 7,\\; f(3) = 18,\\; f(4) = 47',
          'f(5) = 3(47) - 18 = 123, \\quad f(6) = 3(123) - 47 = 322, \\quad f(7) = 3(322) - 123 = 843',
        ],
        note: 'Double-check using $f(3)f(4) = f(7) + f(1)$: $18 \\cdot 47 = 846 = 843 + 3$ ✓! Thus $f(7) = 843$ → **Option (C)**!',
        isKeyManipulation: true,
        tag: 'l2.8-val',
        chips: [
          { text: 'Check: 18·47 − 3 = 843 ✓', tone: 'green' },
          { text: 'Answer: (C) 843', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'Always cross-check a recurrence computation on an MCQ with a multiplicative shortcut like $f(7) = f(3)f(4) - f(1)$; it catches any arithmetic slip in two seconds!',
  },

  // =========================================================================
  // LEVEL 3: OLYMPIAD & CHALLENGE (5 items)
  // =========================================================================
  {
    id: 'l3.1',
    chapter: 10,
    badge: 'L3.1',
    title: 'Bounding Periodic Integer Points of P⁽ᵏ⁾(t) = t (IMO 2006 Q5)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'IMO 2006, Problem 5',
    page: 390,
    bookFigure: 'Fig 10.7 · Cross-Divisibility & Shared Midpoint Mirror Lock for IMO 2006 Q5',
    statement:
      'Let $P(X) \\in \\mathbb{Z}[X]$ be a polynomial of degree $n > 1$, and let $k \\ge 1$ be a positive integer. Define $Q(X) := P(P(\\cdots P(X)\\cdots))$ ($k$ times). Prove that there are at most $n$ integers $t$ such that $Q(t) = t$.',
    keyIdea:
      'By Theorem 10.5, every integer root $t$ of $Q(t) = t$ satisfies $P(P(t)) = t$. If a genuine $2$-cycle $\\{t_0, t_1\\}$ exists, cross-divisibility $|t - t_0| = |P(t) - t_1|$ and $|t - t_1| = |P(t) - t_0|$ forces EVERY periodic point $t$ to share the SAME midpoint: $P(t) + t = t_0 + t_1$, a degree-$n$ equation!',
    steps: [
      {
        label: '1. Collapse Every Solution to P(P(t)) = t via Thm 10.5',
        math: [
          'S := \\{t \\in \\mathbb{Z} : P^{(k)}(t) = t\\} \\implies \\forall t \\in S:\\; P(P(t)) = t',
        ],
        note: 'By WE 10.26 (from Thm 10.5), every integer periodic point of $P$ has minimal period $1$ or $2$, so $P(P(t)) = t$ for EVERY $t \\in S$.',
        isKeyManipulation: true,
        tag: 'l3.1-collapse',
        chips: [{ text: 'All t ∈ S satisfy P(P(t)) = t', tone: 'blue' }],
      },
      {
        label: '2. Case 1: Every t ∈ S Is a Fixed Point',
        math: [
          '\\forall t \\in S:\\; P(t) - t = 0 \\implies |S| \\le \\deg(P(X) - X) = n',
        ],
        note: 'Since $\\deg P = n > 1$, $P(X) - X$ is a nonzero polynomial of degree $n$, so it has at most $n$ roots.',
        tag: 'l3.1-c1',
        chips: [{ text: 'deg(P(X) − X) = n ⇒ |S| ≤ n', tone: 'ink' }],
      },
      {
        label: '3. Case 2: Cross-Divisibility Against a 2-Cycle {t₀, t₁}',
        math: [
          't_1 = P(t_0) \\neq t_0, \\; P(t_1) = t_0; \\quad u := P(t) \\implies (t - t_0) \\mid (u - t_1) \\mid (t - t_0)',
          '|t - t_0| = |u - t_1| \\qquad \\text{and} \\qquad |t - t_1| = |u - t_0|',
        ],
        note: 'Pick any $t \\in S$ and set $u = P(t)$ (so $P(u) = t$). Applying the Master Law to $(t, t_0)$ and $(u, t_1)$ locks $|t - t_0| = |u - t_1|$; symmetrically $|t - t_1| = |u - t_0|$!',
        isKeyManipulation: true,
        tag: 'l3.1-cross',
        chips: [{ text: '|t−t₀|=|u−t₁|, |t−t₁|=|u−t₀|', tone: 'violet' }],
      },
      {
        label: '4. Sign Analysis Forces Shared Midpoint P(t) + t = t₀ + t₁',
        math: [
          't - t_0 = u - t_1 \\;\\text{and}\\; t - t_1 = u - t_0 \\implies t_1 - t_0 = t_0 - t_1 \\implies t_0 = t_1 \\; (\\bot)',
          '\\text{Therefore } t - t_0 = -(u - t_1) \\implies P(t) + t = t_0 + t_1 \\quad (\\forall t \\in S)',
        ],
        note: 'Check the four sign choices: if both signs are $+$, subtracting gives $t_1 - t_0 = t_0 - t_1$ ($\\bot$); if $t - t_0 = u - t_1$ and $t - t_1 = -(u - t_0)$, adding gives $2t = 2t_0$ ($t = t_0$, which still obeys $u + t = t_1 + t_0$!); if $t - t_0 = -(u - t_1)$, immediately $u + t = t_0 + t_1$! Thus EVERY $t \\in S$ is a root of the degree-$n$ polynomial $P(X) + X - (t_0 + t_1)$, giving $|S| \\le n$!',
        isKeyManipulation: true,
        tag: 'l3.1-mirror',
        chips: [
          { text: 'P(t) + t = t₀ + t₁ (∀ t ∈ S)', tone: 'green' },
          { text: 'deg = n ⇒ |S| ≤ n!', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'IMO 2006 Q5’s geometric miracle: every periodic integer point of $P \\in \\mathbb{Z}[X]$ shares the EXACT same reflection midpoint $(t + P(t))/2 = (t_0 + t_1)/2$, collapsing a degree-$n^k$ equation into a single degree-$n$ equation!',
    relations: [
      { kind: 'requires', target: '10/thm-10.4' },
      { kind: 'requires', target: '10/thm-10.5' },
      { kind: 'requires', target: '10/we-10.26' },
    ],
  },
  {
    id: 'l3.2',
    chapter: 10,
    badge: 'L3.2',
    title: 'Schur + CRT Block Construction for Polynomial Values',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Chapter 10 · Olympiad Synthesis',
    page: 391,
    statement:
      'Let $P(X) \\in \\mathbb{Z}[X]$ be any non-constant polynomial, and let $k, m \\ge 1$ be positive integers. Prove that there exist infinitely many positive integers $n$ such that each of the $k$ consecutive polynomial values $P(n + 1), P(n + 2), \\dots, P(n + k)$ is nonzero and has at least $m$ distinct prime divisors.',
    keyIdea:
      'Harvest $km$ distinct primes $p_{i,j} \\in \\mathcal{P}(P)$ from Schur’s Theorem (Thm 10.12) together with their witness roots $P(r_{i,j}) \\equiv 0 \\pmod{p_{i,j}}$, solve CRT for $n \\equiv r_{i,j} - i \\pmod{p_{i,j}}$, and lift $n$ past all real roots of $P$!',
    steps: [
      {
        label: '1. Harvest km Distinct Prime Divisors via Schur’s Theorem',
        math: [
          '\\mathcal{P}(P) \\text{ infinite (Thm 10.12)} \\implies \\exists\\text{ distinct primes } p_{i,j} \\text{ and } r_{i,j} \\in \\mathbb{Z}:\\; p_{i,j} \\mid P(r_{i,j})',
        ],
        note: 'Index the $km$ distinct primes by $1 \\le i \\le k$ and $1 \\le j \\le m$; each prime comes with an integer root $r_{i,j}$ of $P(X) \\equiv 0 \\pmod{p_{i,j}}$.',
        isKeyManipulation: true,
        tag: 'l3.2-schur',
        chips: [{ text: 'km distinct primes from Schur', tone: 'blue' }],
      },
      {
        label: '2. Align All km Roots with CRT',
        math: [
          'n \\equiv r_{i,j} - i \\pmod{p_{i,j}} \\quad (1 \\le i \\le k,\\; 1 \\le j \\le m)',
        ],
        note: 'Because the $km$ moduli $p_{i,j}$ are distinct primes (hence pairwise coprime), CRT guarantees a unique solution class $n \\equiv n_0 \\pmod{M}$, where $M = \\prod_{i,j} p_{i,j}$.',
        isKeyManipulation: true,
        tag: 'l3.2-crt',
        chips: [{ text: 'n + i ≡ rᵢⱼ (mod pᵢⱼ)', tone: 'violet' }],
      },
      {
        label: '3. Verify Divisibility via Master Law & Lift Past Roots',
        math: [
          'P(n + i) \\equiv P(r_{i,j}) \\equiv 0 \\pmod{p_{i,j}} \\implies \\prod_{j=1}^m p_{i,j} \\mid P(n + i)',
        ],
        note: 'Since $P$ is non-constant it has at most $\\deg P$ real roots; choosing $n = n_0 + tM > N_0$ strictly above the largest real root of $P$ ensures $P(n + i) \\neq 0$ for every $1 \\le i \\le k$, so each $P(n + i)$ genuinely has at least $m$ distinct prime factors!',
        isKeyManipulation: true,
        tag: 'l3.2-lift',
        chips: [
          { text: 'Lift n past all real roots!', tone: 'red' },
          { text: 'Infinitely many n = n₀ + tM', tone: 'green' },
        ],
      },
    ],
    takeaway:
      'Never forget the non-zero guard in polynomial CRT constructions: $0$ is divisible by every prime, so always explicitly lift $n$ past the largest real root of $P$!',
    relations: [
      { kind: 'requires', target: '10/thm-10.12' },
      { kind: 'requires', target: '10/thm-10.4' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 10,
    badge: 'L3.3',
    title: 'Universal Prime-Repelling Sequence (Titu Advanced 12)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu Andreescu · Advanced Problem 12',
    page: 392,
    statement:
      'Construct a strictly increasing sequence of positive integers $a_1 < a_2 < a_3 < \\dots$ such that for **every** integer $c \\in \\mathbb{Z}$ (positive, zero, or negative), the shifted sequence $\\{a_k + c : k \\ge 1\\}$ contains at most finitely many prime numbers.',
    keyIdea:
      'Factorial absorption: set $a_k := (2k + 2)! + k + 2$! Once $k \\ge |c|$, the offset $d := k + 2 + c$ lands cleanly inside $[2, 2k + 2]$, so $d$ divides BOTH $(2k + 2)!$ and $k + 2 + c$, forcing $a_k + c$ to be composite for ALL $k \\ge \\max(1, |c|)$!',
    steps: [
      {
        label: '1. Define the Factorial-Shifted Sequence aₖ',
        math: [
          'a_k := (2k + 2)! + k + 2 \\qquad (k = 1, 2, 3, \\dots)',
        ],
        note: 'Placing $k + 2$ at the midpoint of $[2, 2k + 2]$ ensures that for every shift $c$ with $k \\ge |c|$, the offset $d := k + 2 + c$ lands inside $[2, 2k + 2]$ and therefore divides $(2k + 2)!$.',
        isKeyManipulation: true,
        tag: 'l3.3-def',
        chips: [{ text: 'aₖ = (2k + 2)! + k + 2', tone: 'blue' }],
      },
      {
        label: '2. Trap the Offset d = k + 2 + c Inside [2, 2k + 2]',
        math: [
          'k \\ge \\max(1, |c|) \\implies 2 = k + 2 - k \\le k + 2 + c \\le k + 2 + k = 2k + 2',
        ],
        note: 'Setting $d := k + 2 + c$, for every $k \\ge \\max(1, |c|)$ we have $2 \\le d \\le 2k + 2$, so $d$ is one of the explicit factors of $(2k + 2)!$!',
        isKeyManipulation: true,
        tag: 'l3.3-trap',
        chips: [{ text: '2 ≤ d ≤ 2k + 2 ⇒ d | (2k+2)!', tone: 'violet' }],
      },
      {
        label: '3. Verify Proper Divisibility Forces Compositeness',
        math: [
          'a_k + c = (2k + 2)! + d = d\\Bigl(\\frac{(2k + 2)!}{d} + 1\\Bigr), \\qquad 2 \\le d < a_k + c',
        ],
        note: 'Since $(2k + 2)! / d \\ge 1$, the cofactor is at least $2$, so $a_k + c$ is strictly composite for EVERY $k \\ge \\max(1, |c|)$. Hence at most $\\max(0, |c| - 1)$ terms of $\\{a_k + c\\}$ can ever be prime!',
        isKeyManipulation: true,
        tag: 'l3.3-comp',
        chips: [
          { text: 'Composite ∀ k ≥ max(1, |c|)', tone: 'green' },
          { text: 'Zero CRT needed!', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'When a construction must beat EVERY integer shift $c \\in \\mathbb{Z}$ simultaneously, grow the factorial window linearly with $k$ (like $(2k+2)! + k + 2$) so every shift $c$ is eventually swallowed whole!',
  },
  {
    id: 'l3.4',
    chapter: 10,
    badge: 'L3.4',
    title: "Niven's Theorem via Algebraic Integers",
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Chapter 10 · Algebraic Number Theory',
    page: 393,
    statement:
      'Let $r \\in \\mathbb{Q}$ be a rational number.\n(a) Prove that $2\\cos(r\\pi)$ is an algebraic integer ($2\\cos(r\\pi) \\in \\overline{\\mathbb{Z}}$).\n(b) Deduce **Niven’s Theorem**: if $\\cos(r\\pi) \\in \\mathbb{Q}$, then $\\cos(r\\pi) \\in \\{0, \\pm\\tfrac{1}{2}, \\pm 1\\}$.\n(c) Deduce the complete rational values of $\\sin(r\\pi)$ and $\\tan(r\\pi)$ for $r \\in \\mathbb{Q}$.',
    keyIdea:
      'Write $2\\cos(r\\pi) = \\zeta + \\zeta^{-1}$ where $\\zeta = e^{i\\pi a/b}$ is a $2b$-th root of unity (hence in $\\overline{\\mathbb{Z}}$): by ring closure $2\\cos(r\\pi) \\in \\overline{\\mathbb{Z}}$, so if $\\cos(r\\pi) \\in \\mathbb{Q}$, then $2\\cos(r\\pi) \\in \\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}$ inside $[-2, 2]$!',
    steps: [
      {
        label: '1. Express 2 cos(rπ) Using a Root of Unity ζ',
        math: [
          'r = \\frac{a}{b} \\; (b \\ge 1), \\quad \\zeta := e^{i\\pi a/b} \\implies \\zeta^{2b} - 1 = 0, \\quad (\\zeta^{-1})^{2b} - 1 = 0',
          '2\\cos(r\\pi) = \\zeta + \\zeta^{-1} \\in \\overline{\\mathbb{Z}}',
        ],
        note: 'Both $\\zeta$ and $\\zeta^{-1}$ satisfy the monic integer polynomial $X^{2b} - 1 = 0$, so $\\zeta, \\zeta^{-1} \\in \\overline{\\mathbb{Z}}$. By ring closure of $\\overline{\\mathbb{Z}}$ (Thm 10.19(c)), their sum $2\\cos(r\\pi)$ is an algebraic integer!',
        isKeyManipulation: true,
        tag: 'l3.4-alg',
        chips: [{ text: '2 cos(rπ) = ζ + ζ⁻¹ ∈ ℤ̄', tone: 'blue' }],
      },
      {
        label: '2. Intersect with ℚ and Bound Inside [−2, 2]',
        math: [
          '\\cos(r\\pi) \\in \\mathbb{Q} \\implies 2\\cos(r\\pi) \\in \\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}',
          '|2\\cos(r\\pi)| \\le 2 \\implies 2\\cos(r\\pi) \\in \\{-2, -1, 0, 1, 2\\} \\implies \\cos(r\\pi) \\in \\{0, \\pm\\tfrac{1}{2}, \\pm 1\\}',
        ],
        note: 'By Theorem 10.19(b), $\\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}$; five integers in $[-2, 2]$ give the exact five rational cosine values!',
        isKeyManipulation: true,
        tag: 'l3.4-cos',
        chips: [{ text: 'cos(rπ) ∈ {0, ±½, ±1}', tone: 'green' }],
      },
      {
        label: '3. Deduce sin(rπ) and tan(rπ) Rational Values',
        math: [
          '\\sin(r\\pi) = \\cos\\bigl((\\tfrac{1}{2} - r)\\pi\\bigr) \\in \\{0, \\pm\\tfrac{1}{2}, \\pm 1\\}',
          't := \\tan(r\\pi) \\in \\mathbb{Q} \\implies \\cos(2r\\pi) = \\frac{1 - t^2}{1 + t^2} \\in \\{0, \\pm\\tfrac{1}{2}, \\pm 1\\} \\implies t \\in \\{0, \\pm 1\\}',
        ],
        note: 'Check $\\frac{1 - t^2}{1 + t^2}$: value $1 \\Rightarrow t = 0$; value $0 \\Rightarrow t = \\pm 1$; value $-1$ impossible; values $\\pm \\frac{1}{2} \\Rightarrow t^2 = \\frac{1}{3}$ or $3$ (irrational). Thus $\\tan(r\\pi) \\in \\{0, \\pm 1\\}$!',
        isKeyManipulation: true,
        tag: 'l3.4-tan',
        chips: [
          { text: 'sin(rπ) ∈ {0, ±½, ±1}', tone: 'violet' },
          { text: 'tan(rπ) ∈ {0, ±1}', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'Algebraic integers compress Niven’s entire theorem into THREE lines; the exact same trick works for any linear combination of roots of unity whose magnitude is bounded!',
    relations: [
      { kind: 'requires', target: '10/def-10.17' },
      { kind: 'requires', target: '10/thm-10.19' },
    ],
  },
  {
    id: 'l3.5',
    chapter: 10,
    badge: 'L3.5',
    title: 'Arithmetic Progression of Proper Perfect Powers',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Chapter 10 · Exponent-Level CRT Classic',
    priority: 'essential',
    page: 394,
    statement:
      'Prove that for every positive integer $n \\ge 1$, there exists a strictly increasing $n$-term arithmetic progression $M, 2M, 3M, \\dots, nM$ consisting entirely of **proper perfect powers** (integers of the form $m^k$ with integers $m \\ge 2$ and $k \\ge 2$).',
    keyIdea:
      'Take the AP $M, 2M, \\dots, nM$ where $M = \\prod_{j=1}^s p_j^{e_j}$ uses ONLY the primes $p_1, \\dots, p_s \\le n$; pick $n$ distinct primes $q_1, \\dots, q_n$ and run **exponent-level CRT** $e_j \\equiv -v_{p_j}(i) \\pmod{q_i}$ so that EVERY term $iM$ becomes an exact $q_i$-th power!',
    steps: [
      {
        label: '1. Parametrize M Over the Primes ≤ n',
        math: [
          '\\{p_1, \\dots, p_s\\} := \\{\\text{primes } p \\le n\\}, \\qquad M := \\prod_{j=1}^{s} p_j^{e_j} \\quad (e_j \\ge 1)',
        ],
        note: 'Because every prime factor of $i \\in \\{1, \\dots, n\\}$ belongs to $\\{p_1, \\dots, p_s\\}$, we have $v_{p_j}(iM) = e_j + v_{p_j}(i)$ and $v_p(iM) = 0$ for all primes $p > n$!',
        isKeyManipulation: true,
        tag: 'l3.5-param',
        chips: [{ text: 'Only primes p ≤ n appear', tone: 'blue' }],
      },
      {
        label: '2. Assign Distinct Target Exponents q₁, …, qₙ',
        math: [
          'q_1 < q_2 < \\dots < q_n \\text{ distinct primes (all } \\ge 2\\text{)}',
        ],
        note: 'We will engineer $iM$ to be a perfect $q_i$-th power for each $1 \\le i \\le n$. Since $q_i \\ge 2$ and $iM \\ge M \\ge 2$, every term will automatically be a proper perfect power!',
        tag: 'l3.5-qs',
        chips: [{ text: 'Goal: $iM = m_i^{q_i}$', tone: 'violet' }],
      },
      {
        label: '3. Solve Exponent-Level CRT Independently for Each Prime pⱼ',
        math: [
          'e_j \\equiv -v_{p_j}(i) \\pmod{q_i} \\qquad (1 \\le i \\le n)',
        ],
        note: 'Because $q_1, \\dots, q_n$ are pairwise distinct primes (hence pairwise coprime), CRT yields a positive integer solution $e_j \\ge 1$ for EVERY $j = 1, \\dots, s$!',
        isKeyManipulation: true,
        tag: 'l3.5-crt',
        chips: [{ text: 'CRT in the EXPONENTS!', tone: 'green' }],
      },
      {
        label: '4. Verify Every Term iM Is a Proper Perfect Power',
        math: [
          'q_i \\mid \\bigl(e_j + v_{p_j}(i)\\bigr) = v_{p_j}(iM) \\; (\\forall j) \\implies iM = \\Bigl(\\prod_{j=1}^s p_j^{(e_j + v_{p_j}(i))/q_i}\\Bigr)^{q_i}',
        ],
        note: 'For $n = 1$, $2^2 = 4$ works; for $n \\ge 2$, $s \\ge 1$ and $e_1 \\ge 1$ ensure $M \\ge 2$, so $M < 2M < \\dots < nM$ is a strictly increasing $n$-term AP of proper perfect powers!',
        isKeyManipulation: true,
        tag: 'l3.5-ver',
        chips: [{ text: 'M, 2M, …, nM all perfect powers!', tone: 'gold' }],
      },
    ],
    takeaway:
      'Exponent-Level CRT is one of the highest-leverage tricks in Olympiad number theory: instead of solving CRT for $M$ directly, solve CRT for the $p$-adic exponents $e_j = v_{p_j}(M)$ modulo distinct target exponents $q_i$!',
  },
];
