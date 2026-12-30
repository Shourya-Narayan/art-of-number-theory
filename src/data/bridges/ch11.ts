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
      'Small-modulus checks take a few seconds and rule out many impossible equations right away. Factoring $(x + b)(y + a) = c + ab$ reduces an infinite search to a finite divisor list, and ordering symmetric variables $x \\le y \\le z$ bounds the smallest unknown.',
    steps: [
      {
        label: '1. Modular obstructions (check mod 4, 8, and 9 first)',
        whyMove:
          'Before factoring or bounding, test the equation modulo small moduli where powers collapse to tiny residue sets, because a single residue mismatch proves no integer solution exists at minimal algebraic cost.',
        lines: [
          {
            math: 'x \\in \\mathbb{Z} \\implies x^2 \\bmod 4 \\in \\{0, 1\\}, \\qquad x^2 \\bmod 8 \\in \\{0, 1, 4\\}',
            reason: 'Even squares reduce to $0$ or $4 \\pmod{8}$, while odd integers satisfy $x \\equiv \\pm 1, \\pm 3 \\pmod{8}$ and hence $x^2 \\equiv 1 \\pmod{8}$.',
          },
          {
            math: 'x^2 + y^2 - 8z = 6 \\implies x^2 + y^2 \\equiv 6 \\pmod{8}, \\qquad \\{0, 1, 4\\} + \\{0, 1, 4\\} \\not\\ni 6 \\quad (\\bot)',
            reason: 'Adding two residues from $\\{0, 1, 4\\}$ modulo $8$ can produce only $0, 1, 2, 4,$ or $5$, ruling out $6 \\pmod{8}$ at once.',
            highlight: true,
          },
          {
            math: 'x \\in \\mathbb{Z} \\implies x^3 \\bmod 9 \\in \\{-1, 0, 1\\} \\implies x^3 + y^3 + z^3 \\not\\equiv 4, 5 \\pmod{9}',
            reason: 'Checking $x \\bmod 9 \\in \\{0, \\pm 1, \\pm 2, \\pm 3, \\pm 4\\}$ collapses every cube to $\\{-1, 0, 1\\}$ modulo $9$, blocking $4$ and $5 \\pmod{9}$ for sums of three cubes.',
          },
        ],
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
        whyMove:
          'When cross terms $xy$ or quadratic expressions survive modular checks, add a balancing constant or scale by the leading coefficient or $4$ so the equation collapses into a product of integer factors equal to a fixed integer.',
        lines: [
          {
            math: 'xy + ax + by = c \\iff (x + b)(y + a) = c + ab',
            reason: 'Adding $ab$ turns any monic bilinear equation into a finite divisor match for $c + ab$; if $xy$ carries a leading coefficient greater than $1$, multiply through by that coefficient first and filter divisors for integrality.',
            highlight: true,
          },
          {
            math: 'xy + 3x - 2y = 11 \\iff (x - 2)(y + 3) = 11 - 6 = 5 \\implies (x - 2,\\; y + 3) \\in \\{(\\pm 1, \\pm 5),\\; (\\pm 5, \\pm 1)\\}',
            reason: 'Factoring over $\\mathbb{Z}$ reduces $xy + 3x - 2y = 11$ immediately to four signed divisor pairs of $5$.',
          },
          {
            math: 'x^2 + ax + b = y^2 \\iff (2x + a)^2 - (2y)^2 = a^2 - 4b \\iff (2x + a - 2y)(2x + a + 2y) = a^2 - 4b',
            reason: 'Multiplying by $4$ completes the square without fractions, yielding a finite same-parity divisor search whenever $a^2 - 4b \\neq 0$.',
          },
        ],
        math: [
          'xy + ax + by = c \\iff (x + b)(y + a) = c + ab; \\qquad x^2 + ax + b = y^2 \\iff (2x + a)^2 - 4y^2 = a^2 - 4b',
        ],
        note: 'Adding $ab$ to both sides turns $xy + ax + by = c$ into $(x + b)(y + a) = c + ab$. When the $xy$-term has a leading coefficient other than $1$ (as in $3xy - 5x - 7y = 19$ in WE 11.16), first multiply through by that coefficient to factor $(3x - 7)(3y - 5) = 92$, then keep only the divisors yielding integer $x$ and $y$.\n\nFor quadratics of the form $x^2 + ax + b = y^2$, multiplying by $4$ avoids fractions when completing the square. This produces the difference of squares $(2x + a - 2y)(2x + a + 2y) = a^2 - 4b$, reducing the problem to a finite divisor check.',
        isKeyManipulation: true,
        tag: 'b110-sfft',
        chips: [{ text: 'Complete the square to get a difference of squares', tone: 'gold', tag: 'b110-sfft' }],
      },
      {
        label: '3. Symmetry ordering and bounding the smallest variable',
        whyMove:
          'On a symmetric equation in positive integers, break symmetry by ordering $x \\le y \\le z$: replacing every larger variable by $x$ bounds $x$ from above and turns an infinite search into finitely many cases.',
        lines: [
          {
            math: '1 \\le x < y < z,\\quad \\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z} = 1 \\implies x \\ge 2 \\quad \\left(x = 1 \\implies 1 + \\frac{1}{y} + \\frac{1}{z} > 1\\right)',
            reason: 'Positivity of $1/y + 1/z$ eliminates $x = 1$, establishing the lower bound $x \\ge 2$.',
          },
          {
            math: '1 = \\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z} < \\frac{1}{x} + \\frac{1}{x} + \\frac{1}{x} = \\frac{3}{x} \\implies x < 3 \\implies x = 2',
            reason: 'Replacing each reciprocal by the largest term $1/x$ traps $2 \\le x < 3$, pinning down $x = 2$ uniquely.',
            highlight: true,
          },
          {
            math: 'x = 2 \\implies \\frac{1}{y} + \\frac{1}{z} = \\frac{1}{2} < \\frac{2}{y} \\implies 2 < y < 4 \\implies y = 3,\\; z = 6',
            reason: 'Applying the exact same average-share bound to the remaining two variables forces $(x, y, z) = (2, 3, 6)$ up to permutation.',
          },
        ],
        math: [
          '1 \\le x < y < z,\\; \\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z} = 1 \\implies x \\ge 2 \\; (x=1 \\text{ makes sum } > 1),\\; \\frac{3}{x} > 1 \\implies x < 3 \\implies x = 2',
        ],
        note: 'When an equation is symmetric in positive integers, assume $x \\le y \\le z$ without loss of generality. Replacing the larger variables by $x$ produces an upper bound on $x$, reducing the equation to finitely many cases.',
        tag: 'b110-bnd',
        chips: [{ text: 'Assume $x \\le y \\le z$ to bound $x$', tone: 'violet', tag: 'b110-bnd' }],
      },
      {
        label: '4. Coprime powers, Pell families, and descent',
        whyMove:
          'When finite factoring and bounding cannot close the equation, match the structure to the right heavy tool: split coprime factorizations into pure powers, parametrize infinite families via Pythagorean or Pell units, or rule out solutions via descent.',
        lines: [
          {
            math: '\\gcd(x, y) = 1,\\; x, y \\in \\mathbb{Z}_{>0},\\; x y = z^k \\xRightarrow{\\text{Lem 11.6}} x = x_0^k,\\; y = y_0^k \\quad (\\gcd(x_0, y_0) = 1)',
            reason: 'Unique factorization assigns each prime power dividing $z^k$ wholly to $x$ or wholly to $y$, splitting coprime products into $k$-th powers.',
          },
          {
            math: 'x^2 + y^2 = z^2 \\text{ (Thm 11.7 parametrization)}; \\qquad x^2 - d y^2 = 1 \\to (x_1 + y_1\\sqrt{d})^k',
            reason: 'Infinite families follow Euclid’s Pythagorean parametrization (Thm 11.7) or multiplicative Pell unit ladders (Thm 11.14).',
            highlight: true,
          },
          {
            math: '\\text{Minimal } (x_0, y_0, z_0) \\xrightarrow{\\text{descent / Vieta flip}} \\text{strictly smaller } (x_1, y_1, z_1) \\quad (\\bot \\text{ or boundary hit})',
            reason: 'To prove impossibility or force a ratio $k$ to be a square, Fermat descent and Vieta jumping contradict minimality until a base case stops them.',
          },
        ],
        math: [
          '\\gcd(x, y) = 1,\\; x, y > 0,\\; x y = z^k \\implies x = x_0^k,\\; y = y_0^k; \\qquad x^2 - d y^2 = 1 \\implies \\text{Pell family}',
        ],
        note: 'When an equation has infinitely many solutions, look for Pythagorean or Pell parameterizations; when proving no positive solutions exist (or forcing a ratio $k$ to be a square), use Fermat’s infinite descent or Vieta jumping.',
        tag: 'b110-adv',
        chips: [{ text: 'Coprime squares, Pell, and descent', tone: 'green', tag: 'b110-adv' }],
      },
    ],
    takeaway:
      'Test Diophantine tools in order: small moduli ($4, 8, 9$), factoring or completing the square, bounding via $x \\le y \\le z$, and then coprime power splitting, Pell equations, or descent.',
    pitfall:
      'Forgetting negative divisor pairs when solving $(x + b)(y + a) = c + ab$ over $\\mathbb{Z}$ (every positive divisor pair has a sign-flipped negative pair), or omitting the integrality residue filter after multiplying a non-monic bilinear equation by its leading coefficient.',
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
        whyMove:
          'Adjoin the boundary $y = 0$ (excluding $(0, 0)$) so it acts as a ready-made base case, choose a solution $(x, y)$ minimizing $x + y$ with $x \\ge y$, and rewrite the equation as a monic quadratic in $x$.',
        lines: [
          {
            math: '\\mathcal{S}_k := \\bigl\\{(x, y) \\in \\mathbb{Z}_{\\ge 0}^2 \\setminus \\{(0, 0)\\} : x^2 + y^2 = k(xy + 1)\\bigr\\}, \\qquad (x, y) \\in \\mathcal{S}_k \\text{ minimizes } x + y \\; (x \\ge y)',
            reason: 'By the Well-Ordering Principle, any nonempty set of nonnegative integer solutions contains a pair with minimal coordinate sum $x + y$.',
          },
          {
            math: 'x^2 + y^2 = k(xy + 1) \\iff x^2 - (ky)x + (y^2 - k) = 0',
            reason: 'Holding the smaller coordinate $y$ fixed turns the equation into a monic quadratic in $x$.',
          },
          {
            math: 'f(t) := t^2 - (ky)\\,t + (y^2 - k) = (t - x)(t - z)',
            reason: 'Define the corresponding monic integer quadratic $f(t)$; since $x$ is one root, it uniquely determines a companion root $z$.',
            highlight: true,
          },
        ],
        math: [
          'x^2 + y^2 = k(xy + 1) \\quad\\xrightarrow{\\text{fix } y}\\quad t^2 - (ky)\\, t + (y^2 - k) = 0 \\quad (\\text{roots } x,\\; z)',
        ],
        note: 'Choose a solution $(x, y) \\in \\mathbb{Z}_{\\ge 0}^2 \\setminus \\{(0, 0)\\}$ minimizing $x + y$ with $x \\ge y$, and hold $y$ fixed. The equation becomes a monic quadratic in $t$ with one known integer root $x$ and a second root $z$.',
        isKeyManipulation: true,
        tag: 'b111-quad',
        chips: [{ text: '$t^2 - (ky)t + (y^2 - k) = 0$', tone: 'blue', tag: 'b111-quad' }],
      },
      {
        label: '2. Vieta’s sum gives integrality: z ∈ ℤ',
        whyMove:
          'Because $f(t)$ is monic with integer linear coefficient $-ky$ and one known integer root $x$, Vieta’s sum relation $x + z = ky$ gives integrality of the companion root $z$ in a single subtraction.',
        lines: [
          {
            math: 'f(t) = (t - x)(t - z) = t^2 - (x + z)t + xz = t^2 - (ky)t + (y^2 - k)',
            reason: 'Matching coefficients supplies both the sum identity $x + z = ky$ and the product identity $xz = y^2 - k$ together.',
          },
          {
            math: 'x, y, k \\in \\mathbb{Z} \\implies z = ky - x \\in \\mathbb{Z}, \\qquad z^2 + y^2 = k(zy + 1)',
            reason: 'Subtraction $z = ky - x$ yields $z \\in \\mathbb{Z}$ directly with no discriminant or radical calculations, and substituting this second root of $f(t) = 0$ confirms $(z, y)$ solves the original Diophantine equation over $\\mathbb{Z}$.',
            highlight: true,
          },
        ],
        math: [
          'x + z = ky \\implies z = ky - x \\in \\mathbb{Z}',
        ],
        note: 'Because $k, y,$ and $x$ are integers, the sum of roots gives $z = ky - x \\in \\mathbb{Z}$ directly, with no discriminant or radical calculations required.',
        tag: 'b111-sum',
        chips: [{ text: '$z = ky - x \\implies z \\in \\mathbb{Z}$', tone: 'gold', tag: 'b111-sum' }],
      },
      {
        label: '3. Ruling out z < 0 by substituting back into the equation',
        whyMove:
          'Before comparing $z$ against $x$, check that $(z, y)$ remains inside the nonnegative set $\\mathcal{S}_k$ whenever $y \\ge 1$, by showing that assuming $z \\le -1$ forces incompatible signs on the two sides of $z^2 + y^2 = k(zy + 1)$.',
        lines: [
          {
            math: 'y \\ge 1,\\; z \\le -1 \\implies zy \\le -y \\le -1 \\implies zy + 1 \\le 0 \\implies k(zy + 1) \\le 0 \\quad (k \\ge 1)',
            reason: 'Because $k = (x^2 + y^2)/(xy + 1) \\ge 1$ is positive, $z \\le -1$ forces the right-hand side to be zero or negative.',
          },
          {
            math: 'z \\le -1,\\; y \\ge 1 \\implies z^2 + y^2 \\ge 1 + 1 = 2 > 0 \\ge k(zy + 1) \\; (\\bot) \\implies z \\ge 0',
            reason: 'The left-hand side stays strictly positive while the right-hand side is non-positive, forcing $z \\ge 0$ and keeping $(z, y) \\in \\mathcal{S}_k$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Combine Vieta’s product $z = (y^2 - k)/x$ with $k \\ge 1$ and $y \\le x$ to prove $z < x$: whenever $y \\ge 1$, the pair $(z, y) \\in \\mathcal{S}_k$ lowers the sum $x + y$, contradicting minimality and forcing $y = 0$.',
        lines: [
          {
            math: 'y \\ge 1,\\; k \\ge 1,\\; y \\le x \\implies z = \\frac{y^2 - k}{x} < \\frac{y^2}{x} \\le \\frac{x^2}{x} = x',
            reason: 'Subtracting $k \\ge 1$ creates the strict bound $z < y^2/x$, and $y \\le x$ bounds $y^2/x$ above by $x$.',
          },
          {
            math: '(z, y) \\in \\mathcal{S}_k \\quad\\text{and}\\quad z + y < x + y \\; (\\bot \\text{ to minimality of } x + y)',
            reason: 'As long as $y \\ge 1$, Step 3 keeps $(z, y)$ inside $\\mathcal{S}_k$ with strictly smaller sum, contradicting our minimal choice.',
          },
          {
            math: 'y = 0 \\implies x^2 + 0^2 = k(0 + 1) \\implies k = x^2',
            reason: 'Minimality therefore forces $y = 0$ (where $z = -x < 0$ legitimately leaves $\\mathcal{S}_k$), exposing $k = x^2$ as a perfect square.',
            highlight: true,
          },
        ],
        math: [
          'y \\ge 1:\\; z = \\frac{y^2 - k}{x} < \\frac{y^2}{x} \\le \\frac{x^2}{x} = x \\implies z + y < x + y \\; (\\bot)',
          '\\text{Minimality forces } y = 0 \\implies x^2 = k',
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
