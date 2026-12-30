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
      'Writing a positive integer $n$ in base $b \\ge 2$ as $(d_k d_{k-1} \\dots d_1 d_0)_b$ amounts to evaluating the polynomial $P(X) = d_k X^k + \\dots + d_1 X + d_0$ at $X = b$, with each digit satisfying $0 \\le d_i \\le b - 1$. Viewing base-$b$ expansions as polynomial values puts the divisibility tests for $3, 9, 11, 7,$ and $13$ under one algebraic identity.',
    keyIdea:
      'Every standard divisibility rule in base $b$ comes from reducing $b$ modulo a divisor $m$: since $b \\equiv 1 \\pmod{b - 1}$, we have $P(b) \\equiv P(1) = \\sum d_i \\pmod{b - 1}$, and since $b \\equiv -1 \\pmod{b + 1}$, we have $P(b) \\equiv P(-1) = \\sum (-1)^i d_i \\pmod{b + 1}$.',
    whyItWorks:
      'Divisibility rules for $3, 9, 11, 7,$ and $13$ are often taught as unrelated procedures, yet all of them come from the single rule $P(u) \\equiv P(v) \\pmod m$ whenever $u \\equiv v \\pmod m$.\n\nReplacing $10$ by $1$ modulo $9$, by $-1$ modulo $11$, or replacing $1000 = 10^3$ by $-1$ modulo $1001 = 7 \\cdot 11 \\cdot 13$ reduces every place value at once.',
    steps: [
      {
        label: '1. Place value as polynomial evaluation',
        whyMove: 'Write any base-$b$ integer as a polynomial $P(b)$ so modular arithmetic on the single base $b$ governs every digit position at once.',
        lines: [
          {
            math: '(d_k \\dots d_1 d_0)_b = \\sum_{i=0}^k d_i b^i = P(b) \\qquad (0 \\le d_i \\le b - 1)',
            reason: 'The digits $d_k, \\dots, d_0$ are literally the integer coefficients of $P(X) = \\sum_{i=0}^k d_i X^i$.',
            highlight: true,
          },
          {
            math: '4729 = 4\\cdot 10^3 + 7\\cdot 10^2 + 2\\cdot 10 + 9, \\qquad (1011)_2 = 1\\cdot 2^3 + 0\\cdot 2^2 + 1\\cdot 2 + 1 = 11',
            reason: 'The exact same polynomial evaluation works in base $10$, base $2$, or any integer base $b \\ge 2$.',
          },
        ],
        math: [
          '(d_k \\dots d_1 d_0)_b = \\sum_{i=0}^k d_i b^i = P(b), \\qquad 0 \\le d_i \\le b - 1',
        ],
        note: 'For example, $4729 = 4 \\cdot 10^3 + 7 \\cdot 10^2 + 2 \\cdot 10 + 9$ in base $10$, and $(1011)_2 = 1 \\cdot 2^3 + 0 \\cdot 2^2 + 1 \\cdot 2 + 1 = 11$ in base $2$. The same polynomial form $P(b)$ governs every base $b \\ge 2$.',
        tag: 'b30-poly',
        chips: [{ text: '$(d_k \\dots d_0)_b = P(b)$', tone: 'blue', tag: 'b30-poly' }],
      },
      {
        label: '2. Digit sum modulo b − 1 and alternating sum modulo b + 1',
        whyMove: 'Choose a modulus where $b$ reduces to $1$ or $-1$ so every power $b^i$ collapses to $1$ or $(-1)^i$ inside $P(b)$.',
        lines: [
          {
            math: 'b \\equiv 1 \\pmod{b - 1} \\implies P(b) \\equiv P(1) = \\sum_{i=0}^k d_i \\pmod{b - 1}',
            reason: 'In base $10$, $b - 1 = 9$ (and its divisor $3$) gives the plain digit-sum rule; in base $16$, it tests $15$.',
            highlight: true,
          },
          {
            math: 'b \\equiv -1 \\pmod{b + 1} \\implies P(b) \\equiv P(-1) = \\sum_{i=0}^k (-1)^i d_i \\pmod{b + 1}',
            reason: 'In base $10$, $b + 1 = 11$ gives the alternating digit-sum rule ($+d_0 - d_1 + d_2 - \\dots$); in base $16$, it tests $17$.',
            highlight: true,
          },
        ],
        math: [
          'b \\equiv 1 \\pmod{b - 1} \\implies P(b) \\equiv \\sum_{i=0}^k d_i \\pmod{b - 1}; \\qquad b \\equiv -1 \\pmod{b + 1} \\implies P(b) \\equiv \\sum_{i=0}^k (-1)^i d_i \\pmod{b + 1}',
        ],
        note: 'In base $10$, $b - 1 = 9$ (along with its divisor $3$) yields the digit-sum test, while $b + 1 = 11$ yields the alternating digit-sum test. In base $16$, the same reductions give tests for $15$ and $17$.',
        isKeyManipulation: true,
        tag: 'b30-tests',
        chips: [{ text: '$b \\equiv \\pm 1 \\implies$ sum / alt-sum', tone: 'gold', tag: 'b30-tests' }],
      },
      {
        label: '3. Grouping digits into 3-digit blocks via 1001 = 7 · 11 · 13',
        whyMove: 'Group decimal digits into blocks of $3$ to switch to base $1000$, where $1000 + 1 = 1001$ splits into $7 \\cdot 11 \\cdot 13$.',
        lines: [
          {
            math: '10^3 = 1000 = 1001 - 1 \\equiv -1 \\pmod{1001} \\qquad (1001 = 7 \\cdot 11 \\cdot 13)',
            reason: 'Every $3$-digit shift multiplies by $-1$ modulo $1001$, and therefore modulo $7, 11,$ and $13$ simultaneously.',
          },
          {
            math: 'n = \\sum_{i \\ge 0} B_i (1000)^i \\equiv B_0 - B_1 + B_2 - \\dots \\pmod{1001}',
            reason: 'Partition $n$ from right to left into $3$-digit blocks $B_0, B_1, \\dots$ (base-$1000$ digits); alternating signs yields the remainder modulo $7, 11,$ and $13$ at once.',
            highlight: true,
          },
        ],
        math: [
          '10^3 = 1000 = 1001 - 1 \\equiv -1 \\pmod{1001} \\qquad (1001 = 7 \\cdot 11 \\cdot 13)',
          'n = \\sum_{i \\ge 0} B_i (1000)^i \\equiv B_0 - B_1 + B_2 - \\dots \\pmod{1001}',
        ],
        note: 'Partitioning a decimal integer $n$ into $3$-digit blocks from right to left rewrites it in base $1000$. Because $1000 = 1001 - 1 \\equiv -1$ modulo $1001 = 7 \\cdot 11 \\cdot 13$, the single alternating sum $B_0 - B_1 + B_2 - \\dots$ gives the residue modulo $7, 11,$ and $13$ simultaneously.',
        isKeyManipulation: true,
        tag: 'b30-1001',
        chips: [{ text: '$1001 = 7 \\cdot 11 \\cdot 13$', tone: 'violet', tag: 'b30-1001' }],
      },
      {
        label: '4. Base conversion by repeated Euclidean division',
        whyMove: 'Factor $b$ out of every higher term in $P(b)$ so dividing $n$ by $b$ reads off the units digit $d_0$ as the remainder.',
        lines: [
          {
            math: 'n = b\\bigl(d_k b^{k-1} + \\dots + d_1\\bigr) + d_0 \\qquad (0 \\le d_0 < b)',
            reason: 'By uniqueness in the Division Algorithm (Theorem 1.3), the remainder is $d_0$ and the quotient $(d_k \\dots d_1)_b$ shifts all higher digits right by one slot (or equals $0$ when $k = 0$).',
          },
          {
            math: '11 = 2(5) + 1,\\; 5 = 2(2) + 1,\\; 2 = 2(1) + 0,\\; 1 = 2(0) + 1 \\implies 11 = (1011)_2',
            reason: 'Iterating until the quotient reaches $0$ and reading remainders bottom-to-top recovers the unique base-$b$ expansion.',
            highlight: true,
          },
        ],
        math: [
          'n = b(d_k \\dots d_1)_b + d_0 \\quad (0 \\le d_0 < b) \\implies \\text{remainders read bottom-to-top spell } (d_k \\dots d_1 d_0)_b',
        ],
        note: 'Dividing $n$ by $b$ extracts the units digit $d_0$ as the remainder and shifts all higher digits one place right into the quotient. Iterating until the quotient hits $0$ recovers the unique base-$b$ digits from right to left.',
        tag: 'b30-conv',
        chips: [{ text: 'Remainders mod $b$ = digits', tone: 'green', tag: 'b30-conv' }],
      },
    ],
    takeaway:
      'Read a base-$b$ integer as $P(b)$ whenever a divisibility condition appears: choosing $r$ so that $b^r \\equiv \\pm 1 \\pmod d$ converts the test into a sum or alternating sum of $r$-digit blocks.',
    pitfall:
      'Reversing the sign alternation negates the remainder modulo $11$, $7$, or $13$. Start with $+1$ on the rightmost digit (or rightmost $3$-digit block) and alternate $-, +, -, \\dots$ moving left; for instance, $21 \\equiv 1 - 2 \\equiv 10 \\pmod{11}$, whereas $2 - 1 = 1$ gives the negated residue.',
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
      'Integers formed from repeated digits such as $111111$ or $444\\dots 4888\\dots 89$ reduce to ordinary algebra once each block of $n$ ones is written as $R_n = \\frac{10^n - 1}{9}$ (or $R_n^{(b)} = \\frac{b^n - 1}{b - 1}$ in base $b$). Converting repeated-digit strings into this closed form turns digit-pattern problems into exponential and polynomial algebra.',
    keyIdea:
      'Replace every repeated-digit block $\\underbrace{d d\\dots d}_n$ by $d \\cdot \\frac{10^n - 1}{9}$ and substitute $u = 10^n$. Long decimal patterns then become low-degree polynomials in $u$, such as $(2u + 1)^2 / 9$.',
    whyItWorks:
      'Multiplying $R_n = 1 + 10 + 10^2 + \\dots + 10^{n-1}$ by $9$ gives $\\underbrace{99\\dots 9}_n = 10^n - 1$ by telescoping. Dividing by $9$ replaces $n$ place-value terms with one exponential $10^n$, so divisibility, GCD identities, and square tests follow from standard factoring.',
    steps: [
      {
        label: '1. Writing a block of repeated digits as one exponential',
        whyMove: 'Sum the geometric progression $1 + b + \\dots + b^{n-1}$ to collapse an $n$-digit string of identical digits into a single power $b^n$.',
        lines: [
          {
            math: '(b - 1)(1 + b + b^2 + \\dots + b^{n-1}) = b^n - 1 \\implies R_n^{(b)} = (\\underbrace{11\\dots 1}_{n})_b = \\frac{b^n - 1}{b - 1}',
            reason: 'In any base $b \\ge 2$, multiplying $R_n^{(b)} = 1 + b + \\dots + b^{n-1}$ by $b - 1$ telescopes all intermediate powers of $b$, leaving $b^n - 1$.',
          },
          {
            math: 'R_n = \\frac{10^n - 1}{9}, \\qquad \\underbrace{dd\\dots d}_{n} = d \\cdot \\frac{10^n - 1}{9}',
            reason: 'For example, $111 = (10^3 - 1)/9$ and $777 = 7(10^3 - 1)/9$, replacing $n$ terms by one exponential.',
            highlight: true,
          },
        ],
        math: [
          'R_n := \\underbrace{11\\dots 1}_{n\\text{ ones}} = \\frac{10^n - 1}{9}, \\qquad \\underbrace{dd\\dots d}_{n} = d \\cdot \\frac{10^n - 1}{9}',
        ],
        note: 'For $n = 3$, this gives $111 = (1000 - 1)/9$ and $777 = 7(10^3 - 1)/9$. The same geometric series identity holds in any base $b \\ge 2$, yielding $(11\\dots 1)_b = (b^n - 1)/(b - 1)$.',
        isKeyManipulation: true,
        tag: 'b31-rep',
        chips: [{ text: '$R_n = (10^n - 1)/9$', tone: 'blue', tag: 'b31-rep' }],
      },
      {
        label: '2. Rewriting 44…488…89 as a square',
        whyMove: 'Rewrite the trailing $88\\dots 89$ as $88\\dots 8 + 1$ so both blocks have the same length $n$, then substitute $u = 10^n$ to reveal a quadratic.',
        lines: [
          {
            math: '\\underbrace{44\\dots 4}_{n}\\underbrace{88\\dots 8}_{n-1}9 = 4\\cdot \\frac{10^n - 1}{9}\\cdot 10^n + 8\\cdot \\frac{10^n - 1}{9} + 1',
            reason: 'Shifting the block of $n$ fours left by $10^n$ places both blocks on the common denominator $9$.',
          },
          {
            math: 'u := 10^n \\implies \\frac{4u(u - 1) + 8(u - 1) + 9}{9} = \\frac{4u^2 + 4u + 1}{9} = \\left(\\frac{2u + 1}{3}\\right)^2',
            reason: 'Expanding the numerator collects into the exact square $(2u + 1)^2$.',
            highlight: true,
          },
          {
            math: '2\\cdot 10^n + 1 \\equiv 2 + 1 = 3 \\equiv 0 \\pmod{3} \\implies \\frac{2\\cdot 10^n + 1}{3} = \\underbrace{66\\dots 6}_{n-1}7 \\in \\mathbb{Z}',
            reason: 'Checking integrality of the base completes the proof that $49 = 7^2$, $4489 = 67^2$, $444889 = 667^2$, and so on.',
          },
        ],
        math: [
          '\\underbrace{44\\dots 4}_{n}\\underbrace{88\\dots 8}_{n-1}9 = 4\\cdot \\frac{10^n - 1}{9}\\cdot 10^n + 8\\cdot \\frac{10^n - 1}{9} + 1',
          '= \\frac{4\\cdot 10^{2n} + 4\\cdot 10^n + 1}{9} = \\left(\\frac{2\\cdot 10^n + 1}{3}\\right)^2 = (\\underbrace{66\\dots 6}_{n-1}7)^2',
        ],
        note: 'Writing $\\underbrace{88\\dots 8}_{n-1}9 = \\underbrace{88\\dots 8}_{n} + 1$ and setting $u = 10^n$ simplifies the $2n$-digit number to $\\frac{4u^2 + 4u + 1}{9} = \\left(\\frac{2u + 1}{3}\\right)^2$.\n\nSince $2 \\cdot 10^n + 1$ has digit sum $2 + 1 = 3$, it is divisible by $3$. Thus the base is an integer, proving $49 = 7^2$, $4489 = 67^2$, $444889 = 667^2$, and the general case for all $n \\ge 1$.',
        isKeyManipulation: true,
        tag: 'b31-sq',
        chips: [{ text: '$44\\dots 488\\dots 89 = (66\\dots 67)^2$', tone: 'gold', tag: 'b31-sq' }],
      },
      {
        label: '3. Composite length implies composite repunit',
        whyMove: 'Partition a string of $mk$ ones into $k$ equal chunks of length $m$ so $R_m$ factors out directly.',
        lines: [
          {
            math: 'n = mk \\implies R_{mk} = \\underbrace{11\\dots 1}_{m} \\cdot \\bigl(1 + 10^m + 10^{2m} + \\dots + 10^{(k-1)m}\\bigr)',
            reason: 'Each chunk of $m$ ones is $R_m$ multiplied by a power of $10^m$, proving $m \\mid n \\implies R_m \\mid R_n$.',
            highlight: true,
          },
          {
            math: 'R_6 = 111111 = 111 \\cdot 1001 = 11 \\cdot 10101 \\implies \\text{prime } R_n \\; (n \\ge 2) \\text{ requires prime } n',
            reason: 'If $n = mk$ with $m, k \\ge 2$, both factors strictly exceed $1$, so $R_n$ is composite (note $R_1 = 1$ is neither prime nor composite).',
          },
        ],
        math: [
          'n = mk \\implies \\underbrace{11\\dots 1}_{mk} = \\underbrace{11\\dots 1}_{m} \\cdot \\bigl(1 + 10^m + 10^{2m} + \\dots + 10^{(k-1)m}\\bigr)',
        ],
        note: 'Splitting $R_{mk}$ into $k$ blocks of $m$ ones factors out $R_m$, showing that $m \\mid n$ implies $R_m \\mid R_n$; for example, $R_6 = 111111 = 111 \\cdot 1001 = 11 \\cdot 10101$. Hence for $n \\ge 2$, a repunit $R_n$ can be prime only when $n$ itself is prime (note that $R_1 = 1$ is not prime).',
        tag: 'b31-div',
        chips: [{ text: '$m \\mid n \\implies R_m \\mid R_n$', tone: 'violet', tag: 'b31-div' }],
      },
      {
        label: '4. Repunit GCD reduces to index GCD',
        whyMove: 'Align the top $n$ ones of $R_m$ with $10^{m-n} R_n$ and subtract so the remainder is the shorter repunit $R_{m-n}$.',
        lines: [
          {
            math: 'm > n \\implies R_m - 10^{m-n} R_n = R_{m-n} \\xrightarrow{\\text{Lem 1.9}} \\gcd(R_m, R_n) = \\gcd(R_{m-n}, R_n)',
            reason: 'By Lemma 1.9, subtracting a multiple of $R_n$ preserves the GCD and mirrors one subtraction step of the Euclidean algorithm inside the indices.',
          },
          {
            math: '\\gcd(R_m, R_n) = R_{\\gcd(m, n)} \\qquad (\\text{e.g., } \\gcd(R_6, R_9) = \\gcd(R_6, R_3) = R_3 = 111)',
            reason: 'Repeating until the two indices coincide terminates at $\\gcd(m, n)$ and outputs $R_{\\gcd(m, n)}$.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(R_m, R_n) = R_{\\gcd(m, n)} \\qquad (\\text{e.g., } \\gcd(R_6, R_9) = R_3 = 111)',
        ],
        note: 'For $m > n$, the identity $R_m - 10^{m-n} R_n = R_{m-n}$ yields $\\gcd(R_m, R_n) = \\gcd(R_{m-n}, R_n)$ directly by the Euclidean reduction step (Lem 1.9), mirroring one step of the Euclidean algorithm on the indices $m$ and $n$. Iterating until the indices match yields $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$.',
        tag: 'b31-gcd',
        chips: [{ text: '$\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$', tone: 'green', tag: 'b31-gcd' }],
      },
    ],
    takeaway:
      'When a problem defines integers by repeated digits, rewrite $\\overline{dd\\dots d}$ as $d(10^n - 1)/9$ right away; setting $u = 10^n$ usually exposes a quadratic or block factorization.',
    pitfall:
      'After simplifying an expression to a squared fraction such as $\\left(\\frac{2 \\cdot 10^n + 1}{3}\\right)^2$, do not skip verifying that the base is an integer. Checking $3 \\mid (2 \\cdot 10^n + 1)$ via the digit sum $2 + 1 = 3$ is required to conclude that the number is a perfect square.',
    relations: [
      { kind: 'motivates', target: '3/def-3.10' },
      { kind: 'motivates', target: '3/lem-3.11' },
      { kind: 'motivates', target: '3/thm-3.12' },
    ],
  },
];
