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
    hint:
      'Test $p = 2$ and $p = 3$ right away on any statement that omits $p > 3$. For $p > 3$, check the possible residues of $p$ modulo $6$ and modulo $8$, and use $24 = 3 \\cdot 8$ for (c).',
    keyIdea:
      'For universal statements over primes, first test the exceptional small primes $p = 2, 3$ where hypotheses omit $p > 3$, then classify $p > 3$ by its reduced residue classes modulo $6$ and modulo $8$, splitting $24 = 3 \\cdot 8$ by CRT.',
    steps: [
      {
        label: '1. Evaluate Statement (a): Counterexample p = 2',
        whyMove:
          'Whenever a claim quantifies over all primes without excluding $2$ and $3$, test those two exceptional primes immediately before trying a general proof.',
        lines: [
          {
            math: 'p = 2 \\implies p^2 - p = 2^2 - 2 = 2',
            reason: 'Substitute the smallest prime $p = 2$, which is allowed by statement (a).',
          },
          {
            math: '3 \\nmid 2 \\implies \\text{statement (a) is false}',
            reason: 'A single valid counterexample refutes the universal claim.',
            highlight: true,
          },
        ],
        math: ['p = 2 \\implies p^2 - p = 2, \\qquad 3 \\nmid 2 \\implies \\text{(a) is false}'],
        note: 'Because (a) claims the divisibility for every prime $p$ without requiring $p > 3$, checking $p = 2$ gives $p^2 - p = 2$, which is not divisible by $3$, so (a) is false.',
        tag: 'parta',
        chips: [{ text: '$p = 2$ refutes (a)', tone: 'red', tag: 'parta' }],
      },
      {
        label: '2. Evaluate Statement (b): Reduced Residues Modulo 6',
        whyMove:
          'Any prime $p > 3$ is coprime to $6$, restricting $p$ to just two classes ($\\pm 1 \\pmod{6}$) where both $p - 1$ and $p + 1$ can be checked directly.',
        lines: [
          {
            math: 'p > 3 \\text{ prime} \\implies \\gcd(p, 6) = 1 \\implies p \\equiv 1 \\text{ or } -1 \\pmod{6}',
            reason: 'The reduced residue system modulo $6$ (Def 4.4(2)) contains only $1$ and $-1$.',
          },
          {
            math: '\\begin{aligned} p \\equiv 1 \\pmod{6} &\\implies (p - 1,\\; p + 1) \\equiv (0, 2) \\pmod{6}, \\\\ p \\equiv -1 \\pmod{6} &\\implies (p - 1,\\; p + 1) \\equiv (-2, 0) \\pmod{6} \\end{aligned}',
            reason: 'In each case one of $p - 1, p + 1$ vanishes mod $6$ and the other is $\\pm 2 \\not\\equiv 0 \\pmod{6}$, so (b) is true.',
            highlight: true,
          },
        ],
        math: ['p > 3 \\implies \\gcd(p, 6) = 1 \\implies p \\equiv 1 \\text{ or } -1 \\pmod{6}'],
        note: 'If $p \\equiv 1 \\pmod{6}$, then $6 \\mid (p - 1)$ while $p + 1 \\equiv 2 \\not\\equiv 0 \\pmod{6}$; if $p \\equiv -1 \\pmod{6}$, then $6 \\mid (p + 1)$ while $p - 1 \\equiv -2 \\not\\equiv 0 \\pmod{6}$. Hence (b) is true.',
        tag: 'partb',
        chips: [{ text: '$p \\equiv \\pm 1 \\pmod{6} \\implies \\text{(b) is true}$', tone: 'green', tag: 'partb' }],
      },
      {
        label: '3. Evaluate Statement (c): CRT Split 24 = 3 · 8',
        whyMove:
          'Split the composite modulus $24$ into its coprime prime-power factors $3$ and $8$ so we only have to square small reduced residues modulo $3$ and modulo $8$.',
        lines: [
          {
            math: '3 \\nmid p \\implies p \\equiv \\pm 1 \\pmod{3} \\implies p^2 \\equiv 1 \\pmod{3} \\implies 3 \\mid (p^2 - 1)',
            reason: 'Since $p > 3$ is prime, $3 \\nmid p$, and squaring either nonzero class modulo $3$ yields $1 \\pmod{3}$.',
          },
          {
            math: 'p \\text{ odd} \\implies p \\equiv \\pm 1 \\text{ or } \\pm 3 \\pmod{8} \\implies p^2 \\equiv 1 \\pmod{8} \\implies 8 \\mid (p^2 - 1)',
            reason: 'Every odd integer satisfies $(\\pm 1)^2 = 1$ and $(\\pm 3)^2 = 9 \\equiv 1 \\pmod{8}$.',
          },
          {
            math: '\\gcd(3, 8) = 1 \\xrightarrow{\\text{Thm 4.7}} 24 \\mid (p^2 - 1) \\implies \\text{statement (c) is true}',
            reason: 'Coprime prime powers $3$ and $8$ combine by CRT (or Thm 1.8(c)) to give $24 \\mid (p^2 - 1)$.',
            highlight: true,
          },
        ],
        math: [
          '3 \\nmid p \\implies p \\equiv \\pm 1 \\pmod{3} \\implies 3 \\mid (p^2 - 1)',
          'p \\equiv \\pm 1 \\text{ or } \\pm 3 \\pmod{8} \\implies p^2 \\equiv 1 \\pmod{8} \\implies 8 \\mid (p^2 - 1)',
          '\\gcd(3, 8) = 1 \\implies 24 \\mid (p^2 - 1) \\implies \\text{(c) is true}',
        ],
        note: 'Every prime $p > 3$ is coprime to $3$ and odd, so $p^2 \\equiv 1 \\pmod{3}$ and $p^2 \\equiv 1 \\pmod{8}$. Since $\\gcd(3, 8) = 1$, CRT yields $24 \\mid (p^2 - 1)$, proving (c) is true.',
        isKeyManipulation: true,
        tag: 'partc',
        chips: [{ text: '$24 \\mid (p^2 - 1) \\implies \\text{(c) is true}$', tone: 'gold', tag: 'partc' }],
      },
      {
        label: '4. Evaluate Statement (d): Counterexample p = 17 ≡ 1 (mod 8)',
        whyMove:
          'Check all four odd classes modulo $8$: three consecutive even numbers $p + 1, p + 3, p + 5$ miss $0 \\pmod{8}$ precisely when $p \\equiv 1 \\pmod{8}$, so pick the smallest prime $p = 17$ in that class.',
        lines: [
          {
            math: 'p \\equiv 1 \\pmod{8} \\implies (p + 1,\\; p + 3,\\; p + 5) \\equiv (2, 4, 6) \\pmod{8}',
            reason: 'None of the three even classes $2, 4, 6$ is congruent to $0 \\pmod{8}$.',
          },
          {
            math: 'p = 17 > 3 \\implies (p + 1,\\; p + 3,\\; p + 5) = (18, 20, 22) \\implies 8 \\nmid 18, 20, 22 \\implies \\text{(d) is false}',
            reason: 'The prime $17$ refutes (d), leaving only (b) and (c) as true statements.',
            highlight: true,
          },
        ],
        math: ['p = 17 > 3 \\implies (p + 1, p + 3, p + 5) = (18, 20, 22) \\equiv (2, 4, 6) \\pmod{8} \\implies \\text{(d) is false}'],
        note: 'When $p \\equiv 1 \\pmod{8}$, as at $p = 17$, the three consecutive even numbers $p + 1, p + 3, p + 5$ are congruent to $2, 4, 6 \\pmod{8}$, so none is divisible by $8$. Hence the fourth claim is false, leaving only (b) and (c).',
        tag: 'partd',
        chips: [{ text: 'Only (b) and (c) are true', tone: 'blue', tag: 'partd' }],
      },
    ],
    takeaway:
      'For primes $p > 3$, remember $p \\equiv \\pm 1 \\pmod{6}$ and $p^2 \\equiv 1 \\pmod{24}$; to test modulo-$8$ claims on odd primes, check all four odd classes $1, 3, 5, 7 \\pmod{8}$ (e.g., $p = 17 \\equiv 1 \\pmod{8}$).',
    pitfall:
      'On statement (a), do not forget to test $p = 2$; checking only $p = 3$ misleads because $3^2 - 3 = 6$ happens to be divisible by $3$.\n\nOn statement (d), testing only $p = 5, 7, 11, 13$ misses the counterexample because all four fall in $3, 5, 7 \\pmod{8}$, whereas $p = 17 \\equiv 1 \\pmod{8}$ fails.',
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
    hint:
      'Notice $475 = 25 \\cdot 19$, so $a$ and $b$ are the CRT idempotents for $(25, 19)$. Solve for $a$ first via $25k \\equiv 1 \\pmod{19}$, deduce $b$ from $a + b \\equiv 1 \\pmod{475}$, and build $c$ as a linear combination of $a$ and $b$.',
    keyIdea:
      'Notice $475 = 25 \\cdot 19$: the requested integers $a$ and $b$ are the two CRT idempotents modulo $475$, so finding $a$ gives $b$ immediately from $a + b \\equiv 1 \\pmod{475}$ and produces $c$ as the linear combination $10b + 4a \\pmod{475}$.',
    steps: [
      {
        label: '1. Find the First Idempotent a = e₁₉',
        whyMove:
          'Recognize $475 = 25 \\cdot 19$ with $\\gcd(25, 19) = 1$: the problem is asking for the two CRT orthogonal idempotents $a, b$ and one linear combination $c$, so solve for $a = 25k$ modulo $19$ first.',
        lines: [
          {
            math: '25 \\cdot 19 = 475, \\quad \\gcd(25, 19) = 1; \\qquad a \\equiv 0 \\pmod{25} \\implies a = 25k',
            reason: 'Parametrize the mod $25$ condition so only the mod $19$ congruence remains.',
          },
          {
            math: '\\begin{aligned} 25k \\equiv 6k &\\equiv 1 \\pmod{19}, \\\\ 6(-3) = -18 \\equiv 1 \\pmod{19} &\\implies k \\equiv -3 \\equiv 16 \\pmod{19} \\end{aligned}',
            reason: 'Reduce $25 \\equiv 6 \\pmod{19}$ and invert $6$ using $6(-3) = -18 \\equiv 1$ (Thm 4.5).',
          },
          {
            math: 'a = 25 \\cdot 16 = 400 \\in [1, 475] \\qquad (400 = 21 \\cdot 19 + 1)',
            reason: 'Selecting $k = 16$ places $a = 400$ uniquely inside $\\{1, \\dots, 475\\}$.',
            highlight: true,
          },
        ],
        math: [
          '25 \\cdot 19 = 475, \\qquad a = 25k \\equiv 1 \\pmod{19} \\iff 6k \\equiv 1 \\pmod{19}',
          '6 \\cdot (-3) = -18 \\equiv 1 \\pmod{19} \\implies k \\equiv -3 \\equiv 16 \\pmod{19} \\implies a = 25 \\cdot 16 = 400',
        ],
        note: 'Writing $a = 25k$ enforces $a \\equiv 0 \\pmod{25}$ and reduces $a \\equiv 1 \\pmod{19}$ to $6k \\equiv 1 \\pmod{19}$. Since $6(-3) = -18 \\equiv 1 \\pmod{19}$, $k \\equiv 16 \\pmod{19}$ gives $a = 400$ ($400 = 21 \\cdot 19 + 1$).',
        tag: 'finda',
        chips: [{ text: '$a = 400$', tone: 'blue', tag: 'finda' }],
      },
      {
        label: '2. Obtain b = e₂₅ from Idempotent Complementarity',
        whyMove:
          'Skip a second modular inversion: adding the defining congruences of $a$ and $b$ gives $a + b \\equiv 1$ modulo both $25$ and $19$, which determines $b$ by one subtraction.',
        lines: [
          {
            math: 'a + b \\equiv 0 + 1 = 1 \\pmod{25} \\;\\land\\; a + b \\equiv 1 + 0 = 1 \\pmod{19}',
            reason: 'Add the residue pairs of $a$ and $b$ coordinatewise.',
          },
          {
            math: '\\gcd(25, 19) = 1 \\xrightarrow{\\text{Thm 4.7}} a + b \\equiv 1 \\pmod{475} \\implies b = 476 - 400 = 76',
            reason: 'Uniqueness modulo $475$ fixes $b = 76 \\in [1, 475]$ (check $76 = 4 \\cdot 19 = 3 \\cdot 25 + 1$).',
            highlight: true,
          },
        ],
        math: ['a + b \\equiv 1 \\pmod{25} \\text{ and } a + b \\equiv 1 \\pmod{19} \\implies a + b \\equiv 1 \\pmod{475} \\implies b = 476 - 400 = 76'],
        note: 'Because $a + b \\equiv 1$ modulo both $25$ and $19$, Theorem 4.7 forces $a + b \\equiv 1 \\pmod{475}$, avoiding a second inversion. Check: $76 = 4 \\cdot 19$ and $76 = 3 \\cdot 25 + 1$.',
        isKeyManipulation: true,
        tag: 'findb',
        chips: [
          { text: '$e_1 + e_2 = m_1 m_2 + 1$', tone: 'gold', tag: 'findb' },
          { text: '$b = 76$', tone: 'green', tag: 'findb' },
        ],
      },
      {
        label: '3. Reconstruct c from the Orthogonal Idempotents',
        lines: [
          {
            math: '\\begin{aligned} c \\equiv 10b + 4a \\pmod{475} &\\implies c \\equiv 10(1) + 4(0) = 10 \\pmod{25}, \\\\ &\\phantom{\\implies{}} c \\equiv 10(0) + 4(1) = 4 \\pmod{19} \\end{aligned}',
            reason: 'Weight $b = e_{25}$ by $10$ and $a = e_{19}$ by $4$ per the CRT basis formula (Thm 4.7).',
          },
          {
            math: '\\begin{aligned} 10(76) + 4(400) &= 2360 = 4 \\cdot 475 + 460 \\equiv 460 \\pmod{475} \\\\ &\\implies (a, b, c) = (400, 76, 460) \\end{aligned}',
            reason: 'Reduce modulo $475$ into $[1, 475]$; verify $460 = 18 \\cdot 25 + 10 = 24 \\cdot 19 + 4$.',
            highlight: true,
          },
        ],
        math: ['c \\equiv 10b + 4a = 10(76) + 4(400) = 760 + 1600 = 2360 = 4 \\cdot 475 + 460 \\equiv 460 \\pmod{475}'],
        note: 'Reducing $10b + 4a$ modulo $25$ leaves $10$ and modulo $19$ leaves $4$, so $c = 460$. Direct verification confirms $460 = 18 \\cdot 25 + 10$ and $460 = 24 \\cdot 19 + 4$, giving $(a, b, c) = (400, 76, 460)$.',
        tag: 'findc',
        chips: [{ text: '$(a, b, c) = (400, 76, 460)$', tone: 'violet', tag: 'findc' }],
      },
    ],
    altSolutions: [
      {
        title: 'Balanced-Residue Reconstruction for c',
        summary: 'Replace $a = 400$ by $-75 \\pmod{475}$ so that $10b + 4a$ lands directly in $[1, 475]$ without long division.',
        steps: [
          {
            label: '1. Shift a to Its Least-Absolute Residue Modulo 475',
            whyMove:
              'Because $a = 400$ sits close to $475$, replacing it by the small negative representative $-75 \\pmod{475}$ keeps the subsequent linear combination inside $[1, 475]$.',
            lines: [
              {
                math: 'a = 400 = 475 - 75 \\equiv -75 \\pmod{475}',
                reason: 'Shift $400$ into the least-absolute residue system modulo $475$ (Def 4.4(1)).',
                highlight: true,
              },
            ],
            math: ['a = 400 = 475 - 75 \\equiv -75 \\pmod{475}'],
            note: 'Replacing $400$ by $-75 \\pmod{475}$ keeps the residue class unchanged while reducing $4a = 1600$ to $4(-75) = -300$.',
            tag: 'negres',
            chips: [{ text: '$400 \\equiv -75 \\pmod{475}$', tone: 'blue', tag: 'negres' }],
          },
          {
            label: '2. Evaluate c Without Modular Reduction',
            whyMove:
              'Evaluate $10b + 4a$ with $a \\equiv -75$ so the positive and negative terms partially cancel and land straight inside $[1, 475]$.',
            lines: [
              {
                math: 'c \\equiv 10(76) + 4(-75) = 760 - 300 = 460 \\pmod{475}',
                reason: 'The difference $460$ already lies in $\\{1, \\dots, 475\\}$, avoiding long division by $475$.',
                highlight: true,
              },
            ],
            math: ['c \\equiv 10(76) + 4(-75) = 760 - 300 = 460 \\pmod{475}'],
            note: 'Using $b = 76$ and $a \\equiv -75 \\pmod{475}$ evaluates $10b + 4a$ directly to $460$, which already lies in $\\{1, 2, \\dots, 475\\}$.',
            isKeyManipulation: true,
            tag: 'oneline',
            chips: [{ text: '$760 - 300 = 460$', tone: 'green', tag: 'oneline' }],
          },
        ],
      },
    ],
    takeaway:
      'For two coprime moduli $m_1, m_2$, finding one CRT idempotent $e_1 \\in [1, m_1 m_2]$ gives the other via $e_1 + e_2 = m_1 m_2 + 1$, and balanced residues like $400 \\equiv -75 \\pmod{475}$ simplify linear combinations.',
    pitfall:
      'Swapping the idempotent weights in the final linear combination: computing $10a + 4b$ instead of $10b + 4a$ flips the remainders to $c \\equiv 4 \\pmod{25}$ and $c \\equiv 10 \\pmod{19}$, because $a \\equiv (0 \\bmod 25,\\; 1 \\bmod 19)$ while $b \\equiv (1 \\bmod 25,\\; 0 \\bmod 19)$.',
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
    hint:
      'Form the $101$ prefix sums $S_0 = 0, S_1 = a_1, \\dots, S_{100} = a_1 + \\dots + a_{100}$ and reduce them modulo $100$. Apply Pigeonhole to find two matching prefix sums whose difference is a contiguous block.',
    keyIdea:
      'A contiguous sum $\\sum_{i=m}^n a_i$ is a difference of two prefix sums $S_n - S_{m-1}$; including the empty prefix $S_0 = 0$ creates $101$ prefix sums for only $100$ residue classes modulo $100$, forcing a collision by Lemma 4.13(1).',
    steps: [
      {
        label: '1. Construct 101 Prefix Sums Including S₀ = 0',
        whyMove:
          'Express any contiguous subarray sum as a difference $S_n - S_r$ of prefix sums, and adjoin $S_0 = 0$ so there are $101$ pigeons for the $100$ residue classes modulo $100$.',
        lines: [
          {
            math: 'S_0 := 0, \\qquad S_k := \\sum_{i=1}^{k} a_i \\quad (1 \\le k \\le 100)',
            reason: 'Define $101$ prefix sums covering every starting point $r = m - 1 \\in \\{0, \\dots, 99\\}$.',
          },
          {
            math: '|\\{S_0, S_1, \\dots, S_{100}\\}| = 101 > 100 = |\\mathbb{Z}/100\\mathbb{Z}|',
            reason: 'Having $101$ sums across $100$ residue classes sets up the Pigeonhole Principle (Lem 4.13(1)).',
            highlight: true,
          },
        ],
        math: ['S_0 = 0, \\qquad S_k = \\sum_{i=1}^{k} a_i \\quad (1 \\le k \\le 100)'],
        note: 'Adjoining $S_0 = 0$ to the $100$ nonempty prefix sums gives $101$ integers to assign among the $100$ residue classes modulo $100$.',
        isKeyManipulation: true,
        tag: 'prefix',
        chips: [{ text: '$101$ sums $\\to 100$ classes', tone: 'blue', tag: 'prefix' }],
      },
      {
        label: '2. Pigeonhole Collision Yields a Contiguous Multiple of 100',
        lines: [
          {
            math: '\\exists\\, 0 \\le r < n \\le 100:\\; S_n \\equiv S_r \\pmod{100}',
            reason: 'By Pigeonhole (Lem 4.13(1)), two distinct prefix sums share the same remainder modulo $100$.',
          },
          {
            math: 'm := r + 1 \\implies 1 \\le m \\le n \\le 100 \\;\\land\\; \\sum_{i=m}^{n} a_i = S_n - S_r \\equiv 0 \\pmod{100}',
            reason: 'Because $r < n$, setting $m = r + 1$ produces a valid nonempty contiguous multiple of $100$.',
            highlight: true,
          },
        ],
        math: ['\\exists\\, 0 \\le r < n \\le 100:\\; S_n \\equiv S_r \\pmod{100} \\implies \\sum_{i=r+1}^{n} a_i = S_n - S_r \\equiv 0 \\pmod{100}'],
        note: 'By the Pigeonhole Principle, two prefix sums $S_r$ and $S_n$ ($r < n$) share the same remainder modulo $100$. Setting $m = r + 1$ gives $1 \\le m \\le n \\le 100$ and $100 \\mid (S_n - S_r) = \\sum_{i=m}^{n} a_i$.',
        tag: 'collide',
        chips: [{ text: '$m = r + 1 \\implies 100 \\mid (S_n - S_r)$', tone: 'green', tag: 'collide' }],
      },
      {
        label: '3. Similar Problem: 0–1 Multiple of 3',
        lines: [
          {
            math: '111 = 3 \\cdot 37 \\implies 3 \\mid 111',
            reason: 'Exhibit $111$ directly (and note WE 4.22 generalizes this to any $n \\ge 1$ via repunit collisions).',
            highlight: true,
          },
        ],
        math: ['111 = 3 \\cdot 37 \\implies 3 \\mid 111'],
        note: 'The integer $111$ uses only the digit $1$ and is divisible by $3$. More generally, applying the same Pigeonhole argument to the repunits $R_1, \\dots, R_{n+1}$ modulo $n$ (WE 4.22) yields a $0$–$1$ multiple of any $n \\ge 1$.',
        tag: 'sim',
        chips: [{ text: '$111 = 3 \\cdot 37$', tone: 'gold', tag: 'sim' }],
      },
    ],
    takeaway:
      'Including $S_0 = 0$ turns $n$ terms into $n + 1$ prefix sums modulo $n$, unifying the case where a prefix itself is divisible by $n$ with the case where two nonempty prefixes collide.',
    pitfall:
      'Omitting the empty prefix $S_0 = 0$ leaves only $100$ prefix sums $S_1, \\dots, S_{100}$ for $100$ residue classes modulo $100$; without $S_0 = 0$, you must argue separately whether some $S_k \\equiv 0 \\pmod{100}$ or all $100$ sums fall inside the $99$ nonzero classes.',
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
    hint:
      'Factor $a^2 - a = a(a - 1)$ and observe that $a$ and $a - 1$ are coprime. For each prime power $p_i^{2e_i} \\parallel n^2$, decide how many choices exist for which factor it divides, then subtract the two trivial endpoints $0$ and $1$.',
    keyIdea:
      'Factor $a^2 - a = a(a - 1)$ and notice $\\gcd(a, a - 1) = 1$: each prime power $p_i^{2e_i}$ dividing $n^2$ must divide either $a$ or $a - 1$ entirely, turning the count into independent binary choices combined by CRT.',
    steps: [
      {
        label: '1. Part (a): Split 10000 = 16 · 625 via CRT',
        whyMove:
          'Factor $a^2 - a = a(a - 1)$ and $10000 = 16 \\cdot 625$: because consecutive integers $a, a - 1$ are coprime, each prime power divides one factor completely rather than splitting between them.',
        lines: [
          {
            math: 'a^2 - a = a(a - 1), \\quad \\gcd(a, a - 1) = 1, \\quad 10000 = 2^4 \\cdot 5^4 = 16 \\cdot 625',
            reason: 'Factor both the polynomial and the modulus into coprime prime powers.',
          },
          {
            math: '\\begin{aligned} 16 \\mid a(a - 1) &\\iff a \\equiv 0 \\text{ or } 1 \\pmod{16}, \\\\ 625 \\mid a(a - 1) &\\iff a \\equiv 0 \\text{ or } 1 \\pmod{625} \\end{aligned}',
            reason: 'No prime can divide both $a$ and $a - 1$, so $16$ and $625$ each divide $a$ or $a - 1$ wholly.',
          },
          {
            math: '\\text{CRT (Thm 4.7)}: \\quad 2 \\times 2 = 4 \\text{ solutions in } \\{0, \\dots, 9999\\} \\implies 4 - 2 = 2 \\text{ in } \\{2, \\dots, 9999\\}',
            reason: 'Subtracting the two trivial endpoints $a = 0$ and $a = 1$ leaves $2$ nontrivial solutions.',
            highlight: true,
          },
        ],
        math: ['16 \\mid a(a - 1) \\iff a \\equiv 0, 1 \\pmod{16}, \\qquad 625 \\mid a(a - 1) \\iff a \\equiv 0, 1 \\pmod{625}'],
        note: 'Because $\\gcd(a, a - 1) = 1$, no prime divides both factors. Combining $(a \\bmod 16, a \\bmod 625) \\in \\{0, 1\\}^2$ via Theorem 4.7 yields $2 \\times 2 = 4$ solutions in $\\{0, \\dots, 9999\\}$, leaving $2$ after excluding $a = 0, 1$.',
        tag: 'split10k',
        chips: [{ text: '$10000 = 16 \\cdot 625$', tone: 'blue', tag: 'split10k' }],
      },
      {
        label: '2. Part (a): Compute Both Nontrivial Solutions',
        lines: [
          {
            math: '625 = 39 \\cdot 16 + 1 \\equiv 1 \\pmod{16} \\;\\land\\; 625 \\equiv 0 \\pmod{625} \\implies a_1 = 625',
            reason: 'Notice $625$ already solves $(1 \\bmod 16,\\; 0 \\bmod 625)$ with no extra search.',
          },
          {
            math: 'a_1 + a_2 \\equiv 1 \\pmod{16} \\;\\land\\; a_1 + a_2 \\equiv 1 \\pmod{625} \\implies a_2 = 10001 - 625 = 9376',
            reason: 'Idempotent complementarity modulo $10000$ (Thm 4.7) yields $a_2 = 9376$ ($9376 = 16 \\cdot 586$, $9375 = 625 \\cdot 15$).',
            highlight: true,
          },
        ],
        math: [
          '625 = 39 \\cdot 16 + 1 \\equiv 1 \\pmod{16} \\implies a_1 = 625',
          'a_1 + a_2 \\equiv 1 \\pmod{10000} \\implies a_2 = 10001 - 625 = 9376',
        ],
        note: 'Since $625 \\equiv 1 \\pmod{16}$ and $625 \\equiv 0 \\pmod{625}$, $a_1 = 625$ is one solution, and complementarity modulo $10000$ gives $a_2 = 10001 - 625 = 9376$ ($9376 = 16 \\cdot 586$, $9375 = 625 \\cdot 15$).',
        tag: 'vals',
        chips: [{ text: '$a \\in \\{625, 9376\\}$', tone: 'green', tag: 'vals' }],
      },
      {
        label: '3. Part (b): General Count via Prime Factorization and Edge Case n = 1',
        whyMove:
          'Generalize the binary choice at each distinct prime divisor of $n$ via CRT, and isolate the boundary case $n = 1$ explicitly because $\\{2, \\dots, n^2 - 1\\}$ is empty there.',
        lines: [
          {
            math: 'n = \\prod_{i=1}^{r} p_i^{e_i} \\; (r = \\omega(n)) \\implies n^2 = \\prod_{i=1}^{r} p_i^{2e_i}',
            reason: 'Write the prime factorization of $n^2$, which shares the exact same $\\omega(n^2) = \\omega(n) = r$ distinct prime divisors as $n$.',
          },
          {
            math: '\\begin{aligned} n^2 \\mid a(a - 1) &\\iff \\forall i,\\; a \\equiv 0 \\text{ or } 1 \\pmod{p_i^{2e_i}} \\\\ &\\xrightarrow{\\text{Thm 4.7}} 2^{\\omega(n)} \\text{ solutions in } \\{0, \\dots, n^2 - 1\\} \\end{aligned}',
            reason: 'By Lem 4.15(2) and CRT, independent binary choices across the $r$ prime powers give $2^{\\omega(n)}$ roots.',
          },
          {
            math: '\\text{Count in } \\{2, \\dots, n^2 - 1\\} = \\begin{cases} 0 & \\text{if } n = 1, \\\\ 2^{\\omega(n)} - 2 & \\text{if } n \\ge 2. \\end{cases}',
            reason: 'For $n = 1$ the range is empty ($0$ solutions); for $n \\ge 2$, $n^2 - 1 \\ge 3$ removes both $0$ and $1$.',
            highlight: true,
          },
        ],
        math: [
          'n = \\prod_{i=1}^{r} p_i^{e_i} \\; (r = \\omega(n)) \\implies n^2 \\mid a(a - 1) \\iff \\forall i,\\; a \\equiv 0 \\text{ or } 1 \\pmod{p_i^{2e_i}}',
          '\\text{Count in } \\{2, \\dots, n^2 - 1\\} = \\begin{cases} 0 & \\text{if } n = 1, \\\\ 2^{\\omega(n)} - 2 & \\text{if } n \\ge 2. \\end{cases}',
        ],
        note: 'For $n = 1$, the set $\\{2, \\dots, n^2 - 1\\}$ is empty, giving $0$ solutions. For $n \\ge 2$, $n^2 - 1 \\ge 3$, so removing the two trivial solutions $a = 0, 1$ from the $2^{\\omega(n)}$ CRT solutions leaves $2^{\\omega(n)} - 2$.',
        isKeyManipulation: true,
        tag: 'general',
        chips: [
          { text: '$2^{\\omega(n)} - 2 \\; (n \\ge 2)$', tone: 'gold', tag: 'general' },
          { text: 'Edge case: $n = 1 \\to 0$', tone: 'red', tag: 'general' },
        ],
      },
    ],
    takeaway:
      'Always check boundary cases like $n = 1$ separately (where $2^{\\omega(1)} - 2 = -1$ fails); structurally, $a(a - 1) \\equiv 0 \\pmod{n^2}$ counts the nontrivial idempotents of $\\mathbb{Z}/n^2\\mathbb{Z}$, which pair up to $n^2 + 1$.',
    pitfall:
      'Reporting $2^{\\omega(n)} - 2$ without separating the boundary case $n = 1$ (where $\\omega(1) = 0$ gives the impossible count $2^0 - 2 = -1$), or applying prime zero-product logic modulo composite $n^2$ and missing the $2^{\\omega(n)} - 2$ nontrivial CRT idempotents.',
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
    bookFigure: 'Fig 4.3 · Four-Pair Partition L₁..L₄ of (ℤ/3ℤ)² \\ {(0, 0)}',
    statement:
      'Let $\\mathbb{N}$ denote the set of natural numbers, and let $(a_i, b_i)$, $1 \\le i \\le 9$, be nine distinct tuples in $\\mathbb{N} \\times \\mathbb{N}$. Show that there are three distinct elements in the set $\\{2^{a_i} 3^{b_i} : 1 \\le i \\le 9\\}$ whose product is a perfect cube.',
    hint:
      'Check that $2^A 3^B$ is a cube if and only if $A \\equiv B \\equiv 0 \\pmod{3}$. Reduce the $9$ pairs modulo $3$ into $(\\mathbb{Z}/3\\mathbb{Z})^2$ and test whether any class repeats three times or whether five distinct classes force a zero-sum triple.',
    keyIdea:
      'A product $2^{a_i + a_j + a_k} 3^{b_i + b_j + b_k}$ is a perfect cube solely according to whether both exponent sums vanish modulo $3$; reducing each pair $(a_i, b_i)$ modulo $3$ converts the problem into finding three vectors summing to $(0, 0)$ among $9$ points in $(\\mathbb{Z}/3\\mathbb{Z})^2$.',
    steps: [
      {
        label: '1. Verify Distinctness and Translate to (ℤ/3ℤ)²',
        whyMove:
          'Turn the multiplicative cube condition into an additive vector condition modulo $3$, checking first by unique prime factorization that distinct tuples $(a_i, b_i)$ yield $9$ distinct numbers $x_i$.',
        lines: [
          {
            math: 'x_i := 2^{a_i} 3^{b_i} \\; (1 \\le i \\le 9) \\xrightarrow{\\text{Thm 2.7}} x_1, \\dots, x_9 \\text{ are pairwise distinct}',
            reason: 'Unique prime factorization guarantees distinct exponent tuples give distinct integers.',
          },
          {
            math: '\\begin{aligned} x_i x_j x_k = 2^{a_i + a_j + a_k} 3^{b_i + b_j + b_k} \\text{ is a cube} &\\iff 3 \\mid (a_i + a_j + a_k) \\\\ &\\phantom{\\iff{}} \\land\\; 3 \\mid (b_i + b_j + b_k) \\end{aligned}',
            reason: 'By Thm 2.13(5), a positive integer is a cube iff every prime exponent is divisible by $3$.',
          },
          {
            math: '\\mathbf{v}_i := (a_i \\bmod 3,\\; b_i \\bmod 3) \\in (\\mathbb{Z}/3\\mathbb{Z})^2 \\implies \\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k \\equiv (0, 0) \\pmod{3}',
            reason: 'The goal becomes finding three distinct indices whose vectors sum to $(0, 0)$ in $(\\mathbb{Z}/3\\mathbb{Z})^2$.',
            highlight: true,
          },
        ],
        math: [
          'x_i = 2^{a_i} 3^{b_i}, \\qquad x_i x_j x_k = 2^{a_i + a_j + a_k} 3^{b_i + b_j + b_k}',
          '\\mathbf{v}_i = (a_i \\bmod 3,\\; b_i \\bmod 3): \\quad x_i x_j x_k \\text{ is a cube} \\iff \\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k \\equiv (0, 0) \\pmod{3}',
        ],
        note: 'Unique prime factorization (Theorem 2.7) ensures that distinct pairs $(a_i, b_i)$ produce $9$ distinct integers $x_i$, and Theorem 2.13(5) characterizes perfect cubes by divisibility of each prime exponent by $3$.',
        tag: 'trans',
        chips: [{ text: '$\\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k \\equiv (0, 0) \\pmod{3}$', tone: 'blue', tag: 'trans' }],
      },
      {
        label: '2. Apply Zero-Sum Triples in (ℤ/3ℤ)²',
        whyMove:
          'Split by maximum multiplicity: three copies of any single class immediately sum to $(0, 0) \\pmod{3}$, while capping multiplicity at $2$ forces at least $\\lceil 9/2 \\rceil = 5$ distinct vectors that we can center at $(0, 0)$.',
        lines: [
          {
            math: '\\text{Case A: some } \\mathbf{v} \\text{ occurs } \\ge 3 \\text{ times} \\implies \\mathbf{v} + \\mathbf{v} + \\mathbf{v} = 3\\mathbf{v} \\equiv (0, 0) \\pmod{3}',
            reason: 'Three identical residue vectors immediately yield a zero-sum triple.',
          },
          {
            math: '\\text{Case B: every } \\mathbf{v} \\text{ occurs } \\le 2 \\text{ times} \\implies \\ge \\lceil 9/2 \\rceil = 5 \\text{ distinct vectors}',
            reason: 'Pigeonhole forces at least $5$ distinct vectors among $\\mathbf{v}_1, \\dots, \\mathbf{v}_9$.',
          },
          {
            math: '\\mathbf{v}_i\' := \\mathbf{v}_i - \\mathbf{v}_0 \\implies (0, 0) \\text{ is present}, \\qquad (\\mathbb{Z}/3\\mathbb{Z})^2 \\setminus \\{(0,0)\\} = L_1 \\sqcup L_2 \\sqcup L_3 \\sqcup L_4',
            reason: 'Translating by a present vector $-\\mathbf{v}_0$ preserves $3$-term zero sums ($3\\mathbf{v}_0 \\equiv (0,0)$) and sets up the $4$ opposite pairs $L_1..L_4$.',
            highlight: true,
          },
        ],
        math: ['\\text{Case A: some } \\mathbf{v} \\text{ occurs } \\ge 3 \\text{ times} \\implies 3\\mathbf{v} \\equiv (0,0) \\pmod{3}; \\qquad \\text{Case B: } \\ge \\lceil 9/2 \\rceil = 5 \\text{ distinct } \\mathbf{v}_i'],
        note: 'Following Lemma 4.13(3), if no vector repeats $3$ times, translate one of the at least $5$ distinct vectors to $(0, 0)$ and partition $(\\mathbb{Z}/3\\mathbb{Z})^2 \\setminus \\{(0,0)\\}$ into the four opposite pairs $L_1 = \\{\\pm(1,0)\\}$, $L_2 = \\{\\pm(0,1)\\}$, $L_3 = \\{\\pm(1,1)\\}$, and $L_4 = \\{\\pm(1,-1)\\}$.',
        isKeyManipulation: true,
        tag: 'egz',
        chips: [
          { text: 'Harborth threshold $= 9$', tone: 'gold', tag: 'egz' },
          { text: '$4$ opposite pairs $L_1..L_4$', tone: 'violet', tag: 'egz' },
        ],
      },
      {
        label: '3. Conclude Existence of a Perfect-Cube Triple',
        lines: [
          {
            math: '\\text{Some pair among } L_1, L_2, L_3, L_4 \\text{ has both } \\pm\\mathbf{w} \\implies (0, 0) + \\mathbf{w} + (-\\mathbf{w}) \\equiv (0, 0) \\pmod{3}',
            reason: 'If more than $5$ distinct vectors appear or any opposite pair holds both elements, pairing with $(0, 0)$ finishes immediately.',
          },
          {
            math: '\\begin{aligned} \\text{One vector from each of } L_1, L_2, L_3, L_4 &\\xrightarrow{\\text{Lem 4.13(3)}} \\exists\\, 1 \\le i < j < k \\le 9: \\\\ &\\phantom{\\longrightarrow{}} \\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k \\equiv (0, 0) \\pmod{3} \\end{aligned}',
            reason: 'Picking one vector from each opposite pair still forces a zero-sum triple among the shifted vectors, and adding $+3\\mathbf{v}_0 \\equiv (0, 0) \\pmod{3}$ recovers a zero-sum triple in the original $\\mathbf{v}_i$, making $x_i x_j x_k$ a cube.',
            highlight: true,
          },
        ],
        math: ['\\exists\\, 1 \\le i < j < k \\le 9:\\; \\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k \\equiv (0,0) \\pmod{3} \\implies x_i x_j x_k \\text{ is a cube}'],
        note: 'Either some pair among $L_1, L_2, L_3, L_4$ has both elements present (giving $(0, 0) + \\mathbf{w} + (-\\mathbf{w}) \\equiv (0, 0)$) or selecting one vector from each pair forces a zero-sum triple as in Lemma 4.13(3). Thus three distinct elements $x_i, x_j, x_k$ have a perfect-cube product.',
        tag: 'done',
        chips: [{ text: '$x_i x_j x_k$ is a cube', tone: 'green', tag: 'done' }],
      },
    ],
    takeaway:
      'The Harborth / Erdős–Ginzburg–Ziv threshold for zero-sum triples in $(\\mathbb{Z}/3\\mathbb{Z})^2$ is sharp at $9$ ($8$ fails via two copies each of $(0,0), (1,0), (0,1), (1,1)$), and translating to $(0, 0)$ with four opposite pairs is the cleanest proof.',
    pitfall:
      'Do not apply the $1$-dimensional threshold $5$ from $\\mathbb{Z}/3\\mathbb{Z}$ separately to $a_i \\bmod 3$ and $b_i \\bmod 3$. Triples summing to $0 \\pmod{3}$ in the first coordinate need not match those in the second.\n\nIn $(\\mathbb{Z}/3\\mathbb{Z})^2$, eight points still fail: take two copies each of $(0, 0), (1, 0), (0, 1),$ and $(1, 1)$.',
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
    hint:
      'Number the leaves $0, 1, \\dots, n - 1$ and write a closed formula for the frog’s leaf after $k$ jumps as a triangular number modulo $n$. For odd $n$, check whether $m \\mapsto m(m + 1) \\pmod{n}$ can ever be surjective.',
    keyIdea:
      'Labeling leaves $0, 1, \\dots, n - 1$ turns the frog’s $k$-th position into a shifted triangular number $\\frac{(k + 1)(k + 2)}{2} - 1 \\pmod{n}$. Whenever $n$ is odd, $2$ is invertible modulo $n$, so we can inspect the quadratic polynomial $m(m + 1) \\pmod{n}$, whose symmetry around $-1/2$ forces collisions.',
    steps: [
      {
        label: '1. Closed Form for the Frog’s Position After k Jumps',
        whyMove:
          'Convert the geometric circle into $\\mathbb{Z}/n\\mathbb{Z}$ by labeling leaves $0, 1, \\dots, n - 1$; carefully note that skipping $j$ leaves advances the index by $j + 1$, giving a shifted triangular number.',
        lines: [
          {
            math: 'x_0 = 0, \\qquad x_k - x_{k-1} \\equiv k + 1 \\pmod{n} \\quad (k \\ge 1)',
            reason: 'Skipping $k$ leaves lands on the $(k + 1)$-th leaf clockwise from the current leaf.',
          },
          {
            math: 'x_k \\equiv \\sum_{j=1}^{k} (j + 1) = \\left(\\sum_{j=1}^{k+1} j\\right) - 1 = \\frac{(k + 1)(k + 2)}{2} - 1 \\pmod{n}',
            reason: 'Evaluate the telescoping arithmetic sum into a closed formula valid for all $k \\ge 0$.',
            highlight: true,
          },
        ],
        math: ['x_k \\equiv \\sum_{j=1}^{k} (j + 1) = \\left(\\sum_{j=1}^{k+1} j\\right) - 1 = \\frac{(k + 1)(k + 2)}{2} - 1 \\pmod{n}'],
        note: 'Label the $n$ leaves $0, 1, \\dots, n - 1$ clockwise starting from $x_0 = 0$. Skipping $j$ leaves advances by $j + 1$ steps, giving $x_k \\equiv \\frac{(k + 1)(k + 2)}{2} - 1 \\pmod{n}$ for every $k \\ge 0$.',
        tag: 'pos',
        chips: [{ text: '$x_k \\equiv \\frac{(k+1)(k+2)}{2} - 1 \\pmod{n}$', tone: 'blue', tag: 'pos' }],
      },
      {
        label: '2. Symmetry Involution for Odd n ≥ 3',
        whyMove:
          'When $n$ is odd, $\\gcd(2, n) = 1$ lets us clear the denominator $2$ bijectively via $x \\mapsto 2(x + 1)$ (Lem 4.9), exposing the quadratic symmetry $f(-1 - m) \\equiv f(m) \\pmod{n}$.',
        lines: [
          {
            math: 'n \\ge 3 \\text{ odd} \\implies \\gcd(2, n) = 1 \\implies \\bigl(x \\mapsto 2(x + 1) \\bmod n\\bigr) \\text{ is a bijection on } \\mathbb{Z}/n\\mathbb{Z}',
            reason: 'By Lem 4.9(1)–(2), shifting by $1$ and multiplying by $2$ preserves the number of distinct residues hit.',
          },
          {
            math: 'm := k + 1, \\qquad f(m) := 2(x_k + 1) \\equiv m(m + 1) \\pmod{n}',
            reason: 'As $k$ runs over $\\mathbb{Z}_{\\ge 0}$, $m = k + 1$ covers every residue class of $\\mathbb{Z}/n\\mathbb{Z}$, so visiting all $n$ leaves is equivalent to $f$ being surjective.',
          },
          {
            math: 'm\' := n - 1 - m \\equiv -1 - m \\implies f(m\') \\equiv (-1 - m)(-m) = f(m) \\pmod{n}',
            reason: 'Reflecting $m$ across $-1/2 \\pmod{n}$ produces identical outputs under $f$.',
            highlight: true,
          },
        ],
        math: [
          'm = k + 1, \\quad f(m) = m(m + 1), \\quad m\' = n - 1 - m \\equiv -1 - m \\pmod{n}',
          'f(m\') = m\'(m\' + 1) \\equiv (-1 - m)(-m) = m(m + 1) = f(m) \\pmod{n}',
        ],
        note: 'When $n \\ge 3$ is odd, $\\gcd(2, n) = 1$, so $x \\mapsto 2(x + 1)$ is a bijection on $\\mathbb{Z}/n\\mathbb{Z}$ by Lemma 4.9(1)–(2).\n\nThus $x_k$ visits all $n$ leaves if and only if $f(m) = m(m + 1)$ hits all $n$ residues modulo $n$, yet $f(n - 1 - m) \\equiv f(m) \\pmod{n}$ pairs inputs symmetrically.',
        isKeyManipulation: true,
        tag: 'mirror',
        chips: [
          { text: '$m \\leftrightarrow n - 1 - m$', tone: 'gold', tag: 'mirror' },
          { text: '$f(-1 - m) \\equiv f(m) \\pmod{n}$', tone: 'violet', tag: 'mirror' },
        ],
      },
      {
        label: '3. Upper Bound on Distinct Visited Leaves',
        lines: [
          {
            math: 'm \\equiv n - 1 - m \\pmod{n} \\iff 2m \\equiv n - 1 \\pmod{n} \\iff m \\equiv \\frac{n - 1}{2} \\pmod{n}',
            reason: 'Because $\\gcd(2, n) = 1$, Thm 4.5 shows the reflection has a unique fixed point $(n - 1)/2$.',
          },
          {
            math: '|\\operatorname{Im}(f \\bmod n)| \\le 1 + \\frac{n - 1}{2} = \\frac{n + 1}{2} < n \\quad (\\forall \\text{ odd } n \\ge 3)',
            reason: 'The remaining $n - 1$ residues collapse into $(n - 1)/2$ pairs, so at least $(n - 1)/2$ leaves are missed.',
            highlight: true,
          },
        ],
        math: ['|\\operatorname{Im}(f \\bmod n)| \\le 1 + \\frac{n - 1}{2} = \\frac{n + 1}{2} < n \\quad (n \\ge 3)'],
        note: 'The involution $m \\mapsto n - 1 - m$ fixes only $m = (n - 1)/2$ and groups the other $n - 1$ residues into $(n - 1)/2$ pairs taking the same value of $f(m)$. Hence at most $(n + 1)/2 < n$ leaves are ever visited (for $n = 5$, only $\\{0, 2, 4\\}$), so $n$ cannot be odd.',
        tag: 'cap',
        chips: [{ text: '$\\le \\frac{n+1}{2} < n$ leaves visited', tone: 'red', tag: 'cap' }],
      },
    ],
    takeaway:
      'In fact, triangular numbers $\\frac{m(m + 1)}{2} \\pmod{n}$ cover all $n$ residues if and only if $n$ is a power of $2$; for any odd $n \\ge 3$, the reflection $m \\leftrightarrow -1 - m$ caps the image at $(n + 1)/2$ classes.',
    pitfall:
      'Translating "skip $j$ leaves" as stepping by $j$ instead of $j + 1$, or multiplying $\\frac{(k + 1)(k + 2)}{2}$ by $2$ without noting why $\\gcd(2, n) = 1$ is required: for even $n$ (such as $n = 4$), multiplication by $2$ is no longer a bijection on $\\mathbb{Z}/n\\mathbb{Z}$, and all four leaves are visited.',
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
    hint:
      'Multiply the second congruence $2x + 4y \\equiv 5 \\pmod{7}$ by $2$ so the $x$-coefficients match, then subtract to solve for $y$ and $x$ modulo $7$ before evaluating $11x + 5y \\pmod{7}$.',
    keyIdea:
      'Because the modulus $7$ is prime, we can solve for $x$ and $y$ modulo $7$ by ordinary linear elimination: doubling $2x + 4y \\equiv 5$ matches the $4x$ coefficient in $4x + 3y \\equiv 2$, isolating $y$ in one subtraction.',
    steps: [
      {
        label: '1. Eliminate x Modulo 7',
        whyMove:
          'Because $7$ is prime, multiplying the second congruence by $2$ is reversible (Thm 4.3) and matches the $4x$ term in the first congruence so subtraction isolates $y$.',
        lines: [
          {
            math: '4x + 3y \\equiv 2 \\pmod{7}, \\qquad 2x + 4y \\equiv 5 \\pmod{7}',
            reason: 'Translate both remainder statements into linear congruences modulo $7$.',
          },
          {
            math: '2(2x + 4y) \\equiv 2 \\cdot 5 \\implies 4x + 8y \\equiv 10 \\equiv 3 \\pmod{7}',
            reason: 'Double the second congruence ($\\gcd(2, 7) = 1$) to match the coefficient $4$ of $x$.',
          },
          {
            math: '(4x + 8y) - (4x + 3y) \\equiv 3 - 2 \\pmod{7} \\implies 5y \\equiv 1 \\pmod{7}',
            reason: 'Subtract the first congruence from the doubled second congruence to eliminate $x$.',
            highlight: true,
          },
        ],
        math: ['4x + 3y \\equiv 2,\\; 2x + 4y \\equiv 5 \\pmod{7} \\implies 4x + 8y \\equiv 10 \\equiv 3 \\pmod{7}', '(4x + 8y) - (4x + 3y) \\equiv 3 - 2 \\implies 5y \\equiv 1 \\pmod{7}'],
        note: 'Doubling the second congruence matches the $4x$ term in the first; subtracting the two congruences eliminates $x$ and leaves $5y \\equiv 1 \\pmod{7}$.',
        tag: 'elim',
        chips: [{ text: '$5y \\equiv 1 \\pmod{7}$', tone: 'blue', tag: 'elim' }],
      },
      {
        label: '2. Invert 5 (mod 7) and Back-Substitute for x',
        whyMove:
          'Invert $5$ modulo the prime $7$ via $3 \\cdot 5 \\equiv 1 \\pmod{7}$ (Thm 4.5), back-substitute for $x$, and verify both original congruences before computing the target expression.',
        lines: [
          {
            math: '3 \\cdot 5 = 15 \\equiv 1 \\pmod{7} \\implies y \\equiv 3 \\pmod{7}',
            reason: 'Multiply $5y \\equiv 1 \\pmod{7}$ by $5^{-1} \\equiv 3 \\pmod{7}$.',
          },
          {
            math: '4x + 3(3) \\equiv 2 \\pmod{7} \\iff 4x \\equiv -7 \\equiv 0 \\pmod{7} \\iff x \\equiv 0 \\pmod{7}',
            reason: 'Cancel $4$ using $\\gcd(4, 7) = 1$ (Thm 4.3), yielding $(x, y) \\equiv (0, 3) \\pmod{7}$.',
            highlight: true,
          },
          {
            math: '4(0) + 3(3) = 9 \\equiv 2 \\pmod{7}, \\qquad 2(0) + 4(3) = 12 \\equiv 5 \\pmod{7}',
            reason: 'Direct check confirms both original congruences hold.',
          },
        ],
        math: ['3 \\cdot 5 = 15 \\equiv 1 \\pmod{7} \\implies y \\equiv 3 \\pmod{7}', '4x + 3(3) \\equiv 2 \\implies 4x \\equiv -7 \\equiv 0 \\implies x \\equiv 0 \\pmod{7}'],
        note: 'Multiplying $5y \\equiv 1 \\pmod{7}$ by $3$ yields $y \\equiv 3 \\pmod{7}$. Substituting into $4x + 3y \\equiv 2 \\pmod{7}$ gives $4x \\equiv 0 \\pmod{7}$, hence $x \\equiv 0 \\pmod{7}$ since $\\gcd(4, 7) = 1$; checking $2(0) + 4(3) = 12 \\equiv 5 \\pmod{7}$ confirms the pair.',
        isKeyManipulation: true,
        tag: 'solve',
        chips: [{ text: '$(x, y) \\equiv (0, 3) \\pmod{7}$', tone: 'gold', tag: 'solve' }],
      },
      {
        label: '3. Evaluate 11x + 5y (mod 7)',
        lines: [
          {
            math: '11x + 5y \\equiv 11(0) + 5(3) = 15 = 2 \\cdot 7 + 1 \\equiv 1 \\pmod{7} \\implies \\text{Option (B)}',
            reason: 'Substitute $(x, y) \\equiv (0, 3) \\pmod{7}$ by Thm 4.2(2) to obtain remainder $1$.',
            highlight: true,
          },
        ],
        math: ['11x + 5y \\equiv 11(0) + 5(3) = 15 \\equiv 1 \\pmod{7} \\implies \\text{Option (B)}'],
        note: 'Substituting $(x, y) \\equiv (0, 3) \\pmod{7}$ into $11x + 5y$ yields $15 \\equiv 1 \\pmod{7}$, so the remainder is $1$, corresponding to Option (B).',
        tag: 'ans',
        chips: [{ text: 'Option (B): $1$', tone: 'green', tag: 'ans' }],
      },
    ],
    takeaway:
      'Over a prime modulus $p$, linear elimination behaves just like algebra over $\\mathbb{Q}$ because every nonzero residue is invertible (Lemma 4.6); plugging $(x, y)$ back into both initial congruences verifies the arithmetic.',
    pitfall:
      'Subtracting the two congruences in reverse order to get $5y \\equiv -1 \\pmod{7}$ (giving $y \\equiv 4$ instead of $3$), or forgetting to double the right-hand side of $2x + 4y \\equiv 5 \\pmod{7}$ to $10 \\equiv 3 \\pmod{7}$. Substituting $(x, y) \\equiv (0, 3)$ back into both initial congruences catches these slips.',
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
    priority: 'essential',
    page: 163,
    statement:
      'The number of positive integers $n$ less than or equal to $22$ such that $7$ divides $n^5 + 4n^4 + 3n^3 + 2022$ is: (A) $7$ (B) $8$ (C) $9$ (D) $10$.',
    hint:
      'Reduce $2022 \\pmod{7}$ first and evaluate the polynomial on the balanced residues $\\{0, \\pm 1, \\pm 2, \\pm 3\\}$ modulo $7$. Count how many integers in $[1, 22]$ fall into each root class, watching the extra entry $22 \\equiv 1 \\pmod{7}$.',
    keyIdea:
      'Divisibility of an integer polynomial $P(n)$ by $7$ depends only on $n \\bmod 7$ (Theorem 4.2(3)), and $7$ is small enough to check all seven classes directly once $2022$ is reduced to $-1 \\pmod{7}$ and representatives are chosen in $\\{0, \\pm 1, \\pm 2, \\pm 3\\}$.',
    steps: [
      {
        label: '1. Reduce the Constant Term Modulo 7',
        whyMove:
          'By polynomial congruence invariance (Thm 4.2(3)), $7 \\mid P(n)$ depends solely on $n \\bmod 7$; first shrink the large constant $2022$ to its smallest residue $-1 \\pmod{7}$.',
        lines: [
          {
            math: 'P(n) := n^5 + 4n^4 + 3n^3 + 2022, \\qquad 2022 = 7 \\cdot 288 + 6 \\equiv -1 \\pmod{7}',
            reason: 'Divide $2022$ by $7$ to replace $+2022$ by $-1$ modulo $7$.',
          },
          {
            math: 'P(n) \\equiv n^5 + 4n^4 + 3n^3 - 1 \\pmod{7}',
            reason: 'We only need to test the reduced polynomial across a single CRS modulo $7$ (Thm 4.2(3)).',
            highlight: true,
          },
        ],
        math: [
          'P(n) := n^5 + 4n^4 + 3n^3 + 2022',
          '2022 = 7 \\cdot 288 + 6 \\equiv -1 \\pmod{7} \\implies P(n) \\equiv n^5 + 4n^4 + 3n^3 - 1 \\pmod{7}',
        ],
        note: 'Since $2022 = 7 \\cdot 288 + 6 \\equiv -1 \\pmod{7}$, Theorem 4.2(3) lets us replace $P(n)$ by $n^5 + 4n^4 + 3n^3 - 1$ modulo $7$ and evaluate only on a single complete residue system.',
        tag: 'red',
        chips: [{ text: '$2022 \\equiv -1 \\pmod{7}$', tone: 'blue', tag: 'red' }],
      },
      {
        label: '2. Evaluate P(n) on the Balanced CRS {0, ±1, ±2, ±3}',
        whyMove:
          'Use the least-absolute CRS $\\{0, \\pm 1, \\pm 2, \\pm 3\\}$ (Def 4.4(1)) rather than $\\{0, \\dots, 6\\}$ so fifth powers stay tiny ($2^3 \\equiv 1$ and $3^3 \\equiv -1 \\pmod{7}$).',
        lines: [
          {
            math: '\\begin{aligned} P(0) &\\equiv -1 \\equiv 6, \\qquad P(1) \\equiv 1 + 4 + 3 - 1 = 7 \\equiv 0, \\\\ P(-1) &\\equiv -1 + 4 - 3 - 1 = -1 \\equiv 6 \\pmod{7} \\end{aligned}',
            reason: 'Evaluate at $0$ and $\\pm 1$: only $n \\equiv 1 \\pmod{7}$ is a root among these three.',
          },
          {
            math: '\\begin{aligned} 2^3 \\equiv 1 \\implies P(2) &\\equiv 4 + 8 + 3 - 1 = 14 \\equiv 0, \\\\ P(-2) &\\equiv -4 + 8 - 3 - 1 = 0 \\pmod{7} \\end{aligned}',
            reason: 'Using $2^3 \\equiv 1$ ($2^4 \\equiv 2, 2^5 \\equiv 4$) and $(-2)^3 \\equiv -1$, both $n \\equiv 2$ and $n \\equiv -2 \\equiv 5 \\pmod{7}$ are roots.',
          },
          {
            math: '\\begin{aligned} 3^3 \\equiv -1 \\implies P(3) &\\equiv -2 - 12 - 3 - 1 = -18 \\equiv 3, \\\\ P(-3) &\\equiv 2 - 12 + 3 - 1 = -8 \\equiv 6 \\pmod{7} \\end{aligned}',
            reason: 'Using $3^3 \\equiv -1$ ($3^4 \\equiv -3, 3^5 \\equiv -2$) and $(-3)^3 \\equiv 1$, neither $\\pm 3$ vanishes, leaving $n \\equiv 1, 2, 5 \\pmod{7}$.',
            highlight: true,
          },
        ],
        math: [
          'P(0) \\equiv -1 \\equiv 6,\\quad P(1) \\equiv 7 \\equiv 0,\\quad P(2) \\equiv 14 \\equiv 0,\\quad P(3) \\equiv -2 - 12 - 3 - 1 = -18 \\equiv 3 \\pmod{7}',
          'P(-3) \\equiv 2 - 12 + 3 - 1 = -8 \\equiv 6,\\quad P(-2) \\equiv -4 + 8 - 3 - 1 = 0,\\quad P(-1) \\equiv -1 \\equiv 6 \\pmod{7}',
        ],
        note: 'Testing the least-absolute CRS $\\{0, \\pm 1, \\pm 2, \\pm 3\\}$ keeps powers small ($3^3 \\equiv -1$, $2^3 \\equiv 1 \\pmod{7}$) and identifies the exact root classes modulo $7$: $n \\equiv 1, 2,$ and $-2 \\equiv 5 \\pmod{7}$.',
        isKeyManipulation: true,
        tag: 'crs7',
        chips: [{ text: '$n \\equiv 1, 2, 5 \\pmod{7}$', tone: 'gold', tag: 'crs7' }],
      },
      {
        label: '3. Count Solutions in {1, 2, …, 22}',
        lines: [
          {
            math: '22 = 3 \\cdot 7 + 1 \\implies \\{1, 8, 15, 22\\} \\; (4), \\quad \\{2, 9, 16\\} \\; (3), \\quad \\{5, 12, 19\\} \\; (3)',
            reason: 'Three full blocks of length $7$ give $3$ hits per class, plus the extra endpoint $22 \\equiv 1 \\pmod{7}$.',
          },
          {
            math: '\\text{Total solutions in } [1, 22] = 4 + 3 + 3 = 10 \\implies \\text{Option (D)}',
            reason: 'Summing all three root classes yields $10$ qualifying values of $n$.',
            highlight: true,
          },
        ],
        math: ['22 = 3 \\cdot 7 + 1 \\implies \\{1, 8, 15, 22\\} \\cup \\{2, 9, 16\\} \\cup \\{5, 12, 19\\} \\implies 4 + 3 + 3 = 10'],
        note: 'Writing $22 = 3 \\cdot 7 + 1$ shows that $n \\equiv 1 \\pmod{7}$ occurs $4$ times in $\\{1, \\dots, 22\\}$ while $n \\equiv 2$ and $5 \\pmod{7}$ occur $3$ times each, giving $10$ solutions, Option (D).',
        tag: 'count',
        chips: [{ text: 'Option (D): $10$', tone: 'green', tag: 'count' }],
      },
    ],
    takeaway:
      'For $p \\mid P(n)$ over $[1, N]$ with small prime $p$, evaluate $P$ on the balanced CRS $\\{0, \\pm 1, \\dots, \\pm (p - 1)/2\\}$, and account for the extra element in every root class $r \\in \\{1, \\dots, N \\bmod p\\}$.',
    pitfall:
      'Multiplying the $3$ root classes modulo $7$ by $\\lfloor 22/7 \\rfloor = 3$ to get $9$ (Option (C)) and overlooking the endpoint $n = 22 \\equiv 1 \\pmod{7}$, which contributes a fourth solution in the root class $1 \\pmod{7}$. Also track odd-power signs carefully when evaluating $P(-2)$ and $P(-3)$.',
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
    hint:
      'Factor $374$ into distinct primes first. In any run of consecutive integers, even numbers already share a factor of $2$, so count the odd slots and use CRT to see how many consecutive odd numbers can be hit by the remaining primes.',
    keyIdea:
      'Factor $374 = 2 \\cdot 11 \\cdot 17$ first: every second integer is already eliminated by $2$, so we only need to see how many odd slots in a block of consecutive integers can be covered by $11$ and $17$, using CRT to build the longest blocked run.',
    steps: [
      {
        label: '1. Factor 374 and Construct 5 Non-Coprime Consecutive Integers via CRT',
        whyMove:
          'To maximize a blocked consecutive run, start on an even integer so the prime $2$ hits three positions ($a, a + 2, a + 4$) and use CRT to place $11$ and $17$ onto the two odd slots between them.',
        lines: [
          {
            math: '374 = 2 \\cdot 187 = 2 \\cdot 11 \\cdot 17',
            reason: 'Factor $374$ into pairwise coprime primes so CRT applies.',
          },
          {
            math: 'a \\equiv 0 \\pmod{2},\\quad a + 1 \\equiv 0 \\pmod{11},\\quad a + 3 \\equiv 0 \\pmod{17} \\implies a = 10 + 22t',
            reason: 'Merge $a \\equiv 0 \\pmod{2}$ and $a \\equiv 10 \\pmod{11}$ into $a \\equiv 10 \\pmod{22}$ via Thm 4.7.',
          },
          {
            math: '\\begin{aligned} 10 + 22t \\equiv 14 \\pmod{17} &\\iff 5t \\equiv 4 \\pmod{17} \\\\ &\\implies t \\equiv 7 \\cdot 4 = 28 \\equiv 11 \\pmod{17} \\implies a = 252 \\end{aligned}',
            reason: 'Multiply by $5^{-1} \\equiv 7 \\pmod{17}$ ($7 \\cdot 5 = 35 \\equiv 1$); then $252..256$ are hit by $2, 11, 2, 17, 2$, forcing $N \\ge 6$.',
            highlight: true,
          },
        ],
        math: [
          '374 = 2 \\cdot 11 \\cdot 17; \\qquad a \\equiv 0 \\pmod{2},\\; a + 1 \\equiv 0 \\pmod{11},\\; a + 3 \\equiv 0 \\pmod{17}',
          'a = 10 + 22t \\equiv 14 \\pmod{17} \\iff 5t \\equiv 4 \\implies t \\equiv 28 \\equiv 11 \\pmod{17} \\implies a = 252',
        ],
        note: 'Starting on an even integer $a$ lets $2$ cover $a, a + 2, a + 4$, while $11$ and $17$ cover the two odd gaps $a + 1$ and $a + 3$. Theorem 4.7 gives $a = 252$: the five numbers $252, 253, 254, 255, 256$ are divisible by $2, 11, 2, 17, 2$, forcing $N \\ge 6$.',
        tag: 'lower',
        chips: [
          { text: '$374 = 2 \\cdot 11 \\cdot 17$', tone: 'blue', tag: 'lower' },
          { text: '$\\{252..256\\} \\implies N \\ge 6$', tone: 'gold', tag: 'lower' },
        ],
      },
      {
        label: '2. Prove That N = 6 Always Leaves a Coprime Integer',
        whyMove:
          'Now prove the matching upper bound $N \\le 6$ by counting odd slots in any $6$-term block and comparing their span against $11$ and $17$.',
        lines: [
          {
            math: '\\text{Any } 6 \\text{ consecutive integers contain } 3 \\text{ odd integers: } \\{m,\\; m + 2,\\; m + 4\\}',
            reason: 'Three even integers are eliminated by $2$, leaving three odd candidates.',
          },
          {
            math: '(m + 4) - m = 4 < 11 < 17 \\implies \\le 1 \\text{ multiple of } 11,\\; \\le 1 \\text{ multiple of } 17',
            reason: 'Two distinct multiples of $p$ differ by at least $p > 4$, so each of $11, 17$ removes at most one odd slot.',
            highlight: true,
          },
        ],
        math: ['\\{m, m + 2, m + 4\\} \\text{ are the } 3 \\text{ odds}; \\qquad (m + 4) - m = 4 < 11 < 17'],
        note: 'Any $6$ consecutive positive integers contain exactly $3$ odd integers spanning a width of $4$. Because $4 < 11 < 17$, at most one of those three odd integers is divisible by $11$ and at most one is divisible by $17$.',
        isKeyManipulation: true,
        tag: 'upper',
        chips: [{ text: '$3 - 1 - 1 = 1$ survivor', tone: 'green', tag: 'upper' }],
      },
      {
        label: '3. Conclude Minimal N = 6',
        lines: [
          {
            math: '3 - 1 - 1 = 1 \\text{ surviving odd integer coprime to } 2 \\cdot 11 \\cdot 17 = 374 \\implies N \\le 6',
            reason: 'At least one of the three odd integers avoids $11$ and $17$ as well as $2$.',
          },
          {
            math: '6 \\le N \\le 6 \\implies N = 6 \\implies \\text{Option (C)}',
            reason: 'Matching lower and upper bounds pin the exact minimal value to $N = 6$.',
            highlight: true,
          },
        ],
        math: ['6 \\le N \\le 6 \\implies N = 6 \\implies \\text{Option (C)}'],
        note: 'Among the three odd integers in any block of $6$, at least one avoids $11$ and $17$ as well as $2$, making it coprime to $374$. Combining both bounds gives $N = 6$, Option (C).',
        tag: 'ans',
        chips: [{ text: 'Option (C): $6$', tone: 'violet', tag: 'ans' }],
      },
    ],
    takeaway:
      'For $M = 2 p_1 \\cdots p_r$ with primes $p_i > 2r$, a run of $2r + 1$ consecutive integers starting even has $r$ odd slots (coverable by CRT), whereas $2r + 2$ always has $r + 1$ odd slots, giving $N_{\\min} = 2r + 2$.',
    pitfall:
      'Avoid guessing $N = 4$ by assuming $3$ prime factors block at most $3$ integers, or guessing $N = 5$ by starting the blocked run on an odd integer, which blocks only $4$ terms.\n\nStarting on an even integer lets $2$ cover three of the five slots, and CRT is needed to verify that a $5$-term blocked run such as $\\{252, 253, 254, 255, 256\\}$ exists.',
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
    hint:
      'Express $a_{n+1} = \\tan((n + 1)\\theta)$ in terms of $a_n$ and $\\tan(\\theta) = 2$ by the tangent addition formula. Assuming $a_n = p_n/q_n$ with $q_n$ odd, check the parity of the new denominator $q_n - 2p_n$.',
    keyIdea:
      'The tangent addition formula expresses $\\tan((n + 1)\\theta)$ in terms of $\\tan(n\\theta)$ and $2$, with denominator $1 - 2\\tan(n\\theta)$; writing $\\tan(n\\theta) = p_n/q_n$ with $q_n$ odd gives a new denominator $q_n - 2p_n \\equiv q_n \\equiv 1 \\pmod{2}$, which stays odd and therefore also guarantees $\\cos((n + 1)\\theta) \\ne 0$.',
    steps: [
      {
        label: '1. Strengthen the Induction Hypothesis Inside ℤ₍₂₎',
        whyMove:
          'Before invoking the tangent addition formula, include $\\cos(n\\theta) \\ne 0$ in the induction statement so well-definedness of $\\tan(n\\theta)$ is proved alongside membership in $\\mathbb{Z}_{(2)}$.',
        lines: [
          {
            math: '\\mathcal{P}(n): \\quad \\cos(n\\theta) \\ne 0 \\;\\land\\; a_n = \\tan(n\\theta) = \\frac{p_n}{q_n} \\in \\mathbb{Z}_{(2)} \\quad (p_n, q_n \\in \\mathbb{Z},\\; q_n \\text{ odd})',
            reason: 'Frame odd-denominator rationality as membership in the localization ring $\\mathbb{Z}_{(2)}$ (Lem 4.12(3)).',
          },
          {
            math: 'n = 1: \\quad \\tan\\theta = 2 = \\frac{2}{1} \\implies \\cos\\theta \\ne 0 \\;\\land\\; q_1 = 1 \\text{ odd}',
            reason: 'The base case holds because $\\tan\\theta = 2$ is given finite and has odd denominator $1$.',
            highlight: true,
          },
        ],
        math: ['\\cos(n\\theta) \\ne 0 \\quad \\text{and} \\quad a_n = \\tan(n\\theta) = \\frac{p_n}{q_n} \\in \\mathbb{Z}_{(2)} \\; (p_n, q_n \\in \\mathbb{Z},\\; q_n \\text{ odd})'],
        note: 'To make the tangent addition formula rigorous at every step, include $\\cos(n\\theta) \\ne 0$ in the induction hypothesis alongside $a_n = p_n/q_n \\in \\mathbb{Z}_{(2)}$. The base case $n = 1$ holds since $\\tan\\theta = 2/1$ is well-defined and has odd denominator $1$.',
        tag: 'base',
        chips: [{ text: '$a_1 = 2/1 \\in \\mathbb{Z}_{(2)}$', tone: 'blue', tag: 'base' }],
      },
      {
        label: '2. Prove cos((n + 1)θ) ≠ 0 via Parity of qₙ - 2pₙ',
        whyMove:
          'Expand $\\cos((n + 1)\\theta)$ first and check $q_{n+1} = q_n - 2p_n \\pmod{2}$: an odd integer can never equal $0$, proving well-definedness and oddness in one congruence.',
        lines: [
          {
            math: '\\cos((n + 1)\\theta) = \\cos(n\\theta)\\cos\\theta - \\sin(n\\theta)\\sin\\theta = \\cos(n\\theta)\\cos\\theta\\bigl(1 - \\tan(n\\theta)\\tan\\theta\\bigr)',
            reason: 'Factor out $\\cos(n\\theta)\\cos\\theta \\ne 0$ using the induction hypothesis.',
          },
          {
            math: '1 - \\tan(n\\theta)\\tan\\theta = 1 - \\frac{2p_n}{q_n} = \\frac{q_n - 2p_n}{q_n}, \\qquad q_{n+1} := q_n - 2p_n',
            reason: 'Rewrite the factor in terms of the integers $p_n, q_n$.',
          },
          {
            math: 'q_n \\equiv 1 \\pmod{2} \\implies q_{n+1} = q_n - 2p_n \\equiv 1 \\pmod{2} \\implies q_{n+1} \\ne 0',
            reason: 'Because $q_{n+1}$ is odd, it cannot vanish, so $\\cos((n + 1)\\theta) \\ne 0$ and $\\tan((n + 1)\\theta)$ is well-defined.',
            highlight: true,
          },
        ],
        math: ['\\cos((n + 1)\\theta) = \\cos(n\\theta)\\cos\\theta\\bigl(1 - \\tan(n\\theta)\\tan\\theta\\bigr) = \\cos(n\\theta)\\cos\\theta \\cdot \\frac{q_n - 2p_n}{q_n}'],
        note: 'Since $q_n$ is odd and $2p_n$ is even, $q_{n+1} := q_n - 2p_n \\equiv 1 \\pmod{2}$ is odd and therefore nonzero. Together with $\\cos(n\\theta) \\ne 0$ and $\\cos\\theta \\ne 0$, this ensures $\\cos((n + 1)\\theta) \\ne 0$.',
        isKeyManipulation: true,
        tag: 'cosnz',
        chips: [
          { text: '$q_{n+1} = q_n - 2p_n \\equiv 1 \\pmod{2}$', tone: 'gold', tag: 'cosnz' },
          { text: '$\\cos((n+1)\\theta) \\ne 0$', tone: 'green', tag: 'cosnz' },
        ],
      },
      {
        label: '3. Apply the Tangent Addition Formula and Close Induction',
        lines: [
          {
            math: 'a_{n+1} = \\tan(n\\theta + \\theta) = \\frac{\\tan(n\\theta) + \\tan\\theta}{1 - \\tan(n\\theta)\\tan\\theta} = \\frac{p_n/q_n + 2}{1 - 2p_n/q_n} = \\frac{p_n + 2q_n}{q_n - 2p_n}',
            reason: 'Clear the common denominator $q_n \\ne 0$ using $\\cos((n + 1)\\theta) \\ne 0$ from Step 2.',
          },
          {
            math: 'p_{n+1} := p_n + 2q_n \\in \\mathbb{Z}, \\quad q_{n+1} = q_n - 2p_n \\equiv 1 \\pmod{2} \\implies a_{n+1} = \\frac{p_{n+1}}{q_{n+1}} \\in \\mathbb{Z}_{(2)}',
            reason: 'Canceling any common divisor of $p_{n+1}$ and $q_{n+1}$ divides $q_{n+1}$ by an odd factor, keeping it odd.',
            highlight: true,
          },
        ],
        math: ['a_{n+1} = \\tan(n\\theta + \\theta) = \\frac{\\tan(n\\theta) + \\tan\\theta}{1 - \\tan(n\\theta)\\tan\\theta} = \\frac{p_n/q_n + 2}{1 - 2p_n/q_n} = \\frac{p_n + 2q_n}{q_n - 2p_n} = \\frac{p_{n+1}}{q_{n+1}}'],
        note: 'Both $p_{n+1} = p_n + 2q_n$ and $q_{n+1} = q_n - 2p_n$ are integers, and $q_{n+1}$ is odd. Reducing $p_{n+1}/q_{n+1}$ to lowest terms only divides $q_{n+1}$ by an odd divisor, so the denominator remains odd and the induction is complete.',
        tag: 'step',
        chips: [{ text: '$a_{n+1} \\in \\mathbb{Z}_{(2)}$', tone: 'violet', tag: 'step' }],
      },
    ],
    altSolutions: [
      {
        title: 'De Moivre Recurrence Proof via (1 + 2i)ⁿ',
        summary: 'Use $\\cos(n\\theta) + i\\sin(n\\theta) = \\cos^n\\theta (1 + 2i)^n$ to track $x_n = \\operatorname{Re}((1 + 2i)^n)$ modulo $2$.',
        steps: [
          {
            label: '1. Expand via De Moivre’s Theorem',
            whyMove:
              'Replace tangent fractions with integer Gaussian-integer powers $(1 + 2i)^n = x_n + i y_n$ so $\\cos(n\\theta)$ and $\\sin(n\\theta)$ become proportional to integer sequences $(x_n, y_n)$.',
            lines: [
              {
                math: '\\tan\\theta = 2 \\implies \\cos\\theta \\ne 0 \\;\\land\\; \\cos\\theta + i\\sin\\theta = \\cos\\theta\\,(1 + 2i)',
                reason: 'Factor out $\\cos\\theta$ to separate the real scaling factor from the Gaussian integer $1 + 2i$.',
              },
              {
                math: '\\cos(n\\theta) + i\\sin(n\\theta) = \\cos^n\\theta\\,(1 + 2i)^n = \\cos^n\\theta\\,(x_n + i y_n) \\quad (x_n, y_n \\in \\mathbb{Z})',
                reason: 'By De Moivre’s Theorem, $\\cos(n\\theta) = x_n \\cos^n\\theta$ and $\\sin(n\\theta) = y_n \\cos^n\\theta$ with $x_1 = 1, y_1 = 2$.',
                highlight: true,
              },
            ],
            math: ['\\cos(n\\theta) + i\\sin(n\\theta) = \\cos^n\\theta\\,(1 + 2i)^n = \\cos^n\\theta\\,(x_n + i y_n) \\quad (x_n, y_n \\in \\mathbb{Z})'],
            note: 'Because $\\tan\\theta = 2$, we have $\\cos\\theta + i\\sin\\theta = \\cos\\theta(1 + 2i)$. Raising to the $n$-th power defines integer sequences $(x_n, y_n)$ with $x_1 = 1, y_1 = 2$ and $\\cos(n\\theta) = x_n \\cos^n\\theta$.',
            tag: 'demoivre',
            chips: [{ text: '$(1 + 2i)^n = x_n + i y_n$', tone: 'blue', tag: 'demoivre' }],
          },
          {
            label: '2. Reduce the Recurrence xₙ₊₁ = xₙ - 2yₙ Modulo 2',
            whyMove:
              'Multiply by $1 + 2i$ and reduce modulo $2$: the $2y_n$ term vanishes, locking every denominator $x_n$ at $1 \\pmod{2}$ (hence nonzero and odd).',
            lines: [
              {
                math: '(x_n + i y_n)(1 + 2i) = (x_n - 2y_n) + i(y_n + 2x_n) \\implies x_{n+1} = x_n - 2y_n \\equiv x_n \\pmod{2}',
                reason: 'Reading the real part shows $x_n$ is invariant modulo $2$.',
              },
              {
                math: 'x_n \\equiv x_1 = 1 \\pmod{2} \\implies x_n \\ne 0 \\implies \\cos(n\\theta) \\ne 0 \\;\\land\\; a_n = \\frac{y_n}{x_n} \\in \\mathbb{Z}_{(2)}',
                reason: 'Every $x_n$ is odd (hence nonzero), proving $a_n = y_n/x_n$ is rational with an odd denominator.',
                highlight: true,
              },
            ],
            math: ['x_{n+1} = x_n - 2y_n \\equiv x_n \\equiv \\dots \\equiv x_1 = 1 \\pmod{2} \\implies x_n \\ne 0,\\; a_n = \\frac{y_n}{x_n} \\in \\mathbb{Z}_{(2)}'],
            note: 'Multiplying $(x_n + i y_n)(1 + 2i)$ gives $x_{n+1} = x_n - 2y_n \\equiv x_n \\pmod{2}$. By induction every $x_n$ is odd, hence nonzero, so $\\cos(n\\theta) \\ne 0$ and $a_n = y_n / x_n$ is rational with an odd denominator.',
            isKeyManipulation: true,
            tag: 'mod2',
            chips: [{ text: '$x_n \\equiv 1 \\pmod{2} \\implies a_n = y_n/x_n$', tone: 'green', tag: 'mod2' }],
          },
        ],
      },
    ],
    takeaway:
      'Being rational with an odd denominator is precisely membership in $\\mathbb{Z}_{(2)}$ by Lemma 4.12(3). Checking denominator parity proves well-definedness $q_{n+1} \\ne 0$ and preserves $\\mathbb{Z}_{(2)}$ in one step.',
    pitfall:
      'Applying $\\tan((n + 1)\\theta) = \\frac{\\tan(n\\theta) + 2}{1 - 2\\tan(n\\theta)}$ without first proving that the denominator $1 - 2\\tan(n\\theta)$ is nonzero (equivalently, $\\cos((n + 1)\\theta) \\neq 0$): showing $q_n - 2p_n \\equiv 1 \\pmod{2}$ rules out $q_n - 2p_n = 0$ and preserves the odd denominator together.',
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
    hint:
      'Verify the ring axioms $1 \\in W$, $a - b \\in W$, and $ab \\in W$ directly for $S$ and $T$ by taking common denominators. Ask whether the allowed denominator sets $\\{2^n\\}$ and $\\{\\text{odd integers}\\}$ are closed under multiplication.',
    keyIdea:
      'Both $S$ and $T$ restrict denominators to a subset of integers closed under multiplication (powers of $2$ in $S$, odd integers in $T$), which is the exact property needed for common denominators and products to stay inside the set.',
    steps: [
      {
        label: '1. Verify S = {m/2ⁿ : m, n ∈ ℤ} Is a Ring',
        whyMove:
          'Check $1 \\in S$, closure under subtraction, and closure under multiplication directly; take $N = \\max(n_1, n_2)$ so the numerator exponents $N - n_1, N - n_2$ stay nonnegative even when $n_1, n_2 < 0$.',
        lines: [
          {
            math: '1 = \\frac{1}{2^0} \\in S',
            reason: 'Taking $m = 1, n = 0$ verifies the multiplicative identity lies in $S$.',
          },
          {
            math: 'N := \\max(n_1, n_2) \\implies \\frac{m_1}{2^{n_1}} - \\frac{m_2}{2^{n_2}} = \\frac{m_1 2^{N - n_1} - m_2 2^{N - n_2}}{2^N} \\in S',
            reason: 'Since $N - n_1, N - n_2 \\ge 0$, the numerator is an integer and the denominator is $2^N$.',
          },
          {
            math: '\\frac{m_1}{2^{n_1}} \\cdot \\frac{m_2}{2^{n_2}} = \\frac{m_1 m_2}{2^{n_1 + n_2}} \\in S \\implies S = \\mathbb{Z}[1/2] \\text{ is a ring}',
            reason: 'Products stay in $S$ because $m_1 m_2, n_1 + n_2 \\in \\mathbb{Z}$, completing all three ring axioms.',
            highlight: true,
          },
        ],
        math: [
          '1 = \\frac{1}{2^0} \\in S; \\qquad N = \\max(n_1, n_2) \\implies \\frac{m_1}{2^{n_1}} - \\frac{m_2}{2^{n_2}} = \\frac{m_1 2^{N - n_1} - m_2 2^{N - n_2}}{2^N} \\in S',
          '\\frac{m_1}{2^{n_1}} \\cdot \\frac{m_2}{2^{n_2}} = \\frac{m_1 m_2}{2^{n_1 + n_2}} \\in S',
        ],
        note: 'Choosing $N = \\max(n_1, n_2)$ makes both $N - n_1$ and $N - n_2$ nonnegative integers, so the numerator is an integer and the denominator remains a power of $2$. Together with $1 = 1/2^0$ and multiplicative closure, $S = \\mathbb{Z}[1/2]$ is a ring.',
        tag: 'dyadic',
        chips: [{ text: '$S = \\mathbb{Z}[1/2]$ is a ring', tone: 'blue', tag: 'dyadic' }],
      },
      {
        label: '2. Verify T = {p/q : p, q ∈ ℤ, q odd} = ℤ₍₂₎ Is a Ring',
        whyMove:
          'Recognize $T$ as the localization ring $\\mathbb{Z}_{(2)}$ from Lem 4.12(3): closure hinges on the single fact that a product of two odd integers is odd (and nonzero).',
        lines: [
          {
            math: '1 = \\frac{1}{1} \\in T; \\qquad q_1, q_2 \\text{ odd} \\implies q_1 q_2 \\text{ odd and nonzero}',
            reason: 'Odd integers contain $1$ and are closed under multiplication (no odd integer equals $0$).',
          },
          {
            math: '\\frac{p_1}{q_1} - \\frac{p_2}{q_2} = \\frac{p_1 q_2 - p_2 q_1}{q_1 q_2} \\in T, \\qquad \\frac{p_1}{q_1} \\cdot \\frac{p_2}{q_2} = \\frac{p_1 p_2}{q_1 q_2} \\in T',
            reason: 'Both difference and product share the odd denominator $q_1 q_2$, proving $T = \\mathbb{Z}_{(2)}$ is a ring (Lem 4.12(3)).',
            highlight: true,
          },
        ],
        math: [
          '1 = \\frac{1}{1} \\in T; \\qquad q_1, q_2 \\text{ odd} \\implies q_1 q_2 \\text{ odd}',
          '\\frac{p_1}{q_1} - \\frac{p_2}{q_2} = \\frac{p_1 q_2 - p_2 q_1}{q_1 q_2} \\in T, \\qquad \\frac{p_1}{q_1} \\cdot \\frac{p_2}{q_2} = \\frac{p_1 p_2}{q_1 q_2} \\in T',
        ],
        note: 'Because the product of two odd integers is odd, both $p_1/q_1 - p_2/q_2$ and $(p_1/q_1)(p_2/q_2)$ can be written with the odd denominator $q_1 q_2$. This matches Lemma 4.12(3), confirming $T = \\mathbb{Z}_{(2)}$ is a ring.',
        isKeyManipulation: true,
        tag: 'loc2',
        chips: [{ text: '$T = \\mathbb{Z}_{(2)}$ is a ring', tone: 'gold', tag: 'loc2' }],
      },
      {
        label: '3. Select the Correct Option',
        lines: [
          {
            math: 'S = \\mathbb{Z}[1/2] \\text{ is a ring} \\;\\land\\; T = \\mathbb{Z}_{(2)} \\text{ is a ring} \\implies \\text{Option (D)}',
            reason: 'Both subsets contain $1$ and are closed under subtraction and multiplication.',
            highlight: true,
          },
        ],
        math: ['S \\text{ and } T \\text{ are both subrings of } \\mathbb{Q} \\implies \\text{Option (D)}'],
        note: 'Both $S = \\mathbb{Z}[1/2]$, with power-of-$2$ denominators, and $T = \\mathbb{Z}_{(2)}$, with odd denominators, contain $1$ and are closed under subtraction and multiplication. Hence both are rings, Option (D).',
        tag: 'ans',
        chips: [{ text: 'Option (D): both $S$ and $T$', tone: 'green', tag: 'ans' }],
      },
    ],
    takeaway:
      'In general, restricting denominators in $\\mathbb{Q}$ to any multiplicatively closed set $D \\subseteq \\mathbb{Z} \\setminus \\{0\\}$ containing $1$ produces a subring of $\\mathbb{Q}$ (a localization of $\\mathbb{Z}$).',
    pitfall:
      'Rejecting $T$ by worrying that adding two odd-denominator fractions could introduce an even denominator (the common denominator $q_1 q_2$ of two odd integers is always odd), or omitting $N = \\max(n_1, n_2)$ when verifying subtraction in $S$ for negative exponents $n_1, n_2 \\in \\mathbb{Z}$.',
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
    hint:
      'Use the polynomial divisibility rule $(a - b) \\mid (P(a) - P(b))$ from Theorem 4.2(3). In (b), apply it to all three pairs $(a, b)$, $(b, c)$, and $(c, a)$ to chain their differences into equal magnitudes.',
    keyIdea:
      'Whenever an unknown integer polynomial $P \\in \\mathbb{Z}[X]$ is constrained only by values at a few integers, Theorem 4.2(3) supplies $(a - b) \\mid (P(a) - P(b))$.\n\nIn part (b), applying this cyclically around $(a, b, c)$ chains three divisibilities into equal absolute differences.',
    steps: [
      {
        label: '1. Part (a): Apply (a - b) | (P(a) - P(b))',
        whyMove:
          'We know nothing about the degree or coefficients of $P \\in \\mathbb{Z}[X]$, so invoke the universal divisibility constraint $(a - b) \\mid (P(a) - P(b))$ from Thm 4.2(3) on $15$ and $7$.',
        lines: [
          {
            math: 'P \\in \\mathbb{Z}[X],\\; a \\ne b \\implies a \\equiv b \\pmod{|a - b|} \\xrightarrow{\\text{Thm 4.2(3)}} (a - b) \\mid (P(a) - P(b))',
            reason: 'Polynomial congruence invariance gives the integer divisibility rule for every pair of integers $a, b$.',
          },
          {
            math: '(15 - 7) \\mid (P(15) - P(7)) \\implies 8 \\mid (9 - 5) = 4 \\quad (\\text{contradiction})',
            reason: 'Because $8 \\nmid 4$, no polynomial $P \\in \\mathbb{Z}[X]$ can satisfy $P(7) = 5$ and $P(15) = 9$.',
            highlight: true,
          },
        ],
        math: ['a \\equiv b \\pmod{|a - b|} \\implies (a - b) \\mid (P(a) - P(b))', '(15 - 7) \\mid (P(15) - P(7)) \\implies 8 \\mid (9 - 5) = 4 \\; (\\text{contra.})'],
        note: 'Applying Theorem 4.2(3) to $15$ and $7$ requires $(15 - 7) \\mid (P(15) - P(7))$, i.e., $8 \\mid 4$, which is impossible. Hence no such polynomial $P \\in \\mathbb{Z}[X]$ exists.',
        tag: 'parta',
        chips: [{ text: '$8 \\mid 4 \\; (\\text{contra.})$', tone: 'red', tag: 'parta' }],
      },
      {
        label: '2. Part (b): Cyclic Divisibility Forces Equal Magnitudes',
        whyMove:
          'First dispose of the degenerate case where any two of $a, b, c$ match so every difference is nonzero, then chain the three cyclic divisibilities into an equality of absolute values.',
        lines: [
          {
            math: 'a = b \\implies b = P(a) = P(b) = c \\implies a = b = c \\quad (\\text{similarly if } b = c \\text{ or } c = a)',
            reason: 'Clear the zero-difference case first so Thm 1.5(f) applies safely to nonzero multiples.',
          },
          {
            math: '(a - b) \\mid (P(a) - P(b)) = (b - c), \\quad (b - c) \\mid (c - a), \\quad (c - a) \\mid (a - b)',
            reason: 'Apply Thm 4.2(3) to all three pairs $(a, b)$, $(b, c)$, and $(c, a)$ around the cycle.',
          },
          {
            math: '|a - b| \\le |b - c| \\le |c - a| \\le |a - b| \\implies |a - b| = |b - c| = |c - a| =: d > 0',
            reason: 'For nonzero integers, a divisor never exceeds its multiple in absolute value (Thm 1.5(f)), collapsing the cycle to one magnitude $d > 0$.',
            highlight: true,
          },
        ],
        math: [
          '(a - b) \\mid (b - c), \\qquad (b - c) \\mid (c - a), \\qquad (c - a) \\mid (a - b)',
          '|a - b| \\le |b - c| \\le |c - a| \\le |a - b| \\implies |a - b| = |b - c| = |c - a| = d',
        ],
        note: 'If any difference is $0$, say $a = b$, then $b = P(a) = P(b) = c$, giving $a = b = c$. Otherwise all three differences are nonzero, and the cyclic divisibility chain forces $|a - b| = |b - c| = |c - a| = d > 0$ by Theorem 1.5(f).',
        isKeyManipulation: true,
        tag: 'cyclic',
        chips: [{ text: '$|a - b| = |b - c| = |c - a| = d$', tone: 'gold', tag: 'cyclic' }],
      },
      {
        label: '3. Parity Contradiction on Three Terms ±d',
        lines: [
          {
            math: 'a - b,\\; b - c,\\; c - a \\in \\{+d, -d\\} \\implies (a - b) + (b - c) + (c - a) \\in \\{\\pm 3d,\\; \\pm d\\}',
            reason: 'Any sum of three signed copies of $d > 0$ is an odd multiple of $d$, hence nonzero.',
          },
          {
            math: '(a - b) + (b - c) + (c - a) = 0 \\notin \\{\\pm 3d,\\; \\pm d\\} \\implies \\text{contradiction} \\implies a = b = c',
            reason: 'The telescoping sum equals $0$, contradicting $d > 0$ and forcing $a = b = c$.',
            highlight: true,
          },
        ],
        math: ['(a - b) + (b - c) + (c - a) = 0 \\quad \\text{vs.} \\quad \\pm d \\pm d \\pm d \\in \\{\\pm 3d, \\pm d\\} \\not\\ni 0'],
        note: 'Summing the three differences gives $0$, whereas any sum of three terms from $\\{+d, -d\\}$ equals $\\pm d$ or $\\pm 3d$, which cannot vanish for $d > 0$. This contradiction forces $a = b = c$.',
        tag: 'signs',
        chips: [{ text: '$\\pm d \\pm d \\pm d \\ne 0 \\implies a = b = c$', tone: 'green', tag: 'signs' }],
      },
    ],
    takeaway:
      'The identity $(a - b) \\mid (P(a) - P(b))$ rules out every odd-length cycle $P(a_1) = a_2, \\dots, P(a_{2k+1}) = a_1$ in $\\mathbb{Z}[X]$ by the same argument: an odd number of $\\pm d$ terms cannot sum to $0$ when $d > 0$.',
    pitfall:
      'Deducing $|a - b| \\le |b - c|$ from $(a - b) \\mid (b - c)$ without first handling the case where one difference is zero (Theorem 1.5(f) requires a nonzero multiple), or assuming the same proof forbids $2$-cycles: $P(X) = -X$ satisfies $P(1) = -1$ and $P(-1) = 1$, because an even number of $\\pm d$ terms can sum to $0$.',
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
    hint:
      'In (a), factor the quadratic and solve modulo $3$ and modulo $5$ separately before combining all pairs by CRT. In (b), compute $\\gcd(14, 21) = 7$ first and test whether the two remainders agree modulo $7$.',
    keyIdea:
      'In (a), factoring $(x + 1)(x + 2) \\equiv 0 \\pmod{15}$ does not stop at $x \\equiv -1, -2$ because $15$ is composite; splitting modulo $3$ and modulo $5$ lets us recombine all $2 \\times 2 = 4$ pairs via CRT. In (b), $\\gcd(14, 21) = 7$ means we must test compatibility modulo $7$ first.',
    steps: [
      {
        label: '1. Part (a): Factor and Split Across Primes 3 and 5',
        whyMove:
          'Because $15 = 3 \\cdot 5$ is composite, $\\mathbb{Z}/15\\mathbb{Z}$ has zero divisors (Lem 4.15); split the factored quadratic into prime moduli $3$ and $5$ where zero-product logic holds cleanly.',
        lines: [
          {
            math: '\\begin{aligned} x^2 + 3x + 2 = (x + 1)(x + 2) \\equiv 0 \\pmod{15} \\\\ \\iff (x + 1)(x + 2) \\equiv 0 \\pmod{3} \\;\\land\\; (x + 1)(x + 2) \\equiv 0 \\pmod{5} \\end{aligned}',
            reason: 'Split across the coprime prime moduli $3$ and $5$ via Thm 4.7.',
          },
          {
            math: 'x \\equiv -1, -2 \\implies x \\equiv 1, 2 \\pmod{3} \\;\\land\\; x \\equiv 3, 4 \\pmod{5}',
            reason: 'Over prime moduli $3$ and $5$, Lem 4.15(1) yields $2$ roots each, hence $2 \\times 2 = 4$ residue pairs.',
            highlight: true,
          },
        ],
        math: ['(x + 1)(x + 2) \\equiv 0 \\pmod{15} \\iff x \\equiv 1, 2 \\pmod{3} \\;\\text{ and }\\; x \\equiv 3, 4 \\pmod{5}'],
        note: 'Since $3$ and $5$ are prime, Lemma 4.15(1) gives $x \\equiv -1, -2$ (i.e., $1, 2 \\pmod{3}$ and $3, 4 \\pmod{5}$), yielding four independent residue pairs across $\\mathbb{Z}/3\\mathbb{Z} \\times \\mathbb{Z}/5\\mathbb{Z}$.',
        tag: 'roots',
        chips: [{ text: '$2 \\times 2 = 4$ root pairs', tone: 'blue', tag: 'roots' }],
      },
      {
        label: '2. Part (a): Recombine All 4 Pairs Modulo 15',
        whyMove:
          'Compute the CRT idempotents $e_3 = 10$ and $e_5 = 6$ modulo $15$ once so all four residue pairs lift via the single formula $x \\equiv 10 r_3 + 6 r_5 \\pmod{15}$.',
        lines: [
          {
            math: 'e_3 = 10 \\equiv (1 \\bmod 3,\\; 0 \\bmod 5), \\quad e_5 = 6 \\equiv (0 \\bmod 3,\\; 1 \\bmod 5) \\implies x \\equiv 10 r_3 + 6 r_5 \\pmod{15}',
            reason: 'Apply the orthogonal idempotent reconstruction of Thm 4.7.',
          },
          {
            math: '\\begin{aligned} (1, 3) &\\mapsto 28 \\equiv 13, &\\qquad (1, 4) &\\mapsto 34 \\equiv 4, \\\\ (2, 3) &\\mapsto 38 \\equiv 8, &\\qquad (2, 4) &\\mapsto 44 \\equiv 14 \\pmod{15} \\end{aligned}',
            reason: 'Evaluate all four pairs to find the complete root set $x \\equiv 4, 8, 13, 14 \\pmod{15}$.',
            highlight: true,
          },
        ],
        math: [
          '(1 \\bmod 3,\\; 3 \\bmod 5) \\to 13, \\qquad (1 \\bmod 3,\\; 4 \\bmod 5) \\to 4',
          '(2 \\bmod 3,\\; 3 \\bmod 5) \\to 8, \\qquad (2 \\bmod 3,\\; 4 \\bmod 5) \\to 14 \\pmod{15}',
        ],
        note: 'Applying CRT with $x \\equiv 10 r_3 + 6 r_5 \\pmod{15}$ for $x \\equiv r_3 \\pmod{3}$ and $x \\equiv r_5 \\pmod{5}$ (Theorem 4.7) maps the four pairs to $x \\equiv 4, 8, 13, 14 \\pmod{15}$.',
        isKeyManipulation: true,
        tag: 'crt15',
        chips: [{ text: '$x \\equiv 4, 8, 13, 14 \\pmod{15}$', tone: 'green', tag: 'crt15' }],
      },
      {
        label: '3. Part (b): Compatibility Check Modulo 7 and Adjusted Solution',
        whyMove:
          'Because $\\gcd(14, 21) = 7 > 1$, run the Generalized CRT compatibility check (Thm 4.8) modulo $7$ before trying to solve.',
        lines: [
          {
            math: '\\gcd(14, 21) = 7: \\quad 5 \\equiv 5 \\not\\equiv 4 \\equiv 11 \\pmod{7} \\implies \\text{no integer solution } n',
            reason: 'The remainders clash modulo $\\gcd(14, 21) = 7$, ruling out any solution by Thm 4.8.',
          },
          {
            math: '\\begin{aligned} 12 \\equiv 5 \\pmod{7} &\\implies \\bigl(n \\equiv 5 \\pmod{14} \\;\\land\\; n \\equiv 12 \\pmod{21} \\\\ &\\phantom{\\implies\\bigl(} \\iff n \\equiv 5 \\pmod{14} \\;\\land\\; n \\equiv 0 \\pmod{3}\\bigr) \\end{aligned}',
            reason: 'Replacing $11$ by $12$ restores mod $7$ agreement; dropping the redundant mod $7$ leaves $n \\equiv 0 \\pmod{3}$.',
          },
          {
            math: 'n = 5 + 14t \\in \\{5, 19, 33\\} \\implies 3 \\mid 33 \\implies n \\equiv 33 \\pmod{42} \\quad \\bigl(L = \\operatorname{lcm}(14, 21) = 42\\bigr)',
            reason: 'Testing lifts of $5 \\pmod{14}$ finds least positive $n = 33$ ($33 = 2\\cdot 14 + 5 = 21 + 12$).',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(14, 21) = 7: \\quad 5 \\equiv 5 \\not\\equiv 4 \\equiv 11 \\pmod{7} \\implies \\text{no solution}',
          '12 \\equiv 5 \\pmod{7} \\implies n \\equiv 5 \\pmod{14},\\; n \\equiv 0 \\pmod{3} \\implies n \\equiv 33 \\pmod{42}',
        ],
        note: 'Because $5 \\not\\equiv 11 \\pmod{7}$, Theorem 4.8 rules out any solution. Replacing $11$ by $12$ restores agreement modulo $7$ with modulus $\\operatorname{lcm}(14, 21) = 42$; testing $5, 19, 33$ for divisibility by $3$ yields $n = 33$ ($33 = 2 \\cdot 14 + 5 = 1 \\cdot 21 + 12$).',
        tag: 'compat',
        chips: [
          { text: '$n \\equiv 11$ fails mod $7$', tone: 'red', tag: 'compat' },
          { text: '$n \\equiv 33 \\pmod{42}$', tone: 'gold', tag: 'compat' },
        ],
      },
    ],
    takeaway:
      'Polynomial congruences modulo a composite $M = \\prod p_i^{e_i}$ split across prime powers via Theorem 4.7, multiplying root counts across primes, while non-coprime linear systems require checking compatibility modulo $\\gcd(m_i, m_j)$ first.',
    pitfall:
      'In part (a), do not stop at the two obvious roots $x \\equiv -1 \\equiv 14$ and $x \\equiv -2 \\equiv 13 \\pmod{15}$. Because $15 = 3 \\cdot 5$ is composite, CRT is needed to find the cross-solutions.\n\nThose are $x \\equiv 4$, where $5 \\mid (x + 1)$ and $3 \\mid (x + 2)$, and $x \\equiv 8$, where $3 \\mid (x + 1)$ and $5 \\mid (x + 2)$.\n\nIn part (b), the adjusted solution repeats modulo $\\operatorname{lcm}(14, 21) = 42$, not $14 \\cdot 21 = 294$.',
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
    hint:
      'Track consecutive pairs $(c_n, c_{n+1}) \\bmod k$ as states in the finite set $(\\mathbb{Z}/k\\mathbb{Z})^2$. Use Pigeonhole to obtain a repeat, then use $\\gcd(b, k) = 1$ to step the recurrence backward uniquely to index $n_0$.',
    keyIdea:
      'A single multiple $c_{n_0} \\equiv 0 \\pmod{k}$ might sit inside a preperiod unless the recurrence runs backward uniquely modulo $k$.\n\nThe hypothesis $\\gcd(k, b) = 1$ makes the state transition on $(\\mathbb{Z}/k\\mathbb{Z})^2$ invertible, upgrading eventual periodicity to pure periodicity by Lemma 4.13(2).',
    steps: [
      {
        label: '1. Collide State Pairs in (ℤ/kℤ)²',
        whyMove:
          'Because a second-order recurrence needs two consecutive terms to determine the next term, package $(c_n, c_{n+1}) \\bmod k$ into a finite state space of size $k^2$ and trigger a Pigeonhole repeat.',
        lines: [
          {
            math: '\\sigma_n := (c_n \\bmod k,\\; c_{n+1} \\bmod k) \\in (\\mathbb{Z}/k\\mathbb{Z})^2 \\quad (n \\ge 0)',
            reason: 'Define the residue state pair at index $n$ inside the $k^2$-element set $(\\mathbb{Z}/k\\mathbb{Z})^2$.',
          },
          {
            math: '|\\{\\sigma_0, \\sigma_1, \\dots, \\sigma_{k^2}\\}| \\le k^2 < k^2 + 1 \\implies \\exists\\, 0 \\le s < s + T \\le k^2:\\; \\sigma_{s+T} = \\sigma_s \\; (T \\ge 1)',
            reason: 'By Pigeonhole on the first $k^2 + 1$ states (Lem 4.13(2)), some state repeats after $T \\ge 1$ steps.',
            highlight: true,
          },
        ],
        math: ['\\sigma_n = (c_n \\bmod k,\\; c_{n+1} \\bmod k) \\in (\\mathbb{Z}/k\\mathbb{Z})^2 \\implies \\exists\\, 0 \\le s < s + T \\le k^2:\\; \\sigma_{s+T} = \\sigma_s'],
        note: 'There are only $k^2$ ordered pairs in $(\\mathbb{Z}/k\\mathbb{Z})^2$, so among the first $k^2 + 1$ state pairs $\\sigma_0, \\dots, \\sigma_{k^2}$, Pigeonhole guarantees indices $0 \\le s < s + T \\le k^2$ with $\\sigma_{s+T} = \\sigma_s$.',
        tag: 'states',
        chips: [{ text: '$|(\\mathbb{Z}/k\\mathbb{Z})^2| = k^2$', tone: 'blue', tag: 'states' }],
      },
      {
        label: '2. Invert the Transition Map Using gcd(b, k) = 1',
        whyMove:
          'Eventual periodicity starting at index $s$ would miss $n_0$ if $n_0 < s$; use $\\gcd(b, k) = 1$ to invert $b$ modulo $k$ and prove the transition map $\\tau$ runs backward uniquely.',
        lines: [
          {
            math: '\\tau : (\\mathbb{Z}/k\\mathbb{Z})^2 \\to (\\mathbb{Z}/k\\mathbb{Z})^2, \\qquad \\tau(x_0, x_1) = (x_1,\\; a x_1 + b x_0 \\bmod k), \\quad \\tau(\\sigma_n) = \\sigma_{n+1}',
            reason: 'Encode one forward step of $c_{n+2} = a c_{n+1} + b c_n \\pmod{k}$ as a deterministic map $\\tau$.',
          },
          {
            math: '\\begin{aligned} \\gcd(b, k) = 1 &\\xrightarrow{\\text{Thm 4.5}} \\exists!\\, b^{-1} \\pmod{k}, \\\\ x_2 \\equiv a x_1 + b x_0 \\pmod{k} &\\iff x_0 \\equiv b^{-1}(x_2 - a x_1) \\pmod{k} \\end{aligned}',
            reason: 'Solving uniquely for $x_0$ from $(x_1, x_2) = \\tau(x_0, x_1)$ proves $\\tau$ is injective on a finite set, hence bijective.',
            highlight: true,
          },
        ],
        math: ['\\tau(x_0, x_1) = (x_1,\\; a x_1 + b x_0 \\bmod k), \\qquad x_0 \\equiv b^{-1}(x_2 - a x_1) \\pmod{k}'],
        note: 'Because $\\gcd(b, k) = 1$, Theorem 4.5 provides $b^{-1} \\pmod{k}$, so $(c_{n+1}, c_{n+2}) \\pmod{k}$ determines $c_n \\equiv b^{-1}(c_{n+2} - a c_{n+1}) \\pmod{k}$ uniquely. Hence $\\tau$ is a bijection on $(\\mathbb{Z}/k\\mathbb{Z})^2$.',
        isKeyManipulation: true,
        tag: 'invert',
        chips: [{ text: '$\\gcd(b, k) = 1 \\implies \\tau \\text{ bijective}$', tone: 'gold', tag: 'invert' }],
      },
      {
        label: '3. Pull Back to Pure Periodicity and Infinitely Many Multiples',
        lines: [
          {
            math: '\\sigma_{s+T} = \\sigma_s \\implies \\tau^{-s}(\\sigma_{s+T}) = \\tau^{-s}(\\sigma_s) \\implies \\sigma_T = \\sigma_0',
            reason: 'Applying the inverse $\\tau^{-1}$ exactly $s$ times removes the preperiod (Lem 4.13(2)).',
          },
          {
            math: '\\begin{aligned} \\forall\\, n \\ge 0:\\; \\sigma_{n+T} &= \\tau^n(\\sigma_T) = \\tau^n(\\sigma_0) = \\sigma_n \\\\ &\\implies c_{n_0 + mT} \\equiv c_{n_0} \\equiv 0 \\pmod{k} \\quad (\\forall\\, m \\ge 0) \\end{aligned}',
            reason: 'Pure periodicity with $T \\ge 1$ repeats $k \\mid c_{n_0}$ at every shift $n_0 + T, n_0 + 2T, n_0 + 3T, \\dots$ forever.',
            highlight: true,
          },
        ],
        math: ['\\tau^{-s}(\\sigma_{s+T}) = \\tau^{-s}(\\sigma_s) \\implies \\sigma_T = \\sigma_0 \\implies k \\mid c_{n_0},\\; c_{n_0 + T},\\; c_{n_0 + 2T},\\; \\dots'],
        note: 'Applying $\\tau^{-1}$ $s$ times shifts $\\sigma_{s+T} = \\sigma_s$ back to $\\sigma_T = \\sigma_0$, so $\\sigma_{n + T} = \\sigma_n$ holds for all $n \\ge 0$. Repeatedly adding $T \\ge 1$ shows $c_{n_0 + T}, c_{n_0 + 2T}, c_{n_0 + 3T}, \\dots$ are all congruent to $c_{n_0} \\equiv 0 \\pmod{k}$, giving infinitely many multiples of $k$.',
        tag: 'pure',
        chips: [{ text: '$k \\mid c_{n_0}, c_{n_0 + T}, c_{n_0 + 2T}, \\dots$', tone: 'green', tag: 'pure' }],
      },
    ],
    takeaway:
      'Without $\\gcd(b, k) = 1$, an early value $c_{n_0} \\equiv 0 \\pmod{k}$ can lie inside a preperiod and never recur; invertibility of the trailing coefficient $b$ modulo $k$ is what guarantees pure periodicity.',
    pitfall:
      'Do not stop at eventual periodicity $\\sigma_{n + T} = \\sigma_n$ for $n \\ge s$ without inverting $\\tau$ to reach $n = 0$. If $n_0 < s$ sits inside the preperiod, eventual periodicity alone cannot ensure $c_{n_0}$ recurs.\n\nWithout $\\gcd(b, k) = 1$, the recurrence $c_{n+2} = c_{n+1} + 2c_n$ with $c_0 = 0, c_1 = 1$ reduces modulo $2$ to $(0, 1, 1, 1, \\dots)$, where $2$ divides only $c_0$.',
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
    hint:
      'In (a), rewrite $ax + by = ab - a - b$ as $a(x + 1) + b(y + 1) = ab$ and apply Euclid’s Lemma. In (b), use Lemma 4.9 to pick $y \\in \\{0, \\dots, a - 1\\}$ with $by \\equiv n \\pmod{a}$, then check the lower bound on $ax = n - by$.',
    keyIdea:
      'In (a), adding $a + b$ to both sides turns $ax + by = ab - a - b$ into $a(x + 1) + b(y + 1) = ab$, where coprimality forces each summand to be at least $ab$. In (b), to make $x \\ge 0$ in $ax = n - by$, choose $y$ as small as possible in its residue class modulo $a$: $\\{0, b, 2b, \\dots, (a - 1)b\\}$ forms a CRS modulo $a$.',
    steps: [
      {
        label: '1. Part (a): Shift ab - a - b = ax + by by a + b',
        whyMove:
          'Move $-a - b$ to the left side to clear the negative terms into positive integers $x + 1, y + 1 \\ge 1$, exposing divisibilities by $a$ and $b$ on $ab$.',
        lines: [
          {
            math: 'ax + by = ab - a - b \\; (x, y \\ge 0) \\iff a(x + 1) + b(y + 1) = ab',
            reason: 'Add $a + b$ to both sides so $x + 1 \\ge 1$ and $y + 1 \\ge 1$ are strictly positive.',
          },
          {
            math: 'a \\mid b(y + 1) \\;\\land\\; \\gcd(a, b) = 1 \\implies a \\mid (y + 1) \\implies y + 1 \\ge a',
            reason: 'By Euclid’s Lemma (Thm 1.8(d)) and $y + 1 > 0$, the multiple $y + 1$ is at least $a$.',
          },
          {
            math: 'b \\mid a(x + 1) \\;\\land\\; \\gcd(a, b) = 1 \\implies b \\mid (x + 1) \\implies x + 1 \\ge b',
            reason: 'Symmetrically, $b \\mid (x + 1)$ with $x + 1 > 0$ forces $x + 1 \\ge b$.',
            highlight: true,
          },
        ],
        math: ['a(x + 1) + b(y + 1) = ab \\implies b(y + 1) \\equiv 0 \\pmod{a},\\; a(x + 1) \\equiv 0 \\pmod{b}'],
        note: 'Assuming $ax + by = ab - a - b$ with $x, y \\ge 0$, adding $a + b$ yields $a(x + 1) + b(y + 1) = ab$. Since $\\gcd(a, b) = 1$ and $x + 1, y + 1 \\ge 1$, we obtain $a \\mid (y + 1) \\implies y + 1 \\ge a$ and $b \\mid (x + 1) \\implies x + 1 \\ge b$.',
        tag: 'parta',
        chips: [{ text: '$a(x + 1) + b(y + 1) = ab$', tone: 'blue', tag: 'parta' }],
      },
      {
        label: '2. Part (a): Size Contradiction',
        lines: [
          {
            math: 'a(x + 1) + b(y + 1) \\ge a \\cdot b + b \\cdot a = 2ab > ab \\quad (\\text{contradiction, since } ab > 0)',
            reason: 'Adding the lower bounds $x + 1 \\ge b$ and $y + 1 \\ge a$ contradicts $a(x + 1) + b(y + 1) = ab$.',
            highlight: true,
          },
        ],
        math: ['a(x + 1) + b(y + 1) \\ge ab + ab = 2ab > ab \\; (\\text{contra.})'],
        note: 'Both $a(x + 1)$ and $b(y + 1)$ are positive multiples of $ab$, so their sum is at least $2ab$, contradicting $a(x + 1) + b(y + 1) = ab$. Thus $ab - a - b$ has no nonnegative representation.',
        tag: 'contra',
        chips: [{ text: '$2ab > ab \\; (\\text{contra.})$', tone: 'red', tag: 'contra' }],
      },
      {
        label: '3. Part (b): Pick the Unique y ∈ [0, a - 1] via Equal Sets',
        whyMove:
          'To force $x = (n - by)/a \\ge 0$, we want the smallest nonnegative $y$ making $a \\mid (n - by)$; coprime scaling (Lem 4.9(2)) guarantees a unique choice inside $\\{0, 1, \\dots, a - 1\\}$.',
        lines: [
          {
            math: '\\gcd(a, b) = 1 \\xrightarrow{\\text{Lem 4.9(2)}} \\{0, b, 2b, \\dots, (a - 1)b\\} \\text{ is a CRS modulo } a',
            reason: 'Multiplying the canonical CRS $\\{0, 1, \\dots, a - 1\\}$ by coprime $b$ hits every class modulo $a$ once.',
          },
          {
            math: '\\exists!\\, y \\in \\{0, 1, \\dots, a - 1\\}:\\; by \\equiv n \\pmod{a} \\implies n - by = ax \\quad (x \\in \\mathbb{Z})',
            reason: 'Define the integer $x := (n - by)/a$; we already have $y \\ge 0$ and need only verify $x \\ge 0$.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(a, b) = 1 \\implies \\{0, b, 2b, \\dots, (a - 1)b\\} \\text{ is a CRS } \\pmod{a}',
          '\\exists!\\, y \\in \\{0, 1, \\dots, a - 1\\}:\\; n \\equiv by \\pmod{a} \\implies n - by = ax \\; (x \\in \\mathbb{Z})',
        ],
        note: 'Because $\\gcd(a, b) = 1$, Lemma 4.9(2) shows that $\\{0, b, 2b, \\dots, (a - 1)b\\}$ forms a complete residue system modulo $a$, so there is a unique $y \\in \\{0, 1, \\dots, a - 1\\}$ with $a \\mid (n - by)$, defining an integer $x = (n - by)/a$.',
        isKeyManipulation: true,
        tag: 'crs',
        chips: [{ text: '$y \\in [0, a - 1],\\; by \\equiv n \\pmod{a}$', tone: 'gold', tag: 'crs' }],
      },
      {
        label: '4. Part (b): Lower-Bound ax > -a to Force x ≥ 0',
        lines: [
          {
            math: '\\begin{aligned} ax = n - by &\\ge (a - 1)(b - 1) - b(a - 1) \\\\ &= -(a - 1) \\end{aligned}',
            reason: 'Plug in the worst-case bounds $n \\ge (a - 1)(b - 1)$ and $y \\le a - 1$ to lower-bound $ax$.',
          },
          {
            math: 'ax \\ge -(a - 1) > -a \\implies x > -1 \\xrightarrow{x \\in \\mathbb{Z}} x \\ge 0 \\implies n = ax + by \\; (x, y \\ge 0)',
            reason: 'Dividing by $a > 0$ gives $x > -1$, and integrality upgrades this to $x \\ge 0$.',
            highlight: true,
          },
        ],
        math: ['ax = n - by \\ge (a - 1)(b - 1) - b(a - 1) = -(a - 1) > -a \\implies x > -1 \\implies x \\ge 0'],
        note: 'Even at the maximum choice $y = a - 1$, the hypothesis $n \\ge (a - 1)(b - 1)$ keeps $ax = n - by \\ge -(a - 1) > -a$. Dividing by $a > 0$ yields $x > -1$, and since $x$ is an integer, $x \\ge 0$.',
        tag: 'bound',
        chips: [{ text: '$ax > -a \\implies x \\ge 0$', tone: 'green', tag: 'bound' }],
      },
    ],
    takeaway:
      'Compared with the involution argument in Theorem 1.13, this Equal Sets proof of Sylvester–Frobenius is remarkably short to write under exam time: fix $y \\in [0, a - 1]$ via $by \\equiv n \\pmod{a}$, then check $ax = n - by > -a$.',
    pitfall:
      'Do not omit $\\gcd(a, b) = 1$: without coprimality, $\\{0, b, \\dots, (a - 1)b\\}$ collapses modulo $a$ and no integer outside $\\gcd(a, b)\\mathbb{Z}$ is representable.\n\nAlso avoid stopping at $ax = n - by \\ge -(a - 1)$ without using integrality of $x$ to upgrade $x > -1$ to $x \\ge 0$. Note that requiring $x, y \\ge 1$ raises the largest unreachable integer by $a + b$ to $ab$.',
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
    hint:
      'Place $n^2$ distinct primes $p_{i,j}$ into the cells of an $n \\times n$ matrix, let $A_i$ be each row product and $B_j$ be each column product, and check whether CRT can solve $x_0 \\equiv -i \\pmod{A_i}$ and $y_0 \\equiv -j \\pmod{B_j}$ separately.',
    keyIdea:
      'We want each cell $(i, j)$ of an $n \\times n$ grid to carry a common prime $p_{i,j}$ dividing both $x_0 + i$ and $y_0 + j$; picking $n^2$ distinct primes keeps all row products pairwise coprime and all column products pairwise coprime, so two independent CRT systems solve for $x_0$ and $y_0$.',
    steps: [
      {
        label: '1. Assign n² Distinct Primes and Form Row/Column Products',
        whyMove:
          'Give every cell $(i, j)$ its own unique prime $p_{i,j}$ rather than reusing primes across cells: disjoint prime supports keep row products $A_i$ pairwise coprime and column products $B_j$ pairwise coprime.',
        lines: [
          {
            math: '\\text{Choose } n^2 \\text{ pairwise distinct primes } p_{i,j} \\quad (1 \\le i, j \\le n)',
            reason: 'Infinitude of primes (Thm 2.9) supplies a distinct prime witness for every cell of the $n \\times n$ grid.',
          },
          {
            math: 'A_i := \\prod_{j=1}^{n} p_{i,j} \\; (1 \\le i \\le n), \\qquad B_j := \\prod_{i=1}^{n} p_{i,j} \\; (1 \\le j \\le n)',
            reason: 'Collect row products $A_i$ for the $x$-coordinate and column products $B_j$ for the $y$-coordinate.',
          },
          {
            math: '\\gcd(A_i, A_{i\'}) = 1 \\; (i \\ne i\'), \\qquad \\gcd(B_j, B_{j\'}) = 1 \\; (j \\ne j\')',
            reason: 'Distinct rows share no primes, and distinct columns share no primes, satisfying the CRT hypothesis.',
            highlight: true,
          },
        ],
        math: ['A_i := \\prod_{j=1}^{n} p_{i,j} \\; (1 \\le i \\le n), \\qquad B_j := \\prod_{i=1}^{n} p_{i,j} \\; (1 \\le j \\le n)'],
        note: 'By Euclid’s Theorem (Theorem 2.9), select $n^2$ pairwise distinct primes $p_{i,j}$ ($1 \\le i, j \\le n$). Because no prime appears in two distinct rows, $A_1, \\dots, A_n$ are pairwise coprime; likewise $B_1, \\dots, B_n$ are pairwise coprime.',
        isKeyManipulation: true,
        tag: 'grid',
        chips: [
          { text: '$A_i = \\prod_j p_{i,j}$ coprime', tone: 'blue', tag: 'grid' },
          { text: '$B_j = \\prod_i p_{i,j}$ coprime', tone: 'gold', tag: 'grid' },
        ],
      },
      {
        label: '2. Solve Two Independent CRT Systems for x₀ and y₀',
        whyMove:
          'Decouple the 2D grid into two independent 1D CRT systems: $x_0$ only sees the row moduli $A_i$, and $y_0$ only sees the column moduli $B_j$.',
        lines: [
          {
            math: 'x_0 \\equiv -i \\pmod{A_i} \\; (1 \\le i \\le n) \\xrightarrow{\\text{Thm 4.7}} \\exists\\, x_0 \\in \\mathbb{Z}_{>0}',
            reason: 'Pairwise coprimality of $A_1, \\dots, A_n$ gives a residue class modulo $\\prod A_i$; pick a positive $x_0$.',
          },
          {
            math: 'y_0 \\equiv -j \\pmod{B_j} \\; (1 \\le j \\le n) \\xrightarrow{\\text{Thm 4.7}} \\exists\\, y_0 \\in \\mathbb{Z}_{>0}',
            reason: 'Independently, pairwise coprimality of $B_1, \\dots, B_n$ yields a positive integer $y_0$.',
            highlight: true,
          },
        ],
        math: ['x_0 \\equiv -i \\pmod{A_i} \\; (1 \\le i \\le n), \\qquad y_0 \\equiv -j \\pmod{B_j} \\; (1 \\le j \\le n)'],
        note: 'Applying Theorem 4.7 once to the moduli $A_1, \\dots, A_n$ and once to $B_1, \\dots, B_n$ yields positive integers $x_0$ and $y_0$ satisfying all $2n$ congruences simultaneously.',
        tag: 'crt2d',
        chips: [{ text: 'Two independent CRT calls', tone: 'violet', tag: 'crt2d' }],
      },
      {
        label: '3. Intersect Row i and Column j at Prime pᵢ,ⱼ',
        lines: [
          {
            math: 'p_{i,j} \\mid A_i \\mid (x_0 + i) \\quad \\text{and} \\quad p_{i,j} \\mid B_j \\mid (y_0 + j) \\qquad (1 \\le i, j \\le n)',
            reason: 'Each cell prime $p_{i,j}$ divides both the row modulus $A_i$ and the column modulus $B_j$.',
          },
          {
            math: 'p_{i,j} \\mid \\gcd(x_0 + i,\\; y_0 + j) \\implies \\gcd(x_0 + i,\\; y_0 + j) \\ge p_{i,j} > 1',
            reason: 'Every lattice point $(x_0 + i, y_0 + j)$ in the $n \\times n$ square has gcd at least $p_{i,j} > 1$.',
            highlight: true,
          },
        ],
        math: ['p_{i,j} \\mid A_i \\mid (x_0 + i) \\;\\text{ and }\\; p_{i,j} \\mid B_j \\mid (y_0 + j) \\implies p_{i,j} \\mid \\gcd(x_0 + i, y_0 + j)'],
        note: 'For every $(i, j) \\in \\{1, \\dots, n\\}^2$, the prime $p_{i,j}$ divides both $A_i \\mid (x_0 + i)$ and $B_j \\mid (y_0 + j)$, so $\\gcd(x_0 + i, y_0 + j) \\ge p_{i,j} > 1$, yielding an $n \\times n$ square of lattice points invisible from the origin.',
        tag: 'intersect',
        chips: [{ text: '$\\gcd(x_0 + i, y_0 + j) \\ge p_{i,j} > 1$', tone: 'green', tag: 'intersect' }],
      },
    ],
    takeaway:
      'This two-dimensional CRT construction extends 1D consecutive-composite runs (WE 4.21) to grids: distinct primes per cell keep row products and column products independently pairwise coprime.',
    pitfall:
      'Do not reuse a prime $p$ in two cells of the $n \\times n$ grid, such as assigning only $n$ primes along diagonals. Repeating a prime across two rows breaks pairwise coprimality of $A_1, \\dots, A_n$ and can make $x_0 \\equiv -i \\pmod{A_i}$ inconsistent modulo $p$.\n\nAlso remember to choose positive representatives $x_0, y_0 \\ge 1$ from the CRT residue classes.',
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
    hint:
      'Pair each unit $x \\in R$ with its modular inverse $x^{-1}$ so only solutions to $x^2 \\equiv 1 \\pmod{n}$ survive in the product. Split $n$ into odd prime powers via CRT to count how many self-inverse pairs $\\{x, -x\\}$ exist.',
    keyIdea:
      'Just as in Wilson’s Theorem (Lemma 4.10), pairing every unit $x \\in R$ with its inverse $x^{-1}$ cancels all non-self-inverse elements, reducing $\\prod_{x \\in R} x$ to the product of solutions to $x^2 \\equiv 1 \\pmod{n}$, which we can list cleanly across odd prime powers via CRT.',
    steps: [
      {
        label: '1. Reduce ∏ x to the Product of Self-Inverses x² ≡ 1 (mod n)',
        whyMove:
          'Mimic the inverse-pairing proof of Wilson’s Theorem (Lem 4.10): every unit $x \\in R$ has a unique inverse $x^{-1} \\in R$, so pairing $x$ with $x^{-1}$ cancels all elements except those satisfying $x^2 \\equiv 1 \\pmod{n}$.',
        lines: [
          {
            math: '\\forall x \\in R:\\; \\gcd(x, n) = 1 \\xrightarrow{\\text{Thm 4.5}} \\exists!\\, x^{-1} \\in R:\\; x x^{-1} \\equiv 1 \\pmod{n}',
            reason: 'Every residue in an RRS modulo $n$ is invertible inside $R$ (since $x x^{-1} \\equiv 1 \\pmod{n}$ forces $\\gcd(x^{-1}, n) = 1$).',
          },
          {
            math: '\\begin{aligned} \\prod_{x \\in R} x &\\equiv \\left(\\prod_{\\{x, x^{-1}\\},\\; x \\not\\equiv x^{-1}} x x^{-1}\\right) \\cdot \\prod_{\\substack{x \\in R \\\\ x^2 \\equiv 1 \\pmod{n}}} x \\\\ &\\equiv \\prod_{\\substack{x \\in R \\\\ x^2 \\equiv 1 \\pmod{n}}} x \\pmod{n} \\end{aligned}',
            reason: 'Disjoint non-self-inverse pairs multiply to $1 \\pmod{n}$, leaving only the self-inverse roots.',
            highlight: true,
          },
        ],
        math: ['\\prod_{x \\in R} x \\equiv \\prod_{\\substack{x \\in R \\\\ x^2 \\equiv 1 \\pmod{n}}} x \\pmod{n}'],
        note: 'Every element $x \\in R$ satisfies $\\gcd(x, n) = 1$ and therefore has a unique inverse $x^{-1} \\in R$ (Theorem 4.5). Pairing each $x \\not\\equiv x^{-1}$ with $x^{-1}$ cancels their product to $1 \\pmod{n}$, leaving only self-inverses.',
        tag: 'selfinv',
        chips: [{ text: 'Pair $x \\leftrightarrow x^{-1}$', tone: 'blue', tag: 'selfinv' }],
      },
      {
        label: '2. Split x² ≡ 1 (mod n) Across Odd Prime Powers',
        whyMove:
          'Use CRT to solve $x^2 \\equiv 1 \\pmod{n}$ one odd prime power at a time: because each prime $p_i$ is odd, $p_i$ cannot divide $\\gcd(x - 1, x + 1) \\mid 2$, so every local factor has exactly two roots $\\pm 1$.',
        lines: [
          {
            math: '\\begin{aligned} n = \\prod_{i=1}^{r} p_i^{e_i} \\; (p_i \\ge 3 \\text{ odd}) &\\xrightarrow{\\text{Thm 4.7}} \\Bigl(x^2 \\equiv 1 \\pmod{n} \\\\ &\\phantom{\\longrightarrow\\Bigl(} \\iff \\forall i,\\; p_i^{e_i} \\mid (x - 1)(x + 1)\\Bigr) \\end{aligned}',
            reason: 'Split the congruence across pairwise coprime prime-power factors of $n$.',
          },
          {
            math: '\\gcd(x - 1, x + 1) \\mid 2 \\;\\land\\; p_i \\ge 3 \\implies p_i \\nmid \\gcd(x - 1, x + 1) \\implies x \\equiv \\pm 1 \\pmod{p_i^{e_i}}',
            reason: 'No odd prime divides both $x - 1$ and $x + 1$, so $p_i^{e_i}$ divides one factor completely (distinct since $p_i^{e_i} \\ge 3$).',
          },
          {
            math: '\\{x \\in R : x^2 \\equiv 1 \\pmod{n}\\} \\xleftrightarrow{\\;\\text{Thm 4.7}\\;} \\{\\pm 1\\}^r \\qquad (2^r \\text{ self-inverse roots})',
            reason: 'CRT bijects global self-inverses with all $2^r$ sign tuples $\\boldsymbol{\\varepsilon} = (\\varepsilon_1, \\dots, \\varepsilon_r) \\in \\{\\pm 1\\}^r$.',
            highlight: true,
          },
        ],
        math: [
          'n = \\prod_{i=1}^{r} p_i^{e_i} \\; (p_i \\ge 3) \\implies \\bigl(x^2 \\equiv 1 \\pmod{n} \\iff \\forall i,\\; p_i^{e_i} \\mid (x - 1)(x + 1)\\bigr)',
          '\\gcd(x - 1, x + 1) \\mid 2 \\text{ and } p_i \\text{ odd} \\implies x \\equiv \\pm 1 \\pmod{p_i^{e_i}}',
        ],
        note: 'Because each prime $p_i$ is odd and $\\gcd(x - 1, x + 1) \\mid 2$, $p_i$ cannot divide both $x - 1$ and $x + 1$. Thus $x \\equiv \\pm 1 \\pmod{p_i^{e_i}}$ at every prime, and Theorem 4.7 indexes the $2^r$ global roots by sign tuples $\\boldsymbol{\\varepsilon} \\in \\{\\pm 1\\}^r$.',
        isKeyManipulation: true,
        tag: 'split',
        chips: [{ text: '$2^r$ roots indexed by $\\{\\pm 1\\}^r$', tone: 'gold', tag: 'split' }],
      },
      {
        label: '3. Case r = 1 (n = pᵏ) vs. Case r ≥ 2',
        whyMove:
          'Multiply the $2^r$ self-inverse roots coordinatewise inside $\\prod \\mathbb{Z}/p_i^{e_i}\\mathbb{Z}$: each coordinate hits $-1$ exactly $2^{r-1}$ times, which is odd only when $r = 1$.',
        lines: [
          {
            math: 'r = 1 \\; (n = p^k \\ge 3): \\qquad \\prod_{x \\in R} x \\equiv (+1)(-1) = -1 \\pmod{p^k}',
            reason: 'Because $p^k \\ge 3$, $+1$ and $-1$ are distinct, so the two roots multiply to $-1$.',
          },
          {
            math: 'r \\ge 2: \\quad \\forall i,\\; \\prod_{x^2 \\equiv 1} x \\equiv (+1)^{2^{r-1}} (-1)^{2^{r-1}} = +1 \\pmod{p_i^{e_i}}',
            reason: 'Fixing $\\varepsilon_i = -1$ leaves $2^{r-1}$ sign choices for the remaining $r - 1$ coordinates, which is even for $r \\ge 2$.',
          },
          {
            math: 'r \\ge 2 \\xrightarrow{\\text{Thm 4.7}} \\prod_{x \\in R} x \\equiv +1 \\pmod{n}',
            reason: 'Agreeing with $+1$ modulo every prime power $p_i^{e_i}$ forces $+1$ modulo $n$ by CRT.',
            highlight: true,
          },
        ],
        math: [
          'r = 1: \\quad (+1)(-1) \\equiv -1 \\pmod{p^k}',
          'r \\ge 2: \\quad \\prod_{x^2 \\equiv 1} x \\equiv (+1)^{2^{r-1}} (-1)^{2^{r-1}} = +1 \\pmod{p_i^{e_i}} \\; (\\forall i) \\implies \\prod_{x \\in R} x \\equiv +1 \\pmod{n}',
        ],
        note: 'When $r = 1$, $p^k \\ge 3$ ensures $+1 \\not\\equiv -1 \\pmod{p^k}$, so the two roots multiply to $-1$. When $r \\ge 2$, each coordinate $\\varepsilon_i$ takes the value $-1$ exactly $2^{r-1}$ times (an even number), so the product is $+1$ modulo every $p_i^{e_i}$ and hence modulo $n$ by Theorem 4.7.',
        tag: 'cases',
        chips: [
          { text: '$r = 1 \\implies -1$', tone: 'violet', tag: 'cases' },
          { text: '$r \\ge 2 \\implies (-1)^{2^{r-1}} = +1$', tone: 'green', tag: 'cases' },
        ],
      },
    ],
    takeaway:
      'Inverse pairing reduces the product of any finite abelian group to the product of its elements of order $2$; in $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ for $n \\ge 3$, that product is $-1$ precisely when $x^2 \\equiv 1 \\pmod{n}$ has two roots ($n = 4, p^k, 2p^k$ with $p$ odd), and $+1$ otherwise.',
    pitfall:
      'Do not assume the odd prime-power argument carries over unchanged to powers of $2$. At $p = 2$, $\\gcd(x - 1, x + 1) = 2$ shares the prime $2$ with $2^k$.\n\nFor $k \\ge 3$, $x^2 \\equiv 1 \\pmod{2^k}$ therefore has four roots $\\pm 1, 2^{k-1} \\pm 1$ instead of two, flipping the product to $+1 \\pmod{2^k}$, as in $1 \\cdot 3 \\cdot 5 \\cdot 7 = 105 \\equiv +1 \\pmod{8}$.',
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
    hint:
      'Suppose only finitely many primes divide nonzero values of $P$, and let $Q$ be their product. After handling $P(0) = 0$, test $P(cQn)$ where $c = P(0) \\neq 0$, divide by $c$, and combine local prime witnesses by CRT.',
    keyIdea:
      'Once we know $k$ distinct primes $p_1, \\dots, p_k$ that each divide some value $P(n_i)$, CRT merges $n \\equiv n_i \\pmod{p_i}$ into a single $n$ with $p_1 \\cdots p_k \\mid P(n)$.\n\nThe real bottleneck is producing infinitely many such primes when $c = P(0) \\ne 0$. Evaluating $P(cQn)$ modulo $|c|Q$ via Theorem 4.2(3) leaves $R(n) = P(cQn)/c \\equiv 1 \\pmod{Q}$, forcing a new prime outside $Q$.',
    steps: [
      {
        label: '1. Case 1 (c = P(0) = 0): Direct Construction',
        whyMove:
          'Isolate the constant term $c = P(0)$ first: if $P(0) = 0$, then Theorem 4.2(3) forces $n \\mid P(n)$ for every integer $n$, so feeding $k$ arbitrary primes directly into $n$ avoids Schur’s substitution altogether.',
        lines: [
          {
            math: '\\begin{aligned} P(0) = 0 \\implies \\forall\\, n \\ne 0,\\quad n \\equiv 0 \\pmod{|n|} &\\xrightarrow{\\text{Thm 4.2(3)}} P(n) \\equiv P(0) = 0 \\pmod{|n|} \\\\ &\\implies n \\mid P(n) \\end{aligned}',
            reason: 'When the constant term vanishes, every nonzero integer $n$ divides $P(n)$ automatically.',
          },
          {
            math: '\\text{Distinct primes } p_1, \\dots, p_k,\\; n = M p_1 \\cdots p_k \\implies p_1 \\cdots p_k \\mid n \\mid P(n) \\ne 0',
            reason: 'Thm 2.9 supplies $k$ primes; since non-constant $P$ has finitely many roots, taking $M$ sufficiently large ensures $P(n) \\ne 0$.',
            highlight: true,
          },
        ],
        math: ['P(0) = 0 \\implies n \\mid P(n); \\qquad p_1 \\cdots p_k \\mid n \\implies p_1 \\cdots p_k \\mid P(n) \\ne 0'],
        note: 'If $P(0) = 0$, Theorem 4.2(3) immediately gives $n \\mid P(n)$ for every integer $n$. Pick any $k$ distinct primes $p_1, \\dots, p_k$ by Theorem 2.9; since non-constant $P$ has only finitely many roots, a sufficiently large multiple $n$ of $p_1 \\cdots p_k$ satisfies $P(n) \\ne 0$ and $p_1 \\cdots p_k \\mid P(n)$.',
        tag: 'c0',
        chips: [{ text: '$P(0) = 0 \\implies p_1 \\cdots p_k \\mid n \\mid P(n)$', tone: 'blue', tag: 'c0' }],
      },
      {
        label: '2. Case 2 (c ≠ 0): Schur’s Substitution P(cQn)',
        whyMove:
          'When $c = P(0) \\ne 0$, substituting $Qn$ would leave $P(Qn) \\equiv c \\pmod{Q}$, which could still share primes with $c$; multiplying by $c$ lets $c$ divide out via Theorem 4.2(3) and forces $R(n) = P(cQn)/c$ to hit $1 \\pmod{Q}$.',
        lines: [
          {
            math: 'c = P(0) \\ne 0, \\qquad Q = \\prod_{p \\in \\mathcal{P}} p \\ge 1 \\quad (Q = 1 \\text{ if } \\mathcal{P} = \\varnothing)',
            reason: 'Assume for contradiction that the set $\\mathcal{P}$ of primes dividing some nonzero value of $P$ is finite, and let $Q$ be their product.',
          },
          {
            math: '\\forall\\, n \\in \\mathbb{Z}:\\quad cQn \\equiv 0 \\pmod{|c|Q} \\xrightarrow{\\text{Thm 4.2(3)}} P(cQn) \\equiv P(0) = c \\pmod{|c|Q}',
            reason: 'Polynomial congruence invariance puts $cQ$ into $P(cQn) - c$ without expanding every coefficient.',
          },
          {
            math: 'R(n) := \\frac{P(cQn)}{c} \\in \\mathbb{Z}, \\qquad R(n) \\equiv 1 \\pmod{Q} \\implies \\gcd(R(n), Q) = 1 \\quad (\\forall\\, n \\in \\mathbb{Z})',
            reason: 'Dividing $|c|Q \\mid (P(cQn) - c)$ by $c \\ne 0$ leaves $Q \\mid (R(n) - 1)$, so no prime dividing $Q$ can divide $R(n)$.',
            highlight: true,
          },
        ],
        math: [
          'c = P(0) \\ne 0,\\quad cQn \\equiv 0 \\pmod{|c|Q} \\implies P(cQn) \\equiv c \\pmod{|c|Q}',
          'R(n) := \\frac{P(cQn)}{c} \\equiv 1 \\pmod{Q} \\implies \\gcd(R(n), Q) = 1',
        ],
        note: 'Suppose for contradiction that only finitely many primes divide nonzero values of $P$, and let $Q \\ge 1$ be their product (taking $Q = 1$ if there are none). For every $n \\in \\mathbb{Z}$, Theorem 4.2(3) gives $P(cQn) \\equiv P(0) = c \\pmod{|c|Q}$.\n\nDividing by $c \\ne 0$ shows that $R(n) := P(cQn)/c$ is an integer satisfying $R(n) \\equiv 1 \\pmod{Q}$, so $\\gcd(R(n), Q) = 1$ for every $n$.',
        isKeyManipulation: true,
        tag: 'schur',
        chips: [
          { text: '$P(cQn) = c\\,R(n)$', tone: 'gold', tag: 'schur' },
          { text: '$R(n) \\equiv 1 \\pmod{Q}$', tone: 'violet', tag: 'schur' },
        ],
      },
      {
        label: '3. Produce a Fresh Prime Not Dividing Q',
        lines: [
          {
            math: '\\begin{aligned} \\lim_{n \\to \\infty} |R(n)| = \\lim_{n \\to \\infty} \\frac{|P(cQn)|}{|c|} = \\infty \\implies \\exists\\, n \\in \\mathbb{Z}:\\; |R(n)| > 1 \\end{aligned}',
            reason: 'Because $P$ is non-constant and $cQ \\ne 0$, choosing $n$ large forces $|R(n)| > 1$ and hence $P(cQn) = c R(n) \\ne 0$.',
          },
          {
            math: '\\exists\\, \\text{prime } p \\mid R(n) \\mid P(cQn) \\ne 0, \\qquad \\gcd(R(n), Q) = 1 \\implies p \\nmid Q \\; (\\text{contradiction})',
            reason: 'Since $|R(n)| > 1$, Thm 2.7 supplies a prime $p \\mid R(n)$, contradicting the definition of $Q$ and proving infinitely many primes divide nonzero values of $P$.',
            highlight: true,
          },
        ],
        math: ['|R(n)| \\to \\infty \\implies \\exists\\, n:\\; |R(n)| > 1 \\implies \\exists\\, \\text{prime } p \\mid R(n) \\mid P(cQn) \\ne 0,\\; p \\nmid Q'],
        note: 'Because $P$ is non-constant and $cQ \\ne 0$, $|R(n)| = |P(cQn)|/|c| \\to \\infty$ as $n \\to \\infty$, so $|R(n)| > 1$ for some $n$. Any prime divisor $p \\mid R(n)$ divides $P(cQn) \\ne 0$ yet cannot divide $Q$ since $R(n) \\equiv 1 \\pmod{Q}$, proving Schur’s Theorem.',
        tag: 'fresh',
        chips: [{ text: 'Fresh prime $p \\nmid Q$', tone: 'red', tag: 'fresh' }],
      },
      {
        label: '4. Merge k Distinct Prime Witnesses via CRT',
        whyMove:
          'Now that Schur’s Theorem supplies $k$ distinct primes $p_i$ dividing $P(n_i)$, merge the local inputs $n_i \\pmod{p_i}$ via CRT and pick a large representative $n$ to keep $P(n) \\ne 0$.',
        lines: [
          {
            math: 'p_i \\mid P(n_i) \\; (1 \\le i \\le k) \\xrightarrow{\\text{Thm 4.7}} \\exists\\, n_0:\\; n_0 \\equiv n_i \\pmod{p_i} \\; (1 \\le i \\le k)',
            reason: 'Distinct primes $p_1, \\dots, p_k$ are pairwise coprime, so CRT merges all $k$ congruences modulo $p_1 \\cdots p_k$.',
          },
          {
            math: 'n \\equiv n_0 \\pmod{p_1 \\cdots p_k} \\xrightarrow{\\text{Thm 4.2(3)}} P(n) \\equiv P(n_i) \\equiv 0 \\pmod{p_i} \\; (1 \\le i \\le k)',
            reason: 'Every representative $n$ in the CRT class preserves divisibility of $P(n)$ by each $p_i$.',
          },
          {
            math: 'p_1 \\cdots p_k \\mid P(n) \\ne 0 \\qquad \\bigl(\\text{large } n \\equiv n_0 \\pmod{p_1 \\cdots p_k}\\bigr)',
            reason: 'Because $p_1, \\dots, p_k$ are pairwise coprime (Thm 1.8(c)), their product divides $P(n)$, and picking $n$ sufficiently large avoids the finitely many roots of $P$.',
            highlight: true,
          },
        ],
        math: [
          'p_i \\mid P(n_i) \\; (1 \\le i \\le k) \\xrightarrow{\\text{CRT}} n_0 \\equiv n_i \\pmod{p_i}',
          'n \\equiv n_0 \\pmod{p_1 \\cdots p_k} \\implies P(n) \\equiv P(n_i) \\equiv 0 \\pmod{p_i} \\implies p_1 \\cdots p_k \\mid P(n) \\ne 0',
        ],
        note: 'Pick $k$ distinct primes $p_1, \\dots, p_k$ with $p_i \\mid P(n_i)$. Theorem 4.7 yields a residue class $n_0 \\pmod{p_1 \\cdots p_k}$ with $n_0 \\equiv n_i \\pmod{p_i}$, and Theorem 4.2(3) ensures $p_1 \\cdots p_k \\mid P(n)$ for every $n \\equiv n_0 \\pmod{p_1 \\cdots p_k}$; taking $n$ large avoids the finitely many roots of $P$.',
        tag: 'merge',
        chips: [{ text: '$p_1 \\cdots p_k \\mid P(n) \\ne 0$', tone: 'green', tag: 'merge' }],
      },
    ],
    takeaway:
      'Whenever you need new prime divisors of a non-constant $P \\in \\mathbb{Z}[X]$ with $c = P(0) \\ne 0$, evaluate at $cQn$ so $P(cQn) \\equiv c \\pmod{|c|Q}$ yields $R(n) = P(cQn)/c \\equiv 1 \\pmod{Q}$, then combine local witnesses via CRT.',
    pitfall:
      'Do not substitute $Qn$ instead of $cQn$ when $c = P(0) \\neq 0$. Evaluating at $Qn$ leaves $P(Qn) \\equiv c \\pmod{Q}$, whose prime factors could all lie among the primes dividing $c$ inside $Q$ rather than forcing $\\gcd(R(n), Q) = 1$.\n\nAlso remember to pick $n \\equiv n_0 \\pmod{p_1 \\cdots p_k}$ large enough in Step 4 so that $P(n) \\neq 0$ avoids the finitely many roots of $P$.',
    relations: [
      { kind: 'requires', target: '2/thm-2.9' },
      { kind: 'requires', target: '4/thm-4.2' },
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
];
