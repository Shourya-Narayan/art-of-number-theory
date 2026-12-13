import type { LearningAidEntry } from '../learningAids';

export const CH02_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 2: PRIMES & FUNDAMENTAL THEOREM OF ARITHMETIC
  // =========================================================================
  '2/bridge-2.0': {
    toyExample: {
      title: 'Exponent-Vector GCD & LCM of 72 and 120',
      setup: 'Write both integers as exponent vectors for primes $(2, 3, 5)$:',
      math: [
        '72 = 2^3 \\cdot 3^2 \\cdot 5^0 \\to (3, 2, 0), \\qquad 120 = 2^3 \\cdot 3^1 \\cdot 5^1 \\to (3, 1, 1)',
        '\\gcd \\to (3, 1, 0) = 24, \\qquad \\operatorname{lcm} \\to (3, 2, 1) = 360',
      ],
      result: 'Check: $24 \\times 360 = 8640 = 72 \\times 120$, computed directly from $\\min$ and $\\max$!',
    },
    quickCheck: {
      question: 'In prime-exponent vector language, what does it mean for $n$ to be a perfect cube?',
      options: [
        'Every prime exponent $v_p(n)$ equals $3$',
        'Every prime exponent $v_p(n)$ is divisible by $3$',
        'The sum of all prime exponents is divisible by $3$',
      ],
      answerIndex: 1,
      explanation: 'An integer $n = \\prod p^{e_p}$ equals $m^3$ iff each $e_p = 3 k_p$, i.e. $3 \\mid v_p(n)$ for every prime $p$ (including $e_p = 0, 6, 9, \\dots$).',
    },
  },
  '2/bridge-2.1': {
    toyExample: {
      title: 'Testing 143 vs. 149 Using the √n Cutoff',
      setup: 'Since $\\sqrt{149} < 13$, test ONLY primes $\\{2, 3, 5, 7, 11\\}$:',
      math: ['143 = 11 \\cdot 13 \\; (\\text{caught at } p = 11!), \\qquad 149 \\text{ avoids } 2, 3, 5, 7, 11 \\implies \\text{PRIME!}'],
      result: 'Just five small prime checks separate composite $143$ from prime $149$ with 100% certainty!',
    },
    quickCheck: {
      question: 'To verify whether $n = 289$ is prime, up to which prime MUST you run trial division?',
      options: [
        'Up to $p = 13$ (since $13^2 = 169 < 289$)',
        'Up to $p = 17$ (since $17^2 = 289$)',
        'Up to $p = 143$ (half of $289$)',
      ],
      answerIndex: 1,
      explanation: 'You must test every prime $p \\le \\sqrt{289} = 17$. Stopping at $13$ would miss $289 = 17^2$!',
    },
  },
  '2/def-2.1': {
    whyItWorks:
      'Excluding $1$ from the primes is not an arbitrary convention: if $1$ were prime, then $6 = 2 \\cdot 3 = 1 \\cdot 2 \\cdot 3 = 1^2 \\cdot 2 \\cdot 3$ would destroy unique prime factorization completely!',
    toyExample: {
      title: 'Why 1 Is a Unit, Not Prime or Composite',
      setup: 'Partition all positive integers into three disjoint buckets:',
      math: ['\\text{Unit: } \\{1\\}, \\qquad \\text{Primes: } \\{2, 3, 5, 7, 11, \\dots\\}, \\qquad \\text{Composites: } \\{4, 6, 8, 9, 10, \\dots\\}'],
      result: 'Every integer $n \\ge 2$ falls cleanly into Prime or Composite, while $1$ is the unique positive unit.',
    },
    quickCheck: {
      question: 'Why is $1$ NOT classified as a prime number?',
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
      'The smallest divisor $d > 1$ of $n$ cannot split into smaller factors (or those would beat $d$ as a divisor of $n$), so $d$ is automatically prime; and if $n = d \\cdot m$ is composite, $d \\le m$ forces $d^2 \\le n$.',
    toyExample: {
      title: 'Catching Composite 221 Immediately',
      setup: 'Check $\\sqrt{221} < 15$, so test primes up to $13$:',
      math: ['2, 3, 5, 7, 11 \\nmid 221, \\qquad 221 = 13 \\cdot 17 \\implies \\text{composite!}'],
      result: 'The smallest factor $13$ sits right below $\\sqrt{221} \\approx 14.87$, just as Theorem 2.4 promises!',
    },
    quickCheck: {
      question: 'If $n > 1$ has NO prime divisor $p \\le \\sqrt{n}$, what MUST be true about $n$?',
      options: [
        '$n$ is prime',
        '$n$ could still be a product of two primes larger than $\\sqrt{n}$',
        '$n$ is a perfect square',
      ],
      answerIndex: 0,
      explanation: 'Two factors strictly larger than $\\sqrt{n}$ would multiply to strictly MORE than $n$. So $n$ cannot be composite and MUST be prime.',
    },
  },
  '2/lem-2.6': {
    whyItWorks:
      'A prime $p$ has only two divisors ($1$ and $p$): so if $p$ does not divide $a$, then $\\gcd(p, a) = 1$, forcing $p$ into $b$ by Theorem 1.8. Primes are indivisible atoms that cannot split across factors!',
    toyExample: {
      title: 'Prime vs. Composite Behavior on Products',
      setup: 'Compare prime $p = 7$ dividing $21 \\cdot 10$ against composite $6$ dividing $4 \\cdot 9$:',
      math: ['7 \\mid (21 \\cdot 10) \\implies 7 \\mid 21; \\qquad 6 \\mid (4 \\cdot 9) = 36 \\text{ yet } 6 \\nmid 4 \\text{ and } 6 \\nmid 9'],
      result: 'Composite $6$ splits as $2 \\cdot 3$ across $4$ and $9$; prime $7$ stays completely intact inside one factor!',
    },
    quickCheck: {
      question: 'Suppose prime $p$ divides $a^3$. What does Euclid’s Prime Lemma force?',
      options: [
        '$p^3 \\mid a$',
        '$p \\mid a$ (and hence $p^3 \\mid a^3$)',
        '$p = 3$',
      ],
      answerIndex: 1,
      explanation: 'Applying Euclid’s Lemma repeatedly to $p \\mid a \\cdot a \\cdot a$ forces $p \\mid a$.',
    },
  },
  '2/thm-2.7': {
    toyExample: {
      title: 'Unique Prime DNA of 360',
      setup: 'No matter how you branch a factor tree for $360$ ($36 \\times 10$ or $18 \\times 20$), the leaves match:',
      math: ['360 = 36 \\cdot 10 = (2^2 \\cdot 3^2)(2 \\cdot 5) = 2^3 \\cdot 3^2 \\cdot 5'],
      result: 'Every factorization order ends at the exact same sorted list of prime powers $2^3 \\cdot 3^2 \\cdot 5$.',
    },
    quickCheck: {
      question: 'Which theorem makes the UNIQUENESS half of the Fundamental Theorem of Arithmetic work?',
      options: [
        'Euclid’s Prime Lemma ($p \\mid ab \\implies p \\mid a$ or $p \\mid b$)',
        'The Sieve of Eratosthenes',
        'Fermat’s Little Theorem',
      ],
      answerIndex: 0,
      explanation: 'Strong induction gives existence of a prime factorization, while Euclid’s Lemma matches primes one-by-one to prove uniqueness!',
    },
  },
  '2/thm-2.9': {
    toyExample: {
      title: 'Euclid’s Machine on {2, 3, 5, 7, 11, 13}',
      setup: 'Form $N = 2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1$:',
      math: ['N = 30030 + 1 = 30031 = 59 \\cdot 509'],
      result: 'Notice $N$ is NOT prime itself, yet its prime factors $59$ and $509$ are BRAND NEW primes outside the list!',
    },
    quickCheck: {
      question: 'In Euclid’s proof of infinitely many primes, must $N = p_1 p_2 \\cdots p_k + 1$ itself be prime?',
      options: [
        'Yes, $p_1 \\cdots p_k + 1$ is always prime',
        'No, it only needs a prime factor $q$, which cannot be any $p_i$',
        'Yes, as long as $2$ is included in the product',
      ],
      answerIndex: 1,
      explanation: 'For $2\\cdot 3\\cdot 5\\cdot 7\\cdot 11\\cdot 13 + 1 = 30031 = 59 \\cdot 509$, $N$ is composite! All the proof needs is a prime divisor $q \\mid N$, which leaves remainder $1$ upon division by every $p_i$.',
    },
  },
  '2/thm-2.13': {
    whyItWorks:
      'In $n = m^k$, raising a prime factorization to the $k$-th power multiplies every single exponent by $k$; conversely, if every exponent is a multiple of $k$, you can pull the $k$-th power straight outside!',
    toyExample: {
      title: 'Smallest Multiplier to Turn 72 into a Perfect Cube',
      setup: 'Factor $72 = 2^3 \\cdot 3^2$ and inspect each prime exponent mod $3$:',
      math: ['72 \\cdot m = 2^3 \\cdot 3^2 \\cdot m \\text{ is a cube} \\implies v_3(m) \\equiv 1 \\pmod{3} \\implies m_{\\min} = 3 \\; (72 \\cdot 3 = 216 = 6^3)'],
      result: 'The exponent of $2$ is already a multiple of $3$, and $3^2$ just needs one more $3$ to reach $3^3$!',
    },
    quickCheck: {
      question: 'If $\\gcd(a, b) = 1$ and $ab = c^2$ ($a, b > 0$), what MUST be true?',
      options: [
        'At least one of $a, b$ equals $1$',
        'Both $a$ and $b$ are perfect squares',
        'Both $a$ and $b$ are odd',
      ],
      answerIndex: 1,
      explanation: 'Because $a$ and $b$ share NO primes, every prime power $p^{2e}$ in $c^2$ must go entirely into $a$ or entirely into $b$, making every exponent in both $a$ and $b$ even!',
    },
  },
};
