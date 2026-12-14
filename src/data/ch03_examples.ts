import type { ProofItemData } from './types';

export const CH03_EXAMPLE_L1_ITEMS: ProofItemData[] = [
  {
    id: 'we-3.15',
    chapter: 3,
    badge: 'WE 3.15',
    title: 'Multi-Modulus Digit Reconstruction (792 | 13xy45z)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton §4.3, Problem 24',
    priority: 'essential',
    page: 111,
    statement:
      'If $792$ divides the seven-digit integer $\\overline{13xy45z}$, find all possible triples of digits $(x, y, z)$.',
    keyIdea:
      'Factor $792 = 8 \\cdot 9 \\cdot 11$ into pairwise coprime moduli, then apply Theorem 3.8 sequentially: modulo $8$ pins $z$, modulo $9$ restricts $x + y$, and modulo $11$ restricts $x - y$ with a parity filter.',
    steps: [
      {
        label: '1. Split 792 = 8 · 9 · 11 and Pin z via Mod 8',
        math: [
          'N := \\overline{13xy45z}, \\qquad 792 = 8 \\cdot 9 \\cdot 11 \\quad (\\text{pairwise coprime}) \\implies 8 \\mid N,\\; 9 \\mid N,\\; 11 \\mid N',
          '8 \\mid \\overline{45z} = 448 + (2 + z) \\implies 8 \\mid (2 + z), \\quad 2 \\le 2 + z \\le 11 \\implies z = 6',
        ],
        note: 'By Theorem 1.8(c) and Theorem 3.8(f), testing the last three digits immediately freezes $z = 6$.',
        tag: 'm792-8',
        chips: [{ text: '$z = 6$', tone: 'blue', tag: 'm792-8' }],
      },
      {
        label: '2. Restrict x + y via Mod 9',
        math: [
          'S(N) = 1 + 3 + x + y + 4 + 5 + 6 = 19 + x + y',
          '9 \\mid (19 + x + y) \\iff x + y \\equiv 8 \\pmod{9} \\implies x + y \\in \\{8, 17\\}',
        ],
        note: 'Since $x$ and $y$ are single digits ($0 \\le x, y \\le 9$), their sum sits inside $[0, 18]$; requiring $x + y \\equiv 8 \\pmod 9$ leaves only two tiny possibilities: $x + y = 8$ or $x + y = 17$.',
        tag: 'm792-9',
        chips: [{ text: '$x + y \\in \\{8, 17\\}$', tone: 'green', tag: 'm792-9' }],
      },
      {
        label: '3. Restrict x - y via Mod 11 & Parity Filter',
        math: [
          'S_{\\text{alt}}(N) = z - 5 + 4 - y + x - 3 + 1 = 3 + x - y',
          '11 \\mid (3 + x - y) \\iff x - y \\equiv 8 \\pmod{11} \\implies x - y \\in \\{-3, 8\\}',
          '(x + y) + (x - y) = 2x \\implies x + y \\equiv x - y \\pmod{2}',
        ],
        note: 'Here is a classic 2-second filter: $x + y$ and $x - y$ MUST have the same parity (their sum is $2x$, even), which instantly kills $(8, -3)$ and $(17, 8)$ and leaves just two tiny systems to solve!',
        isKeyManipulation: true,
        tag: 'm792-11',
        chips: [{ text: '$x + y \\equiv x - y \\pmod{2}$', tone: 'gold', tag: 'm792-11' }],
      },
      {
        label: '4. Solve Remaining Pairs & Verify',
        math: [
          '(x + y, x - y) = (8, 8) \\implies (x, y) = (8, 0) \\; (\\text{valid})',
          '(x + y, x - y) = (17, -3) \\implies (x, y) = (7, 10) \\; (\\text{invalid, } y > 9)',
          '1380456 = 792 \\times 1743 \\implies (x, y, z) = (8, 0, 6)',
        ],
        note: 'Only $(x, y, z) = (8, 0, 6)$ stays inside $\\{0, \\dots, 9\\}$, confirmed by $792 \\times 1743 = 1380456$.',
        tag: 'm792-ans',
        chips: [{ text: '$(x, y, z) = (8, 0, 6)$', tone: 'violet', tag: 'm792-ans' }],
      },
    ],
    takeaway:
      'Whenever a composite divisor splits into $2^k \\cdot 9 \\cdot 11$ (such as $72, 88, 396,$ or $792$), always run the tail test ($2^k$) first to freeze the trailing digits, then pair $x + y \\pmod 9$ with $x - y \\pmod{11}$ using the parity filter $x + y \\equiv x - y \\pmod 2$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'we-3.16',
    chapter: 3,
    badge: 'WE 3.16',
    title: 'Six-Digit Cyclic Swap (7 · abcdef = 6 · defabc)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu Example 1.45',
    priority: 'essential',
    page: 112,
    statement:
      'The product of $7$ and the six-digit number $\\overline{abcdef}$ is equal to the product of $6$ and the six-digit number $\\overline{defabc}$. Find these two six-digit numbers.',
    keyIdea:
      'Treat the two $3$-digit halves $X = \\overline{abc}$ and $Y = \\overline{def}$ as base-$1000$ digits to get $6994 X = 5993 Y$, strip $\\gcd(6994, 5993) = 13$ via $1001$, and bound $Y \\le 999$.',
    steps: [
      {
        label: '1. Convert to a Base-1000 Linear Diophantine Equation',
        math: [
          'X = \\overline{abc}, \\quad Y = \\overline{def} \\quad (100 \\le X, Y \\le 999)',
          '7(1000 X + Y) = 6(1000 Y + X) \\iff 6994 X = 5993 Y',
        ],
        note: 'Because both $\\overline{abcdef}$ and $\\overline{defabc}$ are six-digit numbers, both $3$-digit blocks satisfy $100 \\le X, Y \\le 999$.',
        tag: 'swap-eq',
        chips: [{ text: '$6994 X = 5993 Y$', tone: 'blue', tag: 'swap-eq' }],
      },
      {
        label: '2. Strip gcd(6994, 5993) via 1001 = 7 · 11 · 13',
        math: [
          '\\gcd(6994, 5993) = \\gcd(5993,\\; 6994 - 5993) = \\gcd(5993, 1001)',
          '5993 = 6 \\cdot 1001 - 13 = 13 \\cdot 461, \\qquad 7 \\nmid 461,\\; 11 \\nmid 461 \\implies \\gcd = 13',
          '538 X = 461 Y, \\qquad \\gcd(538, 461) = 1',
        ],
        note: 'Subtracting the two coefficients exposes $1001 = 7 \\cdot 11 \\cdot 13$ immediately, reducing the equation by $13$ in two lines.',
        isKeyManipulation: true,
        tag: 'swap-gcd',
        chips: [{ text: '$6994 - 5993 = 1001$', tone: 'gold', tag: 'swap-gcd' }],
      },
      {
        label: '3. Apply Euclid\'s Lemma & Pin k = 1 via Y <= 999',
        math: [
          '461 \\mid X,\\; 538 \\mid Y \\implies X = 461k,\\; Y = 538k \\quad (k \\in \\mathbb{Z}_{>0})',
          'Y \\le 999 \\implies k = 1 \\implies (X, Y) = (461, 538)',
          '7 \\times 461538 = 3230766 = 6 \\times 538461',
        ],
        note: 'Since $k \\ge 2$ forces $Y \\ge 1076 > 999$, $k = 1$ is forced uniquely, giving $461538$ and $538461$.',
        tag: 'swap-ans',
        chips: [{ text: '$461538$ and $538461$', tone: 'green', tag: 'swap-ans' }],
      },
    ],
    takeaway:
      'When a number undergoes a cyclic block shift of length $r$, rewrite it as $10^r X + Y$ and $10^r Y + X$: subtracting coefficients immediately brings out $10^r + 1$ (here $1001 = 7 \\cdot 11 \\cdot 13$), letting you strip the GCD in two lines.',
    relations: [
      { kind: 'requires', target: '1/lem-1.9' },
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'we-3.17',
    chapter: 3,
    badge: 'WE 3.17',
    title: 'Base-n Repunit (11111)_n as a Perfect Square',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu Example 1.48',
    priority: 'essential',
    page: 112,
    statement:
      'Determine all positive integers $n \\ge 2$ such that the base-$n$ repunit $R_5^{(n)} = (11111)_n = n^4 + n^3 + n^2 + n + 1$ is a perfect square.',
    keyIdea:
      'Multiply $M(n) = n^4 + n^3 + n^2 + n + 1$ by $4$ to eliminate parity cases completely: $4 M(n)$ sits strictly between $(2n^2 + n)^2$ and $(2n^2 + n + 2)^2$, leaving $(2n^2 + n + 1)^2$ as the sole possible square.',
    steps: [
      {
        label: '1. Scale by 4 to Clear the Half-Integer Middle Term',
        math: [
          'M(n) := n^4 + n^3 + n^2 + n + 1 = y^2 \\iff 4 M(n) = (2y)^2',
          '4 M(n) = 4n^4 + 4n^3 + 4n^2 + 4n + 4',
        ],
        note: 'Because $n^3$ has an odd coefficient ($1$), completing the square directly would introduce $\\frac{1}{2} n$; multiplying by $4$ keeps every coefficient integral with zero parity casework.',
        isKeyManipulation: true,
        tag: 'r5-scale4',
        chips: [{ text: '$4 M(n) = 4n^4 + 4n^3 + 4n^2 + 4n + 4$', tone: 'gold', tag: 'r5-scale4' }],
      },
      {
        label: '2. Sandwich 4M(n) Strictly Between Squares',
        math: [
          '(2n^2 + n)^2 = 4n^4 + 4n^3 + n^2 < 4 M(n)',
          '(2n^2 + n + 2)^2 = 4n^4 + 4n^3 + 9n^2 + 4n + 4 > 4 M(n)',
        ],
        note: 'For every $n \\ge 2$, $n^2 < 4n^2 + 4n + 4$ and $9n^2 > 4n^2$, so both inequalities are strict. The ONLY integer strictly between $2n^2 + n$ and $2n^2 + n + 2$ is $2n^2 + n + 1$.',
        isKeyManipulation: true,
        tag: 'r5-sand',
        chips: [{ text: '$(2n^2+n)^2 < 4M(n) < (2n^2+n+2)^2$', tone: 'blue', tag: 'r5-sand' }],
      },
      {
        label: '3. Solve the Forced Equality 4M(n) = (2n^2 + n + 1)^2',
        math: [
          '4n^4 + 4n^3 + 4n^2 + 4n + 4 = (2n^2 + n + 1)^2 = 4n^4 + 4n^3 + 5n^2 + 2n + 1',
          'n^2 - 2n - 3 = (n - 3)(n + 1) = 0 \\implies n = 3 \\quad (n \\ge 2)',
          'R_5^{(3)} = 81 + 27 + 9 + 3 + 1 = 121 = 11^2',
        ],
        note: 'Because $4M(n)$ is squeezed strictly between $(2n^2 + n)^2$ and $(2n^2 + n + 2)^2$, the ONLY square it can possibly equal is the middle one $(2n^2 + n + 1)^2$; solving that quadratic with $n \\ge 2$ pins down $n = 3$ uniquely, where $(11111)_3 = 121 = 11^2$!',
        tag: 'r5-ans',
        chips: [{ text: '$n = 3,\\; R_5^{(3)} = 11^2$', tone: 'green', tag: 'r5-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Direct Integer Squares via Parity Split',
        summary: 'Without scaling by $4$, split on the parity of $n \\ge 2$ to squeeze $M(n)$ directly between consecutive integer squares.',
        steps: [
          {
            label: '1. Even Case: n = 2m',
            math: [
              '(n^2 + m)^2 = n^4 + n^3 + \\tfrac{1}{4} n^2 < M(n) < n^4 + n^3 + \\tfrac{9}{4} n^2 + n + 1 = (n^2 + m + 1)^2',
            ],
            note: 'For every even $n = 2m \\ge 2$, $M(n)$ is trapped strictly between two consecutive integer squares, so no even $n$ works.',
            isKeyManipulation: true,
            tag: 'r5-alt-even',
            chips: [{ text: 'Even $n$: strictly trapped', tone: 'blue', tag: 'r5-alt-even' }],
          },
          {
            label: '2. Odd Case: n = 2m + 1',
            math: [
              '(n^2 + m)^2 = n^4 + n^3 - \\tfrac{3}{4} n^2 - \\tfrac{1}{2} n + \\tfrac{1}{4} < M(n)',
              '(n^2 + m + 1)^2 - M(n) = \\frac{(n - 3)(n + 1)}{4} \\ge 0',
            ],
            note: 'For odd $n \\ge 3$, $M(n)$ lies in $((n^2 + m)^2, (n^2 + m + 1)^2]$, achieving equality solely when $n = 3$.',
            isKeyManipulation: true,
            tag: 'r5-alt-odd',
            chips: [{ text: 'Odd $n$: equality at $n = 3$', tone: 'gold', tag: 'r5-alt-odd' }],
          },
        ],
      },
    ],
    takeaway:
      'Whenever testing whether a degree-$4$ polynomial $P(n)$ with odd cubic coefficient is a perfect square, multiply by $4$ first: $4 P(n)$ sits between $(2n^2 + n)^2$ and $(2n^2 + n + 2)^2$, forcing $4 P(n) = (2n^2 + n + 1)^2$ with zero parity casework!',
    relations: [
      { kind: 'requires', target: '3/def-3.10' },
      { kind: 'motivates', target: '11/thm-11.4' },
    ],
  },
  {
    id: 'we-3.18',
    chapter: 3,
    badge: 'WE 3.18',
    title: 'Alternating Sum in Factorial Base',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu Example 1.49 / AIME II 2000',
    priority: 'essential',
    page: 113,
    statement:
      'Given that $(f_1, f_2, f_3, \\dots, f_j)$ is the factorial base expansion of $N = 16! - 32! + 48! - 64! + \\dots + 1968! - 1984! + 2000!$, meaning $N = \\sum_{i=1}^j f_i \\cdot i!$ with $0 \\le f_i \\le i$ and $f_j > 0$, find the value of $f_1 - f_2 + f_3 - f_4 + \\dots + (-1)^{j-1} f_j$.',
    keyIdea:
      'Pair adjacent terms as $(32m + 16)! - (32m)!$ and telescope each block via $(k + 1)! - k! = k \\cdot k!$, reading off the unique factorial-base digits directly via Theorem 3.13.',
    steps: [
      {
        label: '1. Telescope (n + 16)! - n! into Valid Factorial-Base Digits',
        math: [
          '(n + 16)! - n! = \\sum_{k=n}^{n+15} \\bigl((k + 1)! - k!\\bigr) = \\sum_{k=n}^{n+15} k \\cdot k!',
        ],
        note: 'Because every coefficient $f_k = k$ automatically satisfies $0 \\le f_k \\le k$, this block is ALREADY in legal factorial-base form on $\\{n, n + 1, \\dots, n + 15\\}$.',
        isKeyManipulation: true,
        tag: 'afb-tele',
        chips: [{ text: '$(k+1)! - k! = k \\cdot k!$', tone: 'gold', tag: 'afb-tele' }],
      },
      {
        label: '2. Decompose N into 63 Pairwise Disjoint Supports',
        math: [
          'N = 16! + \\sum_{m=1}^{62} \\bigl((32m + 16)! - (32m)!\\bigr) = 1 \\cdot 16! + \\sum_{m=1}^{62} \\sum_{k=32m}^{32m+15} k \\cdot k!',
        ],
        note: 'Since $1984 = 32 \\cdot 62$ and $2000 = 32 \\cdot 62 + 16$, the $63$ index supports $\\{16\\}$ and $[32m, 32m + 15]$ ($1 \\le m \\le 62$) are pairwise disjoint, with highest index $j = 1999$. By Theorem 3.13, these are the exact digits $f_1, \\dots, f_{1999}$: $f_{16} = 1$, $f_k = k$ on each $[32m, 32m + 15]$, and $0$ elsewhere.',
        tag: 'afb-blocks',
        chips: [{ text: '$62$ blocks $[32m, 32m+15]$ + $\\{16\\}$', tone: 'blue', tag: 'afb-blocks' }],
      },
      {
        label: '3. Sum the Alternating Series Pair-by-Pair',
        math: [
          'i = 16:\\; (-1)^{15} f_{16} = -1',
          '(-1)^{2t - 1}(2t) + (-1)^{2t}(2t + 1) = -2t + (2t + 1) = +1',
          '\\sum_{i=1}^{1999} (-1)^{i-1} f_i = 62 \\cdot 8 - 1 = 496 - 1 = 495',
        ],
        note: 'Each block $[32m, 32m + 15]$ splits into $8$ adjacent pairs $(2t, 2t + 1)$, each contributing $+1$, for $+8$ per block across $62$ blocks minus $1$ at $i = 16$, giving $495$.',
        tag: 'afb-sum',
        chips: [{ text: '$62 \\cdot 8 - 1 = 495$', tone: 'green', tag: 'afb-sum' }],
      },
    ],
    takeaway:
      'Whenever an alternating sum of factorials appears in a factorial-base problem, group consecutive differences $B! - A! = \\sum_{k=A}^{B-1} k \\cdot k!$: every coefficient lands automatically at its maximum legal digit $f_k = k$, and Theorem 3.13 guarantees uniqueness on disjoint blocks.',
    relations: [
      { kind: 'requires', target: '3/thm-3.13' },
    ],
  },
  {
    id: 'we-3.19',
    chapter: 3,
    badge: 'WE 3.19',
    title: 'Digit Sums Under Multiplication (Russia 1999) & Iteration (IMO 1976)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 1.54 (Russia 1999) & IMO 1976',
    priority: 'essential',
    page: 114,
    statement:
      '(a) (*Russia 1999*) In the decimal expansion of $n \\in \\mathbb{Z}_{>0}$, each digit (except the leftmost) is strictly greater than the digit immediately to its left. Find $S(9n)$. (b) (*IMO 1976*) Let $A = S(4444^{4444})$ and $B = S(A)$. Find $S(B)$.',
    keyIdea:
      'In (a), compute $9n = 10n - n$ column-by-column where strict monotonicity forces a borrow ONLY in the units column and telescopes the sum to $9$; in (b), apply $S(\\cdot)$ three times to trap $S(B) \\in [1, 12]$, then pin the exact value modulo $9$.',
    steps: [
      {
        label: '1. Part (a): Column-by-Column Subtraction 9n = 10n - n',
        math: [
          'n = \\overline{a_k a_{k-1} \\dots a_1 a_0}, \\qquad 1 \\le a_k < a_{k-1} < \\dots < a_1 < a_0 \\le 9',
          '\\text{Units: } 10 - a_0, \\quad \\text{Tens: } a_0 - a_1 - 1, \\quad \\text{Higher } (1 \\le i \\le k-1):\\; a_i - a_{i+1}, \\quad \\text{Lead: } a_k',
        ],
        note: 'For single-digit $k = 0$, $9a_0$ has digits $a_0 - 1$ and $10 - a_0$, summing to $9$. For $k \\ge 1$, the units column borrows $1$ from the tens column; because $a_0 > a_1$ gives $a_0 - 1 \\ge a_1$ and $a_i > a_{i+1}$ for all $i \\ge 1$, ZERO further borrows occur!',
        isKeyManipulation: true,
        tag: 'ds-rus',
        chips: [{ text: 'Borrow ONLY in units column', tone: 'gold', tag: 'ds-rus' }],
      },
      {
        label: '2. Part (a): Telescoping Sum Equals 9',
        math: [
          'S(9n) = a_k + \\sum_{i=1}^{k-1} (a_i - a_{i+1}) + (a_0 - a_1 - 1) + (10 - a_0) = 9',
        ],
        note: 'Every digit variable $a_0, a_1, \\dots, a_k$ cancels completely, leaving $S(9n) = 9$ for EVERY strictly increasing integer $n$.',
        tag: 'ds-rus9',
        chips: [{ text: '$S(9n) = 9$', tone: 'green', tag: 'ds-rus9' }],
      },
      {
        label: '3. Part (b): Three Upper Bounds Collapse S(B) into [1, 12]',
        math: [
          'N = 4444^{4444} < (10^4)^{4444} = 10^{17776} \\implies A = S(N) \\le 9 \\cdot 17776 = 159{,}984',
          'B = S(A) \\le S(99{,}999) = 45, \\qquad 1 \\le S(B) \\le S(39) = 3 + 9 = 12',
        ],
        note: 'Three iterations of digit-sum bounding shrink a $16000$-digit giant straight into the tiny window $[1, 12]$.',
        tag: 'ds-imo-bnd',
        chips: [{ text: '$1 \\le S(B) \\le 12$', tone: 'blue', tag: 'ds-imo-bnd' }],
      },
      {
        label: '4. Part (b): Pin S(B) Modulo 9',
        math: [
          'S(B) \\equiv B \\equiv A \\equiv 4444^{4444} \\pmod{9}',
          '4444 \\equiv 16 \\equiv -2 \\pmod{9}, \\quad (-2)^3 = -8 \\equiv 1 \\pmod{9}, \\quad 4444 = 3 \\cdot 1481 + 1',
          '4444^{4444} \\equiv (-2)^{3 \\cdot 1481 + 1} \\equiv 1^{1481} \\cdot (-2) \\equiv 7 \\pmod{9} \\implies S(B) = 7',
        ],
        note: 'Watch how two simple tools team up: the digit-count bound squeezes $S(B)$ down to $[1, 12]$, while casting out nines pins $S(B) \\equiv 4444^{4444} \\equiv 7 \\pmod 9$, and $7$ is the ONLY number in $[1, 12]$ leaving remainder $7$ mod $9$!',
        isKeyManipulation: true,
        tag: 'ds-imo-mod9',
        chips: [{ text: '$S(B) = 7$', tone: 'violet', tag: 'ds-imo-mod9' }],
      },
    ],
    takeaway:
      'For iterated digit-sum problems ($S(S(S(N)))$), two lines finish almost any giant power: (1) use $N < 10^D \\implies S(N) \\le 9D$ repeatedly until the range shrinks below $18$; (2) evaluate $N \\pmod 9$ using $a^3 \\equiv \\pm 1 \\pmod 9$ to isolate the unique integer.',
    relations: [
      { kind: 'requires', target: '3/thm-3.3' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'we-3.20',
    chapter: 3,
    badge: 'WE 3.20',
    title: 'n-Digit Multiples of 5^n Using Only Odd Digits',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu Example 1.53 / USAMO 2003',
    priority: 'essential',
    page: 115,
    statement:
      'Prove that for every positive integer $n$, there exists an $n$-digit positive integer divisible by $5^n$ whose decimal digits are all odd.',
    keyIdea:
      'Induct on $n$ by prepending an odd digit $d \\in \\{1, 3, 5, 7, 9\\}$: $d \\cdot 10^n + 5^n M = 5^n (2^n d + M)$, and because $\\{1, 3, 5, 7, 9\\}$ is a complete residue system modulo $5$ with $\\gcd(2^n, 5) = 1$, a unique odd $d$ makes $5 \\mid (2^n d + M)$.',
    steps: [
      {
        label: '1. Base Case (n = 1) & Prefix-Induction Setup',
        math: [
          'N_1 = 5 \\quad (\\text{1-digit, odd, } 5^1 \\mid 5)',
          'N = \\overline{a_{n-1}\\dots a_0} = 5^n M \\implies N_d := d \\cdot 10^n + N = d \\cdot 5^n 2^n + 5^n M = 5^n(2^n d + M)',
        ],
        note: 'Prepending any odd digit $d \\in \\{1, 3, 5, 7, 9\\}$ preserves $5^n$-divisibility automatically and creates an $(n + 1)$-digit odd-digit integer.',
        tag: 'odd5-setup',
        chips: [{ text: '$N_d = 5^n(2^n d + M)$', tone: 'blue', tag: 'odd5-setup' }],
      },
      {
        label: '2. Complete Residue System Modulo 5 Forces a Unique d',
        math: [
          '\\{r \\bmod 5 : r \\in \\{1, 3, 5, 7, 9\\}\\} = \\{0, 1, 2, 3, 4\\}, \\qquad \\gcd(2^n, 5) = 1',
          '5 \\mid 2^n(d_1 - d_2) \\implies 5 \\mid (d_1 - d_2) \\implies d_1 = d_2',
        ],
        note: 'By Euclid\'s Lemma (Theorem 1.8(d)), the five values $\\{2^n d + M : d \\in \\{1, 3, 5, 7, 9\\}\\}$ leave all five distinct remainders modulo $5$.',
        isKeyManipulation: true,
        tag: 'odd5-crs',
        chips: [{ text: '$\\{1,3,5,7,9\\}$ is CRS mod $5$', tone: 'gold', tag: 'odd5-crs' }],
      },
      {
        label: '3. Inductive Step & Explicit Trace',
        math: [
          '\\exists!\\, d \\in \\{1, 3, 5, 7, 9\\} : 5 \\mid (2^n d + M) \\implies 5^{n+1} \\mid N_d',
          'N_1 = 5 \\to N_2 = 75 = 3 \\cdot 5^2 \\to N_3 = 375 = 3 \\cdot 5^3 \\to N_4 = 9375 = 15 \\cdot 5^4',
        ],
        note: 'This completes the induction, constructing a unique tower of odd-digit multiples $5, 75, 375, 9375, \\dots$.',
        tag: 'odd5-trace',
        chips: [{ text: '$5 \\to 75 \\to 375 \\to 9375$', tone: 'green', tag: 'odd5-trace' }],
      },
    ],
    takeaway:
      'Divisibility by $5^n$ (or $2^n$) depends only on the last $n$ digits (Theorem 3.8(f)), so prefix-induction $N_d = d \\cdot 10^n + p^n M = p^n ((10/p)^n d + M)$ works whenever the allowed digit set forms a complete residue system modulo $p$! (Directly powers Problem L2.17.)',
    relations: [
      { kind: 'requires', target: '1/lem-1.16' },
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'we-3.21',
    chapter: 3,
    badge: 'WE 3.21',
    title: 'Base-2 to Base-3 Bijection (Sums of Distinct Powers of 3)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'MONT / Titu Intro 39(2) / AIME 1986',
    priority: 'essential',
    page: 116,
    statement:
      'The strictly increasing sequence $1, 3, 4, 9, 10, 12, 13, \\dots$ consists of all positive integers that are powers of $3$ or sums of distinct powers of $3$. Find the $100$-th term of this sequence.',
    keyIdea:
      'Identify the sequence with positive integers whose base-$3$ digits lie in $\\{0, 1\\}$, prove the digit-reading map $\\Phi : (\\varepsilon_m \\dots \\varepsilon_0)_2 \\mapsto (\\varepsilon_m \\dots \\varepsilon_0)_3$ is strictly order-preserving, and evaluate $\\Phi(100)$.',
    steps: [
      {
        label: '1. Characterize S as Base-3 Digits in {0, 1}',
        math: [
          'S = \\left\\{\\sum_{i=0}^{m} \\varepsilon_i 3^i > 0 : \\varepsilon_i \\in \\{0, 1\\}\\right\\}, \\qquad \\Phi\\!\\left(\\sum_{i=0}^{m} \\varepsilon_i 2^i\\right) := \\sum_{i=0}^{m} \\varepsilon_i 3^i',
        ],
        note: 'By uniqueness of both base-$2$ and base-$3$ expansions (Theorem 3.1), $\\Phi : \\mathbb{Z}_{>0} \\to S$ is a bijection.',
        tag: 'b23-bij',
        chips: [{ text: '$\\Phi: (\\varepsilon_m\\dots\\varepsilon_0)_2 \\mapsto (\\varepsilon_m\\dots\\varepsilon_0)_3$', tone: 'blue', tag: 'b23-bij' }],
      },
      {
        label: '2. Prove Strict Order-Preservation of Φ',
        math: [
          'j < k \\implies \\varepsilon_r(j) = 0,\\; \\varepsilon_r(k) = 1 \\text{ at highest differing bit } r',
          '\\Phi(k) - \\Phi(j) \\ge 3^r - \\sum_{i=0}^{r-1} 3^i = 3^r - \\frac{3^r - 1}{2} = \\frac{3^r + 1}{2} > 0',
        ],
        note: 'Because $\\Phi$ is strictly increasing and bijective onto $S$, the $k$-th term of $S$ is literally $\\Phi(k)$!',
        isKeyManipulation: true,
        tag: 'b23-ord',
        chips: [{ text: '$\\Phi(k) - \\Phi(j) \\ge \\frac{3^r + 1}{2} > 0$', tone: 'gold', tag: 'b23-ord' }],
      },
      {
        label: '3. Convert 100 to Binary and Read in Base 3',
        math: [
          '100 = 64 + 32 + 4 = (1100100)_2',
          '\\Phi(100) = (1100100)_3 = 3^6 + 3^5 + 3^2 = 729 + 243 + 9 = 981',
        ],
        note: 'Reading the binary bits of $100 = (1100100)_2$ as powers of $3$ instead of powers of $2$ gives $3^6 + 3^5 + 3^2 = 729 + 243 + 9 = 981$; skipping all $99$ earlier terms in one single base conversion!',
        tag: 'b23-100',
        chips: [{ text: '$\\Phi(100) = 981$', tone: 'green', tag: 'b23-100' }],
      },
    ],
    takeaway:
      'Whenever a set $S$ restricts base-$b$ digits to a $d$-element subset $D \\subseteq \\{0, \\dots, b - 1\\}$, translating the $k$-th term of $S$ is an instant base-$d$ to base-$b$ digit morphism, because lexicographic order on digits is identical in every base (reused in Problem L3.5!).',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
      { kind: 'motivates', target: '3/l3.5' },
    ],
  },
  {
    id: 'we-3.22',
    chapter: 3,
    badge: 'WE 3.22',
    title: 'Pandigital 10-Digit Multiples of 11111',
    kind: 'WE',
    stage: 'Ex',
    mode: 'live',
    liveModuleId: 'pandigital-repunit',
    source: 'Titu Intro 32 / Russia 1998',
    priority: 'essential',
    page: 117,
    bookFigure: 'Fig 3.4 · Columnwise Zero-Carry Decomposition of X + Y = 99999',
    statement:
      'A $10$-digit positive integer is called **interesting** if all $10$ of its digits are distinct and it is divisible by $11111$. How many interesting integers are there?',
    keyIdea:
      'All $10$ distinct digits sum to $45$, automatically supplying $9 \\mid N$ and upgrading $11111 \\mid N$ to $99999 \\mid N$; split into two $5$-digit blocks $X + Y = 99999$, where distinct digits forbid carries and lock five complementary pairs summing to $9$.',
    steps: [
      {
        label: '1. Upgrade 11111 | N to 99999 | N via Pandigital Digit Sum',
        math: [
          'N := \\overline{abcdefghij} \\;(\\text{all 10 digits distinct}), \\qquad S(N) = 0 + 1 + \\dots + 9 = 45 \\implies 9 \\mid N',
          '\\gcd(9, 11111) = 1 \\implies 9 \\cdot 11111 = 99999 \\mid N',
        ],
        note: 'Because $S(11111) = 5$ is coprime to $9$ and $S(N) = 45$ makes every pandigital string divisible by $9$, Theorem 1.8(c) immediately upgrades the divisor from $11111$ to $10^5 - 1 = 99999$.',
        tag: 'pan-99999',
        chips: [{ text: '$99999 \\mid N$', tone: 'blue', tag: 'pan-99999' }],
      },
      {
        label: '2. Fold Into Five-Digit Blocks X + Y = 99999',
        math: [
          'X := \\overline{abcde},\\; Y := \\overline{fghij}: \\quad N = 10^5 X + Y \\equiv X + Y \\equiv 0 \\pmod{99999}',
          '0 < X + Y < 2 \\cdot 99999 \\implies X + Y = 99999',
        ],
        note: 'Replacing $10^5 \\equiv 1 \\pmod{99999}$ folds the $10$-digit number into a $5$-digit addition $X + Y \\equiv 0 \\pmod{99999}$; strict positivity and $< 199998$ pin $X + Y = 99999$ uniquely.',
        tag: 'pan-split',
        chips: [{ text: '$X + Y = 99999$', tone: 'violet', tag: 'pan-split' }],
      },
      {
        label: '3. Distinct Digits Bound Column Sum ≤ 17 (Zero Carries)',
        math: [
          '\\text{Distinct digits} \\implies \\text{max column sum } 8 + 9 = 17 < 19 \\implies \\text{ZERO carries!}',
          'a + f = b + g = c + h = d + i = e + j = 9',
        ],
        note: 'If any column produced a carry, the rightmost such column (receiving carry $0$) would have to sum to $19$ to leave digit $9$ and carry $1$, impossible since two distinct digits sum to at most $17$. Thus every column sums to $9$.',
        isKeyManipulation: true,
        tag: 'pan-nocarry',
        chips: [{ text: 'Max sum $8+9=17 < 19$ ⇒ 0 carries', tone: 'gold', tag: 'pan-nocarry' }],
      },
      {
        label: '4. Count 5! · 2⁵ Minus Leading Zero a = 0 → 3456',
        math: [
          '\\text{5 pairs: } \\{0, 9\\},\\; \\{1, 8\\},\\; \\{2, 7\\},\\; \\{3, 6\\},\\; \\{4, 5\\} \\implies 5! \\cdot 2^5 = 120 \\cdot 32 = 3840 \\text{ strings}',
          '\\text{Exclude } a = 0 \\text{ (fraction } \\tfrac{1}{10} \\text{ by symmetry): } \\frac{9}{10} \\cdot 3840 = 3456',
        ],
        note: 'Conversely, every such string uses all $10$ digits once and satisfies $X + Y = 99999 \\implies 99999 \\mid (10^5 X + Y) = N$. Removing the $1/10$ starting with $a = 0$ leaves $3456$ interesting integers.',
        tag: 'pan-count',
        chips: [{ text: '$\\frac{9}{10} \\cdot 5! \\cdot 2^5 = 3456$', tone: 'green', tag: 'pan-count' }],
      },
    ],
    takeaway:
      'Two classic reflexes combined: (1) any pandigital number (using $0\\text{–}9$ once) is automatically divisible by $9$, turning a repunit divisor $R_5 = 11111$ into $10^5 - 1 = 99999$; (2) distinct digits have column sum $\\le 17 < 19$, forcing zero carries in $X + Y = 99999$ and locking complementary pairs $\\{d, 9 - d\\}$.',
    pitfall:
      'Forgetting to subtract the $384$ strings starting with leading digit $a = 0$ yields $3840$ instead of the true $10$-digit count $3456$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '3/def-3.2' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'l1.1',
    chapter: 3,
    badge: 'L1.1',
    title: 'Base-9 Divisibility Rules',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton §4.3, Problem 5',
    page: 118,
    statement:
      'Establish divisibility criteria by $3$ and by $8$ for integers written in base $9$, and use your rules to test whether $(447836)_9$ is divisible by $3$ and by $8$.',
    keyIdea:
      'Apply Theorem 3.7 with $b = 9$: since $3 \\mid 9^1$, divisibility by $3$ checks only the units digit $a_0$; since $8 = 9 - 1$, divisibility by $8$ checks the base-$9$ digit sum $S_9(N)$.',
    steps: [
      {
        label: '1. Derive the Base-9 Criterion for 3',
        math: [
          'N = \\sum_{i=0}^{k} a_i 9^i = (a_k \\dots a_1 a_0)_9, \\qquad 3 \\mid 9^1 \\implies N \\equiv a_0 \\pmod{3}',
        ],
        note: 'By Theorem 3.7(d) with $b = 9$ and $r = 1$, $3 \\mid N$ iff $3$ divides its last base-$9$ digit $a_0$.',
        tag: 'b9-3',
        chips: [{ text: '$3 \\mid N \\iff 3 \\mid a_0$', tone: 'blue', tag: 'b9-3' }],
      },
      {
        label: '2. Derive the Base-9 Criterion for 8',
        math: [
          '8 \\mid (9 - 1) \\implies N \\equiv \\sum_{i=0}^{k} a_i = S_9(N) \\pmod{8}',
        ],
        note: 'Just as $10 \\equiv 1 \\pmod 9$ creates the decimal rule of $9$, in base $9$ we have $9 \\equiv 1 \\pmod 8$, so every place value $9^i \\equiv 1 \\pmod 8$, making $N$ congruent to the sum of its base-$9$ digits modulo $8$!',
        isKeyManipulation: true,
        tag: 'b9-8',
        chips: [{ text: '$8 \\mid N \\iff 8 \\mid S_9(N)$', tone: 'gold', tag: 'b9-8' }],
      },
      {
        label: '3. Test N = (447836)₉',
        math: [
          'a_0 = 6 \\; (3 \\mid 6) \\implies 3 \\mid N',
          'S_9(N) = 4 + 4 + 7 + 8 + 3 + 6 = 32 = 8 \\cdot 4 \\implies 8 \\mid N',
        ],
        note: 'The last digit $6$ is divisible by $3$ and the digit sum $32$ is divisible by $8$; since $\\gcd(3, 8) = 1$, both tests passing confirms $(447836)_9$ is divisible by $3$, $8$, and their product $24$!',
        tag: 'b9-test',
        chips: [{ text: '$3 \\mid N$ and $8 \\mid N$', tone: 'green', tag: 'b9-test' }],
      },
    ],
    takeaway:
      'In any base $b$, divisors of $b$ inspect only the last digit (just as $2$ and $5$ do in base $10$), while divisors of $b - 1$ inspect the digit sum (just as $3$ and $9$ do in base $10$).',
    relations: [
      { kind: 'requires', target: '3/thm-3.7' },
    ],
  },
  {
    id: 'l1.2',
    chapter: 3,
    badge: 'L1.2',
    title: 'Digit Reversals and Even Palindromes',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton §4.3, Problem 19',
    priority: 'essential',
    page: 118,
    statement:
      'Let $N$ be a positive decimal integer and $\\operatorname{rev}(N)$ be the integer formed by reversing its digits (allowing leading zeros to drop). Prove that: (a) $9 \\mid (N - \\operatorname{rev}(N))$; (b) every decimal palindrome with an even number of digits is divisible by $11$.',
    keyIdea:
      'Reversing digits permutes the digit multiset without changing $S(N) \\equiv N \\pmod 9$; in an even-length palindrome, mirror indices $i$ and $2m - 1 - i$ have opposite parity and cancel pairwise in $S_{\\text{alt}}(P)$.',
    steps: [
      {
        label: '1. Part (a): Digit-Sum Invariance Under Reversal',
        math: [
          'N = \\overline{a_k \\dots a_1 a_0}, \\qquad \\operatorname{rev}(N) = \\sum_{i=0}^{k} a_{k-i} 10^i',
          'N \\equiv S(N) = S(\\operatorname{rev}(N)) \\equiv \\operatorname{rev}(N) \\pmod{9} \\implies 9 \\mid (N - \\operatorname{rev}(N))',
        ],
        note: 'Any trailing zeros of $N$ become harmless leading zeros in $\\operatorname{rev}(N)$ contributing $0$ to the sum, so $S(N) = S(\\operatorname{rev}(N))$.',
        tag: 'pal-rev',
        chips: [{ text: '$S(N) = S(\\operatorname{rev}(N))$', tone: 'blue', tag: 'pal-rev' }],
      },
      {
        label: '2. Part (b): Opposite-Parity Mirror Pairing in Even Palindromes',
        math: [
          'P = \\overline{a_{2m-1} a_{2m-2} \\dots a_1 a_0}, \\qquad a_{2m-1-i} = a_i \\quad (0 \\le i \\le m - 1)',
          '(2m - 1 - i) + i = 2m - 1 \\text{ (odd)} \\implies (-1)^{2m-1-i} = -(-1)^i',
        ],
        note: 'Because $2m - 1$ is ODD, the mirror indices $i$ and $(2m - 1) - i$ ALWAYS have opposite parity; so one copy of each digit sits in an even slot ($+$) and its twin sits in an odd slot ($-$)!',
        isKeyManipulation: true,
        tag: 'pal-pair',
        chips: [{ text: '$(-1)^{2m-1-i} = -(-1)^i$', tone: 'gold', tag: 'pal-pair' }],
      },
      {
        label: '3. Exact Cancellation of Alternating Digit Sum',
        math: [
          'S_{\\text{alt}}(P) = \\sum_{i=0}^{m-1} \\bigl((-1)^i a_i + (-1)^{2m-1-i} a_{2m-1-i}\\bigr) = \\sum_{i=0}^{m-1} \\bigl((-1)^i - (-1)^i\\bigr) a_i = 0',
          'P \\equiv S_{\\text{alt}}(P) = 0 \\pmod{11} \\implies 11 \\mid P',
        ],
        note: 'Every mirror pair contributes $(+a_i) + (-a_i) = 0$ to the alternating digit sum, forcing $S_{\\text{alt}}(P) = 0$ identically; so every even-length palindrome is automatically divisible by $11$!',
        tag: 'pal-11',
        chips: [{ text: '$S_{\\text{alt}}(P) = 0 \\Rightarrow 11 \\mid P$', tone: 'green', tag: 'pal-11' }],
      },
    ],
    takeaway:
      'Commit both reflexes to instant recall: (1) permuting the digits of any base-$b$ integer leaves its residue modulo $b - 1$ invariant; (2) every even-length palindrome in base $b$ is divisible by $b + 1$ (used directly in Problem L2.10 to drop the factor $11$ from $495 = 5 \\cdot 9 \\cdot 11$).',
    relations: [
      { kind: 'requires', target: '3/thm-3.8' },
      { kind: 'motivates', target: '3/l2.10' },
    ],
  },
  {
    id: 'l1.3',
    chapter: 3,
    badge: 'L1.3',
    title: 'ISBN-10 Transposition Detection',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton §4.3, Problem 28',
    priority: 'essential',
    page: 119,
    statement:
      'A $10$-digit ISBN $a_1 a_2 \\dots a_{10}$ satisfies $a_i \\in \\{0, \\dots, 9\\}$ ($1 \\le i \\le 9$), $a_{10} \\in \\{0, \\dots, 9, \\mathrm{X}\\}$ (where $\\mathrm{X} = 10$), and $\\sum_{k=1}^{10} k a_k \\equiv 0 \\pmod{11}$. Prove that transposing any two distinct digits $a_i \\neq a_j$ ($i \\neq j$) is always detected by the check congruence.',
    keyIdea:
      'Swap $a_i$ and $a_j$ ($1 \\le i < j \\le 10$): the weighted check sum changes by $(j - i)(a_i - a_j)$, which cannot be divisible by the prime $11$ via Euclid\'s Lemma (Lemma 2.6).',
    steps: [
      {
        label: '1. Compute the Weighted Check-Sum Difference W\' - W',
        math: [
          'W = \\sum_{k=1}^{10} k a_k \\equiv 0 \\pmod{11}',
          'W\' - W = (i a_j + j a_i) - (i a_i + j a_j) = (j - i)(a_i - a_j)',
        ],
        note: 'All eight untouched positions cancel identically, isolating the product of the position gap and the digit difference.',
        tag: 'isbn-diff',
        chips: [{ text: '$W\' - W = (j - i)(a_i - a_j)$', tone: 'blue', tag: 'isbn-diff' }],
      },
      {
        label: '2. Bound Both Factors Strictly Away from Multiples of 11',
        math: [
          '1 \\le i < j \\le 10 \\implies 1 \\le j - i \\le 9 \\implies 11 \\nmid (j - i)',
          'a_i, a_j \\in \\{0, \\dots, 10\\},\\; a_i \\neq a_j \\implies 1 \\le |a_i - a_j| \\le 10 \\implies 11 \\nmid (a_i - a_j)',
        ],
        note: 'Neither factor can vanish modulo $11$ because both magnitudes lie strictly between $1$ and $10$.',
        isKeyManipulation: true,
        tag: 'isbn-bnd',
        chips: [{ text: '$11 \\nmid (j-i)$ and $11 \\nmid (a_i-a_j)$', tone: 'gold', tag: 'isbn-bnd' }],
      },
      {
        label: '3. Invoke Euclid\'s Lemma for the Prime 11',
        math: [
          '11 \\text{ prime} \\implies 11 \\nmid (j - i)(a_i - a_j) \\implies W\' \\not\\equiv W \\equiv 0 \\pmod{11}',
        ],
        note: 'By Lemma 2.6, the product cannot be divisible by $11$, so EVERY transposition of two distinct digits fails the check congruence and is detected.',
        tag: 'isbn-prime',
        chips: [{ text: '$W\' \\not\\equiv 0 \\pmod{11}$', tone: 'green', tag: 'isbn-prime' }],
      },
    ],
    takeaway:
      'Weighted check sums $\\sum k a_k \\pmod p$ detect every single-digit error and every transposition error precisely because $p$ is prime (here $11$), ensuring nonzero differences in $[1, p - 1]$ never multiply to $0 \\pmod p$.',
    relations: [
      { kind: 'requires', target: '2/lem-2.6' },
    ],
  },
  {
    id: 'l1.4',
    chapter: 3,
    badge: 'L1.4',
    title: 'Factoring R_6 and Triangular Base-9 Repunits',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton §4.3, Problem 21 & Titu Ex. 1.47',
    priority: 'essential',
    page: 119,
    statement:
      '(a) Factor the repunit $R_6 = 111111$ completely into primes. (b) Prove that for every integer $n \\ge 1$, the base-$9$ repunit $R_n^{(9)} = (\\underbrace{11 \\dots 1}_{n})_9$ is a triangular number (of the form $\\frac{k(k+1)}{2}$ for some $k \\in \\mathbb{Z}_{>0}$).',
    keyIdea:
      'In (a), split $R_6 = R_3 \\cdot (10^3 + 1) = 111 \\cdot 1001$; in (b), factor $(9^n - 1)/8 = \\frac{1}{2} \\cdot \\frac{3^n - 1}{2} \\cdot \\frac{3^n + 1}{2}$.',
    steps: [
      {
        label: '1. Part (a): Split 111111 into Two 3-Digit Blocks',
        math: [
          'R_6 = 111111 = 111 \\cdot 1001 = (3 \\cdot 37) \\cdot (7 \\cdot 11 \\cdot 13) = 3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37',
        ],
        note: 'All five factors $3, 7, 11, 13, 37$ are prime, giving the complete canonical factorization immediately.',
        tag: 'r6-fac',
        chips: [{ text: '$111111 = 3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37$', tone: 'blue', tag: 'r6-fac' }],
      },
      {
        label: '2. Part (b): Difference-of-Squares Factorization in Base 9',
        math: [
          'R_n^{(9)} = \\frac{9^n - 1}{9 - 1} = \\frac{(3^n - 1)(3^n + 1)}{8} = \\frac{1}{2} \\left(\\frac{3^n - 1}{2}\\right) \\left(\\frac{3^n + 1}{2}\\right)',
        ],
        note: 'Applying Definition 3.10 with $b = 9 = 3^2$ splits $9^n - 1$ into consecutive even factors $3^n - 1$ and $3^n + 1$.',
        isKeyManipulation: true,
        tag: 'r9-tri',
        chips: [{ text: '$\\frac{9^n - 1}{8} = \\frac{1}{2} \\cdot \\frac{3^n-1}{2} \\cdot \\frac{3^n+1}{2}$', tone: 'gold', tag: 'r9-tri' }],
      },
      {
        label: '3. Identify k = (3^n - 1)/2 and Verify Small n',
        math: [
          'k := \\frac{3^n - 1}{2} \\in \\mathbb{Z}_{>0}, \\qquad \\frac{3^n + 1}{2} = k + 1 \\implies R_n^{(9)} = \\frac{k(k + 1)}{2}',
          'R_1^{(9)} = 1 = \\frac{1 \\cdot 2}{2}, \\quad R_2^{(9)} = 10 = \\frac{4 \\cdot 5}{2}, \\quad R_3^{(9)} = 91 = \\frac{13 \\cdot 14}{2}',
        ],
        note: 'Since $3^n \\ge 3$ is odd, $k = (3^n - 1)/2$ is always a positive integer, confirming $R_n^{(9)}$ is triangular for all $n \\ge 1$.',
        tag: 'r9-chk',
        chips: [{ text: '$k = (3^n - 1)/2$', tone: 'green', tag: 'r9-chk' }],
      },
    ],
    takeaway:
      'Keep the prime factorization $111111 = 3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37$ memorized (combining $111 = 3 \\cdot 37$ and $1001 = 7 \\cdot 11 \\cdot 13$), and whenever base $b = m^2$ is a perfect square, immediately factor $b^n - 1 = (m^n - 1)(m^n + 1)$.',
    relations: [
      { kind: 'requires', target: '3/def-3.10' },
      { kind: 'requires', target: '3/thm-3.8' },
      { kind: 'motivates', target: '3/l2.15' },
    ],
  },
  {
    id: 'l1.5',
    chapter: 3,
    badge: 'L1.5',
    title: 'Missing Digit of 2^29 and Maximal 7–10 Double',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Titu Intro #29 & #20 / AIME 2001',
    priority: 'essential',
    page: 120,
    statement:
      '(a) Knowing that $2^{29}$ is a nine-digit decimal integer all of whose digits are distinct, determine the missing digit without computing $2^{29}$. (b) Call a positive integer $N$ a **$7\\text{–}10$ double** if reading the base-$7$ digits of $N$ in base $10$ yields $2N$ (e.g., $51 = (102)_7$ gives $102 = 2 \\cdot 51$). Find the largest $7\\text{–}10$ double.',
    keyIdea:
      'In (a), subtract the missing digit $d$ from $0 + 1 + \\dots + 9 = 45 \\equiv 0 \\pmod 9$ and evaluate $2^{29} \\pmod 9$; in (b), bound the leading term $10^k - 2 \\cdot 7^k$ to cap the base-$7$ length at $3$ digits ($k \\le 2$), then maximize $49a + 7b + c$ subject to $2a = 4b + c$.',
    steps: [
      {
        label: '1. Part (a): Missing Digit via Mod-9 Digit Sum',
        math: [
          'S(2^{29}) = (0 + 1 + \\dots + 9) - d = 45 - d \\equiv -d \\pmod{9}',
          '2^6 = 64 \\equiv 1 \\pmod{9} \\implies 2^{29} = (2^6)^4 \\cdot 2^5 \\equiv 1^4 \\cdot 32 \\equiv 5 \\pmod{9}',
          '-d \\equiv 5 \\pmod{9} \\implies d \\equiv 4 \\pmod{9} \\implies d = 4',
        ],
        note: 'Because $d \\in \\{0, \\dots, 9\\}$, $d = 4$ is forced uniquely (indeed $2^{29} = 536{,}870{,}912$, missing $4$).',
        isKeyManipulation: true,
        tag: 'm29-mod9',
        chips: [{ text: '$45 - d \\equiv 2^{29} \\equiv 5 \\pmod 9$', tone: 'gold', tag: 'm29-mod9' }],
      },
      {
        label: '2. Part (b): Leading-Term Bound Eliminates k >= 4 and k = 3',
        math: [
          '(10^k - 2 \\cdot 7^k) a_k = \\sum_{i=0}^{k-1} a_i (2 \\cdot 7^i - 10^i) \\le 6 \\sum_{i=0}^{k-1} 2 \\cdot 7^i = 2(7^k - 1)',
          'k \\ge 4: \\; 10^4 = 10000 > 9604 = 4 \\cdot 7^4 \\implies (10^k - 2 \\cdot 7^k) a_k > 2 \\cdot 7^k > 2(7^k - 1)',
          'k = 3:\\; 314a + 2b = 4c + d \\quad (\\text{LHS} \\ge 314,\\; \\text{RHS} \\le 30,\\; \\text{impossible})',
        ],
        note: 'Isolating the leading term immediately proves any $7\\text{–}10$ double has at most $3$ base-$7$ digits ($k \\le 2$).',
        isKeyManipulation: true,
        tag: 'd710-cap',
        chips: [{ text: '$k \\le 2$ (at most 3 base-7 digits)', tone: 'blue', tag: 'd710-cap' }],
      },
      {
        label: '3. Part (b): Maximize 3-Digit Base-7 Solution (abc)₇',
        math: [
          '100a + 10b + c = 2(49a + 7b + c) \\iff 2a = 4b + c',
          'a = 6 \\implies 4b + c = 12 \\; (0 \\le b, c \\le 6) \\implies (b, c) \\in \\{(3, 0), (2, 4)\\}',
          '(630)_7 = 6 \\cdot 49 + 3 \\cdot 7 = 315, \\qquad 630 = 2 \\cdot 315',
        ],
        note: 'Any $1$- or $2$-digit base-$7$ integer is $< 49$. Taking maximal $a = 6$ yields $(630)_7 = 315$ vs. $(624)_7 = 312$, so the largest $7\\text{–}10$ double is $315$.',
        tag: 'd710-max',
        chips: [{ text: 'Max $7\\text{–}10$ double $= 315$', tone: 'green', tag: 'd710-max' }],
      },
    ],
    takeaway:
      'Two quick tricks: (1) missing-digit problems with $9$ distinct digits always collapse via $45 - d \\equiv N \\pmod 9$; (2) when comparing the same digit string across two bases ($b_1 < b_2$), isolate the leading term $(b_2^k - c b_1^k) a_k$ and bound the tail by $c(b_1^k - 1)$ to cap $k$ immediately.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
];
