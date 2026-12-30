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
      'Let $b > 1$ be an integer. For every positive integer $N$, there exist a unique integer $k \\ge 0$ and unique integers $a_0, a_1, \\dots, a_k$ such that $N = a_k b^k + a_{k-1} b^{k-1} + \\dots + a_1 b + a_0$, where $0 \\le a_i \\le b - 1$ for all $0 \\le i \\le k$, and $a_k \\neq 0$.',
    keyIdea:
      'Existence follows from repeated Euclidean division by $b$ ($q_i = q_{i+1} b + a_i$) and telescoping; uniqueness bounds $b^k \\le N < b^{k+1}$ to force equal lengths $m = k$, then cancels matching lower digits up to the least differing index $r$ so $b \\mid (a_r - c_r)$ with $|a_r - c_r| < b$.',
    steps: [
      {
        label: '1. Existence via repeated Euclidean division',
        math: [
          'q_0 = N, \\qquad q_i = q_{i+1} b + a_i \\quad (0 \\le a_i < b,\\; i = 0, \\dots, k-1)',
          'q_{i+1} = \\lfloor q_i / b \\rfloor \\le q_i / 2 < q_i \\implies q_0 > q_1 > \\dots > q_k \\in \\{1, \\dots, b-1\\}',
        ],
        note: 'While $q_i \\ge b$, dividing by $b \\ge 2$ gives $1 \\le q_{i+1} \\le q_i / 2 < q_i$ (Theorem 1.3). By Well-Ordering, the strictly decreasing positive quotients must terminate at a unique index $k \\ge 0$ with $q_k \\in \\{1, \\dots, b - 1\\}$ (so $q_{k+1} = 0$, with $k = 0$ if $N < b$).',
        tag: 'base-exist',
        chips: [{ text: '$q_{i+1} = \\lfloor q_i / b \\rfloor < q_i$', tone: 'blue', tag: 'base-exist' }],
      },
      {
        label: '2. Telescoping reconstruction of N',
        math: [
          '\\sum_{i=0}^{k} a_i b^i = \\sum_{i=0}^{k-1} (q_i - q_{i+1} b) b^i + q_k b^k = q_0 + \\sum_{i=1}^{k} q_i b^i - \\sum_{i=0}^{k-1} q_{i+1} b^{i+1} = q_0 = N',
        ],
        note: 'Substituting $a_i = q_i - q_{i+1} b$ for $0 \\le i < k$ and setting $a_k = q_k \\neq 0$ makes all intermediate terms $q_1 b, \\dots, q_k b^k$ cancel in pairs, recovering $q_0 = N$.',
        tag: 'base-tele',
        chips: [{ text: '$\\sum a_i b^i = q_0 = N$', tone: 'green', tag: 'base-tele' }],
      },
      {
        label: '3. Uniqueness of length via the geometric series bound',
        math: [
          'b^k \\le a_k b^k \\le N \\le (b - 1)\\sum_{i=0}^{k} b^i = b^{k+1} - 1 < b^{k+1}',
        ],
        note: 'If $N = \\sum_{i=0}^k a_i b^i = \\sum_{i=0}^m c_i b^i$ with $0 \\le a_i, c_i \\le b - 1$ and $a_k, c_m \\neq 0$, then $b^m \\le N < b^{m+1}$ as well. If $m > k$, then $m \\ge k + 1$ forces $N \\ge b^m \\ge b^{k+1} > N$, a contradiction; symmetrically $k > m$ is impossible, so $m = k$.',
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
        note: 'Suppose the two expansions differ and let $r$ be the smallest index with $a_r \\neq c_r$. Canceling matched terms $i < r$ and dividing by $b^r$ yields $b \\mid (a_r - c_r)$ (with empty sum $0$ if $r = k$), contradicting $0 < |a_r - c_r| < b$; hence $a_i = c_i$ for all $0 \\le i \\le k$.',
        isKeyManipulation: true,
        tag: 'base-uniq',
        chips: [{ text: '$b \\mid (a_r - c_r),\\; |a_r - c_r| < b$', tone: 'violet', tag: 'base-uniq' }],
      },
    ],
    takeaway:
      'Base-$b$ representation places every positive integer in a unique interval $[b^k, b^{k+1} - 1]$ and lets us move freely between digit-by-digit arguments and polynomial arithmetic in $b$.',
    pitfall:
      'Reading the repeated-division remainders top-to-bottom instead of bottom-to-top reverses the digits, and relaxing $0 \\le a_i \\le b - 1$ breaks uniqueness (for example, $1 \\cdot 10 + 2 = 0 \\cdot 10 + 12$).',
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
      'Under Theorem 3.1, we abbreviate $N = \\sum_{i=0}^k a_i b^i$ in base-$b$ place-value notation as $N = (a_k a_{k-1} \\dots a_1 a_0)_b$, omitting the subscript $b$ in decimal ($b = 10$, often writing $\\overline{a_k \\dots a_0}$ when variables represent digits). Setting $b = 2$ gives **binary** (unique sum of distinct powers of $2$), $b = 3$ gives **ternary**, and for $b > 10$ letters ($A = 10, B = 11, \\dots$) denote digits $\\ge 10$. By convention, $0 = (0)_b$.',
    keyIdea:
      'Place-value strings record the unique coefficients from Theorem 3.1 from most significant digit to units digit; to compute them, divide repeatedly by $b$ and read the remainders bottom-to-top.',
    steps: [
      {
        label: '1. Place-value notation and the leading-digit convention',
        math: [
          'N = (a_k a_{k-1} \\dots a_1 a_0)_b = \\sum_{i=0}^{k} a_i b^i \\quad (1 \\le a_k \\le b - 1,\\; 0 \\le a_i \\le b - 1)',
        ],
        note: 'When decimal digits are given as variables, we write an overbar $\\overline{a_k \\dots a_0}$ to distinguish place-value concatenation from multiplication; by convention, $0 = (0)_b$.',
        tag: 'pv-def',
        chips: [{ text: '$a_k \\neq 0$', tone: 'blue', tag: 'pv-def' }],
      },
      {
        label: '2. Converting 2026 to base 7',
        math: [
          '2026 = 7 \\cdot 289 + 3, \\qquad 289 = 7 \\cdot 41 + 2',
          '41 = 7 \\cdot 5 + 6, \\qquad 5 = 7 \\cdot 0 + 5',
        ],
        note: 'Applying Theorem 1.3 repeatedly with divisor $b = 7$ extracts the base-$7$ digits from right ($a_0 = 3$) to left ($a_3 = 5$), giving $2026 = (5623)_7$.',
        isKeyManipulation: true,
        tag: 'pv-2026',
        chips: [{ text: '$2026 = (5623)_7$', tone: 'gold', tag: 'pv-2026' }],
      },
      {
        label: '3. Polynomial check and standard bases',
        math: [
          '5 \\cdot 343 + 6 \\cdot 49 + 2 \\cdot 7 + 3 = 1715 + 294 + 14 + 3 = 2026',
        ],
        note: 'Evaluating the base-$7$ polynomial confirms $2026$. In binary ($b = 2$), every positive integer is a unique sum of distinct powers of $2$; hexadecimal ($b = 16$) uses digits $0\\text{–}9$ and $A\\text{–}F$.',
        tag: 'pv-check',
        chips: [{ text: '$b = 2 \\Rightarrow \\text{distinct } 2^i$', tone: 'green', tag: 'pv-check' }],
      },
    ],
    takeaway:
      'When counting $k$-digit numbers in base $b$, keep track of the leading-digit restriction $1 \\le a_{k-1} \\le b - 1$, which leaves $b - 1$ choices for the leftmost slot rather than $b$.',
    pitfall:
      'Dropping $a_{k-1} \\neq 0$ overcounts $k$-digit integers by including strings with a leading zero (such as counting $0123$ as a $4$-digit decimal number).',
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
      'For any integer base $b > 1$ and any positive integer $N$, let $D_b(N)$ denote the number of digits in the base-$b$ expansion of $N$. Then: (a) $D_b(N) = \\lfloor \\log_b N \\rfloor + 1$; (b) for any fixed integer $a \\ge 2$, $\\lim_{n \\to \\infty} \\frac{D_b(a^n)}{n} = \\log_b a$.',
    keyIdea:
      'Applying $\\log_b$ to the bracket $b^{D-1} \\le N < b^D$ from Theorem 3.1 identifies $D - 1 = \\lfloor \\log_b N \\rfloor$; for part (b), sandwiching $\\lfloor n \\log_b a \\rfloor + 1$ between $n \\log_b a$ and $n \\log_b a + 1$ yields the limit by the Squeeze Theorem.',
    steps: [
      {
        label: '1. Translating the power-of-b bracket via logarithms',
        math: [
          'D := D_b(N) \\iff b^{D-1} \\le N < b^D \\iff D - 1 \\le \\log_b N < D',
          'D - 1 = \\lfloor \\log_b N \\rfloor \\implies D_b(N) = \\lfloor \\log_b N \\rfloor + 1',
        ],
        note: 'Since $\\log_b$ is strictly increasing for $b > 1$, the exact bracket $b^{D-1} \\le N < b^D$ is equivalent to $D - 1 \\le \\log_b N < D$, which is the defining property of $D - 1 = \\lfloor \\log_b N \\rfloor$.',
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
        note: 'Applying the standard unit-width floor bounds to $n \\log_b a$ confines $D_b(a^n) = \\lfloor n \\log_b a \\rfloor + 1$ to the half-open interval $(n \\log_b a,\\, n \\log_b a + 1]$.',
        tag: 'dc-sand',
        chips: [{ text: '$n\\log_b a < D_b(a^n) \\le n\\log_b a + 1$', tone: 'blue', tag: 'dc-sand' }],
      },
      {
        label: '3. Dividing by n and applying the Squeeze Theorem',
        math: [
          '\\log_b a < \\frac{D_b(a^n)}{n} \\le \\log_b a + \\frac{1}{n} \\implies \\lim_{n \\to \\infty} \\frac{D_b(a^n)}{n} = \\log_b a',
        ],
        note: 'Dividing the sandwich inequality by $n > 0$ sends the error term $1/n$ to $0$ as $n \\to \\infty$, so the Squeeze Theorem gives $\\lim_{n \\to \\infty} D_b(a^n)/n = \\log_b a$.',
        isKeyManipulation: true,
        tag: 'dc-lim',
        chips: [{ text: '$D_b(a^n)/n \\to \\log_b a$', tone: 'green', tag: 'dc-lim' }],
      },
    ],
    takeaway:
      'In asymptotic limits, $D_b(a^n)/n$ can be replaced directly by $\\log_b a$ (as in ISI UGA 2018 Q18), while exact parity conditions on $D_b(a^n)$ reduce to statements about $\\lfloor n \\log_b a \\rfloor$ (as in ISI UGB 2023 Q1).',
    pitfall:
      'Confusing $\\lfloor \\log_b N \\rfloor + 1$ with $\\lceil \\log_b N \\rceil$ causes an off-by-one error on every exact power of $b$: for $N = 100 = 10^2$, $\\lfloor \\log_{10} 100 \\rfloor + 1 = 3$ digits, whereas $\\lceil \\log_{10} 100 \\rceil = 2$ undercounts by $1$.',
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
      'Let $b > 1$ be an integer and $x > 0$ be a real number. A **base-$b$ radix expansion** of $x$ is a series $x = \\sum_{i=-\\infty}^{k} a_i b^i = (a_k a_{k-1} \\dots a_0 . a_{-1} a_{-2} a_{-3} \\dots)_b$, where $\\sum_{i=0}^k a_i b^i$ is a nonnegative base-$b$ integer (including $0 = (0)_b$, e.g., when $0 < x < 1$ or in $1 = (0.\\overline{b - 1})_b$) and $a_{-j} \\in \\{0, 1, \\dots, b - 1\\}$ ($j \\ge 1$). The expansion is **terminating** if $a_{-j} = 0$ for all sufficiently large $j$, and **eventually periodic** (with preperiod $t \\ge 0$ and period $L \\ge 1$) if $a_{-(j+L)} = a_{-j}$ for all $j > t$.',
    keyIdea:
      'Allowing negative powers $b^{-j}$ writes any positive real number as an integer part plus a convergent fractional series in $[0, 1]$, classifying tails by whether they end in zeros or repeat after a finite preperiod.',
    steps: [
      {
        label: '1. Integer part and fractional tail series',
        math: [
          'x = \\underbrace{\\sum_{i=0}^{k} a_i b^i}_{\\text{integer part}} + \\underbrace{\\sum_{j=1}^{\\infty} a_{-j} b^{-j}}_{\\text{fractional tail } \\in [0, 1]}',
        ],
        note: 'Since $0 \\le a_{-j} \\le b - 1$ for every $j \\ge 1$, comparison with the geometric series $\\sum_{j=1}^{\\infty} (b - 1) b^{-j} = 1$ guarantees that the fractional tail converges absolutely to a value in $[0, 1]$.',
        tag: 'rad-ser',
        chips: [{ text: '$\\sum_{j=1}^{\\infty} (b-1)b^{-j} = 1$', tone: 'blue', tag: 'rad-ser' }],
      },
      {
        label: '2. Terminating and eventually periodic tails',
        math: [
          '\\text{Terminating: } \\exists\\, t \\ge 0,\\; a_{-j} = 0 \\; (\\forall j > t)',
          '\\text{Eventually periodic: } \\exists\\, t \\ge 0,\\; L \\ge 1,\\; a_{-(j+L)} = a_{-j} \\; (\\forall j > t)',
        ],
        note: 'Every terminating expansion is already eventually periodic with period $L = 1$ (repeating the digit $0$), whereas $t = 0$ corresponds to a purely periodic expansion with no leading non-repeating block.',
        isKeyManipulation: true,
        tag: 'rad-per',
        chips: [{ text: 'preperiod $t$, period $L$', tone: 'gold', tag: 'rad-per' }],
      },
      {
        label: '3. Overbar notation for repeating blocks',
        math: [
          '\\frac{7}{60} = 0.11\\overline{6} \\quad (t = 2,\\; L = 1), \\qquad \\frac{1}{7} = (0.\\overline{001})_2 \\quad (t = 0,\\; L = 3)',
        ],
        note: 'The overbar marks the shortest repeating block of length $L$, starting right after the $t$ preperiod digits; in base $2$, $1/7 = (0.\\overline{001})_2$ is purely periodic with $t = 0$ and $L = 3$.',
        tag: 'rad-bar',
        chips: [{ text: '$1/7 = (0.\\overline{001})_2$', tone: 'green', tag: 'rad-bar' }],
      },
    ],
    takeaway:
      'Whether a rational expansion terminates or repeats is a joint property of the reduced denominator $q$ and the base $b$, governed by Theorem 3.5.',
    pitfall:
      'Termination depends on the base $b$, not on $p/q$ alone: $1/3$ repeats as $0.\\overline{3}$ in base $10$, yet terminates as $(0.1)_3$ in base $3$ and $(0.2)_6$ in base $6$. Also keep the preperiod length $t$ distinct from the period length $L$.',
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
      'Let $b > 1$ be an integer and $x > 0$ be a real number. (a) **Existence**: Every $x > 0$ possesses a base-$b$ radix expansion with integer part $\\lfloor x \\rfloor$ and fractional digits generated from $r_0 = \\{x\\}$ by $a_{-j} = \\lfloor b r_{j-1} \\rfloor$, $r_j = \\{b r_{j-1}\\} = b r_{j-1} - a_{-j} \\in [0, 1)$ ($j = 1, 2, \\dots$). (b) **Uniqueness vs. $b$-adic Ambiguity**: The expansion of $x$ is unique unless $x = m / b^t$ for some $t \\in \\mathbb{Z}_{\\ge 0}$ and $m \\in \\mathbb{Z}_{>0}$, in which case $x$ has exactly two expansions: terminating at a last nonzero digit $a_s > 0$ followed by $0, 0, \\dots$, and non-terminating replacing $a_s$ by $a_s - 1$ (dropping a leading zero if $s = k > 0$ and $a_s = 1$) followed by an infinite tail of $(b - 1)$\'s. (c) **Rationality and Exact Period Lengths**: $x > 0$ has an eventually periodic base-$b$ expansion iff $x \\in \\mathbb{Q}$. If $\\{x\\} = 0$ ($x \\in \\mathbb{Z}_{>0}$), the fractional part terminates immediately with $q = 1$; otherwise write $\\{x\\} = p/q$ in lowest terms ($\\gcd(p, q) = 1$, $0 < p < q$) and factor $q = q_0 q_1$ where every prime divisor of $q_0$ divides $b$ and $\\gcd(q_1, b) = 1$: the greedy expansion from (a) terminates iff $q_1 = 1$; if $q_1 > 1$, the minimal preperiod is the least $t \\ge 0$ with $q_0 \\mid b^t$, and the minimal period length is $L = \\operatorname{ord}_{q_1}(b)$, the least positive integer $L$ such that $q_1 \\mid (b^L - 1)$.',
    keyIdea:
      'Greedy extraction $r_j = \\{b r_{j-1}\\}$ avoids an infinite tail of $(b - 1)$s, and non-uniqueness arises only when the tail bound $\\sum (b - 1)b^{-j} \\le 1$ is tight at every term.\n\nFor a rational $p/q$, tracking the remainders $b^j p \\bmod q$ determines the exact preperiod $t$ and period $\\operatorname{ord}_{q_1}(b)$.',
    whyItWorks:
      'Base-$b$ long division of $p/q$ tracks only the remainders $r_j = p_j/q$ with $0 \\le p_j < q$. Because there are at most $q$ possible remainders, Pigeonhole forces a repeat; prime factors of $q$ shared with $b$ disappear in $t$ steps, after which the coprime part $q_1$ cycles with period $\\operatorname{ord}_{q_1}(b)$.',
    steps: [
      {
        label: '1. Greedy digit extraction and convergence',
        math: [
          'r_0 = \\frac{a_{-1} + r_1}{b} = \\frac{a_{-1}}{b} + \\frac{a_{-2}}{b^2} + \\dots + \\frac{a_{-j}}{b^j} + \\frac{r_j}{b^j}',
          '0 \\le r_0 - \\left(\\frac{a_{-1}}{b} + \\dots + \\frac{a_{-j}}{b^j}\\right) = r_j b^{-j} < b^{-j} \\to 0 \\quad (j \\to \\infty)',
        ],
        note: 'Because $0 \\le r_{j-1} < 1$, each extracted digit satisfies $0 \\le a_{-j} \\le b - 1$. The greedy algorithm can never produce an infinite tail of $(b - 1)$s, since that would force $r_t = \\sum_{j=1}^{\\infty} (b - 1)b^{-j} = 1$, contradicting $r_t < 1$.',
        tag: 'rad-exist',
        chips: [{ text: '$r_j b^{-j} < b^{-j} \\to 0$', tone: 'blue', tag: 'rad-exist' }],
      },
      {
        label: '2. Tail saturation forces dual b-adic expansions',
        math: [
          '1 \\le a_s - c_s = \\sum_{j=1}^{\\infty} (c_{s-j} - a_{s-j}) b^{-j} \\le \\sum_{j=1}^{\\infty} (b - 1) b^{-j} = 1',
        ],
        note: 'Pad the shorter integer part with leading zeros and let $s$ be the largest differing index between two expansions $(a_j)$ and $(c_j)$, with $a_s > c_s$. Equality must hold at every term, forcing $a_s - c_s = 1$, $c_{s-j} = b - 1$, and $a_{s-j} = 0$ for all $j \\ge 1$.\n\nThus $x = m / b^{\\max(0, -s)}$ is a positive $b$-adic rational, and since any two distinct expansions must consist of one terminating expansion and one $(b - 1)$-tail expansion, $x$ has at most two. Conversely, every $m/b^t$ admits both via $\\sum_{j=1}^\\infty (b - 1)b^{-j} = 1$.',
        isKeyManipulation: true,
        tag: 'rad-dual',
        chips: [{ text: '$a_s - c_s = 1$, tail of $(b-1)$\'s', tone: 'gold', tag: 'rad-dual' }],
      },
      {
        label: '3. Eventual periodicity implies rationality',
        math: [
          'x = I + \\frac{m_1}{b^t} + \\frac{m_2}{b^t (b^L - 1)} \\in \\mathbb{Q}, \\qquad I = \\sum_{i=0}^{k} a_i b^i,\\quad m_1 = \\sum_{j=1}^{t} a_{-j} b^{t-j}, \\quad m_2 = \\sum_{j=1}^{L} a_{-(t+j)} b^{L-j}',
        ],
        note: 'Summing the repeating tail as a geometric series writes $x$ directly as a rational number (even when $x \\in \\mathbb{Z}_{>0}$ is represented with a tail of $(b - 1)$s, where $I = x - 1$ and the tail sums to $1$).',
        tag: 'rad-geom',
        chips: [{ text: '$x = I + \\frac{m_1}{b^t} + \\frac{m_2}{b^t(b^L - 1)}$', tone: 'green', tag: 'rad-geom' }],
      },
      {
        label: '4. Splitting q = q₀q₁ and multiplicative order modulo q₁',
        math: [
          'q = q_0 q_1 \\quad (\\gcd(q_1, b) = 1,\\text{ every prime dividing } q_0 \\text{ divides } b), \\qquad p_j := q r_j \\in \\{0, \\dots, q - 1\\},\\; p_j \\equiv b^j p \\pmod{q}',
          'q_1 \\mid (b^{j_2} - b^{j_1}) = b^{j_1}(b^{j_2 - j_1} - 1) \\xrightarrow{\\text{Thm 1.8(d)}} q_1 \\mid (b^{j_2 - j_1} - 1) \\implies L = \\operatorname{ord}_{q_1}(b) \\text{ exists}',
        ],
        note: 'If $\\{x\\} = 0$, then $r_j = 0$ for all $j \\ge 0$ and the tail terminates immediately. Otherwise write $\\{x\\} = p/q$ in lowest terms ($0 < p < q$): inductively $p_j = q r_j$ is the remainder of $b^j p$ modulo $q$, so $r_j = 0 \\iff q_0 q_1 \\mid b^j p \\iff q_0 q_1 \\mid b^j$.\n\nSince $\\gcd(q_1, b^j) = 1$, $r_j = 0$ occurs for some $j$ iff $q_1 = 1$ (at the least $t \\ge 0$ with $q_0 \\mid b^t$). When $q_1 > 1$, Pigeonhole on $1, b, \\dots, b^{q_1} \\pmod{q_1}$ and Theorem 1.8(d) yield $q_1 \\mid (b^{j_2 - j_1} - 1)$, so a least positive $L = \\operatorname{ord}_{q_1}(b)$ exists.',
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
        note: 'For $q_1 > 1$, equality $r_{j+L_0} = r_j$ forces the greedy digits $a_{-(j+1)} = \\lfloor b r_j \\rfloor$ to repeat, and conversely periodic digits force equal tails $r_{j+L_0} = r_j$ for all $j \\ge t_0$. This remainder match is equivalent to $q_0 q_1 \\mid b^j(b^{L_0} - 1)p$.\n\nEvery prime dividing $q_0$ divides $b$ and cannot divide $b^{L_0} - 1$, so $\\gcd(q_0, b^{L_0} - 1) = 1$, alongside $\\gcd(p, q_0 q_1) = \\gcd(q_0, q_1) = \\gcd(q_1, b^j) = 1$. By Theorem 1.8(c)–(d), this splits into $q_0 \\mid b^j$ (i.e., $j \\ge t$) and $q_1 \\mid (b^{L_0} - 1)$.\n\nIf $q_1 \\mid (b^{L_0} - 1)$, then $q_1 \\mid \\gcd(b^{L_0} - 1, b^L - 1) = b^{\\gcd(L_0, L)} - 1$ by Lemma 1.17, so minimality of $L$ forces $L \\mid L_0$ (and conversely $L \\mid L_0 \\implies (b^L - 1) \\mid (b^{L_0} - 1)$). Hence $t$ and $L$ are minimal.',
        tag: 'rad-min',
        chips: [{ text: '$q_0 \\mid b^t,\\; q_1 \\mid (b^L - 1)$', tone: 'gold', tag: 'rad-min' }],
      },
    ],
    takeaway:
      'Factoring a reduced denominator into its $b$-smooth part $q_0$ and $b$-coprime part $q_1$ determines the entire digit structure: termination occurs if and only if $q_1 = 1$, with preperiod $t = \\min\\{k \\ge 0 : q_0 \\mid b^k\\}$ and period $L = \\operatorname{ord}_{q_1}(b)$ when $q_1 > 1$.',
    pitfall:
      'A $b$-adic rational $m/b^t$ admits two valid expansions: one terminating and one ending in repeated $(b - 1)$s (for instance, $0.5 = 0.4\\overline{9}$). In problems about specific digits (such as Problem L2.9), check whether the dual expansion affects the answer.',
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
      '(a) Compute the remainder of $5^{110}$ upon division by $131$ using binary exponentiation. (b) Find the minimal preperiod and period length of $\\frac{7}{60}$ in base $10$ and of $\\frac{1}{7}$ in base $2$.',
    hint:
      'In (a), write $110$ in base $2$ and build $5^{110} \\bmod 131$ by repeated squaring using small signed residues. In (b), split each denominator into its base-smooth part $q_0$ and coprime part $q_1$ to apply Theorem 3.5.',
    keyIdea:
      'For the first part, computing $5^{110}$ by $109$ multiplications is unnecessary: expanding $110$ in binary builds $5^{110}$ from six squarings modulo $131$, while negative residues keep the arithmetic small.\n\nFor the second part, Theorem 3.5(c) reduces both period questions to factoring each reduced denominator as $q = q_0 q_1$.',
    steps: [
      {
        label: '1. Binary expansion of 110 and repeated squaring mod 131',
        whyMove: 'Write the exponent $110$ in binary so six modular squarings generate every power $5^{2^i} \\bmod 131$ needed, switching to small signed residues whenever a value exceeds $131/2$.',
        lines: [
          {
            math: '110 = 64 + 32 + 8 + 4 + 2 = (1101110)_2',
            reason: 'The $1$-bits tell us exactly which power-of-$2$ exponents will be multiplied together.',
          },
          {
            math: '5^2 \\equiv 25, \\quad 5^4 \\equiv 625 \\equiv 101 \\equiv -30, \\quad 5^8 \\equiv (-30)^2 = 900 \\equiv 114 \\equiv -17 \\pmod{131}',
            reason: 'Using $-30$ and $-17$ keeps intermediate squares small ($900$ and $289$ instead of $101^2$ and $114^2$).',
          },
          {
            math: '5^{16} \\equiv (-17)^2 = 289 \\equiv 27, \\quad 5^{32} \\equiv 27^2 = 729 \\equiv 74, \\quad 5^{64} \\equiv 74^2 = 5476 \\equiv 105 \\pmod{131}',
            reason: 'Check each reduction: $289 = 2(131) + 27$, $729 = 5(131) + 74$, and $5476 = 41(131) + 105$.',
            highlight: true,
          },
        ],
        math: [
          '110 = 64 + 32 + 8 + 4 + 2 = (1101110)_2',
          '5^2 \\equiv 25, \\quad 5^4 \\equiv 625 \\equiv 101 \\equiv -30, \\quad 5^8 \\equiv (-30)^2 = 900 \\equiv 114 \\equiv -17 \\pmod{131}',
          '5^{16} \\equiv (-17)^2 = 289 \\equiv 27, \\quad 5^{32} \\equiv 27^2 = 729 \\equiv 74, \\quad 5^{64} \\equiv 74^2 = 5476 \\equiv 105 \\pmod{131}',
        ],
        note: 'Replacing residues larger than $131/2$ by negative equivalents ($101 \\equiv -30$ and $114 \\equiv -17$) keeps the intermediate squares small and easy to verify by hand.',
        isKeyManipulation: true,
        tag: 'binexp-sq',
        chips: [{ text: '$110 = (1101110)_2$', tone: 'gold', tag: 'binexp-sq' }],
      },
      {
        label: '2. Combining the powers for the 1-bits of 110',
        whyMove: 'Multiply only the five powers matching the $1$-bits of $110$, reducing modulo $131$ after each product.',
        lines: [
          {
            math: '5^{110} = 5^{64} \\cdot 5^{32} \\cdot 5^8 \\cdot 5^4 \\cdot 5^2 \\equiv 105 \\cdot 74 \\cdot 114 \\cdot 101 \\cdot 25 \\pmod{131}',
            reason: 'Matches $110 = 64 + 32 + 8 + 4 + 2$ from Step 1 (skipping $5^{16}$ and $5^1$).',
          },
          {
            math: '105 \\cdot 74 = 7770 \\equiv 41, \\qquad 41 \\cdot 114 = 4674 \\equiv 89 \\equiv -42 \\pmod{131}',
            reason: 'Check: $7770 = 59(131) + 41$ and $4674 = 35(131) + 89$, then replace $89$ by $-42$.',
          },
          {
            math: '(-42)(-30) = 1260 \\equiv 81, \\qquad 81 \\cdot 25 = 2025 \\equiv 60 \\pmod{131}',
            reason: 'Replace $101 \\equiv -30$ from Step 1 and check $1260 = 9(131) + 81$, $2025 = 15(131) + 60$, yielding remainder $60$.',
            highlight: true,
          },
        ],
        math: [
          '5^{110} = 5^{64} \\cdot 5^{32} \\cdot 5^8 \\cdot 5^4 \\cdot 5^2 \\equiv 105 \\cdot 74 \\cdot 114 \\cdot 101 \\cdot 25 \\pmod{131}',
          '105 \\cdot 74 = 7770 \\equiv 41, \\quad 41 \\cdot 114 = 4674 \\equiv 89 \\equiv -42 \\pmod{131}',
          '(-42)(-30) = 1260 \\equiv 81, \\quad 81 \\cdot 25 = 2025 \\equiv 60 \\pmod{131}',
        ],
        note: 'Multiplying the powers corresponding to the $1$-bits of $110 = 64 + 32 + 8 + 4 + 2$ pairwise modulo $131$ gives $5^{110} \\equiv 60 \\pmod{131}$ in $6$ squarings and $4$ multiplications.',
        tag: 'binexp-mul',
        chips: [{ text: '$5^{110} \\equiv 60 \\pmod{131}$', tone: 'green', tag: 'binexp-mul' }],
      },
      {
        label: '3. Preperiod and period of 7/60 in base 10 and 1/7 in base 2',
        whyMove: 'Verify both fractions are in lowest terms first, then split each denominator $q = q_0 q_1$ into its base-smooth part $q_0$ and base-coprime part $q_1$ (Thm 3.5(c)).',
        lines: [
          {
            math: '\\frac{7}{60} \\text{ (base 10): } \\gcd(7, 60) = 1,\\; 60 = (2^2 \\cdot 5) \\cdot 3 \\implies q_0 = 20,\\; q_1 = 3',
            reason: 'The primes $2, 5$ divide base $10$, while $\\gcd(3, 10) = 1$.',
          },
          {
            math: '20 \\nmid 10^1,\\; 20 \\mid 10^2 \\implies t = 2; \\qquad 10^1 \\equiv 1 \\pmod{3} \\implies L = \\operatorname{ord}_3(10) = 1',
            reason: 'Confirms $\\frac{7}{60} = 0.11\\overline{6}$ (preperiod $2$, period $1$).',
            highlight: true,
          },
          {
            math: '\\frac{1}{7} \\text{ (base 2): } q_0 = 1,\\; q_1 = 7 \\implies t = 0; \\qquad 2^1 = 2,\\; 2^2 = 4,\\; 2^3 \\equiv 1 \\pmod{7} \\implies L = 3',
            reason: 'Since $q_0 = 1$, there is no preperiod, and $\\operatorname{ord}_7(2) = 3$ confirms $\\frac{1}{7} = (0.\\overline{001})_2$.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{7}{60} \\text{ (base 10): } 60 = (2^2 \\cdot 5) \\cdot 3 \\implies q_0 = 20,\\; q_1 = 3 \\implies t = 2,\\; L = \\operatorname{ord}_3(10) = 1',
          '\\frac{1}{7} \\text{ (base 2): } q_0 = 1,\\; q_1 = 7 \\implies t = 0,\\; 2^1=2,\\; 2^2=4,\\; 2^3 \\equiv 1 \\pmod 7 \\implies L = \\operatorname{ord}_7(2) = 3',
        ],
        note: 'Both fractions are already in lowest terms. For $7/60$, $20 \\nmid 10$ while $20 \\mid 100$ gives $t = 2$, and $10 \\equiv 1 \\pmod 3$ gives $L = 1$ (matching $0.11\\overline{6}$). For $1/7$ in base $2$, $q_0 = 1$ gives $t = 0$ and $\\operatorname{ord}_7(2) = 3$ matches $(0.\\overline{001})_2$.',
        isKeyManipulation: true,
        tag: 'binexp-per',
        chips: [
          { text: '$7/60 = 0.11\\overline{6}$', tone: 'blue', tag: 'binexp-per' },
          { text: '$1/7 = (0.\\overline{001})_2$', tone: 'violet', tag: 'binexp-per' },
        ],
      },
    ],
    takeaway:
      'Repeated squaring computes $a^E \\bmod m$ in $O(\\log_2 E)$ modular multiplications, and splitting $q = q_0 q_1$ determines radix period lengths without running long division.',
    pitfall:
      'Reduce $p/q$ to lowest terms before factoring $q = q_0 q_1$: using unreduced $3/60$ with $q_1 = 3$ falsely predicts a repeating expansion with $L = 1$, whereas $3/60 = 1/20$ terminates with $q_1 = 1$.',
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
      '(a) **Polynomial Reduction Law**: For any integer polynomial $P(x) = \\sum_{i=0}^k a_i x^i \\in \\mathbb{Z}[x]$ and any modulus $d \\ge 1$, if $d \\mid (u - v)$ (i.e., $u \\equiv v \\pmod{d}$), then $d \\mid (P(u) - P(v))$. Now let $b \\ge 2$ be an integer base, let $N = (a_k a_{k-1} \\dots a_0)_b$ be a positive integer, and let $d \\ge 1$ be an integer: (b) **Divisors of $b - 1$**: If $d \\mid (b - 1)$, then $N \\equiv \\sum_{i=0}^k a_i \\pmod{d}$. (c) **Divisors of $b + 1$**: If $d \\mid (b + 1)$, then $N \\equiv \\sum_{i=0}^k (-1)^i a_i \\pmod{d}$. (d) **Divisors of $b^r$**: If $d \\mid b^r$ for some $r \\ge 1$, then $N \\equiv \\sum_{i=0}^{\\min(k, r-1)} a_i b^i \\pmod{d}$; that is, $d \\mid N$ iff $d$ divides the integer formed by the last $r$ base-$b$ digits of $N$.',
    keyIdea:
      'Writing $N = P(b)$ for the digit polynomial $P(x) = \\sum_{i=0}^k a_i x^i \\in \\mathbb{Z}[x]$ reduces every positional divisibility criterion to the factor identity $(u - v) \\mid (P(u) - P(v))$ applied at $v = 1$, $v = -1$, or $b^r \\equiv 0$.',
    steps: [
      {
        label: '1. Polynomial congruence from u ≡ v (mod d)',
        math: [
          '(u - v) \\mid (u^i - v^i) \\quad (\\forall i \\ge 0) \\implies d \\mid \\sum_{i=0}^{k} a_i (u^i - v^i) = P(u) - P(v)',
        ],
        note: 'By Theorem 2.15(2), $u - v$ divides $u^i - v^i$ for every integer $i \\ge 1$ (and $u^0 - v^0 = 0$ vanishes directly). Since $d \\mid (u - v)$, applying Theorem 1.5(g) to the integer linear combination with coefficients $a_i \\in \\mathbb{Z}$ gives $d \\mid (P(u) - P(v))$.',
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
        note: 'When $d \\mid (b - 1)$, setting $u = b$ and $v = 1$ gives $N \\equiv P(1) = \\sum a_i \\pmod d$; when $d \\mid (b + 1)$, setting $v = -1$ gives the alternating sum $P(-1) = \\sum (-1)^i a_i \\pmod d$.',
        tag: 'poly-pm1',
        chips: [{ text: '$P(b) \\equiv P(\\pm 1) \\pmod{b \\mp 1}$', tone: 'blue', tag: 'poly-pm1' }],
      },
      {
        label: '3. Truncating higher powers for divisors of bʳ',
        math: [
          'i \\ge r \\implies d \\mid b^r \\mid a_i b^i \\implies N \\equiv \\sum_{i=0}^{\\min(k, r-1)} a_i b^i \\pmod{d}',
        ],
        note: 'If $d \\mid b^r$, then $d$ divides $a_i b^i$ for every $i \\ge r$, so those terms vanish modulo $d$ and leave only the integer formed by the last $r$ base-$b$ digits.',
        tag: 'poly-tail',
        chips: [{ text: '$d \\mid b^r \\Rightarrow \\text{last } r \\text{ digits}$', tone: 'green', tag: 'poly-tail' }],
      },
    ],
    takeaway:
      'This single polynomial lemma covers every base-$b$ divisibility test: divisors of $b - 1$ sum digits, divisors of $b + 1$ alternate digits, and divisors of $b^r$ inspect the trailing $r$ digits.',
    pitfall:
      'The plain digit-sum rule applies to divisors of $b - 1$, not $b$: in base $8$, summing digits tests $7$, not $8$. For $b + 1$, the units digit $a_0$ carries $+1$, so starting with $-a_0$ negates the remainder.',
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
      'Grouping decimal digits into blocks of length $r$ switches from base $10$ to base $10^r$, so Theorem 3.7 applied at $b = 10, 100,$ and $1000$ yields the rules for $9, 11, 99, 101, 999 = 27 \\cdot 37,$ and $1001 = 7 \\cdot 11 \\cdot 13$.',
    whyItWorks:
      'Every decimal divisibility test evaluates a polynomial in $10$ (or $10^2$, $10^3$) modulo a divisor where the base reduces to $0$, $1$, or $-1$. In particular, $10^3 = 1000 \\equiv -1 \\pmod{1001}$ yields the alternating $3$-digit block rule for $7, 11,$ and $13$ simultaneously.',
    steps: [
      {
        label: '1. Base-10 criteria for 9, 3, 11, and powers of 2 and 5',
        whyMove: 'Apply Theorem 3.7 directly in base $10$ so $10 - 1 = 9$, $10 + 1 = 11$, and $10^k = 2^k 5^k$ produce all single-digit and tail rules at once.',
        lines: [
          {
            math: '10 \\equiv 1 \\pmod{9} \\;\\text{ and }\\; \\pmod{3} \\implies N \\equiv S(N) \\pmod{9} \\;\\text{ and }\\; \\pmod{3}',
            reason: 'Theorem 3.7(b) for divisors $3$ and $9$ replaces every power $10^i$ by $1$.',
          },
          {
            math: '10 \\equiv -1 \\pmod{11} \\implies N \\equiv S_{\\text{alt}}(N) \\pmod{11}',
            reason: 'Theorem 3.7(c) for $11$ replaces $10^i$ by $(-1)^i$, starting with $+a_0$ at the right.',
          },
          {
            math: 'm \\in \\{2^k, 5^k\\} \\implies m \\mid 10^k \\xrightarrow{\\text{Thm 3.7(d)}} \\bigl(m \\mid N \\iff m \\mid \\overline{a_{k-1}\\dots a_0}\\bigr)',
            reason: 'Every term $a_i 10^i$ with $i \\ge k$ is already divisible by $2^k$ and $5^k$.',
            highlight: true,
          },
        ],
        math: [
          'N \\equiv S(N) \\pmod{9} \\text{ and } \\pmod{3}, \\qquad N \\equiv S_{\\text{alt}}(N) \\pmod{11}',
          '2^k \\mid 10^k,\\; 5^k \\mid 10^k \\implies m \\mid N \\iff m \\mid \\overline{a_{k-1}\\dots a_0} \\quad (m \\in \\{2^k, 5^k\\})',
        ],
        note: 'Applying Theorem 3.7 in base $10$ gives $10^i \\equiv 1 \\pmod 9$ (and $\\pmod 3$) for the digit sum, $10^i \\equiv (-1)^i \\pmod{11}$ for the alternating sum, and $2^k, 5^k \\mid 10^k$ for the last-$k$-digits test.',
        tag: 'wheel',
        chips: [
          { text: '$10 \\equiv 1 \\pmod 9,\\; 10 \\equiv -1 \\pmod{11}$', tone: 'blue', tag: 'wheel' },
          { text: '$10^k \\bmod 13$ period $6$', tone: 'violet', tag: 'orbit' },
        ],
      },
      {
        label: '2. Base-1000 criteria via 1001 = 7·11·13 and 999 = 27·37',
        whyMove: 'Regroup the decimal digits into $3$-digit blocks $B_i$ to switch into base $1000$, where $1000 + 1 = 1001 = 7 \\cdot 11 \\cdot 13$ and $1000 - 1 = 999 = 27 \\cdot 37$.',
        lines: [
          {
            math: '1000 \\equiv -1 \\pmod{1001 = 7\\cdot 11\\cdot 13} \\implies N = \\sum_{i \\ge 0} B_i (1000)^i \\equiv B_0 - B_1 + B_2 - \\dots \\pmod{1001}',
            reason: 'Theorem 3.7(c) in base $1000$ matches the antipode $10^3 \\equiv -1$ on the $13$-clock and tests $7, 11, 13$ simultaneously.',
            highlight: true,
          },
          {
            math: '1000 \\equiv 1 \\pmod{999 = 27\\cdot 37} \\implies N = \\sum_{i \\ge 0} B_i (1000)^i \\equiv B_0 + B_1 + B_2 + \\dots \\pmod{999}',
            reason: 'Theorem 3.7(b) in base $1000$ reduces $N$ modulo $999$, $27$, and $37$ to the plain sum of $3$-digit blocks.',
          },
        ],
        math: [
          'N = \\sum_{i \\ge 0} B_i (1000)^i \\equiv B_0 - B_1 + B_2 - \\dots \\pmod{1001 = 7 \\cdot 11 \\cdot 13}',
          'N = \\sum_{i \\ge 0} B_i (1000)^i \\equiv B_0 + B_1 + B_2 + \\dots \\pmod{999 = 27 \\cdot 37}',
        ],
        note: 'Grouping digits into $3$-digit blocks writes $N$ in base $1000$. Theorem 3.7(c) for $1001 = 7 \\cdot 11 \\cdot 13$ gives the alternating block sum, matching the antipode $10^3 \\equiv -1$ on the $13$-clock.\n\nMeanwhile, Theorem 3.7(b) for $999 = 27 \\cdot 37$ yields the plain block sum.',
        isKeyManipulation: true,
        tag: 'anti',
        chips: [
          { text: '$1001 = 7 \\cdot 11 \\cdot 13$', tone: 'gold', tag: 'anti' },
          { text: '$999 = 27 \\cdot 37$', tone: 'violet', tag: 'anti' },
        ],
      },
      {
        label: '3. Base-100 criteria for 101 and 99',
        whyMove: 'Regroup digits in pairs to work in base $100$, where $100 + 1 = 101$ and $100 - 1 = 99$.',
        lines: [
          {
            math: '100 \\equiv -1 \\pmod{101} \\implies N = \\sum_{i \\ge 0} C_i (100)^i \\equiv C_0 - C_1 + C_2 - \\dots \\pmod{101}',
            reason: 'Theorem 3.7(c) in base $100$ alternates signs on $2$-digit blocks from right to left.',
          },
          {
            math: '100 \\equiv 1 \\pmod{99} \\implies N = \\sum_{i \\ge 0} C_i (100)^i \\equiv C_0 + C_1 + C_2 + \\dots \\pmod{99}',
            reason: 'Theorem 3.7(b) in base $100$ sums the $2$-digit blocks directly (covering $9, 11,$ and $99$ at once).',
            highlight: true,
          },
        ],
        math: [
          'N = \\sum_{i \\ge 0} C_i (100)^i \\equiv C_0 - C_1 + C_2 - \\dots \\pmod{101}',
          'N = \\sum_{i \\ge 0} C_i (100)^i \\equiv C_0 + C_1 + C_2 + \\dots \\pmod{99}',
        ],
        note: 'Grouping digits into $2$-digit blocks writes $N$ in base $100$, where $101 = 100 + 1$ gives the alternating $2$-digit block sum and $99 = 100 - 1$ gives the plain $2$-digit block sum.',
        tag: 'orbit',
        chips: [{ text: '$100 \\equiv -1 \\pmod{101}$', tone: 'blue', tag: 'orbit' }],
      },
      {
        label: '4. Worked check on N = 123,456,789 modulo 7, 13, and 37',
        whyMove: 'Apply both base-$1000$ block rules to $N = 123{,}456{,}789$ to read off its remainders modulo $7, 13,$ and $37$ without long division.',
        lines: [
          {
            math: 'B_0 = 789,\\; B_1 = 456,\\; B_2 = 123 \\implies N \\equiv 789 - 456 + 123 = 456 \\pmod{1001}',
            reason: 'Alternating the three $3$-digit blocks reduces a $9$-digit number to $456$ in one subtraction.',
          },
          {
            math: '456 = 7 \\cdot 65 + 1 = 13 \\cdot 35 + 1 \\implies N \\equiv 1 \\pmod{7} \\;\\text{ and }\\; N \\equiv 1 \\pmod{13}',
            reason: 'Reducing $456$ modulo $7$ and $13$ gives both remainders immediately (and $456 = 11\\cdot 41 + 5$ gives $N \\equiv 5 \\pmod{11}$).',
            highlight: true,
          },
          {
            math: 'N \\equiv 789 + 456 + 123 = 1368 = 37 \\cdot 36 + 36 \\equiv -1 \\pmod{37}',
            reason: 'Plain block sum gives $N \\equiv -1 \\pmod{37}$, showing $37 \\nmid N$ while $37 \\mid (N + 1)$.',
          },
        ],
        math: [
          'B_0 = 789,\\; B_1 = 456,\\; B_2 = 123 \\implies N \\equiv 789 - 456 + 123 = 456 \\pmod{1001}',
          '456 = 7 \\cdot 65 + 1 = 13 \\cdot 35 + 1 \\implies N \\equiv 1 \\pmod{7} \\text{ and } N \\equiv 1 \\pmod{13}',
          'N \\equiv 789 + 456 + 123 = 1368 = 37 \\cdot 36 + 36 \\equiv -1 \\pmod{37}',
        ],
        note: 'The alternating $3$-digit block sum is $789 - 456 + 123 = 456$, leaving remainder $1$ modulo both $7$ and $13$. The plain block sum $789 + 456 + 123 = 1368 \\equiv -1 \\pmod{37}$ shows $37 \\nmid N$ and $37 \\mid (N + 1)$.',
        tag: 'block',
        chips: [{ text: '$B_0 - B_1 + B_2 = 456$', tone: 'green', tag: 'block' }],
      },
    ],
    takeaway:
      'Keep $1001 = 7 \\cdot 11 \\cdot 13$ and $999 = 27 \\cdot 37$ close at hand: converting to $3$-digit blocks reduces large decimal numbers modulo all five primes in one line.',
    pitfall:
      'In the $11$ and $1001$ rules, the rightmost digit or block $B_0$ must carry $+1$; flipping the signs negates the remainder. Also match the tail length to the exponent: $8 \\mid 16$ does not imply $8 \\mid 116$, since $8 = 2^3$ depends on the last three digits.',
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
      'Let $b > 1$ be an integer, and for $n \\in \\mathbb{Z}_{\\ge 0}$ let $S_b(n)$ denote the sum of its base-$b$ digits. Then for all $m, n \\in \\mathbb{Z}_{\\ge 0}$: (a) $n \\equiv S_b(n) \\pmod{b - 1}$; (b) **Carry Formula and Subadditivity**: $S_b(m + n) = S_b(m) + S_b(n) - (b - 1)\\, c_b(m, n)$, where $c_b(m, n) \\ge 0$ is the total number of carries performed in adding $m$ and $n$ in base $b$ (in particular, $S_b(m + n) \\le S_b(m) + S_b(n)$, with equality iff $m + n$ produces no carries in base $b$); (c) **Submultiplicativity**: $S_b(mn) \\le \\min(m S_b(n),\\, n S_b(m))$ and $S_b(mn) \\le S_b(m) S_b(n)$; (d) **Prime-Base Valuation Link**: If $b = p$ is prime, then $v_p(n!) = \\frac{n - S_p(n)}{p - 1}$.',
    keyIdea:
      'In base-$b$ addition, each carry replaces $b$ units in column $i$ with $1$ unit in column $i + 1$, lowering the digit sum by $b - 1$.\n\nSumming the column equations proves the carry identity, iterating it yields submultiplicativity, and swapping sums in Legendre\'s formula gives the prime-base valuation law.',
    steps: [
      {
        label: '1. Columnwise addition and carry conservation',
        whyMove: 'Write the exact base-$b$ carry equation in every column $i$ and sum over all columns so the carries collapse into a single net loss of $(b - 1)$ per carry.',
        lines: [
          {
            math: 'm = \\sum_{i \\ge 0} m_i b^i,\\quad n = \\sum_{i \\ge 0} n_i b^i,\\quad m + n = \\sum_{i \\ge 0} d_i b^i',
            reason: 'Write the base-$b$ digits of $m$, $n$, and $m + n$ as finite sums (zero beyond the top digit).',
          },
          {
            math: 'm_i + n_i + \\varepsilon_{i-1} = d_i + b \\varepsilon_i \\quad (\\varepsilon_{-1} = 0,\\; \\varepsilon_i \\in \\{0, 1\\})',
            reason: 'Since $m_i + n_i + \\varepsilon_{i-1} \\le 2(b - 1) + 1 = 2b - 1 < 2b$, each outgoing carry satisfies $\\varepsilon_i \\in \\{0, 1\\}$ and vanishes above the top digit of $m + n$.',
          },
          {
            math: '\\sum_{i \\ge 0} (m_i + n_i) + \\sum_{i \\ge 0} \\varepsilon_i = \\sum_{i \\ge 0} d_i + b\\sum_{i \\ge 0} \\varepsilon_i \\implies S_b(m + n) = S_b(m) + S_b(n) - (b - 1)c_b(m, n)',
            reason: 'Moving $\\sum \\varepsilon_i$ to the right subtracts $b - 1$ for every carry, proving part (b) with $c_b(m, n) = \\sum_{i \\ge 0} \\varepsilon_i$.',
            highlight: true,
          },
        ],
        math: [
          'm = \\sum_{i \\ge 0} m_i b^i,\\; n = \\sum_{i \\ge 0} n_i b^i,\\; m + n = \\sum_{i \\ge 0} d_i b^i',
          'm_i + n_i + \\varepsilon_{i-1} = d_i + b \\varepsilon_i \\; (\\varepsilon_{-1} = 0) \\implies S_b(m + n) = S_b(m) + S_b(n) - (b - 1)\\sum_{i \\ge 0} \\varepsilon_i',
        ],
        note: 'Write $m = \\sum_{i \\ge 0} m_i b^i$, $n = \\sum_{i \\ge 0} n_i b^i$, and $m + n = \\sum_{i \\ge 0} d_i b^i$ as finite sums padded with zeros above their top digits.\n\nIn each column, $m_i + n_i + \\varepsilon_{i-1} \\le 2(b - 1) + 1 < 2b$, so every carry satisfies $\\varepsilon_i \\in \\{0, 1\\}$ and eventually vanishes. Summing over all $i \\ge 0$ with $c_b(m, n) = \\sum_{i \\ge 0} \\varepsilon_i$ proves part (b).',
        isKeyManipulation: true,
        tag: 'ds-carry',
        chips: [{ text: '$S_b(m+n) = S_b(m)+S_b(n)-(b-1)c_b(m,n)$', tone: 'gold', tag: 'ds-carry' }],
      },
      {
        label: '2. Congruence (a), subadditivity, and zero-carry equality',
        whyMove: 'Specialize Theorem 3.7(b) to $b - 1$ for part (a), then read off subadditivity and its equality condition directly from Step 1’s carry identity.',
        lines: [
          {
            math: 'n \\equiv S_b(n) \\pmod{b - 1} \\qquad (\\forall\\, n \\in \\mathbb{Z}_{\\ge 0})',
            reason: 'Direct specialization of Theorem 3.7(b) for divisor $b - 1$ (and $0 \\equiv S_b(0) = 0$ covers $n = 0$).',
          },
          {
            math: 'c_b(m, n) \\ge 0,\\; b - 1 > 0 \\implies S_b(m + n) \\le S_b(m) + S_b(n) \\quad (\\text{eq.} \\iff c_b(m, n) = 0)',
            reason: 'In Step 1’s identity $S_b(m + n) = S_b(m) + S_b(n) - (b - 1)c_b(m, n)$, every carry is nonnegative, so equality holds if and only if $\\varepsilon_i = 0$ in every column.',
            highlight: true,
          },
        ],
        math: [
          'n \\equiv S_b(n) \\pmod{b - 1}, \\qquad c_b(m, n) \\ge 0 \\implies S_b(m + n) \\le S_b(m) + S_b(n) \\;(\\text{eq.} \\iff \\forall i,\\; \\varepsilon_i = 0)',
        ],
        note: 'Part (a) follows directly from Theorem 3.7(b) for divisor $b - 1$, and $0 \\equiv S_b(0) = 0$ covers $n = 0$. Since $c_b(m, n) \\ge 0$ and $b - 1 > 0$, Step 1 gives $S_b(m + n) \\le S_b(m) + S_b(n)$, with equality if and only if every carry $\\varepsilon_i$ is zero.',
        tag: 'ds-subadd',
        chips: [{ text: '$S_b(m+n) \\le S_b(m) + S_b(n)$', tone: 'blue', tag: 'ds-subadd' }],
      },
      {
        label: '3. Submultiplicativity bounds via repeated addition',
        whyMove: 'Combine subadditivity with shift invariance $S_b(m b^i) = S_b(m)$ to bound $S_b(mn)$ through the base-$b$ digits of $n$.',
        lines: [
          {
            math: 'S_b(mn) = S_b(\\underbrace{n + \\dots + n}_{m}) \\le m S_b(n), \\qquad S_b(mn) \\le n S_b(m)',
            reason: 'Iterating subadditivity $m$ times (and symmetrically $n$ times) gives $S_b(mn) \\le \\min(m S_b(n), n S_b(m))$.',
          },
          {
            math: 'n = \\sum_{i \\ge 0} n_i b^i \\implies S_b(mn) = S_b\\!\\left(\\sum_{i \\ge 0} m n_i b^i\\right) \\le \\sum_{i \\ge 0} S_b(m n_i) \\le \\sum_{i \\ge 0} n_i S_b(m) = S_b(m) S_b(n)',
            reason: 'Appending $i$ trailing zeros leaves $S_b(m n_i b^i) = S_b(m n_i)$, and applying $S_b(m n_i) \\le n_i S_b(m)$ term by term finishes part (c).',
            highlight: true,
          },
        ],
        math: [
          'S_b(mn) = S_b(\\underbrace{n + \\dots + n}_{m}) \\le m S_b(n), \\qquad S_b(mn) \\le n S_b(m)',
          'S_b(mn) = S_b\\!\\left(\\sum_{i \\ge 0} m n_i b^i\\right) \\le \\sum_{i \\ge 0} S_b(m n_i) \\le \\sum_{i \\ge 0} n_i S_b(m) = S_b(m) S_b(n)',
        ],
        note: 'Writing $mn$ as $m$ copies of $n$ gives $S_b(mn) \\le m S_b(n)$, and symmetrically $S_b(mn) \\le n S_b(m)$. Expanding $n = \\sum_{i \\ge 0} n_i b^i$ and using $S_b(m n_i b^i) = S_b(m n_i)$ with subadditivity then yields $S_b(mn) \\le S_b(m) S_b(n)$.',
        tag: 'ds-submul',
        chips: [{ text: '$S_b(mn) \\le S_b(m) S_b(n)$', tone: 'green', tag: 'ds-submul' }],
      },
      {
        label: '4. Legendre prime-base valuation identity',
        whyMove: 'Count factors of $p$ in $n!$ directly by tallying multiples of $p^k$ up to $n$, expand $n = \\sum_{i \\ge 0} n_i p^i$ so the floor trims lower digits cleanly, and swap the order of summation.',
        lines: [
          {
            math: 'v_p(n!) = \\sum_{m=1}^{n} v_p(m) = \\sum_{k \\ge 1} \\#\\{1 \\le m \\le n : p^k \\mid m\\} = \\sum_{k \\ge 1} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor',
            reason: 'By additivity of $v_p$ (Thm 2.13(1)), each $m \\in \\{1, \\dots, n\\}$ contributes $1$ at every level $1 \\le k \\le v_p(m)$, and $\\lfloor n/p^k \\rfloor$ counts multiples of $p^k$ up to $n$ (generalized via layer-cake double counting later in Ch. 8, Thm 8.5).',
          },
          {
            math: '\\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\sum_{i \\ge k} n_i p^{i-k} \\qquad \\left(\\text{since } 0 \\le \\sum_{i=0}^{k-1} n_i p^{i-k} \\le 1 - p^{-k} < 1\\right)',
            reason: 'Writing $n = \\sum_{i \\ge 0} n_i p^i$ puts digits $i < k$ strictly inside $[0, 1)$ after dividing by $p^k$, so the floor drops them cleanly.',
          },
          {
            math: 'v_p(n!) = \\sum_{k \\ge 1} \\sum_{i \\ge k} n_i p^{i-k} = \\sum_{i \\ge 1} n_i \\sum_{k=1}^{i} p^{i-k} = \\sum_{i \\ge 0} n_i \\frac{p^i - 1}{p - 1}',
            reason: 'Swapping the finite double sum over $1 \\le k \\le i$ evaluates the geometric sum $(p^i - 1)/(p - 1)$ (both sides vanish at $i = 0$).',
          },
          {
            math: 'v_p(n!) = \\frac{1}{p - 1}\\left(\\sum_{i \\ge 0} n_i p^i - \\sum_{i \\ge 0} n_i\\right) = \\frac{n - S_p(n)}{p - 1}',
            reason: 'Splitting the sum recovers $n$ and $S_p(n)$, proving part (d) (with $v_p(0!) = 0 = (0 - 0)/(p - 1)$ at $n = 0$).',
            highlight: true,
          },
        ],
        math: [
          'v_p(n!) = \\sum_{k \\ge 1} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\sum_{k \\ge 1} \\sum_{i \\ge k} n_i p^{i-k} = \\sum_{i \\ge 1} n_i \\sum_{k=1}^{i} p^{i-k}',
          'v_p(n!) = \\sum_{i \\ge 0} n_i \\frac{p^i - 1}{p - 1} = \\frac{n - S_p(n)}{p - 1}',
        ],
        note: 'For $n = 0$, both sides equal $0$ since $0! = 1$. For $n \\ge 1$, among $1, \\dots, n$, exactly $\\lfloor n/p^k \\rfloor$ integers are divisible by $p^k$, contributing one factor of $p$ at each level $k \\ge 1$, which gives $v_p(n!) = \\sum_{k \\ge 1} \\lfloor n/p^k \\rfloor$ (generalized via layer-cake double counting later in Ch. 8, Thm 8.5).\n\nExpanding $n = \\sum_{i \\ge 0} n_i p^i$, the lower tail satisfies $\\sum_{i=0}^{k-1} n_i p^{i-k} \\le \\sum_{i=0}^{k-1}(p-1)p^{i-k} = 1 - p^{-k} < 1$, so the floor drops it cleanly and swapping sums yields $(n - S_p(n))/(p - 1)$.',
        isKeyManipulation: true,
        tag: 'ds-leg',
        chips: [{ text: '$v_p(n!) = \\frac{n - S_p(n)}{p - 1}$', tone: 'violet', tag: 'ds-leg' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Trailing-(b − 1) Increment Law & Induction on n',
        summary:
          'Track how $S_b(x + 1)$ changes on a single $+1$ step using the count of trailing $(b - 1)$ digits, proving subadditivity inductively.',
        steps: [
          {
            label: '1. Exact formula for a single +1 increment in base b',
            whyMove: 'Count how many trailing digits of $x$ equal $b - 1$ so you can compute the exact digit-sum change from a single $+1$ step.',
            lines: [
              {
                math: 'x = (\\dots d_t \\underbrace{(b - 1)\\cdots(b - 1)}_{t})_b \\; (d_t < b - 1) \\implies x + 1 = (\\dots (d_t + 1)\\underbrace{0\\cdots 0}_{t})_b',
                reason: 'Adding $1$ rolls all $t$ trailing $(b - 1)$ digits over to $0$ and stops when $d_t$ increments to $d_t + 1 < b$ (padding a leading $d_t = 0$ if every digit of $x$ equals $b - 1$).',
              },
              {
                math: 'S_b(x + 1) = S_b(x) + 1 - (b - 1)t \\le S_b(x) + 1',
                reason: 'Each rolled-over digit drops by $b - 1$ while $d_t$ rises by $1$, so $t \\ge 0$ forces $S_b(x + 1) \\le S_b(x) + 1$.',
                highlight: true,
              },
            ],
            math: [
              'x = (\\dots d_t \\underbrace{(b - 1)\\cdots(b - 1)}_{t})_b \\; (d_t < b - 1) \\implies x + 1 = (\\dots (d_t + 1)\\underbrace{0\\cdots 0}_{t})_b',
              'S_b(x + 1) = S_b(x) + 1 - (b - 1)t \\le S_b(x) + 1',
            ],
            note: 'Suppose $x$ ends in exactly $t \\ge 0$ consecutive digits equal to $b - 1$ in base $b$. Adding $1$ rolls all $t$ trailing digits from $b - 1$ down to $0$ (dropping the digit sum by $(b - 1)t$) and increments digit $d_t$ by $1$, yielding $S_b(x + 1) = S_b(x) + 1 - (b - 1)t$.',
            isKeyManipulation: true,
            tag: 'ds-alt-inc',
            chips: [{ text: '$S_b(x+1) = S_b(x) + 1 - (b-1)t$', tone: 'gold', tag: 'ds-alt-inc' }],
          },
          {
            label: '2. Shift the increment law to any place value bⁱ',
            whyMove: 'Notice that adding $b^i$ leaves digits below column $i$ untouched and runs the exact $+1$ odometer rule from column $i$ upward.',
            lines: [
              {
                math: 'x = u b^i + v \\; (0 \\le v < b^i) \\implies x + b^i = (u + 1) b^i + v',
                reason: 'Splitting off the lower $i$ digits keeps them unchanged when adding $b^i$.',
              },
              {
                math: 'S_b(x + b^i) = S_b(u + 1) + S_b(v) = S_b(x) + 1 - (b - 1)t_i \\le S_b(x) + 1',
                reason: 'Applying Step 1 to $u$ shows adding any single power $b^i$ increases $S_b$ by at most $1$.',
                highlight: true,
              },
            ],
            math: [
              'S_b(x + b^i) = S_b(x) + 1 - (b - 1)t_i \\le S_b(x) + 1',
            ],
            note: 'Adding $b^i$ applies the same carry rule starting at column $i$ rather than column $0$: if $t_i \\ge 0$ consecutive digits from column $i$ upward equal $b - 1$, they roll over to $0$ and the next digit increases by $1$, so adding any single power $b^i$ raises $S_b$ by at most $1$.',
            tag: 'ds-alt-shift',
            chips: [{ text: '$S_b(x + b^i) \\le S_b(x) + 1$', tone: 'blue', tag: 'ds-alt-shift' }],
          },
          {
            label: '3. Sum over all digits of n to prove subadditivity',
            lines: [
              {
                math: 'n = \\sum_{i \\ge 0} n_i b^i = \\sum_{i \\ge 0} \\underbrace{(b^i + \\dots + b^i)}_{n_i\\text{ times}} \\qquad \\left(\\text{total } \\sum_{i \\ge 0} n_i = S_b(n) \\text{ unit steps}\\right)',
                reason: 'Decompose adding $n$ to $m$ into $S_b(n)$ single-column additions of powers $b^i$.',
              },
              {
                math: 'S_b(m + n) \\le S_b(m) + \\sum_{i \\ge 0} n_i = S_b(m) + S_b(n)',
                reason: 'Each of the $S_b(n)$ additions raises $S_b$ by at most $1$ (Step 2), proving subadditivity by induction.',
                highlight: true,
              },
            ],
            math: [
              'n = \\sum_{i \\ge 0} n_i b^i \\implies S_b(m + n) \\le S_b(m) + \\sum_{i \\ge 0} n_i = S_b(m) + S_b(n)',
            ],
            note: 'Build $m + n$ from $m$ by adding $b^i$ exactly $n_i$ times for each digit $n_i$ of $n$. Because there are $S_b(n) = \\sum n_i$ individual unit additions and each increases the digit sum by at most $1$ (losing $(b - 1)$ per carry), we obtain $S_b(m + n) \\le S_b(m) + S_b(n)$ directly.',
            tag: 'ds-alt-sum',
            chips: [{ text: '$S_b(m + n) \\le S_b(m) + S_b(n)$', tone: 'green', tag: 'ds-alt-sum' }],
          },
        ],
      },
    ],
    takeaway:
      'The carry identity connects elementary digit-sum inequalities (such as $S(x)/S(2x) \\le 5$ in Problem L3.1) directly to $p$-adic valuations and Kummer\'s Theorem in Chapter 8.',
    pitfall:
      'Digit sums are subadditive, not additive: $S_{10}(5 + 5) = 1 < 10 = S_{10}(5) + S_{10}(5)$. Also, part (d) requires a prime base $p$; for trailing zeros of $n!$ in decimal, use $v_5(n!) = (n - S_5(n))/4$ rather than substituting $b = 10$.',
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
      'For $n \\in \\mathbb{Z}_{>0}$ and an integer base $b \\ge 2$, the $n$-th **base-$b$ repunit** is $R_n^{(b)} = (\\underbrace{11 \\dots 1}_{n \\text{ digits}})_b = \\sum_{j=0}^{n-1} b^j = \\frac{b^n - 1}{b - 1}$. In base $10$, we write simply $R_n = R_n^{(10)} = (10^n - 1)/9$ ($R_1 = 1, R_2 = 11, R_3 = 111, \\dots$). In base $2$, $R_n^{(2)} = 2^n - 1 = M_n$ is the $n$-th Mersenne number.',
    keyIdea:
      'Writing a block of $n$ ones as the closed geometric sum $(b^n - 1)/(b - 1)$ converts digit-string divisibility into exponential identities and algebraic factorizations.',
    steps: [
      {
        label: '1. Closed geometric formula for base-b repunits',
        math: [
          'R_n^{(b)} = \\sum_{j=0}^{n-1} b^j = \\frac{b^n - 1}{b - 1} \\qquad (b \\ge 2,\\; n \\ge 1)',
        ],
        note: 'Summing the finite geometric progression $1 + b + \\dots + b^{n-1}$ replaces an $n$-digit string of ones with the single ratio $(b^n - 1)/(b - 1)$.',
        isKeyManipulation: true,
        tag: 'rep-def',
        chips: [{ text: '$R_n^{(b)} = \\frac{b^n - 1}{b - 1}$', tone: 'gold', tag: 'rep-def' }],
      },
      {
        label: '2. Decimal repunits and binary Mersenne numbers',
        math: [
          'R_n = \\frac{10^n - 1}{9} \\; (1, 11, 111, 1111, \\dots), \\qquad R_n^{(2)} = 2^n - 1 = M_n',
        ],
        note: 'In base $10$, any $n$-digit repdigit $\\overline{dd\\dots d}$ equals $d \\cdot R_n$. In base $2$, the denominator $b - 1$ equals $1$, so base-$2$ repunits are precisely the Mersenne numbers $M_n = 2^n - 1$.',
        tag: 'rep-spec',
        chips: [{ text: '$\\overline{dd\\dots d} = d \\cdot R_n$', tone: 'blue', tag: 'rep-spec' }],
      },
      {
        label: '3. Block factorization for composite indices',
        math: [
          'R_{km}^{(b)} = \\frac{b^{km} - 1}{b - 1} = \\frac{b^m - 1}{b - 1} \\sum_{j=0}^{k-1} b^{jm} = R_m^{(b)} \\cdot R_k^{(b^m)}',
        ],
        note: 'Grouping $km$ ones into $k$ blocks of length $m$ factors $R_{km}^{(b)}$ as $R_m^{(b)}$ times a sparse sum of powers of $b^m$; in decimal, for example, $R_6 = 111 \\cdot 1001$.',
        tag: 'rep-blk',
        chips: [{ text: '$R_{km}^{(b)} = R_m^{(b)} \\sum_{j=0}^{k-1} b^{jm}$', tone: 'green', tag: 'rep-blk' }],
      },
    ],
    takeaway:
      'In any problem involving repeated digits, rewriting $\\overline{dd\\dots d}$ as $d(10^n - 1)/9$ at the outset brings Lemma 3.11 and Theorem 3.12 into play.',
    pitfall:
      'Dropping the denominator $b - 1$ turns $R_n = (10^n - 1)/9$ into $9R_n = 10^n - 1$. Keep in mind also that prime $n$ does not imply prime $R_n$: both $R_3 = 111 = 3 \\cdot 37$ and $R_5 = 11111 = 41 \\cdot 271$ are composite.',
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
      'Multiply by $b - 1$ to reduce $\\gcd(R_m^{(b)}, R_n^{(b)})$ to $\\gcd(b^m - 1, b^n - 1) = b^{\\gcd(m, n)} - 1$ (Lemma 1.17), then deduce $R_m^{(b)} \\mid R_n^{(b)} \\iff m \\mid n$ from strict monotonicity of $n \\mapsto R_n^{(b)}$.',
    steps: [
      {
        label: '1. Scaling by b − 1 and applying Lemma 1.17',
        math: [
          '(b - 1)\\gcd\\!\\left(R_m^{(b)}, R_n^{(b)}\\right) = \\gcd(b^m - 1,\\; b^n - 1) = b^{\\gcd(m, n)} - 1 = (b - 1) R_{\\gcd(m, n)}^{(b)}',
        ],
        note: 'By the GCD scaling property (Theorem 1.11) with factor $b - 1 \\ge 1$, clearing the denominator reduces the problem to $\\gcd(b^m - 1, b^n - 1) = b^{\\gcd(m, n)} - 1$ from Lemma 1.17.',
        isKeyManipulation: true,
        tag: 'rgcd-scale',
        chips: [{ text: '$\\gcd(b^m - 1, b^n - 1) = b^{\\gcd(m,n)} - 1$', tone: 'gold', tag: 'rgcd-scale' }],
      },
      {
        label: '2. Dividing back by b − 1 to establish part (b)',
        math: [
          '\\gcd\\!\\left(R_m^{(b)},\\; R_n^{(b)}\\right) = R_{\\gcd(m, n)}^{(b)}, \\qquad \\gcd(R_m, R_n) = R_{\\gcd(m, n)}',
        ],
        note: 'Since $b - 1 \\ge 1$ is positive, canceling $b - 1$ from both sides yields $\\gcd(R_m^{(b)}, R_n^{(b)}) = R_{\\gcd(m, n)}^{(b)}$, and in particular $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$ in base $10$.',
        tag: 'rgcd-b',
        chips: [{ text: '$\\gcd(R_m, R_n) = R_{\\gcd(m,n)}$', tone: 'green', tag: 'rgcd-b' }],
      },
      {
        label: '3. Deducing the divisibility equivalence (a)',
        math: [
          'R_m^{(b)} \\mid R_n^{(b)} \\iff \\gcd\\!\\left(R_m^{(b)}, R_n^{(b)}\\right) = R_m^{(b)} \\iff R_{\\gcd(m, n)}^{(b)} = R_m^{(b)}',
          'R_{n+1}^{(b)} - R_n^{(b)} = b^n > 0 \\implies \\bigl(R_{\\gcd(m, n)}^{(b)} = R_m^{(b)} \\iff \\gcd(m, n) = m \\iff m \\mid n\\bigr)',
        ],
        note: 'A positive integer divides another if and only if their GCD equals the first. By part (b), $R_m^{(b)} \\mid R_n^{(b)}$ is equivalent to $R_{\\gcd(m, n)}^{(b)} = R_m^{(b)}$; since $n \\mapsto R_n^{(b)}$ is strictly increasing on $\\mathbb{Z}_{>0}$, this holds if and only if $\\gcd(m, n) = m$, i.e., $m \\mid n$.',
        tag: 'rgcd-a',
        chips: [{ text: '$R_m^{(b)} \\mid R_n^{(b)} \\iff m \\mid n$', tone: 'blue', tag: 'rgcd-a' }],
      },
    ],
    takeaway:
      'Repunits form a strong divisibility sequence: indexing them by distinct primes gives pairwise coprime terms (Problem L3.2), and divisibility such as $13 \\mid R_6$ propagates to $13 \\mid R_{6k}$ (Problem L2.7).',
    pitfall:
      'Part (a) shows only that $R_n$ being prime requires $n$ to be prime (for $n \\ge 2$), not the converse: $R_3 = 3 \\cdot 37$ and $R_5 = 41 \\cdot 271$ are composite even though $3$ and $5$ are prime.',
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
      'Let $p$ be a prime and $n \\in \\mathbb{Z}_{>0}$. (a) Neither $2$ nor $5$ divides any $R_n$. (b) For $p = 3$ and any $a \\ge 1$, $3^a \\mid R_n$ if and only if $3^a \\mid n$ (in fact $v_3(R_n) = v_3(n)$). (c) For any prime $p \\notin \\{2, 3, 5\\}$, $p \\mid R_n$ if and only if $\\operatorname{ord}_p(10) \\mid n$. More generally, every integer $k \\in \\mathbb{Z}_{>0}$ with $\\gcd(k, 10) = 1$ divides infinitely many decimal repunits, namely $k \\mid R_{mL}$ for every $m \\ge 1$ where $L = \\operatorname{ord}_{9k}(10)$.',
    keyIdea:
      'Because $R_n = (10^n - 1)/9$, primes $p \\notin \\{2, 3, 5\\}$ divide $R_n$ if and only if $\\operatorname{ord}_p(10) \\mid n$. The exceptional prime $p = 3$ interacts with the denominator $9$, where reducing $R_{3^{a+1}}/R_{3^a} = 10^{2\\cdot 3^a} + 10^{3^a} + 1 \\equiv 3 \\pmod 9$ proves $v_3(R_n) = v_3(n)$.',
    steps: [
      {
        label: '1. Excluding the prime factors 2 and 5',
        math: [
          'R_n = 10 R_{n-1} + 1 \\equiv 1 \\pmod{10} \\implies \\gcd(R_n, 10) = 1',
        ],
        note: 'Every decimal repunit satisfies $R_n = 10 R_{n-1} + 1 \\equiv 1 \\pmod{10}$, so it is divisible by neither $2$ nor $5$, giving $\\gcd(R_n, 10) = 1$ for all $n \\ge 1$.',
        tag: 'rpr-25',
        chips: [{ text: '$\\gcd(R_n, 10) = 1$', tone: 'blue', tag: 'rpr-25' }],
      },
      {
        label: '2. Computing the 3-adic valuation on 3-power indices',
        math: [
          'R_1 = 1 \\implies v_3(R_{3^0}) = 0; \\qquad 10^{3^a} \\equiv 1 \\pmod{9}',
          '\\frac{R_{3^{a+1}}}{R_{3^a}} = 10^{2\\cdot 3^a} + 10^{3^a} + 1 \\equiv 1 + 1 + 1 = 3 \\pmod{9} \\implies v_3\\!\\left(\\frac{R_{3^{a+1}}}{R_{3^a}}\\right) = 1',
        ],
        note: 'The base case $a = 0$ has $R_1 = 1$, giving $v_3(R_1) = 0$. For every $a \\ge 0$, since $10 \\equiv 1 \\pmod 9$, we have $10^{3^a} \\equiv 1 \\pmod 9$.\n\nThen $R_{3^{a+1}}/R_{3^a} = 10^{2\\cdot 3^a} + 10^{3^a} + 1 \\equiv 3 \\pmod 9$, so it is divisible by $3$ but not by $9$. Tripling the index therefore raises $v_3$ by exactly $1$, proving $v_3(R_{3^a}) = a$ by induction.',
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
        note: 'Writing $n = 3^a m$ with $3 \\nmid m$, the $m$-term block cofactor $R_n / R_{3^a}$ is congruent to $m \\not\\equiv 0 \\pmod 3$, so it contributes no factors of $3$. Hence $v_3(R_n) = a = v_3(n)$, previewing Lifting the Exponent in Chapter 8.',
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
        note: 'For $p \\notin \\{2, 3, 5\\}$, we have $\\gcd(p, 9) = 1$, so $p \\mid R_n$ is equivalent to $p \\mid (10^n - 1)$, and $L = \\operatorname{ord}_p(10)$ is the least positive index with $p \\mid R_L$. Lemma 3.11 gives $L \\mid n \\implies R_L \\mid R_n$ and $p \\mid R_n \\implies p \\mid R_{\\gcd(n, L)}$, forcing $L \\mid n$ by minimality of $L$.\n\nFor any $k$ with $\\gcd(k, 10) = 1$, we also have $\\gcd(9k, 10) = 1$, so Theorem 3.5 ensures $L = \\operatorname{ord}_{9k}(10)$ exists. Thus $9k \\mid (10^L - 1) \\mid (10^{mL} - 1)$, and dividing by $9$ gives $k \\mid R_{mL}$ for every $m \\ge 1$.',
        isKeyManipulation: true,
        tag: 'rpr-ord',
        chips: [{ text: '$p \\mid R_n \\iff \\operatorname{ord}_p(10) \\mid n$', tone: 'violet', tag: 'rpr-ord' }],
      },
    ],
    takeaway:
      'Every integer coprime to $10$ divides infinitely many decimal repunits (in particular $k \\mid R_{\\varphi(9k)}$ once Euler\'s Theorem is proved in Chapter 5), while powers of $3$ obey $v_3(R_n) = v_3(n)$.',
    pitfall:
      'Part (c) breaks down at $p = 3$ because $R_n = (10^n - 1)/9$ cancels two factors of $3$: we have $\\operatorname{ord}_3(10) = 1 \\mid 1$, yet $3 \\nmid R_1 = 1$. Always switch to $v_3(R_n) = v_3(n)$ for powers of $3$.',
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
      'Greedy division by the largest $m! \\le N$ (or successive division by $2, 3, 4, \\dots$) proves existence; uniqueness comes from the telescoping upper bound $\\sum_{i=1}^m i \\cdot i! = (m + 1)! - 1 < (m + 1)!$, which prevents lower digits from matching a higher factorial.',
    steps: [
      {
        label: '1. Existence by greedy strong induction',
        math: [
          'm! \\le N < (m + 1)!, \\qquad N = f_m \\cdot m! + N\' \\quad (0 \\le N\' < m!,\\; 1 \\le f_m \\le m)',
        ],
        note: 'Induct strongly on $N \\ge 1$, with base case $N = 1 = 1 \\cdot 1!$. For $N > 1$, choose $m$ with $m! \\le N < (m + 1)!$ and divide $N$ by $m!$ to obtain $1 \\le f_m \\le m$ and $0 \\le N\' < m!$. If $N\' = 0$, set $f_1 = \\dots = f_{m-1} = 0$; otherwise $1 \\le N\' < N$, so the induction hypothesis expands $N\'$ in indices at most $m - 1$.',
        tag: 'fact-exist',
        chips: [{ text: '$m! \\le N < (m+1)!$', tone: 'blue', tag: 'fact-exist' }],
      },
      {
        label: '2. Telescoping bound on lower factorial digits',
        math: [
          '\\sum_{i=1}^{m} i \\cdot i! = \\sum_{i=1}^{m} \\bigl((i + 1)! - i!\\bigr) = (m + 1)! - 1 < (m + 1)!',
        ],
        note: 'Writing $i \\cdot i! = (i + 1)! - i!$ telescopes $\\sum_{i=1}^m i \\cdot i!$ to $(m + 1)! - 1$. Thus the largest sum achievable using only indices $1, \\dots, m$ stays strictly below $(m + 1)!$.',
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
        note: 'The bound $m! \\le N < (m + 1)!$ fixes the top index $m$ uniquely. Suppose two expansions $\\sum_{i=1}^m f_i \\cdot i!$ and $\\sum_{i=1}^m g_i \\cdot i!$ differed, and cancel all terms above their largest differing index $k$, with $f_k > g_k$ by symmetry.\n\nThis gives $k! \\le (f_k - g_k)\\, k! \\le k! - 1$ (where the right-hand sum is empty and equals $0$ when $k = 1$), a contradiction. For example, $15 = 2 \\cdot 3! + 1 \\cdot 2! + 1 \\cdot 1!$.',
        isKeyManipulation: true,
        tag: 'fact-uniq',
        chips: [{ text: '$k! \\le k! - 1$ (Contradiction)', tone: 'violet', tag: 'fact-uniq' }],
      },
    ],
    takeaway:
      'The identity $\\sum_{i=1}^m i \\cdot i! = (m + 1)! - 1$ is both the uniqueness proof for factorial base and the telescoping tool behind factorial-sum problems such as Worked Example 3.18.',
    pitfall:
      'Two conventions are required for uniqueness: each coefficient must satisfy $f_i \\le i$ (since $(i + 1) \\cdot i! = (i + 1)!$ spills into the next slot), and the sum starts at $1!$ rather than $0!$ (because $0! = 1! = 1$ would create two slots of weight $1$).',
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
      'Every positive rational number $q \\in \\mathbb{Q}_{>0}$ can be expressed uniquely as a finite sum $q = a_1 + \\frac{a_2}{2!} + \\frac{a_3}{3!} + \\dots + \\frac{a_n}{n!}$, where $a_1 \\in \\mathbb{Z}_{\\ge 0}$, $a_k \\in \\mathbb{Z}$ satisfies $0 \\le a_k \\le k - 1$ for every $2 \\le k \\le n$, and either $n = 1$ (if $q \\in \\mathbb{Z}_{>0}$) or $a_n \\neq 0$ (if $q \\notin \\mathbb{Z}_{>0}$).',
    keyIdea:
      'Greedy extraction $a_k = \\lfloor k r_{k-1} \\rfloor$ terminates by step $d$ (where $d q \\in \\mathbb{Z}$) because clearing denominators with $d!$ forces $r_d \\in \\mathbb{Z} \\cap [0, 1) = \\{0\\}$. Uniqueness follows from the telescoping tail bound $\\sum_{k=j}^n \\frac{k-1}{k!} = \\frac{1}{(j-1)!} - \\frac{1}{n!} < \\frac{1}{(j-1)!}$.',
    steps: [
      {
        label: '1. Greedy recursion for positive rational q',
        math: [
          'd q \\in \\mathbb{Z} \\; (d \\ge 2), \\qquad a_1 = \\lfloor q \\rfloor \\in \\mathbb{Z}_{\\ge 0}, \\qquad r_1 = q - a_1 \\in (0, 1)',
          'a_k = \\lfloor k r_{k-1} \\rfloor \\in \\{0, 1, \\dots, k - 1\\}, \\qquad r_k = k r_{k-1} - a_k \\in [0, 1) \\quad (k = 2, \\dots, d)',
        ],
        note: 'If $q \\in \\mathbb{Z}_{>0}$, take $n = 1$ and $a_1 = q$. Otherwise choose a denominator $d \\ge 2$ with $d q \\in \\mathbb{Z}$; then $r_1 = q - \\lfloor q \\rfloor \\in (0, 1)$, and iterating $r_{k-1} = (a_k + r_k)/k$ for $k = 2, \\dots, d$ telescopes to $q = a_1 + \\sum_{k=2}^d \\frac{a_k}{k!} + \\frac{r_d}{d!}$.',
        tag: 'qfact-rec',
        chips: [{ text: '$a_k = \\lfloor k r_{k-1} \\rfloor$', tone: 'blue', tag: 'qfact-rec' }],
      },
      {
        label: '2. Clearing denominators to force zero remainder',
        math: [
          'd! q = (d - 1)! (d q) \\in \\mathbb{Z}, \\qquad d!\\left(a_1 + \\sum_{k=2}^{d} \\frac{a_k}{k!}\\right) \\in \\mathbb{Z} \\implies r_d \\in \\mathbb{Z} \\cap [0, 1) \\implies r_d = 0',
        ],
        note: 'Since $d q \\in \\mathbb{Z}$ and $k! \\mid d!$ for $k \\le d$, both $d! q$ and $d!\\bigl(a_1 + \\sum_{k=2}^d a_k/k!\\bigr)$ are integers, forcing $r_d \\in \\mathbb{Z} \\cap [0, 1)$ and hence $r_d = 0$. Trimming trailing zeros gives the finite expansion (e.g., $\\frac{17}{24} = 0 + \\frac{1}{2!} + \\frac{1}{3!} + \\frac{1}{4!}$).',
        isKeyManipulation: true,
        tag: 'qfact-term',
        chips: [{ text: '$r_d \\in \\mathbb{Z} \\cap [0, 1) \\Rightarrow r_d = 0$', tone: 'gold', tag: 'qfact-term' }],
      },
      {
        label: '3. Telescoping upper bound on fractional tails',
        math: [
          '0 \\le \\sum_{k=j}^{n} \\frac{a_k}{k!} \\le \\sum_{k=j}^{n} \\frac{k - 1}{k!} = \\sum_{k=j}^{n} \\left(\\frac{1}{(k - 1)!} - \\frac{1}{k!}\\right) = \\frac{1}{(j - 1)!} - \\frac{1}{n!} < \\frac{1}{(j - 1)!}',
        ],
        note: 'Pad two putative expansions $(a_k)$ and $(c_k)$ with trailing zeros to a common length $n \\ge 1$. Using $\\frac{k - 1}{k!} = \\frac{1}{(k - 1)!} - \\frac{1}{k!}$, every tail starting at index $j \\ge 2$ is bounded strictly below $1/(j - 1)!$.',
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
        note: 'Setting $j = 2$ in Step 3 puts both fractional tails in $[0, 1)$, forcing $a_1 = \\lfloor q \\rfloor = c_1$. Inductively canceling matched prefixes and multiplying by $j!$ traps both remaining sums in $[0, 1)$, so taking floors forces $a_j = c_j$ for all $j$, and banning trailing zeros fixes $n$.',
        tag: 'qfact-uniq',
        chips: [{ text: 'Multiply by $j!$ and take floors', tone: 'green', tag: 'qfact-uniq' }],
      },
    ],
    takeaway:
      'Unlike fixed-base radix expansions, every positive rational terminates in factorial base; this exact argument is the full proof of ISI UGB 2021 Q3 (Problem L2.1).',
    pitfall:
      'Keep $a_1 = \\lfloor q \\rfloor$ unconstrained above (the bound $0 \\le a_k \\le k - 1$ applies only for $k \\ge 2$), and disallow trailing zeros ($a_n = 0$ for $n > 1$) so the length $n$ is unique. Irrationals such as $e = \\sum_{k=0}^\\infty 1/k!$ require infinite factorial series.',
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
      'Greedy induction subtracts the largest $F_k \\le N$, leaving $N - F_k < F_{k+1} - F_k = F_{k-1}$ so $F_{k-1}$ cannot be used next. Uniqueness follows from the telescoping bound $\\sum_{j=0}^m F_{k - 2j} \\le F_{k+1} - 1 < F_{k+1}$.',
    whyItWorks:
      'The Fibonacci recurrence $F_{k-1} + F_k = F_{k+1}$ acts like a carry rule: any pair of adjacent Fibonacci terms merges upward into the next term. Forbidding consecutive indices removes every such ambiguity, leaving one canonical sum per positive integer.',
    steps: [
      {
        label: '1. Greedy extraction and the index-gap guarantee',
        math: [
          'F_k \\le N < F_{k+1} \\quad (k \\ge 2), \\qquad N\' := N - F_k',
          '0 \\le N\' < F_{k+1} - F_k = F_{k-1} \\implies \\text{next chosen Fibonacci term} \\le F_{k-2}',
        ],
        note: 'Induct strongly on $N$ (base $N = 1 = F_2$). Picking the largest $F_k \\le N$ with $k \\ge 2$ gives $N\' = N - F_k < F_{k+1} - F_k = F_{k-1}$; if $N\' > 0$, the inductive expansion of $N\'$ uses only terms at most $F_{k-2}$, preserving a gap of at least $2$ below $k$.',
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
        note: 'Rewriting $F_n = F_{n+1} - F_{n-1}$ telescopes both $F_2 + F_4 + \\dots + F_k$ (even $k$) and $F_3 + F_5 + \\dots + F_k$ (odd $k$) to $F_{k+1} - 1$ (using $F_1 = F_2 = 1$). Any non-consecutive sum $F_{m_1} + \\dots + F_{m_s}$ with $m_s \\le k$ satisfies $m_{s-t} \\le k - 2t$, so monotonicity of $(F_n)_{n \\ge 2}$ bounds it strictly below $F_{k+1}$.',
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
        note: 'Suppose $N$ has two distinct Zeckendorf expansions and cancel all Fibonacci terms common to both sides. Because every $F_k \\ge 1$, neither reduced sum can be empty, so both equal a positive integer $N\'$ with disjoint index sets.\n\nLet $F_{k_r}$ and $F_{m_s}$ be their largest remaining terms, with $k_r > m_s$ by symmetry. Then $N\' \\ge F_{k_r} \\ge F_{m_s + 1}$, whereas Step 2 bounds $\\sum_{j=1}^s F_{m_j}$ strictly below $F_{m_s + 1}$, giving a contradiction.',
        tag: 'zeck-uniq',
        chips: [{ text: '$F_{k_r} \\ge F_{m_s+1} > \\text{other sum}$', tone: 'violet', tag: 'zeck-uniq' }],
      },
      {
        label: '4. Example: Zeckendorf expansion of 100',
        math: [
          '100 = 89 + 11 = 89 + 8 + 3 = F_{11} + F_6 + F_4',
          '100 = (1000010100)_F \\quad (\\text{binary string over } F_{11},\\dots,F_2 \\text{ with no } 11)',
        ],
        note: 'Peeling off the largest Fibonacci number at each step gives $100 - 89 = 11$ and $11 - 8 = 3$, so $100 = F_{11} + F_6 + F_4$. As bit-strings over $(F_k, \\dots, F_2)$, Zeckendorf representations biject $\\mathbb{Z}_{>0}$ with finite binary strings starting with $1$ and containing no adjacent $11$.',
        tag: 'zeck-ex',
        chips: [{ text: '$100 = F_{11} + F_6 + F_4$', tone: 'green', tag: 'zeck-ex' }],
      },
    ],
    takeaway:
      'Together with base $b$ (Theorem 3.1) and factorial base (Theorem 3.13), Zeckendorf\'s Theorem illustrates the same uniqueness principle: a representation is unique whenever the maximal tail of lower basis elements stays strictly below the next basis weight.',
    pitfall:
      'Allowing both $F_1 = 1$ and $F_2 = 1$ breaks uniqueness ($1 = F_1 = F_2$), which is why indices start at $k_1 \\ge 2$. Permitting consecutive indices likewise breaks uniqueness, as in $8 = F_6 = F_5 + F_4$.',
    relations: [
      { kind: 'requires', target: '1/def-1.1' },
      { kind: 'alternativeOf', target: '3/thm-3.13' },
    ],
  },
];
