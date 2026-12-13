import type { LearningAidEntry } from '../learningAids';

export const CH03_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 3: RADIX REPRESENTATIONS & DIGIT ARITHMETIC
  // =========================================================================
  '3/bridge-3.0': {
    toyExample: {
      title: 'Test 7, 11, and 13 on 14,028 in One Move',
      setup: 'Split $14,028$ into 3-digit base-$1000$ blocks and alternate signs:',
      math: ['28 - 14 = 14 \\implies 7 \\mid 14 \\;(\\checkmark), \\quad 11 \\nmid 14 \\;(\\times), \\quad 13 \\nmid 14 \\;(\\times)'],
      result: 'One single subtraction $28 - 14 = 14$ tests divisibility by $7, 11,$ and $13$ simultaneously!',
    },
    quickCheck: {
      question: 'In base $b = 12$, what does the sum of digits of $n$ determine?',
      options: [
        '$n \\bmod 12$',
        '$n \\bmod 11$',
        '$n \\bmod 13$',
      ],
      answerIndex: 1,
      explanation: 'Since $12 \\equiv 1 \\pmod{11}$, every power $12^k \\equiv 1 \\pmod{11}$, so $(d_k \\dots d_0)_{12} \\equiv \\sum d_i \\pmod{11}$.',
    },
  },
  '3/bridge-3.1': {
    toyExample: {
      title: 'Verify gcd(R_4, R_6) = R_2',
      setup: 'Compare $R_4 = 1111$ and $R_6 = 111111$ using the index-GCD rule:',
      math: ['\\gcd(4, 6) = 2 \\implies \\gcd(1111, 111111) = R_2 = 11'],
      result: 'Check: $1111 = 11 \\cdot 101$ and $111111 = 11 \\cdot 10101$, and $\\gcd(101, 10101) = \\gcd(101, 1) = 1$!',
    },
    quickCheck: {
      question: 'Can the 6-digit repunit $R_6 = 111111$ be prime?',
      options: [
        'Yes, because its digits are all $1$',
        'No, because $6$ is composite ($R_2 = 11$ and $R_3 = 111$ both divide $R_6$)',
        'Only if tested up to $\\sqrt{111111}$',
      ],
      answerIndex: 1,
      explanation: 'Whenever $d \\mid n$, $R_d \\mid R_n$. Since $2 \\mid 6$ and $3 \\mid 6$, $111111$ factors cleanly as $111 \\cdot 1001 = 11 \\cdot 10101$.',
    },
  },
  '3/thm-3.1': {
    whyItWorks:
      'Repeatedly dividing by $b$ strips off the units digit as a unique remainder in $\\{0, \\dots, b - 1\\}$ and shrinks the integer strictly, guaranteeing both existence and uniqueness of the base-$b$ expansion.',
    toyExample: {
      title: 'Convert 45 to Base 2 by Repeated Division',
      setup: 'Divide $45$ by $2$ repeatedly and read the remainders bottom-to-top:',
      math: ['45 \\to 22\\text{ R }1 \\to 11\\text{ R }0 \\to 5\\text{ R }1 \\to 2\\text{ R }1 \\to 1\\text{ R }0 \\to 0\\text{ R }1 \\implies (101101)_2'],
      result: 'Check: $32 + 8 + 4 + 1 = 45$!',
    },
    quickCheck: {
      question: 'How many digits does $b^k$ have when written in base $b$?',
      options: ['$k$ digits', '$k + 1$ digits', '$b$ digits'],
      answerIndex: 1,
      explanation: '$b^k = (1\\underbrace{00\\dots 0}_{k})_b$ has $1$ followed by $k$ zeros, which is $k + 1$ digits (just like $10^3 = 1000$ has $4$ digits).',
    },
  },
  '3/thm-3.8': {
    whyItWorks:
      'Every place value $10^k$ leaves remainder $1$ mod $9$ (and mod $3$) and alternates $+1, -1$ mod $11$, collapsing huge decimal numbers to tiny digit sums.',
    toyExample: {
      title: 'Casting Out Nines on 84,735',
      setup: 'Sum the digits of $84,735$ modulo $9$ and alternate signs modulo $11$:',
      math: ['8 + 4 + 7 + 3 + 5 = 27 \\equiv 0 \\pmod{9}, \\qquad 5 - 3 + 7 - 4 + 8 = 13 \\equiv 2 \\pmod{11}'],
      result: 'So $9 \\mid 84735$, while $84735 \\equiv 2 \\pmod{11}$ (not divisible by $11$)!',
    },
    quickCheck: {
      question: 'Which digit $d$ makes the 5-digit number $47d25$ divisible by $9$?',
      options: ['$d = 0$', '$d = 9$', 'Both $d = 0$ and $d = 9$'],
      answerIndex: 2,
      explanation: 'The known digits sum to $4 + 7 + 2 + 5 = 18 \\equiv 0 \\pmod{9}$, so $d \\equiv 0 \\pmod{9}$ allows BOTH $d = 0$ and $d = 9$!',
    },
  },
  '3/lem-3.11': {
    whyItWorks:
      'Since $R_n = (b^n - 1)/(b - 1)$, every algebraic divisibility law for $b^n - 1$ carries straight over to repunits: chopping a long string of $1$s into equal blocks literally factors out the shorter block.',
    toyExample: {
      title: 'Instant Factorization of R_8',
      setup: 'Use $8 = 2 \\cdot 4$ to split $R_8 = 11111111$ into blocks:',
      math: ['11111111 = 1111 \\cdot 10001 = 11 \\cdot 101 \\cdot 10001'],
      result: 'Every divisor of $8$ ($2$ and $4$) hands you an explicit block factorization immediately!',
    },
    quickCheck: {
      question: 'What is $\\gcd(R_{10}, R_{15})$ in base $10$?',
      options: ['$R_5 = 11111$', '$R_1 = 1$', '$R_3 = 111$'],
      answerIndex: 0,
      explanation: 'Since $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$ and $\\gcd(10, 15) = 5$, the GCD is $R_5 = 11111$.',
    },
  },
};
