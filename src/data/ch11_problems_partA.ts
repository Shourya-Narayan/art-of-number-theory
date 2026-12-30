import type { ProofItemData } from './types';

/**
 * Chapter 11 (Part A): Tiered Practice Problems (19 items: 5 L1 + 14 L2 ISI/CMI PYQs)
 * - Level 1 (Foundations & Warm-Up Drills): l1.1-l1.5 (5 items)
 * - Level 2 Part A (Official ISI/CMI PYQs): l2.1-l2.14 (14 items, all isPyq: true)
 * Original PDF pages 421-433.
 */
export const CH11_PROBLEM_ITEMS_PART_A: ProofItemData[] = [
  // =========================================================================
  // LEVEL 1: FOUNDATIONS & WARM-UP DRILLS (5 items)
  // =========================================================================
  {
    id: 'l1.1',
    chapter: 11,
    badge: 'L1.1',
    title: 'Completing the Square & SFFT: Play 1',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 11 · Level 1 Drill',
    page: 421,
    statement:
      '(a) Find all pairs of integers $(x, y)$ such that $x^2 + 6x - y^2 = 16$.\n(b) Find the number of ordered pairs of positive integers $(x, y)$ satisfying $\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{6}$.',
    hint:
      'In (a), complete the square in $x$ to form $(x + 3)^2 - y^2 = 25$ and list factor pairs of $25$. In (b), clear denominators to rewrite the equation as $(x - 6)(y - 6) = 36$ and apply positivity $x, y > 0$.',
    keyIdea:
      'Both equations become finite divisor counts once rewritten as products. In (a), the even linear term $6x$ completes directly to $(x + 3)^2 - y^2 = 25$; in (b), clearing denominators turns a sum of reciprocals into the bilinear equation $(x - 6)(y - 6) = 36$, where positivity rules out negative factor pairs.',
    steps: [
      {
        label: '1. Complete the Square in Part (a)',
        whyMove:
          'Because $x^2 + 6x$ has an even linear coefficient and $-y^2$ carries the opposite sign, adding $9$ converts the equation straight into a difference of squares equal to $25$.',
        lines: [
          {
            math: '(x^2 + 6x + 9) - y^2 = 16 + 9 \\iff (x + 3)^2 - y^2 = 25',
            reason: 'Add $(6/2)^2 = 9$ to both sides to absorb the linear term $6x$ into $(x + 3)^2$.',
          },
          {
            math: '(x + 3 - y)(x + 3 + y) = 25 \\qquad (u := x + 3 - y,\\; v := x + 3 + y)',
            reason: 'Factor the difference of squares (Theorem 11.1); since $25$ is odd, every divisor pair $(u, v)$ shares odd parity.',
          },
          {
            math: 'x = \\frac{u + v}{2} - 3 \\in \\mathbb{Z}, \\qquad y = \\frac{v - u}{2} \\in \\mathbb{Z}',
            reason: 'Same-parity factors ensure both $(u + v)/2$ and $(v - u)/2$ are integers for every ordered split $uv = 25$.',
            highlight: true,
          },
        ],
        math: [
          '(x^2 + 6x + 9) - y^2 = 16 + 9 \\iff (x + 3 - y)(x + 3 + y) = 25',
        ],
        note: 'Adding $9$ converts the equation into a difference of squares. Because $25$ is odd, every divisor $u \\mid 25$ and its cofactor $v = 25/u$ are both odd, ensuring $x = (u + v)/2 - 3$ and $y = (v - u)/2$ are integers.',
        isKeyManipulation: true,
        tag: 'l1.1-a1',
        chips: [{ text: '(x + 3 − y)(x + 3 + y) = 25', tone: 'blue' }],
      },
      {
        label: '2. Enumerate All 6 Factorizations of 25',
        whyMove:
          'Convert all $6$ ordered integer factorizations $(u, v)$ of $25$ (positive and negative alike) back to $(x, y) = ((u + v)/2 - 3,\\; (v - u)/2)$ so no lattice point over $\\mathbb{Z}^2$ is missed.',
        lines: [
          {
            math: '(u, v) = (1, 25),\\; (25, 1),\\; (5, 5) \\implies (x, y) = (10, 12),\\; (10, -12),\\; (2, 0)',
            reason: 'Evaluate $x = (u + v)/2 - 3$ and $y = (v - u)/2$ on the three positive ordered factorizations of $25$.',
          },
          {
            math: '(u, v) = (-1, -25),\\; (-25, -1),\\; (-5, -5) \\implies (x, y) = (-16, -12),\\; (-16, 12),\\; (-8, 0)',
            reason: 'Include all three negative ordered factorizations because $(x, y)$ ranges over all of $\\mathbb{Z}^2$.',
          },
          {
            math: '(x, y) \\in \\{(10, \\pm 12),\\; (-16, \\pm 12),\\; (2, 0),\\; (-8, 0)\\} \\qquad (6 \\text{ solutions})',
            reason: 'Collect all $6$ distinct integer lattice points satisfying $x^2 + 6x - y^2 = 16$.',
            highlight: true,
          },
        ],
        math: [
          '(u, v) \\in \\{(1, 25), (25, 1), (5, 5), (-1, -25), (-25, -1), (-5, -5)\\}',
          '(x, y) \\in \\{(10, \\pm 12),\\; (-16, \\pm 12),\\; (2, 0),\\; (-8, 0)\\}',
        ],
        note: 'Each of the $6$ ordered integer factorizations of $25$ recovers a distinct integer solution $(x, y)$, giving all $6$ lattice points without omitting negative sign pairs.',
        tag: 'l1.1-a2',
        chips: [{ text: '6 integer solutions', tone: 'green' }],
      },
      {
        label: '3. Apply SFFT to Unit-Fraction Equation in Part (b)',
        whyMove:
          'Clearing denominators in $\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{6}$ yields a monic bilinear equation $xy - 6x - 6y = 0$, where SFFT isolates a product of $36$ and positivity rules out negative factors.',
        lines: [
          {
            math: '\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{6} \\iff 6x + 6y = xy \\iff xy - 6x - 6y = 0',
            reason: 'Multiply through by $6xy > 0$ to convert the unit-fraction equation into a bilinear polynomial.',
          },
          {
            math: 'xy - 6x - 6y + 36 = 36 \\iff (x - 6)(y - 6) = 36',
            reason: 'Add $(-6)(-6) = 36$ to both sides (Theorem 11.1, SFFT) to factor the left-hand side cleanly.',
          },
          {
            math: 'x - 6, y - 6 < 0 \\implies -5 \\le x - 6, y - 6 \\le -1 \\implies (x - 6)(y - 6) \\le 25 < 36 \\; (\\bot)',
            reason: 'Positivity $x, y \\ge 1$ bounds negative factors below by $-5$, capping their product at $25 < 36$ and forcing both factors positive.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{6} \\iff 6x + 6y = xy \\iff (x - 6)(y - 6) = 36',
        ],
        note: 'If one factor were negative, both would be negative since their product is $+36$. Because $x, y \\ge 1$, negative factors satisfy $-5 \\le x - 6, y - 6 \\le -1$, giving $(x - 6)(y - 6) \\le 25 < 36$, which is impossible.',
        isKeyManipulation: true,
        tag: 'l1.1-b1',
        chips: [{ text: '(x − 6)(y − 6) = 36, both > 0', tone: 'violet' }],
      },
      {
        label: '4. Count Positive Divisors of 36',
        lines: [
          {
            math: 'd := x - 6 \\mid 36 \\; (d > 0) \\iff (x, y) = \\left(6 + d,\\; 6 + \\frac{36}{d}\\right) \\in \\mathbb{Z}_{>0}^2',
            reason: 'Every positive divisor $d \\mid 36$ gives a unique ordered pair with $x = 6 + d \\ge 7$ and $y = 6 + 36/d \\ge 7$.',
          },
          {
            math: '36 = 2^2 \\cdot 3^2 \\implies \\tau(36) = (2 + 1)(2 + 1) = 9 \\text{ ordered positive pairs}',
            reason: 'Apply the divisor-count formula to $36 = 2^2 \\cdot 3^2$ to count all $9$ ordered solutions directly.',
            highlight: true,
          },
        ],
        math: [
          '36 = 2^2 \\cdot 3^2 \\implies \\tau(36) = (2 + 1)(2 + 1) = 9 \\text{ ordered pairs } \\left(6 + d,\\; 6 + \\frac{36}{d}\\right)',
        ],
        note: 'Every positive divisor $d \\mid 36$ yields a unique positive solution $(6 + d, 6 + 36/d)$, so there are exactly $9$ ordered pairs.',
        tag: 'l1.1-b2',
        chips: [{ text: 'τ(6²) = 9 positive pairs', tone: 'gold' }],
      },
    ],
    takeaway:
      'For $\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{k}$ in positive integers, SFFT yields $(x - k)(y - k) = k^2$; since negative factor pairs are bounded by $(k - 1)^2 < k^2$, the exact count of ordered positive solutions is $\\tau(k^2)$.',
    pitfall:
      'Keep the two domains separate. In part (a), variables range over all of $\\mathbb{Z}^2$, so omitting the negative factorizations $(-1, -25), (-25, -1),$ and $(-5, -5)$ drops half of the $6$ solutions.\n\nIn part (b), positivity $x, y \\ge 1$ excludes negative divisor pairs of $36$. Also check ordered versus unordered counting: $(12, 12)$ is symmetric and counts once, whereas the other $8$ ordered pairs reverse.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
      { kind: 'motivates', target: '11/l2.17' },
    ],
  },
  {
    id: 'l1.2',
    chapter: 11,
    badge: 'L1.2',
    title: 'Square Squeezing & Modular Obstruction: Play 2 & Play 3',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 11 · Level 1 Drill',
    priority: 'essential',
    page: 422,
    statement:
      '(a) Find all integers $n$ such that $n^2 + 5n + 13$ is a perfect square.\n(b) Prove that the equation $x^2 + y^2 - 8z = 6$ has no integer solutions $(x, y, z) \\in \\mathbb{Z}^3$.',
    hint:
      'In (a), multiply $n^2 + 5n + 13 = k^2$ by $4$ to complete the square without fractions and factor $(2k)^2 - (2n + 5)^2 = 27$. In (b), reduce the equation modulo $8$ and check all sums of two squares modulo $8$.',
    keyIdea:
      'In (a), the odd linear coefficient $5$ would introduce halves if we completed the square directly, so scaling by $4$ keeps everything integral and factors $(2k - 2n - 5)(2k + 2n + 5) = 27$. In (b), the term $-8z$ vanishes modulo $8$, inviting a direct quadratic-residue check mod $8$.',
    steps: [
      {
        label: '1. Multiply by 4 to Factor n² + 5n + 13 = k²',
        whyMove:
          'Because the linear coefficient $5$ is odd, multiplying $n^2 + 5n + 13 = k^2$ by $4$ clears halves and turns the equation into an integer difference of squares equal to $27$.',
        lines: [
          {
            math: '4(n^2 + 5n + 13) = 4k^2 \\iff (4n^2 + 20n + 25) + 27 = (2k)^2',
            reason: 'Scale by $4$ so $4n^2 + 20n + 25 = (2n + 5)^2$ completes cleanly in $\\mathbb{Z}$.',
          },
          {
            math: '(2k)^2 - (2n + 5)^2 = 27 \\iff (2k - 2n - 5)(2k + 2n + 5) = 27',
            reason: 'Rearrange and factor as a difference of squares (Theorem 11.1).',
          },
          {
            math: 'k \\ge 0 \\implies u + v = 4k \\ge 0,\\; uv = 27 > 0 \\implies u, v \\text{ are positive divisors of } 27',
            reason: 'Choosing $k \\ge 0$ makes the sum and product of $u = 2k - 2n - 5$ and $v = 2k + 2n + 5$ positive, forcing $u, v > 0$.',
            highlight: true,
          },
        ],
        math: [
          '4n^2 + 20n + 52 = 4k^2 \\iff (2n + 5)^2 + 27 = (2k)^2 \\iff (2k - 2n - 5)(2k + 2n + 5) = 27',
        ],
        note: 'Take $k \\ge 0$ without loss of generality. Then the sum of the two factors is $4k \\ge 0$, so both factors must be positive divisors of $27 = 3^3$.',
        isKeyManipulation: true,
        tag: 'l1.2-a1',
        chips: [{ text: '(2k−2n−5)(2k+2n+5) = 27', tone: 'blue' }],
      },
      {
        label: '2. Solve All Four Positive Factorizations of 27',
        whyMove:
          'Because $n \\in \\mathbb{Z}$ can be negative, $2n + 5$ can take either sign, so both orderings $(u, v)$ and $(v, u)$ of every positive divisor pair of $27$ must be checked.',
        lines: [
          {
            math: 'v - u = (2k + 2n + 5) - (2k - 2n - 5) = 4n + 10',
            reason: 'Subtract the two factors to eliminate $k$ and express $4n + 10$ directly in terms of $(u, v)$.',
          },
          {
            math: '(1, 27) \\mapsto 4n + 10 = 26 \\implies n = 4; \\qquad (27, 1) \\mapsto 4n + 10 = -26 \\implies n = -9',
            reason: 'Solve both orderings of $1 \\cdot 27$, each yielding $n^2 + 5n + 13 = 49 = 7^2$.',
          },
          {
            math: '(3, 9) \\mapsto 4n + 10 = 6 \\implies n = -1; \\qquad (9, 3) \\mapsto 4n + 10 = -6 \\implies n = -4',
            reason: 'Solve both orderings of $3 \\cdot 9$, each yielding $n^2 + 5n + 13 = 9 = 3^2$, giving $n \\in \\{-9, -4, -1, 4\\}$.',
            highlight: true,
          },
        ],
        math: [
          '(u, v) \\in \\{(1, 27), (27, 1), (3, 9), (9, 3)\\}, \\qquad v - u = 4n + 10',
          '4n + 10 \\in \\{26, -26, 6, -6\\} \\implies n \\in \\{4, -9, -1, -4\\}',
        ],
        note: 'Direct substitution verifies $n = 4, -9 \\mapsto 49 = 7^2$ and $n = -1, -4 \\mapsto 9 = 3^2$. Thus the full solution set is $n \\in \\{-9, -4, -1, 4\\}$.',
        isKeyManipulation: true,
        tag: 'l1.2-a2',
        chips: [{ text: 'n ∈ {−9, −4, −1, 4}', tone: 'green' }],
      },
      {
        label: '3. Direct Mod 8 Power-Sieve Obstruction in Part (b)',
        whyMove:
          'The coefficient $-8$ on $z$ vanishes modulo $8$, and squares are tightly compressed modulo $8$, so Play 3 tests the congruence $x^2 + y^2 \\equiv 6 \\pmod{8}$ right away.',
        lines: [
          {
            math: 'x^2 + y^2 = 8z + 6 \\implies x^2 + y^2 \\equiv 6 \\pmod{8}',
            reason: 'Reduce the Diophantine equation modulo $8$ to eliminate the variable $z$ altogether.',
          },
          {
            math: 't \\bmod 8 \\in \\{0, \\pm 1, \\pm 2, \\pm 3, 4\\} \\implies t^2 \\bmod 8 \\in \\{0, 1, 4\\}',
            reason: 'Compute every possible square residue modulo $8$: even squares give $0$ or $4$, odd squares give $1$.',
          },
          {
            math: '(x^2 + y^2) \\bmod 8 \\in \\{0, 1, 2, 4, 5\\}, \\qquad 6 \\notin \\{0, 1, 2, 4, 5\\} \\; (\\bot)',
            reason: 'Pairwise sums from $\\{0, 1, 4\\}$ modulo $8$ never reach $6$, proving no integer triple $(x, y, z)$ exists.',
            highlight: true,
          },
        ],
        math: [
          'x^2 + y^2 = 8z + 6 \\equiv 6 \\pmod{8}, \\qquad t^2 \\bmod 8 \\in \\{0, 1, 4\\}',
          '(x^2 + y^2) \\bmod 8 \\in \\{0, 1, 2, 4, 5\\}, \\qquad 6 \\notin \\{0, 1, 2, 4, 5\\} \\quad (\\bot)',
        ],
        note: 'Because integer squares modulo $8$ belong to $\\{0, 1, 4\\}$, the sum of two squares lies in $\\{0, 1, 2, 4, 5\\}$ modulo $8$. It can never hit $6 \\pmod{8}$, so no integer solution exists.',
        isKeyManipulation: true,
        tag: 'l1.2-b',
        chips: [{ text: 'x² + y² ≢ 6 (mod 8)', tone: 'red' }],
      },
    ],
    takeaway:
      'Scaling $n^2 + Bn + C = k^2$ by $4$ turns any odd $B$ into an integer difference of squares $(2k)^2 - (2n + B)^2 = 4C - B^2$; for sums of squares shifted by $8z$, check modulo $8$ first.',
    pitfall:
      'In part (a), remember that $n$ ranges over all of $\\mathbb{Z}$, not just positive integers. Ignoring $u > v$ drops the three negative solutions $n = -1, -4,$ and $-9$.\n\nIn part (b), reducing only modulo $4$ misses the obstruction because $x^2 + y^2 \\equiv 2 \\equiv 6 \\pmod{4}$ can be solved by two odd squares. Moving to modulo $8$ closes that gap.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
      { kind: 'motivates', target: '11/l2.12' },
      { kind: 'motivates', target: '11/l2.14' },
    ],
  },
  {
    id: 'l1.3',
    chapter: 11,
    badge: 'L1.3',
    title: 'Pythagorean Triples & Infinite Descent: Play 4',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 11 · Level 1 Drill',
    priority: 'essential',
    page: 423,
    statement:
      '(a) Find all primitive Pythagorean triples $(x, y, z)$ with perimeter $x + y + z = 70$.\n(b) Use Fermat’s method of infinite descent to show that $x^3 + 2y^3 + 4z^3 = 0$ has no solution in integers other than $(0, 0, 0)$.',
    hint:
      'In (a), plug Euclid’s parametrization (Theorem 11.7) into $x + y + z = 70$ to factor $2s(s + t) = 70$ with $s < s + t < 2s$. In (b), pick a minimal nonzero solution and inspect $x, y,$ and $z$ modulo $2$ in cyclic order.',
    keyIdea:
      'In (a), substituting the primitive parametrization makes the perimeter factor cleanly as $2s(s + t) = 70$, with $s < s + t < 2s$ leaving almost no divisor pairs. In (b), the homogeneous coefficients $1, 2, 4$ cycle under halving, pointing directly to a three-step $2$-adic descent on a minimal nonzero solution.',
    steps: [
      {
        label: '1. Factor the Primitive Perimeter as 2s(s + t) = 70',
        whyMove:
          'Substituting Euclid’s primitive parametrization (Theorem 11.7) into $x + y + z = 70$ cancels $t^2$ identically and factors the perimeter as $2s(s + t)$ with a tight inequality window.',
        lines: [
          {
            math: 'x + y + z = 2st + (s^2 - t^2) + (s^2 + t^2) = 2s(s + t) = 70 \\implies s(s + t) = 35',
            reason: 'Insert Theorem 11.7 into the perimeter and divide by $2$, obtaining $s(s + t) = 35$.',
          },
          {
            math: 's > t \\ge 1 \\implies s < s + t < 2s \\implies (s, s + t) = (5, 7) \\quad (\\text{since } 1 \\cdot 35 \\text{ fails } 35 < 2)',
            reason: 'Test the two ordered factorizations of $35 = 5 \\cdot 7$ against $s < s + t < 2s$ to isolate $s = 5, t = 2$.',
          },
          {
            math: '\\gcd(5, 2) = 1,\\; 5 \\not\\equiv 2 \\pmod{2} \\implies (x, y, z) = (2\\cdot 5\\cdot 2,\\; 5^2 - 2^2,\\; 5^2 + 2^2) = (20, 21, 29)',
            reason: 'Verify the primitivity conditions on $(s, t) = (5, 2)$ and recover the unique primitive triple $(20, 21, 29)$.',
            highlight: true,
          },
        ],
        math: [
          'x + y + z = 2st + (s^2 - t^2) + (s^2 + t^2) = 2s(s + t) = 70 \\implies s(s + t) = 35',
        ],
        note: 'Since $s > t \\ge 1$, we have $s < s + t < 2s$. Among positive factorizations $35 = 1 \\cdot 35 = 5 \\cdot 7$, only $s = 5, s + t = 7$ fits, giving $t = 2$ and the primitive triple $(20, 21, 29)$.',
        isKeyManipulation: true,
        tag: 'l1.3-a',
        chips: [{ text: '(s, t) = (5, 2) ⇒ (20, 21, 29)', tone: 'blue' }],
      },
      {
        label: '2. Cyclic 2-adic Descent on x³ + 2y³ + 4z³ = 0',
        whyMove:
          'The geometric weights $(1, 2, 4) = (2^0, 2^1, 2^2)$ rotate cyclically whenever we pull a factor of $2$ out of the unweighted cube, forcing $2$ to divide $x$, then $y$, then $z$.',
        lines: [
          {
            math: 'x^3 = -2(y^3 + 2z^3) \\equiv 0 \\pmod{2} \\implies x = 2x_1 \\implies 4x_1^3 + y^3 + 2z^3 = 0',
            reason: 'Reduce modulo $2$ to deduce $2 \\mid x$, substitute $x = 2x_1$, and divide the equation by $2$.',
          },
          {
            math: 'y^3 = -2(2x_1^3 + z^3) \\equiv 0 \\pmod{2} \\implies y = 2y_1 \\implies 2x_1^3 + 4y_1^3 + z^3 = 0',
            reason: 'Repeat modulo $2$ on the rotated equation to force $y = 2y_1$ and divide by $2$ again.',
          },
          {
            math: 'z^3 = -2(x_1^3 + 2y_1^3) \\equiv 0 \\pmod{2} \\implies z = 2z_1 \\implies x_1^3 + 2y_1^3 + 4z_1^3 = 0',
            reason: 'Extract $z = 2z_1$ and divide by $2$ a third time, restoring the exact original equation in $(x_1, y_1, z_1)$.',
            highlight: true,
          },
        ],
        math: [
          'x^3 \\equiv 0 \\pmod{2} \\implies x = 2x_1 \\implies 4x_1^3 + y^3 + 2z^3 = 0',
          'y = 2y_1 \\implies 2x_1^3 + 4y_1^3 + z^3 = 0 \\implies z = 2z_1 \\implies x_1^3 + 2y_1^3 + 4z_1^3 = 0',
        ],
        note: 'Reducing modulo $2$ forces $2 \\mid x$; substituting $x = 2x_1$ and dividing by $2$ rotates the weights $(1, 2, 4) \\to (4, 1, 2)$. Repeating twice more forces $y = 2y_1$ and $z = 2z_1$, restoring the original equation.',
        isKeyManipulation: true,
        tag: 'l1.3-b1',
        chips: [{ text: '2 | x ⇒ 2 | y ⇒ 2 | z', tone: 'violet' }],
      },
      {
        label: '3. Strict Norm Shrinkage Contradicts Minimality',
        whyMove:
          'Because solutions can have negative coordinates, measure size with the positive $\\ell^1$-norm $S = |x| + |y| + |z|$ so halving every coordinate produces a strict descent contradicting minimality of $S$ (by the same $p$-adic descent principle as Theorem 11.10).',
        lines: [
          {
            math: '(x, y, z) \\neq (0, 0, 0) \\text{ chosen with minimal } S := |x| + |y| + |z| \\in \\mathbb{Z}_{>0}',
            reason: 'Suppose for contradiction a nonzero integer solution exists and choose one minimizing $S > 0$.',
          },
          {
            math: 'S(x_1, y_1, z_1) = |x_1| + |y_1| + |z_1| = \\frac{|x| + |y| + |z|}{2} = \\frac{S}{2} < S \\quad (\\bot)',
            reason: 'The descended tuple $(x_1, y_1, z_1) = (x/2, y/2, z/2)$ is still nonzero yet strictly shrinks $S$, proving $(0, 0, 0)$ is unique.',
            highlight: true,
          },
        ],
        math: [
          'S(x_1, y_1, z_1) = |x_1| + |y_1| + |z_1| = \\frac{|x| + |y| + |z|}{2} = \\frac{S}{2} < S \\quad (\\bot)',
        ],
        note: 'Assuming a nonzero solution exists, pick one minimizing $S = |x| + |y| + |z| > 0$. The descended tuple $(x_1, y_1, z_1)$ is nonzero with $S/2 < S$, a contradiction; hence $(0, 0, 0)$ is the unique integer solution.',
        isKeyManipulation: true,
        tag: 'l1.3-b2',
        chips: [{ text: 'Unique solution (0, 0, 0)', tone: 'green' }],
      },
    ],
    takeaway:
      'A primitive Pythagorean perimeter always factors as $2s(s + t)$ with $s < s + t < 2s$, while homogeneous equations with geometric-progression coefficients $(1, p, p^2)$ descend cyclically modulo $p$.',
    pitfall:
      'In part (a), always check $\\gcd(s, t) = 1$, opposite parity $s \\not\\equiv t \\pmod{2}$, and $s < s + t < 2s$ so invalid or non-primitive pairs are excluded.\n\nIn part (b), using $x + y + z$ instead of $|x| + |y| + |z|$ fails as a descent invariant because $x, y,$ and $z$ can be negative in $x^3 + 2y^3 + 4z^3 = 0$.',
    relations: [
      { kind: 'requires', target: '11/thm-11.10' },
      { kind: 'requires', target: '11/thm-11.7' },
    ],
  },
  {
    id: 'l1.4',
    chapter: 11,
    badge: 'L1.4',
    title: 'Fundamental Solution & Pell Recurrence: Play 6',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 11 · Level 1 Drill',
    page: 423,
    statement:
      'Find the fundamental solution $(x_1, y_1)$ to Pell’s equation $x^2 - 7y^2 = 1$, write the linear recurrences for $(x_n, y_n)$, and compute the first three positive integer solutions $(x_1, y_1), (x_2, y_2), (x_3, y_3)$.',
    hint:
      'Check $y = 1, 2, 3, \\dots$ in $7y^2 + 1$ until you hit a square to locate $(x_1, y_1)$, then use $(x_n + y_n\\sqrt{7}) = (x_1 + y_1\\sqrt{7})^n$ and the trace recurrence $z_{n+1} = 2x_1 z_n - z_{n-1}$ from Theorem 11.14.',
    keyIdea:
      'For small nonsquare $d = 7$, testing $y = 1, 2, 3, \\dots$ in $7y^2 + 1 = x^2$ quickly locates the minimal seed $(x_1, y_1) = (8, 3)$. From there, Theorem 11.14 gives the trace recurrence $z_{n+1} = 2x_1 z_n - z_{n-1} = 16z_n - z_{n-1}$ directly.',
    steps: [
      {
        label: '1. Locate Minimal Seed (x₁, y₁) = (8, 3)',
        whyMove:
          'Because $d = 7$ is small, testing successive integers $y = 1, 2, 3, \\dots$ in $7y^2 + 1$ is guaranteed to find the minimal positive solution $(x_1, y_1)$ first.',
        lines: [
          {
            math: 'y = 1 \\implies 7(1)^2 + 1 = 8 \\; (\\text{non-square}); \\qquad y = 2 \\implies 7(2)^2 + 1 = 29 \\; (\\text{non-square})',
            reason: 'Rule out $y = 1$ and $y = 2$ by verifying neither $8$ nor $29$ is a perfect square.',
          },
          {
            math: 'y = 3 \\implies 7(3)^2 + 1 = 64 = 8^2 \\implies (x_1, y_1) = (8, 3)',
            reason: 'The first square hit occurs at $y = 3$, certifying $(x_1, y_1) = (8, 3)$ as the fundamental solution (Def 11.12).',
            highlight: true,
          },
        ],
        math: [
          'y = 1:\\; 8, \\qquad y = 2:\\; 29, \\qquad y = 3:\\; 7(9) + 1 = 64 = 8^2 \\implies (x_1, y_1) = (8, 3)',
        ],
        note: 'Checking $7y^2 + 1$ for $y = 1, 2, 3$ yields $8, 29, 64 = 8^2$, so $(x_1, y_1) = (8, 3)$ is the smallest positive solution and therefore the fundamental solution.',
        tag: 'l1.4-seed',
        chips: [{ text: '(x₁, y₁) = (8, 3)', tone: 'blue' }],
      },
      {
        label: '2. Write the Second-Order Trace Recurrences',
        whyMove:
          'Because the fundamental unit $\\varepsilon = 8 + 3\\sqrt{7}$ and its conjugate satisfy the quadratic relation $t^2 - 16t + 1 = 0$ (trace $2x_1 = 16$, norm $1$), multiplying by $\\varepsilon^{n-1}$ gives a direct two-term linear recurrence for both coordinates.',
        lines: [
          {
            math: '\\varepsilon := 8 + 3\\sqrt{7}, \\qquad \\bar{\\varepsilon} := 8 - 3\\sqrt{7} \\implies \\varepsilon + \\bar{\\varepsilon} = 16, \\quad \\varepsilon\\bar{\\varepsilon} = 1',
            reason: 'Read off the trace $2x_1 = 16$ and norm $x_1^2 - 7y_1^2 = 1$ of the fundamental unit (Theorem 11.14).',
          },
          {
            math: '\\varepsilon^2 = 16\\varepsilon - 1 \\implies \\varepsilon^{n+1} = 16\\varepsilon^n - \\varepsilon^{n-1}',
            reason: 'Multiply the characteristic identity $\\varepsilon^2 - 16\\varepsilon + 1 = 0$ by $\\varepsilon^{n-1}$.',
          },
          {
            math: 'x_{n+1} = 16x_n - x_{n-1}, \\qquad y_{n+1} = 16y_n - y_{n-1} \\qquad \\bigl((x_0, y_0) = (1, 0),\\; (x_1, y_1) = (8, 3)\\bigr)',
            reason: 'Match rational and $\\sqrt{7}$ coefficients on both sides to obtain the shared recurrence for $x_n$ and $y_n$.',
            highlight: true,
          },
        ],
        math: [
          'x_n + y_n\\sqrt{7} = (8 + 3\\sqrt{7})^n \\implies x_{n+1} = 16 x_n - x_{n-1}, \\qquad y_{n+1} = 16 y_n - y_{n-1}',
        ],
        note: 'Since the trace of $8 + 3\\sqrt{7}$ is $2x_1 = 16$ and its norm is $1$, both coordinates obey $z_{n+1} = 16z_n - z_{n-1}$ with initial values $(x_0, y_0) = (1, 0)$ and $(x_1, y_1) = (8, 3)$.',
        isKeyManipulation: true,
        tag: 'l1.4-rec',
        chips: [{ text: '2x₁ = 16', tone: 'violet' }],
      },
      {
        label: '3. Compute the First Three Positive Solutions',
        whyMove:
          'Seed the recurrence with the trivial pair $(x_0, y_0) = (1, 0)$ alongside $(8, 3)$ and verify $x_n^2 - 7y_n^2 = 1$ after each iteration to guard against arithmetic slips.',
        lines: [
          {
            math: '(x_1, y_1) = (8, 3) \\qquad (8^2 - 7 \\cdot 3^2 = 64 - 63 = 1)',
            reason: 'Record the fundamental seed as the first positive solution.',
          },
          {
            math: '(x_2, y_2) = (16 \\cdot 8 - 1,\\; 16 \\cdot 3 - 0) = (127, 48) \\qquad (127^2 - 7 \\cdot 48^2 = 16129 - 16128 = 1)',
            reason: 'Apply $z_2 = 16z_1 - z_0$ using $(x_0, y_0) = (1, 0)$ and cross-check the Pell identity.',
          },
          {
            math: '(x_3, y_3) = (16 \\cdot 127 - 8,\\; 16 \\cdot 48 - 3) = (2024, 765) \\qquad (2024^2 - 7 \\cdot 765^2 = 4096576 - 4096575 = 1)',
            reason: 'Apply $z_3 = 16z_2 - z_1$ to get the third positive solution and verify the norm equals $1$.',
            highlight: true,
          },
        ],
        math: [
          '(x_1, y_1) = (8, 3), \\qquad (x_2, y_2) = (16\\cdot 8 - 1,\\; 16\\cdot 3 - 0) = (127, 48)',
          '(x_3, y_3) = (16\\cdot 127 - 8,\\; 16\\cdot 48 - 3) = (2024, 765)',
        ],
        note: 'Checking directly confirms $127^2 - 7 \\cdot 48^2 = 16129 - 16128 = 1$ and $2024^2 - 7 \\cdot 765^2 = 4096576 - 4096575 = 1$.',
        isKeyManipulation: true,
        tag: 'l1.4-vals',
        chips: [{ text: '(8,3), (127,48), (2024,765)', tone: 'gold' }],
      },
    ],
    takeaway:
      'Once $(x_1, y_1)$ is found for $x^2 - dy^2 = 1$, iterating $z_{n+1} = 2x_1 z_n - z_{n-1}$ computes successive solutions with far less arithmetic than expanding binomial powers.',
    pitfall:
      'Watch two common slips in the Pell recurrence: forgetting the trivial seed $(x_0, y_0) = (1, 0)$ when computing $(x_2, y_2) = (2x_1 x_1 - x_0,\\; 2x_1 y_1 - y_0) = (127, 48)$ (using $0$ for $x_0$ gives $128$, which fails), and writing $x_1 z_n - z_{n-1}$ instead of $2x_1 z_n - z_{n-1}$ by dropping the factor of $2$ in the trace.',
    relations: [
      { kind: 'requires', target: '11/def-11.12' },
      { kind: 'requires', target: '11/thm-11.14' },
    ],
  },
  {
    id: 'l1.5',
    chapter: 11,
    badge: 'L1.5',
    title: 'Warm-Up: Solving xy + 2x + 3y = 14 with Simon’s Favorite Factoring Trick',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Chapter 11 · Guided Warm-Up Drill',
    page: 423,
    statement:
      'Find all pairs of integers $(x, y) \\in \\mathbb{Z}^2$ satisfying $xy + 2x + 3y = 14$, and count how many of them have both $x > 0$ and $y > 0$.',
    hint:
      'Add $2 \\cdot 3 = 6$ to both sides to factor $xy + 2x + 3y + 6 = (x + 3)(y + 2) = 20$. Enumerate all positive and negative divisor pairs of $20$, then filter for $x > 0$ and $y > 0$.',
    keyIdea:
      'Whenever an equation has the monic bilinear form $xy + ax + by = c$, grouping $x(y + a) + b(y + a)$ tells you the exact missing constant is $ab$. Adding $2 \\cdot 3 = 6$ to both sides produces $(x + 3)(y + 2) = 20$, reducing the problem to the divisors of $20$.',
    whyItWorks:
      'Adding the product of the two linear coefficients factors the left-hand side completely over $\\mathbb{Z}$. Because $20$ has only finitely many integer divisors (positive and negative), matching $x + 3$ to each divisor enumerates every integer solution without missing any.',
    steps: [
      {
        label: '1. Complete the Product Rectangle by Adding 2 · 3 = 6',
        whyMove:
          'Grouping $x(y + 2) + 3y$ shows that adding $3 \\cdot 2 = 6$ completes the shared factor $(y + 2)$, turning the monic bilinear equation into a finite divisor match.',
        lines: [
          {
            math: 'xy + 2x + 3y = x(y + 2) + 3y',
            reason: 'Factor $x$ from the first two terms to see which constant is needed inside the $3y$ group.',
          },
          {
            math: 'x(y + 2) + 3(y + 2) = 14 + 6 \\iff (x + 3)(y + 2) = 20',
            reason: 'Add $2 \\cdot 3 = 6$ to both sides (Theorem 11.1, SFFT) to factor the left-hand side cleanly.',
            highlight: true,
          },
        ],
        math: [
          'xy + 2x + 3y + 6 = 14 + 6 \\iff (x + 3)(y + 2) = 20',
        ],
        note: 'Factoring $x(y + 2) + 3y$ shows that adding $3 \\cdot 2 = 6$ completes the factor $(y + 2)$. Adding $6$ to both sides gives $(x + 3)(y + 2) = 20$.',
        isKeyManipulation: true,
        tag: 'w115-sfft',
        chips: [{ text: '$(x + 3)(y + 2) = 20$', tone: 'blue', tag: 'w115-sfft' }],
      },
      {
        label: '2. List All Positive and Negative Divisor Pairs of 20',
        whyMove:
          'Over $\\mathbb{Z}^2$, every signed divisor $d \\mid 20$ bijects uniquely to an integer pair $(x, y) = (d - 3, 20/d - 2)$, so counting both signs gives the full solution set.',
        lines: [
          {
            math: '20 = 2^2 \\cdot 5 \\implies \\tau(20) = (2 + 1)(1 + 1) = 6 \\text{ positive divisors } \\{1, 2, 4, 5, 10, 20\\}',
            reason: 'Factor $20$ into primes to enumerate all $6$ positive divisors $d = x + 3$.',
          },
          {
            math: 'd \\in \\{\\pm 1, \\pm 2, \\pm 4, \\pm 5, \\pm 10, \\pm 20\\} \\mapsto (x, y) = \\left(d - 3,\\; \\frac{20}{d} - 2\\right)',
            reason: 'Pair each positive and negative divisor with its cofactor $20/d$ to recover every integer solution.',
          },
          {
            math: '2\\tau(20) = 12 \\text{ total integer solutions in } \\mathbb{Z}^2',
            reason: 'Every signed divisor yields a distinct integer pair, giving $12$ solutions over $\\mathbb{Z}^2$.',
            highlight: true,
          },
        ],
        math: [
          '20 = 2^2 \\cdot 5 \\implies \\tau(20) = 6 \\text{ positive divisors } \\{1, 2, 4, 5, 10, 20\\}',
          '\\text{Plus } 6 \\text{ negative divisors } \\{-1, -2, -4, -5, -10, -20\\} \\implies 12 \\text{ total integer solutions } (x, y)',
        ],
        note: 'Each divisor $d \\mid 20$ determines $x = d - 3$ and $y = 20/d - 2$. Over $\\mathbb{Z}^2$, both positive and negative divisors yield valid integer pairs, giving $2\\tau(20) = 12$ solutions in total.',
        isKeyManipulation: true,
        tag: 'w115-all',
        chips: [{ text: '$12$ integer pairs total', tone: 'gold', tag: 'w115-all' }],
      },
      {
        label: '3. Filter for Strictly Positive Pairs x > 0, y > 0',
        whyMove:
          'Translate the positivity conditions $x \\ge 1$ and $y \\ge 1$ into a closed interval on $d = x + 3$ so only divisors inside that window survive.',
        lines: [
          {
            math: 'x \\ge 1 \\iff d = x + 3 \\ge 4, \\qquad y \\ge 1 \\iff \\frac{20}{d} = y + 2 \\ge 3 \\iff d \\le \\frac{20}{3}',
            reason: 'Convert the positivity conditions $x \\ge 1, y \\ge 1$ directly into a two-sided interval $4 \\le d \\le 6$.',
          },
          {
            math: 'd \\in \\{4, 5\\} \\implies (x, y) \\in \\{(1, 3),\\; (2, 2)\\} \\qquad (2 \\text{ positive solutions})',
            reason: 'Only $d = 4$ and $d = 5$ lie in $[4, 6]$ among divisors of $20$; verify $1(3) + 2 + 9 = 14$ and $2(2) + 4 + 6 = 14$.',
            highlight: true,
          },
        ],
        math: [
          'x > 0 \\iff d = x + 3 \\ge 4, \\qquad y > 0 \\iff \\frac{20}{d} = y + 2 \\ge 3 \\iff d \\le 6',
          'd \\in \\{4, 5\\} \\implies (x, y) \\in \\{(1, 3),\\; (2, 2)\\} \\quad (2 \\text{ positive solutions})',
        ],
        note: 'Rewriting $x \\ge 1$ and $y \\ge 1$ as $4 \\le d \\le 6$ selects $d = 4 \\mapsto (1, 3)$ and $d = 5 \\mapsto (2, 2)$. Direct substitution confirms $1(3) + 2(1) + 3(3) = 14$ and $2(2) + 2(2) + 3(2) = 14$.',
        tag: 'w115-pos',
        chips: [{ text: 'Positive pairs: $(1, 3)$ and $(2, 2)$', tone: 'green', tag: 'w115-pos' }],
      },
    ],
    takeaway:
      'For $xy + ax + by = c$, add $ab$ to factor as $(x + b)(y + a) = c + ab$, include both signs of divisors over $\\mathbb{Z}^2$, and translate positivity constraints directly into an interval on $d = x + b$.',
    pitfall:
      'Two SFFT slips cost easy marks here: swapping the shifts to write $(x + 2)(y + 3)$ instead of $(x + 3)(y + 2)$ (check $3y$ comes from $3 \\cdot y$), and forgetting the $6$ negative divisors of $20$ when counting all solutions over $\\mathbb{Z}^2$ (which cuts $12$ down to $6$).',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
      { kind: 'motivates', target: '11/l1.1' },
    ],
  },

  // =========================================================================
  // LEVEL 2 (PART A): OFFICIAL ISI & CMI PAST YEAR QUESTIONS (14 items)
  // =========================================================================
  {
    id: 'l2.1',
    chapter: 11,
    badge: 'L2.1',
    title: 'Positive Integers ≤ 40 Not Differences of Positive Squares (CMI 2018)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2018, A5',
    isPyq: true,
    priority: 'essential',
    page: 424,
    statement:
      'List in increasing order all positive integers $n \\le 40$ such that $n$ cannot be written in the form $a^2 - b^2$, where $a$ and $b$ are **positive** integers.',
    hint:
      'Recall Theorem 11.1: over $\\mathbb{Z}$, $n = a^2 - b^2$ fails precisely for $n \\equiv 2 \\pmod{4}$. Now impose $a > b \\ge 1$ and check which small integers lose their only representation because $b = 0$ is excluded.',
    keyIdea:
      'Over $\\mathbb{Z}$, a difference of squares misses only $n \\equiv 2 \\pmod{4}$. Because the problem demands positive integers $a, b \\ge 1$, we must also check the small values whose only integer representations use $b = 0$, namely $n = 1$ and $n = 4$.',
    steps: [
      {
        label: '1. Construct All Valid Odd ≥ 3 and Multiples of 4 ≥ 8',
        whyMove:
          'First certify every representable residue class with explicit formulas obeying $a > b \\ge 1$, isolating only the small boundary cases and $n \\equiv 2 \\pmod{4}$ as potential exceptions.',
        lines: [
          {
            math: 'n = 2k + 1 \\ge 3 \\; (k \\ge 1) \\implies n = (k + 1)^2 - k^2 \\qquad (k + 1 > k \\ge 1)',
            reason: 'Consecutive positive squares represent every odd integer starting from $3 = 2^2 - 1^2$.',
          },
          {
            math: 'n = 4m \\ge 8 \\; (m \\ge 2) \\implies n = (m + 1)^2 - (m - 1)^2 \\qquad (m + 1 > m - 1 \\ge 1)',
            reason: 'Squares spaced by $2$ represent every multiple of $4$ starting from $8 = 3^2 - 1^2$.',
            highlight: true,
          },
        ],
        math: [
          'n = 2k + 1 \\ge 3 \\implies (k + 1)^2 - k^2 \\; (k \\ge 1), \\qquad n = 4m \\ge 8 \\implies (m + 1)^2 - (m - 1)^2 \\; (m \\ge 2)',
        ],
        note: 'Using $(k + 1)^2 - k^2$ for $k \\ge 1$ covers every odd integer $\\ge 3$, and $(m + 1)^2 - (m - 1)^2$ for $m \\ge 2$ covers every multiple of $4$ that is at least $8$, with both $a, b \\ge 1$.',
        tag: 'l2.1-valid',
        chips: [{ text: 'All odd ≥ 3 & 4m ≥ 8 work', tone: 'blue' }],
      },
      {
        label: '2. Rule Out n ≡ 2 (mod 4) Plus n = 1 and n = 4',
        whyMove:
          'Combine the standard mod-$4$ obstruction from Theorem 11.1 with strict positivity $a > b \\ge 1$, which removes the two small integers $1$ and $4$ whose sole representations require $b = 0$.',
        lines: [
          {
            math: 't^2 \\bmod 4 \\in \\{0, 1\\} \\implies (a^2 - b^2) \\bmod 4 \\in \\{0, 1, 3\\} \\implies n \\equiv 2 \\pmod{4} \\text{ impossible}',
            reason: 'No difference of two squares modulo $4$ can equal $2$, ruling out every $4t + 2$.',
          },
          {
            math: 'a > b \\ge 1 \\implies a \\ge 2,\\; b \\ge 1 \\implies a^2 - b^2 \\ge 2^2 - 1^2 = 3 > 1',
            reason: 'The smallest possible difference of positive squares is $3$, eliminating $n = 1$.',
          },
          {
            math: '(a - b)(a + b) = 4 \\implies a - b,\\; a + b \\text{ even},\\; a - b \\ge 2,\\; a + b \\ge 4 \\implies (a - b)(a + b) \\ge 8 > 4',
            reason: 'For $n = 4$, same-parity factors must both be even with $a + b > a - b \\ge 2$, forcing product $\\ge 8$ and eliminating $n = 4$.',
            highlight: true,
          },
        ],
        math: [
          'a^2 - b^2 \\equiv 0, 1, \\text{ or } 3 \\pmod{4} \\implies n \\equiv 2 \\pmod{4} \\text{ impossible}',
          'a > b \\ge 1 \\implies a^2 - b^2 \\ge 2^2 - 1^2 = 3 > 1; \\quad (a-b)(a+b)=4 \\; (\\text{both even}) \\ge 2\\cdot 4 = 8 > 4',
        ],
        note: 'Modulo $4$ excludes all $4t + 2$. In addition, $a > b \\ge 1$ makes $a^2 - b^2 \\ge 3$ (excluding $1$) and forces even factors of $4$ to have product at least $2 \\cdot 4 = 8$ (excluding $4$).',
        isKeyManipulation: true,
        tag: 'l2.1-forb',
        chips: [{ text: 'Forbidden: {1, 4} ∪ {4t + 2}', tone: 'red' }],
      },
      {
        label: '3. Enumerate All 12 Forbidden Integers ≤ 40',
        whyMove:
          'Merge the two boundary exceptions $\\{1, 4\\}$ with the arithmetic progression $4t + 2 \\le 40$ in strictly increasing order to satisfy the exact output format.',
        lines: [
          {
            math: '\\{4t + 2 : 0 \\le t \\le 9\\} = \\{2, 6, 10, 14, 18, 22, 26, 30, 34, 38\\} \\qquad (10 \\text{ values})',
            reason: 'List all ten positive integers $\\le 40$ satisfying $n \\equiv 2 \\pmod{4}$.',
          },
          {
            math: '1,\\; 2,\\; 4,\\; 6,\\; 10,\\; 14,\\; 18,\\; 22,\\; 26,\\; 30,\\; 34,\\; 38 \\qquad (12 \\text{ forbidden integers})',
            reason: 'Insert $1$ and $4$ into sorted order to obtain all $12$ non-representable positive integers $\\le 40$.',
            highlight: true,
          },
        ],
        math: [
          '1,\\; 2,\\; 4,\\; 6,\\; 10,\\; 14,\\; 18,\\; 22,\\; 26,\\; 30,\\; 34,\\; 38',
        ],
        note: 'Merging $\\{1, 4\\}$ with $\\{4t + 2 : 0 \\le t \\le 9\\}$ in increasing order gives these exact $12$ positive integers up to $40$.',
        isKeyManipulation: true,
        tag: 'l2.1-list',
        chips: [{ text: '12 exact numbers ≤ 40', tone: 'gold' }],
      },
    ],
    takeaway:
      'Always verify boundary values when switching from $\\mathbb{Z}$ to $\\mathbb{Z}_{>0}$: requiring $b \\ge 1$ removes $1 = 1^2 - 0^2$ and $4 = 2^2 - 0^2$ alongside all $n \\equiv 2 \\pmod{4}$.',
    pitfall:
      'Listing only the ten values $n \\equiv 2 \\pmod{4}$ up to $40$ and omitting $1$ and $4$ is the classic CMI 2018 trap: $1 = 1^2 - 0^2$ and $4 = 2^2 - 0^2$ use $b = 0$, which is forbidden by the requirement that $a$ and $b$ be positive integers.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
  {
    id: 'l2.2',
    chapter: 11,
    badge: 'L2.2',
    title: 'Parity-Split Square Squeezing on n⁶ + n⁴ + 1 (CMI 2019)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2019, A6',
    isPyq: true,
    priority: 'essential',
    page: 425,
    statement:
      'For what values of $n \\in \\mathbb{N}$ is $n^6 + n^4 + 1$ a square of a natural number? (Note $P(-n) = P(n)$ if negative integers are also allowed.)',
    hint:
      'Test $n = 0, 1, 2$ directly first. For $n \\ge 3$, compare $n^6 + n^4 + 1$ against $(n^3 + \\lfloor n/2 \\rfloor)^2$ and $(n^3 + \\lfloor n/2 \\rfloor + 1)^2$ by splitting into even $n = 2k$ and odd $n = 2k + 1$.',
    keyIdea:
      'For an even-degree polynomial $n^6 + n^4 + 1$, the binomial expansion $\\sqrt{n^6 + n^4 + 1} = n^3 + n/2 - \\dots$ tells us the nearest squares immediately. Because $n/2$ is a half-integer for odd $n$, splitting $n \\ge 3$ by parity traps $P(n)$ strictly between consecutive integer squares.',
    steps: [
      {
        label: '1. Test Small Values n = 0, 1, 2',
        whyMove:
          'Square-squeezing inequalities hold only past a finite threshold; checking $n = 0, 1, 2$ first captures the sporadic solution $n = 2$ (and $n = 0$ if $0 \\in \\mathbb{N}$) before squeezing $n \\ge 3$.',
        lines: [
          {
            math: 'P(n) := n^6 + n^4 + 1 \\implies P(0) = 1 = 1^2, \\qquad P(1) = 3 \\; (\\text{non-square})',
            reason: 'Evaluate $n = 0$ (square if $0 \\in \\mathbb{N}$) and rule out $n = 1$.',
          },
          {
            math: 'P(2) = 64 + 16 + 1 = 81 = 9^2 \\quad (\\text{valid solution } n = 2)',
            reason: 'Check $n = 2$, where $n^2/4 = 1$ lets $(n^3 + n/2)^2$ hit $P(2)$ with exact equality.',
            highlight: true,
          },
        ],
        math: [
          'P(n) := n^6 + n^4 + 1: \\quad P(0) = 1 = 1^2, \\quad P(1) = 3 \\; (\\text{not a square}), \\quad P(2) = 81 = 9^2',
        ],
        note: 'Evaluating small cases gives $P(2) = 81 = 9^2$ (and $P(0) = 1 = 1^2$ if $0 \\in \\mathbb{N}$), while $P(1) = 3$ is not a square. It remains to rule out all $n \\ge 3$.',
        tag: 'l2.2-small',
        chips: [{ text: 'n = 2 gives 81 = 9²', tone: 'green' }],
      },
      {
        label: '2. Case 1: Even n ≥ 4 (M = n³ + n/2 ∈ ℤ)',
        whyMove:
          'For even $n$, the asymptotic square root $M = n^3 + n/2$ is an exact integer whose square overshoots $P(n)$ by $n^2/4 - 1 > 0$, sandwiching $P(n)$ between $(M - 1)^2$ and $M^2$.',
        lines: [
          {
            math: 'M := n^3 + \\frac{n}{2} \\in \\mathbb{Z}_{>0} \\implies M^2 = n^6 + n^4 + \\frac{n^2}{4}',
            reason: 'Verify $M \\in \\mathbb{Z}$ for even $n$ and expand $M^2$ to match both leading terms $n^6 + n^4$.',
          },
          {
            math: 'n \\ge 4 \\implies \\frac{n^2}{4} \\ge 4 > 1 \\implies P(n) = n^6 + n^4 + 1 < M^2',
            reason: 'For even $n \\ge 4$, the excess $n^2/4 - 1$ is strictly positive, establishing the strict upper bound.',
          },
          {
            math: '(M - 1)^2 = M^2 - 2n^3 - n + 1 = n^6 + n^4 + 1 - \\left(2n^3 + n - \\frac{n^2}{4}\\right) < P(n) < M^2',
            reason: 'Since $2n^3 + n > n^2/4$ for all $n \\ge 1$, Theorem 11.4 traps $P(n)$ between consecutive squares $(M - 1)^2$ and $M^2$.',
            highlight: true,
          },
        ],
        math: [
          'M := n^3 + \\frac{n}{2} \\in \\mathbb{Z}_{>0} \\implies (M - 1)^2 = n^6 + n^4 + \\frac{n^2}{4} - 2n^3 - n + 1 < n^6 + n^4 + 1',
          'M^2 = n^6 + n^4 + \\frac{n^2}{4} > n^6 + n^4 + 1 \\quad \\left(\\text{since } \\frac{n^2}{4} \\ge 4 > 1\\right)',
        ],
        note: 'For even $n \\ge 4$, $M$ is an integer and $2n^3 + n > n^2/4$, so $(M - 1)^2 < P(n) < M^2$. No square lies strictly between consecutive integer squares, ruling out all even $n \\ge 4$.',
        isKeyManipulation: true,
        tag: 'l2.2-even',
        chips: [{ text: '(M−1)² < P(n) < M²', tone: 'blue' }],
      },
      {
        label: '3. Case 2: Odd n ≥ 3 (K = n³ + (n − 1)/2 ∈ ℤ)',
        whyMove:
          'For odd $n$, $n^3 + n/2$ is a half-integer, so floor and ceiling around it give consecutive integers $K = n^3 + (n - 1)/2$ and $K + 1$ whose squares straddle $P(n)$ strictly.',
        lines: [
          {
            math: 'K := n^3 + \\frac{n - 1}{2} \\in \\mathbb{Z}_{>0} \\implies K^2 = n^6 + n^4 - n^3 + \\frac{(n - 1)^2}{4}',
            reason: 'Take the integer floor $K$ for odd $n \\ge 3$ and expand $K^2$.',
          },
          {
            math: 'n \\ge 3 \\implies n^3 > \\frac{(n - 1)^2}{4} \\implies K^2 < n^6 + n^4 + 1 = P(n)',
            reason: 'Because $4n^3 > n^2 - 2n + 1$ holds for every $n \\ge 1$, we get the strict lower bound $K^2 < P(n)$.',
          },
          {
            math: '(K + 1)^2 = n^6 + n^4 + n^3 + \\frac{(n + 1)^2}{4} > n^6 + n^4 + 1 \\implies K^2 < P(n) < (K + 1)^2',
            reason: 'Since $n^3 + (n + 1)^2/4 \\ge 31 > 1$ for $n \\ge 3$, Theorem 11.4 eliminates all odd $n \\ge 3$, leaving $n = 2$ (and $0$).',
            highlight: true,
          },
        ],
        math: [
          'K := n^3 + \\frac{n - 1}{2} \\implies K^2 = n^6 + n^4 - n^3 + \\frac{(n - 1)^2}{4} < n^6 + n^4 + 1',
          '(K + 1)^2 = n^6 + n^4 + n^3 + \\frac{(n + 1)^2}{4} > n^6 + n^4 + 1',
        ],
        note: 'For odd $n \\ge 3$, $K$ is an integer, $n^3 > (n - 1)^2/4$, and $n^3 + (n + 1)^2/4 \\ge 31 > 1$, so $K^2 < P(n) < (K + 1)^2$. Thus the unique positive solution is $n = 2$ (or $n \\in \\{0, 2\\}$ if $0 \\in \\mathbb{N}$).',
        isKeyManipulation: true,
        tag: 'l2.2-odd',
        chips: [{ text: 'Unique n = 2 (in ℤ>0)', tone: 'gold' }],
      },
    ],
    takeaway:
      'When the asymptotic square root of a polynomial produces a half-integer term such as $n/2$, split into even and odd cases so the bounding expressions $Q(n)$ and $Q(n) + 1$ are genuine integers.',
    pitfall:
      'Writing $(n^3 + n/2 - 1)^2 < P(n) < (n^3 + n/2)^2$ for all $n \\ge 3$ is invalid when $n$ is odd because $n^3 + n/2 \\notin \\mathbb{Z}$; likewise, failing to check the finite window $n \\le 2$ before applying the $n \\ge 3$ bound misses the solution $n = 2$ ($P(2) = 81 = 9^2$) as well as $n = 0$ if $0 \\in \\mathbb{N}$.',
    relations: [
      { kind: 'requires', target: '11/thm-11.4' },
    ],
  },
  {
    id: 'l2.3',
    chapter: 11,
    badge: 'L2.3',
    title: 'Squares as Sums of Six Consecutive Naturals (CMI 2011)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2011, B3',
    isPyq: true,
    page: 425,
    statement:
      'Prove that there are infinitely many perfect squares that can be written as a sum of six consecutive natural numbers. Find the smallest such square.',
    hint:
      'Sum six consecutive natural numbers $n + (n + 1) + \\dots + (n + 5)$ to obtain $6n + 15 = k^2$. Note that $3 \\mid k$ and $k$ is odd, then write $k = 3(2t + 1)$ to express $n$ directly as a polynomial in $t$.',
    keyIdea:
      'Writing the six consecutive numbers as $n, n + 1, \\dots, n + 5$ gives a linear expression in $n$, namely $6n + 15 = 3(2n + 5) = k^2$. Because $n$ appears linearly, extracting $3 \\mid k$ and matching parity solves for $n$ directly as a quadratic in a free parameter $t$.',
    steps: [
      {
        label: '1. Express the Sum and Extract 3 | k',
        whyMove:
          'Writing the six consecutive terms starting at $n \\ge 1$ makes the equation linear in $n$; pulling out common prime factors and parity on $k$ will then solve for $n$ explicitly.',
        lines: [
          {
            math: 'n + (n + 1) + (n + 2) + (n + 3) + (n + 4) + (n + 5) = 6n + 15 = 3(2n + 5) = k^2',
            reason: 'Evaluate the six-term arithmetic series and factor out the visible common divisor $3$.',
          },
          {
            math: '3 \\mid k^2 \\implies 3 \\mid k \\implies k = 3m \\implies 2n + 5 = 3m^2',
            reason: 'Since $3$ is prime, set $k = 3m$ and cancel $3$ from both sides.',
          },
          {
            math: '2n + 5 \\text{ odd} \\implies 3m^2 \\text{ odd} \\implies m = 2t + 1 \\quad (t \\in \\mathbb{Z}_{\\ge 0})',
            reason: 'Compare parities of both sides to force $m$ odd, parametrizing all candidate $k = 3(2t + 1)$.',
            highlight: true,
          },
        ],
        math: [
          'n + (n + 1) + \\dots + (n + 5) = 6n + 15 = 3(2n + 5) = k^2',
          '3 \\mid k^2 \\implies 3 \\mid k \\implies k = 3m \\implies 2n + 5 = 3m^2',
        ],
        note: 'Setting $k = 3m$ reduces the equation to $2n + 5 = 3m^2$. Because $2n + 5$ is odd, $m^2$ and hence $m$ must be odd, so $m = 2t + 1$ for some integer $t \\ge 0$.',
        isKeyManipulation: true,
        tag: 'l2.3-sum',
        chips: [{ text: '2n + 5 = 3m², m odd', tone: 'blue' }],
      },
      {
        label: '2. Parametrize All Solutions via m = 2t + 1',
        whyMove:
          'Substituting $m = 2t + 1$ into $2n + 5 = 3m^2$ makes $3m^2 - 5$ even automatically, producing an explicit infinite polynomial family and exposing the positivity threshold on $t$.',
        lines: [
          {
            math: '2n + 5 = 3(2t + 1)^2 = 12t^2 + 12t + 3 \\implies n = 6t^2 + 6t - 1',
            reason: 'Expand $3(2t + 1)^2$, subtract $5$, and divide by $2$ to recover $n$ explicitly for every $t \\ge 0$.',
          },
          {
            math: 't = 0 \\implies n = -1 < 1 \\; (\\text{invalid}); \\qquad t \\ge 1 \\implies n = 6t^2 + 6t - 1 \\ge 11 \\ge 1',
            reason: 'Enforce the natural-number requirement $n \\ge 1$, excluding $t = 0$ while validating every $t \\ge 1$.',
          },
          {
            math: '6(6t^2 + 6t - 1) + 15 = 36t^2 + 36t + 9 = (6t + 3)^2 \\qquad (\\forall\\, t \\ge 1)',
            reason: 'Check the reverse implication: each $t \\ge 1$ generates a distinct perfect square $(6t + 3)^2$, proving infinitude.',
            highlight: true,
          },
        ],
        math: [
          '2n + 5 = 3(2t + 1)^2 = 12t^2 + 12t + 3 \\implies n = 6t^2 + 6t - 1',
          '6(6t^2 + 6t - 1) + 15 = 36t^2 + 36t + 9 = (6t + 3)^2',
        ],
        note: 'At $t = 0$ we get $n = -1 < 0$, which is not a natural number. For every $t \\ge 1$, $n = 6t^2 + 6t - 1 \\ge 11$ is positive, yielding infinitely many squares $(6t + 3)^2$.',
        isKeyManipulation: true,
        tag: 'l2.3-param',
        chips: [{ text: 'Squares (6t + 3)² ∀ t ≥ 1', tone: 'green' }],
      },
      {
        label: '3. Identify the Smallest Such Square (t = 1)',
        lines: [
          {
            math: 't \\ge 1 \\implies (6t + 3)^2 \\text{ strictly increasing} \\implies \\text{minimum occurs at } t = 1',
            reason: 'Monotonicity of $(6t + 3)^2$ on $t \\ge 1$ guarantees that $t = 1$ achieves the smallest square.',
          },
          {
            math: 't = 1 \\implies n = 11: \\qquad 11 + 12 + 13 + 14 + 15 + 16 = 81 = 9^2',
            reason: 'Evaluate at $t = 1$ ($n = 11$) to exhibit the smallest valid square $81 = 9^2$.',
            highlight: true,
          },
        ],
        math: [
          't = 1 \\implies n = 11: \\qquad 11 + 12 + 13 + 14 + 15 + 16 = 81 = 9^2',
        ],
        note: 'Since $(6t + 3)^2$ increases strictly with $t \\ge 1$, the least valid index $t = 1$ ($n = 11$) gives the smallest square: $11 + 12 + 13 + 14 + 15 + 16 = 81 = 9^2$.',
        tag: 'l2.3-min',
        chips: [{ text: 'Smallest square: 81 = 9²', tone: 'gold' }],
      },
    ],
    takeaway:
      'When an equation $an + b = k^2$ is linear in $n$, congruence conditions on $k$ parametrize every solution polynomially without needing Pell’s equation.',
    pitfall:
      'Plugging $t = 0$ ($m = 1$) into $n = 6t^2 + 6t - 1$ gives $n = -1$ and $k^2 = 9$, which fails because $-1, 0, 1, 2, 3, 4$ are not six consecutive natural numbers; forgetting to enforce $n \\ge 1$ falsely reports $9$ instead of $81$ as the smallest such square.',
    relations: [
      { kind: 'motivates', target: '11/l2.10' },
    ],
  },
  {
    id: 'l2.4',
    chapter: 11,
    badge: 'L2.4',
    title: 'Prime Factor Bound on p³ − p = n⁷ − n³ (CMI 2016)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2016, B6',
    isPyq: true,
    priority: 'essential',
    page: 426,
    statement:
      'Find all pairs $(p, n)$ of positive integers where $p$ is a prime number and $p^3 - p = n^7 - n^3$.',
    hint:
      'Factor both sides completely into $p(p - 1)(p + 1) = n^3(n - 1)(n + 1)(n^2 + 1)$. Since $p$ is prime, $p$ must divide one factor on the right, capping $p \\le n^2 + 1$; compare $p^3 - p$ with $n^7 - n^3$ for $n \\ge 3$.',
    keyIdea:
      'Both sides factor completely: $p(p - 1)(p + 1) = n^3(n - 1)(n + 1)(n^2 + 1)$. Since $p$ is prime, Euclid’s Lemma forces $p$ to divide one of the four factors on the right, capping $p \\le n^2 + 1$ and creating an immediate degree mismatch ($p^3 \\lesssim n^6$ versus $n^7$).',
    steps: [
      {
        label: '1. Factor Both Sides Completely and Check n = 1, 2',
        whyMove:
          'Both sides are difference-of-powers polynomials that split completely; factoring reveals every divisor of the right side, and checking $n = 1, 2$ finds all small solutions before the degree bound takes over.',
        lines: [
          {
            math: 'p^3 - p = p(p - 1)(p + 1), \\qquad n^7 - n^3 = n^3(n^4 - 1) = n^3(n - 1)(n + 1)(n^2 + 1)',
            reason: 'Factor both sides completely over $\\mathbb{Z}$ using $n^4 - 1 = (n^2 - 1)(n^2 + 1)$.',
          },
          {
            math: 'n = 1 \\implies p^3 - p = 0 \\; (\\text{impossible for prime } p \\ge 2)',
            reason: 'Rule out $n = 1$, since $p^3 - p \\ge 2^3 - 2 = 6 > 0$ for every prime $p$.',
          },
          {
            math: 'n = 2 \\implies p^3 - p = 128 - 8 = 120 = 5 \\cdot 4 \\cdot 6 \\implies (p, n) = (5, 2)',
            reason: 'Because $p \\mapsto p^3 - p$ is strictly increasing on $p \\ge 2$, $p = 5$ is the sole prime root at $n = 2$.',
            highlight: true,
          },
        ],
        math: [
          'p(p - 1)(p + 1) = n^3(n - 1)(n + 1)(n^2 + 1)',
          'n = 1 \\implies p^3 - p = 0 \\; (\\text{no prime}); \\qquad n = 2 \\implies p^3 - p = 120 \\implies p = 5',
        ],
        note: 'For $n = 1$, $p^3 - p = 0$ has no prime root. Since $p \\mapsto p^3 - p$ is strictly increasing ($3^3 - 3 = 24$, $5^3 - 5 = 120$, $7^3 - 7 = 336$), $n = 2$ gives $p = 5$ uniquely.',
        tag: 'l2.4-small',
        chips: [{ text: '(p, n) = (5, 2) works', tone: 'green' }],
      },
      {
        label: '2. Cap p ≤ n² + 1 via Euclid’s Lemma for n ≥ 3',
        whyMove:
          'Because $p$ is prime and divides a product of positive integers for $n \\ge 3$, Euclid’s Lemma forces $p$ to divide a single factor, bounding $p$ by the largest factor $n^2 + 1$.',
        lines: [
          {
            math: 'n \\ge 3 \\implies 0 < n - 1 < n < n + 1 < n^2 + 1',
            reason: 'Confirm all four distinct factors on the right-hand side are strictly positive and identify the largest one.',
          },
          {
            math: 'p \\mid n^3(n - 1)(n + 1)(n^2 + 1) \\xRightarrow{\\text{Euclid}} p \\mid n,\\; (n - 1),\\; (n + 1), \\text{ or } (n^2 + 1) \\implies p \\le n^2 + 1',
            reason: 'Primality of $p$ yields an explicit upper bound $p \\le n^2 + 1$ of degree $2$ in $n$.',
            highlight: true,
          },
        ],
        math: [
          'p \\mid n^3(n - 1)(n + 1)(n^2 + 1) \\implies p \\mid n,\\; (n - 1),\\; (n + 1), \\text{ or } (n^2 + 1) \\implies p \\le n^2 + 1',
        ],
        note: 'For $n \\ge 2$, the factors $n, n - 1, n + 1, n^2 + 1$ are all positive with largest element $n^2 + 1$. Because $p$ is prime, $p$ divides at least one of them, yielding $p \\le n^2 + 1$.',
        isKeyManipulation: true,
        tag: 'l2.4-cap',
        chips: [{ text: 'Euclid’s Lemma ⇒ p ≤ n² + 1', tone: 'blue' }],
      },
      {
        label: '3. Degree Inequality Rules Out All n ≥ 3',
        whyMove:
          'Bounding $p \\le n^2 + 1$ caps the left side at degree $6$ in $n$, whereas the right side has degree $7$; expanding their difference proves $p^3 - p < n^7 - n^3$ strictly for all $n \\ge 3$.',
        lines: [
          {
            math: 'p \\le n^2 + 1 \\implies p^3 - p \\le (n^2 + 1)^3 - (n^2 + 1) = n^6 + 3n^4 + 2n^2',
            reason: 'Apply monotonicity of $t \\mapsto t^3 - t$ for $t \\ge 1$ to cap the left-hand side by a degree-$6$ polynomial.',
          },
          {
            math: '(n^7 - n^3) - (n^6 + 3n^4 + 2n^2) = n^2\\bigl(n^4(n - 1) - 3n^2 - n - 2\\bigr)',
            reason: 'Subtract the upper bound from $n^7 - n^3$ and factor out $n^2$.',
          },
          {
            math: 'n \\ge 3 \\implies n^4(n - 1) \\ge 2n^4 \\ge 18n^2 > 3n^2 + n + 2 \\implies p^3 - p < n^7 - n^3 \\; (\\bot)',
            reason: 'The positive gap rules out every $n \\ge 3$, leaving $(p, n) = (5, 2)$ as the unique solution.',
            highlight: true,
          },
        ],
        math: [
          'p^3 - p \\le (n^2 + 1)^3 - (n^2 + 1) = n^6 + 3n^4 + 2n^2',
          '(n^7 - n^3) - (n^6 + 3n^4 + 2n^2) = n^2\\bigl(n^4(n - 1) - 3n^2 - n - 2\\bigr) > 0 \\quad (\\forall\\, n \\ge 3)',
        ],
        note: 'For $n \\ge 3$, we have $n^4(n - 1) \\ge 2n^4 \\ge 18n^2 > 3n^2 + n + 2$, so $p^3 - p < n^7 - n^3$ strictly. Hence $(p, n) = (5, 2)$ is the unique solution.',
        isKeyManipulation: true,
        tag: 'l2.4-kill',
        chips: [{ text: 'Unique solution (5, 2)', tone: 'gold' }],
      },
    ],
    takeaway:
      'Whenever a prime $p$ appears as a factor of one side in $p f(p) = \\prod Q_i(n)$, Euclid’s Lemma bounds $p \\le \\max Q_i(n)$ and reduces the problem to comparing polynomial degrees.',
    pitfall:
      'Using $p \\le n^2 + 1$ without checking small $n$ separately can drop $(p, n) = (5, 2)$, where $p = 5 = 2^2 + 1$ meets the upper bound with equality; also remember that $p \\mid n^3(n-1)(n+1)(n^2+1)$ implies $p$ divides one factor only because $p$ is prime (Euclid’s Lemma would fail for composite $p$).',
    relations: [
      { kind: 'requires', target: '11/thm-11.4' },
    ],
  },
  {
    id: 'l2.5',
    chapter: 11,
    badge: 'L2.5',
    title: 'Sum Equals Product Bound ∑aᵢ ≤ 2n (ISI UGB 2026)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2026, Q8',
    isPyq: true,
    priority: 'essential',
    page: 427,
    statement:
      'Let $n \\ge 2$ and let $a_1 \\le a_2 \\le \\dots \\le a_n$ be positive integers such that $\\sum_{i=1}^n a_i = \\prod_{i=1}^n a_i$. Prove that $\\sum_{i=1}^n a_i \\le 2n$ and determine when equality holds.',
    hint:
      'Separate the entries $b_1, \\dots, b_k \\ge 2$ from the $n - k$ ones, and use $\\sum a_i = \\prod a_i$ to express $n - k = \\prod b_i - \\sum b_i$. Substitute into $2n - \\sum a_i$ and analyze $k = 2$ (via SFFT) and $k \\ge 3$ separately.',
    keyIdea:
      'In a sum-equals-product equation, entries equal to $1$ increase the sum without changing the product. Separating out the $k$ entries $b_i \\ge 2$ lets us eliminate $n$ through $n - k = \\prod b_i - \\sum b_i$.\n\nSubstituting this into $2n - S$ yields $\\prod b_i - 2\\sum b_i + 2k$, which factors cleanly via SFFT when $k = 2$ and remains strictly positive for every $k \\ge 3$.',
    steps: [
      {
        label: '1. Compress All 1’s and Eliminate n from 2n − S',
        whyMove:
          'Because $1$’s leave the product unchanged while padding the sum, separating the $k$ entries $b_i \\ge 2$ lets the equation $\\sum a_i = \\prod a_i$ express $n$ entirely in terms of $(b_1, \\dots, b_k)$.',
        lines: [
          {
            math: 'a_1 = \\dots = a_{n-k} = 1, \\quad 2 \\le b_1 \\le \\dots \\le b_k; \\qquad (n - k) + \\sum_{i=1}^k b_i = \\prod_{i=1}^k b_i = S',
            reason: 'Separate the $n - k$ ones from the $k$ entries $\\ge 2$; $k = 0$ gives $n = 1$ and $k = 1$ gives $(n - 1) + b_1 = b_1 \\implies n = 1$, both violating $n \\ge 2$, so $k \\ge 2$.',
          },
          {
            math: 'n = k + \\prod_{i=1}^k b_i - \\sum_{i=1}^k b_i',
            reason: 'Solve the compressed sum-equals-product identity directly for $n$.',
          },
          {
            math: '2n - S = 2\\Bigl(k + \\prod_{i=1}^k b_i - \\sum_{i=1}^k b_i\\Bigr) - \\prod_{i=1}^k b_i = \\prod_{i=1}^k b_i - 2\\sum_{i=1}^k b_i + 2k',
            reason: 'Eliminate $n$ from the target gap $2n - S$, reducing the inequality to showing $\\prod_{i=1}^k b_i - 2\\sum_{i=1}^k b_i + 2k \\ge 0$.',
            highlight: true,
          },
        ],
        math: [
          '2 \\le b_1 \\le \\dots \\le b_k \\; (k \\ge 2), \\qquad (n - k) + \\sum_{i=1}^k b_i = \\prod_{i=1}^k b_i = S',
          '2n - S = 2\\Bigl(k + \\prod_{i=1}^k b_i - \\sum_{i=1}^k b_i\\Bigr) - \\prod_{i=1}^k b_i = \\prod_{i=1}^k b_i - 2\\sum_{i=1}^k b_i + 2k',
        ],
        note: 'Here $k = 0$ gives $n = 1$ and $k = 1$ gives $(n - 1) + b_1 = b_1 \\implies n = 1$, both violating $n \\ge 2$. Thus $k \\ge 2$, and eliminating $n$ removes all $1$’s from $2n - S$.',
        isKeyManipulation: true,
        tag: 'l2.5-comp',
        chips: [{ text: '2n − S = ∏bᵢ − 2∑bᵢ + 2k', tone: 'blue' }],
      },
      {
        label: '2. Case k = 2 Collapses via SFFT to (b₁ − 2)(b₂ − 2) ≥ 0',
        whyMove:
          'When $k = 2$, the expression $b_1 b_2 - 2b_1 - 2b_2 + 4$ is an exact SFFT product $(b_1 - 2)(b_2 - 2)$, simultaneously proving nonnegativity and characterizing equality.',
        lines: [
          {
            math: 'k = 2 \\implies 2n - S = b_1 b_2 - 2(b_1 + b_2) + 4 = (b_1 - 2)(b_2 - 2) \\ge 0',
            reason: 'Factor via SFFT (Theorem 11.1); since $2 \\le b_1 \\le b_2$, both factors are nonnegative.',
          },
          {
            math: '2n - S = 0 \\iff b_1 = 2 \\implies (n - 2) + 2 + b_2 = 2b_2 \\iff b_2 = n',
            reason: 'Equality forces the smaller factor $b_1 - 2$ to vanish, fixing $b_1 = 2$ and hence $b_2 = n$.',
          },
          {
            math: '\\text{Equality tuple: } (a_1, \\dots, a_n) = (1, 1, \\dots, 1, 2, n) \\qquad (\\forall\\, n \\ge 2)',
            reason: 'Reinsert the $n - 2$ ones to recover the exact equality family (giving $(2, 2)$ at $n = 2$).',
            highlight: true,
          },
        ],
        math: [
          '2n - S = b_1 b_2 - 2(b_1 + b_2) + 4 = (b_1 - 2)(b_2 - 2) \\ge 0',
        ],
        note: 'Since $2 \\le b_1 \\le b_2$, equality holds if and only if $b_1 = 2$, which forces $(n - 2) + 2 + b_2 = 2b_2$ and hence $b_2 = n$, giving $(a_1, \\dots, a_n) = (1, 1, \\dots, 1, 2, n)$.',
        isKeyManipulation: true,
        tag: 'l2.5-k2',
        chips: [
          { text: '(b₁ − 2)(b₂ − 2) ≥ 0', tone: 'green' },
          { text: 'Equality: (1,…,1, 2, n)', tone: 'gold' },
        ],
      },
      {
        label: '3. Case k ≥ 3 Is Strictly Positive (Monotonicity from All 2’s)',
        whyMove:
          'For $k \\ge 3$, check the discrete increment of $\\prod_{i=1}^k b_i - 2\\sum_{i=1}^k b_i + 2k$ in each coordinate: because the product grows faster than twice the sum, the minimum occurs at $(2, \\dots, 2)$ where $2^k - 2k > 0$.',
        lines: [
          {
            math: '\\text{Increasing } b_1 \\text{ by } 1 \\text{ changes } \\prod_{i=1}^k b_i - 2\\sum_{i=1}^k b_i + 2k \\text{ by } \\Bigl(\\prod_{i=2}^k b_i\\Bigr) - 2 \\ge 2^{k-1} - 2 \\ge 2 > 0',
            reason: 'Since $k \\ge 3$ and every $b_i \\ge 2$, incrementing any coordinate (by symmetry, say $b_1$) strictly increases the gap.',
          },
          {
            math: '2n - S = \\prod_{i=1}^k b_i - 2\\sum_{i=1}^k b_i + 2k \\ge 2^k - 2(2k) + 2k = 2^k - 2k',
            reason: 'Stepping every coordinate down to $2$ yields the lower bound $2^k - 2k$ attained only at $(b_1, \\dots, b_k) = (2, \\dots, 2)$.',
          },
          {
            math: 'k \\ge 3 \\implies 2^k - 2k > 0 \\implies S < 2n \\quad (\\text{strict inequality, no equality for } k \\ge 3)',
            reason: 'By induction $2^k > 2k$ for all $k \\ge 3$ ($8 > 6$), proving strict inequality $S < 2n$ with no equality cases for $k \\ge 3$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Increment in } b_1:\\; \\Bigl(\\prod_{i=2}^k b_i\\Bigr) - 2 \\ge 2^{k-1} - 2 \\ge 2 > 0',
          '2n - S = \\prod_{i=1}^k b_i - 2\\sum_{i=1}^k b_i + 2k \\ge 2^k - 4k + 2k = 2^k - 2k > 0 \\quad (\\forall\\, k \\ge 3)',
        ],
        note: 'By symmetry, incrementing any coordinate $b_i$ by $1$ increases $\\prod_{i=1}^k b_i - 2\\sum_{i=1}^k b_i + 2k$ by at least $2^{k-1} - 2 > 0$. Evaluating at the minimum point $(2, \\dots, 2)$ gives $2^k - 2k > 0$ for every $k \\ge 3$ (since $2^3 = 8 > 6$), so $S < 2n$ strictly.',
        isKeyManipulation: true,
        tag: 'l2.5-k3',
        chips: [{ text: 'k ≥ 3 ⇒ 2n − S ≥ 2ᵏ − 2k > 0', tone: 'violet' }],
      },
    ],
    takeaway:
      'In $\\sum a_i = \\prod a_i$ problems, isolate the entries $b_i \\ge 2$ and eliminate $n$ via $n - k = \\prod b_i - \\sum b_i$; the boundary case $k = 2$ reduces immediately to SFFT.',
    pitfall:
      'Forgetting to rule out $k = 0$ and $k = 1$ (where every entry, or all but one, equals $1$) leaves a gap in $k \\ge 2$; and in the equality characterization, remember that $b_1 = 2$ forces $b_2 = n$ for any $n \\ge 2$, giving $(1, \\dots, 1, 2, n)$ (including $(2, 2)$ at $n = 2$, not only $n \\ge 3$).',
    relations: [
      { kind: 'requires', target: '11/lem-11.3' },
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
  {
    id: 'l2.6',
    chapter: 11,
    badge: 'L2.6',
    title: 'Pairwise Coprime Right Triangles with (c − b) | a (ISI UGB 2020)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2020, Q7',
    isPyq: true,
    page: 427,
    statement:
      'Consider a right-angled triangle with integer-valued sides $a < b < c$ where $a, b, c$ are pairwise coprime. Let $d = c - b$. Suppose $d$ divides $a$.\n(a) Prove that $d \\le 2$.\n(b) Find all such triangles (all possible triplets $(a, b, c)$) with perimeter less than $100$.',
    hint:
      'Rewrite $a^2 = c^2 - b^2 = d(c + b)$ with $d = c - b$ and set $a = dk$ to solve for $2b$ and $2c$ in terms of $d$ and $k$. Use pairwise coprimality of $(a, b, c)$ to rule out odd primes dividing $d$ and $4 \\mid d$, then list perimeters under $100$.',
    keyIdea:
      'Because $d = c - b$ appears naturally in $a^2 = c^2 - b^2 = (c - b)(c + b)$, writing $a = dk$ solves directly for $2b = d(k^2 - 1)$ and $2c = d(k^2 + 1)$ without needing the full Pythagorean parametrization. Pairwise coprimality then eliminates every odd prime dividing $d$ as well as $4 \\mid d$.',
    steps: [
      {
        label: '1. Express b and c Directly via a = dk',
        whyMove:
          'Because the problem directly highlights $d = c - b$, factoring $a^2 = (c - b)(c + b)$ and substituting $a = dk$ solves for $2b$ and $2c$ in two lines without introducing auxiliary Pythagorean parameters.',
        lines: [
          {
            math: 'a^2 = c^2 - b^2 = (c - b)(c + b) = d(c + b), \\qquad a = dk \\; (k \\in \\mathbb{Z}_{>0})',
            reason: 'Factor $c^2 - b^2$ to expose $d = c - b$ and express the divisibility $d \\mid a$ as $a = dk$.',
          },
          {
            math: 'd^2 k^2 = d(c + b) \\implies c + b = dk^2, \\qquad c - b = d',
            reason: 'Divide by $d > 0$ to obtain a linear system for $b$ and $c$ in terms of $d$ and $k$.',
          },
          {
            math: '2b = d(k^2 - 1), \\qquad 2c = d(k^2 + 1)',
            reason: 'Subtract and add the two equations to express $2b$ and $2c$ as explicit multiples of $d$.',
            highlight: true,
          },
        ],
        math: [
          'a^2 = (c - b)(c + b) = d(c + b), \\quad a = dk \\implies c + b = dk^2, \\quad c - b = d',
          '2b = d(k^2 - 1), \\qquad 2c = d(k^2 + 1)',
        ],
        note: 'Cancelling $d$ from $d^2 k^2 = d(c + b)$ yields $c + b = dk^2$. Adding and subtracting $c - b = d$ expresses $2b$ and $2c$ directly in terms of $d$ and $k$.',
        isKeyManipulation: true,
        tag: 'l2.6-eq',
        chips: [{ text: '2b = d(k²−1), 2c = d(k²+1)', tone: 'blue' }],
      },
      {
        label: '2. Pairwise Coprimality Forces d ∈ {1, 2}',
        whyMove:
          'Because $d$ divides both $a = dk$ and $2b = d(k^2 - 1)$, pairwise coprimality $\\gcd(a, b) = 1$ strips away every odd prime factor of $d$ and any factor of $4$, pinning $d \\in \\{1, 2\\}$.',
        lines: [
          {
            math: 'p \\text{ odd prime} \\mid d \\implies p \\mid a = dk \\text{ and } p \\mid 2b = d(k^2 - 1) \\implies p \\mid \\gcd(a, b) = 1 \\; (\\bot)',
            reason: 'Since $\\gcd(p, 2) = 1$, $p \\mid 2b$ forces $p \\mid b$, contradicting $\\gcd(a, b) = 1$.',
          },
          {
            math: '4 \\mid d \\implies 2 \\mid a \\text{ and } 4 \\mid 2b \\implies 2 \\mid b \\implies 2 \\mid \\gcd(a, b) = 1 \\; (\\bot)',
            reason: 'If $4 \\mid d$, one factor of $2$ survives cancelling $2$ from $2b = d(k^2 - 1)$, forcing $2 \\mid \\gcd(a, b)$.',
          },
          {
            math: 'd \\text{ has no odd prime factor and } 4 \\nmid d \\implies d \\in \\{1, 2\\} \\implies d \\le 2',
            reason: 'Every positive integer with no odd prime factor and $4 \\nmid d$ equals $1$ or $2$, proving part (a).',
            highlight: true,
          },
        ],
        math: [
          'p \\text{ odd prime} \\mid d \\implies p \\mid a = dk,\\; p \\mid 2b = d(k^2-1) \\implies p \\mid \\gcd(a, b) = 1 \\; (\\bot)',
          '4 \\mid d \\implies 2 \\mid a \\text{ and } 4 \\mid 2b \\implies 2 \\mid \\gcd(a, b) = 1 \\; (\\bot) \\implies d \\in \\{1, 2\\}',
        ],
        note: 'Any odd prime dividing $d$ divides both $a$ and $2b$ (hence $b$), and $4 \\mid d$ forces $2$ to divide both $a$ and $b$, each contradicting $\\gcd(a, b) = 1$. Therefore $d \\in \\{1, 2\\}$, proving $d \\le 2$.',
        isKeyManipulation: true,
        tag: 'l2.6-d2',
        chips: [{ text: 'd ∈ {1, 2}', tone: 'green' }],
      },
      {
        label: '3. Enumerate Case d = 1 (Perimeter < 100)',
        whyMove:
          'When $d = 1$, parity forces $k = 2m + 1$ ($m \\ge 1$), which satisfies $a < b < c$ and pairwise coprimality for every $m \\ge 1$, leaving only the perimeter bound $4m^2 + 6m + 2 < 100$.',
        lines: [
          {
            math: 'd = 1 \\implies 2b = k^2 - 1 \\text{ even} \\implies k = 2m + 1 \\; (m \\ge 1)',
            reason: 'Integrality of $b$ forces $k$ odd, and $b > 0$ requires $k \\ge 3$, so write $k = 2m + 1$ with $m \\ge 1$.',
          },
          {
            math: '(a, b, c) = (2m + 1,\\; 2m^2 + 2m,\\; 2m^2 + 2m + 1) \\implies a + b + c = 4m^2 + 6m + 2',
            reason: 'Evaluate the triple and its perimeter; for all $m \\ge 1$, $b - a = 2m^2 - 1 \\ge 1$ gives $a < b < c$, while $c - b = 1$ forces $\\gcd(b, c) = 1$ and hence pairwise coprimality (Def 11.5).',
          },
          {
            math: '4m^2 + 6m + 2 < 100 \\iff m \\in \\{1, 2, 3, 4\\} \\implies (3, 4, 5),\\; (5, 12, 13),\\; (7, 24, 25),\\; (9, 40, 41)',
            reason: 'Check $m = 4$ (perimeter $90 < 100$) and $m = 5$ (perimeter $132 \\ge 100$), yielding $4$ valid triangles.',
            highlight: true,
          },
        ],
        math: [
          'k = 2m + 1 \\; (m \\ge 1) \\implies (a, b, c) = (2m + 1,\\; 2m^2 + 2m,\\; 2m^2 + 2m + 1)',
          '4m^2 + 6m + 2 < 100 \\iff m \\in \\{1, 2, 3, 4\\} \\implies (3,4,5),\\; (5,12,13),\\; (7,24,25),\\; (9,40,41)',
        ],
        note: 'For $d = 1$, $k$ must be odd so that $2b = k^2 - 1$ is even; writing $k = 2m + 1$ ($m \\ge 1$) satisfies $a < b < c$ and $\\gcd(b, c) = 1$, yielding $4$ valid triangles.',
        tag: 'l2.6-c1',
        chips: [{ text: 'd = 1: 4 triangles', tone: 'violet' }],
      },
      {
        label: '4. Enumerate Case d = 2 (Enforce a < b < c)',
        whyMove:
          'When $d = 2$, odd $k$ makes all three sides even (violating coprimality), while even $k = 2m$ still produces the reversed triple $(4, 3, 5)$ at $m = 1$ unless we enforce $a < b$ explicitly.',
        lines: [
          {
            math: 'd = 2 \\implies (a, b, c) = (2k,\\; k^2 - 1,\\; k^2 + 1); \\qquad k \\text{ odd} \\implies 2 \\mid a, b, c \\; (\\bot) \\implies k = 2m',
            reason: 'Rule out odd $k$ by pairwise coprimality so $k = 2m$, giving $(4m, 4m^2 - 1, 4m^2 + 1)$; since $b$ and $c$ are consecutive odd integers ($c - b = 2$), $\\gcd(b, c) = 1$ upgrades to pairwise coprimality by Def 11.5.',
          },
          {
            math: 'a < b \\iff 4m < 4m^2 - 1 \\iff m \\ge 2; \\qquad a + b + c = 8m^2 + 4m < 100 \\iff m \\le 3',
            reason: 'Enforce both the strict ordering $a < b$ (dropping $m = 1$, i.e. $(4, 3, 5)$) and the perimeter bound ($m = 4 \\mapsto 144$).',
          },
          {
            math: 'm \\in \\{2, 3\\} \\mapsto (8, 15, 17),\\; (12, 35, 37) \\implies 6 \\text{ triangles total}',
            reason: 'Combine the $4$ triples from $d = 1$ with these $2$ triples from $d = 2$ for the full list of $6$ triangles.',
            highlight: true,
          },
        ],
        math: [
          'k = 2m \\; (m \\ge 1) \\implies (a, b, c) = (4m,\\; 4m^2 - 1,\\; 4m^2 + 1)',
          '8m^2 + 4m < 100,\\; a < b \\iff m \\in \\{2, 3\\} \\implies (8, 15, 17),\\; (12, 35, 37)',
        ],
        note: 'If $k$ were odd, then $a, b, c$ would all be even, violating coprimality; thus $k = 2m$. Checking $a < b$ excludes $m = 1$, which gives $(4, 3, 5)$. In total there are $6$ triangles: $(3,4,5), (5,12,13), (7,24,25), (9,40,41), (8,15,17), (12,35,37)$.',
        isKeyManipulation: true,
        tag: 'l2.6-c2',
        chips: [{ text: '6 triangles total (drop (4,3,5))', tone: 'gold' }],
      },
    ],
    takeaway:
      'Factoring $a^2 = (c - b)(c + b)$ handles conditions involving $c - b$ directly, and checking strict side ordering $a < b < c$ at the end catches reversed triples such as $(4, 3, 5)$.',
    pitfall:
      'In the $d = 2$ family $(4m, 4m^2 - 1, 4m^2 + 1)$, enforce the strict ordering $a < b < c$. Letting $m = 1$ slip through produces $(4, 3, 5)$ with $a > b$, duplicating the $3$-$4$-$5$ triangle already counted under $d = 1$.\n\nWhen proving $d \\le 2$, remember to rule out $4 \\mid d$ separately from odd prime divisors of $d$, since a factor of $2$ cancels in $2b = d(k^2 - 1)$.',
    relations: [
      { kind: 'requires', target: '11/def-11.5' },
      { kind: 'requires', target: '11/thm-11.7' },
      { kind: 'motivates', target: '11/l2.7' },
    ],
  },
  {
    id: 'l2.7',
    chapter: 11,
    badge: 'L2.7',
    title: 'Pythagorean Triple with c − b = 1 Divisibility (ISI UGB 2018)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2018, Q7',
    isPyq: true,
    priority: 'essential',
    page: 429,
    statement:
      'Let $a, b, c \\in \\mathbb{N}$ be such that $a^2 + b^2 = c^2$ and $c - b = 1$. Prove that:\n(i) $a$ is odd,\n(ii) $b$ is divisible by $4$,\n(iii) $a^b + b^a$ is divisible by $c$.',
    hint:
      'Substitute $c = b + 1$ into $a^2 + b^2 = c^2$ to get $a^2 = 2b + 1 = 2c - 1$. Use this single equation to deduce $a$ is odd, check $a^2 \\equiv 1 \\pmod{8}$ for $4 \\mid b$, and reduce $a^b + b^a$ modulo $c$ using $b \\equiv -1$ and $a^2 \\equiv -1 \\pmod{c}$.',
    keyIdea:
      'Substituting $c = b + 1$ into $a^2 = c^2 - b^2$ immediately expresses $a^2 = 2b + 1 = 2c - 1$. That single identity yields parity of $a$, divisibility $4 \\mid b$, and the simultaneous congruences $b \\equiv -1$ and $a^2 \\equiv -1 \\pmod{c}$, which evaluate $a^b + b^a \\pmod{c}$ directly.',
    steps: [
      {
        label: '1. Prove (i) a Is Odd and (ii) 4 | b',
        whyMove:
          'Plugging $c - b = 1$ into $a^2 = (c - b)(c + b)$ expresses $a^2$ linearly in $b$; comparing parities proves (i), and squaring $a = 2k + 1$ delivers $b = 2k(k + 1)$ for (ii).',
        lines: [
          {
            math: 'a^2 = c^2 - b^2 = (c - b)(c + b) = 1 \\cdot (2b + 1) = 2b + 1',
            reason: 'Factor $c^2 - b^2$ and substitute $c = b + 1$ to relate $a^2$ directly to $2b + 1$.',
          },
          {
            math: 'a^2 = 2b + 1 \\equiv 1 \\pmod{2} \\implies a \\text{ is odd} \\implies a = 2k + 1 \\; (k \\ge 1)',
            reason: 'An odd square has an odd root, proving part (i) and parametrizing $a = 2k + 1$.',
          },
          {
            math: '2b + 1 = (2k + 1)^2 = 4k^2 + 4k + 1 \\implies b = 2k(k + 1) \\implies 4 \\mid b',
            reason: 'Since one of the consecutive integers $k, k + 1$ is even, $2 \\mid k(k + 1)$ and hence $4 \\mid b$, proving part (ii).',
            highlight: true,
          },
        ],
        math: [
          'a^2 = c^2 - b^2 = (c - b)(c + b) = 2b + 1 \\implies a \\text{ odd } (a = 2k + 1,\\; k \\ge 1)',
          '2b + 1 = (2k + 1)^2 = 4k^2 + 4k + 1 \\implies b = 2k(k + 1) \\implies 4 \\mid b',
        ],
        note: 'Since $a^2 = 2b + 1$ is odd, $a = 2k + 1$ is odd. Solving for $b$ gives $b = 2k(k + 1)$, and because one of the consecutive integers $k, k + 1$ is even, we obtain $4 \\mid b$.',
        isKeyManipulation: true,
        tag: 'l2.7-i-ii',
        chips: [
          { text: 'a = 2k + 1 odd', tone: 'blue' },
          { text: 'b = 2k(k + 1) ⇒ 4 | b', tone: 'green' },
        ],
      },
      {
        label: '2. Deduce Congruences b ≡ −1 and a² ≡ −1 (mod c)',
        whyMove:
          'To test divisibility of $a^b + b^a$ by $c$, translate both $b = c - 1$ and $a^2 = 2b + 1$ into congruences modulo $c$ so each base collapses to $-1$.',
        lines: [
          {
            math: 'c - b = 1 \\implies b = c - 1 \\equiv -1 \\pmod{c}',
            reason: 'Rewrite $c - b = 1$ directly as the congruence $b \\equiv -1 \\pmod{c}$.',
          },
          {
            math: 'a^2 = 2b + 1 = 2(c - 1) + 1 = 2c - 1 \\equiv -1 \\pmod{c}',
            reason: 'Substitute $b = c - 1$ into $a^2 = 2b + 1$ to show $a^2 \\equiv -1 \\pmod{c}$ as well.',
            highlight: true,
          },
        ],
        math: [
          'b = c - 1 \\equiv -1 \\pmod{c}, \\qquad a^2 = 2b + 1 = 2(c - 1) + 1 = 2c - 1 \\equiv -1 \\pmod{c}',
        ],
        note: 'Since $c - b = 1$, we have $b \\equiv -1 \\pmod{c}$. Replacing $b$ by $c - 1$ inside $a^2 = 2b + 1$ gives $a^2 = 2c - 1 \\equiv -1 \\pmod{c}$ as well.',
        isKeyManipulation: true,
        tag: 'l2.7-modc',
        chips: [{ text: 'a² ≡ b ≡ −1 (mod c)', tone: 'violet' }],
      },
      {
        label: '3. Prove (iii) c | (aᵇ + bᵃ)',
        whyMove:
          'Parts (i) and (ii) were engineered specifically for the signs of $(-1)^{b/2}$ and $(-1)^a$: writing $b = 4m$ makes $b/2 = 2m$ even so the two signs cancel modulo $c$.',
        lines: [
          {
            math: 'b = 4m \\; (m \\in \\mathbb{Z}_{>0}) \\implies a^b = (a^2)^{2m} \\equiv (-1)^{2m} = +1 \\pmod{c}',
            reason: 'Use $4 \\mid b$ from part (ii) so the exponent $2m$ on $a^2 \\equiv -1$ is even, giving $+1 \\pmod{c}$.',
          },
          {
            math: 'a \\text{ odd} \\implies b^a \\equiv (-1)^a = -1 \\pmod{c}',
            reason: 'Use part (i) ($a$ odd) together with $b \\equiv -1 \\pmod{c}$ to evaluate the second term as $-1 \\pmod{c}$.',
          },
          {
            math: 'a^b + b^a \\equiv 1 + (-1) = 0 \\pmod{c} \\implies c \\mid (a^b + b^a)',
            reason: 'Add the two congruences modulo $c$ to prove part (iii).',
            highlight: true,
          },
        ],
        math: [
          'b = 4m,\\; a \\text{ odd} \\implies a^b + b^a = (a^2)^{2m} + b^a \\equiv (-1)^{2m} + (-1)^a = 1 + (-1) = 0 \\pmod{c}',
        ],
        note: 'Writing $b = 4m$ and using that $a$ is odd, we reduce $(a^2)^{2m} \\equiv (-1)^{2m} = 1$ and $b^a \\equiv (-1)^a = -1$ modulo $c$, so $a^b + b^a \\equiv 0 \\pmod{c}$.',
        isKeyManipulation: true,
        tag: 'l2.7-iii',
        chips: [{ text: '$(-1)^{2m} + (-1)^a \\equiv 0 \\pmod{c}$', tone: 'gold' }],
      },
    ],
    takeaway:
      'Every Pythagorean triple with $c - b = 1$ satisfies $a^2 = 2b + 1 = 2c - 1$, which simultaneously gives $4 \\mid b$ and the pair of congruences $a^2 \\equiv b \\equiv -1 \\pmod{c}$.',
    pitfall:
      'In part (iii), only showing $2 \\mid b$ (instead of $4 \\mid b$) is insufficient to sign-evaluate $(a^2)^{b/2} \\equiv (-1)^{b/2} \\pmod{c}$: you need $b/2$ to be even so $(-1)^{b/2} = +1$ cancels $b^a \\equiv (-1)^a = -1 \\pmod{c}$.',
  },
  {
    id: 'l2.8',
    chapter: 11,
    badge: 'L2.8',
    title: 'Characterization of Sums of Consecutive Positive Integers (ISI UGB 2019)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2019, Q1',
    isPyq: true,
    page: 429,
    statement:
      'Prove that the positive integers $n$ that **cannot** be written as a sum of $r$ consecutive positive integers, with $r > 1$, are precisely those of the form $n = 2^l$ for some $l \\ge 0$.',
    hint:
      'Write a sum of $r > 1$ consecutive positive integers starting at $a + 1$ using the arithmetic-series formula to get $2n = r(2a + r + 1)$. Inspect the parities of the two factors to link representations bijectively to odd divisors $m \\ge 3$ of $n$.',
    keyIdea:
      'Writing $(a + 1) + \\dots + (a + r) = n$ with the arithmetic-series formula converts the problem into the factorization $2n = r(2a + r + 1)$.\n\nSince $r$ and $2a + r + 1$ differ by the odd integer $2a + 1$, valid sums with $r \\ge 2$ correspond bijectively to opposite-parity factorizations of $2n$ whose factors are both at least $2$.',
    steps: [
      {
        label: '1. Convert Sum to Opposite-Parity Factorization 2n = uv',
        whyMove:
          'Expressing a consecutive sum via the arithmetic-series formula clears the denominator $2$ and converts the problem into factoring $2n$ into two integers of opposite parity.',
        lines: [
          {
            math: '(a + 1) + (a + 2) + \\dots + (a + r) = \\frac{r(2a + r + 1)}{2} = n \\iff 2n = r(2a + r + 1)',
            reason: 'Index the $r \\ge 2$ consecutive positive integers starting at $a + 1$ ($a \\ge 0$) and double both sides.',
          },
          {
            math: 'u := r, \\qquad v := 2a + r + 1 \\implies uv = 2n, \\qquad v - u = 2a + 1 \\ge 1 \\text{ (odd)}',
            reason: 'Because $v - u = 2a + 1$ is odd and positive, $u$ and $v$ have opposite parity and satisfy $2 \\le u < v$.',
            highlight: true,
          },
        ],
        math: [
          '\\sum_{j=1}^{r}(a + j) = \\frac{r(2a + r + 1)}{2} = n \\iff 2n = r(2a + r + 1) \\quad (a \\ge 0,\\; r \\ge 2)',
        ],
        note: 'Setting $u = r$ and $v = 2a + r + 1$ gives $uv = 2n$ with $v - u = 2a + 1 \\ge 1$ odd, so $u$ and $v$ have opposite parity and satisfy $2 \\le u < v$.',
        isKeyManipulation: true,
        tag: 'l2.8-fac',
        chips: [{ text: '2n = uv, u ≢ v (mod 2), 2 ≤ u < v', tone: 'blue' }],
      },
      {
        label: '2. Necessity: Powers of 2 Have No Such Factorization',
        whyMove:
          'Every opposite-parity factorization of $2n$ requires an odd divisor of $2n$ greater than $1$; when $n = 2^l$, the sole odd divisor of $2^{l+1}$ is $1$, blocking $2 \\le u < v$.',
        lines: [
          {
            math: 'n = 2^l \\; (l \\ge 0) \\implies 2n = 2^{l+1} = uv',
            reason: 'Substitute $n = 2^l$ into $uv = 2n$; every positive divisor of $2^{l+1}$ is itself a power of $2$.',
          },
          {
            math: 'u \\not\\equiv v \\pmod{2} \\implies \\min(u, v) = 1 \\quad (\\text{violates } u \\ge 2) \\; (\\bot)',
            reason: 'The only odd divisor of $2^{l+1}$ is $1$, forcing $u = 1$ and contradicting $r = u \\ge 2$.',
            highlight: true,
          },
        ],
        math: [
          'n = 2^l \\implies 2n = 2^{l+1} = uv \\; (u \\not\\equiv v \\pmod{2}) \\implies \\text{odd factor} = 1 \\; (\\text{violates } 2 \\le u < v)',
        ],
        note: 'When $n = 2^l$, the only odd divisor of $2n = 2^{l+1}$ is $1$, so no opposite-parity factorization with $2 \\le u < v$ exists. Hence powers of $2$ admit no representation with $r > 1$.',
        isKeyManipulation: true,
        tag: 'l2.8-nec',
        chips: [{ text: 'n = 2ˡ ⇒ odd factor forced to 1', tone: 'red' }],
      },
      {
        label: '3. Sufficiency: Every Non-Power-of-2 Works Explicitly',
        whyMove:
          'Conversely, any integer $n$ that is not a power of $2$ carries an odd factor $m \\ge 3$; assigning the smaller of $2^{l+1}$ and $m$ to $r$ guarantees $a = (v - u - 1)/2 \\ge 0$ so all summands stay positive.',
        lines: [
          {
            math: 'n \\neq 2^l \\implies n = 2^l m \\quad (l \\ge 0,\\; m \\ge 3 \\text{ odd}) \\implies 2n = 2^{l+1} \\cdot m',
            reason: 'Strip all powers of $2$ out of $n$ to expose an odd factor $m \\ge 3$, giving two factors $\\ge 2$ of opposite parity.',
          },
          {
            math: 'u := \\min(2^{l+1}, m) \\ge 2, \\qquad v := \\max(2^{l+1}, m) > u, \\qquad u \\not\\equiv v \\pmod{2}',
            reason: 'Order the two factors so $v - u$ is a positive odd integer, ensuring $a \\ge 0$ is an integer.',
          },
          {
            math: 'r := u \\ge 2, \\quad a := \\frac{v - u - 1}{2} \\ge 0 \\implies \\sum_{j=1}^{r}(a + j) = \\frac{u(2a + u + 1)}{2} = \\frac{uv}{2} = n',
            reason: 'Verify directly that the $r$ consecutive positive integers $a + 1, \\dots, a + r$ sum to $n$.',
            highlight: true,
          },
        ],
        math: [
          'n = 2^l m \\; (m \\ge 3 \\text{ odd}); \\qquad u := \\min(2^{l+1}, m) \\ge 2, \\quad v := \\max(2^{l+1}, m) > u',
          'r := u \\ge 2, \\qquad a := \\frac{v - u - 1}{2} \\ge 0 \\implies (a + 1) + \\dots + (a + r) = n',
        ],
        note: 'If $n$ is not a power of $2$, write $n = 2^l m$ with $m \\ge 3$ odd. Then $2^{l+1}$ and $m$ are distinct integers $\\ge 2$ of opposite parity, so setting $r = u$ and $a = (v - u - 1)/2$ gives an explicit valid sum.',
        isKeyManipulation: true,
        tag: 'l2.8-suff',
        chips: [{ text: 'Odd factor m ≥ 3 ⇒ exact solution', tone: 'green' }],
      },
    ],
    takeaway:
      'More generally, the number of ways to write $n$ as a sum of one or more consecutive positive integers equals the number of odd divisors of $n$, because every odd divisor $m \\mid n$ pairs uniquely with $2n/m$.',
    pitfall:
      'When constructing $r$ and $a$ from $2n = 2^{l+1} m$, assigning $r = m$ blindly fails whenever $m > 2^{l+1}$ because $2a + 1 = 2^{l+1} - m < 0$ yields negative starting terms; you must take $r = \\min(2^{l+1}, m)$ so $a = (v - u - 1)/2 \\ge 0$ guarantees strictly positive summands.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
  {
    id: 'l2.9',
    chapter: 11,
    badge: 'L2.9',
    title: 'Prime Triple with 4 + p₁p₂ and 4 + p₁p₃ Squares (ISI UGB 2017)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2017, Q6',
    isPyq: true,
    priority: 'essential',
    page: 430,
    statement:
      'Let $p_1, p_2, p_3$ be primes with $p_2 \\neq p_3$, such that $4 + p_1 p_2$ and $4 + p_1 p_3$ are perfect squares. Find all possible values of $(p_1, p_2, p_3)$.',
    hint:
      'Rewrite $4 + p_1 p_2 = a^2$ as $p_1 p_2 = (a - 2)(a + 2)$. Since $p_1$ and $p_2$ are primes, test the only possible factorizations of $p_1 p_2$ into two integers differing by $4$, then inspect the resulting primes modulo $3$.',
    keyIdea:
      'Moving $4$ to the square side factors $p_1 p_2 = (a - 2)(a + 2)$ into two positive integers differing by $4$. Because $p_1 p_2$ is a product of two primes, the only factorizations are $(1, p_1 p_2)$ (which fails since $5$ is prime) and $\\{p_1, p_2\\}$, forcing three primes in arithmetic progression with common difference $4$.',
    steps: [
      {
        label: '1. Factor Both Squares as Differences of Squares',
        whyMove:
          'Moving the square $4 = 2^2$ across to $a^2$ turns $4 + p_1 p_2 = a^2$ into a factored semiprime $p_1 p_2 = (a - 2)(a + 2)$ whose factors are locked to difference $4$.',
        lines: [
          {
            math: '4 + p_1 p_2 = a^2, \\quad 4 + p_1 p_3 = b^2 \\qquad (a, b \\in \\mathbb{Z}_{>0})',
            reason: 'Name the positive square roots $a$ and $b$; since $p_1 p_i \\ge 4$, we have $a^2, b^2 \\ge 8$ and hence $a, b \\ge 3$.',
          },
          {
            math: 'p_1 p_2 = (a - 2)(a + 2), \\qquad p_1 p_3 = (b - 2)(b + 2) \\qquad (a - 2,\\; b - 2 \\ge 1)',
            reason: 'Factor both differences of squares (Theorem 11.1) into pairs of positive integers differing by $4$.',
            highlight: true,
          },
        ],
        math: [
          '4 + p_1 p_2 = a^2,\\; 4 + p_1 p_3 = b^2 \\implies p_1 p_2 = (a - 2)(a + 2), \\quad p_1 p_3 = (b - 2)(b + 2)',
        ],
        note: 'With $a, b > 0$, we have $a^2 = 4 + p_1 p_2 \\ge 8$ and $b^2 = 4 + p_1 p_3 \\ge 8$, so $a, b \\ge 3$. Both factor pairs $(a - 2, a + 2)$ and $(b - 2, b + 2)$ consist of positive integers differing by $4$.',
        tag: 'l2.9-fac',
        chips: [{ text: 'p₁p₂ = (a−2)(a+2)', tone: 'blue' }],
      },
      {
        label: '2. Deduce |p₂ − p₁| = |p₃ − p₁| = 4',
        whyMove:
          'Because $p_1 p_2$ is a product of two primes, it has only two unordered positive factorizations: $(1, p_1 p_2)$ and $\\{p_1, p_2\\}$; ruling out $a - 2 = 1$ locks $p_2, p_3$ at $p_1 \\pm 4$.',
        lines: [
          {
            math: 'a - 2 = 1 \\implies a + 2 = 5 \\implies p_1 p_2 = 1 \\cdot 5 = 5 \\; (\\bot,\\; \\text{since } 5 \\text{ is prime})',
            reason: 'Eliminate the trivial factorization $(1, p_1 p_2)$ because a single prime cannot equal the product of two primes.',
          },
          {
            math: '\\{a - 2, a + 2\\} = \\{p_1, p_2\\}, \\qquad \\{b - 2, b + 2\\} = \\{p_1, p_3\\} \\implies |p_2 - p_1| = |p_3 - p_1| = 4',
            reason: 'Both factor pairs must match the prime factors themselves, fixing distances $|p_2 - p_1| = |p_3 - p_1| = 4$.',
          },
          {
            math: 'p_2 \\neq p_3 \\implies \\{p_2, p_3\\} = \\{p_1 - 4,\\; p_1 + 4\\} \\qquad (p_1 - 4 \\ge 2 \\implies p_1 \\ge 6)',
            reason: 'Since $p_2$ and $p_3$ are distinct primes at distance $4$ from $p_1$, one is $p_1 - 4$ and the other is $p_1 + 4$.',
            highlight: true,
          },
        ],
        math: [
          'a - 2 = 1 \\implies a + 2 = 5 \\implies p_1 p_2 = 5 \\; (\\bot,\\; 5 \\text{ is prime})',
          '\\implies \\{a - 2, a + 2\\} = \\{p_1, p_2\\} \\implies |p_2 - p_1| = 4, \\qquad |p_3 - p_1| = 4',
        ],
        note: 'Since $a - 2 = 1$ forces $p_1 p_2 = 5$ (impossible for two primes), we must have $\\{a - 2, a + 2\\} = \\{p_1, p_2\\}$, and similarly for $(p_1, p_3)$. As $p_2 \\neq p_3$, the three primes are $p_1 - 4, p_1, p_1 + 4$ with $p_1 \\ge 6$.',
        isKeyManipulation: true,
        tag: 'l2.9-ap',
        chips: [{ text: '{p₁−4, p₁, p₁+4} all prime', tone: 'violet' }],
      },
      {
        label: '3. Sieve the Step-4 Arithmetic Progression Modulo 3',
        whyMove:
          'Three primes spaced by $4$ cover all three residue classes modulo $3$ since $\\gcd(4, 3) = 1$, forcing the smallest term $p_1 - 4$ to equal the prime $3$.',
        lines: [
          {
            math: '(p_1 - 4,\\; p_1,\\; p_1 + 4) \\equiv (p_1 - 1,\\; p_1,\\; p_1 + 1) \\pmod{3}',
            reason: 'Reduce the step $4 \\equiv 1 \\pmod{3}$ to see that one of the three primes is divisible by $3$.',
          },
          {
            math: 'p_1 \\ge 6 \\implies p_1,\\; p_1 + 4 > 3 \\implies p_1 - 4 = 3 \\implies p_1 = 7',
            reason: 'The only prime divisible by $3$ is $3$ itself, and since $p_1 > 3$, it must be the smallest term $p_1 - 4$.',
          },
          {
            math: '(p_1, p_2, p_3) \\in \\{(7, 3, 11),\\; (7, 11, 3)\\} \\qquad (4 + 21 = 5^2,\\; 4 + 77 = 9^2)',
            reason: 'Both orderings of $\\{p_2, p_3\\} = \\{3, 11\\}$ satisfy $p_2 \\neq p_3$ and yield perfect squares.',
            highlight: true,
          },
        ],
        math: [
          '(p_1 - 4,\\; p_1,\\; p_1 + 4) \\equiv (p_1 - 1,\\; p_1,\\; p_1 + 1) \\pmod{3}',
          'p_1 - 4 = 3 \\implies p_1 = 7,\\; \\{p_2, p_3\\} = \\{3, 11\\}',
        ],
        note: 'Three terms spaced by $4 \\equiv 1 \\pmod{3}$ cover all residue classes modulo $3$, so one of them equals $3$. Since $p_1 \\ge 6$, we must have $p_1 - 4 = 3$, yielding $(7, 3, 11)$ and $(7, 11, 3)$ (and indeed $4 + 21 = 5^2$, $4 + 77 = 9^2$).',
        isKeyManipulation: true,
        tag: 'l2.9-mod3',
        chips: [{ text: '(7, 3, 11) and (7, 11, 3)', tone: 'gold' }],
      },
    ],
    takeaway:
      'When two primes satisfy $p_1 p_2 = a^2 - 4$, excluding $a - 2 = 1$ forces $|p_1 - p_2| = 4$; three primes in an arithmetic progression whose step is coprime to $3$ must start at $3$.',
    pitfall:
      'Forgetting to check the trivial factorization $(a - 2, a + 2) = (1, p_1 p_2)$ leaves an unjustified leap from $p_1 p_2 = (a - 2)(a + 2)$ to $|p_2 - p_1| = 4$; also do not forget both ordered triples $(7, 3, 11)$ and $(7, 11, 3)$ since the statement requires only $p_2 \\neq p_3$, not $p_2 < p_3$.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
  {
    id: 'l2.10',
    chapter: 11,
    badge: 'L2.10',
    title: '12 Consecutive vs. 11 Consecutive Integer Sums (ISI Model UGB)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Model UGB, Q5',
    isPyq: true,
    page: 430,
    statement:
      'Show that the sum of $12$ consecutive integers can never be a perfect square. Give an example of $11$ consecutive integers whose sum is a perfect square.',
    hint:
      'Write the sum of $12$ consecutive integers starting at $n$ as $12n + 66 = 6(2n + 11)$ and check its $2$-adic valuation (or residue modulo $4$). For $11$ consecutive integers, center them at their midpoint $n$ so the sum is $11n$.',
    keyIdea:
      'Computing the sum of $12$ consecutive integers gives $12n + 66 = 6(2n + 11)$, whose $2$-adic valuation is identically $1$ regardless of $n$, preventing a square. By contrast, an odd block of $11$ consecutive integers centered at $n$ sums simply to $11n$, so choosing $n = 11$ yields $11^2$.',
    steps: [
      {
        label: '1. Sum 12 Consecutive Integers Explicitly',
        whyMove:
          'Writing the sum of $12$ consecutive integers in closed form immediately exposes its constant $2$-adic factor $2 \\cdot 3 = 6$ multiplying an unconditionally odd integer.',
        lines: [
          {
            math: 'S_{12} = n + (n + 1) + \\dots + (n + 11) = 12n + \\frac{11 \\cdot 12}{2} = 12n + 66',
            reason: 'Evaluate the arithmetic series starting at any integer $n \\in \\mathbb{Z}$.',
          },
          {
            math: 'S_{12} = 6(2n + 11) = 2 \\cdot 3(2n + 11), \\qquad 2n + 11 \\equiv 1 \\pmod{2}',
            reason: 'Factor out $6$ to isolate a single factor of $2$ multiplying the odd integer $3(2n + 11)$.',
            highlight: true,
          },
        ],
        math: [
          'S_{12} = n + (n + 1) + \\dots + (n + 11) = 12n + 66 = 6(2n + 11)',
        ],
        note: 'Factoring $S_{12} = 6(2n + 11)$ isolates the factor of $2$: because $2n + 11$ is odd for every integer $n$, we have $v_2(S_{12}) = v_2(6) = 1$.',
        tag: 'l2.10-s12',
        chips: [{ text: 'S₁₂ = 6(2n + 11)', tone: 'blue' }],
      },
      {
        label: '2. Rule Out S₁₂ Modulo 4 (v₂ = 1)',
        whyMove:
          'Because $v_2(S_{12}) = 1$ holds for every $n \\in \\mathbb{Z}$, Play 3 delivers an unconditional mod-$4$ obstruction since squares can never be congruent to $2 \\pmod{4}$.',
        lines: [
          {
            math: 'v_2(S_{12}) = v_2(2) + v_2\\bigl(3(2n + 11)\\bigr) = 1 + 0 = 1 \\implies S_{12} \\equiv 2 \\pmod{4}',
            reason: 'Since $3(2n + 11)$ is odd for every $n \\in \\mathbb{Z}$, $S_{12}$ is divisible by $2$ but never by $4$.',
          },
          {
            math: 'k^2 \\bmod 4 \\in \\{0, 1\\} \\implies S_{12} \\neq k^2 \\quad (\\forall\\, n, k \\in \\mathbb{Z})',
            reason: 'Every square has even $2$-adic valuation (residue $0$ or $1 \\pmod{4}$), ruling out $S_{12}$ as a square.',
            highlight: true,
          },
        ],
        math: [
          '2n + 11 \\text{ odd} \\implies v_2(S_{12}) = 1 \\implies S_{12} \\equiv 2 \\pmod{4} \\implies S_{12} \\text{ is not a perfect square}',
        ],
        note: 'Every perfect square satisfies $k^2 \\equiv 0$ or $1 \\pmod{4}$ (equivalently $v_2(k^2)$ is even), so $S_{12} \\equiv 2 \\pmod{4}$ can never be a square for any $n \\in \\mathbb{Z}$.',
        isKeyManipulation: true,
        tag: 'l2.10-mod4',
        chips: [{ text: 'S₁₂ ≡ 2 (mod 4) ⇒ not a square', tone: 'red' }],
      },
      {
        label: '3. Construct 11 Consecutive Integers Summing to 11²',
        whyMove:
          'An odd block of $11$ consecutive integers centered symmetrically at $n$ cancels all symmetric offsets to sum simply to $11n$, so setting $n = 11$ yields $11^2$ immediately.',
        lines: [
          {
            math: '(n - 5) + (n - 4) + \\dots + n + \\dots + (n + 5) = 11n',
            reason: 'Symmetry around the midpoint $n$ cancels opposite offsets in pairs, leaving $11n$.',
          },
          {
            math: 'n = 11 \\implies 6 + 7 + 8 + 9 + 10 + 11 + 12 + 13 + 14 + 15 + 16 = 11 \\cdot 11 = 121 = 11^2',
            reason: 'Choose $n = 11$ (or any $11$ times a square) to exhibit $11$ consecutive positive integers summing to $121 = 11^2$.',
            highlight: true,
          },
        ],
        math: [
          '(n - 5) + \\dots + (n + 5) = 11n \\xrightarrow{n = 11} 6 + 7 + 8 + \\dots + 16 = 11 \\cdot 11 = 121 = 11^2',
        ],
        note: 'Indexing $11$ consecutive integers symmetrically around $n$ gives sum $11n$. Taking $n = 11$ yields $6 + 7 + \\dots + 16 = 121 = 11^2$.',
        isKeyManipulation: true,
        tag: 'l2.10-s11',
        chips: [{ text: '6 + 7 + ⋯ + 16 = 121 = 11²', tone: 'green' }],
      },
    ],
    takeaway:
      'The sum of $2m$ consecutive integers equals $m(2n + 2m - 1)$ with $v_2 = v_2(m)$: whenever $v_2(m)$ is odd (for instance $4, 12, 20$ consecutive integers), the sum is never a perfect square.',
    pitfall:
      'Checking $S_{12} = 6(2n + 11)$ only modulo $3$ fails to rule out squares because $2n + 11$ can be a multiple of $3$ (making $v_3(S_{12})$ even), whereas $2n + 11$ is odd for every $n \\in \\mathbb{Z}$ so $v_2(S_{12}) = 1$ blocks squares unconditionally.',
  },
  {
    id: 'l2.11',
    chapter: 11,
    badge: 'L2.11',
    title: 'Highest Power of 3 Dividing abc When 3 | c (ISI Model UGA)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Model UGA, Q15',
    isPyq: true,
    priority: 'essential',
    page: 431,
    statement:
      'Let $P = \\{abc : a, b, c \\text{ positive integers, } a^2 + b^2 = c^2, \\text{ and } 3 \\text{ divides } c\\}$. What is the largest integer $n$ such that $3^n$ divides every element of $P$?\n(A) $1$  (B) $2$  (C) $3$  (D) $4$',
    hint:
      'Check $a^2 + b^2 = c^2$ modulo $3$ when $3 \\mid c$ to see that $3$ must divide both $a$ and $b$ as well. Divide $(a, b, c)$ by $3$ and apply Lemma 11.8(a) to the scaled Pythagorean triple $(a/3, b/3, c/3)$ to find one more factor of $3$.',
    keyIdea:
      'Since $a^2 + b^2 = c^2$ with $3 \\mid c$, checking modulo $3$ forces $3 \\mid a$ and $3 \\mid b$ as well, already giving $3^3 \\mid abc$. Dividing the whole triple by $3$ leaves a smaller Pythagorean triple $(a\', b\', c\')$, which by Lemma 11.8(a) contributes a fourth factor of $3$.',
    steps: [
      {
        label: '1. First Mod-3 Check Forces 3 | a and 3 | b',
        whyMove:
          'Because squares modulo $3$ are only $0$ or $1$, a sum of two squares divisible by $3$ can vanish modulo $3$ only if both terms vanish, forcing $3$ to divide every coordinate.',
        lines: [
          {
            math: '3 \\mid c \\implies a^2 + b^2 = c^2 \\equiv 0 \\pmod{3}',
            reason: 'Reduce $a^2 + b^2 = c^2$ modulo $3$ using the hypothesis $3 \\mid c$.',
          },
          {
            math: 't^2 \\bmod 3 \\in \\{0, 1\\} \\implies a^2 \\equiv b^2 \\equiv 0 \\pmod{3} \\implies 3 \\mid a \\text{ and } 3 \\mid b',
            reason: 'Since $1 + 0 \\equiv 1$ and $1 + 1 \\equiv 2 \\pmod{3}$, both $a$ and $b$ must be multiples of $3$ (Def 11.2 / Play 3).',
            highlight: true,
          },
        ],
        math: [
          '3 \\mid c \\implies a^2 + b^2 = c^2 \\equiv 0 \\pmod{3} \\implies 3 \\mid a \\text{ and } 3 \\mid b',
        ],
        note: 'Because squares modulo $3$ lie in $\\{0, 1\\}$, the congruence $a^2 + b^2 \\equiv 0 \\pmod{3}$ leaves only $a \\equiv b \\equiv 0 \\pmod{3}$, so $3$ divides all three sides.',
        isKeyManipulation: true,
        tag: 'l2.11-lock1',
        chips: [{ text: '3 | c ⇒ 3 | a, b, c', tone: 'blue' }],
      },
      {
        label: '2. Rescale by 3 and Re-Apply Lemma 11.8(a)',
        whyMove:
          'Because $a^2 + b^2 = c^2$ is homogeneous, dividing all three sides by $3$ produces a smaller Pythagorean triple $(a\', b\', c\')$, to which Lemma 11.8(a) applies a second time to supply one additional guaranteed factor of $3$.',
        lines: [
          {
            math: 'a = 3a\',\\quad b = 3b\',\\quad c = 3c\' \\implies (a\')^2 + (b\')^2 = (c\')^2',
            reason: 'Factor out $3$ from every side and divide $a^2 + b^2 = c^2$ by $9$ to obtain a new Pythagorean triple.',
          },
          {
            math: '(a\')^2 + (b\')^2 = (c\')^2 \\xRightarrow{\\text{Lem 11.8(a)}} 3 \\mid a\' b\'',
            reason: 'Every Pythagorean triple has at least one leg divisible by $3$ (if $3 \\nmid a\', b\'$, then $(c\')^2 \\equiv 2 \\pmod{3}$).',
          },
          {
            math: 'abc = 27\\, a\' b\' c\' \\implies 3^3 \\cdot 3 = 3^4 \\mid abc \\qquad (\\forall\\, abc \\in P)',
            reason: 'Combine the $3^3$ from scaling with the extra factor of $3$ dividing $a\' b\'$ to prove $3^4 \\mid abc$.',
            highlight: true,
          },
        ],
        math: [
          'a = 3a\',\\; b = 3b\',\\; c = 3c\' \\implies a\'^2 + b\'^2 = c\'^2 \\implies 3 \\mid a\' b\' c\'',
          'abc = 27\\, a\' b\' c\' \\implies 27 \\cdot 3 = 81 = 3^4 \\mid abc',
        ],
        note: 'The scaled triple $(a\', b\', c\')$ is again a Pythagorean triple, so Lemma 11.8(a) guarantees $3 \\mid a\' b\'$. Multiplying by $3^3 = 27$ gives $3^4 \\mid abc$ for every element of $P$.',
        isKeyManipulation: true,
        tag: 'l2.11-lock2',
        chips: [{ text: '3³ · 3 = 3⁴ | abc always', tone: 'green' }],
      },
      {
        label: '3. Sharpness Witness (9, 12, 15) Confirms Option (D)',
        whyMove:
          'A universal divisibility $3^4 \\mid abc$ establishes $n \\ge 4$; exhibit one explicit triple in $P$ with $v_3(abc) = 4$ to certify that $n = 4$ is sharp.',
        lines: [
          {
            math: '(a, b, c) = 3(3, 4, 5) = (9, 12, 15) \\implies 9^2 + 12^2 = 15^2 \\text{ and } 3 \\mid 15',
            reason: 'Verify that $(9, 12, 15)$ satisfies all conditions of the set $P$.',
          },
          {
            math: 'abc = 9 \\cdot 12 \\cdot 15 = 1620 = 3^4 \\cdot 20 \\implies v_3(abc) = 4 \\implies n = 4 \\; \\text{(Option D)}',
            reason: 'Since $3 \\nmid 20$, $3^5$ does not divide every element of $P$, certifying $n = 4$ is exact.',
            highlight: true,
          },
        ],
        math: [
          '(a, b, c) = (9, 12, 15) \\in P \\implies abc = 9 \\cdot 12 \\cdot 15 = 1620 = 3^4 \\cdot 20 \\quad (3^5 \\nmid 1620)',
        ],
        note: 'Testing $(9, 12, 15) = 3(3, 4, 5) \\in P$ gives $v_3(abc) = 4$, proving $n = 4$ cannot be improved and confirming Option (D).',
        tag: 'l2.11-sharp',
        chips: [{ text: 'Answer: (D) 4', tone: 'gold' }],
      },
    ],
    takeaway:
      'Whenever a congruence forces a prime $p$ to divide every variable of a homogeneous equation, rescale by $p$ and re-apply the base divisibility lemma to collect any extra factor of $p$.',
    pitfall:
      'Stopping after the first mod-$3$ check ($3 \\mid a, b, c \\implies 3^3 \\mid abc$) is the exact trap Option (C) sets: dividing out $3$ yields another Pythagorean triple $(a\', b\', c\')$, which still must have $3 \\mid a\' b\'$ and supplies a fourth factor of $3$.',
    relations: [
      { kind: 'requires', target: '11/def-11.2' },
      { kind: 'requires', target: '11/lem-11.8' },
    ],
  },
  {
    id: 'l2.12',
    chapter: 11,
    badge: 'L2.12',
    title: 'MSQ Quadratic Square n² + 19n + 92 (ISI UGA 2026)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2026, Grp B Q4 (MSQ)',
    isPyq: true,
    priority: 'essential',
    page: 432,
    statement:
      'If $n^2 + 19n + 92$ is a perfect square, then the possible values of $n$ may be:\n(A) $-19$  (B) $-8$  (C) $-4$  (D) $-11$',
    hint:
      'Multiply $n^2 + 19n + 92 = k^2$ by $4$ to eliminate fractions and factor $(2k - 2n - 19)(2k + 2n + 19) = 7$. List all integer factor pairs of $7$ to catch every valid value of $n$.',
    keyIdea:
      'Since $19$ is odd, multiplying $n^2 + 19n + 92 = k^2$ by $4$ completes the square without fractions: $(2k - 2n - 19)(2k + 2n + 19) = 7$. Factoring the prime $7$ gives all integer solutions at once so we do not miss the second valid option on an MSQ.',
    steps: [
      {
        label: '1. Multiply by 4 and Complete the Square',
        whyMove:
          'Because $19$ is odd, scaling $n^2 + 19n + 92 = k^2$ by $4$ eliminates half-integers and turns the quadratic square condition into a difference of squares equal to the prime $7$.',
        lines: [
          {
            math: '4(n^2 + 19n + 92) = 4k^2 \\iff (4n^2 + 76n + 361) + 7 = (2k)^2',
            reason: 'Multiply by $4$ and split $368 = 19^2 + 7 = 361 + 7$ to complete $(2n + 19)^2$ in $\\mathbb{Z}$.',
          },
          {
            math: '(2k)^2 - (2n + 19)^2 = 7 \\iff (2k - 2n - 19)(2k + 2n + 19) = 7',
            reason: 'Factor via Theorem 11.1; taking $k \\ge 0$ makes the sum of factors $4k \\ge 0$ and their product $7 > 0$, so both factors are positive.',
            highlight: true,
          },
        ],
        math: [
          '4n^2 + 76n + 368 = 4k^2 \\iff (2n + 19)^2 + 7 = (2k)^2 \\iff (2k - 2n - 19)(2k + 2n + 19) = 7',
        ],
        note: 'Take $k \\ge 0$ without loss of generality; because the two factors sum to $4k \\ge 0$, both must be positive divisors of $7$.',
        isKeyManipulation: true,
        tag: 'l2.12-sq',
        chips: [{ text: '(2k−2n−19)(2k+2n+19) = 7', tone: 'blue' }],
      },
      {
        label: '2. Solve Both Factorizations of 7',
        whyMove:
          'Because $2n + 19$ can be positive or negative, both ordered factorizations $(1, 7)$ and $(7, 1)$ of the prime $7$ yield valid integer solutions symmetric around $n = -19/2$.',
        lines: [
          {
            math: 'u := 2k - 2n - 19,\\quad v := 2k + 2n + 19 \\implies v - u = 4n + 38',
            reason: 'Subtract the two factors to eliminate $k$ and solve directly for $n$.',
          },
          {
            math: '(u, v) = (1, 7) \\implies 4n + 38 = 6 \\implies n = -8 \\qquad \\bigl((-8)^2 + 19(-8) + 92 = 4 = 2^2\\bigr)',
            reason: 'Solve the first ordering and check directly that $n = -8$ evaluates to $2^2$.',
          },
          {
            math: '(u, v) = (7, 1) \\implies 4n + 38 = -6 \\implies n = -11 \\qquad \\bigl((-11)^2 + 19(-11) + 92 = 4 = 2^2\\bigr)',
            reason: 'Solve the reversed ordering to capture the symmetric twin $n = -11$, which also evaluates to $2^2$.',
            highlight: true,
          },
        ],
        math: [
          '(1, 7):\\; 4n + 38 = 6 \\implies n = -8 \\quad ((-8)^2 + 19(-8) + 92 = 4 = 2^2)',
          '(7, 1):\\; 4n + 38 = -6 \\implies n = -11 \\quad ((-11)^2 + 19(-11) + 92 = 4 = 2^2)',
        ],
        note: 'Reflecting across the axis of symmetry $n = -19/2$ pairs $n = -8$ with $n = -11$, and both evaluate to $4 = 2^2$.',
        isKeyManipulation: true,
        tag: 'l2.12-sol',
        chips: [{ text: 'n = −8 and n = −11 both work', tone: 'green' }],
      },
      {
        label: '3. Verify Remaining Options Are Non-Squares',
        whyMove:
          'On a multiple-select question (MSQ), evaluate the two remaining choices directly so no stray valid option is overlooked.',
        lines: [
          {
            math: 'n = -19 \\implies (-19)^2 + 19(-19) + 92 = 92 \\; (\\text{non-square}); \\qquad n = -4 \\implies 16 - 76 + 92 = 32 \\; (\\text{non-square})',
            reason: 'Cross-check options (A) and (C) directly to confirm neither $92$ nor $32$ is a square.',
          },
          {
            math: 'n \\in \\{-8,\\; -11\\} \\implies \\text{Options (B) and (D)}',
            reason: 'Select both valid MSQ choices (B) and (D).',
            highlight: true,
          },
        ],
        math: [
          'n = -19 \\implies 92 \\; (\\text{not a square}), \\qquad n = -4 \\implies 16 - 76 + 92 = 32 \\; (\\text{not a square})',
        ],
        note: 'Evaluating the remaining options confirms $n = -19 \\mapsto 92$ and $n = -4 \\mapsto 32$ are non-squares, so Options (B) and (D) are the exact answers.',
        tag: 'l2.12-msq',
        chips: [{ text: 'Answer: (B) and (D)', tone: 'gold' }],
      },
    ],
    takeaway:
      'On MSQ questions asking when $n^2 + Bn + C$ is a square, factoring $(2k - 2n - B)(2k + 2n + B) = 4C - B^2$ enumerates every integer solution and automatically exposes symmetric pairs around $-B/2$.',
    pitfall:
      'On an MSQ, stopping after finding $n = -8$ from $(u, v) = (1, 7)$ misses the symmetric twin $n = -11$ from $(7, 1)$ (because $2k - 2n - 19$ and $2k + 2n + 19$ can be ordered either way when $2n + 19$ changes sign).',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
      { kind: 'motivates', target: '11/l2.21' },
    ],
  },
  {
    id: 'l2.13',
    chapter: 11,
    badge: 'L2.13',
    title: 'Symmetric Prime Square p² + q² + 7pq = m² (ISI UGA 2024)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2024, Q24',
    isPyq: true,
    page: 432,
    statement:
      'Let $p < q$ be prime numbers such that $p^2 + q^2 + 7pq$ is a perfect square. Then the largest possible value of $q$ is:\n(A) $7$  (B) $11$  (C) $23$  (D) $29$',
    hint:
      'Compare $p^2 + q^2 + 7pq$ with $(p + q)^2$: subtracting $(p + q)^2$ from $m^2$ factors into $(m - p - q)(m + p + q) = 5pq$. Since $5, p, q$ are primes, enumerate divisor pairs of $5pq$ and use $(v - u) = 2(p + q)$.',
    keyIdea:
      'Because $p^2 + q^2$ sits one term away from $(p + q)^2$, rewriting $m^2 - (p + q)^2 = 5pq$ factors the equation as $(m - p - q)(m + p + q) = 5pq$. Since $5, p, q$ are primes, the right-hand side has very few divisor pairs, and the difference of factors $v - u = 2(p + q)$ turns each case into a linear or SFFT equation.',
    steps: [
      {
        label: '1. Absorb (p + q)² and Factor Difference of Squares',
        whyMove:
          'Peeling off $(p + q)^2 = p^2 + 2pq + q^2$ leaves a pure product of three primes $5pq$ on the right, turning $m^2 - (p + q)^2 = 5pq$ into a tiny prime-divisor case check.',
        lines: [
          {
            math: 'm^2 = p^2 + q^2 + 7pq = (p + q)^2 + 5pq \\iff m^2 - (p + q)^2 = 5pq',
            reason: 'Split $7pq = 2pq + 5pq$ so $p^2 + 2pq + q^2$ forms the complete square $(p + q)^2$.',
          },
          {
            math: 'u := m - p - q, \\quad v := m + p + q \\implies uv = 5pq, \\qquad 1 \\le u < v',
            reason: 'Factor via Theorem 11.1 with $m > p + q > 0$, ensuring both factors $u, v$ are positive integers.',
          },
          {
            math: 'v - u = (m + p + q) - (m - p - q) = 2(p + q)',
            reason: 'Subtract the two factors to eliminate $m$ and constrain every divisor pair $(u, v)$ of $5pq$.',
            highlight: true,
          },
        ],
        math: [
          'm^2 = p^2 + q^2 + 7pq = (p + q)^2 + 5pq \\iff (m - p - q)(m + p + q) = 5pq',
        ],
        note: 'Set $u = m - p - q$ and $v = m + p + q$ with $m > 0$. Then $1 \\le u < v$, $uv = 5pq$, and subtracting eliminates $m$ to give $v - u = 2(p + q)$.',
        isKeyManipulation: true,
        tag: 'l2.13-fac',
        chips: [{ text: 'uv = 5pq, v − u = 2(p + q)', tone: 'blue' }],
      },
      {
        label: '2. Find the Winning Case (u, v) = (5, pq) via SFFT',
        whyMove:
          'Testing the divisor split $(u, v) = (5, pq)$ turns $v - u = 2(p + q)$ into the monic bilinear equation $pq - 2p - 2q = 5$, which Play 1 (SFFT) solves cleanly.',
        lines: [
          {
            math: '(u, v) = (5, pq) \\implies pq - 5 = 2p + 2q \\iff pq - 2p - 2q + 4 = 9',
            reason: 'Substitute $(u, v) = (5, pq)$ into $v - u = 2(p + q)$ and add $(-2)(-2) = 4$ (SFFT).',
          },
          {
            math: '(p - 2)(q - 2) = 9 \\quad \\text{with } 0 \\le p - 2 < q - 2 \\implies (p - 2, q - 2) = (1, 9)',
            reason: 'Because $p < q$ are primes, $p - 2$ is strictly smaller than $q - 2$, leaving only $(1, 9)$ among factor pairs of $9$.',
          },
          {
            math: '(p, q) = (3, 11) \\implies 3^2 + 11^2 + 7(3)(11) = 9 + 121 + 231 = 361 = 19^2',
            reason: 'Recover $(p, q) = (3, 11)$ and verify directly that both are primes giving $m = 19$.',
            highlight: true,
          },
        ],
        math: [
          'pq - 5 = 2p + 2q \\iff (p - 2)(q - 2) = 9 \\implies p - 2 = 1,\\; q - 2 = 9 \\implies (p, q) = (3, 11)',
        ],
        note: 'Since $0 \\le p - 2 < q - 2$, $(1, 9)$ is the sole positive factorization of $9$, giving $(p, q) = (3, 11)$, which checks out as $3^2 + 11^2 + 7 \\cdot 3 \\cdot 11 = 361 = 19^2$.',
        isKeyManipulation: true,
        tag: 'l2.13-win',
        chips: [{ text: '(p−2)(q−2) = 9 ⇒ (3, 11)', tone: 'green' }],
      },
      {
        label: '3. Exhaust All Other Divisor Splits of 5pq',
        lines: [
          {
            math: '(1, 5pq):\\; 5pq - 1 = 2p + 2q \\iff (5p - 2)(5q - 2) = 9 \\quad (\\text{fails: } (5p - 2)(5q - 2) \\ge 8 \\cdot 13 = 104)',
            reason: 'Scale by $5$ and apply SFFT; since $p \\ge 2, q \\ge 3$, the product is at least $104 > 9$.',
          },
          {
            math: '(p, 5q):\\; 5q - p = 2p + 2q \\implies q = p \\; (\\bot); \\qquad \\{q, 5p\\}:\\; |5p - q| = 2p + 2q \\implies q = p \\text{ or } q = -7p \\; (\\bot)',
            reason: 'Both splits $(p, 5q)$ and $\\{q, 5p\\}$ contradict $0 < p < q$ (and $pq > 5$ rules out $(pq, 5)$).',
          },
          {
            math: '5 \\in \\{p, q\\} \\text{ split } \\{25, r\\}:\\; |25 - r| = 10 + 2r \\implies r \\in \\{5, -35\\} \\; (\\bot) \\implies q_{\\max} = 11 \\; \\text{(Option B)}',
            reason: 'Rule out the repeated-prime split when $p = 5$ or $q = 5$, proving $(3, 11)$ is unique and selecting Option (B).',
            highlight: true,
          },
        ],
        math: [
          '(1, 5pq):\\; (5p - 2)(5q - 2) = 9 \\; (\\ge 8 \\cdot 13 = 104, \\; \\bot)',
          '(p, 5q):\\; 5q - p = 2p + 2q \\implies q = p \\; (\\bot); \\qquad \\{q, 5p\\}:\\; |5p - q| = 2p + 2q \\; (\\bot)',
        ],
        note: 'The degenerate split $p = 5$ with $\\{q, 25\\}$ also fails ($|25 - q| = 10 + 2q \\implies q = 5$ or $-35$). Hence $(3, 11)$ is unique and the largest possible $q$ is $11$, Option (B).',
        tag: 'l2.13-elim',
        chips: [{ text: 'Answer: (B) 11', tone: 'gold' }],
      },
    ],
    takeaway:
      'When a symmetric quadratic $p^2 + q^2 + kpq = m^2$ lies near $(p \\pm q)^2$, absorbing $(p \\pm q)^2$ produces a difference of squares equal to $(k \\mp 2)pq$, whose factor difference is linear in $p$ and $q$.',
    pitfall:
      'When enumerating factor pairs of $5pq$, do not forget that $5$ can equal $p$ or $q$ (creating the divisor split $\\{25, q\\}$ when $p = 5$, or $\\{p, 25\\}$ when $q = 5$); and do not stop at finding $(3, 11)$ without checking the other factorizations to prove $q = 11$ is the maximum.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
  {
    id: 'l2.14',
    chapter: 11,
    badge: 'L2.14',
    title: 'Direct Parity Obstruction on x² + y² + x − y = 2021 (ISI UGA 2021)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2021, Q20',
    isPyq: true,
    priority: 'essential',
    page: 433,
    statement:
      'The number of all integer solutions of the equation $x^2 + y^2 + x - y = 2021$ is:\n(A) $5$  (B) $7$  (C) $1$  (D) $0$',
    hint:
      'Before trying to complete the square, test the left-hand side modulo $2$: group $x^2 + x = x(x + 1)$ and $y^2 - y = y(y - 1)$ and compare their parities with $2021$.',
    keyIdea:
      'Before completing the square in $x$ and $y$, inspect the equation modulo $2$: pairing $x^2 + x = x(x + 1)$ and $y^2 - y = y(y - 1)$ exposes two products of consecutive integers, making the left-hand side even while $2021$ is odd.',
    steps: [
      {
        label: '1. Regroup Into Consecutive-Integer Products',
        whyMove:
          'Before multiplying by $4$ to complete squares in $x$ and $y$, Play 3 checks parity first: pairing $x^2 + x$ and $y^2 - y$ reveals two products of consecutive integers, each unconditionally even.',
        lines: [
          {
            math: 'x^2 + y^2 + x - y = (x^2 + x) + (y^2 - y) = x(x + 1) + y(y - 1)',
            reason: 'Group the $x$-terms and $y$-terms separately and factor each quadratic into consecutive integers.',
          },
          {
            math: '2 \\mid x(x + 1) \\quad \\text{and} \\quad 2 \\mid y(y - 1) \\qquad (\\forall\\, x, y \\in \\mathbb{Z})',
            reason: 'Among any two consecutive integers one is even, so both products are even regardless of $x$ and $y$.',
            highlight: true,
          },
        ],
        math: [
          'x^2 + y^2 + x - y = x(x + 1) + y(y - 1)',
        ],
        note: 'For every integer pair $(x, y) \\in \\mathbb{Z}^2$, one of $x, x + 1$ is even and one of $y, y - 1$ is even, so both terms on the right are divisible by $2$.',
        isKeyManipulation: true,
        tag: 'l2.14-grp',
        chips: [{ text: 'x(x+1) and y(y−1) both even', tone: 'blue' }],
      },
      {
        label: '2. Parity Contradiction Modulo 2',
        whyMove:
          'Reducing both sides modulo $2$ pits an unconditionally even left-hand side against the odd constant $2021$, resolving the equation in one line.',
        lines: [
          {
            math: 'x(x + 1) + y(y - 1) \\equiv 0 + 0 = 0 \\pmod{2}',
            reason: 'The sum of two even integers is congruent to $0 \\pmod{2}$ for every $(x, y) \\in \\mathbb{Z}^2$.',
          },
          {
            math: '2021 \\equiv 1 \\pmod{2} \\implies 0 \\equiv 1 \\pmod{2} \\; (\\bot)',
            reason: 'An even integer cannot equal the odd integer $2021$, yielding a direct modular contradiction.',
            highlight: true,
          },
        ],
        math: [
          'x(x + 1) + y(y - 1) \\equiv 0 + 0 = 0 \\pmod{2}, \\qquad 2021 \\equiv 1 \\pmod{2} \\quad (\\bot)',
        ],
        note: 'Since the sum of two even integers is even, the left-hand side is $0 \\pmod{2}$ for all $(x, y) \\in \\mathbb{Z}^2$, contradicting $2021 \\equiv 1 \\pmod{2}$.',
        isKeyManipulation: true,
        tag: 'l2.14-mod2',
        chips: [{ text: 'Even ≠ Odd (⊥)', tone: 'red' }],
      },
      {
        label: '3. Conclude Zero Integer Solutions',
        whyMove:
          'Translate the unconditional parity obstruction into the exact solution count required by the multiple-choice options.',
        lines: [
          {
            math: '\\#\\{(x, y) \\in \\mathbb{Z}^2 : x^2 + y^2 + x - y = 2021\\} = 0 \\implies \\text{Option (D)}',
            reason: 'Because no integer pair passes the mod-$2$ test, the solution count is $0$, confirming Option (D).',
            highlight: true,
          },
        ],
        math: [
          '\\#\\{(x, y) \\in \\mathbb{Z}^2 : x^2 + y^2 + x - y = 2021\\} = 0 \\implies \\text{Option (D)}',
        ],
        note: 'The parity contradiction rules out every integer pair $(x, y) \\in \\mathbb{Z}^2$, leaving $0$ solutions and confirming Option (D).',
        tag: 'l2.14-ans',
        chips: [{ text: 'Answer: (D) 0', tone: 'gold' }],
      },
    ],
    takeaway:
      'Always test modulo $2$ before completing the square on expressions of the form $x^2 + y^2 \\pm x \\pm y$: every polynomial $n^2 \\pm n = n(n \\pm 1)$ is even for all $n \\in \\mathbb{Z}$.',
    pitfall:
      'Jumping straight into multiplying by $4$ to write $(2x + 1)^2 + (2y - 1)^2 = 8086$ hides the instant mod-$2$ contradiction and wastes time factoring $8086$ (where the mod-$4$ obstruction $2 \\equiv 8086 \\equiv 2$ does not even catch it until mod $8$: $1 + 1 \\equiv 2 \\not\\equiv 6 \\pmod{8}$).',
  },
];
