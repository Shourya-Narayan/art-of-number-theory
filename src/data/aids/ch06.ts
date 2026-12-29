import type { LearningAidEntry } from '../learningAids';

export const CH06_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 6: ARITHMETIC FUNCTIONS & MÖBIUS INVERSION
  // =========================================================================
  '6/bridge-6.0': {
    toyExample: {
      title: 'Computing τ(180) and σ(180) from Prime Powers',
      setup: 'Factor $180 = 2^2 \\cdot 3^2 \\cdot 5^1$ and multiply the prime-power factors:',
      math: [
        '\\tau(180) = (2 + 1)(2 + 1)(1 + 1) = 18',
        '\\sigma(180) = (1 + 2 + 4)(1 + 3 + 9)(1 + 5) = 7 \\cdot 13 \\cdot 6 = 546',
      ],
      result: 'Multiplicativity reduces both sums to three small prime-power evaluations.',
    },
    quickCheck: {
      question: 'Is $\\tau(n)$ (the divisor-counting function) completely multiplicative?',
      options: [
        'Yes, $\\tau(ab) = \\tau(a)\\tau(b)$ for all $a, b$',
        'No, only when $\\gcd(a, b) = 1$ (e.g. $\\tau(4) = 3 \\neq \\tau(2)\\tau(2) = 4$)',
        'No, it is not even multiplicative on coprime pairs',
      ],
      answerIndex: 1,
      explanation: '$\\tau$ is multiplicative only on coprime pairs: $\\tau(2 \\cdot 2) = 3$, whereas $\\tau(2)\\tau(2) = 2 \\cdot 2 = 4$.',
    },
  },
  '6/bridge-6.1': {
    toyExample: {
      title: 'Checking ∑ μ(d) = 0 for d | 12',
      setup: 'List all divisors of $12$: $\\{1, 2, 3, 4, 6, 12\\}$. The non-squarefree divisors $4$ and $12$ contribute $0$:',
      math: ['\\mu(1) + \\mu(2) + \\mu(3) + \\mu(4) + \\mu(6) + \\mu(12) = (+1) + (-1) + (-1) + 0 + (+1) + 0 = 0'],
      result: 'The four squarefree divisors $\\{1, 2, 3, 6\\}$ cancel in opposite-sign pairs.',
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
      'A divisor of $n = \\prod p_i^{e_i}$ is uniquely determined by choosing an exponent in $\\{0, 1, \\dots, e_i\\}$ for each prime $p_i$. Counting those independent choices yields $\\prod(e_i + 1)$, and expanding $\\prod (1 + p_i + \\dots + p_i^{e_i})$ produces each divisor of $n$ once.',
    toyExample: {
      title: 'Computing τ(72) and σ(72) From Prime Powers',
      setup: 'Factor $72 = 2^3 \\cdot 3^2$ and apply the prime-power product formulas directly:',
      math: [
        '\\tau(72) = (3 + 1)(2 + 1) = 12',
        '\\sigma(72) = \\frac{2^4 - 1}{2 - 1} \\cdot \\frac{3^3 - 1}{3 - 1} = 15 \\cdot 13 = 195',
      ],
      result: 'Multiplying the prime-power factors avoids listing all $12$ divisors of $72$ by hand.',
    },
    quickCheck: {
      question: 'Using Theorem 6.2 on $20 = 2^2 \\cdot 5^1$, what is $\\sigma(20)$?',
      options: [
        '$35$',
        '$42$',
        '$45$',
      ],
      answerIndex: 1,
      explanation: '$\\sigma(20) = \\sigma(2^2)\\sigma(5^1) = (1 + 2 + 4)(1 + 5) = 7 \\cdot 6 = 42$ (matching $1 + 2 + 4 + 5 + 10 + 20 = 42$).',
    },
  },
  '6/thm-6.3': {
    whyItWorks:
      'Pairing each divisor $d$ with $n/d$ gives a constant product $n$. Multiplying all $\\tau(n)$ divisors together and squaring the product yields $n^{\\tau(n)}$, so the product itself is $n^{\\tau(n)/2}$.',
    toyExample: {
      title: 'Product of All Divisors of 12',
      setup: 'Pair divisors of $12$ symmetrically: $(1, 12), (2, 6), (3, 4)$:',
      math: ['1 \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 6 \\cdot 12 = (1\\cdot 12)(2\\cdot 6)(3\\cdot 4) = 12^3 = 12^{\\tau(12)/2}'],
      result: 'For a square such as $n = 9$ ($\\tau(9) = 3$), the unpaired middle divisor is $\\sqrt{9} = 3$, and $1 \\cdot 3 \\cdot 9 = 27 = 9^{3/2}$ still matches.',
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
      'For $n = 2^{p-1}(2^p - 1)$ with $2^p - 1$ prime, the two factors are coprime, so $\\sigma(n) = \\sigma(2^{p-1})\\sigma(2^p - 1) = (2^p - 1) \\cdot 2^p = 2n$.\n\nConversely, writing any even perfect number as $2^{k-1}m$ with $m$ odd forces $2^k - 1$ to divide $m$. The quotient $m/(2^k - 1)$ must equal $1$, because otherwise $1$, $m/(2^k - 1)$, and $m$ are distinct divisors making $\\sigma(m)$ too large.',
    toyExample: {
      title: 'First Three Even Perfect Numbers',
      setup: 'Substitute the Mersenne primes $M_2 = 3, M_3 = 7, M_5 = 31$ into $2^{p-1}(2^p - 1)$:',
      math: ['p = 2:\\; 2 \\cdot 3 = 6, \\qquad p = 3:\\; 4 \\cdot 7 = 28, \\qquad p = 5:\\; 16 \\cdot 31 = 496'],
      result: 'Both $p = 4$ ($2^4 - 1 = 15$) and $p = 11$ ($2^{11} - 1 = 23 \\cdot 89$) fail because $2^p - 1$ is composite.',
    },
    quickCheck: {
      question: 'Does $p = 11$ produce an even perfect number $2^{10}(2^{11} - 1)$?',
      options: [
        'Yes, because $11$ is prime',
        'No, because $2^{11} - 1 = 2047 = 23 \\cdot 89$ is composite',
        'Yes, because $2^{11} - 1$ is odd',
      ],
      answerIndex: 1,
      explanation: 'The Euclid–Euler theorem requires $2^p - 1$ itself to be prime, not merely $p$. Here $p = 11$ is the smallest prime with $M_p$ composite.',
    },
  },
  '6/thm-6.9': {
    whyItWorks:
      'Coprimality splits the divisor lattice of $mn$ into a Cartesian product of the divisor lists of $m$ and $n$.\n\nSumming a multiplicative weight across that grid distributes cleanly into separate row and column totals, which is why $\\tau$, $\\sigma$, and every convolution $f * \\mathbf{1}$ inherit multiplicativity automatically.',
    toyExample: {
      title: 'Sum of Divisors σ = id * 1 Is Multiplicative',
      setup: 'Check $\\sigma(15) = \\sigma(3)\\sigma(5)$ by distributing divisor pairs:',
      math: ['(1 + 3)(1 + 5) = 1 + 3 + 5 + 15 = 24 = 4 \\cdot 6'],
      result: 'Expanding $(1 + 3)(1 + 5)$ produces every divisor of $15$ exactly once.',
    },
    quickCheck: {
      question: 'Since $\\mathbf{1}(n) = 1$ is completely multiplicative and $\\tau(n) = \\sum_{d \\mid n} \\mathbf{1}(d)$, what does Theorem 6.9 guarantee about $\\tau$?',
      options: [
        '$\\tau$ is multiplicative on coprime pairs, not completely multiplicative (e.g., $\\tau(2 \\cdot 2) = 3 \\neq \\tau(2)\\tau(2) = 4$)',
        '$\\tau$ is completely multiplicative, so $\\tau(mn) = \\tau(m)\\tau(n)$ for all $m, n$',
        '$\\tau(p) = 1$ for every prime $p$',
      ],
      answerIndex: 0,
      explanation: 'Theorem 6.9 guarantees that $F = f * \\mathbf{1}$ is multiplicative on coprime pairs $\\gcd(m, n) = 1$, not completely multiplicative: even for $f = \\mathbf{1}$, $\\tau(4) = 3 \\neq 2 \\cdot 2 = \\tau(2)\\tau(2)$.',
    },
  },
  '6/thm-6.15': {
    toyExample: {
      title: 'Inverting Gauss’s Identity Back to φ(n)',
      setup: 'Start from $\\sum_{d \\mid n} \\varphi(d) = n$ and invert using $\\mu$ at $n = 6$:',
      math: ['\\varphi(6) = \\mu(1)(6) + \\mu(2)(3) + \\mu(3)(2) + \\mu(6)(1) = 6 - 3 - 2 + 1 = 2'],
      result: 'Möbius inversion recovers $\\varphi(6) = 2$ directly from the divisor sum $F(n) = n$.',
    },
    quickCheck: {
      question: 'If $F(n) = \\sum_{d \\mid n} f(d)$, how does Möbius inversion recover $f(n)$?',
      options: [
        '$f(n) = \\sum_{d \\mid n} \\mu(d)\\, F(n/d)$',
        '$f(n) = \\sum_{d \\mid n} \\varphi(d)\\, F(n/d)$',
        '$f(n) = \\mu(n) F(n)$',
      ],
      answerIndex: 0,
      explanation: 'Since $\\mu * \\mathbf{1} = \\varepsilon$, convolving $F = f * \\mathbf{1}$ with $\\mu$ yields $f = F * \\mu = \\sum_{d \\mid n} \\mu(d) F(n/d)$.',
    },
  },
  '6/thm-6.17': {
    toyExample: {
      title: 'Counting Lattice Points on x² + y² = 50 via Divisors',
      setup: 'List the positive divisors of $50 = 2 \\cdot 5^2$: $\\{1, 2, 5, 10, 25, 50\\}$, then sort odd divisors modulo $4$:',
      math: ['d_1(50) = |\\{1, 5, 25\\}| = 3, \\quad d_3(50) = 0 \\implies r_2(50) = 4(3 - 0) = 12'],
      result: 'Direct check: $4$ diagonal points $(\\pm 5, \\pm 5)$ and $8$ points $(\\pm 7, \\pm 1), (\\pm 1, \\pm 7)$ total $12$.',
    },
    quickCheck: {
      question: 'Using Jacobi’s formula $r_2(n) = 4(d_1(n) - d_3(n))$, how many ordered integer pairs $(x, y) \\in \\mathbb{Z}^2$ satisfy $x^2 + y^2 = 45$?',
      options: ['$0$', '$8$', '$16$'],
      answerIndex: 1,
      explanation: 'The odd divisors of $45$ give $d_1(45) = |\\{1, 5, 9, 45\\}| = 4$ and $d_3(45) = |\\{3, 15\\}| = 2$, so $r_2(45) = 4(4 - 2) = 8$, namely $(\\pm 6, \\pm 3)$ and $(\\pm 3, \\pm 6)$.',
    },
  },
  '6/thm-6.18': {
    toyExample: {
      title: 'Sum of Coprime Integers Below 12',
      setup: 'Pair $\\{1, 5, 7, 11\\}$ into complementary pairs summing to $12$:',
      math: ['(1 + 11) + (5 + 7) = 12 + 12 = 24 = \\frac{1}{2} \\cdot 12 \\cdot \\varphi(12) = \\frac{1}{2} \\cdot 12 \\cdot 4'],
      result: 'Pairing $a$ with $n - a$ turns the sum into $\\frac{1}{2}\\varphi(n)$ copies of $n$.',
    },
    quickCheck: {
      question: 'What is the sum of all positive integers less than $15$ that are coprime to $15$?',
      options: ['$30$', '$60$', '$120$'],
      answerIndex: 1,
      explanation: '$\\varphi(15) = 8$, so by complementary pairing the sum is $\\frac{1}{2} \\cdot 15 \\cdot 8 = 60$.',
    },
  },
  '6/def-6.1': {
    whyItWorks:
      'Grouping divisor counts, divisor sums, and power sums into one family $\\sigma_k(n) = \\sum_{d \\mid n} d^k$ unifies their properties: $k = 0$ gives $\\tau(n)$, $k = 1$ gives $\\sigma(n)$, and $\\sigma_{-1}(n) = \\sigma(n)/n$ measures the relative size of the divisor sum.',
    toyExample: {
      title: 'Computing τ(12), σ(12), and σ₋₁(12)',
      setup: 'List all divisors of $12$: $\\{1, 2, 3, 4, 6, 12\\}$ and sum their powers:',
      math: [
        '\\tau(12) = \\sigma_0(12) = 6, \\qquad \\sigma(12) = 1 + 2 + 3 + 4 + 6 + 12 = 28',
        '\\sigma_{-1}(12) = \\sum_{d \\mid 12} \\frac{1}{d} = \\frac{\\sigma(12)}{12} = \\frac{28}{12} = \\frac{7}{3}',
      ],
      result: 'Since $\\sigma(12) = 28 > 24 = 2 \\cdot 12$, $12$ is the smallest abundant number.',
    },
    quickCheck: {
      question: 'What is the value of $\\sum_{d \\mid 10} \\frac{1}{d}$?',
      options: ['$\\frac{9}{5}$', '$\\frac{7}{5}$', '$\\frac{4}{10}$'],
      answerIndex: 0,
      explanation: 'Since $\\sum_{d \\mid n} 1/d = \\sigma(n)/n$ and $\\sigma(10) = 1 + 2 + 5 + 10 = 18$, the sum equals $18/10 = 9/5$.',
    },
  },
  '6/def-6.4': {
    whyItWorks:
      'Comparing the sum of proper divisors $s(n) = \\sigma(n) - n$ against $n$ itself measures whether a number’s factors fall short of, match, or overshoot its own size.\n\nPowers of $2$ sit almost on that balance point because $\\sigma(2^{k-1}) = 2^k - 1$, tying even perfect numbers directly to primes of the form $2^k - 1$ and motivating the sister family $2^{2^n} + 1$.',
    toyExample: {
      title: 'Classifying n = 6, 10, 12 and Checking M₅, F₅',
      setup: 'Compare $\\sigma(n)$ against $2n$ and check the primality of $M_5$ and $F_5$:',
      math: [
        '\\sigma(6) = 12 = 2(6)\\;(\\text{perfect}), \\quad \\sigma(10) = 18 < 20\\;(\\text{deficient}), \\quad \\sigma(12) = 28 > 24\\;(\\text{abundant})',
        'M_5 = 2^5 - 1 = 31\\;(\\text{prime}), \\qquad F_5 = 2^{32} + 1 = 641 \\cdot 6700417\\;(\\text{composite})',
      ],
      result: 'Euler disproved Fermat’s conjecture that every $F_n$ is prime by finding the factor $641 \\mid F_5$.',
    },
    quickCheck: {
      question: 'Which number is the smallest abundant positive integer?',
      options: ['$6$', '$10$', '$12$'],
      answerIndex: 2,
      explanation: '$6$ is perfect ($\\sigma(6) = 12$), every prime power and $10$ are deficient, and $12$ has $\\sigma(12) = 28 > 24$.',
    },
  },
  '6/lem-6.6': {
    whyItWorks:
      'Writing $2^{ab} - 1 = (2^a)^b - 1$ shows that $2^a - 1$ divides $2^{ab} - 1$, and running the Euclidean algorithm on the exponents directly mirrors divisibility among the values, giving $\\gcd(2^a - 1, 2^b - 1) = 2^{\\gcd(a, b)} - 1$.',
    toyExample: {
      title: 'Computing gcd(M₁₂, M₁₈) Without Expanding',
      setup: 'Apply Lemma 6.6(2), $\\gcd(M_a, M_b) = M_{\\gcd(a, b)}$:',
      math: ['\\gcd(2^{12} - 1,\\; 2^{18} - 1) = 2^{\\gcd(12, 18)} - 1 = 2^6 - 1 = 63'],
      result: 'For prime $p = 11$, every prime divisor $q \\mid 2^{11} - 1 = 2047$ satisfies $q \\equiv 1 \\pmod{22}$, matching $23 = 22 + 1$ and $89 = 4(22) + 1$.',
    },
    quickCheck: {
      question: 'Every prime divisor $q$ of $M_7 = 2^7 - 1$ must satisfy $q \\equiv 1 \\pmod{14}$ because:',
      options: [
        '$\\operatorname{ord}_q(2) = 7$ forces $7 \\mid (q - 1)$, and $q$ is odd so $14 \\mid (q - 1)$',
        '$2^7 - 1$ is divisible by $14$',
        '$q$ must equal $7$',
      ],
      answerIndex: 0,
      explanation: 'Since $2^7 \\equiv 1 \\pmod{q}$ and $2 \\not\\equiv 1 \\pmod{q}$ (as $q \\ge 3$ is odd), Fermat’s Little Theorem and Bézout’s Identity (or Lemma 6.6(2)) force $7 \\mid (q - 1)$, matching $\\operatorname{ord}_q(2) = 7$; since $q$ is odd, $14 \\mid (q - 1)$.',
    },
  },
  '6/thm-6.7': {
    whyItWorks:
      'Successively applying the difference-of-squares identity doubles the exponent of $2$ at every stage, collapsing the product of all earlier Fermat terms into $F_n - 2$.\n\nBecause two odd numbers differing by a multiple of $F_m$ cannot share an odd prime factor with $2$, each new Fermat number must introduce fresh prime divisors, giving Pólya’s short proof that primes are infinite.',
    toyExample: {
      title: 'Telescoping F₀ · F₁ · F₂ = F₃ − 2',
      setup: 'Multiply the first three Fermat numbers $3 \\cdot 5 \\cdot 17$:',
      math: ['F_0 F_1 F_2 = 3 \\cdot 5 \\cdot 17 = 255 = 257 - 2 = F_3 - 2'],
      result: 'Because $F_3 - F_0 F_1 F_2 = 2$, no odd prime can divide both $F_3$ and an earlier $F_k$.',
    },
    quickCheck: {
      question: 'Why does Goldbach’s identity $\\prod_{k=0}^{n-1} F_k = F_n - 2$ prove $\\gcd(F_m, F_n) = 1$ for $m < n$?',
      options: [
        'Any common divisor divides both $F_m$ and $F_n$, hence divides $2$, yet every $F_k$ is odd',
        'Fermat numbers are always prime',
        '$F_n - F_m$ is always $1$',
      ],
      answerIndex: 0,
      explanation: 'A common prime $p \\mid F_m$ divides $\\prod_{k=0}^{n-1} F_k = F_n - 2$, so $p \\mid F_n$ forces $p \\mid 2$, contradicting that every $F_k = 2^{2^k} + 1$ is odd.',
    },
  },
  '6/def-6.8': {
    whyItWorks:
      'Prime factorization splits any integer $n = \\prod p_i^{e_i}$ into pairwise coprime prime powers. A multiplicative function respects that decomposition, reducing identities over all positive integers to single prime powers $p^e$.',
    toyExample: {
      title: 'Multiplicative vs. Completely Multiplicative Check',
      setup: 'Compare $\\varphi$ (multiplicative only) with $\\operatorname{id}_2(n) = n^2$ (completely multiplicative):',
      math: [
        '\\varphi(4) = 2 \\neq 1 \\cdot 1 = \\varphi(2)\\varphi(2), \\qquad \\varphi(12) = \\varphi(4)\\varphi(3) = 2 \\cdot 2 = 4',
        '\\operatorname{id}_2(2 \\cdot 2) = 16 = \\operatorname{id}_2(2)\\operatorname{id}_2(2)',
      ],
      result: 'Standard functions such as $\\tau, \\sigma, \\varphi, \\mu$ are multiplicative only on coprime pairs, whereas $n^k$ and the Legendre symbol $\\left(\\frac{\\cdot}{p}\\right)$ (for a fixed odd prime $p$) are completely multiplicative.',
    },
    quickCheck: {
      question: 'If $f$ is non-zero and multiplicative, what must $f(1)$ equal?',
      options: ['$0$', '$1$', 'Any constant'],
      answerIndex: 1,
      explanation: 'Choose $n$ with $f(n) \\neq 0$. Since $\\gcd(n, 1) = 1$, $f(n) = f(n \\cdot 1) = f(n)f(1)$, and canceling $f(n)$ forces $f(1) = 1$.',
    },
  },
  '6/thm-6.10': {
    whyItWorks:
      'Every integer $k \\in \\{1, \\dots, n\\}$ has a unique overlap $g = \\gcd(k, n)$ dividing $n$, and dividing out $g$ maps that class bijectively onto the $\\varphi(n/g)$ units modulo $d = n/g$.\n\nCounting those disjoint fibers across all divisors $d \\mid n$ recovers all $n$ elements without overlap, expressing $\\varphi * \\mathbf{1} = \\operatorname{id}$ combinatorially.',
    toyExample: {
      title: 'Grouping All 12 Fractions k/12 by Reduced Denominator',
      setup: 'Reduce $1/12, 2/12, \\dots, 12/12$ to lowest terms and group by denominator $d \\mid 12$:',
      math: [
        'd=1:\\; \\tfrac{1}{1}\\;(1),\\; d=2:\\; \\tfrac{1}{2}\\;(1),\\; d=3:\\; \\tfrac{1}{3},\\tfrac{2}{3}\\;(2),\\; d=4:\\; \\tfrac{1}{4},\\tfrac{3}{4}\\;(2),\\; d=6:\\; \\tfrac{1}{6},\\tfrac{5}{6}\\;(2),\\; d=12:\\; \\tfrac{1}{12},\\tfrac{5}{12},\\tfrac{7}{12},\\tfrac{11}{12}\\;(4)',
        '1 + 1 + 2 + 2 + 2 + 4 = 12',
      ],
      result: 'Every fraction appears in exactly one denominator group, giving $\\sum_{d \\mid 12} \\varphi(d) = 12$.',
    },
    quickCheck: {
      question: 'In the reduced-fraction partition of $\\{1/20, 2/20, \\dots, 20/20\\}$, how many fractions have reduced denominator $5$?',
      options: ['$\\varphi(4) = 2$', '$\\varphi(5) = 4$', '$5$'],
      answerIndex: 1,
      explanation: 'The reduced fractions with denominator $5$ are $\\frac{1}{5}, \\frac{2}{5}, \\frac{3}{5}, \\frac{4}{5}$, giving $\\varphi(5) = 4$ fractions (from $4/20, 8/20, 12/20, 16/20$).',
    },
  },
  '6/def-6.11': {
    whyItWorks:
      'Dirichlet convolution $(f * g)(n) = \\sum_{d \\mid n} f(d)g(n/d)$ matches coefficient multiplication of formal Dirichlet series $\\sum f(n)n^{-s} \\cdot \\sum g(n)n^{-s}$, turning divisor-sum identities into ring arithmetic.',
    toyExample: {
      title: 'Computing (id * 1)(6) Directly from Divisors',
      setup: 'Evaluate $\\sum_{d \\mid 6} \\operatorname{id}(d)\\,\\mathbf{1}(6/d) = \\sum_{d \\mid 6} d$:',
      math: ['(\\operatorname{id} * \\mathbf{1})(6) = 1 + 2 + 3 + 6 = 12 = \\sigma(6)'],
      result: 'Convolving any function $f$ with $\\mathbf{1}$ produces its divisor summatory function $F(n) = \\sum_{d \\mid n} f(d)$.',
    },
    quickCheck: {
      question: 'Which arithmetic function serves as the multiplicative identity $\\varepsilon$ under Dirichlet convolution $*$, so that $f * \\varepsilon = f$?',
      options: ['The constant function $\\mathbf{1}(n) = 1$', '$\\varepsilon(1) = 1$ and $\\varepsilon(n) = 0$ for $n > 1$', '$\\operatorname{id}(n) = n$'],
      answerIndex: 1,
      explanation: 'In $(f * \\varepsilon)(n) = \\sum_{d \\mid n} f(d)\\varepsilon(n/d)$, only the $d = n$ term survives when $\\varepsilon(1) = 1$ and $\\varepsilon(k) = 0$ for $k > 1$.',
    },
  },
  '6/thm-6.12': {
    whyItWorks:
      'Swapping $d$ with $n/d$ gives commutativity, grouping triple factorizations $abc = n$ gives associativity, and the condition $(f * f^{-1})(n) = 0$ for $n > 1$ uniquely determines $f^{-1}(n) = -\\frac{1}{f(1)} \\sum_{d \\mid n, d < n} f(n/d)f^{-1}(d)$ whenever $f(1) \\neq 0$.',
    toyExample: {
      title: 'Computing the Dirichlet Inverse of id(n) = n on n = 1, 2, 6',
      setup: 'Use $\\operatorname{id}^{-1}(1) = 1$ and the recursive inverse formula:',
      math: [
        'n = p:\\; \\operatorname{id}(p)\\operatorname{id}^{-1}(1) + \\operatorname{id}(1)\\operatorname{id}^{-1}(p) = 0 \\implies \\operatorname{id}^{-1}(p) = -p',
        '\\text{Since } \\operatorname{id} \\text{ is completely multiplicative, } \\operatorname{id}^{-1}(n) = \\mu(n)\\,n',
      ],
      result: 'Checking at $n = 6$: $(\\operatorname{id} * (\\mu\\cdot\\operatorname{id}))(6) = 1(6) + 2(-3) + 3(-2) + 6(1) = 0 = \\varepsilon(6)$.',
    },
    quickCheck: {
      question: 'When does an arithmetic function $f$ possess a Dirichlet inverse $f^{-1}$ satisfying $f * f^{-1} = \\varepsilon$?',
      options: [
        'Always, for every arithmetic function',
        'If and only if $f(1) \\neq 0$',
        'Only if $f$ is multiplicative',
      ],
      answerIndex: 1,
      explanation: 'At $n = 1$, $(f * f^{-1})(1) = f(1)f^{-1}(1) = 1$ requires $f(1) \\neq 0$, and strong induction then uniquely defines $f^{-1}(n)$ for all $n \\ge 2$.',
    },
  },
  '6/def-6.13': {
    whyItWorks:
      'To invert a divisor sum $F = f * \\mathbf{1}$ without losing track of overlapping prime multiples, we need weights that cancel every nonempty subset of prime divisors to $0$.\n\nAssigning $-1$ to each single prime and annihilating prime squares builds the exact Dirichlet inverse $\\mu = \\mathbf{1}^{-1}$ via $(1 - 1)^r = 0$.',
    toyExample: {
      title: 'Evaluating μ(n) on Squarefree and Non-Squarefree Inputs',
      setup: 'Count distinct primes only when every prime exponent equals $1$:',
      math: [
        '\\mu(1) = +1, \\quad \\mu(6) = \\mu(2 \\cdot 3) = (-1)^2 = +1, \\quad \\mu(30) = \\mu(2 \\cdot 3 \\cdot 5) = (-1)^3 = -1',
        '\\mu(12) = \\mu(2^2 \\cdot 3) = 0 \\quad (\\text{since } 2^2 \\mid 12)',
      ],
      result: 'Only squarefree integers carry non-zero Möbius values $\\pm 1$.',
    },
    quickCheck: {
      question: 'What is $\\mu(210)$? ($210 = 2 \\cdot 3 \\cdot 5 \\cdot 7$.)',
      options: ['$+1$', '$-1$', '$0$'],
      answerIndex: 0,
      explanation: '$210$ is a squarefree product of $r = 4$ distinct primes, so $\\mu(210) = (-1)^4 = +1$.',
    },
  },
  '6/lem-6.14': {
    whyItWorks:
      'Non-zero terms $\\mu(d)$ come exclusively from subsets of the $r = \\omega(n)$ distinct prime divisors of $n$, reducing $\\sum_{d \\mid n} \\mu(d)$ to the binomial expansion $\\sum_{j=0}^r \\binom{r}{j}(-1)^j = (1 - 1)^r = 0$ whenever $r \\ge 1$.',
    toyExample: {
      title: 'Binomial Cancellation on n = 36 = 2² · 3²',
      setup: 'Drop divisors divisible by $2^2$ or $3^2$, keeping only subsets of $\\{2, 3\\}$:',
      math: ['\\sum_{d \\mid 36} \\mu(d) = \\mu(1) + \\mu(2) + \\mu(3) + \\mu(6) = 1 - 1 - 1 + 1 = (1 - 1)^2 = 0'],
      result: 'All $9$ divisors collapse to the $4$ squarefree divisors $\\{1, 2, 3, 6\\}$, whose weights sum to $0$.',
    },
    quickCheck: {
      question: 'What is $\\sum_{d \\mid n} \\mu(d)$ when $n = 2^5 \\cdot 3^4 \\cdot 7^2$?',
      options: ['$1$', '$-1$', '$0$'],
      answerIndex: 2,
      explanation: 'For every integer $n > 1$, $\\sum_{d \\mid n} \\mu(d) = \\varepsilon(n) = 0$; here it reduces to $(1 - 1)^3 = 0$.',
    },
  },
  '6/thm-6.16': {
    whyItWorks:
      'Expressing standard functions in the Dirichlet ring gives $\\tau = \\mathbf{1} * \\mathbf{1}$, $\\sigma_k = \\operatorname{id}_k * \\mathbf{1}$, and $\\varphi * \\mathbf{1} = \\operatorname{id}$.\n\nBecause $\\mu = \\mathbf{1}^{-1}$, convolving with $\\mu$ inverts divisor sums and combines identities directly, as in $\\varphi * \\tau = (\\operatorname{id} * \\mu) * (\\mathbf{1} * \\mathbf{1}) = \\operatorname{id} * \\mathbf{1} = \\sigma$.',
    toyExample: {
      title: 'Checking (φ * τ)(6) = σ(6) and φ(10) = ∑ μ(d)(10/d)',
      setup: 'Verify both ring identities directly on small integers:',
      math: [
        '(\\varphi * \\tau)(6) = \\varphi(1)\\tau(6) + \\varphi(2)\\tau(3) + \\varphi(3)\\tau(2) + \\varphi(6)\\tau(1) = 4 + 2 + 4 + 2 = 12 = \\sigma(6)',
        '\\varphi(10) = \\mu(1)\\cdot 10 + \\mu(2)\\cdot 5 + \\mu(5)\\cdot 2 + \\mu(10)\\cdot 1 = 10 - 5 - 2 + 1 = 4',
      ],
      result: 'Associativity of Dirichlet convolution proves $\\varphi * \\tau = \\sigma$ in one line without expanding prime factorizations.',
    },
    quickCheck: {
      question: 'Using associativity on $\\varphi = \\operatorname{id} * \\mu$ and $\\tau = \\mathbf{1} * \\mathbf{1}$, what does $(\\varphi * \\tau)(n)$ equal?',
      options: ['$n\\,\\tau(n)$', '$\\sigma(n)$', '$\\varphi(n)^2$'],
      answerIndex: 1,
      explanation: '$\\varphi * \\tau = (\\operatorname{id} * \\mu) * (\\mathbf{1} * \\mathbf{1}) = \\operatorname{id} * (\\mu * \\mathbf{1}) * \\mathbf{1} = \\operatorname{id} * \\mathbf{1} = \\sigma$.',
    },
  },
  '6/thm-6.19': {
    toyExample: {
      title: 'Why n = 3³ · 5² and n = 5³ · 3² Cannot Be Odd Perfect',
      setup: 'Check $v_2(\\sigma(p^\\alpha))$ modulo $4$ on candidate odd prime powers:',
      math: [
        'p = 3 \\equiv 3 \\pmod{4}:\\; \\sigma(3^3) = (1 + 3)(1 + 9) = 40 \\equiv 0 \\pmod{4} \\implies v_2(\\sigma(n)) \\ge 2 > 1',
        'p = 5,\\; \\alpha = 3 \\equiv 3 \\pmod{4}:\\; \\sigma(5^3) = 1 + 5 + 25 + 125 = 156 = 4 \\cdot 39 \\implies v_2(\\sigma(n)) \\ge 2 > 1',
      ],
      result: 'Both $p \\equiv 3 \\pmod{4}$ and $\\alpha \\equiv 3 \\pmod{4}$ force $4 \\mid \\sigma(n)$, leaving only $p \\equiv \\alpha \\equiv 1 \\pmod{4}$.',
    },
    quickCheck: {
      question: 'In Euler’s Odd Perfect Number form $n = p^\\alpha m^2$ ($p \\nmid m$), why is $p \\equiv 3 \\pmod{4}$ impossible?',
      options: [
        'For odd $\\alpha$, $(1 + p) \\mid \\sigma(p^\\alpha)$, so $p \\equiv 3 \\pmod{4}$ forces $4 \\mid \\sigma(n)$, contradicting $v_2(2n) = 1$',
        'Primes $p \\equiv 3 \\pmod{4}$ are never odd',
        '$\\sigma(p^\\alpha)$ would be odd when $p \\equiv 3 \\pmod{4}$',
      ],
      answerIndex: 0,
      explanation: 'For odd $\\alpha$, pairing consecutive terms factors $\\sigma(p^\\alpha) = (1 + p)(1 + p^2 + \\dots + p^{\\alpha - 1})$. If $p \\equiv 3 \\pmod{4}$, then $4 \\mid (1 + p) \\mid \\sigma(n) = 2n$, which is impossible for odd $n$.',
    },
  },
  '6/thm-6.20': {
    toyExample: {
      title: 'Running Pepin’s Test on F₂ = 17 and Euler’s 641 | F₅ Check',
      setup: 'For $F_2 = 2^4 + 1 = 17$, compute $3^{(17 - 1)/2} = 3^8 \\bmod 17$ by three squarings:',
      math: [
        '3^1 = 3 \\xrightarrow{\\text{sq}} 3^2 = 9 \\xrightarrow{\\text{sq}} 3^4 = 81 \\equiv -4 \\xrightarrow{\\text{sq}} 3^8 \\equiv 16 \\equiv -1 \\pmod{17} \\implies F_2 \\text{ is prime}',
        'F_5:\\; 641 = 5 \\cdot 2^7 + 1 \\implies 5 \\cdot 2^7 \\equiv -1 \\implies 5^4 \\cdot 2^{28} \\equiv 1; \\quad 641 = 5^4 + 2^4 \\implies 5^4 \\equiv -2^4 \\implies -2^{32} \\equiv 1 \\pmod{641}',
      ],
      result: 'Three squarings certify $F_2 = 17$ prime by Pepin’s test, while rewriting $641 = 5 \\cdot 2^7 + 1 = 5^4 + 2^4$ verifies $641 \\mid F_5$ directly.',
    },
    quickCheck: {
      question: 'Why does Pepin’s test $3^{(F_n - 1)/2} \\equiv -1 \\pmod{F_n}$ require $n \\ge 1$ (excluding $F_0 = 3$)?',
      options: [
        '$F_0 = 3$ is divisible by the test base $3$, giving $3^1 \\equiv 0 \\not\\equiv -1 \\pmod{3}$',
        '$F_0 = 3$ is composite',
        '$(F_0 - 1)/2$ is not an integer',
      ],
      answerIndex: 0,
      explanation: 'At $n = 0$, $F_0 = 3$ is prime yet $\\gcd(3, F_0) = 3$, so $3^{(3-1)/2} \\equiv 0 \\pmod{3}$. For $n \\ge 1$, $F_n \\equiv 2 \\pmod{3}$ and $F_n \\equiv 1 \\pmod{4}$, giving $\\left(\\frac{3}{F_n}\\right) = -1$ whenever $F_n$ is prime.',
    },
  },
  '6/we-6.17': {
    toyExample: {
      title: 'Checking ∑ τ(d)³ = (∑ τ(d))² at n = 6',
      setup: 'List the divisors $d \\mid 6$ and their divisor counts $\\tau(d)$:',
      math: [
        'd \\in \\{1, 2, 3, 6\\} \\implies \\tau(d) = (1, 2, 2, 4)',
        '\\sum_{d \\mid 6} \\tau(d)^3 = 1^3 + 2^3 + 2^3 + 4^3 = 81 = (1 + 2 + 2 + 4)^2',
      ],
      result: 'Both sides multiply across coprime factors ($n = 2 \\cdot 3$: $9 \\cdot 9 = 81$), so verifying Nicomachus’s cube-sum identity on a single prime power $p^k$ proves it for all $n$.',
    },
    quickCheck: {
      question: 'When proving $F(n) = G(n)$ by prime-power reduction, why is checking $F(p^k) = G(p^k)$ insufficient by itself?',
      options: [
        'You must first prove that both $F$ and $G$ are multiplicative functions so prime-power equality extends to all composite $n$',
        'Because $n = 1$ is not a prime power and must be ignored',
        'Because Nicomachus’s identity fails when $k$ is odd',
      ],
      answerIndex: 0,
      explanation: 'Two non-multiplicative functions can easily agree on all prime powers $p^k$ while disagreeing at $n = 6$; proving multiplicativity via Theorem 6.9 is what justifies $p^k$-reduction.',
    },
  },
  '6/we-6.18': {
    toyExample: {
      title: 'Square Detector ∑ λ(d) and ∑ 2^ω(d) = τ(n²) at n = 4 vs. n = 6',
      setup: 'Evaluate both sums on a square ($n = 4 = 2^2$) and a non-square ($n = 6 = 2 \\cdot 3$):',
      math: [
        'n = 4:\\; \\lambda(1) + \\lambda(2) + \\lambda(4) = 1 - 1 + 1 = 1 \\;(\\text{square})',
        'n = 6:\\; \\sum_{d\\mid 6} \\lambda(d) = 1 - 1 - 1 + 1 = 0, \\qquad \\sum_{d\\mid 6} 2^{\\omega(d)} = 1 + 2 + 2 + 4 = 9 = \\tau(36)',
      ],
      result: 'On $p^k$, $\\sum_{i=0}^k (-1)^i$ equals $1$ for even $k$ and $0$ for odd $k$, while $2^{\\omega(1)} = 1$ plus $k$ copies of $2$ gives $2k + 1 = \\tau(p^{2k})$.',
    },
    quickCheck: {
      question: 'What is the value of $\\sum_{d \\mid 12} 2^{\\omega(d)}$?',
      options: ['$12$', '$15$', '$6$'],
      answerIndex: 1,
      explanation: 'By part (b), $\\sum_{d \\mid 12} 2^{\\omega(d)} = \\tau(12^2) = \\tau(2^4 \\cdot 3^2) = (4 + 1)(2 + 1) = 15$.',
    },
  },
  '6/we-6.19': {
    toyExample: {
      title: 'Checking Multiplicative Perfection on n = 6, 8, 12',
      setup: 'Use $\\prod_{d \\mid n} d = n^{\\tau(n)/2}$ to test three small integers:',
      math: [
        'n = 6:\\; 1\\cdot 2\\cdot 3\\cdot 6 = 36 = 6^2 \\;(\\tau = 4,\\; \\checkmark), \\qquad n = 8:\\; 1\\cdot 2\\cdot 4\\cdot 8 = 64 = 8^2 \\;(\\tau = 4,\\; \\checkmark)',
        'n = 12:\\; \\tau(12) = 6 \\implies \\prod_{d \\mid 12} d = 12^3 = 1728 \\neq 12^2 \\;(\\times)',
      ],
      result: 'Apart from $n = 1$, multiplicatively perfect numbers are precisely the numbers with $\\tau(n) = 4$, namely $p^3$ and $pq$ ($p \\neq q$).',
    },
    quickCheck: {
      question: 'Which positive integer is multiplicatively perfect yet does not satisfy $\\tau(n) = 4$?',
      options: ['$n = 4$', '$n = 1$', '$n = 16$'],
      answerIndex: 1,
      explanation: 'At $n = 1$, we have $\\prod_{d \\mid 1} d = 1 = 1^2$ even though $\\tau(1) = 1 \\neq 4$, because $1^{1/2} = 1^2$ holds even when the exponents differ.',
    },
  },
  '6/we-6.20': {
    toyExample: {
      title: 'Verifying Both Convolution Identities at n = 6',
      setup: 'Check parts (a) and (b) explicitly across $d \\in \\{1, 2, 3, 6\\}$:',
      math: [
        '\\text{(a) } \\frac{1}{\\varphi(1)} + \\frac{1}{\\varphi(2)} + \\frac{1}{\\varphi(3)} + \\frac{1}{\\varphi(6)} = 1 + 1 + \\frac{1}{2} + \\frac{1}{2} = 3 = \\frac{6}{\\varphi(6)}',
        '\\text{(b) } \\sum_{d\\mid 6} \\sigma(d) = 1 + 3 + 4 + 12 = 20 = 6(1) + 3(2) + 2(2) + 1(4) = \\sum_{d\\mid 6} \\frac{6}{d}\\tau(d)',
      ],
      result: 'Part (b) is simply associativity of Dirichlet convolution: $(\\operatorname{id} * \\mathbf{1}) * \\mathbf{1} = \\operatorname{id} * (\\mathbf{1} * \\mathbf{1}) = \\operatorname{id} * \\tau$.',
    },
    quickCheck: {
      question: 'Using Dirichlet convolution associativity, what single classical arithmetic function equals $\\sum_{d \\mid n} \\varphi(d)\\,\\tau(n/d)$?',
      options: ['$\\sigma(n)$', '$n\\,\\tau(n)$', '$\\mu(n)$'],
      answerIndex: 0,
      explanation: 'In convolution notation, $\\varphi * \\tau = \\varphi * (\\mathbf{1} * \\mathbf{1}) = (\\varphi * \\mathbf{1}) * \\mathbf{1} = \\operatorname{id} * \\mathbf{1} = \\sigma$.',
    },
  },
  '6/we-6.21': {
    toyExample: {
      title: 'Explicit Divisor Count for n = 12 = 2² · 3¹',
      setup: 'List all divisors of $n^2 = 144$ strictly below $12$: $\\{1, 2, 3, 4, 6, 8, 9\\}$ ($7$ divisors):',
      math: [
        '\\frac{\\tau(12^2) - 1}{2} - (\\tau(12) - 1) = \\frac{15 - 1}{2} - (6 - 1) = 7 - 5 = 2 = 2 \\cdot 1',
        '\\text{Survivors below } 12 \\text{ not dividing } 12:\\; \\{8, 9\\}',
      ],
      result: 'For any $n = p^a q^b$, the general formula collapses cleanly to $ab$, giving $31 \\times 19 = 589$ for $2^{31} \\cdot 3^{19}$.',
    },
    quickCheck: {
      question: 'For $n = p^a$ (a single prime power), how many positive divisors of $n^2 = p^{2a}$ are strictly less than $n$ yet do not divide $n$?',
      options: ['$a$', '$0$', '$a - 1$'],
      answerIndex: 1,
      explanation: 'Every divisor of $p^{2a}$ is $p^j$, and $p^j < p^a$ implies $j < a$, which automatically divides $p^a$, leaving $0$ survivors.',
    },
  },
  '6/we-6.22': {
    toyExample: {
      title: 'Swapping Divisor Sums Explicitly at n = 4',
      setup: 'Compare summing $\\sigma(k)$ row-by-row versus counting multiples of each divisor $d$ column-by-column:',
      math: [
        '\\sum_{k=1}^4 \\sigma(k) = 1 + 3 + 4 + 7 = 15 = 1\\lfloor 4/1 \\rfloor + 2\\lfloor 4/2 \\rfloor + 3\\lfloor 4/3 \\rfloor + 4\\lfloor 4/4 \\rfloor',
        '\\sum_{k=1}^4 \\frac{\\sigma(k)}{k} = 1 + \\frac{3}{2} + \\frac{4}{3} + \\frac{7}{4} = \\frac{67}{12} \\approx 5.58 < 2(4) - 1 = 7',
      ],
      result: 'Dropping the floor in $d\\lfloor n/d \\rfloor \\le d(n/d) = n$ immediately caps $\\sum_{k=1}^n \\sigma(k) \\le n^2$.',
    },
    quickCheck: {
      question: 'In part (b), after rewriting $\\sum_{k=1}^n \\frac{\\sigma(k)}{k} = \\sum_{d=1}^n \\frac{1}{d}\\lfloor n/d \\rfloor \\le n \\sum_{d=1}^n \\frac{1}{d^2}$, which telescoping upper bound finishes the proof?',
      options: [
        '$\\frac{1}{d^2} \\le \\frac{1}{d(d - 1)} = \\frac{1}{d - 1} - \\frac{1}{d}$ for $d \\ge 2$, summing to $2 - \\frac{1}{n}$',
        '$\\frac{1}{d^2} \\le \\frac{1}{d}$ for $d \\ge 2$',
        '$\\sum_{d=1}^n \\frac{1}{d^2} = \\frac{n + 1}{2n}$',
      ],
      answerIndex: 0,
      explanation: 'Keeping $d = 1$ as $1$ and bounding $1/d^2 < 1/(d(d - 1)) = 1/(d - 1) - 1/d$ for $d \\ge 2$ telescopes directly to $1 + (1 - 1/n) = 2 - 1/n$.',
    },
  },
  '6/we-6.23': {
    toyExample: {
      title: 'Why Two Odd Primes Can Never Reach Abundancy Ratio 2',
      setup: 'Even using the two smallest odd primes $3$ and $5$, bound $\\sigma(3^a 5^b)/(3^a 5^b)$ strictly from above:',
      math: [
        '\\frac{\\sigma(3^a 5^b)}{3^a 5^b} = \\frac{3^{a+1} - 1}{2 \\cdot 3^a} \\cdot \\frac{5^{b+1} - 1}{4 \\cdot 5^b} < \\frac{3}{2} \\cdot \\frac{5}{4} = \\frac{15}{8} < 2',
      ],
      result: 'No odd integer with $\\omega(n) \\le 2$ can even be abundant, let alone perfect, forcing every odd perfect number to have $\\omega(n) \\ge 3$.',
    },
    quickCheck: {
      question: 'In Euler’s odd perfect form $n = p^a m^2$, why must every prime divisor $q \\neq p$ of $n$ appear to an even exponent?',
      options: [
        'Because $v_2(\\sigma(n)) = v_2(2n) = 1$ allows only one factor $\\sigma(p^a)$ to be even, and for odd $q$, $\\sigma(q^e)$ is odd if and only if $e$ is even',
        'Because $q^e$ must be a fourth power for every $q \\neq p$',
        'Because $\\sigma(q^e)$ is always divisible by $4$',
      ],
      answerIndex: 0,
      explanation: 'For an odd prime $q$, $\\sigma(q^e) = 1 + q + \\dots + q^e \\equiv e + 1 \\pmod{2}$, so an odd exponent makes $\\sigma(q^e)$ even. Having two odd exponents would force $4 \\mid \\sigma(n)$, contradicting $v_2(2n) = 1$.',
    },
  },
};
