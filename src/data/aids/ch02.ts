import type { LearningAidEntry } from '../learningAids';

export const CH02_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 2: PRIMES & FUNDAMENTAL THEOREM OF ARITHMETIC
  // =========================================================================
  '2/bridge-2.0': {
    toyExample: {
      title: 'Exponent-vector GCD and LCM of 72 and 120',
      setup: 'Write both integers as exponent vectors for the primes $(2, 3, 5)$:',
      math: [
        '72 = 2^3 \\cdot 3^2 \\cdot 5^0 \\to (3, 2, 0), \\qquad 120 = 2^3 \\cdot 3^1 \\cdot 5^1 \\to (3, 1, 1)',
        '\\gcd \\to (3, 1, 0) = 24, \\qquad \\operatorname{lcm} \\to (3, 2, 1) = 360',
      ],
      result: 'Check: $24 \\times 360 = 8640 = 72 \\times 120$, obtained directly from coordinatewise $\\min$ and $\\max$.',
    },
    quickCheck: {
      question: 'In prime-exponent vector form, what does it mean for $n$ to be a perfect cube?',
      options: [
        'Every prime exponent $v_p(n)$ equals $3$',
        'Every prime exponent $v_p(n)$ is divisible by $3$',
        'The sum of all prime exponents is divisible by $3$',
      ],
      answerIndex: 1,
      explanation: 'An integer $n = \\prod p^{e_p}$ equals $m^3$ if and only if each $e_p = 3k_p$, meaning $3 \\mid v_p(n)$ for every prime $p$ (including $e_p = 0, 6, 9, \\dots$).',
    },
  },
  '2/bridge-2.1': {
    toyExample: {
      title: 'Testing 143 versus 149 using the √n cutoff',
      setup: 'Since $\\sqrt{149} < 13$, test only the primes $\\{2, 3, 5, 7, 11\\}$:',
      math: ['143 = 11 \\cdot 13 \\; (\\text{divisible by } p = 11), \\qquad 2, 3, 5, 7, 11 \\nmid 149 \\implies 149 \\text{ is prime}'],
      result: 'Five trial divisions suffice to separate composite $143$ from prime $149$.',
    },
    quickCheck: {
      question: 'To determine whether $n = 289$ is prime, up to which prime must you run trial division?',
      options: [
        'Up to $p = 13$ (since $13^2 = 169 < 289$)',
        'Up to $p = 17$ (since $17^2 = 289$)',
        'Up to $p = 143$ (half of $289$)',
      ],
      answerIndex: 1,
      explanation: 'You must test every prime $p \\le \\sqrt{289} = 17$. Stopping at $13$ misses the factorization $289 = 17^2$.',
    },
  },
  '2/def-2.1': {
    whyItWorks:
      'Excluding $1$ from the primes is necessary for unique factorization: if $1$ were prime, then $6 = 2 \\cdot 3 = 1 \\cdot 2 \\cdot 3 = 1^2 \\cdot 2 \\cdot 3$ would admit infinitely many prime factorizations.',
    toyExample: {
      title: 'Why 1 is a unit, neither prime nor composite',
      setup: 'Partition the positive integers into three disjoint sets:',
      math: ['\\text{Unit: } \\{1\\}, \\qquad \\text{Primes: } \\{2, 3, 5, 7, 11, \\dots\\}, \\qquad \\text{Composites: } \\{4, 6, 8, 9, 10, \\dots\\}'],
      result: 'Every integer $n \\ge 2$ is either prime or composite, while $1$ is the unique positive unit.',
    },
    quickCheck: {
      question: 'Why is $1$ not classified as a prime number?',
      options: [
        'Because $1$ is odd',
        'Because allowing $1$ as prime would break uniqueness of prime factorization',
        'Because $1$ has zero divisors',
      ],
      answerIndex: 1,
      explanation: 'If $1$ were prime, $12 = 2^2 \\cdot 3 = 1 \\cdot 2^2 \\cdot 3 = 1^5 \\cdot 2^2 \\cdot 3$ would have infinitely many prime factorizations.',
    },
  },
  '2/thm-2.4': {
    whyItWorks:
      'The smallest divisor $d > 1$ of $n$ cannot split into smaller nontrivial factors (since any proper divisor of $d$ would also divide $n$), so $d$ must be prime. If $n = dm$ is composite, minimality gives $d \\le m$, hence $d^2 \\le dm = n$.',
    toyExample: {
      title: 'Finding the smallest prime factor of 221',
      setup: 'Since $\\sqrt{221} < 15$, test primes up to $13$:',
      math: ['2, 3, 5, 7, 11 \\nmid 221, \\qquad 221 = 13 \\cdot 17 \\implies 221 \\text{ is composite}'],
      result: 'The smallest prime factor $13$ lies below $\\sqrt{221} \\approx 14.87$, as Theorem 2.4 guarantees.',
    },
    quickCheck: {
      question: 'If $n > 1$ has no prime divisor $p \\le \\sqrt{n}$, what must be true about $n$?',
      options: [
        '$n$ is prime',
        '$n$ could still be a product of two primes larger than $\\sqrt{n}$',
        '$n$ is a perfect square',
      ],
      answerIndex: 0,
      explanation: 'Any two factors strictly greater than $\\sqrt{n}$ have product strictly greater than $n$, so $n$ cannot be composite and must be prime.',
    },
  },
  '2/lem-2.6': {
    whyItWorks:
      'Because a prime $p$ has only the positive divisors $1$ and $p$, failing to divide $a$ forces $\\gcd(p, a) = 1$, and Theorem 1.8 then forces $p \\mid b$. Unlike a composite divisor, a prime cannot split its factors between $a$ and $b$.',
    toyExample: {
      title: 'Prime versus composite divisors of a product',
      setup: 'Compare prime $p = 7$ dividing $21 \\cdot 10$ with composite $6$ dividing $4 \\cdot 9$:',
      math: ['7 \\mid (21 \\cdot 10) \\implies 7 \\mid 21; \\qquad 6 \\mid (4 \\cdot 9) = 36 \\text{ yet } 6 \\nmid 4 \\text{ and } 6 \\nmid 9'],
      result: 'Composite $6$ splits as $2 \\cdot 3$ across $4$ and $9$, whereas prime $7$ must divide one of the factors outright.',
    },
    quickCheck: {
      question: 'Suppose a prime $p$ divides $a^3$. What does Euclid’s Prime Lemma imply?',
      options: [
        '$p^3 \\mid a$',
        '$p \\mid a$ (and hence $p^3 \\mid a^3$)',
        '$p = 3$',
      ],
      answerIndex: 1,
      explanation: 'Applying Euclid’s Lemma twice to $p \\mid a \\cdot a \\cdot a$ forces $p \\mid a$.',
    },
  },
  '2/thm-2.7': {
    toyExample: {
      title: 'Unique prime factorization of 360',
      setup: 'Different initial splits of $360$ ($36 \\cdot 10$ or $18 \\cdot 20$) still produce the same prime powers:',
      math: ['360 = 36 \\cdot 10 = (2^2 \\cdot 3^2)(2 \\cdot 5) = 2^3 \\cdot 3^2 \\cdot 5, \\qquad 360 = 18 \\cdot 20 = (2 \\cdot 3^2)(2^2 \\cdot 5) = 2^3 \\cdot 3^2 \\cdot 5'],
      result: 'Regardless of the factoring order, the sorted list of prime powers is $2^3 \\cdot 3^2 \\cdot 5$.',
    },
    quickCheck: {
      question: 'Which result is used to prove the uniqueness half of the Fundamental Theorem of Arithmetic?',
      options: [
        'Euclid’s Prime Lemma ($p \\mid ab \\implies p \\mid a$ or $p \\mid b$)',
        'The Sieve of Eratosthenes',
        'Fermat’s Little Theorem',
      ],
      answerIndex: 0,
      explanation: 'Strong induction establishes existence of a prime factorization, while Euclid’s Lemma matches primes one by one to prove uniqueness.',
    },
  },
  '2/thm-2.9': {
    toyExample: {
      title: 'Euclid’s construction on {2, 3, 5, 7, 11, 13}',
      setup: 'Form $N = 2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1$:',
      math: ['N = 30030 + 1 = 30031 = 59 \\cdot 509'],
      result: 'Here $N$ is composite rather than prime, yet its prime divisors $59$ and $509$ are both outside the starting list.',
    },
    quickCheck: {
      question: 'In Euclid’s proof of infinitely many primes, must $N = p_1 p_2 \\cdots p_k + 1$ itself be prime?',
      options: [
        'Yes, $p_1 \\cdots p_k + 1$ is always prime',
        'No, it only needs a prime factor $q$, which cannot be any $p_i$',
        'Yes, as long as $2$ is included in the product',
      ],
      answerIndex: 1,
      explanation: 'For $2\\cdot 3\\cdot 5\\cdot 7\\cdot 11\\cdot 13 + 1 = 30031 = 59 \\cdot 509$, the number $N$ is composite. The proof only needs some prime divisor $q \\mid N$, which cannot be any $p_i$ because dividing $N$ by $p_i$ leaves remainder $1$.',
    },
  },
  '2/thm-2.13': {
    whyItWorks:
      'By unique prime factorization (Thm 2.7), distinct primes never interfere under multiplication. Every multiplicative relation among integers therefore holds if and only if the matching exponent rule holds at each prime $p$.\n\nProducts add exponents, divisibility checks coordinatewise $\\le$, $\\gcd$ and $\\operatorname{lcm}$ take $\\min$ and $\\max$, divisors pick each coordinate independently in $[0, v_p(n)]$, and $k$-th powers scale every exponent by $k$.',
    toyExample: {
      title: 'Smallest multiplier turning 72 into a perfect cube',
      setup: 'Factor $72 = 2^3 \\cdot 3^2$ and check divisibility of each prime exponent by $3$:',
      math: ['72 \\cdot m = 2^3 \\cdot 3^2 \\cdot m \\text{ is a cube} \\implies 3 \\mid (2 + v_3(m)) \\implies m_{\\min} = 3 \\; (72 \\cdot 3 = 216 = 6^3)'],
      result: 'The exponent of $2$ is already a multiple of $3$, while $3^2$ needs one additional factor of $3$ to reach $3^3$.',
    },
    quickCheck: {
      question: 'If $\\gcd(a, b) = 1$ and $ab = c^2$ with $a, b > 0$, what must be true?',
      options: [
        'At least one of $a, b$ equals $1$',
        'Both $a$ and $b$ are perfect squares',
        'Both $a$ and $b$ are odd',
      ],
      answerIndex: 1,
      explanation: 'Because $a$ and $b$ share no prime factors, each prime power $p^{2e}$ in $c^2$ must lie wholly in $a$ or wholly in $b$, making every prime exponent in both $a$ and $b$ even.',
    },
  },
  '2/def-2.8': {
    whyItWorks:
      'Without fixing an ascending order $p_1 < p_2 < \\cdots < p_k$, an integer like $12$ could be written in three orders ($2\\cdot 2\\cdot 3$, $2\\cdot 3\\cdot 2$, $3\\cdot 2\\cdot 2$). Grouping equal primes into powers and sorting the bases gives every positive integer a single standard representation.',
    toyExample: {
      title: 'Canonical form of 2520 and the empty product for 1',
      setup: 'Collect repeated primes into powers ordered from smallest prime to largest:',
      math: ['2520 = 8 \\cdot 9 \\cdot 5 \\cdot 7 = 2^3 \\cdot 3^2 \\cdot 5^1 \\cdot 7^1, \\qquad 1 = \\prod_{i \\in \\varnothing} p_i^{a_i}'],
      result: 'Ordering the bases ($2 < 3 < 5 < 7$) makes canonical form unique, and taking $1$ to be the empty product ($k = 0$) avoids separate cases in multiplicative formulas.',
    },
    quickCheck: {
      question: 'Why does canonical form treat $1$ as the empty product ($k = 0$) instead of calling $1$ prime?',
      options: [
        'If $1$ were prime, $6 = 1\\cdot 2\\cdot 3 = 1^7\\cdot 2\\cdot 3$ would violate unique canonical form',
        'Because $1$ has $v_2(1) = 1$',
        'Because canonical form only applies to even numbers',
      ],
      answerIndex: 0,
      explanation: 'Multiplying by $1$ leaves a product unchanged, so treating $1$ as prime would give every integer infinitely many distinct factorizations.',
    },
  },
  '2/thm-2.10': {
    whyItWorks:
      'Any product of integers of the form $4a + 1$ stays of the form $4m + 1$ because $(4a + 1)(4b + 1) = 4(4ab + a + b) + 1$. Constructing $N = 4(q_1 \\cdots q_r) - 1 = 4(Q - 1) + 3$ ensures that the prime factors of $N$ cannot all be of the form $4a + 1$, forcing a prime $p = 4k + 3$ outside the finite list.',
    toyExample: {
      title: 'Euclid-style step for 4k + 3 primes on {3, 7, 11}',
      setup: 'Starting from $\\{3, 7, 11\\}$ ($Q = 231$), form $N = 4Q - 1$:',
      math: ['N = 4(231) - 1 = 923 = 13 \\cdot 71 \\quad (13 = 4\\cdot 3 + 1,\\; 71 = 4\\cdot 17 + 3)'],
      result: 'Even though $N = 923$ is composite, its prime factors cannot all have the form $4a + 1$, forcing the new prime $71 = 4(17) + 3$ outside $\\{3, 7, 11\\}$.',
    },
    quickCheck: {
      question: 'Why does $4(p_1 \\cdots p_r) + 1$ fail to guarantee a prime of the form $4k + 1$?',
      options: [
        '$4P + 1$ can factor as $(4a + 3)(4b + 3) = 4(4ab + 3a + 3b + 2) + 1$ using only $4k + 3$ primes',
        '$4P + 1$ is always even',
        'There are only finitely many $4k + 1$ primes',
      ],
      answerIndex: 0,
      explanation: 'Two factors of the form $4a + 3$ and $4b + 3$ multiply to $4(4ab + 3a + 3b + 2) + 1$; for example, $4(5) + 1 = 21 = 3 \\cdot 7$ has only $4k + 3$ prime factors.',
    },
  },
  '2/thm-2.11': {
    whyItWorks:
      'Because $m!$ is divisible by every integer $k \\in \\{2, 3, \\dots, m\\}$, adding $k$ produces $m! + k$, in which both terms share the factor $k$. Since $m! + k > k$, each of these $m - 1$ consecutive integers is composite.',
    toyExample: {
      title: 'Four consecutive composites via 5!',
      setup: 'Take $(n + 1)! = 5! = 120$ and add $k = 2, 3, 4, 5$:',
      math: ['120+2 = 2\\cdot 61, \\quad 120+3 = 3\\cdot 41, \\quad 120+4 = 4\\cdot 31, \\quad 120+5 = 5\\cdot 25'],
      result: 'All four integers $122, 123, 124, 125$ are composite, lying inside the prime gap $(113, 127)$.',
    },
    quickCheck: {
      question: 'To produce $100$ consecutive composite integers via Theorem 2.11, which factorial gives at least $100$ terms?',
      options: [
        '$100! + 2, \\dots, 100! + 100$',
        '$101! + 2, \\dots, 101! + 101$',
        '$99! + 2, \\dots, 99! + 101$',
      ],
      answerIndex: 1,
      explanation: 'The block $100! + 2, \\dots, 100! + 100$ contains only $100 - 2 + 1 = 99$ integers; taking $(n + 1)! = 101!$ supplies all $100$ consecutive composites.',
    },
  },
  '2/def-2.12': {
    whyItWorks:
      'The valuation $v_p(n)$ records the exact exponent of a prime $p$ in the canonical factorization of $n$: saying $v_p(n) = e$ means $p^e \\mid n$ while $p^{e+1} \\nmid n$, so dividing $n$ by $p^e$ leaves an integer coprime to $p$.',
    toyExample: {
      title: 'Prime-exponent coordinates of 720',
      setup: 'Write $720$ in canonical prime form:',
      math: ['720 = 16 \\cdot 9 \\cdot 5 = 2^4 \\cdot 3^2 \\cdot 5^1 \\implies v_2(720) = 4,\\; v_3(720) = 2,\\; v_5(720) = 1,\\; v_7(720) = 0'],
      result: 'For every prime $p \\ge 7$, we have $p \\nmid 720$ and therefore $v_p(720) = 0$.',
    },
    quickCheck: {
      question: 'What is $v_3(540)$ (where $540 = 4 \\cdot 27 \\cdot 5$)?',
      options: ['$1$', '$2$', '$3$'],
      answerIndex: 2,
      explanation: 'Since $540 = 2^2 \\cdot 3^3 \\cdot 5^1$, we have $3^3 \\parallel 540$, so $v_3(540) = 3$.',
    },
  },
  '2/thm-2.14': {
    whyItWorks:
      'By unique factorization, a multiplicative identity in $(a, b, c)$ holds if and only if it holds on $p$-adic valuations for every prime $p$.\n\nFixing $p$ and sorting the three exponents $\\alpha \\le \\beta \\le \\gamma$ turns $\\gcd$ and $\\operatorname{lcm}$ into $\\min$ and $\\max$, reducing the identity to one line of arithmetic.',
    toyExample: {
      title: 'Checking Theorem 2.14(1) on (4, 6, 15)',
      setup: 'Let $a = 4 = 2^2$, $b = 6 = 2\\cdot 3$, and $c = 15 = 3\\cdot 5$:',
      math: ['\\gcd(4,6,15) = 1, \\quad \\operatorname{lcm}(24, 90, 60) = 360 = 4\\cdot 6\\cdot 15'],
      result: 'At $p = 2$, the exponents $(0, 1, 2)$ have $\\min = 0$, while the pairwise sums $(0+1, 1+2, 2+0)$ have $\\max = 3$, matching $\\alpha + \\beta + \\gamma$.',
    },
    quickCheck: {
      question: 'Does $\\gcd(a,b)\\operatorname{lcm}(a,b) = ab$ extend directly to $\\gcd(a,b,c)\\operatorname{lcm}(a,b,c) = abc$ for three positive integers?',
      options: [
        'Yes, because $\\min + \\max$ always equals the sum of all exponents',
        'No: for $(a, b, c) = (2, 2, 2)$, $\\gcd(2,2,2)\\operatorname{lcm}(2,2,2) = 2 \\cdot 2 = 4 \\neq 8 = abc$',
        'Yes, provided $a, b, c$ are all even',
      ],
      answerIndex: 1,
      explanation: 'For sorted exponents $\\alpha \\le \\beta \\le \\gamma$, the sum $\\min + \\max = \\alpha + \\gamma$ omits the middle exponent $\\beta$. On $(2, 2, 2)$, $\\gcd \\cdot \\operatorname{lcm} = 2 \\cdot 2 = 4 \\neq 8$; the valid identity is $\\gcd(a,b,c)\\operatorname{lcm}(ab,bc,ca) = abc$ ($2 \\cdot 4 = 8$).',
    },
  },
  '2/thm-2.15': {
    whyItWorks:
      'Diophantine equations become tractable once sums are rewritten as products equal to a constant. SFFT supplies the missing constant $ab$ to factor a bilinear equation, telescoping extracts $(a \\mp b)$ from $n$-th powers, and Sophie Germain adds and subtracts $4a^2 b^2$ to form a difference of squares.',
    toyExample: {
      title: 'Factoring 629 = 5⁴ + 4 · 1⁴ via Sophie Germain',
      setup: 'Substitute $a = 5, b = 1$ into $(a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2)$:',
      math: ['5^4 + 4 = (25 - 10 + 2)(25 + 10 + 2) = 17 \\cdot 37 = 629'],
      result: 'Without testing small prime divisors up to $25$, Sophie Germain splits $629$ directly into $17 \\cdot 37$.',
    },
    quickCheck: {
      question: 'To factor $2xy + 3x - 4y = 11$ by non-monic SFFT, what should you multiply both sides by before adding a constant?',
      options: ['$2$ (giving $(2x - 4)(2y + 3) = 22 - 12 = 10$)', '$3$', '$11$'],
      answerIndex: 0,
      explanation: 'Multiplying $cxy + ax + by = k$ by $c = 2$ writes $4xy = (2x)(2y)$, which factors as $(2x + b)(2y + a) = ck + ab$.',
    },
  },
  '2/thm-2.16': {
    whyItWorks:
      'Raising a fraction $u/v$ to the $k$-th power multiplies every prime exponent in both numerator and denominator by $k$. By unique prime factorization, an integer $n$ can equal $(u/v)^k$ only if every prime exponent in $n$ is already a multiple of $k$.',
    toyExample: {
      title: 'Irrationality check for ∛24 and log₆(15)',
      setup: 'Inspect the prime exponents of $24 = 2^3 \\cdot 3^1$, and compare the prime supports of $6 = 2\\cdot 3$ and $15 = 3\\cdot 5$:',
      math: ['v_3(24) = 1 \\; (3 \\nmid 1) \\implies \\sqrt[3]{24} \\notin \\mathbb{Q}, \\qquad 6^m = 15^n \\implies 2^m \\cdot 3^m = 3^n \\cdot 5^n \\;(\\text{impossible by } v_2, v_5)'],
      result: 'Since $3 \\nmid v_3(24) = 1$ and $v_2(6^m) = m \\ge 1 \\neq 0 = v_2(15^n)$, prime-exponent comparison settles both irrationalities immediately.',
    },
    quickCheck: {
      question: 'For which integer pairs $(a, b)$ with $a, b \\ge 2$ is $\\ln a / \\ln b$ rational?',
      options: [
        'Whenever $a$ and $b$ have the same parity',
        'If and only if $a$ and $b$ are integer powers of a common integer $c \\ge 2$ ($a = c^v, b = c^u$)',
        'Whenever $\\gcd(a, b) > 1$',
      ],
      answerIndex: 1,
      explanation: 'We have $\\ln a / \\ln b = s/r \\iff a^r = b^s$, which by unique prime factorization holds if and only if $v_p(a)/v = v_p(b)/u$ for every prime $p$ (where $v/u = s/r$ is in lowest terms), meaning $a = c^v$ and $b = c^u$ for a common integer $c \\ge 2$.',
    },
  },
  '2/thm-2.17': {
    toyExample: {
      title: 'Quadratic Euclid constructions (2P)² + 1 and 8P² − 1',
      setup: 'Evaluate $(2P)^2 + 1$ at $P = 17$ and $8P^2 - 1$ at $P = 7$:',
      math: [
        '(2 \\cdot 17)^2 + 1 = 1157 = 13 \\cdot 89 \\quad (13 = 4\\cdot 3 + 1,\\; 89 = 4\\cdot 22 + 1)',
        '8(7)^2 - 1 = 391 = 17 \\cdot 23 \\quad (17 = 8\\cdot 2 + 1,\\; 23 = 8\\cdot 3 - 1)',
      ],
      result: 'Even when composite, every prime factor of $(2P)^2 + 1$ has the form $4k + 1$, and $8P^2 - 1$ must have a prime factor of the form $8k - 1$ (here $23$).',
    },
    quickCheck: {
      question: 'Which arithmetic progression ($k \\ge 0$) is guaranteed by Dirichlet’s Theorem to contain infinitely many primes?',
      options: ['$6k + 3$', '$10k + 4$', '$12k + 7$'],
      answerIndex: 2,
      explanation: 'Dirichlet’s Theorem requires $\\gcd(a, d) = 1$: only $12k + 7$ satisfies $\\gcd(7, 12) = 1$, whereas $3 \\mid (6k + 3)$ yields at most one prime ($3$) and $2 \\mid (10k + 4)$ yields none.',
    },
  },
  '2/thm-2.18': {
    toyExample: {
      title: 'Composite values of Euler’s quadratic E(n) = n² + n + 41',
      setup: 'Use $E(0) = 41$ and evaluate at $n = 40$ and $n = 41k$:',
      math: [
        'E(40) = 40(41) + 41 = 41^2, \\qquad E(41) = 41^2 + 41 + 41 = 41 \\cdot 43',
        'E(82) = 41(164 + 2 + 1) = 41 \\cdot 167',
      ],
      result: 'Although $E(n)$ is prime for $0 \\le n \\le 39$, it takes composite multiples of $41$ at $n = 40, 41, 82, \\dots$ infinitely often.',
    },
    quickCheck: {
      question: 'Why does Theorem 2.18 require $P(X) \\in \\mathbb{Z}[X]$ to be non-constant?',
      options: [
        'Because constant polynomials have no prime values',
        'Because a constant polynomial like $P(X) = 7$ stays equal to $p = 7$ forever, whereas a non-constant $P$ grows so $|P(n_0 + kp)| > p$ is strictly composite',
        'Because $(a - b) \\mid (P(a) - P(b))$ fails for constant polynomials',
      ],
      answerIndex: 1,
      explanation: 'Divisibility $p \\mid P(n_0 + kp)$ forces compositeness only once $|P(n_0 + kp)| > p$, which relies on $|P(n_0 + kp)| \\to \\infty$ (so $\\deg P \\ge 1$).',
    },
  },
  '2/we-2.21': {
    whyItWorks:
      'In the $(2a + 1) \\times (2b + 1)$ exponent grid for divisors $d \\mid n^2$, pairing $d$ with $n^2/d$ reflects each point $(x, y)$ across the center $(a, b)$ representing $n$. Exactly half of the non-center points satisfy $d < n$.\n\nRemoving the proper divisors of $n$ in $[0, a] \\times [0, b]$ leaves two symmetric $a \\times b$ rectangles, split evenly between $d < n$ and $d > n$.',
    toyExample: {
      title: 'Small case n = 2² · 3¹ = 12 (a = 2, b = 1)',
      setup: 'For $n = 12$, $n^2 = 144$ has $\\tau(144) = 5 \\cdot 3 = 15$ divisors; count $d \\mid 144$ with $d < 12$ and $d \\nmid 12$:',
      math: ['\\#\\{d < 12 : d \\mid 144\\} = \\frac{15-1}{2} = 7, \\qquad \\#\\{d < 12 : d \\mid 12\\} = 6 - 1 = 5 \\implies 7 - 5 = 2 = 2\\cdot 1'],
      result: 'The two qualifying divisors are $8 = 2^3$ and $9 = 3^2$, matching $ab = 2 \\cdot 1 = 2$.',
    },
    quickCheck: {
      question: 'For $n = p^a q^b$ ($p \\neq q$ primes), how many positive divisors of $n^2$ are strictly less than $n$ and do not divide $n$?',
      options: ['$a + b$', '$ab$', '$(a+1)(b+1) - 1$'],
      answerIndex: 1,
      explanation: 'Simplifying $\\frac{(2a+1)(2b+1)-1}{2} - ((a+1)(b+1)-1) = \\frac{4ab + 2a + 2b}{2} - (ab + a + b) = ab$ shows the count depends only on $a$ and $b$, not on the primes $p$ and $q$.',
    },
  },
  '2/l2.9': {
    whyItWorks:
      'Every integer from $n + 6$ to $n + 35$ is at least $7 > 5$, so no prime in the block can be divisible by $2, 3,$ or $5$. Any $30$ consecutive integers hit every remainder upon division by $30$ once, so sieving out multiples of $2, 3,$ and $5$ leaves $30 - 15 - 5 - 2 = 8$ candidates (later denoted $\\varphi(30) = 8$, introduced in Chapter 5, Def 5.6), and $n = 1$ achieves all $8$.',
    toyExample: {
      title: 'Why n = 15 achieves fewer than 8 primes (49 = 7²)',
      setup: 'At $n = 15$, the block $S_{15} = \\{21, 22, \\dots, 50\\}$ still contains $8$ integers coprime to $30$:',
      math: ['\\{23, 29, 31, 37, 41, 43, 47, 49\\} \\quad (\\text{here } 49 = 7^2 \\text{ is composite, leaving } 7 \\text{ primes})'],
      result: 'Being coprime to $30$ is necessary for primes greater than $5$ (yielding the upper bound $8$), so only blocks avoiding composites like $7^2 = 49$ reach all $8$ primes.',
    },
    quickCheck: {
      question: 'How many integers in any block of $30$ consecutive integers are coprime to $30 = 2\\cdot 3\\cdot 5$?',
      options: ['$7$', '$8$', '$10$'],
      answerIndex: 1,
      explanation: 'Any $30$ consecutive integers contain $15$ even terms, $5$ odd multiples of $3$, and $2$ multiples of $5$ among the remaining $6k \\pm 1$ terms, leaving $30 - 15 - 5 - 2 = 8$ integers coprime to $30$ (later written $\\varphi(30) = 8$).',
    },
  },
  '2/l3.4': {
    whyItWorks:
      'Every prime $p$ with $m + 1 < p \\le 2m + 1$ appears once in the numerator $(2m + 1)!$ of $\\binom{2m+1}{m}$ and zero times in the denominator $m!(m + 1)!$. Thus $\\binom{2m+1}{m}$ is divisible by the product of all primes in $(m + 1, 2m + 1]$, while appearing twice inside $(1 + 1)^{2m+1} = 2 \\cdot 4^m$.',
    toyExample: {
      title: 'Case n = 7 (m = 3): C(7, 3) captures the primes {5, 7}',
      setup: 'Compute $\\binom{7}{3} = \\dfrac{7!}{3!\\cdot 4!}$ and compare with $P(7)/P(4)$:',
      math: ['\\binom{7}{3} = 35 = 5 \\cdot 7, \\qquad P(7) = P(4) \\cdot (5 \\cdot 7) = 6 \\cdot 35 = 210 < 4^4 \\cdot 4^3 = 4^7 = 16384'],
      result: 'Both primes $5$ and $7$ divide $\\binom{7}{3}$; in fact at $m = 3$, $\\binom{7}{3}$ equals their exact product $35 < 64 = 4^3$.',
    },
    quickCheck: {
      question: 'Why does Erdős’s proof bound $P(2m + 1)$ using $\\binom{2m+1}{m}$ rather than $\\binom{2m}{m}$?',
      options: [
        '$\\binom{2m+1}{m}$ catches primes in $(m+1, 2m+1]$ and pairs with the equal term $\\binom{2m+1}{m+1}$ so $2\\binom{2m+1}{m} < 2^{2m+1} = 2\\cdot 4^m$',
        '$\\binom{2m}{m}$ is never divisible by any prime',
        '$P(2m+1)$ is always equal to $4^{2m+1}$',
      ],
      answerIndex: 0,
      explanation: 'Because $\\binom{2m+1}{m} = \\binom{2m+1}{m+1}$ are two distinct central terms in $(1 + 1)^{2m+1}$, dropping the outer terms immediately gives $2\\binom{2m+1}{m} < 2^{2m+1}$, hence $\\binom{2m+1}{m} < 4^m$.',
    },
  },
  '2/l3.5': {
    whyItWorks:
      'Writing $\\tau(n^2)/\\tau(n) = \\prod (2e_i + 1)/(e_i + 1)$ shows that every factor in the numerator is odd, so any integer ratio $k$ must be odd.\n\nFor sufficiency, doubling exponents $a, 2a, 4a, \\dots$ cancels consecutive numerators and denominators into a telescoping product $(2^m a + 1)/(a + 1)$, which can be tuned to equal $k/u$.',
    toyExample: {
      title: 'Constructing witnesses for k = 3 and k = 5',
      setup: 'For $k = 3$, $3 + 1 = 2^2 \\cdot 1$ ($m = 2, u = 1 \\implies a = 2$), giving $q_0^2 q_1^4 = 2^2 \\cdot 3^4$; for $k = 5$, $5 + 1 = 2^1 \\cdot 3$ ($m = 1, u = 3 \\implies a = 2$), multiplying by a fresh $5^2$:',
      math: ['k=3:\\; n = 2^2 \\cdot 3^4 \\implies \\frac{\\tau(n^2)}{\\tau(n)} = \\frac{5}{3}\\cdot\\frac{9}{5} = 3; \\qquad k=5:\\; n = 2^2\\cdot 3^4\\cdot 5^2 \\implies \\frac{5}{3}\\cdot\\frac{9}{5}\\cdot\\frac{5}{3} = 5'],
      result: 'Thus $n = 2^2 \\cdot 3^4$ gives ratio $3$, and multiplying by the fresh prime power $5^2$ raises the ratio from $3$ to $5$.',
    },
    quickCheck: {
      question: 'Why can $\\tau(n^2)/\\tau(n)$ never equal an even integer such as $2$ or $4$?',
      options: [
        '$\\tau(n^2) = \\prod (2a_i + 1)$ is always a product of odd integers, hence odd',
        '$\\tau(n)$ is always even',
        'Every prime exponent $a_i$ must be odd',
      ],
      answerIndex: 0,
      explanation: 'Because $\\tau(n^2) = k\\,\\tau(n)$ is a product of odd factors $2a_i + 1$, every divisor $k$ of $\\tau(n^2)$ must be odd.',
    },
  },
  '2/we-2.5': {
    toyExample: {
      title: 'Shrinking the √n Ceiling While Factoring 391 and 2093',
      setup: 'Watch the trial-division ceiling drop the moment $7$ is peeled off $2093$:',
      math: [
        '2093 = 7 \\cdot 299,\\; \\lfloor\\sqrt{299}\\rfloor = 17 \\implies \\text{test only } 7, 11, 13, 17 \\implies 299 = 13 \\cdot 23',
        '391:\\; \\lfloor\\sqrt{391}\\rfloor = 19,\\; 391 = 17 \\cdot 23',
      ],
      result: 'Recomputing $\\lfloor\\sqrt{m}\\rfloor$ after each factor avoids re-checking smaller primes and terminates as soon as the next prime exceeds $\\sqrt{m}$.',
    },
    quickCheck: {
      question: 'To certify that $509$ is prime by trial division, what is the largest prime you need to test?',
      options: ['$19$', '$23$', '$29$'],
      answerIndex: 0,
      explanation: 'Because $22^2 = 484 < 509 < 529 = 23^2$, any composite factorization would have a prime factor $\\le 22$; the largest prime $\\le 22$ is $19$.',
    },
  },
  '2/we-2.17': {
    toyExample: {
      title: 'Sophie Germain Factors of n⁴ + 4 for n = 1, 2, 3',
      setup: 'Evaluate $n^4 + 4 = (n^2 - 2n + 2)(n^2 + 2n + 2) = ((n - 1)^2 + 1)((n + 1)^2 + 1)$:',
      math: [
        'n = 1:\\; 1 \\cdot 5 = 5 \\text{ (prime)}, \\qquad n = 2:\\; 2 \\cdot 10 = 20, \\qquad n = 3:\\; 5 \\cdot 17 = 85',
      ],
      result: 'Once $n \\ge 2$, the smaller factor $(n - 1)^2 + 1$ is at least $2$, guaranteeing compositeness for every $n \\ge 2$.',
    },
    quickCheck: {
      question: 'For how many integers $n \\ge 1$ is $n^4 + 64$ prime?',
      options: ['$1$ (only $n = 1$)', '$0$ (none at all)', '$2$ ($n = 1$ and $n = 3$)'],
      answerIndex: 1,
      explanation: 'With $b = 2$, $n^4 + 4 \\cdot 2^4 = ((n - 2)^2 + 4)((n + 2)^2 + 4)$; even the smaller factor is at least $4 > 1$, so $n^4 + 64$ is composite for every integer $n$.',
    },
  },
  '2/we-2.18': {
    toyExample: {
      title: 'Cyclotomic Factor at n = 2, 3 and Aurifeuillean Split at x = 12',
      setup: 'Verify both identities on small integers where every factor is immediately visible:',
      math: [
        'n = 2:\\; 2^5 + 2^4 + 1 = 49 = (2^2 + 2 + 1)(2^3 - 2 + 1) = 7 \\cdot 7',
        'x = 3 \\cdot 2^2 = 12:\\; 12^2 - 12 + 1 = 133 = (12 + 1)^2 - 6^2 = 7 \\cdot 19',
      ],
      result: 'Whenever $x = 3t^2$, adding and subtracting $3x = (3t)^2$ turns $x^2 - x + 1$ into $(x + 1)^2 - (3t)^2$.',
    },
    quickCheck: {
      question: 'Which quadratic polynomial divides $n^5 + n^4 + 1$ for every integer $n$?',
      options: ['$n^2 - n + 1$', '$n^2 + n + 1$', '$n^2 + 1$'],
      answerIndex: 1,
      explanation: 'Adding and subtracting $n^3$ gives $n^5 + n^4 + 1 = n^3(n^2 + n + 1) - (n^3 - 1) = (n^2 + n + 1)(n^3 - n + 1)$, so $(n^2 + n + 1)$ divides $n^5 + n^4 + 1$ for every integer $n$.',
    },
  },
  '2/we-2.19': {
    toyExample: {
      title: 'Prime-by-Prime Defect of lcm + gcd − (m + n)',
      setup: 'Test $(m, n) = (10, 15)$ ($d = 5, x = 2, y = 3$) against $(m, n) = (5, 15)$ ($d = 5, x = 1, y = 3$):',
      math: [
        '(10, 15):\\; 30 + 5 - (10 + 15) = 10 = 5(2 - 1)(3 - 1) > 0',
        '(5, 15):\\; 15 + 5 - (5 + 15) = 0 = 5(1 - 1)(3 - 1)',
      ],
      result: 'SFFT on $xy - x - y + 1 = (x - 1)(y - 1) = 0$ immediately pins $x = 1$ or $y = 1$.',
    },
    quickCheck: {
      question: 'After setting $m = dx$ and $n = dy$ with $\\gcd(x, y) = 1$, what equation does $\\operatorname{lcm}(m, n) + \\gcd(m, n) = m + n$ simplify to?',
      options: ['$(x - 1)(y - 1) = 0$', '$(x + 1)(y + 1) = d$', '$xy = x + y$'],
      answerIndex: 0,
      explanation: 'Substituting $\\operatorname{lcm} = dxy$ and $\\gcd = d$ and canceling $d > 0$ leaves $xy + 1 = x + y$, which factors as $(x - 1)(y - 1) = 0$.',
    },
  },
  '2/we-2.20': {
    toyExample: {
      title: 'Counting Exponent Triples at a Single Prime p',
      setup: 'Compare the two pairwise-max templates $(1, 2, 2)$ and $(2, 2, 2)$ for $(\\max(x_1, x_2), \\max(x_2, x_3), \\max(x_3, x_1))$:',
      math: [
        '(1, 2, 2):\\; x_3 = 2,\\; \\max(x_1, x_2) = 1 \\implies (0,1,2), (1,0,2), (1,1,2) \\;\\text{(count } 2\\cdot 1 + 1 = 3)',
        '(2, 2, 2):\\; \\text{at least two equal } 2 \\implies 3 \\cdot 2 + 1 = 7 \\text{ triples}',
      ],
      result: 'Multiplying the independent prime counts yields $(2 \\cdot 3 + 1)(3 \\cdot 3 + 1) = 7 \\cdot 10 = 70$ ordered triples.',
    },
    quickCheck: {
      question: 'How many ordered triples of nonnegative integers $(x_1, x_2, x_3)$ satisfy $\\max(x_1, x_2) = 3$, $\\max(x_2, x_3) = 4$, and $\\max(x_3, x_1) = 4$?',
      options: ['$10$', '$7$', '$13$'],
      answerIndex: 1,
      explanation: 'Since $x_1, x_2 \\le 3 < 4$, the two maxima of $4$ force $x_3 = 4$, leaving $(x_1, x_2)$ with $\\max(x_1, x_2) = 3$: $2(3) + 1 = 7$ pairs.',
    },
  },
  '2/we-2.22': {
    toyExample: {
      title: 'FTA Contradiction on ∛24 and log₄(6)',
      setup: 'Clear radicals and logarithms to expose mismatched prime valuations:',
      math: [
        '\\sqrt[3]{24} = \\frac{r}{s} \\implies 2^3 \\cdot 3 \\cdot s^3 = r^3 \\implies 3v_3(r) = 1 + 3v_3(s) \\;(\\text{impossible: } 3 \\mid 3v_3(r) \\text{ yet } 3 \\nmid (1 + 3v_3(s)))',
        '\\log_4 6 = \\frac{m}{n} \\implies 2^{2m} = 2^n \\cdot 3^n \\implies v_3(\\text{LHS}) = 0 \\neq n = v_3(\\text{RHS})',
      ],
      result: 'Checking a prime whose exponent fails divisibility by $k$ (or appears on only one side) settles irrationality in one line.',
    },
    quickCheck: {
      question: 'Which of the following logarithms is rational?',
      options: ['$\\log_6 15$', '$\\log_8 32$', '$\\log_{12} 18$'],
      answerIndex: 1,
      explanation: 'Both $8 = 2^3$ and $32 = 2^5$ have proportional prime-exponent vectors (supported only on $2$), giving $\\log_8 32 = 5/3$, whereas $6, 15$ and $12, 18$ fail proportionality.',
    },
  },
  '2/we-2.23': {
    toyExample: {
      title: 'Unique Maximal 2-adic Valuation on [5, 11]',
      setup: 'List $v_2(k)$ for $k = 5, 6, 7, 8, 9, 10, 11$:',
      math: [
        'v_2(5, 6, 7, 8, 9, 10, 11) = (0, 1, 0, \\mathbf{3}, 0, 1, 0)',
        'L = \\operatorname{lcm}(5,\\dots,11) \\implies v_2(L) = 3,\\; \\frac{L}{8} \\text{ odd},\\; \\frac{L}{k} \\text{ even } (k \\neq 8)',
      ],
      result: 'Clearing denominators produces $L \\cdot S = \\text{odd} + \\text{even} = \\text{odd}$, which can never equal the even integer $L \\cdot S$ when $S \\in \\mathbb{Z}$.',
    },
    quickCheck: {
      question: 'Why cannot two distinct integers in $[m, m + n]$ both achieve the maximum $2$-adic valuation $e = \\max v_2(k)$?',
      options: [
        'Between any two consecutive odd multiples $(2q - 1)2^e$ and $(2q + 1)2^e$ sits the even multiple $(2q)2^e$, which has $v_2 \\ge e + 1$',
        'Because powers of $2$ are always prime',
        'Because $\\operatorname{lcm}(m, \\dots, m + n)$ is always odd',
      ],
      answerIndex: 0,
      explanation: 'Any interval containing two distinct multiples of $2^e$ with $v_2 = e$ must contain an intermediate multiple of $2^{e+1}$, contradicting maximality of $e$.',
    },
  },
};
