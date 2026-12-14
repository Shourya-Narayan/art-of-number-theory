import type { ProofItemData } from './types';

export const CH04_PROBLEM_ITEMS: ProofItemData[] = [
  {
    id: 'l2.1',
    chapter: 4,
    badge: 'L2.1',
    title: 'CMI 2021, Problem A2',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2021, Problem A2',
    isPyq: true,
    priority: 'essential',
    page: 158,
    statement:
      'If $p$ is a prime number, which of the following are true? (a) For every prime $p$, $p^2 - p$ is divisible by $3$. (b) For every prime $p > 3$, exactly $p - 1$ or $p + 1$ is divisible by $6$. (c) For every prime $p > 3$, $p^2 - 1$ is divisible by $24$. (d) For every prime $p > 3$, one of $p + 1$, $p + 3$ and $p + 5$ is divisible by $8$.',
    keyIdea:
      'Test small primes ($p = 2$) on (a), use $\\gcd(p, 6) = 1 \\implies p \\equiv \\pm 1 \\pmod{6}$ for (b) and CRT on $\\bmod 3$ and $\\bmod 8$ for (c), and refute (d) with any prime $p \\equiv 1 \\pmod{8}$ such as $p = 17$.',
    steps: [
      {
        label: '1. Evaluate Statement (a): Counterexample p = 2',
        math: ['p = 2 \\implies p^2 - p = 2, \\qquad 3 \\nmid 2 \\implies \\text{(a) FALSE}'],
        note: 'Whenever a statement says "for every prime $p$", immediately test the two special small primes $p = 2$ and $p = 3$: here $p = 2$ gives $2^2 - 2 = 2$, which is not divisible by $3$, killing (a) in two seconds!',
        tag: 'parta',
        chips: [{ text: '$p = 2$ refutes (a)', tone: 'red', tag: 'parta' }],
      },
      {
        label: '2. Evaluate Statement (b): Reduced Residues Modulo 6',
        math: ['p > 3 \\implies \\gcd(p, 6) = 1 \\implies p \\equiv 1 \\text{ or } -1 \\pmod{6}'],
        note: 'If $p \\equiv 1 \\pmod{6}$, then $6 \\mid (p - 1)$ while $p + 1 \\equiv 2 \\not\\equiv 0 \\pmod{6}$; if $p \\equiv -1 \\pmod{6}$, then $6 \\mid (p + 1)$ while $p - 1 \\equiv -2 \\not\\equiv 0 \\pmod{6}$. Thus (b) is TRUE.',
        tag: 'partb',
        chips: [{ text: '$p \\equiv \\pm 1 \\pmod{6} \\implies \\text{(b) TRUE}$', tone: 'green', tag: 'partb' }],
      },
      {
        label: '3. Evaluate Statement (c): CRT Split 24 = 3 · 8 [*]',
        math: [
          '3 \\nmid p \\implies p \\equiv \\pm 1 \\pmod{3} \\implies 3 \\mid (p^2 - 1)',
          'p \\equiv \\pm 1 \\text{ or } \\pm 3 \\pmod{8} \\implies p^2 \\equiv 1 \\pmod{8} \\implies 8 \\mid (p^2 - 1)',
          '\\gcd(3, 8) = 1 \\implies 24 \\mid (p^2 - 1) \\implies \\text{(c) TRUE}',
        ],
        note: 'Every prime $p > 3$ is simultaneously coprime to $3$ and odd, so $p^2 \\equiv 1$ modulo both $3$ and $8$, hence modulo $24$.',
        isKeyManipulation: true,
        tag: 'partc',
        chips: [{ text: '$24 \\mid (p^2 - 1) \\implies \\text{(c) TRUE}$', tone: 'gold', tag: 'partc' }],
      },
      {
        label: '4. Evaluate Statement (d): Counterexample p = 17 ≡ 1 (mod 8)',
        math: ['p = 17 > 3 \\implies (p + 1, p + 3, p + 5) = (18, 20, 22) \\equiv (2, 4, 6) \\pmod{8} \\implies \\text{(d) FALSE}'],
        note: 'If $p \\equiv 1 \\pmod 8$ (like $p = 17$), then $p + 1, p + 3, p + 5$ hit $2, 4, 6 \\pmod 8$; skipping $0 \\pmod 8$ completely! So (d) fails, leaving only (b) and (c) as true.',
        tag: 'partd',
        chips: [{ text: 'Only (b) and (c) are true', tone: 'blue', tag: 'partd' }],
      },
    ],
    takeaway:
      'Memorize the $p > 3$ prime toolkit: $p \\equiv \\pm 1 \\pmod{6}$, $p^2 \\equiv 1 \\pmod{24}$, and to test mod-$8$ claims on odd primes always probe all four reduced residue classes $p \\equiv 1, 3, 5, 7 \\pmod{8}$ (especially $p = 17 \\equiv 1 \\pmod{8}$).',
    relations: [
      { kind: 'requires', target: '4/def-4.4' },
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
  {
    id: 'l2.2',
    chapter: 4,
    badge: 'L2.2',
    title: 'CMI 2020, Problem A10',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2020, Problem A10',
    isPyq: true,
    priority: 'essential',
    page: 159,
    statement:
      'Find positive integers $a, b, c \\le 475$ such that: $a \\equiv 0 \\pmod{25}$, $a \\equiv 1 \\pmod{19}$; $b \\equiv 1 \\pmod{25}$, $b \\equiv 0 \\pmod{19}$; $c \\equiv 10 \\pmod{25}$, $c \\equiv 4 \\pmod{19}$.',
    keyIdea:
      'Spot $475 = 25 \\cdot 19$: $a$ and $b$ are literally the orthogonal CRT idempotents (Theorem 4.7) satisfying $a + b \\equiv 1 \\pmod{475}$, and $c \\equiv 10b + 4a \\pmod{475}$.',
    steps: [
      {
        label: '1. Find Idempotent a = e₁₉ Directly',
        math: [
          '25 \\cdot 19 = 475, \\qquad a = 25k \\equiv 1 \\pmod{19} \\iff 6k \\equiv 1 \\pmod{19}',
          '6 \\cdot (-3) = -18 \\equiv 1 \\pmod{19} \\implies k \\equiv -3 \\equiv 16 \\pmod{19} \\implies a = 25 \\cdot 16 = 400',
        ],
        note: 'Solving $6k \\equiv 1 \\pmod{19}$ gives $k \\equiv -3 \\equiv 16$, so $a = 25 \\cdot 16 = 400$ hits $1 \\pmod{19}$ and $0 \\pmod{25}$ simultaneously (quick check: $400 = 21\\cdot 19 + 1$).',
        tag: 'finda',
        chips: [{ text: '$a = 400$', tone: 'blue', tag: 'finda' }],
      },
      {
        label: '2. Obtain b = e₂₅ Instantly via Idempotent Complementarity [*]',
        math: ['a + b \\equiv 1 \\pmod{25} \\text{ and } a + b \\equiv 1 \\pmod{19} \\implies a + b \\equiv 1 \\pmod{475} \\implies b = 476 - 400 = 76'],
        note: 'No second modular inversion is needed! Check: $76 = 4 \\cdot 19 \\equiv 0 \\pmod{19}$ and $76 = 3 \\cdot 25 + 1 \\equiv 1 \\pmod{25}$.',
        isKeyManipulation: true,
        tag: 'findb',
        chips: [
          { text: '$e_1 + e_2 = m_1 m_2 + 1$', tone: 'gold', tag: 'findb' },
          { text: '$b = 76$', tone: 'green', tag: 'findb' },
        ],
      },
      {
        label: '3. Reconstruct c from Orthogonal Idempotents',
        math: ['c \\equiv 10b + 4a = 10(76) + 4(400) = 760 + 1600 = 2360 = 4 \\cdot 475 + 460 \\equiv 460 \\pmod{475}'],
        note: 'Check: $460 = 18 \\cdot 25 + 10$ and $460 = 24 \\cdot 19 + 4$. Thus $(a, b, c) = (400, 76, 460)$.',
        tag: 'findc',
        chips: [{ text: '$(a, b, c) = (400, 76, 460)$', tone: 'violet', tag: 'findc' }],
      },
    ],
    altSolutions: [
      {
        title: 'Zero-4-Digit Reconstruction for c',
        summary: 'Replace $a = 400$ by its tiny negative residue $-75 \\pmod{475}$ to compute $c$ in one line.',
        steps: [
          {
            label: '1. Shift a to Its Smallest-Magnitude Residue',
            math: ['a = 400 = 475 - 75 \\equiv -75 \\pmod{475}'],
            note: 'Working with negative residues modulo $475$ shrinks $4 \\cdot 400 = 1600$ down to $4(-75) = -300$.',
            tag: 'negres',
            chips: [{ text: '$400 \\equiv -75 \\pmod{475}$', tone: 'blue', tag: 'negres' }],
          },
          {
            label: '2. One-Line Evaluation of c',
            math: ['c \\equiv 10(76) + 4(-75) = 760 - 300 = 460 \\pmod{475}'],
            note: 'Because our Bézout anchors $76$ and $-75$ act like switches ($1$ on one modulus, $0$ on the other), plugging in $10$ and $4$ lands straight on $460 \\in [1, 475]$ with zero long division.',
            isKeyManipulation: true,
            tag: 'oneline',
            chips: [{ text: '$760 - 300 = 460$', tone: 'green', tag: 'oneline' }],
          },
        ],
      },
    ],
    takeaway:
      'For two coprime moduli $m_1, m_2$, once you find one CRT idempotent $e_1 \\in [1, m_1 m_2]$, get the second instantaneously from $e_1 + e_2 = m_1 m_2 + 1$, and use negative residues like $400 \\equiv -75 \\pmod{475}$ to keep arithmetic tiny.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
  {
    id: 'l2.3',
    chapter: 4,
    badge: 'L2.3',
    title: 'CMI 2010, Problem B1',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2010, Problem B1',
    isPyq: true,
    priority: 'essential',
    page: 159,
    statement:
      'Let $a_1, a_2, \\dots, a_{100}$ be $100$ positive integers. Show that for some $m, n$ with $1 \\le m \\le n \\le 100$, $\\sum_{i=m}^{n} a_i$ is divisible by $100$. Similar problem: Prove that there exists a number consisting of only $1$s and $0$s that is divisible by $3$.',
    keyIdea:
      'Apply the Contiguous Prefix-Sum Engine (Lemma 4.13(1)) to the $101$ prefix sums $S_0, S_1, \\dots, S_{100}$ modulo $100$; for the similar problem, exhibit $111 = 3 \\cdot 37$ directly (or invoke Worked Example 4.22).',
    steps: [
      {
        label: '1. Construct 101 Prefix Sums Including S₀ = 0 [*]',
        math: ['S_0 = 0, \\qquad S_k = \\sum_{i=1}^{k} a_i \\quad (1 \\le k \\le 100)'],
        note: 'Including the empty prefix sum $S_0 = 0$ creates $101$ integers to place into only $100$ residue classes modulo $100$.',
        isKeyManipulation: true,
        tag: 'prefix',
        chips: [{ text: '$101$ sums $\\to 100$ classes', tone: 'blue', tag: 'prefix' }],
      },
      {
        label: '2. Pigeonhole Collision Yields Contiguous Multiple of 100',
        math: ['\\exists\\, 0 \\le r < n \\le 100:\\; S_n \\equiv S_r \\pmod{100} \\implies \\sum_{i=r+1}^{n} a_i = S_n - S_r \\equiv 0 \\pmod{100}'],
        note: 'Because $S_n$ and $S_r$ leave the exact same remainder mod $100$, subtracting them gives the contiguous block sum $a_{r+1} + \\dots + a_n = S_n - S_r$, which is guaranteed divisible by $100$!',
        tag: 'collide',
        chips: [{ text: '$m = r + 1 \\implies 100 \\mid (S_n - S_r)$', tone: 'green', tag: 'collide' }],
      },
      {
        label: '3. Similar Problem: 0–1 Multiple of 3',
        math: ['111 = 3 \\cdot 37 \\implies 3 \\mid 111'],
        note: 'The number $111$ uses only digits $1$ and $0$ and is divisible by $3$ (more generally, WE 4.22 guarantees a $0$–$1$ multiple for every positive integer $n$ via Pigeonhole on $R_1, \\dots, R_{n+1}$).',
        tag: 'sim',
        chips: [{ text: '$111 = 3 \\cdot 37$', tone: 'gold', tag: 'sim' }],
      },
    ],
    takeaway:
      'Always include the empty prefix sum $S_0 = 0$ so that $n$ integers produce $n + 1$ prefix sums modulo $n$, guaranteeing a collision $S_q \\equiv S_p \\pmod{n}$ without a separate case for $S_k \\equiv 0 \\pmod{n}$.',
    relations: [
      { kind: 'requires', target: '4/lem-4.13' },
    ],
  },
  {
    id: 'l2.4',
    chapter: 4,
    badge: 'L2.4',
    title: 'CMI 2015, Problem B3',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2015, Problem B3',
    isPyq: true,
    priority: 'essential',
    page: 160,
    statement:
      '(a) Show that there are exactly $2$ numbers $a$ in $\\{2, 3, \\dots, 9999\\}$ for which $a^2 - a$ is divisible by $10000$. Find these values of $a$. (b) Let $n$ be a positive integer. For how many numbers $a$ in $\\{2, 3, \\dots, n^2 - 1\\}$ is $a^2 - a$ divisible by $n^2$? State your answer suitably in terms of $n$ and justify.',
    keyIdea:
      'Since $\\gcd(a, a - 1) = 1$, $p^{2e} \\mid a(a - 1)$ forces $a \\equiv 0$ or $1 \\pmod{p^{2e}}$ at every prime $p \\mid n$; Theorem 4.7 gives $2^{\\omega(n)}$ roots modulo $n^2$, leaving $2^{\\omega(n)} - 2$ in $\\{2, \\dots, n^2 - 1\\}$ for $n \\ge 2$ (and $0$ for $n = 1$).',
    steps: [
      {
        label: '1. Part (a): Split 10000 = 16 · 625 via CRT',
        math: ['16 \\mid a(a - 1) \\iff a \\equiv 0, 1 \\pmod{16}, \\qquad 625 \\mid a(a - 1) \\iff a \\equiv 0, 1 \\pmod{625}'],
        note: 'Because $\\gcd(a, a - 1) = 1$, no prime divides both $a$ and $a - 1$. Pairing $(a \\bmod 16, a \\bmod 625) \\in \\{0, 1\\}^2$ via Theorem 4.7 yields $2 \\times 2 = 4$ solutions in $\\{0, \\dots, 9999\\}$, leaving $2$ after removing $a = 0, 1$.',
        tag: 'split10k',
        chips: [{ text: '$10000 = 16 \\cdot 625$', tone: 'blue', tag: 'split10k' }],
      },
      {
        label: '2. Part (a): Compute Both Nontrivial Idempotents',
        math: [
          '625 = 39 \\cdot 16 + 1 \\equiv 1 \\pmod{16} \\implies a_1 = 625',
          'a_1 + a_2 \\equiv 1 \\pmod{10000} \\implies a_2 = 10001 - 625 = 9376',
        ],
        note: 'Check: $9376 = 16 \\cdot 586$ and $9375 = 625 \\cdot 15$. The two solutions are $a = 625$ and $a = 9376$.',
        tag: 'vals',
        chips: [{ text: '$a \\in \\{625, 9376\\}$', tone: 'green', tag: 'vals' }],
      },
      {
        label: '3. Part (b): General Count via Prime Factorization & Edge Case n = 1 [*]',
        math: [
          'n = \\prod_{i=1}^{r} p_i^{e_i} \\; (r = \\omega(n)) \\implies n^2 \\mid a(a - 1) \\iff \\forall i,\\; a \\equiv 0 \\text{ or } 1 \\pmod{p_i^{2e_i}}',
          '\\text{Count in } \\{2, \\dots, n^2 - 1\\} = \\begin{cases} 0 & \\text{if } n = 1, \\\\ 2^{\\omega(n)} - 2 & \\text{if } n \\ge 2. \\end{cases}',
        ],
        note: 'For $n = 1$, $\\{2, \\dots, n^2 - 1\\}$ is empty ($0$ solutions). For $n \\ge 2$, $n^2 - 1 \\ge 3$, so excluding the two trivial roots $a = 0, 1$ leaves exactly $2^{\\omega(n)} - 2$ solutions.',
        isKeyManipulation: true,
        tag: 'general',
        chips: [
          { text: '$2^{\\omega(n)} - 2 \\; (n \\ge 2)$', tone: 'gold', tag: 'general' },
          { text: 'Edge case: $n = 1 \\to 0$', tone: 'red', tag: 'general' },
        ],
      },
    ],
    takeaway:
      'Never forget the edge case $n = 1$ on CMI Part B (where $2^{\\omega(1)} - 2 = -1$ would fail!). Notice also that $a(a - 1) \\equiv 0 \\pmod{n^2}$ literally counts the nontrivial idempotents of $\\mathbb{Z}/n^2\\mathbb{Z}$, which pair up to $n^2 + 1$.',
    relations: [
      { kind: 'requires', target: '4/lem-4.15' },
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
  {
    id: 'l2.5',
    chapter: 4,
    badge: 'L2.5',
    title: 'ISI UGB 2026, Question 6',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2026, Question 6',
    isPyq: true,
    priority: 'essential',
    page: 161,
    bookFigure: 'Fig 4.3 · Four-Pair Partition L1..L4 of (Z/3Z)^2 \\ {(0,0)}',
    statement:
      'Let $\\mathbb{N}$ denote the set of natural numbers, and let $(a_i, b_i)$, $1 \\le i \\le 9$, be nine distinct tuples in $\\mathbb{N} \\times \\mathbb{N}$. Show that there are three distinct elements in the set $\\{2^{a_i} 3^{b_i} : 1 \\le i \\le 9\\}$ whose product is a perfect cube.',
    keyIdea:
      'Distinct pairs $(a_i, b_i)$ yield $9$ distinct integers $x_i = 2^{a_i} 3^{b_i}$ by Theorem 2.7, and $x_i x_j x_k$ is a cube iff $(a_i, b_i) + (a_j, b_j) + (a_k, b_k) \\equiv (0, 0) \\pmod{3}$, which is guaranteed among any $9$ points in $(\\mathbb{Z}/3\\mathbb{Z})^2$ by Lemma 4.13(3).',
    steps: [
      {
        label: '1. Ensure Distinctness & Translate to (ℤ/3ℤ)²',
        math: [
          'x_i = 2^{a_i} 3^{b_i}, \\qquad x_i x_j x_k = 2^{a_i + a_j + a_k} 3^{b_i + b_j + b_k}',
          'x_i x_j x_k \\text{ is a perfect cube} \\iff \\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k \\equiv (0, 0) \\pmod{3}, \\quad \\mathbf{v}_r := (a_r \\bmod 3, b_r \\bmod 3)',
        ],
        note: 'Uniqueness in FTA (Theorem 2.7) guarantees the $9$ integers $x_i$ are pairwise distinct, and Theorem 2.13(5) turns the cube condition into divisibility of both exponent sums by $3$.',
        tag: 'trans',
        chips: [{ text: '$\\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k \\equiv (0, 0) \\pmod{3}$', tone: 'blue', tag: 'trans' }],
      },
      {
        label: '2. Apply Zero-Sum Triples in (ℤ/3ℤ)² [*]',
        math: ['\\text{Case A: some } \\mathbf{v} \\text{ occurs } \\ge 3 \\text{ times} \\implies 3\\mathbf{v} \\equiv (0,0) \\pmod{3}; \\qquad \\text{Case B: } \\ge \\lceil 9/2 \\rceil = 5 \\text{ distinct } \\mathbf{v}_r'],
        note: 'By Lemma 4.13(3), if no vector repeats $3$ times, shift one of the $\\ge 5$ distinct vectors to $(0, 0)$ and partition the $8$ nonzero classes of $(\\mathbb{Z}/3\\mathbb{Z})^2$ into the $4$ opposite pairs $L_1 = \\{\\pm(1,0)\\}$, $L_2 = \\{\\pm(0,1)\\}$, $L_3 = \\{\\pm(1,1)\\}$, and $L_4 = \\{\\pm(1,-1)\\}$.',
        isKeyManipulation: true,
        tag: 'egz',
        chips: [
          { text: 'Harborth threshold $= 9$', tone: 'gold', tag: 'egz' },
          { text: '$4$ opposite pairs $L_1..L_4$', tone: 'violet', tag: 'egz' },
        ],
      },
      {
        label: '3. Conclude Existence of a Perfect-Cube Triple',
        math: ['\\exists\\, 1 \\le i < j < k \\le 9:\\; \\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k \\equiv (0,0) \\pmod{3} \\implies x_i x_j x_k \\text{ is a cube}'],
        note: 'Either some pair $L_t$ is fully hit (giving $(0,0) + \\mathbf{w} + (-\\mathbf{w})$) or picking one vector per $L_t$ forces a zero-sum triple, yielding three distinct elements whose product is a perfect cube.',
        tag: 'done',
        chips: [{ text: '$x_i x_j x_k = m^3$', tone: 'green', tag: 'done' }],
      },
    ],
    takeaway:
      'The Harborth / Erdős–Ginzburg–Ziv threshold in $(\\mathbb{Z}/3\\mathbb{Z})^2$ is $9$ ($8$ does not suffice: two copies each of $(0,0),(1,0),(0,1),(1,1)$ avoid all 3-term zero sums!). Memorize the 5-distinct-point shift + 4-opposite-pairs proof in Lemma 4.13(3).',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '2/thm-2.7' },
      { kind: 'requires', target: '4/lem-4.13' },
    ],
  },
  {
    id: 'l2.6',
    chapter: 4,
    badge: 'L2.6',
    title: 'ISI 2016 Model UGB, Question 8',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Model UGB, Question 8',
    isPyq: true,
    priority: 'essential',
    page: 161,
    bookFigure: 'Fig 4.4 · Circle Collapse for Odd n = 5 vs. Complete Leaf Coverage for n = 4',
    statement:
      'Consider $n$ ($> 1$) lotus leaves placed around a circle. A frog jumps from one leaf to another in the following manner. It starts from some selected leaf. From there, it skips exactly one leaf in the clockwise direction and jumps to the next one. Then it skips exactly two leaves in the clockwise direction and jumps to the next one. Then it skips three leaves again in the clockwise direction and jumps to the next one, and so on. Notice that the frog may visit the same leaf more than once. Suppose it turns out that if the frog continues this way, then all the leaves are visited by the frog sometime or the other. Show that $n$ cannot be odd.',
    keyIdea:
      'After $k$ jumps the frog sits at $x_k \\equiv \\frac{(k + 1)(k + 2)}{2} - 1 \\pmod{n}$; when $n \\ge 3$ is odd, $2$ is invertible mod $n$ and the involution $m \\mapsto n - 1 - m$ pairs $m(m + 1) \\pmod{n}$, capping visited leaves at $\\frac{n + 1}{2} < n$.',
    steps: [
      {
        label: '1. Closed Form for the Frog’s Position After k Jumps',
        math: ['x_k \\equiv \\sum_{j=1}^{k} (j + 1) = \\left(\\sum_{j=1}^{k+1} j\\right) - 1 = \\frac{(k + 1)(k + 2)}{2} - 1 \\pmod{n}'],
        note: 'Label the $n$ leaves $0, 1, \\dots, n - 1$ clockwise starting at $0$. Skipping $j$ leaves advances by $j + 1$ positions.',
        tag: 'pos',
        chips: [{ text: '$x_k \\equiv \\frac{(k+1)(k+2)}{2} - 1 \\pmod{n}$', tone: 'blue', tag: 'pos' }],
      },
      {
        label: '2. Mirror Symmetry Involution for Odd n ≥ 3 [*]',
        math: [
          'm = k + 1, \\quad f(m) = m(m + 1), \\quad m\' = n - 1 - m \\equiv -1 - m \\pmod{n}',
          'f(m\') = m\'(m\' + 1) \\equiv (-1 - m)(-m) = m(m + 1) = f(m) \\pmod{n}',
        ],
        note: 'Since $\\gcd(2, n) = 1$, $2$ is invertible modulo $n$, so $x_k$ visits all $n$ leaves iff $f(m) = m(m + 1)$ hits all $n$ residues modulo $n$.',
        isKeyManipulation: true,
        tag: 'mirror',
        chips: [
          { text: '$m \\leftrightarrow n - 1 - m$', tone: 'gold', tag: 'mirror' },
          { text: '$f(-1 - m) \\equiv f(m) \\pmod{n}$', tone: 'violet', tag: 'mirror' },
        ],
      },
      {
        label: '3. Upper Bound on Distinct Visited Leaves',
        math: ['|\\operatorname{Im}(f \\bmod n)| \\le 1 + \\frac{n - 1}{2} = \\frac{n + 1}{2} < n \\quad (n \\ge 3)'],
        note: 'The involution has the unique fixed point $m = (n - 1)/2$ and pairs the remaining $n - 1$ residues into $(n - 1)/2$ pairs sharing the same value of $f(m)$. Thus at least $(n - 1)/2 \\ge 1$ leaves are never visited (e.g., for $n = 5$, only $\\{0, 2, 4\\}$ are visited), contradicting full coverage. Hence $n$ cannot be odd.',
        tag: 'cap',
        chips: [{ text: '$\\le \\frac{n+1}{2} < n$ leaves visited', tone: 'red', tag: 'cap' }],
      },
    ],
    takeaway:
      'Triangular numbers $\\frac{m(m+1)}{2} \\pmod{n}$ hit all $n$ residues if and only if $n$ is a power of $2$! For any odd $n \\ge 3$, the mirror symmetry $m \\leftrightarrow -1 - m$ collapses $m(m + 1)$ onto at most $(n + 1)/2 < n$ residues.',
    relations: [
      { kind: 'requires', target: '4/lem-4.12' },
      { kind: 'requires', target: '4/thm-4.3' },
    ],
  },
  {
    id: 'l2.7',
    chapter: 4,
    badge: 'L2.7',
    title: 'ISI UGA 2023, Question 11',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2023, Question 11',
    isPyq: true,
    priority: 'essential',
    page: 163,
    statement:
      'Suppose $x$ and $y$ are positive integers. If $4x + 3y$ and $2x + 4y$ are divided by $7$, then the respective remainders are $2$ and $5$. If $11x + 5y$ is divided by $7$, then the remainder equals: (A) $0$ (B) $1$ (C) $2$ (D) $3$.',
    keyIdea:
      'Double $2x + 4y \\equiv 5 \\pmod{7}$ and subtract $4x + 3y \\equiv 2 \\pmod{7}$ to isolate $y \\equiv 3 \\pmod{7}$ and $x \\equiv 0 \\pmod{7}$, then evaluate $11x + 5y \\pmod{7}$.',
    steps: [
      {
        label: '1. Eliminate x Modulo 7',
        math: ['4x + 3y \\equiv 2,\\; 2x + 4y \\equiv 5 \\pmod{7} \\implies 4x + 8y \\equiv 10 \\equiv 3 \\pmod{7}', '(4x + 8y) - (4x + 3y) \\equiv 3 - 2 \\implies 5y \\equiv 1 \\pmod{7}'],
        note: 'Just like ordinary high-school simultaneous equations, doubling the second congruence matches the $4x$ term so subtracting kills $x$ cleanly and isolates $5y \\equiv 1 \\pmod{7}$.',
        tag: 'elim',
        chips: [{ text: '$5y \\equiv 1 \\pmod{7}$', tone: 'blue', tag: 'elim' }],
      },
      {
        label: '2. Invert 5 (mod 7) and Back-Substitute for x',
        math: ['3 \\cdot 5 = 15 \\equiv 1 \\pmod{7} \\implies y \\equiv 3 \\pmod{7}', '4x + 3(3) \\equiv 2 \\implies 4x \\equiv -7 \\equiv 0 \\implies x \\equiv 0 \\pmod{7}'],
        note: 'Since $\\gcd(4, 7) = 1$, $x \\equiv 0 \\pmod{7}$. Quick check: $2(0) + 4(3) = 12 \\equiv 5 \\pmod{7}$.',
        isKeyManipulation: true,
        tag: 'solve',
        chips: [{ text: '$(x, y) \\equiv (0, 3) \\pmod{7}$', tone: 'gold', tag: 'solve' }],
      },
      {
        label: '3. Evaluate 11x + 5y (mod 7)',
        math: ['11x + 5y \\equiv 11(0) + 5(3) = 15 \\equiv 1 \\pmod{7} \\implies \\text{Option (B)}'],
        note: 'Now plug $(x, y) \\equiv (0, 3) \\pmod{7}$ straight into the target expression: $11(0) + 5(3) = 15$ leaves remainder $1$ upon division by $7$, confirming option (B).',
        tag: 'ans',
        chips: [{ text: 'Option (B): $1$', tone: 'green', tag: 'ans' }],
      },
    ],
    takeaway:
      'Modulo a prime $p$, linear elimination works exactly like high-school algebra because every nonzero residue has a unique inverse (Lemma 4.6); always check your $(x, y)$ back in both given congruences.',
    relations: [
      { kind: 'requires', target: '4/lem-4.6' },
    ],
  },
  {
    id: 'l2.8',
    chapter: 4,
    badge: 'L2.8',
    title: 'ISI UGA 2022, Question 19',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2022, Question 19',
    isPyq: true,
    page: 163,
    statement:
      'The number of positive integers $n$ less than or equal to $22$ such that $7$ divides $n^5 + 4n^4 + 3n^3 + 2022$ is: (A) $7$ (B) $8$ (C) $9$ (D) $10$.',
    keyIdea:
      'Reduce $2022 \\equiv -1 \\pmod{7}$ and test $P(n) \\equiv n^5 + 4n^4 + 3n^3 - 1 \\pmod{7}$ on all $7$ residue classes via Theorem 4.2(3), then count hits in $\\{1, \\dots, 22\\}$ ($= 3 \\cdot 7 + 1$).',
    steps: [
      {
        label: '1. Reduce Constant Term Modulo 7',
        math: [
          'P(n) := n^5 + 4n^4 + 3n^3 + 2022',
          '2022 = 7 \\cdot 288 + 6 \\equiv -1 \\pmod{7} \\implies P(n) \\equiv n^5 + 4n^4 + 3n^3 - 1 \\pmod{7}',
        ],
        note: 'By Theorem 4.2(3), a polynomial’s remainder modulo $7$ depends solely on $n \\bmod 7$; shrinking $2022 \\equiv -1 \\pmod{7}$ turns a scary four-digit constant into $-1$.',
        tag: 'red',
        chips: [{ text: '$2022 \\equiv -1 \\pmod{7}$', tone: 'blue', tag: 'red' }],
      },
      {
        label: '2. Evaluate P(n) on the Least-Absolute CRS {0, ±1, ±2, ±3}',
        math: [
          'P(0) \\equiv -1 \\equiv 6,\\quad P(1) \\equiv 7 \\equiv 0,\\quad P(2) \\equiv 119 \\equiv 0,\\quad P(3) \\equiv 5 + 16 + 18 - 1 = 38 \\equiv 3 \\pmod{7}',
          'P(-3) \\equiv 2 + 16 + 3 - 1 = 20 \\equiv 6,\\quad P(-2) \\equiv 7 \\equiv 0,\\quad P(-1) \\equiv -1 \\equiv 6 \\pmod{7}',
        ],
        note: 'Checking the balanced residue set $\\{0, \\pm 1, \\pm 2, \\pm 3\\}$ keeps powers tiny and reveals all three roots mod $7$: $n \\equiv 1, 2,$ or $-2 \\equiv 5 \\pmod{7}$.',
        isKeyManipulation: true,
        tag: 'crs7',
        chips: [{ text: '$n \\equiv 1, 2, 5 \\pmod{7}$', tone: 'gold', tag: 'crs7' }],
      },
      {
        label: '3. Count Solutions in {1, 2, …, 22}',
        math: ['22 = 3 \\cdot 7 + 1 \\implies \\{1, 8, 15, 22\\} \\cup \\{2, 9, 16\\} \\cup \\{5, 12, 19\\} \\implies 4 + 3 + 3 = 10'],
        note: 'Because $22 \\equiv 1 \\pmod{7}$, the class $n \\equiv 1 \\pmod{7}$ gets $4$ values while $2$ and $5$ get $3$ each, giving $10$ solutions, option (D).',
        tag: 'count',
        chips: [{ text: 'Option (D): $10$', tone: 'green', tag: 'count' }],
      },
    ],
    takeaway:
      'When counting solutions to $p \\mid P(n)$ in $[1, N]$ for small prime $p$, always test the least-absolute CRS $\\{0, \\pm 1, \\dots, \\pm \\frac{p-1}{2}\\}$ and remember the extra $+1$ on classes $\\le N \\bmod p$ (here $22 \\equiv 1 \\pmod{7}$ gives $4$ values for $n \\equiv 1$, not $3$).',
    relations: [
      { kind: 'requires', target: '4/def-4.4' },
      { kind: 'requires', target: '4/thm-4.2' },
    ],
  },
  {
    id: 'l2.9',
    chapter: 4,
    badge: 'L2.9',
    title: 'ISI 2016 Model UGA, Question 18',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Model UGA, Question 18',
    isPyq: true,
    priority: 'essential',
    page: 164,
    statement:
      'Let $N$ be a number such that whenever you take $N$ consecutive positive integers, at least one of them is coprime to $374$. What is the smallest possible value of $N$? (A) $4$ (B) $5$ (C) $6$ (D) $7$.',
    keyIdea:
      'Factor $374 = 2 \\cdot 11 \\cdot 17$: use Theorem 4.7 to construct $5$ consecutive integers sharing a factor with $374$ ($N \\ge 6$), then show any $6$ consecutive integers contain $3$ odds, of which $11$ and $17$ can strike at most $1$ each ($N \\le 6$).',
    steps: [
      {
        label: '1. Factor 374 & Build 5 Non-Coprime Consecutive Integers via CRT',
        math: [
          '374 = 2 \\cdot 11 \\cdot 17; \\qquad a \\equiv 0 \\pmod{2},\\; a + 1 \\equiv 0 \\pmod{11},\\; a + 3 \\equiv 0 \\pmod{17}',
          'a = 10 + 22t \\equiv 14 \\pmod{17} \\iff 5t \\equiv 4 \\implies t \\equiv 28 \\equiv 11 \\pmod{17} \\implies a = 252',
        ],
        note: 'The $5$ consecutive integers $252, 253, 254, 255, 256$ satisfy $2 \\mid 252$, $11 \\mid 253$, $2 \\mid 254$, $17 \\mid 255$, $2 \\mid 256$, forcing $N \\ge 6$.',
        tag: 'lower',
        chips: [
          { text: '$374 = 2 \\cdot 11 \\cdot 17$', tone: 'blue', tag: 'lower' },
          { text: '$\\{252..256\\} \\implies N \\ge 6$', tone: 'gold', tag: 'lower' },
        ],
      },
      {
        label: '2. Prove Upper Bound N = 6 Suffices [*]',
        math: ['\\{m, m + 2, m + 4\\} \\text{ are the } 3 \\text{ odds}; \\qquad (m + 4) - m = 4 < 11 < 17'],
        note: 'Any $6$ consecutive positive integers contain exactly $3$ odd integers spanning a gap of $4$. Thus at most one is divisible by $11$ and at most one is divisible by $17$.',
        isKeyManipulation: true,
        tag: 'upper',
        chips: [{ text: '$3 - 1 - 1 = 1$ survivor', tone: 'green', tag: 'upper' }],
      },
      {
        label: '3. Conclude Minimal N = 6',
        math: ['6 \\le N \\le 6 \\implies N = 6 \\implies \\text{Option (C)}'],
        note: 'At least $1$ odd integer avoids $2, 11,$ and $17$, hence is coprime to $374$. Thus $N = 6$, option (C).',
        tag: 'ans',
        chips: [{ text: 'Option (C): $6$', tone: 'violet', tag: 'ans' }],
      },
    ],
    takeaway:
      'For $M = 2 p_1 \\cdots p_r$ with large odd primes ($p_i > 2r$), a block of $2r + 1$ consecutive integers starting even has only $r$ odd slots (covered by CRT), while $2r + 2$ always has $r + 1$ odd slots, forcing $N_{\\min} = 2r + 2$ (here $2(2) + 2 = 6$).',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
  {
    id: 'l2.10',
    chapter: 4,
    badge: 'L2.10',
    title: 'ISI UGB 2017, Question 1',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2017, Question 1',
    isPyq: true,
    priority: 'essential',
    page: 165,
    statement:
      'Let the sequence $\\{a_n\\}_{n \\ge 1}$ be defined by $a_n = \\tan(n\\theta)$, where $\\tan(\\theta) = 2$. Show that for all $n$, $a_n$ is a rational number which can be written with an odd denominator.',
    keyIdea:
      'Induct directly inside the localization ring $\\mathbb{Z}_{(2)}$ (Lemma 4.12(3)): if $\\tan(n\\theta) = p_n/q_n$ with $q_n$ odd, then $q_{n+1} = q_n - 2p_n$ is odd; simultaneously proving $\\cos((n + 1)\\theta) \\ne 0$ and keeping $\\tan((n + 1)\\theta) \\in \\mathbb{Z}_{(2)}$!',
    steps: [
      {
        label: '1. Strengthen Induction Hypothesis Inside ℤ_(2)',
        math: ['\\cos(n\\theta) \\ne 0 \\quad \\text{and} \\quad a_n = \\tan(n\\theta) = \\frac{p_n}{q_n} \\in \\mathbb{Z}_{(2)} \\; (p_n, q_n \\in \\mathbb{Z},\\; q_n \\text{ odd})'],
        note: 'Watch the genius idea: proving "$\\tan(n\\theta)$ has an odd denominator" automatically forces $\\cos(n\\theta) \\neq 0$ (no division by zero!). The base case $n = 1$ holds immediately since $\\tan\\theta = 2/1$ has odd denominator $1$.',
        tag: 'base',
        chips: [{ text: '$a_1 = 2/1 \\in \\mathbb{Z}_{(2)}$', tone: 'blue', tag: 'base' }],
      },
      {
        label: '2. Prove cos((n + 1)θ) ≠ 0 via Parity of qₙ - 2pₙ [*]',
        math: ['\\cos((n + 1)\\theta) = \\cos(n\\theta)\\cos\\theta\\bigl(1 - \\tan(n\\theta)\\tan\\theta\\bigr) = \\cos(n\\theta)\\cos\\theta \\cdot \\frac{q_n - 2p_n}{q_n}'],
        note: 'Because $q_n$ is odd and $2p_n$ is even, $q_{n+1} := q_n - 2p_n \\equiv 1 \\pmod{2}$ is odd and hence nonzero, so $\\cos((n + 1)\\theta) \\ne 0$!',
        isKeyManipulation: true,
        tag: 'cosnz',
        chips: [
          { text: '$q_{n+1} = q_n - 2p_n \\equiv 1 \\pmod{2}$', tone: 'gold', tag: 'cosnz' },
          { text: '$\\cos((n+1)\\theta) \\ne 0$', tone: 'green', tag: 'cosnz' },
        ],
      },
      {
        label: '3. Apply Tangent Addition Formula & Close Induction',
        math: ['a_{n+1} = \\tan(n\\theta + \\theta) = \\frac{\\tan(n\\theta) + \\tan\\theta}{1 - \\tan(n\\theta)\\tan\\theta} = \\frac{p_n/q_n + 2}{1 - 2p_n/q_n} = \\frac{p_n + 2q_n}{q_n - 2p_n} = \\frac{p_{n+1}}{q_{n+1}}'],
        note: 'Here $p_{n+1} = p_n + 2q_n \\in \\mathbb{Z}$ and $q_{n+1} = q_n - 2p_n$ is odd. Reducing $p_n/q_n$ to lowest terms preserves oddness of the denominator, completing the induction.',
        tag: 'step',
        chips: [{ text: '$a_{n+1} \\in \\mathbb{Z}_{(2)}$', tone: 'violet', tag: 'step' }],
      },
    ],
    altSolutions: [
      {
        title: 'De Moivre Recurrence Proof via (1 + 2i)^n',
        summary: 'Use $\\cos(n\\theta) + i\\sin(n\\theta) = \\cos^n\\theta (1 + 2i)^n$ to track $x_n = \\operatorname{Re}((1 + 2i)^n)$ modulo $2$.',
        steps: [
          {
            label: '1. Expand via De Moivre’s Theorem',
            math: ['\\cos(n\\theta) + i\\sin(n\\theta) = \\cos^n\\theta\\,(1 + 2i)^n = \\cos^n\\theta\\,(x_n + i y_n) \\quad (x_n, y_n \\in \\mathbb{Z})'],
            note: 'Since $\\tan\\theta = 2$, $\\cos\\theta + i\\sin\\theta = \\cos\\theta(1 + 2i)$, with initial values $x_1 = 1, y_1 = 2$.',
            tag: 'demoivre',
            chips: [{ text: '$(1 + 2i)^n = x_n + i y_n$', tone: 'blue', tag: 'demoivre' }],
          },
          {
            label: '2. Reduce Recurrence xₙ₊₁ = xₙ - 2yₙ Modulo 2',
            math: ['x_{n+1} = x_n - 2y_n \\equiv x_n \\equiv \\dots \\equiv x_1 = 1 \\pmod{2} \\implies x_n \\ne 0,\\; a_n = \\frac{y_n}{x_n} \\in \\mathbb{Z}_{(2)}'],
            note: 'Every $x_n$ is odd (hence nonzero, guaranteeing $\\cos(n\\theta) \\ne 0$), so $a_n = \\tan(n\\theta) = y_n / x_n$ is rational with an odd denominator.',
            isKeyManipulation: true,
            tag: 'mod2',
            chips: [{ text: '$x_n \\equiv 1 \\pmod{2} \\implies a_n = y_n/x_n$', tone: 'green', tag: 'mod2' }],
          },
        ],
      },
    ],
    takeaway:
      '“Rational with odd denominator” is literally membership in the localization ring $\\mathbb{Z}_{(2)}$ (Lemma 4.12(3)): checking $q_{n+1} = q_n - 2p_n \\equiv q_n \\equiv 1 \\pmod{2}$ simultaneously guarantees $\\cos((n + 1)\\theta) \\ne 0$ and $a_{n+1} \\in \\mathbb{Z}_{(2)}$ in four lines!',
    relations: [
      { kind: 'requires', target: '4/lem-4.12' },
    ],
  },
  {
    id: 'l2.11',
    chapter: 4,
    badge: 'L2.11',
    title: 'ISI 2016 Sample UGA, Q73 / 2015 Sample, Q28',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGA, Q73 / 2015 Sample, Q28',
    isPyq: true,
    page: 165,
    statement:
      'A subset $W \\subseteq \\mathbb{R}$ is called a ring if $1 \\in W$ and for all $a, b \\in W$, $a - b, ab \\in W$. Let $S = \\{m/2^n \\mid m, n \\text{ integers}\\}$ and $T = \\{p/q \\mid p, q \\text{ integers}, q \\text{ odd}\\}$. Then: (A) neither $S$ nor $T$ is a ring (B) $S$ is a ring $T$ is not a ring (C) $T$ is a ring $S$ is not a ring (D) both $S$ and $T$ are rings.',
    keyIdea:
      'Check the three axioms ($1 \\in W$, closure under subtraction, closure under multiplication) directly: $S$ is the dyadic ring $\\mathbb{Z}[1/2]$ and $T$ is the modular localization $\\mathbb{Z}_{(2)}$ (Lemma 4.12(3)).',
    steps: [
      {
        label: '1. Verify S = {m/2^n : m, n ∈ ℤ} Is a Ring',
        math: [
          '1 = \\frac{1}{2^0} \\in S; \\qquad N = \\max(n_1, n_2) \\implies \\frac{m_1}{2^{n_1}} - \\frac{m_2}{2^{n_2}} = \\frac{m_1 2^{N - n_1} - m_2 2^{N - n_2}}{2^N} \\in S',
          '\\frac{m_1}{2^{n_1}} \\cdot \\frac{m_2}{2^{n_2}} = \\frac{m_1 m_2}{2^{n_1 + n_2}} \\in S',
        ],
        note: 'Since $N - n_1 \\ge 0$ and $N - n_2 \\ge 0$, both $2^{N - n_1}$ and $2^{N - n_2}$ are integers, confirming $S = \\mathbb{Z}[1/2]$ is a ring.',
        tag: 'dyadic',
        chips: [{ text: '$S = \\mathbb{Z}[1/2]$ is a ring', tone: 'blue', tag: 'dyadic' }],
      },
      {
        label: '2. Verify T = {p/q : p, q ∈ ℤ, q odd} = ℤ_(2) Is a Ring',
        math: [
          '1 = \\frac{1}{1} \\in T; \\qquad q_1, q_2 \\text{ odd} \\implies q_1 q_2 \\text{ odd}',
          '\\frac{p_1}{q_1} - \\frac{p_2}{q_2} = \\frac{p_1 q_2 - p_2 q_1}{q_1 q_2} \\in T, \\qquad \\frac{p_1}{q_1} \\cdot \\frac{p_2}{q_2} = \\frac{p_1 p_2}{q_1 q_2} \\in T',
        ],
        note: 'Closure of odd integers under multiplication directly matches Lemma 4.12(3), confirming $T = \\mathbb{Z}_{(2)}$ is a ring.',
        isKeyManipulation: true,
        tag: 'loc2',
        chips: [{ text: '$T = \\mathbb{Z}_{(2)}$ is a ring', tone: 'gold', tag: 'loc2' }],
      },
      {
        label: '3. Select Correct Option',
        math: ['S \\text{ and } T \\text{ are both subrings of } \\mathbb{Q} \\implies \\text{Option (D)}'],
        note: 'Both $S = \\mathbb{Z}[1/2]$ (power-of-$2$ denominators) and $T = \\mathbb{Z}_{(2)}$ (odd denominators, coprime to $2$) contain $1$ and stay closed under subtraction and multiplication because products of powers of $2$ remain powers of $2$ and products of odd integers remain odd; thus both are rings, Option **(D)**.',
        tag: 'ans',
        chips: [{ text: 'Option (D): both $S$ and $T$', tone: 'green', tag: 'ans' }],
      },
    ],
    takeaway:
      'Any subset of $\\mathbb{Q}$ formed by restricting denominators to a multiplicatively closed set $D \\subseteq \\mathbb{Z} \\setminus \\{0\\}$ (here $D = \\{2^n\\}$ or $D = \\{\\text{odd integers}\\}$) is automatically a subring of $\\mathbb{Q}$ (a localization of $\\mathbb{Z}$).',
    relations: [
      { kind: 'requires', target: '4/lem-4.12' },
      { kind: 'motivates', target: '4/l2.10' },
    ],
  },
  {
    id: 'l2.12',
    chapter: 4,
    badge: 'L2.12',
    title: 'Titu Introductory Bridge: Polynomial Cycle Obstruction',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'Titu Introductory Bridge',
    priority: 'essential',
    page: 166,
    statement:
      '(a) Prove that there does not exist a polynomial $P(X) \\in \\mathbb{Z}[X]$ such that $P(7) = 5$ and $P(15) = 9$. (b) Suppose $P(X) \\in \\mathbb{Z}[X]$ satisfies $P(a) = b$, $P(b) = c$, and $P(c) = a$ for integers $a, b, c$. Prove that $a = b = c$.',
    keyIdea:
      'By Theorem 4.2(3), $(u - v) \\mid (P(u) - P(v))$ for all $u, v \\in \\mathbb{Z}$; in (b), cyclic divisibility forces $|a - b| = |b - c| = |c - a| = d$, whose signed sum cannot vanish unless $d = 0$.',
    steps: [
      {
        label: '1. Part (a): Apply (u - v) | (P(u) - P(v))',
        math: ['u \\equiv v \\pmod{|u - v|} \\implies (u - v) \\mid (P(u) - P(v))', '(15 - 7) \\mid (P(15) - P(7)) \\implies 8 \\mid (9 - 5) = 4 \\; (\\text{contra.})'],
        note: 'Theorem 4.2(3) modulo $|u - v|$ immediately contradicts $8 \\mid 4$, so no such $P \\in \\mathbb{Z}[X]$ exists.',
        tag: 'parta',
        chips: [{ text: '$8 \\mid 4 \\; (\\text{contra.})$', tone: 'red', tag: 'parta' }],
      },
      {
        label: '2. Part (b): Cyclic Divisibility Locks Equal Magnitudes [*]',
        math: [
          '(a - b) \\mid (b - c), \\qquad (b - c) \\mid (c - a), \\qquad (c - a) \\mid (a - b)',
          '|a - b| \\le |b - c| \\le |c - a| \\le |a - b| \\implies |a - b| = |b - c| = |c - a| = d',
        ],
        note: 'If any difference vanishes, say $a = b$, then $b = P(a) = P(b) = c$, so $a = b = c$. Otherwise all three are nonzero and Theorem 1.5(f) forces equal positive magnitude $d > 0$.',
        isKeyManipulation: true,
        tag: 'cyclic',
        chips: [{ text: '$|a - b| = |b - c| = |c - a| = d$', tone: 'gold', tag: 'cyclic' }],
      },
      {
        label: '3. Parity Contradiction on Three Signs ±d',
        math: ['(a - b) + (b - c) + (c - a) = 0 \\quad \\text{vs.} \\quad \\pm d \\pm d \\pm d \\in \\{\\pm 3d, \\pm d\\} \\not\\ni 0'],
        note: 'Three terms in $\\{d, -d\\}$ sum to an odd multiple of $d > 0$ and can never equal $0$. Contradiction, hence $a = b = c$.',
        tag: 'signs',
        chips: [{ text: '$\\pm d \\pm d \\pm d \\ne 0 \\implies a = b = c$', tone: 'green', tag: 'signs' }],
      },
    ],
    takeaway:
      'The universal integer-polynomial law $(u - v) \\mid (P(u) - P(v))$ kills every odd-length cycle $P(a_1) = a_2, \\dots, P(a_{2k+1}) = a_1$ instantly: equal magnitudes $d > 0$ cannot sum to $0$ over an odd number of signs $\\pm d$!',
    relations: [
      { kind: 'requires', target: '1/thm-1.5' },
      { kind: 'requires', target: '4/thm-4.2' },
    ],
  },
  {
    id: 'l2.13',
    chapter: 4,
    badge: 'L2.13',
    title: 'Titu Introductory Bridge: Composite Polynomial Roots and Compatibility',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'Titu Introductory Bridge',
    priority: 'essential',
    page: 167,
    statement:
      '(a) Find all residue classes $x \\pmod{15}$ satisfying $x^2 + 3x + 2 \\equiv 0 \\pmod{15}$. (b) Decide whether there exists an integer $n$ satisfying $n \\equiv 5 \\pmod{14}$ and $n \\equiv 11 \\pmod{21}$. If not, replace $11$ by $12$ and find the least positive solution $n$.',
    keyIdea:
      'In (a), split $(x + 1)(x + 2) \\equiv 0 \\pmod{15}$ into prime moduli $3$ and $5$ via Theorem 4.7 and recombine all $2 \\times 2 = 4$ root pairs; in (b), apply Theorem 4.8 on $\\gcd(14, 21) = 7$.',
    steps: [
      {
        label: '1. Part (a): Factor and Split Across Primes 3 and 5',
        math: ['(x + 1)(x + 2) \\equiv 0 \\pmod{15} \\iff x \\equiv 1, 2 \\pmod{3} \\;\\text{ and }\\; x \\equiv 3, 4 \\pmod{5}'],
        note: 'Because $3$ and $5$ are prime, Lemma 4.15(1) yields exactly $2$ roots modulo $3$ and $2$ roots modulo $5$.',
        tag: 'roots',
        chips: [{ text: '$2 \\times 2 = 4$ root pairs', tone: 'blue', tag: 'roots' }],
      },
      {
        label: '2. Part (a): Recombine All 4 Pairs Modulo 15',
        math: [
          '(1 \\bmod 3,\\; 3 \\bmod 5) \\to 13, \\qquad (1 \\bmod 3,\\; 4 \\bmod 5) \\to 4',
          '(2 \\bmod 3,\\; 3 \\bmod 5) \\to 8, \\qquad (2 \\bmod 3,\\; 4 \\bmod 5) \\to 14 \\pmod{15}',
        ],
        note: 'Using $x \\equiv 10r_3 + 6r_5 \\pmod{15}$ for $x \\equiv r_3 \\pmod{3}$ and $x \\equiv r_5 \\pmod{5}$ (Theorem 4.7) gives all $4$ solutions $x \\equiv 4, 8, 13, 14 \\pmod{15}$.',
        isKeyManipulation: true,
        tag: 'crt15',
        chips: [{ text: '$x \\equiv 4, 8, 13, 14 \\pmod{15}$', tone: 'green', tag: 'crt15' }],
      },
      {
        label: '3. Part (b): Non-Coprime Compatibility Check & Adjusted Solution',
        math: [
          '\\gcd(14, 21) = 7: \\quad 5 \\equiv 5 \\not\\equiv 4 \\equiv 11 \\pmod{7} \\implies \\text{no solution}',
          '12 \\equiv 5 \\pmod{7} \\implies n \\equiv 5 \\pmod{14},\\; n \\equiv 0 \\pmod{3} \\implies n \\equiv 33 \\pmod{42}',
        ],
        note: 'Theorem 4.8 immediately rejects $11$; replacing $11$ by $12$ makes the system compatible modulo $\\operatorname{lcm}(14, 21) = 42$, and testing $5, 19, 33 \\pmod{3}$ isolates $n = 33$ ($33 = 2 \\cdot 14 + 5 = 1 \\cdot 21 + 12$).',
        tag: 'compat',
        chips: [
          { text: '$n \\equiv 11$ fails mod $7$', tone: 'red', tag: 'compat' },
          { text: '$n \\equiv 33 \\pmod{42}$', tone: 'gold', tag: 'compat' },
        ],
      },
    ],
    takeaway:
      'Polynomial congruences modulo a composite $M = \\prod p_i^{e_i}$ always split across prime powers via Theorem 4.7, multiplying root counts: $2$ roots mod $3$ and $2$ roots mod $5$ produce $2 \\times 2 = 4$ roots mod $15$.',
    relations: [
      { kind: 'requires', target: '4/lem-4.15' },
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '4/thm-4.8' },
    ],
  },
  {
    id: 'l3.1',
    chapter: 4,
    badge: 'L3.1',
    title: 'Pure Periodicity of Linear Recurrences',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'CMI / MONT Synthesis',
    priority: 'essential',
    page: 167,
    statement:
      'Let $a, b, c_0, c_1 \\in \\mathbb{Z}$ and define $\\{c_n\\}_{n \\ge 0}$ recursively by $c_{n+2} = a c_{n+1} + b c_n$ for all $n \\ge 0$. Let $k \\ge 1$ satisfy $\\gcd(k, b) = 1$. Show that if $k$ divides at least one term $c_{n_0}$ of the sequence, then $k$ divides $c_n$ for infinitely many $n \\ge 0$.',
    keyIdea:
      'Apply the State-Tuple Periodicity Engine (Lemma 4.13(2)) to $\\sigma_n = (c_n \\bmod k, c_{n+1} \\bmod k) \\in (\\mathbb{Z}/k\\mathbb{Z})^2$: because $\\gcd(b, k) = 1$, the transition map is bijective, making $(c_n \\bmod k)$ purely periodic and forcing $k \\mid c_{n_0 + mT}$ for every $m \\ge 0$.',
    steps: [
      {
        label: '1. Collide State Pairs in (ℤ/kℤ)²',
        math: ['\\sigma_n = (c_n \\bmod k,\\; c_{n+1} \\bmod k) \\in (\\mathbb{Z}/k\\mathbb{Z})^2 \\implies \\exists\\, 0 \\le s < s + T \\le k^2:\\; \\sigma_{s+T} = \\sigma_s'],
        note: 'Because $(\\mathbb{Z}/k\\mathbb{Z})^2$ has only $k^2$ states, Pigeonhole guarantees a repeat with $T \\ge 1$.',
        tag: 'states',
        chips: [{ text: '$|(\\mathbb{Z}/k\\mathbb{Z})^2| = k^2$', tone: 'blue', tag: 'states' }],
      },
      {
        label: '2. Invert the Transition Map Using gcd(b, k) = 1 [*]',
        math: ['\\tau(u, v) = (v,\\; av + bu \\bmod k), \\qquad u \\equiv b^{-1}\\bigl((av + bu) - av\\bigr) \\pmod{k}'],
        note: 'Since $\\gcd(b, k) = 1$, $b^{-1} \\bmod k$ exists (Theorem 4.5), making $\\tau$ explicitly invertible (hence bijective) on $(\\mathbb{Z}/k\\mathbb{Z})^2$.',
        isKeyManipulation: true,
        tag: 'invert',
        chips: [{ text: '$\\gcd(b, k) = 1 \\implies \\tau \\text{ bijective}$', tone: 'gold', tag: 'invert' }],
      },
      {
        label: '3. Pull Back to Pure Periodicity & Infinitely Many Multiples',
        math: ['\\tau^{-s}(\\sigma_{s+T}) = \\tau^{-s}(\\sigma_s) \\implies \\sigma_T = \\sigma_0 \\implies c_{n_0 + mT} \\equiv c_{n_0} \\equiv 0 \\pmod{k} \\; (\\forall m \\ge 0)'],
        note: 'Pure periodicity ensures that even an early zero $c_{n_0} \\equiv 0 \\pmod{k}$ repeats periodically forever, so $k$ divides infinitely many terms of $\\{c_n\\}$.',
        tag: 'pure',
        chips: [{ text: '$k \\mid c_{n_0 + mT} \\; (\\forall m \\ge 0)$', tone: 'green', tag: 'pure' }],
      },
    ],
    takeaway:
      'Even if $c_{n_0}$ sits inside a preperiod, a general recurrence need not repeat it! What guarantees every early value (such as $c_0 = 0$) repeats infinitely often is $\\gcd(b, k) = 1$, upgrading eventual periodicity to pure periodicity.',
    relations: [
      { kind: 'requires', target: '4/lem-4.13' },
      { kind: 'requires', target: '4/thm-4.5' },
    ],
  },
  {
    id: 'l3.2',
    chapter: 4,
    badge: 'L3.2',
    title: 'Sylvester–Frobenius Theorem via Equal Sets',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu Advanced',
    priority: 'essential',
    page: 168,
    statement:
      'Let $a, b \\ge 2$ be coprime positive integers. (a) Prove that $ab - a - b$ cannot be written in the form $ax + by$ with integers $x, y \\ge 0$. (b) Prove that every integer $n \\ge (a - 1)(b - 1)$ can be written in the form $n = ax + by$ with integers $x, y \\ge 0$.',
    keyIdea:
      'Compare with our involution proof of Theorem 1.13: modulo $a$ and $b$, part (a) shifts $a(x + 1) + b(y + 1) = ab$ into an immediate size contradiction $\\ge 2ab$, while part (b) uses Lemma 4.9(2) to pick the unique $y \\in \\{0, \\dots, a - 1\\}$ with $by \\equiv n \\pmod{a}$ and bounds $ax = n - by > -a$.',
    steps: [
      {
        label: '1. Part (a): Shift ab - a - b = ax + by by a + b',
        math: ['a(x + 1) + b(y + 1) = ab \\implies b(y + 1) \\equiv 0 \\pmod{a},\\; a(x + 1) \\equiv 0 \\pmod{b}'],
        note: 'Since $\\gcd(a, b) = 1$ and $x + 1, y + 1 \\ge 1$, we get $a \\mid (y + 1) \\implies y + 1 \\ge a$ and $b \\mid (x + 1) \\implies x + 1 \\ge b$.',
        tag: 'parta',
        chips: [{ text: '$a(x + 1) + b(y + 1) = ab$', tone: 'blue', tag: 'parta' }],
      },
      {
        label: '2. Part (a): Immediate Size Contradiction',
        math: ['a(x + 1) + b(y + 1) \\ge ab + ab = 2ab > ab \\; (\\text{contra.})'],
        note: 'Shifting $x \\mapsto x + 1$ and $y \\mapsto y + 1$ turned $ax + by = ab - a - b$ into $a(x+1) + b(y+1) = ab$; because both terms are positive multiples of $ab$, their sum is at least $2ab > ab$, an instant contradiction.',
        tag: 'contra',
        chips: [{ text: '$2ab > ab \\; (\\text{contra.})$', tone: 'red', tag: 'contra' }],
      },
      {
        label: '3. Part (b): Pick Unique y ∈ [0, a - 1] via Equal Sets [*]',
        math: [
          '\\gcd(a, b) = 1 \\implies \\{0, b, 2b, \\dots, (a - 1)b\\} \\text{ is a CRS } \\pmod{a}',
          '\\exists!\\, y \\in \\{0, 1, \\dots, a - 1\\}:\\; n \\equiv by \\pmod{a} \\implies n - by = ax \\; (x \\in \\mathbb{Z})',
        ],
        note: 'Since $\\gcd(a, b) = 1$, the multiples $\\{0, b, 2b, \\dots, (a - 1)b\\}$ hit every residue mod $a$ exactly once (Lemma 4.9(2)), guaranteeing a unique $y \\in [0, a - 1]$ with $a \\mid (n - by)$.',
        isKeyManipulation: true,
        tag: 'crs',
        chips: [{ text: '$y \\in [0, a - 1],\\; by \\equiv n \\pmod{a}$', tone: 'gold', tag: 'crs' }],
      },
      {
        label: '4. Part (b): Lower-Bound ax > -a to Force x ≥ 0',
        math: ['ax = n - by \\ge (a - 1)(b - 1) - b(a - 1) = -(a - 1) > -a \\implies x > -1 \\implies x \\ge 0'],
        note: 'Why does the threshold $(a-1)(b-1)$ work? Because even at the worst-case $y = a - 1$, $ax = n - by$ stays strictly above $-a$, leaving $x > -1$, and the smallest integer strictly above $-1$ is $x \\ge 0$!',
        tag: 'bound',
        chips: [{ text: '$ax > -a \\implies x \\ge 0$', tone: 'green', tag: 'bound' }],
      },
    ],
    takeaway:
      'This five-line Equal Sets proof of Sylvester–Frobenius (Theorem 1.13(b)) is the fastest exam-hall version to reproduce on a subjective paper: pick $y \\in [0, a - 1]$ matching $n \\pmod{a}$, then check $ax = n - by > -a \\implies x \\ge 0$.',
    relations: [
      { kind: 'requires', target: '4/lem-4.9' },
      { kind: 'alternativeOf', target: '1/thm-1.13' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 4,
    badge: 'L3.3',
    title: 'Invisible Lattice Squares via CRT',
    kind: 'L3',
    stage: 'L3',
    mode: 'live',
    liveModuleId: 'crt-lattice-block',
    source: 'USAMO / Titu Advanced',
    priority: 'essential',
    page: 169,
    bookFigure: 'Fig 4.5 · CRT Row/Column Prime-Product Grid (n = 3) for Invisible Lattice Square',
    statement:
      'Prove that for every positive integer $n \\ge 1$, there exist positive integers $x_0, y_0$ such that for all $1 \\le i, j \\le n$, $\\gcd(x_0 + i, y_0 + j) > 1$.',
    keyIdea:
      'Assign $n^2$ distinct primes $p_{i,j}$ to the $n \\times n$ grid, bundle row products $A_i = \\prod_{j=1}^{n} p_{i,j}$ and column products $B_j = \\prod_{i=1}^{n} p_{i,j}$, and solve two independent CRT systems $x_0 \\equiv -i \\pmod{A_i}$ and $y_0 \\equiv -j \\pmod{B_j}$.',
    steps: [
      {
        label: '1. Assign n² Distinct Primes & Bundle Row/Column Products [*]',
        math: ['A_i := \\prod_{j=1}^{n} p_{i,j} \\; (1 \\le i \\le n), \\qquad B_j := \\prod_{i=1}^{n} p_{i,j} \\; (1 \\le j \\le n)'],
        note: 'By Euclid’s Theorem (Theorem 2.9), choose $n^2$ pairwise distinct primes $p_{i,j}$. Distinct rows share no primes, so $A_1, \\dots, A_n$ are pairwise coprime; symmetrically $B_1, \\dots, B_n$ are pairwise coprime.',
        isKeyManipulation: true,
        tag: 'grid',
        chips: [
          { text: '$A_i = \\prod_j p_{i,j}$ coprime', tone: 'blue', tag: 'grid' },
          { text: '$B_j = \\prod_i p_{i,j}$ coprime', tone: 'gold', tag: 'grid' },
        ],
      },
      {
        label: '2. Run Two Independent CRT Systems for x₀ and y₀',
        math: ['x_0 \\equiv -i \\pmod{A_i} \\; (1 \\le i \\le n), \\qquad y_0 \\equiv -j \\pmod{B_j} \\; (1 \\le j \\le n)'],
        note: 'Applying Theorem 4.7 twice yields positive integers $x_0$ and $y_0$ simultaneously satisfying all row and column congruences.',
        tag: 'crt2d',
        chips: [{ text: 'Two independent CRT calls', tone: 'violet', tag: 'crt2d' }],
      },
      {
        label: '3. Intersect Row i and Column j at Prime pᵢ,ⱼ',
        math: ['p_{i,j} \\mid A_i \\mid (x_0 + i) \\;\\text{ and }\\; p_{i,j} \\mid B_j \\mid (y_0 + j) \\implies p_{i,j} \\mid \\gcd(x_0 + i, y_0 + j)'],
        note: 'Hence $\\gcd(x_0 + i, y_0 + j) \\ge p_{i,j} > 1$ at every cell $(i, j) \\in \\{1, \\dots, n\\}^2$, creating an entire $n \\times n$ lattice square invisible from the origin.',
        tag: 'intersect',
        chips: [{ text: '$\\gcd(x_0 + i, y_0 + j) \\ge p_{i,j} > 1$', tone: 'green', tag: 'intersect' }],
      },
    ],
    takeaway:
      '2D CRT grid construction: to force a shared prime $p_{i,j}$ between row coordinate $x_0 + i$ and column coordinate $y_0 + j$ simultaneously, multiply row primes into $A_i$ and column primes into $B_j$; both families stay pairwise coprime!',
    relations: [
      { kind: 'requires', target: '2/thm-2.9' },
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
  {
    id: 'l3.4',
    chapter: 4,
    badge: 'L3.4',
    title: "Gauss's Generalization of Wilson's Theorem for Odd Moduli",
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'MONT / Equal Sets',
    priority: 'essential',
    page: 169,
    statement:
      'Let $n \\ge 3$ be an odd integer, and let $R$ be a reduced residue system modulo $n$. Prove that $\\prod_{x \\in R} x \\equiv -1 \\pmod{n}$ if $n = p^k$ is a power of an odd prime $p$, and $\\prod_{x \\in R} x \\equiv +1 \\pmod{n}$ if $n$ has at least two distinct odd prime factors.',
    keyIdea:
      'Pair every $x \\in R$ with $x^{-1} \\in R$ so $\\prod_{x \\in R} x$ collapses to the product of self-inverses $x^2 \\equiv 1 \\pmod{n}$, then split $x^2 \\equiv 1$ across odd prime powers $p_i^{e_i}$ via Theorem 4.7 and multiply the $2^r$ sign tuples $\\{\\pm 1\\}^r$.',
    steps: [
      {
        label: '1. Collapse ∏ x to Self-Inverses x² ≡ 1 (mod n)',
        math: ['\\prod_{x \\in R} x \\equiv \\prod_{\\substack{x \\in R \\\\ x^2 \\equiv 1 \\pmod{n}}} x \\pmod{n}'],
        note: 'Every $x \\in R$ has a unique inverse $x^{-1} \\in R$ (Theorem 4.5); pairing each $x \\not\\equiv x^{-1}$ with $x^{-1}$ cancels their product to $1 \\pmod{n}$.',
        tag: 'selfinv',
        chips: [{ text: 'Pair $x \\leftrightarrow x^{-1}$', tone: 'blue', tag: 'selfinv' }],
      },
      {
        label: '2. Split x² ≡ 1 (mod n) Across Odd Prime Powers [*]',
        math: [
          'n = \\prod_{i=1}^{r} p_i^{e_i} \\; (p_i \\ge 3) \\implies \\bigl(x^2 \\equiv 1 \\pmod{n} \\iff \\forall i,\\; p_i^{e_i} \\mid (x - 1)(x + 1)\\bigr)',
          '\\gcd(x - 1, x + 1) \\mid 2 \\text{ and } p_i \\text{ odd} \\implies x \\equiv \\pm 1 \\pmod{p_i^{e_i}}',
        ],
        note: 'Because $p_i$ is odd, it cannot divide both $x - 1$ and $x + 1$, giving exactly $2$ local roots $\\pm 1$ per prime power and $2^r$ global roots indexed by sign tuples $\\boldsymbol{\\varepsilon} \\in \\{\\pm 1\\}^r$.',
        isKeyManipulation: true,
        tag: 'split',
        chips: [{ text: '$2^r$ roots indexed by $\\{\\pm 1\\}^r$', tone: 'gold', tag: 'split' }],
      },
      {
        label: '3. Case r = 1 (n = p^k) vs. Case r ≥ 2',
        math: [
          'r = 1: \\quad (+1)(-1) \\equiv -1 \\pmod{p^k}',
          'r \\ge 2: \\quad \\prod_{x^2 \\equiv 1} x \\equiv (+1)^{2^{r-1}} (-1)^{2^{r-1}} = +1 \\pmod{p_i^{e_i}} \\; (\\forall i) \\implies \\prod_{x \\in R} x \\equiv +1 \\pmod{n}',
        ],
        note: 'For $r = 1$, $\\pm 1$ are distinct since $p^k \\ge 3$, giving $-1$. For $r \\ge 2$, each coordinate $\\varepsilon_i$ hits $-1$ exactly $2^{r-1}$ (an EVEN number of!) times, so the product is $+1$ modulo every $p_i^{e_i}$ and hence modulo $n$ by Theorem 4.7.',
        tag: 'cases',
        chips: [
          { text: '$r = 1 \\implies -1$', tone: 'violet', tag: 'cases' },
          { text: '$r \\ge 2 \\implies (-1)^{2^{r-1}} = +1$', tone: 'green', tag: 'cases' },
        ],
      },
    ],
    takeaway:
      'Pairing $x \\leftrightarrow x^{-1}$ reduces the product of any finite abelian group to its order-$2$ elements! For $(\\mathbb{Z}/n\\mathbb{Z})^\\times$, $\\prod_{x \\in R} x \\equiv -1 \\pmod{n}$ holds for $n \\ge 3$ iff $x^2 \\equiv 1 \\pmod{n}$ has exactly $2$ solutions ($n = 4, p^k, 2p^k$ with $p$ odd prime), plus $n = 2$ where $1 \\equiv -1 \\pmod{2}$ (and $+1$ for all other $n \\ge 3$).',
    relations: [
      { kind: 'requires', target: '4/lem-4.10' },
      { kind: 'requires', target: '4/lem-4.15' },
      { kind: 'requires', target: '4/thm-4.5' },
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
  {
    id: 'l3.5',
    chapter: 4,
    badge: 'L3.5',
    title: "Schur's Theorem and Arbitrarily Many Prime Divisors via CRT",
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Olympiad Classic',
    priority: 'essential',
    page: 170,
    bookFigure: 'Fig 4.6 · Two-Stage Proof of Schur’s Theorem + CRT (P(0) ≠ 0)',
    statement:
      'Let $P(X) \\in \\mathbb{Z}[X]$ be a non-constant polynomial with integer coefficients. Prove that for every positive integer $k \\ge 1$, there exists an integer $n$ such that $P(n)$ has at least $k$ distinct prime divisors.',
    keyIdea:
      'If $P(0) = 0$, take $n = t q_1 \\cdots q_k$ (with $t$ large so $P(n) \\ne 0$); if $c = P(0) \\ne 0$, first prove Schur’s Theorem (infinitely many primes divide nonzero values of $P$) via $P(cQt)/c = 1 + Qt T(t) \\equiv 1 \\pmod{Q}$, then combine $k$ prime witnesses $q_i \\mid P(n_i)$ using Theorem 4.7.',
    steps: [
      {
        label: '1. Case 1 (c = P(0) = 0): Immediate Construction',
        math: ['P(X) = X S(X), \\qquad n = t q_1 q_2 \\cdots q_k \\implies q_1 \\cdots q_k \\mid n \\mid P(n)'],
        note: 'Write $P(X) = a_d X^d + \\dots + a_1 X + c$ ($d \\ge 1, a_d \\ne 0$). When $c = 0$, pick any $k$ distinct primes $q_1, \\dots, q_k$ (Theorem 2.9) and choose $t \\in \\mathbb{Z}_{>0}$ large enough that $P(n) \\ne 0$ (since $P$ has at most $d$ roots).',
        tag: 'c0',
        chips: [{ text: '$c = 0 \\implies n = t q_1 \\cdots q_k$', tone: 'blue', tag: 'c0' }],
      },
      {
        label: '2. Case 2 (c ≠ 0): Schur’s Substitution X = cQt [*]',
        math: [
          'Q = p_1 \\cdots p_s, \\qquad P(cQt) = \\sum_{j=1}^{d} a_j (cQt)^j + c = c\\bigl(1 + Qt\\,T(t)\\bigr) = c\\,R(t)',
          'R(t) \\equiv 1 \\pmod{Q} \\implies \\gcd(R(t), Q) = 1',
        ],
        note: 'Suppose for contradiction the set $\\{p_1, \\dots, p_s\\}$ of primes dividing nonzero values $P(m)$ is finite (taking $Q = 1$ if $s = 0$, though $|P(m)| \\to \\infty$ already gives $|P(m)| > 1$ and $s \\ge 1$). Here $T(t) = \\sum_{j=1}^d a_j c^{j-1} Q^{j-1} t^{j-1} \\in \\mathbb{Z}[t]$, so $R(t)$ has nonzero leading term $a_d c^{d-1} Q^d t^d$ ($d \\ge 1$).',
        isKeyManipulation: true,
        tag: 'schur',
        chips: [
          { text: '$P(cQt) = c\\,R(t)$', tone: 'gold', tag: 'schur' },
          { text: '$R(t) \\equiv 1 \\pmod{Q}$', tone: 'violet', tag: 'schur' },
        ],
      },
      {
        label: '3. Manufacture a Fresh Prime Outside {p₁, …, pₛ}',
        math: ['|R(t)| \\to \\infty \\implies \\exists\\, t:\\; |R(t)| > 1 \\implies \\exists\\, \\text{prime } q \\mid R(t) \\mid P(cQt) \\ne 0,\\; q \\notin \\{p_1, \\dots, p_s\\}'],
        note: 'Since $\\gcd(R(t), Q) = 1$, any prime factor $q$ of $R(t)$ lies outside $\\{p_1, \\dots, p_s\\}$, proving Schur’s Theorem: infinitely many primes divide nonzero values of $P$.',
        tag: 'fresh',
        chips: [{ text: 'Fresh prime $q \\notin \\{p_1, \\dots, p_s\\}$', tone: 'red', tag: 'fresh' }],
      },
      {
        label: '4. Merge k Distinct Prime Witnesses via CRT',
        math: [
          'q_i \\mid P(n_i) \\; (1 \\le i \\le k) \\xrightarrow{\\text{CRT}} n_0 \\equiv n_i \\pmod{q_i}, \\qquad n = n_0 + t q_1 \\cdots q_k',
          'P(n) \\equiv P(n_i) \\equiv 0 \\pmod{q_i} \\implies q_1 \\cdots q_k \\mid P(n) \\ne 0',
        ],
        note: 'By Theorem 4.7 and Theorem 4.2(3), every $n = n_0 + t q_1 \\cdots q_k$ makes $P(n)$ divisible by all $k$ distinct primes $q_1, \\dots, q_k$; taking $t$ large enough ensures $P(n) \\ne 0$.',
        tag: 'merge',
        chips: [{ text: '$q_1 \\cdots q_k \\mid P(n) \\ne 0$', tone: 'green', tag: 'merge' }],
      },
    ],
    takeaway:
      'Schur’s substitution $X = cQt$ (where $c = P(0) \\ne 0$) is a classic Olympiad jewel: factoring out $c$ leaves a non-constant integer polynomial $R(t) \\equiv 1 \\pmod{Q}$ that manufactures brand-new prime divisors outside $Q$, and Theorem 4.7 merges any $k$ witnesses into a single $n$.',
    relations: [
      { kind: 'requires', target: '2/thm-2.9' },
      { kind: 'requires', target: '4/thm-4.2' },
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
];
