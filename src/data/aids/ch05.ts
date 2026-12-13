import type { LearningAidEntry } from '../learningAids';

export const CH05_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 5: FERMAT, WILSON & EULER
  // =========================================================================
  '5/bridge-5.0': {
    toyExample: {
      title: 'Find the Last Digit of 3²⁰²⁵ via Euler',
      setup: 'Check $\\gcd(3, 10) = 1$, so Euler applies with $\\varphi(10) = 4$:',
      math: ['3^4 = 81 \\equiv 1 \\pmod{10}, \\qquad 2025 = 4(506) + 1 \\implies 3^{2025} \\equiv 3^1 = 3 \\pmod{10}'],
      result: 'Always reduce the exponent modulo $\\varphi(10) = 4$ (NEVER modulo $10$!), giving last digit $3$!',
    },
    quickCheck: {
      question: 'To compute $2^{100} \\bmod 15$, which exponent modulus is guaranteed valid by Euler’s Theorem?',
      options: [
        '$\\bmod 14$ (like Fermat)',
        '$\\bmod \\varphi(15) = 8$ (since $\\gcd(2, 15) = 1$)',
        '$\\bmod 15$',
      ],
      answerIndex: 1,
      explanation: '$15 = 3 \\cdot 5$ is composite and $\\gcd(2, 15) = 1$, so Euler’s Theorem uses $\\varphi(15) = 2 \\cdot 4 = 8$ (and Carmichael sharpens it to $\\lambda(15) = 4$!).',
    },
  },
  '5/bridge-5.1': {
    toyExample: {
      title: 'Explicit Square Root of −1 mod 13 via Wilson',
      setup: 'Since $13 \\equiv 1 \\pmod{4}$, compute $((13 - 1)/2)! = 6! \\bmod 13$:',
      math: ['6! = 720 = 13(55) + 5 \\implies 5^2 = 25 = 2(13) - 1 \\equiv -1 \\pmod{13}'],
      result: 'Wilson’s half-factorial directly hands you $x = 5$ solving $x^2 \\equiv -1 \\pmod{13}$!',
    },
    quickCheck: {
      question: 'What is $10! \\bmod 11$?',
      options: ['$0$', '$1$', '$10$ (i.e. $-1 \\pmod{11}$)'],
      answerIndex: 2,
      explanation: 'Since $11$ is prime, Wilson’s Theorem gives $(11 - 1)! = 10! \\equiv -1 \\equiv 10 \\pmod{11}$.',
    },
  },
  '5/thm-5.1': {
    toyExample: {
      title: 'Compute 5³⁸ mod 11 in Two Seconds',
      setup: 'Since $11$ is prime and $11 \\nmid 5$, Fermat gives $5^{10} \\equiv 1 \\pmod{11}$:',
      math: ['38 = 3(10) + 8 \\implies 5^{38} \\equiv 5^8 \\pmod{11}, \\quad 5^2 \\equiv 3 \\implies 5^8 \\equiv 3^4 = 81 \\equiv 4 \\pmod{11}'],
      result: 'Shrinking $38 \\to 8$ modulo $10$ turns a 27-digit number into $3^4 \\bmod 11 = 4$!',
    },
    quickCheck: {
      question: 'For a prime $p$ and ANY integer $a$ (even if $p \\mid a$), which congruence ALWAYS holds?',
      options: [
        '$a^{p-1} \\equiv 1 \\pmod{p}$',
        '$a^p \\equiv a \\pmod{p}$',
        '$a^p \\equiv 1 \\pmod{p}$',
      ],
      answerIndex: 1,
      explanation: 'When $p \\mid a$, $a^{p-1} \\equiv 0 \\not\\equiv 1$, whereas $a^p \\equiv 0 \\equiv a \\pmod{p}$ holds for ALL integers $a$!',
    },
  },
  '5/thm-5.4': {
    toyExample: {
      title: 'Using Wilson to Compute 14! mod 17 Fast',
      setup: 'Start from $16! \\equiv -1 \\pmod{17}$ and peel off $16 \\equiv -1$ and $15 \\equiv -2$:',
      math: ['14! \\cdot (-2)(-1) \\equiv -1 \\pmod{17} \\implies 2 \\cdot 14! \\equiv -1 \\equiv 16 \\implies 14! \\equiv 8 \\pmod{17}'],
      result: 'Working backwards from $(p - 1)! \\equiv -1$ computes $(p - 3)! \\bmod p$ in two lines!',
    },
    quickCheck: {
      question: 'For which integer $n \\ge 2$ is $(n - 1)! \\equiv -1 \\pmod{n}$?',
      options: [
        'For every odd integer $n$',
        'If and only if $n$ is prime',
        'For every prime power $n = p^k$',
      ],
      answerIndex: 1,
      explanation: 'Wilson’s Theorem is an exact iff characterization of primes: composite $n > 4$ gives $0 \\pmod{n}$, and $n = 4$ gives $3! = 6 \\equiv 2 \\pmod{4}$.',
    },
  },
  '5/thm-5.8': {
    whyItWorks:
      'Counting coprime numbers up to $n$ is pure Inclusion-Exclusion over the distinct prime factors of $n$: removing multiples of $p$ keeps fraction $(1 - 1/p)$ of the integers, and distinct primes act independently by CRT!',
    toyExample: {
      title: 'Compute φ(72) Without Listing 72 Numbers',
      setup: 'Factor $72 = 2^3 \\cdot 3^2$ (distinct primes are only $2$ and $3$):',
      math: ['\\varphi(72) = 72\\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right) = 72 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} = 24'],
      result: 'Only the distinct prime factors matter in the ratio $\\varphi(n)/n = \\prod (1 - 1/p)$!',
    },
    quickCheck: {
      question: 'What is $\\varphi(100)$?',
      options: ['$50$', '$40$', '$80$'],
      answerIndex: 1,
      explanation: '$100 = 2^2 \\cdot 5^2$, so $\\varphi(100) = 100(1 - 1/2)(1 - 1/5) = 100 \\cdot \\frac{1}{2} \\cdot \\frac{4}{5} = 40$.',
    },
  },
  '5/thm-5.9': {
    whyItWorks:
      'Every number $m \\in \\{1, \\dots, n\\}$ has some $\\gcd(m, n) = g \\mid n$. Dividing by $g$ pairs $m$ one-to-one with a number coprime to $n/g$, so summing $\\varphi(d)$ across all divisors $d = n/g$ recounts all $n$ integers!',
    toyExample: {
      title: 'Gauss’s Partition of {1, 2, …, 12}',
      setup: 'Sum $\\varphi(d)$ over every divisor $d \\in \\{1, 2, 3, 4, 6, 12\\}$ of $12$:',
      math: ['\\varphi(1) + \\varphi(2) + \\varphi(3) + \\varphi(4) + \\varphi(6) + \\varphi(12) = 1 + 1 + 2 + 2 + 2 + 4 = 12'],
      result: 'Every fraction $k/12$ reduces uniquely to $a/d$ in lowest terms with $d \\mid 12$, giving exact total $12$!',
    },
    quickCheck: {
      question: 'What is the value of $\\sum_{d \\mid 100} \\varphi(d)$?',
      options: ['$40$', '$100$', '$217$'],
      answerIndex: 1,
      explanation: 'By Gauss’s Totient Identity (Theorem 5.9), $\\sum_{d \\mid n} \\varphi(d) = n$ for EVERY positive integer $n$, so the sum is immediately $100$!',
    },
  },
  '5/thm-5.10': {
    toyExample: {
      title: 'Compute 7⁴² mod 20 via Euler',
      setup: 'Verify $\\gcd(7, 20) = 1$ and compute $\\varphi(20) = 20(1/2)(4/5) = 8$:',
      math: ['42 = 5(8) + 2 \\implies 7^{42} \\equiv 7^2 = 49 \\equiv 9 \\pmod{20}'],
      result: 'Euler shrinks exponent $42$ straight down to $2$ in a single division by $8$!',
    },
    quickCheck: {
      question: 'Why does Euler’s Theorem NOT say $6^{\\varphi(10)} \\equiv 1 \\pmod{10}$?',
      options: [
        'Because $10$ is even',
        'Because $\\gcd(6, 10) = 2 \\neq 1$',
        'Because $\\varphi(10)$ is too small',
      ],
      answerIndex: 1,
      explanation: 'Euler’s Theorem strictly requires $\\gcd(a, n) = 1$. Any positive power of $6$ ends in $6$, never $1$!',
    },
  },
  '5/thm-5.13': {
    whyItWorks:
      'In $\\mathbb{F}_p[X]$, $(1 + X)^p \\equiv 1 + X^p \\pmod{p}$ iterates by Frobenius to $(1 + X)^{p^i} \\equiv 1 + X^{p^i}$. Matching coefficients of $X^m$ across the base-$p$ expansion $(1+X)^n \\equiv \\prod_i (1+X^{p^i})^{n_i}$ multiplies the single-digit binomials $\\binom{n_i}{m_i}$ directly!',
    toyExample: {
      title: 'Compute C(43, 17) mod 5 in Three Tiny Digits',
      setup: 'Write $43 = (133)_5$ and $17 = (032)_5$ in base $5$ (padding $17$ with a leading $0$), then multiply digit binomials:',
      math: ['\\binom{43}{17} \\equiv \\binom{1}{0}\\binom{3}{3}\\binom{3}{2} = 1 \\cdot 1 \\cdot 3 = 3 \\pmod{5}'],
      result: 'Lucas turns an enormous binomial coefficient into three tiny single-digit binomials!',
    },
    quickCheck: {
      question: 'Using Lucas’s Theorem, what is $\\binom{19}{6} \\bmod 3$? (Hint: $19 = (201)_3$, $6 = (020)_3$.)',
      options: ['$0$', '$1$', '$2$'],
      answerIndex: 0,
      explanation: 'At the $3^1$ place, $6$ has digit $2$ while $19$ has digit $0 < 2$, so $\\binom{0}{2} = 0$ kills the whole product mod $3$!',
    },
  },
  '5/thm-5.17': {
    whyItWorks:
      'Instead of multiplying component periods $\\varphi(p_i^{e_i})$, CRT synchronizes all prime-power clocks at their LEAST common multiple $\\lambda(n) = \\operatorname{lcm}(\\lambda(p_i^{e_i}))$, giving the sharpest universal exponent!',
    toyExample: {
      title: 'Carmichael λ(24) vs. Euler φ(24)',
      setup: 'Split $24 = 8 \\cdot 3$: $\\lambda(8) = 2$ (every odd square is $1 \\bmod 8$!) and $\\lambda(3) = 2$:',
      math: ['\\lambda(24) = \\operatorname{lcm}(2, 2) = 2 \\quad \\text{vs.} \\quad \\varphi(24) = 8'],
      result: 'Every integer coprime to $24$ satisfies $a^2 \\equiv 1 \\pmod{24}$, four times sharper than Euler’s $a^8 \\equiv 1$!',
    },
    quickCheck: {
      question: 'What is the smallest positive exponent $m$ such that $a^m \\equiv 1 \\pmod{24}$ for ALL $\\gcd(a, 24) = 1$?',
      options: ['$8$', '$4$', '$2$'],
      answerIndex: 2,
      explanation: 'Since $\\lambda(24) = \\operatorname{lcm}(\\lambda(8), \\lambda(3)) = \\operatorname{lcm}(2, 2) = 2$, EVERY coprime residue squares to $1 \\pmod{24}$!',
    },
  },
  '5/thm-5.18': {
    whyItWorks:
      'Any prime divisor $q$ of $(2P)^2 + 1$ must be odd and force $-1 \\equiv (2P)^2$ to be a quadratic residue mod $q$, so Euler/Fermat forces $(-1)^{(q-1)/2} \\equiv 1 \\pmod{q}$ and hence $q \\equiv 1 \\pmod{4}$. Because every prime in $S$ divides $2P$, $q$ cannot lie in $S$!',
    toyExample: {
      title: 'Generating New 4k + 1 Primes from {5}',
      setup: 'Plug $S = \\{5\\}$ into $N = (2 \\cdot 5)^2 + 1$:',
      math: ['N = 10^2 + 1 = 101 \\equiv 1 \\pmod{4} \\quad (\\text{brand-new prime!})'],
      result: 'Every prime divisor of $(2P)^2 + 1$ satisfies $(2P)^2 \\equiv -1 \\pmod{q}$, forcing $q \\equiv 1 \\pmod{4}$!',
    },
    quickCheck: {
      question: 'Why must every odd prime divisor $q$ of $a^2 + 1$ satisfy $q \\equiv 1 \\pmod{4}$?',
      options: [
        'Because $a^2 + 1$ is always prime',
        'Because $a^2 \\equiv -1 \\pmod{q}$ forces $4 \\mid (q - 1)$ by Fermat’s Little Theorem',
        'Because $a^2 + 1 \\equiv 1 \\pmod{4}$ for all $a$',
      ],
      answerIndex: 1,
      explanation: 'From $a^2 \\equiv -1 \\pmod{q}$, raising to $(q - 1)/2$ gives $(-1)^{(q-1)/2} \\equiv a^{q-1} \\equiv 1 \\pmod{q}$, forcing $(q - 1)/2$ to be even, i.e., $q \\equiv 1 \\pmod{4}$.',
    },
  },
  '5/def-5.2': {
    whyItWorks:
      'Fermat’s test $a^{n-1} \\equiv 1 \\pmod{n}$ rejects almost all composites, yet rare composites pass for one base (pseudoprimes) and even rarer ones pass for EVERY coprime base (Carmichael numbers) because every prime-power piece already collapses cleanly.',
    toyExample: {
      title: '341 Fools Base 2, Yet Fails Base 3',
      setup: 'Test the smallest base-$2$ pseudoprime $341 = 11 \\cdot 31$:',
      math: [
        '2^{10} = 1024 \\equiv 1 \\pmod{341} \\implies 2^{340} \\equiv (2^{10})^{34} \\equiv 1 \\pmod{341}',
        '3^{340} \\equiv 56 \\not\\equiv 1 \\pmod{341} \\quad (\\text{base } 3 \\text{ exposes compositeness!})',
      ],
      result: '$341$ is a base-$2$ pseudoprime, NOT a Carmichael number, whereas $561 = 3 \\cdot 11 \\cdot 17$ passes every coprime base!',
    },
    quickCheck: {
      question: 'Why does testing more coprime bases $a$ fail to catch a Carmichael number like $561$?',
      options: [
        'Because $561$ is prime',
        'Because $a^{560} \\equiv 1 \\pmod{561}$ holds identically for ALL $\\gcd(a, 561) = 1$',
        'Because only $a = 2$ ever detects composites',
      ],
      answerIndex: 1,
      explanation: 'By definition, an absolute pseudoprime (Carmichael number) satisfies $a^{n-1} \\equiv 1 \\pmod{n}$ for every integer $a$ coprime to $n$.',
    },
  },
  '5/thm-5.3': {
    whyItWorks:
      'By CRT, $a^{n-1} \\equiv 1 \\pmod{n}$ for all units $a$ means every prime-power factor $p^e \\parallel n$ must absorb all $(p^e)^\\times$ cycles into $n - 1$. A square $p^2 \\mid n$ fails on $a = 1 + p$ (which has order $p$ mod $p^2$ while $p \\nmid n - 1$), leaving only square-free $n$ where $(p - 1) \\mid (n - 1)$ at each prime factor.',
    toyExample: {
      title: 'Korselt Certifies 561 = 3 · 11 · 17 Instantly',
      setup: 'Check the two Korselt tests on $n = 561$ ($n - 1 = 560$):',
      math: [
        '\\text{Square-free: } 3 \\cdot 11 \\cdot 17 \\text{ has all exponents } 1.',
        '(3-1) = 2 \\mid 560,\\quad (11-1) = 10 \\mid 560,\\quad (17-1) = 16 \\mid 560',
      ],
      result: 'Zero exponential arithmetic needed: $561$ passes Korselt’s filter in two seconds, whereas $15 = 3 \\cdot 5$ fails since $4 \\nmid 14$!',
    },
    quickCheck: {
      question: 'Which composite passes both Korselt conditions and is therefore a Carmichael number?',
      options: ['$1105 = 5 \\cdot 13 \\cdot 17$', '$495 = 3^2 \\cdot 5 \\cdot 11$', '$105 = 3 \\cdot 5 \\cdot 7$'],
      answerIndex: 0,
      explanation: '$1105 = 5 \\cdot 13 \\cdot 17$ is square-free and $4, 12, 16$ all divide $1104$. Meanwhile $495$ has $3^2$, and in $105$, $6 \\nmid 104$.',
    },
  },
  '5/thm-5.5': {
    whyItWorks:
      'Over $\\mathbb{F}_p$, $-1$ has a square root iff it lies in the cyclic subgroup of squares, which happens iff $(-1)^{(p-1)/2} \\equiv 1 \\pmod{p}$, i.e., $p \\equiv 1 \\pmod{4}$. Pairing $x$ with $-x$ splits $(p - 1)!$ into $(-1)^{(p-1)/2} \\bigl(((p-1)/2)!\\bigr)^2$, directly matching Wilson’s $-1$!',
    toyExample: {
      title: 'Constructing a Square Root of -1 Modulo 13',
      setup: 'Since $13 \\equiv 1 \\pmod{4}$, compute $\\left(\\frac{13 - 1}{2}\\right)! = 6!$ modulo $13$:',
      math: [
        '6! = 720 = 55 \\cdot 13 + 5 \\equiv 5 \\pmod{13}',
        '5^2 = 25 = 2 \\cdot 13 - 1 \\equiv -1 \\pmod{13}',
      ],
      result: 'Both $5$ and $-5 \\equiv 8 \\pmod{13}$ square to $-1$, whereas for $p = 11 \\equiv 3 \\pmod{4}$, $(5!)^2 \\equiv 1 \\not\\equiv -1 \\pmod{11}$!',
    },
    quickCheck: {
      question: 'For which prime $p$ does $x^2 \\equiv -1 \\pmod{p}$ have NO solution?',
      options: ['$p = 17$', '$p = 29$', '$p = 23$'],
      answerIndex: 2,
      explanation: '$17 \\equiv 1 \\pmod{4}$ and $29 \\equiv 1 \\pmod{4}$ have solutions, while $23 \\equiv 3 \\pmod{4}$ fails Fermat’s test $(-1)^{11} = -1$.',
    },
  },
  '5/def-5.6': {
    whyItWorks:
      'Filtering $\{1, \\dots, n\}$ to integers with $\\gcd(k, n) = 1$ isolates precisely the invertible elements modulo $n$. That subset forms a closed multiplicative group of size $\\varphi(n)$, powering Euler’s Theorem.',
    toyExample: {
      title: 'Counting Units Modulo 12',
      setup: 'Keep only integers in $\{1, 2, \\dots, 12\}$ sharing no factor $2$ or $3$ with $12$:',
      math: [
        'U_{12} = \\{1, 5, 7, 11\\} \\implies \\varphi(12) = 4',
        '17 \\equiv 5,\\; -5 \\equiv 7,\\; 23 \\equiv 11 \\pmod{12} \\implies \\{1, 17, -5, 23\\} \\text{ is another RRS!}',
      ],
      result: 'Any $4$ residues reducing to $\\{1, 5, 7, 11\\}$ form an RRS modulo $12$, and multiplying any two stays inside $U_{12}$!',
    },
    quickCheck: {
      question: 'Which set is a valid reduced residue system (RRS) modulo $8$?',
      options: ['$\\{1, 3, 5, 7\\}$', '$\\{1, 2, 3, 5\\}$', '$\\{1, 3, 5, 9\\}$'],
      answerIndex: 0,
      explanation: '$\\varphi(8) = 4$ and the four odd classes modulo $8$ are $1, 3, 5, 7$. Note $\\{1, 3, 5, 9\\}$ repeats $9 \\equiv 1 \\pmod{8}$.',
    },
  },
  '5/lem-5.7': {
    whyItWorks:
      'An integer $1 \\le k \\le p^k$ fails $\\gcd(k, p^e) = 1$ iff $p \\mid k$ (since $p$ is the ONLY prime factor of $p^e$). Those non-coprime multiples are $p, 2p, \\dots, p^{e-1}p$, leaving exactly $p^e - p^{e-1}$ units!',
    toyExample: {
      title: 'Sieving Multiples of 3 Inside {1, ..., 27}',
      setup: 'For $p^e = 3^3 = 27$, subtract the $3^2 = 9$ multiples of $3$:',
      math: ['\\varphi(27) = 27 - \\frac{27}{3} = 27 - 9 = 18 = 3^2(3 - 1)'],
      result: 'Exactly $2/3$ of the integers in every block of $27$ are coprime to $27$!',
    },
    quickCheck: {
      question: 'What is $\\varphi(125)$? ($125 = 5^3$.)',
      options: ['$100$', '$25$', '$120$'],
      answerIndex: 0,
      explanation: '$\\varphi(5^3) = 5^3 - 5^2 = 125 - 25 = 100$. Only multiples of $5$ share a factor with $5^3$.',
    },
  },
  '5/lem-5.11': {
    whyItWorks:
      'In $\\binom{p}{k} = \\frac{p!}{k!(p-k)!}$, the prime $p$ divides the numerator once and misses both denominator factorials for $1 \\le k \\le p - 1$. Canceling $(1 + X)^p \\equiv 1 + X^p \\pmod{p}$ then generates $\\binom{ap}{bp} \\equiv \\binom{a}{b}$, while replacing $p - 1 \\equiv -1$ reduces $\\binom{p-1}{k} = \\prod_{j=1}^k \\frac{p - j}{j}$ to $(-1)^k$!',
    toyExample: {
      title: 'Three Rapid Checks Modulo p = 7',
      setup: 'Evaluate all three binomial identities for $p = 7$:',
      math: [
        '\\binom{7}{3} = 35 \\equiv 0 \\pmod{7}, \\qquad \\binom{6}{3} = 20 \\equiv -1 = (-1)^3 \\pmod{7}',
        '\\binom{2 \\cdot 7}{1 \\cdot 7} = \\binom{14}{7} = 3432 = 490 \\cdot 7 + 2 \\equiv \\binom{2}{1} = 2 \\pmod{7}',
      ],
      result: 'Every single congruence lands on the dot modulo $7$!',
    },
    quickCheck: {
      question: 'Without computing the whole binomial, what is $\\binom{10}{4} \\bmod 11$?',
      options: ['$1$', '$-1 \\equiv 10 \\pmod{11}$', '$4$'],
      answerIndex: 0,
      explanation: 'By part (2) with $p = 11$ and $k = 4$, $\\binom{10}{4} \\equiv (-1)^4 = 1 \\pmod{11}$ (indeed $\\binom{10}{4} = 210 = 19 \\cdot 11 + 1$).',
    },
  },
  '5/thm-5.12': {
    whyItWorks:
      'By Vandermonde, $\\binom{2p}{p} - 2 = \\sum_{k=1}^{p-1} \\binom{p}{k}^2$. Every term already has factor $p^2$ (giving Babbage!), and pulling out $p^2$ leaves $\\sum_{k=1}^{p-1} \\left(\\frac{1}{p}\\binom{p}{k}\\right)^2 \\equiv \\sum_{k=1}^{p-1} \\frac{1}{k^2} \\pmod{p}$, which vanishes modulo $p$ whenever $p \\ge 5$!',
    toyExample: {
      title: 'Checking Wolstenholme for p = 5',
      setup: 'Compute $\\binom{10}{5}$ and the harmonic numerator of $H_4$ modulo powers of $5$:',
      math: [
        '\\binom{10}{5} = 252 = 2 \\cdot 125 + 2 \\equiv 2 \\pmod{5^3}',
        'H_4 = 1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} = \\frac{25}{12} \\implies 5^2 \\mid 25',
      ],
      result: 'Notice why $p = 3$ stops at $p^2$: $\\binom{6}{3} = 20 \\equiv 2 \\pmod{9}$ holds, whereas $20 \\equiv 20 \\not\\equiv 2 \\pmod{27}$!',
    },
    quickCheck: {
      question: 'For which prime $p$ does Babbage’s congruence $\\binom{2p}{p} \\equiv 2 \\pmod{p^2}$ hold while Wolstenholme’s $\\pmod{p^3}$ fails?',
      options: ['$p = 3$', '$p = 5$', '$p = 7$'],
      answerIndex: 0,
      explanation: 'For $p = 3$, $\\binom{6}{3} = 20 \\equiv 2 \\pmod{9}$ holds, whereas modulo $27$ we get $20 \\not\\equiv 2$. Every $p \\ge 5$ passes mod $p^3$!',
    },
  },
  '5/lem-5.14': {
    whyItWorks:
      'Because $F_p$ is a field, every nonzero element $1, \\dots, p - 1$ is a root of $X^{p-1} - 1$, forcing full linear splitting! For power sums $S_k$, multiplying every nonzero residue by a primitive root $g$ permutes the sum ($g^k S_k \\equiv S_k$), killing $S_k$ whenever $g^k \\not\\equiv 1 \\pmod{p}$.',
    toyExample: {
      title: 'Vanishing vs. Non-Vanishing Power Sums mod 5',
      setup: 'Sum $1^k + 2^k + 3^k + 4^k$ modulo $p = 5$ for $k = 2$ ($4 \\nmid 2$) and $k = 4$ ($4 \\mid 4$):',
      math: [
        '1^2 + 2^2 + 3^2 + 4^2 = 30 \\equiv 0 \\pmod{5}',
        '1^4 + 2^4 + 3^4 + 4^4 = 1 + 16 + 81 + 256 = 354 \\equiv 4 \\equiv -1 \\pmod{5}',
      ],
      result: 'Only exponents divisible by $p - 1 = 4$ dodge cancellation and sum to $-1 \\pmod{5}$!',
    },
    quickCheck: {
      question: 'What is $1^5 + 2^5 + 3^5 + 4^5 + 5^5 + 6^5 \\bmod 7$?',
      options: ['$0$', '$6 \\equiv -1 \\pmod{7}$', '$1$'],
      answerIndex: 0,
      explanation: 'Here $p - 1 = 6 \\nmid 5$, so by the Power Sum Lemma the whole sum collapses to $0 \\pmod{7}$!',
    },
  },
  '5/lem-5.15': {
    whyItWorks:
      'Think of multiplying by $a$ mod $n$ as a finite functional graph ("rho" or lasso). Even when $\\gcd(a, n) > 1$, every prime power $p^e \\parallel n$ where $p \\mid a$ hits $0$ by step $e \\le \\varphi(p^e) \\le \\varphi(n)$, while coprime primes cycle with period dividing $\\varphi(n)$. Thus by exponent $\\varphi(n)$, every trajectory has already entered the pure cycle of period $\\varphi(n)$!',
    toyExample: {
      title: 'Reducing 6^k Modulo 20 Without Coprimality',
      setup: 'Here $n = 20 = 4 \\cdot 5$, $\\varphi(20) = 8$, and $\\gcd(6, 20) = 2 > 1$. Track $6^k \\bmod 20$:',
      math: [
        '6^1 \\equiv 6,\\; 6^2 \\equiv 16,\\; 6^3 \\equiv 16, \\dots \\quad (\\text{tail stabilizes by step } 2 \\le 8!)',
        '6^{100} \\equiv 6^{8 + (100 \\bmod 8)} = 6^{12} \\equiv 16 \\pmod{20}',
      ],
      result: 'Adding the buffer $\\varphi(20) = 8$ guarantees $6^k$ never mistakenly drops back onto the transient $k = 0$ or $k = 1$ tail!',
    },
    quickCheck: {
      question: 'Using the Universal Reduction Formula, $2^k \\equiv 2^{8 + (k \\bmod 8)} \\pmod{20}$ is guaranteed to hold for:',
      options: [
        'Every integer $k \\ge 1$',
        'Every integer $k \\ge \\varphi(20) = 8$',
        'Never, because $\\gcd(2, 20) = 2 > 1$',
      ],
      answerIndex: 1,
      explanation: 'At $k = 1$, $2^1 = 2$ is still on the pre-period tail since $2^9 = 512 \\equiv 12 \\pmod{20}$. For every $k \\ge \\varphi(20) = 8$, the exponent reduction is exact!',
    },
  },
  '5/lem-5.16': {
    whyItWorks:
      'Just like Wilson’s Theorem, pairing each unit $a$ with $a^{-1}$ cancels every non-involution out of $P_n$, leaving ONLY the product of solutions to $x^2 \\equiv 1 \\pmod{n}$. Those involutions always pair as $\\{x, -x\\}$, multiplying to $-1$ when only $\\{\\pm 1\\}$ solve $x^2 \\equiv 1$ (cyclic unit group $n \\in \\{4, p^k, 2p^k\\}$, or $n = 2$) and canceling to $+1$ when CRT creates four or more square roots of $1$!',
    toyExample: {
      title: 'Product of Units Mod 10 vs. Mod 8',
      setup: 'Multiply the units mod $10 = 2 \\cdot 5$ (cyclic group) vs. mod $8$ (non-cyclic):',
      math: [
        'U_{10}:\\; 1 \\cdot 3 \\cdot 7 \\cdot 9 = 189 \\equiv 9 \\equiv -1 \\pmod{10}',
        'U_{8}:\\; 1 \\cdot 3 \\cdot 5 \\cdot 7 = 105 \\equiv +1 \\pmod{8}',
      ],
      result: 'Mod $8$ has four square roots of $1$ ($\pm 1$ and $\\pm 3$), pairing cleanly into $(-1)(-1) = +1$!',
    },
    quickCheck: {
      question: 'What is the product of all integers $1 \\le a \\le 15$ with $\\gcd(a, 15) = 1$ modulo $15$?',
      options: ['$1$', '$-1 \\equiv 14 \\pmod{15}$', '$0$'],
      answerIndex: 0,
      explanation: '$15 = 3 \\cdot 5$ has two odd prime factors and is NOT in $\\{2, 4, p^k, 2p^k\\}$, so Gauss’s generalized Wilson theorem gives $P_{15} \\equiv +1 \\pmod{15}$!',
    },
  },
  '5/we-5.18': {
    whyItWorks:
      'Euler’s Theorem says $7^{40} \\equiv 1 \\pmod{100}$ ($\\gcd(7, 100) = 1$), and even stronger $\\lambda(100) = \\operatorname{lcm}(2, 20) = 20$ gives $7^{20} \\equiv 1 \\pmod{100}$ (in fact $7^4 = 2401 \\equiv 1 \\pmod{100}$!). Thus we only need the tower exponent $7^{7^7}$ modulo $40$ (or $20$), which collapses recursively modulo $\\varphi(40) = 16$!',
    toyExample: {
      title: 'Last Two Digits of a Shorter Tower 7^(7^7) mod 100',
      setup: 'Even for an arbitrary $3$-tier base coprime to $10$, collapse top-down using $\\lambda(100) = 20$ and $\\varphi(20) = 8$:',
      math: [
        '7^7 \\bmod 20:\\; 7^4 \\equiv 1 \\pmod{20} \\implies 7^7 \\equiv 7^3 = 343 \\equiv 3 \\pmod{20}',
        '7^{7^7} \\equiv 7^3 = 343 \\equiv 43 \\pmod{100}',
      ],
      result: 'Notice why you can NEVER reduce the upper exponent modulo $100$: bases sit mod $100$, exponents sit mod $\\varphi(100) = 40$ (or $\\lambda(100) = 20$)!',
    },
    quickCheck: {
      question: 'When reducing $7^{7^{7^7}} \\pmod{100}$, which modulus governs the EXPONENT $7^{7^7}$?',
      options: ['$100$', '$40$ (or $\\lambda(100) = 20$)', '$10$'],
      answerIndex: 1,
      explanation: 'Since $\\gcd(7, 100) = 1$, $7^{\\varphi(100)} = 7^{40} \\equiv 1 \\pmod{100}$ (and $\\lambda(100) = 20$), so the exponent reduces modulo $\\varphi(100) = 40$ (or $20$), never modulo $100$!',
    },
  },
};
