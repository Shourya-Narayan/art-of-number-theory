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
    hint:
      'Factor $792$ into pairwise coprime prime powers $8 \\cdot 9 \\cdot 11$. Use the last-three-digit test for $8$ to fix $z$ immediately, then combine the $9$- and $11$-tests on $x + y$ and $x - y$.',
    keyIdea:
      'When a divisibility condition involves a composite modulus like $792$, factor it into pairwise coprime pieces first: $792 = 8 \\cdot 9 \\cdot 11$. The factor $8$ depends only on the last three digits, which determines $z$ right away and reduces the remaining constraints to $x + y \\pmod 9$ and $x - y \\pmod{11}$.',
    steps: [
      {
        label: '1. Factor 792 = 8 · 9 · 11 and determine z modulo 8',
        math: [
          'N := \\overline{13xy45z}, \\qquad 792 = 8 \\cdot 9 \\cdot 11 \\quad (\\text{pairwise coprime}) \\implies 8 \\mid N,\\; 9 \\mid N,\\; 11 \\mid N',
          '8 \\mid \\overline{45z} = 448 + (2 + z) \\implies 8 \\mid (2 + z), \\quad 2 \\le 2 + z \\le 11 \\implies z = 6',
        ],
        note: 'Since $8, 9,$ and $11$ are pairwise coprime, Theorem 1.8(c) splits $792 \\mid N$ into three independent tests. By Theorem 3.8(f), $8 \\mid N$ holds if and only if $8 \\mid \\overline{45z} = 448 + 2 + z$, leaving $z = 6$ as the only digit solution.',
        tag: 'm792-8',
        chips: [{ text: '$z = 6$', tone: 'blue', tag: 'm792-8' }],
      },
      {
        label: '2. Constrain x + y modulo 9',
        math: [
          'S(N) = 1 + 3 + x + y + 4 + 5 + 6 = 19 + x + y',
          '9 \\mid (19 + x + y) \\iff x + y \\equiv 8 \\pmod{9} \\implies x + y \\in \\{8, 17\\}',
        ],
        note: 'With $z = 6$ fixed, the digit sum is $19 + x + y$. Because $0 \\le x, y \\le 9$ confines $x + y$ to $[0, 18]$, the condition $x + y \\equiv 8 \\pmod 9$ leaves only two candidates: $x + y = 8$ or $x + y = 17$.',
        tag: 'm792-9',
        chips: [{ text: '$x + y \\in \\{8, 17\\}$', tone: 'green', tag: 'm792-9' }],
      },
      {
        label: '3. Constrain x − y modulo 11 and match parity',
        math: [
          'S_{\\text{alt}}(N) = z - 5 + 4 - y + x - 3 + 1 = 3 + x - y',
          '11 \\mid (3 + x - y) \\iff x - y \\equiv 8 \\pmod{11} \\implies x - y \\in \\{-3, 8\\}',
          '(x + y) + (x - y) = 2x \\implies x + y \\equiv x - y \\pmod{2}',
        ],
        note: 'The alternating digit sum gives $x - y \\equiv 8 \\pmod{11}$, so $x - y \\in \\{-3, 8\\}$ because $-9 \\le x - y \\le 9$. Since $(x + y) + (x - y) = 2x$ is even, $x + y$ and $x - y$ must share the same parity, eliminating $(8, -3)$ and $(17, 8)$.',
        isKeyManipulation: true,
        tag: 'm792-11',
        chips: [{ text: '$x + y \\equiv x - y \\pmod{2}$', tone: 'gold', tag: 'm792-11' }],
      },
      {
        label: '4. Solve the remaining systems and verify',
        math: [
          '(x + y, x - y) = (8, 8) \\implies (x, y) = (8, 0) \\; (\\text{valid})',
          '(x + y, x - y) = (17, -3) \\implies (x, y) = (7, 10) \\; (\\text{invalid, } y > 9)',
          '1380456 = 792 \\times 1743 \\implies (x, y, z) = (8, 0, 6)',
        ],
        note: 'Solving the two parity-compatible pairs yields $(x, y) = (8, 0)$ and $(x, y) = (7, 10)$. Only $(8, 0, 6)$ consists of valid decimal digits, and $792 \\times 1743 = 1380456$ confirms the solution.',
        tag: 'm792-ans',
        chips: [{ text: '$(x, y, z) = (8, 0, 6)$', tone: 'violet', tag: 'm792-ans' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Single Linear Congruence Modulo 99 on the Two-Digit Block xy",
        summary: "After fixing $z = 6$ modulo $8$, collapse $13xy456$ into a single congruence $26T \\equiv 1 \\pmod{99}$ for $T = \\overline{xy} \\in [0, 99]$ with zero parity casework.",
        steps: [
          {
            label: "1. Lock z = 6 modulo 8 and isolate T = 10x + y",
            math: [
              "8 \\mid \\overline{45z} \\implies z = 6 \\quad (456 = 8 \\cdot 57)",
              "\\overline{13xy456} = 1300456 + 1000\\,T \\equiv 0 \\pmod{792} \\qquad (T = \\overline{xy} \\in [0, 99])"
            ],
            note: "Using $8 \\mid 792$ determines $z = 6$ right away. Instead of splitting into separate mod-$9$ and mod-$11$ equations for $x + y$ and $x - y$, keep the two missing digits packed together as the single integer $T = 10x + y$.",
            tag: "we-3.15-alt-1",
            chips: [
              {
                text: "$T = \\overline{xy} \\in [0, 99]$",
                tone: "blue",
                tag: "we-3.15-alt-1"
              }
            ]
          },
          {
            label: "2. Reduce coefficients modulo 792 and cancel 8",
            math: [
              "1300456 = 792 \\cdot 1642 - 8 \\equiv -8 \\pmod{792}, \\qquad 1000 \\equiv 208 \\pmod{792}",
              "208\\,T \\equiv 8 \\pmod{792} \\iff 26\\,T \\equiv 1 \\pmod{99}"
            ],
            note: "Reducing both $1300456$ and $1000$ modulo $792$ gives $208T \\equiv 8 \\pmod{792}$. Dividing the entire congruence and modulus by $8$ yields a single coprime linear congruence $26T \\equiv 1 \\pmod{99}$.",
            isKeyManipulation: true,
            tag: "we-3.15-alt-2",
            chips: [
              {
                text: "$26T \\equiv 1 \\pmod{99}$",
                tone: "gold",
                tag: "we-3.15-alt-2"
              }
            ]
          },
          {
            label: "3. Invert 26 modulo 99 to read off T = 80 uniquely",
            math: [
              "26 \\cdot 4 = 104 \\equiv 5 \\pmod{99},\\quad 5 \\cdot 20 = 100 \\equiv 1 \\pmod{99} \\implies 26^{-1} \\equiv 80 \\pmod{99}",
              "T \\equiv 80 \\pmod{99} \\text{ and } 0 \\le T \\le 99 \\implies T = 80 \\implies (x, y, z) = (8, 0, 6)"
            ],
            note: "Multiplying $26 \\cdot 4 \\equiv 5$ by $20$ inverts $26$ mentally as $80 \\pmod{99}$ (checking $26 \\cdot 80 = 2080 = 21 \\cdot 99 + 1$). Since $80$ is the unique integer in $[0, 99]$ in that residue class, $(x, y, z) = (8, 0, 6)$ is unique.",
            tag: "we-3.15-alt-3",
            chips: [
              {
                text: "$(x, y, z) = (8, 0, 6)$",
                tone: "green",
                tag: "we-3.15-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'For composite divisors built from $2^k, 9,$ and $11$ (such as $72, 88, 396,$ or $792$), apply the trailing-digit test first and pair $x + y \\pmod 9$ with $x - y \\pmod{11}$ via the parity check $x + y \\equiv x - y \\pmod 2$.',
    pitfall:
      'Factor $792$ into pairwise coprime moduli $8 \\cdot 9 \\cdot 11$ (not non-coprime factors like $12 \\cdot 66$), and remember that $x + y = 17, x - y = -3$ gives $(x, y) = (7, 10)$, which must be rejected because $y = 10$ is not a decimal digit.',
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
    hint:
      'Group the digits into two $3$-digit blocks $X = \\overline{abc}$ and $Y = \\overline{def}$ instead of six single digits. Rewrite both six-digit numbers in terms of $1000X + Y$ and $1000Y + X$, and watch for a common factor.',
    keyIdea:
      'Notice that the six digits move only in $3$-digit blocks, so introducing six digit variables would obscure the structure. Treating $X = \\overline{abc}$ and $Y = \\overline{def}$ as base-$1000$ digits gives one two-variable linear equation whose coefficients differ by $1001$.',
    steps: [
      {
        label: '1. Rewrite as a base-1000 linear equation',
        math: [
          'X = \\overline{abc}, \\quad Y = \\overline{def} \\quad (100 \\le X, Y \\le 999)',
          '7(1000 X + Y) = 6(1000 Y + X) \\iff 6994 X = 5993 Y',
        ],
        note: 'Because both $\\overline{abcdef}$ and $\\overline{defabc}$ are six-digit integers, neither leading digit $a$ nor $d$ can be $0$, so both $3$-digit blocks satisfy $100 \\le X, Y \\le 999$.',
        tag: 'swap-eq',
        chips: [{ text: '$6994 X = 5993 Y$', tone: 'blue', tag: 'swap-eq' }],
      },
      {
        label: '2. Reduce gcd(6994, 5993) using 1001 = 7 · 11 · 13',
        math: [
          '\\gcd(6994, 5993) = \\gcd(5993,\\; 6994 - 5993) = \\gcd(5993, 1001)',
          '5993 = 6 \\cdot 1001 - 13 = 13 \\cdot 461, \\qquad 7 \\nmid 461,\\; 11 \\nmid 461 \\implies \\gcd = 13',
          '538 X = 461 Y, \\qquad \\gcd(538, 461) = 1',
        ],
        note: 'Subtracting the two coefficients yields $6994 - 5993 = 1001 = 7 \\cdot 11 \\cdot 13$. Testing these three prime divisors on $5993 = 6 \\cdot 1001 - 13 = 13 \\cdot 461$ finds $\\gcd(6994, 5993) = 13$ and simplifies the equation to $538 X = 461 Y$.',
        isKeyManipulation: true,
        tag: 'swap-gcd',
        chips: [{ text: '$6994 - 5993 = 1001$', tone: 'gold', tag: 'swap-gcd' }],
      },
      {
        label: '3. Apply Euclid\'s Lemma and bound Y ≤ 999',
        math: [
          '461 \\mid X,\\; 538 \\mid Y \\implies X = 461k,\\; Y = 538k \\quad (k \\in \\mathbb{Z}_{>0})',
          'Y \\le 999 \\implies k = 1 \\implies (X, Y) = (461, 538)',
          '7 \\times 461538 = 3230766 = 6 \\times 538461',
        ],
        note: 'Since $\\gcd(538, 461) = 1$, Theorem 1.8(d) forces $X = 461k$ and $Y = 538k$ for some positive integer $k$. Any $k \\ge 2$ gives $Y \\ge 1076 > 999$, so $k = 1$ is forced and the two numbers are $461538$ and $538461$.',
        tag: 'swap-ans',
        chips: [{ text: '$461538$ and $538461$', tone: 'green', tag: 'swap-ans' }],
      },
    ],
    takeaway:
      'When digits shift in fixed blocks of length $r$, rewrite the number in base $10^r$: the resulting linear relation naturally produces factors of $10^r \\pm 1$ (here $1001 = 7 \\cdot 11 \\cdot 13$).',
    pitfall:
      'Forgetting the nonzero leading-digit constraints $a \\neq 0$ and $d \\neq 0$ overlooks $100 \\le X, Y \\le 999$; enforcing $Y \\le 999$ is precisely what eliminates $k \\ge 2$ since $538 \\cdot 2 = 1076 > 999$.',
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
    hint:
      'Multiply $n^4 + n^3 + n^2 + n + 1$ by $4$ to clear fractions when completing the square on the top two terms, then trap $4R_5^{(n)}$ between two consecutive integer squares for large $n$.',
    keyIdea:
      'When a monic even-degree polynomial is required to be a perfect square, try bounding it between squares of lower-degree polynomials. Here $n^4 + n^3 + n^2 + n + 1$ has an odd $n^3$ coefficient, so completing the square directly would introduce $\\frac{1}{2}n$; multiplying by $4$ keeps all coefficients integral.',
    steps: [
      {
        label: '1. Scale by 4 to avoid half-integer coefficients',
        math: [
          'M(n) := n^4 + n^3 + n^2 + n + 1 = y^2 \\iff 4 M(n) = (2y)^2',
          '4 M(n) = 4n^4 + 4n^3 + 4n^2 + 4n + 4',
        ],
        note: 'Because $M(n)$ is a square if and only if $4M(n) = (2y)^2$ is a square, multiplying through by $4$ clears the fraction that would arise from halving the odd $n^3$ coefficient and avoids splitting into even and odd $n$.',
        isKeyManipulation: true,
        tag: 'r5-scale4',
        chips: [{ text: '$4 M(n) = 4n^4 + 4n^3 + 4n^2 + 4n + 4$', tone: 'gold', tag: 'r5-scale4' }],
      },
      {
        label: '2. Bound 4M(n) strictly between two squares',
        math: [
          '(2n^2 + n)^2 = 4n^4 + 4n^3 + n^2 < 4 M(n)',
          '(2n^2 + n + 2)^2 = 4n^4 + 4n^3 + 9n^2 + 4n + 4 > 4 M(n)',
        ],
        note: 'For every $n \\ge 2$, we have $n^2 < 4n^2 + 4n + 4$ and $4n^2 < 9n^2$, so $(2n^2 + n)^2 < 4M(n) < (2n^2 + n + 2)^2$. Since the bases differ by $2$, the only integer square strictly between them is $(2n^2 + n + 1)^2$.',
        isKeyManipulation: true,
        tag: 'r5-sand',
        chips: [{ text: '$(2n^2+n)^2 < 4M(n) < (2n^2+n+2)^2$', tone: 'blue', tag: 'r5-sand' }],
      },
      {
        label: '3. Solve 4M(n) = (2n² + n + 1)²',
        math: [
          '4n^4 + 4n^3 + 4n^2 + 4n + 4 = (2n^2 + n + 1)^2 = 4n^4 + 4n^3 + 5n^2 + 2n + 1',
          'n^2 - 2n - 3 = (n - 3)(n + 1) = 0 \\implies n = 3 \\quad (n \\ge 2)',
          'R_5^{(3)} = 81 + 27 + 9 + 3 + 1 = 121 = 11^2',
        ],
        note: 'Setting $4M(n) = (2n^2 + n + 1)^2$ cancels the $n^4$ and $n^3$ terms and leaves the quadratic $n^2 - 2n - 3 = (n - 3)(n + 1) = 0$. Since $n \\ge 2$, the unique solution is $n = 3$, giving $R_5^{(3)} = 121 = 11^2$.',
        tag: 'r5-ans',
        chips: [{ text: '$n = 3,\\; R_5^{(3)} = 11^2$', tone: 'green', tag: 'r5-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Direct Square Bounding by Parity of n',
        summary: 'Instead of multiplying by $4$, split on the parity of $n \\ge 2$ to bound $M(n)$ directly between consecutive integer squares.',
        steps: [
          {
            label: '1. Even case n = 2m',
            math: [
              '(n^2 + m)^2 = n^4 + n^3 + \\tfrac{1}{4} n^2 < M(n) < n^4 + n^3 + \\tfrac{9}{4} n^2 + n + 1 = (n^2 + m + 1)^2',
            ],
            note: 'When $n = 2m \\ge 2$ is even, $n^2 + m$ is an integer and $M(n)$ lies strictly between $(n^2 + m)^2$ and $(n^2 + m + 1)^2$, so no even $n$ yields a perfect square.',
            isKeyManipulation: true,
            tag: 'r5-alt-even',
            chips: [{ text: 'Even $n$: strictly trapped', tone: 'blue', tag: 'r5-alt-even' }],
          },
          {
            label: '2. Odd case n = 2m + 1',
            math: [
              '(n^2 + m)^2 = n^4 + n^3 - \\tfrac{3}{4} n^2 - \\tfrac{1}{2} n + \\tfrac{1}{4} < M(n)',
              '(n^2 + m + 1)^2 - M(n) = \\frac{(n - 3)(n + 1)}{4} \\ge 0',
            ],
            note: 'When $n = 2m + 1 \\ge 3$ is odd, $M(n)$ lies in $((n^2 + m)^2, (n^2 + m + 1)^2]$, and equality with the upper square occurs precisely when $(n - 3)(n + 1)/4 = 0$, giving $n = 3$.',
            isKeyManipulation: true,
            tag: 'r5-alt-odd',
            chips: [{ text: 'Odd $n$: equality at $n = 3$', tone: 'gold', tag: 'r5-alt-odd' }],
          },
        ],
      },
    ],
    takeaway:
      'For Diophantine equations $P(n) = y^2$ with $\\deg P = 4$, scaling by $4$ when the cubic coefficient is odd lets you sandwich $4P(n)$ between integer squares without parity casework (generalized in Theorem 11.4).',
    pitfall:
      'Do not attempt $(n^2 + n/2)^2 < M(n) < (n^2 + n/2 + 1)^2$ directly without scaling by $4$ or splitting on parity, because $n^2 + n/2$ is not an integer when $n$ is odd; also remember $n \\ge 2$ excludes the root $n = -1$.',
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
    hint:
      'Negative digits are not allowed in factorial base, so group consecutive pairs $(48! - 32!), \\dots, (2000! - 1984!)$. Express each difference $B! - A!$ using the telescoping sum $\\sum_{k=A}^{B-1} k \\cdot k!$.',
    keyIdea:
      'The alternating signs in $N = 16! + (48! - 32!) + \\dots + (2000! - 1984!)$ prevent reading off factorial-base digits directly because negative digits are forbidden. Pairing each subtracted factorial with the larger one beside it via $B! - A! = \\sum_{k=A}^{B-1} k \\cdot k!$ converts every difference into legal nonnegative digits.',
    steps: [
      {
        label: '1. Telescoping differences of factorials into valid digits',
        math: [
          '(n + 16)! - n! = \\sum_{k=n}^{n+15} \\bigl((k + 1)! - k!\\bigr) = \\sum_{k=n}^{n+15} k \\cdot k!',
        ],
        note: 'Writing $(k + 1)! - k! = k \\cdot k!$ expands $(n + 16)! - n!$ as $\\sum_{k=n}^{n+15} k \\cdot k!$. Every coefficient $f_k = k$ already satisfies $0 \\le f_k \\le k$, so the block is in valid factorial-base form.',
        isKeyManipulation: true,
        tag: 'afb-tele',
        chips: [{ text: '$(k+1)! - k! = k \\cdot k!$', tone: 'gold', tag: 'afb-tele' }],
      },
      {
        label: '2. Decompose N into 63 disjoint index blocks',
        math: [
          'N = 16! + \\sum_{m=1}^{62} \\bigl((32m + 16)! - (32m)!\\bigr) = 1 \\cdot 16! + \\sum_{m=1}^{62} \\sum_{k=32m}^{32m+15} k \\cdot k!',
        ],
        note: 'Since $1984 = 32 \\cdot 62$ and $2000 = 32 \\cdot 62 + 16$, the $63$ index sets $\\{16\\}$ and $[32m, 32m + 15]$ for $1 \\le m \\le 62$ are pairwise disjoint, with top index $j = 1999$.\n\nBy uniqueness of factorial base (Theorem 3.13), these coefficients are the exact digits $f_1, \\dots, f_{1999}$: $f_{16} = 1$, $f_k = k$ on each $[32m, 32m + 15]$, and $0$ elsewhere.',
        tag: 'afb-blocks',
        chips: [{ text: '$62$ blocks $[32m, 32m+15]$ + $\\{16\\}$', tone: 'blue', tag: 'afb-blocks' }],
      },
      {
        label: '3. Evaluate the alternating sum pair by pair',
        math: [
          'i = 16:\\; (-1)^{15} f_{16} = -1',
          '(-1)^{2t - 1}(2t) + (-1)^{2t}(2t + 1) = -2t + (2t + 1) = +1',
          '\\sum_{i=1}^{1999} (-1)^{i-1} f_i = 62 \\cdot 8 - 1 = 496 - 1 = 495',
        ],
        note: 'Each block $[32m, 32m + 15]$ partitions into $8$ consecutive pairs $(2t, 2t + 1)$, and each pair contributes $-2t + (2t + 1) = +1$ to $\\sum (-1)^{i-1} f_i$. Across $62$ blocks, subtracting $1$ from $i = 16$ gives $62 \\cdot 8 - 1 = 495$.',
        tag: 'afb-sum',
        chips: [{ text: '$62 \\cdot 8 - 1 = 495$', tone: 'green', tag: 'afb-sum' }],
      },
    ],
    takeaway:
      'Any difference of two factorials $B! - A!$ expands directly into maximal factorial-base digits $\\sum_{k=A}^{B-1} k \\cdot k!$, so Theorem 3.13 reads off the exact digits whenever the intervals $[A, B - 1]$ are disjoint.',
    pitfall:
      'Watch the sign of the lone $16!$ term: index $i = 16$ is even, so $(-1)^{16-1} f_{16} = -1$ (not $+1$), and never read negative coefficients from $-32!$ directly as factorial-base digits.',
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
    hint:
      'In (a), compute $9n$ as $10n - n$ and track the single borrow created by strictly increasing digits. In (b), bound the digit count of $4444^{4444}$ to shrink $A, B,$ and $S(B)$ below $18$, then reduce modulo $9$.',
    keyIdea:
      'In (a), multiplying by $9$ is easiest to track as $10n - n$, where strictly increasing digits control every borrow in the subtraction. In (b), three applications of $S$ compress the bound on $S(B)$ well below $18$, leaving the residue modulo $9$ to determine $S(B)$ uniquely.',
    steps: [
      {
        label: '1. Part (a): Columnwise subtraction 9n = 10n − n',
        math: [
          'n = \\overline{a_k a_{k-1} \\dots a_1 a_0}, \\qquad 1 \\le a_k < a_{k-1} < \\dots < a_1 < a_0 \\le 9',
          '\\text{Units } (10^0):\\; 10 - a_0, \\quad \\text{Tens } (10^1):\\; a_0 - a_1 - 1, \\quad 10^{i+1} \\; (1 \\le i \\le k-1):\\; a_i - a_{i+1}, \\quad 10^{k+1}:\\; a_k',
        ],
        note: 'For a single digit ($k = 0$), $9a_0$ has tens digit $a_0 - 1$ and units digit $10 - a_0$, summing to $9$. For $k \\ge 1$, the units column borrows $1$ from the tens column; since $a_0 > a_1$ gives $a_0 - 1 \\ge a_1$ and $a_i > a_{i+1}$ for all $i \\ge 1$, no further borrows occur.',
        isKeyManipulation: true,
        tag: 'ds-rus',
        chips: [{ text: 'Borrow only in units column', tone: 'gold', tag: 'ds-rus' }],
      },
      {
        label: '2. Part (a): Telescoping the digit sum of 9n',
        math: [
          'S(9n) = a_k + \\sum_{i=1}^{k-1} (a_i - a_{i+1}) + (a_0 - a_1 - 1) + (10 - a_0) = 9',
        ],
        note: 'Adding all $k + 2$ digits of $9n$ cancels every variable $a_0, a_1, \\dots, a_k$ in pairs, leaving $S(9n) = 10 - 1 = 9$ for every positive integer $n$ with strictly increasing digits.',
        tag: 'ds-rus9',
        chips: [{ text: '$S(9n) = 9$', tone: 'green', tag: 'ds-rus9' }],
      },
      {
        label: '3. Part (b): Bounding S(B) into [1, 12]',
        math: [
          'N = 4444^{4444} < (10^4)^{4444} = 10^{17776} \\implies A = S(N) \\le 9 \\cdot 17776 = 159{,}984',
          'B = S(A) \\le S(99{,}999) = 45, \\qquad 1 \\le S(B) \\le S(39) = 3 + 9 = 12',
        ],
        note: 'Comparing $4444^{4444}$ with $(10^4)^{4444} = 10^{17776}$ caps the digit count at $17776$, so $A \\le 9 \\cdot 17776 = 159{,}984$. Taking the maximal digit sums twice more yields $B \\le S(99{,}999) = 45$ and $1 \\le S(B) \\le S(39) = 12$.',
        tag: 'ds-imo-bnd',
        chips: [{ text: '$1 \\le S(B) \\le 12$', tone: 'blue', tag: 'ds-imo-bnd' }],
      },
      {
        label: '4. Part (b): Determining S(B) modulo 9',
        math: [
          'S(B) \\equiv B \\equiv A \\equiv 4444^{4444} \\pmod{9}',
          '4444 \\equiv 16 \\equiv -2 \\pmod{9}, \\quad (-2)^3 = -8 \\equiv 1 \\pmod{9}, \\quad 4444 = 3 \\cdot 1481 + 1',
          '4444^{4444} \\equiv (-2)^{3 \\cdot 1481 + 1} \\equiv 1^{1481} \\cdot (-2) \\equiv 7 \\pmod{9} \\implies S(B) = 7',
        ],
        note: 'Because $S(m) \\equiv m \\pmod 9$ (Theorem 3.8(a)), we have $S(B) \\equiv 4444^{4444} \\equiv (-2)^{4444} \\pmod 9$. Since $(-2)^3 \\equiv 1 \\pmod 9$ and $4444 \\equiv 1 \\pmod 3$, this reduces to $-2 \\equiv 7 \\pmod 9$, and $7$ is the unique integer in $[1, 12]$ congruent to $7$ modulo $9$.',
        isKeyManipulation: true,
        tag: 'ds-imo-mod9',
        chips: [{ text: '$S(B) = 7$', tone: 'violet', tag: 'ds-imo-mod9' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt (Part a): Carry Conservation Theorem (Thm 3.9) in Three Lines",
        summary: "Apply $S(a) + S(b) - 9c = S(a + b)$ to $n + 9n = 10n$ so $S(9n) = 9c$, then observe that strictly increasing digits allow only a single carry at the units column.",
        steps: [
          {
            label: "1. Relate S(9n) directly to the carry count c of n + 9n = 10n",
            math: [
              "S(n) + S(9n) - 9c = S(n + 9n) = S(10n) = S(n) \\implies S(9n) = 9c"
            ],
            note: "By Theorem 3.9, adding $a = n$ and $b = 9n$ satisfies $S(n) + S(9n) - 9c = S(10n)$, where $c$ is the total number of carries in $n + 9n = 10n$ (equivalently, the total number of borrows in $10n - n = 9n$). Canceling $S(n)$ gives $S(9n) = 9c$ for every positive integer $n$.",
            isKeyManipulation: true,
            tag: "we-3.19-alt-1",
            chips: [
              {
                text: "$S(9n) = 9c$",
                tone: "blue",
                tag: "we-3.19-alt-1"
              }
            ]
          },
          {
            label: "2. Count exact borrows in the subtraction 10n − n",
            math: [
              "d_{k-1} < d_{k-2} < \\cdots < d_1 < d_0 \\implies 0 - d_0 \\text{ borrows } 1",
              "\\text{Column } 1:\\; (d_0 - 1) - d_1 \\ge 0; \\qquad \\text{Column } j \\ge 2:\\; d_{j-1} - d_j \\ge 1 > 0"
            ],
            note: "In column $0$, subtracting $d_0 > 0$ from $0$ triggers exactly $1$ borrow. Because $d_0 > d_1$, the reduced digit $d_0 - 1$ is still $\\ge d_1$, stopping the borrow at column $1$. Every higher column satisfies $d_{j-1} > d_j$, so zero additional borrows occur.",
            tag: "we-3.19-alt-2",
            chips: [
              {
                text: "Exact borrow count $c = 1$",
                tone: "gold",
                tag: "we-3.19-alt-2"
              }
            ]
          },
          {
            label: "3. Conclude S(9n) = 9 immediately",
            math: [
              "c = 1 \\implies S(9n) = 9 \\cdot 1 = 9"
            ],
            note: "Counting borrows via Theorem 3.9 bypasses writing down any explicit digits of $9n$ and shows why the answer is $9$ times the number of downward jumps in the digit sequence.",
            tag: "we-3.19-alt-3",
            chips: [
              {
                text: "$S(9n) = 9$",
                tone: "green",
                tag: "we-3.19-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'For iterated digit sums of large powers, pair the coarse bound $N < 10^D \\implies S(N) \\le 9D$ (until the range shrinks below $18$) with a modulo-$9$ evaluation.',
    pitfall:
      'Treating $S(x)$ as an increasing function of $x$ gives the wrong bound on $B = S(A)$: although $A \\le 159{,}984$ has $S(159{,}984) = 36$, the smaller number $99{,}999$ achieves $S(99{,}999) = 45$, so maximize $S$ over the entire range $[1, 159{,}984]$.',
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
    hint:
      'Try induction on $n$ by adding one odd digit $d$ to the left of an existing $n$-digit multiple $5^n M$: write $d \\cdot 10^n + 5^n M = 5^n(2^n d + M)$ and check what $2^n d$ covers modulo $5$.',
    keyIdea:
      'Divisibility by $5^n$ depends only on the last $n$ digits, which points toward induction on $n$ by prepending one digit on the left. Prepending $d$ turns $5^n M$ into $5^n(2^n d + M)$, so it suffices that the five odd digits cover every residue class modulo $5$.',
    steps: [
      {
        label: '1. Base case and left-prefix induction setup',
        math: [
          'N_1 = 5 \\quad (\\text{1-digit, odd, } 5^1 \\mid 5)',
          'N = \\overline{a_{n-1}\\dots a_0} = 5^n M \\implies N_d := d \\cdot 10^n + N = d \\cdot 5^n 2^n + 5^n M = 5^n(2^n d + M)',
        ],
        note: 'For $n = 1$, $N_1 = 5$ works. Given an $n$-digit odd-digit multiple $N = 5^n M$, prepending an odd digit $d \\in \\{1, 3, 5, 7, 9\\}$ forms an $(n + 1)$-digit odd-digit integer $N_d = 5^n(2^n d + M)$ that remains divisible by $5^n$.',
        tag: 'odd5-setup',
        chips: [{ text: '$N_d = 5^n(2^n d + M)$', tone: 'blue', tag: 'odd5-setup' }],
      },
      {
        label: '2. Complete residue system modulo 5',
        math: [
          '\\{r \\bmod 5 : r \\in \\{1, 3, 5, 7, 9\\}\\} = \\{0, 1, 2, 3, 4\\}, \\qquad \\gcd(2^n, 5) = 1',
          '5 \\mid 2^n(d_1 - d_2) \\implies 5 \\mid (d_1 - d_2) \\implies d_1 = d_2',
        ],
        note: 'The five odd digits $\\{1, 3, 5, 7, 9\\}$ are pairwise incongruent modulo $5$. Since $\\gcd(2^n, 5) = 1$, Euclid\'s Lemma (Theorem 1.8(d)) implies that the five values $2^n d + M$ also cover all five residue classes modulo $5$.',
        isKeyManipulation: true,
        tag: 'odd5-crs',
        chips: [{ text: '$\\{1,3,5,7,9\\}$ covers mod $5$', tone: 'gold', tag: 'odd5-crs' }],
      },
      {
        label: '3. Closing the induction and small terms',
        math: [
          '\\exists!\\, d \\in \\{1, 3, 5, 7, 9\\} : 5 \\mid (2^n d + M) \\implies 5^{n+1} \\mid N_d',
          'N_1 = 5 \\to N_2 = 75 = 3 \\cdot 5^2 \\to N_3 = 375 = 3 \\cdot 5^3 \\to N_4 = 9375 = 15 \\cdot 5^4',
        ],
        note: 'Hence there is a unique odd digit $d \\in \\{1, 3, 5, 7, 9\\}$ with $5 \\mid (2^n d + M)$, giving $5^{n+1} \\mid N_d$. Starting from $N_1 = 5$, this inductively constructs the unique tower $5, 75, 375, 9375, \\dots$.',
        tag: 'odd5-trace',
        chips: [{ text: '$5 \\to 75 \\to 375 \\to 9375$', tone: 'green', tag: 'odd5-trace' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Non-Constructive Bijection & Uniqueness via Pigeonhole on {1, 3, 5, 7, 9}ⁿ",
        summary: "Prove that all $5^n$ odd-digit $n$-digit integers occupy pairwise distinct residue classes modulo $5^n$, proving both existence and uniqueness at once.",
        steps: [
          {
            label: "1. Count the domain {1, 3, 5, 7, 9}ⁿ and target ℤ/5ⁿℤ",
            math: [
              "\\mathcal{S}_n := \\left\\{\\sum_{i=0}^{n-1} d_i 10^i : d_i \\in \\{1, 3, 5, 7, 9\\}\\right\\}, \\qquad |\\mathcal{S}_n| = 5^n = |\\mathbb{Z}/5^n\\mathbb{Z}|"
            ],
            note: "Every element of $\\mathcal{S}_n$ is an $n$-digit positive integer (since $0 \\notin \\{1, 3, 5, 7, 9\\}$) with all odd digits. Both $\\mathcal{S}_n$ and $\\mathbb{Z}/5^n\\mathbb{Z}$ have exact cardinality $5^n$.",
            tag: "we-3.20-alt-1",
            chips: [
              {
                text: "$|\\mathcal{S}_n| = 5^n$",
                tone: "blue",
                tag: "we-3.20-alt-1"
              }
            ]
          },
          {
            label: "2. Prove injectivity modulo 5ⁿ via lowest differing digit",
            math: [
              "A \\equiv B \\pmod{5^n},\\; A \\neq B \\implies \\text{least } j < n \\text{ with } a_j \\neq b_j",
              "5^{j+1} \\mid (A - B) \\implies 5 \\mid 2^j (a_j - b_j) \\implies 5 \\mid (a_j - b_j)"
            ],
            note: "Suppose two distinct strings $A, B \\in \\mathcal{S}_n$ agreed modulo $5^n$, and let $j$ be the lowest index where $a_j \\neq b_j$. Since $j < n$, $5^{j+1} \\mid 5^n \\mid (A - B)$. Stripping the matching digits below $j$ and dividing by $5^j$ yields $5 \\mid 2^j(a_j - b_j)$, hence $5 \\mid (a_j - b_j)$.",
            isKeyManipulation: true,
            tag: "we-3.20-alt-2",
            chips: [
              {
                text: "Lowest differing digit clash",
                tone: "gold",
                tag: "we-3.20-alt-2"
              }
            ]
          },
          {
            label: "3. Pigeonhole yields existence and uniqueness modulo 5ⁿ",
            math: [
              "a_j, b_j \\in \\{1, 3, 5, 7, 9\\} \\text{ distinct} \\implies 5 \\nmid (a_j - b_j) \\implies \\mathcal{S}_n \\xrightarrow{\\sim} \\mathbb{Z}/5^n\\mathbb{Z}"
            ],
            note: "Because $\\{1, 3, 5, 7, 9\\}$ represents all $5$ distinct classes modulo $5$, $5 \\mid (a_j - b_j)$ is impossible. Thus reduction modulo $5^n$ is injective, hence bijective, guaranteeing a unique odd-digit $n$-digit multiple of $5^n$.",
            tag: "we-3.20-alt-3",
            chips: [
              {
                text: "Unique multiple of $5^n$",
                tone: "green",
                tag: "we-3.20-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Prefix induction $N_d = d \\cdot 10^n + p^n M = p^n((10/p)^n d + M)$ constructs $n$-digit multiples of $p^n$ ($p \\in \\{2, 5\\}$) whenever the allowed digit set contains a complete residue system modulo $p$ (reused in Problem L2.17).',
    pitfall:
      'Appending a new odd digit on the right ($10N + d$) fails because it changes the whole number modulo $5^n$; prepending on the left ($d \\cdot 10^n + N$) automatically preserves divisibility by $5^n$ since $5^n \\mid 10^n$.',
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
    hint:
      'Rewrite the defining condition in base $3$: what digits are allowed in the ternary expansion of a term? Match that digit alphabet bijectively with base $2$ while preserving numerical order.',
    keyIdea:
      'A sum of distinct powers of $3$ is an integer whose base-$3$ digits all lie in $\\{0, 1\\}$. Because $\\{0, 1\\}$ is also the digit alphabet of base $2$, reading binary expansions as base-$3$ strings enumerates the sequence in increasing order.',
    steps: [
      {
        label: '1. Describing S via base-3 digits in {0, 1}',
        math: [
          'S = \\left\\{\\sum_{i=0}^{m} \\varepsilon_i 3^i > 0 : \\varepsilon_i \\in \\{0, 1\\}\\right\\}, \\qquad \\Phi\\!\\left(\\sum_{i=0}^{m} \\varepsilon_i 2^i\\right) := \\sum_{i=0}^{m} \\varepsilon_i 3^i',
        ],
        note: 'Every element of $S$ is a positive integer whose base-$3$ digits belong to $\\{0, 1\\}$. By uniqueness of base-$2$ and base-$3$ expansions (Theorem 3.1), the digit-reinterpretation map $\\Phi : \\mathbb{Z}_{>0} \\to S$ is a bijection.',
        tag: 'b23-bij',
        chips: [{ text: '$\\Phi: (\\varepsilon_m\\dots\\varepsilon_0)_2 \\mapsto (\\varepsilon_m\\dots\\varepsilon_0)_3$', tone: 'blue', tag: 'b23-bij' }],
      },
      {
        label: '2. Verifying that Φ is strictly increasing',
        math: [
          'j < k \\implies \\varepsilon_r(j) = 0,\\; \\varepsilon_r(k) = 1 \\text{ at highest differing bit } r',
          '\\Phi(k) - \\Phi(j) \\ge 3^r - \\sum_{i=0}^{r-1} 3^i = 3^r - \\frac{3^r - 1}{2} = \\frac{3^r + 1}{2} > 0',
        ],
        note: 'If $j < k$, look at the highest bit index $r$ where their binary expansions differ: $\\varepsilon_r(j) = 0$ and $\\varepsilon_r(k) = 1$. Even if $j$ has $1$s in every lower slot, $\\Phi(k) - \\Phi(j) \\ge 3^r - \\sum_{i=0}^{r-1} 3^i = (3^r + 1)/2 > 0$, so the $k$-th term of $S$ is $\\Phi(k)$.',
        isKeyManipulation: true,
        tag: 'b23-ord',
        chips: [{ text: '$\\Phi(k) - \\Phi(j) \\ge \\frac{3^r + 1}{2} > 0$', tone: 'gold', tag: 'b23-ord' }],
      },
      {
        label: '3. Evaluating Φ(100) via binary conversion',
        math: [
          '100 = 64 + 32 + 4 = (1100100)_2',
          '\\Phi(100) = (1100100)_3 = 3^6 + 3^5 + 3^2 = 729 + 243 + 9 = 981',
        ],
        note: 'Converting $100$ to binary gives $100 = 64 + 32 + 4 = (1100100)_2$. Reinterpreting the same bit string in base $3$ yields $\\Phi(100) = 3^6 + 3^5 + 3^2 = 729 + 243 + 9 = 981$.',
        tag: 'b23-100',
        chips: [{ text: '$\\Phi(100) = 981$', tone: 'green', tag: 'b23-100' }],
      },
    ],
    takeaway:
      'Any set of integers whose base-$b$ digits are restricted to a $d$-element subset $D \\subseteq \\{0, \\dots, b - 1\\}$ is ordered identically to base $d$, because lexicographic order on digit strings matches numeric order in every base (used again in Problem L3.5).',
    pitfall:
      'Check whether the sequence starts at $1$ ($1$-indexed, matching $1 = (1)_2 \\mapsto (1)_3 = 1$) or at $0$ ($0$-indexed); shifting by $0$ changes the $100$-th term to $\\Phi(99)$ instead of $\\Phi(100)$.',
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
    hint:
      'Compute the digit sum of any $10$-digit pandigital number first to see a hidden factor of $9$. Combine $9 \\mid N$ with $11111 \\mid N$ to split $N$ into two $5$-digit halves $X$ and $Y$ modulo $10^5 - 1$.',
    keyIdea:
      'Every $10$-digit pandigital number uses each digit $0\\text{–}9$ once, so its digit sum is $45$ and divisibility by $9$ holds automatically. Pairing $9 \\mid N$ with $11111 \\mid N$ upgrades the divisor to $99999 = 10^5 - 1$, folding $N$ into the $5$-digit sum $X + Y = 99999$.',
    steps: [
      {
        label: '1. Upgrading 11111 ∣ N to 99999 ∣ N',
        math: [
          'N := \\overline{abcdefghij} \\;(\\text{all 10 digits distinct}), \\qquad S(N) = 0 + 1 + \\dots + 9 = 45 \\implies 9 \\mid N',
          '\\gcd(9, 11111) = 1 \\implies 9 \\cdot 11111 = 99999 \\mid N',
        ],
        note: 'Since $S(N) = 0 + 1 + \\dots + 9 = 45$ is divisible by $9$, Theorem 3.8(a) gives $9 \\mid N$. Because $S(11111) = 5$ implies $\\gcd(9, 11111) = 1$, Theorem 1.8(c) upgrades $11111 \\mid N$ to $9 \\cdot 11111 = 99999 \\mid N$.',
        tag: 'pan-99999',
        chips: [{ text: '$99999 \\mid N$', tone: 'blue', tag: 'pan-99999' }],
      },
      {
        label: '2. Splitting into five-digit blocks X + Y = 99999',
        math: [
          'X := \\overline{abcde},\\; Y := \\overline{fghij}: \\quad N = 10^5 X + Y \\equiv X + Y \\equiv 0 \\pmod{99999}',
          '0 < X + Y < 2 \\cdot 99999 \\implies X + Y = 99999',
        ],
        note: 'Writing $N = 10^5 X + Y$ and reducing modulo $99999 = 10^5 - 1$ gives $X + Y \\equiv 0 \\pmod{99999}$. Because $X$ and $Y$ are $5$-digit blocks with distinct digits, $0 < X + Y < 2 \\cdot 99999$, forcing $X + Y = 99999$.',
        tag: 'pan-split',
        chips: [{ text: '$X + Y = 99999$', tone: 'violet', tag: 'pan-split' }],
      },
      {
        label: '3. Distinct digits forbid carries in X + Y = 99999',
        math: [
          '\\text{Distinct digits} \\implies \\text{max column sum } 8 + 9 = 17 < 19 \\implies \\text{no carries}',
          'a + f = b + g = c + h = d + i = e + j = 9',
        ],
        note: 'Suppose at least one column of $X + Y = 99999$ produced a carry, and consider the rightmost such column. Receiving incoming carry $0$, its two digits would need to sum to $19$ to leave $9$ and carry $1$, which is impossible since two distinct digits sum to at most $8 + 9 = 17$. Hence every column sums to $9$.',
        isKeyManipulation: true,
        tag: 'pan-nocarry',
        chips: [{ text: 'Max sum $8+9=17 < 19$ ⇒ 0 carries', tone: 'gold', tag: 'pan-nocarry' }],
      },
      {
        label: '4. Counting valid arrangements and excluding a = 0',
        math: [
          '\\text{5 pairs: } \\{0, 9\\},\\; \\{1, 8\\},\\; \\{2, 7\\},\\; \\{3, 6\\},\\; \\{4, 5\\} \\implies 5! \\cdot 2^5 = 120 \\cdot 32 = 3840 \\text{ strings}',
          '\\text{Exclude } a = 0 \\text{ (fraction } \\tfrac{1}{10} \\text{ by symmetry): } \\frac{9}{10} \\cdot 3840 = 3456',
        ],
        note: 'The five complementary pairs $\\{0,9\\}, \\{1,8\\}, \\{2,7\\}, \\{3,6\\}, \\{4,5\\}$ can be assigned to the five columns in $5!$ ways and oriented top-to-bottom in $2^5$ ways, giving $3840$ strings, all divisible by $99999$. By symmetry, $1/10$ of these have leading digit $a = 0$, leaving $\\frac{9}{10} \\cdot 3840 = 3456$ ten-digit integers.',
        tag: 'pan-count',
        chips: [{ text: '$\\frac{9}{10} \\cdot 5! \\cdot 2^5 = 3456$', tone: 'green', tag: 'pan-count' }],
      },
    ],
    takeaway:
      'Any pandigital number using $0\\text{–}9$ once is automatically divisible by $9$, which turns a repunit divisor $R_k$ into $10^k - 1$ and folds the digits into $k$-digit block sums.',
    pitfall:
      'Remember to exclude the $384$ strings with leading digit $a = 0$: those represent $9$-digit integers rather than $10$-digit ones, reducing the count from $3840$ to $3456$.',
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
    hint:
      'Check how $3$ and $8$ sit relative to the base $b = 9$: one divides $b$ itself and the other equals $b - 1$. Apply Theorem 3.7 to each case before testing $(447836)_9$.',
    keyIdea:
      'Look at how the target divisors $3$ and $8$ relate to the base $b = 9$: $3$ divides $9$ itself, whereas $8 = 9 - 1$. Theorem 3.7 therefore gives a last-digit rule for $3$ and a digit-sum rule for $8$.',
    steps: [
      {
        label: '1. Criterion for divisibility by 3 in base 9',
        math: [
          'N = \\sum_{i=0}^{k} a_i 9^i = (a_k \\dots a_1 a_0)_9, \\qquad 3 \\mid 9^1 \\implies N \\equiv a_0 \\pmod{3}',
        ],
        note: 'Since $3 \\mid 9^1$, every term $a_i 9^i$ with $i \\ge 1$ is divisible by $3$ by Theorem 3.7(d). Therefore $N \\equiv a_0 \\pmod 3$, so $3 \\mid N$ holds if and only if $3$ divides the units digit $a_0$.',
        tag: 'b9-3',
        chips: [{ text: '$3 \\mid N \\iff 3 \\mid a_0$', tone: 'blue', tag: 'b9-3' }],
      },
      {
        label: '2. Criterion for divisibility by 8 in base 9',
        math: [
          '8 \\mid (9 - 1) \\implies N \\equiv \\sum_{i=0}^{k} a_i = S_9(N) \\pmod{8}',
        ],
        note: 'Since $9 \\equiv 1 \\pmod 8$, every power satisfies $9^i \\equiv 1 \\pmod 8$ by Theorem 3.7(b). Summing across all digits gives $N \\equiv \\sum_{i=0}^k a_i = S_9(N) \\pmod 8$, so $8 \\mid N$ holds if and only if $8 \\mid S_9(N)$.',
        isKeyManipulation: true,
        tag: 'b9-8',
        chips: [{ text: '$8 \\mid N \\iff 8 \\mid S_9(N)$', tone: 'gold', tag: 'b9-8' }],
      },
      {
        label: '3. Testing (447836)₉ against both criteria',
        math: [
          'a_0 = 6 \\; (3 \\mid 6) \\implies 3 \\mid N',
          'S_9(N) = 4 + 4 + 7 + 8 + 3 + 6 = 32 = 8 \\cdot 4 \\implies 8 \\mid N',
        ],
        note: 'For $N = (447836)_9$, the units digit is $a_0 = 6$, which is divisible by $3$, and the digit sum is $4 + 4 + 7 + 8 + 3 + 6 = 32 = 8 \\cdot 4$, which is divisible by $8$. Thus both $3$ and $8$ divide $N$, so $24 \\mid N$ as well.',
        tag: 'b9-test',
        chips: [{ text: '$3 \\mid N$ and $8 \\mid N$', tone: 'green', tag: 'b9-test' }],
      },
    ],
    takeaway:
      'In base $b$, divisors of $b$ inspect only the units digit (just as $2$ and $5$ do in base $10$), while divisors of $b - 1$ inspect the base-$b$ digit sum (just as $3$ and $9$ do in base $10$).',
    pitfall:
      'Carrying decimal intuition into base $9$ is a frequent mistake: in base $9$, divisibility by $3$ checks only the units digit $a_0$ (since $3 \\mid 9$), whereas the digit-sum test governs $8 = 9 - 1$.',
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
    hint:
      'Evaluate both $N$ and $\\operatorname{rev}(N)$ modulo $9$ via Theorem 3.8(1) for part (a). In part (b), pair each digit of an even-length palindrome with its mirror partner and inspect their sign parity modulo $11$.',
    keyIdea:
      'Both parts come directly from Theorem 3.8: reversing a number leaves its digit sum unchanged modulo $9$, and in an even-length palindrome every digit matches its mirror image at an index of opposite parity modulo $11$.',
    steps: [
      {
        label: '1. Part (a): Digit-sum invariance under reversal',
        math: [
          'N = \\overline{a_k \\dots a_1 a_0}, \\qquad \\operatorname{rev}(N) = \\sum_{i=0}^{k} a_{k-i} 10^i',
          'N \\equiv S(N) = S(\\operatorname{rev}(N)) \\equiv \\operatorname{rev}(N) \\pmod{9} \\implies 9 \\mid (N - \\operatorname{rev}(N))',
        ],
        note: 'Reversing the decimal digits of $N$ permutes the terms of $S(N)$ without changing their sum (trailing zeros of $N$ become leading zeros contributing $0$). By Theorem 3.8(a), $N \\equiv S(N) = S(\\operatorname{rev}(N)) \\equiv \\operatorname{rev}(N) \\pmod 9$, so $9 \\mid (N - \\operatorname{rev}(N))$.',
        tag: 'pal-rev',
        chips: [{ text: '$S(N) = S(\\operatorname{rev}(N))$', tone: 'blue', tag: 'pal-rev' }],
      },
      {
        label: '2. Part (b): Mirror indices have opposite parity',
        math: [
          'P = \\overline{a_{2m-1} a_{2m-2} \\dots a_1 a_0}, \\qquad a_{2m-1-i} = a_i \\quad (0 \\le i \\le m - 1)',
          '(2m - 1 - i) + i = 2m - 1 \\text{ (odd)} \\implies (-1)^{2m-1-i} = -(-1)^i',
        ],
        note: 'In a $2m$-digit palindrome, mirrored positions $i$ and $2m - 1 - i$ satisfy $a_{2m-1-i} = a_i$. Since their indices sum to the odd integer $2m - 1$, one index is even and the other is odd, giving opposite signs $(-1)^{2m-1-i} = -(-1)^i$.',
        isKeyManipulation: true,
        tag: 'pal-pair',
        chips: [{ text: '$(-1)^{2m-1-i} = -(-1)^i$', tone: 'gold', tag: 'pal-pair' }],
      },
      {
        label: '3. Cancellation of the alternating digit sum',
        math: [
          'S_{\\text{alt}}(P) = \\sum_{i=0}^{m-1} \\bigl((-1)^i a_i + (-1)^{2m-1-i} a_{2m-1-i}\\bigr) = \\sum_{i=0}^{m-1} \\bigl((-1)^i - (-1)^i\\bigr) a_i = 0',
          'P \\equiv S_{\\text{alt}}(P) = 0 \\pmod{11} \\implies 11 \\mid P',
        ],
        note: 'Pairing each digit with its mirror twin in $S_{\\text{alt}}(P)$ cancels every pair to $(+a_i) + (-a_i) = 0$. By Theorem 3.8(b), $P \\equiv S_{\\text{alt}}(P) = 0 \\pmod{11}$, so $11 \\mid P$.',
        tag: 'pal-11',
        chips: [{ text: '$S_{\\text{alt}}(P) = 0 \\Rightarrow 11 \\mid P$', tone: 'green', tag: 'pal-11' }],
      },
    ],
    takeaway:
      'Both facts generalize to any base $b$: permuting base-$b$ digits preserves the residue modulo $b - 1$, and every even-length base-$b$ palindrome is divisible by $b + 1$ (used in Problem L2.10).',
    pitfall:
      'Part (b) requires an even number of digits: odd-length palindromes have a middle digit that does not pair off and pairs of mirror digits that share the same sign, so numbers like $101$ and $131$ are not divisible by $11$.',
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
    hint:
      'Let $W$ and $W\'$ be the weighted sums before and after swapping $a_i$ and $a_j$. Simplify $W\' - W$ into a product of two differences, and use the fact that $11$ is prime.',
    keyIdea:
      'To test whether swapping $a_i$ and $a_j$ can go undetected, compute the exact change $W\' - W$ in the weighted check sum. It factors cleanly as $(j - i)(a_i - a_j)$, and primality of $11$ prevents a product of two nonzero residues from vanishing modulo $11$.',
    steps: [
      {
        label: '1. Computing the change W\' − W in the check sum',
        math: [
          'W = \\sum_{k=1}^{10} k a_k \\equiv 0 \\pmod{11}',
          'W\' - W = (i a_j + j a_i) - (i a_i + j a_j) = (j - i)(a_i - a_j)',
        ],
        note: 'Swapping $a_i$ and $a_j$ ($1 \\le i < j \\le 10$) leaves the other eight terms of $W = \\sum_{k=1}^{10} k a_k$ unchanged, so the difference simplifies to $(i a_j + j a_i) - (i a_i + j a_j) = (j - i)(a_i - a_j)$.',
        tag: 'isbn-diff',
        chips: [{ text: '$W\' - W = (j - i)(a_i - a_j)$', tone: 'blue', tag: 'isbn-diff' }],
      },
      {
        label: '2. Bounding both factors away from multiples of 11',
        math: [
          '1 \\le i < j \\le 10 \\implies 1 \\le j - i \\le 9 \\implies 11 \\nmid (j - i)',
          'a_i, a_j \\in \\{0, \\dots, 10\\},\\; a_i \\neq a_j \\implies 1 \\le |a_i - a_j| \\le 10 \\implies 11 \\nmid (a_i - a_j)',
        ],
        note: 'Because $1 \\le i < j \\le 10$, the position gap satisfies $1 \\le j - i \\le 9$. Because $a_i, a_j \\in \\{0, \\dots, 10\\}$ are distinct, $1 \\le |a_i - a_j| \\le 10$; thus neither factor is divisible by $11$.',
        isKeyManipulation: true,
        tag: 'isbn-bnd',
        chips: [{ text: '$11 \\nmid (j-i)$ and $11 \\nmid (a_i-a_j)$', tone: 'gold', tag: 'isbn-bnd' }],
      },
      {
        label: '3. Applying Euclid\'s Lemma for the prime 11',
        math: [
          '11 \\text{ prime} \\implies 11 \\nmid (j - i)(a_i - a_j) \\implies W\' \\not\\equiv W \\equiv 0 \\pmod{11}',
        ],
        note: 'Since $11$ is prime and divides neither $j - i$ nor $a_i - a_j$, Euclid\'s Lemma (Lemma 2.6) gives $11 \\nmid (W\' - W)$. Hence $W\' \\not\\equiv 0 \\pmod{11}$, so every transposition of distinct digits is detected.',
        tag: 'isbn-prime',
        chips: [{ text: '$W\' \\not\\equiv 0 \\pmod{11}$', tone: 'green', tag: 'isbn-prime' }],
      },
    ],
    takeaway:
      'Choosing a prime modulus $p$ for a linear check sum $\\sum k a_k \\pmod p$ ensures there are no zero divisors, which is why ISBN-10 uses modulo $11$ (with $\\mathrm{X} = 10$) rather than modulo $10$.',
    pitfall:
      'Transposition detection fails for a composite modulus such as $10$: swapping two digits differing by $5$ at positions $2$ apart changes the weighted sum by $2 \\cdot 5 = 10 \\equiv 0 \\pmod{10}$, escaping detection.',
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
    hint:
      'In (a), split $111111 = 111 \\cdot 1001$ and factor each three-digit piece. In (b), express the base-$9$ repunit as $(9^n - 1)/8$ and apply difference of squares to $9^n - 1$.',
    keyIdea:
      'In (a), $6 = 3 \\cdot 2$ suggests splitting $111111$ into two $3$-digit blocks $111 \\cdot 1001$. In (b), rewriting the base-$9$ repunit as $(9^n - 1)/8$ exposes $9^n - 1 = (3^n - 1)(3^n + 1)$, a product of two consecutive even integers.',
    steps: [
      {
        label: '1. Part (a): Factoring 111111 into 3-digit blocks',
        math: [
          'R_6 = 111111 = 111 \\cdot 1001 = (3 \\cdot 37) \\cdot (7 \\cdot 11 \\cdot 13) = 3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37',
        ],
        note: 'Splitting $R_6 = 111111$ as $111 \\cdot 1001$ combines $111 = 3 \\cdot 37$ and $1001 = 7 \\cdot 11 \\cdot 13$. All five factors $3, 7, 11, 13, 37$ are prime, completing the prime factorization.',
        tag: 'r6-fac',
        chips: [{ text: '$111111 = 3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37$', tone: 'blue', tag: 'r6-fac' }],
      },
      {
        label: '2. Part (b): Difference-of-squares factorization in base 9',
        math: [
          'R_n^{(9)} = \\frac{9^n - 1}{9 - 1} = \\frac{(3^n - 1)(3^n + 1)}{8} = \\frac{1}{2} \\left(\\frac{3^n - 1}{2}\\right) \\left(\\frac{3^n + 1}{2}\\right)',
        ],
        note: 'By Definition 3.10 with $b = 9 = 3^2$, we have $R_n^{(9)} = (9^n - 1)/8 = (3^n - 1)(3^n + 1)/8$. Distributing $8 = 2 \\cdot 2 \\cdot 2$ across the factors writes this as $\\frac{1}{2} \\cdot \\frac{3^n - 1}{2} \\cdot \\frac{3^n + 1}{2}$.',
        isKeyManipulation: true,
        tag: 'r9-tri',
        chips: [{ text: '$\\frac{9^n - 1}{8} = \\frac{1}{2} \\cdot \\frac{3^n-1}{2} \\cdot \\frac{3^n+1}{2}$', tone: 'gold', tag: 'r9-tri' }],
      },
      {
        label: '3. Identifying k = (3ⁿ − 1)/2 and checking small n',
        math: [
          'k := \\frac{3^n - 1}{2} \\in \\mathbb{Z}_{>0}, \\qquad \\frac{3^n + 1}{2} = k + 1 \\implies R_n^{(9)} = \\frac{k(k + 1)}{2}',
          'R_1^{(9)} = 1 = \\frac{1 \\cdot 2}{2}, \\quad R_2^{(9)} = 10 = \\frac{4 \\cdot 5}{2}, \\quad R_3^{(9)} = 91 = \\frac{13 \\cdot 14}{2}',
        ],
        note: 'Because $3^n \\ge 3$ is odd for every $n \\ge 1$, $k = (3^n - 1)/2$ is a positive integer and $(3^n + 1)/2 = k + 1$. Thus $R_n^{(9)} = k(k + 1)/2$ is triangular for all $n \\ge 1$.',
        tag: 'r9-chk',
        chips: [{ text: '$k = (3^n - 1)/2$', tone: 'green', tag: 'r9-chk' }],
      },
    ],
    takeaway:
      'Keep $111111 = 3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37$ in mind (it reappears in Problem L2.15 via $10101 = R_6 / 11$), and whenever a repunit has a square base $b = m^2$, factor $b^n - 1 = (m^n - 1)(m^n + 1)$.',
    pitfall:
      'In part (b), check explicitly that $k = (3^n - 1)/2$ is an integer (using that $3^n$ is odd); the analogous formula fails for even square bases such as $b = 4$, where $R_2^{(4)} = 5$ is not triangular.',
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
    hint:
      'In (a), the sum of all ten digits is $45$, so $2^{29} \\equiv -d \\pmod{9}$ isolates the missing digit $d$. In (b), compare $10^k$ with $2 \\cdot 7^k$ to find the maximum possible number of base-$7$ digits before solving.',
    keyIdea:
      'In (a), knowing nine of the ten distinct decimal digits means the digit sum is $45 - d$, so reducing $2^{29}$ modulo $9$ isolates the missing digit $d$. In (b), comparing place values $10^k$ versus $2 \\cdot 7^k$ grows quickly enough to cap the base-$7$ length at $3$ digits.',
    steps: [
      {
        label: '1. Part (a): Finding the missing digit modulo 9',
        math: [
          'S(2^{29}) = (0 + 1 + \\dots + 9) - d = 45 - d \\equiv -d \\pmod{9}',
          '2^6 = 64 \\equiv 1 \\pmod{9} \\implies 2^{29} = (2^6)^4 \\cdot 2^5 \\equiv 1^4 \\cdot 32 \\equiv 5 \\pmod{9}',
          '-d \\equiv 5 \\pmod{9} \\implies d \\equiv 4 \\pmod{9} \\implies d = 4',
        ],
        note: 'Since $2^{29}$ uses nine distinct digits, its digit sum is $45 - d \\equiv -d \\pmod 9$. From $2^6 = 64 \\equiv 1 \\pmod 9$, we get $2^{29} \\equiv 2^5 = 32 \\equiv 5 \\pmod 9$, forcing $d \\equiv 4 \\pmod 9$ and hence $d = 4$ (indeed $2^{29} = 536{,}870{,}912$).',
        isKeyManipulation: true,
        tag: 'm29-mod9',
        chips: [{ text: '$45 - d \\equiv 2^{29} \\equiv 5 \\pmod 9$', tone: 'gold', tag: 'm29-mod9' }],
      },
      {
        label: '2. Part (b): Bounding the number of base-7 digits',
        math: [
          '(10^k - 2 \\cdot 7^k) a_k = \\sum_{i=0}^{k-1} a_i (2 \\cdot 7^i - 10^i) \\le 6 \\sum_{i=0}^{k-1} 2 \\cdot 7^i = 2(7^k - 1)',
          'k \\ge 4: \\; 10^4 = 10000 > 9604 = 4 \\cdot 7^4 \\implies (10^k - 2 \\cdot 7^k) a_k > 2 \\cdot 7^k > 2(7^k - 1)',
          'k = 3:\\; 314a + 2b = 4c + d \\quad (\\text{LHS} \\ge 314,\\; \\text{RHS} \\le 30,\\; \\text{impossible})',
        ],
        note: 'Move the leading term $(10^k - 2 \\cdot 7^k)a_k$ to the left and bound the remaining digits by $6$ on the right: the tail sum is at most $2(7^k - 1)$. For $k \\ge 4$, $10^k > 4 \\cdot 7^k$ makes the left side exceed $2 \\cdot 7^k$, and for $k = 3$ we get $314a + 2b = 4c + d$ with $\\text{LHS} \\ge 314 > 30 \\ge \\text{RHS}$, so $k \\le 2$.',
        isKeyManipulation: true,
        tag: 'd710-cap',
        chips: [{ text: '$k \\le 2$ (at most 3 base-7 digits)', tone: 'blue', tag: 'd710-cap' }],
      },
      {
        label: '3. Part (b): Maximizing over 3-digit base-7 solutions',
        math: [
          '100a + 10b + c = 2(49a + 7b + c) \\iff 2a = 4b + c',
          'a = 6 \\implies 4b + c = 12 \\; (0 \\le b, c \\le 6) \\implies (b, c) \\in \\{(3, 0), (2, 4)\\}',
          '(630)_7 = 6 \\cdot 49 + 3 \\cdot 7 = 315, \\qquad 630 = 2 \\cdot 315',
        ],
        note: 'Every $1$- or $2$-digit base-$7$ number is less than $49$, and any $3$-digit base-$7$ number with $a \\le 5$ is strictly less than $(600)_7 = 294$.\n\nFor $k = 2$, the equation $100a + 10b + c = 2(49a + 7b + c)$ simplifies to $2a = 4b + c$. Setting the maximal leading digit $a = 6$ gives $(b, c) \\in \\{(3, 0), (2, 4)\\}$, and $(630)_7 = 315$ beats $(624)_7 = 312$.',
        tag: 'd710-max',
        chips: [{ text: 'Max $7\\text{–}10$ double $= 315$', tone: 'green', tag: 'd710-max' }],
      },
    ],
    takeaway:
      'When the same digit string is evaluated in two bases $b_1 < b_2$, isolating the leading term $(b_2^k - c b_1^k)a_k$ against the maximal tail $c(b_1^k - 1)$ bounds the number of digits $k$ before any casework.',
    pitfall:
      'In part (a), $d \\equiv 4 \\pmod 9$ pins down $d = 4$ uniquely only because $4 \\not\\equiv 0 \\pmod 9$. Had the remainder been $0 \\pmod 9$, both $d = 0$ and $d = 9$ would remain possible.\n\nIn part (b), remember that base-$7$ digits satisfy $0 \\le b, c \\le 6$, which rules out $(b, c) = (1, 8)$ in $4b + c = 12$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
];
