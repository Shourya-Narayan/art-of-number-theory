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
        math: [
          'y = 1:\\; 8, \\qquad y = 2:\\; 29, \\qquad y = 3:\\; 7(9) + 1 = 64 = 8^2 \\implies (x_1, y_1) = (8, 3)',
        ],
        note: 'Checking $7y^2 + 1$ for $y = 1, 2, 3$ yields $8, 29, 64 = 8^2$, so $(x_1, y_1) = (8, 3)$ is the smallest positive solution and therefore the fundamental solution.',
        tag: 'l1.4-seed',
        chips: [{ text: '(x₁, y₁) = (8, 3)', tone: 'blue' }],
      },
      {
        label: '2. Write the Second-Order Trace Recurrences',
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
        math: [
          'n = 2k + 1 \\ge 3 \\implies (k + 1)^2 - k^2 \\; (k \\ge 1), \\qquad n = 4m \\ge 8 \\implies (m + 1)^2 - (m - 1)^2 \\; (m \\ge 2)',
        ],
        note: 'Using $(k + 1)^2 - k^2$ for $k \\ge 1$ covers every odd integer $\\ge 3$, and $(m + 1)^2 - (m - 1)^2$ for $m \\ge 2$ covers every multiple of $4$ that is at least $8$, with both $a, b \\ge 1$.',
        tag: 'l2.1-valid',
        chips: [{ text: 'All odd ≥ 3 & 4m ≥ 8 work', tone: 'blue' }],
      },
      {
        label: '2. Rule Out n ≡ 2 (mod 4) Plus n = 1 and n = 4',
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
        math: [
          'P(n) := n^6 + n^4 + 1: \\quad P(0) = 1 = 1^2, \\quad P(1) = 3 \\; (\\text{not a square}), \\quad P(2) = 81 = 9^2',
        ],
        note: 'Evaluating small cases gives $P(2) = 81 = 9^2$ (and $P(0) = 1 = 1^2$ if $0 \\in \\mathbb{N}$), while $P(1) = 3$ is not a square. It remains to rule out all $n \\ge 3$.',
        tag: 'l2.2-small',
        chips: [{ text: 'n = 2 gives 81 = 9²', tone: 'green' }],
      },
      {
        label: '2. Case 1: Even n ≥ 4 (M = n³ + n/2 ∈ ℤ)',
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
      'Separate the entries $b_1, \\dots, b_k \\ge 2$ from the $n - k$ ones, and use $\\sum a_i = \\prod a_i$ to express $n - k = \\prod b_j - \\sum b_j$. Substitute into $2n - \\sum a_i$ and analyze $k = 2$ (via SFFT) and $k \\ge 3$ separately.',
    keyIdea:
      'In a sum-equals-product equation, entries equal to $1$ increase the sum without changing the product. Separating out the $k$ entries $b_j \\ge 2$ lets us eliminate $n$ through $n - k = \\prod b_j - \\sum b_j$.\n\nSubstituting this into $2n - S$ yields $\\prod b_j - 2\\sum b_j + 2k$, which factors cleanly via SFFT when $k = 2$ and remains strictly positive for every $k \\ge 3$.',
    steps: [
      {
        label: '1. Compress All 1’s and Eliminate n from 2n − S',
        math: [
          '2 \\le b_1 \\le \\dots \\le b_k \\; (k \\ge 2), \\qquad (n - k) + \\sum_{j=1}^k b_j = \\prod_{j=1}^k b_j = S',
          '2n - S = 2\\Bigl(k + \\prod b_j - \\sum b_j\\Bigr) - \\prod b_j = \\prod_{j=1}^k b_j - 2\\sum_{j=1}^k b_j + 2k',
        ],
        note: 'Here $k = 0$ gives $n = 1$ and $k = 1$ gives $(n - 1) + b_1 = b_1 \\implies n = 1$, both violating $n \\ge 2$. Thus $k \\ge 2$, and eliminating $n$ removes all $1$’s from $2n - S$.',
        isKeyManipulation: true,
        tag: 'l2.5-comp',
        chips: [{ text: '2n − S = ∏bⱼ − 2∑bⱼ + 2k', tone: 'blue' }],
      },
      {
        label: '2. Case k = 2 Collapses via SFFT to (b₁ − 2)(b₂ − 2) ≥ 0',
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
        math: [
          'F(b_1, \\dots, b_k) := \\prod_{j=1}^k b_j - 2\\sum_{j=1}^k b_j + 2k \\implies \\Delta_{b_r} F = \\Bigl(\\prod_{j \\neq r} b_j\\Bigr) - 2 \\ge 2^{k-1} - 2 \\ge 2 > 0',
          '2n - S = F(b_1, \\dots, b_k) \\ge F(2, 2, \\dots, 2) = 2^k - 4k + 2k = 2^k - 2k > 0 \\quad (\\forall\\, k \\ge 3)',
        ],
        note: 'Incrementing any $b_r$ by $1$ increases $F$ by at least $2^{k-1} - 2 > 0$. Evaluating at the minimum point $(2, \\dots, 2)$ gives $2^k - 2k > 0$ for every $k \\ge 3$ (since $2^3 = 8 > 6$), so $S < 2n$ strictly.',
        isKeyManipulation: true,
        tag: 'l2.5-k3',
        chips: [{ text: 'k ≥ 3 ⇒ 2n − S ≥ 2ᵏ − 2k > 0', tone: 'violet' }],
      },
    ],
    takeaway:
      'In $\\sum a_i = \\prod a_i$ problems, isolate the entries $b_j \\ge 2$ and eliminate $n$ via $n - k = \\prod b_j - \\sum b_j$; the boundary case $k = 2$ reduces immediately to SFFT.',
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
        math: [
          'n = 2^l m \\; (m \\ge 3 \\text{ odd}) \\implies u := \\min(2^{l+1}, m) \\ge 2, \\quad v := \\max(2^{l+1}, m) > u',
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
        math: [
          '4 + p_1 p_2 = a^2,\\; 4 + p_1 p_3 = b^2 \\implies p_1 p_2 = (a - 2)(a + 2), \\quad p_1 p_3 = (b - 2)(b + 2)',
        ],
        note: 'With $a, b > 0$, we have $a^2 = 4 + p_1 p_2 \\ge 8$ and $b^2 = 4 + p_1 p_3 \\ge 8$, so $a, b \\ge 3$. Both factor pairs $(a - 2, a + 2)$ and $(b - 2, b + 2)$ consist of positive integers differing by $4$.',
        tag: 'l2.9-fac',
        chips: [{ text: 'p₁p₂ = (a−2)(a+2)', tone: 'blue' }],
      },
      {
        label: '2. Deduce |p₂ − p₁| = |p₃ − p₁| = 4',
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
        math: [
          'S_{12} = \\sum_{j=0}^{11} (n + j) = 12n + \\frac{11 \\cdot 12}{2} = 12n + 66 = 6(2n + 11)',
        ],
        note: 'Factoring $S_{12} = 6(2n + 11)$ isolates the factor of $2$: because $2n + 11$ is odd for every integer $n$, we have $v_2(S_{12}) = v_2(6) = 1$.',
        tag: 'l2.10-s12',
        chips: [{ text: 'S₁₂ = 6(2n + 11)', tone: 'blue' }],
      },
      {
        label: '2. Rule Out S₁₂ Modulo 4 (v₂ = 1)',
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
        math: [
          '\\sum_{j=-5}^{5} (n + j) = 11n \\xrightarrow{n = 11} 6 + 7 + 8 + \\dots + 16 = 11 \\cdot 11 = 121 = 11^2',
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
