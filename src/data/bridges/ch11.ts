import type { ProofItemData } from '../types';

export const CH11_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-11.0',
    chapter: 11,
    badge: 'Bridge 11.0',
    title: 'Five Standard Methods for Nonlinear Diophantine Equations',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 11.1 & Thm 11.7',
    statement:
      'When facing a nonlinear Diophantine equation such as $x^2 + y^2 - 8z = 6$ or $xy + 3x - 2y = 11$, it helps to test methods in order from cheapest to heaviest: modular obstructions, factoring, bounding, parametric families, and descent.',
    keyIdea:
      'Check small moduli ($2, 3, 4, 8, 9$) first to see if solutions are blocked; next try factoring or completing the square, then bounding via symmetry ordering, and only then move to coprime power splitting, Pell equations, or descent.',
    whyItWorks:
      'Small-modulus checks take a few seconds and rule out many impossible equations right away. Factoring $(ax + b)(cy + d) = K$ reduces an infinite search to the finite divisor list of $K$, and ordering symmetric variables $a \\le b \\le c$ bounds the smallest unknown.',
    steps: [
      {
        label: '1. Modular obstructions (check mod 4, 8, and 9 first)',
        math: [
          'x^2 \\bmod 4 \\in \\{0, 1\\}, \\quad x^2 \\bmod 8 \\in \\{0, 1, 4\\}, \\quad x^3 \\bmod 9 \\in \\{-1, 0, 1\\}',
        ],
        note: 'Squares are congruent only to $0$ or $1 \\pmod{4}$ and $0, 1,$ or $4 \\pmod{8}$, while cubes are congruent only to $-1, 0,$ or $1 \\pmod{9}$. Checking these residues first settles many impossibility problems with almost no algebra.',
        isKeyManipulation: true,
        tag: 'b110-mod',
        chips: [{ text: 'Squares mod $4, 8$; cubes mod $9$', tone: 'blue', tag: 'b110-mod' }],
      },
      {
        label: '2. Factoring and Simon’s Favorite Factoring Trick (SFFT)',
        math: [
          'xy + ax + by = c \\iff (x + b)(y + a) = c + ab; \\qquad x^2 + px + q = y^2 \\iff (2x + p)^2 - 4y^2 = p^2 - 4q',
        ],
        note: 'Adding $ab$ to both sides turns $xy + ax + by = c$ into $(x + b)(y + a) = c + ab$. When the leading coefficient $A$ is not $1$ in $Axy + Bx + Cy = D$, first multiply through by $A$ to obtain $(Ax + C)(Ay + B) = AD + BC$, then keep only the divisors congruent to $C \\pmod{A}$.\n\nFor quadratics of the form $x^2 + px + q = y^2$, multiplying by $4$ avoids fractions when completing the square. This produces the difference of squares $(2x + p - 2y)(2x + p + 2y) = p^2 - 4q$, reducing the problem to a finite divisor check.',
        isKeyManipulation: true,
        tag: 'b110-sfft',
        chips: [{ text: 'Complete the square to get $(U-V)(U+V) = K$', tone: 'gold', tag: 'b110-sfft' }],
      },
      {
        label: '3. Symmetry ordering and bounding the smallest variable',
        math: [
          '1 \\le a < b < c,\\; \\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} = 1 \\implies a \\ge 2 \\; (a=1 \\text{ makes sum } > 1),\\; \\frac{3}{a} > 1 \\implies a < 3 \\implies a = 2',
        ],
        note: 'When an equation is symmetric in positive integers, assume $a \\le b \\le c$ without loss of generality. Replacing the larger variables by $a$ produces an upper bound on $a$, reducing the equation to finitely many cases.',
        tag: 'b110-bnd',
        chips: [{ text: 'Assume $a \\le b \\le c$ to bound $a$', tone: 'violet', tag: 'b110-bnd' }],
      },
      {
        label: '4. Coprime powers, Pell families, and descent',
        math: [
          '\\gcd(u, v) = 1,\\; u, v > 0,\\; uv = w^2 \\implies u = s^2,\\; v = t^2; \\qquad x^2 - dy^2 = 1 \\implies \\text{Pell family}',
        ],
        note: 'When an equation has infinitely many solutions, look for Pythagorean or Pell parameterizations; when proving no positive solutions exist (or forcing a ratio $k$ to be a square), use Fermat’s infinite descent or Vieta jumping.',
        tag: 'b110-adv',
        chips: [{ text: 'Coprime squares, Pell, and descent', tone: 'green', tag: 'b110-adv' }],
      },
    ],
    takeaway:
      'Test Diophantine tools in order: small moduli ($4, 8, 9$), factoring or completing the square, bounding via $a \\le b \\le c$, and then coprime power splitting, Pell equations, or descent.',
    pitfall:
      'Forgetting negative divisor pairs when solving $(x + b)(y + a) = K$ over $\\mathbb{Z}$ (every positive divisor pair $(u, v)$ also has the sign-flipped pair $(-u, -v)$), or omitting the residue filter $u \\equiv C \\pmod{A}$ after multiplying a non-monic equation $Axy + Bx + Cy = D$ by $A$.',
    relations: [
      { kind: 'appliesTo', target: '11/l1.5' },
      { kind: 'motivates', target: '11/lem-11.6' },
      { kind: 'motivates', target: '11/thm-11.1' },
      { kind: 'motivates', target: '11/thm-11.14' },
      { kind: 'motivates', target: '11/thm-11.7' },
    ],
  },
  {
    id: 'bridge-11.1',
    chapter: 11,
    badge: 'Bridge 11.1',
    title: 'How Vieta Jumping Works (Before IMO 1988 P6)',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 11.11 (IMO 1988 P6)',
    statement:
      '**Vieta Jumping** (root flipping) applies whenever a symmetric Diophantine equation is quadratic in $x$ for a fixed value of $y$. Viewing $x$ as one root of a monic quadratic produces a second integer root $z$, letting you descend from a minimal solution $(x, y)$ to a boundary case.',
    keyIdea:
      'Fix the smaller coordinate $y$ and rewrite the equation as a monic quadratic $t^2 - Bt + C = 0$ with root $x$. Vieta’s sum $x + z = B$ ensures the second root $z$ is an integer, while Vieta’s product $xz = C$ controls the sign of $z$ and forces $z < x$.',
    whyItWorks:
      'You never need the quadratic formula or radicals: because $x$ is already an integer, $z = B - x$ is also an integer, and $z = C / x$ lets you compare $z$ against $x$ using simple inequalities.',
    steps: [
      {
        label: '1. Rewrite as a monic quadratic in the larger variable',
        math: [
          'a^2 + b^2 = k(ab + 1) \\quad\\xrightarrow{\\text{fix } y = b}\\quad t^2 - (ky)\\, t + (y^2 - k) = 0 \\quad (\\text{roots } x,\\; z)',
        ],
        note: 'Choose a solution $(x, y) \\in \\mathbb{Z}_{\\ge 0}^2 \\setminus \\{(0, 0)\\}$ minimizing $x + y$ with $x \\ge y$, and hold $y$ fixed. The equation becomes a monic quadratic in $t$ with one known integer root $x$ and a second root $z$.',
        isKeyManipulation: true,
        tag: 'b111-quad',
        chips: [{ text: '$t^2 - (ky)t + (y^2 - k) = 0$', tone: 'blue', tag: 'b111-quad' }],
      },
      {
        label: '2. Vieta’s sum gives integrality: z ∈ ℤ',
        math: [
          'x + z = ky \\implies z = ky - x \\in \\mathbb{Z}',
        ],
        note: 'Because $k, y,$ and $x$ are integers, the sum of roots gives $z = ky - x \\in \\mathbb{Z}$ directly, with no discriminant or radical calculations required.',
        tag: 'b111-sum',
        chips: [{ text: '$z = ky - x \\implies z \\in \\mathbb{Z}$', tone: 'gold', tag: 'b111-sum' }],
      },
      {
        label: '3. Ruling out z < 0 by substituting back into the equation',
        math: [
          'z < 0 \\implies z^2 + y^2 = k(zy + 1) \\le 0 \\text{ when } y \\ge 1 \\quad (\\text{contradiction, since LHS } > 0)',
        ],
        note: 'To show $z \\ge 0$, assume $z \\le -1$ and substitute into $z^2 + y^2 = k(zy + 1)$. Whenever $y \\ge 1$, we have $zy + 1 \\le -y + 1 \\le 0$, so the right-hand side is non-positive while $z^2 + y^2 > 0$. This contradiction forces $z \\ge 0$.',
        isKeyManipulation: true,
        tag: 'b111-pos',
        chips: [{ text: 'Sign contradiction forces $z \\ge 0$', tone: 'violet', tag: 'b111-pos' }],
      },
      {
        label: '4. Vieta’s product forces descent until y = 0',
        math: [
          'y \\ge 1:\\; z = \\frac{y^2 - k}{x} < \\frac{y^2}{x} \\le \\frac{x^2}{x} = x \\implies z + y < x + y \\; (\\text{contradicts minimality}) \\implies y = 0 \\implies x^2 = k',
        ],
        note: 'Whenever $y \\ge 1$, Step 3 keeps $(z, y) \\in \\mathbb{Z}_{\\ge 0}^2 \\setminus \\{(0, 0)\\}$ while Vieta’s product forces $z < x$, giving a strictly smaller sum $z + y < x + y$ and contradicting minimality of $(x, y)$. Hence $y = 0$ (where $z = -x < 0$ leaves the domain), reducing the equation directly to $x^2 = k$.',
        tag: 'b111-desc',
        chips: [{ text: 'Descent terminates at $y = 0 \\implies k = x^2$', tone: 'green', tag: 'b111-desc' }],
      },
    ],
    takeaway:
      'Standard Vieta jumping workflow: allow zeros in the solution set and take minimal $x + y$ ($x \\ge y$), use Vieta’s sum for $z \\in \\mathbb{Z}$, rule out $z < 0$ via the original equation, and use Vieta’s product to force $z < x$ until $y = 0$.',
    pitfall:
      'Forgetting to enlarge the domain from $\\mathbb{Z}_{>0}^2$ to $\\mathbb{Z}_{\\ge 0}^2 \\setminus \\{(0, 0)\\}$ (or forgetting to handle $z = 0$ separately when staying in $\\mathbb{Z}_{>0}^2$); allowing $0$ turns the stopping condition directly into $y = 0 \\implies k = x^2$.',
    relations: [
      { kind: 'motivates', target: '11/thm-11.11' },
      { kind: 'motivates', target: '11/thm-11.9' },
    ],
  },
];
