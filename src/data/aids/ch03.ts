import type { LearningAidEntry } from '../learningAids';

export const CH03_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 3: RADIX REPRESENTATIONS & DIGIT ARITHMETIC
  // =========================================================================
  '3/bridge-3.0': {
    toyExample: {
      title: 'Testing 7, 11, and 13 on 14,028 at Once',
      setup: 'Split $14,028$ into $3$-digit base-$1000$ blocks and alternate signs:',
      math: ['28 - 14 = 14 \\implies 7 \\mid 14 \\;(\\checkmark), \\quad 11 \\nmid 14 \\;(\\times), \\quad 13 \\nmid 14 \\;(\\times)'],
      result: 'A single subtraction $28 - 14 = 14$ determines divisibility by $7, 11,$ and $13$ at the same time.',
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
      title: 'Verifying gcd(R₄, R₆) = R₂',
      setup: 'Compare $R_4 = 1111$ and $R_6 = 111111$ using the index-GCD identity:',
      math: ['\\gcd(4, 6) = 2 \\implies \\gcd(1111, 111111) = R_2 = 11'],
      result: 'Checking directly gives $1111 = 11 \\cdot 101$ and $111111 = 11 \\cdot 10101$, with $\\gcd(101, 10101) = \\gcd(101, 1) = 1$.',
    },
    quickCheck: {
      question: 'Can the 6-digit repunit $R_6 = 111111$ be prime?',
      options: [
        'Yes, because its digits are all $1$',
        'No, because $6$ is composite ($R_2 = 11$ and $R_3 = 111$ both divide $R_6$)',
        'Only if tested up to $\\sqrt{111111}$',
      ],
      answerIndex: 1,
      explanation: 'Whenever $d \\mid n$, we have $R_d \\mid R_n$. Since $2 \\mid 6$ and $3 \\mid 6$, $111111$ factors as $111 \\cdot 1001 = 11 \\cdot 10101$.',
    },
  },
  '3/thm-3.1': {
    whyItWorks:
      'Repeatedly dividing by $b$ extracts the units digit as a unique remainder in $\\{0, \\dots, b - 1\\}$ and strictly reduces the quotient, which gives both existence and uniqueness of the base-$b$ expansion.',
    toyExample: {
      title: 'Converting 45 to Base 2 by Repeated Division',
      setup: 'Divide $45$ by $2$ repeatedly and read the remainders from bottom to top:',
      math: ['45 \\to 22\\text{ R }1 \\to 11\\text{ R }0 \\to 5\\text{ R }1 \\to 2\\text{ R }1 \\to 1\\text{ R }0 \\to 0\\text{ R }1 \\implies (101101)_2'],
      result: 'Evaluating back in decimal gives $32 + 8 + 4 + 1 = 45$.',
    },
    quickCheck: {
      question: 'How many digits does $b^k$ have when written in base $b$?',
      options: ['$k$ digits', '$k + 1$ digits', '$b$ digits'],
      answerIndex: 1,
      explanation: '$b^k = (1\\underbrace{00\\dots 0}_{k})_b$ consists of $1$ followed by $k$ zeros, which is $k + 1$ digits (just as $10^3 = 1000$ has $4$ digits).',
    },
  },
  '3/thm-3.8': {
    whyItWorks:
      'Every decimal test reduces $10$ (or $10^2, 10^3$) modulo a divisor where the base collapses to $0, 1,$ or $-1$: $10 \\equiv 1 \\pmod 9$, $10 \\equiv -1 \\pmod{11}$, $10^3 \\equiv -1 \\pmod{1001 = 7 \\cdot 11 \\cdot 13}$, and $10^3 \\equiv 1 \\pmod{999 = 27 \\cdot 37}$.',
    toyExample: {
      title: 'Testing 84,735 Modulo 9, 11, 7, and 13',
      setup: 'Use digit sums for $9$ and $11$, and the $3$-digit alternating block rule $B_0 - B_1$ for $7, 11,$ and $13$:',
      math: [
        'S = 8 + 4 + 7 + 3 + 5 = 27 \\equiv 0 \\pmod{9}, \\qquad S_{\\text{alt}} = 5 - 3 + 7 - 4 + 8 = 13 \\equiv 2 \\pmod{11}',
        'B_0 - B_1 = 735 - 84 = 651 = 7 \\cdot 93 = 13 \\cdot 50 + 1 \\implies 7 \\mid 84735,\\; 84735 \\equiv 1 \\pmod{13}',
      ],
      result: 'Thus $9 \\mid 84735$ and $7 \\mid 84735$, while $84735 \\equiv 2 \\pmod{11}$ (also confirmed by $651 = 11 \\cdot 59 + 2$) and $84735 \\equiv 1 \\pmod{13}$.',
    },
    quickCheck: {
      question: 'Which digit $d$ makes the 5-digit number $47d25$ divisible by $9$?',
      options: ['$d = 0$', '$d = 9$', 'Both $d = 0$ and $d = 9$'],
      answerIndex: 2,
      explanation: 'The known digits sum to $4 + 7 + 2 + 5 = 18 \\equiv 0 \\pmod{9}$, so $d \\equiv 0 \\pmod{9}$ permits both $d = 0$ and $d = 9$.',
    },
  },
  '3/lem-3.11': {
    whyItWorks:
      'Because $R_n = (b^n - 1)/(b - 1)$, algebraic divisibility laws for $b^n - 1$ carry directly to repunits: partitioning $dk$ ones into $k$ equal blocks of length $d$ factors out $R_d$, and subtracting shifted repunits runs the Euclidean algorithm on the indices.',
    toyExample: {
      title: 'Block Factorization of R₈',
      setup: 'Use $8 = 2 \\cdot 4$ to split $R_8 = 11111111$ into equal blocks:',
      math: ['11111111 = 1111 \\cdot 10001 = 11 \\cdot 101 \\cdot 10001'],
      result: 'Each divisor $d \\mid 8$ ($d = 2$ and $d = 4$) yields a corresponding block factor $R_d \\mid R_8$.',
    },
    quickCheck: {
      question: 'What is $\\gcd(R_{10}, R_{15})$ in base $10$?',
      options: ['$R_5 = 11111$', '$R_1 = 1$', '$R_3 = 111$'],
      answerIndex: 0,
      explanation: 'Since $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$ and $\\gcd(10, 15) = 5$, the greatest common divisor is $R_5 = 11111$.',
    },
  },
  '3/def-3.2': {
    whyItWorks:
      'Fixing an integer base $b \\ge 2$ writes every sum $\\sum_{i=0}^k d_i b^i$ concisely as the digit string $(d_k \\dots d_0)_b$, and requiring a nonzero leading digit $d_k \\ge 1$ makes the digit length unambiguous.',
    toyExample: {
      title: 'Representations of 100 in Bases 7 and 2',
      setup: 'Write $100$ in bases $7$ and $2$ by repeated Euclidean division:',
      math: ['100 = 2\\cdot 7^2 + 0\\cdot 7 + 2 = (202)_7, \\qquad 100 = 64 + 32 + 4 = (1100100)_2'],
      result: 'The same integer $100$ takes $3$ digits in base $10$ and base $7$, and $7$ digits in base $2$.',
    },
    quickCheck: {
      question: 'In base $b = 16$, what integer does $(1A)_{16}$ denote (where $A = 10$)?',
      options: ['$26$', '$17$', '$32$'],
      answerIndex: 0,
      explanation: '$(1A)_{16} = 1 \\cdot 16 + 10 = 26$.',
    },
  },
  '3/thm-3.3': {
    whyItWorks:
      'A $d$-digit base-$b$ integer satisfies $b^{d-1} \\le N < b^d$. Taking $\\log_b$ yields $d - 1 \\le \\log_b N < d$, which gives $d = \\lfloor \\log_b N \\rfloor + 1$ and squeezes $D_b(a^n)/n$ to $\\log_b a$.',
    toyExample: {
      title: 'Digit Count of 2¹⁰ in Base 10 and Base 3',
      setup: 'Apply $D_b(N) = \\lfloor \\log_b N \\rfloor + 1$ to $N = 2^{10} = 1024$:',
      math: ['D_{10}(1024) = \\lfloor \\log_{10} 1024 \\rfloor + 1 = 3 + 1 = 4, \\qquad 3^6 = 729 \\le 1024 < 2187 = 3^7 \\implies D_3(1024) = 7'],
      result: 'Bracketing $N$ between consecutive powers $b^k \\le N < b^{k+1}$ gives the exact digit count directly.',
    },
    quickCheck: {
      question: 'What is $\\lim_{n \\to \\infty} D_2(10^n) / n$?',
      options: ['$\\log_2 10 \\approx 3.3219$', '$10$', '$\\log_{10} 2$'],
      answerIndex: 0,
      explanation: 'Theorem 3.3(b) gives $\\lim_{n\\to\\infty} D_b(a^n)/n = \\log_b a = \\log_2 10$, so each decimal digit takes about $3.32$ binary bits.',
    },
  },
  '3/def-3.4': {
    whyItWorks:
      'Splitting $x = \\lfloor x \\rfloor + \\{x\\}$ treats the integer part as a standard base-$b$ integer, while expanding $\\{x\\} \\in [0, 1)$ in negative powers $b^{-1}, b^{-2}, \\dots$ extends decimal notation uniformly to any base $b \\ge 2$.',
    toyExample: {
      title: 'Converting 3/8 to Base-2 Radix Form',
      setup: 'Express $3/8$ as a sum of negative powers of $2$:',
      math: ['\\frac{3}{8} = \\frac{2}{8} + \\frac{1}{8} = 0\\cdot 2^{-1} + 1\\cdot 2^{-2} + 1\\cdot 2^{-3} = (0.011)_2'],
      result: 'Termination depends on the base: $1/3$ repeats in base $10$ as $(0.\\overline{3})_{10}$, yet terminates in base $3$ as $(0.1)_3$.',
    },
    quickCheck: {
      question: 'Which fraction has a terminating expansion in base $6$?',
      options: ['$1/5$', '$1/3$', '$1/7$'],
      answerIndex: 1,
      explanation: 'Since $3 \\mid 6$, we have $1/3 = 2/6 = (0.2)_6$, which terminates in one digit; by contrast, neither $5$ nor $7$ divides any power of $6$.',
    },
  },
  '3/thm-3.5': {
    whyItWorks:
      'Long division in base $b$ multiplies the remainder by $b$ at each step modulo $q$. Factors of $q$ sharing primes with $b$ clear in $t$ steps (the preperiod from $q_0$), leaving a coprime part $q_1$ whose cycle of powers $b^L \\equiv 1 \\pmod{q_1}$ sets the period $L = \\operatorname{ord}_{q_1}(b)$.',
    toyExample: {
      title: 'Preperiod and Period of 7/60 in Base 10',
      setup: 'Split $60 = 2^2 \\cdot 3 \\cdot 5$ into $q_0 = 2^2 \\cdot 5 = 20$ ($10$-smooth part) and $q_1 = 3$ (coprime part):',
      math: ['q_0 = 20 \\mid 10^2 \\;(\\text{not } 10^1) \\implies t = 2, \\qquad \\operatorname{ord}_3(10) = 1 \\implies L = 1'],
      result: 'This matches $\\frac{7}{60} = 0.11\\overline{6}$: preperiod length $2$ ($11$) followed by period length $1$ ($\\overline{6}$).',
    },
    quickCheck: {
      question: 'Why does $\\frac{1}{4}$ have a dual representation $(0.25)_{10} = (0.24\\overline{9})_{10}$ in base $10$?',
      options: [
        'Every terminating radix expansion in base $b$ has a dual ending in repeated digit $(b - 1)$',
        'Because $4$ is composite',
        'Only rational numbers with period $\\ge 2$ have two expansions',
      ],
      answerIndex: 0,
      explanation: 'Since $\\sum_{j=1}^{\\infty} (b - 1) b^{-j} = 1$, decreasing the last nonzero digit by $1$ and appending infinite $(b - 1)$s converges to the same real number.',
    },
  },
  '3/we-3.6': {
    whyItWorks:
      'Instead of multiplying by $5$ one step at a time, repeated squaring doubles the exponent at each step ($1 \\to 2 \\to 4 \\to 8 \\dots$), so modular exponentiation reaches $5^{110}$ in only six squarings.',
    toyExample: {
      title: 'Computing 3¹¹ mod 10 by Repeated Squaring',
      setup: 'Write $11 = 8 + 2 + 1 = (1011)_2$ and square modulo $10$:',
      math: ['3^1 \\equiv 3,\\; 3^2 \\equiv 9,\\; 3^4 \\equiv 1,\\; 3^8 \\equiv 1 \\implies 3^{11} \\equiv 1 \\cdot 9 \\cdot 3 \\equiv 7 \\pmod{10}'],
      result: 'Three small modular multiplications yield the units digit $7$ without evaluating $3^{11} = 177147$.',
    },
    quickCheck: {
      question: 'What is the period length $L$ of $1/7$ in base $2$?',
      options: ['$6$', '$3$', '$7$'],
      answerIndex: 1,
      explanation: 'Computing powers of $2$ modulo $7$ gives $2^1 = 2$, $2^2 = 4$, and $2^3 = 8 \\equiv 1 \\pmod{7}$, so $\\operatorname{ord}_7(2) = 3$ and $1/7 = (0.\\overline{001})_2$ has period $L = 3$.',
    },
  },
  '3/thm-3.7': {
    whyItWorks:
      'Evaluating a polynomial $P(b)$ modulo $d$ replaces every occurrence of $b$ by any congruent residue $v \\equiv b \\pmod d$. That single substitution produces digit-sum, alternating-sum, and trailing-digit tests in every base $b$.',
    toyExample: {
      title: 'Divisibility by 5 and 3 in Hexadecimal (Base 16)',
      setup: 'Use $16 \\equiv 1 \\pmod{15}$ (so $3 \\mid 15$ and $5 \\mid 15$) with base-$16$ polynomial evaluation:',
      math: ['(2A5)_{16} = 2\\cdot 16^2 + 10\\cdot 16 + 5 \\equiv 2 + 10 + 5 = 17 \\equiv 2 \\pmod{15}'],
      result: 'Because $16 - 1 = 15$, summing the hexadecimal digits gives the exact remainder modulo $15$, $5$, and $3$.',
    },
    quickCheck: {
      question: 'If $(d_k \\dots d_0)_b$ is written in base $b = 8$ (octal), which modulus is tested by the plain sum of octal digits?',
      options: ['$8$', '$7$', '$9$'],
      answerIndex: 1,
      explanation: 'Since $8 \\equiv 1 \\pmod{7}$, we have $P(8) \\equiv P(1) = \\sum d_i \\pmod{7}$: the plain sum tests $7$, while the alternating sum tests $9 = 8 + 1$.',
    },
  },
  '3/thm-3.9': {
    whyItWorks:
      'Whenever a column sum in base-$b$ addition reaches $b$, it removes $b$ from that column and carries $1$ into the next column, reducing the total digit sum by $b - 1$. That single carry relation yields both $S_b(m + n) \\le S_b(m) + S_b(n)$ and $v_p(n!) = (n - S_p(n))/(p - 1)$.',
    toyExample: {
      title: 'Checking S₁₀(68 + 47) Carry Drop and v₂(12!)',
      setup: 'Add $68 + 47 = 115$ (carries in columns $0$ and $1$, so $c_{10}(68, 47) = 2$), and check $12 = (1100)_2$:',
      math: ['S(68)+S(47) - 9\\cdot 2 = 14 + 11 - 18 = 7 = S(115), \\qquad v_2(12!) = \\frac{12 - S_2(12)}{2 - 1} = 12 - 2 = 10'],
      result: 'Two base-$10$ carries subtract $2 \\cdot 9 = 18$ from the digit sum, and subtracting the $2$ binary $1$-bits of $12$ gives $v_2(12!) = 10$.',
    },
    quickCheck: {
      question: 'When does equality $S_{10}(m + n) = S_{10}(m) + S_{10}(n)$ hold in base $10$?',
      options: [
        'Iff adding $m + n$ column by column produces zero carries',
        'Whenever $\\gcd(m, n) = 1$',
        'Whenever $9 \\mid (m + n)$',
      ],
      answerIndex: 0,
      explanation: 'From $S_{10}(m + n) = S_{10}(m) + S_{10}(n) - 9\\,c_{10}(m, n)$, equality holds if and only if the carry count $c_{10}(m, n)$ is zero.',
    },
  },
  '3/def-3.10': {
    whyItWorks:
      'A string of $n$ ones in base $b$ equals the geometric sum $1 + b + \\dots + b^{n-1} = (b^n - 1)/(b - 1)$. Rewriting all $n$ digits as one closed-form quotient lets standard polynomial identities such as $b^{dk} - 1 = (b^d - 1)(\\dots)$ apply directly.',
    toyExample: {
      title: 'Factoring the Base-b Repunit R₄^(b)',
      setup: 'Factor $R_4^{(b)} = (b^4 - 1)/(b - 1)$ via difference of squares:',
      math: ['(1111)_b = \\frac{b^4 - 1}{b - 1} = \\frac{b^2 - 1}{b - 1}(b^2 + 1) = (b + 1)(b^2 + 1) = (11)_b (101)_b'],
      result: 'Setting $b = 10$ gives $1111 = 11 \\cdot 101$, and setting $b = 2$ gives $15 = 3 \\cdot 5$.',
    },
    quickCheck: {
      question: 'What is the base-$2$ repunit $R_5^{(2)} = (11111)_2$ as a standard Mersenne number?',
      options: ['$2^5 - 1 = 31$', '$2^5 + 1 = 33$', '$2^4 - 1 = 15$'],
      answerIndex: 0,
      explanation: 'Here $b - 1 = 2 - 1 = 1$, so $(11\\dots 1)_2 = (2^n - 1)/(2 - 1) = 2^n - 1$; at $n = 5$ this gives the Mersenne prime $31$.',
    },
  },
  '3/thm-3.12': {
    whyItWorks:
      'Since $R_n = (10^n - 1)/9$, a prime $p \\notin \\{2, 3, 5\\}$ divides $R_n$ if and only if $10^n \\equiv 1 \\pmod p$, meaning $\\operatorname{ord}_p(10) \\mid n$. For $p = 3$, the denominator $9$ cancels two factors of $3$ from $v_3(10^n - 1)$ and leaves $v_3(R_n) = v_3(n)$.',
    toyExample: {
      title: 'Testing Powers of 3 and 7 Against Rₙ',
      setup: 'Evaluate $v_3(R_{18})$ (with $18 = 3^2 \\cdot 2$) and compute $\\operatorname{ord}_7(10)$:',
      math: ['v_3(R_{18}) = v_3(18) = 2 \\;(9 \\mid R_{18},\\; 27 \\nmid R_{18}), \\qquad \\operatorname{ord}_7(10) = 6 \\implies 7 \\mid R_n \\iff 6 \\mid n'],
      result: 'Powers of $3$ track $v_3(n)$, while primes $p \\ge 7$ divide $R_n$ if and only if $\\operatorname{ord}_p(10) \\mid n$.',
    },
    quickCheck: {
      question: 'For which indices $n \\ge 1$ does $37$ divide the decimal repunit $R_n$?',
      options: [
        'Iff $3 \\mid n$ (since $R_3 = 111 = 3 \\cdot 37$ gives $\\operatorname{ord}_{37}(10) = 3$)',
        'Only when $37 \\mid n$',
        'Never, because $37$ is prime',
      ],
      answerIndex: 0,
      explanation: 'Since $111 = 3 \\cdot 37$ and $10^1 \\equiv 10$, $10^2 \\equiv 26$, $10^3 \\equiv 1 \\pmod{37}$, we have $\\operatorname{ord}_{37}(10) = 3$, so $37 \\mid R_n \\iff 3 \\mid n$.',
    },
  },
  '3/thm-3.13': {
    whyItWorks:
      'In base $b$, column $i$ holds digits up to $b - 1$ before overflowing into $b^{i+1}$. In factorial base, column $i$ has weight $i!$ and digit range $0 \\le f_i \\le i$, so maximizing every lower column sums by telescoping to $(t + 1)! - 1 < (t + 1)!$, preventing carry ambiguity and guaranteeing uniqueness.',
    toyExample: {
      title: 'Writing 100 in Factorial Base',
      setup: 'Take remainders upon dividing successively by $2, 3, 4, 5$:',
      math: ['100 = 4\\cdot 4! + 0\\cdot 3! + 2\\cdot 2! + 0\\cdot 1! = 96 + 4 = (4, 0, 2, 0)_!'],
      result: 'Reading the remainders from bottom to top yields the unique coefficients $f_1 = 0, f_2 = 2, f_3 = 0, f_4 = 4$.',
    },
    quickCheck: {
      question: 'What does the maximum possible factorial-base tail $\\sum_{i=1}^t i \\cdot i!$ equal?',
      options: ['$(t + 1)! - 1$', '$t!$', '$(t + 1)!$'],
      answerIndex: 0,
      explanation: 'Rewriting $i \\cdot i! = (i + 1)! - i!$ telescopes the sum to $(t + 1)! - 1$, showing that the first $t$ columns can never reach $(t + 1)!$.',
    },
  },
  '3/thm-3.14': {
    whyItWorks:
      'Unlike base-$10$ decimals where $1/3$ repeats because $3 \\nmid 10^k$, any positive denominator $v$ divides $v!$, so multiplying by $v!$ turns the greedy remainder $r_v$ into an integer in $[0, 1)$, forcing $r_v = 0$ and finite termination by step $v$.',
    toyExample: {
      title: 'Factorial-Base Expansion of 5/12',
      setup: 'Run the greedy recursion $a_k = \\lfloor k r_{k-1} \\rfloor$ starting from $r_1 = 5/12$:',
      math: ['2\\cdot\\tfrac{5}{12} = \\tfrac{10}{12} \\;(a_2=0, r_2=\\tfrac{5}{6}), \\quad 3\\cdot\\tfrac{5}{6} = 2 + \\tfrac{1}{2} \\;(a_3=2, r_3=\\tfrac{1}{2}), \\quad 4\\cdot\\tfrac{1}{2} = 2 + 0 \\;(a_4=2)'],
      result: 'Checking gives $\\frac{2}{3!} + \\frac{2}{4!} = \\frac{1}{3} + \\frac{1}{12} = \\frac{5}{12}$, terminating at $4!$.',
    },
    quickCheck: {
      question: 'By which factorial denominator $n!$ must every positive rational $q = u/v$ ($v \\ge 2$) terminate?',
      options: ['$n \\le v$', '$n = v!$', 'Only when $v$ is prime'],
      answerIndex: 0,
      explanation: 'Multiplying $q = u/v$ by $v!$ clears the denominator to $(v - 1)! u \\in \\mathbb{Z}$, forcing the remaining error $r_v \\in \\mathbb{Z} \\cap [0, 1) = \\{0\\}$.',
    },
  },
  '3/thm-3.15': {
    whyItWorks:
      'Whenever two consecutive Fibonacci numbers appear in a sum, $F_{k-1} + F_k = F_{k+1}$ merges them into a single larger term. Forbidding adjacent indices removes this redundancy, and the maximal non-adjacent tail below $F_k$ is strictly less than $F_k$, so greedy subtraction yields a unique representation.',
    toyExample: {
      title: 'Greedy Zeckendorf Representation of 50',
      setup: 'Using $F_2 = 1, F_3 = 2, F_4 = 3, F_5 = 5, F_6 = 8, F_7 = 13, F_8 = 21, F_9 = 34$, subtract the largest available Fibonacci number at each step:',
      math: ['50 - 34 = 16, \\qquad 16 - 13 = 3 \\implies 50 = 34 + 13 + 3 = F_9 + F_7 + F_4'],
      result: 'The index gaps are $9 - 7 = 2 \\ge 2$ and $7 - 4 = 3 \\ge 2$, confirming that $50 = F_9 + F_7 + F_4$ is the unique Zeckendorf sum.',
    },
    quickCheck: {
      question: 'Why is $13 + 5 + 3 + 1 = F_7 + F_5 + F_4 + F_2$ not a valid Zeckendorf representation of $22$?',
      options: [
        'Because $22$ is even',
        'Because $F_5$ and $F_4$ are consecutive Fibonacci numbers (they merge into $F_6 = 8$, giving $22 = 21 + 1 = F_8 + F_2$)',
        'Because $F_2 = 1$ is forbidden in Zeckendorf sums',
      ],
      answerIndex: 1,
      explanation: 'Adjacent terms $F_5 + F_4 = 8 = F_6$ combine, and then $F_7 + F_6 = 13 + 8 = 21 = F_8$, reducing the sum to the unique valid representation $22 = F_8 + F_2$.',
    },
  },
  '3/we-3.22': {
    whyItWorks:
      'Using all $10$ distinct digits gives $S(N) = 45$ and hence $9 \\mid N$ automatically, upgrading $11111 \\mid N$ to $99999 = 10^5 - 1 \\mid N$. Modulo $10^5 - 1$, the two $5$-digit halves satisfy $X + Y = 99999$, and distinct digits keep every column sum at most $8 + 9 = 17 < 19$, preventing any carry.',
    toyExample: {
      title: 'Constructing a Valid 10-Digit Interesting Multiple',
      setup: 'Choose five distinct complementary digit pairs summing to $9$: setting $X = 10234$ forces $Y = 99999 - 10234 = 89765$:',
      math: ['N = 1023489765 = 10234 \\cdot 10^5 + 89765 = 10235 \\cdot 99999 = 11111 \\cdot 92115'],
      result: 'Thus $1023489765$ uses each digit $0\\text{–}9$ once (with $a = 1 \\neq 0$) and is divisible by $11111$.',
    },
    quickCheck: {
      question: 'Why must we multiply $5! \\cdot 2^5 = 3840$ by $9/10$ at the end of Worked Example 3.22?',
      options: [
        'Exactly $1/10$ of the valid zero-carry strings put $0$ in the first digit, forming only a $9$-digit number',
        'Because $9$ is prime',
        'To prevent duplicate digits in $Y$',
      ],
      answerIndex: 0,
      explanation: 'Each of the $10$ digits is equally likely to occupy position $a$, so $3840/10 = 384$ strings start with $a = 0$, leaving $3840 - 384 = 3456$ ten-digit integers.',
    },
  },
  '3/l2.13': {
    whyItWorks:
      'Writing $n = 2^m + \\ell$ ($0 \\le \\ell < 2^m$) isolates the excess $\\ell$ above the largest power of $2$. After the first $\\ell$ deletions remove $2, 4, \\dots, 2\\ell$, exactly $2^m$ elements remain with $2\\ell + 1$ as the new starting position, and in any power-of-$2$ circle the starting position survives every round.',
    toyExample: {
      title: 'Binary Bit-Rotation for n = 13',
      setup: 'Write $13 = 8 + 5 = (1101)_2$ (so $\\ell = 5$):',
      math: ['J(13) = 2(5) + 1 = 11, \\qquad (1\\underline{101})_2 \\xrightarrow{\\text{left-rotate MSB}} (\\underline{101}1)_2 = 11'],
      result: 'Moving the leading $1$-bit of $(1101)_2$ to the units place gives $(1011)_2 = 11$.',
    },
    quickCheck: {
      question: 'In a Josephus circle $1, 2, \\dots, 64$ (skip $1$, delete $2$, …), what is the last number remaining?',
      options: ['$1$', '$63$', '$33$'],
      answerIndex: 0,
      explanation: 'Because $64 = 2^6$ has $\\ell = 0$, the formula gives $J(64) = 2(0) + 1 = 1$: every exact power of $2$ ends at $1$.',
    },
  },
  '3/l2.15': {
    whyItWorks:
      'Factoring $\\overline{xyxyxy} = \\overline{xy} \\cdot 10101$ exposes the square-free product $10101 = 3 \\cdot 7 \\cdot 13 \\cdot 37$.\n\nFor the whole number to be a $b$-th power with $b \\ge 2$, each prime dividing $10101$ to the first power must also divide $\\overline{xy}$. That forces $10101 \\mid \\overline{xy}$, contradicting $\\overline{xy} \\le 99$.',
    toyExample: {
      title: 'Checking Prime Exponents of N = 424242',
      setup: 'Factor $N = 424242 = 42 \\cdot 10101$ into primes:',
      math: ['424242 = (2\\cdot 3\\cdot 7) \\cdot (3\\cdot 7\\cdot 13\\cdot 37) = 2^1 \\cdot 3^2 \\cdot 7^2 \\cdot 13^1 \\cdot 37^1'],
      result: 'Even though $42$ supplies extra factors of $3$ and $7$, the primes $13$ and $37$ remain at exponent $1$, so $424242$ cannot equal $a^b$ for any $b \\ge 2$.',
    },
    quickCheck: {
      question: 'Which prime-exponent argument rules out $\\overline{xyxyxy} = a^b$ ($b \\ge 2$)?',
      options: [
        '$v_p(10101) = 1$ for $p \\in \\{3,7,13,37\\}$ forces $10101 \\mid \\overline{xy}$, contradicting $\\overline{xy} \\le 99$',
        'Because $10101$ is prime',
        'Because every $\\overline{xyxyxy}$ is odd',
      ],
      answerIndex: 0,
      explanation: 'Every prime dividing squarefree $10101 = 3 \\cdot 7 \\cdot 13 \\cdot 37$ has $v_p(10101) = 1 < b$, so $\\overline{xy}$ must contribute at least one factor of each prime, forcing $10101 \\mid \\overline{xy} \\le 99$.',
    },
  },
  '3/l3.4': {
    whyItWorks:
      'With weights $1, 3, \\dots, 3^{26}$, a balance-scale reading $W = \\sum_{i=0}^{26} \\varepsilon_i 3^i$ has coefficients $\\varepsilon_i \\in \\{-1, 0, +1\\}$ recording each weight’s pan.\n\nBecause balanced ternary expansions are unique, a single weighing reveals all $27$ pan placements at once, letting $3$ weighings give the $27 = 3^3$ objects distinct ternary addresses.',
    toyExample: {
      title: 'Decoding a 3-Weight Trial {1, 3, 9} from W = −5',
      setup: 'Suppose Left $-$ Right reads $W = -5$. Shift by $(3^3 - 1)/2 = 13$ to obtain standard base-$3$ digits:',
      math: ['-5 + 13 = 8 = (022)_3 \\implies (\\varepsilon_2, \\varepsilon_1, \\varepsilon_0) = (0-1, 2-1, 2-1) = (-1, +1, +1)'],
      result: 'Subtracting $1$ from each base-$3$ digit places weight $9$ in the Right pan ($-1$) and weights $3$ and $1$ in the Left pan ($-9 + 3 + 1 = -5$).',
    },
    quickCheck: {
      question: 'Using powers of $3$ up to $3^{k-1}$ and balanced ternary, what is the maximum number of objects uniquely identified in $4$ weighings?',
      options: ['$3^4 = 81$', '$4^3 = 64$', '$2^4 = 16$'],
      answerIndex: 0,
      explanation: 'Each weighing assigns every object one of $3$ states in $\\{-1, 0, +1\\}$, so $4$ weighings provide $3^4 = 81$ distinct ternary codewords.',
    },
  },
  '3/l3.5': {
    whyItWorks:
      'In base $p$, avoiding $p$-term arithmetic progressions becomes a digit condition. For any nonzero step $d = p^r d\'$ with $p \\nmid d\'$, stepping $p$ times cycles the $p^r$-column through all $p$ residues modulo $p$, so digit $p - 1$ must appear.\n\nConversely, any integer containing digit $p - 1$ completes a $p$-term arithmetic progression with smaller integers that omit digit $p - 1$, proving that omitting digit $p - 1$ generates the greedy sequence.',
    toyExample: {
      title: 'First 9 Terms of the p = 3 Sequence',
      setup: 'Write $n = 0, 1, \\dots, 8$ in base $p - 1 = 2$ and reinterpret the digits in base $p = 3$:',
      math: ['0\\mapsto 0,\\; 1\\mapsto 1,\\; 2=(10)_2\\mapsto 3,\\; 3=(11)_2\\mapsto 4,\\; 4=(100)_2\\mapsto 9,\\; 5=(101)_2\\mapsto 10,\\; 6\\mapsto 12,\\; 7\\mapsto 13,\\; 8\\mapsto 27'],
      result: 'At the first skipped integer $y = 2 = (2)_3$, replacing digit $2$ with $0$ and $1$ produces the $3$-term AP $0, 1, 2$.',
    },
    quickCheck: {
      question: 'In the USAMO 1995 sequence for prime $p = 5$, which integer $y > 0$ is skipped first when building $a_n$ greedily?',
      options: ['$y = 4$ (base-$5$ digit $4 = p - 1$)', '$y = 5$', '$y = 3$'],
      answerIndex: 0,
      explanation: 'With digits restricted to $\\{0, 1, 2, 3\\}$, we have $a_0 = 0, a_1 = 1, a_2 = 2, a_3 = 3$, and $y = 4$ completes the $5$-term arithmetic progression $0, 1, 2, 3, 4$.',
    },
  },
};
