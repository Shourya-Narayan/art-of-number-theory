import type { ProofItemData } from './types';

/**
 * Chapter 11 (Part A): Definitions, Theorems & Lemmas (16 items: thm-11.1 through thm-11.17)
 * Original PDF pages 396–413.
 */
export const CH11_THEORY_ITEMS: ProofItemData[] = [
  {
    id: 'thm-11.1',
    chapter: 11,
    badge: 'Thm 11.1',
    title: 'Difference of Two Squares Criterion',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 11 · Play 1 Core Theorem',
    priority: 'essential',
    page: 397,
    bookFigure: 'Fig 11.1 · Completing the SFFT Rectangle',
    statement:
      'Let $n \\in \\mathbb{Z}$.\n(a) The equation $x^2 - y^2 = n$ has a solution $(x, y) \\in \\mathbb{Z}^2$ if and only if $n \\not\\equiv 2 \\pmod{4}$.\n(b) More strictly, for $n \\in \\mathbb{Z}_{>0}$, the equation $a^2 - b^2 = n$ has a solution in **positive** integers $(a, b) \\in (\\mathbb{Z}_{>0})^2$ if and only if $n \\not\\equiv 2 \\pmod{4}$ and $n \\notin \\{1, 4\\}$.',
    keyIdea:
      'Factor $x^2 - y^2 = (x - y)(x + y) = uv$: because $u + v = 2x$ and $v - u = 2y$, the two factors $u, v$ MUST share the same parity; so $uv$ is either odd or divisible by $4$, never $2 \\pmod{4}$! Over $\\mathbb{Z}_{>0}$, $b \\ge 1$ additionally blocks $n = 1$ ($1^2 - 0^2$) and $n = 4$ ($2^2 - 0^2$)!',
    steps: [
      {
        label: '1. Factor with Same-Parity Lock (Necessity mod 4)',
        math: [
          'x^2 - y^2 = (x - y)(x + y) = uv, \\qquad u + v = 2x,\\; v - u = 2y \\implies u \\equiv v \\pmod{2}',
        ],
        note: 'If both $u, v$ are odd then $n = uv$ is odd ($n \\equiv 1, 3 \\pmod{4}$); if both are even then $4 \\mid uv$ ($n \\equiv 0 \\pmod{4}$). Hence $n \\equiv 2 \\pmod{4}$ is impossible!',
        isKeyManipulation: true,
        tag: 'thm-11.1-par',
        chips: [{ text: 'u ≡ v (mod 2) ⇒ n ≢ 2 (mod 4)', tone: 'blue' }],
      },
      {
        label: '2. Explicit Construction Over ℤ (Sufficiency)',
        math: [
          'n = 2k + 1 \\implies (k + 1)^2 - k^2 = 2k + 1',
          'n = 4m \\implies (m + 1)^2 - (m - 1)^2 = 4m',
        ],
        note: 'Take $(u, v) = (1, 2k+1)$ for odd $n$ and $(u, v) = (2, 2m)$ for multiples of $4$, recovering $x = \\frac{u+v}{2},\\; y = \\frac{v-u}{2} \\in \\mathbb{Z}$.',
        isKeyManipulation: true,
        tag: 'thm-11.1-const',
        chips: [
          { text: 'Odd: (k+1)² − k²', tone: 'green' },
          { text: '4m: (m+1)² − (m−1)²', tone: 'violet' },
        ],
      },
      {
        label: '3. Strict Positivity Drops n = 1 and n = 4',
        math: [
          'a > b \\ge 1 \\implies u = a - b \\ge 1,\\; v = a + b \\ge u + 2 > u,\\; u \\equiv v \\pmod{2}',
          'n = 1 \\implies u = v = 1 \\; (\\bot); \\qquad n = 4 \\implies u, v \\text{ even } \\implies uv \\ge 2 \\cdot 4 = 8 > 4 \\; (\\bot)',
        ],
        note: 'Conversely, every odd $n = 2k + 1 \\ge 3$ gives $a = k + 1 \\ge 2, b = k \\ge 1$, and every $n = 4m \\ge 8$ gives $a = m + 1 \\ge 3, b = m - 1 \\ge 1$.',
        isKeyManipulation: true,
        tag: 'thm-11.1-pos',
        chips: [{ text: 'ℤ>0 drops {1, 4}', tone: 'red' }],
      },
      {
        label: '4. Play 1 Companion Tricks: SFFT & Completing the Square',
        math: [
          'Axy + Bx + Cy = D \\iff (Ax + C)(Ay + B) = AD + BC \\qquad (A \\neq 0)',
          'x^2 + Bx + C = y^2 \\iff (2x + B - 2y)(2x + B + 2y) = B^2 - 4C',
        ],
        note: 'Bilinear equations collapse into products via SFFT, and quadratic squares collapse into difference-of-squares after multiplying by $4$ (e.g. $xy + 2x + 3y = 14 \\iff (x+3)(y+2) = 20$).',
        tag: 'thm-11.1-sfft',
        chips: [{ text: 'SFFT & ×4 Square', tone: 'gold' }],
      },
    ],
    takeaway:
      'Read positivity constraints with a magnifying glass: $1 = 1^2 - 0^2$ and $4 = 2^2 - 0^2$ work over $\\mathbb{Z}$ but are FORBIDDEN over $\\mathbb{Z}_{>0}$ (CMI 2018 A5)!',
    pitfall:
      'Forgetting to exclude $n = 1$ and $n = 4$ when a problem specifies POSITIVE integers $a, b \\in \\mathbb{Z}_{>0}$ is one of the most frequent exam traps.',
  },
  {
    id: 'def-11.2',
    chapter: 11,
    badge: 'Def 11.2',
    title: 'Homogeneity and Coprime Reduction',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 11 · Play 1 Core Principle',
    priority: 'essential',
    page: 399,
    statement:
      'A polynomial equation $P(x_1, \\dots, x_k) = 0$ is **homogeneous of degree $d$** if $P(tx_1, \\dots, tx_k) = t^d P(x_1, \\dots, x_k)$ for all $t$. Whenever $P(x_1, \\dots, x_k) = 0$ is homogeneous in $(x_1, \\dots, x_k) \\in \\mathbb{Z}^k \\setminus \\{\\mathbf{0}\\}$, writing $g = \\gcd(x_1, \\dots, x_k)$ and setting $x_i = g u_i$ strips out $g^d$ and leaves the **primitive equation** $P(u_1, \\dots, u_k) = 0$ with $\\gcd(u_1, \\dots, u_k) = 1$.',
    keyIdea:
      'Dividing out $g = \\gcd(x_1, \\dots, x_k)$ reduces any nonzero solution of a homogeneous equation to a PRIMITIVE solution where no prime divides all variables, turning a single modular divisibility lock into an instant contradiction!',
    steps: [
      {
        label: '1. Factor Out gᵈ from Homogeneous Equations',
        math: [
          'x_i = g u_i, \\quad g = \\gcd(x_1, \\dots, x_k) \\ge 1 \\implies g^d P(u_1, \\dots, u_k) = 0 \\implies P(u_1, \\dots, u_k) = 0',
        ],
        note: 'Because $g \\ge 1$ is nonzero, dividing out $g^d$ produces a primitive solution with $\\gcd(u_1, \\dots, u_k) = 1$.',
        isKeyManipulation: true,
        tag: 'def-11.2-strip',
        chips: [{ text: 'Reduce to gcd(u₁,…,uₖ) = 1', tone: 'blue' }],
      },
      {
        label: '2. Prototype Killer Example: x² + y² = 3z²',
        math: [
          'u^2 + v^2 = 3w^2, \\quad \\gcd(u, v, w) = 1 \\implies u^2 + v^2 \\equiv 0 \\pmod{3} \\implies 3 \\mid u,\\; 3 \\mid v',
        ],
        note: 'Modulo $3$, squares belong to $\\{0, 1\\}$, so $u^2 + v^2 \\equiv 0 \\pmod{3}$ forces BOTH $3 \\mid u$ and $3 \\mid v$.',
        isKeyManipulation: true,
        tag: 'def-11.2-ex1',
        chips: [{ text: 'Squares mod 3 ∈ {0, 1}', tone: 'violet' }],
      },
      {
        label: '3. Immediate Contradiction to Primitivity',
        math: [
          '9 \\mid (u^2 + v^2) = 3w^2 \\implies 3 \\mid w^2 \\implies 3 \\mid w \\implies 3 \\mid \\gcd(u, v, w) = 1 \\; (\\bot)',
        ],
        note: 'Thus $(0, 0, 0)$ is the SOLE integer solution; coprime reduction achieves in three lines the same power as infinite descent!',
        isKeyManipulation: true,
        tag: 'def-11.2-ex2',
        chips: [{ text: 'Unique solution (0, 0, 0)', tone: 'green' }],
      },
    ],
    takeaway:
      'Before doing ANY modular arithmetic on a homogeneous (or near-homogeneous) Diophantine equation, immediately divide out $g = \\gcd(x_1, \\dots, x_k)$ to assume $\\gcd = 1$!',
  },
  {
    id: 'lem-11.3',
    chapter: 11,
    badge: 'Lem 11.3',
    title: 'Symmetry Ordering and Egyptian-Fraction Bounding',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 11 · Play 2 Core Lemma',
    priority: 'essential',
    page: 399,
    statement:
      'Suppose $a_1, a_2, \\dots, a_n \\in \\mathbb{Z}_{>0}$ satisfy a symmetric equation of the form\n$$\\frac{1}{a_1} + \\frac{1}{a_2} + \\dots + \\frac{1}{a_n} = r \\qquad (r \\in \\mathbb{Q}_{>0}).$$\nAssume without loss of generality that $1 \\le a_1 \\le a_2 \\le \\dots \\le a_n$. Then:\n(a) $a_1 \\le \\left\\lfloor \\frac{n}{r} \\right\\rfloor$.\n(b) More generally, once $a_1, \\dots, a_{k-1}$ are chosen with remainder $r_k = r - \\sum_{i=1}^{k-1} \\frac{1}{a_i} > 0$, the next denominator is bounded both below and above by\n$$\\max\\!\\left(a_{k-1},\\; \\left\\lfloor \\frac{1}{r_k} \\right\\rfloor + 1\\right) \\le a_k \\le \\left\\lfloor \\frac{n - k + 1}{r_k} \\right\\rfloor$$\n(for $2 \\le k < n$, or $1 \\le k < n$ with $a_0 := 1$, while for $k = n$, $a_n = 1/r_n$ is uniquely forced).',
    keyIdea:
      'Ordering $a_1 \\le a_2 \\le \\dots \\le a_n$ makes $\\frac{1}{a_1}$ the LARGEST reciprocal, so it must carry at least the average share $\\frac{r}{n}$, immediately capping $a_1 \\le \\lfloor n / r \\rfloor$ into a tiny finite search!',
    steps: [
      {
        label: '1. Average-Share Upper Bound on a₁',
        math: [
          'a_1 \\le a_2 \\le \\dots \\le a_n \\implies \\frac{1}{a_i} \\le \\frac{1}{a_1} \\implies r = \\sum_{i=1}^n \\frac{1}{a_i} \\le \\frac{n}{a_1} \\implies a_1 \\le \\left\\lfloor \\frac{n}{r} \\right\\rfloor',
        ],
        note: 'Because $a_1$ is an integer, $a_1 \\le n / r$ sharpens automatically to $a_1 \\le \\lfloor n / r \\rfloor$.',
        isKeyManipulation: true,
        tag: 'lem-11.3-a1',
        chips: [{ text: 'a₁ ≤ ⌊n / r⌋', tone: 'blue' }],
      },
      {
        label: '2. Iterative Lower and Upper Sandwich on aₖ',
        math: [
          'r_k = \\sum_{i=k}^{n} \\frac{1}{a_i} \\le \\frac{n - k + 1}{a_k} \\implies a_k \\le \\left\\lfloor \\frac{n - k + 1}{r_k} \\right\\rfloor',
          'k < n \\implies \\frac{1}{a_k} < r_k \\implies a_k > \\frac{1}{r_k} \\implies a_k \\ge \\left\\lfloor \\frac{1}{r_k} \\right\\rfloor + 1',
        ],
        note: 'Since at least $\\frac{1}{a_n} > 0$ remains when $k < n$, the strict inequality $\\frac{1}{a_k} < r_k$ pins down the lower bound, leaving only finitely many integers at every single step!',
        isKeyManipulation: true,
        tag: 'lem-11.3-ak',
        chips: [{ text: 'Finite window at every step k', tone: 'green' }],
      },
      {
        label: '3. Worked Check: 1/a₁ + 1/a₂ + 1/a₃ = 1',
        math: [
          'a_1 \\in \\{2, 3\\}: \\quad a_1 = 2 \\implies 3 \\le a_2 \\le 4 \\implies (2, 3, 6),\\; (2, 4, 4); \\quad a_1 = 3 \\implies (3, 3, 3)',
        ],
        note: 'Every ordered triple drops out cleanly in two lines: $(2, 3, 6)$, $(2, 4, 4)$, and $(3, 3, 3)$ (and the same ordering idea powers $\\sum a_i = \\prod a_i$ in ISI UGB 2026 Q8)!',
        tag: 'lem-11.3-ex',
        chips: [{ text: '(2,3,6), (2,4,4), (3,3,3)', tone: 'gold' }],
      },
    ],
    takeaway:
      'Whenever an equation is symmetric in positive integers $a_1, \\dots, a_n$, ALWAYS impose $a_1 \\le a_2 \\le \\dots \\le a_n$ WLOG; it turns infinite search spaces into 2–3 tiny cases!',
  },
  {
    id: 'thm-11.4',
    chapter: 11,
    badge: 'Thm 11.4',
    title: 'Polynomial Square-Squeezing Principle',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'square-squeezing',
    source: 'Chapter 11 · Play 2 Core Theorem',
    priority: 'essential',
    page: 400,
    bookFigure: 'Fig 11.2 · Square-Squeezing Number Line for P(n) = n⁶ + n⁴ + 1',
    statement:
      'Let $P(n) \\in \\mathbb{Z}[n]$ be a polynomial of even degree $2d$ with positive leading coefficient. Suppose on an integer residue class $n \\equiv r \\pmod{m}$ there exists an integer-valued expression $Q(n)$ (meaning $Q(n) \\in \\mathbb{Z}$ for all $n \\equiv r \\pmod{m}$) and a threshold $N_0 \\in \\mathbb{Z}_{>0}$ such that\n$$Q(n)^2 < P(n) < \\bigl(Q(n) + 1\\bigr)^2 \\qquad \\text{for all } n \\ge N_0 \\text{ with } n \\equiv r \\pmod{m}.$$\nThen $P(n)$ cannot be a perfect square for any $n \\ge N_0$ in that residue class, reducing all solutions in that class to the finite search $n < N_0$.',
    keyIdea:
      'Expand $\\sqrt{P(n)}$ formally around $n = \\infty$ via the binomial series to find the exact bracketing polynomial $Q(n)$, and if a fractional term like $n/2$ appears, split $n$ modulo $2$ so $Q(n)$ stays an honest integer!',
    steps: [
      {
        label: '1. No Integer Square Fits Between Consecutive Squares',
        math: [
          'Q(n) \\in \\mathbb{Z}, \\quad Q(n)^2 < k^2 < (Q(n) + 1)^2 \\implies Q(n) \\ge 0 \\implies Q(n) < |k| < Q(n) + 1 \\; (\\bot)',
        ],
        note: 'Since $Q(n) \\in \\mathbb{Z}$ and $Q(n)^2 < (Q(n) + 1)^2 \\iff 2Q(n) + 1 > 0$, we automatically have $Q(n) \\ge 0$. Because $t \\mapsto t^2$ is strictly increasing on $[0, \\infty)$ and there is no integer strictly between $Q(n)$ and $Q(n) + 1$, $P(n)$ can NEVER be a square for $n \\ge N_0$ in that class.',
        tag: 'thm-11.4-gap',
        chips: [{ text: 'Zero squares in (Q², (Q+1)²)', tone: 'blue' }],
      },
      {
        label: '2. How to Find Q(n) Without Guessing: Binomial Expansion',
        math: [
          '\\sqrt{n^6 + n^4 + 1} = n^3\\sqrt{1 + \\frac{1}{n^2} + \\frac{1}{n^6}} = n^3 + \\frac{n}{2} - \\frac{1}{8n} + \\dots',
          '\\left(n^3 + \\frac{n}{2}\\right)^2 = n^6 + n^4 + \\frac{n^2}{4} > n^6 + n^4 + 1 \\quad (\\forall\\, n > 2)',
        ],
        note: 'The formal expansion immediately exposes $n^3 + n/2$ sitting just above $\\sqrt{P(n)}$ as soon as $n^2/4 > 1$, i.e., $n > 2$!',
        isKeyManipulation: true,
        tag: 'thm-11.4-binom',
        chips: [{ text: 'Expand √P(n) around n = ∞', tone: 'violet' }],
      },
      {
        label: '3. Split Parity Whenever Half-Integers Appear',
        math: [
          'n \\ge 4 \\text{ even}: \\quad \\left(n^3 + \\frac{n}{2} - 1\\right)^2 < n^6 + n^4 + 1 < \\left(n^3 + \\frac{n}{2}\\right)^2',
          'n \\ge 3 \\text{ odd}: \\quad \\left(n^3 + \\frac{n-1}{2}\\right)^2 < n^6 + n^4 + 1 < \\left(n^3 + \\frac{n+1}{2}\\right)^2',
        ],
        note: 'Splitting even vs. odd $n$ guarantees EVERY bounding polynomial is an honest integer; immediately cracking CMI 2019 A6 (L2.2)!',
        isKeyManipulation: true,
        tag: 'thm-11.4-par',
        chips: [
          { text: 'Split mod 2 for n/2 terms!', tone: 'green' },
          { text: 'Kills all n ≥ 3', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'Never guess $Q(n)$ by trial and error: take the first few terms of the binomial expansion of $\\sqrt{P(n)}$ and split by residue class whenever a fraction like $n/2$ appears!',
    pitfall:
      'Expressions like $n^3 + n/2$ are NOT integers when $n$ is odd; you MUST split into even and odd cases before invoking Theorem 11.4.',
    relations: [
      { kind: 'appliesTo', target: '11/l1.2' },
    ],
  },
  {
    id: 'def-11.5',
    chapter: 11,
    badge: 'Def 11.5',
    title: 'Pythagorean Triple',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 11 · Play 4A Foundations',
    page: 402,
    statement:
      'A triple $(x, y, z) \\in (\\mathbb{Z}_{>0})^3$ is a **Pythagorean triple** if $x^2 + y^2 = z^2$. It is called **primitive** if $\\gcd(x, y, z) = 1$.',
    keyIdea:
      'Every Pythagorean triple scales uniquely from a primitive triple $d(x_0, y_0, z_0)$; in every primitive triple the entries are PAIRWISE coprime, with one even leg, one odd leg, and an odd hypotenuse!',
    steps: [
      {
        label: '1. Reduction to Primitive Triples',
        math: [
          '(x, y, z) = d(x_0, y_0, z_0), \\qquad d = \\gcd(x, y, z), \\qquad \\gcd(x_0, y_0, z_0) = 1',
        ],
        note: 'By Homogeneity (Def 11.2), factoring out $d = \\gcd(x, y, z)$ reduces all Pythagorean triples to primitive ones.',
        tag: 'def-11.5-red',
        chips: [{ text: '(x,y,z) = d(x₀,y₀,z₀)', tone: 'blue' }],
      },
      {
        label: '2. Pairwise Coprimality of Primitive Triples',
        math: [
          'p \\mid x \\text{ and } p \\mid y \\implies p \\mid (x^2 + y^2) = z^2 \\implies p \\mid z \\implies p \\mid \\gcd(x, y, z) = 1 \\; (\\bot)',
        ],
        note: 'If any prime divided TWO entries of $(x, y, z)$, $x^2 + y^2 = z^2$ forces it to divide the third; so $\\gcd(x, y) = \\gcd(y, z) = \\gcd(z, x) = 1$!',
        isKeyManipulation: true,
        tag: 'def-11.5-pair',
        chips: [{ text: 'Primitive ⇒ pairwise coprime', tone: 'green' }],
      },
      {
        label: '3. Parity Lock Modulo 4 (One Even Leg, Odd Hypotenuse)',
        math: [
          'x, y \\text{ both odd} \\implies z^2 = x^2 + y^2 \\equiv 1 + 1 = 2 \\pmod{4} \\; (\\bot)',
        ],
        note: 'Both legs cannot be even (violates primitivity) and cannot both be odd (squares mod $4$ lie in $\\{0, 1\\}$). Hence exactly ONE leg is even, one leg is odd, and the hypotenuse $z$ is odd!',
        isKeyManipulation: true,
        tag: 'def-11.5-par',
        chips: [{ text: 'One leg even, one odd, z odd', tone: 'gold' }],
      },
    ],
    takeaway:
      'Never assume a Pythagorean triple in an exam problem is primitive unless stated, always write $(x, y, z) = d(2st, s^2 - t^2, s^2 + t^2)$ with scalar factor $d \\ge 1$!',
    relations: [
      { kind: 'requires', target: '11/def-11.2' },
    ],
  },
  {
    id: 'lem-11.6',
    chapter: 11,
    badge: 'Lem 11.6',
    title: 'Coprime Product Power Lemma',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 11 · Core Factorization Lemma',
    priority: 'essential',
    page: 403,
    statement:
      'Let $a, b, c \\in \\mathbb{Z}_{>0}$ and $k \\in \\mathbb{Z}_{>0}$ satisfy $ab = c^k$ and $\\gcd(a, b) = 1$. Then there exist coprime positive integers $u, v \\in \\mathbb{Z}_{>0}$ such that $a = u^k$ and $b = v^k$.',
    keyIdea:
      'Because $\\gcd(a, b) = 1$, no prime $p_i$ can split its exponent $k e_i$ across both $a$ and $b$: every prime power $p_i^{k e_i}$ lands ENTIRELY in $a$ or ENTIRELY in $b$, forcing every prime exponent in both $a$ and $b$ to be a multiple of $k$!',
    steps: [
      {
        label: '1. Prime-Factorize cᵏ via FTA',
        math: [
          'c = p_1^{e_1} \\cdots p_r^{e_r} \\implies ab = c^k = p_1^{k e_1} \\cdots p_r^{k e_r}',
        ],
        note: 'When $a = 1$ or $b = 1$, the factorizations $1 = 1^k, b = c^k$ (or vice versa) hold immediately; otherwise, expand $c^k$ into prime powers so we can watch where each prime goes.',
        tag: 'lem-11.6-fta',
        chips: [{ text: 'vₚ(ab) = k·vₚ(c)', tone: 'blue' }],
      },
      {
        label: '2. Coprimality Forces All-or-Nothing Prime Assignment',
        math: [
          '\\gcd(a, b) = 1 \\implies \\min\\bigl(v_{p_i}(a),\\, v_{p_i}(b)\\bigr) = 0 \\implies p_i^{k e_i} \\parallel a \\text{ or } p_i^{k e_i} \\parallel b',
        ],
        note: 'Since $p_i$ cannot divide both $a$ and $b$, the entire power $p_i^{k e_i}$ belongs to one factor alone. Thus $k \\mid v_p(a)$ and $k \\mid v_p(b)$ for every prime $p$, giving $a = u^k, b = v^k$ with $\\gcd(u, v) = 1$!',
        isKeyManipulation: true,
        tag: 'lem-11.6-split',
        chips: [{ text: 'a = uᵏ, b = vᵏ, gcd(u,v) = 1', tone: 'green' }],
      },
      {
        label: '3. Counterexample When gcd(a, b) > 1',
        math: [
          '2 \\cdot 8 = 4^2 \\; (\\gcd(2, 8) = 2 > 1 \\text{ fails!}), \\qquad 9 \\cdot 16 = 12^2 \\; (\\gcd(9, 16) = 1 \\implies 3^2, 4^2)',
        ],
        note: 'ALWAYS prove $\\gcd(a, b) = 1$ explicitly before claiming $a = u^k$ and $b = v^k$; omitting the coprimality check loses major credit in proofs!',
        tag: 'lem-11.6-warn',
        chips: [{ text: 'MUST prove gcd(a, b) = 1!', tone: 'red' }],
      },
    ],
    takeaway:
      'This three-line lemma is the engine behind Pythagorean parametrization (Thm 11.7), Fermat’s Last Theorem for $n = 4$ (Thm 11.9), and nearly every Olympiad descent proof!',
  },
  {
    id: 'thm-11.7',
    chapter: 11,
    badge: 'Thm 11.7',
    title: 'Characterization of Primitive Pythagorean Triples',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 11 · Play 4A Core Theorem',
    priority: 'essential',
    page: 403,
    statement:
      'All primitive Pythagorean triples $(x, y, z)$ with $x$ even (and $y, z$ odd) are given **bijectively** by\n$$x = 2st, \\qquad y = s^2 - t^2, \\qquad z = s^2 + t^2,$$\nwhere $s > t \\ge 1$ are integers such that $\\gcd(s, t) = 1$ and $s \\not\\equiv t \\pmod{2}$ (opposite parity).',
    keyIdea:
      'Rewrite the even leg $x = 2w$ as $w^2 = \\frac{z+y}{2}\\cdot\\frac{z-y}{2} = uv$: since $u + v = z$ and $u - v = y$ are coprime, $\\gcd(u, v) = 1$, so Lemma 11.6 forces $u = s^2$ and $v = t^2$ immediately!',
    whyItWorks:
      'Think of $(x/2)^2 = \\frac{z+y}{2}\\cdot\\frac{z-y}{2}$ as splitting a perfect square into two pieces that share ZERO prime factors. Just like sharing sealed boxes of paired socks, if two coprime boxes multiply to a square, EACH box must individually be a perfect square; giving $u = s^2$ and $v = t^2$ right away!',
    steps: [
      {
        label: '1. Sufficiency & Primitivity Verification',
        math: [
          '(2st)^2 + (s^2 - t^2)^2 = 4s^2 t^2 + s^4 - 2s^2 t^2 + t^4 = (s^2 + t^2)^2',
          'p \\mid \\gcd(y, z) \\implies p \\text{ odd},\\; p \\mid 2s^2,\\; p \\mid 2t^2 \\implies p \\mid \\gcd(s, t) = 1 \\; (\\bot)',
        ],
        note: 'Opposite parity makes $y = s^2 - t^2$ and $z = s^2 + t^2$ both odd, so any common prime $p \\mid \\gcd(y, z)$ is odd and divides both $z + y = 2s^2$ and $z - y = 2t^2$, contradicting $\\gcd(s, t) = 1$.',
        tag: 'thm-11.7-suff',
        chips: [{ text: 'Opposite parity ⇒ y, z odd', tone: 'ink' }],
      },
      {
        label: '2. Necessity: Factor x² = z² − y² with Even Leg x = 2w',
        math: [
          'x = 2w, \\quad z + y = 2u, \\quad z - y = 2v \\implies 4w^2 = (2u)(2v) \\implies w^2 = uv',
        ],
        note: 'Since $y, z$ are odd with $z > y > 0$, both $z + y$ and $z - y$ are even, giving positive integers $u > v \\ge 1$ with $u + v = z$ and $u - v = y$.',
        isKeyManipulation: true,
        tag: 'thm-11.7-fac',
        chips: [{ text: 'w² = uv', tone: 'blue' }],
      },
      {
        label: '3. Prove gcd(u, v) = 1 and Extract Squares via Lem 11.6',
        math: [
          'd \\mid u,\\; d \\mid v \\implies d \\mid (u + v) = z,\\; d \\mid (u - v) = y \\implies d \\mid \\gcd(y, z) = 1',
          '\\text{Lem 11.6} \\implies u = s^2,\\; v = t^2 \\quad (s > t \\ge 1,\\; \\gcd(s, t) = 1)',
        ],
        note: 'If $s, t$ had the same parity, $y = s^2 - t^2$ and $z = s^2 + t^2$ would both be even, contradicting $y, z$ odd. Hence $s \\not\\equiv t \\pmod{2}$.',
        isKeyManipulation: true,
        tag: 'thm-11.7-sq',
        chips: [
          { text: 'gcd(u, v) = 1 ⇒ u=s², v=t²', tone: 'green' },
          { text: 's ≢ t (mod 2)', tone: 'violet' },
        ],
      },
      {
        label: '4. Bijective Recovery & Canonical Small Triples',
        math: [
          'x = 2st, \\quad y = s^2 - t^2, \\quad z = s^2 + t^2; \\qquad s = \\sqrt{\\frac{z + y}{2}}, \\quad t = \\sqrt{\\frac{z - y}{2}}',
        ],
        note: 'Examples: $(2,1)\\mapsto(4,3,5)$, $(3,2)\\mapsto(12,5,13)$, $(4,1)\\mapsto(8,15,17)$, $(4,3)\\mapsto(24,7,25)$, $(5,2)\\mapsto(20,21,29)$.',
        tag: 'thm-11.7-bij',
        chips: [{ text: 'Perimeter = 2s(s + t)', tone: 'gold' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Rational Unit Circle via Stereographic Slope t/s',
        summary: 'Intersect the unit circle u² + v² = 1 with lines of rational slope m = t/s through (−1, 0) to parametrize all rational points!',
        steps: [
          {
            label: '1. Divide by z² to land on the unit circle u² + v² = 1',
            math: ['u := \\frac{y}{z}, \\qquad v := \\frac{x}{z}, \\qquad u^2 + v^2 = 1 \\quad (u, v \\in \\mathbb{Q}_{>0})'],
            note: 'Every primitive Pythagorean triple (with $x$ even and $y, z$ odd) corresponds bijectively to a rational point $(u, v)$ in the first quadrant of the unit circle.',
            tag: 'stereo-circ',
            chips: [{ text: 'u² + v² = 1 over ℚ', tone: 'blue', tag: 'stereo-circ' }],
          },
          {
            label: '2. Intersect with line v = m(u + 1) of rational slope m = t/s',
            math: ['u^2 + m^2(u + 1)^2 = 1 \\implies (1 + m^2)u + (m^2 - 1) = 0 \\implies (u, v) = \\left(\\frac{1 - m^2}{1 + m^2},\\; \\frac{2m}{1 + m^2}\\right)'],
            note: 'Factoring out the known root $u = -1$ leaves a linear equation in $u$, recovering rational coordinates for every slope $m = t/s \\in (0, 1)$.',
            isKeyManipulation: true,
            tag: 'stereo-line',
            chips: [{ text: 'Slope m = t/s ∈ (0, 1)', tone: 'green', tag: 'stereo-line' }],
          },
          {
            label: '3. Clear denominators with gcd(s, t) = 1 and opposite parity',
            math: ['(u, v) = \\left(\\frac{s^2 - t^2}{s^2 + t^2},\\; \\frac{2st}{s^2 + t^2}\\right) \\implies (x, y, z) = (2st,\\; s^2 - t^2,\\; s^2 + t^2)'],
            note: 'Since $\\gcd(s, t) = 1$, any common prime of $s^2 - t^2$ and $s^2 + t^2$ must equal $2$. If $s, t$ were both odd, dividing out $\\gcd = 2$ would make $x = st$ odd and $y = (s^2 - t^2)/2$ even, violating $x$ even / $y$ odd; hence $s \\not\\equiv t \\pmod{2}$, locking $\\gcd(s^2 - t^2, s^2 + t^2) = 1$!',
            tag: 'stereo-done',
            chips: [{ text: 'Lowest terms ⇔ s ≢ t (mod 2)', tone: 'gold', tag: 'stereo-done' }],
          },
        ],
      },
    ],
    takeaway:
      'The complete list of ALL Pythagorean triples (primitive or not) is $d(2st, s^2 - t^2, s^2 + t^2)$ with $d \\ge 1$, $\\gcd(s, t) = 1$, $s > t \\ge 1$, and $s \\not\\equiv t \\pmod{2}$!',
    pitfall:
      'Never omit the opposite-parity constraint $s \\not\\equiv t \\pmod{2}$! Picking coprime odd parameters $(s, t) = (3, 1)$ gives $(2st, s^2 - t^2, s^2 + t^2) = (6, 8, 10)$, which has $\\gcd = 2$ and is NOT primitive!',
    relations: [
      { kind: 'requires', target: '11/def-11.5' },
      { kind: 'requires', target: '11/lem-11.6' },
      { kind: 'appliesTo', target: '11/we-11.19' },
    ],
  },
  {
    id: 'lem-11.8',
    chapter: 11,
    badge: 'Lem 11.8',
    title: 'Arithmetic Dividends of Every Pythagorean Triple',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 11 · Play 4A Core Lemma',
    priority: 'essential',
    page: 404,
    statement:
      'In **every** Pythagorean triple $(x, y, z)$ (primitive or not):\n(a) $3 \\mid xy$ (and if $3 \\mid z$, then in fact $3 \\mid x$ and $3 \\mid y$).\n(b) $4 \\mid xy$.\n(c) $5 \\mid xyz$.\nConsequently, $60 \\mid xyz$ for every Pythagorean triple $(x, y, z)$.',
    keyIdea:
      'Check small quadratic residue sets mod $3$ ($\\{0, 1\\}$), mod $4$ (from $2 \\mid st$ so $4 \\mid 2st$), and mod $5$ ($\\{0, 1, 4\\}$): since $\\gcd(3, 4, 5) = 1$, multiplying the three divisibilities locks $60 \\mid xyz$!',
    steps: [
      {
        label: '1. Divisibility by 3 (and Rescaling Lock When 3 | z)',
        math: [
          '(x, y, z) = d(x_0, y_0, z_0) \\; ((x_0, y_0, z_0) \\text{ primitive}); \\qquad x^2, y^2, x_0^2, y_0^2 \\equiv 0 \\text{ or } 1 \\pmod{3}',
          '3 \\nmid x_0, y_0 \\implies z_0^2 \\equiv 1 + 1 = 2 \\pmod{3} \\; (\\bot); \\qquad 3 \\mid z \\implies x^2 + y^2 \\equiv 0 \\pmod{3} \\implies 3 \\mid x,\\; 3 \\mid y',
        ],
        note: 'Write $(x, y, z) = d(x_0, y_0, z_0)$ where $(x_0, y_0, z_0)$ is primitive (Theorem 11.7). Thus $3 \\mid x_0 y_0$ always (so $3 \\mid xy$), and if $3 \\mid z$ then $x^2 + y^2 \\equiv 0 \\pmod{3}$ forces $3 \\mid x$ and $3 \\mid y$ (in particular $3 \\nmid z_0$, so $3 \\mid d$, which powers ISI 2016 Model UGA Q15, L2.11)!',
        isKeyManipulation: true,
        tag: 'lem-11.8-mod3',
        chips: [{ text: '3 | xy; 3 | z ⇒ 3 | x, y', tone: 'blue' }],
      },
      {
        label: '2. Divisibility by 4 via Opposite Parity of (s, t)',
        math: [
          'x_0 = 2st,\\; y_0 = s^2 - t^2,\\; z_0 = s^2 + t^2 \\; (s \\not\\equiv t \\pmod{2}) \\implies 2 \\mid st \\implies 4 \\mid 2st = x_0 \\implies 4 \\mid x_0 y_0',
        ],
        note: 'By Theorem 11.7, one of the coprime parameters $s, t$ is automatically even, making the even leg $x_0 = 2st$ divisible by $4$; so $4 \\mid xy$ for every triple!',
        tag: 'lem-11.8-mod4',
        chips: [{ text: '4 | 2st ⇒ 4 | xy', tone: 'violet' }],
      },
      {
        label: '3. Divisibility by 5 and Combined Factor 60 | xyz',
        math: [
          '5 \\nmid x_0, y_0 \\implies x_0^2, y_0^2 \\equiv 1 \\text{ or } 4 \\pmod{5} \\implies x_0^2 + y_0^2 \\equiv 0, 2, \\text{ or } 3 \\pmod{5} \\implies z_0^2 \\equiv 0 \\pmod{5} \\implies 5 \\mid z_0',
          '\\gcd(3, 4, 5) = 1 \\implies 3 \\cdot 4 \\cdot 5 = 60 \\mid x_0 y_0 z_0 \\mid d^3 x_0 y_0 z_0 = xyz',
        ],
        note: 'Since neither $2$ nor $3$ is a square mod $5$, assuming $5 \\nmid x_0 y_0$ forces $x_0^2 + y_0^2 \\equiv 1 + 4 \\equiv 0 \\pmod{5}$, i.e., $5 \\mid z_0$. Combining $3, 4, 5$ gives $60 \\mid xyz$ (sharp at $(3, 4, 5)$)!',
        isKeyManipulation: true,
        tag: 'lem-11.8-60',
        chips: [
          { text: '5 | xyz', tone: 'green' },
          { text: '60 | xyz (sharp at 3·4·5)', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'Every Pythagorean triple automatically carries $3 \\mid xy$, $4 \\mid xy$, $5 \\mid xyz$, and $60 \\mid xyz$, and if $3 \\mid z$, rescaling $(x/3, y/3, z/3)$ collects an extra $3^3 \\cdot 3 = 3^4$!',
    relations: [
      { kind: 'requires', target: '11/def-11.5' },
      { kind: 'requires', target: '11/thm-11.7' },
    ],
  },
  {
    id: 'thm-11.9',
    chapter: 11,
    badge: 'Thm 11.9',
    title: "Fermat's Last Theorem for n = 4",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'fermat-descent',
    source: 'Chapter 11 · Play 4B Core Theorem',
    priority: 'essential',
    page: 405,
    bookFigure: 'Fig 11.3 · Fermat Two-Stage Descent vs. p-adic Descent',
    statement:
      'The Diophantine equation $x^4 + y^4 = z^2$ has **no** solutions in positive integers $x, y, z$. Consequently, $x^4 + y^4 = w^4$ also has no solutions in positive integers.',
    keyIdea:
      'Strengthen $w^4$ to $z^2$ so the induction closes! Choose a positive solution $(x_0, y_0, z_0)$ minimizing $z_0$ (forcing primitivity), apply Theorem 11.7 TWICE (first to $((x_0)^2, (y_0)^2, z_0)$, then to $(t, y_0, s)$) to extract a strictly smaller solution $x_1^4 + y_1^4 = z_1^2$ with $1 \\le z_1 < z_0$!',
    whyItWorks:
      'Why prove the STRONGER equation $x^4 + y^4 = z^2$ instead of $x^4 + y^4 = w^4$? Because applying Euclid’s Pythagorean parameterization twice turns one solution $(x_0, y_0, z_0)$ into a strictly smaller solution $(x_1, y_1, z_1)$ of the EXACT same shape, creating an impossible infinite descending staircase of positive integers!',
    steps: [
      {
        label: '1. Minimal Solution Forces Primitivity',
        math: [
          'd = \\gcd(x_0, y_0) > 1 \\implies d^4 \\mid z_0^2 \\implies d^2 \\mid z_0 \\implies (x_0/d, y_0/d, z_0/d^2) \\text{ smaller } (\\bot)',
        ],
        note: 'By Well-Ordering, pick $(x_0, y_0, z_0) \\in (\\mathbb{Z}_{>0})^3$ minimizing $z_0$. Then $\\gcd(x_0, y_0) = 1$, so $(x_0^2, y_0^2, z_0)$ is a primitive Pythagorean triple; WLOG $x_0$ is even.',
        tag: 'thm-11.9-min',
        chips: [{ text: 'Minimize z₀ ⇒ primitive', tone: 'blue' }],
      },
      {
        label: '2. First Pythagorean Parametrization & Parity of s, t',
        math: [
          'x_0^2 = 2st, \\qquad y_0^2 = s^2 - t^2, \\qquad z_0 = s^2 + t^2 \\qquad (s > t \\ge 1,\\; \\gcd(s, t) = 1)',
        ],
        note: 'If $s$ were even and $t$ odd, $y_0^2 = s^2 - t^2 \\equiv 3 \\pmod{4}$ (impossible). Thus $s$ is odd and $t = 2r$ is even! Writing $(x_0/2)^2 = sr$ with $\\gcd(s, r) = 1$ gives $s = z_1^2$ and $r = w^2$ (so $t = 2w^2$) by Lemma 11.6.',
        isKeyManipulation: true,
        tag: 'thm-11.9-p1',
        chips: [
          { text: 's odd, t = 2r even', tone: 'violet' },
          { text: 's = z₁², t = 2w²', tone: 'green' },
        ],
      },
      {
        label: '3. Second Pythagorean Parametrization on t² + y₀² = s²',
        math: [
          't^2 + y_0^2 = s^2 \\implies t = 2uv, \\qquad y_0 = u^2 - v^2, \\qquad s = u^2 + v^2 \\qquad (\\gcd(u, v) = 1)',
        ],
        note: 'Since $\\gcd(t, s) = 1$ and $t$ is even, $(t, y_0, s)$ is ANOTHER primitive Pythagorean triple! Comparing $2uv = t = 2w^2$ gives $uv = w^2$, so Lemma 11.6 forces $u = x_1^2$ and $v = y_1^2$.',
        isKeyManipulation: true,
        tag: 'thm-11.9-p2',
        chips: [{ text: 'uv = w² ⇒ u = x₁², v = y₁²', tone: 'blue' }],
      },
      {
        label: '4. Strict Descent Contradiction z₁ < z₀',
        math: [
          'x_1^4 + y_1^4 = u^2 + v^2 = s = z_1^2, \\qquad z_0 = s^2 + t^2 = z_1^4 + t^2 > z_1^4 \\ge z_1 \\ge 1 \\; (\\bot)',
        ],
        note: 'This produces a brand-new positive solution $(x_1, y_1, z_1)$ with $0 < z_1 < z_0$, contradicting minimality! Finally, $x^4 + y^4 = w^4$ implies $x^4 + y^4 = (w^2)^2$, so FLT for $n = 4$ holds immediately.',
        isKeyManipulation: true,
        tag: 'thm-11.9-desc',
        chips: [
          { text: '1 ≤ z₁ < z₀ (⊥)', tone: 'red' },
          { text: 'Proves FLT n = 4!', tone: 'gold' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Companion Descent on x⁴ − y⁴ = z² (Right-Triangle Area)',
        summary: 'Prove no right triangle with integer sides has square area by descending on x⁴ − y⁴ = z².',
        steps: [
          {
            label: '1. Reduce a minimal square-area right triangle to x⁴ − y⁴ = z²',
            math: [
              '\\text{Primitive } (2st, s^2 - t^2, s^2 + t^2):\\; \\text{Area} = st(s^2 - t^2) = w^2 \\; (\\gcd(s,t)=1,\\; s \\not\\equiv t \\pmod{2})',
              '\\implies s = a^2,\\; t = b^2,\\; s^2 - t^2 = c^2 \\implies a^4 - b^4 = c^2 \\quad (\\gcd(a,b)=1,\\; a \\not\\equiv b \\pmod{2})',
            ],
            note: 'Pick an integer right triangle with square area minimizing hypotenuse $z$: dividing out $d = \\gcd(X, Y, Z)$ divides the area by $d^2$, reducing to a primitive triple. Since $s, t, s^2 - t^2$ are pairwise coprime, Lemma 11.6 forces each factor to be a square, giving $a^4 - b^4 = c^2$!',
            isKeyManipulation: true,
            tag: 'area-link',
            chips: [{ text: 'Area = w² ⇒ a⁴ − b⁴ = c²', tone: 'blue', tag: 'area-link' }],
          },
          {
            label: '2. Factor a⁴ − b⁴ = (a² − b²)(a² + b²) = c²',
            math: [
              '\\gcd(a^2 - b^2, a^2 + b^2) = 1 \\implies a^2 - b^2 = u^2,\\; a^2 + b^2 = v^2 \\quad (u, v \\text{ odd},\\; v > u \\ge 1)',
              '2a^2 = v^2 + u^2, \\qquad 2b^2 = v^2 - u^2 \\;\\text{ (with } a \\text{ odd, } b \\text{ even since } a^2 - b^2 = u^2 \\equiv 1 \\pmod{4}\\text{)}',
            ],
            note: 'Adding and subtracting gives $2a^2 = v^2 + u^2$ and $2b^2 = v^2 - u^2$, so $\\frac{b^2}{2} = \\frac{v-u}{2} \\cdot \\frac{v+u}{2}$. Since $a \\not\\equiv b \\pmod{2}$ and $a^2 - b^2 = u^2 \\equiv 1 \\pmod{4}$, $a$ is odd and $b$ is even!',
            isKeyManipulation: true,
            tag: 'area-fac',
            chips: [{ text: '2a² = v² + u², b²/2 = ef', tone: 'green', tag: 'area-fac' }],
          },
          {
            label: '3. Descend to a strictly smaller square-area right triangle',
            math: [
              'e := \\frac{v + u}{2},\\; f := \\frac{v - u}{2} \\in \\mathbb{Z}_{>0} \\implies e^2 + f^2 = \\frac{v^2 + u^2}{2} = a^2,\\; \\frac{1}{2}ef = \\frac{v^2 - u^2}{8} = \\left(\\frac{b}{2}\\right)^2',
              '1 \\le a < a^4 + b^4 = s^2 + t^2 \\le z \\; (\\bot); \\qquad w^4 + y^4 = x^4 \\implies \\triangle(x^4 - y^4,\\; 2x^2 y^2,\\; x^4 + y^4) \\text{ has area } (xyw^2)^2',
            ],
            note: 'Thus $(e, f, a)$ is a strictly smaller integer right triangle with square area $(b/2)^2$ and hypotenuse $a < s^2 + t^2 \\le z$, contradicting minimality! Hence no integer right triangle has square area (equivalently $x^4 - y^4 = z^2$ has no positive solution), and any $w^4 + y^4 = x^4$ would yield the square-area triangle $(x^4 - y^4, 2x^2y^2, x^4 + y^4)$ of area $(xyw^2)^2$, proving FLT $n = 4$!',
            tag: 'area-desc',
            chips: [{ text: 'No integer right △ has square area!', tone: 'gold', tag: 'area-desc' }],
          },
        ],
      },
    ],
    takeaway:
      'Strengthening $x^4 + y^4 = w^4$ to $x^4 + y^4 = z^2$ is the textbook lesson of Infinite Descent: broaden the target equation so the descended variables satisfy the EXACT same form!',
    pitfall:
      'Never attempt Fermat’s descent directly on $x^4 + y^4 = w^4$: the second Pythagorean step yields $x_1^4 + y_1^4 = z_1^2$ (a SQUARE on the RHS, not a fourth power), so the descent only closes if you strengthen the claim to $x^4 + y^4 = z^2$ first!',
    relations: [
      { kind: 'requires', target: '11/lem-11.6' },
      { kind: 'requires', target: '11/thm-11.7' },
      { kind: 'motivates', target: '11/thm-11.10' },
      { kind: 'motivates', target: '11/thm-11.17' },
      { kind: 'motivates', target: '11/we-11.20' },
    ],
  },
  {
    id: 'thm-11.10',
    chapter: 11,
    badge: 'Thm 11.10',
    title: 'p-adic Descent on x² + y² = pz² (p ≡ 3 mod 4)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 11 · Play 4B Core Theorem',
    priority: 'essential',
    page: 406,
    bookFigure: 'Fig 11.3 · Fermat Two-Stage Descent vs. p-adic Descent',
    statement:
      'Let $p \\equiv 3 \\pmod{4}$ be a prime. Then the equation\n$$x^2 + y^2 = pz^2$$\nhas **NO** nonzero integer solutions (its unique integer solution is $(x, y, z) = (0, 0, 0)$).',
    keyIdea:
      'For $p \\equiv 3 \\pmod{4}$, $-1$ is a quadratic non-residue mod $p$, so $p \\mid (x^2 + y^2)$ forces $p \\mid x$ AND $p \\mid y$, shrinking $S = x^2 + y^2 + z^2$ to $S/p^2$ (equivalently, clashing even $v_p(x^2 + y^2) = 2\\min(v_p(x), v_p(y))$ against odd $v_p(pz^2) = 1 + 2v_p(z)$)!',
    steps: [
      {
        label: '1. Modular Split Lock for p ≡ 3 (mod 4)',
        math: [
          'p \\nmid y \\implies (xy^{-1})^2 \\equiv -1 \\pmod{p} \\implies 1 \\equiv (xy^{-1})^{p-1} \\equiv (-1)^{(p-1)/2} = -1 \\pmod{p} \\; (\\bot)',
        ],
        note: 'Because $p = 4k + 3$, $\\frac{p - 1}{2} = 2k + 1$ is odd, so Fermat’s Little Theorem forbids $-1$ from being a square mod $p$. Thus $p \\mid (x^2 + y^2) \\implies p \\mid x$ and $p \\mid y$!',
        isKeyManipulation: true,
        tag: 'thm-11.10-lock',
        chips: [{ text: 'p | (x²+y²) ⇒ p | x and p | y', tone: 'blue' }],
      },
      {
        label: '2. Minimal-Norm Descent Shrinks S to S / p²',
        math: [
          'x = px_1,\\; y = py_1 \\implies p^2(x_1^2 + y_1^2) = pz^2 \\implies p \\mid z \\implies z = pz_1 \\implies x_1^2 + y_1^2 = pz_1^2',
        ],
        note: 'Choosing a nonzero solution minimizing $S = x^2 + y^2 + z^2 > 0$ yields a new nonzero solution $(x_1, y_1, z_1)$ with norm $S / p^2 < S$, contradiction!',
        isKeyManipulation: true,
        tag: 'thm-11.10-desc',
        chips: [{ text: 'Norm shrinks: S → S/p² (⊥)', tone: 'red' }],
      },
      {
        label: '3. Instant p-adic Valuation Parity Clash (One-Line Version)',
        math: [
          'z \\neq 0 \\implies v_p(pz^2) = 1 + 2v_p(z) \\text{ (odd)}, \\qquad v_p(x^2 + y^2) = 2\\min\\bigl(v_p(x), v_p(y)\\bigr) \\text{ (even)} \\; (\\bot)',
        ],
        note: 'Writing $x = p^m a, y = p^m b$ with $m = \\min(v_p(x), v_p(y))$ and $p \\nmid \\gcd(a, b)$ gives $p \\nmid (a^2 + b^2)$, locking $v_p(x^2 + y^2) = 2m$ even against $1 + 2v_p(z)$ odd! Contrast $p = 5 \\equiv 1 \\pmod{4}$: $1^2 + 2^2 = 5 \\cdot 1^2$ works!',
        isKeyManipulation: true,
        tag: 'thm-11.10-vp',
        chips: [
          { text: 'Even vₚ vs Odd vₚ (⊥)', tone: 'green' },
          { text: 'p=5 works: 1²+2²=5·1²', tone: 'gold' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Gaussian Integer Norm Valuation in ℤ[i]',
        summary: 'Factor x² + y² = N(x + iy) in the UFD ℤ[i], where every prime p ≡ 3 (mod 4) stays inert and forces even vₚ!',
        steps: [
          {
            label: '1. Factor x² + y² as a Gaussian norm N(α)',
            math: ['\\alpha := x + iy \\in \\mathbb{Z}[i], \\qquad N(\\alpha) = \\alpha\\overline{\\alpha} = x^2 + y^2 = pz^2'],
            note: 'Because $N : \\mathbb{Z}[i] \\to \\mathbb{Z}_{\\ge 0}$ is multiplicative, the equation becomes $N(x + iy) = p z^2$.',
            tag: 'zi-norm',
            chips: [{ text: 'N(x + iy) = pz²', tone: 'blue', tag: 'zi-norm' }],
          },
          {
            label: '2. Inertness of p ≡ 3 (mod 4) in ℤ[i]',
            math: ['p \\equiv 3 \\pmod{4} \\implies p \\text{ is prime in } \\mathbb{Z}[i] \\text{ with } N(p) = p^2'],
            note: 'If $p = \\pi \\overline{\\pi}$ split in $\\mathbb{Z}[i]$, then $p = a^2 + b^2$, impossible mod $4$. Thus $p$ remains irreducible (prime) in the UFD $\\mathbb{Z}[i]$.',
            isKeyManipulation: true,
            tag: 'zi-inert',
            chips: [{ text: 'p inert in ℤ[i], N(p) = p²', tone: 'green', tag: 'zi-inert' }],
          },
          {
            label: '3. Compare exact powers of p in N(α) vs. pz²',
            math: ['\\alpha = p^k \\beta \\; (p \\nmid \\beta) \\implies v_p(N(\\alpha)) = 2k \\; (\\text{even}) \\neq 1 + 2v_p(z) \\; (\\text{odd}) \\; (\\bot)'],
            note: 'Since $p \\equiv 3 \\pmod{4}$ is prime in $\\mathbb{Z}[i]$ and real ($\\overline{p} = p$), $p \\nmid \\beta$ implies $p \\nmid \\overline{\\beta}$ and hence $p \\nmid \\beta\\overline{\\beta} = N(\\beta)$. Thus every factor of $p$ in $\\alpha$ contributes $N(p) = p^2$ to $N(\\alpha)$, forcing $v_p(x^2 + y^2) = 2k$ (even) against $v_p(pz^2)$ (odd), impossible unless $z = 0$!',
            tag: 'zi-done',
            chips: [{ text: '2k ≠ 1 + 2vₚ(z) (⊥)', tone: 'gold', tag: 'zi-done' }],
          },
        ],
      },
    ],
    takeaway:
      'Whenever $p \\equiv 3 \\pmod{4}$, the $p$-adic valuation of $x^2 + y^2$ is ALWAYS EVEN ($2\\min(v_p(x), v_p(y))$); immediately killing any equation where the RHS has an odd $v_p$!',
    pitfall:
      'The hypothesis $p \\equiv 3 \\pmod{4}$ is non-negotiable: for $p = 2$ ($1^2 + 1^2 = 2 \\cdot 1^2$) and every prime $p \\equiv 1 \\pmod{4}$ (e.g. $1^2 + 2^2 = 5 \\cdot 1^2$), $x^2 + y^2 = pz^2$ has infinitely many primitive nonzero solutions!',
    relations: [
      { kind: 'requires', target: '11/def-11.2' },
      { kind: 'motivates', target: '11/thm-11.17' },
    ],
  },
  {
    id: 'thm-11.11',
    chapter: 11,
    badge: 'Thm 11.11',
    title: 'IMO 1988 Problem 6 via Vieta Jumping',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'vieta-jumping',
    source: 'IMO 1988 Problem 6 · LIVE Module',
    priority: 'essential',
    page: 407,
    bookFigure: 'Fig 11.4 · Vieta Jumping Mechanism & Hyperbola Descent Staircase',
    statement:
      'Let $a$ and $b$ be positive integers such that $ab + 1$ divides $a^2 + b^2$. Show that\n$$k = \\frac{a^2 + b^2}{ab + 1}$$\nis the square of an integer.',
    keyIdea:
      'Enlarge the search domain to $\\mathcal{S}_k = \\{(x, y) \\in \\mathbb{Z}_{\\ge 0}^2 \\setminus \\{(0,0)\\} : x^2 + y^2 = k(xy + 1)\\}$, minimize $x + y$ with $x \\ge y \\ge 0$, and flip $x$ to the second Vieta root $x\' = ky - x = \\frac{y^2 - k}{x}$: sum gives integrality, equation sign gives $x\' \\ge 0$, and product gives $x\' < x$ until $y = 0 \\implies k = x^2$!',
    whyItWorks:
      'Picture the hyperbola $x^2 - kxy + y^2 = k$: fixing the smaller coordinate $y$ slices the curve horizontally at TWO points $x$ and $x\'$. Vieta’s sum $x + x\' = ky$ guarantees $x\'$ is an integer, while the product $xx\' = y^2 - k$ forces $x\'$ to jump strictly closer to the axes; sliding you downhill until one coordinate hits $0$ and reveals $k = x^2$!',
    steps: [
      {
        label: '1. Enlarge Domain & Choose Minimal Pair (x, y)',
        math: [
          '\\mathcal{S}_k := \\{(x, y) \\in \\mathbb{Z}_{\\ge 0}^2 \\setminus \\{(0,0)\\} : x^2 + y^2 = k(xy + 1)\\}',
          '(x, y) \\in \\mathcal{S}_k \\text{ minimizes } x + y \\; (x \\ge y \\ge 0)',
        ],
        note: 'Allowing $0$ (not both zero) gives a clean landing pad! If $y = 0$, then $x^2 = k(0 + 1) = k$, so $k = x^2$ is already a perfect square.',
        tag: 'thm-11.11-min',
        chips: [
          { text: 'Allow y = 0 boundary', tone: 'blue' },
          { text: 'y = 0 ⇒ k = x²!', tone: 'green' },
        ],
      },
      {
        label: '2. Form the Monic Quadratic & Flip via Vieta',
        math: [
          'f(t) = t^2 - (ky)t + (y^2 - k) = 0',
          'x\' = ky - x \\in \\mathbb{Z}, \\qquad x\' = \\frac{y^2 - k}{x}',
        ],
        note: 'Suppose for contradiction that $x \\ge y \\ge 1$. Treating $x$ as one root of $f(t) = 0$, the sum formula proves $x\' \\in \\mathbb{Z}$, while the product formula controls its size!',
        isKeyManipulation: true,
        tag: 'thm-11.11-vieta',
        chips: [
          { text: 'x′ = ky − x ∈ ℤ', tone: 'violet' },
          { text: 'x′ = (y² − k)/x', tone: 'blue' },
        ],
      },
      {
        label: '3. Prove Nonnegativity x′ ≥ 0 (Rule Out x′ ≤ −1)',
        math: [
          'x\' \\le -1 \\implies k(x\'y + 1) \\le k(-y + 1) \\le 0',
          'x\'^2 + y^2 \\ge 1 + 1 = 2 > 0 \\quad (\\bot)',
        ],
        note: 'Equivalently, since the known root satisfies $x \\ge 1 > -1$, having $x\' \\le -1$ would force $f(-1) = (-1 - x)(-1 - x\') \\le 0$, contradicting $f(-1) = k(y - 1) + y^2 + 1 > 0$. Hence $x\' \\ge 0$ and $(x\', y) \\neq (0, 0)$ (as $y \\ge 1$), placing $(x\', y) \\in \\mathcal{S}_k$!',
        isKeyManipulation: true,
        tag: 'thm-11.11-nonneg',
        chips: [{ text: 'f(−1) > 0 ⇒ x′ ≥ 0', tone: 'green' }],
      },
      {
        label: '4. Strict Descent x′ < x Contradicts Minimality',
        math: [
          'x\' = \\frac{y^2 - k}{x} < \\frac{y^2}{x} \\le \\frac{x^2}{x} = x',
          'x\' + y < x + y \\; (\\bot) \\implies y = 0 \\implies k = x^2',
        ],
        note: 'For example at $k = 4$: $(112, 30) \\to (30, 8) \\to (8, 2) \\to (2, 0) \\implies k = 2^2 = 4$. Thus $y \\ge 1$ is impossible, forcing $k = x^2$!',
        isKeyManipulation: true,
        tag: 'thm-11.11-desc',
        chips: [
          { text: 'x′ + y < x + y (⊥)', tone: 'red' },
          { text: 'k = x² (Q.E.D.)', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'Every complete Vieta Jumping proof checks THREE things for the flipped root $x\'$: (1) integrality via $B(y) - x$, (2) membership in the domain ($x\' \\ge 0$ or $x\' > 0$), and (3) strict descent $x\' < x$!',
    pitfall:
      'Never skip proving $x\' \\ge 0$: if $x\'$ were negative, $(x\', y)$ would leave $\\mathcal{S}_k$ and no contradiction would occur!',
  },
  {
    id: 'def-11.12',
    chapter: 11,
    badge: 'Def 11.12',
    title: "Pell's Equation and Fundamental Solution",
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 11 · Play 6 Foundations',
    priority: 'essential',
    page: 409,
    statement:
      'Let $d \\in \\mathbb{Z}_{>0}$ be a positive integer that is **not** a perfect square. The Diophantine equation\n$$x^2 - dy^2 = 1$$\nis called **Pell’s equation**, while $x^2 - dy^2 = -1$ is the **negative Pell equation**. Every Pell equation has the trivial integer solutions $(\\pm 1, 0)$. If $(x, y) \\in (\\mathbb{Z}_{>0})^2$ satisfies $x^2 - dy^2 = 1$, we call it a **positive solution**; the positive solution $(x_1, y_1)$ with $x_1$ minimal (equivalently $y_1$ minimal, or $x_1 + y_1\\sqrt{d} > 1$ minimal) is called the **fundamental solution**.',
    keyIdea:
      'Because $x = \\sqrt{1 + dy^2}$ increases strictly with $y \\ge 1$, minimizing $x_1$, minimizing $y_1$, and minimizing $x_1 + y_1\\sqrt{d}$ ALL pick the exact same fundamental seed $(x_1, y_1)$; found rapidly by testing $y = 1, 2, 3, \\dots$ in $dy^2 + 1 = x^2$!',
    steps: [
      {
        label: '1. Why d Must Be Nonsquare',
        math: [
          'd = m^2 \\implies x^2 - m^2 y^2 = (x - my)(x + my) = 1 \\implies x = \\pm 1,\\; y = 0 \\text{ ONLY}',
        ],
        note: 'When $d$ is a square, the LHS factors over $\\mathbb{Z}$, leaving only the two trivial solutions $(\\pm 1, 0)$.',
        tag: 'def-11.12-sq',
        chips: [{ text: 'd = m² ⇒ trivial only', tone: 'red' }],
      },
      {
        label: '2. Equivalence of Minimality Criteria',
        math: [
          'x = \\sqrt{1 + dy^2} \\text{ strictly increasing in } y \\ge 1 \\implies \\min x_1 \\iff \\min y_1 \\iff \\min(x_1 + y_1\\sqrt{d})',
        ],
        note: 'Because $x = \\sqrt{1 + dy^2}$ increases strictly with $y \\ge 1$, minimizing $x_1$, minimizing $y_1$, and minimizing $x_1 + y_1\\sqrt{d}$ all pick out the exact same fundamental solution!',
        tag: 'def-11.12-min',
        chips: [{ text: 'Unique fundamental seed (x₁, y₁)', tone: 'blue' }],
      },
      {
        label: '3. Rapid Lookup Table of Small Fundamental Seeds',
        math: [
          'd = 2:\\;(3, 2), \\quad d = 3:\\;(2, 1), \\quad d = 5:\\;(9, 4), \\quad d = 6:\\;(5, 2), \\quad d = 7:\\;(8, 3)',
        ],
        note: 'Note for $d = 5$: $(2, 1)$ solves the NEGATIVE Pell $2^2 - 5(1)^2 = -1$, and squaring $(2 + \\sqrt{5})^2 = 9 + 4\\sqrt{5}$ produces $(9, 4)$!',
        isKeyManipulation: true,
        tag: 'def-11.12-tab',
        chips: [{ text: 'Test dy² + 1 = x² for y = 1, 2, …', tone: 'green' }],
      },
    ],
    takeaway:
      'Memorize the first five fundamental Pell seeds ($d = 2, 3, 5, 6, 7$) and remember: if you spot a negative Pell solution $(u_1, v_1)$ first, squaring $(u_1 + v_1\\sqrt{d})^2$ hands you $(x_1, y_1)$ instantly!',
  },
  {
    id: 'thm-11.14',
    chapter: 11,
    badge: 'Thm 11.14',
    title: "Complete Structure of Solutions to Pell's Equation",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 11 · Play 6 Core Theorem',
    priority: 'essential',
    page: 410,
    bookFigure: 'Fig 11.5 · Pell Hyperbolas x² − 2y² = ±1 & Unified Power Ladder',
    statement:
      'Let $d \\in \\mathbb{Z}_{>0}$ be nonsquare, and let $(x_1, y_1)$ be the fundamental solution to $x^2 - dy^2 = 1$. Define $(x_n, y_n)$ for $n \\ge 0$ by\n$$x_n + y_n\\sqrt{d} = (x_1 + y_1\\sqrt{d})^n.$$\nThen:\n(a) Every positive integer solution to $x^2 - dy^2 = 1$ is uniquely of the form $(x_n, y_n)$ for some $n \\ge 1$ (with all integer solutions given by $(\\pm x_n, \\pm y_n)$ for $n \\ge 0$).\n(b) The sequences $(x_n)$ and $(y_n)$ satisfy the matrix and second-order linear recurrences\n$$\\begin{pmatrix} x_{n+1} \\\\ y_{n+1} \\end{pmatrix} = \\begin{pmatrix} x_1 & dy_1 \\\\ y_1 & x_1 \\end{pmatrix} \\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix}, \\qquad x_{n+1} = 2x_1 x_n - x_{n-1}, \\qquad y_{n+1} = 2x_1 y_n - y_{n-1},$$\nfor all $n \\ge 1$, with $x_0 = 1, y_0 = 0$.',
    keyIdea:
      'Sandwich any positive solution $x + y\\sqrt{d}$ between consecutive powers $(x_1 + y_1\\sqrt{d})^n$ and $(x_1 + y_1\\sqrt{d})^{n+1}$: dividing by $(x_1 + y_1\\sqrt{d})^n$ traps a norm-$1$ element in $[1, x_1 + y_1\\sqrt{d})$, which MUST equal $1$ by minimality of $(x_1, y_1)$!',
    whyItWorks:
      'Think of multiplying by $\\varepsilon = x_1 + y_1\\sqrt{d}$ as taking one unit step up a logarithmic ruler. Because $\\varepsilon$ is the SMALLEST step strictly larger than $1$, any other positive solution must land on an exact tick mark $\\varepsilon^n$; otherwise dividing back by $\\varepsilon^n$ would squeeze a forbidden solution strictly between $1$ and $\\varepsilon$!',
    steps: [
      {
        label: '1. Multiplicativity of Norm Produces Infinitely Many Solutions',
        math: [
          'x_n^2 - d y_n^2 = (x_1 + y_1\\sqrt{d})^n(x_1 - y_1\\sqrt{d})^n = (x_1^2 - d y_1^2)^n = 1^n = 1',
        ],
        note: 'Conjugation $a + b\\sqrt{d} \\mapsto a - b\\sqrt{d}$ is multiplicative on $\\mathbb{Z}[\\sqrt{d}]$, so every power $(x_1 + y_1\\sqrt{d})^n$ gives a valid positive solution $(x_n, y_n)$.',
        tag: 'thm-11.14-norm',
        chips: [{ text: 'N(αⁿ) = N(α)ⁿ = 1', tone: 'blue' }],
      },
      {
        label: '2. Trap Any Positive Solution Between Consecutive Powers',
        math: [
          '(x_1 + y_1\\sqrt{d})^n \\le x + y\\sqrt{d} < (x_1 + y_1\\sqrt{d})^{n+1}',
          'u + v\\sqrt{d} := (x + y\\sqrt{d})(x_1 - y_1\\sqrt{d})^n \\implies 1 \\le u + v\\sqrt{d} < x_1 + y_1\\sqrt{d}',
        ],
        note: 'Since $(x_1 + y_1\\sqrt{d})^{-1} = x_1 - y_1\\sqrt{d} \\in \\mathbb{Z}[\\sqrt{d}]$, the quotient $u + v\\sqrt{d}$ stays inside $\\mathbb{Z}[\\sqrt{d}]$ with $u^2 - dv^2 = 1$.',
        isKeyManipulation: true,
        tag: 'thm-11.14-trap',
        chips: [{ text: '1 ≤ u + v√d < x₁ + y₁√d', tone: 'violet' }],
      },
      {
        label: '3. Prove Strict Positivity Forces u + v√d = 1',
        math: [
          'u + v\\sqrt{d} > 1 \\implies 0 < u - v\\sqrt{d} = (u + v\\sqrt{d})^{-1} < 1 \\implies u > \\frac{1+0}{2} > 0,\\; v\\sqrt{d} > \\frac{1-1}{2} = 0',
        ],
        note: 'If $u + v\\sqrt{d} > 1$, then $(u, v) \\in (\\mathbb{Z}_{>0})^2$ would be a positive solution strictly smaller than $(x_1, y_1)$, contradicting minimality! Hence $u + v\\sqrt{d} = 1$, i.e. $x + y\\sqrt{d} = (x_1 + y_1\\sqrt{d})^n$.',
        isKeyManipulation: true,
        tag: 'thm-11.14-uniq',
        chips: [{ text: 'Exhausts ALL positive solutions!', tone: 'green' }],
      },
      {
        label: '4. Derive the Trace Recurrence via Characteristic Quadratic',
        math: [
          '\\alpha + \\bar{\\alpha} = 2x_1, \\; \\alpha\\bar{\\alpha} = 1 \\implies t^2 - 2x_1 t + 1 = 0 \\implies z_{n+1} = 2x_1 z_n - z_{n-1}',
        ],
        note: 'Because $x_n = \\frac{\\alpha^n + \\bar{\\alpha}^n}{2}$ and $y_n = \\frac{\\alpha^n - \\bar{\\alpha}^n}{2\\sqrt{d}}$, BOTH sequences obey the exact same recurrence $z_{n+1} = 2x_1 z_n - z_{n-1}$!',
        isKeyManipulation: true,
        tag: 'thm-11.14-rec',
        chips: [{ text: 'zₙ₊₁ = 2x₁ zₙ − zₙ₋₁', tone: 'gold' }],
      },
    ],
    takeaway:
      'Once you find $(x_1, y_1)$, the trace recurrence $z_{n+1} = 2x_1 z_n - z_{n-1}$ spins out every solution in seconds, and multiplying any seed of $x^2 - dy^2 = N$ by $(x_1 + y_1\\sqrt{d})^n$ yields infinitely many solutions of norm $N$!',
    relations: [
      { kind: 'requires', target: '11/def-11.12' },
    ],
  },
  {
    id: 'thm-11.15',
    chapter: 11,
    badge: 'Thm 11.15',
    title: "Negative Pell's Equation x² − dy² = −1",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'pell-hyperbola',
    source: 'Chapter 11 · Play 6 Core Theorem',
    priority: 'essential',
    page: 411,
    bookFigure: 'Fig 11.5 · Pell Hyperbolas x² − 2y² = ±1 & Unified Power Ladder',
    statement:
      'Let $d \\in \\mathbb{Z}_{>0}$ be nonsquare.\n(a) **Local Obstructions:** If $x^2 - dy^2 = -1$ has an integer solution, then $4 \\nmid d$ and no prime $p \\equiv 3 \\pmod{4}$ divides $d$.\n(b) **Complete Solution Structure:** Whenever $x^2 - dy^2 = -1$ admits at least one positive integer solution, let $(u_1, v_1)$ be its minimal positive solution. Then ALL positive integer solutions to $x^2 - dy^2 = -1$ are given uniquely by the **odd** powers\n$$u_k + v_k\\sqrt{d} = (u_1 + v_1\\sqrt{d})^{2k+1} \\qquad (k = 0, 1, 2, \\dots),$$\nwhile the fundamental solution $(x_1, y_1)$ to $x^2 - dy^2 = +1$ satisfies $x_1 + y_1\\sqrt{d} = (u_1 + v_1\\sqrt{d})^2$ (so all positive $+1$ solutions are the **even** powers $(u_1 + v_1\\sqrt{d})^{2k}$ for $k \\ge 1$, while $k = 0$ gives $(1, 0)$).',
    keyIdea:
      'The minimal negative-Pell unit $\\alpha = u_1 + v_1\\sqrt{d}$ sits STRICTLY below every $+1$ solution too (else $\\alpha(x - y\\sqrt{d})$ would produce an even smaller $-1$ solution!), so powers $\\alpha^m$ interlock the $-1$ (odd $m$) and $+1$ (even $m$) branches into one unified ladder!',
    steps: [
      {
        label: '1. Local Obstructions Modulo 4 and Primes p ≡ 3 (mod 4)',
        math: [
          '4 \\mid d \\implies x^2 \\equiv -1 \\equiv 3 \\pmod{4} \\; (\\bot); \\qquad p \\equiv 3 \\pmod{4},\\; p \\mid d \\implies x^2 \\equiv -1 \\pmod{p} \\; (\\bot)',
        ],
        note: 'Since $-1$ is never a square modulo $4$ or modulo any prime $p \\equiv 3 \\pmod{4}$, the negative Pell equation $x^2 - dy^2 = -1$ immediately forbids $4 \\mid d$ and every prime $p \\equiv 3 \\pmod{4}$ dividing $d$.',
        tag: 'thm-11.15-obs',
        chips: [{ text: '4 ∤ d and no p ≡ 3 (mod 4) | d', tone: 'red' }],
      },
      {
        label: '2. Prove α = u₁ + v₁√d Is Smaller Than Every ±1 Solution',
        math: [
          '1 < x + y\\sqrt{d} < \\alpha \\; (x^2 - dy^2 = +1) \\implies r + s\\sqrt{d} := \\alpha(x - y\\sqrt{d}) \\text{ has } 1 < r + s\\sqrt{d} < \\alpha,\\; r^2 - ds^2 = -1 \\; (\\bot)',
        ],
        note: 'Since $r + s\\sqrt{d} > 1$ forces $-1 < r - s\\sqrt{d} < 0$, averaging yields $r > 0$ and $s > 0$, contradicting minimality of $\\alpha$ among $-1$ solutions!',
        isKeyManipulation: true,
        tag: 'thm-11.15-min',
        chips: [{ text: 'α = u₁ + v₁√d minimizes ALL ±1', tone: 'blue' }],
      },
      {
        label: '3. Sandwich Between Powers αᵐ and Match Parity of Norm (−1)ᵐ',
        math: [
          '\\alpha^m \\le x + y\\sqrt{d} < \\alpha^{m+1} \\implies (x + y\\sqrt{d})\\alpha^{-m} = 1 \\implies x + y\\sqrt{d} = \\alpha^m',
          'N(\\alpha^m) = (-1)^m \\implies m = 2k + 1 \\text{ gives } -1, \\qquad m = 2k \\text{ gives } +1',
        ],
        note: 'Thus odd powers exhaust $x^2 - dy^2 = -1$ while even powers exhaust $x^2 - dy^2 = +1$ with fundamental solution $\\alpha^2$!',
        isKeyManipulation: true,
        tag: 'thm-11.15-lad',
        chips: [
          { text: 'Odd powers ⇒ −1 branch', tone: 'violet' },
          { text: 'Even powers ⇒ +1 branch', tone: 'green' },
        ],
      },
      {
        label: '4. Classic Counterexample: Obstructions Are NOT Sufficient (d = 34)',
        math: [
          'd = 34 = 2 \\cdot 17 \\text{ passes mod } 4 \\text{ and } p \\equiv 3, \\quad (x_1, y_1) = (35, 6)',
          '2u_1 v_1 = 6 \\implies u_1^2 + 34v_1^2 = 35 \\text{ fails!}',
        ],
        note: 'Here $34 v_1^2 \\le 35$ forces $v_1 = 1, u_1 = 3$, yet $3^2 - 34(1)^2 = -25 \\neq -1$! So $x^2 - 34y^2 = -1$ has NO solution despite passing every local congruence check!',
        tag: 'thm-11.15-d34',
        chips: [{ text: 'd = 34: passes local, STILL fails!', tone: 'gold' }],
      },
    ],
    takeaway:
      'To test whether $x^2 - dy^2 = -1$ is solvable once you know the $+1$ fundamental solution $(x_1, y_1)$, check if $(x_1, y_1)$ factors as $(u_1^2 + dv_1^2,\\; 2u_1 v_1)$, as in $d = 34$!',
    relations: [
      { kind: 'requires', target: '11/def-11.12' },
      { kind: 'requires', target: '11/thm-11.14' },
    ],
  },
  {
    id: 'thm-11.16',
    chapter: 11,
    badge: 'Thm 11.16',
    title: 'Continued Fractions of √d & Fundamental Pell Solution',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 413,
    source: 'Curriculum Pillar · Algorithmic Pell Solver',
    statement:
      'For any non-square integer $d > 1$, the simple continued fraction of $\\sqrt{d}$ is periodic immediately after $a_0 = \\lfloor \\sqrt{d} \\rfloor$: $\\sqrt{d} = [a_0;\\, \\overline{a_1, a_2, \\dots, a_{L-1}, 2a_0}]$ with palindromic middle $(a_1, \\dots, a_{L-1})$ and minimal period $L \\ge 1$. Let $p_k / q_k$ be its $k$-th convergent ($p_{-1} = 1, q_{-1} = 0;\\; p_0 = a_0, q_0 = 1$). Then: (1) if $L$ is even, $(p_{L-1}, q_{L-1})$ is the fundamental solution of $x^2 - dy^2 = +1$, and $x^2 - dy^2 = -1$ has NO integer solution; (2) if $L$ is odd, $(p_{L-1}, q_{L-1})$ is the fundamental solution of $x^2 - dy^2 = -1$, and $(p_{2L-1}, q_{2L-1})$ is the fundamental solution of $x^2 - dy^2 = +1$.',
    keyIdea:
      'Every positive solution of $x^2 - dy^2 = \\pm 1$ approximates $\\sqrt{d}$ so tightly ($|x/y - \\sqrt{d}| < 1/(2y^2)$) that Legendre’s criterion forces $x/y$ to be a convergent $p_k/q_k$, and the integer recurrence $P_k, Q_k$ hits $Q_k = 1$ precisely at multiples of the period $L$!',
    whyItWorks:
      'Solving $x^2 - dy^2 = 1$ means making $x/y$ insanely close to $\\sqrt{d}$; within $1/(2y^2)$! Continued fractions produce the world’s best rational approximations to $\\sqrt{d}$, so you never have to guess $(x_1, y_1)$: just unroll the periodic continued fraction of $\\sqrt{d}$ and pluck the exact convergent at the end of its first period!',
    steps: [
      {
        label: '1. Exact Integer Recurrence for √d = [a₀; a₁, a₂, …]',
        math: [
          'P_0 = 0,\\; Q_0 = 1,\\; a_0 = \\lfloor \\sqrt{d} \\rfloor; \\qquad P_{k+1} = a_k Q_k - P_k,\\quad Q_{k+1} = \\frac{d - P_{k+1}^2}{Q_k},\\quad a_{k+1} = \\left\\lfloor \\frac{a_0 + P_{k+1}}{Q_{k+1}} \\right\\rfloor',
          '\\alpha_k = \\frac{\\sqrt{d} + P_k}{Q_k}, \\qquad p_k = a_k p_{k-1} + p_{k-2}, \\qquad q_k = a_k q_{k-1} + q_{k-2}',
        ],
        note: 'By induction, $Q_k \\mid (d - P_k^2)$ at every step with $0 < P_k < \\sqrt{d}$ for $k \\ge 1$ ($P_0 = 0$) and $0 < Q_k < 2\\sqrt{d}$, so only finitely many integer pairs $(P_k, Q_k)$ exist; forcing periodicity (Lagrange’s theorem) with exact integer arithmetic and zero rounding error!',
        isKeyManipulation: true,
        tag: 'cf-recurrence',
        chips: [{ text: 'Pure integer recurrence $(P_k, Q_k)$', tone: 'blue', tag: 'cf-recurrence' }],
      },
      {
        label: '2. Norm Identity pₖ² − d qₖ² = (−1)ᵏ⁺¹ Qₖ₊₁',
        math: [
          '\\sqrt{d} = \\frac{\\alpha_{k+1} p_k + p_{k-1}}{\\alpha_{k+1} q_k + q_{k-1}} \\implies p_k^2 - d q_k^2 = (-1)^{k+1} Q_{k+1}',
          'Q_L = 1 \\iff a_L = 2a_0 \\implies p_{L-1}^2 - d q_{L-1}^2 = (-1)^L',
        ],
        note: 'Equating rational and $\\sqrt{d}$-parts of $\\sqrt{d}(\\alpha_{k+1} q_k + q_{k-1}) = \\alpha_{k+1} p_k + p_{k-1}$ and using $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}$ yields the exact norm formula $p_k^2 - d q_k^2 = (-1)^{k+1} Q_{k+1}$, and $Q_{k+1} = 1$ occurs iff $k + 1$ is a multiple of $L$!',
        isKeyManipulation: true,
        tag: 'cf-norm',
        chips: [{ text: '$p_k^2 - d q_k^2 = (-1)^{k+1} Q_{k+1}$', tone: 'gold', tag: 'cf-norm' }],
      },
      {
        label: '3. Parity of Period L Governs Negative Pell Solvability',
        math: [
          'L \\text{ even}: \\; p_{mL-1}^2 - d q_{mL-1}^2 = (-1)^{mL} = +1 \\; (\\forall m \\ge 1) \\implies x^2 - dy^2 = -1 \\text{ unsolvable!}',
          'L \\text{ odd}: \\; p_{L-1}^2 - d q_{L-1}^2 = -1 \\quad (\\text{fundamental } -1), \\qquad p_{2L-1}^2 - d q_{2L-1}^2 = +1 \\quad (\\text{fundamental } +1)',
        ],
        note: 'Because every positive solution $(x, y)$ of $|x^2 - dy^2| = 1$ (with $d \\ge 2$) satisfies $|x/y - \\sqrt{d}| = \\frac{1}{y(x + y\\sqrt{d})} < \\frac{1}{2y^2}$ (since $x + y\\sqrt{d} \\ge 1 + \\sqrt{2} > 2$), Legendre’s convergent theorem forces $(x, y) = (p_k, q_k)$ with $Q_{k+1} = 1$, hence $k = mL - 1$!',
        isKeyManipulation: true,
        tag: 'cf-parity',
        chips: [
          { text: '$L$ odd $\\iff$ negative Pell solvable!', tone: 'green', tag: 'cf-parity' },
        ],
      },
      {
        label: '4. Instant Algorithmic Payoff on d = 7, d = 13, and d = 34',
        math: [
          '\\sqrt{7} = [2;\\, \\overline{1, 1, 1, 4}] \\; (L = 4\\text{ even}) \\implies (p_3, q_3) = (8, 3) \\; (+1), \\; \\text{no } -1',
          '\\sqrt{13} = [3;\\, \\overline{1, 1, 1, 1, 6}] \\; (L = 5\\text{ odd}) \\implies (p_4, q_4) = (18, 5) \\; (-1), \\; (p_9, q_9) = (649, 180) \\; (+1)',
          '\\sqrt{34} = [5;\\, \\overline{1, 4, 1, 10}] \\; (L = 4\\text{ even}) \\implies (p_3, q_3) = (35, 6) \\; (+1), \\; \\text{explaining Thm 11.15’s obstruction!}',
        ],
        note: 'Even monstrous fundamental solutions like $d = 61$ ($L = 11$, $(u_1, v_1) = (29718, 3805)$ and $(x_1, y_1) = (1766319049, 226153980)$) drop out mechanically in 11 integer additions!',
        tag: 'cf-examples',
        chips: [{ text: '$\\sqrt{34}$ has $L = 4$ (even) $\\implies$ no $-1$', tone: 'violet', tag: 'cf-examples' }],
      },
    ],
    takeaway:
      'Continued fractions convert Pell’s equation from guesswork into a guaranteed integer algorithm: run $(P_k, Q_k, a_k)$ until $a_L = 2a_0$, read the parity of $L$ for $-1$ solvability, and take $(p_{L-1}, q_{L-1})$!',
    pitfall:
      'Do NOT stop at $a_L = 2a_0$ and take $(p_L, q_L)$: the fundamental solution is the convergent ONE STEP BEFORE $2a_0$, namely $(p_{L-1}, q_{L-1})$ (using $a_0, a_1, \\dots, a_{L-1}$)!',
    relations: [
      { kind: 'requires', target: '11/def-11.12' },
      { kind: 'requires', target: '11/thm-11.14' },
      { kind: 'requires', target: '11/thm-11.15' },
    ],
  },
  {
    id: 'thm-11.17',
    chapter: 11,
    badge: 'Thm 11.17',
    title: 'Lagrange’s Four-Square Theorem (Euler’s Identity & Descent)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Lagrange (1770) · Burton §12.4',
    statement:
      'Every nonnegative integer $n \\ge 0$ can be written as the sum of four integer squares: $n = a^2 + b^2 + c^2 + d^2$ with $a, b, c, d \\in \\mathbb{Z}$.',
    keyIdea:
      'Three modular moves: (1) Euler’s Four-Square Identity shows products of 4-square sums stay 4-square sums, reducing the problem to odd primes $p$; (2) Pigeonhole finds $x^2 + y^2 + 1 \\equiv 0 \\pmod{p}$, giving $mp = a^2 + b^2 + c^2 + d^2$ with $1 \\le m < p$; (3) Infinite Descent shrinks $m$ strictly until $m = 1$!',
    whyItWorks:
      'Two squares fail on numbers like $3$ and $7$, and three squares still fail on $7, 15, 23$ (anything $7 \\pmod 8$). Four squares have JUST enough room so that Pigeonhole guarantees a small multiple $mp$ is a sum of four squares, and quaternion multiplication lets you divide out the leftover factor $m$ cleanly!',
    steps: [
      {
        label: '1. Euler’s Four-Square Identity Reduces to Primes',
        math: [
          '(a_1^2 + a_2^2 + a_3^2 + a_4^2)(b_1^2 + b_2^2 + b_3^2 + b_4^2) = c_1^2 + c_2^2 + c_3^2 + c_4^2',
          '0 = 0^2+0^2+0^2+0^2, \\qquad 1 = 1^2+0^2+0^2+0^2, \\qquad 2 = 1^2+1^2+0^2+0^2',
        ],
        note: 'Just like norms of complex numbers preserve sums of two squares, norms of quaternions $q = a_1 + a_2 i + a_3 j + a_4 k$ preserve sums of four squares! Because $0, 1, 2$ work trivially, it suffices to represent every odd prime $p$.',
        tag: 'lag-euler',
        chips: [{ text: 'Quaternion norm reduces $n$ to odd prime $p$', tone: 'blue', tag: 'lag-euler' }],
      },
      {
        label: '2. Pigeonhole Produces a Small Multiple mp = a² + b² + c² + d²',
        math: [
          'A = \\{x^2 \\bmod p : 0 \\le x \\le \\tfrac{p-1}{2}\\}, \\quad B = \\{-1 - y^2 \\bmod p : 0 \\le y \\le \\tfrac{p-1}{2}\\}',
          '|A| + |B| = (p + 1) > p \\implies x^2 + y^2 + 1^2 + 0^2 = mp \\quad \\text{with } 1 \\le m < p',
        ],
        note: 'Both $A$ and $B$ contain $\\frac{p+1}{2}$ distinct residues modulo $p$, so their sizes sum to $p + 1 > p$. By Pigeonhole they MUST overlap, giving $x^2 + y^2 + 1 = mp$ with $0 < x^2 + y^2 + 1 \\le 2(\\frac{p-1}{2})^2 + 1 < p^2$, hence $1 \\le m < p$!',
        isKeyManipulation: true,
        tag: 'lag-php',
        chips: [{ text: '$x^2 + y^2 + 1 = mp$ ($1 \\le m < p$)', tone: 'gold', tag: 'lag-php' }],
      },
      {
        label: '3. Infinite Descent Shrinks the Multiplier m Down to 1',
        math: [
          'm \\text{ even}:\\; x_1 \\equiv x_2,\\; x_3 \\equiv x_4 \\pmod{2} \\implies \\left(\\frac{x_1+x_2}{2}\\right)^2 + \\left(\\frac{x_1-x_2}{2}\\right)^2 + \\left(\\frac{x_3+x_4}{2}\\right)^2 + \\left(\\frac{x_3-x_4}{2}\\right)^2 = \\frac{m}{2}p',
          'm > 1 \\text{ odd}:\\; r_i \\equiv x_i \\pmod{m},\\; |r_i| < \\frac{m}{2} \\implies \\sum_{i=1}^4 r_i^2 = m m\' \\; (0 < m\' < m)',
          'q_x \\overline{q_r} = c_1 + c_2 i + c_3 j + c_4 k \\implies m \\mid c_i,\\; m\' p = \\sum_{i=1}^4 (c_i/m)^2',
        ],
        note: 'Take the minimal multiplier $m \\ge 1$ with $mp = \\sum x_i^2$. If $m$ is even, pairing same-parity coordinates halves $m$ directly. If $m > 1$ is odd, take least-absolute residues $|r_i| < m/2$ (so $\\sum r_i^2 < m^2 \\implies m\' < m$; if $m\' = 0$, then $m \\mid x_i \\implies m^2 \\mid mp \\implies m \\mid p$, impossible since $1 < m < p$). Multiplying $q_x \\overline{q_r}$ (conjugate $\\overline{q_r} = r_1 - r_2 i - r_3 j - r_4 k$) makes $c_1 = \\sum x_i r_i \\equiv \\sum x_i^2 \\equiv 0 \\pmod{m}$ and each $c_j$ a sum of differences $x_a r_b - x_b r_a \\equiv 0 \\pmod{m}$, giving $m\' p = \\sum (c_i/m)^2$ with $0 < m\' < m$ and forcing $m = 1$!',
        isKeyManipulation: true,
        tag: 'lag-desc',
        chips: [{ text: 'Descent forces $m = 1 \\implies p = \\sum x_i^2$!', tone: 'green', tag: 'lag-desc' }],
      },
    ],
    takeaway:
      'Every nonnegative integer is a sum of four squares (while numbers of the form $4^a(8b + 7)$ fail for three squares); the proof showcases Pigeonhole + multiplicative norm identity + Infinite Descent working in harmony!',
    pitfall:
      'Forgetting that $0^2$ is allowed! For example $7 = 2^2 + 1^2 + 1^2 + 1^2$ uses four positive squares, whereas $5 = 2^2 + 1^2 + 0^2 + 0^2$ uses two zeros.',
  },
];
