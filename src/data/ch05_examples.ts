import type { ProofItemData } from './types';

/**
 * Chapter 5: Fermat's Little Theorem, Euler's, Wilson's & Binomial Congruences
 * Worked Examples (7 items: WE 5.17–5.23) + Level 1 Problems (5 items: L1.1–L1.5)
 */
export const CH05_EXAMPLE_L1_ITEMS: ProofItemData[] = [
  {
    id: 'we-5.17',
    chapter: 5,
    badge: 'WE 5.17',
    title: 'Simultaneous Divisibility via FLT & CRT (Burton)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton',
    page: 189,
    statement: 'Prove that for every integer $n$, $42 \\mid (n^7 - n)$.',
    keyIdea:
      'Factor $42 = 2 \\cdot 3 \\cdot 7$ into pairwise coprime primes and verify $n^7 \\equiv n$ modulo $2$, $3$, and $7$ separately via Theorem 5.1(b) and Theorem 4.7.',
    steps: [
      {
        label: '1. Factor Modulus 42 into Pairwise Coprime Primes',
        math: ['42 = 2 \\cdot 3 \\cdot 7, \\qquad \\operatorname{lcm}(2, 3, 7) = 42'],
        note: 'By Theorem 4.7 (CRT), it suffices to show $n^7 \\equiv n$ modulo $7$, modulo $3$, and modulo $2$ independently.',
        tag: 'factor',
        chips: [{ text: '$42 = 2 \\cdot 3 \\cdot 7$', tone: 'blue', tag: 'factor' }],
      },
      {
        label: '2. Verify Modulo 7 and Modulo 3 via FLT [*]',
        math: [
          'n^7 \\equiv n \\pmod{7}',
          'n^3 \\equiv n \\pmod{3} \\implies n^7 = (n^3)^2 \\cdot n \\equiv n^2 \\cdot n = n^3 \\equiv n \\pmod{3}',
        ],
        note: 'Theorem 5.1(b) gives $n^7 \\equiv n \\pmod{7}$ directly and $n^3 \\equiv n \\pmod{3}$ unconditionally for every integer $n$ (whether or not $3 \\mid n$).',
        isKeyManipulation: true,
        tag: 'mod73',
        chips: [
          { text: '$n^7 \\equiv n \\pmod{7}$', tone: 'gold', tag: 'mod73' },
          { text: '$n^7 \\equiv n \\pmod{3}$', tone: 'violet', tag: 'mod73' },
        ],
      },
      {
        label: '3. Verify Modulo 2 and Merge by CRT',
        math: ['n^2 \\equiv n \\pmod{2} \\implies n^7 \\equiv n \\pmod{2} \\implies 42 \\mid (n^7 - n)'],
        note: '$n$ and $n^7$ always share the same parity. Since $2, 3, 7$ all divide $n^7 - n$ and are pairwise coprime, $42 \\mid (n^7 - n)$.',
        tag: 'merge',
        chips: [{ text: '$42 \\mid (n^7 - n)$', tone: 'green', tag: 'merge' }],
      },
    ],
    takeaway:
      'Whenever a polynomial $n^k - n$ must be divisible by a square-free product $p_1 \\cdots p_r$, verify $(p_i - 1) \\mid (k - 1)$ at each prime $p_i$ (using $n^{p_i} \\equiv n \\pmod{p_i}$) and merge via CRT.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/thm-5.1' },
    ],
  },
  {
    id: 'we-5.18',
    chapter: 5,
    badge: 'WE 5.18',
    title: 'Power Towers Modulo 100 via Euler Cascade',
    kind: 'WE',
    stage: 'Ex',
    mode: 'live',
    liveModuleId: 'euler-power-tower',
    priority: 'essential',
    page: 190,
    bookFigure: 'Fig 5.5 · Euler Power-Tower Cascade Modulo 100 for 7^(7^7)',
    statement: 'Find the last two digits of $7^{7^7}$.',
    keyIdea:
      'Compute $7^{7^7} \\bmod 100$ using Euler’s Theorem ($\\varphi(100) = 40$), and spot the period-divisor shortcut $7^4 = 2401 \\equiv 1 \\pmod{100}$ directly.',
    steps: [
      {
        label: '1. Check Coprimality & Spot Small Working Period d | φ(100) [*]',
        math: ['\\gcd(7, 100) = 1, \\quad \\varphi(100) = \\varphi(4)\\varphi(25) = 40, \\qquad 7^2 = 49, \\quad 7^4 = 49^2 = 2401 \\equiv 1 \\pmod{100}'],
        note: 'Theorem 5.10 guarantees $7^{40} \\equiv 1 \\pmod{100}$, and testing small divisors of $40$ instantly reveals the much shorter period $4 \\mid 40$ (even the full cascade $100 \\to 40 \\to 16$ collapses to mod $4$ because $7^4 \\equiv 1 \\pmod{40}$ as well!).',
        isKeyManipulation: true,
        tag: 'period',
        chips: [
          { text: '$\\varphi(100) = 40$', tone: 'blue', tag: 'period' },
          { text: '$7^4 = 2401 \\equiv 1 \\pmod{100}$', tone: 'gold', tag: 'period' },
        ],
      },
      {
        label: '2. Reduce the Upper Exponent 7^7 Modulo 4',
        math: ['7 \\equiv -1 \\pmod{4} \\implies 7^7 \\equiv (-1)^7 = -1 \\equiv 3 \\pmod{4}'],
        note: 'Because $7^4 \\equiv 1 \\pmod{100}$, the giant exponent $7^7$ only matters modulo $4$; writing $7 \\equiv -1 \\pmod{4}$ immediately reveals $7^7 = 4k + 3$ for some integer $k \\ge 1$.',
        tag: 'exp',
        chips: [{ text: '$7^7 \\equiv 3 \\pmod{4}$', tone: 'violet', tag: 'exp' }],
      },
      {
        label: '3. Lift Back to Modulo 100',
        math: ['7^{7^7} = (7^4)^k \\cdot 7^3 \\equiv 1^k \\cdot 343 \\equiv 43 \\pmod{100}'],
        note: 'Every block of $7^4$ collapses to $1 \\pmod{100}$, leaving just $7^3 = 343 \\equiv 43 \\pmod{100}$; so the last two digits of the astronomical tower $7^{7^7}$ are $43$.',
        tag: 'lift',
        chips: [{ text: 'Last two digits: $43$', tone: 'green', tag: 'lift' }],
      },
    ],
    takeaway:
      'On power-tower problems $a^{b^c} \\bmod n$, always test small divisors $d \\mid \\varphi(n)$ first: finding $7^4 \\equiv 1 \\pmod{100}$ collapses a two-level Euler cascade modulo $40 \\to 16$ into a single one-line check modulo $4$.',
    relations: [
      { kind: 'requires', target: '5/thm-5.10' },
      { kind: 'requires', target: '5/thm-5.8' },
    ],
  },
  {
    id: 'we-5.19',
    chapter: 5,
    badge: 'WE 5.19',
    title: 'Wilson Pairing of Odd Squares (Burton / Titu 104)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton / Titu 104',
    priority: 'essential',
    page: 191,
    statement:
      'Let $p$ be an odd prime. Prove that $1^2 \\cdot 3^2 \\cdot 5^2 \\cdots (p - 2)^2 \\equiv (-1)^{(p+1)/2} \\pmod{p}$.',
    keyIdea:
      'Split $(p - 1)!$ into its $(p - 1)/2$ odd factors and $(p - 1)/2$ even factors, replace each even factor $2k$ with $-(p - 2k) \\pmod{p}$ to recover a second copy of the odd factors, and invoke Theorem 5.4.',
    steps: [
      {
        label: '1. Split (p − 1)! into Odd and Even Halves',
        math: ['(p - 1)! = \\prod_{k=1}^{(p-1)/2} (2k - 1) \\cdot \\prod_{k=1}^{(p-1)/2} (2k)'],
        note: 'Because $p$ is odd, $\\{1, 2, \\dots, p - 1\\}$ splits cleanly into $(p - 1)/2$ odd integers and $(p - 1)/2$ even integers.',
        tag: 'split',
        chips: [{ text: '$(p - 1)/2$ odds $\\times$ evens', tone: 'blue', tag: 'split' }],
      },
      {
        label: '2. Flip Every Even Factor into a Negated Odd Factor [*]',
        math: ['2k \\equiv -(p - 2k) \\pmod{p} \\implies (p - 1)! \\equiv (-1)^{(p-1)/2}\\bigl(1 \\cdot 3 \\cdot 5 \\cdots (p - 2)\\bigr)^2 \\pmod{p}'],
        note: 'As $2k$ runs through $2, 4, \\dots, p - 1$, $p - 2k$ runs through the odd residues $p - 2, p - 4, \\dots, 1$ in reverse order, contributing $(p - 1)/2$ minus signs.',
        isKeyManipulation: true,
        tag: 'flip',
        chips: [{ text: '$2k \\equiv -(p - 2k) \\pmod{p}$', tone: 'gold', tag: 'flip' }],
      },
      {
        label: '3. Invoke Wilson’s Theorem & Isolate the Odd Squares',
        math: ['(p - 1)! \\equiv -1 \\pmod{p} \\implies 1^2 \\cdot 3^2 \\cdot 5^2 \\cdots (p - 2)^2 \\equiv (-1)\\cdot(-1)^{(p-1)/2} = (-1)^{(p+1)/2} \\pmod{p}'],
        note: 'Because each even factor $2k$ was rewritten as $-(p - 2k)$ modulo $p$, pulling out the $(p - 1)/2$ minus signs turns $(p - 1)! \\equiv -1$ directly into the square of the odd-factor product!',
        tag: 'wilson',
        chips: [{ text: '$\\equiv (-1)^{(p+1)/2} \\pmod{p}$', tone: 'green', tag: 'wilson' }],
      },
    ],
    takeaway:
      'Whenever a product runs over every second residue in $\\{1, \\dots, p - 1\\}$ (odds or evens), rewrite the complementary half via $x \\equiv -(p - x) \\pmod{p}$ to collapse $(p - 1)!$ into a signed square.',
    relations: [
      { kind: 'requires', target: '5/thm-5.4' },
    ],
  },
  {
    id: 'we-5.20',
    chapter: 5,
    badge: 'WE 5.20',
    title: 'Euler–CRT Reciprocal Identity (Titu 104 / Burton)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 / Burton',
    priority: 'essential',
    page: 192,
    statement:
      'Let $m$ and $n$ be relatively prime positive integers ($\\gcd(m, n) = 1$). Prove that $m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 1 \\pmod{mn}$.',
    keyIdea:
      'Evaluate $S = m^{\\varphi(n)} + n^{\\varphi(m)}$ separately modulo $m$ and modulo $n$ via Theorem 5.10, then combine via Theorem 4.7.',
    steps: [
      {
        label: '1. Apply Euler’s Theorem in Both Directions',
        math: ['\\gcd(m, n) = 1 \\implies m^{\\varphi(n)} \\equiv 1 \\pmod{n} \\quad\\text{and}\\quad n^{\\varphi(m)} \\equiv 1 \\pmod{m}'],
        note: 'Because $m$ and $n$ are coprime, Theorem 5.10 applies symmetrically to both $m \\bmod n$ and $n \\bmod m$.',
        tag: 'euler',
        chips: [
          { text: '$m^{\\varphi(n)} \\equiv 1 \\pmod{n}$', tone: 'blue', tag: 'euler' },
          { text: '$n^{\\varphi(m)} \\equiv 1 \\pmod{m}$', tone: 'gold', tag: 'euler' },
        ],
      },
      {
        label: '2. Project S = m^φ(n) + n^φ(m) Modulo m and Modulo n [*]',
        math: [
          'S = m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 0 + 1 = 1 \\pmod{m} \\qquad (\\varphi(n) \\ge 1 \\implies m \\mid m^{\\varphi(n)})',
          'S = m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 1 + 0 = 1 \\pmod{n} \\qquad (\\varphi(m) \\ge 1 \\implies n \\mid n^{\\varphi(m)})',
        ],
        note: 'Modulo $m$, the first term vanishes and the second equals $1$; modulo $n$, the second vanishes and the first equals $1$.',
        isKeyManipulation: true,
        tag: 'proj',
        chips: [{ text: 'Orthogonal CRT projection', tone: 'violet', tag: 'proj' }],
      },
      {
        label: '3. Merge Modulo mn via Coprimality',
        math: ['m \\mid (S - 1),\\; n \\mid (S - 1),\\; \\gcd(m, n) = 1 \\implies mn \\mid (S - 1) \\implies m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 1 \\pmod{mn}'],
        note: 'Once we see $S \\equiv 1 \\pmod m$ and $S \\equiv 1 \\pmod n$ separately, coprimality $\\gcd(m, n) = 1$ glues both congruences together into $S \\equiv 1 \\pmod{mn}$ in a single stroke!',
        tag: 'merge',
        chips: [{ text: '$m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 1 \\pmod{mn}$', tone: 'green', tag: 'merge' }],
      },
    ],
    takeaway:
      'An expression of the form $A + B$ with $m \\mid A$ and $n \\mid B$ ($\\gcd(m, n) = 1$) behaves like an orthogonal CRT projection: modulo $m$ only $B$ survives, and modulo $n$ only $A$ survives.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/thm-5.10' },
    ],
  },
  {
    id: 'we-5.21',
    chapter: 5,
    badge: 'WE 5.21',
    title: 'Non-Coprime Euler Reduction',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    page: 192,
    statement: 'Find the last two digits of $6^{2025}$.',
    keyIdea:
      'Since $\\gcd(6, 100) = 2 > 1$, Euler’s Theorem does not apply directly modulo $100$: solve either by CRT splitting into $4 \\cdot 25$ or by the universal shifted reduction of Lemma 5.15.',
    steps: [
      {
        label: '1. Split Modulo 100 into Coprime Factors 4 and 25',
        math: ['2025 \\ge 2 \\implies 4 \\mid 6^{2025} \\implies 6^{2025} \\equiv 0 \\pmod{4}'],
        note: 'Because $6 = 2 \\cdot 3$ already carries one factor of $2$, raising $6$ to any power $k \\ge 2$ automatically brings in $2^2 = 4$, giving $6^{2025} \\equiv 0 \\pmod 4$ with zero computation!',
        tag: 'mod4',
        chips: [{ text: '$6^{2025} \\equiv 0 \\pmod{4}$', tone: 'blue', tag: 'mod4' }],
      },
      {
        label: '2. Apply Euler’s Theorem Modulo 25 [*]',
        math: [
          '\\gcd(6, 25) = 1,\\; \\varphi(25) = 20 \\implies 6^{2025} \\equiv 6^{2025 \\bmod 20} = 6^5 \\pmod{25}',
          '6^2 = 36 \\equiv 11,\\; 6^4 \\equiv 121 \\equiv -4 \\implies 6^5 \\equiv (-4) \\cdot 6 = -24 \\equiv 1 \\pmod{25}',
        ],
        note: 'Reducing the exponent modulo $\\varphi(25) = 20$ collapses $6^{2025}$ to $6^5 \\equiv 1 \\pmod{25}$.',
        isKeyManipulation: true,
        tag: 'mod25',
        chips: [{ text: '$6^{2025} \\equiv 1 \\pmod{25}$', tone: 'gold', tag: 'mod25' }],
      },
      {
        label: '3. Recombine via CRT Modulo 100',
        math: ['x \\equiv 0 \\pmod{4},\\; x \\equiv 1 \\pmod{25} \\implies x \\equiv 76 \\pmod{100}'],
        note: 'Among $1, 26, 51, 76 \\pmod{100}$, the unique multiple of $4$ is $76$. Thus the last two digits of $6^{2025}$ are $76$.',
        tag: 'crt',
        chips: [{ text: 'Last two digits: $76$', tone: 'green', tag: 'crt' }],
      },
    ],
    altSolutions: [
      {
        title: 'Universal Shifted Reduction (Lemma 5.15)',
        summary: 'Apply a^k ≡ a^(φ(n) + (k mod φ(n))) (mod n) directly modulo 100 and exploit idempotence 76² ≡ 76 (mod 100).',
        steps: [
          {
            label: '1. Shift Exponent by +φ(100) = +40 via Lemma 5.15',
            math: ['\\varphi(100) = 40,\\; 2025 \\ge 40,\\; 2025 \\equiv 25 \\pmod{40} \\implies 6^{2025} \\equiv 6^{40 + 25} = 6^{65} \\pmod{100}'],
            note: 'Lemma 5.15 guarantees $6^{2025} \\equiv 6^{65} \\pmod{100}$ without ever needing to split into $4$ and $25$.',
            isKeyManipulation: true,
            tag: 'shift',
            chips: [{ text: '$6^{2025} \\equiv 6^{65} \\pmod{100}$', tone: 'blue', tag: 'shift' }],
          },
          {
            label: '2. Collapse via Idempotence of 76 Modulo 100',
            math: ['6^5 = 7776 \\equiv 76 \\pmod{100}, \\quad 76^2 = 5776 \\equiv 76 \\pmod{100} \\implies 6^{65} = (6^5)^{13} \\equiv 76^{13} \\equiv 76 \\pmod{100}'],
            note: 'Because $4 \\mid 76$ and $76 \\equiv 1 \\pmod{25}$, $76$ is an idempotent modulo $100$, collapsing $76^{13}$ instantly to $76$.',
            tag: 'idemp',
            chips: [{ text: '$76^m \\equiv 76 \\pmod{100}$', tone: 'green', tag: 'idemp' }],
          },
        ],
      },
    ],
    takeaway:
      'Whenever $\\gcd(a, n) > 1$, split $n$ into coprime prime powers via CRT or shift the reduced exponent by $+\\varphi(n)$ (Lemma 5.15); for last two digits of even powers, $76$ is idempotent (mod $100$) because $4 \\mid 76$ and $76 \\equiv 1 \\pmod{25}$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/lem-5.15' },
      { kind: 'requires', target: '5/thm-5.10' },
    ],
  },
  {
    id: 'we-5.22',
    chapter: 5,
    badge: 'WE 5.22',
    title: "Lucas's Theorem Computations",
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    page: 193,
    statement:
      'Compute: (a) $\\binom{2026}{1013} \\bmod 3$; (b) $\\binom{1000}{400} \\bmod 7$; (c) all integers $n \\ge 0$ for which every binomial coefficient $\\binom{n}{k}$ ($0 \\le k \\le n$) is odd.',
    keyIdea:
      'Expand both arguments in base $p$ and apply Lucas’s Theorem (Theorem 5.13) digit-by-digit; for (c), test $k = 2^j$ to detect any $0$-bit in the binary expansion of $n$.',
    steps: [
      {
        label: '1. Part (a): Base-3 Expansion Detects Units-Digit Kill',
        math: [
          '2026 = (2210001)_3, \\qquad 1013 = (1101112)_3',
          'm_0 = 2 > 1 = n_0 \\implies \\binom{1}{2} = 0 \\implies \\binom{2026}{1013} \\equiv 0 \\pmod{3}',
        ],
        note: 'One single digit mismatch ($m_0 = 2 > n_0 = 1$) kills the entire binomial coefficient modulo $3$ immediately.',
        tag: 'parta',
        chips: [{ text: '$\\binom{2026}{1013} \\equiv 0 \\pmod{3}$', tone: 'red', tag: 'parta' }],
      },
      {
        label: '2. Part (b): Base-7 Digit Product',
        math: [
          '1000 = 2\\cdot 343 + 6\\cdot 49 + 2\\cdot 7 + 6 = (2626)_7, \\qquad 400 = (1111)_7',
          '\\binom{1000}{400} \\equiv \\binom{2}{1}\\binom{6}{1}\\binom{2}{1}\\binom{6}{1} = 2 \\cdot 6 \\cdot 2 \\cdot 6 = 144 \\equiv 4 \\pmod{7}',
        ],
        note: 'Every digit of $400$ in base $7$ is $1$, turning Theorem 5.13 into the product of the base-$7$ digits of $1000$.',
        tag: 'partb',
        chips: [{ text: '$\\binom{1000}{400} \\equiv 4 \\pmod{7}$', tone: 'blue', tag: 'partb' }],
      },
      {
        label: '3. Part (c): Solid-Odd Pascal Rows Characterization [*]',
        math: ['\\binom{n}{k} \\equiv 1 \\pmod{2} \\; (\\forall\\, 0 \\le k \\le n) \\iff n_i = 1 \\; (\\forall\\, i) \\iff n = 2^m - 1 \\; (m \\ge 0)'],
        note: 'If $n$ had any zero binary digit $n_j = 0$, choosing $k = 2^j \\le n$ forces $k_j = 1 > 0 = n_j$, making $\\binom{n}{2^j}$ even. Conversely, if all bits of $n$ are $1$ (or $n = 0$), every $k \\le n$ satisfies $k_i \\le 1 = n_i$, so every entry in row $n$ is odd.',
        isKeyManipulation: true,
        tag: 'partc',
        chips: [{ text: 'Solid odd rows: $n = 2^m - 1$', tone: 'green', tag: 'partc' }],
      },
    ],
    takeaway:
      'In base $p$, a single digit mismatch $m_i > n_i$ immediately kills $\\binom{n}{m} \\bmod p$; for $p = 2$, testing $k = 2^j$ detects every $0$-bit of $n$, proving solid-odd Pascal rows occur exclusively at $n = 2^m - 1$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
      { kind: 'requires', target: '5/thm-5.13' },
      { kind: 'appliesTo', target: '5/l1.4' },
      { kind: 'appliesTo', target: '5/l2.10' },
    ],
  },
  {
    id: 'we-5.23',
    chapter: 5,
    badge: 'WE 5.23',
    title: 'The Smallest-Prime-Factor Lock (Titu 104 / Classic Olympiad)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 / Classic Olympiad',
    priority: 'essential',
    page: 194,
    statement: 'Prove that no integer $n > 1$ divides $2^n - 1$.',
    keyIdea:
      'Take the smallest prime factor $p$ of $n$: minimality guarantees $\\gcd(n, p - 1) = 1$, allowing Bézout’s identity to merge $2^n \\equiv 1 \\pmod{p}$ and $2^{p-1} \\equiv 1 \\pmod{p}$ into the impossibility $2^1 \\equiv 1 \\pmod{p}$.',
    steps: [
      {
        label: '1. Select the Smallest Prime Factor p | n',
        math: ['n \\mid (2^n - 1) \\implies n \\text{ odd}, \\quad p = \\min\\{q \\text{ prime} : q \\mid n\\} \\ge 3 \\implies 2^n \\equiv 1 \\pmod{p}, \\quad 2^{p-1} \\equiv 1 \\pmod{p}'],
        note: 'Because $2^n - 1$ is odd, $n$ must be odd so $p \\ge 3$; Theorem 5.1(a) gives the second congruence $2^{p-1} \\equiv 1 \\pmod{p}$.',
        tag: 'minp',
        chips: [
          { text: '$2^n \\equiv 1 \\pmod{p}$', tone: 'blue', tag: 'minp' },
          { text: '$2^{p-1} \\equiv 1 \\pmod{p}$', tone: 'gold', tag: 'minp' },
        ],
      },
      {
        label: '2. Intersect Exponents n and p − 1 via Bézout [*]',
        math: [
          'd = \\gcd(n, p - 1) = nx - (p - 1)y \\quad (x, y \\in \\mathbb{Z}_{>0})',
          '2^d \\cdot (2^{p-1})^y = 2^{nx} = (2^n)^x \\equiv 1^x = 1 \\pmod{p} \\implies 2^d \\equiv 1 \\pmod{p}',
        ],
        note: 'Shift Bézout’s solution (Theorem 1.7) to positive $x, y$; since $2^{p-1} \\equiv 1 \\pmod{p}$, we lock the exponent down to $d = \\gcd(n, p - 1)$.',
        isKeyManipulation: true,
        tag: 'bezout',
        chips: [{ text: '$2^{\\gcd(n, p - 1)} \\equiv 1 \\pmod{p}$', tone: 'violet', tag: 'bezout' }],
      },
      {
        label: '3. Minimality of p Forces gcd(n, p − 1) = 1 (Contradiction)',
        math: ['q \\mid n \\implies q \\ge p > p - 1 \\implies q \\nmid (p - 1) \\implies d = 1 \\implies 2^1 \\equiv 1 \\pmod{p} \\; (\\text{contra.})'],
        note: 'No prime divisor of $n$ can divide $p - 1$, forcing $d = 1$ and $p \\mid (2 - 1) = 1$, impossible. Hence $n \\nmid (2^n - 1)$ for all $n > 1$.',
        tag: 'contra',
        chips: [{ text: '$d = 1 \\implies p \\mid 1$ (contra.)', tone: 'red', tag: 'contra' }],
      },
    ],
    takeaway:
      'Whenever a problem asserts $n \\mid (a^n - 1)$ or $n \\mid (a^n + 1)$, immediately choose the smallest prime divisor $p \\mid n$: because no prime dividing $n$ can divide $p - 1$, $\\gcd(n, p - 1) = 1$ locks the common exponent down to $1$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.7' },
      { kind: 'requires', target: '5/thm-5.1' },
      { kind: 'appliesTo', target: '5/l2.9' },
    ],
  },
  {
    id: 'l1.1',
    chapter: 5,
    badge: 'L1.1',
    title: 'Simultaneous FLT Exponent Reduction',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    page: 194,
    statement: 'Find the remainder when $2^{1000} + 3^{1000}$ is divided by $13$.',
    keyIdea:
      'Reduce the exponents modulo $p - 1 = 12$ via Theorem 5.1, and watch for the smaller working period $3^3 = 27 \\equiv 1 \\pmod{13}$.',
    steps: [
      {
        label: '1. Find Working Periods Modulo 13',
        math: ['2^{12} \\equiv 1 \\pmod{13}, \\qquad 3^{12} \\equiv 1 \\pmod{13}, \\qquad 3^3 = 27 = 2 \\cdot 13 + 1 \\equiv 1 \\pmod{13}'],
        note: 'Since $13$ is prime and coprime to $2$ and $3$, Theorem 5.1(a) gives period $12$, while checking small divisors reveals $3^3 \\equiv 1 \\pmod{13}$.',
        tag: 'periods',
        chips: [
          { text: '$2^{12} \\equiv 1 \\pmod{13}$', tone: 'blue', tag: 'periods' },
          { text: '$3^3 \\equiv 1 \\pmod{13}$', tone: 'gold', tag: 'periods' },
        ],
      },
      {
        label: '2. Collapse Both Powers via Division of 1000',
        math: [
          '1000 = 83 \\cdot 12 + 4 \\implies 2^{1000} = (2^{12})^{83} \\cdot 2^4 \\equiv 16 \\equiv 3 \\pmod{13}',
          '1000 = 333 \\cdot 3 + 1 \\implies 3^{1000} = (3^3)^{333} \\cdot 3^1 \\equiv 3 \\pmod{13}',
        ],
        note: 'While FLT gives period $12$, spotting the mini-cycle $3^3 = 27 \\equiv 1 \\pmod{13}$ shrinks the exponent modulo $3$ instead, turning $3^{1000}$ into $3^1 = 3$ in one mental beat.',
        isKeyManipulation: true,
        tag: 'collapse',
        chips: [
          { text: '$2^{1000} \\equiv 3$', tone: 'violet', tag: 'collapse' },
          { text: '$3^{1000} \\equiv 3$', tone: 'violet', tag: 'collapse' },
        ],
      },
      {
        label: '3. Sum the Residues Modulo 13',
        math: ['2^{1000} + 3^{1000} \\equiv 3 + 3 = 6 \\pmod{13}'],
        note: 'Both astronomical powers reduced to the tiny residue $3 \\pmod{13}$, so $2^{1000} + 3^{1000} \\equiv 3 + 3 = 6 \\pmod{13}$, giving remainder $6$ without multiplying past $27$.',
        tag: 'sum',
        chips: [{ text: 'Remainder $= 6$', tone: 'green', tag: 'sum' }],
      },
    ],
    takeaway:
      'Before grinding out $3^4 \\bmod 13$, check small factors of $p - 1 = 12$: spotting $3^3 \\equiv 1 \\pmod{13}$ reduces $3^{1000}$ modulo $3$ in one mental step.',
    relations: [
      { kind: 'requires', target: '5/thm-5.1' },
      { kind: 'motivates', target: '5/l2.1' },
    ],
  },
  {
    id: 'l1.2',
    chapter: 5,
    badge: 'L1.2',
    title: "Stepping Backward from Wilson's Theorem",
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 195,
    statement: 'Find the remainder when $15! + 16! + 17!$ is divided by $19$.',
    keyIdea:
      'Factor out $15!$, anchor $15! \\pmod{19}$ directly from Wilson’s Theorem ($18! \\equiv -1 \\pmod{19}$, Theorem 5.4), and use small negative residues.',
    steps: [
      {
        label: '1. Factor Out 15! Using Small Negative Residues',
        math: ['15! + 16! + 17! = 15!(1 + 16 + 16 \\cdot 17) \\equiv 15!\\bigl(1 - 3 + (-3)(-2)\\bigr) = 4 \\cdot 15! \\pmod{19}'],
        note: 'Replacing $16 \\equiv -3$ and $17 \\equiv -2 \\pmod{19}$ shrinks the bracket immediately to $1 - 3 + 6 = 4$.',
        tag: 'factor',
        chips: [{ text: '$\\equiv 4 \\cdot 15! \\pmod{19}$', tone: 'blue', tag: 'factor' }],
      },
      {
        label: '2. Step Backward from 18! ≡ −1 (mod 19) [*]',
        math: ['15! \\cdot (-3)(-2)(-1) \\equiv 18! \\equiv -1 \\pmod{19} \\implies -6 \\cdot 15! \\equiv -1 \\implies 6 \\cdot 15! \\equiv 1 \\pmod{19}'],
        note: 'Since $6 \\cdot (-3) = -18 \\equiv 1 \\pmod{19}$, multiplying both sides by $-3$ gives $15! \\equiv -3 \\pmod{19}$.',
        isKeyManipulation: true,
        tag: 'backstep',
        chips: [{ text: '$15! \\equiv -3 \\pmod{19}$', tone: 'gold', tag: 'backstep' }],
      },
      {
        label: '3. Substitute and Reduce Modulo 19',
        math: ['15! + 16! + 17! \\equiv 4 \\cdot (-3) = -12 \\equiv 7 \\pmod{19}'],
        note: 'Multiplying the reduced bracket $1 + 16 + 16 \\cdot 17 \\equiv 4$ by the factorial $15! \\equiv -3 \\pmod{19}$ gives $-12$, and adding $19$ brings it into $[0, 18]$ as remainder $7$.',
        tag: 'final',
        chips: [{ text: 'Remainder $= 7$', tone: 'green', tag: 'final' }],
      },
    ],
    takeaway:
      'Always factor $(p - k)!$ out of linear factorial sums near $p$, then compute $(p - k)! \\pmod{p}$ in one step from $(p - 1)! \\equiv -1 \\pmod{p}$ using small negative residues.',
    relations: [
      { kind: 'requires', target: '5/thm-5.4' },
    ],
  },
  {
    id: 'l1.3',
    chapter: 5,
    badge: 'L1.3',
    title: 'Totient Equation φ(n) = 12',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    page: 195,
    statement: 'Find all positive integers $n$ such that $\\varphi(n) = 12$.',
    keyIdea:
      'Use the multiplicativity formula $\\varphi(\\prod p_i^{e_i}) = \\prod p_i^{e_i - 1}(p_i - 1) = 12$ (Theorem 5.8), restricting odd primes via $(p_i - 1) \\mid 12$ and branching downward from the largest odd prime.',
    steps: [
      {
        label: '1. Bound Candidate Odd Primes and Exponents',
        math: ['(p_i - 1) \\mid 12 \\implies p_i - 1 \\in \\{2, 4, 6, 12\\} \\implies p_i \\in \\{3, 5, 7, 13\\}'],
        note: 'Write $n = 2^a \\prod p_i^{e_i}$. If $p_i^2 \\mid n$, then $p_i \\mid \\varphi(n) = 12$, which restricts higher odd powers solely to $p_i = 3$ with $e_i \\le 2$ (as $\\varphi(27) = 18 > 12$).',
        isKeyManipulation: true,
        tag: 'cands',
        chips: [{ text: 'Odd primes $\\subseteq \\{3, 5, 7, 13\\}$', tone: 'blue', tag: 'cands' }],
      },
      {
        label: '2. Branch by Largest Odd Prime: 13, 7, and 5',
        math: [
          '13 \\mid n: \\quad \\varphi(n/13) = 1 \\implies n/13 \\in \\{1, 2\\} \\implies n \\in \\{13, 26\\}',
          '7 \\mid n\\; (13 \\nmid n): \\quad \\varphi(n/7) = 2 \\implies n/7 \\in \\{3, 4, 6\\} \\implies n \\in \\{21, 28, 42\\}',
          '5 \\mid n\\; (7, 13 \\nmid n): \\quad \\varphi(n/5) = 3 \\; (\\text{impossible, since } \\varphi(m) \\text{ is even for } m \\ge 3)',
        ],
        note: 'Parity of $\\varphi(m)$ instantly prunes the entire $5 \\mid n$ branch without checking a single divisor.',
        tag: 'branch1',
        chips: [
          { text: '$13 \\mid n \\to 13, 26$', tone: 'gold', tag: 'branch1' },
          { text: '$7 \\mid n \\to 21, 28, 42$', tone: 'gold', tag: 'branch1' },
        ],
      },
      {
        label: '3. Branch on {2, 3}-Smooth Integers & Collect All 6 Solutions',
        math: [
          '9 \\mid n \\implies \\varphi(9) = 6 \\implies \\varphi(2^a) = 2 \\implies a = 2 \\implies n = 36',
          'n \\in \\{13,\\; 21,\\; 26,\\; 28,\\; 36,\\; 42\\}',
        ],
        note: 'If $3 \\parallel n$, $\\varphi(2^a) = 6$ fails (not a power of $2$); if $3 \\nmid n$, $\\varphi(2^a) = 12$ also fails. Collecting all branches yields exactly $6$ solutions.',
        tag: 'collect',
        chips: [{ text: '$n \\in \\{13, 21, 26, 28, 36, 42\\}$', tone: 'green', tag: 'collect' }],
      },
    ],
    takeaway:
      'To solve $\\varphi(n) = M$, list all primes $p$ with $(p - 1) \\mid M$, bound exponents $e \\ge 2$ via $p^{e-1} \\mid M$, and branch downward from the largest candidate odd prime (using $\\varphi(m)$ even for $m \\ge 3$ to prune immediately).',
    relations: [
      { kind: 'requires', target: '5/lem-5.7' },
      { kind: 'requires', target: '5/thm-5.8' },
    ],
  },
  {
    id: 'l1.4',
    chapter: 5,
    badge: 'L1.4',
    title: 'Units Digit of a Huge Binomial Coefficient',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 196,
    statement:
      'Using Lucas’s Theorem and the Chinese Remainder Theorem, find the units digit of $\\binom{2024}{1387}$.',
    keyIdea:
      'Apply Lucas’s Theorem (Theorem 5.13) modulo $2$ and modulo $5$, then reconstruct the residue modulo $10$ via Theorem 4.7.',
    steps: [
      {
        label: '1. Compute Modulo 2 via Binary Expansions',
        math: [
          '2024 = (11111101000)_2, \\qquad 1387 = (10101101011)_2',
          'n_0 = 0 < 1 = m_0 \\implies \\binom{0}{1} = 0 \\implies \\binom{2024}{1387} \\equiv 0 \\pmod{2}',
        ],
        note: 'At both the $2^0$ and $2^1$ places, $1387$ has bit $1$ while $2024$ has bit $0$, so Theorem 5.13 gives $0 \\pmod{2}$ immediately.',
        tag: 'mod2',
        chips: [{ text: '$\\binom{2024}{1387} \\equiv 0 \\pmod{2}$', tone: 'blue', tag: 'mod2' }],
      },
      {
        label: '2. Compute Modulo 5 via Base-5 Expansions [*]',
        math: [
          '2024 = (31044)_5, \\qquad 1387 = (21022)_5',
          '\\binom{2024}{1387} \\equiv \\binom{3}{2}\\binom{1}{1}\\binom{0}{0}\\binom{4}{2}\\binom{4}{2} = 3 \\cdot 1 \\cdot 1 \\cdot 6 \\cdot 6 = 108 \\equiv 3 \\pmod{5}',
        ],
        note: 'Converting both numbers to base $5$ (using $5^4 = 625, 5^3 = 125, 5^2 = 25$) lets Lucas\'s Theorem replace one gigantic binomial coefficient with five tiny single-digit binomials!',
        isKeyManipulation: true,
        tag: 'mod5',
        chips: [{ text: '$\\binom{2024}{1387} \\equiv 3 \\pmod{5}$', tone: 'gold', tag: 'mod5' }],
      },
      {
        label: '3. Merge Modulo 10 via CRT',
        math: ['x \\equiv 0 \\pmod{2},\\; x \\equiv 3 \\pmod{5} \\implies x \\equiv 8 \\pmod{10}'],
        note: 'The unique even residue modulo $10$ congruent to $3 \\pmod{5}$ is $8$. Hence the units digit is $8$.',
        tag: 'crt10',
        chips: [{ text: 'Units digit $= 8$', tone: 'green', tag: 'crt10' }],
      },
    ],
    takeaway:
      'Because $10 = 2 \\cdot 5$ is square-free, finding the last decimal digit of any binomial coefficient reduces cleanly to two independent base-$p$ Lucas calculations (mod $2$ and mod $5$) merged by CRT.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/thm-5.13' },
    ],
  },
  {
    id: 'l1.5',
    chapter: 5,
    badge: 'L1.5',
    title: 'Verifying and Ruling Out Carmichael Numbers',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 197,
    statement:
      'Verify that $561 = 3 \\cdot 11 \\cdot 17$, $1729 = 7 \\cdot 13 \\cdot 19$, and $2821 = 7 \\cdot 13 \\cdot 31$ are all Carmichael numbers, and prove that no number of the form $3p$ ($p$ prime) can be a Carmichael number.',
    keyIdea:
      'Apply Korselt’s Criterion (Theorem 5.3) directly to check square-freeness and $(p - 1) \\mid (n - 1)$, then divide $3p - 1 = 3(p - 1) + 2$ to kill $n = 3p$.',
    steps: [
      {
        label: '1. Verify Square-Freeness & Korselt Divisibility for 561, 1729, 2821',
        math: [
          '561 - 1 = 560 = 2 \\cdot 280 = 10 \\cdot 56 = 16 \\cdot 35',
          '1729 - 1 = 1728 = 6 \\cdot 288 = 12 \\cdot 144 = 18 \\cdot 96',
          '2821 - 1 = 2820 = 6 \\cdot 470 = 12 \\cdot 235 = 30 \\cdot 94',
        ],
        note: 'Each number is composite and square-free (product of three distinct primes), and every $(p_i - 1)$ divides $n - 1$. By Theorem 5.3, all three are Carmichael numbers.',
        tag: 'verify',
        chips: [{ text: '561, 1729, 2821 pass Korselt', tone: 'blue', tag: 'verify' }],
      },
      {
        label: '2. Collapse Korselt’s Condition on n = 3p [*]',
        math: ['(p - 1) \\mid (3p - 1) = 3(p - 1) + 2 \\implies (p - 1) \\mid 2 \\implies p - 1 \\in \\{1, 2\\}'],
        note: 'By Theorem 5.3, any Carmichael number $n = 3p$ must satisfy $(p - 1) \\mid (3p - 1)$, restricting candidate primes to $p \\in \\{2, 3\\}$.',
        isKeyManipulation: true,
        tag: 'kill3p',
        chips: [{ text: '$(p - 1) \\mid 2 \\implies p \\in \\{2, 3\\}$', tone: 'gold', tag: 'kill3p' }],
      },
      {
        label: '3. Eliminate Both Remaining Candidates p = 2 and p = 3',
        math: ['p = 3 \\implies 3p = 9 \\text{ (not square-free: } 3^2 \\mid 9,\\text{ and } 2^8 \\equiv 4 \\not\\equiv 1 \\pmod{9}\\text{)}; \\qquad p = 2 \\implies 3p = 6 \\text{ (even, } 2 \\nmid 5\\text{)}'],
        note: 'Neither $6$ nor $9$ is Carmichael, proving no integer of the form $3p$ is Carmichael (mirroring the general rule that every Carmichael number has $\\ge 3$ prime factors).',
        tag: 'elim',
        chips: [{ text: 'No $3p$ is Carmichael', tone: 'green', tag: 'elim' }],
      },
    ],
    takeaway:
      'When testing candidate Carmichael families $kp$, divide $kp - 1$ by $p - 1$ as $k(p - 1) + (k - 1)$: Korselt’s condition $(p - 1) \\mid (kp - 1)$ instantaneously collapses to $(p - 1) \\mid (k - 1)$.',
    relations: [
      { kind: 'requires', target: '5/def-5.2' },
      { kind: 'requires', target: '5/thm-5.3' },
    ],
  },
];
