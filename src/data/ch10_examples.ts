import type { ProofItemData } from './types';

/**
 * Chapter 10: Part 2: Worked Examples (8 items: we-10.24 through we-10.31)
 * Original PDF pages 374–381.
 */
export const CH10_EXAMPLE_ITEMS: ProofItemData[] = [
  {
    id: 'we-10.24',
    chapter: 10,
    badge: 'WE 10.24',
    title: 'Repeated Values Block Nearby Targets (USAMO 1974)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'USAMO 1974 · Worked Example',
    page: 374,
    statement:
      'Let $P(X) \\in \\mathbb{Z}[X]$ be a polynomial with integer coefficients, and suppose there exist four pairwise distinct integers $a, b, c, d$ such that $P(a) = P(b) = P(c) = P(d) = 5$. Prove that there is no integer $n$ with $P(n) = 8$. More generally, show that $P(n) \\notin \\{2, 3, 4, 6, 7, 8\\}$ for every $n \\in \\mathbb{Z}$.',
    keyIdea:
      'Factor $P(X) - 5 = (X - a)(X - b)(X - c)(X - d)Q(X)$ over $\\mathbb{Z}[X]$: whenever $P(n) \\neq 5$, the four factors $n - a, n - b, n - c, n - d$ are FOUR DISTINCT nonzero integers and $|Q(n)| \\ge 1$, so $|P(n) - 5| \\ge 1 \\cdot 1 \\cdot 2 \\cdot 2 = 4$!',
    steps: [
      {
        label: '1. Factor Out Four Distinct Roots of P(X) − 5',
        math: [
          'P(X) - 5 = (X - a)(X - b)(X - c)(X - d)Q(X), \\qquad Q \\in \\mathbb{Z}[X]',
        ],
        note: 'Since $a, b, c, d$ are four distinct roots of the integer polynomial $P(X) - 5$, Theorem 10.3(c) guarantees that $(X - a)(X - b)(X - c)(X - d)$ divides $P(X) - 5$ in $\\mathbb{Z}[X]$.',
        isKeyManipulation: true,
        tag: 'we-10.24-fac',
        chips: [{ text: 'Q(X) ∈ ℤ[X]', tone: 'blue' }],
      },
      {
        label: '2. Evaluate at Hypothetical Solution P(n) = 8',
        math: [
          '3 = P(n) - 5 = (n - a)(n - b)(n - c)(n - d)Q(n)',
        ],
        note: 'Put $d_1 = n - a, d_2 = n - b, d_3 = n - c, d_4 = n - d$: these are four pairwise distinct integer divisors of $3$.',
        tag: 'we-10.24-eval',
        chips: [{ text: '4 distinct divisors of 3', tone: 'violet' }],
      },
      {
        label: '3. Pigeonhole Product Bound Kills P(n) = 8',
        math: [
          '\\{\\text{divisors of } 3\\} = \\{-3, -1, 1, 3\\} \\implies d_1 d_2 d_3 d_4 = (-3)(-1)(1)(3) = 9 \\nmid 3 \\quad (\\bot)',
        ],
        note: 'Even using ALL four divisors of $3$, their product is $9$, which cannot divide $3$! Hence $P(n) = 8$ is impossible.',
        isKeyManipulation: true,
        tag: 'we-10.24-kill',
        chips: [{ text: 'Product = 9 ∤ 3 (⊥)', tone: 'red' }],
      },
      {
        label: '4. General Forbidden Band 2, 3, 4, 6, 7, 8',
        math: [
          'P(n) \\neq 5 \\implies |d_1 d_2 d_3 d_4| \\ge |(-2)(-1)(1)(2)| = 4, \\quad |Q(n)| \\ge 1 \\implies |P(n) - 5| \\ge 4',
        ],
        note: 'When $P(n) \\neq 5$, we have $n \\notin \\{a, b, c, d\\}$ (so all four $d_i$ are distinct nonzero integers) and $Q(n) \\neq 0$ (so $|Q(n)| \\ge 1$). Any four distinct nonzero integers have product magnitude $\\ge 1 \\cdot 1 \\cdot 2 \\cdot 2 = 4$, giving $|P(n) - 5| = |d_1 d_2 d_3 d_4|\\,|Q(n)| \\ge 4$. This forbids $P(n) - 5 \\in \\{-3, -2, -1, 1, 2, 3\\}$, i.e., $P(n) \\in \\{2, 3, 4, 6, 7, 8\\}$. Meanwhile BOTH $P(n) = 9$ (with $Q(n) = +1$) and $P(n) = 1$ (with $Q(n) = -1$, e.g. $5 - (X^2 - 1)(X^2 - 4)$ at $n = 0$) are achievable; $P(n) = 1$ is only additionally forbidden if $P$ is monic of degree $4$.',
        isKeyManipulation: true,
        tag: 'we-10.24-band',
        chips: [
          { text: '|∏ dᵢ| ≥ 4, |Q(n)| ≥ 1', tone: 'green' },
          { text: 'Both 1 and 9 achievable', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'Whenever an integer polynomial hits the SAME value $k$ times, shift by that value and factor out $k$ distinct linear factors; the minimum product of $k$ distinct nonzero integers creates a forbidden window around the repeated value!',
    relations: [
      { kind: 'requires', target: '10/thm-10.3' },
      { kind: 'requires', target: '10/thm-10.4' },
    ],
  },
  {
    id: 'we-10.25',
    chapter: 10,
    badge: 'WE 10.25',
    title: 'Exact Root Count of Xᵈ ≡ 1 (mod p) in 𝔽ₚ[X]',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Worked Example',
    priority: 'essential',
    page: 375,
    statement:
      'Let $p$ be a prime and $d \\ge 1$ be any positive integer. Prove that the congruence $x^d \\equiv 1 \\pmod{p}$ has **exactly** $g = \\gcd(d, p - 1)$ incongruent solutions modulo $p$.',
    keyIdea:
      'First use Bézout’s identity with Fermat’s Little Theorem to replace $x^d \\equiv 1$ by $x^g \\equiv 1$; then factor $X^{p-1} - 1 = (X^g - 1)H(X)$ in $\\mathbb{F}_p[X]$ and squeeze the root counts from both sides using Lagrange’s Theorem!',
    steps: [
      {
        label: '1. Reduce Exponent d to g = gcd(d, p − 1) via Bézout',
        math: [
          'x^d \\equiv 1 \\pmod{p} \\; (d \\ge 1) \\implies p \\nmid x \\implies x \\in \\mathbb{F}_p^\\times,\\; x^{p-1} \\equiv 1 \\pmod{p}',
          'g = ud + v(p - 1) \\; (u, v \\in \\mathbb{Z}) \\implies x^g \\equiv (x^d)^u (x^{p-1})^v \\equiv 1^u \\cdot 1^v = 1 \\pmod{p}',
        ],
        note: 'First, $x^d \\equiv 1 \\pmod{p}$ ($d \\ge 1$) forces $p \\nmid x$, so $x \\in \\mathbb{F}_p^\\times$ is invertible (making negative exponents in $u, v$ well-defined) and $x^{p-1} \\equiv 1 \\pmod{p}$ by FLT. Conversely, since $g \\mid d$, $x^g \\equiv 1 \\implies x^d = (x^g)^{d/g} \\equiv 1 \\pmod{p}$. Thus $x^d \\equiv 1$ and $x^g \\equiv 1$ have the EXACT same solution set in $\\mathbb{F}_p^\\times$.',
        isKeyManipulation: true,
        tag: 'we-10.25-bez',
        chips: [{ text: 'xᵈ ≡ 1 ⇔ xᵍ ≡ 1 (mod p)', tone: 'blue' }],
      },
      {
        label: '2. Factor Xᵖ⁻¹ − 1 in 𝔽ₚ[X]',
        math: [
          'p - 1 = g m \\implies X^{p-1} - 1 = (X^g - 1)H(X), \\qquad H(X) := \\sum_{j=0}^{m-1} X^{jg}',
        ],
        note: 'Factoring $X^{p-1} - 1 = (X^g - 1)H(X)$ splits its $p - 1$ distinct roots across two monic factors of degrees $g$ and $p - 1 - g$; by Lagrange’s bound, neither factor can hold more roots than its degree, forcing $X^g - 1$ to hold all $g$!',
        tag: 'we-10.25-fac',
        chips: [{ text: 'deg H = p − 1 − g', tone: 'ink' }],
      },
      {
        label: '3. Two-Sided Root Count Squeeze via Lagrange’s Theorem',
        math: [
          'r := \\#\\{x \\in \\mathbb{F}_p : x^g = 1\\} \\le g, \\qquad s := \\#\\{x \\in \\mathbb{F}_p : H(x) = 0\\} \\le p - 1 - g',
          'p - 1 = \\#\\{x \\in \\mathbb{F}_p : x^{p-1} = 1\\} \\le r + s \\le g + (p - 1 - g) = p - 1',
        ],
        note: 'By Fermat’s Little Theorem every $x \\in \\mathbb{F}_p^\\times$ is a root of $X^{p-1} - 1 = (X^g - 1)H(X)$, hence a root of either $X^g - 1$ or $H(X)$ (since $\\mathbb{F}_p$ is a field). Equality is forced throughout: $r = g$ and $s = p - 1 - g$!',
        isKeyManipulation: true,
        tag: 'we-10.25-sqz',
        chips: [
          { text: 'p − 1 ≤ r + s ≤ p − 1', tone: 'green' },
          { text: 'Exact root count = g', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'Whenever $F(X) = A(X)B(X)$ splits completely in $\\mathbb{F}_p[X]$ (every root accounted for), Lagrange’s upper bounds $\\#\\text{roots}(A) \\le \\deg A$ and $\\#\\text{roots}(B) \\le \\deg B$ MUST both hold with equality!',
    relations: [
      { kind: 'requires', target: '10/thm-10.7' },
      { kind: 'requires', target: '10/thm-10.8' },
    ],
  },
  {
    id: 'we-10.26',
    chapter: 10,
    badge: 'WE 10.26',
    title: 'Iteration Rigidness: P(P(P(x))) = x and Odd Iterates',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Worked Example',
    priority: 'essential',
    page: 376,
    statement:
      'Let $P \\in \\mathbb{Z}[X]$ and $x \\in \\mathbb{Z}$.\n(a) Prove that if $P(P(P(x))) = x$, then $P(x) = x$.\n(b) More generally, if $P^{(k)}(x) = x$ for some $k \\ge 1$, prove that $P(x) = x$ whenever $k$ is odd, and $P(P(x)) = x$ whenever $k$ is even.',
    keyIdea:
      'Shrink the return time $k$ to the MINIMAL positive return time $m \\ge 1$: then $m \\mid k$ and the orbit $x_0, x_1, \\dots, x_{m-1}$ consists of $m$ pairwise distinct integers forming a pure cycle, so Theorem 10.5 forces $m \\in \\{1, 2\\}$!',
    steps: [
      {
        label: '1. Define the Orbit and Minimal Return Time m',
        math: [
          'x_0 := x, \\quad x_{j+1} := P(x_j), \\qquad m := \\min\\{t \\ge 1 : x_t = x_0\\}',
        ],
        note: 'Since $x_k = x_0$, the set of return times is nonempty, so by Well-Ordering a minimal return time $m$ with $1 \\le m \\le k$ exists.',
        tag: 'we-10.26-min',
        chips: [{ text: 'Well-Ordering on return time', tone: 'blue' }],
      },
      {
        label: '2. Prove Orbit Vertices Are Pairwise Distinct and m | k',
        math: [
          '0 \\le i < j < m,\\; x_i = x_j \\implies x_{m - (j - i)} = P^{(m - j)}(x_i) = P^{(m - j)}(x_j) = x_m = x_0 \\quad (\\bot)',
          'k = qm + r \\; (0 \\le r < m) \\implies x_r = x_{qm + r} = x_k = x_0 \\implies r = 0 \\implies m \\mid k',
        ],
        note: 'First, because $x_j$ is strictly periodic with period $m$ once $x_m = x_0$, writing $k = qm + r$ ($0 \\le r < m$) gives $x_r = x_k = x_0$, forcing $r = 0$, so $m \\mid k$. Second, if $x_i = x_j$ with $0 \\le i < j < m$, then $x_{m - (j - i)} = x_m = x_0$, contradicting minimality of $m$!',
        isKeyManipulation: true,
        tag: 'we-10.26-dist',
        chips: [
          { text: 'x₀,…,xₘ₋₁ pairwise distinct', tone: 'violet' },
          { text: 'm | k', tone: 'green' },
        ],
      },
      {
        label: '3. Apply Cycle-Length Theorem (Thm 10.5)',
        math: [
          'm \\le 2 \\implies \\begin{cases} k \\text{ odd} \\implies m = 1 \\implies P(x) = x, \\\\ k \\text{ even} \\implies m \\in \\{1, 2\\} \\implies P(P(x)) = x. \\end{cases}',
        ],
        note: 'Because integer polynomials can only have cycles of length $m \\in \\{1, 2\\}$, any odd iterate $k$ (like $k = 3$) forces $m \\mid k$ and $m \\le 2 \\implies m = 1$, locking $P(x) = x$ immediately!',
        isKeyManipulation: true,
        tag: 'we-10.26-done',
        chips: [{ text: 'Odd k ⇒ P(x) = x', tone: 'gold' }],
      },
    ],
    takeaway:
      'To apply Theorem 10.5 to an arbitrary periodic relation $P^{(k)}(x) = x$, ALWAYS pass to the minimal period $m$ first so pairwise distinctness of vertices is guaranteed!',
    relations: [
      { kind: 'requires', target: '10/thm-10.5' },
      { kind: 'appliesTo', target: '10/l2.1' },
    ],
  },
  {
    id: 'we-10.27',
    chapter: 10,
    badge: 'WE 10.27',
    title: 'GCD of Values of a Monic Integer-Valued Polynomial',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Chapter 10 · Finite Differences',
    page: 376,
    statement:
      'Let $P(X) \\in \\mathbb{Q}[X]$ be a **monic** polynomial of degree $d \\ge 1$ such that $P(n) \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$. Prove that\n$$g := \\gcd\\{P(n) : n \\in \\mathbb{Z}\\} \\mid d!,$$\nand show that the bound $g = d!$ is sharp.',
    keyIdea:
      'The $d$-th forward difference $\\Delta^d P(0)$ equals $d! \\cdot 1 = d!$ on one hand, and an integer linear combination of $P(0), P(1), \\dots, P(d)$ on the other; so any common divisor of all values MUST divide $d!$!',
    steps: [
      {
        label: '1. Evaluate ΔᵈP(0) Directly from Leading Term',
        math: [
          'P(X) = X^d + a_{d-1}X^{d-1} + \\dots + a_0 \\implies (\\Delta^d P)(0) = d! \\cdot 1 = d!',
        ],
        note: 'Just as the $d$-th derivative of $X^d + \\dots$ is $d!$, taking $d$ forward differences wipes out every lower-degree term and leaves the constant $d!$ times the leading coefficient $a_d = 1$.',
        tag: 'we-10.27-lead',
        chips: [{ text: 'ΔᵈP(0) = d!', tone: 'blue' }],
      },
      {
        label: '2. Express ΔᵈP(0) as an Integer Combination of Values',
        math: [
          'd! = (\\Delta^d P)(0) = \\sum_{j=0}^{d} (-1)^{d-j}\\binom{d}{j} P(j)',
        ],
        note: 'Since every coefficient $(-1)^{d-j}\\binom{d}{j}$ is an integer and $g \\mid P(j)$ for each $0 \\le j \\le d$, $g$ divides the entire right-hand side, hence $g \\mid d!$.',
        isKeyManipulation: true,
        tag: 'we-10.27-comb',
        chips: [{ text: 'g | P(0),…,P(d) ⇒ g | d!', tone: 'green' }],
      },
      {
        label: '3. Sharpness via Falling Factorial Polynomial',
        math: [
          'P(X) = d!\\binom{X}{d} = X(X - 1)(X - 2)\\cdots(X - d + 1)',
        ],
        note: 'This polynomial is monic of degree $d$ in $\\mathbb{Z}[X]$; for every $n \\in \\mathbb{Z}$, $P(n) = d!\\binom{n}{d}$ is a multiple of $d!$, while $P(d) = d!$, so $g = d!$ is achieved exactly!',
        tag: 'we-10.27-sharp',
        chips: [{ text: 'Sharp at X(X−1)⋯(X−d+1)', tone: 'gold' }],
      },
    ],
    takeaway:
      'Whenever you need to bound the GCD of values of a degree-$d$ polynomial, hit it with $\\Delta^d$: the alternating sum $\\sum (-1)^{d-j}\\binom{d}{j}P(j) = d!\\,a_d$ kills all unknown lower coefficients in one line!',
    relations: [
      { kind: 'requires', target: '10/def-10.9' },
      { kind: 'requires', target: '10/thm-10.11' },
    ],
  },
  {
    id: 'we-10.28',
    chapter: 10,
    badge: 'WE 10.28',
    title: 'Shifted Eisenstein vs. Local Reducibility of X⁴ + 1',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Chapter 10 · Classic Counterexample',
    priority: 'essential',
    page: 377,
    statement:
      'Consider $P(X) = X^4 + 1 \\in \\mathbb{Z}[X]$.\n(a) Prove that $P(X)$ is **irreducible in $\\mathbb{Q}[X]$**.\n(b) Prove that for **every** prime $p$, $P(X)$ is **reducible in $\\mathbb{F}_p[X]$** (showing that the mod-$p$ irreducibility test is sufficient, NOT necessary!).',
    keyIdea:
      'Shift $X = Y + 1$ to trigger Eisenstein at $p = 2$ for global irreducibility; locally mod any odd prime $p$, at least one of $-1, 2, -2$ MUST be a quadratic residue by multiplicativity of the Legendre symbol, unlocking one of three quadratic factorizations!',
    steps: [
      {
        label: '1. Global Irreducibility via Shifted Eisenstein (p = 2)',
        math: [
          'P(Y + 1) = (Y + 1)^4 + 1 = Y^4 + 4Y^3 + 6Y^2 + 4Y + 2',
        ],
        note: 'For $p = 2$: $2 \\nmid 1$, $2 \\mid 4, 6, 4, 2$, and $4 \\nmid 2$. By Theorem 10.15, $P(Y + 1)$ is irreducible in $\\mathbb{Q}[Y]$, hence $X^4 + 1$ is irreducible in $\\mathbb{Q}[X]$!',
        isKeyManipulation: true,
        tag: 'we-10.28-eis',
        chips: [{ text: 'Eisenstein at p = 2 after +1 shift', tone: 'green' }],
      },
      {
        label: '2. Mod 2 Factorization',
        math: [
          'X^4 + 1 \\equiv (X + 1)^4 \\pmod{2}',
        ],
        note: 'In characteristic $2$, Freshman’s Dream immediately splits $X^4 + 1$ completely into linear factors.',
        tag: 'we-10.28-mod2',
        chips: [{ text: 'p = 2: (X + 1)⁴', tone: 'ink' }],
      },
      {
        label: '3. Three Quadratic Identities for Odd Primes p',
        math: [
          'X^4 + 1 = (X^2)^2 - (-1) = (X^2 + 1)^2 - 2X^2 = (X^2 - 1)^2 - (-2)X^2',
        ],
        note: 'If $-1 \\equiv a^2 \\pmod{p}$, then $X^4 + 1 \\equiv (X^2 - a)(X^2 + a)$. If $2 \\equiv b^2$, then $(X^2 + bX + 1)(X^2 - bX + 1)$. If $-2 \\equiv c^2$, then $(X^2 + cX - 1)(X^2 - cX - 1)$!',
        isKeyManipulation: true,
        tag: 'we-10.28-ids',
        chips: [{ text: 'Governed by −1, 2, −2 mod p', tone: 'blue' }],
      },
      {
        label: '4. Legendre Symbol Product Guarantees a Split Mod Every Odd p',
        math: [
          '\\left(\\frac{-1}{p}\\right)\\left(\\frac{2}{p}\\right) = \\left(\\frac{-2}{p}\\right) \\implies \\text{at least one of } -1, 2, -2 \\text{ is a QR mod } p',
        ],
        note: 'They cannot all three be non-residues (since $(-1)(-1) = +1$). Hence $X^4 + 1$ splits into two quadratics in $\\mathbb{F}_p[X]$ for EVERY odd prime $p$!',
        isKeyManipulation: true,
        tag: 'we-10.28-qr',
        chips: [{ text: 'Reducible mod EVERY prime p!', tone: 'gold' }],
      },
    ],
    takeaway:
      'Irreducibility mod SOME prime $p$ implies irreducibility over $\\mathbb{Q}$, but the converse FAILS dramatically: $X^4 + 1$ (and $X^4 - 10X^2 + 1$) are irreducible over $\\mathbb{Q}$ yet reducible mod EVERY prime $p$!',
    relations: [
      { kind: 'requires', target: '10/thm-10.15' },
      { kind: 'motivates', target: '10/we-10.29' },
    ],
  },
  {
    id: 'we-10.29',
    chapter: 10,
    badge: 'WE 10.29',
    title: 'Minimal Polynomial of √2 + √3',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Worked Example',
    priority: 'essential',
    page: 378,
    bookFigure: 'Fig 10.6 · Four Conjugates of X⁴ − 10X² + 1 & Failure of Quadratic Factors',
    statement:
      'Find the minimal polynomial $m_\\alpha(X) \\in \\mathbb{Q}[X]$ of $\\alpha = \\sqrt{2} + \\sqrt{3}$ and prove rigorously that it is irreducible over $\\mathbb{Q}$. (Bonus: verify that $m_\\alpha(X)$ is also reducible modulo every prime $p$.)',
    keyIdea:
      'Square twice to get the monic integer polynomial $P(X) = X^4 - 10X^2 + 1$; rule out linear factors by RRT, and rule out quadratic factors in $\\mathbb{Z}[X]$ by checking all three ways to pair the root $r_1 = \\sqrt{2} + \\sqrt{3}$ with its conjugates $r_2, r_3, r_4$!',
    steps: [
      {
        label: '1. Construct Monic Annihilator by Double Squaring',
        math: [
          '\\alpha^2 = 5 + 2\\sqrt{6} \\implies (\\alpha^2 - 5)^2 = 24 \\implies \\alpha^4 - 10\\alpha^2 + 1 = 0',
        ],
        note: 'Set $P(X) := X^4 - 10X^2 + 1 \\in \\mathbb{Z}[X]$, which is monic with $P(\\alpha) = 0$. Its four complex roots are $r_1 = \\sqrt{2}+\\sqrt{3},\\; r_2 = \\sqrt{2}-\\sqrt{3},\\; r_3 = -\\sqrt{2}+\\sqrt{3},\\; r_4 = -\\sqrt{2}-\\sqrt{3}$.',
        isKeyManipulation: true,
        tag: 'we-10.29-poly',
        chips: [{ text: 'P(X) = X⁴ − 10X² + 1', tone: 'blue' }],
      },
      {
        label: '2. Rule Out Rational (Linear) Factors via RRT',
        math: [
          '\\text{Candidates: } \\pm 1 \\implies P(1) = P(-1) = 1 - 10 + 1 = -8 \\neq 0',
        ],
        note: 'Since $P$ is monic with constant term $1$, the only possible rational roots are $\\pm 1$, neither of which works. Thus $P$ has no degree-$1$ factor in $\\mathbb{Q}[X]$.',
        tag: 'we-10.29-rrt',
        chips: [{ text: 'P(±1) = −8 ≠ 0', tone: 'ink' }],
      },
      {
        label: '3. Rule Out Quadratic Factors via Conjugate Pairings',
        math: [
          '(X - r_1)(X - r_2) = X^2 - 2\\sqrt{2}\\,X - 1 \\notin \\mathbb{Q}[X]',
          '(X - r_1)(X - r_3) = X^2 - 2\\sqrt{3}\\,X + 1 \\notin \\mathbb{Q}[X]',
          '(X - r_1)(X - r_4) = X^2 - (5 + 2\\sqrt{6}) \\notin \\mathbb{Q}[X]',
        ],
        note: 'Any quadratic factor $G \\in \\mathbb{Q}[X]$ dividing $P$ and vanishing at $r_1$ must pair $r_1$ with one of $r_2, r_3, r_4$. Every single pairing yields an irrational coefficient ($2\\sqrt{2}, 2\\sqrt{3},$ or $2\\sqrt{6}$), impossible! By Thm 10.18(c), $m_\\alpha(X) = X^4 - 10X^2 + 1$.',
        isKeyManipulation: true,
        tag: 'we-10.29-pair',
        chips: [
          { text: 'All 3 pairings irrational', tone: 'green' },
          { text: 'deg(√2 + √3) = 4', tone: 'gold' },
        ],
      },
      {
        label: '4. Bonus: Local Reducibility Modulo Every Prime p',
        math: [
          'X^4 - 10X^2 + 1 = (X^2 - 1)^2 - 8X^2 = (X^2 + 1)^2 - 12X^2 = (X^2 - 5)^2 - 24',
        ],
        note: 'Modulo $2$, $(X+1)^4$; modulo $3$, $(X^2+1)^2$; and modulo every prime $p \\ge 5$, at least one of $2, 3, 6$ is a QR mod $p$ (so one of $8 = 4\\cdot 2, 12 = 4\\cdot 3, 24 = 4\\cdot 6$ is a square mod $p$), splitting $P$ mod EVERY prime $p$!',
        tag: 'we-10.29-local',
        chips: [{ text: 'One of 2, 3, 6 is always QR', tone: 'violet' }],
      },
    ],
    takeaway:
      'For degree-$4$ polynomials with known radical roots, checking the THREE conjugate pairings of $r_1$ is the fastest, cleanest irreducibility proof; far cleaner than equating indeterminate quadratic coefficients!',
    relations: [
      { kind: 'requires', target: '10/def-10.17' },
      { kind: 'requires', target: '10/thm-10.18' },
      { kind: 'requires', target: '10/thm-10.6' },
      { kind: 'appliesTo', target: '10/l2.4' },
    ],
  },
  {
    id: 'we-10.30',
    chapter: 10,
    badge: 'WE 10.30',
    title: 'Isolated Prime Flanked by Square-Divisible Neighbors',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Chapter 10 · CRT + Dirichlet Synthesis',
    priority: 'essential',
    page: 380,
    statement:
      'Prove that for every positive integer $k \\ge 1$, there exists a prime number $p$ such that all $2k$ flanking integers $p - k, \\dots, p - 1, p + 1, \\dots, p + k$ are divisible by the square of a prime (and in particular composite).',
    keyIdea:
      'Choose $2k$ distinct primes $q_j > k$ for $j \\in \\{\\pm 1, \\dots, \\pm k\\}$ and solve CRT $x \\equiv -j \\pmod{q_j^2}$: choosing $q_j > |j|$ GUARANTEES $\\gcd(a, M) = 1$, unlocking Dirichlet’s Theorem to lift $x$ to a huge prime $p > M$!',
    steps: [
      {
        label: '1. Pick 2k Distinct Primes Strictly Greater than k',
        math: [
          '\\{q_j : j \\in \\{\\pm 1, \\dots, \\pm k\\}\\} \\text{ distinct primes with } q_j > k',
        ],
        note: 'Picking $q_j > k$ is the crucial guard: it ensures $q_j \\nmid j$ for every offset $j \\neq 0$, which will guarantee coprimality in Step 3.',
        isKeyManipulation: true,
        tag: 'we-10.30-pick',
        chips: [{ text: 'Guard: qⱼ > k ≥ |j|', tone: 'blue' }],
      },
      {
        label: '2. Assemble the Simultaneous CRT Congruence',
        math: [
          'x \\equiv -j \\pmod{q_j^2} \\quad (j = \\pm 1, \\dots, \\pm k) \\implies x \\equiv a \\pmod{M}, \\qquad M := \\prod_{j} q_j^2',
        ],
        note: 'Because the moduli $q_j^2$ are pairwise coprime, CRT yields a unique residue class $a \\bmod M$ with $q_j^2 \\mid (x + j)$ for all $2k$ offsets.',
        tag: 'we-10.30-crt',
        chips: [{ text: 'qⱼ² | (x + j) for ±1,…,±k', tone: 'violet' }],
      },
      {
        label: '3. Verify gcd(a, M) = 1 and Invoke Dirichlet',
        math: [
          'a \\equiv -j \\pmod{q_j} \\text{ and } 1 \\le |j| \\le k < q_j \\implies q_j \\nmid a \\implies \\gcd(a, M) = 1',
        ],
        note: 'Since no prime divisor $q_j$ of $M$ divides $a$, Dirichlet’s Theorem on primes in arithmetic progressions supplies infinitely many primes $p \\equiv a \\pmod{M}$.',
        isKeyManipulation: true,
        tag: 'we-10.30-dir',
        chips: [{ text: 'gcd(a, M) = 1 ⇒ Dirichlet applies!', tone: 'green' }],
      },
      {
        label: '4. Choose Prime p > M to Keep Every Neighbor Positive',
        math: [
          'p > M \\implies p + j > M - k > q_j^2 \\ge 4 \\quad \\text{and} \\quad q_j^2 \\mid (p + j)',
        ],
        note: 'Choosing any such prime $p > M$ ensures all $2k$ neighbors $p - k, \\dots, p + k$ are positive integers divisible by prime squares $q_j^2$!',
        tag: 'we-10.30-lift',
        chips: [{ text: 'Isolated prime p constructed', tone: 'gold' }],
      },
    ],
    takeaway:
      'In every CRT + Dirichlet construction, ALWAYS pick your auxiliary primes strictly larger than the maximum offset $|j|$ so $\\gcd(a, M) = 1$ holds automatically without casework!',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '10/thm-10.22' },
    ],
  },
  {
    id: 'we-10.31',
    chapter: 10,
    badge: 'WE 10.31',
    title: 'Consecutive Composite Numbers with Arbitrarily Large Prime Factors',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Chapter 10 · CRT Pool Allocation',
    priority: 'essential',
    page: 381,
    statement:
      'Prove that for any positive integers $k, m, B \\ge 1$, there exist $k$ consecutive positive integers $x + 1, x + 2, \\dots, x + k$ such that every one of them is composite and has at least $m$ distinct prime divisors strictly greater than $B$.',
    keyIdea:
      'Allocate $k$ completely disjoint pools of $m$ primes each, all $> B$ ($km$ distinct primes total), multiply each pool into a modulus $M_i$, and solve CRT $x \\equiv -i \\pmod{M_i}$ with $x$ lifted past $\\max_i M_i$!',
    steps: [
      {
        label: '1. Allocate km Distinct Primes Strictly Greater than B',
        math: [
          'q_{i,r} > B \\quad (1 \\le i \\le k,\\; 1 \\le r \\le m) \\text{ pairwise distinct}',
        ],
        note: 'Because there are infinitely many primes, we can pick $km$ distinct primes strictly exceeding $B$ and partition them into $k$ disjoint buckets of size $m$.',
        tag: 'we-10.31-pool',
        chips: [{ text: 'km distinct primes > B', tone: 'blue' }],
      },
      {
        label: '2. Form Pairwise Coprime Bucket Moduli Mᵢ',
        math: [
          'M_i := \\prod_{r=1}^{m} q_{i,r} \\quad (1 \\le i \\le k) \\implies \\gcd(M_i, M_j) = 1 \\; (i \\neq j)',
        ],
        note: 'Disjoint prime pools guarantee the $k$ bucket products $M_1, \\dots, M_k$ are pairwise coprime.',
        isKeyManipulation: true,
        tag: 'we-10.31-mod',
        chips: [{ text: 'gcd(Mᵢ, Mⱼ) = 1', tone: 'violet' }],
      },
      {
        label: '3. Solve CRT and Lift x > max Mᵢ',
        math: [
          'x \\equiv -i \\pmod{M_i} \\; (1 \\le i \\le k) \\implies M_i \\mid (x + i), \\quad x > \\max_{1 \\le i \\le k} M_i',
        ],
        note: 'By CRT there are infinitely many positive solutions $x = x_0 + t\\prod M_i$. Taking $x > \\max_i M_i$ ensures each $x + i > M_i \\ge q_{i,1}$ is strictly larger than every prime in its bucket, hence composite (even if $m = 1$) and divisible by all $m$ distinct primes $q_{i,1}, \\dots, q_{i,m} > B$!',
        isKeyManipulation: true,
        tag: 'we-10.31-crt',
        chips: [
          { text: '≥ m prime factors > B', tone: 'green' },
          { text: 'x > max Mᵢ ⇒ composite even for m=1', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'Whenever you need $k$ consecutive integers to each carry $m$ distinct prime factors, just budget $km$ distinct primes into $k$ disjoint buckets; pairwise coprimality is automatic!',
    relations: [
      { kind: 'requires', target: '10/thm-10.22' },
      { kind: 'motivates', target: '10/l3.2' },
      { kind: 'motivates', target: '10/l3.5' },
    ],
  },
];
