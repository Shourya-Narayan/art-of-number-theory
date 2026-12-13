import type { LearningAidEntry } from '../learningAids';

export const CH01_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 1: DIVISIBILITY, EUCLID & LINEAR DIOPHANTINE
  // =========================================================================
  '1/bridge-1.0': {
    toyExample: {
      title: 'Kill n in gcd(2n + 3, 5n + 7)',
      setup: 'Suppose $d$ divides both $2n + 3$ and $5n + 7$. Match the $n$-coefficients and subtract:',
      math: [
        '5(2n + 3) - 2(5n + 7) = (10n + 15) - (10n + 14) = 1',
      ],
      result: 'Since $d \\mid 1$, we get $\\gcd(2n + 3, 5n + 7) = 1$ for EVERY integer $n$, without testing a single value!',
    },
    quickCheck: {
      question: 'Which statement about divisibility and remainders is TRUE?',
      options: [
        '$0 \\mid 7$ is true because $0$ divides every integer',
        '$7 \\mid 0$ is true, and dividing $-17$ by $5$ gives remainder $+3$',
        'Dividing $-17$ by $5$ gives quotient $-3$ and remainder $-2$',
      ],
      answerIndex: 1,
      explanation: 'Since $0 = 7 \\cdot 0$, every nonzero integer divides $0$. In the Division Algorithm, remainders must satisfy $0 \\le r < 5$, so $-17 = 5(-4) + 3$.',
    },
  },
  '1/bridge-1.1': {
    toyExample: {
      title: 'Infinite Descent on √2 = a/b',
      setup: 'Assume $\\sqrt{2} = a/b$ with minimal positive denominator $b$:',
      math: [
        'a^2 = 2b^2 \\implies a = 2a_1 \\implies 4a_1^2 = 2b^2 \\implies b = 2b_1 \\implies \\sqrt{2} = \\frac{a_1}{b_1}',
      ],
      result: 'We built a strictly smaller positive denominator $0 < b_1 = b/2 < b$, contradicting Well-Ordering!',
    },
    quickCheck: {
      question: 'Why does the Well-Ordering Principle fail for the open interval $(0, 1) \\subset \\mathbb{R}$?',
      options: [
        'Because $(0, 1)$ is empty',
        'Because $(0, 1)$ contains negative numbers',
        'Because for any $x \\in (0, 1)$, $x/2$ is strictly smaller and still in $(0, 1)$',
      ],
      answerIndex: 2,
      explanation: 'WOP requires a discrete lower-bounded set like $\\mathbb{Z}_{\\ge 0}$. In $(0, 1)$ you can halve forever ($1/2, 1/4, 1/8, \\dots$) without ever hitting a minimum.',
    },
  },
  '1/def-1.1': {
    whyItWorks:
      'Because nonnegative integers are spaced 1 unit apart and cannot go below 0, any nonempty pile of them must have a bottom element, giving us both Strong Induction and Infinite Descent.',
    toyExample: {
      title: 'Smallest Positive Linear Combination of 6 and 9',
      setup: 'Consider $S = \\{6x + 9y > 0 : x, y \\in \\mathbb{Z}\\}$:',
      math: ['6(-1) + 9(1) = 3 \\in S, \\qquad 3 \\mid (6x + 9y) \\implies \\min(S) = 3'],
      result: 'Every element of $S$ is a positive multiple of $3$, so Well-Ordering picks out $3 = \\gcd(6, 9)$ cleanly!',
    },
    quickCheck: {
      question: 'Which set is GUARANTEED to have a smallest element by the Well-Ordering Principle?',
      options: [
        'The set of all negative integers $\\{-1, -2, -3, \\dots\\}$',
        'The set of all positive multiples of $7$ exceeding $100$',
        'The set of all positive rational numbers $p/q > 0$',
      ],
      answerIndex: 1,
      explanation: 'Positive multiples of $7$ above $100$ form a nonempty subset of $\\mathbb{Z}_{\\ge 0}$, so WOP guarantees a least element (namely $105$).',
    },
  },
  '1/thm-1.3': {
    whyItWorks:
      'Stepping backwards from $a$ in jumps of size $b$ eventually drops you into the window $[0, b - 1]$, and because that window is strictly narrower than one jump $b$, you can only land in ONE spot.',
    toyExample: {
      title: 'Division Algorithm on Positive vs. Negative Inputs',
      setup: 'Compare dividing $+23$ and $-23$ by $b = 6$:',
      math: ['23 = 6(3) + 5 \\quad (0 \\le 5 < 6), \\qquad -23 = 6(-4) + 1 \\quad (0 \\le 1 < 6)'],
      result: 'For $-23$, go one step PAST $-18$ down to $-24$, then step UP by $+1$ so the remainder stays nonnegative!',
    },
    quickCheck: {
      question: 'What are the unique quotient $q$ and remainder $r$ when dividing $a = -19$ by $b = 4$?',
      options: [
        '$q = -4,\\; r = -3$',
        '$q = -5,\\; r = 1$',
        '$q = -4,\\; r = 3$',
      ],
      answerIndex: 1,
      explanation: 'Check: $4(-5) + 1 = -20 + 1 = -19$, and $0 \\le 1 < 4$. Remainder $-3$ violates $r \\ge 0$.',
    },
  },
  '1/thm-1.5': {
    whyItWorks:
      'Writing $a \\mid b$ as $b = ak$ turns divisibility into multiplication, so transitivity, linear combinations, and size bounds ($|a| \\le |b|$ for $b \\neq 0$) follow immediately from ordinary integer arithmetic.',
    toyExample: {
      title: 'Using Size Bound to Trap Unknown Divisors',
      setup: 'Suppose $n + 2$ divides $n + 10$ for a positive integer $n$:',
      math: ['(n + 2) \\mid \\bigl((n + 10) - (n + 2)\\bigr) = 8 \\implies n + 2 \\in \\{4, 8\\} \\implies n \\in \\{2, 6\\}'],
      result: 'Subtracting killed $n$, and the size bound $n + 2 \\le 8$ instantly reduced infinitely many integers down to $n = 2, 6$!',
    },
    quickCheck: {
      question: 'If $d \\mid (3n + 4)$ and $d \\mid (n + 1)$, what MUST $d$ divide?',
      options: [
        '$d \\mid 1$, so $d = \\pm 1$',
        '$d \\mid 3$, so $d \\in \\{\\pm 1, \\pm 3\\}$',
        '$d \\mid 4$, so $d \\in \\{\\pm 1, \\pm 2, \\pm 4\\}$',
      ],
      answerIndex: 0,
      explanation: 'Compute $(3n + 4) - 3(n + 1) = 1$. Any common divisor $d$ divides this linear combination, so $d \\mid 1$.',
    },
  },
  '1/thm-1.7': {
    whyItWorks:
      'Every step of Euclid’s algorithm replaces a pair by a linear combination of the same two numbers, so tracing those steps backwards expresses $\\gcd(a, b)$ directly as $ax + by$.',
    toyExample: {
      title: 'Bézout Combination for (15, 11)',
      setup: 'Find integers $x, y$ such that $15x + 11y = \\gcd(15, 11) = 1$:',
      math: ['15 = 1(11) + 4, \\quad 11 = 2(4) + 3, \\quad 4 = 1(3) + 1 \\implies 1 = 15(3) + 11(-4)'],
      result: 'Check: $15(3) + 11(-4) = 45 - 44 = 1$, proving $\\gcd(15, 11) = 1$ in a single equation!',
    },
    quickCheck: {
      question: 'If $6x + 10y = 14$ has an integer solution, what does Bézout’s Theorem guarantee about $\\gcd(6, 10)$?',
      options: [
        '$\\gcd(6, 10)$ must equal $14$',
        '$\\gcd(6, 10)$ must divide $14$',
        '$6$ and $10$ must be coprime',
      ],
      answerIndex: 1,
      explanation: 'The set of integer values of $ax + by$ is ALL multiples of $d = \\gcd(a, b)$. Here $d = 2$ divides $14$, so solutions exist (even though $d \\neq 14$).',
    },
  },
  '1/thm-1.8': {
    whyItWorks:
      'When $\\gcd(a, b) = 1$, multiplying Bézout’s identity $ax + by = 1$ by $c$ produces $acx + bcy = c$: if $a$ divides $bc$, then $a$ divides BOTH terms on the left and is forced to divide $c$!',
    toyExample: {
      title: 'Why Coprimality Is Essential in Euclid’s Lemma',
      setup: 'Compare $4 \\mid (2 \\cdot 6)$ against $5 \\mid (3 \\cdot 10)$:',
      math: ['4 \\mid 12 \\text{ yet } 4 \\nmid 2 \\text{ and } 4 \\nmid 6 \\; (\\gcd(4, 2) = 2 > 1); \\qquad 5 \\mid 30,\\; \\gcd(5, 3) = 1 \\implies 5 \\mid 10'],
      result: 'When $\\gcd(a, b) > 1$, $a$ can split its factors across $b$ and $c$; coprimality blocks splitting completely!',
    },
    quickCheck: {
      question: 'Suppose $6 \\mid 15k$ for an integer $k$. What is the strongest divisibility conclusion about $k$?',
      options: [
        '$6 \\mid k$',
        '$2 \\mid k$',
        '$3 \\mid k$',
      ],
      answerIndex: 1,
      explanation: 'Divide both $6$ and $15$ by $\\gcd(6, 15) = 3$: $6 \\mid 15k \\iff 2 \\mid 5k$. Since $\\gcd(2, 5) = 1$, Euclid’s Lemma forces $2 \\mid k$ (test $k = 2$: $6 \\mid 30$!).',
    },
  },
  '1/thm-1.10': {
    whyItWorks:
      'Subtracting any multiple of $b$ from $a$ never changes the set of common divisors, so replacing $(a, b)$ with $(b, r)$ shrinks the numbers rapidly while preserving $\\gcd(a, b)$ untouched until the remainder hits $0$.',
    toyExample: {
      title: 'Three-Step Euclidean Collapse of gcd(252, 105)',
      setup: 'Repeatedly replace the larger number by its remainder modulo the smaller:',
      math: ['252 = 2(105) + 42 \\implies 105 = 2(42) + 21 \\implies 42 = 2(21) + 0'],
      result: 'The last nonzero remainder is $21$, so $\\gcd(252, 105) = 21$ without factoring either number!',
    },
    quickCheck: {
      question: 'In Euclid’s algorithm, which step gives $\\gcd(a, b)$?',
      options: [
        'The first quotient $q_1$',
        'The last NONZERO remainder',
        'The sum of all remainders',
      ],
      answerIndex: 1,
      explanation: 'Each step preserves $\\gcd(r_{k-1}, r_k)$. When $r_{m+1} = 0$, $\\gcd(r_m, 0) = r_m$, the last nonzero remainder.',
    },
  },
  '1/thm-1.11': {
    whyItWorks:
      'Multiplying $a$ and $b$ counts every shared prime factor TWICE; dividing by $\\gcd(a, b)$ removes the duplicate overlap once, leaving the exact smallest common multiple $\\operatorname{lcm}(a, b)$.',
    toyExample: {
      title: 'Verify gcd · lcm = ab on (12, 18)',
      setup: 'Compute both values for $a = 12$ and $b = 18$:',
      math: ['\\gcd(12, 18) = 6, \\qquad \\operatorname{lcm}(12, 18) = \\frac{12 \\cdot 18}{6} = 36'],
      result: 'Check: $6 \\times 36 = 216 = 12 \\times 18$, and $\\operatorname{lcm}$ is instant once Euclid gives $\\gcd$!',
    },
    quickCheck: {
      question: 'Two positive integers $a, b$ satisfy $\\gcd(a, b) = 4$ and $ab = 480$. What is $\\operatorname{lcm}(a, b)$?',
      options: ['$120$', '$60$', '$240$'],
      answerIndex: 0,
      explanation: 'By Theorem 1.11, $\\operatorname{lcm}(a, b) = ab / \\gcd(a, b) = 480 / 4 = 120$.',
    },
  },
  '1/thm-1.12': {
    whyItWorks:
      'Once you find ONE point $(x_0, y_0)$ on the line $ax + by = c$, moving to any other integer point means adding $+b/d$ to $x$ and subtracting $-a/d$ from $y$ so the net change $a(b/d) + b(-a/d) = 0$ cancels perfectly.',
    toyExample: {
      title: 'All Solutions of 6x + 15y = 21',
      setup: 'First divide through by $d = \\gcd(6, 15) = 3$ to get $2x + 5y = 7$:',
      math: ['(x_0, y_0) = (1, 1) \\implies (x, y) = (1 + 5t,\\; 1 - 2t) \\qquad (t \\in \\mathbb{Z})'],
      result: 'Check $t = -1$: $(x, y) = (-4, 3)$ gives $6(-4) + 15(3) = -24 + 45 = 21$!',
    },
    quickCheck: {
      question: 'Which linear Diophantine equation has NO integer solutions?',
      options: [
        '$14x + 21y = 35$',
        '$12x + 18y = 25$',
        '$9x - 4y = 1$',
      ],
      answerIndex: 1,
      explanation: 'In $12x + 18y = 25$, $\\gcd(12, 18) = 6$, and $6 \\nmid 25$, so no integer pair $(x, y)$ can ever hit $25$.',
    },
  },
  '1/thm-1.13': {
    toyExample: {
      title: 'Chicken McNugget Coins: (3, 5)',
      setup: 'Find the largest unreachable total and total gap count for coins $a = 3, b = 5$:',
      math: ['g(3, 5) = 3 \\cdot 5 - 3 - 5 = 7, \\qquad \\#\\text{gaps} = \\frac{(3 - 1)(5 - 1)}{2} = 4'],
      result: 'The exact $4$ unreachable positive integers are $\\{1, 2, 4, 7\\}$; every integer $\\ge 8$ can be made!',
    },
    quickCheck: {
      question: 'Using only $4$-cent and $7$-cent stamps, what is the largest postage amount you CANNOT form?',
      options: ['$17$', '$18$', '$21$'],
      answerIndex: 0,
      explanation: 'Since $\\gcd(4, 7) = 1$, Frobenius gives $g(4, 7) = 4 \\cdot 7 - 4 - 7 = 28 - 11 = 17$. (Check: $18 = 4 + 7 + 7$.)',
    },
  },
  '1/thm-1.15': {
    whyItWorks:
      'Take the smallest positive integer $d$ in a nonempty additive subgroup $I$. Dividing any other $x \\in I$ by $d$ leaves a remainder $r = x - qd \\in I$ with $0 \\le r < d$, which MUST be $0$ by minimality of $d$!',
    toyExample: {
      title: 'Generator of the Ideal Generated by 18 and 30',
      setup: 'Consider $I = \\{18x + 30y : x, y \\in \\mathbb{Z}\\}$:',
      math: ['\\min(I \\cap \\mathbb{Z}_{>0}) = \\gcd(18, 30) = 6 \\implies I = 6\\mathbb{Z}'],
      result: 'Every combination of $18$ and $30$ is simply a multiple of $6$, and every multiple of $6$ is reachable!',
    },
    quickCheck: {
      question: 'Suppose $I \\subseteq \\mathbb{Z}$ is closed under subtraction and contains $12$ and $20$. What MUST be true about the positive generator $d$ of $I$?',
      options: [
        '$d$ must divide $\\gcd(12, 20) = 4$',
        '$d$ must be a multiple of $\\operatorname{lcm}(12, 20) = 60$',
        '$d$ must equal $8$',
      ],
      answerIndex: 0,
      explanation: 'By Theorem 1.15, $I = d\\mathbb{Z}$. Since $12, 20 \\in d\\mathbb{Z}$, $d$ divides both $12$ and $20$, hence $d \\mid 4$ (so $I$ is $4\\mathbb{Z}$, $2\\mathbb{Z}$, or $\\mathbb{Z}$).',
    },
  },
  '1/thm-1.20': {
    toyExample: {
      title: 'Worst-Case Input for 4 Euclidean Steps: (8, 5)',
      setup: 'Watch consecutive Fibonacci numbers $F_6 = 8, F_5 = 5$ force every quotient to be $1$:',
      math: ['8 = 1(5) + 3, \\quad 5 = 1(3) + 2, \\quad 3 = 1(2) + 1, \\quad 2 = 2(1) + 0'],
      result: 'It takes $4$ steps for $b = 5$ ($1$ digit), safely below Lamé’s cap of $5 \\times 1 = 5$ steps!',
    },
    quickCheck: {
      question: 'Which inputs make Euclid’s algorithm take the MAXIMUM possible number of steps for their size?',
      options: [
        'Powers of $2$, like $(2^n, 2^{n-1})$',
        'Consecutive Fibonacci numbers $(F_{n+1}, F_n)$',
        'Two consecutive odd primes',
      ],
      answerIndex: 1,
      explanation: 'Consecutive Fibonacci numbers force every quotient to be the smallest possible ($q_i = 1$), shrinking as slowly as possible.',
    },
  },
};
