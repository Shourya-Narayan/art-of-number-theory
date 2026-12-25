import type { ProofItemData } from '../types';

export const CH10_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-10.0',
    chapter: 10,
    badge: 'Bridge 10.0',
    title: 'Integer Polynomials vs. Real Polynomials: The Divisibility Law',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 10.1 & Thm 10.4',
    statement:
      'Over $\\mathbb{R}$, a polynomial can interpolate any finite set of points $(a_i, y_i)$ with distinct $a_i$. Over $\\mathbb{Z}[X]$, integer values are tightly constrained by **$(a - b) \\mid (P(a) - P(b))$** for all integers $a, b$, which is the starting point for most Olympiad polynomial problems.',
    keyIdea:
      'When a problem gives values of $P \\in \\mathbb{Z}[X]$ at specific integers (such as $P(1) = 5$ and $P(4) = 9$), test $(a - b) \\mid (P(a) - P(b))$ right away; pairwise differences often rule out existence at once or pin down values at other integers modulo their LCM.',
    whyItWorks:
      'Because $P(X) = \\sum c_k X^k$ has integer coefficients, $a - b$ factors out of every term $a^k - b^k$ in $P(a) - P(b) = \\sum c_k(a^k - b^k)$. Consequently, inputs congruent modulo $d$ must yield outputs congruent modulo $d$.',
    steps: [
      {
        label: '1. Ruling out values via (a − b) | (P(a) − P(b))',
        math: [
          'P(1) = 5,\\; P(4) = 9 \\implies (4 - 1) \\mid (9 - 5) \\implies 3 \\mid 4 \\; (\\text{contradiction: no such } P \\in \\mathbb{Z}[X])',
        ],
        note: 'Regardless of the degree of $P$, no integer polynomial can take $P(1) = 5$ and $P(4) = 9$, because $4 - 1 = 3$ does not divide $9 - 5 = 4$.',
        isKeyManipulation: true,
        tag: 'b100-imp',
        chips: [{ text: '$3 \\nmid 4$ rules out every degree', tone: 'blue', tag: 'b100-imp' }],
      },
      {
        label: '2. Factoring off repeated values: P(X) = (X − a₁)⋯(X − aₖ)Q(X) + c',
        math: [
          'P(a_1) = P(a_2) = \\dots = P(a_k) = c \\implies P(X) - c = (X - a_1)(X - a_2)\\cdots(X - a_k)Q(X) \\quad \\bigl(Q \\in \\mathbb{Z}[X]\\bigr)',
        ],
        note: 'When $P$ takes the same value $c$ at $k$ distinct integers $a_1, \\dots, a_k$, subtracting $c$ makes each $a_i$ a root of $P(X) - c$ in $\\mathbb{Z}[X]$. Evaluating at another integer $n \\notin \\{a_1, \\dots, a_k\\}$ then expresses $P(n) - c$ as a multiple of $k$ distinct nonzero integers $(n - a_i)$.',
        isKeyManipulation: true,
        tag: 'b100-fac',
        chips: [{ text: 'Subtract $c$ to factor out $\\prod(X - a_i)$', tone: 'gold', tag: 'b100-fac' }],
      },
      {
        label: '3. Integer-valued polynomials need not lie in ℤ[X]',
        math: [
          'P(X) = \\frac{X(X - 1)}{2} = \\binom{X}{2} \\notin \\mathbb{Z}[X], \\quad \\text{yet } P(n) \\in \\mathbb{Z} \\; (\\forall n \\in \\mathbb{Z})',
        ],
        note: 'The polynomial $\\frac{1}{2}X^2 - \\frac{1}{2}X$ has non-integer coefficients yet maps every integer to an integer. Pólya’s Theorem (Thm 10.11) shows that integer-valued polynomials are precisely the $\\mathbb{Z}$-linear combinations of $\\binom{X}{k}$.',
        tag: 'b100-polya',
        chips: [{ text: '$\\binom{X}{k}$ forms the integer-valued basis', tone: 'violet', tag: 'b100-polya' }],
      },
      {
        label: '4. Shifting P(X + c) to apply Eisenstein’s Criterion',
        math: [
          'P(X) \\text{ irreducible over } \\mathbb{Q} \\iff P(X + c) \\text{ irreducible over } \\mathbb{Q} \\quad (\\forall c \\in \\mathbb{Z})',
        ],
        note: 'When Eisenstein’s Criterion (Thm 10.15) does not apply directly to $P(X)$, as with $X^4 + X^3 + X^2 + X + 1$, try substituting $X = Y + c$, most often $c = \\pm 1$.\n\nTranslation preserves irreducibility over $\\mathbb{Q}$ and often brings out a prime dividing every non-leading coefficient.',
        tag: 'b100-eis',
        chips: [{ text: 'Test $P(X \\pm 1)$ for shifted Eisenstein', tone: 'green', tag: 'b100-eis' }],
      },
    ],
    takeaway:
      'Start integer-polynomial problems with $(a - b) \\mid (P(a) - P(b))$, subtract repeated values $P(X) - c = \\prod(X - a_i)Q(X)$, and remember that $\\binom{X}{k}$ spans all integer-valued polynomials.',
    pitfall:
      'Assuming $P(n) \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$ forces $P(X) \\in \\mathbb{Z}[X]$ or preserves $(a - b) \\mid (P(a) - P(b))$ fails already at $P(X) = \\binom{X}{2}$, where $P(2) - P(0) = 1$ is not divisible by $2$.\n\nFor a degree-$d$ polynomial, taking integer values on $\\mathbb{Z}$ guarantees only $d!\\, P(X) \\in \\mathbb{Z}[X]$ via the Newton binomial expansion.',
    relations: [
      { kind: 'motivates', target: '10/def-10.1' },
      { kind: 'motivates', target: '10/thm-10.11' },
      { kind: 'motivates', target: '10/thm-10.15' },
      { kind: 'motivates', target: '10/thm-10.4' },
    ],
  },
  {
    id: 'bridge-10.1',
    chapter: 10,
    badge: 'Bridge 10.1',
    title: 'Roots, Factors, and Vieta’s Formulas Over ℤ',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 10.3 & Thm 10.6',
    statement:
      'A polynomial with integer roots $r_1, r_2, \\dots, r_n$ links its roots to its coefficients via **Vieta’s Formulas** and the **Factor Theorem** $P(X) = a_n \\prod (X - r_i)$. Combining Vieta’s identities with evaluation at $X = 0, 1, -1$ settles many polynomial divisibility and root-counting problems without expanding products.',
    keyIdea:
      'Switch freely between the expanded form $a_n X^n + \\dots + a_0$ and the factored form $a_n(X - r_1)\\cdots(X - r_n)$; evaluating both at $X = 0, 1, -1$ turns symmetric root expressions into divisibility constraints.',
    whyItWorks:
      'Comparing coefficients of $a_n(X - r_1)\\cdots(X - r_n)$ expresses elementary symmetric sums of the roots in terms of $a_k/a_n$, while substituting $X = 1$ and $X = -1$ directly produces $\\prod(1 - r_i) = P(1)/a_n$ and $\\prod(1 + r_i) = (-1)^n P(-1)/a_n$ without computing individual roots.',
    steps: [
      {
        label: '1. Vieta’s formulas for sum and product of roots',
        math: [
          'a_n X^n + a_{n-1} X^{n-1} + \\dots + a_0 = a_n \\prod_{i=1}^n (X - r_i) \\implies \\sum r_i = -\\frac{a_{n-1}}{a_n}, \\qquad \\prod r_i = (-1)^n \\frac{a_0}{a_n}',
        ],
        note: 'For a monic integer polynomial ($a_n = 1$), every integer root divides $a_0$, and if all $n$ roots (with multiplicity) are integers, their product equals $(-1)^n a_0$, leaving only finitely many factorizations to check when $a_0 \\neq 0$.',
        isKeyManipulation: true,
        tag: 'b101-vieta',
        chips: [{ text: 'Monic: $\\prod r_i = \\pm a_0$, $\\sum r_i = -a_{n-1}$', tone: 'blue', tag: 'b101-vieta' }],
      },
      {
        label: '2. Evaluating at X = 1 and X = −1 for shifted products',
        math: [
          'P(1) = a_n \\prod_{i=1}^n (1 - r_i), \\qquad P(-1) = a_n (-1)^n \\prod_{i=1}^n (1 + r_i)',
        ],
        note: 'When a problem asks for $\\prod(1 + r_i)$ or $\\sum 1/r_i$ (with $a_0 \\neq 0$ so no root is $0$), avoid solving for individual roots. Evaluate $P(-1)$ or read off $-a_1 / a_0$ directly from the coefficients.',
        isKeyManipulation: true,
        tag: 'b101-eval',
        chips: [{ text: '$\\prod(1 - r_i) = P(1)/a_n$', tone: 'gold', tag: 'b101-eval' }],
      },
      {
        label: '3. Parity test: why P(0) and P(1) both odd rules out integer roots',
        math: [
          'P(0) \\equiv 1 \\pmod{2} \\;\\land\\; P(1) \\equiv 1 \\pmod{2} \\implies \\forall n \\in \\mathbb{Z},\\; P(n) \\equiv P(n \\bmod 2) \\equiv 1 \\not\\equiv 0 \\pmod{2}',
        ],
        note: 'Every integer $n$ is congruent to $0$ or $1 \\pmod{2}$, so $P(n) \\equiv P(0)$ or $P(1) \\pmod{2}$ by Theorem 10.4. If both $P(0)$ and $P(1)$ are odd, then $P(n)$ is odd for every integer $n$ and can never equal $0$.',
        tag: 'b101-par',
        chips: [{ text: '$P(0), P(1)$ odd $\\implies$ no integer roots', tone: 'violet', tag: 'b101-par' }],
      },
      {
        label: '4. Filtering rational root candidates with P(1) and P(−1)',
        math: [
          'P(u/v) = 0 \\; (\\gcd(u, v) = 1) \\implies u \\mid a_0,\\; v \\mid a_n,\\; (v - u) \\mid P(1),\\; (v + u) \\mid P(-1)',
        ],
        note: 'Before substituting a long list of rational root candidates $u/v$ into a higher-degree polynomial, test $(v - u) \\mid P(1)$ and $(v + u) \\mid P(-1)$; those two divisibility checks eliminate most invalid candidates immediately.',
        tag: 'b101-rrt',
        chips: [{ text: 'Filter roots via $(v \\mp u) \\mid P(\\pm 1)$', tone: 'green', tag: 'b101-rrt' }],
      },
    ],
    takeaway:
      'Use both the expanded and factored forms of $P \\in \\mathbb{Z}[X]$: read off root sums and products via Vieta, evaluate at $X = \\pm 1$ for shifted products, and check $P(0), P(1) \\bmod 2$ before searching for integer roots.',
    pitfall:
      'Dropping the alternating sign $(-1)^k$ in Vieta’s formulas: the sum of roots is $-a_{n-1}/a_n$ (negative), the pairwise sum is $+a_{n-2}/a_n$, and the full product is $(-1)^n a_0 / a_n$.',
    relations: [
      { kind: 'motivates', target: '10/thm-10.2' },
      { kind: 'motivates', target: '10/thm-10.3' },
      { kind: 'motivates', target: '10/thm-10.6' },
    ],
  },
];
