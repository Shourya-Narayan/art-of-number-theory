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
      'Break $792$ into pairwise coprime prime powers $8 \\cdot 9 \\cdot 11$. Start with the divisibility test for $8$ to isolate $z$, then use $9$ and $11$ on $x$ and $y$.',
    keyIdea:
      'Split $792 = 8 \\cdot 9 \\cdot 11$ into coprime moduli. The $8$-rule uses only the last three digits to fix $z$ first, leaving two quick congruences for $x$ and $y$.',
    steps: [
      {
        label: '1. Factor 792 = 8 · 9 · 11 and determine z modulo 8',
        whyMove:
          'Start with the factor $8$, since it depends only on the trailing block $\\overline{45z}$ and isolates $z$ right away.',
        lines: [
          {
            math: 'N := \\overline{13xy45z}, \\qquad 792 = 8 \\cdot 9 \\cdot 11 \\quad (\\text{pairwise coprime})',
            reason: 'Theorem 1.8(c) splits divisibility by $792$ into separate tests for $8$, $9$, and $11$.',
          },
          {
            math: '8 \\mid N \\iff 8 \\mid \\overline{45z} = 448 + (2 + z) \\iff 8 \\mid (2 + z)',
            reason: 'By Theorem 3.8(f), only the last three digits matter modulo $8$, and $448 = 8 \\cdot 56$ drops out.',
          },
          {
            math: '0 \\le z \\le 9 \\implies 2 \\le 2 + z \\le 11 \\implies 2 + z = 8 \\implies z = 6',
            reason: 'In the interval $[2, 11]$, the sole multiple of $8$ is $8$, so $z = 6$.',
            highlight: true,
          },
        ],
        math: [
          'N := \\overline{13xy45z}, \\qquad 792 = 8 \\cdot 9 \\cdot 11 \\quad (\\text{pairwise coprime}) \\implies 8 \\mid N,\\; 9 \\mid N,\\; 11 \\mid N',
          '8 \\mid \\overline{45z} = 448 + (2 + z) \\implies 8 \\mid (2 + z), \\quad 2 \\le 2 + z \\le 11 \\implies z = 6',
        ],
        note: 'Because $8, 9,$ and $11$ share no common factors, we can check each modulus on its own. The trailing three-digit rule pins down $z = 6$ before we ever touch $x$ or $y$.',
        tag: 'm792-8',
        chips: [{ text: '$z = 6$', tone: 'blue', tag: 'm792-8' }],
      },
      {
        label: '2. Constrain x + y modulo 9',
        whyMove: 'Plug $z = 6$ into the digit sum to narrow $x + y$ down to at most two values.',
        lines: [
          {
            math: 'S(N) = 1 + 3 + x + y + 4 + 5 + 6 = 19 + x + y',
            reason: 'Add all seven decimal digits of $N$ after setting $z = 6$.',
          },
          {
            math: '9 \\mid (19 + x + y) \\iff x + y \\equiv 8 \\pmod{9}, \\quad 0 \\le x + y \\le 18 \\implies x + y \\in \\{8, 17\\}',
            reason: 'By Theorem 3.8(a), $9$ divides $19 + x + y$; since $0 \\le x, y \\le 9$, the sum $x + y$ lies in $[0, 18]$.',
            highlight: true,
          },
        ],
        math: [
          'S(N) = 1 + 3 + x + y + 4 + 5 + 6 = 19 + x + y',
          '9 \\mid (19 + x + y) \\iff x + y \\equiv 8 \\pmod{9} \\implies x + y \\in \\{8, 17\\}',
        ],
        note: 'With $z$ known, the mod-$9$ rule leaves just two choices for $x + y$: either $8$ or $17$.',
        tag: 'm792-9',
        chips: [{ text: '$x + y \\in \\{8, 17\\}$', tone: 'green', tag: 'm792-9' }],
      },
      {
        label: '3. Constrain x − y modulo 11 and match parity',
        whyMove:
          'Next apply the alternating sum for $11$ to get $x - y$, then use parity to prune impossible pairs.',
        lines: [
          {
            math: 'S_{\\text{alt}}(N) = 6 - 5 + 4 - y + x - 3 + 1 = 3 + x - y',
            reason: 'Take the alternating digit sum from right to left, starting with $+z = +6$ (Theorem 3.8(b)).',
          },
          {
            math: '11 \\mid (3 + x - y) \\iff x - y \\equiv 8 \\pmod{11}, \\quad -9 \\le x - y \\le 9 \\implies x - y \\in \\{-3, 8\\}',
            reason: 'Because $-9 \\le x - y \\le 9$, only $-3$ and $8$ satisfy $x - y \\equiv 8 \\pmod{11}$.',
          },
          {
            math: '(x + y) + (x - y) = 2x \\implies x + y \\equiv x - y \\pmod{2}',
            reason: 'Adding $x + y$ and $x - y$ gives the even number $2x$, so the two values must have the same parity.',
            highlight: true,
          },
        ],
        math: [
          'S_{\\text{alt}}(N) = z - 5 + 4 - y + x - 3 + 1 = 3 + x - y',
          '11 \\mid (3 + x - y) \\iff x - y \\equiv 8 \\pmod{11} \\implies x - y \\in \\{-3, 8\\}',
          '(x + y) + (x - y) = 2x \\implies x + y \\equiv x - y \\pmod{2}',
        ],
        note: 'The mod-$11$ condition restricts $x - y$ to $-3$ or $8$. Matching parity with $x + y \\in \\{8, 17\\}$ rules out $(8, -3)$ and $(17, 8)$, leaving just two candidate pairs.',
        isKeyManipulation: true,
        tag: 'm792-11',
        chips: [{ text: '$x + y \\equiv x - y \\pmod{2}$', tone: 'gold', tag: 'm792-11' }],
      },
      {
        label: '4. Solve the remaining systems and verify',
        lines: [
          {
            math: '(x + y, x - y) = (8, 8) \\implies (x, y) = (8, 0) \\quad (0 \\le x, y \\le 9:\\text{ valid})',
            reason: 'Adding and subtracting yields $2x = 16$ and $2y = 0$, giving valid digits $x = 8$ and $y = 0$.',
          },
          {
            math: '(x + y, x - y) = (17, -3) \\implies (x, y) = (7, 10) \\quad (y = 10 > 9:\\text{ rejected})',
            reason: 'Here $y = 10$ exceeds the allowed digit range $[0, 9]$, so we discard this pair.',
          },
          {
            math: '1380456 = 792 \\times 1743 \\implies (x, y, z) = (8, 0, 6)',
            reason: 'Direct multiplication checks that $1380456$ is indeed divisible by $792$.',
            highlight: true,
          },
        ],
        math: [
          '(x + y, x - y) = (8, 8) \\implies (x, y) = (8, 0) \\; (\\text{valid})',
          '(x + y, x - y) = (17, -3) \\implies (x, y) = (7, 10) \\; (\\text{invalid, } y > 9)',
          '1380456 = 792 \\times 1743 \\implies (x, y, z) = (8, 0, 6)',
        ],
        note: 'Of the two surviving pairs, $(17, -3)$ fails because $y = 10$ is not a single digit. That leaves $(x, y, z) = (8, 0, 6)$ as the unique solution.',
        tag: 'm792-ans',
        chips: [{ text: '$(x, y, z) = (8, 0, 6)$', tone: 'violet', tag: 'm792-ans' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Single Linear Congruence Modulo 99 on the Two-Digit Block xy",
        summary: "After fixing $z = 6$ modulo $8$, bundle $\\overline{xy}$ as one number $T$ and solve $26T \\equiv 1 \\pmod{99}$ with no parity casework.",
        steps: [
          {
            label: "1. Lock z = 6 modulo 8 and isolate T = 10x + y",
            whyMove:
              "Keep the adjacent unknowns $x$ and $y$ bundled as $T = \\overline{xy}$ so one congruence handles both $9$ and $11$.",
            lines: [
              {
                math: "8 \\mid \\overline{45z} \\implies z = 6 \\qquad (456 = 8 \\cdot 57)",
                reason: "Theorem 3.8(f) fixes $z = 6$ from the last three digits $\\overline{45z}$."
              },
              {
                math: "\\overline{13xy456} = 1300456 + 1000\\,T \\equiv 0 \\pmod{792} \\qquad (T = \\overline{xy} \\in [0, 99])",
                reason: "Split off the known digits $1300456$ from the shifted block $1000T$.",
                highlight: true
              }
            ],
            math: [
              "8 \\mid \\overline{45z} \\implies z = 6 \\quad (456 = 8 \\cdot 57)",
              "\\overline{13xy456} = 1300456 + 1000\\,T \\equiv 0 \\pmod{792} \\qquad (T = \\overline{xy} \\in [0, 99])"
            ],
            note: "Once $z = 6$ is locked in, treating $T = 10x + y$ as a single integer lets us skip separate tests for $9$ and $11$.",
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
            whyMove:
              "Reduce both constants modulo $792$, then cancel the common factor $8$ to reach modulus $99$.",
            lines: [
              {
                math: "1300456 = 792 \\cdot 1642 - 8 \\equiv -8 \\pmod{792}, \\qquad 1000 = 792 + 208 \\equiv 208 \\pmod{792}",
                reason: "Divide $1300456$ and $1000$ by $792$ using Euclidean division (Theorem 1.3)."
              },
              {
                math: "208\\,T \\equiv 8 \\pmod{792} \\iff 26\\,T \\equiv 1 \\pmod{99}",
                reason: "Every term and the modulus share a factor of $8$, so divide through by $8$.",
                highlight: true
              }
            ],
            math: [
              "1300456 = 792 \\cdot 1642 - 8 \\equiv -8 \\pmod{792}, \\qquad 1000 \\equiv 208 \\pmod{792}",
              "208\\,T \\equiv 8 \\pmod{792} \\iff 26\\,T \\equiv 1 \\pmod{99}"
            ],
            note: "Reducing modulo $792$ gives $208T \\equiv 8 \\pmod{792}$. Dividing out $8$ simplifies this to $26T \\equiv 1 \\pmod{99}$, which has a unique solution since $\\gcd(26, 99) = 1$.",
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
            lines: [
              {
                math: "26 \\cdot 4 = 104 \\equiv 5 \\pmod{99}, \\qquad 5 \\cdot 20 = 100 \\equiv 1 \\pmod{99} \\implies 26 \\cdot 80 \\equiv 1 \\pmod{99}",
                reason: "First scale $26$ by $4$ to reach $5 \\pmod{99}$, then scale by $20$ to reach $100 \\equiv 1 \\pmod{99}$."
              },
              {
                math: "T \\equiv 80 \\pmod{99} \\text{ and } 0 \\le T \\le 99 \\implies T = 80 \\implies (x, y, z) = (8, 0, 6)",
                reason: "Adding $99$ to $80$ gives $179 > 99$, so $T = 80$ is the sole valid two-digit block.",
                highlight: true
              }
            ],
            math: [
              "26 \\cdot 4 = 104 \\equiv 5 \\pmod{99},\\quad 5 \\cdot 20 = 100 \\equiv 1 \\pmod{99} \\implies 26^{-1} \\equiv 80 \\pmod{99}",
              "T \\equiv 80 \\pmod{99} \\text{ and } 0 \\le T \\le 99 \\implies T = 80 \\implies (x, y, z) = (8, 0, 6)"
            ],
            note: "Inverting $26$ modulo $99$ gives $T \\equiv 80 \\pmod{99}$ (check: $26 \\cdot 80 = 2080 = 21 \\cdot 99 + 1$). Since $0 \\le T \\le 99$, we get $T = 80$ and $(x, y, z) = (8, 0, 6)$.",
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
      'For composite divisors built from $2^k$, $9$, and $11$ (like $72$, $88$, or $792$), handle the trailing-digit test first and pair $x + y$ with $x - y$ using parity.',
    pitfall:
      'Split $792$ into coprime parts $8 \\cdot 9 \\cdot 11$, not $12 \\cdot 66$. Check digit bounds at the end: $(7, 10)$ fits the congruence, but $y = 10$ is not a digit.',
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
      'Bundle the digits into two $3$-digit blocks $X = \\overline{abc}$ and $Y = \\overline{def}$. Write the equation in base $1000$ and look for a common factor.',
    keyIdea:
      'The digits move in intact $3$-digit halves, so write both numbers in base $1000$. Six unknown digits collapse into a single ratio between two $3$-digit parts.',
    steps: [
      {
        label: '1. Rewrite as a base-1000 linear equation',
        whyMove:
          'Package the two $3$-digit halves as $X = \\overline{abc}$ and $Y = \\overline{def}$ so six unknowns collapse to two.',
        lines: [
          {
            math: 'X := \\overline{abc}, \\quad Y := \\overline{def} \\qquad (100 \\le X, Y \\le 999)',
            reason: 'Both numbers have six digits, so neither leading digit $a$ nor $d$ is $0$ (Definition 3.2).',
          },
          {
            math: '7(1000 X + Y) = 6(1000 Y + X) \\iff 7000 X + 7Y = 6000 Y + 6X',
            reason: 'Write each six-digit integer in base $1000$ and multiply out both sides.',
          },
          {
            math: '6994 X = 5993 Y',
            reason: 'Move all $X$ terms to the left and all $Y$ terms to the right.',
            highlight: true,
          },
        ],
        math: [
          'X = \\overline{abc}, \\quad Y = \\overline{def} \\quad (100 \\le X, Y \\le 999)',
          '7(1000 X + Y) = 6(1000 Y + X) \\iff 6994 X = 5993 Y',
        ],
        note: 'Because both six-digit numbers must have nonzero leading digits, the blocks $X$ and $Y$ both lie in $[100, 999]$. The problem now reduces to solving $6994X = 5993Y$.',
        tag: 'swap-eq',
        chips: [{ text: '$6994 X = 5993 Y$', tone: 'blue', tag: 'swap-eq' }],
      },
      {
        label: '2. Reduce gcd(6994, 5993) using 1001 = 7 · 11 · 13',
        whyMove:
          'Subtract the two coefficients using Lemma 1.9 to expose $1001 = 7 \\cdot 11 \\cdot 13$, leaving just three small primes to check.',
        lines: [
          {
            math: '\\gcd(6994, 5993) = \\gcd(5993,\\; 6994 - 5993) = \\gcd(5993, 1001)',
            reason: 'One Euclidean subtraction step (Lemma 1.9) replaces $6994$ with the difference $1001$.',
          },
          {
            math: '5993 = 6 \\cdot 1001 - 13 = 13 \\cdot 461, \\qquad 7 \\nmid 461,\\; 11 \\nmid 461 \\implies \\gcd(6994, 5993) = 13',
            reason: 'Check the primes $7, 11, 13$ against $5993$: $13$ divides it with quotient $461$, while $7$ and $11$ leave remainders.',
          },
          {
            math: '538 X = 461 Y, \\qquad \\gcd(538, 461) = 1',
            reason: 'Divide both sides by $13$ to make the coefficients $538$ and $461$ coprime.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(6994, 5993) = \\gcd(5993,\\; 6994 - 5993) = \\gcd(5993, 1001)',
          '5993 = 6 \\cdot 1001 - 13 = 13 \\cdot 461, \\qquad 7 \\nmid 461,\\; 11 \\nmid 461 \\implies \\gcd = 13',
          '538 X = 461 Y, \\qquad \\gcd(538, 461) = 1',
        ],
        note: 'Using $6994 - 5993 = 1001$ saves us from factoring four-digit numbers by hand. Testing $7, 11,$ and $13$ finds $\\gcd(6994, 5993) = 13$ and cuts the relation down to $538X = 461Y$.',
        isKeyManipulation: true,
        tag: 'swap-gcd',
        chips: [{ text: '$6994 - 5993 = 1001$', tone: 'gold', tag: 'swap-gcd' }],
      },
      {
        label: '3. Apply Euclid\'s Lemma and bound Y ≤ 999',
        whyMove: 'Use coprimality to write $(X, Y)$ as multiples of $(461, 538)$, then apply the $3$-digit cap $Y \\le 999$.',
        lines: [
          {
            math: '\\gcd(538, 461) = 1 \\implies 461 \\mid X,\\; 538 \\mid Y \\implies X = 461k,\\; Y = 538k \\quad (k \\in \\mathbb{Z}_{>0})',
            reason: 'Euclid\'s Lemma (Theorem 1.8(d)) forces $461 \\mid X$ and $538 \\mid Y$, giving one positive integer parameter $k$.',
          },
          {
            math: 'Y = 538k \\le 999 \\implies k = 1 \\implies (X, Y) = (461, 538) \\quad (100 \\le 461, 538 \\le 999)',
            reason: 'For $k \\ge 2$ we get $Y \\ge 1076 > 999$, so only $k = 1$ stays inside $[100, 999]$.',
          },
          {
            math: '7 \\times 461538 = 3230766 = 6 \\times 538461',
            reason: 'Direct multiplication checks that $461538$ and $538461$ satisfy the original condition.',
            highlight: true,
          },
        ],
        math: [
          '461 \\mid X,\\; 538 \\mid Y \\implies X = 461k,\\; Y = 538k \\quad (k \\in \\mathbb{Z}_{>0})',
          'Y \\le 999 \\implies k = 1 \\implies (X, Y) = (461, 538)',
          '7 \\times 461538 = 3230766 = 6 \\times 538461',
        ],
        note: 'Coprimality pins $(X, Y)$ to $(461k, 538k)$. The three-digit upper bound allows only $k = 1$, giving the unique pair $461538$ and $538461$.',
        tag: 'swap-ans',
        chips: [{ text: '$461538$ and $538461$', tone: 'green', tag: 'swap-ans' }],
      },
    ],
    takeaway:
      'When digits shift in fixed blocks of length $r$, switch to base $10^r$. Subtracting the resulting coefficients often reveals a factor of $10^r \\pm 1$, like $1001$.',
    pitfall:
      'Remember that both numbers are genuine six-digit integers, so $100 \\le X, Y \\le 999$. Checking $Y \\le 999$ is what rules out $k \\ge 2$, since $538 \\cdot 2 = 1076$.',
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
    title: 'Base-n Repunit (11111)ₙ as a Perfect Square',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu Example 1.48',
    priority: 'essential',
    page: 112,
    statement:
      'Determine all positive integers $n \\ge 2$ such that the base-$n$ repunit $R_5^{(n)} = (11111)_n = n^4 + n^3 + n^2 + n + 1$ is a perfect square.',
    hint:
      'Scale $n^4 + n^3 + n^2 + n + 1$ by $4$ to avoid fractions when completing the square on the leading terms, then sandwich the result between close squares.',
    keyIdea:
      'Trap $n^4 + n^3 + n^2 + n + 1$ between two nearby integer squares. Multiplying by $4$ keeps all coefficients integral when matching the top two terms.',
    steps: [
      {
        label: '1. Scale by 4 to avoid half-integer coefficients',
        whyMove:
          'Scaling by $4 = 2^2$ preserves squareness while avoiding the half-integer $(n^2 + n/2)^2$ when $n$ is odd.',
        lines: [
          {
            math: 'M(n) := n^4 + n^3 + n^2 + n + 1 = y^2 \\iff 4 M(n) = (2y)^2',
            reason: 'If $4M(n) = z^2$, then $z$ is even, so $z = 2y$ and $M(n) = y^2$ as well.',
          },
          {
            math: '4 M(n) = 4n^4 + 4n^3 + 4n^2 + 4n + 4',
            reason: 'The top two terms $4n^4 + 4n^3$ now match $(2n^2 + n)^2$ using only integer coefficients.',
            highlight: true,
          },
        ],
        math: [
          'M(n) := n^4 + n^3 + n^2 + n + 1 = y^2 \\iff 4 M(n) = (2y)^2',
          '4 M(n) = 4n^4 + 4n^3 + 4n^2 + 4n + 4',
        ],
        note: 'Multiplying by $4$ lets us work with $(2n^2 + n)^2$ for every $n \\ge 2$ at once, without splitting into even and odd cases.',
        isKeyManipulation: true,
        tag: 'r5-scale4',
        chips: [{ text: '$4 M(n) = 4n^4 + 4n^3 + 4n^2 + 4n + 4$', tone: 'gold', tag: 'r5-scale4' }],
      },
      {
        label: '2. Bound 4M(n) strictly between two squares',
        whyMove:
          'Compare $4M(n)$ with $(2n^2 + n + c)^2$ for $c = 0, 1, 2$ so the $n^4$ and $n^3$ terms cancel out.',
        lines: [
          {
            math: '(2n^2 + n)^2 = 4n^4 + 4n^3 + n^2 < 4M(n) \\qquad (\\text{gap } 3n^2 + 4n + 4 > 0)',
            reason: 'Subtracting $(2n^2 + n)^2$ leaves $3n^2 + 4n + 4$, which is positive for every $n \\ge 2$.',
          },
          {
            math: '(2n^2 + n + 2)^2 = 4n^4 + 4n^3 + 9n^2 + 4n + 4 > 4M(n) \\qquad (\\text{gap } 5n^2 > 0)',
            reason: 'The square $(2n^2 + n + 2)^2$ sits above $4M(n)$ by $5n^2 > 0$ for every $n \\ge 2$.',
          },
          {
            math: '(2n^2 + n)^2 < 4M(n) < (2n^2 + n + 2)^2 \\implies 4M(n) = (2n^2 + n + 1)^2',
            reason: 'Between $A^2$ and $(A + 2)^2$, the sole integer square is $(A + 1)^2$.',
            highlight: true,
          },
        ],
        math: [
          '(2n^2 + n)^2 = 4n^4 + 4n^3 + n^2 < 4 M(n)',
          '(2n^2 + n + 2)^2 = 4n^4 + 4n^3 + 9n^2 + 4n + 4 > 4 M(n)',
        ],
        note: 'For all $n \\ge 2$, the value $4M(n)$ is trapped strictly between $(2n^2 + n)^2$ and $(2n^2 + n + 2)^2$. That leaves $(2n^2 + n + 1)^2$ as its single possible value.',
        isKeyManipulation: true,
        tag: 'r5-sand',
        chips: [{ text: '$(2n^2+n)^2 < 4M(n) < (2n^2+n+2)^2$', tone: 'blue', tag: 'r5-sand' }],
      },
      {
        label: '3. Solve 4M(n) = (2n² + n + 1)²',
        whyMove: 'Set $4M(n)$ equal to that forced middle square so the quartic and cubic terms cancel into a quadratic.',
        lines: [
          {
            math: '4n^4 + 4n^3 + 4n^2 + 4n + 4 = (2n^2 + n + 1)^2 = 4n^4 + 4n^3 + 5n^2 + 2n + 1',
            reason: 'Expand $(2n^2 + n + 1)^2$ and cancel $4n^4 + 4n^3$ from both sides.',
          },
          {
            math: 'n^2 - 2n - 3 = (n - 3)(n + 1) = 0 \\implies n = 3 \\quad (\\text{since } n \\ge 2)',
            reason: 'Since the base satisfies $n \\ge 2$ (Definition 3.10), reject $n = -1$ and keep $n = 3$.',
          },
          {
            math: 'R_5^{(3)} = 3^4 + 3^3 + 3^2 + 3 + 1 = 81 + 27 + 9 + 3 + 1 = 121 = 11^2',
            reason: 'Check $n = 3$ directly: $R_5^{(3)} = 121$ is indeed $11^2$.',
            highlight: true,
          },
        ],
        math: [
          '4n^4 + 4n^3 + 4n^2 + 4n + 4 = (2n^2 + n + 1)^2 = 4n^4 + 4n^3 + 5n^2 + 2n + 1',
          'n^2 - 2n - 3 = (n - 3)(n + 1) = 0 \\implies n = 3 \\quad (n \\ge 2)',
          'R_5^{(3)} = 81 + 27 + 9 + 3 + 1 = 121 = 11^2',
        ],
        note: 'Canceling the top terms leaves $n^2 - 2n - 3 = (n - 3)(n + 1) = 0$. Because $n \\ge 2$, the unique base is $n = 3$, giving $R_5^{(3)} = 121 = 11^2$.',
        tag: 'r5-ans',
        chips: [{ text: '$n = 3,\\; R_5^{(3)} = 11^2$', tone: 'green', tag: 'r5-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Direct Square Bounding by Parity of n',
        summary: 'Split on the parity of $n \\ge 2$ to trap $M(n)$ directly between consecutive integer squares, with no factor of $4$.',
        steps: [
          {
            label: '1. Even case n = 2m',
            whyMove:
              'When $n = 2m$ is even, $n/2 = m$ is already an integer, so we can bracket $M(n)$ without scaling.',
            lines: [
              {
                math: '(n^2 + m)^2 = n^4 + n^3 + \\tfrac{1}{4} n^2 < M(n) \\qquad (M(n) - (n^2 + m)^2 = \\tfrac{3}{4}n^2 + n + 1 > 0)',
                reason: 'Substitute $m = n/2$; the gap $M(n) - (n^2 + m)^2 = \\frac{3}{4}n^2 + n + 1$ is positive.',
              },
              {
                math: '(n^2 + m + 1)^2 = n^4 + n^3 + \\tfrac{9}{4} n^2 + n + 1 > M(n) \\qquad (\\text{gap } \\tfrac{5}{4}n^2 > 0)',
                reason: 'The upper square $(n^2 + m + 1)^2$ exceeds $M(n)$ by $\\frac{5}{4}n^2 > 0$, leaving no square in between.',
                highlight: true,
              },
            ],
            math: [
              '(n^2 + m)^2 = n^4 + n^3 + \\tfrac{1}{4} n^2 < M(n) < n^4 + n^3 + \\tfrac{9}{4} n^2 + n + 1 = (n^2 + m + 1)^2',
            ],
            note: 'For any even $n = 2m \\ge 2$, $M(n)$ falls strictly between the consecutive integer squares $(n^2 + m)^2$ and $(n^2 + m + 1)^2$, so no even base works.',
            isKeyManipulation: true,
            tag: 'r5-alt-even',
            chips: [{ text: 'Even $n$: strictly trapped', tone: 'blue', tag: 'r5-alt-even' }],
          },
          {
            label: '2. Odd case n = 2m + 1',
            whyMove:
              'When $n = 2m + 1$ is odd, use $m = (n - 1)/2$ to check $(n^2 + m)^2$ below and $(n^2 + m + 1)^2$ above.',
            lines: [
              {
                math: '(n^2 + m)^2 = \\left(n^2 + \\frac{n - 1}{2}\\right)^2 = n^4 + n^3 - \\tfrac{3}{4} n^2 - \\tfrac{1}{2} n + \\tfrac{1}{4} < M(n)',
                reason: 'Here $M(n) - (n^2 + m)^2 = \\frac{7}{4}n^2 + \\frac{3}{2}n + \\frac{3}{4} > 0$.',
              },
              {
                math: '(n^2 + m + 1)^2 - M(n) = \\left(n^2 + \\frac{n + 1}{2}\\right)^2 - M(n) = \\frac{(n - 3)(n + 1)}{4} \\ge 0',
                reason: 'For odd $n \\ge 3$, this difference is nonnegative, so $M(n)$ can be a square only when it equals $0$.',
                highlight: true,
              },
              {
                math: '(n - 3)(n + 1) = 0,\\; n \\ge 3 \\implies n = 3 \\quad (R_5^{(3)} = 121 = 11^2)',
                reason: 'Among odd bases $n \\ge 3$, only $n = 3$ makes $(n - 3)(n + 1) = 0$.',
              },
            ],
            math: [
              '(n^2 + m)^2 = n^4 + n^3 - \\tfrac{3}{4} n^2 - \\tfrac{1}{2} n + \\tfrac{1}{4} < M(n)',
              '(n^2 + m + 1)^2 - M(n) = \\frac{(n - 3)(n + 1)}{4} \\ge 0',
            ],
            note: 'For odd $n = 2m + 1 \\ge 3$, $M(n)$ sits in $((n^2 + m)^2, (n^2 + m + 1)^2]$. Equality holds only at the upper endpoint when $n = 3$.',
            isKeyManipulation: true,
            tag: 'r5-alt-odd',
            chips: [{ text: 'Odd $n$: equality at $n = 3$', tone: 'gold', tag: 'r5-alt-odd' }],
          },
        ],
      },
    ],
    takeaway:
      'For a quartic square equation $P(n) = y^2$ with an odd cubic term, scaling by $4$ lets you trap $4P(n)$ between integer squares without parity splits (see Theorem 11.4).',
    pitfall:
      'When $n$ is odd, $n^2 + n/2$ is not an integer, so scale by $4$ or split parity before bounding between squares. Also check $n \\ge 2$ to reject $n = -1$.',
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
      'Negative signs are forbidden in factorial base. Group adjacent pairs like $(48! - 32!)$ and express each difference as a sum of terms $k \\cdot k!$.',
    keyIdea:
      'Group the terms after $16!$ into positive differences $(n + 16)! - n!$. Telescoping each block produces legal factorial-base digits on disjoint ranges.',
    steps: [
      {
        label: '1. Telescoping differences of factorials into valid digits',
        whyMove:
          'Pair each $-n!$ with the larger $+(n + 16)!$ beside it and telescope so every digit sits in $[0, k]$.',
        lines: [
          {
            math: '(k + 1)! - k! = (k + 1 - 1) \\cdot k! = k \\cdot k!',
            reason: 'Factor out $k!$; the resulting coefficient $k$ already obeys the digit bound $0 \\le f_k \\le k$.',
          },
          {
            math: '(n + 16)! - n! = \\sum_{k=n}^{n+15} \\bigl((k + 1)! - k!\\bigr) = \\sum_{k=n}^{n+15} k \\cdot k!',
            reason: 'Summing from $k = n$ to $n + 15$ collapses all middle factorials and leaves $(n + 16)! - n!$.',
            highlight: true,
          },
        ],
        math: [
          '(n + 16)! - n! = \\sum_{k=n}^{n+15} \\bigl((k + 1)! - k!\\bigr) = \\sum_{k=n}^{n+15} k \\cdot k!',
        ],
        note: 'The identity $(k + 1)! - k! = k \\cdot k!$ turns each pair $(n + 16)! - n!$ into $16$ legal factorial-base digits, with $f_k = k$ across $[n, n + 15]$.',
        isKeyManipulation: true,
        tag: 'afb-tele',
        chips: [{ text: '$(k+1)! - k! = k \\cdot k!$', tone: 'gold', tag: 'afb-tele' }],
      },
      {
        label: '2. Decompose N into 63 disjoint index blocks',
        whyMove:
          'Check that the index blocks never overlap, so no carries occur and Theorem 3.13 reads off every digit.',
        lines: [
          {
            math: '1984 = 32 \\cdot 62, \\quad 2000 = 32 \\cdot 62 + 16 \\implies N = 16! + \\sum_{m=1}^{62} \\bigl((32m + 16)! - (32m)!\\bigr)',
            reason: 'Keep $16!$ separate and pair the remaining $124$ terms into $62$ positive differences.',
          },
          {
            math: 'N = 1 \\cdot 16! + \\sum_{m=1}^{62} \\sum_{k=32m}^{32m+15} k \\cdot k!',
            reason: 'Expand each difference with Step 1; the largest active index is $j = 32(62) + 15 = 1999$.',
          },
          {
            math: '\\{16\\},\\; [32, 47],\\; [64, 79],\\; \\dots,\\; [1984, 1999] \\text{ pairwise disjoint} \\xrightarrow{\\text{Thm 3.13}} f_i \\text{ read off directly}',
            reason: 'Disjoint intervals mean no two terms share a weight $i!$, so uniqueness (Theorem 3.13) fixes every $f_i$.',
            highlight: true,
          },
        ],
        math: [
          'N = 16! + \\sum_{m=1}^{62} \\bigl((32m + 16)! - (32m)!\\bigr) = 1 \\cdot 16! + \\sum_{m=1}^{62} \\sum_{k=32m}^{32m+15} k \\cdot k!',
        ],
        note: 'The $63$ index sets $\\{16\\}$ and $[32m, 32m + 15]$ ($1 \\le m \\le 62$) are pairwise disjoint, ending at $j = 1999$.\n\nBy Theorem 3.13, these coefficients are the exact digits: $f_{16} = 1$, $f_k = k$ inside each block, and $0$ everywhere else.',
        tag: 'afb-blocks',
        chips: [{ text: '$62$ blocks $[32m, 32m+15]$ + $\\{16\\}$', tone: 'blue', tag: 'afb-blocks' }],
      },
      {
        label: '3. Evaluate the alternating sum pair by pair',
        whyMove: 'Split each $16$-term block into $8$ consecutive even-odd pairs so every pair simplifies to $+1$.',
        lines: [
          {
            math: 'i = 16:\\quad (-1)^{16 - 1} f_{16} = -1',
            reason: 'Because $16$ is even, its sign $(-1)^{16-1}$ in the alternating sum is $-1$.',
          },
          {
            math: '(-1)^{2t - 1}(2t) + (-1)^{2t}(2t + 1) = -2t + (2t + 1) = +1',
            reason: 'Each block $[32m, 32m + 15]$ begins at an even index and splits into $8$ pairs, each contributing $+1$.',
          },
          {
            math: '\\sum_{i=1}^{1999} (-1)^{i-1} f_i = 62 \\cdot 8 - 1 = 496 - 1 = 495',
            reason: 'Sum the $62$ blocks of $+8$ and include the $-1$ from $i = 16$.',
            highlight: true,
          },
        ],
        math: [
          'i = 16:\\; (-1)^{15} f_{16} = -1',
          '(-1)^{2t - 1}(2t) + (-1)^{2t}(2t + 1) = -2t + (2t + 1) = +1',
          '\\sum_{i=1}^{1999} (-1)^{i-1} f_i = 62 \\cdot 8 - 1 = 496 - 1 = 495',
        ],
        note: 'Inside each block, consecutive pairs $(2t, 2t + 1)$ contribute $-2t + (2t + 1) = +1$, giving $+8$ per block. Across $62$ blocks, subtracting $1$ for $f_{16}$ yields $495$.',
        tag: 'afb-sum',
        chips: [{ text: '$62 \\cdot 8 - 1 = 495$', tone: 'green', tag: 'afb-sum' }],
      },
    ],
    takeaway:
      'Every factorial difference $B! - A!$ expands into maximal digits $\\sum_{k=A}^{B-1} k \\cdot k!$. When blocks do not overlap, Theorem 3.13 fixes every digit.',
    pitfall:
      'Check the sign of $f_{16}$ carefully: index $16$ is even, so $(-1)^{16-1} f_{16} = -1$, not $+1$. Also never read negative terms like $-32!$ directly as digits.',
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
      '(a) (Russia 1999) In the decimal expansion of $n \\in \\mathbb{Z}_{>0}$, each digit (except the leftmost) is strictly greater than the digit immediately to its left. Find $S(9n)$. (b) (IMO 1976) Let $A = S(4444^{4444})$ and $B = S(A)$. Find $S(B)$.',
    hint:
      'For (a), rewrite $9n$ as $10n - n$ and see which columns borrow. For (b), bound the digit count of $4444^{4444}$ until $S(B)$ falls in a tiny interval, then check modulo $9$.',
    keyIdea:
      'In (a), $9n = 10n - n$ lets strictly increasing digits stop all borrows after the units column. In (b), three bounds trap $S(B)$ inside $[1, 12]$, where mod $9$ fixes it.',
    steps: [
      {
        label: '1. Part (a): Columnwise subtraction 9n = 10n − n',
        whyMove:
          'Write $9n$ as $10n - n$ so each digit sits directly above its smaller left neighbor, keeping borrows under control.',
        lines: [
          {
            math: 'n = \\overline{a_k a_{k-1} \\dots a_1 a_0}, \\qquad 1 \\le a_k < a_{k-1} < \\dots < a_1 < a_0 \\le 9',
            reason: 'Index the digits from right to left so each digit is larger than the one to its left.',
          },
          {
            math: 'k = 0:\\; 9a_0 = 10(a_0 - 1) + (10 - a_0) \\implies S(9a_0) = (a_0 - 1) + (10 - a_0) = 9',
            reason: 'Handle the one-digit case $k = 0$ on its own before moving to $k \\ge 1$.',
          },
          {
            math: 'k \\ge 1:\\; 10^0:\\; 10 - a_0,\\quad 10^1:\\; a_0 - a_1 - 1,\\quad 10^{i+1}:\\; a_i - a_{i+1} \\; (1 \\le i < k),\\quad 10^{k+1}:\\; a_k',
            reason: 'Because $a_0 - 1 \\ge a_1$ and $a_i > a_{i+1}$ for $i \\ge 1$, no column past the units place needs to borrow.',
            highlight: true,
          },
        ],
        math: [
          'n = \\overline{a_k a_{k-1} \\dots a_1 a_0}, \\qquad 1 \\le a_k < a_{k-1} < \\dots < a_1 < a_0 \\le 9',
          '\\text{Units } (10^0):\\; 10 - a_0, \\quad \\text{Tens } (10^1):\\; a_0 - a_1 - 1, \\quad 10^{i+1} \\; (1 \\le i \\le k-1):\\; a_i - a_{i+1}, \\quad 10^{k+1}:\\; a_k',
        ],
        note: 'For one digit ($k = 0$), $9a_0$ has digits $a_0 - 1$ and $10 - a_0$, summing to $9$. For $k \\ge 1$, only the units column borrows $1$; strictly increasing digits stop the borrow right at the tens place.',
        isKeyManipulation: true,
        tag: 'ds-rus',
        chips: [{ text: 'Borrow only in units column', tone: 'gold', tag: 'ds-rus' }],
      },
      {
        label: '2. Part (a): Telescoping the digit sum of 9n',
        lines: [
          {
            math: 'S(9n) = a_k + \\sum_{i=1}^{k-1} (a_i - a_{i+1}) + (a_0 - a_1 - 1) + (10 - a_0)',
            reason: 'Add all $k + 2$ digits of $9n$ from Step 1 (the middle sum is empty when $k = 1$).',
          },
          {
            math: '= a_k + (a_1 - a_k) + (a_0 - a_1 - 1) + (10 - a_0) = 9',
            reason: 'Each $a_i$ appears once with $+1$ and once with $-1$, leaving $10 - 1 = 9$.',
            highlight: true,
          },
        ],
        math: [
          'S(9n) = a_k + \\sum_{i=1}^{k-1} (a_i - a_{i+1}) + (a_0 - a_1 - 1) + (10 - a_0) = 9',
        ],
        note: 'Summing all $k + 2$ digits telescopes completely: every $a_i$ cancels out, so $S(9n) = 9$ for every valid $n$.',
        tag: 'ds-rus9',
        chips: [{ text: '$S(9n) = 9$', tone: 'green', tag: 'ds-rus9' }],
      },
      {
        label: '3. Part (b): Bounding S(B) into [1, 12]',
        whyMove:
          'Bound the length of $4444^{4444}$ using a power of $10$, then apply the max digit-sum bound three times.',
        lines: [
          {
            math: '4444^{4444} < (10^4)^{4444} = 10^{17776} \\implies \\text{at most } 17776 \\text{ digits} \\implies A = S(4444^{4444}) \\le 9 \\cdot 17776 = 159{,}984',
            reason: 'By Theorem 3.3(a), any positive integer below $10^{17776}$ has at most $17776$ digits, each at most $9$.',
          },
          {
            math: '1 \\le A \\le 159{,}984 \\implies B = S(A) \\le \\max\\bigl(S(99{,}999),\\, S(158{,}999)\\bigr) = \\max(45, 41) = 45',
            reason: 'Five-digit numbers peak at $S(99{,}999) = 45$, while six-digit numbers up to $159{,}984$ peak at $S(158{,}999) = 41$.',
          },
          {
            math: '1 \\le B \\le 45 \\implies 1 \\le S(B) \\le S(39) = 3 + 9 = 12',
            reason: 'Numbers from $40$ to $45$ have digit sum at most $9$, so $39$ achieves the maximum $12$ on $[1, 45]$.',
            highlight: true,
          },
        ],
        math: [
          '4444^{4444} < (10^4)^{4444} = 10^{17776} \\implies A = S(4444^{4444}) \\le 9 \\cdot 17776 = 159{,}984',
          'B = S(A) \\le S(99{,}999) = 45, \\qquad 1 \\le S(B) \\le S(39) = 3 + 9 = 12',
        ],
        note: 'Comparing $4444^{4444}$ with $10^{17776}$ caps $A$ at $159{,}984$. Maximizing digit sums twice more narrows the range to $B \\le 45$ and then $1 \\le S(B) \\le 12$.',
        tag: 'ds-imo-bnd',
        chips: [{ text: '$1 \\le S(B) \\le 12$', tone: 'blue', tag: 'ds-imo-bnd' }],
      },
      {
        label: '4. Part (b): Determining S(B) modulo 9',
        whyMove:
          'Since $S$ preserves residues modulo $9$, reduce $4444^{4444} \\pmod 9$ and match it against $[1, 12]$.',
        lines: [
          {
            math: 'S(B) \\equiv B \\equiv A \\equiv 4444^{4444} \\pmod{9}',
            reason: 'Apply the mod-$9$ digit-sum rule (Theorem 3.8(a)) three times in a row.',
          },
          {
            math: '4444 \\equiv 4+4+4+4 = 16 \\equiv -2 \\pmod{9}, \\qquad (-2)^3 = -8 \\equiv 1 \\pmod{9}',
            reason: 'Reduce the base to $-2 \\pmod 9$ and notice that $(-2)^3 = -8 \\equiv 1 \\pmod 9$.',
          },
          {
            math: '4444 = 3 \\cdot 1481 + 1 \\implies 4444^{4444} \\equiv ((-2)^3)^{1481} \\cdot (-2) \\equiv -2 \\equiv 7 \\pmod{9}',
            reason: 'Divide the exponent $4444$ by $3$ to collapse the power to $(-2)^1$.',
          },
          {
            math: 'S(B) \\equiv 7 \\pmod{9} \\text{ and } 1 \\le S(B) \\le 12 \\implies S(B) = 7',
            reason: 'The next integer congruent to $7 \\pmod 9$ is $16 > 12$, so $7$ is the sole value in $[1, 12]$.',
            highlight: true,
          },
        ],
        math: [
          'S(B) \\equiv B \\equiv A \\equiv 4444^{4444} \\pmod{9}',
          '4444 \\equiv 16 \\equiv -2 \\pmod{9}, \\quad (-2)^3 = -8 \\equiv 1 \\pmod{9}, \\quad 4444 = 3 \\cdot 1481 + 1',
          '4444^{4444} \\equiv (-2)^{3 \\cdot 1481 + 1} \\equiv 1^{1481} \\cdot (-2) \\equiv 7 \\pmod{9} \\implies S(B) = 7',
        ],
        note: 'Three applications of Theorem 3.8(a) give $S(B) \\equiv (-2)^{4444} \\equiv -2 \\equiv 7 \\pmod 9$. Inside $[1, 12]$, the only integer in that class is $S(B) = 7$.',
        isKeyManipulation: true,
        tag: 'ds-imo-mod9',
        chips: [{ text: '$S(B) = 7$', tone: 'violet', tag: 'ds-imo-mod9' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt (Part a): Carry Conservation Theorem (Thm 3.9) in Three Lines",
        summary: "Apply Theorem 3.9 to $n + 9n = 10n$ to get $S(9n) = 9c$, then observe that $10n - n$ performs just one borrow.",
        steps: [
          {
            label: "1. Relate S(9n) directly to the carry count c of n + 9n = 10n",
            whyMove:
              "Apply Theorem 3.9(b) to $n + 9n = 10n$ so $S(n)$ cancels and $S(9n)$ equals $9$ times the carry count $c$.",
            lines: [
              {
                math: "S(n) + S(9n) - 9c = S(n + 9n) = S(10n) = S(n)",
                reason: "Theorem 3.9(b) links the digit sums via the carry count $c$, and appending a zero leaves $S(n)$ unchanged."
              },
              {
                math: "S(9n) = 9c",
                reason: "Subtract $S(n)$ from both sides; carries in $n + 9n = 10n$ match borrows in $10n - n = 9n$.",
                highlight: true
              }
            ],
            math: [
              "S(n) + S(9n) - 9c = S(n + 9n) = S(10n) = S(n) \\implies S(9n) = 9c"
            ],
            note: "This carry identity holds for every positive integer $n$: $S(9n)$ is always $9$ times the number of borrows in $10n - n$.",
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
            lines: [
              {
                math: "n = \\overline{a_k \\dots a_1 a_0} \\; (1 \\le a_k < \\dots < a_0 \\le 9) \\implies 0 - a_0 \\text{ borrows } 1",
                reason: "Since $a_0 \\ge 1$, subtracting $a_0$ from $0$ in column $0$ forces a borrow of $1$."
              },
              {
                math: "\\text{Column } 1:\\; (a_0 - 1) - a_1 \\ge 0; \\qquad \\text{Column } i \\ge 2:\\; a_{i-1} - a_i \\ge 1 > 0",
                reason: "Strict increase gives $a_0 - 1 \\ge a_1$ (with $a_1 = 0$ if $k = 0$) and $a_{i-1} > a_i$ higher up, stopping all further borrows.",
                highlight: true
              }
            ],
            math: [
              "a_k < a_{k-1} < \\cdots < a_1 < a_0 \\implies 0 - a_0 \\text{ borrows } 1",
              "\\text{Column } 1:\\; (a_0 - 1) - a_1 \\ge 0; \\qquad \\text{Column } i \\ge 2:\\; a_{i-1} - a_i \\ge 1 > 0"
            ],
            note: "Column $0$ borrows once, and strictly increasing digits halt that borrow right at column $1$. Every higher column subtracts cleanly, giving $c = 1$.",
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
            lines: [
              {
                math: "c = 1 \\implies S(9n) = 9 \\cdot 1 = 9",
                reason: "Plug $c = 1$ into $S(9n) = 9c$ from Step 1.",
                highlight: true
              }
            ],
            math: [
              "c = 1 \\implies S(9n) = 9 \\cdot 1 = 9"
            ],
            note: "Using Theorem 3.9 avoids writing out the digits of $9n$ altogether and explains why $S(9n)$ always counts borrows in $10n - n$.",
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
      'To evaluate iterated digit sums of huge powers, use $N < 10^D \\implies S(N) \\le 9D$ to shrink the range below $18$, then finish modulo $9$.',
    pitfall:
      'Be careful not to treat $S(x)$ as increasing: $S(159{,}984) = 36$, yet the smaller integer $99{,}999$ has $S(99{,}999) = 45$. Maximize $S$ over the entire range.',
    relations: [
      { kind: 'requires', target: '3/thm-3.3' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'we-3.20',
    chapter: 3,
    badge: 'WE 3.20',
    title: 'n-Digit Multiples of 5ⁿ Using Only Odd Digits',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu Example 1.53 / USAMO 2003',
    priority: 'essential',
    page: 115,
    statement:
      'Prove that for every positive integer $n$, there exists an $n$-digit positive integer divisible by $5^n$ whose decimal digits are all odd.',
    hint:
      'Induct on $n$ by prepending an odd digit $d$ to an $n$-digit multiple $5^n M$. Factor out $5^n$ from $d \\cdot 10^n + 5^n M$ and check residues mod $5$.',
    keyIdea:
      'Adding a digit on the left preserves divisibility by $5^n$. Since the five odd digits cover all residues mod $5$, induction can always lift $5^n$ to $5^{n+1}$.',
    steps: [
      {
        label: '1. Base case and left-prefix induction setup',
        whyMove:
          'Prepending $d$ on the left adds $d \\cdot 10^n$, which keeps the factor $5^n$ intact while shifting the quotient mod $5$.',
        lines: [
          {
            math: 'N_1 = 5 \\qquad (1\\text{-digit, odd, } 5^1 \\mid 5)',
            reason: 'For $n = 1$, the single odd digit $5$ satisfies $5^1 \\mid 5$.',
          },
          {
            math: 'N_d = d \\cdot 10^n + N = d \\cdot 5^n 2^n + 5^n M = 5^n(2^n d + M)',
            reason: 'Let $N = \\overline{a_{n-1}\\dots a_0} = 5^n M$ be an $n$-digit odd-digit multiple; placing $d \\in \\{1, 3, 5, 7, 9\\}$ in front gives an $(n + 1)$-digit integer divisible by $5^n$.',
            highlight: true,
          },
        ],
        math: [
          'N_1 = 5 \\quad (\\text{1-digit, odd, } 5^1 \\mid 5)',
          'N = \\overline{a_{n-1}\\dots a_0} = 5^n M:\\quad N_d = d \\cdot 10^n + N = 5^n(2^n d + M)',
        ],
        note: 'The base case $N_1 = 5$ works right away. For the inductive step, prepending any odd digit $d$ keeps every digit odd and reduces our goal to making $5$ divide $2^n d + M$.',
        tag: 'odd5-setup',
        chips: [{ text: '$N_d = 5^n(2^n d + M)$', tone: 'blue', tag: 'odd5-setup' }],
      },
      {
        label: '2. Complete residue system modulo 5',
        whyMove:
          'Show that as $d$ ranges over the five odd digits, $2^n d + M$ hits all five residues modulo $5$.',
        lines: [
          {
            math: '\\{r \\bmod 5 : r \\in \\{1, 3, 5, 7, 9\\}\\} = \\{0, 1, 2, 3, 4\\}, \\qquad \\gcd(2^n, 5) = 1',
            reason: 'The five odd digits leave remainders $1, 3, 0, 2, 4$ modulo $5$, and $2^n$ shares no factor with $5$.',
          },
          {
            math: '(2^n d_1 + M) \\equiv (2^n d_2 + M) \\pmod{5} \\implies 5 \\mid 2^n(d_1 - d_2) \\xrightarrow{\\text{Thm 1.8(d)}} 5 \\mid (d_1 - d_2) \\implies d_1 = d_2',
            reason: 'By Euclid\'s Lemma (Theorem 1.8(d)), equal residues modulo $5$ force $5 \\mid (d_1 - d_2)$, so $d_1 = d_2$.',
            highlight: true,
          },
        ],
        math: [
          '\\{r \\bmod 5 : r \\in \\{1, 3, 5, 7, 9\\}\\} = \\{0, 1, 2, 3, 4\\}, \\qquad \\gcd(2^n, 5) = 1',
          '5 \\mid 2^n(d_1 - d_2) \\implies 5 \\mid (d_1 - d_2) \\implies d_1 = d_2',
        ],
        note: 'Since five distinct odd digits produce five distinct residues $2^n d + M \\pmod 5$, they cover every residue class modulo $5$, including $0$.',
        isKeyManipulation: true,
        tag: 'odd5-crs',
        chips: [{ text: '$\\{1,3,5,7,9\\}$ covers mod $5$', tone: 'gold', tag: 'odd5-crs' }],
      },
      {
        label: '3. Closing the induction and small terms',
        whyMove: 'Pick the unique odd digit $d$ hitting $0 \\pmod 5$ to step from $5^n$ up to $5^{n+1}$.',
        lines: [
          {
            math: '\\exists!\\, d \\in \\{1, 3, 5, 7, 9\\} : 5 \\mid (2^n d + M) \\implies 5^{n+1} \\mid 5^n(2^n d + M) = N_d',
            reason: 'Choosing this $d$ gives $5^{n+1} \\mid N_d$, completing the induction (Lemma 1.16).',
            highlight: true,
          },
          {
            math: 'N_1 = 5 \\to N_2 = 75 = 3 \\cdot 5^2 \\to N_3 = 375 = 3 \\cdot 5^3 \\to N_4 = 9375 = 15 \\cdot 5^4',
            reason: 'Tracing the rule from $N_1 = 5$ yields the first four terms $5, 75, 375, 9375$.',
          },
        ],
        math: [
          '\\exists!\\, d \\in \\{1, 3, 5, 7, 9\\} : 5 \\mid (2^n d + M) \\implies 5^{n+1} \\mid N_d',
          'N_1 = 5 \\to N_2 = 75 = 3 \\cdot 5^2 \\to N_3 = 375 = 3 \\cdot 5^3 \\to N_4 = 9375 = 15 \\cdot 5^4',
        ],
        note: 'Exactly one odd prefix digit works at each stage, so induction builds a unique nested tower $5, 75, 375, 9375, \\dots$ of odd-digit multiples of $5^n$.',
        tag: 'odd5-trace',
        chips: [{ text: '$5 \\to 75 \\to 375 \\to 9375$', tone: 'green', tag: 'odd5-trace' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Non-Constructive Bijection & Uniqueness via Pigeonhole on {1, 3, 5, 7, 9}ⁿ",
        summary: "Show that all $5^n$ odd-digit $n$-digit numbers fall into distinct classes mod $5^n$, proving existence and uniqueness together.",
        steps: [
          {
            label: "1. Count the domain {1, 3, 5, 7, 9}ⁿ and target ℤ/5ⁿℤ",
            whyMove:
              "Both the set of odd-digit strings and $\\mathbb{Z}/5^n\\mathbb{Z}$ have size $5^n$, so injectivity will force bijectivity.",
            lines: [
              {
                math: "\\mathcal{S}_n := \\left\\{\\sum_{i=0}^{n-1} d_i 10^i : d_i \\in \\{1, 3, 5, 7, 9\\}\\right\\}",
                reason: "Because $0$ is excluded, every string in $\\mathcal{S}_n$ is a genuine $n$-digit positive integer."
              },
              {
                math: "|\\mathcal{S}_n| = 5^n = |\\mathbb{Z}/5^n\\mathbb{Z}|",
                reason: "Equal finite sizes mean an injective map $N \\mapsto N \\bmod 5^n$ must also be surjective.",
                highlight: true
              }
            ],
            math: [
              "\\mathcal{S}_n := \\left\\{\\sum_{i=0}^{n-1} d_i 10^i : d_i \\in \\{1, 3, 5, 7, 9\\}\\right\\}, \\qquad |\\mathcal{S}_n| = 5^n = |\\mathbb{Z}/5^n\\mathbb{Z}|"
            ],
            note: "With $5$ odd choices in each of $n$ positions, $|\\mathcal{S}_n| = 5^n$ matches the number of residue classes modulo $5^n$.",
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
            whyMove:
              "Compare two distinct strings at their rightmost differing digit $j$ so $5^j$ cancels out cleanly.",
            lines: [
              {
                math: "A, B \\in \\mathcal{S}_n,\\; A \\neq B,\\; A \\equiv B \\pmod{5^n} \\implies \\text{least } j \\in \\{0, \\dots, n - 1\\} \\text{ with } a_j \\neq b_j",
                reason: "Two distinct strings must differ in at least one position; let $j$ be the smallest such index."
              },
              {
                math: "A - B = 10^j (a_j - b_j) + 10^{j+1} Q, \\qquad 5^{j+1} \\mid 5^n \\mid (A - B)",
                reason: "Matching digits below $j$ cancel, and $j + 1 \\le n$ gives $5^{j+1} \\mid 5^n \\mid (A - B)$."
              },
              {
                math: "5^{j+1} \\mid 5^j \\bigl(2^j(a_j - b_j) + 5 \\cdot 2^{j+1} Q\\bigr) \\implies 5 \\mid 2^j(a_j - b_j) \\xrightarrow{\\text{Thm 1.8(d)}} 5 \\mid (a_j - b_j)",
                reason: "Divide by $5^j$, drop the multiple of $5$, and cancel $\\gcd(2^j, 5) = 1$ via Theorem 1.8(d).",
                highlight: true
              }
            ],
            math: [
              "A \\equiv B \\pmod{5^n},\\; A \\neq B \\implies \\text{least } j < n \\text{ with } a_j \\neq b_j",
              "5^{j+1} \\mid (A - B) \\implies 5 \\mid 2^j (a_j - b_j) \\implies 5 \\mid (a_j - b_j)"
            ],
            note: "Assuming $A \\equiv B \\pmod{5^n}$ for distinct $A, B \\in \\mathcal{S}_n$ forces $5$ to divide the difference $a_j - b_j$ at their lowest differing column.",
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
            lines: [
              {
                math: "a_j, b_j \\in \\{1, 3, 5, 7, 9\\} \\text{ distinct} \\implies |a_j - b_j| \\in \\{2, 4, 6, 8\\} \\implies 5 \\nmid (a_j - b_j)",
                reason: "Distinct odd digits differ by $2, 4, 6,$ or $8$, none divisible by $5$, contradicting Step 2."
              },
              {
                math: "\\mathcal{S}_n \\xrightarrow{\\sim} \\mathbb{Z}/5^n\\mathbb{Z} \\implies \\exists!\\, N \\in \\mathcal{S}_n \\text{ with } N \\equiv 0 \\pmod{5^n}",
                reason: "Injectivity between equal-size finite sets makes reduction modulo $5^n$ a bijection, hitting $0$ once.",
                highlight: true
              }
            ],
            math: [
              "a_j, b_j \\in \\{1, 3, 5, 7, 9\\} \\text{ distinct} \\implies 5 \\nmid (a_j - b_j) \\implies \\mathcal{S}_n \\xrightarrow{\\sim} \\mathbb{Z}/5^n\\mathbb{Z}"
            ],
            note: "No two strings in $\\mathcal{S}_n$ can share a remainder modulo $5^n$. By the Pigeonhole Principle, exactly one of them is divisible by $5^n$.",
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
      'Left-prefix induction $d \\cdot 10^n + p^n M$ builds $n$-digit multiples of $p^n$ ($p = 2$ or $5$) whenever the allowed digits cover all classes mod $p$ (see Problem L2.17).',
    pitfall:
      'Appending a digit on the right ($10N + d$) ruins divisibility by $5^n$. Always prepend on the left ($d \\cdot 10^n + N$), because $5^n$ already divides $10^n$.',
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
      'Rewrite the condition in base $3$: which digits can appear in a sum of distinct powers of $3$? Match those digit strings with binary expansions.',
    keyIdea:
      'A sum of distinct powers of $3$ uses only base-$3$ digits $0$ and $1$. Reading binary numbers in base $3$ therefore lists the sequence in increasing order.',
    steps: [
      {
        label: '1. Describing S via base-3 digits in {0, 1}',
        whyMove:
          'Translate "sum of distinct powers of $3$" into base-$3$ digits in $\\{0, 1\\}$, which matches the binary alphabet.',
        lines: [
          {
            math: 'S = \\left\\{\\sum_{i \\ge 0} \\varepsilon_i 3^i > 0 : \\varepsilon_i \\in \\{0, 1\\}\\right\\}',
            reason: 'Picking a nonempty set of distinct powers of $3$ is the same as setting each base-$3$ digit to $0$ or $1$.',
          },
          {
            math: '\\Phi\\!\\left(\\sum_{i \\ge 0} \\varepsilon_i 2^i\\right) := \\sum_{i \\ge 0} \\varepsilon_i 3^i \\qquad (\\Phi : \\mathbb{Z}_{>0} \\xrightarrow{\\sim} S)',
            reason: 'By uniqueness of base-$2$ and base-$3$ expansions (Theorem 3.1), $\\Phi$ is a bijection onto $S$.',
            highlight: true,
          },
        ],
        math: [
          'S = \\left\\{\\sum_{i \\ge 0} \\varepsilon_i 3^i > 0 : \\varepsilon_i \\in \\{0, 1\\}\\right\\}, \\qquad \\Phi\\!\\left(\\sum_{i \\ge 0} \\varepsilon_i 2^i\\right) := \\sum_{i \\ge 0} \\varepsilon_i 3^i',
        ],
        note: 'The map $\\Phi$ keeps the same string of $0$s and $1$s while changing the base from $2$ to $3$. Uniqueness in both bases makes it a bijection from $\\mathbb{Z}_{>0}$ onto $S$.',
        tag: 'b23-bij',
        chips: [{ text: '$\\Phi: (\\dots\\varepsilon_1\\varepsilon_0)_2 \\mapsto (\\dots\\varepsilon_1\\varepsilon_0)_3$', tone: 'blue', tag: 'b23-bij' }],
      },
      {
        label: '2. Verifying that Φ is strictly increasing',
        whyMove:
          'Check that $\\Phi$ preserves order by comparing two binary strings at their leftmost differing bit $i_0$.',
        lines: [
          {
            math: '1 \\le j < k \\implies \\text{highest differing bit } i_0 \\text{ has } \\varepsilon_{i_0}(j) = 0,\\; \\varepsilon_{i_0}(k) = 1',
            reason: 'Because $2^{i_0} > \\sum_{i=0}^{i_0-1} 2^i$, the larger integer $k$ must hold the $1$ at the top differing bit.',
          },
          {
            math: '\\Phi(k) - \\Phi(j) \\ge 3^{i_0} - \\sum_{i=0}^{i_0-1} 3^i = 3^{i_0} - \\frac{3^{i_0} - 1}{2} = \\frac{3^{i_0} + 1}{2} > 0',
            reason: 'Matching digits above $i_0$ cancel, and even all-$1$ lower digits in $j$ cannot overtake $3^{i_0}$.',
          },
          {
            math: '\\Phi(1) < \\Phi(2) < \\dots < \\Phi(k) < \\dots \\implies \\text{the } k\\text{-th term of } S \\text{ is } \\Phi(k)',
            reason: 'A strictly increasing bijection from $\\mathbb{Z}_{>0}$ onto $S$ must list $S$ in ascending order.',
            highlight: true,
          },
        ],
        math: [
          'j < k \\implies \\varepsilon_{i_0}(j) = 0,\\; \\varepsilon_{i_0}(k) = 1 \\text{ at highest differing bit } i_0',
          '\\Phi(k) - \\Phi(j) \\ge 3^{i_0} - \\sum_{i=0}^{i_0-1} 3^i = 3^{i_0} - \\frac{3^{i_0} - 1}{2} = \\frac{3^{i_0} + 1}{2} > 0',
        ],
        note: 'At the highest bit $i_0$ where $j < k$ differ, $k$ has $1$ and $j$ has $0$. The same dominance holds in base $3$, forcing $\\Phi(k) > \\Phi(j)$, so the $k$-th term is $\\Phi(k)$.',
        isKeyManipulation: true,
        tag: 'b23-ord',
        chips: [{ text: '$\\Phi(k) - \\Phi(j) \\ge \\frac{3^{i_0} + 1}{2} > 0$', tone: 'gold', tag: 'b23-ord' }],
      },
      {
        label: '3. Evaluating Φ(100) via binary conversion',
        lines: [
          {
            math: '100 = 64 + 32 + 4 = 2^6 + 2^5 + 2^2 = (1100100)_2',
            reason: 'Write $100$ as a sum of distinct powers of $2$ (Definition 3.2).',
          },
          {
            math: '\\Phi(100) = (1100100)_3 = 3^6 + 3^5 + 3^2 = 729 + 243 + 9 = 981',
            reason: 'Evaluate the same bit string in base $3$ to get the $100$-th term.',
            highlight: true,
          },
        ],
        math: [
          '100 = 64 + 32 + 4 = (1100100)_2',
          '\\Phi(100) = (1100100)_3 = 3^6 + 3^5 + 3^2 = 729 + 243 + 9 = 981',
        ],
        note: 'Converting $100$ into binary gives $(1100100)_2$. Reinterpreting those same bits in base $3$ yields $3^6 + 3^5 + 3^2 = 981$.',
        tag: 'b23-100',
        chips: [{ text: '$\\Phi(100) = 981$', tone: 'green', tag: 'b23-100' }],
      },
    ],
    takeaway:
      'Integers whose base-$b$ digits come from a $d$-digit subset order just like base $d$, since numeric order matches lexicographic order in any base (see Problem L3.5).',
    pitfall:
      'Verify whether the sequence starts at $1$ or $0$: including $0$ shifts the index by $1$, making the $100$-th term $\\Phi(99)$ instead of $\\Phi(100)$.',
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
      'Add all ten digits first to uncover a hidden factor of $9$. Combine $9 \\mid N$ with $11111 \\mid N$, then split $N$ into two $5$-digit halves modulo $10^5 - 1$.',
    keyIdea:
      'Every pandigital number has digit sum $45$, so $9 \\mid N$ automatically. Together with $11111 \\mid N$, that gives $99999 \\mid N$ and locks the sum of the two $5$-digit halves.',
    steps: [
      {
        label: '1. Upgrading 11111 ∣ N to 99999 ∣ N',
        whyMove:
          'Sum the ten digits first: spotting a free factor of $9$ upgrades $11111$ into the cleaner modulus $99999 = 10^5 - 1$.',
        lines: [
          {
            math: 'N \\text{ uses each digit } 0\\text{–}9 \\text{ once} \\implies S(N) = 0 + 1 + \\dots + 9 = 45 \\implies 9 \\mid N',
            reason: 'Theorem 3.8(a) makes every integer with digit sum $45$ divisible by $9$.',
          },
          {
            math: 'S(11111) = 5 \\implies 3 \\nmid 11111 \\implies \\gcd(9, 11111) = 1 \\xrightarrow{\\text{Thm 1.8(c)}} 9 \\cdot 11111 = 99999 \\mid N',
            reason: 'Since $3 \\nmid 11111$, coprimality (Theorem 1.8(c)) merges $9 \\mid N$ and $11111 \\mid N$ into $99999 \\mid N$.',
            highlight: true,
          },
        ],
        math: [
          'S(N) = 0 + 1 + \\dots + 9 = 45 \\implies 9 \\mid N',
          '\\gcd(9, 11111) = 1 \\implies 9 \\cdot 11111 = 99999 \\mid N',
        ],
        note: 'Any number using $0\\text{–}9$ once is automatically a multiple of $9$. Because $\\gcd(9, 11111) = 1$, divisibility by $11111$ becomes divisibility by $99999 = 10^5 - 1$.',
        tag: 'pan-99999',
        chips: [{ text: '$99999 \\mid N$', tone: 'blue', tag: 'pan-99999' }],
      },
      {
        label: '2. Splitting into five-digit blocks X + Y = 99999',
        whyMove:
          'Split $N$ into two $5$-digit halves $X$ and $Y$ so $10^5 \\equiv 1 \\pmod{99999}$ turns $99999 \\mid N$ into $99999 \\mid (X + Y)$.',
        lines: [
          {
            math: 'N = 10^5 X + Y = (10^5 - 1)X + (X + Y) \\equiv X + Y \\pmod{99999}',
            reason: 'Write $N$ in base $10^5$ with first five digits $X$ and last five digits $Y$, then reduce $10^5 \\equiv 1 \\pmod{99999}$.',
          },
          {
            math: '0 < X \\le 98765 < 99999,\\quad 0 < Y \\le 98765 < 99999 \\implies 0 < X + Y < 2 \\cdot 99999',
            reason: 'Distinct digits keep both $X$ and $Y$ strictly between $0$ and $99999$.',
          },
          {
            math: '99999 \\mid (X + Y) \\text{ and } 0 < X + Y < 2 \\cdot 99999 \\implies X + Y = 99999',
            reason: 'The sole multiple of $99999$ strictly between $0$ and $2 \\cdot 99999$ is $99999$.',
            highlight: true,
          },
        ],
        math: [
          'N = 10^5 X + Y \\equiv X + Y \\equiv 0 \\pmod{99999}',
          '0 < X + Y < 2 \\cdot 99999 \\implies X + Y = 99999',
        ],
        note: 'Grouping $N$ into two five-digit blocks gives $N \\equiv X + Y \\pmod{99999}$. Since both halves lie in $(0, 99999)$, their sum cannot reach $2 \\cdot 99999$ and must equal $99999$.',
        tag: 'pan-split',
        chips: [{ text: '$X + Y = 99999$', tone: 'violet', tag: 'pan-split' }],
      },
      {
        label: '3. Distinct digits forbid carries in X + Y = 99999',
        whyMove:
          'Check whether $X + Y = 99999$ can ever carry by looking at the rightmost column that carries.',
        lines: [
          {
            math: '\\text{Rightmost carrying column (incoming carry } 0\\text{)}: \\quad (\\text{column sum}) = 9 + 10 = 19',
            reason: 'With incoming carry $0$, a column that outputs $9$ and carries $1$ must have digits summing to $19$.',
          },
          {
            math: '\\text{Distinct digits in } \\{0, \\dots, 9\\} \\implies (\\text{column sum}) \\le 8 + 9 = 17 < 19 \\quad (\\text{contradiction})',
            reason: 'Two distinct decimal digits sum to at most $8 + 9 = 17$, which falls short of $19$.',
          },
          {
            math: '\\text{All 5 vertical digit pairs of } X \\text{ and } Y \\text{ sum to } 9',
            reason: 'With zero carries anywhere, every vertical pair of digits in $X$ and $Y$ must add up to $9$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Distinct digits} \\implies \\text{max column sum } 8 + 9 = 17 < 19 \\implies \\text{no carries}',
          '\\text{Every aligned digit pair in } X \\text{ and } Y \\text{ sums to } 9',
        ],
        note: 'If any column carried, the rightmost carrying column would receive carry $0$ and still need to total $19$. Distinct digits peak at $8 + 9 = 17$, so no carry can happen and every column sums to $9$.',
        isKeyManipulation: true,
        tag: 'pan-nocarry',
        chips: [{ text: 'Max sum $8+9=17 < 19$ ⇒ 0 carries', tone: 'gold', tag: 'pan-nocarry' }],
      },
      {
        label: '4. Counting valid arrangements and excluding leading zero',
        lines: [
          {
            math: '\\text{5 pairs: } \\{0, 9\\},\\; \\{1, 8\\},\\; \\{2, 7\\},\\; \\{3, 6\\},\\; \\{4, 5\\} \\implies 5! \\cdot 2^5 = 120 \\cdot 32 = 3840 \\text{ strings}',
            reason: 'Order the $5$ pairs across columns in $5!$ ways and choose top versus bottom for each pair in $2^5$ ways.',
          },
          {
            math: 'X + Y = 99999 \\implies N = 99999 X + 99999 = 99999(X + 1) \\implies 11111 \\mid N',
            reason: 'Check sufficiency: $X + Y = 99999$ automatically makes $N$ a multiple of $99999$ and thus of $11111$.',
          },
          {
            math: '\\text{Exclude leading digit } 0 \\text{ (fraction } \\tfrac{1}{10} \\text{ by symmetry)} \\implies \\frac{9}{10} \\cdot 3840 = 3456',
            reason: 'By symmetry, $1/10$ of the $3840$ strings begin with $0$ (leaving $384$ invalid $9$-digit strings).',
            highlight: true,
          },
        ],
        math: [
          '\\text{5 pairs: } \\{0, 9\\},\\; \\{1, 8\\},\\; \\{2, 7\\},\\; \\{3, 6\\},\\; \\{4, 5\\} \\implies 5! \\cdot 2^5 = 120 \\cdot 32 = 3840 \\text{ strings}',
          '\\text{Exclude leading digit } 0 \\text{ (fraction } \\tfrac{1}{10} \\text{ by symmetry): } \\frac{9}{10} \\cdot 3840 = 3456',
        ],
        note: 'Arranging the five complementary pairs $\\{0,9\\}, \\dots, \\{4,5\\}$ gives $5! \\cdot 2^5 = 3840$ valid strings. Dropping the tenth that start with $0$ leaves $3456$ ten-digit interesting integers.',
        tag: 'pan-count',
        chips: [{ text: '$\\frac{9}{10} \\cdot 5! \\cdot 2^5 = 3456$', tone: 'green', tag: 'pan-count' }],
      },
    ],
    takeaway:
      'Any $0\\text{–}9$ pandigital number is divisible by $9$, which upgrades a repunit divisor $R_k$ to $10^k - 1$ and folds $N$ into $k$-digit block sums.',
    pitfall:
      'Remember to subtract the $384$ strings starting with $0$: those have only $9$ digits, reducing the final count from $3840$ to $3456$.',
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
      'Compare $3$ and $8$ against the base $b = 9$: one divides $b$, while the other is $b - 1$. Apply Theorem 3.7 to each before testing $(447836)_9$.',
    keyIdea:
      'Compare each divisor with the base $9$: since $3 \\mid 9$ and $8 = 9 - 1$, Theorem 3.7 gives a units-digit rule for $3$ and a digit-sum rule for $8$.',
    steps: [
      {
        label: '1. Criterion for divisibility by 3 in base 9',
        whyMove:
          'Because $3$ divides the base $9$, every higher place value $9^i$ ($i \\ge 1$) vanishes modulo $3$.',
        lines: [
          {
            math: 'N = (a_k \\dots a_1 a_0)_9 = \\sum_{i=0}^{k} a_i 9^i',
            reason: 'Expand $N$ in base $9$ using Theorem 3.1.',
          },
          {
            math: '3 \\mid 9^1 \\xrightarrow{\\text{Thm 3.7(d)}} N \\equiv a_0 \\pmod{3} \\iff \\bigl(3 \\mid N \\iff 3 \\mid a_0\\bigr)',
            reason: 'By Theorem 3.7(d), $3 \\mid 9^1$ makes every term with $i \\ge 1$ vanish modulo $3$.',
            highlight: true,
          },
        ],
        math: [
          'N = \\sum_{i=0}^{k} a_i 9^i = (a_k \\dots a_1 a_0)_9, \\qquad 3 \\mid 9^1 \\implies N \\equiv a_0 \\pmod{3}',
        ],
        note: 'Since $3 \\mid 9$, every place value from $9^1$ upward is a multiple of $3$. Thus $3$ divides $N$ if and only if $3$ divides the units digit $a_0$.',
        tag: 'b9-3',
        chips: [{ text: '$3 \\mid N \\iff 3 \\mid a_0$', tone: 'blue', tag: 'b9-3' }],
      },
      {
        label: '2. Criterion for divisibility by 8 in base 9',
        whyMove:
          'Notice that $8 = 9 - 1$, so it plays the same digit-sum role in base $9$ that $9$ plays in base $10$.',
        lines: [
          {
            math: '9 \\equiv 1 \\pmod{8} \\implies 9^i \\equiv 1^i = 1 \\pmod{8} \\quad (\\forall\\, i \\ge 0)',
            reason: 'Every power of $9$ leaves remainder $1$ upon division by $8$.',
          },
          {
            math: 'N = \\sum_{i=0}^{k} a_i 9^i \\equiv \\sum_{i=0}^{k} a_i = S_9(N) \\pmod{8} \\iff \\bigl(8 \\mid N \\iff 8 \\mid S_9(N)\\bigr)',
            reason: 'Apply Theorem 3.7(b) in base $9$ to replace $N$ with its base-$9$ digit sum modulo $8$.',
            highlight: true,
          },
        ],
        math: [
          '8 \\mid (9 - 1) \\implies N \\equiv \\sum_{i=0}^{k} a_i = S_9(N) \\pmod{8}',
        ],
        note: 'Because $9 \\equiv 1 \\pmod 8$, replacing each $9^i$ by $1$ gives $N \\equiv S_9(N) \\pmod 8$. Hence $8 \\mid N$ holds if and only if $8$ divides the base-$9$ digit sum.',
        isKeyManipulation: true,
        tag: 'b9-8',
        chips: [{ text: '$8 \\mid N \\iff 8 \\mid S_9(N)$', tone: 'gold', tag: 'b9-8' }],
      },
      {
        label: '3. Testing (447836)₉ against both criteria',
        lines: [
          {
            math: 'N = (447836)_9:\\quad a_0 = 6 = 3 \\cdot 2 \\implies 3 \\mid N',
            reason: 'The units digit is $6$, which is divisible by $3$.',
          },
          {
            math: 'S_9(N) = 4 + 4 + 7 + 8 + 3 + 6 = 32 = 8 \\cdot 4 \\implies 8 \\mid N \\quad (\\text{and } 24 \\mid N)',
            reason: 'The base-$9$ digits add to $32 = 8 \\cdot 4$, so $8 \\mid N$, and coprimality gives $24 \\mid N$.',
            highlight: true,
          },
        ],
        math: [
          'a_0 = 6 \\; (3 \\mid 6) \\implies 3 \\mid N',
          'S_9(N) = 4 + 4 + 7 + 8 + 3 + 6 = 32 = 8 \\cdot 4 \\implies 8 \\mid N',
        ],
        note: 'Both criteria pass for $(447836)_9$: its units digit $6$ is divisible by $3$, and its digit sum $32$ is divisible by $8$. Thus $3$, $8$, and $24$ all divide $N$.',
        tag: 'b9-test',
        chips: [{ text: '$3 \\mid N$ and $8 \\mid N$', tone: 'green', tag: 'b9-test' }],
      },
    ],
    takeaway:
      'In base $b$, divisors of $b$ inspect only the last digit (like $2$ and $5$ in decimal), while divisors of $b - 1$ inspect the digit sum (like $3$ and $9$).',
    pitfall:
      'Decimal habits mislead in base $9$: here $3$ checks only the last digit $a_0$ (since $3 \\mid 9$), while the digit sum tests $8 = 9 - 1$.',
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
      'For (a), compare $N$ and $\\operatorname{rev}(N)$ modulo $9$ using Theorem 3.8(a). For (b), match each digit of an even-length palindrome with its mirror partner modulo $11$.',
    keyIdea:
      'Reversing digits keeps the digit sum unchanged mod $9$. In an even-length palindrome, every digit pairs with its mirror twin at opposite parity and cancels mod $11$.',
    steps: [
      {
        label: '1. Part (a): Digit-sum invariance under reversal',
        whyMove:
          'Because $N \\equiv S(N) \\pmod 9$ ignores digit order, compare the digit sums of $N$ and $\\operatorname{rev}(N)$.',
        lines: [
          {
            math: 'N = \\sum_{i=0}^{k} a_i 10^i, \\qquad \\operatorname{rev}(N) = \\sum_{i=0}^{k} a_{k-i} 10^i',
            reason: 'Trailing zeros in $N$ become leading zeros in $\\operatorname{rev}(N)$, adding $0$ to the digit sum.',
          },
          {
            math: 'N \\equiv S(N) = \\sum_{i=0}^{k} a_i = S(\\operatorname{rev}(N)) \\equiv \\operatorname{rev}(N) \\pmod{9} \\implies 9 \\mid (N - \\operatorname{rev}(N))',
            reason: 'Reordering the digits leaves the sum unchanged, so Theorem 3.8(a) gives equal residues modulo $9$.',
            highlight: true,
          },
        ],
        math: [
          'N = \\overline{a_k \\dots a_1 a_0}, \\qquad \\operatorname{rev}(N) = \\sum_{i=0}^{k} a_{k-i} 10^i',
          'N \\equiv S(N) = S(\\operatorname{rev}(N)) \\equiv \\operatorname{rev}(N) \\pmod{9} \\implies 9 \\mid (N - \\operatorname{rev}(N))',
        ],
        note: 'Reversing $N$ only permutes its digits, so $S(N) = S(\\operatorname{rev}(N))$. By Theorem 3.8(a), $N$ and $\\operatorname{rev}(N)$ share the same remainder modulo $9$, so $9$ divides their difference.',
        tag: 'pal-rev',
        chips: [{ text: '$S(N) = S(\\operatorname{rev}(N))$', tone: 'blue', tag: 'pal-rev' }],
      },
      {
        label: '2. Part (b): Mirror indices have opposite parity',
        whyMove:
          'Index a $2m$-digit palindrome from $0$ to $2m - 1$ so every digit pairs with a mirror twin of opposite sign.',
        lines: [
          {
            math: 'N = \\overline{a_{2m-1} a_{2m-2} \\dots a_1 a_0}, \\qquad a_{2m-1-i} = a_i \\quad (0 \\le i \\le m - 1)',
            reason: 'An even number of digits splits cleanly into $m$ mirror pairs with no unpaired center digit.',
          },
          {
            math: '(2m - 1 - i) + i = 2m - 1 \\text{ (odd)} \\implies (-1)^{2m-1-i} = -(-1)^i',
            reason: 'Because $(2m - 1 - i) + i = 2m - 1$ is odd, one index is even and the other is odd.',
            highlight: true,
          },
        ],
        math: [
          'N = \\overline{a_{2m-1} a_{2m-2} \\dots a_1 a_0}, \\qquad a_{2m-1-i} = a_i \\quad (0 \\le i \\le m - 1)',
          '(2m - 1 - i) + i = 2m - 1 \\text{ (odd)} \\implies (-1)^{2m-1-i} = -(-1)^i',
        ],
        note: 'In a $2m$-digit palindrome, positions $i$ and $2m - 1 - i$ hold the same digit. Their indices add to the odd integer $2m - 1$, giving opposite signs in the $11$-test.',
        isKeyManipulation: true,
        tag: 'pal-pair',
        chips: [{ text: '$(-1)^{2m-1-i} = -(-1)^i$', tone: 'gold', tag: 'pal-pair' }],
      },
      {
        label: '3. Cancellation of the alternating digit sum',
        whyMove: 'Group the alternating sum into its $m$ mirrored pairs so every pair cancels to $0$.',
        lines: [
          {
            math: 'S_{\\text{alt}}(N) = \\sum_{i=0}^{m-1} \\bigl((-1)^i a_i + (-1)^{2m-1-i} a_{2m-1-i}\\bigr) = \\sum_{i=0}^{m-1} \\bigl((-1)^i - (-1)^i\\bigr) a_i = 0',
            reason: 'Substitute $a_{2m-1-i} = a_i$ and $(-1)^{2m-1-i} = -(-1)^i$ to cancel all $m$ pairs.',
          },
          {
            math: 'N \\equiv S_{\\text{alt}}(N) = 0 \\pmod{11} \\implies 11 \\mid N',
            reason: 'Theorem 3.8(b) turns $S_{\\text{alt}}(N) = 0$ directly into $11 \\mid N$.',
            highlight: true,
          },
        ],
        math: [
          'S_{\\text{alt}}(N) = \\sum_{i=0}^{m-1} \\bigl((-1)^i a_i + (-1)^{2m-1-i} a_{2m-1-i}\\bigr) = \\sum_{i=0}^{m-1} \\bigl((-1)^i - (-1)^i\\bigr) a_i = 0',
          'N \\equiv S_{\\text{alt}}(N) = 0 \\pmod{11} \\implies 11 \\mid N',
        ],
        note: 'Every mirror pair contributes $+a_i - a_i = 0$ to $S_{\\text{alt}}(N)$. Hence $N \\equiv 0 \\pmod{11}$, proving every even-length palindrome is divisible by $11$.',
        tag: 'pal-11',
        chips: [{ text: '$S_{\\text{alt}}(N) = 0 \\Rightarrow 11 \\mid N$', tone: 'green', tag: 'pal-11' }],
      },
    ],
    takeaway:
      'Both facts hold in any base $b$: permuting digits preserves $N \\bmod (b - 1)$, and every even-length base-$b$ palindrome is divisible by $b + 1$ (see Problem L2.10).',
    pitfall:
      'Part (b) needs an even digit count: odd-length palindromes have an unpaired center digit and same-sign mirror pairs, so $101$ and $131$ are not multiples of $11$.',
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
      'Compare the weighted sums $W$ and $W\'$ before and after swapping $a_i$ and $a_j$. Factor $W\' - W$ into two differences and use the primality of $11$.',
    keyIdea:
      'Swapping $a_i$ and $a_j$ shifts the check sum by $(j - i)(a_i - a_j)$. Because neither nonzero factor reaches $11$ and $11$ is prime, the shift never vanishes mod $11$.',
    steps: [
      {
        label: '1. Computing the change W\' − W in the check sum',
        whyMove:
          'Subtract $W\' - W$ so the eight untouched positions cancel, leaving only the swapped pair.',
        lines: [
          {
            math: 'W = \\sum_{k=1}^{10} k a_k \\equiv 0 \\pmod{11}, \\qquad 1 \\le i < j \\le 10 \\; (\\text{by symmetry})',
            reason: 'Assume $i < j$ by symmetry; all other eight terms stay identical in $W\'$.',
          },
          {
            math: 'W\' - W = (i a_j + j a_i) - (i a_i + j a_j) = (j - i)(a_i - a_j)',
            reason: 'Collect the terms with $a_i$ and $a_j$ to factor $W\' - W$ as a product of two differences.',
            highlight: true,
          },
        ],
        math: [
          'W = \\sum_{k=1}^{10} k a_k \\equiv 0 \\pmod{11}',
          'W\' - W = (i a_j + j a_i) - (i a_i + j a_j) = (j - i)(a_i - a_j)',
        ],
        note: 'Only positions $i$ and $j$ change when $a_i$ and $a_j$ swap. Subtracting the old sum from the new one gives the clean product $W\' - W = (j - i)(a_i - a_j)$.',
        tag: 'isbn-diff',
        chips: [{ text: '$W\' - W = (j - i)(a_i - a_j)$', tone: 'blue', tag: 'isbn-diff' }],
      },
      {
        label: '2. Bounding both factors away from multiples of 11',
        whyMove:
          'Check the size of $j - i$ and $|a_i - a_j|$ to verify that neither factor is a multiple of $11$.',
        lines: [
          {
            math: '1 \\le i < j \\le 10 \\implies 1 \\le j - i \\le 9 \\implies 11 \\nmid (j - i)',
            reason: 'Two distinct positions in $\\{1, \\dots, 10\\}$ are separated by between $1$ and $9$.',
          },
          {
            math: 'a_i, a_j \\in \\{0, \\dots, 10\\},\\; a_i \\neq a_j \\implies 1 \\le |a_i - a_j| \\le 10 \\implies 11 \\nmid (a_i - a_j)',
            reason: 'Even with $a_{10} = \\mathrm{X} = 10$, two distinct symbols differ by between $1$ and $10$.',
            highlight: true,
          },
        ],
        math: [
          '1 \\le i < j \\le 10 \\implies 1 \\le j - i \\le 9 \\implies 11 \\nmid (j - i)',
          'a_i, a_j \\in \\{0, \\dots, 10\\},\\; a_i \\neq a_j \\implies 1 \\le |a_i - a_j| \\le 10 \\implies 11 \\nmid (a_i - a_j)',
        ],
        note: 'Both $j - i \\in [1, 9]$ and $|a_i - a_j| \\in [1, 10]$ are strictly between $0$ and $11$. Therefore $11$ divides neither factor.',
        isKeyManipulation: true,
        tag: 'isbn-bnd',
        chips: [{ text: '$11 \\nmid (j-i)$ and $11 \\nmid (a_i-a_j)$', tone: 'gold', tag: 'isbn-bnd' }],
      },
      {
        label: '3. Applying Euclid\'s Lemma for the prime 11',
        whyMove: 'Use Euclid\'s Lemma (Lemma 2.6) for the prime $11$ to show the product stays nonzero modulo $11$.',
        lines: [
          {
            math: '11 \\text{ prime},\\; 11 \\nmid (j - i),\\; 11 \\nmid (a_i - a_j) \\xrightarrow{\\text{Lem 2.6}} 11 \\nmid (j - i)(a_i - a_j) = W\' - W',
            reason: 'By Lemma 2.6, a prime dividing a product must divide one of the factors.',
          },
          {
            math: 'W\' \\not\\equiv W \\equiv 0 \\pmod{11}',
            reason: 'Since $W \\equiv 0 \\pmod{11}$ and $11 \\nmid (W\' - W)$, the altered ISBN fails the check.',
            highlight: true,
          },
        ],
        math: [
          '11 \\text{ prime} \\implies 11 \\nmid (j - i)(a_i - a_j) \\implies W\' \\not\\equiv W \\equiv 0 \\pmod{11}',
        ],
        note: 'Because $11$ is prime and divides neither factor, Lemma 2.6 gives $11 \\nmid (W\' - W)$. Thus $W\' \\not\\equiv 0 \\pmod{11}$, catching every transposition.',
        tag: 'isbn-prime',
        chips: [{ text: '$W\' \\not\\equiv 0 \\pmod{11}$', tone: 'green', tag: 'isbn-prime' }],
      },
    ],
    takeaway:
      'A prime modulus $p$ has no zero divisors, so a weighted check sum $\\sum k a_k \\pmod p$ catches all single-digit swaps. That is why ISBN-10 uses mod $11$ instead of mod $10$.',
    pitfall:
      'A composite modulus like $10$ misses some swaps: exchanging digits that differ by $5$ at positions $2$ apart shifts the sum by $2 \\cdot 5 = 10 \\equiv 0 \\pmod{10}$.',
    relations: [
      { kind: 'requires', target: '2/lem-2.6' },
    ],
  },
  {
    id: 'l1.4',
    chapter: 3,
    badge: 'L1.4',
    title: 'Factoring R₆ and Triangular Base-9 Repunits',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton §4.3, Problem 21 & Titu Ex. 1.47',
    priority: 'essential',
    page: 119,
    statement:
      '(a) Factor the repunit $R_6 = 111111$ completely into primes. (b) Prove that for every integer $n \\ge 1$, the base-$9$ repunit $R_n^{(9)} = (\\underbrace{11 \\dots 1}_{n})_9$ is a triangular number (of the form $\\frac{k(k+1)}{2}$ for some $k \\in \\mathbb{Z}_{>0}$).',
    hint:
      'In (a), split $111111 = 111 \\cdot 1001$ and factor both pieces. In (b), write the base-$9$ repunit as $(9^n - 1)/8$ and factor the numerator as a difference of squares.',
    keyIdea:
      'For (a), break $111111$ into two $3$-digit blocks. For (b), rewrite $(9^n - 1)/8$ via $9^n = (3^n)^2$ so the numerator splits into consecutive even numbers.',
    steps: [
      {
        label: '1. Part (a): Factoring 111111 into 3-digit blocks',
        whyMove:
          'Break $111111$ into two $3$-digit blocks $111 \\cdot 1001$ so each piece factors at sight.',
        lines: [
          {
            math: 'R_6 = 111111 = 111 \\cdot 1000 + 111 = 111 \\cdot 1001',
            reason: 'Pull out the repeated $3$-digit block $111$ (Definition 3.10).',
          },
          {
            math: '111 = 3 \\cdot 37, \\quad 1001 = 7 \\cdot 11 \\cdot 13 \\implies R_6 = 3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37',
            reason: 'Combine $111 = 3 \\cdot 37$ with $1001 = 7 \\cdot 11 \\cdot 13$ (Theorem 3.8(c)); all five factors are prime.',
            highlight: true,
          },
        ],
        math: [
          'R_6 = 111111 = 111 \\cdot 1001 = (3 \\cdot 37) \\cdot (7 \\cdot 11 \\cdot 13) = 3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37',
        ],
        note: 'Writing $111111 = 111 \\cdot 1001$ breaks it into $3 \\cdot 37$ and $7 \\cdot 11 \\cdot 13$. Every factor is prime, completing the factorization.',
        tag: 'r6-fac',
        chips: [{ text: '$111111 = 3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37$', tone: 'blue', tag: 'r6-fac' }],
      },
      {
        label: '2. Part (b): Difference-of-squares factorization in base 9',
        whyMove:
          'Write $R_n^{(9)} = (9^n - 1)/8$ and use $9^n = (3^n)^2$ to split the numerator into consecutive even factors.',
        lines: [
          {
            math: 'R_n^{(9)} = \\sum_{j=0}^{n-1} 9^j = \\frac{9^n - 1}{9 - 1} = \\frac{(3^n)^2 - 1}{8}',
            reason: 'Use the geometric repunit formula (Definition 3.10) and rewrite $9^n$ as $(3^n)^2$.',
          },
          {
            math: '= \\frac{(3^n - 1)(3^n + 1)}{8} = \\frac{1}{2} \\left(\\frac{3^n - 1}{2}\\right) \\left(\\frac{3^n + 1}{2}\\right)',
            reason: 'Factor the difference of squares and distribute $8 = 2 \\cdot 2 \\cdot 2$ across the factors.',
            highlight: true,
          },
        ],
        math: [
          'R_n^{(9)} = \\frac{9^n - 1}{9 - 1} = \\frac{(3^n - 1)(3^n + 1)}{8} = \\frac{1}{2} \\left(\\frac{3^n - 1}{2}\\right) \\left(\\frac{3^n + 1}{2}\\right)',
        ],
        note: 'Factoring $9^n - 1 = (3^n - 1)(3^n + 1)$ and splitting the denominator $8$ produces $\\frac{1}{2} \\cdot \\frac{3^n - 1}{2} \\cdot \\frac{3^n + 1}{2}$.',
        isKeyManipulation: true,
        tag: 'r9-tri',
        chips: [{ text: '$\\frac{9^n - 1}{8} = \\frac{1}{2} \\cdot \\frac{3^n-1}{2} \\cdot \\frac{3^n+1}{2}$', tone: 'gold', tag: 'r9-tri' }],
      },
      {
        label: '3. Identifying k = (3ⁿ − 1)/2 and checking small n',
        lines: [
          {
            math: '3^n \\ge 3 \\text{ odd} \\implies k = \\frac{3^n - 1}{2} \\in \\mathbb{Z}_{>0}, \\qquad \\frac{3^n + 1}{2} = k + 1',
            reason: 'Because $3^n \\ge 3$ is odd, $k = (3^n - 1)/2$ is a positive integer, and $(3^n + 1)/2 = k + 1$.',
          },
          {
            math: 'R_n^{(9)} = \\frac{k(k + 1)}{2} \\qquad \\left(R_1^{(9)} = 1 = \\tfrac{1\\cdot 2}{2},\\; R_2^{(9)} = 10 = \\tfrac{4\\cdot 5}{2},\\; R_3^{(9)} = 91 = \\tfrac{13\\cdot 14}{2}\\right)',
            reason: 'This gives the triangular form $k(k + 1)/2$, confirmed directly at $n = 1, 2, 3$.',
            highlight: true,
          },
        ],
        math: [
          'k := \\frac{3^n - 1}{2} \\in \\mathbb{Z}_{>0}, \\qquad \\frac{3^n + 1}{2} = k + 1 \\implies R_n^{(9)} = \\frac{k(k + 1)}{2}',
          'R_1^{(9)} = 1 = \\frac{1 \\cdot 2}{2}, \\quad R_2^{(9)} = 10 = \\frac{4 \\cdot 5}{2}, \\quad R_3^{(9)} = 91 = \\frac{13 \\cdot 14}{2}',
        ],
        note: 'Since $3^n$ is odd, $(3^n - 1)/2$ is a genuine positive integer $k$ and the next factor is $k + 1$. Thus every base-$9$ repunit is triangular.',
        tag: 'r9-chk',
        chips: [{ text: '$k = (3^n - 1)/2$', tone: 'green', tag: 'r9-chk' }],
      },
    ],
    takeaway:
      'Keep $111111 = 3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37$ handy (it returns in Problem L2.15 via $10101$). For any square base $b = m^2$, factor $b^n - 1 = (m^n - 1)(m^n + 1)$.',
    pitfall:
      'Always verify that $k = (3^n - 1)/2$ is an integer by noting $3^n$ is odd. The same trick fails for an even square base like $b = 4$, where $R_2^{(4)} = 5$ is not triangular.',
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
    title: 'Missing Digit of 2²⁹ and Maximal 7–10 Double',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Titu Intro #29 & #20 / AIME 2001',
    priority: 'essential',
    page: 120,
    statement:
      '(a) Knowing that $2^{29}$ is a nine-digit decimal integer all of whose digits are distinct, determine the missing digit without computing $2^{29}$. (b) Call a positive integer $N$ a **$7\\text{–}10$ double** if reading the base-$7$ digits of $N$ in base $10$ yields $2N$ (e.g., $51 = (102)_7$ gives $102 = 2 \\cdot 51$). Find the largest $7\\text{–}10$ double.',
    hint:
      'In (a), the ten digits $0\\text{–}9$ sum to $45$, so $2^{29} \\pmod 9$ isolates the missing digit. In (b), compare $10^k$ with $2 \\cdot 7^k$ to cap the base-$7$ length first.',
    keyIdea:
      'In (a), nine distinct digits miss one piece of $45$, so $2^{29} \\pmod 9$ pins it down. In (b), $10^k$ outgrows $2 \\cdot 7^k$, capping the base-$7$ length at $3$ digits.',
    steps: [
      {
        label: '1. Part (a): Finding the missing digit modulo 9',
        whyMove:
          'Subtract the missing digit $d$ from $0 + 1 + \\dots + 9 = 45$, then match $45 - d$ against $2^{29} \\pmod 9$.',
        lines: [
          {
            math: 'S(2^{29}) = (0 + 1 + \\dots + 9) - d = 45 - d \\equiv -d \\pmod{9}',
            reason: 'Let $d$ be the missing digit; the nine digits of $2^{29}$ sum to $45 - d \\equiv -d \\pmod 9$.',
          },
          {
            math: '2^6 = 64 \\equiv 1 \\pmod{9} \\implies 2^{29} = (2^6)^4 \\cdot 2^5 \\equiv 1^4 \\cdot 32 \\equiv 5 \\pmod{9}',
            reason: 'Use $2^6 = 64 \\equiv 1 \\pmod 9$ to shrink the exponent $29 = 6 \\cdot 4 + 5$ mentally.',
          },
          {
            math: '-d \\equiv 5 \\pmod{9} \\implies d \\equiv 4 \\pmod{9} \\quad (0 \\le d \\le 9) \\implies d = 4',
            reason: 'By Theorem 3.8(a), $-d \\equiv 5 \\pmod 9$, and $4$ is the sole digit in $[0, 9]$ congruent to $4 \\pmod 9$.',
            highlight: true,
          },
        ],
        math: [
          'S(2^{29}) = (0 + 1 + \\dots + 9) - d = 45 - d \\equiv -d \\pmod{9}',
          '2^6 = 64 \\equiv 1 \\pmod{9} \\implies 2^{29} = (2^6)^4 \\cdot 2^5 \\equiv 1^4 \\cdot 32 \\equiv 5 \\pmod{9}',
          '-d \\equiv 5 \\pmod{9} \\implies d \\equiv 4 \\pmod{9} \\implies d = 4',
        ],
        note: 'Since $2^{29}$ uses nine distinct digits, its digit sum is $45 - d \\equiv -d \\pmod 9$. Reducing $2^{29} \\equiv 2^5 \\equiv 5 \\pmod 9$ forces $d = 4$ (indeed $2^{29} = 536{,}870{,}912$).',
        isKeyManipulation: true,
        tag: 'm29-mod9',
        chips: [{ text: '$45 - d \\equiv 2^{29} \\equiv 5 \\pmod 9$', tone: 'gold', tag: 'm29-mod9' }],
      },
      {
        label: '2. Part (b): Bounding the number of base-7 digits',
        whyMove:
          'Isolate the leading term $(10^k - 2 \\cdot 7^k)a_k$ against the largest possible tail to cap the length $k$.',
        lines: [
          {
            math: '(10^k - 2 \\cdot 7^k) a_k = \\sum_{i=0}^{k-1} a_i (2 \\cdot 7^i - 10^i) \\le 6 \\sum_{i=0}^{k-1} 2 \\cdot 7^i = 2(7^k - 1)',
            reason: 'Drop $-a_i 10^i \\le 0$, bound each base-$7$ digit by $a_i \\le 6$ (Theorem 3.1), and sum the geometric series.',
          },
          {
            math: 'k \\ge 4:\\; 10^k > 4 \\cdot 7^k \\;(\\text{base } 10^4 = 10000 > 9604 = 4 \\cdot 7^4) \\implies (10^k - 2 \\cdot 7^k) a_k > 2 \\cdot 7^k > 2(7^k - 1)',
            reason: 'Since $10^4 > 4 \\cdot 7^4$, induction gives $10^k > 4 \\cdot 7^k$ for all $k \\ge 4$, beating the tail bound.',
          },
          {
            math: 'k = 3:\\; 314 a_3 + 2 a_2 = 4 a_1 + a_0 \\quad (a_3 \\ge 1 \\implies \\text{LHS} \\ge 314 > 30 \\ge \\text{RHS}) \\implies k \\le 2',
            reason: 'At $k = 3$, $a_3 \\ge 1$ makes the left side at least $314$, while the right side is at most $30$.',
            highlight: true,
          },
        ],
        math: [
          '(10^k - 2 \\cdot 7^k) a_k = \\sum_{i=0}^{k-1} a_i (2 \\cdot 7^i - 10^i) \\le 6 \\sum_{i=0}^{k-1} 2 \\cdot 7^i = 2(7^k - 1)',
          'k \\ge 4: \\; 10^4 = 10000 > 9604 = 4 \\cdot 7^4 \\implies (10^k - 2 \\cdot 7^k) a_k > 2 \\cdot 7^k > 2(7^k - 1)',
          'k = 3:\\; 314 a_3 + 2 a_2 = 4 a_1 + a_0 \\quad (\\text{LHS} \\ge 314,\\; \\text{RHS} \\le 30,\\; \\text{impossible})',
        ],
        note: 'Comparing the leading term against the maximal lower-digit tail $2(7^k - 1)$ rules out every $k \\ge 4$. Checking $k = 3$ directly also fails, leaving $k \\le 2$.',
        isKeyManipulation: true,
        tag: 'd710-cap',
        chips: [{ text: '$k \\le 2$ (at most 3 base-7 digits)', tone: 'blue', tag: 'd710-cap' }],
      },
      {
        label: '3. Part (b): Maximizing over 3-digit base-7 solutions',
        lines: [
          {
            math: '100 a_2 + 10 a_1 + a_0 = 2(49 a_2 + 7 a_1 + a_0) \\iff 2 a_2 = 4 a_1 + a_0 \\qquad (1 \\le a_2 \\le 6,\\; 0 \\le a_1, a_0 \\le 6)',
            reason: 'Expand both sides for $k = 2$ and simplify; any $1$- or $2$-digit base-$7$ number is smaller than $49$.',
          },
          {
            math: 'a_2 = 6 \\implies 4 a_1 + a_0 = 12 \\; (0 \\le a_1, a_0 \\le 6) \\implies (a_1, a_0) \\in \\{(3, 0),\\; (2, 4)\\}',
            reason: 'Try the largest leading digit $a_2 = 6$ first (since $a_2 \\le 5$ gives less than $294$); $a_1 \\le 1$ needs $a_0 \\ge 8 > 6$.',
          },
          {
            math: '(630)_7 = 6 \\cdot 49 + 3 \\cdot 7 = 315 > (624)_7 = 312, \\qquad 630 = 2 \\cdot 315',
            reason: 'Compare both $a_2 = 6$ candidates and check $630 = 2 \\cdot 315$.',
            highlight: true,
          },
        ],
        math: [
          '100 a_2 + 10 a_1 + a_0 = 2(49 a_2 + 7 a_1 + a_0) \\iff 2 a_2 = 4 a_1 + a_0',
          'a_2 = 6 \\implies 4 a_1 + a_0 = 12 \\; (0 \\le a_1, a_0 \\le 6) \\implies (a_1, a_0) \\in \\{(3, 0), (2, 4)\\}',
          '(630)_7 = 6 \\cdot 49 + 3 \\cdot 7 = 315, \\qquad 630 = 2 \\cdot 315',
        ],
        note: 'For $k = 2$, the condition simplifies to $2a_2 = 4a_1 + a_0$. Setting $a_2 = 6$ maximizes $N$ and leaves just $(630)_7 = 315$ and $(624)_7 = 312$, so $315$ is the largest $7\\text{–}10$ double.',
        tag: 'd710-max',
        chips: [{ text: 'Max $7\\text{–}10$ double $= 315$', tone: 'green', tag: 'd710-max' }],
      },
    ],
    takeaway:
      'When one digit string is read in two bases $b_1 < b_2$, pit the leading term $(b_2^k - c b_1^k)a_k$ against the maximal tail $c(b_1^k - 1)$ to cap the length $k$.',
    pitfall:
      'In (a), remainder $0 \\pmod 9$ would allow both $0$ and $9$, whereas $4 \\pmod 9$ fixes $d = 4$. In (b), base-$7$ digits stay in $[0, 6]$, ruling out $(1, 8)$ in $4a_1 + a_0 = 12$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
];
