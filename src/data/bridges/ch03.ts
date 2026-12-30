import type { ProofItemData } from '../types';

export const CH03_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-3.0',
    chapter: 3,
    badge: 'Bridge 3.0',
    title: 'Base-b Numbers Are Just Polynomials Evaluated at b',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 3.1 & Thm 3.8',
    statement:
      'Writing a positive integer $n$ in base $b \\ge 2$ as $(d_k d_{k-1} \\dots d_1 d_0)_b$ is the same as evaluating the polynomial $P(X) = d_k X^k + \\dots + d_1 X + d_0$ at $X = b$, where each digit satisfies $0 \\le d_i \\le b - 1$. This viewpoint puts the divisibility tests for $3, 9, 11, 7,$ and $13$ under one algebraic rule.',
    keyIdea:
      'Treat a base-$b$ number as a polynomial $P(b)$ and swap $b$ for its remainder: modulo $b - 1$, every power of $b$ leaves remainder $1$ (giving the digit sum, as for $9$ in base $10$), while modulo $b + 1$, powers of $b$ alternate $+1, -1, +1, \\dots$ (giving the alternating digit sum, as for $11$).',
    whyItWorks:
      'School rules for $3, 9, 11, 7,$ and $13$ look like separate tricks, yet all of them follow from one fact: if $u \\equiv v \\pmod m$, then $P(u) \\equiv P(v) \\pmod m$.\n\nIn base $10$, we can plug in $1$ for $10$ mod $9$, plug in $-1$ for $10$ mod $11$, or plug in $-1$ for $1000$ mod $1001 = 7 \\cdot 11 \\cdot 13$. Every place value simplifies at once.',
    steps: [
      {
        label: '1. Place value as polynomial evaluation',
        whyMove: 'Write any base-$b$ integer as $P(b)$ so modular arithmetic on $b$ acts on all digits at once.',
        lines: [
          {
            math: '(d_k \\dots d_1 d_0)_b = \\sum_{i=0}^k d_i b^i = P(b) \\qquad (0 \\le d_i \\le b - 1)',
            reason: 'The base-$b$ digits $d_k, \\dots, d_0$ are the coefficients of $P(X) = \\sum_{i=0}^k d_i X^i$.',
            highlight: true,
          },
          {
            math: '4729 = 4\\cdot 10^3 + 7\\cdot 10^2 + 2\\cdot 10 + 9, \\qquad (1011)_2 = 1\\cdot 2^3 + 0\\cdot 2^2 + 1\\cdot 2 + 1 = 11',
            reason: 'Both base $10$ and base $2$ follow the same polynomial form, and the rule holds for any base $b \\ge 2$.',
          },
        ],
        math: [
          '(d_k \\dots d_1 d_0)_b = \\sum_{i=0}^k d_i b^i = P(b), \\qquad 0 \\le d_i \\le b - 1',
        ],
        note: 'A place-value string is shorthand for a polynomial evaluated at the base. For example, $4729$ evaluates $4X^3 + 7X^2 + 2X + 9$ at $X = 10$, while $(1011)_2$ evaluates $X^3 + X + 1$ at $X = 2$.',
        tag: 'b30-poly',
        chips: [{ text: '$(d_k \\dots d_0)_b = P(b)$', tone: 'blue', tag: 'b30-poly' }],
      },
      {
        label: '2. Digit sum modulo b − 1 and alternating sum modulo b + 1',
        whyMove: 'Pick a modulus where $b$ reduces to $1$ or $-1$ so every power $b^i$ simplifies right away.',
        lines: [
          {
            math: 'b \\equiv 1 \\pmod{b - 1} \\implies P(b) \\equiv P(1) = \\sum_{i=0}^k d_i \\pmod{b - 1}',
            reason: 'Every power $b^i$ leaves remainder $1$ modulo $b - 1$, leaving the plain sum of digits.',
            highlight: true,
          },
          {
            math: 'b \\equiv -1 \\pmod{b + 1} \\implies P(b) \\equiv P(-1) = \\sum_{i=0}^k (-1)^i d_i \\pmod{b + 1}',
            reason: 'Powers $b^i$ alternate between $+1$ and $-1$ modulo $b + 1$, starting with $+d_0$ at the right.',
            highlight: true,
          },
        ],
        math: [
          'b \\equiv 1 \\pmod{b - 1} \\implies P(b) \\equiv \\sum_{i=0}^k d_i \\pmod{b - 1}; \\qquad b \\equiv -1 \\pmod{b + 1} \\implies P(b) \\equiv \\sum_{i=0}^k (-1)^i d_i \\pmod{b + 1}',
        ],
        note: 'In base $10$, $b - 1 = 9$ (and its divisor $3$) gives the digit-sum test, while $b + 1 = 11$ gives the alternating test. In base $16$, the exact same reductions test $15$ and $17$.',
        isKeyManipulation: true,
        tag: 'b30-tests',
        chips: [{ text: '$b \\equiv \\pm 1 \\implies$ sum / alt-sum', tone: 'gold', tag: 'b30-tests' }],
      },
      {
        label: '3. Grouping digits into 3-digit blocks via 1001 = 7 · 11 · 13',
        whyMove: 'Group decimal digits in threes to work in base $1000$, where $1000 + 1 = 1001 = 7 \\cdot 11 \\cdot 13$.',
        lines: [
          {
            math: '10^3 = 1000 = 1001 - 1 \\equiv -1 \\pmod{1001} \\qquad (1001 = 7 \\cdot 11 \\cdot 13)',
            reason: 'Since $1000 \\equiv -1 \\pmod{1001}$, each $3$-digit shift flips the sign modulo $7$, $11$, and $13$.',
          },
          {
            math: 'n = \\sum_{i \\ge 0} B_i (1000)^i \\equiv B_0 - B_1 + B_2 - \\dots \\pmod{1001}',
            reason: 'Reading $n$ in base $1000$ gives blocks $B_0, B_1, \\dots$ from right to left, and alternating their signs preserves the remainder.',
            highlight: true,
          },
        ],
        math: [
          '10^3 = 1000 = 1001 - 1 \\equiv -1 \\pmod{1001} \\qquad (1001 = 7 \\cdot 11 \\cdot 13)',
          'n = \\sum_{i \\ge 0} B_i (1000)^i \\equiv B_0 - B_1 + B_2 - \\dots \\pmod{1001}',
        ],
        note: 'Splitting a decimal integer into $3$-digit chunks from the right turns it into a base-$1000$ number. Because $1001 = 7 \\cdot 11 \\cdot 13$, one alternating sum $B_0 - B_1 + B_2 - \\dots$ tests all three primes together.',
        isKeyManipulation: true,
        tag: 'b30-1001',
        chips: [{ text: '$1001 = 7 \\cdot 11 \\cdot 13$', tone: 'violet', tag: 'b30-1001' }],
      },
      {
        label: '4. Base conversion by repeated Euclidean division',
        whyMove: 'Factor $b$ out of every term above $d_0$ so dividing $n$ by $b$ leaves the last digit as the remainder.',
        lines: [
          {
            math: 'n = b\\bigl(d_k b^{k-1} + \\dots + d_1\\bigr) + d_0 \\qquad (0 \\le d_0 < b)',
            reason: 'By uniqueness in the Division Algorithm (Theorem 1.3), the remainder is $d_0$ and the quotient shifts the remaining digits right (or equals $0$ when $k = 0$).',
          },
          {
            math: '11 = 2(5) + 1,\\; 5 = 2(2) + 1,\\; 2 = 2(1) + 0,\\; 1 = 2(0) + 1 \\implies 11 = (1011)_2',
            reason: 'Dividing by $2$ until the quotient hits $0$ and reading remainders from bottom to top spells $(1011)_2$.',
            highlight: true,
          },
        ],
        math: [
          'n = b(d_k \\dots d_1)_b + d_0 \\quad (0 \\le d_0 < b) \\implies \\text{remainders read bottom-to-top spell } (d_k \\dots d_1 d_0)_b',
        ],
        note: 'Each Euclidean division by $b$ peels off the rightmost base-$b$ digit and drops the remaining digits one place to the right. Stopping once the quotient reaches $0$ recovers the full expansion in reverse order.',
        tag: 'b30-conv',
        chips: [{ text: 'Remainders mod $b$ = digits', tone: 'green', tag: 'b30-conv' }],
      },
    ],
    takeaway:
      'Read a base-$b$ number as $P(b)$: picking $r$ with $b^r \\equiv \\pm 1 \\pmod d$ turns divisibility by $d$ into a sum or alternating sum of $r$-digit blocks.',
    pitfall:
      'Flipping the signs negates the remainder mod $11$, $7$, or $13$. Start with $+1$ on the rightmost digit or block: $21 \\equiv 1 - 2 \\equiv 10 \\pmod{11}$, not $1$.',
    relations: [
      { kind: 'motivates', target: '3/thm-3.1' },
      { kind: 'motivates', target: '3/thm-3.12' },
      { kind: 'motivates', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'bridge-3.1',
    chapter: 3,
    badge: 'Bridge 3.1',
    title: 'Why Repunits 111…1 Are Just Geometric Series (bⁿ − 1)/(b − 1)',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 3.10 & Thm 3.12',
    statement:
      'Repeated-digit numbers like $111111$ or $444\\dots 4888\\dots 89$ become ordinary algebra once a block of $n$ ones is written as $R_n = \\frac{10^n - 1}{9}$ (or $R_n^{(b)} = \\frac{b^n - 1}{b - 1}$ in base $b$). This closed form turns digit patterns into polynomial and exponential identities.',
    keyIdea:
      'Replace any repeated block of digits by $d(10^n - 1)/9$, then substitute $u = 10^n$. Long decimal patterns turn into short polynomials you can factor directly.',
    whyItWorks:
      'Multiplying $1 + 10 + 10^2 + \\dots + 10^{n-1}$ by $9$ gives $\\underbrace{99\\dots 9}_n = 10^n - 1$. Dividing back by $9$ packs $n$ place-value terms into a single exponential, so factoring, squares, and GCDs work by standard algebra.',
    steps: [
      {
        label: '1. Writing a block of repeated digits as one exponential',
        whyMove: 'Sum the geometric series $1 + b + \\dots + b^{n-1}$ to pack $n$ copies of the same digit into one power $b^n$.',
        lines: [
          {
            math: '(b - 1)(1 + b + b^2 + \\dots + b^{n-1}) = b^n - 1 \\implies R_n^{(b)} = (\\underbrace{11\\dots 1}_{n})_b = \\frac{b^n - 1}{b - 1}',
            reason: 'Multiplying $1 + b + \\dots + b^{n-1}$ by $b - 1$ cancels every middle term and leaves $b^n - 1$.',
          },
          {
            math: 'R_n = \\frac{10^n - 1}{9}, \\qquad \\underbrace{dd\\dots d}_{n} = d \\cdot \\frac{10^n - 1}{9}',
            reason: 'Setting $b = 10$ writes $n$ copies of $1$ as $(10^n - 1)/9$, and scaling by $d$ gives $n$ copies of $d$.',
            highlight: true,
          },
        ],
        math: [
          'R_n := \\underbrace{11\\dots 1}_{n\\text{ ones}} = \\frac{10^n - 1}{9}, \\qquad \\underbrace{dd\\dots d}_{n} = d \\cdot \\frac{10^n - 1}{9}',
        ],
        note: 'For $n = 3$, this formula produces $111 = (1000 - 1)/9$ and $777 = 7(10^3 - 1)/9$. The exact same identity holds in every base $b \\ge 2$, turning $(11\\dots 1)_b$ into $(b^n - 1)/(b - 1)$.',
        isKeyManipulation: true,
        tag: 'b31-rep',
        chips: [{ text: '$R_n = (10^n - 1)/9$', tone: 'blue', tag: 'b31-rep' }],
      },
      {
        label: '2. Rewriting 44…488…89 as a square',
        whyMove: 'Split the trailing $88\\dots 89$ as $88\\dots 8 + 1$ so both blocks have length $n$, then set $u = 10^n$.',
        lines: [
          {
            math: '\\underbrace{44\\dots 4}_{n}\\underbrace{88\\dots 8}_{n-1}9 = 4\\cdot \\frac{10^n - 1}{9}\\cdot 10^n + 8\\cdot \\frac{10^n - 1}{9} + 1',
            reason: 'The $n$ fours sit $n$ places to the left, so shifting them by $10^n$ puts both blocks over $9$.',
          },
          {
            math: 'u := 10^n \\implies \\frac{4u(u - 1) + 8(u - 1) + 9}{9} = \\frac{4u^2 + 4u + 1}{9} = \\left(\\frac{2u + 1}{3}\\right)^2',
            reason: 'Substituting $u = 10^n$ turns the numerator into $4u^2 + 4u + 1 = (2u + 1)^2$.',
            highlight: true,
          },
          {
            math: '2\\cdot 10^n + 1 \\equiv 2 + 1 = 3 \\equiv 0 \\pmod{3} \\implies \\frac{2\\cdot 10^n + 1}{3} = \\underbrace{66\\dots 6}_{n-1}7 \\in \\mathbb{Z}',
            reason: 'Since $2 \\cdot 10^n + 1$ has digit sum $3$, it is divisible by $3$, so the square root is an integer.',
          },
        ],
        math: [
          '\\underbrace{44\\dots 4}_{n}\\underbrace{88\\dots 8}_{n-1}9 = 4\\cdot \\frac{10^n - 1}{9}\\cdot 10^n + 8\\cdot \\frac{10^n - 1}{9} + 1',
          '= \\frac{4\\cdot 10^{2n} + 4\\cdot 10^n + 1}{9} = \\left(\\frac{2\\cdot 10^n + 1}{3}\\right)^2 = (\\underbrace{66\\dots 6}_{n-1}7)^2',
        ],
        note: 'Writing $\\underbrace{88\\dots 8}_{n-1}9 = \\underbrace{88\\dots 8}_{n} + 1$ aligns both blocks and gives $\\left(\\frac{2u + 1}{3}\\right)^2$. Because $3 \\mid (2 \\cdot 10^n + 1)$, the base is an integer for every $n \\ge 1$ ($49 = 7^2$, $4489 = 67^2$, $\\dots$).',
        isKeyManipulation: true,
        tag: 'b31-sq',
        chips: [{ text: '$44\\dots 488\\dots 89 = (66\\dots 67)^2$', tone: 'gold', tag: 'b31-sq' }],
      },
      {
        label: '3. Composite length implies composite repunit',
        whyMove: 'Split a string of $mk$ ones into $k$ equal chunks of length $m$ so $R_m$ factors out.',
        lines: [
          {
            math: 'n = mk \\implies R_{mk} = \\underbrace{11\\dots 1}_{m} \\cdot \\bigl(1 + 10^m + 10^{2m} + \\dots + 10^{(k-1)m}\\bigr)',
            reason: 'Each chunk of $m$ ones contributes $R_m$ times a power of $10^m$, proving $m \\mid n \\implies R_m \\mid R_n$.',
            highlight: true,
          },
          {
            math: 'R_6 = 111111 = 111 \\cdot 1001 = 11 \\cdot 10101 \\implies \\text{prime } R_n \\; (n \\ge 2) \\text{ requires prime } n',
            reason: 'When $m, k \\ge 2$, both factors exceed $1$, so $R_n$ is composite (and $R_1 = 1$ is not prime).',
          },
        ],
        math: [
          'n = mk \\implies \\underbrace{11\\dots 1}_{mk} = \\underbrace{11\\dots 1}_{m} \\cdot \\bigl(1 + 10^m + 10^{2m} + \\dots + 10^{(k-1)m}\\bigr)',
        ],
        note: 'Grouping $R_{mk}$ into $k$ blocks of $m$ ones pulls out a factor of $R_m$; for instance, $R_6 = 111111 = 111 \\cdot 1001 = 11 \\cdot 10101$. Thus for $n \\ge 2$, a prime repunit $R_n$ can occur only when $n$ itself is prime.',
        tag: 'b31-div',
        chips: [{ text: '$m \\mid n \\implies R_m \\mid R_n$', tone: 'violet', tag: 'b31-div' }],
      },
      {
        label: '4. Repunit GCD reduces to index GCD',
        whyMove: 'Shift $R_n$ left by $10^{m-n}$ to match the top $n$ ones of $R_m$, then subtract them off.',
        lines: [
          {
            math: 'm > n \\implies R_m - 10^{m-n} R_n = R_{m-n} \\xrightarrow{\\text{Lem 1.9}} \\gcd(R_m, R_n) = \\gcd(R_{m-n}, R_n)',
            reason: 'By Lemma 1.9, subtracting a multiple of $R_n$ keeps the GCD unchanged and subtracts $n$ from the index $m$.',
          },
          {
            math: '\\gcd(R_m, R_n) = R_{\\gcd(m, n)} \\qquad (\\text{e.g., } \\gcd(R_6, R_9) = \\gcd(R_6, R_3) = R_3 = 111)',
            reason: 'Repeating this subtraction runs the Euclidean algorithm on the indices until both reach $\\gcd(m, n)$.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(R_m, R_n) = R_{\\gcd(m, n)} \\qquad (\\text{e.g., } \\gcd(R_6, R_9) = \\gcd(R_6, R_3) = R_3 = 111)',
        ],
        note: 'For $m > n$, clearing the top $n$ ones of $R_m$ leaves the shorter repunit $R_{m-n}$, so Lemma 1.9 mirrors one Euclidean step inside the subscripts. Continuing until both indices match gives $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$.',
        tag: 'b31-gcd',
        chips: [{ text: '$\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$', tone: 'green', tag: 'b31-gcd' }],
      },
    ],
    takeaway:
      'Rewrite repeated digits $\\overline{dd\\dots d}$ as $d(10^n - 1)/9$ right away. Setting $u = 10^n$ turns long patterns into clean polynomials or block factors.',
    pitfall:
      'Reaching a squared fraction like $\\left(\\frac{2 \\cdot 10^n + 1}{3}\\right)^2$ is not the end: check that $3$ divides the numerator so the root is an integer.',
    relations: [
      { kind: 'motivates', target: '3/def-3.10' },
      { kind: 'motivates', target: '3/lem-3.11' },
      { kind: 'motivates', target: '3/thm-3.12' },
    ],
  },
];
