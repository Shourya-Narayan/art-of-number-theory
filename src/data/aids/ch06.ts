import type { LearningAidEntry } from '../learningAids';

export const CH06_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 6: ARITHMETIC FUNCTIONS & MÖBIUS INVERSION
  // =========================================================================
  '6/bridge-6.0': {
    toyExample: {
      title: 'Compute τ(180) and σ(180) from Prime Powers',
      setup: 'Factor $180 = 2^2 \\cdot 3^2 \\cdot 5^1$ and multiply the prime-power blocks:',
      math: [
        '\\tau(180) = (2 + 1)(2 + 1)(1 + 1) = 18',
        '\\sigma(180) = (1 + 2 + 4)(1 + 3 + 9)(1 + 5) = 7 \\cdot 13 \\cdot 6 = 546',
      ],
      result: 'Evaluating on $2^2, 3^2, 5^1$ separately gives both totals in seconds!',
    },
    quickCheck: {
      question: 'Is $\\tau(n)$ (the divisor-counting function) completely multiplicative?',
      options: [
        'Yes, $\\tau(ab) = \\tau(a)\\tau(b)$ for all $a, b$',
        'No, only when $\\gcd(a, b) = 1$ (e.g. $\\tau(4) = 3 \\neq \\tau(2)\\tau(2) = 4$)',
        'No, it is not even multiplicative on coprime pairs',
      ],
      answerIndex: 1,
      explanation: '$\\tau$ is multiplicative ONLY on coprime pairs: $\\tau(2 \\cdot 2) = 3$ while $\\tau(2)\\tau(2) = 2 \\cdot 2 = 4$.',
    },
  },
  '6/bridge-6.1': {
    toyExample: {
      title: 'Check ∑ μ(d) = 0 for d | 12 Live',
      setup: 'List all divisors of $12$: $\\{1, 2, 3, 4, 6, 12\\}$. Drop non-squarefree $4$ and $12$:',
      math: ['\\mu(1) + \\mu(2) + \\mu(3) + \\mu(4) + \\mu(6) + \\mu(12) = (+1) + (-1) + (-1) + 0 + (+1) + 0 = 0'],
      result: 'The four squarefree divisors $\\{1, 2, 3, 6\\}$ cancel out in exact $+1 / -1$ Inclusion-Exclusion pairs!',
    },
    quickCheck: {
      question: 'What is $\\mu(18)$?',
      options: ['$+1$', '$-1$', '$0$'],
      answerIndex: 2,
      explanation: 'Since $18 = 2 \\cdot 3^2$ is divisible by the prime square $3^2$, $\\mu(18) = 0$.',
    },
  },
  '6/thm-6.2': {
    whyItWorks:
      'Every divisor of $n = \\prod p_i^{e_i}$ independently picks an exponent $0, 1, \\dots, e_i$ for each prime $p_i$; counting choices gives $\\prod(e_i + 1)$, and distributing the product of geometric sums sums every divisor once!',
    toyExample: {
      title: 'Why Perfect Squares Have an ODD Number of Divisors',
      setup: 'Compare $\\tau(36)$ ($36 = 2^2 \\cdot 3^2$) with $\\tau(24)$ ($24 = 2^3 \\cdot 3^1$):',
      math: ['\\tau(36) = (2 + 1)(2 + 1) = 9 \\;(\\text{odd!}), \\qquad \\tau(24) = (3 + 1)(1 + 1) = 8 \\;(\\text{even})'],
      result: 'A product $\\prod(e_i + 1)$ is odd if and only if EVERY exponent $e_i$ is even, meaning $n$ is a perfect square!',
    },
    quickCheck: {
      question: 'Which positive integers $n$ have an ODD number of positive divisors $\\tau(n)$?',
      options: [
        'All prime numbers',
        'All odd integers',
        'All perfect squares',
      ],
      answerIndex: 2,
      explanation: 'Divisors pair up as $(d, n/d)$ except when $d = n/d \\iff n = d^2$. Equivalently, $\\prod (e_i + 1)$ is odd iff every $e_i$ is even!',
    },
  },
  '6/thm-6.3': {
    whyItWorks:
      'Every divisor $d$ pairs up with $n/d$ to give product $n$, so multiplying all $\\tau(n)$ divisors produces $\\tau(n)/2$ copies of $n$, i.e. $n^{\\tau(n)/2}$!',
    toyExample: {
      title: 'Product of All Divisors of 12',
      setup: 'Pair divisors of $12$ from outside in: $(1, 12), (2, 6), (3, 4)$:',
      math: ['1 \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 6 \\cdot 12 = (1\\cdot 12)(2\\cdot 6)(3\\cdot 4) = 12^3 = 12^{\\tau(12)/2}'],
      result: 'Even for squares like $n = 9$ ($\\tau(9) = 3$), $1 \\cdot 3 \\cdot 9 = 27 = 9^{3/2}$ works identically!',
    },
    quickCheck: {
      question: 'What is the product of all positive divisors of $n = 18$?',
      options: ['$18^3$', '$18^6$', '$18^9$'],
      answerIndex: 0,
      explanation: 'Since $18 = 2 \\cdot 3^2$, $\\tau(18) = 2 \\cdot 3 = 6$, so the product is $18^{6/2} = 18^3$.',
    },
  },
  '6/thm-6.5': {
    whyItWorks:
      'Pairing every even perfect number $n = 2^{p-1}(2^p - 1)$ with a Mersenne prime $M_p = 2^p - 1$ makes $\\sigma(n) = (2^p - 1) \\cdot 2^p = 2n$ click like clockwork!',
    toyExample: {
      title: 'First Three Even Perfect Numbers',
      setup: 'Plug Mersenne primes $M_2 = 3, M_3 = 7, M_5 = 31$ into $2^{p-1}(2^p - 1)$:',
      math: ['p = 2:\\; 2 \\cdot 3 = 6, \\qquad p = 3:\\; 4 \\cdot 7 = 28, \\qquad p = 5:\\; 16 \\cdot 31 = 496'],
      result: 'Notice $p = 4$ fails because $2^4 - 1 = 15$ is composite, and $p = 11$ fails because $2^{11} - 1 = 23 \\cdot 89$!',
    },
    quickCheck: {
      question: 'Does $p = 11$ give an even perfect number $2^{10}(2^{11} - 1)$?',
      options: [
        'Yes, because $11$ is prime',
        'No, because $2^{11} - 1 = 2047 = 23 \\cdot 89$ is NOT prime',
        'Yes, because $2^{11} - 1$ is odd',
      ],
      answerIndex: 1,
      explanation: 'Euclid-Euler requires $2^p - 1$ itself to be PRIME (a Mersenne prime). $p = 11$ is the smallest prime where $2^p - 1$ is composite!',
    },
  },
  '6/thm-6.9': {
    whyItWorks:
      'Because divisors of $mn$ ($\\gcd(m, n) = 1$) correspond one-to-one with pairs $(d_1, d_2)$ where $d_1 \\mid m$ and $d_2 \\mid n$, summing $f(d_1 d_2) = f(d_1)f(d_2)$ factors right apart into $F(m)F(n)$!',
    toyExample: {
      title: 'Sum of Divisors σ = id * 1 Is Multiplicative',
      setup: 'Check $\\sigma(15) = \\sigma(3)\\sigma(5)$ by distributing divisor pairs:',
      math: ['(1 + 3)(1 + 5) = 1 + 3 + 5 + 15 = 24 = 4 \\cdot 6'],
      result: 'Expanding $(1 + 3)(1 + 5)$ hits every single divisor of $15$ exactly once!',
    },
    quickCheck: {
      question: 'If $f$ is multiplicative, what is guaranteed about $F(n) = \\sum_{d \\mid n} f(d)$?',
      options: [
        '$F$ is also multiplicative',
        '$F$ is completely multiplicative',
        '$F(p) = f(p)$ for every prime $p$',
      ],
      answerIndex: 0,
      explanation: 'By Theorem 6.9, the divisor sum of any multiplicative function is automatically multiplicative (note $F(p) = f(1) + f(p) = 1 + f(p)$).',
    },
  },
  '6/thm-6.15': {
    toyExample: {
      title: 'Inverting Gauss’s Identity Back to φ(n)',
      setup: 'Start from $\\sum_{d \\mid n} \\varphi(d) = n$ and invert using $\\mu$ for $n = 6$:',
      math: ['\\varphi(6) = \\mu(1)(6) + \\mu(2)(3) + \\mu(3)(2) + \\mu(6)(1) = 6 - 3 - 2 + 1 = 2'],
      result: 'Möbius Inversion recovers $\\varphi(6) = 2$ automatically from the simple divisor sum $F(n) = n$!',
    },
    quickCheck: {
      question: 'If $F(n) = \\sum_{d \\mid n} f(d)$, how does Möbius Inversion recover $f(n)$?',
      options: [
        '$f(n) = \\sum_{d \\mid n} \\mu(d)\\, F(n/d)$',
        '$f(n) = \\sum_{d \\mid n} \\varphi(d)\\, F(n/d)$',
        '$f(n) = \\mu(n) F(n)$',
      ],
      answerIndex: 0,
      explanation: 'Since $\\mu * 1 = \\varepsilon$, convolving $F = f * 1$ with $\\mu$ yields $f = F * \\mu = \\sum_{d \\mid n} \\mu(d) F(n/d)$.',
    },
  },
  '6/thm-6.17': {
    toyExample: {
      title: 'Count Lattice Points on x² + y² = 50 via Divisors',
      setup: 'List the positive divisors of $50 = 2 \\cdot 5^2$: $\\{1, 2, 5, 10, 25, 50\\}$, then sort odd divisors mod $4$:',
      math: ['d_1(50) = |\\{1, 5, 25\\}| = 3, \\quad d_3(50) = 0 \\implies r_2(50) = 4(3 - 0) = 12'],
      result: 'Check: $4$ diagonal points $(\\pm 5, \\pm 5)$ plus $8$ axis-swapped points $(\\pm 7, \\pm 1), (\\pm 1, \\pm 7)$ give $12$!',
    },
    quickCheck: {
      question: 'Using Jacobi’s formula $r_2(n) = 4(d_1(n) - d_3(n))$, how many ordered integer pairs $(x, y) \\in \\mathbb{Z}^2$ satisfy $x^2 + y^2 = 45$?',
      options: ['$0$', '$8$', '$16$'],
      answerIndex: 1,
      explanation: 'Divisors of $45$ give $d_1(45) = |\\{1, 5, 9, 45\\}| = 4$ and $d_3(45) = |\\{3, 15\\}| = 2$, so $r_2(45) = 4(4 - 2) = 8$ (namely $(\\pm 6, \\pm 3)$ and $(\\pm 3, \\pm 6)$).',
    },
  },
  '6/thm-6.18': {
    toyExample: {
      title: 'Sum of Coprime Integers Below 12',
      setup: 'Pair $\\{1, 5, 7, 11\\}$ into twins summing to $12$:',
      math: ['(1 + 11) + (5 + 7) = 12 + 12 = 24 = \\frac{1}{2} \\cdot 12 \\cdot \\varphi(12) = \\frac{1}{2} \\cdot 12 \\cdot 4'],
      result: 'Pairing $a$ with $n - a$ turns the whole sum into $\\frac{1}{2}\\varphi(n)$ identical copies of $n$!',
    },
    quickCheck: {
      question: 'What is the sum of all positive integers less than $15$ that are coprime to $15$?',
      options: ['$30$', '$60$', '$120$'],
      answerIndex: 1,
      explanation: '$\\varphi(15) = 8$, so by Symmetry Pairing the sum is $\\frac{1}{2} \\cdot 15 \\cdot 8 = 60$.',
    },
  },
};
