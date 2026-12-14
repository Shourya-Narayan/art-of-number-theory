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
    source: 'Burton §4.3',
    priority: 'both',
    page: 99,
    statement:
      'Let $b > 1$ be an integer. For every positive integer $N$, there exist a unique integer $k \\ge 0$ and unique integers $a_0, a_1, \\dots, a_k$ such that $N = a_k b^k + a_{k-1} b^{k-1} + \\dots + a_1 b + a_0$, where $0 \\le a_i \\le b - 1$ for all $0 \\le i \\le k$, and $a_k \\neq 0$.',
    keyIdea:
      'Existence comes from repeated Euclidean division by $b$ ($q_i = q_{i+1} b + a_i$) and telescoping; uniqueness traps $b^k \\le N < b^{k+1}$ to force $h = k$, then cancels lower matched digits so $b \\mid (a_r - c_r)$ with $|a_r - c_r| < b$.',
    steps: [
      {
        label: '1. Existence via Repeated Euclidean Division',
        math: [
          'q_0 = N, \\qquad q_i = q_{i+1} b + a_i \\quad (0 \\le a_i < b,\\; i = 0, \\dots, k-1)',
          'q_{i+1} = \\lfloor q_i / b \\rfloor \\le q_i / 2 < q_i \\implies q_0 > q_1 > \\dots > q_k \\in \\{1, \\dots, b-1\\}',
        ],
        note: 'Because $b \\ge 2$, the positive quotients strictly decrease in $\\mathbb{Z}_{\\ge 0}$ and must reach a last positive quotient $q_k \\in \\{1, \\dots, b - 1\\}$ (stopping immediately at $k = 0$ if $N < b$).',
        tag: 'base-exist',
        chips: [{ text: '$q_{i+1} = \\lfloor q_i / b \\rfloor < q_i$', tone: 'blue', tag: 'base-exist' }],
      },
      {
        label: '2. Telescoping Reconstruction of N',
        math: [
          '\\sum_{i=0}^{k} a_i b^i = \\sum_{i=0}^{k-1} (q_i - q_{i+1} b) b^i + q_k b^k = q_0 + \\sum_{i=1}^{k} q_i b^i - \\sum_{i=0}^{k-1} q_{i+1} b^{i+1} = q_0 = N',
        ],
        note: 'Setting $a_k = q_k \\neq 0$ telescopes every intermediate quotient $q_1, \\dots, q_k$ to zero, recovering $N$ exactly.',
        tag: 'base-tele',
        chips: [{ text: '$\\sum a_i b^i = q_0 = N$', tone: 'green', tag: 'base-tele' }],
      },
      {
        label: '3. Uniqueness of Length via Geometric Series Bound',
        math: [
          'b^k \\le a_k b^k \\le N \\le (b - 1)\\sum_{i=0}^{k} b^i = b^{k+1} - 1 < b^{k+1}',
        ],
        note: 'If $N = \\sum_{i=0}^k a_i b^i = \\sum_{j=0}^h c_j b^j$ with $a_k, c_h \\neq 0$, then $b^h \\le N < b^{h+1}$ as well. If $h > k$, then $h \\ge k + 1$ forces $N \\ge b^h \\ge b^{k+1} > N$, contradiction; symmetrically $k > h$ fails, so $h = k$.',
        isKeyManipulation: true,
        tag: 'base-len',
        chips: [{ text: '$b^k \\le N < b^{k+1}$', tone: 'gold', tag: 'base-len' }],
      },
      {
        label: '4. Uniqueness of Digits via First Differing Position',
        math: [
          'a_r - c_r = b \\sum_{i=r+1}^{k} (c_i - a_i) b^{i - r - 1} \\implies b \\mid (a_r - c_r)',
          '0 \\le a_r, c_r \\le b - 1 \\implies |a_r - c_r| \\le b - 1 < b \\implies a_r = c_r',
        ],
        note: 'Let $r$ be the smallest index with $a_r \\neq c_r$. Canceling matched terms $i < r$ and dividing by $b^r$ forces $b \\mid (a_r - c_r)$, contradicting $0 < |a_r - c_r| < b$. Thus $a_i = c_i$ for all $0 \\le i \\le k$.',
        isKeyManipulation: true,
        tag: 'base-uniq',
        chips: [{ text: '$b \\mid (a_r - c_r),\\; |a_r - c_r| < b$', tone: 'violet', tag: 'base-uniq' }],
      },
    ],
    takeaway:
      'Every base-$b$ integer is simultaneously a digit string and a polynomial $P(b)$ trapped inside $[b^k, b^{k+1} - 1]$; extracting digits bottom-up via $q_i = q_{i+1} b + a_i$ powers every base-conversion and induction proof.',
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
    source: 'Burton §4.3',
    page: 100,
    statement:
      'Under Theorem 3.1, we abbreviate $N = \\sum_{i=0}^k a_i b^i$ in base-$b$ place-value notation as $N = (a_k a_{k-1} \\dots a_1 a_0)_b$, omitting the subscript $b$ in decimal ($b = 10$, often writing $\\overline{a_k \\dots a_0}$ when variables represent digits). Setting $b = 2$ gives **binary** (unique sum of distinct powers of $2$), $b = 3$ gives **ternary**, and for $b > 10$ letters ($A = 10, B = 11, \\dots$) denote digits $\\ge 10$. By convention, $0 = (0)_b$.',
    keyIdea:
      'Convert any integer $N$ into base $b$ by dividing repeatedly by $b$ and reading the remainders from bottom (most significant digit) to top (units digit).',
    steps: [
      {
        label: '1. Place-Value Shorthand & Leading-Digit Rule',
        math: [
          'N = (a_k a_{k-1} \\dots a_1 a_0)_b = \\sum_{i=0}^{k} a_i b^i \\quad (1 \\le a_k \\le b - 1,\\; 0 \\le a_i \\le b - 1)',
        ],
        note: 'For decimal variable digits we place an overbar $\\overline{a_k \\dots a_0}$ so juxtaposition is never confused with multiplication; $0 = (0)_b$ by convention.',
        tag: 'pv-def',
        chips: [{ text: '$a_k \\neq 0$', tone: 'blue', tag: 'pv-def' }],
      },
      {
        label: '2. Numerical Example: Converting 2026 to Base 7',
        math: [
          '2026 = 7 \\cdot 289 + 3, \\qquad 289 = 7 \\cdot 41 + 2',
          '41 = 7 \\cdot 5 + 6, \\qquad 5 = 7 \\cdot 0 + 5',
        ],
        note: 'Repeatedly applying Theorem 1.3 with $b = 7$ peels off the base-$7$ digits from right ($a_0 = 3$) to left ($a_3 = 5$).',
        isKeyManipulation: true,
        tag: 'pv-2026',
        chips: [{ text: '$2026 = (5623)_7$', tone: 'gold', tag: 'pv-2026' }],
      },
      {
        label: '3. Polynomial Check & Standard Bases',
        math: [
          '5 \\cdot 343 + 6 \\cdot 49 + 2 \\cdot 7 + 3 = 1715 + 294 + 14 + 3 = 2026',
        ],
        note: 'Binary ($b = 2$) decomposes every positive integer uniquely as a sum of distinct powers of $2$; hexadecimal ($b = 16$) uses digits $0\\text{–}9$ and $A\\text{–}F$.',
        tag: 'pv-check',
        chips: [{ text: '$b = 2 \\Rightarrow \\text{distinct } 2^i$', tone: 'green', tag: 'pv-check' }],
      },
    ],
    takeaway:
      'Always read repeated-division remainders from bottom to top, and never forget the leading-digit restriction $a_k \\neq 0$ in counting problems.',
    pitfall:
      'Forgetting $a_{k-1} \\neq 0$ in a $k$-digit base-$b$ integer causes overcounting unless leading-zero strings are subtracted explicitly.',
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
    source: 'Burton / ISI UGA Benchmark',
    priority: 'essential',
    page: 100,
    statement:
      'For any integer base $b > 1$ and any positive integer $N$, let $D_b(N)$ denote the number of digits in the base-$b$ expansion of $N$. Then: (a) $D_b(N) = \\lfloor \\log_b N \\rfloor + 1$; (b) for any fixed integer $a \\ge 2$, $\\lim_{n \\to \\infty} \\frac{D_b(a^n)}{n} = \\log_b a$.',
    keyIdea:
      'Taking $\\log_b$ of the exact bracket $b^k \\le N < b^{k+1}$ gives $k = \\lfloor \\log_b N \\rfloor$, and sandwiching $\\lfloor n \\log_b a \\rfloor + 1$ between $n \\log_b a$ and $n \\log_b a + 1$ invokes the Squeeze Theorem.',
    steps: [
      {
        label: '1. Exact Logarithm Bracket for k + 1 Digits',
        math: [
          'D_b(N) = k + 1 \\iff b^k \\le N < b^{k+1} \\iff k \\le \\log_b N < k + 1',
          'k = \\lfloor \\log_b N \\rfloor \\implies D_b(N) = \\lfloor \\log_b N \\rfloor + 1',
        ],
        note: 'Because $x \\mapsto \\log_b x$ is strictly increasing for $b > 1$, the exact power-of-$b$ bracket translates directly into the floor function.',
        isKeyManipulation: true,
        tag: 'dc-floor',
        chips: [{ text: '$D_b(N) = \\lfloor \\log_b N \\rfloor + 1$', tone: 'gold', tag: 'dc-floor' }],
      },
      {
        label: '2. Sandwich Inequality for Digit Count of a^n',
        math: [
          'D_b(a^n) = \\lfloor n \\log_b a \\rfloor + 1',
          'x - 1 < \\lfloor x \\rfloor \\le x \\implies n \\log_b a < D_b(a^n) \\le n \\log_b a + 1',
        ],
        note: 'Applying the universal floor inequality $x - 1 < \\lfloor x \\rfloor \\le x$ to $x = n \\log_b a$ traps $D_b(a^n)$ inside an interval of width $1$.',
        tag: 'dc-sand',
        chips: [{ text: '$n\\log_b a < D_b(a^n) \\le n\\log_b a + 1$', tone: 'blue', tag: 'dc-sand' }],
      },
      {
        label: '3. Divide by n and Apply the Squeeze Theorem',
        math: [
          '\\log_b a < \\frac{D_b(a^n)}{n} \\le \\log_b a + \\frac{1}{n} \\implies \\lim_{n \\to \\infty} \\frac{D_b(a^n)}{n} = \\log_b a',
        ],
        note: 'As $n \\to \\infty$, the error term $1/n \\to 0$, locking the asymptotic digit-growth rate to $\\log_b a$.',
        isKeyManipulation: true,
        tag: 'dc-lim',
        chips: [{ text: '$D_b(a^n)/n \\to \\log_b a$', tone: 'green', tag: 'dc-lim' }],
      },
    ],
    takeaway:
      'Always use $D_b(N) = \\lfloor \\log_b N \\rfloor + 1$ for exact digit counts and replace $D_b(a^n)/n$ directly with $\\log_b a$ in asymptotic limits (used directly in ISI UGA 2018 Q18 and ISI UGB 2023 Q1).',
    pitfall:
      'Off-by-One Trap: never write $\\lceil \\log_b N \\rceil$! At exact powers of $b$ such as $N = 100 = 10^2$, $\\lfloor \\log_{10} 100 \\rfloor + 1 = 3$ digits, whereas $\\lceil \\log_{10} 100 \\rceil = 2$ undercounts by $1$.',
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
    source: 'Real Analysis & Base Systems',
    page: 101,
    statement:
      'Let $b > 1$ be an integer and $x > 0$ be a real number. A **base-$b$ radix expansion** of $x$ is a series $x = \\sum_{i=-\\infty}^{k} a_i b^i = (a_k a_{k-1} \\dots a_0 . a_{-1} a_{-2} a_{-3} \\dots)_b$, where $\\sum_{i=0}^k a_i b^i$ is a base-$b$ integer and $a_{-j} \\in \\{0, 1, \\dots, b - 1\\}$ ($j \\ge 1$). The expansion is **terminating** if $a_{-j} = 0$ for all sufficiently large $j$, and **eventually periodic** (with preperiod $t \\ge 0$ and period $L \\ge 1$) if $a_{-(j+L)} = a_{-j}$ for all $j > t$.',
    keyIdea:
      'Extending positional notation to negative powers $b^{-j}$ encodes every positive real number as an integer part plus a fractional series in $[0, 1]$, cleanly separating terminating, purely periodic, and mixed periodic expansions.',
    steps: [
      {
        label: '1. Integer Part + Negative-Power Fractional Series',
        math: [
          'x = \\underbrace{\\sum_{i=0}^{k} a_i b^i}_{\\text{integer part}} + \\underbrace{\\sum_{j=1}^{\\infty} a_{-j} b^{-j}}_{\\text{fractional tail } \\in [0, 1]}',
        ],
        note: 'Because $0 \\le a_{-j} \\le b - 1$, the geometric series comparison $\\sum_{j=1}^{\\infty} (b-1) b^{-j} = 1$ guarantees absolute convergence for every digit sequence.',
        tag: 'rad-ser',
        chips: [{ text: '$\\sum_{j=1}^{\\infty} (b-1)b^{-j} = 1$', tone: 'blue', tag: 'rad-ser' }],
      },
      {
        label: '2. Terminating vs. Eventually Periodic Tails',
        math: [
          '\\text{Terminating: } \\exists\\, N,\\; a_{-j} = 0 \\; (\\forall j > N)',
          '\\text{Eventually periodic: } \\exists\\, t \\ge 0,\\; L \\ge 1,\\; a_{-(j+L)} = a_{-j} \\; (\\forall j > t)',
        ],
        note: 'Every terminating expansion is already eventually periodic with period $L = 1$ (since it repeats the digit $0$ forever after its last nonzero digit), while $t = 0$ marks a purely periodic expansion with no leading tail.',
        isKeyManipulation: true,
        tag: 'rad-per',
        chips: [{ text: 'preperiod $t$, period $L$', tone: 'gold', tag: 'rad-per' }],
      },
      {
        label: '3. Overbar Notation for Repeating Blocks',
        math: [
          '\\frac{7}{60} = 0.11\\overline{6} \\quad (t = 2,\\; L = 1), \\qquad \\frac{1}{7} = (0.\\overline{001})_2 \\quad (t = 0,\\; L = 3)',
        ],
        note: 'The overbar marks the minimal repeating block of length $L$ starting immediately after the $t$ preperiod digits.',
        tag: 'rad-bar',
        chips: [{ text: '$1/7 = (0.\\overline{001})_2$', tone: 'green', tag: 'rad-bar' }],
      },
    ],
    takeaway:
      'Every radix tail is a bounded geometric series; its preperiod $t$ and period $L$ depend solely on how the reduced denominator $q$ splits relative to the base $b$.',
  },
  {
    id: 'thm-3.5',
    chapter: 3,
    badge: 'Thm 3.5',
    title: 'Existence, Quasi-Uniqueness & Rational Periodicity',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Burton §4.3 & Formal Analysis',
    priority: 'both',
    page: 101,
    statement:
      'Let $b > 1$ be an integer and $x > 0$ be a real number. (a) **Existence**: Every $x > 0$ possesses a base-$b$ radix expansion with integer part $\\lfloor x \\rfloor$ and fractional digits generated from $r_0 = \\{x\\}$ by $a_{-j} = \\lfloor b r_{j-1} \\rfloor$, $r_j = \\{b r_{j-1}\\} = b r_{j-1} - a_{-j} \\in [0, 1)$ ($j = 1, 2, \\dots$). (b) **Uniqueness vs. $b$-adic Ambiguity**: The expansion of $x$ is unique unless $x = m / b^t$ for some $t \\in \\mathbb{Z}_{\\ge 0}$ and $m \\in \\mathbb{Z}_{>0}$, in which case $x$ has exactly two expansions: terminating at a last nonzero digit $a_s > 0$ followed by $0, 0, \\dots$, and non-terminating replacing $a_s$ by $a_s - 1$ followed by an infinite tail of $(b - 1)$\'s. (c) **Rationality and Exact Period Lengths**: $x > 0$ has an eventually periodic base-$b$ expansion iff $x \\in \\mathbb{Q}$. If $\\{x\\} = 0$ ($x \\in \\mathbb{Z}_{>0}$), the fractional part terminates immediately with $q = 1$; otherwise write $\\{x\\} = p/q$ in lowest terms ($\\gcd(p, q) = 1$, $0 < p < q$) and factor $q = q_0 q_1$ where every prime divisor of $q_0$ divides $b$ and $\\gcd(q_1, b) = 1$: the expansion terminates iff $q_1 = 1$; if $q_1 > 1$, the minimal preperiod is the least $t \\ge 0$ with $q_0 \\mid b^t$, and the minimal period length is $L = \\operatorname{ord}_{q_1}(b)$, the least positive integer $L$ such that $q_1 \\mid (b^L - 1)$.',
    keyIdea:
      'Greedy multiplication $r_j = \\{b r_{j-1}\\}$ never produces an all-$(b-1)$ tail; uniqueness fails solely when equality saturates $\\sum (b-1)b^{-j} = 1$; and for $p/q$, the remainders $r_j = (b^j p \\bmod q)/q$ repeat with exact preperiod $\\min\\{t : q_0 \\mid b^t\\}$ and exact period $\\operatorname{ord}_{q_1}(b)$.',
    whyItWorks:
      'Long division of $p/q$ in base $b$ can produce at most $q$ possible remainders, so by Pigeonhole a remainder MUST repeat, locking the digits into a loop forever (just like $1/7 = 0.\\overline{142857}$).',
    steps: [
      {
        label: '1. Greedy Extraction & Convergence to {x}',
        math: [
          'r_0 = \\frac{a_{-1} + r_1}{b} = \\frac{a_{-1}}{b} + \\frac{a_{-2}}{b^2} + \\dots + \\frac{a_{-j}}{b^j} + \\frac{r_j}{b^j}',
          '0 \\le r_0 - \\sum_{i=1}^{j} a_{-i} b^{-i} = r_j b^{-j} < b^{-j} \\to 0 \\quad (j \\to \\infty)',
        ],
        note: 'Because $0 \\le r_{j-1} < 1$, we get $a_{-j} \\in \\{0, \\dots, b - 1\\}$. Moreover, this greedy algorithm never produces an infinite tail of $(b-1)$\'s, since that would force $r_t = \\sum_{j=1}^{\\infty} (b-1)b^{-j} = 1$, contradicting $r_t < 1$.',
        tag: 'rad-exist',
        chips: [{ text: '$r_j b^{-j} < b^{-j} \\to 0$', tone: 'blue', tag: 'rad-exist' }],
      },
      {
        label: '2. Saturation of Tail Bound Forces b-adic Dual Expansions',
        math: [
          '1 \\le a_s - c_s = \\sum_{j=1}^{\\infty} (c_{s-j} - a_{s-j}) b^{-j} \\le \\sum_{j=1}^{\\infty} (b - 1) b^{-j} = 1',
        ],
        note: 'Pad the shorter integer part with leading zeros and pick the largest differing index $s$ (assuming $a_s > c_s$): equality must hold at EVERY term, giving $a_s - c_s = 1$, $c_{s-j} = b - 1$, and $a_{s-j} = 0$ for all $j \\ge 1$, making $x = m / b^{\\max(0, -s)}$ a positive $b$-adic rational.',
        isKeyManipulation: true,
        tag: 'rad-dual',
        chips: [{ text: '$a_s - c_s = 1$, tail of $(b-1)$\'s', tone: 'gold', tag: 'rad-dual' }],
      },
      {
        label: '3. Periodicity Implies Rationality via Geometric Tail',
        math: [
          '\\{x\\} = \\frac{A}{b^t} + \\frac{B}{b^t (b^L - 1)} \\in \\mathbb{Q}, \\qquad A = \\sum_{j=1}^{t} a_{-j} b^{t-j}, \\quad B = \\sum_{j=1}^{L} a_{-(t+j)} b^{L-j}',
        ],
        note: 'Any eventually periodic expansion sums to a ratio of integers, so $x = \\lfloor x \\rfloor + \\{x\\} \\in \\mathbb{Q}$.',
        tag: 'rad-geom',
        chips: [{ text: '$\\{x\\} = \\frac{A}{b^t} + \\frac{B}{b^t(b^L - 1)}$', tone: 'green', tag: 'rad-geom' }],
      },
      {
        label: '4. Split q = q₀q₁ & Pigeonhole Order Mod q₁',
        math: [
          'q = q_0 q_1 \\quad (p \\mid q_0 \\Rightarrow p \\mid b,\\; \\gcd(q_1, b) = 1), \\qquad r_j = \\frac{p_j}{q},\\; p_j \\equiv b^j p \\pmod{q}',
          'q_1 \\mid (b^v - b^u) = b^u(b^{v-u} - 1) \\implies q_1 \\mid (b^{v-u} - 1) \\implies L = \\operatorname{ord}_{q_1}(b) \\text{ exists}',
        ],
        note: 'If $q_1 = 1$, then $q = q_0 \\mid b^t$ for $t = \\max_{u \\text{ prime},\\; u \\mid q_0} \\lceil v_u(q_0)/v_u(b) \\rceil$ ($0$ if $q_0 = 1$) gives $r_t = 0$ (terminating). If $q_1 > 1$, Pigeonhole on $1, b, \\dots, b^{q_1}$ modulo $q_1$ plus Euclid\'s Lemma guarantees a least positive $L = \\operatorname{ord}_{q_1}(b)$.',
        isKeyManipulation: true,
        tag: 'rad-ord',
        chips: [{ text: '$L = \\operatorname{ord}_{q_1}(b)$', tone: 'violet', tag: 'rad-ord' }],
      },
      {
        label: '5. Exact Minimal Preperiod t and Minimal Period L',
        math: [
          'a_{-(j+L\')} = a_{-j} \\;(\\forall j > t\') \\iff r_{j+L\'} = \\sum_{i=1}^\\infty a_{-(j+L\'+i)} b^{-i} = r_j \\;(\\forall j \\ge t\')',
          'r_{j+L\'} = r_j \\iff q_0 q_1 \\mid b^j (b^{L\'} - 1) p \\iff q_1 \\mid (b^{L\'} - 1) \\quad (j \\ge t)',
        ],
        note: 'Forward: $r_{j+L\'} = r_j$ forces $a_{-(j+1)} = \\lfloor b r_j \\rfloor$ to repeat. Conversely, if $a_{-(j+L\')} = a_{-j}$ for all $j > t\'$, then the tail series $r_j = \\sum_{i=1}^\\infty a_{-(j+i)} b^{-i}$ are term-for-term identical at $j$ and $j + L\'$, forcing $r_{j+L\'} = r_j$ for all $j \\ge t\'$. For $j \\ge t$, $q_0 \\mid b^j$ and $\\gcd(p, q) = \\gcd(b^j, q_1) = 1$ give minimal period $L = \\operatorname{ord}_{q_1}(b)$; at $j = t - 1$ ($t \\ge 1$), $q_0 \\mid b^{t-1+L}$ while $q_0 \\nmid b^{t-1}$ forces $r_{t-1} \\neq r_{t-1+L}$, locking $t$ minimal.',
        tag: 'rad-min',
        chips: [{ text: '$q_0 \\mid b^t,\\; q_1 \\mid (b^L - 1)$', tone: 'gold', tag: 'rad-min' }],
      },
    ],
    takeaway:
      'Factor any reduced denominator as $q = q_0 q_1$ ($b$-smooth part $q_0$ times $b$-coprime part $q_1$): the expansion terminates iff $q_1 = 1$, has minimal preperiod $t = \\min\\{t : q_0 \\mid b^t\\}$, and has exact period $L = \\operatorname{ord}_{q_1}(b)$.',
    pitfall:
      'Never forget that $b$-adic rationals $m/b^t$ have TWO valid expansions (terminating vs. infinite tail of $(b-1)$\'s), always check both when an exam question asks about digits (as in Problem L2.9).',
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
    keyIdea:
      'In (a), expand the exponent $110$ in base $2$ and compute only successive squares modulo $131$ using balanced negative residues; in (b), split each reduced denominator $q = q_0 q_1$ into its $b$-smooth part $q_0$ and $b$-coprime part $q_1$ via Theorem 3.5(c).',
    steps: [
      {
        label: '1. Binary Expansion of Exponent 110 & Successive Squares mod 131',
        math: [
          '110 = 64 + 32 + 8 + 4 + 2 = (1101110)_2',
          '5^2 \\equiv 25, \\quad 5^4 \\equiv 625 \\equiv 101 \\equiv -30, \\quad 5^8 \\equiv (-30)^2 = 900 \\equiv 114 \\equiv -17 \\pmod{131}',
          '5^{16} \\equiv (-17)^2 = 289 \\equiv 27, \\quad 5^{32} \\equiv 27^2 = 729 \\equiv 74, \\quad 5^{64} \\equiv 74^2 = 5476 \\equiv 105 \\pmod{131}',
        ],
        note: 'Switching to negative residues ($-30$ instead of $101$, $-17$ instead of $114$) keeps intermediate squares tiny and error-free.',
        isKeyManipulation: true,
        tag: 'binexp-sq',
        chips: [{ text: '$110 = (1101110)_2$', tone: 'gold', tag: 'binexp-sq' }],
      },
      {
        label: '2. Multiply the 1-Bit Powers Pairwise Modulo 131',
        math: [
          '5^{110} = 5^{64} \\cdot 5^{32} \\cdot 5^8 \\cdot 5^4 \\cdot 5^2 \\equiv 105 \\cdot 74 \\cdot 114 \\cdot 101 \\cdot 25 \\pmod{131}',
          '105 \\cdot 74 = 7770 \\equiv 41, \\quad 41 \\cdot 114 = 4674 \\equiv 89 \\equiv -42 \\pmod{131}',
          '(-42)(-30) = 1260 \\equiv 81, \\quad 81 \\cdot 25 = 2025 \\equiv 60 \\pmod{131}',
        ],
        note: 'Hence $5^{110}$ leaves remainder $60$ upon division by $131$, achieved in just $6$ squarings and $4$ multiplications.',
        tag: 'binexp-mul',
        chips: [{ text: '$5^{110} \\equiv 60 \\pmod{131}$', tone: 'green', tag: 'binexp-mul' }],
      },
      {
        label: '3. Period Analysis for 7/60 in Base 10 and 1/7 in Base 2',
        math: [
          '\\frac{7}{60} \\text{ (base 10): } 60 = (2^2 \\cdot 5) \\cdot 3 \\implies q_0 = 20,\\; q_1 = 3 \\implies t = 2,\\; L = \\operatorname{ord}_3(10) = 1',
          '\\frac{1}{7} \\text{ (base 2): } q_0 = 1,\\; q_1 = 7 \\implies t = 0,\\; 2^1=2,\\; 2^2=4,\\; 2^3 \\equiv 1 \\pmod 7 \\implies L = \\operatorname{ord}_7(2) = 3',
        ],
        note: 'Indeed $20 \\nmid 10$ while $20 \\mid 100$ gives $t = 2$ and $7/60 = 0.11\\overline{6}$; in base $2$, $t = 0$ and $L = 3$ matches $1/7 = (0.\\overline{001})_2$.',
        isKeyManipulation: true,
        tag: 'binexp-per',
        chips: [
          { text: '$7/60 = 0.11\\overline{6}$', tone: 'blue', tag: 'binexp-per' },
          { text: '$1/7 = (0.\\overline{001})_2$', tone: 'violet', tag: 'binexp-per' },
        ],
      },
    ],
    takeaway:
      'Two rapid algorithms powered by base-$b$ structure: (1) binary exponentiation computes $a^E \\bmod m$ in $O(\\log_2 E)$ squarings (switch to negative residues when $|r| > m/2$); (2) splitting $q = q_0 q_1$ immediately reads off the preperiod ($\\min\\{t : q_0 \\mid b^t\\}$) and period ($\\operatorname{ord}_{q_1}(b)$) of $p/q$ in base $b$.',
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
    source: 'Burton §4.3',
    page: 103,
    statement:
      'Let $P(x) = \\sum_{i=0}^k a_i x^i \\in \\mathbb{Z}[x]$ and let $N = (a_k a_{k-1} \\dots a_0)_b$ be the base-$b$ expansion of a positive integer $N$. For any modulus $m \\ge 1$: (a) **Polynomial Reduction Law**: If $m \\mid (u - v)$ (i.e., $u \\equiv v \\pmod{m}$), then $m \\mid (P(u) - P(v))$. (b) **Divisors of $b - 1$**: If $d \\mid (b - 1)$, then $N \\equiv \\sum_{i=0}^k a_i \\pmod{d}$. (c) **Divisors of $b + 1$**: If $d \\mid (b + 1)$, then $N \\equiv \\sum_{i=0}^k (-1)^i a_i \\pmod{d}$. (d) **Divisors of $b^r$**: If $d \\mid b^r$ for some $r \\ge 1$, then $N \\equiv \\sum_{i=0}^{\\min(k, r-1)} a_i b^i \\pmod{d}$; that is, $d \\mid N$ iff $d$ divides the integer formed by the last $r$ base-$b$ digits of $N$.',
    keyIdea:
      'Viewing $N = P(b)$ as an integer polynomial evaluated at $x = b$ yields every divisibility test in one line via $(u - v) \\mid (P(u) - P(v))$ at $v = 1$, $v = -1$, or $b^r \\equiv 0$.',
    steps: [
      {
        label: '1. Polynomial Reduction Law via (u - v) | (u^i - v^i)',
        math: [
          '(u - v) \\mid (u^i - v^i) \\quad (\\forall i \\ge 0) \\implies m \\mid \\sum_{i=0}^{k} a_i (u^i - v^i) = P(u) - P(v)',
        ],
        note: 'Since $m \\mid (u - v)$ divides every difference $u^i - v^i$ (Theorem 2.15(2)), linearity (Theorem 1.5(g)) gives $m \\mid (P(u) - P(v))$.',
        isKeyManipulation: true,
        tag: 'poly-law',
        chips: [{ text: '$m \\mid (u - v) \\Rightarrow m \\mid (P(u) - P(v))$', tone: 'gold', tag: 'poly-law' }],
      },
      {
        label: '2. Divisors of b - 1 and b + 1 (Set v = 1 and v = -1)',
        math: [
          'd \\mid (b - 1) \\implies N = P(b) \\equiv P(1) = \\sum_{i=0}^{k} a_i \\pmod{d}',
          'd \\mid (b + 1) \\implies N = P(b) \\equiv P(-1) = \\sum_{i=0}^{k} (-1)^i a_i \\pmod{d}',
        ],
        note: 'Evaluating $P(x)$ at $v = 1$ gives the digit sum; evaluating at $v = -1$ gives the alternating digit sum.',
        tag: 'poly-pm1',
        chips: [{ text: '$P(b) \\equiv P(\\pm 1) \\pmod{b \\mp 1}$', tone: 'blue', tag: 'poly-pm1' }],
      },
      {
        label: '3. Tail Truncation for Divisors of b^r',
        math: [
          'i \\ge r \\implies d \\mid b^r \\mid a_i b^i \\implies N \\equiv \\sum_{i=0}^{\\min(k, r-1)} a_i b^i \\pmod{d}',
        ],
        note: 'Every term with $i \\ge r$ vanishes modulo $d$, leaving only the integer formed by the last $r$ base-$b$ digits.',
        tag: 'poly-tail',
        chips: [{ text: '$d \\mid b^r \\Rightarrow \\text{last } r \\text{ digits}$', tone: 'green', tag: 'poly-tail' }],
      },
    ],
    takeaway:
      'All positional divisibility criteria in ANY base $b$ are instant consequences of $N = P(b)$: divisors of $b - 1$ read $P(1)$, divisors of $b + 1$ read $P(-1)$, and divisors of $b^r$ read the last $r$ digits.',
    relations: [
      { kind: 'requires', target: '2/thm-2.15' },
    ],
  },
  {
    id: 'thm-3.8',
    chapter: 3,
    badge: 'Thm 3.8',
    title: 'Decimal Block Divisibility Criteria (2^k, 5^k, 9, 11, 27, 37, 7, 13, 101)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'mod13-cycle',
    source: 'Burton §4.3',
    priority: 'essential',
    page: 104,
    bookFigure: 'Fig 3.1 · Period-6 Cycle of 10^k (mod 13) & 3-Digit Alternating Block Rule',
    statement:
      'Let $N = \\overline{a_h a_{h-1} \\dots a_0}$ be a positive decimal integer, with digit sum $S(N) = \\sum_{i=0}^h a_i$ and alternating digit sum $S_{\\text{alt}}(N) = \\sum_{i=0}^h (-1)^i a_i$. Let $B_0 = \\overline{a_2 a_1 a_0}, B_1 = \\overline{a_5 a_4 a_3}, \\dots$ be its $3$-digit blocks from right to left (padding leading zeros on the leftmost block), and let $C_0 = \\overline{a_1 a_0}, C_1 = \\overline{a_3 a_2}, \\dots$ be its $2$-digit blocks from right to left. Then: (a) $N \\equiv S(N) \\pmod 9$ and $N \\equiv S(N) \\pmod 3$; (b) $N \\equiv S_{\\text{alt}}(N) \\pmod{11}$; (c) **Rule of $1001 = 7 \\cdot 11 \\cdot 13$**: $N \\equiv B_0 - B_1 + B_2 - B_3 + \\dots \\pmod{1001}$; (d) **Rule of $999 = 27 \\cdot 37$**: $N \\equiv B_0 + B_1 + B_2 + \\dots \\pmod{999}$; (e) **Rules of $101$ and $99$**: $N \\equiv C_0 - C_1 + C_2 - \\dots \\pmod{101}$ and $N \\equiv C_0 + C_1 + C_2 + \\dots \\pmod{99}$; (f) **Powers of $2$ and $5$**: For $m \\in \\{2^k, 5^k\\}$, $m \\mid N$ iff $m$ divides the integer formed by the last $k$ digits of $N$.',
    keyIdea:
      'Grouping decimal digits into $r$-digit blocks simply switches from base $10$ to base $10^r$, applying Theorem 3.7 to $1001 = 7 \\cdot 11 \\cdot 13$, $999 = 27 \\cdot 37$, $101$, and $99$ simultaneously.',
    whyItWorks:
      'Every divisibility rule is just replacing $10$ by its tiny remainder: $10 \\equiv 1 \\pmod 9$ sums digits, $10 \\equiv -1 \\pmod{11}$ alternates signs, and $1000 \\equiv -1 \\pmod{1001}$ alternates 3-digit blocks for $7, 11,$ and $13$ all at once!',
    steps: [
      {
        label: '1. Base-10 Rules: Mod 9, Mod 3, Mod 11 & Powers of 2, 5',
        math: [
          'N \\equiv S(N) \\pmod{9} \\text{ and } \\pmod{3}, \\qquad N \\equiv S_{\\text{alt}}(N) \\pmod{11}',
          '2^k \\mid 10^k,\\; 5^k \\mid 10^k \\implies m \\mid N \\iff m \\mid \\overline{a_{k-1}\\dots a_0} \\quad (m \\in \\{2^k, 5^k\\})',
        ],
        note: 'Plugging $b = 10$ into the polynomial view explains all classic rules at once: $10^i \\equiv 1^i = 1 \\pmod 9$ sums the digits, $10^i \\equiv (-1)^i \\pmod{11}$ alternates signs, and $10^k$ kills everything past the last $k$ digits for $2^k$ and $5^k$.',
        tag: 'dec-b10',
        chips: [{ text: '$10 \\equiv 1 \\pmod 9,\\; 10 \\equiv -1 \\pmod{11}$', tone: 'blue', tag: 'dec-b10' }],
      },
      {
        label: '2. Base-1000 Rules: 1001 = 7·11·13 and 999 = 27·37',
        math: [
          'N = \\sum_{j \\ge 0} B_j (1000)^j \\equiv B_0 - B_1 + B_2 - \\dots \\pmod{1001 = 7 \\cdot 11 \\cdot 13}',
          'N = \\sum_{j \\ge 0} B_j (1000)^j \\equiv B_0 + B_1 + B_2 + \\dots \\pmod{999 = 27 \\cdot 37}',
        ],
        note: 'Switching to base $b = 1000$ turns $b + 1 = 1001 = 7 \\cdot 11 \\cdot 13$ into the alternating $3$-digit block rule and $b - 1 = 999 = 27 \\cdot 37$ into the plain $3$-digit block sum rule.',
        isKeyManipulation: true,
        tag: 'dec-1001',
        chips: [
          { text: '$1001 = 7 \\cdot 11 \\cdot 13$', tone: 'gold', tag: 'dec-1001' },
          { text: '$999 = 27 \\cdot 37$', tone: 'violet', tag: 'dec-1001' },
        ],
      },
      {
        label: '3. Base-100 Rules: 101 and 99',
        math: [
          'N = \\sum_{j \\ge 0} C_j (100)^j \\equiv C_0 - C_1 + C_2 - \\dots \\pmod{101}',
          'N = \\sum_{j \\ge 0} C_j (100)^j \\equiv C_0 + C_1 + C_2 + \\dots \\pmod{99}',
        ],
        note: 'Switching to base $b = 100$ with $100 + 1 = 101$ and $100 - 1 = 99$ yields both $2$-digit block rules instantly.',
        tag: 'dec-100',
        chips: [{ text: '$100 \\equiv -1 \\pmod{101}$', tone: 'blue', tag: 'dec-100' }],
      },
      {
        label: '4. Speed Test on N = 123,456,789 Modulo 7, 13, 37',
        math: [
          'B_0 = 789,\\; B_1 = 456,\\; B_2 = 123 \\implies N \\equiv 789 - 456 + 123 = 456 \\pmod{1001}',
          '456 = 7 \\cdot 65 + 1 = 13 \\cdot 35 + 1 \\implies N \\equiv 1 \\pmod{7} \\text{ and } N \\equiv 1 \\pmod{13}',
          'N \\equiv 789 + 456 + 123 = 1368 = 37 \\cdot 36 + 36 \\equiv -1 \\pmod{37}',
        ],
        note: 'Three seconds of mental arithmetic reveals $N \\equiv 1 \\pmod{7}$, $N \\equiv 1 \\pmod{13}$, and $37 \\nmid N$ (while $37 \\mid (N + 1)$).',
        tag: 'dec-ex',
        chips: [{ text: '$B_0 - B_1 + B_2 = 456$', tone: 'green', tag: 'dec-ex' }],
      },
    ],
    takeaway:
      'Lock in $1001 = 7 \\cdot 11 \\cdot 13$ (alternating $3$-digit blocks) and $999 = 27 \\cdot 37$ (plain $3$-digit block sums): they solve multi-prime divisibility tests in seconds.',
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
      'Every base-$b$ carry converts $b$ units in column $i$ into $1$ unit in column $i + 1$, dropping the digit sum by exactly $b - 1$; summing column equations gives (b), iterating gives (c), and exchanging sums in Legendre\'s formula gives (d).',
    steps: [
      {
        label: '1. Columnwise Addition & Carry Conservation',
        math: [
          'x_i + y_i + \\varepsilon_{i-1} = z_i + b \\varepsilon_i \\quad (\\varepsilon_{-1} = \\varepsilon_{k+1} = 0,\\; \\varepsilon_i \\in \\{0, 1\\})',
          'S_b(m) + S_b(n) + \\sum_{i=0}^{k} \\varepsilon_i = S_b(m + n) + b \\sum_{i=0}^{k} \\varepsilon_i',
        ],
        note: 'In every column $0 \\le i \\le k + 1$, $x_i + y_i + \\varepsilon_{i-1} < 2b$, so the carry $\\varepsilon_i \\in \\{0, 1\\}$. Summing over $i$ and setting $c_b(m, n) := \\sum_{i=0}^k \\varepsilon_i$ proves $S_b(m + n) = S_b(m) + S_b(n) - (b - 1)\\, c_b(m, n)$.',
        isKeyManipulation: true,
        tag: 'ds-carry',
        chips: [{ text: '$S_b(m+n) = S_b(m)+S_b(n)-(b-1)c_b(m,n)$', tone: 'gold', tag: 'ds-carry' }],
      },
      {
        label: '2. Subadditivity & Zero-Carry Equality Condition',
        math: [
          'c_b(m, n) \\ge 0 \\implies S_b(m + n) \\le S_b(m) + S_b(n), \\qquad \\text{equality} \\iff \\forall i,\\; \\varepsilon_i = 0',
        ],
        note: 'Every carry replaces $b$ units in one column with $1$ unit in the next, dropping the digit sum by an exact multiple of $b - 1$, which simultaneously explains $S_b(m + n) \\le S_b(m) + S_b(n)$ and $n \\equiv S_b(n) \\pmod{b - 1}$!',
        tag: 'ds-subadd',
        chips: [{ text: '$S_b(m+n) \\le S_b(m) + S_b(n)$', tone: 'blue', tag: 'ds-subadd' }],
      },
      {
        label: '3. Submultiplicativity Bounds via Repeated Addition',
        math: [
          'S_b(mn) = S_b(\\underbrace{n + \\dots + n}_{m}) \\le m S_b(n), \\qquad S_b(mn) \\le n S_b(m)',
          'S_b(mn) = S_b\\!\\left(\\sum_{i=0}^{h} m y_i b^i\\right) \\le \\sum_{i=0}^{h} S_b(m y_i) \\le \\sum_{i=0}^{h} y_i S_b(m) = S_b(m) S_b(n)',
        ],
        note: 'Appending base-$b$ zeros leaves the digit sum unchanged ($S_b(m y_i b^i) = S_b(m y_i)$), so subadditivity directly gives $S_b(mn) \\le S_b(m) S_b(n)$.',
        tag: 'ds-submul',
        chips: [{ text: '$S_b(mn) \\le S_b(m) S_b(n)$', tone: 'green', tag: 'ds-submul' }],
      },
      {
        label: '4. Legendre Prime-Base Valuation Formula',
        math: [
          'v_p(n!) = \\sum_{r=1}^{k} \\left\\lfloor \\frac{n}{p^r} \\right\\rfloor = \\sum_{r=1}^{k} \\sum_{i=r}^{k} a_i p^{i-r} = \\sum_{i=1}^{k} a_i \\sum_{r=1}^{i} p^{i-r}',
          'v_p(n!) = \\sum_{i=0}^{k} a_i \\frac{p^i - 1}{p - 1} = \\frac{n - S_p(n)}{p - 1}',
        ],
        note: 'Here $v_p(n!) = \\sum_{r \\ge 1} \\lfloor n/p^r \\rfloor$ (Legendre\'s formula, proved in Ch. 8) counts multiples of $p^r$ in $\\{1, \\dots, n\\}$; dividing $n = \\sum_{i=0}^k a_i p^i$ by $p^r$ drops the fractional tail $< 1$. Exchanging the order of summation evaluates $\\sum_{r=1}^i p^{i-r} = (p^i - 1)/(p - 1)$ cleanly.',
        isKeyManipulation: true,
        tag: 'ds-leg',
        chips: [{ text: '$v_p(n!) = \\frac{n - S_p(n)}{p - 1}$', tone: 'violet', tag: 'ds-leg' }],
      },
    ],
    takeaway:
      'Carry-tracking $S_b(m + n) = S_b(m) + S_b(n) - (b - 1)\\, c_b(m, n)$ controls digit sums under addition, submultiplicativity bounds $S(x)/S(2x) \\le 5$, and $v_p(n!) = (n - S_p(n))/(p - 1)$ unlocks Kummer\'s Theorem in Chapter 8.',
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
    source: 'Burton / Titu 104',
    page: 106,
    statement:
      'For $n \\in \\mathbb{Z}_{>0}$ and an integer base $b \\ge 2$, the $n$-th **base-$b$ repunit** is $R_n^{(b)} = (\\underbrace{11 \\dots 1}_{n \\text{ digits}})_b = \\sum_{j=0}^{n-1} b^j = \\frac{b^n - 1}{b - 1}$. In base $10$, we write simply $R_n = R_n^{(10)} = (10^n - 1)/9$ ($R_1 = 1, R_2 = 11, R_3 = 111, \\dots$). In base $2$, $R_n^{(2)} = 2^n - 1 = M_n$ is the $n$-th Mersenne number.',
    keyIdea:
      'Converting a string of $n$ ones into the closed geometric ratio $(b^n - 1)/(b - 1)$ immediately unlocks polynomial factorizations, GCD descent, and multiplicative order.',
    steps: [
      {
        label: '1. Closed Geometric Ratio Formula',
        math: [
          'R_n^{(b)} = \\sum_{j=0}^{n-1} b^j = \\frac{b^n - 1}{b - 1} \\qquad (b \\ge 2,\\; n \\ge 1)',
        ],
        note: 'Replacing the digit string with $(b^n - 1)/(b - 1)$ turns digit puzzles into exponential algebra.',
        isKeyManipulation: true,
        tag: 'rep-def',
        chips: [{ text: '$R_n^{(b)} = \\frac{b^n - 1}{b - 1}$', tone: 'gold', tag: 'rep-def' }],
      },
      {
        label: '2. Base-10 Repunits & Base-2 Mersenne Numbers',
        math: [
          'R_n = \\frac{10^n - 1}{9} \\; (1, 11, 111, 1111, \\dots), \\qquad R_n^{(2)} = 2^n - 1 = M_n',
        ],
        note: 'Every repdigit $\\overline{dd\\dots d}$ ($n$ digits) is simply $d \\cdot R_n$, and Mersenne numbers are literally base-$2$ repunits!',
        tag: 'rep-spec',
        chips: [{ text: '$\\overline{dd\\dots d} = d \\cdot R_n$', tone: 'blue', tag: 'rep-spec' }],
      },
      {
        label: '3. Base-b Block Factorization Identity',
        math: [
          'R_{km}^{(b)} = \\frac{b^{km} - 1}{b - 1} = \\frac{b^m - 1}{b - 1} \\sum_{j=0}^{k-1} b^{jm} = R_m^{(b)} \\cdot R_k^{(b^m)}',
        ],
        note: 'Concatenating $k$ blocks of $m$ ones factors cleanly as $R_m^{(b)}$ times a sparse power-of-$b^m$ sum (for example, $R_6 = 111 \\cdot 1001$).',
        tag: 'rep-blk',
        chips: [{ text: '$R_{km}^{(b)} = R_m^{(b)} \\sum_{j=0}^{k-1} b^{jm}$', tone: 'green', tag: 'rep-blk' }],
      },
    ],
    takeaway:
      'Whenever a problem features repunits or repdigits, rewrite $\\overline{dd\\dots d} = d(10^n - 1)/9$ immediately so polynomial factorizations and Lemma 3.11 take over.',
  },
  {
    id: 'lem-3.11',
    chapter: 3,
    badge: 'Lem 3.11',
    title: 'GCD and Divisibility Law for Repunits',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Titu 104',
    priority: 'essential',
    page: 106,
    statement:
      'Let $b \\ge 2$ be an integer and let $m, n \\in \\mathbb{Z}_{>0}$. Then: (a) $R_m^{(b)} \\mid R_n^{(b)}$ if and only if $m \\mid n$; (b) $\\gcd\\!\\left(R_m^{(b)}, R_n^{(b)}\\right) = R_{\\gcd(m, n)}^{(b)}$. In particular, for decimal repunits, $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$.',
    keyIdea:
      'Scale $\\gcd(R_m^{(b)}, R_n^{(b)})$ by $b - 1$ to invoke Lemma 1.17 ($\\gcd(b^m - 1, b^n - 1) = b^{\\gcd(m,n)} - 1$), then derive the divisibility equivalence (a) from strict monotonicity of $t \\mapsto R_t^{(b)}$.',
    steps: [
      {
        label: '1. Scale by (b - 1) and Apply Lemma 1.17',
        math: [
          '(b - 1)\\gcd\\!\\left(R_m^{(b)}, R_n^{(b)}\\right) = \\gcd(b^m - 1,\\; b^n - 1) = b^{\\gcd(m, n)} - 1 = (b - 1) R_{\\gcd(m, n)}^{(b)}',
        ],
        note: 'Using the scaling law (Theorem 1.11) with $k = b - 1 > 0$ and Euclidean exponent descent (Lemma 1.17) reduces the GCD directly to $b^{\\gcd(m,n)} - 1$.',
        isKeyManipulation: true,
        tag: 'rgcd-scale',
        chips: [{ text: '$\\gcd(b^m - 1, b^n - 1) = b^{\\gcd(m,n)} - 1$', tone: 'gold', tag: 'rgcd-scale' }],
      },
      {
        label: '2. Divide by (b - 1) to Prove Part (b)',
        math: [
          '\\gcd\\!\\left(R_m^{(b)},\\; R_n^{(b)}\\right) = R_{\\gcd(m, n)}^{(b)}, \\qquad \\gcd(R_m, R_n) = R_{\\gcd(m, n)}',
        ],
        note: 'Because every repunit is just $R_k = (b^k - 1)/(b - 1)$, factoring out the common denominator $b - 1 \\ge 1$ from $\\gcd(b^m - 1, b^n - 1) = b^{\\gcd(m,n)} - 1$ turns the exponential $\\gcd$ law directly into $\\gcd(R_m, R_n) = R_{\\gcd(m,n)}$!',
        tag: 'rgcd-b',
        chips: [{ text: '$\\gcd(R_m, R_n) = R_{\\gcd(m,n)}$', tone: 'green', tag: 'rgcd-b' }],
      },
      {
        label: '3. Derive Divisibility Equivalence (a) via Monotonicity',
        math: [
          'n = km \\implies R_n^{(b)} = R_m^{(b)} \\sum_{j=0}^{k-1} b^{jm} \\implies R_m^{(b)} \\mid R_n^{(b)}',
          'R_m^{(b)} \\mid R_n^{(b)} \\implies R_{\\gcd(m, n)}^{(b)} = \\gcd\\!\\left(R_m^{(b)}, R_n^{(b)}\\right) = R_m^{(b)} \\implies \\gcd(m, n) = m \\iff m \\mid n',
        ],
        note: 'Because $t \\mapsto R_t^{(b)}$ is strictly increasing on $\\mathbb{Z}_{>0}$, matching repunit values forces matching indices: $\\gcd(m, n) = m$.',
        tag: 'rgcd-a',
        chips: [{ text: '$R_m^{(b)} \\mid R_n^{(b)} \\iff m \\mid n$', tone: 'blue', tag: 'rgcd-a' }],
      },
    ],
    takeaway:
      'Repunits form a strong divisibility sequence: $\\gcd(R_m^{(b)}, R_n^{(b)}) = R_{\\gcd(m, n)}^{(b)}$ and $R_m^{(b)} \\mid R_n^{(b)} \\iff m \\mid n$; instantly yielding pairwise coprime repunits $R_{p_k}$ (Problem L3.2) and $13 \\mid R_6 \\mid R_{48}$ (Problem L2.7).',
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
    source: 'Titu 104 / Olympiad Core',
    priority: 'essential',
    page: 107,
    bookFigure: 'Fig 3.2 · Place-Value Block Factorization xyxyxy = 10101 · xy',
    statement:
      'Let $p$ be a prime and $n \\in \\mathbb{Z}_{>0}$. (a) Neither $2$ nor $5$ divides any $R_n$. (b) For $p = 3$ and any $a \\ge 1$, $3^a \\mid R_n$ if and only if $3^a \\mid n$ (in fact $v_3(R_n) = v_3(n)$). (c) For any prime $p \\notin \\{2, 3, 5\\}$, $p \\mid R_n$ if and only if $\\operatorname{ord}_p(10) \\mid n$. More generally, every integer $k \\in \\mathbb{Z}_{>0}$ with $\\gcd(k, 10) = 1$ divides infinitely many decimal repunits (for instance, $k \\mid R_{mL}$ for every $m \\ge 1$, where $L = \\operatorname{ord}_{9k}(10)$, and in particular $k \\mid R_{\\varphi(9k)}$ via Euler\'s Theorem in Chapter 5).',
    keyIdea:
      'For $p = 3$, induct on $R_{3^{a+1}}/R_{3^a} = x^2 + x + 1 = 3(1 + 9t + 27t^2)$ (exact $v_3 = 1$ gain at each step); for $p \\notin \\{2, 3, 5\\}$, $p \\mid R_n \\iff p \\mid (10^n - 1) \\iff \\operatorname{ord}_p(10) \\mid n$.',
    steps: [
      {
        label: '1. Exclusion of 2 and 5',
        math: [
          'R_n = 10 R_{n-1} + 1 \\equiv 1 \\pmod{10} \\implies \\gcd(R_n, 10) = 1',
        ],
        note: 'Because $R_n = 11\\dots 1$ always ends in the units digit $1$, it is never even and never ends in $0$ or $5$; immediately ruling out $2$ and $5$ before we apply Euler/Fermat to every other prime $p$.',
        tag: 'rpr-25',
        chips: [{ text: '$\\gcd(R_n, 10) = 1$', tone: 'blue', tag: 'rpr-25' }],
      },
      {
        label: '2. Exact 3-adic Lifting by Induction',
        math: [
          'R_1 = 1 \\implies v_3(R_{3^0}) = 0; \\qquad R_3 = 111 = 3 \\cdot 37 \\implies v_3(R_3) = 1',
          'x = 10^{3^a} = 1 + 9t \\implies \\frac{R_{3^{a+1}}}{R_{3^a}} = x^2 + x + 1 = 3(1 + 9t + 27t^2) \\implies v_3(x^2 + x + 1) = 1',
        ],
        note: 'Base cases $a = 0$ ($R_1 = 1$) and $a = 1$ ($R_3 = 111$) hold directly. For $a \\ge 1$, $9 \\mid (10^{3^a} - 1)$ writes $x = 1 + 9t$, giving $3 \\nmid (1 + 9t + 27t^2)$, so each tripling of the index adds EXACTLY $1$ to $v_3$, proving $v_3(R_{3^a}) = a$ for all $a \\ge 0$.',
        isKeyManipulation: true,
        tag: 'rpr-v3ind',
        chips: [{ text: '$x^2 + x + 1 = 3(1 + 9t + 27t^2)$', tone: 'gold', tag: 'rpr-v3ind' }],
      },
      {
        label: '3. General 3-adic Valuation Identity',
        math: [
          'n = 3^c u \\; (3 \\nmid u), \\quad y = 10^{3^c} \\equiv 1 \\pmod 3 \\implies R_n = R_{3^c} \\sum_{j=0}^{u-1} y^j',
          '\\sum_{j=0}^{u-1} y^j \\equiv u \\not\\equiv 0 \\pmod 3 \\implies v_3(R_n) = v_3(R_{3^c}) = c = v_3(n)',
        ],
        note: 'Hence $3^a \\mid R_n \\iff a \\le c \\iff 3^a \\mid n$ (a concrete preview of Lifting the Exponent in Chapter 8).',
        tag: 'rpr-v3all',
        chips: [{ text: '$v_3(R_n) = v_3(n)$', tone: 'green', tag: 'rpr-v3all' }],
      },
      {
        label: '4. Order Criterion for p not in {2, 3, 5} & General Coprime k',
        math: [
          '\\gcd(p, 9) = 1 \\implies p \\mid R_n \\iff p \\mid (10^n - 1), \\qquad n = qL + r \\; (0 \\le r < L = \\operatorname{ord}_p(10))',
          '10^n - 1 = 10^r(10^{qL} - 1) + (10^r - 1) \\implies p \\mid (10^r - 1) \\iff r = 0 \\iff L \\mid n',
          '\\gcd(k, 10) = 1 \\implies \\gcd(9k, 10) = 1 \\implies L = \\operatorname{ord}_{9k}(10) \\text{ satisfies } k \\mid R_{mL} \\; (\\forall m \\ge 1)',
        ],
        note: 'Minimality of $L = \\operatorname{ord}_p(10) > 0$ forces $r = 0$. For any $k$ coprime to $10$, $9k$ is also coprime to $10$, so $9k \\mid (10^{mL} - 1)$ gives $k \\mid R_{mL}$ for every $m \\ge 1$.',
        isKeyManipulation: true,
        tag: 'rpr-ord',
        chips: [{ text: '$p \\mid R_n \\iff \\operatorname{ord}_p(10) \\mid n$', tone: 'violet', tag: 'rpr-ord' }],
      },
    ],
    takeaway:
      'Memorize all three decimal-repunit laws: $\\gcd(R_n, 10) = 1$, $v_3(R_n) = v_3(n)$, and every $k$ with $\\gcd(k, 10) = 1$ divides infinitely many repunits $R_{mL}$ where $L = \\operatorname{ord}_{9k}(10)$.',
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
    source: 'Titu Prop. 1.42',
    priority: 'essential',
    page: 108,
    bookFigure: 'Fig 3.3 · Factorial Base (Cantor) Branching Tree & Greedy Rational Termination',
    statement:
      'Every positive integer $N$ has a unique **factorial base expansion** $N = \\sum_{i=1}^{m} f_i \\cdot i! = f_1 \\cdot 1! + f_2 \\cdot 2! + \\dots + f_m \\cdot m!$, where each $f_i \\in \\mathbb{Z}$ satisfies $0 \\le f_i \\le i$ for $1 \\le i \\le m$, and $f_m > 0$.',
    keyIdea:
      'Pick the largest $m! \\le N$ and divide greedily (or divide successively by $2, 3, 4, \\dots$) for existence; uniqueness follows instantaneously from the telescoping maximum-tail identity $\\sum_{i=1}^{t} i \\cdot i! = (t + 1)! - 1 < (t + 1)!$.',
    steps: [
      {
        label: '1. Greedy Existence via Strong Induction',
        math: [
          'm! \\le N < (m + 1)!, \\qquad N = f_m \\cdot m! + r_m \\quad (0 \\le r_m < m!,\\; 1 \\le f_m \\le m)',
        ],
        note: 'Repeating on $r_m < m!$ down to $1!$ (or equivalently dividing $N$ successively by $2, 3, 4, \\dots$ to read remainders $f_1, f_2, f_3, \\dots$ from right to left) yields a valid expansion.',
        tag: 'fact-exist',
        chips: [{ text: '$m! \\le N < (m+1)!$', tone: 'blue', tag: 'fact-exist' }],
      },
      {
        label: '2. Telescoping Maximum-Tail Identity',
        math: [
          '\\sum_{i=1}^{t} i \\cdot i! = \\sum_{i=1}^{t} \\bigl((i + 1)! - i!\\bigr) = (t + 1)! - 1 < (t + 1)!',
        ],
        note: 'The maximum possible sum of all lower factorial digits $i \\le t$ is strictly $1$ less than the next basis weight $(t + 1)!$.',
        isKeyManipulation: true,
        tag: 'fact-tele',
        chips: [{ text: '$\\sum_{i=1}^t i \\cdot i! = (t+1)! - 1$', tone: 'gold', tag: 'fact-tele' }],
      },
      {
        label: '3. Uniqueness of Length m and Factorial Digits',
        math: [
          'm! \\le N < (m + 1)! \\; \\text{and} \\; h! \\le N < (h + 1)! \\implies m = h',
          'r! \\le (f_r - g_r) r! = \\sum_{i=1}^{r-1} (g_i - f_i) i! \\le \\sum_{i=1}^{r-1} i \\cdot i! = r! - 1 < r!',
        ],
        note: 'If two representations differ, let $r$ be the LARGEST index with $f_r > g_r$. Canceling $i > r$ produces the impossible inequality $r! \\le r! - 1$, forcing $f_i = g_i$ for all $i$. (Check: $15 = 2\\cdot 3! + 1\\cdot 2! + 1\\cdot 1!$.)',
        isKeyManipulation: true,
        tag: 'fact-uniq',
        chips: [{ text: '$r! \\le r! - 1$ (Contradiction)', tone: 'violet', tag: 'fact-uniq' }],
      },
    ],
    takeaway:
      'Memorize $\\sum_{i=1}^t i \\cdot i! = (t + 1)! - 1$: it simultaneously proves uniqueness of factorial base AND telescopes alternating factorial sums like WE 3.18 in one line.',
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
    source: 'Cantor Series / ISI UGB 2021 Q3',
    priority: 'essential',
    page: 108,
    bookFigure: 'Fig 3.3 · Factorial Base (Cantor) Branching Tree & Greedy Rational Termination',
    statement:
      'Every positive rational number $q \\in \\mathbb{Q}_{>0}$ can be expressed uniquely as a finite sum $q = a_1 + \\frac{a_2}{2!} + \\frac{a_3}{3!} + \\dots + \\frac{a_n}{n!}$, where $a_1 \\in \\mathbb{Z}_{\\ge 0}$, $a_k \\in \\mathbb{Z}$ satisfies $0 \\le a_k \\le k - 1$ for every $2 \\le k \\le n$, and either $n = 1$ (if $q \\in \\mathbb{Z}_{>0}$) or $a_n \\neq 0$ (if $q \\notin \\mathbb{Z}_{>0}$).',
    keyIdea:
      'Greedy extraction $a_k = \\lfloor k r_{k-1} \\rfloor$ terminates by step $v$ (for $q = u/v$) because multiplying by $v!$ forces $r_v \\in \\mathbb{Z} \\cap [0, 1) = \\{0\\}$; uniqueness follows from the telescoping tail bound $\\sum_{k=j}^N \\frac{k-1}{k!} = \\frac{1}{(j-1)!} - \\frac{1}{N!} < \\frac{1}{(j-1)!}$.',
    steps: [
      {
        label: '1. Greedy Recursion for q = u/v (v >= 2)',
        math: [
          'a_1 = \\lfloor q \\rfloor \\in \\mathbb{Z}_{\\ge 0}, \\qquad r_1 = q - a_1 \\in (0, 1)',
          'a_k = \\lfloor k r_{k-1} \\rfloor \\in \\{0, 1, \\dots, k - 1\\}, \\qquad r_k = k r_{k-1} - a_k \\in [0, 1) \\quad (k = 2, \\dots, v)',
        ],
        note: 'If $q \\in \\mathbb{Z}_{>0}$, take $n = 1, a_1 = q$. Otherwise, substituting $r_{k-1} = (a_k + r_k)/k$ telescopes to $q = a_1 + \\frac{a_2}{2!} + \\dots + \\frac{a_v}{v!} + \\frac{r_v}{v!}$.',
        tag: 'qfact-rec',
        chips: [{ text: '$a_k = \\lfloor k r_{k-1} \\rfloor$', tone: 'blue', tag: 'qfact-rec' }],
      },
      {
        label: '2. Guaranteed Finite Termination via v! Multiplication',
        math: [
          'v! q = (v - 1)! u \\in \\mathbb{Z}, \\qquad v!\\left(a_1 + \\sum_{k=2}^{v} \\frac{a_k}{k!}\\right) \\in \\mathbb{Z} \\implies r_v \\in \\mathbb{Z} \\cap [0, 1) \\implies r_v = 0',
        ],
        note: 'Because $v$ divides $v!$, multiplying the telescoped equation by $v!$ forces $r_v$ to be an integer in $[0, 1)$, hence $r_v = 0$! Truncating at the last nonzero $a_n$ yields the finite expansion (e.g., $\\frac{17}{24} = 0 + \\frac{1}{2!} + \\frac{1}{3!} + \\frac{1}{4!}$).',
        isKeyManipulation: true,
        tag: 'qfact-term',
        chips: [{ text: '$r_v \\in \\mathbb{Z} \\cap [0, 1) \\Rightarrow r_v = 0$', tone: 'gold', tag: 'qfact-term' }],
      },
      {
        label: '3. Telescoping Rational Tail Bound',
        math: [
          '0 \\le \\sum_{k=j}^{N} \\frac{a_k}{k!} \\le \\sum_{k=j}^{N} \\frac{k - 1}{k!} = \\sum_{k=j}^{N} \\left(\\frac{1}{(k - 1)!} - \\frac{1}{k!}\\right) = \\frac{1}{(j - 1)!} - \\frac{1}{N!} < \\frac{1}{(j - 1)!}',
        ],
        note: 'Pad two supposed expansions with trailing zeros to a common length $N \\ge 1$. For every $j \\ge 2$, both tails sit strictly below $1/(j - 1)!$.',
        isKeyManipulation: true,
        tag: 'qfact-tail',
        chips: [{ text: '$\\sum_{k=j}^N \\frac{k-1}{k!} < \\frac{1}{(j-1)!}$', tone: 'violet', tag: 'qfact-tail' }],
      },
      {
        label: '4. Floor Extraction Proves Term-by-Term Uniqueness',
        math: [
          'a_j + j! \\sum_{k=j+1}^{N} \\frac{a_k}{k!} = b_j + j! \\sum_{k=j+1}^{N} \\frac{b_k}{k!}',
          '0 \\le j! \\sum_{k=j+1}^{N} \\frac{a_k}{k!} < 1 \\implies a_j = b_j \\quad (\\forall j \\ge 1)',
        ],
        note: 'Applying Step 3 to the tail starting at $k = 2$ (i.e., $j = 1$ above) traps both tails in $[0, 1)$, forcing $a_1 = \\lfloor q \\rfloor = b_1$. Inductively canceling matched terms and multiplying by $j!$ traps both remaining sums strictly inside $[0, 1)$, so taking floors forces $a_j = b_j$, and banning trailing zeros makes $n$ unique.',
        tag: 'qfact-uniq',
        chips: [{ text: '$\\text{Multiply by } j! \\text{ and take floors}$', tone: 'green', tag: 'qfact-uniq' }],
      },
    ],
    takeaway:
      'Every positive rational terminates in factorial base with ZERO infinite periodicity, and the telescoping identity $\\frac{k-1}{k!} = \\frac{1}{(k-1)!} - \\frac{1}{k!}$ makes the ISI UGB 2021 Q3 uniqueness proof four lines long.',
  },
];
