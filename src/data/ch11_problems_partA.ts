import type { ProofItemData } from './types';

/**
 * Chapter 11 (Part A): Tiered Practice Problems (19 items: 5 L1 + 14 L2 ISI/CMI PYQs)
 * - Level 1 (Foundations & Warm-Up Drills): l1.1–l1.5 (5 items)
 * - Level 2 Part A (Official ISI/CMI PYQs): l2.1–l2.14 (14 items, ALL isPyq: true)
 * Original PDF pages 421–433.
 */
export const CH11_PROBLEM_ITEMS_PART_A: ProofItemData[] = [
  // =========================================================================
  // LEVEL 1: FOUNDATIONS & WARM-UP DRILLS (4 items)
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
    keyIdea:
      'In (a), add $9$ to complete the square into $(x + 3 - y)(x + 3 + y) = 25$; in (b), clear denominators and apply SFFT to obtain $(x - 6)(y - 6) = 36$, ruling out negative divisor pairs via positivity!',
    steps: [
      {
        label: '1. Complete the Square in Part (a)',
        math: [
          '(x^2 + 6x + 9) - y^2 = 16 + 9 \\iff (x + 3 - y)(x + 3 + y) = 25',
        ],
        note: 'Since $25$ is odd, every divisor $u \\mid 25$ and its cofactor $v = 25/u$ are both odd (same parity!), so $x = \\frac{u+v}{2} - 3$ and $y = \\frac{v-u}{2}$ are ALWAYS integers.',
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
        note: 'Every one of the $6$ ordered integer factorizations of the right-hand side solves to exact integer coordinates $(x, y)$, yielding all $6$ lattice points with zero missed sign pairs.',
        tag: 'l1.1-a2',
        chips: [{ text: '6 integer solutions', tone: 'green' }],
      },
      {
        label: '3. Apply SFFT to Unit-Fraction Equation in Part (b)',
        math: [
          '\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{6} \\iff 6x + 6y = xy \\iff (x - 6)(y - 6) = 36',
        ],
        note: 'If one factor is negative, both must be negative (since their product is $+36$); then $x, y \\ge 1 \\implies -5 \\le x - 6, y - 6 < 0$, forcing $(x - 6)(y - 6) \\le 25 < 36$, impossible!',
        isKeyManipulation: true,
        tag: 'l1.1-b1',
        chips: [{ text: '(x − 6)(y − 6) = 36, both > 0', tone: 'violet' }],
      },
      {
        label: '4. Count Positive Divisors of 36',
        math: [
          '36 = 2^2 \\cdot 3^2 \\implies \\tau(36) = (2 + 1)(2 + 1) = 9 \\text{ ordered pairs } \\left(6 + d,\\; 6 + \\frac{36}{d}\\right)',
        ],
        note: 'Every positive divisor $d \\mid 36$ gives a unique positive integer pair, so the answer is **$9$**!',
        tag: 'l1.1-b2',
        chips: [{ text: 'τ(6²) = 9 positive pairs', tone: 'gold' }],
      },
    ],
    takeaway:
      'For $\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{k}$ in $\\mathbb{Z}_{>0}$, clearing denominators yields $(x - k)(y - k) = k^2$; negative factor pairs always violate positivity, so the exact count of ordered positive solutions is $\\tau(k^2)$!',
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
    keyIdea:
      'In (a), multiply by $4$ to clear fractions on the odd linear term $5n$ and factor $(2k - 2n - 5)(2k + 2n + 5) = 27$; in (b), reduce modulo $8$ where squares lie in $\\{0, 1, 4\\}$!',
    steps: [
      {
        label: '1. Multiply by 4 to Factor n² + 5n + 13 = k²',
        math: [
          '4n^2 + 20n + 52 = 4k^2 \\iff (2n + 5)^2 + 27 = (2k)^2 \\iff (2k - 2n - 5)(2k + 2n + 5) = 27',
        ],
        note: 'Take $k \\ge 0$ WLOG; then the sum of the two factors is $4k \\ge 0$, forcing BOTH factors to be positive divisors of $27 = 3^3$!',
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
        note: 'Quick checks: $n = 4, -9 \\Rightarrow 49 = 7^2$, and $n = -1, -4 \\Rightarrow 9 = 3^2$. Hence $n \\in \\{-9, -4, -1, 4\\}$!',
        isKeyManipulation: true,
        tag: 'l1.2-a2',
        chips: [{ text: 'n ∈ {−9, −4, −1, 4}', tone: 'green' }],
      },
      {
        label: '3. Instant Mod 8 Power-Sieve Obstruction in Part (b)',
        math: [
          'x^2 + y^2 = 8z + 6 \\equiv 6 \\pmod{8}, \\qquad t^2 \\bmod 8 \\in \\{0, 1, 4\\}',
          '(x^2 + y^2) \\bmod 8 \\in \\{0, 1, 2, 4, 5\\}, \\qquad 6 \\notin \\{0, 1, 2, 4, 5\\} \\quad (\\bot)',
        ],
        note: 'Squares modulo $8$ only yield remainders in $\\{0, 1, 4\\}$, so adding two squares only yields remainders in $\\{0, 1, 2, 4, 5\\}$ modulo $8$; missing $6$ completely and killing $x^2 + y^2 - 8z = 6$ in one line!',
        isKeyManipulation: true,
        tag: 'l1.2-b',
        chips: [{ text: 'x² + y² ≢ 6 (mod 8)', tone: 'red' }],
      },
    ],
    takeaway:
      'Multiplying $n^2 + Bn + C = k^2$ by $4$ ALWAYS converts an odd coefficient $B$ into an integer difference of squares $(2k)^2 - (2n + B)^2 = 4C - B^2$; for sums of two squares shifted by $8z$, check modulo $8$ immediately!',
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
    keyIdea:
      'In (a), factor the primitive perimeter cleanly as $2s(s + t) = 70$ with $s < s + t < 2s$; in (b), choose a nonzero solution minimizing $|x| + |y| + |z|$ and execute a three-step cyclic $2$-adic descent forcing $2 \\mid x, y, z$!',
    steps: [
      {
        label: '1. Factor the Primitive Perimeter as 2s(s + t) = 70',
        math: [
          'x + y + z = 2st + (s^2 - t^2) + (s^2 + t^2) = 2s(s + t) = 70 \\implies s(s + t) = 35',
        ],
        note: 'Because $s > t \\ge 1$, the two factors satisfy $s < s + t < 2s$. Testing $35 = 1 \\cdot 35 = 5 \\cdot 7$ selects $s = 5, s + t = 7 \\implies t = 2$ uniquely!',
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
        note: 'Each step divides the equation by $2$ and rotates the weights $(1, 2, 4) \\to (4, 1, 2) \\to (2, 4, 1) \\to (1, 2, 4)$!',
        isKeyManipulation: true,
        tag: 'l1.3-b1',
        chips: [{ text: '2 | x ⇒ 2 | y ⇒ 2 | z', tone: 'violet' }],
      },
      {
        label: '3. Strict Norm Shrinkage Contradicts Minimality',
        math: [
          'S(x_1, y_1, z_1) = |x_1| + |y_1| + |z_1| = \\frac{|x| + |y| + |z|}{2} = \\frac{S}{2} < S \\quad (\\bot)',
        ],
        note: 'Choosing a nonzero solution minimizing $S = |x| + |y| + |z| > 0$ produces a nonzero solution with half the norm, forcing $(0, 0, 0)$ as the unique integer solution!',
        isKeyManipulation: true,
        tag: 'l1.3-b2',
        chips: [{ text: 'Unique solution (0, 0, 0)', tone: 'green' }],
      },
    ],
    takeaway:
      'The perimeter of any primitive Pythagorean triple factors cleanly as $2s(s + t)$ with $s < s + t < 2s$; meanwhile cyclic powers $(1, 2, 4)$ in $x^3 + 2y^3 + 4z^3 = 0$ trigger a textbook three-step $2$-adic descent!',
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
    keyIdea:
      'Test $y = 1, 2, 3$ in $7y^2 + 1 = x^2$ to spot $(x_1, y_1) = (8, 3)$ immediately, then run the trace recurrence $z_{n+1} = 2x_1 z_n - z_{n-1} = 16z_n - z_{n-1}$!',
    steps: [
      {
        label: '1. Locate Minimal Seed (x₁, y₁) = (8, 3)',
        math: [
          'y = 1:\\; 8, \\qquad y = 2:\\; 29, \\qquad y = 3:\\; 7(9) + 1 = 64 = 8^2 \\implies (x_1, y_1) = (8, 3)',
        ],
        note: 'For small $d = 7$, testing $7y^2 + 1$ for $y = 1, 2, 3$ strikes gold on the third try: $7(3^2) + 1 = 64 = 8^2$, pinning down the fundamental solution $(x_1, y_1) = (8, 3)$ immediately!',
        tag: 'l1.4-seed',
        chips: [{ text: '(x₁, y₁) = (8, 3)', tone: 'blue' }],
      },
      {
        label: '2. Write the Second-Order Trace Recurrences',
        math: [
          'x_n + y_n\\sqrt{7} = (8 + 3\\sqrt{7})^n \\implies x_{n+1} = 16 x_n - x_{n-1}, \\qquad y_{n+1} = 16 y_n - y_{n-1}',
        ],
        note: 'Multiplying $(x_n + y_n\\sqrt{7})$ by $(8 + 3\\sqrt{7})$ generates every positive solution via the clean linear recurrence with trace $2x_1 = 16$, seeded at $(1, 0)$ and $(8, 3)$.',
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
        note: 'Verification: $127^2 - 7 \\cdot 48^2 = 16129 - 16128 = 1$ and $2024^2 - 7 \\cdot 765^2 = 4096576 - 4096575 = 1$ ✓!',
        isKeyManipulation: true,
        tag: 'l1.4-vals',
        chips: [{ text: '(8,3), (127,48), (2024,765)', tone: 'gold' }],
      },
    ],
    takeaway:
      'Once the minimal seed $(x_1, y_1)$ of $x^2 - dy^2 = 1$ is located, the trace recurrence $z_{n+1} = 2x_1 z_n - z_{n-1}$ computes consecutive solutions far faster than expanding binomial powers!',
    relations: [
      { kind: 'requires', target: '11/def-11.12' },
      { kind: 'requires', target: '11/thm-11.14' },
    ],
  },
  {
    id: 'l1.5',
    chapter: 11,
    badge: 'L1.5',
    title: 'Warm-Up: Cracking xy + 2x + 3y = 14 with Simon’s Favorite Factoring Trick',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Chapter 11 · Guided Warm-Up Drill',
    page: 423,
    statement:
      'Find ALL pairs of integers $(x, y) \\in \\mathbb{Z}^2$ satisfying $xy + 2x + 3y = 14$, and count how many of them have both $x > 0$ and $y > 0$.',
    keyIdea:
      'Add $2 \\cdot 3 = 6$ to both sides to turn the left-hand side into the clean product $(x + 3)(y + 2) = 20$, then match $(x + 3, y + 2)$ against every divisor pair of $20$ (both positive AND negative)!',
    whyItWorks:
      'An unfactored equation like $xy + 2x + 3y = 14$ has variables tangled together across infinitely many integers. Adding the exact corner constant $2 \\cdot 3 = 6$ completes the area rectangle $(x + 3)(y + 2) = 20$, shrinking an infinite search down to the $12$ integer divisor pairs of $20$!',
    steps: [
      {
        label: '1. Complete the Product Rectangle by Adding 2 · 3 = 6',
        math: [
          'xy + 2x + 3y + 6 = 14 + 6 \\iff (x + 3)(y + 2) = 20',
        ],
        note: 'Look at the coefficients of $x$ and $y$: $x(y + 2) + 3(y + 2)$ needs $3 \\cdot 2 = 6$ to finish factoring! Adding $6$ to both sides turns the equation into $(x + 3)(y + 2) = 20$ in a single step.',
        isKeyManipulation: true,
        tag: 'w115-sfft',
        chips: [{ text: '$(x + 3)(y + 2) = 20$', tone: 'blue', tag: 'w115-sfft' }],
      },
      {
        label: '2. List All Positive AND Negative Divisor Pairs of 20',
        math: [
          '20 = 2^2 \\cdot 5 \\implies \\tau(20) = 6 \\text{ positive divisors } \\{1, 2, 4, 5, 10, 20\\}',
          '\\text{Plus } 6 \\text{ negative divisors } \\{-1, -2, -4, -5, -10, -20\\} \\implies 12 \\text{ total integer solutions } (x, y)',
        ],
        note: 'Every divisor $d \\mid 20$ gives $x = d - 3$ and $y = \\frac{20}{d} - 2$. Remember that over $\\mathbb{Z}^2$, BOTH positive pairs like $(4, 5)$ and negative pairs like $(-4, -5)$ produce valid integer solutions $(x, y) = (d - 3,\\, 20/d - 2)$!',
        isKeyManipulation: true,
        tag: 'w115-all',
        chips: [{ text: '$12$ integer pairs total', tone: 'gold', tag: 'w115-all' }],
      },
      {
        label: '3. Filter for Strictly Positive Pairs x > 0, y > 0',
        math: [
          'x > 0 \\iff d = x + 3 \\ge 4, \\qquad y > 0 \\iff \\frac{20}{d} = y + 2 \\ge 3 \\iff d \\le 6',
          'd \\in \\{4, 5\\} \\implies (x, y) \\in \\{(1, 3),\\; (2, 2)\\} \\quad (2 \\text{ positive solutions!})',
        ],
        note: 'Translating $x \\ge 1$ and $y \\ge 1$ directly into bounds on $d$ ($4 \\le d \\le 6$) immediately selects $d = 4 \\mapsto (1, 3)$ and $d = 5 \\mapsto (2, 2)$. Quick check: $1(3) + 2(1) + 3(3) = 14$ and $2(2) + 2(2) + 3(2) = 14$!',
        tag: 'w115-pos',
        chips: [{ text: 'Positive pairs: $(1, 3)$ and $(2, 2)$', tone: 'green', tag: 'w115-pos' }],
      },
    ],
    takeaway:
      'Whenever you see $xy + ax + by = c$, add $ab$ to both sides to get $(x + b)(y + a) = c + ab$; count BOTH positive and negative divisors for $\\mathbb{Z}^2$, then bound $d$ cleanly to filter for positive solutions.',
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
    keyIdea:
      'Apply Theorem 11.1(b): every $n \\equiv 2 \\pmod{4}$ fails modulo $4$, and requiring POSITIVE integers $a, b \\in \\mathbb{Z}_{>0}$ additionally excludes $n = 1$ ($1^2 - 0^2$) and $n = 4$ ($2^2 - 0^2$)!',
    steps: [
      {
        label: '1. Construct All Valid Odd ≥ 3 and Multiples of 4 ≥ 8',
        math: [
          'n = 2k + 1 \\ge 3 \\implies (k + 1)^2 - k^2 \\; (k \\ge 1), \\qquad n = 4m \\ge 8 \\implies (m + 1)^2 - (m - 1)^2 \\; (m \\ge 2)',
        ],
        note: 'Every odd integer $\\ge 3$ and every multiple of $4$ that is $\\ge 8$ has an explicit positive-square difference representation.',
        tag: 'l2.1-valid',
        chips: [{ text: 'All odd ≥ 3 & 4m ≥ 8 work', tone: 'blue' }],
      },
      {
        label: '2. Rule Out n ≡ 2 (mod 4) Plus n = 1 and n = 4',
        math: [
          'a^2 - b^2 \\equiv 0, 1, \\text{ or } 3 \\pmod{4} \\implies n \\equiv 2 \\pmod{4} \\text{ impossible}',
          'a > b \\ge 1 \\implies a^2 - b^2 \\ge 2^2 - 1^2 = 3 > 1; \\quad (a-b)(a+b)=4 \\; (\\text{both even}) \\ge 2\\cdot 4 = 8 > 4',
        ],
        note: 'Combining the parity obstruction ($4t + 2$) with the small-size edge cases $1$ and $4$ (too tiny for $a > b \\ge 1$) identifies the exact forbidden set $\\{1, 4\\} \\cup \\{4t + 2 : t \\ge 0\\}$!',
        isKeyManipulation: true,
        tag: 'l2.1-forb',
        chips: [{ text: 'Forbidden: {1, 4} ∪ {4t + 2}', tone: 'red' }],
      },
      {
        label: '3. Enumerate All 12 Forbidden Integers ≤ 40',
        math: [
          '1,\\; 2,\\; 4,\\; 6,\\; 10,\\; 14,\\; 18,\\; 22,\\; 26,\\; 30,\\; 34,\\; 38',
        ],
        note: 'Listing $1$, $4$, and $4t + 2$ for $0 \\le t \\le 9$ in increasing order yields these exact $12$ numbers.',
        isKeyManipulation: true,
        tag: 'l2.1-list',
        chips: [{ text: '12 exact numbers ≤ 40', tone: 'gold' }],
      },
    ],
    takeaway:
      'Read the positivity constraint carefully on difference-of-squares problems: $a, b \\in \\mathbb{Z}_{>0}$ drops $n = 1$ and $n = 4$ in addition to all $n \\equiv 2 \\pmod{4}$!',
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
    keyIdea:
      'Expand $\\sqrt{n^6 + n^4 + 1} = n^3 + \\frac{n}{2} - \\dots$ and apply Theorem 11.4, splitting by the PARITY of $n \\ge 3$ so the bounding expressions stay honest integers after testing $n \\le 2$ directly!',
    steps: [
      {
        label: '1. Test Small Values n = 0, 1, 2',
        math: [
          'P(n) := n^6 + n^4 + 1: \\quad P(0) = 1 = 1^2, \\quad P(1) = 3 \\; (\\text{not a square}), \\quad P(2) = 81 = 9^2',
        ],
        note: 'Set $P(n) := n^6 + n^4 + 1$: $n = 2$ works (and $n = 0$ if $0 \\in \\mathbb{N}$), while $P(1) = 3$ is not a square. Now we kill every $n \\ge 3$ by parity-split square squeezing!',
        tag: 'l2.2-small',
        chips: [{ text: 'n = 2 gives 81 = 9²', tone: 'green' }],
      },
      {
        label: '2. Case 1: Even n ≥ 4 (M = n³ + n/2 ∈ ℤ)',
        math: [
          'M := n^3 + \\frac{n}{2} \\in \\mathbb{Z}_{>0} \\implies (M - 1)^2 = n^6 + n^4 + \\frac{n^2}{4} - 2n^3 - n + 1 < n^6 + n^4 + 1',
          'M^2 = n^6 + n^4 + \\frac{n^2}{4} > n^6 + n^4 + 1 \\quad \\left(\\text{since } \\frac{n^2}{4} \\ge 4 > 1\\right)',
        ],
        note: 'Strictly trapped between $(M - 1)^2$ and $M^2$, $P(n)$ can NEVER be a square for even $n \\ge 4$!',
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
        note: 'For every odd $n \\ge 3$, $n^3 > \\frac{(n-1)^2}{4}$ and $n^3 + \\frac{(n+1)^2}{4} \\ge 31 > 1$. Trapped strictly between $K^2$ and $(K + 1)^2$, every odd $n \\ge 3$ fails! Unique positive answer: **$n = 2$** (or $n \\in \\{0, 2\\}$ if $0 \\in \\mathbb{N}$).',
        isKeyManipulation: true,
        tag: 'l2.2-odd',
        chips: [{ text: 'Unique n = 2 (in ℤ>0)', tone: 'gold' }],
      },
    ],
    takeaway:
      'Whenever $\\sqrt{P(n)}$ produces a fractional term like $n/2$, split $n$ modulo $2$ so the integer bounding expressions $Q(n)$ and $Q(n) + 1$ remain genuine integers!',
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
    keyIdea:
      'Sum six consecutive natural numbers as $6n + 15 = 3(2n + 5) = k^2$: force $3 \\mid k$ ($k = 3m$) and odd parity $m = 2t + 1$ to parametrize ALL solutions polynomially as $(6t + 3)^2$!',
    steps: [
      {
        label: '1. Express the Sum and Extract 3 | k',
        math: [
          'n + (n + 1) + \\dots + (n + 5) = 6n + 15 = 3(2n + 5) = k^2',
          '3 \\mid k^2 \\implies 3 \\mid k \\implies k = 3m \\implies 2n + 5 = 3m^2',
        ],
        note: 'Dividing by $3$ gives $2n + 5 = 3m^2$: since the left side $2n + 5$ is ALWAYS odd, $m^2$ (and hence $m$) must be odd too, locking $m = 2t + 1$ ($t \\ge 0$).',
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
        note: 'For $t = 0$, $n = -1 < 0$ is not a natural number; for EVERY integer $t \\ge 1$, $n = 6t^2 + 6t - 1 \\ge 11$ is a valid natural number, giving infinitely many squares $(6t + 3)^2$!',
        isKeyManipulation: true,
        tag: 'l2.3-param',
        chips: [{ text: 'Squares (6t + 3)² ∀ t ≥ 1', tone: 'green' }],
      },
      {
        label: '3. Identify the Smallest Such Square (t = 1)',
        math: [
          't = 1 \\implies n = 11: \\qquad 11 + 12 + 13 + 14 + 15 + 16 = 81 = 9^2',
        ],
        note: 'Since the sum equals $(6t + 3)^2$, which grows strictly with $t$, the smallest valid choice $t = 1$ ($n = 11$) immediately gives the minimum square $11 + 12 + 13 + 14 + 15 + 16 = 81 = 9^2$!',
        tag: 'l2.3-min',
        chips: [{ text: 'Smallest square: 81 = 9²', tone: 'gold' }],
      },
    ],
    takeaway:
      'When an arithmetic sum $3(2n + 5) = k^2$ is LINEAR in $n$, no Pell equation is needed: extracting $k = 3m$ and parity $m = 2t + 1$ parametrizes ALL solutions polynomially!',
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
    keyIdea:
      'Factor both sides completely as $p(p - 1)(p + 1) = n^3(n - 1)(n + 1)(n^2 + 1)$: because $p$ is prime, Euclid’s Lemma caps $p \\le n^2 + 1$, forcing $p^3 - p \\le (n^2 + 1)^3 - (n^2 + 1) < n^7 - n^3$ for ALL $n \\ge 3$!',
    steps: [
      {
        label: '1. Factor Both Sides Completely and Check n = 1, 2',
        math: [
          'p(p - 1)(p + 1) = n^3(n - 1)(n + 1)(n^2 + 1)',
          'n = 1 \\implies p^3 - p = 0 \\; (\\text{no prime}); \\qquad n = 2 \\implies p^3 - p = 120 \\implies p = 5',
        ],
        note: 'Since $p \\mapsto p^3 - p$ strictly increases ($3^3-3=24 < 5^3-5=120 < 7^3-7=336$), $n = 2$ gives the unique prime $p = 5$.',
        tag: 'l2.4-small',
        chips: [{ text: '(p, n) = (5, 2) works!', tone: 'green' }],
      },
      {
        label: '2. Cap p ≤ n² + 1 via Euclid’s Lemma for n ≥ 3',
        math: [
          'p \\mid n^3(n - 1)(n + 1)(n^2 + 1) \\implies p \\mid n,\\; (n - 1),\\; (n + 1), \\text{ or } (n^2 + 1) \\implies p \\le n^2 + 1',
        ],
        note: 'For $n \\ge 2$, the largest of the four positive factors is $n^2 + 1$, so primality of $p$ immediately forces $p \\le n^2 + 1$!',
        isKeyManipulation: true,
        tag: 'l2.4-cap',
        chips: [{ text: 'Euclid’s Lemma ⇒ p ≤ n² + 1', tone: 'blue' }],
      },
      {
        label: '3. Degree Inequality Kills All n ≥ 3',
        math: [
          'p^3 - p \\le (n^2 + 1)^3 - (n^2 + 1) = n^6 + 3n^4 + 2n^2',
          '(n^7 - n^3) - (n^6 + 3n^4 + 2n^2) = n^2\\bigl(n^4(n - 1) - 3n^2 - n - 2\\bigr) > 0 \\quad (\\forall\\, n \\ge 3)',
        ],
        note: 'For $n \\ge 3$, $n^4(n - 1) \\ge 2n^4 \\ge 18n^2 > 3n^2 + n + 2$, so $p^3 - p < n^7 - n^3$ strictly! Unique solution: **$(p, n) = (5, 2)$**.',
        isKeyManipulation: true,
        tag: 'l2.4-kill',
        chips: [{ text: 'Unique solution (5, 2)', tone: 'gold' }],
      },
    ],
    takeaway:
      'Whenever a prime $p$ multiplies a polynomial $p(p^2 - 1) = \\prod Q_i(n)$, Euclid’s Lemma immediately caps $p \\le \\max Q_i(n)$, turning a two-variable Diophantine equation into a one-variable degree inequality!',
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
    keyIdea:
      'Isolate the $k \\ge 2$ entries $\\ge 2$ as $2 \\le b_1 \\le \\dots \\le b_k$, eliminate $n$ via $n - k = \\prod b_j - \\sum b_j$, and inspect $2n - S = \\prod b_j - 2\\sum b_j + 2k$ for $k = 2$ (SFFT $(b_1 - 2)(b_2 - 2) \\ge 0$) vs. $k \\ge 3$ (strictly positive)!',
    steps: [
      {
        label: '1. Compress All 1’s and Eliminate n from 2n − S',
        math: [
          '2 \\le b_1 \\le \\dots \\le b_k \\; (k \\ge 2), \\qquad (n - k) + \\sum_{j=1}^k b_j = \\prod_{j=1}^k b_j = S',
          '2n - S = 2\\Bigl(k + \\prod b_j - \\sum b_j\\Bigr) - \\prod b_j = \\prod_{j=1}^k b_j - 2\\sum_{j=1}^k b_j + 2k',
        ],
        note: 'Note $k = 0$ gives $n = 1$ ($\\bot$) and $k = 1$ gives $(n - 1) + b_1 = b_1 \\Rightarrow n = 1$ ($\\bot$), so $k \\ge 2$ always!',
        isKeyManipulation: true,
        tag: 'l2.5-comp',
        chips: [{ text: '2n − S = ∏bⱼ − 2∑bⱼ + 2k', tone: 'blue' }],
      },
      {
        label: '2. Case k = 2 Collapses via SFFT to (b₁ − 2)(b₂ − 2) ≥ 0',
        math: [
          '2n - S = b_1 b_2 - 2(b_1 + b_2) + 4 = (b_1 - 2)(b_2 - 2) \\ge 0',
        ],
        note: 'Equality holds iff $b_1 = 2$ (since $2 \\le b_1 \\le b_2$), which forces $(n - 2) + 2 + b_2 = 2b_2 \\implies b_2 = n$, i.e., $(a_1, \\dots, a_n) = (1, 1, \\dots, 1, 2, n)$!',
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
        note: 'Increasing any $b_r$ strictly increases $F$, and $2^k > 2k$ for all $k \\ge 3$ by induction ($2^3 = 8 > 6$), so $S < 2n$ strictly whenever $k \\ge 3$!',
        isKeyManipulation: true,
        tag: 'l2.5-k3',
        chips: [{ text: 'k ≥ 3 ⇒ 2n − S ≥ 2ᵏ − 2k > 0', tone: 'violet' }],
      },
    ],
    takeaway:
      'In ANY $\\sum a_i = \\prod a_i$ problem, compress all $1$’s into $n - k = \\prod b_j - \\sum b_j$ ($b_j \\ge 2$) so $n$ disappears and SFFT $(b_1 - 2)(b_2 - 2)$ immediately governs the tightest case $k = 2$!',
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
    keyIdea:
      'Rewrite $a^2 = c^2 - b^2 = d(c + b)$ and set $a = dk$ to lock $2b = d(k^2 - 1)$ and $2c = d(k^2 + 1)$: pairwise coprimality kills every odd prime divisor of $d$ AND kills $4 \\mid d$, forcing $d \\in \\{1, 2\\}$!',
    steps: [
      {
        label: '1. Express b and c Directly via a = dk',
        math: [
          'a^2 = (c - b)(c + b) = d(c + b), \\quad a = dk \\implies c + b = dk^2, \\quad c - b = d',
          '2b = d(k^2 - 1), \\qquad 2c = d(k^2 + 1)',
        ],
        note: 'Adding and subtracting $c + b = dk^2$ and $c - b = d$ gives $2b$ and $2c$ without ever needing $(2st, s^2-t^2, s^2+t^2)$!',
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
        note: 'If $4 \\mid d$, then $2$ divides both $a$ and $b$, contradicting $\\gcd(a, b) = 1$; combined with no odd prime divisors, this traps $d \\in \\{1, 2\\}$ and proves $d \\le 2$!',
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
        note: 'For every $m \\ge 1$, $a < b < c$ and $\\gcd(b, c) = 1$ (consecutive integers), so all $4$ triples are valid.',
        tag: 'l2.6-c1',
        chips: [{ text: 'd = 1: 4 triangles', tone: 'violet' }],
      },
      {
        label: '4. Enumerate Case d = 2 (Enforce a < b < c!)',
        math: [
          'k = 2m \\; (m \\ge 1) \\implies (a, b, c) = (4m,\\; 4m^2 - 1,\\; 4m^2 + 1)',
          '8m^2 + 4m < 100,\\; a < b \\iff m \\in \\{2, 3\\} \\implies (8, 15, 17),\\; (12, 35, 37)',
        ],
        note: 'If $k$ were odd, then $a = 2k, b = k^2 - 1, c = k^2 + 1$ would all be even, contradicting pairwise coprimality; thus $k = 2m$ must be even. Watch out: $m = 1$ gives $(4, 3, 5)$, which violates $a < b < c$! The complete list of $6$ triangles is $(3,4,5), (5,12,13), (7,24,25), (9,40,41), (8,15,17), (12,35,37)$.',
        isKeyManipulation: true,
        tag: 'l2.6-c2',
        chips: [{ text: '6 triangles total (drop (4,3,5))', tone: 'gold' }],
      },
    ],
    takeaway:
      'Factoring $a^2 = (c - b)(c + b)$ directly solves $(c - b) \\mid a$ in three lines, and ALWAYS double-check strict ordering $a < b < c$ at the end (dropping $(4, 3, 5)$ in $d = 2$)!',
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
    keyIdea:
      'Substitute $c = b + 1$ to get $a^2 = 2b + 1 = 2c - 1$: immediately $a$ is odd, $b = 2k(k + 1)$ is divisible by $4$, and modulo $c$ BOTH $b \\equiv -1$ AND $a^2 \\equiv -1$, so $a^b + b^a = (a^2)^{2m} + b^a \\equiv 1 - 1 = 0 \\pmod{c}$!',
    steps: [
      {
        label: '1. Prove (i) a Is Odd and (ii) 4 | b',
        math: [
          'a^2 = c^2 - b^2 = (c - b)(c + b) = 2b + 1 \\implies a \\text{ odd } (a = 2k + 1,\\; k \\ge 1)',
          '2b + 1 = (2k + 1)^2 = 4k^2 + 4k + 1 \\implies b = 2k(k + 1) \\implies 4 \\mid b',
        ],
        note: 'Because $k(k + 1)$ is a product of two consecutive integers, $2 \\mid k(k + 1)$, so $4 \\mid b$!',
        isKeyManipulation: true,
        tag: 'l2.7-i-ii',
        chips: [
          { text: 'a = 2k + 1 odd', tone: 'blue' },
          { text: 'b = 2k(k + 1) ⇒ 4 | b', tone: 'green' },
        ],
      },
      {
        label: '2. Lock Congruences b ≡ −1 and a² ≡ −1 (mod c)',
        math: [
          'b = c - 1 \\equiv -1 \\pmod{c}, \\qquad a^2 = 2b + 1 = 2(c - 1) + 1 = 2c - 1 \\equiv -1 \\pmod{c}',
        ],
        note: 'Watch the twin $-1$ miracle: $b = c - 1 \\equiv -1 \\pmod{c}$, AND substituting into $a^2 = 2b + 1 = 2c - 1$ collapses $a^2$ to $-1 \\pmod{c}$ as well!',
        isKeyManipulation: true,
        tag: 'l2.7-modc',
        chips: [{ text: 'a² ≡ b ≡ −1 (mod c)', tone: 'violet' }],
      },
      {
        label: '3. Prove (iii) c | (aᵇ + bᵃ)',
        math: [
          'b = 4m,\\; a \\text{ odd} \\implies a^b + b^a = (a^2)^{2m} + b^a \\equiv (-1)^{2m} + (-1)^a = 1 + (-1) = 0 \\pmod{c}',
        ],
        note: 'Now parity finishes the proof cleanly: $(a^2)^{2m} \\equiv (-1)^{\\text{even}} = +1$ while $b^a \\equiv (-1)^{\\text{odd}} = -1$, so $a^b + b^a \\equiv 1 + (-1) = 0 \\pmod{c}$!',
        isKeyManipulation: true,
        tag: 'l2.7-iii',
        chips: [{ text: '$(-1)^{2m} + (-1)^a \\equiv 0 \\pmod{c}$', tone: 'gold' }],
      },
    ],
    takeaway:
      'Any Pythagorean triple with $c - b = 1$ satisfies $a^2 = 2b + 1 = 2c - 1$, locking $4 \\mid b$ and $a^2 \\equiv b \\equiv -1 \\pmod{c}$ simultaneously!',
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
    keyIdea:
      'Rewrite $(a + 1) + \\dots + (a + r) = n$ as $2n = r(2a + r + 1)$: the two factors $u = r$ and $v = 2a + r + 1$ have OPPOSITE parity and $2 \\le u < v$, which exists if and only if $n$ has an odd prime divisor (i.e. $n$ is NOT a power of $2$)!',
    steps: [
      {
        label: '1. Convert Sum to Opposite-Parity Factorization 2n = uv',
        math: [
          '\\sum_{j=1}^{r}(a + j) = \\frac{r(2a + r + 1)}{2} = n \\iff 2n = r(2a + r + 1) \\quad (a \\ge 0,\\; r \\ge 2)',
        ],
        note: 'Setting $u = r$ and $v = 2a + r + 1$, we have $v - u = 2a + 1 \\ge 1$ odd, so $u, v$ have OPPOSITE parity and $2 \\le u < v$!',
        isKeyManipulation: true,
        tag: 'l2.8-fac',
        chips: [{ text: '2n = uv, u ≢ v (mod 2), 2 ≤ u < v', tone: 'blue' }],
      },
      {
        label: '2. Necessity: Powers of 2 Have No Such Factorization',
        math: [
          'n = 2^l \\implies 2n = 2^{l+1} = uv \\; (u \\not\\equiv v \\pmod{2}) \\implies \\text{odd factor} = 1 \\; (\\text{violates } 2 \\le u < v)',
        ],
        note: 'The ONLY odd divisor of $2^{l+1}$ is $1$, so no factorization with $2 \\le u < v$ exists; thus powers of $2$ fail!',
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
        note: 'Because $2^{l+1}$ is even and $m \\ge 3$ is odd, $u$ and $v$ automatically have opposite parity, $2 \\le u < v$, and $uv = 2n$; yielding a valid representation!',
        isKeyManipulation: true,
        tag: 'l2.8-suff',
        chips: [{ text: 'Odd factor m ≥ 3 ⇒ exact solution', tone: 'green' }],
      },
    ],
    takeaway:
      'Even better: the EXACT number of ways to express $n$ as a sum of $\\ge 1$ consecutive positive integers equals the number of ODD divisors of $n$ (each odd $m \\mid n$ pairs uniquely with $2n/m$)!',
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
    keyIdea:
      'Factor $p_1 p_2 = (a - 2)(a + 2)$: ruling out $a - 2 = 1$ (since $p_1 p_2 = 5$ is impossible) locks $\\{a - 2, a + 2\\} = \\{p_1, p_2\\}$, so $|p_2 - p_1| = |p_3 - p_1| = 4$ traps $\\{p_1 - 4, p_1, p_1 + 4\\}$ as three primes covering all residues mod $3$!',
    steps: [
      {
        label: '1. Factor Both Squares as Differences of Squares',
        math: [
          '4 + p_1 p_2 = a^2,\\; 4 + p_1 p_3 = b^2 \\implies p_1 p_2 = (a - 2)(a + 2), \\quad p_1 p_3 = (b - 2)(b + 2)',
        ],
        note: 'Moving $4$ across to $a^2 - 4 = (a - 2)(a + 2)$ turns a prime product into two factors differing by $4$; since $a^2 = 4 + p_1 p_2 \\ge 4 + 4 = 8$ and $b^2 = 4 + p_1 p_3 \\ge 8$, we have $a, b \\ge 3$ directly, so both factors are positive integers!',
        tag: 'l2.9-fac',
        chips: [{ text: 'p₁p₂ = (a−2)(a+2)', tone: 'blue' }],
      },
      {
        label: '2. Lock |p₂ − p₁| = |p₃ − p₁| = 4',
        math: [
          'a - 2 = 1 \\implies a + 2 = 5 \\implies p_1 p_2 = 5 \\; (\\bot,\\; 5 \\text{ is prime})',
          '\\implies \\{a - 2, a + 2\\} = \\{p_1, p_2\\} \\implies |p_2 - p_1| = 4, \\qquad |p_3 - p_1| = 4',
        ],
        note: 'Since $p_2 \\neq p_3$, one of $p_2, p_3$ must be $p_1 - 4$ and the other $p_1 + 4$, so $\\{p_1 - 4, p_1, p_1 + 4\\}$ are THREE primes with $p_1 \\ge 6$!',
        isKeyManipulation: true,
        tag: 'l2.9-ap',
        chips: [{ text: '{p₁−4, p₁, p₁+4} all prime!', tone: 'violet' }],
      },
      {
        label: '3. Sieve the Step-4 Arithmetic Progression Modulo 3',
        math: [
          '(p_1 - 4,\\; p_1,\\; p_1 + 4) \\equiv (p_1 - 1,\\; p_1,\\; p_1 + 1) \\pmod{3}',
          'p_1 - 4 = 3 \\implies p_1 = 7,\\; \\{p_2, p_3\\} = \\{3, 11\\}',
        ],
        note: 'As three consecutive residue classes mod $3$, one must be divisible by $3$, hence equal to $3$. Since $p_1 \\ge 6$, $p_1 - 4 = 3 \\implies (p_1, p_2, p_3) \\in \\{(7, 3, 11),\\; (7, 11, 3)\\}$ (check: $4+21=25=5^2$, $4+77=81=9^2$ ✓)!',
        isKeyManipulation: true,
        tag: 'l2.9-mod3',
        chips: [{ text: '(7, 3, 11) and (7, 11, 3)', tone: 'gold' }],
      },
    ],
    takeaway:
      'Whenever primes satisfy $p_1 p_2 = x^2 - 4$, excluding $x - 2 = 1$ locks the two primes $4$ apart; three primes in AP of step $4$ (coprime to $3$) immediately force the smallest prime to equal $3$!',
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
    keyIdea:
      'The sum of $12$ consecutive integers is $12n + 66 = 6(2n + 11) \\equiv 2 \\pmod{4}$ (since $v_2 = 1$), never a square; centering $11$ consecutive integers at $n$ gives $11n$, so pick $n = 11$ ($6 + \\dots + 16 = 121 = 11^2$)!',
    steps: [
      {
        label: '1. Sum 12 Consecutive Integers Explicitly',
        math: [
          'S_{12} = \\sum_{j=0}^{11} (n + j) = 12n + \\frac{11 \\cdot 12}{2} = 12n + 66 = 6(2n + 11)',
        ],
        note: 'Pulling out the factor $6$ from $12n + 66 = 6(2n + 11)$ exposes the $2$-adic structure right away: $2n + 11$ is ALWAYS odd, so $v_2(S_{12}) = 1$, which can never be even for a square!',
        tag: 'l2.10-s12',
        chips: [{ text: 'S₁₂ = 6(2n + 11)', tone: 'blue' }],
      },
      {
        label: '2. Kill S₁₂ Modulo 4 (v₂ = 1)',
        math: [
          '2n + 11 \\text{ odd} \\implies v_2(S_{12}) = 1 \\implies S_{12} \\equiv 2 \\pmod{4} \\implies S_{12} \\text{ is not a perfect square}',
        ],
        note: 'Because every square satisfies $k^2 \\equiv 0$ or $1 \\pmod{4}$, $S_{12}$ can NEVER be a perfect square for any $n \\in \\mathbb{Z}$!',
        isKeyManipulation: true,
        tag: 'l2.10-mod4',
        chips: [{ text: 'S₁₂ ≡ 2 (mod 4) ⇒ not a square', tone: 'red' }],
      },
      {
        label: '3. Construct 11 Consecutive Integers Summing to 11²',
        math: [
          '\\sum_{j=-5}^{5} (n + j) = 11n \\xrightarrow{n = 11} 6 + 7 + 8 + \\dots + 16 = 11 \\cdot 11 = 121 = 11^2',
        ],
        note: 'Centering $11$ consecutive integers at $n = 11$ produces $6, 7, 8, \\dots, 16$ with sum $121 = 11^2$!',
        isKeyManipulation: true,
        tag: 'l2.10-s11',
        chips: [{ text: '6 + 7 + ⋯ + 16 = 121 = 11²', tone: 'green' }],
      },
    ],
    takeaway:
      'The sum of $2m$ consecutive integers is $m(2n + 2m - 1)$ with $v_2 = v_2(m)$: whenever $m \\equiv 2 \\pmod{4}$ ($4k$ consecutive integers with $k$ odd, such as $4, 12, 20$), the sum is ALWAYS $\\equiv 2 \\pmod{4}$ and never a square!',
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
    keyIdea:
      'Apply Lemma 11.8(a) TWICE: $3 \\mid c$ forces $3 \\mid a$ AND $3 \\mid b$, so $(a/3, b/3, c/3)$ is AGAIN a Pythagorean triple whose product carries one MORE factor of $3$, giving $3^3 \\cdot 3 = 3^4$!',
    steps: [
      {
        label: '1. First Mod-3 Lock Forces 3 | a and 3 | b',
        math: [
          '3 \\mid c \\implies a^2 + b^2 = c^2 \\equiv 0 \\pmod{3} \\implies 3 \\mid a \\text{ and } 3 \\mid b',
        ],
        note: 'By Lemma 11.8(a), since squares mod $3$ lie in $\\{0, 1\\}$, $a^2 + b^2 \\equiv 0 \\pmod{3}$ forces BOTH $a$ and $b$ to be multiples of $3$.',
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
        note: 'Because $(a\', b\', c\')$ is ITSELF a Pythagorean triple, Lemma 11.8(a) guarantees $3 \\mid a\' b\'$, yielding a FOURTH factor of $3$!',
        isKeyManipulation: true,
        tag: 'l2.11-lock2',
        chips: [{ text: '3³ · 3 = 3⁴ | abc always!', tone: 'green' }],
      },
      {
        label: '3. Sharpness Witness (9, 12, 15) Locks Option (D)',
        math: [
          '(a, b, c) = (9, 12, 15) \\in P \\implies abc = 9 \\cdot 12 \\cdot 15 = 1620 = 3^4 \\cdot 20 \\quad (3^5 \\nmid 1620)',
        ],
        note: 'Scaling $(3, 4, 5)$ by $3$ gives exact $v_3(abc) = 4$, confirming $n = 4$ is sharp → **Option (D)**!',
        tag: 'l2.11-sharp',
        chips: [{ text: 'Answer: (D) 4', tone: 'gold' }],
      },
    ],
    takeaway:
      'When a condition like $3 \\mid c$ forces $3 \\mid a, b$ simultaneously in a homogeneous equation, rescale $(a/3, b/3, c/3)$ and re-apply Lemma 11.8 to collect the extra hidden factor of $3$!',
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
    keyIdea:
      'Multiply by $4$ to handle the odd coefficient $19$ and factor $(2k - 2n - 19)(2k + 2n + 19) = 7$: testing both positive factorizations of the prime $7$ catches BOTH solutions $n = -8$ and $n = -11$!',
    steps: [
      {
        label: '1. Multiply by 4 and Complete the Square',
        math: [
          '4n^2 + 76n + 368 = 4k^2 \\iff (2n + 19)^2 + 7 = (2k)^2 \\iff (2k - 2n - 19)(2k + 2n + 19) = 7',
        ],
        note: 'Take $k \\ge 0$ WLOG; since the two factors sum to $4k \\ge 0$, both must be positive divisors of $7$.',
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
        note: 'Notice the beautiful quadratic symmetry around the vertex $n = -19/2$: BOTH $n = -8$ and its reflection $n = -11$ evaluate to the exact same perfect square $4 = 2^2$!',
        isKeyManipulation: true,
        tag: 'l2.12-sol',
        chips: [{ text: 'n = −8 and n = −11 BOTH work', tone: 'green' }],
      },
      {
        label: '3. Verify Remaining Options Are Non-Squares',
        math: [
          'n = -19 \\implies 92 \\; (\\text{not a square}), \\qquad n = -4 \\implies 16 - 76 + 92 = 32 \\; (\\text{not a square})',
        ],
        note: 'Checking the remaining choices ($n = -19 \\mapsto 92$ and $n = -4 \\mapsto 32$, neither a square) confirms that on this MSQ, **Options (B) and (D)** are both correct!',
        tag: 'l2.12-msq',
        chips: [{ text: 'Answer: (B) and (D)', tone: 'gold' }],
      },
    ],
    takeaway:
      'On MSQs for quadratic squares $n^2 + Bn + C = k^2$, factoring $(2k - 2n - B)(2k + 2n + B) = 4C - B^2$ guarantees you catch EVERY valid integer $n$ (and never stop after spotting the first option)!',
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
    keyIdea:
      'Absorb $(p + q)^2$ to write $m^2 - (p + q)^2 = 5pq \\iff (m - p - q)(m + p + q) = 5pq$, whose factors differ by $2(p + q)$: testing all divisor pairs of $5pq$ via SFFT pins down $(p, q) = (3, 11)$ uniquely!',
    steps: [
      {
        label: '1. Absorb (p + q)² and Factor Difference of Squares',
        math: [
          'm^2 = p^2 + q^2 + 7pq = (p + q)^2 + 5pq \\iff (m - p - q)(m + p + q) = 5pq',
        ],
        note: 'Set $u = m - p - q$ and $v = m + p + q$: then $1 \\le u < v$, $uv = 5pq$, and $v - u = 2(p + q)$!',
        isKeyManipulation: true,
        tag: 'l2.13-fac',
        chips: [{ text: 'uv = 5pq, v − u = 2(p + q)', tone: 'blue' }],
      },
      {
        label: '2. Find the Winning Case (u, v) = (5, pq) via SFFT',
        math: [
          'pq - 5 = 2p + 2q \\iff (p - 2)(q - 2) = 9 \\implies p - 2 = 1,\\; q - 2 = 9 \\implies (p, q) = (3, 11)',
        ],
        note: 'Since $0 \\le p - 2 < q - 2$, $(1, 9)$ is the UNIQUE factorization, yielding $(p, q) = (3, 11)$ (check: $3^2 + 11^2 + 7\\cdot 3\\cdot 11 = 361 = 19^2$ ✓)!',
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
        note: 'Even the special case $p = 5$ with $\\{q, 25\\}$ fails ($|25 - q| = 10 + 2q \\Rightarrow q = 5$ or $-35$). Hence $(3, 11)$ is unique, so the largest $q$ is **$11$** → **Option (B)**!',
        tag: 'l2.13-elim',
        chips: [{ text: 'Answer: (B) 11', tone: 'gold' }],
      },
    ],
    takeaway:
      'When a symmetric quadratic $p^2 + q^2 + kpq = m^2$ sits near $(p \\pm q)^2$, absorbing $(p \\pm q)^2$ leaves a tiny product $(k \\mp 2)pq = uv$ whose factor difference $v - u$ is linear in $p, q$, triggering SFFT immediately!',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
  {
    id: 'l2.14',
    chapter: 11,
    badge: 'L2.14',
    title: 'Instant Parity Obstruction on x² + y² + x − y = 2021 (ISI UGA 2021)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2021, Q20',
    isPyq: true,
    priority: 'essential',
    page: 433,
    statement:
      'The number of all integer solutions of the equation $x^2 + y^2 + x - y = 2021$ is:\n(A) $5$  (B) $7$  (C) $1$  (D) $0$',
    keyIdea:
      'Group $x^2 + x = x(x + 1)$ and $y^2 - y = y(y - 1)$: both are products of two consecutive integers, hence ALWAYS even; so the LHS is even while $2021$ is odd!',
    steps: [
      {
        label: '1. Regroup Into Consecutive-Integer Products',
        math: [
          'x^2 + y^2 + x - y = x(x + 1) + y(y - 1)',
        ],
        note: 'For EVERY pair of integers $(x, y) \\in \\mathbb{Z}^2$, one of $x, x + 1$ is even and one of $y, y - 1$ is even.',
        isKeyManipulation: true,
        tag: 'l2.14-grp',
        chips: [{ text: 'x(x+1) and y(y−1) both even', tone: 'blue' }],
      },
      {
        label: '2. Parity Contradiction Modulo 2',
        math: [
          'x(x + 1) + y(y - 1) \\equiv 0 + 0 = 0 \\pmod{2}, \\qquad 2021 \\equiv 1 \\pmod{2} \\quad (\\bot)',
        ],
        note: 'Because $x(x + 1)$ and $y(y - 1)$ are both products of two consecutive integers, both are ALWAYS even, making their sum even, which can NEVER equal the odd integer $2021$!',
        isKeyManipulation: true,
        tag: 'l2.14-mod2',
        chips: [{ text: 'Even ≠ Odd (⊥)', tone: 'red' }],
      },
      {
        label: '3. Conclude Zero Integer Solutions',
        math: [
          '\\#\\{(x, y) \\in \\mathbb{Z}^2 : x^2 + y^2 + x - y = 2021\\} = 0 \\implies \\text{Option (D)}',
        ],
        note: 'That single parity clash rules out every integer pair $(x, y) \\in \\mathbb{Z}^2$ at once, leaving exactly $0$ solutions and confirming **Option (D)**!',
        tag: 'l2.14-ans',
        chips: [{ text: 'Answer: (D) 0', tone: 'gold' }],
      },
    ],
    takeaway:
      'ALWAYS check parity (mod $2$) BEFORE completing the square on $x^2 + y^2 \\pm x \\pm y$: every $n^2 \\pm n = n(n \\pm 1)$ is automatically even!',
  },
];
