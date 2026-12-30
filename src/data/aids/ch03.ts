import type { LearningAidEntry } from '../learningAids';

export const CH03_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 3: RADIX REPRESENTATIONS & DIGIT ARITHMETIC
  // =========================================================================
  '3/bridge-3.0': {
    toyExample: {
      title: 'Testing 7, 11, and 13 on 14,028 at Once',
      setup: 'Split $14,028$ into $3$-digit blocks and subtract:',
      math: ['28 - 14 = 14 \\implies 7 \\mid 14 \\;(\\checkmark), \\quad 11 \\nmid 14 \\;(\\times), \\quad 13 \\nmid 14 \\;(\\times)'],
      result: 'One subtraction $28 - 14 = 14$ tests $7, 11,$ and $13$ together: $7$ divides it, while $11$ and $13$ do not.',
    },
    quickCheck: {
      question: 'In base $b = 12$, what does the digit sum of $n$ determine?',
      options: [
        '$n \\bmod 12$',
        '$n \\bmod 11$',
        '$n \\bmod 13$',
      ],
      answerIndex: 1,
      explanation: 'Because $12 \\equiv 1 \\pmod{11}$, every power $12^k$ is $1 \\pmod{11}$, so the digit sum matches $n \\bmod 11$.',
    },
  },
  '3/bridge-3.1': {
    toyExample: {
      title: 'Checking gcd(R₄, R₆) = R₂',
      setup: 'Compare $R_4 = 1111$ and $R_6 = 111111$ using the index GCD rule:',
      math: ['\\gcd(4, 6) = 2 \\implies \\gcd(1111, 111111) = R_2 = 11'],
      result: 'Indeed $1111 = 11 \\cdot 101$ and $111111 = 11 \\cdot 10101$, and $\\gcd(101, 10101) = 1$.',
    },
    quickCheck: {
      question: 'Can the six-digit repunit $R_6 = 111111$ be prime?',
      options: [
        'Yes, because all its digits are $1$',
        'No, because $6$ is composite, so $R_2 = 11$ and $R_3 = 111$ both divide $R_6$',
        'Only after trial division up to $\\sqrt{111111}$',
      ],
      answerIndex: 1,
      explanation: 'Whenever $d \\mid n$, we have $R_d \\mid R_n$. Since $2$ and $3$ divide $6$, $111111 = 111 \\cdot 1001 = 11 \\cdot 10101$.',
    },
  },
  '3/thm-3.1': {
    whyItWorks:
      'Each step peels off one place value as a unique remainder in $\\{0, \\dots, b - 1\\}$ and shrinks the number strictly. The process must halt, and no two strings share a sum.',
    toyExample: {
      title: 'Converting 45 to Base 2',
      setup: 'Divide $45$ by $2$ repeatedly and read the remainders from bottom to top:',
      math: ['45 \\to 22\\text{ R }1 \\to 11\\text{ R }0 \\to 5\\text{ R }1 \\to 2\\text{ R }1 \\to 1\\text{ R }0 \\to 0\\text{ R }1 \\implies (101101)_2'],
      result: 'Checking back in base $10$ gives $32 + 8 + 4 + 1 = 45$.',
    },
    quickCheck: {
      question: 'How many digits does $b^k$ have in base $b$?',
      options: ['$k$ digits', '$k + 1$ digits', '$b$ digits'],
      answerIndex: 1,
      explanation: 'In base $b$, $b^k = (1\\underbrace{00\\dots 0}_{k})_b$ is a $1$ followed by $k$ zeros, for $k + 1$ digits total.',
    },
  },
  '3/thm-3.8': {
    toyExample: {
      title: 'Testing 84,735 Modulo 9, 11, 7, and 13',
      setup: 'Use digit sums for $9$ and $11$, and the alternating $3$-digit block difference $B_0 - B_1$ for $7, 11,$ and $13$:',
      math: [
        'S = 8 + 4 + 7 + 3 + 5 = 27 \\equiv 0 \\pmod{9}, \\qquad S_{\\text{alt}} = 5 - 3 + 7 - 4 + 8 = 13 \\equiv 2 \\pmod{11}',
        'B_0 - B_1 = 735 - 84 = 651 = 7 \\cdot 93 = 13 \\cdot 50 + 1 \\implies 7 \\mid 84735,\\; 84735 \\equiv 1 \\pmod{13}',
      ],
      result: 'Both $9$ and $7$ divide $84735$, while $84735 \\equiv 2 \\pmod{11}$ (confirmed by $651 = 11 \\cdot 59 + 2$) and $84735 \\equiv 1 \\pmod{13}$.',
    },
    quickCheck: {
      question: 'Which digit $d$ makes the $5$-digit number $47d25$ divisible by $9$?',
      options: ['$d = 0$', '$d = 9$', 'Both $d = 0$ and $d = 9$'],
      answerIndex: 2,
      explanation: 'The four known digits sum to $4 + 7 + 2 + 5 = 18 \\equiv 0 \\pmod{9}$, so $d \\equiv 0 \\pmod{9}$ allows both $d = 0$ and $d = 9$.',
    },
  },
  '3/lem-3.11': {
    whyItWorks:
      'Splitting $dk$ ones into $k$ equal chunks of length $d$ pulls out $R_d$. Subtracting shifted copies of a shorter repunit runs Euclid\'s algorithm right on the lengths.',
    toyExample: {
      title: 'Block Factorization of R₈',
      setup: 'Use $8 = 2 \\cdot 4$ to break $R_8 = 11111111$ into equal blocks:',
      math: ['11111111 = 1111 \\cdot 10001 = 11 \\cdot 101 \\cdot 10001'],
      result: 'Each divisor $d \\mid 8$ ($d = 2$ and $d = 4$) gives a block factor $R_d \\mid R_8$.',
    },
    quickCheck: {
      question: 'What is $\\gcd(R_{10}, R_{15})$ in base $10$?',
      options: ['$R_5 = 11111$', '$R_1 = 1$', '$R_3 = 111$'],
      answerIndex: 0,
      explanation: 'Because $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$ and $\\gcd(10, 15) = 5$, the answer is $R_5 = 11111$.',
    },
  },
  '3/def-3.2': {
    whyItWorks:
      'Positional strings hide the powers of $b$ inside column order, making arithmetic compact. Requiring $d_k \\ge 1$ prevents leading zeros and fixes each integer\'s length.',
    toyExample: {
      title: 'Writing 100 in Bases 7 and 2',
      setup: 'Convert $100$ into bases $7$ and $2$ by repeated division:',
      math: ['100 = 2\\cdot 7^2 + 0\\cdot 7 + 2 = (202)_7, \\qquad 100 = 64 + 32 + 4 = (1100100)_2'],
      result: 'The integer $100$ needs $3$ digits in bases $10$ and $7$, and $7$ digits in base $2$.',
    },
    quickCheck: {
      question: 'In hexadecimal (base $16$), what number is $(1A)_{16}$ (where $A = 10$)?',
      options: ['$26$', '$17$', '$32$'],
      answerIndex: 0,
      explanation: 'Place value in base $16$ gives $(1A)_{16} = 1 \\cdot 16 + 10 = 26$.',
    },
  },
  '3/thm-3.3': {
    whyItWorks:
      'A $d$-digit base-$b$ number satisfies $b^{d-1} \\le N < b^d$, so $\\log_b$ converts length directly into a floor. Multiplying by $a$ adds $\\log_b a$ to the log, giving the linear rate.',
    toyExample: {
      title: 'Digit Count of 2¹⁰ in Bases 10 and 3',
      setup: 'Apply $D_b(N) = \\lfloor \\log_b N \\rfloor + 1$ to $N = 2^{10} = 1024$:',
      math: ['D_{10}(1024) = \\lfloor \\log_{10} 1024 \\rfloor + 1 = 3 + 1 = 4, \\qquad 3^6 = 729 \\le 1024 < 2187 = 3^7 \\implies D_3(1024) = 7'],
      result: 'Trapping $N$ between consecutive powers $b^k \\le N < b^{k+1}$ gives the digit count right away.',
    },
    quickCheck: {
      question: 'What is $\\lim_{n \\to \\infty} D_2(10^n) / n$?',
      options: ['$\\log_2 10 \\approx 3.3219$', '$10$', '$\\log_{10} 2$'],
      answerIndex: 0,
      explanation: 'By Theorem 3.3(b), $D_2(10^n)/n \\to \\log_2 10 \\approx 3.3219$, so each decimal digit takes about $3.32$ binary bits.',
    },
  },
  '3/def-3.4': {
    whyItWorks:
      'Subdividing the unit interval into steps of $b^{-1}, b^{-2}, \\dots$ extends everyday decimals to any base $b \\ge 2$, while $\\lfloor x \\rfloor$ handles the whole part on its own.',
    toyExample: {
      title: 'Writing 3/8 in Base 2',
      setup: 'Write $3/8$ as a sum of negative powers of $2$:',
      math: ['\\frac{3}{8} = \\frac{2}{8} + \\frac{1}{8} = 0\\cdot 2^{-1} + 1\\cdot 2^{-2} + 1\\cdot 2^{-3} = (0.011)_2'],
      result: 'Termination depends on the base: $1/3$ repeats in decimal as $(0.\\overline{3})_{10}$, yet terminates in base $3$ as $(0.1)_3$.',
    },
    quickCheck: {
      question: 'Which fraction terminates in base $6$?',
      options: ['$1/5$', '$1/3$', '$1/7$'],
      answerIndex: 1,
      explanation: 'Since $3 \\mid 6$, we get $1/3 = 2/6 = (0.2)_6$, which terminates in one digit. Neither $5$ nor $7$ divides any power of $6$.',
    },
  },
  '3/thm-3.5': {
    toyExample: {
      title: 'Preperiod and Period of 7/60 in Base 10',
      setup: 'Factor $60 = 2^2 \\cdot 3 \\cdot 5$ into $q_0 = 20$ (the $10$-smooth part) and $q_1 = 3$ (the coprime part):',
      math: ['q_0 = 20 \\mid 10^2 \\;(\\text{not } 10^1) \\implies t = 2, \\qquad \\operatorname{ord}_3(10) = 1 \\implies L = 1'],
      result: 'This matches $\\frac{7}{60} = 0.11\\overline{6}$: preperiod $2$ ($11$) followed by period $1$ ($\\overline{6}$).',
    },
    quickCheck: {
      question: 'Why does $\\frac{1}{4}$ have two decimal forms, $(0.25)_{10}$ and $(0.24\\overline{9})_{10}$?',
      options: [
        'Every terminating base-$b$ expansion has a twin ending in repeated $(b - 1)$s',
        'Because $4$ is composite',
        'Only fractions with period at least $2$ have two expansions',
      ],
      answerIndex: 0,
      explanation: 'Because $\\sum_{j=1}^{\\infty} (b - 1) b^{-j} = 1$, dropping the last nonzero digit by $1$ and appending infinite $(b - 1)$s sums to the exact same value.',
    },
  },
  '3/we-3.6': {
    whyItWorks:
      'Squaring a number doubles its exponent ($1 \\to 2 \\to 4 \\to 8 \\dots$), reaching $5^{110}$ in six squarings instead of $109$ steps. Matching the $1$-bits of $110$ collects the exact product.',
    toyExample: {
      title: 'Computing 3¹¹ mod 10 by Repeated Squaring',
      setup: 'Write $11 = 8 + 2 + 1 = (1011)_2$ and square modulo $10$:',
      math: ['3^1 \\equiv 3,\\; 3^2 \\equiv 9,\\; 3^4 \\equiv 1,\\; 3^8 \\equiv 1 \\implies 3^{11} \\equiv 1 \\cdot 9 \\cdot 3 \\equiv 7 \\pmod{10}'],
      result: 'Just three small modular multiplications give the last digit $7$, without ever computing $3^{11} = 177147$.',
    },
    quickCheck: {
      question: 'What is the period length $L$ of $1/7$ in base $2$?',
      options: ['$6$', '$3$', '$7$'],
      answerIndex: 1,
      explanation: 'Powers of $2$ mod $7$ give $2^1 = 2$, $2^2 = 4$, and $2^3 = 8 \\equiv 1 \\pmod{7}$, so $\\operatorname{ord}_7(2) = 3$ and $1/7 = (0.\\overline{001})_2$ has period $3$.',
    },
  },
  '3/thm-3.7': {
    whyItWorks:
      'Because congruences preserve addition and multiplication, swapping $b$ for $v \\equiv b \\pmod d$ keeps $P(b) \\bmod d$ fixed. One idea explains digit-sum, alternating, and tail tests in any base.',
    toyExample: {
      title: 'Testing 5 and 3 in Hexadecimal (Base 16)',
      setup: 'Since $16 \\equiv 1 \\pmod{15}$ (covering both $3$ and $5$), evaluate $(2A5)_{16}$ at $1$:',
      math: ['(2A5)_{16} = 2\\cdot 16^2 + 10\\cdot 16 + 5 \\equiv 2 + 10 + 5 = 17 \\equiv 2 \\pmod{15}'],
      result: 'Because $16 - 1 = 15$, summing the hex digits gives the exact remainder modulo $15$, $5$, and $3$.',
    },
    quickCheck: {
      question: 'For an octal (base $8$) integer $(d_k \\dots d_0)_8$, which modulus does the plain digit sum test?',
      options: ['$8$', '$7$', '$9$'],
      answerIndex: 1,
      explanation: 'Since $8 \\equiv 1 \\pmod{7}$, we get $P(8) \\equiv P(1) = \\sum d_i \\pmod{7}$. Plain sums test $7$, while alternating sums test $9 = 8 + 1$.',
    },
  },
  '3/thm-3.9': {
    whyItWorks:
      'Whenever a column overflows, trading $b$ there for $1$ one slot left trims $b - 1$ from the total. That simple bookkeeping loss explains both subadditivity and the prime-base factorial rule.',
    toyExample: {
      title: 'Carry Drop in 68 + 47 and v₂(12!)',
      setup: 'Add $68 + 47 = 115$ (carries in columns $0$ and $1$, so $c_{10} = 2$), and check $12 = (1100)_2$:',
      math: ['S(68)+S(47) - 9\\cdot 2 = 14 + 11 - 18 = 7 = S(115), \\qquad v_2(12!) = \\frac{12 - S_2(12)}{2 - 1} = 12 - 2 = 10'],
      result: 'Two base-$10$ carries subtract $2 \\cdot 9 = 18$ from the digit sum, and subtracting the two $1$-bits of $12$ gives $v_2(12!) = 10$.',
    },
    quickCheck: {
      question: 'When does $S_{10}(m + n) = S_{10}(m) + S_{10}(n)$ hold with equality?',
      options: [
        'If and only if adding $m + n$ column by column has zero carries',
        'Whenever $\\gcd(m, n) = 1$',
        'Whenever $9 \\mid (m + n)$',
      ],
      answerIndex: 0,
      explanation: 'From $S_{10}(m + n) = S_{10}(m) + S_{10}(n) - 9\\,c_{10}(m, n)$, equality holds precisely when the carry count $c_{10}(m, n)$ is $0$.',
    },
  },
  '3/def-3.10': {
    whyItWorks:
      'A row of $n$ ones in base $b$ collapses to the single fraction $(b^n - 1)/(b - 1)$. Once all $n$ terms sit inside one power $b^n$, ordinary algebra like difference of squares applies right away.',
    toyExample: {
      title: 'Factoring the 4-Digit Base-b Repunit',
      setup: 'Factor $R_4^{(b)} = (b^4 - 1)/(b - 1)$ using difference of squares:',
      math: ['(1111)_b = \\frac{b^4 - 1}{b - 1} = \\frac{b^2 - 1}{b - 1}(b^2 + 1) = (b + 1)(b^2 + 1) = (11)_b (101)_b'],
      result: 'Plugging in $b = 10$ gives $1111 = 11 \\cdot 101$, and $b = 2$ gives $15 = 3 \\cdot 5$.',
    },
    quickCheck: {
      question: 'Which Mersenne number equals the base-$2$ repunit $R_5^{(2)} = (11111)_2$?',
      options: ['$2^5 - 1 = 31$', '$2^5 + 1 = 33$', '$2^4 - 1 = 15$'],
      answerIndex: 0,
      explanation: 'In base $2$, $b - 1 = 1$, so $(11\\dots 1)_2 = 2^n - 1$. At $n = 5$ that gives the Mersenne prime $31$.',
    },
  },
  '3/thm-3.12': {
    whyItWorks:
      'When $p \\notin \\{2, 3, 5\\}$, the factor $9$ is harmless mod $p$, so $p \\mid R_n$ tracks the cycle length of $10^n \\pmod p$. At $p = 3$, dividing by $9$ removes two copies of $3$, matching $v_3(n)$.',
    toyExample: {
      title: 'Checking Powers of 3 and 7 on Rₙ',
      setup: 'Compute $v_3(R_{18})$ (using $18 = 3^2 \\cdot 2$) and find $\\operatorname{ord}_7(10)$:',
      math: ['v_3(R_{18}) = v_3(18) = 2 \\;(9 \\mid R_{18},\\; 27 \\nmid R_{18}), \\qquad \\operatorname{ord}_7(10) = 6 \\implies 7 \\mid R_n \\iff 6 \\mid n'],
      result: 'Powers of $3$ follow $v_3(n)$, while primes $p \\ge 7$ divide $R_n$ precisely when $\\operatorname{ord}_p(10) \\mid n$.',
    },
    quickCheck: {
      question: 'For which $n \\ge 1$ does $37$ divide the decimal repunit $R_n$?',
      options: [
        'If and only if $3 \\mid n$ (since $R_3 = 111 = 3 \\cdot 37$ gives $\\operatorname{ord}_{37}(10) = 3$)',
        'Only when $37 \\mid n$',
        'Never, because $37$ is prime',
      ],
      answerIndex: 0,
      explanation: 'Because $111 = 3 \\cdot 37$ and $10^1 \\equiv 10$, $10^2 \\equiv 26$, $10^3 \\equiv 1 \\pmod{37}$, we have $\\operatorname{ord}_{37}(10) = 3$, so $37 \\mid R_n \\iff 3 \\mid n$.',
    },
  },
  '3/thm-3.13': {
    whyItWorks:
      'Slot $i$ has weight $i!$ and max digit $i$, so filling slots $1$ through $t$ peaks at $(t + 1)! - 1$. Staying one shy of $(t + 1)!$ prevents carries from colliding and makes each string unique.',
    toyExample: {
      title: 'Writing 100 in Factorial Base',
      setup: 'Divide successively by $2, 3, 4, 5$ and collect the remainders:',
      math: ['100 = 4\\cdot 4! + 0\\cdot 3! + 2\\cdot 2! + 0\\cdot 1! = 96 + 4 = (4, 0, 2, 0)_!'],
      result: 'Reading the remainders bottom-to-top gives the unique digits $f_1 = 0, f_2 = 2, f_3 = 0, f_4 = 4$.',
    },
    quickCheck: {
      question: 'What does the maximal factorial-base sum $\\sum_{i=1}^t i \\cdot i!$ equal?',
      options: ['$(t + 1)! - 1$', '$t!$', '$(t + 1)!$'],
      answerIndex: 0,
      explanation: 'Writing $i \\cdot i! = (i + 1)! - i!$ telescopes the sum to $(t + 1)! - 1$, proving the first $t$ columns stay strictly below $(t + 1)!$.',
    },
  },
  '3/thm-3.14': {
    whyItWorks:
      'In decimal, $1/3$ repeats because $3$ never divides $10^k$. Here every integer $v$ divides $v!$, so by step $v$ the leftover error is an integer inside $[0, 1)$, which can only be $0$.',
    toyExample: {
      title: 'Factorial-Base Expansion of 5/12',
      setup: 'Run $a_k = \\lfloor k r_{k-1} \\rfloor$ starting from $r_1 = 5/12$:',
      math: ['2\\cdot\\tfrac{5}{12} = \\tfrac{10}{12} \\;(a_2=0, r_2=\\tfrac{5}{6}), \\quad 3\\cdot\\tfrac{5}{6} = 2 + \\tfrac{1}{2} \\;(a_3=2, r_3=\\tfrac{1}{2}), \\quad 4\\cdot\\tfrac{1}{2} = 2 + 0 \\;(a_4=2)'],
      result: 'Checking gives $\\frac{2}{3!} + \\frac{2}{4!} = \\frac{1}{3} + \\frac{1}{12} = \\frac{5}{12}$, stopping cleanly at $4!$.',
    },
    quickCheck: {
      question: 'By which denominator $n!$ must every positive rational $q = u/v$ ($v \\ge 2$) terminate?',
      options: ['$n \\le v$', '$n = v!$', 'Only when $v$ is prime'],
      answerIndex: 0,
      explanation: 'Multiplying $u/v$ by $v!$ clears the denominator to $(v - 1)! u \\in \\mathbb{Z}$, forcing the remainder $r_v \\in \\mathbb{Z} \\cap [0, 1) = \\{0\\}$.',
    },
  },
  '3/thm-3.15': {
    toyExample: {
      title: 'Greedy Zeckendorf Sum for 50',
      setup: 'Using $F_2 = 1, F_3 = 2, F_4 = 3, F_5 = 5, F_6 = 8, F_7 = 13, F_8 = 21, F_9 = 34$, peel off the largest Fibonacci number at each step:',
      math: ['50 - 34 = 16, \\qquad 16 - 13 = 3 \\implies 50 = 34 + 13 + 3 = F_9 + F_7 + F_4'],
      result: 'The index gaps are $9 - 7 = 2$ and $7 - 4 = 3$, both at least $2$, confirming $50 = F_9 + F_7 + F_4$.',
    },
    quickCheck: {
      question: 'Why is $13 + 5 + 3 + 1 = F_7 + F_5 + F_4 + F_2$ not a valid Zeckendorf sum for $22$?',
      options: [
        'Because $22$ is even',
        'Because $F_5$ and $F_4$ are consecutive (they merge into $F_6 = 8$, giving $22 = F_8 + F_2$)',
        'Because $F_2 = 1$ is not allowed',
      ],
      answerIndex: 1,
      explanation: 'Adjacent terms $F_5 + F_4 = 8 = F_6$ combine, and then $F_7 + F_6 = 21 = F_8$, simplifying to the unique valid sum $22 = F_8 + F_2$.',
    },
  },
  '3/we-3.22': {
    whyItWorks:
      'Modulo $10^5 - 1$, splitting $N$ into blocks $X$ and $Y$ turns divisibility into $X + Y = 99999$. Distinct digits cap any column at $8 + 9 = 17 < 19$, forbidding carries and pairing complements to $9$.',
    toyExample: {
      title: 'Building a Valid 10-Digit Interesting Multiple',
      setup: 'Pick five distinct pairs summing to $9$: choosing $X = 10234$ forces $Y = 99999 - 10234 = 89765$:',
      math: ['N = 1023489765 = 10234 \\cdot 10^5 + 89765 = 10235 \\cdot 99999 = 11111 \\cdot 92115'],
      result: 'So $1023489765$ uses every digit $0\\text{–}9$ once (with leading digit $1$) and is a multiple of $11111$.',
    },
    quickCheck: {
      question: 'Why do we multiply $5! \\cdot 2^5 = 3840$ by $9/10$ at the end of Worked Example 3.22?',
      options: [
        'Exactly $1/10$ of the strings start with $0$, making them $9$-digit numbers',
        'Because $9$ is a square',
        'To remove repeated digits from $Y$',
      ],
      answerIndex: 0,
      explanation: 'By symmetry, each of the $10$ digits starts the same share of strings, so $3840/10 = 384$ begin with $0$ and leave $3456$ ten-digit integers.',
    },
  },
  '3/l2.13': {
    whyItWorks:
      'Write $n = 2^m + \\ell$ ($0 \\le \\ell < 2^m$). After $\\ell$ eliminations remove $2, 4, \\dots, 2\\ell$, a $2^m$-seat ring remains headed by $2\\ell + 1$, and halving keeps that head intact.',
    toyExample: {
      title: 'Binary Bit-Rotation for n = 13',
      setup: 'Write $13 = 8 + 5 = (1101)_2$ (so $\\ell = 5$):',
      math: ['J(13) = 2(5) + 1 = 11, \\qquad (1\\underline{101})_2 \\xrightarrow{\\text{left-rotate MSB}} (\\underline{101}1)_2 = 11'],
      result: 'Moving the leading $1$-bit of $(1101)_2$ to the end gives $(1011)_2 = 11$.',
    },
    quickCheck: {
      question: 'In a Josephus circle $1, 2, \\dots, 64$ (skip $1$, delete $2$, …), which number survives?',
      options: ['$1$', '$63$', '$33$'],
      answerIndex: 0,
      explanation: 'Since $64 = 2^6$ has $\\ell = 0$, the formula gives $J(64) = 2(0) + 1 = 1$: every exact power of $2$ ends at $1$.',
    },
  },
  '3/l2.15': {
    whyItWorks:
      'In $N = \\overline{xy} \\cdot 10101$, the four primes $3, 7, 13, 37$ each appear once in $10101$. A $b$-th power ($b \\ge 2$) needs exponent at least $2$ on each, forcing $10101 \\mid \\overline{xy} \\le 99$.',
    toyExample: {
      title: 'Checking Prime Exponents of N = 424242',
      setup: 'Factor $N = 424242 = 42 \\cdot 10101$ into primes:',
      math: ['424242 = (2\\cdot 3\\cdot 7) \\cdot (3\\cdot 7\\cdot 13\\cdot 37) = 2^1 \\cdot 3^2 \\cdot 7^2 \\cdot 13^1 \\cdot 37^1'],
      result: 'Although $42$ adds extra copies of $3$ and $7$, both $13$ and $37$ stay at exponent $1$, so $424242$ cannot be $a^b$ ($b \\ge 2$).',
    },
    quickCheck: {
      question: 'Which prime-exponent fact rules out $\\overline{xyxyxy} = a^b$ ($b \\ge 2$)?',
      options: [
        '$v_p(10101) = 1$ for $p \\in \\{3,7,13,37\\}$ forces $10101 \\mid \\overline{xy}$, clashing with $\\overline{xy} \\le 99$',
        'Because $10101$ is prime',
        'Because every $\\overline{xyxyxy}$ is odd',
      ],
      answerIndex: 0,
      explanation: 'Each prime in $10101 = 3 \\cdot 7 \\cdot 13 \\cdot 37$ appears once, so $\\overline{xy}$ must supply another copy of all four, forcing $10101 \\mid \\overline{xy} \\le 99$.',
    },
  },
  '3/l3.4': {
    whyItWorks:
      'Shifting by $(3^{27} - 1)/2$ turns pan signs $\\{-1, 0, +1\\}$ into ordinary base-$3$ digits $\\{0, 1, 2\\}$, so one measurement decodes all $27$ pans together. Three trials give $3^3 = 27$ unique coordinates.',
    toyExample: {
      title: 'Decoding a 3-Weight Trial {1, 3, 9} from W = −5',
      setup: 'Suppose Left minus Right reads $W = -5$. Add $(3^3 - 1)/2 = 13$ to get standard base-$3$ digits:',
      math: ['-5 + 13 = 8 = (022)_3 \\implies (\\varepsilon_2, \\varepsilon_1, \\varepsilon_0) = (0-1, 2-1, 2-1) = (-1, +1, +1)'],
      result: 'Subtracting $1$ from each digit puts weight $9$ in the Right pan ($-1$) and weights $3$ and $1$ in the Left pan ($-9 + 3 + 1 = -5$).',
    },
    quickCheck: {
      question: 'Using powers of $3$ up to $3^{k-1}$, how many objects can $4$ balance weighings distinguish at most?',
      options: ['$3^4 = 81$', '$4^3 = 64$', '$2^4 = 16$'],
      answerIndex: 0,
      explanation: 'Each weighing gives every object one of $3$ pan states in $\\{-1, 0, +1\\}$, yielding $3^4 = 81$ distinct ternary codes.',
    },
  },
  '3/l3.5': {
    whyItWorks:
      'Over $p$ equal steps of $d = p^r d\'$ ($p \\nmid d\'$), the $p^r$-column cycles through all $p$ residues mod $p$, forcing digit $p - 1$ to appear. Conversely, lowering each $(p - 1)$-digit builds a smaller $p$-term AP.',
    toyExample: {
      title: 'First 9 Terms of the p = 3 Sequence',
      setup: 'Write $n = 0, 1, \\dots, 8$ in base $2$ and read the digits in base $3$:',
      math: ['0\\mapsto 0,\\; 1\\mapsto 1,\\; 2=(10)_2\\mapsto 3,\\; 3=(11)_2\\mapsto 4,\\; 4=(100)_2\\mapsto 9,\\; 5=(101)_2\\mapsto 10,\\; 6\\mapsto 12,\\; 7\\mapsto 13,\\; 8\\mapsto 27'],
      result: 'At the first skipped value $y = 2 = (2)_3$, lowering digit $2$ to $0$ and $1$ creates the $3$-term AP $0, 1, 2$.',
    },
    quickCheck: {
      question: 'For $p = 5$ in USAMO 1995, which positive integer $y$ is skipped first?',
      options: ['$y = 4$ (base-$5$ digit $4 = p - 1$)', '$y = 5$', '$y = 3$'],
      answerIndex: 0,
      explanation: 'Digits must lie in $\\{0, 1, 2, 3\\}$, so the sequence starts $0, 1, 2, 3$ and skips $y = 4$ because $0, 1, 2, 3, 4$ is a $5$-term AP.',
    },
  },
  '3/we-3.15': {
    toyExample: {
      title: 'Two-Modulus Digit Pin on 72 | 2a34b',
      setup: 'Factor $72 = 8 \\cdot 9$ to find the last digit first, then the remaining digit:',
      math: [
        '8 \\mid \\overline{34b} \\implies 344 = 8 \\cdot 43 \\implies b = 4',
        '9 \\mid (2 + a + 3 + 4 + 4) = 13 + a \\implies a = 5 \\implies 25344 = 72 \\cdot 352',
      ],
      result: 'Checking the trailing block ($8$) before the digit sum ($9$) solves both digits with no casework.',
    },
    quickCheck: {
      question: 'After factoring $792 = 8 \\cdot 9 \\cdot 11$ and finding $z$, why does pairing $x + y \\pmod{9}$ with $x - y \\pmod{11}$ drop half the candidates?',
      options: [
        'Because $x + y$ and $x - y$ must share the same parity ($x + y \\equiv x - y \\pmod{2}$)',
        'Because $x - y$ is always positive',
        'Because $9$ and $11$ are both prime',
      ],
      answerIndex: 0,
      explanation: 'Since $(x + y) - (x - y) = 2y$ is even, pairs of opposite parity cannot yield integer digits $(x, y)$ and drop out right away.',
    },
  },
  '3/we-3.16': {
    toyExample: {
      title: 'Checking the Base-1000 Solution (X, Y) = (461, 538)',
      setup: 'Rewrite $7(1000X + Y) = 6(1000Y + X)$ as $6994X = 5993Y$ and divide by $\\gcd(6994, 5993) = 13$:',
      math: [
        '538 X = 461 Y, \\qquad \\gcd(538, 461) = 1 \\implies X = 461k,\\; Y = 538k',
        'k = 1:\\; 7 \\times 461538 = 3{,}230{,}766 = 6 \\times 538461',
      ],
      result: 'Treating $3$-digit chunks as base-$1000$ digits cuts six unknowns down to one ratio, and $Y \\le 999$ forces $k = 1$.',
    },
    quickCheck: {
      question: 'Why does $1001 = 7 \\cdot 11 \\cdot 13$ appear when simplifying $6994X = 5993Y$?',
      options: [
        'Because $6994 - 5993 = 1001$, so $\\gcd(6994, 5993)$ divides $1001$',
        'Because every $6$-digit number is a multiple of $1001$',
        'Because $7 \\times 6 = 42$ divides $1001$',
      ],
      answerIndex: 0,
      explanation: 'One Euclidean subtraction gives $\\gcd(6994, 5993) = \\gcd(1001, 5993)$, narrowing possible common prime factors to $7, 11,$ and $13$.',
    },
  },
  '3/we-3.17': {
    toyExample: {
      title: 'Square Sandwich on 4M(n) at n = 2 vs. n = 3',
      setup: 'Compare $4M(n) = 4n^4 + 4n^3 + 4n^2 + 4n + 4$ against $(2n^2 + n)^2$ and $(2n^2 + n + 2)^2$:',
      math: [
        'n = 2:\\; 10^2 = 100 < 4M(2) = 124 < 144 = 12^2,\\; \\text{yet } 124 \\neq 11^2',
        'n = 3:\\; 21^2 = 441 < 4M(3) = 484 < 529 = 23^2,\\; \\text{and } 484 = 22^2 \\;(M(3) = 121 = 11^2)',
      ],
      result: 'For every $n \\ge 2$, $4M(n)$ sits strictly between $(2n^2 + n)^2$ and $(2n^2 + n + 2)^2$, leaving just $(2n^2 + n + 1)^2$ to check.',
    },
    quickCheck: {
      question: 'Why multiply $M(n) = n^4 + n^3 + n^2 + n + 1$ by $4$ before sandwiching it between squares?',
      options: [
        'Because $4M(n)$ is always divisible by $11$',
        'Because the odd $n^3$ coefficient means scaling by $4$ gives whole-number terms $2n^2 + n$ instead of $n^2 + \\frac{1}{2}n$',
        'Because $M(n)$ is negative for small $n$',
      ],
      answerIndex: 1,
      explanation: 'Scaling by $4 = 2^2$ preserves squareness while clearing the half-integer term $\\frac{1}{2}n$ that appears when completing the square on $n^4 + n^3$.',
    },
  },
  '3/we-3.18': {
    toyExample: {
      title: 'Telescoping One Factorial Difference 6! − 4!',
      setup: 'Rewrite $6! - 4! = 696$ directly as maximal factorial-base digits:',
      math: [
        '6! - 4! = (6! - 5!) + (5! - 4!) = 5 \\cdot 5! + 4 \\cdot 4! = 600 + 96 = 696',
        '\\text{Alternating digit sum on } [4, 5]:\\; (-f_4 + f_5) = -4 + 5 = +1',
      ],
      result: 'Each block $(2b)! - (2a)!$ expands into maximal digits on $[2a, 2b - 1]$ whose alternating sum gives $+1$ per pair.',
    },
    quickCheck: {
      question: 'What are the factorial-base digits $(f_1, f_2, f_3, f_4)$ of $4! - 2! = 22$?',
      options: ['$(0, 2, 3, 0)$', '$(0, 1, 2, 1)$', '$(2, 2, 2, 0)$'],
      answerIndex: 0,
      explanation: 'Since $4! - 2! = 3 \\cdot 3! + 2 \\cdot 2! = 18 + 4 = 22$, the legal factorial-base digits are $f_1 = 0, f_2 = 2, f_3 = 3, f_4 = 0$.',
    },
  },
  '3/we-3.19': {
    toyExample: {
      title: 'Single-Borrow Subtraction for 9n = 10n − n',
      setup: 'Take $n = 1479$ (strictly increasing digits) and compute $10n - n = 14790 - 1479$:',
      math: [
        '14790 - 1479 = 13311 \\implies S(9 \\cdot 1479) = 1 + 3 + 3 + 1 + 1 = 9',
      ],
      result: 'Only the units column borrows ($0 - 9$). Increasing digits stop the borrow at the tens column ($8 - 7 = 1$), so the remaining columns subtract cleanly and sum to $9$.',
    },
    quickCheck: {
      question: 'In IMO 1976, why do $S(B) \\le 12$ and $S(B) \\equiv 7 \\pmod{9}$ lock $S(B) = 7$?',
      options: [
        'Because $7$ is the sole integer in $[1, 12]$ congruent to $7 \\pmod{9}$ (the next is $16 > 12$)',
        'Because $S(B)$ is always prime',
        'Because $4444^{4444}$ is divisible by $7$',
      ],
      answerIndex: 0,
      explanation: 'Once a positive integer sits inside $[1, 12]$, no two members can share the residue $7 \\pmod{9}$, so $S(B) = 7$ is unique.',
    },
  },
  '3/we-3.20': {
    toyExample: {
      title: 'Building Odd-Digit Multiples of 5, 25, and 125',
      setup: 'Start at $N_1 = 5$ and prepend an odd digit $d \\in \\{1, 3, 5, 7, 9\\}$ at each step:',
      math: [
        'n = 2:\\; 2d + 1 \\equiv 0 \\pmod{5} \\implies d = 7 \\implies N_2 = 75 = 3 \\cdot 25',
        'n = 3:\\; 4d + 3 \\equiv 0 \\pmod{5} \\implies d = 3 \\implies N_3 = 375 = 3 \\cdot 125',
      ],
      result: 'Since $\\gcd(2^n, 5) = 1$ and the five odd digits cover all residues mod $5$, a unique odd prefix always extends $N_n$ to $N_{n+1}$.',
    },
    quickCheck: {
      question: 'Would the same left-prefix induction build an $n$-digit multiple of $5^n$ using only the even digits $\\{0, 2, 4, 6, 8\\}$?',
      options: [
        'Yes, for every $n \\ge 1$',
        'No, because the required prefix digit $d$ can be $0$, creating a leading zero that drops the digit count below $n$',
        'No, because $\\{0, 2, 4, 6, 8\\}$ does not cover all residues modulo $5$',
      ],
      answerIndex: 1,
      explanation: 'Although $\\{0, 2, 4, 6, 8\\}$ covers every residue mod $5$, $N_1 = 0$ is not positive and any step with $5 \\mid M$ forces $d = 0$, breaking the $n$-digit condition.',
    },
  },
  '3/we-3.21': {
    toyExample: {
      title: 'Reading Binary Strings in Base 3',
      setup: 'Map $n = 1, 2, 3, 4, 5, 6$ from base $2$ to base $3$:',
      math: [
        '1=(1)_2\\mapsto 1,\\; 2=(10)_2\\mapsto 3,\\; 3=(11)_2\\mapsto 4,\\; 4=(100)_2\\mapsto 9,\\; 5=(101)_2\\mapsto 10,\\; 6=(110)_2\\mapsto 12',
        'n = 100 = (1100100)_2 \\mapsto 3^6 + 3^5 + 3^2 = 729 + 243 + 9 = 981',
      ],
      result: 'Lexicographic order on $\\{0, 1\\}$-strings matches numeric order in both bases, giving the $n$-th term in one conversion.',
    },
    quickCheck: {
      question: 'What is the $10$-th term of the increasing sequence of sums of distinct powers of $3$?',
      options: ['$30$', '$28$', '$31$'],
      answerIndex: 0,
      explanation: 'In binary, $10 = (1010)_2$. Reading the same bits in base $3$ gives $3^3 + 3^1 = 27 + 3 = 30$.',
    },
  },
};
