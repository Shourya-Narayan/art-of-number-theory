import type { ProofItemData } from '../types';

export const CH10_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-10.0',
    chapter: 10,
    badge: 'Bridge 10.0',
    title: 'Integer Polynomials vs. Real Polynomials: The Rigid Divisibility Law',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 10.1 & Thm 10.4',
    statement:
      'Over the real numbers $\\mathbb{R}$, you can draw a polynomial through ANY finite set of points $(a_i, y_i)$. Over the integers $\\mathbb{Z}[X]$, outputs are locked by one extraordinarily rigid law: **$(a - b) \\mid (P(a) - P(b))$** for every pair of integers $a, b$. This bridge shows how that single rule unlocks almost every Olympiad polynomial problem.',
    keyIdea:
      'Whenever an Olympiad problem hands you an integer polynomial $P \\in \\mathbb{Z}[X]$ with values like $P(1) = 5, P(4) = 9$, IMMEDIATELY test $(a - b) \\mid (P(a) - P(b))$! Half the time, two values immediately contradict each other or trap $P(x)$ into a tiny set!',
    whyItWorks:
      'Because $P(X)$ has integer coefficients, $P(a) - P(b) = \\sum a_k(a^k - b^k)$ pulls $(a - b)$ cleanly out of EVERY term. That means $P$ can never “jump” arbitrarily between integer inputs; two inputs $d$ units apart MUST produce outputs congruent modulo $d$!',
    steps: [
      {
        label: '1. Instant Impossibility Check via (a − b) | (P(a) − P(b))',
        math: [
          'P(1) = 5,\\; P(4) = 9 \\implies (4 - 1) \\mid (9 - 5) \\implies 3 \\mid 4 \\; (\\bot \\text{: NO such } P \\in \\mathbb{Z}[X]!)',
        ],
        note: 'No matter how high the degree of $P$ is (degree $3$ or degree $1000$!), NO integer polynomial can ever send $1 \\mapsto 5$ and $4 \\mapsto 9$ because $3 \\nmid 4$!',
        isKeyManipulation: true,
        tag: 'b100-imp',
        chips: [{ text: '$3 \\nmid 4 \\implies$ impossible for ANY degree!', tone: 'blue', tag: 'b100-imp' }],
      },
      {
        label: '2. Factoring Off Known Values: P(X) = (X − r₁)⋯(X − rₖ)Q(X) + c',
        math: [
          'P(a_1) = P(a_2) = \\dots = P(a_k) = c \\implies P(X) - c = (X - a_1)(X - a_2)\\cdots(X - a_k)Q(X)',
        ],
        note: 'Whenever $P$ hits the SAME value $c$ at $k$ distinct integers, shift down by $c$! Every $a_i$ becomes a root of $P(X) - c$, pulling out $(X - a_1)\\cdots(X - a_k)$ in $\\mathbb{Z}[X]$, and now plugging any integer $n \\notin \\{a_1, \\dots, a_k\\}$ forces $P(n) - c$ to be divisible by a product of $k$ distinct nonzero integers (times $Q(n)$)!',
        isKeyManipulation: true,
        tag: 'b100-fac',
        chips: [{ text: 'Shift $P(X) - c$ to expose roots!', tone: 'gold', tag: 'b100-fac' }],
      },
      {
        label: '3. Why Integer-Valued ≠ Integer Coefficients!',
        math: [
          'P(X) = \\frac{X(X - 1)}{2} = \\binom{X}{2} \\notin \\mathbb{Z}[X], \\quad \\text{yet } P(n) \\in \\mathbb{Z} \\; (\\forall n \\in \\mathbb{Z})!',
        ],
        note: 'Careful! A polynomial like $\\frac{1}{2}X^2 - \\frac{1}{2}X$ has FRACTIONAL coefficients yet outputs an integer for every integer input! That is why Pólya’s Theorem (Thm 10.11) uses the binomial basis $\\binom{X}{k}$ instead of $X^k$.',
        tag: 'b100-polya',
        chips: [{ text: '$\\binom{X}{k}$ is the true integer-valued basis', tone: 'violet', tag: 'b100-polya' }],
      },
      {
        label: '4. Shifted Eisenstein: How to Prove Irreducibility Fast',
        math: [
          'P(X) \\text{ irreducible over } \\mathbb{Q} \\iff P(X + c) \\text{ irreducible over } \\mathbb{Q} \\quad (\\forall c \\in \\mathbb{Z})',
        ],
        note: 'When Eisenstein’s Criterion (Thm 10.15) doesn’t apply directly to $P(X)$ (like $X^4 + X^3 + X^2 + X + 1$), shift $X \\mapsto Y + 1$ or $Y - 1$! Shifting never changes irreducibility, yet it frequently exposes a prime $p$ dividing every lower coefficient!',
        tag: 'b100-eis',
        chips: [{ text: 'Try $P(X \\pm 1)$ for hidden Eisenstein!', tone: 'green', tag: 'b100-eis' }],
      },
    ],
    takeaway:
      'Start every $\\mathbb{Z}[X]$ problem by firing $(a - b) \\mid (P(a) - P(b))$, shifting repeated values via $P(X) - c = \\prod(X - a_i)Q(X)$, and remembering that $\\binom{X}{k}$ generates all integer-valued polynomials.',
    pitfall:
      'Assuming “$P(n) \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$” implies $P(X) \\in \\mathbb{Z}[X]$; for $d := \\deg P$, it only implies $d!\\, P(X) \\in \\mathbb{Z}[X]$ via Newton’s binomial expansion!',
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
    title: 'Roots, Factors & Vieta’s Formulas Over ℤ (Before Rational Root Theorem)',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 10.3 & Thm 10.6',
    statement:
      'Every polynomial with integer roots $r_1, r_2, \\dots, r_n$ hides a tight web of integer equations connecting its roots to its coefficients via **Vieta’s Formulas** and the **Factor Theorem** ($P(X) = a_n \\prod (X - r_i)$). Mastering Vieta + evaluation at $X = 0, 1, -1$ solves dozens of ISI/CMI polynomial problems without ever expanding a single bracket!',
    keyIdea:
      'Keep TWO lenses active at once: the **coefficient lens** ($a_n X^n + \\dots + a_0$) and the **root lens** ($a_n(X - r_1)\\cdots(X - r_n)$). Equating them at $X = 0, 1, -1$ turns symmetric sums and products of roots into instant divisibility constraints!',
    whyItWorks:
      'Expanding $a_n(X - r_1)\\cdots(X - r_n)$ automatically links the constant term $a_0$ to the product of roots and the second coefficient $a_{n-1}$ to the sum of roots. Even better, plugging $X = 1$ gives $P(1) = a_n \\prod (1 - r_i)$, factoring $P(1)$ directly into the shifted roots!',
    steps: [
      {
        label: '1. Vieta’s Formulas: Sum and Product of Roots in One Glance',
        math: [
          'a_n X^n + a_{n-1} X^{n-1} + \\dots + a_0 = a_n \\prod_{i=1}^n (X - r_i) \\implies \\sum r_i = -\\frac{a_{n-1}}{a_n}, \\qquad \\prod r_i = (-1)^n \\frac{a_0}{a_n}',
        ],
        note: 'For a monic integer polynomial ($a_n = 1$), EVERY integer root must divide the constant term $a_0$, AND if all $n$ roots (counted with multiplicity) are integers, their product equals $(-1)^n a_0$; immediately capping how many ways a nonzero constant like $a_0 = 6$ can split!',
        isKeyManipulation: true,
        tag: 'b101-vieta',
        chips: [{ text: 'Monic: $\\prod r_i = \\pm a_0$, $\\sum r_i = -a_{n-1}$', tone: 'blue', tag: 'b101-vieta' }],
      },
      {
        label: '2. The P(1) and P(−1) Shifted-Product Trick',
        math: [
          'P(1) = a_n \\prod_{i=1}^n (1 - r_i), \\qquad P(-1) = a_n (-1)^n \\prod_{i=1}^n (1 + r_i)',
        ],
        note: 'Whenever a problem asks for $(1 + r_1)(1 + r_2)\\cdots(1 + r_n)$ or $\\sum \\frac{1}{r_i}$ (when $a_0 \\neq 0$, so no root is $0$), NEVER find the individual roots! Just evaluate $P(-1)$ or inspect $-a_1 / a_0$: the entire symmetric expression pops out in two seconds!',
        isKeyManipulation: true,
        tag: 'b101-eval',
        chips: [{ text: '$\\prod(1 - r_i) = P(1)/a_n$', tone: 'gold', tag: 'b101-eval' }],
      },
      {
        label: '3. Parity Filter: Why P(0) and P(1) Both Odd Kills ALL Integer Roots!',
        math: [
          'P(0) \\equiv 1 \\pmod{2} \\;\\land\\; P(1) \\equiv 1 \\pmod{2} \\implies \\forall n \\in \\mathbb{Z},\\; P(n) \\equiv P(n \\bmod 2) \\equiv 1 \\not\\equiv 0 \\pmod{2}',
        ],
        note: 'Every integer $n$ is either even ($n \\equiv 0 \\pmod{2}$) or odd ($n \\equiv 1 \\pmod{2}$). By the Master Law, $P(n)$ matches the parity of $P(0)$ or $P(1)$; if BOTH are odd, $P(n)$ is NEVER even, so it can NEVER equal $0$!',
        tag: 'b101-par',
        chips: [{ text: '$P(0), P(1)$ odd $\\implies$ ZERO integer roots!', tone: 'violet', tag: 'b101-par' }],
      },
      {
        label: '4. Preview of Rational Root Filter: Testing u/v Fast',
        math: [
          'P(u/v) = 0 \\; (\\gcd(u, v) = 1) \\implies u \\mid a_0,\\; v \\mid a_n,\\; (v - u) \\mid P(1),\\; (v + u) \\mid P(-1)',
        ],
        note: 'Do not waste time plugging $20$ candidate fractions $u/v$ into a quartic! Checking $(v - u) \\mid P(1)$ and $(v + u) \\mid P(-1)$ eliminates 80% of false candidates in seconds before you ever evaluate $P(u/v)$.',
        tag: 'b101-rrt',
        chips: [{ text: 'Filter roots with $(v \\mp u) \\mid P(\\pm 1)$', tone: 'green', tag: 'b101-rrt' }],
      },
    ],
    takeaway:
      'Read integer polynomials through both coefficients and roots simultaneously: use Vieta for sums/products, plug $X = \\pm 1$ for shifted products, and check parity of $P(0), P(1)$ before hunting for integer roots.',
    pitfall:
      'Forgetting the alternating sign $(-1)^k$ in Vieta’s formulas: the sum of roots is $-a_{n-1}/a_n$ (MINUS!), pair-products are $+a_{n-2}/a_n$, and the full product is $(-1)^n a_0 / a_n$.',
    relations: [
      { kind: 'motivates', target: '10/thm-10.2' },
      { kind: 'motivates', target: '10/thm-10.3' },
      { kind: 'motivates', target: '10/thm-10.6' },
    ],
  },
];
