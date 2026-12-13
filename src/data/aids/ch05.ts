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
};
