import type { ProofItemData } from './types';

export const CH03_PROBLEM_ITEMS: ProofItemData[] = [
  {
    id: 'l2.1',
    chapter: 3,
    badge: 'L2.1',
    title: 'Unique Finite Factorial-Base Expansion of Rationals',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2021, Q3',
    isPyq: true,
    priority: 'essential',
    page: 121,
    statement:
      'Prove that every positive rational number can be expressed uniquely as a finite sum of the form $a_1 + \\frac{a_2}{2!} + \\frac{a_3}{3!} + \\dots + \\frac{a_n}{n!}$, where $a_n$ are integers such that $0 \\le a_n \\le n - 1$ for all $n > 1$.',
    keyIdea:
      'This is Theorem 3.14: establish existence by greedy multiplication $a_k = \\lfloor k r_{k-1} \\rfloor$ terminating at $k \\le v$ (for $q = u/v$), and prove uniqueness by bounding every tail strictly below $1/(j - 1)!$ via $\\frac{k-1}{k!} = \\frac{1}{(k-1)!} - \\frac{1}{k!}$.',
    steps: [
      {
        label: '1. Canonical Form Convention & Bounded Fractional Tail',
        math: [
          '0 \\le \\sum_{k=2}^{n} \\frac{a_k}{k!} \\le \\sum_{k=2}^{n} \\left(\\frac{1}{(k-1)!} - \\frac{1}{k!}\\right) = 1 - \\frac{1}{n!} < 1',
        ],
        note: 'Thus $q > 0$ automatically forces $a_1 = \\lfloor q \\rfloor \\in \\mathbb{Z}_{\\ge 0}$, and disallowing trailing zeros ($n = 1$ if $q \\in \\mathbb{Z}_{>0}$, $a_n \\neq 0$ if $q \\notin \\mathbb{Z}_{>0}$) pins down the terminal index $n$ uniquely.',
        tag: 'ugb21-conv',
        chips: [{ text: 'Tail $< 1 - 1/n! < 1$', tone: 'blue', tag: 'ugb21-conv' }],
      },
      {
        label: '2. Existence via Greedy Multiplication & v! Termination',
        math: [
          'q = \\frac{u}{v} \\; (v \\ge 2), \\qquad a_1 = \\lfloor q \\rfloor,\\; r_1 = q - a_1 \\in (0, 1)',
          'a_k = \\lfloor k r_{k-1} \\rfloor \\in \\{0, \\dots, k-1\\}, \\qquad r_k = k r_{k-1} - a_k \\in [0, 1)',
          'q = a_1 + \\sum_{k=2}^{v} \\frac{a_k}{k!} + \\frac{r_v}{v!} \\implies r_v = v! q - v!\\left(a_1 + \\sum_{k=2}^{v} \\frac{a_k}{k!}\\right) \\in \\mathbb{Z} \\cap [0, 1) \\implies r_v = 0',
        ],
        note: 'Multiplying through by $v!$ turns $v! q = (v - 1)! u$ into an integer, forcing $r_v = 0$ and guaranteeing finite termination at or before $k = v$.',
        isKeyManipulation: true,
        tag: 'ugb21-ex',
        chips: [{ text: '$r_v \\in \\mathbb{Z} \\cap [0, 1) \\Rightarrow r_v = 0$', tone: 'gold', tag: 'ugb21-ex' }],
      },
      {
        label: '3. Uniqueness via Telescoping Tail Bound & j! Floor Extraction',
        math: [
          '0 \\le \\sum_{k=j}^{N} \\frac{a_k}{k!} \\le \\sum_{k=j}^{N} \\left(\\frac{1}{(k-1)!} - \\frac{1}{k!}\\right) = \\frac{1}{(j-1)!} - \\frac{1}{N!} < \\frac{1}{(j-1)!}',
          'a_j + j! \\sum_{k=j+1}^{N} \\frac{a_k}{k!} = b_j + j! \\sum_{k=j+1}^{N} \\frac{b_k}{k!} \\implies a_j = b_j',
        ],
        note: 'Padding two expansions with trailing zeros to length $N$, taking floors on the $k \\ge 2$ tail ($j = 1$ above) gives $a_1 = \\lfloor q \\rfloor = b_1$. Inductively canceling matched prefixes and multiplying by $j!$ traps both remaining sums strictly in $[0, 1)$, so taking floors forces $a_j = b_j$ for all $j$.',
        isKeyManipulation: true,
        tag: 'ugb21-uniq',
        chips: [{ text: '$j! \\sum_{k=j+1}^N \\frac{a_k}{k!} \\in [0, 1)$', tone: 'green', tag: 'ugb21-uniq' }],
      },
    ],
    takeaway:
      'One of the cleanest ISI UGB proofs to master verbatim: greedy extraction $a_k = \\lfloor k r_{k-1} \\rfloor$ terminates because $v! \\cdot (u/v) \\in \\mathbb{Z}$ forces $r_v = 0$, and uniqueness falls out in four lines by multiplying the remaining tail by $j!$ and applying $\\sum_{k=j+1}^N \\frac{k-1}{k!} < \\frac{1}{j!}$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.14' },
    ],
  },
  {
    id: 'l2.2',
    chapter: 3,
    badge: 'L2.2',
    title: 'Powers of n All Having an Odd Number of Digits',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2023, Q1',
    isPyq: true,
    priority: 'essential',
    page: 122,
    statement:
      'Determine all integers $n > 1$ such that every power of $n$ has an odd number of digits.',
    keyIdea:
      'Translate the digit count via Theorem 3.3(a) into $\\lfloor k \\log_{10} n \\rfloor$ being even for all $k \\ge 1$; powers of $10$ yield $n = 10^{2t}$, while any non-power of $10$ has $\\beta = \\frac{1}{2} \\log_{10} n \\notin \\mathbb{Q}$ (Theorem 2.16(2)), where $k = \\lfloor 1 / (2\\{\\beta\\}) \\rfloor + 1$ flips $\\{k \\beta\\}$ into $(1/2, 1)$.',
    steps: [
      {
        label: '1. Translate Odd Digit Count into Parity of Floor',
        math: [
          '\\alpha := \\log_{10} n > 0, \\qquad D_{10}(n^k) := \\lfloor k \\alpha \\rfloor + 1 \\;(\\text{decimal digits of } n^k) \\text{ odd} \\iff \\lfloor k \\alpha \\rfloor \\text{ even } (\\forall k \\ge 1)',
        ],
        note: 'Case 1 ($n = 10^m, m \\ge 1$): $D_{10}(n^k) = mk + 1$. Taking $k = 1$ forces $m = 2t$ even ($t \\in \\mathbb{Z}_{>0}$), and conversely $n = 10^{2t}$ gives $D_{10}(n^k) = 2tk + 1$ odd for all $k \\ge 0$.',
        tag: 'ugb23-c1',
        chips: [{ text: '$n = 10^{2t}$ works', tone: 'blue', tag: 'ugb23-c1' }],
      },
      {
        label: '2. Case 2: Irrationality of (1/2) log₁₀ n',
        math: [
          '\\log_{10} n = \\frac{p}{q} \\implies n^q = 10^p = 2^p 5^p \\implies n = 2^u 5^v,\\; qu = p = qv \\implies n = 10^u',
          '\\beta := \\frac{\\alpha}{2} \\notin \\mathbb{Q} \\implies \\{k\\beta\\} \\in (0, 1) \\;\\text{ and }\\; \\{\\beta\\} \\neq \\frac{1}{2} \\quad (\\forall k \\ge 1)',
          '\\lfloor k \\alpha \\rfloor = \\lfloor 2k \\beta \\rfloor = 2 \\lfloor k \\beta \\rfloor + \\lfloor 2\\{k \\beta\\} \\rfloor',
        ],
        note: 'Since $\\beta \\notin \\mathbb{Q}$, $\\{\\beta\\} \\neq 1/2$ (splitting into $(0, 1/2)$ vs $(1/2, 1)$ is exhaustive), and $\\{k\\beta\\} \\in (0, 1)$. Thus $\\lfloor k \\alpha \\rfloor$ is odd (making $D_{10}(n^k)$ even!) whenever $\\{k\\beta\\} \\in (1/2, 1)$; if $\\{\\beta\\} \\in (1/2, 1)$, $k = 1$ fails.',
        isKeyManipulation: true,
        tag: 'ugb23-irr',
        chips: [{ text: '$\\{k\\beta\\} \\in (1/2, 1) \\Rightarrow \\lfloor k\\alpha \\rfloor$ odd', tone: 'gold', tag: 'ugb23-irr' }],
      },
      {
        label: '3. Explicit Elementary Step into (1/2, 1) Without Kronecker',
        math: [
          '\\delta := \\{\\beta\\} \\in (0, 1/2), \\qquad k := \\left\\lfloor \\frac{1}{2\\delta} \\right\\rfloor + 1 \\in \\mathbb{Z}_{>0}',
          '\\frac{1}{2\\delta} < k \\le \\frac{1}{2\\delta} + 1 \\implies \\frac{1}{2} < k\\delta \\le \\frac{1}{2} + \\delta < 1',
          'k\\beta = k\\lfloor \\beta \\rfloor + k\\delta \\implies \\{k\\beta\\} = k\\delta \\in (1/2, 1) \\implies D_{10}(n^k) \\text{ is even!}',
        ],
        note: 'Because $k\\lfloor \\beta \\rfloor \\in \\mathbb{Z}$ and $k\\delta \\in (1/2, 1) \\subset (0, 1)$, we have $\\{k\\beta\\} = k\\delta$. Thus every non-power of $10$ has some power $n^k$ with an even number of digits, leaving ONLY $n = 10^{2t}$ ($t \\in \\mathbb{Z}_{>0}$: $100, 10000, 1000000, \\dots$).',
        isKeyManipulation: true,
        tag: 'ugb23-step',
        chips: [{ text: '$k = \\lfloor 1/(2\\delta) \\rfloor + 1$', tone: 'green', tag: 'ugb23-step' }],
      },
    ],
    takeaway:
      'You don\'t need Kronecker\'s density theorem to hit $(1/2, 1)$ with multiples of an irrational $\\beta$! Whenever $\\delta = \\{\\beta\\} \\in (0, 1/2)$, the explicit integer $k = \\lfloor 1/(2\\delta) \\rfloor + 1$ steps straight into $(\\frac{1}{2}, \\frac{1}{2} + \\delta) \\subset (\\frac{1}{2}, 1)$ in two lines.',
    relations: [
      { kind: 'requires', target: '2/thm-2.16' },
      { kind: 'requires', target: '3/thm-3.3' },
    ],
  },
  {
    id: 'l2.3',
    chapter: 3,
    badge: 'L2.3',
    title: 'Digit Product Bound g(n) <= n and Quadratic Equation',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2017, Q5',
    isPyq: true,
    priority: 'essential',
    page: 123,
    statement:
      'Let $g : \\mathbb{N} \\to \\mathbb{N}$ with $g(n)$ being the product of the digits of $n$. (a) Prove that $g(n) \\le n$ for all $n \\in \\mathbb{N}$. (b) Find all $n \\in \\mathbb{N}$, for which $n^2 - 12n + 36 = g(n)$.',
    keyIdea:
      'In (a), bound every non-leading decimal digit by $9 < 10$ to get $g(n) \\le d_k \\cdot 9^k \\le d_k \\cdot 10^k \\le n$; in (b), factor $(n - 6)^2 = g(n) \\le n$ to collapse $n$ into the single-digit window $[4, 9]$.',
    steps: [
      {
        label: '1. Part (a): Universal Digit-Product Bound g(n) <= n',
        math: [
          'n = \\overline{d_k d_{k-1} \\dots d_0} \\quad (d_k \\ge 1,\\; 0 \\le d_i \\le 9)',
          'g(n) = d_k \\prod_{i=0}^{k-1} d_i \\le d_k \\cdot 9^k \\le d_k \\cdot 10^k \\le \\sum_{i=0}^{k} d_i 10^i = n',
        ],
        note: 'Also $g(0) = 0 \\le 0$ if $0 \\in \\mathbb{N}$. Equality holds iff $k = 0$ ($1 \\le n \\le 9$), and strictly $g(n) < n$ for all $n \\ge 10$ (or whenever any digit is $0$).',
        tag: 'ugb17-a',
        chips: [{ text: '$g(n) \\le d_k \\cdot 9^k \\le n$', tone: 'blue', tag: 'ugb17-a' }],
      },
      {
        label: '2. Part (b): Collapse Domain via (n - 6)^2 <= n',
        math: [
          '(n - 6)^2 = g(n) \\le n \\implies n^2 - 13n + 36 \\le 0 \\implies (n - 4)(n - 9) \\le 0',
          '4 \\le n \\le 9',
        ],
        note: 'The single inequality $g(n) \\le n$ forces $n$ immediately into the single-digit set $\\{4, 5, 6, 7, 8, 9\\}$!',
        isKeyManipulation: true,
        tag: 'ugb17-b',
        chips: [{ text: '$4 \\le n \\le 9$', tone: 'gold', tag: 'ugb17-b' }],
      },
      {
        label: '3. Solve on Single-Digit Window Where g(n) = n',
        math: [
          'n \\in \\{4, 5, 6, 7, 8, 9\\} \\implies g(n) = n \\implies (n - 6)^2 = n \\iff (n - 4)(n - 9) = 0',
          'g(4) = 4 = (4 - 6)^2, \\qquad g(9) = 9 = (9 - 6)^2 \\implies n \\in \\{4, 9\\}',
        ],
        note: 'On single-digit numbers ($1 \\le n \\le 9$), the digit product $g(n)$ is simply $n$ itself, turning the equation into an ordinary quadratic $n^2 - 13n + 36 = 0$ whose roots $n = 4$ and $n = 9$ both lie in $[1, 9]$!',
        tag: 'ugb17-ans',
        chips: [{ text: '$n \\in \\{4, 9\\}$', tone: 'green', tag: 'ugb17-ans' }],
      },
    ],
    takeaway:
      'Remember the universal digit-product bound $g(n) \\le d_k \\cdot 9^k \\le n$ (strict for all $n \\ge 10$): whenever a quadratic or polynomial in $n$ equals $g(n)$ (or $S(n)$), plugging $g(n) \\le n$ collapses the domain to a tiny finite interval instantly.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
    ],
  },
  {
    id: 'l2.4',
    chapter: 3,
    badge: 'L2.4',
    title: 'Divisibility of 3^n-Digit Repunits (3 a_{n-1} | a_n)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q7 / 2015 Sample UGB, Q4',
    isPyq: true,
    priority: 'essential',
    page: 123,
    statement:
      'Let $a_n = 1 \\dots 1$ with $3^n$ digits. Prove that $a_n$ is divisible by $3 a_{n-1}$.',
    keyIdea:
      'Express $a_n = R_{3^n} = (x^3 - 1)/9$ with $x = 10^{3^{n-1}}$, factor $x^3 - 1 = (x - 1)(x^2 + x + 1)$, and note $x^2 + x + 1 \\equiv 1 + 1 + 1 \\equiv 0 \\pmod 3$.',
    steps: [
      {
        label: '1. Expand Base-10 Block for 3^n Digits',
        math: [
          'a_n = R_{3^n} = \\frac{10^{3^n} - 1}{9} \\quad (a_0 = 1), \\qquad x := 10^{3^{n-1}}',
        ],
        note: 'Naming the huge power $x = 10^{3^{n-1}}$ hides all the nested exponents at once: then $x^3 = 10^{3^n}$, so $a_n / a_{n-1}$ immediately collapses to the tiny polynomial $(x^3 - 1)/(x - 1) = x^2 + x + 1$!',
        tag: 'r3n-sub',
        chips: [{ text: '$x := 10^{3^{n-1}}$', tone: 'blue', tag: 'r3n-sub' }],
      },
      {
        label: '2. Factor Difference of Cubes x^3 - 1',
        math: [
          'a_n = \\frac{x^3 - 1}{9} = \\frac{x - 1}{9}(x^2 + x + 1) = a_{n-1}\\left(10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1\\right)',
        ],
        note: 'This expresses $a_n$ explicitly as $a_{n-1}$ times the integer $Q_n = 10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1$.',
        tag: 'r3n-fac',
        chips: [{ text: '$a_n = a_{n-1}(x^2 + x + 1)$', tone: 'green', tag: 'r3n-fac' }],
      },
      {
        label: '3. Verify 3 | (x^2 + x + 1) via Digit Sum / Mod 3',
        math: [
          '10 \\equiv 1 \\pmod 3 \\implies 10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1 \\equiv 1 + 1 + 1 = 3 \\equiv 0 \\pmod 3',
          '10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1 = 3k \\implies a_n = 3k \\, a_{n-1} \\implies 3 a_{n-1} \\mid a_n',
        ],
        note: 'Equivalently, the decimal representation of $Q_n$ consists of exactly three $1$\'s and zeros, so its digit sum is $3$.',
        isKeyManipulation: true,
        tag: 'r3n-mod3',
        chips: [{ text: '$S(Q_n) = 1 + 1 + 1 = 3$', tone: 'gold', tag: 'r3n-mod3' }],
      },
    ],
    takeaway:
      'Notice the decimal shortcut: $a_n$ is literally three copies of $a_{n-1}$ placed side by side, so $a_n / a_{n-1} = 10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1$ has digit sum $1 + 1 + 1 = 3$, forcing $3 \\mid (a_n / a_{n-1})$ on sight! (Inducting yields $3^n \\mid R_{3^n}$, matching Theorem 3.12(b).)',
    relations: [
      { kind: 'requires', target: '3/def-3.10' },
      { kind: 'requires', target: '3/thm-3.12' },
    ],
  },
  {
    id: 'l2.5',
    chapter: 3,
    badge: 'L2.5',
    title: 'Casting Out Nines Directly from Euclidean Division',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q18',
    isPyq: true,
    page: 124,
    statement:
      'For any positive integer $n$, let $f(n)$ be the remainder obtained on dividing $n$ by $9$. For example, $f(263) = 2$. (a) Let $n$ be a three-digit number and $m$ be the sum of its digits. Show that $f(m) = f(n)$. (b) Show that $f(n_1 n_2) = f(f(n_1) \\cdot f(n_2))$ where $n_1, n_2$ are any two positive three-digit integers.',
    keyIdea:
      'Write $n = 9q + f(n)$ via Theorem 1.3 (extending $f(0) = 0$ when $9 \\mid n_1 n_2$), use $100a + 10b + c = 9(11a + b) + (a + b + c)$ for (a), and expand $(9q_1 + f(n_1))(9q_2 + f(n_2))$ for (b).',
    steps: [
      {
        label: '1. Division-Algorithm Definition of f(n)',
        math: [
          'n = 9q + f(n), \\qquad q \\in \\mathbb{Z}_{\\ge 0}, \\quad f(n) \\in \\{0, 1, \\dots, 8\\}',
        ],
        note: 'In plain terms, $f(n)$ is just the remainder of $n$ divided by $9$ (extending $f(0) = 0$ so products divisible by $9$ stay cleanly defined); once you view $f$ as "remainder mod $9$", all its properties become transparent.',
        tag: 'c9-def',
        chips: [{ text: '$0 \\le f(n) < 9$ unique', tone: 'blue', tag: 'c9-def' }],
      },
      {
        label: '2. Part (a): Strip 9(11a + b) from Three-Digit n',
        math: [
          'n = 100a + 10b + c = (99a + 9b) + (a + b + c) = 9(11a + b) + m',
          'm = 9q_m + f(m) \\implies n = 9(11a + b + q_m) + f(m) \\implies f(n) = f(m)',
        ],
        note: 'Peeling off $9(11a + b)$ shows $n$ and its digit sum $m$ differ by a multiple of $9$, so they must land on the exact same remainder in $[0, 8]$ by uniqueness in the Division Algorithm (Theorem 1.3).',
        isKeyManipulation: true,
        tag: 'c9-a',
        chips: [{ text: '$n = 9(11a + b + q_m) + f(m)$', tone: 'gold', tag: 'c9-a' }],
      },
      {
        label: '3. Part (b): Expand Product n₁ n₂ Modulo 9',
        math: [
          'n_1 n_2 = (9q_1 + f(n_1))(9q_2 + f(n_2)) = 9\\bigl(9q_1 q_2 + q_1 f(n_2) + q_2 f(n_1)\\bigr) + f(n_1) f(n_2)',
          'f(n_1) f(n_2) = 9q_3 + f\\bigl(f(n_1) f(n_2)\\bigr) \\implies f(n_1 n_2) = f\\bigl(f(n_1) \\cdot f(n_2)\\bigr)',
        ],
        note: 'Since $n_1 n_2$ and $f(n_1) f(n_2)$ differ by a multiple of $9$, uniqueness of remainder in Theorem 1.3 proves $f(n_1 n_2) = f(f(n_1) \\cdot f(n_2))$.',
        tag: 'c9-b',
        chips: [{ text: '$9 \\mid (n_1 n_2 - f(n_1) f(n_2))$', tone: 'green', tag: 'c9-b' }],
      },
    ],
    takeaway:
      'This problem proves the foundation of "casting out nines" directly from Theorem 1.3 without assuming congruence arithmetic: two integers differ by a multiple of $9$ iff they leave the exact same remainder $f(\\cdot) \\in \\{0, \\dots, 8\\}$.',
    pitfall:
      'When $f(n)$ denotes the remainder upon division by $9$, multiples of $9$ give $f(n) = 0$ (NOT $9$), with $f(0) = 0$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.3' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'l2.6',
    chapter: 3,
    badge: 'L2.6',
    title: 'Four-Digit Reversal Multiplication (4 · abcd = dcba)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q39',
    isPyq: true,
    priority: 'essential',
    page: 125,
    statement:
      'Find a four digit number $M$ such that the number $N = 4 \\times M$ has the following properties: (a) $N$ is also a four digit number. (b) $N$ has the same digits as in $M$ but in the reverse order.',
    keyIdea:
      'Use $4M < 10000$ and evenness of $4M$ to pin the outer digits $a = 2$ and $d = 8$ immediately, then simplify $4M = N$ to $13b + 1 = 2c$.',
    steps: [
      {
        label: '1. Pin the Leading Digit a = 2',
        math: [
          'M = \\overline{abcd},\\; N = \\overline{dcba} \\quad (a, d \\in \\{1, \\dots, 9\\},\\; b, c \\in \\{0, \\dots, 9\\})',
          '4M = N < 10000 \\implies M < 2500 \\implies a \\in \\{1, 2\\}, \\qquad 2 \\mid N \\implies 2 \\mid a \\implies a = 2',
        ],
        note: 'Think like a detective starting from the outside in: if $a \\ge 3$, then $4 \\cdot \\overline{abcd} \\ge 12000$ overflows $4$ digits, leaving $a \\in \\{1, 2\\}$; and since $4M$ is even, its units digit $a$ must be even, locking $a = 2$!',
        tag: 'rev4-a',
        chips: [{ text: '$a = 2$', tone: 'blue', tag: 'rev4-a' }],
      },
      {
        label: '2. Pin the Units Digit d = 8',
        math: [
          'M \\ge 2000 \\implies N = 4M \\ge 8000 \\implies d \\in \\{8, 9\\}',
          '4d \\equiv a = 2 \\pmod{10}: \\quad 4 \\cdot 8 = 32 \\equiv 2,\\; 4 \\cdot 9 = 36 \\equiv 6 \\implies d = 8',
        ],
        note: 'Matching the lower bound $N \\ge 8000$ with the units digit congruence $4d \\equiv 2 \\pmod{10}$ forces $d = 8$.',
        tag: 'rev4-d',
        chips: [{ text: '$d = 8$', tone: 'violet', tag: 'rev4-d' }],
      },
      {
        label: '3. Simplify 4M = N to 13b + 1 = 2c & Solve',
        math: [
          '4(2000 + 100b + 10c + 8) = 8000 + 100c + 10b + 2 \\iff 390b + 30 = 60c \\iff 13b + 1 = 2c',
          'c \\le 9 \\implies 13b + 1 \\le 18 \\implies b \\in \\{0, 1\\}; \\quad 2 \\mid (13b + 1) \\implies b = 1,\\; c = 7',
          '4 \\times 2178 = 8712 \\implies M = 2178',
        ],
        note: 'Parity of $13b + 1 = 2c$ forces $b$ odd, leaving $b = 1, c = 7$ and the unique solution $M = 2178$.',
        isKeyManipulation: true,
        tag: 'rev4-bc',
        chips: [{ text: '$13b + 1 = 2c \\Rightarrow M = 2178$', tone: 'gold', tag: 'rev4-bc' }],
      },
    ],
    takeaway:
      'In digit-reversal multiplication problems ($k \\cdot \\overline{abcd} = \\overline{dcba}$), always squeeze the outer digits first (no-carry bound $ka < 10$ + units-digit congruence $kd \\equiv a \\pmod{10}$) before writing the full polynomial equation.',
    relations: [
      { kind: 'requires', target: '3/def-3.2' },
      { kind: 'requires', target: '3/thm-3.1' },
    ],
  },
  {
    id: 'l2.7',
    chapter: 3,
    badge: 'L2.7',
    title: '50-Digit Repunit with One Unknown Digit Divisible by 13',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2026 Grp A, Q18 / 2016 Sample UGA, Q52',
    isPyq: true,
    priority: 'essential',
    page: 125,
    statement:
      'Let $N$ be a $50$ digit number. All the digits except the $26$th one from the right are $1$. If $N$ is divisible by $13$, then the unknown digit is: (A) $1$ (B) $3$ (C) $7$ (D) $9$.',
    keyIdea:
      'Group the $50$ digits into $3$-digit blocks $B_0, \\dots, B_{16}$ from right to left (Theorem 3.8(c)): identical $111$ blocks cancel in pairs modulo $13$, collapsing $N \\equiv 10d + 1 \\pmod{13}$.',
    steps: [
      {
        label: '1. Partition the 50 Digits into 17 Three-Digit Blocks',
        math: [
          'B_0, \\dots, B_7 = 111 \\; (10^0\\text{–}10^{23}), \\qquad B_8 = \\overline{1d1} = 101 + 10d \\; (10^{24}\\text{–}10^{26})',
          'B_9, \\dots, B_{15} = 111 \\; (10^{27}\\text{–}10^{47}), \\qquad B_{16} = 11 \\; (10^{48}, 10^{49})',
        ],
        note: 'The $26$th digit from the right sits at place value $10^{25}$, right in the middle of block $B_8 = \\overline{1d1}$.',
        tag: 'u13-blk',
        chips: [{ text: '$B_8 = 101 + 10d$', tone: 'blue', tag: 'u13-blk' }],
      },
      {
        label: '2. Cancel Paired 111 Blocks via Alternating Sum Mod 13',
        math: [
          '(B_0 - B_1) + \\dots + (B_6 - B_7) = 0, \\qquad -B_9 + B_{10} - \\dots - B_{15} = -111',
          'N \\equiv \\sum_{j=0}^{16} (-1)^j B_j = (101 + 10d) - 111 + 11 = 10d + 1 \\pmod{13}',
        ],
        note: 'Using $1001 = 7 \\cdot 11 \\cdot 13$ (Theorem 3.8(c)), the first $8$ blocks vanish in $4$ pairs and the next $7$ leave a single $-111$, collapsing the entire $50$-digit number to $10d + 1$!',
        isKeyManipulation: true,
        tag: 'u13-alt',
        chips: [{ text: '$N \\equiv 10d + 1 \\pmod{13}$', tone: 'gold', tag: 'u13-alt' }],
      },
      {
        label: '3. Solve 10d + 1 ≡ 0 (mod 13)',
        math: [
          '10d + 1 \\equiv -3d + 1 \\equiv 0 \\pmod{13} \\iff 3d \\equiv 1 \\equiv 27 \\pmod{13} \\iff d \\equiv 9 \\pmod{13}',
          '0 \\le d \\le 9 \\implies d = 9 \\quad \\text{(Option D)}',
        ],
        note: 'Because $10d \\equiv -1 \\equiv 12 \\pmod{13}$ and $10 \\cdot 4 = 40 \\equiv 1 \\pmod{13}$, multiplying both sides by $4$ gives $d \\equiv 48 \\equiv 9 \\pmod{13}$, pinning down the single digit $d = 9$, Option **(D)**.',
        tag: 'u13-ans',
        chips: [{ text: '$d = 9$ · Option (D)', tone: 'green', tag: 'u13-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Zero-Block-Counting Shortcut via R_50 = R_48 · 100 + 11',
        summary: 'Write $N = R_{50} + (d - 1) \\cdot 10^{25}$ and reduce both $50$ and $25$ modulo the period $\\operatorname{ord}_{13}(10) = 6$.',
        steps: [
          {
            label: '1. Reduce 50-Digit Repunit & 10^25 Modulo Period 6',
            math: [
              'N = R_{50} + (d - 1) \\cdot 10^{25}',
              '13 \\mid R_6 \\mid R_{48} \\implies R_{50} = 100 R_{48} + 11 \\equiv 11 \\pmod{13}',
              '25 = 6 \\cdot 4 + 1 \\implies 10^{25} \\equiv 10^1 = 10 \\pmod{13}',
            ],
            note: 'Because $13 \\mid 1001 \\mid R_6$ and $6 \\mid 48$, Lemma 3.11(a) gives $13 \\mid R_{48}$ immediately; Figure 3.1 gives $10^{25} \\equiv 10 \\pmod{13}$.',
            isKeyManipulation: true,
            tag: 'u13-alt-red',
            chips: [{ text: '$R_{50} \\equiv 11,\\; 10^{25} \\equiv 10 \\pmod{13}$', tone: 'gold', tag: 'u13-alt-red' }],
          },
          {
            label: '2. Finish in One Line',
            math: [
              '0 \\equiv N \\equiv 11 + 10(d - 1) = 10d + 1 \\pmod{13} \\implies d = 9',
            ],
            note: 'Solving $10d \\equiv -1 \\equiv 12 \\pmod{13}$ (or noting $10 \\cdot 9 = 90 = 7 \\cdot 13 - 1$) pins down the unique digit $d = 9$ (Option D) without any block-indexing.',
            tag: 'u13-alt-fin',
            chips: [{ text: '$11 + 10(d-1) \\equiv 0 \\Rightarrow d = 9$', tone: 'green', tag: 'u13-alt-fin' }],
          },
        ],
      },
    ],
    takeaway:
      'For long all-$1$\'s strings with one altered digit $d$ at position $k$ from the right ($10^{k-1}$), always write $N = R_n + (d - 1) 10^{k-1}$ and reduce $n$ and $k - 1$ modulo the period $\\operatorname{ord}_p(10)$ (which is $6$ for $p \\in \\{7, 13\\}$!).',
    relations: [
      { kind: 'requires', target: '3/lem-3.11' },
      { kind: 'requires', target: '3/thm-3.5' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'l2.8',
    chapter: 3,
    badge: 'L2.8',
    title: 'Permutations of 234578 Divisible by 55',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2023, Q8',
    isPyq: true,
    priority: 'essential',
    page: 126,
    statement:
      'How many numbers formed by rearranging the digits of $234578$ are divisible by $55$? (A) $0$ (B) $12$ (C) $36$ (D) $72$.',
    keyIdea:
      'Factor $55 = 5 \\cdot 11$: divisibility by $5$ locks $d_0 = 5$, and bounding the alternating sum $E - O$ modulo $11$ uniquely forces $\\{d_2, d_4\\} = \\{7, 8\\}$ and $\\{d_1, d_3, d_5\\} = \\{2, 3, 4\\}$.',
    steps: [
      {
        label: '1. Lock Units Digit d₀ = 5 via Mod 5',
        math: [
          'N := \\overline{d_5 d_4 d_3 d_2 d_1 d_0}, \\qquad 55 = 5 \\cdot 11 \\; (\\gcd(5, 11) = 1) \\implies 5 \\mid N \\text{ and } 11 \\mid N',
          '0 \\notin \\{2, 3, 4, 5, 7, 8\\} \\implies d_0 = 5',
        ],
        note: 'Because $0$ is absent from the digit multiset, divisibility by $5$ uniquely fixes the units digit $d_0 = 5$.',
        tag: 'u23-5',
        chips: [{ text: '$d_0 = 5$', tone: 'blue', tag: 'u23-5' }],
      },
      {
        label: '2. Bound E - O and Filter by Parity Modulo 11',
        math: [
          'E = d_0 + d_2 + d_4, \\quad O = d_1 + d_3 + d_5, \\qquad E + O = 2 + 3 + 4 + 5 + 7 + 8 = 29 \\text{ (odd)}',
          '10 = 5 + 2 + 3 \\le E \\le 5 + 7 + 8 = 20, \\qquad 9 = 2 + 3 + 4 \\le O \\le 4 + 7 + 8 = 19',
          '-9 \\le E - O \\le 11,\\; 11 \\mid (E - O),\\; E - O \\text{ odd} \\implies E - O = 11 \\implies E = 20,\\; O = 9',
        ],
        note: 'The ONLY odd multiple of $11$ inside $[-9, 11]$ is $E - O = 11$, uniquely solving $E + O = 29, E - O = 11$ to $(E, O) = (20, 9)$.',
        isKeyManipulation: true,
        tag: 'u23-11',
        chips: [{ text: '$E = 20,\\; O = 9$', tone: 'gold', tag: 'u23-11' }],
      },
      {
        label: '3. Count Valid Arrangements of Both Position Sets',
        math: [
          'd_0 = 5 \\implies d_2 + d_4 = 15 \\implies \\{d_2, d_4\\} = \\{7, 8\\} \\; (2! = 2)',
          '\\{d_1, d_3, d_5\\} = \\{2, 3, 4\\} \\; (3! = 6) \\implies 2 \\cdot 6 = 12 \\quad \\text{(Option B)}',
        ],
        note: 'Both subsets are uniquely forced, giving $2! \\cdot 3! = 12$ valid rearrangements, Option **(B)**.',
        tag: 'u23-cnt',
        chips: [{ text: '$2! \\cdot 3! = 12$ · Option (B)', tone: 'green', tag: 'u23-cnt' }],
      },
    ],
    takeaway:
      'For permutation counts divisible by $11$, never test cases blindly: write $E + O = \\text{(total digit sum)}$, bound $E - O$, filter by parity ($E - O \\equiv E + O \\pmod 2$), and solve for the exact target sums $E$ and $O$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'l2.9',
    chapter: 3,
    badge: 'L2.9',
    title: 'First Nonzero Binary Fractional Bit of 21.1875',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2022, Q2',
    isPyq: true,
    priority: 'essential',
    page: 127,
    statement:
      'Any positive real number $x$ can be expanded as $x = a_n \\cdot 2^n + a_{n-1} \\cdot 2^{n-1} + \\dots + a_1 \\cdot 2^1 + a_0 \\cdot 2^0 + a_{-1} \\cdot 2^{-1} + a_{-2} \\cdot 2^{-2} + \\dots$, for some $n \\ge 0$, where each $a_i \\in \\{0, 1\\}$. In the above-described expansion of $21.1875$, the smallest positive integer $k$ such that $a_{-k} \\neq 0$ is: (A) $3$ (B) $2$ (C) $1$ (D) $4$.',
    keyIdea:
      'Convert $0.1875 = 3/16 = 2^{-3} + 2^{-4}$ directly into binary, and verify that even the alternative non-terminating $2$-adic tail leaves $(a_{-1}, a_{-2}, a_{-3}) = (0, 0, 1)$ unchanged.',
    steps: [
      {
        label: '1. Convert Integer and Fractional Parts into Base 2',
        math: [
          '21 = 16 + 4 + 1 = 2^4 + 2^2 + 2^0 = (10101)_2',
          '0.1875 = \\frac{1875}{10000} = \\frac{3}{16} = \\frac{2 + 1}{16} = 2^{-3} + 2^{-4}',
        ],
        note: 'The terminating binary expansion is $(10101.0011)_2$, giving $a_{-1} = 0, a_{-2} = 0, a_{-3} = 1, a_{-4} = 1$.',
        tag: 'u22-bin',
        chips: [{ text: '$0.1875 = 2^{-3} + 2^{-4}$', tone: 'blue', tag: 'u22-bin' }],
      },
      {
        label: '2. Check the Dual Non-Terminating 2-adic Representation',
        math: [
          '(10101.0011)_2 = (10101.0010\\overline{1})_2, \\qquad 2^{-3} < \\frac{3}{16} < 2^{-2}',
        ],
        note: 'By Theorem 3.5(b), the only other valid binary expansion replaces $2^{-4}$ by $\\sum_{j=5}^{\\infty} 2^{-j}$, which STILL has $(a_{-1}, a_{-2}, a_{-3}) = (0, 0, 1)$!',
        isKeyManipulation: true,
        tag: 'u22-dual',
        chips: [{ text: 'Both expansions have $k = 3$', tone: 'gold', tag: 'u22-dual' }],
      },
      {
        label: '3. Conclude Minimal Index k = 3',
        math: [
          'a_{-1} = a_{-2} = 0, \\quad a_{-3} = 1 \\implies k = 3 \\quad \\text{(Option A)}',
        ],
        note: 'Writing $0.1875 = 3/16 = 0\\cdot 2^{-1} + 0\\cdot 2^{-2} + 1\\cdot 2^{-3} + 1\\cdot 2^{-4}$ shows the first two fractional bits are $0$ and the third bit is $1$, so the smallest index with $a_{-k} \\neq 0$ is $k = 3$. Option **(A)**.',
        tag: 'u22-ans',
        chips: [{ text: '$k = 3$ · Option (A)', tone: 'green', tag: 'u22-ans' }],
      },
    ],
    takeaway:
      'For the first nonzero base-$2$ bit of $\\{x\\} \\in (0, 1)$, simply locate $k$ such that $2^{-k} \\le \\{x\\} < 2^{-(k-1)}$: here $\\frac{1}{8} < \\frac{3}{16} < \\frac{1}{4}$ pins $k = 3$ immediately without even expanding the whole fraction.',
    pitfall:
      'Because $21.1875$ is a $2$-adic rational, always verify that the dual infinite-tail expansion $(10101.0010\\overline{1})_2$ does not change the answer!',
    relations: [
      { kind: 'requires', target: '3/def-3.4' },
      { kind: 'requires', target: '3/thm-3.5' },
    ],
  },
  {
    id: 'l2.10',
    chapter: 3,
    badge: 'L2.10',
    title: '6-Digit Palindromes Divisible by 495',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2018, Q6',
    isPyq: true,
    priority: 'essential',
    page: 127,
    statement:
      'A number is called a palindrome if it reads the same backward or forward. For example, $112211$ is a palindrome. How many $6$-digit palindromes are divisible by $495$? (A) $10$ (B) $11$ (C) $30$ (D) $45$.',
    keyIdea:
      'Factor $495 = 5 \\cdot 9 \\cdot 11$: every $6$-digit palindrome $\\overline{abccba}$ is automatically divisible by $11$ (Problem L1.2(b)), mod $5$ pins $a = 5$, and mod $9$ counts ordered pairs $(b, c)$ with $b + c \\in \\{4, 13\\}$.',
    steps: [
      {
        label: '1. Factor 495 = 5 · 9 · 11 and Drop 11 Automatically',
        math: [
          'N = \\overline{abccba} \\quad (1 \\le a \\le 9,\\; 0 \\le b, c \\le 9), \\qquad 495 = 5 \\cdot 9 \\cdot 11',
          'S_{\\text{alt}}(N) = a - b + c - c + b - a = 0 \\implies 11 \\mid N \\; (\\text{automatic!})',
        ],
        note: 'Factoring $495 = 5 \\cdot 9 \\cdot 11$ breaks a big divisor into three tiny rules, and here is the free gift: EVERY $6$-digit palindrome has even length, so its alternating digit sum is $0$ and divisibility by $11$ holds automatically!',
        tag: 'u18-11',
        chips: [{ text: '$11 \\mid \\overline{abccba}$ free!', tone: 'blue', tag: 'u18-11' }],
      },
      {
        label: '2. Pin Outer Digit a = 5 via Mod 5 & Leading-Zero Rule',
        math: [
          '5 \\mid N \\implies a \\in \\{0, 5\\}, \\qquad a \\neq 0 \\implies a = 5',
        ],
        note: 'Because $a$ is simultaneously the units digit and the leading digit, $a = 5$ is uniquely forced.',
        tag: 'u18-5',
        chips: [{ text: '$a = 5$', tone: 'violet', tag: 'u18-5' }],
      },
      {
        label: '3. Count Pairs (b, c) via Mod 9',
        math: [
          '9 \\mid S(N) = 2(a + b + c) = 2(5 + b + c) \\iff 9 \\mid (5 + b + c)',
          '5 \\le 5 + b + c \\le 23 \\implies 5 + b + c \\in \\{9, 18\\} \\iff b + c \\in \\{4, 13\\}',
          'b + c = 4:\\; b \\in \\{0, 1, 2, 3, 4\\} \\; (5\\text{ pairs}), \\qquad b + c = 13:\\; b \\in \\{4, 5, 6, 7, 8, 9\\} \\; (6\\text{ pairs})',
          '5 + 6 = 11 \\text{ palindromes} \\quad \\text{(Option B)}',
        ],
        note: 'Since $\\gcd(2, 9) = 1$, Euclid\'s Lemma strips the factor $2$, leaving $5 + 6 = 11$ valid palindromes, Option **(B)**.',
        isKeyManipulation: true,
        tag: 'u18-9',
        chips: [{ text: '$b + c \\in \\{4, 13\\} \\Rightarrow 5 + 6 = 11$', tone: 'gold', tag: 'u18-9' }],
      },
    ],
    takeaway:
      'Factoring $495 = 5 \\cdot 9 \\cdot 11$ turns a scary-looking $6$-digit palindrome count into a $10$-second calculation: $11$ is free for even palindromes, $5$ locks $a = 5$ (no leading zero!), and $9$ leaves just two diagonals $b + c \\in \\{4, 13\\}$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'l2.11',
    chapter: 3,
    badge: 'L2.11',
    title: 'Asymptotic Product Limit of Base-6 and Base-4 Digit Counts',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2018, Q18',
    isPyq: true,
    priority: 'essential',
    page: 128,
    statement:
      'Let $p(n)$ be the number of digits of $8^n$ in base $6$, and $q(n)$ be the number of digits of $6^n$ in base $4$. Find $\\lim_{n \\to \\infty} \\frac{p(n) q(n)}{n^2}$. (A) $1$ (B) $\\frac{3}{4}$ (C) $\\frac{3}{2}$ (D) $2$.',
    keyIdea:
      'Apply the asymptotic digit-count limit Theorem 3.3(b) directly to both $p(n)/n \\to \\log_6 8$ and $q(n)/n \\to \\log_4 6$, then cancel $\\ln 6$ via change of base.',
    steps: [
      {
        label: '1. Express p(n) and q(n) Using Theorem 3.3(a)',
        math: [
          'p(n) = D_6(8^n) = \\lfloor n \\log_6 8 \\rfloor + 1, \\qquad q(n) = D_4(6^n) = \\lfloor n \\log_4 6 \\rfloor + 1',
        ],
        note: 'The number of base-$b$ digits of $N$ is $\\lfloor \\log_b N \\rfloor + 1$; plugging in $N = 8^n$ and $N = 6^n$ turns both messy digit counts into clean linear multiples of $n$ (up to $\\pm 1$).',
        tag: 'u18l-def',
        chips: [{ text: '$D_b(a^n) = \\lfloor n\\log_b a \\rfloor + 1$', tone: 'blue', tag: 'u18l-def' }],
      },
      {
        label: '2. Take Individual Limits via Theorem 3.3(b)',
        math: [
          '\\lim_{n \\to \\infty} \\frac{p(n)}{n} = \\log_6 8, \\qquad \\lim_{n \\to \\infty} \\frac{q(n)}{n} = \\log_4 6',
        ],
        note: 'Dividing by $n$ kills the $\\pm 1$ rounding noise as $n \\to \\infty$, so by the Squeeze Theorem (Theorem 3.3(b)), the two ratios converge cleanly to $\\log_6 8$ and $\\log_4 6$.',
        tag: 'u18l-sep',
        chips: [{ text: '$p(n)/n \\to \\log_6 8,\\; q(n)/n \\to \\log_4 6$', tone: 'violet', tag: 'u18l-sep' }],
      },
      {
        label: '3. Telescope Product via Change-of-Base Identity',
        math: [
          '\\lim_{n \\to \\infty} \\frac{p(n) q(n)}{n^2} = (\\log_6 8)(\\log_4 6) = \\frac{\\ln 8}{\\ln 6} \\cdot \\frac{\\ln 6}{\\ln 4} = \\frac{3 \\ln 2}{2 \\ln 2} = \\frac{3}{2} \\quad \\text{(Option C)}',
        ],
        note: 'Watch the base-$6$ bridge vanish: converting to natural logs cancels $\\ln 6$ identically and simplifies $\\ln 8 / \\ln 4 = (3\\ln 2)/(2\\ln 2) = 3/2$. Option **(C)**!',
        isKeyManipulation: true,
        tag: 'u18l-tel',
        chips: [{ text: '$(\\log_6 8)(\\log_4 6) = 3/2$ · Option (C)', tone: 'gold', tag: 'u18l-tel' }],
      },
    ],
    takeaway:
      'Whenever a limit involves base-$b$ digit counts $D_b(a^n)$ divided by $n$, replace $D_b(a^n)/n$ straight with $\\log_b a$ via Theorem 3.3(b) and telescope products like $(\\log_6 8)(\\log_4 6) = \\log_4 8 = 3/2$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.3' },
    ],
  },
  {
    id: 'l2.12',
    chapter: 3,
    badge: 'L2.12',
    title: '6-Digit Multiples of 6 Using Only Digits {2, 3, 9}',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Model UGA, Q4',
    isPyq: true,
    priority: 'essential',
    page: 128,
    statement:
      'Using only the digits $2, 3$ and $9$, how many six digit numbers can be formed which are divisible by $6$? (A) $41$ (B) $80$ (C) $81$ (D) $161$.',
    keyIdea:
      'Split $6 = 2 \\cdot 3$: evenness pins the units digit to $2$, and because $3 \\equiv 9 \\equiv 0 \\pmod 3$, divisibility by $3$ depends ONLY on how many of the remaining $5$ digits equal $2$.',
    steps: [
      {
        label: '1. Split 6 = 2 · 3 and Pin Units Digit d₀ = 2',
        math: [
          'N = \\overline{d_5 d_4 d_3 d_2 d_1 d_0} \\; (d_i \\in \\{2, 3, 9\\}), \\qquad 6 \\mid N \\iff 2 \\mid N \\text{ and } 3 \\mid S(N)',
          '\\text{Only even digit in } \\{2, 3, 9\\} \\text{ is } 2 \\implies d_0 = 2',
        ],
        note: 'Since $2$ is the ONLY even digit in $\\{2, 3, 9\\}$, divisibility by $2$ immediately locks the units digit $d_0 = 2$; leaving $5$ free slots $d_5, \\dots, d_1$ that only need to satisfy divisibility by $3$!',
        tag: 'u16m-2',
        chips: [{ text: '$d_0 = 2$', tone: 'blue', tag: 'u16m-2' }],
      },
      {
        label: '2. Count by Multiplicity k of Digit 2 in First Five Places',
        math: [
          'k := \\#\\{i \\in \\{1, \\dots, 5\\} : d_i = 2\\}, \\qquad 3 \\equiv 9 \\equiv 0 \\pmod 3 \\implies S(N) \\equiv 2(k + 1) \\pmod 3',
          '3 \\mid S(N) \\iff 3 \\mid (k + 1) \\; (0 \\le k \\le 5) \\iff k \\in \\{2, 5\\}',
        ],
        note: 'Because $3$ and $9$ both contribute $0 \\pmod 3$, the digit sum mod $3$ depends solely on the count $k$ of additional $2$\'s.',
        isKeyManipulation: true,
        tag: 'u16m-k',
        chips: [{ text: '$k \\in \\{2, 5\\}$', tone: 'gold', tag: 'u16m-k' }],
      },
      {
        label: '3. Sum Binomial Ways Over k = 2 and k = 5',
        math: [
          '\\binom{5}{2} 2^3 + \\binom{5}{5} 2^0 = 10 \\cdot 8 + 1 \\cdot 1 = 81 \\quad \\text{(Option C)}',
        ],
        note: 'For each valid $k$, choose the $k$ positions for $2$ in $\\binom{5}{k}$ ways and fill the remaining $5 - k$ slots from $\\{3, 9\\}$ in $2^{5-k}$ ways, giving $81$, Option **(C)**.',
        tag: 'u16m-cnt',
        chips: [{ text: '$\\binom{5}{2}2^3 + \\binom{5}{5}2^0 = 81$ · Option (C)', tone: 'green', tag: 'u16m-cnt' }],
      },
    ],
    takeaway:
      'Watch out for the trap of dividing $3^5 = 243$ blindly by $3$: here $k \\in \\{0, 3\\}$ gives $72$, $k \\in \\{1, 4\\}$ gives $90$, and $k \\in \\{2, 5\\}$ happens to give $81$! Because $\\{2, 3, 9\\}$ is NOT uniform modulo $3$, always count explicitly by the multiplicity of the nonzero-residue digit.',
    pitfall:
      'Dividing $3^5 = 243$ by $3$ gives $81$ ONLY by coincidence here, if the question had asked for remainder $1 \\pmod 3$, the answer would be $90$, not $81$!',
    relations: [
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'l2.13',
    chapter: 3,
    badge: 'L2.13',
    title: 'Power-of-2 Josephus Circle on 1, 2, ..., 128',
    kind: 'L2',
    stage: 'L2',
    mode: 'live',
    liveModuleId: 'josephus-circle',
    source: 'ISI UGA 2020, Q9',
    isPyq: true,
    priority: 'essential',
    page: 129,
    bookFigure: 'Fig 3.5 · Power-of-2 Josephus Invariance on 2^3 = 8 Elements',
    statement:
      '$1, 2, \\dots, 128$ are arranged clockwise in a circle. First delete $2$, skip $3$, delete $4$, and keep skipping one available number and deleting the next until one remains. What is the last number left? (A) $1$ (B) $63$ (C) $127$ (D) None of the above.',
    keyIdea:
      'Recognize $128 = 2^7$: in any circle of $2^m$ numbers, deleting every second element starting at $x_1$ deletes the last element $x_{2^m - 1}$ right before $x_0$, leaving the exact same rule on the $2^{m-1}$ surviving even-indexed elements headed by $x_0$.',
    steps: [
      {
        label: '1. Formulate Power-of-2 Induction Hypothesis',
        math: [
          '\\text{Circle of } 2^m \\text{ elements } (x_0, x_1, \\dots, x_{2^m - 1}):\\; \\text{skip } x_0, \\text{ delete } x_1, \\dots \\implies \\text{survivor is } x_0',
        ],
        note: 'Base case ($m = 0$): with $2^0 = 1$ element $(x_0)$ in the circle, the game ends immediately before any deletion happens, so $x_0$ is the lone survivor.',
        tag: 'ring',
        chips: [{ text: '$128 = 2^7$', tone: 'blue', tag: 'ring' }],
      },
      {
        label: '2. Round 1 Deletes Evens & Resets to Head x₀',
        math: [
          '\\text{Skip } x_0, x_2, \\dots, x_{2^m - 2}; \\qquad \\text{Delete } x_1, x_3, \\dots, x_{2^m - 1}',
          'x_{2^m - 1} \\text{ deleted last} \\implies \\text{next action skips } x_0 \\text{ and deletes } x_2!',
        ],
        note: 'Because $2^m$ is even, the final element right before $x_0$ is ALWAYS deleted on the first lap, so the pointer resets to skip $x_0$ cleanly on the remaining $2^{m-1}$ elements.',
        isKeyManipulation: true,
        tag: 'round1',
        chips: [{ text: '$2^m \\to 2^{m-1}$ with same head $x_0$', tone: 'gold', tag: 'round1' }],
      },
      {
        label: '3. Halve Repeatedly Down to Survivor J(128) = 1',
        math: [
          'm = 7,\\; 2^7 = 128,\\; x_0 = 1 \\implies J(128) = 1 \\quad \\text{(Option A)}',
        ],
        note: 'Repeatedly halving $128 \\to 64 \\to 32 \\to \\dots \\to 1$ preserves the starting label $x_0 = 1$ after every complete pass, proving $J(128) = 1$, Option **(A)**.',
        tag: 'surv',
        chips: [{ text: '$J(128) = 1$ · Option (A)', tone: 'green', tag: 'surv' }],
      },
      {
        label: '4. General Binary Left-Rotation Formula J(N) = 2ℓ + 1',
        math: [
          'N = 2^m + \\ell \\; (0 \\le \\ell < 2^m):\\quad \\text{first } \\ell \\text{ deletions land at } x_0\' = 2\\ell + 1 \\text{ with } 2^m \\text{ left!}',
          'N = (1 b_{m-1}\\dots b_0)_2 \\implies J(N) = (b_{m-1}\\dots b_0 1)_2 = 2\\ell + 1',
        ],
        note: 'For general $N = 2^m + \\ell$, after $\\ell$ even elements fall, $2^m$ elements remain headed by $2\\ell + 1$, resetting to the power-of-$2$ invariant and rotating the leading binary bit to the units digit!',
        isKeyManipulation: true,
        tag: 'bits',
        chips: [{ text: '$(1b\\dots)_2 \\mapsto (b\\dots 1)_2$', tone: 'violet', tag: 'bits' }],
      },
    ],
    takeaway:
      'Memorize the full binary Josephus formula (skip $1$, delete $2$): writing $N = 2^m + \\ell$ with $0 \\le \\ell < 2^m$, the survivor is $J(N) = 2\\ell + 1$ (moving the leading binary $1$-bit of $N$ to the units place!). At any exact power of $2$ ($\\ell = 0$), the survivor is always $1$.',
    relations: [
      { kind: 'requires', target: '3/def-3.2' },
    ],
  },
  {
    id: 'l2.14',
    chapter: 3,
    badge: 'L2.14',
    title: 'Infinite Geometric Sum from Negative Powers of 2',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2020, Q18',
    isPyq: true,
    priority: 'essential',
    page: 130,
    statement:
      'Which of the following is the sum of an infinite geometric sequence whose terms come from $\\left\\{1, \\frac{1}{2}, \\frac{1}{4}, \\dots, \\frac{1}{2^n}, \\dots\\right\\}$? (A) $\\frac{1}{5}$ (B) $\\frac{1}{7}$ (C) $\\frac{1}{9}$ (D) $\\frac{1}{11}$.',
    keyIdea:
      'Any convergent infinite geometric series with terms in $\\{2^{-n} : n \\ge 0\\}$ has first term $2^{-k}$ ($k \\ge 0$) and ratio $r = 2^{-m}$ ($m \\ge 1$), summing to $2^{m-k}/(2^m - 1)$; comparing $2$-adic valuations against $1/q$ ($q$ odd) forces $q = 2^m - 1$.',
    steps: [
      {
        label: '1. Parametrize First Term a = 2^(-k) and Ratio r = 2^(-m)',
        math: [
          'a = 2^{-k} \\; (k \\in \\mathbb{Z}_{\\ge 0}), \\qquad 0 < r < 1,\\; ar \\in \\{2^{-n}\\} \\implies r = 2^{-m} \\; (m \\ge 1)',
          'S = \\frac{2^{-k}}{1 - 2^{-m}} = \\frac{2^{m-k}}{2^m - 1}',
        ],
        note: 'Every convergent infinite geometric series of terms from $\\{2^{-n}\\}$ evaluates to $2^{m-k} / (2^m - 1)$.',
        tag: 'u20g-sum',
        chips: [{ text: '$S = \\frac{2^{m-k}}{2^m - 1}$', tone: 'blue', tag: 'u20g-sum' }],
      },
      {
        label: '2. Compare 2-adic Valuations Against 1/q (q Odd)',
        math: [
          'S = \\frac{1}{q} \\; (q \\in \\{5, 7, 9, 11\\}) \\implies \\begin{cases} q \\cdot 2^{m-k} = 2^m - 1 & \\text{if } m \\ge k, \\\\ q = 2^{k-m}(2^m - 1) & \\text{if } k > m. \\end{cases}',
          'v_2(q) = v_2(2^m - 1) = 0 \\implies m - k = 0 \\implies k = m,\\; q = 2^m - 1',
        ],
        note: 'Because both $q$ and $2^m - 1$ are odd ($m \\ge 1$), comparing $v_2$ of both sides via Theorem 2.13(1) forces $k = m$ and $q = 2^m - 1$ (a Mersenne number!).',
        isKeyManipulation: true,
        tag: 'u20g-v2',
        chips: [{ text: '$q = 2^m - 1$ (Mersenne)', tone: 'gold', tag: 'u20g-v2' }],
      },
      {
        label: '3. Identify Unique Mersenne Denominator q = 7 = 2^3 - 1',
        math: [
          '7 = 2^3 - 1 \\in \\{5, 7, 9, 11\\}, \\qquad \\sum_{j=1}^{\\infty} 2^{-3j} = \\frac{1}{8} + \\frac{1}{64} + \\frac{1}{512} + \\dots = \\frac{1}{7} = (0.\\overline{001})_2',
        ],
        note: 'Among $\\{5, 7, 9, 11\\}$, only $7 = 2^3 - 1$ has the form $2^m - 1$, giving $\\frac{1}{7}$, Option **(B)**.',
        tag: 'u20g-ans',
        chips: [{ text: '$\\frac{1}{7}$ · Option (B)', tone: 'green', tag: 'u20g-ans' }],
      },
    ],
    takeaway:
      'In base $2$, a purely periodic fraction with a single $1$-bit per period of length $m$ is $(0.\\overline{0\\dots 01})_2 = \\sum_{j=1}^{\\infty} 2^{-mj} = \\frac{1}{2^m - 1}$, immediately identifying $\\frac{1}{7} = \\frac{1}{2^3 - 1}$ on sight!',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '3/def-3.10' },
    ],
  },
  {
    id: 'l2.15',
    chapter: 3,
    badge: 'L2.15',
    title: 'Repeating 6-Digit Integer xyxyxy Cannot Be a Perfect Power',
    kind: 'L2',
    stage: 'L2',
    mode: 'live',
    liveModuleId: 'repeating-block-power',
    source: 'CMI 2013, Part B, Q3',
    isPyq: true,
    priority: 'essential',
    page: 130,
    bookFigure: 'Fig 3.2 · Place-Value Block Factorization xyxyxy = 10101 · xy',
    statement:
      'A positive integer $N$ has its first, third and fifth digits equal and its second, fourth and sixth digits equal. In other words, when written in the usual decimal system it has the form $\\overline{xyxyxy}$, where $x$ and $y$ are the digits. Show that $N$ cannot be a perfect power, i.e., $N$ cannot equal $a^b$, where $a$ and $b$ are positive integers with $b > 1$.',
    keyIdea:
      'Factor $\\overline{xyxyxy} = 10101 \\cdot \\overline{xy}$ (Figure 3.2), compute $10101 = 3 \\cdot 7 \\cdot 13 \\cdot 37$ (squarefree!), and show $N = a^b$ ($b \\ge 2$) would force $10101 \\mid \\overline{xy} \\le 99$, contradiction.',
    steps: [
      {
        label: '1. Factor Three Copies via Base-100 Shift',
        math: [
          '10 \\le \\overline{xy} = 10x + y \\le 99 \\quad (1 \\le x \\le 9,\\; 0 \\le y \\le 9)',
          'N = \\overline{xyxyxy} = \\overline{xy} \\cdot (10^4 + 10^2 + 1) = \\overline{xy} \\cdot 10101',
        ],
        note: 'Grouping every two decimal digits writes $\\overline{xyxyxy}$ in base $100$ as three identical copies of the two-digit block $\\overline{xy}$, factoring cleanly into $\\overline{xy} \\cdot 10101$.',
        tag: 'cmi13-fac',
        chips: [{ text: '$N = \\overline{xy} \\cdot 10101$', tone: 'blue', tag: 'cmi13-fac' }],
      },
      {
        label: '2. Prime Anatomy of 10101 = 3 · 7 · 13 · 37 (Squarefree)',
        math: [
          '10101 = \\frac{10^6 - 1}{99} = \\frac{R_6}{11} = 3 \\cdot 7 \\cdot 13 \\cdot 37 \\quad (\\text{all exponents equal } 1!)',
        ],
        note: 'Using $R_6 = 111111 = 3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37$ (Problem L1.4(a)), stripping $11$ leaves four distinct prime factors $3, 7, 13, 37$, each entering $10101$ to the first power only.',
        tag: 'cmi13-sf',
        chips: [{ text: '$10101 = 3\\cdot 7\\cdot 13\\cdot 37$', tone: 'violet', tag: 'cmi13-sf' }],
      },
      {
        label: '3. Valuation Forcing on Every Prime Divisor of 10101',
        math: [
          'N = a^b \\; (b \\ge 2), \\quad p \\in \\{3, 7, 13, 37\\} \\implies p \\mid N = a^b \\implies p \\mid a \\implies v_p(N) = b v_p(a) \\ge b \\ge 2',
          'v_p(\\overline{xy}) = v_p(N) - v_p(10101) \\ge 2 - 1 = 1 \\implies p \\mid \\overline{xy}',
        ],
        note: 'Because each prime $p \\in \\{3, 7, 13, 37\\}$ enters $10101$ with exponent $1$, reaching exponent $\\ge b \\ge 2$ in $N = a^b$ forces EVERY one of those primes to divide $\\overline{xy}$!',
        isKeyManipulation: true,
        tag: 'cmi13-vp',
        chips: [{ text: '$v_p(\\overline{xy}) \\ge 2 - 1 = 1$', tone: 'gold', tag: 'cmi13-vp' }],
      },
      {
        label: '4. Size Contradiction Against 10 <= xy <= 99',
        math: [
          '3, 7, 13, 37 \\text{ distinct primes dividing } \\overline{xy} \\implies 3 \\cdot 7 \\cdot 13 \\cdot 37 = 10101 \\mid \\overline{xy}',
          '10 \\le \\overline{xy} \\le 99 < 10101 \\quad (\\text{contradicts Theorem 1.5(f)})',
        ],
        note: 'A positive two-digit integer $\\overline{xy} \\le 99$ cannot be divisible by $10101$, so $N = \\overline{xyxyxy}$ can NEVER be a perfect power.',
        tag: 'cmi13-con',
        chips: [{ text: '$10101 \\mid \\overline{xy} \\le 99$ (Impossible)', tone: 'green', tag: 'cmi13-con' }],
      },
    ],
    takeaway:
      'Whenever a repeating-block integer factors as $N = K \\cdot M$ with $K$ squarefree and $K > M > 0$ (here $10101 = 3 \\cdot 7 \\cdot 13 \\cdot 37 > 99 \\ge \\overline{xy}$), $N$ can NEVER be a perfect $b$-th power ($b \\ge 2$), because every prime divisor of $K$ would be forced into $M$ to raise $v_p(N)$ to at least $2$.',
    relations: [
      { kind: 'requires', target: '2/lem-2.6' },
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '3/thm-3.12' },
    ],
  },
  {
    id: 'l2.17',
    chapter: 3,
    badge: 'L2.17',
    title: 'Zero-Free Multiples of n',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'Titu 104, Intro #52',
    priority: 'essential',
    page: 132,
    statement:
      'Determine all positive integers $n$ such that $n$ has a positive multiple whose decimal digits are all nonzero.',
    keyIdea:
      'If $10 \\mid n$, every multiple ends in $0$; conversely, if $10 \\nmid n$, write $n = p^k m$ ($p \\in \\{2, 5\\}$, $\\gcd(m, 10) = 1$), construct a $k$-digit nonzero-digit multiple $B$ of $p^k$ via Worked Example 3.20 (or $\\{1, 2\\}$-prefixing for $p = 2$), pad with $1$\'s to length a multiple of $L = \\operatorname{ord}_m(10)$, and concatenate $m$ copies.',
    steps: [
      {
        label: '1. Answer & Necessity: 10 ∤ n Splits n = p^k m',
        math: [
          '10 \\mid n \\implies \\text{every positive multiple ends in } 0 \\; (\\text{impossible})',
          '10 \\nmid n \\implies n = p^k m \\quad (p \\in \\{2, 5\\},\\; k \\in \\mathbb{Z}_{\\ge 0},\\; \\gcd(m, 10) = 1)',
        ],
        note: 'Any multiple of $10$ MUST end in the digit $0$, so $10 \\nmid n$ is clearly necessary; the beauty is that splitting $n$ into its $\\{2, 5\\}$-power part and its coprime part lets us prove $10 \\nmid n$ is also ALWAYS sufficient!',
        tag: 'zf-nec',
        chips: [{ text: 'Answer: $10 \\nmid n$', tone: 'blue', tag: 'zf-nec' }],
      },
      {
        label: '2. Stage 1: Build k-Digit Zero-Free Multiple B of p^k',
        math: [
          'p = 5:\\; \\text{WE 3.20 gives } k\\text{-digit odd-digit } B \\text{ with } 5^k \\mid B',
          'p = 2:\\; B_1 = 2,\\quad B_{j+1} = d \\cdot 10^j + 2^j M_j = 2^j(5^j d + M_j),\\; d \\in \\{1, 2\\}',
        ],
        note: 'If $k = 0$, take empty $B = 0$. For $p = 2$, $5^j$ is odd while $\\{1, 2\\}$ contains both parities, so a unique $d \\in \\{1, 2\\}$ makes $5^j d + M_j$ even, lifting $2^j \\mid B_j$ to $2^{j+1} \\mid B_{j+1}$.',
        tag: 'zf-pk',
        chips: [{ text: 'Prefix-induct $p^k \\mid B$', tone: 'violet', tag: 'zf-pk' }],
      },
      {
        label: '3. Stage 2: Pad to Period Multiple s and Concatenate m Copies',
        math: [
          'L = \\operatorname{ord}_m(10) \\ge 1 \\; (10^L \\equiv 1 \\pmod m), \\qquad s := L(k + 1) > k',
          'B\' := R_{s-k} \\cdot 10^k + B \\implies p^k \\mid B\' \\; (\\text{zero-free, } s \\text{ digits})',
          'N := \\underbrace{\\overline{B\' B\' \\dots B\'}}_{m \\text{ copies}} = B\' \\sum_{j=0}^{m-1} 10^{js}',
        ],
        note: 'If $m = 1$, $N = B$ works (or $N = 1$ for $n = 1$). For $m \\ge 2$, padding $B$ on the left with $s - k$ ones preserves $p^k \\mid B\'$ while making the block length $s$ a multiple of $L$.',
        isKeyManipulation: true,
        tag: 'zf-pad',
        chips: [{ text: '$N = B\' \\sum_{j=0}^{m-1} 10^{js}$', tone: 'gold', tag: 'zf-pad' }],
      },
      {
        label: '4. Verify Both p^k | N and m | N',
        math: [
          'p^k \\mid B\' \\implies p^k \\mid N',
          'L \\mid s \\implies 10^s \\equiv 1 \\pmod m \\implies \\sum_{j=0}^{m-1} 10^{js} \\equiv m \\equiv 0 \\pmod m \\implies m \\mid N',
          '\\gcd(p^k, m) = 1 \\implies n = p^k m \\mid N',
        ],
        note: 'Every digit of $N$ is nonzero, and Theorem 1.8(c) combines $p^k \\mid N$ and $m \\mid N$ into $n \\mid N$.',
        tag: 'zf-fin',
        chips: [{ text: '$n = p^k m \\mid N$', tone: 'green', tag: 'zf-fin' }],
      },
    ],
    takeaway:
      'Two-stage modular construction template for decimal-digit existence proofs: (1) satisfy the $2^k$ or $5^k$ tail locally by prefix-induction (Worked Example 3.20); (2) satisfy the coprime part $m$ globally by padding to period length $s$ ($10^s \\equiv 1 \\pmod m$) and repeating the block $m$ times so the sum of $m$ unit residues vanishes modulo $m$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '3/thm-3.5' },
      { kind: 'requires', target: '3/we-3.20' },
    ],
  },
  {
    id: 'l3.1',
    chapter: 3,
    badge: 'L3.1',
    title: 'Bounding S(x)/S(2x) vs. Unboundedness of S(x)/S(3x)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu 104, Adv #2 / MOSP 1998',
    priority: 'essential',
    page: 133,
    statement:
      'Let $S(x)$ denote the sum of the decimal digits of a positive integer $x$. (a) Prove that $\\frac{S(x)}{S(2x)} \\le 5$ for all $x \\in \\mathbb{Z}_{>0}$. Can this bound be improved? (b) Prove that $\\frac{S(x)}{S(3x)}$ is unbounded above.',
    keyIdea:
      'In (a), exploit $S(x) = S(10x) = S(5 \\cdot 2x) \\le 5 S(2x)$ via subadditivity (Theorem 3.9(c)), sharp at $x = 5$; in (b), pick $3 x_m = 10^m + 2$ ($S = 3$) so $x_m = \\overline{33\\dots 34}$ has digit sum $3m + 1$.',
    steps: [
      {
        label: '1. Part (a): Undo ×2 via ×5 Using S(x) = S(10x)',
        math: [
          'S(x) = S(10x) = S(5 \\cdot 2x) \\le 5 \\, S(2x) \\implies \\frac{S(x)}{S(2x)} \\le 5',
        ],
        note: 'Appending a trailing zero preserves the digit sum, and Theorem 3.9(c) immediately yields the upper bound $5$ for every $x \\in \\mathbb{Z}_{>0}$.',
        isKeyManipulation: true,
        tag: 'ds23-a',
        chips: [{ text: '$S(x) = S(5 \\cdot 2x) \\le 5 S(2x)$', tone: 'gold', tag: 'ds23-a' }],
      },
      {
        label: '2. Part (a): Sharpness at x = 5',
        math: [
          'x = 5 \\implies \\frac{S(5)}{S(10)} = \\frac{5}{1} = 5',
        ],
        note: 'An inequality $S(x)/S(2x) \\le 5$ only proves $5$ is an upper bound; plugging in $x = 5$ gives $S(5) = 5$ and $S(10) = 1$, achieving the ratio $5/1 = 5$ on the nose and proving the bound is sharp!',
        tag: 'ds23-sh',
        chips: [{ text: 'Sharp at $x = 5$', tone: 'blue', tag: 'ds23-sh' }],
      },
      {
        label: '3. Part (b): Build 3xₘ = 10^m + 2 Unbounded Family',
        math: [
          'x_m := \\frac{10^m + 2}{3} = \\underbrace{33\\dots 3}_{m - 1 \\text{ threes}}4, \\qquad 3 x_m = 10^m + 2 = 1\\underbrace{00\\dots 0}_{m - 1}2',
          'S(x_m) = 3(m - 1) + 4 = 3m + 1, \\quad S(3 x_m) = 1 + 2 = 3 \\implies \\frac{S(x_m)}{S(3 x_m)} = \\frac{3m + 1}{3} > m \\to \\infty',
        ],
        note: 'Multiplying $x_m$ by $3$ triggers an $m$-column carry cascade that collapses $3m + 1$ down to digit sum $3$, sending $S(x_m)/S(3 x_m) \\to \\infty$ as $m \\to \\infty$.',
        isKeyManipulation: true,
        tag: 'ds23-b',
        chips: [{ text: '$S(x_m)/S(3x_m) = (3m+1)/3 \\to \\infty$', tone: 'green', tag: 'ds23-b' }],
      },
    ],
    takeaway:
      'Why is $S(x)/S(kx)$ bounded for $k = 2$ (and $k = 5$) yet unbounded for $k = 3$? Because $2 \\mid 10$ lets you undo $\\times 2$ with $\\times 5$ to hit $10x$ (preserving $S$), whereas $\\gcd(3, 10) = 1$ allows $3 x_m = 10^m + 2$ to collapse arbitrarily many $3$\'s into zeros via carries!',
    relations: [
      { kind: 'requires', target: '3/thm-3.9' },
    ],
  },
  {
    id: 'l3.2',
    chapter: 3,
    badge: 'L3.2',
    title: 'Pairwise Coprime Repunit Subsequence',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu 104, Adv #17 / MOSP 1997',
    priority: 'essential',
    page: 133,
    statement:
      'Prove that the repunit sequence $1, 11, 111, \\dots$ contains an infinite subsequence of pairwise relatively prime numbers.',
    keyIdea:
      'Euclid\'s Theorem (Theorem 2.9) supplies infinitely many primes $p_1 < p_2 < \\dots$; indexing repunits directly by primes via Lemma 3.11(b) gives $\\gcd(R_{p_i}, R_{p_j}) = R_1 = 1$ in two lines.',
    steps: [
      {
        label: '1. Select the Prime-Indexed Repunit Subsequence',
        math: [
          'p_1 < p_2 < p_3 < \\dots \\text{ (all primes, infinite by Theorem 2.9)}',
          '(R_{p_k})_{k \\ge 1} = (R_2, R_3, R_5, R_7, \\dots) = (11, 111, 11111, 1111111, \\dots)',
        ],
        note: 'Because there are infinitely many primes and $n \\mapsto R_n$ is strictly increasing, $(R_{p_k})_{k \\ge 1}$ is an infinite subsequence of the repunits.',
        tag: 'pc-sub',
        chips: [{ text: 'Subsequence $(R_{p_k})_{k \\ge 1}$', tone: 'blue', tag: 'pc-sub' }],
      },
      {
        label: '2. Apply the Repunit GCD Law to Distinct Prime Indices',
        math: [
          'i < j \\implies \\gcd(p_i, p_j) = 1 \\implies \\gcd(R_{p_i}, R_{p_j}) = R_{\\gcd(p_i, p_j)} = R_1 = 1',
        ],
        note: 'The Repunit GCD Law (Lemma 3.11(b)) says $\\gcd(R_m, R_n) = R_{\\gcd(m,n)}$; plugging in distinct primes $p \\neq q$ forces $\\gcd(p, q) = 1$, so $\\gcd(R_p, R_q) = R_1 = 1$, giving infinitely many pairwise coprime repunits in one line!',
        isKeyManipulation: true,
        tag: 'pc-gcd',
        chips: [{ text: '$\\gcd(R_{p_i}, R_{p_j}) = R_1 = 1$', tone: 'gold', tag: 'pc-gcd' }],
      },
      {
        label: '3. Structural Contrast with Prime-Free Sylvester Construction',
        math: [
          '\\gcd(a_m, a_n) = a_{\\gcd(m, n)},\\; a_1 = 1 \\implies \\gcd(a_{p_i}, a_{p_j}) = 1',
        ],
        note: 'Compare with the prime-free Sylvester recurrence in Chapter 1 L3.2: once Euclid\'s Theorem is available, any strong divisibility sequence (repunits, Mersenne numbers, or Fibonacci numbers) yields an infinite pairwise coprime subsequence along prime indices.',
        tag: 'pc-sds',
        chips: [{ text: 'Works for any strong divisibility sequence', tone: 'green', tag: 'pc-sds' }],
      },
    ],
    takeaway:
      'Whenever a sequence satisfies $\\gcd(a_m, a_n) = a_{\\gcd(m, n)}$ with $a_1 = 1$ (repunits, Mersenne numbers, or Fibonacci numbers), prime indices $p_1 < p_2 < \\dots$ immediately extract an infinite pairwise coprime subsequence.',
    relations: [
      { kind: 'requires', target: '2/thm-2.9' },
      { kind: 'requires', target: '3/lem-3.11' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 3,
    badge: 'L3.3',
    title: 'Consecutive Integers Avoiding 11 | S(n) (39 vs. Minimal 38 Block)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu 104, Adv #20 / Romania 1999',
    priority: 'essential',
    page: 134,
    bookFigure: 'Fig 3.6 · Minimal 38-Integer Gap [999981, 1000018] Avoiding 11 | S(n)',
    statement:
      '(a) Prove that among any $39$ consecutive positive integers, at least one has decimal digit sum divisible by $11$. (b) Find the smallest block of $38$ consecutive positive integers none of which has digit sum divisible by $11$.',
    keyIdea:
      'A full decade $D_A = [10A, 10A + 9]$ avoids $11 \\mid S(n)$ iff $S(A) \\equiv 1 \\pmod{11}$; any $39$ consecutive integers contain $3$ full decades $D_A, D_{A+1}, D_{A+2}$, and $S(A) \\equiv S(A + 1) \\pmod{11}$ forces $A$ to end in $t \\ge 5$ nines, making $A + 1$ end in $0$ and breaking $S(A + 2) \\equiv 1 \\pmod{11}$.',
    steps: [
      {
        label: '1. Full-Decade Criterion & 3 Consecutive Decades in Any 39-Block',
        math: [
          'D_A := \\{10A, 10A + 1, \\dots, 10A + 9\\} \\text{ has digit sums } S(A), S(A)+1, \\dots, S(A)+9',
          'D_A \\text{ avoids } 11 \\mid S(n) \\iff S(A) \\equiv 1 \\pmod{11}',
          'I = [x, x + 38] \\implies \\exists\\, 10A \\in [x, x + 9] \\implies 10A + 29 \\le x + 38 \\implies D_A, D_{A+1}, D_{A+2} \\subset I',
        ],
        note: 'If $I$ avoids $11 \\mid S(n)$, all three consecutive decades must avoid $11 \\mid S(n)$, forcing $S(A) \\equiv S(A + 1) \\equiv S(A + 2) \\equiv 1 \\pmod{11}$.',
        isKeyManipulation: true,
        tag: 'c39-dec',
        chips: [{ text: '$D_A \\text{ safe} \\iff S(A) \\equiv 1 \\pmod{11}$', tone: 'gold', tag: 'c39-dec' }],
      },
      {
        label: '2. Carry-Drop Equation Forces t >= 5 Trailing Nines & Breaks A + 2',
        math: [
          'S(A + 1) = S(A) - 9t + 1 \\equiv S(A) \\pmod{11} \\implies 9t \\equiv 1 \\pmod{11} \\implies t \\equiv 5 \\pmod{11} \\implies t \\ge 5',
          'A + 1 \\text{ ends in } t \\ge 5 \\text{ zeros (0 trailing nines)} \\implies S(A + 2) = S(A + 1) + 1 \\equiv 2 \\not\\equiv 1 \\pmod{11}',
        ],
        note: 'Here $t$ is the number of trailing nines of $A$ (matching Theorem 3.9(b) with $c_{10}(A, 1) = t$). Multiplying $9t \\equiv 1$ by $5$ gives $t \\equiv 5 \\pmod{11}$, so $A + 1$ ends in $0$ and $D_{A+2} \\subset I$ MUST contain a multiple of $11$, proving (a).',
        isKeyManipulation: true,
        tag: 'c39-9t',
        chips: [{ text: '$9t \\equiv 1 \\pmod{11} \\Rightarrow t \\ge 5$', tone: 'violet', tag: 'c39-9t' }],
      },
      {
        label: '3. Part (b): Force Exact Alignment of a 38-Block J = [10A - 9, 10A + 28]',
        math: [
          'J = [x, x + 37],\\; x = 10k + r:\\quad r = 0 \\Rightarrow D_k, D_{k+1}, D_{k+2} \\subset J; \\quad 2 \\le r \\le 9 \\Rightarrow D_{k+1}, D_{k+2}, D_{k+3} \\subset J',
          'r = 1,\\; A := k + 1 \\implies J = [10A - 9, 10A + 28] \\supset D_A, D_{A+1} \\implies t \\ge 5 \\implies A \\ge 99999',
        ],
        note: 'Any remainder other than $r = 1$ fits three full decades inside $J$, impossible by part (a); thus $J$ must straddle $D_A, D_{A+1}$ with $A$ ending in at least $5$ nines.',
        tag: 'c39-align',
        chips: [{ text: '$r = 1 \\Rightarrow A \\ge 99999$', tone: 'blue', tag: 'c39-align' }],
      },
      {
        label: '4. Verify Minimal Block A = 99999 Gives [999981, 1000018]',
        math: [
          'A = 99999 \\implies S(99999) = 45 \\equiv 1 \\pmod{11}, \\qquad x = 10(99999) - 9 = 999981',
          '[999981, 999989]: S \\in [45, 53], \\quad D_{99999}: S \\in [45, 54], \\quad D_{100000}: S \\in [1, 10], \\quad [1000010, 1000018]: S \\in [2, 10]',
        ],
        note: 'All four sub-intervals ($9 + 10 + 10 + 9 = 38$ integers) avoid multiples of $11$, with boundary hits $S(999980) = 44$ and $S(1000019) = 11$. Hence the smallest $38$-integer block is $\\{999981, 999982, \\dots, 1000018\\}$.',
        tag: 'c39-min',
        chips: [{ text: '$[999981,\\; 1000018]$', tone: 'green', tag: 'c39-min' }],
      },
    ],
    takeaway:
      'Adding $1$ to an integer ending in $t$ nines always obeys $S(A + 1) = S(A) - 9t + 1$: because $A + 1$ then ends in $0$, you can get ONE massive digit-sum reset modulo $m$, never two in a row, which caps consecutive non-multiples across full decades cleanly!',
    relations: [
      { kind: 'requires', target: '3/thm-3.9' },
    ],
  },
  {
    id: 'l3.4',
    chapter: 3,
    badge: 'L3.4',
    title: 'Balanced Ternary Weighing of 27 Powers of 3',
    kind: 'L3',
    stage: 'L3',
    mode: 'live',
    liveModuleId: 'balanced-ternary-scale',
    source: 'Titu 104, Adv #35 / St. Petersburg 2000',
    priority: 'essential',
    page: 135,
    statement:
      'Find the smallest number of weighings on a balance scale needed to identify the individual weights of $27$ objects known to weigh $1, 3, 3^2, \\dots, 3^{26}$ in some order, where each weighing reports the exact signed difference (weight in left pan minus weight in right pan).',
    keyIdea:
      'By uniqueness of balanced ternary (Section 3.3), a single reading $W = \\sum_{i=0}^{26} \\varepsilon_i 3^i$ ($\\varepsilon_i \\in \\{-1, 0, +1\\}$) reveals the exact pan placement of EVERY weight $3^i$; hence $3$ weighings assign each of the $3^3 = 27$ objects a unique length-$3$ ternary address, while $2$ weighings leave $\\ge \\lceil 27/3^2 \\rceil = 3$ objects indistinguishable.',
    steps: [
      {
        label: '1. Encode Pan Difference as Balanced Ternary Sum',
        math: [
          'W = \\sum_{i=0}^{26} \\varepsilon_i 3^i \\quad (\\varepsilon_i \\in \\{-1, 0, +1\\})',
        ],
        note: 'Each weighing partitions the $27$ objects into Left ($+1$), Aside ($0$), and Right ($-1$); the signed scale reading $W$ weights each $3^i$ directly by its pan sign $\\varepsilon_i \\in \\{-1, 0, +1\\}$.',
        tag: 'bt-sum',
        chips: [{ text: '$W = \\sum \\varepsilon_i 3^i$', tone: 'blue', tag: 'bt-sum' }],
      },
      {
        label: '2. Shift +(3²⁷−1)/2 Unpacks All 27 Pans at Once',
        math: [
          'W + \\frac{3^{27} - 1}{2} = \\sum_{i=0}^{26} (\\varepsilon_i + 1) 3^i \\quad (\\varepsilon_i + 1 \\in \\{0, 1, 2\\})',
        ],
        note: 'Adding $(3^{27}-1)/2 = \\sum_{i=0}^{26} 3^i$ lifts every signed trit into canonical base-$3$ digits $\\{0, 1, 2\\}$ ($0$ gives all-$0$s by Def 3.2; $> 0$ uses Thm 3.1), so ONE reading uniquely decodes ALL $27$ pan states simultaneously!',
        isKeyManipulation: true,
        tag: 'bt-dec',
        chips: [{ text: '1 reading decodes ALL 27 pans', tone: 'gold', tag: 'bt-dec' }],
      },
      {
        label: '3. Upper Bound: 27 Unique Codewords in {−1, 0, +1}³',
        math: [
          '\\mathbf{v}_j = (v_{j,1}, v_{j,2}, v_{j,3}) \\in \\{-1, 0, +1\\}^3 \\quad (1 \\le j \\le 27 = 3^3)',
          '(W_1, W_2, W_3) \\longmapsto (\\varepsilon_{i,1}, \\varepsilon_{i,2}, \\varepsilon_{i,3}) = \\mathbf{v}_j \\; \\text{uniquely identifies object } j',
        ],
        note: 'Assign the $27$ objects the $27$ distinct ternary codewords in $\\{-1, 0, +1\\}^3$ and place object $j$ according to $v_{j,k}$ in weighing $k \\in \\{1, 2, 3\\}$. Decoding $(W_1, W_2, W_3)$ matches every weight $3^i$ to a unique physical object.',
        tag: 'bt-up',
        chips: [{ text: '$3^3 = 27$ unique codewords', tone: 'green', tag: 'bt-up' }],
      },
      {
        label: '4. Lower Bound: 2 Weighings Fail via Pigeonhole',
        math: [
          '\\text{Weighing 1 partition } (L_1, A_1, R_1) \\implies \\max(|L_1|, |A_1|, |R_1|) \\ge \\lceil 27/3 \\rceil = 9',
          '\\text{Weighing 2 partition } (L_2, A_2, R_2) \\text{ of those } \\ge 9 \\implies \\ge \\lceil 9/3 \\rceil = 3 \\text{ share identical history}',
        ],
        note: 'Because $W_1$ reveals only the unordered set of true weights inside each pan, even an adaptive second weighing leaves at least $3$ objects with identical two-weighing pan histories; swapping weights among them leaves $(W_1, W_2)$ unchanged. Hence the minimum is **$3$**.',
        tag: 'bt-low',
        chips: [{ text: 'Answer: $3$ weighings', tone: 'violet', tag: 'bt-low' }],
      },
    ],
    takeaway:
      'Balanced ternary $\\{-1, 0, +1\\}$ turns a $3$-state balance scale (Left / Aside / Right) on powers of $3$ into a lossless parallel decoder: $k$ weighings identify up to $3^k$ weights $1, 3, \\dots, 3^{3^k - 1}$ in parallel, and Pigeonhole proves $\\lceil \\log_3 N \\rceil$ is optimal even adaptively.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
    ],
  },
  {
    id: 'l3.5',
    chapter: 3,
    badge: 'L3.5',
    title: 'Greedy p-Term AP-Free Sequence in Base p',
    kind: 'L3',
    stage: 'L3',
    mode: 'live',
    liveModuleId: 'greedy-ap-base',
    source: 'Titu 104, Adv #45 / USAMO 1995',
    priority: 'essential',
    page: 136,
    bookFigure: 'Fig 3.7 · Why Base-p Digits {0, ..., p-2} Form the Exact Greedy AP-Free Sequence',
    statement:
      'Let $p$ be an odd prime. Define $(a_n)_{n \\ge 0}$ by $a_0 = 0, a_1 = 1, \\dots, a_{p-2} = p - 2$, and for $n \\ge p - 1$, let $a_n$ be the least positive integer greater than $a_{n-1}$ that does not form a non-constant $p$-term arithmetic progression with any $p - 1$ preceding terms. Prove that for all $n \\ge 0$, $a_n$ is obtained by writing $n$ in base $p - 1$ and reading the resulting digit string in base $p$.',
    keyIdea:
      'Let $S$ be the integers whose base-$p$ expansion omits the digit $p - 1$ (so its $n$-th element $b_n$ reads $n$ from base $p - 1$ into base $p$ as in Worked Example 3.21); prove by strong induction that $a_n = b_n$ using two facts: (1) $S$ contains no $p$-term AP; (2) every $y \\notin S$ completes a $p$-term AP using $p - 1$ smaller elements of $S$.',
    steps: [
      {
        label: '1. Identify S via Order-Preserving Base-(p-1) to Base-p Bijection',
        math: [
          'S := \\left\\{\\sum_{i=0}^{k} c_i p^i : c_i \\in \\{0, 1, \\dots, p - 2\\}\\right\\} = \\{b_0 < b_1 < b_2 < \\dots\\}',
          'b_i = a_i = i \\quad (0 \\le i \\le p - 2)',
        ],
        note: 'Exactly as in Worked Example 3.21, reading base-$(p - 1)$ digits in base $p$ is a strictly order-preserving bijection from $\\mathbb{Z}_{\\ge 0}$ onto $S$, so $b_n$ is the target sequence.',
        tag: 'ap-bij',
        chips: [{ text: 'Base-$(p-1) \\to$ Base-$p$ morphism', tone: 'blue', tag: 'ap-bij' }],
      },
      {
        label: '2. Claim 1: S Contains No Non-Constant p-Term AP',
        math: [
          'x_j = x_0 + j d \\in S \\; (0 \\le j \\le p - 1), \\qquad d = p^r d\' \\; (r = v_p(d),\\; p \\nmid d\')',
          'c_r(x_j) \\equiv c_r(x_0) + j d\' \\pmod{p} \\quad (\\text{zero carry from columns } < r)',
        ],
        note: 'Because $p$ is prime and $p \\nmid d\'$, as $j$ runs through $\\{0, \\dots, p - 1\\}$, the $p^r$-column digit $c_r(x_j)$ hits ALL $p$ residues modulo $p$; in particular $c_r(x_j) = p - 1$ for some $j$, contradicting $x_j \\in S$!',
        isKeyManipulation: true,
        tag: 'ap-c1',
        chips: [{ text: '$c_r(x_j) \\equiv c_r(x_0) + jd\' \\pmod p$', tone: 'gold', tag: 'ap-c1' }],
      },
      {
        label: '3. Claim 2: Every y ∉ S Completes a p-Term AP Inside S',
        math: [
          'y = \\sum_{i=0}^{k} y_i p^i \\notin S \\implies I := \\{i : y_i = p - 1\\} \\neq \\varnothing',
          'x_j := \\sum_{i \\notin I} y_i p^i + \\sum_{i \\in I} j p^i \\in S \\; (0 \\le j \\le p - 2), \\qquad d := \\sum_{i \\in I} p^i \\ge 1',
          'x_0 < x_1 < \\dots < x_{p-2} < y, \\qquad x_j = x_0 + jd,\\quad y = x_0 + (p - 1)d',
        ],
        note: 'Replacing every $(p - 1)$-digit of $y$ simultaneously by $j = 0, 1, \\dots, p - 2$ constructs $p - 1$ strictly smaller elements of $S$ that form a $p$-term AP ending at $y$!',
        isKeyManipulation: true,
        tag: 'ap-c2',
        chips: [{ text: 'Replace all $(p-1)$-digits by $0, \\dots, p-2$', tone: 'violet', tag: 'ap-c2' }],
      },
      {
        label: '4. Close Strong Induction aₙ = bₙ',
        math: [
          '\\{a_0, \\dots, a_{n-1}\\} = S \\cap [0, b_{n-1}], \\qquad y \\in (b_{n-1}, b_n) \\implies y \\notin S \\; (\\text{forbidden by Claim 2})',
          'b_n \\in S \\text{ avoids } p\\text{-term APs by Claim 1} \\implies a_n = b_n',
        ],
        note: 'Every integer strictly between $b_{n-1}$ and $b_n$ lies outside $S$ and is blocked by Claim 2, while $b_n \\in S$ is admissible by Claim 1; hence $a_n = b_n$ for all $n \\ge 0$.',
        tag: 'ap-ind',
        chips: [{ text: '$a_n = b_n$ for all $n \\ge 0$', tone: 'green', tag: 'ap-ind' }],
      },
    ],
    takeaway:
      'Greedy sequences avoiding $p$-term arithmetic progressions live naturally in base $p$: isolate the lowest nonzero base-$p$ column of the common difference $d = p^r d\'$ to kill APs inside digit-$(p - 1)$-free integers, and replace all $(p - 1)$-digits simultaneously by $0, 1, \\dots, p - 2$ to prove maximality.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
    ],
  },
];
