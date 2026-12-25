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
    hint:
      'Notice that $\\sqrt{3}\\sqrt{7} = \\sqrt{21}$. Move $\\sqrt{21}$ to the side of $S$ before squaring so that both sides generate only multiples of $\\sqrt{21}$, letting you solve for $\\sqrt{21}$ rationally.',
    keyIdea:
      'Notice the multiplicative relation $3 \\cdot 7 = 21$ among the three radicals. If we isolate $\\sqrt{21}$ with the rational $S$ before squaring, the cross-term on the left ($2\\sqrt{3}\\sqrt{7} = 2\\sqrt{21}$) matches the cross-term on the right ($-2S\\sqrt{21}$), leaving $\\sqrt{21}$ as the only radical.',
    steps: [
      {
        label: '1. Move √21 to the side of S and square',
        math: [
          '\\sqrt{3} + \\sqrt{7} = S - \\sqrt{21}',
          '(\\sqrt{3} + \\sqrt{7})^2 = (S - \\sqrt{21})^2 \\implies 10 + 2\\sqrt{21} = S^2 + 21 - 2S\\sqrt{21}',
        ],
        note: 'Assuming $S \\in \\mathbb{Q}$, rewrite the equation as $\\sqrt{3} + \\sqrt{7} = S - \\sqrt{21}$ and square both sides. Because $\\sqrt{3} \\cdot \\sqrt{7} = \\sqrt{21}$, the same radical $\\sqrt{21}$ appears on both sides: $10 + 2\\sqrt{21} = S^2 + 21 - 2S\\sqrt{21}$.',
        isKeyManipulation: true,
        tag: 'c10-sq',
        chips: [{ text: '$10 + 2\\sqrt{21} = S^2 + 21 - 2S\\sqrt{21}$', tone: 'gold', tag: 'c10-sq' }],
      },
      {
        label: '2. Collect √21 and check that 2(S + 1) ≠ 0',
        math: ['2(S + 1)\\sqrt{21} = S^2 + 11, \\qquad S = \\sqrt{3} + \\sqrt{7} + \\sqrt{21} > 0 \\implies 2(S + 1) > 2 \\neq 0'],
        note: 'Grouping the $\\sqrt{21}$ terms yields $2(S + 1)\\sqrt{21} = S^2 + 11$. Before dividing by $2(S + 1)$, observe that $S = \\sqrt{3} + \\sqrt{7} + \\sqrt{21} > 0$, so $2(S + 1) > 2$ and the division is valid.',
        tag: 'c10-den',
        chips: [{ text: '$2(S + 1) > 2 \\neq 0$', tone: 'blue', tag: 'c10-den' }],
      },
      {
        label: '3. Isolate √21 ∈ Q for a contradiction',
        math: ['\\sqrt{21} = \\frac{S^2 + 11}{2(S + 1)} \\in \\mathbb{Q}, \\qquad 4^2 = 16 < 21 < 25 = 5^2 \\implies \\sqrt{21} \\notin \\mathbb{Q}'],
        note: 'Dividing gives $\\sqrt{21} = (S^2 + 11)/(2(S + 1)) \\in \\mathbb{Q}$. Since $4^2 = 16 < 21 < 25 = 5^2$, the integer $21$ is not a perfect square, so $\\sqrt{21}$ is irrational, contradicting our assumption $S \\in \\mathbb{Q}$.',
        tag: 'c10-done',
        chips: [{ text: '$S \\notin \\mathbb{Q}$', tone: 'green', tag: 'c10-done' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Factoring 1 + S = (1 + √3)(1 + √7)',
        summary: 'Adds 1 to S to factor it into a product of two binomials, then clears (1 + √3) by its conjugate (1 - √3) to isolate √3.',
        steps: [
          {
            label: '1. Factor 1 + S and multiply by 1 - √3',
            math: [
              '1 + S = 1 + \\sqrt{3} + \\sqrt{7} + \\sqrt{21} = (1 + \\sqrt{3})(1 + \\sqrt{7})',
              '(1 - \\sqrt{3})(1 + S) = -2(1 + \\sqrt{7}) \\implies 2\\sqrt{7} = (S + 1)\\sqrt{3} - (S + 3)',
            ],
            note: 'Adding $1$ to $S$ factors $1 + S = (1 + \\sqrt{3})(1 + \\sqrt{7})$. Multiplying both sides by the conjugate $1 - \\sqrt{3}$ clears $\\sqrt{3}$ on the right and yields $2\\sqrt{7} = (S + 1)\\sqrt{3} - (S + 3)$.',
            isKeyManipulation: true,
            tag: 'c10-alt1',
            chips: [{ text: '$1 + S = (1+\\sqrt{3})(1+\\sqrt{7})$', tone: 'gold', tag: 'c10-alt1' }],
          },
          {
            label: '2. Square once to isolate √3 ∈ Q',
            math: [
              '28 = 3(S + 1)^2 + (S + 3)^2 - 2(S + 1)(S + 3)\\sqrt{3}',
              '\\sqrt{3} = \\frac{2(S + 4)(S - 1)}{(S + 1)(S + 3)} \\in \\mathbb{Q} \\quad (\\text{contradiction, since } S > 0)',
            ],
            note: 'Squaring eliminates $\\sqrt{7}$ and leaves $2(S + 1)(S + 3)\\sqrt{3} = 4S^2 + 12S - 16 = 4(S + 4)(S - 1)$. Since $S > 0$, the denominator $(S + 1)(S + 3)$ is nonzero, forcing $\\sqrt{3} \\in \\mathbb{Q}$, a contradiction.',
            tag: 'c10-alt2',
            chips: [{ text: '$\\sqrt{3} \\in \\mathbb{Q}$ (contradiction)', tone: 'green', tag: 'c10-alt2' }],
          },
        ],
      },
    ],
    takeaway:
      'For a three-radical sum $\\sqrt{a} + \\sqrt{b} + \\sqrt{ab}$, move $\\sqrt{ab}$ to the rational side before squaring so both cross-terms produce the same radical $\\sqrt{ab}$ and let you solve for it linearly.',
    pitfall:
      'Squaring $\\sqrt{3} + \\sqrt{7} + \\sqrt{21}$ directly without isolating $\\sqrt{21}$ keeps all three radicals alive ($6\\sqrt{7} + 14\\sqrt{3} + 2\\sqrt{21}$), and when solving $2(S + 1)\\sqrt{21} = S^2 + 11$, always check $2(S + 1) \\neq 0$ explicitly before dividing.',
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
    hint:
      'Set $\\ln(12)/\\ln(18) = m/n$ with positive integers $m, n$, rewrite the equation as $12^n = 18^m$, and compare the exponents of $2$ and $3$ on both sides using unique prime factorization.',
    keyIdea:
      'A ratio of logarithms $\\ln(12)/\\ln(18)$ turns into a pure integer power equation $12^n = 18^m$ once you assume it equals $m/n$ and exponentiate. Even though $12$ and $18$ share the same primes $2$ and $3$, comparing their exponent vectors via FTA settles rationality immediately.',
    steps: [
      {
        label: '1. Assume rationality and exponentiate',
        math: [
          '\\frac{\\ln(12)}{\\ln(18)} = \\frac{m}{n} \\quad (m, n \\in \\mathbb{Z}_{>0})',
          'n\\ln(12) = m\\ln(18) \\implies \\ln(12^n) = \\ln(18^m) \\implies 12^n = 18^m',
        ],
        note: 'Since $12 > 1$ and $18 > 1$, both logarithms are positive, so any rational value takes the form $\\ln(12)/\\ln(18) = m/n$ with $m, n \\in \\mathbb{Z}_{>0}$. Clearing denominators gives $\\ln(12^n) = \\ln(18^m)$, hence $12^n = 18^m$.',
        tag: 'c12-exp',
        chips: [{ text: '$12^n = 18^m$', tone: 'blue', tag: 'c12-exp' }],
      },
      {
        label: '2. Expand prime factorizations on both sides',
        math: ['(2^2 \\cdot 3)^n = (2 \\cdot 3^2)^m \\implies 2^{2n} \\cdot 3^n = 2^m \\cdot 3^{2m}'],
        note: 'Substituting $12 = 2^2 \\cdot 3$ and $18 = 2 \\cdot 3^2$ gives $2^{2n} \\cdot 3^n = 2^m \\cdot 3^{2m}$. By uniqueness in Theorem 2.7, the exponents of $2$ and $3$ must match separately.',
        isKeyManipulation: true,
        tag: 'c12-fta',
        chips: [{ text: '$2^{2n} 3^n = 2^m 3^{2m}$', tone: 'gold', tag: 'c12-fta' }],
      },
      {
        label: '3. Solve the exponent system for a contradiction',
        math: ['2n = m \\;\\text{ and }\\; n = 2m \\implies n = 4n \\implies 3n = 0 \\implies n = 0 \\notin \\mathbb{Z}_{>0}'],
        note: 'Equating the exponents of $2$ and $3$ gives $2n = m$ and $n = 2m$. Substituting the first into the second yields $n = 4n$, so $n = 0$, contradicting $n \\in \\mathbb{Z}_{>0}$ and proving $\\ln(12)/\\ln(18) \\notin \\mathbb{Q}$.',
        tag: 'c12-done',
        chips: [{ text: '$n = 4n \\implies \\ln 12 / \\ln 18 \\notin \\mathbb{Q}$', tone: 'green', tag: 'c12-done' }],
      },
    ],
    takeaway:
      'Sharing the same prime factors is not enough for $\\ln a / \\ln b$ to be rational (Thm 2.16(2)): the exponent vectors themselves must be proportional, whereas $(2, 1)$ and $(1, 2)$ are not scalar multiples of one another.',
    pitfall:
      'Do not conclude $\\ln(12)/\\ln(18) \\in \\mathbb{Q}$ merely because $12$ and $18$ share the exact same prime support $\\{2, 3\\}$; by contrast, $\\ln(12)/\\ln(144) = 1/2 \\in \\mathbb{Q}$ works only because the exponent vectors $(2, 1)$ and $(4, 2)$ are proportional.',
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
    hint:
      'Check whether two irrationals in $(0, 1)$ can cancel out by summing to $1$ in (a). For (b) and (c), evaluate the geometric series and definite integral explicitly first, then test whether a nonzero rational factor preserves irrationality.',
    keyIdea:
      'Test each statement by checking whether the irrational parts can cancel out. In the first claim, two irrationals in $(0, 1)$ can still sum to $1$.\n\nIn the remaining two claims, compute the closed forms $\\alpha/(1 - c)$ and $c\\pi$ first, reducing each to closure of $\\mathbb{Q}$ under nonzero multiplication.',
    steps: [
      {
        label: '1. Part (a) is false via complementary irrationals',
        math: ['\\alpha = \\frac{1}{\\sqrt{2}} \\in (0, 1) \\setminus \\mathbb{Q}, \\qquad \\beta = 1 - \\frac{1}{\\sqrt{2}} \\in (0, 1) \\setminus \\mathbb{Q} \\implies \\alpha + \\beta = 1 \\in \\mathbb{Q}'],
        note: 'Set $\\alpha = 1/\\sqrt{2}$ and $\\beta = 1 - 1/\\sqrt{2}$. Both lie in $(0, 1)$ and are irrational because $\\sqrt{2} \\notin \\mathbb{Q}$ by Thm 2.16(1), yet their sum $\\alpha + \\beta = 1$ is rational, disproving part (a).',
        tag: 'c14-a',
        chips: [{ text: '(a) False: $\\alpha + \\beta = 1$', tone: 'red', tag: 'c14-a' }],
      },
      {
        label: '2. Part (b) is true via the geometric series sum',
        math: [
          '0 < c < 1 \\implies \\sum_{i=0}^{\\infty} \\alpha c^i = \\frac{\\alpha}{1 - c}',
          'r := \\frac{\\alpha}{1 - c} \\in \\mathbb{Q} \\implies \\alpha = r(1 - c) \\in \\mathbb{Q} \\quad (\\text{contradiction})',
        ],
        note: 'Because $0 < c < 1$, the geometric series converges to $\\alpha/(1 - c)$. If this sum were a rational number $r$, then $\\alpha = r(1 - c)$ would be a product of two rationals and hence rational, contradicting $\\alpha \\notin \\mathbb{Q}$.',
        isKeyManipulation: true,
        tag: 'c14-b',
        chips: [{ text: '(b) True: $\\alpha/(1-c) \\notin \\mathbb{Q}$', tone: 'gold', tag: 'c14-b' }],
      },
      {
        label: '3. Part (c) is true by evaluating the integral',
        math: [
          '\\int_0^{\\pi} (\\beta \\cos x + c)\\,dx = \\bigl[\\beta \\sin x + cx\\bigr]_0^{\\pi} = \\beta(\\sin \\pi - \\sin 0) + c\\pi = c\\pi',
          'q := c\\pi \\in \\mathbb{Q} \\; (c \\in (0,1) \\cap \\mathbb{Q}) \\implies \\pi = \\frac{q}{c} \\in \\mathbb{Q} \\quad (\\text{contradiction})',
        ],
        note: 'Evaluating $\\int_0^\\pi (\\beta \\cos x + c)\\,dx = [\\beta \\sin x + cx]_0^\\pi = c\\pi$ eliminates $\\beta$ completely. Since $c \\in (0, 1) \\cap \\mathbb{Q}$ is nonzero and $\\pi$ is irrational, $c\\pi$ must be irrational, so only (b) and (c) must hold.',
        tag: 'c14-c',
        chips: [{ text: 'Only (b) and (c) hold', tone: 'green', tag: 'c14-c' }],
      },
    ],
    takeaway:
      'Sums and products of two irrationals can land back in $\\mathbb{Q}$ through cancellation, whereas multiplying or dividing an irrational by a nonzero rational preserves irrationality.',
    pitfall:
      'In part (c), the irrational coefficient $\\beta$ is a decoy that vanishes after integrating $\\cos x$ over $[0, \\pi]$; do not misread the surviving term $c\\pi$ as rational, and remember to verify $c \\neq 0$ (given $c > 0$) before concluding $c\\pi \\notin \\mathbb{Q}$.',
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
    hint:
      'Prime-factor $400 = 2^4 \\cdot 5^2$ to find the total number of divisor pairs $(a, b)$. Then ask where each full prime power $2^4$ and $5^2$ must go when $\\gcd(a, b) = 1$ and $\\operatorname{lcm}(a, b) = 400$.',
    keyIdea:
      'Whenever both $\\gcd(a, b)$ and $\\operatorname{lcm}(a, b)$ are fixed, factor the modulus $400 = 2^4 \\cdot 5^2$ and translate the conditions into $p$-adic valuations. Requiring $\\gcd = 1$ and $\\operatorname{lcm} = 400$ forces each prime power to sit completely inside $a$ or completely inside $b$.',
    steps: [
      {
        label: '1. Count the sample space of ordered divisor pairs',
        math: ['400 = 2^4 \\cdot 5^2 \\implies \\tau(400) = (4 + 1)(2 + 1) = 15 \\implies 15 \\times 15 = 225 \\text{ pairs}'],
        note: 'Factoring $400 = 2^4 \\cdot 5^2$ gives $\\tau(400) = (4 + 1)(2 + 1) = 15$ positive divisors. Choosing $a$ and $b$ independently and uniformly produces $15 \\times 15 = 225$ equally likely ordered pairs $(a, b)$.',
        tag: 'c17-space',
        chips: [{ text: '$\\tau(400)^2 = 225$', tone: 'blue', tag: 'c17-space' }],
      },
      {
        label: '2. Apply gcd = 1 and lcm = 400 at each prime',
        math: [
          'a = 2^{x_1} 5^{y_1},\\; b = 2^{x_2} 5^{y_2} \\implies \\begin{cases} \\min(x_1, x_2) = 0,\\; \\max(x_1, x_2) = 4, \\\\ \\min(y_1, y_2) = 0,\\; \\max(y_1, y_2) = 2. \\end{cases}',
        ],
        note: 'Write $a = 2^{x_1} 5^{y_1}$ and $b = 2^{x_2} 5^{y_2}$. By Theorem 2.13(3), $\\min(x_1, x_2) = 0$ and $\\max(x_1, x_2) = 4$ gives $2$ choices $(0, 4), (4, 0)$, and similarly $(y_1, y_2) \\in \\{(0, 2), (2, 0)\\}$ gives $2$ choices, for $2 \\times 2 = 4$ favorable pairs.',
        isKeyManipulation: true,
        tag: 'c17-fav',
        chips: [{ text: '$2 \\times 2 = 4$ favorable pairs', tone: 'gold', tag: 'c17-fav' }],
      },
      {
        label: '3. List the favorable pairs and compute the probability',
        math: [
          '\\text{Favorable } (a, b) \\in \\{(1, 400),\\, (16, 25),\\, (25, 16),\\, (400, 1)\\}',
          'P = \\frac{4}{225}',
        ],
        note: 'The four favorable ordered pairs are $(1, 400), (16, 25), (25, 16),$ and $(400, 1)$. Dividing by the $225$ equally likely ordered divisor pairs gives probability $4/225$.',
        tag: 'c17-ans',
        chips: [{ text: '$P = 4/225$', tone: 'green', tag: 'c17-ans' }],
      },
    ],
    takeaway:
      'For any $N = p_1^{e_1} \\cdots p_k^{e_k}$, the probability that two independent random divisors satisfy $\\gcd(a, b) = 1$ and $\\operatorname{lcm}(a, b) = N$ is $2^k / \\tau(N)^2$, since each prime-power block $p_i^{e_i}$ must go wholly to $a$ or wholly to $b$.',
    pitfall:
      'Do not drop ordered pairs by treating $(16, 25)$ and $(25, 16)$ as identical while keeping the ordered denominator $15^2 = 225$; also do not use $(2e_1 + 1)(2e_2 + 1) = 45$, which counts pairs with $\\operatorname{lcm}(a, b) = 400$ alone and forgets the $\\gcd(a, b) = 1$ requirement.',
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
    hint:
      'Rearrange the equation to $xy - 11x - 8y = 17$ and add a constant to both sides to factor it as $(x - 8)(y - 11) = K$. Remember that both positive and negative integer divisors of $K$ yield valid pairs in $\\mathbb{Z}^2$.',
    keyIdea:
      'The presence of the product $xy$ alongside linear terms $11x$ and $8y$ immediately points to SFFT (Thm 2.15(1)). Also pay close attention to the domain: the problem asks for integers $(x, y) \\in \\mathbb{Z}^2$, not positive integers, so negative divisors of the right-hand side count too.',
    steps: [
      {
        label: '1. Rearrange and factor via SFFT',
        math: ['xy - 11x - 8y = 17 \\xrightarrow{+88} (x - 8)(y - 11) = 17 + 88 = 105'],
        note: 'Rewriting the equation as $xy - 11x - 8y = 17$ and adding $8 \\cdot 11 = 88$ to both sides factors the left-hand side into $(x - 8)(y - 11) = 105$, turning the equation into a divisor count for $105$.',
        isKeyManipulation: true,
        tag: 'c11-sfft',
        chips: [{ text: '$(x - 8)(y - 11) = 105$', tone: 'gold', tag: 'c11-sfft' }],
      },
      {
        label: '2. Biject solutions with nonzero integer divisors of 105',
        math: ['(x, y) = \\left(8 + d,\\; 11 + \\frac{105}{d}\\right) \\qquad (d \\in \\mathbb{Z} \\setminus \\{0\\},\\; d \\mid 105)'],
        note: 'In $(x - 8)(y - 11) = 105$, we must have $x - 8 \\neq 0$, so $d = x - 8$ is a nonzero integer divisor of $105$ and uniquely fixes $(x, y) = (8 + d, 11 + 105/d)$. Conversely, every nonzero divisor $d \\mid 105$ yields a distinct integer solution (distinct $d$ give distinct $x = 8 + d$), including both positive and negative divisors.',
        tag: 'c11-bij',
        chips: [{ text: '$d \\in \\mathbb{Z},\\; d \\mid 105$', tone: 'blue', tag: 'c11-bij' }],
      },
      {
        label: '3. Count all signed divisors of 105',
        math: ['105 = 3^1 \\cdot 5^1 \\cdot 7^1 \\implies \\tau(105) = 2\\cdot 2\\cdot 2 = 8 \\implies 2\\tau(105) = 16 \\text{ pairs}'],
        note: 'Factoring $105 = 3^1 \\cdot 5^1 \\cdot 7^1$ gives $\\tau(105) = 2 \\cdot 2 \\cdot 2 = 8$ positive divisors. Including their negatives yields $2\\tau(105) = 16$ integer pairs $(x, y)$.',
        tag: 'c11-ans',
        chips: [{ text: '$2\\tau(105) = 16$ pairs', tone: 'green', tag: 'c11-ans' }],
      },
    ],
    takeaway:
      'Over $\\mathbb{Z}^2$, any monic SFFT equation $(x - b)(y - a) = K$ ($K \\neq 0$) has exactly $2\\tau(|K|)$ solutions once both positive and negative divisors of $K$ are counted.',
    pitfall:
      'Counting only the $\\tau(105) = 8$ positive divisors misses half the integer solutions: because the prompt asks for integers $(x, y) \\in \\mathbb{Z}^2$ rather than positive integers, negative factor pairs such as $(-1, -105) \\mapsto (7, -94)$ are valid too.',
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
    hint:
      'Translate $a * b = \\operatorname{lcm}(a, b)/\\gcd(a, b)$ into prime-exponent coordinates using Theorem 2.13: what simple function of $v_p(a)$ and $v_p(b)$ equals $v_p(a * b)$? Test closure, identity, and associativity on powers of $2$.',
    keyIdea:
      'When a binary operation on $\\mathbb{Z}_{>0}$ is defined purely in terms of $\\gcd$ and $\\operatorname{lcm}$, translate it into $p$-adic valuations first. Once you see that $v_p(a * b) = |v_p(a) - v_p(b)|$, closure and the identity $i = 1$ are transparent, and you know immediately to test associativity on powers of $2$.',
    steps: [
      {
        label: '1. Express a * b in p-adic valuations',
        math: ['v_p(a * b) = v_p(\\operatorname{lcm}(a, b)) - v_p(\\gcd(a, b)) = \\max(v_p(a), v_p(b)) - \\min(v_p(a), v_p(b)) = |v_p(a) - v_p(b)|'],
        note: 'By Theorem 2.13(3), for every prime $p$ we have $v_p(a * b) = \\max(v_p(a), v_p(b)) - \\min(v_p(a), v_p(b)) = |v_p(a) - v_p(b)|$. Thus the operation $*$ acts independently at each prime as the absolute difference of exponents.',
        isKeyManipulation: true,
        tag: 'i16u48-vp',
        chips: [{ text: '$v_p(a * b) = |v_p(a) - v_p(b)|$', tone: 'gold', tag: 'i16u48-vp' }],
      },
      {
        label: '2. Verify properties (a) closure and (c) identity',
        math: [
          '\\gcd(a,b) \\mid a \\mid \\operatorname{lcm}(a,b) \\implies \\gcd(a,b) \\mid \\operatorname{lcm}(a,b) \\implies a * b \\in \\mathbb{Z}_{>0} = S',
          'i = 1 \\in S:\\quad a * 1 = \\frac{\\operatorname{lcm}(a, 1)}{\\gcd(a, 1)} = \\frac{a}{1} = a \\quad (\\forall a \\in S)',
        ],
        note: 'Since $\\gcd(a, b) \\mid a \\mid \\operatorname{lcm}(a, b)$, the ratio $a * b$ is always a positive integer, equivalently $|v_p(a) - v_p(b)| \\ge 0$, so property (a) holds.\n\nSetting $i = 1$ gives $a * 1 = \\operatorname{lcm}(a, 1)/\\gcd(a, 1) = a$ for all $a \\in S$, confirming property (c).',
        tag: 'i16u48-ac',
        chips: [{ text: '(a) & (c) hold ($i = 1$)', tone: 'blue', tag: 'i16u48-ac' }],
      },
      {
        label: '3. Disprove property (b) associativity on (2, 4, 8)',
        math: [
          '(2 * 4) * 8 = \\frac{4}{2} * 8 = 2 * 8 = \\frac{8}{2} = 4',
          '2 * (4 * 8) = 2 * \\frac{8}{4} = 2 * 2 = \\frac{2}{2} = 1 \\neq 4',
        ],
        note: 'Testing $(2, 4, 8)$ gives $(2 * 4) * 8 = 2 * 8 = 4$, whereas $2 * (4 * 8) = 2 * 2 = 1 \\neq 4$. In $2$-adic exponents this reflects $||1 - 2| - 3| = 2 \\neq 0 = |1 - |2 - 3||$, so (b) fails and exactly two of the three properties hold.',
        tag: 'i16u48-b',
        chips: [{ text: '(b) fails: $4 \\neq 1$', tone: 'green', tag: 'i16u48-b' }],
      },
    ],
    takeaway:
      'Rewriting $\\gcd$–$\\operatorname{lcm}$ operations in valuation coordinates reveals their algebraic structure immediately: $\\operatorname{lcm}(a, b)/\\gcd(a, b)$ corresponds to $|x - y|$ on exponents, which has identity $0$ ($i = 1$) but is not associative.',
    pitfall:
      'Testing associativity only on squarefree integers (where exponents lie in $\\{0, 1\\}$ and $|x - y| \\equiv x + y \\pmod 2$ is associative) creates a false positive; you need exponents at least $2$ and $3$, such as $(2, 4, 8)$, to break $|x - y|$ associativity.',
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
    hint:
      'Because $\\gcd(a, b) = 1$, no prime factor can be divided between $a$ and $b$. Count how many ways to assign each prime-power block $p_i^{e_i}$ to $a$ or $b$, then apply the strict inequalities $1 < a < b$.',
    keyIdea:
      'The condition $\\gcd(a, b) = 1$ means no prime can be split between $a$ and $b$. Consequently, each prime-power factor $2^2, 3^3, 5^5, 7^7$ moves as an indivisible unit into either $a$ or $b$, so the specific exponents play no role in the count.',
    steps: [
      {
        label: '1. Count ordered coprime factorizations ab = N',
        math: ['N = 2^2 \\cdot 3^3 \\cdot 5^5 \\cdot 7^7', '\\gcd(a, b) = 1 \\implies \\forall p \\in \\{2,3,5,7\\},\\; p^{v_p(N)} \\mid a \\text{ or } p^{v_p(N)} \\mid b \\implies 2^4 = 16'],
        note: 'Since $ab = 2^2 \\cdot 3^3 \\cdot 5^5 \\cdot 7^7$ and $\\gcd(a, b) = 1$, Theorem 2.13(1),(3) forces $\\min(v_p(a), v_p(b)) = 0$ and $v_p(a) + v_p(b) = v_p(N)$ at each prime $p \\in \\{2, 3, 5, 7\\}$. Each of the four prime powers goes wholly to $a$ or wholly to $b$, yielding $2^4 = 16$ ordered pairs.',
        isKeyManipulation: true,
        tag: 'i21-blocks',
        chips: [{ text: '$2^4 = 16$ ordered pairs', tone: 'gold', tag: 'i21-blocks' }],
      },
      {
        label: '2. Remove trivial pairs and account for 1 < a < b',
        math: ['16 - 2 = 14 \\text{ ordered pairs with } a > 1,\\; b > 1', 'a \\neq b \\;(\\text{else } a = \\gcd(a,a) = 1) \\implies \\frac{14}{2} = 7 \\text{ ways}'],
        note: 'Excluding $(1, N)$ and $(N, 1)$ leaves $16 - 2 = 14$ ordered pairs with $a > 1$ and $b > 1$. Because $\\gcd(a, b) = 1$ prevents $a = b$ for $a > 1$, pairing $(a, b)$ with $(b, a)$ leaves $14/2 = 7$ pairs satisfying $1 < a < b$.',
        tag: 'i21-half',
        chips: [{ text: '$(2^4 - 2)/2 = 7$', tone: 'blue', tag: 'i21-half' }],
      },
      {
        label: '3. Confirm option (C) and the general formula',
        math: ['\\text{General } k \\text{ distinct primes}:\\quad \\frac{2^k - 2}{2} = 2^{k-1} - 1 = 2^3 - 1 = 7 \\quad \\text{Option (C)}'],
        note: 'More generally, for any integer with $k$ distinct prime factors, the count of coprime factorizations $ab = N$ with $1 < a < b$ is $(2^k - 2)/2 = 2^{k-1} - 1$. Here $k = 4$ gives $2^3 - 1 = 7$, which is option (C).',
        tag: 'i21-ans',
        chips: [{ text: 'Option (C) · $7$', tone: 'green', tag: 'i21-ans' }],
      },
    ],
    takeaway:
      'The exponents $2, 3, 5, 7$ do not affect the answer: for any positive integer $N$ with $k$ distinct prime factors, the number of coprime splits $N = ab$ with $1 < a < b$ depends only on $k$ and equals $2^{k-1} - 1$.',
    pitfall:
      'Forgetting to exclude $(1, N)$ and $(N, 1)$ gives $2^{k-1} = 8$ (distractor D), while computing $\\tau(N)$ instead of $2^k$ ignores the coprimality constraint $\\gcd(a, b) = 1$ that keeps each prime power intact.',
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
    hint:
      'Factor $1000 = 2^3 \\cdot 5^3$ and write $a = 2^{x_1} 5^{y_1}$, $b = 2^{x_2} 5^{y_2}$, $c = 2^{x_3} 5^{y_3}$. Count nonnegative integer triples summing to $3$ independently for the exponents of $2$ and $5$, then multiply.',
    keyIdea:
      'Factoring $1000 = 2^3 \\cdot 5^3$ shows that $abc = 1000$ imposes two completely independent sum constraints on the exponents of $2$ and $5$ across $a, b, c$. That turns the multiplicative count into two identical stars-and-bars problems.',
    steps: [
      {
        label: '1. Decouple abc = 1000 into exponent sums',
        math: [
          '1000 = 2^3 \\cdot 5^3 \\implies a = 2^{x_1} 5^{y_1},\\; b = 2^{x_2} 5^{y_2},\\; c = 2^{x_3} 5^{y_3}',
          'x_1 + x_2 + x_3 = 3 \\quad \\text{and} \\quad y_1 + y_2 + y_3 = 3 \\qquad (x_i, y_i \\in \\mathbb{Z}_{\\ge 0})',
        ],
        note: 'Writing $a = 2^{x_1} 5^{y_1}$, $b = 2^{x_2} 5^{y_2}$, and $c = 2^{x_3} 5^{y_3}$, unique prime factorization (Thm 2.7) identifies positive integer triples satisfying $abc = 2^3 \\cdot 5^3$ with nonnegative integer solutions to $x_1 + x_2 + x_3 = 3$ and $y_1 + y_2 + y_3 = 3$.',
        isKeyManipulation: true,
        tag: 'i16m24-dec',
        chips: [{ text: '$\\sum x_i = 3,\\; \\sum y_i = 3$', tone: 'gold', tag: 'i16m24-dec' }],
      },
      {
        label: '2. Count each prime via stars-and-bars',
        math: ['\\#\\{(x_1, x_2, x_3)\\} = \\binom{3 + 3 - 1}{3 - 1} = \\binom{5}{2} = 10, \\qquad \\#\\{(y_1, y_2, y_3)\\} = \\binom{5}{2} = 10'],
        note: 'For $p = 2$, distributing $3$ identical units among $3$ nonnegative variables $(x_1, x_2, x_3)$ yields $\\binom{3 + 3 - 1}{3 - 1} = \\binom{5}{2} = 10$ triples. The equation for $p = 5$ has the same sum $3$, giving $10$ choices as well.',
        tag: 'i16m24-sb',
        chips: [{ text: '$\\binom{5}{2} = 10$ per prime', tone: 'blue', tag: 'i16m24-sb' }],
      },
      {
        label: '3. Multiply independent counts for option (B)',
        math: ['10 \\times 10 = 100 \\text{ ordered triplets} \\quad \\Longrightarrow \\quad \\text{Option (B)}'],
        note: 'Because the choices of exponents for $2$ and for $5$ are independent, multiplying $10 \\times 10$ gives $100$ ordered triplets $(a, b, c)$, confirming option (B).',
        tag: 'i16m24-ans',
        chips: [{ text: 'Option (B) · $100$', tone: 'green', tag: 'i16m24-ans' }],
      },
    ],
    takeaway:
      'For any $N = \\prod p_i^{e_i}$, the number of ordered $k$-tuples of positive integers with product $N$ is $\\prod_i \\binom{e_i + k - 1}{k - 1}$, obtained by applying stars-and-bars independently at each prime.',
    pitfall:
      'Remember that $x_i = 0$ is allowed because $1 = 2^0 5^0$ is a valid positive factor, and do not divide by $3!$ since the prompt asks for ordered triplets $(a, b, c)$.',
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
    hint:
      'Every entry in the $30$-term block is at least $7$, so any prime inside it must avoid multiples of $2, 3,$ and $5$. Count how many residues modulo $30$ are coprime to $30$, then check the earliest block $n = 1$.',
    keyIdea:
      'Two details stand out right away: the block has length $30 = 2 \\cdot 3 \\cdot 5$, and its smallest possible entry is $n + 6 \\ge 7 > 5$.\n\nNo prime in the block can be divisible by $2, 3,$ or $5$, so sieving out their multiples caps the count at $\\varphi(30) = 8$, after which we test $n = 1$ to see if $8$ is achieved.',
    steps: [
      {
        label: '1. Force coprimality to 30 = 2 · 3 · 5',
        math: [
          'S_n := \\{n + 6, n + 7, \\dots, n + 35\\}, \\qquad |S_n| = 30',
          'n \\ge 1 \\implies \\forall x \\in S_n,\\; x \\ge 7 > 5 \\implies \\bigl(x \\text{ prime} \\implies \\gcd(x, 30) = 1\\bigr)',
        ],
        note: 'Every element $x \\in S_n = \\{n + 6, \\dots, n + 35\\}$ satisfies $x \\ge 7 > 5$. Therefore any $x \\in S_n$ divisible by $2, 3,$ or $5$ has a proper divisor and is composite, so every prime in $S_n$ satisfies $\\gcd(x, 30) = 1$.',
        tag: 'wheel',
        chips: [{ text: '$\\gcd(x, 30) = 1$', tone: 'blue', tag: 'wheel' }],
      },
      {
        label: '2. Sieve out multiples of 2 and 3',
        math: [
          '30 \\xrightarrow{\\text{remove } 2 \\mid x} 15 \\text{ odd integers} \\xrightarrow{\\text{remove } 3 \\mid x} 15 - 5 = 10 \\text{ integers } (6k \\pm 1)',
        ],
        note: 'Any block of $30$ consecutive integers contains $15$ even numbers and $10$ multiples of $3$ (five even and five odd). Removing multiples of $2$ and $3$ leaves $30 - 15 - 5 = 10$ integers, all of the form $6k \\pm 1$.',
        isKeyManipulation: true,
        tag: 'div3',
        chips: [
          { text: '$-15$ even, $-5$ odd div by $3$', tone: 'red', tag: 'div2' },
          { text: '$10$ remain ($6k \\pm 1$)', tone: 'gold', tag: 'div3' },
        ],
      },
      {
        label: '3. Sieve multiples of 5 to leave φ(30) = 8 candidates',
        math: [
          '\\text{Five terms } 6k + 1 \\;\\text{ and five terms } 6k - 1 \\text{ (each over } 5 \\text{ consecutive } k\\text{)} \\implies 2 \\text{ divisible by } 5',
          '\\#\\{x \\in S_n : \\gcd(x, 30) = 1\\} = 10 - 2 = \\varphi(30) = 8 \\quad (\\text{residues } \\{1, 7, 11, 13, 17, 19, 23, 29\\} \\bmod 30)',
        ],
        note: 'The $10$ survivors split into five integers of the form $6k + 1$ and five of the form $6k - 1$, each over five consecutive integers $k$ (the two index ranges can differ by $1$, as in $S_6 = \\{12, \\dots, 41\\}$).\n\nBecause $\\gcd(6, 5) = 1$, each $5$-term arithmetic progression hits every residue modulo $5$ once. Removing those $2$ multiples of $5$ leaves exactly $\\varphi(30) = 8$ integers coprime to $30$.',
        isKeyManipulation: true,
        tag: 'surv',
        chips: [
          { text: '$-2$ multiples of $5$', tone: 'violet', tag: 'div5' },
          { text: '$\\le \\varphi(30) = 8$ candidates', tone: 'blue', tag: 'surv' },
        ],
      },
      {
        label: '4. Verify attainability at n = 1',
        math: ['S_1 = \\{7, 8, \\dots, 36\\}:\\quad 7, 11, 13, 17, 19, 23, 29, 31 \\quad (\\text{all } 8 \\text{ are prime})'],
        note: 'At $n = 1$, the eight integers in $S_1 = \\{7, \\dots, 36\\}$ coprime to $30$ are $7, 11, 13, 17, 19, 23, 29,$ and $31$, all of which are prime. Thus the upper bound $8$ is achieved, giving option (B).',
        tag: 'prime',
        chips: [{ text: 'Option (B) · $8$', tone: 'green', tag: 'prime' }],
      },
    ],
    takeaway:
      'In any interval of $30$ consecutive integers all greater than $5$, at most $\\varphi(30) = 8$ entries are coprime to $30$; whenever maximizing primes in a sliding window, combine a small-primorial sieve upper bound with a concrete check at the smallest allowed start.',
    pitfall:
      'Showing the sieve cap $\\le 8$ is only half of the proof: you must exhibit a window (here $n = 1$) where all $8$ coprime residues are prime, since larger windows such as $S_{15} = \\{21, \\dots, 50\\}$ lose a candidate to $49 = 7^2$.',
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
    hint:
      'Rewrite the factorial quotient as a product of $100$ consecutive positive integers. Which primes are guaranteed to divide at least one term in that block, and what is the smallest composite number avoiding all of them?',
    keyIdea:
      'Rewrite the factorial ratio as the product of $100$ consecutive integers $M = 9901 \\cdot 9902 \\cdots 10000$. Because any $100$ consecutive integers contain a multiple of every prime $p \\le 100$, no prime up to $100$ can divide $n$, so a composite $n$ coprime to $M$ must be at least $101^2 = 10201$.',
    steps: [
      {
        label: '1. Eliminate all prime divisors p ≤ 100',
        math: ['M := \\frac{10000!}{9900!} = 9901 \\cdot 9902 \\cdots 10000', '\\forall p \\le 100:\\; [9901, 10000] \\text{ contains a multiple of } p \\implies p \\mid M'],
        note: 'Writing $M = 10000!/9900! = 9901 \\cdot 9902 \\cdots 10000$ displays $M$ as a product of $100$ consecutive integers. Any block of $100$ consecutive integers hits every residue modulo $p$ for each prime $p \\le 100$, so every prime $p \\le 100$ divides $M$.',
        isKeyManipulation: true,
        tag: 'i24q16-block',
        chips: [{ text: '$\\forall p \\le 100,\\; p \\mid M$', tone: 'gold', tag: 'i24q16-block' }],
      },
      {
        label: '2. Lower-bound any composite n coprime to M',
        math: ['\\gcd(n, M) = 1 \\implies \\forall p \\mid n,\\; p \\ge 101', 'n \\text{ composite} \\implies n \\ge 101^2 = 10201 > 10000'],
        note: 'Since $\\gcd(n, M) = 1$, every prime factor of $n$ must be at least $101$. By Theorem 2.7, a composite integer $n$ is a product of at least two (not necessarily distinct) primes, giving $n \\ge 101^2 = 10201 > 10000$; such $n$ exists by Theorem 2.9 using $q^2$ for any prime $q > 10000$.',
        tag: 'i24q16-bd',
        chips: [{ text: '$n \\ge 101^2 = 10201 > 10000$', tone: 'blue', tag: 'i24q16-bd' }],
      },
      {
        label: '3. Confirm option (D) and note the exact value',
        math: ['\\text{Option (D): } n > 10000 \\qquad (\\text{exact smallest } n = 137^2 = 18769)'],
        note: 'Thus $n > 10000$, which is option (D). As a check, the primes $101, 103, 107, 109, 113, 127,$ and $131$ all divide $M$ (for instance, $101 \\mid 9999$), whereas $137 \\cdot 72 = 9864 < 9901$ and $137 \\cdot 73 = 10001$, making the exact smallest value $n = 137^2 = 18769$.',
        tag: 'i24q16-ans',
        chips: [{ text: 'Option (D) · $n > 10000$', tone: 'green', tag: 'i24q16-ans' }],
      },
    ],
    takeaway:
      'Any product of $k$ consecutive positive integers is divisible by every prime $p \\le k$. Consequently, a composite integer coprime to $(N+k)!/N!$ is at least $q^2$, where $q$ is the least prime greater than $k$, giving a sharp lower bound without computing $n$ explicitly.',
    pitfall:
      'Do not miss the word "composite": the smallest integer greater than $1$ coprime to $M$ is the prime $137$, which falls in option (B), whereas the smallest composite integer coprime to $M$ is $137^2 = 18769 > 10000$.',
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
    hint:
      'Factor out the largest power of $2$ from $n = 2^r k$ ($k$ odd) and test Theorem 2.15(2) on $(a^{2^r})^k + (b^{2^r})^k$. Once odd factors $k > 1$ are ruled out, check a small example with $n = 4$ to see if $n = 2$ is forced.',
    keyIdea:
      'Sums of like powers $X^k + Y^k$ factor algebraically whenever the exponent $k$ is odd (Thm 2.15(2)). Writing $n = 2^r k$ with $k$ odd lets us regroup $a^n + b^n = (a^{2^r})^k + (b^{2^r})^k$, so any odd divisor $k \\ge 3$ forces $a^n + b^n$ to be composite; we then test $n = 4$ to check whether $n = 2$ is forced.',
    steps: [
      {
        label: '1. Split off the odd part of n = 2^r k',
        math: [
          'n = 2^r k \\; (r = v_2(n) \\ge 0,\\; k \\ge 1 \\text{ odd}), \\qquad X := a^{2^r} \\ge 2,\\; Y := b^{2^r} \\ge 2',
          'k \\ge 3 \\implies a^n + b^n = X^k + Y^k = (X + Y)\\bigl(X^{k-1} - X^{k-2}Y + \\cdots + Y^{k-1}\\bigr)',
        ],
        note: 'Write $n = 2^r k$ with $r = v_2(n) \\ge 0$ and $k \\ge 1$ odd, and set $X = a^{2^r} \\ge 2$ and $Y = b^{2^r} \\ge 2$. Whenever $k \\ge 3$ is odd, Theorem 2.15(2) gives the algebraic factorization $a^n + b^n = X^k + Y^k = (X + Y)(X^{k-1} - X^{k-2}Y + \\cdots + Y^{k-1})$.',
        isKeyManipulation: true,
        tag: 'i16u30-odd',
        chips: [{ text: '$X^k + Y^k = (X+Y)(\\cdots)$', tone: 'gold', tag: 'i16u30-odd' }],
      },
      {
        label: '2. Verify both factors exceed 1 to force k = 1',
        math: ['X + Y \\ge 4 > 1, \\qquad X^k > X \\text{ and } Y^k > Y \\implies \\frac{X^k + Y^k}{X + Y} > 1'],
        note: 'Because $X, Y \\ge 2$ and $k \\ge 3$, we have $X + Y \\ge 4 > 1$ and $X^k + Y^k > X + Y$, so the second factor $(X^k + Y^k)/(X + Y)$ is also strictly greater than $1$. Thus $a^n + b^n$ is composite for $k \\ge 3$; primality forces $k = 1$, and $n > 1$ forces $r \\ge 1$, so $n = 2^r$.',
        tag: 'i16u30-pow2',
        chips: [{ text: '$k = 1 \\implies n = 2^r$', tone: 'blue', tag: 'i16u30-pow2' }],
      },
      {
        label: '3. Show that n = 2 is not forced for option (B)',
        math: ['n = 4,\\; (a, b) = (2, 3):\\quad 2^4 + 3^4 = 16 + 81 = 97 \\text{ (prime, since } \\lfloor\\sqrt{97}\\rfloor = 9 \\text{ and } 2,3,5,7 \\nmid 97\\text{)}'],
        note: 'Taking $n = 4$ and $(a, b) = (2, 3)$ yields $2^4 + 3^4 = 16 + 81 = 97$, which is prime since $\\lfloor\\sqrt{97}\\rfloor = 9$ and none of $2, 3, 5, 7$ divides $97$ (Thm 2.4). Hence $n$ need not equal $2$, but must be a power of $2$, confirming option (B).',
        tag: 'i16u30-ans',
        chips: [{ text: 'Option (B) · $2^4 + 3^4 = 97$', tone: 'green', tag: 'i16u30-ans' }],
      },
    ],
    takeaway:
      'Two standard primality filters follow from Theorem 2.15(2). If $a^n + b^n$ is prime with $a, b > 1$, then $n$ must be a power of $2$. If $a^n - 1$ is prime with $a, n \\ge 2$, then $a = 2$ and $n$ must be prime.',
    pitfall:
      'Ruling out odd $n$ alone tempts option (C), but any even exponent with an odd divisor $k \\ge 3$ (such as $n = 6$) still factors via $a^6 + b^6 = (a^2)^3 + (b^2)^3 = (a^2 + b^2)(a^4 - a^2 b^2 + b^4)$.',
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
    hint:
      'For (a), observe that $a$ and $b$ are the two roots of a monic quadratic with rational coefficients. For (b), start with simple guesses $b_1 = -a$ and $b_2 = 1/a$, and ask how shifting the rational target by $1$ rescues any edge case.',
    keyIdea:
      'For the first part, knowing $a + b$ and $ab$ are rational makes $a$ a root of the rational quadratic $(x - a)(x - b) = 0$, matching Thm 2.16(3).\n\nFor the second part, try $b_1 = -a$ and $b_2 = 1/a$, which fail only if $a^2 \\in \\mathbb{Q}$ or $a + 1/a \\in \\mathbb{Q}$. Shifting the target by $1$ gives backups $1 - a$ and $2/a$, whose outputs differ by $a$ or $1/a \\notin \\mathbb{Q}$.',
    steps: [
      {
        label: '1. Part (a): form the quadratic and complete the square',
        math: [
          'u = a + b \\in \\mathbb{Q},\\; v = ab \\in \\mathbb{Q} \\implies a^2 - ua + v = 0',
          'a = r \\pm \\sqrt{s}, \\qquad r := \\frac{u}{2} \\in \\mathbb{Q}, \\qquad s := \\frac{u^2 - 4v}{4} \\in \\mathbb{Q}',
        ],
        note: 'Put $u = a + b \\in \\mathbb{Q}$ and $v = ab \\in \\mathbb{Q}$, so $a$ satisfies $a^2 - ua + v = 0$. Completing the square yields $a = r \\pm \\sqrt{s}$ with $r = u/2 \\in \\mathbb{Q}$ and $s = (u^2 - 4v)/4 \\in \\mathbb{Q}$.\n\nBecause $a \\in \\mathbb{R} \\setminus \\mathbb{Q}$ and $r \\in \\mathbb{Q}$, the term $\\pm\\sqrt{s} = a - r$ is real and irrational, forcing $s > 0$ and $\\sqrt{s} \\notin \\mathbb{Q}$.',
        tag: 'i16u33-a',
        chips: [{ text: '$a = r \\pm \\sqrt{s}$', tone: 'blue', tag: 'i16u33-a' }],
      },
      {
        label: '2. Part (b)(i): choose b₁ from {-a, 1 - a}',
        math: [
          '\\text{If } -a^2 \\notin \\mathbb{Q}:\\; b_1 = -a \\implies a + b_1 = 0 \\in \\mathbb{Q},\\; ab_1 = -a^2 \\notin \\mathbb{Q}',
          '\\text{If } a^2 \\in \\mathbb{Q}:\\; b_1 = 1 - a \\implies a + b_1 = 1 \\in \\mathbb{Q},\\; ab_1 = a - a^2 \\notin \\mathbb{Q}',
        ],
        note: 'If $-a^2 \\notin \\mathbb{Q}$, take $b_1 = -a$, giving $a + b_1 = 0 \\in \\mathbb{Q}$ and $ab_1 = -a^2 \\notin \\mathbb{Q}$. Otherwise $a^2 \\in \\mathbb{Q}$, and we take $b_1 = 1 - a$: then $a + b_1 = 1 \\in \\mathbb{Q}$, while $ab_1 = a - a^2$ cannot be rational, or adding $a^2 \\in \\mathbb{Q}$ would force $a \\in \\mathbb{Q}$.',
        isKeyManipulation: true,
        tag: 'i16u33-bi',
        chips: [{ text: '$b_1 \\in \\{-a,\\, 1-a\\}$', tone: 'gold', tag: 'i16u33-bi' }],
      },
      {
        label: '3. Part (b)(ii): choose b₂ from {1/a, 2/a}',
        math: [
          'a \\notin \\mathbb{Q} \\implies a \\neq 0,\\; 1/a \\notin \\mathbb{Q}',
          '\\text{If } a + \\tfrac{1}{a} \\notin \\mathbb{Q}:\\; b_2 = \\frac{1}{a}; \\qquad \\text{if } a + \\tfrac{1}{a} \\in \\mathbb{Q}:\\; b_2 = \\frac{2}{a} \\implies a + b_2 = \\bigl(a + \\tfrac{1}{a}\\bigr) + \\tfrac{1}{a} \\notin \\mathbb{Q}',
        ],
        note: 'Since $a \\notin \\mathbb{Q}$, we have $a \\neq 0$ and $1/a \\notin \\mathbb{Q}$. If $a + 1/a \\notin \\mathbb{Q}$, set $b_2 = 1/a$ (so $ab_2 = 1 \\in \\mathbb{Q}$); if instead $a + 1/a \\in \\mathbb{Q}$, set $b_2 = 2/a$, giving $ab_2 = 2 \\in \\mathbb{Q}$ and $a + b_2 = (a + 1/a) + 1/a \\notin \\mathbb{Q}$.',
        isKeyManipulation: true,
        tag: 'i16u33-bii',
        chips: [{ text: '$b_2 \\in \\{1/a,\\, 2/a\\}$', tone: 'green', tag: 'i16u33-bii' }],
      },
    ],
    takeaway:
      'When an obvious existence witness ($b_1 = -a$ or $b_2 = 1/a$) can fail for special irrationals such as $\\sqrt{2}$, shift the rational target by $1$ ($b_1 = 1 - a$ or $b_2 = 2/a$): because the two resulting values differ by $a$ or $1/a \\notin \\mathbb{Q}$, they cannot both be rational.',
    pitfall:
      'Writing $b_1 = -a$ or $b_2 = 1/a$ without a case split fails immediately on $a = \\sqrt{2}$ (where $a(-a) = -2 \\in \\mathbb{Q}$) and on $a = 2 + \\sqrt{3}$ (where $a + 1/a = (2 + \\sqrt{3}) + (2 - \\sqrt{3}) = 4 \\in \\mathbb{Q}$).',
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
    hint:
      'Set the fraction equal to a rational number $q$ and multiply out the denominator to group all terms with $x$ on one side. Ask what must happen to the rational coefficient of $x$ so that $x$ does not become rational.',
    keyIdea:
      'Whenever a rational expression in a single irrational $x$ is given to be rational, name its value $q \\in \\mathbb{Q}$ and isolate $x$ linearly. Clearing the denominator gives $(a - qc)x = qd - b$ with rational coefficients, which forces both sides to vanish so that $x$ cannot be expressed as a quotient of rationals.',
    steps: [
      {
        label: '1. Clear the denominator and collect the x-terms',
        math: ['q := \\frac{ax + b}{cx + d} \\in \\mathbb{Q} \\; (cx + d \\neq 0) \\implies (a - qc)x = qd - b'],
        note: 'Set $q = (ax + b)/(cx + d) \\in \\mathbb{Q}$ (with $cx + d \\neq 0$) and multiply through to get $(a - qc)x = qd - b$. Because $a, b, c, d,$ and $q$ are all rational, both the coefficient $a - qc$ and the right-hand side $qd - b$ are rational.',
        isKeyManipulation: true,
        tag: 'i26q1-iso',
        chips: [{ text: '$(a - qc)x = qd - b$', tone: 'gold', tag: 'i26q1-iso' }],
      },
      {
        label: '2. Force both rational coefficients to zero',
        math: ['a - qc \\neq 0 \\implies x = \\frac{qd - b}{a - qc} \\in \\mathbb{Q} \\;(\\text{impossible})', 'a = qc,\\; b = qd \\implies ad = (qc)d = c(qd) = bc'],
        note: 'If $a - qc \\neq 0$, dividing yields $x = (qd - b)/(a - qc) \\in \\mathbb{Q}$, contradicting $x \\notin \\mathbb{Q}$. Therefore $a - qc = 0$ and consequently $qd - b = 0$, which gives $a = qc$, $b = qd$, and hence $ad = (qc)d = c(qd) = bc$.',
        tag: 'i26q1-det',
        chips: [{ text: '$ad - bc = 0$', tone: 'blue', tag: 'i26q1-det' }],
      },
      {
        label: '3. Rule out (B)–(D) with a concrete example',
        math: ['(a, b, c, d) = (2, 4, 1, 2) \\implies \\frac{2x + 4}{x + 2} = 2 \\in \\mathbb{Q}, \\quad ac = 2 \\neq 8 = bd,\\; ab = 8 \\neq 2 = cd,\\; a = 2 \\neq 0'],
        note: 'Taking $(a, b, c, d) = (2, 4, 1, 2)$ makes $(2x + 4)/(x + 2) = 2 \\in \\mathbb{Q}$ for every irrational $x$, while $ac = 2 \\neq 8 = bd$, $ab = 8 \\neq 2 = cd$, and $a = 2 \\neq 0$. This rules out the other three choices and confirms option (A).',
        tag: 'i26q1-ans',
        chips: [{ text: 'Option (A) · $ad = bc$', tone: 'green', tag: 'i26q1-ans' }],
      },
    ],
    takeaway:
      'If $Ax = B$ with $A, B \\in \\mathbb{Q}$ and $x \\notin \\mathbb{Q}$, then $A = B = 0$. For a Möbius fraction $(ax + b)/(cx + d)$ with rational coefficients, taking a rational value at even one irrational $x$ forces $ad - bc = 0$, meaning the fraction is constant.',
    pitfall:
      'Never set $a = c = 0$ by default (the case $ad = bc$ also holds when the fraction reduces to a nonzero constant like $(2x + 4)/(x + 2) = 2$), and avoid dividing by $c$ or $d$ without checking whether $c = 0$ or $d = 0$; substituting $a = qc$ and $b = qd$ directly avoids all division-by-zero branches.',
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
    hint:
      'Label the triangle’s sides $a, ar, ar^2$ with $r > 1$ and apply Pythagoras to solve for $r^2$. Once you test whether $r$ and $r^2$ are rational, check how many of $a, ar, ar^2$ can be integers simultaneously.',
    keyIdea:
      'Scaling a triangle preserves right angles and geometric progressions, so writing the sides as $a, ar, ar^2$ ($r > 1$) lets $a$ cancel out of Pythagoras and fixes the ratio $r$ uniquely. Once $r^2 = (1 + \\sqrt{5})/2$ and $r$ are shown irrational, no two sides can have a rational ratio, capping $n(T)$ at $1$.',
    steps: [
      {
        label: '1. Apply Pythagoras to the GP sides a, ar, ar²',
        math: ['a^2 + (ar)^2 = (ar^2)^2 \\implies r^4 - r^2 - 1 = 0', 'r^2 = \\frac{1 + \\sqrt{5}}{2} =: \\varphi \\quad (r > 1)'],
        note: 'Reversing the progression if $0 < r < 1$ lets us assume $r \\ge 1$. Since $r = 1$ gives an equilateral triangle rather than a right triangle, we have $r > 1$ with hypotenuse $ar^2$.\n\nCanceling $a^2$ from $a^2 + (ar)^2 = (ar^2)^2$ gives $r^4 - r^2 - 1 = 0$. Since $r^2 > 1 > 0$, we reject $(1 - \\sqrt{5})/2 < 0$ and obtain $r^2 = (1 + \\sqrt{5})/2 = \\varphi$.',
        tag: 'i24q5-pyth',
        chips: [{ text: '$r^2 = \\varphi = (1+\\sqrt{5})/2$', tone: 'blue', tag: 'i24q5-pyth' }],
      },
      {
        label: '2. Prove that both r² and r are irrational',
        math: ['\\sqrt{5} \\notin \\mathbb{Q} \\xrightarrow{\\text{Thm 2.16(1)}} r^2 = \\frac{1 + \\sqrt{5}}{2} \\notin \\mathbb{Q} \\implies r \\notin \\mathbb{Q}'],
        note: 'Since $5$ is not a perfect square, Theorem 2.16(1) gives $\\sqrt{5} \\notin \\mathbb{Q}$, so $r^2 = (1 + \\sqrt{5})/2$ is irrational and hence $r$ is also irrational (else $r^2$ would be rational). Because the ratio of any two distinct sides is $r$, $r^2$, or a reciprocal, no two sides can both be integers, giving $n(T) \\le 1$.',
        isKeyManipulation: true,
        tag: 'i24q5-irr',
        chips: [{ text: '$r, r^2 \\notin \\mathbb{Q} \\implies n(T) \\le 1$', tone: 'gold', tag: 'i24q5-irr' }],
      },
      {
        label: '3. Exhibit attainment with the Kepler triangle',
        math: ['a = 1 \\implies T = (1, \\sqrt{\\varphi}, \\varphi):\\quad 1^2 + (\\sqrt{\\varphi})^2 = 1 + \\varphi = \\varphi^2 \\implies \\max n(T) = 1'],
        note: 'Setting $a = 1$ produces the right triangle with side lengths $(1, \\sqrt{\\varphi}, \\varphi)$, which satisfies $1^2 + (\\sqrt{\\varphi})^2 = 1 + \\varphi = \\varphi^2$ and has exactly $1$ integer side. Thus $\\max n(T) = 1$, giving option (B).',
        tag: 'i24q5-ans',
        chips: [{ text: 'Option (B) · $1$', tone: 'green', tag: 'i24q5-ans' }],
      },
    ],
    takeaway:
      'Every right triangle with sides in geometric progression is similar to the Kepler triangle $(1, \\sqrt{\\varphi}, \\varphi)$. Because both ratios $\\sqrt{\\varphi}$ and $\\varphi$ are irrational, at most one side of such a triangle can be rational, and in particular at most one can be an integer.',
    pitfall:
      'Do not jump from "$r$ and $r^2$ are irrational" to $n(T) = 0$: scaling the triangle by $a = 1$ makes one side an integer, and the ratio argument only forbids two or more sides from being integers simultaneously.',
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
    hint:
      'Peeling the $1$-cube outer surface off an $a \\times b \\times c$ box leaves an interior box of volume $(a - 2)(b - 2)(c - 2) = 30$. List all unordered triples $(x, y, z)$ with $xyz = 30$ and compare $(x + 2)(y + 2)(z + 2)$.',
    keyIdea:
      'Removing the $1$-cube-thick outer shell from an $a \\times b \\times c$ block leaves an interior $(a - 2) \\times (b - 2) \\times (c - 2)$ box of invisible cubes.\n\nThat reduces the problem to minimizing $(x + 2)(y + 2)(z + 2)$ over positive integer factorizations $xyz = 30$, leaving only five unordered triples to compare.',
    steps: [
      {
        label: '1. Model the interior invisible core',
        math: ['n = abc \\; (3 \\le a \\le b \\le c), \\qquad (a - 2)(b - 2)(c - 2) = 30'],
        note: 'Let the rectangular block have integer dimensions $a \\le b \\le c$. A unit cube is completely invisible if and only if none of its six faces lies on the boundary of the block, which forces $a, b, c \\ge 3$ and leaves an $(a - 2) \\times (b - 2) \\times (c - 2)$ interior core of volume $30$.',
        tag: 'i18q30-core',
        chips: [{ text: '$(a-2)(b-2)(c-2) = 30$', tone: 'blue', tag: 'i18q30-core' }],
      },
      {
        label: '2. List all five unordered factorizations of 30',
        math: [
          '(x,y,z) = (1,1,30) \\mapsto 3\\cdot 3\\cdot 32 = 288; \\quad (1,2,15) \\mapsto 3\\cdot 4\\cdot 17 = 204',
          '(1,3,10) \\mapsto 3\\cdot 5\\cdot 12 = 180; \\quad (1,5,6) \\mapsto 3\\cdot 7\\cdot 8 = 168',
          '(2,3,5) \\mapsto 4\\cdot 5\\cdot 7 = 140',
        ],
        note: 'Set $x = a - 2 \\le y = b - 2 \\le z = c - 2$ so that $xyz = 30 = 2 \\cdot 3 \\cdot 5$. If $x \\ge 2$, the only triple is $(2, 3, 5)$; if $x = 1$, then $y \\le \\lfloor\\sqrt{30}\\rfloor = 5$ gives $y \\in \\{1, 2, 3, 5\\}$, producing the five factorizations $(1, 1, 30)$, $(1, 2, 15)$, $(1, 3, 10)$, $(1, 5, 6)$, and $(2, 3, 5)$.',
        isKeyManipulation: true,
        tag: 'i18q30-enum',
        chips: [{ text: '$(2,3,5) \\mapsto 4\\cdot 5\\cdot 7 = 140$', tone: 'gold', tag: 'i18q30-enum' }],
      },
      {
        label: '3. Choose the minimum total volume for option (C)',
        math: ['\\min n = (2 + 2)(3 + 2)(5 + 2) = 4 \\cdot 5 \\cdot 7 = 140 \\quad \\Longrightarrow \\quad \\text{Option (C)}'],
        note: 'Evaluating $n = (x + 2)(y + 2)(z + 2)$ on the five triples yields $288, 204, 180, 168,$ and $140$. The minimum occurs at the most balanced factorization $(2, 3, 5)$, where $n = 4 \\cdot 5 \\cdot 7 = 140$, giving option (C).',
        tag: 'i18q30-ans',
        chips: [{ text: 'Option (C) · $140$', tone: 'green', tag: 'i18q30-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: AM–GM expansion view',
        summary: 'Expands (x + 2)(y + 2)(z + 2) to explain why balanced factors (2, 3, 5) minimize total volume.',
        steps: [
          {
            label: '1. Expand total volume in symmetric sums',
            math: [
              '(x + 2)(y + 2)(z + 2) = xyz + 2(xy + yz + zx) + 4(x + y + z) + 8 = 38 + 2(xy + yz + zx) + 4(x + y + z)',
              '\\text{Continuous AM–GM lower bound: } n \\ge 38 + 6 \\cdot 30^{2/3} + 12 \\cdot 30^{1/3} \\approx 133.2',
            ],
            note: 'Expanding $(x + 2)(y + 2)(z + 2)$ with $xyz = 30$ gives $38 + 2(xy + yz + zx) + 4(x + y + z)$. Over positive reals, AM–GM bounds this below by about $133.2$ with equality at $x = y = z = 30^{1/3}$, pointing directly toward the most balanced integer triple $(2, 3, 5)$.',
            isKeyManipulation: true,
            tag: 'i18q30-alt1',
          },
          {
            label: '2. Verify optimality of the balanced triple (2, 3, 5)',
            math: ['(x, y, z) = (2, 3, 5) \\implies n = 4 \\cdot 5 \\cdot 7 = 140'],
            note: 'Comparing the five discrete factorizations of $30 = 2 \\cdot 3 \\cdot 5$ shows that $(2, 3, 5)$ simultaneously minimizes $x + y + z = 10$ and $xy + yz + zx = 31$, proving that $n = 4 \\cdot 5 \\cdot 7 = 140$ is strictly smaller than every other candidate.',
            tag: 'i18q30-alt2',
          },
        ],
      },
    ],
    takeaway:
      'Peeling a $1$-unit outer layer off an $a \\times b \\times c$ cuboid leaves an $(a - 2) \\times (b - 2) \\times (c - 2)$ core. For a fixed product $xyz$, minimizing $(x + 2)(y + 2)(z + 2)$ means minimizing $x + y + z$ and $xy + yz + zx$, which favors the most balanced factorization.',
    pitfall:
      'Subtracting $1$ instead of $2$ from each dimension forgets that every axis has two opposite exterior faces, yielding $(2 + 1)(3 + 1)(5 + 1) = 72$ (or $84$ from $(1, 3, 10)$) instead of $4 \\cdot 5 \\cdot 7 = 140$.',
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
    hint:
      'Test $p = 2$ and $p = 3$ directly first. For every prime $p \\ge 5$, check $p^2 + 11$ modulo $3$ and modulo $4$ to discover a fixed proper divisor that already has $6$ divisors of its own.',
    keyIdea:
      'Whenever a problem places a small cap on $\\tau(p^2 + c)$ for a prime $p$, check how $p^2$ behaves modulo small numbers first.\n\nFor every prime $p \\ge 5$, we have $12 \\mid (p^2 - 1)$ and hence $12 \\mid (p^2 + 11)$. Because $12$ already supplies $6$ divisors, any larger multiple $p^2 + 11 > 12$ has at least $7$ divisors.',
    steps: [
      {
        label: '1. Test the small primes p = 2 and p = 3',
        math: [
          'p = 2:\\; p^2 + 11 = 15 = 3 \\cdot 5 \\implies \\tau(15) = 2 \\cdot 2 = 4 \\neq 6',
          'p = 3:\\; p^2 + 11 = 20 = 2^2 \\cdot 5 \\implies \\tau(20) = 3 \\cdot 2 = 6 \\;\\checkmark',
        ],
        note: 'Check the two primes excluded from the mod-$6$ congruence first: $p = 2$ gives $p^2 + 11 = 15 = 3 \\cdot 5$ with $\\tau(15) = 4 \\neq 6$, whereas $p = 3$ gives $p^2 + 11 = 20 = 2^2 \\cdot 5$ with $\\tau(20) = 3 \\cdot 2 = 6$, so $p = 3$ is a solution.',
        tag: 't19-small',
        chips: [{ text: '$p = 3:\\; \\tau(20) = 6$', tone: 'blue', tag: 't19-small' }],
      },
      {
        label: '2. Show 12 | (p² + 11) for every prime p ≥ 5',
        math: [
          'p \\ge 5 \\implies 4 \\mid (p-1)(p+1) \\;\\text{ and }\\; 3 \\mid (p^2 - 1) \\xrightarrow{\\gcd(4,3)=1} 12 \\mid (p^2 - 1)',
          '12 \\mid \\bigl((p^2 - 1) + 12\\bigr) = p^2 + 11',
        ],
        note: 'For any prime $p \\ge 5$, $p$ is odd so both $p - 1$ and $p + 1$ are even, giving $4 \\mid (p^2 - 1)$; also $3 \\nmid p$ implies $3 \\mid (p - 1)(p + 1) = p^2 - 1$. Since $\\gcd(4, 3) = 1$, Theorem 1.8(c) yields $12 \\mid (p^2 - 1)$ and hence $12 \\mid ((p^2 - 1) + 12) = p^2 + 11$.',
        isKeyManipulation: true,
        tag: 't19-12',
        chips: [{ text: '$12 \\mid (p^2 + 11)$', tone: 'gold', tag: 't19-12' }],
      },
      {
        label: '3. Count at least seven divisors without casework',
        math: ['\\tau(12) = 6 \\text{ divisors } \\le 12, \\qquad p^2 + 11 \\ge 36 > 12 \\implies \\tau(p^2 + 11) \\ge 6 + 1 = 7 > 6'],
        note: 'By transitivity of divisibility, all $\\tau(12) = 6$ positive divisors of $12$ ($1, 2, 3, 4, 6, 12$) divide $p^2 + 11$. Because $p \\ge 5$ gives $p^2 + 11 \\ge 36 > 12$, the number $p^2 + 11$ itself provides a seventh distinct divisor, so $\\tau(p^2 + 11) \\ge 7 > 6$ and $p = 3$ is the unique solution.',
        tag: 't19-ans',
        chips: [{ text: 'Unique $p = 3$', tone: 'green', tag: 't19-ans' }],
      },
    ],
    takeaway:
      'To show $\\tau(N) > 6$, you do not need to factor $N$ completely: exhibiting a proper divisor $d < N$ with $\\tau(d) \\ge 6$ (here $d = 12$) already supplies at least $\\tau(d) + 1 = 7$ distinct divisors.',
    pitfall:
      'Testing $p = 2, 3, 5, 7$ only finds $p = 3$ empirically; the proof needs the uniform divisibility $12 \\mid (p^2 + 11)$ for all primes $p \\ge 5$ (and note that $24$ does not divide $p^2 + 11$, because $11 \\equiv -1 \\pmod{12}$ but $11 \\not\\equiv -1 \\pmod{24}$).',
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
    hint:
      'Since $10$ divides the product of the primes, Lemma 2.6 forces $2$ and $5$ to belong to the collection. Cancel $10$, order the remaining $k$ primes $q_1 \\le \\dots \\le q_k$, and compare product growth against sum growth for $k \\ge 4$.',
    keyIdea:
      'Since $10$ divides the product of primes $p_1 \\cdots p_n$, Euclid’s Lemma (Lem 2.6) forces both $2$ and $5$ to appear in the collection. Canceling $10$ leaves a smaller product-equals-sum equation $q_1 \\cdots q_k = 7 + q_1 + \\cdots + q_k$, where products grow exponentially faster than sums once $k \\ge 4$.',
    steps: [
      {
        label: '1. Force 2 and 5 into the collection and cancel 10',
        math: [
          'p_1 p_2 \\cdots p_n = 10(p_1 + p_2 + \\cdots + p_n) \\xrightarrow{\\text{Lem 2.6}} 2, 5 \\in \\{p_1, \\dots, p_n\\}',
          'q_1 q_2 \\cdots q_k = 7 + q_1 + q_2 + \\cdots + q_k \\qquad (k = n - 2 \\ge 1,\\; q_1 \\le \\cdots \\le q_k)',
        ],
        note: 'Since $2$ and $5$ divide $10(p_1 + \\cdots + p_n) = p_1 \\cdots p_n$, Lemma 2.6 forces at least one $2$ and one $5$ into the collection.\n\nBecause $n = 2$ gives $2 \\cdot 5 = 10 \\neq 10(2 + 5) = 70$, we must have $n \\ge 3$. Canceling $10$ leaves $k = n - 2 \\ge 1$ sorted primes $q_1 \\le \\cdots \\le q_k$ satisfying $q_1 \\cdots q_k = 7 + q_1 + \\cdots + q_k$.',
        tag: 't31-strip',
        chips: [{ text: '$q_1\\cdots q_k = 7 + \\sum q_i$', tone: 'blue', tag: 't31-strip' }],
      },
      {
        label: '2. Solve k = 1, 2, 3 via SFFT and small bounds',
        math: [
          'k = 1:\\; q_1 = 7 + q_1 \\;(\\text{none}); \\qquad k = 2:\\; (q_1 - 1)(q_2 - 1) = 8 \\implies (q_1, q_2) = (3, 5)',
          'k = 3:\\; q_3(q_1 q_2 - 3) \\le 7 \\xrightarrow{q_3 \\ge q_2 \\ge 2} q_1 q_2 \\le 6 \\implies (q_1, q_2) \\in \\{(2,2), (2,3)\\} \\implies 3q_3 = 11,\\; 5q_3 = 12 \\;(\\text{none})',
        ],
        note: 'For $k = 1$, $q_1 = 7 + q_1$ has no solution. For $k = 2$, SFFT gives $(q_1 - 1)(q_2 - 1) = 8$, whose factor pairs $(1, 8)$ and $(2, 4)$ yield composite $(2, 9)$ and prime $(3, 5)$, giving $\\{2, 3, 5, 5\\}$ where $150 = 10 \\cdot 15$.\n\nFor $k = 3$, $q_1 + q_2 + q_3 \\le 3q_3$ forces $q_3(q_1 q_2 - 3) \\le 7$. Since $q_3 \\ge q_2 \\ge 2$, we get $2(q_1 q_2 - 3) \\le 7$ and $q_1 q_2 \\le 6$, leaving $(2, 2)$ and $(2, 3)$. Those give $3q_3 = 11$ and $5q_3 = 12$, neither integral.',
        tag: 't31-k123',
        chips: [{ text: '$k=2 \\implies \\{2,3,5,5\\}$', tone: 'blue', tag: 't31-k123' }],
      },
      {
        label: '3. Rule out k ≥ 4 via a binomial lower bound',
        math: [
          'q_1 \\cdots q_{k-1} \\ge 2^{k-1} = (1+1)^{k-1} \\ge \\binom{k-1}{0} + \\binom{k-1}{1} + \\binom{k-1}{2} + \\binom{k-1}{k-1} = k + 1 + \\frac{(k-1)(k-2)}{2} \\ge k + 4',
          'q_1 \\cdots q_k \\ge (k + 4)q_k = kq_k + 4q_k \\ge (q_1 + \\cdots + q_k) + 8 > 7 + q_1 + \\cdots + q_k',
        ],
        note: 'For $k \\ge 4$, we have $k - 1 \\ge 3 > 2$, so the four binomial indices $0, 1, 2,$ and $k - 1$ are distinct and give $q_1 \\cdots q_{k-1} \\ge 2^{k-1} \\ge k + 1 + (k - 1)(k - 2)/2 \\ge k + 4$. Multiplying by $q_k \\ge 2$ yields $q_1 \\cdots q_k \\ge kq_k + 4q_k \\ge (q_1 + \\cdots + q_k) + 8 > 7 + \\sum q_i$, proving $\\{2, 3, 5, 5\\}$ is unique.',
        isKeyManipulation: true,
        tag: 't31-k4',
        chips: [{ text: '$2^{k-1} \\ge k + 4 \\; (k \\ge 4)$', tone: 'gold', tag: 't31-k4' }],
      },
    ],
    takeaway:
      'When a product of primes equals a constant multiple of their sum, strip the constant’s prime factors with Lemma 2.6, sort the remaining primes $q_1 \\le \\cdots \\le q_k$, and bound large $k$ using $q_1 \\cdots q_{k-1} \\ge 2^{k-1}$ against $kq_k$.',
    pitfall:
      'Read the parenthetical carefully: the primes need not be distinct, so $5$ can appear twice in the unique solution $\\{2, 3, 5, 5\\}$. Also remember that $(q_1 - 1)(q_2 - 1) = 8$ gives $(2, 9)$ as an integer pair that must be discarded because $9$ is composite.',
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
    hint:
      'Write a sum of $k \\ge 2$ consecutive positive integers starting at $a$ as $2n = k(2a + k - 1)$. Check the parities of the two factors $k$ and $2a + k - 1$ to link representations directly to odd divisors $d \\ge 3$ of $n$.',
    keyIdea:
      'Whenever a problem asks about sums of consecutive integers, write out the arithmetic series $n = k(2a + k - 1)/2$ and clear the denominator to get $2n = k(2a + k - 1)$.\n\nChecking parity shows that $k$ and $2a + k - 1$ always have opposite parity. That immediately separates powers of $2$ from integers admitting an odd divisor $d \\ge 3$.',
    steps: [
      {
        label: '1. Rewrite the consecutive-sum condition as a factorization of 2n',
        math: [
          'n = a + (a+1) + \\cdots + (a+k-1) = \\frac{k(2a + k - 1)}{2} \\iff 2n = k(2a + k - 1)',
          'k \\ge 2, \\quad 2a + k - 1 \\ge k + 1 > k, \\quad k + (2a + k - 1) = 2(a + k) - 1 \\;(\\text{odd})',
        ],
        note: 'A representation $n = a + (a + 1) + \\cdots + (a + k - 1)$ with $a \\ge 1$ and $k \\ge 2$ is equivalent to $2n = k(2a + k - 1)$. Here both factors exceed $1$ (with $2a + k - 1 > k \\ge 2$), and their sum $2(a + k) - 1$ is odd, so the two factors have opposite parity.',
        isKeyManipulation: true,
        tag: 'l31-fact',
        chips: [{ text: '$2n = k(2a + k - 1)$ (opposite parity)', tone: 'gold', tag: 'l31-fact' }],
      },
      {
        label: '2. Show powers of 2 admit no opposite-parity split',
        math: ['n = 2^r \\implies 2n = 2^{r+1} \\implies \\text{every divisor } > 1 \\text{ is even}'],
        note: 'If $n = 2^r$ ($r \\ge 0$), then $2n = 2^{r+1}$. By unique prime factorization (Thm 2.7), every divisor of $2^{r+1}$ greater than $1$ is even, so $2n$ cannot be factored into two integers greater than $1$ of opposite parity, and no such representation exists.',
        tag: 'l31-pow2',
        chips: [{ text: '$2^{r+1}$: all divisors $> 1$ even', tone: 'blue', tag: 'l31-pow2' }],
      },
      {
        label: '3. Construct an explicit sum from any odd divisor d ≥ 3',
        math: [
          'n = dm \\; (d \\ge 3 \\text{ odd}) \\implies 2n = d \\cdot (2m), \\quad k := \\min(d, 2m) \\ge 2,\\; M := \\max(d, 2m) \\ge k + 1',
          'a := \\frac{M - k + 1}{2} \\in \\mathbb{Z}_{>0} \\implies 2a + k - 1 = M \\implies \\sum_{j=0}^{k-1}(a + j) = \\frac{kM}{2} = n',
        ],
        note: 'Conversely, if $n = dm$ with $d \\ge 3$ odd, write $2n = d \\cdot (2m)$ and set $k = \\min(d, 2m) \\ge 2$ and $M = \\max(d, 2m)$. Because $d$ is odd and $2m$ is even, $d \\neq 2m$ and hence $M \\ge k + 1$.\n\nSince $M$ and $k$ have opposite parity, $M - k + 1$ is even and at least $2$. Taking $a = (M - k + 1)/2 \\in \\mathbb{Z}_{>0}$ yields $k$ consecutive positive integers summing to $kM/2 = n$, as in $12 = 3 \\cdot 4 \\mapsto 3 + 4 + 5$.',
        tag: 'l31-const',
        chips: [{ text: '$a = (M - k + 1)/2$', tone: 'green', tag: 'l31-const' }],
      },
    ],
    takeaway:
      'The same correspondence shows more generally that the number of ways to write $n$ as a sum of one or more consecutive positive integers equals the number of odd divisors of $n$, with representations of length at least $2$ matching odd divisors $d \\ge 3$.',
    pitfall:
      'Choosing $k = \\max(d, 2m)$ instead of $k = \\min(d, 2m)$ makes $M - k + 1 \\le 0$, producing non-positive starting terms $a \\le 0$ rather than a sum of positive integers.',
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
    hint:
      'Ask instead for the largest pairwise coprime subset of $S$: every prime in $S$ can be included freely, while each composite in $S$ must have a prime divisor $p \\le \\lfloor\\sqrt{210}\\rfloor$ by Theorem 2.4. Can you realize that upper bound?',
    keyIdea:
      'Asking for the smallest $m$ that forces a shared prime factor is equivalent to finding $1$ plus the maximum size of a pairwise coprime subset of $S$.\n\nPrimes in $S$ are coprime to every other element of $S$, while by Theorem 2.4 every composite in $S$ uses a prime $p \\le \\lfloor\\sqrt{210}\\rfloor = 14$. That caps the composites in any pairwise coprime subset at $6$.',
    steps: [
      {
        label: '1. Classify elements of [105, 210] by primes ≤ 14',
        math: [
          '\\lfloor\\sqrt{210}\\rfloor = 14 \\implies P_{\\le 14} = \\{2, 3, 5, 7, 11, 13\\} \\quad (|P_{\\le 14}| = 6)',
          '\\text{19 primes in } S:\\; 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199',
        ],
        note: 'Since $\\lfloor\\sqrt{210}\\rfloor = 14$, Theorem 2.4 implies that every composite integer in $S = \\{105, \\dots, 210\\}$ is divisible by at least one of the $6$ primes in $P_{\\le 14} = \\{2, 3, 5, 7, 11, 13\\}$. Sieving $S$ by these $6$ primes leaves exactly $19$ primes in $S$.',
        isKeyManipulation: true,
        tag: 'l32-sieve',
        chips: [{ text: '$6$ small primes + $19$ primes in $S$', tone: 'gold', tag: 'l32-sieve' }],
      },
      {
        label: '2. Prove the pigeonhole upper bound m ≤ 26',
        math: [
          'C := \\{x \\in S : x \\text{ is composite}\\}, \\qquad A \\subseteq S \\text{ pairwise coprime} \\implies |A \\cap C| \\le |P_{\\le 14}| = 6 \\implies |A| \\le 6 + 19 = 25',
        ],
        note: 'Let $A \\subseteq S$ be pairwise coprime and let $C$ be the set of composites in $S$. Assigning each element of $A \\cap C$ to one of its prime divisors in $P_{\\le 14}$ is injective because elements of $A$ share no prime factor, so $|A \\cap C| \\le 6$ and $|A| \\le 6 + 19 = 25$; hence $m \\le 26$.',
        tag: 'l32-ub',
        chips: [{ text: '$|A| \\le 25 \\implies m \\le 26$', tone: 'blue', tag: 'l32-ub' }],
      },
      {
        label: '3. Build an explicit 25-element pairwise coprime set',
        math: [
          '6 \\text{ composites in } [105, 210]:\\quad 2^7 = 128,\\; 3\\cdot 37 = 111,\\; 5^3 = 125,\\; 7\\cdot 17 = 119,\\; 11^2 = 121,\\; 13^2 = 169',
          '\\text{Disjoint supports } \\{2\\},\\{3,37\\},\\{5\\},\\{7,17\\},\\{11\\},\\{13\\} \\text{ + 19 primes} \\implies m = 26',
        ],
        note: 'Choose six composites in $S$ with pairwise disjoint prime supports all below $105$: $2^7 = 128$, $3 \\cdot 37 = 111$, $5^3 = 125$, $7 \\cdot 17 = 119$, $11^2 = 121$, and $13^2 = 169$.\n\nEvery prime $p \\in S$ satisfies $2p \\ge 214 > 210$ and divides no other element of $S$. Combining these six composites with all $19$ primes in $S$ gives a $25$-element pairwise coprime subset, proving $m = 26$.',
        tag: 'l32-const',
        chips: [{ text: 'Exact $m = 26$', tone: 'green', tag: 'l32-const' }],
      },
    ],
    takeaway:
      'To bound the largest pairwise coprime subset of $[L, R]$, map each composite to a prime divisor $p \\le \\lfloor\\sqrt{R}\\rfloor$ (Thm 2.4), giving the upper bound $\\pi(\\sqrt{R}) + (\\text{primes in } [L, R])$.\n\nThen check whether one composite in $[L, R]$ can be built for each such $p$ with disjoint prime supports below $L$.',
    pitfall:
      'Building six arbitrary multiples of $2, 3, 5, 7, 11, 13$ in $[105, 210]$ can accidentally share a larger prime factor (for instance, $3 \\cdot 37 = 111$ and $5 \\cdot 37 = 185$ share $37$); verify that all six prime supports are pairwise disjoint and lie below $105$.',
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
    hint:
      'Check parities first to eliminate $a = 2$, then analyze $(a, b, c) \\pmod{3}$. Show that at least one of the seven prime sums or differences must be divisible by $3$, forcing the smallest of the seven primes to equal $3$.',
    keyIdea:
      'Whenever several linear combinations of primes must all be prime, check small moduli $2$ and $3$ right away. Parity rules out $a = 2$ and size rules out $a = 3$, leaving $a, b, c \\equiv \\pm 1 \\pmod{3}$.\n\nBy pigeonhole, either $a + b + c$ or one of the signed combinations $x + y - z$ is divisible by $3$, forcing the smallest prime $a + b - c$ to equal $3$.',
    steps: [
      {
        label: '1. Rule out a = 2 by parity and a = 3 by size',
        math: [
          'a = 2 \\implies a + b + c = 2 + \\text{odd} + \\text{odd} > 2 \\;(\\text{even composite})',
          'a = 3 \\implies c - b \\ge 2 \\implies a + b - c = 3 - (c - b) \\le 1 \\;(\\text{not prime}) \\implies 5 \\le a < b < c',
        ],
        note: 'If $a = 2$, then $b$ and $c$ are odd primes, so $a + b + c$ is even and greater than $2$, hence composite. If $a = 3$, then $b < c$ are odd primes with $c - b \\ge 2$, making $a + b - c = 3 - (c - b) \\le 1$, which is not prime. Thus $5 \\le a < b < c$ and none of $a, b, c$ is divisible by $3$.',
        tag: 'l33-elim',
        chips: [{ text: '$5 \\le a < b < c$', tone: 'blue', tag: 'l33-elim' }],
      },
      {
        label: '2. Use residues mod 3 to force a + b - c = 3',
        math: [
          '\\text{Same rem mod } 3 \\implies 3 \\mid (a+b+c) \\ge 23 \\;(\\text{composite})',
          'x, y \\equiv r,\\; z \\equiv -r \\pmod{3} \\implies 3 \\mid (x + y - z) \\implies x + y - z = 3',
          'a + b - c < a < b < c \\;\\text{ and }\\; a + b - c < a < a + c - b < b + c - a < a + b + c \\implies a + b - c = 3',
        ],
        note: 'If $a, b, c$ shared the same residue mod $3$, then $3 \\mid (a + b + c) \\ge 23$ would be composite. Hence two of $a, b, c$ lie in one nonzero class mod $3$ and the third in the other, forcing one of $a+b-c, a+c-b, b+c-a$ to be divisible by $3$ and thus equal to $3$.\n\nBecause $a, b, c$ are odd, all seven primes are odd, so none equals $2$. Since $a + b - c$ is strictly smaller than the other six, we get $a + b - c = 3$.',
        isKeyManipulation: true,
        tag: 'l33-mod3',
        chips: [{ text: '$a + b - c = 3$', tone: 'gold', tag: 'l33-mod3' }],
      },
      {
        label: '3. Minimize c ≥ 13, the sum, and the range',
        math: [
          'c = a + b - 3 \\ge 5 + 7 - 3 = 9 \\implies c \\ge 11; \\quad c = 11 \\implies a + b = 14 \\;(\\text{no distinct } a<b<11)',
          'c = 13 \\implies (a, b, c) = (5, 11, 13) \\implies 3, 5, 7, 11, 13, 19, 29 \\text{ are all prime}',
          'a + b + c = 2c + 3 \\ge 29, \\qquad (a + b + c) - (a + b - c) = 2c \\ge 26',
        ],
        note: 'From $c = a + b - 3 \\ge 5 + 7 - 3 = 9$, the prime $c$ is at least $11$. Since $c = 11$ requires $a + b = 14$ with no distinct primes $5 \\le a < b < 11$, we must have $c \\ge 13$.\n\nThis gives $a + b + c = 2c + 3 \\ge 29$ and range $(a + b + c) - (a + b - c) = 2c \\ge 26$. The triple $(5, 11, 13)$ yields the seven distinct primes $\\{3, 5, 7, 11, 13, 19, 29\\}$, attaining both bounds.',
        tag: 'l33-ans',
        chips: [{ text: '$a+b+c \\ge 29,\\; \\Delta_{\\min} = 26$', tone: 'green', tag: 'l33-ans' }],
      },
    ],
    takeaway:
      'When multiple linear combinations of primes are all prime, inspect residues modulo $2$ and $3$ first: because $3$ is the only prime divisible by $3$, any combination forced to be $0 \\pmod{3}$ collapses to the exact value $3$ and pins down the smallest prime.',
    pitfall:
      'Do not leave open the case $a + b - c = 2$: once $a = 2$ is ruled out, $a, b, c$ are all odd, so $a + b - c$ is odd and therefore cannot equal $2$, which is why $3$ must be the smallest of the seven primes.',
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
    hint:
      'Use strong induction on $n$: the even step $n = 2m$ is immediate, while for $n = 2m + 1$ look at the binomial coefficient $\\binom{2m + 1}{m}$. Compare which primes divide it with its upper bound inside $(1 + 1)^{2m + 1}$.',
    keyIdea:
      'To prove $P(n) < 4^n$ by strong induction, the even case $n = 2m$ is free because $2m$ is composite for $m \\ge 2$. The odd case $n = 2m + 1$ needs a clean bound $\\prod_{m+1 < p \\le 2m+1} p < 4^m$.\n\nThe binomial coefficient $\\binom{2m+1}{m}$ supplies both halves at once: every prime in $(m + 1, 2m + 1]$ divides its numerator $(2m + 1)!$ without dividing $m!(m + 1)!$, and it appears twice in $(1 + 1)^{2m+1} = 2 \\cdot 4^m$.',
    steps: [
      {
        label: '1. Check base cases and reduce even n = 2m',
        math: [
          'P(1) = 1 < 4^1, \\qquad P(2) = 2 < 4^2 = 16',
          'n = 2m \\ge 4 \\text{ even} \\implies 2m \\text{ is composite} \\implies P(2m) = P(2m - 1) < 4^{2m-1} < 4^{2m}',
        ],
        note: 'For the base cases, $P(1) = 1 < 4$ and $P(2) = 2 < 16$. For any even integer $n = 2m \\ge 4$, the number $2m$ is composite, so no new prime enters at $2m$; the induction hypothesis gives $P(2m) = P(2m - 1) < 4^{2m-1} < 4^{2m}$.',
        tag: 'base',
        chips: [{ text: 'Even $n \\ge 4$: $P(2m) = P(2m-1)$', tone: 'blue', tag: 'base' }],
      },
      {
        label: '2. Show every prime in (m + 1, 2m + 1] divides C(2m + 1, m)',
        math: [
          '\\binom{2m + 1}{m} = \\frac{(2m + 1)!}{m!\\,(m + 1)!} \\in \\mathbb{Z}_{>0}',
          'p \\text{ prime},\\; m + 1 < p \\le 2m + 1 \\implies p \\mid (2m + 1)!,\\; p \\nmid m!\\,(m + 1)! \\implies p \\mid \\binom{2m + 1}{m}',
        ],
        note: 'Every prime $p$ with $m + 1 < p \\le 2m + 1$ divides $(2m + 1)!$ but divides neither $m!$ nor $(m + 1)!$, since all factors in those denominators are strictly smaller than $p$.\n\nBy Lemma 2.6, $p$ divides the integer $\\binom{2m+1}{m}$. Because distinct primes are pairwise coprime (Thm 2.7), their full product $\\prod_{m+1 < p \\le 2m+1} p$ divides $\\binom{2m+1}{m}$.',
        isKeyManipulation: true,
        tag: 'trap',
        chips: [{ text: '$\\prod_{m+1 < p \\le 2m+1} p \\mid \\binom{2m+1}{m}$', tone: 'gold', tag: 'trap' }],
      },
      {
        label: '3. Bound C(2m + 1, m) < 4^m by binomial symmetry',
        math: [
          '\\binom{2m + 1}{m} = \\binom{2m + 1}{m + 1} \\implies 2\\binom{2m + 1}{m} < \\sum_{k=0}^{2m+1} \\binom{2m + 1}{k} = 2^{2m+1} = 2 \\cdot 4^m',
          '\\implies \\prod_{m + 1 < p \\le 2m + 1} p \\le \\binom{2m + 1}{m} < 4^m',
        ],
        note: 'Because $\\binom{2m+1}{m} = \\binom{2m+1}{m+1}$ are two distinct middle terms in the expansion of $(1 + 1)^{2m+1}$, and for $m \\ge 1$ the sum includes the extra positive terms $\\binom{2m+1}{0} = \\binom{2m+1}{2m+1} = 1$, we obtain $2\\binom{2m+1}{m} < 2^{2m+1} = 2 \\cdot 4^m$, so $\\prod_{m+1 < p \\le 2m+1} p \\le \\binom{2m+1}{m} < 4^m$.',
        isKeyManipulation: true,
        tag: 'binom',
        chips: [{ text: '$\\binom{2m+1}{m} < 4^m$', tone: 'violet', tag: 'binom' }],
      },
      {
        label: '4. Complete strong induction on odd n = 2m + 1',
        math: [
          'P(2m + 1) = P(m + 1) \\cdot \\prod_{m + 1 < p \\le 2m + 1} p < 4^{m + 1} \\cdot 4^m = 4^{2m + 1}',
        ],
        note: 'Splitting the primorial at $m + 1$ writes $P(2m + 1) = P(m + 1) \\cdot \\prod_{m+1 < p \\le 2m+1} p$. Combining the strong induction hypothesis $P(m + 1) < 4^{m+1}$ (since $m + 1 < 2m + 1$) with the bound $< 4^m$ gives $P(2m + 1) < 4^{m+1} \\cdot 4^m = 4^{2m+1}$, closing the induction for all $n \\ge 1$.',
        tag: 'ind',
        chips: [{ text: '$P(2m+1) < 4^{m+1} \\cdot 4^m = 4^{2m+1}$', tone: 'green', tag: 'ind' }],
      },
    ],
    takeaway:
      'Central binomial coefficients $\\binom{2m+1}{m}$ capture the product of all primes in $(m + 1, 2m + 1]$ while staying bounded by $4^m$, a mechanism that also underlies Erdős’s elementary proof of Bertrand’s Postulate.',
    pitfall:
      'Using $\\binom{2m}{m}$ in place of $\\binom{2m+1}{m}$ breaks the clean factor of $2$: $\\binom{2m}{m}$ is a single central term bounded by $4^m$ rather than half of $2^{2m+1}$, whereas the equal pair $\\binom{2m+1}{m} = \\binom{2m+1}{m+1}$ directly yields $2\\binom{2m+1}{m} < 2^{2m+1}$.',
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
    hint:
      'Write $\\tau(n^2)/\\tau(n) = \\prod (2e_i + 1)/(e_i + 1)$ to check parity of $k$ first. For building any odd $k$ by strong induction, inspect how a chain of doubled exponents $a, 2a, 4a, \\dots$ telescopes the product of ratios.',
    keyIdea:
      'Expanding $\\tau(n^2)/\\tau(n) = \\prod (2a_i + 1)/(a_i + 1)$ shows right away that $\\tau(n^2)$ is odd, forcing $k$ to be odd.\n\nTo build any odd $k$ by strong induction, choose doubling exponents $a, 2a, 4a, \\dots$ so the fractions $(2a+1)/(a+1) \\cdot (4a+1)/(2a+1) \\cdots$ telescope to $(2^m a + 1)/(a + 1)$. This reduces $k$ to the smaller odd part $u$ of $k + 1 = 2^m u$.',
    steps: [
      {
        label: '1. Necessity (k odd) and binary split of k + 1',
        math: [
          'n = \\prod_{i=1}^r p_i^{a_i} \\implies \\tau(n^2) = \\prod_{i=1}^r (2a_i + 1) \\;(\\text{odd}) \\implies k \\mid \\tau(n^2) \\implies k \\text{ is odd}',
          'k = 1:\\; n = 1; \\qquad k \\ge 3 \\text{ odd} \\implies k + 1 = 2^m u \\quad (m = v_2(k + 1) \\ge 1,\\; 1 \\le u < k \\text{ odd})',
        ],
        note: 'For $n = \\prod_{i=1}^r p_i^{a_i}$, Theorem 2.13(5) gives $\\tau(n^2) = \\prod_{i=1}^r (2a_i + 1)$, which is odd. Since $\\tau(n^2) = k\\,\\tau(n)$, the divisor $k$ must also be odd.\n\nWe prove sufficiency by strong induction on odd $k$, with base case $k = 1$ at $n = 1$. For odd $k \\ge 3$, pulling all factors of $2$ from the even integer $k + 1$ writes $k + 1 = 2^m u$ with $m \\ge 1$ and odd $u = (k + 1)/2^m < k$.',
        tag: 'split',
        chips: [
          { text: '$k \\mid \\tau(n^2) \\implies k$ odd', tone: 'blue', tag: 'split' },
          { text: '$k + 1 = 2^m u$', tone: 'gold', tag: 'split' },
        ],
      },
      {
        label: '2. Choose a = (2^m - 1)u - 1 and build the doubling block N',
        math: [
          'a := (2^m - 1)u - 1 \\ge 2 \\qquad (m = 1 \\Rightarrow u \\ge 3;\\; m \\ge 2 \\Rightarrow 2^m - 1 \\ge 3)',
          'N := q_0^a q_1^{2a} \\cdots q_{m-1}^{2^{m-1}a} \\qquad (q_0, \\dots, q_{m-1} \\text{ distinct primes})',
        ],
        note: 'Set $a = (2^m - 1)u - 1$. Because $k \\ge 3$ gives $2^m u = k + 1 \\ge 4$, we have $u \\ge 3$ when $m = 1$ (since $u$ is odd) and $2^m - 1 \\ge 3$ when $m \\ge 2$, so $a \\ge 2$ in every case.\n\nNow pick $m$ distinct primes $q_0, \\dots, q_{m-1}$ and form the doubling-exponent block $N = q_0^a q_1^{2a} \\cdots q_{m-1}^{2^{m-1}a}$.',
        isKeyManipulation: true,
        tag: 'tele',
        chips: [{ text: '$a = (2^m - 1)u - 1 \\ge 2$', tone: 'gold', tag: 'tele' }],
      },
      {
        label: '3. Telescope τ(N²)/τ(N) diagonally to k / u',
        math: [
          '\\frac{\\tau(N^2)}{\\tau(N)} = \\prod_{j=0}^{m-1} \\frac{2(2^j a) + 1}{2^j a + 1} = \\frac{2a+1}{a+1} \\cdot \\frac{4a+1}{2a+1} \\cdots \\frac{2^m a + 1}{2^{m-1}a + 1} = \\frac{2^m a + 1}{a + 1}',
          '\\frac{2^m\\bigl((2^m - 1)u - 1\\bigr) + 1}{(2^m - 1)u} = \\frac{(2^m - 1)(2^m u - 1)}{(2^m - 1)u} = \\frac{k}{u}',
        ],
        note: 'Because each exponent in $N$ doubles the previous one, every numerator $2^{j+1} a + 1$ cancels the next denominator, collapsing the product to $(2^m a + 1)/(a + 1)$. Substituting $a = (2^m - 1)u - 1$ factors the numerator as $(2^m - 1)(2^m u - 1) = (2^m - 1)k$, canceling $2^m - 1$ to leave $k/u$.',
        isKeyManipulation: true,
        tag: 'hit',
        chips: [{ text: '$\\frac{\\tau(N^2)}{\\tau(N)} = \\frac{k}{u}$', tone: 'gold', tag: 'hit' }],
      },
      {
        label: '4. Multiply by fresh primes via Euclid and check k = 5',
        math: [
          '\\gcd(n_0, N) = 1 \\implies \\frac{\\tau((n_0 N)^2)}{\\tau(n_0 N)} = \\frac{\\tau(n_0^2)}{\\tau(n_0)} \\cdot \\frac{\\tau(N^2)}{\\tau(N)} = u \\cdot \\frac{k}{u} = k',
          '\\text{Check } k = 5:\\; n = 2^2 \\cdot 3^4 \\cdot 5^2 \\implies \\frac{\\tau(n^2)}{\\tau(n)} = \\frac{5\\cdot 9\\cdot 5}{3\\cdot 5\\cdot 3} = 5',
        ],
        note: 'Since $1 \\le u < k$ is odd, strong induction supplies $n_0$ with $\\tau(n_0^2)/\\tau(n_0) = u$. Because there are infinitely many primes (Thm 2.9), we can pick $q_0, \\dots, q_{m-1}$ not dividing $n_0$, ensuring $\\gcd(n_0, N) = 1$.\n\nMultiplicativity of $\\tau$ then yields $\\tau((n_0 N)^2)/\\tau(n_0 N) = u \\cdot (k/u) = k$, proving every odd positive integer $k$ is attainable, as in $k = 5$ via $n = 2^2 \\cdot 3^4 \\cdot 5^2$.',
        tag: 'done',
        chips: [{ text: 'All odd $k \\in \\mathbb{Z}_{>0}$', tone: 'green', tag: 'done' }],
      },
    ],
    takeaway:
      'Two structural ideas drive this construction: doubling exponents ($a, 2a, \\dots, 2^{m-1}a$) makes the product of fractions $(2e + 1)/(e + 1)$ telescope to $(2^m a + 1)/(a + 1)$, and Theorem 2.9 guarantees enough fresh coprime primes to multiply ratios independently.',
    pitfall:
      'Reusing a prime that already divides $n_0$ merges its exponents instead of multiplying the divisor ratios, breaking $\\tau((n_0 N)^2)/\\tau(n_0 N) = (\\tau(n_0^2)/\\tau(n_0))(\\tau(N^2)/\\tau(N))$; citing Euclid’s Theorem (Thm 2.9) for fresh primes is essential.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '2/thm-2.9' },
    ],
  },
];
