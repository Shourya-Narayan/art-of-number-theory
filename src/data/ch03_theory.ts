import type { ProofItemData } from './types';

export const CH03_THEORY_ITEMS: ProofItemData[] = [
  {
    id: 'thm-3.1',
    chapter: 3,
    badge: 'Thm 3.1',
    title: 'Existence and Uniqueness of Base-b Representation',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §4.3',
    priority: 'both',
    page: 99,
    statement:
      'Let $b > 1$ be an integer. Every positive integer $N$ can be written in a unique way as $N = a_k b^k + a_{k-1} b^{k-1} + \\dots + a_1 b + a_0$ with an integer $k \\ge 0$, digits $0 \\le a_i \\le b - 1$ for all $0 \\le i \\le k$, and $a_k \\neq 0$.',
    keyIdea:
      'Peel off digits one by one using Euclidean division until the quotient hits $0$. Uniqueness holds because smaller places can never add up to the next power of $b$.',
    steps: [
      {
        label: '1. Existence via repeated Euclidean division',
        math: [
          'q_0 = N, \\qquad q_i = q_{i+1} b + a_i \\quad (0 \\le a_i < b,\\; i = 0, \\dots, k-1)',
          'q_{i+1} = \\lfloor q_i / b \\rfloor \\le q_i / 2 < q_i \\implies q_0 > q_1 > \\dots > q_k \\in \\{1, \\dots, b-1\\}',
        ],
        note: 'While $q_i \\ge b$, dividing by $b \\ge 2$ (Theorem 1.3) gives $1 \\le q_{i+1} \\le q_i / 2 < q_i$. Since positive integers cannot decrease forever (Well-Ordering), the quotients stop at a unique $k \\ge 0$ with $1 \\le q_k < b$ (and $k = 0$ if $N < b$).',
        tag: 'base-exist',
        chips: [{ text: '$q_{i+1} = \\lfloor q_i / b \\rfloor < q_i$', tone: 'blue', tag: 'base-exist' }],
      },
      {
        label: '2. Telescoping reconstruction of N',
        math: [
          '\\sum_{i=0}^{k} a_i b^i = \\sum_{i=0}^{k-1} (q_i - q_{i+1} b) b^i + q_k b^k = q_0 + \\sum_{i=1}^{k} q_i b^i - \\sum_{i=0}^{k-1} q_{i+1} b^{i+1} = q_0 = N',
        ],
        note: 'Substitute $a_i = q_i - q_{i+1} b$ for $0 \\le i < k$ and set $a_k = q_k \\neq 0$. Every middle term $q_1 b, \\dots, q_k b^k$ cancels in pairs, leaving $q_0 = N$.',
        tag: 'base-tele',
        chips: [{ text: '$\\sum a_i b^i = q_0 = N$', tone: 'green', tag: 'base-tele' }],
      },
      {
        label: '3. Uniqueness of length via the geometric series bound',
        math: [
          'b^k \\le a_k b^k \\le N \\le (b - 1)\\sum_{i=0}^{k} b^i = b^{k+1} - 1 < b^{k+1}',
        ],
        note: 'Suppose $N = \\sum_{i=0}^k a_i b^i = \\sum_{i=0}^m c_i b^i$ with $a_k, c_m \\neq 0$. Then both $b^k \\le N < b^{k+1}$ and $b^m \\le N < b^{m+1}$ hold. If $m \\ge k + 1$, then $N \\ge b^m \\ge b^{k+1} > N$, a contradiction; by symmetry $m = k$.',
        isKeyManipulation: true,
        tag: 'base-len',
        chips: [{ text: '$b^k \\le N < b^{k+1}$', tone: 'gold', tag: 'base-len' }],
      },
      {
        label: '4. Uniqueness of digits at the lowest differing position',
        math: [
          'a_r - c_r = b \\sum_{i=r+1}^{k} (c_i - a_i) b^{i - r - 1} \\implies b \\mid (a_r - c_r)',
          '0 \\le a_r, c_r \\le b - 1 \\implies |a_r - c_r| \\le b - 1 < b \\implies a_r = c_r',
        ],
        note: 'If two expansions differ, let $r$ be the first index with $a_r \\neq c_r$. Canceling $i < r$ and dividing by $b^r$ gives $b \\mid (a_r - c_r)$ (empty sum when $r = k$). Since $0 < |a_r - c_r| < b$, this is impossible, so $a_i = c_i$ for all $i$.',
        isKeyManipulation: true,
        tag: 'base-uniq',
        chips: [{ text: '$b \\mid (a_r - c_r),\\; |a_r - c_r| < b$', tone: 'violet', tag: 'base-uniq' }],
      },
    ],
    takeaway:
      'Every positive integer falls in a unique interval $[b^k, b^{k+1} - 1]$ and has one base-$b$ digit string, letting us switch freely between digits and polynomials.',
    pitfall:
      'Reading repeated-division remainders top-to-bottom reverses the digits. Allowing digits outside $[0, b - 1]$ also breaks uniqueness, as in $1 \\cdot 10 + 2 = 0 \\cdot 10 + 12$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.3' },
    ],
  },
  {
    id: 'def-3.2',
    chapter: 3,
    badge: 'Def 3.2',
    title: 'Place-Value Notation and Standard Bases',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §4.3',
    page: 100,
    statement:
      'By Theorem 3.1, we write $N = \\sum_{i=0}^k a_i b^i$ in base-$b$ place-value notation as $N = (a_k a_{k-1} \\dots a_1 a_0)_b$. In decimal ($b = 10$), we drop the subscript and often write $\\overline{a_k \\dots a_0}$ when variables stand for digits. Base $2$ is **binary** (a unique sum of distinct powers of $2$), base $3$ is **ternary**, and bases $b > 10$ use letters ($A = 10, B = 11, \\dots$) for digits $\\ge 10$. By convention, $0 = (0)_b$.',
    keyIdea:
      'Place-value notation lists a number\'s base-$b$ coefficients from left to right. To find them, divide repeatedly by $b$ and read the remainders from bottom to top.',
    steps: [
      {
        label: '1. Place-value notation and the leading-digit convention',
        math: [
          'N = (a_k a_{k-1} \\dots a_1 a_0)_b = \\sum_{i=0}^{k} a_i b^i \\quad (1 \\le a_k \\le b - 1,\\; 0 \\le a_i \\le b - 1)',
        ],
        note: 'When variable letters stand for decimal digits, an overbar like $\\overline{a_k \\dots a_0}$ separates concatenation from multiplication. For zero, we adopt the convention $0 = (0)_b$.',
        tag: 'pv-def',
        chips: [{ text: '$a_k \\neq 0$', tone: 'blue', tag: 'pv-def' }],
      },
      {
        label: '2. Converting 2026 to base 7',
        math: [
          '2026 = 7 \\cdot 289 + 3, \\qquad 289 = 7 \\cdot 41 + 2',
          '41 = 7 \\cdot 5 + 6, \\qquad 5 = 7 \\cdot 0 + 5',
        ],
        note: 'Repeated division by $7$ (Theorem 1.3) pulls off the base-$7$ digits from right ($a_0 = 3$) to left ($a_3 = 5$). Reading the remainders upward gives $2026 = (5623)_7$.',
        isKeyManipulation: true,
        tag: 'pv-2026',
        chips: [{ text: '$2026 = (5623)_7$', tone: 'gold', tag: 'pv-2026' }],
      },
      {
        label: '3. Polynomial check and standard bases',
        math: [
          '5 \\cdot 343 + 6 \\cdot 49 + 2 \\cdot 7 + 3 = 1715 + 294 + 14 + 3 = 2026',
        ],
        note: 'Expanding $(5623)_7$ back into decimal confirms $2026$. In binary ($b = 2$), every positive integer is a unique sum of distinct powers of $2$; hexadecimal ($b = 16$) uses $0\\text{–}9$ and $A\\text{–}F$.',
        tag: 'pv-check',
        chips: [{ text: '$b = 2 \\Rightarrow \\text{distinct } 2^i$', tone: 'green', tag: 'pv-check' }],
      },
    ],
    takeaway:
      'To count $k$-digit base-$b$ numbers, remember that $1 \\le a_{k-1} \\le b - 1$ gives $b - 1$ choices for the leftmost digit and $b$ choices for each remaining slot.',
    pitfall:
      'Forgetting $a_{k-1} \\neq 0$ overcounts $k$-digit numbers by letting strings with leading zeros sneak in, such as counting $0123$ as a $4$-digit decimal integer.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
    ],
  },
  {
    id: 'thm-3.3',
    chapter: 3,
    badge: 'Thm 3.3',
    title: 'Digit-Count Formula and Asymptotic Scaling',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton / ISI UGA Benchmark',
    priority: 'essential',
    page: 100,
    statement:
      'For any integer base $b > 1$ and positive integer $N$, let $D_b(N)$ be the number of digits in the base-$b$ expansion of $N$. Then: (a) $D_b(N) = \\lfloor \\log_b N \\rfloor + 1$; (b) for any fixed integer $a \\ge 2$, $\\lim_{n \\to \\infty} \\frac{D_b(a^n)}{n} = \\log_b a$.',
    keyIdea:
      'Count how many powers of the base fit below $N$, then add one for the units place. For $a^n$, the floor error is under one, so dividing by $n$ washes it away.',
    steps: [
      {
        label: '1. Translating the power-of-b bracket via logarithms',
        math: [
          'D := D_b(N) \\iff b^{D-1} \\le N < b^D \\iff D - 1 \\le \\log_b N < D',
          'D - 1 = \\lfloor \\log_b N \\rfloor \\implies D_b(N) = \\lfloor \\log_b N \\rfloor + 1',
        ],
        note: 'Because $\\log_b$ is strictly increasing for $b > 1$, the bound $b^{D-1} \\le N < b^D$ from Theorem 3.1 is equivalent to $D - 1 \\le \\log_b N < D$. That is the exact definition of $D - 1 = \\lfloor \\log_b N \\rfloor$.',
        isKeyManipulation: true,
        tag: 'dc-floor',
        chips: [{ text: '$D_b(N) = \\lfloor \\log_b N \\rfloor + 1$', tone: 'gold', tag: 'dc-floor' }],
      },
      {
        label: '2. Bounding the digit count of aⁿ within width 1',
        math: [
          'D_b(a^n) = \\lfloor n \\log_b a \\rfloor + 1',
          'n \\log_b a - 1 < \\lfloor n \\log_b a \\rfloor \\le n \\log_b a \\implies n \\log_b a < D_b(a^n) \\le n \\log_b a + 1',
        ],
        note: 'For any real number $x$, we have $x - 1 < \\lfloor x \\rfloor \\le x$. Applying this to $x = n \\log_b a$ and adding $1$ traps $D_b(a^n)$ inside the interval $(n \\log_b a,\\, n \\log_b a + 1]$.',
        tag: 'dc-sand',
        chips: [{ text: '$n\\log_b a < D_b(a^n) \\le n\\log_b a + 1$', tone: 'blue', tag: 'dc-sand' }],
      },
      {
        label: '3. Dividing by n and applying the Squeeze Theorem',
        math: [
          '\\log_b a < \\frac{D_b(a^n)}{n} \\le \\log_b a + \\frac{1}{n} \\implies \\lim_{n \\to \\infty} \\frac{D_b(a^n)}{n} = \\log_b a',
        ],
        note: 'Divide the double inequality by $n > 0$. As $n \\to \\infty$, the gap $1/n$ shrinks to $0$, so the Squeeze Theorem forces $D_b(a^n)/n \\to \\log_b a$.',
        isKeyManipulation: true,
        tag: 'dc-lim',
        chips: [{ text: '$D_b(a^n)/n \\to \\log_b a$', tone: 'green', tag: 'dc-lim' }],
      },
    ],
    takeaway:
      'In limits, replace $D_b(a^n)/n$ by $\\log_b a$ (ISI UGA 2018 Q18). For exact digit-count parity, work directly with $\\lfloor n \\log_b a \\rfloor$ (ISI UGB 2023 Q1).',
    pitfall:
      'Writing $\\lceil \\log_b N \\rceil$ instead of $\\lfloor \\log_b N \\rfloor + 1$ fails on powers of $b$: $100 = 10^2$ has $3$ digits, yet $\\lceil \\log_{10} 100 \\rceil = 2$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
    ],
  },
  {
    id: 'def-3.4',
    chapter: 3,
    badge: 'Def 3.4',
    title: 'Base-b Radix Expansion',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Real Analysis & Base Systems',
    page: 101,
    statement:
      'Let $b > 1$ be an integer and $x > 0$ be a real number. A **base-$b$ radix expansion** of $x$ is a series $x = \\sum_{i=-\\infty}^{k} a_i b^i = (a_k a_{k-1} \\dots a_0 . a_{-1} a_{-2} a_{-3} \\dots)_b$, where $\\sum_{i=0}^k a_i b^i$ is a nonnegative base-$b$ integer (allowing $0 = (0)_b$, as when $0 < x < 1$ or in $1 = (0.\\overline{b - 1})_b$) and $a_{-j} \\in \\{0, 1, \\dots, b - 1\\}$ for all $j \\ge 1$. The expansion is **terminating** if $a_{-j} = 0$ for all large enough $j$, and **eventually periodic** (with preperiod $t \\ge 0$ and period $L \\ge 1$) if $a_{-(j+L)} = a_{-j}$ for all $j > t$.',
    keyIdea:
      'Attach a tail of fractions $a_{-j}/b^j$ after the radix point to write any real $x > 0$. Tails either end in all zeros (terminating) or repeat after a finite lead-in.',
    steps: [
      {
        label: '1. Integer part and fractional tail series',
        math: [
          'x = \\underbrace{\\sum_{i=0}^{k} a_i b^i}_{\\text{integer part}} + \\underbrace{\\sum_{j=1}^{\\infty} a_{-j} b^{-j}}_{\\text{fractional tail } \\in [0, 1]}',
        ],
        note: 'Because every fractional digit satisfies $0 \\le a_{-j} \\le b - 1$, the tail is bounded term-by-term by the geometric series $\\sum_{j=1}^{\\infty} (b - 1) b^{-j} = 1$, so it always converges to a value in $[0, 1]$.',
        tag: 'rad-ser',
        chips: [{ text: '$\\sum_{j=1}^{\\infty} (b-1)b^{-j} = 1$', tone: 'blue', tag: 'rad-ser' }],
      },
      {
        label: '2. Terminating and eventually periodic tails',
        math: [
          '\\text{Terminating: } \\exists\\, t \\ge 0,\\; a_{-j} = 0 \\; (\\forall j > t)',
          '\\text{Eventually periodic: } \\exists\\, t \\ge 0,\\; L \\ge 1,\\; a_{-(j+L)} = a_{-j} \\; (\\forall j > t)',
        ],
        note: 'A terminating tail is a special case of an eventually periodic tail with period $L = 1$ (repeating $0$). Setting $t = 0$ means the repetition starts right after the radix point with no preperiod.',
        isKeyManipulation: true,
        tag: 'rad-per',
        chips: [{ text: 'preperiod $t$, period $L$', tone: 'gold', tag: 'rad-per' }],
      },
      {
        label: '3. Overbar notation for repeating blocks',
        math: [
          '\\frac{7}{60} = 0.11\\overline{6} \\quad (t = 2,\\; L = 1), \\qquad \\frac{1}{7} = (0.\\overline{001})_2 \\quad (t = 0,\\; L = 3)',
        ],
        note: 'An overbar marks the shortest repeating block of length $L$, placed just after the $t$ preperiod digits. For example, $1/7 = (0.\\overline{001})_2$ is purely periodic in base $2$ with $t = 0$ and $L = 3$.',
        tag: 'rad-bar',
        chips: [{ text: '$1/7 = (0.\\overline{001})_2$', tone: 'green', tag: 'rad-bar' }],
      },
    ],
    takeaway:
      'Whether a rational expansion stops or repeats depends on both the reduced denominator $q$ and the base $b$, as Theorem 3.5 makes exact.',
    pitfall:
      'Termination is not a property of $p/q$ alone: $1/3$ repeats as $0.\\overline{3}$ in base $10$, yet terminates as $(0.1)_3$ in base $3$ and $(0.2)_6$ in base $6$.',
  },
  {
    id: 'thm-3.5',
    chapter: 3,
    badge: 'Thm 3.5',
    title: 'Existence, Quasi-Uniqueness & Rational Periodicity',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §4.3 & Formal Analysis',
    priority: 'both',
    page: 101,
    statement:
      'Let $b > 1$ be an integer and $x > 0$ be a real number. (a) **Existence**: Every $x > 0$ has a base-$b$ radix expansion with integer part $\\lfloor x \\rfloor$ and fractional digits generated from $r_0 = \\{x\\}$ by $a_{-j} = \\lfloor b r_{j-1} \\rfloor$ and $r_j = \\{b r_{j-1}\\} = b r_{j-1} - a_{-j} \\in [0, 1)$ for $j \\ge 1$. (b) **Uniqueness vs. $b$-adic Ambiguity**: The expansion of $x$ is unique unless $x = m / b^t$ for some $t \\in \\mathbb{Z}_{\\ge 0}$ and $m \\in \\mathbb{Z}_{>0}$, in which case $x$ has exactly two expansions: one ending at a last nonzero digit $a_s > 0$ followed by $0, 0, \\dots$, and another replacing $a_s$ by $a_s - 1$ (dropping a leading zero if $s = k > 0$ and $a_s = 1$) followed by an infinite tail of $(b - 1)$\'s. (c) **Rationality and Exact Period Lengths**: $x > 0$ has an eventually periodic base-$b$ expansion iff $x \\in \\mathbb{Q}$. If $\\{x\\} = 0$ ($x \\in \\mathbb{Z}_{>0}$), the fractional part terminates immediately with $q = 1$; otherwise write $\\{x\\} = p/q$ in lowest terms ($\\gcd(p, q) = 1$, $0 < p < q$) and factor $q = q_0 q_1$ where every prime dividing $q_0$ divides $b$ and $\\gcd(q_1, b) = 1$: the greedy expansion from (a) terminates iff $q_1 = 1$; if $q_1 > 1$, the minimal preperiod is the least $t \\ge 0$ with $q_0 \\mid b^t$, and the minimal period length is $L = \\operatorname{ord}_{q_1}(b)$, the least positive integer $L$ such that $q_1 \\mid (b^L - 1)$.',
    keyIdea:
      'Multiply the fractional remainder by $b$ at each step to pull off the next digit. Only fractions $m/b^t$ have two expansions, since endless $(b - 1)$\'s sum to one.',
    whyItWorks:
      'Base-$b$ long division of $p/q$ depends solely on the numerators $p_j \\equiv b^j p \\pmod q$ in $\\{0, \\dots, q - 1\\}$. With finitely many states, Pigeonhole forces a cycle: prime factors of $q$ shared with $b$ cancel out in $t$ steps, and the coprime part $q_1$ loops with period $\\operatorname{ord}_{q_1}(b)$.',
    steps: [
      {
        label: '1. Greedy digit extraction and convergence',
        math: [
          'r_0 = \\frac{a_{-1} + r_1}{b} = \\frac{a_{-1}}{b} + \\frac{a_{-2}}{b^2} + \\dots + \\frac{a_{-j}}{b^j} + \\frac{r_j}{b^j}',
          '0 \\le r_0 - \\left(\\frac{a_{-1}}{b} + \\dots + \\frac{a_{-j}}{b^j}\\right) = r_j b^{-j} < b^{-j} \\to 0 \\quad (j \\to \\infty)',
        ],
        note: 'Since $0 \\le r_{j-1} < 1$, each extracted digit lies in $\\{0, \\dots, b - 1\\}$. This greedy rule can never produce an infinite tail of $(b - 1)$\'s, because that would make $r_t = \\sum_{j=1}^{\\infty} (b - 1)b^{-j} = 1$, contradicting $r_t < 1$.',
        tag: 'rad-exist',
        chips: [{ text: '$r_j b^{-j} < b^{-j} \\to 0$', tone: 'blue', tag: 'rad-exist' }],
      },
      {
        label: '2. Tail saturation forces dual b-adic expansions',
        math: [
          '1 \\le a_s - c_s = \\sum_{j=1}^{\\infty} (c_{s-j} - a_{s-j}) b^{-j} \\le \\sum_{j=1}^{\\infty} (b - 1) b^{-j} = 1',
        ],
        note: 'Pad the shorter integer part with leading zeros and pick the largest differing index $s$ with $a_s > c_s$. Every term in the sum must hit its maximum, forcing $a_s - c_s = 1$, $c_{s-j} = b - 1$, and $a_{s-j} = 0$ for all $j \\ge 1$.\n\nThus $x = m / b^{\\max(0, -s)}$ is $b$-adic. Any pair of distinct expansions must match a terminating form with a $(b - 1)$-tail, so there are at most two, and $\\sum_{j=1}^\\infty (b - 1)b^{-j} = 1$ gives both.',
        isKeyManipulation: true,
        tag: 'rad-dual',
        chips: [{ text: '$a_s - c_s = 1$, tail of $(b-1)$\'s', tone: 'gold', tag: 'rad-dual' }],
      },
      {
        label: '3. Eventual periodicity implies rationality',
        math: [
          'x = I + \\frac{m_1}{b^t} + \\frac{m_2}{b^t (b^L - 1)} \\in \\mathbb{Q}, \\qquad I = \\sum_{i=0}^{k} a_i b^i,\\quad m_1 = \\sum_{j=1}^{t} a_{-j} b^{t-j}, \\quad m_2 = \\sum_{j=1}^{L} a_{-(t+j)} b^{L-j}',
        ],
        note: 'Summing the repeating tail as a geometric series expresses $x$ as a ratio of integers. This works even when $x \\in \\mathbb{Z}_{>0}$ is written with a tail of $(b - 1)$\'s, where $I = x - 1$ and the tail sums to $1$.',
        tag: 'rad-geom',
        chips: [{ text: '$x = I + \\frac{m_1}{b^t} + \\frac{m_2}{b^t(b^L - 1)}$', tone: 'green', tag: 'rad-geom' }],
      },
      {
        label: '4. Splitting q = q₀q₁ and multiplicative order modulo q₁',
        math: [
          'q = q_0 q_1 \\quad (\\gcd(q_1, b) = 1,\\text{ every prime dividing } q_0 \\text{ divides } b), \\qquad p_j := q r_j \\in \\{0, \\dots, q - 1\\},\\; p_j \\equiv b^j p \\pmod{q}',
          'q_1 \\mid (b^{j_2} - b^{j_1}) = b^{j_1}(b^{j_2 - j_1} - 1) \\xrightarrow{\\text{Thm 1.8(d)}} q_1 \\mid (b^{j_2 - j_1} - 1) \\implies L = \\operatorname{ord}_{q_1}(b) \\text{ exists}',
        ],
        note: 'If $\\{x\\} = 0$, every $r_j = 0$ and the tail ends at once. Otherwise write $\\{x\\} = p/q$ in lowest terms ($0 < p < q$); by induction $p_j = q r_j$ is the remainder of $b^j p$ mod $q$, so $r_j = 0 \\iff q_0 q_1 \\mid b^j$.\n\nSince $\\gcd(q_1, b^j) = 1$, $r_j = 0$ occurs iff $q_1 = 1$ (least $t$ with $q_0 \\mid b^t$). If $q_1 > 1$, Pigeonhole on $1, b, \\dots, b^{q_1}$ mod $q_1$ and Theorem 1.8(d) give $q_1 \\mid (b^{j_2 - j_1} - 1)$, so $L = \\operatorname{ord}_{q_1}(b)$ exists.',
        isKeyManipulation: true,
        tag: 'rad-ord',
        chips: [{ text: '$L = \\operatorname{ord}_{q_1}(b)$', tone: 'violet', tag: 'rad-ord' }],
      },
      {
        label: '5. Proving minimality of the preperiod t and period L',
        math: [
          'a_{-(j+L_0)} = a_{-j} \\;(\\forall j > t_0) \\iff r_{j+L_0} = (0.a_{-(j+L_0+1)} a_{-(j+L_0+2)}\\dots)_b = r_j \\;(\\forall j \\ge t_0)',
          'r_{j+L_0} = r_j \\iff q_0 q_1 \\mid b^j (b^{L_0} - 1) p \\iff \\bigl(q_0 \\mid b^j \\;\\text{ and }\\; q_1 \\mid (b^{L_0} - 1)\\bigr) \\iff \\bigl(j \\ge t \\;\\text{ and }\\; L \\mid L_0\\bigr)',
        ],
        note: 'For $q_1 > 1$, matching remainders $r_{j+L_0} = r_j$ make the greedy digits repeat, and periodic digits force equal tails $r_{j+L_0} = r_j$ for all $j \\ge t_0$. This holds iff $q_0 q_1 \\mid b^j(b^{L_0} - 1)p$.\n\nEvery prime in $q_0$ divides $b$, so $\\gcd(q_0, b^{L_0} - 1) = 1$ alongside $\\gcd(p, q_0 q_1) = \\gcd(q_0, q_1) = \\gcd(q_1, b^j) = 1$. By Theorem 1.8(c)–(d), this splits into $q_0 \\mid b^j$ ($j \\ge t$) and $q_1 \\mid (b^{L_0} - 1)$.\n\nIf $q_1 \\mid (b^{L_0} - 1)$, then $q_1 \\mid \\gcd(b^{L_0} - 1, b^L - 1) = b^{\\gcd(L_0, L)} - 1$ by Lemma 1.17, forcing $L \\mid L_0$ by minimality of $L$ (and conversely $L \\mid L_0$ gives $(b^L - 1) \\mid (b^{L_0} - 1)$). Thus $t$ and $L$ are minimal.',
        tag: 'rad-min',
        chips: [{ text: '$q_0 \\mid b^t,\\; q_1 \\mid (b^L - 1)$', tone: 'gold', tag: 'rad-min' }],
      },
    ],
    takeaway:
      'Split reduced $q = q_0 q_1$ into $b$-smooth and coprime parts: it ends iff $q_1 = 1$; else $q_0 \\mid b^t$ gives preperiod $t$ and $\\operatorname{ord}_{q_1}(b)$ gives $L$.',
    pitfall:
      'Every $b$-adic fraction $m/b^t$ has two expansions: one ending in $0$\'s and one ending in $(b - 1)$\'s (like $0.5 = 0.4\\overline{9}$). Check both when digits matter.',
    relations: [
      { kind: 'requires', target: '3/def-3.4' },
      { kind: 'motivates', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'we-3.6',
    chapter: 3,
    badge: 'WE 3.6',
    title: 'Binary Exponentiation and Rational Period Check',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton Example 4.5',
    priority: 'essential',
    page: 102,
    statement:
      '(a) Find the remainder when $5^{110}$ is divided by $131$ using binary exponentiation. (b) Find the minimal preperiod and period length of $\\frac{7}{60}$ in base $10$ and of $\\frac{1}{7}$ in base $2$.',
    hint:
      'For (a), write $110$ in base $2$ and compute $5^{2^k} \\bmod 131$ by repeated squaring, switching to negative residues when convenient. For (b), factor each denominator into $q_0 q_1$ and apply Theorem 3.5.',
    keyIdea:
      'Expand $110$ in binary to build $5^{110} \\bmod 131$ from six powers of two, using small negative residues. For (b), split each denominator into $q_0 q_1$ via Theorem 3.5(c).',
    steps: [
      {
        label: '1. Binary expansion of 110 and repeated squaring mod 131',
        whyMove: 'Write $110$ in base $2$ so six squarings mod $131$ give every needed power of $5$.',
        lines: [
          {
            math: '110 = 64 + 32 + 8 + 4 + 2 = (1101110)_2',
            reason: 'The $1$-bits mark which powers $5^{2^i}$ we will multiply together.',
          },
          {
            math: '5^2 \\equiv 25, \\quad 5^4 \\equiv 625 \\equiv 101 \\equiv -30, \\quad 5^8 \\equiv (-30)^2 = 900 \\equiv 114 \\equiv -17 \\pmod{131}',
            reason: 'Swapping $101$ for $-30$ and $114$ for $-17$ keeps the next squares small.',
          },
          {
            math: '5^{16} \\equiv (-17)^2 = 289 \\equiv 27, \\quad 5^{32} \\equiv 27^2 = 729 \\equiv 74, \\quad 5^{64} \\equiv 74^2 = 5476 \\equiv 105 \\pmod{131}',
            reason: 'Dividing each square by $131$ gives $289 = 2(131) + 27$, $729 = 5(131) + 74$, and $5476 = 41(131) + 105$.',
            highlight: true,
          },
        ],
        math: [
          '110 = 64 + 32 + 8 + 4 + 2 = (1101110)_2',
          '5^2 \\equiv 25, \\quad 5^4 \\equiv 625 \\equiv 101 \\equiv -30, \\quad 5^8 \\equiv (-30)^2 = 900 \\equiv 114 \\equiv -17 \\pmod{131}',
          '5^{16} \\equiv (-17)^2 = 289 \\equiv 27, \\quad 5^{32} \\equiv 27^2 = 729 \\equiv 74, \\quad 5^{64} \\equiv 74^2 = 5476 \\equiv 105 \\pmod{131}',
        ],
        note: 'Using signed residues whenever a remainder exceeds $131/2$ replaces big squares like $101^2$ and $114^2$ with $30^2 = 900$ and $17^2 = 289$, making hand checks easy.',
        isKeyManipulation: true,
        tag: 'binexp-sq',
        chips: [{ text: '$110 = (1101110)_2$', tone: 'gold', tag: 'binexp-sq' }],
      },
      {
        label: '2. Combining the powers for the 1-bits of 110',
        whyMove: 'Multiply the five powers matching the $1$-bits of $110$, reducing mod $131$ at every step.',
        lines: [
          {
            math: '5^{110} = 5^{64} \\cdot 5^{32} \\cdot 5^8 \\cdot 5^4 \\cdot 5^2 \\equiv 105 \\cdot 74 \\cdot 114 \\cdot 101 \\cdot 25 \\pmod{131}',
            reason: 'From $110 = 64 + 32 + 8 + 4 + 2$, we keep five powers and skip $5^{16}$ and $5^1$.',
          },
          {
            math: '105 \\cdot 74 = 7770 \\equiv 41, \\qquad 41 \\cdot 114 = 4674 \\equiv 89 \\equiv -42 \\pmod{131}',
            reason: 'Here $7770 = 59(131) + 41$ and $4674 = 35(131) + 89$, and $89 \\equiv -42 \\pmod{131}$.',
          },
          {
            math: '(-42)(-30) = 1260 \\equiv 81, \\qquad 81 \\cdot 25 = 2025 \\equiv 60 \\pmod{131}',
            reason: 'Using $101 \\equiv -30$, we get $1260 = 9(131) + 81$ and $2025 = 15(131) + 60$, so the remainder is $60$.',
            highlight: true,
          },
        ],
        math: [
          '5^{110} = 5^{64} \\cdot 5^{32} \\cdot 5^8 \\cdot 5^4 \\cdot 5^2 \\equiv 105 \\cdot 74 \\cdot 114 \\cdot 101 \\cdot 25 \\pmod{131}',
          '105 \\cdot 74 = 7770 \\equiv 41, \\quad 41 \\cdot 114 = 4674 \\equiv 89 \\equiv -42 \\pmod{131}',
          '(-42)(-30) = 1260 \\equiv 81, \\quad 81 \\cdot 25 = 2025 \\equiv 60 \\pmod{131}',
        ],
        note: 'Pairing up the five chosen factors and reducing after each product finishes $5^{110} \\equiv 60 \\pmod{131}$ in just six squarings and four multiplications.',
        tag: 'binexp-mul',
        chips: [{ text: '$5^{110} \\equiv 60 \\pmod{131}$', tone: 'green', tag: 'binexp-mul' }],
      },
      {
        label: '3. Preperiod and period of 7/60 in base 10 and 1/7 in base 2',
        whyMove: 'Check lowest terms first, then split each denominator $q = q_0 q_1$ to apply Theorem 3.5(c).',
        lines: [
          {
            math: '\\frac{7}{60} \\text{ (base 10): } \\gcd(7, 60) = 1,\\; 60 = (2^2 \\cdot 5) \\cdot 3 \\implies q_0 = 20,\\; q_1 = 3',
            reason: 'Primes $2$ and $5$ divide base $10$, while $3$ is coprime to $10$.',
          },
          {
            math: '20 \\nmid 10^1,\\; 20 \\mid 10^2 \\implies t = 2; \\qquad 10^1 \\equiv 1 \\pmod{3} \\implies L = \\operatorname{ord}_3(10) = 1',
            reason: 'Because $20$ divides $10^2$ but not $10^1$, we get $t = 2$, and $10 \\equiv 1 \\pmod 3$ gives $L = 1$ ($0.11\\overline{6}$).',
            highlight: true,
          },
          {
            math: '\\frac{1}{7} \\text{ (base 2): } q_0 = 1,\\; q_1 = 7 \\implies t = 0; \\qquad 2^1 = 2,\\; 2^2 = 4,\\; 2^3 \\equiv 1 \\pmod{7} \\implies L = 3',
            reason: 'With $q_0 = 1$ there is no preperiod, and $2^3 \\equiv 1 \\pmod 7$ gives $L = 3$ ($(0.\\overline{001})_2$).',
            highlight: true,
          },
        ],
        math: [
          '\\frac{7}{60} \\text{ (base 10): } 60 = (2^2 \\cdot 5) \\cdot 3 \\implies q_0 = 20,\\; q_1 = 3 \\implies t = 2,\\; L = \\operatorname{ord}_3(10) = 1',
          '\\frac{1}{7} \\text{ (base 2): } q_0 = 1,\\; q_1 = 7 \\implies t = 0,\\; 2^1=2,\\; 2^2=4,\\; 2^3 \\equiv 1 \\pmod 7 \\implies L = 3',
        ],
        note: 'Both fractions are already reduced. Reading off the least power of the base divisible by $q_0$ and the multiplicative order modulo $q_1$ matches $7/60 = 0.11\\overline{6}$ and $1/7 = (0.\\overline{001})_2$ directly.',
        isKeyManipulation: true,
        tag: 'binexp-per',
        chips: [
          { text: '$7/60 = 0.11\\overline{6}$', tone: 'blue', tag: 'binexp-per' },
          { text: '$1/7 = (0.\\overline{001})_2$', tone: 'violet', tag: 'binexp-per' },
        ],
      },
    ],
    takeaway:
      'Binary exponentiation finds $a^E \\bmod m$ in $O(\\log_2 E)$ products, and factoring $q = q_0 q_1$ reads off preperiod and period without long division.',
    pitfall:
      'Always reduce $p/q$ first before factoring $q = q_0 q_1$: unreduced $3/60$ looks like $q_1 = 3$ (repeating), yet $3/60 = 1/20$ terminates with $q_1 = 1$.',
    relations: [
      { kind: 'requires', target: '3/def-3.4' },
      { kind: 'requires', target: '3/thm-3.5' },
      { kind: 'appliesTo', target: '3/l2.14' },
      { kind: 'motivates', target: '4/def-4.4' },
    ],
  },
  {
    id: 'thm-3.7',
    chapter: 3,
    badge: 'Thm 3.7',
    title: 'Polynomial Evaluation and Universal Base-b Divisibility Rules',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §4.3',
    page: 103,
    statement:
      '(a) **Polynomial Reduction Law**: For any integer polynomial $P(x) = \\sum_{i=0}^k a_i x^i \\in \\mathbb{Z}[x]$ and modulus $d \\ge 1$, if $d \\mid (u - v)$ (that is, $u \\equiv v \\pmod{d}$), then $d \\mid (P(u) - P(v))$. Now let $b \\ge 2$ be an integer base, $N = (a_k a_{k-1} \\dots a_0)_b$ be a positive integer, and $d \\ge 1$ be an integer: (b) **Divisors of $b - 1$**: If $d \\mid (b - 1)$, then $N \\equiv \\sum_{i=0}^k a_i \\pmod{d}$. (c) **Divisors of $b + 1$**: If $d \\mid (b + 1)$, then $N \\equiv \\sum_{i=0}^k (-1)^i a_i \\pmod{d}$. (d) **Divisors of $b^r$**: If $d \\mid b^r$ for some $r \\ge 1$, then $N \\equiv \\sum_{i=0}^{\\min(k, r-1)} a_i b^i \\pmod{d}$; so $d \\mid N$ iff $d$ divides the integer formed by the last $r$ base-$b$ digits of $N$.',
    keyIdea:
      'Write $N = P(b)$ and use $(u - v) \\mid (P(u) - P(v))$. Plugging in $v = \\pm 1$ or dropping higher powers gives all three families of divisibility rules.',
    steps: [
      {
        label: '1. Polynomial congruence from u ≡ v (mod d)',
        math: [
          '(u - v) \\mid (u^i - v^i) \\quad (\\forall i \\ge 0) \\implies d \\mid \\sum_{i=0}^{k} a_i (u^i - v^i) = P(u) - P(v)',
        ],
        note: 'By Theorem 2.15(2), $u - v$ divides $u^i - v^i$ for every $i \\ge 1$ (and $u^0 - v^0 = 0$). Since $d \\mid (u - v)$, taking the integer linear combination with weights $a_i$ (Theorem 1.5(g)) gives $d \\mid (P(u) - P(v))$.',
        isKeyManipulation: true,
        tag: 'poly-law',
        chips: [{ text: '$d \\mid (u - v) \\Rightarrow d \\mid (P(u) - P(v))$', tone: 'gold', tag: 'poly-law' }],
      },
      {
        label: '2. Evaluating at v = 1 and v = −1',
        math: [
          'd \\mid (b - 1) \\implies N = P(b) \\equiv P(1) = \\sum_{i=0}^{k} a_i \\pmod{d}',
          'd \\mid (b + 1) \\implies N = P(b) \\equiv P(-1) = \\sum_{i=0}^{k} (-1)^i a_i \\pmod{d}',
        ],
        note: 'Set $u = b$ in part (a). If $d \\mid (b - 1)$, taking $v = 1$ replaces every $b^i$ by $1$ to give the digit sum; if $d \\mid (b + 1)$, taking $v = -1$ gives the alternating sum.',
        tag: 'poly-pm1',
        chips: [{ text: '$P(b) \\equiv P(\\pm 1) \\pmod{b \\mp 1}$', tone: 'blue', tag: 'poly-pm1' }],
      },
      {
        label: '3. Truncating higher powers for divisors of bʳ',
        math: [
          'i \\ge r \\implies d \\mid b^r \\mid a_i b^i \\implies N \\equiv \\sum_{i=0}^{\\min(k, r-1)} a_i b^i \\pmod{d}',
        ],
        note: 'When $d \\mid b^r$, every term $a_i b^i$ with $i \\ge r$ is a multiple of $d$ and drops out modulo $d$. Only the lowest $r$ digits remain.',
        tag: 'poly-tail',
        chips: [{ text: '$d \\mid b^r \\Rightarrow \\text{last } r \\text{ digits}$', tone: 'green', tag: 'poly-tail' }],
      },
    ],
    takeaway:
      'One polynomial rule handles every base-$b$ test: divisors of $b - 1$ sum digits, divisors of $b + 1$ alternate digits, and divisors of $b^r$ check the last $r$ digits.',
    pitfall:
      'Plain digit sums test $b - 1$, not $b$: in base $8$, summing digits checks $7$. For $b + 1$, start with $+a_0$ on the right so the remainder is not negated.',
    relations: [
      { kind: 'requires', target: '2/thm-2.15' },
    ],
  },
  {
    id: 'thm-3.8',
    chapter: 3,
    badge: 'Thm 3.8',
    title: 'Decimal Block Divisibility Criteria (2ᵏ, 5ᵏ, 9, 11, 27, 37, 7, 13, 101)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'mod13-cycle',
    source: 'Burton §4.3',
    priority: 'essential',
    page: 104,
    bookFigure: 'Fig 3.1 · Period-6 Cycle of 10ᵏ (mod 13) & 3-Digit Alternating Block Rule',
    statement:
      'Let $N = \\overline{a_h a_{h-1} \\dots a_0}$ be a positive decimal integer, with digit sum $S(N) = \\sum_{i=0}^h a_i$ and alternating digit sum $S_{\\text{alt}}(N) = \\sum_{i=0}^h (-1)^i a_i$. Let $B_0 = \\overline{a_2 a_1 a_0}, B_1 = \\overline{a_5 a_4 a_3}, \\dots$ be its $3$-digit blocks from right to left (padding leading zeros on the leftmost block), and let $C_0 = \\overline{a_1 a_0}, C_1 = \\overline{a_3 a_2}, \\dots$ be its $2$-digit blocks from right to left. Then: (a) $N \\equiv S(N) \\pmod 9$ and $N \\equiv S(N) \\pmod 3$; (b) $N \\equiv S_{\\text{alt}}(N) \\pmod{11}$; (c) **Rule of $1001 = 7 \\cdot 11 \\cdot 13$**: $N \\equiv B_0 - B_1 + B_2 - B_3 + \\dots \\pmod{1001}$; (d) **Rule of $999 = 27 \\cdot 37$**: $N \\equiv B_0 + B_1 + B_2 + \\dots \\pmod{999}$; (e) **Rules of $101$ and $99$**: $N \\equiv C_0 - C_1 + C_2 - \\dots \\pmod{101}$ and $N \\equiv C_0 + C_1 + C_2 + \\dots \\pmod{99}$; (f) **Powers of $2$ and $5$**: For $m \\in \\{2^k, 5^k\\}$, $m \\mid N$ iff $m$ divides the integer formed by the last $k$ digits of $N$.',
    keyIdea:
      'Group decimal digits into $r$-digit blocks to switch to base $10^r$. Applying Theorem 3.7 for $b = 10, 100, 1000$ covers all the classic decimal divisibility rules.',
    whyItWorks:
      'Pick a block size so the new base leaves remainder $0$, $1$, or $-1$ modulo your divisor. Because $10^3 = 1000 \\equiv -1 \\pmod{1001}$ and $1001 = 7 \\cdot 11 \\cdot 13$, alternating $3$-digit chunks tests all three primes at once.',
    steps: [
      {
        label: '1. Base-10 criteria for 9, 3, 11, and powers of 2 and 5',
        whyMove: 'Apply Theorem 3.7 in base $10$ using $10 - 1 = 9$, $10 + 1 = 11$, and $10^k = 2^k 5^k$.',
        lines: [
          {
            math: '10 \\equiv 1 \\pmod{9} \\;\\text{ and }\\; \\pmod{3} \\implies N \\equiv S(N) \\pmod{9} \\;\\text{ and }\\; \\pmod{3}',
            reason: 'By Theorem 3.7(b), every power $10^i$ reduces to $1$ modulo $9$ and modulo $3$.',
          },
          {
            math: '10 \\equiv -1 \\pmod{11} \\implies N \\equiv S_{\\text{alt}}(N) \\pmod{11}',
            reason: 'By Theorem 3.7(c), $10^i$ alternates $+1, -1, \\dots$ modulo $11$, starting with $+a_0$.',
          },
          {
            math: 'm \\in \\{2^k, 5^k\\} \\implies m \\mid 10^k \\xrightarrow{\\text{Thm 3.7(d)}} \\bigl(m \\mid N \\iff m \\mid \\overline{a_{k-1}\\dots a_0}\\bigr)',
            reason: 'Every term $a_i 10^i$ with $i \\ge k$ is already divisible by both $2^k$ and $5^k$.',
            highlight: true,
          },
        ],
        math: [
          'N \\equiv S(N) \\pmod{9} \\text{ and } \\pmod{3}, \\qquad N \\equiv S_{\\text{alt}}(N) \\pmod{11}',
          '2^k \\mid 10^k,\\; 5^k \\mid 10^k \\implies m \\mid N \\iff m \\mid \\overline{a_{k-1}\\dots a_0} \\quad (m \\in \\{2^k, 5^k\\})',
        ],
        note: 'In base $10$, single-digit sums handle $3$ and $9$, alternating sums handle $11$, and the last $k$ digits determine divisibility by $2^k$ and $5^k$ since higher places carry $10^k$.',
        tag: 'wheel',
        chips: [
          { text: '$10 \\equiv 1 \\pmod 9,\\; 10 \\equiv -1 \\pmod{11}$', tone: 'blue', tag: 'wheel' },
          { text: '$10^k \\bmod 13$ period $6$', tone: 'violet', tag: 'orbit' },
        ],
      },
      {
        label: '2. Base-1000 criteria via 1001 = 7·11·13 and 999 = 27·37',
        whyMove: 'Group digits in threes to work in base $1000$, where $1001 = 7 \\cdot 11 \\cdot 13$ and $999 = 27 \\cdot 37$.',
        lines: [
          {
            math: '1000 \\equiv -1 \\pmod{1001 = 7\\cdot 11\\cdot 13} \\implies N = \\sum_{i \\ge 0} B_i (1000)^i \\equiv B_0 - B_1 + B_2 - \\dots \\pmod{1001}',
            reason: 'Theorem 3.7(c) in base $1000$ matches $10^3 \\equiv -1$ on the $13$-clock and tests $7$, $11$, and $13$ together.',
            highlight: true,
          },
          {
            math: '1000 \\equiv 1 \\pmod{999 = 27\\cdot 37} \\implies N = \\sum_{i \\ge 0} B_i (1000)^i \\equiv B_0 + B_1 + B_2 + \\dots \\pmod{999}',
            reason: 'Theorem 3.7(b) in base $1000$ leaves the plain sum of $3$-digit blocks modulo $999$, $27$, and $37$.',
          },
        ],
        math: [
          'N = \\sum_{i \\ge 0} B_i (1000)^i \\equiv B_0 - B_1 + B_2 - \\dots \\pmod{1001 = 7 \\cdot 11 \\cdot 13}',
          'N = \\sum_{i \\ge 0} B_i (1000)^i \\equiv B_0 + B_1 + B_2 + \\dots \\pmod{999 = 27 \\cdot 37}',
        ],
        note: 'Reading $N$ in base $1000$ turns $3$-digit chunks into single digits. Alternating signs reduces modulo $1001 = 7 \\cdot 11 \\cdot 13$ (the antipode $10^3 \\equiv -1$ on the $13$-clock), while adding the chunks reduces modulo $999 = 27 \\cdot 37$.',
        isKeyManipulation: true,
        tag: 'anti',
        chips: [
          { text: '$1001 = 7 \\cdot 11 \\cdot 13$', tone: 'gold', tag: 'anti' },
          { text: '$999 = 27 \\cdot 37$', tone: 'violet', tag: 'anti' },
        ],
      },
      {
        label: '3. Base-100 criteria for 101 and 99',
        whyMove: 'Pair up digits from right to left to read $N$ in base $100$, where $100 \\pm 1$ are $101$ and $99$.',
        lines: [
          {
            math: '100 \\equiv -1 \\pmod{101} \\implies N = \\sum_{i \\ge 0} C_i (100)^i \\equiv C_0 - C_1 + C_2 - \\dots \\pmod{101}',
            reason: 'Theorem 3.7(c) in base $100$ alternates signs on the $2$-digit blocks starting with $+C_0$.',
          },
          {
            math: '100 \\equiv 1 \\pmod{99} \\implies N = \\sum_{i \\ge 0} C_i (100)^i \\equiv C_0 + C_1 + C_2 + \\dots \\pmod{99}',
            reason: 'Theorem 3.7(b) in base $100$ sums the $2$-digit blocks directly, testing $9$, $11$, and $99$ at once.',
            highlight: true,
          },
        ],
        math: [
          'N = \\sum_{i \\ge 0} C_i (100)^i \\equiv C_0 - C_1 + C_2 - \\dots \\pmod{101}',
          'N = \\sum_{i \\ge 0} C_i (100)^i \\equiv C_0 + C_1 + C_2 + \\dots \\pmod{99}',
        ],
        note: 'Grouping digits into pairs switches to base $100$. Because $100 \\equiv -1 \\pmod{101}$ and $100 \\equiv 1 \\pmod{99}$, alternating pairs tests $101$ and summing pairs tests $99$.',
        tag: 'orbit',
        chips: [{ text: '$100 \\equiv -1 \\pmod{101}$', tone: 'blue', tag: 'orbit' }],
      },
      {
        label: '4. Worked check on N = 123,456,789 modulo 7, 13, and 37',
        whyMove: 'Test both base-$1000$ rules on $N = 123{,}456{,}789$ to find its remainders mod $7$, $13$, and $37$.',
        lines: [
          {
            math: 'B_0 = 789,\\; B_1 = 456,\\; B_2 = 123 \\implies N \\equiv 789 - 456 + 123 = 456 \\pmod{1001}',
            reason: 'Alternating the three $3$-digit chunks collapses a $9$-digit number to $456$ in one line.',
          },
          {
            math: '456 = 7 \\cdot 65 + 1 = 13 \\cdot 35 + 1 \\implies N \\equiv 1 \\pmod{7} \\;\\text{ and }\\; N \\equiv 1 \\pmod{13}',
            reason: 'Dividing $456$ by $7$ and $13$ leaves remainder $1$ for both (and $456 \\equiv 5 \\pmod{11}$).',
            highlight: true,
          },
          {
            math: 'N \\equiv 789 + 456 + 123 = 1368 = 37 \\cdot 36 + 36 \\equiv -1 \\pmod{37}',
            reason: 'Adding the blocks gives $1368 \\equiv -1 \\pmod{37}$, so $37$ divides $N + 1$ rather than $N$.',
          },
        ],
        math: [
          'B_0 = 789,\\; B_1 = 456,\\; B_2 = 123 \\implies N \\equiv 789 - 456 + 123 = 456 \\pmod{1001}',
          '456 = 7 \\cdot 65 + 1 = 13 \\cdot 35 + 1 \\implies N \\equiv 1 \\pmod{7} \\text{ and } N \\equiv 1 \\pmod{13}',
          'N \\equiv 789 + 456 + 123 = 1368 = 37 \\cdot 36 + 36 \\equiv -1 \\pmod{37}',
        ],
        note: 'Two quick sums handle all three primes without long division: $789 - 456 + 123 = 456$ gives remainder $1$ mod $7$ and mod $13$, while $789 + 456 + 123 = 1368 \\equiv -1 \\pmod{37}$.',
        tag: 'block',
        chips: [{ text: '$B_0 - B_1 + B_2 = 456$', tone: 'green', tag: 'block' }],
      },
    ],
    takeaway:
      'Remember $1001 = 7 \\cdot 11 \\cdot 13$ and $999 = 27 \\cdot 37$: splitting a big number into $3$-digit blocks finds its remainders mod all five primes in one line.',
    pitfall:
      'Start with $+B_0$ on the right in the $11$ and $1001$ rules so the remainder does not flip sign. Also check all $k$ last digits for $2^k$: $8 \\mid 16$, yet $8 \\nmid 116$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.7' },
    ],
  },
  {
    id: 'thm-3.9',
    chapter: 3,
    badge: 'Thm 3.9',
    title: 'Properties and Inequalities of the Base-b Digit Sum',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'digit-sum-carry',
    source: 'Titu 104 / MONT',
    priority: 'essential',
    page: 105,
    statement:
      'Let $b > 1$ be an integer, and for $n \\in \\mathbb{Z}_{\\ge 0}$ let $S_b(n)$ be the sum of its base-$b$ digits. Then for all $m, n \\in \\mathbb{Z}_{\\ge 0}$: (a) $n \\equiv S_b(n) \\pmod{b - 1}$; (b) **Carry Formula and Subadditivity**: $S_b(m + n) = S_b(m) + S_b(n) - (b - 1)\\, c_b(m, n)$, where $c_b(m, n) \\ge 0$ is the number of carries in adding $m$ and $n$ in base $b$ (so $S_b(m + n) \\le S_b(m) + S_b(n)$, with equality iff there are no carries); (c) **Submultiplicativity**: $S_b(mn) \\le \\min(m S_b(n),\\, n S_b(m))$ and $S_b(mn) \\le S_b(m) S_b(n)$; (d) **Prime-Base Valuation Link**: If $b = p$ is prime, then $v_p(n!) = \\frac{n - S_p(n)}{p - 1}$.',
    keyIdea:
      'Each carry trades $b$ units in one slot for one to the left, lowering the digit sum by $b - 1$. That same drop gives submultiplicativity and Legendre\'s $v_p(n!)$ formula.',
    steps: [
      {
        label: '1. Columnwise addition and carry conservation',
        whyMove: 'Write the base-$b$ addition equation for each column and sum across all columns.',
        lines: [
          {
            math: 'm = \\sum_{i \\ge 0} m_i b^i,\\quad n = \\sum_{i \\ge 0} n_i b^i,\\quad m + n = \\sum_{i \\ge 0} d_i b^i',
            reason: 'Pad the base-$b$ expansions of $m$, $n$, and $m + n$ with leading zeros so every column $i \\ge 0$ is defined.',
          },
          {
            math: 'm_i + n_i + \\varepsilon_{i-1} = d_i + b \\varepsilon_i \\quad (\\varepsilon_{-1} = 0,\\; \\varepsilon_i \\in \\{0, 1\\})',
            reason: 'Since $m_i + n_i + \\varepsilon_{i-1} \\le 2(b - 1) + 1 < 2b$, each carry is $0$ or $1$ and eventually becomes $0$.',
          },
          {
            math: '\\sum_{i \\ge 0} (m_i + n_i) + \\sum_{i \\ge 0} \\varepsilon_i = \\sum_{i \\ge 0} d_i + b\\sum_{i \\ge 0} \\varepsilon_i \\implies S_b(m + n) = S_b(m) + S_b(n) - (b - 1)c_b(m, n)',
            reason: 'Summing over $i \\ge 0$ moves $\\sum \\varepsilon_i$ to the right, proving part (b) with $c_b(m, n) = \\sum_{i \\ge 0} \\varepsilon_i$.',
            highlight: true,
          },
        ],
        math: [
          'm = \\sum_{i \\ge 0} m_i b^i,\\; n = \\sum_{i \\ge 0} n_i b^i,\\; m + n = \\sum_{i \\ge 0} d_i b^i',
          'm_i + n_i + \\varepsilon_{i-1} = d_i + b \\varepsilon_i \\; (\\varepsilon_{-1} = 0) \\implies S_b(m + n) = S_b(m) + S_b(n) - (b - 1)\\sum_{i \\ge 0} \\varepsilon_i',
        ],
        note: 'Adding column by column in base $b$ sends at most one carry $\\varepsilon_i \\in \\{0, 1\\}$ to the next slot. Totaling all columns cancels matching carries on both sides except for a net drop of $b - 1$ per carry.',
        isKeyManipulation: true,
        tag: 'ds-carry',
        chips: [{ text: '$S_b(m+n) = S_b(m)+S_b(n)-(b-1)c_b(m,n)$', tone: 'gold', tag: 'ds-carry' }],
      },
      {
        label: '2. Congruence (a), subadditivity, and zero-carry equality',
        whyMove: 'Get part (a) from Theorem 3.7(b), then read off subadditivity directly from Step 1.',
        lines: [
          {
            math: 'n \\equiv S_b(n) \\pmod{b - 1} \\qquad (\\forall\\, n \\in \\mathbb{Z}_{\\ge 0})',
            reason: 'Theorem 3.7(b) for divisor $b - 1$ proves part (a), and $0 \\equiv S_b(0) = 0$ covers $n = 0$.',
          },
          {
            math: 'c_b(m, n) \\ge 0,\\; b - 1 > 0 \\implies S_b(m + n) \\le S_b(m) + S_b(n) \\quad (\\text{eq.} \\iff c_b(m, n) = 0)',
            reason: 'Since $(b - 1) c_b(m, n) \\ge 0$, equality in $S_b(m + n) \\le S_b(m) + S_b(n)$ holds iff every carry is $0$.',
            highlight: true,
          },
        ],
        math: [
          'n \\equiv S_b(n) \\pmod{b - 1}, \\qquad c_b(m, n) \\ge 0 \\implies S_b(m + n) \\le S_b(m) + S_b(n) \\;(\\text{eq.} \\iff \\forall i,\\; \\varepsilon_i = 0)',
        ],
        note: 'Part (a) is the special case $d = b - 1$ of Theorem 3.7(b), with $n = 0$ checked by hand. Because carries can only subtract from the digit sum, $S_b(m + n)$ reaches $S_b(m) + S_b(n)$ precisely when no column overflows.',
        tag: 'ds-subadd',
        chips: [{ text: '$S_b(m+n) \\le S_b(m) + S_b(n)$', tone: 'blue', tag: 'ds-subadd' }],
      },
      {
        label: '3. Submultiplicativity bounds via repeated addition',
        whyMove: 'Combine subadditivity with the fact that trailing zeros do not change $S_b$.',
        lines: [
          {
            math: 'S_b(mn) = S_b(\\underbrace{n + \\dots + n}_{m}) \\le m S_b(n), \\qquad S_b(mn) \\le n S_b(m)',
            reason: 'Adding $n$ to itself $m$ times gives $S_b(mn) \\le m S_b(n)$, and swapping $m$ and $n$ gives the other bound.',
          },
          {
            math: 'n = \\sum_{i \\ge 0} n_i b^i \\implies S_b(mn) = S_b\\!\\left(\\sum_{i \\ge 0} m n_i b^i\\right) \\le \\sum_{i \\ge 0} S_b(m n_i) \\le \\sum_{i \\ge 0} n_i S_b(m) = S_b(m) S_b(n)',
            reason: 'Since $S_b(m n_i b^i) = S_b(m n_i) \\le n_i S_b(m)$, summing over the digits of $n$ gives $S_b(m) S_b(n)$.',
            highlight: true,
          },
        ],
        math: [
          'S_b(mn) = S_b(\\underbrace{n + \\dots + n}_{m}) \\le m S_b(n), \\qquad S_b(mn) \\le n S_b(m)',
          'S_b(mn) = S_b\\!\\left(\\sum_{i \\ge 0} m n_i b^i\\right) \\le \\sum_{i \\ge 0} S_b(m n_i) \\le \\sum_{i \\ge 0} n_i S_b(m) = S_b(m) S_b(n)',
        ],
        note: 'Repeated addition gives the first two bounds in part (c). Expanding $n$ in base $b$ and applying $S_b(m n_i b^i) = S_b(m n_i)$ term by term proves the product bound $S_b(mn) \\le S_b(m) S_b(n)$.',
        tag: 'ds-submul',
        chips: [{ text: '$S_b(mn) \\le S_b(m) S_b(n)$', tone: 'green', tag: 'ds-submul' }],
      },
      {
        label: '4. Legendre prime-base valuation identity',
        whyMove: 'Count multiples of $p^k$ up to $n$, expand $n$ in base $p$ to drop the floor, and swap the two sums.',
        lines: [
          {
            math: 'v_p(n!) = \\sum_{m=1}^{n} v_p(m) = \\sum_{k \\ge 1} \\#\\{1 \\le m \\le n : p^k \\mid m\\} = \\sum_{k \\ge 1} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor',
            reason: 'By Thm 2.13(1), each $m \\le n$ adds $1$ at every level $k \\le v_p(m)$, giving $\\lfloor n/p^k \\rfloor$ at level $k$ (generalized later in Ch. 8, Thm 8.5).',
          },
          {
            math: '\\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\sum_{i \\ge k} n_i p^{i-k} \\qquad \\left(\\text{since } 0 \\le \\sum_{i=0}^{k-1} n_i p^{i-k} \\le 1 - p^{-k} < 1\\right)',
            reason: 'Dividing the lower digits $i < k$ by $p^k$ gives a sum in $[0, 1)$, so the floor discards them.',
          },
          {
            math: 'v_p(n!) = \\sum_{k \\ge 1} \\sum_{i \\ge k} n_i p^{i-k} = \\sum_{i \\ge 1} n_i \\sum_{k=1}^{i} p^{i-k} = \\sum_{i \\ge 0} n_i \\frac{p^i - 1}{p - 1}',
            reason: 'Swapping the sum over $1 \\le k \\le i$ leaves the geometric sum $(p^i - 1)/(p - 1)$ (both sides are $0$ at $i = 0$).',
          },
          {
            math: 'v_p(n!) = \\frac{1}{p - 1}\\left(\\sum_{i \\ge 0} n_i p^i - \\sum_{i \\ge 0} n_i\\right) = \\frac{n - S_p(n)}{p - 1}',
            reason: 'Separating $\\sum n_i p^i = n$ from $\\sum n_i = S_p(n)$ proves part (d), with $0! = 1$ handling $n = 0$.',
            highlight: true,
          },
        ],
        math: [
          'v_p(n!) = \\sum_{k \\ge 1} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\sum_{k \\ge 1} \\sum_{i \\ge k} n_i p^{i-k} = \\sum_{i \\ge 1} n_i \\sum_{k=1}^{i} p^{i-k}',
          'v_p(n!) = \\sum_{i \\ge 0} n_i \\frac{p^i - 1}{p - 1} = \\frac{n - S_p(n)}{p - 1}',
        ],
        note: 'For $n = 0$, both sides equal $0$. For $n \\ge 1$, counting multiples of $p^k$ in $\\{1, \\dots, n\\}$ gives $v_p(n!) = \\sum_{k \\ge 1} \\lfloor n/p^k \\rfloor$ (developed further later in Ch. 8, Thm 8.5).\n\nIn base $p$, digits below $p^k$ contribute at most $\\sum_{i=0}^{k-1} (p - 1) p^{i-k} = 1 - p^{-k} < 1$, so the floor drops them cleanly and swapping sums gives $(n - S_p(n))/(p - 1)$.',
        isKeyManipulation: true,
        tag: 'ds-leg',
        chips: [{ text: '$v_p(n!) = \\frac{n - S_p(n)}{p - 1}$', tone: 'violet', tag: 'ds-leg' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Trailing-(b − 1) Increment Law & Induction on n',
        summary:
          'Track how $S_b(x + 1)$ changes using the number of trailing $(b - 1)$ digits, then prove subadditivity by induction.',
        steps: [
          {
            label: '1. Exact formula for a single +1 increment in base b',
            whyMove: 'Count how many trailing $(b - 1)$ digits $x$ has so you can track a single $+1$ step.',
            lines: [
              {
                math: 'x = (\\dots d_t \\underbrace{(b - 1)\\cdots(b - 1)}_{t})_b \\; (d_t < b - 1) \\implies x + 1 = (\\dots (d_t + 1)\\underbrace{0\\cdots 0}_{t})_b',
                reason: 'Adding $1$ rolls all $t$ trailing $(b - 1)$\'s over to $0$ and stops once $d_t$ becomes $d_t + 1 < b$ (padding $d_t = 0$ if all digits are $b - 1$).',
              },
              {
                math: 'S_b(x + 1) = S_b(x) + 1 - (b - 1)t \\le S_b(x) + 1',
                reason: 'Each rolled digit drops by $b - 1$ while $d_t$ rises by $1$, so $t \\ge 0$ forces $S_b(x + 1) \\le S_b(x) + 1$.',
                highlight: true,
              },
            ],
            math: [
              'x = (\\dots d_t \\underbrace{(b - 1)\\cdots(b - 1)}_{t})_b \\; (d_t < b - 1) \\implies x + 1 = (\\dots (d_t + 1)\\underbrace{0\\cdots 0}_{t})_b',
              'S_b(x + 1) = S_b(x) + 1 - (b - 1)t \\le S_b(x) + 1',
            ],
            note: 'If $x$ ends in $t \\ge 0$ copies of $b - 1$ in base $b$, adding $1$ resets those $t$ digits to $0$ (losing $(b - 1)t$) and increases the next digit by $1$. That gives $S_b(x + 1) = S_b(x) + 1 - (b - 1)t$.',
            isKeyManipulation: true,
            tag: 'ds-alt-inc',
            chips: [{ text: '$S_b(x+1) = S_b(x) + 1 - (b-1)t$', tone: 'gold', tag: 'ds-alt-inc' }],
          },
          {
            label: '2. Shift the increment law to any place value bⁱ',
            whyMove: 'Adding $b^i$ leaves columns below $i$ untouched and runs the $+1$ carry rule from column $i$ up.',
            lines: [
              {
                math: 'x = u b^i + v \\; (0 \\le v < b^i) \\implies x + b^i = (u + 1) b^i + v',
                reason: 'Splitting off the lowest $i$ digits keeps $v$ fixed when we add $b^i$.',
              },
              {
                math: 'S_b(x + b^i) = S_b(u + 1) + S_b(v) = S_b(x) + 1 - (b - 1)t_i \\le S_b(x) + 1',
                reason: 'Applying Step 1 to the upper part $u$ shows that adding $b^i$ raises $S_b$ by at most $1$.',
                highlight: true,
              },
            ],
            math: [
              'S_b(x + b^i) = S_b(x) + 1 - (b - 1)t_i \\le S_b(x) + 1',
            ],
            note: 'Adding a single power $b^i$ behaves just like adding $1$, except the rollover starts at column $i$ instead of column $0$. If $t_i \\ge 0$ consecutive digits equal $b - 1$ from column $i$ upward, they reset to $0$ and $S_b$ increases by at most $1$.',
            tag: 'ds-alt-shift',
            chips: [{ text: '$S_b(x + b^i) \\le S_b(x) + 1$', tone: 'blue', tag: 'ds-alt-shift' }],
          },
          {
            label: '3. Sum over all digits of n to prove subadditivity',
            whyMove: 'Break adding $n$ into $S_b(n)$ separate additions of powers $b^i$, one unit at a time.',
            lines: [
              {
                math: 'n = \\sum_{i \\ge 0} n_i b^i = \\sum_{i \\ge 0} \\underbrace{(b^i + \\dots + b^i)}_{n_i\\text{ times}} \\qquad \\left(\\text{total } \\sum_{i \\ge 0} n_i = S_b(n) \\text{ unit steps}\\right)',
                reason: 'Write $n$ as a sum of $S_b(n) = \\sum n_i$ individual powers of $b$.',
              },
              {
                math: 'S_b(m + n) \\le S_b(m) + \\sum_{i \\ge 0} n_i = S_b(m) + S_b(n)',
                reason: 'By Step 2, each unit addition increases $S_b$ by at most $1$, proving $S_b(m + n) \\le S_b(m) + S_b(n)$.',
                highlight: true,
              },
            ],
            math: [
              'n = \\sum_{i \\ge 0} n_i b^i \\implies S_b(m + n) \\le S_b(m) + \\sum_{i \\ge 0} n_i = S_b(m) + S_b(n)',
            ],
            note: 'Build $m + n$ from $m$ by adding $b^i$ exactly $n_i$ times for each digit of $n$. Across all $S_b(n)$ steps, every step raises the digit sum by at most $1$, so the total increase cannot exceed $S_b(n)$.',
            tag: 'ds-alt-sum',
            chips: [{ text: '$S_b(m + n) \\le S_b(m) + S_b(n)$', tone: 'green', tag: 'ds-alt-sum' }],
          },
        ],
      },
    ],
    takeaway:
      'The carry formula bridges elementary digit-sum bounds (like Problem L3.1) and $p$-adic valuations, leading straight into Kummer\'s Theorem in Chapter 8.',
    pitfall:
      'Digit sums are subadditive, not additive: $S_{10}(5 + 5) = 1 < 10$. Part (d) needs a prime base $p$, so trailing zeros of $n!$ use $v_5(n!) = (n - S_5(n))/4$, not $b = 10$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.7' },
      { kind: 'motivates', target: '8/thm-8.5' },
    ],
  },
  {
    id: 'def-3.10',
    chapter: 3,
    badge: 'Def 3.10',
    title: 'Decimal and Generalized Base-b Repunits',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton / Titu 104',
    page: 106,
    statement:
      'For $n \\in \\mathbb{Z}_{>0}$ and an integer base $b \\ge 2$, the $n$-th **base-$b$ repunit** is $R_n^{(b)} = (\\underbrace{11 \\dots 1}_{n \\text{ digits}})_b = \\sum_{j=0}^{n-1} b^j = \\frac{b^n - 1}{b - 1}$. In base $10$, we write $R_n = R_n^{(10)} = (10^n - 1)/9$ ($R_1 = 1, R_2 = 11, R_3 = 111, \\dots$). In base $2$, $R_n^{(2)} = 2^n - 1 = M_n$ is the $n$-th Mersenne number.',
    keyIdea:
      'Pack $n$ ones into the fraction $(b^n - 1)/(b - 1)$. Once the repeated digits disappear into one power $b^n$, factoring and divisibility work by ordinary algebra.',
    steps: [
      {
        label: '1. Closed geometric formula for base-b repunits',
        math: [
          'R_n^{(b)} = \\sum_{j=0}^{n-1} b^j = \\frac{b^n - 1}{b - 1} \\qquad (b \\ge 2,\\; n \\ge 1)',
        ],
        note: 'Summing the geometric series $1 + b + \\dots + b^{n-1}$ packs an $n$-digit string of ones into the compact ratio $(b^n - 1)/(b - 1)$.',
        isKeyManipulation: true,
        tag: 'rep-def',
        chips: [{ text: '$R_n^{(b)} = \\frac{b^n - 1}{b - 1}$', tone: 'gold', tag: 'rep-def' }],
      },
      {
        label: '2. Decimal repunits and binary Mersenne numbers',
        math: [
          'R_n = \\frac{10^n - 1}{9} \\; (1, 11, 111, 1111, \\dots), \\qquad R_n^{(2)} = 2^n - 1 = M_n',
        ],
        note: 'In base $10$, any string of $n$ identical digits $d$ equals $d \\cdot R_n$. In base $2$, dividing by $b - 1 = 1$ changes nothing, so binary repunits are the Mersenne numbers $M_n = 2^n - 1$.',
        tag: 'rep-spec',
        chips: [{ text: '$\\overline{dd\\dots d} = d \\cdot R_n$', tone: 'blue', tag: 'rep-spec' }],
      },
      {
        label: '3. Block factorization for composite indices',
        math: [
          'R_{km}^{(b)} = \\frac{b^{km} - 1}{b - 1} = \\frac{b^m - 1}{b - 1} \\sum_{j=0}^{k-1} b^{jm} = R_m^{(b)} \\cdot R_k^{(b^m)}',
        ],
        note: 'Splitting $km$ ones into $k$ chunks of length $m$ pulls out $R_m^{(b)}$ as a factor, leaving a sum of powers of $b^m$. In base $10$, for instance, $R_6 = 111 \\cdot 1001$.',
        tag: 'rep-blk',
        chips: [{ text: '$R_{km}^{(b)} = R_m^{(b)} \\sum_{j=0}^{k-1} b^{jm}$', tone: 'green', tag: 'rep-blk' }],
      },
    ],
    takeaway:
      'Whenever repeated digits appear, replace $\\overline{dd\\dots d}$ by $d(10^n - 1)/9$ right away so Lemma 3.11 and Theorem 3.12 apply directly.',
    pitfall:
      'Keep the denominator $b - 1$ in place: $10^n - 1$ equals $9R_n$, not $R_n$. Also, prime $n$ does not make $R_n$ prime ($R_3 = 3 \\cdot 37$ and $R_5 = 41 \\cdot 271$).',
  },
  {
    id: 'lem-3.11',
    chapter: 3,
    badge: 'Lem 3.11',
    title: 'GCD and Divisibility Law for Repunits',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Titu 104',
    priority: 'essential',
    page: 106,
    statement:
      'Let $b \\ge 2$ be an integer and let $m, n \\in \\mathbb{Z}_{>0}$. Then: (a) $R_m^{(b)} \\mid R_n^{(b)}$ if and only if $m \\mid n$; (b) $\\gcd\\!\\left(R_m^{(b)}, R_n^{(b)}\\right) = R_{\\gcd(m, n)}^{(b)}$. In particular, for decimal repunits, $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$.',
    keyIdea:
      'Scale both repunits by $b - 1$ to clear the denominator, then quote Lemma 1.17 for $\\gcd(b^m - 1, b^n - 1)$. Strict growth turns that GCD identity into part (a).',
    steps: [
      {
        label: '1. Scaling by b − 1 and applying Lemma 1.17',
        math: [
          '(b - 1)\\gcd\\!\\left(R_m^{(b)}, R_n^{(b)}\\right) = \\gcd(b^m - 1,\\; b^n - 1) = b^{\\gcd(m, n)} - 1 = (b - 1) R_{\\gcd(m, n)}^{(b)}',
        ],
        note: 'Pulling out $b - 1 \\ge 1$ via GCD scaling (Theorem 1.11) clears the denominator and reduces the problem directly to $\\gcd(b^m - 1, b^n - 1) = b^{\\gcd(m, n)} - 1$ from Lemma 1.17.',
        isKeyManipulation: true,
        tag: 'rgcd-scale',
        chips: [{ text: '$\\gcd(b^m - 1, b^n - 1) = b^{\\gcd(m,n)} - 1$', tone: 'gold', tag: 'rgcd-scale' }],
      },
      {
        label: '2. Dividing back by b − 1 to establish part (b)',
        math: [
          '\\gcd\\!\\left(R_m^{(b)},\\; R_n^{(b)}\\right) = R_{\\gcd(m, n)}^{(b)}, \\qquad \\gcd(R_m, R_n) = R_{\\gcd(m, n)}',
        ],
        note: 'Because $b - 1$ is positive, dividing both sides by $b - 1$ gives $\\gcd(R_m^{(b)}, R_n^{(b)}) = R_{\\gcd(m, n)}^{(b)}$, and setting $b = 10$ gives the decimal version.',
        tag: 'rgcd-b',
        chips: [{ text: '$\\gcd(R_m, R_n) = R_{\\gcd(m,n)}$', tone: 'green', tag: 'rgcd-b' }],
      },
      {
        label: '3. Deducing the divisibility equivalence (a)',
        math: [
          'R_m^{(b)} \\mid R_n^{(b)} \\iff \\gcd\\!\\left(R_m^{(b)}, R_n^{(b)}\\right) = R_m^{(b)} \\iff R_{\\gcd(m, n)}^{(b)} = R_m^{(b)}',
          'R_{n+1}^{(b)} - R_n^{(b)} = b^n > 0 \\implies \\bigl(R_{\\gcd(m, n)}^{(b)} = R_m^{(b)} \\iff \\gcd(m, n) = m \\iff m \\mid n\\bigr)',
        ],
        note: 'A positive integer divides another iff their GCD equals the first. By part (b), $R_m^{(b)} \\mid R_n^{(b)}$ means $R_{\\gcd(m, n)}^{(b)} = R_m^{(b)}$. Since $R_n^{(b)}$ grows strictly with $n$, that holds iff $\\gcd(m, n) = m$, or $m \\mid n$.',
        tag: 'rgcd-a',
        chips: [{ text: '$R_m^{(b)} \\mid R_n^{(b)} \\iff m \\mid n$', tone: 'blue', tag: 'rgcd-a' }],
      },
    ],
    takeaway:
      'Repunits mirror the divisibility of their indices: prime indices give pairwise coprime repunits (Problem L3.2), and $13 \\mid R_6$ implies $13 \\mid R_{6k}$ (Problem L2.7).',
    pitfall:
      'Part (a) says a prime repunit $R_n$ ($n \\ge 2$) needs prime $n$, not the reverse: $R_3 = 3 \\cdot 37$ and $R_5 = 41 \\cdot 271$ are both composite.',
    relations: [
      { kind: 'requires', target: '1/lem-1.17' },
      { kind: 'requires', target: '3/def-3.10' },
    ],
  },
  {
    id: 'thm-3.12',
    chapter: 3,
    badge: 'Thm 3.12',
    title: 'Prime Divisors of Decimal Repunits',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Titu 104 / Olympiad Core',
    priority: 'essential',
    page: 107,
    bookFigure: 'Fig 3.2 · Place-Value Block Factorization xyxyxy = 10101 · xy',
    statement:
      'Let $p$ be a prime and $n \\in \\mathbb{Z}_{>0}$. (a) Neither $2$ nor $5$ divides any $R_n$. (b) For $p = 3$ and any $a \\ge 1$, $3^a \\mid R_n$ if and only if $3^a \\mid n$ (in fact, $v_3(R_n) = v_3(n)$). (c) For any prime $p \\notin \\{2, 3, 5\\}$, $p \\mid R_n$ if and only if $\\operatorname{ord}_p(10) \\mid n$. More generally, every integer $k \\in \\mathbb{Z}_{>0}$ with $\\gcd(k, 10) = 1$ divides infinitely many decimal repunits, namely $k \\mid R_{mL}$ for every $m \\ge 1$ where $L = \\operatorname{ord}_{9k}(10)$.',
    keyIdea:
      'Any prime $p \\ge 7$ divides a repunit iff $\\operatorname{ord}_p(10) \\mid n$. For powers of three, tripling the index raises the exponent by one, giving $v_3(R_n) = v_3(n)$.',
    steps: [
      {
        label: '1. Excluding the prime factors 2 and 5',
        math: [
          'R_n = 10 R_{n-1} + 1 \\equiv 1 \\pmod{10} \\implies \\gcd(R_n, 10) = 1',
        ],
        note: 'Every decimal repunit ends in the digit $1$, since $R_n = 10 R_{n-1} + 1 \\equiv 1 \\pmod{10}$. Hence neither $2$ nor $5$ can divide $R_n$, so $\\gcd(R_n, 10) = 1$ for all $n \\ge 1$.',
        tag: 'rpr-25',
        chips: [{ text: '$\\gcd(R_n, 10) = 1$', tone: 'blue', tag: 'rpr-25' }],
      },
      {
        label: '2. Computing the 3-adic valuation on 3-power indices',
        math: [
          'R_1 = 1 \\implies v_3(R_{3^0}) = 0; \\qquad 10^{3^a} \\equiv 1 \\pmod{9}',
          '\\frac{R_{3^{a+1}}}{R_{3^a}} = 10^{2\\cdot 3^a} + 10^{3^a} + 1 \\equiv 1 + 1 + 1 = 3 \\pmod{9} \\implies v_3\\!\\left(\\frac{R_{3^{a+1}}}{R_{3^a}}\\right) = 1',
        ],
        note: 'At $a = 0$, $R_1 = 1$ gives $v_3(R_1) = 0$. For $a \\ge 0$, $10 \\equiv 1 \\pmod 9$ implies $10^{3^a} \\equiv 1 \\pmod 9$, so the quotient $R_{3^{a+1}}/R_{3^a} = 10^{2\\cdot 3^a} + 10^{3^a} + 1 \\equiv 3 \\pmod 9$ is divisible by $3$ but not $9$.\n\nTripling the index therefore raises $v_3$ by $1$ each time, proving $v_3(R_{3^a}) = a$ by induction.',
        isKeyManipulation: true,
        tag: 'rpr-v3ind',
        chips: [{ text: '$10^{2\\cdot 3^a} + 10^{3^a} + 1 \\equiv 3 \\pmod 9$', tone: 'gold', tag: 'rpr-v3ind' }],
      },
      {
        label: '3. Extending to general indices n = 3ᵃ m',
        math: [
          'n = 3^a m \\; (3 \\nmid m) \\implies R_n = R_{3^a}\\bigl(1 + 10^{3^a} + \\dots + 10^{(m-1)3^a}\\bigr)',
          '1 + 10^{3^a} + \\dots + 10^{(m-1)3^a} \\equiv m \\not\\equiv 0 \\pmod 3 \\implies v_3(R_n) = v_3(R_{3^a}) = a = v_3(n)',
        ],
        note: 'Write $n = 3^a m$ with $3 \\nmid m$. The $m$-term cofactor $R_n / R_{3^a}$ is congruent to $m \\not\\equiv 0 \\pmod 3$, so it adds no factors of $3$. Thus $v_3(R_n) = a = v_3(n)$, previewing Lifting the Exponent in Chapter 8.',
        tag: 'rpr-v3all',
        chips: [{ text: '$v_3(R_n) = v_3(n)$', tone: 'green', tag: 'rpr-v3all' }],
      },
      {
        label: '4. Order criterion for primes p ∉ {2, 3, 5} and coprime k',
        math: [
          '\\gcd(p, 9) = 1 \\implies \\bigl(p \\mid R_n \\iff p \\mid (10^n - 1)\\bigr), \\qquad L = \\operatorname{ord}_p(10)',
          'p \\mid R_n \\;\\land\\; p \\mid R_L \\implies p \\mid \\gcd(R_n, R_L) = R_{\\gcd(n, L)} \\implies \\gcd(n, L) = L \\iff L \\mid n',
          '\\gcd(9k, 10) = 1 \\xrightarrow{\\text{Thm 3.5}} L = \\operatorname{ord}_{9k}(10) \\implies 9k \\mid (10^L - 1) \\mid (10^{mL} - 1) \\implies k \\mid R_{mL}',
        ],
        note: 'For $p \\notin \\{2, 3, 5\\}$, $\\gcd(p, 9) = 1$ gives $p \\mid R_n \\iff p \\mid (10^n - 1)$, making $L = \\operatorname{ord}_p(10)$ the least index with $p \\mid R_L$. By Lemma 3.11, $p \\mid R_n$ implies $p \\mid R_{\\gcd(n, L)}$, so $p \\mid R_n \\iff L \\mid n$.\n\nFor any $k$ with $\\gcd(k, 10) = 1$, we also have $\\gcd(9k, 10) = 1$, so Theorem 3.5 gives $L = \\operatorname{ord}_{9k}(10)$. Then $9k \\mid (10^{mL} - 1)$, and dividing by $9$ gives $k \\mid R_{mL}$ for all $m \\ge 1$.',
        isKeyManipulation: true,
        tag: 'rpr-ord',
        chips: [{ text: '$p \\mid R_n \\iff \\operatorname{ord}_p(10) \\mid n$', tone: 'violet', tag: 'rpr-ord' }],
      },
    ],
    takeaway:
      'Every integer coprime to $10$ divides infinitely many repunits (namely $R_{\\varphi(9k)}$ once we prove Euler\'s Theorem in Ch. 5), while $3$ obeys $v_3(R_n) = v_3(n)$.',
    pitfall:
      'Part (c) breaks at $p = 3$ because dividing by $9$ removes two $3$\'s: $\\operatorname{ord}_3(10) = 1$, yet $3 \\nmid R_1 = 1$. Use $v_3(R_n) = v_3(n)$ instead.',
    relations: [
      { kind: 'requires', target: '3/def-3.10' },
      { kind: 'requires', target: '3/lem-3.11' },
      { kind: 'requires', target: '3/thm-3.5' },
    ],
  },
  {
    id: 'thm-3.13',
    chapter: 3,
    badge: 'Thm 3.13',
    title: 'Factorial Base Expansion of Positive Integers',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Titu Prop. 1.42',
    priority: 'essential',
    page: 108,
    bookFigure: 'Fig 3.3 · Factorial Base (Cantor) Branching Tree & Greedy Rational Termination',
    statement:
      'Every positive integer $N$ has a unique **factorial base expansion** $N = \\sum_{i=1}^{m} f_i \\cdot i! = f_1 \\cdot 1! + f_2 \\cdot 2! + \\dots + f_m \\cdot m!$, where each $f_i \\in \\mathbb{Z}$ satisfies $0 \\le f_i \\le i$ for $1 \\le i \\le m$, and $f_m > 0$.',
    keyIdea:
      'Peel off multiples of the largest $m! \\le N$ greedily to build the sum. Uniqueness holds because $\\sum_{i=1}^m i \\cdot i! = (m + 1)! - 1$ stays strictly below $(m + 1)!$.',
    steps: [
      {
        label: '1. Existence by greedy strong induction',
        math: [
          'm! \\le N < (m + 1)!, \\qquad N = f_m \\cdot m! + N\' \\quad (0 \\le N\' < m!,\\; 1 \\le f_m \\le m)',
        ],
        note: 'Use strong induction on $N \\ge 1$, starting at $1 = 1 \\cdot 1!$. For $N > 1$, pick $m$ with $m! \\le N < (m + 1)!$ and divide $N$ by $m!$ to get $1 \\le f_m \\le m$ and $0 \\le N\' < m!$. If $N\' = 0$, set lower $f_i = 0$; else expand $N\' < N$ by induction.',
        tag: 'fact-exist',
        chips: [{ text: '$m! \\le N < (m+1)!$', tone: 'blue', tag: 'fact-exist' }],
      },
      {
        label: '2. Telescoping bound on lower factorial digits',
        math: [
          '\\sum_{i=1}^{m} i \\cdot i! = \\sum_{i=1}^{m} \\bigl((i + 1)! - i!\\bigr) = (m + 1)! - 1 < (m + 1)!',
        ],
        note: 'Rewrite $i \\cdot i! = (i + 1)! - i!$ so the sum $\\sum_{i=1}^m i \\cdot i!$ collapses to $(m + 1)! - 1$. Even if every digit up to index $m$ takes its maximum value, the total stays below $(m + 1)!$.',
        isKeyManipulation: true,
        tag: 'fact-tele',
        chips: [{ text: '$\\sum_{i=1}^m i \\cdot i! = (m+1)! - 1$', tone: 'gold', tag: 'fact-tele' }],
      },
      {
        label: '3. Uniqueness of length and coefficients',
        math: [
          'm! \\le N < (m + 1)! \\; \\text{and} \\; r! \\le N < (r + 1)! \\implies r = m',
          'k! \\le (f_k - g_k)\\, k! = \\sum_{i=1}^{k - 1} (g_i - f_i)\\, i! \\le \\sum_{i=1}^{k - 1} i \\cdot i! = k! - 1 < k!',
        ],
        note: 'The bracket $m! \\le N < (m + 1)!$ fixes the top index $m$. If two expansions differ, cancel terms above their largest differing index $k$ and assume $f_k > g_k$.\n\nStep 2 then forces $k! \\le (f_k - g_k)\\, k! \\le k! - 1$ (with an empty sum $0$ if $k = 1$), a contradiction. For instance, $15 = 2 \\cdot 3! + 1 \\cdot 2! + 1 \\cdot 1!$.',
        isKeyManipulation: true,
        tag: 'fact-uniq',
        chips: [{ text: '$k! \\le k! - 1$ (Contradiction)', tone: 'violet', tag: 'fact-uniq' }],
      },
    ],
    takeaway:
      'The identity $\\sum_{i=1}^m i \\cdot i! = (m + 1)! - 1$ both proves factorial-base uniqueness and solves telescoping problems like Worked Example 3.18.',
    pitfall:
      'Keep $f_i \\le i$ (since $(i + 1) \\cdot i! = (i + 1)!$ spills upward) and start at $1!$, not $0!$, because $0! = 1! = 1$ would give two slots of weight $1$.',
    relations: [
      { kind: 'motivates', target: '3/thm-3.14' },
    ],
  },
  {
    id: 'thm-3.14',
    chapter: 3,
    badge: 'Thm 3.14',
    title: 'Factorial Base Expansion of Positive Rationals',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Cantor Series / ISI UGB 2021 Q3',
    priority: 'essential',
    page: 108,
    bookFigure: 'Fig 3.3 · Factorial Base (Cantor) Branching Tree & Greedy Rational Termination',
    statement:
      'Every positive rational number $q \\in \\mathbb{Q}_{>0}$ can be written uniquely as a finite sum $q = a_1 + \\frac{a_2}{2!} + \\frac{a_3}{3!} + \\dots + \\frac{a_n}{n!}$, where $a_1 \\in \\mathbb{Z}_{\\ge 0}$, $a_k \\in \\mathbb{Z}$ satisfies $0 \\le a_k \\le k - 1$ for every $2 \\le k \\le n$, and either $n = 1$ (if $q \\in \\mathbb{Z}_{>0}$) or $a_n \\neq 0$ (if $q \\notin \\mathbb{Z}_{>0}$).',
    keyIdea:
      'Take $a_k = \\lfloor k r_{k-1} \\rfloor$ one term at a time. Because $d! q \\in \\mathbb{Z}$, the leftover hits zero by step $d$, and telescoping tails make every digit unique.',
    steps: [
      {
        label: '1. Greedy recursion for positive rational q',
        math: [
          'd q \\in \\mathbb{Z} \\; (d \\ge 2), \\qquad a_1 = \\lfloor q \\rfloor \\in \\mathbb{Z}_{\\ge 0}, \\qquad r_1 = q - a_1 \\in (0, 1)',
          'a_k = \\lfloor k r_{k-1} \\rfloor \\in \\{0, 1, \\dots, k - 1\\}, \\qquad r_k = k r_{k-1} - a_k \\in [0, 1) \\quad (k = 2, \\dots, d)',
        ],
        note: 'If $q \\in \\mathbb{Z}_{>0}$, set $n = 1$ and $a_1 = q$. Otherwise choose $d \\ge 2$ with $d q \\in \\mathbb{Z}$ and iterate $r_{k-1} = (a_k + r_k)/k$ from $r_1 = \\{q\\}$, telescoping to $q = a_1 + \\sum_{k=2}^d \\frac{a_k}{k!} + \\frac{r_d}{d!}$.',
        tag: 'qfact-rec',
        chips: [{ text: '$a_k = \\lfloor k r_{k-1} \\rfloor$', tone: 'blue', tag: 'qfact-rec' }],
      },
      {
        label: '2. Clearing denominators to force zero remainder',
        math: [
          'd! q = (d - 1)! (d q) \\in \\mathbb{Z}, \\qquad d!\\left(a_1 + \\sum_{k=2}^{d} \\frac{a_k}{k!}\\right) \\in \\mathbb{Z} \\implies r_d \\in \\mathbb{Z} \\cap [0, 1) \\implies r_d = 0',
        ],
        note: 'Since $d q \\in \\mathbb{Z}$ and $k! \\mid d!$, clearing denominators with $d!$ forces $r_d \\in \\mathbb{Z} \\cap [0, 1)$, so $r_d = 0$. Dropping trailing zeros gives a finite sum, such as $\\frac{17}{24} = \\frac{1}{2!} + \\frac{1}{3!} + \\frac{1}{4!}$.',
        isKeyManipulation: true,
        tag: 'qfact-term',
        chips: [{ text: '$r_d \\in \\mathbb{Z} \\cap [0, 1) \\Rightarrow r_d = 0$', tone: 'gold', tag: 'qfact-term' }],
      },
      {
        label: '3. Telescoping upper bound on fractional tails',
        math: [
          '0 \\le \\sum_{k=j}^{n} \\frac{a_k}{k!} \\le \\sum_{k=j}^{n} \\frac{k - 1}{k!} = \\sum_{k=j}^{n} \\left(\\frac{1}{(k - 1)!} - \\frac{1}{k!}\\right) = \\frac{1}{(j - 1)!} - \\frac{1}{n!} < \\frac{1}{(j - 1)!}',
        ],
        note: 'Pad any two candidate expansions $(a_k)$ and $(c_k)$ with trailing zeros to a common length $n \\ge 1$. Using $\\frac{k - 1}{k!} = \\frac{1}{(k - 1)!} - \\frac{1}{k!}$, every tail from index $j \\ge 2$ onward stays strictly below $1/(j - 1)!$.',
        isKeyManipulation: true,
        tag: 'qfact-tail',
        chips: [{ text: '$\\sum_{k=j}^n \\frac{k-1}{k!} < \\frac{1}{(j-1)!}$', tone: 'violet', tag: 'qfact-tail' }],
      },
      {
        label: '4. Term-by-term uniqueness by floor extraction',
        math: [
          'a_j + j! \\sum_{k=j+1}^{n} \\frac{a_k}{k!} = c_j + j! \\sum_{k=j+1}^{n} \\frac{c_k}{k!}',
          '0 \\le j! \\sum_{k=j+1}^{n} \\frac{a_k}{k!} < 1 \\implies a_j = c_j \\quad (\\forall\\, 1 \\le j \\le n)',
        ],
        note: 'Step 3 at $j = 2$ puts both tails in $[0, 1)$, forcing $a_1 = \\lfloor q \\rfloor = c_1$. Canceling matched prefixes and multiplying by $j!$ traps both tails in $[0, 1)$ again, so floors force $a_j = c_j$ for all $j$, and banning trailing zeros fixes $n$.',
        tag: 'qfact-uniq',
        chips: [{ text: 'Multiply by $j!$ and take floors', tone: 'green', tag: 'qfact-uniq' }],
      },
    ],
    takeaway:
      'Every positive rational terminates in factorial base, unlike fixed-base decimals; this exact proof solves ISI UGB 2021 Q3 (Problem L2.1).',
    pitfall:
      'Leave $a_1 = \\lfloor q \\rfloor$ unbounded above ($a_k \\le k - 1$ starts at $k = 2$), and drop trailing zeros so $n$ is unique. Irrationals like $e$ need infinite series.',
  },
  {
    id: 'thm-3.15',
    chapter: 3,
    badge: 'Thm 3.15',
    title: "Zeckendorf's Theorem (Unique Non-Consecutive Fibonacci Representation)",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §14.3 Thm 14.4 · 104 NT Prop 1.43',
    statement:
      'Let $F_1 = 1, F_2 = 1, F_3 = 2, F_4 = 3, F_5 = 5, \\dots$ be the Fibonacci sequence ($F_{n+2} = F_{n+1} + F_n$). Every positive integer $N$ can be written uniquely as a sum of distinct non-consecutive Fibonacci numbers with indices $\\ge 2$: $N = \\sum_{j=1}^{r} F_{k_j}$, where $r \\ge 1$, $k_1 \\ge 2$, and $k_{j+1} \\ge k_j + 2$ for every $1 \\le j < r$.',
    keyIdea:
      'Subtract the largest $F_k \\le N$: the leftover sits below $F_{k-1}$, so adjacent terms cannot appear. Non-consecutive smaller terms stay below $F_{k+1}$, forcing uniqueness.',
    whyItWorks:
      'The recurrence $F_{k-1} + F_k = F_{k+1}$ works like a carry rule: any pair of neighboring Fibonacci numbers merges upward into the next one. Forbidding back-to-back indices removes every such overlap and leaves one canonical sum.',
    steps: [
      {
        label: '1. Greedy extraction and the index-gap guarantee',
        math: [
          'F_k \\le N < F_{k+1} \\quad (k \\ge 2), \\qquad N\' := N - F_k',
          '0 \\le N\' < F_{k+1} - F_k = F_{k-1} \\implies \\text{next chosen Fibonacci term} \\le F_{k-2}',
        ],
        note: 'Use strong induction on $N$ (base $1 = F_2$). Choosing the largest $F_k \\le N$ with $k \\ge 2$ leaves $N\' = N - F_k < F_{k+1} - F_k = F_{k-1}$. If $N\' > 0$, its inductive sum uses only terms up to $F_{k-2}$, keeping a gap of at least $2$.',
        isKeyManipulation: true,
        tag: 'zeck-greedy',
        chips: [{ text: '$N - F_k < F_{k-1}$', tone: 'gold', tag: 'zeck-greedy' }],
      },
      {
        label: '2. Telescoping upper bound on non-consecutive sums',
        math: [
          '\\text{Even top } k \\ge 2:\\quad F_2 + F_4 + \\dots + F_k = (F_3 - F_1) + (F_5 - F_3) + \\dots + (F_{k+1} - F_{k-1}) = F_{k+1} - 1 < F_{k+1}',
          '\\text{Odd top } k \\ge 3:\\quad F_3 + F_5 + \\dots + F_k = (F_4 - F_2) + (F_6 - F_4) + \\dots + (F_{k+1} - F_{k-1}) = F_{k+1} - 1 < F_{k+1}',
        ],
        note: 'Writing $F_n = F_{n+1} - F_{n-1}$ telescopes both the even-index and odd-index sums up to $F_k$ to $F_{k+1} - 1$ (using $F_1 = F_2 = 1$). Any non-consecutive sum ending at or below $F_k$ is at most one of these, so it stays below $F_{k+1}$.',
        isKeyManipulation: true,
        tag: 'zeck-bound',
        chips: [{ text: '$\\sum F_{k-2j} \\le F_{k+1} - 1 < F_{k+1}$', tone: 'blue', tag: 'zeck-bound' }],
      },
      {
        label: '3. Uniqueness by canceling common terms',
        math: [
          '\\text{Cancel common terms} \\implies N\' = \\sum_{j=1}^{r} F_{k_j} = \\sum_{j=1}^{s} F_{m_j} > 0 \\quad (k_r > m_s)',
          'N\' \\ge F_{k_r} \\ge F_{m_s + 1} > \\sum_{j=1}^{s} F_{m_j} = N\' \\quad (\\text{contradiction})',
        ],
        note: 'Suppose $N$ has two distinct Zeckendorf sums and cancel all shared terms. Since every $F_k \\ge 1$, both reduced sums are nonempty and equal some $N\' > 0$ with no terms in common.\n\nLet $F_{k_r}$ and $F_{m_s}$ be their top terms, with $k_r > m_s$ by symmetry. Then $N\' \\ge F_{k_r} \\ge F_{m_s + 1}$, while Step 2 bounds the other sum strictly below $F_{m_s + 1}$, a contradiction.',
        tag: 'zeck-uniq',
        chips: [{ text: '$F_{k_r} \\ge F_{m_s+1} > \\text{other sum}$', tone: 'violet', tag: 'zeck-uniq' }],
      },
      {
        label: '4. Example: Zeckendorf expansion of 100',
        math: [
          '100 = 89 + 11 = 89 + 8 + 3 = F_{11} + F_6 + F_4',
          '100 = (1000010100)_F \\quad (\\text{binary string over } F_{11},\\dots,F_2 \\text{ with no } 11)',
        ],
        note: 'Subtract the largest Fibonacci number at each step: $100 - 89 = 11$ and $11 - 8 = 3$, giving $100 = F_{11} + F_6 + F_4$. As bit-strings over $(F_k, \\dots, F_2)$, Zeckendorf sums match finite binary strings starting with $1$ and containing no $11$.',
        tag: 'zeck-ex',
        chips: [{ text: '$100 = F_{11} + F_6 + F_4$', tone: 'green', tag: 'zeck-ex' }],
      },
    ],
    takeaway:
      'Like base $b$ (Thm 3.1) and factorial base (Thm 3.13), Zeckendorf\'s Theorem achieves uniqueness because the maximal lower tail stays strictly below the next weight.',
    pitfall:
      'Including both $F_1 = 1$ and $F_2 = 1$ breaks uniqueness ($1 = F_1 = F_2$), so indices start at $k_1 \\ge 2$. Consecutive terms break it too, as in $8 = F_6 = F_5 + F_4$.',
    relations: [
      { kind: 'requires', target: '1/def-1.1' },
      { kind: 'alternativeOf', target: '3/thm-3.13' },
    ],
  },
];
