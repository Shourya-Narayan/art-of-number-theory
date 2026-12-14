import type { ProofItemData } from './types';

/**
 * Chapter 11 (Part B): Remaining Level 2 ISI PYQs & Level 3 Olympiad Challenges (19 items)
 * - Level 2 (Official ISI PYQs, Part B): l2.15–l2.29 (15 items)
 * - Level 3 (Olympiad Challenges): l3.1–l3.4 (4 items)
 */
export const CH11_PROBLEM_ITEMS_PART_B: ProofItemData[] = [
  // =========================================================================
  // LEVEL 2 (PART B): OFFICIAL ISI PAST YEAR QUESTIONS (15 items)
  // =========================================================================
  {
    id: 'l2.15',
    chapter: 11,
    badge: 'L2.15',
    title: 'Difference of Two Squares Criterion (ISI UGA 2021)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2021, Q22',
    isPyq: true,
    page: 433,
    statement:
      'For a positive integer $n$, the equation $x^2 = n + y^2$, $x, y$ integers, does not have a solution if and only if\n(A) $n = 2$.\n(B) $n$ is a prime number.\n(C) $n$ is an odd number.\n(D) $n$ is an even number not divisible by $4$.',
    keyIdea:
      'Rewrite as $x^2 - y^2 = n$ over $\\mathbb{Z}$ and invoke Theorem 11.1(a) directly.',
    steps: [
      {
        label: '1. Construct Explicit Solutions for Odd n and Multiples of 4',
        math: [
          'n = 2k + 1 \\implies (k + 1)^2 - k^2 = n',
          'n = 4m \\implies (m + 1)^2 - (m - 1)^2 = n',
        ],
        note: 'By Theorem 11.1(a), every odd integer $n = 2k + 1$ and every multiple of $4$, $n = 4m$, is explicitly a difference of two integer squares.',
        tag: 'l2.15-exist',
        chips: [{ text: 'Odd & 4m always solvable', tone: 'green', tag: 'l2.15-exist' }],
      },
      {
        label: '2. Prove Same-Parity Obstruction for n ≡ 2 (mod 4)',
        math: [
          'x^2 - y^2 = (x - y)(x + y) = n',
          '(x + y) - (x - y) = 2y \\equiv 0 \\pmod{2} \\implies n \\not\\equiv 2 \\pmod{4}',
        ],
        note: 'Because $x - y$ and $x + y$ have the same parity, their product is either odd (both odd) or divisible by $4$ (both even), never singly even.',
        isKeyManipulation: true,
        tag: 'l2.15-mod4',
        chips: [{ text: 'x − y ≡ x + y (mod 2)', tone: 'blue', tag: 'l2.15-mod4' }],
      },
      {
        label: '3. Conclude Exact Failure Condition: Option (D)',
        math: ['x^2 = n + y^2 \\text{ has NO integer solution} \\iff n \\equiv 2 \\pmod{4}'],
        note: 'Because every odd number and every multiple of $4$ can be written as $x^2 - y^2$, the ONLY impossible values are $n \\equiv 2 \\pmod{4}$ (even numbers not divisible by $4$), confirming option (D).',
        tag: 'l2.15-ans',
        chips: [{ text: 'Option (D): even, 4 ∤ n', tone: 'gold', tag: 'l2.15-ans' }],
      },
    ],
    takeaway:
      'An integer $n$ is a difference of two integer squares if and only if $n \\not\\equiv 2 \\pmod{4}$.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
      { kind: 'motivates', target: '11/l3.4' },
    ],
  },
  {
    id: 'l2.16',
    chapter: 11,
    badge: 'L2.16',
    title: 'Triple-Factor Parity Trap xy(x+y+1) = 5²⁰¹⁸ + 1',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2018, Q17',
    isPyq: true,
    priority: 'essential',
    page: 434,
    statement:
      'The number of pairs of integers $(x, y)$ satisfying the equation $xy(x + y + 1) = 5^{2018} + 1$ is:\n(A) $0$  (B) $2$  (C) $1009$  (D) $2018$',
    keyIdea:
      'Sum the three factors $x$, $y$, and $x + y + 1$ to get $2(x + y) + 1$ (always odd!), forcing $xy(x + y + 1) \\not\\equiv 2 \\pmod{4}$, whereas $5^{2018} + 1 \\equiv 2 \\pmod{4}$!',
    steps: [
      {
        label: '1. Sum the Three Integer Factors Modulo 2',
        math: ['x + y + (x + y + 1) = 2(x + y) + 1 \\equiv 1 \\pmod{2}'],
        note: 'Because the sum of three integers is odd, either all three factors are odd or exactly two of them are even and one is odd.',
        isKeyManipulation: true,
        tag: 'l2.16-sum',
        chips: [{ text: 'Sum of 3 factors is odd!', tone: 'blue', tag: 'l2.16-sum' }],
      },
      {
        label: '2. Deduce LHS Can Never Be Singly Even (Mod 4)',
        math: [
          '\\text{3 odd} \\implies xy(x + y + 1) \\text{ odd}; \\qquad \\text{2 even, 1 odd} \\implies 4 \\mid xy(x + y + 1)',
          '\\therefore\\; xy(x + y + 1) \\not\\equiv 2 \\pmod{4}',
        ],
        note: 'Checking parity splits all $(x, y)$ cleanly: either $xy(x + y + 1)$ is odd or divisible by $4$; in NEITHER case can it ever equal $2 \\pmod{4}$, blocking every $n \\equiv 2 \\pmod{4}$!',
        isKeyManipulation: true,
        tag: 'l2.16-lhs',
        chips: [{ text: 'LHS ≢ 2 (mod 4)', tone: 'violet', tag: 'l2.16-lhs' }],
      },
      {
        label: '3. Evaluate RHS Modulo 4 and Conclude 0 Solutions: Option (A)',
        math: ['5^{2018} + 1 \\equiv 1^{2018} + 1 = 2 \\pmod{4} \\implies \\text{0 solutions}'],
        note: 'Since $5 \\equiv 1 \\pmod{4}$, the RHS is $\\equiv 2 \\pmod{4}$, giving an immediate contradiction. Thus there are $0$ integer solutions, option (A).',
        tag: 'l2.16-rhs',
        chips: [{ text: 'Option (A): 0 solutions', tone: 'red', tag: 'l2.16-rhs' }],
      },
    ],
    takeaway:
      'Whenever a product of $3$ factors has an odd sum (such as $a, b, a + b + 1$), it can NEVER be singly even ($\\equiv 2 \\pmod 4$): either $0$ factors are even (product odd) or $2$ factors are even ($4 \\mid$ product).',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
  {
    id: 'l2.17',
    chapter: 11,
    badge: 'L2.17',
    title: 'Completing the Square on a² − 16a + 67 = k² (ISI UGA 2018)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2018, Q25',
    isPyq: true,
    page: 434,
    statement:
      'The sum of all natural numbers $a$ such that $a^2 - 16a + 67$ is a perfect square is:\n(A) $10$  (B) $12$  (C) $16$  (D) $22$',
    keyIdea:
      'Because $-16$ is even, complete the square directly without multiplying by $4$: $(a - 8)^2 + 3 = k^2 \\iff (k - (a - 8))(k + (a - 8)) = 3$.',
    steps: [
      {
        label: '1. Complete the Square Directly and Factor',
        math: [
          'a^2 - 16a + 67 = k^2 \\iff (a - 8)^2 + 3 = k^2',
          '\\bigl(k - (a - 8)\\bigr)\\bigl(k + (a - 8)\\bigr) = 3 \\qquad (k \\in \\mathbb{Z}_{\\ge 0})',
        ],
        note: 'Since the sum of the two integer factors is $2k \\ge 0$, both factors must be positive divisors of the prime $3$.',
        isKeyManipulation: true,
        tag: 'l2.17-factor',
        chips: [{ text: 'Positive factor sum = 2k ≥ 0', tone: 'blue', tag: 'l2.17-factor' }],
      },
      {
        label: '2. Enumerate Both Positive Factor Pairs of 3',
        math: [
          'k - (a - 8) = 1,\\; k + (a - 8) = 3 \\implies 2(a - 8) = 2 \\implies a = 9 \\quad (9^2 - 144 + 67 = 4 = 2^2)',
          'k - (a - 8) = 3,\\; k + (a - 8) = 1 \\implies 2(a - 8) = -2 \\implies a = 7 \\quad (7^2 - 112 + 67 = 4 = 2^2)',
        ],
        note: 'Subtracting the first factor from the second isolates $2(a - 8) = \\pm 2$, yielding $a = 9$ and $a = 7$.',
        tag: 'l2.17-cases',
        chips: [{ text: 'a ∈ {7, 9}', tone: 'green', tag: 'l2.17-cases' }],
      },
      {
        label: '3. Sum the Valid Natural Numbers: Option (C)',
        math: ['7 + 9 = 16'],
        note: 'Both $a = 7$ and $a = 9$ are natural numbers, so their sum is $7 + 9 = 16$, corresponding to option (C).',
        tag: 'l2.17-sum',
        chips: [{ text: 'Option (C): sum = 16', tone: 'gold', tag: 'l2.17-sum' }],
      },
    ],
    takeaway:
      'Notice the shortcut: whenever $(x - h)^2 + D = k^2$ has solutions symmetrically paired around $h$ ($h \\pm \\delta$), their sum is automatically $2h$ (here $2 \\cdot 8 = 16$) once both exceed $0$!',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
  {
    id: 'l2.18',
    chapter: 11,
    badge: 'L2.18',
    title: 'Perturbed Egyptian Fraction 1/a + 1/b + 1/c = 1 + 2/(abc)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2022, Q23',
    isPyq: true,
    priority: 'essential',
    page: 435,
    statement:
      'The number of triples $(a, b, c)$ of positive integers satisfying the equation $\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} = 1 + \\frac{2}{abc}$ and such that $a < b < c$, equals:\n(A) $3$  (B) $2$  (C) $1$  (D) $0$',
    keyIdea:
      'Bound the smallest variable $a$ first via Lemma 11.3: $a \\ge 3$ yields at most $\\frac{1}{3} + \\frac{1}{4} + \\frac{1}{5} = \\frac{47}{60} < 1$, and $a = 1$ fails $b + c = 2$, leaving $a = 2$ and SFFT $(b - 2)(c - 2) = 2$!',
    steps: [
      {
        label: '1. Rule Out a ≥ 3 and a = 1 via Strict Ordering',
        math: [
          'a \\ge 3 \\implies \\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} \\le \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{5} = \\frac{47}{60} < 1 < 1 + \\frac{2}{abc}',
          'a = 1 \\implies 1 + \\frac{1}{b} + \\frac{1}{c} = 1 + \\frac{2}{bc} \\implies b + c = 2 \\quad (\\bot \\text{ since } b \\ge 2, c \\ge 3)',
        ],
        note: 'Ordering $1 \\le a < b < c$ traps the smallest denominator tightly: $a \\ge 3$ makes the sum too small, while $a = 1$ forces the impossible $b + c = 2$ (with $b \\ge 2, c \\ge 3$), locking $a = 2$!',
        isKeyManipulation: true,
        tag: 'l2.18-bound',
        chips: [{ text: 'a = 2 uniquely forced!', tone: 'blue', tag: 'l2.18-bound' }],
      },
      {
        label: '2. Substitute a = 2 and Factor via SFFT',
        math: [
          'bc + 2c + 2b = 2bc + 2 \\iff bc - 2b - 2c + 2 = 0 \\iff (b - 2)(c - 2) = 2',
        ],
        note: 'Multiplying $\\frac{1}{2} + \\frac{1}{b} + \\frac{1}{c} = 1 + \\frac{2}{2bc}$ by $2bc$ reduces cleanly to a 2-variable SFFT.',
        isKeyManipulation: true,
        tag: 'l2.18-sfft',
        chips: [{ text: '(b − 2)(c − 2) = 2', tone: 'violet', tag: 'l2.18-sfft' }],
      },
      {
        label: '3. Solve Using 0 < b − 2 < c − 2: Option (C)',
        math: [
          '0 < b - 2 < c - 2 \\implies (b - 2, c - 2) = (1, 2) \\implies (a, b, c) = (2, 3, 4)',
          '\\text{Check: } \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} = \\frac{13}{12} = 1 + \\frac{2}{24}',
        ],
        note: 'Plugging $(2, 3, 4)$ back in checks out identically ($\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} = \\frac{13}{12} = 1 + \\frac{2}{24}$), so exactly $1$ valid triple exists, confirming option (C).',
        tag: 'l2.18-ans',
        chips: [{ text: 'Option (C): 1 triple (2, 3, 4)', tone: 'green', tag: 'l2.18-ans' }],
      },
    ],
    takeaway:
      'On strict-inequality Egyptian fraction equations with a tiny perturbation ($+2/(abc)$), bounding $a$ from $a < b < c$ isolates $a = 2$ in one line and leaves a $2$-variable SFFT.',
    relations: [
      { kind: 'requires', target: '11/lem-11.3' },
      { kind: 'requires', target: '11/thm-11.1' },
      { kind: 'motivates', target: '11/l2.19' },
    ],
  },
  {
    id: 'l2.19',
    chapter: 11,
    badge: 'L2.19',
    title: 'Four-Term Egyptian Fraction Sum 11/6 (ISI UGA 2019)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2019, Q17',
    isPyq: true,
    page: 435,
    statement:
      'Let $a_1 < a_2 < a_3 < a_4$ be positive integers such that $\\sum_{i=1}^{4} \\frac{1}{a_i} = \\frac{11}{6}$. Then, $a_4 - a_2$ equals\n(A) $11$  (B) $10$  (C) $9$  (D) $8$',
    keyIdea:
      'Apply sequential Egyptian-fraction squeezing (Lemma 11.3) on $a_1 < a_2 < a_3 < a_4$: $a_1 \\ge 2$ gives at most $\\frac{77}{60} < \\frac{11}{6}$, forcing $a_1 = 1$, and then $a_2 \\ge 4$ gives at most $\\frac{37}{60} < \\frac{5}{6}$.',
    steps: [
      {
        label: '1. Squeeze a₁ = 1 via Strict Ordering',
        math: [
          'a_1 \\ge 2 \\implies \\sum_{i=1}^{4} \\frac{1}{a_i} \\le \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{5} = \\frac{77}{60} < \\frac{110}{60} = \\frac{11}{6}',
          '\\implies a_1 = 1, \\qquad \\frac{1}{a_2} + \\frac{1}{a_3} + \\frac{1}{a_4} = \\frac{5}{6}',
        ],
        note: 'Because the four denominators are strictly increasing, $a_1 \\ge 2$ cannot even reach $11/6$, so $a_1 = 1$ with $2 \\le a_2 < a_3 < a_4$.',
        isKeyManipulation: true,
        tag: 'l2.19-a1',
        chips: [{ text: 'a₁ = 1 forced', tone: 'blue', tag: 'l2.19-a1' }],
      },
      {
        label: '2. Squeeze a₂ = 2 by Eliminating a₂ ≥ 4 and a₂ = 3',
        math: [
          'a_2 \\ge 4 \\implies \\frac{1}{a_2} + \\frac{1}{a_3} + \\frac{1}{a_4} \\le \\frac{1}{4} + \\frac{1}{5} + \\frac{1}{6} = \\frac{37}{60} < \\frac{50}{60} = \\frac{5}{6}',
          'a_2 = 3 \\implies \\frac{1}{a_3} + \\frac{1}{a_4} \\le \\frac{1}{4} + \\frac{1}{5} = \\frac{9}{20} < \\frac{1}{2} = \\frac{5}{6} - \\frac{1}{3}',
        ],
        note: 'Both $a_2 \\ge 4$ and $a_2 = 3$ fall strictly short, forcing $a_2 = 2$ and $\\frac{1}{a_3} + \\frac{1}{a_4} = \\frac{5}{6} - \\frac{1}{2} = \\frac{1}{3}$.',
        isKeyManipulation: true,
        tag: 'l2.19-a2',
        chips: [{ text: 'a₂ = 2 forced', tone: 'violet', tag: 'l2.19-a2' }],
      },
      {
        label: '3. Solve Remaining 2-Variable SFFT and Compute a₄ − a₂',
        math: [
          '3a_3 + 3a_4 = a_3 a_4 \\iff (a_3 - 3)(a_4 - 3) = 9',
          '0 < a_3 - 3 < a_4 - 3 \\implies (a_3, a_4) = (4, 12), \\qquad a_4 - a_2 = 12 - 2 = 10',
        ],
        note: 'Verification: $1 + \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{12} = \\frac{22}{12} = \\frac{11}{6}$. Thus $a_4 - a_2 = 10$, option (B).',
        tag: 'l2.19-ans',
        chips: [{ text: 'Option (B): a₄ − a₂ = 10', tone: 'green', tag: 'l2.19-ans' }],
      },
    ],
    takeaway:
      'Notice how strict inequality $a_1 < a_2 < a_3 < a_4$ tightens Lemma 11.3 even further: compare against $\\frac{1}{k} + \\frac{1}{k+1} + \\cdots$ rather than $\\frac{n-k+1}{k}$ to prune candidates immediately.',
    relations: [
      { kind: 'requires', target: '11/lem-11.3' },
    ],
  },
  {
    id: 'l2.20',
    chapter: 11,
    badge: 'L2.20',
    title: 'Adjacent Binomial Product Square (ISI UGA 2019)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2019, Q26',
    isPyq: true,
    page: 436,
    statement:
      'The number of integers $n \\ge 10$ such that the product $\\binom{n}{10} \\cdot \\binom{n+1}{10}$ is a perfect square is\n(A) $0$  (B) $1$  (C) $2$  (D) $3$',
    keyIdea:
      'Factor out the common block $R = \\frac{n(n-1)\\cdots(n-8)}{10!} \\in \\mathbb{Q}_{>0}$ so $\\binom{n}{10}\\binom{n+1}{10} = R^2 (n + 1)(n - 9)$, collapsing the square condition to $(n - 4)^2 - k^2 = 25$!',
    steps: [
      {
        label: '1. Factor Out the Squared Overlap R²',
        math: [
          '\\binom{n}{10}\\binom{n+1}{10} = \\frac{n(n-1)\\cdots(n-9)}{10!} \\cdot \\frac{(n+1)n\\cdots(n-8)}{10!} = R^2 \\cdot (n + 1)(n - 9)',
          'R = \\frac{n(n-1)\\cdots(n-8)}{10!} \\in \\mathbb{Q}_{>0}',
        ],
        note: 'For $N = \\binom{n}{10}\\binom{n+1}{10} \\in \\mathbb{Z}_{>0}$, $N$ is a perfect square iff $\\sqrt{(n+1)(n-9)} = \\sqrt{N}/R \\in \\mathbb{Q}$, i.e., $(n + 1)(n - 9) = k^2$ for some $k \\in \\mathbb{Z}_{\\ge 0}$.',
        isKeyManipulation: true,
        tag: 'l2.20-overlap',
        chips: [{ text: 'Pull out R² immediately!', tone: 'blue', tag: 'l2.20-overlap' }],
      },
      {
        label: '2. Center Around the Midpoint n − 4',
        math: [
          '(n - 4 + 5)(n - 4 - 5) = k^2 \\iff (n - 4)^2 - k^2 = 25 \\iff (n - 4 - k)(n - 4 + k) = 25',
        ],
        note: 'Since $n \\ge 10$ and $k \\ge 0$, we have $n - 4 + k \\ge 6 > 0$ and $n - 4 - k \\le n - 4 + k$, so only positive factor pairs of $25$ apply.',
        isKeyManipulation: true,
        tag: 'l2.20-diff',
        chips: [{ text: '(n − 4)² − k² = 25', tone: 'violet', tag: 'l2.20-diff' }],
      },
      {
        label: '3. Test Positive Factor Pairs of 25 and Enforce n ≥ 10',
        math: [
          '(1, 25) \\implies 2(n - 4) = 26 \\implies n = 17 \\quad (k = 12,\\; 18 \\cdot 8 = 144 = 12^2)',
          '(5, 5) \\implies 2(n - 4) = 10 \\implies n = 9 \\quad (\\text{violates } n \\ge 10)',
        ],
        note: 'The second factor pair $(5, 5)$ gives $n = 9$, which fails the problem’s lower bound $n \\ge 10$; leaving $n = 17$ as the unique valid integer, giving $1$ solution and confirming option (B).',
        tag: 'l2.20-ans',
        chips: [{ text: 'Option (B): 1 solution (n = 17)', tone: 'green', tag: 'l2.20-ans' }],
      },
    ],
    takeaway:
      'When multiplying adjacent binomial coefficients $\\binom{n}{r}\\binom{n+1}{r}$, pull out the squared overlap $R^2$ immediately: the square condition reduces to $(n + 1)(n - r + 1) = k^2$, which is always solved by centering at the midpoint!',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
  {
    id: 'l2.21',
    chapter: 11,
    badge: 'L2.21',
    title: 'Hadamard Matrix Order Divisibility 4 | n (ISI UGB 2018)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2018, Q8',
    isPyq: true,
    priority: 'essential',
    page: 437,
    statement:
      'Let $n \\ge 3$. Let $A = ((a_{ij}))_{1 \\le i, j \\le n}$ be an $n \\times n$ matrix such that $a_{ij} \\in \\{1, -1\\}$ for all $1 \\le i, j \\le n$. Suppose that $a_{k1} = 1$ for all $1 \\le k \\le n$ and $\\sum_{k=1}^{n} a_{ki} a_{kj} = 0$ for all $i \\ne j$. Show that $n$ is a multiple of $4$.',
    keyIdea:
      'Because $n \\ge 3$, columns $1, 2, 3$ all exist! Summing $(1 + a_{k2})(1 + a_{k3})$ over $k = 1, \\dots, n$ kills all cross-terms by orthogonality while each summand is $4$ or $0$!',
    steps: [
      {
        label: '1. Specialize Orthogonality to Columns 1, 2, and 3',
        math: [
          '\\sum_{k=1}^{n} a_{k2} = 0, \\qquad \\sum_{k=1}^{n} a_{k3} = 0, \\qquad \\sum_{k=1}^{n} a_{k2} a_{k3} = 0',
        ],
        note: 'Since $n \\ge 3$, columns $j = 1, 2, 3$ exist. Because $a_{k1} = 1$ for all $k$, orthogonality of columns $(1, 2)$, $(1, 3)$, and $(2, 3)$ yields these three zero sums.',
        tag: 'l2.21-ortho',
        chips: [{ text: 'Use columns 1, 2, 3 (n ≥ 3)', tone: 'blue', tag: 'l2.21-ortho' }],
      },
      {
        label: '2. Expand the Indicator Sum ∑(1 + aₖ₂)(1 + aₖ₃)',
        math: [
          '\\sum_{k=1}^{n} (1 + a_{k2})(1 + a_{k3}) = \\sum_{k=1}^{n} 1 + \\sum_{k=1}^{n} a_{k2} + \\sum_{k=1}^{n} a_{k3} + \\sum_{k=1}^{n} a_{k2} a_{k3} = n + 0 + 0 + 0 = n',
        ],
        note: 'Expanding $(1 + a_{k2})(1 + a_{k3})$ turns the column-dot-product zeros from Step 1 into pure gold: all three sum terms $\\sum a_{k2}, \\sum a_{k3}, \\sum a_{k2}a_{k3}$ vanish, leaving exactly $n$!',
        isKeyManipulation: true,
        tag: 'l2.21-expand',
        chips: [{ text: 'Sum collapses to n', tone: 'violet', tag: 'l2.21-expand' }],
      },
      {
        label: '3. Evaluate Each Term Pointwise in {0, 4} to Force 4 | n',
        math: [
          '(1 + a_{k2})(1 + a_{k3}) = \\begin{cases} 4 & \\text{if } a_{k2} = a_{k3} = 1, \\\\ 0 & \\text{otherwise} \\end{cases} \\implies n = 4c \\implies 4 \\mid n',
        ],
        note: 'Letting $c$ be the number of indices $k \\in \\{1, \\dots, n\\}$ with $a_{k2} = a_{k3} = 1$, each summand contributes either $4$ or $0$, hence $n = 4c$ is a multiple of $4$.',
        isKeyManipulation: true,
        tag: 'l2.21-div4',
        chips: [{ text: '(1 + uₖ)(1 + vₖ) ∈ {0, 4} ⇒ 4 | n', tone: 'green', tag: 'l2.21-div4' }],
      },
    ],
    takeaway:
      'This is Hadamard’s classic divisibility theorem: for $\\pm 1$ orthogonal vectors, $(1 + u_k)(1 + v_k) \\in \\{0, 4\\}$ turns zero inner products directly into $4 \\mid n$.',
  },
  {
    id: 'l2.22',
    chapter: 11,
    badge: 'L2.22',
    title: '3×3 Magic Square Invariant S = 3e (ISI UGA 2022)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2022, Q20',
    isPyq: true,
    page: 437,
    statement:
      'For the incomplete $3 \\times 3$ positive-integer magic square below, what is the column sum?\n$$\\begin{pmatrix} 27 & 36 & \\cdot \\\\ \\cdot & \\cdot & \\cdot \\\\ 31 & \\cdot & \\cdot \\end{pmatrix}$$\n(A) $90$  (B) $96$  (C) $94$  (D) $99$',
    keyIdea:
      'In any $3 \\times 3$ magic square, summing the middle row, middle column, and both diagonals gives $4S = 3S + 3e \\implies S = 3e$, where $e$ is the center entry; then compute the top-right entry $c$ in two ways!',
    steps: [
      {
        label: '1. Derive the Center-Entry Law S = 3e',
        math: [
          '\\begin{pmatrix} 27 & 36 & c \\\\ d & e & f \\\\ 31 & h & i \\end{pmatrix}',
          '4S = (d + e + f) + (36 + e + h) + (27 + e + i) + (c + e + 31) = 3S + 3e \\implies S = 3e',
        ],
        note: 'The sum of all $9$ entries is $3S$ (adding the three rows); summing all four lines through the center counts the other $8$ cells once and $e$ four times.',
        isKeyManipulation: true,
        tag: 'l2.22-center',
        chips: [{ text: 'Magic sum S = 3e', tone: 'blue', tag: 'l2.22-center' }],
      },
      {
        label: '2. Express the Top-Right Corner c in Two Ways',
        math: [
          '\\text{Row 1: } 27 + 36 + c = 3e \\implies c = 3e - 63',
          '\\text{Anti-diagonal: } 31 + e + c = 3e \\implies c = 2e - 31',
        ],
        note: 'Both Row $1$ and the anti-diagonal pass through the unknown top-right corner $c$ and sum to $S = 3e$.',
        isKeyManipulation: true,
        tag: 'l2.22-corner',
        chips: [{ text: 'Double-count corner c', tone: 'violet', tag: 'l2.22-corner' }],
      },
      {
        label: '3. Solve for e, Compute S = 96, and Verify Full Grid: Option (B)',
        math: [
          '3e - 63 = 2e - 31 \\implies e = 32 \\implies S = 3(32) = 96',
          '\\text{Completion: } \\begin{pmatrix} 27 & 36 & 33 \\\\ 38 & 32 & 26 \\\\ 31 & 28 & 37 \\end{pmatrix}',
        ],
        note: 'All $9$ entries are distinct positive integers with every row, column, and diagonal summing to $96$, option (B).',
        tag: 'l2.22-ans',
        chips: [{ text: 'Option (B): S = 96', tone: 'green', tag: 'l2.22-ans' }],
      },
    ],
    takeaway:
      'Memorize the $3 \\times 3$ magic-square invariant $S = 3e$ (magic sum $=$ three times the center entry), obtained instantly by summing all four lines through the center.',
    relations: [
      { kind: 'motivates', target: '11/l2.28' },
    ],
  },
  {
    id: 'l2.23',
    chapter: 11,
    badge: 'L2.23',
    title: 'Lattice Points (n, nᵏ) Inside Circle of Radius 10 (ISI UGA 2024)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2024, Q21',
    isPyq: true,
    page: 438,
    statement:
      'How many points $(n, n^k)$ with integers $n \\ge 0$, $k \\ge 1$ lie strictly inside the circle of radius $10$ centred at the origin?\n(A) $11$  (B) $12$  (C) $15$  (D) $17$',
    keyIdea:
      'Enumerate geometrically distinct points $(n, n^k)$ satisfying $n^2 + n^{2k} < 100$ case-by-case in $n \\ge 0$, being careful NOT to double-count $(0, 0^k) = (0, 0)$ and $(1, 1^k) = (1, 1)$!',
    steps: [
      {
        label: '1. Handle Fixed Points n = 0 and n = 1 Without Double-Counting',
        math: [
          'n = 0:\\; (0, 0^k) = (0, 0) \\text{ for all } k \\ge 1 \\quad (0 < 100) \\implies 1\\text{ point}',
          'n = 1:\\; (1, 1^k) = (1, 1) \\text{ for all } k \\ge 1 \\quad (2 < 100) \\implies 1\\text{ point}',
        ],
        note: 'Varying $k \\ge 1$ collapses to a single geometric point for $n = 0$ and a single point for $n = 1$.',
        isKeyManipulation: true,
        tag: 'l2.23-fixed',
        chips: [{ text: 'n = 0, 1 give 1 point EACH!', tone: 'gold', tag: 'l2.23-fixed' }],
      },
      {
        label: '2. Count Multi-Power Cases n = 2 and n = 3',
        math: [
          'n = 2:\\; 4 + 4^k < 100 \\iff 4^k < 96 \\iff k \\in \\{1, 2, 3\\} \\implies (2, 2), (2, 4), (2, 8) \\; (3\\text{ pts})',
          'n = 3:\\; 9 + 9^k < 100 \\iff 9^k < 91 \\iff k \\in \\{1, 2\\} \\implies (3, 3), (3, 9) \\; (2\\text{ pts})',
        ],
        note: 'For $n = 2$ and $n = 3$, distinct exponents $k$ yield distinct $y$-coordinates strictly inside $x^2 + y^2 < 100$.',
        tag: 'l2.23-23',
        chips: [{ text: 'n = 2: 3 pts, n = 3: 2 pts', tone: 'blue', tag: 'l2.23-23' }],
      },
      {
        label: '3. Count n = 4, 5, 6, 7 and Rule Out n ≥ 8: Option (A)',
        math: [
          'n \\in \\{4, 5, 6, 7\\}:\\; n^2 + n^{2k} < 100 \\iff k = 1 \\implies (4,4),(5,5),(6,6),(7,7) \\; (4\\text{ pts})',
          'n \\ge 8 \\implies n^2 + n^{2k} \\ge 2n^2 \\ge 128 > 100 \\; (0\\text{ pts})',
          '\\text{Total} = 1 + 1 + 3 + 2 + 1 + 1 + 1 + 1 = 11',
        ],
        note: 'Note $7^2 + 7^2 = 98 < 100$ just fits while $8^2 + 8^2 = 128 > 100$ fails. Thus there are $11$ distinct lattice points, option (A).',
        tag: 'l2.23-ans',
        chips: [{ text: 'Option (A): 11 points', tone: 'green', tag: 'l2.23-ans' }],
      },
    ],
    takeaway:
      'When counting geometric points parametrized by $(n, n^k)$, check fixed points $n = 0, 1$ separately: varying $k \\ge 1$ creates only ONE point each at $(0, 0)$ and $(1, 1)$!',
    relations: [
      { kind: 'requires', target: '11/lem-11.3' },
    ],
  },
  {
    id: 'l2.24',
    chapter: 11,
    badge: 'L2.24',
    title: 'Real Preimages of Integers Under 3^(21 − x²) (ISI UGA 2024)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2024, Q25',
    isPyq: true,
    priority: 'essential',
    page: 439,
    statement:
      'The set of all real numbers $x$ for which $3^{21 - x^2}$ is an integer has\n(A) $3$ elements  (B) $15$ elements  (C) $24$ elements  (D) infinitely many elements',
    keyIdea:
      'Determine the exact image of the continuous function $f(x) = 3^{21 - x^2}$ over $x \\in \\mathbb{R}$, namely $(0, 3^{21}]$, and count the integers $m \\in \\mathbb{Z}_{>0} \\cap (0, 3^{21}]$.',
    steps: [
      {
        label: '1. Find the Exact Image of f(x) = 3^(21 − x²) over ℝ',
        math: [
          'x \\in \\mathbb{R} \\implies 21 - x^2 \\le 21 \\implies f(x) = 3^{21 - x^2} \\in (0, 3^{21}]',
        ],
        note: 'Equality $21 - x^2 = 21$ holds uniquely at $x = 0$, and as $|x| \\to \\infty$, $f(x) \\to 0^+$.',
        tag: 'l2.24-img',
        chips: [{ text: 'Image = (0, 3²¹]', tone: 'blue', tag: 'l2.24-img' }],
      },
      {
        label: '2. Count Real Preimages for Every Integer m ∈ {1, …, 3²¹}',
        math: [
          'm = 3^{21 - x^2} \\iff x^2 = 21 - \\log_3 m \\qquad (1 \\le m \\le 3^{21})',
          'm = 3^{21} \\implies x = 0 \\; (1\\text{ sol}); \\qquad 1 \\le m \\le 3^{21} - 1 \\implies x = \\pm\\sqrt{21 - \\log_3 m} \\; (2\\text{ sols each})',
        ],
        note: 'Because $x \\in \\mathbb{R}$ is unconstrained, EVERY positive integer $m \\le 3^{21}$ is attained, not only integer powers of $3$!',
        isKeyManipulation: true,
        tag: 'l2.24-pre',
        chips: [{ text: 'All integers 1 ≤ m ≤ 3²¹ hit!', tone: 'violet', tag: 'l2.24-pre' }],
      },
      {
        label: '3. Sum Cardinality & Note Printed Exam-Choice Discrepancy',
        math: [
          '\\left|\\{x \\in \\mathbb{R} : 3^{21 - x^2} \\in \\mathbb{Z}\\}\\right| = 1 + 2(3^{21} - 1) = 2 \\cdot 3^{21} - 1 = 20{,}920{,}706{,}405',
        ],
        note: 'Remark on Printed Exam Choices: under the exact verbatim wording ($x \\in \\mathbb{R}$ and $3^{21 - x^2} \\in \\mathbb{Z}$), the true count $2 \\cdot 3^{21} - 1$ is finite and vastly exceeds $24$, so none of (A)–(D) matches verbatim (whereas a misprint like $2^{1 - x^2} \\in \\mathbb{Z}$ would have $3$ solutions $\\{-1, 0, 1\\}$).',
        tag: 'l2.24-remark',
        chips: [{ text: 'Exact count = 2·3²¹ − 1 (finite!)', tone: 'gold', tag: 'l2.24-remark' }],
      },
    ],
    takeaway:
      'When checking $a^{M - x^2} \\in \\mathbb{Z}$ for real $x \\in \\mathbb{R}$, every integer $1 \\le m \\le a^M$ produces solutions $x = \\pm\\sqrt{M - \\log_a m}$ (giving $2a^M - 1$ elements in total), NOT just integer exponents $M - x^2 \\in \\mathbb{Z}_{\\ge 0}$.',
    relations: [
      { kind: 'requires', target: '11/lem-11.3' },
    ],
  },
  {
    id: 'l2.25',
    chapter: 11,
    badge: 'L2.25',
    title: 'Pair-Partitions of {2, …, 9} Avoiding gcd = 2',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q47',
    isPyq: true,
    page: 439,
    statement:
      'In how many ways can you divide the set of eight numbers $\\{2, 3, \\dots, 9\\}$ into $4$ pairs such that no pair of numbers has g.c.d. equal to $2$?',
    keyIdea:
      'Partition $S = \\{2, \\dots, 9\\}$ into evens $E = \\{2, 4, 6, 8\\}$ and odds $O = \\{3, 5, 7, 9\\}$: an odd element always yields an odd gcd ($\\ne 2$), while among the $6$ pairs inside $E$, ONLY $\\{4, 8\\}$ avoids $\\gcd = 2$!',
    steps: [
      {
        label: '1. Split S into Evens E and Odds O and Inspect Even-Even Pairs',
        math: [
          'E = \\{2, 4, 6, 8\\}, \\qquad O = \\{3, 5, 7, 9\\}',
          '\\gcd(4, 8) = 4 \\ne 2; \\qquad \\text{all other 5 pairs in } E \\text{ have } \\gcd = 2',
        ],
        note: 'Any pair containing at least one odd integer has an odd $\\gcd$ (never $2$). Inside $E$, only $\\{4, 8\\}$ is legal, so a valid partition uses either $0$ or $1$ even-even pair.',
        isKeyManipulation: true,
        tag: 'l2.25-split',
        chips: [{ text: 'Only {4, 8} survives inside E!', tone: 'blue', tag: 'l2.25-split' }],
      },
      {
        label: '2. Count Case 1 (0 Even-Even Pairs) and Case 2 (1 Even-Even Pair)',
        math: [
          '\\text{Case 1 (bijection } E \\leftrightarrow O\\text{): } 4! = 24',
          '\\text{Case 2 (use } \\{4, 8\\}\\text{): } 4 \\times 3 \\times 1 = 12',
        ],
        note: 'In Case 2, after locking $\\{4, 8\\}$, the remaining evens $\\{2, 6\\}$ must pair with two distinct odds from $O$ ($4 \\times 3 = 12$ ways), leaving the last two odds to pair uniquely.',
        isKeyManipulation: true,
        tag: 'l2.25-cases',
        chips: [
          { text: 'Case 1: 4! = 24', tone: 'violet', tag: 'l2.25-cases' },
          { text: 'Case 2: 4 × 3 = 12', tone: 'gold', tag: 'l2.25-cases' },
        ],
      },
      {
        label: '3. Sum Both Disjoint Cases',
        math: ['24 + 12 = 36 \\text{ valid partitions}'],
        note: 'Since the two cases are completely disjoint and cover every valid configuration, adding $24 + 12$ yields the exact total of $36$ valid partitions.',
        tag: 'l2.25-ans',
        chips: [{ text: 'Answer: 36 ways', tone: 'green', tag: 'l2.25-ans' }],
      },
    ],
    takeaway:
      'Classify forbidden-gcd pair-partition counts by parity first ($E$ vs. $O$): odd-containing pairs are completely unrestricted, collapsing the problem to which even-even pairs survive.',
    relations: [
      { kind: 'requires', target: '1/def-1.6' },
    ],
  },
  {
    id: 'l2.26',
    chapter: 11,
    badge: 'L2.26',
    title: 'Place-Value Symmetry Sum of 4-Digit Permutations',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB Q1 / 2015 Sample UGB Q1 / 2016 Sample UGA Q2',
    isPyq: true,
    priority: 'essential',
    page: 440,
    statement:
      'Find the sum of all distinct $4$-digit numbers formed from $\\{1, 2, 3, 4, 5\\}$ without repetition.',
    keyIdea:
      'Use place-value symmetry: all $5 \\cdot 4 \\cdot 3 \\cdot 2 = 120$ numbers distribute each digit $d \\in \\{1, \\dots, 5\\}$ uniformly ($120/5 = 24$ times) into each decimal place.',
    steps: [
      {
        label: '1. Count All 4-Digit Permutations and Per-Column Frequency',
        math: [
          'P(5, 4) = 5 \\times 4 \\times 3 \\times 2 = 120',
          '\\text{Frequency of each digit } d \\in \\{1, 2, 3, 4, 5\\} \\text{ in each place} = \\frac{120}{5} = 24',
        ],
        note: 'By symmetry among the five nonzero digits, every digit appears equally often ($24$ times) in each of the four positions $10^3, 10^2, 10^1, 10^0$.',
        isKeyManipulation: true,
        tag: 'l2.26-freq',
        chips: [{ text: '24 times per digit per place', tone: 'blue', tag: 'l2.26-freq' }],
      },
      {
        label: '2. Compute the Digit Sum in Any Fixed Decimal Column',
        math: ['24(1 + 2 + 3 + 4 + 5) = 24 \\times 15 = 360'],
        note: 'By symmetry, each of the five digits appears $4! = 24$ times in EVERY column, so instead of adding $120$ four-digit numbers, each column simply sums to $24(1+2+3+4+5) = 360$!',
        tag: 'l2.26-col',
        chips: [{ text: 'Column digit sum = 360', tone: 'violet', tag: 'l2.26-col' }],
      },
      {
        label: '3. Multiply by the Repunit 1111 to Obtain the Total Sum',
        math: ['360 \\times (1000 + 100 + 10 + 1) = 360 \\times 1111 = 399{,}960'],
        note: 'Factoring out $360$ across the thousands, hundreds, tens, and units columns reduces the entire grand sum to one tiny multiplication: $360 \\times 1111 = 399{,}960$!',
        tag: 'l2.26-ans',
        chips: [{ text: 'Total = 399,960', tone: 'green', tag: 'l2.26-ans' }],
      },
    ],
    takeaway:
      'For $k$-digit permutations of $n$ nonzero digits without repetition, every digit appears $\\frac{P(n, k)}{n}$ times in every column, so the sum equals $\\frac{P(n, k)}{n}\\bigl(\\sum d_i\\bigr) \\cdot \\frac{10^k - 1}{9}$.',
    relations: [
      { kind: 'requires', target: '3/def-3.10' },
      { kind: 'requires', target: '3/def-3.2' },
    ],
  },
  {
    id: 'l2.27',
    chapter: 11,
    badge: 'L2.27',
    title: 'Natural Numbers < 10⁸ with Digit Sum 7 (Stars & Bars)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q2',
    isPyq: true,
    page: 440,
    statement: 'How many natural numbers $< 10^8$ have sum of digits equal to $7$?',
    keyIdea:
      'Pad every integer in $[0, 10^8 - 1]$ to $8$ digits $d_7 \\dots d_0$ and count nonnegative solutions to $d_0 + \\dots + d_7 = 7$ via Stars and Bars (zero carry/upper-bound adjustment needed since $7 \\le 9$!).',
    steps: [
      {
        label: '1. Encode Every Integer in [0, 10⁸ − 1] as an 8-Digit String',
        math: ['d_0 + d_1 + d_2 + d_3 + d_4 + d_5 + d_6 + d_7 = 7, \\qquad d_i \\in \\mathbb{Z}_{\\ge 0}'],
        note: 'Padding with leading zeros puts integers $0 \\le n < 10^8$ in bijection with $8$-tuples $(d_7, \\dots, d_0) \\in \\{0, \\dots, 9\\}^8$.',
        isKeyManipulation: true,
        tag: 'l2.27-pad',
        chips: [{ text: 'Pad to 8 digits d₇…d₀', tone: 'blue', tag: 'l2.27-pad' }],
      },
      {
        label: '2. Verify Automatic Upper-Bound and Positivity Simplifications',
        math: ['0 \\le d_i \\le \\sum d_j = 7 \\le 9, \\qquad n = 0 \\text{ has digit sum } 0 \\ne 7'],
        note: 'No digit can exceed $7 \\le 9$ (so no inclusion-exclusion is needed!), and $n = 0$ is never counted so every solution is a positive natural number $1 \\le n < 10^8$.',
        tag: 'l2.27-auto',
        chips: [{ text: '7 ≤ 9 ⇒ zero upper-bound clash!', tone: 'gold', tag: 'l2.27-auto' }],
      },
      {
        label: '3. Evaluate Unrestricted Stars and Bars',
        math: [
          '\\binom{7 + 8 - 1}{8 - 1} = \\binom{14}{7} = \\frac{14 \\cdot 13 \\cdot 12 \\cdot 11 \\cdot 10 \\cdot 9 \\cdot 8}{7!} = 3432',
        ],
        note: 'Stars and bars counts nonnegative solutions to $d_0 + \\dots + d_7 = 7$ (zero overflow since $7 < 10$), giving $\\binom{7 + 8 - 1}{7} = \\binom{14}{7} = 3432$ numbers $< 10^8$ with digit sum $7$.',
        tag: 'l2.27-ans',
        chips: [{ text: 'C(14, 7) = 3432', tone: 'green', tag: 'l2.27-ans' }],
      },
    ],
    takeaway:
      'When counting numbers $< 10^k$ with digit sum $S \\le 9$, leading zeros turn the count into unrestricted Stars and Bars $\\binom{S + k - 1}{k - 1}$ with zero inclusion-exclusion needed.',
    relations: [
      { kind: 'requires', target: '3/def-3.2' },
    ],
  },
  {
    id: 'l2.28',
    chapter: 11,
    badge: 'L2.28',
    title: 'Rook-Placement Sum Invariance on 8×8 Grid (Sum = 260)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB Q3 / 2015 Sample UGB Q2',
    isPyq: true,
    priority: 'essential',
    page: 441,
    statement:
      'An $8 \\times 8$ chessboard has its squares filled row-wise with the numbers $1, 2, \\dots, 64$. Show that choosing one entry from each row and each column always gives a sum equal to $260$.',
    keyIdea:
      'Write cell $(i, j)$ as $a_{ij} = 8(i - 1) + j$ so any rook placement $(i, \\sigma(i))$ ($\\sigma \\in S_8$) decouples the row sum and column sum cleanly!',
    steps: [
      {
        label: '1. Parametrize Cell (i, j) Linearly in Row and Column Indices',
        math: ['a_{ij} = 8(i - 1) + j \\qquad (1 \\le i, j \\le 8)'],
        note: 'Choosing one entry from each row and each column corresponds to picking $(i, \\sigma(i))$ for a bijection (permutation) $\\sigma : \\{1, \\dots, 8\\} \\to \\{1, \\dots, 8\\}$.',
        isKeyManipulation: true,
        tag: 'l2.28-param',
        chips: [{ text: 'aᵢⱼ = 8(i − 1) + j', tone: 'blue', tag: 'l2.28-param' }],
      },
      {
        label: '2. Split the Rook Sum into Row-Part + Column-Part',
        math: [
          '\\sum_{i=1}^{8} a_{i, \\sigma(i)} = \\sum_{i=1}^{8} \\bigl(8(i - 1) + \\sigma(i)\\bigr) = 8\\sum_{i=1}^{8} (i - 1) + \\sum_{i=1}^{8} \\sigma(i)',
        ],
        note: 'Because $\\sigma$ is a permutation of $\\{1, \\dots, 8\\}$, $\\sum_{i=1}^{8} \\sigma(i) = 1 + 2 + \\dots + 8$ is independent of $\\sigma$!',
        isKeyManipulation: true,
        tag: 'l2.28-split',
        chips: [{ text: 'Row part + col part decouple!', tone: 'violet', tag: 'l2.28-split' }],
      },
      {
        label: '3. Evaluate Both Sums to Confirm Invariant Value 260',
        math: [
          '8(0 + 1 + \\dots + 7) + (1 + 2 + \\dots + 8) = 8 \\cdot \\frac{7 \\cdot 8}{2} + \\frac{8 \\cdot 9}{2} = 224 + 36 = 260',
        ],
        note: 'Because every row index $0, \\dots, 7$ and every column index $1, \\dots, 8$ is picked EXACTLY once in a rook placement, the sum $8\\sum r + \\sum c = 224 + 36 = 260$ is an invariant completely independent of $\\sigma$!',
        tag: 'l2.28-ans',
        chips: [{ text: 'Invariant sum = 260', tone: 'green', tag: 'l2.28-ans' }],
      },
    ],
    takeaway:
      'Any $n \\times n$ grid filled sequentially as $a_{ij} = n(i - 1) + j$ splits cleanly into row-part $+$ column-part, making every rook placement sum identically to $\\frac{n(n^2 + 1)}{2}$.',
  },
  {
    id: 'l2.29',
    chapter: 11,
    badge: 'L2.29',
    title: 'Triangular Array Row & Column of 20096',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q24',
    isPyq: true,
    priority: 'essential',
    page: 442,
    statement:
      'Consider the triangular array of natural numbers (row $1$ consists of $1$, row $2$ consists of $2, 3$, row $3$ consists of $4, 5, 6$, and row $r$ contains the next $r$ consecutive natural numbers). Find the row and column of $20096$.',
    keyIdea:
      'Row $r$ terminates at the $r$-th triangular number $T_r = \\frac{r(r+1)}{2}$, so bracket $T_{r-1} < 20096 \\le T_r$ around $r \\approx \\sqrt{2 \\cdot 20096} \\approx 200$.',
    steps: [
      {
        label: '1. Express Row Membership via Consecutive Triangular Numbers',
        math: ['T_r = \\frac{r(r + 1)}{2}, \\qquad T_{r-1} < 20096 \\le T_r'],
        note: 'Because row $r$ lists $r$ consecutive integers, the cumulative count through row $r$ is $T_r$, so $N = 20096$ sits in row $r$ iff $T_{r-1} < N \\le T_r$.',
        tag: 'l2.29-tri',
        chips: [{ text: 'Row r ends at Tᵣ = r(r+1)/2', tone: 'blue', tag: 'l2.29-tri' }],
      },
      {
        label: '2. Bracket 20096 Around r ≈ √(2 · 20096) ≈ 200',
        math: [
          'T_{199} = \\frac{199 \\cdot 200}{2} = 19900, \\qquad T_{200} = \\frac{200 \\cdot 201}{2} = 20100',
          '19900 < 20096 \\le 20100 \\implies r = 200',
        ],
        note: 'Because the first $r$ rows hold $T_r = r(r+1)/2$ entries, sandwiching $20096$ between $T_{199} = 19900$ and $T_{200} = 20100$ locks $20096$ squarely inside row $200$!',
        isKeyManipulation: true,
        tag: 'l2.29-row',
        chips: [{ text: 'Row = 200', tone: 'violet', tag: 'l2.29-row' }],
      },
      {
        label: '3. Subtract T₁₉₉ to Read Off the Column Position',
        math: ['\\text{Column} = 20096 - T_{199} = 20096 - 19900 = 196'],
        note: 'Subtracting the $T_{199} = 19900$ entries from all previous rows leaves $20096 - 19900 = 196$, pinpointing $20096$ at row $200$, column $196$.',
        tag: 'l2.29-col',
        chips: [{ text: 'Row 200, Column 196', tone: 'green', tag: 'l2.29-col' }],
      },
    ],
    takeaway:
      'Triangular-array coordinates reduce immediately to bracketing $T_{r-1} < N \\le T_r$ via $r \\approx \\sqrt{2N}$, with column index equal to $N - T_{r-1}$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.2' },
    ],
  },

  // =========================================================================
  // LEVEL 3: OLYMPIAD CHALLENGES (4 items)
  // =========================================================================
  {
    id: 'l3.1',
    chapter: 11,
    badge: 'L3.1',
    title: 'Non-Standard Vieta Jumping: Play 5',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Chapter 11 · Olympiad Play 5',
    page: 442,
    statement:
      'Let $a$ and $b$ be positive integers with $ab > 1$ such that $ab - 1$ divides $a^2 + b^2$. Prove that\n$$\\frac{a^2 + b^2}{ab - 1} = 5.$$',
    keyIdea:
      'Rule out $k = 1, 2$ directly, then choose a minimal-$(x + y)$ solution $(x, y)$ with $x \\ge y \\ge 1$. For $y \\ge 2$, factoring $f(t) = t^2 - (ky)t + (y^2 + k) = (t - x)(t - x\')$ yields $f(y) < 0$ and $f(0) > 0$, immediately trapping $0 < x\' < y$!',
    steps: [
      {
        label: '1. Rule Out k = 1, 2 and Pick Minimal-(x + y) Pair',
        math: [
          'k = 1 \\implies a^2 + b^2 = ab - 1 \\iff (a - b)^2 + a^2 + b^2 + 2 = 0 \\; (\\bot)',
          'k = 2 \\implies a^2 + b^2 = 2ab - 2 \\iff (a - b)^2 = -2 \\; (\\bot)',
        ],
        note: 'Set $k = \\frac{a^2 + b^2}{ab - 1} \\in \\mathbb{Z}_{>0}$, so $k \\ge 3$. Among all $(x, y) \\in (\\mathbb{Z}_{>0})^2$ with $xy > 1$ and $x^2 + y^2 = k(xy - 1)$, pick one minimizing $x + y$ with $x \\ge y \\ge 1$.',
        tag: 'l3.1-k3',
        chips: [{ text: 'k ≥ 3 forced immediately', tone: 'blue', tag: 'l3.1-k3' }],
      },
      {
        label: '2. Suppose y ≥ 2 and Form the Vieta Quadratic f(t)',
        math: [
          'f(t) = t^2 - (ky)t + (y^2 + k) = (t - x)(t - x\')',
          'x\' = ky - x = \\frac{y^2 + k}{x} \\in \\mathbb{Z}',
        ],
        note: 'Fix $y \\ge 2$ and treat $x$ as one root of $f(t) = 0$; Vieta’s sum gives $x\' \\in \\mathbb{Z}$ and Vieta’s product gives $xx\' = y^2 + k$.',
        tag: 'l3.1-vieta',
        chips: [{ text: 'f(t) = t² − kyt + (y² + k)', tone: 'violet', tag: 'l3.1-vieta' }],
      },
      {
        label: '3. Sign-Check f(0) > 0 > f(y) to Trap 1 ≤ x′ < y',
        math: [
          'xx\' = f(0) = y^2 + k > 0 \\implies x\' \\in \\mathbb{Z}_{>0}',
          '(y - x)(y - x\') = f(y) = 2y^2 - k(y^2 - 1) \\le 3 - y^2 \\le -1 < 0',
        ],
        note: 'Since $f(y) \\ne 0$ and $x \\ge y$, we have $y - x < 0$, so $(y - x)(y - x\') < 0$ forces $y - x\' > 0$, i.e., $1 \\le x\' < y$. Then $x\'y \\ge 2 > 1$ and $x\' + y < x + y$, contradicting minimality!',
        isKeyManipulation: true,
        tag: 'l3.1-sign',
        chips: [{ text: 'f(0) > 0 > f(y) ⇒ 1 ≤ x′ < y!', tone: 'red', tag: 'l3.1-sign' }],
      },
      {
        label: '4. Force y = 1 at the Minimum and Solve (x − 1) | 2',
        math: [
          'y = 1,\\; x > 1 \\implies k = \\frac{x^2 + 1}{x - 1} = x + 1 + \\frac{2}{x - 1} \\in \\mathbb{Z} \\implies (x - 1) \\mid 2',
          'x \\in \\{2, 3\\} \\implies k = \\frac{2^2 + 1}{2 - 1} = 5 \\quad \\text{and} \\quad k = \\frac{3^2 + 1}{3 - 1} = 5',
        ],
        note: 'Both $x = 2$ and $x = 3$ evaluate to $k = 5$, proving $\\frac{a^2 + b^2}{ab - 1} = 5$ in every solution.',
        isKeyManipulation: true,
        tag: 'l3.1-y1',
        chips: [{ text: 'y = 1 ⇒ x ∈ {2, 3} ⇒ k = 5', tone: 'green', tag: 'l3.1-y1' }],
      },
    ],
    takeaway:
      'Checking the sign of the Vieta quadratic $f(t)$ at $t = 0$ and $t = y$ is often cleaner than manipulating $x\' = C(y)/x$: $f(0) > 0 > f(y)$ simultaneously proves $x\' \\in \\mathbb{Z}_{>0}$, $x\' < y < x$, and rules out the diagonal $x = y$!',
    relations: [
      { kind: 'requires', target: '1/def-1.1' },
      { kind: 'requires', target: '11/thm-11.11' },
    ],
  },
  {
    id: 'l3.2',
    chapter: 11,
    badge: 'L3.2',
    title: 'Negative Pell & Consecutive-Leg Pythagorean Triples',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Burton 12.1 #12',
    page: 443,
    statement:
      'Prove that there exist infinitely many primitive Pythagorean triples $(x, x + 1, z)$ whose legs are consecutive positive integers, characterize *all* such triples via Pell’s equation, and compute the first four triples explicitly.',
    keyIdea:
      'Multiply $x^2 + (x + 1)^2 = z^2$ by $2$ and complete the square to expose Negative Pell’s equation $(2x + 1)^2 - 2z^2 = -1$, whose complete positive solution set is given by Theorem 11.15 as $u_n + z_n\\sqrt{2} = (1 + \\sqrt{2})^{2n+1}$!',
    steps: [
      {
        label: '1. Complete the Square into Negative Pell u² − 2z² = −1',
        math: [
          'x^2 + (x + 1)^2 = z^2 \\iff 4x^2 + 4x + 2 = 2z^2 \\iff (2x + 1)^2 - 2z^2 = -1',
        ],
        note: 'Any triple $(x, x + 1, z)$ is automatically primitive since $\\gcd(x, x + 1) = 1$. Setting $u = 2x + 1$, every positive solution $(u, z)$ to $u^2 - 2z^2 = -1$ automatically has $u$ odd; excluding $(1, 1)$ ($x = 0$) leaves $u \\ge 3$ and $x = (u - 1)/2 \\ge 1$.',
        isKeyManipulation: true,
        tag: 'l3.2-pell',
        chips: [{ text: '(2x + 1)² − 2z² = −1', tone: 'blue', tag: 'l3.2-pell' }],
      },
      {
        label: '2. Generate All Positive Solutions via Odd Powers of 1 + √2',
        math: ['u_n + z_n\\sqrt{2} = (1 + \\sqrt{2})^{2n+1} \\qquad (n = 0, 1, 2, \\dots)'],
        note: 'Because $(u_0, z_0) = (1, 1)$ is the minimal positive solution to $u^2 - 2z^2 = -1$, Theorem 11.15(b) (with $+1$ fundamental unit $(1 + \\sqrt{2})^2 = 3 + 2\\sqrt{2}$) characterizes ALL positive solutions, with $x_n = (u_n - 1)/2 \\ge 1$ for $n \\ge 1$.',
        isKeyManipulation: true,
        tag: 'l3.2-pow',
        chips: [{ text: 'All solutions $= (1 + \\sqrt{2})^{2n+1}$', tone: 'violet', tag: 'l3.2-pow' }],
      },
      {
        label: '3. Derive the Trace-6 Recurrence and Compute the First Four Triples',
        math: [
          'u_{n+1} = 6u_n - u_{n-1}, \\qquad z_{n+1} = 6z_n - z_{n-1}',
          'n=1:\\; (7, 5) \\Rightarrow (3, 4, 5), \\qquad n=2:\\; (41, 29) \\Rightarrow (20, 21, 29)',
          'n=3:\\; (239, 169) \\Rightarrow (119, 120, 169), \\qquad n=4:\\; (1393, 985) \\Rightarrow (696, 697, 985)',
        ],
        note: 'Since $(1 + \\sqrt{2})^2 = 3 + 2\\sqrt{2}$ has trace $6$ and norm $1$ ($t^2 - 6t + 1 = 0$), iterating from $(u_0, z_0) = (1, 1)$ and $(u_1, z_1) = (7, 5)$ generates infinitely many triples.',
        tag: 'l3.2-triples',
        chips: [{ text: 'Trace 6: (3,4,5), (20,21,29), …', tone: 'green', tag: 'l3.2-triples' }],
      },
    ],
    takeaway:
      'Consecutive-leg Pythagorean triples $x^2 + (x + 1)^2 = z^2$ sit in exact bijection with the $n \\ge 1$ odd powers $(1 + \\sqrt{2})^{2n+1}$ solving Negative Pell’s equation $u^2 - 2z^2 = -1$.',
    relations: [
      { kind: 'requires', target: '11/def-11.5' },
      { kind: 'requires', target: '11/thm-11.14' },
      { kind: 'requires', target: '11/thm-11.15' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 11,
    badge: 'L3.3',
    title: 'Infinite Descent on Nested Pythagorean Triangles',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Burton 12.2 #6',
    page: 444,
    statement:
      'Prove that there exists no Pythagorean triangle whose hypotenuse and one leg form the legs of another Pythagorean triangle; equivalently, show that the simultaneous system\n$$x^2 + y^2 = z^2 \\qquad \\text{and} \\qquad x^2 + z^2 = w^2$$\nhas no solutions in positive integers $x, y, z, w$.',
    keyIdea:
      'Strip $d = \\gcd(x, y)$ so $\\gcd(x, y) = 1$, deduce $x$ even and $y, z, w$ odd, and form $a = \\frac{w + y}{2}, b = \\frac{w - y}{2}$ to collapse directly onto the simultaneous system $p^2 + q^2 = z_1^2,\\; p^2 - q^2 = w_1^2$ of Worked Example 11.20!',
    steps: [
      {
        label: '1. Strip gcd(x, y) and Lock Parity: x = 2m Even, y, z, w Odd',
        math: [
          '\\gcd(x, y) = 1 \\implies \\text{one of } x, y \\text{ even, } z \\text{ odd}',
          'x \\text{ odd} \\implies w^2 = x^2 + z^2 \\equiv 2 \\pmod{4} \\; (\\bot) \\implies x = 2m,\\; y, z, w \\text{ odd}',
        ],
        note: 'Dividing all four variables by $d = \\gcd(x, y)$ gives $\\gcd(x, y) = 1$, and mod $4$ forces $x = 2m$ even. Any common prime divisor of $w, y$ is odd and divides $w^2 \\pm y^2 \\in \\{2z^2, 2x^2\\}$, so $\\gcd(w, y) = 1$.',
        tag: 'l3.3-parity',
        chips: [{ text: 'x = 2m even; gcd(w, y) = 1', tone: 'blue', tag: 'l3.3-parity' }],
      },
      {
        label: '2. Introduce Midpoint Variables a = (w + y)/2 and b = (w − y)/2',
        math: [
          'a = \\frac{w + y}{2},\\; b = \\frac{w - y}{2} \\in \\mathbb{Z}_{>0}, \\qquad \\gcd(a, b) = 1',
          'a^2 + b^2 = \\frac{w^2 + y^2}{2} = z^2, \\qquad ab = \\frac{w^2 - y^2}{4} = \\frac{2x^2}{4} = 2m^2',
        ],
        note: 'Because $\\gcd(a, b) = 1$ and $ab = 2m^2$, Lemma 11.6 forces one of $\\{a, b\\}$ to be $e = 2v^2$ and the other to be $o = u^2$ ($u, v \\in \\mathbb{Z}_{>0}$).',
        isKeyManipulation: true,
        tag: 'l3.3-ab',
        chips: [{ text: '{a, b} = {u², 2v²} via Lem 11.6', tone: 'violet', tag: 'l3.3-ab' }],
      },
      {
        label: '3. Parametrize Primitive Triple (e, o, z) and Extract Fourth Powers',
        math: [
          'e = 2st,\\; o = s^2 - t^2,\\; z = s^2 + t^2 \\qquad (\\gcd(s, t) = 1,\\; s > t \\ge 1)',
          '2v^2 = 2st \\implies st = v^2 \\implies s = p^2,\\; t = q^2 \\implies u^2 = p^4 - q^4 = (p^2 + q^2)(p^2 - q^2)',
        ],
        note: 'Theorem 11.7 parametrizes $(2v^2, u^2, z)$, and Lemma 11.6 on $st = v^2$ yields coprime opposite-parity integers $p > q \\ge 1$ with $s = p^2, t = q^2$.',
        isKeyManipulation: true,
        tag: 'l3.3-p4q4',
        chips: [{ text: 'u² = (p² + q²)(p² − q²)', tone: 'gold', tag: 'l3.3-p4q4' }],
      },
      {
        label: '4. Collapse Directly into Worked Example 11.20 for Contradiction',
        math: [
          '\\gcd(p^2 + q^2, p^2 - q^2) = 1 \\implies p^2 + q^2 = z_1^2 \\;\\text{ and }\\; p^2 - q^2 = w_1^2',
        ],
        note: 'Because $p, q$ are coprime of opposite parity, $p^2 \\pm q^2$ are odd and coprime, so Lemma 11.6 forces both to be squares. By Worked Example 11.20, $p^2 + q^2 = z_1^2$ and $p^2 - q^2 = w_1^2$ have no positive integer solutions, contradiction!',
        tag: 'l3.3-contra',
        chips: [{ text: 'Contradicts WE 11.20 (both p² ± q² squares)!', tone: 'red', tag: 'l3.3-contra' }],
      },
    ],
    takeaway:
      'Notice the deep duality between Worked Example 11.20 ($x^2 + y^2$ and $x^2 - y^2$ both squares) and this nested Pythagorean system ($x^2 + y^2 = z^2, x^2 + z^2 = w^2$): descending one step on the nested system immediately lands inside $p^2 + q^2 = z_1^2,\\; p^2 - q^2 = w_1^2$!',
    relations: [
      { kind: 'requires', target: '11/lem-11.6' },
      { kind: 'requires', target: '11/thm-11.7' },
      { kind: 'requires', target: '11/we-11.20' },
    ],
  },
  {
    id: 'l3.4',
    chapter: 11,
    badge: 'L3.4',
    title: 'Square-Difference Obstruction: IMO 1986 / Titu Adv 6',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'IMO 1986 / Titu Adv 6',
    priority: 'essential',
    page: 445,
    statement:
      'Let $d$ be any positive integer not equal to $2$, $5$, or $13$. Show that one can find distinct $a, b$ in the set $\\{2, 5, 13, d\\}$ such that $ab - 1$ is not a perfect square.',
    keyIdea:
      'Assume toward a contradiction that $2d - 1 = x^2$, $5d - 1 = y^2$, and $13d - 1 = z^2$ are all squares; parity on $2d - 1 = x^2$ forces $d$ odd, making $y, z$ even, and subtracting the last two gives $(z/2)^2 - (y/2)^2 = 2d \\equiv 2 \\pmod{4}$, violating Theorem 11.1(a)!',
    steps: [
      {
        label: '1. Assume All Three Pairs with d Produce Perfect Squares',
        math: ['2d - 1 = x^2, \\qquad 5d - 1 = y^2, \\qquad 13d - 1 = z^2 \\qquad (x, y, z \\in \\mathbb{Z}_{>0})'],
        note: 'Suppose toward a contradiction that every pair from $\\{2, 5, 13, d\\}$ makes $ab - 1$ a perfect square (note $2\\cdot 5 - 1 = 3^2$, $2\\cdot 13 - 1 = 5^2$, $5\\cdot 13 - 1 = 8^2$ already hold).',
        tag: 'l3.4-setup',
        chips: [{ text: '2d−1, 5d−1, 13d−1 all squares', tone: 'blue', tag: 'l3.4-setup' }],
      },
      {
        label: '2. Force d Odd Modulo 4 from 2d − 1 = x²',
        math: [
          '2d - 1 \\text{ odd} \\implies x \\text{ odd} \\implies x^2 \\equiv 1 \\pmod{4}',
          '2d = x^2 + 1 \\equiv 2 \\pmod{4} \\implies d \\text{ is odd}',
        ],
        note: 'Because $d$ is odd, both $5d - 1$ and $13d - 1$ are even, forcing $y = 2u$ and $z = 2v$ ($u, v \\in \\mathbb{Z}_{>0}$) to be even.',
        isKeyManipulation: true,
        tag: 'l3.4-odd',
        chips: [{ text: 'd odd ⇒ y = 2u, z = 2v even', tone: 'violet', tag: 'l3.4-odd' }],
      },
      {
        label: '3. Subtract 5d − 1 from 13d − 1 and Divide by 4',
        math: [
          '4v^2 - 4u^2 = (13d - 1) - (5d - 1) = 8d \\implies v^2 - u^2 = 2d',
          'd \\text{ odd} \\implies 2d \\equiv 2 \\pmod{4} \\implies \\text{contradiction by Theorem 11.1(a)!}',
        ],
        note: 'No integer squares $v^2, u^2$ can satisfy $v^2 - u^2 = 2d \\equiv 2 \\pmod{4}$. Hence at least one pair $\\{a, b\\} \\subset \\{2, 5, 13, d\\}$ has $ab - 1$ non-square!',
        isKeyManipulation: true,
        tag: 'l3.4-contra',
        chips: [{ text: 'v² − u² = 2d ≡ 2 (mod 4) ⇒ ⊥!', tone: 'red', tag: 'l3.4-contra' }],
      },
    ],
    takeaway:
      'When a Diophantine system has three linear-in-$d$ perfect squares $ad - 1 = k^2$, eliminate $d$ or subtract two equations whose coefficient difference is $8$ ($13 - 5 = 8$): dividing by $4$ exposes $v^2 - u^2 = 2d \\equiv 2 \\pmod{4}$!',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
];
