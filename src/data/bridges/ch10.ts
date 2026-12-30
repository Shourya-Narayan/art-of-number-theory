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
      'Because $P(X)$ has integer coefficients, $a - b$ factors out of every power difference $a^k - b^k$ ($k \\ge 1$) in $P(a) - P(b)$. Consequently, inputs congruent modulo any positive integer must yield outputs congruent modulo that same integer.',
    steps: [
      {
        label: '1. Ruling out values via (a − b) | (P(a) − P(b))',
        whyMove: 'Subtract the two given evaluations before assuming anything about the degree or coefficients of $P$, because integer coefficients force the input gap $a - b$ to divide the output gap $P(a) - P(b)$.',
        lines: [
          {
            math: '\\forall\\, k \\ge 1:\\; 4^k - 1^k = (4 - 1)(4^{k-1} + \\dots + 4 + 1) \\implies (4 - 1) \\mid \\bigl(P(4) - P(1)\\bigr)',
            reason: 'Every power difference $4^k - 1^k$ carries an explicit factor of $4 - 1 = 3$ with an integer cofactor, regardless of $\\deg P$.',
          },
          {
            math: 'P(1) = 5,\\; P(4) = 9 \\implies (4 - 1) \\mid (9 - 5) \\implies 3 \\mid 4 \\quad (\\bot \\text{ : no such } P \\in \\mathbb{Z}[X])',
            reason: 'Since $3$ does not divide $4$, no integer polynomial of any degree can pass through both $(1, 5)$ and $(4, 9)$.',
            highlight: true,
          },
        ],
        math: [
          'P(1) = 5,\\; P(4) = 9 \\implies (4 - 1) \\mid (9 - 5) \\implies 3 \\mid 4 \\; (\\text{contradiction: no such } P \\in \\mathbb{Z}[X])',
        ],
        note: 'Regardless of the degree of $P$, no integer polynomial can take $P(1) = 5$ and $P(4) = 9$, because $4 - 1 = 3$ does not divide $9 - 5 = 4$.',
        isKeyManipulation: true,
        tag: 'b100-imp',
        chips: [{ text: '$3 \\nmid 4$ rules out every degree', tone: 'blue', tag: 'b100-imp' }],
      },
      {
        label: '2. Factoring off repeated values: P(X) = (X − a₁)⋯(X − aₖ)Q(X) + y₀',
        whyMove: 'Subtract the shared output $y_0$ from $P(X)$ to turn repeated values into roots of $P(X) - y_0$, letting the Factor Theorem in $\\mathbb{Z}[X]$ peel off all $k$ monic linear factors.',
        lines: [
          {
            math: 'P(a_1) = P(a_2) = \\dots = P(a_k) = y_0 \\implies (X - a_i) \\mid \\bigl(P(X) - y_0\\bigr) \\quad (1 \\le i \\le k)',
            reason: 'Each distinct integer $a_i$ becomes a root of $P(X) - y_0 \\in \\mathbb{Z}[X]$, and monic division keeps every quotient inside $\\mathbb{Z}[X]$.',
          },
          {
            math: 'P(X) - y_0 = (X - a_1)(X - a_2)\\cdots(X - a_k)Q(X) \\quad \\bigl(Q \\in \\mathbb{Z}[X]\\bigr)',
            reason: 'Peeling off all $k$ distinct roots inductively via Theorem 10.3(c) factors $P(X) - y_0$ over $\\mathbb{Z}[X]$ with an integer cofactor polynomial $Q$.',
            highlight: true,
          },
          {
            math: 'b \\in \\mathbb{Z} \\setminus \\{a_1, \\dots, a_k\\} \\implies P(b) - y_0 = (b - a_1)(b - a_2)\\cdots(b - a_k)Q(b)',
            reason: 'Evaluating at any other integer $b$ expresses $P(b) - y_0$ as a multiple of $k$ pairwise distinct nonzero integers $b - a_i$.',
          },
        ],
        math: [
          'P(a_1) = P(a_2) = \\dots = P(a_k) = y_0 \\implies P(X) - y_0 = (X - a_1)(X - a_2)\\cdots(X - a_k)Q(X) \\quad \\bigl(Q \\in \\mathbb{Z}[X]\\bigr)',
        ],
        note: 'When $P$ takes the same value $y_0$ at $k$ distinct integers $a_1, \\dots, a_k$, subtracting $y_0$ makes each $a_i$ a root of $P(X) - y_0$ in $\\mathbb{Z}[X]$. Evaluating at another integer $b \\notin \\{a_1, \\dots, a_k\\}$ then expresses $P(b) - y_0$ as a multiple of $k$ distinct nonzero integers $(b - a_i)$.',
        isKeyManipulation: true,
        tag: 'b100-fac',
        chips: [{ text: 'Subtract $y_0$ to factor out $\\prod(X - a_i)$', tone: 'gold', tag: 'b100-fac' }],
      },
      {
        label: '3. Integer-valued polynomials need not lie in ℤ[X]',
        whyMove: 'Test the converse assumption on the simplest counterexample $\\frac{X(X - 1)}{2}$, where fractional coefficients still output integers on every $a \\in \\mathbb{Z}$ because consecutive integers include an even factor.',
        lines: [
          {
            math: 'P(X) = \\binom{X}{2} = \\frac{1}{2}X^2 - \\frac{1}{2}X \\notin \\mathbb{Z}[X], \\qquad 2 \\mid a(a - 1) \\implies P(a) \\in \\mathbb{Z} \\; (\\forall\\, a \\in \\mathbb{Z})',
            reason: 'Of any two consecutive integers $a$ and $a - 1$, one is even, so $\\binom{a}{2}$ is integer-valued despite having denominator $2$.',
          },
          {
            math: 'P(2) - P(0) = 1,\\; 2 \\nmid 1; \\qquad \\text{Pólya (Thm 10.11): } P(X) \\in \\mathbb{Z}\\text{-span of } \\binom{X}{k} \\implies (\\deg P)!\\, P(X) \\in \\mathbb{Z}[X]',
            reason: 'Integer-valued polynomials can break $(a - b) \\mid (P(a) - P(b))$, yet multiplying by $(\\deg P)!$ restores $\\mathbb{Z}[X]$ via the binomial basis.',
            highlight: true,
          },
        ],
        math: [
          'P(X) = \\frac{X(X - 1)}{2} = \\binom{X}{2} \\notin \\mathbb{Z}[X], \\quad \\text{yet } P(a) \\in \\mathbb{Z} \\; (\\forall a \\in \\mathbb{Z})',
        ],
        note: 'The polynomial $\\frac{1}{2}X^2 - \\frac{1}{2}X$ has non-integer coefficients yet maps every integer to an integer. Pólya’s Theorem (Thm 10.11) shows that integer-valued polynomials are precisely the $\\mathbb{Z}$-linear combinations of $\\binom{X}{k}$.',
        tag: 'b100-polya',
        chips: [{ text: '$\\binom{X}{k}$ forms the integer-valued basis', tone: 'violet', tag: 'b100-polya' }],
      },
      {
        label: '4. Shifting P(X + a) to apply Eisenstein’s Criterion',
        whyMove: 'When no prime divides all non-leading coefficients of $P(X)$, translate $X \\mapsto X + a$ (starting with $a = \\pm 1$) to preserve irreducibility over $\\mathbb{Q}$ while exposing binomial prime divisibility.',
        lines: [
          {
            math: 'P(X) = P_1(X)P_2(X) \\text{ in } \\mathbb{Q}[X] \\iff P(X + a) = P_1(X + a)P_2(X + a) \\text{ in } \\mathbb{Q}[X] \\quad (\\forall\\, a \\in \\mathbb{Z})',
            reason: 'Translation $X \\mapsto X + a$ is a degree-preserving ring automorphism of $\\mathbb{Q}[X]$, so it never creates or destroys factorizations.',
          },
          {
            math: 'P(X) = X^4 + X^3 + X^2 + X + 1 \\implies P(X + 1) = \\frac{(X + 1)^5 - 1}{X} = X^4 + 5X^3 + 10X^2 + 10X + 5',
            reason: 'Shifting by $+1$ makes the prime $5$ divide every non-leading coefficient while $5^2 \\nmid 5$, satisfying Eisenstein (Thm 10.15).',
            highlight: true,
          },
        ],
        math: [
          'P(X) \\text{ irreducible over } \\mathbb{Q} \\iff P(X + a) \\text{ irreducible over } \\mathbb{Q} \\quad (\\forall a \\in \\mathbb{Z})',
        ],
        note: 'When Eisenstein’s Criterion (Thm 10.15) does not apply directly to $P(X)$, as with $X^4 + X^3 + X^2 + X + 1$, try shifting $X \\mapsto X + a$, most often $a = \\pm 1$.\n\nTranslation preserves irreducibility over $\\mathbb{Q}$ and often brings out a prime dividing every non-leading coefficient.',
        tag: 'b100-eis',
        chips: [{ text: 'Test $P(X \\pm 1)$ for shifted Eisenstein', tone: 'green', tag: 'b100-eis' }],
      },
    ],
    takeaway:
      'Start integer-polynomial problems with $(a - b) \\mid (P(a) - P(b))$, subtract repeated values $P(X) - y_0 = \\prod(X - a_i)Q(X)$, and remember that $\\binom{X}{k}$ spans all integer-valued polynomials.',
    pitfall:
      'Assuming $P(a) \\in \\mathbb{Z}$ for all $a \\in \\mathbb{Z}$ forces $P(X) \\in \\mathbb{Z}[X]$ or preserves $(a - b) \\mid (P(a) - P(b))$ fails already at $P(X) = \\binom{X}{2}$, where $P(2) - P(0) = 1$ is not divisible by $2$.\n\nTaking integer values on $\\mathbb{Z}$ guarantees only $(\\deg P)!\\, P(X) \\in \\mathbb{Z}[X]$ via the Newton binomial expansion.',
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
      'Comparing coefficients of $a_n(X - r_1)\\cdots(X - r_n)$ expresses elementary symmetric sums of the roots in terms of $a_i/a_n$, while substituting $X = 1$ and $X = -1$ directly produces $\\prod(1 - r_i) = P(1)/a_n$ and $\\prod(1 + r_i) = (-1)^n P(-1)/a_n$ without computing individual roots.',
    steps: [
      {
        label: '1. Vieta’s formulas for sum and product of roots',
        whyMove: 'Match coefficients between the expanded polynomial and the factored product $a_n \\prod (X - r_i)$ so symmetric root expressions turn into divisibility constraints on $a_0$ and $a_n$.',
        lines: [
          {
            math: 'a_n X^n + a_{n-1} X^{n-1} + \\dots + a_0 = a_n \\prod_{i=1}^n (X - r_i)',
            reason: 'Expanding the product expresses each elementary symmetric sum of the roots in terms of the ratios $a_i / a_n$ with alternating signs.',
          },
          {
            math: '\\sum_{i=1}^n r_i = -\\frac{a_{n-1}}{a_n}, \\qquad \\prod_{i=1}^n r_i = (-1)^n \\frac{a_0}{a_n} \\qquad \\bigl(a_n = 1,\\; r_i \\in \\mathbb{Z} \\implies r_i \\mid a_0\\bigr)',
            reason: 'When $P$ is monic with integer roots and $a_0 \\neq 0$, every root divides $a_0$ and their product equals $(-1)^n a_0$, leaving finitely many cases.',
            highlight: true,
          },
        ],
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
        whyMove: 'Evaluate the factored form $a_n \\prod (X - r_i)$ directly at $X = 1$ and $X = -1$, or divide the $(n - 1)$-st symmetric sum by the full root product, whenever a target asks for shifted products $\\prod(1 \\pm r_i)$ or reciprocal sums $\\sum 1/r_i$.',
        lines: [
          {
            math: 'P(1) = a_n \\prod_{i=1}^n (1 - r_i), \\qquad P(-1) = a_n \\prod_{i=1}^n (-1 - r_i) = (-1)^n a_n \\prod_{i=1}^n (1 + r_i)',
            reason: 'Substituting $X = \\pm 1$ evaluates shifted root products from the coefficients alone, without finding individual roots.',
            highlight: true,
          },
          {
            math: 'a_0 \\neq 0 \\implies \\sum_{i=1}^n \\frac{1}{r_i} = \\frac{(-1)^{n-1} a_1 / a_n}{(-1)^n a_0 / a_n} = -\\frac{a_1}{a_0}',
            reason: 'Dividing the $(n - 1)$-st symmetric sum by the full root product reads the sum of reciprocal roots off directly as $-a_1 / a_0$.',
          },
        ],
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
        whyMove: 'Reduce the root equation $P(r) = 0$ modulo $2$ first: because every integer shares parity with either $0$ or $1$, checking only $P(0)$ and $P(1)$ can eliminate all integer roots at once.',
        lines: [
          {
            math: 'r \\in \\mathbb{Z} \\implies r \\equiv 0 \\text{ or } 1 \\pmod{2} \\xRightarrow{\\text{Thm 10.4}} P(r) \\equiv P(0) \\text{ or } P(1) \\pmod{2}',
            reason: 'By Theorem 10.4 for $P \\in \\mathbb{Z}[X]$, congruence of inputs modulo $2$ forces congruence of outputs modulo $2$.',
          },
          {
            math: 'P(0) \\equiv P(1) \\equiv 1 \\pmod{2} \\implies \\forall\\, r \\in \\mathbb{Z},\\; P(r) \\equiv 1 \\not\\equiv 0 \\pmod{2} \\implies P(r) \\neq 0',
            reason: 'An odd integer can never equal $0$, so checking two small values rules out integer roots across all of $\\mathbb{Z}$.',
            highlight: true,
          },
        ],
        math: [
          'P(0) \\equiv 1 \\pmod{2} \\;\\land\\; P(1) \\equiv 1 \\pmod{2} \\implies \\forall r \\in \\mathbb{Z},\\; P(r) \\equiv P(r \\bmod 2) \\equiv 1 \\not\\equiv 0 \\pmod{2}',
        ],
        note: 'Every integer $r$ is congruent to $0$ or $1 \\pmod{2}$, so $P(r) \\equiv P(0)$ or $P(1) \\pmod{2}$ by Theorem 10.4. If both $P(0)$ and $P(1)$ are odd, then $P(r)$ is odd for every integer $r$ and can never equal $0$.',
        tag: 'b101-par',
        chips: [{ text: '$P(0), P(1)$ odd $\\implies$ no integer roots', tone: 'violet', tag: 'b101-par' }],
      },
      {
        label: '4. Filtering rational root candidates with P(1) and P(−1)',
        whyMove: 'Pairing $u \\mid a_0$ and $v \\mid a_n$ with the integer-step divisibility conditions $(v - u) \\mid P(1)$ and $(v + u) \\mid P(-1)$ from Theorem 10.6(b) prunes false rational root candidates rapidly.',
        lines: [
          {
            math: 'P(u/v) = 0 \\; \\bigl(\\gcd(u, v) = 1,\\; v \\ge 1\\bigr) \\xRightarrow{\\text{Thm 10.6(a)}} u \\mid a_0 \\quad\\text{and}\\quad v \\mid a_n',
            reason: 'The standard Rational Root Theorem narrows the search to finite divisor pairs $(u, v)$ of the constant and leading terms.',
          },
          {
            math: 'v^n P(\\pm 1) = v^n\\bigl(P(\\pm 1) - P(u/v)\\bigr) \\xRightarrow{\\text{Thm 10.6(b)}} (v - u) \\mid P(1) \\quad\\text{and}\\quad (v + u) \\mid P(-1)',
            reason: 'Since $\\gcd(v \\mp u, v) = 1$, Theorem 10.6(b) drops $v^n$ and filters candidates with two quick divisibility checks at $X = \\pm 1$.',
            highlight: true,
          },
        ],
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
