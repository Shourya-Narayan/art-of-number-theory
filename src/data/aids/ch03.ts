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
  '3/def-3.2': {
    whyItWorks:
      'Fixing base $b \\ge 2$ lets us compress exponential sums like $2\\cdot 7^3 + 6\\cdot 7^2 + 3$ into compact digit strings $(2603)_7$, while insisting on a nonzero leading digit $d_k \\ge 1$ keeps lengths unambiguous.',
    toyExample: {
      title: 'Binary, Hexadecimal, and Base-7 Signatures of 100',
      setup: 'Write $100$ in bases $10$, $7$, and $2$ using repeated Euclidean division:',
      math: ['100 = 2\\cdot 7^2 + 0\\cdot 7 + 2 = (202)_7, \\qquad 100 = 64 + 32 + 4 = (1100100)_2'],
      result: 'Different bases write the exact same quantity $100$ with completely different digit strings and lengths!',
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
      'Every $d$-digit number in base $b$ sits inside $[b^{d-1}, b^d)$, so taking $\\log_b$ pins $d - 1 \\le \\log_b N < d$, turning digit counting into exact floor arithmetic and squeezing exponential growth ratios cleanly to $\\log_b a$.',
    toyExample: {
      title: 'Digit Count of 2¹⁰ in Base 10 and Base 3',
      setup: 'Apply $D_b(N) = \\lfloor \\log_b N \\rfloor + 1$ to $N = 2^{10} = 1024$:',
      math: ['D_{10}(1024) = \\lfloor \\log_{10} 1024 \\rfloor + 1 = 3 + 1 = 4, \\qquad 3^6 = 729 \\le 1024 < 2187 = 3^7 \\implies D_3(1024) = 7'],
      result: 'Bracketing between consecutive powers $b^k \\le N < b^{k+1}$ gives the exact digit count without multiplying logarithms!',
    },
    quickCheck: {
      question: 'What is $\\lim_{n \\to \\infty} D_2(10^n) / n$?',
      options: ['$\\log_2 10 \\approx 3.3219$', '$10$', '$\\log_{10} 2$'],
      answerIndex: 0,
      explanation: 'Theorem 3.3(b) gives $\\lim_{n\\to\\infty} D_b(a^n)/n = \\log_b a = \\log_2 10$: each decimal digit takes $\\approx 3.32$ binary bits.',
    },
  },
  '3/def-3.4': {
    whyItWorks:
      'Splitting $x = \\lfloor x \\rfloor + \\{x\\}$ handles the integer part identically to base-$b$ integers, while expanding $\\{x\\} \\in [0, 1)$ in negative powers $b^{-1}, b^{-2}, \\dots$ turns fractions into decimal-style strings cleanly across ANY base.',
    toyExample: {
      title: 'Converting Fraction 3/8 to Base 2 Radix Form',
      setup: 'Double $3/8$ repeatedly and read off the integer bits:',
      math: ['\\frac{3}{8} = \\frac{2}{8} + \\frac{1}{8} = 0\\cdot 2^{-1} + 1\\cdot 2^{-2} + 1\\cdot 2^{-3} = (0.011)_2'],
      result: 'Notice $1/3$ repeats infinitely in base $10$ ($(0.\\overline{3})_{10}$) yet terminates in one digit in base $3$ ($(0.1)_3$)!',
    },
    quickCheck: {
      question: 'Which fraction has a TERMINATING expansion in base $6$?',
      options: ['$1/5$', '$1/3$', '$1/7$'],
      answerIndex: 1,
      explanation: 'Since $3 \\mid 6$, $1/3 = 2/6 = (0.2)_6$ terminates in one digit, whereas $5, 7 \\nmid 6^k$ repeat forever in base $6$!',
    },
  },
  '3/thm-3.5': {
    whyItWorks:
      'Every step multiplies the remainder by $b$ modulo $q$. Primes of $q$ dividing $b$ get wiped out in finitely many steps ($q_0$ = preperiod $t$), leaving a coprime part $q_1$ whose cycle of powers $b^L \\equiv 1 \\pmod{q_1}$ dictates the exact period $L = \\operatorname{ord}_{q_1}(b)$!',
    toyExample: {
      title: 'Preperiod & Period of 7/60 in Base 10',
      setup: 'Split denominator $60 = 2^2 \\cdot 3 \\cdot 5$: $q_0 = 2^2 \\cdot 5 = 20$ ($10$-smooth part) and $q_1 = 3$ (coprime part):',
      math: ['q_0 = 20 \\mid 10^2 \\;(\\text{not } 10^1) \\implies t = 2, \\qquad \\operatorname{ord}_3(10) = 1 \\implies L = 1'],
      result: 'Matches $\\frac{7}{60} = 0.11\\overline{6}$ cleanly: preperiod length $2$ ($11$) followed by period $1$ ($\\overline{6}$)!',
    },
    quickCheck: {
      question: 'Why does $\\frac{1}{4}$ have a dual representation $(0.25)_{10} = (0.24\\overline{9})_{10}$ in base $10$?',
      options: [
        'Every terminating radix expansion in base $b$ has a dual ending in repeated digit $(b - 1)$',
        'Because $4$ is composite',
        'Only rational numbers with period $\\ge 2$ have two expansions',
      ],
      answerIndex: 0,
      explanation: 'Because $\\sum_{j=1}^{\\infty} (b - 1) b^{-j} = 1$, subtracting $1$ from the last nonzero digit and tailing infinite $(b-1)$s produces the exact same real limit!',
    },
  },
  '3/we-3.6': {
    whyItWorks:
      'Instead of multiplying by $2$ sixty-three times, squaring doubles the exponent every step ($1 \\to 2 \\to 4 \\to 8 \\dots$), so modular exponentiation reaches $2^{110}$ in just six squarings!',
    toyExample: {
      title: 'Compute 3¹¹ mod 10 by Repeated Squaring',
      setup: 'Write $11 = 8 + 2 + 1 = (1011)_2$ and square modulo $10$:',
      math: ['3^1 \\equiv 3,\\; 3^2 \\equiv 9,\\; 3^4 \\equiv 1,\\; 3^8 \\equiv 1 \\implies 3^{11} \\equiv 1 \\cdot 9 \\cdot 3 \\equiv 7 \\pmod{10}'],
      result: 'Three tiny multiplications give the exact units digit $7$ without computing $3^{11} = 177147$!',
    },
    quickCheck: {
      question: 'What is the period length $L$ of $1/7$ in base $2$?',
      options: ['$6$', '$3$', '$7$'],
      answerIndex: 1,
      explanation: 'Look at $\\operatorname{ord}_7(2)$: $2^1 = 2, 2^2 = 4, 2^3 = 8 \\equiv 1 \\pmod{7}$, so $1/7 = (0.\\overline{001})_2$ has period $L = 3$!',
    },
  },
  '3/thm-3.7': {
    whyItWorks:
      'Evaluating a polynomial $P(b)$ modulo $d$ replaces every occurrence of $b$ by its congruence class $v \\equiv b \\pmod d$. That single algebraic substitution spawns every digit test across every radix simultaneously!',
    toyExample: {
      title: 'Divisibility by 5 and 3 in Hexadecimal (Base 16)',
      setup: 'Observe $16 \\equiv 1 \\pmod{15}$ (so $3 \\mid 15, 5 \\mid 15$) and use base-$16$ polynomial evaluation:',
      math: ['(2A5)_{16} = 2\\cdot 16^2 + 10\\cdot 16 + 5 \\equiv 2 + 10 + 5 = 17 \\equiv 2 \\pmod{15}'],
      result: 'Because $16 - 1 = 15$, summing hex digits gives the exact remainder modulo $15$, $5$, and $3$!',
    },
    quickCheck: {
      question: 'If $(d_k \\dots d_0)_b$ is written in base $b = 8$ (octal), which modulus is tested by the PLAIN sum of octal digits?',
      options: ['$8$', '$7$', '$9$'],
      answerIndex: 1,
      explanation: 'Since $8 \\equiv 1 \\pmod{8 - 1 = 7}$, $P(8) \\equiv P(1) = \\sum d_i \\pmod{7}$: plain sum tests $7$, alternating sum tests $9 = 8 + 1$!',
    },
  },
  '3/thm-3.9': {
    whyItWorks:
      'Every time an addition column reaches $b$, it erases $b$ units from that column and drops $1$ carry into the next column, shrinking the digit sum by $b - 1$. That single carry conservation law explains both $S_b(m + n) \\le S_b(m) + S_b(n)$ AND $v_p(n!) = (n - S_p(n))/(p - 1)$!',
    toyExample: {
      title: 'Check S₁₀(68 + 47) Carry Drop & v₂(12!)',
      setup: 'Add $68 + 47 = 115$ (carries in columns $0$ and $1$: $c_{10}(68, 47) = 2$), and test $12 = (1100)_2$:',
      math: ['S(68)+S(47) - 9\\cdot 2 = 14 + 11 - 18 = 7 = S(115), \\qquad v_2(12!) = \\frac{12 - S_2(12)}{2 - 1} = 12 - 2 = 10'],
      result: 'Two base-$10$ carries subtract exactly $2 \\cdot 9 = 18$, while subtracting $2$ binary bits of $12$ gives $v_2(12!) = 10$!',
    },
    quickCheck: {
      question: 'When does equality $S_{10}(m + n) = S_{10}(m) + S_{10}(n)$ hold in base $10$?',
      options: [
        'Iff adding $m + n$ column-by-column produces ZERO carries',
        'Whenever $\\gcd(m, n) = 1$',
        'Whenever $9 \\mid (m + n)$',
      ],
      answerIndex: 0,
      explanation: 'Since $S_{10}(m + n) = S_{10}(m) + S_{10}(n) - 9\\,c_{10}(m, n)$, equality holds iff the carry count $c_{10}(m, n)$ is zero!',
    },
  },
  '3/def-3.10': {
    whyItWorks:
      'A string of $n$ ones in base $b$ equals $1 + b + \\dots + b^{n-1} = (b^n - 1)/(b - 1)$. Compressing all $n$ digits into one geometric ratio unlocks polynomial factoring ($b^{dk} - 1 = (b^d - 1)(\\dots)$) right away!',
    toyExample: {
      title: 'Spot Factorization of Base-b Repunit R_4^(b)',
      setup: 'Evaluate $R_4^{(b)} = (b^4 - 1)/(b - 1)$ algebraically via difference of squares:',
      math: ['(1111)_b = \\frac{b^4 - 1}{b - 1} = \\frac{b^2 - 1}{b - 1}(b^2 + 1) = (b + 1)(b^2 + 1) = (11)_b (101)_b'],
      result: 'Setting $b = 10$ gives $1111 = 11 \\cdot 101$, and setting $b = 2$ gives $15 = 3 \\cdot 5$ simultaneously!',
    },
    quickCheck: {
      question: 'What is the base-$2$ repunit $R_5^{(2)} = (11111)_2$ as a standard Mersenne number?',
      options: ['$2^5 - 1 = 31$', '$2^5 + 1 = 33$', '$2^4 - 1 = 15$'],
      answerIndex: 0,
      explanation: 'Here $b - 1 = 2 - 1 = 1$, so $(11\\dots 1)_2 = (2^n - 1)/(2 - 1) = 2^n - 1$; at $n = 5$ this is the Mersenne prime $31$!',
    },
  },
  '3/thm-3.12': {
    whyItWorks:
      'Because $R_n = (10^n - 1)/9$, any prime $p \\notin \\{2, 3, 5\\}$ divides $R_n$ iff $10^n \\equiv 1 \\pmod p$ (period multiple of $\\operatorname{ord}_p(10)$), while the special prime $p = 3$ cancels $9$ and lifts directly at rate $v_3(R_n) = v_3(n)$!',
    toyExample: {
      title: 'Test When 3ⁿ and When 7 Divide R_n',
      setup: 'Check $v_3(R_{18})$ ($18 = 3^2 \\cdot 2$) and compute $\\operatorname{ord}_7(10)$:',
      math: ['v_3(R_{18}) = v_3(18) = 2 \\;(9 \\mid R_{18},\\; 27 \\nmid R_{18}), \\qquad \\operatorname{ord}_7(10) = 6 \\implies 7 \\mid R_n \\iff 6 \\mid n'],
      result: 'Powers of $3$ track $v_3(n)$, while primes $p \\ge 7$ track divisibility by $\\operatorname{ord}_p(10)$!',
    },
    quickCheck: {
      question: 'For which indices $n \\ge 1$ does $37$ divide the decimal repunit $R_n$?',
      options: [
        'Iff $3 \\mid n$ (since $R_3 = 111 = 3 \\cdot 37$ gives $\\operatorname{ord}_{37}(10) = 3$)',
        'Only when $37 \\mid n$',
        'Never, because $37$ is prime',
      ],
      answerIndex: 0,
      explanation: 'Since $111 = 3 \\cdot 37$ and $10^1 \\equiv 10, 10^2 \\equiv 26, 10^3 \\equiv 1 \\pmod{37}$, $\\operatorname{ord}_{37}(10) = 3$, so $37 \\mid R_n \\iff 3 \\mid n$!',
    },
  },
  '3/thm-3.13': {
    whyItWorks:
      'In positional base $b$, column $i$ holds up to $b - 1$ before spilling into $b^{i+1}$. In factorial base, column $i$ weighs $i!$ and allows digit $0 \\le f_i \\le i$, so maxing every slot strictly hits $(t+1)! - 1 < (t+1)!$, guaranteeing unique integer signatures!',
    toyExample: {
      title: 'Encode 100 in Factorial Base by Dividing by 2, 3, 4, 5',
      setup: 'Take remainders modulo $2, 3, 4, 5$ right-to-left ($100 = 50\\cdot 2 + 0 \\to \\dots$):',
      math: ['100 = 4\\cdot 4! + 0\\cdot 3! + 2\\cdot 2! + 0\\cdot 1! = 96 + 4 = (4, 0, 2, 0)_!'],
      result: 'Reading bottom-to-top remainder digits gives unique factorial coefficients $f_1=0, f_2=2, f_3=0, f_4=4$!',
    },
    quickCheck: {
      question: 'What does the maximum possible factorial-base tail $\\sum_{i=1}^t i \\cdot i!$ equal?',
      options: ['$(t + 1)! - 1$', '$t!$', '$(t + 1)!$'],
      answerIndex: 0,
      explanation: 'Rewriting $i \\cdot i! = (i+1)! - i!$ telescopes completely to $(t+1)! - 1$, proving no overflow into column $(t+1)!$ can occur.',
    },
  },
  '3/thm-3.14': {
    whyItWorks:
      'Unlike decimals where $1/3$ repeats forever because $3$ never divides $10^k$, denominator $v$ ALWAYS divides $v!$, so greedy extraction in $\\{a_k / k!\\}$ MUST terminate completely with $r_v = 0$ by step $v$!',
    toyExample: {
      title: 'Factorial-Base Expansion of 5/12',
      setup: 'Run the greedy recursion $a_k = \\lfloor k r_{k-1} \\rfloor$ starting with $r_1 = 5/12$:',
      math: ['2\\cdot\\tfrac{5}{12} = \\tfrac{10}{12} \\;(a_2=0, r_2=\\tfrac{5}{6}), \\quad 3\\cdot\\tfrac{5}{6} = 2 + \\tfrac{1}{2} \\;(a_3=2, r_3=\\tfrac{1}{2}), \\quad 4\\cdot\\tfrac{1}{2} = 2 + 0 \\;(a_4=2)'],
      result: 'Check: $\\frac{2}{3!} + \\frac{2}{4!} = \\frac{1}{3} + \\frac{1}{12} = \\frac{5}{12}$, exact finite termination at $4!$!',
    },
    quickCheck: {
      question: 'By which factorial denominator $n!$ must EVERY positive rational $q = u/v$ ($v \\ge 2$) terminate?',
      options: ['$n \\le v$', '$n = v!$', 'Only when $v$ is prime'],
      answerIndex: 0,
      explanation: 'Multiplying $q = u/v$ by $v!$ clears the denominator into an integer $(v-1)!u$, forcing remaining fractional error $r_v \\in \\mathbb{Z} \\cap [0, 1) = \\{0\\}$!',
    },
  },
  '3/we-3.22': {
    whyItWorks:
      'Using all $10$ distinct digits hands you $9 \\mid N$ for free ($0+1+\\dots+9 = 45$), multiplying the $5$-one repunit $11111$ into $99999 = 10^5 - 1$. Mod $99999$ just adds the left and right $5$-digit blocks $X + Y = 99999$ with zero carries possible between distinct digits!',
    toyExample: {
      title: 'Construct and Verify a Valid 10-Digit Interesting Multiple',
      setup: 'Pick five distinct complementary pairs summing to $9$: $X = 10234$ forces $Y = 99999 - 10234 = 89765$:',
      math: ['N = 1023489765 = 10234 \\cdot 10^5 + 89765 = 10235 \\cdot 99999 = 11111 \\cdot 92115'],
      result: 'Check: $1023489765$ uses every digit $0\\text{–}9$ once ($a = 1 \\neq 0$) and divides evenly by $11111$!',
    },
    quickCheck: {
      question: 'Why must we multiply $5! \\cdot 2^5 = 3840$ by $9/10$ at the end of Worked Example 3.22?',
      options: [
        'Exactly $1/10$ of the valid zero-carry strings put $0$ in the first digit, forming only a $9$-digit number',
        'Because $9$ is prime',
        'To prevent duplicate digits in $Y$',
      ],
      answerIndex: 0,
      explanation: 'Each of the $10$ digits is equally likely to occupy position $a$, so $3840/10 = 384$ strings start with $a = 0$, leaving $3840 - 384 = 3456$ true $10$-digit integers.',
    },
  },
  '3/l2.13': {
    whyItWorks:
      'Think of binary bits of $n$: $2^m$ is the largest power of $2$, leaving $\\ell = n - 2^m$ extra people. Once those first $\\ell$ evens drop out, $2^m$ people remain and the pointer stands on $2\\ell + 1$, which then survives EVERY round of halving!',
    toyExample: {
      title: 'Binary Bit-Shift for n = 13',
      setup: 'Write $13 = 8 + 5 = (1101)_2$ ($\ell = 5$):',
      math: ['J(13) = 2(5) + 1 = 11, \\qquad (1\\underline{101})_2 \\xrightarrow{\\text{left-rotate MSB}} (\\underline{101}1)_2 = 11'],
      result: 'Taking the leading $1$-bit of $1101$ and slapping it onto the right end instantly outputs $1011_2 = 11$!',
    },
    quickCheck: {
      question: 'In a Josephus circle $1, 2, \\dots, 64$ (skip $1$, delete $2$, \\dots), what is the last number remaining?',
      options: ['$1$', '$63$', '$33$'],
      answerIndex: 0,
      explanation: 'Because $64 = 2^6$ has remainder $\\ell = 0$, $J(64) = 2(0) + 1 = 1$: every exact power of $2$ ends at $1$!',
    },
  },
  '3/l2.15': {
    whyItWorks:
      'Writing $\\overline{xyxyxy}$ as three shifted blocks $\\overline{xy} \\cdot 10101$ exposes four SQUAREFREE primes ($3\\cdot 7\\cdot 13\\cdot 37 = 10101$). To turn an unpaired prime exponent $v_p(10101) = 1$ into a multiple of $b \\ge 2$, the tiny 2-digit prefix $\\overline{xy} \\le 99$ would have to swallow ALL four primes: an impossible size blowup!',
    toyExample: {
      title: 'Check Squarefree Breakdown on N = 424242',
      setup: 'Factor $N = 424242 = 42 \\cdot 10101$ into primes:',
      math: ['424242 = (2\\cdot 3\\cdot 7) \\cdot (3\\cdot 7\\cdot 13\\cdot 37) = 2^1 \\cdot 3^2 \\cdot 7^2 \\cdot 13^1 \\cdot 37^1'],
      result: 'Even after $42$ supplies extra factors of $3$ and $7$, primes $13$ and $37$ remain stranded at exponent $1$, killing any $a^b$ ($b \\ge 2$)!',
    },
    quickCheck: {
      question: 'Which prime divisor bound destroys the possibility $\\overline{xyxyxy} = a^b$ ($b \\ge 2$)?',
      options: [
        '$v_p(10101) = 1$ for $p \\in \\{3,7,13,37\\}$ forces $10101 \\mid \\overline{xy}$, contradicting $\\overline{xy} \\le 99$',
        'Because $10101$ is prime',
        'Because every $\\overline{xyxyxy}$ is odd',
      ],
      answerIndex: 0,
      explanation: 'Every prime dividing squarefree $10101 = 3\\cdot 7\\cdot 13\\cdot 37$ has $v_p(10101) = 1 < b$, so $\\overline{xy}$ must contribute $\\ge 1$ copy of each prime, forcing $10101 \\mid \\overline{xy} \\le 99$.',
    },
  },
  '3/l3.4': {
    whyItWorks:
      'A pan balance with weights $1, 3, \\dots, 3^{26}$ computes a base-$3$ integer whose digits ARE the exact pan signs $\\{-1, 0, +1\\}$! Because base $3$ representation is unique, ONE scale reading gives you $27$ independent bits of information in parallel, and $3^3 = 27$ codewords crack the set in $3$ weighings!',
    toyExample: {
      title: 'Decode a 3-Weight Trial {1, 3, 9} from One Reading W = −5',
      setup: 'Suppose Left $-$ Right reads $W = -5$. Shift by $(3^3 - 1)/2 = 13$ to get standard base $3$:',
      math: ['-5 + 13 = 8 = (022)_3 \\implies (\\varepsilon_2, \\varepsilon_1, \\varepsilon_0) = (0-1, 2-1, 2-1) = (-1, +1, +1)'],
      result: 'Subtracting $1$ per ternary digit immediately proves weight $9$ is in the Right pan ($-1$) while weights $3$ and $1$ sit in Left ($-9 + 3 + 1 = -5$)!',
    },
    quickCheck: {
      question: 'Using powers of $3$ up to $3^{k-1}$ and balanced ternary, what is the MAXIMUM number of objects uniquely identified in $4$ weighings?',
      options: ['$3^4 = 81$', '$4^3 = 64$', '$2^4 = 16$'],
      answerIndex: 0,
      explanation: 'Each weighing assigns every object one of $3$ states $\\{-1, 0, +1\\}$, so $4$ weighings supply $3^4 = 81$ distinct ternary codewords.',
    },
  },
  '3/l3.5': {
    whyItWorks:
      'Forcing no $p$-term AP sounds geometric, but in base $p$ it becomes pure digit arithmetic! Look at the lowest nonzero base-$p$ column of any step $d = p^r d\'$: stepping $p$ times wraps that column cleanly through ALL $p$ residues mod $p$, guaranteeing digit $p-1$ appears, while banning $p-1$ creates the EXACT greedy sequence!',
    toyExample: {
      title: 'First 9 Terms of the p = 3 Cantor No-2 Sequence',
      setup: 'Convert $n = 0, 1, \\dots, 8$ to binary (base $p-1 = 2$) and read in ternary (base $p = 3$):',
      math: ['0\\mapsto 0,\\; 1\\mapsto 1,\\; 2=(10)_2\\mapsto 3,\\; 3=(11)_2\\mapsto 4,\\; 4=(100)_2\\mapsto 9,\\; 5=(101)_2\\mapsto 10,\\; 6\\mapsto 12,\\; 7\\mapsto 13,\\; 8\\mapsto 27'],
      result: 'Look at the first blocked integer $y = 2 = (2)_3$: replacing digit $2$ with $0, 1$ immediately exhibits the 3-term AP $0, 1, 2$!',
    },
    quickCheck: {
      question: 'In the USAMO 1995 sequence for prime $p = 5$, which integer $y > 0$ is skipped FIRST when building $a_n$ greedily?',
      options: ['$y = 4$ (base-$5$ digit $4 = p - 1$)', '$y = 5$', '$y = 3$'],
      answerIndex: 0,
      explanation: 'With digits allowed from $\\{0, 1, 2, 3\\}$, $a_0=0, a_1=1, a_2=2, a_3=3$, and $y = 4$ completes the $5$-term arithmetic progression $0, 1, 2, 3, 4$!',
    },
  },
};
