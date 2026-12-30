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
        whyMove: 'Spot $\\sqrt{3}\\cdot\\sqrt{7} = \\sqrt{21}$: moving $\\sqrt{21}$ onto the side of $S$ before squaring makes both cross-terms produce the exact same radical $\\sqrt{21}$, collapsing three radicals down to one.',
        lines: [
          {
            math: '\\text{Assume } S = \\sqrt{3} + \\sqrt{7} + \\sqrt{21} \\in \\mathbb{Q} \\implies \\sqrt{3} + \\sqrt{7} = S - \\sqrt{21}',
            reason: 'Isolate $\\sqrt{3} + \\sqrt{7}$ on the left so its square generates $\\sqrt{21}$.',
          },
          {
            math: '(\\sqrt{3} + \\sqrt{7})^2 = (S - \\sqrt{21})^2 \\implies 10 + 2\\sqrt{21} = S^2 + 21 - 2S\\sqrt{21}',
            reason: 'Both $\\sqrt{3}$ and $\\sqrt{7}$ vanish, leaving only $\\sqrt{21}$ on both sides.',
            highlight: true,
          },
        ],
        math: [
          '\\sqrt{3} + \\sqrt{7} = S - \\sqrt{21}',
          '(\\sqrt{3} + \\sqrt{7})^2 = (S - \\sqrt{21})^2 \\implies 10 + 2\\sqrt{21} = S^2 + 21 - 2S\\sqrt{21}',
        ],
        note: 'Moving $\\sqrt{21}$ to the side of $S$ before squaring leaves $10 + 2\\sqrt{21} = S^2 + 21 - 2S\\sqrt{21}$, with $\\sqrt{21}$ as the sole surviving radical.',
        isKeyManipulation: true,
        tag: 'c10-sq',
        chips: [{ text: '$10 + 2\\sqrt{21} = S^2 + 21 - 2S\\sqrt{21}$', tone: 'gold', tag: 'c10-sq' }],
      },
      {
        label: '2. Collect √21 and check that 2(S + 1) ≠ 0',
        whyMove: 'Before dividing by the coefficient $2(S + 1)$, explicitly check that it is nonzero so there is zero risk of dividing by $0$.',
        lines: [
          {
            math: '2(S + 1)\\sqrt{21} = S^2 + 11',
            reason: 'Collect the $\\sqrt{21}$ terms on the left and the rational terms on the right.',
          },
          {
            math: 'S = \\sqrt{3} + \\sqrt{7} + \\sqrt{21} > 0 \\implies 2(S + 1) > 2 \\neq 0',
            reason: 'Positivity of $S$ guarantees we can divide cleanly by $2(S + 1)$.',
            highlight: true,
          },
        ],
        math: ['2(S + 1)\\sqrt{21} = S^2 + 11, \\qquad S = \\sqrt{3} + \\sqrt{7} + \\sqrt{21} > 0 \\implies 2(S + 1) > 2 \\neq 0'],
        note: 'Collecting $\\sqrt{21}$ yields $2(S + 1)\\sqrt{21} = S^2 + 11$, and since $S > 0$, the factor $2(S + 1) > 2$ is strictly nonzero.',
        tag: 'c10-den',
        chips: [{ text: '$2(S + 1) > 2 \\neq 0$', tone: 'blue', tag: 'c10-den' }],
      },
      {
        label: '3. Isolate √21 ∈ Q for a contradiction',
        lines: [
          {
            math: '\\sqrt{21} = \\frac{S^2 + 11}{2(S + 1)} \\in \\mathbb{Q}',
            reason: 'Ratio of two rational numbers (with nonzero denominator) is rational.',
          },
          {
            math: '4^2 = 16 < 21 < 25 = 5^2 \\implies 21 \\text{ is not a perfect square} \\implies \\sqrt{21} \\notin \\mathbb{Q} \\; (\\bot)',
            reason: 'Contradicts the given hypothesis (and Thm 2.16(1)), proving $S \\notin \\mathbb{Q}$.',
            highlight: true,
          },
        ],
        math: ['\\sqrt{21} = \\frac{S^2 + 11}{2(S + 1)} \\in \\mathbb{Q}, \\qquad 4^2 = 16 < 21 < 25 = 5^2 \\implies \\sqrt{21} \\notin \\mathbb{Q}'],
        note: 'Isolating $\\sqrt{21} = (S^2 + 11)/(2(S + 1)) \\in \\mathbb{Q}$ contradicts that $21$ lies strictly between $4^2$ and $5^2$, proving $S$ is irrational.',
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
            lines: [
              {
                math: '1 + S = 1 + \\sqrt{3} + \\sqrt{7} + \\sqrt{21} = (1 + \\sqrt{3})(1 + \\sqrt{7})',
                reason: 'Adding $1$ completes the SFFT-style product of two binomials.',
              },
              {
                math: '(1 - \\sqrt{3})(1 + S) = -2(1 + \\sqrt{7}) \\implies 2\\sqrt{7} = (S + 1)\\sqrt{3} - (S + 3)',
                reason: 'Multiply by $(1 - \\sqrt{3})$ to clear $(1 + \\sqrt{3})$ into $-2$ and isolate $\\sqrt{7}$.',
                highlight: true,
              },
            ],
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
            lines: [
              {
                math: '28 = 3(S + 1)^2 + (S + 3)^2 - 2(S + 1)(S + 3)\\sqrt{3}',
                reason: 'Squaring removes $\\sqrt{7}$ completely.',
              },
              {
                math: '\\sqrt{3} = \\frac{2(S + 4)(S - 1)}{(S + 1)(S + 3)} \\in \\mathbb{Q} \\quad (S > 0 \\implies \\text{denom} \\neq 0,\\; \\bot)',
                reason: 'Contradicts $\\sqrt{3} \\notin \\mathbb{Q}$, proving $S$ is irrational.',
                highlight: true,
              },
            ],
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
        whyMove: 'Verify positivity first so $m, n$ are strictly positive integers, then turn the logarithm ratio into an integer power equation.',
        lines: [
          {
            math: '12 > 1,\\; 18 > 1 \\implies \\frac{\\ln(12)}{\\ln(18)} > 0 \\implies \\frac{\\ln(12)}{\\ln(18)} = \\frac{m}{n} \\quad (m, n \\in \\mathbb{Z}_{>0})',
            reason: 'Assuming rationality writes the positive ratio as $m/n$ with $m, n \\ge 1$.',
          },
          {
            math: 'n\\ln(12) = m\\ln(18) \\implies \\ln(12^n) = \\ln(18^m) \\implies 12^n = 18^m',
            reason: 'Exponentiating both sides turns logarithms into pure positive integer powers.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{\\ln(12)}{\\ln(18)} = \\frac{m}{n} \\quad (m, n \\in \\mathbb{Z}_{>0})',
          'n\\ln(12) = m\\ln(18) \\implies \\ln(12^n) = \\ln(18^m) \\implies 12^n = 18^m',
        ],
        note: 'Because $\\ln(12)/\\ln(18) > 0$, assuming rationality gives $12^n = 18^m$ for positive integers $m, n$.',
        tag: 'c12-exp',
        chips: [{ text: '$12^n = 18^m$', tone: 'blue', tag: 'c12-exp' }],
      },
      {
        label: '2. Expand prime factorizations on both sides',
        lines: [
          {
            math: '12 = 2^2 \\cdot 3^1, \\quad 18 = 2^1 \\cdot 3^2 \\implies (2^2 \\cdot 3)^n = (2 \\cdot 3^2)^m',
            reason: 'Replace $12$ and $18$ by their canonical prime factorizations.',
          },
          {
            math: '2^{2n} \\cdot 3^n = 2^m \\cdot 3^{2m}',
            reason: 'Unique prime factorization (Thm 2.7) matches the exponent of $2$ and the exponent of $3$ separately.',
            highlight: true,
          },
        ],
        math: ['(2^2 \\cdot 3)^n = (2 \\cdot 3^2)^m \\implies 2^{2n} \\cdot 3^n = 2^m \\cdot 3^{2m}'],
        note: 'Expanding into primes yields $2^{2n} \\cdot 3^n = 2^m \\cdot 3^{2m}$, where uniqueness in Theorem 2.7 locks both prime exponents.',
        isKeyManipulation: true,
        tag: 'c12-fta',
        chips: [{ text: '$2^{2n} 3^n = 2^m 3^{2m}$', tone: 'gold', tag: 'c12-fta' }],
      },
      {
        label: '3. Solve the exponent system for a contradiction',
        lines: [
          {
            math: 'v_2:\\; 2n = m; \\qquad v_3:\\; n = 2m',
            reason: 'Equate the exponents of $2$ and $3$ across both sides.',
          },
          {
            math: 'n = 2(2n) = 4n \\implies 3n = 0 \\implies n = 0 \\notin \\mathbb{Z}_{>0} \\; (\\bot) \\implies \\frac{\\ln(12)}{\\ln(18)} \\notin \\mathbb{Q}',
            reason: 'Contradicts $n \\ge 1$, proving $\\ln(12)/\\ln(18)$ is irrational.',
            highlight: true,
          },
        ],
        math: ['2n = m \\;\\text{ and }\\; n = 2m \\implies n = 4n \\implies 3n = 0 \\implies n = 0 \\notin \\mathbb{Z}_{>0}'],
        note: 'Substituting $m = 2n$ into $n = 2m$ forces $n = 4n$, hence $n = 0$, contradicting $n \\in \\mathbb{Z}_{>0}$ and proving irrationality.',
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
        whyMove: 'To disprove a "must be true" claim, build one explicit counterexample inside $(0, 1)$ whose irrational parts cancel cleanly.',
        lines: [
          {
            math: '\\alpha := \\frac{1}{\\sqrt{2}} \\in (0, 1) \\setminus \\mathbb{Q}, \\qquad \\beta := 1 - \\frac{1}{\\sqrt{2}} \\in (0, 1) \\setminus \\mathbb{Q}',
            reason: 'Since $1 < \\sqrt{2} < 2$, both lie strictly inside $(0, 1)$, and both are irrational because $\\sqrt{2} \\notin \\mathbb{Q}$ (Thm 2.16(1)).',
          },
          {
            math: '\\alpha + \\beta = \\frac{1}{\\sqrt{2}} + \\left(1 - \\frac{1}{\\sqrt{2}}\\right) = 1 \\in \\mathbb{Q} \\implies \\text{(a) is false}',
            reason: 'Two irrationals in $(0, 1)$ can still sum to a rational integer.',
            highlight: true,
          },
        ],
        math: ['\\alpha = \\frac{1}{\\sqrt{2}} \\in (0, 1) \\setminus \\mathbb{Q}, \\qquad \\beta = 1 - \\frac{1}{\\sqrt{2}} \\in (0, 1) \\setminus \\mathbb{Q} \\implies \\alpha + \\beta = 1 \\in \\mathbb{Q}'],
        note: 'Taking $\\alpha = 1/\\sqrt{2}$ and $\\beta = 1 - 1/\\sqrt{2}$ gives two irrationals in $(0, 1)$ summing to $1 \\in \\mathbb{Q}$, refuting part (a).',
        tag: 'c14-a',
        chips: [{ text: '(a) False: $\\alpha + \\beta = 1$', tone: 'red', tag: 'c14-a' }],
      },
      {
        label: '2. Part (b) is true via the geometric series sum',
        whyMove: 'Sum the geometric series explicitly first, then isolate $\\alpha$ using closure of $\\mathbb{Q}$ under multiplication.',
        lines: [
          {
            math: '0 < c < 1 \\implies \\sum_{i=0}^{\\infty} \\alpha c^i = \\frac{\\alpha}{1 - c}',
            reason: 'Standard convergent geometric series formula since $|c| < 1$.',
          },
          {
            math: 'r := \\frac{\\alpha}{1 - c} \\in \\mathbb{Q} \\implies \\alpha = r(1 - c) \\in \\mathbb{Q} \\; (\\bot) \\implies \\text{(b) is true}',
            reason: 'Since $r, 1 - c \\in \\mathbb{Q}$, their product $r(1 - c) = \\alpha$ would be rational, contradicting $\\alpha \\notin \\mathbb{Q}$.',
            highlight: true,
          },
        ],
        math: [
          '0 < c < 1 \\implies \\sum_{i=0}^{\\infty} \\alpha c^i = \\frac{\\alpha}{1 - c}',
          'r := \\frac{\\alpha}{1 - c} \\in \\mathbb{Q} \\implies \\alpha = r(1 - c) \\in \\mathbb{Q} \\quad (\\text{contradiction})',
        ],
        note: 'The series sums to $\\alpha/(1 - c)$; if that value were rational $r$, then $\\alpha = r(1 - c)$ would be rational, contradicting $\\alpha \\notin \\mathbb{Q}$, so (b) must hold.',
        isKeyManipulation: true,
        tag: 'c14-b',
        chips: [{ text: '(b) True: $\\alpha/(1-c) \\notin \\mathbb{Q}$', tone: 'gold', tag: 'c14-b' }],
      },
      {
        label: '3. Part (c) is true by evaluating the integral',
        lines: [
          {
            math: '\\int_0^{\\pi} (\\beta \\cos x + c)\\,dx = \\bigl[\\beta \\sin x + cx\\bigr]_0^{\\pi} = \\beta(0 - 0) + c\\pi = c\\pi',
            reason: 'The irrational decoy $\\beta$ vanishes completely, leaving $c\\pi$.',
          },
          {
            math: 'r := c\\pi \\in \\mathbb{Q} \\;\\land\\; c \\in (0, 1) \\cap \\mathbb{Q} \\;(c \\neq 0) \\implies \\pi = \\frac{r}{c} \\in \\mathbb{Q} \\; (\\bot) \\implies \\text{(c) is true}',
            reason: 'Dividing by the nonzero rational $c$ contradicts irrationality of $\\pi$, so only (b) and (c) hold.',
            highlight: true,
          },
        ],
        math: [
          '\\int_0^{\\pi} (\\beta \\cos x + c)\\,dx = \\bigl[\\beta \\sin x + cx\\bigr]_0^{\\pi} = \\beta(\\sin \\pi - \\sin 0) + c\\pi = c\\pi',
          'r := c\\pi \\in \\mathbb{Q} \\; (c \\in (0,1) \\cap \\mathbb{Q}) \\implies \\pi = \\frac{r}{c} \\in \\mathbb{Q} \\quad (\\text{contradiction})',
        ],
        note: 'Integrating over $[0, \\pi]$ eliminates $\\beta$ and leaves $c\\pi$, which is irrational because $c \\in (0, 1) \\cap \\mathbb{Q}$ is nonzero and $\\pi \\notin \\mathbb{Q}$; hence only (b) and (c) must hold.',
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
        whyMove: 'Factor $400$ into prime powers first so both the total sample space $\\tau(400)^2$ and the favorable prime-power assignments drop right out.',
        lines: [
          {
            math: '400 = 16 \\cdot 25 = 2^4 \\cdot 5^2 \\implies \\tau(400) = (4 + 1)(2 + 1) = 15',
            reason: 'Apply the divisor-count formula (Thm 2.13(5)).',
          },
          {
            math: '\\#\\{\\text{ordered divisor pairs } (a, b)\\} = 15 \\times 15 = 225',
            reason: 'Because $a$ and $b$ are chosen independently (possibly equal), all $225$ ordered pairs are equally likely.',
            highlight: true,
          },
        ],
        math: ['400 = 2^4 \\cdot 5^2 \\implies \\tau(400) = (4 + 1)(2 + 1) = 15 \\implies 15 \\times 15 = 225 \\text{ pairs}'],
        note: 'Factoring $400 = 2^4 \\cdot 5^2$ yields $\\tau(400) = 15$ divisors, giving $15 \\times 15 = 225$ equally likely ordered pairs $(a, b)$.',
        tag: 'c17-space',
        chips: [{ text: '$\\tau(400)^2 = 225$', tone: 'blue', tag: 'c17-space' }],
      },
      {
        label: '2. Apply gcd = 1 and lcm = 400 at each prime',
        whyMove: 'Translate $\\gcd(a, b) = 1$ and $\\operatorname{lcm}(a, b) = 400$ into $\\min$ and $\\max$ at $p = 2$ and $p = 5$: each prime-power block must go wholly to $a$ or wholly to $b$.',
        lines: [
          {
            math: 'a = 2^{x_1} 5^{y_1},\\; b = 2^{x_2} 5^{y_2} \\implies \\min(x_1, x_2) = 0,\\; \\max(x_1, x_2) = 4',
            reason: 'Forces $(x_1, x_2) \\in \\{(0, 4),\\; (4, 0)\\}$ ($2$ choices at $p = 2$).',
          },
          {
            math: '\\min(y_1, y_2) = 0,\\; \\max(y_1, y_2) = 2 \\implies (y_1, y_2) \\in \\{(0, 2),\\; (2, 0)\\}',
            reason: 'Exactly $2$ independent choices at $p = 5$, giving $2 \\times 2 = 4$ favorable ordered pairs.',
            highlight: true,
          },
        ],
        math: [
          'a = 2^{x_1} 5^{y_1},\\; b = 2^{x_2} 5^{y_2} \\implies \\begin{cases} \\min(x_1, x_2) = 0,\\; \\max(x_1, x_2) = 4, \\\\ \\min(y_1, y_2) = 0,\\; \\max(y_1, y_2) = 2. \\end{cases}',
        ],
        note: 'Theorem 2.13(3) forces $(x_1, x_2) \\in \\{(0, 4), (4, 0)\\}$ and $(y_1, y_2) \\in \\{(0, 2), (2, 0)\\}$, yielding $2 \\times 2 = 4$ favorable ordered pairs.',
        isKeyManipulation: true,
        tag: 'c17-fav',
        chips: [{ text: '$2 \\times 2 = 4$ favorable pairs', tone: 'gold', tag: 'c17-fav' }],
      },
      {
        label: '3. List the favorable pairs and compute the probability',
        lines: [
          {
            math: '\\text{Favorable } (a, b) \\in \\{(1, 400),\\; (16, 25),\\; (25, 16),\\; (400, 1)\\}',
            reason: 'Keep both $(16, 25)$ and $(25, 16)$ because the sample space $225$ counts ordered pairs.',
          },
          {
            math: 'P = \\frac{4}{225}',
            reason: 'Divide favorable ordered pairs by total equally likely ordered pairs.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Favorable } (a, b) \\in \\{(1, 400),\\, (16, 25),\\, (25, 16),\\, (400, 1)\\}',
          'P = \\frac{4}{225}',
        ],
        note: 'Listing all four ordered pairs $(1, 400), (16, 25), (25, 16), (400, 1)$ out of $225$ gives probability $4/225$.',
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
        whyMove: 'Move $xy$ and both linear terms onto one side and add $(-8)(-11) = 88$ (Thm 2.15(1)) to convert the equation into a product equal to a constant.',
        lines: [
          {
            math: '11x + 8y + 17 = xy \\iff xy - 11x - 8y = 17',
            reason: 'Collect all variable terms on one side.',
          },
          {
            math: 'xy - 11x - 8y + 88 = 17 + 88 \\iff (x - 8)(y - 11) = 105',
            reason: 'Check by expanding: $(x - 8)(y - 11) = xy - 11x - 8y + 88$.',
            highlight: true,
          },
        ],
        math: ['xy - 11x - 8y = 17 \\xrightarrow{+88} (x - 8)(y - 11) = 105'],
        note: 'Rearranging and adding $88$ factors the equation cleanly into $(x - 8)(y - 11) = 105$, turning solution counting into a divisor count.',
        isKeyManipulation: true,
        tag: 'c11-sfft',
        chips: [{ text: '$(x - 8)(y - 11) = 105$', tone: 'gold', tag: 'c11-sfft' }],
      },
      {
        label: '2. Biject solutions with nonzero integer divisors of 105',
        whyMove: 'Notice the domain is all integers $(x, y) \\in \\mathbb{Z}^2$ (not positive integers), so every nonzero divisor $d \\mid 105$, positive or negative, produces a unique valid pair.',
        lines: [
          {
            math: 'd := x - 8 \\implies d \\mid 105 \\;\\land\\; d \\neq 0 \\implies (x, y) = \\left(8 + d,\\; 11 + \\frac{105}{d}\\right)',
            reason: 'Each integer solution fixes a nonzero divisor $d \\mid 105$ with distinct $d$ giving distinct $x = 8 + d$, and conversely every nonzero divisor $d \\mid 105$ yields an integer solution in $\\mathbb{Z}^2$.',
            highlight: true,
          },
          {
            math: '\\text{Example negative divisor } d = -1:\\; (x, y) = (7, -94) \\implies 11(7) + 8(-94) + 17 = -658 = 7(-94)',
            reason: 'Confirms negative divisors generate genuine integer solutions in $\\mathbb{Z}^2$.',
          },
        ],
        math: ['(x, y) = \\left(8 + d,\\; 11 + \\frac{105}{d}\\right) \\qquad (d \\in \\mathbb{Z} \\setminus \\{0\\},\\; d \\mid 105)'],
        note: 'Setting $d = x - 8$ establishes a one-to-one correspondence between integer solutions $(x, y) \\in \\mathbb{Z}^2$ and all nonzero (positive and negative) integer divisors $d \\mid 105$.',
        tag: 'c11-bij',
        chips: [{ text: '$d \\in \\mathbb{Z},\\; d \\mid 105$', tone: 'blue', tag: 'c11-bij' }],
      },
      {
        label: '3. Count all signed divisors of 105',
        lines: [
          {
            math: '105 = 3^1 \\cdot 5^1 \\cdot 7^1 \\implies \\tau(105) = (1 + 1)(1 + 1)(1 + 1) = 8 \\text{ positive divisors}',
            reason: 'Count positive divisors using Thm 2.13(5).',
          },
          {
            math: '\\#\\{\\text{signed divisors of } 105\\} = 2\\tau(105) = 2 \\cdot 8 = 16 \\text{ integer pairs } (x, y)',
            reason: 'Double to include the negative of every positive divisor, proving there are exactly $16$ pairs.',
            highlight: true,
          },
        ],
        math: ['105 = 3^1 \\cdot 5^1 \\cdot 7^1 \\implies \\tau(105) = 2\\cdot 2\\cdot 2 = 8 \\implies 2\\tau(105) = 16 \\text{ pairs}'],
        note: 'Because $105 = 3 \\cdot 5 \\cdot 7$ has $\\tau(105) = 8$ positive divisors, counting both signs gives $2\\tau(105) = 16$ integer pairs $(x, y)$.',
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
        whyMove: 'Decode $a * b = \\operatorname{lcm}(a, b)/\\gcd(a, b)$ at a single prime $p$ via Theorem 2.13(3) so the algebraic behavior of $*$ becomes transparent.',
        lines: [
          {
            math: '\\gcd(a, b) \\mid a \\mid \\operatorname{lcm}(a, b) \\implies a * b = \\frac{\\operatorname{lcm}(a, b)}{\\gcd(a, b)} \\in \\mathbb{Z}_{>0}',
            reason: 'By transitivity (Thm 1.5(d)), the quotient is always a positive integer.',
          },
          {
            math: 'v_p(a * b) = \\max\\bigl(v_p(a), v_p(b)\\bigr) - \\min\\bigl(v_p(a), v_p(b)\\bigr) = |v_p(a) - v_p(b)|',
            reason: 'At every prime $p$, $*$ simply takes the absolute difference of exponents.',
            highlight: true,
          },
        ],
        math: ['v_p(a * b) = v_p(\\operatorname{lcm}(a, b)) - v_p(\\gcd(a, b)) = \\max(v_p(a), v_p(b)) - \\min(v_p(a), v_p(b)) = |v_p(a) - v_p(b)|'],
        note: 'Translating into $p$-adic valuations via Theorem 2.13(3) reveals $v_p(a * b) = |v_p(a) - v_p(b)|$, immediately showing how to check closure, identity, and associativity.',
        isKeyManipulation: true,
        tag: 'i16u48-vp',
        chips: [{ text: '$v_p(a * b) = |v_p(a) - v_p(b)|$', tone: 'gold', tag: 'i16u48-vp' }],
      },
      {
        label: '2. Verify properties (a) closure and (c) identity',
        lines: [
          {
            math: '\\text{(a) Closure: } |v_p(a) - v_p(b)| \\ge 0 \\;(\\forall p) \\implies a * b \\in \\mathbb{Z}_{>0} = S',
            reason: 'Equivalently, $\\gcd(a, b) \\mid \\operatorname{lcm}(a, b)$ ensures $a * b$ is always a positive integer.',
          },
          {
            math: '\\text{(c) Identity } i = 1:\\quad a * 1 = \\frac{\\operatorname{lcm}(a, 1)}{\\gcd(a, 1)} = \\frac{a}{1} = a \\qquad (\\forall\\, a \\in S)',
            reason: 'In exponents, $|v_p(a) - 0| = v_p(a)$ for every prime $p$, so $i = 1$ works.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(a,b) \\mid a \\mid \\operatorname{lcm}(a,b) \\implies \\gcd(a,b) \\mid \\operatorname{lcm}(a,b) \\implies a * b \\in \\mathbb{Z}_{>0} = S',
          'i = 1 \\in S:\\quad a * 1 = \\frac{\\operatorname{lcm}(a, 1)}{\\gcd(a, 1)} = \\frac{a}{1} = a \\quad (\\forall a \\in S)',
        ],
        note: 'Both (a) closure and (c) existence of an identity element ($i = 1$) hold for all $a, b \\in S$.',
        tag: 'i16u48-ac',
        chips: [{ text: '(a) & (c) hold ($i = 1$)', tone: 'blue', tag: 'i16u48-ac' }],
      },
      {
        label: '3. Disprove property (b) associativity on (2, 4, 8)',
        whyMove: 'Because $|x - y|$ on $\\mathbb{Z}_{\\ge 0}$ fails associativity as soon as exponents go above $1$, plug in powers of $2$ with exponents $(1, 2, 3)$, i.e. $(2, 4, 8)$.',
        lines: [
          {
            math: '(2 * 4) * 8 = \\frac{4}{2} * 8 = 2 * 8 = \\frac{8}{2} = 4 \\qquad (||1 - 2| - 3| = |1 - 3| = 2)',
            reason: 'Evaluate the left-parenthesized triple directly.',
          },
          {
            math: '2 * (4 * 8) = 2 * \\frac{8}{4} = 2 * 2 = \\frac{2}{2} = 1 \\neq 4 \\qquad (|1 - |2 - 3|| = |1 - 1| = 0)',
            reason: 'Since $4 \\neq 1$, associativity (b) fails, proving that exactly two of the three properties hold.',
            highlight: true,
          },
        ],
        math: [
          '(2 * 4) * 8 = \\frac{4}{2} * 8 = 2 * 8 = \\frac{8}{2} = 4',
          '2 * (4 * 8) = 2 * \\frac{8}{4} = 2 * 2 = \\frac{2}{2} = 1 \\neq 4',
        ],
        note: 'On $(2, 4, 8)$, $(2 * 4) * 8 = 4 \\neq 1 = 2 * (4 * 8)$, disproving associativity (b) and showing that exactly two of the three properties hold.',
        tag: 'i16u48-b',
        chips: [{ text: '(b) fails: $4 \\neq 1$', tone: 'green', tag: 'i16u48-b' }],
      },
    ],
    takeaway:
      'Rewriting $\\gcd$–$\\operatorname{lcm}$ operations in valuation coordinates reveals their algebraic structure immediately: $\\operatorname{lcm}(a, b)/\\gcd(a, b)$ corresponds to $|x - y|$ on exponents, which has identity $0$ ($i = 1$) but is not associative.',
    pitfall:
      'Testing associativity only on squarefree integers (where exponents lie in $\\{0, 1\\}$ and $|x - y|$ has the same parity as $x + y$, which is associative) creates a false positive; you need exponents at least $2$ and $3$, such as $(2, 4, 8)$, to break $|x - y|$ associativity.',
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
        whyMove: 'Because $\\gcd(a, b) = 1$, no prime can be shared between $a$ and $b$: each full prime-power block $2^2, 3^3, 5^5, 7^7$ moves as an indivisible piece to $a$ or to $b$.',
        lines: [
          {
            math: 'N = 2^2 \\cdot 3^3 \\cdot 5^5 \\cdot 7^7, \\qquad ab = N,\\; \\gcd(a, b) = 1',
            reason: 'By Thm 2.13(1, 3), $v_p(a) + v_p(b) = v_p(N)$ and $\\min(v_p(a), v_p(b)) = 0$ at each prime $p$.',
          },
          {
            math: '\\forall\\, p \\in \\{2, 3, 5, 7\\}:\\; \\bigl(v_p(a), v_p(b)\\bigr) \\in \\bigl\\{(v_p(N), 0),\\; (0, v_p(N))\\bigr\\} \\implies 2^4 = 16',
            reason: 'Four independent binary choices (exponents $2, 3, 5, 7$ do not affect the count at all).',
            highlight: true,
          },
        ],
        math: ['N = 2^2 \\cdot 3^3 \\cdot 5^5 \\cdot 7^7', '\\gcd(a, b) = 1 \\implies \\forall p \\in \\{2,3,5,7\\},\\; p^{v_p(N)} \\mid a \\text{ or } p^{v_p(N)} \\mid b \\implies 2^4 = 16'],
        note: 'Each of the four prime-power blocks goes wholly to $a$ or wholly to $b$, yielding $2^4 = 16$ ordered coprime pairs $(a, b)$ with $ab = N$.',
        isKeyManipulation: true,
        tag: 'i21-blocks',
        chips: [{ text: '$2^4 = 16$ ordered pairs', tone: 'gold', tag: 'i21-blocks' }],
      },
      {
        label: '2. Remove trivial pairs and account for 1 < a < b',
        lines: [
          {
            math: '\\text{Exclude } (1, N) \\text{ and } (N, 1) \\implies 16 - 2 = 14 \\text{ ordered pairs with } a > 1,\\; b > 1',
            reason: 'The prompt requires $1 < a < b$, so neither factor can equal $1$.',
          },
          {
            math: 'a = b \\implies 1 = \\gcd(a, b) = \\gcd(a, a) = a \\;(\\text{impossible since } a > 1) \\implies a \\neq b',
            reason: 'Every surviving pair $(a, b)$ pairs with $(b, a)$, with exactly one satisfying $a < b$.',
          },
          {
            math: '\\frac{14}{2} = 7 \\text{ pairs with } 1 < a < b',
            reason: 'Halving the $14$ ordered nontrivial pairs leaves $7$ valid pairs.',
            highlight: true,
          },
        ],
        math: ['16 - 2 = 14 \\text{ ordered pairs with } a > 1,\\; b > 1', 'a \\neq b \\;(\\text{else } a = \\gcd(a,a) = 1) \\implies \\frac{14}{2} = 7 \\text{ ways}'],
        note: 'Removing $(1, N)$ and $(N, 1)$ leaves $14$ ordered pairs with $a, b > 1$; since $a = b > 1$ breaks $\\gcd(a, b) = 1$, halving yields $14/2 = 7$ pairs with $1 < a < b$.',
        tag: 'i21-half',
        chips: [{ text: '$(2^4 - 2)/2 = 7$', tone: 'blue', tag: 'i21-half' }],
      },
      {
        label: '3. Confirm option (C) and the general formula',
        lines: [
          {
            math: 'k \\text{ distinct primes} \\implies \\frac{2^k - 2}{2} = 2^{k-1} - 1; \\qquad k = 4 \\implies 2^3 - 1 = 7 \\quad (\\text{Option C})',
            reason: 'Depends solely on the count $k = 4$ of distinct prime factors of $N$.',
            highlight: true,
          },
        ],
        math: ['\\text{General } k \\text{ distinct primes}:\\quad \\frac{2^k - 2}{2} = 2^{k-1} - 1 = 2^3 - 1 = 7 \\quad \\text{Option (C)}'],
        note: 'For any $N$ with $k$ distinct prime factors, the count is $2^{k-1} - 1$; at $k = 4$ this gives $7$, Option (C).',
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
        whyMove: 'Factor $1000 = 2^3 \\cdot 5^3$ so Theorem 2.13(1) turns the single product equation $abc = 1000$ into two completely independent additive equations on nonnegative exponents.',
        lines: [
          {
            math: '1000 = 2^3 \\cdot 5^3 \\implies a = 2^{x_1} 5^{y_1},\\; b = 2^{x_2} 5^{y_2},\\; c = 2^{x_3} 5^{y_3}',
            reason: 'No prime other than $2$ or $5$ can divide $a, b,$ or $c$.',
          },
          {
            math: 'x_1 + x_2 + x_3 = 3 \\quad \\text{and} \\quad y_1 + y_2 + y_3 = 3 \\qquad (x_i, y_i \\in \\mathbb{Z}_{\\ge 0})',
            reason: 'By uniqueness in Thm 2.7, the exponents of $2$ sum to $3$ and the exponents of $5$ sum to $3$ independently.',
            highlight: true,
          },
        ],
        math: [
          '1000 = 2^3 \\cdot 5^3 \\implies a = 2^{x_1} 5^{y_1},\\; b = 2^{x_2} 5^{y_2},\\; c = 2^{x_3} 5^{y_3}',
          'x_1 + x_2 + x_3 = 3 \\quad \\text{and} \\quad y_1 + y_2 + y_3 = 3 \\qquad (x_i, y_i \\in \\mathbb{Z}_{\\ge 0})',
        ],
        note: 'Factoring $1000 = 2^3 \\cdot 5^3$ bijects positive integer triples $(a, b, c)$ with independent nonnegative solutions to $x_1 + x_2 + x_3 = 3$ and $y_1 + y_2 + y_3 = 3$.',
        isKeyManipulation: true,
        tag: 'i16m24-dec',
        chips: [{ text: '$\\sum x_i = 3,\\; \\sum y_i = 3$', tone: 'gold', tag: 'i16m24-dec' }],
      },
      {
        label: '2. Count each prime via stars-and-bars',
        lines: [
          {
            math: '\\#\\{(x_1, x_2, x_3) \\in \\mathbb{Z}_{\\ge 0}^3 : x_1 + x_2 + x_3 = 3\\} = \\binom{3 + 3 - 1}{3 - 1} = \\binom{5}{2} = 10',
            reason: 'Place $2$ dividers among $3$ stars ($3$ exponents summing to $3$); zero exponents are allowed because $2^0 = 1$.',
            highlight: true,
          },
          {
            math: '\\#\\{(y_1, y_2, y_3) \\in \\mathbb{Z}_{\\ge 0}^3 : y_1 + y_2 + y_3 = 3\\} = \\binom{5}{2} = 10',
            reason: 'Identical count at $p = 5$.',
          },
        ],
        math: ['\\#\\{(x_1, x_2, x_3)\\} = \\binom{3 + 3 - 1}{3 - 1} = \\binom{5}{2} = 10, \\qquad \\#\\{(y_1, y_2, y_3)\\} = \\binom{5}{2} = 10'],
        note: 'Stars-and-bars gives $\\binom{5}{2} = 10$ valid exponent triples at $p = 2$ and $10$ valid exponent triples at $p = 5$.',
        tag: 'i16m24-sb',
        chips: [{ text: '$\\binom{5}{2} = 10$ per prime', tone: 'blue', tag: 'i16m24-sb' }],
      },
      {
        label: '3. Multiply independent counts for option (B)',
        lines: [
          {
            math: '\\text{Total ordered triplets } (a, b, c) = 10 \\times 10 = 100 \\qquad (\\text{Option B})',
            reason: 'Do not divide by $3!$ because the prompt asks for ordered triplets (not necessarily distinct).',
            highlight: true,
          },
        ],
        math: ['10 \\times 10 = 100 \\text{ ordered triplets} \\quad \\Longrightarrow \\quad \\text{Option (B)}'],
        note: 'Multiplying the independent prime counts yields $10 \\times 10 = 100$ ordered triplets $(a, b, c)$, confirming Option (B).',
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
      'Every entry in the $30$-term block is at least $7$, so any prime inside it must avoid multiples of $2, 3,$ and $5$. Count how many remainders upon division by $30$ are coprime to $30$, then check the earliest block $n = 1$.',
    keyIdea:
      'Two details stand out right away: the block has length $30 = 2 \\cdot 3 \\cdot 5$, and its smallest possible entry is $n + 6 \\ge 7 > 5$.\n\nNo prime in the block can be divisible by $2, 3,$ or $5$, so sieving out their multiples caps the count at $8$ coprime remainders (later denoted $\\varphi(30) = 8$, introduced in Chapter 5, Def 5.6), after which we test $n = 1$ to see if $8$ is achieved.',
    steps: [
      {
        label: '1. Force coprimality to 30 = 2 · 3 · 5',
        whyMove: 'Check the size of the smallest entry first: $n \\ge 1$ guarantees every term is at least $7$, strictly past the primes $2, 3,$ and $5$.',
        lines: [
          {
            math: 'S_n := \\{n + 6, n + 7, \\dots, n + 35\\}, \\qquad |S_n| = 30',
            reason: 'The window always contains exactly $30 = 2 \\cdot 3 \\cdot 5$ consecutive integers.',
          },
          {
            math: 'n \\ge 1 \\implies \\forall x \\in S_n,\\; x \\ge 7 > 5 \\implies \\bigl(x \\text{ prime} \\implies \\gcd(x, 30) = 1\\bigr)',
            reason: 'Any $x \\ge 7$ divisible by $2, 3,$ or $5$ has a proper divisor and is composite, so primes in $S_n$ share no factor with $30$.',
            highlight: true,
          },
        ],
        math: [
          'S_n := \\{n + 6, n + 7, \\dots, n + 35\\}, \\qquad |S_n| = 30',
          'n \\ge 1 \\implies \\forall x \\in S_n,\\; x \\ge 7 > 5 \\implies \\bigl(x \\text{ prime} \\implies \\gcd(x, 30) = 1\\bigr)',
        ],
        note: 'Because $n \\ge 1$ keeps every entry $x \\in S_n$ at or above $7$, any multiple of $2, 3,$ or $5$ inside $S_n$ is composite; every prime in $S_n$ therefore satisfies $\\gcd(x, 30) = 1$.',
        tag: 'wheel',
        chips: [{ text: '$\\gcd(x, 30) = 1$', tone: 'blue', tag: 'wheel' }],
      },
      {
        label: '2. Sieve out multiples of 2 and 3',
        whyMove: 'Strip multiples of $2$ and $3$ before $5$ so the surviving terms sit cleanly in blocks of $6$ as $6k \\pm 1$.',
        lines: [
          {
            math: '\\text{Multiples of } 2 \\text{ in } S_n: \\frac{30}{2} = 15, \\qquad \\text{Multiples of } 3 \\text{ in } S_n: \\frac{30}{3} = 10 \\; (5 \\text{ even, } 5 \\text{ odd})',
            reason: 'Each full period of $6$ consecutive integers contains $3$ even numbers and $2$ multiples of $3$, one of which is even (divisible by $6$).',
          },
          {
            math: '30 - 15 - 5 = 10 \\text{ survivors of the form } 6k + 1 \\text{ or } 6k - 1',
            reason: 'Removing $15$ even terms and $5$ odd multiples of $3$ leaves $10$ integers coprime to $6$ (two in each of the five $6$-term blocks).',
            highlight: true,
          },
        ],
        math: [
          '30 \\xrightarrow{\\text{remove } 2 \\mid x} 15 \\text{ odd integers} \\xrightarrow{\\text{remove } 3 \\mid x} 15 - 5 = 10 \\text{ integers } (6k \\pm 1)',
        ],
        note: 'Across five consecutive blocks of $6$, removing $15$ even integers and $5$ odd multiples of $3$ leaves exactly $10$ integers of the form $6k \\pm 1$.',
        isKeyManipulation: true,
        tag: 'div3',
        chips: [
          { text: '$-15$ even, $-5$ odd div by $3$', tone: 'red', tag: 'div2' },
          { text: '$10$ remain ($6k \\pm 1$)', tone: 'gold', tag: 'div3' },
        ],
      },
      {
        label: '3. Sieve multiples of 5 to leave 8 coprime candidates',
        whyMove: 'Track the five $6k + 1$ terms and five $6k - 1$ terms separately: since $\\gcd(6, 5) = 1$, each $5$-term run hits every remainder upon division by $5$ once.',
        lines: [
          {
            math: '5 \\mid \\bigl((6k + 1) - (6k\' + 1)\\bigr) = 6(k - k\') \\xrightarrow{\\text{Thm 1.8(d)}} 5 \\mid (k - k\')',
            reason: 'Five consecutive values of $k$ produce five distinct remainders upon division by $5$, so exactly one of the five $6k + 1$ terms is divisible by $5$ (and likewise one of the five $6k - 1$ terms).',
          },
          {
            math: '\\#\\{x \\in S_n : \\gcd(x, 30) = 1\\} = 10 - 2 = 8 \\quad (\\text{remainders } \\{1, 7, 11, 13, 17, 19, 23, 29\\} \\text{ on division by } 30)',
            reason: 'Removing those $2$ multiples of $5$ leaves exactly $8$ candidates in every $30$-term window (a count later denoted $\\varphi(30) = 8$, introduced in Chapter 5, Def 5.6).',
            highlight: true,
          },
        ],
        math: [
          '\\text{Five terms } 6k + 1 \\;\\text{ and five terms } 6k - 1 \\text{ (each over } 5 \\text{ consecutive } k\\text{)} \\implies 2 \\text{ divisible by } 5',
          '\\#\\{x \\in S_n : \\gcd(x, 30) = 1\\} = 10 - 2 = 8 \\quad (\\text{remainders } \\{1, 7, 11, 13, 17, 19, 23, 29\\} \\text{ on division by } 30)',
        ],
        note: 'The $10$ survivors split into five terms $6k + 1$ and five terms $6k - 1$ over consecutive $k$ (the two index ranges can shift by $1$, as in $S_6 = \\{12, \\dots, 41\\}$).\n\nSince $\\gcd(6, 5) = 1$, Theorem 1.8(d) ensures each $5$-term run contains exactly one multiple of $5$, leaving $10 - 2 = 8$ integers coprime to $30$ (later denoted $\\varphi(30) = 8$).',
        isKeyManipulation: true,
        tag: 'surv',
        chips: [
          { text: '$-2$ multiples of $5$', tone: 'violet', tag: 'div5' },
          { text: '$\\le 8$ coprime candidates', tone: 'blue', tag: 'surv' },
        ],
      },
      {
        label: '4. Verify attainability at n = 1',
        whyMove: 'An upper bound $\\le 8$ is only half the answer; pick the smallest window $n = 1$ because every entry in $[7, 36]$ lies strictly below $7^2 = 49$.',
        lines: [
          {
            math: 'S_1 = \\{7, 8, \\dots, 36\\}: \\quad \\text{coprime to } 30 \\text{ are } \\{7, 11, 13, 17, 19, 23, 29, 31\\}',
            reason: 'Any $x \\in [7, 36]$ with $\\gcd(x, 30) = 1$ has no prime divisor $\\le 5$; since $\\lfloor\\sqrt{36}\\rfloor = 6$, Theorem 2.4 forces all $8$ survivors to be prime.',
            highlight: true,
          },
          {
            math: '\\max \\#\\{\\text{primes in } S_n\\} = 8 \\quad \\Longrightarrow \\quad \\text{Option (B)}',
            reason: 'Upper bound $8$ and explicit witness $n = 1$ together fix the maximum at $8$.',
          },
        ],
        math: ['S_1 = \\{7, 8, \\dots, 36\\}:\\quad 7, 11, 13, 17, 19, 23, 29, 31 \\quad (\\text{all } 8 \\text{ are prime})'],
        note: 'At $n = 1$, every $x \\in [7, 36]$ coprime to $30$ avoids prime divisors $2, 3, 5$ and lies below $7^2 = 49$, so Theorem 2.4 makes all eight survivors $7, 11, 13, 17, 19, 23, 29, 31$ prime, confirming Option (B).',
        tag: 'prime',
        chips: [{ text: 'Option (B) · $8$', tone: 'green', tag: 'prime' }],
      },
    ],
    takeaway:
      'In any interval of $30$ consecutive integers all greater than $5$, at most $8$ entries are coprime to $30$ (later written $\\varphi(30) = 8$); whenever maximizing primes in a sliding window, combine a small-primorial sieve upper bound with a concrete check at the smallest allowed start.',
    pitfall:
      'Showing the sieve cap $\\le 8$ is only half of the proof: you must exhibit a window (here $n = 1$, where every entry lies below $7^2 = 49$) where all $8$ coprime candidates are prime, since larger windows such as $S_{15} = \\{21, \\dots, 50\\}$ lose a candidate to $49 = 7^2$.',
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
        whyMove: 'Cancel $9900!$ to expose $M$ as a run of $100$ consecutive integers, then use the Division Algorithm (Thm 1.3) to place a multiple of every prime $p \\le 100$ inside that run.',
        lines: [
          {
            math: 'M := \\frac{10000!}{9900!} = 9901 \\cdot 9902 \\cdots 10000',
            reason: 'There are $10000 - 9901 + 1 = 100$ consecutive integers in the product.',
          },
          {
            math: '\\forall\\text{ prime } p \\le 100:\\; 9901 \\text{ leaves remainder } r \\in \\{0, 1, \\dots, p - 1\\} \\text{ on division by } p',
            reason: 'Apply the Division Algorithm (Thm 1.3) to $9901$ and $p$.',
          },
          {
            math: 'r = 0 \\implies p \\mid 9901; \\qquad r \\ge 1 \\implies p \\mid \\bigl(9901 + (p - r)\\bigr) \\le 9900 + p \\le 10000 \\implies p \\mid M',
            reason: 'Either $9901$ itself or $9901 + (p - r) \\in [9902, 10000]$ is a multiple of $p$, so every prime $p \\le 100$ divides $M$.',
            highlight: true,
          },
        ],
        math: ['M := \\frac{10000!}{9900!} = 9901 \\cdot 9902 \\cdots 10000', '\\forall p \\le 100:\\; [9901, 10000] \\text{ contains a multiple of } p \\implies p \\mid M'],
        note: 'Canceling $9900!$ writes $M = 9901 \\cdot 9902 \\cdots 10000$ as $100$ consecutive integers. By the Division Algorithm (Thm 1.3), every prime $p \\le 100$ has a multiple inside $[9901, 10000]$ and therefore divides $M$.',
        isKeyManipulation: true,
        tag: 'i24q16-block',
        chips: [{ text: '$\\forall p \\le 100,\\; p \\mid M$', tone: 'gold', tag: 'i24q16-block' }],
      },
      {
        label: '2. Lower-bound any composite n coprime to M',
        whyMove: 'Use the word "composite": a composite number has at least two prime factors (Thm 2.7), and both must avoid all primes $\\le 100$.',
        lines: [
          {
            math: '\\gcd(n, M) = 1 \\;\\land\\; (\\forall p \\le 100,\\; p \\mid M) \\implies \\text{every prime factor of } n \\text{ satisfies } p \\ge 101',
            reason: 'The first prime strictly greater than $100$ is $101$.',
          },
          {
            math: 'n \\text{ composite} \\xrightarrow{\\text{Thm 2.7}} n = p_1 p_2 \\cdots p_k \\; (k \\ge 2) \\implies n \\ge 101^2 = 10201 > 10000',
            reason: 'Such a composite $n$ exists by Thm 2.9: for any prime $q > 10000$, $q^2$ is composite and coprime to $M$.',
            highlight: true,
          },
        ],
        math: ['\\gcd(n, M) = 1 \\implies \\forall p \\mid n,\\; p \\ge 101', 'n \\text{ composite} \\implies n \\ge 101^2 = 10201 > 10000'],
        note: 'Since $\\gcd(n, M) = 1$, every prime factor of $n$ is at least $101$. Because $n$ is composite, Theorem 2.7 gives at least two prime factors, forcing $n \\ge 101^2 = 10201 > 10000$ (with existence ensured by $q^2$ for any prime $q > 10000$ from Thm 2.9).',
        tag: 'i24q16-bd',
        chips: [{ text: '$n \\ge 101^2 = 10201 > 10000$', tone: 'blue', tag: 'i24q16-bd' }],
      },
      {
        label: '3. Confirm option (D) and note the exact value',
        lines: [
          {
            math: 'n \\ge 10201 > 10000 \\quad \\Longrightarrow \\quad \\text{Option (D)}',
            reason: 'No further computation is needed to pick the right option.',
            highlight: true,
          },
          {
            math: '101 \\mid 9999,\\; 103 \\mid 9991,\\; 107 \\mid 9951,\\; 109 \\mid 9919,\\; 113 \\mid 9944,\\; 127 \\mid 9906,\\; 131 \\mid 9956',
            reason: 'Bonus check: all primes in $[101, 131]$ still hit $[9901, 10000]$, while $137 \\cdot 72 = 9864 < 9901 < 10000 < 10001 = 137 \\cdot 73$, so the exact minimum is $n = 137^2 = 18769$.',
          },
        ],
        math: ['\\text{Option (D): } n > 10000 \\qquad (\\text{exact smallest } n = 137^2 = 18769)'],
        note: 'Thus $n > 10000$, confirming Option (D). As a sanity check, primes $101$ through $131$ all divide $M$, whereas $137 \\cdot 72 = 9864$ and $137 \\cdot 73 = 10001$ straddle the interval, making the exact smallest value $n = 137^2 = 18769$.',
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
        label: '1. Split off the odd part of n = 2ʳk',
        whyMove: 'Factor out all powers of $2$ from $n$ first, because $X^k + Y^k$ admits the algebraic factor $X + Y$ whenever $k$ is odd (Thm 2.15(2)).',
        lines: [
          {
            math: 'n = 2^r k \\quad (r = v_2(n) \\ge 0,\\; k \\ge 1 \\text{ odd}), \\qquad X := a^{2^r} \\ge 2,\\; Y := b^{2^r} \\ge 2',
            reason: 'Since $a, b \\ge 2$ and $2^r \\ge 1$, both grouped bases $X$ and $Y$ are integers at least $2$.',
          },
          {
            math: 'k \\ge 3 \\text{ odd} \\xrightarrow{\\text{Thm 2.15(2)}} a^n + b^n = X^k + Y^k = (X + Y)\\bigl(X^{k-1} - X^{k-2}Y + \\cdots + Y^{k-1}\\bigr)',
            reason: 'Any odd divisor $k \\ge 3$ of $n$ splits $a^n + b^n$ into an integer product.',
            highlight: true,
          },
        ],
        math: [
          'n = 2^r k \\; (r = v_2(n) \\ge 0,\\; k \\ge 1 \\text{ odd}), \\qquad X := a^{2^r} \\ge 2,\\; Y := b^{2^r} \\ge 2',
          'k \\ge 3 \\implies a^n + b^n = X^k + Y^k = (X + Y)\\bigl(X^{k-1} - X^{k-2}Y + \\cdots + Y^{k-1}\\bigr)',
        ],
        note: 'Writing $n = 2^r k$ with $k \\ge 1$ odd and setting $X = a^{2^r} \\ge 2$, $Y = b^{2^r} \\ge 2$ lets Theorem 2.15(2) factor $a^n + b^n = X^k + Y^k$ whenever $k \\ge 3$.',
        isKeyManipulation: true,
        tag: 'i16u30-odd',
        chips: [{ text: '$X^k + Y^k = (X+Y)(\\cdots)$', tone: 'gold', tag: 'i16u30-odd' }],
      },
      {
        label: '2. Verify both factors exceed 1 to force k = 1',
        whyMove: 'An algebraic factorization only proves compositeness after checking that neither factor equals $1$.',
        lines: [
          {
            math: 'X, Y \\ge 2 \\implies X + Y \\ge 4 > 1',
            reason: 'The first factor is strictly greater than $1$.',
          },
          {
            math: 'k \\ge 3 \\implies X^k > X \\;\\land\\; Y^k > Y \\implies X^k + Y^k > X + Y \\implies \\frac{X^k + Y^k}{X + Y} > 1',
            reason: 'The integer quotient is strictly greater than $1$, so $a^n + b^n$ is composite whenever $k \\ge 3$.',
            highlight: true,
          },
          {
            math: 'a^n + b^n \\text{ prime} \\implies k = 1; \\qquad n > 1 \\implies r \\ge 1 \\implies n = 2^r',
            reason: 'Ruling out every odd factor $k \\ge 3$ forces $n$ to be a power of $2$.',
          },
        ],
        math: ['X + Y \\ge 4 > 1, \\qquad X^k > X \\text{ and } Y^k > Y \\implies \\frac{X^k + Y^k}{X + Y} > 1'],
        note: 'Since $X, Y \\ge 2$ and $k \\ge 3$, we have $X + Y \\ge 4 > 1$ and $X^k + Y^k > X + Y$, so both integer factors exceed $1$. Primality therefore forces $k = 1$, and $n > 1$ forces $n = 2^r$ with $r \\ge 1$.',
        tag: 'i16u30-pow2',
        chips: [{ text: '$k = 1 \\implies n = 2^r$', tone: 'blue', tag: 'i16u30-pow2' }],
      },
      {
        label: '3. Show that n = 2 is not forced for option (B)',
        whyMove: 'Distinguish Option (A) from Option (B) by testing the next power of $2$, namely $n = 4$, on the smallest coprime bases $(a, b) = (2, 3)$.',
        lines: [
          {
            math: 'n = 4,\\; (a, b) = (2, 3): \\quad 2^4 + 3^4 = 16 + 81 = 97',
            reason: 'Choosing opposite parity keeps $a^4 + b^4$ odd.',
          },
          {
            math: '\\lfloor\\sqrt{97}\\rfloor = 9 \\;\\text{ and }\\; 2, 3, 5, 7 \\nmid 97 \\xrightarrow{\\text{Thm 2.4}} 97 \\text{ is prime} \\implies \\text{Option (B)}',
            reason: 'Thus $n = 4$ works, so $n$ need not equal $2$ but must be a power of $2$.',
            highlight: true,
          },
        ],
        math: ['n = 4,\\; (a, b) = (2, 3):\\quad 2^4 + 3^4 = 16 + 81 = 97 \\text{ (prime, since } \\lfloor\\sqrt{97}\\rfloor = 9 \\text{ and } 2,3,5,7 \\nmid 97\\text{)}'],
        note: 'At $n = 4$ and $(a, b) = (2, 3)$, we get $2^4 + 3^4 = 97$, which is prime by Theorem 2.4 since none of $2, 3, 5, 7$ divides $97$. Hence $n$ need not be $2$ but must be a power of $2$, confirming Option (B).',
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
        whyMove: 'Write the identity $a^2 - (a + b)a + ab = 0$ and complete the square so only the two rational quantities $a + b$ and $ab$ appear.',
        lines: [
          {
            math: 'a^2 - (a + b)a + ab = 0 \\implies \\left(a - \\frac{a + b}{2}\\right)^2 = \\frac{(a + b)^2 - 4ab}{4}',
            reason: 'Expanding $a^2 - (a + b)a + ab$ gives $0$ identically, and completing the square isolates $a$.',
          },
          {
            math: 'r := \\frac{a + b}{2} \\in \\mathbb{Q}, \\quad s := \\frac{(a + b)^2 - 4ab}{4} \\in \\mathbb{Q} \\implies a = r \\pm \\sqrt{s}',
            reason: 'Both $r$ and $s$ are rational because $a + b \\in \\mathbb{Q}$ and $ab \\in \\mathbb{Q}$.',
            highlight: true,
          },
          {
            math: 'a \\in \\mathbb{R} \\setminus \\mathbb{Q},\\; r \\in \\mathbb{Q} \\implies a - r = \\pm\\sqrt{s} \\in \\mathbb{R} \\setminus \\mathbb{Q} \\implies s > 0 \\;\\land\\; \\sqrt{s} \\notin \\mathbb{Q}',
            reason: 'Since $a - r$ is real and irrational, $s$ cannot be negative or a rational square (if $s = 0$, then $a = r \\in \\mathbb{Q}$).',
          },
        ],
        math: [
          'a^2 - (a + b)a + ab = 0 \\implies \\left(a - \\frac{a + b}{2}\\right)^2 = \\frac{(a + b)^2 - 4ab}{4}',
          'a = r \\pm \\sqrt{s}, \\qquad r := \\frac{a + b}{2} \\in \\mathbb{Q}, \\qquad s := \\frac{(a + b)^2 - 4ab}{4} \\in \\mathbb{Q}',
        ],
        note: 'Completing the square in $a^2 - (a + b)a + ab = 0$ yields $a = r \\pm \\sqrt{s}$ with $r, s \\in \\mathbb{Q}$; irrationality of $a - r$ then forces $s > 0$ and $\\sqrt{s} \\notin \\mathbb{Q}$.',
        tag: 'i16u33-a',
        chips: [{ text: '$a = r \\pm \\sqrt{s}$', tone: 'blue', tag: 'i16u33-a' }],
      },
      {
        label: '2. Part (b)(i): choose b₁ from {-a, 1 - a}',
        whyMove: 'Try $b_1 = -a$ to make $a + b_1 = 0 \\in \\mathbb{Q}$. If that makes $ab_1 = -a^2$ rational (as for $a = \\sqrt{2}$), shift the sum from $0$ to $1$ with $b_1 = 1 - a$.',
        lines: [
          {
            math: '\\text{Case 1 } (a^2 \\notin \\mathbb{Q}): \\quad b_1 = -a \\implies a + b_1 = 0 \\in \\mathbb{Q}, \\quad ab_1 = -a^2 \\notin \\mathbb{Q}',
            reason: 'Negating an irrational preserves irrationality, so $-a^2 \\notin \\mathbb{Q}$.',
          },
          {
            math: '\\text{Case 2 } (a^2 \\in \\mathbb{Q}): \\quad b_1 = 1 - a \\implies a + b_1 = 1 \\in \\mathbb{Q}, \\quad ab_1 = a - a^2 \\notin \\mathbb{Q}',
            reason: 'If $a - a^2 \\in \\mathbb{Q}$, then adding $a^2 \\in \\mathbb{Q}$ would force $a = (a - a^2) + a^2 \\in \\mathbb{Q}$, contradicting $a \\notin \\mathbb{Q}$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{If } -a^2 \\notin \\mathbb{Q}:\\; b_1 = -a \\implies a + b_1 = 0 \\in \\mathbb{Q},\\; ab_1 = -a^2 \\notin \\mathbb{Q}',
          '\\text{If } a^2 \\in \\mathbb{Q}:\\; b_1 = 1 - a \\implies a + b_1 = 1 \\in \\mathbb{Q},\\; ab_1 = a - a^2 \\notin \\mathbb{Q}',
        ],
        note: 'Take $b_1 = -a$ when $a^2 \\notin \\mathbb{Q}$; otherwise $a^2 \\in \\mathbb{Q}$ and $b_1 = 1 - a$ gives $a + b_1 = 1 \\in \\mathbb{Q}$ while $ab_1 = a - a^2 \\notin \\mathbb{Q}$ (adding $a^2 \\in \\mathbb{Q}$ would make $a$ rational).',
        isKeyManipulation: true,
        tag: 'i16u33-bi',
        chips: [{ text: '$b_1 \\in \\{-a,\\, 1-a\\}$', tone: 'gold', tag: 'i16u33-bi' }],
      },
      {
        label: '3. Part (b)(ii): choose b₂ from {1/a, 2/a}',
        whyMove: 'First note $a \\neq 0$ and $1/a \\notin \\mathbb{Q}$. Try $b_2 = 1/a$ to make $ab_2 = 1 \\in \\mathbb{Q}$, and if $a + 1/a \\in \\mathbb{Q}$ (as for $a = 2 + \\sqrt{3}$), double to $b_2 = 2/a$.',
        lines: [
          {
            math: 'a \\notin \\mathbb{Q} \\implies a \\neq 0 \\;\\land\\; \\frac{1}{a} \\notin \\mathbb{Q}',
            reason: 'Zero is rational, and the reciprocal of a nonzero rational is rational (so $1/a \\in \\mathbb{Q}$ would force $a \\in \\mathbb{Q}$).',
          },
          {
            math: '\\text{Case 1 } (a + \\tfrac{1}{a} \\notin \\mathbb{Q}): \\quad b_2 = \\frac{1}{a} \\implies ab_2 = 1 \\in \\mathbb{Q}, \\quad a + b_2 = a + \\frac{1}{a} \\notin \\mathbb{Q}',
            reason: 'Works immediately whenever $a + 1/a$ is irrational.',
          },
          {
            math: '\\text{Case 2 } (a + \\tfrac{1}{a} \\in \\mathbb{Q}): \\quad b_2 = \\frac{2}{a} \\implies ab_2 = 2 \\in \\mathbb{Q}, \\quad a + b_2 = \\left(a + \\frac{1}{a}\\right) + \\frac{1}{a} \\notin \\mathbb{Q}',
            reason: 'A rational number $a + 1/a$ plus an irrational number $1/a$ is always irrational.',
            highlight: true,
          },
        ],
        math: [
          'a \\notin \\mathbb{Q} \\implies a \\neq 0,\\; 1/a \\notin \\mathbb{Q}',
          '\\text{If } a + \\tfrac{1}{a} \\notin \\mathbb{Q}:\\; b_2 = \\frac{1}{a}; \\qquad \\text{if } a + \\tfrac{1}{a} \\in \\mathbb{Q}:\\; b_2 = \\frac{2}{a} \\implies a + b_2 = \\bigl(a + \\tfrac{1}{a}\\bigr) + \\tfrac{1}{a} \\notin \\mathbb{Q}',
        ],
        note: 'Because $a \\notin \\mathbb{Q}$, we have $a \\neq 0$ and $1/a \\notin \\mathbb{Q}$. Set $b_2 = 1/a$ if $a + 1/a \\notin \\mathbb{Q}$, and otherwise set $b_2 = 2/a$ so $ab_2 = 2 \\in \\mathbb{Q}$ while $a + b_2 = (a + 1/a) + 1/a \\notin \\mathbb{Q}$.',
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
        whyMove: 'Give the rational value a name $q \\in \\mathbb{Q}$, clear the nonzero denominator $cx + d$, and gather all multiples of $x$ on one side.',
        lines: [
          {
            math: 'q := \\frac{ax + b}{cx + d} \\in \\mathbb{Q} \\qquad (cx + d \\neq 0)',
            reason: 'The fraction is well-defined and rational by hypothesis.',
          },
          {
            math: 'ax + b = q(cx + d) \\iff (a - qc)x = qd - b',
            reason: 'Both $a - qc$ and $qd - b$ are rational because $a, b, c, d, q \\in \\mathbb{Q}$.',
            highlight: true,
          },
        ],
        math: ['q := \\frac{ax + b}{cx + d} \\in \\mathbb{Q} \\; (cx + d \\neq 0) \\implies (a - qc)x = qd - b'],
        note: 'Setting $q = (ax + b)/(cx + d) \\in \\mathbb{Q}$ and clearing the denominator gives $(a - qc)x = qd - b$, a linear equation in the irrational $x$ whose coefficients $a - qc$ and $qd - b$ are both rational.',
        isKeyManipulation: true,
        tag: 'i26q1-iso',
        chips: [{ text: '$(a - qc)x = qd - b$', tone: 'gold', tag: 'i26q1-iso' }],
      },
      {
        label: '2. Force both rational coefficients to zero',
        whyMove: 'Because $c$ or $d$ could be $0$, stay purely multiplicative: substitute $a = qc$ and $b = qd$ directly into $ad$ and $bc$.',
        lines: [
          {
            math: 'a - qc \\neq 0 \\implies x = \\frac{qd - b}{a - qc} \\in \\mathbb{Q} \\quad (\\bot \\text{ to } x \\notin \\mathbb{Q})',
            reason: 'Dividing by a nonzero rational coefficient would express $x$ as a quotient of rationals.',
          },
          {
            math: 'a - qc = 0 \\implies 0 \\cdot x = qd - b \\implies a = qc \\;\\land\\; b = qd',
            reason: 'Both the coefficient of $x$ and the constant side must vanish.',
          },
          {
            math: 'ad = (qc)d = c(qd) = bc',
            reason: 'Direct substitution proves $ad = bc$ with zero division-by-zero cases.',
            highlight: true,
          },
        ],
        math: ['a - qc \\neq 0 \\implies x = \\frac{qd - b}{a - qc} \\in \\mathbb{Q} \\;(\\text{impossible})', 'a = qc,\\; b = qd \\implies ad = (qc)d = c(qd) = bc'],
        note: 'If $a - qc \\neq 0$, then $x = (qd - b)/(a - qc) \\in \\mathbb{Q}$, contradicting $x \\notin \\mathbb{Q}$. Thus $a = qc$ and $b = qd$, so direct substitution yields $ad = (qc)d = c(qd) = bc$ without ever dividing by $c$ or $d$.',
        tag: 'i26q1-det',
        chips: [{ text: '$ad - bc = 0$', tone: 'blue', tag: 'i26q1-det' }],
      },
      {
        label: '3. Rule out (B)–(D) with a concrete example',
        lines: [
          {
            math: '(a, b, c, d) = (2, 4, 1, 2) \\implies \\frac{2x + 4}{x + 2} = 2 \\in \\mathbb{Q} \\quad (x + 2 \\neq 0 \\text{ since } x \\notin \\mathbb{Q})',
            reason: 'This valid quadruple satisfies $ad = 4 = bc$ while making the fraction identically $2$.',
          },
          {
            math: 'ac = 2 \\neq 8 = bd, \\quad ab = 8 \\neq 2 = cd, \\quad a = 2 \\neq 0 \\implies \\text{Option (A)}',
            reason: 'Options (B), (C), and (D) all fail on $(2, 4, 1, 2)$, leaving Option (A).',
            highlight: true,
          },
        ],
        math: ['(a, b, c, d) = (2, 4, 1, 2) \\implies \\frac{2x + 4}{x + 2} = 2 \\in \\mathbb{Q}, \\quad ac = 2 \\neq 8 = bd,\\; ab = 8 \\neq 2 = cd,\\; a = 2 \\neq 0'],
        note: 'Testing $(a, b, c, d) = (2, 4, 1, 2)$ makes $(2x + 4)/(x + 2) = 2 \\in \\mathbb{Q}$ while violating (B), (C), and (D), confirming Option (A) as the unique necessary identity.',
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
        whyMove: 'Reverse the geometric progression if $0 < r < 1$ so the largest side $ar^2$ is automatically the hypotenuse, then divide Pythagoras by $a^2$.',
        lines: [
          {
            math: '\\text{Sides } a, ar, ar^2 \\; (a > 0,\\; r \\ge 1); \\qquad r = 1 \\implies a^2 + a^2 = 2a^2 \\neq a^2 \\implies r > 1',
            reason: 'Equal sides cannot form a right triangle, so $r > 1$ and $ar^2$ is strictly the longest side (hypotenuse).',
          },
          {
            math: 'a^2 + (ar)^2 = (ar^2)^2 \\xrightarrow{\\div a^2} 1 + r^2 = r^4 \\iff r^4 - r^2 - 1 = 0',
            reason: 'Canceling $a^2 > 0$ produces a quadratic equation in $r^2$.',
          },
          {
            math: 'r^2 = \\frac{1 \\pm \\sqrt{5}}{2} \\xrightarrow{r^2 > 1 > 0} r^2 = \\frac{1 + \\sqrt{5}}{2} =: \\varphi',
            reason: 'Reject $(1 - \\sqrt{5})/2 < 0$ because $r^2 > 0$.',
            highlight: true,
          },
        ],
        math: ['a^2 + (ar)^2 = (ar^2)^2 \\implies r^4 - r^2 - 1 = 0', 'r^2 = \\frac{1 + \\sqrt{5}}{2} =: \\varphi \\quad (r > 1)'],
        note: 'Ordering the GP so $r \\ge 1$ rules out $r = 1$ (since $2a^2 \\neq a^2$) and makes $ar^2$ the hypotenuse. Dividing $a^2 + (ar)^2 = (ar^2)^2$ by $a^2$ and rejecting the negative root fixes $r^2 = (1 + \\sqrt{5})/2 =: \\varphi$.',
        tag: 'i24q5-pyth',
        chips: [{ text: '$r^2 = \\varphi = (1+\\sqrt{5})/2$', tone: 'blue', tag: 'i24q5-pyth' }],
      },
      {
        label: '2. Prove that both r² and r are irrational',
        whyMove: 'If two sides of $T$ were both integers, their ratio (which is $r$, $r^2$, or a reciprocal) would have to be rational; check $r^2$ and $r$ via Theorem 2.16(1).',
        lines: [
          {
            math: '5 \\text{ not a square} \\xrightarrow{\\text{Thm 2.16(1)}} \\sqrt{5} \\notin \\mathbb{Q} \\implies r^2 = \\frac{1 + \\sqrt{5}}{2} \\notin \\mathbb{Q}',
            reason: 'If $(1 + \\sqrt{5})/2 \\in \\mathbb{Q}$, then $\\sqrt{5} = 2r^2 - 1$ would be rational.',
          },
          {
            math: 'r \\in \\mathbb{Q} \\implies r^2 \\in \\mathbb{Q} \\;(\\bot) \\implies r \\notin \\mathbb{Q}',
            reason: 'Both $r$ and $r^2$ are irrational (hence so are $1/r$ and $1/r^2$).',
          },
          {
            math: '\\frac{ar}{a} = r \\notin \\mathbb{Q}, \\quad \\frac{ar^2}{ar} = r \\notin \\mathbb{Q}, \\quad \\frac{ar^2}{a} = r^2 \\notin \\mathbb{Q} \\implies n(T) \\le 1',
            reason: 'No pair of distinct sides has a rational ratio, so at most one side can be an integer.',
            highlight: true,
          },
        ],
        math: ['\\sqrt{5} \\notin \\mathbb{Q} \\xrightarrow{\\text{Thm 2.16(1)}} r^2 = \\frac{1 + \\sqrt{5}}{2} \\notin \\mathbb{Q} \\implies r \\notin \\mathbb{Q}'],
        note: 'Theorem 2.16(1) gives $\\sqrt{5} \\notin \\mathbb{Q}$, forcing $r^2 = (1 + \\sqrt{5})/2 \\notin \\mathbb{Q}$ and hence $r \\notin \\mathbb{Q}$. Because every pair of sides has ratio $r$ or $r^2$ (or a reciprocal), at most one side can be an integer, giving $n(T) \\le 1$.',
        isKeyManipulation: true,
        tag: 'i24q5-irr',
        chips: [{ text: '$r, r^2 \\notin \\mathbb{Q} \\implies n(T) \\le 1$', tone: 'gold', tag: 'i24q5-irr' }],
      },
      {
        label: '3. Exhibit attainment with the Kepler triangle',
        whyMove: 'The ratio bound forbids two integer sides, not one: scale the triangle by choosing $a = 1$ to achieve $n(T) = 1$.',
        lines: [
          {
            math: 'a = 1 \\implies T = (1,\\; \\sqrt{\\varphi},\\; \\varphi): \\quad 1^2 + (\\sqrt{\\varphi})^2 = 1 + \\varphi = \\varphi^2',
            reason: 'The side lengths are in GP with ratio $\\sqrt{\\varphi}$, satisfy Pythagoras, and include the integer side $1$.',
            highlight: true,
          },
          {
            math: 'n(T) = 1 \\;\\text{ achieved} \\implies \\max n(T) = 1 \\quad \\Longrightarrow \\quad \\text{Option (B)}',
            reason: 'Combining $n(T) \\le 1$ with the witness $a = 1$ confirms Option (B).',
          },
        ],
        math: ['a = 1 \\implies T = (1, \\sqrt{\\varphi}, \\varphi):\\quad 1^2 + (\\sqrt{\\varphi})^2 = 1 + \\varphi = \\varphi^2 \\implies \\max n(T) = 1'],
        note: 'Setting $a = 1$ builds the Kepler right triangle $(1, \\sqrt{\\varphi}, \\varphi)$, which satisfies $1^2 + (\\sqrt{\\varphi})^2 = 1 + \\varphi = \\varphi^2$ and has exactly $1$ integer side, giving $\\max n(T) = 1$ (Option B).',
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
      'Let the invisible interior core have dimensions $x \\le y \\le z$ with volume $xyz = 30$. Wrapping a $1$-cube visible shell on all six faces gives outer side lengths $x + 2, y + 2, z + 2$; list all five triples to minimize $n$.',
    keyIdea:
      'Every completely invisible cube sits at least $1$ unit inside all six exterior faces, forming an interior $x \\times y \\times z$ core of volume $xyz = 30$.\n\nWrapping the outer shell back on makes $n = (x + 2)(y + 2)(z + 2)$, leaving only five unordered positive integer factorizations of $30$ to compare.',
    steps: [
      {
        label: '1. Model the interior invisible core',
        whyMove: 'Name the hidden core dimensions $x \\le y \\le z$ directly: each axis adds two exterior faces (left/right, front/back, top/bottom), giving outer side lengths $x + 2, y + 2, z + 2$.',
        lines: [
          {
            math: '\\text{Interior core dimensions } 1 \\le x \\le y \\le z \\quad \\text{with } xyz = 30',
            reason: 'Order the hidden core dimensions so each cuboid is counted once; every completely invisible cube lies strictly inside the outer $1$-cube shell.',
          },
          {
            math: '\\text{Outer dimensions } (x + 2) \\times (y + 2) \\times (z + 2) \\implies n = (x + 2)(y + 2)(z + 2)',
            reason: 'Each of the three axes carries two visible boundary layers ($+2$ per axis).',
            highlight: true,
          },
        ],
        math: ['1 \\le x \\le y \\le z,\\quad xyz = 30, \\qquad n = (x + 2)(y + 2)(z + 2)'],
        note: 'Letting $1 \\le x \\le y \\le z$ be the dimensions of the invisible interior core ($xyz = 30$), restoring the $1$-cube outer shell on all six faces yields outer dimensions $x + 2, y + 2, z + 2$ and total count $n = (x + 2)(y + 2)(z + 2)$.',
        tag: 'i18q30-core',
        chips: [{ text: '$xyz = 30,\\; n = (x+2)(y+2)(z+2)$', tone: 'blue', tag: 'i18q30-core' }],
      },
      {
        label: '2. List all five unordered factorizations of 30',
        whyMove: 'Split by the smallest factor $x$: since $x^3 \\le xyz = 30 < 4^3$, we have $x \\in \\{1, 2, 3\\}$, making a complete enumeration tiny.',
        lines: [
          {
            math: 'x = 1,\\; yz = 30 \\; (y \\le \\lfloor\\sqrt{30}\\rfloor = 5): \\quad (1,1,30),\\; (1,2,15),\\; (1,3,10),\\; (1,5,6)',
            reason: 'Check every divisor $y \\mid 30$ with $1 \\le y \\le 5$ (Thm 2.4).',
          },
          {
            math: 'x \\ge 2 \\implies x = 2,\\; yz = 15 \\; (2 \\le y \\le z) \\implies (2, 3, 5) \\quad (x = 3 \\implies yz = 10,\\; y \\ge 3 \\text{ impossible})',
            reason: 'Since $30 = 2 \\cdot 3 \\cdot 5$ has only three prime factors, $(2, 3, 5)$ is the sole triple with $x \\ge 2$.',
            highlight: true,
          },
        ],
        math: [
          '(x,y,z) = (1,1,30) \\mapsto 3\\cdot 3\\cdot 32 = 288; \\quad (1,2,15) \\mapsto 3\\cdot 4\\cdot 17 = 204',
          '(1,3,10) \\mapsto 3\\cdot 5\\cdot 12 = 180; \\quad (1,5,6) \\mapsto 3\\cdot 7\\cdot 8 = 168',
          '(2,3,5) \\mapsto 4\\cdot 5\\cdot 7 = 140',
        ],
        note: 'Factoring $30 = 2 \\cdot 3 \\cdot 5$ gives $x = 1$ with $y \\in \\{1, 2, 3, 5\\}$ (four triples) and $x \\ge 2$ with only $(2, 3, 5)$, yielding all five unordered triples $(x, y, z)$.',
        isKeyManipulation: true,
        tag: 'i18q30-enum',
        chips: [{ text: '$(2,3,5) \\mapsto 4\\cdot 5\\cdot 7 = 140$', tone: 'gold', tag: 'i18q30-enum' }],
      },
      {
        label: '3. Choose the minimum total volume for option (C)',
        lines: [
          {
            math: '(1,1,30) \\mapsto 288, \\quad (1,2,15) \\mapsto 204, \\quad (1,3,10) \\mapsto 180, \\quad (1,5,6) \\mapsto 168',
            reason: 'Evaluate $n = (x + 2)(y + 2)(z + 2)$ for the four $x = 1$ triples.',
          },
          {
            math: '(2, 3, 5) \\mapsto (2 + 2)(3 + 2)(5 + 2) = 4 \\cdot 5 \\cdot 7 = 140 \\quad \\Longrightarrow \\quad \\text{Option (C)}',
            reason: 'The balanced triple $(2, 3, 5)$ achieves the unique minimum $n = 140$.',
            highlight: true,
          },
        ],
        math: ['\\min n = (2 + 2)(3 + 2)(5 + 2) = 4 \\cdot 5 \\cdot 7 = 140 \\quad \\Longrightarrow \\quad \\text{Option (C)}'],
        note: 'Evaluating $n = (x + 2)(y + 2)(z + 2)$ on the five triples yields $288, 204, 180, 168,$ and $140$. The minimum occurs at $(2, 3, 5)$ with $n = 4 \\cdot 5 \\cdot 7 = 140$, confirming Option (C).',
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
            whyMove: 'Expand $(x + 2)(y + 2)(z + 2)$ so the fixed core volume $xyz = 30$ separates from the surface-area and edge-length terms.',
            lines: [
              {
                math: '(x + 2)(y + 2)(z + 2) = xyz + 2(xy + yz + zx) + 4(x + y + z) + 8 = 38 + 2(xy + yz + zx) + 4(x + y + z)',
                reason: 'Every extra cube beyond the core plus $8$ corners comes from surface faces $2(xy+yz+zx)$ and edges $4(x+y+z)$.',
              },
              {
                math: 'xy + yz + zx \\ge 3(xyz)^{2/3} = 3 \\cdot 30^{2/3}, \\quad x + y + z \\ge 3 \\cdot 30^{1/3} \\implies n \\ge 38 + 6 \\cdot 30^{2/3} + 12 \\cdot 30^{1/3} \\approx 133.2',
                reason: 'AM–GM pushes the optimum toward $x \\approx y \\approx z \\approx 30^{1/3} \\approx 3.11$.',
                highlight: true,
              },
            ],
            math: [
              '(x + 2)(y + 2)(z + 2) = xyz + 2(xy + yz + zx) + 4(x + y + z) + 8 = 38 + 2(xy + yz + zx) + 4(x + y + z)',
              '\\text{Continuous AM–GM lower bound: } n \\ge 38 + 6 \\cdot 30^{2/3} + 12 \\cdot 30^{1/3} \\approx 133.2',
            ],
            note: 'Expanding $(x + 2)(y + 2)(z + 2)$ with $xyz = 30$ gives $38 + 2(xy + yz + zx) + 4(x + y + z)$, where AM–GM bounds $n \\ge 133.2$ and points directly toward the most balanced triple $(2, 3, 5)$.',
            isKeyManipulation: true,
            tag: 'i18q30-alt1',
          },
          {
            label: '2. Verify optimality of the balanced triple (2, 3, 5)',
            lines: [
              {
                math: '(2, 3, 5):\\; x + y + z = 10,\\; xy + yz + zx = 31 \\implies n = 38 + 2(31) + 4(10) = 140',
                reason: 'Every other factorization has $x = 1$, forcing $y + z \\ge 11$ (so $x + y + z \\ge 12 > 10$) and $xy + yz + zx = 30 + (y + z) \\ge 41 > 31$.',
                highlight: true,
              },
            ],
            math: ['(x, y, z) = (2, 3, 5) \\implies n = 4 \\cdot 5 \\cdot 7 = 140'],
            note: 'For any $x = 1$ triple, $y + z \\ge 5 + 6 = 11$ makes both $x + y + z \\ge 12$ and $xy + yz + zx \\ge 41$ strictly worse than $(2, 3, 5)$, confirming $n = 140$ without evaluating every product.',
            tag: 'i18q30-alt2',
          },
        ],
      },
    ],
    takeaway:
      'For an interior $x \\times y \\times z$ core of fixed volume $xyz$, wrapping the $1$-unit outer layer gives total volume $(x + 2)(y + 2)(z + 2)$, which is minimized by minimizing $x + y + z$ and $xy + yz + zx$ via the most balanced factorization.',
    pitfall:
      'Subtracting $1$ instead of $2$ from each dimension forgets that every axis has two opposite exterior faces, yielding $(2 + 1)(3 + 1)(5 + 1) = 72$ (or $84$ from $(1, 5, 6)$) instead of $4 \\cdot 5 \\cdot 7 = 140$.',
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
      'Test $p = 2$ and $p = 3$ directly first. For every prime $p \\ge 5$, check whether $3$ and $4$ divide $p^2 - 1 = (p - 1)(p + 1)$ to uncover a fixed proper divisor of $p^2 + 11$ that already has $6$ divisors of its own.',
    keyIdea:
      'Whenever a problem caps $\\tau(p^2 + c)$ for a prime $p$, factor $p^2 - 1 = (p - 1)(p + 1)$ and check small divisors $3$ and $4$ first.\n\nFor every prime $p \\ge 5$, we have $12 \\mid (p^2 - 1)$ and hence $12 \\mid (p^2 + 11)$. Because $12$ already supplies $6$ divisors, any larger multiple $p^2 + 11 > 12$ has at least $7$ divisors.',
    steps: [
      {
        label: '1. Test the small primes p = 2 and p = 3',
        whyMove: 'Check $p = 2$ and $p = 3$ separately before assuming $2 \\nmid p$ and $3 \\nmid p$.',
        lines: [
          {
            math: 'p = 2:\\; p^2 + 11 = 15 = 3 \\cdot 5 \\implies \\tau(15) = (1 + 1)(1 + 1) = 4 \\neq 6',
            reason: 'Fails the exact divisor count $6$ (Thm 2.13(5)).',
          },
          {
            math: 'p = 3:\\; p^2 + 11 = 20 = 2^2 \\cdot 5 \\implies \\tau(20) = (2 + 1)(1 + 1) = 6 \\;\\checkmark',
            reason: 'Divisors of $20$ are $1, 2, 4, 5, 10, 20$, so $p = 3$ works.',
            highlight: true,
          },
        ],
        math: [
          'p = 2:\\; p^2 + 11 = 15 = 3 \\cdot 5 \\implies \\tau(15) = 2 \\cdot 2 = 4 \\neq 6',
          'p = 3:\\; p^2 + 11 = 20 = 2^2 \\cdot 5 \\implies \\tau(20) = 3 \\cdot 2 = 6 \\;\\checkmark',
        ],
        note: 'Testing the two small primes outside $p \\ge 5$ gives $\\tau(2^2 + 11) = \\tau(15) = 4 \\neq 6$ and $\\tau(3^2 + 11) = \\tau(20) = 6$, so $p = 3$ is a valid solution.',
        tag: 't19-small',
        chips: [{ text: '$p = 3:\\; \\tau(20) = 6$', tone: 'blue', tag: 't19-small' }],
      },
      {
        label: '2. Show 12 | (p² + 11) for every prime p ≥ 5',
        whyMove: 'Write $p^2 + 11 = (p^2 - 1) + 12 = (p - 1)(p + 1) + 12$ so both $4$ and $3$ divide $p^2 - 1$ for every prime $p \\ge 5$.',
        lines: [
          {
            math: 'p \\ge 5 \\text{ odd} \\implies 2 \\mid (p - 1) \\;\\land\\; 2 \\mid (p + 1) \\implies 4 \\mid (p - 1)(p + 1) = p^2 - 1',
            reason: 'Both neighbors of an odd prime are even (in fact one is a multiple of $4$, so $8 \\mid (p^2 - 1)$ as well).',
          },
          {
            math: '3 \\text{ divides one of } \\{p - 1, p, p + 1\\}, \\quad 3 \\nmid p \\implies 3 \\mid (p - 1)(p + 1) = p^2 - 1',
            reason: 'Among three consecutive integers one is divisible by $3$, and prime $p \\ge 5$ cannot be divisible by $3$.',
          },
          {
            math: '\\gcd(4, 3) = 1 \\xrightarrow{\\text{Thm 1.8(c)}} 12 \\mid (p^2 - 1) \\implies 12 \\mid \\bigl((p^2 - 1) + 12\\bigr) = p^2 + 11',
            reason: 'Adding $12$ preserves divisibility by $12$.',
            highlight: true,
          },
        ],
        math: [
          'p \\ge 5 \\implies 4 \\mid (p-1)(p+1) \\;\\text{ and }\\; 3 \\mid (p^2 - 1) \\xrightarrow{\\gcd(4,3)=1} 12 \\mid (p^2 - 1)',
          '12 \\mid \\bigl((p^2 - 1) + 12\\bigr) = p^2 + 11',
        ],
        note: 'For any prime $p \\ge 5$, both $p - 1$ and $p + 1$ are even (giving $4 \\mid (p^2 - 1)$) and one of them is a multiple of $3$ (giving $3 \\mid (p^2 - 1)$). Since $\\gcd(4, 3) = 1$, Theorem 1.8(c) yields $12 \\mid (p^2 - 1)$ and therefore $12 \\mid (p^2 + 11)$.',
        isKeyManipulation: true,
        tag: 't19-12',
        chips: [{ text: '$12 \\mid (p^2 + 11)$', tone: 'gold', tag: 't19-12' }],
      },
      {
        label: '3. Count at least seven divisors without casework',
        whyMove: 'Notice $12$ itself already has $\\tau(12) = 6$ divisors, so any strictly larger multiple of $12$ automatically has at least $7$ divisors.',
        lines: [
          {
            math: '12 \\mid (p^2 + 11) \\implies \\{1, 2, 3, 4, 6, 12\\} \\subseteq \\{\\text{positive divisors of } p^2 + 11\\}',
            reason: 'By transitivity of divisibility (Thm 1.5(d)), all $\\tau(12) = 6$ divisors of $12$ divide $p^2 + 11$.',
          },
          {
            math: 'p \\ge 5 \\implies p^2 + 11 \\ge 36 > 12 \\implies \\tau(p^2 + 11) \\ge 6 + 1 = 7 > 6',
            reason: 'Including $p^2 + 11$ itself adds a seventh distinct divisor, ruling out every prime $p \\ge 5$ and leaving $p = 3$ unique.',
            highlight: true,
          },
        ],
        math: ['\\tau(12) = 6 \\text{ divisors } \\le 12, \\qquad p^2 + 11 \\ge 36 > 12 \\implies \\tau(p^2 + 11) \\ge 6 + 1 = 7 > 6'],
        note: 'All six divisors of $12$ divide $p^2 + 11$, and because $p^2 + 11 \\ge 36 > 12$ for $p \\ge 5$, the number $p^2 + 11$ itself adds a seventh distinct divisor. Hence $\\tau(p^2 + 11) \\ge 7 > 6$, making $p = 3$ the unique solution.',
        tag: 't19-ans',
        chips: [{ text: 'Unique $p = 3$', tone: 'green', tag: 't19-ans' }],
      },
    ],
    takeaway:
      'To show $\\tau(N) > 6$, you do not need to factor $N$ completely: exhibiting a proper divisor $d < N$ with $\\tau(d) \\ge 6$ (here $d = 12$) already supplies at least $\\tau(d) + 1 = 7$ distinct divisors.',
    pitfall:
      'Testing $p = 2, 3, 5, 7$ only finds $p = 3$ empirically; the proof needs the uniform divisibility $12 \\mid (p^2 + 11)$ for all primes $p \\ge 5$ (and note that $24$ does not divide $p^2 + 11$, because $24 \\mid (p^2 - 1)$ yet $24 \\nmid 12$).',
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
        whyMove: 'Both $2$ and $5$ divide the right-hand side $10(p_1 + \\cdots + p_n)$, so Lemma 2.6 pins down two primes in the collection immediately.',
        lines: [
          {
            math: 'p_1 p_2 \\cdots p_n = 10(p_1 + p_2 + \\cdots + p_n) \\xrightarrow{\\text{Lem 2.6}} 2 \\text{ and } 5 \\text{ appear among } p_1, \\dots, p_n',
            reason: 'Since $2 \\mid p_1 \\cdots p_n$ and $5 \\mid p_1 \\cdots p_n$ with all $p_i$ prime, at least one factor equals $2$ and another equals $5$.',
          },
          {
            math: 'n = 2:\\; 2 \\cdot 5 = 10 \\neq 10(2 + 5) = 70 \\implies n \\ge 3; \\qquad k = n - 2 \\ge 1',
            reason: 'There must be at least one remaining prime after stripping one $2$ and one $5$.',
          },
          {
            math: 'q_1 q_2 \\cdots q_k = 7 + q_1 + q_2 + \\cdots + q_k \\qquad (q_1 \\le q_2 \\le \\cdots \\le q_k)',
            reason: 'Divide both sides by $10 = 2 \\cdot 5$, noting $2 + 5 = 7$, and sort the remaining $k$ primes.',
            highlight: true,
          },
        ],
        math: [
          'p_1 p_2 \\cdots p_n = 10(p_1 + p_2 + \\cdots + p_n) \\xrightarrow{\\text{Lem 2.6}} 2, 5 \\in \\{p_1, \\dots, p_n\\}',
          'q_1 q_2 \\cdots q_k = 7 + q_1 + q_2 + \\cdots + q_k \\qquad (k = n - 2 \\ge 1,\\; q_1 \\le \\cdots \\le q_k)',
        ],
        note: 'Lemma 2.6 forces both $2$ and $5$ into the collection; since $n = 2$ fails ($10 \\neq 70$), canceling $10$ leaves $k = n - 2 \\ge 1$ sorted primes $q_1 \\le \\cdots \\le q_k$ satisfying $q_1 \\cdots q_k = 7 + q_1 + \\cdots + q_k$.',
        tag: 't31-strip',
        chips: [{ text: '$q_1\\cdots q_k = 7 + \\sum q_i$', tone: 'blue', tag: 't31-strip' }],
      },
      {
        label: '2. Solve k = 1, 2, 3 via SFFT and small bounds',
        whyMove: 'Handle small lengths directly: $k = 1$ cancels immediately, $k = 2$ is an SFFT equation, and $k = 3$ bounds $q_1 q_2$ using $q_1 + q_2 + q_3 \\le 3q_3$.',
        lines: [
          {
            math: 'k = 1:\\; q_1 = 7 + q_1 \\;(\\text{impossible})',
            reason: 'Subtracting $q_1$ gives $0 = 7$.',
          },
          {
            math: 'k = 2:\\; q_1 q_2 - q_1 - q_2 = 7 \\xrightarrow{\\text{Thm 2.15(1)}} (q_1 - 1)(q_2 - 1) = 8',
            reason: 'Factor pairs $(1, 8)$ and $(2, 4)$ give $(2, 9)$ (reject: $9$ composite) and $(3, 5)$ (both prime), yielding $\\{2, 3, 5, 5\\}$ ($150 = 10 \\cdot 15$).',
            highlight: true,
          },
          {
            math: 'k = 3:\\; q_1 q_2 q_3 = 7 + q_1 + q_2 + q_3 \\le 7 + 3q_3 \\implies q_3(q_1 q_2 - 3) \\le 7',
            reason: 'With $q_3 \\ge q_2 \\ge 2$ and $q_1 q_2 - 3 \\ge 1 > 0$, this forces $2(q_1 q_2 - 3) \\le 7 \\implies q_1 q_2 \\le 6$, so $(q_1, q_2) \\in \\{(2, 2), (2, 3)\\}$.',
          },
          {
            math: '(q_1, q_2) = (2, 2) \\implies 3q_3 = 11 \\;(\\text{no}); \\qquad (q_1, q_2) = (2, 3) \\implies 5q_3 = 12 \\;(\\text{no})',
            reason: 'Neither gives an integer $q_3$, so $k = 3$ has no solutions.',
          },
        ],
        math: [
          'k = 1:\\; q_1 = 7 + q_1 \\;(\\text{none}); \\qquad k = 2:\\; (q_1 - 1)(q_2 - 1) = 8 \\implies (q_1, q_2) = (3, 5)',
          'k = 3:\\; q_3(q_1 q_2 - 3) \\le 7 \\xrightarrow{q_3 \\ge q_2 \\ge 2} q_1 q_2 \\le 6 \\implies (q_1, q_2) \\in \\{(2,2), (2,3)\\} \\implies 3q_3 = 11,\\; 5q_3 = 12 \\;(\\text{none})',
        ],
        note: 'Direct checks rule out $k = 1$ and $k = 3$ (where $q_3(q_1 q_2 - 3) \\le 7$ leaves $(2, 2)$ and $(2, 3)$ with non-integer $q_3$). For $k = 2$, SFFT gives $(q_1 - 1)(q_2 - 1) = 8$, producing the valid prime solution $\\{2, 3, 5, 5\\}$.',
        tag: 't31-k123',
        chips: [{ text: '$k=2 \\implies \\{2,3,5,5\\}$', tone: 'blue', tag: 't31-k123' }],
      },
      {
        label: '3. Rule out k ≥ 4 via a binomial lower bound',
        whyMove: 'Compare the product against $k q_k$ by keeping the largest prime $q_k$ and replacing all $k - 1$ smaller primes by their minimum possible value $2$.',
        lines: [
          {
            math: 'k \\ge 4 \\implies k - 1 \\ge 3 \\implies 2^{k-1} = (1 + 1)^{k-1} \\ge \\binom{k-1}{0} + \\binom{k-1}{1} + \\binom{k-1}{2} + \\binom{k-1}{k-1}',
            reason: 'Because $k - 1 \\ge 3 > 2$, the four indices $0, 1, 2,$ and $k - 1$ are distinct positive terms in the binomial expansion.',
          },
          {
            math: 'q_1 \\cdots q_{k-1} \\ge 2^{k-1} \\ge 1 + (k - 1) + \\frac{(k - 1)(k - 2)}{2} + 1 = k + 1 + \\frac{(k - 1)(k - 2)}{2} \\ge k + 4',
            reason: 'At $k = 4$, $(k - 1)(k - 2)/2 = 3$, giving $k + 4$, and the quadratic term only grows for larger $k$.',
          },
          {
            math: 'q_1 \\cdots q_k \\ge (k + 4)q_k = kq_k + 4q_k \\ge (q_1 + \\cdots + q_k) + 8 > 7 + q_1 + \\cdots + q_k',
            reason: 'Using $q_i \\le q_k$ and $q_k \\ge 2$ shows LHS strictly beats RHS for every $k \\ge 4$, so $\\{2, 3, 5, 5\\}$ is unique.',
            highlight: true,
          },
        ],
        math: [
          'q_1 \\cdots q_{k-1} \\ge 2^{k-1} = (1+1)^{k-1} \\ge \\binom{k-1}{0} + \\binom{k-1}{1} + \\binom{k-1}{2} + \\binom{k-1}{k-1} = k + 1 + \\frac{(k-1)(k-2)}{2} \\ge k + 4',
          'q_1 \\cdots q_k \\ge (k + 4)q_k = kq_k + 4q_k \\ge (q_1 + \\cdots + q_k) + 8 > 7 + q_1 + \\cdots + q_k',
        ],
        note: 'For $k \\ge 4$, keeping four distinct binomial terms gives $q_1 \\cdots q_{k-1} \\ge 2^{k-1} \\ge k + 4$. Multiplying by $q_k \\ge 2$ yields $q_1 \\cdots q_k \\ge (q_1 + \\cdots + q_k) + 8 > 7 + \\sum q_i$, proving $\\{2, 3, 5, 5\\}$ is the unique collection.',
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
      'Write a sum of $m \\ge 2$ consecutive positive integers starting at $a$ as $2n = m(2a + m - 1)$. Check the parities of the two factors $m$ and $2a + m - 1$ to link representations directly to odd divisors $d \\ge 3$ of $n$.',
    keyIdea:
      'Whenever a problem asks about sums of consecutive integers, write out the arithmetic series $n = m(2a + m - 1)/2$ and clear the denominator to get $2n = m(2a + m - 1)$.\n\nChecking parity shows that $m$ and $2a + m - 1$ always have opposite parity. That immediately separates powers of $2$ from integers admitting an odd divisor $d \\ge 3$.',
    steps: [
      {
        label: '1. Rewrite the consecutive-sum condition as a factorization of 2n',
        whyMove: 'Sum the arithmetic progression of $m \\ge 2$ consecutive integers starting at $a$ and clear the factor of $2$ so divisibility and parity replace summation.',
        lines: [
          {
            math: 'n = a + (a + 1) + \\cdots + (a + m - 1) = \\frac{m(2a + m - 1)}{2} \\iff 2n = m(2a + m - 1)',
            reason: 'Required domain: $a \\in \\mathbb{Z}_{>0}$ and $m \\ge 2$.',
          },
          {
            math: 'a \\ge 1 \\;\\land\\; m \\ge 2 \\implies 2a + m - 1 \\ge m + 1 > m \\ge 2',
            reason: 'Both factors are strictly greater than $1$, and $m$ is strictly the smaller factor.',
          },
          {
            math: 'm + (2a + m - 1) = 2(a + m) - 1 \\quad (\\text{odd})',
            reason: 'Because their sum is odd, one factor is odd and the other is even.',
            highlight: true,
          },
        ],
        math: [
          'n = a + (a+1) + \\cdots + (a+m-1) = \\frac{m(2a + m - 1)}{2} \\iff 2n = m(2a + m - 1)',
          'm \\ge 2, \\quad 2a + m - 1 \\ge m + 1 > m, \\quad m + (2a + m - 1) = 2(a + m) - 1 \\;(\\text{odd})',
        ],
        note: 'Summing $m \\ge 2$ consecutive positive integers starting at $a \\ge 1$ is equivalent to $2n = m(2a + m - 1)$, where $2a + m - 1 > m \\ge 2$ and the two factors have opposite parity because their sum $2(a + m) - 1$ is odd.',
        isKeyManipulation: true,
        tag: 'l31-fact',
        chips: [{ text: '$2n = m(2a + m - 1)$ (opposite parity)', tone: 'gold', tag: 'l31-fact' }],
      },
      {
        label: '2. Show powers of 2 admit no opposite-parity split',
        whyMove: 'Test the opposite-parity requirement when $n = 2^k$: unique prime factorization (Thm 2.7) leaves no odd divisor greater than $1$.',
        lines: [
          {
            math: 'n = 2^k \\; (k \\ge 0) \\implies 2n = 2^{k+1}',
            reason: 'By Thm 2.7, the positive divisors of $2^{k+1}$ are $1, 2, 4, \\dots, 2^{k+1}$.',
          },
          {
            math: '\\text{Every divisor of } 2^{k+1} \\text{ greater than } 1 \\text{ is even} \\implies \\text{no opposite-parity factorization with } m, M > 1',
            reason: 'Hence no power of $2$ can be written as a sum of two or more consecutive positive integers.',
            highlight: true,
          },
        ],
        math: ['n = 2^k \\implies 2n = 2^{k+1} \\implies \\text{every divisor } > 1 \\text{ is even}'],
        note: 'When $n = 2^k$, Theorem 2.7 makes every divisor of $2n = 2^{k+1}$ greater than $1$ even, so $2n$ cannot split into two factors exceeding $1$ of opposite parity, ruling out any consecutive-sum representation.',
        tag: 'l31-pow2',
        chips: [{ text: '$2^{k+1}$: all divisors $> 1$ even', tone: 'blue', tag: 'l31-pow2' }],
      },
      {
        label: '3. Construct an explicit sum from any odd divisor d ≥ 3',
        whyMove: 'Given an odd divisor $d \\ge 3$ of $n$, we already have an opposite-parity factorization $2n = d \\cdot (2n/d)$; assign the smaller factor to $m$ so the starting term $a$ stays positive.',
        lines: [
          {
            math: 'd \\mid n \\; (d \\ge 3 \\text{ odd}) \\implies 2n = d \\cdot \\frac{2n}{d} \\qquad \\left(d \\ge 3 \\text{ odd},\\; \\frac{2n}{d} \\ge 2 \\text{ even}\\right)',
            reason: 'If $n$ is not a power of $2$, then $n > 1$ and Thm 2.7 supplies an odd prime divisor $d \\ge 3$ of $n$; here $d$ is odd and $2n/d$ is even, so $d \\neq 2n/d$ and both factors are at least $2$.',
          },
          {
            math: 'm := \\min\\!\\left(d,\\; \\frac{2n}{d}\\right) \\ge 2, \\qquad M := \\max\\!\\left(d,\\; \\frac{2n}{d}\\right) \\ge m + 1',
            reason: 'Putting the smaller factor in $m$ (not $\\max$) guarantees $M - m \\ge 1$, so $M - m + 1 \\ge 2$.',
            highlight: true,
          },
          {
            math: 'M - m + 1 \\text{ is even and } \\ge 2; \\qquad a = \\frac{M - m + 1}{2} \\in \\mathbb{Z}_{>0}',
            reason: 'Since $m$ and $M$ have different parity, $M - m + 1$ is a positive even integer, so halving it defines $a \\in \\mathbb{Z}_{>0}$ with $2a + m - 1 = M$ and sum $mM/2 = n$ (e.g., $n = 12, d = 3 \\mapsto 3 + 4 + 5$).',
          },
        ],
        math: [
          'm = \\min\\!\\left(d,\\; \\frac{2n}{d}\\right) \\ge 2, \\qquad M = \\max\\!\\left(d,\\; \\frac{2n}{d}\\right) \\ge m + 1 \\quad (d \\mid n,\\; d \\ge 3 \\text{ odd})',
          'a = \\frac{M - m + 1}{2} \\in \\mathbb{Z}_{>0} \\implies 2a + m - 1 = M \\implies a + (a + 1) + \\cdots + (a + m - 1) = \\frac{mM}{2} = n',
        ],
        note: 'Conversely, if $n$ has an odd divisor $d \\ge 3$, set $m = \\min(d, 2n/d) \\ge 2$ and $M = \\max(d, 2n/d) \\ge m + 1$. Opposite parity makes $M - m + 1$ even and at least $2$, so $a = (M - m + 1)/2 \\in \\mathbb{Z}_{>0}$ produces $m$ consecutive positive integers summing to $mM/2 = n$ (such as $12 = 3 + 4 + 5$).',
        tag: 'l31-const',
        chips: [{ text: '$a = (M - m + 1)/2$', tone: 'green', tag: 'l31-const' }],
      },
    ],
    takeaway:
      'The same correspondence shows more generally that the number of ways to write $n$ as a sum of one or more consecutive positive integers equals the number of odd divisors of $n$, with representations of length at least $2$ matching odd divisors $d \\ge 3$.',
    pitfall:
      'Choosing $m = \\max(d, 2n/d)$ instead of $m = \\min(d, 2n/d)$ makes $M - m + 1 \\le 0$, producing non-positive starting terms $a \\le 0$ rather than a sum of positive integers.',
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
        whyMove: 'Separate $S$ into primes and composites: by Theorem 2.4, every composite in $[105, 210]$ must be hit by one of the primes up to $\\lfloor\\sqrt{210}\\rfloor = 14$.',
        lines: [
          {
            math: '\\lfloor\\sqrt{210}\\rfloor = 14; \\qquad P_{\\le 14} = \\{2, 3, 5, 7, 11, 13\\}, \\quad |P_{\\le 14}| = 6',
            reason: 'Since $14^2 = 196 \\le 210 < 225 = 15^2$, Theorem 2.4 ensures every composite $x \\in S$ is divisible by at least one prime in $P_{\\le 14}$.',
          },
          {
            math: 'P_S := \\{107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199\\}',
            reason: 'Sieving $[105, 210]$ by $P_{\\le 14}$ leaves exactly $|P_S| = 19$ primes in $S$.',
            highlight: true,
          },
        ],
        math: [
          '\\lfloor\\sqrt{210}\\rfloor = 14 \\implies P_{\\le 14} = \\{2, 3, 5, 7, 11, 13\\} \\quad (|P_{\\le 14}| = 6)',
          '\\text{19 primes in } S:\\; 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199',
        ],
        note: 'Because $\\lfloor\\sqrt{210}\\rfloor = 14$, Theorem 2.4 implies every composite in $S = \\{105, \\dots, 210\\}$ has a prime factor in $P_{\\le 14} = \\{2, 3, 5, 7, 11, 13\\}$. Sieving $S$ by these $6$ primes leaves exactly $19$ primes in $S$.',
        isKeyManipulation: true,
        tag: 'l32-sieve',
        chips: [{ text: '$6$ small primes + $19$ primes in $S$', tone: 'gold', tag: 'l32-sieve' }],
      },
      {
        label: '2. Prove the pigeonhole upper bound m ≤ 26',
        whyMove: 'Assign each composite in a pairwise coprime subset $A \\subseteq S$ to one of its prime divisors in $P_{\\le 14}$; coprimality forbids two composites from landing on the same prime.',
        lines: [
          {
            math: 'A \\subseteq S \\text{ pairwise coprime} \\implies \\text{each composite } x \\in A \\setminus P_S \\text{ has a prime } p \\in P_{\\le 14} \\text{ with } p \\mid x',
            reason: 'Well-defined by Thm 2.4; assign each composite in $A$ to one of its prime divisors in $P_{\\le 14}$.',
          },
          {
            math: '\\text{No two distinct } x, x\' \\in A \\setminus P_S \\text{ share a prime } p \\in P_{\\le 14} \\implies |A \\setminus P_S| \\le |P_{\\le 14}| = 6',
            reason: 'Otherwise $p \\mid \\gcd(x, x\') > 1$, contradicting pairwise coprimality of $A$.',
          },
          {
            math: '|A| = |A \\setminus P_S| + |A \\cap P_S| \\le 6 + 19 = 25 \\implies m \\le 26',
            reason: 'Every $26$-element subset of $S$ must therefore contain at least two elements sharing a prime factor.',
            highlight: true,
          },
        ],
        math: [
          'A \\subseteq S \\text{ pairwise coprime} \\implies |A \\setminus P_S| \\le |P_{\\le 14}| = 6 \\implies |A| \\le 6 + 19 = 25',
        ],
        note: 'Mapping each composite in a pairwise coprime subset $A \\subseteq S$ to one of its prime divisors in $P_{\\le 14}$ is injective, forcing $|A \\setminus P_S| \\le 6$ and hence $|A| \\le 6 + 19 = 25$, which proves $m \\le 26$.',
        tag: 'l32-ub',
        chips: [{ text: '$|A| \\le 25 \\implies m \\le 26$', tone: 'blue', tag: 'l32-ub' }],
      },
      {
        label: '3. Build an explicit 25-element pairwise coprime set',
        whyMove: 'To prove $m = 26$ (not smaller), realize all $6$ composite slots with pairwise disjoint prime supports below $105$, then check that no prime in $S$ divides any other entry of $S$.',
        lines: [
          {
            math: '6 \\text{ composites in } S:\\quad 2^7 = 128,\\; 3\\cdot 37 = 111,\\; 5^3 = 125,\\; 7\\cdot 17 = 119,\\; 11^2 = 121,\\; 13^2 = 169',
            reason: 'Prime supports are $\\{2\\}, \\{3, 37\\}, \\{5\\}, \\{7, 17\\}, \\{11\\}, \\{13\\}$: pairwise disjoint and all strictly below $105$.',
          },
          {
            math: '\\forall p \\in P_S:\\; p \\ge 107 \\implies 2p \\ge 214 > 210 \\implies p \\nmid x \\; (\\forall x \\in S \\setminus \\{p\\})',
            reason: 'No prime in $S$ has a proper multiple inside $[105, 210]$, so every $p \\in P_S$ is coprime to every other element of $S$.',
          },
          {
            math: 'A^* := \\{128, 111, 125, 119, 121, 169\\} \\cup P_S \\implies |A^*| = 25 \\text{ pairwise coprime} \\implies m = 26',
            reason: 'Together with $|A| \\le 25$, this proves the exact threshold is $m = 26$.',
            highlight: true,
          },
        ],
        math: [
          '6 \\text{ composites in } [105, 210]:\\quad 2^7 = 128,\\; 3\\cdot 37 = 111,\\; 5^3 = 125,\\; 7\\cdot 17 = 119,\\; 11^2 = 121,\\; 13^2 = 169',
          '\\text{Disjoint supports } \\{2\\},\\{3,37\\},\\{5\\},\\{7,17\\},\\{11\\},\\{13\\} \\text{ + 19 primes} \\implies m = 26',
        ],
        note: 'The six composites $128, 111, 125, 119, 121, 169$ have pairwise disjoint prime supports all below $105$, and every prime $p \\in S$ satisfies $2p \\ge 214 > 210$ so it shares no prime with any other element of $S$. Together they form a $25$-element pairwise coprime set, proving $m = 26$.',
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
      'Check parities first to eliminate $a = 2$ and size to eliminate $a = 3$, then sort $a, b, c$ by their remainders ($1$ or $2$) upon division by $3$. Show that at least one of the seven prime combinations must be divisible by $3$, pinning down the smallest prime.',
    keyIdea:
      'Whenever several linear combinations of primes must all be prime, check divisibility by $2$ and $3$ right away. Parity rules out $a = 2$ and size rules out $a = 3$, leaving each of $a, b, c$ of the form $3k + 1$ or $3k + 2$.\n\nBy pigeonhole, either $a + b + c$ or one of $a + b - c, a + c - b, b + c - a$ is divisible by $3$, forcing the smallest prime $a + b - c$ to equal $3$.',
    steps: [
      {
        label: '1. Rule out a = 2 by parity and a = 3 by size',
        whyMove: 'Test the two special small primes $2$ and $3$ first so all remaining candidates satisfy $5 \\le a < b < c$ and avoid both $2$ and $3$.',
        lines: [
          {
            math: 'a = 2 \\implies b, c \\text{ odd primes} \\implies a + b + c = 2 + \\text{odd} + \\text{odd} > 2 \\;(\\text{even composite})',
            reason: 'Contradicts primality of $a + b + c$, so $a \\ge 3$ and all three primes $a, b, c$ are odd.',
          },
          {
            math: 'a = 3 \\implies 5 \\le b < c \\text{ odd} \\implies c - b \\ge 2 \\implies a + b - c = 3 - (c - b) \\le 1 \\;(\\text{not prime})',
            reason: 'Contradicts primality of $a + b - c$.',
          },
          {
            math: '\\therefore\\; 5 \\le a < b < c \\quad \\text{and} \\quad 2, 3 \\nmid a, b, c',
            reason: 'Every prime $\\ge 5$ is odd and leaves remainder $1$ or $2$ upon division by $3$ (Thm 1.3).',
            highlight: true,
          },
        ],
        math: [
          'a = 2 \\implies a + b + c = 2 + \\text{odd} + \\text{odd} > 2 \\;(\\text{even composite})',
          'a = 3 \\implies c - b \\ge 2 \\implies a + b - c = 3 - (c - b) \\le 1 \\;(\\text{not prime}) \\implies 5 \\le a < b < c',
        ],
        note: 'If $a = 2$, then $a + b + c > 2$ is even and composite; if $a = 3$, then odd $b < c$ gives $c - b \\ge 2$ and $a + b - c \\le 1$, not prime. Hence $5 \\le a < b < c$ and none of $a, b, c$ is divisible by $2$ or $3$.',
        tag: 'l33-elim',
        chips: [{ text: '$5 \\le a < b < c$', tone: 'blue', tag: 'l33-elim' }],
      },
      {
        label: '2. Use remainders upon division by 3 to force a + b - c = 3',
        whyMove: 'Each of $a, b, c$ has the form $3k + 1$ or $3k + 2$ (two bins for three primes). Either all three share one remainder (making $3 \\mid (a + b + c)$) or two share one remainder and the third takes the other (making $3$ divide one of $a + b - c, a + c - b, b + c - a$).',
        lines: [
          {
            math: '\\text{All three } 3k + 1 \\text{ or all three } 3k + 2 \\implies 3 \\mid (a + b + c) \\ge 5 + 7 + 11 = 23 \\;(\\text{composite})',
            reason: 'Summing three remainders of $1$ gives $3$, and summing three remainders of $2$ gives $6$; both make $a + b + c$ a multiple of $3$ exceeding $3$.',
          },
          {
            math: '\\text{2-vs-1 split of } 3k + 1,\\; 3k + 2 \\implies 3 \\text{ divides one of } a + b - c,\\; a + c - b,\\; b + c - a',
            reason: 'Adding the matching pair and subtracting the lone class gives remainder $1 + 1 - 2 = 0$ or $2 + 2 - 1 = 3$; since that prime is divisible by $3$, it must equal $3$.',
          },
          {
            math: 'a + b - c < a < b < c, \\quad a + b - c < a < a + c - b < b + c - a < a + b + c',
            reason: 'From $a < b < c$, the prime $a + b - c$ is strictly smaller than all six other primes.',
          },
          {
            math: 'a, b, c \\text{ odd} \\implies a + b - c \\text{ odd} \\;(\\neq 2) \\;\\land\\; 3 \\in \\{\\text{the } 7 \\text{ primes}\\} \\implies a + b - c = 3',
            reason: 'The smallest odd prime is $3$, so $3$ cannot exceed $a + b - c$ and must equal $a + b - c$ itself.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Same remainder on division by } 3 \\implies 3 \\mid (a+b+c) \\ge 23 \\;(\\text{composite})',
          '\\text{2-vs-1 split of } 3k + 1,\\; 3k + 2 \\implies 3 \\text{ divides one of } a + b - c,\\; a + c - b,\\; b + c - a',
          'a + b - c < a < b < c \\;\\land\\; a + b - c < a < a + c - b < b + c - a < a + b + c \\implies a + b - c = 3',
        ],
        note: 'If $a, b, c$ all had form $3k + 1$ or all $3k + 2$, then $3 \\mid (a + b + c) \\ge 23$ would be composite. Thus two lie in one class and the third in the other, making one of $a+b-c, a+c-b, b+c-a$ divisible by $3$ and hence equal to $3$. Because $a + b - c$ is odd and strictly the least of all seven primes, $a + b - c = 3$.',
        isKeyManipulation: true,
        tag: 'l33-mod3',
        chips: [{ text: '$a + b - c = 3$', tone: 'gold', tag: 'l33-mod3' }],
      },
      {
        label: '3. Minimize c ≥ 13, the sum, and the range',
        whyMove: 'Substitute $a + b = c + 3$ into both target expressions so $a + b + c = 2c + 3$ and the max-minus-min range $2c$ both depend solely on minimizing the prime $c$.',
        lines: [
          {
            math: 'c = a + b - 3 \\ge 5 + 7 - 3 = 9 \\implies c \\ge 11 \\; (c \\text{ prime})',
            reason: 'The smallest primes available for $a < b$ are $5$ and $7$.',
          },
          {
            math: 'c = 11 \\implies a + b = 14 \\text{ with } 5 \\le a < b < 11 \\implies (5, 9) \\text{ (composite) or } (7, 7) \\text{ (not distinct)}',
            reason: 'No valid prime pair $(a, b)$ gives $c = 11$, forcing $c \\ge 13$.',
          },
          {
            math: 'a + b + c = (c + 3) + c = 2c + 3 \\ge 29, \\qquad (a + b + c) - (a + b - c) = 2c \\ge 26',
            reason: 'Check attainment at $(a, b, c) = (5, 11, 13)$: the seven primes are $\\{3, 5, 7, 11, 13, 19, 29\\}$, all distinct and prime.',
            highlight: true,
          },
        ],
        math: [
          'c = a + b - 3 \\ge 5 + 7 - 3 = 9 \\implies c \\ge 11; \\quad c = 11 \\implies a + b = 14 \\;(\\text{no distinct } a<b<11)',
          'c = 13 \\implies (a, b, c) = (5, 11, 13) \\implies 3, 5, 7, 11, 13, 19, 29 \\text{ are all prime}',
          'a + b + c = 2c + 3 \\ge 29, \\qquad (a + b + c) - (a + b - c) = 2c \\ge 26',
        ],
        note: 'From $c = a + b - 3 \\ge 9$, testing $c = 11$ fails ($a + b = 14$ has no distinct primes $5 \\le a < b < 11$), forcing $c \\ge 13$. That gives $a + b + c = 2c + 3 \\ge 29$ and range $2c \\ge 26$, both attained by $(5, 11, 13)$ with primes $\\{3, 5, 7, 11, 13, 19, 29\\}$.',
        tag: 'l33-ans',
        chips: [{ text: '$a+b+c \\ge 29,\\; \\Delta_{\\min} = 26$', tone: 'green', tag: 'l33-ans' }],
      },
    ],
    takeaway:
      'When multiple linear combinations of primes are all prime, inspect divisibility by $2$ and remainders upon division by $3$ first: because $3$ is the only prime divisible by $3$, any prime combination forced to be a multiple of $3$ collapses to $3$ and pins down the smallest prime.',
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
    title: 'Erdős’s Elementary Chebyshev Bound: ∏ p < 4ⁿ',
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
        whyMove: 'Use strong induction on $n \\ge 1$: verify $n = 1, 2$, then knock out every even $n = 2m \\ge 4$ immediately because $2m$ adds no new prime to the product.',
        lines: [
          {
            math: 'P(1) = 1 < 4^1 = 4, \\qquad P(2) = 2 < 4^2 = 16',
            reason: 'Both base cases hold strictly (empty product $P(1) = 1$).',
          },
          {
            math: 'n = 2m \\ge 4 \\text{ even} \\implies 2m \\text{ composite} \\implies P(2m) = P(2m - 1) < 4^{2m-1} < 4^{2m}',
            reason: 'By strong induction at $2m - 1 < 2m$, the even step requires no new work.',
            highlight: true,
          },
        ],
        math: [
          'P(1) = 1 < 4^1, \\qquad P(2) = 2 < 4^2 = 16',
          'n = 2m \\ge 4 \\text{ even} \\implies 2m \\text{ is composite} \\implies P(2m) = P(2m - 1) < 4^{2m-1} < 4^{2m}',
        ],
        note: 'Base cases $P(1) = 1 < 4$ and $P(2) = 2 < 16$ hold, and for any even $n = 2m \\ge 4$, compositeness of $2m$ yields $P(2m) = P(2m - 1) < 4^{2m-1} < 4^{2m}$ directly from the strong induction hypothesis.',
        tag: 'base',
        chips: [{ text: 'Even $n \\ge 4$: $P(2m) = P(2m-1)$', tone: 'blue', tag: 'base' }],
      },
      {
        label: '2. Show every prime in (m + 1, 2m + 1] divides C(2m + 1, m)',
        whyMove: 'For odd $n = 2m + 1$ ($m \\ge 1$), trap all primes in the upper half $(m + 1, 2m + 1]$ inside a single integer: $\\binom{2m+1}{m} = (2m+1)!/(m!(m+1)!)$.',
        lines: [
          {
            math: '\\binom{2m + 1}{m} = \\frac{(2m + 1)!}{m!\\,(m + 1)!} \\in \\mathbb{Z}_{>0} \\iff m!\\,(m + 1)!\\,\\binom{2m + 1}{m} = (2m + 1)!',
            reason: 'Clearing the denominator avoids fractions when applying Lemma 2.6.',
          },
          {
            math: 'p \\text{ prime},\\; m + 1 < p \\le 2m + 1 \\implies p \\mid (2m + 1)! \\;\\land\\; p \\nmid m!\\,(m + 1)! \\xrightarrow{\\text{Lem 2.6}} p \\mid \\binom{2m + 1}{m}',
            reason: 'Every factor of $m!$ and $(m + 1)!$ is strictly smaller than $p$, so $p$ cannot divide either factorial.',
          },
          {
            math: '\\text{Distinct primes are pairwise coprime} \\xrightarrow{\\text{Thm 2.7 / Thm 1.8(c)}} \\prod_{m + 1 < p \\le 2m + 1} p \\;\\Big|\\; \\binom{2m + 1}{m}',
            reason: 'Hence the product of all upper-half primes is at most $\\binom{2m + 1}{m}$.',
            highlight: true,
          },
        ],
        math: [
          '\\binom{2m + 1}{m} = \\frac{(2m + 1)!}{m!\\,(m + 1)!} \\in \\mathbb{Z}_{>0}',
          'p \\text{ prime},\\; m + 1 < p \\le 2m + 1 \\implies p \\mid (2m + 1)!,\\; p \\nmid m!\\,(m + 1)! \\implies p \\mid \\binom{2m + 1}{m}',
        ],
        note: 'Every prime $p \\in (m + 1, 2m + 1]$ divides $(2m + 1)!$ while avoiding every factor of $m!(m + 1)!$. By Lemma 2.6 each such $p$ divides $\\binom{2m+1}{m}$, and pairwise coprimality of distinct primes (Thm 2.7) forces their full product to divide $\\binom{2m+1}{m}$.',
        isKeyManipulation: true,
        tag: 'trap',
        chips: [{ text: '$\\prod_{m+1 < p \\le 2m+1} p \\mid \\binom{2m+1}{m}$', tone: 'gold', tag: 'trap' }],
      },
      {
        label: '3. Bound C(2m + 1, m) < 4ᵐ by binomial symmetry',
        whyMove: 'Notice why Erdős picks odd $2m + 1$ rather than $2m$: row $2m + 1$ of Pascal’s triangle has two equal middle entries summing to less than $2^{2m+1} = 2 \\cdot 4^m$.',
        lines: [
          {
            math: '\\binom{2m + 1}{m} = \\binom{2m + 1}{m + 1}, \\qquad m \\ge 1 \\implies \\binom{2m + 1}{0} = \\binom{2m + 1}{2m + 1} = 1 > 0',
            reason: 'Because $m \\ge 1$, the indices $0, m, m + 1, 2m + 1$ are four distinct terms in $(1 + 1)^{2m+1}$, making the inequality strict.',
          },
          {
            math: '2\\binom{2m + 1}{m} = \\binom{2m + 1}{m} + \\binom{2m + 1}{m + 1} < \\sum_{k=0}^{2m+1} \\binom{2m + 1}{k} = 2^{2m+1} = 2 \\cdot 4^m',
            reason: 'Drop the positive outer terms and divide both sides by $2$.',
          },
          {
            math: '\\prod_{m + 1 < p \\le 2m + 1} p \\le \\binom{2m + 1}{m} < 4^m',
            reason: 'Combines divisibility from Step 2 (positive divisor $\\le$ dividend) with the strict binomial cap.',
            highlight: true,
          },
        ],
        math: [
          '\\binom{2m + 1}{m} = \\binom{2m + 1}{m + 1} \\implies 2\\binom{2m + 1}{m} < \\sum_{k=0}^{2m+1} \\binom{2m + 1}{k} = 2^{2m+1} = 2 \\cdot 4^m',
          '\\implies \\prod_{m + 1 < p \\le 2m + 1} p \\le \\binom{2m + 1}{m} < 4^m',
        ],
        note: 'Because $\\binom{2m+1}{m} = \\binom{2m+1}{m+1}$ are two distinct central terms in $(1 + 1)^{2m+1}$ and $m \\ge 1$ leaves positive outer terms $\\binom{2m+1}{0} = \\binom{2m+1}{2m+1} = 1$, we get $2\\binom{2m+1}{m} < 2 \\cdot 4^m$ and hence $\\prod_{m+1 < p \\le 2m+1} p < 4^m$.',
        isKeyManipulation: true,
        tag: 'binom',
        chips: [{ text: '$\\binom{2m+1}{m} < 4^m$', tone: 'violet', tag: 'binom' }],
      },
      {
        label: '4. Complete strong induction on odd n = 2m + 1',
        whyMove: 'Split $P(2m + 1)$ at $m + 1$: because $m \\ge 1$ guarantees $1 \\le m + 1 < 2m + 1$, strong induction applies cleanly to $P(m + 1)$.',
        lines: [
          {
            math: 'm \\ge 1 \\implies 1 \\le m + 1 < 2m + 1 \\xrightarrow{\\text{strong IH}} P(m + 1) < 4^{m+1}',
            reason: 'This is where strong induction (not weak induction) is essential: we jump back from $2m + 1$ to $m + 1$.',
          },
          {
            math: 'P(2m + 1) = P(m + 1) \\cdot \\prod_{m + 1 < p \\le 2m + 1} p < 4^{m+1} \\cdot 4^m = 4^{2m+1}',
            reason: 'The two powers of $4$ multiply to $4^{2m+1}$, closing strong induction for every $n \\ge 1$.',
            highlight: true,
          },
        ],
        math: [
          'P(2m + 1) = P(m + 1) \\cdot \\prod_{m + 1 < p \\le 2m + 1} p < 4^{m + 1} \\cdot 4^m = 4^{2m + 1}',
        ],
        note: 'Splitting $P(2m + 1)$ at $m + 1$ (valid for strong induction since $m \\ge 1 \\implies m + 1 < 2m + 1$) multiplies $P(m + 1) < 4^{m+1}$ by $\\prod_{m+1 < p \\le 2m+1} p < 4^m$ to give $P(2m + 1) < 4^{2m+1}$, closing the induction.',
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
    bookFigure: 'Fig 2.7 · Binary-Exponent Telescoping Chain for Doubling Exponents a, 2a, 4a, …',
    statement:
      'Determine all positive integers $k$ for which there exists a positive integer $n$ such that $\\dfrac{\\tau(n^2)}{\\tau(n)} = k$, where $\\tau(m)$ denotes the number of positive divisors of $m$.',
    hint:
      'Write $\\tau(n^2)/\\tau(n) = \\prod (2e_i + 1)/(e_i + 1)$ to check parity of $k$ first. For building any odd $k$ by strong induction, inspect how a chain of doubled exponents $a, 2a, 4a, \\dots$ telescopes the product of ratios.',
    keyIdea:
      'Expanding $\\tau(n^2)/\\tau(n) = \\prod (2a_i + 1)/(a_i + 1)$ shows right away that $\\tau(n^2)$ is odd, forcing $k$ to be odd.\n\nTo build any odd $k$ by strong induction, choose doubling exponents $a, 2a, 4a, \\dots$ so the fractions $(2a+1)/(a+1) \\cdot (4a+1)/(2a+1) \\cdots$ telescope to $(2^m a + 1)/(a + 1)$. This reduces $k$ to the smaller odd part $u$ of $k + 1 = 2^m u$.',
    steps: [
      {
        label: '1. Necessity (k odd) and binary split of k + 1',
        whyMove: 'First filter out impossible values of $k$ using parity of $\\tau(n^2)$ (Thm 2.13(5)), then set up strong induction on odd $k$ by stripping all factors of $2$ from the even integer $k + 1$.',
        lines: [
          {
            math: '\\tau(n^2) = \\prod_p \\bigl(2\\,v_p(n) + 1\\bigr) \\;(\\text{odd}) \\implies k \\mid \\tau(n^2) \\implies k \\text{ is odd}',
            reason: 'Every factor $2\\,v_p(n) + 1$ is odd (Thm 2.13(5)), so $\\tau(n^2) = k\\,\\tau(n)$ is odd, forcing $k$ to be odd.',
          },
          {
            math: '\\text{Base } k = 1:\\; n = 1 \\implies \\frac{\\tau(1^2)}{\\tau(1)} = \\frac{1}{1} = 1',
            reason: 'Anchor strong induction on odd $k \\ge 1$ at $k = 1$.',
          },
          {
            math: 'k \\ge 3 \\text{ odd} \\implies k + 1 = 2^m u \\qquad \\left(m = v_2(k + 1) \\ge 1,\\; u \\text{ odd},\\; 1 \\le u = \\frac{k + 1}{2^m} \\le \\frac{k + 1}{2} < k\\right)',
            reason: 'Since $k + 1$ is even and $k \\ge 3$, its odd part $u$ is strictly smaller than $k$, ready for strong induction.',
            highlight: true,
          },
        ],
        math: [
          '\\tau(n^2) = \\prod_p \\bigl(2\\,v_p(n) + 1\\bigr) \\;(\\text{odd}) \\implies k \\mid \\tau(n^2) \\implies k \\text{ is odd}',
          'k = 1:\\; n = 1; \\qquad k \\ge 3 \\text{ odd} \\implies k + 1 = 2^m u \\quad (m = v_2(k + 1) \\ge 1,\\; 1 \\le u < k \\text{ odd})',
        ],
        note: 'Theorem 2.13(5) makes $\\tau(n^2) = \\prod_p (2\\,v_p(n) + 1)$ odd, so any ratio $k \\mid \\tau(n^2)$ must be odd. For sufficiency by strong induction on odd $k$ (base $k = 1$ at $n = 1$), writing $k + 1 = 2^m u$ gives $m \\ge 1$ and an odd part $1 \\le u < k$.',
        tag: 'split',
        chips: [
          { text: '$k \\mid \\tau(n^2) \\implies k$ odd', tone: 'blue', tag: 'split' },
          { text: '$k + 1 = 2^m u$', tone: 'gold', tag: 'split' },
        ],
      },
      {
        label: '2. Choose a = (2ᵐ − 1)u − 1 and build the doubling block N',
        whyMove: 'We want a prime-power block $N$ whose divisor ratio equals $k / u$; doubling exponents $a, 2a, \\dots, 2^{m-1}a$ telescopes to $(2^m a + 1)/(a + 1)$, and solving $(2^m a + 1)/(a + 1) = (2^m u - 1)/u$ yields $a = (2^m - 1)u - 1$.',
        lines: [
          {
            math: 'a := (2^m - 1)u - 1 \\qquad (\\text{check } a \\ge 2 \\text{ so every exponent is positive})',
            reason: 'Solve $(2^m a + 1)/(a + 1) = k/u = (2^m u - 1)/u$ directly to discover this exact choice of $a$.',
          },
          {
            math: 'm = 1 \\implies 2u = k + 1 \\ge 4 \\xrightarrow{u \\text{ odd}} u \\ge 3 \\implies a = u - 1 \\ge 2',
            reason: 'When $m = 1$, $k \\ge 3$ forces $u \\ge 2$; because $u$ is odd, $u \\ge 3$ and hence $a \\ge 2$.',
            highlight: true,
          },
          {
            math: 'm \\ge 2 \\implies 2^m - 1 \\ge 3 \\implies a = (2^m - 1)u - 1 \\ge 3(1) - 1 = 2',
            reason: 'When $m \\ge 2$, even $u = 1$ gives $a \\ge 2$, so every exponent $a, 2a, \\dots, 2^{m-1}a$ is positive.',
            highlight: true,
          },
          {
            math: 'N := p_0^a \\, p_1^{2a} \\, p_2^{4a} \\cdots p_{m-1}^{2^{m-1}a} \\qquad (p_0, \\dots, p_{m-1} \\text{ distinct primes})',
            reason: 'Build a block of $m$ distinct primes whose exponents double at every step.',
          },
        ],
        math: [
          'a := (2^m - 1)u - 1 \\ge 2 \\qquad (m = 1 \\Rightarrow u \\ge 3;\\; m \\ge 2 \\Rightarrow 2^m - 1 \\ge 3)',
          'N := p_0^a p_1^{2a} \\cdots p_{m-1}^{2^{m-1}a} \\qquad (p_0, \\dots, p_{m-1} \\text{ distinct primes})',
        ],
        note: 'Set $a = (2^m - 1)u - 1$: when $m = 1$, odd $u = (k+1)/2 \\ge 2$ forces $u \\ge 3$ and $a \\ge 2$; when $m \\ge 2$, $2^m - 1 \\ge 3$ again forces $a \\ge 2$. Pick $m$ distinct primes $p_0, \\dots, p_{m-1}$ and form $N = p_0^a p_1^{2a} \\cdots p_{m-1}^{2^{m-1}a}$.',
        isKeyManipulation: true,
        tag: 'tele',
        chips: [{ text: '$a = (2^m - 1)u - 1 \\ge 2$', tone: 'gold', tag: 'tele' }],
      },
      {
        label: '3. Telescope τ(N²)/τ(N) diagonally to k / u',
        whyMove: 'Write out the $m$ prime-power ratios: every numerator matches the very next denominator, leaving only the last numerator over the first denominator.',
        lines: [
          {
            math: '\\frac{\\tau(N^2)}{\\tau(N)} = \\frac{2a + 1}{a + 1} \\cdot \\frac{4a + 1}{2a + 1} \\cdot \\frac{8a + 1}{4a + 1} \\cdots \\frac{2^m a + 1}{2^{m-1} a + 1} = \\frac{2^m a + 1}{a + 1}',
            reason: 'Every interior factor $2a + 1, 4a + 1, \\dots, 2^{m-1}a + 1$ cancels diagonally.',
          },
          {
            math: 'a + 1 = (2^m - 1)u, \\qquad 2^m a + 1 = 2^m(2^m - 1)u - (2^m - 1) = (2^m - 1)(2^m u - 1) = (2^m - 1)k',
            reason: 'Substitute $a = (2^m - 1)u - 1$ and factor out $2^m - 1 > 0$ using $2^m u - 1 = k$.',
          },
          {
            math: '\\frac{\\tau(N^2)}{\\tau(N)} = \\frac{(2^m - 1)k}{(2^m - 1)u} = \\frac{k}{u}',
            reason: 'The common factor $2^m - 1$ cancels cleanly, hitting the exact multiplier $k / u$.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{\\tau(N^2)}{\\tau(N)} = \\frac{2a+1}{a+1} \\cdot \\frac{4a+1}{2a+1} \\cdots \\frac{2^m a + 1}{2^{m-1}a + 1} = \\frac{2^m a + 1}{a + 1}',
          '\\frac{2^m\\bigl((2^m - 1)u - 1\\bigr) + 1}{(2^m - 1)u} = \\frac{(2^m - 1)(2^m u - 1)}{(2^m - 1)u} = \\frac{k}{u}',
        ],
        note: 'Doubling exponents cancels every interior factor diagonally, collapsing $\\tau(N^2)/\\tau(N)$ to $(2^m a + 1)/(a + 1)$. Plugging in $a = (2^m - 1)u - 1$ factors out $2^m - 1$ and simplifies directly to $k / u$.',
        isKeyManipulation: true,
        tag: 'hit',
        chips: [{ text: '$\\frac{\\tau(N^2)}{\\tau(N)} = \\frac{k}{u}$', tone: 'gold', tag: 'hit' }],
      },
      {
        label: '4. Multiply by fresh primes via Euclid and check k = 5',
        whyMove: 'To multiply the strong-induction ratio $u$ (from $n_0$) by our new ratio $k/u$ (from $N$), pick the $m$ primes $p_0, \\dots, p_{m-1}$ outside the prime divisors of $n_0$ using Theorem 2.9.',
        lines: [
          {
            math: '1 \\le u < k \\text{ odd} \\xrightarrow{\\text{strong IH}} \\exists n_0 \\in \\mathbb{Z}_{>0}:\\; \\frac{\\tau(n_0^2)}{\\tau(n_0)} = u',
            reason: 'Strong induction supplies a witness $n_0$ for the smaller odd integer $u$.',
          },
          {
            math: '\\text{Pick } p_0, \\dots, p_{m-1} \\nmid n_0 \\;(\\text{Thm 2.9}) \\implies \\gcd(n_0, N) = 1 \\implies \\frac{\\tau((n_0 N)^2)}{\\tau(n_0 N)} = \\frac{\\tau(n_0^2)}{\\tau(n_0)} \\cdot \\frac{\\tau(N^2)}{\\tau(N)} = u \\cdot \\frac{k}{u} = k',
            reason: 'Disjoint prime supports let $\\tau$ factor multiplicatively across $n_0$ and $N$ (Thm 2.13(5)).',
            highlight: true,
          },
          {
            math: '\\text{Check } k = 5:\\; 5 + 1 = 2^1 \\cdot 3 \\;(m=1, u=3, a=2),\\; n_0 = 2^2 \\cdot 3^4 \\implies n = 2^2 \\cdot 3^4 \\cdot 5^2,\\; \\frac{\\tau(n^2)}{\\tau(n)} = \\frac{5\\cdot 9\\cdot 5}{3\\cdot 5\\cdot 3} = 5',
            reason: 'Every odd positive integer $k$ is therefore attainable, and no even $k$ is.',
          },
        ],
        math: [
          '\\gcd(n_0, N) = 1 \\implies \\frac{\\tau((n_0 N)^2)}{\\tau(n_0 N)} = \\frac{\\tau(n_0^2)}{\\tau(n_0)} \\cdot \\frac{\\tau(N^2)}{\\tau(N)} = u \\cdot \\frac{k}{u} = k',
          '\\text{Check } k = 5:\\; n = 2^2 \\cdot 3^4 \\cdot 5^2 \\implies \\frac{\\tau(n^2)}{\\tau(n)} = \\frac{5\\cdot 9\\cdot 5}{3\\cdot 5\\cdot 3} = 5',
        ],
        note: 'Strong induction gives $n_0$ with ratio $u < k$, and Euclid’s Theorem (Thm 2.9) lets us pick $p_0, \\dots, p_{m-1} \\nmid n_0$ so $\\gcd(n_0, N) = 1$. Multiplicativity of $\\tau$ then gives ratio $u \\cdot (k/u) = k$, proving all odd $k \\ge 1$ work (as checked at $k = 5$).',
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
