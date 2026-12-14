import type { ProofItemData } from './types';

export const CH02_PROBLEM_ITEMS: ProofItemData[] = [
  // =========================================================================
  // LEVEL 2: OFFICIAL ISI & CMI PAST QUESTIONS + TITU CORE (L2.1 – L2.17, 17 items)
  // =========================================================================
  {
    id: 'l2.1',
    chapter: 2,
    badge: 'L2.1',
    title: 'CMI 2010, Part A, Q11',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2010 Part A Q11',
    isPyq: true,
    priority: 'essential',
    page: 80,
    statement:
      'Using the fact that $\\sqrt{n}$ is an irrational number whenever $n$ is not a perfect square, show that $S = \\sqrt{3} + \\sqrt{7} + \\sqrt{21}$ is irrational.',
    keyIdea:
      'Shift $\\sqrt{21}$ to the rational side and square once to make $\\sqrt{21}$ the ONLY surviving radical, then divide by $2(S + 1) > 0$.',
    steps: [
      {
        label: '1. Shift √21 to the Rational Side & Square',
        math: [
          '\\sqrt{3} + \\sqrt{7} = S - \\sqrt{21}',
          '(\\sqrt{3} + \\sqrt{7})^2 = (S - \\sqrt{21})^2 \\implies 10 + 2\\sqrt{21} = S^2 + 21 - 2S\\sqrt{21}',
        ],
        note: 'Because $\\sqrt{3}\\cdot\\sqrt{7} = \\sqrt{21}$, squaring both sides produces the EXACT same radical $\\sqrt{21}$ on left and right!',
        isKeyManipulation: true,
        tag: 'c10-sq',
        chips: [{ text: '$10 + 2\\sqrt{21} = S^2 + 21 - 2S\\sqrt{21}$', tone: 'gold', tag: 'c10-sq' }],
      },
      {
        label: '2. Collect √21 and Verify Nonzero Denominator',
        math: ['2(S + 1)\\sqrt{21} = S^2 + 11, \\qquad S = \\sqrt{3} + \\sqrt{7} + \\sqrt{21} > 0 \\implies 2(S + 1) > 2 \\neq 0'],
        note: 'Before dividing both sides by $2(S + 1)$, check that it cannot be zero: since $S \\ge 0$ is a sum of positive quantities, $2(S + 1) \\ge 2 > 0$, making the division 100% legal.',
        tag: 'c10-den',
        chips: [{ text: '$2(S + 1) > 2 \\neq 0$', tone: 'blue', tag: 'c10-den' }],
      },
      {
        label: '3. Isolate √21 ∈ Q and Contradict Non-Squareness',
        math: ['\\sqrt{21} = \\frac{S^2 + 11}{2(S + 1)} \\in \\mathbb{Q}, \\qquad 4^2 = 16 < 21 < 25 = 5^2 \\implies \\sqrt{21} \\notin \\mathbb{Q}'],
        note: 'Since $21$ is not a perfect square, $\\sqrt{21}$ is irrational, contradiction. Therefore $S \\notin \\mathbb{Q}$.',
        tag: 'c10-done',
        chips: [{ text: '$S \\notin \\mathbb{Q}$', tone: 'green', tag: 'c10-done' }],
      },
    ],
    takeaway:
      'For a three-radical sum $\\sqrt{a} + \\sqrt{b} + \\sqrt{ab}$, always move the product radical $\\sqrt{ab}$ to the rational side before squaring: $(\\sqrt{a}+\\sqrt{b})^2$ produces the exact same radical $\\sqrt{ab}$ as $(S - \\sqrt{ab})^2$, allowing a linear solve in one step.',
    relations: [
      { kind: 'requires', target: '2/thm-2.16' },
    ],
  },
  {
    id: 'l2.2',
    chapter: 2,
    badge: 'L2.2',
    title: 'CMI 2012, Part A, Q3',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2012 Part A Q3',
    isPyq: true,
    priority: 'essential',
    page: 81,
    statement: 'Prove that $\\dfrac{\\ln(12)}{\\ln(18)}$ is irrational.',
    keyIdea:
      'Set $\\dfrac{\\ln(12)}{\\ln(18)} = \\dfrac{p}{q}$ with $p, q \\in \\mathbb{Z}_{>0}$, exponentiate to $12^q = 18^p$, and compare exponents of $2$ and $3$ via Theorem 2.7.',
    steps: [
      {
        label: '1. Exponentiate the Assumed Rational Ratio',
        math: [
          '\\frac{\\ln(12)}{\\ln(18)} = \\frac{p}{q} \\quad (p, q \\in \\mathbb{Z}_{>0})',
          'q\\ln(12) = p\\ln(18) \\implies \\ln(12^q) = \\ln(18^p) \\implies 12^q = 18^p',
        ],
        note: 'Because $12 > 1$ and $18 > 1$, both logarithms are positive, so any rational ratio uses $p, q \\in \\mathbb{Z}_{>0}$.',
        tag: 'c12-exp',
        chips: [{ text: '$12^q = 18^p$', tone: 'blue', tag: 'c12-exp' }],
      },
      {
        label: '2. Expand Canonical Prime Factorizations',
        math: ['(2^2 \\cdot 3)^q = (2 \\cdot 3^2)^p \\implies 2^{2q} \\cdot 3^q = 2^p \\cdot 3^{2p}'],
        note: 'Both sides share the exact same prime support $\\{2, 3\\}$, so FTA uniqueness matches exponents of $2$ and $3$ separately.',
        isKeyManipulation: true,
        tag: 'c12-fta',
        chips: [{ text: '$2^{2q} 3^q = 2^p 3^{2p}$', tone: 'gold', tag: 'c12-fta' }],
      },
      {
        label: '3. Solve Exponent System to Contradict q > 0',
        math: ['2q = p \\;\\text{ and }\\; q = 2p \\implies q = 4q \\implies 3q = 0 \\implies q = 0 \\notin \\mathbb{Z}_{>0}'],
        note: 'Matching the prime $2$ gives $2q = p$ while matching the prime $3$ gives $q = 2p$; substituting yields $q = 4q \\implies q = 0$, contradicting $q > 0$ and proving $\\ln(12)/\\ln(18)$ is irrational!',
        tag: 'c12-done',
        chips: [{ text: '$q = 4q \\implies \\ln 12 / \\ln 18 \\notin \\mathbb{Q}$', tone: 'green', tag: 'c12-done' }],
      },
    ],
    takeaway:
      'Even when $a$ and $b$ share the exact same prime divisors (like $12 = 2^2\\cdot 3$ and $18 = 2\\cdot 3^2$), Theorem 2.16(2) shows $\\ln a / \\ln b \\in \\mathbb{Q}$ fails unless their exponent vectors are proportional: here $(2, 1)$ is not a scalar multiple of $(1, 2)$.',
    relations: [
      { kind: 'requires', target: '2/thm-2.16' },
      { kind: 'requires', target: '2/thm-2.7' },
    ],
  },
  {
    id: 'l2.3',
    chapter: 2,
    badge: 'L2.3',
    title: 'CMI 2014, Part A, Q1',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2014 Part A Q1',
    isPyq: true,
    page: 81,
    statement:
      'Let $\\alpha, \\beta$ and $c$ be positive numbers less than $1$, with $c$ rational and $\\alpha, \\beta$ irrational. Determine which of the following must be true: (a) The number $\\alpha + \\beta$ must be irrational. (b) The infinite sum $\\sum_{i=0}^{\\infty} \\alpha c^i = \\alpha + \\alpha c + \\alpha c^2 + \\cdots$ must be irrational. (c) The value of the integral $\\int_0^\\pi (\\beta \\cos x + c)\\,dx$ must be irrational.',
    keyIdea:
      'Disprove (a) using complementary irrationals on $(0, 1)$, evaluate the geometric series to $\\alpha/(1-c)$ in (b), and compute the definite integral directly to $c\\pi$ in (c).',
    steps: [
      {
        label: '1. Part (a): FALSE via Complementary Counterexample',
        math: ['\\alpha = \\frac{1}{\\sqrt{2}} \\in (0, 1) \\setminus \\mathbb{Q}, \\qquad \\beta = 1 - \\frac{1}{\\sqrt{2}} \\in (0, 1) \\setminus \\mathbb{Q} \\implies \\alpha + \\beta = 1 \\in \\mathbb{Q}'],
        note: 'Both $\\alpha$ and $\\beta$ lie in $(0, 1)$ and are irrational (since $\\sqrt{2} \\notin \\mathbb{Q}$ by Thm 2.16(1)), yet their sum is rational.',
        tag: 'c14-a',
        chips: [{ text: '(a) FALSE: $\\alpha + \\beta = 1$', tone: 'red', tag: 'c14-a' }],
      },
      {
        label: '2. Part (b): TRUE via Geometric Series Closure',
        math: [
          '0 < c < 1 \\implies \\sum_{i=0}^{\\infty} \\alpha c^i = \\frac{\\alpha}{1 - c}',
          'r := \\frac{\\alpha}{1 - c} \\in \\mathbb{Q} \\implies \\alpha = r(1 - c) \\in \\mathbb{Q} \\quad (\\text{contradiction})',
        ],
        note: 'Since $c \\in \\mathbb{Q}$ implies $1 - c \\in \\mathbb{Q} \\setminus \\{0\\}$, dividing an irrational $\\alpha$ by a nonzero rational stays irrational.',
        isKeyManipulation: true,
        tag: 'c14-b',
        chips: [{ text: '(b) TRUE: $\\alpha/(1-c) \\notin \\mathbb{Q}$', tone: 'gold', tag: 'c14-b' }],
      },
      {
        label: '3. Part (c): TRUE via Definite Integral Evaluation',
        math: [
          '\\int_0^{\\pi} (\\beta \\cos x + c)\\,dx = \\bigl[\\beta \\sin x + cx\\bigr]_0^{\\pi} = \\beta(\\sin \\pi - \\sin 0) + c\\pi = c\\pi',
          'q := c\\pi \\in \\mathbb{Q} \\; (c \\in (0,1) \\cap \\mathbb{Q}) \\implies \\pi = \\frac{q}{c} \\in \\mathbb{Q} \\quad (\\text{contradiction})',
        ],
        note: 'Because $c \\neq 0$ is rational and $\\pi$ is irrational, $c\\pi$ must be irrational. Hence ONLY (b) and (c) must be true.',
        tag: 'c14-c',
        chips: [{ text: 'Only (b) and (c) TRUE', tone: 'green', tag: 'c14-c' }],
      },
    ],
    takeaway:
      'Remember the asymmetry of $\\mathbb{Q}$ vs. $\\mathbb{R} \\setminus \\mathbb{Q}$: adding or multiplying two irrationals can cancel into $\\mathbb{Q}$ (test $1/\\sqrt{2}$ and $1 - 1/\\sqrt{2}$), whereas multiplying or dividing an irrational by a NONZERO rational always stays irrational.',
    relations: [
      { kind: 'requires', target: '2/thm-2.16' },
    ],
  },
  {
    id: 'l2.4',
    chapter: 2,
    badge: 'L2.4',
    title: 'CMI 2017, Part A, Q4',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2017 Part A Q4',
    isPyq: true,
    priority: 'essential',
    page: 82,
    statement:
      'Positive integers $a$ and $b$, possibly equal, are chosen randomly from among the divisors of $400$. The numbers $a, b$ are chosen independently, each divisor being equally likely to be chosen. Find the probability that $\\gcd(a, b) = 1$ and $\\operatorname{lcm}(a, b) = 400$.',
    keyIdea:
      'Factor $400 = 2^4\\cdot 5^2$, count all $\\tau(400)^2 = 225$ ordered divisor pairs, and use Theorem 2.13(3) to force $\\{v_p(a), v_p(b)\\} = \\{0, v_p(400)\\}$ at $p \\in \\{2, 5\\}$.',
    steps: [
      {
        label: '1. Count Total Ordered Divisor Pairs (Sample Space)',
        math: ['400 = 2^4 \\cdot 5^2 \\implies \\tau(400) = (4 + 1)(2 + 1) = 15 \\implies 15 \\times 15 = 225 \\text{ pairs}'],
        note: 'Choosing $a$ and $b$ independently and uniformly among the $15$ divisors gives $225$ equally likely ordered pairs $(a, b)$.',
        tag: 'c17-space',
        chips: [{ text: '$\\tau(400)^2 = 225$', tone: 'blue', tag: 'c17-space' }],
      },
      {
        label: '2. Enforce gcd = 1 and lcm = 400 per Prime',
        math: [
          'a = 2^{x_1} 5^{y_1},\\; b = 2^{x_2} 5^{y_2} \\implies \\begin{cases} \\min(x_1, x_2) = 0,\\; \\max(x_1, x_2) = 4, \\\\ \\min(y_1, y_2) = 0,\\; \\max(y_1, y_2) = 2. \\end{cases}',
        ],
        note: 'By Theorem 2.13(3), $(x_1, x_2) \\in \\{(0,4), (4,0)\\}$ ($2$ choices) and $(y_1, y_2) \\in \\{(0,2), (2,0)\\}$ ($2$ choices).',
        isKeyManipulation: true,
        tag: 'c17-fav',
        chips: [{ text: '$2 \\times 2 = 4$ favorable pairs', tone: 'gold', tag: 'c17-fav' }],
      },
      {
        label: '3. List Favorable Pairs & Compute Probability',
        math: [
          '\\text{Favorable } (a, b) \\in \\{(1, 400),\\, (16, 25),\\, (25, 16),\\, (400, 1)\\}',
          'P = \\frac{4}{225}',
        ],
        note: 'Since $400 = 2^4 \\cdot 5^2$ has $\\tau(400) = 5 \\cdot 3 = 15$ divisors, there are $15 \\times 15 = 225$ equally likely ordered pairs $(a, b)$; only the $4$ coprime pairs listed above have $\\operatorname{lcm} = 400$, giving probability $4/225$.',
        tag: 'c17-ans',
        chips: [{ text: '$P = 4/225$', tone: 'green', tag: 'c17-ans' }],
      },
    ],
    takeaway:
      'For any $N = p_1^{e_1} \\cdots p_k^{e_k}$, the probability that two random divisors satisfy $\\gcd(a,b) = 1$ and $\\operatorname{lcm}(a,b) = N$ is simply $\\dfrac{2^k}{\\tau(N)^2}$: each prime power $p_i^{e_i}$ must go wholly to $a$ or wholly to $b$.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'motivates', target: '2/l2.7' },
    ],
  },
  {
    id: 'l2.5',
    chapter: 2,
    badge: 'L2.5',
    title: 'CMI 2011, Part C, Q1',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2011 Part C Q1',
    isPyq: true,
    priority: 'essential',
    page: 83,
    statement:
      'Show that there are exactly $16$ pairs of integers $(x, y)$ such that $11x + 8y + 17 = xy$.',
    keyIdea:
      'Rearrange and factor by SFFT (Theorem 2.15(1)) into $(x - 8)(y - 11) = 105$, then count BOTH positive and negative integer divisors of $105 = 3\\cdot 5\\cdot 7$.',
    steps: [
      {
        label: '1. Rearrange & Factor via SFFT',
        math: ['xy - 11x - 8y = 17 \\xrightarrow{+88} (x - 8)(y - 11) = 17 + 88 = 105'],
        note: 'Notice the cross-terms $xy - 11x - 8y$: adding $8 \\cdot 11 = 88$ to both sides completes the rectangle $(x - 8)(y - 11) = 105$ (Simon\'s trick), turning a messy equation into a finite divisor-pair lookup!',
        isKeyManipulation: true,
        tag: 'c11-sfft',
        chips: [{ text: '$(x - 8)(y - 11) = 105$', tone: 'gold', tag: 'c11-sfft' }],
      },
      {
        label: '2. Biject Solutions with All Nonzero Integer Divisors of 105',
        math: ['(x, y) = \\left(8 + d,\\; 11 + \\frac{105}{d}\\right) \\qquad (d \\in \\mathbb{Z} \\setminus \\{0\\},\\; d \\mid 105)'],
        note: 'Because $x, y$ range over ALL of $\\mathbb{Z}$ (not just $\\mathbb{Z}_{>0}$), EVERY positive and negative divisor $d \\mid 105$ yields a unique integer pair $(x, y)$.',
        tag: 'c11-bij',
        chips: [{ text: '$d \\in \\mathbb{Z},\\; d \\mid 105$', tone: 'blue', tag: 'c11-bij' }],
      },
      {
        label: '3. Count Signed Divisors of 105 = 3 · 5 · 7',
        math: ['105 = 3^1 \\cdot 5^1 \\cdot 7^1 \\implies \\tau(105) = 2\\cdot 2\\cdot 2 = 8 \\implies 2\\tau(105) = 16 \\text{ pairs}'],
        note: 'The $16$ divisors $\\{\\pm 1, \\pm 3, \\pm 5, \\pm 7, \\pm 15, \\pm 21, \\pm 35, \\pm 105\\}$ produce exactly $16$ integer pairs $(x, y)$.',
        tag: 'c11-ans',
        chips: [{ text: '$2\\tau(105) = 16$ pairs', tone: 'green', tag: 'c11-ans' }],
      },
    ],
    takeaway:
      'Over $\\mathbb{Z}^2$ (not $\\mathbb{Z}_{>0}^2$), every SFFT equation $(x - b)(y - a) = K$ ($K \\neq 0$) has exactly $2\\tau(|K|)$ solutions, never forget the factor of $2$ for negative divisors!',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '2/thm-2.15' },
      { kind: 'motivates', target: '11/we-11.16' },
    ],
  },
  {
    id: 'l2.6',
    chapter: 2,
    badge: 'L2.6',
    title: 'ISI 2016 Sample UGB, Q48',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB Q48',
    isPyq: true,
    priority: 'essential',
    page: 83,
    statement:
      'Suppose $S$ is the set of all positive integers. For $a, b \\in S$, define $a * b = \\dfrac{\\operatorname{lcm}(a, b)}{\\gcd(a, b)}$. For example, $8 * 12 = 6$. Show that exactly two of the following three properties are satisfied: (a) If $a, b \\in S$ then $a * b \\in S$. (b) $(a * b) * c = a * (b * c)$ for all $a, b, c \\in S$. (c) There exists an element $i \\in S$ such that $a * i = a$ for all $a \\in S$.',
    keyIdea:
      'Translate $a * b$ via Theorem 2.13(3) into the coordinatewise valuation formula $v_p(a * b) = |v_p(a) - v_p(b)|$, verify closure and identity $i = 1$, and refute associativity on $(2, 4, 8)$.',
    steps: [
      {
        label: '1. Translate a * b to p-adic Valuation Coordinates',
        math: ['v_p(a * b) = v_p(\\operatorname{lcm}(a, b)) - v_p(\\gcd(a, b)) = \\max(v_p(a), v_p(b)) - \\min(v_p(a), v_p(b)) = |v_p(a) - v_p(b)|'],
        note: 'For every prime $p$, the operation $*$ is simply absolute difference $|x - y|$ on prime exponents!',
        isKeyManipulation: true,
        tag: 'i16u48-vp',
        chips: [{ text: '$v_p(a * b) = |v_p(a) - v_p(b)|$', tone: 'gold', tag: 'i16u48-vp' }],
      },
      {
        label: '2. Property (a) Closure & Property (c) Identity HOLD',
        math: [
          '\\gcd(a,b) \\mid a \\mid \\operatorname{lcm}(a,b) \\implies \\gcd(a,b) \\mid \\operatorname{lcm}(a,b) \\implies a * b \\in \\mathbb{Z}_{>0} = S',
          'i = 1 \\in S:\\quad a * 1 = \\frac{\\operatorname{lcm}(a, 1)}{\\gcd(a, 1)} = \\frac{a}{1} = a \\quad (\\forall a \\in S)',
        ],
        note: 'Equivalently, $|v_p(a) - v_p(b)| \\ge 0$ guarantees closure, and $v_p(1) = 0$ gives $|v_p(a) - 0| = v_p(a)$ for identity.',
        tag: 'i16u48-ac',
        chips: [{ text: '(a) & (c) HOLD ($i = 1$)', tone: 'blue', tag: 'i16u48-ac' }],
      },
      {
        label: '3. Property (b) Associativity FAILS on (2, 4, 8)',
        math: [
          '(2 * 4) * 8 = \\frac{4}{2} * 8 = 2 * 8 = \\frac{8}{2} = 4',
          '2 * (4 * 8) = 2 * \\frac{8}{4} = 2 * 2 = \\frac{2}{2} = 1 \\neq 4',
        ],
        note: 'At $p = 2$, this reflects $||1 - 2| - 3| = 2 \\neq 0 = |1 - |2 - 3||$. Hence exactly two properties, (a) and (c), hold.',
        tag: 'i16u48-b',
        chips: [{ text: '(b) FAILS: $4 \\neq 1$', tone: 'green', tag: 'i16u48-b' }],
      },
    ],
    takeaway:
      'Whenever a binary operation on $\\mathbb{Z}_{>0}$ is defined via $\\gcd$ and $\\operatorname{lcm}$, translate it into $v_p$ coordinates immediately: $\\operatorname{lcm}(a,b)/\\gcd(a,b)$ is simply $|x - y|$ on exponents, instantly explaining $i = 1$ ($x = 0$) and refuting associativity on $(1, 2, 3)$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.5' },
      { kind: 'requires', target: '2/thm-2.13' },
    ],
  },
  {
    id: 'l2.7',
    chapter: 2,
    badge: 'L2.7',
    title: 'ISI UGA 2021, Q3',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2021 Q3',
    isPyq: true,
    priority: 'essential',
    page: 84,
    statement:
      'The number of ways one can express $2^2 3^3 5^5 7^7$ as a product of two numbers $a$ and $b$, where $\\gcd(a, b) = 1$, and $1 < a < b$, is: (A) $5$  (B) $6$  (C) $7$  (D) $8$.',
    keyIdea:
      'Coprimality forces each of the $4$ prime-power blocks $\\{2^2, 3^3, 5^5, 7^7\\}$ to go entirely to $a$ or entirely to $b$ ($2^4 = 16$ ordered pairs); discard $(1, N)$ and $(N, 1)$, then halve for $a < b$.',
    steps: [
      {
        label: '1. Count Coprime Ordered Factorizations ab = N',
        math: ['N = 2^2 \\cdot 3^3 \\cdot 5^5 \\cdot 7^7', '\\gcd(a, b) = 1 \\implies \\forall p \\in \\{2,3,5,7\\},\\; p^{v_p(N)} \\mid a \\text{ or } p^{v_p(N)} \\mid b \\implies 2^4 = 16'],
        note: 'By Theorem 2.13(1),(3), $\\min(v_p(a), v_p(b)) = 0$ and $v_p(a) + v_p(b) = v_p(N)$, so each prime-power block stays intact.',
        isKeyManipulation: true,
        tag: 'i21-blocks',
        chips: [{ text: '$2^4 = 16$ ordered pairs', tone: 'gold', tag: 'i21-blocks' }],
      },
      {
        label: '2. Discard Trivial Pairs & Enforce 1 < a < b',
        math: ['16 - 2 = 14 \\text{ ordered pairs with } a > 1,\\; b > 1', 'a \\neq b \\;(\\text{else } a = \\gcd(a,a) = 1) \\implies \\frac{14}{2} = 7 \\text{ ways}'],
        note: 'Removing $(1, N)$ and $(N, 1)$ leaves $14$ ordered pairs with $a \\neq b$; pairing $(a,b)$ with $(b,a)$ puts exactly $7$ in $1 < a < b$.',
        tag: 'i21-half',
        chips: [{ text: '$(2^4 - 2)/2 = 7$', tone: 'blue', tag: 'i21-half' }],
      },
      {
        label: '3. Confirm Option (C) & General Formula',
        math: ['\\text{General } k \\text{ distinct primes}:\\quad \\frac{2^k - 2}{2} = 2^{k-1} - 1 = 2^3 - 1 = 7 \\quad \\text{Option (C)}'],
        note: 'The exponents $2, 3, 5, 7$ do not affect the count at all, only the number of distinct prime factors $k = 4$ matters.',
        tag: 'i21-ans',
        chips: [{ text: 'Option (C) · $7$', tone: 'green', tag: 'i21-ans' }],
      },
    ],
    takeaway:
      'Notice the exponents $(2, 3, 5, 7)$ are pure distractors! For any $N$ with $k$ distinct prime factors, the number of coprime factorizations $N = ab$ with $1 < a < b$ depends ONLY on $k$: it equals $2^{k-1} - 1$.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
    ],
  },
  {
    id: 'l2.8',
    chapter: 2,
    badge: 'L2.8',
    title: 'ISI 2016 Model UGA, Q24',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Model UGA Q24',
    isPyq: true,
    priority: 'essential',
    page: 84,
    statement:
      'What is the number of ordered triplets $(a, b, c)$, where $a, b, c$ are positive integers (not necessarily distinct), such that $abc = 1000$? (A) $64$  (B) $100$  (C) $200$  (D) $560$.',
    keyIdea:
      'Factor $1000 = 2^3 \\cdot 5^3$ and distribute the exponents of $2$ and $5$ independently among $(a, b, c)$ using stars-and-bars.',
    steps: [
      {
        label: '1. Decouple abc = 1000 by Prime Exponents',
        math: [
          '1000 = 2^3 \\cdot 5^3 \\implies a = 2^{x_1} 5^{y_1},\\; b = 2^{x_2} 5^{y_2},\\; c = 2^{x_3} 5^{y_3}',
          'x_1 + x_2 + x_3 = 3 \\quad \\text{and} \\quad y_1 + y_2 + y_3 = 3 \\qquad (x_i, y_i \\in \\mathbb{Z}_{\\ge 0})',
        ],
        note: 'By Theorem 2.7, every positive integer triple $(a, b, c)$ with $abc = 1000$ corresponds bijectively to two independent nonnegative integer sum solutions.',
        isKeyManipulation: true,
        tag: 'i16m24-dec',
        chips: [{ text: '$\\sum x_i = 3,\\; \\sum y_i = 3$', tone: 'gold', tag: 'i16m24-dec' }],
      },
      {
        label: '2. Apply Stars-and-Bars to Each Prime',
        math: ['\\#\\{(x_1, x_2, x_3)\\} = \\binom{3 + 3 - 1}{3 - 1} = \\binom{5}{2} = 10, \\qquad \\#\\{(y_1, y_2, y_3)\\} = \\binom{5}{2} = 10'],
        note: 'For $p = 2$, distributing $3$ identical powers among $3$ slots $(x_1, x_2, x_3)$ via Stars-and-Bars gives $\\binom{3 + 3 - 1}{3 - 1} = \\binom{5}{2} = 10$ choices; $p = 5$ has the exact same exponent $3$, giving $10$ choices too.',
        tag: 'i16m24-sb',
        chips: [{ text: '$\\binom{5}{2} = 10$ per prime', tone: 'blue', tag: 'i16m24-sb' }],
      },
      {
        label: '3. Multiply Independent Counts for Option (B)',
        math: ['10 \\times 10 = 100 \\text{ ordered triplets} \\quad \\Longrightarrow \\quad \\text{Option (B)}'],
        note: 'Because choosing the exponents of $2$ and the exponents of $5$ are completely independent, multiplying $10 \\times 10$ gives $100$ ordered triplets. Option **(B)**.',
        tag: 'i16m24-ans',
        chips: [{ text: 'Option (B) · $100$', tone: 'green', tag: 'i16m24-ans' }],
      },
    ],
    takeaway:
      'For any $N = \\prod p_i^{e_i}$, the number of ordered $k$-tuples of positive integers with product $N$ is $\\prod_i \\binom{e_i + k - 1}{k - 1}$; one independent stars-and-bars factor per prime.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '2/thm-2.7' },
    ],
  },
  {
    id: 'l2.9',
    chapter: 2,
    badge: 'L2.9',
    title: 'ISI UGA 2024, Q11',
    kind: 'L2',
    stage: 'L2',
    mode: 'live',
    liveModuleId: 'mod30-wheel',
    source: 'ISI UGA 2024 Q11',
    isPyq: true,
    priority: 'essential',
    page: 85,
    bookFigure: 'Fig 2.4 · Mod-30 Sieve on S₁ = {7, …, 36} (8 Coprime Survivors, All Prime)',
    statement:
      'Let $n \\ge 1$. The maximum possible number of primes in the set $\\{n+6, n+7, \\dots, n+34, n+35\\}$ is: (A) $7$  (B) $8$  (C) $12$  (D) $13$.',
    keyIdea:
      'Every element of $S_n = \\{n+6, \\dots, n+35\\}$ exceeds $5$, so every prime in $S_n$ must be coprime to $2\\cdot 3\\cdot 5 = 30$; count the exact $8$ survivors per $30$ consecutive integers and verify attainability at $n = 1$.',
    steps: [
      {
        label: '1. Force Coprimality to 30 = 2 · 3 · 5',
        math: [
          'S_n := \\{n + 6, n + 7, \\dots, n + 35\\}, \\qquad |S_n| = 30',
          'n \\ge 1 \\implies \\forall x \\in S_n,\\; x \\ge 7 > 5 \\implies \\bigl(x \\text{ prime} \\implies \\gcd(x, 30) = 1\\bigr)',
        ],
        note: 'Because every integer $x \\in S_n$ satisfies $x \\ge 7 > 5$, dividing by $2$, $3$, or $5$ immediately furnishes a proper divisor and proves $x$ composite; hence every prime in $S_n$ is coprime to $30$.',
        tag: 'wheel',
        chips: [{ text: '$\\gcd(x, 30) = 1$', tone: 'blue', tag: 'wheel' }],
      },
      {
        label: '2. Sieve Out Multiples of 2 and 3',
        math: [
          '30 \\xrightarrow{\\text{remove } 2 \\mid x} 15 \\text{ odd integers} \\xrightarrow{\\text{remove } 3 \\mid x} 15 - 5 = 10 \\text{ integers } (6k \\pm 1)',
        ],
        note: 'In any $30$ consecutive integers there are $15$ even numbers ($2 \\mid x$) and $10$ multiples of $3$ (half odd, half even), so removing both leaves $30 - 15 - 5 = 10$ numbers of the form $6k \\pm 1$.',
        isKeyManipulation: true,
        tag: 'div3',
        chips: [
          { text: '$-15$ even, $-5$ odd div by $3$', tone: 'red', tag: 'div2' },
          { text: '$10$ remain ($6k \\pm 1$)', tone: 'gold', tag: 'div3' },
        ],
      },
      {
        label: '3. Sieve Multiples of 5 to Leave φ(30) = 8 Spokes',
        math: [
          '5 \\text{ pairs } (6k \\pm 1) \\equiv \\text{all } 5 \\text{ residues} \\pmod{5} \\implies 2 \\text{ divisible by } 5',
          '\\#\\{x \\in S_n : \\gcd(x, 30) = 1\\} = 10 - 2 = \\varphi(30) = 8',
        ],
        note: 'As $k$ runs over $5$ consecutive integers, both $6k - 1$ and $6k + 1$ hit each remainder mod $5$ once (since $\\gcd(6,5)=1$), removing $2$ multiples of $5$ and capping primes in $S_n$ at $8$.',
        isKeyManipulation: true,
        tag: 'surv',
        chips: [{ text: '$\\le \\varphi(30) = 8$ spokes', tone: 'violet', tag: 'div5' }],
      },
      {
        label: '4. Verify Attainability at n = 1',
        math: ['S_1 = \\{7, 8, \\dots, 36\\}:\\quad 7, 11, 13, 17, 19, 23, 29, 31 \\quad (\\text{all } 8 \\text{ are prime!})'],
        note: 'Inspecting $n = 1$ shows every single one of the $8$ coprime-to-$30$ survivors in $S_1$ is prime, proving $8$ is actually attained (unlike $n = 20$ where $49 = 7^2$ fails!). Option (B).',
        tag: 'prime',
        chips: [{ text: 'Option (B) · $8$', tone: 'green', tag: 'prime' }],
      },
    ],
    takeaway:
      'To bound the maximum number of primes in any block of $30$ consecutive integers all exceeding $5$, sieve by the primorial $30 = 2\\cdot 3\\cdot 5$: at most $\\varphi(30) = 8$ slots are coprime to $30$ (and always verify attainability at the smallest allowed start $n = 1$!).',
    relations: [
      { kind: 'requires', target: '1/thm-1.3' },
      { kind: 'requires', target: '2/thm-2.4' },
    ],
  },
  {
    id: 'l2.10',
    chapter: 2,
    badge: 'L2.10',
    title: 'ISI UGA 2024, Q16',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2024 Q16',
    isPyq: true,
    priority: 'essential',
    page: 86,
    statement:
      'Let $n > 1$ be the smallest composite integer that is coprime to $\\dfrac{10000!}{9900!}$. Then: (A) $n \\le 100$  (B) $100 < n \\le 9900$  (C) $9900 < n \\le 10000$  (D) $n > 10000$.',
    keyIdea:
      'Write $M = 9901 \\cdot 9902 \\cdots 10000$: a block of $100$ consecutive integers absorbs every prime $p \\le 100$, so every prime factor of $n$ is $\\ge 101$, forcing any composite $n$ coprime to $M$ to satisfy $n \\ge 101^2 = 10201 > 10000$.',
    steps: [
      {
        label: '1. Eliminate All Prime Divisors p ≤ 100',
        math: ['M := \\frac{10000!}{9900!} = 9901 \\cdot 9902 \\cdots 10000', '\\forall p \\le 100:\\; [9901, 10000] \\text{ contains a multiple of } p \\implies p \\mid M'],
        note: 'Any block of $100$ consecutive integers hits every remainder modulo $p \\le 100$, so every prime $p \\le 100$ divides $M$.',
        isKeyManipulation: true,
        tag: 'i24q16-block',
        chips: [{ text: '$\\forall p \\le 100,\\; p \\mid M$', tone: 'gold', tag: 'i24q16-block' }],
      },
      {
        label: '2. Lower Bound Every Composite n Coprime to M',
        math: ['\\gcd(n, M) = 1 \\implies \\forall p \\mid n,\\; p \\ge 101', 'n \\text{ composite} \\implies n \\ge 101^2 = 10201 > 10000'],
        note: 'By FTA (Thm 2.7), a composite $n$ is a product of at least two (not necessarily distinct) primes, each $\\ge 101$. Existence is guaranteed by Theorem 2.9 (any prime $q > 10000$ gives $\\gcd(q^2, M) = 1$).',
        tag: 'i24q16-bd',
        chips: [{ text: '$n \\ge 101^2 = 10201 > 10000$', tone: 'blue', tag: 'i24q16-bd' }],
      },
      {
        label: '3. Confirm Option (D) & Exact Value Remark',
        math: ['\\text{Option (D): } n > 10000 \\qquad (\\text{exact smallest } n = 137^2 = 18769)'],
        note: 'In fact $101, 103, 107, 109, 113, 127, 131$ all divide $M$ ($101 \\mid 9999$, etc.), so the exact smallest prime coprime to $M$ is $137$ ($137\\cdot 72 = 9864 < 9901$ and $137\\cdot 73 = 10001$), giving $n = 137^2 = 18769$.',
        tag: 'i24q16-ans',
        chips: [{ text: 'Option (D) · $n > 10000$', tone: 'green', tag: 'i24q16-ans' }],
      },
    ],
    takeaway:
      'Any product of $k$ consecutive positive integers is divisible by every prime $p \\le k$. Consequently, any composite integer coprime to $(N+k)!/N!$ must be at least $q^2$, where $q$ is the least prime $> k$; giving an instant lower bound without finding the exact value of $n$.',
    relations: [
      { kind: 'requires', target: '2/thm-2.7' },
      { kind: 'requires', target: '2/thm-2.9' },
    ],
  },
  {
    id: 'l2.11',
    chapter: 2,
    badge: 'L2.11',
    title: 'ISI 2016 Sample UGA, Q30',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGA Q30',
    isPyq: true,
    page: 86,
    statement:
      'Suppose $a, b$ and $n$ are positive integers, all greater than one. If $a^n + b^n$ is prime, what can you say about $n$? (A) The integer $n$ must be $2$  (B) The integer $n$ need not be $2$, but must be a power of $2$  (C) The integer $n$ need not be a power of $2$, but must be even  (D) None of the above is necessarily true.',
    keyIdea:
      'Factor out the odd part of $n = 2^r k$: if $k \\ge 3$, Theorem 2.15(2) splits $a^n + b^n = (a^{2^r})^k + (b^{2^r})^k$ nontrivially; then exhibit $n = 4$ giving the prime $2^4 + 3^4 = 97$.',
    steps: [
      {
        label: '1. Split Off Odd Part n = 2^r k and Factor',
        math: [
          'n = 2^r k \\; (r = v_2(n) \\ge 0,\\; k \\ge 1 \\text{ odd}), \\qquad X := a^{2^r} \\ge 2,\\; Y := b^{2^r} \\ge 2',
          'k \\ge 3 \\implies a^n + b^n = X^k + Y^k = (X + Y)\\bigl(X^{k-1} - X^{k-2}Y + \\cdots + Y^{k-1}\\bigr)',
        ],
        note: 'Why pull out an odd factor $k \\ge 3$? Because $X^k + Y^k$ ALWAYS factors as $(X + Y)(X^{k-1} - X^{k-2}Y + \\dots + Y^{k-1})$ for odd $k$, splitting $a^n + b^n$ into two factors both strictly greater than $1$!',
        isKeyManipulation: true,
        tag: 'i16u30-odd',
        chips: [{ text: '$X^k + Y^k = (X+Y)(\\cdots)$', tone: 'gold', tag: 'i16u30-odd' }],
      },
      {
        label: '2. Verify Both Factors > 1 to Force k = 1',
        math: ['X + Y \\ge 4 > 1, \\qquad X^k > X \\text{ and } Y^k > Y \\implies \\frac{X^k + Y^k}{X + Y} > 1'],
        note: 'Thus $a^n + b^n$ is composite whenever $k \\ge 3$. Primality forces $k = 1$, and $n > 1$ forces $r \\ge 1$, so $n = 2^r$ must be a power of $2$.',
        tag: 'i16u30-pow2',
        chips: [{ text: '$k = 1 \\implies n = 2^r$', tone: 'blue', tag: 'i16u30-pow2' }],
      },
      {
        label: '3. Show n = 2 Is Not Forced (Option B)',
        math: ['n = 4,\\; (a, b) = (2, 3):\\quad 2^4 + 3^4 = 16 + 81 = 97 \\text{ (prime, since } \\lfloor\\sqrt{97}\\rfloor = 9 \\text{ and } 2,3,5,7 \\nmid 97\\text{)}'],
        note: 'Since $n = 4$ yields the prime $97$, $n$ need not be $2$ but must be a power of $2$. Option (B).',
        tag: 'i16u30-ans',
        chips: [{ text: 'Option (B) · $2^4 + 3^4 = 97$', tone: 'green', tag: 'i16u30-ans' }],
      },
    ],
    takeaway:
      'Memorize the two classical primality filters from Theorem 2.15(2): (1) if $a^n + b^n$ is prime ($a, b > 1$), then $n$ must be a power of $2$ (Fermat-type); (2) if $a^n - 1$ is prime ($a, n \\ge 2$), then $a = 2$ and $n$ must be prime (Mersenne-type).',
    relations: [
      { kind: 'requires', target: '2/thm-2.15' },
      { kind: 'requires', target: '2/thm-2.4' },
    ],
  },
  {
    id: 'l2.12',
    chapter: 2,
    badge: 'L2.12',
    title: 'ISI 2016 Sample UGB, Q33',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB Q33',
    isPyq: true,
    priority: 'essential',
    page: 87,
    statement:
      'Suppose that $a$ is an irrational number. (a) If there is a real number $b$ such that both $(a + b)$ and $ab$ are rational numbers, show that $a$ is a quadratic surd ($r \\pm \\sqrt{s}$ with $r, s \\in \\mathbb{Q}$ and $\\sqrt{s} \\notin \\mathbb{Q}$). (b) Show that there are two real numbers $b_1$ and $b_2$ such that (i) $a + b_1 \\in \\mathbb{Q}$ but $ab_1 \\notin \\mathbb{Q}$, and (ii) $a + b_2 \\notin \\mathbb{Q}$ but $ab_2 \\in \\mathbb{Q}$.',
    keyIdea:
      'In (a), form the quadratic $(x - a)(x - b) = 0$ (Theorem 2.16(3)); in (b), pair two backup candidates ($\\{-a, 1 - a\\}$ and $\\{1/a, 2/a\\}$) so neither $a^2 \\in \\mathbb{Q}$ nor $a + 1/a \\in \\mathbb{Q}$ can obstruct the construction.',
    steps: [
      {
        label: '1. Part (a): Quadratic Equation & Completing the Square',
        math: [
          'u = a + b \\in \\mathbb{Q},\\; v = ab \\in \\mathbb{Q} \\implies a^2 - ua + v = 0',
          'a = r \\pm \\sqrt{s}, \\qquad r := \\frac{u}{2} \\in \\mathbb{Q}, \\qquad s := \\frac{u^2 - 4v}{4} \\in \\mathbb{Q}',
        ],
        note: 'Because $a \\in \\mathbb{R} \\setminus \\mathbb{Q}$ and $r \\in \\mathbb{Q}$, $\\pm \\sqrt{s} = a - r$ is nonzero and irrational, forcing $s > 0$ and $\\sqrt{s} \\notin \\mathbb{Q}$.',
        tag: 'i16u33-a',
        chips: [{ text: '$a = r \\pm \\sqrt{s}$', tone: 'blue', tag: 'i16u33-a' }],
      },
      {
        label: '2. Part (b)(i): Backup Pair {-a, 1 - a}',
        math: [
          '\\text{If } -a^2 \\notin \\mathbb{Q}:\\; b_1 = -a \\implies a + b_1 = 0 \\in \\mathbb{Q},\\; ab_1 = -a^2 \\notin \\mathbb{Q}',
          '\\text{If } a^2 \\in \\mathbb{Q}:\\; b_1 = 1 - a \\implies a + b_1 = 1 \\in \\mathbb{Q},\\; ab_1 = a - a^2 \\notin \\mathbb{Q}',
        ],
        note: 'If $a^2 \\in \\mathbb{Q}$ and $a - a^2 \\in \\mathbb{Q}$, adding $a^2$ would force $a \\in \\mathbb{Q}$, contradiction! So at least one of $-a$ or $1 - a$ must work.',
        isKeyManipulation: true,
        tag: 'i16u33-bi',
        chips: [{ text: '$b_1 \\in \\{-a,\\, 1-a\\}$', tone: 'gold', tag: 'i16u33-bi' }],
      },
      {
        label: '3. Part (b)(ii): Backup Pair {1/a, 2/a}',
        math: [
          'a \\notin \\mathbb{Q} \\implies a \\neq 0,\\; 1/a \\notin \\mathbb{Q}',
          '\\text{If } a + \\tfrac{1}{a} \\notin \\mathbb{Q}:\\; b_2 = \\frac{1}{a}; \\qquad \\text{if } a + \\tfrac{1}{a} \\in \\mathbb{Q}:\\; b_2 = \\frac{2}{a} \\implies a + b_2 = \\bigl(a + \\tfrac{1}{a}\\bigr) + \\tfrac{1}{a} \\notin \\mathbb{Q}',
        ],
        note: 'In both cases $ab_2 \\in \\{1, 2\\} \\subset \\mathbb{Q}$ while $a + b_2 \\notin \\mathbb{Q}$. Hence both $b_1$ and $b_2$ always exist.',
        isKeyManipulation: true,
        tag: 'i16u33-bii',
        chips: [{ text: '$b_2 \\in \\{1/a,\\, 2/a\\}$', tone: 'green', tag: 'i16u33-bii' }],
      },
    ],
    takeaway:
      'A favorite ISI UGB existence trick: when one obvious witness ($b_1 = -a$ or $b_2 = 1/a$) could fail for special irrationals (e.g. $a = \\sqrt{2}$ has $a^2 \\in \\mathbb{Q}$), shift the rational target by $+1$ ($b_1 = 1 - a$ or $b_2 = 2/a$); the difference between outputs is $a$ or $1/a \\notin \\mathbb{Q}$, so at least one candidate MUST work!',
    relations: [
      { kind: 'requires', target: '2/thm-2.16' },
    ],
  },
  {
    id: 'l2.13',
    chapter: 2,
    badge: 'L2.13',
    title: 'ISI UGA 2026 Grp B, Q1',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2026 Grp B Q1',
    isPyq: true,
    priority: 'essential',
    page: 88,
    statement:
      'Let $x$ be an irrational number. If $a, b, c$ and $d$ are rational numbers such that $\\dfrac{ax + b}{cx + d}$ is a rational number, which of the following must be true? (A) $ad = bc$  (B) $ac = bd$  (C) $ab = cd$  (D) $a = d = 0$.',
    keyIdea:
      'Set $\\dfrac{ax+b}{cx+d} = q \\in \\mathbb{Q}$, clear the denominator to write $(a - qc)x = qd - b$, and use irrationality of $x$ to force $a = qc$ and $b = qd$.',
    steps: [
      {
        label: '1. Clear Denominator & Isolate Irrational x',
        math: ['q := \\frac{ax + b}{cx + d} \\in \\mathbb{Q} \\; (cx + d \\neq 0) \\implies (a - qc)x = qd - b'],
        note: 'Because $a, b, c, d, q$ are all rational numbers, both $a - qc$ and $qd - b$ are rational too; if $a - qc$ were nonzero, dividing would make $x = (qd - b)/(a - qc)$ rational, contradicting irrationality of $x$!',
        isKeyManipulation: true,
        tag: 'i26q1-iso',
        chips: [{ text: '$(a - qc)x = qd - b$', tone: 'gold', tag: 'i26q1-iso' }],
      },
      {
        label: '2. Force Both Rational Coefficients to Zero',
        math: ['a - qc \\neq 0 \\implies x = \\frac{qd - b}{a - qc} \\in \\mathbb{Q} \\;(\\text{impossible})', 'a = qc,\\; b = qd \\implies ad = (qc)d = c(qd) = bc'],
        note: 'Irrationality of $x$ forces $a - qc = 0$ and therefore $qd - b = 0$, proving $ad = bc$. Option (A).',
        tag: 'i26q1-det',
        chips: [{ text: '$ad - bc = 0$', tone: 'blue', tag: 'i26q1-det' }],
      },
      {
        label: '3. Rule Out (B)–(D) via Concrete Witness',
        math: ['(a, b, c, d) = (2, 4, 1, 2) \\implies \\frac{2x + 4}{x + 2} = 2 \\in \\mathbb{Q}, \\quad ac = 2 \\neq 8 = bd,\\; ab = 8 \\neq 2 = cd,\\; a = 2 \\neq 0'],
        note: 'This concrete witness satisfies the hypothesis while violating (B), (C), and (D), confirming Option (A) uniquely.',
        tag: 'i26q1-ans',
        chips: [{ text: 'Option (A) · $ad = bc$', tone: 'green', tag: 'i26q1-ans' }],
      },
    ],
    takeaway:
      'Whenever a linear equation $Ax = B$ has rational coefficients $A, B \\in \\mathbb{Q}$ and an irrational $x \\notin \\mathbb{Q}$, equate both sides to $0$ ($A = B = 0$) immediately; in Möbius fractions $\\frac{ax+b}{cx+d}$, rationality at any single irrational $x$ forces $\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc = 0$ (a constant fraction!).',
    relations: [
      { kind: 'requires', target: '2/thm-2.16' },
    ],
  },
  {
    id: 'l2.14',
    chapter: 2,
    badge: 'L2.14',
    title: 'ISI UGA 2024, Q5',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2024 Q5',
    isPyq: true,
    priority: 'essential',
    page: 89,
    statement:
      'Let $T$ be a right-angled triangle whose side lengths are in GP, and $n(T)$ the number of integer-length sides of $T$. Maximum value of $n(T)$: (A) $0$  (B) $1$  (C) $2$  (D) $3$.',
    keyIdea:
      'Write the sides as $a, ar, ar^2$ ($r > 1$), apply Pythagoras to get $r^4 - r^2 - 1 = 0$, deduce both $r^2 = \\frac{1+\\sqrt{5}}{2}$ and $r$ are irrational via Theorem 2.16(1), and rule out two integer sides.',
    steps: [
      {
        label: '1. Apply Pythagoras to GP Sides (a, ar, ar²)',
        math: ['a^2 + (ar)^2 = (ar^2)^2 \\implies r^4 - r^2 - 1 = 0', 'r^2 = \\frac{1 + \\sqrt{5}}{2} =: \\varphi \\quad (r > 1)'],
        note: 'Reversing the GP if $0 < r < 1$ lets us assume $r \\ge 1$; $r = 1$ gives an equilateral triangle (not right-angled), so $r > 1$ and $ar^2$ is the hypotenuse.',
        tag: 'i24q5-pyth',
        chips: [{ text: '$r^2 = \\varphi = (1+\\sqrt{5})/2$', tone: 'blue', tag: 'i24q5-pyth' }],
      },
      {
        label: '2. Prove Both r² and r Are Irrational',
        math: ['\\sqrt{5} \\notin \\mathbb{Q} \\xrightarrow{\\text{Thm 2.16(1)}} r^2 = \\frac{1 + \\sqrt{5}}{2} \\notin \\mathbb{Q} \\implies r \\notin \\mathbb{Q}'],
        note: 'If $r \\in \\mathbb{Q}$ then $r^2 \\in \\mathbb{Q}$, contradiction. Since every ratio of two distinct sides of $T$ is $r$ or $r^2$ (or their reciprocals), no two sides can both be integers! Hence $n(T) \\le 1$.',
        isKeyManipulation: true,
        tag: 'i24q5-irr',
        chips: [{ text: '$r, r^2 \\notin \\mathbb{Q} \\implies n(T) \\le 1$', tone: 'gold', tag: 'i24q5-irr' }],
      },
      {
        label: '3. Exhibit Kepler Triangle Attainment n(T) = 1',
        math: ['a = 1 \\implies T = (1, \\sqrt{\\varphi}, \\varphi):\\quad 1^2 + (\\sqrt{\\varphi})^2 = 1 + \\varphi = \\varphi^2 \\implies \\max n(T) = 1'],
        note: 'The Kepler triangle $(1, \\sqrt{\\varphi}, \\varphi)$ has exactly $1$ integer side, confirming Option (B).',
        tag: 'i24q5-ans',
        chips: [{ text: 'Option (B) · $1$', tone: 'green', tag: 'i24q5-ans' }],
      },
    ],
    takeaway:
      'Any geometric-progression right triangle is similar to the unique Kepler triangle $(1, \\sqrt{\\varphi}, \\varphi)$: because both pairwise ratios $\\sqrt{\\varphi}$ and $\\varphi$ are irrational, no two sides can simultaneously be rational; much less integers.',
    relations: [
      { kind: 'requires', target: '2/thm-2.16' },
    ],
  },
  {
    id: 'l2.15',
    chapter: 2,
    badge: 'L2.15',
    title: 'ISI UGA 2018, Q30',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2018 Q30',
    isPyq: true,
    page: 89,
    bookFigure: 'Fig 2.5 · Optimal 4 × 5 × 7 Solid Block (n = 140) Enclosing 2 × 3 × 5 = 30 Invisible Core',
    statement:
      '$n$ unit cubes are glued together into a rectangular solid block. If $30$ unit cubes are completely invisible, what is the minimum possible value of $n$? (A) $204$  (B) $180$  (C) $140$  (D) $84$.',
    keyIdea:
      'Invisible unit cubes form the interior $(a-2)\\times(b-2)\\times(c-2)$ sub-block, so $(a-2)(b-2)(c-2) = 30$; enumerate all unordered factorizations $xyz = 30 = 2\\cdot 3\\cdot 5$ to minimize $(x+2)(y+2)(z+2)$.',
    steps: [
      {
        label: '1. Model the Interior Invisible Core',
        math: ['n = abc \\; (3 \\le a \\le b \\le c), \\qquad (a - 2)(b - 2)(c - 2) = 30'],
        note: 'A unit cube is completely invisible iff none of its $6$ faces lies on the outer boundary of the $a \\times b \\times c$ block, leaving an $(a-2) \\times (b-2) \\times (c-2)$ core.',
        tag: 'i18q30-core',
        chips: [{ text: '$(a-2)(b-2)(c-2) = 30$', tone: 'blue', tag: 'i18q30-core' }],
      },
      {
        label: '2. Exhaust All 5 Unordered Factorizations of 30 = 2 · 3 · 5',
        math: [
          '(x,y,z) = (1,1,30) \\mapsto 3\\cdot 3\\cdot 32 = 288; \\quad (1,2,15) \\mapsto 3\\cdot 4\\cdot 17 = 204',
          '(1,3,10) \\mapsto 3\\cdot 5\\cdot 12 = 180; \\quad (1,5,6) \\mapsto 3\\cdot 7\\cdot 8 = 168',
          '(2,3,5) \\mapsto 4\\cdot 5\\cdot 7 = 140',
        ],
        note: 'Putting $x = a-2 \\le y = b-2 \\le z = c-2$: if $x \\ge 2$ then $(x,y,z) = (2,3,5)$; if $x = 1$ then $y \\le \\lfloor\\sqrt{30}\\rfloor = 5$ gives $y \\in \\{1,2,3,5\\}$.',
        isKeyManipulation: true,
        tag: 'i18q30-enum',
        chips: [{ text: '$(2,3,5) \\mapsto 4\\cdot 5\\cdot 7 = 140$', tone: 'gold', tag: 'i18q30-enum' }],
      },
      {
        label: '3. Select Minimum Total Volume (Option C)',
        math: ['\\min n = (2 + 2)(3 + 2)(5 + 2) = 4 \\cdot 5 \\cdot 7 = 140 \\quad \\Longrightarrow \\quad \\text{Option (C)}'],
        note: 'The interior box has dimensions $(a-2)(b-2)(c-2) = 30$; to minimize the outer volume $abc$, keep the three factors of $30$ as balanced as possible ($2 \\times 3 \\times 5$), giving $4 \\times 5 \\times 7 = 140$. Option **(C)**.',
        tag: 'i18q30-ans',
        chips: [{ text: 'Option (C) · $140$', tone: 'green', tag: 'i18q30-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: AM–GM Expansion Shortcut',
        summary: 'Expands (x+2)(y+2)(z+2) to see immediately why balanced factors (2, 3, 5) minimize volume',
        steps: [
          {
            label: '1. Expand Total Volume in Symmetric Sums',
            math: [
              '(x + 2)(y + 2)(z + 2) = xyz + 2(xy + yz + zx) + 4(x + y + z) + 8 = 38 + 2(xy + yz + zx) + 4(x + y + z)',
              '\\text{Continuous AM–GM lower bound: } n \\ge 38 + 6 \\cdot 30^{2/3} + 12 \\cdot 30^{1/3} \\approx 133.2',
            ],
            note: 'For fixed $xyz = 30$, AM–GM gives the continuous lower bound $\\approx 133.2$ at $x = y = z = 30^{1/3}$, motivating the most balanced integer triple $(2, 3, 5)$, while comparing all $5$ discrete factorizations (Main Step 2) proves $(2, 3, 5)$ is optimal.',
            isKeyManipulation: true,
            tag: 'i18q30-alt1',
          },
          {
            label: '2. Pick Most Balanced Triple (2, 3, 5)',
            math: ['(x, y, z) = (2, 3, 5) \\implies n = 4 \\cdot 5 \\cdot 7 = 140'],
            note: 'Comparing the $5$ discrete factorizations of $30 = 2 \\cdot 3 \\cdot 5$ shows $(2, 3, 5)$ minimizes both $x + y + z = 10$ and $xy + yz + zx = 31$, proving $n = 4 \\cdot 5 \\cdot 7 = 140$ beats every other triple.',
            tag: 'i18q30-alt2',
          },
        ],
      },
    ],
    takeaway:
      'Peeling a $1$-unit outer layer off an $a \\times b \\times c$ cuboid always leaves an $(a-2)\\times(b-2)\\times(c-2)$ core. For fixed product $xyz$, minimizing $(x+2)(y+2)(z+2)$ minimizes $x+y+z$ and $xy+yz+zx$, which happens at the most balanced prime-factor partition.',
    relations: [
      { kind: 'requires', target: '2/thm-2.4' },
      { kind: 'requires', target: '2/thm-2.7' },
    ],
  },
  {
    id: 'l2.16',
    chapter: 2,
    badge: 'L2.16',
    title: 'Six Divisors of p² + 11; Titu 104, Intro #19',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'Titu 104 Intro #19',
    page: 90,
    statement:
      'Find all prime numbers $p$ such that $p^2 + 11$ has exactly $6$ positive divisors (including $1$ and $p^2 + 11$).',
    keyIdea:
      'Test $p = 2, 3$ directly; for every prime $p \\ge 5$, show $12 \\mid (p^2 - 1)$ gives $12 \\mid (p^2 + 11)$ with $p^2 + 11 \\ge 36 > 12$, supplying all $6$ divisors of $12$ PLUS $p^2 + 11$ itself.',
    steps: [
      {
        label: '1. Test Small Primes p = 2, 3',
        math: [
          'p = 2:\\; p^2 + 11 = 15 = 3 \\cdot 5 \\implies \\tau(15) = 2 \\cdot 2 = 4 \\neq 6',
          'p = 3:\\; p^2 + 11 = 20 = 2^2 \\cdot 5 \\implies \\tau(20) = 3 \\cdot 2 = 6 \\;\\checkmark',
        ],
        note: 'Testing the two special small primes first catches the boundary right away: $p = 2$ gives $15$ ($4$ divisors, too few), while $p = 3$ gives $20 = 2^2 \\cdot 5$ ($6$ divisors, exact match!), before we check $p \\ge 5$ mod $6$.',
        tag: 't19-small',
        chips: [{ text: '$p = 3:\\; \\tau(20) = 6$', tone: 'blue', tag: 't19-small' }],
      },
      {
        label: '2. Show 12 | (p² + 11) for Every Prime p ≥ 5',
        math: [
          'p \\ge 5 \\implies 4 \\mid (p-1)(p+1) \\;\\text{ and }\\; 3 \\mid (p^2 - 1) \\xrightarrow{\\gcd(4,3)=1} 12 \\mid (p^2 - 1)',
          '12 \\mid \\bigl((p^2 - 1) + 12\\bigr) = p^2 + 11',
        ],
        note: 'Both $p-1$ and $p+1$ are even, and $3 \\nmid p$ forces $3 \\mid (p^2 - 1)$ just as in Problem L1.1; by Theorem 1.8(c), $12 \\mid (p^2 - 1)$ and hence $12 \\mid (p^2 + 11)$.',
        isKeyManipulation: true,
        tag: 't19-12',
        chips: [{ text: '$12 \\mid (p^2 + 11)$', tone: 'gold', tag: 't19-12' }],
      },
      {
        label: '3. Count At Least 7 Distinct Divisors Without Casework',
        math: ['\\tau(12) = 6 \\text{ divisors } \\le 12, \\qquad p^2 + 11 \\ge 36 > 12 \\implies \\tau(p^2 + 11) \\ge 6 + 1 = 7 > 6'],
        note: 'All $6$ divisors of $12$ ($1,2,3,4,6,12$) divide $p^2 + 11$ by transitivity, and $p^2 + 11 \\ge 36$ is a seventh distinct divisor! Thus $p = 3$ is unique.',
        tag: 't19-ans',
        chips: [{ text: 'Unique $p = 3$', tone: 'green', tag: 't19-ans' }],
      },
    ],
    takeaway:
      'Notice how clean divisibility counts become once you compare against a known divisor: since $24 \\mid (p^2 - 1)$ for every prime $p \\ge 5$, $p^2 + 11 = (p^2 - 1) + 12$ is a proper multiple $12k$ ($k \\ge 3$), immediately guaranteeing at least $\\tau(12) + 1 = 7 > 6$ divisors with zero exponent casework!',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '2/thm-2.13' },
    ],
  },
  {
    id: 'l2.17',
    chapter: 2,
    badge: 'L2.17',
    title: 'Prime Collection with Product 10 Times Sum; Titu 104, Intro #31',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'Titu 104 Intro #31',
    page: 91,
    statement:
      'Find all finite collections of prime numbers (not necessarily distinct) whose product is $10$ times their sum.',
    keyIdea:
      'Use Lemma 2.6 to force both $2$ and $5$ into the collection, cancel $10$ to get $q_1 \\cdots q_k = 7 + q_1 + \\cdots + q_k$, solve $k \\le 3$ cleanly, and kill $k \\ge 4$ directly via $q_1 \\cdots q_{k-1} \\ge 2^{k-1} \\ge k + 4$.',
    steps: [
      {
        label: '1. Force 2 and 5 into the Collection & Cancel 10',
        math: [
          'p_1 p_2 \\cdots p_n = 10(p_1 + p_2 + \\cdots + p_n) \\xrightarrow{\\text{Lem 2.6}} 2, 5 \\in \\{p_1, \\dots, p_n\\}',
          'q_1 q_2 \\cdots q_k = 7 + q_1 + q_2 + \\cdots + q_k \\qquad (k = n - 2 \\ge 1,\\; q_1 \\le \\cdots \\le q_k)',
        ],
        note: 'Clearly $n \\ge 3$ (if $n = 2$, $2\\cdot 5 = 10 \\neq 70$). Removing one $2$ and one $5$ and canceling $10$ leaves $k = n - 2$ sorted primes.',
        tag: 't31-strip',
        chips: [{ text: '$q_1\\cdots q_k = 7 + \\sum q_i$', tone: 'blue', tag: 't31-strip' }],
      },
      {
        label: '2. Resolve k = 1, 2, 3 via SFFT and Small Bounds',
        math: [
          'k = 1:\\; q_1 = 7 + q_1 \\;(\\text{none}); \\qquad k = 2:\\; (q_1 - 1)(q_2 - 1) = 8 \\implies (q_1, q_2) = (3, 5)',
          'k = 3:\\; q_3(q_1 q_2 - 3) \\le 7 \\implies (q_1, q_2) \\in \\{(2,2), (2,3)\\} \\implies 3q_3 = 11,\\; 5q_3 = 12 \\;(\\text{none})',
        ],
        note: 'For $k = 2$, $(q_1 - 1, q_2 - 1) \\in \\{(1,8), (2,4)\\}$ gives $(2,9)$ (composite) and $(3,5)$, yielding $\\{2, 3, 5, 5\\}$ ($150 = 10\\cdot 15$). For $k = 3$, $q_1 q_2 \\ge 9$ gives $q_3(q_1 q_2 - 3) \\ge 18 > 7$.',
        tag: 't31-k123',
        chips: [{ text: '$k=2 \\implies \\{2,3,5,5\\}$', tone: 'blue', tag: 't31-k123' }],
      },
      {
        label: '3. Eliminate k ≥ 4 Directly via Binomial Bound',
        math: [
          'q_1 \\cdots q_{k-1} \\ge 2^{k-1} = (1+1)^{k-1} \\ge \\binom{k-1}{0} + \\binom{k-1}{1} + \\binom{k-1}{2} + \\binom{k-1}{k-1} = k + 1 + \\frac{(k-1)(k-2)}{2} \\ge k + 4',
          'q_1 \\cdots q_k \\ge (k + 4)q_k = kq_k + 4q_k \\ge (q_1 + \\cdots + q_k) + 8 > 7 + q_1 + \\cdots + q_k',
        ],
        note: 'For $k \\ge 4$, the four distinct binomial indices $0 < 1 < 2 < k-1$ immediately yield $q_1\\cdots q_k > 7 + \\sum q_i$, proving $\\{2, 3, 5, 5\\}$ is unique.',
        isKeyManipulation: true,
        tag: 't31-k4',
        chips: [{ text: '$2^{k-1} \\ge k + 4 \\; (k \\ge 4)$', tone: 'gold', tag: 't31-k4' }],
      },
    ],
    takeaway:
      'Whenever a product of primes equals a constant multiple of their sum: (1) invoke Lemma 2.6 to strip the prime factors of the constant, (2) sort the remaining primes $q_1 \\le \\cdots \\le q_k$, and (3) kill large $k$ instantly by bounding $q_1 \\cdots q_{k-1} \\ge 2^{k-1} \\ge k + 4$ ($k \\ge 4$) against $kq_k$.',
    relations: [
      { kind: 'requires', target: '2/lem-2.6' },
      { kind: 'requires', target: '2/thm-2.15' },
    ],
  },

  // =========================================================================
  // LEVEL 3: OLYMPIAD CHALLENGE PROBLEMS (L3.1 – L3.5, 5 items)
  // =========================================================================
  {
    id: 'l3.1',
    chapter: 2,
    badge: 'L3.1',
    title: 'Sums of Consecutive Positive Integers; Titu 104, Adv #3',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu 104 Adv #3',
    priority: 'essential',
    page: 92,
    statement:
      'Prove that a positive integer $n$ cannot be written as a sum of two or more consecutive positive integers if and only if $n$ is a power of $2$ (i.e., $n = 2^k$ for some $k \\ge 0$).',
    keyIdea:
      'Rewrite $a + (a+1) + \\cdots + (a+k-1) = n$ as $2n = k(2a + k - 1)$: the two factors exceed $1$ and have opposite parity, which exists if and only if $n$ possesses an odd divisor $d \\ge 3$.',
    steps: [
      {
        label: '1. Factor the Consecutive-Sum Condition into 2n',
        math: [
          'n = a + (a+1) + \\cdots + (a+k-1) = \\frac{k(2a + k - 1)}{2} \\iff 2n = k(2a + k - 1)',
          'k \\ge 2, \\quad 2a + k - 1 \\ge k + 1 > k, \\quad k + (2a + k - 1) = 2(a + k) - 1 \\;(\\text{odd})',
        ],
        note: 'A valid representation ($k \\ge 2, a \\ge 1$) produces two factors of $2n$ strictly greater than $1$ with OPPOSITE parity.',
        isKeyManipulation: true,
        tag: 'l31-fact',
        chips: [{ text: '$2n = k(2a + k - 1)$ (opposite parity)', tone: 'gold', tag: 'l31-fact' }],
      },
      {
        label: '2. (⇐) Powers of 2 Have No Opposite-Parity Split',
        math: ['n = 2^r \\implies 2n = 2^{r+1} \\implies \\text{every divisor } > 1 \\text{ is even}'],
        note: 'By Theorem 2.7, $2^{r+1}$ cannot factor into two integers $> 1$ of opposite parity, so no representation exists.',
        tag: 'l31-pow2',
        chips: [{ text: '$2^{r+1}$: all divisors $> 1$ even', tone: 'blue', tag: 'l31-pow2' }],
      },
      {
        label: '3. (⇒) Any Odd Divisor d ≥ 3 Constructs an Explicit Sum',
        math: [
          'n = dm \\; (d \\ge 3 \\text{ odd}) \\implies 2n = d \\cdot (2m), \\quad k := \\min(d, 2m) \\ge 2,\\; M := \\max(d, 2m) \\ge k + 1',
          'a := \\frac{M - k + 1}{2} \\in \\mathbb{Z}_{>0} \\implies 2a + k - 1 = M \\implies \\sum_{j=0}^{k-1}(a + j) = \\frac{kM}{2} = n',
        ],
        note: 'Because $M$ and $k$ have opposite parity, $M - k + 1$ is even and $\\ge 2$. Check $n = 12 = 3\\cdot 4$: $2n = 3\\cdot 8 \\implies k = 3, a = 3 \\implies 3 + 4 + 5 = 12$.',
        tag: 'l31-const',
        chips: [{ text: '$a = (M - k + 1)/2$', tone: 'green', tag: 'l31-const' }],
      },
    ],
    takeaway:
      'Even stronger (and frequently tested on ISI/CMI!): this bijection proves that the number of ways to write $n$ as a sum of $\\ge 1$ consecutive positive integers equals the number of ODD divisors of $n$ (so $\\ge 2$ summands corresponds to odd divisors $d \\ge 3$).',
    relations: [
      { kind: 'requires', target: '2/thm-2.7' },
    ],
  },
  {
    id: 'l3.2',
    chapter: 2,
    badge: 'L3.2',
    title: 'Pairwise Coprime Subset Bound; Titu 104, Adv #4',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu 104 Adv #4',
    priority: 'essential',
    page: 93,
    statement:
      'Let $S = \\{105, 106, \\dots, 210\\}$. Find the smallest positive integer $m$ such that every $m$-element subset of $S$ contains at least two integers that are not relatively prime.',
    keyIdea:
      'By Theorem 2.4, every composite in $S$ has a prime divisor in $P_{\\le 14} = \\{2, 3, 5, 7, 11, 13\\}$ ($6$ primes), capping any pairwise coprime subset at $6 + (\\text{primes in } S) = 6 + 19 = 25$; then construct an explicit $25$-element pairwise coprime subset.',
    steps: [
      {
        label: '1. Sieve [105, 210] by Primes ≤ 14 (19 Primes)',
        math: [
          '\\lfloor\\sqrt{210}\\rfloor = 14 \\implies P_{\\le 14} = \\{2, 3, 5, 7, 11, 13\\} \\quad (|P_{\\le 14}| = 6)',
          '\\text{19 primes in } S:\\; 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199',
        ],
        note: 'By Theorem 2.4, every composite integer in $S = \\{105, \\dots, 210\\}$ is divisible by at least one prime in $P_{\\le 14}$.',
        isKeyManipulation: true,
        tag: 'l32-sieve',
        chips: [{ text: '$6$ small primes + $19$ primes in $S$', tone: 'gold', tag: 'l32-sieve' }],
      },
      {
        label: '2. Pigeonhole Upper Bound m ≤ 26',
        math: [
          'C := \\{x \\in S : x \\text{ is composite}\\}, \\qquad A \\subseteq S \\text{ pairwise coprime} \\implies |A \\cap C| \\le |P_{\\le 14}| = 6 \\implies |A| \\le 6 + 19 = 25',
        ],
        note: 'Mapping each composite element of $A$ to a prime divisor in $P_{\\le 14}$ is injective, so any $26$-element subset shares a prime factor: $m \\le 26$.',
        tag: 'l32-ub',
        chips: [{ text: '$|A| \\le 25 \\implies m \\le 26$', tone: 'blue', tag: 'l32-ub' }],
      },
      {
        label: '3. Explicit 25-Element Pairwise Coprime Construction',
        math: [
          '6 \\text{ composites in } [105, 210]:\\quad 2^7 = 128,\\; 3\\cdot 37 = 111,\\; 5^3 = 125,\\; 7\\cdot 17 = 119,\\; 11^2 = 121,\\; 13^2 = 169',
          '\\text{Disjoint supports } \\{2\\},\\{3,37\\},\\{5\\},\\{7,17\\},\\{11\\},\\{13\\} \\text{ + 19 primes} \\implies m = 26',
        ],
        note: 'All prime factors of these $6$ composites are $< 105$ and pairwise disjoint, so adding all $19$ primes in $S$ builds a $25$-element pairwise coprime set, proving $m = 26$.',
        tag: 'l32-const',
        chips: [{ text: 'Exact $m = 26$', tone: 'green', tag: 'l32-const' }],
      },
    ],
    takeaway:
      'To bound the largest pairwise coprime subset of an interval $[L, R]$: (1) assign every composite to a prime $\\le \\lfloor\\sqrt{R}\\rfloor$ via Theorem 2.4 to get upper bound $\\pi(\\sqrt{R}) + (\\text{primes in } [L, R])$; (2) achieve equality by taking prime powers $p^{k_p} \\in [L, R]$ (or $p\\cdot q_p$ with distinct unused primes $q_p < L$).',
    relations: [
      { kind: 'requires', target: '2/thm-2.4' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 2,
    badge: 'L3.3',
    title: 'Seven Distinct Primes from Three; Titu 104, Adv #8 / China 2001',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu 104 Adv #8 / China 2001',
    priority: 'essential',
    page: 94,
    statement:
      'Let $a < b < c$ be prime numbers such that $a, b, c, a+b-c, a+c-b, b+c-a,$ and $a+b+c$ are seven distinct prime numbers. Prove that $a + b + c \\ge 29$, and find the minimum possible difference between the largest and smallest of these seven primes.',
    keyIdea:
      'Rule out $a = 2$ by parity and $a = 3$ by size, then analyze $a, b, c$ modulo $3$ to force the smallest of the seven primes to be $a + b - c = 3$, yielding $c \\ge 13$ and the unique minimum triple $(5, 11, 13)$.',
    steps: [
      {
        label: '1. Eliminate a = 2 (Parity) and a = 3 (Size)',
        math: [
          'a = 2 \\implies a + b + c = 2 + \\text{odd} + \\text{odd} > 2 \\;(\\text{even composite})',
          'a = 3 \\implies c - b \\ge 2 \\implies a + b - c = 3 - (c - b) \\le 1 \\;(\\text{not prime}) \\implies 5 \\le a < b < c',
        ],
        note: 'If $a = 2$, then $b$ and $c$ are odd primes, so $a + b + c$ is even and $> 2$ (composite); if $a = 3$, then $b < c$ are odd primes so $c - b \\ge 2$ and $a + b - c \\le 1$ (not prime). Thus $a \\ge 5$ and none of $a, b, c$ is divisible by $3$.',
        tag: 'l33-elim',
        chips: [{ text: '$5 \\le a < b < c$', tone: 'blue', tag: 'l33-elim' }],
      },
      {
        label: '2. Mod-3 Pigeonhole Forces Smallest Prime a + b - c = 3',
        math: [
          '\\text{Same rem mod } 3 \\implies 3 \\mid (a+b+c) \\ge 23 \\;(\\text{composite})',
          'x, y \\equiv r,\\; z \\equiv -r \\pmod{3} \\implies 3 \\mid (x + y - z) \\implies x + y - z = 3',
          'a + b - c < \\min(a, a+c-b, b+c-a, a+b+c) \\implies a + b - c = 3',
        ],
        note: 'Exactly two of $a, b, c$ share a remainder mod $3$ and the third has the opposite remainder, making one of $a+b-c, a+c-b, b+c-a$ divisible by $3$ and hence equal to $3$. Because $5 \\le a < b < c$ are all odd primes, $a + b - c$ is odd and therefore cannot equal $2$, so all $7$ primes are $\\ge 3$; since $a + b - c$ is the unique smallest, $a + b - c = 3$!',
        isKeyManipulation: true,
        tag: 'l33-mod3',
        chips: [{ text: '$a + b - c = 3$', tone: 'gold', tag: 'l33-mod3' }],
      },
      {
        label: '3. Minimize c ≥ 13, Sum ≥ 29, and Difference = 26',
        math: [
          'c = a + b - 3 \\ge 5 + 7 - 3 = 9 \\implies c \\ge 11; \\quad c = 11 \\implies a + b = 14 \\;(\\text{no distinct } a<b<11)',
          'c = 13 \\implies (a, b, c) = (5, 11, 13) \\implies 3, 5, 7, 11, 13, 19, 29 \\text{ are all prime}',
          'a + b + c = 2c + 3 \\ge 29, \\qquad (a + b + c) - (a + b - c) = 2c \\ge 26',
        ],
        note: 'All $7$ values $\\{3, 5, 7, 11, 13, 19, 29\\}$ are distinct primes, proving $a + b + c \\ge 29$ and minimum range $26$ uniquely at $(5, 11, 13)$.',
        tag: 'l33-ans',
        chips: [{ text: '$a+b+c \\ge 29,\\; \\Delta_{\\min} = 26$', tone: 'green', tag: 'l33-ans' }],
      },
    ],
    takeaway:
      'Whenever a problem asserts that several linear combinations of primes are all prime, immediately test parity (mod $2$) and mod $3$! Because $3$ is the only prime divisible by $3$, any linear combination forced to be $0 \\pmod{3}$ collapses to the exact constant $3$ and pins the smallest element.',
    relations: [
      { kind: 'requires', target: '1/thm-1.3' },
    ],
  },
  {
    id: 'l3.4',
    chapter: 2,
    badge: 'L3.4',
    title: 'Erdős’s Elementary Chebyshev Bound: ∏_{p ≤ n} p < 4^n',
    kind: 'L3',
    stage: 'L3',
    mode: 'live',
    liveModuleId: 'chebyshev-primorial',
    source: 'Erdős (1932) / Proofs from THE BOOK',
    priority: 'essential',
    page: 95,
    statement:
      'For every integer $n \\ge 1$, let $P(n) := \\prod_{p \\le n} p$ denote the primorial product of all primes not exceeding $n$ (with empty product $P(1) = 1$). Prove by elementary means that $P(n) < 4^n$ for every positive integer $n$.',
    keyIdea:
      'Bound the odd step $n = 2m + 1$ using the central binomial coefficient $\\binom{2m+1}{m}$: EVERY prime $p \\in (m + 1, 2m + 1]$ divides the numerator $(2m+1)!$ and neither denominator factor $m!$ or $(m+1)!$, while $2\\binom{2m+1}{m} < (1 + 1)^{2m+1} = 2 \\cdot 4^m$!',
    steps: [
      {
        label: '1. Base Cases n = 1, 2 and Even-Step Reduction',
        math: [
          'P(1) = 1 < 4^1, \\qquad P(2) = 2 < 4^2 = 16',
          'n = 2m \\ge 4 \\text{ even} \\implies 2m \\text{ is composite} \\implies P(2m) = P(2m - 1) < 4^{2m-1} < 4^{2m}',
        ],
        note: 'Because no even integer $\\ge 4$ is prime, the even case $n = 2m$ inherits the bound from $n = 2m - 1$ with a factor of $4$ to spare!',
        tag: 'cheb-base',
        chips: [{ text: 'Even $n \\ge 4$: $P(2m) = P(2m-1)$', tone: 'blue', tag: 'cheb-base' }],
      },
      {
        label: '2. Trap All Primes in (m + 1, 2m + 1] Inside C(2m + 1, m)',
        math: [
          '\\binom{2m + 1}{m} = \\frac{(2m + 1)!}{m!\\,(m + 1)!} \\in \\mathbb{Z}_{>0}',
          'p \\text{ prime},\\; m + 1 < p \\le 2m + 1 \\implies p \\mid (2m + 1)!,\\; p \\nmid m!\\,(m + 1)! \\implies p \\mid \\binom{2m + 1}{m}',
        ],
        note: 'By Euclid’s Lemma (Lem 2.6) and FTA, distinct primes in $(m + 1, 2m + 1]$ divide $\\binom{2m+1}{m}$ independently, so their entire product $\\prod_{m+1 < p \\le 2m+1} p$ divides $\\binom{2m+1}{m}$!',
        isKeyManipulation: true,
        tag: 'cheb-mid',
        chips: [{ text: '$\\prod_{m+1 < p \\le 2m+1} p \\mid \\binom{2m+1}{m}$', tone: 'gold', tag: 'cheb-mid' }],
      },
      {
        label: '3. Bound C(2m + 1, m) < 4^m via Binomial Symmetry',
        math: [
          '\\binom{2m + 1}{m} = \\binom{2m + 1}{m + 1} \\implies 2\\binom{2m + 1}{m} < \\sum_{k=0}^{2m+1} \\binom{2m + 1}{k} = 2^{2m+1} = 2 \\cdot 4^m',
          '\\implies \\prod_{m + 1 < p \\le 2m + 1} p \\le \\binom{2m + 1}{m} < 4^m',
        ],
        note: 'For $m \\ge 1$, the binomial sum has at least two extra positive terms $\\binom{2m+1}{0} = \\binom{2m+1}{2m+1} = 1$, making the inequality strictly $< 4^m$.',
        isKeyManipulation: true,
        tag: 'cheb-binom',
        chips: [{ text: '$\\binom{2m+1}{m} < 4^m$', tone: 'violet', tag: 'cheb-binom' }],
      },
      {
        label: '4. Close Strong Induction on Odd n = 2m + 1',
        math: [
          'P(2m + 1) = P(m + 1) \\cdot \\prod_{m + 1 < p \\le 2m + 1} p < 4^{m + 1} \\cdot 4^m = 4^{2m + 1}',
        ],
        note: 'Splitting the primorial at $m + 1$ combines the induction hypothesis $P(m + 1) < 4^{m+1}$ with the binomial bound $< 4^m$, completing the proof for ALL $n \\ge 1$!',
        tag: 'cheb-ind',
        chips: [{ text: '$P(2m+1) < 4^{m+1} \\cdot 4^m = 4^{2m+1}$', tone: 'green', tag: 'cheb-ind' }],
      },
    ],
    takeaway:
      'Central binomial coefficients $\\binom{2m+1}{m}$ act as natural sieves: they absorb every prime in $(m + 1, 2m + 1]$ at once while staying bounded by $4^m$; the key engine behind Erdős’s elementary proof of Bertrand’s Postulate!',
    pitfall:
      'Never use $\\binom{2m}{m}$ instead of $\\binom{2m+1}{m}$ for this exact $4^n$ induction: $\\binom{2m}{m} < 4^m$ does not split symmetrically into two equal middle terms without losing the tight factor of $2$, whereas $\\binom{2m+1}{m} = \\binom{2m+1}{m+1}$ cleanly gives $2\\binom{2m+1}{m} < 2^{2m+1}$!',
    relations: [
      { kind: 'requires', target: '2/lem-2.6' },
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'motivates', target: '6/l3.3' },
    ],
  },
  {
    id: 'l3.5',
    chapter: 2,
    badge: 'L3.5',
    title: 'Divisor Ratio τ(n²)/τ(n) = k; Titu 104, Adv #51 / IMO 1998 P3',
    kind: 'L3',
    stage: 'L3',
    mode: 'live',
    liveModuleId: 'divisor-telescope',
    source: 'Titu 104 Adv #51 / IMO 1998 P3',
    page: 96,
    bookFigure: 'Fig 2.7 · Binary-Exponent Telescoping Chain for N = q₀^a q₁^(2a) ··· q_(m-1)^(2^(m-1)a)',
    statement:
      'Determine all positive integers $k$ for which there exists a positive integer $n$ such that $\\dfrac{\\tau(n^2)}{\\tau(n)} = k$, where $\\tau(m)$ denotes the number of positive divisors of $m$.',
    keyIdea:
      'Necessity is immediate because $\\tau(n^2) = \\prod (2a_i + 1)$ is odd; for sufficiency, use strong induction on odd $k$ by writing $k + 1 = 2^m u$ and multiplying by a fresh telescoping prime block $N = q_0^a q_1^{2a} \\cdots q_{m-1}^{2^{m-1}a}$.',
    steps: [
      {
        label: '1. Necessity: k Must Be Odd',
        math: ['n = \\prod_{i=1}^r p_i^{a_i} \\implies \\tau(n^2) = \\prod_{i=1}^r (2a_i + 1) \\;(\\text{odd})', '\\tau(n^2) = k\\,\\tau(n) \\implies k \\mid \\tau(n^2) \\implies k \\text{ is odd}'],
        note: 'Every factor $2a_i + 1$ in $\\tau(n^2) = \\prod(2a_i + 1)$ is odd, so $\\tau(n^2)$ itself is always odd; therefore any integer ratio $k = \\tau(n^2)/\\tau(n)$ dividing an odd number must also be odd.',
        tag: 'imo98-nec',
        chips: [{ text: '$k \\mid \\tau(n^2) \\implies k$ odd', tone: 'blue', tag: 'imo98-nec' }],
      },
      {
        label: '2. Binary-Exponent Telescoping Prime Block N',
        math: [
          'N := q_0^a q_1^{2a} \\cdots q_{m-1}^{2^{m-1}a} \\quad (q_0, \\dots, q_{m-1} \\text{ distinct fresh primes})',
          '\\frac{\\tau(N^2)}{\\tau(N)} = \\prod_{j=0}^{m-1} \\frac{2(2^j a) + 1}{2^j a + 1} = \\frac{2a+1}{a+1} \\cdot \\frac{4a+1}{2a+1} \\cdots \\frac{2^m a + 1}{2^{m-1}a + 1} = \\frac{2^m a + 1}{a + 1}',
        ],
        note: 'Doubling exponents $a, 2a, 4a, \\dots, 2^{m-1}a$ cancels EVERY intermediate numerator against the next denominator!',
        isKeyManipulation: true,
        tag: 'imo98-tele',
        chips: [{ text: '$\\frac{\\tau(N^2)}{\\tau(N)} = \\frac{2^m a + 1}{a + 1}$', tone: 'gold', tag: 'imo98-tele' }],
      },
      {
        label: '3. Choose a = (2^m - 1)u - 1 to Hit Ratio k / u',
        math: [
          'k + 1 = 2^m u \\; (m = v_2(k+1) \\ge 1,\\; 1 \\le u < k \\text{ odd}), \\qquad a := (2^m - 1)u - 1 \\ge 2',
          '\\frac{2^m a + 1}{a + 1} = \\frac{2^m((2^m - 1)u - 1) + 1}{(2^m - 1)u} = \\frac{(2^m - 1)(2^m u - 1)}{(2^m - 1)u} = \\frac{k}{u}',
        ],
        note: 'Base case $k = 1$ uses $n = 1$; for odd $k \\ge 3$, strong induction gives $n_0$ with $\\tau(n_0^2)/\\tau(n_0) = u$.',
        isKeyManipulation: true,
        tag: 'imo98-hit',
        chips: [{ text: '$a = (2^m - 1)u - 1 \\implies k/u$', tone: 'gold', tag: 'imo98-hit' }],
      },
      {
        label: '4. Stack Fresh Primes via Euclid (Thm 2.9) & Verify k = 5',
        math: [
          '\\gcd(n_0, N) = 1 \\implies \\frac{\\tau((n_0 N)^2)}{\\tau(n_0 N)} = \\frac{\\tau(n_0^2)}{\\tau(n_0)} \\cdot \\frac{\\tau(N^2)}{\\tau(N)} = u \\cdot \\frac{k}{u} = k',
          '\\text{Check } k = 5:\\; n = 2^2 \\cdot 3^4 \\cdot 5^2 \\implies \\frac{\\tau(n^2)}{\\tau(n)} = \\frac{5\\cdot 9\\cdot 5}{3\\cdot 5\\cdot 3} = 5',
        ],
        note: 'By Theorem 2.9, infinitely many primes exist coprime to $n_0$, so all odd positive integers $k$ are achievable.',
        tag: 'imo98-done',
        chips: [{ text: 'All odd $k \\in \\mathbb{Z}_{>0}$', tone: 'green', tag: 'imo98-done' }],
      },
    ],
    takeaway:
      'Two IMO-caliber design principles: (1) doubling prime exponents ($a, 2a, 4a, \\dots, 2^{m-1}a$) makes $\\prod \\frac{2e+1}{e+1}$ telescope cleanly to $\\frac{2^m a + 1}{a + 1}$; (2) by Theorem 2.9, you always have an unlimited supply of fresh primes coprime to $n_0$ so multiplicative ratios stack freely.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '2/thm-2.9' },
    ],
  },
];
