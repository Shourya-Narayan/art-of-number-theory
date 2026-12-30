import type { ProofItemData } from './types';

export const CH07_THEORY_ITEMS: ProofItemData[] = [
  {
    id: 'def-7.1',
    chapter: 7,
    badge: 'Def 7.1',
    title: 'Floor, Ceiling, and Fractional Part',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 246,
    bookFigure: 'Fig 7.1 · Step-Function Anatomy of y = ⌊x⌋ and Sawtooth y = {x}',
    statement:
      'Let $x \\in \\mathbb{R}$ be any real number. (1) The **floor** (or greatest integer function) of $x$, denoted $\\lfloor x \\rfloor$ (and in many ISI papers by $[x]$), is the unique integer $n \\in \\mathbb{Z}$ satisfying $n \\le x < n + 1$ (equivalently, $x - 1 < n \\le x$). (2) The **ceiling** of $x$, denoted $\\lceil x \\rceil$, is the unique integer $m \\in \\mathbb{Z}$ satisfying $m - 1 < x \\le m$ (equivalently, $x \\le m < x + 1$). (3) The **fractional part** of $x$, denoted $\\{x\\}$, is the nonnegative residual $\\{x\\} := x - \\lfloor x \\rfloor \\in [0, 1)$. In particular, $x \\in \\mathbb{Z} \\iff \\lfloor x \\rfloor = \\lceil x \\rceil = x \\iff \\{x\\} = 0$, and whenever $x \\notin \\mathbb{Z}$, $\\lceil x \\rceil = \\lfloor x \\rfloor + 1$.',
    keyIdea:
      'Every real number decomposes uniquely as $x = \\lfloor x \\rfloor + \\{x\\}$ with integer anchor $\\lfloor x \\rfloor \\in \\mathbb{Z}$ stepping leftward on the number line and residual $\\{x\\} \\in [0, 1)$ measuring the rightward distance back to $x$.',
    steps: [
      {
        label: '1. Canonical split x = ⌊x⌋ + {x}',
        math: ['x = \\lfloor x \\rfloor + \\{x\\}, \\qquad \\lfloor x \\rfloor \\in \\mathbb{Z}, \\qquad 0 \\le \\{x\\} < 1'],
        note: 'Uniqueness of this decomposition is the foundational tool of Chapter 7: whenever an equation isolates $n + f = c$ with $n \\in \\mathbb{Z}$ and $f \\in [0, 1)$, we immediately read off $n = \\lfloor c \\rfloor$ and $f = \\{c\\}$.',
        isKeyManipulation: true,
        tag: 'canon-split',
        chips: [{ text: '$x = \\lfloor x \\rfloor + \\{x\\}$', tone: 'blue', tag: 'canon-split' }],
      },
      {
        label: '2. Defining inequalities for floor and ceiling',
        math: ['\\lfloor x \\rfloor \\le x < \\lfloor x \\rfloor + 1, \\qquad \\lceil x \\rceil - 1 < x \\le \\lceil x \\rceil'],
        note: 'If $x \\in \\mathbb{Z}$, then $\\lfloor x \\rfloor = \\lceil x \\rceil = x$ and $\\{x\\} = 0$. If $x \\notin \\mathbb{Z}$, then $\\lfloor x \\rfloor < x < \\lfloor x \\rfloor + 1$, forcing $\\lceil x \\rceil = \\lfloor x \\rfloor + 1$.',
        tag: 'def-ineq',
        chips: [{ text: '$x \\notin \\mathbb{Z} \\implies \\lceil x \\rceil = \\lfloor x \\rfloor + 1$', tone: 'green', tag: 'def-ineq' }],
      },
      {
        label: '3. Positive vs. negative arguments check',
        math: [
          'x = 3.7:\\; \\lfloor 3.7 \\rfloor = 3,\\; \\lceil 3.7 \\rceil = 4,\\; \\{3.7\\} = 0.7',
          'x = -1.5:\\; \\lfloor -1.5 \\rfloor = -2,\\; \\lceil -1.5 \\rceil = -1,\\; \\{-1.5\\} = 0.5 \\in [0, 1)',
        ],
        note: 'Because $-2 \\le -1.5 < -1$, stepping leftward lands at $-2$ (never $-1$), and $\\{-1.5\\} = -1.5 - (-2) = 0.5$ (never $-0.5$). Similarly $\\lfloor -\\pi \\rfloor = -4$ and $\\{-\\pi\\} = 4 - \\pi \\approx 0.8584$.',
        tag: 'neg-check',
        chips: [{ text: '$\\lfloor -1.5 \\rfloor = -2,\\; \\{-1.5\\} = 0.5$', tone: 'red', tag: 'neg-check' }],
      },
    ],
    takeaway:
      'Treat $\\lfloor x \\rfloor$ as rounding leftward to the greatest integer $\\le x$ (leaving integers fixed) and $\\{x\\} \\in [0, 1)$ as the nonnegative rightward offset back to $x$; this avoids sign errors on negative arguments.',
    pitfall:
      'On negative non-integers, floor rounds leftward while ceiling rounds rightward: $\\lfloor -4.5 \\rfloor = -5$ rather than $-4$, $\\lceil -4.5 \\rceil = -4$ rather than $-5$, and $\\{-4.5\\} = 0.5$ rather than $-0.5$.\n\nOverlooking negative roots loses valid solutions on equations such as $|2x - \\lfloor x \\rfloor| = 4$ (L2.4).',
  },
  {
    id: 'thm-7.2',
    chapter: 7,
    badge: 'Thm 7.2',
    title: 'Fundamental Arithmetic Properties of Floor and Ceiling',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 247,
    statement:
      'For all real numbers $x, y \\in \\mathbb{R}$ and every integer $n \\in \\mathbb{Z}$: (1) **Integer-Shift Invariance**: $\\lfloor x + n \\rfloor = \\lfloor x \\rfloor + n$, $\\lceil x + n \\rceil = \\lceil x \\rceil + n$, $\\{x + n\\} = \\{x\\}$; (2) **Reflection Identities**: $\\lfloor x \\rfloor + \\lfloor -x \\rfloor = 0$ if $x \\in \\mathbb{Z}$ and $-1$ if $x \\notin \\mathbb{Z}$; $\\{x\\} + \\{-x\\} = 0$ if $x \\in \\mathbb{Z}$ and $1$ if $x \\notin \\mathbb{Z}$; and $\\lceil x \\rceil = -\\lfloor -x \\rfloor$; (3) **Monotonicity**: $x \\le y \\implies \\lfloor x \\rfloor \\le \\lfloor y \\rfloor$ and $\\lceil x \\rceil \\le \\lceil y \\rceil$; (4) **Superadditivity of Floor / Subadditivity of Ceiling**: $\\lfloor x \\rfloor + \\lfloor y \\rfloor \\le \\lfloor x + y \\rfloor \\le \\lfloor x \\rfloor + \\lfloor y \\rfloor + 1$, $\\lceil x \\rceil + \\lceil y \\rceil - 1 \\le \\lceil x + y \\rceil \\le \\lceil x \\rceil + \\lceil y \\rceil$, and for $x, y \\ge 0$, $\\lfloor x \\rfloor \\lfloor y \\rfloor \\le \\lfloor xy \\rfloor$; (5) **Nearest-Integer Rounding**: $\\lfloor x + \\tfrac{1}{2} \\rfloor$ equals the integer closest to $x$ (rounding half-integers upward).',
    keyIdea:
      'Write $x = \\lfloor x \\rfloor + \\{x\\}$ and $y = \\lfloor y \\rfloor + \\{y\\}$: every arithmetic law follows immediately by tracking the residual sum $\\{x\\} + \\{y\\} \\in [0, 2)$ or reflection $1 - \\{x\\} \\in (0, 1)$.',
    steps: [
      {
        label: '1. Integer-shift invariance and reflection identities',
        math: [
          '\\lfloor x \\rfloor + n \\le x + n < \\lfloor x \\rfloor + n + 1 \\implies \\lfloor x + n \\rfloor = \\lfloor x \\rfloor + n, \\qquad \\{x + n\\} = \\{x\\}',
          '\\lceil x \\rceil - 1 < x \\le \\lceil x \\rceil \\iff -\\lceil x \\rceil \\le -x < -\\lceil x \\rceil + 1 \\iff \\lceil x \\rceil = -\\lfloor -x \\rfloor',
          'x \\notin \\mathbb{Z}:\\; -x = (-\\lfloor x \\rfloor - 1) + (1 - \\{x\\}) \\implies \\lfloor x \\rfloor + \\lfloor -x \\rfloor = -1,\\; \\{x\\} + \\{-x\\} = 1',
        ],
        note: 'Negating the defining inequality of $\\lceil x \\rceil$ proves $\\lceil x \\rceil = -\\lfloor -x \\rfloor$ on $\\mathbb{R}$. That yields $\\lceil x + n \\rceil = -\\lfloor -x - n \\rfloor = \\lceil x \\rceil + n$, while $\\{x + n\\} = (x + n) - (\\lfloor x \\rfloor + n) = \\{x\\}$.\n\nFor reflection, $x \\in \\mathbb{Z}$ gives $\\lfloor x \\rfloor + \\lfloor -x \\rfloor = 0$ and $\\{x\\} + \\{-x\\} = 0$. When $x \\notin \\mathbb{Z}$, we have $1 - \\{x\\} \\in (0, 1)$, so $\\lfloor -x \\rfloor = -\\lfloor x \\rfloor - 1$ and $\\{-x\\} = 1 - \\{x\\}$.',
        isKeyManipulation: true,
        tag: 'shift-reflect',
        chips: [
          { text: '$\\lfloor x + n \\rfloor = \\lfloor x \\rfloor + n$', tone: 'blue', tag: 'shift-reflect' },
          { text: '$\\lceil x \\rceil = -\\lfloor -x \\rfloor$', tone: 'gold', tag: 'shift-reflect' },
        ],
      },
      {
        label: '2. Monotonicity and superadditivity of floor',
        math: [
          'x \\le y \\implies \\lfloor x \\rfloor \\le x \\le y \\implies \\lfloor x \\rfloor \\le \\lfloor y \\rfloor',
          '\\lfloor x + y \\rfloor = \\lfloor x \\rfloor + \\lfloor y \\rfloor + \\lfloor \\{x\\} + \\{y\\} \\rfloor, \\qquad \\lfloor \\{x\\} + \\{y\\} \\rfloor \\in \\{0, 1\\}',
        ],
        note: 'For monotonicity, $\\lfloor x \\rfloor$ is an integer with $\\lfloor x \\rfloor \\le x \\le y$, so $\\lfloor x \\rfloor \\le \\lfloor y \\rfloor$ by definition of the greatest integer at most $y$; reflection then gives ceiling monotonicity.\n\nFor superadditivity, $0 \\le \\{x\\} + \\{y\\} < 2$ restricts the jump term $\\lfloor \\{x\\} + \\{y\\} \\rfloor$ to $0$ when $\\{x\\} + \\{y\\} < 1$ and $1$ when $\\{x\\} + \\{y\\} \\ge 1$. Applying this to $-x, -y$ via $\\lceil z \\rceil = -\\lfloor -z \\rfloor$ yields ceiling subadditivity.',
        isKeyManipulation: true,
        tag: 'superadd',
        chips: [{ text: '$\\lfloor x \\rfloor + \\lfloor y \\rfloor \\le \\lfloor x+y \\rfloor \\le \\lfloor x \\rfloor + \\lfloor y \\rfloor + 1$', tone: 'green', tag: 'superadd' }],
      },
      {
        label: '3. Nonnegative product inequality and nearest-integer rounding',
        math: [
          'x, y \\ge 0 \\implies xy = \\lfloor x \\rfloor \\lfloor y \\rfloor + \\lfloor x \\rfloor \\{y\\} + \\lfloor y \\rfloor \\{x\\} + \\{x\\}\\{y\\} \\ge \\lfloor x \\rfloor \\lfloor y \\rfloor \\implies \\lfloor xy \\rfloor \\ge \\lfloor x \\rfloor \\lfloor y \\rfloor',
          '\\left\\lfloor x + \\frac{1}{2} \\right\\rfloor = \\begin{cases} \\lfloor x \\rfloor & \\text{if } \\{x\\} < \\tfrac{1}{2}, \\\\ \\lfloor x \\rfloor + 1 & \\text{if } \\{x\\} \\ge \\tfrac{1}{2} \\end{cases}',
        ],
        note: 'For nearest-integer rounding, split $x = \\lfloor x \\rfloor + \\{x\\}$. If $\\{x\\} < \\tfrac{1}{2}$, then $x + \\tfrac{1}{2} < \\lfloor x \\rfloor + 1$ keeps $\\lfloor x \\rfloor$; if $\\{x\\} \\ge \\tfrac{1}{2}$, it rounds up to $\\lfloor x \\rfloor + 1$.\n\nKeep the nonnegativity condition in mind for products: at $x = y = -0.5$, we get $\\lfloor -0.5 \\rfloor \\lfloor -0.5 \\rfloor = (-1)(-1) = 1 > 0 = \\lfloor 0.25 \\rfloor$.',
        tag: 'prod-round',
        chips: [{ text: '$x,y \\ge 0 \\implies \\lfloor x \\rfloor \\lfloor y \\rfloor \\le \\lfloor xy \\rfloor$', tone: 'violet', tag: 'prod-round' }],
      },
    ],
    takeaway:
      'Keep two identities close at hand: reflection, $\\lfloor x \\rfloor + \\lfloor -x \\rfloor = -1$ for $x \\notin \\mathbb{Z}$, and superadditivity, $\\lfloor x + y \\rfloor = \\lfloor x \\rfloor + \\lfloor y \\rfloor + \\lfloor \\{x\\} + \\{y\\} \\rfloor$.\n\nTogether they drive Gauss’s Identity, Beatty’s Theorem, and USAMO 1981 (L3.3).',
    pitfall:
      'Never apply the product inequality $\\lfloor x \\rfloor \\lfloor y \\rfloor \\le \\lfloor xy \\rfloor$ to negative numbers ($x = y = -0.5$ gives $(-1)(-1) = 1 > 0 = \\lfloor 0.25 \\rfloor$), and do not write $\\lfloor x \\rfloor + \\lfloor -x \\rfloor = -1$ when $x \\in \\mathbb{Z}$ (integers yield $0$, not $-1$).',
    relations: [
      { kind: 'requires', target: '7/def-7.1' },
      { kind: 'motivates', target: '7/thm-7.12' },
    ],
  },
  {
    id: 'lem-7.3',
    chapter: 7,
    badge: 'Lem 7.3',
    title: 'Nesting Collapse and Counting Multiples in Intervals',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 248,
    statement:
      'Let $x \\in \\mathbb{R}$ and let $n \\in \\mathbb{Z}_{>0}$ be a positive integer. (1) **Nesting Collapse**: $\\left\\lfloor \\frac{\\lfloor x \\rfloor}{n} \\right\\rfloor = \\left\\lfloor \\frac{x}{n} \\right\\rfloor$ and $\\left\\lceil \\frac{\\lceil x \\rceil}{n} \\right\\rceil = \\left\\lceil \\frac{x}{n} \\right\\rceil$. (2) **Counting Integers and Multiples**: For any real numbers $u \\le v$, the half-open interval $(u, v]$ contains exactly $\\lfloor v \\rfloor - \\lfloor u \\rfloor$ integers. In particular, for any $x > 0$, there are $\\lfloor x/n \\rfloor$ positive multiples of $n$ not exceeding $x$; more generally, for any integers $a \\le b$, the number of integers in $\\{a, a+1, \\dots, b\\}$ divisible by $n$ is $\\left\\lfloor \\frac{b}{n} \\right\\rfloor - \\left\\lfloor \\frac{a - 1}{n} \\right\\rfloor$.',
    keyIdea:
      'Use the Universal Equivalence Principle ($k \\le \\lfloor x \\rfloor \\iff k \\le x$ for $k \\in \\mathbb{Z}$): multiplying by $n > 0$ keeps $kn \\in \\mathbb{Z}$, so the inner floor drops out cleanly, and counting integers in $(u, v]$ is simply $\\lfloor v \\rfloor - \\lfloor u \\rfloor$.',
    steps: [
      {
        label: '1. Universal Equivalence strips the inner floor',
        math: ['k = \\left\\lfloor \\frac{x}{n} \\right\\rfloor \\iff kn \\le x < (k+1)n \\iff kn \\le \\lfloor x \\rfloor < (k+1)n \\iff \\left\\lfloor \\frac{\\lfloor x \\rfloor}{n} \\right\\rfloor = k'],
        note: 'Because $kn$ and $(k + 1)n$ are both integers, we have $kn \\le x \\iff kn \\le \\lfloor x \\rfloor$ and $x < (k + 1)n \\iff \\lfloor x \\rfloor < (k + 1)n$.\n\nIndeed, an integer strictly below $(k + 1)n$ is at most $(k + 1)n - 1$, so $x < \\lfloor x \\rfloor + 1 \\le (k + 1)n$. Dividing by $n > 0$ then fixes $\\lfloor \\lfloor x \\rfloor / n \\rfloor = \\lfloor x/n \\rfloor$.',
        isKeyManipulation: true,
        tag: 'nest-floor',
        chips: [{ text: '$\\lfloor \\lfloor x \\rfloor / n \\rfloor = \\lfloor x / n \\rfloor$', tone: 'blue', tag: 'nest-floor' }],
      },
      {
        label: '2. Dual ceiling collapse via reflection',
        math: ['\\left\\lceil \\frac{\\lceil x \\rceil}{n} \\right\\rceil = -\\left\\lfloor \\frac{-\\lceil x \\rceil}{n} \\right\\rfloor = -\\left\\lfloor \\frac{\\lfloor -x \\rfloor}{n} \\right\\rfloor = -\\left\\lfloor \\frac{-x}{n} \\right\\rfloor = \\left\\lceil \\frac{x}{n} \\right\\rceil'],
        note: 'Applying $\\lceil x \\rceil = -\\lfloor -x \\rfloor$ (Thm 7.2(2)) converts ceiling nesting directly into floor nesting. The same universal equivalence also proves $\\lfloor \\sqrt{\\lfloor x \\rfloor} \\rfloor = \\lfloor \\sqrt{x} \\rfloor$ for all $x \\ge 0$.',
        tag: 'nest-ceil',
        chips: [{ text: '$\\lceil \\lceil x \\rceil / n \\rceil = \\lceil x / n \\rceil$', tone: 'green', tag: 'nest-ceil' }],
      },
      {
        label: '3. Counting integers in (u, v] and multiples in {a, …, b}',
        math: [
          'k \\in \\mathbb{Z} \\cap (u, v] \\iff \\lfloor u \\rfloor + 1 \\le k \\le \\lfloor v \\rfloor \\implies |\\mathbb{Z} \\cap (u, v]| = \\lfloor v \\rfloor - \\lfloor u \\rfloor',
          'a \\le kn \\le b \\iff \\frac{a-1}{n} < k \\le \\frac{b}{n} \\implies \\#\\{\\text{multiples}\\} = \\left\\lfloor \\frac{b}{n} \\right\\rfloor - \\left\\lfloor \\frac{a-1}{n} \\right\\rfloor',
        ],
        note: 'Because $a$ and $kn$ are integers, $a \\le kn \\iff a - 1 < kn$ holds for all integers $a \\le b$ (whether $n \\mid a$ or $a \\le 0$). Applying the $(u, v]$ formula to $((a - 1)/n, b/n]$ counts the multiples; for example, the multiples of $7$ in $\\{100, \\dots, 500\\}$ number $\\lfloor 500/7 \\rfloor - \\lfloor 99/7 \\rfloor = 71 - 14 = 57$.',
        isKeyManipulation: true,
        tag: 'count-mult',
        chips: [{ text: '$\\lfloor b/n \\rfloor - \\lfloor (a-1)/n \\rfloor$', tone: 'gold', tag: 'count-mult' }],
      },
    ],
    takeaway:
      'The equivalence $k \\le \\lfloor x \\rfloor \\iff k \\le x$ for $k \\in \\mathbb{Z}$ collapses $\\lfloor f(\\lfloor x \\rfloor) \\rfloor = \\lfloor f(x) \\rfloor$ whenever $f$ is continuous, strictly increasing, and satisfies $f^{-1}(\\mathbb{Z}) \\subseteq \\mathbb{Z}$.\n\nThis applies to $x/n$ on $\\mathbb{R}$ and $\\sqrt{x}$ on $[0, \\infty)$: by the Intermediate Value Theorem, any integer in $(f(\\lfloor x \\rfloor), f(x)]$ would force $f$ to hit an integer at a non-integer in $(\\lfloor x \\rfloor, x]$.',
    pitfall:
      'Counting multiples of $n$ in the closed range $\\{a, \\dots, b\\}$ as $\\lfloor b/n \\rfloor - \\lfloor a/n \\rfloor$ drops $a$ whenever $n \\mid a$; use $\\lfloor b/n \\rfloor - \\lfloor (a - 1)/n \\rfloor$ instead.\n\nKeep in mind as well that nesting collapse $\\lfloor \\lfloor x \\rfloor / r \\rfloor = \\lfloor x / r \\rfloor$ requires $r \\in \\mathbb{Z}_{>0}$: for $x = 3.6$ and $r = 1.8$, $\\lfloor 3/1.8 \\rfloor = 1 \\neq 2 = \\lfloor 3.6/1.8 \\rfloor$.',
  },
  {
    id: 'thm-7.4',
    chapter: 7,
    badge: 'Thm 7.4',
    title: "Legendre's Factorial Floor Sum via Nesting Collapse",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 249,
    statement:
      'Let $p$ be a prime and let $n \\in \\mathbb{Z}_{>0}$ be a positive integer. Then the $p$-adic valuation $v_p(n!)$ is given by the finite floor sum $v_p(n!) = \\sum_{k=1}^{\\infty} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor$, where the terms vanish once $p^k > n$ and satisfy the iterative nesting collapse $m_0 = n$, $m_k = \\left\\lfloor \\frac{m_{k-1}}{p} \\right\\rfloor = \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor$ ($k \\ge 1$).',
    keyIdea:
      'This is a pure floor-nesting derivation of Legendre’s formula: write each $v_p(j)$ as the indicator sum $\\sum_{k \\ge 1 : p^k \\mid j} 1$, swap the order of summation by Lem 7.3, and collapse successive quotients.\n\nThis prepares Chapter 8’s $p$-adic valuation theory and its base-$p$ digit-sum formula $(n - S_p(n))/(p - 1)$ (Thm 8.5).',
    steps: [
      {
        label: '1. Expand vₚ(n!) as a double sum of prime-power divisibility indicators',
        math: ['v_p(n!) = \\sum_{j=1}^n v_p(j) = \\sum_{j=1}^n \\sum_{\\substack{k \\ge 1 \\\\ p^k \\mid j}} 1'],
        note: 'By additivity of $v_p$ (Thm 2.13(1)), $v_p(n!) = \\sum_{j=1}^n v_p(j)$, and $v_p(j)$ is precisely the number of exponents $k \\ge 1$ such that $p^k \\mid j$.',
        tag: 'vp-expand',
        chips: [{ text: '$v_p(j) = \\sum_{k \\ge 1 : p^k \\mid j} 1$', tone: 'blue', tag: 'vp-expand' }],
      },
      {
        label: '2. Swap the order of summation via Lem 7.3(2)',
        math: ['v_p(n!) = \\sum_{k=1}^{\\infty} \\sum_{\\substack{1 \\le j \\le n \\\\ p^k \\mid j}} 1 = \\sum_{k=1}^{\\infty} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor'],
        note: 'For each fixed $k \\ge 1$, there are exactly $\\lfloor n / p^k \\rfloor$ integers in $\\{1, \\dots, n\\}$ divisible by $p^k$, and the terms become $0$ as soon as $p^k > n$.',
        isKeyManipulation: true,
        tag: 'legendre-sum',
        chips: [{ text: '$v_p(n!) = \\sum_{k \\ge 1} \\lfloor n/p^k \\rfloor$', tone: 'green', tag: 'legendre-sum' }],
      },
      {
        label: '3. Fast iterative computation via Nesting Collapse (Lem 7.3(1))',
        math: [
          'm_k := \\left\\lfloor \\frac{m_{k-1}}{p} \\right\\rfloor = \\left\\lfloor \\frac{\\lfloor n / p^{k-1} \\rfloor}{p} \\right\\rfloor = \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor',
          'v_5(100!) = \\lfloor 100/5 \\rfloor + \\lfloor 20/5 \\rfloor + \\lfloor 4/5 \\rfloor = 20 + 4 + 0 = 24',
        ],
        note: 'Instead of computing large powers $p^k$, divide repeatedly by $p$ and discard remainders. Since $v_2(100!) > v_5(100!) = 24$, this shows immediately that $100!$ ends in $24$ trailing zeros.',
        isKeyManipulation: true,
        tag: 'nest-iter',
        chips: [{ text: '$m_k = \\lfloor m_{k-1}/p \\rfloor$', tone: 'gold', tag: 'nest-iter' }],
      },
    ],
    takeaway:
      'Use the iterative quotient rule $m_k = \\lfloor m_{k-1}/p \\rfloor$ whenever computing $v_p(n!)$ by hand without expanding powers $p^k$; Chapter 8 (Thm 8.5) connects the same sum to the base-$p$ digit-sum identity $v_p(n!) = (n - S_p(n))/(p - 1)$ and Kummer’s carry theorem.',
    pitfall:
      'Never apply Legendre’s floor sum $\\sum_{k \\ge 1} \\lfloor n/p^k \\rfloor$ directly to a composite base such as $10$ or $6$: the formula requires $p$ to be prime.\n\nFor trailing zeros of $n!$, factor $10 = 2 \\cdot 5$ and compute $\\min(v_2(n!), v_5(n!)) = v_5(n!)$. For instance, $10!$ ends in $v_5(10!) = 2$ zeros, not $\\lfloor 10/10 \\rfloor = 1$.',
    relations: [
      { kind: 'requires', target: '7/lem-7.3' },
      { kind: 'motivates', target: '8/thm-8.5' },
    ],
  },
  {
    id: 'thm-7.5',
    chapter: 7,
    badge: 'Thm 7.5',
    title: "Hermite's Identity",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'hermite-jumps',
    priority: 'essential',
    page: 250,
    bookFigure: 'Fig 7.2 · Hermite Jump Anatomy (n = 5, {x} = 0.70)',
    statement:
      'For every real number $x \\in \\mathbb{R}$ and every positive integer $n \\in \\mathbb{Z}_{>0}$, $\\sum_{k=0}^{n-1} \\left\\lfloor x + \\frac{k}{n} \\right\\rfloor = \\lfloor x \\rfloor + \\left\\lfloor x + \\frac{1}{n} \\right\\rfloor + \\left\\lfloor x + \\frac{2}{n} \\right\\rfloor + \\cdots + \\left\\lfloor x + \\frac{n - 1}{n} \\right\\rfloor = \\lfloor nx \\rfloor$.',
    keyIdea:
      'Strip out $\\lfloor x \\rfloor$ via shift invariance to reduce to $0 \\le \\{x\\} < 1$, then locate the unique bin $\\frac{j}{n} \\le \\{x\\} < \\frac{j+1}{n}$: the first $n - j$ shifts stay in $[0, 1)$ (floor $0$) and the last $j$ shifts cross into $[1, 2)$ (floor $1$), summing to $j = \\lfloor n\\{x\\} \\rfloor$.',
    steps: [
      {
        label: '1. Strip ⌊x⌋ by integer-shift invariance',
        whyMove: 'Factor out the whole-number part $\\lfloor x \\rfloor$ from every summand and from $\\lfloor nx \\rfloor$ so the problem collapses onto the unit interval $u = \\{x\\} \\in [0, 1)$.',
        lines: [
          {
            math: 'x = \\lfloor x \\rfloor + u \\; (u := \\{x\\} \\in [0, 1)) \\implies \\left\\lfloor x + \\frac{k}{n} \\right\\rfloor = \\lfloor x \\rfloor + \\left\\lfloor u + \\frac{k}{n} \\right\\rfloor',
            reason: 'Integer-shift invariance (Thm 7.2(1)) pulls $\\lfloor x \\rfloor$ outside each of the $n$ floor terms.',
          },
          {
            math: '\\sum_{k=0}^{n-1} \\left\\lfloor x + \\frac{k}{n} \\right\\rfloor = n\\lfloor x \\rfloor + \\sum_{k=0}^{n-1} \\left\\lfloor u + \\frac{k}{n} \\right\\rfloor, \\qquad \\lfloor nx \\rfloor = n\\lfloor x \\rfloor + \\lfloor nu \\rfloor',
            reason: 'Canceling $n\\lfloor x \\rfloor$ from both sides reduces Hermite’s Identity to proving $\\sum_{k=0}^{n-1} \\lfloor u + k/n \\rfloor = \\lfloor nu \\rfloor$ for $u \\in [0, 1)$.',
            highlight: true,
          },
        ],
        math: ['\\sum_{k=0}^{n-1} \\left\\lfloor x + \\frac{k}{n} \\right\\rfloor = n\\lfloor x \\rfloor + \\sum_{k=0}^{n-1} \\left\\lfloor \\{x\\} + \\frac{k}{n} \\right\\rfloor, \\qquad \\lfloor nx \\rfloor = n\\lfloor x \\rfloor + \\lfloor n\\{x\\} \\rfloor'],
        note: 'Canceling $n\\lfloor x \\rfloor$ from both sides reduces the proof to the unit interval $0 \\le u < 1$ (setting $u = \\{x\\}$).',
        tag: 'strip',
        chips: [{ text: 'Reduce to $u = \\{x\\} \\in [0, 1)$', tone: 'blue', tag: 'strip' }],
      },
      {
        label: '2. Partition [0, 1) into n bins of width 1/n',
        whyMove: 'Locate $u \\in [0, 1)$ in its unique subinterval $[j/n, (j + 1)/n)$ so the right-hand side $\\lfloor nu \\rfloor$ freezes at the integer $j$.',
        lines: [
          {
            math: '[0, 1) = \\bigsqcup_{j=0}^{n-1} \\left[\\frac{j}{n},\\; \\frac{j + 1}{n}\\right) \\implies \\exists!\\, j \\in \\{0, 1, \\dots, n - 1\\}:\\; \\frac{j}{n} \\le u < \\frac{j + 1}{n}',
            reason: 'The $n$ half-open bins partition $[0, 1)$ disjointly, assigning $u$ a unique bin index $j$.',
          },
          {
            math: '\\frac{j}{n} \\le u < \\frac{j + 1}{n} \\iff j \\le nu < j + 1 \\iff \\lfloor nu \\rfloor = j',
            reason: 'Multiplying through by $n > 0$ evaluates the right-hand side $\\lfloor nu \\rfloor$ to $j$.',
            highlight: true,
          },
        ],
        math: ['\\frac{j}{n} \\le u < \\frac{j+1}{n} \\quad (j \\in \\{0, 1, \\dots, n-1\\}) \\implies j \\le nu < j + 1 \\implies \\lfloor nu \\rfloor = j'],
        note: 'Every $u \\in [0, 1)$ falls in a unique subinterval $[j/n, (j+1)/n)$, fixing the right-hand side at $j = \\lfloor nu \\rfloor$.',
        isKeyManipulation: true,
        tag: 'bins',
        chips: [{ text: '$\\frac{j}{n} \\le u < \\frac{j+1}{n} \\implies \\lfloor nu \\rfloor = j$', tone: 'green', tag: 'bins' }],
      },
      {
        label: '3. Count exactly which shifts cross the jump threshold 1',
        whyMove: 'Split the index $k \\in \\{0, \\dots, n - 1\\}$ at $k = n - j$ so every shift below stays in $[0, 1)$ (floor $0$) and every shift above lands in $[1, 2)$ (floor $1$).',
        lines: [
          {
            math: '0 \\le k \\le n - 1 - j \\implies 0 \\le u + \\frac{k}{n} < \\frac{j + 1 + k}{n} \\le \\frac{n}{n} = 1 \\implies \\left\\lfloor u + \\frac{k}{n} \\right\\rfloor = 0',
            reason: 'The first $n - j$ shifts never reach $1$, contributing $0$ each (and if $j = 0$, all $n$ terms lie here).',
          },
          {
            math: 'n - j \\le k \\le n - 1 \\implies 1 \\le \\frac{j + k}{n} \\le u + \\frac{k}{n} < \\frac{j + 1 + n - 1}{n} = 1 + \\frac{j}{n} < 2 \\implies \\left\\lfloor u + \\frac{k}{n} \\right\\rfloor = 1',
            reason: 'The remaining $j$ shifts cross $1$ without reaching $2$, contributing $1$ each.',
          },
          {
            math: '\\sum_{k=0}^{n-1} \\left\\lfloor u + \\frac{k}{n} \\right\\rfloor = (n - j) \\cdot 0 + j \\cdot 1 = j = \\lfloor nu \\rfloor',
            reason: 'Summing both blocks matches Step 2 and completes the proof of Hermite’s Identity.',
            highlight: true,
          },
        ],
        math: [
          '0 \\le k \\le n - 1 - j \\implies 0 \\le u + \\frac{k}{n} < \\frac{j + k + 1}{n} \\le 1 \\implies \\left\\lfloor u + \\frac{k}{n} \\right\\rfloor = 0',
          'n - j \\le k \\le n - 1 \\implies 1 \\le \\frac{j + k}{n} \\le u + \\frac{k}{n} < \\frac{j + n}{n} = 1 + \\frac{j}{n} < 2 \\implies \\left\\lfloor u + \\frac{k}{n} \\right\\rfloor = 1',
        ],
        note: 'When $j = 0$, every $k \\in \\{0, \\dots, n - 1\\}$ falls in the first range (so the second range is empty and the sum is $0 = j$). For $1 \\le j \\le n - 1$, $u + k/n < (j + 1 + n - 1)/n = 1 + j/n < 2$ keeps all $j$ terms of the second range inside $[1, 2)$, so the left-hand side sums to $0 \\cdot (n - j) + 1 \\cdot j = j = \\lfloor nu \\rfloor$.',
        isKeyManipulation: true,
        tag: 'jump',
        chips: [
          { text: '$n - j$ shifts stay in $[0, 1) \\to 0$', tone: 'blue', tag: 'stay' },
          { text: '$j$ shifts jump to $[1, 2) \\to 1$', tone: 'gold', tag: 'jump' },
        ],
      },
      {
        label: '4. Indispensable dyadic specialization (n = 2)',
        whyMove: 'Set $n = 2$ and isolate $\\lfloor x + 1/2 \\rfloor$ as a difference of floors so dyadic sums telescope cleanly.',
        lines: [
          {
            math: 'n = 2 \\implies \\lfloor x \\rfloor + \\left\\lfloor x + \\frac{1}{2} \\right\\rfloor = \\lfloor 2x \\rfloor \\iff \\left\\lfloor x + \\frac{1}{2} \\right\\rfloor = \\lfloor 2x \\rfloor - \\lfloor x \\rfloor',
            reason: 'Turning a half-shifted floor into $\\lfloor 2x \\rfloor - \\lfloor x \\rfloor$ creates immediate telescoping pairs.',
            highlight: true,
          },
          {
            math: '\\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor = \\left\\lfloor \\frac{x}{2^{k+1}} + \\frac{1}{2} \\right\\rfloor = \\left\\lfloor \\frac{x}{2^k} \\right\\rfloor - \\left\\lfloor \\frac{x}{2^{k+1}} \\right\\rfloor',
            reason: 'Replacing $x$ by $x/2^{k+1}$ converts each summand into a consecutive difference, so summing over $k \\ge 0$ telescopes the infinite dyadic series to $\\lfloor x \\rfloor$ for every $x \\ge 0$ (WE 7.14).',
          },
        ],
        math: ['\\lfloor x \\rfloor + \\left\\lfloor x + \\frac{1}{2} \\right\\rfloor = \\lfloor 2x \\rfloor \\iff \\left\\lfloor x + \\frac{1}{2} \\right\\rfloor = \\lfloor 2x \\rfloor - \\lfloor x \\rfloor'],
        note: 'The $n = 2$ form telescopes infinite dyadic series such as $\\sum_{k=0}^\\infty \\lfloor (x + 2^k)/2^{k+1} \\rfloor = \\lfloor x \\rfloor$ for $x \\ge 0$ (WE 7.14).',
        tag: 'jump',
        chips: [{ text: '$\\lfloor x + \\tfrac{1}{2} \\rfloor = \\lfloor 2x \\rfloor - \\lfloor x \\rfloor$', tone: 'violet', tag: 'jump' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · 1/n-Periodicity',
        summary: 'Show g(x) = ∑ ⌊x + k/n⌋ − ⌊nx⌋ is periodic with period 1/n and vanishes identically on [0, 1/n).',
        steps: [
          {
            label: '1. Define the discrepancy function g(x)',
            whyMove: 'Package the difference between the two sides into one function $g(x)$ so showing $1/n$-periodicity shrinks the domain from $\\mathbb{R}$ to $[0, 1/n)$.',
            lines: [
              {
                math: 'g(x) := \\sum_{k=0}^{n-1} \\left\\lfloor x + \\frac{k}{n} \\right\\rfloor - \\lfloor nx \\rfloor \\qquad (x \\in \\mathbb{R})',
                reason: 'Hermite’s Identity is equivalent to $g(x) = 0$ for every real $x$.',
                highlight: true,
              },
            ],
            math: ['g(x) := \\sum_{k=0}^{n-1} \\left\\lfloor x + \\frac{k}{n} \\right\\rfloor - \\lfloor nx \\rfloor'],
            note: 'Rather than expanding the floors term by term, define $g(x)$ as the left-hand side minus the right-hand side. Once we show $g(x)$ has period $1/n$ and vanishes on $[0, 1/n)$, it vanishes identically on $\\mathbb{R}$.',
            tag: 'alt-def',
            chips: [{ text: '$g(x) = \\sum \\lfloor x + k/n \\rfloor - \\lfloor nx \\rfloor$', tone: 'blue', tag: 'alt-def' }],
          },
          {
            label: '2. Prove 1/n-periodicity by cyclic shift',
            whyMove: 'Advance $x$ by $1/n$ so the $n$ summands rotate by one index and the single $+1$ carry cancels against $\\lfloor nx + 1 \\rfloor$.',
            lines: [
              {
                math: 'g\\!\\left(x + \\frac{1}{n}\\right) = \\sum_{k=0}^{n-1} \\left\\lfloor x + \\frac{k + 1}{n} \\right\\rfloor - \\lfloor nx + 1 \\rfloor = \\sum_{m=1}^{n-1} \\left\\lfloor x + \\frac{m}{n} \\right\\rfloor + \\lfloor x + 1 \\rfloor - (\\lfloor nx \\rfloor + 1)',
                reason: 'Reindexing $m = k + 1$ shifts the sum and leaves $m = n$ as $\\lfloor x + 1 \\rfloor$, while Thm 7.2(1) pulls $+1$ out of $\\lfloor nx + 1 \\rfloor$.',
              },
              {
                math: '\\lfloor x + 1 \\rfloor = \\lfloor x \\rfloor + 1 \\implies g\\!\\left(x + \\frac{1}{n}\\right) = \\sum_{m=0}^{n-1} \\left\\lfloor x + \\frac{m}{n} \\right\\rfloor + 1 - \\lfloor nx \\rfloor - 1 = g(x)',
                reason: 'The two $+1$ terms cancel identically, proving $g$ is periodic with period $1/n$.',
                highlight: true,
              },
            ],
            math: [
              'g\\!\\left(x + \\frac{1}{n}\\right) = \\sum_{k=1}^{n-1} \\left\\lfloor x + \\frac{k}{n} \\right\\rfloor + \\lfloor x + 1 \\rfloor - \\lfloor nx + 1 \\rfloor = \\sum_{k=0}^{n-1} \\left\\lfloor x + \\frac{k}{n} \\right\\rfloor + 1 - (\\lfloor nx \\rfloor + 1) = g(x)',
            ],
            note: 'Shifting $x$ by $1/n$ rotates all summands cyclically: the last term becomes $\\lfloor x + 1 \\rfloor = \\lfloor x \\rfloor + 1$, canceling the $+1$ from $\\lfloor nx + 1 \\rfloor = \\lfloor nx \\rfloor + 1$.',
            isKeyManipulation: true,
            tag: 'alt-period',
            chips: [{ text: '$g(x + 1/n) = g(x)$', tone: 'green', tag: 'alt-period' }],
          },
          {
            label: '3. Vanish identically on [0, 1/n)',
            whyMove: 'Evaluate $g(x)$ on the base period $[0, 1/n)$, where every single argument stays strictly below $1$ and all floors collapse to $0$.',
            lines: [
              {
                math: '0 \\le x < \\frac{1}{n} \\implies 0 \\le x + \\frac{k}{n} < \\frac{k + 1}{n} \\le 1 \\; (0 \\le k \\le n - 1), \\qquad 0 \\le nx < 1',
                reason: 'Every term on both sides lies inside $[0, 1)$, so every floor equals $0$.',
              },
              {
                math: 'g(x) = 0 - 0 = 0 \\text{ on } \\left[0, \\frac{1}{n}\\right) \\xrightarrow{1/n\\text{-periodic}} g(x) = 0 \\; (\\forall\\, x \\in \\mathbb{R})',
                reason: 'Every real $x$ translates by an integer multiple of $1/n$ into $[0, 1/n)$, so $g \\equiv 0$ everywhere.',
                highlight: true,
              },
            ],
            math: ['0 \\le x < \\frac{1}{n} \\implies 0 \\le x + \\frac{k}{n} < 1 \\; (0 \\le k \\le n-1) \\text{ and } 0 \\le nx < 1 \\implies g(x) = 0'],
            note: 'Since every floor vanishes on $[0, 1/n)$, $1/n$-periodicity forces $g(x) = 0$ for all $x \\in \\mathbb{R}$.',
            tag: 'alt-zero',
            chips: [{ text: '$g(x) \\equiv 0$ on $\\mathbb{R}$', tone: 'gold', tag: 'alt-zero' }],
          },
        ],
      },
    ],
    takeaway:
      'Hermite’s Identity serves two roles. Full blocks compress directly via $\\sum_{k=0}^{n-1} \\lfloor x + k/n \\rfloor = \\lfloor nx \\rfloor$.\n\nTruncated slices (WE 7.13) step from $\\lfloor x \\rfloor$ to $\\lfloor x \\rfloor + 1$ at the unique index $k = n - \\lfloor n\\{x\\} \\rfloor$ in $\\{0, \\dots, n - 1\\}$ whenever $\\{x\\} \\ge 1/n$; otherwise no jump occurs.',
    pitfall:
      'Check the index range $k = 0, 1, \\dots, n - 1$: shifting to $k = 1, \\dots, n$ replaces $\\lfloor x \\rfloor$ with $\\lfloor x + 1 \\rfloor = \\lfloor x \\rfloor + 1$, raising the sum to $\\lfloor nx \\rfloor + 1$. Likewise, do not apply $\\lfloor nx \\rfloor$ to an incomplete block.',
  },
  {
    id: 'lem-7.6',
    chapter: 7,
    badge: 'Lem 7.6',
    title: 'Rational Floor Symmetry',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 252,
    statement:
      'Let $x \\in \\mathbb{R}$ and $p \\in \\mathbb{Z}_{>0}$. Then $\\left\\lfloor \\frac{x}{p} \\right\\rfloor + \\left\\lfloor \\frac{p - x}{p} \\right\\rfloor = \\begin{cases} 1 & \\text{if } x/p \\in \\mathbb{Z}, \\\\ 0 & \\text{if } x/p \\notin \\mathbb{Z}. \\end{cases}$ Consequently, for any positive integers $p, q \\in \\mathbb{Z}_{>0}$ and any integer $k \\in \\{1, 2, \\dots, q - 1\\}$, $\\left\\lfloor \\frac{kp}{q} \\right\\rfloor + \\left\\lfloor \\frac{(q - k)p}{q} \\right\\rfloor = \\begin{cases} p & \\text{if } q \\mid kp, \\\\ p - 1 & \\text{if } q \\nmid kp. \\end{cases}$',
    keyIdea:
      'Pull out the integer $1$ (or $p$) by integer-shift invariance so the remaining sum is $\\lfloor u \\rfloor + \\lfloor -u \\rfloor$, which equals $0$ if $u \\in \\mathbb{Z}$ and $-1$ otherwise.',
    steps: [
      {
        label: '1. Shift out 1 from (p − x)/p',
        math: ['\\left\\lfloor \\frac{x}{p} \\right\\rfloor + \\left\\lfloor \\frac{p - x}{p} \\right\\rfloor = \\left\\lfloor \\frac{x}{p} \\right\\rfloor + \\left\\lfloor 1 - \\frac{x}{p} \\right\\rfloor = 1 + \\left\\lfloor \\frac{x}{p} \\right\\rfloor + \\left\\lfloor -\\frac{x}{p} \\right\\rfloor'],
        note: 'By Thm 7.2(1)–(2), the sum equals $1 + 0 = 1$ when $x/p \\in \\mathbb{Z}$, and $1 + (-1) = 0$ when $x/p \\notin \\mathbb{Z}$.',
        tag: 'sym-basic',
        chips: [{ text: '$1$ if $x/p \\in \\mathbb{Z}$, else $0$', tone: 'blue', tag: 'sym-basic' }],
      },
      {
        label: '2. Pull out p from (q − k)p / q',
        math: ['\\left\\lfloor \\frac{kp}{q} \\right\\rfloor + \\left\\lfloor \\frac{(q - k)p}{q} \\right\\rfloor = p + \\left\\lfloor \\frac{kp}{q} \\right\\rfloor + \\left\\lfloor -\\frac{kp}{q} \\right\\rfloor'],
        note: 'Rewriting $\\frac{(q - k)p}{q} = p - \\frac{kp}{q}$ pulls the integer $p$ outside the floor, leaving a pure reflection pair $\\lfloor kp/q \\rfloor + \\lfloor -kp/q \\rfloor$.',
        isKeyManipulation: true,
        tag: 'pull-p',
        chips: [{ text: '$\\frac{(q-k)p}{q} = p - \\frac{kp}{q}$', tone: 'green', tag: 'pull-p' }],
      },
      {
        label: '3. Distinguish integrality (q | kp) vs. non-integrality (q ∤ kp)',
        math: ['\\left\\lfloor \\frac{kp}{q} \\right\\rfloor + \\left\\lfloor \\frac{(q - k)p}{q} \\right\\rfloor = \\begin{cases} p & \\text{if } q \\mid kp, \\\\ p - 1 & \\text{if } q \\nmid kp \\end{cases}'],
        note: 'When $\\gcd(p, q) = 1$, $q \\nmid kp$ for every $1 \\le k \\le q - 1$, so every pair sums to $p - 1$; when $d = \\gcd(p, q) > 1$, exactly $d - 1$ indices equal $p$ instead of $p - 1$.',
        isKeyManipulation: true,
        tag: 'pair-eval',
        chips: [{ text: '$p$ if $q \\mid kp$, else $p - 1$', tone: 'gold', tag: 'pair-eval' }],
      },
    ],
    takeaway:
      'Whenever you see a rational floor sum $\\sum_{k=1}^{q-1} \\lfloor kp/q \\rfloor$, reverse the index $k \\mapsto q - k$ and add: Lem 7.6 evaluates every pair to $p$ or $p - 1$ directly.',
    pitfall:
      'Do not blindly set $\\lfloor kp/q \\rfloor + \\lfloor (q - k)p/q \\rfloor = p - 1$ without checking $\\gcd(p, q)$: whenever $d = \\gcd(p, q) > 1$, the $d - 1$ multiples $k$ of $q/d$ satisfy $q \\mid kp$ and jump up to $p$ instead of $p - 1$.',
    relations: [
      { kind: 'requires', target: '7/thm-7.2' },
    ],
  },
  {
    id: 'thm-7.7',
    chapter: 7,
    badge: 'Thm 7.7',
    title: "Gauss's Lattice-Point Identity and General Extension",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'gauss-hyperbola',
    priority: 'essential',
    page: 252,
    bookFigure: 'Fig 7.3 · Visual Proof of Gauss Identity on (0, 7) × (0, 5)',
    statement:
      'Let $p, q \\in \\mathbb{Z}_{>0}$ be positive integers, and set $d = \\gcd(p, q)$. Then $\\sum_{k=1}^{q-1} \\left\\lfloor \\frac{kp}{q} \\right\\rfloor = \\frac{(p - 1)(q - 1) + d - 1}{2}$. In particular, whenever $\\gcd(p, q) = 1$, we obtain **Gauss’s Identity**: $\\sum_{k=1}^{q-1} \\left\\lfloor \\frac{kp}{q} \\right\\rfloor = \\frac{(p - 1)(q - 1)}{2}$.',
    keyIdea:
      'Reverse the sum $k \\mapsto q - k$ and add using Lem 7.6: among $1 \\le k \\le q - 1$, exactly $d - 1$ multiples of $q/d$ yield $p$ (corresponding to interior lattice points on the diagonal $y = \\frac{p}{q}x$), while the remaining $q - d$ indices yield $p - 1$.',
    whyItWorks:
      'Draw the $(q - 1) \\times (p - 1)$ grid of interior lattice points and slice it along the diagonal from $(0, 0)$ to $(q, p)$.\n\nThe sum $\\sum \\lfloor kp/q \\rfloor$ counts lattice points on or below that diagonal. By $180^\\circ$ rotational symmetry, adding the lower and upper triangles covers the full rectangle while counting the $d - 1$ diagonal points twice.',
    steps: [
      {
        label: '1. Reverse index k ↦ q − k and double the sum',
        whyMove: 'Pair each summand $\\lfloor kp/q \\rfloor$ with its mirror image $\\lfloor (q - k)p/q \\rfloor$ so Lemma 7.6 eliminates every floor bracket at once.',
        lines: [
          {
            math: 'S := \\sum_{k=1}^{q-1} \\left\\lfloor \\frac{kp}{q} \\right\\rfloor = \\sum_{k=1}^{q-1} \\left\\lfloor \\frac{(q - k)p}{q} \\right\\rfloor',
            reason: 'Replacing $k$ by $q - k$ reverses $\\{1, \\dots, q - 1\\}$, preserving $S$ and mirroring the $(q - 1) \\times (p - 1)$ interior lattice box.',
          },
          {
            math: '2S = \\sum_{k=1}^{q-1} \\left(\\left\\lfloor \\frac{kp}{q} \\right\\rfloor + \\left\\lfloor \\frac{(q - k)p}{q} \\right\\rfloor\\right), \\qquad \\text{each pair } = \\begin{cases} p & q \\mid kp, \\\\ p - 1 & q \\nmid kp \\end{cases}',
            reason: 'By Rational Floor Symmetry (Lem 7.6), each of the $q - 1$ paired summands equals $p$ if $q \\mid kp$ and $p - 1$ otherwise.',
            highlight: true,
          },
        ],
        math: [
          'S := \\sum_{k=1}^{q-1} \\left\\lfloor \\frac{kp}{q} \\right\\rfloor',
          '2S = \\sum_{k=1}^{q-1} \\left(\\left\\lfloor \\frac{kp}{q} \\right\\rfloor + \\left\\lfloor \\frac{(q - k)p}{q} \\right\\rfloor\\right)',
        ],
        note: 'Reversing $k \\mapsto q - k$ preserves $S$ and mirrors the $(q - 1) \\times (p - 1)$ interior lattice box. By Lem 7.6, each of the $q - 1$ paired summands equals $p$ if $q \\mid kp$ and $p - 1$ otherwise.',
        tag: 'box',
        chips: [{ text: 'Pair $k$ with $q - k$ in box', tone: 'blue', tag: 'box' }],
      },
      {
        label: '2. Count the exact d − 1 indices where q | kp',
        whyMove: 'Factor out $d = \\gcd(p, q)$ so Euclid’s Lemma reduces $q \\mid kp$ to $q\' \\mid k$, counting the exact number of diagonal lattice hits.',
        lines: [
          {
            math: 'p = dp\',\\; q = dq\',\\; \\gcd(p\', q\') = 1 \\implies \\bigl(q \\mid kp \\iff dq\' \\mid kdp\' \\iff q\' \\mid kp\' \\xrightarrow{\\text{Thm 1.8(d)}} q\' \\mid k\\bigr)',
            reason: 'Canceling $d$ and applying Euclid’s Lemma isolates the divisibility condition on $k$ alone.',
          },
          {
            math: 'k \\in \\{1, \\dots, dq\' - 1\\} \\;\\land\\; q\' \\mid k \\iff k \\in \\{q\', 2q\', \\dots, (d - 1)q\'\\} \\quad (d - 1 \\text{ hits})',
            reason: 'These $d - 1$ hits are the interior lattice points on the diagonal $y = \\frac{p}{q}x$, leaving $(q - 1) - (d - 1) = q - d$ indices with $q \\nmid kp$ (valid even at $q = 1$, where $d = 1$ and the empty sum is $0$).',
            highlight: true,
          },
        ],
        math: [
          'p = dp\',\\; q = dq\',\\; \\gcd(p\', q\') = 1 \\implies (q \\mid kp \\iff q\' \\mid k)',
          'k \\in \\{q\', 2q\', \\dots, (d-1)q\'\\} \\quad (d - 1 \\text{ hits})',
        ],
        note: 'Exactly $d - 1$ indices in $\\{1, \\dots, q - 1\\}$ satisfy $q \\mid kp$ (the $d - 1$ interior lattice points on the diagonal $y = \\frac{p}{q}x$), leaving $q - d$ indices with $q \\nmid kp$ (valid even at $q = 1$, where $d = 1$ and the empty sum is $0$).',
        isKeyManipulation: true,
        tag: 'diag',
        chips: [{ text: '$d - 1$ diagonal hits of $p$, $q - d$ of $p - 1$', tone: 'green', tag: 'diag' }],
      },
      {
        label: '3. Simplify 2S and divide by 2',
        whyMove: 'Tally the $d - 1$ pairs equal to $p$ with the $q - d$ pairs equal to $p - 1$, factor the product, and divide by $2$.',
        lines: [
          {
            math: '2S = (d - 1)p + (q - d)(p - 1) = dp - p + pq - q - dp + d = pq - p - q + d',
            reason: 'The $+dp$ and $-dp$ terms cancel cleanly, leaving $(p - 1)(q - 1) + (d - 1)$.',
          },
          {
            math: 'S = \\frac{(p - 1)(q - 1) + d - 1}{2} \\xrightarrow{d = 1} \\frac{(p - 1)(q - 1)}{2}',
            reason: 'Dividing by $2$ establishes the general formula, which specializes to Gauss’s coprime identity when $d = 1$.',
            highlight: true,
          },
        ],
        math: [
          '2S = (d - 1)p + (q - d)(p - 1) = pq - p - q + d',
          'S = \\frac{(p - 1)(q - 1) + d - 1}{2}',
        ],
        note: 'When $d = \\gcd(p, q) = 1$, $d - 1 = 0$ leaves Gauss’s classic coprime formula $\\frac{(p-1)(q-1)}{2}$ (e.g., $p = 5, q = 7 \\implies 12$; $p = 6, q = 9, d = 3 \\implies 21$).',
        isKeyManipulation: true,
        tag: 'below',
        chips: [
          { text: 'Lower open $\\triangle$ $+$ diagonal $= S$', tone: 'blue', tag: 'below' },
          { text: '$S = \\frac{(p-1)(q-1) + d - 1}{2}$', tone: 'gold', tag: 'box' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Geometric Lattice-Point Counting',
        summary: 'Count interior lattice points of (0, q) × (0, p) split by the diagonal y = (p/q)x under 180° central rotation (x, y) ↦ (q − x, p − y).',
        steps: [
          {
            label: '1. Count interior lattice points in (0, q) × (0, p)',
            whyMove: 'Place the lattice box $R = (0, q) \\times (0, p)$ in the plane and separate the points lying directly on the diagonal $y = (p/q)x$ from those strictly off it.',
            lines: [
              {
                math: 'R := (0, q) \\times (0, p) \\implies \\bigl|R \\cap \\mathbb{Z}^2\\bigr| = (p - 1)(q - 1)',
                reason: 'Interior integer coordinates satisfy $1 \\le x \\le q - 1$ and $1 \\le y \\le p - 1$ (if $p = 1$ or $q = 1$, both sides equal $0$).',
              },
              {
                math: 'y = \\frac{p}{q}x \\in \\mathbb{Z} \\iff q \\mid px \\iff x \\in \\{q\', 2q\', \\dots, (d - 1)q\'\\} \\quad (d - 1 \\text{ diagonal points})',
                reason: 'Writing $p = dp\', q = dq\'$ shows there are $d - 1$ interior lattice points on the diagonal.',
                highlight: true,
              },
            ],
            math: ['R = (0, q) \\times (0, p) \\implies |R \\cap \\mathbb{Z}^2| = (p - 1)(q - 1)'],
            note: 'Assume $p, q \\ge 2$, since if $p = 1$ or $q = 1$ both sides equal $0$. An interior lattice point $(k, y)$ lies on the diagonal $y = \\frac{p}{q}x$ if and only if $q \\mid kp$, giving exactly $d - 1$ diagonal points.',
            tag: 'box',
            chips: [{ text: '$(p-1)(q-1)$ interior points', tone: 'blue', tag: 'box' }],
          },
          {
            label: '2. Apply 180° central rotation symmetry',
            whyMove: 'Rotate the rectangle by $180^\\circ$ about its center $(q/2, p/2)$ to biject the strictly lower open triangle onto the strictly upper open triangle.',
            lines: [
              {
                math: '(x, y) \\longmapsto (q - x, p - y): \\quad y < \\frac{p}{q}x \\iff p - y > p - \\frac{p}{q}x = \\frac{p}{q}(q - x)',
                reason: 'Central rotation preserves $R \\cap \\mathbb{Z}^2$ and the diagonal while exchanging the lower and upper open triangles.',
              },
              {
                math: '|\\text{lower open } \\triangle| = |\\text{upper open } \\triangle| = \\frac{(p - 1)(q - 1) - (d - 1)}{2}',
                reason: 'Removing the $d - 1$ diagonal points splits the remaining interior lattice points evenly in half.',
                highlight: true,
              },
            ],
            math: ['(x, y) \\mapsto (q - x, p - y) \\implies |\\text{lower open } \\triangle| = \\frac{(p-1)(q-1) - (d-1)}{2}'],
            note: 'Central rotation preserves $R$ and the diagonal while swapping the strictly lower triangle $y < \\frac{p}{q}x$ with the strictly upper triangle $y > \\frac{p}{q}x$.',
            isKeyManipulation: true,
            tag: 'below',
            chips: [{ text: 'Equal upper & lower open triangles', tone: 'green', tag: 'below' }],
          },
          {
            label: '3. Slice vertically at x = k and include diagonal points',
            whyMove: 'Count lattice points on or below the diagonal column by column at $x = k$, then add the $d - 1$ diagonal points to the lower open triangle.',
            lines: [
              {
                math: '\\#\\left\\{y \\in \\mathbb{Z}_{>0} : y \\le \\frac{kp}{q}\\right\\} = \\left\\lfloor \\frac{kp}{q} \\right\\rfloor \\implies \\sum_{k=1}^{q-1} \\left\\lfloor \\frac{kp}{q} \\right\\rfloor = |\\text{lower open } \\triangle| + (d - 1)',
                reason: 'Since $k < q$ forces $kp/q < p$, every $y \\in \\mathbb{Z}_{>0}$ with $y \\le kp/q$ lies inside $(0, p)$, capturing both the strictly lower triangle and the $d - 1$ diagonal points.',
              },
              {
                math: '\\sum_{k=1}^{q-1} \\left\\lfloor \\frac{kp}{q} \\right\\rfloor = \\frac{(p - 1)(q - 1) - (d - 1)}{2} + (d - 1) = \\frac{(p - 1)(q - 1) + d - 1}{2}',
                reason: 'Combining the fractions recovers the general Gauss identity geometrically.',
                highlight: true,
              },
            ],
            math: [
              '\\sum_{k=1}^{q-1} \\left\\lfloor \\frac{kp}{q} \\right\\rfloor = |\\text{lower open } \\triangle| + (d - 1) = \\frac{(p - 1)(q - 1) + d - 1}{2}',
            ],
            note: 'Along each vertical line $x = k$, there are $\\lfloor kp/q \\rfloor$ interior lattice points with $1 \\le y \\le \\frac{kp}{q}$, counting both the strictly lower triangle and the $d - 1$ diagonal points.',
            tag: 'diag',
            chips: [
              { text: '$d - 1$ diagonal points included', tone: 'gold', tag: 'diag' },
              { text: 'Vertical slice sum $= \\frac{(p-1)(q-1)+d-1}{2}$', tone: 'blue', tag: 'below' },
            ],
          },
        ],
      },
    ],
    takeaway:
      'Check $d = \\gcd(p, q)$ before applying $\\frac{(p-1)(q-1)}{2}$: each shared divisor beyond $1$ adds $+\\frac{d-1}{2}$ from interior diagonal lattice points.',
    pitfall:
      'Using the coprime formula $\\frac{(p - 1)(q - 1)}{2}$ when $d = \\gcd(p, q) > 1$ overlooks the $d - 1$ interior lattice points on the diagonal $y = \\frac{p}{q}x$ and undercounts by $\\frac{d - 1}{2}$. For example, $p = 6, q = 9$ has $d = 3$ and sum $21$, not $20$.\n\nAlso watch the upper index: extending the sum to $k = q$ adds an extra term $\\lfloor qp/q \\rfloor = p$.',
    relations: [
      { kind: 'requires', target: '7/lem-7.6' },
    ],
  },
  {
    id: 'thm-7.8',
    chapter: 7,
    badge: 'Thm 7.8',
    title: 'Floor–Divisor Summation Bridge',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 254,
    statement:
      'Let $f : \\mathbb{Z}_{>0} \\to \\mathbb{R}$ be any arithmetic function and define $F(k) = \\sum_{d \\mid k} f(d)$. Then for every positive integer $n \\in \\mathbb{Z}_{>0}$, $\\sum_{k=1}^n F(k) = \\sum_{d=1}^n f(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor$. In particular, taking $f(d) = 1$ (so $F = \\tau$) and $f(d) = d$ (so $F = \\sigma$) gives $\\sum_{k=1}^n \\tau(k) = \\sum_{d=1}^n \\left\\lfloor \\frac{n}{d} \\right\\rfloor$ and $\\sum_{k=1}^n \\sigma(k) = \\sum_{d=1}^n d\\left\\lfloor \\frac{n}{d} \\right\\rfloor$.',
    keyIdea:
      'Swap the order of summation in $\\sum_{k=1}^n \\sum_{d \\mid k} f(d)$: each $d \\in \\{1, \\dots, n\\}$ divides exactly $\\lfloor n/d \\rfloor$ integers $k \\le n$ by Lem 7.3(2).',
    steps: [
      {
        label: '1. Expand F(k) and interchange the two sums',
        math: ['\\sum_{k=1}^n F(k) = \\sum_{k=1}^n \\sum_{d \\mid k} f(d) = \\sum_{d=1}^n f(d) \\sum_{\\substack{1 \\le k \\le n \\\\ d \\mid k}} 1'],
        note: 'Every ordered pair $(d, k)$ with $1 \\le k \\le n$ and $d \\mid k$ is visited once, grouped first by $d$ instead of $k$.',
        isKeyManipulation: true,
        tag: 'bridge-swap',
        chips: [{ text: 'Swap $\\sum_{k=1}^n \\sum_{d \\mid k}$', tone: 'blue', tag: 'bridge-swap' }],
      },
      {
        label: '2. Evaluate inner count via Lem 7.3(2)',
        math: ['\\sum_{\\substack{1 \\le k \\le n \\\\ d \\mid k}} 1 = \\left\\lfloor \\frac{n}{d} \\right\\rfloor \\implies \\sum_{k=1}^n F(k) = \\sum_{d=1}^n f(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor'],
        note: 'Exchanging the order of summation switches from summing over $k \\le n$ and its divisors $d \\mid k$ to summing over $d \\le n$ and counting its multiples $k \\le n$, of which there are $\\lfloor n/d \\rfloor$.',
        isKeyManipulation: true,
        tag: 'bridge-result',
        chips: [{ text: '$\\sum_{k=1}^n F(k) = \\sum_{d=1}^n f(d)\\lfloor n/d \\rfloor$', tone: 'green', tag: 'bridge-result' }],
      },
      {
        label: '3. Four hallmark specializations (τ, σ, φ, μ)',
        math: [
          '\\sum_{k=1}^n \\tau(k) = \\sum_{d=1}^n \\left\\lfloor \\frac{n}{d} \\right\\rfloor, \\qquad \\sum_{k=1}^n \\sigma(k) = \\sum_{d=1}^n d\\left\\lfloor \\frac{n}{d} \\right\\rfloor',
          '\\sum_{d=1}^n \\varphi(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor = \\frac{n(n+1)}{2}, \\qquad \\sum_{d=1}^n \\mu(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor = 1',
        ],
        note: 'Choosing $f = \\mathbf{1}, \\operatorname{id}, \\varphi, \\mu$ connects Chapter 6’s divisor functions directly to Chapter 7’s floor sums.',
        tag: 'bridge-apps',
        chips: [{ text: 'Unifies $\\tau, \\sigma, \\varphi, \\mu$ floor sums', tone: 'gold', tag: 'bridge-apps' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · First-Quadrant Hyperbola Lattice-Point Counting (MONT Lem 3.5.4–3.5.5)',
        summary: 'Weight every lattice point (d, m) under the hyperbola dm ≤ n by f(d) and count the same weighted region by hyperbola slices dm = k versus vertical columns d = 1, …, n.',
        steps: [
          {
            label: '1. Weight First-Quadrant Lattice Points Under the Hyperbola dm ≤ n',
            whyMove: 'Encode divisor pairs $(d, m)$ with $dm \\le n$ as weighted lattice points in the first quadrant so two different geometric slicings compute the exact same total weight $W(H_n)$.',
            lines: [
              {
                math: 'H_n := \\bigl\\{(d, m) \\in \\mathbb{Z}_{>0}^2 : dm \\le n\\bigr\\}, \\qquad W(H_n) := \\sum_{(d, m) \\in H_n} f(d)',
                reason: 'Each lattice point $(d, m)$ under $xy = n$ carries column weight $f(d)$ (for $f = \\mathbf{1}$, $W(H_n) = |H_n|$).',
                highlight: true,
              },
            ],
            math: [
              'H_n := \\bigl\\{(d, m) \\in \\mathbb{Z}_{>0}^2 : dm \\le n\\bigr\\}, \\qquad W(H_n) := \\sum_{(d, m) \\in H_n} f(d)',
            ],
            note: 'Plot all positive integer lattice points $(d, m)$ lying on or beneath the hyperbola $xy = n$ in the first quadrant, and assign each point $(d, m)$ the column weight $f(d)$ (when $f = \\mathbf{1}$, every lattice point simply carries weight $1$, so $W(H_n) = |H_n|$).',
            tag: 'lat-setup',
            chips: [{ text: '$H_n = \\{(d, m) : dm \\le n\\}$', tone: 'blue', tag: 'lat-setup' }],
          },
          {
            label: '2. Group Hₙ Along Hyperbola Level Curves dm = k',
            whyMove: 'Partition $H_n$ by constant product $dm = k$ so each slice $L_k$ sums $f(d)$ over all positive divisors $d \\mid k$.',
            lines: [
              {
                math: 'H_n = \\bigsqcup_{k=1}^{n} L_k, \\qquad L_k := \\bigl\\{(d, m) \\in \\mathbb{Z}_{>0}^2 : dm = k\\bigr\\}',
                reason: 'Every point $(d, m) \\in H_n$ lies on a unique level curve $dm = k$ with $1 \\le k \\le n$.',
              },
              {
                math: 'W(L_k) = \\sum_{d \\mid k} f(d) = F(k) \\implies W(H_n) = \\sum_{k=1}^{n} F(k)',
                reason: 'On $L_k$, each divisor $d \\mid k$ fixes $m = k/d$ uniquely, summing the slice weights to $\\sum_{k=1}^n F(k)$.',
                highlight: true,
              },
            ],
            math: [
              'H_n = \\bigsqcup_{k=1}^{n} L_k, \\qquad L_k := \\{(d, m) \\in \\mathbb{Z}_{>0}^2 : dm = k\\} \\implies W(H_n) = \\sum_{k=1}^{n} \\sum_{d \\mid k} f(d) = \\sum_{k=1}^{n} F(k)',
            ],
            note: 'Slice $H_n$ into disjoint hyperbolic level curves $dm = k$ for $k = 1, 2, \\dots, n$. Along curve $L_k$, $d$ ranges over all positive divisors of $k$ with $m = k/d$ uniquely determined, so the weight of slice $L_k$ equals $\\sum_{d \\mid k} f(d) = F(k)$, giving total weight $\\sum_{k=1}^n F(k)$.',
            isKeyManipulation: true,
            tag: 'lat-hyp',
            chips: [{ text: 'Hyperbola slices give $\\sum_{k=1}^n F(k)$', tone: 'gold', tag: 'lat-hyp' }],
          },
          {
            label: '3. Regroup Hₙ by Vertical Columns d = 1, …, n',
            whyMove: 'Now slice the exact same weighted region $H_n$ into vertical columns at $x = d$, where every point shares the same weight $f(d)$.',
            lines: [
              {
                math: 'C_d := \\left\\{(d, m) : 1 \\le m \\le \\frac{n}{d}\\right\\} \\implies |C_d| = \\left\\lfloor \\frac{n}{d} \\right\\rfloor, \\qquad W(C_d) = f(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor',
                reason: 'Column $C_d$ holds $\\lfloor n/d \\rfloor$ lattice points, each weighted by $f(d)$.',
              },
              {
                math: '\\sum_{k=1}^{n} F(k) = W(H_n) = \\sum_{d=1}^{n} W(C_d) = \\sum_{d=1}^{n} f(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor',
                reason: 'Equating the two disjoint partitions of $W(H_n)$ proves Theorem 7.8 geometrically.',
                highlight: true,
              },
            ],
            math: [
              'C_d := \\{(d, m) : 1 \\le m \\le n/d\\}, \\qquad |C_d| = \\left\\lfloor \\frac{n}{d} \\right\\rfloor \\implies W(H_n) = \\sum_{d=1}^{n} f(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor',
            ],
            note: 'Now slice the same lattice region $H_n$ into vertical columns at each $x = d \\in \\{1, \\dots, n\\}$. Column $C_d$ contains $\\lfloor n/d \\rfloor$ lattice points at heights $m = 1, \\dots, \\lfloor n/d \\rfloor$, each weighted by $f(d)$.\n\nEquating this column sum to Step 2 gives $\\sum_{k=1}^n F(k) = \\sum_{d=1}^n f(d)\\lfloor n/d \\rfloor$, which specializes at $f = \\mathbf{1}$ to $\\sum_{k=1}^n \\tau(k) = \\sum_{d=1}^n \\lfloor n/d \\rfloor$.',
            tag: 'lat-col',
            chips: [{ text: 'Columns give $\\sum_{d=1}^n f(d)\\lfloor n/d \\rfloor$', tone: 'green', tag: 'lat-col' }],
          },
        ],
      },
    ],
    takeaway:
      'Whenever you face $\\sum_{k=1}^n \\tau(k)$, $\\sum_{k=1}^n \\sigma(k)$, or any $\\sum_{d=1}^n f(d)\\lfloor n/d \\rfloor$, invoke the Floor–Divisor Bridge in either direction to convert between divisor sums and floor counts.',
    pitfall:
      'Placing the outer summatory function $F(d)$ on the right-hand side instead of the inner function $f(d)$ breaks the swap: for example, $\\sum_{k=1}^n \\sigma(k) = \\sum_{d=1}^n d\\lfloor n/d \\rfloor$, not $\\sum_{d=1}^n \\sigma(d)\\lfloor n/d \\rfloor$. Always verify $F = f * \\mathbf{1}$ before exchanging sums.',
    relations: [
      { kind: 'requires', target: '7/lem-7.3' },
      { kind: 'motivates', target: '7/l3.5' },
      { kind: 'generalizes', target: '7/thm-7.4' },
    ],
  },
  {
    id: 'thm-7.9',
    chapter: 7,
    badge: 'Thm 7.9',
    title: "Dirichlet's Hyperbola Method",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'dirichlet-hyperbola',
    priority: 'essential',
    page: 255,
    bookFigure: 'Fig 7.4 · Dirichlet Hyperbola Method for n = 12 (s = 3)',
    statement:
      'For every positive integer $n \\in \\mathbb{Z}_{>0}$, let $s = \\lfloor \\sqrt{n} \\rfloor$. Then $\\sum_{k=1}^n \\tau(k) = 2\\sum_{d=1}^{\\lfloor \\sqrt{n} \\rfloor} \\left\\lfloor \\frac{n}{d} \\right\\rfloor - \\lfloor \\sqrt{n} \\rfloor^2$. As an immediate parity corollary, $\\sum_{k=1}^n \\tau(k) \\equiv \\lfloor \\sqrt{n} \\rfloor \\pmod{2}$.',
    keyIdea:
      'Interpret $\\sum_{k=1}^n \\tau(k)$ as the number of lattice points $(d, q) \\in \\mathbb{Z}_{>0}^2$ under the hyperbola $dq \\le n$. Split into two symmetric strips $d \\le s$ and $q \\le s$ (where $s = \\lfloor \\sqrt{n} \\rfloor$) and subtract the double-counted $s \\times s$ square.',
    whyItWorks:
      'Every divisor pair $(d, q)$ with $dq \\le n$ must have at least one coordinate $\\le \\sqrt{n}$. Doubling the count of points with $d \\le \\sqrt{n}$ covers both symmetric wings of the hyperbola, and subtracting the $s \\times s$ overlap square reduces an $O(n)$ sum to $O(\\sqrt{n})$ terms.',
    steps: [
      {
        label: '1. Rewrite ∑ τ(k) as lattice points under the hyperbola dq ≤ n',
        whyMove: 'Identify $\\sum_{k=1}^n \\tau(k)$ with the symmetric first-quadrant lattice region $H_n = \\{(d, q) \\in \\mathbb{Z}_{>0}^2 : dq \\le n\\}$ so swapping coordinates $(d, q) \\leftrightarrow (q, d)$ becomes an exact symmetry.',
        lines: [
          {
            math: 'H_n := \\bigl\\{(d, q) \\in \\mathbb{Z}_{>0}^2 : dq \\le n\\bigr\\}',
            reason: 'Each divisor $d \\mid k$ ($1 \\le k \\le n$) corresponds bijectively to $(d, q) = (d, k/d) \\in H_n$.',
          },
          {
            math: '\\sum_{k=1}^{n} \\tau(k) = \\bigl|H_n\\bigr| = \\sum_{d=1}^{n} \\left\\lfloor \\frac{n}{d} \\right\\rfloor',
            reason: 'Counting $H_n$ by products $dq = k$ matches the column count from Thm 7.8.',
            highlight: true,
          },
        ],
        math: ['\\sum_{k=1}^n \\tau(k) = \\bigl|H_n\\bigr|, \\qquad H_n := \\bigl\\{(d, q) \\in \\mathbb{Z}_{>0}^2 : dq \\le n\\bigr\\}'],
        note: 'Each divisor $d$ of $k \\le n$ corresponds bijectively to the ordered pair $(d, q) = (d, k/d)$ with $dq = k \\le n$, matching the column count $\\sum_{d=1}^n \\lfloor n/d \\rfloor$ of Thm 7.8.',
        tag: 'hyp',
        chips: [{ text: '$H_n = \\{(d,q) : dq \\le n\\}$', tone: 'blue', tag: 'hyp' }],
      },
      {
        label: '2. Cover Hₙ with two symmetric strips A and B at s = ⌊√n⌋',
        whyMove: 'Slice $H_n$ at $s = \\lfloor \\sqrt{n} \\rfloor$: because $(s + 1)^2 > n$, every point has at least one coordinate $\\le s$, and reflection equates the two strips.',
        lines: [
          {
            math: 's := \\lfloor \\sqrt{n} \\rfloor, \\qquad A := \\{(d, q) \\in H_n : d \\le s\\}, \\qquad B := \\{(d, q) \\in H_n : q \\le s\\}',
            reason: 'Since $(s + 1)^2 > n$, no point in $H_n$ can have both $d \\ge s + 1$ and $q \\ge s + 1$, so $H_n = A \\cup B$.',
          },
          {
            math: '(d, q) \\leftrightarrow (q, d) \\implies |A| = |B| = \\sum_{d=1}^{s} \\left\\lfloor \\frac{n}{d} \\right\\rfloor',
            reason: 'Coordinate reflection maps $A$ bijectively onto $B$, and each column $d \\le s$ contains $\\lfloor n/d \\rfloor$ lattice points.',
          },
          {
            math: '1 \\le d, q \\le s \\implies dq \\le s^2 \\le n \\implies A \\cap B = \\{1, \\dots, s\\}^2 \\implies |A \\cap B| = s^2',
            reason: 'Every point of the $s \\times s$ corner square satisfies $dq \\le n$, fixing the overlap at $s^2$.',
            highlight: true,
          },
        ],
        math: [
          'A := \\{(d, q) \\in H_n : d \\le s\\}, \\qquad B := \\{(d, q) \\in H_n : q \\le s\\}',
          '|A| = |B| = \\sum_{d=1}^s \\left\\lfloor \\frac{n}{d} \\right\\rfloor, \\qquad A \\cup B = H_n, \\qquad A \\cap B = \\{1, \\dots, s\\}^2',
        ],
        note: 'Since $(s+1)^2 > n$, no pair $(d, q) \\in H_n$ can have both $d \\ge s+1$ and $q \\ge s+1$, so $H_n = A \\cup B$. Meanwhile $d, q \\le s \\implies dq \\le s^2 \\le n$, so $A \\cap B$ is the full $s \\times s$ square of size $s^2$.',
        isKeyManipulation: true,
        tag: 'wings',
        chips: [
          { text: '$|A| = |B| = \\sum_{d=1}^s \\lfloor n/d \\rfloor$', tone: 'green', tag: 'wings' },
          { text: '$|A \\cap B| = s^2$', tone: 'gold', tag: 'overlap' },
        ],
      },
      {
        label: '3. Inclusion–exclusion and immediate parity corollary',
        whyMove: 'Apply $|A \\cup B| = |A| + |B| - |A \\cap B|$ to collapse the sum to $s$ terms, then reduce modulo $2$ to read off the parity at once.',
        lines: [
          {
            math: '\\sum_{k=1}^{n} \\tau(k) = |A| + |B| - |A \\cap B| = 2\\sum_{d=1}^{s} \\left\\lfloor \\frac{n}{d} \\right\\rfloor - s^2',
            reason: 'Doubling the vertical wing $A$ covers both strips, and subtracting $s^2$ removes the double-counted overlap square.',
            highlight: true,
          },
          {
            math: '\\sum_{k=1}^{n} \\tau(k) \\equiv 0 - s^2 \\equiv s = \\lfloor \\sqrt{n} \\rfloor \\pmod{2}',
            reason: 'Because $2\\sum \\lfloor n/d \\rfloor$ is even and $s^2 \\equiv s \\pmod{2}$, the parity equals the number of squares $\\le n$ (agreeing with Thm 6.3(2)).',
            highlight: true,
          },
        ],
        math: [
          '\\sum_{k=1}^n \\tau(k) = |A| + |B| - |A \\cap B| = 2\\sum_{d=1}^s \\left\\lfloor \\frac{n}{d} \\right\\rfloor - s^2',
          '\\sum_{k=1}^n \\tau(k) \\equiv -s^2 \\equiv s = \\lfloor \\sqrt{n} \\rfloor \\pmod{2}',
        ],
        note: 'For $n = 20$ with $s = 4$, we get $\\sum_{d=1}^4 \\lfloor 20/d \\rfloor = 20 + 10 + 6 + 5 = 41$ and $2(41) - 16 = 66$, which is even and matches $s = 4$. This parity law also agrees with Thm 6.3(2), since there are $\\lfloor \\sqrt{n} \\rfloor$ squares in $\\{1, \\dots, n\\}$.',
        isKeyManipulation: true,
        tag: 'overlap',
        chips: [
          { text: '$2\\sum_{d=1}^s \\lfloor n/d \\rfloor - s^2$', tone: 'violet', tag: 'hyp' },
          { text: 'Parity $\\equiv \\lfloor \\sqrt{n} \\rfloor \\pmod{2}$', tone: 'gold', tag: 'overlap' },
        ],
      },
    ],
    takeaway:
      'Dirichlet’s Hyperbola Method shrinks an $O(n)$ divisor sum to $\\lfloor \\sqrt{n} \\rfloor$ divisions, and the parity corollary $\\sum_{k=1}^n \\tau(k) \\equiv \\lfloor \\sqrt{n} \\rfloor \\pmod{2}$ gives a quick parity check (see L1.5).',
    pitfall:
      'Do not forget to subtract the double-counted $s^2 = \\lfloor \\sqrt{n} \\rfloor^2$ overlap square, which leaves the sum even and too large by $s^2$.\n\nAlso avoid taking $s = \\lceil \\sqrt{n} \\rceil$: for non-square $n$, $\\{1, \\dots, s\\}^2$ includes pairs with $dq > n$ outside $H_n$, so subtracting $s^2$ undercounts. At $n = 10$, $s = 4$ gives $2(10 + 5 + 3 + 2) - 16 = 24$ instead of $27$.',
    relations: [
      { kind: 'requires', target: '7/thm-7.8' },
    ],
  },
  {
    id: 'thm-7.10',
    chapter: 7,
    badge: 'Thm 7.10',
    title: "Beatty's Theorem (Rayleigh, 1894; Beatty, 1926)",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'beatty-partition',
    priority: 'essential',
    page: 256,
    bookFigure: 'Fig 7.5 · Golden Beatty Partition vs. Rational Trap (α = 3/2, β = 3)',
    statement:
      'Let $\\alpha, \\beta > 0$ be positive **irrational** real numbers such that $\\frac{1}{\\alpha} + \\frac{1}{\\beta} = 1$. Then the two sets (called **complementary Beatty sequences**) $A = \\{\\lfloor n\\alpha \\rfloor : n \\in \\mathbb{Z}_{>0}\\}$ and $B = \\{\\lfloor n\\beta \\rfloor : n \\in \\mathbb{Z}_{>0}\\}$ form a partition of the positive integers $\\mathbb{Z}_{>0}$; that is, $A \\cap B = \\emptyset$ and $A \\cup B = \\mathbb{Z}_{>0}$.',
    keyIdea:
      'Count how many terms across $A$ and $B$ fall in $\\{1, \\dots, N\\}$: $C(N) = \\left\\lfloor \\frac{N+1}{\\alpha} \\right\\rfloor + \\left\\lfloor \\frac{N+1}{\\beta} \\right\\rfloor$. Because the two arguments are irrational and sum to the integer $N + 1$, reflection symmetry forces $C(N) = (N + 1) - 1 = N$ for every $N \\ge 0$.',
    whyItWorks:
      'The sequences $\\lfloor n\\alpha \\rfloor$ and $\\lfloor n\\beta \\rfloor$ have asymptotic densities $1/\\alpha$ and $1/\\beta$ summing to $1$. Because irrationality prevents $(N + 1)/\\alpha$ and $(N + 1)/\\beta$ from ever hitting integers, the combined count up to $N$ is identically $N$, forcing $C(N) - C(N - 1) = 1$ at every step.',
    steps: [
      {
        label: '1. Strict monotonicity ensures distinct terms within A and B',
        whyMove: 'First verify $\\alpha, \\beta > 1$ from $1/\\alpha + 1/\\beta = 1$ so neither sequence ever repeats an integer or drops to $0$, making term-counting equal to set-size counting.',
        lines: [
          {
            math: '\\alpha, \\beta > 0 \\;\\land\\; \\frac{1}{\\alpha} + \\frac{1}{\\beta} = 1 \\implies \\frac{1}{\\alpha} < 1,\\; \\frac{1}{\\beta} < 1 \\implies \\alpha > 1,\\; \\beta > 1',
            reason: 'Because both reciprocals are positive and sum to $1$, each reciprocal lies strictly below $1$.',
          },
          {
            math: '(n + 1)\\alpha = n\\alpha + \\alpha > n\\alpha + 1 \\implies \\lfloor (n + 1)\\alpha \\rfloor \\ge \\lfloor n\\alpha + 1 \\rfloor = \\lfloor n\\alpha \\rfloor + 1',
            reason: 'For $n \\ge 1$, $\\alpha > 1$ gives $\\lfloor n\\alpha \\rfloor \\ge 1$, and $(n + 1)\\alpha > n\\alpha + 1$ guarantees $\\lfloor (n + 1)\\alpha \\rfloor \\ge \\lfloor n\\alpha \\rfloor + 1$ (likewise for $B$), so $A$ and $B$ are strictly increasing subsets of $\\mathbb{Z}_{>0}$ with zero repeats.',
            highlight: true,
          },
        ],
        math: ['\\frac{1}{\\alpha} + \\frac{1}{\\beta} = 1,\\; \\alpha, \\beta > 0 \\implies \\alpha > 1,\\; \\beta > 1 \\implies \\lfloor (n+1)\\alpha \\rfloor \\ge \\lfloor n\\alpha \\rfloor + 1'],
        note: 'Because $\\alpha > 1$ and $\\beta > 1$, every term satisfies $\\lfloor n\\alpha \\rfloor \\ge 1$ and $\\lfloor n\\beta \\rfloor \\ge 1$ (so $A, B \\subseteq \\mathbb{Z}_{>0}$), and consecutive multiples differ by more than $1$, making all terms within $A$ strictly increasing (no repeats) and likewise within $B$.',
        tag: 'seqA',
        chips: [
          { text: '$\\alpha > 1 \\implies A$ strictly increasing', tone: 'blue', tag: 'seqA' },
          { text: '$\\beta > 1 \\implies B$ strictly increasing', tone: 'gold', tag: 'seqB' },
        ],
      },
      {
        label: '2. Count combined terms C(N) in {1, …, N} via Universal Equivalence',
        whyMove: 'Count all terms from $A$ and $B$ in $\\{1, \\dots, N\\}$ together as $C(N)$ so irrationality turns the strict upper bound $n < (N + 1)/\\alpha$ directly into a floor.',
        lines: [
          {
            math: 'C(N) := \\bigl|A \\cap \\{1, \\dots, N\\}\\bigr| + \\bigl|B \\cap \\{1, \\dots, N\\}\\bigr| \\qquad (C(0) = 0)',
            reason: 'Because $A$ and $B$ have no internal repeats (Step 1), counting indices $n \\ge 1$ equals counting set elements.',
          },
          {
            math: '\\lfloor n\\alpha \\rfloor \\le N \\iff n\\alpha < N + 1 \\iff 1 \\le n < \\frac{N + 1}{\\alpha}',
            reason: 'An integer $\\lfloor n\\alpha \\rfloor$ is at most $N$ iff $n\\alpha$ stays strictly below $N + 1$.',
          },
          {
            math: '\\alpha, \\beta \\notin \\mathbb{Q} \\implies \\frac{N + 1}{\\alpha}, \\frac{N + 1}{\\beta} \\notin \\mathbb{Z} \\implies C(N) = \\left\\lfloor \\frac{N + 1}{\\alpha} \\right\\rfloor + \\left\\lfloor \\frac{N + 1}{\\beta} \\right\\rfloor',
            reason: 'Because $(N + 1)/\\alpha$ is never an integer, the strict count of positive integers below it equals its floor.',
            highlight: true,
          },
        ],
        math: [
          'C(N) := \\bigl|A \\cap \\{1, \\dots, N\\}\\bigr| + \\bigl|B \\cap \\{1, \\dots, N\\}\\bigr| \\qquad (C(0) = 0)',
          '\\lfloor n\\alpha \\rfloor \\le N \\iff n\\alpha < N + 1 \\iff n < \\frac{N + 1}{\\alpha}',
          '\\frac{N+1}{\\alpha} \\notin \\mathbb{Z} \\implies C(N) = \\left\\lfloor \\frac{N + 1}{\\alpha} \\right\\rfloor + \\left\\lfloor \\frac{N + 1}{\\beta} \\right\\rfloor',
        ],
        note: 'Let $C(N)$ count the combined number of terms from $A$ and $B$ in $\\{1, \\dots, N\\}$, with $C(0) = 0 = \\lfloor 1/\\alpha \\rfloor + \\lfloor 1/\\beta \\rfloor$ since $\\alpha, \\beta > 1$.\n\nIrrationality of $\\alpha$ and $\\beta$ ensures that $(N + 1)/\\alpha$ and $(N + 1)/\\beta$ are never integers, so the number of positive integers strictly below $(N + 1)/\\alpha$ is exactly $\\lfloor (N + 1)/\\alpha \\rfloor$.',
        isKeyManipulation: true,
        tag: 'seqB',
        chips: [
          { text: '$|A \\cap \\{1,\\dots,N\\}| = \\lfloor \\frac{N+1}{\\alpha} \\rfloor$', tone: 'blue', tag: 'seqA' },
          { text: '$|B \\cap \\{1,\\dots,N\\}| = \\lfloor \\frac{N+1}{\\beta} \\rfloor$', tone: 'gold', tag: 'seqB' },
        ],
      },
      {
        label: '3. Reflection symmetry pins C(N) = N identically',
        whyMove: 'Use $1/\\alpha + 1/\\beta = 1$ to show the two floor arguments sum to the integer $N + 1$, so Theorem 7.2’s reflection identity collapses $C(N)$ to $N$.',
        lines: [
          {
            math: '\\frac{N + 1}{\\alpha} + \\frac{N + 1}{\\beta} = (N + 1)\\left(\\frac{1}{\\alpha} + \\frac{1}{\\beta}\\right) = N + 1 \\implies \\frac{N + 1}{\\beta} = (N + 1) - \\frac{N + 1}{\\alpha}',
            reason: 'The two irrational arguments sum to the integer $N + 1$, so the second equals $(N + 1)$ minus the first.',
          },
          {
            math: 'C(N) = \\left\\lfloor \\frac{N + 1}{\\alpha} \\right\\rfloor + \\left\\lfloor (N + 1) - \\frac{N + 1}{\\alpha} \\right\\rfloor = (N + 1) + \\left\\lfloor \\frac{N + 1}{\\alpha} \\right\\rfloor + \\left\\lfloor -\\frac{N + 1}{\\alpha} \\right\\rfloor = N',
            reason: 'By Thm 7.2(1)–(2), integer shift extracts $N + 1$ and reflection of the non-integer $(N + 1)/\\alpha$ supplies $-1$, giving $C(N) = N$ for all $N \\ge 0$.',
            highlight: true,
          },
          {
            math: '\\mathbf{1}_{N \\in A} + \\mathbf{1}_{N \\in B} = C(N) - C(N - 1) = N - (N - 1) = 1 \\qquad (\\forall\\, N \\ge 1)',
            reason: 'Each positive integer $N$ belongs to one of $A$ or $B$ (never neither, never both), proving $A \\sqcup B = \\mathbb{Z}_{>0}$.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{N+1}{\\alpha} + \\frac{N+1}{\\beta} = (N+1)\\left(\\frac{1}{\\alpha} + \\frac{1}{\\beta}\\right) = N + 1 \\in \\mathbb{Z}',
          'C(N) = (N + 1) - 1 = N \\implies C(N) - C(N - 1) = 1 \\quad (\\forall N \\ge 1)',
        ],
        note: 'By Thm 7.2(1)–(2), integer shift pulls $N + 1$ outside and reflection of the non-integer $(N + 1)/\\alpha$ adds $-1$, forcing $C(N) = N$ for all $N \\ge 0$.\n\nThus $\\mathbf{1}_{N \\in A} + \\mathbf{1}_{N \\in B} = C(N) - C(N - 1) = 1$ for every $N \\ge 1$, proving $A \\cap B = \\emptyset$ and $A \\cup B = \\mathbb{Z}_{>0}$.',
        isKeyManipulation: true,
        tag: 'exact',
        chips: [{ text: '$C(N) - C(N-1) = 1 \\implies A \\sqcup B = \\mathbb{Z}_{>0}$', tone: 'green', tag: 'exact' }],
      },
      {
        label: '4. Rational counterexample (3/2, 3): collisions and gaps',
        whyMove: 'Test rational $\\alpha = 3/2, \\beta = 3$ to pinpoint how losing irrationality causes $N/\\alpha$ and $N/\\beta$ to hit integers simultaneously, creating paired gaps and collisions.',
        lines: [
          {
            math: '\\alpha = \\frac{3}{2},\\; \\beta = 3 \\implies \\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{2}{3} + \\frac{1}{3} = 1; \\quad A = \\{1, 3, 4, 6, 7, 9, \\dots\\},\\; B = \\{3, 6, 9, \\dots\\}',
            reason: 'Both sequences hit every positive multiple of $3$ while omitting every integer congruent to $2 \\pmod{3}$.',
          },
          {
            math: '\\frac{N}{\\alpha}, \\frac{N}{\\beta} \\in \\mathbb{Z}_{>0} \\implies C(N - 1) = \\left(\\frac{N}{\\alpha} - 1\\right) + \\left(\\frac{N}{\\beta} - 1\\right) = N - 2,\\; C(N) = \\frac{N}{\\alpha} + \\frac{N}{\\beta} = N',
            reason: 'For any rational pair $\\alpha = r/s, \\beta = r/(r - s)$ with $1/\\alpha + 1/\\beta = 1$, every multiple $N$ of $r$ (here $3 \\mid N$) satisfies $N/\\alpha, N/\\beta \\in \\mathbb{Z}_{>0}$: since $0 < 1/\\alpha, 1/\\beta < 1$, both $C(N - 2)$ and $C(N - 1)$ equal $N - 2$ (gap at $N - 1$), while $C(N) = N$ forces a double hit at $N$ ($C(N) - C(N - 1) = 2$).',
            highlight: true,
          },
        ],
        math: [
          '\\alpha = \\frac{3}{2},\\; \\beta = 3 \\implies \\frac{1}{\\alpha} + \\frac{1}{\\beta} = 1, \\quad \\text{yet } A = \\{1, 3, 4, 6, 7, 9, \\dots\\},\\; B = \\{3, 6, 9, \\dots\\}',
          'A \\cap B = 3\\mathbb{Z}_{>0} \\ne \\emptyset, \\qquad \\mathbb{Z}_{>0} \\setminus (A \\cup B) = \\{2, 5, 8, 11, \\dots\\} \\ne \\emptyset',
        ],
        note: 'Whenever $\\alpha, \\beta$ are rational with $1/\\alpha + 1/\\beta = 1$, there exist positive integers $N$ for which $N/\\alpha$ and $N/\\beta$ are both integers simultaneously.\n\nAt every such $N$, the strict bound $n < N/\\alpha$ leaves a gap at $N - 1$, where $C(N - 1) - C(N - 2) = 0$, followed at once by a collision $N \\in A \\cap B$, where $C(N) - C(N - 1) = 2$.',
        tag: 'coll',
        chips: [
          { text: 'Collisions $A \\cap B = 3\\mathbb{Z}_{>0}$', tone: 'red', tag: 'coll' },
          { text: 'Gaps $\\mathbb{Z}_{>0} \\setminus (A \\cup B) = \\{2, 5, 8, \\dots\\}$', tone: 'violet', tag: 'gap' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Direct Contradiction',
        summary: 'Prove A ∩ B = ∅ and A ∪ B = ℤ>0 directly by trapping an integer strictly between consecutive integers.',
        steps: [
          {
            label: '1. Disjointness (A ∩ B = ∅) by strict sandwich',
            whyMove: 'Assume a collision $k = \\lfloor i\\alpha \\rfloor = \\lfloor j\\beta \\rfloor$, isolate $1/\\alpha$ and $1/\\beta$ inside strict bounds, and add them using $1/\\alpha + 1/\\beta = 1$.',
            lines: [
              {
                math: 'k = \\lfloor i\\alpha \\rfloor = \\lfloor j\\beta \\rfloor \\implies k < i\\alpha < k + 1 \\;\\land\\; k < j\\beta < k + 1',
                reason: 'Irrationality of $\\alpha, \\beta$ sharpens $k \\le i\\alpha$ and $k \\le j\\beta$ into strict inequalities.',
              },
              {
                math: '\\frac{i}{k + 1} < \\frac{1}{\\alpha} < \\frac{i}{k}, \\quad \\frac{j}{k + 1} < \\frac{1}{\\beta} < \\frac{j}{k} \\xrightarrow{\\text{add}} \\frac{i + j}{k + 1} < 1 < \\frac{i + j}{k}',
                reason: 'Since $k \\ge 1$, dividing by $k$ and $k + 1$ preserves strict inequalities, and adding replaces $1/\\alpha + 1/\\beta$ with $1$.',
              },
              {
                math: 'k < i + j < k + 1 \\qquad (\\text{contradiction with } i + j \\in \\mathbb{Z})',
                reason: 'No integer lies strictly between consecutive integers $k$ and $k + 1$, proving $A \\cap B = \\emptyset$.',
                highlight: true,
              },
            ],
            math: [
              'k = \\lfloor i\\alpha \\rfloor = \\lfloor j\\beta \\rfloor \\implies k < i\\alpha < k+1 \\text{ and } k < j\\beta < k+1',
              '\\implies \\frac{i}{k+1} < \\frac{1}{\\alpha} < \\frac{i}{k},\\quad \\frac{j}{k+1} < \\frac{1}{\\beta} < \\frac{j}{k} \\implies \\frac{i+j}{k+1} < 1 < \\frac{i+j}{k} \\implies k < i + j < k + 1',
            ],
            note: 'Because $\\alpha, \\beta > 1$, any $k \\in A \\cap B$ satisfies $k \\ge 1$, so dividing by $k$ and $k + 1$ preserves the strict inequalities. The integer $i + j$ cannot lie strictly between $k$ and $k + 1$, proving $A \\cap B = \\emptyset$.',
            isKeyManipulation: true,
            tag: 'alt-disj',
            chips: [{ text: '$k < i+j < k+1$ (contradiction)', tone: 'red', tag: 'alt-disj' }],
          },
          {
            label: '2. Coverage (A ∪ B = ℤ>0) by maximizing i, j ≥ 0 with iα < k and jβ < k',
            whyMove: 'Assume $k \\ge 1$ is missed by both $A$ and $B$; stepping past the maximal multiples $i\\alpha < k$ and $j\\beta < k$ must leap all the way across $[k, k + 1)$.',
            lines: [
              {
                math: 'i := \\max\\{m \\in \\mathbb{Z}_{\\ge 0} : m\\alpha < k\\}, \\qquad j := \\max\\{m \\in \\mathbb{Z}_{\\ge 0} : m\\beta < k\\}',
                reason: 'Allowing $m = 0$ ensures both maxima exist even when $k < \\alpha$ or $k < \\beta$.',
              },
              {
                math: 'k \\notin A \\cup B \\implies i\\alpha < k < k + 1 < (i + 1)\\alpha \\;\\land\\; j\\beta < k < k + 1 < (j + 1)\\beta',
                reason: 'Irrationality blocks equality at $k$ and $k + 1$, while $k \\notin A \\cup B$ blocks $(i + 1)\\alpha$ and $(j + 1)\\beta$ from landing inside $(k, k + 1)$.',
              },
              {
                math: '\\frac{i}{k} < \\frac{1}{\\alpha} < \\frac{i + 1}{k + 1}, \\qquad \\frac{j}{k} < \\frac{1}{\\beta} < \\frac{j + 1}{k + 1}',
                reason: 'Solving both chains for $1/\\alpha$ and $1/\\beta$ isolates the two reciprocals for addition.',
                highlight: true,
              },
            ],
            math: [
              'i := \\max\\{m \\in \\mathbb{Z}_{\\ge 0} : m\\alpha < k\\},\\; j := \\max\\{m \\in \\mathbb{Z}_{\\ge 0} : m\\beta < k\\}',
              'k \\notin A \\cup B \\implies i\\alpha < k < k+1 < (i+1)\\alpha \\text{ and } j\\beta < k < k+1 < (j+1)\\beta \\implies \\frac{i}{k} < \\frac{1}{\\alpha} < \\frac{i+1}{k+1},\\; \\frac{j}{k} < \\frac{1}{\\beta} < \\frac{j+1}{k+1}',
            ],
            note: 'Allowing $i, j \\in \\mathbb{Z}_{\\ge 0}$ cleanly handles $k < \\alpha$ (where $i = 0$ still satisfies $0/k < 1/\\alpha$). Irrationality forbids equality at $k$ or $k+1$, and $k \\notin A$ forbids $k < (i+1)\\alpha < k+1$, forcing $(i+1)\\alpha > k+1$ and $(j+1)\\beta > k+1$.',
            tag: 'alt-cov1',
            chips: [{ text: '$(i+1)\\alpha > k+1,\\; (j+1)\\beta > k+1$', tone: 'blue', tag: 'alt-cov1' }],
          },
          {
            label: '3. Add bounds to trap k between consecutive integers',
            whyMove: 'Sum the two reciprocal inequalities from Step 2 to force $k$ strictly between $i + j$ and $i + j + 1$.',
            lines: [
              {
                math: '\\frac{i + j}{k} < \\frac{1}{\\alpha} + \\frac{1}{\\beta} = 1 < \\frac{i + j + 2}{k + 1}',
                reason: 'Adding the two pairs of strict inequalities replaces $1/\\alpha + 1/\\beta$ with $1$.',
              },
              {
                math: 'i + j < k \\;\\land\\; k + 1 < i + j + 2 \\implies i + j < k < i + j + 1 \\qquad (\\text{contradiction})',
                reason: 'No integer $k$ sits strictly between consecutive integers $i + j$ and $i + j + 1$, proving $A \\cup B = \\mathbb{Z}_{>0}$.',
                highlight: true,
              },
            ],
            math: ['\\frac{i+j}{k} < \\frac{1}{\\alpha} + \\frac{1}{\\beta} = 1 < \\frac{i+j+2}{k+1} \\implies i + j < k < i + j + 1'],
            note: 'No integer $k$ can lie strictly between consecutive integers $i + j$ and $i + j + 1$. That contradiction shows no integer is skipped, so $A \\cup B = \\mathbb{Z}_{>0}$.',
            isKeyManipulation: true,
            tag: 'alt-cov2',
            chips: [{ text: '$i+j < k < i+j+1$ (contradiction)', tone: 'green', tag: 'alt-cov2' }],
          },
        ],
      },
    ],
    takeaway:
      'Irrationality is essential: for rational $\\alpha = 3/2, \\beta = 3$ ($\\frac{2}{3} + \\frac{1}{3} = 1$), every multiple of $3$ appears in both $A$ and $B$, while every integer $\\equiv 2 \\pmod{3}$ is omitted.',
    pitfall:
      'Never drop irrationality when applying Beatty’s Theorem. When $\\alpha, \\beta \\in \\mathbb{Q}$ and both $(N + 1)/\\alpha$ and $(N + 1)/\\beta$ are integers, the strict bound $n < (N + 1)/\\alpha$ counts $(N + 1)/\\alpha - 1$ terms instead of $\\lfloor (N + 1)/\\alpha \\rfloor$.\n\nThat drops $C(N)$ to $N - 1$, creating a gap at $N$, and then places $N + 1$ in $A \\cap B$, a collision that raises $C(N + 1) - C(N)$ to $2$.',
    relations: [
      { kind: 'requires', target: '7/thm-7.2' },
      { kind: 'motivates', target: '7/thm-7.12' },
    ],
  },
  {
    id: 'thm-7.11',
    chapter: 7,
    badge: 'Thm 7.11',
    title: 'Algebraic Conjugate Integer Lock',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 258,
    bookFigure: 'Fig 7.6 · Unit-Interval Squeezing for αⁿ = Sₙ − βⁿ',
    statement:
      'Let $a, b \\in \\mathbb{Z}_{>0}$ with $b$ not a perfect square, and set $\\alpha = a + \\sqrt{b}$ and $\\beta = a - \\sqrt{b}$. Then for every integer $n \\ge 0$, the symmetric power sum $S_n := \\alpha^n + \\beta^n = (a + \\sqrt{b})^n + (a - \\sqrt{b})^n$ is an **even integer**. Consequently: (1) **Positive Tiny Conjugate** ($0 < \\beta < 1$, i.e., $(a-1)^2 < b < a^2$ with $a \\ge 2$): for every $n \\ge 1$, $0 < \\beta^n < 1$, so $\\lfloor \\alpha^n \\rfloor = S_n - 1$, $\\{\\alpha^n\\} = 1 - \\beta^n$, and $\\lim_{n \\to \\infty} \\{\\alpha^n\\} = 1$; (2) **Negative Tiny Conjugate** ($-1 < \\beta < 0$, i.e., $a^2 < b < (a+1)^2$): for $n \\ge 1$, $\\lfloor \\alpha^n \\rfloor = S_n - 1$ (even $n$) or $S_n$ (odd $n$), while $\\{\\alpha^n\\} = 1 - \\beta^n \\to 1$ along even $n$ and $-\\beta^n \\to 0$ along odd $n$.',
    keyIdea:
      'Pair $\\alpha^n$ with its Galois conjugate $\\beta^n$: binomial expansion cancels all odd powers of $\\sqrt{b}$ so $S_n = \\alpha^n + \\beta^n \\in 2\\mathbb{Z}$ is an integer, and $|\\beta| < 1$ traps $\\alpha^n = S_n - \\beta^n$ inside a single unit interval adjacent to $S_n$.',
    steps: [
      {
        label: '1. Binomial radical cancellation proves Sₙ ∈ 2ℤ',
        math: ['S_n = (a + \\sqrt{b})^n + (a - \\sqrt{b})^n = \\sum_{k=0}^n \\binom{n}{k} a^{n-k} (\\sqrt{b})^k \\bigl(1 + (-1)^k\\bigr) = 2\\sum_{j=0}^{\\lfloor n/2 \\rfloor} \\binom{n}{2j} a^{n-2j} b^j \\in 2\\mathbb{Z}'],
        note: 'Equivalently, $\\alpha, \\beta$ are roots of $t^2 - 2at + (a^2 - b) = 0$, so $S_0 = 2$, $S_1 = 2a$, and $S_{n+2} = 2a S_{n+1} - (a^2 - b) S_n \\in 2\\mathbb{Z}$ by induction (more generally, $S_n \\in \\mathbb{Z}$ for any $t^2 - At + B = 0$ with $A, B \\in \\mathbb{Z}$, and $S_n \\in 2\\mathbb{Z}$ whenever $A$ is even).',
        isKeyManipulation: true,
        tag: 'binom-cancel',
        chips: [{ text: '$S_n = \\alpha^n + \\beta^n \\in 2\\mathbb{Z}$', tone: 'blue', tag: 'binom-cancel' }],
      },
      {
        label: '2. Case 1: Positive tiny conjugate (0 < β < 1)',
        math: ['0 < \\beta < 1 \\implies 0 < \\beta^n < 1 \\implies S_n - 1 < \\alpha^n = S_n - \\beta^n < S_n \\implies \\lfloor \\alpha^n \\rfloor = S_n - 1,\\; \\{\\alpha^n\\} = 1 - \\beta^n \\to 1'],
        note: 'Because $\\alpha^n$ lies strictly less than $1$ unit below the even integer $S_n$, its floor is always the odd integer $S_n - 1$ and its fractional part $1 - \\beta^n$ converges to $1$.',
        isKeyManipulation: true,
        tag: 'pos-tiny',
        chips: [{ text: '$0 < \\beta < 1 \\implies \\lfloor \\alpha^n \\rfloor = S_n - 1$', tone: 'green', tag: 'pos-tiny' }],
      },
      {
        label: '3. Case 2: Negative tiny conjugate (−1 < β < 0)',
        math: [
          'n \\text{ even}:\\; 0 < \\beta^n < 1 \\implies \\lfloor \\alpha^n \\rfloor = S_n - 1,\\; \\{\\alpha^n\\} = 1 - \\beta^n \\to 1',
          'n \\text{ odd}:\\; -1 < \\beta^n < 0 \\implies S_n < S_n - \\beta^n < S_n + 1 \\implies \\lfloor \\alpha^n \\rfloor = S_n,\\; \\{\\alpha^n\\} = -\\beta^n \\to 0',
        ],
        note: 'When $-1 < \\beta < 0$ (such as $\\alpha = 1 + \\sqrt{2}$, $\\beta = 1 - \\sqrt{2}$), $\\alpha^n$ alternates above and below $S_n$ with the parity of $n$, so $\\lim_{n\\to\\infty} \\{\\alpha^n\\}$ does not exist.',
        isKeyManipulation: true,
        tag: 'neg-tiny',
        chips: [{ text: '$-1 < \\beta < 0 \\implies \\{\\alpha^n\\}$ oscillates $0 \\leftrightarrow 1$', tone: 'red', tag: 'neg-tiny' }],
      },
    ],
    takeaway:
      'For $(p + q\\sqrt{d})^n$ such as $(3 + 2\\sqrt{2})^n$, fold $q$ under the radical as $(3 + \\sqrt{8})^n$, check the sign of $\\beta = a - \\sqrt{b} \\in (-1, 1)$ before taking floors or limits, and use the linear recurrence $S_{n+2} = 2a S_{n+1} - (a^2 - b) S_n$ for divisibility (WE 7.19).',
    pitfall:
      'Never write $\\lim_{n \\to \\infty} \\{(a + \\sqrt{b})^n\\} = 1$ without verifying $0 < a - \\sqrt{b} < 1$. If $-1 < \\beta < 0$, as with $1 - \\sqrt{2}$, the fractional part alternates between $0$ and $1$.\n\nLikewise, if $|\\beta| > 1$, as with $4 - \\sqrt{5}$, then $\\beta^n$ leaves $(-1, 1)$ and $\\lfloor \\alpha^n \\rfloor$ is no longer pinned to $S_n - 1$.',
    relations: [
      { kind: 'motivates', target: '7/l3.2' },
    ],
  },
  {
    id: 'thm-7.12',
    chapter: 7,
    badge: 'Thm 7.12',
    title: 'Dirichlet’s Approximation Theorem (Pigeonhole on Fractional Parts)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    source: 'Dirichlet (1842) · Pigeonhole Masterpiece',
    statement:
      'For every real number $\\alpha \\in \\mathbb{R}$ and every positive integer $N \\ge 1$, there exist integers $p, q$ with $1 \\le q \\le N$ such that $|q\\alpha - p| < \\frac{1}{N}$ (equivalently, $\\bigl|\\alpha - \\frac{p}{q}\\bigr| < \\frac{1}{qN}$, which implies $\\bigl|\\alpha - \\frac{p}{q}\\bigr| < \\frac{1}{q^2}$).',
    keyIdea:
      'Partition $[0, 1)$ into $N$ equal subintervals of width $1/N$ and place the $N + 1$ fractional parts $\\{0\\alpha\\}, \\{1\\alpha\\}, \\dots, \\{N\\alpha\\}$ into them: by Pigeonhole, two multiples fall in the same subinterval, so their difference $q\\alpha = (k - j)\\alpha$ lies within $1/N$ of an integer.',
    whyItWorks:
      'Rounding $\\alpha$ with a fixed denominator $q$ only guarantees error at most $1/(2q)$. Allowing $q$ to range up to $N$ and colliding two fractional parts inside one of $N$ subintervals gains an extra factor of $1/q$, tightening the error bound to $1/(qN) \\le 1/q^2$.',
    steps: [
      {
        label: '1. Partition [0, 1) Into N Subintervals of Width 1/N',
        math: [
          '[0, 1) = \\left[0, \\frac{1}{N}\\right) \\sqcup \\left[\\frac{1}{N}, \\frac{2}{N}\\right) \\sqcup \\dots \\sqcup \\left[\\frac{N - 1}{N}, 1\\right)',
        ],
        note: 'These $N$ disjoint half-open subintervals cover $[0, 1)$, and any two real numbers in the same subinterval differ by strictly less than $1/N$ because each right endpoint is excluded.',
        tag: 'dir-bins',
        chips: [{ text: '$N$ subintervals of width $1/N$', tone: 'blue', tag: 'dir-bins' }],
      },
      {
        label: '2. Place N + 1 Fractional Parts and Apply Pigeonhole',
        math: [
          '\\{0\\alpha\\},\\; \\{1\\alpha\\},\\; \\{2\\alpha\\},\\; \\dots,\\; \\{N\\alpha\\} \\in [0, 1) \\quad (N + 1 \\text{ points, } N \\text{ subintervals})',
          '\\implies \\exists\\, 0 \\le j < k \\le N \\text{ with } \\bigl|\\{k\\alpha\\} - \\{j\\alpha\\}\\bigr| < \\frac{1}{N}',
        ],
        note: 'Including $0\\alpha$ alongside $1\\alpha, \\dots, N\\alpha$ gives $N + 1$ fractional parts distributed across $N$ subintervals. By the Pigeonhole Principle, two distinct indices $0 \\le j < k \\le N$ land in the same subinterval.',
        isKeyManipulation: true,
        tag: 'dir-php',
        chips: [{ text: '$N + 1$ points in $N$ subintervals', tone: 'gold', tag: 'dir-php' }],
      },
      {
        label: '3. Subtract to Build (p, q) with 1 ≤ q ≤ N',
        math: [
          'q := k - j \\in \\{1, \\dots, N\\}, \\qquad p := \\lfloor k\\alpha \\rfloor - \\lfloor j\\alpha \\rfloor \\in \\mathbb{Z}',
          '|q\\alpha - p| = \\bigl|(k\\alpha - \\lfloor k\\alpha \\rfloor) - (j\\alpha - \\lfloor j\\alpha \\rfloor)\\bigr| = \\bigl|\\{k\\alpha\\} - \\{j\\alpha\\}\\bigr| < \\frac{1}{N}',
        ],
        note: 'Rewriting $\\{k\\alpha\\} = k\\alpha - \\lfloor k\\alpha \\rfloor$ converts the subinterval bound directly into $|q\\alpha - p| < 1/N$. Dividing both sides by $q \\le N$ yields the quadratic bound $|\\alpha - p/q| < 1/(qN) \\le 1/q^2$.',
        isKeyManipulation: true,
        tag: 'dir-fin',
        chips: [{ text: '$|\\alpha - p/q| < 1/q^2$', tone: 'green', tag: 'dir-fin' }],
      },
    ],
    takeaway:
      'Whenever a problem asks to approximate an irrational $\\alpha$ closely by $p/q$ (or force $\\{q\\alpha\\}$ small), place $\\{0\\alpha\\}, \\dots, \\{N\\alpha\\}$ into $N$ subintervals of width $1/N$; Pigeonhole immediately yields $|q\\alpha - p| < 1/N$.',
    pitfall:
      'Do not omit $0\\alpha$ from the list (using only $1\\alpha, \\dots, N\\alpha$ gives $N$ points for $N$ subintervals unless you treat $[0, 1/N)$ separately), and do not confuse the guaranteed range $1 \\le q \\le N$ with $q = N$ or drop the factor $1/q$ when dividing $|q\\alpha - p| < 1/N$ by $q$.',
    relations: [
      { kind: 'requires', target: '7/def-7.1' },
    ],
  },
];
