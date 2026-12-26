import type { LearningAidEntry } from '../learningAids';

export const CH05_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 5: FERMAT, WILSON & EULER
  // =========================================================================
  '5/bridge-5.0': {
    toyExample: {
      title: 'Last Digit of 3²⁰²⁵ via Euler’s Theorem',
      setup: 'Since $\\gcd(3, 10) = 1$, Euler’s theorem applies with $\\varphi(10) = 4$:',
      math: ['3^4 = 81 \\equiv 1 \\pmod{10}, \\qquad 2025 = 4(506) + 1 \\implies 3^{2025} \\equiv 3^1 = 3 \\pmod{10}'],
      result: 'Reducing the exponent modulo $\\varphi(10) = 4$ (not modulo $10$) gives last digit $3$.',
    },
    quickCheck: {
      question: 'To compute $2^{100} \\bmod 15$, which exponent modulus is guaranteed valid by Euler’s Theorem?',
      options: [
        '$\\bmod 14$ (as if $15$ were prime)',
        '$\\bmod \\varphi(15) = 8$ (since $\\gcd(2, 15) = 1$)',
        '$\\bmod 15$',
      ],
      answerIndex: 1,
      explanation: '$15 = 3 \\cdot 5$ is composite and $\\gcd(2, 15) = 1$, so Euler’s Theorem uses $\\varphi(15) = 2 \\cdot 4 = 8$ (and Carmichael’s function sharpens this to $\\lambda(15) = 4$).',
    },
  },
  '5/bridge-5.1': {
    toyExample: {
      title: 'Constructing a Square Root of −1 mod 13 via Wilson',
      setup: 'Since $13 \\equiv 1 \\pmod{4}$, compute $((13 - 1)/2)! = 6! \\bmod 13$:',
      math: ['6! = 720 = 13(55) + 5 \\implies 5^2 = 25 = 2(13) - 1 \\equiv -1 \\pmod{13}'],
      result: 'The half-factorial $6! \\equiv 5 \\pmod{13}$ directly yields a solution to $x^2 \\equiv -1 \\pmod{13}$.',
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
      title: 'Computing 5³⁸ mod 11',
      setup: 'Since $11$ is prime and $11 \\nmid 5$, Fermat’s Little Theorem gives $5^{10} \\equiv 1 \\pmod{11}$:',
      math: ['38 = 3(10) + 8 \\implies 5^{38} \\equiv 5^8 \\pmod{11}, \\quad 5^2 \\equiv 3 \\implies 5^8 \\equiv 3^4 = 81 \\equiv 4 \\pmod{11}'],
      result: 'Replacing the exponent $38$ by $38 \\bmod 10 = 8$ simplifies $5^{38} \\bmod 11$ to computing $3^4 \\bmod 11 = 4$.',
    },
    quickCheck: {
      question: 'For a prime $p$ and any integer $a$ (including multiples of $p$), which congruence always holds?',
      options: [
        '$a^{p-1} \\equiv 1 \\pmod{p}$',
        '$a^p \\equiv a \\pmod{p}$',
        '$a^p \\equiv 1 \\pmod{p}$',
      ],
      answerIndex: 1,
      explanation: 'When $p \\mid a$, $a^{p-1} \\equiv 0 \\not\\equiv 1 \\pmod{p}$, whereas $a^p \\equiv 0 \\equiv a \\pmod{p}$ holds for every integer $a$.',
    },
  },
  '5/thm-5.4': {
    toyExample: {
      title: 'Computing 14! mod 17 via Wilson’s Theorem',
      setup: 'Start from $16! \\equiv -1 \\pmod{17}$ and rewrite $16 \\equiv -1$ and $15 \\equiv -2$:',
      math: ['14! \\cdot (-2)(-1) \\equiv -1 \\pmod{17} \\implies 2 \\cdot 14! \\equiv -1 \\equiv 16 \\implies 14! \\equiv 8 \\pmod{17}'],
      result: 'Working backward from $(p - 1)! \\equiv -1$ gives $(p - 3)! \\bmod p$ in two lines.',
    },
    quickCheck: {
      question: 'For which integers $n \\ge 2$ does $(n - 1)! \\equiv -1 \\pmod{n}$ hold?',
      options: [
        'For every odd integer $n$',
        'If and only if $n$ is prime',
        'For every prime power $n = p^k$',
      ],
      answerIndex: 1,
      explanation: 'Wilson’s Theorem is an if-and-only-if characterization of primes: composite $n > 4$ gives $0 \\pmod{n}$, and $n = 4$ gives $3! = 6 \\equiv 2 \\pmod{4}$.',
    },
  },
  '5/thm-5.8': {
    whyItWorks:
      'Counting integers in $\\{1, \\dots, n\\}$ coprime to $n$ is Inclusion-Exclusion over the distinct prime divisors of $n$: removing multiples of $p$ leaves a $(1 - 1/p)$ fraction, and divisibility conditions for distinct primes are independent by CRT.',
    toyExample: {
      title: 'Evaluating φ(72)',
      setup: 'Factor $72 = 2^3 \\cdot 3^2$; the distinct prime factors are $2$ and $3$:',
      math: ['\\varphi(72) = 72\\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right) = 72 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} = 24'],
      result: 'Only the distinct prime factors enter the product $\\varphi(n)/n = \\prod_{p \\mid n}(1 - 1/p)$.',
    },
    quickCheck: {
      question: 'Why does $\\varphi(4 \\cdot 6) = \\varphi(24) = 8$ differ from $\\varphi(4)\\varphi(6) = 2 \\cdot 2 = 4$?',
      options: [
        'Because $\\varphi$ is multiplicative only on coprime pairs, and $\\gcd(4, 6) = 2 > 1$',
        'Because $\\varphi(4) = 3$, not $2$',
        'Because $\\varphi$ is multiplicative only when both factors are prime',
      ],
      answerIndex: 0,
      explanation: 'The identity $\\varphi(mn) = \\varphi(m)\\varphi(n)$ requires $\\gcd(m, n) = 1$. Since $\\gcd(4, 6) = 2$, splitting $24 = 8 \\cdot 3$ (which are coprime) gives $\\varphi(24) = \\varphi(8)\\varphi(3) = 4 \\cdot 2 = 8$.',
    },
  },
  '5/thm-5.9': {
    whyItWorks:
      'Every integer $m \\in \\{1, \\dots, n\\}$ has some $g = \\gcd(m, n) \\mid n$. Dividing by $g$ pairs $m$ one-to-one with an integer in $\\{1, \\dots, n/g\\}$ coprime to $n/g$, so summing $\\varphi(d)$ over all divisors $d = n/g$ counts every element of $\\{1, \\dots, n\\}$ once.',
    toyExample: {
      title: 'Gauss’s Partition of {1, 2, …, 12}',
      setup: 'Sum $\\varphi(d)$ over every divisor $d \\in \\{1, 2, 3, 4, 6, 12\\}$ of $12$:',
      math: ['\\varphi(1) + \\varphi(2) + \\varphi(3) + \\varphi(4) + \\varphi(6) + \\varphi(12) = 1 + 1 + 2 + 2 + 2 + 4 = 12'],
      result: 'Each fraction $k/12$ reduces uniquely to $a/d$ in lowest terms with $d \\mid 12$, giving total $12$.',
    },
    quickCheck: {
      question: 'What is the value of $\\sum_{d \\mid 100} \\varphi(d)$?',
      options: ['$40$', '$100$', '$217$'],
      answerIndex: 1,
      explanation: 'By Gauss’s Divisor Identity (Theorem 5.9), $\\sum_{d \\mid n} \\varphi(d) = n$ for every positive integer $n$, so the sum equals $100$.',
    },
  },
  '5/thm-5.10': {
    toyExample: {
      title: 'Computing 7⁴² mod 20 via Euler’s Theorem',
      setup: 'Verify $\\gcd(7, 20) = 1$ and compute $\\varphi(20) = 20(1/2)(4/5) = 8$:',
      math: ['42 = 5(8) + 2 \\implies 7^{42} \\equiv 7^2 = 49 \\equiv 9 \\pmod{20}'],
      result: 'Dividing the exponent $42$ by $\\varphi(20) = 8$ leaves remainder $2$, giving $7^2 \\equiv 9 \\pmod{20}$.',
    },
    quickCheck: {
      question: 'Why does Euler’s Theorem fail to give $2^{\\varphi(6)} \\equiv 1 \\pmod{6}$ (in fact $2^{\\varphi(6)} = 2^2 = 4 \\not\\equiv 1 \\pmod{6}$)?',
      options: [
        'Because $6$ is composite, so Euler’s Theorem does not apply',
        'Because $\\gcd(2, 6) = 2 > 1$ violates the coprimality hypothesis',
        'Because $\\varphi(6) = 3$, not $2$',
      ],
      answerIndex: 1,
      explanation: 'Euler’s Theorem holds for composite moduli only when $\\gcd(a, n) = 1$. Here $\\varphi(6) = 2$ and $\\gcd(2, 6) = 2 > 1$, so every positive power of $2$ is even and cannot be congruent to $1 \\pmod{6}$.',
    },
  },
  '5/thm-5.13': {
    toyExample: {
      title: 'Computing C(43, 17) mod 5 via Base-5 Digits',
      setup: 'Write $43 = (133)_5$ and $17 = (032)_5$ in base $5$ (padding $17$ with a leading $0$), then multiply digitwise:',
      math: ['\\binom{43}{17} \\equiv \\binom{1}{0}\\binom{3}{3}\\binom{3}{2} = 1 \\cdot 1 \\cdot 3 = 3 \\pmod{5}'],
      result: 'Lucas’s Theorem reduces $\\binom{43}{17} \\bmod 5$ to three single-digit binomial coefficients.',
    },
    quickCheck: {
      question: 'Using Lucas’s Theorem, what is $\\binom{19}{6} \\bmod 3$? (Note $19 = (201)_3$ and $6 = (020)_3$.)',
      options: ['$0$', '$1$', '$2$'],
      answerIndex: 0,
      explanation: 'At the $3^1$ digit, $6$ has digit $2$ while $19$ has digit $0 < 2$, so the factor $\\binom{0}{2} = 0$ makes the product $0 \\pmod{3}$.',
    },
  },
  '5/thm-5.17': {
    whyItWorks:
      'Rather than multiplying component exponents $\\varphi(p_i^{e_i})$, CRT synchronizes the prime-power factors at their least common multiple $\\lambda(n) = \\operatorname{lcm}(\\lambda(p_i^{e_i}))$, giving the minimal universal exponent of $(\\mathbb{Z}/n\\mathbb{Z})^\\times$.',
    toyExample: {
      title: 'Carmichael λ(24) vs. Euler φ(24)',
      setup: 'Split $24 = 8 \\cdot 3$: $\\lambda(8) = 2$ (every odd square is $1 \\pmod{8}$) and $\\lambda(3) = 2$:',
      math: ['\\lambda(24) = \\operatorname{lcm}(2, 2) = 2 \\quad \\text{vs.} \\quad \\varphi(24) = 8'],
      result: 'Every integer coprime to $24$ satisfies $a^2 \\equiv 1 \\pmod{24}$, four times smaller than Euler’s exponent $8$.',
    },
    quickCheck: {
      question: 'What is the smallest positive exponent $m$ such that $a^m \\equiv 1 \\pmod{24}$ for all $\\gcd(a, 24) = 1$?',
      options: ['$8$', '$4$', '$2$'],
      answerIndex: 2,
      explanation: 'Since $\\lambda(24) = \\operatorname{lcm}(\\lambda(8), \\lambda(3)) = \\operatorname{lcm}(2, 2) = 2$, every residue coprime to $24$ satisfies $a^2 \\equiv 1 \\pmod{24}$.',
    },
  },
  '5/thm-5.18': {
    toyExample: {
      title: 'Constructing a New 4k + 1 Prime from {5}',
      setup: 'Take $S = \\{5\\}$ and form $N = (2 \\cdot 5)^2 + 1$:',
      math: ['N = 10^2 + 1 = 101 \\equiv 1 \\pmod{4} \\quad (\\text{a new prime outside } S)'],
      result: 'Every prime divisor $q$ of $(2P)^2 + 1$ satisfies $(2P)^2 \\equiv -1 \\pmod{q}$, forcing $q \\equiv 1 \\pmod{4}$.',
    },
    quickCheck: {
      question: 'Why must every odd prime divisor $q$ of $a^2 + 1$ satisfy $q \\equiv 1 \\pmod{4}$?',
      options: [
        'Because $a^2 + 1$ is always prime',
        'Because $a^2 \\equiv -1 \\pmod{q}$ forces $4 \\mid (q - 1)$ by Fermat’s Little Theorem',
        'Because $a^2 + 1 \\equiv 1 \\pmod{4}$ for all $a$',
      ],
      answerIndex: 1,
      explanation: 'From $a^2 \\equiv -1 \\pmod{q}$ (noting $q \\nmid a$ since $q \\mid (a^2 + 1)$), raising to $(q - 1)/2$ gives $(-1)^{(q-1)/2} \\equiv a^{q-1} \\equiv 1 \\pmod{q}$, forcing $(q - 1)/2$ to be even, i.e., $q \\equiv 1 \\pmod{4}$.',
    },
  },
  '5/def-5.2': {
    whyItWorks:
      'Fermat’s congruence $a^{n-1} \\equiv 1 \\pmod{n}$ rejects almost all composites, yet rare composites pass for one base (pseudoprimes) and even rarer ones pass for every coprime base (Carmichael numbers) because $(p - 1) \\mid (n - 1)$ holds at every prime factor of $n$.',
    toyExample: {
      title: '341 Passes Base 2 but Fails Base 3',
      setup: 'Test the smallest base-$2$ pseudoprime $341 = 11 \\cdot 31$:',
      math: [
        '2^{10} = 1024 \\equiv 1 \\pmod{341} \\implies 2^{340} \\equiv (2^{10})^{34} \\equiv 1 \\pmod{341}',
        '3^{340} \\equiv 56 \\not\\equiv 1 \\pmod{341} \\quad (\\text{base } 3 \\text{ witnesses compositeness})',
      ],
      result: '$341$ is a base-$2$ pseudoprime, not a Carmichael number; by contrast, $561 = 3 \\cdot 11 \\cdot 17$ passes every coprime base.',
    },
    quickCheck: {
      question: 'Why does testing more coprime bases $a$ fail to catch a Carmichael number like $561$?',
      options: [
        'Because $561$ is prime',
        'Because $a^{560} \\equiv 1 \\pmod{561}$ holds for every $a$ with $\\gcd(a, 561) = 1$',
        'Because only $a = 2$ ever detects composites',
      ],
      answerIndex: 1,
      explanation: 'By definition, a Carmichael number satisfies $a^{n-1} \\equiv 1 \\pmod{n}$ for every integer $a$ coprime to $n$.',
    },
  },
  '5/thm-5.3': {
    whyItWorks:
      'By CRT, $a^{n-1} \\equiv 1 \\pmod{n}$ holds for all units $a$ if and only if $n - 1$ is divisible by the group exponent of $(\\mathbb{Z}/p^k\\mathbb{Z})^\\times$ for every prime power $p^k \\parallel n$.\n\nIf $p^2 \\mid n$, then $a = 1 + n/p$ is coprime to $n$ since every prime factor of $n$ divides $n/p$. Yet $n \\mid (n/p)^2$ forces $(1 + n/p)^{n-1} \\equiv 1 - n/p \\not\\equiv 1 \\pmod{n}$, leaving precisely square-free $n$ with $(p - 1) \\mid (n - 1)$ for every $p \\mid n$.',
    toyExample: {
      title: 'Checking Korselt’s Criterion on 561 = 3 · 11 · 17',
      setup: 'Check the two Korselt conditions on $n = 561$ ($n - 1 = 560$):',
      math: [
        '\\text{Square-free: } 3 \\cdot 11 \\cdot 17 \\text{ has all exponents } 1.',
        '(3-1) = 2 \\mid 560,\\quad (11-1) = 10 \\mid 560,\\quad (17-1) = 16 \\mid 560',
      ],
      result: 'Without computing any powers, Korselt’s criterion confirms $561$ is Carmichael, while $15 = 3 \\cdot 5$ fails because $4 \\nmid 14$.',
    },
    quickCheck: {
      question: 'Which composite passes both Korselt conditions and is therefore a Carmichael number?',
      options: ['$1105 = 5 \\cdot 13 \\cdot 17$', '$495 = 3^2 \\cdot 5 \\cdot 11$', '$105 = 3 \\cdot 5 \\cdot 7$'],
      answerIndex: 0,
      explanation: '$1105 = 5 \\cdot 13 \\cdot 17$ is square-free and $4, 12, 16$ all divide $1104$. Meanwhile $495$ is divisible by $3^2$, and in $105$, $6 \\nmid 104$.',
    },
  },
  '5/thm-5.5': {
    whyItWorks:
      'For an odd prime $p$, $-1$ is a square in $\\mathbb{F}_p$ if and only if $(-1)^{(p-1)/2} \\equiv 1 \\pmod{p}$, which holds if and only if $p \\equiv 1 \\pmod{4}$.\n\nPairing $k$ with $p - k \\equiv -k$ rewrites Wilson’s congruence $(p - 1)! \\equiv -1$ as $(-1)^{(p-1)/2}\\bigl(((p - 1)/2)!\\bigr)^2 \\equiv -1 \\pmod{p}$, giving an explicit root whenever $p \\equiv 1 \\pmod{4}$.',
    toyExample: {
      title: 'Constructing a Square Root of −1 Modulo 13',
      setup: 'Since $13 \\equiv 1 \\pmod{4}$, compute $\\left(\\frac{13 - 1}{2}\\right)! = 6!$ modulo $13$:',
      math: [
        '6! = 720 = 55 \\cdot 13 + 5 \\equiv 5 \\pmod{13}',
        '5^2 = 25 = 2 \\cdot 13 - 1 \\equiv -1 \\pmod{13}',
      ],
      result: 'Both $5$ and $-5 \\equiv 8 \\pmod{13}$ square to $-1$, whereas for $p = 11 \\equiv 3 \\pmod{4}$, $(5!)^2 \\equiv 1 \\not\\equiv -1 \\pmod{11}$.',
    },
    quickCheck: {
      question: 'For which prime $p$ does $x^2 \\equiv -1 \\pmod{p}$ have no solution?',
      options: ['$p = 17$', '$p = 29$', '$p = 23$'],
      answerIndex: 2,
      explanation: '$17 \\equiv 1 \\pmod{4}$ and $29 \\equiv 1 \\pmod{4}$ have solutions, while $23 \\equiv 3 \\pmod{4}$ gives $(-1)^{11} = -1$, so $-1$ is not a square modulo $23$.',
    },
  },
  '5/def-5.6': {
    whyItWorks:
      'Restricting $\\{1, \\dots, n\\}$ to integers with $\\gcd(k, n) = 1$ selects the invertible residue classes modulo $n$. This subset is closed under multiplication and has size $\\varphi(n)$, which is the group underlying Euler’s Theorem.',
    toyExample: {
      title: 'Counting Units Modulo 12',
      setup: 'Keep the integers in $\\{1, 2, \\dots, 12\\}$ sharing no factor $2$ or $3$ with $12$:',
      math: [
        'U_{12} = \\{1, 5, 7, 11\\} \\implies \\varphi(12) = 4',
        '17 \\equiv 5,\\; -5 \\equiv 7,\\; 23 \\equiv 11 \\pmod{12} \\implies \\{1, 17, -5, 23\\} \\text{ is another RRS}',
      ],
      result: 'Any $4$ residues representing $\\{1, 5, 7, 11\\}$ form an RRS modulo $12$, and multiplying any two stays inside $U_{12}$.',
    },
    quickCheck: {
      question: 'Which set is a valid reduced residue system (RRS) modulo $8$?',
      options: ['$\\{1, 3, 5, 7\\}$', '$\\{1, 2, 3, 5\\}$', '$\\{1, 3, 5, 9\\}$'],
      answerIndex: 0,
      explanation: '$\\varphi(8) = 4$ and the four odd classes modulo $8$ are $1, 3, 5, 7$. Notice $\\{1, 3, 5, 9\\}$ repeats $9 \\equiv 1 \\pmod{8}$.',
    },
  },
  '5/lem-5.7': {
    whyItWorks:
      'Because $p$ is the sole prime divisor of $p^e$, an integer $1 \\le k \\le p^e$ fails $\\gcd(k, p^e) = 1$ if and only if $p \\mid k$. Exactly $p^{e-1}$ multiples of $p$ lie up to $p^e$, leaving $p^e - p^{e-1}$ units.',
    toyExample: {
      title: 'Counting Units in {1, …, 27}',
      setup: 'For $p^e = 3^3 = 27$, subtract the $3^2 = 9$ multiples of $3$:',
      math: ['\\varphi(27) = 27 - \\frac{27}{3} = 27 - 9 = 18 = 3^2(3 - 1)'],
      result: 'Exactly $2/3$ of the integers in $\\{1, \\dots, 27\\}$ are coprime to $27$.',
    },
    quickCheck: {
      question: 'What is $\\varphi(125)$? ($125 = 5^3$.)',
      options: ['$100$', '$25$', '$120$'],
      answerIndex: 0,
      explanation: '$\\varphi(5^3) = 5^3 - 5^2 = 125 - 25 = 100$, since only multiples of $5$ share a prime factor with $5^3$.',
    },
  },
  '5/lem-5.11': {
    whyItWorks:
      'In $\\binom{p}{k} = \\frac{p!}{k!(p-k)!}$ for $1 \\le k \\le p - 1$, the prime $p$ divides the numerator once and neither denominator factorial. Thus $p \\mid \\binom{p}{k}$ and $\\frac{1}{p}\\binom{p}{k} = \\frac{1}{k}\\binom{p-1}{k-1} \\equiv \\frac{(-1)^{k-1}}{k} \\pmod{p}$.\n\nExpanding $(1 + X)^p \\equiv 1 + X^p \\pmod{p}$ and comparing coefficients then yields both $\\binom{ap}{bp} \\equiv \\binom{a}{b} \\pmod{p}$ and $\\binom{k}{p} \\equiv \\lfloor k/p \\rfloor \\pmod{p}$.',
    toyExample: {
      title: 'Three Binomial Congruences Modulo p = 7',
      setup: 'Check the three basic congruences at $p = 7$:',
      math: [
        '\\binom{7}{3} = 35 \\equiv 0 \\pmod{7}, \\qquad \\binom{6}{3} = 20 \\equiv -1 = (-1)^3 \\pmod{7}',
        '\\binom{2 \\cdot 7}{1 \\cdot 7} = \\binom{14}{7} = 3432 = 490 \\cdot 7 + 2 \\equiv \\binom{2}{1} = 2 \\pmod{7}',
      ],
      result: 'All three congruences match their direct evaluations modulo $7$.',
    },
    quickCheck: {
      question: 'Without computing the full value, what is $\\binom{10}{4} \\bmod 11$?',
      options: ['$1$', '$-1 \\equiv 10 \\pmod{11}$', '$4$'],
      answerIndex: 0,
      explanation: 'By part (2) with $p = 11$ and $k = 4$, $\\binom{10}{4} \\equiv (-1)^4 = 1 \\pmod{11}$ (indeed $\\binom{10}{4} = 210 = 19 \\cdot 11 + 1$).',
    },
  },
  '5/thm-5.12': {
    whyItWorks:
      'By Vandermonde’s identity, $\\binom{2p}{p} - 2 = \\sum_{k=1}^{p-1} \\binom{p}{k}^2$. Each term is divisible by $p^2$ (giving Babbage’s congruence), and factoring out $p^2$ leaves $\\sum_{k=1}^{p-1} \\bigl(\\frac{1}{p}\\binom{p}{k}\\bigr)^2 \\equiv \\sum_{k=1}^{p-1} k^{-2} \\pmod{p}$, which vanishes modulo $p$ whenever $p \\ge 5$.',
    toyExample: {
      title: 'Checking Wolstenholme’s Theorem at p = 5',
      setup: 'Compute $\\binom{10}{5}$ and the numerator of $H_4$ modulo powers of $5$:',
      math: [
        '\\binom{10}{5} = 252 = 2 \\cdot 125 + 2 \\equiv 2 \\pmod{5^3}',
        'H_4 = 1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} = \\frac{25}{12} \\implies 5^2 \\mid 25',
      ],
      result: 'At $p = 3$ the congruence stops at $p^2$: $\\binom{6}{3} = 20 \\equiv 2 \\pmod{9}$, whereas $20 \\not\\equiv 2 \\pmod{27}$.',
    },
    quickCheck: {
      question: 'For which prime $p$ does Babbage’s congruence $\\binom{2p}{p} \\equiv 2 \\pmod{p^2}$ hold while Wolstenholme’s $\\pmod{p^3}$ fails?',
      options: ['$p = 3$', '$p = 5$', '$p = 7$'],
      answerIndex: 0,
      explanation: 'For $p = 3$, $\\binom{6}{3} = 20 \\equiv 2 \\pmod{9}$ holds, whereas modulo $27$ we have $20 \\not\\equiv 2$. Every prime $p \\ge 5$ satisfies the congruence modulo $p^3$.',
    },
  },
  '5/lem-5.14': {
    whyItWorks:
      'Because $\\mathbb{F}_p$ is a field, every nonzero element $1, \\dots, p - 1$ is a root of $X^{p-1} - 1$, so it splits completely into linear factors. When $(p - 1) \\nmid k$, write $k = q(p - 1) + r$ with $1 \\le r \\le p - 2$.\n\nSince $X^r - 1$ has at most $r < p - 1$ roots in $\\mathbb{F}_p^\\times$, some unit $c$ satisfies $c^k \\equiv c^r \\not\\equiv 1 \\pmod{p}$. Multiplying by $c$ permutes $\\mathbb{F}_p^\\times$ and gives $c^k S_k \\equiv S_k \\pmod{p}$, forcing $S_k \\equiv 0 \\pmod{p}$.',
    toyExample: {
      title: 'Power Sums Modulo 5',
      setup: 'Sum $1^k + 2^k + 3^k + 4^k$ modulo $p = 5$ for $k = 2$ ($4 \\nmid 2$) and $k = 4$ ($4 \\mid 4$):',
      math: [
        '1^2 + 2^2 + 3^2 + 4^2 = 30 \\equiv 0 \\pmod{5}',
        '1^4 + 2^4 + 3^4 + 4^4 = 1 + 16 + 81 + 256 = 354 \\equiv 4 \\equiv -1 \\pmod{5}',
      ],
      result: 'Only exponents divisible by $p - 1 = 4$ avoid cancellation and sum to $-1 \\pmod{5}$.',
    },
    quickCheck: {
      question: 'What is $1^5 + 2^5 + 3^5 + 4^5 + 5^5 + 6^5 \\bmod 7$?',
      options: ['$0$', '$6 \\equiv -1 \\pmod{7}$', '$1$'],
      answerIndex: 0,
      explanation: 'Since $p - 1 = 6$ does not divide $5$, the Power Sum Lemma gives $S_5 \\equiv 0 \\pmod{7}$.',
    },
  },
  '5/lem-5.15': {
    whyItWorks:
      'Split $n$ into prime powers $p^e \\parallel n$. Whenever $p \\mid a$, we have $a^k \\equiv 0 \\pmod{p^e}$ once $k \\ge e$, and $e \\le \\varphi(p^e) \\le \\varphi(n)$ holds for every prime power, with $e = \\varphi(p^e)$ only at $2$ and $4$.\n\nWhenever $p \\nmid a$, Euler’s Theorem makes $a^k \\pmod{p^e}$ cycle with period dividing $\\varphi(n)$. Combining both cases via CRT, $a^k \\pmod{n}$ is periodic with period $\\varphi(n)$ for all $k \\ge \\varphi(n)$.',
    toyExample: {
      title: 'Reducing 6^k Modulo 20 Without Coprimality',
      setup: 'Here $n = 20 = 4 \\cdot 5$, $\\varphi(20) = 8$, and $\\gcd(6, 20) = 2 > 1$. Track $6^k \\bmod 20$:',
      math: [
        '6^1 \\equiv 6,\\; 6^2 \\equiv 16,\\; 6^3 \\equiv 16, \\dots \\quad (\\text{pre-period ends by step } 2 \\le 8)',
        '6^{100} \\equiv 6^{8 + (100 \\bmod 8)} = 6^{12} \\equiv 16 \\pmod{20}',
      ],
      result: 'Adding the offset $\\varphi(20) = 8$ keeps the reduced exponent inside the periodic cycle rather than falling back onto the $k = 0$ or $k = 1$ pre-period.',
    },
    quickCheck: {
      question: 'Using the Universal Reduction Formula, $2^k \\equiv 2^{8 + (k \\bmod 8)} \\pmod{20}$ is guaranteed to hold for:',
      options: [
        'Every integer $k \\ge 1$',
        'Every integer $k \\ge \\varphi(20) = 8$',
        'No integer $k$, because $\\gcd(2, 20) = 2 > 1$',
      ],
      answerIndex: 1,
      explanation: 'At $k = 1$, $2^1 = 2$ is still in the pre-period because $2^9 = 512 \\equiv 12 \\pmod{20}$. For every $k \\ge \\varphi(20) = 8$, the exponent reduction is valid.',
    },
  },
  '5/lem-5.16': {
    whyItWorks:
      'Pairing each unit $a$ with its inverse $a^{-1}$ cancels every element of order $> 2$ from $P_n$, leaving only the product of the $2$-torsion subgroup $S_n = \\{x : x^2 \\equiv 1 \\pmod{n}\\}$.\n\nFor $n \\ge 3$, the $2^t$ elements of $S_n$ form $2^{t-1}$ pairs $\\{x, -x\\}$, each multiplying to $-1$. Hence $P_n \\equiv (-1)^{2^{t-1}}$ is $-1$ when $t = 1$ (meaning $n \\in \\{4, p^k, 2p^k\\}$, plus $n = 2$) and $+1$ whenever $t \\ge 2$.',
    toyExample: {
      title: 'Product of Units Mod 10 vs. Mod 8',
      setup: 'Multiply all units modulo $10 = 2 \\cdot 5$ (cyclic) and modulo $8$ (non-cyclic):',
      math: [
        'U_{10}:\\; 1 \\cdot 3 \\cdot 7 \\cdot 9 = 189 \\equiv 9 \\equiv -1 \\pmod{10}',
        'U_{8}:\\; 1 \\cdot 3 \\cdot 5 \\cdot 7 = 105 \\equiv +1 \\pmod{8}',
      ],
      result: 'Modulo $8$ there are four square roots of $1$ ($\\pm 1$ and $\\pm 3$), so the pairs multiply to $(-1)(-1) = +1$.',
    },
    quickCheck: {
      question: 'What is the product of all integers $1 \\le a \\le 15$ with $\\gcd(a, 15) = 1$ modulo $15$?',
      options: ['$1$', '$-1 \\equiv 14 \\pmod{15}$', '$0$'],
      answerIndex: 0,
      explanation: '$15 = 3 \\cdot 5$ has two distinct odd prime factors and is not of the form $2, 4, p^k,$ or $2p^k$, so Gauss’s generalization of Wilson’s Theorem gives $P_{15} \\equiv +1 \\pmod{15}$.',
    },
  },
  '5/we-5.18': {
    whyItWorks:
      'Because $\\gcd(7, 100) = 1$, Euler’s Theorem gives $7^{40} \\equiv 1 \\pmod{100}$ and Carmichael’s function sharpens this to $7^{20} \\equiv 1 \\pmod{100}$ (in fact $7^4 = 2401 \\equiv 1 \\pmod{100}$). Thus the base congruence depends only on the upper exponent modulo $20$ (or $4$), which we evaluate recursively.',
    toyExample: {
      title: 'Alternative Check of 7^(7^7) mod 100 via λ(100) = 20',
      setup: 'Instead of Euler’s $\\varphi(100) = 40$, Carmichael’s $\\lambda(100) = 20$ (with $7^4 \\equiv 1 \\pmod{20}$) cuts the exponent modulus in half:',
      math: [
        '7^7 \\bmod 20:\\; 7^4 \\equiv 1 \\pmod{20} \\implies 7^7 \\equiv 7^3 = 343 \\equiv 3 \\pmod{20}',
        '7^{7^7} \\equiv 7^3 = 343 \\equiv 43 \\pmod{100}',
      ],
      result: 'Never reduce the upper exponent modulo $100$: bases reduce modulo $100$, while exponents reduce modulo $\\varphi(100) = 40$ (or $\\lambda(100) = 20$).',
    },
    quickCheck: {
      question: 'When reducing $7^{7^{7^7}} \\pmod{100}$, which modulus governs the exponent $7^{7^7}$?',
      options: ['$100$', '$40$ (or $\\lambda(100) = 20$)', '$10$'],
      answerIndex: 1,
      explanation: 'Since $\\gcd(7, 100) = 1$, we have $7^{\\varphi(100)} = 7^{40} \\equiv 1 \\pmod{100}$ (and $\\lambda(100) = 20$), so the exponent reduces modulo $40$ or $20$, not modulo $100$.',
    },
  },
  '5/thm-5.19': {
    toyExample: {
      title: 'Certifying n = 97 Is Prime via Proth’s Test',
      setup: 'Write $97 = 3 \\cdot 2^5 + 1$ ($k = 3 < 2^5 = 32$, so $F = 32 > \\sqrt{97}$) and compute $5^{48} \\bmod 97$ by repeated squaring:',
      math: [
        '5^3 = 125 \\equiv 28,\\quad 5^6 \\equiv 28^2 \\equiv 8,\\quad 5^{12} \\equiv 64,\\quad 5^{24} \\equiv 22,\\quad 5^{48} \\equiv 22^2 = 484 \\equiv -1 \\pmod{97}',
      ],
      result: 'Because $5^{(97-1)/2} \\equiv -1 \\pmod{97}$ and $3 < 2^5$, Proth’s test certifies that $97$ is prime without trial division.',
    },
    quickCheck: {
      question: 'In Pocklington’s partial-factorization theorem ($n - 1 = FR$ with $F > \\sqrt{n}$), why is $\\gcd(a^{(n-1)/q} - 1, n) = 1$ required instead of merely $a^{(n-1)/q} \\not\\equiv 1 \\pmod{n}$?',
      options: [
        'To ensure $a^{(n-1)/q} \\not\\equiv 1 \\pmod{p}$ for every prime factor $p \\mid n$, forcing $F \\mid (p - 1)$',
        'Because $a^{(n-1)/q} - 1$ might be negative',
        'To force $n$ to be even',
      ],
      answerIndex: 0,
      explanation: 'Having $a^{(n-1)/q} \\not\\equiv 1 \\pmod{n}$ still permits $a^{(n-1)/q} \\equiv 1 \\pmod{p}$ for one prime divisor $p \\mid n$ while failing modulo another; requiring $\\gcd(a^{(n-1)/q} - 1, n) = 1$ rules out every prime $p \\mid n$ at once.',
    },
  },
  '5/thm-5.20': {
    toyExample: {
      title: 'Exposing Carmichael Number 561 with Base a = 2',
      setup: 'Factor $561 - 1 = 560 = 2^4 \\cdot 35$ ($h = 4, m = 35$) and repeatedly square $2^{35} \\bmod 561$:',
      math: [
        '2^{35} \\equiv 263 \\xrightarrow{\\text{sq}} 2^{70} \\equiv 166 \\xrightarrow{\\text{sq}} 2^{140} \\equiv 67 \\xrightarrow{\\text{sq}} 2^{280} \\equiv 1 \\pmod{561}',
        '67 \\not\\equiv \\pm 1 \\pmod{561} \\implies \\gcd(67 - 1, 561) = \\gcd(66, 561) = 33',
      ],
      result: 'Although $561$ passes Fermat’s test for every coprime base, base $2$ hits the nontrivial square root $67$ of $1$ and splits $561 = 33 \\cdot 17$.',
    },
    quickCheck: {
      question: 'For odd $n$ with $n - 1 = 2^h m$ ($m$ odd) and $\\gcd(a, n) = 1$, suppose $a^m \\not\\equiv 1 \\pmod{n}$ and the squaring chain reaches $x^2 \\equiv 1 \\pmod{n}$ from $x = 67 \\not\\equiv \\pm 1 \\pmod{n}$. What does this prove?',
      options: [
        '$n$ is composite, and $\\gcd(x - 1, n)$ is a nontrivial factor of $n$',
        '$n$ is prime if $a^{n-1} \\equiv 1 \\pmod{n}$',
        '$n$ must be a prime power $p^k$',
      ],
      answerIndex: 0,
      explanation: 'Modulo a prime $p$, $x^2 \\equiv 1 \\pmod{p}$ has only the two roots $\\pm 1$ (Lem 4.15). Any $x \\not\\equiv \\pm 1$ with $x^2 \\equiv 1 \\pmod{n}$ satisfies $n \\mid (x - 1)(x + 1)$ with $n \\nmid (x \\pm 1)$, so Theorem 1.8(d) yields a nontrivial factor $1 < \\gcd(x - 1, n) < n$.',
    },
  },
  '5/we-5.17': {
    toyExample: {
      title: 'Checking 42 | (n⁷ − n) Prime by Prime at n = 2 and n = 3',
      setup: 'Factor $42 = 2 \\cdot 3 \\cdot 7$ and verify $(p - 1) \\mid 6$ for each prime $p \\in \\{2, 3, 7\\}$:',
      math: [
        'n = 2:\\; 2^7 - 2 = 126 = 3 \\cdot 42; \\qquad n = 3:\\; 3^7 - 3 = 2184 = 52 \\cdot 42',
        'p \\in \\{2, 3, 7\\} \\implies (p - 1) \\in \\{1, 2, 6\\} \\mid (7 - 1) \\implies n^7 \\equiv n \\pmod{p}',
      ],
      result: 'Because $2, 3, 7$ are pairwise coprime, CRT merges the three congruences into $42 \\mid (n^7 - n)$ for every integer $n$.',
    },
    quickCheck: {
      question: 'Using the exact same FLT + CRT method, what is the largest positive integer $M$ that divides $n^5 - n$ for every integer $n$?',
      options: ['$10$', '$30$', '$60$'],
      answerIndex: 1,
      explanation: 'Testing $n = 2$ gives $2^5 - 2 = 30 = 2 \\cdot 3 \\cdot 5$, capping $M \\mid 30$. Conversely, $p - 1 \\in \\{1, 2, 4\\}$ all divide $5 - 1 = 4$, so $2, 3, 5$ each divide $n^5 - n$, yielding $M = 30$.',
    },
  },
  '5/we-5.19': {
    toyExample: {
      title: 'Odd-Square Folding for p = 5 and p = 7',
      setup: 'Verify $1^2 \\cdot 3^2 \\cdots (p - 2)^2 \\equiv (-1)^{(p+1)/2} \\pmod{p}$ directly on two small odd primes:',
      math: [
        'p = 5:\\; 1^2 \\cdot 3^2 = 9 \\equiv -1 = (-1)^{(5+1)/2} \\pmod{5}',
        'p = 7:\\; 1^2 \\cdot 3^2 \\cdot 5^2 = 225 = 32 \\cdot 7 + 1 \\equiv +1 = (-1)^{(7+1)/2} \\pmod{7}',
      ],
      result: 'Replacing each even factor $2k$ in $(p - 1)!$ with $-(p - 2k)$ flips $(p - 1)/2$ signs and turns Wilson’s $-1$ into $(-1)^{(p+1)/2}$.',
    },
    quickCheck: {
      question: 'For an odd prime $p$, what is the congruence class of the product of even squares $2^2 \\cdot 4^2 \\cdots (p - 1)^2 \\pmod{p}$?',
      options: [
        '$(-1)^{(p+1)/2} \\pmod{p}$ (the exact same residue as the odd squares)',
        '$-(-1)^{(p+1)/2} \\pmod{p}$ (opposite sign)',
        '$1 \\pmod{p}$ for every odd prime $p$',
      ],
      answerIndex: 0,
      explanation: 'Each even residue $2k$ equals $-(p - 2k) \\pmod{p}$, so squaring removes the minus sign: $(2k)^2 \\equiv (p - 2k)^2 \\pmod{p}$, giving the exact same product as the odd squares.',
    },
  },
  '5/we-5.20': {
    toyExample: {
      title: 'Orthogonal CRT Check on (m, n) = (3, 4)',
      setup: 'Since $\\gcd(3, 4) = 1$, $\\varphi(4) = 2$, and $\\varphi(3) = 2$, evaluate $3^{\\varphi(4)} + 4^{\\varphi(3)} \\bmod 12$:',
      math: [
        '3^2 + 4^2 = 9 + 16 = 25 = 2 \\cdot 12 + 1 \\equiv 1 \\pmod{12}',
        '\\bmod 3:\\; 0 + 1 \\equiv 1; \\qquad \\bmod 4:\\; 1 + 0 \\equiv 1',
      ],
      result: 'Each modulus annihilates its own base while Euler’s Theorem turns the other power into $1$.',
    },
    quickCheck: {
      question: 'Why does $m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 1 \\pmod{mn}$ fail when $\\gcd(m, n) = d > 1$?',
      options: [
        'Because $d$ divides both $m^{\\varphi(n)}$ and $n^{\\varphi(m)}$, so their sum is divisible by $d$ and can never be $\\equiv 1 \\pmod{d}$',
        'Because $\\varphi(m)$ is odd when $\\gcd(m, n) > 1$',
        'Because $mn$ is even',
      ],
      answerIndex: 0,
      explanation: 'When $d = \\gcd(m, n) > 1$, we have $m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 0 + 0 = 0 \\not\\equiv 1 \\pmod{d}$, so the congruence fails right at modulus $d$.',
    },
  },
  '5/we-5.21': {
    toyExample: {
      title: 'Watch the Period-5 Cycle of 6^k mod 100 Lock onto 76',
      setup: 'Compute $6^k \\bmod 100$ for $k = 1, 2, 3, 4, 5, 6$:',
      math: [
        '6^1 = 06,\\; 6^2 = 36,\\; 6^3 \\equiv 16,\\; 6^4 \\equiv 96,\\; 6^5 \\equiv \\mathbf{76},\\; 6^6 \\equiv 56 \\pmod{100}',
        '6^5 \\equiv 0 \\pmod{4},\\; 6^5 \\equiv 1 \\pmod{25} \\implies 6^{2025} = (6^5)^{405} \\equiv 76 \\pmod{100}',
      ],
      result: 'Notice $6^0 = 1$ never reappears because $6$ is not invertible mod $100$; instead $76$ acts as the cycle’s idempotent identity ($76^2 = 5776 \\equiv 76 \\pmod{100}$).',
    },
    quickCheck: {
      question: 'Why does $6^{40} \\equiv 1 \\pmod{100}$ FAIL even though $\\varphi(100) = 40$?',
      options: [
        'Because $\\gcd(6, 100) = 2 > 1$, so $6^k$ is always even and can never be congruent to $1 \\pmod{100}$',
        'Because $40$ is not prime',
        'Because $6^{40} \\equiv 0 \\pmod{100}$',
      ],
      answerIndex: 0,
      explanation: 'Euler’s Theorem requires $\\gcd(a, n) = 1$; here $4 \\mid 6^{40}$ while $6^{40} \\equiv 1 \\pmod{25}$, so $6^{40} \\equiv 76 \\pmod{100}$, not $1$.',
    },
  },
  '5/we-5.22': {
    toyExample: {
      title: 'Base-3 Digit Test on C(11, 5) mod 3 and Row 7 of Pascal',
      setup: 'Convert $11$ and $5$ to base $3$ and inspect binary digits of $n = 7$:',
      math: [
        '11 = (102)_3,\\; 5 = (012)_3 \\implies \\binom{11}{5} \\equiv \\binom{1}{0}\\binom{0}{1}\\binom{2}{2} = 0 \\pmod{3} \\;\\bigl(462 = 3 \\cdot 154\\bigr)',
        'n = 7 = (111)_2:\\; \\text{row } 7 = (1, 7, 21, 35, 35, 21, 7, 1) \\text{ (all } 2^3 = 8 \\text{ entries odd!})',
      ],
      result: 'A single position where the lower base-$p$ digit exceeds the upper digit forces $\\binom{n}{m} \\equiv 0 \\pmod{p}$ immediately.',
    },
    quickCheck: {
      question: 'Using Lucas’s Theorem modulo $2$, how many entries in row $n = 10$ of Pascal’s triangle ($\\binom{10}{0}, \\dots, \\binom{10}{10}$) are odd?',
      options: ['$2$', '$4$', '$8$'],
      answerIndex: 1,
      explanation: 'Since $10 = (1010)_2$ has $S_2(10) = 2$ ones in binary, each $1$-bit offers $2$ choices ($0$ or $1$) for the corresponding bit of $k$ while $0$-bits force $0$, yielding $2^2 = 4$ odd entries.',
    },
  },
  '5/we-5.23': {
    toyExample: {
      title: 'Testing Smallest Prime Factor on n = 15 for 2ⁿ − 1',
      setup: 'Take $n = 15 = 3 \\cdot 5$. Its smallest prime factor is $p = 3$:',
      math: [
        '\\gcd(15,\\; 3 - 1) = \\gcd(15, 2) = 1 \\implies \\text{if } 3 \\mid (2^{15} - 1),\\; \\text{then } 2^1 \\equiv 1 \\pmod{3} \\;(\\text{impossible!})',
        '\\text{Check: } 2^{15} - 1 = 32767 = 3 \\cdot 10922 + 1 \\equiv 1 \\pmod{3}',
      ],
      result: 'For any $n > 1$, the smallest prime $p \\mid n$ satisfies $\\gcd(n, p - 1) = 1$, forcing $2 \\equiv 1 \\pmod{p}$ and ruling out $n \\mid (2^n - 1)$.',
    },
    quickCheck: {
      question: 'Why does the exact same smallest-prime proof fail to rule out $n \\mid (3^n - 1)$ for all $n > 1$?',
      options: [
        'Because $3^n - 1$ is even, so $p = 2$ can divide $n$ and $3 \\equiv 1 \\pmod{2}$ produces no contradiction (indeed $n = 2$ divides $3^2 - 1 = 8$)',
        'Because Fermat’s Little Theorem does not apply to base $3$',
        'Because $\\gcd(n, p - 1)$ can exceed $1$ for the smallest prime factor $p$ of $n$',
      ],
      answerIndex: 0,
      explanation: 'At the smallest prime $p \\mid n$, we still get $3^1 \\equiv 1 \\pmod{p}$, which forces $p \\mid (3 - 1) = 2$, so $p = 2$ works (for example $n = 2, 4, 8$).',
    },
  },
};
