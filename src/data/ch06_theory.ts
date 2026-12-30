import type { ProofItemData } from './types';

export const CH06_THEORY_ITEMS: ProofItemData[] = [
  {
    id: 'def-6.1',
    chapter: 6,
    badge: 'Def 6.1',
    title: 'Arithmetic and Divisor Functions',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 209,
    statement:
      'Throughout Chapter 6, $\\mathbb{N} := \\mathbb{Z}_{>0} = \\{1, 2, 3, \\dots\\}$ denotes the positive integers. An **arithmetic function** is any function $f : \\mathbb{N} \\to \\mathbb{C}$ (most often taking integer or real values). For each $n \\in \\mathbb{Z}_{>0}$, the **classical divisor functions** are defined over all positive divisors $d \\mid n$ by: (1) $\\tau(n) = d(n) = \\sum_{d \\mid n} 1$, the number of positive divisors of $n$; (2) $\\sigma(n) = \\sum_{d \\mid n} d$, the sum of all positive divisors of $n$; (3) $\\sigma_k(n) = \\sum_{d \\mid n} d^k$ for any real or complex $k$, so $\\tau(n) = \\sigma_0(n)$ and $\\sigma(n) = \\sigma_1(n)$; (4) the aliquot sum $s(n) = \\sigma(n) - n = \\sum_{d \\mid n,\\, d < n} d$; (5) $\\omega(n) = \\sum_{p \\mid n} 1$ (distinct prime factors) and $\\Omega(n) = \\sum_{p^a \\parallel n} a$ (prime factors counted with multiplicity).',
    keyIdea:
      'Every divisor sum packages multiplicative prime-factor information into a single arithmetic function; $\\tau = \\sigma_0$ and $\\sigma = \\sigma_1$ are special cases of the power-sum family $\\sigma_k$.',
    steps: [
      {
        label: '1. Arithmetic functions as sequences on ℕ',
        math: ['f : \\mathbb{N} \\to \\mathbb{C}, \\qquad \\text{e.g. } \\mathbf{1}(n)=1,\\; \\operatorname{id}(n)=n,\\; \\varepsilon(n)=\\begin{cases} 1 & (n=1) \\\\ 0 & (n>1) \\end{cases}'],
        note: 'Unlike real-variable calculus functions, arithmetic functions depend on the multiplicative structure (prime factorization) of $n$ rather than its size alone.',
        tag: 'arith-fn',
        chips: [{ text: '$f : \\mathbb{N} \\to \\mathbb{C}$', tone: 'blue', tag: 'arith-fn' }],
      },
      {
        label: '2. Power-sum family σₖ(n) unifies τ and σ',
        math: ['\\sigma_k(n) = \\sum_{d \\mid n} d^k, \\qquad \\tau(n) = \\sigma_0(n) = \\sum_{d \\mid n} 1, \\qquad \\sigma(n) = \\sigma_1(n) = \\sum_{d \\mid n} d'],
        note: 'All sums range strictly over positive divisors $d \\ge 1$ of $n$ (negative divisors are excluded by convention); at $n = 1$ this gives $\\tau(1) = \\sigma(1) = \\sigma_k(1) = 1$, while $k = -1$ gives the reciprocal divisor sum $\\sigma_{-1}(n) = \\sigma(n)/n$.',
        isKeyManipulation: true,
        tag: 'sigma-k',
        chips: [
          { text: '$\\tau(n) = \\sigma_0(n)$', tone: 'green', tag: 'sigma-k' },
          { text: '$\\sigma(n) = \\sigma_1(n)$', tone: 'gold', tag: 'sigma-k' },
        ],
      },
      {
        label: '3. Aliquot sum and prime-factor counters ω, Ω',
        math: ['s(n) = \\sigma(n) - n, \\qquad \\omega(n) = \\sum_{p \\mid n} 1, \\qquad \\Omega(n) = \\sum_{p^a \\parallel n} a'],
        note: 'For $n = 12 = 2^2 \\cdot 3$: divisors are $\\{1,2,3,4,6,12\\}$, so $\\tau(12) = 6$, $\\sigma(12) = 28$, $s(12) = 16$, $\\omega(12) = 2$, and $\\Omega(12) = 3$.',
        tag: 'omega-Omega',
        chips: [
          { text: '$\\omega(12)=2,\\;\\Omega(12)=3$', tone: 'violet', tag: 'omega-Omega' },
          { text: '$\\tau(12)=6,\\;\\sigma(12)=28$', tone: 'ink', tag: 'omega-Omega' },
        ],
      },
    ],
    takeaway:
      'Always keep the distinction sharp: $\\omega(n)$ counts distinct primes, $\\Omega(n)$ counts with multiplicity, and $s(n) = \\sigma(n) - n$ excludes $n$ itself.',
    pitfall:
      'At $n = 1$, the empty prime factorization gives $\\omega(1) = \\Omega(1) = 0$, while $\\tau(1) = \\sigma(1) = \\sigma_k(1) = 1$ and $s(1) = 0$.',
  },
  {
    id: 'thm-6.2',
    chapter: 6,
    badge: 'Thm 6.2',
    title: 'Prime-Power Product Formulas for τ, σ, and σₖ',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 210,
    statement:
      'Let $n > 1$ have canonical prime factorization $n = p_1^{e_1} p_2^{e_2} \\cdots p_r^{e_r}$ with distinct primes $p_i$ and integers $e_i \\ge 1$. Then: (1) $\\tau(n) = \\prod_{i=1}^r (e_i + 1)$; (2) $\\sigma(n) = \\prod_{i=1}^r \\frac{p_i^{e_i + 1} - 1}{p_i - 1}$; (3) for every real $k \\ne 0$ (or complex $k$ with $p_i^k \\ne 1$ for all $i$), $\\sigma_k(n) = \\prod_{i=1}^r \\frac{p_i^{k(e_i + 1)} - 1}{p_i^k - 1}$ (and if $p_i^k = 1$, the $i$-th factor equals $e_i + 1$). In particular, $\\tau(p^e) = e + 1$ and $\\sigma(p^e) = 1 + p + \\cdots + p^e = \\frac{p^{e+1} - 1}{p - 1}$.',
    keyIdea:
      'By the Fundamental Theorem of Arithmetic, choosing a divisor $d \\mid n$ is equivalent to independently choosing each prime exponent $0 \\le a_i \\le e_i$; expanding the product of geometric sums visits every divisor $d^k$ exactly once.',
    steps: [
      {
        label: '1. Exponent-tuple bijection via FTA',
        math: ['d \\mid n \\iff d = p_1^{a_1} p_2^{a_2} \\cdots p_r^{a_r}, \\qquad 0 \\le a_i \\le e_i \\;\\; (1 \\le i \\le r)'],
        note: 'Unique prime factorization puts the positive divisors of $n$ in bijection with the Cartesian box $\\prod_{i=1}^r \\{0, 1, \\dots, e_i\\}$.',
        tag: 'fta-box',
        chips: [{ text: '$0 \\le a_i \\le e_i$', tone: 'blue', tag: 'fta-box' }],
      },
      {
        label: '2. Count choices for τ(n)',
        math: ['\\tau(n) = \\prod_{i=1}^r |\\{0, 1, \\dots, e_i\\}| = \\prod_{i=1}^r (e_i + 1)'],
        note: 'Each prime $p_i$ independently offers $e_i + 1$ exponent choices. Notably, $\\tau(n)$ depends only on the exponent multiset $\\{e_1, \\dots, e_r\\}$, not on the values of the primes $p_i$.',
        isKeyManipulation: true,
        tag: 'tau-prod',
        chips: [{ text: '$\\tau(n) = \\prod (e_i + 1)$', tone: 'green', tag: 'tau-prod' }],
      },
      {
        label: '3. Distribute product of geometric sums for σₖ(n)',
        math: [
          '\\prod_{i=1}^r \\left(1 + p_i^k + p_i^{2k} + \\cdots + p_i^{k e_i}\\right) = \\sum_{0 \\le a_1 \\le e_1} \\cdots \\sum_{0 \\le a_r \\le e_r} \\left(p_1^{a_1} \\cdots p_r^{a_r}\\right)^k = \\sum_{d \\mid n} d^k',
        ],
        note: 'Expanding the product by the distributive law generates every term $(p_1^{a_1}\\cdots p_r^{a_r})^k = d^k$ uniquely once.',
        isKeyManipulation: true,
        tag: 'dist-prod',
        chips: [{ text: '$\\prod \\sum_{a_i=0}^{e_i} p_i^{ka_i} = \\sigma_k(n)$', tone: 'gold', tag: 'dist-prod' }],
      },
      {
        label: '4. Collapse each finite geometric series',
        math: ['\\sigma_k(n) = \\prod_{i=1}^r \\frac{p_i^{k(e_i + 1)} - 1}{p_i^k - 1} \\quad (p_i^k \\ne 1), \\qquad \\sigma(n) = \\prod_{i=1}^r \\frac{p_i^{e_i + 1} - 1}{p_i - 1}'],
        note: 'Setting $k = 1$ yields the closed-form product for $\\sigma(n)$ (and at $n = 1$, the empty product equals $1$, matching $\\tau(1) = \\sigma_k(1) = 1$). For $n = 360 = 2^3 \\cdot 3^2 \\cdot 5$, $\\tau(360) = 4 \\cdot 3 \\cdot 2 = 24$ and $\\sigma(360) = 15 \\cdot 13 \\cdot 6 = 1170$.',
        tag: 'geo-closed',
        chips: [{ text: '$\\sigma(p^e) = \\frac{p^{e+1}-1}{p-1}$', tone: 'violet', tag: 'geo-closed' }],
      },
    ],
    takeaway:
      'For any problem giving $\\tau(n)$, factor the target $\\tau$-value into factors $\\ge 2$ to recover candidate exponent patterns $(e_1, \\dots, e_r)$; to minimize $n$, assign larger exponents to smaller primes $2, 3, 5, \\dots$.',
    pitfall:
      'Omitting the $+1$ in $\\tau(n) = \\prod(e_i + 1)$ or dropping exponent $e_i = 1$ on bare prime factors skews every count, and plugging $k = 0$ into the geometric quotient $\\frac{p^{k(e+1)} - 1}{p^k - 1}$ divides by $p^0 - 1 = 0$ instead of returning $e + 1$.',
    relations: [
      { kind: 'requires', target: '6/def-6.1' },
    ],
  },
  {
    id: 'thm-6.3',
    chapter: 6,
    badge: 'Thm 6.3',
    title: 'Divisor Pairing, Parity of τ(n), Sum of Reciprocals, and τ(n) < 2√n',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 211,
    bookFigure: 'Fig 6.1 · Hasse Divisor Lattice of n = 36 = 2² · 3²',
    statement:
      'For every positive integer $n \\in \\mathbb{N}$: (1) **Product of divisors**: $\\prod_{d \\mid n} d = n^{\\tau(n)/2}$; (2) **Parity of $\\tau(n)$**: $\\tau(n)$ is odd if and only if $n$ is a perfect square; (3) **Sum of reciprocals**: $\\sum_{d \\mid n} \\frac{1}{d} = \\frac{\\sigma(n)}{n}$; (4) **Universal upper bound**: $\\tau(n) < 2\\sqrt{n}$ for all $n \\ge 1$, with $\\tau(n) \\le 2\\sqrt{n} - 1$ whenever $n$ is a perfect square.',
    keyIdea:
      'The involution $d \\mapsto n/d$ pairs every divisor strictly below $\\sqrt{n}$ with a unique partner strictly above $\\sqrt{n}$, leaving only $d = \\sqrt{n}$ fixed when $n$ is a square.',
    steps: [
      {
        label: '1. Complementary involution d ↔ n/d',
        math: ['d \\longmapsto \\frac{n}{d} \\text{ bijects positive divisors of } n \\text{ onto themselves}, \\qquad \\frac{n}{d} = d \\iff d^2 = n'],
        note: 'As $d$ runs over all positive divisors of $n$, its partner $n/d$ runs over the exact same set in reverse order. A fixed point satisfies $d = n/d \\iff d^2 = n$.',
        tag: 'involution',
        chips: [{ text: '$d \\leftrightarrow n/d$', tone: 'blue', tag: 'involution' }],
      },
      {
        label: '2. Product of all positive divisors via complementary pairing',
        math: ['\\left(\\prod_{d \\mid n} d\\right)^2 = \\left(\\prod_{d \\mid n} d\\right)\\left(\\prod_{d \\mid n} \\frac{n}{d}\\right) = \\prod_{d \\mid n} n = n^{\\tau(n)} \\implies \\prod_{d \\mid n} d = n^{\\tau(n)/2}'],
        note: 'Multiplying the divisor product by its reversed copy collapses every factor to $n$. Taking the positive square root works even when $\\tau(n)$ is odd, because then $n$ is a square so $n^{1/2} \\in \\mathbb{N}$.',
        isKeyManipulation: true,
        tag: 'div-prod',
        chips: [{ text: '$\\prod_{d \\mid n} d = n^{\\tau(n)/2}$', tone: 'green', tag: 'div-prod' }],
      },
      {
        label: '3. Parity of τ(n) and sum of reciprocals',
        math: [
          '\\tau(n) \\text{ odd} \\iff \\text{every prime exponent of } n \\text{ is even} \\iff \\sqrt{n} \\in \\mathbb{N}',
          '\\sum_{d \\mid n} \\frac{1}{d} = \\frac{1}{n} \\sum_{d \\mid n} \\frac{n}{d} = \\frac{1}{n} \\sum_{d\' \\mid n} d\' = \\frac{\\sigma(n)}{n}',
        ],
        note: 'Both the involution (unique fixed point $\\sqrt{n}$) and the prime-power product formula (Thm 6.2(1)) independently confirm $\\tau(n)$ is odd $\\iff n$ is a perfect square. Re-indexing $d\' = n/d$ turns reciprocal sums into $\\sigma(n)/n$.',
        isKeyManipulation: true,
        tag: 'parity-recip',
        chips: [
          { text: '$\\tau(n) \\text{ odd} \\iff n \\text{ square}$', tone: 'gold', tag: 'parity-recip' },
          { text: '$\\sum 1/d = \\sigma(n)/n$', tone: 'violet', tag: 'parity-recip' },
        ],
      },
      {
        label: '4. Universal bound τ(n) < 2√n',
        math: [
          '\\sqrt{n} \\in \\mathbb{N}: \\quad \\bigl|\\{d \\mid n : d < \\sqrt{n}\\}\\bigr| \\le \\sqrt{n} - 1 \\implies \\tau(n) \\le 2(\\sqrt{n}-1) + 1 = 2\\sqrt{n} - 1 < 2\\sqrt{n}',
          '\\sqrt{n} \\notin \\mathbb{N}: \\quad \\bigl|\\{d \\mid n : d < \\sqrt{n}\\}\\bigr| \\le \\lfloor\\sqrt{n}\\rfloor < \\sqrt{n} \\implies \\tau(n) \\le 2\\lfloor\\sqrt{n}\\rfloor < 2\\sqrt{n}',
        ],
        note: 'Every pair $\\{d, n/d\\}$ contains exactly one divisor $d < \\sqrt{n}$, and there are fewer than $\\sqrt{n}$ positive integers below $\\sqrt{n}$.',
        tag: 'two-sqrt',
        chips: [{ text: '$\\tau(n) < 2\\sqrt{n}$', tone: 'red', tag: 'two-sqrt' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Direct Square-Root Pairing Across d < √n (104 NT Cor 1.15–1.16 / MONT Lem 3.1.2)',
        summary: 'Partition divisors directly into below, equal to, and above $\\sqrt{n}$ to derive both $\\prod_{d \\mid n} d = n^{\\tau(n)/2}$ and $\\tau(n) \\le 2\\sqrt{n}$ without squaring the full product.',
        steps: [
          {
            label: '1. Partition Divisors Around the Threshold √n',
            whyMove: 'Split all positive divisors of $n$ around the threshold $\\sqrt{n}$ so complementary pairing matches $D_{<}$ bijectively with $D_{>}$ while isolating any self-partner $\\sqrt{n}$.',
            lines: [
              {
                math: 'D_{<} := \\{d \\mid n : 1 \\le d < \\sqrt{n}\\}, \\qquad D_{>} := \\{d \\mid n : d > \\sqrt{n}\\}, \\qquad D_{=} := \\{d \\mid n : d = \\sqrt{n}\\}',
                reason: 'Every positive divisor of $n$ falls into exactly one of these three pairwise disjoint sets.',
              },
              {
                math: 'd \\in D_{<} \\iff 1 \\le d < \\sqrt{n} \\iff \\frac{n}{d} > \\sqrt{n} \\iff \\frac{n}{d} \\in D_{>}',
                reason: 'Dividing $n$ by $d$ reverses the inequality across $\\sqrt{n}$, so $d \\mapsto n/d$ bijects $D_{<}$ onto $D_{>}$.',
              },
              {
                math: 'k := |D_{<}| = |D_{>}|, \\qquad |D_{=}| = \\begin{cases} 1 & n = m^2, \\\\ 0 & n \\ne m^2 \\end{cases} \\implies \\tau(n) = 2k + |D_{=}|',
                reason: 'Summing the three disjoint class sizes decomposes $\\tau(n)$ into $k$ complementary pairs plus the fixed-point indicator $|D_{=}|$.',
                highlight: true,
              },
            ],
            math: [
              'D_{<} := \\{d \\mid n : 1 \\le d < \\sqrt{n}\\}, \\qquad D_{>} := \\{d \\mid n : d > \\sqrt{n}\\}, \\qquad D_{=} := \\{d \\mid n : d = \\sqrt{n}\\}',
              'd \\mapsto \\frac{n}{d} \\text{ bijects } D_{<} \\xrightarrow{\\sim} D_{>} \\implies |D_{<}| = |D_{>}| =: k, \\qquad \\tau(n) = 2k + |D_{=}|',
            ],
            note: 'Every divisor $d < \\sqrt{n}$ satisfies $n/d > \\sqrt{n}$, so $d \\mapsto n/d$ sets up an exact bijection between $D_{<}$ and $D_{>}$. Meanwhile $|D_{=}| = 1$ if $n$ is a perfect square and $|D_{=}| = 0$ otherwise, giving $\\tau(n) = 2k + |D_{=}|$.',
            tag: 'sqrt-part',
            chips: [{ text: '$\\tau(n) = 2k + |D_{=}|$', tone: 'blue', tag: 'sqrt-part' }],
          },
          {
            label: '2. Pair Each d ∈ D< With n/d ∈ D> to Evaluate ∏ d',
            whyMove: 'Group each small divisor $d \\in D_{<}$ directly with its partner $n/d \\in D_{>}$ so every pair multiplies to $n$ without needing to square the full divisor product.',
            lines: [
              {
                math: '\\prod_{d \\mid n} d = \\left(\\prod_{d \\in D_{<}} d \\cdot \\frac{n}{d}\\right) \\cdot \\prod_{d \\in D_{=}} d = \\left(\\prod_{d \\in D_{<}} n\\right) \\cdot \\bigl(n^{1/2}\\bigr)^{|D_{=}|}',
                reason: 'The bijection $D_{<} \\xrightarrow{\\sim} D_{>}$ pairs every $d < \\sqrt{n}$ with $n/d > \\sqrt{n}$ into a factor equal to $n$.',
              },
              {
                math: '\\prod_{d \\mid n} d = n^k \\cdot n^{|D_{=}|/2} = n^{(2k + |D_{=}|)/2} = n^{\\tau(n)/2}',
                reason: 'Combining the $k$ paired factors with the lone midpoint $\\sqrt{n}$ (when $n$ is a square) yields $n^{\\tau(n)/2}$ cleanly.',
                highlight: true,
              },
            ],
            math: [
              '\\prod_{d \\mid n} d = \\left(\\prod_{d \\in D_{<}} d \\cdot \\frac{n}{d}\\right) \\cdot \\prod_{d \\in D_{=}} d = n^k \\cdot (n^{1/2})^{|D_{=}|} = n^{(2k + |D_{=}|)/2} = n^{\\tau(n)/2}',
            ],
            note: 'Grouping each small divisor $d \\in D_{<}$ directly with its unique partner $n/d \\in D_{>}$ produces $k$ factors equal to $n$. Multiplying by the lone fixed point $\\sqrt{n} = n^{1/2}$ when $n$ is a square (or $1$ when non-square) yields $n^{\\tau(n)/2}$ directly without taking a square root of $P^2$.',
            isKeyManipulation: true,
            tag: 'sqrt-prod',
            chips: [{ text: '$\\prod_{d \\mid n} d = n^{\\tau(n)/2}$', tone: 'green', tag: 'sqrt-prod' }],
          },
          {
            label: '3. Bound Integer Divisors in [1, √n] to Obtain τ(n) ≤ 2√n',
            whyMove: 'Count how many positive integers can fit inside $[1, \\sqrt{n}]$ to cap $k + |D_{=}|$ at $\\lfloor\\sqrt{n}\\rfloor$ and deduce the strict universal bound $\\tau(n) < 2\\sqrt{n}$.',
            lines: [
              {
                math: 'D_{<} \\cup D_{=} \\subseteq \\{1, 2, \\dots, \\lfloor\\sqrt{n}\\rfloor\\} \\implies k + |D_{=}| \\le \\lfloor\\sqrt{n}\\rfloor \\le \\sqrt{n}',
                reason: 'Every divisor at most $\\sqrt{n}$ is a distinct positive integer in $[1, \\lfloor\\sqrt{n}\\rfloor]$, bounding their count.',
              },
              {
                math: '\\tau(n) = 2k + |D_{=}| = 2(k + |D_{=}|) - |D_{=}| \\le 2\\lfloor\\sqrt{n}\\rfloor - |D_{=}|',
                reason: 'Doubling $k + |D_{=}|$ counts the fixed point $\\sqrt{n}$ twice when $|D_{=}| = 1$, so subtracting $|D_{=}|$ corrects the total.',
              },
              {
                math: 'n = m^2:\\; \\tau(n) \\le 2\\sqrt{n} - 1 < 2\\sqrt{n}; \\qquad n \\ne m^2:\\; \\tau(n) \\le 2\\lfloor\\sqrt{n}\\rfloor < 2\\sqrt{n}',
                reason: 'Square $n$ drops by $1$ while non-square $n$ satisfies $\\lfloor\\sqrt{n}\\rfloor < \\sqrt{n}$, proving $\\tau(n) < 2\\sqrt{n}$ for every $n \\ge 1$.',
                highlight: true,
              },
            ],
            math: [
              'D_{<} \\cup D_{=} \\subseteq \\{1, 2, \\dots, \\lfloor\\sqrt{n}\\rfloor\\} \\implies k + |D_{=}| \\le \\lfloor\\sqrt{n}\\rfloor \\le \\sqrt{n}',
              '\\tau(n) = 2k + |D_{=}| = 2(k + |D_{=}|) - |D_{=}| \\le 2\\sqrt{n} - |D_{=}| < 2\\sqrt{n}',
            ],
            note: 'Every divisor in $D_{<} \\cup D_{=}$ is a distinct positive integer at most $\\sqrt{n}$, capping $k + |D_{=}|$ at $\\lfloor\\sqrt{n}\\rfloor$. Doubling gives $\\tau(n) \\le 2\\sqrt{n}$, and the strict bound $\\tau(n) < 2\\sqrt{n}$ holds for every $n \\ge 1$ because $|D_{=}| = 0$ implies $\\lfloor\\sqrt{n}\\rfloor < \\sqrt{n}$.',
            tag: 'sqrt-bound',
            chips: [{ text: '$\\tau(n) \\le 2\\sqrt{n} - |D_{=}| < 2\\sqrt{n}$', tone: 'gold', tag: 'sqrt-bound' }],
          },
        ],
      },
    ],
    takeaway:
      'Whenever a problem mentions an odd divisor count, a product of all divisors, or a sum of divisor reciprocals, immediately invoke the involution $d \\leftrightarrow n/d$ (used verbatim in ISI UGA 2023 Q15 and ISI 2016 UGA Q72).',
    pitfall:
      'Confusing $\\tau(n) < 2\\sqrt{n}$ with $\\tau(n) \\le \\sqrt{n}$ breaks on small composites: for $n = 12$, $\\tau(12) = 6 > \\sqrt{12} \\approx 3.46$, whereas $6 < 2\\sqrt{12} \\approx 6.93$ holds for every $n \\ge 1$.',
    relations: [
      { kind: 'requires', target: '6/thm-6.2' },
    ],
  },
  {
    id: 'def-6.4',
    chapter: 6,
    badge: 'Def 6.4',
    title: 'Perfect, Deficient, Abundant, Mersenne, and Fermat Numbers',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    page: 212,
    statement:
      'A positive integer $n$ is called: (1) **perfect** if $\\sigma(n) = 2n$ (equivalently $s(n) = n$); (2) **deficient** if $\\sigma(n) < 2n$ (e.g., all primes and prime powers); (3) **abundant** if $\\sigma(n) > 2n$ (smallest: $12$, smallest odd: $945$). For integers $n \\ge 1$, the $n$-th **Mersenne number** is $M_n = 2^n - 1$ (a **Mersenne prime** when $M_n$ is prime). For integers $n \\ge 0$, the $n$-th **Fermat number** is $F_n = 2^{2^n} + 1$ (a **Fermat prime** when $F_n$ is prime; the known Fermat primes are $F_0=3, F_1=5, F_2=17, F_3=257, F_4=65537$, while $F_5 = 641 \\cdot 6700417$).',
    keyIdea:
      'Perfect numbers sit at the exact boundary $\\sigma(n)/n = 2$ between deficient and abundant numbers; Mersenne primes generate all even perfect numbers, while Fermat numbers govern factorizations of $2^{2^n} + 1$.',
    steps: [
      {
        label: '1. Classification by abundancy index σ(n)/n',
        math: ['\\frac{\\sigma(n)}{n} < 2 \\;\\text{(deficient)}, \\qquad \\frac{\\sigma(n)}{n} = 2 \\;\\text{(perfect)}, \\qquad \\frac{\\sigma(n)}{n} > 2 \\;\\text{(abundant)}'],
        note: 'Since $\\sigma(p^k)/p^k = \\frac{p^{k+1}-1}{p^k(p-1)} < \\frac{p}{p-1} \\le 2$ (and $\\sigma(1)/1 = 1 < 2$), $n = 1$ and every prime power $p^k$ are strictly deficient.',
        tag: 'abundancy',
        chips: [{ text: '$\\sigma(n) = 2n$', tone: 'blue', tag: 'abundancy' }],
      },
      {
        label: '2. First four perfect numbers',
        math: ['6 = 2^1(2^2-1), \\quad 28 = 2^2(2^3-1), \\quad 496 = 2^4(2^5-1), \\quad 8128 = 2^6(2^7-1)'],
        note: 'Every known perfect number is even and matches Euclid’s form $2^{p-1}(2^p - 1)$. Whether any odd perfect number exists remains one of the oldest open problems in mathematics.',
        tag: 'perfect-list',
        chips: [{ text: '$6, 28, 496, 8128$', tone: 'green', tag: 'perfect-list' }],
      },
      {
        label: '3. Mersenne Mₙ and Fermat Fₙ families',
        math: ['M_n = 2^n - 1 \\; (n \\ge 1), \\qquad F_n = 2^{2^n} + 1 \\; (n \\ge 0)'],
        note: 'Notice that $M_{11} = 2047 = 23 \\cdot 89$ is composite even though $11$ is prime, and Euler factored $F_5 = 2^{32} + 1 = 641 \\cdot 6700417$.',
        isKeyManipulation: true,
        tag: 'mersenne-fermat',
        chips: [
          { text: '$M_n = 2^n - 1$', tone: 'gold', tag: 'mersenne-fermat' },
          { text: '$F_n = 2^{2^n} + 1$', tone: 'violet', tag: 'mersenne-fermat' },
        ],
      },
    ],
    takeaway:
      'Keep both standard counterexamples in mind: $M_{11} = 23 \\cdot 89$ shows that $p$ prime does not imply $M_p$ prime, and $F_5 = 641 \\cdot 6700417$ shows that Fermat’s primality conjecture fails at $n = 5$.',
    pitfall:
      'Keep the full divisor sum $\\sigma(n) = 2n$ distinct from the aliquot sum $s(n) = \\sigma(n) - n = n$. Primality of $p$ does not guarantee that $M_p = 2^p - 1$ is prime ($M_{11} = 23 \\cdot 89$), and Fermat numbers are not all prime ($641 \\mid F_5$).',
    relations: [
      { kind: 'requires', target: '6/def-6.1' },
    ],
  },
  {
    id: 'thm-6.5',
    chapter: 6,
    badge: 'Thm 6.5',
    title: 'Euclid–Euler Theorem on Even Perfect Numbers',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'euclid-euler-perfect',
    priority: 'essential',
    page: 212,
    statement:
      'An even positive integer $n$ is perfect ($\\sigma(n) = 2n$) if and only if $n = 2^{p-1}(2^p - 1)$ where $p$ and $M_p = 2^p - 1$ are both prime.',
    keyIdea:
      'Factor out the exact power of $2$ as $n = 2^{k-1} m$ ($m$ odd, $k \\ge 2$). The equation $\\sigma(n) = 2n$ forces $m = (2^k - 1)q$ and then pins down $\\sigma(m) = m + q$, leaving $m$ with only two divisors $1$ and $m$ so $q = 1$ and $m = 2^k - 1$ must be prime.',
    steps: [
      {
        label: '1. Sufficiency (Euclid, Elements IX.36)',
        whyMove: 'Split $n = 2^{p-1} M_p$ into coprime factors so multiplicativity of $\\sigma$ evaluates $\\sigma(2^{p-1})$ and $\\sigma(M_p)$ separately.',
        lines: [
          {
            math: 'p \\ge 2,\\; M_p = 2^p - 1 \\text{ odd prime} \\implies \\gcd(2^{p-1}, M_p) = 1',
            reason: 'Because $M_p = 2^p - 1 \\ge 3$ is an odd prime, it shares no prime factor with the power of $2$.',
          },
          {
            math: '\\sigma(2^{p-1}) = \\frac{2^p - 1}{2 - 1} = 2^p - 1 = M_p, \\qquad \\sigma(M_p) = M_p + 1 = 2^p',
            reason: 'Apply the prime-power divisor-sum formula (Thm 6.2) to $2^{p-1}$ and the prime $M_p$.',
          },
          {
            math: '\\sigma(n) = \\sigma(2^{p-1})\\,\\sigma(M_p) = (2^p - 1) \\cdot 2^p = 2 \\cdot 2^{p-1}(2^p - 1) = 2n',
            reason: 'Multiplicativity of $\\sigma$ (Thm 6.2) multiplies the two factors straight into $2n$, proving $n$ is perfect.',
            highlight: true,
          },
        ],
        math: ['n = 2^{p-1} M_p, \\quad \\gcd(2^{p-1}, M_p) = 1 \\implies \\sigma(n) = \\sigma(2^{p-1})\\sigma(M_p) = (2^p - 1)(2^p) = 2n'],
        note: 'Since $p \\ge 2$ is prime, $M_p = 2^p - 1 \\ge 3$ is an odd prime, hence $\\gcd(2^{p-1}, M_p) = 1$ and $\\sigma(M_p) = M_p + 1 = 2^p$. Multiplying by $\\sigma(2^{p-1}) = \\frac{2^p - 1}{2 - 1} = 2^p - 1$ yields $2n$ directly.',
        tag: 'euclid-dir',
        chips: [{ text: '$\\sigma(2^{p-1}M_p) = 2n$', tone: 'green', tag: 'euclid-dir' }],
      },
      {
        label: '2. Necessity setup: strip the 2-part of even perfect n',
        whyMove: 'Factor out the full power of $2$ from an even perfect number $n = 2^{k-1}m$ ($m$ odd) so $\\sigma(n) = 2n$ isolates $\\sigma(m)$ against $m$.',
        lines: [
          {
            math: 'n \\text{ even} \\implies n = 2^{k-1} m \\quad (2^{k-1} \\parallel n,\\; k \\ge 2,\\; m \\text{ odd},\\; \\gcd(2^{k-1}, m) = 1)',
            reason: 'Every even positive integer satisfies $2^{k-1} \\parallel n$ for a unique $k \\ge 2$, making $2^k - 1 \\ge 3$ and $m$ odd and coprime to $2^{k-1}$.',
          },
          {
            math: '\\sigma(n) = \\sigma(2^{k-1})\\,\\sigma(m) = (2^k - 1)\\,\\sigma(m)',
            reason: 'Since $\\gcd(2^{k-1}, m) = 1$, Thm 6.2 splits $\\sigma(n)$ and evaluates $\\sigma(2^{k-1}) = 2^k - 1$.',
          },
          {
            math: '\\sigma(n) = 2n \\implies (2^k - 1)\\,\\sigma(m) = 2 \\cdot 2^{k-1} m = 2^k m',
            reason: 'Equating $\\sigma(n)$ to $2n$ produces the core divisibility equation tying $m$ and $\\sigma(m)$.',
            highlight: true,
          },
        ],
        math: ['n = 2^{k-1} m \\quad (k \\ge 2,\\; m \\text{ odd}) \\implies 2^k m = 2n = \\sigma(n) = (2^k - 1)\\sigma(m)'],
        note: 'Because $n$ is even, its exact $2$-part is $2^{k-1} \\parallel n$ with $k \\ge 2$, so $2^k - 1 \\ge 3$ and $m$ is odd with $\\gcd(2^{k-1}, m) = 1$. Multiplicativity of $\\sigma$ then splits $\\sigma(2^{k-1}m) = \\sigma(2^{k-1})\\sigma(m) = (2^k - 1)\\sigma(m)$.',
        tag: 'euler-setup',
        chips: [{ text: '$(2^k-1)\\sigma(m) = 2^k m$', tone: 'blue', tag: 'euler-setup' }],
      },
      {
        label: '3. Divisibility gives m = (2ᵏ − 1)q and σ(m) = m + q',
        whyMove: 'Exploit $\\gcd(2^k - 1, 2^k) = 1$ via Euclid’s Lemma to force $(2^k - 1) \\mid m$, writing $m = (2^k - 1)q$ and simplifying $\\sigma(m)$ to $m + q$.',
        lines: [
          {
            math: '2^k - (2^k - 1) = 1 \\implies \\gcd(2^k - 1,\\; 2^k) = 1',
            reason: 'Consecutive integers are always coprime, so $2^k - 1$ shares no factor with $2^k$.',
          },
          {
            math: '(2^k - 1) \\mid 2^k m,\\; \\gcd(2^k - 1,\\; 2^k) = 1 \\xrightarrow{\\text{Thm 1.8(d)}} (2^k - 1) \\mid m \\implies m = (2^k - 1)q \\; (q \\in \\mathbb{N})',
            reason: 'Euclid’s Lemma (Thm 1.8(d)) forces $2^k - 1$ to divide $m$, introducing the integer quotient $q = m/(2^k - 1)$.',
          },
          {
            math: '(2^k - 1)\\,\\sigma(m) = 2^k(2^k - 1)q \\implies \\sigma(m) = 2^k q = (2^k - 1)q + q = m + q',
            reason: 'Cancelling $2^k - 1 > 0$ expresses $\\sigma(m)$ as the sum of just two divisors of $m$, namely $m$ and $q$.',
            highlight: true,
          },
        ],
        math: ['\\gcd(2^k - 1, 2^k) = 1 \\implies (2^k - 1) \\mid m \\implies m = (2^k - 1)q,\\quad \\sigma(m) = 2^k q = m + q'],
        note: 'Since $2^k - (2^k - 1) = 1$, $\\gcd(2^k - 1, 2^k) = 1$, so Euclid’s Lemma (Thm 1.8(d)) gives $(2^k - 1) \\mid m$. Writing $m = (2^k - 1)q$ ($q \\in \\mathbb{N}$) and canceling $2^k - 1$ in $(2^k - 1)\\sigma(m) = 2^k m$ gives $\\sigma(m) = 2^k q = (2^k - 1)q + q = m + q$.',
        isKeyManipulation: true,
        tag: 'sigma-mq',
        chips: [{ text: '$\\sigma(m) = m + q$', tone: 'gold', tag: 'sigma-mq' }],
      },
      {
        label: '4. Divisor-sum squeeze forces q = 1 and m = 2ᵏ − 1 prime',
        whyMove: 'Compare the exact identity $\\sigma(m) = m + q$ against the known divisors $\\{1, q, m\\}$ of $m$ to prove $q = 1$, forcing $m = 2^k - 1$ to be prime.',
        lines: [
          {
            math: 'k \\ge 2 \\implies 2^k - 1 \\ge 3 \\implies q = \\frac{m}{2^k - 1} < m \\quad \\text{and} \\quad q \\mid m',
            reason: 'Since $2^k - 1 \\ge 3$, the quotient $q$ is a proper positive divisor of $m$.',
          },
          {
            math: 'q > 1 \\implies 1,\\; q,\\; m \\text{ distinct divisors of } m \\implies \\sigma(m) \\ge m + q + 1 > m + q \\; (\\text{contradiction})',
            reason: 'Having three distinct positive divisors would push $\\sigma(m)$ strictly above $m + q$, contradicting Step 3.',
          },
          {
            math: 'q = 1 \\implies m = 2^k - 1,\\qquad \\sigma(m) = m + 1 \\implies m = 2^k - 1 \\text{ is prime}',
            reason: 'Only $q = 1$ survives, giving $\\sigma(m) = m + 1$, so $m = 2^k - 1$ has only two positive divisors and is prime.',
          },
          {
            math: 'k = ab \\; (a, b > 1) \\implies (2^a - 1) \\mid (2^{ab} - 1) \\; (\\text{contradiction}) \\implies k = p \\text{ is prime and } m = M_p',
            reason: 'Any composite $k = ab$ splits off the proper geometric factor $2^a - 1 \\ge 3$, forcing $k = p$ prime and $n = 2^{p-1}M_p$.',
            highlight: true,
          },
        ],
        math: ['q < m \\text{ and } q \\mid m \\implies \\sigma(m) \\ge m + q + 1 \\text{ if } q > 1 \\;(\\text{contradiction}) \\implies q = 1'],
        note: 'Because $2^k - 1 \\ge 3$, $q$ is a proper divisor of $m$. If $q > 1$, then $1, q, m$ are three distinct divisors of $m$, forcing $\\sigma(m) \\ge m + q + 1 > m + q$, a contradiction.\n\nTherefore $q = 1$, $m = 2^k - 1$, and $\\sigma(m) = m + 1$, so $m$ is prime. Moreover, $k$ itself must be prime: any proper divisor of $k$ produces a proper factor of $2^k - 1$ by geometric factorization, so $m = M_p = 2^p - 1$ is a Mersenne prime.',
        isKeyManipulation: true,
        tag: 'q-equals-1',
        chips: [
          { text: '$q = 1$', tone: 'red', tag: 'q-equals-1' },
          { text: '$m = 2^p - 1 \\text{ prime}$', tone: 'violet', tag: 'q-equals-1' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 (Necessity) · Reciprocal-Divisor Abundancy Squeeze on σ(m)/m',
        summary:
          'Rewrite $\\sigma(m)/m = \\sum_{d \\mid m} 1/d = 1 + 1/(2^k - 1)$ so the divisor $2^k - 1$ immediately exhausts the entire reciprocal sum.',
        steps: [
          {
            label: '1. Express the abundancy ratio σ(m)/m for n = 2ᵏ⁻¹ m',
            whyMove: 'Divide $\\sigma(n) = 2n$ by $n = 2^{k-1}m$ so the multiplicative abundancy index $\\sigma(n)/n$ isolates $\\sigma(m)/m$ as $1 + 1/(2^k - 1)$.',
            lines: [
              {
                math: 'n = 2^{k-1}m \\; (k \\ge 2,\\; m \\text{ odd}) \\implies \\frac{\\sigma(n)}{n} = \\frac{\\sigma(2^{k-1})}{2^{k-1}} \\cdot \\frac{\\sigma(m)}{m} = 2',
                reason: 'Since $\\gcd(2^{k-1}, m) = 1$, multiplicativity of $\\sigma$ (Thm 6.2) splits the abundancy index $\\sigma(n)/n$.',
              },
              {
                math: '\\frac{\\sigma(2^{k-1})}{2^{k-1}} = \\frac{2^k - 1}{2^{k-1}} \\implies \\frac{\\sigma(m)}{m} = \\frac{2^k}{2^k - 1} = 1 + \\frac{1}{2^k - 1}',
                reason: 'Substituting $\\sigma(2^{k-1}) = 2^k - 1$ solves directly for $\\sigma(m)/m$ as $1$ plus a single unit fraction.',
                highlight: true,
              },
            ],
            math: [
              '2 = \\frac{\\sigma(n)}{n} = \\frac{\\sigma(2^{k-1})}{2^{k-1}} \\cdot \\frac{\\sigma(m)}{m} = \\frac{2^k - 1}{2^{k-1}} \\cdot \\frac{\\sigma(m)}{m} \\implies \\frac{\\sigma(m)}{m} = \\frac{2^k}{2^k - 1} = 1 + \\frac{1}{2^k - 1}',
            ],
            note: 'Writing $n = 2^{k-1} m$ with $m$ odd and $k \\ge 2$, multiplicativity of $\\sigma(n)/n$ splits the condition $\\sigma(n)/n = 2$ into $\\sigma(m)/m = 2^k / (2^k - 1) = 1 + 1/(2^k - 1)$.',
            tag: 'perf-alt-ratio',
            chips: [{ text: '$\\frac{\\sigma(m)}{m} = 1 + \\frac{1}{2^k - 1}$', tone: 'blue', tag: 'perf-alt-ratio' }],
          },
          {
            label: '2. Confirm 2ᵏ − 1 is a divisor of m',
            whyMove: 'Clear denominators in $\\sigma(m)/m = 2^k/(2^k - 1)$ to verify that $2^k - 1$ actually belongs to the divisor set of $m$.',
            lines: [
              {
                math: '(2^k - 1)\\,\\sigma(m) = 2^k m, \\qquad \\gcd(2^k - 1,\\; 2^k) = 1',
                reason: 'Cross-multiplying gives an integer divisibility relation where $2^k - 1$ is odd and coprime to $2^k$.',
              },
              {
                math: '(2^k - 1) \\mid 2^k m \\xrightarrow{\\text{Thm 1.8(d)}} (2^k - 1) \\mid m \\quad (2^k - 1 \\ge 3 > 1)',
                reason: 'Euclid’s Lemma (Thm 1.8(d)) guarantees that $2^k - 1$ is a genuine divisor of $m$ distinct from $1$.',
                highlight: true,
              },
            ],
            math: [
              '(2^k - 1)\\,\\sigma(m) = 2^k m, \\quad \\gcd(2^k - 1,\\; 2^k) = 1 \\implies (2^k - 1) \\mid m',
            ],
            note: 'Clearing denominators gives $(2^k - 1)\\sigma(m) = 2^k m$. Because $2^k - 1$ is odd and coprime to $2^k$, Euclid’s Lemma guarantees that $2^k - 1$ divides $m$ (with $2^k - 1 \\ge 3 > 1$).',
            tag: 'perf-alt-div',
            chips: [{ text: '$(2^k - 1) \\mid m$', tone: 'gold', tag: 'perf-alt-div' }],
          },
          {
            label: '3. Exhaust the reciprocal divisor sum to force m = 2ᵏ − 1 prime',
            whyMove: 'Rewrite $\\sigma(m)/m$ as the reciprocal divisor sum $\\sum_{d \\mid m} 1/d$ via Thm 6.3(3) so the two known divisors $1$ and $2^k - 1$ saturate the entire sum.',
            lines: [
              {
                math: '\\sum_{d \\mid m} \\frac{1}{d} = \\frac{\\sigma(m)}{m} = 1 + \\frac{1}{2^k - 1}',
                reason: 'By Thm 6.3(3), the abundancy index $\\sigma(m)/m$ equals the sum of reciprocals of all positive divisors of $m$.',
              },
              {
                math: '\\{1,\\; 2^k - 1\\} \\subseteq \\{d : d \\mid m\\} \\implies \\sum_{d \\mid m} \\frac{1}{d} \\ge \\frac{1}{1} + \\frac{1}{2^k - 1} = 1 + \\frac{1}{2^k - 1}',
                reason: 'Because $1$ and $2^k - 1$ are distinct positive divisors of $m$, their reciprocals already match the full sum.',
              },
              {
                math: '\\{d : d \\mid m\\} = \\{1,\\; 2^k - 1\\} \\implies m = 2^k - 1 \\text{ is prime (with } k = p \\text{ prime)}',
                reason: 'No third positive divisor can contribute a positive reciprocal, so $m = 2^k - 1$ has only two divisors and is prime.',
                highlight: true,
              },
            ],
            math: [
              '\\sum_{d \\mid m} \\frac{1}{d} = \\frac{1}{m}\\sum_{d \\mid m} \\frac{m}{d} = \\frac{\\sigma(m)}{m} = 1 + \\frac{1}{2^k - 1}',
              '\\{1,\\; 2^k - 1\\} \\subseteq \\{d : d \\mid m\\} \\implies \\{d : d \\mid m\\} = \\{1,\\; 2^k - 1\\} \\implies m = 2^k - 1 \\text{ is prime}',
            ],
            note: 'Pairing each divisor $d$ with $m/d$ identifies $\\sigma(m)/m = \\sum_{d \\mid m} 1/d$. Because $1$ and $2^k - 1$ are distinct divisors of $m$ whose reciprocals already exhaust the entire sum $1 + 1/(2^k - 1)$, no third positive divisor of $m$ can exist.\n\nSince the largest divisor of $m$ is $m$ itself, $m = 2^k - 1$ has only two positive divisors and is prime. Consequently $k = p$ must also be prime, because any proper divisor of $k$ produces a proper factor of $2^k - 1$ by geometric factorization, so $m = M_p = 2^p - 1$ is prime.',
            isKeyManipulation: true,
            tag: 'perf-alt-sum',
            chips: [{ text: '$\\sum_{d\\mid m} 1/d = 1 + \\frac{1}{2^k-1}$', tone: 'green', tag: 'perf-alt-sum' }],
          },
        ],
      },
    ],
    takeaway:
      'Euler’s 4-line trick (proving $\\sigma(m) = m + q$ with $q \\mid m$, $q < m$, then comparing against $1 + q + m$) is a classic proof pattern whenever $\\sigma(m)$ equals a sum of only two divisors.',
    pitfall:
      'Two frequent errors: $p$ being prime does not guarantee that $2^p - 1$ is prime ($2^{11} - 1 = 23 \\cdot 89$, so $2^{10}(2^{11} - 1)$ is not perfect), and Euclid–Euler characterizes only even perfect numbers; the existence of odd perfect numbers remains open.',
    relations: [
      { kind: 'requires', target: '6/def-6.4' },
      { kind: 'motivates', target: '6/lem-6.6' },
      { kind: 'motivates', target: '6/we-6.23' },
    ],
  },
  {
    id: 'thm-6.19',
    chapter: 6,
    badge: 'Thm 6.19',
    title: "Euler's Odd Perfect Number Structure Theorem",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton Thm 11.7 · 104 NT Thm 1.52',
    statement:
      'If $n$ is an odd perfect number (that is, $n$ is odd and $\\sigma(n) = 2n$), then $n$ must have the canonical form $n = p^\\alpha m^2$, where $p$ is a prime not dividing $m$ (called Euler’s special prime) and both $p \\equiv 1 \\pmod{4}$ and $\\alpha \\equiv 1 \\pmod{4}$.',
    keyIdea:
      'Start from exact $2$-divisibility $2 \\parallel \\sigma(n)$ since $\\sigma(n) = 2n$ with $n$ odd. Since $\\sigma(q^e)$ is odd if and only if $e$ is even, exactly one prime power $p^\\alpha \\parallel n$ carries an odd exponent, and it must satisfy $\\sigma(p^\\alpha) \\equiv 2 \\pmod{4}$.\n\nReducing $\\sigma(p^\\alpha)$ modulo $4$ then rules out both $p \\equiv 3 \\pmod{4}$ and $\\alpha \\equiv 3 \\pmod{4}$.',
    whyItWorks:
      'For an odd perfect number, $\\sigma(n) = 2n$ is divisible by $2$ but not by $4$. That single factor of $2$ must come from exactly one prime-power factor $\\sigma(p^\\alpha)$, forcing every other prime exponent to be even ($m^2$) and pinning both $p$ and $\\alpha$ to $1 \\pmod{4}$ so that $4$ does not divide $\\sigma(p^\\alpha)$.',
    steps: [
      {
        label: '1. Pin Exact 2-Divisibility 2 ∥ σ(n)',
        math: [
          'n \\text{ odd}, \\quad \\sigma(n) = 2n \\implies n > 1 \\;\\land\\; \\sigma(n) = 2n \\equiv 2 \\pmod{4} \\quad (2 \\parallel \\sigma(n))',
          '\\sigma(n) = \\prod_{q^e \\parallel n} \\sigma(q^e) \\equiv 2 \\pmod{4} \\implies \\exists!\\, p^\\alpha \\parallel n:\\; 2 \\parallel \\sigma(p^\\alpha),\\; \\forall q^e \\parallel n\\,(q \\ne p):\\; 2 \\nmid \\sigma(q^e)',
        ],
        note: 'Because $n$ is odd and $\\sigma(1) = 1 \\neq 2$, we have $n > 1$ and $2n$ is divisible by $2$ once ($4 \\nmid 2n$).\n\nBy multiplicativity of $\\sigma$ (Thm 6.2), $\\sigma(n) = \\prod_{q^e \\parallel n} \\sigma(q^e)$ can satisfy $2 \\parallel \\sigma(n)$ only when one factor $p^\\alpha$ has $\\sigma(p^\\alpha) \\equiv 2 \\pmod{4}$ and every other factor $\\sigma(q^e)$ is odd.',
        isKeyManipulation: true,
        tag: 'v2-lock',
        chips: [{ text: '$2 \\parallel \\sigma(n)$', tone: 'blue', tag: 'v2-lock' }],
      },
      {
        label: '2. Parity of σ(qᵉ) Isolates One Odd Prime Power Times m²',
        math: [
          'q \\text{ odd} \\implies \\sigma(q^e) = 1 + q + q^2 + \\cdots + q^e \\equiv e + 1 \\pmod{2}',
          '\\sigma(q^e) \\text{ odd} \\iff 2 \\mid e, \\qquad \\sigma(p^\\alpha) \\text{ even} \\iff 2 \\nmid \\alpha \\implies n = p^\\alpha m^2 \\; (p \\nmid m)',
        ],
        note: 'Every term in $1 + q + q^2 + \\cdots + q^e$ is odd when $q$ is odd, so $\\sigma(q^e)$ has the parity of its term count $e + 1$. Hence every prime $q \\ne p$ appears to an even exponent $e$, forming a square $m^2$ coprime to $p$, while the lone special prime $p$ carries an odd exponent $\\alpha$.',
        isKeyManipulation: true,
        tag: 'odd-exp',
        chips: [{ text: '$n = p^\\alpha m^2$ ($\\alpha$ odd)', tone: 'green', tag: 'odd-exp' }],
      },
      {
        label: '3. Rule Out p ≡ 3 (mod 4) via (1 + p) Factorization',
        math: [
          '\\alpha \\text{ odd} \\implies \\sigma(p^\\alpha) = (1 + p)\\bigl(1 + p^2 + p^4 + \\cdots + p^{\\alpha - 1}\\bigr)',
          'p \\equiv 3 \\pmod{4} \\implies 4 \\mid (1 + p) \\mid \\sigma(p^\\alpha) \\; (\\text{contradicts } 2 \\parallel \\sigma(p^\\alpha)) \\implies p \\equiv 1 \\pmod{4}',
        ],
        note: 'Because $\\alpha$ is odd, grouping consecutive pairs of terms factors $(1 + p)$ out of $\\sigma(p^\\alpha)$. If $p \\equiv 3 \\pmod{4}$, then $4 \\mid (1 + p)$ implies $4 \\mid \\sigma(p^\\alpha)$, contradicting $2 \\parallel \\sigma(p^\\alpha)$ from Step 1. Since $p$ is odd, $p \\equiv 1 \\pmod{4}$.',
        tag: 'p-mod4',
        chips: [{ text: '$p \\equiv 1 \\pmod{4}$', tone: 'gold', tag: 'p-mod4' }],
      },
      {
        label: '4. Rule Out α ≡ 3 (mod 4) Modulo 4',
        math: [
          'p \\equiv 1 \\pmod{4} \\implies \\sigma(p^\\alpha) = 1 + p + p^2 + \\cdots + p^\\alpha \\equiv 1 + 1 + \\cdots + 1 = \\alpha + 1 \\pmod{4}',
          '\\sigma(p^\\alpha) \\equiv 2 \\pmod{4} \\implies \\alpha + 1 \\equiv 2 \\pmod{4} \\implies \\alpha \\equiv 1 \\pmod{4}',
        ],
        note: 'With $p \\equiv 1 \\pmod{4}$ in hand, every power of $p$ is congruent to $1 \\pmod{4}$, which simplifies the divisor sum to $\\sigma(p^\\alpha) \\equiv \\alpha + 1 \\pmod{4}$.\n\nStep 1 already established $2 \\parallel \\sigma(p^\\alpha)$, meaning $\\sigma(p^\\alpha) \\equiv 2 \\pmod{4}$. Thus $\\alpha + 1 \\equiv 2 \\pmod{4}$, forcing $\\alpha \\equiv 1 \\pmod{4}$ and hence $n = p^\\alpha m^2 \\equiv 1 \\pmod{4}$.',
        tag: 'alpha-mod4',
        chips: [{ text: '$p \\equiv \\alpha \\equiv 1 \\pmod{4}$', tone: 'violet', tag: 'alpha-mod4' }],
      },
    ],
    takeaway:
      'Tracking $v_2(\\sigma(n)) = 1$ shows in four steps that any odd perfect number has the form $n = p^\\alpha m^2$ with $p \\equiv \\alpha \\equiv 1 \\pmod{4}$ (so $n \\equiv 1 \\pmod{4}$). The same $2$-adic valuation count on $\\sigma(q^e)$ applies to many equations of the form $\\sigma(n) = 2k$.',
    pitfall:
      'Euler’s theorem gives a necessary condition for odd perfect numbers, not a proof that any exist (the existence of odd perfect numbers remains open, and any example must exceed $10^{1500}$). Also note that $p \\equiv \\alpha \\equiv 1 \\pmod{4}$ applies only to the special prime $p$, not to primes dividing $m$.',
    relations: [
      { kind: 'requires', target: '6/thm-6.2' },
      { kind: 'requires', target: '6/def-6.4' },
    ],
  },
  {
    id: 'lem-6.6',
    chapter: 6,
    badge: 'Lem 6.6',
    title: 'Arithmetic Constraints on Mersenne Numbers Mₙ = 2ⁿ − 1',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 213,
    statement:
      'For the Mersenne numbers $M_n = 2^n - 1$: (1) **Necessary primality condition**: if $M_n = 2^n - 1$ is prime, then $n$ must be prime (converse is false: $M_{11} = 2047 = 23 \\cdot 89$); (2) **GCD identity**: $\\gcd(M_a, M_b) = M_{\\gcd(a,b)}$ for all $a, b \\ge 1$, so distinct prime-indexed Mersenne numbers $M_p, M_q$ are coprime; (3) **Divisor residue form (Euler–Fermat)**: if $p$ is an odd prime and $q$ is any prime divisor of $M_p = 2^p - 1$, then $q \\equiv 1 \\pmod{2p}$ and $q \\equiv \\pm 1 \\pmod{8}$.',
    keyIdea:
      'Composite exponents factor $2^{ab} - 1$ algebraically, Euclidean descent on exponents gives $\\gcd(M_a, M_b) = M_{\\gcd(a,b)}$, and Bézout’s Identity with Fermat’s Little Theorem on $2^p \\equiv 2^{q-1} \\equiv 1 \\pmod{q}$ forces $p \\mid (q-1)$ while $2^{(p+1)/2}$ makes $2$ a square mod $q$.',
    steps: [
      {
        label: '1. Composite exponent factors Mₙ',
        math: ['n = ab \\; (a,b > 1) \\implies 2^{ab} - 1 = (2^a - 1)\\bigl(2^{a(b-1)} + 2^{a(b-2)} + \\cdots + 1\\bigr)'],
        note: 'Since $M_1 = 1$ is not prime, $n \\ge 2$; if $n = ab$ ($a, b > 1$), both factors exceed $1$ since $2^a - 1 \\ge 3$ and the second factor exceeds $2^a \\ge 4$, so $M_{ab}$ is composite. Hence $M_n$ prime $\\implies n$ prime.',
        tag: 'comp-exp',
        chips: [{ text: '$2^a - 1 \\mid 2^{ab} - 1$', tone: 'blue', tag: 'comp-exp' }],
      },
      {
        label: '2. GCD of Mersenne numbers',
        math: ['\\gcd(2^a - 1, 2^b - 1) = 2^{\\gcd(a,b)} - 1 = M_{\\gcd(a,b)}'],
        note: 'Immediate from the Chapter 1 index Euclidean descent Lemma 1.17. For distinct primes $p \\ne q$, $\\gcd(M_p, M_q) = M_1 = 1$.',
        tag: 'mersenne-gcd',
        chips: [{ text: '$\\gcd(M_a, M_b) = M_{\\gcd(a,b)}$', tone: 'green', tag: 'mersenne-gcd' }],
      },
      {
        label: '3. Bézout and FLT pin q ≡ 1 (mod 2p)',
        math: [
          'q \\mid (2^p - 1) \\implies 2^p \\equiv 1 \\pmod{q}, \\qquad 2^{q-1} \\equiv 1 \\pmod{q} \\;\\text{(Thm 5.1(a))}',
          'p \\nmid (q - 1) \\implies \\gcd(p, q - 1) = 1 \\xrightarrow{\\text{Thm 1.7}} px + (q - 1)y = 1 \\implies 2 = (2^p)^x(2^{q-1})^y \\equiv 1 \\pmod{q}',
        ],
        note: 'Since $q \\mid (2^p - 1)$ is an odd prime ($q \\ge 3$), $2$ is invertible modulo $q$ (Def 4.11), and Fermat’s Little Theorem (Thm 5.1(a)) gives $2^{q-1} \\equiv 1 \\pmod{q}$ alongside $2^p \\equiv 1 \\pmod{q}$.\n\nIf $p \\nmid (q - 1)$, then $\\gcd(p, q - 1) = 1$, so Bézout’s Identity (Thm 1.7) gives $px + (q - 1)y = 1$ and $2 \\equiv (2^p)^x(2^{q-1})^y \\equiv 1 \\pmod{q}$, contradicting $q \\ge 3$ (equivalently, Part (2) forces $q \\mid 2^{\\gcd(p, q - 1)} - 1$). Thus $p \\mid (q - 1)$; since $q - 1$ is even and $p$ is odd, Thm 1.8(c) gives $2p \\mid (q - 1)$.',
        isKeyManipulation: true,
        tag: 'q-mod-2p',
        chips: [{ text: '$q \\equiv 1 \\pmod{2p}$', tone: 'gold', tag: 'q-mod-2p' }],
      },
      {
        label: '4. Quadratic residue 2 mod q gives q ≡ ±1 (mod 8)',
        math: ['\\bigl(2^{(p+1)/2}\\bigr)^2 = 2^{p+1} = 2 \\cdot 2^p \\equiv 2 \\pmod{q} \\implies \\left(\\frac{2}{q}\\right) = 1 \\xrightarrow{\\text{proved independently in Ch. 9, Thm 9.14}} q \\equiv \\pm 1 \\pmod{8}'],
        note: 'Because $p$ is odd, $(p+1)/2$ is a positive integer, exhibiting an explicit square root of $2 \\pmod{q}$. By the Second Supplement to Quadratic Reciprocity (proved independently in Ch. 9, Thm 9.14), $2$ is a quadratic residue modulo an odd prime $q$ if and only if $q \\equiv 1$ or $7 \\pmod{8}$.',
        tag: 'q-mod-8',
        chips: [{ text: '$q \\equiv \\pm 1 \\pmod{8}$', tone: 'violet', tag: 'q-mod-8' }],
      },
    ],
    takeaway:
      'To test if $M_p = 2^p - 1$ is composite by hand (like $M_{11} = 2047$), only trial-divide by primes $q \\equiv 1 \\pmod{2p}$ with $q \\equiv \\pm 1 \\pmod{8}$; for $p = 11$, the very first candidate $q = 23$ divides $2047$.',
    pitfall:
      'Primality of $p$ is necessary, not sufficient, for $M_p$ to be prime ($M_{11} = 2047 = 23 \\cdot 89$), and the residue constraints $q \\equiv 1 \\pmod{2p}$ and $q \\equiv \\pm 1 \\pmod{8}$ require $p$ to be an odd prime (for $p = 2$, $M_2 = 3 \\not\\equiv \\pm 1 \\pmod{8}$).',
    relations: [
      { kind: 'requires', target: '6/def-6.4' },
      { kind: 'motivates', target: '6/l2.9' },
      { kind: 'motivates', target: '6/thm-6.7' },
    ],
  },
  {
    id: 'thm-6.7',
    chapter: 6,
    badge: 'Thm 6.7',
    title: 'Product Identity and Pairwise Coprimality of Fermat Numbers',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 213,
    statement:
      'Let $F_n = 2^{2^n} + 1$ ($n \\ge 0$). Then: (1) **Goldbach’s product identity**: for every $n \\ge 1$, $\\prod_{k=0}^{n-1} F_k = F_n - 2$; (2) **Pairwise coprimality**: $\\gcd(F_m, F_n) = 1$ for all $0 \\le m < n$; (3) **Euler–Lucas divisor form**: for $n \\ge 2$, every prime divisor $p$ of $F_n$ satisfies $p \\equiv 1 \\pmod{2^{n+2}}$.',
    keyIdea:
      'Multiplying by $F_0 - 2 = 1 = 2 - 1$ telescopes $(2^{2^k} - 1)(2^{2^k} + 1) = 2^{2^{k+1}} - 1$ all the way up to $F_n - 2$; any common divisor of $F_m$ and $F_n$ must therefore divide $2$, forcing it to be $1$ since every $F_k$ is odd.',
    steps: [
      {
        label: '1. Telescoping difference-of-squares product',
        math: [
          '\\prod_{k=0}^{n-1} F_k = (2 - 1)(2 + 1)(2^2 + 1)(2^4 + 1)\\cdots(2^{2^{n-1}} + 1) = 2^{2^n} - 1 = F_n - 2',
        ],
        note: 'Insert the harmless factor $1 = 2^{2^0} - 1$ at the front; repeated application of $(2^{2^k} - 1)(2^{2^k} + 1) = 2^{2^{k+1}} - 1$ collapses the entire product to $2^{2^n} - 1 = F_n - 2$.',
        isKeyManipulation: true,
        tag: 'goldbach-prod',
        chips: [{ text: '$\\prod_{k=0}^{n-1} F_k = F_n - 2$', tone: 'blue', tag: 'goldbach-prod' }],
      },
      {
        label: '2. Pairwise coprimality and infinitude of primes',
        math: ['m < n \\implies \\gcd(F_m, F_n) \\mid F_m \\mid (F_n - 2) \\text{ and } \\gcd(F_m, F_n) \\mid F_n \\implies \\gcd(F_m, F_n) \\mid 2 \\implies \\gcd(F_m, F_n) = 1'],
        note: 'Since every Fermat number $F_k = 2^{2^k} + 1$ is odd, the only odd divisor of $2$ is $1$. Choosing one prime factor from each $F_0, F_1, F_2, \\dots$ produces infinitely many distinct primes.',
        isKeyManipulation: true,
        tag: 'fermat-coprime',
        chips: [{ text: '$\\gcd(F_m, F_n) = 1$', tone: 'green', tag: 'fermat-coprime' }],
      },
      {
        label: '3. Order of 2 mod p gives 2ⁿ⁺¹ | (p − 1)',
        math: ['p \\mid F_n \\implies 2^{2^n} \\equiv -1 \\pmod{p} \\implies 2^{2^{n+1}} \\equiv 1 \\pmod{p} \\implies \\operatorname{ord}_p(2) = 2^{n+1} \\mid (p - 1)'],
        note: 'Because $p \\mid (2^{2^n} + 1)$ is odd, $2$ is invertible modulo $p$. We have $2^{2^n} \\equiv -1 \\not\\equiv 1 \\pmod{p}$, and squaring both sides yields $2^{2^{n+1}} \\equiv 1 \\pmod{p}$.\n\nBy Fermat’s Little Theorem (Thm 5.1) and Lemma 6.6(2), $p$ divides $2^{\\gcd(2^{n+1}, p - 1)} - 1$. Every proper divisor of $2^{n+1}$ divides $2^n$, where $2^{2^n} \\equiv -1 \\pmod{p}$, forcing $\\gcd(2^{n+1}, p - 1) = 2^{n+1} = \\operatorname{ord}_p(2) \\mid (p - 1)$.',
        tag: 'ord-fermat',
        chips: [{ text: '$\\operatorname{ord}_p(2) = 2^{n+1}$', tone: 'gold', tag: 'ord-fermat' }],
      },
      {
        label: '4. Elementary Square Root of 2 Upgrades to p ≡ 1 (mod 2ⁿ⁺²) for n ≥ 2',
        math: [
          'n \\ge 2:\\; a := 2^{2^{n-2}} \\implies \\bigl(a(a^2 - 1)\\bigr)^2 = a^2(a^4 - 2a^2 + 1) \\equiv a^2(-1 - 2a^2 + 1) = -2a^4 \\equiv 2 \\pmod{p}',
          '2^{(p-1)/2} \\equiv \\bigl(a(a^2 - 1)\\bigr)^{p-1} \\equiv 1 \\pmod{p} \\implies 2^{n+1} \\mid \\frac{p - 1}{2} \\implies 2^{n+2} \\mid (p - 1)',
        ],
        note: 'When $n \\ge 2$, the exponent $2^{n-2} \\ge 1$ is an integer, so $a = 2^{2^{n-2}}$ satisfies $a^4 = 2^{2^n} \\equiv -1 \\pmod{p}$. Then $a(a^2 - 1)$ squares to $2 \\pmod{p}$, which in particular forces $p \\nmid a(a^2 - 1)$.\n\nFermat’s Little Theorem (Thm 5.1(a)) yields $2^{(p-1)/2} \\equiv 1 \\pmod{p}$ without Quadratic Reciprocity. Combining $2^{(p-1)/2} \\equiv 1$ and $2^{2^{n+1}} \\equiv 1 \\pmod{p}$ via Lemma 6.6(2) (and $2^{2^n} \\equiv -1$) forces $2^{n+1} \\mid (p - 1)/2$, giving $p \\equiv 1 \\pmod{2^{n+2}}$, such as $641 = 5 \\cdot 2^7 + 1$ for $F_5$.',
        tag: 'lucas-upgrade',
        chips: [{ text: '$p \\equiv 1 \\pmod{2^{n+2}}$', tone: 'violet', tag: 'lucas-upgrade' }],
      },
    ],
    takeaway:
      'Goldbach’s telescoping identity $\\prod_{k=0}^{n-1} F_k = F_n - 2$ proves pairwise coprimality, yielding Pólya’s proof that there are infinitely many primes.\n\nFor $n \\ge 2$, the explicit square root $a(a^2 - 1)$ of $2$ modulo $p$ upgrades $2^{n+1} \\mid (p - 1)$ to $2^{n+2} \\mid (p - 1)$ using only Fermat’s Little Theorem.',
    pitfall:
      'Applying the Euler-Lucas bound $p \\equiv 1 \\pmod{2^{n+2}}$ at $n = 0$ or $n = 1$ fails ($F_0 = 3 \\not\\equiv 1 \\pmod{4}$ and $F_1 = 5 \\not\\equiv 1 \\pmod{8}$) because forming $a = 2^{2^{n-2}}$ requires $n \\ge 2$. Pairwise coprimality of $F_n$ also does not mean every $F_n$ is prime.',
    relations: [
      { kind: 'requires', target: '6/def-6.4' },
      { kind: 'appliesTo', target: '6/l2.9' },
    ],
  },
  {
    id: 'thm-6.20',
    chapter: 6,
    badge: 'Thm 6.20',
    title: "Mersenne & Fermat Prime Divisor Restrictions and Pepin's Test",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton Thm 11.5–11.6, 11.8, 11.10–11.11 · 104 NT Thm 1.50',
    statement:
      '(1) **Mersenne Divisor Restrictions**: If $p$ is an odd prime, every prime divisor $q \\mid M_p = 2^p - 1$ satisfies $q \\equiv 1 \\pmod{2p}$ and $q \\equiv \\pm 1 \\pmod{8}$. (2) **Fermat Divisor Restriction (Euler–Lucas)**: For every integer $n \\ge 2$, every prime divisor $p \\mid F_n = 2^{2^n} + 1$ satisfies $p \\equiv 1 \\pmod{2^{n+2}}$. (3) **Pepin’s Primality Test (1877)**: For every integer $n \\ge 1$, the Fermat number $F_n = 2^{2^n} + 1$ is prime if and only if $3^{(F_n - 1)/2} \\equiv -1 \\pmod{F_n}$.',
    keyIdea:
      'Pinning the exact multiplicative order of $2$ modulo any prime divisor gives $2p \\mid (q - 1)$ for $M_p$ and $2^{n+1} \\mid (p - 1)$ for $F_n$, while showing that $2$ is a square modulo the divisor sharpens both bounds by an extra factor of $2$.\n\nPepin’s test then combines Proth-style order forcing for sufficiency with Quadratic Reciprocity for $3$ modulo $F_n \\equiv 5 \\pmod{12}$ for necessity.',
    whyItWorks:
      'Powers of $2$ have tightly constrained multiplicative orders modulo prime factors of $2^p - 1$ or $2^{2^n} + 1$. This severely prunes trial-division candidates, making it straightforward to uncover $641 \\mid F_5$.\n\nFor Fermat numbers $F_n$ with $n \\ge 1$, the difference $F_n - 1 = 2^{2^n}$ is a pure power of $2$, and $3$ is always a quadratic nonresidue when $F_n$ is prime, turning Euler’s Criterion into an exact primality test.',
    steps: [
      {
        label: '1. Divisor Filters for Mersenne & Fermat Numbers (Lem 6.6 & Thm 6.7)',
        math: [
          'q \\mid M_p \\; (p \\text{ odd prime}) \\xrightarrow{\\text{Lem 6.6(3)}} q \\equiv 1 \\pmod{2p} \\text{ and } q \\equiv \\pm 1 \\pmod{8} \\quad (\\text{e.g. } M_{11} = 23 \\cdot 89)',
          'p \\mid F_n \\; (n \\ge 2) \\xrightarrow{\\text{Thm 6.7(3)}} p \\equiv 1 \\pmod{2^{n+2}} \\quad (\\text{for } F_5:\\; p = 128k + 1)',
        ],
        note: 'Parts 1 and 2 follow from Lemma 6.6 and Theorem 6.7 by combining Fermat’s Little Theorem with Bézout’s Identity or Lemma 6.6(2) to pin $2p \\mid (q - 1)$ and $2^{n+1} \\mid (p - 1)$, then showing that $2$ is a square modulo the prime divisor.\n\nTogether these filters prune trial division sharply: for $M_{11} = 2047$, the very first candidate $q = 23 \\equiv 1 \\pmod{22}$ with $23 \\equiv -1 \\pmod{8}$ already divides $M_{11}$.',
        tag: 'mers-lock',
        chips: [{ text: '$q \\equiv 1 \\pmod{2p},\\; p \\equiv 1 \\pmod{2^{n+2}}$', tone: 'blue', tag: 'mers-lock' }],
      },
      {
        label: '2. Euler’s Factorization 641 | F₅ via Two Decompositions of 641',
        math: [
          '641 = 5 \\cdot 2^7 + 1 \\implies 5 \\cdot 2^7 \\equiv -1 \\pmod{641} \\implies 5^4 \\cdot 2^{28} \\equiv (-1)^4 = 1 \\pmod{641}',
          '641 = 5^4 + 2^4 \\implies 5^4 \\equiv -2^4 \\pmod{641} \\implies (-2^4) \\cdot 2^{28} = -2^{32} \\equiv 1 \\pmod{641} \\implies 641 \\mid F_5',
        ],
        note: 'Applying $p = 128k + 1$ to $F_5 = 2^{32} + 1$ skips the composite values at $k = 1, 3, 4$ as well as $257 = F_3$, which is coprime to $F_5$ by Thm 6.7, landing directly on $k = 5$ and $p = 641$.\n\nRaising $5 \\cdot 2^7 \\equiv -1$ to the fourth power and substituting $5^4 \\equiv -2^4 \\pmod{641}$ gives $2^{32} \\equiv -1 \\pmod{641}$, certifying $641 \\mid F_5$ without long division.',
        isKeyManipulation: true,
        tag: 'fermat-641',
        chips: [
          { text: '$5 \\cdot 2^7 \\equiv -1,\\; 5^4 \\equiv -2^4 \\pmod{641}$', tone: 'gold', tag: 'fermat-641' },
          { text: '$641 \\mid F_5$', tone: 'green', tag: 'fermat-641' },
        ],
      },
      {
        label: '3. Pepin’s Test Sufficiency (⇐): Lucas’s Converse (Thm 5.19) Forces Fₙ Prime',
        math: [
          '3^{(F_n - 1)/2} \\equiv -1 \\pmod{F_n} \\implies 3^{F_n - 1} \\equiv 1 \\pmod{F_n}, \\qquad 3^{(F_n - 1)/2} \\equiv -1 \\not\\equiv 1 \\pmod{F_n} \\; (F_n \\ge 5)',
          'F_n - 1 = 2^{2^n} \\text{ has unique prime factor } q = 2 \\xrightarrow{\\text{Thm 5.19(1)}} F_n \\text{ is prime}',
        ],
        note: 'For $n \\ge 1$, $F_n = 2^{2^n} + 1 \\ge 5$, so $3^{(F_n - 1)/2} \\equiv -1 \\not\\equiv 1 \\pmod{F_n}$ while squaring yields $3^{F_n - 1} \\equiv 1 \\pmod{F_n}$. Because $q = 2$ is the sole prime dividing $F_n - 1 = 2^{2^n}$, Lucas’s Converse of Fermat’s Little Theorem (Thm 5.19(1)) certifies $F_n$ prime directly.\n\nEquivalently, for any prime $p \\mid F_n$, Thm 5.1(a) and Lem 1.17 give $p \\mid 3^{\\gcd(2^{2^n}, p - 1)} - 1$, forcing $2^{2^n} \\mid (p - 1)$ (since $3^{2^{2^n - 1}} \\equiv -1 \\not\\equiv 1 \\pmod{p}$) and hence $p \\ge F_n$.',
        isKeyManipulation: true,
        tag: 'pepin-suff',
        chips: [{ text: '$F_n - 1 = 2^{2^n} \\xrightarrow{\\text{Thm 5.19(1)}} F_n$ prime', tone: 'violet', tag: 'pepin-suff' }],
      },
      {
        label: '4. Pepin’s Test Necessity (⇒): Quadratic Reciprocity Gives (3 / Fₙ) = −1',
        math: [
          'n \\ge 1 \\implies F_n = 2^{2^n} + 1 \\equiv 1 \\pmod{4}, \\qquad 2^{2^n} = 4^{2^{n-1}} \\equiv 1 \\pmod{3} \\implies F_n \\equiv 2 \\pmod{3}',
          'F_n \\text{ prime} \\xrightarrow{\\text{proved in Ch. 9, Thm 9.12, 9.15}} 3^{(F_n - 1)/2} \\equiv \\left(\\frac{3}{F_n}\\right) = \\left(\\frac{F_n}{3}\\right) = \\left(\\frac{2}{3}\\right) = -1 \\pmod{F_n}',
        ],
        note: 'Conversely, when $F_n$ is prime for $n \\ge 1$, divisibility $4 \\mid 2^{2^n}$ gives $F_n \\equiv 1 \\pmod{4}$, while $2^{2^n} = 4^{2^{n-1}} \\equiv 1 \\pmod{3}$ gives $F_n \\equiv 2 \\pmod{3}$, so $F_n \\neq 3$.\n\nEuler’s Criterion and Quadratic Reciprocity (proved independently in Ch. 9, Thm 9.12, 9.15) then yield $3^{(F_n - 1)/2} \\equiv \\left(\\frac{3}{F_n}\\right) = \\left(\\frac{F_n}{3}\\right) = \\left(\\frac{2}{3}\\right) = -1 \\pmod{F_n}$.',
        tag: 'pepin-nec',
        chips: [{ text: '$F_n$ prime $\\iff 3^{(F_n-1)/2} \\equiv -1 \\pmod{F_n}$', tone: 'green', tag: 'pepin-nec' }],
      },
    ],
    takeaway:
      'Use $q \\equiv 1 \\pmod{2p}$ with $q \\equiv \\pm 1 \\pmod{8}$ to test factors of Mersenne numbers, $p \\equiv 1 \\pmod{2^{n+2}}$ to search for Fermat factors (such as $641 = 5 \\cdot 2^7 + 1$), and Pepin’s congruence $3^{(F_n - 1)/2} \\equiv -1 \\pmod{F_n}$ to test Fermat primality via $2^n - 1$ squarings.',
    pitfall:
      'Pepin’s test excludes $n = 0$ because $3 \\mid F_0 = 3$, giving $3^{(3 - 1)/2} = 3 \\equiv 0 \\not\\equiv -1 \\pmod{3}$ despite $F_0$ being prime. Check the other index guards too: $p \\equiv 1 \\pmod{2^{n+2}}$ needs $n \\ge 2$, and $q \\equiv \\pm 1 \\pmod{8}$ for $M_p$ needs $p$ odd.',
    relations: [
      { kind: 'requires', target: '6/lem-6.6' },
      { kind: 'requires', target: '6/thm-6.7' },
      { kind: 'requires', target: '5/thm-5.1' },
    ],
  },
  {
    id: 'def-6.8',
    chapter: 6,
    badge: 'Def 6.8',
    title: 'Multiplicative and Completely Multiplicative Functions',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 214,
    statement:
      'An arithmetic function $f : \\mathbb{N} \\to \\mathbb{C}$ (not identically zero) is: (1) **multiplicative** if $f(mn) = f(m)f(n)$ whenever $\\gcd(m, n) = 1$; (2) **completely multiplicative** if $f(mn) = f(m)f(n)$ for all $m, n \\in \\mathbb{N}$ (no coprimality condition). Every non-zero multiplicative function satisfies $f(1) = 1$ and is uniquely determined by its values on prime powers: $f(p_1^{e_1} \\cdots p_r^{e_r}) = \\prod_{i=1}^r f(p_i^{e_i})$ for distinct primes $p_i$ and $e_i \\ge 1$. A completely multiplicative function satisfies $f(p^e) = f(p)^e$ and is determined solely by its values on primes.',
    keyIdea:
      'Multiplicativity is the main prime-power reduction tool of Chapter 6: to prove $f_1(n) = f_2(n)$ for all $n$ when both sides are multiplicative, it suffices to check $f_1(p^e) = f_2(p^e)$ on a single prime power.',
    steps: [
      {
        label: '1. Forced normalization f(1) = 1',
        math: ['f(n_0) \\ne 0,\\; \\gcd(n_0, 1) = 1 \\implies f(n_0) = f(n_0 \\cdot 1) = f(n_0)f(1) \\implies f(1) = 1'],
        note: 'Pick any $n_0$ with $f(n_0) \\ne 0$ and cancel it from $f(n_0) = f(n_0)f(1)$. Thus every non-zero multiplicative function automatically fixes $f(1) = 1$.',
        tag: 'norm-f1',
        chips: [{ text: '$f(1) = 1$', tone: 'blue', tag: 'norm-f1' }],
      },
      {
        label: '2. Prime-power splitting principle',
        math: ['n = \\prod_{i=1}^r p_i^{e_i} \\implies f(n) = \\prod_{i=1}^r f(p_i^{e_i}) \\qquad (\\text{completely mult.: } \\prod_{i=1}^r f(p_i)^{e_i})'],
        note: 'By induction on $r$, pairwise coprime prime powers split apart. Since $f_1(1) = f_2(1) = 1$ automatically, two multiplicative functions agree everywhere if and only if they agree on every prime power $p^e$ ($e \\ge 1$).',
        isKeyManipulation: true,
        tag: 'pk-split',
        chips: [{ text: '$f_1(n)=f_2(n) \\iff f_1(p^e)=f_2(p^e)$', tone: 'green', tag: 'pk-split' }],
      },
      {
        label: '3. Standard taxonomy: multiplicative vs completely multiplicative',
        math: [
          '\\text{Completely mult.: } \\mathbf{1},\\; \\operatorname{id}_k,\\; \\varepsilon,\\; \\lambda(n)=(-1)^{\\Omega(n)}\\text{ (Liouville)},\\; \\chi(n)\\text{ (Dirichlet char.)}',
          '\\text{Mult. (not completely): } \\tau,\\; \\sigma,\\; \\sigma_k,\\; \\varphi,\\; \\mu,\\; 2^{\\omega(n)}',
        ],
        note: 'Quick check: $\\tau(4) = 3 \\ne 2 \\cdot 2 = \\tau(2)^2$, $\\varphi(4) = 2 \\ne 1 \\cdot 1 = \\varphi(2)^2$, and $\\mu(4) = 0 \\ne (-1)^2 = \\mu(2)^2$.',
        tag: 'taxonomy',
        chips: [
          { text: '$\\lambda, \\operatorname{id}_k, \\mathbf{1}, \\varepsilon$ comp.', tone: 'gold', tag: 'taxonomy' },
          { text: '$\\tau, \\sigma, \\varphi, \\mu$ mult.', tone: 'violet', tag: 'taxonomy' },
        ],
      },
    ],
    takeaway:
      'Never waste time proving an identity between multiplicative functions on general $n = \\prod p_i^{e_i}$: prove both sides are multiplicative (usually via Thm 6.9) and verify the one-variable identity on $n = p^e$.',
    pitfall:
      'The sum $f + g$ of multiplicative functions is never multiplicative (already at $n = 1$, $(f + g)(1) = 1 + 1 = 2 \\neq 1$), whereas pointwise product $f \\cdot g$, quotient $f/g$ (where nonzero), and Dirichlet convolution $f * g$ preserve multiplicativity.',
    relations: [
      { kind: 'requires', target: '6/def-6.1' },
    ],
  },
  {
    id: 'thm-6.9',
    chapter: 6,
    badge: 'Thm 6.9',
    title: 'Fundamental Sum-over-Divisors Theorem',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'divisor-tensor',
    priority: 'essential',
    page: 215,
    bookFigure: 'Fig 6.2 · Divisor Tensor Bijection d₁ | m, d₂ | n ↔ d₁d₂ | mn (m = 4, n = 9)',
    statement:
      'If $f : \\mathbb{N} \\to \\mathbb{C}$ is a multiplicative function, then its divisor summatory function $F(n) = \\sum_{d \\mid n} f(d)$ is also multiplicative. Moreover, for $n = \\prod_{i=1}^r p_i^{e_i}$, $F(n) = \\prod_{i=1}^r \\left(1 + f(p_i) + f(p_i^2) + \\cdots + f(p_i^{e_i})\\right)$.',
    keyIdea:
      'When $\\gcd(m, n) = 1$, every divisor $d \\mid mn$ factors uniquely as $d = d_1 d_2$ with $d_1 \\mid m$, $d_2 \\mid n$, and $\\gcd(d_1, d_2) = 1$, turning the divisor sum over $mn$ into a factored double sum.',
    steps: [
      {
        label: '1. Divisor tensor bijection for coprime m, n',
        whyMove: 'Use $\\gcd(m, n) = 1$ to decompose every divisor $d \\mid mn$ uniquely into a pair $(d_1, d_2)$ of divisors of $m$ and $n$, turning a 1D divisor list into a 2D product grid.',
        lines: [
          {
            math: 'd_1 := \\gcd(d, m),\\; d_2 := \\gcd(d, n); \\qquad \\gcd(m, n) = 1,\\; d \\mid mn \\implies d_1 \\mid m,\\; d_2 \\mid n',
            reason: 'Projecting $d$ onto $m$ and $n$ separates the prime powers dividing $m$ from those dividing $n$.',
          },
          {
            math: 'd = d_1 d_2 \\quad \\text{with} \\quad \\gcd(d_1, d_2) = 1',
            reason: 'Because $m$ and $n$ share no prime factors, every prime power dividing $d$ enters either $d_1$ or $d_2$ exclusively (Thm 2.7).',
          },
          {
            math: '\\Phi : \\{d : d \\mid mn\\} \\xrightarrow{\\;\\sim\\;} \\{(d_1, d_2) : d_1 \\mid m,\\; d_2 \\mid n\\}, \\qquad d \\longmapsto (d_1, d_2), \\quad \\Phi^{-1}(d_1, d_2) = d_1 d_2',
            reason: 'Conversely, any pair $(d_1, d_2)$ with $d_1 \\mid m$ and $d_2 \\mid n$ has $\\gcd(d_1, d_2) = 1$ and $d_1 d_2 \\mid mn$, giving a clean bijection.',
            highlight: true,
          },
        ],
        math: ['\\gcd(m, n) = 1 \\implies \\bigl\\{d : d \\mid mn\\bigr\\} \\xleftrightarrow{\\;1\\text{-to-}1\\;} \\bigl\\{(d_1, d_2) : d_1 \\mid m,\\; d_2 \\mid n\\bigr\\}'],
        note: 'Given $d \\mid mn$, set $d_1 = \\gcd(d, m)$ and $d_2 = \\gcd(d, n)$. Since $\\gcd(m, n) = 1$, each prime power dividing $d$ divides either $m$ or $n$ exclusively, so $d = d_1 d_2$ uniquely with $\\gcd(d_1, d_2) = 1$.',
        isKeyManipulation: true,
        tag: 'bij',
        chips: [{ text: '$d = d_1 d_2,\\; \\gcd(d_1,d_2)=1$', tone: 'blue', tag: 'bij' }],
      },
      {
        label: '2. Factor the tensor grid F(mn) = F(m)F(n)',
        whyMove: 'Re-index $\\sum_{d \\mid mn} f(d)$ across the $(d_1, d_2)$ bijection grid so multiplicativity of $f$ separates the double sum into $F(m)F(n)$.',
        lines: [
          {
            math: 'F(1) = \\sum_{d \\mid 1} f(d) = f(1) = 1 \\ne 0',
            reason: 'Since $f$ is multiplicative, $f(1) = 1$ (Def 6.8), confirming $F$ is not identically zero.',
          },
          {
            math: 'F(mn) = \\sum_{d \\mid mn} f(d) = \\sum_{d_1 \\mid m} \\sum_{d_2 \\mid n} f(d_1 d_2) = \\sum_{d_1 \\mid m} \\sum_{d_2 \\mid n} f(d_1)\\, f(d_2)',
            reason: 'In every grid cell $(d_1, d_2)$, $\\gcd(d_1, d_2) = 1$ splits $f(d_1 d_2) = f(d_1)f(d_2)$ by multiplicativity of $f$.',
          },
          {
            math: 'F(mn) = \\left(\\sum_{d_1 \\mid m} f(d_1)\\right)\\!\\left(\\sum_{d_2 \\mid n} f(d_2)\\right) = F(m)\\,F(n)',
            reason: 'Pulling $f(d_1)$ outside the inner sum over $d_2$ factors the grid into $F(m)F(n)$, proving $F$ is multiplicative.',
            highlight: true,
          },
        ],
        math: ['F(mn) = \\sum_{d \\mid mn} f(d) = \\sum_{d_1 \\mid m} \\sum_{d_2 \\mid n} f(d_1 d_2) = \\sum_{d_1 \\mid m} \\sum_{d_2 \\mid n} f(d_1) f(d_2) = F(m) F(n)'],
        note: 'First note $F(1) = f(1) = 1 \\neq 0$, so $F$ is not identically zero. In every cell $(d_1, d_2)$ of the divisor tensor grid, $\\gcd(d_1, d_2) = 1$ splits $f(d_1 d_2) = f(d_1)f(d_2)$, so summing across rows and columns factors cleanly into $F(m)F(n)$.',
        isKeyManipulation: true,
        tag: 'grid',
        chips: [{ text: '$f(d_1 d_2) = f(d_1)f(d_2)$', tone: 'green', tag: 'grid' }],
      },
      {
        label: '3. Sum equality and prime-power product expansion',
        whyMove: 'Apply Def 6.8’s prime-power splitting principle to the multiplicative function $F$ to convert the global sum into a product of single-prime sums.',
        lines: [
          {
            math: 'n = \\prod_{p^e \\parallel n} p^e \\implies F(n) = \\prod_{p^e \\parallel n} F(p^e)',
            reason: 'Pairwise coprime prime powers $p^e \\parallel n$ split $F(n)$ via Step 2 and induction (with $F(1) = 1$).',
          },
          {
            math: 'F(p^e) = \\sum_{d \\mid p^e} f(d) = 1 + f(p) + f(p^2) + \\cdots + f(p^e)',
            reason: 'The positive divisors of $p^e$ are $1, p, p^2, \\dots, p^e$, with $f(1) = 1$.',
          },
          {
            math: 'F(n) = \\prod_{p^e \\parallel n} \\bigl(1 + f(p) + f(p^2) + \\cdots + f(p^e)\\bigr)',
            reason: 'Substituting $f = \\mathbf{1}$, $\\operatorname{id}$, or $\\varphi$ recovers $\\tau$, $\\sigma$, and $\\sum_{d \\mid n}\\varphi(d)$ cleanly.',
            highlight: true,
          },
        ],
        math: ['F(n) = \\prod_{p^e \\parallel n} F(p^e) = \\prod_{p^e \\parallel n} \\bigl(1 + f(p) + f(p^2) + \\cdots + f(p^e)\\bigr)'],
        note: 'Iterating $F(mn) = F(m)F(n)$ across the exact prime powers $p^e \\parallel n$ (with $F(1) = 1$) gives $\\tau$ for $f = \\mathbf{1}$, $\\sigma$ for $f = \\operatorname{id}$, and Gauss’s identity for $f = \\varphi$.',
        tag: 'sum',
        chips: [{ text: '$F(n) = \\prod_{p^e \\parallel n} F(p^e)$', tone: 'gold', tag: 'sum' }],
      },
    ],
    takeaway:
      'Theorem 6.9 drives most divisor-sum arguments in Chapter 6: once $f$ is multiplicative, $F = f * \\mathbf{1}$ is also multiplicative, so it suffices to evaluate $F(p^e)$ on prime powers. The converse holds as well by Thm 6.15.',
    pitfall:
      'Keep multiplicative distinct from completely multiplicative: $\\varphi, \\tau, \\sigma, \\mu$ are multiplicative only on coprime inputs.\n\nEven when $f$ is completely multiplicative, such as $\\mathbf{1}$ or $\\operatorname{id}$, its divisor sum $F(n) = \\sum_{d \\mid n} f(d)$ factors only when $\\gcd(m, n) = 1$; for instance, $\\tau(2 \\cdot 2) = 3 \\neq 4 = \\tau(2)\\tau(2)$.',
    relations: [
      { kind: 'requires', target: '6/def-6.8' },
      { kind: 'motivates', target: '6/thm-6.10' },
      { kind: 'motivates', target: '6/thm-6.15' },
    ],
  },
  {
    id: 'thm-6.10',
    chapter: 6,
    badge: 'Thm 6.10',
    title: "Gauss's Identity for Euler's Totient Function",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'totient-buckets',
    priority: 'essential',
    page: 216,
    bookFigure: 'Fig 6.3 · Reduced-Fraction Buckets for ∑ (d | 12) φ(d) = 12',
    statement:
      'For every positive integer $n \\in \\mathbb{N}$, $\\sum_{d \\mid n} \\varphi(d) = n$.',
    keyIdea:
      'Reduce the $n$ fractions $1/n, 2/n, \\dots, n/n$ to lowest terms and group them by reduced denominator $d \\mid n$: each bucket contains $\\varphi(d)$ fractions, so their sizes sum to $n$. In Chapter 6 this identity will also appear in convolution form after Def 6.11.',
    steps: [
      {
        label: '1. Partition {1, 2, …, n} by gcd(k, n)',
        whyMove: 'Group the $n$ integers $1, 2, \\dots, n$ (equivalently the raw fractions $1/n, \\dots, n/n$) by their exact value of $g = \\gcd(k, n)$ so every integer lands in one disjoint bucket $S_g$.',
        lines: [
          {
            math: 'S_g := \\{k \\in \\{1, 2, \\dots, n\\} : \\gcd(k, n) = g\\} \\qquad (g \\mid n)',
            reason: 'For each $1 \\le k \\le n$, $g = \\gcd(k, n)$ is a uniquely determined positive divisor of $n$.',
          },
          {
            math: '\\{1, 2, \\dots, n\\} = \\bigsqcup_{g \\mid n} S_g \\implies n = \\sum_{g \\mid n} |S_g|',
            reason: 'Because the buckets $S_g$ are pairwise disjoint and cover $\\{1, \\dots, n\\}$, their sizes sum to $n$.',
            highlight: true,
          },
        ],
        math: ['S_g = \\{k \\in \\{1, \\dots, n\\} : \\gcd(k, n) = g\\}, \\qquad \\bigsqcup_{g \\mid n} S_g = \\{1, 2, \\dots, n\\}'],
        note: 'Every integer $1 \\le k \\le n$ has a unique greatest common divisor $g = \\gcd(k, n)$ dividing $n$, partitioning the $n$ raw fractions $1/n, \\dots, n/n$ into disjoint buckets.',
        tag: 'raw',
        chips: [{ text: '$\\bigsqcup_{g \\mid n} S_g = \\{1,\\dots,n\\}$', tone: 'blue', tag: 'raw' }],
      },
      {
        label: '2. Reduce fractions k/n = m/d in lowest terms',
        whyMove: 'Divide numerator and denominator of $k/n$ by $g = \\gcd(k, n)$ to biject each bucket $S_g$ onto the reduced numerators modulo $d = n/g$, showing $|S_g| = \\varphi(d)$.',
        lines: [
          {
            math: 'k \\in S_g \\iff \\gcd(k, n) = g \\iff k = gm \\;\\text{ with }\\; 1 \\le m \\le \\frac{n}{g} \\;\\text{ and }\\; \\gcd\\!\\left(m,\\; \\frac{n}{g}\\right) = 1',
            reason: 'Factoring out $g = \\gcd(k, n)$ scales the range $1 \\le k \\le n$ to $1 \\le m \\le n/g$ and drops the $\\gcd$ to $1$ (Thm 1.8(b)).',
          },
          {
            math: 'd := \\frac{n}{g}, \\qquad \\frac{k}{n} = \\frac{m}{d} \\text{ in lowest terms} \\implies |S_g| = \\#\\{1 \\le m \\le d : \\gcd(m, d) = 1\\} = \\varphi(d) = \\varphi\\!\\left(\\frac{n}{g}\\right)',
            reason: 'By Def 5.6, the number of reduced numerators $1 \\le m \\le d$ coprime to $d$ is precisely $\\varphi(d)$.',
            highlight: true,
          },
        ],
        math: ['\\gcd(k, n) = g \\iff k = gm \\text{ with } 1 \\le m \\le \\frac{n}{g} \\text{ and } \\gcd\\!\\left(m, \\frac{n}{g}\\right) = 1'],
        note: 'Write $d = n/g$ and $m = k/g$. Then $k/n = m/d$ is in lowest terms with $1 \\le m \\le d$ and $\\gcd(m, d) = 1$, so the reduced-denominator bucket for $d$ has size $|S_g| = \\varphi(n/g) = \\varphi(d)$.',
        isKeyManipulation: true,
        tag: 'buckets',
        chips: [{ text: '$|S_g| = \\varphi(n/g) = \\varphi(d)$', tone: 'green', tag: 'buckets' }],
      },
      {
        label: '3. Sum bucket sizes across all divisors d | n',
        whyMove: 'Substitute $|S_g| = \\varphi(n/g)$ into $n = \\sum_{g \\mid n} |S_g|$ and re-index via the complementary divisor bijection $d = n/g$.',
        lines: [
          {
            math: 'n = \\sum_{g \\mid n} |S_g| = \\sum_{g \\mid n} \\varphi\\!\\left(\\frac{n}{g}\\right)',
            reason: 'Replacing each bucket size $|S_g|$ with $\\varphi(n/g)$ from Step 2 expresses $n$ as a divisor sum.',
          },
          {
            math: 'g \\longleftrightarrow d = \\frac{n}{g} \\text{ permutes positive divisors of } n \\implies \\sum_{g \\mid n} \\varphi\\!\\left(\\frac{n}{g}\\right) = \\sum_{d \\mid n} \\varphi(d) = n',
            reason: 'Reversing the divisor index via the complementary divisor bijection $g \\leftrightarrow n/g$ (Thm 6.3) yields Gauss’s identity $\\sum_{d \\mid n} \\varphi(d) = n$ for all $n \\ge 1$.',
            highlight: true,
          },
        ],
        math: ['n = \\sum_{g \\mid n} |S_g| = \\sum_{g \\mid n} \\varphi\\!\\left(\\frac{n}{g}\\right) = \\sum_{d \\mid n} \\varphi(d)'],
        note: 'As $g$ ranges over all divisors of $n$, $d = n/g$ ranges over the same divisor set (including $d = 1$ at $n = 1$). For $n = 12$: $\\varphi(1)+\\varphi(2)+\\varphi(3)+\\varphi(4)+\\varphi(6)+\\varphi(12) = 1+1+2+2+2+4 = 12$.',
        isKeyManipulation: true,
        tag: 'sum',
        chips: [{ text: '$\\sum_{d \\mid n} \\varphi(d) = n$', tone: 'gold', tag: 'sum' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Multiplicativity & Prime-Power Telescoping',
        summary: 'Use Thm 6.9 to prove F(n) = ∑ (d | n) φ(d) is multiplicative, then telescope F(pᵉ) = 1 + (p−1) + (p²−p) + ⋯ + (pᵉ − pᵉ⁻¹) = pᵉ.',
        steps: [
          {
            label: '1. Multiplicativity of F(n) = ∑ (d | n) φ(d)',
            whyMove: 'Use Thm 6.9 to lift multiplicativity of $\\varphi$ to its divisor sum $F(n) = \\sum_{d \\mid n} \\varphi(d)$, collapsing the proof to prime powers $n = p^e$.',
            lines: [
              {
                math: '\\varphi \\text{ multiplicative (Thm 5.8)} \\xrightarrow{\\text{Thm 6.9}} F(n) := \\sum_{d \\mid n} \\varphi(d) \\text{ is multiplicative}',
                reason: 'The Sum-over-Divisors Theorem transfers multiplicativity from $\\varphi$ to $F$, with $F(1) = \\varphi(1) = 1$.',
              },
              {
                math: 'F(n) = n \\;\\forall n \\ge 1 \\iff F(p^e) = p^e \\;\\forall \\text{ prime powers } p^e \\; (e \\ge 1)',
                reason: 'Since both $F$ and $\\operatorname{id}$ are multiplicative, Def 6.8 reduces equality to prime powers.',
                highlight: true,
              },
            ],
            math: ['\\varphi \\text{ multiplicative} \\xrightarrow{\\text{Thm 6.9}} F(n) = \\sum_{d \\mid n} \\varphi(d) \\text{ multiplicative}'],
            note: 'Because $\\varphi$ is multiplicative (Thm 5.8), both $F(n)$ and $\\operatorname{id}(n) = n$ are multiplicative, so it suffices to check $F(p^e) = p^e$ on prime powers $p^e$ ($e \\ge 1$; at $n = 1$, $F(1) = \\varphi(1) = 1$).',
            tag: 'alt-mult',
            chips: [{ text: '$F$ multiplicative', tone: 'blue', tag: 'alt-mult' }],
          },
          {
            label: '2. Telescope the prime-power sum',
            whyMove: 'Write $\\varphi(p^j) = p^j - p^{j-1}$ for each $j \\ge 1$ (Lem 5.7) so adjacent terms cancel in a telescoping chain down to $p^e$.',
            lines: [
              {
                math: 'F(p^e) = \\sum_{j=0}^e \\varphi(p^j) = \\varphi(1) + \\sum_{j=1}^e \\bigl(p^j - p^{j-1}\\bigr)',
                reason: 'Divisors of $p^e$ are $1, p, \\dots, p^e$, with $\\varphi(1) = 1$ and $\\varphi(p^j) = p^j - p^{j-1}$ by Lem 5.7.',
              },
              {
                math: 'F(p^e) = 1 + (p - 1) + (p^2 - p) + \\cdots + (p^e - p^{e-1}) = p^e',
                reason: 'Every intermediate power $p^j$ ($0 \\le j \\le e - 1$) cancels with $-p^j$ in the next bracket, leaving $p^e$.',
                highlight: true,
              },
            ],
            math: ['F(p^e) = \\sum_{j=0}^e \\varphi(p^j) = 1 + (p - 1) + (p^2 - p) + \\cdots + (p^e - p^{e-1}) = p^e'],
            note: 'Every intermediate term $p^j$ ($0 \\le j \\le e-1$) cancels with $-p^j$ from the next summand, leaving $p^e$.',
            isKeyManipulation: true,
            tag: 'alt-tele',
            chips: [{ text: '$F(p^e) = p^e$', tone: 'green', tag: 'alt-tele' }],
          },
          {
            label: '3. Reassemble over the prime factorization of n',
            whyMove: 'Multiply the verified prime-power identities $F(p_i^{e_i}) = p_i^{e_i}$ across the canonical factorization of $n$ to recover $F(n) = n$.',
            lines: [
              {
                math: 'n = 1:\\; F(1) = \\varphi(1) = 1; \\qquad n > 1:\\; n = \\prod_{i=1}^r p_i^{e_i} \\; (p_i \\text{ distinct primes})',
                reason: 'The base case $n = 1$ holds directly, and every $n > 1$ splits into pairwise coprime prime powers (Thm 2.7).',
              },
              {
                math: 'F(n) = \\prod_{i=1}^r F(p_i^{e_i}) = \\prod_{i=1}^r p_i^{e_i} = n',
                reason: 'Multiplicativity of $F$ recombines the Step 2 prime-power values into $n$, completing the proof for every $n \\in \\mathbb{N}$.',
                highlight: true,
              },
            ],
            math: ['F(n) = \\prod_{i=1}^r F(p_i^{e_i}) = \\prod_{i=1}^r p_i^{e_i} = n'],
            note: 'Multiplying across all prime powers dividing $n$ recovers $\\sum_{d \\mid n} \\varphi(d) = n$ for every $n \\in \\mathbb{N}$.',
            tag: 'alt-done',
            chips: [{ text: '$\\varphi * \\mathbf{1} = \\operatorname{id}$', tone: 'gold', tag: 'alt-done' }],
          },
        ],
      },
    ],
    takeaway:
      'Whereas Ch. 5 (Thm 5.9) derives $\\sum_{d\\mid n} \\varphi(d) = n$ directly from gcd-fibers, here it acts as the convolution identity $\\varphi * \\mathbf{1} = \\operatorname{id}$, leading directly to Möbius inversion $\\varphi = \\mu * \\operatorname{id}$ and floor-sum identities such as L2.8.',
    pitfall:
      'Never drop the endpoint divisors $d = 1$ or $d = n$ when deploying $\\sum_{d \\mid n} \\varphi(d) = n$, and do not misread $\\varphi * \\mathbf{1} = \\operatorname{id}$ as $\\varphi(n) = n$ (the sum over all divisors equals $n$, whereas $\\varphi(n)$ itself is just the $d = n$ term).',
    relations: [
      { kind: 'motivates', target: '6/thm-6.18' },
    ],
  },
  {
    id: 'def-6.11',
    chapter: 6,
    badge: 'Def 6.11',
    title: 'Dirichlet Convolution',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 217,
    statement:
      'For any two arithmetic functions $f, g : \\mathbb{N} \\to \\mathbb{C}$, their **Dirichlet convolution** $f * g : \\mathbb{N} \\to \\mathbb{C}$ is defined by $(f * g)(n) = \\sum_{d \\mid n} f(d)\\, g\\!\\left(\\frac{n}{d}\\right) = \\sum_{ab = n} f(a)\\, g(b)$. Standard building blocks are the **Dirichlet identity** $\\varepsilon(n)$ (defined by $\\varepsilon(1) = 1$ and $\\varepsilon(n) = 0$ for $n > 1$), the **constant function** $\\mathbf{1}(n) = 1$, and the **power functions** $\\operatorname{id}_k(n) = n^k$ (with $\\operatorname{id} = \\operatorname{id}_1$).',
    keyIdea:
      'Dirichlet convolution turns clumsy nested divisor sums into clean ring algebra where $F(n) = \\sum_{d\\mid n} f(d)$ is simply $F = f * \\mathbf{1}$.',
    steps: [
      {
        label: '1. Symmetric factorization form ∑ (ab = n) f(a)g(b)',
        math: ['(f * g)(n) = \\sum_{d \\mid n} f(d)\\, g\\!\\left(\\frac{n}{d}\\right) = \\sum_{ab = n} f(a)\\, g(b)'],
        note: 'The symmetric form sums over all ordered positive-integer factorizations $(a, b)$ of $n$, making commutativity and associativity transparent.',
        isKeyManipulation: true,
        tag: 'conv-def',
        chips: [{ text: '$(f * g)(n) = \\sum_{ab=n} f(a)g(b)$', tone: 'blue', tag: 'conv-def' }],
      },
      {
        label: '2. Elementary building blocks ε, 1, idₖ',
        math: ['\\varepsilon(n) = \\begin{cases} 1 & n = 1, \\\\ 0 & n > 1, \\end{cases} \\qquad \\mathbf{1}(n) = 1, \\qquad \\operatorname{id}_k(n) = n^k'],
        note: 'With these three atoms, divisor summation is simply convolution with $\\mathbf{1}$: $(f * \\mathbf{1})(n) = \\sum_{d \\mid n} f(d)$.',
        tag: 'atoms',
        chips: [
          { text: '$F = f * \\mathbf{1}$', tone: 'green', tag: 'atoms' },
          { text: '$f * \\varepsilon = f$', tone: 'gold', tag: 'atoms' },
        ],
      },
      {
        label: '3. Immediate convolution dictionary',
        math: ['\\tau = \\mathbf{1} * \\mathbf{1}, \\qquad \\sigma = \\operatorname{id} * \\mathbf{1}, \\qquad \\sigma_k = \\operatorname{id}_k * \\mathbf{1}, \\qquad \\varphi * \\mathbf{1} = \\operatorname{id}'],
        note: 'Every classical divisor function is a one-step convolution of elementary completely multiplicative functions (as a preview, once $\\mu = \\mathbf{1}^{-1}$ is introduced in Def 6.13, $\\varphi * \\mathbf{1} = \\operatorname{id}$ inverts to $\\varphi = \\operatorname{id} * \\mu$).',
        tag: 'dict',
        chips: [{ text: '$\\tau=\\mathbf{1}*\\mathbf{1},\\;\\sigma=\\operatorname{id}*\\mathbf{1}$', tone: 'violet', tag: 'dict' }],
      },
    ],
    takeaway:
      'Whenever you see a nested sum $\\sum_{d\\mid n} f(d) g(n/d)$, rewrite it as $f * g$ immediately: algebraic cancellation replaces pages of double-sum index juggling.',
    pitfall:
      'Never mistake the constant function $\\mathbf{1}(n) = 1$ for the Dirichlet identity $\\varepsilon$ (convolving with $\\mathbf{1}$ takes the divisor sum $\\sum_{d \\mid n} f(d)$, whereas $f * \\varepsilon = f$), and never confuse convolution $(f * g)(n)$ with pointwise product $f(n)g(n)$.',
  },
  {
    id: 'thm-6.12',
    chapter: 6,
    badge: 'Thm 6.12',
    title: 'Ring Properties of Dirichlet Convolution',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'dirichlet-convolution',
    priority: 'low-prob',
    page: 218,
    statement:
      'Let $\\mathcal{A}$ be the set of all arithmetic functions $f : \\mathbb{N} \\to \\mathbb{C}$. Then $(\\mathcal{A}, +, *)$ is a commutative ring with unity $\\varepsilon$: (1) **Commutativity**: $f * g = g * f$; (2) **Associativity**: $(f * g) * h = f * (g * h)$; (3) **Identity**: $f * \\varepsilon = \\varepsilon * f = f$; (4) **Distributivity**: $f * (g + h) = f * g + f * h$; (5) **Invertibility**: $f$ has a unique Dirichlet inverse $f^{-1}$ (satisfying $f * f^{-1} = \\varepsilon$) if and only if $f(1) \\ne 0$; (6) **Multiplicative subgroup**: if $f, g$ are multiplicative, then $f * g$ and $f^{-1}$ are multiplicative.',
    keyIdea:
      'Triple convolution sums over ordered factorizations $d_1 d_2 d_3 = n$; solving $(f * g)(n) = \\varepsilon(n)$ inductively determines $g(n)$ uniquely whenever $f(1) \\ne 0$, and coprime factorizations split $(f * g)(n_1 n_2)$ cleanly.',
    steps: [
      {
        label: '1. Commutativity, associativity, distributivity, and identity ε',
        whyMove: 'Rewrite convolutions over divisor pairs $(d, n/d)$ and ordered triples $d_1 d_2 d_3 = n$ so every commutative-ring axiom becomes a direct re-indexing of finite sums.',
        lines: [
          {
            math: '(f * g)(n) = \\sum_{d \\mid n} f(d)\\,g\\!\\left(\\frac{n}{d}\\right) = \\sum_{d\' \\mid n} g(d\')\\,f\\!\\left(\\frac{n}{d\'}\\right) = (g * f)(n)',
            reason: 'Re-indexing with the complementary divisor $d\' = n/d$ swaps $f$ and $g$ to prove commutativity.',
          },
          {
            math: '\\bigl((f * g) * h\\bigr)(n) = \\sum_{d_1 d_2 d_3 = n} f(d_1)\\,g(d_2)\\,h(d_3) = \\bigl(f * (g * h)\\bigr)(n)',
            reason: 'Both parenthesizations expand to the exact same sum over ordered positive factorizations $d_1 d_2 d_3 = n$.',
          },
          {
            math: '\\bigl(f * (g + h)\\bigr)(n) = \\sum_{d \\mid n} f(d)\\bigl(g(n/d) + h(n/d)\\bigr) = (f * g)(n) + (f * h)(n), \\qquad (f * \\varepsilon)(n) = f(n)\\varepsilon(1) = f(n)',
            reason: 'Linearity gives distributivity, and $\\varepsilon(n/d) = 0$ for $d < n$ leaves only the $d = n$ term in $f * \\varepsilon$.',
            highlight: true,
          },
        ],
        math: ['(f * g)(n) = \\sum_{d \\mid n} f(d)\\,g\\!\\left(\\frac{n}{d}\\right) = (g * f)(n), \\qquad \\bigl((f * g) * h\\bigr)(n) = \\sum_{d_1 d_2 d_3 = n} f(d_1)\\,g(d_2)\\,h(d_3)'],
        note: 'Swapping $d \\leftrightarrow n/d$ proves commutativity, grouping $d_1 d_2 d_3 = n$ as $(d_1 d_2)d_3$ or $d_1(d_2 d_3)$ proves associativity, and linearity of finite sums over $d \\mid n$ gives distributivity $f * (g + h) = f * g + f * h$. Since $\\varepsilon(n/d) = 0$ except at $d = n$, $(f * \\varepsilon)(n) = f(n)\\varepsilon(1) = f(n)$.',
        tag: 'ring-laws',
        chips: [{ text: '$\\sum_{d_1 d_2 d_3 = n} f(d_1)g(d_2)h(d_3)$', tone: 'blue', tag: 'ring-laws' }],
      },
      {
        label: '2. Existence and recursion for Dirichlet inverse f⁻¹',
        whyMove: 'Solve $(f * g)(n) = \\varepsilon(n)$ inductively from $n = 1$ upward by peeling off the $d = n$ term $g(n)f(1)$, which isolates $f(1) \\ne 0$ as the exact invertibility threshold.',
        lines: [
          {
            math: '(f * g)(1) = f(1)g(1) = \\varepsilon(1) = 1 \\iff f(1) \\ne 0 \\;\\text{ and }\\; g(1) = \\frac{1}{f(1)}',
            reason: 'Evaluating at $n = 1$ proves $f(1) \\ne 0$ is necessary and uniquely fixes the base value $g(1)$.',
          },
          {
            math: 'n > 1:\\; 0 = \\varepsilon(n) = g(n)f(1) + \\sum_{\\substack{d \\mid n \\\\ d < n}} g(d)\\,f\\!\\left(\\frac{n}{d}\\right) \\iff g(n) = -\\frac{1}{f(1)}\\sum_{\\substack{d \\mid n \\\\ d < n}} g(d)\\,f\\!\\left(\\frac{n}{d}\\right)',
            reason: 'Since every divisor $d < n$ is already defined, strong induction builds $g = f^{-1}$ uniquely when $f(1) \\ne 0$.',
          },
          {
            math: 'f * g = \\varepsilon = f * g\' \\implies g = g * \\varepsilon = g * (f * g\') = (g * f) * g\' = \\varepsilon * g\' = g\'',
            reason: 'Associativity and commutativity from Step 1 confirm the Dirichlet inverse $f^{-1}$ is unique.',
            highlight: true,
          },
        ],
        math: ['g(1) = \\frac{1}{f(1)}, \\qquad g(n) = -\\frac{1}{f(1)} \\sum_{\\substack{d \\mid n \\\\ d < n}} g(d)\\, f\\!\\left(\\frac{n}{d}\\right) \\quad (n > 1)'],
        note: 'Evaluating $(f * g)(1) = f(1)g(1) = 1$ requires $f(1) \\ne 0$. For $n > 1$, separating the $d = n$ term from $\\sum_{d \\mid n} g(d)f(n/d) = 0$ defines $g(n)$ uniquely by strong induction (and associativity confirms $f * g = \\varepsilon = f * g\' \\implies g = g * f * g\' = g\'$).',
        isKeyManipulation: true,
        tag: 'dir-inv',
        chips: [{ text: '$f \\text{ invertible} \\iff f(1) \\ne 0$', tone: 'green', tag: 'dir-inv' }],
      },
      {
        label: '3. Closure of multiplicative functions under *',
        whyMove: 'Lift Thm 6.9’s coprime divisor bijection $d = d_1 d_2$ to coprime inputs $n_1, n_2$ so $(f * g)(n_1 n_2)$ separates into independent sums over $d_1 \\mid n_1$ and $d_2 \\mid n_2$.',
        lines: [
          {
            math: '(f * g)(1) = f(1)g(1) = 1 \\cdot 1 = 1 \\ne 0',
            reason: 'Since $f$ and $g$ are multiplicative, $f(1) = g(1) = 1$, so $f * g$ is not identically zero.',
          },
          {
            math: '\\gcd(n_1, n_2) = 1,\\; d \\mid n_1 n_2 \\xleftrightarrow{\\;1\\text{-to-}1\\;} d = d_1 d_2 \\quad \\left(d_1 \\mid n_1,\\; d_2 \\mid n_2,\\; \\gcd(d_1, d_2) = \\gcd\\!\\left(\\frac{n_1}{d_1}, \\frac{n_2}{d_2}\\right) = 1\\right)',
            reason: 'Setting $d_1 = \\gcd(d, n_1)$ and $d_2 = \\gcd(d, n_2)$ splits both $d$ and $n_1 n_2 / d$ uniquely across $n_1$ and $n_2$.',
          },
          {
            math: '(f * g)(n_1 n_2) = \\sum_{d_1 \\mid n_1} \\sum_{d_2 \\mid n_2} f(d_1)f(d_2)\\,g\\!\\left(\\frac{n_1}{d_1}\\right)g\\!\\left(\\frac{n_2}{d_2}\\right) = (f * g)(n_1)(f * g)(n_2)',
            reason: 'Multiplicativity splits $f(d_1 d_2)$ and $g((n_1/d_1)(n_2/d_2))$, factoring the double sum into $(f * g)(n_1)(f * g)(n_2)$.',
            highlight: true,
          },
        ],
        math: ['\\gcd(n_1, n_2) = 1 \\implies (f * g)(n_1 n_2) = \\sum_{d_1 \\mid n_1} \\sum_{d_2 \\mid n_2} f(d_1)f(d_2)\\,g\\!\\left(\\frac{n_1}{d_1}\\right)g\\!\\left(\\frac{n_2}{d_2}\\right) = (f*g)(n_1)(f*g)(n_2)'],
        note: 'First, $(f * g)(1) = f(1)g(1) = 1 \\neq 0$, so $f * g$ is not identically zero. Every divisor $d \\mid n_1 n_2$ with $\\gcd(n_1, n_2) = 1$ splits uniquely as $d = d_1 d_2$ with $d_1 \\mid n_1$ and $d_2 \\mid n_2$ (and complementary factors $n_1/d_1, n_2/d_2$ coprime), factoring $(f * g)(n_1 n_2) = (f * g)(n_1)(f * g)(n_2)$.',
        isKeyManipulation: true,
        tag: 'mult-closure',
        chips: [{ text: '$f,g \\text{ mult.} \\implies f*g \\text{ mult.}$', tone: 'gold', tag: 'mult-closure' }],
      },
      {
        label: '4. Inverse of a multiplicative function is multiplicative',
        whyMove: 'Construct a candidate multiplicative function $h$ that agrees with $g = f^{-1}$ on prime powers, then use Step 3 and inverse uniqueness to force $g = h$.',
        lines: [
          {
            math: 'g := f^{-1} \\implies g(1) = \\frac{1}{f(1)} = 1; \\qquad \\text{define multiplicative } h \\text{ by } h(p^e) = g(p^e) \\; (\\forall p^e)',
            reason: 'By Def 6.8, prescribing $h(p^e) = g(p^e)$ on all prime powers defines a unique multiplicative function $h$.',
          },
          {
            math: '(f * h)(p^e) = \\sum_{d \\mid p^e} f\\!\\left(\\frac{p^e}{d}\\right) h(d) = \\sum_{d \\mid p^e} f\\!\\left(\\frac{p^e}{d}\\right) g(d) = (f * g)(p^e) = \\varepsilon(p^e)',
            reason: 'Every positive divisor $d \\mid p^e$ is a prime power $1, p, \\dots, p^e$, where $h(d) = g(d)$ identically.',
          },
          {
            math: 'f * h,\\; \\varepsilon \\text{ both multiplicative (Step 3)} \\implies f * h = \\varepsilon \\xrightarrow{\\text{Step 2}} f^{-1} = g = h \\text{ is multiplicative}',
            reason: 'Two multiplicative functions agreeing on all prime powers are equal (Def 6.8), and uniqueness of inverses forces $g = h$.',
            highlight: true,
          },
        ],
        math: ['h(p^e) := g(p^e) \\text{ mult.} \\implies (f * h)(p^e) = (f * g)(p^e) = \\varepsilon(p^e) \\implies f * h = \\varepsilon \\implies g = h'],
        note: 'Since $f(1) = 1$, its inverse $g = f^{-1}$ also satisfies $g(1) = 1$, so we can define a multiplicative function $h$ uniquely via $h(p^e) := g(p^e)$ on prime powers.\n\nEvery positive divisor $d \\mid p^e$ is a prime power $1, p, \\dots, p^e$, where $h(d) = g(d)$, so $(f * h)(p^e) = (f * g)(p^e) = \\varepsilon(p^e)$. Because $f * h$ and $\\varepsilon$ are both multiplicative, $f * h = \\varepsilon$, and uniqueness of inverses forces $f^{-1} = h$.',
        tag: 'inv-mult',
        chips: [{ text: '$f \\text{ mult.} \\implies f^{-1} \\text{ mult.}$', tone: 'violet', tag: 'inv-mult' }],
      },
    ],
    takeaway:
      'Associativity of $*$ lets you rewrite convolutions cleanly: e.g., $\\sigma * \\mathbf{1} = (\\operatorname{id} * \\mathbf{1}) * \\mathbf{1} = \\operatorname{id} * (\\mathbf{1} * \\mathbf{1}) = \\operatorname{id} * \\tau$ in one line (WE 6.20(b)).',
    pitfall:
      'Not every nonzero arithmetic function has a Dirichlet inverse (for instance, $f(n) = n - 1$ has $f(1) = 0$ and is non-invertible in $(\\mathcal{A}, +, *)$), and the Dirichlet inverse $f^{-1}$ is distinct from the pointwise reciprocal $1/f$ (for example, $\\mathbf{1}^{-1} = \\mu$, not $\\mathbf{1}$).',
    relations: [
      { kind: 'requires', target: '6/def-6.11' },
    ],
  },
  {
    id: 'def-6.13',
    chapter: 6,
    badge: 'Def 6.13',
    title: 'The Möbius Function μ(n)',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 219,
    statement:
      'The **Möbius function** $\\mu : \\mathbb{N} \\to \\{-1, 0, 1\\}$ is defined by $\\mu(1) = 1$, $\\mu(n) = (-1)^r$ if $n = p_1 p_2 \\cdots p_r$ is a product of $r$ distinct primes (square-free), and $\\mu(n) = 0$ if $p^2 \\mid n$ for some prime $p$ (not square-free). Equivalently, $\\mu$ is the unique multiplicative function with $\\mu(p) = -1$ and $\\mu(p^e) = 0$ for all $e \\ge 2$.',
    keyIdea:
      'The Möbius function encodes inclusion–exclusion on prime factors: $-1$ for each distinct prime included, and $0$ the instant any prime is repeated.',
    steps: [
      {
        label: '1. Piecewise definition and first 12 values',
        math: ['\\mu(n) = \\begin{cases} 1 & n = 1, \\\\ (-1)^r & n = p_1 \\cdots p_r \\text{ (distinct primes)}, \\\\ 0 & p^2 \\mid n \\text{ for some prime } p \\end{cases}'],
        note: 'For $n = 1, \\dots, 12$: $\\mu(n) = 1, -1, -1, 0, -1, 1, -1, 0, 0, 1, -1, 0$. Notice $\\mu(n)^2$ is the exact indicator function of square-free integers.',
        tag: 'mu-def',
        chips: [{ text: '$\\mu(n)^2 = \\mathbf{1}_{\\text{sqf}}(n)$', tone: 'blue', tag: 'mu-def' }],
      },
      {
        label: '2. Multiplicativity of μ',
        math: ['\\gcd(m, n) = 1 \\implies \\mu(mn) = \\mu(m)\\mu(n)'],
        note: 'If either $m$ or $n$ has a squared prime factor, so does $mn$ (both sides $0$). Otherwise $m$ and $n$ are square-free and share no prime factor, so $mn$ is square-free with $\\omega(mn) = \\omega(m) + \\omega(n)$ and $\\mu(mn) = (-1)^{\\omega(m) + \\omega(n)} = \\mu(m)\\mu(n)$.',
        isKeyManipulation: true,
        tag: 'mu-mult',
        chips: [{ text: '$\\mu(p)=-1,\\; \\mu(p^e)=0 \\; (e\\ge 2)$', tone: 'green', tag: 'mu-mult' }],
      },
      {
        label: '3. Square-free truncation of divisor sums',
        math: ['\\operatorname{rad}(n) := \\prod_{p \\mid n} p, \\qquad \\sum_{d \\mid n} \\mu(d)\\, g(d) = \\sum_{d \\mid \\operatorname{rad}(n)} \\mu(d)\\, g(d) = \\prod_{p \\mid n} \\bigl(1 - g(p)\\bigr) \\quad (g \\text{ mult.})'],
        note: 'Because $\\mu$ and $g$ are multiplicative, their pointwise product $\\mu \\cdot g$ is also multiplicative and vanishes on every prime power $p^e$ with $e \\ge 2$.\n\nTheorem 6.9 then collapses the divisor sum to $\\sum_{d \\mid n} \\mu(d)g(d) = \\prod_{p^e \\parallel n}(1 + \\mu(p)g(p) + 0) = \\prod_{p \\mid n}(1 - g(p))$, retaining only divisors of the radical $\\operatorname{rad}(n) = \\prod_{p \\mid n} p$.',
        isKeyManipulation: true,
        tag: 'mu-trunc',
        chips: [{ text: '$\\sum \\mu(d)g(d) = \\prod_{p\\mid n}(1 - g(p))$', tone: 'gold', tag: 'mu-trunc' }],
      },
    ],
    takeaway:
      'Whenever you see $\\sum_{d\\mid n} \\mu(d) g(d)$ with $g$ multiplicative, collapse it immediately to $\\prod_{p\\mid n}(1 - g(p))$; this single identity handles L1.5(a), WE 6.20(a), and Euler’s $\\varphi$-product directly.',
    pitfall:
      'Writing $\\mu(n) = (-1)^{\\omega(n)}$ fails on non-square-free integers (for example, $\\mu(12) = 0$, not $(-1)^2 = +1$, because $2^2 \\mid 12$). Remember also that $\\mu(1) = +1$, since the empty product of zero primes gives $(-1)^0 = 1$.',
    relations: [
      { kind: 'motivates', target: '6/we-6.18' },
    ],
  },
  {
    id: 'lem-6.14',
    chapter: 6,
    badge: 'Lem 6.14',
    title: 'Fundamental Identity μ ∗ 1 = ε',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 219,
    statement:
      'For every positive integer $n \\in \\mathbb{N}$, $\\sum_{d \\mid n} \\mu(d) = \\varepsilon(n) = \\begin{cases} 1 & \\text{if } n = 1, \\\\ 0 & \\text{if } n > 1. \\end{cases}$ Equivalently, in the Dirichlet ring $(\\mathcal{A}, +, *)$, $\\mu * \\mathbf{1} = \\varepsilon$, so $\\mu = \\mathbf{1}^{-1}$.',
    keyIdea:
      'Only the $2^r$ square-free divisors of $n = p_1^{e_1} \\cdots p_r^{e_r}$ contribute, and their alternating sum is the binomial expansion $(1 - 1)^r = 0$ for $r \\ge 1$.',
    steps: [
      {
        label: '1. Base case n = 1',
        math: ['\\sum_{d \\mid 1} \\mu(d) = \\mu(1) = 1 = \\varepsilon(1)'],
        note: 'When $n = 1$, the only positive divisor is $d = 1$ itself, so the divisor sum has a single surviving term $\\mu(1) = 1$, matching $\\varepsilon(1)$.',
        tag: 'mu-base',
        chips: [{ text: '$n=1 \\implies 1$', tone: 'blue', tag: 'mu-base' }],
      },
      {
        label: '2. Collapse n > 1 to square-free subsets of the ω(n) distinct primes',
        math: ['n > 1 \\implies \\sum_{d \\mid n} \\mu(d) = \\sum_{d \\mid \\operatorname{rad}(n)} \\mu(d) = \\sum_{k=0}^{\\omega(n)} \\binom{\\omega(n)}{k} (-1)^k = (1 - 1)^{\\omega(n)} = 0'],
        note: 'Any divisor $d$ divisible by a prime square has $\\mu(d) = 0$. The remaining divisors correspond to subsets of size $k$ from the $\\omega(n) \\ge 1$ distinct prime factors of $n$, each weighted $(-1)^k$, giving $(1 - 1)^{\\omega(n)} = 0$.',
        isKeyManipulation: true,
        tag: 'binom-zero',
        chips: [{ text: '$(1-1)^{\\omega(n)} = 0$', tone: 'green', tag: 'binom-zero' }],
      },
      {
        label: '3. Coprimality detector ε(gcd(a, b))',
        math: ['\\mu * \\mathbf{1} = \\varepsilon \\implies \\varepsilon\\bigl(\\gcd(a, b)\\bigr) = \\sum_{d \\mid \\gcd(a, b)} \\mu(d) = \\sum_{\\substack{d \\mid a \\\\ d \\mid b}} \\mu(d)'],
        note: 'Applying the lemma to $n = \\gcd(a, b)$ replaces the coprimality indicator $\\varepsilon(\\gcd(a, b))$ (which equals $1$ if $\\gcd(a, b) = 1$ and $0$ otherwise) with a linear sum over common divisors $d$, which is the main tool for lattice-counting sums such as L3.5.',
        isKeyManipulation: true,
        tag: 'gcd-detect',
        chips: [{ text: '$\\varepsilon(\\gcd(a,b)) = \\sum_{d\\mid a,\\, d\\mid b}\\mu(d)$', tone: 'gold', tag: 'gcd-detect' }],
      },
    ],
    takeaway:
      'Substituting $\\varepsilon(\\gcd(a,b)) = \\sum_{d\\mid \\gcd(a,b)} \\mu(d)$ inside a double sum over coprime pairs lets you swap the order of summation and convert a coprimality condition into plain divisibility.',
    pitfall:
      'Never replace $\\sum_{d \\mid n} \\mu(d)$ blindly with $0$ inside a sum without checking the $n = 1$ term: $\\sum_{d \\mid 1} \\mu(d) = 1$ is the single non-zero term that makes Möbius inversion and coprimality sifting work.',
    relations: [
      { kind: 'requires', target: '6/def-6.11' },
      { kind: 'requires', target: '6/def-6.13' },
      { kind: 'requires', target: '6/thm-6.12' },
    ],
  },
  {
    id: 'thm-6.15',
    chapter: 6,
    badge: 'Thm 6.15',
    title: 'Möbius Inversion Formula & Converse of Sum-over-Divisors',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'hasse-divisors',
    priority: 'essential',
    page: 220,
    statement:
      '**(1) Möbius Inversion Formula**: For any two arithmetic functions $f, F : \\mathbb{N} \\to \\mathbb{C}$, $F(n) = \\sum_{d \\mid n} f(d)$ for all $n \\in \\mathbb{N}$ if and only if $f(n) = \\sum_{d \\mid n} \\mu(d)\\, F\\!\\left(\\frac{n}{d}\\right) = \\sum_{d \\mid n} \\mu\\!\\left(\\frac{n}{d}\\right) F(d)$ for all $n \\in \\mathbb{N}$. **(2) Converse of Sum-over-Divisors**: If $F(n) = \\sum_{d \\mid n} f(d)$ is multiplicative, then $f$ is also multiplicative.',
    keyIdea:
      'In the Dirichlet ring, $F = f * \\mathbf{1}$ is inverted in a single multiplication by $\\mu = \\mathbf{1}^{-1}$: $F * \\mu = (f * \\mathbf{1}) * \\mu = f * \\varepsilon = f$. On the divisor Hasse hypercube of $n$, $\\mu(n/d)$ weights each face with inclusion–exclusion signs that cancel every inner node except the apex $f(n)$.',
    whyItWorks:
      'Because $F(n) = \\sum_{d \\mid n} f(d)$ aggregates $f(n)$ together with all smaller divisor values $f(d)$, recovering $f(n)$ requires subtracting the proper-divisor contributions with inclusion–exclusion signs $\\mu(n/d)$. Every term $f(c)$ with $c < n$ picks up total weight $\\sum_{k \\mid (n/c)} \\mu(k) = 0$, leaving only $f(n)$.',
    steps: [
      {
        label: '1. Forward direction: convolve F = f ∗ 1 with μ',
        whyMove: 'Translate $F(n) = \\sum_{d \\mid n} f(d)$ into the Dirichlet ring equation $F = f * \\mathbf{1}$ so right-multiplication by $\\mu = \\mathbf{1}^{-1}$ isolates $f$ in one associative step.',
        lines: [
          {
            math: 'F(n) = \\sum_{d \\mid n} f(d) = (f * \\mathbf{1})(n) \\quad \\forall n \\in \\mathbb{N} \\iff F = f * \\mathbf{1}',
            reason: 'By Def 6.11, summing $f$ over the divisor poset of $n$ is precisely convolution with $\\mathbf{1}$.',
          },
          {
            math: 'F * \\mu = (f * \\mathbf{1}) * \\mu = f * (\\mathbf{1} * \\mu) = f * \\varepsilon = f',
            reason: 'Associativity (Thm 6.12) and the fundamental identity $\\mathbf{1} * \\mu = \\varepsilon$ (Lem 6.14) cancel $\\mathbf{1}$ cleanly.',
            highlight: true,
          },
        ],
        math: [
          'F = f * \\mathbf{1}',
          'F * \\mu = (f * \\mathbf{1}) * \\mu = f * (\\mathbf{1} * \\mu) = f * \\varepsilon = f',
        ],
        note: 'Over the divisor poset of $n$, $F = f * \\mathbf{1}$ sums $f$ across all divisors of $n$. Using associativity (Thm 6.12) and $\\mathbf{1} * \\mu = \\varepsilon$ (Lem 6.14), convolving both sides with $\\mu$ immediately isolates $f = F * \\mu$.',
        isKeyManipulation: true,
        tag: 'poset',
        chips: [{ text: '$f = F * \\mu$', tone: 'blue', tag: 'poset' }],
      },
      {
        label: '2. Explicit double-sum verification via duality d ↔ n/d',
        whyMove: 'Verify the ring cancellation explicitly by swapping the order of summation over $c \\mid d \\mid n$ and re-indexing $k = n/d$ so Lem 6.14 cancels every $c < n$ term.',
        lines: [
          {
            math: '\\sum_{d \\mid n} \\mu\\!\\left(\\frac{n}{d}\\right) F(d) = \\sum_{d \\mid n} \\mu\\!\\left(\\frac{n}{d}\\right) \\sum_{c \\mid d} f(c) = \\sum_{c \\mid n} f(c) \\sum_{\\substack{d \\mid n \\\\ c \\mid d}} \\mu\\!\\left(\\frac{n}{d}\\right)',
            reason: 'Expanding $F(d)$ and swapping the double sum collects the total weight multiplying each inner value $f(c)$.',
          },
          {
            math: 'k := \\frac{n}{d} \\implies \\bigl(c \\mid d \\mid n \\iff c \\mid n \\text{ and } k \\mid \\frac{n}{c}\\bigr) \\implies \\sum_{\\substack{d \\mid n \\\\ c \\mid d}} \\mu\\!\\left(\\frac{n}{d}\\right) = \\sum_{k \\mid (n/c)} \\mu(k)',
            reason: 'Under the duality $k = n/d$, the condition $c \\mid d \\mid n$ rewrites as $ck \\mid n$, i.e., $k \\mid (n/c)$.',
          },
          {
            math: '\\sum_{c \\mid n} f(c) \\sum_{k \\mid (n/c)} \\mu(k) = \\sum_{c \\mid n} f(c)\\,\\varepsilon\\!\\left(\\frac{n}{c}\\right) = f(n)\\,\\mu(1) = f(n)',
            reason: 'By Lem 6.14, $\\sum_{k \\mid (n/c)} \\mu(k) = \\varepsilon(n/c)$ vanishes for every $c < n$, leaving only the apex $f(n)$.',
            highlight: true,
          },
        ],
        math: [
          '\\sum_{d \\mid n} \\mu\\!\\left(\\frac{n}{d}\\right) F(d) = \\sum_{d \\mid n} \\mu\\!\\left(\\frac{n}{d}\\right) \\sum_{c \\mid d} f(c)',
          '= \\sum_{c \\mid n} f(c) \\sum_{k \\mid (n/c)} \\mu(k) = \\sum_{c \\mid n} f(c)\\,\\varepsilon\\!\\left(\\frac{n}{c}\\right) = f(n)',
        ],
        note: 'Using the poset duality $k = n/d$, pairs $(c, d)$ with $c \\mid d \\mid n$ correspond bijectively to pairs $(c, k)$ with $c \\mid n$ and $k \\mid (n/c)$ (via $d = n/k$). Every term $c < n$ vanishes by $\\sum_{k \\mid (n/c)} \\mu(k) = 0$ (Lem 6.14), leaving only $c = n$ with coefficient $\\mu(1) = 1$.',
        tag: 'dual',
        chips: [{ text: '$\\sum_{k \\mid (n/c)} \\mu(k) = \\varepsilon(n/c)$', tone: 'green', tag: 'dual' }],
      },
      {
        label: '3. Backward direction via squarefree cancellation',
        whyMove: 'Prove the converse $f = F * \\mu \\implies F = f * \\mathbf{1}$ symmetrically by convolving both sides with $\\mathbf{1}$ and cancelling $\\mu * \\mathbf{1} = \\varepsilon$.',
        lines: [
          {
            math: 'f(n) = \\sum_{d \\mid n} \\mu(d)\\,F\\!\\left(\\frac{n}{d}\\right) = (F * \\mu)(n) \\quad \\forall n \\in \\mathbb{N} \\iff f = F * \\mu',
            reason: 'Both forms $\\sum \\mu(d)F(n/d)$ and $\\sum \\mu(n/d)F(d)$ agree by commutativity (Thm 6.12(1)).',
          },
          {
            math: 'f * \\mathbf{1} = (F * \\mu) * \\mathbf{1} = F * (\\mu * \\mathbf{1}) = F * \\varepsilon = F',
            reason: 'Associativity (Thm 6.12) and $\\mu * \\mathbf{1} = \\varepsilon$ (Lem 6.14) cancel $\\mu$ across the $2^{\\omega(n)}$ squarefree divisors, recovering $F = f * \\mathbf{1}$ and proving the symmetric equivalence $F = f * \\mathbf{1} \\iff f = F * \\mu$.',
            highlight: true,
          },
        ],
        math: [
          'f = F * \\mu \\implies f * \\mathbf{1} = (F * \\mu) * \\mathbf{1} = F * (\\mu * \\mathbf{1}) = F * \\varepsilon = F',
        ],
        note: 'Because $\\mu$ is supported on the $2^{\\omega(n)}$ squarefree divisors where $\\mu * \\mathbf{1} = \\varepsilon$, convolving $f = F * \\mu$ with $\\mathbf{1}$ cancels every inner divisor sum and recovers $F$, making $F = f * \\mathbf{1} \\iff f = F * \\mu$ completely symmetric.',
        tag: 'sqf',
        chips: [{ text: '$F = f * \\mathbf{1} \\iff f = F * \\mu$', tone: 'gold', tag: 'sqf' }],
      },
      {
        label: '4. Möbius inversion payoff and converse of Thm 6.9',
        whyMove: 'Combine $f = F * \\mu$ with multiplicativity of $\\mu$ and closure of multiplicative functions under $*$ (Thm 6.12(6)) to prove the converse of Thm 6.9.',
        lines: [
          {
            math: 'F \\text{ multiplicative},\\; \\mu \\text{ multiplicative (Def 6.13)} \\xrightarrow{\\text{Thm 6.12(6)}} f = F * \\mu \\text{ is multiplicative}',
            reason: 'Because $f$ is the Dirichlet convolution of two multiplicative functions, $f$ inherits multiplicativity immediately.',
          },
          {
            math: 'F(n) = \\sum_{d \\mid n} \\varphi(d) = n \\implies \\varphi(n) = \\sum_{d \\mid n} \\mu\\!\\left(\\frac{n}{d}\\right) d = \\sum_{d \\mid n} \\mu(d)\\,\\frac{n}{d}',
            reason: 'Inverting Gauss’s identity (Thm 6.10) illustrates the Hasse lattice cancellation and yields Euler’s formula in one line.',
            highlight: true,
          },
        ],
        math: [
          'F \\text{ multiplicative},\\; \\mu \\text{ multiplicative} \\implies f = F * \\mu \\text{ multiplicative}',
        ],
        note: 'By Thm 6.12(6), the Dirichlet convolution of two multiplicative functions is multiplicative, so $F = f * \\mathbf{1}$ is multiplicative if and only if $f$ is multiplicative.\n\nApplying $f = F * \\mu$ to Gauss’s identity $F(n) = n$ yields $\\varphi(n) = \\sum_{d \\mid n} \\mu(n/d)\\, d$, shown on the Hasse lattice.',
        isKeyManipulation: true,
        tag: 'mobius',
        chips: [{ text: '$F \\text{ mult.} \\iff f \\text{ mult.}$', tone: 'violet', tag: 'mobius' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Inclusion–Exclusion on Prime Factors',
        summary: 'View μ(n/d) as the exact inclusion–exclusion coefficient removing all proper divisor shells pᵢ | n/d.',
        steps: [
          {
            label: '1. Index proper divisors by missing prime factors',
            whyMove: 'Cover all proper divisors $c < n$ by the $r$ maximal proper-divisor shells $A_i = \\{c : c \\mid (n/p_i)\\}$ so $c = n$ is the lone element outside $\\bigcup_{i=1}^r A_i$.',
            lines: [
              {
                math: 'n = 1:\\; f(1) = F(1); \\qquad n = p_1^{e_1}\\cdots p_r^{e_r} \\; (r \\ge 1), \\qquad A_i := \\left\\{c \\in \\mathbb{N} : c \\mid \\frac{n}{p_i}\\right\\}',
                reason: 'For $n = 1$ the formula is trivial; for $n > 1$, each $A_i$ collects divisors missing at least one power of $p_i$.',
              },
              {
                math: 'c \\mid n,\\; c < n \\iff \\exists\\, i \\in \\{1, \\dots, r\\}:\\; v_{p_i}(c) < e_i \\iff c \\in \\bigcup_{i=1}^r A_i',
                reason: 'A divisor $c$ is strictly smaller than $n$ if and only if at least one prime $p_i$ drops below its exponent $e_i$, leaving only $c = n$ outside.',
                highlight: true,
              },
            ],
            math: ['n = p_1^{e_1} \\cdots p_r^{e_r}, \\qquad A_i := \\{c \\mid n : c \\mid (n / p_i)\\} \\quad (1 \\le i \\le r)'],
            note: 'When $n = 1$, $r = 0$ and the formula reduces directly to $f(1) = F(1)$. For $n > 1$, every proper divisor $c < n$ divides $n/p_i$ for at least one prime $p_i \\mid n$, whereas $c = n$ belongs to none of the sets $A_i$.',
            tag: 'ie-sets',
            chips: [{ text: '$c < n \\iff c \\in \\bigcup A_i$', tone: 'blue', tag: 'ie-sets' }],
          },
          {
            label: '2. Intersections correspond to square-free divisors k | n',
            whyMove: 'Identify each intersection $\\bigcap_{i \\in S} A_i$ as the full divisor set of $n/k_S$ for the square-free product $k_S = \\prod_{i \\in S} p_i$, matching inclusion–exclusion signs to $\\mu(k_S)$.',
            lines: [
              {
                math: 'S \\subseteq \\{1, \\dots, r\\},\\; k_S := \\prod_{i \\in S} p_i \\implies \\bigcap_{i \\in S} A_i = \\left\\{c \\in \\mathbb{N} : c \\mid \\frac{n}{k_S}\\right\\}',
                reason: 'Missing at least one power of every $p_i$ ($i \\in S$) is equivalent to dividing $n / \\prod_{i \\in S} p_i = n/k_S$.',
              },
              {
                math: '\\sum_{c \\in \\bigcap_{i \\in S} A_i} f(c) = \\sum_{c \\mid (n/k_S)} f(c) = F\\!\\left(\\frac{n}{k_S}\\right), \\qquad (-1)^{|S|} = \\mu(k_S)',
                reason: 'Summing $f$ over the intersection evaluates to $F(n/k_S)$, and the sign $(-1)^{|S|}$ matches $\\mu(k_S)$ by Def 6.13.',
                highlight: true,
              },
            ],
            math: ['k_S := \\prod_{i \\in S} p_i; \\qquad \\bigcap_{i \\in S} A_i = \\left\\{c : c \\mid \\frac{n}{k_S}\\right\\} \\implies \\sum_{c \\in \\bigcap_{i \\in S} A_i} f(c) = F\\!\\left(\\frac{n}{k_S}\\right)'],
            note: 'A subset $S \\subseteq \\{1, \\dots, r\\}$ of size $|S|$ corresponds bijectively to the square-free divisor $k_S$ with sign $(-1)^{|S|} = \\mu(k_S)$.',
            isKeyManipulation: true,
            tag: 'ie-inter',
            chips: [{ text: '$(-1)^{|S|} = \\mu(k_S)$', tone: 'green', tag: 'ie-inter' }],
          },
          {
            label: '3. Apply Inclusion–Exclusion to isolate f(n)',
            whyMove: 'Subtract the weighted union $\\bigcup_{i=1}^r A_i$ from $F(n)$ via Inclusion–Exclusion and pad the sum with zero-weighted non-squarefree divisors $k \\mid n$.',
            lines: [
              {
                math: 'f(n) = F(n) - \\sum_{c \\in \\bigcup_{i=1}^r A_i} f(c) = \\sum_{S \\subseteq \\{1,\\dots,r\\}} (-1)^{|S|}\\, F\\!\\left(\\frac{n}{k_S}\\right)',
                reason: 'The Principle of Inclusion–Exclusion cancels every proper divisor $c < n$ and leaves $f(n)$ with weight $1$.',
              },
              {
                math: '\\sum_{S \\subseteq \\{1,\\dots,r\\}} \\mu(k_S)\\, F\\!\\left(\\frac{n}{k_S}\\right) = \\sum_{k \\mid n} \\mu(k)\\, F\\!\\left(\\frac{n}{k}\\right)',
                reason: 'Any divisor $k \\mid n$ divisible by a prime square has $\\mu(k) = 0$ (Def 6.13), extending the sum cleanly over all $k \\mid n$.',
                highlight: true,
              },
            ],
            math: ['f(n) = F(n) - \\sum_{i} F(n/p_i) + \\sum_{i < j} F(n/(p_i p_j)) - \\cdots = \\sum_{k \\mid n} \\mu(k)\\, F\\!\\left(\\frac{n}{k}\\right)'],
            note: 'Non-square-free divisors carry $\\mu(k) = 0$ and drop out automatically, showing that Möbius inversion is inclusion–exclusion on the divisor lattice.',
            tag: 'ie-done',
            chips: [{ text: '$f(n) = \\sum_{k \\mid n} \\mu(k) F(n/k)$', tone: 'gold', tag: 'ie-done' }],
          },
        ],
      },
    ],
    takeaway:
      'In the Hasse cube above, $\\mu(n/d)$ cancels every node below $n$ on $n = 2 \\cdot 3 \\cdot 5 = 30$. Algebraically, $F = f * \\mathbf{1} \\iff f = F * \\mu$ also lets you prove that $f$ is multiplicative by verifying multiplicativity of its divisor sum $F$.',
    pitfall:
      'Möbius inversion requires $F(d) = \\sum_{c \\mid d} f(c)$ to hold for every divisor $d \\mid n$ (not just at a single value of $n$), and keep the argument order straight: $f(n) = \\sum_{d \\mid n} \\mu(d) F(n/d)$, not $\\sum_{d \\mid n} \\mu(d) F(d)$.',
    relations: [
      { kind: 'requires', target: '6/def-6.13' },
      { kind: 'requires', target: '6/lem-6.14' },
      { kind: 'requires', target: '6/thm-6.12' },
    ],
  },
  {
    id: 'thm-6.16',
    chapter: 6,
    badge: 'Thm 6.16',
    title: 'Dirichlet Convolution Identities for τ, σ, σₖ, and φ',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 220,
    statement:
      'The classical arithmetic functions satisfy the following Dirichlet convolution identities and their Möbius inversions: (1) $\\tau = \\mathbf{1} * \\mathbf{1} \\iff \\mathbf{1} = \\tau * \\mu$; (2) $\\sigma = \\operatorname{id} * \\mathbf{1} \\iff \\operatorname{id} = \\sigma * \\mu$; (3) $\\sigma_k = \\operatorname{id}_k * \\mathbf{1} \\iff \\operatorname{id}_k = \\sigma_k * \\mu$; (4) $\\varphi * \\mathbf{1} = \\operatorname{id} \\iff \\varphi = \\operatorname{id} * \\mu$, yielding $\\varphi(n) = \\sum_{d \\mid n} \\mu(d)\\frac{n}{d} = n \\prod_{p \\mid n}\\left(1 - \\frac{1}{p}\\right)$; (5) $\\varphi * \\tau = \\sigma$ and $\\varphi * \\sigma = \\operatorname{id} * \\operatorname{id} = \\operatorname{id} \\cdot \\tau$ (pointwise: $(\\varphi * \\sigma)(n) = n\\,\\tau(n)$).',
    keyIdea:
      'Once $\\tau, \\sigma, \\varphi$ are expressed as products of the generators $\\mathbf{1}, \\operatorname{id}, \\mu$, every classical identity becomes a one-line cancellation in the commutative ring $(\\mathcal{A}, +, *)$.',
    steps: [
      {
        label: '1. Direct inversions for τ, σ, and σₖ',
        math: [
          '\\sum_{d \\mid n} \\mu(d)\\,\\tau\\!\\left(\\frac{n}{d}\\right) = 1, \\qquad \\sum_{d \\mid n} \\mu(d)\\,\\sigma\\!\\left(\\frac{n}{d}\\right) = n, \\qquad \\sum_{d \\mid n} \\mu(d)\\,\\sigma_k\\!\\left(\\frac{n}{d}\\right) = n^k',
        ],
        note: 'Multiply $\\tau = \\mathbf{1} * \\mathbf{1}$, $\\sigma = \\operatorname{id} * \\mathbf{1}$, and $\\sigma_k = \\operatorname{id}_k * \\mathbf{1}$ on the right by $\\mu$ and cancel $\\mathbf{1} * \\mu = \\varepsilon$.',
        tag: 'inv-basic',
        chips: [{ text: '$\\sigma * \\mu = \\operatorname{id}$', tone: 'blue', tag: 'inv-basic' }],
      },
      {
        label: '2. Invert Gauss’s identity to derive Euler’s product formula',
        math: [
          '\\varphi = \\operatorname{id} * \\mu \\implies \\varphi(n) = \\sum_{d \\mid n} \\mu(d)\\,\\frac{n}{d} = n \\sum_{d \\mid n} \\frac{\\mu(d)}{d} = n \\prod_{p \\mid n} \\left(1 - \\frac{1}{p}\\right)',
        ],
        note: 'Gauss’s identity $\\varphi * \\mathbf{1} = \\operatorname{id}$ inverts to $\\varphi = \\operatorname{id} * \\mu$; factoring out $n$ and applying Def 6.13’s square-free product gives Euler’s product formula directly.',
        isKeyManipulation: true,
        tag: 'euler-from-mu',
        chips: [{ text: '$\\varphi = \\operatorname{id} * \\mu$', tone: 'green', tag: 'euler-from-mu' }],
      },
      {
        label: '3. Cross-convolutions φ ∗ τ = σ and (φ ∗ σ)(n) = n τ(n)',
        math: [
          '\\varphi * \\tau = (\\varphi * \\mathbf{1}) * \\mathbf{1} = \\operatorname{id} * \\mathbf{1} = \\sigma',
          '\\varphi * \\sigma = (\\varphi * \\mathbf{1}) * \\operatorname{id} = \\operatorname{id} * \\operatorname{id} = \\operatorname{id} \\cdot \\tau \\iff (\\varphi * \\sigma)(n) = n\\,\\tau(n)',
        ],
        note: 'Because $\\operatorname{id}(d)\\,\\operatorname{id}(n/d) = d \\cdot (n/d) = n$ is constant over every divisor $d \\mid n$, $(\\operatorname{id} * \\operatorname{id})(n) = \\sum_{d \\mid n} n = n\\,\\tau(n) = (\\operatorname{id} \\cdot \\tau)(n)$; keep Dirichlet convolution $*$ distinct from the pointwise product $\\cdot$.',
        isKeyManipulation: true,
        tag: 'cross-conv',
        chips: [
          { text: '$\\varphi * \\tau = \\sigma$', tone: 'gold', tag: 'cross-conv' },
          { text: '$\\varphi * \\sigma = n\\,\\tau(n)$', tone: 'violet', tag: 'cross-conv' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Prime-Power Check of φ ∗ σ = n τ(n)',
        summary: 'Verify multiplicativity of both sides and evaluate the telescoping sum directly on $n = p^k$.',
        steps: [
          {
            label: '1. Reduce to prime powers pᵏ by multiplicativity',
            whyMove: 'Invoke closure of multiplicative functions under Dirichlet convolution and pointwise products so the identity reduces to verifying a single prime power $n = p^k$.',
            lines: [
              {
                math: '\\varphi,\\; \\sigma \\text{ multiplicative} \\xrightarrow{\\text{Thm 6.12(6)}} \\varphi * \\sigma \\text{ is multiplicative}',
                reason: 'Dirichlet convolution preserves multiplicativity (Thm 6.12(6)), and $(\\varphi * \\sigma)(1) = 1$.',
              },
              {
                math: '\\operatorname{id},\\; \\tau \\text{ multiplicative} \\implies (\\operatorname{id} \\cdot \\tau)(mn) = mn\\,\\tau(m)\\tau(n) \\quad (\\gcd(m, n) = 1)',
                reason: 'The pointwise product of two multiplicative functions is multiplicative by Def 6.8.',
              },
              {
                math: '(\\varphi * \\sigma)(n) = n\\,\\tau(n) \\;\\forall n \\ge 1 \\iff (\\varphi * \\sigma)(p^k) = p^k\\,\\tau(p^k) \\;\\forall \\text{ prime powers } p^k',
                reason: 'By Def 6.8’s prime-power splitting principle, matching values on every $p^k$ ($k \\ge 1$) proves global equality.',
                highlight: true,
              },
            ],
            math: ['\\varphi,\\; \\sigma \\text{ multiplicative} \\implies \\varphi * \\sigma \\text{ and } \\operatorname{id} \\cdot \\tau \\text{ are both multiplicative}'],
            note: 'Because both sides are multiplicative (Thm 6.12(6)), agreement on every prime power $n = p^k$ forces equality for all $n \\ge 1$.',
            tag: 'pp-mult',
            chips: [{ text: 'Check $n = p^k$ only', tone: 'blue', tag: 'pp-mult' }],
          },
          {
            label: '2. Expand (φ ∗ σ)(pᵏ) term by term',
            whyMove: 'Separate the $j = 0$ term from $j \\ge 1$ so the factor $(p - 1)$ inside $\\varphi(p^j) = p^{j-1}(p - 1)$ cancels the denominator of $\\sigma(p^{k-j})$.',
            lines: [
              {
                math: '(\\varphi * \\sigma)(p^k) = \\varphi(1)\\sigma(p^k) + \\sum_{j=1}^k \\varphi(p^j)\\,\\sigma(p^{k-j})',
                reason: 'Divisors of $p^k$ are $p^j$ ($0 \\le j \\le k$); $\\varphi(1) = 1$ differs from the $j \\ge 1$ formula $p^{j-1}(p - 1)$.',
              },
              {
                math: '\\varphi(p^j)\\,\\sigma(p^{k-j}) = p^{j-1}(p - 1) \\cdot \\frac{p^{k - j + 1} - 1}{p - 1} = p^{j-1}\\bigl(p^{k - j + 1} - 1\\bigr) = p^k - p^{j-1}',
                reason: 'By Lem 5.7 and Thm 6.2, the $(p - 1)$ factors cancel cleanly for every $1 \\le j \\le k$, leaving $p^k - p^{j-1}$.',
                highlight: true,
              },
            ],
            math: [
              '(\\varphi * \\sigma)(p^k) = \\varphi(1)\\sigma(p^k) + \\sum_{j=1}^k \\varphi(p^j)\\sigma(p^{k-j})',
              '= \\frac{p^{k+1} - 1}{p - 1} + \\sum_{j=1}^k p^{j-1}(p - 1) \\cdot \\frac{p^{k - j + 1} - 1}{p - 1}',
            ],
            note: 'For $k = 0$, both sides equal $1$. For $k \\ge 1$, the factor $(p - 1)$ from $\\varphi(p^j) = p^{j-1}(p - 1)$ cancels the $(p - 1)$ denominator of $\\sigma(p^{k-j})$ in every term $1 \\le j \\le k$, turning the sum into $p^k - p^{j-1}$.',
            isKeyManipulation: true,
            tag: 'pp-expand',
            chips: [{ text: '$(p - 1)$ cancels in every term', tone: 'green', tag: 'pp-expand' }],
          },
          {
            label: '3. Collapse the geometric sum to (k + 1) pᵏ',
            whyMove: 'Sum the $k$ identical copies of $p^k$ and subtract the finite geometric series $\\sum_{j=1}^k p^{j-1}$ against the leading $\\sigma(p^k)$ fraction.',
            lines: [
              {
                math: '(\\varphi * \\sigma)(p^k) = \\frac{p^{k+1} - 1}{p - 1} + \\sum_{j=1}^k \\bigl(p^k - p^{j-1}\\bigr) = \\frac{p^{k+1} - 1}{p - 1} + k p^k - \\frac{p^k - 1}{p - 1}',
                reason: 'Summing $p^{j-1}$ from $j = 1$ to $k$ evaluates to the finite geometric sum $(p^k - 1)/(p - 1)$.',
              },
              {
                math: '\\frac{(p^{k+1} - 1) - (p^k - 1)}{p - 1} + k p^k = \\frac{p^k(p - 1)}{p - 1} + k p^k = p^k + k p^k = (k + 1)p^k = p^k\\,\\tau(p^k)',
                reason: 'The two fractions simplify to $p^k$, combining with $k p^k$ to match $p^k\\tau(p^k)$ (Thm 6.2) for every $k \\ge 1$.',
                highlight: true,
              },
            ],
            math: [
              '(\\varphi * \\sigma)(p^k) = \\frac{p^{k+1} - 1}{p - 1} + \\sum_{j=1}^k \\bigl(p^k - p^{j-1}\\bigr) = \\frac{p^{k+1} - 1}{p - 1} + k p^k - \\frac{p^k - 1}{p - 1} = (k + 1)p^k = p^k \\tau(p^k)',
            ],
            note: 'The two geometric fractions subtract to $\\frac{p^{k+1} - p^k}{p - 1} = p^k$, which combines with $k p^k$ to give $(k + 1)p^k = p^k \\tau(p^k)$.',
            tag: 'pp-done',
            chips: [{ text: '$(k + 1)p^k = p^k\\tau(p^k)$', tone: 'gold', tag: 'pp-done' }],
          },
        ],
      },
    ],
    takeaway:
      'Memorize the four generator identities ($\\tau = \\mathbf{1} * \\mathbf{1}$, $\\sigma = \\operatorname{id}*\\mathbf{1}$, $\\varphi = \\operatorname{id}*\\mu$, $\\mu = \\mathbf{1}^{-1}$): any convolution among $\\tau, \\sigma, \\varphi, \\mu$ reduces to rearranging factors of $\\mathbf{1}$ and $\\operatorname{id}$.',
    pitfall:
      'Keep Dirichlet convolution $(f * g)(n) = \\sum_{d \\mid n} f(d)g(n/d)$ separate from pointwise multiplication $(f \\cdot g)(n) = f(n)g(n)$: for example, $(\\operatorname{id} * \\operatorname{id})(n) = n\\tau(n)$, not $n^2$.',
    relations: [
      { kind: 'requires', target: '6/def-6.11' },
      { kind: 'requires', target: '6/thm-6.10' },
      { kind: 'requires', target: '6/thm-6.15' },
      { kind: 'appliesTo', target: '6/l3.4' },
      { kind: 'motivates', target: '6/thm-6.17' },
    ],
  },
  {
    id: 'thm-6.17',
    chapter: 6,
    badge: 'Thm 6.17',
    title: 'Jacobi’s Two-Square Counting Formula r₂(n) = 4(χ₄ ∗ 1)(n)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 221,
    source: 'Curriculum Pillar · Dirichlet Convolution Application',
    statement:
      'Let $r_2(n) = \\#\\{(x, y) \\in \\mathbb{Z}^2 : x^2 + y^2 = n\\}$ count all ordered integer representations (including signs and swaps), and define the mod-$4$ character $\\chi_4(m) = +1$ if $m \\equiv 1 \\pmod{4}$, $-1$ if $m \\equiv 3 \\pmod{4}$, and $0$ if $2 \\mid m$. Then for every $n \\ge 1$, $r_2(n) = 4(\\chi_4 * \\mathbf{1})(n) = 4\\bigl(d_1(n) - d_3(n)\\bigr)$, where $d_1(n)$ and $d_3(n)$ count the positive divisors of $n$ congruent to $1$ and $3 \\pmod{4}$, respectively.',
    keyIdea:
      'Both $r_2(n)/4$ and $(\\chi_4 * \\mathbf{1})(n)$ are multiplicative arithmetic functions, where $r_2(n)/4$ counts Gaussian integers $x + iy$ of norm $n$ up to the four units $\\{\\pm 1, \\pm i\\}$.\n\nChecking that they match on $2^e$, $p^e$ for $p \\equiv 1 \\pmod{4}$, and $p^e$ for $p \\equiv 3 \\pmod{4}$ proves equality for every $n$.',
    whyItWorks:
      'Counting integer points $(x, y)$ on the circle $x^2 + y^2 = n$ becomes multiplicative once we factor $n$ in $\\mathbb{Z}[i]$.\n\nPrimes $p \\equiv 1 \\pmod{4}$ split and give $e + 1$ norm-$p^e$ choices, while primes $p \\equiv 3 \\pmod{4}$ stay inert and allow solutions only for even $e$. The excess $d_1(n) - d_3(n)$ reproduces those exact prime-power counts.',
    steps: [
      {
        label: '1. Verify Multiplicativity of (χ₄ ∗ 1)(n) via Theorem 6.12',
        math: [
          '\\chi_4 \\text{ completely multiplicative} \\implies (\\chi_4 * \\mathbf{1})(n) = \\sum_{d \\mid n} \\chi_4(d) = d_1(n) - d_3(n) \\text{ is multiplicative}',
        ],
        note: 'Because $\\chi_4$ and $\\mathbf{1}$ are both multiplicative, their Dirichlet convolution $\\chi_4 * \\mathbf{1}$ is multiplicative by Theorem 6.12, so it is completely determined by its values on prime powers.',
        tag: 'mult',
        chips: [{ text: '$\\chi_4 * \\mathbf{1}$ is multiplicative', tone: 'blue', tag: 'mult' }],
      },
      {
        label: '2. Evaluate (χ₄ ∗ 1)(pᵉ) on the Three Prime Residue Classes',
        math: [
          '(\\chi_4 * \\mathbf{1})(2^e) = \\chi_4(1) = 1, \\qquad (\\chi_4 * \\mathbf{1})(p^e) = 1 + 1 + \\cdots + 1 = e + 1 \\; (p \\equiv 1 \\pmod{4})',
          '(\\chi_4 * \\mathbf{1})(p^e) = 1 - 1 + 1 - \\cdots + (-1)^e = \\begin{cases} 1 & \\text{if } 2 \\mid e, \\\\ 0 & \\text{if } 2 \\nmid e \\end{cases} \\qquad (p \\equiv 3 \\pmod{4})',
        ],
        note: 'This already implies $d_1(n) - d_3(n) > 0$ if and only if every prime $p \\equiv 3 \\pmod{4}$ appears with an even exponent in $n$, matching Fermat’s two-square criterion.',
        isKeyManipulation: true,
        tag: 'prime-powers',
        chips: [
          { text: '$p \\equiv 1 \\implies e + 1$', tone: 'green', tag: 'prime-powers' },
          { text: '$p \\equiv 3 \\implies 1 \\text{ if } 2 \\mid e,\\; 0 \\text{ else}$', tone: 'gold', tag: 'prime-powers' },
        ],
      },
      {
        label: '3. Count Norm-n Gaussian Integers Modulo 4 Units',
        math: [
          '|x + iy|^2 = x^2 + y^2 = n, \\qquad \\mathbb{Z}[i]^{\\times} = \\{\\pm 1, \\pm i\\} \\; (|\\mathbb{Z}[i]^{\\times}| = 4)',
          '2 = -i(1 + i)^2 \\; (1\\text{ choice}), \\quad p = \\pi\\bar{\\pi} \\; ((\\pi^e), \\dots, (\\bar{\\pi}^e):\\; e+1\\text{ choices}), \\quad p \\equiv 3 \\text{ inert} \\; (1 \\text{ if } 2 \\mid e,\\; 0 \\text{ else})',
        ],
        note: 'Using unique factorization in $\\mathbb{Z}[i]$ (nearest-lattice Euclidean division gives norm remainder $\\le \\frac{1}{2}|\\beta|^2$) and prime splitting for $p \\equiv 1 \\pmod{4}$ (proved independently in Ch. 9, Thm 9.18), count norm-$n$ elements modulo $\\{\\pm 1, \\pm i\\}$. Each $p = \\pi\\bar{\\pi}$ gives $e + 1$ ideals $(\\pi^e), (\\pi^{e-1}\\bar{\\pi}), \\dots, (\\bar{\\pi}^e)$.\n\nHere $\\pi$ and $\\bar{\\pi}$ are non-associate: if $\\bar{\\pi}$ were a unit multiple of $\\pi$, then $p = |\\pi|^2$ would be a square or even.\n\nEach $p \\equiv 3 \\pmod{4}$ is inert since squares are $0, 1 \\pmod{4}$, giving $1$ choice if $2 \\mid e$ and $0$ otherwise, while $2 = -i(1 + i)^2$ gives $1$ choice. By UFD splitting across coprime prime powers, $r_2(n)/4$ is multiplicative and matches $\\chi_4 * \\mathbf{1}$ on all prime powers.',
        isKeyManipulation: true,
        tag: 'gaussian-ufd',
        chips: [{ text: '$r_2(n)/4 = (\\chi_4 * \\mathbf{1})(n)$ on all $p^e$', tone: 'violet', tag: 'gaussian-ufd' }],
      },
      {
        label: '4. Conclude r₂(n) = 4(d₁(n) − d₃(n)) and Verify Concrete Values',
        math: [
          '\\frac{r_2(n)}{4} = (\\chi_4 * \\mathbf{1})(n) = d_1(n) - d_3(n) \\implies r_2(n) = 4\\bigl(d_1(n) - d_3(n)\\bigr)',
          'r_2(25) = 4(3 - 0) = 12, \\quad r_2(65) = 4(4 - 0) = 16 \\; (65 = 8^2+1^2 = 7^2+4^2), \\quad r_2(9) = 4, \\quad r_2(15) = 0',
        ],
        note: 'Because $r_2(n)/4$ and $d_1(n) - d_3(n)$ are both multiplicative and match on every prime power $p^e$, they agree for every $n \\ge 1$, proving $r_2(n) = 4(d_1(n) - d_3(n))$.\n\nFor instance, $65 = 5 \\cdot 13$ has four divisors $1, 5, 13, 65 \\equiv 1 \\pmod{4}$, matching the $16$ signed ordered pairs formed from $(\\pm 8, \\pm 1)$, $(\\pm 7, \\pm 4)$, and their swaps.',
        tag: 'checks',
        chips: [{ text: '$r_2(n) = 4(d_1(n) - d_3(n))$', tone: 'gold', tag: 'checks' }],
      },
    ],
    takeaway:
      'When a problem asks for the exact number of integer solutions to $x^2 + y^2 = n$ rather than mere existence, Jacobi’s formula $r_2(n) = 4(d_1(n) - d_3(n))$ reduces the count to classifying odd divisors of $n$ modulo $4$.',
    pitfall:
      'The formula $r_2(n) = 4(d_1(n) - d_3(n))$ counts ordered, signed pairs $(x, y) \\in \\mathbb{Z}^2$, so $(3, 4)$, $(4, 3)$, and $(-3, 4)$ are all counted separately.\n\nIf a problem asks for unordered nonnegative pairs $0 \\le x \\le y$, do not divide by $8$ blindly. Check whether $n$ is a square or twice a square, since axis points $(a, 0)$ and diagonal points $(a, a)$ have $4$ symmetries instead of $8$.',
    relations: [
      { kind: 'requires', target: '6/def-6.11' },
      { kind: 'requires', target: '6/thm-6.12' },
      { kind: 'generalizes', target: '9/thm-9.18' },
    ],
  },
  {
    id: 'thm-6.18',
    chapter: 6,
    badge: 'Thm 6.18',
    title: 'Symmetry Pairing: Sum of Coprime Residues Below n Equals ½nφ(n)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    source: 'Classic Pairing Gem · Burton §7.2',
    statement:
      'For every integer $n > 1$, the sum of all positive integers less than $n$ and coprime to $n$ is exactly $\\sum_{\\substack{1 \\le k < n \\\\ \\gcd(k, n) = 1}} k = \\frac{1}{2}\\, n\\, \\varphi(n)$.',
    keyIdea:
      'Pair each coprime integer $k$ with $n - k$: because $\\gcd(k, n) = \\gcd(n - k, n)$, the reduced residues below $n$ are symmetric about $n/2$.',
    whyItWorks:
      'Listing all $\\varphi(n)$ coprime residues in increasing order and adding the reversed list pairs $k$ with $n - k$ in every column, so $2S = n\\,\\varphi(n)$.',
    steps: [
      {
        label: '1. Verify Mirror Symmetry k ↔ n − k',
        math: [
          '\\gcd(k, n) = \\gcd(n - k, n) \\implies \\bigl(\\gcd(k, n) = 1 \\iff \\gcd(n - k, n) = 1\\bigr)',
        ],
        note: 'By Euclidean Reduction Invariance (Lem 1.9), subtracting $k$ from $n$ leaves the $\\gcd$ with $n$ unchanged. Therefore $k \\in \\{1, \\dots, n - 1\\}$ is coprime to $n$ if and only if $n - k$ is also coprime to $n$.',
        isKeyManipulation: true,
        tag: 'sym-gcd',
        chips: [{ text: '$\\gcd(k, n) = \\gcd(n - k, n)$', tone: 'blue', tag: 'sym-gcd' }],
      },
      {
        label: '2. Reverse the Sum and Add Column by Column',
        math: [
          'S = \\sum_{\\substack{1 \\le k < n \\\\ \\gcd(k, n) = 1}} k = \\sum_{\\substack{1 \\le k < n \\\\ \\gcd(k, n) = 1}} (n - k) \\implies 2S = \\sum_{\\substack{1 \\le k < n \\\\ \\gcd(k, n) = 1}} n = n\\,\\varphi(n)',
        ],
        note: 'Adding the sum $S$ to its reversed copy cancels $k$ and $-k$ term by term, leaving $\\varphi(n)$ copies of $n$. Dividing by $2$ yields $S = \\frac{1}{2} n \\varphi(n)$.',
        isKeyManipulation: true,
        tag: 'sym-sum',
        chips: [{ text: '$2S = n\\,\\varphi(n) \\implies S = \\frac{1}{2}n\\varphi(n)$', tone: 'gold', tag: 'sym-sum' }],
      },
      {
        label: '3. Corollary: φ(n) Is Always Even for n ≥ 3',
        math: [
          'k = n - k \\iff n = 2k \\implies \\gcd(k, n) = \\gcd(k, 2k) = k > 1 \\quad (n \\ge 3)',
          '\\text{no fixed points} \\implies \\text{disjoint pairs} \\implies 2 \\mid \\varphi(n)',
        ],
        note: 'Because $k = n - k$ forces $n = 2k$ and $\\gcd(k, 2k) = k > 1$ for $n \\ge 3$, the involution $k \\mapsto n - k$ has no fixed points, partitioning the coprime residues into disjoint pairs and proving that $\\varphi(n)$ is even for all $n \\ge 3$ (whereas $n = 2$ has the lone fixed point $k = 1$, matching $\\varphi(2) = 1$).',
        tag: 'sym-even',
        chips: [{ text: 'No fixed points $\\implies 2 \\mid \\varphi(n)$ ($n \\ge 3$)', tone: 'green', tag: 'sym-even' }],
      },
    ],
    takeaway:
      'When a problem asks for the sum of reduced residues below $n$ (or the average of all reduced fractions $k/n$ in $(0, 1)$), pairing $k \\leftrightarrow n - k$ gives the answer immediately: the average is $n/2$ (or $1/2$ for fractions).',
    pitfall:
      'Check the hypothesis $n > 1$: at $n = 1$, $\\frac{1}{2}(1)\\varphi(1) = \\frac{1}{2}$ fails because the sole coprime residue $k = 1$ equals $n$ rather than lying strictly below $n$ (so the sum over $1 \\le k < 1$ is $0$ and over $1 \\le k \\le 1$ is $1$, neither matching $\\frac{1}{2}$).',
    relations: [
      { kind: 'requires', target: '1/lem-1.9' },
      { kind: 'requires', target: '5/def-5.6' },
    ],
  },
];
