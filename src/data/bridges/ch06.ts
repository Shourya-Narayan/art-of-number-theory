import type { ProofItemData } from '../types';

export const CH06_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-6.0',
    chapter: 6,
    badge: 'Bridge 6.0',
    title: 'Why Multiplicativity Shrinks Every Problem to One Prime Power pᵏ',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 6.1 & Thm 6.12',
    statement:
      'An arithmetic function $f : \\mathbb{N} \\to \\mathbb{C}$ is **multiplicative** if $f(mn) = f(m)f(n)$ whenever $\\gcd(m, n) = 1$ (and $f(1) = 1$). Because every integer factors uniquely into coprime prime powers $n = \\prod p_i^{e_i}$, proving ANY identity $f(n) = g(n)$ between two multiplicative functions requires checking ONLY a single prime power $n = p^k$!',
    keyIdea:
      'Multiplicativity is the ultimate divide-and-conquer weapon: instead of proving an identity over tangled composite numbers like $n = 360$, prove it on a bare prime power $p^k$ (whose ONLY divisors are $1, p, p^2, \\dots, p^k$), and the general case falls out automatically!',
    whyItWorks:
      'Every divisor of $p^a q^b$ is uniquely a product $d_1 d_2$ of a divisor of $p^a$ and a divisor of $q^b$. That simple product structure makes divisor sums $(f * g)(n) = \\sum_{d \\mid n} f(d)g(n/d)$ automatically multiplicative whenever $f$ and $g$ are, turning ugly multi-prime sums into clean 1-line geometric series!',
    steps: [
      {
        label: '1. Multiplicative vs. Completely Multiplicative',
        math: [
          '\\tau(2)\\tau(3) = 2 \\cdot 2 = 4 = \\tau(6) \\; (\\checkmark), \\qquad \\tau(2)\\tau(2) = 4 \\neq 3 = \\tau(4) \\; (\\text{NOT completely mult.!})',
        ],
        note: 'Almost every classic function ($\\tau, \\sigma, \\varphi, \\mu$) is multiplicative ONLY on COPRIME pairs! Never split $\\tau(p^2)$ into $\\tau(p)\\tau(p)$, always keep each prime power $p^k$ bundled together as one unbreakable brick.',
        tag: 'b60-def',
        chips: [{ text: 'Keep each $p^k$ intact!', tone: 'blue', tag: 'b60-def' }],
      },
      {
        label: '2. The Prime-Power Cheat Sheet for τ, σ, φ, μ',
        math: [
          '\\tau(p^k) = k + 1, \\quad \\sigma(p^k) = \\frac{p^{k+1}-1}{p-1}, \\quad \\varphi(p^k) = \\begin{cases} 1 & k = 0, \\\\ p^k - p^{k-1} & k \\ge 1, \\end{cases} \\quad \\mu(p^k) = \\begin{cases} 1 & k=0, \\\\ -1 & k=1, \\\\ 0 & k \\ge 2 \\end{cases}',
        ],
        note: 'Every single formula in Chapter 6 reduces to these four tiny expressions! For $n = 360 = 2^3 \\cdot 3^2 \\cdot 5^1$, read off $\\tau(360) = 4 \\cdot 3 \\cdot 2 = 24$ and $\\varphi(360) = 4 \\cdot 6 \\cdot 4 = 96$ in seconds.',
        isKeyManipulation: true,
        tag: 'b60-sheet',
        chips: [{ text: 'Evaluate on $p^k$, then multiply!', tone: 'gold', tag: 'b60-sheet' }],
      },
      {
        label: '3. Dirichlet Convolution in Plain English',
        math: [
          '(f * g)(n) = \\sum_{d \\mid n} f(d)\\, g\\!\\left(\\frac{n}{d}\\right) \\implies (f * g)(p^k) = \\sum_{j=0}^k f(p^j)\\, g(p^{k-j})',
        ],
        note: 'Do not be intimidated by the star symbol $f * g$: it just pairs every divisor $d$ with its partner $n/d$ and adds $f(d)g(n/d)$. On $p^k$, that is a tiny sum from $j = 0$ to $k$, which telescopes in one line!',
        isKeyManipulation: true,
        tag: 'b60-conv',
        chips: [{ text: 'On $p^k$, convolution is $\\sum_{j=0}^k$', tone: 'violet', tag: 'b60-conv' }],
      },
      {
        label: '4. The Two-Step Proof Recipe for Any Multiplicative Identity',
        math: [
          '\\text{Step A: Confirm both LHS and RHS are multiplicative} \\quad\\longrightarrow\\quad \\text{Step B: Check } \\text{LHS}(p^k) = \\text{RHS}(p^k)',
        ],
        note: 'This two-step recipe proves Gauss’s $\\sum_{d \\mid n} \\varphi(d) = n$, Liouville’s cube identity, and Jacobi’s two-square formula $r_2(n) = 4(d_1(n) - d_3(n))$ with zero messy multi-prime bookkeeping!',
        tag: 'b60-rec',
        chips: [{ text: 'Check multiplicative → Test $p^k$', tone: 'green', tag: 'b60-rec' }],
      },
    ],
    takeaway:
      'Whenever both sides of a divisor-sum identity are multiplicative, collapse the entire proof to a single prime power $n = p^k$ where the divisors are just $1, p, \\dots, p^k$.',
    pitfall:
      'Applying $f(mn) = f(m)f(n)$ when $\\gcd(m, n) > 1$ (e.g., claiming $\\varphi(4) = \\varphi(2)\\varphi(2) = 1$ instead of $2$).',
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
    title: 'Möbius Function μ(n) Is Just Venn-Diagram Inclusion-Exclusion',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 6.13 & Thm 6.15',
    statement:
      'The **Möbius function** $\\mu(n)$ (returning $+1$, $-1$, or $0$) often looks arbitrary on first sight. Actually, $\\mu(d)$ is literally the **plus-or-minus sign** in ordinary Inclusion-Exclusion: $+1$ for zero or an even number of distinct primes, $-1$ for an odd number of distinct primes, and $0$ whenever a repeated prime $p^2$ appears!',
    keyIdea:
      'Read $\\mu(d)$ as a Venn-diagram sign tag: adding back $1$, subtracting single-prime multiples ($\\mu(p) = -1$), adding back prime-pair overlaps ($\\mu(pq) = +1$), and ignoring prime squares ($\\mu(p^2) = 0$) reproduces the exact identity $\\sum_{d \\mid n} \\mu(d) = \\varepsilon(n)$ (equals $1$ if $n = 1$, and $0$ if $n > 1$)!',
    whyItWorks:
      'Suppose $n$ has $k \\ge 1$ distinct prime factors. Any divisor with a squared prime contributes $0$, so $\\sum_{d \\mid n} \\mu(d)$ only sums over subsets of those $k$ primes with sign $(-1)^{|\\text{subset}|}$, which is literally $(1 - 1)^k = 0$ by the Binomial Theorem!',
    steps: [
      {
        label: '1. Decode μ(d) as Inclusion-Exclusion Signs',
        math: [
          '\\mu(1) = +1, \\quad \\mu(2) = \\mu(3) = \\mu(5) = -1, \\quad \\mu(6) = \\mu(10) = +1, \\quad \\mu(4) = \\mu(12) = 0',
        ],
        note: 'Check how $\\mu(d)$ builds Euler’s totient $\\varphi(30)$ by Venn diagram on primes $2, 3, 5$: $\\varphi(30) = 30 - \\frac{30}{2} - \\frac{30}{3} - \\frac{30}{5} + \\frac{30}{6} + \\frac{30}{10} + \\frac{30}{15} - \\frac{30}{30} = \\sum_{d \\mid 30} \\mu(d)\\frac{30}{d} = 8$!',
        isKeyManipulation: true,
        tag: 'b61-venn',
        chips: [{ text: '$\\varphi(n) = \\sum_{d \\mid n} \\mu(d)\\frac{n}{d}$', tone: 'blue', tag: 'b61-venn' }],
      },
      {
        label: '2. Why ∑ μ(d) Equals 0 for Every n > 1 (Binomial Theorem!)',
        math: [
          'n = p_1^{e_1} \\cdots p_k^{e_k} \\; (k \\ge 1) \\implies \\sum_{d \\mid n} \\mu(d) = \\sum_{j=0}^{k} \\binom{k}{j} (-1)^j = (1 - 1)^k = 0',
        ],
        note: 'Because $\\mu(d) = 0$ wipes out every divisor containing a square $p_i^2$, only the $2^k$ squarefree divisors survive! Picking $j$ primes out of $k$ carries sign $(-1)^j$, so the sum is literally $(1 - 1)^k = 0$ (and $1$ when $k = 0$, i.e. $n = 1$).',
        isKeyManipulation: true,
        tag: 'b61-binom',
        chips: [{ text: '$\\sum_{d \\mid n} \\mu(d) = (1 - 1)^k = 0$', tone: 'gold', tag: 'b61-binom' }],
      },
      {
        label: '3. The Coprimality Detector (Indicator of gcd(a, b) = 1)',
        math: [
          '\\mathbf{1}_{\\gcd(a, b) = 1} := \\begin{cases} 1 & \\text{if } \\gcd(a, b) = 1, \\\\ 0 & \\text{if } \\gcd(a, b) > 1 \\end{cases} = \\sum_{d \\mid \\gcd(a, b)} \\mu(d) = \\sum_{\\substack{d \\mid a \\\\ d \\mid b}} \\mu(d)',
        ],
        note: 'Whenever a problem asks you to sum or count ONLY over coprime pairs $\\gcd(a, b) = 1$, replace the coprimality indicator $\\mathbf{1}_{\\gcd(a, b) = 1}$ with $\\sum_{d \\mid a,\\, d \\mid b} \\mu(d)$ and swap the order of summation!',
        tag: 'b61-det',
        chips: [{ text: '$\\mathbf{1}_{\\gcd(a,b)=1} = \\sum_{d \\mid \\gcd} \\mu(d)$', tone: 'violet', tag: 'b61-det' }],
      },
      {
        label: '4. Möbius Inversion as Undoing a Divisor Sum',
        math: [
          'F(n) = \\sum_{d \\mid n} f(d) \\quad (\\forall n) \\iff f(n) = \\sum_{d \\mid n} \\mu(d)\\, F\\!\\left(\\frac{n}{d}\\right) \\quad (\\forall n)',
        ],
        note: 'Think of $F = f * 1$ as “summing $f$ over all divisors”, and think of convolving with $\\mu$ as the exact undo button ($F * \\mu = f * (1 * \\mu) = f * \\varepsilon = f$). Whenever $F(n)$ is easy to count (like $2^n - 1$ periodic points), Möbius Inversion extracts the exact primitive count $f(n)$!',
        tag: 'b61-inv',
        chips: [{ text: '$F = f * 1 \\iff f = F * \\mu$', tone: 'green', tag: 'b61-inv' }],
      },
    ],
    takeaway:
      'Think of $\\mu(d)$ as the automated Inclusion-Exclusion sign: $\\sum_{d \\mid n} \\mu(d) = \\varepsilon(n)$ ($1$ if $n = 1$, $0$ if $n > 1$) detects coprimality and provides the exact undo button for any divisor sum $F(n) = \\sum_{d \\mid n} f(d)$.',
    pitfall:
      'Forgetting that $\\mu(d) = 0$ on ALL non-squarefree divisors (like $4, 8, 9, 12, 18$); you only ever need to list the $2^{\\omega(n)}$ squarefree divisors of $n$ when computing a Möbius sum!',
    relations: [
      { kind: 'motivates', target: '6/def-6.13' },
      { kind: 'motivates', target: '6/lem-6.14' },
      { kind: 'motivates', target: '6/thm-6.15' },
    ],
  },
];
