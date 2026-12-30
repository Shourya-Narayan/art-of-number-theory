import type { ProofItemData } from './types';

/**
 * Chapter 11 (Part A): Definitions, Theorems & Lemmas (19 items: thm-11.1 through thm-11.20)
 * Original PDF pages 396-413.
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 11 · Play 1 Core Theorem',
    priority: 'essential',
    page: 397,
    bookFigure: 'Fig 11.1 · Completing the SFFT Rectangle',
    statement:
      'Let $n \\in \\mathbb{Z}$.\n(a) The equation $x^2 - y^2 = n$ has a solution $(x, y) \\in \\mathbb{Z}^2$ if and only if $n \\not\\equiv 2 \\pmod{4}$.\n(b) More strictly, for $n \\in \\mathbb{Z}_{>0}$, the equation $a^2 - b^2 = n$ has a solution in **positive** integers $(a, b) \\in (\\mathbb{Z}_{>0})^2$ if and only if $n \\not\\equiv 2 \\pmod{4}$ and $n \\notin \\{1, 4\\}$.\n(c) **Completing-the-Square Corollary:** For integers $B, C$, the quadratic square equation $x^2 + B x + C = y^2$ is equivalent to $(2x + B - 2y)(2x + B + 2y) = B^2 - 4C$.',
    keyIdea:
      'Factoring $x^2 - y^2 = (x - y)(x + y)$ links the two factors by $(x - y) + (x + y) = 2x$ and $(x + y) - (x - y) = 2y$, so $x - y$ and $x + y$ must share the same parity. Their product is therefore either odd or a multiple of $4$, never $2 \\pmod{4}$, and requiring $b \\ge 1$ additionally excludes $n = 1$ and $n = 4$.',
    steps: [
      {
        label: '1. Factor with Same-Parity Condition (Necessity mod 4)',
        math: [
          'x^2 - y^2 = (x - y)(x + y) = n, \\qquad (x + y) + (x - y) = 2x,\\; (x + y) - (x - y) = 2y \\implies x - y \\equiv x + y \\pmod{2}',
        ],
        note: 'If $x - y$ and $x + y$ are both odd, then $n$ is odd ($1$ or $3 \\pmod{4}$); if both are even, then $4 \\mid n$. Thus $n \\equiv 2 \\pmod{4}$ cannot occur.',
        isKeyManipulation: true,
        tag: 'thm-11.1-par',
        chips: [{ text: 'x − y ≡ x + y (mod 2) ⇒ n ≢ 2 (mod 4)', tone: 'blue' }],
      },
      {
        label: '2. Explicit Construction Over ℤ (Sufficiency)',
        math: [
          'n \\text{ odd} \\implies \\left(\\frac{n + 1}{2}\\right)^2 - \\left(\\frac{n - 1}{2}\\right)^2 = n',
          '4 \\mid n \\implies \\left(\\frac{n}{4} + 1\\right)^2 - \\left(\\frac{n}{4} - 1\\right)^2 = n',
        ],
        note: 'Choosing $(x - y, x + y) = (1, n)$ for odd $n$ and $(x - y, x + y) = (2, n/2)$ for multiples of $4$ guarantees $x$ and $y$ are integers.',
        isKeyManipulation: true,
        tag: 'thm-11.1-const',
        chips: [
          { text: 'Odd: ((n+1)/2)² − ((n−1)/2)²', tone: 'green' },
          { text: '4 | n: (n/4 + 1)² − (n/4 − 1)²', tone: 'violet' },
        ],
      },
      {
        label: '3. Strict Positivity Drops n = 1 and n = 4',
        math: [
          'a > b \\ge 1 \\implies a - b \\ge 1,\\; a + b \\ge (a - b) + 2,\\; a - b \\equiv a + b \\pmod{2}',
          'n = 1 \\implies a - b = a + b = 1 \\; (\\bot); \\qquad n = 4 \\implies a - b,\\; a + b \\text{ even} \\implies (a - b)(a + b) \\ge 2 \\cdot 4 = 8 > 4 \\; (\\bot)',
        ],
        note: 'Conversely, every odd $n \\ge 3$ gives positive $((n + 1)/2, (n - 1)/2)$, and every multiple of $4$ with $n \\ge 8$ gives positive $(n/4 + 1, n/4 - 1)$ with $n/4 - 1 \\ge 1$.',
        isKeyManipulation: true,
        tag: 'thm-11.1-pos',
        chips: [{ text: 'ℤ>0 drops {1, 4}', tone: 'red' }],
      },
      {
        label: '4. Completing-the-Square Corollary: x² + Bx + C = y²',
        math: [
          'x^2 + B x + C = y^2 \\iff (2x + B)^2 - (2y)^2 = B^2 - 4C \\iff (2x + B - 2y)(2x + B + 2y) = B^2 - 4C',
        ],
        note: 'Multiplying by $4$ completes the square without fractions and converts any monic quadratic square equation into a difference of two squares with same-parity factors $2x + B - 2y$ and $2x + B + 2y$. Whenever $B^2 - 4C \\neq 0$, only finitely many same-parity factor pairs can occur.',
        tag: 'thm-11.1-sfft',
        chips: [{ text: '×4 reduces x² + Bx + C = y²', tone: 'gold' }],
      },
    ],
    takeaway:
      'Check the domain carefully in difference-of-squares questions: $1 = 1^2 - 0^2$ and $4 = 2^2 - 0^2$ exist over $\\mathbb{Z}$ but are excluded over $\\mathbb{Z}_{>0}$ (CMI 2018 A5); for bilinear equations, use Simon’s Favorite Factoring Trick (Bridge 11.0, WE 11.16).',
    pitfall:
      'Forgetting to exclude $n = 1$ and $n = 4$ when a problem asks for positive integers $a, b \\in \\mathbb{Z}_{>0}$ (since $1 = 1^2 - 0^2$ and $4 = 2^2 - 0^2$ use $b = 0$), or forgetting negative same-parity factor pairs when counting all solutions over $\\mathbb{Z}^2$.',
  },
  {
    id: 'def-11.2',
    chapter: 11,
    badge: 'Def 11.2',
    title: 'Homogeneity and Coprime Reduction',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 11 · Play 1 Core Principle',
    priority: 'essential',
    page: 399,
    statement:
      'A polynomial equation $P(x_1, \\dots, x_k) = 0$ is **homogeneous of degree $d$** if $P(tx_1, \\dots, tx_k) = t^d P(x_1, \\dots, x_k)$ for all $t$. Whenever $P(x_1, \\dots, x_k) = 0$ is homogeneous in $(x_1, \\dots, x_k) \\in \\mathbb{Z}^k \\setminus \\{\\mathbf{0}\\}$, writing $g = \\gcd(x_1, \\dots, x_k)$ and setting $x_i = g u_i$ strips out $g^d$ and leaves the **primitive equation** $P(u_1, \\dots, u_k) = 0$ with $\\gcd(u_1, \\dots, u_k) = 1$.',
    keyIdea:
      'Dividing a nonzero solution of a homogeneous equation by $g = \\gcd(x_1, \\dots, x_k)$ yields a primitive solution where no prime divides every variable. If modular arithmetic then forces some prime $p$ to divide all variables, a contradiction follows without writing a full descent.',
    steps: [
      {
        label: '1. Factor Out gᵈ from Homogeneous Equations',
        math: [
          'x_i = g u_i, \\quad g = \\gcd(x_1, \\dots, x_k) \\ge 1 \\implies g^d P(u_1, \\dots, u_k) = 0 \\implies P(u_1, \\dots, u_k) = 0',
        ],
        note: 'Because $g \\ge 1$ is nonzero, dividing both sides by $g^d$ preserves the equation while reducing the tuple to a primitive solution with $\\gcd(u_1, \\dots, u_k) = 1$.',
        isKeyManipulation: true,
        tag: 'def-11.2-strip',
        chips: [{ text: 'Reduce to gcd(u₁,…,uₖ) = 1', tone: 'blue' }],
      },
      {
        label: '2. Prototype Example: x² + y² = 3z²',
        math: [
          'u_1^2 + u_2^2 = 3u_3^2, \\quad \\gcd(u_1, u_2, u_3) = 1 \\implies u_1^2 + u_2^2 \\equiv 0 \\pmod{3} \\implies 3 \\mid u_1,\\; 3 \\mid u_2',
        ],
        note: 'Since squares modulo $3$ lie in $\\{0, 1\\}$, the congruence $u_1^2 + u_2^2 \\equiv 0 \\pmod{3}$ leaves only $u_1^2 \\equiv u_2^2 \\equiv 0 \\pmod{3}$, forcing both $3 \\mid u_1$ and $3 \\mid u_2$.',
        isKeyManipulation: true,
        tag: 'def-11.2-ex1',
        chips: [{ text: 'Squares mod 3 ∈ {0, 1}', tone: 'violet' }],
      },
      {
        label: '3. Immediate Contradiction to Primitivity',
        math: [
          '9 \\mid (u_1^2 + u_2^2) = 3u_3^2 \\implies 3 \\mid u_3^2 \\implies 3 \\mid u_3 \\implies 3 \\mid \\gcd(u_1, u_2, u_3) = 1 \\; (\\bot)',
        ],
        note: 'Since $3$ must also divide $u_3$, we contradict $\\gcd(u_1, u_2, u_3) = 1$. Thus $(0, 0, 0)$ is the sole integer solution, achieving the effect of infinite descent in three lines.',
        isKeyManipulation: true,
        tag: 'def-11.2-ex2',
        chips: [{ text: 'Unique solution (0, 0, 0)', tone: 'green' }],
      },
    ],
    takeaway:
      'On any homogeneous Diophantine equation, handle $(0, \\dots, 0)$ first and immediately divide out $g = \\gcd(x_1, \\dots, x_k)$ before reducing modulo a prime.',
    pitfall:
      'Do not divide out $g = \\gcd(x_1, \\dots, x_k)$ in a non-homogeneous equation such as $x^2 + y^2 = z^2 + 1$ or $x^2 - 5y^2 = 7$: scaling by $g$ multiplies quadratic terms by $g^2$ while leaving constants unchanged. Also check the zero tuple separately before dividing by $g > 0$.',
  },
  {
    id: 'lem-11.3',
    chapter: 11,
    badge: 'Lem 11.3',
    title: 'Symmetry Ordering and Egyptian-Fraction Bounding',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 11 · Play 2 Core Lemma',
    priority: 'essential',
    page: 399,
    statement:
      'Suppose $a_1, a_2, \\dots, a_n \\in \\mathbb{Z}_{>0}$ satisfy a symmetric equation of the form $\\frac{1}{a_1} + \\frac{1}{a_2} + \\dots + \\frac{1}{a_n} = r$ ($r \\in \\mathbb{Q}_{>0}$). Assume without loss of generality that $1 \\le a_1 \\le a_2 \\le \\dots \\le a_n$. Then:\n(a) $a_1 \\le \\left\\lfloor \\frac{n}{r} \\right\\rfloor$.\n(b) More generally, once $a_1, \\dots, a_{k-1}$ are chosen with remainder $r_k = r - \\sum_{i=1}^{k-1} \\frac{1}{a_i} > 0$, the next denominator is bounded both below and above by $\\max\\!\\left(a_{k-1},\\; \\left\\lfloor \\frac{1}{r_k} \\right\\rfloor + 1\\right) \\le a_k \\le \\left\\lfloor \\frac{n - k + 1}{r_k} \\right\\rfloor$ (for $2 \\le k < n$, or $1 \\le k < n$ with $a_0 := 1$, while for $k = n$, $a_n = 1/r_n$ is uniquely forced).',
    keyIdea:
      'Ordering $a_1 \\le a_2 \\le \\dots \\le a_n$ makes $1/a_1$ the largest reciprocal in the sum, so it must contribute at least the average $r/n$. That bounds $a_1 \\le \\lfloor n/r \\rfloor$, and repeating the same average-share estimate on the remaining $n - k + 1$ terms traps each $a_k$ in a finite interval.',
    steps: [
      {
        label: '1. Average-Share Upper Bound on a₁',
        math: [
          'a_1 \\le a_2 \\le \\dots \\le a_n \\implies \\frac{1}{a_i} \\le \\frac{1}{a_1} \\implies r = \\sum_{i=1}^n \\frac{1}{a_i} \\le \\frac{n}{a_1} \\implies a_1 \\le \\left\\lfloor \\frac{n}{r} \\right\\rfloor',
        ],
        note: 'Replacing each reciprocal by the largest one $1/a_1$ yields $r \\le n/a_1$, and since $a_1$ is an integer, this tightens directly to $a_1 \\le \\lfloor n/r \\rfloor$.',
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
        note: 'For $k < n$, the trailing terms contribute strictly more than $0$, so $1/a_k < r_k$ gives the lower bound while the average of the remaining $n - k + 1$ terms gives the upper bound.',
        isKeyManipulation: true,
        tag: 'lem-11.3-ak',
        chips: [{ text: 'Finite window at every step k', tone: 'green' }],
      },
      {
        label: '3. Worked Check: 1/a₁ + 1/a₂ + 1/a₃ = 1',
        math: [
          'a_1 \\in \\{2, 3\\}: \\quad a_1 = 2 \\implies 3 \\le a_2 \\le 4 \\implies (2, 3, 6),\\; (2, 4, 4); \\quad a_1 = 3 \\implies (3, 3, 3)',
        ],
        note: 'The inequalities leave only $(2, 3, 6)$, $(2, 4, 4)$, and $(3, 3, 3)$. The same monotonic-ordering idea also handles $\\sum a_i = \\prod a_i$ in ISI UGB 2026 Q8.',
        tag: 'lem-11.3-ex',
        chips: [{ text: '(2,3,6), (2,4,4), (3,3,3)', tone: 'gold' }],
      },
    ],
    takeaway:
      'For any symmetric equation in positive integers $a_1, \\dots, a_n$, assuming $a_1 \\le a_2 \\le \\dots \\le a_n$ without loss of generality turns an unbounded search space into a short finite tree of cases.',
    pitfall:
      'Assume $a_1 \\le a_2 \\le \\dots \\le a_n$ without loss of generality only when the equation is genuinely symmetric in the variables. On an asymmetric equation such as $\\frac{1}{a} + \\frac{2}{b} + \\frac{3}{c} = 1$, imposing an order discards valid solutions.\n\nEven when the equation is symmetric, check whether the problem asks for ordered tuples. If it does, remember to restore all distinct permutations of each ordered solution at the end.',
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
      'Let $P(n) \\in \\mathbb{Z}[n]$ be a polynomial of even degree $2d$ with positive leading coefficient. Suppose on an integer residue class $n \\equiv r \\pmod{m}$ there exists an integer-valued expression $Q(n)$ (meaning $Q(n) \\in \\mathbb{Z}$ for all $n \\equiv r \\pmod{m}$) and a threshold $N_0 \\in \\mathbb{Z}_{>0}$ such that\n$$Q(n)^2 < P(n) < \\bigl(Q(n) + 1\\bigr)^2 \\qquad \\text{for all } n \\ge N_0 \\text{ with } n \\equiv r \\pmod{m}.$$\nThen $P(n)$ cannot be a perfect square for any $n \\ge N_0$ in that residue class, reducing all nonnegative integer solutions in that class to the finite search $0 \\le n < N_0$ (for negative integers $n$, apply the same bound to $P(-n)$ for $n \\ge M_0$).',
    keyIdea:
      'Expanding $\\sqrt{P(n)}$ formally around $n = \\infty$ via the binomial series exposes the exact leading polynomial terms of the bracketing expression $Q(n)$. Whenever a fractional term such as $n/2$ appears, splitting $n$ by its residue modulo the denominator keeps $Q(n)$ an integer.',
    steps: [
      {
        label: '1. No Integer Square Fits Between Consecutive Squares',
        whyMove:
          'Check first why a strict sandwich $Q(n)^2 < P(n) < (Q(n) + 1)^2$ blocks every perfect square: when $Q(n)$ is an integer, monotonicity of squaring leaves zero integer gap between $Q(n)$ and $Q(n) + 1$.',
        lines: [
          {
            math: 'Q(n)^2 < (Q(n) + 1)^2 \\iff 2Q(n) + 1 > 0 \\iff Q(n) \\ge 0 \\qquad \\bigl(Q(n) \\in \\mathbb{Z}\\bigr)',
            reason: 'The strict inequality between consecutive squares forces the integer $Q(n)$ to be nonnegative.',
          },
          {
            math: 'P(n) = k^2 \\implies Q(n)^2 < |k|^2 < (Q(n) + 1)^2 \\implies Q(n) < |k| < Q(n) + 1 \\quad (\\bot)',
            reason: 'Taking square roots on $[0, \\infty)$ traps the integer $|k|$ strictly between consecutive integers $Q(n)$ and $Q(n) + 1$, which is impossible.',
            highlight: true,
          },
        ],
        math: [
          'Q(n) \\in \\mathbb{Z}, \\quad Q(n)^2 < k^2 < (Q(n) + 1)^2 \\implies Q(n) \\ge 0 \\implies Q(n) < |k| < Q(n) + 1 \\; (\\bot)',
        ],
        note: 'Since $Q(n)^2 < (Q(n) + 1)^2$ implies $2Q(n) + 1 > 0$ and hence $Q(n) \\ge 0$, monotonicity of $t \\mapsto t^2$ on $[0, \\infty)$ places $|k|$ strictly between $Q(n)$ and $Q(n) + 1$, which is impossible for an integer $k$.',
        tag: 'window',
        chips: [
          { text: 'Consecutive squares $Q(n)^2, (Q(n)+1)^2$', tone: 'blue', tag: 'qval' },
          { text: 'Zero squares in $(Q^2, (Q+1)^2)$', tone: 'red', tag: 'window' },
        ],
      },
      {
        label: '2. Finding Q(n) Systematically via Binomial Expansion',
        whyMove:
          'Expanding $\\sqrt{P(n)}$ formally around $n = \\infty$ via the binomial series $(1 + u)^{1/2} = 1 + \\frac{1}{2}u - \\frac{1}{8}u^2 + \\dots$ reads off the exact leading polynomial terms that bracket $\\sqrt{P(n)}$.',
        lines: [
          {
            math: '\\sqrt{n^6 + n^4 + 1} = n^3\\left(1 + \\frac{1}{n^2} + \\frac{1}{n^6}\\right)^{1/2} = n^3\\left(1 + \\frac{1}{2n^2} - \\frac{1}{8n^4} + \\dots\\right) = n^3 + \\frac{n}{2} - \\frac{1}{8n} + \\dots',
            reason: 'Truncating the binomial series right before the decaying $-1/(8n)$ term identifies the natural upper bracket $n^3 + n/2$.',
          },
          {
            math: '\\Delta_+(n) := \\left(n^3 + \\frac{n}{2}\\right)^2 - (n^6 + n^4 + 1) = \\frac{n^2}{4} - 1 > 0 \\qquad (\\forall\\, n > 2)',
            reason: 'Squaring confirms $n^6 + n^4 + 1 < (n^3 + n/2)^2$ for every $n > 2$, converting the asymptotic approximation into a strict algebraic inequality.',
            highlight: true,
          },
        ],
        math: [
          '\\sqrt{n^6 + n^4 + 1} = n^3\\sqrt{1 + \\frac{1}{n^2} + \\frac{1}{n^6}} = n^3 + \\frac{n}{2} - \\frac{1}{8n} + \\dots',
          '\\left(n^3 + \\frac{n}{2}\\right)^2 = n^6 + n^4 + \\frac{n^2}{4} > n^6 + n^4 + 1 \\quad (\\forall\\, n > 2)',
        ],
        note: 'The asymptotic expansion identifies $n^3 + n/2$ directly, and squaring confirms it lies strictly above $n^6 + n^4 + 1$ as soon as $n^2/4 > 1$, namely for every $n > 2$.',
        isKeyManipulation: true,
        tag: 'squeeze',
        chips: [
          { text: 'Expand $\\sqrt{P(n)}$ around $n = \\infty$', tone: 'gold', tag: 'qval' },
          { text: 'Check both gap signs $\\Delta_- > 0,\\; \\Delta_+ > 0$', tone: 'violet', tag: 'squeeze' },
        ],
      },
      {
        label: '3. Split Parity Whenever Half-Integers Appear',
        whyMove:
          'Whenever the asymptotic approximation contains a half-integer term like $n/2$, split $n$ modulo $2$ so that both endpoints $Q(n)$ and $Q(n) + 1$ become genuine integers on each residue class, leaving only a finite low-$n$ window.',
        lines: [
          {
            math: 'n \\ge 4 \\text{ even}:\\quad \\Delta_- = (n^6 + n^4 + 1) - \\left(n^3 + \\frac{n}{2} - 1\\right)^2 = 2n^3 - \\frac{n^2}{4} + n > 0,\\quad \\Delta_+ = \\frac{n^2}{4} - 1 > 0',
            reason: 'For even $n \\ge 4$, the integer $Q(n) = n^3 + n/2 - 1$ satisfies both strict gap inequalities $Q(n)^2 < P(n) < (Q(n) + 1)^2$.',
          },
          {
            math: 'n \\ge 3 \\text{ odd}:\\quad \\Delta_- = (n^6 + n^4 + 1) - \\left(n^3 + \\frac{n - 1}{2}\\right)^2 = n^3 - \\frac{n^2}{4} + \\frac{n}{2} + \\frac{3}{4} > 0,\\quad \\Delta_+ = n^3 + \\frac{n^2}{4} + \\frac{n}{2} - \\frac{3}{4} > 0',
            reason: 'For odd $n \\ge 3$, the consecutive integers $n^3 + (n - 1)/2$ and $n^3 + (n + 1)/2$ strictly bracket $P(n)$ on both sides.',
            highlight: true,
          },
          {
            math: '\\text{Remaining window } 0 \\le n \\le 2:\\quad P(0) = 1 = 1^2,\\quad P(1) = 3,\\quad P(2) = 81 = 9^2',
            reason: 'Testing the finite window below $N_0 = 3$ recovers the exact square solutions $n = 0$ and $n = 2$ (CMI 2019 A6, L2.2).',
          },
        ],
        math: [
          'n \\ge 4 \\text{ even}: \\quad \\left(n^3 + \\frac{n}{2} - 1\\right)^2 < n^6 + n^4 + 1 < \\left(n^3 + \\frac{n}{2}\\right)^2',
          'n \\ge 3 \\text{ odd}: \\quad \\left(n^3 + \\frac{n-1}{2}\\right)^2 < n^6 + n^4 + 1 < \\left(n^3 + \\frac{n+1}{2}\\right)^2',
        ],
        note: 'Splitting into even and odd $n$ turns $n^3 + n/2$ into genuine integer expressions on each residue class, ruling out all $n \\ge 3$ and reducing the search to the finite window $0 \\le n \\le 2$ (resolving CMI 2019 A6, L2.2).',
        isKeyManipulation: true,
        tag: 'verdict',
        chips: [
          { text: 'Split mod $2$ for $n/2$ terms', tone: 'green', tag: 'squeeze' },
          { text: 'Rules out all $n \\ge 3$; check $0 \\le n \\le 2$', tone: 'gold', tag: 'verdict' },
        ],
      },
    ],
    takeaway:
      'Compute $Q(n)$ systematically from the leading terms of the binomial expansion of $\\sqrt{P(n)}$ at infinity, and split into residue classes whenever fractional coefficients appear.',
    pitfall:
      'First, verify that your bracketing expression $Q(n)$ actually takes integer values. An expression like $n^3 + n/2$ fails to be an integer for odd $n$, so you must split $n$ into residue classes before squeezing between consecutive squares.\n\nSecond, always test the finite window $0 \\le n < N_0$ below your threshold, and check negative integers when the domain is $\\mathbb{Z}$. Exact squares such as $n = 0$ and $n = 2$ routinely hide outside the squeezed region.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 11 · Play 4A Foundations',
    page: 402,
    statement:
      'A triple $(x, y, z) \\in (\\mathbb{Z}_{>0})^3$ is a **Pythagorean triple** if $x^2 + y^2 = z^2$. It is called **primitive** if $\\gcd(x, y, z) = 1$.',
    keyIdea:
      'Every Pythagorean triple scales uniquely from a primitive triple $d(x_0, y_0, z_0)$. Inside a primitive triple, the entries are pairwise coprime, and a mod-$4$ check forces one even leg, one odd leg, and an odd hypotenuse.',
    steps: [
      {
        label: '1. Reduction to Primitive Triples',
        math: [
          '(x, y, z) = d(x_0, y_0, z_0), \\qquad d = \\gcd(x, y, z), \\qquad \\gcd(x_0, y_0, z_0) = 1',
        ],
        note: 'Because $x^2 + y^2 = z^2$ is homogeneous of degree $2$ (Def 11.2), factoring out $d = \\gcd(x, y, z)$ reduces every solution to a primitive triple scaled by $d$.',
        tag: 'def-11.5-red',
        chips: [{ text: '(x,y,z) = d(x₀,y₀,z₀)', tone: 'blue' }],
      },
      {
        label: '2. Pairwise Coprimality of Primitive Triples',
        math: [
          'p \\mid x \\text{ and } p \\mid y \\implies p \\mid (x^2 + y^2) = z^2 \\implies p \\mid z \\implies p \\mid \\gcd(x, y, z) = 1 \\; (\\bot)',
        ],
        note: 'Any prime dividing two entries of $(x, y, z)$ must divide the third via $x^2 + y^2 = z^2$. Hence primitivity $\\gcd(x, y, z) = 1$ implies $\\gcd(x, y) = \\gcd(y, z) = \\gcd(z, x) = 1$.',
        isKeyManipulation: true,
        tag: 'def-11.5-pair',
        chips: [{ text: 'Primitive ⇒ pairwise coprime', tone: 'green' }],
      },
      {
        label: '3. Parity Constraint Modulo 4 (One Even Leg, Odd Hypotenuse)',
        math: [
          'x, y \\text{ both odd} \\implies z^2 = x^2 + y^2 \\equiv 1 + 1 = 2 \\pmod{4} \\; (\\bot)',
        ],
        note: 'Both legs cannot be even (violating $\\gcd(x, y) = 1$) and cannot both be odd (since squares mod $4$ lie in $\\{0, 1\\}$). Therefore one leg is even, the other is odd, and $z$ is odd.',
        isKeyManipulation: true,
        tag: 'def-11.5-par',
        chips: [{ text: 'One leg even, one odd, z odd', tone: 'gold' }],
      },
    ],
    takeaway:
      'Unless a problem explicitly states that $(x, y, z)$ is primitive, write the general triple as $d(2st, s^2 - t^2, s^2 + t^2)$ with scaling factor $d \\ge 1$.',
    pitfall:
      'Assuming a Pythagorean triple $(x, y, z)$ is primitive without justification misses scaled triples such as $(6, 8, 10)$ and $(9, 12, 15)$, which are the only solutions whenever $2 \\mid z$ or $3 \\mid z$.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 11 · Core Factorization Lemma',
    priority: 'essential',
    page: 403,
    statement:
      'Let $a, b, c \\in \\mathbb{Z}_{>0}$ and $k \\in \\mathbb{Z}_{>0}$ satisfy $ab = c^k$ and $\\gcd(a, b) = 1$. Then there exist coprime positive integers $u, v \\in \\mathbb{Z}_{>0}$ such that $a = u^k$ and $b = v^k$.',
    keyIdea:
      'Because $\\gcd(a, b) = 1$, no prime $p$ can divide both $a$ and $b$. Hence the entire prime power $p^{k e_i}$ dividing $c^k$ must reside inside either $a$ or $b$, making every prime exponent in both $a$ and $b$ divisible by $k$.',
    steps: [
      {
        label: '1. Prime-Factorize cᵏ via FTA',
        math: [
          'c = p_1^{e_1} \\cdots p_r^{e_r} \\implies ab = c^k = p_1^{k e_1} \\cdots p_r^{k e_r}',
        ],
        note: 'When $a = 1$ or $b = 1$, the conclusion $1 = 1^k$ and $b = c^k$ (or vice versa) holds immediately; otherwise write the unique prime factorization of $c^k$ to track each prime.',
        tag: 'lem-11.6-fta',
        chips: [{ text: 'vₚ(ab) = k·vₚ(c)', tone: 'blue' }],
      },
      {
        label: '2. Coprimality Forces All-or-Nothing Prime Assignment',
        math: [
          '\\gcd(a, b) = 1 \\implies \\min\\bigl(v_{p_i}(a),\\, v_{p_i}(b)\\bigr) = 0 \\implies p_i^{k e_i} \\parallel a \\text{ or } p_i^{k e_i} \\parallel b',
        ],
        note: 'Since $p_i$ divides at most one of $a$ and $b$, we have $v_{p_i}(a) \\in \\{0, k e_i\\}$ and $v_{p_i}(b) \\in \\{0, k e_i\\}$. Every prime exponent in $a$ and $b$ is a multiple of $k$, yielding $a = u^k, b = v^k$ with $\\gcd(u, v) = 1$.',
        isKeyManipulation: true,
        tag: 'lem-11.6-split',
        chips: [{ text: 'a = uᵏ, b = vᵏ, gcd(u,v) = 1', tone: 'green' }],
      },
      {
        label: '3. Counterexample When gcd(a, b) > 1',
        math: [
          '2 \\cdot 8 = 4^2 \\; (\\gcd(2, 8) = 2 > 1 \\text{ fails}), \\qquad 9 \\cdot 16 = 12^2 \\; (\\gcd(9, 16) = 1 \\implies 3^2, 4^2)',
        ],
        note: 'Always establish $\\gcd(a, b) = 1$ explicitly before splitting $ab = c^k$ into $k$-th powers; skipping the coprimality verification leaves a genuine logical gap.',
        tag: 'lem-11.6-warn',
        chips: [{ text: 'Verify gcd(a, b) = 1 first', tone: 'red' }],
      },
    ],
    takeaway:
      'This short corollary of unique factorization drives the Pythagorean parametrization (Thm 11.7), Fermat’s Last Theorem for $n = 4$ (Thm 11.9), and most Olympiad descent arguments.',
    pitfall:
      'Never apply Lemma 11.6 without proving $\\gcd(a, b) = 1$ first, and watch signs over $\\mathbb{Z}$. For instance, $2 \\cdot 8 = 4^2$ fails because $\\gcd(2, 8) = 2 > 1$, and over $\\mathbb{Z}$ with even $k$, $(-4)(-9) = 6^2$ has $\\gcd(-4, -9) = 1$ yet $a = -u^2$ and $b = -v^2$ carry minus signs.',
  },
  {
    id: 'thm-11.7',
    chapter: 11,
    badge: 'Thm 11.7',
    title: 'Characterization of Primitive Pythagorean Triples',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 11 · Play 4A Core Theorem',
    priority: 'essential',
    page: 403,
    statement:
      'All primitive Pythagorean triples $(x, y, z)$ with $x$ even (and $y, z$ odd) are given **bijectively** by\n$$x = 2st, \\qquad y = s^2 - t^2, \\qquad z = s^2 + t^2,$$\nwhere $s > t \\ge 1$ are integers such that $\\gcd(s, t) = 1$ and $s \\not\\equiv t \\pmod{2}$ (opposite parity).',
    keyIdea:
      'Moving $y^2$ to the right side of $x^2 + y^2 = z^2$ and dividing by $4$ factors $(x/2)^2 = \\frac{z + y}{2} \\cdot \\frac{z - y}{2}$. Because those two halves sum to $z$ and differ by $y$, they are coprime, so Lemma 11.6 immediately forces $(z + y)/2 = s^2$ and $(z - y)/2 = t^2$.',
    whyItWorks:
      'In a primitive triple with even leg $x$, both $(z + y)/2$ and $(z - y)/2$ are positive integers whose product equals $(x/2)^2$. Because their sum $z$ and difference $y$ are coprime, the two halves share no common prime factor.\n\nBy unique factorization, two coprime positive integers whose product is a square must each be squares on their own, giving $(z + y)/2 = s^2$ and $(z - y)/2 = t^2$ and recovering the entire parametrization.',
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
        label: '2. Necessity: Factor x² = z² − y² with Even Leg x',
        math: [
          'x \\text{ even},\\; y, z \\text{ odd} \\implies \\left(\\frac{x}{2}\\right)^2 = \\left(\\frac{z + y}{2}\\right)\\left(\\frac{z - y}{2}\\right)',
        ],
        note: 'Since $y$ and $z$ are odd with $z > y > 0$, both $(z + y)/2$ and $(z - y)/2$ are positive integers whose sum is $z$ and whose difference is $y$.',
        isKeyManipulation: true,
        tag: 'thm-11.7-fac',
        chips: [{ text: '(x/2)² = ((z+y)/2)((z−y)/2)', tone: 'blue' }],
      },
      {
        label: '3. Prove Coprimality of Halves and Extract Squares via Lem 11.6',
        math: [
          'p \\mid \\frac{z + y}{2},\\; p \\mid \\frac{z - y}{2} \\implies p \\mid z,\\; p \\mid y \\implies p \\mid \\gcd(y, z) = 1 \\; (\\bot)',
          '\\text{Lem 11.6} \\implies \\frac{z + y}{2} = s^2,\\; \\frac{z - y}{2} = t^2 \\quad (s > t \\ge 1,\\; \\gcd(s, t) = 1)',
        ],
        note: 'If $s$ and $t$ had the same parity, $y = s^2 - t^2$ and $z = s^2 + t^2$ would both be even, contradicting that $y$ and $z$ are odd. Hence $s \\not\\equiv t \\pmod{2}$.',
        isKeyManipulation: true,
        tag: 'thm-11.7-sq',
        chips: [
          { text: 'Coprime halves ⇒ s², t²', tone: 'green' },
          { text: 's ≢ t (mod 2)', tone: 'violet' },
        ],
      },
      {
        label: '4. Bijective Recovery & Canonical Small Triples',
        math: [
          'x = 2st, \\quad y = s^2 - t^2, \\quad z = s^2 + t^2; \\qquad s = \\sqrt{\\frac{z + y}{2}}, \\quad t = \\sqrt{\\frac{z - y}{2}}',
        ],
        note: 'The formulas for $s$ and $t$ establish a bijection with primitive triples having even $x$. Small pairs: $(2,1)\\mapsto(4,3,5)$, $(3,2)\\mapsto(12,5,13)$, $(4,1)\\mapsto(8,15,17)$, $(4,3)\\mapsto(24,7,25)$, $(5,2)\\mapsto(20,21,29)$.',
        tag: 'thm-11.7-bij',
        chips: [{ text: 'Perimeter = 2s(s + t)', tone: 'gold' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Rational Unit Circle via Stereographic Slope t/s',
        summary: 'Intersect the unit circle u² + v² = 1 with lines of rational slope m = t/s through (−1, 0) to parametrize all rational points.',
        steps: [
          {
            label: '1. Divide by z² to land on the unit circle u² + v² = 1',
            whyMove:
              'Normalize the homogeneous equation $x^2 + y^2 = z^2$ by dividing through by $z^2$, converting integer triples into rational points $(u, v)$ on the first quadrant of the unit circle $u^2 + v^2 = 1$.',
            lines: [
              {
                math: 'x^2 + y^2 = z^2 \\quad (z > 0) \\iff \\left(\\frac{y}{z}\\right)^2 + \\left(\\frac{x}{z}\\right)^2 = 1',
                reason: 'Dividing by $z^2$ preserves all positive solutions and turns the equation into the unit circle $u^2 + v^2 = 1$ with $(u, v) = (y/z, x/z)$.',
              },
              {
                math: '\\gcd(x, y, z) = 1,\\; x \\text{ even},\\; y, z \\text{ odd} \\iff (u, v) \\in \\mathbb{Q}_{>0}^2,\\; u^2 + v^2 = 1,\\; 2 \\mid \\operatorname{num}(v)',
                reason: 'Because primitive triples are pairwise coprime (Def 11.5), $y/z$ and $x/z$ are already reduced fractions sharing denominator $z$.',
                highlight: true,
              },
            ],
            math: ['u := \\frac{y}{z}, \\qquad v := \\frac{x}{z}, \\qquad u^2 + v^2 = 1 \\quad (u, v \\in \\mathbb{Q}_{>0})'],
            note: 'Every primitive Pythagorean triple (with $x$ even and $y, z$ odd) corresponds bijectively to a rational point $(u, v)$ in the first quadrant of the unit circle.',
            tag: 'stereo-circ',
            chips: [{ text: 'u² + v² = 1 over ℚ', tone: 'blue', tag: 'stereo-circ' }],
          },
          {
            label: '2. Intersect with line v = m(u + 1) of rational slope m = t/s',
            whyMove:
              'Anchor a line through the known rational point $(-1, 0)$ on the circle with slope $m = v/(u + 1)$: because $u = -1$ is one root of the intersection quadratic, canceling $(u + 1)$ leaves a linear formula for $(u, v)$ in terms of $m$.',
            lines: [
              {
                math: 'v = m(u + 1) \\;\\left(m = \\frac{v}{u + 1} \\in \\mathbb{Q} \\cap (0, 1)\\right) \\implies u^2 + m^2(u + 1)^2 = 1',
                reason: 'Every first-quadrant rational point $(u, v)$ on the unit circle determines a unique rational slope $m \\in (0, 1)$ from $(-1, 0)$.',
              },
              {
                math: '(u + 1)\\bigl((1 + m^2)u + (m^2 - 1)\\bigr) = 0 \\xrightarrow{u \\neq -1} u = \\frac{1 - m^2}{1 + m^2}, \\qquad v = m(u + 1) = \\frac{2m}{1 + m^2}',
                reason: 'Dividing out the anchor factor $u + 1 \\neq 0$ expresses both circle coordinates explicitly as rational functions of $m$.',
                highlight: true,
              },
            ],
            math: ['u^2 + m^2(u + 1)^2 = 1 \\implies (1 + m^2)u + (m^2 - 1) = 0 \\implies (u, v) = \\left(\\frac{1 - m^2}{1 + m^2},\\; \\frac{2m}{1 + m^2}\\right)'],
            note: 'Factoring out the known root $u = -1$ leaves a linear equation in $u$, recovering rational coordinates for every slope $m = t/s \\in (0, 1)$.',
            isKeyManipulation: true,
            tag: 'stereo-line',
            chips: [{ text: 'Slope m = t/s ∈ (0, 1)', tone: 'green', tag: 'stereo-line' }],
          },
          {
            label: '3. Clear denominators with gcd(s, t) = 1 and opposite parity',
            whyMove:
              'Write the slope in lowest terms as $m = t/s$ with $s > t \\ge 1$ and $\\gcd(s, t) = 1$, then check the greatest common divisor of numerator and denominator to recover the exact opposite-parity condition.',
            lines: [
              {
                math: 'm = \\frac{t}{s} \\; (s > t \\ge 1,\\; \\gcd(s, t) = 1) \\implies (u, v) = \\left(\\frac{s^2 - t^2}{s^2 + t^2},\\; \\frac{2st}{s^2 + t^2}\\right)',
                reason: 'Clearing denominators by $s^2$ turns the stereographic formulas into integer ratios sharing denominator $s^2 + t^2$.',
              },
              {
                math: 'd := \\gcd(s^2 - t^2,\\; s^2 + t^2) \\implies d \\mid 2s^2,\\; d \\mid 2t^2 \\xrightarrow{\\gcd(s, t) = 1} d \\mid 2',
                reason: 'Any common divisor $d$ of $s^2 - t^2$ and $s^2 + t^2$ divides both their sum $2s^2$ and difference $2t^2$, so $\\gcd(s, t) = 1$ forces $d \\mid 2$.',
              },
              {
                math: 'd = 1 \\iff s \\not\\equiv t \\pmod{2}',
                reason: 'If $s$ and $t$ were both odd, canceling $d = 2$ would make $x = st$ odd and $y = (s^2 - t^2)/2$ even, violating $x$ even and $y$ odd; hence $d = 1$ requires opposite parity.',
              },
              {
                math: '(x, y, z) = (2st,\\; s^2 - t^2,\\; s^2 + t^2) \\qquad \\bigl(s > t \\ge 1,\\; \\gcd(s, t) = 1,\\; s \\not\\equiv t \\pmod{2}\\bigr)',
                reason: 'With opposite parity, the fractions are already in lowest terms, recovering the exact bijection of Theorem 11.7.',
                highlight: true,
              },
            ],
            math: ['(u, v) = \\left(\\frac{s^2 - t^2}{s^2 + t^2},\\; \\frac{2st}{s^2 + t^2}\\right) \\implies (x, y, z) = (2st,\\; s^2 - t^2,\\; s^2 + t^2)'],
            note: 'Since $\\gcd(s, t) = 1$, any common prime of $s^2 - t^2$ and $s^2 + t^2$ must equal $2$. If $s$ and $t$ were both odd, dividing out $2$ would make $x = st$ odd and $y = (s^2 - t^2)/2$ even, violating $x$ even and $y$ odd; hence $s \\not\\equiv t \\pmod{2}$ and the fraction is already reduced.',
            tag: 'stereo-done',
            chips: [{ text: 'Lowest terms ⇔ s ≢ t (mod 2)', tone: 'gold', tag: 'stereo-done' }],
          },
        ],
      },
      {
        title: 'Proof 3 · Gaussian Integer Unique Factorization in ℤ[i]',
        summary: 'Factor x² + y² = (y + ix)(y − ix) = z² in the UFD ℤ[i], prove the conjugate factors are coprime, and read off y + ix = ±(s + it)².',
        steps: [
          {
            label: '1. Factor x² + y² = (y + ix)(y − ix) = z² in ℤ[i]',
            whyMove:
              'Lift $x^2 + y^2 = z^2$ into the Gaussian integers $\\mathbb{Z}[i]$, where a sum of two squares factors as a conjugate product $(y + ix)(y - ix) = z^2$ inside a unique factorization domain.',
            lines: [
              {
                math: 'y^2 + x^2 = (y + ix)(y - ix) = z^2 \\quad \\text{in } \\mathbb{Z}[i] \\qquad \\bigl(N(a + ib) = a^2 + b^2,\\; \\mathbb{Z}[i]^\\times = \\{\\pm 1, \\pm i\\}\\bigr)',
                reason: 'In the Euclidean domain $\\mathbb{Z}[i]$, unique factorization holds up to the four units $\\{\\pm 1, \\pm i\\}$ and the norm is multiplicative.',
                highlight: true,
              },
              {
                math: 'x \\text{ even},\\quad y, z \\text{ odd},\\quad \\gcd(x, y) = 1 \\implies N(y + ix) = N(y - ix) = z^2 \\text{ is odd}',
                reason: 'Primitivity and parity from Definition 11.5 fix $z$ odd, which will rule out the only ramified prime $1 + i$ dividing $2$.',
              },
            ],
            math: [
              '(y + ix)(y - ix) = y^2 + x^2 = z^2 \\quad \\text{in } \\mathbb{Z}[i] \\qquad (x \\text{ even},\\; y, z \\text{ odd},\\; \\gcd(x, y) = 1)',
            ],
            note: 'View the primitive Pythagorean equation inside the Gaussian integers $\\mathbb{Z}[i]$, which is a Euclidean domain and hence a unique factorization domain (UFD) with unit group $\\{\\pm 1, \\pm i\\}$.',
            tag: 'gauss-fac',
            chips: [{ text: '(y + ix)(y − ix) = z² in ℤ[i]', tone: 'blue', tag: 'gauss-fac' }],
          },
          {
            label: '2. Prove Coprimality of y + ix and y − ix in ℤ[i]',
            whyMove:
              'Before extracting Gaussian squares from $(y + ix)(y - ix) = z^2$, verify that the conjugate factors share no Gaussian prime $\\pi$, by taking their sum and difference and bounding $N(\\pi)$.',
            lines: [
              {
                math: '\\pi \\mid (y + ix) \\text{ and } \\pi \\mid (y - ix) \\implies \\pi \\mid 2y,\\; \\pi \\mid (-i)(2ix) = 2x',
                reason: 'Adding and subtracting the conjugate factors isolates $2y$ and $2x$ as multiples of any common Gaussian prime $\\pi$.',
              },
              {
                math: '\\exists\\, m, n \\in \\mathbb{Z} : mx + ny = 1 \\implies \\pi \\mid (2mx + 2ny) = 2 \\implies N(\\pi) \\mid N(2) = 4',
                reason: 'Bézout’s identity for $\\gcd(x, y) = 1$ forces $\\pi \\mid 2$, so its integer norm $N(\\pi) > 1$ must be divisible by $2$.',
              },
              {
                math: '2 \\mid N(\\pi) \\mid N(y + ix) = z^2 \\; (\\bot \\text{ since } z \\text{ is odd}) \\implies \\gcd_{\\mathbb{Z}[i]}(y + ix,\\; y - ix) = 1',
                reason: 'Because $z$ is odd, $2$ cannot divide $z^2$, proving that $y + ix$ and $y - ix$ are coprime in $\\mathbb{Z}[i]$.',
                highlight: true,
              },
            ],
            math: [
              '\\pi \\mid (y + ix) \\text{ and } \\pi \\mid (y - ix) \\implies \\pi \\mid 2y,\\; \\pi \\mid 2ix \\xrightarrow{\\gcd(x, y) = 1} \\pi \\mid 2',
              'N(\\pi) \\mid N(2) = 4 \\implies 2 \\mid N(\\pi) \\mid N(y + ix) = z^2 \\; (\\bot \\text{ since } z \\text{ is odd})',
            ],
            note: 'Any common Gaussian prime $\\pi$ of $y + ix$ and $y - ix$ divides $2y$ and $(-i)(2ix) = 2x$. Since $mx + ny = 1$ for integers $m, n$, this gives $\\pi \\mid 2$, so $2 \\mid N(\\pi) \\mid z^2$, contradicting that $z$ is odd. Thus $y + ix$ and $y - ix$ are coprime in $\\mathbb{Z}[i]$.',
            isKeyManipulation: true,
            tag: 'gauss-coprime',
            chips: [{ text: 'gcd(y + ix, y − ix) = 1 in ℤ[i]', tone: 'green', tag: 'gauss-coprime' }],
          },
          {
            label: '3. Extract a Gaussian Square and Read Off (2st, s² − t², s² + t²)',
            whyMove:
              'Apply unique factorization in $\\mathbb{Z}[i]$ to the coprime product $(y + ix)(y - ix) = z^2$ to write $y + ix = u(a + ib)^2$, then pin down the unit $u \\in \\{\\pm 1, \\pm i\\}$ from the parities of $x$ and $y$.',
            lines: [
              {
                math: '\\gcd_{\\mathbb{Z}[i]}(y + ix,\\; y - ix) = 1 \\text{ and } (y + ix)(y - ix) = z^2 \\implies y + ix = u(a + ib)^2 \\quad \\bigl(u \\in \\{\\pm 1, \\pm i\\}\\bigr)',
                reason: 'Every Gaussian prime divides at most one conjugate factor, so its exponent in $y + ix$ is even, leaving a square times a unit $u$.',
              },
              {
                math: '(a + ib)^2 = (a^2 - b^2) + i(2ab), \\qquad z = N(a + ib) = a^2 + b^2 \\text{ odd} \\implies a \\not\\equiv b \\pmod{2},\\; \\gcd(a, b) = 1',
                reason: 'Since $z = a^2 + b^2$ is odd, $a$ and $b$ have opposite parity, making $a^2 - b^2$ odd and $2ab$ even; any common divisor of $a, b$ would divide $\\gcd(x, y) = 1$.',
              },
              {
                math: 'y \\text{ odd},\\; x \\text{ even} \\implies u = \\pm 1 \\implies (x, y, z) = (2st,\\; s^2 - t^2,\\; s^2 + t^2) \\quad (s > t \\ge 1,\\; s \\not\\equiv t \\pmod{2})',
                reason: 'Multiplying by $\\pm i$ swaps real and imaginary parities and fails, forcing $u = \\pm 1$ and giving $(s, t) = (|a|, |b|)$ or $(|b|, |a|)$ with $s > t \\ge 1$.',
                highlight: true,
              },
            ],
            math: [
              'y + ix = u(a + ib)^2 = u\\bigl((a^2 - b^2) + i(2ab)\\bigr) \\qquad (u \\in \\{\\pm 1, \\pm i\\},\\; \\gcd(a, b) = 1)',
              'y \\text{ odd},\\; x \\text{ even} \\implies u = \\pm 1 \\implies x = 2st,\\; y = s^2 - t^2,\\; z = s^2 + t^2 \\; (s > t \\ge 1,\\; s \\not\\equiv t \\pmod{2})',
            ],
            note: 'Because $\\mathbb{Z}[i]$ is a UFD and $(y + ix)(y - ix) = z^2$ has coprime factors, we obtain $y + ix = u(a + ib)^2$ for some unit $u \\in \\{\\pm 1, \\pm i\\}$. Since $z = a^2 + b^2$ is odd, $a$ and $b$ have opposite parity, so $a^2 - b^2$ is odd and $2ab$ is even.\n\nMultiplying by $\\pm i$ would swap the real and imaginary parts and break the parities of $y$ and $x$, forcing $u = \\pm 1$. Setting $(s, t) = (|a|, |b|)$ or $(|b|, |a|)$ so $s > t \\ge 1$ then recovers $(2st, s^2 - t^2, s^2 + t^2)$.',
            isKeyManipulation: true,
            tag: 'gauss-sq',
            chips: [{ text: 'y + ix = ±(a + ib)²', tone: 'gold', tag: 'gauss-sq' }],
          },
        ],
      },
    ],
    takeaway:
      'All Pythagorean triples (primitive or scaled) are given by $d(2st, s^2 - t^2, s^2 + t^2)$ with $d \\ge 1$, $s > t \\ge 1$, $\\gcd(s, t) = 1$, and $s \\not\\equiv t \\pmod{2}$.',
    pitfall:
      'Do not omit the opposite-parity constraint $s \\not\\equiv t \\pmod{2}$: coprime odd parameters such as $(s, t) = (3, 1)$ produce $(6, 8, 10)$, which has $\\gcd = 2$ and is not primitive. Equally, do not forget the scaling factor $d \\ge 1$ when a problem asks for all Pythagorean triples rather than only primitive ones.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 11 · Play 4A Core Lemma',
    priority: 'essential',
    page: 404,
    statement:
      'In **every** Pythagorean triple $(x, y, z)$ (primitive or not):\n(a) $3 \\mid xy$ (and if $3 \\mid z$, then in fact $3 \\mid x$ and $3 \\mid y$).\n(b) $4 \\mid xy$.\n(c) $5 \\mid xyz$.\nConsequently, $60 \\mid xyz$ for every Pythagorean triple $(x, y, z)$.',
    keyIdea:
      'Check small quadratic residue sets modulo $3$ ($\\{0, 1\\}$) and modulo $5$ ($\\{0, 1, 4\\}$), and use opposite parity of $(s, t)$ to get $4 \\mid 2st$. Since $3, 4, 5$ are pairwise coprime, multiplying the three divisibilities forces $60 \\mid xyz$.',
    steps: [
      {
        label: '1. Divisibility by 3 (and Rescaling When 3 | z)',
        math: [
          '(x, y, z) = d(x_0, y_0, z_0) \\; ((x_0, y_0, z_0) \\text{ primitive}); \\qquad x^2, y^2, x_0^2, y_0^2 \\equiv 0 \\text{ or } 1 \\pmod{3}',
          '3 \\nmid x_0, y_0 \\implies z_0^2 \\equiv 1 + 1 = 2 \\pmod{3} \\; (\\bot); \\qquad 3 \\mid z \\implies x^2 + y^2 \\equiv 0 \\pmod{3} \\implies 3 \\mid x,\\; 3 \\mid y',
        ],
        note: 'Write $(x, y, z) = d(x_0, y_0, z_0)$ with $(x_0, y_0, z_0)$ primitive. Since $2$ is not a square mod $3$, we get $3 \\mid x_0 y_0$ (so $3 \\mid xy$), and if $3 \\mid z$ then $3 \\mid x$ and $3 \\mid y$ (hence $3 \\mid d$, used in ISI 2016 Model UGA Q15, L2.11).',
        isKeyManipulation: true,
        tag: 'lem-11.8-mod3',
        chips: [{ text: '3 | xy; 3 | z ⇒ 3 | x, y', tone: 'blue' }],
      },
      {
        label: '2. Divisibility by 4 via Opposite Parity of (s, t)',
        math: [
          'x_0 = 2st,\\; y_0 = s^2 - t^2,\\; z_0 = s^2 + t^2 \\; (s \\not\\equiv t \\pmod{2}) \\implies 2 \\mid st \\implies 4 \\mid 2st = x_0 \\implies 4 \\mid x_0 y_0',
        ],
        note: 'By Theorem 11.7, one of $s, t$ is even, so the even primitive leg $x_0 = 2st$ is divisible by $4$, which yields $4 \\mid xy$ for every triple.',
        tag: 'lem-11.8-mod4',
        chips: [{ text: '4 | 2st ⇒ 4 | xy', tone: 'violet' }],
      },
      {
        label: '3. Divisibility by 5 and Combined Factor 60 | xyz',
        math: [
          '5 \\nmid x_0, y_0 \\implies x_0^2, y_0^2 \\equiv 1 \\text{ or } 4 \\pmod{5} \\implies x_0^2 + y_0^2 \\equiv 0, 2, \\text{ or } 3 \\pmod{5}',
          'z_0^2 \\bmod 5 \\in \\{0, 1, 4\\} \\implies z_0^2 \\equiv 0 \\pmod{5} \\implies 5 \\mid z_0',
          '\\gcd(3, 4, 5) = 1 \\implies 3 \\cdot 4 \\cdot 5 = 60 \\mid x_0 y_0 z_0 \\mid d^3 x_0 y_0 z_0 = xyz',
        ],
        note: 'Because $2$ and $3$ are non-squares modulo $5$, assuming $5 \\nmid x_0 y_0$ forces $x_0^2 + y_0^2 \\equiv 1 + 4 \\equiv 0 \\pmod{5}$, hence $5 \\mid z_0$. Combining $3, 4, 5$ yields $60 \\mid xyz$, sharp at $(3, 4, 5)$.',
        isKeyManipulation: true,
        tag: 'lem-11.8-60',
        chips: [
          { text: '5 | xyz', tone: 'green' },
          { text: '60 | xyz (sharp at 3·4·5)', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'Every Pythagorean triple satisfies $3 \\mid xy$, $4 \\mid xy$, $5 \\mid xyz$, and $60 \\mid xyz$; moreover, $3 \\mid z$ implies $3$ divides all three entries, so $3^4 \\mid xyz$ (since $(x/3, y/3, z/3)$ is again a Pythagorean triple, supplying a fourth factor of $3$ by part (a)).',
    pitfall:
      'Do not claim that $5$ must divide a leg: in $(3, 4, 5)$, $5$ divides only the hypotenuse $z$, whereas $3$ and $4$ always divide $xy$. Also note that in a primitive triple, $3 \\mid z$ is impossible because it forces $3 \\mid x$ and $3 \\mid y$.',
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
      'Strengthening the target from $w^4$ to $z^2$ lets the descent close onto itself. Pick a positive solution $(x_0, y_0, z_0)$ minimizing $z_0$ (forcing primitivity), apply Theorem 11.7 twice (first to $(x_0^2, y_0^2, z_0)$ and then to $(t, y_0, s)$), and extract a smaller solution $x_1^4 + y_1^4 = z_1^2$ with $1 \\le z_1 < z_0$.',
    whyItWorks:
      'Proving the stronger claim $x^4 + y^4 = z^2$ works because two applications of Euclid’s Pythagorean parametrization map any solution $(x_0, y_0, z_0)$ to a strictly smaller positive solution $(x_1, y_1, z_1)$ of the same equation, contradicting Well-Ordering on $z_0$.',
    steps: [
      {
        label: '1. Minimal Solution Forces Primitivity',
        whyMove:
          'Strengthen $x^4 + y^4 = w^4$ to $x^4 + y^4 = z^2$ so the descent closes back onto the same equation, then pick a positive solution minimizing $z_0$ to force primitivity of the outer Pythagorean triple $(x_0^2, y_0^2, z_0)$.',
        lines: [
          {
            math: '(x_0, y_0, z_0) \\in (\\mathbb{Z}_{>0})^3 \\text{ minimizes } z_0 \\text{ among solutions to } x^4 + y^4 = z^2',
            reason: 'By the Well-Ordering Principle, any nonempty set of positive solutions contains one with smallest positive $z_0$.',
          },
          {
            math: 'd := \\gcd(x_0, y_0) > 1 \\implies d^4 \\mid z_0^2 \\implies d^2 \\mid z_0',
            reason: 'If $d = \\gcd(x_0, y_0)$ exceeded $1$, then $d^4$ would divide $x_0^4 + y_0^4 = z_0^2$, forcing $d^2 \\mid z_0$.',
          },
          {
            math: '\\left(\\frac{x_0}{d}\\right)^4 + \\left(\\frac{y_0}{d}\\right)^4 = \\left(\\frac{z_0}{d^2}\\right)^2, \\qquad \\frac{z_0}{d^2} < z_0 \\; (\\bot)',
            reason: 'Dividing out $d^4$ yields a positive solution with strictly smaller $z$-coordinate, contradicting minimality and forcing $\\gcd(x_0, y_0) = 1$.',
            highlight: true,
          },
          {
            math: '(x_0^2, y_0^2, z_0) \\text{ primitive PPT}, \\qquad 2 \\mid x_0,\\; 2 \\nmid y_0,\\; 2 \\nmid z_0',
            reason: 'Definition 11.5 rules out two odd legs modulo $4$, so one leg of the primitive Pythagorean triple $(x_0^2, y_0^2, z_0)$ is even; by symmetry take $2 \\mid x_0$.',
          },
        ],
        math: [
          'd := \\gcd(x_0, y_0) > 1 \\implies d^2 \\mid z_0 \\implies \\left(\\frac{x_0}{d},\\; \\frac{y_0}{d},\\; \\frac{z_0}{d^2}\\right) \\text{ solves } x^4 + y^4 = z^2 \\text{ with } \\frac{z_0}{d^2} < z_0 \\; (\\bot)',
        ],
        note: 'By Well-Ordering, choose $(x_0, y_0, z_0) \\in (\\mathbb{Z}_{>0})^3$ minimizing $z_0$. Minimality forces $\\gcd(x_0, y_0) = 1$, so $(x_0^2, y_0^2, z_0)$ is a primitive Pythagorean triple. By symmetry between $x_0$ and $y_0$, assume $x_0$ is even.',
        tag: 'outer',
        chips: [{ text: 'Minimize $z_0 \\Rightarrow$ primitive outer triple', tone: 'blue', tag: 'outer' }],
      },
      {
        label: '2. First Pythagorean Parametrization & Parity of s, t',
        whyMove:
          'Parametrize the outer primitive triple $(x_0^2, y_0^2, z_0)$ by Theorem 11.7, use $y_0^2 = s^2 - t^2 \\equiv 1 \\pmod{4}$ to pin down the parities of $s$ and $t$, and apply Lemma 11.6 to $x_0^2 = 2st$.',
        lines: [
          {
            math: 'x_0^2 = 2st, \\qquad y_0^2 = s^2 - t^2, \\qquad z_0 = s^2 + t^2 \\qquad \\bigl(s > t \\ge 1,\\; \\gcd(s, t) = 1,\\; s \\not\\equiv t \\pmod{2}\\bigr)',
            reason: 'Theorem 11.7 parametrizes the primitive triple $(x_0^2, y_0^2, z_0)$ with $x_0^2$ as the even leg.',
          },
          {
            math: 's \\text{ even},\\; t \\text{ odd} \\implies y_0^2 = s^2 - t^2 \\equiv 0 - 1 \\equiv 3 \\pmod{4} \\; (\\bot) \\implies s \\text{ odd},\\; 2 \\mid t',
            reason: 'Since odd squares are $1 \\pmod{4}$, $s$ must be odd and $t$ must be even, placing the factor of $2$ inside $t$.',
          },
          {
            math: '\\left(\\frac{x_0}{2}\\right)^2 = s \\cdot \\frac{t}{2}, \\quad \\gcd\\!\\left(s,\\; \\frac{t}{2}\\right) = 1 \\xRightarrow{\\text{Lem 11.6}} s = z_1^2 \\; (z_1 \\in \\mathbb{Z}_{>0}) \\text{ and } \\frac{t}{2} \\text{ is a positive square}',
            reason: 'Coprimality of $s$ and $t/2$ splits the square $(x_0/2)^2$ into two positive squares: $s = z_1^2$ and $t/2$.',
            highlight: true,
          },
        ],
        math: [
          'x_0^2 = 2st, \\qquad y_0^2 = s^2 - t^2, \\qquad z_0 = s^2 + t^2 \\qquad (s > t \\ge 1,\\; \\gcd(s, t) = 1)',
        ],
        note: 'If $s$ were even and $t$ odd, then $y_0^2 = s^2 - t^2 \\equiv 3 \\pmod{4}$, which is impossible. Thus $s$ is odd and $t$ is even, so $(x_0/2)^2 = s(t/2)$ with $\\gcd(s, t/2) = 1$ makes $s = z_1^2$ ($z_1 \\in \\mathbb{Z}_{>0}$) and $t/2$ a positive square by Lemma 11.6.',
        isKeyManipulation: true,
        tag: 'ppt1',
        chips: [
          { text: '$s$ odd, $t$ even', tone: 'violet', tag: 'ppt1' },
          { text: '$s = z_1^2$, $t/2$ is a square', tone: 'green', tag: 'gates' },
        ],
      },
      {
        label: '3. Second Pythagorean Parametrization on t² + y₀² = s²',
        whyMove:
          'Rearrange $y_0^2 = s^2 - t^2$ into a second primitive Pythagorean equation $t^2 + y_0^2 = s^2$ with even leg $t$, parametrize it by Theorem 11.7 again, and split the square $t/2 = uv$ via Lemma 11.6.',
        lines: [
          {
            math: 't^2 + y_0^2 = s^2,\\quad \\gcd(t, s) = 1,\\quad 2 \\mid t \\xRightarrow{\\text{Thm 11.7}} t = 2uv, \\quad y_0 = u^2 - v^2, \\quad s = u^2 + v^2',
            reason: 'Since $t$ is even and coprime to $s$, $(t, y_0, s)$ is a second primitive triple with $u > v \\ge 1$ and $\\gcd(u, v) = 1$.',
          },
          {
            math: 'u v = \\frac{t}{2} \\text{ is a positive square}, \\quad \\gcd(u, v) = 1 \\xRightarrow{\\text{Lem 11.6}} u = x_1^2, \\quad v = y_1^2 \\quad (x_1, y_1 \\in \\mathbb{Z}_{>0})',
            reason: 'Because $t/2$ is a positive square and $\\gcd(u, v) = 1$, Lemma 11.6 forces both $u$ and $v$ to be positive squares.',
            highlight: true,
          },
        ],
        math: [
          't^2 + y_0^2 = s^2 \\implies t = 2uv, \\qquad y_0 = u^2 - v^2, \\qquad s = u^2 + v^2 \\qquad (\\gcd(u, v) = 1)',
        ],
        note: 'Rewriting $y_0^2 = s^2 - t^2$ as $t^2 + y_0^2 = s^2$ promotes the outer parameter $s$ into the hypotenuse of an inner primitive right triangle. Applying Euclid’s formula once more splits $t/2$ into the coprime product $uv$, locking $u = x_1^2$ and $v = y_1^2$ as positive integer squares.',
        isKeyManipulation: true,
        tag: 'ppt2',
        chips: [
          { text: 'Inner PPT: $t^2 + y_0^2 = s^2$', tone: 'blue', tag: 'ppt2' },
          { text: '$uv = t/2$ square $\\Rightarrow u = x_1^2,\\; v = y_1^2$', tone: 'gold', tag: 'gates' },
        ],
      },
      {
        label: '4. Strict Descent Contradiction z₁ < z₀',
        whyMove:
          'Substitute $u = x_1^2$, $v = y_1^2$, and $s = z_1^2$ back into $u^2 + v^2 = s$ to recover the original equation $x_1^4 + y_1^4 = z_1^2$, then verify both $z_1 \\ge 1$ and $z_1 < z_0$ to trigger the Well-Ordering contradiction.',
        lines: [
          {
            math: 'x_1^4 + y_1^4 = u^2 + v^2 = s = z_1^2 \\qquad \\bigl(x_1, y_1, z_1 \\in \\mathbb{Z}_{>0}\\bigr)',
            reason: 'Every factor stayed positive at each square extraction, producing a genuine positive solution $(x_1, y_1, z_1)$ to $x^4 + y^4 = z^2$.',
          },
          {
            math: '1 \\le z_1 \\le z_1^4 = s^2 < s^2 + t^2 = z_0 \\quad (\\bot \\text{ to minimality of } z_0)',
            reason: 'Because $t \\ge 1$, $z_1$ is strictly smaller than $z_0$, contradicting minimality and proving $x^4 + y^4 = z^2$ has no positive solutions.',
            highlight: true,
          },
          {
            math: 'x^4 + y^4 = w^4 \\implies x^4 + y^4 = (w^2)^2 \\; (\\text{set } z = w^2) \\implies \\text{no solutions in } (\\mathbb{Z}_{>0})^3',
            reason: 'Any positive solution to $x^4 + y^4 = w^4$ gives a solution to $x^4 + y^4 = z^2$ with $z = w^2$, settling Fermat’s Last Theorem for exponent $4$.',
          },
        ],
        math: [
          'x_1^4 + y_1^4 = u^2 + v^2 = s = z_1^2, \\qquad z_0 = s^2 + t^2 = z_1^4 + t^2 > z_1^4 \\ge z_1 \\ge 1 \\; (\\bot)',
        ],
        note: 'Since $x_1, y_1, z_1 \\ge 1$ and $t \\ge 1$, this constructs a strictly positive solution $(x_1, y_1, z_1)$ with $1 \\le z_1 < z_0$, contradicting minimality of $z_0$. Setting $z = w^2$ then rules out $x^4 + y^4 = w^4$ directly.',
        isKeyManipulation: true,
        tag: 'descent',
        chips: [
          { text: '$1 \\le z_1 < z_0$ ($\\bot$)', tone: 'red', tag: 'descent' },
          { text: 'Proves FLT (exponent $4$)', tone: 'gold', tag: 'descent' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Companion Descent · Right-Triangle Area Theorem (a⁴ − b⁴ = c² ⇒ FLT n = 4)',
        summary: 'Give an alternative descent proving no integer right triangle has square area (a⁴ − b⁴ = c²), which yields the FLT n = 4 corollary w⁴ + y⁴ = x⁴ (though not the stronger x⁴ + y⁴ = z²).',
        steps: [
          {
            label: '1. Reduce a minimal square-area right triangle to a⁴ − b⁴ = c²',
            whyMove:
              'Start from an integer right triangle $(X, Y, Z)$ of square area minimizing hypotenuse $Z$: dividing out $d = \\gcd(X, Y, Z)$ divides the area by $d^2$, so the minimal triangle is primitive and Lemma 11.6 converts $\\operatorname{Area} = st(s^2 - t^2) = w^2$ into $a^4 - b^4 = c^2$.',
            lines: [
              {
                math: '(X, Y, Z) = d(X_0, Y_0, Z_0),\\; \\frac{1}{2}XY = W^2 \\implies \\frac{1}{2}X_0 Y_0 = \\left(\\frac{W}{d}\\right)^2 \\implies d = 1',
                reason: 'Scaling down by $d > 1$ produces a smaller square-area right triangle, so minimality of $Z$ forces primitivity.',
              },
              {
                math: '(X, Y, Z) = (2st,\\; s^2 - t^2,\\; s^2 + t^2) \\implies \\operatorname{Area} = st(s^2 - t^2) = w^2 \\quad \\bigl(\\gcd(s, t) = 1,\\; s \\not\\equiv t \\pmod{2}\\bigr)',
                reason: 'The three factors $s$, $t$, and $s^2 - t^2$ are pairwise coprime positive integers whose product is a square.',
              },
              {
                math: '\\text{Lem 11.6} \\implies s = a^2,\\; t = b^2,\\; s^2 - t^2 = c^2 \\implies a^4 - b^4 = c^2 \\quad \\bigl(\\gcd(a, b) = 1,\\; a \\not\\equiv b \\pmod{2}\\bigr)',
                reason: 'Extracting squares from all three pairwise coprime factors converts the triangle into a primitive solution of $a^4 - b^4 = c^2$.',
                highlight: true,
              },
            ],
            math: [
              '\\text{Primitive } (2st, s^2 - t^2, s^2 + t^2):\\; \\text{Area} = st(s^2 - t^2) = w^2 \\; (\\gcd(s,t)=1,\\; s \\not\\equiv t \\pmod{2})',
              '\\implies s = a^2,\\; t = b^2,\\; s^2 - t^2 = c^2 \\implies a^4 - b^4 = c^2 \\quad (\\gcd(a,b)=1,\\; a \\not\\equiv b \\pmod{2})',
            ],
            note: 'Choose an integer right triangle $(X, Y, Z)$ of square area minimizing hypotenuse $Z$: dividing out $d = \\gcd(X, Y, Z)$ divides the area by $d^2$, so the minimal triangle is primitive. Since $s, t, s^2 - t^2$ are pairwise coprime, Lemma 11.6 makes each a square, yielding $a^4 - b^4 = c^2$.',
            isKeyManipulation: true,
            tag: 'area-link',
            chips: [{ text: 'Area = w² ⇒ a⁴ − b⁴ = c²', tone: 'blue', tag: 'area-link' }],
          },
          {
            label: '2. Factor a⁴ − b⁴ = (a² − b²)(a² + b²) = c²',
            whyMove:
              'Factor $a^4 - b^4 = (a^2 - b^2)(a^2 + b^2) = c^2$ and check coprimality of the two odd factors so Lemma 11.6 splits them into odd squares $u^2$ and $v^2$, letting us isolate $2a^2$ and $2b^2$.',
            lines: [
              {
                math: 'a \\not\\equiv b \\pmod{2},\\; \\gcd(a, b) = 1 \\implies \\gcd(a^2 - b^2,\\; a^2 + b^2) = 1 \\xRightarrow{\\text{Lem 11.6}} a^2 - b^2 = u^2,\\; a^2 + b^2 = v^2',
                reason: 'Both factors are odd and any common prime divides $2a^2$ and $2b^2$, hence $1$; thus both are odd squares with $v > u \\ge 1$.',
              },
              {
                math: '2a^2 = v^2 + u^2, \\qquad 2b^2 = v^2 - u^2; \\qquad a^2 - b^2 = u^2 \\equiv 1 \\pmod{4} \\implies a \\text{ odd},\\; b \\text{ even}',
                reason: 'Adding and subtracting separates $2a^2$ and $2b^2$, while checking $a^2 - b^2 \\equiv 1 \\pmod{4}$ pins down $a$ odd and $b$ even.',
                highlight: true,
              },
            ],
            math: [
              '\\gcd(a^2 - b^2, a^2 + b^2) = 1 \\implies a^2 - b^2 = u^2,\\; a^2 + b^2 = v^2 \\quad (u, v \\text{ odd},\\; v > u \\ge 1)',
              '2a^2 = v^2 + u^2, \\qquad 2b^2 = v^2 - u^2 \\;\\text{ (with } a \\text{ odd, } b \\text{ even since } a^2 - b^2 = u^2 \\equiv 1 \\pmod{4}\\text{)}',
            ],
            note: 'Adding and subtracting yields $2a^2 = v^2 + u^2$ and $2b^2 = v^2 - u^2$. Since $a \\not\\equiv b \\pmod{2}$ and $a^2 - b^2 = u^2 \\equiv 1 \\pmod{4}$, we must have $a$ odd and $b$ even.',
            isKeyManipulation: true,
            tag: 'area-fac',
            chips: [{ text: '2a² = v² + u², b²/2 = ef', tone: 'green', tag: 'area-fac' }],
          },
          {
            label: '3. Descend to a strictly smaller square-area right triangle',
            whyMove:
              'Form the positive integers $e = (v + u)/2$ and $f = (v - u)/2$ from the two odd numbers $u, v$ to build a strictly smaller right triangle $(e, f, a)$ with square area $(b/2)^2$, then connect $w^4 + y^4 = x^4$ to a square-area triangle.',
            lines: [
              {
                math: 'e := \\frac{v + u}{2},\\; f := \\frac{v - u}{2} \\in \\mathbb{Z}_{>0} \\implies e^2 + f^2 = \\frac{v^2 + u^2}{2} = a^2, \\qquad \\frac{1}{2}ef = \\frac{v^2 - u^2}{8} = \\left(\\frac{b}{2}\\right)^2',
                reason: 'Since $u, v$ are odd with $v > u$ and $b$ is even, $(e, f, a)$ is an integer right triangle with square area $(b/2)^2$.',
              },
              {
                math: '1 \\le a < a^4 + b^4 = s^2 + t^2 = Z \\; (\\bot \\text{ to minimality of } Z) \\implies \\text{no integer right } \\triangle \\text{ has square area}',
                reason: 'The new hypotenuse $a$ is strictly smaller than $Z = s^2 + t^2$, closing the infinite descent.',
                highlight: true,
              },
              {
                math: 'w^4 + y^4 = x^4 \\implies \\triangle(x^4 - y^4,\\; 2x^2 y^2,\\; x^4 + y^4) \\text{ has } \\operatorname{Area} = x^2 y^2(x^4 - y^4) = (xyw^2)^2 \\; (\\bot)',
                reason: 'Any positive solution to $w^4 + y^4 = x^4$ would construct a forbidden square-area right triangle, proving FLT for $n = 4$.',
              },
            ],
            math: [
              'e := \\frac{v + u}{2},\\; f := \\frac{v - u}{2} \\in \\mathbb{Z}_{>0} \\implies e^2 + f^2 = \\frac{v^2 + u^2}{2} = a^2,\\; \\frac{1}{2}ef = \\frac{v^2 - u^2}{8} = \\left(\\frac{b}{2}\\right)^2',
              '1 \\le a < a^4 + b^4 = s^2 + t^2 = Z \\; (\\bot); \\qquad w^4 + y^4 = x^4 \\implies \\triangle(x^4 - y^4,\\; 2x^2 y^2,\\; x^4 + y^4) \\text{ has area } (xyw^2)^2',
            ],
            note: 'Then $(e, f, a)$ is a smaller integer right triangle with square area $(b/2)^2$ and hypotenuse $a < s^2 + t^2 = Z$, contradicting minimality. Hence no integer right triangle has square area, and any solution to $w^4 + y^4 = x^4$ would produce the square-area triangle $(x^4 - y^4, 2x^2 y^2, x^4 + y^4)$, proving FLT for $n = 4$.',
            tag: 'area-desc',
            chips: [{ text: 'No integer right △ has square area', tone: 'gold', tag: 'area-desc' }],
          },
        ],
      },
      {
        title: 'Proof 3 · Direct Difference-of-Squares Descent (No Pythagorean Theorem)',
        summary: 'Bypass Theorem 11.7 by factoring x⁴ = (z + y²)(z − y²) and 4b⁴ = (a² + y)(a² − y) twice with Lemma 11.6 alone.',
        steps: [
          {
            label: '1. Factor x⁴ = (z + y²)(z − y²) and Eliminate One Case mod 4',
            whyMove:
              'Bypass Theorem 11.7 by factoring $x^4 = (z + y^2)(z - y^2)$ directly for a minimal solution with even $x = 2k$, splitting $(z \\pm y^2)/2$ via Lemma 11.6 and eliminating the impossible assignment modulo $4$.',
            lines: [
              {
                math: 'x = 2k \\; (\\gcd(x, y) = 1,\\; y, z \\text{ odd}) \\implies \\left(\\frac{z + y^2}{2}\\right)\\left(\\frac{z - y^2}{2}\\right) = 4k^4, \\qquad \\gcd\\!\\left(\\frac{z + y^2}{2},\\; \\frac{z - y^2}{2}\\right) = 1',
                reason: 'Any common divisor of $(z \\pm y^2)/2$ divides both their sum $z$ and difference $y^2$, hence divides $\\gcd(y, z) = 1$.',
              },
              {
                math: '\\left(\\frac{z + y^2}{2},\\; \\frac{z - y^2}{2}\\right) = (4b^4, a^4) \\implies y^2 + a^4 = 4b^4 \\equiv 0 \\pmod{4} \\; (\\bot \\text{ since } a, y \\text{ odd})',
                reason: 'Placing the even factor $4b^4$ on $(z + y^2)/2$ gives $1 + 1 \\equiv 0 \\pmod{4}$, leaving only the opposite assignment.',
              },
              {
                math: '\\frac{z + y^2}{2} = a^4,\\quad \\frac{z - y^2}{2} = 4b^4 \\implies z = a^4 + 4b^4,\\quad y^2 = a^4 - 4b^4 \\quad (a \\text{ odd},\\; \\gcd(a, b) = 1)',
                reason: 'Lemma 11.6 forces the remaining coprime factors to be $a^4$ and $4b^4$, expressing $z$ and $y^2$ in terms of $a$ and $b$.',
                highlight: true,
              },
            ],
            math: [
              'x = 2k \\implies \\left(\\frac{z + y^2}{2}\\right)\\left(\\frac{z - y^2}{2}\\right) = 4k^4, \\qquad \\gcd\\!\\left(\\frac{z + y^2}{2},\\; \\frac{z - y^2}{2}\\right) = 1',
              '\\frac{z + y^2}{2} = a^4,\\; \\frac{z - y^2}{2} = 4b^4 \\implies z = a^4 + 4b^4,\\; y^2 = a^4 - 4b^4 \\quad (a \\text{ odd},\\; \\gcd(a, b) = 1)',
            ],
            note: 'Choose a positive solution to $x^4 + y^4 = z^2$ minimizing $z$. Minimality forces $\\gcd(x, y) = 1$ with $z$ odd, and by symmetry we may assume $x = 2k$ is even and $y$ is odd. The coprime integers $(z \\pm y^2)/2$ sum to odd $z$ and multiply to $4k^4$.\n\nHence one factor is odd and the other is divisible by $4$. Dividing out $4$ leaves a coprime product equal to $k^4$, so Lemma 11.6 yields $a^4$ and $4b^4$. Putting $4b^4$ on $(z + y^2)/2$ gives $y^2 + a^4 = 4b^4 \\equiv 0 \\pmod{4}$, impossible for odd $y$ and $a$.',
            isKeyManipulation: true,
            tag: 'dos-step1',
            chips: [{ text: 'z = a⁴ + 4b⁴, y² = a⁴ − 4b⁴', tone: 'blue', tag: 'dos-step1' }],
          },
          {
            label: '2. Factor 4b⁴ = (a² + y)(a² − y) Using Lemma 11.6 Again',
            whyMove:
              'Rearrange $y^2 = a^4 - 4b^4$ into $4b^4 = (a^2 + y)(a^2 - y)$, verify coprimality of $(a^2 \\pm y)/2$ from $\\gcd(a, b) = 1$, and invoke Lemma 11.6 a second time to extract fourth powers $u^4$ and $v^4$.',
            lines: [
              {
                math: '4b^4 = a^4 - y^2 = (a^2 + y)(a^2 - y) \\implies \\left(\\frac{a^2 + y}{2}\\right)\\left(\\frac{a^2 - y}{2}\\right) = b^4',
                reason: 'Since $a$ and $y$ are odd with $a^4 > y^2$, both $(a^2 \\pm y)/2$ are positive integers multiplying to $b^4$.',
              },
              {
                math: 'p \\mid a^2,\\; p \\mid y \\implies p \\text{ odd},\\; p \\mid (a^4 - y^2) = 4b^4 \\implies p \\mid \\gcd(a, b) = 1 \\; (\\bot)',
                reason: 'Because $a^2$ and $y$ are coprime, the sum $a^2$ and difference $y$ of $(a^2 \\pm y)/2$ force $\\gcd((a^2 + y)/2,\\; (a^2 - y)/2) = 1$.',
              },
              {
                math: '\\text{Lem 11.6} \\implies \\frac{a^2 + y}{2} = u^4, \\qquad \\frac{a^2 - y}{2} = v^4 \\qquad \\bigl(u, v \\in \\mathbb{Z}_{>0}\\bigr)',
                reason: 'Coprimality splits the fourth-power product $b^4$ directly into two positive fourth powers $u^4$ and $v^4$.',
                highlight: true,
              },
            ],
            math: [
              '4b^4 = a^4 - y^2 = (a^2 + y)(a^2 - y) \\implies \\left(\\frac{a^2 + y}{2}\\right)\\left(\\frac{a^2 - y}{2}\\right) = b^4',
              '\\gcd(a, y) = 1 \\implies \\gcd\\!\\left(\\frac{a^2 + y}{2},\\; \\frac{a^2 - y}{2}\\right) = 1 \\implies \\frac{a^2 + y}{2} = u^4,\\; \\frac{a^2 - y}{2} = v^4',
            ],
            note: 'Since $a^4 = y^2 + 4b^4 > y^2$, both $(a^2 \\pm y)/2$ are positive integers summing to $a^2$ with difference $y$. Any common prime $p$ of $a^2$ and $y$ is odd and divides $a^4 - y^2 = 4b^4$, contradicting $\\gcd(a, b) = 1$; thus Lemma 11.6 splits them into fourth powers $u^4$ and $v^4$.',
            isKeyManipulation: true,
            tag: 'dos-step2',
            chips: [{ text: '(a² ± y)/2 = u⁴, v⁴', tone: 'green', tag: 'dos-step2' }],
          },
          {
            label: '3. Add the Fourth Powers to Descend Directly to u⁴ + v⁴ = a²',
            whyMove:
              'Add the two identities $(a^2 + y)/2 = u^4$ and $(a^2 - y)/2 = v^4$ to eliminate $y$ and recover $u^4 + v^4 = a^2$ with a strictly smaller positive right-hand side $a < z$.',
            lines: [
              {
                math: 'u^4 + v^4 = \\frac{a^2 + y}{2} + \\frac{a^2 - y}{2} = a^2 \\qquad \\bigl(u, v, a \\in \\mathbb{Z}_{>0}\\bigr)',
                reason: 'Summing cancels $y$ cleanly and produces a new positive solution $(u, v, a)$ to the original equation $x^4 + y^4 = z^2$.',
              },
              {
                math: '1 \\le a \\le a^4 < a^4 + 4b^4 = z \\quad (\\bot \\text{ to minimality of } z)',
                reason: 'Since $b \\ge 1$, the new parameter $a$ is strictly smaller than $z$, completing the descent without invoking Theorem 11.7.',
                highlight: true,
              },
            ],
            math: [
              'u^4 + v^4 = \\frac{a^2 + y}{2} + \\frac{a^2 - y}{2} = a^2, \\qquad 1 \\le a \\le a^4 < a^4 + 4b^4 = z \\quad (\\bot)',
            ],
            note: 'Adding the two expressions eliminates $y$ and yields a positive solution $(u, v, a)$ to $u^4 + v^4 = a^2$ with $1 \\le a < z$, contradicting minimality of $z$ without invoking Theorem 11.7.',
            tag: 'dos-step3',
            chips: [{ text: 'u⁴ + v⁴ = a² with a < z (⊥)', tone: 'gold', tag: 'dos-step3' }],
          },
        ],
      },
    ],
    takeaway:
      'Strengthening $x^4 + y^4 = w^4$ to $x^4 + y^4 = z^2$ illustrates a key principle of infinite descent: broaden the claim when needed so the descended variables satisfy the same equation.',
    pitfall:
      'Two gaps commonly break Fermat descent on $x^4 + y^4 = w^4$: trying to descend directly on $w^4$ stalls because the second parametrization yields $x_1^4 + y_1^4 = z_1^2$ (a square, not a fourth power), and omitting the positivity check $z_1 \\ge 1$ alongside $z_1 < z_0$ leaves open the degenerate trivial solution $(0, y_1, z_1)$.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 11 · Play 4B Core Theorem',
    priority: 'essential',
    page: 406,
    bookFigure: 'Fig 11.3 · Fermat Two-Stage Descent vs. p-adic Descent',
    statement:
      'Let $p \\equiv 3 \\pmod{4}$ be a prime. Then the equation $x^2 + y^2 = p z^2$ has **no** nonzero integer solutions (its unique integer solution is $(x, y, z) = (0, 0, 0)$).',
    keyIdea:
      'Because $-1$ is a quadratic non-residue modulo $p \\equiv 3 \\pmod{4}$, the divisibility $p \\mid (x^2 + y^2)$ forces $p \\mid x$ and $p \\mid y$. That shrinks $x^2 + y^2 + z^2$ by $p^2$, or in one line contrasts even $v_p(x^2 + y^2) = 2\\min(v_p(x), v_p(y))$ against odd $v_p(p z^2) = 1 + 2v_p(z)$.',
    steps: [
      {
        label: '1. Modular Split Condition for p ≡ 3 (mod 4)',
        math: [
          'p \\nmid y \\implies (xy^{-1})^2 \\equiv -1 \\pmod{p} \\implies 1 \\equiv (xy^{-1})^{p-1} \\equiv (-1)^{(p-1)/2} = -1 \\pmod{p} \\; (\\bot)',
        ],
        note: 'For $p \\equiv 3 \\pmod{4}$, the exponent $(p - 1)/2$ is odd, so Fermat’s Little Theorem rules out $-1$ as a square modulo $p$. Hence $p \\mid (x^2 + y^2)$ forces both $p \\mid x$ and $p \\mid y$.',
        isKeyManipulation: true,
        tag: 'thm-11.10-lock',
        chips: [{ text: 'p | (x²+y²) ⇒ p | x and p | y', tone: 'blue' }],
      },
      {
        label: '2. Minimal-Norm Descent Shrinks x² + y² + z² by p²',
        math: [
          'x = p x_1,\\; y = p y_1 \\implies p^2(x_1^2 + y_1^2) = p z^2 \\implies p \\mid z^2 \\implies p \\mid z',
          'z = p z_1 \\implies p(x_1^2 + y_1^2) = p^2 z_1^2 \\implies x_1^2 + y_1^2 = p z_1^2',
        ],
        note: 'Taking a nonzero solution minimizing $x^2 + y^2 + z^2 > 0$ produces another nonzero solution $(x_1, y_1, z_1)$ with strictly smaller norm $(x^2 + y^2 + z^2)/p^2$, a contradiction.',
        isKeyManipulation: true,
        tag: 'thm-11.10-desc',
        chips: [{ text: 'Norm shrinks by p² (⊥)', tone: 'red' }],
      },
      {
        label: '3. Direct p-adic Valuation Parity Clash (One-Line Version)',
        math: [
          'z \\neq 0 \\implies v_p(p z^2) = 1 + 2v_p(z) \\text{ (odd)}, \\qquad v_p(x^2 + y^2) = 2\\min\\bigl(v_p(x), v_p(y)\\bigr) \\text{ (even)} \\; (\\bot)',
        ],
        note: 'Factoring out $p^m$ where $m = \\min(v_p(x), v_p(y))$ leaves $p \\nmid (x_0^2 + y_0^2)$, so $v_p(x^2 + y^2) = 2m$ is even while $v_p(p z^2) = 1 + 2v_p(z)$ is odd. Contrast $p = 5 \\equiv 1 \\pmod{4}$, where $1^2 + 2^2 = 5 \\cdot 1^2$ holds.',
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
        summary: 'Factor x² + y² = N(x + iy) in the UFD ℤ[i], where every prime p ≡ 3 (mod 4) stays inert and forces even vₚ.',
        steps: [
          {
            label: '1. Factor x² + y² as a Gaussian norm N(α)',
            whyMove:
              'Rewrite the sum of two squares $x^2 + y^2$ as the Gaussian integer norm $N(x + iy) = (x + iy)(x - iy)$, turning the Diophantine equation into a factorization check inside the UFD $\\mathbb{Z}[i]$.',
            lines: [
              {
                math: '\\alpha := x + iy \\in \\mathbb{Z}[i], \\qquad N(\\alpha) := \\alpha\\overline{\\alpha} = x^2 + y^2 = pz^2',
                reason: 'The quadratic form $x^2 + y^2$ is precisely the multiplicative norm on $\\mathbb{Z}[i]$, linking integer divisibility to Gaussian factors.',
                highlight: true,
              },
              {
                math: 'z = 0 \\implies x^2 + y^2 = 0 \\implies x = y = z = 0; \\qquad \\text{assume for contradiction } z \\neq 0',
                reason: 'Separating the trivial solution $(0, 0, 0)$ lets us focus on a nonzero integer $z$ with finite $p$-adic valuation $v_p(pz^2)$.',
              },
            ],
            math: ['\\alpha := x + iy \\in \\mathbb{Z}[i], \\qquad N(\\alpha) = \\alpha\\overline{\\alpha} = x^2 + y^2 = pz^2'],
            note: 'Since the norm $N : \\mathbb{Z}[i] \\to \\mathbb{Z}_{\\ge 0}$ is multiplicative, the Diophantine equation reads $N(x + iy) = p z^2$ in $\\mathbb{Z}[i]$.',
            tag: 'zi-norm',
            chips: [{ text: 'N(x + iy) = pz²', tone: 'blue', tag: 'zi-norm' }],
          },
          {
            label: '2. Inertness of p ≡ 3 (mod 4) in ℤ[i]',
            whyMove:
              'Test whether the rational prime $p \\equiv 3 \\pmod{4}$ can split in $\\mathbb{Z}[i]$: a nontrivial Gaussian factor would have norm $p$, writing $p$ as a sum of two squares, which fails modulo $4$.',
            lines: [
              {
                math: 'p = \\pi\\gamma \\text{ in } \\mathbb{Z}[i] \\text{ (non-units)} \\implies N(\\pi)N(\\gamma) = N(p) = p^2 \\implies N(\\pi) = p',
                reason: 'Non-units in $\\mathbb{Z}[i]$ have integer norm $> 1$, so any nontrivial factorization of $p$ forces a factor $\\pi = a + ib$ of norm $p$.',
              },
              {
                math: 'a^2 + b^2 = p \\equiv 3 \\pmod{4} \\; (\\bot \\text{ since } a^2 + b^2 \\bmod 4 \\in \\{0, 1, 2\\}) \\implies p \\text{ is prime in } \\mathbb{Z}[i]',
                reason: 'Because $3 \\pmod{4}$ cannot be a sum of two squares, $p$ remains inert (prime) in the UFD $\\mathbb{Z}[i]$ with norm $N(p) = p^2$.',
                highlight: true,
              },
            ],
            math: ['p \\equiv 3 \\pmod{4} \\implies p \\text{ is prime in } \\mathbb{Z}[i] \\text{ with } N(p) = p^2'],
            note: 'If $p = \\pi \\overline{\\pi}$ factored non-trivially in $\\mathbb{Z}[i]$, then $p = a^2 + b^2$, which is impossible mod $4$. Thus $p$ remains prime in the UFD $\\mathbb{Z}[i]$.',
            isKeyManipulation: true,
            tag: 'zi-inert',
            chips: [{ text: 'p inert in ℤ[i], N(p) = p²', tone: 'green', tag: 'zi-inert' }],
          },
          {
            label: '3. Compare exact powers of p in N(α) vs. pz²',
            whyMove:
              'Factor out the maximal power $p^k$ dividing $\\alpha$ in $\\mathbb{Z}[i]$ and compare the parity of $v_p(N(\\alpha))$ against $v_p(pz^2)$: inertness of $p$ forces every factor of $p$ in $\\alpha$ to contribute $p^2$ to the norm.',
            lines: [
              {
                math: '\\alpha = p^k\\beta \\; (k \\ge 0,\\; p \\nmid \\beta \\text{ in } \\mathbb{Z}[i]) \\implies p \\nmid \\overline{\\beta} \\implies p \\nmid \\beta\\overline{\\beta} = N(\\beta)',
                reason: 'Since $\\overline{p} = p$ is prime in $\\mathbb{Z}[i]$, $p \\nmid \\beta$ implies $p \\nmid \\overline{\\beta}$ and hence $p$ cannot divide $N(\\beta)$.',
              },
              {
                math: 'N(\\alpha) = N(p)^k N(\\beta) = p^{2k} N(\\beta) \\implies v_p(x^2 + y^2) = 2k \\text{ (even)}',
                reason: 'Each factor of $p$ in $\\alpha$ contributes $N(p) = p^2$, forcing the exact exponent of $p$ in $x^2 + y^2$ to be even.',
              },
              {
                math: 'z \\neq 0 \\implies v_p(pz^2) = 1 + 2v_p(z) \\text{ (odd)} \\neq 2k \\; (\\bot) \\implies x = y = z = 0',
                reason: 'Contrasting even $v_p(x^2 + y^2)$ with odd $v_p(pz^2)$ proves no nonzero integer solution can exist.',
                highlight: true,
              },
            ],
            math: ['\\alpha = p^k \\beta \\; (p \\nmid \\beta) \\implies v_p(N(\\alpha)) = 2k \\; (\\text{even}) \\neq 1 + 2v_p(z) \\; (\\text{odd}) \\; (\\bot)'],
            note: 'Since $p \\equiv 3 \\pmod{4}$ is prime in $\\mathbb{Z}[i]$ and equals its own conjugate $\\overline{p} = p$, having $p \\nmid \\beta$ implies $p \\nmid \\overline{\\beta}$ as well. By primality of $p$ in $\\mathbb{Z}[i]$, this gives $p \\nmid \\beta\\overline{\\beta} = N(\\beta)$.\n\nEach factor of $p$ in $\\alpha = p^k\\beta$ therefore contributes $N(p) = p^2$ to $N(\\alpha)$, so $v_p(x^2 + y^2) = 2k$ is even. Because $v_p(pz^2) = 1 + 2v_p(z)$ is odd for any $z \\neq 0$, we must have $z = 0$ and hence $x = y = z = 0$.',
            tag: 'zi-done',
            chips: [{ text: '2k ≠ 1 + 2vₚ(z) (⊥)', tone: 'gold', tag: 'zi-done' }],
          },
        ],
      },
    ],
    takeaway:
      'For any prime $p \\equiv 3 \\pmod{4}$, the valuation $v_p(x^2 + y^2) = 2\\min(v_p(x), v_p(y))$ is always even, which rules out any equation whose opposite side carries an odd $p$-adic valuation.',
    pitfall:
      'The congruence $p \\equiv 3 \\pmod{4}$ is essential: for $p = 2$ ($1^2 + 1^2 = 2 \\cdot 1^2$) and every prime $p \\equiv 1 \\pmod{4}$ (such as $1^2 + 2^2 = 5 \\cdot 1^2$), the equation $x^2 + y^2 = pz^2$ has infinitely many primitive nonzero solutions.',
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
      'Rewrite the divisibility condition as $x^2 - kxy + y^2 = k$ and enlarge the domain to $\\mathcal{S}_k = \\{(x, y) \\in \\mathbb{Z}_{\\ge 0}^2 \\setminus \\{(0,0)\\} : x^2 + y^2 = k(xy + 1)\\}$. Including the boundary $y = 0$ turns it into a direct base case where $k = x^2$.\n\nPick a pair $(x, y) \\in \\mathcal{S}_k$ minimizing $x + y$ with $x \\ge y \\ge 0$. Fixing $y$ and flipping $x$ to the companion quadratic root $z = ky - x = (y^2 - k)/x$ stays inside $\\mathcal{S}_k$ with $z < x$ whenever $y \\ge 1$, forcing $y = 0$.',
    whyItWorks:
      'Fixing $y$ in $x^2 - kxy + y^2 = k$ gives a monic quadratic in $x$. Vieta’s sum $x + z = ky$ guarantees that the second root $z$ is an integer, the equation itself forbids $z \\le -1$, and the product $xz = y^2 - k$ ensures $z < x$ whenever $y \\ge 1$, so the minimal solution must sit on the axis $y = 0$ where $k = x^2$.',
    steps: [
      {
        label: '1. Enlarge Domain & Choose Minimal Pair (x, y)',
        whyMove:
          'Enlarge the solution set from $\\mathbb{Z}_{>0}^2$ to $\\mathcal{S}_k \\subseteq \\mathbb{Z}_{\\ge 0}^2 \\setminus \\{(0, 0)\\}$ so the axis $y = 0$ serves as an immediate base case where $k = x^2$, then pick a minimal-sum pair $(x, y)$.',
        lines: [
          {
            math: '\\mathcal{S}_k := \\bigl\\{(x, y) \\in \\mathbb{Z}_{\\ge 0}^2 \\setminus \\{(0, 0)\\} : x^2 + y^2 = k(xy + 1)\\bigr\\} \\ni (a, b) \\implies \\mathcal{S}_k \\neq \\varnothing',
            reason: 'The given positive pair $(a, b)$ shows $\\mathcal{S}_k$ is nonempty, and $k = (a^2 + b^2)/(ab + 1)$ is a positive integer.',
          },
          {
            math: '(x, y) \\in \\mathcal{S}_k \\text{ minimizes } x + y \\; (x \\ge y \\ge 0); \\qquad y = 0 \\implies x^2 = k',
            reason: 'Symmetry lets us assume $x \\ge y$; if the minimal pair already lies on the axis $y = 0$, the equation yields $k = x^2$ at once.',
            highlight: true,
          },
        ],
        math: [
          '\\mathcal{S}_k := \\{(x, y) \\in \\mathbb{Z}_{\\ge 0}^2 \\setminus \\{(0,0)\\} : x^2 + y^2 = k(xy + 1)\\}',
          '(x, y) \\in \\mathcal{S}_k \\text{ minimizes } x + y \\; (x \\ge y \\ge 0)',
        ],
        note: 'Admitting $0$ (while excluding $(0, 0)$) creates a clean base case: if $y = 0$, the equation reduces directly to $x^2 = k$, so $k$ is a perfect square.',
        tag: 'curve',
        chips: [
          { text: 'Allow $y = 0$ boundary on $x^2 + y^2 = k(xy + 1)$', tone: 'blue', tag: 'curve' },
          { text: '$y = 0 \\Rightarrow k = x^2$', tone: 'green', tag: 'base' },
        ],
      },
      {
        label: '2. Form the Monic Quadratic & Flip via Vieta',
        whyMove:
          'Assume for contradiction that $y \\ge 1$, hold $y$ fixed to treat $x$ as one root of a monic quadratic $f(t)$, and extract the companion root $z$ via Vieta’s sum (for integrality) and product (for magnitude control).',
        lines: [
          {
            math: 'f(t) := t^2 - (ky)\\,t + (y^2 - k), \\qquad f(x) = 0 \\implies f(t) = (t - x)(t - z)',
            reason: 'Holding $y$ fixed turns $x^2 + y^2 = k(xy + 1)$ into a monic integer quadratic $f(t)$ with root $x$, uniquely defining a companion root $z$.',
          },
          {
            math: 'z = ky - x \\in \\mathbb{Z}, \\qquad xz = y^2 - k \\implies z = \\frac{y^2 - k}{x}, \\qquad z^2 + y^2 = k(zy + 1)',
            reason: 'Vieta’s sum gives $z \\in \\mathbb{Z}$ directly, while $f(z) = 0$ ensures $(z, y)$ still satisfies the original equation.',
            highlight: true,
          },
        ],
        math: [
          'f(t) = t^2 - (ky)t + (y^2 - k) = 0',
          'z = ky - x \\in \\mathbb{Z}, \\qquad z = \\frac{y^2 - k}{x}',
        ],
        note: 'Assume for contradiction that $x \\ge y \\ge 1$. Treating $x$ as one root of $f(t) = 0$, Vieta’s sum shows $z = ky - x \\in \\mathbb{Z}$, while Vieta’s product $z = (y^2 - k)/x$ controls its magnitude.',
        isKeyManipulation: true,
        tag: 'flip',
        chips: [
          { text: '$z = ky - x \\in \\mathbb{Z}$', tone: 'violet', tag: 'flip' },
          { text: '$z = (y^2 - k)/x$', tone: 'red', tag: 'flip' },
        ],
      },
      {
        label: '3. Prove Nonnegativity z ≥ 0 (Rule Out z ≤ −1)',
        whyMove:
          'Verify that the flipped pair $(z, y)$ remains inside $\\mathcal{S}_k$ when $y \\ge 1$, by checking that $z \\le -1$ makes the two sides of $z^2 + y^2 = k(zy + 1)$ carry opposite signs (equivalently $f(-1) > 0$).',
        lines: [
          {
            math: 'z \\le -1,\\; y \\ge 1 \\implies zy + 1 \\le -y + 1 \\le 0 \\implies k(zy + 1) \\le 0 < 2 \\le z^2 + y^2 \\; (\\bot)',
            reason: 'Since $k \\ge 1$, any negative integer $z \\le -1$ forces the right-hand side to be non-positive while $z^2 + y^2 \\ge 2$.',
          },
          {
            math: 'f(-1) = 1 + ky + y^2 - k = k(y - 1) + y^2 + 1 > 0 \\implies z > -1 \\implies z \\ge 0,\\; (z, y) \\in \\mathcal{S}_k',
            reason: 'Equivalently, $f(-1) = (-1 - x)(-1 - z) > 0$ with $x \\ge 1$ forces $z > -1$, so $z \\ge 0$ and $(z, y) \\neq (0, 0)$ stays in $\\mathcal{S}_k$.',
            highlight: true,
          },
        ],
        math: [
          'z \\le -1 \\implies k(zy + 1) \\le k(-y + 1) \\le 0',
          'z^2 + y^2 \\ge 1 + 1 = 2 > 0 \\quad (\\bot)',
        ],
        note: 'Equivalently, since $x \\ge 1 > -1$, having $z \\le -1$ would force $f(-1) = (-1 - x)(-1 - z) \\le 0$, contradicting $f(-1) = k(y - 1) + y^2 + 1 > 0$. Thus $z \\ge 0$, and because $y \\ge 1$, $(z, y) \\neq (0, 0)$ stays inside $\\mathcal{S}_k$.',
        isKeyManipulation: true,
        tag: 'stair',
        chips: [{ text: '$f(-1) > 0 \\Rightarrow z \\ge 0,\\; (z, y) \\in \\mathcal{S}_k$', tone: 'gold', tag: 'stair' }],
      },
      {
        label: '4. Strict Descent z < x Contradicts Minimality',
        whyMove:
          'Bound $z = (y^2 - k)/x$ from above using $k \\ge 1$ and $y \\le x$ to prove $z < x$: this creates a strictly smaller sum $z + y < x + y$ inside $\\mathcal{S}_k$, refuting $y \\ge 1$ and forcing $y = 0$ with $k = x^2$.',
        lines: [
          {
            math: 'y \\ge 1,\\; k \\ge 1,\\; y \\le x \\implies z = \\frac{y^2 - k}{x} < \\frac{y^2}{x} \\le \\frac{x^2}{x} = x \\implies z + y < x + y \\; (\\bot)',
            reason: 'Because $(z, y) \\in \\mathcal{S}_k$ has a strictly smaller sum than $(x, y)$, the minimal pair cannot satisfy $y \\ge 1$.',
          },
          {
            math: 'y = 0 \\implies x^2 + 0^2 = k(0 + 1) \\implies k = x^2; \\qquad k = 4:\\; (112, 30) \\to (30, 8) \\to (8, 2) \\to (2, 0)',
            reason: 'Minimality therefore forces $y = 0$ and $k = x^2$, as traced by the $k = 4$ staircase ending at $(2, 0)$.',
            highlight: true,
          },
        ],
        math: [
          'z = \\frac{y^2 - k}{x} < \\frac{y^2}{x} \\le \\frac{x^2}{x} = x',
          'z + y < x + y \\; (\\bot) \\implies y = 0 \\implies k = x^2',
        ],
        note: 'For instance at $k = 4$, the descent traces $(112, 30) \\to (30, 8) \\to (8, 2) \\to (2, 0)$, confirming $k = 2^2 = 4$. Since $y \\ge 1$ yields a strictly smaller pair $(z, y) \\in \\mathcal{S}_k$ (whether $z = 0$ or $0 < z < x$), minimality of $x + y$ forces $y = 0$ and $k = x^2$.',
        isKeyManipulation: true,
        tag: 'base',
        chips: [
          { text: '$z + y < x + y$ ($\\bot$)', tone: 'gold', tag: 'stair' },
          { text: 'Base hit $y = 0 \\Rightarrow k = x^2$', tone: 'green', tag: 'base' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Strictly Positive Descent (Contradiction Without y = 0)',
        summary:
          'Keep the domain strictly positive in $\\mathbb{Z}_{>0}^2$ by assuming $k$ is not a square; then $z = 0$ is impossible, forcing a strictly smaller positive pair $(z, y)$.',
        steps: [
          {
            label: '1. Assume k is not a square and minimize x + y in positive integers',
            whyMove:
              'We can also stay strictly inside $\\mathbb{Z}_{>0}^2$ by assuming for contradiction that $k$ is not a square: that assumption blocks the boundary $z = 0$ directly when we minimize $x + y$ over positive pairs.',
            lines: [
              {
                math: '\\text{Assume } k \\neq m^2 \\; (\\forall\\, m \\in \\mathbb{Z}), \\qquad \\mathcal{S}_k^+ := \\bigl\\{(x, y) \\in \\mathbb{Z}_{>0}^2 : x^2 + y^2 = k(xy + 1)\\bigr\\} \\neq \\varnothing',
                reason: 'The hypothesis supplies $(a, b) \\in \\mathcal{S}_k^+$, and assuming $k$ is nonsquare will later block the boundary root $z = 0$.',
              },
              {
                math: '(x, y) \\in \\mathcal{S}_k^+ \\text{ minimizes } x + y, \\qquad \\text{by symmetry } x \\ge y \\ge 1',
                reason: 'Well-Ordering yields a minimal-sum positive pair, and swapping $x, y$ if needed orders $x \\ge y \\ge 1$.',
                highlight: true,
              },
            ],
            math: [
              '\\text{Assume } k \\text{ is not a perfect square}, \\qquad (x, y) \\in \\mathbb{Z}_{>0}^2 \\text{ minimizes } x + y \\; (x \\ge y \\ge 1)',
            ],
            note: 'Arguing by contradiction directly inside $\\mathbb{Z}_{>0}^2$ avoids introducing the boundary $y = 0$. Since the given pair $(a, b)$ lies in $\\mathbb{Z}_{>0}^2$, the Well-Ordering Principle yields a positive solution $(x, y)$ minimizing $x + y$, and by symmetry we may assume $x \\ge y \\ge 1$.',
            tag: 'thm-11.11-alt1',
          },
          {
            label: '2. Flip x to z = ky − x and rule out both z = 0 and z ≤ −1',
            whyMove:
              'Flip $x$ to the companion root $z$ of $t^2 - (ky)t + (y^2 - k) = 0$ and eliminate both $z = 0$ (using that $k$ is nonsquare) and $z \\le -1$ (by sign comparison) so that $z$ must be strictly positive.',
            lines: [
              {
                math: 't^2 - (ky)t + (y^2 - k) = (t - x)(t - z) \\implies z = ky - x \\in \\mathbb{Z}, \\qquad z = \\frac{y^2 - k}{x}',
                reason: 'Vieta’s sum guarantees $z \\in \\mathbb{Z}$, while Vieta’s product expresses $z$ in terms of $y^2 - k$.',
              },
              {
                math: 'z = 0 \\implies 0^2 + y^2 = k(0 + 1) \\implies k = y^2 \\; (\\bot \\text{ to } k \\text{ nonsquare})',
                reason: 'The contradiction hypothesis that $k$ is not a perfect square rules out $z = 0$ cleanly.',
              },
              {
                math: 'z \\le -1 \\implies z^2 + y^2 \\ge 2 > 0 \\ge k(zy + 1) \\; (\\bot) \\implies z \\ge 1 \\implies (z, y) \\in \\mathcal{S}_k^+',
                reason: 'Ruling out $z \\le -1$ and $z = 0$ forces $z \\ge 1$, keeping $(z, y)$ strictly inside the positive solution set $\\mathcal{S}_k^+$.',
                highlight: true,
              },
            ],
            math: [
              'z = ky - x = \\frac{y^2 - k}{x} \\in \\mathbb{Z}',
              'z = 0 \\implies y^2 = k \\; (\\bot), \\qquad z \\le -1 \\implies z^2 + y^2 \\ge 2 > 0 \\ge k(zy + 1) \\; (\\bot)',
            ],
            note: 'Because $x$ and $z$ are the roots of $t^2 - (ky)t + (y^2 - k) = 0$, Vieta gives $z = ky - x \\in \\mathbb{Z}$ and $xz = y^2 - k$. Here $z = 0$ would force $k = y^2$ (contradicting that $k$ is not a square), while $z \\le -1$ gives $k(zy + 1) \\le k(1 - y) \\le 0 < z^2 + y^2$, so necessarily $z \\ge 1$.',
            isKeyManipulation: true,
            tag: 'thm-11.11-alt2',
          },
          {
            label: '3. Strict descent z < x contradicts minimality inside positive integers',
            whyMove:
              'Use Vieta’s product $z = (y^2 - k)/x$ with $k \\ge 1$ and $y \\le x$ to prove $z < x$, obtaining a smaller positive pair $(z, y) \\in \\mathcal{S}_k^+$ that contradicts minimality and forces $k$ to be a square.',
            lines: [
              {
                math: 'k \\ge 1,\\; 1 \\le y \\le x \\implies z = \\frac{y^2 - k}{x} < \\frac{y^2}{x} \\le \\frac{x^2}{x} = x',
                reason: 'Dropping the negative term $-k/x$ produces the strict inequality $z < y^2/x \\le x$.',
              },
              {
                math: '(z, y) \\in \\mathcal{S}_k^+ \\quad\\text{and}\\quad z + y < x + y \\; (\\bot \\text{ to minimality}) \\implies k = m^2',
                reason: 'The strictly smaller positive solution contradicts minimality of $x + y$, refuting the assumption that $k$ is nonsquare.',
                highlight: true,
              },
            ],
            math: [
              'z = \\frac{y^2 - k}{x} < \\frac{y^2}{x} \\le \\frac{x^2}{x} = x \\implies z + y < x + y \\; (\\bot)',
            ],
            note: 'Thus $(z, y) \\in \\mathbb{Z}_{>0}^2$ is another strictly positive solution to $z^2 + y^2 = k(zy + 1)$. Since $k \\ge 1$ and $1 \\le y \\le x$, we have $z = (y^2 - k)/x < y^2/x \\le x$, so $z + y < x + y$, contradicting the minimality of $(x, y)$ and proving that $k$ must be a perfect square.',
            isKeyManipulation: true,
            tag: 'thm-11.11-alt3',
          },
        ],
      },
    ],
    takeaway:
      'A complete Vieta jumping proof verifies three properties for the flipped root $z$: integrality from the sum of roots, domain membership ($z \\ge 0$ or $z > 0$), and strict descent $z < x$.',
    pitfall:
      'Do not skip proving $z \\ge 0$ or leave the $z = 0$ boundary unaddressed: if $z < 0$, then $(z, y)$ exits $\\mathcal{S}_k$ and gives no contradiction, while if you stay in $\\mathbb{Z}_{>0}^2$ (Proof 2), $z = 0$ does not contradict positive minimality and must be explicitly handled as the case $k = y^2$.',
  },
  {
    id: 'def-11.12',
    chapter: 11,
    badge: 'Def 11.12',
    title: "Pell's Equation and Fundamental Solution",
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 11 · Play 6 Foundations',
    priority: 'essential',
    page: 409,
    statement:
      'Let $d \\in \\mathbb{Z}_{>0}$ be a positive integer that is **not** a perfect square. The Diophantine equation $x^2 - d y^2 = 1$ is called **Pell’s equation**, while $x^2 - d y^2 = -1$ is the **negative Pell equation**. Every Pell equation has the trivial integer solutions $(\\pm 1, 0)$. If $(x, y) \\in (\\mathbb{Z}_{>0})^2$ satisfies $x^2 - d y^2 = 1$, we call it a **positive solution**; the positive solution $(x_1, y_1)$ with $x_1$ minimal (equivalently $y_1$ minimal, or $x_1 + y_1\\sqrt{d} > 1$ minimal) is called the **fundamental solution**.',
    keyIdea:
      'Because $x = \\sqrt{1 + dy^2}$ is strictly increasing for $y \\ge 1$, minimizing $x_1$, minimizing $y_1$, and minimizing $x_1 + y_1\\sqrt{d}$ all determine the same fundamental solution $(x_1, y_1)$, which for small $d$ is found by testing $dy^2 + 1 = x^2$ for $y = 1, 2, 3, \\dots$.',
    steps: [
      {
        label: '1. Why d Must Be Nonsquare',
        math: [
          'd = m^2 \\implies x^2 - m^2 y^2 = (x - my)(x + my) = 1 \\implies x = \\pm 1,\\; y = 0 \\text{ only}',
        ],
        note: 'When $d = m^2$ is a square, the left-hand side factors into $(x - my)(x + my) = 1$ over $\\mathbb{Z}$, allowing only the trivial solutions $(\\pm 1, 0)$.',
        tag: 'def-11.12-sq',
        chips: [{ text: 'd = m² ⇒ trivial only', tone: 'red' }],
      },
      {
        label: '2. Equivalence of Minimality Criteria',
        math: [
          'x = \\sqrt{1 + dy^2} \\text{ strictly increasing in } y \\ge 1 \\implies \\min x_1 \\iff \\min y_1 \\iff \\min(x_1 + y_1\\sqrt{d})',
        ],
        note: 'Since $x = \\sqrt{1 + dy^2}$ grows strictly with $y \\ge 1$, the quantities $x$, $y$, and $x + y\\sqrt{d}$ are strictly increasing functions of one another and select the same minimal pair.',
        tag: 'def-11.12-min',
        chips: [{ text: 'Unique fundamental seed (x₁, y₁)', tone: 'blue' }],
      },
      {
        label: '3. Rapid Lookup Table of Small Fundamental Seeds',
        math: [
          'd = 2:\\;(3, 2), \\quad d = 3:\\;(2, 1), \\quad d = 5:\\;(9, 4), \\quad d = 6:\\;(5, 2), \\quad d = 7:\\;(8, 3)',
        ],
        note: 'Notice that for $d = 5$, $(2, 1)$ solves the negative Pell equation $2^2 - 5(1)^2 = -1$, and squaring $(2 + \\sqrt{5})^2 = 9 + 4\\sqrt{5}$ produces $(x_1, y_1) = (9, 4)$.',
        isKeyManipulation: true,
        tag: 'def-11.12-tab',
        chips: [{ text: 'Test dy² + 1 = x² for y = 1, 2, …', tone: 'green' }],
      },
    ],
    takeaway:
      'Keep the small fundamental Pell solutions ($d = 2, 3, 5, 6, 7$) at hand, and note that squaring a minimal negative-Pell unit $(u_1 + v_1\\sqrt{d})^2$ produces $(x_1, y_1)$ directly.',
    pitfall:
      'Always confirm first that $d$ is nonsquare: when $d = m^2$, factoring $(x - my)(x + my) = 1$ leaves only $(\\pm 1, 0)$. Do not overlook $(\\pm 1, 0)$ when listing all integer solutions or setting $(x_0, y_0) = (1, 0)$ to start the recurrence.\n\nFinally, check that your seed is genuinely minimal. Mistaking a larger solution like $(17, 12)$ for the fundamental solution $(3, 2)$ of $x^2 - 2y^2 = 1$ skips every odd-indexed power in the full solution family.',
  },
  {
    id: 'thm-11.14',
    chapter: 11,
    badge: 'Thm 11.14',
    title: "Complete Structure of Solutions to Pell's Equation",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 11 · Play 6 Core Theorem',
    priority: 'essential',
    page: 410,
    bookFigure: 'Fig 11.5 · Pell Hyperbolas x² − 2y² = ±1 & Unified Power Ladder',
    statement:
      'Let $d \\in \\mathbb{Z}_{>0}$ be nonsquare, and let $(x_1, y_1)$ be the fundamental solution to $x^2 - dy^2 = 1$. Define $(x_n, y_n)$ for $n \\ge 0$ by\n$$x_n + y_n\\sqrt{d} = (x_1 + y_1\\sqrt{d})^n.$$\nThen:\n(a) Every positive integer solution to $x^2 - dy^2 = 1$ is uniquely of the form $(x_n, y_n)$ for some $n \\ge 1$ (with all integer solutions given by $(\\pm x_n, \\pm y_n)$ for $n \\ge 0$).\n(b) The sequences $(x_n)$ and $(y_n)$ satisfy the matrix and second-order linear recurrences\n$$\\begin{pmatrix} x_{n+1} \\\\ y_{n+1} \\end{pmatrix} = \\begin{pmatrix} x_1 & dy_1 \\\\ y_1 & x_1 \\end{pmatrix} \\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix}, \\qquad x_{n+1} = 2x_1 x_n - x_{n-1}, \\qquad y_{n+1} = 2x_1 y_n - y_{n-1},$$\nfor all $n \\ge 1$, with $x_0 = 1, y_0 = 0$.',
    keyIdea:
      'Bracket any positive solution $x + y\\sqrt{d}$ between consecutive powers $(x_1 + y_1\\sqrt{d})^n$ and $(x_1 + y_1\\sqrt{d})^{n+1}$. Multiplying by $(x_1 - y_1\\sqrt{d})^n$ lands a norm-$1$ element inside $[1, x_1 + y_1\\sqrt{d})$, which must equal $1$ by minimality of $(x_1, y_1)$.',
    whyItWorks:
      'In the ring $\\mathbb{Z}[\\sqrt{d}]$, the positive norm-$1$ units form a discrete multiplicative subgroup of $[1, \\infty)$ with smallest element $\\varepsilon = x_1 + y_1\\sqrt{d}$ above $1$.\n\nEvery other positive unit therefore falls into some interval $[\\varepsilon^n, \\varepsilon^{n+1})$. Dividing by $\\varepsilon^n$ lands a norm-$1$ unit in $[1, \\varepsilon)$, which cannot lie strictly between $1$ and $\\varepsilon$ and must equal $1$.',
    steps: [
      {
        label: '1. Multiplicativity of Norm Produces Infinitely Many Solutions',
        math: [
          'x_n^2 - d y_n^2 = (x_1 + y_1\\sqrt{d})^n(x_1 - y_1\\sqrt{d})^n = (x_1^2 - d y_1^2)^n = 1^n = 1',
        ],
        note: 'Conjugation $a + b\\sqrt{d} \\mapsto a - b\\sqrt{d}$ is multiplicative on $\\mathbb{Z}[\\sqrt{d}]$, so every power $(x_1 + y_1\\sqrt{d})^n$ yields a valid positive integer solution $(x_n, y_n)$.',
        tag: 'thm-11.14-norm',
        chips: [{ text: 'N(αⁿ) = N(α)ⁿ = 1', tone: 'blue' }],
      },
      {
        label: '2. Trap Any Positive Solution Between Consecutive Powers',
        math: [
          '(x_1 + y_1\\sqrt{d})^n \\le x + y\\sqrt{d} < (x_1 + y_1\\sqrt{d})^{n+1}',
          'x\' + y\'\\sqrt{d} := (x + y\\sqrt{d})(x_1 - y_1\\sqrt{d})^n \\implies 1 \\le x\' + y\'\\sqrt{d} < x_1 + y_1\\sqrt{d}',
        ],
        note: 'Because $(x_1 + y_1\\sqrt{d})^{-1} = x_1 - y_1\\sqrt{d}$ lies in $\\mathbb{Z}[\\sqrt{d}]$, the quotient $x\' + y\'\\sqrt{d}$ also lies in $\\mathbb{Z}[\\sqrt{d}]$ with $(x\')^2 - d (y\')^2 = 1$.',
        isKeyManipulation: true,
        tag: 'thm-11.14-trap',
        chips: [{ text: '1 ≤ x′ + y′√d < x₁ + y₁√d', tone: 'violet' }],
      },
      {
        label: '3. Prove Strict Positivity Forces x′ + y′√d = 1',
        math: [
          'x\' + y\'\\sqrt{d} > 1 \\implies 0 < x\' - y\'\\sqrt{d} = (x\' + y\'\\sqrt{d})^{-1} < 1 \\implies x\' > \\frac{1+0}{2} > 0,\\; y\'\\sqrt{d} > \\frac{1-1}{2} = 0',
        ],
        note: 'If $x\' + y\'\\sqrt{d} > 1$, then $x\' > 0$ and $y\' > 0$, making $(x\', y\')$ a positive solution strictly smaller than $(x_1, y_1)$, contradicting minimality. Hence $x\' + y\'\\sqrt{d} = 1$ and $x + y\\sqrt{d} = (x_1 + y_1\\sqrt{d})^n$.',
        isKeyManipulation: true,
        tag: 'thm-11.14-uniq',
        chips: [{ text: 'Exhausts all positive solutions', tone: 'green' }],
      },
      {
        label: '4. Derive the Matrix Step and Trace Recurrence',
        math: [
          '\\alpha := x_1 + y_1\\sqrt{d},\\; \\bar{\\alpha} := x_1 - y_1\\sqrt{d}: \\quad x_{n+1} + y_{n+1}\\sqrt{d} = (x_n + y_n\\sqrt{d})(x_1 + y_1\\sqrt{d}) \\implies \\begin{pmatrix} x_{n+1} \\\\ y_{n+1} \\end{pmatrix} = \\begin{pmatrix} x_1 & dy_1 \\\\ y_1 & x_1 \\end{pmatrix}\\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix}',
          '\\alpha + \\bar{\\alpha} = 2x_1,\\; \\alpha\\bar{\\alpha} = 1 \\implies t^2 - 2x_1 t + 1 = 0 \\implies z_{n+1} = 2x_1 z_n - z_{n-1}',
        ],
        note: 'Expanding $(x_n + y_n\\sqrt{d})(x_1 + y_1\\sqrt{d}) = (x_1 x_n + d y_1 y_n) + (y_1 x_n + x_1 y_n)\\sqrt{d}$ yields the matrix recurrence directly. Moreover, $x_n = (\\alpha^n + \\bar{\\alpha}^n)/2$ and $y_n = (\\alpha^n - \\bar{\\alpha}^n)/(2\\sqrt{d})$.\n\nBecause both sequences are linear combinations of $\\alpha^n$ and $\\bar{\\alpha}^n$, each obeys $z_{n+1} = 2x_1 z_n - z_{n-1}$. Existence of $(x_1, y_1)$ for every nonsquare $d > 1$ is established constructively in Theorem 11.16 via continued fractions.',
        isKeyManipulation: true,
        tag: 'thm-11.14-rec',
        chips: [{ text: 'Matrix step & zₙ₊₁ = 2x₁ zₙ − zₙ₋₁', tone: 'gold' }],
      },
    ],
    takeaway:
      'Once $(x_1, y_1)$ is known, the trace recurrence $z_{n+1} = 2x_1 z_n - z_{n-1}$ generates solutions rapidly, and multiplying any seed of $x^2 - dy^2 = N$ by $(x_1 + y_1\\sqrt{d})^n$ yields infinitely many solutions of norm $N$.',
    pitfall:
      'Powers of $(x_1 + y_1\\sqrt{d})$ exhaust all positive solutions of $x^2 - dy^2 = 1$, not of generalized Pell equations $x^2 - dy^2 = N$ with $|N| > 1$. A generalized Pell equation can have several inequivalent orbits, as in $x^2 - 2y^2 = 7$, whose seeds $(3, 1)$ and $(5, 3)$ generate disjoint families.',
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
      'Let $d \\in \\mathbb{Z}_{>0}$ be nonsquare.\n(a) **Local Obstructions:** If $x^2 - d y^2 = -1$ has an integer solution, then $4 \\nmid d$ and no prime $p \\equiv 3 \\pmod{4}$ divides $d$.\n(b) **Complete Solution Structure:** Whenever $x^2 - d y^2 = -1$ admits at least one positive integer solution, let $(u_1, v_1)$ be its minimal positive solution. Then all positive integer solutions to $x^2 - d y^2 = -1$ are given uniquely by the **odd** powers $u_k + v_k\\sqrt{d} = (u_1 + v_1\\sqrt{d})^{2k-1}$ ($k = 1, 2, 3, \\dots$), while the fundamental solution $(x_1, y_1)$ to $x^2 - d y^2 = +1$ satisfies $x_1 + y_1\\sqrt{d} = (u_1 + v_1\\sqrt{d})^2$ (so all positive $+1$ solutions are the **even** powers $(u_1 + v_1\\sqrt{d})^{2k}$ for $k \\ge 1$, while $k = 0$ gives $(1, 0)$).',
    keyIdea:
      'When $x^2 - d y^2 = -1$ is solvable, its minimal unit $\\alpha = u_1 + v_1\\sqrt{d}$ also precedes every $+1$ solution, or else $\\alpha(x - y\\sqrt{d})$ would give a smaller $-1$ solution. Powers $\\alpha^m$ then hop between norm $-1$ for odd $m$ and $+1$ for even $m$.',
    steps: [
      {
        label: '1. Local Obstructions Modulo 4 and Primes p ≡ 3 (mod 4)',
        whyMove:
          'Before searching for solutions to $x^2 - d y^2 = -1$, reduce the equation modulo $4$ and modulo any odd prime divisor $p \\mid d$: because $-1$ must be a square modulo every divisor of $d$, any factor $4$ or prime $p \\equiv 3 \\pmod{4}$ blocks solvability at once.',
        lines: [
          {
            math: '4 \\mid d \\implies x^2 = d y^2 - 1 \\equiv -1 \\equiv 3 \\pmod{4} \\; (\\bot \\text{ since } x^2 \\bmod 4 \\in \\{0, 1\\})',
            reason: 'No integer square is congruent to $3 \\pmod{4}$, so any multiple of $4$ immediately forbids $x^2 - d y^2 = -1$.',
          },
          {
            math: 'p \\mid d,\\; p \\equiv 3 \\pmod{4} \\implies x^2 \\equiv -1 \\pmod{p} \\implies \\left(\\frac{-1}{p}\\right) = (-1)^{(p-1)/2} = -1 \\; (\\bot)',
            reason: 'By Euler’s criterion, $-1$ is a quadratic non-residue modulo every prime $p \\equiv 3 \\pmod{4}$, forcing every odd prime divisor of $d$ to satisfy $p \\equiv 1 \\pmod{4}$.',
            highlight: true,
          },
        ],
        math: [
          '4 \\mid d \\implies x^2 \\equiv -1 \\equiv 3 \\pmod{4} \\; (\\bot); \\qquad p \\equiv 3 \\pmod{4},\\; p \\mid d \\implies x^2 \\equiv -1 \\pmod{p} \\; (\\bot)',
        ],
        note: 'Because $-1$ is neither a square modulo $4$ nor a square modulo any prime $p \\equiv 3 \\pmod{4}$, solvability of $x^2 - d y^2 = -1$ requires $4 \\nmid d$ and no prime $p \\equiv 3 \\pmod{4}$ dividing $d$; geometrically, the $+1$ and $-1$ hyperbolas share the asymptote $x = \\sqrt{d}\\,y$.',
        tag: 'neg',
        chips: [
          { text: '$4 \\nmid d$ and no $p \\equiv 3 \\pmod{4} \\mid d$', tone: 'red', tag: 'neg' },
          { text: 'Shared asymptote $x = \\sqrt{d}\\,y$', tone: 'ink', tag: 'asym' },
        ],
      },
      {
        label: '2. Prove α = u₁ + v₁√d Is Smaller Than Every ±1 Solution',
        whyMove:
          'When $x^2 - d y^2 = -1$ has a minimal positive unit $\\alpha = u_1 + v_1\\sqrt{d}$, prove $\\alpha$ also precedes every $+1$ solution by dividing $\\alpha$ by any hypothetical smaller $+1$ unit to create a smaller $-1$ solution.',
        lines: [
          {
            math: '\\text{Suppose } 1 < x + y\\sqrt{d} < \\alpha \\text{ with } x^2 - d y^2 = +1; \\qquad u_0 + v_0\\sqrt{d} := \\alpha(x - y\\sqrt{d}) \\in \\mathbb{Z}[\\sqrt{d}]',
            reason: 'Since $(x + y\\sqrt{d})^{-1} = x - y\\sqrt{d} \\in \\mathbb{Z}[\\sqrt{d}]$, the quotient $\\alpha / (x + y\\sqrt{d})$ stays integral with $u_0^2 - d v_0^2 = (-1)(+1) = -1$.',
          },
          {
            math: '1 < \\frac{\\alpha}{x + y\\sqrt{d}} = u_0 + v_0\\sqrt{d} < \\alpha \\implies -1 < u_0 - v_0\\sqrt{d} = \\frac{-1}{u_0 + v_0\\sqrt{d}} < 0',
            reason: 'Combining $u_0 + v_0\\sqrt{d} > 1$ with $u_0^2 - d v_0^2 = -1$ traps its conjugate strictly inside $(-1, 0)$.',
          },
          {
            math: '2u_0 = (u_0 + v_0\\sqrt{d}) + (u_0 - v_0\\sqrt{d}) > 1 - 1 = 0, \\quad 2v_0\\sqrt{d} = (u_0 + v_0\\sqrt{d}) - (u_0 - v_0\\sqrt{d}) > 1 > 0 \\implies u_0, v_0 \\ge 1 \\; (\\bot)',
            reason: 'Adding and subtracting proves $(u_0, v_0)$ is a positive $-1$ solution strictly smaller than $\\alpha$, contradicting minimality of $(u_1, v_1)$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Suppose } 1 < x + y\\sqrt{d} < \\alpha \\; (x^2 - d y^2 = +1); \\qquad u_0 + v_0\\sqrt{d} := \\alpha(x - y\\sqrt{d})',
          '1 < u_0 + v_0\\sqrt{d} < \\alpha, \\qquad u_0^2 - d v_0^2 = -1 \\implies u_0, v_0 \\ge 1 \\; (\\bot)',
        ],
        note: 'Since $u_0 + v_0\\sqrt{d} > 1$ and $u_0^2 - d v_0^2 = -1$ force $-1 < u_0 - v_0\\sqrt{d} < 0$, adding and subtracting yields $u_0 > 0$ and $v_0 > 0$, contradicting minimality of $\\alpha$ among $-1$ solutions; thus $\\alpha$ precedes every $+1$ solution as well.',
        isKeyManipulation: true,
        tag: 'pos',
        chips: [
          { text: '$\\alpha = u_1 + v_1\\sqrt{d}$ minimizes all $\\pm 1$', tone: 'red', tag: 'neg' },
          { text: '$\\alpha^2 = x_1 + y_1\\sqrt{d}$ starts $+1$ branch', tone: 'blue', tag: 'pos' },
        ],
      },
      {
        label: '3. Sandwich Between Powers αᵐ and Match Parity of Norm (−1)ᵐ',
        whyMove:
          'Bracket any positive $\\pm 1$ solution $x + y\\sqrt{d}$ between consecutive powers $\\alpha^m$ and $\\alpha^{m+1}$, multiply by the integral inverse $\\alpha^{-m}$, and match the norm sign to the parity of $m$.',
        lines: [
          {
            math: '\\exists\\, m \\ge 1:\\; \\alpha^m \\le x + y\\sqrt{d} < \\alpha^{m+1}',
            reason: 'Since $\\alpha > 1$, the strictly increasing powers $\\alpha^m$ partition $[\\alpha, \\infty)$ and bracket $x + y\\sqrt{d}$ between two consecutive powers.',
          },
          {
            math: 'u_0 + v_0\\sqrt{d} := (x + y\\sqrt{d})\\alpha^{-m} \\in \\mathbb{Z}[\\sqrt{d}], \\qquad 1 \\le u_0 + v_0\\sqrt{d} < \\alpha, \\qquad u_0^2 - d v_0^2 = \\pm 1',
            reason: 'Because $\\alpha^{-1} = -u_1 + v_1\\sqrt{d} \\in \\mathbb{Z}[\\sqrt{d}]$, multiplying by $\\alpha^{-m}$ lands an integral $\\pm 1$ unit inside $[1, \\alpha)$.',
          },
          {
            math: 'u_0 + v_0\\sqrt{d} > 1 \\implies u_0, v_0 \\ge 1 \\text{ with } u_0 + v_0\\sqrt{d} < \\alpha \\; (\\bot \\text{ to Step 2}) \\implies u_0 + v_0\\sqrt{d} = 1 \\implies x + y\\sqrt{d} = \\alpha^m',
            reason: 'In both norm cases ($0 < u_0 - v_0\\sqrt{d} < 1$ for $+1$, and $-1 < u_0 - v_0\\sqrt{d} < 0$ for $-1$), $|u_0 - v_0\\sqrt{d}| < 1$ forces $u_0, v_0 \\ge 1$; Step 2 rules out any positive $\\pm 1$ unit strictly inside $(1, \\alpha)$, forcing $u_0 + v_0\\sqrt{d} = 1$ and exhausting every solution as a power $\\alpha^m$.',
            highlight: true,
          },
          {
            math: '\\alpha^m \\bar{\\alpha}^m = (-1)^m \\implies \\begin{cases} m = 2k - 1 \\; (k \\ge 1): & x^2 - d y^2 = -1 \\\\ m = 2k \\; (k \\ge 1): & x^2 - d y^2 = +1 \\;\\text{ with } x_1 + y_1\\sqrt{d} = \\alpha^2 \\end{cases}',
            reason: 'Multiplicativity of conjugation assigns odd powers to the $-1$ hyperbola and even powers to the $+1$ hyperbola, with $\\alpha^2$ fundamental for $+1$.',
          },
        ],
        math: [
          '\\alpha^m \\le x + y\\sqrt{d} < \\alpha^{m+1} \\implies (x + y\\sqrt{d})\\alpha^{-m} = 1 \\implies x + y\\sqrt{d} = \\alpha^m',
          '\\alpha^m \\bar{\\alpha}^m = (-1)^m \\implies m = 2k - 1 \\; (k \\ge 1) \\text{ gives } -1, \\qquad m = 2k \\; (k \\ge 1) \\text{ gives } +1',
        ],
        note: 'Because $\\alpha^{-1} = -u_1 + v_1\\sqrt{d} \\in \\mathbb{Z}[\\sqrt{d}]$, multiplying by $\\alpha^{-m}$ keeps $(x + y\\sqrt{d})\\alpha^{-m}$ integral with norm $\\pm 1$ in $[1, \\alpha)$, forcing it to equal $1$. Hence powers $\\alpha^m$ hop alternately between $-1$ (odd $m$) and $+1$ (even $m$).',
        isKeyManipulation: true,
        tag: 'ladder',
        chips: [
          { text: 'Power ladder $\\alpha^m$ hops $\\pm 1$', tone: 'violet', tag: 'ladder' },
          { text: 'Odd $m \\Rightarrow -1$, even $m \\Rightarrow +1$', tone: 'green', tag: 'parity' },
        ],
      },
      {
        label: '4. Classic Counterexample: Obstructions Are Not Sufficient (d = 34)',
        whyMove:
          'Test whether the local conditions in Step 1 are sufficient by checking $d = 34 = 2 \\cdot 17$: match the known $+1$ fundamental unit $(35, 6)$ against the required square $(u_1 + v_1\\sqrt{34})^2$ from Step 3 to expose a contradiction.',
        lines: [
          {
            math: 'd = 34 = 2 \\cdot 17 \\; (4 \\nmid 34,\\; 17 \\equiv 1 \\pmod{4}); \\qquad 35^2 - 34 \\cdot 6^2 = 1225 - 1224 = 1 \\implies (x_1, y_1) = (35, 6)',
            reason: 'Although $d = 34$ passes every local congruence test in Step 1, checking $y = 1, \\dots, 6$ confirms $(35, 6)$ is the fundamental $+1$ solution.',
          },
          {
            math: 'x_1 + y_1\\sqrt{34} = (u_1 + v_1\\sqrt{34})^2 \\implies u_1^2 + 34v_1^2 = 35 \\quad\\text{and}\\quad 2u_1 v_1 = 6',
            reason: 'By Step 3, any minimal $-1$ solution $(u_1, v_1)$ would have to square exactly to $(x_1, y_1) = (35, 6)$.',
          },
          {
            math: '34v_1^2 < 35 \\implies v_1 = 1 \\implies u_1 = \\frac{6}{2v_1} = 3 \\implies 3^2 + 34(1)^2 = 43 \\neq 35 \\quad (\\bot)',
            reason: 'The only positive integer candidate $(u_1, v_1) = (3, 1)$ fails $u_1^2 + 34v_1^2 = 35$ (and $3^2 - 34 = -25 \\neq -1$), proving $x^2 - 34y^2 = -1$ has no solution.',
            highlight: true,
          },
        ],
        math: [
          'd = 34 = 2 \\cdot 17 \\text{ passes mod } 4 \\text{ and } p \\equiv 3, \\quad (x_1, y_1) = (35, 6)',
          '2u_1 v_1 = 6 \\implies u_1^2 + 34v_1^2 = 35 \\text{ fails}',
        ],
        note: 'If $x^2 - 34y^2 = -1$ had a minimal positive solution $(u_1, v_1)$, Step 3 would force $(35, 6) = (u_1^2 + 34v_1^2, 2u_1 v_1)$, so $34 v_1^2 \\le 35$ gives $v_1 = 1$ and $u_1 = 3$, yet $3^2 - 34(1)^2 = -25 \\neq -1$. Hence $x^2 - 34y^2 = -1$ has no integer solution even though every local congruence condition holds.',
        tag: 'parity',
        chips: [
          { text: '$d = 34$: passes local tests, still fails', tone: 'gold', tag: 'parity' },
          { text: 'Needs $\\alpha^m \\bar{\\alpha}^m = (-1)^m$ check', tone: 'blue', tag: 'pos' },
        ],
      },
    ],
    takeaway:
      'Once you know the $+1$ fundamental solution $(x_1, y_1)$, you can decide solvability of $x^2 - d y^2 = -1$ directly by testing whether $(x_1, y_1)$ has the form $(u_1^2 + d v_1^2,\\; 2u_1 v_1)$, as in $d = 34$.',
    pitfall:
      'Having $4 \\nmid d$ and no prime factor $p \\equiv 3 \\pmod{4}$ is necessary but not sufficient for $x^2 - d y^2 = -1$ to be solvable. The smallest counterexample is $d = 34 = 2 \\cdot 17$, whose continued fraction $\\sqrt{34} = [5; \\overline{1, 4, 1, 10}]$ has even period $L = 4$.',
    relations: [
      { kind: 'requires', target: '11/def-11.12' },
      { kind: 'requires', target: '11/thm-11.14' },
    ],
  },
  {
    id: 'thm-11.20',
    chapter: 11,
    badge: 'Thm 11.20',
    title: 'Farey Sequences, Unimodular Neighbors & Mediant Approximation',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'farey-mediant-tree',
    source: 'Burton §15.4 Thm 15.10–15.11 (Farey Fractions)',
    priority: 'low-prob',
    statement:
      'For each integer $n \\ge 1$, the **Farey sequence** $\\mathcal{F}_n$ is the strictly increasing list of all reduced fractions $a/b \\in [0, 1]$ with $0 \\le a \\le b \\le n$ and $\\gcd(a, b) = 1$ (from $0/1$ to $1/1$). For any two consecutive terms $\\frac{a}{b} < \\frac{c}{d}$ in $\\mathcal{F}_n$:\n(a) **Unimodular Neighbor Law:** $bc - ad = 1$ and $b + d > n$.\n(b) **Mediant Insertion:** The **mediant** $\\frac{a + c}{b + d}$ is automatically reduced, satisfies $\\frac{a}{b} < \\frac{a + c}{b + d} < \\frac{c}{d}$, and is the unique fraction of smallest denominator strictly between $a/b$ and $c/d$ (first entering at level $\\mathcal{F}_{b + d}$).\n(c) **Farey Approximation Bound:** For every real $x \\in [0, 1]$ and $n \\ge 1$, some $a/b \\in \\mathcal{F}_n$ satisfies $\\left|x - \\frac{a}{b}\\right| \\le \\frac{1}{b(n + 1)}$.',
    keyIdea:
      'Consecutive Farey fractions correspond to primitive lattice vectors $(b, a)$ and $(d, c)$ in $\\mathbb{Z}^2$ with determinant $bc - ad = 1$. Expanding any fraction $a_0/b_0$ between them directly via $b c - a d = 1$ forces $b_0 \\ge b + d$ with unique minimum at the mediant $(a + c)/(b + d)$.',
    whyItWorks:
      'The determinant identity $bc - ad = 1$ means $(b, a)$ and $(d, c)$ form a $\\mathbb{Z}$-basis of $\\mathbb{Z}^2$, so their fundamental triangle contains no interior lattice points.\n\nAny reduced fraction between $a/b$ and $c/d$ is therefore a positive integer combination of those two basis vectors. Its denominator must be at least $b + d$, achieved uniquely by the mediant $(a + c)/(b + d)$.',
    steps: [
      {
        label: '1. Inductive Proof of Unimodular Neighbors bc − ad = 1',
        whyMove:
          'Prove $bc - ad = 1$ and $b + d > n$ simultaneously by induction on $n$: expand any fraction $a_0/b_0$ between $\\mathcal{F}_n$ neighbors $a/b < c/d$ using $bc - ad = 1$ so positive integer cross-differences force $b_0 \\ge b + d$.',
        lines: [
          {
            math: '\\mathcal{F}_1 = \\left(\\frac{0}{1},\\; \\frac{1}{1}\\right):\\quad 1 \\cdot 1 - 0 \\cdot 1 = 1, \\qquad 1 + 1 = 2 > 1',
            reason: 'The base level $\\mathcal{F}_1$ has a single neighbor pair satisfying both the unimodular determinant law and $b + d > 1$.',
          },
          {
            math: '\\frac{a}{b} < \\frac{a_0}{b_0} < \\frac{c}{d} \\; (bc - ad = 1) \\implies b a_0 - a b_0 \\ge 1, \\quad c b_0 - d a_0 \\ge 1',
            reason: 'Assume inductively that $bc - ad = 1$ and $b + d > n$ for every adjacent pair $a/b < c/d$ in $\\mathcal{F}_n$; strict order then forces both integer cross-differences $b a_0 - a b_0$ and $c b_0 - d a_0$ to be at least $1$.',
          },
          {
            math: 'b_0 = b_0(bc - ad) = d(b a_0 - a b_0) + b(c b_0 - d a_0) \\ge b + d \\ge n + 1, \\qquad a_0 = c(b a_0 - a b_0) + a(c b_0 - d a_0)',
            reason: 'Multiplying $b_0$ and $a_0$ by $bc - ad = 1$ expresses $(b_0, a_0)$ with positive integer weights; at level $b_0 = n + 1$, equality $n + 1 = b_0 \\ge b + d \\ge n + 1$ forces both cross-differences to equal $1$ and $b + d = n + 1$.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{a}{b} < \\frac{a_0}{b_0} < \\frac{c}{d} \\; (bc - ad = 1) \\implies b a_0 - a b_0 \\ge 1,\\; c b_0 - d a_0 \\ge 1',
          'a_0 = c(b a_0 - a b_0) + a(c b_0 - d a_0), \\qquad b_0 = d(b a_0 - a b_0) + b(c b_0 - d a_0) \\ge b + d > n',
        ],
        note: 'For $\\mathcal{F}_1 = (0/1, 1/1)$, we have $1 \\cdot 1 - 0 \\cdot 1 = 1$ and $1 + 1 > 1$. Assuming $bc - ad = 1$ and $b + d > n$ in $\\mathcal{F}_n$, any new term $a_0/b_0$ at level $b_0 = n + 1$ satisfies $b_0 = d(b a_0 - a b_0) + b(c b_0 - d a_0) \\ge b + d \\ge n + 1$, forcing $b a_0 - a b_0 = c b_0 - d a_0 = 1$ and $b + d = n + 1$.',
        isKeyManipulation: true,
        tag: 'thm-11.20-ind',
        chips: [{ text: 'bc − ad = 1 and b + d > n', tone: 'blue' }],
      },
      {
        label: '2. Mediant Insertion, Automatic Reduction & Lattice Area 1/2',
        whyMove:
          'Substitute the forced unit cross-differences $b a_0 - a b_0 = c b_0 - d a_0 = 1$ into $(a_0, b_0)$ to show the mediant $(a + c)/(b + d)$ is the unique minimal-denominator insert, then confirm both split intervals preserve determinant $1$ and denominator sum $> n + 1$.',
        lines: [
          {
            math: '\\frac{a_0}{b_0} = \\frac{a + c}{b + d}, \\qquad b(a + c) - a(b + d) = bc - ad = 1, \\qquad (b + d)c - (a + c)d = bc - ad = 1',
            reason: 'Both new neighbor pairs inherit determinant $1$, which also proves $\\gcd(a + c, b + d) = 1$ by Bézout’s identity without extra work.',
            highlight: true,
          },
          {
            math: 'b + (b + d) > b + d = n + 1, \\qquad (b + d) + d > b + d = n + 1',
            reason: 'Since $b, d \\ge 1$, both split pairs satisfy $b + (b + d) > n + 1$ and $(b + d) + d > n + 1$; conversely, any $\\mathcal{F}_n$ pair with $b + d = n + 1$ is split by its reduced mediant $(a + c)/(b + d) \\in \\mathcal{F}_{n+1}$, so every surviving unsplit pair already satisfies $b + d \\ge n + 2 > n + 1$, closing the induction.',
          },
          {
            math: '\\operatorname{Area}\\bigl(\\triangle((0, 0),\\, (b, a),\\, (d, c))\\bigr) = \\frac{1}{2}|bc - ad| = \\frac{1}{2}',
            reason: 'Geometrically, unimodularity means the fundamental triangle has Pick area $1/2$ and contains zero interior lattice points.',
          },
        ],
        math: [
          '\\frac{a_0}{b_0} = \\frac{a + c}{b + d}: \\qquad b(a + c) - a(b + d) = bc - ad = 1, \\qquad (b + d)c - (a + c)d = 1',
          '\\operatorname{Area}\\bigl(\\triangle((0,0), (b,a), (d,c))\\bigr) = \\frac{1}{2}|bc - ad| = \\frac{1}{2} \\quad (\\text{zero interior lattice points})',
        ],
        note: 'Setting $b a_0 - a b_0 = c b_0 - d a_0 = 1$ shows that the mediant $(a + c)/(b + d)$ is the unique fraction inserted between $a/b$ and $c/d$ (entering at level $b + d$) and is reduced because $b(a + c) - a(b + d) = 1$. Both new neighbor pairs retain determinant $1$ and denominator sum $> n + 1$, closing the induction.',
        isKeyManipulation: true,
        tag: 'thm-11.20-med',
        chips: [{ text: 'Mediant = unique min-denom insert', tone: 'green' }],
      },
      {
        label: '3. Mediant Split Proves the Sharp Farey Approximation Bound',
        whyMove:
          'Locate any real $x \\in [0, 1]$ inside a consecutive interval $[a/b, c/d]$ of $\\mathcal{F}_n$ and split that interval at the mediant $(a + c)/(b + d)$: each half-width carries $bc - ad = 1$ in the numerator and $b + d \\ge n + 1$ in the denominator.',
        lines: [
          {
            math: 'x \\in \\left[\\frac{a}{b},\\; \\frac{a + c}{b + d}\\right] \\implies 0 \\le x - \\frac{a}{b} \\le \\frac{a + c}{b + d} - \\frac{a}{b} = \\frac{bc - ad}{b(b + d)} = \\frac{1}{b(b + d)} \\le \\frac{1}{b(n + 1)}',
            reason: 'On the left subinterval, the unimodular numerator $1$ and denominator bound $b + d \\ge n + 1$ pin $x$ within $1/(b(n + 1))$ of $a/b$.',
            highlight: true,
          },
          {
            math: 'x \\in \\left[\\frac{a + c}{b + d},\\; \\frac{c}{d}\\right] \\implies 0 \\le \\frac{c}{d} - x \\le \\frac{c}{d} - \\frac{a + c}{b + d} = \\frac{bc - ad}{d(b + d)} = \\frac{1}{d(b + d)} \\le \\frac{1}{d(n + 1)}',
            reason: 'Symmetrically, on the right subinterval $x$ lies within $1/(d(n + 1))$ of $c/d$, completing the constructive Dirichlet bound for every $x \\in [0, 1]$.',
          },
        ],
        math: [
          'x \\in \\left[\\frac{a}{b},\\; \\frac{a+c}{b+d}\\right] \\implies 0 \\le x - \\frac{a}{b} \\le \\frac{a+c}{b+d} - \\frac{a}{b} = \\frac{bc - ad}{b(b+d)} = \\frac{1}{b(b+d)} \\le \\frac{1}{b(n+1)}',
          'x \\in \\left[\\frac{a+c}{b+d},\\; \\frac{c}{d}\\right] \\implies 0 \\le \\frac{c}{d} - x \\le \\frac{c}{d} - \\frac{a+c}{b+d} = \\frac{1}{d(b+d)} \\le \\frac{1}{d(n+1)}',
        ],
        note: 'Place $x \\in [0, 1]$ inside the consecutive interval $[a/b, c/d]$ of $\\mathcal{F}_n$ (where $bc - ad = 1$ and $b + d \\ge n + 1$) and split at $(a + c)/(b + d)$. Whichever subinterval contains $x$, its endpoint ($a/b$ or $c/d$) lies within $\\frac{1}{b(n + 1)}$ or $\\frac{1}{d(n + 1)}$ of $x$.',
        isKeyManipulation: true,
        tag: 'thm-11.20-approx',
        chips: [{ text: '|x − a/b| ≤ 1 / (b(n + 1))', tone: 'violet' }],
      },
      {
        label: '4. Concrete Evolution ℱ₄ → ℱ₅ and Exact Size Formula',
        whyMove:
          'Trace one concrete refinement $\\mathcal{F}_4 \\to \\mathcal{F}_5$ by inserting every mediant with $b + d = 5$, and count the newly arriving reduced fractions at each denominator $k$ using Euler’s totient $\\varphi(k)$.',
        lines: [
          {
            math: '\\mathcal{F}_4 \\text{ pairs with } b + d = 5:\\quad \\left(\\frac{0}{1},\\frac{1}{4}\\right) \\mapsto \\frac{1}{5},\\; \\left(\\frac{1}{3},\\frac{1}{2}\\right) \\mapsto \\frac{2}{5},\\; \\left(\\frac{1}{2},\\frac{2}{3}\\right) \\mapsto \\frac{3}{5},\\; \\left(\\frac{3}{4},\\frac{1}{1}\\right) \\mapsto \\frac{4}{5}',
            reason: 'Exactly those adjacent pairs in $\\mathcal{F}_4$ whose denominators sum to $5$ spawn the four new fractions in $\\mathcal{F}_5$.',
          },
          {
            math: '|\\mathcal{F}_n| = |\\{0/1\\}| + \\sum_{k=1}^n |\\{a/k : 1 \\le a \\le k,\\; \\gcd(a, k) = 1\\}| = 1 + \\sum_{k=1}^n \\varphi(k)',
            reason: 'Counting $0/1$ plus the $\\varphi(k)$ reduced fractions with each denominator $1 \\le k \\le n$ yields $|\\mathcal{F}_4| = 7$ and $|\\mathcal{F}_5| = 7 + 4 = 11$.',
            highlight: true,
          },
        ],
        math: [
          '\\mathcal{F}_4 = \\left(\\frac{0}{1},\\; \\frac{1}{4},\\; \\frac{1}{3},\\; \\frac{1}{2},\\; \\frac{2}{3},\\; \\frac{3}{4},\\; \\frac{1}{1}\\right) \\longrightarrow \\mathcal{F}_5 = \\left(\\frac{0}{1},\\; \\frac{1}{5},\\; \\frac{1}{4},\\; \\frac{1}{3},\\; \\frac{2}{5},\\; \\frac{1}{2},\\; \\frac{3}{5},\\; \\frac{2}{3},\\; \\frac{3}{4},\\; \\frac{4}{5},\\; \\frac{1}{1}\\right)',
          '|\\mathcal{F}_n| = 1 + \\sum_{k=1}^{n} \\varphi(k) \\implies |\\mathcal{F}_4| = 7,\\quad |\\mathcal{F}_5| = 7 + \\varphi(5) = 11',
        ],
        note: 'Each new denominator-$5$ fraction in $\\mathcal{F}_5$ is the mediant of its $\\mathcal{F}_4$ neighbors with $b + d = 5$, such as $2/5 = (1 + 1)/(3 + 2)$ between $1/3$ and $1/2$. Adding $\\varphi(k)$ reduced fractions at each denominator $k$ yields $|\\mathcal{F}_n| = 1 + \\sum_{k=1}^n \\varphi(k)$.',
        tag: 'thm-11.20-ex',
        chips: [{ text: '|ℱₙ| = 1 + ∑ φ(k)', tone: 'gold' }],
      },
    ],
    takeaway:
      'Farey sequences organize rational approximation into unimodular intervals ($bc - ad = 1$) refined by mediants $(a + c)/(b + d)$, giving a constructive proof of Dirichlet’s bound $1/(b(n + 1))$ and the Stern–Brocot geometry behind continued fractions (Thm 11.19).',
    pitfall:
      'The mediant $(a + c)/(b + d)$ is automatically reduced only when $a/b$ and $c/d$ are unimodular neighbors satisfying $bc - ad = 1$. For non-adjacent reduced fractions such as $1/3$ and $3/5$, the mediant $(1 + 3)/(3 + 5) = 4/8 = 1/2$ fails to be in lowest terms.\n\nAlso keep the mediant distinct from the arithmetic mean $\\frac{1}{2}(a/b + c/d)$, which usually has a much larger denominator $2bd$ instead of $b + d$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.7' },
      { kind: 'motivates', target: '11/thm-11.19' },
    ],
  },
  {
    id: 'thm-11.19',
    chapter: 11,
    badge: 'Thm 11.19',
    title: "Finite & Infinite Continued Fractions, Convergents & Legendre's Criterion",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §15.2–15.3 Thm 15.1–15.9 (Continued Fractions)',
    priority: 'essential',
    statement:
      'Every real number $x \\in \\mathbb{R}$ admits a simple continued fraction $x = [a_0; a_1, a_2, \\dots]$ (finite iff $x \\in \\mathbb{Q}$, generated by Euclid’s Algorithm; infinite and unique iff $x \\notin \\mathbb{Q}$, with $a_0 = \\lfloor x \\rfloor \\in \\mathbb{Z}$ and $a_k \\in \\mathbb{Z}_{>0}$ for $k \\ge 1$). Defining convergents $C_k = p_k / q_k = [a_0; a_1, \\dots, a_k]$ by $p_{-2}=0, p_{-1}=1, q_{-2}=1, q_{-1}=0$ and\n$$p_k = a_k p_{k-1} + p_{k-2}, \\qquad q_k = a_k q_{k-1} + q_{k-2} \\qquad (k \\ge 0):$$\n(a) **Unimodular Determinant:** $p_k q_{k-1} - q_k p_{k-1} = (-1)^{k-1}$, forcing $\\gcd(p_k, q_k) = 1$.\n(b) **Alternating Bracketing & Error:** For irrational $x$, $C_0 < C_2 < \\dots < x < \\dots < C_3 < C_1$ and $\\left|x - \\frac{p_k}{q_k}\\right| < \\frac{1}{q_k q_{k+1}}$.\n(c) **Legendre’s Criterion:** If $\\gcd(a, b) = 1$, $b > 0$, and $\\left|x - \\frac{a}{b}\\right| < \\frac{1}{2b^2}$, then $\\frac{a}{b}$ must be a convergent $p_k / q_k$ of $x$.',
    keyIdea:
      'Each partial quotient $a_k$ multiplies by the $2 \\times 2$ matrix $\\begin{pmatrix} a_k & 1 \\\\ 1 & 0 \\end{pmatrix}$ of determinant $-1$, giving $p_k q_{k-1} - q_k p_{k-1} = (-1)^{k-1}$, alternating convergence around $x$, and a tail $\\omega > 1$ whenever $|x - a/b| < 1/(2b^2)$ so that $a/b$ is literally a convergent of $x$.',
    whyItWorks:
      'Iteratively taking integer parts and inverting fractional remainders encodes $x$ as a product of determinant-$(-1)$ matrices. Taking determinants guarantees that the convergents $p_k/q_k$ are reduced and alternate above and below $x$ with error under $1/(q_k q_{k+1})$.\n\nLegendre’s criterion supplies the converse: any reduced fraction within $1/(2b^2)$ of $x$ must appear among these convergents, explaining why every Pell solution of $\\sqrt{d}$ is a convergent.',
    steps: [
      {
        label: '1. Floor Iteration, Euclidean Quotients & Matrix Recurrence',
        math: [
          'x_0 := x,\\; a_k := \\lfloor x_k \\rfloor,\\; x_{k+1} := \\frac{1}{x_k - a_k} > 1 \\quad (x_k \\notin \\mathbb{Z})',
          '\\begin{pmatrix} p_k & p_{k-1} \\\\ q_k & q_{k-1} \\end{pmatrix} = \\begin{pmatrix} a_0 & 1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} a_1 & 1 \\\\ 1 & 0 \\end{pmatrix}\\cdots\\begin{pmatrix} a_k & 1 \\\\ 1 & 0 \\end{pmatrix}, \\qquad x = \\frac{x_{k+1} p_k + p_{k-1}}{x_{k+1} q_k + q_{k-1}}',
        ],
        note: 'For rational $x = r_0/r_1$, the $a_k$ are the Euclidean quotients of Theorem 1.10 so the process terminates; for irrational $x$, every $x_k \\notin \\mathbb{Z}$ so it continues forever. Induction by right-multiplying by $\\begin{pmatrix} a_k & 1 \\\\ 1 & 0 \\end{pmatrix}$ proves both recurrences and the tail identity for $x$.',
        tag: 'thm-11.19-mat',
        chips: [{ text: 'Matrix product det = (−1)ᵏ⁺¹', tone: 'blue' }],
      },
      {
        label: '2. Unimodular Determinant, Coprimality & Alternating Bracketing',
        math: [
          'p_k q_{k-1} - q_k p_{k-1} = (-1)^{k+1} = (-1)^{k-1} \\implies \\gcd(p_k, q_k) = 1',
          'C_k - C_{k-1} = \\frac{(-1)^{k-1}}{q_k q_{k-1}}, \\qquad C_k - C_{k-2} = \\frac{(-1)^k a_k}{q_k q_{k-2}} \\implies C_0 < C_2 < \\dots < C_3 < C_1',
        ],
        note: 'Taking determinants yields $p_k q_{k-1} - q_k p_{k-1} = (-1)^{k-1}$, immediately forcing $\\gcd(p_k, q_k) = 1$. Dividing by $q_k q_{k-1}$ shows consecutive convergents alternate with shrinking gaps, while $p_k q_{k-2} - q_k p_{k-2} = (-1)^k a_k$ makes even convergents increase and odd convergents decrease.',
        isKeyManipulation: true,
        tag: 'thm-11.19-det',
        chips: [
          { text: 'pₖqₖ₋₁ − qₖpₖ₋₁ = (−1)ᵏ⁻¹', tone: 'green' },
          { text: 'C₀ < C₂ < ⋯ < C₃ < C₁', tone: 'violet' },
        ],
      },
      {
        label: '3. Exact Tail Remainder and Tight Error Bound',
        math: [
          'x - \\frac{p_k}{q_k} = \\frac{x_{k+1} p_k + p_{k-1}}{x_{k+1} q_k + q_{k-1}} - \\frac{p_k}{q_k} = \\frac{(-1)^k}{q_k(x_{k+1} q_k + q_{k-1})}',
          'x_{k+1} > a_{k+1} \\implies x_{k+1} q_k + q_{k-1} > a_{k+1} q_k + q_{k-1} = q_{k+1} \\implies \\left|x - \\frac{p_k}{q_k}\\right| < \\frac{1}{q_k q_{k+1}}',
        ],
        note: 'The sign $(-1)^k$ places $x$ strictly above every even convergent $C_{2m}$ and strictly below every odd convergent $C_{2m+1}$. Since $x_{k+1} > \\lfloor x_{k+1} \\rfloor = a_{k+1}$, the denominator exceeds $q_k q_{k+1}$, yielding $|x - p_k/q_k| < 1/(q_k q_{k+1}) < 1/q_k^2$.',
        isKeyManipulation: true,
        tag: 'thm-11.19-err',
        chips: [{ text: '|x − pₖ/qₖ| < 1 / (qₖ qₖ₊₁)', tone: 'blue' }],
      },
      {
        label: '4. Proof of Legendre’s Criterion (Foundation for Pell in Thm 11.16)',
        math: [
          '\\frac{a}{b} = [a_0; a_1, \\dots, a_k] = \\frac{p_k}{q_k} \\;\\text{ with }\\; x - \\frac{a}{b} = \\frac{(-1)^k \\theta}{b^2} \\quad \\left(0 < \\theta < \\frac{1}{2}\\right)',
          'x = \\frac{\\omega p_k + p_{k-1}}{\\omega q_k + q_{k-1}} \\implies \\omega = \\frac{1}{\\theta} - \\frac{q_{k-1}}{b} > 2 - 1 = 1 \\implies x = [a_0; \\dots, a_k, \\omega]',
        ],
        note: 'If $x = a/b$, then $a/b$ is the final convergent of its own finite continued fraction. Otherwise expand $a/b = [a_0; a_1, \\dots, a_k]$, adjusting the parity of $k$ via $[\\dots, a_k] = [\\dots, a_k - 1, 1]$ so $(-1)^k$ matches the sign of $x - a/b$, giving $0 < \\theta < 1/2$.\n\nHere $0 \\le q_{k-1} \\le q_k = b$, with equality only at $k = 1, b = 1$. Solving $x = (\\omega p_k + p_{k-1})/(\\omega q_k + q_{k-1})$ for $p_k/q_k = a/b$ yields $\\omega = 1/\\theta - q_{k-1}/b > 2 - 1 = 1$, so expanding $\\omega$ exhibits $a/b$ as a convergent of $x$.',
        isKeyManipulation: true,
        tag: 'thm-11.19-leg',
        chips: [{ text: '|x − a/b| < 1/(2b²) ⇒ convergent', tone: 'gold' }],
      },
    ],
    takeaway:
      'Continued fractions extend Euclid’s Algorithm to all real numbers, and Legendre’s criterion ($|x - a/b| < \\frac{1}{2b^2} \\implies a/b$ is a convergent) is the bridge showing that every solution to $x^2 - dy^2 = \\pm 1$ appears among the convergents of $\\sqrt{d}$ in Theorem 11.16.',
    pitfall:
      'The constant $1/(2b^2)$ in Legendre’s criterion cannot be relaxed to $1/b^2$. For $\\sqrt{2} = [1; \\overline{2}]$, the fraction $4/3$ satisfies $|\\sqrt{2} - 4/3| \\approx 0.0809 < 1/9$, yet $4/3$ is not a convergent of $\\sqrt{2}$.\n\nAlso remember that finite rational continued fractions have two forms, $[a_0; \\dots, a_m] = [a_0; \\dots, a_m - 1, 1]$ for $a_m \\ge 2$, whereas infinite expansions of irrational numbers are unique.',
    relations: [
      { kind: 'requires', target: '1/thm-1.10' },
      { kind: 'motivates', target: '11/thm-11.16' },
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 413,
    source: 'Curriculum Pillar · Algorithmic Pell Solver',
    statement:
      'For any non-square integer $d > 1$, the simple continued fraction of $\\sqrt{d}$ is periodic immediately after $a_0 = \\lfloor \\sqrt{d} \\rfloor$: $\\sqrt{d} = [a_0;\\, \\overline{a_1, a_2, \\dots, a_{L-1}, 2a_0}]$ with palindromic middle $(a_1, \\dots, a_{L-1})$ and minimal period $L \\ge 1$. Let $p_k / q_k$ be its $k$-th convergent ($p_{-1} = 1, q_{-1} = 0;\\; p_0 = a_0, q_0 = 1$). Then: (1) if $L$ is even, $(p_{L-1}, q_{L-1})$ is the fundamental solution of $x^2 - d y^2 = +1$, and $x^2 - d y^2 = -1$ has no integer solution; (2) if $L$ is odd, $(p_{L-1}, q_{L-1})$ is the fundamental solution of $x^2 - d y^2 = -1$, and $(p_{2L-1}, q_{2L-1})$ is the fundamental solution of $x^2 - d y^2 = +1$.',
    keyIdea:
      'Every positive solution of $|x^2 - dy^2| = 1$ approximates $\\sqrt{d}$ within $1/(2y^2)$, so Legendre’s criterion forces $x/y$ to be a convergent $p_k/q_k$ of $\\sqrt{d}$.\n\nTracking the exact integer recurrence for $(P_k, Q_k)$ shows $Q_k = 1$ precisely at multiples of the period $L$, yielding both the fundamental solution and the period-parity criterion for negative Pell.',
    whyItWorks:
      'Rewriting $x^2 - dy^2 = \\pm 1$ as $|x/y - \\sqrt{d}| = 1/(y(x + y\\sqrt{d})) < 1/(2y^2)$ shows that Pell solutions are unusually tight rational approximations to $\\sqrt{d}$. Continued fractions capture every such approximation, so computing one period of $\\sqrt{d}$ finds $(x_1, y_1)$ without trial and error.',
    steps: [
      {
        label: '1. Exact Integer Recurrence for √d = [a₀; a₁, a₂, …]',
        math: [
          'P_0 = 0,\\; Q_0 = 1,\\; a_0 = \\lfloor \\sqrt{d} \\rfloor; \\qquad P_{k+1} = a_k Q_k - P_k,\\quad Q_{k+1} = \\frac{d - P_{k+1}^2}{Q_k},\\quad a_{k+1} = \\left\\lfloor \\frac{a_0 + P_{k+1}}{Q_{k+1}} \\right\\rfloor',
          '\\alpha_k = \\frac{\\sqrt{d} + P_k}{Q_k}, \\qquad p_k = a_k p_{k-1} + p_{k-2}, \\qquad q_k = a_k q_{k-1} + q_{k-2}',
        ],
        note: 'By induction, $Q_k \\mid (d - P_k^2)$ at every step with $P_0 = 0$, $0 < P_k < \\sqrt{d}$ for $k \\ge 1$, and $0 < Q_k < 2\\sqrt{d}$. Only finitely many integer pairs $(P_k, Q_k)$ can occur, so the expansion is eventually periodic in exact integer arithmetic.\n\nBy Galois’s theorem on reduced quadratic irrationals (cited here without proof), the tail $\\alpha_1 = (\\sqrt{d} + a_0)/(d - a_0^2)$ is purely periodic with palindromic middle $(a_1, \\dots, a_{L-1})$.',
        isKeyManipulation: true,
        tag: 'cf-recurrence',
        chips: [{ text: 'Pure integer recurrence $(P_k, Q_k)$', tone: 'blue', tag: 'cf-recurrence' }],
      },
      {
        label: '2. Norm Identity pₖ² − d qₖ² = (−1)ᵏ⁺¹ Qₖ₊₁',
        math: [
          '\\sqrt{d} = \\frac{\\alpha_{k+1} p_k + p_{k-1}}{\\alpha_{k+1} q_k + q_{k-1}} \\implies p_k^2 - d q_k^2 = (-1)^{k+1} Q_{k+1}',
          'k \\ge 1:\\; Q_k = 1 \\iff P_k = a_0,\\; a_k = 2a_0 \\iff \\alpha_{k+1} = \\alpha_1 \\iff L \\mid k',
          'k = L \\implies Q_L = 1 \\implies p_{L-1}^2 - d q_{L-1}^2 = (-1)^L',
        ],
        note: 'Equating the rational and $\\sqrt{d}$-parts of $\\sqrt{d}(\\alpha_{k+1} q_k + q_{k-1}) = \\alpha_{k+1} p_k + p_{k-1}$ and substituting $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}$ yields the norm identity $p_k^2 - d q_k^2 = (-1)^{k+1} Q_{k+1}$.\n\nFor $k \\ge 1$, $\\alpha_k = (\\sqrt{d} + P_k)/Q_k$ is reduced, meaning its conjugate $(-\\sqrt{d} + P_k)/Q_k$ lies in $(-1, 0)$. Hence $Q_k = 1 \\iff \\sqrt{d} - 1 < P_k < \\sqrt{d} \\iff P_k = a_0 \\iff a_k = 2a_0 \\iff \\alpha_{k+1} = 1/(\\sqrt{d} - a_0) = \\alpha_1 \\iff L \\mid k$.',
        isKeyManipulation: true,
        tag: 'cf-norm',
        chips: [{ text: '$p_k^2 - d q_k^2 = (-1)^{k+1} Q_{k+1}$', tone: 'gold', tag: 'cf-norm' }],
      },
      {
        label: '3. Parity of Period L Governs Negative Pell Solvability',
        math: [
          'L \\text{ even}: \\; p_{mL-1}^2 - d q_{mL-1}^2 = (-1)^{mL} = +1 \\; (\\forall m \\ge 1) \\implies x^2 - dy^2 = -1 \\text{ unsolvable}',
          'L \\text{ odd}: \\; p_{L-1}^2 - d q_{L-1}^2 = -1 \\quad (\\text{fundamental } -1), \\qquad p_{2L-1}^2 - d q_{2L-1}^2 = +1 \\quad (\\text{fundamental } +1)',
        ],
        note: 'For any nonsquare $d \\ge 2$ and positive solution $(x, y)$ of $|x^2 - dy^2| = 1$, we have $\\frac{x}{y} + \\sqrt{d} = \\sqrt{d \\pm 1/y^2} + \\sqrt{d} \\ge \\sqrt{2 - 1} + \\sqrt{2} = 1 + \\sqrt{2} > 2$.\n\nIt follows that $|x/y - \\sqrt{d}| = \\frac{1}{y^2(x/y + \\sqrt{d})} < \\frac{1}{2y^2}$. By Legendre’s criterion in Theorem 11.19(c), $(x, y)$ must equal a convergent $(p_k, q_k)$ with $Q_{k+1} = 1$, forcing $k = mL - 1$ for some $m \\ge 1$.',
        isKeyManipulation: true,
        tag: 'cf-parity',
        chips: [
          { text: '$L$ odd $\\iff$ negative Pell solvable', tone: 'green', tag: 'cf-parity' },
        ],
      },
      {
        label: '4. Algorithmic Examples on d = 7, d = 13, and d = 34',
        math: [
          '\\sqrt{7} = [2;\\, \\overline{1, 1, 1, 4}] \\; (L = 4\\text{ even}) \\implies (p_3, q_3) = (8, 3) \\; (+1), \\; \\text{no } -1',
          '\\sqrt{13} = [3;\\, \\overline{1, 1, 1, 1, 6}] \\; (L = 5\\text{ odd}) \\implies (p_4, q_4) = (18, 5) \\; (-1), \\; (p_9, q_9) = (649, 180) \\; (+1)',
          '\\sqrt{34} = [5;\\, \\overline{1, 4, 1, 10}] \\; (L = 4\\text{ even}) \\implies (p_3, q_3) = (35, 6) \\; (+1), \\; \\text{explaining Thm 11.15’s obstruction}',
        ],
        note: 'Even large fundamental solutions such as $d = 61$ ($L = 11$, $(u_1, v_1) = (29718, 3805)$ and $(x_1, y_1) = (1766319049, 226153980)$) follow directly from $11$ integer steps of the recurrence.',
        tag: 'cf-examples',
        chips: [{ text: '$\\sqrt{34}$ has $L = 4$ (even) $\\implies$ no $-1$', tone: 'violet', tag: 'cf-examples' }],
      },
    ],
    takeaway:
      'Continued fractions make Pell’s equation algorithmic: iterate $(P_k, Q_k, a_k)$ until $a_L = 2a_0$, read the parity of $L$ for $-1$ solvability, and evaluate $(p_{L-1}, q_{L-1})$.',
    pitfall:
      'Do not take $(p_L, q_L)$ at $a_L = 2a_0$: the fundamental solution is the convergent one index earlier, $(p_{L-1}, q_{L-1})$, built from $a_0, a_1, \\dots, a_{L-1}$.',
    relations: [
      { kind: 'requires', target: '11/def-11.12' },
      { kind: 'requires', target: '11/thm-11.14' },
      { kind: 'requires', target: '11/thm-11.15' },
    ],
  },
  {
    id: 'thm-11.18',
    chapter: 11,
    badge: 'Thm 11.18',
    title: "Legendre's Three-Square Obstruction 4ᵃ(8b + 7)",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §13.3 Thm 13.5 (Sums of Three Squares)',
    priority: 'essential',
    statement:
      'No positive integer of the form $n = 4^a(8b + 7)$ ($a, b \\in \\mathbb{Z}_{\\ge 0}$) can be written as a sum of three integer squares $x^2 + y^2 + z^2$. Conversely, by **Legendre’s Three-Square Theorem** (1798), every nonnegative integer $n$ not of the form $4^a(8b + 7)$ is a sum of three integer squares, explaining why Lagrange’s Four-Square Theorem (proved later in Thm 11.17) requires four squares.',
    keyIdea:
      'Modulo $8$, squares lie in $\\{0, 1, 4\\}$, so three squares can never sum to $7 \\pmod{8}$. Whenever $4 \\mid (x^2 + y^2 + z^2)$, reducing modulo $4$ forces $x, y, z$ all even, letting us divide by $4$ repeatedly until $a = 0$ leaves $8b + 7$.',
    whyItWorks:
      'Three residues from $\\{0, 1, 4\\}$ modulo $8$ can produce $0, 1, 2, 3, 4, 5, 6$, omitting only $7 \\pmod{8}$. Scaling by $4^a$ cannot evade this obstruction because $x^2 + y^2 + z^2 \\equiv 0 \\pmod{4}$ forces every variable to be even, allowing us to cancel $4$ step by step down to $8b + 7$.',
    steps: [
      {
        label: '1. Base Case a = 0: Three Squares Modulo 8 Never Hit 7',
        math: [
          'x \\in \\mathbb{Z} \\implies x^2 \\equiv 0, 1, \\text{ or } 4 \\pmod{8}',
          'x^2 + y^2 + z^2 \\bmod 8 \\in \\{0, 1, 2, 3, 4, 5, 6\\} \\not\\ni 7 \\implies 8b + 7 \\neq x^2 + y^2 + z^2',
        ],
        note: 'Even squares reduce to $0$ or $4 \\pmod{8}$ and odd squares reduce to $1 \\pmod{8}$. Testing all sums of three elements from $\\{0, 1, 4\\}$ mod $8$ yields every residue except $7$, establishing the base case $a = 0$.',
        isKeyManipulation: true,
        tag: 'thm-11.18-mod8',
        chips: [{ text: 'Squares mod 8 ∈ {0, 1, 4}', tone: 'blue' }],
      },
      {
        label: '2. Parity Constraint Modulo 4 Forces x, y, z All Even',
        math: [
          'a \\ge 1 \\implies x^2 + y^2 + z^2 = 4^a(8b + 7) \\equiv 0 \\pmod{4}',
          'x^2, y^2, z^2 \\equiv 0 \\text{ or } 1 \\pmod{4} \\implies x^2 + y^2 + z^2 \\equiv (\\#\\text{ odd among } x, y, z) \\pmod{4} \\implies 2 \\mid x,\\; 2 \\mid y,\\; 2 \\mid z',
        ],
        note: 'Modulo $4$, each square is $0$ or $1$, so $x^2 + y^2 + z^2 \\pmod{4}$ simply counts the number of odd variables among $x, y, z$. Reaching $0 \\pmod{4}$ is possible only when all three are even, giving $x = 2x_1, y = 2y_1, z = 2z_1$.',
        isKeyManipulation: true,
        tag: 'thm-11.18-mod4',
        chips: [{ text: '4 | (x²+y²+z²) ⇒ x, y, z all even', tone: 'violet' }],
      },
      {
        label: '3. Descent on the Power a Down to the Blocked Case a = 0',
        math: [
          '(2x_1)^2 + (2y_1)^2 + (2z_1)^2 = 4^a(8b + 7) \\implies x_1^2 + y_1^2 + z_1^2 = 4^{a-1}(8b + 7)',
          '\\text{Repeat } a \\text{ times} \\implies x_a^2 + y_a^2 + z_a^2 = 8b + 7 \\quad (\\bot)',
        ],
        note: 'Dividing through by $4$ lowers the exponent from $a$ to $a - 1$ while preserving the form $4^{a-1}(8b + 7)$. Repeating $a$ times (or minimizing $a \\ge 0$) produces a three-square representation of $8b + 7$, contradicting Step 1.',
        isKeyManipulation: true,
        tag: 'thm-11.18-desc',
        chips: [{ text: 'Strip 4ᵃ ⇒ 8b + 7 (⊥)', tone: 'red' }],
      },
      {
        label: '4. Legendre Converse and Why Four Squares Suffice Everywhere',
        math: [
          'n = x^2 + y^2 + z^2 \\iff n \\neq 4^a(8b + 7) \\quad (\\text{Legendre, 1798})',
          '4^a(8b + 7) = (2^a)^2(8b + 6) + (2^a)^2 = (2^a u)^2 + (2^a v)^2 + (2^a w)^2 + (2^a)^2',
        ],
        note: 'Legendre proved via ternary quadratic forms that $4^a(8b + 7)$ is the only obstruction to three squares. Subtracting $(2^a)^2$ leaves $4^a(8b + 6)$, where $8b + 6 \\equiv 6 \\pmod{8}$ is a sum of three squares, which yields Lagrange’s Four-Square Theorem (proved independently in Thm 11.17).',
        tag: 'thm-11.18-leg',
        chips: [{ text: '4th square clears 4ᵃ(8b + 7)', tone: 'gold' }],
      },
    ],
    takeaway:
      'When testing whether $n$ can be a sum of three squares, divide out all factors of $4$ first: if the odd or $2 \\pmod{4}$ quotient lands on $7 \\pmod{8}$, no representation exists.',
    pitfall:
      'Do not forget the $4^a$ factor: integers such as $28 = 4 \\cdot 7$ and $60 = 4 \\cdot 15$ are not $7 \\pmod{8}$, yet they still cannot be sums of three squares. Conversely, $4 \\mid n$ alone is not an obstruction, since $4 = 2^2 + 0^2 + 0^2$ and $12 = 2^2 + 2^2 + 2^2$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.2' },
      { kind: 'motivates', target: '11/thm-11.17' },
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    source: 'Lagrange (1770) · Burton §13.3',
    statement:
      'Every nonnegative integer $n \\ge 0$ can be written as the sum of four integer squares: $n = a^2 + b^2 + c^2 + d^2$ with $a, b, c, d \\in \\mathbb{Z}$.',
    keyIdea:
      'Euler’s Four-Square Identity makes four-square sums multiplicative and reduces the theorem to odd primes $p$. Next, Pigeonhole produces $a^2 + b^2 + 1 = mp$ with $1 \\le m < p$, and infinite descent via quaternion multiplication shrinks $m$ down to $1$.',
    whyItWorks:
      'Two squares fail on primes $p \\equiv 3 \\pmod{4}$, and three squares fail on $4^a(8b + 7)$. With four squares, Pigeonhole already gives a small multiple $mp$ of any odd prime $p$ as a sum of four squares, and the multiplicative quaternion norm lets us divide out the multiplier $m$ by reducing coordinates modulo $m$.',
    steps: [
      {
        label: '1. Euler’s Four-Square Identity Reduces to Primes',
        math: [
          '(a_1^2 + a_2^2 + a_3^2 + a_4^2)(b_1^2 + b_2^2 + b_3^2 + b_4^2) = c_1^2 + c_2^2 + c_3^2 + c_4^2',
          'c_1 = a_1 b_1 + a_2 b_2 + a_3 b_3 + a_4 b_4, \\quad c_2 = a_2 b_1 - a_1 b_2 - a_3 b_4 + a_4 b_3',
          'c_3 = a_3 b_1 - a_1 b_3 + a_2 b_4 - a_4 b_2, \\quad c_4 = a_4 b_1 - a_1 b_4 - a_2 b_3 + a_3 b_2',
        ],
        note: 'Just as the complex norm preserves sums of two squares, the quaternion product $q_a \\overline{q_b} = c_1 + c_2 i + c_3 j + c_4 k$ satisfies $N(q_a)N(q_b) = N(q_a \\overline{q_b})$. Since $0 = 0^2+0^2+0^2+0^2$, $1 = 1^2+0^2+0^2+0^2$, and $2 = 1^2+1^2+0^2+0^2$ hold immediately, it suffices to represent every odd prime $p$.',
        tag: 'lag-euler',
        chips: [{ text: 'Quaternion norm reduces $n$ to odd prime $p$', tone: 'blue', tag: 'lag-euler' }],
      },
      {
        label: '2. Pigeonhole Produces a Small Multiple mp = a² + b² + c² + d²',
        math: [
          'A = \\{x^2 \\bmod p : 0 \\le x \\le \\tfrac{p-1}{2}\\}, \\quad B = \\{-1 - y^2 \\bmod p : 0 \\le y \\le \\tfrac{p-1}{2}\\}',
          '|A| + |B| = (p + 1) > p \\implies x^2 + y^2 + 1^2 + 0^2 = mp \\quad \\text{with } 1 \\le m < p',
        ],
        note: 'Both $A$ and $B$ have $(p + 1)/2$ distinct residues mod $p$, so $|A| + |B| = p + 1 > p$. By the Pigeonhole Principle they intersect, giving $x^2 + y^2 + 1 = mp$ with $0 < mp \\le 2((p-1)/2)^2 + 1 < p^2$, hence $1 \\le m < p$.',
        isKeyManipulation: true,
        tag: 'lag-php',
        chips: [{ text: '$x^2 + y^2 + 1 = mp$ ($1 \\le m < p$)', tone: 'gold', tag: 'lag-php' }],
      },
      {
        label: '3. Infinite Descent Shrinks the Multiplier m Down to 1',
        math: [
          'm \\text{ even}:\\; x_1 \\equiv x_2,\\; x_3 \\equiv x_4 \\pmod{2} \\implies \\left(\\frac{x_1+x_2}{2}\\right)^2 + \\left(\\frac{x_1-x_2}{2}\\right)^2 + \\left(\\frac{x_3+x_4}{2}\\right)^2 + \\left(\\frac{x_3-x_4}{2}\\right)^2 = \\frac{m}{2}p',
          'm > 1 \\text{ odd}:\\; r_i \\equiv x_i \\pmod{m},\\; |r_i| < \\frac{m}{2} \\implies \\sum_{i=1}^4 r_i^2 = m m_1 \\; (0 < m_1 < m)',
          'q_x \\equiv q_r \\pmod{m} \\implies q_x \\overline{q_r} = c_1 + c_2 i + c_3 j + c_4 k \\equiv q_r \\overline{q_r} = m m_1 \\equiv 0 \\pmod{m} \\implies m_1 p = \\sum_{i=1}^4 (c_i/m)^2',
        ],
        note: 'Take the least $m \\ge 1$ with $mp = \\sum x_i^2$. If $m$ is even, then $\\sum x_i^2$ is even, so $0, 2,$ or $4$ of the $x_i$ are odd. Pairing same-parity coordinates and dividing by $2$ replaces $m$ by $m/2$, contradicting minimality.\n\nIf $m > 1$ is odd, choose remainders $r_i \\equiv x_i \\pmod{m}$ with $|r_i| < m/2$. Then $\\sum r_i^2 = m m_1 < m^2$. Here $m_1 > 0$, because $m \\mid x_i$ for all $i$ would force $m^2 \\mid mp$ and contradict $1 < m < p$.\n\nReducing Step 1’s quaternion product modulo $m$ gives $q_x \\overline{q_r} \\equiv q_r \\overline{q_r} = N(q_r) = m m_1 \\equiv 0 \\pmod{m}$, so $m$ divides every $c_i$. Dividing by $m^2$ yields $m_1 p = \\sum (c_i/m)^2$ with $0 < m_1 < m$, forcing $m = 1$.',
        isKeyManipulation: true,
        tag: 'lag-desc',
        chips: [{ text: 'Descent forces $m = 1 \\implies p = \\sum x_i^2$', tone: 'green', tag: 'lag-desc' }],
      },
    ],
    takeaway:
      'Every nonnegative integer is a sum of four squares, whereas integers of the form $4^a(8b + 7)$ require all four. The proof is a standard model of combining Pigeonhole, a multiplicative norm identity, and descent.',
    pitfall:
      'Remember that $0^2$ is allowed in Lagrange’s Four-Square Theorem: $7 = 2^2 + 1^2 + 1^2 + 1^2$ uses four positive squares, while $5 = 2^2 + 1^2 + 0^2 + 0^2$ needs zeros. Indeed, $1, 2, 3, 5, 6, 8, 9, 11, 14, 17, 24, 29, 32,$ and $41$ cannot be written as four positive squares.\n\nIn the descent proof itself, never skip the even-$m$ halving branch. Choosing balanced remainders $|r_i| < m/2$ strictly requires $m$ to be odd, because even $m$ permits half-integer remainders $|r_i| = m/2$.',
  },
];
