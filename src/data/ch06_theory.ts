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
        note: 'All sums range strictly over positive divisors $d \\ge 1$ of $n$. Negative divisors are excluded by convention.',
        isKeyManipulation: true,
        tag: 'sigma-k',
        chips: [
          { text: '$\\tau(n) = \\sigma_0(n)$', tone: 'green', tag: 'sigma-k' },
          { text: '$\\sigma(n) = \\sigma_1(n)$', tone: 'gold', tag: 'sigma-k' },
        ],
      },
      {
        label: '3. Aliquot sum and prime-factor counters ω, Ω',
        math: ['s(n) = \\sigma(n) - n, \\qquad \\omega(n) = r, \\qquad \\Omega(n) = e_1 + \\cdots + e_r \\quad (n = p_1^{e_1}\\cdots p_r^{e_r})'],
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
    title: 'Prime-Power Product Formulas for τ, σ, and σ_k',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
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
        note: 'Setting $k = 1$ yields the closed-form product for $\\sigma(n)$; for $n = 360 = 2^3 \\cdot 3^2 \\cdot 5$, $\\tau(360) = 4 \\cdot 3 \\cdot 2 = 24$ and $\\sigma(360) = 15 \\cdot 13 \\cdot 6 = 1170$.',
        tag: 'geo-closed',
        chips: [{ text: '$\\sigma(p^e) = \\frac{p^{e+1}-1}{p-1}$', tone: 'violet', tag: 'geo-closed' }],
      },
    ],
    takeaway:
      'For any problem giving $\\tau(n)$, factor the target $\\tau$-value into factors $\\ge 2$ to recover candidate exponent patterns $(e_1, \\dots, e_r)$; to minimize $n$, assign larger exponents to smaller primes $2, 3, 5, \\dots$.',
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
        math: ['\\iota : D(n) \\to D(n), \\qquad \\iota(d) = \\frac{n}{d}, \\qquad \\iota(\\iota(d)) = d'],
        note: 'As $d$ runs over all positive divisors $D(n)$ of $n$, its partner $n/d$ runs over the exact same set in reverse order. A fixed point satisfies $d = n/d \\iff d^2 = n$.',
        tag: 'involution',
        chips: [{ text: '$d \\leftrightarrow n/d$', tone: 'blue', tag: 'involution' }],
      },
      {
        label: '2. Product of all divisors P = n^(τ(n)/2)',
        math: ['P^2 = \\left(\\prod_{d \\mid n} d\\right)\\left(\\prod_{d \\mid n} \\frac{n}{d}\\right) = \\prod_{d \\mid n} n = n^{\\tau(n)} \\implies P = n^{\\tau(n)/2}'],
        note: 'Multiplying the product by its reversed copy collapses every factor to $n$. Taking the positive square root works even when $\\tau(n)$ is odd, because then $n$ is a square so $n^{1/2} \\in \\mathbb{N}$.',
        isKeyManipulation: true,
        tag: 'div-prod',
        chips: [{ text: '$\\prod_{d \\mid n} d = n^{\\tau(n)/2}$', tone: 'green', tag: 'div-prod' }],
      },
      {
        label: '3. Parity of τ(n) and sum of reciprocals',
        math: [
          '\\tau(n) \\text{ odd} \\iff \\text{every } (e_i + 1) \\text{ odd} \\iff \\text{every } e_i \\text{ even} \\iff n = m^2',
          '\\sum_{d \\mid n} \\frac{1}{d} = \\frac{1}{n} \\sum_{d \\mid n} \\frac{n}{d} = \\frac{1}{n} \\sum_{d\' \\mid n} d\' = \\frac{\\sigma(n)}{n}',
        ],
        note: 'Both the involution (unique fixed point $\\sqrt{n}$) and the product formula $\\prod(e_i+1)$ independently confirm $\\tau(n)$ is odd $\\iff n$ is a perfect square ($n = m^2$). Re-indexing $d\' = n/d$ turns reciprocal sums into $\\sigma(n)/n$.',
        isKeyManipulation: true,
        tag: 'parity-recip',
        chips: [
          { text: '$\\tau(n) \\text{ odd} \\iff n = m^2$', tone: 'gold', tag: 'parity-recip' },
          { text: '$\\sum 1/d = \\sigma(n)/n$', tone: 'violet', tag: 'parity-recip' },
        ],
      },
      {
        label: '4. Universal bound τ(n) < 2√n',
        math: [
          'n = m^2: \\quad |\\{d < \\sqrt{n}\\}| \\le \\sqrt{n} - 1 \\implies \\tau(n) \\le 2(\\sqrt{n}-1) + 1 = 2\\sqrt{n} - 1 < 2\\sqrt{n}',
          'n \\ne m^2: \\quad |\\{d < \\sqrt{n}\\}| \\le \\lfloor\\sqrt{n}\\rfloor < \\sqrt{n} \\implies \\tau(n) \\le 2\\lfloor\\sqrt{n}\\rfloor < 2\\sqrt{n}',
        ],
        note: 'Every pair $\\{d, n/d\\}$ contains exactly one divisor $d < \\sqrt{n}$, and there are fewer than $\\sqrt{n}$ positive integers below $\\sqrt{n}$.',
        tag: 'two-sqrt',
        chips: [{ text: '$\\tau(n) < 2\\sqrt{n}$', tone: 'red', tag: 'two-sqrt' }],
      },
    ],
    takeaway:
      'Whenever a problem mentions an odd divisor count, a product of all divisors, or a sum of divisor reciprocals, immediately invoke the involution $d \\leftrightarrow n/d$ (used verbatim in ISI UGA 2023 Q15 and ISI 2016 UGA Q72).',
    pitfall:
      'Do not confuse $\\tau(n) < 2\\sqrt{n}$ with $\\tau(n) \\le \\sqrt{n}$: for small $n$ such as $n = 12$, $\\tau(12) = 6 > \\sqrt{12} \\approx 3.46$, whereas $6 < 2\\sqrt{12} \\approx 6.93$ holds for ALL $n \\ge 1$!',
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
    page: 212,
    statement:
      'A positive integer $n$ is called: (1) **perfect** if $\\sigma(n) = 2n$ (equivalently $s(n) = n$); (2) **deficient** if $\\sigma(n) < 2n$ (e.g., all primes and prime powers); (3) **abundant** if $\\sigma(n) > 2n$ (smallest: $12$, smallest odd: $945$). For integers $n \\ge 1$, the $n$-th **Mersenne number** is $M_n = 2^n - 1$ (a **Mersenne prime** when $M_n$ is prime). For integers $n \\ge 0$, the $n$-th **Fermat number** is $F_n = 2^{2^n} + 1$ (a **Fermat prime** when $F_n$ is prime; the known Fermat primes are $F_0=3, F_1=5, F_2=17, F_3=257, F_4=65537$, while $F_5 = 641 \\cdot 6700417$).',
    keyIdea:
      'Perfect numbers sit on the razor edge $\\sigma(n)/n = 2$ between deficient and abundant numbers; Mersenne primes build all even perfect numbers, while Fermat primes govern $2^{2^n} + 1$ factorizations.',
    steps: [
      {
        label: '1. Classification by abundancy index σ(n)/n',
        math: ['\\frac{\\sigma(n)}{n} < 2 \\;\\text{(deficient)}, \\qquad \\frac{\\sigma(n)}{n} = 2 \\;\\text{(perfect)}, \\qquad \\frac{\\sigma(n)}{n} > 2 \\;\\text{(abundant)}'],
        note: 'Since $\\sigma(p^k)/p^k = \\frac{p^{k+1}-1}{p^k(p-1)} < \\frac{p}{p-1} \\le 2$, every prime power $p^k$ is strictly deficient.',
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
      'Remember both counterexamples: $M_{11} = 23 \\cdot 89$ (prime $p$ does NOT guarantee $M_p$ prime) and $F_5 = 641 \\cdot 6700417$ (Fermat’s conjecture fails at $n = 5$).',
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
    mode: 'algebraic',
    priority: 'essential',
    page: 212,
    statement:
      'An even positive integer $n$ is perfect ($\\sigma(n) = 2n$) if and only if $n = 2^{p-1}(2^p - 1)$ where $p$ and $M_p = 2^p - 1$ are both prime.',
    keyIdea:
      'Factor out the exact power of $2$ as $n = 2^{k-1} m$ ($m$ odd, $k \\ge 2$). The equation $\\sigma(n) = 2n$ forces $m = (2^k - 1)q$ and then pins down $\\sigma(m) = m + q$, leaving $m$ with only two divisors $1$ and $m$ so $q = 1$ and $m = 2^k - 1$ must be prime.',
    steps: [
      {
        label: '1. Sufficiency (Euclid, Elements IX.36)',
        math: ['n = 2^{p-1} M_p, \\quad \\gcd(2^{p-1}, M_p) = 1 \\implies \\sigma(n) = \\sigma(2^{p-1})\\sigma(M_p) = (2^p - 1)(2^p) = 2n'],
        note: 'Since $M_p = 2^p - 1$ is an odd prime, it is coprime to $2^{p-1}$ and satisfies $\\sigma(M_p) = M_p + 1 = 2^p$. Multiplying by $\\sigma(2^{p-1}) = 2^p - 1$ yields $2n$ immediately.',
        tag: 'euclid-dir',
        chips: [{ text: '$\\sigma(2^{p-1}M_p) = 2n$', tone: 'green', tag: 'euclid-dir' }],
      },
      {
        label: '2. Necessity setup: strip the 2-part of even perfect n',
        math: ['n = 2^{k-1} m \\quad (k \\ge 2,\\; m \\text{ odd}) \\implies 2^k m = 2n = \\sigma(n) = (2^k - 1)\\sigma(m)'],
        note: 'Because $n$ is even, $v_2(n) = k - 1 \\ge 1$, so $k \\ge 2$ and $2^k - 1 \\ge 3$. Multiplicativity splits $\\sigma(2^{k-1}m) = (2^k - 1)\\sigma(m)$.',
        tag: 'euler-setup',
        chips: [{ text: '$(2^k-1)\\sigma(m) = 2^k m$', tone: 'blue', tag: 'euler-setup' }],
      },
      {
        label: '3. Divisibility gives m = (2^k − 1)q and σ(m) = m + q',
        math: ['\\gcd(2^k - 1, 2^k) = 1 \\implies (2^k - 1) \\mid m \\implies m = (2^k - 1)q,\\quad \\sigma(m) = 2^k q = m + q'],
        note: 'Write $m = (2^k - 1)q$ for a positive integer $q$. Substituting into $(2^k - 1)\\sigma(m) = 2^k m$ cancels $2^k - 1$ and gives $\\sigma(m) = 2^k q = (2^k - 1)q + q = m + q$.',
        isKeyManipulation: true,
        tag: 'sigma-mq',
        chips: [{ text: '$\\sigma(m) = m + q$', tone: 'gold', tag: 'sigma-mq' }],
      },
      {
        label: '4. Divisor-sum squeeze forces q = 1 and m = 2^k − 1 prime',
        math: ['q < m \\text{ and } q \\mid m \\implies \\sigma(m) \\ge m + q + 1 \\text{ if } q > 1 \\;(\\text{contradiction}) \\implies q = 1'],
        note: 'Since $2^k - 1 \\ge 3$, $q$ is a proper divisor of $m$. If $q > 1$, then $1, q, m$ are three distinct divisors of $m$, forcing $\\sigma(m) \\ge m + q + 1 > m + q$. Hence $q = 1$, $m = 2^k - 1$, and $\\sigma(m) = m + 1$, so $m$ is prime (which by Lem 6.6 forces $k = p$ prime).',
        isKeyManipulation: true,
        tag: 'q-equals-1',
        chips: [
          { text: '$q = 1$', tone: 'red', tag: 'q-equals-1' },
          { text: '$m = 2^p - 1 \\text{ prime}$', tone: 'violet', tag: 'q-equals-1' },
        ],
      },
    ],
    takeaway:
      'Euler’s 4-line trick (proving $\\sigma(m) = m + q$ with $q \\mid m$, $q < m$, then comparing against $1 + q + m$) is a classic proof pattern whenever $\\sigma(m)$ equals a sum of only two divisors.',
    pitfall:
      'Two classic traps: (1) $p$ prime does NOT guarantee $2^p - 1$ is prime ($2^{11} - 1 = 23 \\cdot 89$ gives a non-perfect $2^{10}(2^{11} - 1)$); (2) Euclid–Euler characterizes ONLY even perfect numbers; the existence of odd perfect numbers remains open!',
    relations: [
      { kind: 'requires', target: '6/def-6.4' },
      { kind: 'motivates', target: '6/lem-6.6' },
      { kind: 'motivates', target: '6/we-6.23' },
    ],
  },
  {
    id: 'lem-6.6',
    chapter: 6,
    badge: 'Lem 6.6',
    title: 'Arithmetic Constraints on Mersenne Numbers M_n = 2^n − 1',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 213,
    statement:
      'For the Mersenne numbers $M_n = 2^n - 1$: (1) **Necessary primality condition**: if $M_n = 2^n - 1$ is prime, then $n$ must be prime (converse is false: $M_{11} = 2047 = 23 \\cdot 89$); (2) **GCD identity**: $\\gcd(M_a, M_b) = M_{\\gcd(a,b)}$ for all $a, b \\ge 1$, so distinct prime-indexed Mersenne numbers $M_p, M_q$ are coprime; (3) **Divisor residue form (Euler–Fermat)**: if $p$ is an odd prime and $q$ is any prime divisor of $M_p = 2^p - 1$, then $q \\equiv 1 \\pmod{2p}$ and $q \\equiv \\pm 1 \\pmod{8}$.',
    keyIdea:
      'Composite exponents factor $2^{ab} - 1$ algebraically, Euclidean descent on exponents gives $\\gcd(M_a, M_b) = M_{\\gcd(a,b)}$, and multiplicative order $\\operatorname{ord}_q(2) = p$ forces $p \\mid (q-1)$ while $2^{(p+1)/2}$ makes $2$ a square mod $q$.',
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
        label: '3. Order pins q ≡ 1 (mod 2p)',
        math: ['2^p \\equiv 1 \\pmod{q},\\; 2 \\not\\equiv 1 \\pmod{q} \\implies \\operatorname{ord}_q(2) = p \\implies p \\mid (q - 1)'],
        note: 'Since $q \\mid (2^p - 1)$ is odd, $q - 1$ is even and divisible by the odd prime $p$, so $2p \\mid (q - 1)$, i.e., $q \\equiv 1 \\pmod{2p}$.',
        isKeyManipulation: true,
        tag: 'q-mod-2p',
        chips: [{ text: '$q \\equiv 1 \\pmod{2p}$', tone: 'gold', tag: 'q-mod-2p' }],
      },
      {
        label: '4. Quadratic residue 2 mod q gives q ≡ ±1 (mod 8)',
        math: ['\\bigl(2^{(p+1)/2}\\bigr)^2 = 2^{p+1} = 2 \\cdot 2^p \\equiv 2 \\pmod{q} \\implies \\left(\\frac{2}{q}\\right) = 1 \\implies q \\equiv \\pm 1 \\pmod{8}'],
        note: 'Because $p$ is odd, $(p+1)/2$ is an integer, exhibiting an explicit square root of $2 \\pmod{q}$. By the second supplement to Quadratic Reciprocity, $q \\equiv 1$ or $7 \\pmod{8}$.',
        tag: 'q-mod-8',
        chips: [{ text: '$q \\equiv \\pm 1 \\pmod{8}$', tone: 'violet', tag: 'q-mod-8' }],
      },
    ],
    takeaway:
      'To test if $M_p = 2^p - 1$ is composite by hand (like $M_{11} = 2047$), only trial-divide by primes $q \\equiv 1 \\pmod{2p}$ with $q \\equiv \\pm 1 \\pmod{8}$; for $p = 11$, the very first candidate $q = 23$ divides $2047$.',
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
    priority: 'essential',
    page: 213,
    statement:
      'Let $F_n = 2^{2^n} + 1$ ($n \\ge 0$). Then: (1) **Goldbach’s product identity**: for every $n \\ge 1$, $\\prod_{k=0}^{n-1} F_k = F_n - 2$; (2) **Pairwise coprimality**: $\\gcd(F_m, F_n) = 1$ for all $0 \\le m < n$ (giving Pólya’s proof that there are infinitely many primes); (3) **Euler–Lucas divisor form**: for $n \\ge 2$, every prime divisor $p$ of $F_n$ satisfies $p \\equiv 1 \\pmod{2^{n+2}}$.',
    keyIdea:
      'Multiplying by $F_0 - 2 = 1 = 2 - 1$ telescopes $(x-1)(x+1) = x^2 - 1$ all the way up to $F_n - 2$; any common divisor of $F_m$ and $F_n$ must therefore divide $2$, forcing it to be $1$ since every $F_k$ is odd.',
    steps: [
      {
        label: '1. Telescoping difference-of-squares product',
        math: [
          '\\prod_{k=0}^{n-1} F_k = (2 - 1)(2 + 1)(2^2 + 1)(2^4 + 1)\\cdots(2^{2^{n-1}} + 1) = 2^{2^n} - 1 = F_n - 2',
        ],
        note: 'Insert the harmless factor $1 = 2^{2^0} - 1$ at the front; repeated application of $(a-1)(a+1) = a^2 - 1$ collapses the entire product to $2^{2^n} - 1 = F_n - 2$.',
        isKeyManipulation: true,
        tag: 'goldbach-prod',
        chips: [{ text: '$\\prod_{k=0}^{n-1} F_k = F_n - 2$', tone: 'blue', tag: 'goldbach-prod' }],
      },
      {
        label: '2. Pairwise coprimality and infinitude of primes',
        math: ['d = \\gcd(F_m, F_n) \\; (m < n) \\implies d \\mid F_m \\mid (F_n - 2) \\text{ and } d \\mid F_n \\implies d \\mid 2 \\implies d = 1'],
        note: 'Since every Fermat number $F_k = 2^{2^k} + 1$ is odd, the only odd divisor of $2$ is $1$. Choosing one prime factor from each $F_0, F_1, F_2, \\dots$ produces infinitely many distinct primes.',
        isKeyManipulation: true,
        tag: 'fermat-coprime',
        chips: [{ text: '$\\gcd(F_m, F_n) = 1$', tone: 'green', tag: 'fermat-coprime' }],
      },
      {
        label: '3. Order of 2 mod p gives 2^(n+1) | (p − 1)',
        math: ['p \\mid F_n \\implies 2^{2^n} \\equiv -1 \\pmod{p} \\implies 2^{2^{n+1}} \\equiv 1 \\pmod{p} \\implies \\operatorname{ord}_p(2) = 2^{n+1}'],
        note: 'Any divisor of $2^{n+1}$ smaller than $2^{n+1}$ divides $2^n$, which gives $2^{2^n} \\equiv -1 \\not\\equiv 1 \\pmod{p}$. Thus $\\operatorname{ord}_p(2) = 2^{n+1}$ divides $p - 1$.',
        tag: 'ord-fermat',
        chips: [{ text: '$\\operatorname{ord}_p(2) = 2^{n+1}$', tone: 'gold', tag: 'ord-fermat' }],
      },
      {
        label: '4. Upgrade to p ≡ 1 (mod 2^(n+2)) for n ≥ 2',
        math: ['n \\ge 2 \\implies 8 \\mid (p - 1) \\implies \\left(\\frac{2}{p}\\right) = 1 \\implies 2^{(p-1)/2} \\equiv 1 \\pmod{p} \\implies 2^{n+1} \\mid \\frac{p-1}{2}'],
        note: 'Since $n \\ge 2$, $2^{n+1} \\ge 8$ divides $p - 1$, so $p \\equiv 1 \\pmod{8}$ and $2$ is a quadratic residue mod $p$. Euler’s criterion then forces $\\operatorname{ord}_p(2) = 2^{n+1} \\mid (p-1)/2$, hence $2^{n+2} \\mid (p-1)$ (e.g., $641 = 5 \\cdot 2^7 + 1$ for $F_5$).',
        tag: 'lucas-upgrade',
        chips: [{ text: '$p \\equiv 1 \\pmod{2^{n+2}}$', tone: 'violet', tag: 'lucas-upgrade' }],
      },
    ],
    takeaway:
      'Goldbach’s telescoping identity $\\prod_{k=0}^{n-1} F_k = F_n - 2$ is the cleanest one-line proof of pairwise coprimality; for prime divisors of $a^{2^n} + 1$, see L2.9.',
    relations: [
      { kind: 'requires', target: '6/def-6.4' },
      { kind: 'appliesTo', target: '6/l2.9' },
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
    priority: 'essential',
    page: 214,
    statement:
      'An arithmetic function $f : \\mathbb{N} \\to \\mathbb{C}$ (not identically zero) is: (1) **multiplicative** if $f(mn) = f(m)f(n)$ whenever $\\gcd(m, n) = 1$; (2) **completely multiplicative** if $f(mn) = f(m)f(n)$ for ALL $m, n \\in \\mathbb{N}$ (no coprimality condition). Every non-zero multiplicative function satisfies $f(1) = 1$ and is uniquely determined by its values on prime powers: $f(p_1^{e_1} \\cdots p_r^{e_r}) = \\prod_{i=1}^r f(p_i^{e_i})$. A completely multiplicative function satisfies $f(p^e) = f(p)^e$ and is determined solely by its values on primes.',
    keyIdea:
      'Multiplicativity is the prime-power reduction engine of Chapter 6: to prove $F(n) = G(n)$ for all $n$ when both sides are multiplicative, it suffices to verify $F(p^e) = G(p^e)$ on a single prime power.',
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
        note: 'By induction on $r$, pairwise coprime prime powers split apart. Hence two multiplicative functions agree everywhere iff they agree on every $p^e$.',
        isKeyManipulation: true,
        tag: 'pk-split',
        chips: [{ text: '$F(n)=G(n) \\iff F(p^e)=G(p^e)$', tone: 'green', tag: 'pk-split' }],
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
      'The sum $f + g$ of multiplicative functions is almost never multiplicative, whereas pointwise product $f \\cdot g$, quotient $f/g$ (where nonzero), and Dirichlet convolution $f * g$ preserve multiplicativity.',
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
        math: ['\\gcd(m, n) = 1 \\implies \\bigl\\{d : d \\mid mn\\bigr\\} \\xleftrightarrow{\\;1\\text{-to-}1\\;} \\bigl\\{(d_1, d_2) : d_1 \\mid m,\\; d_2 \\mid n\\bigr\\}'],
        note: 'Given $d \\mid mn$, set $d_1 = \\gcd(d, m)$ and $d_2 = \\gcd(d, n)$. Since $\\gcd(m, n) = 1$, $d = d_1 d_2$ uniquely, and $\\gcd(d_1, d_2) = 1$.',
        isKeyManipulation: true,
        tag: 'tensor-bij',
        chips: [{ text: '$d = d_1 d_2,\\; \\gcd(d_1,d_2)=1$', tone: 'blue', tag: 'tensor-bij' }],
      },
      {
        label: '2. Factor the sum F(mn) = F(m)F(n)',
        math: ['F(mn) = \\sum_{d \\mid mn} f(d) = \\sum_{d_1 \\mid m} \\sum_{d_2 \\mid n} f(d_1 d_2) = \\sum_{d_1 \\mid m} \\sum_{d_2 \\mid n} f(d_1) f(d_2) = F(m) F(n)'],
        note: 'Multiplicativity of $f$ splits $f(d_1 d_2) = f(d_1)f(d_2)$ because $\\gcd(d_1, d_2) = 1$; then the independent double sum factors cleanly into $F(m)F(n)$.',
        isKeyManipulation: true,
        tag: 'sum-factor',
        chips: [{ text: '$F(mn) = F(m)F(n)$', tone: 'green', tag: 'sum-factor' }],
      },
      {
        label: '3. Prime-power product expansion',
        math: ['F\\!\\left(\\prod_{i=1}^r p_i^{e_i}\\right) = \\prod_{i=1}^r F(p_i^{e_i}) = \\prod_{i=1}^r \\sum_{a=0}^{e_i} f(p_i^a)'],
        note: 'Applying this to $f = \\mathbf{1}$ gives $\\tau$, to $f = \\operatorname{id}_k$ gives $\\sigma_k$, and to $f = \\varphi$ gives Gauss’s identity in one line.',
        tag: 'euler-prod',
        chips: [{ text: '$F(n) = \\prod \\sum_{a=0}^{e_i} f(p_i^a)$', tone: 'gold', tag: 'euler-prod' }],
      },
    ],
    takeaway:
      'Theorem 6.9 is the engine behind almost every Chapter 6 worked example: $f$ multiplicative $\\implies F = f * \\mathbf{1}$ multiplicative $\\implies$ evaluate on $p^e$ only! (The converse also holds by Thm 6.15.)',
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
      'Reduce the $n$ fractions $\\frac{1}{n}, \\frac{2}{n}, \\dots, \\frac{n}{n}$ to lowest terms: every denominator $d$ divides $n$, and each bucket with denominator $d$ contains exactly $\\varphi(d)$ reduced fractions.',
    steps: [
      {
        label: '1. Partition {1, 2, …, n} by gcd(k, n)',
        math: ['S_g = \\{k \\in \\{1, \\dots, n\\} : \\gcd(k, n) = g\\}, \\qquad \\bigsqcup_{g \\mid n} S_g = \\{1, 2, \\dots, n\\}'],
        note: 'Every integer $1 \\le k \\le n$ has a unique greatest common divisor $g = \\gcd(k, n)$ which divides $n$, partitioning the $n$ fractions $k/n$ into disjoint buckets.',
        tag: 'gcd-partition',
        chips: [{ text: '$\\bigsqcup_{g \\mid n} S_g = \\{1,\\dots,n\\}$', tone: 'blue', tag: 'gcd-partition' }],
      },
      {
        label: '2. Reduce fractions k/n = m/d in lowest terms',
        math: ['\\gcd(k, n) = g \\iff k = gm \\text{ with } 1 \\le m \\le \\frac{n}{g} \\text{ and } \\gcd\\!\\left(m, \\frac{n}{g}\\right) = 1'],
        note: 'Write $d = n/g$ and $m = k/g$. Then $k/n = m/d$ is in lowest terms with $1 \\le m \\le d$ and $\\gcd(m, d) = 1$, so $|S_g| = \\varphi(n/g) = \\varphi(d)$.',
        isKeyManipulation: true,
        tag: 'reduce-bucket',
        chips: [{ text: '$|S_g| = \\varphi(n/g)$', tone: 'green', tag: 'reduce-bucket' }],
      },
      {
        label: '3. Sum bucket sizes across all divisors d | n',
        math: ['n = \\sum_{g \\mid n} |S_g| = \\sum_{g \\mid n} \\varphi\\!\\left(\\frac{n}{g}\\right) = \\sum_{d \\mid n} \\varphi(d)'],
        note: 'As $g$ ranges over all divisors of $n$, $d = n/g$ ranges over the same divisor set. For $n = 12$: $\\varphi(1)+\\varphi(2)+\\varphi(3)+\\varphi(4)+\\varphi(6)+\\varphi(12) = 1+1+2+2+2+4 = 12$.',
        isKeyManipulation: true,
        tag: 'gauss-sum',
        chips: [{ text: '$\\sum_{d \\mid n} \\varphi(d) = n$', tone: 'gold', tag: 'gauss-sum' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Multiplicativity & Prime-Power Telescoping',
        summary: 'Use Thm 6.9 to prove F(n) = ∑ (d | n) φ(d) is multiplicative, then telescope F(pᵉ) = 1 + (p−1) + (p²−p) + ⋯ + (pᵉ − pᵉ⁻¹) = pᵉ.',
        steps: [
          {
            label: '1. Multiplicativity of F(n) = ∑ (d | n) φ(d)',
            math: ['\\varphi \\text{ multiplicative} \\xrightarrow{\\text{Thm 6.9}} F(n) = \\sum_{d \\mid n} \\varphi(d) \\text{ multiplicative}'],
            note: 'Both $F(n)$ and $\\operatorname{id}(n) = n$ are multiplicative, so it suffices to check $F(p^e) = p^e$ on prime powers.',
            tag: 'alt-mult',
            chips: [{ text: '$F$ multiplicative', tone: 'blue', tag: 'alt-mult' }],
          },
          {
            label: '2. Telescope the prime-power sum',
            math: ['F(p^e) = \\sum_{j=0}^e \\varphi(p^j) = 1 + (p - 1) + (p^2 - p) + \\cdots + (p^e - p^{e-1}) = p^e'],
            note: 'Every intermediate term $p^j$ ($0 \\le j \\le e-1$) cancels with $-p^j$ from the next summand, leaving $p^e$.',
            isKeyManipulation: true,
            tag: 'alt-tele',
            chips: [{ text: '$F(p^e) = p^e$', tone: 'green', tag: 'alt-tele' }],
          },
          {
            label: '3. Reassemble over the prime factorization of n',
            math: ['F(n) = \\prod_{i=1}^r F(p_i^{e_i}) = \\prod_{i=1}^r p_i^{e_i} = n'],
            note: 'Multiplying across all prime powers dividing $n$ recovers $\\sum_{d \\mid n} \\varphi(d) = n$ for every $n \\in \\mathbb{N}$.',
            tag: 'alt-done',
            chips: [{ text: '$\\varphi * \\mathbf{1} = \\operatorname{id}$', tone: 'gold', tag: 'alt-done' }],
          },
        ],
      },
    ],
    takeaway:
      'Gauss’s identity $\\varphi * \\mathbf{1} = \\operatorname{id}$ is the bridge from $\\varphi$ to every divisor-sum identity: via Möbius inversion it immediately recovers $\\varphi(n) = \\sum_{d\\mid n} \\mu(d)\\frac{n}{d}$ and powers floor-sum tricks like L2.8.',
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
        note: 'Every classical divisor function is a 1-step convolution of elementary completely multiplicative functions.',
        tag: 'dict',
        chips: [{ text: '$\\tau=\\mathbf{1}*\\mathbf{1},\\;\\sigma=\\operatorname{id}*\\mathbf{1}$', tone: 'violet', tag: 'dict' }],
      },
    ],
    takeaway:
      'Whenever you see a nested sum $\\sum_{d\\mid n} f(d) g(n/d)$, rewrite it as $f * g$ immediately: algebraic cancellation replaces pages of double-sum index juggling.',
  },
  {
    id: 'thm-6.12',
    chapter: 6,
    badge: 'Thm 6.12',
    title: 'Ring Properties of Dirichlet Convolution',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'low-prob',
    page: 218,
    statement:
      'Let $\\mathcal{A}$ be the set of all arithmetic functions $f : \\mathbb{N} \\to \\mathbb{C}$. Then $(\\mathcal{A}, +, *)$ is a commutative ring with unity $\\varepsilon$: (1) **Commutativity**: $f * g = g * f$; (2) **Associativity**: $(f * g) * h = f * (g * h)$; (3) **Identity**: $f * \\varepsilon = \\varepsilon * f = f$; (4) **Distributivity**: $f * (g + h) = f * g + f * h$; (5) **Invertibility**: $f$ has a unique Dirichlet inverse $f^{-1}$ (satisfying $f * f^{-1} = \\varepsilon$) if and only if $f(1) \\ne 0$; (6) **Multiplicative subgroup**: if $f, g$ are multiplicative, then $f * g$ and $f^{-1}$ are multiplicative.',
    keyIdea:
      'Triple convolution sums over ordered factorizations $abc = n$; solving $(f * g)(n) = \\varepsilon(n)$ inductively determines $g(n)$ uniquely whenever $f(1) \\ne 0$, and coprime factorizations split $(f * g)(mn)$ cleanly.',
    steps: [
      {
        label: '1. Commutativity, associativity, and identity ε',
        math: ['(f * g)(n) = \\sum_{ab = n} f(a)g(b) = (g * f)(n), \\qquad ((f * g) * h)(n) = \\sum_{abc = n} f(a)g(b)h(c)'],
        note: 'Swapping $a \\leftrightarrow b$ proves commutativity; grouping $abc = n$ as $(ab)c$ or $a(bc)$ proves associativity. Since $\\varepsilon(b) = 0$ except at $b = 1$, $(f * \\varepsilon)(n) = f(n)\\varepsilon(1) = f(n)$.',
        tag: 'ring-laws',
        chips: [{ text: '$\\sum_{abc=n} f(a)g(b)h(c)$', tone: 'blue', tag: 'ring-laws' }],
      },
      {
        label: '2. Existence and recursion for Dirichlet inverse f⁻¹',
        math: ['g(1) = \\frac{1}{f(1)}, \\qquad g(n) = -\\frac{1}{f(1)} \\sum_{\\substack{d \\mid n \\\\ d < n}} g(d)\\, f\\!\\left(\\frac{n}{d}\\right) \\quad (n > 1)'],
        note: 'Evaluating $(f * g)(1) = f(1)g(1) = 1$ requires $f(1) \\ne 0$. For $n > 1$, separating the $d = n$ term from $\\sum_{d \\mid n} g(d)f(n/d) = 0$ uniquely determines $g(n)$ by strong induction.',
        isKeyManipulation: true,
        tag: 'dir-inv',
        chips: [{ text: '$f \\text{ invertible} \\iff f(1) \\ne 0$', tone: 'green', tag: 'dir-inv' }],
      },
      {
        label: '3. Closure of multiplicative functions under *',
        math: ['\\gcd(m, n) = 1 \\implies (f * g)(mn) = \\sum_{\\substack{a_1 b_1 = m \\\\ a_2 b_2 = n}} f(a_1)f(a_2)g(b_1)g(b_2) = (f*g)(m)(f*g)(n)'],
        note: 'Every factorization $ab = mn$ with $\\gcd(m, n) = 1$ splits uniquely as $a = a_1 a_2$, $b = b_1 b_2$ with $a_1 b_1 = m$, $a_2 b_2 = n$, and $\\gcd(a_1, a_2) = \\gcd(b_1, b_2) = 1$.',
        isKeyManipulation: true,
        tag: 'mult-closure',
        chips: [{ text: '$f,g \\text{ mult.} \\implies f*g \\text{ mult.}$', tone: 'gold', tag: 'mult-closure' }],
      },
      {
        label: '4. Inverse of a multiplicative function is multiplicative',
        math: ['h(p^e) := g(p^e) \\text{ mult.} \\implies (f * h)(p^e) = (f * g)(p^e) = \\varepsilon(p^e) \\implies f * h = \\varepsilon \\implies g = h'],
        note: 'Define a multiplicative function $h$ matching $g = f^{-1}$ on prime powers $p^e$. Then $f * h$ is multiplicative and agrees with $\\varepsilon$ on every $p^e$, so $f * h = \\varepsilon$; by uniqueness of inverses, $f^{-1} = h$ is multiplicative.',
        tag: 'inv-mult',
        chips: [{ text: '$f \\text{ mult.} \\implies f^{-1} \\text{ mult.}$', tone: 'violet', tag: 'inv-mult' }],
      },
    ],
    takeaway:
      'Associativity of $*$ lets you rewrite convolutions cleanly: e.g., $\\sigma * \\mathbf{1} = (\\operatorname{id} * \\mathbf{1}) * \\mathbf{1} = \\operatorname{id} * (\\mathbf{1} * \\mathbf{1}) = \\operatorname{id} * \\tau$ in one line (WE 6.20b).',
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
        chips: [{ text: '$\\mu^2(n) = [n \\text{ square-free}]$', tone: 'blue', tag: 'mu-def' }],
      },
      {
        label: '2. Multiplicativity of μ',
        math: ['\\gcd(m, n) = 1 \\implies \\mu(mn) = \\mu(m)\\mu(n)'],
        note: 'If either $m$ or $n$ has a squared prime factor, so does $mn$ (both sides $0$). Otherwise $m = p_1\\cdots p_r$ and $n = q_1\\cdots q_s$ share no primes, so $\\mu(mn) = (-1)^{r+s} = (-1)^r(-1)^s = \\mu(m)\\mu(n)$.',
        isKeyManipulation: true,
        tag: 'mu-mult',
        chips: [{ text: '$\\mu(p)=-1,\\; \\mu(p^e)=0 \\; (e\\ge 2)$', tone: 'green', tag: 'mu-mult' }],
      },
      {
        label: '3. Square-free truncation of divisor sums',
        math: ['\\sum_{d \\mid n} \\mu(d)\\, g(d) = \\sum_{d \\mid \\operatorname{rad}(n)} \\mu(d)\\, g(d) = \\prod_{p \\mid n} \\bigl(1 - g(p)\\bigr) \\quad (g \\text{ mult.})'],
        note: 'Whenever $\\mu(d)$ multiplies a multiplicative function $g(d)$ inside a divisor sum, all non-square-free divisors drop out and every prime contributes simply $(1 - g(p))$.',
        isKeyManipulation: true,
        tag: 'mu-trunc',
        chips: [{ text: '$\\sum \\mu(d)g(d) = \\prod_{p\\mid n}(1 - g(p))$', tone: 'gold', tag: 'mu-trunc' }],
      },
    ],
    takeaway:
      'Whenever you see $\\sum_{d\\mid n} \\mu(d) g(d)$ with $g$ multiplicative, immediately collapse it to $\\prod_{p\\mid n}(1 - g(p))$; this one shortcut solves L1.5a, WE 6.20a, and Euler’s $\\varphi$-product in seconds.',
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
        label: '2. Collapse n > 1 to square-free subsets of {p₁, …, pᵣ}',
        math: ['n = p_1^{e_1} \\cdots p_r^{e_r} \\; (r \\ge 1) \\implies \\sum_{d \\mid n} \\mu(d) = \\sum_{k=0}^r \\binom{r}{k} (-1)^k = (1 - 1)^r = 0'],
        note: 'Any divisor $d$ divisible by $p_i^2$ has $\\mu(d) = 0$. The remaining divisors correspond to subsets of size $k$ from $\\{p_1, \\dots, p_r\\}$, each weighted $(-1)^k$, giving $(1-1)^r = 0$.',
        isKeyManipulation: true,
        tag: 'binom-zero',
        chips: [{ text: '$(1-1)^r = 0$', tone: 'green', tag: 'binom-zero' }],
      },
      {
        label: '3. Coprimality detector ε(gcd(a, b))',
        math: ['\\mu * \\mathbf{1} = \\varepsilon \\implies \\varepsilon\\bigl(\\gcd(a, b)\\bigr) = \\sum_{d \\mid \\gcd(a, b)} \\mu(d) = \\sum_{\\substack{d \\mid a \\\\ d \\mid b}} \\mu(d)'],
        note: 'Applying the lemma to $n = \\gcd(a, b)$ replaces the coprimality indicator $\\varepsilon(\\gcd(a, b))$ (which equals $1$ if $\\gcd(a, b) = 1$ and $0$ otherwise) with a linear sum over common divisors $d$, unlocking lattice-counting problems like L3.5.',
        isKeyManipulation: true,
        tag: 'gcd-detect',
        chips: [{ text: '$\\varepsilon(\\gcd(a,b)) = \\sum_{d\\mid a,\\, d\\mid b}\\mu(d)$', tone: 'gold', tag: 'gcd-detect' }],
      },
    ],
    takeaway:
      'Think of $\\sum_{d\\mid \\gcd(a,b)} \\mu(d) = \\varepsilon(\\gcd(a,b))$ ($1$ if coprime, $0$ otherwise) as the universal coprimality sifter: substitute it inside any double sum over coprime pairs and swap the order of summation.',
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
      'Think of $F(n) = \\sum_{d \\mid n} f(d)$ as a cumulative total that lumps together $f(n)$ with all its smaller divisor pieces. Möbius inversion is the exact discrete “derivative” that peels off the smaller pieces using alternating $+1/-1$ inclusion–exclusion signs so every unwanted $f(k)$ ($k < n$) cancels to zero and only $f(n)$ remains.',
    steps: [
      {
        label: '1. Forward direction: convolve F = f ∗ 1 with μ',
        math: [
          'F = f * \\mathbf{1}',
          'F * \\mu = (f * \\mathbf{1}) * \\mu = f * (\\mathbf{1} * \\mu) = f * \\varepsilon = f',
        ],
        note: 'Using associativity (Thm 6.12) and $\\mathbf{1} * \\mu = \\varepsilon$ (Lem 6.14), convolving both sides of $F = f * \\mathbf{1}$ with $\\mu$ immediately isolates $f = F * \\mu$.',
        isKeyManipulation: true,
        tag: 'inv-fwd',
        chips: [{ text: '$f = F * \\mu$', tone: 'blue', tag: 'inv-fwd' }],
      },
      {
        label: '2. Explicit double-sum verification',
        math: [
          '\\sum_{d \\mid n} \\mu\\!\\left(\\frac{n}{d}\\right) F(d) = \\sum_{d \\mid n} \\mu\\!\\left(\\frac{n}{d}\\right) \\sum_{c \\mid d} f(c)',
          '= \\sum_{c \\mid n} f(c) \\sum_{k \\mid (n/c)} \\mu(k) = \\sum_{c \\mid n} f(c)\\,\\varepsilon\\!\\left(\\frac{n}{c}\\right) = f(n)',
        ],
        note: 'Set $d = c \\cdot (n/(ck))$ with $k = n/d \\mid (n/c)$. Every term $c < n$ vanishes by $\\sum_{k \\mid (n/c)} \\mu(k) = 0$, leaving only $c = n$ with coefficient $\\mu(1) = 1$.',
        tag: 'inv-explicit',
        chips: [{ text: '$\\sum_{k \\mid (n/c)} \\mu(k) = [c=n]$', tone: 'green', tag: 'inv-explicit' }],
      },
      {
        label: '3. Backward direction: recover F = f ∗ 1',
        math: [
          'f = F * \\mu \\implies f * \\mathbf{1} = (F * \\mu) * \\mathbf{1} = F * (\\mu * \\mathbf{1}) = F * \\varepsilon = F',
        ],
        note: 'Because $\\mu$ and $\\mathbf{1}$ are mutual inverses in $(\\mathcal{A}, +, *)$, the equivalence $F = f * \\mathbf{1} \\iff f = F * \\mu$ is completely symmetric.',
        tag: 'inv-bwd',
        chips: [{ text: '$F = f * \\mathbf{1} \\iff f = F * \\mu$', tone: 'gold', tag: 'inv-bwd' }],
      },
      {
        label: '4. Converse of Sum-over-Divisors (Thm 6.9)',
        math: [
          'F \\text{ multiplicative},\\; \\mu \\text{ multiplicative} \\implies f = F * \\mu \\text{ multiplicative}',
        ],
        note: 'By Thm 6.12(6), the Dirichlet convolution of two multiplicative functions is multiplicative. Thus $F = f * \\mathbf{1}$ is multiplicative if and only if $f$ is multiplicative.',
        isKeyManipulation: true,
        tag: 'conv-mult',
        chips: [{ text: '$F \\text{ mult.} \\iff f \\text{ mult.}$', tone: 'violet', tag: 'conv-mult' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Inclusion–Exclusion on Prime Factors',
        summary: 'View μ(n/d) as the exact inclusion–exclusion coefficient removing all proper divisor shells pᵢ | n/d.',
        steps: [
          {
            label: '1. Index proper divisors by missing prime factors',
            math: ['n = p_1^{e_1} \\cdots p_r^{e_r}, \\qquad A_i := \\{c \\mid n : c \\mid (n / p_i)\\} \\quad (1 \\le i \\le r)'],
            note: 'Every proper divisor $c < n$ divides $n/p_i$ for at least one prime $p_i \\mid n$, whereas $c = n$ belongs to NONE of the sets $A_i$.',
            tag: 'ie-sets',
            chips: [{ text: '$c < n \\iff c \\in \\bigcup A_i$', tone: 'blue', tag: 'ie-sets' }],
          },
          {
            label: '2. Intersections correspond to square-free divisors k | n',
            math: ['\\bigcap_{i \\in S} A_i = \\left\\{c : c \\mid \\frac{n}{\\prod_{i \\in S} p_i}\\right\\} \\implies \\sum_{c \\in \\bigcap_{i \\in S} A_i} f(c) = F\\!\\left(\\frac{n}{k_S}\\right), \\quad k_S := \\prod_{i \\in S} p_i'],
            note: 'A subset $S \\subseteq \\{1, \\dots, r\\}$ of size $|S|$ corresponds bijectively to the square-free divisor $k_S$ with sign $(-1)^{|S|} = \\mu(k_S)$.',
            isKeyManipulation: true,
            tag: 'ie-inter',
            chips: [{ text: '$(-1)^{|S|} = \\mu(k_S)$', tone: 'green', tag: 'ie-inter' }],
          },
          {
            label: '3. Apply Inclusion–Exclusion to isolate f(n)',
            math: ['f(n) = F(n) - \\sum_{i} F(n/p_i) + \\sum_{i < j} F(n/(p_i p_j)) - \\cdots = \\sum_{k \\mid n} \\mu(k)\\, F\\!\\left(\\frac{n}{k}\\right)'],
            note: 'Non-square-free divisors carry $\\mu(k) = 0$ and drop out automatically, proving Möbius Inversion is literally Inclusion–Exclusion on the divisor lattice!',
            tag: 'ie-done',
            chips: [{ text: '$f(n) = \\sum_{k \\mid n} \\mu(k) F(n/k)$', tone: 'gold', tag: 'ie-done' }],
          },
        ],
      },
    ],
    takeaway:
      'Use the interactive Hasse Cube above to watch $\\mu(n/d)$ cancel every node below $n$ on $n = 2 \\cdot 3 \\cdot 5 = 30$; algebraically, $F = f * \\mathbf{1} \\iff f = F * \\mu$ also lets you prove $f$ is multiplicative just by checking its summatory function $F$.',
    pitfall:
      'Möbius Inversion requires $F(d) = \\sum_{c \\mid d} f(c)$ to hold for EVERY divisor $d \\mid n$ (not just at a single $n$), and notice the sign convention: $f(n) = \\sum_{d \\mid n} \\mu(d) F(n/d)$, NEVER substitute $\\mu(d) F(d)$!',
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
    title: 'Dirichlet Convolution Identities for τ, σ, σ_k, and φ',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 220,
    statement:
      'The classical arithmetic functions satisfy the following Dirichlet convolution identities and their Möbius inversions: (1) $\\tau = \\mathbf{1} * \\mathbf{1} \\iff \\mathbf{1} = \\tau * \\mu$; (2) $\\sigma = \\operatorname{id} * \\mathbf{1} \\iff \\operatorname{id} = \\sigma * \\mu$; (3) $\\sigma_k = \\operatorname{id}_k * \\mathbf{1} \\iff \\operatorname{id}_k = \\sigma_k * \\mu$; (4) $\\varphi * \\mathbf{1} = \\operatorname{id} \\iff \\varphi = \\operatorname{id} * \\mu$, yielding $\\varphi(n) = \\sum_{d \\mid n} \\mu(d)\\frac{n}{d} = n \\prod_{p \\mid n}\\left(1 - \\frac{1}{p}\\right)$; (5) $\\varphi * \\tau = \\sigma$ and $\\varphi * \\sigma = \\operatorname{id} * \\operatorname{id} = \\operatorname{id} \\cdot \\tau$ (pointwise: $(\\varphi * \\sigma)(n) = n\\,\\tau(n)$).',
    keyIdea:
      'Once $\\tau, \\sigma, \\varphi$ are expressed as products of the generators $\\mathbf{1}, \\operatorname{id}, \\mu$, every classical identity becomes a 1-line cancellation in the commutative ring $(\\mathcal{A}, +, *)$.',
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
        note: 'Gauss’s identity $\\varphi * \\mathbf{1} = \\operatorname{id}$ inverts to $\\varphi = \\operatorname{id} * \\mu$; pulling $n$ outside and applying Def 6.13’s square-free truncation yields Euler’s product formula in one breath.',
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
        note: 'Because $\\operatorname{id}(d)\\,\\operatorname{id}(n/d) = d \\cdot (n/d) = n$ is constant over every divisor $d \\mid n$, $(\\operatorname{id} * \\operatorname{id})(n) = \\sum_{d \\mid n} n = n\\,\\tau(n) = (\\operatorname{id} \\cdot \\tau)(n)$; distinguish the Dirichlet convolution $*$ from the pointwise product $\\cdot$!',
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
        summary: 'Verify multiplicativity of both sides and evaluate the telescoping sum directly on n = p^k.',
        steps: [
          {
            label: '1. Reduce to prime powers p^k by multiplicativity',
            math: ['\\varphi,\\; \\sigma \\text{ multiplicative} \\implies \\varphi * \\sigma \\text{ and } \\operatorname{id} \\cdot \\tau \\text{ are both multiplicative}'],
            note: 'Because both sides are multiplicative (Thm 6.12(6)), agreement on every prime power $n = p^k$ forces equality for ALL $n \\ge 1$.',
            tag: 'pp-mult',
            chips: [{ text: 'Check $n = p^k$ only', tone: 'blue', tag: 'pp-mult' }],
          },
          {
            label: '2. Expand (φ ∗ σ)(p^k) term by term',
            math: [
              '(\\varphi * \\sigma)(p^k) = \\varphi(1)\\sigma(p^k) + \\sum_{j=1}^k \\varphi(p^j)\\sigma(p^{k-j})',
              '= \\frac{p^{k+1} - 1}{p - 1} + \\sum_{j=1}^k p^{j-1}(p - 1) \\cdot \\frac{p^{k - j + 1} - 1}{p - 1}',
            ],
            note: 'Watch the algebraic magic: the $(p - 1)$ numerator from $\\varphi(p^j) = p^{j-1}(p - 1)$ cancels the $(p - 1)$ denominator of $\\sigma(p^{k-j})$ in every single term $1 \\le j \\le k$!',
            isKeyManipulation: true,
            tag: 'pp-expand',
            chips: [{ text: '$(p - 1)$ cancels in every term', tone: 'green', tag: 'pp-expand' }],
          },
          {
            label: '3. Collapse the geometric sum to (k + 1) p^k',
            math: [
              '(\\varphi * \\sigma)(p^k) = \\frac{p^{k+1} - 1}{p - 1} + \\sum_{j=1}^k \\bigl(p^k - p^{j-1}\\bigr) = \\frac{p^{k+1} - 1}{p - 1} + k p^k - \\frac{p^k - 1}{p - 1} = (k + 1)p^k = p^k \\tau(p^k)',
            ],
            note: 'The two fractional tails subtract to $\\frac{p^{k+1} - p^k}{p - 1} = p^k$, adding to $k p^k$ to yield $(k + 1)p^k = p^k \\tau(p^k)$!',
            tag: 'pp-done',
            chips: [{ text: '$(k + 1)p^k = p^k\\tau(p^k)$', tone: 'gold', tag: 'pp-done' }],
          },
        ],
      },
    ],
    takeaway:
      'Memorize the 4-atom generating table ($\\tau = \\mathbf{1}^2$, $\\sigma = \\operatorname{id}*\\mathbf{1}$, $\\varphi = \\operatorname{id}*\\mu$, $\\mu = \\mathbf{1}^{-1}$): any convolution among $\\tau, \\sigma, \\varphi, \\mu$ reduces to multiplying powers of $\\mathbf{1}$ and $\\operatorname{id}$.',
    pitfall:
      'Never confuse Dirichlet convolution $(f * g)(n) = \\sum_{d \\mid n} f(d)g(n/d)$ with pointwise multiplication $(f \\cdot g)(n) = f(n)g(n)$: for example, $(\\operatorname{id} * \\operatorname{id})(n) = n\\tau(n)$, NOT $n^2$!',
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
    priority: 'essential',
    page: 221,
    source: 'Curriculum Pillar · Dirichlet Convolution Application',
    statement:
      'Let $r_2(n) = \\#\\{(x, y) \\in \\mathbb{Z}^2 : x^2 + y^2 = n\\}$ count all ordered integer representations (including signs and swaps), and define the mod-$4$ character $\\chi_4(m) = +1$ if $m \\equiv 1 \\pmod{4}$, $-1$ if $m \\equiv 3 \\pmod{4}$, and $0$ if $2 \\mid m$. Then for every $n \\ge 1$, $r_2(n) = 4(\\chi_4 * \\mathbf{1})(n) = 4\\bigl(d_1(n) - d_3(n)\\bigr)$, where $d_1(n)$ and $d_3(n)$ count the positive divisors of $n$ congruent to $1$ and $3 \\pmod{4}$, respectively.',
    keyIdea:
      'Both $r_2(n)/4$ (counting Gaussian integers $x + iy$ of norm $n$ up to the $4$ units $\\{\\pm 1, \\pm i\\}$) and $(\\chi_4 * \\mathbf{1})(n)$ are multiplicative arithmetic functions that take identical values on every prime power $2^e$, $p^e$ ($p \\equiv 1$), and $q^e$ ($q \\equiv 3 \\pmod{4}$)!',
    whyItWorks:
      'Asking how many lattice points $(x, y)$ lie on the circle $x^2 + y^2 = n$ sounds purely geometric, yet factoring $n$ into Gaussian integers turns it into a prime-by-prime counting game: $1 \\pmod{4}$ primes split and build new circle points, $3 \\pmod{4}$ primes stay inert and alternate $+1, 0, +1$, and $4(d_1(n) - d_3(n))$ tracks that exact balance.',
    steps: [
      {
        label: '1. Verify Multiplicativity of f(n) = (χ₄ ∗ 1)(n) via Theorem 6.12',
        math: [
          '\\chi_4(ab) = \\chi_4(a)\\chi_4(b) \\; (\\text{completely multiplicative}) \\implies f(n) := (\\chi_4 * \\mathbf{1})(n) = \\sum_{d \\mid n} \\chi_4(d) = d_1(n) - d_3(n)',
        ],
        note: 'Because $\\chi_4$ and $\\mathbf{1}$ are both multiplicative, their Dirichlet convolution $f = \\chi_4 * \\mathbf{1}$ is multiplicative by Theorem 6.12, so $f$ is completely determined by its values on prime powers!',
        tag: 'mult',
        chips: [{ text: '$\\chi_4 * \\mathbf{1}$ is multiplicative', tone: 'blue', tag: 'mult' }],
      },
      {
        label: '2. Evaluate f(pᵉ) on the Three Prime Residue Classes',
        math: [
          'f(2^e) = \\chi_4(1) + 0 = 1, \\qquad f(p^e) = \\sum_{j=0}^e (+1) = e + 1 \\; (p \\equiv 1 \\pmod{4})',
          'f(q^e) = \\sum_{j=0}^e (-1)^j = \\begin{cases} 1 & \\text{if } 2 \\mid e, \\\\ 0 & \\text{if } 2 \\nmid e \\end{cases} \\qquad (q \\equiv 3 \\pmod{4})',
        ],
        note: 'Already this predicts $r_2(n) > 0$ iff every prime $q \\equiv 3 \\pmod{4}$ appears to an even exponent in $n$; Fermat’s Two-Square characterization drops out immediately!',
        isKeyManipulation: true,
        tag: 'prime-powers',
        chips: [
          { text: '$p \\equiv 1 \\implies e + 1$', tone: 'green', tag: 'prime-powers' },
          { text: '$q \\equiv 3 \\implies [2 \\mid e]$', tone: 'gold', tag: 'prime-powers' },
        ],
      },
      {
        label: '3. Count Norm-n Factorizations in the UFD ℤ[i] Modulo 4 Units',
        math: [
          'N(x + iy) = x^2 + y^2 = n, \\qquad \\mathbb{Z}[i]^{\\times} = \\{\\pm 1, \\pm i\\} \\; (|\\mathbb{Z}[i]^{\\times}| = 4)',
          '2 = -i(1 + i)^2 \\; (1\\text{ choice}), \\quad p = \\pi\\bar{\\pi} \\; (\\pi^j\\bar{\\pi}^{e-j}:\\; e+1\\text{ choices}), \\quad q \\text{ inert} \\; (q^{e/2}:\\; [2 \\mid e]\\text{ choices})',
        ],
        note: 'Because $\\mathbb{Z}[i]$ is a Euclidean domain (hence a UFD), prime-power ideals of norm $n$ factor uniquely across distinct rational primes: $r_2(n)/4$ equals the number of non-associate Gaussian integers of norm $n$, which is multiplicative and matches $f(p^e)$ identically on every prime power!',
        isKeyManipulation: true,
        tag: 'gaussian-ufd',
        chips: [{ text: '$r_2(n)/4 = f(n)$ on all $p^e$', tone: 'violet', tag: 'gaussian-ufd' }],
      },
      {
        label: '4. Instant Sanity Checks & Circle Lattice Corollary',
        math: [
          'r_2(25) = 4(d_1(25) - d_3(25)) = 4(3 - 0) = 12, \\qquad r_2(65) = 4(4 - 0) = 16 \\; (65 = 8^2 + 1^2 = 7^2 + 4^2)',
          'r_2(9) = 4(2 - 1) = 4 \\; (\\{(\\pm 3, 0), (0, \\pm 3)\\}), \\qquad r_2(15) = 4(2 - 2) = 0',
        ],
        note: 'Summing $r_2(n)$ over $1 \\le n \\le R^2$ via Dirichlet’s hyperbola trick (Chapter 7) even yields Leibniz’s formula $\\frac{\\pi}{4} = 1 - \\frac{1}{3} + \\frac{1}{5} - \\frac{1}{7} + \\cdots$!',
        tag: 'checks',
        chips: [{ text: '$r_2(65) = 16$', tone: 'gold', tag: 'checks' }],
      },
    ],
    takeaway:
      'Whenever an Olympiad asks for the exact NUMBER of integer lattice points on $x^2 + y^2 = n$ (not just existence), deploy Jacobi’s $r_2(n) = 4(d_1(n) - d_3(n))$; it turns a 2D Diophantine count into a 1-line divisor tally!',
    pitfall:
      '$r_2(n) = 4(d_1(n) - d_3(n))$ counts ORDERED, SIGNED pairs $(x, y) \\in \\mathbb{Z}^2$ (so $(3, 4), (4, 3), (-3, 4), \\dots$ are all distinct); if a problem asks for unordered nonnegative pairs $0 \\le x \\le y$, do NOT blindly divide by $8$ when $n$ is a square or twice a square (axes $(a, 0)$ and diagonals $(a, a)$ only have $4$ symmetries, not $8$)!',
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
    priority: 'essential',
    source: 'Classic Pairing Gem · Burton §7.2',
    statement:
      'For every integer $n > 1$, the sum of all positive integers less than $n$ and coprime to $n$ is exactly $\\sum_{\\substack{1 \\le k < n \\\\ \\gcd(k, n) = 1}} k = \\frac{1}{2}\\, n\\, \\varphi(n)$.',
    keyIdea:
      'Just like Gauss’s childhood trick for $1 + 2 + \\dots + n$, pair every coprime integer $k$ with its mirror image $n - k$: because $\\gcd(k, n) = \\gcd(n - k, n)$, the coprime numbers are perfectly symmetric around $n/2$!',
    whyItWorks:
      'Write all $\\varphi(n)$ coprime numbers in increasing order, then write the exact same list backward underneath: every vertical column $(k, n - k)$ sums to $n$, so twice the sum is $n \\cdot \\varphi(n)$!',
    steps: [
      {
        label: '1. Verify Mirror Symmetry k ↔ n − k',
        math: [
          '\\gcd(k, n) = \\gcd(n - k, n) \\implies \\bigl(\\gcd(k, n) = 1 \\iff \\gcd(n - k, n) = 1\\bigr)',
        ],
        note: 'By Euclidean Reduction Invariance (Lem 1.9), subtracting $k$ from $n$ never changes the $\\gcd$ with $n$. Therefore $k$ belongs to the coprime list in $\\{1, \\dots, n - 1\\}$ if and only if $n - k$ also belongs!',
        isKeyManipulation: true,
        tag: 'sym-gcd',
        chips: [{ text: '$\\gcd(k, n) = \\gcd(n - k, n)$', tone: 'blue', tag: 'sym-gcd' }],
      },
      {
        label: '2. Reverse the Sum and Add Column by Column',
        math: [
          'S = \\sum_{\\substack{1 \\le k < n \\\\ \\gcd(k, n) = 1}} k = \\sum_{\\substack{1 \\le k < n \\\\ \\gcd(k, n) = 1}} (n - k) \\implies 2S = \\sum_{\\substack{1 \\le k < n \\\\ \\gcd(k, n) = 1}} n = n\\,\\varphi(n)',
        ],
        note: 'Adding the original sum $S$ to its mirror copy cancels $k$ and $-k$ in every single term, leaving $\\varphi(n)$ identical copies of $n$. Dividing by $2$ immediately gives $S = \\frac{1}{2} n \\varphi(n)$!',
        isKeyManipulation: true,
        tag: 'sym-sum',
        chips: [{ text: '$2S = n\\,\\varphi(n) \\implies S = \\frac{1}{2}n\\varphi(n)$', tone: 'gold', tag: 'sym-sum' }],
      },
      {
        label: '3. Bonus Corollary: φ(n) Is Always Even for n ≥ 3',
        math: [
          'k = n - k \\iff n = 2k \\implies \\gcd(k, 2k) = k > 1 \\; (n \\ge 3) \\implies \\text{no fixed points!} \\implies 2 \\mid \\varphi(n)',
        ],
        note: 'Because $k$ can never equal $n - k$ when $n \\ge 3$ (the midpoint $n/2$ shares factor $n/2 > 1$ with $n$), the coprime set splits into disjoint two-element pairs $\\{k, n - k\\}$, proving $\\varphi(n)$ is ALWAYS even for $n \\ge 3$!',
        tag: 'sym-even',
        chips: [{ text: 'No fixed points $\\implies 2 \\mid \\varphi(n)$ ($n \\ge 3$)', tone: 'green', tag: 'sym-even' }],
      },
    ],
    takeaway:
      'Whenever an exam asks for the sum of reduced residues below $n$ (or the average of all reduced fractions $k/n$ in $(0, 1)$), mirror-pairing $k \\leftrightarrow n - k$ solves it in two lines: the average is ALWAYS $n/2$ (or $1/2$ for fractions)!',
    pitfall:
      'Forgetting the condition $n > 1$: at $n = 1$, $\\frac{1}{2}(1)\\varphi(1) = \\frac{1}{2}$ fails because $k = 1$ equals $n$ rather than sitting strictly below $n$!',
    relations: [
      { kind: 'requires', target: '1/lem-1.9' },
      { kind: 'requires', target: '5/def-5.6' },
    ],
  },
];
