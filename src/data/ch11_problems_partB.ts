import type { ProofItemData } from './types';

/**
 * Chapter 11 (Part B): Remaining Level 2 ISI PYQs & Level 3 Olympiad Challenges (19 items)
 * - Level 2 (Official ISI PYQs, Part B): l2.15-l2.29 (15 items)
 * - Level 3 (Olympiad Challenges): l3.1-l3.4 (4 items)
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
    hint:
      'Rewrite $x^2 - y^2 = n$ as $(x - y)(x + y) = n$ and observe that $x - y$ and $x + y$ have the same parity. Which positive integers $n$ fail to factor into two integers of matching parity (Theorem 11.1)?',
    keyIdea:
      'Moving $y^2$ to the left turns $x^2 = n + y^2$ into $(x - y)(x + y) = n$ over $\\mathbb{Z}$. Because the two factors differ by $2y$, they must share the same parity, immediately pointing to $n \\equiv 2 \\pmod{4}$ as the exact obstruction of Theorem 11.1(a).',
    steps: [
      {
        label: '1. Construct Explicit Solutions for Odd n and Multiples of 4',
        math: [
          'n = 2k + 1 \\implies (k + 1)^2 - k^2 = n',
          'n = 4m \\implies (m + 1)^2 - (m - 1)^2 = n',
        ],
        note: 'By Theorem 11.1(a), every odd integer $n = 2k + 1$ and every multiple of $4$, $n = 4m$, is explicitly represented as a difference of two integer squares.',
        tag: 'l2.15-exist',
        chips: [{ text: 'Odd & 4m always solvable', tone: 'green', tag: 'l2.15-exist' }],
      },
      {
        label: '2. Prove Same-Parity Obstruction for n ≡ 2 (mod 4)',
        math: [
          'x^2 - y^2 = (x - y)(x + y) = n',
          '(x + y) - (x - y) = 2y \\equiv 0 \\pmod{2} \\implies n \\not\\equiv 2 \\pmod{4}',
        ],
        note: 'Because $x - y$ and $x + y$ have the same parity, their product is either odd (when both are odd) or divisible by $4$ (when both are even), never singly even.',
        isKeyManipulation: true,
        tag: 'l2.15-mod4',
        chips: [{ text: 'x − y ≡ x + y (mod 2)', tone: 'blue', tag: 'l2.15-mod4' }],
      },
      {
        label: '3. Conclude Exact Failure Condition: Option (D)',
        math: ['x^2 = n + y^2 \\text{ has no integer solution} \\iff n \\equiv 2 \\pmod{4}'],
        note: 'Since every odd integer and every multiple of $4$ can be written as $x^2 - y^2$, the only impossible values are $n \\equiv 2 \\pmod{4}$ (even numbers not divisible by $4$), confirming Option (D).',
        tag: 'l2.15-ans',
        chips: [{ text: 'Option (D): even, 4 ∤ n', tone: 'gold', tag: 'l2.15-ans' }],
      },
    ],
    takeaway:
      'Over $\\mathbb{Z}$, $x^2 - y^2 = n$ is solvable if and only if $n \\not\\equiv 2 \\pmod{4}$ (note that $n = 1$ and $n = 4$ are allowed here because $y = 0$ is permitted).',
    pitfall:
      'Confusing this $\\mathbb{Z}$-domain problem with CMI 2018 A5 (L2.1, over $\\mathbb{Z}_{>0}$) leads people to wrongly reject $n = 1$ and $n = 4$; here $y = 0$ is allowed, so $1^2 = 1 + 0^2$ and $2^2 = 4 + 0^2$ are valid and Option (D) holds cleanly.',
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
    hint:
      'Check the parity of the three factors $x$, $y$, and $x + y + 1$ by summing them: an odd sum forces either zero or two of them to be even. Compare $xy(x + y + 1) \\pmod{4}$ against $5^{2018} + 1 \\pmod{4}$.',
    keyIdea:
      'A huge right-hand side $5^{2018} + 1$ with answer choice $0$ signals a small-modulus obstruction. Notice that $5^{2018} + 1 \\equiv 2 \\pmod{4}$, while the three factors $x, y, x + y + 1$ sum to $2(x + y) + 1$ (odd), so either zero or two of them are even.',
    steps: [
      {
        label: '1. Sum the Three Integer Factors Modulo 2',
        math: ['x + y + (x + y + 1) = 2(x + y) + 1 \\equiv 1 \\pmod{2}'],
        note: 'Because the sum of the three integer factors $x$, $y$, and $x + y + 1$ is odd, either all three factors are odd or exactly two are even and one is odd.',
        isKeyManipulation: true,
        tag: 'l2.16-sum',
        chips: [{ text: 'Sum of 3 factors is odd', tone: 'blue', tag: 'l2.16-sum' }],
      },
      {
        label: '2. Deduce LHS Can Never Be Singly Even (Mod 4)',
        math: [
          '\\text{3 odd} \\implies xy(x + y + 1) \\text{ odd}; \\qquad \\text{2 even, 1 odd} \\implies 4 \\mid xy(x + y + 1)',
          '\\therefore\\; xy(x + y + 1) \\not\\equiv 2 \\pmod{4}',
        ],
        note: 'In the first case the product $xy(x + y + 1)$ is odd; in the second case it is divisible by $4$. In neither case can the left-hand side be congruent to $2 \\pmod{4}$.',
        isKeyManipulation: true,
        tag: 'l2.16-lhs',
        chips: [{ text: 'LHS ≢ 2 (mod 4)', tone: 'violet', tag: 'l2.16-lhs' }],
      },
      {
        label: '3. Evaluate RHS Modulo 4 and Conclude 0 Solutions: Option (A)',
        math: ['5^{2018} + 1 \\equiv 1^{2018} + 1 = 2 \\pmod{4} \\implies \\text{0 solutions}'],
        note: 'Since $5 \\equiv 1 \\pmod{4}$, the right-hand side satisfies $5^{2018} + 1 \\equiv 2 \\pmod{4}$, contradicting Step 2. Hence there are $0$ integer solutions, Option (A).',
        tag: 'l2.16-rhs',
        chips: [{ text: 'Option (A): 0 solutions', tone: 'red', tag: 'l2.16-rhs' }],
      },
    ],
    takeaway:
      'Whenever three integer factors have an odd sum (such as $x, y, x + y + 1$), their product is either odd or a multiple of $4$, and can never equal $2 \\pmod{4}$.',
    pitfall:
      'Checking only modulo $2$ catches nothing because both $xy(x + y + 1)$ and $5^{2018} + 1$ can be even; you must check modulo $4$, where $x, y, x + y + 1$ having an odd sum prevents a single factor of $2$, while $5^{2018} + 1 \\equiv 2 \\pmod{4}$ has $v_2 = 1$.',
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
    hint:
      'Complete the square directly on $a^2 - 16a + 67 = k^2$ to obtain $(a - 8)^2 + 3 = k^2$, then rewrite it as $(k - (a - 8))(k + (a - 8)) = 3$ and solve over natural numbers $a$.',
    keyIdea:
      'Because the linear coefficient $-16$ is even, we can complete the square directly without scaling by $4$: $(a - 8)^2 + 3 = k^2$ turns into a difference of squares equal to the prime $3$, leaving only two positive factorizations.',
    steps: [
      {
        label: '1. Complete the Square Directly and Factor',
        math: [
          'a^2 - 16a + 67 = k^2 \\iff (a - 8)^2 + 3 = k^2',
          '\\bigl(k - (a - 8)\\bigr)\\bigl(k + (a - 8)\\bigr) = 3 \\qquad (k \\in \\mathbb{Z}_{\\ge 0})',
        ],
        note: 'Taking $k \\ge 0$ without loss of generality, the sum of the two integer factors is $2k \\ge 0$, so both factors must be positive divisors of the prime $3$.',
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
        note: 'Subtracting the first factor from the second isolates $2(a - 8) = \\pm 2$, which gives $a = 9$ and $a = 7$ as the complete integer solution set.',
        tag: 'l2.17-cases',
        chips: [{ text: 'a ∈ {7, 9}', tone: 'green', tag: 'l2.17-cases' }],
      },
      {
        label: '3. Sum the Valid Natural Numbers: Option (C)',
        math: ['7 + 9 = 16'],
        note: 'Both $a = 7$ and $a = 9$ are positive natural numbers, so summing all valid values gives $7 + 9 = 16$, confirming Option (C).',
        tag: 'l2.17-sum',
        chips: [{ text: 'Option (C): sum = 16', tone: 'gold', tag: 'l2.17-sum' }],
      },
    ],
    takeaway:
      'When $(x - h)^2 + D = k^2$ has all its solutions symmetric around $h$ ($h \\pm \\delta > 0$), each pair sums to $2h$ (here $2 \\cdot 8 = 16$).',
    pitfall:
      'Assuming $k - (a - 8) \\le k + (a - 8)$ (which secretly forces $a \\ge 8$) misses the second positive solution $a = 7$ coming from $(k - (a - 8), k + (a - 8)) = (3, 1)$, and forgets to verify that every integer solution found is indeed a natural number $a > 0$.',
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
    hint:
      'Use the strict ordering $a < b < c$ to bound the smallest denominator $a$: check whether $a \\ge 3$ can reach $1$, test $a = 1$, and once $a = 2$ is forced, clear denominators to solve the remaining SFFT equation in $b$ and $c$.',
    keyIdea:
      'The strict ordering $a < b < c$ lets us bound the smallest denominator $a$ immediately by comparing against $1$: $a \\ge 3$ makes the left-hand side strictly smaller than $1$, while $a = 1$ collapses to $b + c = 2$, forcing $a = 2$ and leaving a two-variable SFFT in $(b, c)$.',
    steps: [
      {
        label: '1. Rule Out a ≥ 3 and a = 1 via Strict Ordering',
        math: [
          'a \\ge 3 \\implies \\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} \\le \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{5} = \\frac{47}{60} < 1 < 1 + \\frac{2}{abc}',
          'a = 1 \\implies 1 + \\frac{1}{b} + \\frac{1}{c} = 1 + \\frac{2}{bc} \\implies b + c = 2 \\quad (\\bot \\text{ since } b \\ge 2, c \\ge 3)',
        ],
        note: 'Using $1 \\le a < b < c$, any choice $a \\ge 3$ bounds the left side below $1$, whereas $a = 1$ yields $b + c = 2$, contradicting $b \\ge 2$ and $c \\ge 3$. Thus $a = 2$ is forced.',
        isKeyManipulation: true,
        tag: 'l2.18-bound',
        chips: [{ text: 'a = 2 uniquely forced', tone: 'blue', tag: 'l2.18-bound' }],
      },
      {
        label: '2. Substitute a = 2 and Factor via SFFT',
        math: [
          'bc + 2c + 2b = 2bc + 2 \\iff bc - 2b - 2c + 2 = 0 \\iff (b - 2)(c - 2) = 2',
        ],
        note: 'Substituting $a = 2$ into $\\frac{1}{2} + \\frac{1}{b} + \\frac{1}{c} = 1 + \\frac{1}{bc}$ and clearing denominators by $2bc$ gives $bc - 2b - 2c + 2 = 0$, which factors via SFFT as $(b - 2)(c - 2) = 2$.',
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
        note: 'Since $2 < b < c$ implies $0 < b - 2 < c - 2$, only $(1, 2)$ fits, yielding $(a, b, c) = (2, 3, 4)$. Direct check confirms $13/12 = 1 + 2/24$, so there is $1$ triple, Option (C).',
        tag: 'l2.18-ans',
        chips: [{ text: 'Option (C): 1 triple (2, 3, 4)', tone: 'green', tag: 'l2.18-ans' }],
      },
    ],
    takeaway:
      'In a perturbed Egyptian-fraction equation with $a < b < c$, bound $a$ first using the strict tail $\\frac{1}{a} + \\frac{1}{a+1} + \\frac{1}{a+2}$ to reduce to a two-variable SFFT.',
    pitfall:
      'Jumping straight to $(b - 2)(c - 2) = 2$ without ruling out $a = 1$ leaves the argument incomplete (at $a = 1$ the perturbation $2/(abc)$ still cancels $1$ on both sides, requiring $b + c = 2$ to reject it); also remember $a < b < c$ forbids reversing $(b, c) = (3, 4)$ into $(4, 3)$.',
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
    hint:
      'Bound the smallest denominator $a_1$ using $a_1 < a_2 < a_3 < a_4$ by comparing $\\frac{1}{a_1} + \\frac{1}{a_1+1} + \\frac{1}{a_1+2} + \\frac{1}{a_1+3}$ with $\\frac{11}{6}$. Repeat the same upper bound on $a_2$, then finish $(a_3, a_4)$ via SFFT.',
    keyIdea:
      'Because $11/6 > 1$ is large for a sum of four distinct unit fractions, sequential bounding on $a_1 < a_2 < a_3 < a_4$ pins down the smallest denominators one by one: $a_1 \\ge 2$ falls short of $11/6$, then $a_2 \\ge 3$ falls short of $5/6$, leaving a two-term SFFT for $(a_3, a_4)$.',
    steps: [
      {
        label: '1. Squeeze a₁ = 1 via Strict Ordering',
        math: [
          'a_1 \\ge 2 \\implies \\sum_{i=1}^{4} \\frac{1}{a_i} \\le \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{5} = \\frac{77}{60} < \\frac{110}{60} = \\frac{11}{6}',
          '\\implies a_1 = 1, \\qquad \\frac{1}{a_2} + \\frac{1}{a_3} + \\frac{1}{a_4} = \\frac{5}{6}',
        ],
        note: 'Because the four denominators are strictly increasing, $a_1 \\ge 2$ gives at most $77/60 < 11/6$. Therefore $a_1 = 1$, leaving $2 \\le a_2 < a_3 < a_4$ with reciprocal sum $5/6$.',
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
        note: 'Both $a_2 \\ge 4$ and $a_2 = 3$ fail to reach $5/6$, forcing $a_2 = 2$ and reducing the remaining two terms to $\\frac{1}{a_3} + \\frac{1}{a_4} = \\frac{5}{6} - \\frac{1}{2} = \\frac{1}{3}$.',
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
        note: 'Strict ordering $3 < a_3 < a_4$ selects the factor pair $(1, 9)$, giving $(1, 2, 4, 12)$ (check: $1 + 1/2 + 1/4 + 1/12 = 11/6$). Thus $a_4 - a_2 = 10$, Option (B).',
        tag: 'l2.19-ans',
        chips: [{ text: 'Option (B): a₄ − a₂ = 10', tone: 'green', tag: 'l2.19-ans' }],
      },
    ],
    takeaway:
      'With strict inequality $a_1 < a_2 < \\dots < a_n$, bounding the tail by $\\frac{1}{k} + \\frac{1}{k+1} + \\cdots$ is much sharper than $\\frac{n-k+1}{k}$ and prunes candidates rapidly.',
    pitfall:
      'In $(a_3 - 3)(a_4 - 3) = 9$, accidentally keeping the equal factor pair $(3, 3) \\mapsto (a_3, a_4) = (6, 6)$ violates the strict ordering $a_3 < a_4$; likewise, using the weaker non-strict bound $3/a_2 \\ge 5/6$ leaves $a_2 = 3$ alive until you tighten with $\\frac{1}{4} + \\frac{1}{5} < \\frac{1}{2}$.',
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
    hint:
      'Write out the ratio of $\\binom{n + 1}{10}$ to $\\binom{n}{10}$ (or factor out the shared square block from their product) to reduce the square condition directly to $(n + 1)(n - 9) = k^2$, then complete the square around $n - 4$.',
    keyIdea:
      'In the product of two consecutive binomial coefficients $\\binom{n}{10}$ and $\\binom{n+1}{10}$, nine of the ten numerator factors and the entire denominator $10!$ appear twice. Pulling out that rational square $R^2$ leaves only $(n + 1)(n - 9) = k^2$, which factors cleanly after centering at $n - 4$.',
    steps: [
      {
        label: '1. Factor Out the Squared Overlap R²',
        math: [
          '\\binom{n}{10}\\binom{n+1}{10} = \\frac{n(n-1)\\cdots(n-9)}{10!} \\cdot \\frac{(n+1)n\\cdots(n-8)}{10!} = R^2 \\cdot (n + 1)(n - 9)',
          'R = \\frac{n(n-1)\\cdots(n-8)}{10!} \\in \\mathbb{Q}_{>0}',
        ],
        note: 'Since $N = \\binom{n}{10}\\binom{n+1}{10}$ is a positive integer, $N$ is a square if and only if $\\sqrt{(n + 1)(n - 9)} = \\sqrt{N}/R$ is rational. For an integer, that holds precisely when $(n + 1)(n - 9) = k^2$ for some $k \\in \\mathbb{Z}_{\\ge 0}$.',
        isKeyManipulation: true,
        tag: 'l2.20-overlap',
        chips: [{ text: 'Pull out R² first', tone: 'blue', tag: 'l2.20-overlap' }],
      },
      {
        label: '2. Center Around the Midpoint n − 4',
        math: [
          '(n - 4 + 5)(n - 4 - 5) = k^2 \\iff (n - 4)^2 - k^2 = 25 \\iff (n - 4 - k)(n - 4 + k) = 25',
        ],
        note: 'Because $n \\ge 10$ and $k \\ge 0$, we have $n - 4 + k \\ge 6 > 0$ and $n - 4 - k \\le n - 4 + k$, so only positive factorizations of $25$ with the smaller factor first can occur.',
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
        note: 'The factor pair $(5, 5)$ produces $n = 9$, which violates $n \\ge 10$. That leaves $n = 17$ as the sole valid integer, giving $1$ solution and confirming Option (B).',
        tag: 'l2.20-ans',
        chips: [{ text: 'Option (B): 1 solution (n = 17)', tone: 'green', tag: 'l2.20-ans' }],
      },
    ],
    takeaway:
      'Whenever adjacent binomial coefficients $\\binom{n}{r}\\binom{n+1}{r}$ must form a square, factor out the common block $R^2$ to reduce immediately to $(n + 1)(n - r + 1) = k^2$.',
    pitfall:
      'Forgetting the domain constraint $n \\ge 10$ counts the degenerate factorization $(5, 5) \\mapsto n = 9$, where $(n + 1)(n - 9) = 0^2$ and $\\binom{9}{10} = 0$. That slip leads to Option (C) $2$ instead of the true answer Option (B) $1$.',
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
    hint:
      'Pick columns $2$ and $3$ alongside the all-$1$ first column, and sum the nonnegative quantity $(1 + a_{k2})(1 + a_{k3})$ over $k = 1, \\dots, n$. Check what values each summand can take and what the expanded sum evaluates to by orthogonality.',
    keyIdea:
      'With $n \\ge 3$, we have three mutually orthogonal columns: the all-$1$ column plus columns $2$ and $3$. To convert pairwise zero dot products into a divisibility by $4$, construct an indicator sum $(1 + a_{k2})(1 + a_{k3})$ whose individual terms lie in $\\{0, 4\\}$ while its expanded sum evaluates to $n$.',
    steps: [
      {
        label: '1. Specialize Orthogonality to Columns 1, 2, and 3',
        math: [
          '\\sum_{k=1}^{n} a_{k2} = 0, \\qquad \\sum_{k=1}^{n} a_{k3} = 0, \\qquad \\sum_{k=1}^{n} a_{k2} a_{k3} = 0',
        ],
        note: 'Since $n \\ge 3$, columns $1, 2, 3$ all exist. Because $a_{k1} = 1$ for every $k$, orthogonality of the three pairs $(1, 2)$, $(1, 3)$, and $(2, 3)$ yields these three zero sums.',
        tag: 'l2.21-ortho',
        chips: [{ text: 'Use columns 1, 2, 3 (n ≥ 3)', tone: 'blue', tag: 'l2.21-ortho' }],
      },
      {
        label: '2. Expand the Indicator Sum ∑(1 + aₖ₂)(1 + aₖ₃)',
        math: [
          '\\sum_{k=1}^{n} (1 + a_{k2})(1 + a_{k3}) = \\sum_{k=1}^{n} 1 + \\sum_{k=1}^{n} a_{k2} + \\sum_{k=1}^{n} a_{k3} + \\sum_{k=1}^{n} a_{k2} a_{k3} = n + 0 + 0 + 0 = n',
        ],
        note: 'Expanding the product turns the sum into $n$ plus the three vanishing sums from Step 1, so the entire expression evaluates exactly to $n$.',
        isKeyManipulation: true,
        tag: 'l2.21-expand',
        chips: [{ text: 'Sum collapses to n', tone: 'violet', tag: 'l2.21-expand' }],
      },
      {
        label: '3. Evaluate Each Term Pointwise in {0, 4} to Force 4 | n',
        math: [
          '(1 + a_{k2})(1 + a_{k3}) = \\begin{cases} 4 & \\text{if } a_{k2} = a_{k3} = 1, \\\\ 0 & \\text{otherwise} \\end{cases} \\implies n = 4c \\implies 4 \\mid n',
        ],
        note: 'Because $a_{k2}, a_{k3} \\in \\{-1, 1\\}$, each summand equals $4$ when $a_{k2} = a_{k3} = 1$ and $0$ otherwise. Letting $c$ count the rows with $a_{k2} = a_{k3} = 1$ yields $n = 4c$, so $4 \\mid n$.',
        isKeyManipulation: true,
        tag: 'l2.21-div4',
        chips: [{ text: '(1 + uₖ)(1 + vₖ) ∈ {0, 4} ⇒ 4 | n', tone: 'green', tag: 'l2.21-div4' }],
      },
    ],
    takeaway:
      'This is Hadamard’s divisibility theorem: for $\\pm 1$ orthogonal columns, summing $(1 + u_k)(1 + v_k) \\in \\{0, 4\\}$ turns orthogonality directly into $4 \\mid n$.',
    pitfall:
      'Using only two columns (columns $1$ and $2$) gives merely $2 \\mid n$ (which holds for the $2 \\times 2$ Hadamard matrix $\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$); the hypothesis $n \\ge 3$ is indispensable so a third mutually orthogonal column exists to force $4 \\mid n$.',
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
    hint:
      'Sum all four lines passing through the center cell $e$ (middle row, middle column, and both diagonals) to prove the magic sum satisfies $S = 3e$. Then express the missing top-right corner in two ways using Row $1$ and the anti-diagonal.',
    keyIdea:
      'Notice the three given numbers $27, 36, 31$ all lie on the two lines meeting at the unknown top-right corner $c$: Row $1$ and the anti-diagonal. Once we recall (or derive) $S = 3e$ for the center entry $e$, computing $c$ along both lines gives a single linear equation for $e$.',
    steps: [
      {
        label: '1. Derive the Center-Entry Law S = 3e',
        math: [
          '\\begin{pmatrix} 27 & 36 & c \\\\ d & e & f \\\\ 31 & h & i \\end{pmatrix}',
          '4S = (d + e + f) + (36 + e + h) + (27 + e + i) + (c + e + 31) = 3S + 3e \\implies S = 3e',
        ],
        note: 'The sum of all $9$ entries equals $3S$ (summing the three rows), while summing the four lines passing through the center covers the other $8$ cells once and $e$ four times, giving $4S = 3S + 3e$.',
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
        note: 'Both Row $1$ and the anti-diagonal pass through the unknown top-right entry $c$ and sum to $S = 3e$, expressing $c$ in terms of $e$ in two independent ways.',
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
        note: 'Equating the two expressions for $c$ gives $e = 32$ and $S = 96$. Filling in the grid verifies all $9$ entries are distinct positive integers with every line summing to $96$, Option (B).',
        tag: 'l2.22-ans',
        chips: [{ text: 'Option (B): S = 96', tone: 'green', tag: 'l2.22-ans' }],
      },
    ],
    takeaway:
      'In every $3 \\times 3$ magic square, summing all four lines through the center yields $S = 3e$; then double-counting any shared corner entry determines $e$ immediately.',
    pitfall:
      'Assuming a $3 \\times 3$ magic square must use consecutive numbers (or guessing $S$ from row $1$ alone) fails here because the entries are arbitrary positive integers; and always verify that the resulting completion has positive entries (no negative or zero cells).',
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
    hint:
      'Write the condition as $n^2 + n^{2k} < 100$ to cap $n \\le 7$, then count valid $k \\ge 1$ for each $n$. Be careful at $n = 0$ and $n = 1$, where every exponent $k \\ge 1$ collapses onto the same geometric point.',
    keyIdea:
      'The condition $n^2 + n^{2k} < 100$ bounds $n \\le 7$ immediately since $8^2 + 8^2 = 128 > 100$, so a direct case-by-case count in $n$ is tiny. The only subtlety is counting distinct geometric points rather than pairs $(n, k)$, because $n = 0$ and $n = 1$ collapse all $k \\ge 1$ onto $(0, 0)$ and $(1, 1)$.',
    steps: [
      {
        label: '1. Handle Fixed Points n = 0 and n = 1 Without Double-Counting',
        math: [
          'n = 0:\\; (0, 0^k) = (0, 0) \\text{ for all } k \\ge 1 \\quad (0 < 100) \\implies 1\\text{ point}',
          'n = 1:\\; (1, 1^k) = (1, 1) \\text{ for all } k \\ge 1 \\quad (2 < 100) \\implies 1\\text{ point}',
        ],
        note: 'Because $0^k = 0$ and $1^k = 1$ for every $k \\ge 1$, all exponents collapse to the single point $(0, 0)$ when $n = 0$ and the single point $(1, 1)$ when $n = 1$.',
        isKeyManipulation: true,
        tag: 'l2.23-fixed',
        chips: [{ text: 'n = 0, 1 give 1 point each', tone: 'gold', tag: 'l2.23-fixed' }],
      },
      {
        label: '2. Count Multi-Power Cases n = 2 and n = 3',
        math: [
          'n = 2:\\; 4 + 4^k < 100 \\iff 4^k < 96 \\iff k \\in \\{1, 2, 3\\} \\implies (2, 2), (2, 4), (2, 8) \\; (3\\text{ pts})',
          'n = 3:\\; 9 + 9^k < 100 \\iff 9^k < 91 \\iff k \\in \\{1, 2\\} \\implies (3, 3), (3, 9) \\; (2\\text{ pts})',
        ],
        note: 'For $n = 2$, $4^3 = 64 < 96 < 4^4$ yields $3$ distinct points; for $n = 3$, $9^2 = 81 < 91 < 9^3$ yields $2$ distinct points strictly inside $x^2 + y^2 < 100$.',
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
        note: 'For $n \\in \\{4, 5, 6, 7\\}$, $k \\ge 2$ gives $n^4 \\ge 256 > 100$ while $k = 1$ satisfies $2n^2 \\le 98 < 100$. Since $n \\ge 8$ gives $2n^2 \\ge 128 > 100$, the total is $11$ points, Option (A).',
        tag: 'l2.23-ans',
        chips: [{ text: 'Option (A): 11 points', tone: 'green', tag: 'l2.23-ans' }],
      },
    ],
    takeaway:
      'When counting geometric points parametrized by $(n, n^k)$, separate the fixed bases $n = 0$ and $n = 1$ first so distinct exponents $k \\ge 1$ are not counted as distinct points.',
    pitfall:
      'Two traps sit side by side: forgetting that $n = 0$ and $n = 1$ collapse infinitely many $k \\ge 1$ onto just two distinct points $(0, 0)$ and $(1, 1)$, and misreading “strictly inside” as $x^2 + y^2 \\le 100$ (or forgetting $n = 0$ since the prompt says $n \\ge 0$, not $n \\ge 1$).',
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
    hint:
      'Read the domain carefully: $x$ is any real number, not only an integer. Determine the full continuous range of $f(x) = 3^{21 - x^2}$ on $\\mathbb{R}$ and check how many real solutions $x$ exist for each integer $m$ inside that range.',
    keyIdea:
      'Because $x$ ranges over all of $\\mathbb{R}$ rather than $\\mathbb{Z}$, $3^{21 - x^2}$ does not need $21 - x^2$ to be an integer: by the Intermediate Value Theorem, $f(x) = 3^{21 - x^2}$ attains every value in $(0, 3^{21}]$, so we count real preimages for every integer $1 \\le m \\le 3^{21}$.',
    steps: [
      {
        label: '1. Find the Exact Image of f(x) = 3^(21 − x²) over ℝ',
        math: [
          'x \\in \\mathbb{R} \\implies 21 - x^2 \\le 21 \\implies f(x) = 3^{21 - x^2} \\in (0, 3^{21}]',
        ],
        note: 'The continuous function $f(x) = 3^{21 - x^2}$ attains its unique maximum $3^{21}$ at $x = 0$ and decreases strictly to $0^+$ as $|x| \\to \\infty$, so its image is $(0, 3^{21}]$.',
        tag: 'l2.24-img',
        chips: [{ text: 'Image = (0, 3²¹]', tone: 'blue', tag: 'l2.24-img' }],
      },
      {
        label: '2. Count Real Preimages for Every Integer m ∈ {1, …, 3²¹}',
        math: [
          'm = 3^{21 - x^2} \\iff x^2 = 21 - \\log_3 m \\qquad (1 \\le m \\le 3^{21})',
          'm = 3^{21} \\implies x = 0 \\; (1\\text{ sol}); \\qquad 1 \\le m \\le 3^{21} - 1 \\implies x = \\pm\\sqrt{21 - \\log_3 m} \\; (2\\text{ sols each})',
        ],
        note: 'Because $x \\in \\mathbb{R}$ can be irrational, every positive integer $m \\le 3^{21}$ has preimages $x = \\pm\\sqrt{21 - \\log_3 m}$ (two for $m < 3^{21}$, and one at $x = 0$ for $m = 3^{21}$).',
        isKeyManipulation: true,
        tag: 'l2.24-pre',
        chips: [{ text: 'All integers 1 ≤ m ≤ 3²¹ hit', tone: 'violet', tag: 'l2.24-pre' }],
      },
      {
        label: '3. Sum Cardinality & Note Printed Exam-Choice Discrepancy',
        math: [
          '\\left|\\{x \\in \\mathbb{R} : 3^{21 - x^2} \\in \\mathbb{Z}\\}\\right| = 1 + 2(3^{21} - 1) = 2 \\cdot 3^{21} - 1 = 20{,}920{,}706{,}405',
        ],
        note: 'Under the verbatim wording with $x \\in \\mathbb{R}$ and $3^{21 - x^2} \\in \\mathbb{Z}$, the exact cardinality is $2 \\cdot 3^{21} - 1$, which is finite and far larger than $24$.\n\nHence none of options (A)-(D) matches verbatim. By contrast, a misprinted expression such as $2^{1 - x^2} \\in \\mathbb{Z}$ would give the $3$ solutions $\\{-1, 0, 1\\}$.',
        tag: 'l2.24-remark',
        chips: [{ text: 'Exact count = 2·3²¹ − 1 (finite)', tone: 'gold', tag: 'l2.24-remark' }],
      },
    ],
    takeaway:
      'When solving $a^{M - x^2} \\in \\mathbb{Z}$ over $x \\in \\mathbb{R}$, every integer $1 \\le m \\le a^M$ contributes preimages $x = \\pm\\sqrt{M - \\log_a m}$ ($2a^M - 1$ solutions in total), not only integer values of $M - x^2$.',
    pitfall:
      'Restricting $21 - x^2$ to nonnegative integers ($0, 1, \\dots, 21$) forgets that $x \\in \\mathbb{R}$ can be irrational: e.g. $x = \\pm\\sqrt{21 - \\log_3 2}$ still satisfies $3^{21 - x^2} = 2 \\in \\mathbb{Z}$, yielding $2 \\cdot 3^{21} - 1$ real solutions rather than $43$ (or $9$ if $x \\in \\mathbb{Z}$).',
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
    hint:
      'Split $\\{2, 3, \\dots, 9\\}$ into evens $\\{2, 4, 6, 8\\}$ and odds $\\{3, 5, 7, 9\\}$: any pair containing an odd number avoids $\\gcd = 2$. Which pairs inside $\\{2, 4, 6, 8\\}$ are still allowed, and how many valid matchings arise in each case?',
    keyIdea:
      'A pair can have $\\gcd = 2$ only if both entries are even. Splitting $\\{2, \\dots, 9\\}$ into evens $E = \\{2, 4, 6, 8\\}$ and odds $O = \\{3, 5, 7, 9\\}$ isolates the forbidden edges inside $E$, where $\\{4, 8\\}$ is the sole legal even-even pair.',
    steps: [
      {
        label: '1. Split S into Evens E and Odds O and Inspect Even-Even Pairs',
        math: [
          'E = \\{2, 4, 6, 8\\}, \\qquad O = \\{3, 5, 7, 9\\}',
          '\\gcd(4, 8) = 4 \\ne 2; \\qquad \\text{all other 5 pairs in } E \\text{ have } \\gcd = 2',
        ],
        note: 'Any pair containing at least one odd integer has an odd $\\gcd$ (never $2$). Inside $E$, only $\\{4, 8\\}$ avoids $\\gcd = 2$, so a valid partition uses either $0$ or $1$ even-even pair.',
        isKeyManipulation: true,
        tag: 'l2.25-split',
        chips: [{ text: 'Only {4, 8} survives inside E', tone: 'blue', tag: 'l2.25-split' }],
      },
      {
        label: '2. Count Case 1 (0 Even-Even Pairs) and Case 2 (1 Even-Even Pair)',
        math: [
          '\\text{Case 1 (bijection } E \\leftrightarrow O\\text{): } 4! = 24',
          '\\text{Case 2 (use } \\{4, 8\\}\\text{): } 4 \\times 3 \\times 1 = 12',
        ],
        note: 'In Case 1, each of the $4$ evens matches a distinct odd ($4! = 24$ ways). In Case 2, after fixing $\\{4, 8\\}$, the remaining evens $\\{2, 6\\}$ pair with two distinct odds ($4 \\times 3 = 12$ ways), and the last two odds pair uniquely.',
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
        note: 'Because the two cases are disjoint and exhaust all permissible pairings of $E$, adding $24 + 12$ gives the exact total of $36$ valid partitions.',
        tag: 'l2.25-ans',
        chips: [{ text: 'Answer: 36 ways', tone: 'green', tag: 'l2.25-ans' }],
      },
    ],
    takeaway:
      'For forbidden-gcd pairing problems, partition the set by parity first: odd-containing pairs automatically avoid even gcds, reducing the count to the surviving pairs inside the even subset.',
    pitfall:
      'Forbidding all even-even pairs drops the valid pair $\\{4, 8\\}$ (since $\\gcd(4, 8) = 4 \\neq 2$) and undercounts the answer as $4! = 24$ instead of $36$; conversely, forgetting that the four pairs are unordered can overcount by $4!$ or by $2$ when pairing the last two odds.',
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
    hint:
      'Rather than adding $120$ numbers directly, sum each decimal place separately: by symmetry among the five nonzero digits $\\{1, 2, 3, 4, 5\\}$, count how many times each digit occupies the units, tens, hundreds, and thousands places.',
    keyIdea:
      'Instead of listing $120$ four-digit numbers, sum column by column: because $0$ is not in the digit set, symmetry among $\\{1, 2, 3, 4, 5\\}$ ensures each digit appears the same number of times ($120/5 = 24$) in every decimal position.',
    steps: [
      {
        label: '1. Count All 4-Digit Permutations and Per-Column Frequency',
        math: [
          'P(5, 4) = 5 \\times 4 \\times 3 \\times 2 = 120',
          '\\text{Frequency of each digit } d \\in \\{1, 2, 3, 4, 5\\} \\text{ in each place} = \\frac{120}{5} = 24',
        ],
        note: 'There are $P(5, 4) = 120$ valid numbers. By symmetry among the five nonzero digits, each digit occupies each of the four places $10^3, 10^2, 10^1, 10^0$ equally often, namely $120/5 = 24$ times.',
        isKeyManipulation: true,
        tag: 'l2.26-freq',
        chips: [{ text: '24 times per digit per place', tone: 'blue', tag: 'l2.26-freq' }],
      },
      {
        label: '2. Compute the Digit Sum in Any Fixed Decimal Column',
        math: ['24(1 + 2 + 3 + 4 + 5) = 24 \\times 15 = 360'],
        note: 'Because each of the five digits appears $24$ times in any fixed column, the sum of the digits in each of the four decimal columns equals $24(1 + 2 + 3 + 4 + 5) = 360$.',
        tag: 'l2.26-col',
        chips: [{ text: 'Column digit sum = 360', tone: 'violet', tag: 'l2.26-col' }],
      },
      {
        label: '3. Multiply by the Repunit 1111 to Obtain the Total Sum',
        math: ['360 \\times (1000 + 100 + 10 + 1) = 360 \\times 1111 = 399{,}960'],
        note: 'Weighting each column sum $360$ by its place value $10^3, 10^2, 10^1, 10^0$ factors out $360$ and gives $360 \\times 1111 = 399{,}960$.',
        tag: 'l2.26-ans',
        chips: [{ text: 'Total = 399,960', tone: 'green', tag: 'l2.26-ans' }],
      },
    ],
    takeaway:
      'For $k$-digit permutations of $n$ nonzero digits without repetition, each digit appears $P(n, k)/n$ times per column, giving total sum $\\frac{P(n, k)}{n}(\\sum d_i) \\cdot \\frac{10^k - 1}{9}$.',
    pitfall:
      'Dividing $P(5, 4) = 120$ by the number of places $4$ instead of the number of digits $5$ gives a false per-column frequency of $30$ instead of $24$; also note that this symmetry formula would break if $0$ belonged to the digit set because $0$ cannot occupy the leading place.',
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
    hint:
      'Pad every nonnegative integer below $10^8$ with leading zeros into an $8$-digit tuple $(d_7, \\dots, d_0)$. Because the target digit sum is $7 \\le 9$, no upper-bound constraint $d_i \\le 9$ can be violated, letting Stars and Bars count directly.',
    keyIdea:
      'Pad every integer in $[0, 10^8 - 1]$ with leading zeros to an $8$-digit string $d_7 \\dots d_0$. Because the target sum $7$ is at most $9$, no single digit can exceed $9$, so the count reduces directly to unrestricted Stars and Bars on $d_0 + \\dots + d_7 = 7$.',
    steps: [
      {
        label: '1. Encode Every Integer in [0, 10⁸ − 1] as an 8-Digit String',
        math: ['d_0 + d_1 + d_2 + d_3 + d_4 + d_5 + d_6 + d_7 = 7, \\qquad d_i \\in \\mathbb{Z}_{\\ge 0}'],
        note: 'Allowing leading zeros puts integers $0 \\le n < 10^8$ in one-to-one correspondence with $8$-tuples $(d_7, \\dots, d_0) \\in \\{0, \\dots, 9\\}^8$ having the same digit sum.',
        isKeyManipulation: true,
        tag: 'l2.27-pad',
        chips: [{ text: 'Pad to 8 digits d₇…d₀', tone: 'blue', tag: 'l2.27-pad' }],
      },
      {
        label: '2. Verify Automatic Upper-Bound and Positivity Simplifications',
        math: ['0 \\le d_i \\le \\sum d_j = 7 \\le 9, \\qquad n = 0 \\text{ has digit sum } 0 \\ne 7'],
        note: 'Because $7 \\le 9$, no nonnegative solution violates $d_i \\le 9$ (so no inclusion-exclusion is needed), and $n = 0$ has digit sum $0 \\ne 7$, so every solution represents a positive natural number $< 10^8$.',
        tag: 'l2.27-auto',
        chips: [{ text: '7 ≤ 9 ⇒ zero upper-bound clash', tone: 'gold', tag: 'l2.27-auto' }],
      },
      {
        label: '3. Evaluate Unrestricted Stars and Bars',
        math: [
          '\\binom{7 + 8 - 1}{8 - 1} = \\binom{14}{7} = \\frac{14 \\cdot 13 \\cdot 12 \\cdot 11 \\cdot 10 \\cdot 9 \\cdot 8}{7!} = 3432',
        ],
        note: 'The number of nonnegative integer solutions to $d_0 + \\dots + d_7 = 7$ is $\\binom{7 + 8 - 1}{7} = \\binom{14}{7} = 3432$, giving the exact count of natural numbers $< 10^8$ with digit sum $7$.',
        tag: 'l2.27-ans',
        chips: [{ text: 'C(14, 7) = 3432', tone: 'green', tag: 'l2.27-ans' }],
      },
    ],
    takeaway:
      'When counting integers below $10^k$ with digit sum $S \\le 9$, leading-zero padding converts the problem directly to unrestricted Stars and Bars $\\binom{S + k - 1}{k - 1}$.',
    pitfall:
      'Unrestricted Stars and Bars works cleanly here only because the target digit sum $7$ satisfies $7 \\le 9$; if the digit sum were $10$ or larger, solutions with some $d_i \\ge 10$ would have to be subtracted via Inclusion-Exclusion, and if $10^8$ itself were included ($\\le 10^8$), its digit sum is $1 \\neq 7$.',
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
    hint:
      'Write the number in row $i$ and column $j$ ($1 \\le i, j \\le 8$) explicitly as $a_{ij} = 8(i - 1) + j$. Sum $a_{i,\\sigma(i)}$ over any permutation $\\sigma$ of $\\{1, \\dots, 8\\}$ by splitting the $i$-sum and the $\\sigma(i)$-sum.',
    keyIdea:
      'Writing the entry in row $i$, column $j$ in linear coordinates as $a_{ij} = 8(i - 1) + j$ separates the row and column contributions. Summing over any permutation $(i, \\sigma(i))$ adds every row index once and every column index once, making the total independent of $\\sigma$.',
    steps: [
      {
        label: '1. Parametrize Cell (i, j) Linearly in Row and Column Indices',
        math: ['a_{ij} = 8(i - 1) + j \\qquad (1 \\le i, j \\le 8)'],
        note: 'Selecting one entry from each row and each column means choosing cells $(i, \\sigma(i))$ for some bijection $\\sigma : \\{1, \\dots, 8\\} \\to \\{1, \\dots, 8\\}$.',
        isKeyManipulation: true,
        tag: 'l2.28-param',
        chips: [{ text: 'aᵢⱼ = 8(i − 1) + j', tone: 'blue', tag: 'l2.28-param' }],
      },
      {
        label: '2. Split the Rook Sum into Row-Part + Column-Part',
        math: [
          '\\sum_{i=1}^{8} a_{i, \\sigma(i)} = \\sum_{i=1}^{8} \\bigl(8(i - 1) + \\sigma(i)\\bigr) = 8\\sum_{i=1}^{8} (i - 1) + \\sum_{i=1}^{8} \\sigma(i)',
        ],
        note: 'Because $\\sigma$ permutes $\\{1, \\dots, 8\\}$, the column sum $\\sum_{i=1}^{8} \\sigma(i)$ equals $1 + 2 + \\dots + 8$ regardless of which permutation $\\sigma$ was chosen.',
        isKeyManipulation: true,
        tag: 'l2.28-split',
        chips: [{ text: 'Row part + col part decouple', tone: 'violet', tag: 'l2.28-split' }],
      },
      {
        label: '3. Evaluate Both Sums to Confirm Invariant Value 260',
        math: [
          '8(0 + 1 + \\dots + 7) + (1 + 2 + \\dots + 8) = 8 \\cdot \\frac{7 \\cdot 8}{2} + \\frac{8 \\cdot 9}{2} = 224 + 36 = 260',
        ],
        note: 'Evaluating both arithmetic progressions yields $224 + 36 = 260$, proving that every rook placement has the exact same sum $260$ independently of $\\sigma$.',
        tag: 'l2.28-ans',
        chips: [{ text: 'Invariant sum = 260', tone: 'green', tag: 'l2.28-ans' }],
      },
    ],
    takeaway:
      'Whenever an $n \\times n$ grid has additive entries $a_{ij} = f(i) + g(j)$ (such as $n(i - 1) + j$), every rook placement sums to the invariant $\\sum f(i) + \\sum g(j) = \\frac{n(n^2 + 1)}{2}$.',
    pitfall:
      'Writing $a_{ij} = 8i + j$ instead of $8(i - 1) + j$ shifts every row up by $8$ and yields $324$ instead of $260$; check $(i, j) = (1, 1) \\mapsto 1$ and $(8, 8) \\mapsto 64$ before summing, and note that this invariance fails if rows alternate direction (snake numbering), where $a_{ij}$ is no longer $f(i) + g(j)$.',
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
    hint:
      'Row $r$ finishes at the triangular number $T_r = r(r + 1)/2$. Estimate $r$ from $\\sqrt{2 \\cdot 20096} \\approx 200$, find the unique $r$ with $T_{r-1} < 20096 \\le T_r$, and compute the column as $20096 - T_{r-1}$.',
    keyIdea:
      'Since row $r$ ends at the $r$-th triangular number $T_r = r(r + 1)/2$, we locate $20096$ by approximating $r \\approx \\sqrt{2 \\cdot 20096} \\approx 200$ and bracketing $T_{r-1} < 20096 \\le T_r$.',
    steps: [
      {
        label: '1. Express Row Membership via Consecutive Triangular Numbers',
        math: ['T_r = \\frac{r(r + 1)}{2}, \\qquad T_{r-1} < 20096 \\le T_r'],
        note: 'Because row $k$ contains $k$ integers, the first $r$ rows together contain $1 + 2 + \\dots + r = T_r$ numbers, so $N = 20096$ lies in row $r$ if and only if $T_{r-1} < N \\le T_r$.',
        tag: 'l2.29-tri',
        chips: [{ text: 'Row r ends at Tᵣ = r(r+1)/2', tone: 'blue', tag: 'l2.29-tri' }],
      },
      {
        label: '2. Bracket 20096 Around r ≈ √(2 · 20096) ≈ 200',
        math: [
          'T_{199} = \\frac{199 \\cdot 200}{2} = 19900, \\qquad T_{200} = \\frac{200 \\cdot 201}{2} = 20100',
          '19900 < 20096 \\le 20100 \\implies r = 200',
        ],
        note: 'Checking $r = 200$ gives $T_{199} = 19900$ and $T_{200} = 20100$. Because $19900 < 20096 \\le 20100$, the entry $20096$ belongs to row $200$.',
        isKeyManipulation: true,
        tag: 'l2.29-row',
        chips: [{ text: 'Row = 200', tone: 'violet', tag: 'l2.29-row' }],
      },
      {
        label: '3. Subtract T₁₉₉ to Read Off the Column Position',
        math: ['\\text{Column} = 20096 - T_{199} = 20096 - 19900 = 196'],
        note: 'Subtracting the $T_{199} = 19900$ numbers placed in rows $1$ through $199$ leaves $20096 - 19900 = 196$, placing $20096$ in row $200$, column $196$.',
        tag: 'l2.29-col',
        chips: [{ text: 'Row 200, Column 196', tone: 'green', tag: 'l2.29-col' }],
      },
    ],
    takeaway:
      'To locate $N$ in a triangular array, estimate $r \\approx \\sqrt{2N}$ to bracket $T_{r-1} < N \\le T_r$, and read the column directly as $N - T_{r-1}$.',
    pitfall:
      'Watch off-by-one boundaries when $N = T_r$ exactly: $T_{r-1} < N \\le T_r$ places $T_r$ in row $r$, column $r$ (not row $r + 1$, column $0$), and subtracting $T_r$ instead of $T_{r-1}$ gives a negative offset instead of the 1-indexed column $N - T_{r-1}$.',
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
    hint:
      'Rewrite $a^2 + b^2 = k(ab - 1)$ as $f(t) = t^2 - kyt + (y^2 + k) = 0$ for a minimal positive solution $(x, y)$ with $x \\ge y \\ge 1$ and $ab > 1$. Rule out $k \\le 2$ first, then check the signs of $f(0)$ and $f(y)$ to force $y = 1$.',
    keyIdea:
      'Rewriting $a^2 + b^2 = k(ab - 1)$ as $x^2 - kyx + (y^2 + k) = 0$ invites Vieta jumping, with the twist that $ab > 1$ excludes $(1, 1)$ and forces $x\' > 0$.\n\nRuling out $k = 1, 2$ first lets us evaluate $f(t)$ at $t = 0$ and $t = y$: any minimal solution with $y \\ge 2$ descends to $1 \\le x\' < y$, forcing $y = 1$.',
    steps: [
      {
        label: '1. Rule Out k = 1, 2 and Pick Minimal-(x + y) Pair',
        math: [
          'k = 1 \\implies a^2 + b^2 = ab - 1 \\iff (a - b)^2 + a^2 + b^2 + 2 = 0 \\; (\\bot)',
          'k = 2 \\implies a^2 + b^2 = 2ab - 2 \\iff (a - b)^2 = -2 \\; (\\bot)',
        ],
        note: 'Set $k = (a^2 + b^2)/(ab - 1) \\in \\mathbb{Z}_{>0}$, so $k \\ge 3$. Among all positive pairs $(x, y)$ with $xy > 1$ and $x^2 + y^2 = k(xy - 1)$, choose one minimizing $x + y$ with $x \\ge y \\ge 1$.',
        tag: 'l3.1-k3',
        chips: [{ text: 'k ≥ 3 forced immediately', tone: 'blue', tag: 'l3.1-k3' }],
      },
      {
        label: '2. Suppose y ≥ 2 and Form the Vieta Quadratic f(t)',
        math: [
          'f(t) = t^2 - (ky)t + (y^2 + k) = (t - x)(t - x\')',
          'x\' = ky - x = \\frac{y^2 + k}{x} \\in \\mathbb{Z}',
        ],
        note: 'Fix $y \\ge 2$ and view $x$ as a root of the monic quadratic $f(t) = 0$. Vieta’s formulas show that the second root $x\' = ky - x$ is an integer satisfying $xx\' = y^2 + k$.',
        tag: 'l3.1-vieta',
        chips: [{ text: 'f(t) = t² − kyt + (y² + k)', tone: 'violet', tag: 'l3.1-vieta' }],
      },
      {
        label: '3. Sign-Check f(0) > 0 > f(y) to Trap 1 ≤ x′ < y',
        math: [
          'xx\' = f(0) = y^2 + k > 0 \\implies x\' \\in \\mathbb{Z}_{>0}',
          '(y - x)(y - x\') = f(y) = 2y^2 - k(y^2 - 1) \\le 3 - y^2 \\le -1 < 0',
        ],
        note: 'Because $f(y) < 0$ and $x \\ge y$, we have $y - x < 0$, which forces $y - x\' > 0$ and hence $1 \\le x\' < y$. Then $x\'y \\ge 2 > 1$ and $x\' + y < x + y$, contradicting minimality.',
        isKeyManipulation: true,
        tag: 'l3.1-sign',
        chips: [{ text: 'f(0) > 0 > f(y) ⇒ 1 ≤ x′ < y', tone: 'red', tag: 'l3.1-sign' }],
      },
      {
        label: '4. Force y = 1 at the Minimum and Solve (x − 1) | 2',
        math: [
          'y = 1,\\; x > 1 \\implies k = \\frac{x^2 + 1}{x - 1} = x + 1 + \\frac{2}{x - 1} \\in \\mathbb{Z} \\implies (x - 1) \\mid 2',
          'x \\in \\{2, 3\\} \\implies k = \\frac{2^2 + 1}{2 - 1} = 5 \\quad \\text{and} \\quad k = \\frac{3^2 + 1}{3 - 1} = 5',
        ],
        note: 'Since $y \\ge 2$ is impossible at the minimum, we must have $y = 1$ and $x > 1$. Divisibility $(x - 1) \\mid 2$ gives $x \\in \\{2, 3\\}$, and both values yield $k = 5$.',
        isKeyManipulation: true,
        tag: 'l3.1-y1',
        chips: [{ text: 'y = 1 ⇒ x ∈ {2, 3} ⇒ k = 5', tone: 'green', tag: 'l3.1-y1' }],
      },
    ],
    takeaway:
      'Evaluating the Vieta quadratic $f(t)$ at $t = 0$ and $t = y$ is often cleaner than bounding $x\' = C(y)/x$ directly: $f(0) > 0 > f(y)$ simultaneously proves $x\' \\in \\mathbb{Z}_{>0}$, $x\' < y < x$, and rules out $x = y$.',
    pitfall:
      'First, you cannot enlarge the domain to $y = 0$ here because $ab - 1 = -1$ flips the sign of $k$ to $-a^2$. As a result, the Vieta descent must stop at $y = 1$ rather than $y = 0$.\n\nSecond, rule out $k = 1, 2$ before evaluating $f(y) \\le 3 - y^2 < 0$, and explicitly check $x\'y > 1$ at the descended pair so the forbidden point $(1, 1)$ is never admitted.',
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
    hint:
      'Expand $x^2 + (x + 1)^2 = z^2$ to $2x^2 + 2x + 1 = z^2$, multiply by $2$, and complete the square in $x$ to obtain the negative Pell equation $(2x + 1)^2 - 2z^2 = -1$. Apply Theorem 11.15 using odd powers of $1 + \\sqrt{2}$.',
    keyIdea:
      'Expanding $x^2 + (x + 1)^2 = z^2$ gives $2x^2 + 2x + 1 = z^2$, which is quadratic in $x$ and $z$. Multiplying by $2$ completes the square into the negative Pell equation $(2x + 1)^2 - 2z^2 = -1$, whose complete positive solution set is given by the odd powers of $1 + \\sqrt{2}$ in Theorem 11.15.',
    steps: [
      {
        label: '1. Complete the Square into Negative Pell u² − 2z² = −1',
        math: [
          'x^2 + (x + 1)^2 = z^2 \\iff 4x^2 + 4x + 2 = 2z^2 \\iff (2x + 1)^2 - 2z^2 = -1',
        ],
        note: 'Every triple $(x, x + 1, z)$ is automatically primitive because $\\gcd(x, x + 1) = 1$. Setting $u = 2x + 1$, every positive solution to $u^2 - 2z^2 = -1$ has $u$ odd; excluding $(1, 1)$ ($x = 0$) gives $x = (u - 1)/2 \\ge 1$.',
        isKeyManipulation: true,
        tag: 'l3.2-pell',
        chips: [{ text: '(2x + 1)² − 2z² = −1', tone: 'blue', tag: 'l3.2-pell' }],
      },
      {
        label: '2. Generate All Positive Solutions via Odd Powers of 1 + √2',
        math: ['u_n + z_n\\sqrt{2} = (1 + \\sqrt{2})^{2n+1} \\qquad (n = 0, 1, 2, \\dots)'],
        note: 'Since $(u_0, z_0) = (1, 1)$ is the minimal positive solution of $u^2 - 2z^2 = -1$, Theorem 11.15(b) shows that the odd powers $(1 + \\sqrt{2})^{2n+1}$ exhaust all positive solutions, yielding $x_n = (u_n - 1)/2 \\ge 1$ for every $n \\ge 1$.',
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
        note: 'Multiplying each term by $(1 + \\sqrt{2})^2 = 3 + 2\\sqrt{2}$ (trace $6$, norm $1$) gives the recurrence $t^2 - 6t + 1 = 0$. Iterating from $(1, 1)$ and $(7, 5)$ generates infinitely many triples.',
        tag: 'l3.2-triples',
        chips: [{ text: 'Trace 6: (3,4,5), (20,21,29), …', tone: 'green', tag: 'l3.2-triples' }],
      },
    ],
    takeaway:
      'Consecutive-leg Pythagorean triples $x^2 + (x + 1)^2 = z^2$ correspond bijectively to the odd powers $(1 + \\sqrt{2})^{2n+1}$ ($n \\ge 1$) solving the negative Pell equation $u^2 - 2z^2 = -1$.',
    pitfall:
      'Watch the starting index: $(u_0, z_0) = (1, 1)$ solves $u^2 - 2z^2 = -1$ yet yields the degenerate triple $(0, 1, 1)$ with $x = 0$, so positive triples begin at $n = 1$, where $(7, 5)$ gives $(3, 4, 5)$.\n\nIn the recurrence, multiply by $(1 + \\sqrt{2})^2 = 3 + 2\\sqrt{2}$ rather than $1 + \\sqrt{2}$, which would jump onto the $+1$ branch $u^2 - 2z^2 = +1$. Finally, note that $u_n^2 = 2z_n^2 - 1$ makes $u_n$ odd, ensuring $x_n = (u_n - 1)/2$ is an integer.',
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
    hint:
      'Divide out $\\gcd(x, y)$ so $\\gcd(x, y) = 1$, check $w^2 = x^2 + z^2$ modulo $4$ to determine which of $x, y$ is even, then add and subtract $w^2 - x^2 = z^2$ and $z^2 - x^2 = y^2$ to set up a primitive triple leading back to WE 11.20.',
    keyIdea:
      'Rewriting the system as $w^2 + y^2 = 2z^2$ and $w^2 - y^2 = 2x^2$ mirrors Worked Example 11.20. Dividing out $\\gcd(x, y)$ forces $x = 2m$ to be even while $y, z,$ and $w$ are odd.\n\nSetting $a = (w + y)/2$ and $b = (w - y)/2$ then builds a primitive triple $(a, b, z)$ with $ab = 2m^2$, which reduces straight to $p^2 + q^2$ and $p^2 - q^2$ both being squares.',
    steps: [
      {
        label: '1. Strip gcd(x, y) and Lock Parity: x = 2m Even, y, z, w Odd',
        math: [
          '\\gcd(x, y) = 1 \\implies \\text{one of } x, y \\text{ even, } z \\text{ odd}',
          'x \\text{ odd} \\implies w^2 = x^2 + z^2 \\equiv 2 \\pmod{4} \\; (\\bot) \\implies x = 2m,\\; y, z, w \\text{ odd}',
        ],
        note: 'Dividing all four variables by $d = \\gcd(x, y)$ gives $\\gcd(x, y) = 1$, and checking modulo $4$ forces $x = 2m$ even. Any common prime divisor of $w$ and $y$ is odd and divides $w^2 \\pm y^2 \\in \\{2z^2, 2x^2\\}$, so $\\gcd(w, y) = 1$.',
        tag: 'l3.3-parity',
        chips: [{ text: 'x = 2m even; gcd(w, y) = 1', tone: 'blue', tag: 'l3.3-parity' }],
      },
      {
        label: '2. Introduce Midpoint Variables a = (w + y)/2 and b = (w − y)/2',
        math: [
          'a = \\frac{w + y}{2},\\; b = \\frac{w - y}{2} \\in \\mathbb{Z}_{>0}, \\qquad \\gcd(a, b) = 1',
          'a^2 + b^2 = \\frac{w^2 + y^2}{2} = z^2, \\qquad ab = \\frac{w^2 - y^2}{4} = \\frac{2x^2}{4} = 2m^2',
        ],
        note: 'Since $\\gcd(a, b)$ divides $a + b = w$ and $a - b = y$, we have $\\gcd(a, b) = 1$. Applying Lemma 11.6 to $ab = 2m^2$ forces one of $a, b$ to be $e = 2v^2$ and the other to be $o = u^2$.',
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
        note: 'Theorem 11.7 parametrizes the primitive triple $(2v^2, u^2, z)$, and Lemma 11.6 applied to $st = v^2$ yields coprime opposite-parity integers $p > q \\ge 1$ with $s = p^2$ and $t = q^2$.',
        isKeyManipulation: true,
        tag: 'l3.3-p4q4',
        chips: [{ text: 'u² = (p² + q²)(p² − q²)', tone: 'gold', tag: 'l3.3-p4q4' }],
      },
      {
        label: '4. Collapse Directly into Worked Example 11.20 for Contradiction',
        math: [
          '\\gcd(p^2 + q^2, p^2 - q^2) = 1 \\implies p^2 + q^2 = z_1^2 \\;\\text{ and }\\; p^2 - q^2 = w_1^2',
        ],
        note: 'Since $p, q$ are coprime of opposite parity, $p^2 \\pm q^2$ are odd and coprime, so Lemma 11.6 makes both squares. By Worked Example 11.20, $p^2 + q^2 = z_1^2$ and $p^2 - q^2 = w_1^2$ admit no positive solutions, giving a contradiction.',
        tag: 'l3.3-contra',
        chips: [{ text: 'Contradicts WE 11.20 (both p² ± q² squares)', tone: 'red', tag: 'l3.3-contra' }],
      },
    ],
    takeaway:
      'One descent step links the nested Pythagorean system ($x^2 + y^2 = z^2, x^2 + z^2 = w^2$) directly to Worked Example 11.20 ($p^2 + q^2 = z_1^2, p^2 - q^2 = w_1^2$), showing both systems are equivalent faces of Fermat’s congruent-number obstruction.',
    pitfall:
      'Do not leave $x$ and $y$ symmetric after assuming $\\gcd(x, y) = 1$: $x$ appears in both equations, so you must explicitly use $w^2 = x^2 + z^2$ modulo $4$ to force $x$ even and $y$ odd; otherwise $w^2 - y^2 = 2x^2$ would not yield $ab = 2m^2$ with $\\gcd(a, b) = 1$.',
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
    hint:
      'Assume $2d - 1 = x^2$, $5d - 1 = y^2$, and $13d - 1 = z^2$ all hold. Use the first equation modulo $4$ to fix the parity of $d$ (and hence of $y$ and $z$), then subtract $5d - 1$ from $13d - 1$ and divide by $4$ to inspect modulo $4$.',
    keyIdea:
      'Assuming all three products with $d$ are squares gives $2d - 1 = x^2$, $5d - 1 = y^2$, and $13d - 1 = z^2$. The first equation modulo $4$ forces $d$ to be odd, which makes both $y$ and $z$ even.\n\nBecause the coefficients $13$ and $5$ differ by $8$, subtracting $(13d - 1) - (5d - 1) = 8d$ and dividing by $4$ exposes the impossible difference of squares $v^2 - u^2 = 2d \\equiv 2 \\pmod{4}$.',
    steps: [
      {
        label: '1. Assume All Three Pairs with d Produce Perfect Squares',
        math: ['2d - 1 = x^2, \\qquad 5d - 1 = y^2, \\qquad 13d - 1 = z^2 \\qquad (x, y, z \\in \\mathbb{Z}_{>0})'],
        note: 'Suppose for contradiction that every pair from $\\{2, 5, 13, d\\}$ makes $ab - 1$ a square (note that $2 \\cdot 5 - 1 = 3^2$, $2 \\cdot 13 - 1 = 5^2$, and $5 \\cdot 13 - 1 = 8^2$ already hold).',
        tag: 'l3.4-setup',
        chips: [{ text: '2d−1, 5d−1, 13d−1 all squares', tone: 'blue', tag: 'l3.4-setup' }],
      },
      {
        label: '2. Force d Odd Modulo 4 from 2d − 1 = x²',
        math: [
          '2d - 1 \\text{ odd} \\implies x \\text{ odd} \\implies x^2 \\equiv 1 \\pmod{4}',
          '2d = x^2 + 1 \\equiv 2 \\pmod{4} \\implies d \\text{ is odd}',
        ],
        note: 'Because $d$ is odd, both $5d - 1$ and $13d - 1$ are even, so $y = 2u$ and $z = 2v$ for some positive integers $u, v$.',
        isKeyManipulation: true,
        tag: 'l3.4-odd',
        chips: [{ text: 'd odd ⇒ y = 2u, z = 2v even', tone: 'violet', tag: 'l3.4-odd' }],
      },
      {
        label: '3. Subtract 5d − 1 from 13d − 1 and Divide by 4',
        math: [
          '4v^2 - 4u^2 = (13d - 1) - (5d - 1) = 8d \\implies v^2 - u^2 = 2d',
          'd \\text{ odd} \\implies 2d \\equiv 2 \\pmod{4} \\implies \\text{contradiction by Theorem 11.1(a)}',
        ],
        note: 'By Theorem 11.1(a), no integers $v, u$ satisfy $v^2 - u^2 = 2d \\equiv 2 \\pmod{4}$. Therefore at least one pair $\\{a, b\\} \\subset \\{2, 5, 13, d\\}$ fails to make $ab - 1$ a perfect square.',
        isKeyManipulation: true,
        tag: 'l3.4-contra',
        chips: [{ text: 'v² − u² = 2d ≡ 2 (mod 4) ⇒ ⊥', tone: 'red', tag: 'l3.4-contra' }],
      },
    ],
    takeaway:
      'In a system of linear-in-$d$ square conditions $ad - 1 = k^2$, look for two coefficients whose difference is $8$ ($13 - 5 = 8$): once parity makes both roots even, dividing their difference by $4$ exposes $v^2 - u^2 = 2d \\equiv 2 \\pmod{4}$.',
    pitfall:
      'Trying to eliminate $d$ from $2d - 1 = x^2$ and $5d - 1 = y^2$ leads to the generalized Pell equation $2y^2 - 5x^2 = 3$, which actually has infinitely many integer solutions and produces no contradiction by itself; the winning move is pairing $5d - 1$ with $13d - 1$ after using $2d - 1 = x^2$ solely to force $d$ odd.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
];
