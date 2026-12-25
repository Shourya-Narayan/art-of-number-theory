import type { ProofItemData } from './types';

/**
 * Chapter 8: Complete Problem Bank (16/16 items, zero stubs):
 * - Level 1: 5 problems (l1.1–l1.5)
 * - Level 2 (ISI/CMI PYQs & Contests): 6 problems (l2.1–l2.6, with 4 official ISI/CMI PYQs)
 * - Level 3 (Olympiad): 5 problems (l3.1–l3.5)
 */
export const CH08_PROBLEM_ITEMS: ProofItemData[] = [
  // =========================================================================
  // LEVEL 1: WARM-UP DRILLS (5)
  // =========================================================================
  {
    id: 'l1.1',
    chapter: 8,
    badge: 'L1.1',
    title: 'Legendre in Composite Bases',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    page: 305,
    statement:
      'Compute $v_2(100!)$, $v_3(100!)$, and $v_5(100!)$. Hence determine the exact number of trailing zeros of $100!$ in base $10$ and in base $12$.',
    hint:
      'Compute $v_2(100!)$, $v_3(100!)$, and $v_5(100!)$ using Theorem 8.5. Then factor each base ($10 = 2 \\cdot 5$ and $12 = 2^2 \\cdot 3$) and find which prime-power requirement runs out first.',
    keyIdea:
      'Apply Legendre’s floor formula (Thm 8.5) at $p = 2, 3, 5$ (cross-checking with base-$p$ digits), then take $\\min_{p \\mid b} \\lfloor v_p(100!) / v_p(b) \\rfloor$ for bases $b = 10$ and $b = 12$.',
    steps: [
      {
        label: '1. Evaluate v₂(100!), v₃(100!), and v₅(100!) via Legendre',
        math: [
          'v_2(100!) = 50 + 25 + 12 + 6 + 3 + 1 = 97',
          'v_3(100!) = 33 + 11 + 3 + 1 = 48, \\qquad v_5(100!) = 20 + 4 = 24',
        ],
        note: 'Cross-checking with Legendre’s base-$p$ digit-sum formula confirms all three values: $100 = (1100100)_2$ gives $100 - 3 = 97$, $100 = (10201)_3$ gives $(100 - 4)/2 = 48$, and $100 = (400)_5$ gives $(100 - 4)/4 = 24$.',
        isKeyManipulation: true,
        tag: 'leg-100',
        chips: [{ text: '$v_2=97,\\; v_3=48,\\; v_5=24$', tone: 'blue', tag: 'leg-100' }],
      },
      {
        label: '2. Compute trailing zeros in base 10 = 2¹ · 5¹',
        math: ['10^k \\mid 100! \\iff k \\le v_2(100!) \\text{ and } k \\le v_5(100!) \\implies \\max k = \\min\\bigl(v_2(100!),\\; v_5(100!)\\bigr) = \\min(97, 24) = 24'],
        note: 'Each trailing zero in base $10 = 2 \\cdot 5$ requires one pair $(2, 5)$; since $100!$ has $97$ factors of $2$ but only $24$ factors of $5$, the rarer prime $5$ is the sole bottleneck, locking in $24$ trailing zeros.',
        tag: 'base-10',
        chips: [{ text: 'Base 10: $24$ trailing zeros', tone: 'green', tag: 'base-10' }],
      },
      {
        label: '3. Compute trailing zeros in base 12 = 2² · 3¹ (check both primes)',
        math: ['12^k \\mid 100! \\iff 2k \\le 97 \\text{ and } k \\le 48 \\implies \\max k = \\min\\!\\left(\\left\\lfloor \\frac{97}{2} \\right\\rfloor,\\; 48\\right) = \\min(48, 48) = 48'],
        note: 'In base $12$, both $2^2$ ($\\lfloor 97/2 \\rfloor = 48$) and $3$ ($48$) give the exact same cap of $48$ trailing zeros.',
        isKeyManipulation: true,
        tag: 'base-12',
        chips: [{ text: 'Base 12: $\\min(48, 48) = 48$ zeros', tone: 'gold', tag: 'base-12' }],
      },
    ],
    takeaway:
      'Trailing zeros of $n!$ in composite base $b = \\prod p_i^{e_i}$ equal $\\min_i \\lfloor v_{p_i}(n!)/e_i \\rfloor$; check the small prime power ($2^2$ in base $12$) alongside the largest prime factor ($3$).',
    pitfall:
      'Plugging a composite base $b$ directly into Legendre’s floor sum undercounts severely: for base $10$, $\\lfloor 100/10 \\rfloor + \\lfloor 100/100 \\rfloor = 11$ misses more than half of the $24$ trailing zeros because factors of $2$ and $5$ arrive from different integers.\n\nCheck every $\\lfloor v_{p_i}(n!)/e_i \\rfloor$ rather than assuming the largest prime factor of $b$ is the bottleneck, since high powers like $2^3$ in base $24$ often run out first.',
    relations: [
      { kind: 'requires', target: '8/thm-8.5' },
      { kind: 'motivates', target: '8/l2.1' },
    ],
  },
  {
    id: 'l1.2',
    chapter: 8,
    badge: 'L1.2',
    title: 'Factorial 2-adic Bound',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 306,
    statement:
      'Prove that $2^n \\nmid n!$ for every positive integer $n$. Moreover, determine all positive integers $n$ for which $2^{n-1} \\mid n!$.',
    hint:
      'Express $v_2(n!)$ in terms of the binary digit sum $S_2(n)$ using Legendre’s second form in Theorem 8.5. What lower bound does $S_2(n)$ obey for $n \\ge 1$, and which integers achieve $S_2(n) = 1$?',
    keyIdea:
      'Legendre’s digit-sum formula (Thm 8.5) at $p = 2$ simplifies to $v_2(n!) = n - S_2(n)$, turning factorial $2$-adic divisibility directly into binary digit counts.',
    steps: [
      {
        label: '1. Apply Legendre’s digit-sum formula at p = 2',
        math: ['v_2(n!) = \\frac{n - S_2(n)}{2 - 1} = n - S_2(n)'],
        note: 'At $p = 2$, the denominator $p - 1$ equals $1$ and $S_2(n)$ counts the $1$-bits in the binary expansion of $n$, giving $v_2(n!) = n - S_2(n)$.',
        isKeyManipulation: true,
        tag: 'v2-s2',
        chips: [{ text: '$v_2(n!) = n - S_2(n)$', tone: 'blue', tag: 'v2-s2' }],
      },
      {
        label: '2. Use S₂(n) ≥ 1 to prove 2ⁿ ∤ n! for every n ≥ 1',
        math: ['n \\ge 1 \\implies S_2(n) \\ge 1 \\implies v_2(n!) = n - S_2(n) \\le n - 1 < n \\implies 2^n \\nmid n!'],
        note: 'Every positive integer has at least one $1$-bit in binary, strictly capping $v_2(n!)$ below $n$.',
        tag: 'strict-bound',
        chips: [{ text: '$S_2(n) \\ge 1 \\implies v_2(n!) \\le n - 1$', tone: 'green', tag: 'strict-bound' }],
      },
      {
        label: '3. Characterize equality 2ⁿ⁻¹ | n! via S₂(n) = 1',
        math: ['2^{n-1} \\mid n! \\iff n - S_2(n) \\ge n - 1 \\iff S_2(n) = 1 \\iff n = 2^k \\quad (k \\in \\mathbb{Z}_{\\ge 0})'],
        note: 'A positive integer has exactly one $1$-bit in binary if and only if it is a power of $2$: $n \\in \\{1, 2, 4, 8, 16, \\dots\\}$.',
        isKeyManipulation: true,
        tag: 'pow2-char',
        chips: [{ text: '$2^{n-1} \\mid n! \\iff n = 2^k$', tone: 'gold', tag: 'pow2-char' }],
      },
    ],
    takeaway:
      'Keep $v_2(n!) = n - S_2(n)$ at hand: $S_2(n) \\ge 1$ rules out $2^n \\mid n!$, and $S_2(n) = 1$ characterizes powers of $2$.',
    pitfall:
      'Do not omit $n = 1 = 2^0$ when listing all positive integers satisfying $2^{n-1} \\mid n!$ (since $2^0 = 1 \\mid 1!$), and do not drop the denominator $p - 1$ when transferring this identity to an odd prime $p$ (for $p = 3$, $v_3(n!) = \\frac{n - S_3(n)}{2} \\le \\frac{n - 1}{2}$, not $n - S_3(n)$).',
    relations: [
      { kind: 'requires', target: '8/thm-8.5' },
    ],
  },
  {
    id: 'l1.3',
    chapter: 8,
    badge: 'L1.3',
    title: 'Kummer Carry Drill',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    bookFigure: 'Fig 8.3 · Kummer Carry Engine on C(100, 37) in Bases 2 and 5',
    page: 306,
    statement:
      'Using Kummer’s Theorem, compute $v_2\\!\\binom{100}{37}$, $v_3\\!\\binom{100}{37}$, and $v_5\\!\\binom{100}{37}$ both via base-$p$ carries and via digit sums.',
    hint:
      'Express $37$, $63$, and their sum $100$ in base $2$, base $3$, and base $5$. Count the column overflows directly in each addition, then cross-check every result with the digit-sum form of Theorem 8.6.',
    keyIdea:
      'Write $\\binom{100}{37} = \\binom{37 + 63}{37}$ and apply Kummer’s Theorem (Thm 8.6) by expanding $37$, $63$, and $100$ in bases $2$, $3$, and $5$, counting carries and checking against $(S_p(37) + S_p(63) - S_p(100))/(p - 1)$.',
    steps: [
      {
        label: '1. Prime p = 2: 6 cascading binary carries in 37 + 63 = 100',
        math: ['37 = (100101)_2 \\;(S_2=3),\\quad 63 = (111111)_2 \\;(S_2=6),\\quad 100 = (1100100)_2 \\;(S_2=3) \\implies v_2\\!\\binom{100}{37} = \\frac{3 + 6 - 3}{2 - 1} = 6'],
        note: 'Adding $37 + 63$ bit by bit starts a carry at position $0$ ($1 + 1 = 2$) that propagates through positions $1, 2, 3, 4, 5$ before stopping at position $6$, giving $6$ carries.',
        isKeyManipulation: true,
        tag: 'kum-p2',
        chips: [{ text: '$v_2\\binom{100}{37} = 6$', tone: 'blue', tag: 'kum-p2' }],
      },
      {
        label: '2. Prime p = 3: Single top-position carry in base 3',
        math: ['37 = (1101)_3 \\;(S_3=3),\\quad 63 = (2100)_3 \\;(S_3=3),\\quad 100 = (10201)_3 \\;(S_3=4) \\implies v_3\\!\\binom{100}{37} = \\frac{3 + 3 - 4}{3 - 1} = 1'],
        note: 'Adding $(1101)_3 + (2100)_3$ gives digits $1, 0, 2$ with $0$ carries in positions $0, 1, 2$, and $1 + 2 = (10)_3$ in position $3$ ($1$ carry).',
        tag: 'kum-p3',
        chips: [{ text: '$v_3\\binom{100}{37} = 1$', tone: 'green', tag: 'kum-p3' }],
      },
      {
        label: '3. Prime p = 5: 2 carries in positions 0 and 1 in base 5',
        math: ['37 = (122)_5 \\;(S_5=5),\\quad 63 = (223)_5 \\;(S_5=7),\\quad 100 = (400)_5 \\;(S_5=4) \\implies v_5\\!\\binom{100}{37} = \\frac{5 + 7 - 4}{5 - 1} = 2'],
        note: 'Adding $(122)_5 + (223)_5$ column by column: position $0$ gives $2 + 3 = 5$ with carry $1$, position $1$ gives $2 + 2 + 1 = 5$ with carry $1$, and position $2$ gives $1 + 2 + 1 = 4$ with carry $0$. Together with Steps 1 and 2, this gives $v_2 = 6$, $v_3 = 1$, and $v_5 = 2$.',
        isKeyManipulation: true,
        tag: 'kum-p5',
        chips: [{ text: '$v_5\\binom{100}{37} = 2$', tone: 'gold', tag: 'kum-p5' }],
      },
    ],
    takeaway:
      'Counting carries in $k + (N - k) = N$ and evaluating $(S_p(k) + S_p(N - k) - S_p(N))/(p - 1)$ always agree; checking both catches arithmetic errors quickly.',
    pitfall:
      'Watch for two slips with Kummer’s Theorem on $\\binom{N}{k}$. First, count carries in $k + (N - k)$ rather than $N + k$: here $37 + 63$, not $100 + 37$, which would compute $v_p\\!\\binom{137}{37}$.\n\nSecond, divide $S_p(k) + S_p(N - k) - S_p(N)$ by $p - 1$ for odd primes $p$; omitting $1/4$ at $p = 5$ gives $8$ instead of $2$.',
    relations: [
      { kind: 'requires', target: '8/thm-8.6' },
    ],
  },
  {
    id: 'l1.4',
    chapter: 8,
    badge: 'L1.4',
    title: 'LTE and p = 2 Computation Drill',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 307,
    statement:
      'Evaluate each of the following valuations: (a) $v_3(7^{81} - 4^{81})$, (b) $v_5(11^{75} + 14^{75})$, (c) $v_2(5^{24} - 3^{24})$, (d) $v_2(5^{24} + 3^{24})$.',
    hint:
      'Check the LTE hypotheses before applying any formula: $p \\nmid x, y$, $p \\mid (x \\mp y)$, odd exponent for sum-LTE, and for $p = 2$ distinguish $v_2(x^n - y^n)$ (when $4 \\nmid (x - y)$) from even-$n$ sums $x^n + y^n$.',
    keyIdea:
      'Work through the LTE decision chart (Fig 8.5), checking $p \\nmid x, y$, $p \\mid x \\mp y$, exponent parity, and whether $4 \\mid (x - y)$ for $p = 2$.',
    steps: [
      {
        label: '1. Parts (a) and (b): Odd-prime difference & sum LTE (Thm 8.9)',
        math: [
          '\\text{(a) } 3 \\mid 7 - 4,\\; 3 \\nmid 7, 4 \\implies v_3(7^{81} - 4^{81}) = v_3(3) + v_3(81) = 1 + 4 = 5',
          '\\text{(b) } 5 \\mid 11 + 14,\\; 5 \\nmid 11, 14,\\; 75 = 3 \\cdot 5^2 \\text{ odd} \\implies v_5(11^{75} + 14^{75}) = v_5(25) + v_5(75) = 2 + 2 = 4',
        ],
        note: 'Before applying odd-prime sum LTE in part (b), verify the exponent parity: because $75$ is odd, $v_5(11^{75} + 14^{75})$ equals $v_5(11 + 14) + v_5(75) = 2 + 2 = 4$.',
        tag: 'odd-ab',
        chips: [{ text: '(a) $= 5$, (b) $= 4$', tone: 'blue', tag: 'odd-ab' }],
      },
      {
        label: '2. Part (c): General even-n p = 2 LTE (4 ∤ 5 − 3)',
        math: ['v_2(5^{24} - 3^{24}) = v_2(5 - 3) + v_2(5 + 3) + v_2(24) - 1 = 1 + 3 + 3 - 1 = 6'],
        note: 'Because $4 \\nmid (5 - 3) = 2$ and $n = 24$ is even, Thm 8.10(2) adds $v_2(5 + 3) - 1 = 2$ beyond the naive value $1 + 3 = 4$.',
        isKeyManipulation: true,
        tag: 'even-c',
        chips: [{ text: '(c) $= 1 + 3 + 3 - 1 = 6$', tone: 'green', tag: 'even-c' }],
      },
      {
        label: '3. Part (d): Even-n sum trap locks v₂(5²⁴ + 3²⁴) = 1',
        math: ['5^{24} + 3^{24} \\equiv 1 + 1 = 2 \\pmod{4} \\implies v_2(5^{24} + 3^{24}) = 1'],
        note: 'By Thm 8.10(4), sums of even powers of odd integers never have $v_2 > 1$. Final answers: $5, 4, 6, 1$.',
        isKeyManipulation: true,
        tag: 'trap-d',
        chips: [{ text: '(d) $= 1$ (even-$n$ sum case)', tone: 'gold', tag: 'trap-d' }],
      },
    ],
    takeaway:
      'Before computing $v_2(x^n \\pm y^n)$ for even $n$, remember both rules: sums $x^n + y^n$ stay at $v_2 = 1$, while differences $x^n - y^n$ equal $v_2(x - y) + v_2(x + y) + v_2(n) - 1$.',
    pitfall:
      'Using odd-prime LTE on part (c) gives $v_2(5 - 3) + v_2(24) = 4$, missing $v_2(5 + 3) - 1 = 2$ because $4 \\nmid (5 - 3)$ and undercounting the true value $6$.\n\nLikewise, sum-LTE does not apply to part (d) where the exponent $n = 24$ is even: it would predict $v_2(5 + 3) + v_2(24) = 6$ instead of the actual valuation $1$.',
    relations: [
      { kind: 'requires', target: '8/thm-8.10' },
      { kind: 'requires', target: '8/thm-8.9' },
    ],
  },
  {
    id: 'l1.5',
    chapter: 8,
    badge: 'L1.5',
    title: 'Ultrametric Valuation Equation',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 308,
    statement:
      'Find all triples $(a, b, c)$ of non-negative integers with $a \\ge b \\ge c \\ge 0$ satisfying $3^a + 3^b + 3^c = 2457$.',
    hint:
      'Compute $v_3(2457)$ by factoring out powers of $3$. Check whether $a = b = c$ or $b = c$ can happen first; once $c$ is strictly smallest, apply Lemma 8.4 to peel off $c$, divide by $3^c$, and repeat.',
    keyIdea:
      'Factor $2457 = 27 \\cdot 91$ and peel off $c$, then $b$, then $a$ using the Unique Minimum Principle (Lem 8.4) at $p = 3$, checking equal-exponent cases $b = c$ and $a = b$ first.',
    steps: [
      {
        label: '1. Factor 2457 = 3³ · 91 and eliminate b = c collapses',
        math: [
          '2457 = 27 \\cdot 91 = 3^3 \\cdot 7 \\cdot 13 \\implies v_3(2457) = 3',
          'a = b = c \\implies 3^{c+1} = 2457 \\; (\\times); \\qquad a > b = c \\implies 3^a + 2 \\cdot 3^c = 2457 \\implies c = 3,\\; 3^{a-3} = 89 \\; (\\times)',
        ],
        note: 'When $a > b = c$, $v_3(2 \\cdot 3^c) = c < a = v_3(3^a)$, so Lem 8.4 still forces $c = 3$, leaving $3^{a-3} = 91 - 2 = 89$, which is impossible.',
        tag: 'elim-eq',
        chips: [{ text: '$b = c$ impossible $\\implies a \\ge b > c$', tone: 'blue', tag: 'elim-eq' }],
      },
      {
        label: '2. Peel c = 3 via Lem 8.4 and divide by 27',
        math: ['a \\ge b > c \\xrightarrow{\\text{Lem 8.4}} c = v_3(2457) = 3 \\implies 3^{a-3} + 3^{b-3} = 91 - 1 = 90 = 3^2 \\cdot 10'],
        note: 'With $c$ strictly smallest, $v_3(3^c) = c$ is the unique minimum, pinning $c = 3$ and reducing the equation to $3^{a-3} + 3^{b-3} = 90$.',
        isKeyManipulation: true,
        tag: 'peel-c',
        chips: [{ text: '$c = 3 \\implies 3^{a-3} + 3^{b-3} = 90$', tone: 'green', tag: 'peel-c' }],
      },
      {
        label: '3. Peel b = 5 and solve a = 7',
        math: ['a = b \\implies 2 \\cdot 3^{b-3} = 90 \\implies 3^{b-3} = 45 \\; (\\times); \\qquad a > b \\implies b - 3 = v_3(90) = 2 \\implies b = 5,\\; 3^{a-5} = 9 \\implies a = 7'],
        note: 'Because $45$ is not a power of $3$, we cannot have $a = b$, so $a > b$. The Unique Minimum Principle then fixes $b - 3 = v_3(90) = 2$, giving $b = 5$, and $3^{a-5} = 9$, giving $a = 7$. Checking directly confirms $2187 + 243 + 27 = 2457$.',
        isKeyManipulation: true,
        tag: 'sol-753',
        chips: [{ text: 'Unique triple $(7, 5, 3)$', tone: 'gold', tag: 'sol-753' }],
      },
    ],
    takeaway:
      'In an ordered sum of prime powers $p^{a_1} \\pm \\dots \\pm p^{a_k} = N$, check equal-exponent cases first; once the smallest exponent is strictly unique, Lemma 8.4 sets it equal to $v_p(N)$.',
    pitfall:
      'Do not invoke the Unique Minimum Principle on $3^a + 3^b + 3^c = N$ without ruling out equal-exponent ties ($a = b = c$ and $b = c$) first: when three summands tie at $c$, $3^c + 3^c + 3^c = 3^{c+1}$ raises the $3$-adic valuation from $c$ to $c + 1$ (for example, $3^2 + 3^2 + 3^2 = 27$ has $v_3 = 3$, not $2$).',
    relations: [
      { kind: 'requires', target: '8/lem-8.4' },
      { kind: 'motivates', target: '8/l2.3' },
    ],
  },

  // =========================================================================
  // LEVEL 2: ISI / CMI PAST QUESTIONS & OLYMPIAD BRIDGES (6: 4 Official PYQs + 2 Contests)
  // =========================================================================
  {
    id: 'l2.1',
    chapter: 8,
    badge: 'L2.1',
    title: 'Smallest n Making 50!/24ⁿ Non-Integral',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    source: 'CMI 2014, A6',
    page: 308,
    statement:
      'Find the smallest integer $n$ for which $\\dfrac{50!}{24^n}$ is not an integer.',
    hint:
      'Verify that non-positive $n$ always leaves an integer, then factor $24 = 2^3 \\cdot 3$. Find the largest $n$ satisfying both $3n \\le v_2(50!)$ and $n \\le v_3(50!)$ via Theorem 8.5, and step up by $1$.',
    keyIdea:
      'First verify that every $n \\le 0$ gives an integer ($50! \\cdot 24^{|n|} \\in \\mathbb{Z}$), so $n \\ge 1$. Then factor $24 = 2^3 \\cdot 3$ and compare $3n \\le v_2(50!)$ against $n \\le v_3(50!)$ via Legendre’s formula (Thm 8.5).',
    steps: [
      {
        label: '1. Eliminate n ≤ 0 and translate 24ⁿ | 50! to p-adic bounds',
        math: ['n \\le 0 \\implies \\frac{50!}{24^n} = 50! \\cdot 24^{|n|} \\in \\mathbb{Z}; \\qquad 24 = 2^3 \\cdot 3 \\implies \\bigl(24^n \\mid 50! \\iff 3n \\le v_2(50!) \\text{ and } n \\le v_3(50!)\\bigr)'],
        note: 'Checking $n \\le 0$ first is necessary whenever the problem asks for the smallest integer $n$ rather than positive integer.',
        tag: 'cmi-neg',
        chips: [{ text: '$24 = 2^3 \\cdot 3 \\implies 3n \\le v_2,\\; n \\le v_3$', tone: 'blue', tag: 'cmi-neg' }],
      },
      {
        label: '2. Compute v₂(50!) = 47 and v₃(50!) = 22 via Legendre',
        math: [
          'v_2(50!) = 25 + 12 + 6 + 3 + 1 = 47',
          'v_3(50!) = 16 + 5 + 1 = 22',
        ],
        note: 'Cross-checking with the base-$p$ digit-sum formula confirms both valuations: $50 = (110010)_2$ gives $50 - 3 = 47$, and $50 = (1212)_3$ gives $(50 - 6)/2 = 22$.',
        isKeyManipulation: true,
        tag: 'leg-50',
        chips: [{ text: '$v_2(50!) = 47,\\; v_3(50!) = 22$', tone: 'green', tag: 'leg-50' }],
      },
      {
        label: '3. Identify the 2³ bottleneck at n ≤ 15 to conclude n = 16',
        math: ['24^n \\mid 50! \\iff n \\le \\min\\!\\left(\\left\\lfloor \\frac{47}{3} \\right\\rfloor,\\; 22\\right) = \\min(15, 22) = 15 \\implies \\text{smallest non-integral } n = 16'],
        note: 'The bottleneck is $2^3$ ($15$), not the larger prime $3$ ($22$). Hence $n = 16$ is the smallest integer making $50!/24^n \\notin \\mathbb{Z}$.',
        isKeyManipulation: true,
        tag: 'ans-16',
        chips: [{ text: 'Answer: $n = 16$', tone: 'gold', tag: 'ans-16' }],
      },
    ],
    pitfall:
      'Watch for three exam traps on $50!/24^n \\notin \\mathbb{Z}$. First, do not assume the largest prime factor $3$ is the bottleneck: here $2^3$ runs out at $15$, well before $3$ runs out at $22$.\n\nSecond, verify explicitly that every $n \\le 0$ gives an integer. Third, do not stop at the largest integral exponent $n = 15$ when asked for the smallest non-integral value $n = 16$.',
    takeaway:
      'On $m!/b^n \\notin \\mathbb{Z}$, check two things: $n \\le 0$ always gives an integer so $n \\ge 1$, and the maximal exponent is $\\min_{p_i \\mid b} \\lfloor v_{p_i}(m!)/e_i \\rfloor$ across all prime factors of $b$.',
    relations: [
      { kind: 'requires', target: '8/thm-8.5' },
    ],
  },
  {
    id: 'l2.2',
    chapter: 8,
    badge: 'L2.2',
    title: 'Maximum 2-adic Valuation of a 5-Element Product',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    priority: 'essential',
    source: 'ISI 2016 Model UGA, Q12',
    page: 309,
    statement:
      'Let $P$ be the set of all numbers obtained by multiplying five distinct integers between $1$ and $100$. What is the largest integer $n$ such that $2^n$ divides at least one element of $P$?\n(A) $8$  (B) $20$  (C) $24$  (D) $25$.',
    hint:
      'Since $v_2$ turns products into sums, maximizing $v_2(x_1 \\cdots x_5)$ means picking the five distinct numbers in $\\{1, \\dots, 100\\}$ with the largest individual $2$-adic valuations. List multiples of $64$, $32$, and $16$ from the top down.',
    keyIdea:
      'By Thm 8.2(1), $v_2(x_1 x_2 x_3 x_4 x_5) = \\sum_{i=1}^5 v_2(x_i)$. Group $\\{1, \\dots, 100\\}$ from the top down by $v_2(x)$ (listing odd multiples of $64, 32, 16$) and choose the five largest valuations.',
    steps: [
      {
        label: '1. Convert the product valuation into an additive sum',
        math: ['v_2(x_1 x_2 x_3 x_4 x_5) = \\sum_{i=1}^5 v_2(x_i) \\qquad (x_1, \\dots, x_5 \\in \\{1, \\dots, 100\\} \\text{ distinct})'],
        note: 'Because $2^6 = 64 \\le 100 < 128 = 2^7$, every element of $\\{1, \\dots, 100\\}$ has $v_2(x) \\le 6$.',
        tag: 'sum-v2',
        chips: [{ text: 'Maximize $\\sum_{i=1}^5 v_2(x_i)$', tone: 'blue', tag: 'sum-v2' }],
      },
      {
        label: '2. Stratify {1, …, 100} top-down by exact 2-adic valuation',
        math: [
          'v_2(x) = 6: \\; \\{64\\} \\; (1\\text{ number}); \\qquad v_2(x) = 5: \\; \\{32, 96\\} \\; (2\\text{ numbers})',
          'v_2(x) = 4: \\; \\{16, 48, 80\\} \\; (3\\text{ numbers})',
        ],
        note: 'Do not overlook $96 = 3 \\cdot 32$ in the $v_2 = 5$ tier: odd multiples of $32$ continue past $64$.',
        isKeyManipulation: true,
        tag: 'stratify',
        chips: [{ text: 'Top tiers: $64$ ($6$), $32, 96$ ($5$), $16, 48, 80$ ($4$)', tone: 'green', tag: 'stratify' }],
      },
      {
        label: '3. Sum the five largest valuations to obtain 24: Option (C)',
        math: ['\\max v_2 = 6 + 5 + 5 + 4 + 4 = 24 \\qquad (\\text{attained by } 64 \\cdot 32 \\cdot 96 \\cdot 16 \\cdot 48 \\in P)'],
        note: 'No five distinct elements can exceed $6 + 5 + 5 + 4 + 4 = 24$, and the explicit product attains $24$, matching Option (C).',
        isKeyManipulation: true,
        tag: 'ans-24',
        chips: [{ text: 'Answer: (C) $24$', tone: 'gold', tag: 'ans-24' }],
      },
    ],
    pitfall:
      'Two common oversights: selecting only pure powers of $2$ ($64, 32, 16, 8, 4$) falls straight into distractor (B) $20$ by missing odd multiples like $96 = 3 \\cdot 32$ and $48 = 3 \\cdot 16$; conversely, “five distinct integers” forbids repeating $64$ or $32$.',
    takeaway:
      'To maximize $v_p$ of a $k$-element subset product in $\\{1, \\dots, N\\}$, list multiples of descending powers $p^M, p^{M-1}, \\dots$ coprime to $p$ and sum the top $k$ exponents.',
    relations: [
      { kind: 'requires', target: '8/thm-8.2' },
    ],
  },
  {
    id: 'l2.3',
    chapter: 8,
    badge: 'L2.3',
    title: 'Solving 2ᵃ + 2ᵇ − 2ᶜ = 144',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    source: 'ISI UGA 2019, Q27',
    page: 309,
    statement:
      'Let $a \\ge b \\ge c \\ge 0$ be integers such that $2^a + 2^b - 2^c = 144$. Then $a + b - c$ equals:\n(A) $7$  (B) $8$  (C) $9$  (D) $10$.',
    hint:
      'Factor $144 = 2^4 \\cdot 9$ and test the tied cases $b = c$ and $a = b$ first. Once $c < b < a$, Lemma 8.4 fixes $c = v_2(144)$, after which dividing by $2^c$ and adding $1$ exposes $b$ and $a$.',
    keyIdea:
      'Factor $144 = 2^4 \\cdot 9$ and apply the Unique Minimum Principle (Lem 8.4) at $p = 2$ twice (after ruling out $b = c$ and $a = b$) to determine $c = 4$, then $b = 5$, then $a = 7$.',
    steps: [
      {
        label: '1. Rule out b = c and peel c = v₂(144) = 4 via Lem 8.4',
        math: ['144 = 2^4 \\cdot 9; \\qquad b = c \\implies 2^a = 144 \\; (\\times) \\implies a \\ge b > c \\xrightarrow{\\text{Lem 8.4}} c = v_2(144) = 4'],
        note: 'If $b = c$, then $2^b - 2^c$ cancels to leave $2^a = 144$, which is impossible; therefore $b > c$, making $-2^c$ the unique smallest $2$-adic term and forcing $c = v_2(144) = 4$.',
        isKeyManipulation: true,
        tag: 'peel-c4',
        chips: [{ text: '$c = v_2(144) = 4$', tone: 'blue', tag: 'peel-c4' }],
      },
      {
        label: '2. Divide by 16 and peel b − 4 = v₂(10) = 1',
        math: ['2^{a-4} + 2^{b-4} - 1 = 9 \\iff 2^{a-4} + 2^{b-4} = 10 = 2^1 \\cdot 5; \\qquad a = b \\implies 2^{a-3} = 10 \\; (\\times) \\implies b - 4 = v_2(10) = 1 \\implies b = 5'],
        note: 'Dividing through by $16$ reduces the equation to $2^{a-4} + 2^{b-4} = 10$; since $a = b$ cannot produce $10$, applying Lemma 8.4 a second time fixes $b - 4 = v_2(10) = 1$, giving $b = 5$.',
        isKeyManipulation: true,
        tag: 'peel-b5',
        chips: [{ text: '$b = 5$', tone: 'green', tag: 'peel-b5' }],
      },
      {
        label: '3. Solve a = 7 and compute a + b − c = 8: Option (B)',
        math: ['2^{a-4} = 10 - 2 = 8 = 2^3 \\implies a = 7 \\implies a + b - c = 7 + 5 - 4 = 8'],
        note: 'With $b = 5$ and $c = 4$ locked, $2^{a-4} = 10 - 2 = 8 = 2^3$ forces $a = 7$; checking $128 + 32 - 16 = 144$ confirms $a + b - c = 7 + 5 - 4 = 8$, matching option (B).',
        tag: 'ans-8',
        chips: [{ text: 'Answer: (B) $a+b-c = 8$', tone: 'gold', tag: 'ans-8' }],
      },
    ],
    takeaway:
      'On $2^a \\pm 2^b \\pm 2^c = N$, check equal-exponent cancellation ($b = c$) first, then peel off the smallest exponent as $v_2(N)$ and repeat.',
    pitfall:
      'Setting $c = v_2(144)$ before testing equal-exponent ties risks missing cancellations: $b = c$ cancels $2^b - 2^c$ completely (jumping the valuation to $a$), and $a = b$ doubles $2^a + 2^a = 2^{a+1}$. Check the target expression $a + b - c$ at the end rather than $a + b + c$.',
    relations: [
      { kind: 'requires', target: '8/lem-8.4' },
    ],
  },
  {
    id: 'l2.4',
    chapter: 8,
    badge: 'L2.4',
    title: 'Solutions of 2ᵃ − 5ᵇ7ᶜ = 1',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    priority: 'essential',
    source: 'ISI 2016 Sample UGA, Q85',
    page: 310,
    statement:
      'The number of triples $(a, b, c)$ of positive integers satisfying $2^a - 5^b 7^c = 1$ is:\n(A) infinite  (B) $2$  (C) $1$  (D) $0$.',
    hint:
      'Reduce $2^a - 1 = 5^b 7^c$ modulo $5$ before trying LTE: what divisibility does $2^a \\equiv 1 \\pmod{5}$ force on $a$, and what extra prime factor does that immediately introduce into $2^a - 1$?',
    keyIdea:
      'Before reaching for LTE or Zsigmondy, reduce $2^a - 1 = 5^b 7^c$ modulo $5$: $\\operatorname{ord}_5(2) = 4$ forces $4 \\mid a$, so $2^4 - 1 = 15$ divides $2^a - 1$, introducing the forbidden prime factor $3$.',
    steps: [
      {
        label: '1. Reduce 2ᵃ − 1 = 5ᵇ7ᶜ modulo 5 to force 4 | a',
        math: ['b \\ge 1 \\implies 5 \\mid 2^a - 1 \\iff 2^a \\equiv 1 \\pmod{5}, \\qquad 2^1 \\equiv 2,\\; 2^2 \\equiv 4,\\; 2^3 \\equiv 3,\\; 2^4 \\equiv 1 \\pmod{5} \\implies 4 \\mid a'],
        note: 'Because $\\operatorname{ord}_5(2) = 4$, the exponent $a$ must be a multiple of $4$: write $a = 4k$ ($k \\in \\mathbb{Z}_{>0}$).',
        isKeyManipulation: true,
        tag: 'ord5-2',
        chips: [{ text: '$\\operatorname{ord}_5(2) = 4 \\implies 4 \\mid a$', tone: 'blue', tag: 'ord5-2' }],
      },
      {
        label: '2. Factor out 2⁴ − 1 = 15 to inject the forbidden prime 3',
        math: ['a = 4k \\implies 15 = 2^4 - 1 \\mid (2^4)^k - 1 = 2^a - 1 = 5^b 7^c \\implies 3 \\mid 5^b 7^c \\; (\\bot)'],
        note: 'Once $4 \\mid a$, algebraic factoring pulls out $2^4 - 1 = 15$ as a divisor of $2^a - 1 = 5^b 7^c$, forcing $3 \\mid 5^b 7^c$, which contradicts Euclid’s Lemma.',
        isKeyManipulation: true,
        tag: 'inject-3',
        chips: [{ text: '$3 \\mid 15 \\mid 5^b 7^c$ (contradiction)', tone: 'red', tag: 'inject-3' }],
      },
      {
        label: '3. Conclude 0 solutions exist: Option (D)',
        math: ['\\#\\{(a, b, c) \\in \\mathbb{Z}_{>0}^3 : 2^a - 5^b 7^c = 1\\} = 0'],
        note: 'Because every positive solution would force the impossible divisibility $3 \\mid 5^b 7^c$, exactly $0$ positive integer triples exist, confirming option (D).',
        tag: 'ans-0',
        chips: [{ text: 'Answer: (D) $0$', tone: 'gold', tag: 'ans-0' }],
      },
    ],
    takeaway:
      'Before applying LTE or Zsigmondy to $a^x - 1 = \\prod p_i^{e_i}$, check $d = \\operatorname{ord}_{p_i}(a) \\mid x$: often the factor $a^d - 1$ immediately introduces a prime not in the allowed set.',
    pitfall:
      'Do not try to apply odd-prime LTE at $p = 5$ or $p = 7$ directly to $2^a - 1$. Neither prime divides $2 - 1 = 1$, so you must first reduce modulo $5$ using $\\operatorname{ord}_5(2) = 4$, which already produces the forbidden factor $3 \\mid (2^4 - 1) = 15$.\n\nAlso note that positivity $b \\ge 1$ is essential: allowing $b = 0$ would permit the solution $2^3 - 7^1 = 1$.',
  },
  {
    id: 'l2.5',
    chapter: 8,
    badge: 'L2.5',
    title: 'Non-Power-of-2 Product',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'APMO 1998',
    page: 310,
    statement:
      'Show that for any positive integers $a$ and $b$, the product $(36a + b)(a + 36b)$ cannot be a power of $2$.',
    hint:
      'Since both factors are homogeneous in $(a, b)$, pull out $2^r$ where $r = \\min(v_2(a), v_2(b))$ so at least one of the reduced variables $a_0, b_0$ is odd. Check the parity of $(36a_0 + b_0)(a_0 + 36b_0)$ and compare its size to $1$.',
    keyIdea:
      'Because $(36a + b)(a + 36b)$ is homogeneous of degree $2$ in $(a, b)$, divide out the common $2$-adic power $2^r$ where $r = \\min(v_2(a), v_2(b))$ so at least one coordinate is odd, then reduce modulo $2$ to produce an odd factor $\\ge 37 > 1$.',
    steps: [
      {
        label: '1. Factor out 2²ʳ using r = min(v₂(a), v₂(b))',
        math: ['(36a + b)(a + 36b) = 2^k, \\quad r := \\min\\bigl(v_2(a), v_2(b)\\bigr), \\quad a = 2^r a_0,\\; b = 2^r b_0 \\implies (36a_0 + b_0)(a_0 + 36b_0) = 2^{k - 2r}'],
        note: 'Dividing both $a$ and $b$ by their highest shared power $2^r$ removes all common factors of $2$, ensuring that at least one of $a_0, b_0$ is odd.',
        isKeyManipulation: true,
        tag: 'norm-2r',
        chips: [{ text: 'At least one of $a_0, b_0$ is odd', tone: 'blue', tag: 'norm-2r' }],
      },
      {
        label: '2. Inspect parity of both factors modulo 2',
        math: [
          'a_0 \\text{ odd} \\implies a_0 + 36b_0 \\equiv 1 + 0 = 1 \\pmod{2}, \\quad a_0 + 36b_0 \\ge 1 + 36 = 37 > 1',
          'b_0 \\text{ odd} \\implies 36a_0 + b_0 \\equiv 0 + 1 = 1 \\pmod{2}, \\quad 36a_0 + b_0 \\ge 36 + 1 = 37 > 1',
        ],
        note: 'Since both factors must be powers of $2$, the only odd power of $2$ is $1$, contradicting that our odd factor is at least $37$.',
        isKeyManipulation: true,
        tag: 'odd-ge-37',
        chips: [{ text: 'Odd factor $\\ge 37 > 1$ (contradiction)', tone: 'red', tag: 'odd-ge-37' }],
      },
      {
        label: '3. Conclude (36a + b)(a + 36b) is never a power of 2',
        math: ['(36a + b)(a + 36b) \\neq 2^k \\qquad (\\forall a, b \\in \\mathbb{Z}_{>0},\\; k \\ge 0)'],
        note: 'Dividing out $2^{\\min(v_2(a), v_2(b))}$ reduces the problem immediately to an impossible parity condition on positive integers.',
        tag: 'apmo-done',
        chips: [{ text: 'Never a power of $2$ ✓', tone: 'gold', tag: 'apmo-done' }],
      },
    ],
    takeaway:
      'Whenever a homogeneous expression in $(a, b)$ equals a prime power $p^k$, divide out $p^{\\min(v_p(a), v_p(b))}$ so at least one variable is coprime to $p$, then reduce modulo $p$.',
    pitfall:
      'Do not assume $\\gcd(a, b) = 1$ without first factoring out $2^{\\min(v_2(a), v_2(b))}$ (using homogeneity of degree $2$), and do not forget the boundary case $2^0 = 1$ when claiming a power of $2$ cannot be odd: you must verify that $a_0, b_0 \\ge 1$ forces the odd factor to be at least $37 > 1$.',
    relations: [
      { kind: 'requires', target: '8/thm-8.2' },
    ],
  },
  {
    id: 'l2.6',
    chapter: 8,
    badge: 'L2.6',
    title: 'LCM/GCD Valuation Duality',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    priority: 'essential',
    page: 311,
    statement:
      'Let $a, b, c$ be nonzero integers. Prove that $\\dfrac{\\operatorname{lcm}(a, b, c)^2}{\\operatorname{lcm}(a, b)\\,\\operatorname{lcm}(b, c)\\,\\operatorname{lcm}(c, a)} = \\dfrac{\\gcd(a, b, c)^2}{\\gcd(a, b)\\,\\gcd(b, c)\\,\\gcd(c, a)}$.',
    hint:
      'Take the $p$-adic valuation of both sides for an arbitrary prime $p$. By symmetry assume $v_p(a) \\le v_p(b) \\le v_p(c)$, replace $\\gcd$ and $\\operatorname{lcm}$ by $\\min$ and $\\max$ via Theorem 8.2, and simplify both sides.',
    keyIdea:
      'Fix an arbitrary prime $p$ and order $x = v_p(a) \\le y = v_p(b) \\le z = v_p(c)$ by symmetry. Applying Thm 8.2(3) reduces both $v_p(\\text{LHS})$ and $v_p(\\text{RHS})$ to the middle exponent $-y$.',
    steps: [
      {
        label: '1. Fix prime p and sort x = vₚ(a) ≤ y = vₚ(b) ≤ z = vₚ(c)',
        math: ['x := v_p(a) \\le y := v_p(b) \\le z := v_p(c) \\qquad (\\text{WLOG by symmetry in } a, b, c)'],
        note: 'Both sides are positive rational numbers since $\\gcd$ and $\\operatorname{lcm}$ are positive integers, so by Thm 8.2(2) it suffices to prove $v_p(\\text{LHS}) = v_p(\\text{RHS})$ for every prime $p$.',
        tag: 'sort-xyz',
        chips: [{ text: 'Sort $x \\le y \\le z$', tone: 'blue', tag: 'sort-xyz' }],
      },
      {
        label: '2. Evaluate vₚ(LHS) and vₚ(RHS) via Thm 8.2(1),(3)',
        math: [
          'v_p(\\text{LHS}) = 2\\max(x, y, z) - \\max(x, y) - \\max(y, z) - \\max(z, x) = 2z - (y + z + z) = -y',
          'v_p(\\text{RHS}) = 2\\min(x, y, z) - \\min(x, y) - \\min(y, z) - \\min(z, x) = 2x - (x + y + x) = -y',
        ],
        note: 'Both the maximum-based expression and the minimum-based expression cancel $x$ and $z$, leaving the middle exponent $-y$.',
        isKeyManipulation: true,
        tag: 'both-minus-y',
        chips: [{ text: '$v_p(\\text{LHS}) = -y = v_p(\\text{RHS})$', tone: 'green', tag: 'both-minus-y' }],
      },
      {
        label: '3. Invoke global uniqueness on positive rationals (Thm 8.2(2))',
        math: ['v_p(\\text{LHS}) = v_p(\\text{RHS}) \\; (\\forall p) \\implies v_p(\\text{LHS}/\\text{RHS}) = 0 \\; (\\forall p) \\implies \\text{LHS} = \\text{RHS}'],
        note: 'Since both sides are positive rationals and $v_p(\\text{LHS}/\\text{RHS}) = 0$ for every prime $p$, both $\\text{LHS}/\\text{RHS}$ and its reciprocal are positive integers by Thm 8.2(2), forcing $\\text{LHS} = \\text{RHS}$ and extending Thm 2.14(3) to all nonzero integers.',
        tag: 'global-eq',
        chips: [{ text: 'Equal at every $p \\implies$ equal in $\\mathbb{Q}_{>0}$', tone: 'gold', tag: 'global-eq' }],
      },
    ],
    takeaway:
      'Any symmetric rational identity in $\\gcd$ and $\\operatorname{lcm}$ reduces to linear arithmetic at a fixed prime $p$: order $x \\le y \\le z$ and compare the resulting combinations of $x, y, z$.',
    pitfall:
      'Watch for two subtle points. First, sorting $x \\le y \\le z$ applies only to one fixed prime $p$: the order of $v_p(a), v_p(b), v_p(c)$ can vary from prime to prime, so never assume $a \\le b \\le c$ implies $v_p(a) \\le v_p(b) \\le v_p(c)$.\n\nSecond, showing $v_p(\\text{LHS}) = v_p(\\text{RHS})$ for every prime $p$ only proves equality up to sign, so you must verify that both sides are positive before concluding equality.',
    relations: [
      { kind: 'requires', target: '8/thm-8.2' },
      { kind: 'generalizes', target: '2/thm-2.14' },
    ],
  },

  // =========================================================================
  // LEVEL 3: OLYMPIAD SYNTHESIS & DEEP DIOPHANTINE PROBLEMS (5)
  // =========================================================================
  {
    id: 'l3.1',
    chapter: 8,
    badge: 'L3.1',
    title: 'Generalized Harmonic Sums',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    priority: 'essential',
    page: 313,
    statement:
      'Prove that for any positive integers $m$ and $n$, the rational sum $S(m, n) = \\dfrac{1}{m} + \\dfrac{1}{m + 1} + \\dots + \\dfrac{1}{m + n}$ is never an integer.',
    hint:
      'Let $k$ be the largest $2$-adic valuation occurring in $I = \\{m, m + 1, \\dots, m + n\\}$. Show that between any two odd multiples of $2^k$ lies an even multiple of $2^k$, making the $v_2$-maximizer unique, then invoke Lemma 8.4.',
    keyIdea:
      'Inspect $p = 2$ on the contiguous block $I = \\{m, m + 1, \\dots, m + n\\}$ ($n \\ge 1$). Between any two odd multiples of $2^k$ lies an even multiple of $2^k$ (hence a multiple of $2^{k+1}$), so the maximum $k = \\max_{j \\in I} v_2(j) \\ge 1$ is attained by a unique $j^* \\in I$.',
    steps: [
      {
        label: '1. Maximize v₂(j) across the interval I = {m, m + 1, …, m + n}',
        math: ['I := \\{m, m + 1, \\dots, m + n\\}, \\qquad k := \\max\\{v_2(j) : j \\in I\\} \\ge 1'],
        note: 'Since $n \\ge 1$, $I$ contains at least two consecutive integers, so at least one element of $I$ is even and $k \\ge 1$.',
        tag: 'max-k',
        chips: [{ text: '$k = \\max_{j \\in I} v_2(j) \\ge 1$', tone: 'blue', tag: 'max-k' }],
      },
      {
        label: '2. Prove the maximum k is attained by a unique integer j* ∈ I',
        math: ['j_1 = 2^k q_1 < 2^k q_2 = j_2 \\; (q_1, q_2 \\text{ odd}) \\implies q_2 \\ge q_1 + 2 \\implies j_{\\text{mid}} := 2^k(q_1 + 1) \\in I,\\; v_2(j_{\\text{mid}}) \\ge k + 1 \\; (\\bot)'],
        note: 'Because $q_1 + 1$ is even and sits strictly between $q_1$ and $q_2$, the midpoint $j_{\\text{mid}}$ lies inside the contiguous interval $I$ with strictly higher $2$-adic valuation, contradicting the maximality of $k$.',
        isKeyManipulation: true,
        tag: 'unique-jstar',
        chips: [{ text: 'Midpoint $2^k(q_1+1) \\in I$ has $v_2 \\ge k+1$', tone: 'red', tag: 'unique-jstar' }],
      },
      {
        label: '3. Apply the Unique Minimum Principle (Lem 8.4) at p = 2',
        math: ['v_2\\!\\left(\\frac{1}{j^*}\\right) = -k < v_2\\!\\left(\\frac{1}{j}\\right) \\; (\\forall j \\in I \\setminus \\{j^*\\}) \\implies v_2\\bigl(S(m, n)\\bigr) = -k < 0 \\implies S(m, n) \\notin \\mathbb{Z}'],
        note: 'Because the unique denominator $j^*$ with maximal $v_2(j^*) = k$ has strictly smallest $v_2(1/j) = -k$, Lemma 8.4 forces $v_2(S(m, n)) = -k < 0$, ruling out $S(m, n) \\in \\mathbb{Z}$.',
        isKeyManipulation: true,
        tag: 'v2-neg-k',
        chips: [{ text: '$v_2(S(m, n)) = -k < 0 \\implies \\notin \\mathbb{Z}$', tone: 'gold', tag: 'v2-neg-k' }],
      },
    ],
    takeaway:
      'Between any two odd multiples of $2^k$ lies an even multiple of $2^k$ (a multiple of $2^{k+1}$), so the maximum $v_2$ on any finite interval of consecutive integers is always achieved uniquely.',
    pitfall:
      'Hunting for the largest pure power $2^k \\in I$ as in the $1 + \\frac{1}{2} + \\dots + \\frac{1}{n}$ proof fails on shifted slices like $\\{5, 6, 7\\}$, which contain no pure power of $2$ at all yet still have a unique $v_2$-maximizer at $6 = 2 \\cdot 3$.\n\nSwitching to an odd prime such as $p = 3$ also breaks uniqueness on short intervals: in $\\{3, 4, 5, 6\\}$, both $3$ and $6$ tie at $v_3 = 1$ because $2 \\cdot 3^k$ does not raise $v_3$.',
    relations: [
      { kind: 'requires', target: '8/lem-8.4' },
      { kind: 'alternativeOf', target: '1/l3.4' },
    ],
  },
  {
    id: 'l3.2',
    chapter: 8,
    badge: 'L3.2',
    title: "Catalan Numbers via Kummer's Theorem",
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    page: 313,
    statement:
      'Define the $n$-th Catalan number $C_n = \\dfrac{1}{n + 1}\\binom{2n}{n}$ for integers $n \\ge 0$. (a) Using Kummer’s Theorem directly (without binomial subtraction identities), prove that $C_n \\in \\mathbb{Z}$ for every $n \\ge 0$. (b) Determine all integers $n \\ge 0$ for which $C_n$ is odd.',
    hint:
      'In (a), let $e = v_p(n + 1)$, inspect the $e$ lowest base-$p$ digits of $n$, and use Theorem 8.6 to show $n + n$ produces at least $e$ base-$p$ carries. In (b), write $n + 1 = 2^e(2q + 1)$ and compute $v_2(C_n)$ via $v_2\\binom{2n}{n} = S_2(n)$.',
    keyIdea:
      'In (a), set $e = v_p(n + 1)$: the congruence $n \\equiv -1 \\pmod{p^e}$ forces the $e$ lowest base-$p$ digits of $n$ to equal $p - 1$, producing at least $e$ carries in $n + n$. In (b), write $n + 1 = 2^e(2q + 1)$ to simplify $v_2(C_n)$ directly to $S_2(q)$.',
    steps: [
      {
        label: '1. Part (a): e = vₚ(n + 1) forces e rightmost base-p digits of n to be p − 1',
        math: ['e := v_p(n + 1) \\ge 1 \\implies p^e \\mid n + 1 \\iff n \\equiv -1 \\pmod{p^e} \\implies d_0 = d_1 = \\dots = d_{e-1} = p - 1 \\text{ in base } p'],
        note: 'When $e = 0$, the inequality $v_p\\!\\binom{2n}{n} \\ge 0$ holds automatically; when $e \\ge 1$, $p^e \\mid (n + 1)$ forces the lowest $e$ base-$p$ digits of $n$ to equal $p - 1$, ensuring a carry in each of those positions.',
        tag: 'max-digits',
        chips: [{ text: 'Low $e$ digits of $n$ equal $p - 1$', tone: 'blue', tag: 'max-digits' }],
      },
      {
        label: '2. Count ≥ e carries in n + n to prove Cₙ ∈ ℤ via Kummer',
        math: [
          '\\text{Pos } 0: \\; (p-1)+(p-1) = 2p - 2 \\ge p \\implies c_0 = 1; \\qquad \\text{Pos } 1 \\le i \\le e - 1: \\; 2(p-1) + 1 = 2p - 1 \\ge p \\implies c_i = 1',
          '\\xrightarrow{\\text{Thm 8.6}} v_p\\!\\binom{2n}{n} \\ge e = v_p(n + 1) \\; (\\forall p) \\implies C_n \\in \\mathbb{Z}',
        ],
        note: 'Every prime $p$ satisfies $v_p(C_n) \\ge 0$, proving $C_n \\in \\mathbb{Z}$ directly from Kummer’s carry characterization.',
        isKeyManipulation: true,
        tag: 'kum-cat-int',
        chips: [{ text: '$v_p\\binom{2n}{n} \\ge v_p(n+1) \\implies C_n \\in \\mathbb{Z}$', tone: 'green', tag: 'kum-cat-int' }],
      },
      {
        label: '3. Part (b): Split n + 1 = 2ᵉ(2q + 1) into disjoint binary blocks to get v₂(Cₙ) = S₂(q)',
        math: [
          'n + 1 = 2^e(2q + 1) \\implies n = 2^{e+1}q + (2^e - 1) \\implies S_2(n) = S_2(q) + e',
          'v_2(C_n) = v_2\\!\\binom{2n}{n} - v_2(n + 1) = S_2(n) - e = S_2(q) = 0 \\iff q = 0 \\iff n = 2^e - 1 \\; (e \\ge 0)',
        ],
        note: 'Because $2^{e+1}q$ uses bits $\\ge e + 1$ and $2^e - 1$ uses bits $0, \\dots, e - 1$, the binary digit sum $S_2(n) = S_2(q) + e$ cancels $e$ completely.\n\nThis holds even at $n = 0$, where $e = q = 0$ and $v_2\\!\\binom{0}{0} = 0 = S_2(0)$. Hence $C_n$ is odd if and only if $n \\in \\{0, 1, 3, 7, 15, \\dots\\}$.',
        isKeyManipulation: true,
        tag: 'cat-odd',
        chips: [{ text: '$v_2(C_n) = S_2(q) \\implies C_n$ odd $\\iff n = 2^e - 1$', tone: 'gold', tag: 'cat-odd' }],
      },
    ],
    takeaway:
      'Writing $n + 1 = 2^e(2q + 1)$ decomposes $n = 2^{e+1}q + (2^e - 1)$ into non-overlapping binary blocks, giving the exact Catalan valuation $v_2(C_n) = S_2(q)$.',
    pitfall:
      'In part (a), inspect the base-$p$ digits of $n$ rather than $n + 1$: divisibility $p^e \\mid (n + 1)$ forces $e$ trailing digits equal to $p - 1$ in $n$, which generate the carries in $n + n$ counted by Kummer’s Theorem.\n\nIn part (b), do not miss $n = 0 = 2^0 - 1$, where $C_0 = 1$ is odd. Also do not assume $n + 1$ odd makes $C_n$ odd: at $n = 2$, $n + 1 = 3$ is odd yet $C_2 = 2$ is even.',
    relations: [
      { kind: 'requires', target: '8/thm-8.6' },
      { kind: 'requires', target: '8/we-8.16' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 8,
    badge: 'L3.3',
    title: 'Divisibility n² | 2ⁿ + 1',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'IMO 1990 Q3',
    page: 314,
    statement:
      'Find all positive integers $n \\ge 1$ such that $n^2 \\mid 2^n + 1$.',
    hint:
      'Assuming $n > 1$, pick the smallest prime factor $p \\mid n$ and use $\\gcd(n, p - 1) = 1$ with $2^{2n} \\equiv 1 \\pmod{p}$ to pin down $p = 3$. Then apply odd-prime LTE at $p = 3$ to bound $v_3(n)$ and repeat the smallest-prime step on $n/3$.',
    keyIdea:
      'Take the smallest prime factor $p \\mid n$: because $\\gcd(n, p - 1) = 1$, $\\operatorname{ord}_p(2) \\mid \\gcd(2n, p - 1) = 2$ forces $p = 3$. Then odd-prime sum LTE caps $v_3(n) = 1$, and repeating the smallest-prime argument on $b = n/3$ eliminates $b > 1$.',
    steps: [
      {
        label: '1. Pin down the smallest prime factor p = 3 via the order argument',
        math: [
          'n \\ge 2 \\text{ odd},\\; p = P^-(n) \\implies 2^n \\equiv -1 \\pmod{p},\\; 2^{2n} \\equiv 1 \\pmod{p},\\; \\gcd(n, p - 1) = 1 \\implies \\gcd(2n, p - 1) = 2',
          'd := \\operatorname{ord}_p(2) \\mid \\gcd(2n, p - 1) = 2,\\; d \\nmid n \\implies d = 2 \\implies p \\mid (2^2 - 1) = 3 \\implies p = 3',
        ],
        note: 'For $n = 1$, $1^2 \\mid 3$ works immediately. For $n \\ge 2$, $2^n + 1$ is odd so $n$ is odd. Let $p = P^-(n)$ be the smallest prime divisor of $n$; then $2^n \\equiv -1 \\not\\equiv 1 \\pmod{p}$ and $2^{2n} \\equiv 1 \\pmod{p}$.\n\nBy minimality of $p$, we have $\\gcd(n, p - 1) = 1$, and because $p - 1$ is even, $\\gcd(2n, p - 1) = 2$. Thus $d := \\operatorname{ord}_p(2)$ divides $2$ without dividing $n$, forcing $d = 2$ and $p = 3$.',
        isKeyManipulation: true,
        tag: 'min-p3',
        chips: [{ text: '$\\gcd(n, p-1) = 1 \\implies p = 3$', tone: 'blue', tag: 'min-p3' }],
      },
      {
        label: '2. Cap v₃(n) = 1 via odd-prime sum LTE (Thm 8.9(2))',
        math: ['n = 3^a b \\; (a \\ge 1,\\; \\gcd(6, b) = 1) \\implies 2a \\le v_3(2^n + 1) = v_3(2 + 1) + v_3(n) = 1 + a \\implies a \\le 1 \\implies a = 1,\\; n = 3b'],
        note: 'Since $n$ is odd and $3 \\mid (2 + 1)$, LTE turns $3^{2a} \\mid (2^n + 1)$ into $2a \\le 1 + a$, forcing $a = 1$.',
        isKeyManipulation: true,
        tag: 'cap-a1',
        chips: [{ text: '$2a \\le 1 + a \\implies v_3(n) = 1$', tone: 'green', tag: 'cap-a1' }],
      },
      {
        label: '3. Eliminate b > 1 via its smallest prime factor q ≥ 5',
        math: ['b > 1,\\; q = P^-(b) \\ge 5 \\implies 2^{6b} = 2^{2n} \\equiv 1 \\pmod{q},\\; \\gcd(b, q - 1) = 1 \\implies \\operatorname{ord}_q(2) \\mid \\gcd(6b, q - 1) \\mid 6 \\implies q \\mid (2^6 - 1) = 63 \\implies q = 7'],
        note: 'For $b = 1$, $n = 3$ satisfies $3^2 = 9 \\mid 2^3 + 1 = 9$. For $b > 1$, let $q = P^-(b) \\ge 5$ be the smallest prime divisor of $b$.\n\nSince $q \\mid (2^n + 1)$ implies $2^{2n} = 2^{6b} \\equiv 1 \\pmod{q}$ and minimality of $q$ gives $\\gcd(b, q - 1) = 1$, we obtain $\\operatorname{ord}_q(2) \\mid \\gcd(6b, q - 1) \\mid 6$. Thus $q \\mid (2^6 - 1) = 3^2 \\cdot 7$, and $q \\ge 5$ forces $q = 7$.',
        isKeyManipulation: true,
        tag: 'force-q7',
        chips: [{ text: '$q \\mid 2^6 - 1 = 63 \\implies q = 7$', tone: 'violet', tag: 'force-q7' }],
      },
      {
        label: '4. Rule out q = 7 modulo 7 since 2³ ≡ 1 (mod 7) and 3 | n',
        math: ['3 \\mid n,\\; 2^3 \\equiv 1 \\pmod{7} \\implies 2^n + 1 \\equiv 1 + 1 = 2 \\not\\equiv 0 \\pmod{7} \\; (\\bot) \\implies n \\in \\{1, 3\\}'],
        note: 'This contradicts $7 \\mid (2^n + 1)$, so $b = 1$ and the only solutions are $n = 1$ and $n = 3$.',
        isKeyManipulation: true,
        tag: 'kill-7',
        chips: [{ text: 'Only solutions: $n \\in \\{1, 3\\}$', tone: 'gold', tag: 'kill-7' }],
      },
    ],
    takeaway:
      'Taking the smallest prime factor $p \\mid n$ gives $\\gcd(n, p - 1) = 1$, restricting $\\operatorname{ord}_p(2)$ to divisors of $2$ (or $6$ on the cofactor), and LTE then bounds the prime-power exponent in $n^2 \\mid (2^n + 1)$.',
    pitfall:
      'Watch for two pitfalls on IMO 1990 Q3. First, verify that $n$ is odd before invoking odd-prime sum LTE to write $v_3(2^n + 1) = 1 + v_3(n)$.\n\nSecond, do not assume Step 3 forces $q \\mid (2^3 + 1) = 9$ instead of $q \\mid (2^6 - 1) = 63$. Because $q$ only satisfies $2^{6b} \\equiv 1 \\pmod{q}$, you must first isolate $q = 7$ and then rule it out using $2^3 \\equiv 1 \\pmod{7}$.',
    relations: [
      { kind: 'requires', target: '8/thm-8.9' },
      { kind: 'motivates', target: '8/l3.5' },
    ],
  },
  {
    id: 'l3.4',
    chapter: 8,
    badge: 'L3.4',
    title: 'Mixed Odd-Prime and p = 2 LTE Diophantine',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    priority: 'essential',
    page: 315,
    statement:
      'Find all triples $(x, y, z)$ of positive integers satisfying $3^x + 1 = 2^y \\cdot 5^z$.',
    hint:
      'Reduce $3^x + 1 = 2^y 5^z$ modulo $5$ first to determine $x \\bmod 4$. Use the evenness of $x$ to pin down $v_2(3^x + 1)$ via Theorem 8.10(4), then rewrite $3^x + 1 = 9^k + 1$ with odd $k$ to apply odd-prime LTE at $p = 5$.',
    keyIdea:
      'Inspect $3^x + 1 \\equiv 0 \\pmod{5}$ first to force $x \\equiv 2 \\pmod{4}$. That congruence both pins $v_2(3^x + 1) = 1$ (since $x$ is even) and rewrites $3^x + 1 = 9^k + 1$ with $k$ odd, setting up odd-prime sum LTE at $p = 5$.',
    steps: [
      {
        label: '1. Mod 5 forces x ≡ 2 (mod 4), locking x = 2k (k odd) and y = 1',
        math: [
          '5 \\mid 3^x + 1 \\iff 3^x \\equiv 4 \\pmod{5} \\iff x \\equiv 2 \\pmod{4} \\implies x = 2k \\; (k \\text{ odd})',
          'x \\text{ even} \\xrightarrow{\\text{Thm 8.10(4)}} y = v_2(3^x + 1) = 1 \\qquad (3^x + 1 \\equiv 1 + 1 = 2 \\pmod{4})',
        ],
        note: 'This single congruence modulo $5$ yields two consequences at once: it forces $y = 1$ and provides an odd exponent $k$ for $9^k + 1$.',
        isKeyManipulation: true,
        tag: 'mod5-y1',
        chips: [{ text: '$x = 2k$ ($k$ odd) $\\implies y = 1$', tone: 'blue', tag: 'mod5-y1' }],
      },
      {
        label: '2. Apply odd-prime sum LTE at p = 5 to 9ᵏ + 1ᵏ',
        math: ['5 \\mid 9 + 1 = 10,\\; 5 \\nmid 9, 1,\\; k \\text{ odd} \\xrightarrow{\\text{Thm 8.9(2)}} z = v_5(9^k + 1) = v_5(10) + v_5(k) = 1 + v_5(k)'],
        note: 'Since $5^{v_5(k)} \\le k$, this bounds $9^k + 1$ linearly in $k$: $9^k + 1 = 2^1 \\cdot 5^{1 + v_5(k)} \\le 10k$.',
        isKeyManipulation: true,
        tag: 'lte-p5',
        chips: [{ text: '$z = 1 + v_5(k) \\implies 9^k + 1 \\le 10k$', tone: 'green', tag: 'lte-p5' }],
      },
      {
        label: '3. Rule out odd k ≥ 3 by growth (or Zsigmondy) to lock (2, 1, 1)',
        math: ['k = 1: \\; 9^1 + 1 = 10 = 10(1) \\implies (x, y, z) = (2, 1, 1); \\qquad k \\ge 3 \\text{ odd} \\implies 9^k + 1 > 10k \\; (\\bot)'],
        note: 'At $k = 3$, $730 > 30$, and $9^{k+2} + 1 = 81(9^k + 1) - 80 > 810k - 80 > 10(k + 2)$ (or by Zsigmondy Thm 8.11(2), $9^k + 1$ has a primitive prime $p \\nmid 10$), leaving $(2, 1, 1)$ unique.',
        isKeyManipulation: true,
        tag: 'uniq-211',
        chips: [{ text: 'Unique solution $(2, 1, 1)$', tone: 'gold', tag: 'uniq-211' }],
      },
    ],
    takeaway:
      'On $3^x + 1 = 2^y \\cdot 5^z$, reducing modulo $5$ yields $x \\equiv 2 \\pmod{4}$, which fixes $v_2 = 1$ via Thm 8.10(4) and sets up odd-prime sum LTE on $9^k + 1$.',
    pitfall:
      'Do not apply odd-prime sum LTE at $p = 5$ directly to $3^x + 1$: we have $5 \\nmid (3 + 1) = 4$ and $x$ turns out to be even, violating both hypotheses. First deduce $x = 2k$ with $k$ odd modulo $5$ and regroup as $9^k + 1$.\n\nEqually, once $x$ is even, do not try to lift $v_2(3^x + 1)$ past $1$, because Thm 8.10(4) fixes $v_2(3^x + 1) = 1$.',
    relations: [
      { kind: 'requires', target: '8/thm-8.10' },
      { kind: 'requires', target: '8/thm-8.9' },
    ],
  },
  {
    id: 'l3.5',
    chapter: 8,
    badge: 'L3.5',
    title: 'Constructive LTE with 2000 Primes',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'IMO 2000 Q5',
    page: 315,
    statement:
      'Determine whether there exists a positive integer $n$ divisible by exactly $2000$ distinct prime numbers such that $n \\mid 2^n + 1$.',
    hint:
      'Try building $n_k$ inductively starting from $n_1 = 3$ by multiplying $n_k$ by $3p$, where $p > 3$ is a fresh prime dividing $M = \\frac{2^{3n_k} + 1}{2^{n_k} + 1}$. Use odd-prime LTE at $p = 3$ to show $M/3 > 1$ and $\\gcd(M/3, 2^{n_k} + 1) = 1$.',
    keyIdea:
      'The answer is yes: construct $n_k$ inductively from $n_1 = 3$ via $n_{k+1} = 3p\\,n_k$, where $p > 3$ is a new prime dividing the cofactor $M = \\frac{2^{3n_k} + 1}{2^{n_k} + 1}$. Odd-prime LTE at $p = 3$ pins $v_3(M) = 1$, forcing $M/3 > 1$ to contribute such a prime $p$.',
    steps: [
      {
        label: '1. Formulate inductive invariant & verify base case n₁ = 3',
        math: ['\\text{Claim } P(k): \\; \\exists\\text{ odd } n_k \\ge 3 \\text{ with } 3 \\mid n_k,\\; \\omega(n_k) = k,\\; n_k \\mid 2^{n_k} + 1; \\qquad k = 1: \\; n_1 = 3 \\mid 2^3 + 1 = 9 \\; \\checkmark'],
        note: 'Here $\\omega(n_k) = k$ counts distinct prime factors; the inductive invariant starts cleanly at $n_1 = 3$, since $3 \\mid (2^3 + 1) = 9$ and $\\omega(3) = 1$.',
        tag: 'ind-claim',
        chips: [{ text: 'Base: $n_1 = 3 \\mid 2^3 + 1 = 9$', tone: 'blue', tag: 'ind-claim' }],
      },
      {
        label: '2. Analyze cofactor M = (2^(3nₖ) + 1)/(2^(nₖ) + 1) via LTE at p = 3',
        math: [
          'u := 2^{n_k}, \\qquad M := \\frac{2^{3n_k} + 1}{2^{n_k} + 1} = u^2 - u + 1 = (u + 1)^2 - 3(u + 1) + 3 \\ge 57 > 3',
          '9 \\mid u + 1,\\; v_3(2^{3n_k} + 1) = v_3(2^{n_k} + 1) + 1 \\implies v_3(M) = 1 \\implies M/3 > 1 \\text{ odd, } 3 \\nmid M/3',
        ],
        note: 'Since $3 \\mid n_k$ and $n_k$ is odd, $9 = 2^3 + 1 \\mid (u + 1)$, $M = u^2 - u + 1 \\ge 57$ is odd, and odd-prime sum LTE (Thm 8.9(2)) pins $3 \\parallel M$. Thus $M/3 \\ge 19 > 1$ is odd and coprime to $3$, so it has at least one prime divisor $p > 3$.',
        isKeyManipulation: true,
        tag: 'cofactor-m',
        chips: [{ text: '$v_3(M) = 1 \\implies \\exists\\text{ prime } p > 3 \\mid M$', tone: 'green', tag: 'cofactor-m' }],
      },
      {
        label: '3. Verify p is brand-new: gcd(M, 2^(nₖ) + 1) = 3 forces p ∤ nₖ',
        math: ['\\gcd(M, u + 1) = \\gcd\\bigl((u+1)^2 - 3(u+1) + 3,\\; u + 1\\bigr) = \\gcd(3, u + 1) = 3 \\implies p \\nmid 2^{n_k} + 1 \\implies p \\nmid n_k'],
        note: 'Because $p > 3$ divides $M$, $p$ cannot divide $u + 1 = 2^{n_k} + 1$, and since $n_k \\mid (2^{n_k} + 1)$, $p$ cannot divide $n_k$ either.',
        isKeyManipulation: true,
        tag: 'fresh-p',
        chips: [{ text: '$\\gcd(M, 2^{n_k}+1) = 3 \\implies p \\nmid n_k$', tone: 'violet', tag: 'fresh-p' }],
      },
      {
        label: '4. Step nₖ₊₁ = 3pnₖ to lift divisibility and set k = 2000',
        math: [
          'n_{k+1} := 3p\\,n_k: \\quad 3n_k \\mid (2^{n_k} + 1)M = 2^{3n_k} + 1,\\; p \\mid M \\mid 2^{3n_k} + 1,\\; \\gcd(3n_k, p) = 1',
          '\\implies n_{k+1} = 3p\\,n_k \\mid 2^{3n_k} + 1 \\mid (2^{3n_k})^p + 1 = 2^{n_{k+1}} + 1 \\quad (p \\text{ odd})',
        ],
        note: 'Since $3 \\mid n_k$ and $p \\nmid n_k$ ($p \\ge 5$ odd), we have $\\gcd(3n_k, p) = 1$, so $n_{k+1} = 3p n_k$ adds just one new prime ($p$) while preserving oddness, $3 \\mid n_{k+1}$, and $n_{k+1} \\mid (2^{n_{k+1}} + 1)$. Taking $k = 2000$ yields the desired $n_{2000}$.',
        isKeyManipulation: true,
        tag: 'step-3pn',
        chips: [{ text: '$n_{k+1} = 3p n_k \\implies \\omega = k+1$ ✓', tone: 'gold', tag: 'step-3pn' }],
      },
    ],
    takeaway:
      'When constructing solutions to $n \\mid (2^n + 1)$ with arbitrarily many prime factors, step by $n \\mapsto 3pn$: LTE guarantees $v_3\\!\\left(\\frac{2^{3n} + 1}{2^n + 1}\\right) = 1$, so the odd cofactor $M/3 > 1$ always provides a fresh prime $p > 3$ coprime to $2^n + 1$.',
    pitfall:
      'Watch for three failure points on IMO 2000 Q5. First, stepping by $n_{k+1} = p n_k$ without the extra factor of $3$ loses $2^{3n_k} + 1 \\mid (2^{n_{k+1}} + 1)$, which needs $3 \\mid n_{k+1}/n_k$.\n\nSecond, omitting $3 \\mid n_k$ from the invariant allows $3p$ to introduce two primes instead of one. Third, skipping the LTE proof of $v_3(M) = 1$ fails to rule out $M$ being a power of $3$, which would give no new prime $p > 3$.',
    relations: [
      { kind: 'requires', target: '8/thm-8.9' },
    ],
  },
];
