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
      'Apply Legendre’s floor formula (Thm 8.5) at $2, 3, 5$ (cross-checking with base-$2, 3, 5$ digits), then compare prime-power bottlenecks for bases $10 = 2 \\cdot 5$ and $12 = 2^2 \\cdot 3$.',
    steps: [
      {
        label: '1. Evaluate v₂(100!), v₃(100!), and v₅(100!) via Legendre',
        whyMove:
          'Legendre’s floor formula (Thm 8.5) applies only to primes, so evaluate $v_2(100!)$, $v_3(100!)$, and $v_5(100!)$ first via iterated floor division by $p$, then cross-check each answer with the base-$p$ digit-sum formula.',
        lines: [
          {
            math: 'v_2(100!) = \\left\\lfloor \\frac{100}{2} \\right\\rfloor + \\left\\lfloor \\frac{100}{4} \\right\\rfloor + \\left\\lfloor \\frac{100}{8} \\right\\rfloor + \\left\\lfloor \\frac{100}{16} \\right\\rfloor + \\left\\lfloor \\frac{100}{32} \\right\\rfloor + \\left\\lfloor \\frac{100}{64} \\right\\rfloor = 50 + 25 + 12 + 6 + 3 + 1 = 97',
            reason: 'Apply Thm 8.5 at $p = 2$; cross-check with $100 = (1100100)_2$: $(100 - 3)/1 = 97$.',
          },
          {
            math: 'v_3(100!) = \\left\\lfloor \\frac{100}{3} \\right\\rfloor + \\left\\lfloor \\frac{100}{9} \\right\\rfloor + \\left\\lfloor \\frac{100}{27} \\right\\rfloor + \\left\\lfloor \\frac{100}{81} \\right\\rfloor = 33 + 11 + 3 + 1 = 48',
            reason: 'Apply Thm 8.5 at $p = 3$; cross-check with $100 = (10201)_3$: $(100 - 4)/2 = 48$.',
          },
          {
            math: 'v_5(100!) = \\left\\lfloor \\frac{100}{5} \\right\\rfloor + \\left\\lfloor \\frac{100}{25} \\right\\rfloor = 20 + 4 = 24',
            reason: 'Apply Thm 8.5 at $p = 5$ (stopping since $5^3 = 125 > 100$); check $100 = (400)_5$: $(100 - 4)/4 = 24$.',
            highlight: true,
          },
        ],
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
        lines: [
          {
            math: '10^k \\mid 100! \\iff 2^k \\mid 100! \\text{ and } 5^k \\mid 100! \\iff k \\le v_2(100!) \\text{ and } k \\le v_5(100!)',
            reason: 'Factor $10 = 2 \\cdot 5$ into prime powers and apply Thm 8.2(2) coordinatewise.',
          },
          {
            math: '\\max k = \\min\\bigl(v_2(100!),\\; v_5(100!)\\bigr) = \\min(97, 24) = 24',
            reason: 'With $97$ factors of $2$ versus $24$ factors of $5$, the scarcer prime $5$ limits $(2, 5)$ pairs to $24$, giving $24$ base-$10$ trailing zeros.',
            highlight: true,
          },
        ],
        math: ['10^k \\mid 100! \\iff k \\le v_2(100!) \\text{ and } k \\le v_5(100!) \\implies \\max k = \\min\\bigl(v_2(100!),\\; v_5(100!)\\bigr) = \\min(97, 24) = 24'],
        note: 'Each trailing zero in base $10 = 2 \\cdot 5$ requires one pair $(2, 5)$; since $100!$ has $97$ factors of $2$ but only $24$ factors of $5$, the rarer prime $5$ is the sole bottleneck, locking in $24$ trailing zeros.',
        tag: 'base-10',
        chips: [{ text: 'Base 10: $24$ trailing zeros', tone: 'green', tag: 'base-10' }],
      },
      {
        label: '3. Compute trailing zeros in base 12 = 2² · 3¹ (check both primes)',
        whyMove:
          'Because $12 = 2^2 \\cdot 3$ consumes two factors of $2$ for every factor of $3$, compare $\\lfloor v_2(100!)/2 \\rfloor$ against $v_3(100!)$ explicitly to find the true bottleneck.',
        lines: [
          {
            math: '12^k = 2^{2k} \\cdot 3^k \\mid 100! \\iff 2k \\le v_2(100!) = 97 \\text{ and } k \\le v_3(100!) = 48',
            reason: 'Require enough factors of both $2^2$ and $3^1$ inside $100!$ using Thm 8.2(2).',
          },
          {
            math: 'k \\le \\left\\lfloor \\frac{97}{2} \\right\\rfloor = 48 \\quad \\text{and} \\quad k \\le 48 \\implies \\max k = \\min(48, 48) = 48',
            reason: 'Both prime-power bounds happen to tie at $48$, yielding $48$ trailing zeros in base $12$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Whenever a problem compares $v_2(n!)$ directly against $n$, switch from Legendre’s floor sum to the base-$2$ digit-sum formula (Thm 8.5) so the linear term $n$ appears explicitly alongside $-S_2(n)$.',
        lines: [
          {
            math: 'v_p(n!) = \\frac{n - S_p(n)}{p - 1} \\qquad (\\text{Thm 8.5, base-}p\\text{ digit-sum form})',
            reason: 'Recall Legendre’s second formula expressing $v_p(n!)$ in terms of the base-$p$ digit sum $S_p(n)$.',
          },
          {
            math: 'p = 2 \\implies v_2(n!) = \\frac{n - S_2(n)}{2 - 1} = n - S_2(n)',
            reason: 'At $p = 2$, the denominator $p - 1$ equals $1$ and $S_2(n)$ simply counts the $1$-bits of $n$ in binary.',
            highlight: true,
          },
        ],
        math: ['v_2(n!) = \\frac{n - S_2(n)}{2 - 1} = n - S_2(n)'],
        note: 'At $p = 2$, the denominator $p - 1$ equals $1$ and $S_2(n)$ counts the $1$-bits in the binary expansion of $n$, giving $v_2(n!) = n - S_2(n)$.',
        isKeyManipulation: true,
        tag: 'v2-s2',
        chips: [{ text: '$v_2(n!) = n - S_2(n)$', tone: 'blue', tag: 'v2-s2' }],
      },
      {
        label: '2. Use S₂(n) ≥ 1 to prove 2ⁿ ∤ n! for every n ≥ 1',
        lines: [
          {
            math: 'n \\ge 1 \\implies S_2(n) \\ge 1',
            reason: 'Every positive integer has at least one nonzero bit (its leading $1$) in its binary expansion.',
          },
          {
            math: 'v_2(n!) = n - S_2(n) \\le n - 1 < n \\implies 2^n \\nmid n!',
            reason: 'Because $v_2(n!) < n$, Thm 8.2(2) guarantees that $2^n$ never divides $n!$ for any $n \\ge 1$.',
            highlight: true,
          },
        ],
        math: ['n \\ge 1 \\implies S_2(n) \\ge 1 \\implies v_2(n!) = n - S_2(n) \\le n - 1 < n \\implies 2^n \\nmid n!'],
        note: 'Every positive integer has at least one $1$-bit in binary, strictly capping $v_2(n!)$ below $n$.',
        tag: 'strict-bound',
        chips: [{ text: '$S_2(n) \\ge 1 \\implies v_2(n!) \\le n - 1$', tone: 'green', tag: 'strict-bound' }],
      },
      {
        label: '3. Characterize equality 2ⁿ⁻¹ | n! via S₂(n) = 1',
        whyMove:
          'Since Step 2 already proved $v_2(n!) \\le n - 1$, the divisibility $2^{n-1} \\mid n!$ is equivalent to equality $v_2(n!) = n - 1$, which translates directly into a single-bit condition on the binary expansion of $n$.',
        lines: [
          {
            math: '2^{n-1} \\mid n! \\iff v_2(n!) \\ge n - 1 \\iff n - S_2(n) \\ge n - 1 \\iff S_2(n) \\le 1',
            reason: 'Rewrite divisibility via Thm 8.2(2) and substitute $v_2(n!) = n - S_2(n)$.',
          },
          {
            math: 'S_2(n) \\ge 1 \\text{ and } S_2(n) \\le 1 \\iff S_2(n) = 1 \\iff n = 2^k \\quad (k \\in \\mathbb{Z}_{\\ge 0})',
            reason: 'An integer has a single $1$-bit in base $2$ if and only if it is a power of $2$, including $n = 2^0 = 1$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'In Kummer’s Theorem (Thm 8.6), $\\binom{100}{37} = \\binom{37 + 63}{37}$ counts carries in $37 + 63$, not $100 + 37$. Convert $37$, $63$, and $100$ to base $2$ first so you can count carries column by column and verify via $(S_2(37) + S_2(63) - S_2(100))/1$.',
        lines: [
          {
            math: '37 = 32 + 4 + 1 = (0100101)_2 \\;(S_2 = 3), \\qquad 63 = 2^6 - 1 = (0111111)_2 \\;(S_2 = 6)',
            reason: 'Write both summands $37$ and $63 = 100 - 37$ in base $2$, noting that $63$ is six consecutive $1$-bits.',
          },
          {
            math: '100 = 64 + 32 + 4 = (1100100)_2 \\;(S_2 = 3); \\qquad \\text{carries in positions } 0, 1, 2, 3, 4, 5 \\implies 6 \\text{ carries}',
            reason: 'Adding $1 + 1 = (10)_2$ in position $0$ starts a carry chain through all six $1$-bits of $63$.',
          },
          {
            math: 'v_2\\!\\binom{100}{37} = \\frac{S_2(37) + S_2(63) - S_2(100)}{2 - 1} = \\frac{3 + 6 - 3}{1} = 6',
            reason: 'Confirm the direct carry count with Kummer’s digit-sum formula (Thm 8.6) at $p = 2$.',
            highlight: true,
          },
        ],
        math: ['37 = (100101)_2 \\;(S_2=3),\\quad 63 = (111111)_2 \\;(S_2=6),\\quad 100 = (1100100)_2 \\;(S_2=3) \\implies v_2\\!\\binom{100}{37} = \\frac{3 + 6 - 3}{2 - 1} = 6'],
        note: 'Adding $37 + 63$ bit by bit starts a carry at position $0$ ($1 + 1 = 2$) that propagates through positions $1, 2, 3, 4, 5$ before stopping at position $6$, giving $6$ carries.',
        isKeyManipulation: true,
        tag: 'kum-p2',
        chips: [{ text: '$v_2\\binom{100}{37} = 6$', tone: 'blue', tag: 'kum-p2' }],
      },
      {
        label: '2. Prime p = 3: Single top-position carry in base 3',
        lines: [
          {
            math: '37 = 27 + 9 + 1 = (1101)_3 \\;(S_3 = 3), \\qquad 63 = 2\\cdot 27 + 9 = (2100)_3 \\;(S_3 = 3)',
            reason: 'Expand $37$ and $63$ in base $3$ using powers $1, 3, 9, 27$.',
          },
          {
            math: '(1101)_3 + (2100)_3 = (10201)_3 = 100 \\;(S_3 = 4): \\quad \\text{carry only at position } 3 \\implies 1 \\text{ carry}',
            reason: 'Columns $0, 1, 2$ give $1+0=1$, $0+0=0$, $1+1=2$ with no overflow, while column $3$ overflows $1+2 = (10)_3$.',
          },
          {
            math: 'v_3\\!\\binom{100}{37} = \\frac{S_3(37) + S_3(63) - S_3(100)}{3 - 1} = \\frac{3 + 3 - 4}{2} = 1',
            reason: 'Divide the base-$3$ digit-sum drop by $p - 1 = 2$ (Thm 8.6) to confirm $v_3 = 1$.',
            highlight: true,
          },
        ],
        math: ['37 = (1101)_3 \\;(S_3=3),\\quad 63 = (2100)_3 \\;(S_3=3),\\quad 100 = (10201)_3 \\;(S_3=4) \\implies v_3\\!\\binom{100}{37} = \\frac{3 + 3 - 4}{3 - 1} = 1'],
        note: 'Adding $(1101)_3 + (2100)_3$ gives digits $1, 0, 2$ with $0$ carries in positions $0, 1, 2$, and $1 + 2 = (10)_3$ in position $3$ ($1$ carry).',
        tag: 'kum-p3',
        chips: [{ text: '$v_3\\binom{100}{37} = 1$', tone: 'green', tag: 'kum-p3' }],
      },
      {
        label: '3. Prime p = 5: 2 carries in positions 0 and 1 in base 5',
        whyMove:
          'Repeat the carry-plus-digit-sum cross-check in base $5$, taking care to divide the digit-sum defect $S_5(37) + S_5(63) - S_5(100)$ by $p - 1 = 4$ rather than $1$ or $5$.',
        lines: [
          {
            math: '37 = 25 + 2\\cdot 5 + 2 = (122)_5 \\;(S_5 = 5), \\qquad 63 = 2\\cdot 25 + 2\\cdot 5 + 3 = (223)_5 \\;(S_5 = 7)',
            reason: 'Express both summands $37$ and $63$ in base $5$ using powers $1, 5, 25$.',
          },
          {
            math: '\\text{Pos } 0: 2 + 3 = 5 \\;(\\text{carry } 1); \\quad \\text{Pos } 1: 2 + 2 + 1 = 5 \\;(\\text{carry } 1); \\quad \\text{Pos } 2: 1 + 2 + 1 = 4 \\;(\\text{carry } 0)',
            reason: 'Column-by-column base-$5$ addition produces $100 = (400)_5$ ($S_5 = 4$) with $2$ carries.',
          },
          {
            math: 'v_5\\!\\binom{100}{37} = \\frac{S_5(37) + S_5(63) - S_5(100)}{5 - 1} = \\frac{5 + 7 - 4}{4} = 2',
            reason: 'Dividing the digit-sum drop $8$ by $5 - 1 = 4$ agrees with the $2$-carry count, giving $(v_2, v_3, v_5) = (6, 1, 2)$.',
            highlight: true,
          },
        ],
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
      'Check the LTE hypotheses before applying any formula: the prime divides neither base, divides the base difference or sum, the exponent is odd for sum-LTE, and for prime $2$ distinguish differences (when $4$ does not divide the base difference) from even-exponent sums.',
    keyIdea:
      'Work through the LTE decision chart (Fig 8.5), checking prime coprimality with both bases, divisibility of the base difference or sum, exponent parity, and divisibility by $4$ at prime $2$.',
    steps: [
      {
        label: '1. Parts (a) and (b): Odd-prime difference & sum LTE (Thm 8.9)',
        whyMove:
          'Before computing any power valuation, run the LTE hypothesis checklist: confirm the prime is odd, divides neither base, divides the base difference (or sum), and for sums verify that the exponent is odd.',
        lines: [
          {
            math: '\\text{(a) } 3 \\text{ odd},\\; 3 \\nmid 7, 4,\\; 3 \\mid (7 - 4) \\xrightarrow{\\text{Thm 8.9(1)}} v_3(7^{81} - 4^{81}) = v_3(3) + v_3(81) = 1 + 4 = 5',
            reason: 'All odd-prime difference LTE hypotheses hold for prime $3$, and $81 = 3^4$ gives $v_3(81) = 4$.',
          },
          {
            math: '\\text{(b) } 5 \\text{ odd},\\; 5 \\nmid 11, 14,\\; 5 \\mid (11 + 14) = 25,\\; 75 = 3 \\cdot 5^2 \\text{ odd}',
            reason: 'Check every odd-prime sum LTE precondition, especially that the exponent $75$ is odd.',
          },
          {
            math: '\\xrightarrow{\\text{Thm 8.9(2)}} v_5(11^{75} + 14^{75}) = v_5(25) + v_5(75) = 2 + 2 = 4',
            reason: 'Substitute $v_5(25) = 2$ and $v_5(75) = 2$ into sum LTE to finish Parts (a) and (b).',
            highlight: true,
          },
        ],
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
        whyMove:
          'For prime $2$, never default to the odd-prime formula without testing $4 \\mid (5 - 3)$: here $5 - 3 = 2$ is not divisible by $4$ and the exponent $24$ is even, so Thm 8.10(2) must include $v_2(5 + 3) - 1$.',
        lines: [
          {
            math: '2 \\nmid 5, 3,\\; 24 = 2^3 \\cdot 3 \\text{ even},\\; 4 \\nmid (5 - 3) = 2',
            reason: 'Both bases are odd and the exponent $24$ is even, while $4 \\nmid (5 - 3)$ puts us in the general even-exponent branch.',
          },
          {
            math: '\\xrightarrow{\\text{Thm 8.10(2)}} v_2(5^{24} - 3^{24}) = v_2(5 - 3) + v_2(5 + 3) + v_2(24) - 1 = 1 + 3 + 3 - 1 = 6',
            reason: 'Evaluate $v_2(2) = 1$, $v_2(8) = 3$, and $v_2(24) = 3$ to obtain the exact $2$-adic valuation $6$.',
            highlight: true,
          },
        ],
        math: ['v_2(5^{24} - 3^{24}) = v_2(5 - 3) + v_2(5 + 3) + v_2(24) - 1 = 1 + 3 + 3 - 1 = 6'],
        note: 'Because $4 \\nmid (5 - 3) = 2$ and the exponent $24$ is even, Thm 8.10(2) adds $v_2(5 + 3) - 1 = 2$ beyond the naive value $1 + 3 = 4$.',
        isKeyManipulation: true,
        tag: 'even-c',
        chips: [{ text: '(c) $= 1 + 3 + 3 - 1 = 6$', tone: 'green', tag: 'even-c' }],
      },
      {
        label: '3. Part (d): Even-n sum trap locks v₂(5²⁴ + 3²⁴) = 1',
        whyMove:
          'For a sum of even powers of odd integers at prime $2$, reduce modulo $4$ immediately: every odd square is congruent to $1 \\pmod{4}$, so $(5^{12})^2 + (3^{12})^2$ can never lift above $v_2 = 1$.',
        lines: [
          {
            math: '5^{24} = (5^{12})^2 \\equiv 1 \\pmod{4}, \\qquad 3^{24} = (3^{12})^2 \\equiv 1 \\pmod{4}',
            reason: 'Every odd square is congruent to $1 \\pmod{4}$, regardless of the odd base.',
          },
          {
            math: '5^{24} + 3^{24} \\equiv 1 + 1 = 2 \\pmod{4} \\xrightarrow{\\text{Thm 8.10(4)}} v_2(5^{24} + 3^{24}) = 1',
            reason: 'Because $2 \\parallel (5^{24} + 3^{24})$, the valuation is $1$, completing the tuple $(5, 4, 6, 1)$.',
            highlight: true,
          },
        ],
        math: ['5^{24} + 3^{24} \\equiv 1 + 1 = 2 \\pmod{4} \\implies v_2(5^{24} + 3^{24}) = 1'],
        note: 'By Thm 8.10(4), sums of even powers of odd integers never have $v_2 > 1$. Final answers: $5, 4, 6, 1$.',
        isKeyManipulation: true,
        tag: 'trap-d',
        chips: [{ text: '(d) $= 1$ (even-exponent sum case)', tone: 'gold', tag: 'trap-d' }],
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
      'Factor $2457 = 27 \\cdot 91$ and peel off $c$, then $b$, then $a$ using the Unique Minimum Principle (Lem 8.4) at prime $3$, checking equal-exponent cases $b = c$ and $a = b$ first.',
    steps: [
      {
        label: '1. Factor 2457 = 3³ · 91 and eliminate b = c collapses',
        whyMove:
          'Before peeling off the smallest exponent $c$ via the Unique Minimum Principle (Lem 8.4), factor out $v_3(2457)$ and test the equal-exponent ties $a = b = c$ and $a > b = c$, because tied terms can combine and raise $v_3$.',
        lines: [
          {
            math: '2457 = 27 \\cdot 91 = 3^3 \\cdot 7 \\cdot 13 \\implies v_3(2457) = 3',
            reason: 'Extract the exact power of $3$ dividing the right-hand side ($3 \\nmid 91$).',
          },
          {
            math: 'a = b = c \\implies 3 \\cdot 3^c = 3^{c+1} = 2457 \\; (\\bot, \\text{ since } 91 \\neq 1)',
            reason: 'A three-way tie turns the left-hand side into a pure power of $3$, which cannot equal $27 \\cdot 91$.',
          },
          {
            math: 'a > b = c \\implies 3^a + 2 \\cdot 3^c = 2457 \\xrightarrow{\\text{Thm 8.3}} c = v_3(2457) = 3 \\implies 3^{a-3} = 91 - 2 = 89 \\; (\\bot)',
            reason: 'Since $v_3(2 \\cdot 3^c) = c < a$, strict ultrametric equality gives $c = 3$, leaving $3^{a-3} = 89$ (impossible); hence $a \\ge b > c$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'With $b = c$ ruled out, $3^c$ is now the strictly unique minimal $3$-adic term, so Lem 8.4 fixes $c = v_3(2457) = 3$ and dividing by $3^3 = 27$ reduces the three-term equation to two terms.',
        lines: [
          {
            math: 'a \\ge b > c \\implies v_3(3^c) = c < \\min(a, b) \\xrightarrow{\\text{Lem 8.4}} c = v_3(2457) = 3',
            reason: 'The Unique Minimum Principle equates the unique smallest exponent $c$ with $v_3(2457) = 3$.',
          },
          {
            math: '3^a + 3^b + 3^3 = 27 \\cdot 91 \\implies 3^{a-3} + 3^{b-3} = 91 - 1 = 90 = 3^2 \\cdot 10',
            reason: 'Divide both sides by $27$ and subtract $1$ to expose a two-term $3$-adic equation.',
            highlight: true,
          },
        ],
        math: ['a \\ge b > c \\xrightarrow{\\text{Lem 8.4}} c = v_3(2457) = 3 \\implies 3^{a-3} + 3^{b-3} = 91 - 1 = 90 = 3^2 \\cdot 10'],
        note: 'With $c$ strictly smallest, $v_3(3^c) = c$ is the unique minimum, pinning $c = 3$ and reducing the equation to $3^{a-3} + 3^{b-3} = 90$.',
        isKeyManipulation: true,
        tag: 'peel-c',
        chips: [{ text: '$c = 3 \\implies 3^{a-3} + 3^{b-3} = 90$', tone: 'green', tag: 'peel-c' }],
      },
      {
        label: '3. Peel b = 5 and solve a = 7',
        whyMove:
          'Repeat the exact same tie-check-then-peel routine on $3^{a-3} + 3^{b-3} = 90$: eliminate $a = b$ first, then read off $b - 3 = v_3(90) = 2$ and solve for $a$.',
        lines: [
          {
            math: 'a = b \\implies 2 \\cdot 3^{b-3} = 90 \\implies 3^{b-3} = 45 \\; (\\bot) \\implies a > b',
            reason: 'Because $45 = 9 \\cdot 5$ is not a power of $3$, the two remaining exponents cannot tie.',
          },
          {
            math: 'a > b \\xrightarrow{\\text{Thm 8.3}} b - 3 = v_3(90) = 2 \\implies b = 5',
            reason: 'Strict ultrametric equality fixes $b - 3 = v_3(3^2 \\cdot 10) = 2$, yielding $b = 5$.',
          },
          {
            math: '3^{a-3} = 90 - 9 = 81 = 3^4 \\implies a = 7 \\implies (a, b, c) = (7, 5, 3)',
            reason: 'Solving $3^{a-3} = 81$ gives $a = 7$; direct check confirms $3^7 + 3^5 + 3^3 = 2187 + 243 + 27 = 2457$.',
            highlight: true,
          },
        ],
        math: [
          'a = b \\implies 2 \\cdot 3^{b-3} = 90 \\implies 3^{b-3} = 45 \\; (\\bot) \\implies a > b',
          'a > b \\implies b - 3 = v_3(90) = 2 \\implies b = 5, \\qquad 3^{a-3} = 90 - 9 = 81 \\implies a = 7',
        ],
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
        whyMove:
          'Read the domain carefully: the problem asks for the smallest integer $n$, not positive integer. Rule out all $n \\le 0$ first, then factor the composite base $24 = 2^3 \\cdot 3$ into prime powers so Thm 8.2(2) applies.',
        lines: [
          {
            math: 'n \\le 0 \\implies \\frac{50!}{24^n} = 50! \\cdot 24^{|n|} \\in \\mathbb{Z} \\implies \\text{any non-integral solution satisfies } n \\ge 1',
            reason: 'Non-positive powers of $24$ move into the numerator, producing an integer for every $n \\le 0$.',
          },
          {
            math: '24 = 2^3 \\cdot 3 \\implies \\left(\\frac{50!}{24^n} \\in \\mathbb{Z} \\iff 24^n \\mid 50! \\iff 3n \\le v_2(50!) \\text{ and } n \\le v_3(50!)\\right)',
            reason: 'By Thm 8.2(2), $24^n \\mid 50!$ holds if and only if both prime-power exponents $2^{3n}$ and $3^n$ fit inside $50!$.',
            highlight: true,
          },
        ],
        math: ['n \\le 0 \\implies \\frac{50!}{24^n} = 50! \\cdot 24^{|n|} \\in \\mathbb{Z}; \\qquad 24 = 2^3 \\cdot 3 \\implies \\bigl(24^n \\mid 50! \\iff 3n \\le v_2(50!) \\text{ and } n \\le v_3(50!)\\bigr)'],
        note: 'Checking $n \\le 0$ first is necessary whenever the problem asks for the smallest integer $n$ rather than positive integer.',
        tag: 'cmi-neg',
        chips: [{ text: '$24 = 2^3 \\cdot 3 \\implies 3n \\le v_2,\\; n \\le v_3$', tone: 'blue', tag: 'cmi-neg' }],
      },
      {
        label: '2. Compute v₂(50!) = 47 and v₃(50!) = 22 via Legendre',
        whyMove:
          'Compute both $v_2(50!)$ and $v_3(50!)$ via Legendre’s floor sum (Thm 8.5) and cross-check with base-$2$ and base-$3$ digits so there is zero risk of an arithmetic slip before comparing bottlenecks.',
        lines: [
          {
            math: 'v_2(50!) = \\left\\lfloor \\frac{50}{2} \\right\\rfloor + \\left\\lfloor \\frac{50}{4} \\right\\rfloor + \\left\\lfloor \\frac{50}{8} \\right\\rfloor + \\left\\lfloor \\frac{50}{16} \\right\\rfloor + \\left\\lfloor \\frac{50}{32} \\right\\rfloor = 25 + 12 + 6 + 3 + 1 = 47',
            reason: 'Apply Thm 8.5 at $p = 2$; cross-check with $50 = (110010)_2$: $(50 - 3)/1 = 47$.',
          },
          {
            math: 'v_3(50!) = \\left\\lfloor \\frac{50}{3} \\right\\rfloor + \\left\\lfloor \\frac{50}{9} \\right\\rfloor + \\left\\lfloor \\frac{50}{27} \\right\\rfloor = 16 + 5 + 1 = 22',
            reason: 'Apply Thm 8.5 at $p = 3$; cross-check with $50 = (1212)_3$: $(50 - 6)/2 = 22$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Compare the two caps $\\lfloor v_2(50!)/3 \\rfloor$ and $v_3(50!)$ side by side, then remember to add $1$ to the maximum integral exponent because the question asks for the smallest non-integral $n$.',
        lines: [
          {
            math: '3n \\le 47 \\iff n \\le \\left\\lfloor \\frac{47}{3} \\right\\rfloor = 15; \\qquad n \\le 22',
            reason: 'The high exponent $2^3$ in $24$ caps $n$ at $15$, well below the prime-$3$ cap of $22$.',
          },
          {
            math: '24^n \\mid 50! \\iff n \\le \\min(15, 22) = 15 \\implies \\text{smallest non-integral } n = 15 + 1 = 16',
            reason: 'At $n = 16$, $v_2(24^{16}) = 48 > 47 = v_2(50!)$, making $50!/24^{16}$ non-integral.',
            highlight: true,
          },
        ],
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
        whyMove:
          'By Thm 8.2(1), $v_2$ turns a $5$-term product into a sum of $5$ individual $2$-adic valuations. Maximizing the sum over five distinct integers in $\\{1, \\dots, 100\\}$ therefore means greedily selecting the five elements with the largest $v_2(x)$.',
        lines: [
          {
            math: 'v_2(x_1 x_2 x_3 x_4 x_5) = \\sum_{i=1}^5 v_2(x_i) \\qquad (x_1, \\dots, x_5 \\in \\{1, \\dots, 100\\} \\text{ distinct})',
            reason: 'Apply the logarithmic multiplication law of $v_2$ (Thm 8.2(1)) to decouple the five choices.',
          },
          {
            math: '2^6 = 64 \\le 100 < 128 = 2^7 \\implies v_2(x) \\le 6 \\quad (\\forall x \\in \\{1, \\dots, 100\\})',
            reason: 'Identify the highest power of $2$ inside $\\{1, \\dots, 100\\}$ to set the top valuation tier at $6$.',
            highlight: true,
          },
        ],
        math: ['v_2(x_1 x_2 x_3 x_4 x_5) = \\sum_{i=1}^5 v_2(x_i) \\qquad (x_1, \\dots, x_5 \\in \\{1, \\dots, 100\\} \\text{ distinct})'],
        note: 'Because $2^6 = 64 \\le 100 < 128 = 2^7$, every element of $\\{1, \\dots, 100\\}$ has $v_2(x) \\le 6$.',
        tag: 'sum-v2',
        chips: [{ text: 'Maximize $\\sum_{i=1}^5 v_2(x_i)$', tone: 'blue', tag: 'sum-v2' }],
      },
      {
        label: '2. Stratify {1, …, 100} top-down by exact 2-adic valuation',
        whyMove:
          'Every odd multiple $(2t + 1)2^k \\le 100$ has exact valuation $v_2 = k$, so enumerate the top tiers $k = 6, 5, 4$ completely until at least five elements appear.',
        lines: [
          {
            math: 'v_2(x) = 6: \\quad x = 64(2t + 1) \\le 100 \\implies \\{64\\} \\quad (1 \\text{ integer})',
            reason: 'Only $1 \\cdot 64 = 64$ fits below $100$ since $3 \\cdot 64 = 192 > 100$.',
          },
          {
            math: 'v_2(x) = 5: \\quad x = 32(2t + 1) \\le 100 \\implies \\{32,\\; 96\\} \\quad (2 \\text{ integers})',
            reason: 'Both $1 \\cdot 32 = 32$ and $3 \\cdot 32 = 96$ lie in $[1, 100]$, whereas $5 \\cdot 32 = 160 > 100$.',
          },
          {
            math: 'v_2(x) = 4: \\quad x = 16(2t + 1) \\le 100 \\implies \\{16,\\; 48,\\; 80\\} \\quad (3 \\text{ integers})',
            reason: 'Odd multiples $1, 3, 5$ of $16$ give three more distinct integers; together with the top two tiers we now have $6 \\ge 5$ elements.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Take the single element from tier $6$, both elements from tier $5$, and any two elements from tier $4$: this proves both the upper bound $24$ and its attainability in $P$.',
        lines: [
          {
            math: '\\sum_{i=1}^5 v_2(x_i) \\le 6 + 5 + 5 + 4 + 4 = 24',
            reason: 'At most $1$ element has $v_2 = 6$, at most $2$ have $v_2 = 5$, and all remaining elements satisfy $v_2 \\le 4$.',
          },
          {
            math: 'v_2(64 \\cdot 32 \\cdot 96 \\cdot 16 \\cdot 48) = 6 + 5 + 5 + 4 + 4 = 24 \\implies \\text{Option (C)}',
            reason: 'The explicit five-element product attains the upper bound $24$, matching Option (C).',
            highlight: true,
          },
        ],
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
      'Factor $144 = 2^4 \\cdot 9$ and apply the Unique Minimum Principle (Lem 8.4) at prime $2$ twice (after ruling out $b = c$ and $a = b$) to determine $c = 4$, then $b = 5$, then $a = 7$.',
    steps: [
      {
        label: '1. Rule out b = c and peel c = v₂(144) = 4 via Lem 8.4',
        whyMove:
          'Because of the minus sign in $2^a + 2^b - 2^c$, check the cancellation case $b = c$ before taking $v_2$. Once $b > c$ is forced, $-2^c$ has the unique smallest $2$-adic valuation and Lem 8.4 fixes $c = v_2(144)$.',
        lines: [
          {
            math: '144 = 16 \\cdot 9 = 2^4 \\cdot 3^2 \\implies v_2(144) = 4',
            reason: 'Extract the exact power of $2$ dividing the right-hand side.',
          },
          {
            math: 'b = c \\implies 2^a + 2^c - 2^c = 2^a = 144 \\; (\\bot, \\text{ since } 9 \\mid 144) \\implies a \\ge b > c',
            reason: 'If $b = c$, the last two terms cancel and $2^a = 144$ is impossible because $144$ is not a power of $2$.',
          },
          {
            math: 'a \\ge b > c \\implies v_2(-2^c) = c < \\min(a, b) \\xrightarrow{\\text{Lem 8.4}} c = v_2(144) = 4',
            reason: 'With $c$ strictly smallest and $v_2(-2^c) = v_2(2^c) = c$ (Thm 8.2(1)), Lem 8.4 pins $c = 4$.',
            highlight: true,
          },
        ],
        math: ['144 = 2^4 \\cdot 9; \\qquad b = c \\implies 2^a = 144 \\; (\\times) \\implies a \\ge b > c \\xrightarrow{\\text{Lem 8.4}} c = v_2(144) = 4'],
        note: 'If $b = c$, then $2^b - 2^c$ cancels to leave $2^a = 144$, which is impossible; therefore $b > c$, making $-2^c$ the unique smallest $2$-adic term and forcing $c = v_2(144) = 4$.',
        isKeyManipulation: true,
        tag: 'peel-c4',
        chips: [{ text: '$c = v_2(144) = 4$', tone: 'blue', tag: 'peel-c4' }],
      },
      {
        label: '2. Divide by 16 and peel b − 4 = v₂(10) = 1',
        whyMove:
          'Divide the entire equation by $2^4 = 16$ and move $-1$ to the right-hand side so $2^{a-4} + 2^{b-4} = 10$ becomes a fresh two-term $2$-adic equation; check $a = b$ first, then apply strict ultrametric equality.',
        lines: [
          {
            math: '\\frac{2^a + 2^b - 2^4}{16} = \\frac{144}{16} \\implies 2^{a-4} + 2^{b-4} - 1 = 9 \\iff 2^{a-4} + 2^{b-4} = 10 = 2^1 \\cdot 5',
            reason: 'Factor out $2^4 = 16$ and collect the constant terms to isolate $2^{a-4} + 2^{b-4} = 10$.',
          },
          {
            math: 'a = b \\implies 2 \\cdot 2^{b-4} = 2^{b-3} = 10 \\; (\\bot) \\implies a > b',
            reason: 'Because $10$ is not a power of $2$, the exponents $a$ and $b$ cannot be equal.',
          },
          {
            math: 'a > b \\xrightarrow{\\text{Thm 8.3}} b - 4 = v_2(10) = 1 \\implies b = 5',
            reason: 'Strict ultrametric equality forces $b - 4 = v_2(10) = 1$, locking $b = 5$.',
            highlight: true,
          },
        ],
        math: [
          '2^{a-4} + 2^{b-4} - 1 = 9 \\iff 2^{a-4} + 2^{b-4} = 10 = 2^1 \\cdot 5',
          'a = b \\implies 2^{a-3} = 10 \\; (\\bot), \\qquad a > b \\implies b - 4 = v_2(10) = 1 \\implies b = 5',
        ],
        note: 'Dividing through by $16$ reduces the equation to $2^{a-4} + 2^{b-4} = 10$; since $a = b$ cannot produce $10$, applying Lemma 8.4 a second time fixes $b - 4 = v_2(10) = 1$, giving $b = 5$.',
        isKeyManipulation: true,
        tag: 'peel-b5',
        chips: [{ text: '$b = 5$', tone: 'green', tag: 'peel-b5' }],
      },
      {
        label: '3. Solve a = 7 and compute a + b − c = 8: Option (B)',
        lines: [
          {
            math: '2^{a-4} = 10 - 2^{5-4} = 8 = 2^3 \\implies a - 4 = 3 \\implies a = 7',
            reason: 'Substitute $b = 5$ into $2^{a-4} + 2^{b-4} = 10$ to solve for $a = 7$ (check: $128 + 32 - 16 = 144$).',
          },
          {
            math: 'a + b - c = 7 + 5 - 4 = 8 \\implies \\text{Option (B)}',
            reason: 'Evaluate the exact requested combination $a + b - c$ carefully to select Option (B).',
            highlight: true,
          },
        ],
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
        whyMove:
          'Neither $5$ nor $7$ divides $2 - 1 = 1$, so LTE cannot be applied directly to $2^a - 1$. Instead reduce $2^a - 1 = 5^b 7^c$ modulo $5$ first: because $b \\ge 1$, the multiplicative order $\\operatorname{ord}_5(2) = 4$ constrains $a$ immediately.',
        lines: [
          {
            math: '2^a - 1 = 5^b 7^c \\quad (b \\ge 1) \\implies 5 \\mid (2^a - 1) \\iff 2^a \\equiv 1 \\pmod{5}',
            reason: 'Use positivity $b \\ge 1$ to reduce the equation modulo $5$.',
          },
          {
            math: '2^1 \\equiv 2,\\; 2^2 \\equiv 4,\\; 2^3 \\equiv 3,\\; 2^4 \\equiv 1 \\pmod{5} \\implies \\operatorname{ord}_5(2) = 4 \\implies 4 \\mid a',
            reason: 'Compute the powers of $2 \\pmod{5}$ to find $\\operatorname{ord}_5(2) = 4$, forcing $a = 4k$ for some $k \\in \\mathbb{Z}_{>0}$.',
            highlight: true,
          },
        ],
        math: ['b \\ge 1 \\implies 5 \\mid 2^a - 1 \\iff 2^a \\equiv 1 \\pmod{5}, \\qquad 2^1 \\equiv 2,\\; 2^2 \\equiv 4,\\; 2^3 \\equiv 3,\\; 2^4 \\equiv 1 \\pmod{5} \\implies 4 \\mid a'],
        note: 'Because $\\operatorname{ord}_5(2) = 4$, the exponent $a$ must be a multiple of $4$: write $a = 4k$ ($k \\in \\mathbb{Z}_{>0}$).',
        isKeyManipulation: true,
        tag: 'ord5-2',
        chips: [{ text: '$\\operatorname{ord}_5(2) = 4 \\implies 4 \\mid a$', tone: 'blue', tag: 'ord5-2' }],
      },
      {
        label: '2. Factor out 2⁴ − 1 = 15 to inject the forbidden prime 3',
        whyMove:
          'Once $4 \\mid a$, algebraic factoring forces $(2^4 - 1) \\mid (2^a - 1)$. Check the prime factors of $2^4 - 1 = 15$: the appearance of $3$ immediately clashes with $5^b 7^c$.',
        lines: [
          {
            math: 'a = 4k \\implies 2^4 - 1 \\mid (2^4)^k - 1 = 2^a - 1',
            reason: 'Factor $(2^4)^k - 1 = (2^4 - 1)(1 + 16 + \\dots + 16^{k-1})$ using the geometric identity.',
          },
          {
            math: '15 = 3 \\cdot 5 \\mid (2^a - 1) = 5^b 7^c \\implies 3 \\mid 5^b 7^c \\; (\\bot)',
            reason: 'By Euclid’s Lemma (Lem 2.6), the prime $3$ cannot divide a product composed solely of $5$ and $7$.',
            highlight: true,
          },
        ],
        math: ['a = 4k \\implies 15 = 2^4 - 1 \\mid (2^4)^k - 1 = 2^a - 1 = 5^b 7^c \\implies 3 \\mid 5^b 7^c \\; (\\bot)'],
        note: 'Once $4 \\mid a$, algebraic factoring pulls out $2^4 - 1 = 15$ as a divisor of $2^a - 1 = 5^b 7^c$, forcing $3 \\mid 5^b 7^c$, which contradicts Euclid’s Lemma.',
        isKeyManipulation: true,
        tag: 'inject-3',
        chips: [{ text: '$3 \\mid 15 \\mid 5^b 7^c$ (contradiction)', tone: 'red', tag: 'inject-3' }],
      },
      {
        label: '3. Conclude 0 solutions exist: Option (D)',
        lines: [
          {
            math: '\\#\\{(a, b, c) \\in \\mathbb{Z}_{>0}^3 : 2^a - 5^b 7^c = 1\\} = 0 \\implies \\text{Option (D)}',
            reason: 'Since every positive solution leads to $3 \\mid 5^b 7^c$, no triple exists, matching Option (D).',
            highlight: true,
          },
        ],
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
        whyMove:
          'Notice that $(36a + b)(a + 36b)$ is homogeneous of degree $2$ in $(a, b)$. Divide out $2^r$ with $r = \\min(v_2(a), v_2(b))$ so $2^{2r}$ cancels cleanly from $2^k$ and at least one of the reduced positive integers $a_0, b_0$ becomes odd.',
        lines: [
          {
            math: '(36a + b)(a + 36b) = 2^k, \\qquad r := \\min\\bigl(v_2(a),\\; v_2(b)\\bigr) \\ge 0',
            reason: 'Assume for contradiction a solution exists and define $r$ as the smaller $2$-adic valuation of $a$ and $b$.',
          },
          {
            math: 'a = 2^r a_0, \\quad b = 2^r b_0 \\qquad (a_0, b_0 \\in \\mathbb{Z}_{>0},\\; \\min\\bigl(v_2(a_0), v_2(b_0)\\bigr) = 0)',
            reason: 'Factor out $2^r$ from both variables so at least one of $a_0, b_0$ is odd.',
          },
          {
            math: '2^{2r}(36a_0 + b_0)(a_0 + 36b_0) = 2^k \\implies (36a_0 + b_0)(a_0 + 36b_0) = 2^{k - 2r}',
            reason: 'Cancel $2^{2r}$ from both sides; since $(36a_0 + b_0)(a_0 + 36b_0) \\in \\mathbb{Z}_{>0}$, we have $k \\ge 2r$ and the reduced product remains a power of $2$.',
            highlight: true,
          },
        ],
        math: ['(36a + b)(a + 36b) = 2^k, \\quad r := \\min\\bigl(v_2(a), v_2(b)\\bigr), \\quad a = 2^r a_0,\\; b = 2^r b_0 \\implies (36a_0 + b_0)(a_0 + 36b_0) = 2^{k - 2r}'],
        note: 'Dividing both $a$ and $b$ by their highest shared power $2^r$ removes all common factors of $2$, ensuring that at least one of $a_0, b_0$ is odd.',
        isKeyManipulation: true,
        tag: 'norm-2r',
        chips: [{ text: 'At least one of $a_0, b_0$ is odd', tone: 'blue', tag: 'norm-2r' }],
      },
      {
        label: '2. Inspect parity of both factors modulo 2',
        whyMove:
          'Because $36$ is even, whichever of $a_0, b_0$ is odd makes one of the two factors odd modulo $2$. Check both the parity and the lower bound $\\ge 37 > 1$ so you do not overlook the odd power of two $2^0 = 1$.',
        lines: [
          {
            math: 'a_0 \\text{ odd} \\implies a_0 + 36b_0 \\equiv 1 + 0 = 1 \\pmod{2}, \\qquad a_0 + 36b_0 \\ge 1 + 36(1) = 37 > 1',
            reason: 'When $a_0$ is odd, the second factor is an odd divisor of $2^{k - 2r}$ strictly greater than $1$.',
          },
          {
            math: 'b_0 \\text{ odd} \\implies 36a_0 + b_0 \\equiv 0 + 1 = 1 \\pmod{2}, \\qquad 36a_0 + b_0 \\ge 36(1) + 1 = 37 > 1',
            reason: 'Symmetrically, when $b_0$ is odd, the first factor is an odd divisor of $2^{k - 2r}$ at least $37 > 1$.',
          },
          {
            math: '\\text{Only odd divisor of } 2^{k - 2r} \\text{ is } 1 < 37 \\quad (\\bot)',
            reason: 'Unique factorization forbids any power of $2$ from having an odd divisor greater than $1$.',
            highlight: true,
          },
        ],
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
        lines: [
          {
            math: '(36a + b)(a + 36b) \\neq 2^k \\qquad (\\forall a, b \\in \\mathbb{Z}_{>0},\\; k \\in \\mathbb{Z}_{\\ge 0})',
            reason: 'Both parity cases reach a contradiction, so the product is never a power of $2$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Both sides are positive rational expressions built solely from $\\gcd$ and $\\operatorname{lcm}$ symmetrically in $a, b, c$. Fix one arbitrary prime $p$ and sort the three exponents $x \\le y \\le z$ for that single prime so every $\\min$ and $\\max$ evaluates without casework.',
        lines: [
          {
            math: '\\text{LHS} > 0, \\quad \\text{RHS} > 0 \\qquad (\\text{since } \\gcd, \\operatorname{lcm} > 0 \\text{ for nonzero } a, b, c)',
            reason: 'Verify positivity of both sides first, because matching all $v_p$ determines a rational only up to sign.',
          },
          {
            math: 'x := v_p(a) \\le y := v_p(b) \\le z := v_p(c) \\qquad (\\text{WLOG for fixed prime } p \\text{ by symmetry})',
            reason: 'Permute the labels $a, b, c$ locally for this fixed prime $p$ so all pairwise $\\min$ and $\\max$ values simplify.',
            highlight: true,
          },
        ],
        math: ['x := v_p(a) \\le y := v_p(b) \\le z := v_p(c) \\qquad (\\text{WLOG by symmetry in } a, b, c)'],
        note: 'Both sides are positive rational numbers since $\\gcd$ and $\\operatorname{lcm}$ are positive integers, so by Thm 8.2(2) it suffices to prove $v_p(\\text{LHS}) = v_p(\\text{RHS})$ for every prime $p$.',
        tag: 'sort-xyz',
        chips: [{ text: 'Sort $x \\le y \\le z$', tone: 'blue', tag: 'sort-xyz' }],
      },
      {
        label: '2. Evaluate vₚ(LHS) and vₚ(RHS) via Thm 8.2(1),(3)',
        whyMove:
          'Translate products and quotients into sums and differences via Thm 8.2(1), and convert $\\operatorname{lcm}$ and $\\gcd$ into $\\max$ and $\\min$ via Thm 8.2(3), so both valuations collapse to linear expressions in $x, y, z$.',
        lines: [
          {
            math: 'v_p(\\text{LHS}) = 2\\max(x, y, z) - \\max(x, y) - \\max(y, z) - \\max(z, x)',
            reason: 'Apply Thm 8.2(1) and Thm 8.2(3) to convert the $\\operatorname{lcm}$ ratio into maxima of $(x, y, z)$.',
          },
          {
            math: 'x \\le y \\le z \\implies v_p(\\text{LHS}) = 2z - (y + z + z) = -y',
            reason: 'Evaluate each maximum using $x \\le y \\le z$: the $2z$ terms cancel, leaving $-y$.',
          },
          {
            math: 'v_p(\\text{RHS}) = 2\\min(x, y, z) - \\min(x, y) - \\min(y, z) - \\min(z, x) = 2x - (x + y + x) = -y',
            reason: 'Evaluate the $\\gcd$ ratio identically via minima: the $2x$ terms cancel, also leaving $-y$.',
            highlight: true,
          },
        ],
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
        lines: [
          {
            math: 'v_p\\!\\left(\\frac{\\text{LHS}}{\\text{RHS}}\\right) = v_p(\\text{LHS}) - v_p(\\text{RHS}) = (-y) - (-y) = 0 \\qquad (\\forall \\text{ prime } p)',
            reason: 'The quotient $\\text{LHS}/\\text{RHS}$ has valuation $0$ at every prime $p$.',
          },
          {
            math: '\\frac{\\text{LHS}}{\\text{RHS}} > 0 \\text{ and } v_p\\!\\left(\\frac{\\text{LHS}}{\\text{RHS}}\\right) = 0 \\; (\\forall p) \\xrightarrow{\\text{Thm 8.2(2)}} \\frac{\\text{LHS}}{\\text{RHS}} = 1 \\implies \\text{LHS} = \\text{RHS}',
            reason: 'Both $\\text{LHS}/\\text{RHS}$ and its reciprocal are positive integers by Thm 8.2(2), forcing equality.',
            highlight: true,
          },
        ],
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
      'Inspect prime $2$ on the contiguous block $I = \\{m, m + 1, \\dots, m + n\\}$ ($n \\ge 1$). Between any two odd multiples of $2^k$ lies an even multiple of $2^k$ (hence a multiple of $2^{k+1}$), so the maximum $k = \\max_{j \\in I} v_2(j) \\ge 1$ is attained by a unique $j^* \\in I$.',
    steps: [
      {
        label: '1. Maximize v₂(j) across the interval I = {m, m + 1, …, m + n}',
        whyMove:
          'Unlike $1 + \\frac{1}{2} + \\dots + \\frac{1}{n}$, a shifted block $I = \\{m, \\dots, m + n\\}$ need not contain a pure power of $2$ (for instance $\\{5, 6, 7\\}$). Instead of hunting for $2^k$, simply maximize $v_2(j)$ over all $j \\in I$.',
        lines: [
          {
            math: 'I := \\{m, m + 1, \\dots, m + n\\}, \\qquad |I| = n + 1 \\ge 2',
            reason: 'Since $n \\ge 1$, the interval $I$ consists of at least two consecutive positive integers.',
          },
          {
            math: 'k := \\max_{j \\in I} v_2(j) \\ge 1',
            reason: 'Any two consecutive integers include an even number, guaranteeing $v_2(j) \\ge 1$ for at least one $j \\in I$.',
            highlight: true,
          },
        ],
        math: ['I := \\{m, m + 1, \\dots, m + n\\}, \\qquad k := \\max\\{v_2(j) : j \\in I\\} \\ge 1'],
        note: 'Since $n \\ge 1$, $I$ contains at least two consecutive integers, so at least one element of $I$ is even and $k \\ge 1$.',
        tag: 'max-k',
        chips: [{ text: '$k = \\max_{j \\in I} v_2(j) \\ge 1$', tone: 'blue', tag: 'max-k' }],
      },
      {
        label: '2. Prove the maximum k is attained by a unique integer j* ∈ I',
        whyMove:
          'Test whether two distinct integers $j_1 < j_2$ in $I$ can tie at the maximum valuation $k$: writing them as odd multiples $2^k u_1 < 2^k u_2$ forces an even integer $u_1 + 1$ strictly between them, placing a multiple of $2^{k+1}$ inside the contiguous block $I$.',
        lines: [
          {
            math: 'j_1, j_2 \\in I,\\; j_1 < j_2,\\; v_2(j_1) = v_2(j_2) = k \\implies j_1 = 2^k u_1,\\; j_2 = 2^k u_2 \\quad (u_1 < u_2 \\text{ odd})',
            reason: 'Suppose two distinct elements of $I$ attain the maximum valuation $k$, so their $2$-free cofactors $u_1, u_2$ are odd.',
          },
          {
            math: 'j_{\\text{mid}} := 2^k(u_1 + 1); \\qquad u_1 < u_2 \\text{ odd} \\implies u_1 < u_1 + 1 < u_2 \\implies j_{\\text{mid}} \\in (j_1, j_2) \\subset I',
            reason: 'Because $I$ is an interval of consecutive integers, the midpoint $j_{\\text{mid}}$ lies inside $I$.',
          },
          {
            math: 'u_1 \\text{ odd} \\implies 2 \\mid (u_1 + 1) \\implies v_2(j_{\\text{mid}}) \\ge k + 1 > k \\; (\\bot) \\implies \\exists!\\, j^* \\in I \\text{ with } v_2(j^*) = k',
            reason: 'The even factor $u_1 + 1$ adds at least one more power of $2$, contradicting maximality of $k$ and proving uniqueness of $j^*$.',
            highlight: true,
          },
        ],
        math: [
          'j_1 = 2^k u_1 < 2^k u_2 = j_2 \\; (u_1, u_2 \\text{ odd}) \\implies u_2 \\ge u_1 + 2',
          'j_{\\text{mid}} := 2^k(u_1 + 1) \\implies j_{\\text{mid}} \\in (j_1, j_2) \\subset I \\;\\land\\; v_2(j_{\\text{mid}}) \\ge k + 1 \\; (\\bot)',
        ],
        note: 'Because $u_1 + 1$ is even and sits strictly between $u_1$ and $u_2$, the midpoint $j_{\\text{mid}}$ lies inside the contiguous interval $I$ with strictly higher $2$-adic valuation, contradicting the maximality of $k$.',
        isKeyManipulation: true,
        tag: 'unique-jstar',
        chips: [{ text: 'Midpoint $2^k(u_1+1) \\in I$ has $v_2 \\ge k+1$', tone: 'red', tag: 'unique-jstar' }],
      },
      {
        label: '3. Apply the Unique Minimum Principle (Lem 8.4) at the prime 2',
        whyMove:
          'Pass to reciprocals via $v_2(1/j) = -v_2(j)$: the unique maximizer $j^*$ becomes the unique minimizer with negative $2$-adic valuation $-k$, so Lem 8.4 proves $S(m, n) \\notin \\mathbb{Z}$ immediately.',
        lines: [
          {
            math: 'v_2\\!\\left(\\frac{1}{j^*}\\right) = -k < -v_2(j) = v_2\\!\\left(\\frac{1}{j}\\right) \\qquad (\\forall j \\in I \\setminus \\{j^*\\})',
            reason: 'Every other denominator $j \\neq j^*$ in $I$ satisfies $v_2(j) \\le k - 1$, giving $v_2(1/j) \\ge -(k - 1) > -k$.',
          },
          {
            math: 'v_2\\bigl(S(m, n)\\bigr) = v_2\\!\\left(\\frac{1}{j^*}\\right) = -k < 0 \\implies S(m, n) \\notin \\mathbb{Z}_{(2)} \\implies S(m, n) \\notin \\mathbb{Z}',
            reason: 'Apply the Unique Minimum Principle (Lem 8.4) and Def 8.1(d): a negative $2$-adic valuation rules out integrality.',
            highlight: true,
          },
        ],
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
      'In (a), set $e = v_p(n + 1)$, inspect the $e$ lowest base-$p$ digits of $n$, and use Theorem 8.6 to show $n + n$ produces at least $e$ carries. In (b), relate $S_2(n)$ to $S_2(n + 1)$ using $v_2\\binom{2n}{n} = S_2(n)$ to simplify $v_2(C_n)$.',
    keyIdea:
      'In (a), set $e = v_p(n + 1)$: the congruence $n \\equiv -1 \\pmod{p^e}$ forces the $e$ lowest base-$p$ digits of $n$ to equal $p - 1$, producing at least $e$ carries in $n + n$. In (b), subtracting $1$ from $n + 1$ flips $1$ bit and $e$ trailing zeros, simplifying $v_2(C_n)$ directly to $S_2(n + 1) - 1$.',
    steps: [
      {
        label: '1. Part (a): e = vₚ(n + 1) forces e rightmost base-p digits of n to be p − 1',
        whyMove:
          'To prove $C_n = \\frac{1}{n+1}\\binom{2n}{n} \\in \\mathbb{Z}$ purely from Kummer’s Theorem (Thm 8.6), fix any prime $p$ and show $v_p\\!\\binom{2n}{n} \\ge v_p(n + 1)$. Translating $p^e \\mid (n + 1)$ into base $p$ exposes $e$ trailing digits $n_i$ equal to $p - 1$ inside $n$.',
        lines: [
          {
            math: 'e := v_p(n + 1); \\qquad e = 0 \\implies v_p\\!\\binom{2n}{n} \\ge 0 = e \\text{ automatically}',
            reason: 'Any prime not dividing $n + 1$ already satisfies $v_p(C_n) = v_p\\!\\binom{2n}{n} \\ge 0$.',
          },
          {
            math: 'e \\ge 1 \\implies p^e \\mid (n + 1) \\iff n \\equiv p^e - 1 = \\sum_{i=0}^{e-1} (p - 1)p^i \\pmod{p^e}',
            reason: 'Subtracting $1$ from $p^e$ produces $e$ consecutive maximum base-$p$ digits $p - 1$.',
          },
          {
            math: 'n_0 = n_1 = \\dots = n_{e-1} = p - 1 \\qquad (\\text{lowest } e \\text{ base-}p \\text{ digits of } n)',
            reason: 'Reducing modulo $p^e$ fixes the rightmost $e$ base-$p$ digits of $n$ to equal $p - 1$.',
            highlight: true,
          },
        ],
        math: ['e := v_p(n + 1) \\ge 1 \\implies p^e \\mid n + 1 \\iff n \\equiv -1 \\pmod{p^e} \\implies n_0 = n_1 = \\dots = n_{e-1} = p - 1 \\text{ in base } p'],
        note: 'When $e = 0$, the inequality $v_p\\!\\binom{2n}{n} \\ge 0$ holds automatically; when $e \\ge 1$, $p^e \\mid (n + 1)$ forces the lowest $e$ base-$p$ digits of $n$ to equal $p - 1$, ensuring a carry in each of those positions.',
        tag: 'max-digits',
        chips: [{ text: 'Low $e$ digits of $n$ equal $p - 1$', tone: 'blue', tag: 'max-digits' }],
      },
      {
        label: '2. Count ≥ e carries in n + n to prove Cₙ ∈ ℤ via Kummer',
        whyMove:
          'Apply Kummer’s Theorem (Thm 8.6) to $\\binom{2n}{n} = \\binom{n + n}{n}$: because every base-$p$ digit of $n$ in positions $0$ through $e - 1$ equals $p - 1$, doubling $n$ overflows every one of those $e$ columns.',
        lines: [
          {
            math: '\\text{Position } 0: \\quad (p - 1) + (p - 1) = 2p - 2 \\ge p \\quad (\\text{since } p \\ge 2) \\implies \\text{carry } 1',
            reason: 'Even at $p = 2$, $1 + 1 = 2 \\ge 2$ triggers a carry of $1$ out of position $0$.',
          },
          {
            math: '\\text{Positions } 1 \\le i \\le e - 1: \\quad (p - 1) + (p - 1) + 1 = 2p - 1 \\ge p \\implies \\text{carry } 1',
            reason: 'Inductively, the incoming carry keeps every column $1 \\le i \\le e - 1$ overflowing to $2p - 1 \\ge p$.',
          },
          {
            math: 'v_p\\!\\binom{2n}{n} = \\#\\{\\text{base-}p\\text{ carries in } n + n\\} \\ge e = v_p(n + 1) \\; (\\forall p) \\xrightarrow{\\text{Thm 8.2(2)}} C_n = \\frac{1}{n + 1}\\binom{2n}{n} \\in \\mathbb{Z}',
            reason: 'Kummer’s carry count gives $v_p(C_n) \\ge 0$ for every prime $p$, proving $C_n$ is an integer for all $n \\ge 0$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Pos } 0: \\; (p-1)+(p-1) = 2p - 2 \\ge p \\; (\\text{carry } 1); \\qquad \\text{Pos } 1 \\le i \\le e - 1: \\; 2(p-1) + 1 = 2p - 1 \\ge p \\; (\\text{carry } 1)',
          '\\xrightarrow{\\text{Thm 8.6}} v_p\\!\\binom{2n}{n} \\ge e = v_p(n + 1) \\; (\\forall p) \\implies C_n \\in \\mathbb{Z}',
        ],
        note: 'Every prime $p$ satisfies $v_p(C_n) \\ge 0$, proving $C_n \\in \\mathbb{Z}$ directly from Kummer’s carry characterization.',
        isKeyManipulation: true,
        tag: 'kum-cat-int',
        chips: [{ text: '$v_p\\binom{2n}{n} \\ge v_p(n+1) \\implies C_n \\in \\mathbb{Z}$', tone: 'green', tag: 'kum-cat-int' }],
      },
      {
        label: '3. Part (b): Relate S₂(n) to S₂(n + 1) to get v₂(Cₙ) = S₂(n + 1) − 1',
        whyMove:
          'For Part (b), combine $v_2\\!\\binom{2n}{n} = S_2(n)$ (WE 8.16(b)) with $e = v_2(n + 1)$: splitting off the lowest $1$-bit $2^e$ of $n + 1$ separates both $n + 1$ and $n$ into disjoint binary ranges so $e$ cancels identically.',
        lines: [
          {
            math: 'e := v_2(n + 1) \\ge 0 \\implies 2^{e+1} \\mid (n + 1 - 2^e), \\qquad n + 1 = (n + 1 - 2^e) + 2^e, \\qquad n = (n + 1 - 2^e) + (2^e - 1)',
            reason: 'The high part $n + 1 - 2^e$ uses only bits $\\ge e + 1$, disjoint from both $2^e$ (bit $e$) and $2^e - 1$ (bits $0, \\dots, e - 1$).',
          },
          {
            math: 'S_2(n + 1) = S_2(n + 1 - 2^e) + 1, \\qquad S_2(n) = S_2(n + 1 - 2^e) + e \\implies S_2(n) - e = S_2(n + 1) - 1',
            reason: 'Comparing the two non-overlapping bit decompositions cancels the high bits and turns $S_2(n) - e$ into $S_2(n + 1) - 1$.',
          },
          {
            math: 'v_2(C_n) = v_2\\!\\binom{2n}{n} - v_2(n + 1) = S_2(n) - e = S_2(n + 1) - 1 \\qquad (\\text{valid at } n = 0 \\text{ too})',
            reason: 'Apply WE 8.16(b) ($v_2\\!\\binom{2n}{n} = S_2(n)$ for $n \\ge 1$), and check $n = 0$ directly ($e = 0$, $C_0 = 1$, $v_2(C_0) = 0 = S_2(1) - 1$).',
          },
          {
            math: 'C_n \\text{ odd} \\iff v_2(C_n) = 0 \\iff S_2(n + 1) = 1',
            reason: 'By the exact valuation $v_2(C_n) = S_2(n + 1) - 1$, $C_n$ is odd precisely when $n + 1$ has binary digit sum $1$.',
          },
          {
            math: 'S_2(n + 1) = 1 \\iff n + 1 = 2^e \\iff n = 2^e - 1 \\qquad (e \\in \\mathbb{Z}_{\\ge 0})',
            reason: 'A positive integer has a single $1$-bit in binary if and only if it is a power of $2$, giving $n \\in \\{0, 1, 3, 7, 15, \\dots\\}$.',
            highlight: true,
          },
        ],
        math: [
          'e := v_2(n + 1) \\implies S_2(n + 1) = S_2(n + 1 - 2^e) + 1, \\qquad S_2(n) = S_2(n + 1 - 2^e) + e',
          'v_2(C_n) = v_2\\!\\binom{2n}{n} - v_2(n + 1) = S_2(n) - e = S_2(n + 1) - 1 = 0 \\iff S_2(n + 1) = 1 \\iff n = 2^e - 1 \\; (e \\ge 0)',
        ],
        note: 'Because $n + 1 - 2^e$ uses only bits $\\ge e + 1$ while $2^e$ sits at bit $e$ and $2^e - 1$ fills bits $0, \\dots, e - 1$, we get $S_2(n) - e = S_2(n + 1) - 1$.\n\nThis holds even at $n = 0$, where $e = 0$ and $v_2(C_0) = S_2(1) - 1 = 0$. Hence $C_n$ is odd if and only if $n \\in \\{0, 1, 3, 7, 15, \\dots\\}$.',
        isKeyManipulation: true,
        tag: 'cat-odd',
        chips: [{ text: '$v_2(C_n) = S_2(n+1) - 1 \\implies C_n$ odd $\\iff n = 2^e - 1$', tone: 'gold', tag: 'cat-odd' }],
      },
    ],
    takeaway:
      'Splitting $n + 1$ at its lowest $1$-bit $2^e$ yields $S_2(n) - e = S_2(n + 1) - 1$, giving the exact Catalan valuation $v_2(C_n) = S_2(n + 1) - 1$.',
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
      'Take the smallest prime factor $p \\mid n$: because $\\gcd(n, p - 1) = 1$, $\\operatorname{ord}_p(2) \\mid \\gcd(2n, p - 1) = 2$ forces $p = 3$. Then odd-prime sum LTE caps $v_3(n) = 1$, and repeating the smallest-prime argument on $n/3$ eliminates $n/3 > 1$.',
    steps: [
      {
        label: '1. Pin down the smallest prime factor p = 3 via the order argument',
        whyMove:
          'Check $n = 1$ first, then for $n \\ge 2$ invoke the classic smallest-prime-factor strategy: picking the smallest prime $p \\mid n$ forces $\\gcd(n, p - 1) = 1$, which narrows $\\operatorname{ord}_p(2) \\mid \\gcd(2n, p - 1)$ down to $2$ and locks $p = 3$.',
        lines: [
          {
            math: 'n = 1: \\; 1^2 \\mid (2^1 + 1) = 3 \\; (\\text{valid}); \\qquad n \\ge 2: \\; 2^n + 1 \\text{ odd} \\implies n \\text{ odd}',
            reason: 'Verify $n = 1$ directly; for $n \\ge 2$, $n^2 \\mid (2^n + 1)$ requires $n$ to be odd, so its smallest prime divisor satisfies $p \\ge 3$.',
          },
          {
            math: 'p \\mid n \\mid (2^n + 1) \\implies 2^n \\equiv -1 \\pmod{p} \\implies 2^{2n} \\equiv 1 \\pmod{p}, \\qquad 2^{p-1} \\equiv 1 \\pmod{p}',
            reason: 'Squaring $2^n \\equiv -1 \\pmod{p}$ and applying Fermat’s Little Theorem (Thm 5.1) gives two periods of $2 \\pmod{p}$.',
          },
          {
            math: 'p \\text{ smallest prime dividing } n \\implies \\gcd(n, p - 1) = 1; \\qquad 2 \\mid (p - 1) \\implies \\gcd(2n, p - 1) = 2',
            reason: 'Every prime factor of $p - 1$ is strictly smaller than $p$ and hence cannot divide $n$, while $p - 1$ is even.',
          },
          {
            math: 'd := \\operatorname{ord}_p(2): \\quad d \\mid \\gcd(2n, p - 1) = 2,\\; d \\nmid n \\implies d = 2 \\implies p \\mid (2^2 - 1) = 3 \\implies p = 3',
            reason: 'Since $2^n \\equiv -1 \\not\\equiv 1 \\pmod{p}$ (as $p$ is odd), $d \\nmid n$ rules out $d = 1$, forcing $d = 2$ and $p = 3$.',
            highlight: true,
          },
        ],
        math: [
          'n \\ge 2 \\text{ odd},\\; p \\text{ smallest prime } \\mid n \\implies 2^n \\equiv -1 \\pmod{p},\\; 2^{2n} \\equiv 1 \\pmod{p},\\; \\gcd(n, p - 1) = 1 \\implies \\gcd(2n, p - 1) = 2',
          'd := \\operatorname{ord}_p(2): \\quad d \\mid \\gcd(2n, p - 1) = 2,\\; d \\nmid n \\implies d = 2',
          '\\operatorname{ord}_p(2) = 2 \\implies p \\mid (2^2 - 1) = 3 \\implies p = 3',
        ],
        note: 'For $n = 1$, $1^2 \\mid 3$ works immediately. For $n \\ge 2$, $2^n + 1$ is odd so $n$ is odd. Let $p$ be the smallest prime divisor of $n$; then $2^n \\equiv -1 \\not\\equiv 1 \\pmod{p}$ and $2^{2n} \\equiv 1 \\pmod{p}$.\n\nBy minimality of $p$, we have $\\gcd(n, p - 1) = 1$, and because $p - 1$ is even, $\\gcd(2n, p - 1) = 2$. Setting $d := \\operatorname{ord}_p(2)$, we get $d \\mid 2$ and $d \\nmid n$, forcing $d = 2$ and $p = 3$.',
        isKeyManipulation: true,
        tag: 'min-p3',
        chips: [{ text: '$\\gcd(n, p-1) = 1 \\implies p = 3$', tone: 'blue', tag: 'min-p3' }],
      },
      {
        label: '2. Cap v₃(n) = 1 via odd-prime sum LTE (Thm 8.9(2))',
        whyMove:
          'Once $3 \\mid n$ and $n$ is odd, all hypotheses of odd-prime sum LTE hold at prime $3$. Comparing $v_3(n^2) = 2v_3(n)$ against $v_3(2^n + 1) = 1 + v_3(n)$ caps $v_3(n)$ at $1$ immediately.',
        lines: [
          {
            math: '3 \\mid n,\\; n \\text{ odd} \\implies v_3(n) \\ge 1, \\qquad 3 \\nmid 2, 1,\\; 3 \\mid (2 + 1)',
            reason: 'Verify every hypothesis of odd-prime sum LTE at prime $3$.',
          },
          {
            math: '2v_3(n) = v_3(n^2) \\le v_3(2^n + 1) \\xrightarrow{\\text{Thm 8.9(2)}} 2v_3(n) \\le v_3(2 + 1) + v_3(n) = 1 + v_3(n)',
            reason: 'Translate $n^2 \\mid (2^n + 1)$ into a $3$-adic inequality and evaluate the right-hand side by sum LTE.',
          },
          {
            math: 'v_3(n) \\le 1 \\text{ and } v_3(n) \\ge 1 \\implies v_3(n) = 1 \\implies \\gcd(6, n/3) = 1',
            reason: 'The bound $2v_3(n) \\le 1 + v_3(n)$ pins $v_3(n) = 1$, leaving $n/3 = 1$ ($n = 3$, valid since $9 \\mid 9$) or $n/3 > 1$.',
            highlight: true,
          },
        ],
        math: ['3 \\mid n,\\; n \\text{ odd} \\implies 2v_3(n) \\le v_3(2^n + 1) = v_3(2 + 1) + v_3(n) = 1 + v_3(n) \\implies v_3(n) = 1,\\; \\gcd(6, n/3) = 1'],
        note: 'Since $n$ is odd and $3 \\mid (2 + 1)$, LTE turns $3^{2v_3(n)} \\mid (2^n + 1)$ into $2v_3(n) \\le 1 + v_3(n)$, forcing $v_3(n) = 1$ and $\\gcd(6, n/3) = 1$.',
        isKeyManipulation: true,
        tag: 'cap-a1',
        chips: [{ text: '$2v_3(n) \\le 1 + v_3(n) \\implies v_3(n) = 1$', tone: 'green', tag: 'cap-a1' }],
      },
      {
        label: '3. Eliminate n/3 > 1 via its smallest prime factor q ≥ 5',
        whyMove:
          'Apply the exact same smallest-prime-factor order argument a second time to the remaining cofactor $n/3$: taking its smallest prime divisor $q \\ge 5$ gives $\\gcd(n/3, q - 1) = 1$, squeezing $\\operatorname{ord}_q(2)$ into divisors of $6$.',
        lines: [
          {
            math: 'n/3 > 1,\\; \\gcd(6, n/3) = 1 \\implies \\text{smallest prime } q \\mid (n/3) \\text{ satisfies } q \\ge 5,\\; \\gcd(n/3, q - 1) = 1',
            reason: 'Every prime factor of $q - 1$ is strictly smaller than $q$, so it cannot divide $n/3$.',
          },
          {
            math: 'q \\mid n \\mid (2^n + 1) \\implies 2^{2n} = 2^{6(n/3)} \\equiv 1 \\pmod{q}, \\qquad 2^{q-1} \\equiv 1 \\pmod{q}',
            reason: 'Write $2n = 6(n/3)$ in $2^{2n} \\equiv 1 \\pmod{q}$ and combine with Fermat’s Little Theorem at $q$.',
          },
          {
            math: '\\operatorname{ord}_q(2) \\mid \\gcd\\bigl(6(n/3), q - 1\\bigr) \\mid 6 \\implies q \\mid (2^6 - 1) = 63 = 3^2 \\cdot 7 \\xrightarrow{q \\ge 5} q = 7',
            reason: 'Since $\\gcd(n/3, q - 1) = 1$, the order divides $6$, forcing $q$ to divide $63$ and leaving $q = 7$ as the sole candidate.',
            highlight: true,
          },
        ],
        math: [
          'n/3 > 1,\\; q \\text{ smallest prime } \\mid (n/3) \\implies 2^{6(n/3)} = 2^{2n} \\equiv 1 \\pmod{q},\\; \\gcd(n/3, q - 1) = 1',
          '\\operatorname{ord}_q(2) \\mid \\gcd\\bigl(6(n/3), q - 1\\bigr) \\mid 6 \\implies q \\mid (2^6 - 1) = 63 \\implies q = 7',
        ],
        note: 'For $n/3 = 1$, $n = 3$ satisfies $3^2 = 9 \\mid 2^3 + 1 = 9$. For $n/3 > 1$, let $q \\ge 5$ be the smallest prime divisor of $n/3$.\n\nSince $q \\mid (2^n + 1)$ implies $2^{2n} = 2^{6(n/3)} \\equiv 1 \\pmod{q}$ and minimality of $q$ gives $\\gcd(n/3, q - 1) = 1$, we obtain $\\operatorname{ord}_q(2) \\mid \\gcd(6(n/3), q - 1) \\mid 6$. Thus $q \\mid (2^6 - 1) = 3^2 \\cdot 7$, and $q \\ge 5$ forces $q = 7$.',
        isKeyManipulation: true,
        tag: 'force-q7',
        chips: [{ text: '$q \\mid 2^6 - 1 = 63 \\implies q = 7$', tone: 'violet', tag: 'force-q7' }],
      },
      {
        label: '4. Rule out q = 7 modulo 7 since 2³ ≡ 1 (mod 7) and 3 | n',
        whyMove:
          'We only used $2^{2n} \\equiv 1 \\pmod{q}$ in Step 3; now test $q = 7$ against the stronger original condition $7 \\mid (2^n + 1)$ using $3 \\mid n$ and $2^3 \\equiv 1 \\pmod{7}$.',
        lines: [
          {
            math: '3 \\mid n \\text{ and } 2^3 = 8 \\equiv 1 \\pmod{7} \\implies 2^n = (2^3)^{n/3} \\equiv 1^{n/3} = 1 \\pmod{7}',
            reason: 'Because $\\operatorname{ord}_7(2) = 3$ divides $n$, $2^n$ is forced to be $1 \\pmod{7}$.',
          },
          {
            math: '2^n + 1 \\equiv 1 + 1 = 2 \\not\\equiv 0 \\pmod{7} \\; (\\bot) \\implies n/3 = 1 \\implies n \\in \\{1, 3\\}',
            reason: 'This contradicts $7 \\mid (2^n + 1)$, eliminating $n/3 > 1$ and confirming $n = 1$ and $n = 3$ as the only solutions.',
            highlight: true,
          },
        ],
        math: ['3 \\mid n,\\; 2^3 \\equiv 1 \\pmod{7} \\implies 2^n + 1 \\equiv 1 + 1 = 2 \\not\\equiv 0 \\pmod{7} \\; (\\bot) \\implies n \\in \\{1, 3\\}'],
        note: 'This contradicts $7 \\mid (2^n + 1)$, so $n/3 = 1$ and the only solutions are $n = 1$ and $n = 3$.',
        isKeyManipulation: true,
        tag: 'kill-7',
        chips: [{ text: 'Only solutions: $n \\in \\{1, 3\\}$', tone: 'gold', tag: 'kill-7' }],
      },
    ],
    takeaway:
      'Taking the smallest prime factor $p \\mid n$ gives $\\gcd(n, p - 1) = 1$, restricting $\\operatorname{ord}_p(2)$ to divisors of $2$ (or $6$ on the cofactor $n/3$), and LTE then bounds the prime-power exponent in $n^2 \\mid (2^n + 1)$.',
    pitfall:
      'Watch for two pitfalls on IMO 1990 Q3. First, verify that $n$ is odd before invoking odd-prime sum LTE to write $v_3(2^n + 1) = 1 + v_3(n)$.\n\nSecond, do not assume Step 3 forces $q \\mid (2^3 + 1) = 9$ instead of $q \\mid (2^6 - 1) = 63$. Because $q$ only satisfies $2^{6(n/3)} \\equiv 1 \\pmod{q}$, you must first isolate $q = 7$ and then rule it out using $2^3 \\equiv 1 \\pmod{7}$.',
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
        whyMove:
          'You cannot apply $p = 5$ sum LTE directly to $3^x + 1$ because $5 \\nmid (3 + 1) = 4$. Reduce modulo $5$ first: $3^x \\equiv -1 \\pmod{5}$ fixes $x \\equiv 2 \\pmod{4}$, which simultaneously caps $y = 1$ by the even-$n$ sum rule (Thm 8.10(4)) and writes $3^x + 1 = 9^k + 1$ with odd $k$.',
        lines: [
          {
            math: 'z \\ge 1 \\implies 3^x \\equiv -1 \\equiv 4 \\pmod{5}; \\qquad 3^1 \\equiv 3,\\; 3^2 \\equiv 4,\\; 3^3 \\equiv 2,\\; 3^4 \\equiv 1 \\pmod{5}',
            reason: 'Cycle the powers of $3 \\pmod{5}$ to locate the exact residue class of $x$ modulo $4$.',
          },
          {
            math: 'x \\equiv 2 \\pmod{4} \\implies x = 2k \\qquad (k \\in \\mathbb{Z}_{>0},\\; k \\text{ odd})',
            reason: 'Every integer congruent to $2 \\pmod{4}$ is twice an odd positive integer $k$.',
          },
          {
            math: 'x \\text{ even} \\implies 3^x + 1 = (3^k)^2 + 1 \\equiv 1 + 1 = 2 \\pmod{4} \\xrightarrow{\\text{Thm 8.10(4)}} y = v_2(3^x + 1) = 1',
            reason: 'Apply the even-$n$ $p = 2$ sum rule: the sum of an even power of $3$ and $1$ has $v_2$ equal to $1$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Substitute $x = 2k$ and $y = 1$ to rewrite the equation as $9^k + 1^k = 2 \\cdot 5^z$: since $5 \\mid (9 + 1)$ and $k$ is odd, odd-prime sum LTE applies cleanly and turns $5^z$ into a linear bound in $k$.',
        lines: [
          {
            math: 'p = 5 \\text{ odd},\\; 5 \\nmid 9, 1,\\; 5 \\mid (9 + 1) = 10,\\; k \\text{ odd} \\xrightarrow{\\text{Thm 8.9(2)}} z = v_5(9^k + 1^k) = v_5(10) + v_5(k) = 1 + v_5(k)',
            reason: 'Verify all four hypotheses of odd-prime sum LTE at $p = 5$ to pin down $z = 1 + v_5(k)$.',
          },
          {
            math: '5^{v_5(k)} \\mid k \\implies 5^{v_5(k)} \\le k \\implies 9^k + 1 = 2^1 \\cdot 5^{1 + v_5(k)} = 10 \\cdot 5^{v_5(k)} \\le 10k',
            reason: 'Substitute $y = 1$ and $z = 1 + v_5(k)$ and bound $5^{v_5(k)}$ above by $k$ itself.',
            highlight: true,
          },
        ],
        math: ['5 \\mid 9 + 1 = 10,\\; 5 \\nmid 9, 1,\\; k \\text{ odd} \\xrightarrow{\\text{Thm 8.9(2)}} z = v_5(9^k + 1) = v_5(10) + v_5(k) = 1 + v_5(k)'],
        note: 'Since $5^{v_5(k)} \\le k$, this bounds $9^k + 1$ linearly in $k$: $9^k + 1 = 2^1 \\cdot 5^{1 + v_5(k)} \\le 10k$.',
        isKeyManipulation: true,
        tag: 'lte-p5',
        chips: [{ text: '$z = 1 + v_5(k) \\implies 9^k + 1 \\le 10k$', tone: 'green', tag: 'lte-p5' }],
      },
      {
        label: '3. Rule out odd k ≥ 3 by growth (or Zsigmondy) to lock (2, 1, 1)',
        whyMove:
          'Compare the exponential left-hand side $9^k + 1$ with the linear cap $10k$ across odd integers $k$: equality holds at $k = 1$, while for $k \\ge 3$ exponential growth (or Zsigmondy’s Sum Form, avoiding the sole exception $(2, 1, 3)$) closes the proof.',
        lines: [
          {
            math: 'k = 1 \\implies 9^1 + 1 = 10 = 2^1 \\cdot 5^1 \\implies (x, y, z) = (2, 1, 1)',
            reason: 'Verify the minimal odd value $k = 1$, which gives the solution $(2, 1, 1)$.',
          },
          {
            math: 'k = 3: \\; 9^3 + 1 = 730 > 30; \\qquad 9^{k+2} + 1 = 81(9^k + 1) - 80 > 810k - 80 > 10(k + 2) \\; (k \\ge 3)',
            reason: 'Induction shows $9^k + 1 > 10k$ for every odd $k \\ge 3$ (or Thm 8.11(2) gives a primitive prime $p \\nmid 10$ since $(9, 1, k) \\neq (2, 1, 3)$).',
          },
          {
            math: '\\text{Unique solution: } (x, y, z) = (2, 1, 1)',
            reason: 'No odd $k \\ge 3$ survives the bound, leaving $(2, 1, 1)$ as the sole positive integer triple.',
            highlight: true,
          },
        ],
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
        whyMove:
          'To build a number $n \\mid (2^n + 1)$ with $2000$ distinct prime factors, strengthen the claim into an inductive invariant carrying oddness and $3 \\mid n_k$: keeping $3 \\mid n_k$ ensures that multiplying by $3p$ later adds only the single new prime $p$.',
        lines: [
          {
            math: '\\text{Claim for } k \\ge 1: \\; \\exists\\, n_k \\in \\mathbb{Z}_{>0} \\text{ odd with } 3 \\mid n_k,\\; \\omega(n_k) = k,\\; \\text{and } n_k \\mid (2^{n_k} + 1)',
            reason: 'State the strengthened induction hypothesis for $k$, where $\\omega(n_k)$ counts the distinct prime divisors of $n_k$.',
          },
          {
            math: 'k = 1: \\; n_1 = 3 \\text{ is odd},\\; 3 \\mid 3,\\; \\omega(3) = 1,\\; 3 \\mid (2^3 + 1) = 9',
            reason: 'Check all four clauses at $n_1 = 3$ to anchor the induction.',
            highlight: true,
          },
        ],
        math: ['\\text{Claim for } k \\ge 1: \\; \\exists\\text{ odd } n_k \\ge 3 \\text{ with } 3 \\mid n_k,\\; \\omega(n_k) = k,\\; n_k \\mid 2^{n_k} + 1; \\qquad k = 1: \\; n_1 = 3 \\mid 2^3 + 1 = 9 \\; \\checkmark'],
        note: 'Here $\\omega(n_k) = k$ counts distinct prime factors; the inductive invariant starts cleanly at $n_1 = 3$, since $3 \\mid (2^3 + 1) = 9$ and $\\omega(3) = 1$.',
        tag: 'ind-claim',
        chips: [{ text: 'Base: $n_1 = 3 \\mid 2^3 + 1 = 9$', tone: 'blue', tag: 'ind-claim' }],
      },
      {
        label: '2. Pin v₃(M) = 1 for the cubing cofactor M via LTE at p = 3',
        whyMove:
          'Given $n_k$, triple the exponent to form $2^{3n_k} + 1 = (2^{n_k} + 1)M$: we need a prime divisor $p > 3$ of the cofactor $M$. Use odd-prime sum LTE at prime $3$ to prove $v_3(M) = 1$, preventing $M$ from collapsing into a pure power of $3$.',
        lines: [
          {
            math: 'M := \\frac{2^{3n_k} + 1}{2^{n_k} + 1} = 2^{2n_k} - 2^{n_k} + 1 = (2^{n_k} + 1)^2 - 3(2^{n_k} + 1) + 3 \\ge 57',
            reason: 'Factor $(2^{n_k})^3 + 1$ and rewrite $M$ in powers of $2^{n_k} + 1$; since $2^{n_k} \\ge 8$, $M \\ge 57$ is odd.',
          },
          {
            math: '3 \\nmid 2, 1,\\; 3 \\mid (2 + 1),\\; 3n_k \\text{ odd} \\xrightarrow{\\text{Thm 8.9(2)}} v_3(2^{3n_k} + 1) = 1 + v_3(3n_k) = v_3(2^{n_k} + 1) + 1',
            reason: 'Apply odd-prime sum LTE at prime $3$ to both $2^{3n_k} + 1$ and $2^{n_k} + 1$: tripling the exponent raises $v_3$ by $1$.',
          },
          {
            math: 'v_3(M) = v_3(2^{3n_k} + 1) - v_3(2^{n_k} + 1) = 1 \\implies \\frac{M}{3} \\ge 19 > 1 \\text{ is odd and } 3 \\nmid \\frac{M}{3}',
            reason: 'Because $3 \\parallel M$ and $M \\ge 57$ is odd, the integer $M/3 > 1$ has at least one prime divisor $p > 3$.',
            highlight: true,
          },
        ],
        math: [
          'M := \\frac{2^{3n_k} + 1}{2^{n_k} + 1} = 2^{2n_k} - 2^{n_k} + 1 = (2^{n_k} + 1)^2 - 3(2^{n_k} + 1) + 3 \\ge 57 > 3',
          '9 \\mid (2^{n_k} + 1),\\; v_3(2^{3n_k} + 1) = v_3(2^{n_k} + 1) + 1 \\implies v_3(M) = 1 \\implies M/3 > 1 \\text{ odd, } 3 \\nmid M/3',
        ],
        note: 'Since $3 \\mid n_k$ and $n_k$ is odd, $9 = 2^3 + 1 \\mid (2^{n_k} + 1)$, $M \\ge 57$ is odd, and odd-prime sum LTE (Thm 8.9(2)) pins $3 \\parallel M$. Thus $M/3 \\ge 19 > 1$ is odd and coprime to $3$, so it has at least one prime divisor $p > 3$.',
        isKeyManipulation: true,
        tag: 'cofactor-m',
        chips: [{ text: '$v_3(M) = 1 \\implies \\exists\\text{ prime } p > 3 \\mid M$', tone: 'green', tag: 'cofactor-m' }],
      },
      {
        label: '3. Verify p is brand-new: Euclidean gcd = 3 forces p ∤ nₖ',
        whyMove:
          'To guarantee $\\omega(n_{k+1}) = k + 1$, prove that our prime $p > 3$ dividing $M$ does not already divide $n_k$. Computing $\\gcd(M, 2^{n_k} + 1)$ by Euclidean reduction shows the two factors share only the prime $3$.',
        lines: [
          {
            math: '\\gcd(M,\\; 2^{n_k} + 1) = \\gcd\\bigl((2^{n_k} + 1)^2 - 3(2^{n_k} + 1) + 3,\\; 2^{n_k} + 1\\bigr) = \\gcd(3,\\; 2^{n_k} + 1) = 3',
            reason: 'Reduce modulo $2^{n_k} + 1$ via Lem 1.9 and use $3 \\mid (2^{n_k} + 1)$ (since $n_k$ is odd).',
          },
          {
            math: 'p > 3,\\; p \\mid M \\implies p \\nmid (2^{n_k} + 1); \\qquad n_k \\mid (2^{n_k} + 1) \\implies p \\nmid n_k',
            reason: 'Since $p > 3$ cannot divide $\\gcd(M, 2^{n_k} + 1) = 3$, it misses $2^{n_k} + 1$ and therefore misses its divisor $n_k$.',
            highlight: true,
          },
        ],
        math: ['\\gcd(M, 2^{n_k} + 1) = \\gcd\\bigl((2^{n_k}+1)^2 - 3(2^{n_k}+1) + 3,\\; 2^{n_k} + 1\\bigr) = \\gcd(3, 2^{n_k} + 1) = 3 \\implies p \\nmid 2^{n_k} + 1 \\implies p \\nmid n_k'],
        note: 'Because $p > 3$ divides $M$, $p$ cannot divide $2^{n_k} + 1$, and since $n_k \\mid (2^{n_k} + 1)$, $p$ cannot divide $n_k$ either.',
        isKeyManipulation: true,
        tag: 'fresh-p',
        chips: [{ text: '$\\gcd(M, 2^{n_k}+1) = 3 \\implies p \\nmid n_k$', tone: 'violet', tag: 'fresh-p' }],
      },
      {
        label: '4. Step nₖ₊₁ = 3pnₖ to lift divisibility and set k = 2000',
        whyMove:
          'Set $n_{k+1} = 3p\\,n_k$ rather than $p\\,n_k$: keeping the factor $3$ ensures $3n_k$ divides $2^{3n_k} + 1$ alongside the coprime prime $p$, and since $p$ is odd, $(2^{3n_k} + 1)$ then divides $(2^{3n_k})^p + 1 = 2^{n_{k+1}} + 1$.',
        lines: [
          {
            math: 'n_{k+1} := 3p\\,n_k; \\qquad 3 \\mid n_k \\text{ and } p \\nmid n_k \\implies \\omega(n_{k+1}) = \\omega(n_k) + 1 = k + 1',
            reason: 'Because $3$ already divides $n_k$ and $p > 3$ is fresh, $n_{k+1}$ is odd, divisible by $3$, and adds one new prime.',
          },
          {
            math: 'n_k \\mid (2^{n_k} + 1) \\text{ and } 3 \\mid M \\implies 3n_k \\mid (2^{n_k} + 1)M = 2^{3n_k} + 1; \\qquad p \\mid M \\mid (2^{3n_k} + 1)',
            reason: 'Multiply the induction hypothesis $n_k \\mid (2^{n_k} + 1)$ by $3 \\mid M$, while $p$ also divides $M$.',
          },
          {
            math: '\\gcd(3n_k, p) = 1 \\xrightarrow{\\text{Thm 1.8(c)}} n_{k+1} = 3p\\,n_k \\mid (2^{3n_k} + 1) \\mid (2^{3n_k})^p + 1 = 2^{n_{k+1}} + 1',
            reason: 'Combine the coprime divisors $3n_k$ and $p$, then use $(2^{3n_k} + 1) \\mid ((2^{3n_k})^p + 1)$ for odd $p$ to complete the induction step and set $k = 2000$.',
            highlight: true,
          },
        ],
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
