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
      'Every positive divisor of a coprime product $mn$ factors uniquely as $d_1 d_2$ with $d_1 \\mid m$ and $d_2 \\mid n$. This product decomposition makes Dirichlet convolutions $(f * g)(n) = \\sum_{d \\mid n} f(d)g(n/d)$ multiplicative whenever $f$ and $g$ are, turning multi-prime divisor sums into finite sums over exponents $0 \\le i \\le k$.',
    steps: [
      {
        label: '1. Multiplicative vs. completely multiplicative',
        whyMove: 'Separate coprime splitting ($\\gcd(m, n) = 1$) from unrestricted splitting right away so prime powers $p^k$ stay grouped together.',
        lines: [
          {
            math: '\\gcd(m, n) = 1 \\implies f(mn) = f(m)f(n); \\qquad \\tau(2)\\tau(3) = 2 \\cdot 2 = 4 = \\tau(6)',
            reason: 'Coprime factors split cleanly under any multiplicative function (including $\\tau, \\sigma, \\varphi,$ and $\\mu$).',
          },
          {
            math: '\\gcd(2, 2) = 2 > 1 \\implies \\tau(2 \\cdot 2) = \\tau(4) = 3 \\neq 4 = \\tau(2)\\tau(2)',
            reason: 'Non-coprime products do not split unless $f$ is completely multiplicative (so $\\tau(p^2) \\ne \\tau(p)\\tau(p)$); keep each prime power $p^k$ intact.',
            highlight: true,
          },
        ],
        math: [
          '\\tau(2)\\tau(3) = 2 \\cdot 2 = 4 = \\tau(6), \\qquad \\tau(2)\\tau(2) = 4 \\neq 3 = \\tau(4)',
        ],
        note: 'Standard arithmetic functions ($\\tau, \\sigma, \\varphi, \\mu$) are multiplicative on coprime pairs, not completely multiplicative. Do not split $\\tau(p^2)$ into $\\tau(p)\\tau(p)$; keep each prime power $p^k$ together.',
        tag: 'b60-def',
        chips: [{ text: 'Keep each prime power $p^k$ intact', tone: 'blue', tag: 'b60-def' }],
      },
      {
        label: '2. Prime-power values of τ, σ, φ, and μ',
        whyMove: 'Evaluate each classical function on a single prime power $p^k$ first, then multiply across the exact prime-power factors $p^k \\parallel n$.',
        lines: [
          {
            math: '\\tau(p^k) = k + 1, \\qquad \\sigma(p^k) = 1 + p + \\cdots + p^k = \\frac{p^{k+1} - 1}{p - 1}',
            reason: 'A prime power $p^k$ has divisors $1, p, \\dots, p^k$, giving $k + 1$ divisors and a finite geometric sum.',
          },
          {
            math: '\\varphi(1) = 1,\\; \\varphi(p^k) = p^k - p^{k-1} \\; (k \\ge 1), \\qquad \\mu(p^k) = \\begin{cases} 1 & k = 0, \\\\ -1 & k = 1, \\\\ 0 & k \\ge 2 \\end{cases}',
            reason: 'Removing multiples of $p$ yields $\\varphi(p^k)$ (with $\\varphi(1) = 1$), while $\\mu(p^k)$ drops to $0$ as soon as $k \\ge 2$.',
          },
          {
            math: 'n = 360 = 2^3 \\cdot 3^2 \\cdot 5^1 \\implies \\tau(360) = 4 \\cdot 3 \\cdot 2 = 24, \\qquad \\varphi(360) = 4 \\cdot 6 \\cdot 4 = 96',
            reason: 'Multiplying the prime-power factors avoids listing all $24$ divisors or checking all $360$ residues.',
            highlight: true,
          },
        ],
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
        whyMove: 'Restrict $(f * g)(n)$ to a single prime power $n = p^k$ so the divisor sum becomes a one-index sum over $0 \\le i \\le k$.',
        lines: [
          {
            math: '(f * g)(n) = \\sum_{d \\mid n} f(d)\\, g\\!\\left(\\frac{n}{d}\\right)',
            reason: 'Dirichlet convolution pairs every positive divisor $d \\mid n$ with its complementary divisor $n/d$.',
          },
          {
            math: 'n = p^k \\implies (f * g)(p^k) = \\sum_{i = 0}^k f(p^i)\\, g(p^{k - i})',
            reason: 'Because the positive divisors of $p^k$ are $1, p, p^2, \\dots, p^k$, the convolution becomes a finite sum over $i$ that often telescopes.',
            highlight: true,
          },
        ],
        math: [
          '(f * g)(n) = \\sum_{d \\mid n} f(d)\\, g\\!\\left(\\frac{n}{d}\\right) \\implies (f * g)(p^k) = \\sum_{i=0}^k f(p^i)\\, g(p^{k-i})',
        ],
        note: 'The convolution $(f * g)(n)$ pairs each divisor $d$ with its complementary divisor $n/d$ and sums $f(d)g(n/d)$. On $n = p^k$, this becomes an ordinary sum over $0 \\le i \\le k$, which often telescopes directly.',
        isKeyManipulation: true,
        tag: 'b60-conv',
        chips: [{ text: 'On $p^k$, convolution is $\\sum_{i=0}^k$', tone: 'violet', tag: 'b60-conv' }],
      },
      {
        label: '4. Two-step verification for multiplicative identities',
        whyMove: 'Confirm multiplicativity on both sides first (including normalization at $n = 1$), and only then verify equality on $n = p^k$.',
        lines: [
          {
            math: '\\text{Step A: } f, g \\text{ multiplicative } \\bigl(f(1) = g(1) = 1\\bigr) \\quad\\land\\quad \\text{Step B: } f(p^k) = g(p^k) \\; (\\forall\\, p,\\; k \\ge 1)',
            reason: 'Because $n$ splits into pairwise coprime prime powers $p^k \\parallel n$, Steps A and B force $f(n) = g(n)$ for all $n$.',
            highlight: true,
          },
          {
            math: '\\bigl(\\tau + \\sigma\\bigr)(1) = 1 + 1 = 2 \\neq 1 \\implies \\tau + \\sigma \\text{ is not multiplicative}',
            reason: 'Checking $n = 1$ prevents misapplying multiplicativity to unnormalized functions whose value at $1$ is not $1$.',
          },
        ],
        math: [
          '\\text{Step A: Confirm both } f \\text{ and } g \\text{ are multiplicative} \\quad\\longrightarrow\\quad \\text{Step B: Check } f(p^k) = g(p^k)',
        ],
        note: 'This two-step template proves Gauss’s identity $\\sum_{d \\mid n} \\varphi(d) = n$, Liouville’s cube identity $\\sum_{d \\mid n} \\tau(d)^3 = \\bigl(\\sum_{d \\mid n} \\tau(d)\\bigr)^2$, and Jacobi’s normalized two-square count by checking $p^k$ for every prime $p$ and $k \\ge 1$.\n\nNotice the normalization $f(1) = g(1) = 1$: any unnormalized count (such as the raw two-square count, which equals $4$ at $n = 1$) must be divided by its value at $1$ before multiplicativity applies.',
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
      'For any $n > 1$ with $\\omega(n) \\ge 1$ distinct prime factors, any divisor containing a squared prime contributes $0$, so $\\sum_{d \\mid n} \\mu(d)$ sums alternating signs over all subsets of those $\\omega(n)$ primes, which equals $(1 - 1)^{\\omega(n)} = 0$ by the Binomial Theorem.',
    steps: [
      {
        label: '1. Reading μ(d) as Inclusion-Exclusion signs',
        whyMove: 'Match each squarefree divisor $d \\mid n$ to the intersection of multiples of its prime factors so $\\mu(d) = (-1)^{\\omega(d)}$ supplies the exact alternating Inclusion-Exclusion sign.',
        lines: [
          {
            math: '\\mu(1) = +1, \\quad \\mu(2) = \\mu(3) = \\mu(5) = -1, \\quad \\mu(6) = \\mu(10) = +1, \\quad \\mu(4) = \\mu(12) = 0',
            reason: 'Single primes carry $-1$, products of two distinct primes carry $+1$, and any prime square yields $0$.',
          },
          {
            math: '\\varphi(30) = 30 - \\frac{30}{2} - \\frac{30}{3} - \\frac{30}{5} + \\frac{30}{6} + \\frac{30}{10} + \\frac{30}{15} - \\frac{30}{30} = \\sum_{d \\mid 30} \\mu(d)\\,\\frac{30}{d} = 8',
            reason: 'Inclusion-Exclusion over the prime divisors $2, 3, 5$ of $30$ matches the Möbius sum $\\sum_{d \\mid 30} \\mu(d)(30/d)$ term for term.',
            highlight: true,
          },
        ],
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
        whyMove: 'Drop all non-squarefree divisors (where $\\mu(d) = 0$) and group the surviving $2^{\\omega(n)}$ squarefree divisors by their number of prime factors $k$ so the Binomial Theorem collapses the sum.',
        lines: [
          {
            math: 'n > 1 \\implies \\omega(n) \\ge 1 \\quad \\text{and} \\quad \\sum_{d \\mid n} \\mu(d) = \\sum_{\\substack{d \\mid n \\\\ d \\text{ squarefree}}} \\mu(d)',
            reason: 'Every divisor containing $p^2$ for some prime $p \\mid n$ carries $\\mu(d) = 0$, leaving only subsets of the $\\omega(n)$ distinct prime factors.',
          },
          {
            math: '\\sum_{\\substack{d \\mid n \\\\ d \\text{ squarefree}}} \\mu(d) = \\sum_{k = 0}^{\\omega(n)} \\binom{\\omega(n)}{k} (-1)^k = (1 - 1)^{\\omega(n)} = 0 \\; (n > 1), \\qquad \\sum_{d \\mid 1} \\mu(d) = 1',
            reason: 'Choosing $k$ of the $\\omega(n)$ primes gives sign $(-1)^k$, summing to $(1 - 1)^{\\omega(n)} = 0$ for $n > 1$ while keeping $1$ at $n = 1$.',
            highlight: true,
          },
        ],
        math: [
          'n > 1 \\implies \\sum_{d \\mid n} \\mu(d) = \\sum_{k=0}^{\\omega(n)} \\binom{\\omega(n)}{k} (-1)^k = (1 - 1)^{\\omega(n)} = 0',
        ],
        note: 'Because $\\mu(d) = 0$ on every divisor divisible by $p^2$, only the $2^{\\omega(n)}$ squarefree divisors contribute. Choosing $k$ of the $\\omega(n)$ distinct primes gives sign $(-1)^k$, so the sum is $(1 - 1)^{\\omega(n)} = 0$ for $n > 1$, and $1$ when $n = 1$ ($\\omega(1) = 0$).',
        isKeyManipulation: true,
        tag: 'b61-binom',
        chips: [{ text: '$\\sum_{d \\mid n} \\mu(d) = (1 - 1)^{\\omega(n)} = 0$', tone: 'gold', tag: 'b61-binom' }],
      },
      {
        label: '3. Detecting coprimality via ∑ μ(d)',
        whyMove: 'Evaluate Step 2 at $\\gcd(a, b)$ so the nonlinear coprimality condition $\\gcd(a, b) = 1$ turns into a linear sum over common divisors $d$.',
        lines: [
          {
            math: '\\mathbf{1}_{\\gcd(a, b) = 1} := \\begin{cases} 1 & \\gcd(a, b) = 1, \\\\ 0 & \\gcd(a, b) > 1 \\end{cases} = \\sum_{d \\mid \\gcd(a, b)} \\mu(d)',
            reason: 'The Möbius divisor sum equals $1$ precisely when $\\gcd(a, b) = 1$ and $0$ whenever $\\gcd(a, b) > 1$.',
          },
          {
            math: '\\sum_{d \\mid \\gcd(a, b)} \\mu(d) = \\sum_{\\substack{d \\mid a \\\\ d \\mid b}} \\mu(d)',
            reason: 'Replacing $d \\mid \\gcd(a, b)$ with $d \\mid a$ and $d \\mid b$ removes the $\\gcd$ constraint and lets you swap summation order.',
            highlight: true,
          },
        ],
        math: [
          '\\mathbf{1}_{\\gcd(a, b) = 1} := \\begin{cases} 1 & \\text{if } \\gcd(a, b) = 1, \\\\ 0 & \\text{if } \\gcd(a, b) > 1 \\end{cases} = \\sum_{d \\mid \\gcd(a, b)} \\mu(d) = \\sum_{\\substack{d \\mid a \\\\ d \\mid b}} \\mu(d)',
        ],
        note: 'When a sum or count is restricted to coprime pairs $\\gcd(a, b) = 1$, replacing the coprimality indicator $\\mathbf{1}_{\\gcd(a, b) = 1}$ by $\\sum_{d \\mid a,\\, d \\mid b} \\mu(d)$ removes the $\\gcd$ constraint and allows swapping the order of summation.',
        tag: 'b61-det',
        chips: [{ text: '$\\mathbf{1}_{\\gcd(a,b)=1} = \\sum_{d \\mid \\gcd} \\mu(d)$', tone: 'violet', tag: 'b61-det' }],
      },
      {
        label: '4. Möbius inversion as inverting a divisor sum',
        whyMove: 'Write $F(n) = \\sum_{d \\mid n} f(d)$ as the Dirichlet product $F = f * \\mathbf{1}$ so convolving both sides with $\\mu = \\mathbf{1}^{-1}$ isolates $f$ in one step.',
        lines: [
          {
            math: 'F(n) = \\sum_{d \\mid n} f(d) \\; (\\forall\\, n \\in \\mathbb{N}) \\iff F = f * \\mathbf{1}',
            reason: 'Summing $f$ across all positive divisors of $n$ is Dirichlet convolution with the constant function $\\mathbf{1}$.',
          },
          {
            math: 'F * \\mu = (f * \\mathbf{1}) * \\mu = f * (\\mathbf{1} * \\mu) = f * \\varepsilon = f \\iff f(n) = \\sum_{d \\mid n} \\mu(d)\\, F\\!\\left(\\frac{n}{d}\\right)',
            reason: 'Because $\\mathbf{1} * \\mu = \\varepsilon$, convolving $F$ with $\\mu$ cancels every proper-divisor contribution and recovers $f(n)$ (e.g., recovering primitive binary strings of minimal period $n$ from all $2^n$ strings of length $n$).',
            highlight: true,
          },
        ],
        math: [
          'F(n) = \\sum_{d \\mid n} f(d) \\quad (\\forall\\, n \\in \\mathbb{N}) \\iff f(n) = \\sum_{d \\mid n} \\mu(d)\\, F\\!\\left(\\frac{n}{d}\\right) \\quad (\\forall\\, n \\in \\mathbb{N})',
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
