import type { ProofItemData } from '../types';

export const CH06_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-6.0',
    chapter: 6,
    badge: 'Bridge 6.0',
    title: 'Why Multiplicativity Reduces Identities to a Single Prime Power pᵏ',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 6.1 & Thm 6.12',
    statement:
      'An arithmetic function $f : \\mathbb{N} \\to \\mathbb{C}$ is **multiplicative** if $f(1) = 1$ and $f(mn) = f(m)f(n)$ whenever $\\gcd(m, n) = 1$. Because every positive integer factors uniquely into pairwise coprime prime powers $n = \\prod p_i^{e_i}$, proving $f(n) = g(n)$ for two multiplicative functions reduces to checking $f(p^k) = g(p^k)$ on a single prime power.',
    keyIdea:
      'Rather than working with arbitrary composite numbers, verify that both sides of an identity are multiplicative and then check the single prime-power case $n = p^k$, whose divisors are simply $1, p, p^2, \\dots, p^k$.',
    whyItWorks:
      'Every divisor of $p^a q^b$ factors uniquely as $d_1 d_2$ with $d_1 \\mid p^a$ and $d_2 \\mid q^b$. This product decomposition makes Dirichlet convolutions $(f * g)(n) = \\sum_{d \\mid n} f(d)g(n/d)$ multiplicative whenever $f$ and $g$ are, turning multi-prime divisor sums into finite sums over exponents $0 \\le j \\le k$.',
    steps: [
      {
        label: '1. Multiplicative vs. completely multiplicative',
        math: [
          '\\tau(2)\\tau(3) = 2 \\cdot 2 = 4 = \\tau(6), \\qquad \\tau(2)\\tau(2) = 4 \\neq 3 = \\tau(4)',
        ],
        note: 'Standard arithmetic functions ($\\tau, \\sigma, \\varphi, \\mu$) are multiplicative on coprime pairs, not completely multiplicative. Do not split $\\tau(p^2)$ into $\\tau(p)\\tau(p)$; keep each prime power $p^k$ together.',
        tag: 'b60-def',
        chips: [{ text: 'Keep each prime power $p^k$ intact', tone: 'blue', tag: 'b60-def' }],
      },
      {
        label: '2. Prime-power values of τ, σ, φ, and μ',
        math: [
          '\\tau(p^k) = k + 1, \\quad \\sigma(p^k) = \\frac{p^{k+1}-1}{p-1}, \\quad \\varphi(p^k) = \\begin{cases} 1 & k = 0, \\\\ p^k - p^{k-1} & k \\ge 1, \\end{cases} \\quad \\mu(p^k) = \\begin{cases} 1 & k=0, \\\\ -1 & k=1, \\\\ 0 & k \\ge 2 \\end{cases}',
        ],
        note: 'All four standard functions are determined by these prime-power formulas. For $n = 360 = 2^3 \\cdot 3^2 \\cdot 5^1$, multiplying across prime powers immediately gives $\\tau(360) = 4 \\cdot 3 \\cdot 2 = 24$ and $\\varphi(360) = 4 \\cdot 6 \\cdot 4 = 96$.',
        isKeyManipulation: true,
        tag: 'b60-sheet',
        chips: [{ text: 'Evaluate on each $p^k$, then multiply', tone: 'gold', tag: 'b60-sheet' }],
      },
      {
        label: '3. Dirichlet convolution on a prime power',
        math: [
          '(f * g)(n) = \\sum_{d \\mid n} f(d)\\, g\\!\\left(\\frac{n}{d}\\right) \\implies (f * g)(p^k) = \\sum_{j=0}^k f(p^j)\\, g(p^{k-j})',
        ],
        note: 'The convolution $(f * g)(n)$ pairs each divisor $d$ with its complementary divisor $n/d$ and sums $f(d)g(n/d)$. On $n = p^k$, this becomes an ordinary sum over $0 \\le j \\le k$, which often telescopes directly.',
        isKeyManipulation: true,
        tag: 'b60-conv',
        chips: [{ text: 'On $p^k$, convolution is $\\sum_{j=0}^k$', tone: 'violet', tag: 'b60-conv' }],
      },
      {
        label: '4. Two-step verification for multiplicative identities',
        math: [
          '\\text{Step A: Confirm both LHS and RHS are multiplicative} \\quad\\longrightarrow\\quad \\text{Step B: Check } \\text{LHS}(p^k) = \\text{RHS}(p^k)',
        ],
        note: 'This two-step template proves Gauss’s identity $\\sum_{d \\mid n} \\varphi(d) = n$, Liouville’s cube identity, and Jacobi’s normalized two-square count $r_2(n)/4 = d_1(n) - d_3(n)$ by checking $p^k$ for every prime $p$ and $k \\ge 1$.\n\nNotice the normalization: both sides equal $1$ at $n = 1$, which is why $r_2(n)/4$ is multiplicative whereas $r_2(n)$ itself has $r_2(1) = 4 \\neq 1$.',
        tag: 'b60-rec',
        chips: [{ text: 'Check multiplicative, then test $p^k$', tone: 'green', tag: 'b60-rec' }],
      },
    ],
    takeaway:
      'Whenever both sides of a divisor-sum identity are multiplicative, reduce the proof to a single prime power $n = p^k$, where the divisors are just $1, p, \\dots, p^k$.',
    pitfall:
      'Applying $f(mn) = f(m)f(n)$ when $\\gcd(m, n) > 1$ (such as writing $\\varphi(4) = \\varphi(2)\\varphi(2) = 1$ instead of $\\varphi(4) = 2$), or forgetting to check the normalization $f(1) = 1$ (for instance, $r_2(1) = 4 \\neq 1$, so $r_2(n)/4$ is multiplicative rather than $r_2(n)$ itself).',
    relations: [
      { kind: 'motivates', target: '6/def-6.1' },
      { kind: 'motivates', target: '6/def-6.8' },
      { kind: 'motivates', target: '6/thm-6.12' },
      { kind: 'motivates', target: '6/thm-6.15' },
      { kind: 'motivates', target: '6/thm-6.9' },
    ],
  },
  {
    id: 'bridge-6.1',
    chapter: 6,
    badge: 'Bridge 6.1',
    title: 'The Möbius Function μ(n) as Inclusion-Exclusion',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 6.13 & Thm 6.15',
    statement:
      'The **Möbius function** $\\mu(n) \\in \\{-1, 0, 1\\}$ encodes the alternating signs of Inclusion-Exclusion over prime divisors: $\\mu(d) = +1$ for a product of an even number of distinct primes, $-1$ for an odd number of distinct primes, and $0$ whenever $p^2 \\mid d$ for some prime $p$.',
    keyIdea:
      'Reading $\\mu(d)$ as an Inclusion-Exclusion sign ($\\mu(1) = 1$, $\\mu(p) = -1$, $\\mu(pq) = +1$, $\\mu(p^2) = 0$) immediately explains why $\\sum_{d \\mid n} \\mu(d)$ equals $1$ when $n = 1$ and $0$ for every $n > 1$.',
    whyItWorks:
      'If $n$ has $k \\ge 1$ distinct prime factors, any divisor containing a squared prime contributes $0$, so $\\sum_{d \\mid n} \\mu(d)$ sums $(-1)^{|S|}$ over all subsets $S$ of those $k$ primes, which equals $(1 - 1)^k = 0$ by the Binomial Theorem.',
    steps: [
      {
        label: '1. Reading μ(d) as Inclusion-Exclusion signs',
        math: [
          '\\mu(1) = +1, \\quad \\mu(2) = \\mu(3) = \\mu(5) = -1, \\quad \\mu(6) = \\mu(10) = +1, \\quad \\mu(4) = \\mu(12) = 0',
        ],
        note: 'Applying Inclusion-Exclusion on primes $2, 3, 5$ for $\\varphi(30)$ gives $30 - \\frac{30}{2} - \\frac{30}{3} - \\frac{30}{5} + \\frac{30}{6} + \\frac{30}{10} + \\frac{30}{15} - \\frac{30}{30} = \\sum_{d \\mid 30} \\mu(d)\\frac{30}{d} = 8$.',
        isKeyManipulation: true,
        tag: 'b61-venn',
        chips: [{ text: '$\\varphi(n) = \\sum_{d \\mid n} \\mu(d)\\frac{n}{d}$', tone: 'blue', tag: 'b61-venn' }],
      },
      {
        label: '2. Why ∑ μ(d) vanishes for every n > 1',
        math: [
          'n = p_1^{e_1} \\cdots p_k^{e_k} \\; (k \\ge 1) \\implies \\sum_{d \\mid n} \\mu(d) = \\sum_{j=0}^{k} \\binom{k}{j} (-1)^j = (1 - 1)^k = 0',
        ],
        note: 'Because $\\mu(d) = 0$ on every divisor divisible by $p_i^2$, only the $2^k$ squarefree divisors contribute. Choosing $j$ of the $k$ primes gives sign $(-1)^j$, so the sum is $(1 - 1)^k = 0$ for $k \\ge 1$, and $1$ when $k = 0$ ($n = 1$).',
        isKeyManipulation: true,
        tag: 'b61-binom',
        chips: [{ text: '$\\sum_{d \\mid n} \\mu(d) = (1 - 1)^k = 0$', tone: 'gold', tag: 'b61-binom' }],
      },
      {
        label: '3. Detecting coprimality via ∑ μ(d)',
        math: [
          '\\mathbf{1}_{\\gcd(a, b) = 1} := \\begin{cases} 1 & \\text{if } \\gcd(a, b) = 1, \\\\ 0 & \\text{if } \\gcd(a, b) > 1 \\end{cases} = \\sum_{d \\mid \\gcd(a, b)} \\mu(d) = \\sum_{\\substack{d \\mid a \\\\ d \\mid b}} \\mu(d)',
        ],
        note: 'When a sum or count is restricted to coprime pairs $\\gcd(a, b) = 1$, replacing the coprimality indicator $\\mathbf{1}_{\\gcd(a, b) = 1}$ by $\\sum_{d \\mid a,\\, d \\mid b} \\mu(d)$ removes the $\\gcd$ constraint and allows swapping the order of summation.',
        tag: 'b61-det',
        chips: [{ text: '$\\mathbf{1}_{\\gcd(a,b)=1} = \\sum_{d \\mid \\gcd} \\mu(d)$', tone: 'violet', tag: 'b61-det' }],
      },
      {
        label: '4. Möbius inversion as inverting a divisor sum',
        math: [
          'F(n) = \\sum_{d \\mid n} f(d) \\quad (\\forall n) \\iff f(n) = \\sum_{d \\mid n} \\mu(d)\\, F\\!\\left(\\frac{n}{d}\\right) \\quad (\\forall n)',
        ],
        note: 'In convolution notation, $F = f * \\mathbf{1}$ sums $f$ over all divisors, and convolving with $\\mu$ inverts this step because $F * \\mu = f * (\\mathbf{1} * \\mu) = f * \\varepsilon = f$.\n\nWhenever $F(n)$ is easy to count, such as the $2^n$ binary strings of length $n$ whose period divides $n$, Möbius inversion recovers the primitive count $f(n)$ of minimal period $n$.',
        tag: 'b61-inv',
        chips: [{ text: '$F = f * \\mathbf{1} \\iff f = F * \\mu$', tone: 'green', tag: 'b61-inv' }],
      },
    ],
    takeaway:
      'The identity $\\sum_{d \\mid n} \\mu(d) = \\varepsilon(n)$ ($1$ if $n = 1$, $0$ if $n > 1$) both detects coprimality and inverts divisor sums $F(n) = \\sum_{d \\mid n} f(d)$.',
    pitfall:
      'Forgetting that $\\mu(d) = 0$ on every non-squarefree divisor ($4, 8, 9, 12, 18, \\dots$), so only the $2^{\\omega(n)}$ squarefree divisors contribute, or replacing $\\sum_{d \\mid n} \\mu(d)$ with $0$ without checking $n = 1$ (where the sum equals $1$).',
    relations: [
      { kind: 'motivates', target: '6/def-6.13' },
      { kind: 'motivates', target: '6/lem-6.14' },
      { kind: 'motivates', target: '6/thm-6.15' },
    ],
  },
];
