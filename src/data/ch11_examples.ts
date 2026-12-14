import type { ProofItemData } from './types';

/**
 * Chapter 11 (Part A): Worked Examples (8 items: we-11.16 through we-11.23)
 * Original PDF pages 414–420.
 */
export const CH11_EXAMPLE_ITEMS: ProofItemData[] = [
  {
    id: 'we-11.16',
    chapter: 11,
    badge: 'WE 11.16',
    title: 'Play 1: Weighted SFFT and Residue Filtering',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Chapter 11 · Play 1 General SFFT',
    priority: 'essential',
    page: 414,
    statement:
      'Find all pairs of integers $(x, y) \\in \\mathbb{Z}^2$ such that $3xy - 5x - 7y = 19$, and count how many solutions exist.',
    keyIdea:
      'When $axy + bx + cy = d$ has leading coefficient $a \\neq 1$, multiply BOTH sides by $a = 3$ before completing the rectangle: $(3x - 7)(3y - 5) = 92$. Then filter all $2\\tau(92) = 12$ integer divisors by the congruence $d \\equiv 2 \\pmod{3}$!',
    steps: [
      {
        label: '1. Scale by a = 3 and Complete the SFFT Rectangle',
        math: [
          '3(3xy - 5x - 7y) = 57 \\iff 9xy - 15x - 21y + 35 = 57 + 35 \\iff (3x - 7)(3y - 5) = 92',
        ],
        note: 'Multiplying by $a = 3$ eliminates fractions and converts $axy + bx + cy = d$ into $(ax + c)(ay + b) = ad + bc$.',
        isKeyManipulation: true,
        tag: 'we-11.16-sfft',
        chips: [{ text: '(3x − 7)(3y − 5) = 92', tone: 'blue' }],
      },
      {
        label: '2. Filter All Integer Divisors of 92 Modulo 3',
        math: [
          '92 = 2^2 \\cdot 23 \\implies 2\\tau(92) = 12 \\text{ divisors } d \\in \\{\\pm 1, \\pm 2, \\pm 4, \\pm 23, \\pm 46, \\pm 92\\}',
          '3x - 7 = d \\iff d \\equiv 2 \\pmod{3} \\iff \\frac{92}{d} \\equiv 1 \\pmod{3} \\iff 3y - 5 = \\frac{92}{d} \\text{ has } y \\in \\mathbb{Z}',
        ],
        note: 'Because $92 \\equiv 2 \\pmod{3}$, any divisor $d \\equiv 2 \\pmod{3}$ automatically makes $92/d \\equiv 1 \\pmod{3}$, so both $x$ and $y$ are integers simultaneously! Exactly $6$ divisors survive: $d \\in \\{2, 23, 92, -1, -4, -46\\}$.',
        isKeyManipulation: true,
        tag: 'we-11.16-div',
        chips: [{ text: 'Filter d ≡ 2 (mod 3) ⇒ 6 hits', tone: 'green' }],
      },
      {
        label: '3. Recover All 6 Integer Pairs (x, y)',
        math: [
          'd \\in \\{2, 23, 92\\} \\implies (x, y) \\in \\{(3, 17),\\; (10, 3),\\; (33, 2)\\}',
          'd \\in \\{-1, -4, -46\\} \\implies (x, y) \\in \\{(2, -29),\\; (1, -6),\\; (-13, 1)\\}',
        ],
        note: 'All $6$ pairs satisfy $3xy - 5x - 7y = 19$ directly (compare with the unit-coefficient $a = 1$ CMI 2011 C1 case in Ch. 2 L2.5, where every divisor survives!).',
        tag: 'we-11.16-bij',
        chips: [{ text: 'Exactly 6 integer pairs', tone: 'gold' }],
      },
    ],
    pitfall:
      'When $a > 1$ in $axy + bx + cy = d$, NEVER answer $2\\tau(|ad + bc|)$ blindly! Scaling by $a$ introduces spurious divisors that fail $ax + c = u \\iff u \\equiv c \\pmod{a}$: here only $6$ of the $12$ divisors of $92$ yield integer $(x, y)$!',
    takeaway:
      'For general bilinear equations $axy + bx + cy = d$, multiply by $a$ to get $(ax + c)(ay + b) = ad + bc$, then filter divisors $u \\mid (ad + bc)$ by $u \\equiv c \\pmod{a}$ and $(ad + bc)/u \\equiv b \\pmod{a}$!',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
      { kind: 'appliesTo', target: '11/l1.1' },
    ],
  },
  {
    id: 'we-11.17',
    chapter: 11,
    badge: 'WE 11.17',
    title: 'Play 2: Simultaneous Square Squeezing (Titu Intro 41)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 · Introductory 41',
    priority: 'essential',
    page: 415,
    statement:
      'Find all pairs $(x, y)$ of **nonnegative** integers such that $x^2 + 3y$ and $y^2 + 3x$ are simultaneously perfect squares.',
    keyIdea:
      'Order $x \\ge y \\ge 0$ by symmetry. Handle the boundary $y = 0$ separately (yielding an infinite family!), and for $x \\ge y \\ge 1$ sandwich $x^2 < x^2 + 3y < (x + 2)^2$ to lock $3y = 2x + 1$ before squeezing $y^2 + 3x$!',
    steps: [
      {
        label: '1. Boundary Case y = 0 (Infinite Family!)',
        math: [
          'y = 0 \\implies x^2 + 3y = x^2,\\; y^2 + 3x = 3x = s^2 \\; (s \\in \\mathbb{Z}_{\\ge 0}) \\iff x = 3t^2 \\quad (t \\in \\mathbb{Z}_{\\ge 0})',
        ],
        note: 'Restoring symmetry produces the entire infinite family $(3t^2, 0)$ and $(0, 3t^2)$ for all $t \\ge 0$ (including $(0, 0)$ at $t = 0$).',
        tag: 'we-11.17-zero',
        chips: [{ text: '(3t², 0) and (0, 3t²)', tone: 'violet' }],
      },
      {
        label: '2. Squeeze the Larger Variable Expression x² + 3y',
        math: [
          'x \\ge y \\ge 1 \\implies x^2 < x^2 + 3y \\le x^2 + 3x < x^2 + 4x + 4 = (x + 2)^2',
          '\\implies x^2 + 3y = (x + 1)^2 = x^2 + 2x + 1 \\implies 3y = 2x + 1',
        ],
        note: 'The ONLY integer square strictly between $x^2$ and $(x + 2)^2$ is $(x + 1)^2$, collapsing the first quadratic condition into the linear equation $x = \\frac{3y - 1}{2}$!',
        isKeyManipulation: true,
        tag: 'we-11.17-sq1',
        chips: [{ text: '3y = 2x + 1', tone: 'blue' }],
      },
      {
        label: '3. Squeeze the Second Expression y² + 3x',
        math: [
          'y = 1 \\implies x = 1:\\; 1^2 + 3 = 4 = 2^2 \\; \\checkmark',
          'y \\ge 2 \\implies (y + 1)^2 < y^2 + 3x < (y + 3)^2 \\quad \\text{since } (y+3)^2 - (y^2 + 3x) = \\frac{3y + 21}{2} > 0',
        ],
        note: 'For $y \\ge 2$, $3x \\ge 3y > 2y + 1$ gives $y^2 + 3x > (y + 1)^2$, while substituting $x = \\frac{3y - 1}{2}$ shows $y^2 + 3x < (y + 3)^2$. Thus $y^2 + 3x = (y + 2)^2$, i.e., $3x = 4y + 4$!',
        isKeyManipulation: true,
        tag: 'we-11.17-sq2',
        chips: [{ text: 'y ≥ 2 ⇒ 3x = 4y + 4', tone: 'green' }],
      },
      {
        label: '4. Solve the Linear System and Restore Symmetry',
        math: [
          '2x = 3y - 1,\\; 3x = 4y + 4 \\implies 3(3y - 1) = 2(4y + 4) \\implies y = 11,\\; x = 16',
          '16^2 + 3(11) = 289 = 17^2, \\qquad 11^2 + 3(16) = 169 = 13^2',
        ],
        note: 'Restoring symmetry, the complete solution set in $\\mathbb{Z}_{\\ge 0}^2$ is $(3t^2, 0),\\; (0, 3t^2)$ ($t \\ge 0$), $(1, 1),\\; (16, 11),$ and $(11, 16)$!',
        tag: 'we-11.17-sol',
        chips: [{ text: '(1,1), (16,11), (11,16) + 0-family', tone: 'gold' }],
      },
    ],
    takeaway:
      'When asked for NONNEGATIVE integer solutions to a symmetric square system, ALWAYS check $y = 0$ before assuming $x \\ge y \\ge 1$; then squeeze the larger variable’s expression first to turn a quadratic into a linear equation!',
    relations: [
      { kind: 'requires', target: '11/lem-11.3' },
      { kind: 'requires', target: '11/thm-11.4' },
    ],
  },
  {
    id: 'we-11.18',
    chapter: 11,
    badge: 'WE 11.18',
    title: 'Play 3: Factoring Plus Order-Based Mod 19 Obstruction (USAMO 2005)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'USAMO 2005 / Titu Adv 34',
    priority: 'essential',
    page: 416,
    statement:
      'Prove that the system of equations\n$$x^6 + x^3 + x^3 y + y = 147^{157}, \\qquad x^3 + x^3 y + y^2 + y + z^9 = 157^{147}$$\nhas no solutions in integers $x, y, z$.',
    keyIdea:
      'Add BOTH equations to complete the square $(x^3 + y + 1)^2 + z^9 = 147^{157} + 157^{147} + 1$, then sieve modulo $p = 19$ (since $9 \\mid (19 - 1)$, forcing $z^9 \\equiv 0, 1, \\text{ or } -1 \\pmod{19}$ while $147 \\equiv -5$ and $157 \\equiv +5 \\pmod{19}$)!',
    steps: [
      {
        label: '1. Add Both Equations to Complete the Square',
        math: [
          '147^{157} + 157^{147} = (x^6 + 2x^3 + 2x^3 y + y^2 + 2y) + z^9 = (x^3 + y + 1)^2 - 1 + z^9',
          'u := x^3 + y + 1 \\in \\mathbb{Z} \\implies u^2 + z^9 = 147^{157} + 157^{147} + 1',
        ],
        note: 'Adding the two equations eliminates the messy cross-terms cleanly into a single square $u^2$ plus $z^9$!',
        isKeyManipulation: true,
        tag: 'we-11.18-add',
        chips: [{ text: 'u² + z⁹ = 147¹⁵⁷ + 157¹⁴⁷ + 1', tone: 'blue' }],
      },
      {
        label: '2. Choose Magic Prime p = 19 and Reduce Powers of 5',
        math: [
          '152 = 8 \\cdot 19 \\implies 147 \\equiv -5,\\; 157 \\equiv +5 \\pmod{19}',
          '5^2 \\equiv 6,\\; 5^3 \\equiv -8,\\; 5^4 \\equiv -2,\\; 5^9 \\equiv (-8)(64) \\equiv (-8)(7) \\equiv 1 \\pmod{19}',
        ],
        note: 'Not only does $9 \\mid (19 - 1)$, BOTH bases $147$ and $157$ sit symmetrically $\\pm 5$ away from $152 = 8 \\cdot 19$!',
        isKeyManipulation: true,
        tag: 'we-11.18-p19',
        chips: [{ text: '147 ≡ −5, 157 ≡ +5, 5⁹ ≡ 1 (mod 19)', tone: 'violet' }],
      },
      {
        label: '3. Evaluate the Right-Hand Side Modulo 19',
        math: [
          '157 = 9 \\cdot 17 + 4, \\qquad 147 = 9 \\cdot 16 + 3',
          '147^{157} + 157^{147} + 1 \\equiv -(5^9)^{17} 5^4 + (5^9)^{16} 5^3 + 1 \\equiv -(-2) + (-8) + 1 = -5 \\equiv 14 \\pmod{19}',
        ],
        note: 'Because $5^9 \\equiv 1 \\pmod{19}$, reducing both massive exponents modulo $9$ shrinks $147^{157} + 157^{147} + 1$ to tiny powers of $5$ that collapse directly to $14 \\pmod{19}$!',
        tag: 'we-11.18-rhs',
        chips: [{ text: 'RHS ≡ 14 (mod 19)', tone: 'ink' }],
      },
      {
        label: '4. Ninth-Power vs. Quadratic-Residue Clash mod 19',
        math: [
          'z^9 \\equiv 0, 1, \\text{ or } -1 \\pmod{19} \\implies u^2 \\equiv 14 - z^9 \\equiv 13, 14, \\text{ or } 15 \\pmod{19}',
          '\\{t^2 \\bmod 19 : t \\in \\mathbb{Z}\\} = \\{0, 1, 4, 5, 6, 7, 9, 11, 16, 17\\} \\quad (13, 14, 15 \\text{ all QNR!})',
        ],
        note: 'By Fermat’s Little Theorem, $(z^9)^2 = z^{18} \\equiv 1 \\pmod{19}$ for $19 \\nmid z$, so $z^9 \\equiv 0, 1,$ or $-1 \\pmod{19}$. None of $13, 14, 15$ is a quadratic residue mod $19$; contradiction!',
        isKeyManipulation: true,
        tag: 'we-11.18-clash',
        chips: [{ text: '13, 14, 15 all non-squares mod 19!', tone: 'red' }],
      },
    ],
    takeaway:
      'Whenever an equation features a high exponent like $z^9$, immediately test the prime $p = 2k + 1$ ($p = 19$ here) where $z^k \\equiv 0, 1, \\text{ or } -1 \\pmod{p}$ locks the remaining square $u^2$ into just three residues!',
    relations: [
      { kind: 'appliesTo', target: '11/l1.2' },
      { kind: 'appliesTo', target: '11/l2.16' },
    ],
  },
  {
    id: 'we-11.19',
    chapter: 11,
    badge: 'WE 11.19',
    title: 'Play 4A: Pythagorean Triangles with Area Equal to Perimeter (Burton 12.1 #8)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton §12.1 #8 · Worked Example',
    priority: 'essential',
    page: 417,
    statement:
      'Find all Pythagorean triangles whose areas are equal to their perimeters.',
    keyIdea:
      'Eliminate the hypotenuse $z = \\frac{1}{2}xy - (x + y)$ directly into $x^2 + y^2 = z^2$ so $x^2 + y^2$ cancels completely, collapsing the system into SFFT $(x - 4)(y - 4) = 8$, and NEVER assume primitivity!',
    steps: [
      {
        label: '1. Eliminate Hypotenuse z into x² + y² = z²',
        math: [
          'z = \\frac{1}{2}xy - (x + y) \\implies x^2 + y^2 = \\frac{1}{4}x^2 y^2 - xy(x + y) + x^2 + 2xy + y^2',
        ],
        note: 'Let the legs be $x \\le y$ and hypotenuse $z$ in $\\mathbb{Z}_{>0}$. Squaring $z = \\frac{1}{2}xy - (x + y)$ cancels $x^2 + y^2$ from BOTH sides!',
        isKeyManipulation: true,
        tag: 'we-11.19-elim',
        chips: [{ text: 'x² + y² cancels completely!', tone: 'blue' }],
      },
      {
        label: '2. Divide by xy/4 and Factor via SFFT',
        math: [
          'xy - 4x - 4y + 8 = 0 \\iff (x - 4)(y - 4) = 8',
        ],
        note: 'Since $x, y > 0$, multiplying by $4/(xy)$ is lossless and adding $8$ completes the SFFT rectangle.',
        isKeyManipulation: true,
        tag: 'we-11.19-sfft',
        chips: [{ text: '(x − 4)(y − 4) = 8', tone: 'violet' }],
      },
      {
        label: '3. Rule Out Negative Divisor Pairs and Enumerate Solutions',
        math: [
          'x, y \\ge 1 \\implies x - 4, y - 4 \\ge -3 \\implies 0 < x - 4 \\le y - 4',
          '(1, 8) \\implies (x, y, z) = (5, 12, 13), \\qquad (2, 4) \\implies (x, y, z) = (6, 8, 10)',
        ],
        note: 'The negative pairs $(-8, -1)$ and $(-4, -2)$ both violate $x \\ge 1$. Notice $(6, 8, 10) = 2(3, 4, 5)$ is NON-PRIMITIVE (area $= 24 =$ perimeter) and $(5, 12, 13)$ has area $= 30 =$ perimeter!',
        isKeyManipulation: true,
        tag: 'we-11.19-sol',
        chips: [
          { text: '(5, 12, 13) & (6, 8, 10)', tone: 'green' },
          { text: '(6,8,10) is non-primitive!', tone: 'gold' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Alternative Solution: Parametrize via Theorem 11.7',
        summary: 'Insert (x, y, z) = d(2st, s² − t², s² + t²) directly into Area = Perimeter to get dt(s − t) = 2.',
        steps: [
          {
            label: '1. Substitute General Triple d(2st, s² − t², s² + t²)',
            math: [
              '\\text{Area} = d^2 st(s^2 - t^2) = 2ds(s + t) = \\text{Perimeter}',
            ],
            note: 'Crucially include the scaling factor $d \\ge 1$ so non-primitive triples like $(6, 8, 10)$ are NOT missed!',
            tag: 'we-11.19-alt1',
          },
          {
            label: '2. Cancel ds(s + t) > 0 to Obtain dt(s − t) = 2',
            math: [
              'dt(s - t) = 2 \\implies (d, t, s - t) \\in \\{(1, 1, 2),\\; (1, 2, 1),\\; (2, 1, 1)\\}',
            ],
            note: 'Note $(1, 1, 2) \\Rightarrow (s, t) = (3, 1)$ has SAME parity (invalid primitive seed, duplicates $(6, 8, 10)$), while $(1, 2, 1) \\Rightarrow (s, t) = (3, 2)$ gives $(5, 12, 13)$ and $(2, 1, 1) \\Rightarrow d = 2, (s, t) = (2, 1)$ gives $(6, 8, 10)$!',
            isKeyManipulation: true,
            tag: 'we-11.19-alt2',
            chips: [{ text: 'dt(s − t) = 2', tone: 'green' }],
          },
        ],
      },
    ],
    takeaway:
      'Before automatically inserting $(2st, s^2 - t^2, s^2 + t^2)$ into a symmetric relation in $(x, y, z)$, check whether eliminating $z$ directly turns $x^2 + y^2 = z^2$ into SFFT, and NEVER assume primitivity unless stated!',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
  {
    id: 'we-11.20',
    chapter: 11,
    badge: 'WE 11.20',
    title: 'Play 4B: Infinite Descent on Simultaneous Pythagorean Equations (Burton 12.2 #4(b))',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton §12.2 #4(b) · Worked Example',
    page: 417,
    statement:
      'Prove that the system of simultaneous equations\n$$x^2 + y^2 = z^2 \\qquad \\text{and} \\qquad x^2 - y^2 = w^2$$\nadmits **no** solution in positive integers $x, y, z, w$.',
    keyIdea:
      'Choose a positive solution $(x, y, z, w)$ minimizing $x > 0$ (forcing $\\gcd(x, y) = 1$, $x$ odd, $y$ even): averaging $a = \\frac{z+w}{2}, b = \\frac{z-w}{2}$ creates a primitive Pythagorean triple $(a, b, x)$ with $ab = 2m^2$, driving Fermat’s descent to a smaller solution $(p, q, z_1, w_1)$ with $p < x$!',
    steps: [
      {
        label: '1. Minimize x > 0 to Lock Coprimality & Parities',
        math: [
          '\\gcd(x, y) = 1 \\implies x \\text{ odd},\\; y = 2m \\text{ even},\\; z > w \\text{ odd},\\; \\gcd(z, w) = 1',
        ],
        note: 'Both $x, y$ odd fails $z^2 \\equiv 2 \\pmod{4}$; $x$ even, $y$ odd fails $w^2 \\equiv 3 \\pmod{4}$. Thus $x$ is odd, $y = 2m$ is even, and any odd prime dividing $\\gcd(z, w)$ divides $z^2 \\pm w^2 = 2x^2, 2y^2$, forcing $\\gcd(z, w) = 1$.',
        tag: 'we-11.20-par',
        chips: [{ text: 'x odd, y = 2m, gcd(z,w) = 1', tone: 'blue' }],
      },
      {
        label: '2. Average (z ± w)/2 to Build Primitive Triple with Hypotenuse x',
        math: [
          'a := \\frac{z + w}{2},\\; b := \\frac{z - w}{2} \\implies a^2 + b^2 = \\frac{z^2 + w^2}{2} = x^2, \\qquad ab = \\frac{z^2 - w^2}{4} = 2m^2',
        ],
        note: 'Since $\\gcd(a, b) \\mid (a + b) = z$ and $(a - b) = w$, we have $\\gcd(a, b) = 1$. By Lemma 11.6 on $ab = 2m^2$, one of $a, b$ is even $e = 2v^2$ and the other is odd $o = u^2$!',
        isKeyManipulation: true,
        tag: 'we-11.20-avg',
        chips: [
          { text: 'a² + b² = x²', tone: 'violet' },
          { text: '{a, b} = {2v², u²}', tone: 'green' },
        ],
      },
      {
        label: '3. Parametrize (e, o, x) and Extract p⁴ − q⁴ = u²',
        math: [
          'e = 2st = 2v^2, \\quad o = s^2 - t^2 = u^2, \\quad x = s^2 + t^2 \\quad (\\gcd(s, t) = 1)',
          'st = v^2 \\implies s = p^2,\\; t = q^2 \\implies u^2 = p^4 - q^4 = (p^2 + q^2)(p^2 - q^2)',
        ],
        note: 'Opposite parity of coprime $p > q \\ge 1$ makes $p^2 + q^2$ and $p^2 - q^2$ both odd and coprime (any common divisor divides $2p^2$ and $2q^2$).',
        isKeyManipulation: true,
        tag: 'we-11.20-p4',
        chips: [{ text: '(p² + q²)(p² − q²) = u²', tone: 'blue' }],
      },
      {
        label: '4. Apply Lem 11.6 for Strict Descent p < x',
        math: [
          'p^2 + q^2 = z_1^2, \\qquad p^2 - q^2 = w_1^2, \\qquad x = s^2 + t^2 = p^4 + q^4 > p^4 \\ge p > 0 \\; (\\bot)',
        ],
        note: 'We obtain a strictly smaller positive solution $(p, q, z_1, w_1)$ with $p < x$, contradicting the minimality of $x$!',
        isKeyManipulation: true,
        tag: 'we-11.20-desc',
        chips: [{ text: '0 < p < x (⊥)', tone: 'red' }],
      },
    ],
    takeaway:
      'Notice the bonus corollary: there is NO non-constant 3-term arithmetic progression of squares $w^2, x^2, z^2$ whose common difference $y^2$ is ALSO a square (i.e., $1$ is not a congruent number)!',
    relations: [
      { kind: 'requires', target: '11/lem-11.6' },
      { kind: 'requires', target: '11/thm-11.7' },
    ],
  },
  {
    id: 'we-11.21',
    chapter: 11,
    badge: 'WE 11.21',
    title: 'Play 5: Diagonal Vieta Jumping (ab | a² + b² + 1)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Chapter 11 · Core Vieta Example',
    priority: 'essential',
    page: 419,
    statement:
      'Let $a, b \\in \\mathbb{Z}_{>0}$ be positive integers such that $ab$ divides $a^2 + b^2 + 1$. Prove that\n$$\\frac{a^2 + b^2 + 1}{ab} = 3.$$',
    keyIdea:
      'Fix $k = \\frac{a^2 + b^2 + 1}{ab} \\in \\mathbb{Z}_{>0}$, minimize $x + y$ in $(\\mathbb{Z}_{>0})^2$ with $x \\ge y \\ge 1$, and flip $x\' = ky - x = \\frac{y^2 + 1}{x} > 0$: unlike IMO 1988 P6, $x\'$ can NEVER be $0$, so descent lands on the DIAGONAL $x = y$, forcing $x^2 \\mid 1 \\implies k = 3$!',
    steps: [
      {
        label: '1. Minimize x + y in (ℤ>0)² and Check Diagonal x = y',
        math: [
          'x^2 + y^2 + 1 = kxy, \\qquad x \\ge y \\ge 1 \\text{ minimizes } x + y',
          'x = y \\implies 2x^2 + 1 = kx^2 \\implies x^2 \\mid 1 \\implies x = y = 1 \\implies k = \\frac{1 + 1 + 1}{1} = 3',
        ],
        note: 'Notice $y = 0$ is impossible here because $ab$ is in the denominator; the diagonal $x = y$ is the true base case!',
        isKeyManipulation: true,
        tag: 'we-11.21-diag',
        chips: [{ text: 'Diagonal x = y ⇒ k = 3', tone: 'green' }],
      },
      {
        label: '2. Vieta Flip for Strict Off-Diagonal Case x > y ≥ 1',
        math: [
          't^2 - (ky)t + (y^2 + 1) = 0 \\implies x\' = ky - x \\in \\mathbb{Z}, \\qquad x\' = \\frac{y^2 + 1}{x} > 0',
        ],
        note: 'Here positivity $x\' \\in \\mathbb{Z}_{>0}$ is AUTOMATIC from $\\frac{y^2 + 1}{x} > 0$: no separate sign proof needed!',
        isKeyManipulation: true,
        tag: 'we-11.21-flip',
        chips: [{ text: 'x′ = (y²+1)/x ∈ ℤ>0 automatic!', tone: 'blue' }],
      },
      {
        label: '3. Strict Descent x′ < x Using x ≥ y + 1 ≥ 2',
        math: [
          'x^2 - (y^2 + 1) \\ge x^2 - \\bigl((x - 1)^2 + 1\\bigr) = 2x - 2 \\ge 2 > 0 \\implies x\' = \\frac{y^2 + 1}{x} < \\frac{x^2}{x} = x',
        ],
        note: 'Thus $x\' + y < x + y$, contradicting minimality! Therefore $x > y$ is impossible at the minimum, forcing $x = y = 1$ and $k = 3$!',
        isKeyManipulation: true,
        tag: 'we-11.21-desc',
        chips: [{ text: 'x′ + y < x + y (⊥) ⇒ k = 3', tone: 'gold' }],
      },
    ],
    takeaway:
      'Contrast the two Vieta Jumping landing pads: $ab + 1 \\mid a^2 + b^2$ lands on the AXIS ($y = 0 \\implies k = x^2$), whereas $ab \\mid a^2 + b^2 + 1$ lands on the DIAGONAL ($x = y \\implies k = 3$)!',
    relations: [
      { kind: 'requires', target: '11/thm-11.11' },
      { kind: 'motivates', target: '11/l3.1' },
    ],
  },
  {
    id: 'we-11.22',
    chapter: 11,
    badge: 'WE 11.22',
    title: "Play 6A: Triangular Numbers That Are Squares via Pell's Equation (Burton 12.1 #13)",
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton §12.1 #13 · Worked Example',
    page: 419,
    statement:
      'Prove that there exist infinitely many triangular numbers $T_n = \\frac{n(n + 1)}{2}$ ($n \\in \\mathbb{Z}_{>0}$) that are perfect squares, and find the first four such triangular numbers.',
    keyIdea:
      'Multiply $\\frac{n(n + 1)}{2} = m^2$ by $8$ and add $1$ to complete the square: $(2n + 1)^2 - 8m^2 = 1$, a Pell equation whose positive solutions stand in exact bijection with square triangular numbers!',
    steps: [
      {
        label: '1. Complete the Square to Expose Pell’s Equation x² − 8y² = 1',
        math: [
          '\\frac{n(n + 1)}{2} = m^2 \\iff 4n^2 + 4n + 1 - 8m^2 = 1 \\iff (2n + 1)^2 - 8m^2 = 1',
        ],
        note: 'Set $x = 2n + 1, y = m$. Crucially check the recovery condition: EVERY positive solution $(x, y)$ to $x^2 - 8y^2 = 1$ automatically has $x^2 \\equiv 1 \\pmod{8}$ (hence $x$ is odd!) and $x = \\sqrt{8y^2 + 1} \\ge 3$, so $n = \\frac{x - 1}{2} \\in \\mathbb{Z}_{>0}$ ALWAYS works!',
        isKeyManipulation: true,
        tag: 'we-11.22-pell',
        chips: [
          { text: '(2n + 1)² − 8m² = 1', tone: 'blue' },
          { text: 'x odd & ≥ 3 automatic!', tone: 'green' },
        ],
      },
      {
        label: '2. Find Fundamental Seed (3, 1) & Write Trace Recurrence',
        math: [
          '(x_1, y_1) = (3, 1) \\quad (3^2 - 8 \\cdot 1^2 = 1), \\qquad x_{k+1} = 6x_k - x_{k-1}, \\quad y_{k+1} = 6y_k - y_{k-1}',
        ],
        note: 'By Theorem 11.14, all positive solutions are given by $x_k + y_k\\sqrt{8} = (3 + \\sqrt{8})^k$ starting from $(x_0, y_0) = (1, 0)$ and $(x_1, y_1) = (3, 1)$.',
        isKeyManipulation: true,
        tag: 'we-11.22-rec',
        chips: [{ text: 'zₖ₊₁ = 6zₖ − zₖ₋₁', tone: 'violet' }],
      },
      {
        label: '3. Compute the First Four Square Triangular Numbers',
        math: [
          '(3, 1) \\implies T_1 = 1 = 1^2, \\qquad (17, 6) \\implies T_8 = 36 = 6^2',
          '(99, 35) \\implies T_{49} = 1225 = 35^2, \\qquad (577, 204) \\implies T_{288} = 41616 = 204^2',
        ],
        note: 'Because $k = 1, 2, 3, \\dots$ runs infinitely, there are infinitely many square triangular numbers, starting with $1, 36, 1225, 41616$!',
        tag: 'we-11.22-vals',
        chips: [{ text: '1, 36, 1225, 41616, …', tone: 'gold' }],
      },
    ],
    takeaway:
      'Whenever a quadratic like $n(n + 1) = 2m^2$ must be solved infinitely often, complete the square in $n$ to expose $X^2 - dY^2 = 1$, and ALWAYS verify the parity/congruence recovery condition on $X$!',
    relations: [
      { kind: 'requires', target: '11/def-11.12' },
      { kind: 'requires', target: '11/thm-11.14' },
    ],
  },
  {
    id: 'we-11.23',
    chapter: 11,
    badge: 'WE 11.23',
    title: 'Play 6B: Hidden Generalized Pell Equation in Consecutive Squares (Titu Adv 1(b))',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 · Advanced 1(b)',
    page: 420,
    statement:
      'Find the smallest example of $11$ consecutive positive integers the sum of whose squares is a perfect square, and prove that infinitely many such $11$-tuples exist.',
    keyIdea:
      'Index the $11$ consecutive integers symmetrically as $n - 5, \\dots, n + 5$ ($n \\ge 6$) so linear cross-terms vanish, collapsing the sum to $11(n^2 + 10) = y^2 \\iff n^2 - 11k^2 = -10$, then multiply the minimal seed $23 + 7\\sqrt{11}$ by $(10 + 3\\sqrt{11})^m$!',
    steps: [
      {
        label: '1. Center Around n to Expose n² − 11k² = −10',
        math: [
          '\\sum_{j=-5}^{5} (n + j)^2 = 11n^2 + 2\\sum_{j=1}^{5} j^2 = 11n^2 + 110 = 11(n^2 + 10) = y^2',
          '11 \\mid y \\implies y = 11k \\implies n^2 + 10 = 11k^2 \\iff n^2 - 11k^2 = -10',
        ],
        note: 'Centering around the middle term $n \\ge 6$ kills all odd cross-terms and pulls out the common prime factor $11$ cleanly.',
        isKeyManipulation: true,
        tag: 'we-11.23-red',
        chips: [{ text: 'n² − 11k² = −10 (n ≥ 6)', tone: 'blue' }],
      },
      {
        label: '2. Sieve Modulo 11 to Find the Minimal n ≥ 6',
        math: [
          'n^2 \\equiv -10 \\equiv 1 \\pmod{11} \\implies n \\equiv \\pm 1 \\pmod{11} \\implies n \\in \\{10, 12, 21, 23, \\dots\\}',
          'n = 23:\\; 23^2 + 10 = 539 = 11 \\cdot 49 = 11 \\cdot 7^2 \\implies 18^2 + 19^2 + \\dots + 28^2 = 77^2 = 5929',
        ],
        note: 'Testing $n = 10$ ($11\\cdot 10$), $n = 12$ ($11\\cdot 14$), and $n = 21$ ($11\\cdot 41$) all fail; $n = 23$ ($k = 7$) is the minimal valid center!',
        isKeyManipulation: true,
        tag: 'we-11.23-min',
        chips: [{ text: 'Smallest: 18² + ⋯ + 28² = 77²', tone: 'green' }],
      },
      {
        label: '3. Spin Infinitely Many Solutions via x² − 11y² = 1',
        math: [
          '10^2 - 11 \\cdot 3^2 = 1 \\implies n_m + k_m\\sqrt{11} := (23 + 7\\sqrt{11})(10 + 3\\sqrt{11})^m \\quad (m \\ge 0)',
          'n_m^2 - 11 k_m^2 = (23^2 - 11 \\cdot 7^2)(10^2 - 11 \\cdot 3^2)^m = (-10) \\cdot 1^m = -10',
        ],
        note: 'Because $(n_m)$ is strictly increasing starting at $n_0 = 23 \\ge 6$, every $m \\ge 0$ produces a distinct positive $11$-tuple summing to $(11 k_m)^2$!',
        isKeyManipulation: true,
        tag: 'we-11.23-inf',
        chips: [{ text: 'Multiply by (10 + 3√11)ᵐ', tone: 'gold' }],
      },
    ],
    takeaway:
      'Center odd-length consecutive sums around the middle term $n$, extract $p \\mid y$ to expose $n^2 - pk^2 = -c$, search candidate residues mod $p$ for the smallest seed, and spin infinitely many solutions by multiplying by $(x_1 + y_1\\sqrt{p})^m$!',
    relations: [
      { kind: 'requires', target: '11/thm-11.14' },
    ],
  },
];
