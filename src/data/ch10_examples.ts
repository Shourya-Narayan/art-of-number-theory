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
    hint:
      'Apply Theorem 10.3 to the shifted polynomial $P(X) - 5$: since $a, b, c, d$ are four distinct roots in $\\mathbb{Z}$, factor out $(X - a)(X - b)(X - c)(X - d)$ in $\\mathbb{Z}[X]$ and bound the smallest possible product of four distinct nonzero integers.',
    keyIdea:
      'Seeing $P \\in \\mathbb{Z}[X]$ take the same value $5$ at four distinct integers suggests shifting by $5$ so that $(X - a)(X - b)(X - c)(X - d)$ divides $P(X) - 5$ in $\\mathbb{Z}[X]$; at any integer $n$ with $P(n) \\neq 5$, four distinct nonzero linear factors force $|P(n) - 5| \\ge 1 \\cdot 1 \\cdot 2 \\cdot 2 = 4$.',
    steps: [
      {
        label: '1. Factor Out Four Distinct Roots of P(X) − 5',
        whyMove:
          'Whenever an integer polynomial hits the same target value $5$ at four distinct integers, subtract $5$ to turn those four evaluations into roots; Theorem 10.3(c) then peels off four distinct linear factors while keeping the cofactor inside $\\mathbb{Z}[X]$.',
        lines: [
          {
            math: 'P(a) = P(b) = P(c) = P(d) = 5 \\implies (P - 5)(a) = (P - 5)(b) = (P - 5)(c) = (P - 5)(d) = 0',
            reason: 'Shift $P(X)$ down by $5$ so the four pairwise distinct integers $a, b, c, d$ become roots of $P(X) - 5 \\in \\mathbb{Z}[X]$.',
          },
          {
            math: 'P(X) - 5 = (X - a)(X - b)(X - c)(X - d)\\,Q(X), \\qquad Q(X) \\in \\mathbb{Z}[X]',
            reason: 'Apply Theorem 10.3(c) (multi-root factoring over $\\mathbb{Z}[X]$ with monic linear factors) to guarantee an integer polynomial cofactor $Q$.',
            highlight: true,
          },
        ],
        math: [
          'P(X) - 5 = (X - a)(X - b)(X - c)(X - d)Q(X), \\qquad Q \\in \\mathbb{Z}[X]',
        ],
        note: 'Because $a, b, c, d$ are four pairwise distinct roots of the integer polynomial $P(X) - 5$, Theorem 10.3(c) guarantees that $(X - a)(X - b)(X - c)(X - d)$ divides $P(X) - 5$ inside $\\mathbb{Z}[X]$.',
        isKeyManipulation: true,
        tag: 'we-10.24-fac',
        chips: [{ text: 'Q(X) ∈ ℤ[X]', tone: 'blue', tag: 'we-10.24-fac' }],
      },
      {
        label: '2. Evaluate at Hypothetical Solution P(n) = 8',
        whyMove:
          'Plug the hypothetical integer $n$ directly into the factored identity so $P(n) = 8$ forces four pairwise distinct integers $n - a, n - b, n - c, n - d$ to divide the small target $8 - 5 = 3$.',
        lines: [
          {
            math: 'a, b, c, d \\in \\mathbb{Z} \\text{ pairwise distinct} \\implies n - a,\\; n - b,\\; n - c,\\; n - d \\text{ are pairwise distinct integers}',
            reason: 'Shifting four distinct integers by the same integer $n$ preserves pairwise distinctness.',
          },
          {
            math: '3 = P(n) - 5 = (n - a)(n - b)(n - c)(n - d)\\, Q(n), \\qquad Q(n) \\in \\mathbb{Z}',
            reason: 'Substitute $P(n) = 8$ and note $Q(n) \\in \\mathbb{Z}$ (since $Q \\in \\mathbb{Z}[X]$), so $n - a, n - b, n - c, n - d$ are four distinct integer divisors of $3$.',
            highlight: true,
          },
        ],
        math: [
          '3 = P(n) - 5 = (n - a)(n - b)(n - c)(n - d)Q(n)',
        ],
        note: 'Since $a, b, c, d$ are distinct integers, $n - a$, $n - b$, $n - c$, and $n - d$ are four pairwise distinct integer divisors of $3$.',
        tag: 'we-10.24-eval',
        chips: [{ text: '4 distinct divisors of 3', tone: 'violet', tag: 'we-10.24-eval' }],
      },
      {
        label: '3. Divisor Product Bound Rules Out P(n) = 8',
        whyMove:
          'Because $3$ is prime, it has only four integer divisors in total (counting both signs), so listing them pins down the unordered set $\\{n - a, n - b, n - c, n - d\\}$ and contradicts their product dividing $3$.',
        lines: [
          {
            math: '\\{\\text{integer divisors of } 3\\} = \\{-3, -1, 1, 3\\} \\implies \\{n - a, n - b, n - c, n - d\\} = \\{-3, -1, 1, 3\\}',
            reason: 'Since $3$ has only four integer divisors and the four shifts $n - a, n - b, n - c, n - d$ are distinct divisors of $3$, they must exhaust the entire set.',
          },
          {
            math: '(n - a)(n - b)(n - c)(n - d) = (-3)(-1)(1)(3) = 9 \\implies 3 = 9\\,Q(n) \\implies 9 \\mid 3 \\quad (\\bot)',
            reason: 'Multiply the four divisors to get $9$, which cannot divide $3$ in $\\mathbb{Z}$, ruling out $P(n) = 8$.',
            highlight: true,
          },
        ],
        math: [
          '\\{\\text{divisors of } 3\\} = \\{-3, -1, 1, 3\\} \\implies (n - a)(n - b)(n - c)(n - d) = (-3)(-1)(1)(3) = 9 \\nmid 3 \\quad (\\bot)',
        ],
        note: 'The integer $3$ has only four divisors in total, so $n - a, n - b, n - c, n - d$ must be $\\{-3, -1, 1, 3\\}$ in some order; their product is $9$, which cannot divide $3$, ruling out $P(n) = 8$.',
        isKeyManipulation: true,
        tag: 'we-10.24-kill',
        chips: [{ text: 'Product = 9 ∤ 3 (⊥)', tone: 'red', tag: 'we-10.24-kill' }],
      },
      {
        label: '4. General Forbidden Band 2, 3, 4, 6, 7, 8',
        whyMove:
          'The same four-factor identity controls every output $P(n) \\neq 5$ at once: finding the minimum possible magnitude of a product of four distinct nonzero integers carves out the entire forbidden band $|P(n) - 5| \\in \\{1, 2, 3\\}$ together.',
        lines: [
          {
            math: 'P(n) \\neq 5 \\implies n \\notin \\{a, b, c, d\\} \\text{ and } Q(n) \\neq 0 \\implies n - a, n - b, n - c, n - d \\in \\mathbb{Z} \\setminus \\{0\\} \\text{ distinct},\\; |Q(n)| \\ge 1',
            reason: 'Ruling out $P(n) = 5$ guarantees all four distinct linear factors and the integer $Q(n)$ are nonzero.',
          },
          {
            math: '|(n - a)(n - b)(n - c)(n - d)| \\ge |-2| \\cdot |-1| \\cdot |1| \\cdot |2| = 4',
            reason: 'Among nonzero integers, at most two have magnitude $1$ ($\\pm 1$) and the next smallest magnitudes are $2$ ($\\pm 2$), giving minimum product $4$.',
          },
          {
            math: '|P(n) - 5| = |(n - a)(n - b)(n - c)(n - d)|\\,|Q(n)| \\ge 4 \\cdot 1 = 4 \\implies P(n) \\notin \\{2, 3, 4, 6, 7, 8\\}',
            reason: 'Multiply the bounds to exclude every integer strictly between $1$ and $9$ except $5$; both $9$ and $1$ are achieved at $n = 0$ by $5 \\pm (X^2 - 1)(X^2 - 4)$ (only an extra monic degree-$4$ hypothesis excludes $1$).',
            highlight: true,
          },
        ],
        math: [
          'P(n) \\neq 5 \\implies |(n - a)(n - b)(n - c)(n - d)| \\ge |(-2)(-1)(1)(2)| = 4, \\quad |Q(n)| \\ge 1 \\implies |P(n) - 5| \\ge 4',
        ],
        note: 'Whenever $P(n) \\neq 5$, we have $n \\notin \\{a, b, c, d\\}$, so $n - a, n - b, n - c, n - d$ are four distinct nonzero integers, and $Q(n) \\neq 0$, giving $|Q(n)| \\ge 1$.\n\nAny four distinct nonzero integers have product magnitude at least $1 \\cdot 1 \\cdot 2 \\cdot 2 = 4$, so $|P(n) - 5| \\ge 4$, ruling out $P(n) \\in \\{2, 3, 4, 6, 7, 8\\}$.\n\nBoth $P(n) = 9$ (with $Q(n) = 1$) and $P(n) = 1$ (with $Q(n) = -1$, such as $5 - (X^2 - 1)(X^2 - 4)$ at $n = 0$) are achievable. The value $1$ is excluded only if $P$ is further assumed monic of degree $4$.',
        isKeyManipulation: true,
        tag: 'we-10.24-band',
        chips: [
          { text: '|(n−a)(n−b)(n−c)(n−d)| ≥ 4', tone: 'green', tag: 'we-10.24-band' },
          { text: 'Both 1 and 9 achievable', tone: 'gold', tag: 'we-10.24-band' },
        ],
      },
    ],
    takeaway:
      'When an integer polynomial takes the same value $c$ at $k$ distinct integers, factoring $P(X) - c = \\prod(X - a_i)Q(X)$ forces every other output $P(n) \\neq c$ to differ from $c$ by at least the minimum product of $k$ distinct nonzero integers.',
    pitfall:
      'First, remember that $P \\in \\mathbb{Z}[X]$ is essential so $Q(X)$ stays in $\\mathbb{Z}[X]$. For the integer-valued polynomial $P(X) = 5 + 3\\binom{X}{4} \\notin \\mathbb{Z}[X]$, we have $P(0) = P(1) = P(2) = P(3) = 5$ yet $P(4) = 8$.\n\nSecond, do not assume $P(n) = 1$ is also forbidden when $Q(n)$ can be negative: $P(X) = 5 - (X^2 - 1)(X^2 - 4)$ achieves $P(0) = 1$.',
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
    hint:
      'First use Bézout on $g = \\gcd(d, p - 1)$ with Fermat’s Little Theorem to show $x^d \\equiv 1 \\iff x^g \\equiv 1 \\pmod{p}$. Then factor $X^{p-1} - 1 = (X^g - 1)H(X)$ in $\\mathbb{F}_p[X]$ and squeeze both factors using Theorem 10.7.',
    keyIdea:
      'An exact root count modulo a prime $p$ invites a two-sided squeeze via Lagrange’s Theorem (Thm 10.7).\n\nFirst combine Bézout’s identity with Fermat’s Little Theorem to reduce $x^d \\equiv 1$ to $x^g \\equiv 1$ where $g = \\gcd(d, p - 1)$. Then factor $X^{p-1} - 1 = (X^g - 1)H(X)$ in $\\mathbb{F}_p[X]$ so both factors must attain their degree upper bounds.',
    steps: [
      {
        label: '1. Reduce Exponent d to g = gcd(d, p − 1) via Bézout',
        whyMove:
          'Lagrange’s Theorem caps roots by degree, so $X^d - 1$ alone gives the weak bound $d$ when $d \\nmid (p - 1)$; combine $x^d \\equiv 1$ with Fermat’s Little Theorem via Bézout’s identity to collapse the exponent down to $g = \\gcd(d, p - 1)$.',
        lines: [
          {
            math: 'x^d \\equiv 1 \\pmod{p}\\; (d \\ge 1) \\implies p \\nmid x \\implies x \\in \\mathbb{F}_p^\\times,\\quad x^{p-1} \\equiv 1 \\pmod{p}',
            reason: 'Confirm $p \\nmid x$ so $x^{-1} \\bmod p$ exists (allowing negative powers) and Fermat’s Little Theorem supplies $x^{p-1} \\equiv 1 \\pmod{p}$.',
          },
          {
            math: 'g := \\gcd(d, p - 1) = ud + v(p - 1)\\; (u, v \\in \\mathbb{Z}) \\implies x^g \\equiv (x^d)^u (x^{p-1})^v \\equiv 1^u \\cdot 1^v = 1 \\pmod{p}',
            reason: 'Express $g$ by Bézout’s identity (Thm 1.7) and combine the two unit congruences inside $\\mathbb{F}_p^\\times$.',
          },
          {
            math: 'g \\mid d \\text{ and } x^g \\equiv 1 \\pmod{p} \\implies x^d = (x^g)^{d/g} \\equiv 1 \\pmod{p}',
            reason: 'Verify the converse from $g \\mid d$, showing that both congruences share the exact same solution set modulo $p$.',
          },
          {
            math: 'x^d \\equiv 1 \\pmod{p} \\iff x^g \\equiv 1 \\pmod{p}',
            reason: 'Combine both directions to reduce the exponent from $d$ down to the divisor $g$ of $p - 1$.',
            highlight: true,
          },
        ],
        math: [
          'x^d \\equiv 1 \\pmod{p} \\; (d \\ge 1) \\implies p \\nmid x \\implies x \\in \\mathbb{F}_p^\\times,\\; x^{p-1} \\equiv 1 \\pmod{p}',
          'g = ud + v(p - 1) \\; (u, v \\in \\mathbb{Z}) \\implies x^g \\equiv (x^d)^u (x^{p-1})^v \\equiv 1^u \\cdot 1^v = 1 \\pmod{p}',
        ],
        note: 'First, $x^d \\equiv 1 \\pmod{p}$ with $d \\ge 1$ forces $p \\nmid x$, so $x \\in \\mathbb{F}_p^\\times$ is invertible, making negative exponents in $u, v$ well-defined, and Fermat’s Little Theorem gives $x^{p-1} \\equiv 1 \\pmod{p}$.\n\nConversely, since $g \\mid d$, $x^g \\equiv 1$ implies $x^d = (x^g)^{d/g} \\equiv 1 \\pmod{p}$. Thus $x^d \\equiv 1$ and $x^g \\equiv 1$ share the exact same solution set in $\\mathbb{F}_p^\\times$.',
        isKeyManipulation: true,
        tag: 'we-10.25-bez',
        chips: [{ text: 'xᵈ ≡ 1 ⇔ xᵍ ≡ 1 (mod p)', tone: 'blue', tag: 'we-10.25-bez' }],
      },
      {
        label: '2. Factor Xᵖ⁻¹ − 1 in 𝔽ₚ[X]',
        whyMove:
          'To convert Lagrange’s upper bound $\\le g$ into an exact equality $= g$, embed $X^g - 1$ as a factor of $X^{p-1} - 1$, whose exact root count in $\\mathbb{F}_p$ is already known to be $p - 1$.',
        lines: [
          {
            math: 'g \\mid (p - 1) \\implies \\frac{p - 1}{g} \\in \\mathbb{Z}_{\\ge 1}',
            reason: 'Since $g = \\gcd(d, p - 1)$ divides $p - 1$, the geometric-sum factorization applies directly to $(X^g)^{(p-1)/g} - 1$.',
          },
          {
            math: 'X^{p-1} - 1 = (X^g)^{(p-1)/g} - 1 = (X^g - 1)H(X), \\qquad H(X) := 1 + X^g + X^{2g} + \\dots + X^{p - 1 - g} \\in \\mathbb{F}_p[X]',
            reason: 'Factor $X^{p-1} - 1$ in $\\mathbb{F}_p[X]$ into monic factors of degrees $\\deg(X^g - 1) = g$ and $\\deg H = p - 1 - g$ (so both leading coefficients are nonzero mod $p$).',
            highlight: true,
          },
        ],
        math: [
          'H(X) := 1 + X^g + X^{2g} + \\dots + X^{p - 1 - g}, \\qquad g \\mid (p - 1) \\implies X^{p-1} - 1 = (X^g - 1)H(X)',
        ],
        note: 'Because $g \\mid (p - 1)$, the polynomial $X^{p-1} - 1$ splits as $(X^g - 1)H(X)$ in $\\mathbb{F}_p[X]$, where $X^g - 1$ has degree $g$ and the cofactor $H(X)$ is monic of degree $p - 1 - g$.',
        tag: 'we-10.25-fac',
        chips: [{ text: 'deg H = p − 1 − g', tone: 'ink', tag: 'we-10.25-fac' }],
      },
      {
        label: '3. Two-Sided Root Count Squeeze via Lagrange’s Theorem',
        whyMove:
          'Because $\\mathbb{F}_p$ is a field, every root of the product $(X^g - 1)H(X)$ must vanish in at least one factor; comparing the total root count $p - 1$ against the sum of the two Lagrange degree bounds forces equality in both bounds.',
        lines: [
          {
            math: '\\#\\{x \\in \\mathbb{F}_p : x^g = 1\\} \\le g, \\qquad \\#\\{x \\in \\mathbb{F}_p : H(x) = 0\\} \\le \\deg H = p - 1 - g',
            reason: 'Apply Lagrange’s Theorem (Thm 10.7) to the nonzero polynomials $X^g - 1$ and $H(X)$ in $\\mathbb{F}_p[X]$.',
          },
          {
            math: '\\forall x \\in \\mathbb{F}_p^\\times:\\; (x^g - 1)H(x) = x^{p-1} - 1 = 0 \\implies x^g = 1 \\text{ or } H(x) = 0',
            reason: 'By Fermat’s Little Theorem and zero-divisor-freeness of the field $\\mathbb{F}_p$, all $p - 1$ nonzero residues lie in the union of the two root sets.',
          },
          {
            math: 'p - 1 \\le \\#\\{x \\in \\mathbb{F}_p : x^g = 1\\} + \\#\\{x \\in \\mathbb{F}_p : H(x) = 0\\} \\le g + (p - 1 - g) = p - 1 \\implies \\#\\{x \\in \\mathbb{F}_p : x^g = 1\\} = g',
            reason: 'The lower and upper bounds coincide at $p - 1$, pinning down $g = \\gcd(d, p - 1)$ exact roots.',
            highlight: true,
          },
        ],
        math: [
          'p - 1 \\le \\#\\{x \\in \\mathbb{F}_p : x^g = 1\\} + \\#\\{x \\in \\mathbb{F}_p : H(x) = 0\\} \\le g + (p - 1 - g) = p - 1',
        ],
        note: 'By Fermat’s Little Theorem every $x \\in \\mathbb{F}_p^\\times$ is a root of $X^{p-1} - 1 = (X^g - 1)H(X)$, hence a root of $X^g - 1$ or $H(X)$ because $\\mathbb{F}_p$ is a field. Since the upper bounds sum to $p - 1$, equality holds throughout, giving exactly $g$ roots of $X^g - 1$ and $p - 1 - g$ roots of $H(X)$.',
        isKeyManipulation: true,
        tag: 'we-10.25-sqz',
        chips: [
          { text: 'Exact squeeze at p − 1', tone: 'green', tag: 'we-10.25-sqz' },
          { text: 'Exact root count = g', tone: 'gold', tag: 'we-10.25-sqz' },
        ],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Primitive-Root Isomorphism to a Linear Congruence (Ch. 4 + Ch. 9)",
        summary: "Write $x \\equiv r^k \\pmod{p}$ using a primitive root $r$ (Thm 9.8) so $x^d \\equiv 1 \\pmod{p}$ becomes the linear congruence $dk \\equiv 0 \\pmod{p - 1}$, solved by Theorem 4.5.",
        steps: [
          {
            label: "1. Parametrize every nonzero residue by a primitive root r",
            whyMove:
              "Because $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ is cyclic by Theorem 9.8, writing every unit as a power $r^k$ of a primitive root $r$ turns the multiplicative condition $x^d \\equiv 1$ into a linear divisibility condition on the exponent $k$.",
            lines: [
              {
                math: "x^d \\equiv 1 \\pmod{p}\\; (d \\ge 1) \\implies x \\not\\equiv 0 \\pmod{p} \\implies x \\in (\\mathbb{Z}/p\\mathbb{Z})^\\times",
                reason: "Rule out $x \\equiv 0 \\pmod{p}$ so every solution lives inside the multiplicative unit group of order $p - 1$."
              },
              {
                math: "\\exists\\, r \\text{ with } \\operatorname{ord}_p(r) = p - 1 \\implies x \\equiv r^k \\pmod{p} \\text{ for a unique } k \\in \\{0, 1, \\dots, p - 2\\}",
                reason: "Theorem 9.8 supplies a primitive root $r$, putting units $x \\bmod p$ in bijection with exponents $k \\bmod (p - 1)$.",
                highlight: true
              }
            ],
            math: [
              "x \\equiv r^k \\pmod{p} \\quad (0 \\le k \\le p - 2), \\qquad \\operatorname{ord}_p(r) = p - 1"
            ],
            note: "Since $x = 0$ never solves $x^d \\equiv 1 \\pmod{p}$, every solution lies in $(\\mathbb{Z}/p\\mathbb{Z})^\\times$. By Theorem 9.8, a primitive root $r$ exists and puts $k \\in \\{0, 1, \\dots, p - 2\\}$ in bijection with $(\\mathbb{Z}/p\\mathbb{Z})^\\times$.",
            tag: "we-10.25-alt-1",
            chips: [
              {
                text: "$x \\equiv r^k \\pmod{p}$ bijection",
                tone: "blue",
                tag: "we-10.25-alt-1"
              }
            ]
          },
          {
            label: "2. Convert the power equation into a linear congruence modulo p − 1",
            whyMove:
              "Substitute $x \\equiv r^k \\pmod{p}$ so Theorem 9.2(1) translates the multiplicative congruence $r^{dk} \\equiv 1 \\pmod{p}$ directly into divisibility by $\\operatorname{ord}_p(r) = p - 1$.",
            lines: [
              {
                math: "x^d \\equiv 1 \\pmod{p} \\iff (r^k)^d = r^{dk} \\equiv 1 \\pmod{p}",
                reason: "Substitute the primitive-root representation $x \\equiv r^k \\pmod{p}$ into the given power congruence."
              },
              {
                math: "r^{dk} \\equiv 1 \\pmod{p} \\xLeftrightarrow{\\text{Thm 9.2(1)}} \\operatorname{ord}_p(r) \\mid dk \\iff dk \\equiv 0 \\pmod{p - 1}",
                reason: "Since $\\operatorname{ord}_p(r) = p - 1$, Theorem 9.2(1) reduces the polynomial equation to a single linear congruence in $k$.",
                highlight: true
              }
            ],
            math: [
              "x^d \\equiv 1 \\pmod{p} \\iff r^{dk} \\equiv 1 \\pmod{p} \\iff dk \\equiv 0 \\pmod{p - 1}"
            ],
            note: "By Theorem 9.2, $r^{dk} \\equiv 1 \\pmod{p}$ holds if and only if $\\operatorname{ord}_p(r) = p - 1$ divides $dk$. This replaces polynomial factorization over $\\mathbb{F}_p$ with a single linear congruence in $k$.",
            isKeyManipulation: true,
            tag: "we-10.25-alt-2",
            chips: [
              {
                text: "$dk \\equiv 0 \\pmod{p - 1}$",
                tone: "gold",
                tag: "we-10.25-alt-2"
              }
            ]
          },
          {
            label: "3. Count exact solutions via Theorem 4.5",
            lines: [
              {
                math: "g := \\gcd(d, p - 1) \\mid 0 \\implies dk \\equiv 0 \\pmod{p - 1} \\text{ has } g \\text{ solutions } k \\bmod (p - 1)",
                reason: "Apply the Linear Congruence Theorem (Thm 4.5) to count incongruent solutions $k \\bmod (p - 1)$."
              },
              {
                math: "k = j \\cdot \\frac{p - 1}{g}\\; (0 \\le j < g) \\implies \\#\\{x \\bmod p : x^d \\equiv 1\\} = g = \\gcd(d, p - 1)",
                reason: "Each distinct residue $k \\bmod (p - 1)$ yields a distinct unit $x \\equiv r^k \\pmod{p}$, giving exact root count $g$.",
                highlight: true
              }
            ],
            math: [
              "g := \\gcd(d, p - 1) \\mid 0 \\implies \\text{exact count} = g = \\gcd(d, p - 1)"
            ],
            note: "By Theorem 4.5, the linear congruence $dk \\equiv 0 \\pmod{p - 1}$ has exactly $g = \\gcd(d, p - 1)$ incongruent solutions $k \\pmod{p - 1}$, namely $k = j \\cdot (p - 1)/g$ for $0 \\le j < g$, yielding the exact root count.",
            tag: "we-10.25-alt-3",
            chips: [
              {
                text: "Exact count $= \\gcd(d, p - 1)$",
                tone: "green",
                tag: "we-10.25-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Whenever a polynomial $F(X) = A(X)B(X)$ has $\\deg F$ distinct roots in $\\mathbb{F}_p$, Lagrange’s upper bounds $\\#\\text{roots}(A) \\le \\deg A$ and $\\#\\text{roots}(B) \\le \\deg B$ must both hold with equality.',
    pitfall:
      'First, never write $(x^d)^u (x^{p-1})^v \\equiv 1$ before noting $p \\nmid x$, which guarantees $x^{-1} \\bmod p$ exists if $u$ or $v$ is negative. Second, avoid applying $\\gcd(d, p - 1)$ to a composite modulus: modulo $8$, $x^2 \\equiv 1$ has $4$ roots, not $\\gcd(2, \\varphi(8)) = 2$.\n\nThird, Lagrange’s Theorem alone gives only the upper bound $\\le g$. Equality follows only after pairing it with the factorization $X^{p-1} - 1 = (X^g - 1)H(X)$.',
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
    hint:
      'Before invoking Theorem 10.5 on $P^{(k)}(x) = x$, choose the smallest positive integer $m$ with $P^{(m)}(x) = x$ so the cycle elements $x, P(x), \\dots, P^{(m-1)}(x)$ are pairwise distinct and $m \\mid k$.',
    keyIdea:
      'Given an arbitrary iterate condition $P^{(k)}(x) = x$, the orbit may revisit $x$ before step $k$, so Theorem 10.5 cannot be applied until the vertices are known to be distinct; passing to the minimal return time $m \\ge 1$ guarantees pairwise distinct vertices and $m \\mid k$, forcing $m \\in \\{1, 2\\}$.',
    steps: [
      {
        label: '1. Define the Orbit and Minimal Return Time m',
        whyMove:
          'Theorem 10.5 cannot be applied to $x, P(x), \\dots, P^{(k-1)}(x)$ directly because intermediate iterates might repeat; pass first to the smallest positive return time $m$ via Well-Ordering to isolate a clean minimal cycle.',
        lines: [
          {
            math: 'x_0 := x, \\qquad x_{j+1} := P(x_j) \\quad (j \\ge 0)',
            reason: 'Name the forward orbit starting at $x_0 = x$ so the iterate condition $P^{(k)}(x) = x$ reads $x_k = x_0$.',
          },
          {
            math: 'S := \\{j \\in \\mathbb{Z}_{\\ge 1} : x_j = x_0\\} \\neq \\emptyset, \\qquad m := \\min S \\in \\{1, \\dots, k\\}',
            reason: 'Since $k$ lies in the set $S$ of positive return times, the Well-Ordering Principle guarantees a minimal positive return time $m \\le k$ with $x_m = x_0$.',
            highlight: true,
          },
        ],
        math: [
          'x_0 := x, \\quad x_{j+1} := P(x_j), \\qquad m := \\min\\{j \\ge 1 : x_j = x_0\\}',
        ],
        note: 'Because $x_k = x_0$, the set of positive return times is nonempty, so by the Well-Ordering Principle there exists a smallest positive integer $m \\le k$ satisfying $x_m = x_0$.',
        tag: 'we-10.26-min',
        chips: [{ text: 'Well-Ordering on return time', tone: 'blue', tag: 'we-10.26-min' }],
      },
      {
        label: '2. Prove Orbit Vertices Are Pairwise Distinct and m | k',
        whyMove:
          'Theorem 10.5 requires pairwise distinct cycle vertices, and separating odd $k$ from even $k$ requires $m \\mid k$; prove both from minimality of $m$ by shifting forward to $x_m$ and by Euclidean division of $k$ by $m$.',
        lines: [
          {
            math: '0 \\le i < j < m,\\; x_i = x_j \\implies x_{m - (j - i)} = P^{(m - j)}(x_i) = P^{(m - j)}(x_j) = x_m = x_0 \\quad (\\bot)',
            reason: 'Applying $P^{(m - j)}$ to a repeat $x_i = x_j$ gives a return at $0 < m - (j - i) < m$, contradicting minimality and proving $x_0, \\dots, x_{m-1}$ are distinct.',
          },
          {
            math: 'x_m = x_0 \\implies x_{j + m} = P^{(j)}(x_m) = P^{(j)}(x_0) = x_j \\quad (\\forall j \\ge 0)',
            reason: 'Apply $P^{(j)}$ to $x_m = x_0$ to establish pure periodicity of the orbit with period $m$.',
          },
          {
            math: 'k = qm + r \\; (0 \\le r < m) \\implies x_r = x_{qm + r} = x_k = x_0 \\implies r = 0 \\implies m \\mid k',
            reason: 'Divide $k$ by $m$ via the Division Algorithm ($k = qm + r$, $0 \\le r < m$) and apply periodicity; a positive remainder $r$ would violate minimality of $m$, forcing $r = 0$ and $m \\mid k$.',
            highlight: true,
          },
        ],
        math: [
          '0 \\le i < j < m,\\; x_i = x_j \\implies x_{m - (j - i)} = P^{(m - j)}(x_i) = P^{(m - j)}(x_j) = x_m = x_0 \\quad (\\bot)',
          'k = qm + r \\; (0 \\le r < m) \\implies x_r = x_k = x_0 \\implies r = 0 \\implies m \\mid k',
        ],
        note: 'Since $x_m = x_0$ makes the sequence periodic with period $m$, writing $k = qm + r$ with $0 \\le r < m$ gives $x_r = x_k = x_0$, forcing $r = 0$ and hence $m \\mid k$. Likewise, if $x_i = x_j$ for some $0 \\le i < j < m$, then $x_{m - (j - i)} = x_m = x_0$, contradicting the minimality of $m$.',
        isKeyManipulation: true,
        tag: 'we-10.26-dist',
        chips: [
          { text: 'x₀,…,xₘ₋₁ pairwise distinct', tone: 'violet', tag: 'we-10.26-dist' },
          { text: 'm | k', tone: 'green', tag: 'we-10.26-dist' },
        ],
      },
      {
        label: '3. Apply Cycle-Length Theorem (Thm 10.5)',
        whyMove:
          'Now that $x_0, \\dots, x_{m-1}$ form a genuine cycle of pairwise distinct integers, apply Theorem 10.5 to cap $m \\le 2$ and combine that bound with $m \\mid k$ to split odd $k$ from even $k$.',
        lines: [
          {
            math: 'P(x_0) = x_1,\\; \\dots,\\; P(x_{m-1}) = x_0 \\text{ (distinct } x_j \\in \\mathbb{Z}\\text{)} \\xRightarrow{\\text{Thm 10.5}} m \\in \\{1, 2\\}',
            reason: 'Apply the Cycle-Length Theorem (Thm 10.5) to the verified $m$-cycle of distinct integers.',
          },
          {
            math: 'k \\text{ odd and } m \\mid k \\implies m = 1 \\implies P(x) = x_1 = x_0 = x',
            reason: 'An odd integer $k$ cannot be divisible by $2$, so $m \\in \\{1, 2\\}$ forces $m = 1$ (covering part (a) at $k = 3$).',
          },
          {
            math: 'k \\text{ even} \\implies m \\in \\{1, 2\\} \\implies P(P(x)) = x_2 = x_0 = x',
            reason: 'For even $k$, both $m = 1$ ($x_1 = x_0 \\implies x_2 = x_0$) and $m = 2$ satisfy $P(P(x)) = x$.',
            highlight: true,
          },
        ],
        math: [
          'm \\in \\{1, 2\\},\\; m \\mid k,\\; k \\text{ odd} \\implies m = 1 \\implies P(x) = x',
          'm \\in \\{1, 2\\},\\; k \\text{ even} \\implies P(P(x)) = x',
        ],
        note: 'Since $x_0, x_1, \\dots, x_{m-1}$ are pairwise distinct integers forming a cycle under $P \\in \\mathbb{Z}[X]$, Theorem 10.5 forces $m \\in \\{1, 2\\}$. Together with $m \\mid k$, an odd $k$ forces $m = 1$ ($P(x) = x$), while an even $k$ gives $P(P(x)) = x$.',
        isKeyManipulation: true,
        tag: 'we-10.26-done',
        chips: [{ text: 'Odd k ⇒ P(x) = x', tone: 'gold', tag: 'we-10.26-done' }],
      },
    ],
    takeaway:
      'Before invoking Theorem 10.5 on a periodic condition $P^{(k)}(x) = x$, pass to the minimal period $m$: this simultaneously proves vertex distinctness and supplies the divisibility $m \\mid k$.',
    pitfall:
      'Do not apply Theorem 10.5 directly to $x, P(x), \\dots, P^{(k-1)}(x)$ before passing to the minimal return time $m$. That raw list can repeat elements before step $k$, violating distinctness.\n\nPassing to $m$ also supplies $m \\mid k$, which separates odd $k$ (forcing $m = 1$) from even $k$, where $m = 2$ does occur, as in $P(X) = 1 - X$ with $P^{(4)}(0) = 0$ yet $P(0) = 1 \\neq 0$.',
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
      'Let $P(X) \\in \\mathbb{Q}[X]$ be a **monic** polynomial of degree $d \\ge 1$ such that $P(n) \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$. Prove that $g := \\gcd\\{P(n) : n \\in \\mathbb{Z}\\} \\mid d!$, and show that the bound $g = d!$ is sharp.',
    hint:
      'Express the $d$-th forward difference $\\Delta^d P(0)$ in two ways: once as an integer linear combination of $P(0), P(1), \\dots, P(d)$ and once in terms of the leading coefficient of a monic degree-$d$ polynomial. Test $P(X) = X(X-1)\\cdots(X-d+1)$ for sharpness.',
    keyIdea:
      'To bound a common divisor of $P(n)$ without knowing the lower coefficients of a monic degree-$d$ polynomial, isolate its leading coefficient using an integer combination of evaluations.\n\nThe $d$-th forward difference $\\Delta^d P(0)$ equals $d!$ on one side and an integer combination of $P(0), P(1), \\dots, P(d)$ on the other.',
    steps: [
      {
        label: '1. Evaluate ΔᵈP(0) Directly from Leading Term',
        whyMove:
          'Since we know only the degree $d$ and monicity of $P \\in \\mathbb{Q}[X]$, apply the $d$-th forward difference operator $\\Delta^d$ to eliminate all unknown lower-degree coefficients and isolate the leading coefficient $1$.',
        lines: [
          {
            math: 'P(X) = X^d + a_{d-1}X^{d-1} + \\dots + a_0, \\qquad \\Delta(X^k) = (X + 1)^k - X^k = k X^{k-1} + \\sum_{j=0}^{k-2} \\binom{k}{j} X^j',
            reason: 'Each forward difference $\\Delta$ lowers the degree by $1$ and multiplies the leading coefficient by the current exponent $k$.',
          },
          {
            math: '\\Delta^d(X^k) = 0 \\; (k < d), \\qquad \\Delta^d(X^d) = d! \\implies (\\Delta^d P)(0) = d! \\cdot 1 = d!',
            reason: 'Applying $\\Delta$ exactly $d$ times annihilates every term of degree $< d$ and leaves the constant $d!$ from the monic leading term $X^d$.',
            highlight: true,
          },
        ],
        math: [
          'P(X) = X^d + a_{d-1}X^{d-1} + \\dots + a_0 \\implies (\\Delta^d P)(0) = d! \\cdot 1 = d!',
        ],
        note: 'Each application of the forward difference operator lowers the degree by $1$ and multiplies the leading coefficient by the current degree, so $\\Delta^d P$ reduces all lower-degree terms to $0$ and leaves the constant $d! \\cdot 1 = d!$.',
        tag: 'we-10.27-lead',
        chips: [{ text: 'ΔᵈP(0) = d!', tone: 'blue', tag: 'we-10.27-lead' }],
      },
      {
        label: '2. Express ΔᵈP(0) as an Integer Combination of Values',
        whyMove:
          'Evaluate the same quantity $(\\Delta^d P)(0)$ using the closed-form alternating binomial sum (Def 10.9) so that $d!$ becomes an integer linear combination of $P(0), P(1), \\dots, P(d)$, transferring divisibility by $g$ onto $d!$.',
        lines: [
          {
            math: '(\\Delta^d P)(0) = \\sum_{j=0}^{d} (-1)^{d-j}\\binom{d}{j} P(j) \\qquad (\\text{Def 10.9})',
            reason: 'Expand the $d$-th forward difference at $0$ via the binomial formula for iterated differences.',
          },
          {
            math: '\\forall j \\in \\{0, \\dots, d\\}:\\; g \\mid P(j) \\text{ and } (-1)^{d-j}\\binom{d}{j} \\in \\mathbb{Z}',
            reason: 'By definition of $g = \\gcd\\{P(n) : n \\in \\mathbb{Z}\\}$, every term in the sum is an integer multiple of $g$.',
          },
          {
            math: 'g \\mid \\sum_{j=0}^{d} (-1)^{d-j}\\binom{d}{j} P(j) = (\\Delta^d P)(0) = d!',
            reason: 'Equate the two evaluations of $(\\Delta^d P)(0)$ to conclude $g \\mid d!$.',
            highlight: true,
          },
        ],
        math: [
          'd! = (\\Delta^d P)(0) = \\sum_{j=0}^{d} (-1)^{d-j}\\binom{d}{j} P(j)',
        ],
        note: 'By the closed form for iterated forward differences (Def 10.9), every coefficient $(-1)^{d-j}\\binom{d}{j}$ is an integer. Since $g \\mid P(j)$ for each $0 \\le j \\le d$, $g$ divides the entire right-hand side and therefore $g \\mid d!$.',
        isKeyManipulation: true,
        tag: 'we-10.27-comb',
        chips: [{ text: 'g | P(0),…,P(d) ⇒ g | d!', tone: 'green', tag: 'we-10.27-comb' }],
      },
      {
        label: '3. Sharpness via Falling Factorial Polynomial',
        whyMove:
          'To prove the upper bound $g = d!$ is attainable, pick the monic polynomial whose values are $d!$ times consecutive binomial coefficients so $d!$ divides every $P(n)$ while being attained on the nose at $n = d$.',
        lines: [
          {
            math: 'P(X) := X(X - 1)(X - 2)\\cdots(X - d + 1) = d!\\binom{X}{d} \\in \\mathbb{Z}[X]',
            reason: 'Construct the monic falling factorial of degree $d$, which lies in $\\mathbb{Z}[X]$ and is integer-valued on $\\mathbb{Z}$.',
          },
          {
            math: '\\forall n \\in \\mathbb{Z}:\\; \\binom{n}{d} \\in \\mathbb{Z} \\implies d! \\mid P(n), \\qquad P(d) = d! \\implies g = d!',
            reason: 'Every output is a multiple of $d!$, and $P(d) = d!$ prevents any larger common divisor, certifying sharpness.',
            highlight: true,
          },
        ],
        math: [
          'P(X) = d!\\binom{X}{d} = X(X - 1)(X - 2)\\cdots(X - d + 1)',
        ],
        note: 'The falling factorial $P(X) = X(X - 1)\\cdots(X - d + 1)$ is monic of degree $d$ in $\\mathbb{Z}[X]$; for every $n \\in \\mathbb{Z}$, $P(n) = d!\\binom{n}{d}$ is divisible by $d!$, while $P(d) = d!$, showing that $g = d!$ is attained.',
        tag: 'we-10.27-sharp',
        chips: [{ text: 'Sharp at X(X−1)⋯(X−d+1)', tone: 'gold', tag: 'we-10.27-sharp' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Pólya’s Binomial Basis Expansion & Inductive Divisibility",
        summary: "Expand $P(X) = \\sum_{k=0}^d c_k \\binom{X}{k}$ in $\\mathbb{Z}$-coefficients via Theorem 10.11, note $c_d = d!$ from monicity, and prove $g \\mid c_k$ inductively for $k = 0, \\dots, d$.",
        steps: [
          {
            label: "1. Expand P(X) in the integer binomial basis and pin the top coefficient",
            whyMove:
              "Pólya’s Theorem (Thm 10.11) writes every integer-valued polynomial directly as an integer linear combination of $\\binom{X}{k}$, where monicity pins the top coefficient to $c_d = d!$ at once.",
            lines: [
              {
                math: "P(\\mathbb{Z}) \\subseteq \\mathbb{Z} \\xRightarrow{\\text{Thm 10.11}} P(X) = \\sum_{k=0}^{d} c_k \\binom{X}{k} \\quad (c_0, \\dots, c_d \\in \\mathbb{Z})",
                reason: "Apply Pólya’s Characterization (Thm 10.11) to guarantee integer coefficients $c_k$ in the binomial basis."
              },
              {
                math: "\\operatorname{lc}(P) = \\frac{c_d}{d!} = 1 \\implies c_d = d!",
                reason: "Match the leading $X^d$ coefficient of $c_d \\binom{X}{d} = \\frac{c_d}{d!} X^d + \\dots$ against $1$ from monicity.",
                highlight: true
              }
            ],
            math: [
              "P(X) = \\sum_{k=0}^{d} c_k \\binom{X}{k} \\quad (c_k \\in \\mathbb{Z}), \\qquad \\operatorname{lc}(P) = \\frac{c_d}{d!} = 1 \\implies c_d = d!"
            ],
            note: "Because $P$ is integer-valued on $\\mathbb{Z}$, Theorem 10.11 guarantees integer coefficients $c_0, \\dots, c_d \\in \\mathbb{Z}$. Matching the leading coefficient $1$ of $X^d$ against $c_d X^d / d!$ forces $c_d = d!$.",
            tag: "we-10.27-alt-1",
            chips: [
              {
                text: "$c_d = d!$",
                tone: "blue",
                tag: "we-10.27-alt-1"
              }
            ]
          },
          {
            label: "2. Induct on k = 0, 1, …, d to prove g | cₖ",
            whyMove:
              "Because $\\binom{k}{j} = 0$ for every $j > k$, evaluating at $X = 0, 1, \\dots, d$ forms a lower-triangular system that propagates divisibility by $g$ from $P(k)$ onto $c_k$ one index at a time.",
            lines: [
              {
                math: "k = 0:\\quad P(0) = c_0 \\implies g \\mid c_0",
                reason: "Establish the base case $k = 0$ directly from $g \\mid P(0)$."
              },
              {
                math: "P(k) = \\sum_{j=0}^{k-1} c_j \\binom{k}{j} + c_k \\binom{k}{k} \\implies c_k = P(k) - \\sum_{j=0}^{k-1} c_j \\binom{k}{j}",
                reason: "Isolate $c_k$ using $\\binom{k}{k} = 1$ and the vanishing of $\\binom{k}{j}$ for all $j > k$."
              },
              {
                math: "g \\mid P(k) \\text{ and } g \\mid c_0, \\dots, c_{k-1} \\implies g \\mid c_k \\qquad (0 \\le k \\le d)",
                reason: "By strong induction, every term on the right is divisible by $g$, proving $g \\mid c_k$ for all $k \\le d$.",
                highlight: true
              }
            ],
            math: [
              "P(0) = c_0 \\implies g \\mid c_0; \\qquad P(k) = \\sum_{j=0}^{k-1} c_j \\binom{k}{j} + c_k \\implies g \\mid c_k"
            ],
            note: "Because $g$ divides $P(k)$ for every integer $k$, the base evaluation $P(0) = c_0$ gives $g \\mid c_0$. Assuming $g \\mid c_0, \\dots, c_{k-1}$, the evaluation $P(k) = c_k + \\sum_{j < k} c_j \\binom{k}{j}$ immediately yields $g \\mid c_k$.",
            isKeyManipulation: true,
            tag: "we-10.27-alt-2",
            chips: [
              {
                text: "Triangular induction $g \\mid c_k$",
                tone: "gold",
                tag: "we-10.27-alt-2"
              }
            ]
          },
          {
            label: "3. Read off g | d! and check sharpness immediately",
            lines: [
              {
                math: "k = d \\implies g \\mid c_d = d!",
                reason: "Specialize the inductive divisibility $g \\mid c_k$ to the top index $k = d$."
              },
              {
                math: "c_0 = \\dots = c_{d-1} = 0,\\; c_d = d! \\implies P(X) = d!\\binom{X}{d},\\; P(d) = d! \\implies g = d!",
                reason: "Zeroing all lower binomial coefficients gives the monic witness $d!\\binom{X}{d}$ attaining $g = d!$.",
                highlight: true
              }
            ],
            math: [
              "k = d \\implies g \\mid c_d = d!; \\qquad P(X) = d!\\binom{X}{d} \\implies g = d!"
            ],
            note: "At $k = d$, the induction proves $g \\mid d!$. Moreover, the binomial expansion makes sharpness transparent: setting $c_0 = \\dots = c_{d-1} = 0$ and $c_d = d!$ leaves $P(X) = d!\\binom{X}{d}$, every value of which is a multiple of $d!$.",
            tag: "we-10.27-alt-3",
            chips: [
              {
                text: "$g \\mid d!$, sharp at $d!\\binom{X}{d}$",
                tone: "green",
                tag: "we-10.27-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'To bound the GCD of all integer values of a degree-$d$ polynomial, apply $\\Delta^d$: the identity $\\sum_{j=0}^d (-1)^{d-j}\\binom{d}{j} P(j) = d!\\,a_d$ eliminates every lower coefficient in a single step.',
    pitfall:
      'Dropping the monic hypothesis breaks the bound $g \\mid d!$. For a general degree-$d$ integer-valued polynomial $P(X) = a_d X^d + \\dots$, Pólya’s Theorem gives $d!\\, a_d \\in \\mathbb{Z}$.\n\nThe sharp divisibility bound is therefore $g \\mid (d!\\, a_d)$ rather than $g \\mid d!$, as illustrated by $P(X) = 10X$ where $d = 1$ yet $g = 10 \\nmid 1!$.',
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
      'Consider $P(X) = X^4 + 1 \\in \\mathbb{Z}[X]$.\n(a) Prove that $P(X)$ is **irreducible in $\\mathbb{Q}[X]$**.\n(b) Prove that for **every** prime $p$, $P(X)$ is **reducible in $\\mathbb{F}_p[X]$** (showing that the mod-$p$ irreducibility test is sufficient, not necessary).',
    hint:
      'In (a), shift $X = Y + 1$ so Eisenstein’s Criterion applies at $p = 2$. In (b), check $p = 2$ directly, and for odd $p$ factor $X^4 + 1$ using a square root of $-1$, $2$, or $-2$ modulo $p$ via multiplicativity of the Legendre symbol.',
    keyIdea:
      'The constant term $1$ blocks direct Eisenstein on $X^4 + 1$, so testing the shift $X = Y + 1$ reveals Eisenstein at $p = 2$ and proves irreducibility over $\\mathbb{Q}$.\n\nLocally modulo an odd prime $p$, rewriting $X^4 + 1$ as three differences of squares shows that at least one of $-1, 2, -2$ is a quadratic residue by multiplicativity of the Legendre symbol.',
    steps: [
      {
        label: '1. Global Irreducibility via Shifted Eisenstein (p = 2)',
        whyMove:
          'Direct Eisenstein fails on $X^4 + 1$ because no prime divides the constant term $1$; test the invertible shift $X = Y + 1$ so the constant term becomes $1^4 + 1 = 2$ and every middle binomial coefficient becomes even.',
        lines: [
          {
            math: 'P(Y + 1) = (Y + 1)^4 + 1 = Y^4 + 4Y^3 + 6Y^2 + 4Y + 2',
            reason: 'Substitute $X = Y + 1$ and expand by the binomial theorem.',
          },
          {
            math: 'p = 2:\\quad 2 \\nmid 1, \\qquad 2 \\mid 4, 6, 4, 2, \\qquad 2^2 = 4 \\nmid 2',
            reason: 'Verify all three hypotheses of Eisenstein’s Criterion (Thm 10.15) at $p = 2$.',
          },
          {
            math: 'P(Y + 1) \\text{ irreducible in } \\mathbb{Q}[Y] \\implies X^4 + 1 \\text{ irreducible in } \\mathbb{Q}[X]',
            reason: 'Because $X \\mapsto Y + 1$ is an invertible substitution over $\\mathbb{Q}$, irreducibility transfers back to $X^4 + 1$.',
            highlight: true,
          },
        ],
        math: [
          'P(Y + 1) = (Y + 1)^4 + 1 = Y^4 + 4Y^3 + 6Y^2 + 4Y + 2',
        ],
        note: 'At $p = 2$, we have $2 \\nmid 1$, $2 \\mid 4, 6, 4, 2$, and $4 \\nmid 2$. By Theorem 10.15, $P(Y + 1)$ is irreducible in $\\mathbb{Q}[Y]$, so $X^4 + 1$ is irreducible in $\\mathbb{Q}[X]$.',
        isKeyManipulation: true,
        tag: 'we-10.28-eis',
        chips: [{ text: 'Eisenstein at p = 2 after +1 shift', tone: 'green', tag: 'we-10.28-eis' }],
      },
      {
        label: '2. Mod 2 Factorization',
        whyMove:
          'Handle the unique even prime $p = 2$ separately before invoking Legendre symbols, since characteristic $2$ drops all middle binomial coefficients of $(X + 1)^4$ immediately.',
        lines: [
          {
            math: '(X + 1)^4 = X^4 + 4X^3 + 6X^2 + 4X + 1 \\equiv X^4 + 1 \\pmod{2}',
            reason: 'All middle binomial coefficients $4, 6, 4$ are even and vanish in $\\mathbb{F}_2[X]$.',
          },
          {
            math: 'X^4 + 1 = (X + 1)^4 \\text{ in } \\mathbb{F}_2[X] \\implies \\text{reducible modulo } 2',
            reason: 'Over $\\mathbb{F}_2$, this congruence splits $X^4 + 1$ completely into four linear factors, certifying reducibility modulo $2$.',
            highlight: true,
          },
        ],
        math: [
          'X^4 + 1 \\equiv (X + 1)^4 \\pmod{2}',
        ],
        note: 'In characteristic $2$, expanding $(X + 1)^4$ drops all middle binomial coefficients modulo $2$, so $X^4 + 1$ splits completely into linear factors over $\\mathbb{F}_2$.',
        tag: 'we-10.28-mod2',
        chips: [{ text: 'p = 2: (X + 1)⁴', tone: 'ink', tag: 'we-10.28-mod2' }],
      },
      {
        label: '3. Three Quadratic Identities for Odd Primes p',
        whyMove:
          'Completing the square on $X^4 + 1$ in three different ways produces three candidate quadratic factorizations in $\\mathbb{F}_p[X]$, governed by whether $-1$, $2$, or $-2$ is a square modulo $p$.',
        lines: [
          {
            math: '-1 \\equiv a^2 \\pmod{p} \\implies X^4 + 1 = (X^2)^2 - (-1) \\equiv (X^2 - a)(X^2 + a) \\pmod{p}',
            reason: 'When $-1$ is a quadratic residue modulo $p$, $X^4 + 1$ splits as a difference of squares in $X^2$.',
          },
          {
            math: '2 \\equiv b^2 \\pmod{p} \\implies X^4 + 1 = (X^2 + 1)^2 - 2X^2 \\equiv (X^2 + bX + 1)(X^2 - bX + 1) \\pmod{p}',
            reason: 'Completing the square with $+2X^2$ splits $X^4 + 1$ into two quadratics whenever $2$ is a square modulo $p$.',
          },
          {
            math: '-2 \\equiv c^2 \\pmod{p} \\implies X^4 + 1 = (X^2 - 1)^2 - (-2)X^2 \\equiv (X^2 + cX - 1)(X^2 - cX - 1) \\pmod{p}',
            reason: 'Completing the square with $-2X^2$ splits $X^4 + 1$ whenever $-2$ is a square modulo $p$.',
            highlight: true,
          },
        ],
        math: [
          'X^4 + 1 = (X^2)^2 - (-1) = (X^2 + 1)^2 - 2X^2 = (X^2 - 1)^2 - (-2)X^2',
        ],
        note: 'If $-1 \\equiv a^2 \\pmod{p}$, then $X^4 + 1 \\equiv (X^2 - a)(X^2 + a)$. If $2 \\equiv b^2 \\pmod{p}$, then $X^4 + 1 \\equiv (X^2 + bX + 1)(X^2 - bX + 1)$. If $-2 \\equiv c^2 \\pmod{p}$, then $X^4 + 1 \\equiv (X^2 + cX - 1)(X^2 - cX - 1)$.',
        isKeyManipulation: true,
        tag: 'we-10.28-ids',
        chips: [{ text: 'Governed by −1, 2, −2 mod p', tone: 'blue', tag: 'we-10.28-ids' }],
      },
      {
        label: '4. Legendre Symbol Product Guarantees a Split Mod Every Odd p',
        whyMove:
          'Notice the three governing constants $-1, 2, -2$ satisfy $(-1) \\cdot 2 = -2$; complete multiplicativity of the Legendre symbol ensures that at least one of the three symbols must equal $+1$.',
        lines: [
          {
            math: 'p \\text{ odd prime} \\implies \\left(\\frac{-1}{p}\\right)\\left(\\frac{2}{p}\\right) = \\left(\\frac{-2}{p}\\right) \\in \\{+1, -1\\}',
            reason: 'Apply complete multiplicativity of the Legendre symbol (Thm 9.12(4)) since $p \\nmid 2$.',
          },
          {
            math: '\\left(\\frac{-1}{p}\\right) = \\left(\\frac{2}{p}\\right) = -1 \\implies \\left(\\frac{-2}{p}\\right) = (-1)(-1) = +1',
            reason: 'If both $-1$ and $2$ are quadratic nonresidues modulo $p$, their product $-2$ is necessarily a quadratic residue.',
          },
          {
            math: '\\forall p \\text{ prime}:\\; X^4 + 1 \\text{ is reducible in } \\mathbb{F}_p[X]',
            reason: 'Combining Step 2 ($p = 2$) with the three quadratic factorizations of Step 3 proves local reducibility modulo every prime $p$.',
            highlight: true,
          },
        ],
        math: [
          '\\left(\\frac{-1}{p}\\right)\\left(\\frac{2}{p}\\right) = \\left(\\frac{-2}{p}\\right) \\implies \\text{at least one of } -1, 2, -2 \\text{ is a QR mod } p',
        ],
        note: 'Because the product of two $-1$ values is $+1$, the three symbols cannot all equal $-1$. Consequently, at least one of $-1, 2, -2$ is a square modulo $p$, splitting $X^4 + 1$ into two quadratics in $\\mathbb{F}_p[X]$ for every odd prime $p$.',
        isKeyManipulation: true,
        tag: 'we-10.28-qr',
        chips: [{ text: 'Reducible mod every prime p', tone: 'gold', tag: 'we-10.28-qr' }],
      },
    ],
    takeaway:
      'Irreducibility modulo some prime $p$ (with $p \\nmid \\operatorname{lc}(P)$) implies irreducibility over $\\mathbb{Q}$, but the converse fails: both $X^4 + 1$ and $X^4 - 10X^2 + 1$ are irreducible in $\\mathbb{Q}[X]$ yet factor modulo every prime $p$.',
    pitfall:
      'Never conclude that $P \\in \\mathbb{Z}[X]$ is reducible over $\\mathbb{Q}$ merely because it factors modulo every prime $p$ or several small primes: the mod-$p$ irreducibility test works in one direction only.\n\nLikewise, ruling out rational roots of $X^4 + 1$ does not prove irreducibility over $\\mathbb{Q}$, because a degree-$4$ polynomial can still split into two quadratics.',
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
    hint:
      'Square $\\alpha = \\sqrt{2} + \\sqrt{3}$ twice to build a monic quartic $P(X) \\in \\mathbb{Z}[X]$ with roots $\\pm\\sqrt{2} \\pm \\sqrt{3}$. Rule out linear factors by Theorem 10.6, and check the three products $(X - \\alpha)(X - \\beta)$ to rule out rational quadratics.',
    keyIdea:
      'Squaring $\\alpha = \\sqrt{2} + \\sqrt{3}$ twice eliminates the radicals and produces the monic quartic $P(X) = X^4 - 10X^2 + 1$.\n\nRather than equating indeterminate quadratic coefficients, list all four roots $\\pm\\sqrt{2} \\pm \\sqrt{3}$. The Rational Root Theorem rules out linear factors, and checking the three pairings of $\\sqrt{2} + \\sqrt{3}$ with its conjugates rules out quadratic factors.',
    steps: [
      {
        label: '1. Construct a Monic Polynomial by Double Squaring',
        whyMove:
          'To clear two independent square roots $\\sqrt{2}$ and $\\sqrt{3}$ without leaving irrational cross-terms, square $\\alpha = \\sqrt{2} + \\sqrt{3}$ once to isolate the single radical $2\\sqrt{6}$, then square a second time to land in $\\mathbb{Z}[X]$.',
        lines: [
          {
            math: '\\alpha = \\sqrt{2} + \\sqrt{3} \\implies \\alpha^2 = 5 + 2\\sqrt{6} \\implies \\alpha^2 - 5 = 2\\sqrt{6}',
            reason: 'Square once and shift the rational part $5$ to the left so the remaining radical $2\\sqrt{6}$ stands alone.',
          },
          {
            math: '(\\alpha^2 - 5)^2 = 24 \\implies \\alpha^4 - 10\\alpha^2 + 1 = 0',
            reason: 'Square a second time to clear $\\sqrt{6}$ and obtain a monic degree-$4$ integer polynomial relation.',
          },
          {
            math: 'P(X) := X^4 - 10X^2 + 1 = (X - r_1)(X - r_2)(X - r_3)(X - r_4), \\qquad \\{r_1, r_2, r_3, r_4\\} = \\{\\pm\\sqrt{2} \\pm \\sqrt{3}\\}',
            reason: 'List all four complex roots explicitly by flipping the signs on $\\sqrt{2}$ and $\\sqrt{3}$ (both squaring steps remain valid).',
            highlight: true,
          },
        ],
        math: [
          '\\alpha^2 = 5 + 2\\sqrt{6} \\implies (\\alpha^2 - 5)^2 = 24 \\implies \\alpha^4 - 10\\alpha^2 + 1 = 0',
        ],
        note: 'Set $P(X) := X^4 - 10X^2 + 1 \\in \\mathbb{Z}[X]$, which is monic with $P(\\alpha) = 0$. Its four complex roots are $r_1 = \\sqrt{2}+\\sqrt{3}$, $r_2 = \\sqrt{2}-\\sqrt{3}$, $r_3 = -\\sqrt{2}+\\sqrt{3}$, and $r_4 = -\\sqrt{2}-\\sqrt{3}$.',
        isKeyManipulation: true,
        tag: 'we-10.29-poly',
        chips: [{ text: 'P(X) = X⁴ − 10X² + 1', tone: 'blue', tag: 'we-10.29-poly' }],
      },
      {
        label: '2. Rule Out Rational (Linear) Factors via RRT',
        whyMove:
          'Over $\\mathbb{Q}[X]$, a reducible quartic splits either as degree $1 + 3$ or as degree $2 + 2$; rule out the $1 + 3$ split first with the Monic Rational Root Theorem.',
        lines: [
          {
            math: 'P(X) = X^4 - 10X^2 + 1 \\text{ monic} \\xRightarrow{\\text{Thm 10.6(c)}} \\text{rational roots divide } 1 \\implies r \\in \\{1, -1\\}',
            reason: 'Apply Theorem 10.6(c) to restrict candidate rational roots to divisors of the constant term $1$.',
          },
          {
            math: 'P(1) = P(-1) = 1 - 10 + 1 = -8 \\neq 0 \\implies P \\text{ has no linear factor in } \\mathbb{Q}[X]',
            reason: 'Neither candidate vanishes, ruling out any degree-$1$ (and hence any degree-$3$) factor in $\\mathbb{Q}[X]$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Candidates: } \\pm 1 \\implies P(1) = P(-1) = 1 - 10 + 1 = -8 \\neq 0',
        ],
        note: 'Because $P$ is monic with constant term $1$, the only possible rational roots are $\\pm 1$, neither of which vanishes. Thus $P$ has no degree-$1$ factor in $\\mathbb{Q}[X]$.',
        tag: 'we-10.29-rrt',
        chips: [{ text: 'P(±1) = −8 ≠ 0', tone: 'ink', tag: 'we-10.29-rrt' }],
      },
      {
        label: '3. Rule Out Quadratic Factors via Conjugate Pairings',
        whyMove:
          'Because all four complex roots $r_1, r_2, r_3, r_4$ are known explicitly, unique factorization in $\\mathbb{C}[X]$ forces any monic quadratic factor in $\\mathbb{Q}[X]$ vanishing at $r_1 = \\sqrt{2} + \\sqrt{3}$ to pair $r_1$ with one of the three remaining conjugates.',
        lines: [
          {
            math: '(X - r_1)(X - r_2) = X^2 - 2\\sqrt{2}\\,X - 1 \\notin \\mathbb{Q}[X] \\qquad (r_2 = \\sqrt{2} - \\sqrt{3})',
            reason: 'Pairing $r_1$ with $r_2$ produces an irrational linear coefficient $-2\\sqrt{2}$.',
          },
          {
            math: '(X - r_1)(X - r_3) = X^2 - 2\\sqrt{3}\\,X + 1 \\notin \\mathbb{Q}[X] \\qquad (r_3 = -\\sqrt{2} + \\sqrt{3})',
            reason: 'Pairing $r_1$ with $r_3$ produces an irrational linear coefficient $-2\\sqrt{3}$.',
          },
          {
            math: '(X - r_1)(X - r_4) = X^2 - (5 + 2\\sqrt{6}) \\notin \\mathbb{Q}[X] \\qquad (r_4 = -\\sqrt{2} - \\sqrt{3})',
            reason: 'Pairing $r_1$ with $r_4 = -r_1$ produces an irrational constant term $-(5 + 2\\sqrt{6})$.',
          },
          {
            math: 'P(X) \\text{ irreducible in } \\mathbb{Q}[X] \\xRightarrow{\\text{Thm 10.18(c)}} m_\\alpha(X) = X^4 - 10X^2 + 1',
            reason: 'No monic quadratic factor belongs to $\\mathbb{Q}[X]$, certifying irreducibility and identifying $m_\\alpha = P$ by Theorem 10.18(c).',
            highlight: true,
          },
        ],
        math: [
          '(X - r_1)(X - r_2) = X^2 - 2\\sqrt{2}\\,X - 1 \\notin \\mathbb{Q}[X]',
          '(X - r_1)(X - r_3) = X^2 - 2\\sqrt{3}\\,X + 1 \\notin \\mathbb{Q}[X]',
          '(X - r_1)(X - r_4) = X^2 - (5 + 2\\sqrt{6}) \\notin \\mathbb{Q}[X]',
        ],
        note: 'Any monic quadratic factor in $\\mathbb{Q}[X]$ dividing $P$ and vanishing at $r_1$ must pair $r_1$ with one of $r_2, r_3, r_4$. Every pairing produces an irrational coefficient ($2\\sqrt{2}$, $2\\sqrt{3}$, or $2\\sqrt{6}$), so $P$ is irreducible over $\\mathbb{Q}$ and $m_\\alpha(X) = X^4 - 10X^2 + 1$ by Theorem 10.18(c).',
        isKeyManipulation: true,
        tag: 'we-10.29-pair',
        chips: [
          { text: 'All 3 pairings irrational', tone: 'green', tag: 'we-10.29-pair' },
          { text: 'deg(√2 + √3) = 4', tone: 'gold', tag: 'we-10.29-pair' },
        ],
      },
      {
        label: '4. Bonus: Local Reducibility Modulo Every Prime p',
        whyMove:
          'Mirroring WE 10.28 for $X^4 + 1$, rewrite $X^4 - 10X^2 + 1$ as three differences of squares controlled by $2$, $3$, and $6$ so Legendre multiplicativity forces a factorization modulo every prime $p \\ge 5$.',
        lines: [
          {
            math: 'p = 2:\\; X^4 - 10X^2 + 1 \\equiv (X + 1)^4 \\pmod{2}; \\qquad p = 3:\\; X^4 - 10X^2 + 1 \\equiv (X^2 + 1)^2 \\pmod{3}',
            reason: 'Verify the two small primes $p = 2, 3$ directly before applying Legendre symbols.',
          },
          {
            math: 'X^4 - 10X^2 + 1 = (X^2 - 1)^2 - 8X^2 = (X^2 + 1)^2 - 12X^2 = (X^2 - 5)^2 - 24',
            reason: 'Express $P(X)$ as three differences of squares whose radicands $8 = 4\\cdot 2$, $12 = 4\\cdot 3$, and $24 = 4\\cdot 6$ carry squarefree parts $2, 3, 6$.',
          },
          {
            math: 'p \\ge 5:\\; \\left(\\frac{2}{p}\\right)\\left(\\frac{3}{p}\\right) = \\left(\\frac{6}{p}\\right) \\implies \\text{at least one of } 2, 3, 6 \\text{ is a QR mod } p',
            reason: 'Since at least one of $8, 12, 24$ is a square modulo $p$, $P(X)$ splits into two quadratics in $\\mathbb{F}_p[X]$ for every prime $p$.',
            highlight: true,
          },
        ],
        math: [
          'X^4 - 10X^2 + 1 = (X^2 - 1)^2 - 8X^2 = (X^2 + 1)^2 - 12X^2 = (X^2 - 5)^2 - 24',
        ],
        note: 'Modulo $2$ we have $(X+1)^4$, and modulo $3$ we have $(X^2+1)^2$. For every prime $p \\ge 5$, at least one of $2, 3, 6$ is a quadratic residue modulo $p$, making one of $8 = 4\\cdot 2$, $12 = 4\\cdot 3$, or $24 = 4\\cdot 6$ a square modulo $p$, so $P$ factors modulo every prime $p$.',
        tag: 'we-10.29-local',
        chips: [{ text: 'One of 2, 3, 6 is always QR', tone: 'violet', tag: 'we-10.29-local' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Field-Extension Degree Tower [ℚ(√2 + √3) : ℚ] = 4",
        summary: "Prove $\\mathbb{Q}(\\sqrt{2} + \\sqrt{3}) = \\mathbb{Q}(\\sqrt{2}, \\sqrt{3})$ via $\\frac{1}{\\sqrt{2}+\\sqrt{3}} = \\sqrt{3} - \\sqrt{2}$ and compute the degree tower $[\\mathbb{Q}(\\sqrt{2}, \\sqrt{3}) : \\mathbb{Q}] = 2 \\cdot 2 = 4$, bypassing conjugate-pair checking.",
        steps: [
          {
            label: "1. Show ℚ(α) contains both √2 and √3 individually",
            whyMove:
              "Because $\\deg m_\\alpha = [\\mathbb{Q}(\\alpha) : \\mathbb{Q}]$, proving $\\mathbb{Q}(\\alpha) = \\mathbb{Q}(\\sqrt{2}, \\sqrt{3})$ lets the Tower Law determine the degree directly; rationalizing $1/\\alpha$ isolates $\\sqrt{3} - \\sqrt{2}$ in one step.",
            lines: [
              {
                math: "\\alpha = \\sqrt{2} + \\sqrt{3} \\implies \\alpha^{-1} = \\frac{1}{\\sqrt{3} + \\sqrt{2}} = \\sqrt{3} - \\sqrt{2} \\in \\mathbb{Q}(\\alpha)",
                reason: "Rationalize the denominator; because $\\mathbb{Q}(\\alpha)$ is a field and $\\alpha \\neq 0$, its reciprocal $\\alpha^{-1}$ lies in $\\mathbb{Q}(\\alpha)$."
              },
              {
                math: "\\sqrt{3} = \\frac{\\alpha + \\alpha^{-1}}{2} \\in \\mathbb{Q}(\\alpha), \\qquad \\sqrt{2} = \\frac{\\alpha - \\alpha^{-1}}{2} \\in \\mathbb{Q}(\\alpha)",
                reason: "Add and subtract $\\alpha$ and $\\alpha^{-1}$ to recover both radicals inside $\\mathbb{Q}(\\alpha)$."
              },
              {
                math: "\\mathbb{Q}(\\sqrt{2}, \\sqrt{3}) \\subseteq \\mathbb{Q}(\\alpha) \\subseteq \\mathbb{Q}(\\sqrt{2}, \\sqrt{3}) \\implies \\mathbb{Q}(\\alpha) = \\mathbb{Q}(\\sqrt{2}, \\sqrt{3})",
                reason: "Combine with the obvious containment $\\alpha = \\sqrt{2} + \\sqrt{3} \\in \\mathbb{Q}(\\sqrt{2}, \\sqrt{3})$ to prove field equality.",
                highlight: true
              }
            ],
            math: [
              "\\alpha = \\sqrt{2} + \\sqrt{3} \\implies \\frac{1}{\\alpha} = \\sqrt{3} - \\sqrt{2} \\in \\mathbb{Q}(\\alpha)",
              "\\sqrt{3} = \\frac{\\alpha + \\alpha^{-1}}{2} \\in \\mathbb{Q}(\\alpha), \\qquad \\sqrt{2} = \\frac{\\alpha - \\alpha^{-1}}{2} \\in \\mathbb{Q}(\\alpha)"
            ],
            note: "Rationalizing $1/(\\sqrt{2} + \\sqrt{3}) = \\sqrt{3} - \\sqrt{2}$ shows that both $\\sqrt{2}$ and $\\sqrt{3}$ can be written as rational combinations of $\\alpha$ and $\\alpha^{-1}$ (which is itself a polynomial in $\\alpha$). Therefore $\\mathbb{Q}(\\alpha) = \\mathbb{Q}(\\sqrt{2}, \\sqrt{3})$.",
            isKeyManipulation: true,
            tag: "we-10.29-alt-1",
            chips: [
              {
                text: "$\\mathbb{Q}(\\alpha) = \\mathbb{Q}(\\sqrt{2}, \\sqrt{3})$",
                tone: "blue",
                tag: "we-10.29-alt-1"
              }
            ]
          },
          {
            label: "2. Prove √3 ∉ ℚ(√2) to lock tower degree 4",
            whyMove:
              "Because $[\\mathbb{Q}(\\sqrt{2}) : \\mathbb{Q}] = 2$ and $\\sqrt{3}$ vanishes at $X^2 - 3$, checking $\\sqrt{3} \\notin \\mathbb{Q}(\\sqrt{2})$ fixes the top extension degree at $2$ and locks the total tower degree at $2 \\cdot 2 = 4$.",
            lines: [
              {
                math: "\\sqrt{3} = a + b\\sqrt{2}\\; (a, b \\in \\mathbb{Q}) \\implies 3 = (a^2 + 2b^2) + 2ab\\sqrt{2}",
                reason: "Assume for contradiction that $\\sqrt{3} \\in \\mathbb{Q}(\\sqrt{2})$ and square both sides."
              },
              {
                math: "\\sqrt{2} \\notin \\mathbb{Q} \\implies 2ab = 0 \\implies a = 0 \\;(\\sqrt{3/2} \\in \\mathbb{Q},\\; \\bot) \\text{ or } b = 0 \\;(\\sqrt{3} \\in \\mathbb{Q},\\; \\bot)",
                reason: "Irrationality of $\\sqrt{2}$ forces $ab = 0$, and both branches contradict irrationality of $\\sqrt{3}$ or $\\sqrt{3/2}$."
              },
              {
                math: "[\\mathbb{Q}(\\sqrt{2}, \\sqrt{3}) : \\mathbb{Q}] = [\\mathbb{Q}(\\sqrt{2}, \\sqrt{3}) : \\mathbb{Q}(\\sqrt{2})] \\cdot [\\mathbb{Q}(\\sqrt{2}) : \\mathbb{Q}] = 2 \\cdot 2 = 4",
                reason: "Apply the Tower Law to conclude that $\\mathbb{Q}(\\alpha)$ has exact degree $4$ over $\\mathbb{Q}$.",
                highlight: true
              }
            ],
            math: [
              "\\sqrt{3} = a + b\\sqrt{2} \\;(a, b \\in \\mathbb{Q}) \\implies 3 = (a^2 + 2b^2) + 2ab\\sqrt{2} \\implies ab = 0 \\;(\\text{contradiction})"
            ],
            note: "If $\\sqrt{3} = a + b\\sqrt{2}$ with $a, b \\in \\mathbb{Q}$, squaring forces $ab = 0$ (since $\\sqrt{2} \\notin \\mathbb{Q}$). Yet $b = 0$ implies $\\sqrt{3} \\in \\mathbb{Q}$ and $a = 0$ implies $\\sqrt{3/2} \\in \\mathbb{Q}$, both false. Hence $[\\mathbb{Q}(\\sqrt{2}, \\sqrt{3}) : \\mathbb{Q}(\\sqrt{2})] = 2$.",
            tag: "we-10.29-alt-2",
            chips: [
              {
                text: "$[\\mathbb{Q}(\\sqrt{2}, \\sqrt{3}) : \\mathbb{Q}] = 4$",
                tone: "gold",
                tag: "we-10.29-alt-2"
              }
            ]
          },
          {
            label: "3. Degree 4 forces the monic quartic X⁴ − 10X² + 1 to be irreducible",
            lines: [
              {
                math: "m_\\alpha(X) \\mid (X^4 - 10X^2 + 1) \\text{ in } \\mathbb{Q}[X], \\qquad \\deg m_\\alpha = [\\mathbb{Q}(\\alpha) : \\mathbb{Q}] = 4",
                reason: "By Theorem 10.18(b), the minimal polynomial divides every rational polynomial vanishing at $\\alpha$ and has degree $4$."
              },
              {
                math: "m_\\alpha(X) \\text{ and } X^4 - 10X^2 + 1 \\text{ both monic of degree } 4 \\implies m_\\alpha(X) = X^4 - 10X^2 + 1",
                reason: "Two monic polynomials of equal degree where one divides the other must coincide, certifying irreducibility over $\\mathbb{Q}$.",
                highlight: true
              }
            ],
            math: [
              "\\deg m_\\alpha = [\\mathbb{Q}(\\alpha) : \\mathbb{Q}] = 4 \\implies m_\\alpha(X) = X^4 - 10X^2 + 1 \\text{ is irreducible over } \\mathbb{Q}"
            ],
            note: "Because $m_\\alpha(X)$ divides the monic quartic $X^4 - 10X^2 + 1$ and already has degree $4$, they must coincide, proving irreducibility over $\\mathbb{Q}$ without checking any factor degrees by hand.",
            tag: "we-10.29-alt-3",
            chips: [
              {
                text: "$\\deg m_\\alpha = 4 \\implies$ irreducible",
                tone: "green",
                tag: "we-10.29-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'For a degree-$4$ polynomial whose complex roots are known explicitly, checking the three conjugate pairings of one root is cleaner and less error-prone than expanding indeterminate quadratic factors.',
    pitfall:
      'Finding a monic integer polynomial $P(X) = X^4 - 10X^2 + 1$ with $P(\\sqrt{2} + \\sqrt{3}) = 0$ and checking $P(\\pm 1) \\neq 0$ does not yet certify $m_\\alpha = P$.\n\nAt degree $4$, you must also rule out a product of two irreducible quadratics in $\\mathbb{Q}[X]$. As $X^4 + 4$ shows, having no rational roots is not enough once $\\deg P \\ge 4$.',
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
    hint:
      'Assign $2k$ distinct primes $q_j$ to the offsets $j \\in \\{\\pm 1, \\dots, \\pm k\\}$ and require $x \\equiv -j \\pmod{q_j^2}$ via CRT. How big must each $q_j$ be chosen so that $\\gcd(x, \\prod q_j^2) = 1$ holds and Dirichlet’s Theorem supplies a prime $p$?',
    keyIdea:
      'Wanting $2k$ flanking neighbors $p + j$ divisible by prime squares points to assigning a distinct prime $q_j$ to each offset via CRT ($x \\equiv -j \\pmod{q_j^2}$); to lift $x$ to a prime $p$ via Dirichlet’s Theorem, the crucial safeguard is choosing every $q_j > k$ so that $q_j \\nmid j$ and $\\gcd(a, M) = 1$ holds automatically.',
    steps: [
      {
        label: '1. Pick 2k Distinct Primes Strictly Greater than k',
        whyMove:
          'We will enforce $q_j^2 \\mid (x + j)$ by CRT and then extract a prime $p \\equiv a \\pmod{M}$ via Dirichlet’s Theorem; choosing every prime $q_j > k$ up front guarantees $q_j \\nmid j$, which makes $\\gcd(a, M) = 1$ hold cleanly later.',
        lines: [
          {
            math: 'j \\in \\{-k, \\dots, -1, 1, \\dots, k\\} \\qquad (2k \\text{ nonzero flanking offsets})',
            reason: 'Index the $2k$ nonzero flanking offsets around the target prime $p$.',
          },
          {
            math: '\\text{Choose pairwise distinct primes } \\{q_j : 1 \\le |j| \\le k\\} \\text{ with } q_j > k \\ge |j| > 0',
            reason: 'Infinitude of primes supplies $2k$ distinct primes exceeding $k$, guaranteeing $q_j \\nmid j$ for every offset $j$.',
            highlight: true,
          },
        ],
        math: [
          '\\{q_j : j \\in \\{\\pm 1, \\dots, \\pm k\\}\\} \\text{ distinct primes with } q_j > k',
        ],
        note: 'Selecting $q_j > k$ ensures that $q_j \\nmid j$ for every nonzero offset $j \\in \\{\\pm 1, \\dots, \\pm k\\}$, which is exactly what guarantees coprimality when we invoke Dirichlet’s Theorem in Step 3.',
        isKeyManipulation: true,
        tag: 'we-10.30-pick',
        chips: [{ text: 'Guard: qⱼ > k ≥ |j|', tone: 'blue', tag: 'we-10.30-pick' }],
      },
      {
        label: '2. Assemble the Simultaneous CRT Congruence',
        whyMove:
          'Assign each offset $j \\in \\{\\pm 1, \\dots, \\pm k\\}$ its own prime-square modulus $q_j^2$ so the $2k$ moduli are pairwise coprime and CRT collapses all $2k$ divisibility constraints into one arithmetic progression.',
        lines: [
          {
            math: 'x \\equiv -j \\pmod{q_j^2} \\qquad (1 \\le |j| \\le k)',
            reason: 'Translate the divisibility requirement $q_j^2 \\mid (x + j)$ into a congruence on $x$ for each offset $j$.',
          },
          {
            math: 'M := \\prod_{1 \\le |j| \\le k} q_j^2, \\quad \\gcd\\bigl(q_{j_1}^2, q_{j_2}^2\\bigr) = 1 \\; (j_1 \\neq j_2) \\xRightarrow{\\text{Thm 4.7}} \\exists!\\, a \\bmod M \\text{ solving all } 2k \\text{ congruences}',
            reason: 'By the Chinese Remainder Theorem (Thm 4.7), the system is equivalent to a single residue class $x \\equiv a \\pmod{M}$.',
            highlight: true,
          },
        ],
        math: [
          'M := \\prod_{1 \\le |j| \\le k} q_j^2, \\qquad x \\equiv -j \\pmod{q_j^2} \\; (j = \\pm 1, \\dots, \\pm k) \\implies x \\equiv a \\pmod{M}',
        ],
        note: 'Because the $2k$ moduli $q_j^2$ are powers of distinct primes and hence pairwise coprime, CRT yields a unique residue class $a \\bmod M$ satisfying $q_j^2 \\mid (x + j)$ for all $2k$ offsets.',
        tag: 'we-10.30-crt',
        chips: [{ text: 'qⱼ² | (x + j) for ±1,…,±k', tone: 'violet', tag: 'we-10.30-crt' }],
      },
      {
        label: '3. Verify gcd(a, M) = 1 and Invoke Dirichlet',
        whyMove:
          'Before invoking Dirichlet’s Theorem on the residue class $a \\bmod M$, verify its mandatory coprimality hypothesis $\\gcd(a, M) = 1$ prime by prime using the guard $q_j > k$ from Step 1.',
        lines: [
          {
            math: '\\forall\\, 1 \\le |j| \\le k:\\; a \\equiv -j \\pmod{q_j^2} \\implies a \\equiv -j \\pmod{q_j}',
            reason: 'Reduce the CRT congruence modulo each prime factor $q_j$ of $M$.',
          },
          {
            math: '1 \\le |j| \\le k < q_j \\implies q_j \\nmid (-j) \\implies q_j \\nmid a \\implies \\gcd(a, M) = 1',
            reason: 'Because no prime divisor $q_j$ of $M$ divides $a$, $a$ and $M$ share no common prime factor.',
          },
          {
            math: '\\gcd(a, M) = 1 \\xRightarrow{\\text{Thm 2.17}} \\exists \\text{ infinitely many primes } p \\equiv a \\pmod{M}',
            reason: 'Dirichlet’s Theorem on primes in arithmetic progressions (Thm 2.17) supplies infinitely many primes in the CRT class $a \\bmod M$.',
            highlight: true,
          },
        ],
        math: [
          'a \\equiv -j \\pmod{q_j} \\text{ and } 1 \\le |j| \\le k < q_j \\implies q_j \\nmid a \\implies \\gcd(a, M) = 1',
        ],
        note: 'Since no prime divisor $q_j$ of $M$ divides $a$, we have $\\gcd(a, M) = 1$, so Dirichlet’s Theorem on primes in arithmetic progressions supplies infinitely many primes $p \\equiv a \\pmod{M}$.',
        isKeyManipulation: true,
        tag: 'we-10.30-dir',
        chips: [{ text: '$\\gcd(a, M) = 1 \\implies$ Dirichlet applies', tone: 'green', tag: 'we-10.30-dir' }],
      },
      {
        label: '4. Choose Prime p > M to Keep Every Neighbor Positive',
        lines: [
          {
            math: '\\text{Pick a prime } p \\equiv a \\pmod{M} \\text{ with } p > M',
            reason: 'Choosing $p > M$ is possible because Dirichlet supplies infinitely many primes congruent to $a \\pmod{M}$.',
          },
          {
            math: '\\forall\\, 1 \\le |j| \\le k:\\; q_j^2 \\mid (p + j) \\quad \\text{and} \\quad p + j > M - k > q_j^2 \\ge 4',
            reason: 'Since $2k \\ge 2$ distinct primes exceed $k$, $M \\ge (k + 1)^2 q_j^2 \\ge 4 q_j^2 > q_j^2 + k$, so every flanking integer $p + j$ is positive, divisible by $q_j^2$, and strictly larger than $q_j^2$ (hence composite).',
            highlight: true,
          },
        ],
        math: [
          'p > M \\implies p + j > M - k > q_j^2 \\ge 4 \\quad \\text{and} \\quad q_j^2 \\mid (p + j)',
        ],
        note: 'Choosing any such prime $p > M$ ensures that all $2k$ neighbors $p - k, \\dots, p - 1, p + 1, \\dots, p + k$ are positive integers divisible by prime squares $q_j^2$ (and strictly larger than $q_j^2$).',
        tag: 'we-10.30-lift',
        chips: [{ text: 'Isolated prime p constructed', tone: 'gold', tag: 'we-10.30-lift' }],
      },
    ],
    takeaway:
      'In a CRT + Dirichlet construction, pick the auxiliary primes strictly larger than the maximum offset $|j|$: this guarantees $\\gcd(a, M) = 1$ with no extra casework.',
    pitfall:
      'Omitting the guard $q_j > k$ can break Dirichlet’s coprimality hypothesis $\\gcd(a, M) = 1$. If some prime divides its own offset, such as $q_2 = 2$ at $j = 2$, then $a \\equiv -2 \\equiv 0 \\pmod{2}$ forces $2 \\mid \\gcd(a, M)$, leaving no primes above $2$ in $a + tM$.\n\nAlso remember to pick $p > M$ so that every flanking neighbor $p - j$ stays positive.',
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
    hint:
      'Pick $km$ distinct primes strictly greater than $B$ and group them into $k$ disjoint products $M_1, \\dots, M_k$ of $m$ primes each. Solve $x \\equiv -i \\pmod{M_i}$ by CRT, and lift $x$ large enough so each $x + i$ strictly exceeds $M_i$.',
    keyIdea:
      'Whenever a problem asks for $k$ consecutive integers to each carry $m$ distinct prime factors exceeding $B$, budgeting $km$ distinct primes above $B$ into $k$ disjoint pools makes the bucket products $M_1, \\dots, M_k$ pairwise coprime for CRT; lifting $x > \\max_i M_i$ then guarantees compositeness even when $m = 1$.',
    steps: [
      {
        label: '1. Allocate km Distinct Primes Strictly Greater than B',
        whyMove:
          'To guarantee $m$ distinct prime factors exceeding $B$ for each of $k$ consecutive integers without creating CRT conflicts, budget $km$ pairwise distinct primes above $B$ upfront and sort them into $k$ disjoint buckets.',
        lines: [
          {
            math: '\\text{Select } km \\text{ pairwise distinct primes } q_{i,r} > B \\qquad (1 \\le i \\le k,\\; 1 \\le r \\le m)',
            reason: 'Infinitude of primes allows selecting $km$ distinct primes all strictly above the threshold $B$.',
          },
          {
            math: '\\{q_{i_1,1}, \\dots, q_{i_1,m}\\} \\cap \\{q_{i_2,1}, \\dots, q_{i_2,m}\\} = \\emptyset \\qquad (1 \\le i_1 < i_2 \\le k)',
            reason: 'Partition the $km$ primes into $k$ disjoint pools of size $m$, one pool reserved for each consecutive integer $x + i$.',
            highlight: true,
          },
        ],
        math: [
          'q_{i,r} > B \\quad (1 \\le i \\le k,\\; 1 \\le r \\le m) \\text{ pairwise distinct}',
        ],
        note: 'Because there are infinitely many primes, we may select $km$ distinct primes strictly greater than $B$ and partition them into $k$ disjoint pools of size $m$.',
        tag: 'we-10.31-pool',
        chips: [{ text: 'km distinct primes > B', tone: 'blue', tag: 'we-10.31-pool' }],
      },
      {
        label: '2. Form Pairwise Coprime Bucket Moduli Mᵢ',
        whyMove:
          'Collapse the $m$ prime requirements for $x + i$ into one product modulus $M_i$; disjointness of the prime pools makes the resulting $k$ moduli pairwise coprime for CRT.',
        lines: [
          {
            math: 'M_i := \\prod_{r=1}^{m} q_{i,r} \\qquad (1 \\le i \\le k)',
            reason: 'Define the $i$-th bucket modulus as the product of the $m$ distinct primes assigned to $x + i$.',
          },
          {
            math: '\\gcd(M_{i_1}, M_{i_2}) = 1 \\qquad (1 \\le i_1 < i_2 \\le k)',
            reason: 'Because the $k$ prime pools are pairwise disjoint, no prime divides two distinct bucket products, so $M_1, \\dots, M_k$ are pairwise coprime.',
            highlight: true,
          },
        ],
        math: [
          'M_i := \\prod_{r=1}^{m} q_{i,r} \\quad (1 \\le i \\le k) \\implies \\gcd(M_{i_1}, M_{i_2}) = 1 \\; (i_1 \\neq i_2)',
        ],
        note: 'Because the $k$ prime pools are pairwise disjoint, no prime divides two distinct products $M_{i_1}$ and $M_{i_2}$, making the moduli $M_1, \\dots, M_k$ pairwise coprime.',
        isKeyManipulation: true,
        tag: 'we-10.31-mod',
        chips: [{ text: '$\\gcd(M_{i_1}, M_{i_2}) = 1$', tone: 'violet', tag: 'we-10.31-mod' }],
      },
      {
        label: '3. Solve CRT and Lift x > max Mᵢ',
        whyMove:
          'Solve $x \\equiv -i \\pmod{M_i}$ by CRT, then lift $x$ above $\\max_i M_i$; this lifting step is essential when $m = 1$, because otherwise the minimal positive CRT solution could leave $x + i = q_{i,1}$ prime rather than composite.',
        lines: [
          {
            math: 'x \\equiv -i \\pmod{M_i} \\; (1 \\le i \\le k) \\xRightarrow{\\text{Thm 4.7}} \\exists\\text{ unique residue class } x \\equiv x_0 \\pmod{\\prod_{i=1}^k M_i}',
            reason: 'Apply the Chinese Remainder Theorem (Thm 4.7) to obtain infinitely many positive solutions $x$ in one residue class modulo $\\prod_{i=1}^k M_i$.',
          },
          {
            math: '\\text{Pick } x \\equiv x_0 \\pmod{\\prod_{i=1}^k M_i} \\text{ with } x > \\max_{1 \\le i \\le k} M_i \\implies x + i > M_i \\ge q_{i,1}',
            reason: 'Lifting $x$ past every bucket modulus ensures each $x + i$ strictly exceeds every prime dividing it.',
          },
          {
            math: '\\forall i \\in \\{1, \\dots, k\\}:\\; M_i \\mid (x + i) \\text{ and } x + i > M_i \\implies x + i \\text{ is composite with } \\ge m \\text{ prime factors } > B',
            reason: 'Each consecutive integer $x + i$ is a proper multiple of $M_i$ (composite even when $m = 1$) and inherits all $m$ primes $q_{i,r} > B$.',
            highlight: true,
          },
        ],
        math: [
          'x \\equiv -i \\pmod{M_i} \\; (1 \\le i \\le k) \\implies M_i \\mid (x + i), \\quad x > \\max_{1 \\le i \\le k} M_i',
        ],
        note: 'By CRT there are infinitely many positive solutions $x \\equiv x_0 \\pmod{\\prod_{i=1}^k M_i}$. Taking $x > \\max_i M_i$ ensures each $x + i > M_i \\ge q_{i,1}$ strictly exceeds every prime in its bucket, so $x + i$ is composite (even when $m = 1$) and divisible by all $m$ primes $q_{i,1}, \\dots, q_{i,m} > B$.',
        isKeyManipulation: true,
        tag: 'we-10.31-crt',
        chips: [
          { text: '≥ m prime factors > B', tone: 'green', tag: 'we-10.31-crt' },
          { text: 'x > max Mᵢ ⇒ composite even for m=1', tone: 'gold', tag: 'we-10.31-crt' },
        ],
      },
    ],
    takeaway:
      'To force $k$ consecutive integers to each possess $m$ distinct prime factors, allocate $km$ distinct primes into $k$ disjoint buckets so that CRT pairwise coprimality is automatic, then lift $x$ above every bucket modulus to guarantee compositeness.',
    pitfall:
      'Two easy oversights: (1) reusing a prime $q > B$ in two different buckets destroys pairwise coprimality of $M_1, \\dots, M_k$ and breaks CRT; and (2) forgetting to lift $x > \\max_i M_i$ fails when $m = 1$, because the minimal positive CRT solution could yield $x + i = q_{i,1}$, which is prime rather than composite.',
    relations: [
      { kind: 'requires', target: '10/thm-10.22' },
      { kind: 'motivates', target: '10/l3.2' },
      { kind: 'motivates', target: '10/l3.5' },
    ],
  },
];
