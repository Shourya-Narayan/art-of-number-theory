import type { ProofItemData } from './types';

export const CH04_THEORY_ITEMS: ProofItemData[] = [
  {
    id: 'def-4.1',
    chapter: 4,
    badge: 'Def 4.1',
    title: 'Congruence Modulo m',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    page: 139,
    statement:
      'Let $m \\ge 1$ be a positive integer (the modulus). Two integers $a$ and $b$ are congruent modulo $m$, written $a \\equiv b \\pmod{m}$, if $m \\mid (a - b)$, i.e., $a - b = km$ for some $k \\in \\mathbb{Z}$. Otherwise $a$ and $b$ are incongruent modulo $m$, written $a \\not\\equiv b \\pmod{m}$. By Theorem 1.3, every $a \\in \\mathbb{Z}$ is congruent modulo $m$ to a unique $r \\in \\{0, 1, \\dots, m - 1\\}$, called the least nonnegative residue of $a$ modulo $m$.',
    keyIdea:
      'Quotient out all multiples of $m$ so every residue class $[r]_m = r + m\\mathbb{Z}$ behaves as a single element of the finite wheel $\\mathbb{Z}/m\\mathbb{Z}$.',
    steps: [
      {
        label: '1. Divisibility Definition of Congruence',
        math: ['a \\equiv b \\pmod{m} \\iff m \\mid (a - b) \\iff \\exists\\, k \\in \\mathbb{Z},\\; a = b + km'],
        note: 'Switching from equality in $\\mathbb{Z}$ to congruence modulo $m$ collapses infinitely many multiples of $m$ to $0$.',
        tag: 'def',
        chips: [
          { text: '$a \\equiv b \\pmod{m}$', tone: 'blue', tag: 'def' },
          { text: '$m \\mid (a - b)$', tone: 'gold', tag: 'def' },
        ],
      },
      {
        label: '2. Unique Least Nonnegative Residue via Division Algorithm',
        math: ['a = qm + r,\\quad 0 \\le r \\le m - 1 \\implies a \\equiv r \\pmod{m}'],
        note: 'By Theorem 1.3 (Division Algorithm), every integer falls into exactly one of the $m$ residue buckets $\\{0, 1, \\dots, m - 1\\}$.',
        isKeyManipulation: true,
        tag: 'residue',
        chips: [
          { text: '$r \\in \\{0, 1, \\dots, m-1\\}$', tone: 'green', tag: 'residue' },
          { text: '$[r]_m = r + m\\mathbb{Z}$', tone: 'violet', tag: 'residue' },
        ],
      },
      {
        label: '3. Two Driving Engines of Chapter 4',
        math: ['R \\mapsto R + c,\\; aR \\;(\\text{for } R = \\mathbb{Z}/m\\mathbb{Z},\\; \\gcd(a, m) = 1), \\qquad \\mathbb{Z}/M\\mathbb{Z} \\cong \\prod_{i=1}^k \\mathbb{Z}/m_i\\mathbb{Z} \\;\\bigl(M = \\prod_{i=1}^k m_i\\text{ pairwise coprime}\\bigr)'],
        note: 'Almost every modular proof uses either bijection/collapse of residue sets (shifting or coprime scaling on $\\mathbb{Z}/m\\mathbb{Z}$) or orthogonal CRT coordinate decomposition across pairwise coprime moduli $m_i$.',
        tag: 'engines',
        chips: [
          { text: '$\\mathbb{Z}/m\\mathbb{Z}$', tone: 'blue', tag: 'engines' },
          { text: '$a \\not\\equiv b \\pmod{m}$', tone: 'red', tag: 'engines' },
        ],
      },
    ],
    takeaway:
      'Choosing a modulus $m$ compresses divisibility losslessly onto $m$ residue classes: every multiple of $m$ vanishes while $+$, $-$, and $\\times$ remain exact.',
    relations: [
      { kind: 'requires', target: '1/thm-1.3' },
    ],
  },
  {
    id: 'thm-4.2',
    chapter: 4,
    badge: 'Thm 4.2',
    title: 'Equivalence, Ring Compatibility, and Polynomial Invariance',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'both',
    page: 140,
    statement:
      'Let $m \\ge 1$ and $a, b, c, d \\in \\mathbb{Z}$. (1) Equivalence Relation: Congruence modulo $m$ is reflexive ($a \\equiv a$), symmetric ($a \\equiv b \\implies b \\equiv a$), and transitive ($a \\equiv b, b \\equiv c \\implies a \\equiv c$), partitioning $\\mathbb{Z}$ into $m$ disjoint residue classes $\\overline{0}, \\overline{1}, \\dots, \\overline{m-1}$ forming $\\mathbb{Z}/m\\mathbb{Z}$. (2) Arithmetic Compatibility: If $a \\equiv b \\pmod{m}$ and $c \\equiv d \\pmod{m}$, then $a \\pm c \\equiv b \\pm d \\pmod{m}$, $ac \\equiv bd \\pmod{m}$, $ka \\equiv kb \\pmod{m}$ ($\\forall k \\in \\mathbb{Z}$), and $a^n \\equiv b^n \\pmod{m}$ for every integer $n \\ge 0$; moreover, if $n \\mid m$ ($n \\ge 1$) and $a \\equiv b \\pmod{m}$, then $a \\equiv b \\pmod{n}$. (3) Polynomial Congruence Invariance: For any $P(X) = \\sum_{j=0}^{s} c_j X^j \\in \\mathbb{Z}[X]$, $a \\equiv b \\pmod{m} \\implies P(a) \\equiv P(b) \\pmod{m}$.',
    keyIdea:
      'Write $a = b + km$ and $c = d + \\ell m$ to verify that $+$, $-$, $\\times$, powers, and any integer polynomial preserve congruences modulo $m$.',
    steps: [
      {
        label: '1. Equivalence Relation Axioms',
        math: [
          'm \\mid 0 = a - a, \\qquad m \\mid (a - b) \\iff m \\mid (b - a)',
          'm \\mid (a - b) \\text{ and } m \\mid (b - c) \\implies m \\mid ((a - b) + (b - c)) = a - c',
        ],
        note: 'Reflexivity, symmetry, and transitivity follow immediately from basic divisibility (Theorem 1.5), partitioning $\\mathbb{Z}$ into $\\mathbb{Z}/m\\mathbb{Z}$.',
        tag: 'equiv',
        chips: [{ text: '$\\mathbb{Z}/m\\mathbb{Z}$', tone: 'blue', tag: 'equiv' }],
      },
      {
        label: '2. Ring Compatibility & Divisor Projection',
        math: [
          'a = b + km,\\; c = d + \\ell m \\implies (a \\pm c) - (b \\pm d) = (k \\pm \\ell)m',
          'ac - bd = (b + km)(d + \\ell m) - bd = (kd + b\\ell + k\\ell m)m',
        ],
        note: 'Both differences are multiples of $m$. Induction on $n \\ge 0$ (base $a^0 = 1 = b^0$) gives $a^n \\equiv b^n \\pmod{m}$, and $n \\mid m \\mid (a - b)$ gives $a \\equiv b \\pmod{n}$.',
        tag: 'ring',
        chips: [
          { text: '$ac \\equiv bd \\pmod{m}$', tone: 'green', tag: 'ring' },
          { text: '$a^n \\equiv b^n \\pmod{m}$', tone: 'gold', tag: 'ring' },
        ],
      },
      {
        label: '3. Polynomial Congruence Invariance [*]',
        math: ['P(a) = \\sum_{j=0}^{s} c_j a^j \\equiv \\sum_{j=0}^{s} c_j b^j = P(b) \\pmod{m}'],
        note: 'Apply $a^j \\equiv b^j \\pmod{m}$, multiply each term by $c_j \\in \\mathbb{Z}$, and sum over $j = 0, \\dots, s$.',
        isKeyManipulation: true,
        tag: 'poly',
        chips: [
          { text: '$P(a) \\equiv P(b) \\pmod{m}$', tone: 'violet', tag: 'poly' },
          { text: '$(a - b) \\mid (P(a) - P(b))$', tone: 'blue', tag: 'poly' },
        ],
      },
      {
        label: '4. Immediate Corollaries: Divisibility Tests & Euler Obstruction',
        math: [
          '10 \\equiv 1 \\pmod{9},\\; 10 \\equiv -1 \\pmod{11},\\; 10^3 \\equiv -1 \\pmod{1001}',
          '|P(n_0)| = p \\implies P(n_0 + kp) \\equiv P(n_0) \\equiv 0 \\pmod{p}',
        ],
        note: 'Evaluating $N = \\sum d_j 10^j$ recovers Theorem 3.8 in one line; for non-constant $P \\in \\mathbb{Z}[X]$, $|P(n_0 + kp)| \\to \\infty$ forces composite multiples of $p$ (e.g., $P(n) = n^2 + n + 41$ gives $P(41) = 41 \\cdot 43$ and $P(40) = 41^2$).',
        tag: 'cor',
        chips: [
          { text: '$P(n_0 + kp) \\equiv 0 \\pmod{p}$', tone: 'red', tag: 'cor' },
          { text: '$P(41) = 41 \\cdot 43$', tone: 'gold', tag: 'cor' },
        ],
      },
    ],
    takeaway:
      'Polynomial invariance $a \\equiv b \\pmod{m} \\implies P(a) \\equiv P(b) \\pmod{m}$ simultaneously generates every decimal block test and proves Euler’s obstruction against prime-generating polynomials.',
    relations: [
      { kind: 'requires', target: '1/thm-1.5' },
      { kind: 'requires', target: '4/def-4.1' },
      { kind: 'generalizes', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'thm-4.3',
    chapter: 4,
    badge: 'Thm 4.3',
    title: 'The Modular Cancellation Law',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 141,
    statement:
      'Let $m \\ge 1$ and $a, b, c \\in \\mathbb{Z}$, and set $d = \\gcd(c, m)$. Then $ca \\equiv cb \\pmod{m} \\iff a \\equiv b \\pmod{\\frac{m}{d}}$. In particular, if $\\gcd(c, m) = 1$, then $ca \\equiv cb \\pmod{m} \\iff a \\equiv b \\pmod{m}$.',
    keyIdea:
      'Divide $m \\mid c(a - b)$ through by $d = \\gcd(c, m)$ to get coprime factors $(c/d)$ and $(m/d)$, then apply Euclid’s Lemma.',
    steps: [
      {
        label: '1. Rewrite as Divisibility',
        math: ['ca \\equiv cb \\pmod{m} \\iff m \\mid c(a - b) \\iff c(a - b) = km'],
        note: 'Unpacking $ca \\equiv cb \\pmod m$ into $m \\mid c(a - b)$ turns modular cancellation back into ordinary divisibility, showing immediately why you MUST shrink the modulus by $d = \\gcd(c, m)$!',
        tag: 'unpack',
        chips: [{ text: '$m \\mid c(a - b)$', tone: 'blue', tag: 'unpack' }],
      },
      {
        label: '2. Divide Through by d = gcd(c, m) [*]',
        math: ['d = \\gcd(c, m) \\ge 1 \\implies \\frac{m}{d} \\Bigm| \\frac{c}{d}(a - b), \\qquad \\gcd\\!\\left(\\frac{c}{d}, \\frac{m}{d}\\right) = 1'],
        note: 'Dividing both sides by $d$ strips the shared factor and leaves $c/d$ and $m/d$ coprime by Theorem 1.8(b).',
        isKeyManipulation: true,
        tag: 'strip',
        chips: [
          { text: '$d = \\gcd(c, m)$', tone: 'gold', tag: 'strip' },
          { text: '$\\gcd(c/d, m/d) = 1$', tone: 'green', tag: 'strip' },
        ],
      },
      {
        label: '3. Apply Euclid’s Lemma',
        math: ['\\frac{m}{d} \\Bigm| \\frac{c}{d}(a - b) \\iff \\frac{m}{d} \\Bigm| (a - b) \\iff a \\equiv b \\pmod{\\frac{m}{d}}'],
        note: 'By Euclid’s Lemma (Theorem 1.8(d)), the coprime factor $c/d$ cancels cleanly; when $d = 1$, the modulus $m$ is completely preserved.',
        tag: 'euclid',
        chips: [
          { text: '$a \\equiv b \\pmod{m/d}$', tone: 'violet', tag: 'euclid' },
          { text: '$d = 1 \\implies \\bmod m$', tone: 'blue', tag: 'euclid' },
        ],
      },
    ],
    takeaway:
      'Canceling $c$ from $ca \\equiv cb \\pmod{m}$ always shrinks the modulus to $m/\\gcd(c, m)$; only factors coprime to $m$ cancel without shrinking the modulus.',
    pitfall:
      'Illegal cancellation: from $2x \\equiv 2y \\pmod{6}$, you may NOT deduce $x \\equiv y \\pmod{6}$, only $x \\equiv y \\pmod{3}$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '4/def-4.1' },
    ],
  },
  {
    id: 'def-4.4',
    chapter: 4,
    badge: 'Def 4.4',
    title: 'Complete and Reduced Residue Systems',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    page: 141,
    statement:
      'Let $m \\ge 1$ be an integer. (1) A set $S = \\{r_1, r_2, \\dots, r_m\\}$ of $m$ integers is a complete residue system (CRS) modulo $m$ if every integer is congruent modulo $m$ to exactly one $r_i \\in S$ (equivalently, $r_i \\not\\equiv r_j \\pmod{m}$ for all $i \\ne j$). The canonical CRS is $\\{0, 1, \\dots, m - 1\\}$; for odd $m$, $\\{-\\frac{m-1}{2}, \\dots, 0, \\dots, \\frac{m-1}{2}\\}$ is the least-absolute CRS. (2) A set $R = \\{u_1, u_2, \\dots, u_{\\varphi(m)}\\}$ is a reduced residue system (RRS) modulo $m$ if $\\gcd(u_i, m) = 1$ for every $i$, the elements $u_i$ are pairwise incongruent modulo $m$, and every integer $x$ with $\\gcd(x, m) = 1$ is congruent modulo $m$ to some $u_i$. Here $\\varphi(m) = |\\{1 \\le k \\le m : \\gcd(k, m) = 1\\}|$ is Euler’s totient function.',
    keyIdea:
      'A CRS picks one representative from every class of $\\mathbb{Z}/m\\mathbb{Z}$ ($m$ elements); an RRS keeps only the invertible unit classes $(\\mathbb{Z}/m\\mathbb{Z})^\\times$ ($\\varphi(m)$ elements).',
    steps: [
      {
        label: '1. Complete Residue System (CRS)',
        math: ['|S| = m, \\qquad r_i \\not\\equiv r_j \\pmod{m} \\;\\; (\\forall\\, i \\ne j)'],
        note: 'Canonical CRS is $\\{0, 1, \\dots, m - 1\\}$; for odd $m$, the least-absolute CRS $\\{-\\frac{m-1}{2}, \\dots, \\frac{m-1}{2}\\}$ keeps powers small and symmetric.',
        tag: 'crs',
        chips: [
          { text: '$|S| = m$', tone: 'blue', tag: 'crs' },
          { text: '$\\{0, \\pm 1, \\dots, \\pm \\frac{m-1}{2}\\}$', tone: 'green', tag: 'crs' },
        ],
      },
      {
        label: '2. Reduced Residue System (RRS) & Euler Totient',
        math: ['R = \\{u_1, \\dots, u_{\\varphi(m)}\\}, \\qquad \\gcd(u_i, m) = 1, \\qquad \\varphi(m) = |\\{1 \\le k \\le m : \\gcd(k, m) = 1\\}|'],
        note: 'An RRS consists of exactly one representative from each invertible residue class modulo $m$; for $m = 12$, the canonical RRS is $\\{1, 5, 7, 11\\}$ with $\\varphi(12) = 4$.',
        isKeyManipulation: true,
        tag: 'rrs',
        chips: [
          { text: '$|R| = \\varphi(m)$', tone: 'violet', tag: 'rrs' },
          { text: '$\\varphi(12) = 4$', tone: 'gold', tag: 'rrs' },
        ],
      },
      {
        label: '3. Numerical Check & Binary Exponentiation',
        math: [
          '100 = 64 + 32 + 4: \\quad 3^2 \\equiv 9,\\; 3^4 \\equiv 13,\\; 3^8 \\equiv -1,\\; 3^{16} \\equiv 1 \\pmod{17}',
          '3^{100} = 3^{64} \\cdot 3^{32} \\cdot 3^4 \\equiv 1 \\cdot 1 \\cdot 13 \\equiv 13 \\pmod{17}',
        ],
        note: 'Choosing least-absolute residues ($16 \\equiv -1 \\pmod{17}$) and repeated squaring evaluates large modular powers in $\\mathcal{O}(\\log e)$ steps.',
        tag: 'binexp',
        chips: [{ text: '$3^{100} \\equiv 13 \\pmod{17}$', tone: 'blue', tag: 'binexp' }],
      },
    ],
    takeaway:
      'Use the least-absolute CRS $\\{0, \\pm 1, \\dots, \\pm \\frac{m-1}{2}\\}$ to minimize arithmetic in polynomial/power checks, and reserve RRS for multiplicative arguments.',
    relations: [
      { kind: 'requires', target: '4/def-4.1' },
    ],
  },
  {
    id: 'thm-4.5',
    chapter: 4,
    badge: 'Thm 4.5',
    title: 'Linear Congruence Criterion and Exact Solution Count',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    page: 142,
    statement:
      'Let $m \\ge 1$, $a, b \\in \\mathbb{Z}$, and $d = \\gcd(a, m)$. The linear congruence $ax \\equiv b \\pmod{m}$ admits an integer solution $x$ if and only if $d \\mid b$. When $d \\mid b$, it has exactly $d$ incongruent solutions modulo $m$, given by $x \\equiv x_0 + k \\frac{m}{d} \\pmod{m}$ for $k = 0, 1, \\dots, d - 1$, where $x_0$ is the unique solution modulo $m/d$ to $(a/d)x \\equiv b/d \\pmod{m/d}$. In particular, when $\\gcd(a, m) = 1$, $ax \\equiv b \\pmod{m}$ has a unique solution modulo $m$.',
    keyIdea:
      'Translate $ax \\equiv b \\pmod{m}$ into the linear Diophantine equation $ax + my = b$, divide by $d = \\gcd(a, m)$, solve uniquely mod $m/d$, and lift to $d$ residues mod $m$.',
    steps: [
      {
        label: '1. Equivalence to Linear Diophantine Equation',
        math: ['\\bigl(\\exists\\, x \\in \\mathbb{Z}:\\; ax \\equiv b \\pmod{m}\\bigr) \\iff \\bigl(\\exists\\, x, y \\in \\mathbb{Z}:\\; ax + my = b\\bigr) \\iff d = \\gcd(a, m) \\mid b'],
        note: 'By Theorem 1.12, the Diophantine equation $ax + my = b$ is solvable in integers if and only if $d = \\gcd(a, m)$ divides $b$.',
        tag: 'dioph',
        chips: [{ text: '$d = \\gcd(a, m) \\mid b$', tone: 'blue', tag: 'dioph' }],
      },
      {
        label: '2. Reduce Modulo m/d & Find x₀ via Bézout',
        math: [
          '\\frac{a}{d} x \\equiv \\frac{b}{d} \\pmod{\\frac{m}{d}}, \\qquad \\frac{a}{d} u + \\frac{m}{d} v = 1 \\implies x_0 = \\frac{b}{d} u',
        ],
        note: 'Since $\\gcd(a/d, m/d) = 1$, Bézout’s Identity (Theorem 1.7) gives $u, v \\in \\mathbb{Z}$, producing $x_0$ that is unique modulo $m/d$ by Theorem 4.3.',
        isKeyManipulation: true,
        tag: 'bezout',
        chips: [
          { text: '$x \\equiv x_0 \\pmod{m/d}$', tone: 'green', tag: 'bezout' },
          { text: '$x_0 = (b/d)u$', tone: 'gold', tag: 'bezout' },
        ],
      },
      {
        label: '3. Count Exactly d Incongruent Lifts Modulo m',
        math: [
          'x = x_0 + k\\frac{m}{d}, \\qquad x_0 + k_1\\frac{m}{d} \\equiv x_0 + k_2\\frac{m}{d} \\pmod{m} \\iff d \\mid (k_1 - k_2)',
        ],
        note: 'Therefore $k \\in \\{0, 1, \\dots, d - 1\\}$ produces exactly $d$ pairwise incongruent solutions modulo $m$; when $d = 1$, the solution is unique.',
        tag: 'lifts',
        chips: [
          { text: '$x_0 + k(m/d)$', tone: 'violet', tag: 'lifts' },
          { text: '$d \\text{ solutions}$', tone: 'red', tag: 'lifts' },
        ],
      },
    ],
    takeaway:
      '$ax \\equiv b \\pmod{m}$ has $0$ solutions if $d \\nmid b$, and exactly $d = \\gcd(a, m)$ incongruent solutions $x_0 + k(m/d)$ if $d \\mid b$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.12' },
      { kind: 'requires', target: '1/thm-1.7' },
      { kind: 'requires', target: '4/thm-4.3' },
    ],
  },
  {
    id: 'lem-4.6',
    chapter: 4,
    badge: 'Lem 4.6',
    title: 'Two-Variable Linear Congruence Systems',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    page: 142,
    statement:
      'Let $m \\ge 1$ and $a, b, c, d, r, s \\in \\mathbb{Z}$. Consider the system of congruences in $x, y$: $ax + by \\equiv r \\pmod{m}$ and $cx + dy \\equiv s \\pmod{m}$, and put $\\Delta = ad - bc$. If $\\gcd(\\Delta, m) = 1$, then the system has a unique solution $(x, y)$ modulo $m$, given by $x \\equiv \\Delta^{-1}(dr - bs) \\pmod{m}$ and $y \\equiv \\Delta^{-1}(as - cr) \\pmod{m}$, where $\\Delta\\Delta^{-1} \\equiv 1 \\pmod{m}$.',
    keyIdea:
      'Eliminate each variable to obtain $\\Delta x \\equiv dr - bs$ and $\\Delta y \\equiv as - cr \\pmod{m}$, invert $\\Delta$ via $\\gcd(\\Delta, m) = 1$, and verify back-substitution.',
    steps: [
      {
        label: '1. Eliminate y and x Using Determinant Δ',
        math: [
          'd(ax + by) - b(cx + dy) \\equiv dr - bs \\implies \\Delta x \\equiv dr - bs \\pmod{m}',
          'a(cx + dy) - c(ax + by) \\equiv as - cr \\implies \\Delta y \\equiv as - cr \\pmod{m}',
        ],
        note: 'Cross-multiplying eliminates one variable at a time, exposing the $2 \\times 2$ determinant $\\Delta = ad - bc$.',
        isKeyManipulation: true,
        tag: 'elim',
        chips: [
          { text: '$\\Delta = ad - bc$', tone: 'gold', tag: 'elim' },
          { text: '$\\Delta x \\equiv dr - bs$', tone: 'blue', tag: 'elim' },
        ],
      },
      {
        label: '2. Invert Δ Modulo m',
        math: ['\\gcd(\\Delta, m) = 1 \\implies \\exists!\\, \\Delta^{-1} \\pmod{m}:\\; x \\equiv \\Delta^{-1}(dr - bs),\\; y \\equiv \\Delta^{-1}(as - cr)'],
        note: 'Theorem 4.5 guarantees a unique inverse $\\Delta^{-1} \\pmod{m}$, forcing uniqueness of $(x, y)$ modulo $m$.',
        tag: 'invert',
        chips: [
          { text: '$\\Delta \\Delta^{-1} \\equiv 1 \\pmod{m}$', tone: 'green', tag: 'invert' },
        ],
      },
      {
        label: '3. Verify Sufficiency by Direct Substitution',
        math: ['ax + by \\equiv \\Delta^{-1}\\bigl(a(dr - bs) + b(as - cr)\\bigr) = \\Delta^{-1}(ad - bc)r \\equiv r \\pmod{m}'],
        note: 'Symmetrically $cx + dy \\equiv s \\pmod{m}$, confirming that modular Cramer’s rule always solves the system.',
        tag: 'check',
        chips: [{ text: '$(x, y) \\pmod{m} \\text{ unique}$', tone: 'violet', tag: 'check' }],
      },
    ],
    takeaway:
      'Two-variable linear congruence systems obey exact Cramer’s rule modulo $m$ whenever $\\gcd(ad - bc, m) = 1$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.5' },
    ],
  },
  {
    id: 'thm-4.7',
    chapter: 4,
    badge: 'Thm 4.7',
    title: 'The Chinese Remainder Theorem (CRT)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'crt-grid',
    priority: 'essential',
    page: 143,
    bookFigure: 'Fig 4.1 · Coordinate Isomorphism Z/15Z ≅ Z/5Z × Z/3Z & Orthogonal Idempotents',
    statement:
      'Let $m_1, m_2, \\dots, m_r \\ge 1$ be pairwise coprime positive integers ($\\gcd(m_i, m_j) = 1$ for $i \\ne j$), and put $M = \\prod_{i=1}^{r} m_i$. For any integers $a_1, a_2, \\dots, a_r$, the simultaneous system $x \\equiv a_1 \\pmod{m_1},\\; x \\equiv a_2 \\pmod{m_2},\\; \\dots,\\; x \\equiv a_r \\pmod{m_r}$ has a unique solution modulo $M$. Explicitly, set $M_i = M/m_i$, choose $y_i \\in \\mathbb{Z}$ with $M_i y_i \\equiv 1 \\pmod{m_i}$, and define the orthogonal idempotents $e_i = M_i y_i$. Then $e_i \\equiv 1 \\pmod{m_i}$ and $e_i \\equiv 0 \\pmod{m_j}$ for $j \\ne i$, and $x \\equiv \\sum_{i=1}^{r} a_i e_i \\pmod{M}$. Equivalently, $\\Phi : \\mathbb{Z}/M\\mathbb{Z} \\to \\prod_{i=1}^{r} \\mathbb{Z}/m_i\\mathbb{Z}$ given by $\\Phi(x \\bmod M) = (x \\bmod m_1, \\dots, x \\bmod m_r)$ is a ring isomorphism.',
    keyIdea:
      'Build orthogonal idempotents $e_i = M_i y_i$ that act as coordinate basis vectors $(0,\\dots,1,\\dots,0)$ in $\\prod \\mathbb{Z}/m_i\\mathbb{Z}$, then form the linear combination $\\sum a_i e_i$.',
    whyItWorks:
      'Think of CRT as independent dials on a safe: each basis number $e_i$ hits $1$ on dial $i$ and $0$ on every other dial, so multiplying each dial\'s target $a_i$ by $e_i$ and adding them up sets every dial without disturbing the others!',
    steps: [
      {
        label: '1. Invert Mᵢ = M/mᵢ Modulo mᵢ [*]',
        math: [
          'M_i = \\frac{M}{m_i}, \\qquad \\gcd(m_i, M_i) = 1',
          '\\exists\\, y_i \\in \\mathbb{Z}:\\; M_i y_i \\equiv 1 \\pmod{m_i}, \\qquad e_i := M_i y_i',
        ],
        note: 'Pairwise coprimality and Lemma 1.16(a) give $\\gcd(m_i, M_i) = 1$, so Theorem 4.5 supplies the modular inverse $y_i$ of $M_i$ modulo $m_i$.',
        isKeyManipulation: true,
        tag: 'idemp',
        chips: [
          { text: '$M_i y_i \\equiv 1 \\pmod{m_i}$', tone: 'blue', tag: 'idemp' },
          { text: '$e_i = M_i y_i$', tone: 'gold', tag: 'idemp' },
        ],
      },
      {
        label: '2. Orthogonal Idempotent Property',
        math: [
          'e_i \\equiv \\begin{cases} 1 \\pmod{m_i}, \\\\ 0 \\pmod{m_j} & (j \\ne i), \\end{cases}',
          'e_i^2 \\equiv e_i, \\qquad e_i e_j \\equiv 0 \\pmod{M} \\; (i \\ne j)',
        ],
        note: 'For $j \\ne i$, $m_j \\mid M_i \\mid e_i$ kills $e_i$ modulo $m_j$. For $(m_1, m_2) = (5, 3)$, $e_5 = 6 \\leftrightarrow (1, 0)$ and $e_3 = 10 \\leftrightarrow (0, 1)$ with $6 + 10 = 16 \\equiv 1 \\pmod{15}$.',
        tag: 'ortho',
        chips: [
          { text: '$e_5 = 6 \\leftrightarrow (1,0)$', tone: 'green', tag: 'ortho' },
          { text: '$e_3 = 10 \\leftrightarrow (0,1)$', tone: 'violet', tag: 'ortho' },
        ],
      },
      {
        label: '3. Explicit Coordinate Reconstruction',
        math: [
          '\\bar{x} = \\sum_{i=1}^{r} a_i e_i = a_k e_k + \\sum_{i \\ne k} a_i e_i',
          '\\bar{x} \\equiv a_k \\cdot 1 + 0 = a_k \\pmod{m_k}',
        ],
        note: 'Reducing $\\bar{x}$ modulo each $m_k$ selects the $k$-th coordinate cleanly; e.g., $x \\equiv 3 \\pmod{5}$ and $x \\equiv 2 \\pmod{3}$ gives $x \\equiv 6(3) + 10(2) = 38 \\equiv 8 \\pmod{15}$.',
        tag: 'reconstruct',
        chips: [
          { text: '$x \\equiv \\sum_{i=1}^r a_i e_i \\pmod{M}$', tone: 'blue', tag: 'reconstruct' },
          { text: '$x \\equiv 6u + 10v \\pmod{15}$', tone: 'gold', tag: 'reconstruct' },
        ],
      },
      {
        label: '4. Uniqueness & Ring Isomorphism',
        math: [
          'm_i \\mid (x - x\') \\; (\\forall i) \\implies M = \\prod_{i=1}^{r} m_i \\mid (x - x\')',
          '\\Phi : \\mathbb{Z}/M\\mathbb{Z} \\xrightarrow{\\;\\sim\\;} \\prod_{i=1}^{r} \\mathbb{Z}/m_i\\mathbb{Z}',
        ],
        note: 'Pairwise coprimality (Theorem 1.8(c)) forces $M \\mid (x - x\')$, making $\\Phi$ a bijective ring homomorphism preserving both $+$ and $\\times$.',
        tag: 'iso',
        chips: [{ text: '$\\mathbb{Z}/M\\mathbb{Z} \\cong \\prod \\mathbb{Z}/m_i\\mathbb{Z}$', tone: 'green', tag: 'iso' }],
      },
    ],
    takeaway:
      'CRT turns any composite modulus $M = \\prod m_i$ (pairwise coprime) into $r$ independent coordinates; orthogonal idempotents $e_i = M_i y_i$ reconstruct $x \\equiv \\sum a_i e_i \\pmod{M}$ in one dot product.',
    relations: [
      { kind: 'requires', target: '1/lem-1.16' },
      { kind: 'requires', target: '4/thm-4.5' },
    ],
  },
  {
    id: 'thm-4.8',
    chapter: 4,
    badge: 'Thm 4.8',
    title: 'Generalized Non-Coprime CRT Criterion',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 144,
    statement:
      'Let $m_1, m_2, \\dots, m_r \\ge 1$ be arbitrary positive integers and $a_1, \\dots, a_r \\in \\mathbb{Z}$. The system $x \\equiv a_i \\pmod{m_i}$ ($1 \\le i \\le r$) has a solution if and only if $a_i \\equiv a_j \\pmod{\\gcd(m_i, m_j)}$ for all $1 \\le i < j \\le r$. When this compatibility condition holds, the solution is unique modulo $L = \\operatorname{lcm}(m_1, m_2, \\dots, m_r)$.',
    keyIdea:
      'Factor every modulus into prime powers, check pairwise agreement on shared primes, keep only the highest prime power $p_k^{e_k}$ for each prime, and apply coprime CRT modulo $L = \\operatorname{lcm}(m_1, \\dots, m_r)$.',
    steps: [
      {
        label: '1. Necessity and Uniqueness Modulo L',
        math: [
          '\\gcd(m_i, m_j) \\mid (x - a_i) \\text{ and } \\gcd(m_i, m_j) \\mid (x - a_j) \\implies \\gcd(m_i, m_j) \\mid (a_i - a_j)',
          'm_i \\mid (x - x\') \\; (\\forall i) \\iff L = \\operatorname{lcm}(m_1, \\dots, m_r) \\mid (x - x\')',
        ],
        note: 'Pairwise agreement modulo $\\gcd(m_i, m_j)$ is immediately necessary, and uniqueness modulo $L$ follows from the universal property of $\\operatorname{lcm}$.',
        tag: 'nec',
        chips: [
          { text: '$a_i \\equiv a_j \\pmod{\\gcd(m_i, m_j)}$', tone: 'blue', tag: 'nec' },
          { text: '$L = \\operatorname{lcm}(m_1, \\dots, m_r)$', tone: 'gold', tag: 'nec' },
        ],
      },
      {
        label: '2. Prime-Power Splitting of Every Modulus [*]',
        math: [
          'L = \\prod_{k=1}^{s} p_k^{e_k}, \\qquad m_i = \\prod_{k=1}^{s} p_k^{v_{p_k}(m_i)}, \\qquad x \\equiv a_i \\pmod{m_i} \\iff \\forall k,\\; x \\equiv a_i \\pmod{p_k^{v_{p_k}(m_i)}}',
        ],
        note: 'By Theorem 4.7 on the pairwise coprime prime-power factors of each $m_i$, every congruence breaks into prime-power congruences.',
        isKeyManipulation: true,
        tag: 'split',
        chips: [
          { text: '$p_k^{v_{p_k}(m_i)}$', tone: 'violet', tag: 'split' },
        ],
      },
      {
        label: '3. Retain Maximal Prime Power pₖ^(eₖ) & Recombine',
        math: [
          'v_{p_k}(m_{i_k}) = e_k, \\qquad p_k^{v_{p_k}(m_i)} \\mid \\gcd(m_i, m_{i_k}) \\mid (a_{i_k} - a_i)',
          'x \\equiv a_{i_k} \\pmod{p_k^{e_k}} \\; (1 \\le k \\le s) \\implies \\exists!\\, x \\pmod{L}',
        ],
        note: 'For each prime $p_k$, the maximal-exponent congruence implies all lower-power congruences by compatibility; Theorem 4.7 merges the pairwise coprime $p_k^{e_k}$ into a unique solution modulo $L$.',
        tag: 'merge',
        chips: [
          { text: '$x \\equiv a_{i_k} \\pmod{p_k^{e_k}}$', tone: 'green', tag: 'merge' },
          { text: '$\\exists!\\, x \\pmod{L}$', tone: 'blue', tag: 'merge' },
        ],
      },
    ],
    takeaway:
      'For non-coprime CRT: factor all moduli into prime powers, verify pairwise agreement on shared primes, keep only the highest power $p_k^{e_k}$ of each prime, and solve modulo $L = \\operatorname{lcm}(m_1, \\dots, m_r)$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
  {
    id: 'lem-4.9',
    chapter: 4,
    badge: 'Lem 4.9',
    title: 'Equal Sets Lemma: Translation and Scaling Bijections',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'equal-sets-map',
    priority: 'essential',
    page: 145,
    bookFigure: 'Fig 4.2 · Coprime Scaling Bijection (×3 mod 7) vs. 2-to-1 Collapse (×2 mod 6)',
    statement:
      'Let $m \\ge 1$, let $S = \\{r_1, \\dots, r_m\\}$ be a CRS modulo $m$, and let $R = \\{u_1, \\dots, u_{\\varphi(m)}\\}$ be an RRS modulo $m$. (1) Shift Bijection: For every $c \\in \\mathbb{Z}$, the translated set $S + c = \\{r_1 + c, \\dots, r_m + c\\}$ is a CRS modulo $m$. (2) Coprime Scaling Bijection: For any $a \\in \\mathbb{Z}$, $aS = \\{ar_1, \\dots, ar_m\\}$ is a CRS modulo $m$ iff $\\gcd(a, m) = 1$; likewise, $aR = \\{au_1, \\dots, au_{\\varphi(m)}\\}$ is an RRS modulo $m$ iff $\\gcd(a, m) = 1$. (3) Non-Coprime Collapse: If $d = \\gcd(a, m) > 1$, then $x \\mapsto ax \\bmod m$ maps $S$ onto the proper subgroup $\\{0, d, 2d, \\dots, (m/d - 1)d\\}$ of size $m/d$, hitting each image class exactly $d$ times.',
    keyIdea:
      'Apply Cancellation (Theorem 4.3): $ar_i \\equiv ar_j \\pmod{m} \\iff r_i \\equiv r_j \\pmod{m/d}$, which is a 1-to-1 permutation iff $d = 1$ and a $d$-to-1 collapse onto multiples of $d$ when $d > 1$.',
    whyItWorks:
      'Multiplying every residue on a mod-$m$ clock by a coprime number $a$ simply shuffles the seats without ANY collisions: every residue gets hit once, which is why multiplying all seats together proves Fermat\'s and Euler\'s theorems in one line!',
    steps: [
      {
        label: '1. Shift Bijection S ↦ S + c',
        math: ['r_i + c \\equiv r_j + c \\pmod{m} \\iff r_i \\equiv r_j \\pmod{m} \\iff i = j'],
        note: 'Adding any constant $c$ always preserves pairwise incongruence, so $S + c$ is always a CRS modulo $m$.',
        tag: 'shift',
        chips: [{ text: '$S + c \\equiv S \\pmod{m}$', tone: 'blue', tag: 'shift' }],
      },
      {
        label: '2. Coprime Scaling Bijection (d = 1) [*]',
        math: [
          'd = \\gcd(a, m) = 1 \\implies \\bigl(ar_i \\equiv ar_j \\pmod{m} \\iff i = j\\bigr)',
          '\\gcd(a, m) = \\gcd(u_i, m) = 1 \\implies \\gcd(au_i, m) = 1 \\implies aR \\text{ is an RRS}',
        ],
        note: 'By Theorem 4.3 and Lemma 1.16(a), multiplying by a unit $a$ permutes both $S$ and $R$ 1-to-1 (e.g., $x \\mapsto 3x \\pmod{7}$ in Fig. 4.2).',
        isKeyManipulation: true,
        tag: 'bij',
        chips: [
          { text: '$\\gcd(a, m) = 1$', tone: 'green', tag: 'bij' },
          { text: '$aS \\equiv S,\\; aR \\equiv R$', tone: 'gold', tag: 'bij' },
        ],
      },
      {
        label: '3. Non-Coprime d-to-1 Collapse (d > 1)',
        math: ['d = \\gcd(a, m) > 1 \\implies ax \\equiv kd \\pmod{m} \\text{ has } d \\text{ solutions for } 0 \\le k < m/d'],
        note: 'Every $ar_i$ is divisible by $d$, and Theorem 4.5 shows each of the $m/d$ multiples of $d$ is hit exactly $d$ times (e.g., $x \\mapsto 2x \\pmod{6}$ collapses 2-to-1 onto $\\{0, 2, 4\\}$). Likewise, when $d = \\gcd(a, m) > 1$, every $au_i \\in aR$ is divisible by $d$ and hence fails $\\gcd(au_i, m) = 1$, so $aR$ cannot be an RRS.',
        tag: 'collapse',
        chips: [
          { text: '$d\\text{-to-}1 \\text{ onto } d\\mathbb{Z}/m\\mathbb{Z}$', tone: 'red', tag: 'collapse' },
        ],
      },
    ],
    takeaway:
      'Whenever $\\gcd(a, m) = 1$, multiplying an entire CRS or RRS by $a$ leaves its sum and product unchanged modulo $m$; always verify $\\gcd(a, m) = 1$ before claiming $aS$ is a bijection.',
    relations: [
      { kind: 'requires', target: '4/def-4.4' },
      { kind: 'requires', target: '4/thm-4.3' },
      { kind: 'requires', target: '4/thm-4.5' },
    ],
  },
  {
    id: 'lem-4.10',
    chapter: 4,
    badge: 'Lem 4.10',
    title: "Inverse-Pairing and Wilson's Theorem",
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 145,
    statement:
      'Let $p$ be a prime. For every $a \\in \\{1, 2, \\dots, p - 1\\}$, there is a unique inverse $a^{-1} \\in \\{1, 2, \\dots, p - 1\\}$ with $a a^{-1} \\equiv 1 \\pmod{p}$, and $a \\equiv a^{-1} \\pmod{p}$ holds iff $a \\in \\{1, p - 1\\}$. Consequently, $(p - 1)! \\equiv -1 \\pmod{p}$. Conversely, if an integer $n \\ge 2$ satisfies $(n - 1)! \\equiv -1 \\pmod{n}$, then $n$ is prime.',
    keyIdea:
      'Pair every element of $\\{2, \\dots, p - 2\\}$ with its distinct modular inverse $a^{-1}$ so their product collapses to $1$, leaving only the two self-inverses $1$ and $p - 1 \\equiv -1$.',
    steps: [
      {
        label: '1. Existence of a⁻¹ (Thm 4.5), Base Case p = 2 & Self-Inverses [*]',
        math: [
          '\\gcd(a, p) = 1 \\implies \\exists!\\, a^{-1} \\in \\{1, \\dots, p - 1\\}:\\; a a^{-1} \\equiv 1 \\pmod{p}',
          'a \\equiv a^{-1} \\pmod{p} \\iff a^2 \\equiv 1 \\pmod{p} \\iff p \\mid (a - 1)(a + 1)',
        ],
        note: 'Since $\\gcd(a, p) = 1$ for $1 \\le a \\le p - 1$, Theorem 4.5 yields a unique inverse $a^{-1} \\in \\{1, \\dots, p - 1\\}$. For $p = 2$, $1! = 1 \\equiv -1 \\pmod{2}$; for $p \\ge 3$, Euclid’s Lemma (Lemma 2.6) forces $a \\equiv 1$ or $a \\equiv -1 \\equiv p - 1 \\pmod{p}$.',
        isKeyManipulation: true,
        tag: 'selfinv',
        chips: [
          { text: '$a^2 \\equiv 1 \\pmod{p}$', tone: 'blue', tag: 'selfinv' },
          { text: '$a \\in \\{1, p - 1\\}$', tone: 'gold', tag: 'selfinv' },
        ],
      },
      {
        label: '2. Pair Off {2, …, p - 2} into (p - 3)/2 Pairs',
        math: ['(p - 1)! \\equiv 1 \\cdot (p - 1) \\prod_{\\text{pairs}} (a a^{-1}) \\equiv 1 \\cdot (-1) \\cdot 1 = -1 \\pmod{p}'],
        note: 'Each disjoint pair $\\{a, a^{-1}\\}$ multiplies to $1 \\pmod{p}$ (e.g., mod 7: $6! = 1 \\cdot 6 \\cdot (2 \\cdot 4)(3 \\cdot 5) \\equiv -1$).',
        tag: 'pairs',
        chips: [
          { text: '$(p - 1)! \\equiv -1 \\pmod{p}$', tone: 'green', tag: 'pairs' },
        ],
      },
      {
        label: '3. Converse: Composite n Contradicts (n - 1)! ≡ -1 (mod n)',
        math: ['1 < d < n,\\; d \\mid n \\implies d \\mid (n - 1)! \\text{ and } d \\mid ((n - 1)! + 1) \\implies d \\mid 1'],
        note: 'A proper divisor $d \\mid n$ divides both $(n - 1)!$ and $(n - 1)! + 1$, forcing $d \\mid 1$, contradiction. Thus $n$ must be prime.',
        tag: 'converse',
        chips: [{ text: '$d \\mid 1 \\; (\\text{contra.})$', tone: 'red', tag: 'converse' }],
      },
    ],
    takeaway:
      'Inverse-pairing $a \\leftrightarrow a^{-1}$ modulo prime $p$ leaves only $\\pm 1$ unpaired, giving Wilson’s Theorem $(p - 1)! \\equiv -1 \\pmod{p}$ and powering product invariants like WE 4.20 and L3.4.',
    relations: [
      { kind: 'requires', target: '2/lem-2.6' },
      { kind: 'requires', target: '4/thm-4.5' },
    ],
  },
  {
    id: 'def-4.11',
    chapter: 4,
    badge: 'Def 4.11',
    title: 'Modular Fractions Modulo m',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    page: 146,
    statement:
      'Let $m \\ge 1$ and $a, r \\in \\mathbb{Z}$ with $a \\ne 0$ and $\\gcd(a, m) = 1$. The modular fraction $\\frac{r}{a} \\pmod{m}$ denotes the unique residue class $r \\cdot a^{-1} \\pmod{m}$, i.e., the unique solution $x \\pmod{m}$ to $ax \\equiv r \\pmod{m}$.',
    keyIdea:
      'Whenever $\\gcd(a, m) = 1$, treat $\\frac{r}{a} \\pmod{m}$ as the unique solution to $ax \\equiv r \\pmod{m}$; bringing ordinary fraction arithmetic inside $\\mathbb{Z}/m\\mathbb{Z}$.',
    steps: [
      {
        label: '1. Existence and Uniqueness When gcd(a, m) = 1',
        math: ['\\gcd(a, m) = 1 \\implies \\exists!\\, x \\pmod{m} \\text{ with } ax \\equiv r \\pmod{m}'],
        note: 'By Theorem 4.5, coprimality of the denominator $a$ to $m$ guarantees a unique inverse $a^{-1} \\pmod{m}$.',
        tag: 'unique',
        chips: [
          { text: '$\\gcd(a, m) = 1$', tone: 'green', tag: 'unique' },
          { text: '$\\frac{r}{a} \\equiv r a^{-1} \\pmod{m}$', tone: 'blue', tag: 'unique' },
        ],
      },
      {
        label: '2. Quick Concrete Evaluation',
        math: ['\\frac{1}{2} \\equiv 4 \\pmod{7}, \\qquad -\\frac{1}{4} \\equiv 173 \\pmod{693} \\quad (4 \\cdot 173 = 692 \\equiv -1)'],
        note: 'Rather than dividing by $a$ in $\\mathbb{Z}$, find a small multiple of $m$ shifted by $\\pm 1$ (e.g. $4 \\cdot 173 = 693 - 1$).',
        isKeyManipulation: true,
        tag: 'eval',
        chips: [{ text: '$a x \\equiv r \\pmod{m}$', tone: 'gold', tag: 'eval' }],
      },
      {
        label: '3. Guardrail Against Non-Coprime Denominators',
        math: ['\\gcd(a, m) > 1 \\implies \\frac{r}{a} \\pmod{m} \\text{ is UNDEFINED}'],
        note: 'Never write $1/2 \\pmod{6}$ or $1/5 \\pmod{10}$: a denominator sharing a prime factor with $m$ has no modular inverse.',
        tag: 'guard',
        chips: [{ text: '$\\gcd(a, m) > 1 \\; \\text{forbidden}$', tone: 'red', tag: 'guard' }],
      },
    ],
    takeaway:
      'Modular fractions $r/a \\pmod{m}$ restore division inside $\\mathbb{Z}/m\\mathbb{Z}$ as long as you always verify $\\gcd(a, m) = 1$ first.',
    pitfall:
      'Inverting non-coprime denominators: $1/2$ is undefined modulo $6$ or $10$ because $\\gcd(2, 6) = 2 > 1$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.5' },
    ],
  },
  {
    id: 'lem-4.12',
    chapter: 4,
    badge: 'Lem 4.12',
    title: 'Field-Like Calculus of Modular Fractions',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 146,
    statement:
      'Let $m \\ge 1$ and suppose $a, b, k \\in \\mathbb{Z}$ are all coprime to $m$. Then: (1) Scaling and Compatibility: $\\frac{kr}{ka} \\equiv \\frac{r}{a} \\pmod{m}$; moreover, if $r \\equiv r\' \\pmod{m}$ and $a \\equiv a\' \\pmod{m}$, then $\\frac{r}{a} \\equiv \\frac{r\'}{a\'} \\pmod{m}$. (2) Fraction Arithmetic: $\\frac{r}{a} + \\frac{s}{b} \\equiv \\frac{rb + sa}{ab} \\pmod{m}$ and $\\frac{r}{a} \\cdot \\frac{s}{b} \\equiv \\frac{rs}{ab} \\pmod{m}$. (3) Rational Localization Ring $\\mathbb{Z}_{(m)}$: Let $\\mathbb{Z}_{(m)}$ be the set of rational numbers expressible as $p/q \\in \\mathbb{Q}$ with $p, q \\in \\mathbb{Z}$ and $\\gcd(q, m) = 1$. Then $\\mathbb{Z}_{(m)}$ is a subring of $\\mathbb{Q}$, and the reduction map $\\pi_m : \\mathbb{Z}_{(m)} \\to \\mathbb{Z}/m\\mathbb{Z}$ defined by $\\pi_m(p/q) = p q^{-1} \\bmod m$ is a well-defined ring homomorphism.',
    keyIdea:
      'Clear denominators $a, b$ by multiplying through by $ab$ (coprime to $m$) to verify that ordinary fraction addition, multiplication, and cancellation commute with reduction modulo $m$.',
    steps: [
      {
        label: '1. Scaling & Representative Independence',
        math: ['ax \\equiv r \\pmod{m} \\implies (ka)x \\equiv kr \\pmod{m}, \\qquad a\'x \\equiv ax \\equiv r \\equiv r\' \\pmod{m}'],
        note: 'Because $\\gcd(ka, m) = 1$ and $\\gcd(a\', m) = 1$, the unique solution $x \\pmod{m}$ is unchanged by scaling or replacing numerator/denominator mod $m$.',
        tag: 'scale',
        chips: [{ text: '$\\frac{kr}{ka} \\equiv \\frac{r}{a} \\pmod{m}$', tone: 'blue', tag: 'scale' }],
      },
      {
        label: '2. Cross-Multiplied Fraction Sum and Product [*]',
        math: [
          'ax \\equiv r,\\; by \\equiv s \\implies (ab)(x + y) = b(ax) + a(by) \\equiv rb + sa \\pmod{m}',
          '(ab)(xy) = (ax)(by) \\equiv rs \\pmod{m}',
        ],
        note: 'Since $\\gcd(ab, m) = 1$ (Lemma 1.16(a)), dividing by $ab$ modulo $m$ yields $x + y \\equiv \\frac{rb+sa}{ab}$ and $xy \\equiv \\frac{rs}{ab} \\pmod{m}$.',
        isKeyManipulation: true,
        tag: 'arith',
        chips: [
          { text: '$\\frac{r}{a} + \\frac{s}{b} \\equiv \\frac{rb+sa}{ab}$', tone: 'green', tag: 'arith' },
          { text: '$\\frac{r}{a} \\cdot \\frac{s}{b} \\equiv \\frac{rs}{ab}$', tone: 'gold', tag: 'arith' },
        ],
      },
      {
        label: '3. Localization Subring ℤ₍ₘ₎ & Homomorphism πₘ',
        math: [
          '\\mathbb{Z}_{(m)} = \\left\\{\\frac{p}{q} \\in \\mathbb{Q} : \\gcd(q, m) = 1\\right\\}, \\qquad \\pi_m\\!\\left(\\frac{p}{q}\\right) = pq^{-1} \\bmod m',
        ],
        note: '$1 = 1/1 \\in \\mathbb{Z}_{(m)}$ and $\\gcd(q_1 q_2, m) = 1$ closes $\\mathbb{Z}_{(m)}$ under $-$ and $\\times$. If $p/q = p\'/q\'$ with $\\gcd(q, m) = \\gcd(q\', m) = 1$, then $pq\' = p\'q$ forces $pq^{-1} \\equiv p\'(q\')^{-1} \\pmod{m}$, so $\\pi_m$ is well-defined; Step 2 then gives $\\pi_m(x + y) = \\pi_m(x) + \\pi_m(y)$, $\\pi_m(xy) = \\pi_m(x)\\pi_m(y)$, and $\\pi_m(1) = 1 \\bmod m$. For example, $H_4 = \\frac{25}{12} \\in \\mathbb{Z}_{(5)}$ satisfies $\\pi_5(H_4) \\equiv (1 + (-1)) + (3 + 2) \\equiv 0 \\pmod{5}$ without computing $25$.',
        tag: 'loc',
        chips: [
          { text: '$\\pi_m : \\mathbb{Z}_{(m)} \\to \\mathbb{Z}/m\\mathbb{Z}$', tone: 'violet', tag: 'loc' },
          { text: '$\\pi_5(H_4) \\equiv 0 \\pmod{5}$', tone: 'blue', tag: 'loc' },
        ],
      },
    ],
    takeaway:
      'Any rational expression whose denominators are all coprime to $m$ lives in $\\mathbb{Z}_{(m)}$ and can be simplified freely using ordinary fraction algebra modulo $m$ (powering Wolstenholme’s Theorem WE 4.19 and ISI PYQs L2.10–L2.11).',
    relations: [
      { kind: 'requires', target: '4/def-4.11' },
    ],
  },
  {
    id: 'lem-4.13',
    chapter: 4,
    badge: 'Lem 4.13',
    title: 'Three Modular Pigeonhole Engines',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 147,
    bookFigure: 'Fig 4.3 · Four-Pair Partition L1..L4 of (Z/3Z)^2 \\ {(0,0)}',
    statement:
      'The following principles hold for every positive integer modulus: (1) Contiguous Prefix-Sum Engine: Given any $n$ integers $a_1, a_2, \\dots, a_n$, there exist indices $1 \\le i \\le j \\le n$ such that $n \\mid (a_i + a_{i+1} + \\dots + a_j)$. (2) State-Tuple Periodicity Engine: Let $k \\ge 1$ and let $(x_n)_{n \\ge 0}$ satisfy a $k$-th order recurrence $x_{n+k} \\equiv f(x_{n+k-1}, \\dots, x_n) \\pmod{m}$ for a well-defined map $f : (\\mathbb{Z}/m\\mathbb{Z})^k \\to \\mathbb{Z}/m\\mathbb{Z}$ (e.g., a polynomial in $\\mathbb{Z}[X_1, \\dots, X_k]$). Then $(x_n \\bmod m)_{n \\ge 0}$ is eventually periodic with period at most $m^k$. Moreover, if the state transition map $(z_0, \\dots, z_{k-1}) \\mapsto (z_1, \\dots, z_{k-1}, f)$ on $(\\mathbb{Z}/m\\mathbb{Z})^k$ is injective (e.g., linear recurrence $x_{n+k} \\equiv c_{k-1} x_{n+k-1} + \\dots + c_0 x_n \\pmod{m}$ with $\\gcd(c_0, m) = 1$), the sequence is purely periodic. (3) Zero-Sum Triples in $(\\mathbb{Z}/3\\mathbb{Z})^2$: Among any $9$ elements $\\mathbf{v}_1, \\dots, \\mathbf{v}_9 \\in (\\mathbb{Z}/3\\mathbb{Z})^2$ (with repetitions allowed), there exist three distinct indices $1 \\le i < j < k \\le 9$ such that $\\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k \\equiv (0, 0) \\pmod{3}$.',
    keyIdea:
      'Because $\\mathbb{Z}/m\\mathbb{Z}$ is finite, $n + 1$ prefix sums collide mod $n$, $m^k + 1$ recurrence tuples collide (and reverse to $n = 0$ if bijective), and $9$ vectors in $(\\mathbb{Z}/3\\mathbb{Z})^2$ force either a triple repeat or $5$ distinct vectors hitting the $4$ opposite pairs.',
    steps: [
      {
        label: '1. Contiguous Prefix-Sum Engine [*]',
        math: ['S_0 = 0,\\; S_r = \\sum_{t=1}^{r} a_t \\; (1 \\le r \\le n) \\implies \\exists\\, 0 \\le p < q \\le n:\\; S_p \\equiv S_q \\pmod{n}'],
        note: 'Among $n + 1$ prefix sums in $n$ residue classes mod $n$, two collide; then $n \\mid (S_q - S_p) = \\sum_{t=p+1}^{q} a_t$.',
        isKeyManipulation: true,
        tag: 'prefix',
        chips: [
          { text: '$n + 1 \\text{ sums in } n \\text{ classes}$', tone: 'blue', tag: 'prefix' },
          { text: '$n \\mid (S_q - S_p)$', tone: 'gold', tag: 'prefix' },
        ],
      },
      {
        label: '2. State-Tuple Periodicity & Pure Periodicity [*]',
        math: [
          '\\sigma_n = (x_n, \\dots, x_{n+k-1}) \\in (\\mathbb{Z}/m\\mathbb{Z})^k \\implies \\sigma_s = \\sigma_{s+T} \\; (1 \\le T \\le m^k)',
          '\\gcd(c_0, m) = 1 \\implies x_n \\equiv c_0^{-1}\\bigl(x_{n+k} - c_{k-1} x_{n+k-1} - \\dots - c_1 x_{n+1}\\bigr) \\pmod{m}',
        ],
        note: 'Determinism propagates $\\sigma_{n+T} = \\sigma_n$ for $n \\ge s$. If the transition $\\tau$ is injective on the finite set $(\\mathbb{Z}/m\\mathbb{Z})^k$, it is bijective, so applying $\\tau^{-1}$ $s$ times pulls $\\sigma_s = \\sigma_{s+T}$ back to $\\sigma_0 = \\sigma_T$.',
        isKeyManipulation: true,
        tag: 'period',
        chips: [
          { text: '$T \\le m^k$', tone: 'green', tag: 'period' },
          { text: '$\\gcd(c_0, m) = 1 \\implies \\text{pure}$', tone: 'violet', tag: 'period' },
        ],
      },
      {
        label: '3. Zero-Sum Triples in (ℤ/3ℤ)²: Multiplicity & Shift',
        math: ['3\\mathbf{v} \\equiv (0,0) \\pmod{3}; \\qquad \\text{else } \\ge \\lceil 9/2 \\rceil = 5 \\text{ distinct vectors } S'],
        note: 'If any vector repeats $\\ge 3$ times, those three sum to $(0, 0)$. Otherwise at least $5$ distinct vectors exist; shifting $S$ by $-\\mathbf{P}$ preserves 3-term zero sums and places $(0, 0) \\in S$.',
        tag: 'shift9',
        chips: [{ text: '$\\lceil 9/2 \\rceil = 5 \\text{ distinct}$', tone: 'blue', tag: 'shift9' }],
      },
      {
        label: '4. Four Opposite Pairs L₁, L₂, L₃, L₄ Force a Zero-Sum Triple',
        math: [
          'L_1 = \\{\\pm(1, 0)\\},\\; L_2 = \\{\\pm(0, 1)\\},\\; L_3 = \\{\\pm(1, 1)\\},\\; L_4 = \\{\\pm(1, -1)\\}',
          '\\mathbf{u}_1 = (\\varepsilon_1, 0),\\; \\mathbf{u}_2 = (0, \\varepsilon_2),\\; \\mathbf{u}_3 = (\\varepsilon_3, \\varepsilon_3),\\; \\mathbf{u}_4 = (\\varepsilon_4, -\\varepsilon_4)',
        ],
        note: 'If any pair $L_t$ contains two elements of $S$ (automatic when $|S| > 5$ by Pigeonhole), we obtain $\\mathbf{w}, -\\mathbf{w} \\in S$ and $(0,0) + \\mathbf{w} + (-\\mathbf{w}) \\equiv (0,0)$. Otherwise, since $|S \\setminus \\{(0,0)\\}| \\ge 4$, we must have $|S| = 5$ with exactly one vector $\\mathbf{u}_t \\in L_t$ from each pair. If $\\varepsilon_4 = \\varepsilon_3$: when $\\varepsilon_1 = \\varepsilon_3$ we get $\\mathbf{u}_1 + \\mathbf{u}_3 + \\mathbf{u}_4 \\equiv (3\\varepsilon_3, 0) \\equiv (0,0)$; when $\\varepsilon_1 = -\\varepsilon_3$, $\\mathbf{u}_3$ and $\\mathbf{u}_4$ share first coordinate $\\varepsilon_3 = -\\varepsilon_1$ and have opposite second coordinates $\\pm\\varepsilon_3$, so whichever cancels $\\varepsilon_2$ gives $\\mathbf{u}_1 + \\mathbf{u}_2 + \\mathbf{u}_3 \\equiv (0,0)$ or $\\mathbf{u}_1 + \\mathbf{u}_2 + \\mathbf{u}_4 \\equiv (0,0)$. The case $\\varepsilon_4 = -\\varepsilon_3$ is symmetric (swapping coordinates $x \\leftrightarrow y$).',
        tag: 'pairs4',
        chips: [
          { text: '$L_1, L_2, L_3, L_4$', tone: 'gold', tag: 'pairs4' },
          { text: '$\\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k \\equiv (0,0)$', tone: 'green', tag: 'pairs4' },
        ],
      },
    ],
    takeaway:
      'Include $S_0 = 0$ for contiguous multiples, verify $\\gcd(c_0, m) = 1$ for pure periodicity, and memorize the 5-distinct-point shift + 4-opposite-pairs proof for $(\\mathbb{Z}/3\\mathbb{Z})^2$ (ISI UGB 2026 L2.5).',
  },
  {
    id: 'lem-4.14',
    chapter: 4,
    badge: 'Lem 4.14',
    title: 'Binomial Lifting Lemma',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 148,
    statement:
      'If $a \\equiv b \\pmod{m}$ for integers $a, b$ and $m \\ge 1$, then $a^m \\equiv b^m \\pmod{m^2}$. More generally, if $a \\equiv b \\pmod{m^k}$ ($k \\ge 1$), then $a^m \\equiv b^m \\pmod{m^{k+1}}$.',
    keyIdea:
      'Write $a = b + q m^k$ and expand $(b + q m^k)^m$ by the Binomial Theorem: the linear term carries $\\binom{m}{1} m^k = m^{k+1}$, and every $j \\ge 2$ term carries $m^{jk}$ with $jk \\ge 2k \\ge k + 1$.',
    steps: [
      {
        label: '1. Parametrize a = b + q mᵏ',
        math: ['a \\equiv b \\pmod{m^k} \\implies a = b + q m^k \\quad (q \\in \\mathbb{Z},\\; k \\ge 1)'],
        note: 'Turn the congruence into an exact equation $a = b + qm^k$ so raising to the $m$-th power exposes every power of $m$ sitting inside the perturbation.',
        tag: 'param',
        chips: [{ text: '$a = b + q m^k$', tone: 'blue', tag: 'param' }],
      },
      {
        label: '2. Expand (b + q mᵏ)ᵐ via Binomial Theorem [*]',
        math: ['a^m = (b + q m^k)^m = b^m + \\binom{m}{1} b^{m-1} q m^k + \\sum_{j=2}^{m} \\binom{m}{j} b^{m-j} q^j m^{jk}'],
        note: 'Peel off the first two binomial terms: $j = 0$ gives $b^m$, $j = 1$ supplies an extra factor of $m$ from $\\binom{m}{1} = m$ (making $m^{k+1}$!), and every $j \\ge 2$ carries at least $m^{2k} \\ge m^{k+1}$.',
        isKeyManipulation: true,
        tag: 'binom',
        chips: [
          { text: '$\\binom{m}{1} m^k = m^{k+1}$', tone: 'gold', tag: 'binom' },
          { text: '$m^{jk} \\; (j \\ge 2)$', tone: 'violet', tag: 'binom' },
        ],
      },
      {
        label: '3. Verify Divisibility by mᵏ⁺¹ for Every j ≥ 1',
        math: ['j = 1: \\; q b^{m-1} m^{k+1}, \\qquad j \\ge 2: \\; jk \\ge 2k \\ge k + 1 \\implies m^{k+1} \\mid m^{jk}'],
        note: 'Every term after $b^m$ is a multiple of $m^{k+1}$, giving $a^m \\equiv b^m \\pmod{m^{k+1}}$ (and $a^m \\equiv b^m \\pmod{m^2}$ at $k = 1$).',
        tag: 'lift',
        chips: [{ text: '$a^m \\equiv b^m \\pmod{m^{k+1}}$', tone: 'green', tag: 'lift' }],
      },
    ],
    takeaway:
      'Raising a congruence $a \\equiv b \\pmod{m^k}$ to the $m$-th power automatically lifts the modulus one power higher to $m^{k+1}$; the elementary precursor to Lifting The Exponent (Chapter 8).',
    relations: [
      { kind: 'requires', target: '4/thm-4.2' },
    ],
  },
  {
    id: 'lem-4.15',
    chapter: 4,
    badge: 'Lem 4.15',
    title: 'Zero-Product Dichotomy and Root Bounds',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 149,
    statement:
      'Let $m \\ge 2$. The implication $ab \\equiv 0 \\pmod{m} \\implies a \\equiv 0 \\pmod{m} \\text{ or } b \\equiv 0 \\pmod{m}$ holds for all $a, b \\in \\mathbb{Z}$ if and only if $m$ is prime. Consequently: (1) For prime $p$, the congruence $x^2 \\equiv c \\pmod{p}$ has at most $2$ incongruent solutions modulo $p$ (and in general any degree-$d$ congruence $P(x) \\equiv 0 \\pmod{p}$ with $p \\nmid \\operatorname{lc}(P)$ has at most $d$ roots modulo $p$). (2) For composite $m$, prime root bounds fail: $x^2 \\equiv 1 \\pmod{8}$ has $4$ solutions $\\{1, 3, 5, 7\\}$, and $x^2 \\equiv x \\pmod{n}$ has $2^{\\omega(n)}$ solutions by Theorem 4.7, where $\\omega(n)$ counts the distinct prime divisors of $n$.',
    keyIdea:
      '$\\mathbb{Z}/m\\mathbb{Z}$ is an integral domain iff $m$ is prime (giving Lagrange’s degree-$d$ root bound); modulo composite $n$, split by CRT across prime powers and multiply root counts.',
    steps: [
      {
        label: '1. Zero-Product Dichotomy',
        math: [
          'm = rs \\; (1 < r, s < m) \\implies rs \\equiv 0 \\pmod{m} \\text{ with } r, s \\not\\equiv 0 \\pmod{m}',
          'p \\text{ prime}: \\quad p \\mid ab \\implies p \\mid a \\text{ or } p \\mid b',
        ],
        note: 'In a composite modulus $m = rs$, two nonzero residues can multiply to $0$ (zero divisors, e.g. $2\\cdot 3 \\equiv 0 \\pmod 6$), whereas a prime modulus $p$ obeys Euclid\'s Lemma; so $ab \\equiv 0 \\pmod p$ forces $a \\equiv 0$ or $b \\equiv 0$!',
        tag: 'dichot',
        chips: [{ text: '$\\mathbb{Z}/p\\mathbb{Z} \\text{ has no zero divisors}$', tone: 'blue', tag: 'dichot' }],
      },
      {
        label: '2. Prime Root Bound via Factor Theorem & Induction',
        math: [
          'x^2 \\equiv c \\pmod{p}: \\quad \\text{if } \\exists\\, x_0,\\; (x - x_0)(x + x_0) \\equiv 0 \\pmod{p} \\implies x \\equiv \\pm x_0 \\pmod{p}; \\text{ else } 0 \\le 2 \\text{ roots}',
          'P(r) \\equiv 0 \\pmod{p} \\implies P(X) - P(r) = (X - r)Q(X),\\; \\operatorname{lc}(Q) = \\operatorname{lc}(P),\\; \\deg(Q \\bmod p) = d - 1',
        ],
        note: 'Base case $d = 0$: a constant $P(X) = c$ with $p \\nmid c$ has $0$ roots. For $d \\ge 1$, if a root $r$ exists, factoring $P(X) - P(r) = (X - r)Q(X)$ preserves the leading coefficient ($p \\nmid \\operatorname{lc}(Q)$); by Euclid’s Lemma, any root of $P \\bmod p$ other than $r$ is a root of $Q \\bmod p$, so induction on $d$ caps the roots modulo $p$ at $d$ (giving $\\le 2$ for $x^2 \\equiv c$).',
        isKeyManipulation: true,
        tag: 'lagrange',
        chips: [
          { text: '$\\le d \\text{ roots mod } p$', tone: 'green', tag: 'lagrange' },
        ],
      },
      {
        label: '3. Composite Root Multiplication via CRT',
        math: [
          '1^2, 3^2, 5^2, 7^2 \\equiv 1 \\pmod{8} \\; (4 \\text{ roots})',
          'x(x - 1) \\equiv 0 \\pmod{n} \\iff \\forall i,\\; x \\equiv 0 \\text{ or } 1 \\pmod{p_i^{e_i}} \\implies 2^{\\omega(n)} \\text{ roots}',
        ],
        note: 'Since $\\gcd(x, x - 1) = 1$, each prime power $p_i^{e_i}$ gives $2$ choices ($0$ or $1$), and CRT combines them into $2^{\\omega(n)}$ roots (e.g., mod $15$: $0, 1, 6, 10$; the trivial roots plus CRT idempotents $e_5 = 6, e_3 = 10$!).',
        tag: 'comp',
        chips: [
          { text: '$2^{\\omega(n)} \\text{ idempotents}$', tone: 'violet', tag: 'comp' },
          { text: '$x \\equiv 0, 1, 6, 10 \\pmod{15}$', tone: 'gold', tag: 'comp' },
        ],
      },
    ],
    takeaway:
      'Never apply prime root bounds modulo a composite $n$: split $P(x) \\equiv 0 \\pmod{n}$ across prime powers via CRT (Theorem 4.7) and multiply the local root counts.',
    pitfall:
      '$x(x - 1) \\equiv 0 \\pmod{n}$ does NOT force $x \\equiv 0$ or $1 \\pmod{n}$ when $n$ has $\\ge 2$ distinct prime factors.',
    relations: [
      { kind: 'requires', target: '2/lem-2.6' },
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
  {
    id: 'thm-4.16',
    chapter: 4,
    badge: 'Thm 4.16',
    title: 'Hensel’s Lifting Lemma (Simple & Singular Roots mod pᵏ)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'hensel-lifting',
    priority: 'essential',
    page: 147,
    source: 'Curriculum Pillar · p-adic Lifting Bridge',
    statement:
      'Let $P(x) \\in \\mathbb{Z}[x]$, $p$ be a prime, and $r_k \\in \\mathbb{Z}$ satisfy $P(r_k) \\equiv 0 \\pmod{p^k}$ ($k \\ge 1$). (1) If $p \\nmid P\'(r_k)$ (simple root), there is a unique lift $r_{k+1} \\equiv r_k \\pmod{p^k}$ modulo $p^{k+1}$ with $P(r_{k+1}) \\equiv 0 \\pmod{p^{k+1}}$, given by Newton’s step $r_{k+1} \\equiv r_k - P(r_k)(P\'(r_k))^{-1} \\pmod{p^{k+1}}$. (2) If $p \\mid P\'(r_k)$ (singular root), then $r_k$ lifts to all $p$ values $r_k + t p^k$ when $p^{k+1} \\mid P(r_k)$, and to $0$ values when $p^{k+1} \\nmid P(r_k)$. (3) More generally, if $P(r) \\equiv 0 \\pmod{p^k}$ and $v_p(P\'(r)) = j$ with $k \\ge 2j + 1$, then there is a lift $r\' \\equiv r \\pmod{p^{k-j}}$ satisfying $P(r\') \\equiv 0 \\pmod{p^{k+1}}$ and $v_p(P\'(r\')) = j$, unique modulo $p^{k+1-j}$ (yielding $p^j$ solutions modulo $p^{k+1}$ congruent to $r \\pmod{p^{k-j}}$, and inductively a unique residue modulo $p^{m-j}$ for every $m \\ge k$).',
    keyIdea:
      'Expand $P(r_k + t p^k)$ by Taylor’s formula: every $m \\ge 2$ term carries $p^{mk} \\equiv 0 \\pmod{p^{k+1}}$, collapsing polynomial lifting to a single linear congruence $t P\'(r_k) \\equiv -P(r_k)/p^k \\pmod{p}$!',
    whyItWorks:
      'Hensel\'s Lemma is literally Newton\'s method in base $p$: once you find a root mod $p$, every higher base-$p$ digit $t$ solves a tiny linear equation, as long as the slope $P\'(r)$ is not $0 \\pmod p$!',
    steps: [
      {
        label: '1. Taylor Expand P(rₖ + t·pᵏ) Modulo pᵏ⁺¹',
        math: [
          'P(r_k + t p^k) = P(r_k) + t p^k P\'(r_k) + \\sum_{m=2}^{\\deg P} \\frac{P^{(m)}(r_k)}{m!}\\, t^m p^{mk}',
          'k \\ge 1,\\; m \\ge 2 \\implies mk \\ge k + 1 \\implies P(r_k + t p^k) \\equiv P(r_k) + t p^k P\'(r_k) \\pmod{p^{k+1}}',
        ],
        note: 'Because $P(x) \\in \\mathbb{Z}[x]$, every Taylor coefficient $P^{(m)}(r_k)/m!$ is an integer (from expanding $(x + h)^d$ by the Binomial Theorem), so all higher-order terms vanish modulo $p^{k+1}$.',
        isKeyManipulation: true,
        tag: 'taylor',
        chips: [
          { text: '$P^{(m)}(r_k)/m! \\in \\mathbb{Z}$', tone: 'blue', tag: 'taylor' },
          { text: '$p^{mk} \\equiv 0 \\pmod{p^{k+1}}$', tone: 'gold', tag: 'taylor' },
        ],
      },
      {
        label: '2. Divide by pᵏ to Solve the Linear Lift Equation',
        math: [
          'P(r_k) + t p^k P\'(r_k) \\equiv 0 \\pmod{p^{k+1}} \\iff t\\, P\'(r_k) \\equiv -\\frac{P(r_k)}{p^k} \\pmod{p}',
          'p \\nmid P\'(r_k) \\implies t \\equiv -\\frac{P(r_k)}{p^k}\\,(P\'(r_k))^{-1} \\pmod{p} \\quad (\\text{unique lift!})',
        ],
        note: 'By Theorem 4.5, when $p \\nmid P\'(r_k)$ the linear congruence in $t \\pmod{p}$ has a unique solution, giving a unique lift $r_{k+1} = r_k + t p^k$ modulo $p^{k+1}$, and since $r_{k+1} \\equiv r_k \\pmod{p}$, we still have $p \\nmid P\'(r_{k+1})$, so induction lifts forever!',
        isKeyManipulation: true,
        tag: 'simple',
        chips: [{ text: 'Unique Newton lift mod $p^{k+1}$', tone: 'green', tag: 'simple' }],
      },
      {
        label: '3. Singular Case (p | P\'(rₖ)) & Generalized 2j + 1 Threshold',
        math: [
          'p \\mid P\'(r_k): \\quad 0 \\cdot t \\equiv -\\frac{P(r_k)}{p^k} \\pmod{p} \\implies \\begin{cases} p \\text{ lifts} & \\text{if } p^{k+1} \\mid P(r_k), \\\\ 0 \\text{ lifts} & \\text{if } p^{k+1} \\nmid P(r_k) \\end{cases}',
          'v_p(P\'(r)) = j,\\; k \\ge 2j + 1: \\quad P(r + t p^{k-j}) \\equiv P(r) + t p^{k-j} P\'(r) \\pmod{p^{k+1}}',
        ],
        note: 'When $v_p(P\'(r)) = j \\ge 1$, replacing the step size $p^k$ with $p^{k-j}$ keeps all quadratic and higher terms divisible by $p^{2(k-j)}$, which vanishes mod $p^{k+1}$ precisely when $2(k - j) \\ge k + 1 \\iff k \\ge 2j + 1$! Moreover, $P\'(r\') \\equiv P\'(r) \\pmod{p^{k-j}}$ with $k - j \\ge j + 1 > j$, so $v_p(P\'(r\')) = j$ is preserved for the next step.',
        tag: 'singular',
        chips: [{ text: '$2(k - j) \\ge k + 1 \\iff k \\ge 2j + 1$', tone: 'violet', tag: 'singular' }],
      },
      {
        label: '4. Worked Lift: √2 mod 7³ and Singular √1 mod 2⁴',
        math: [
          'P(x) = x^2 - 2,\\; p = 7: \\quad r_1 = 3 \\xrightarrow{t=1} r_2 = 10 \\xrightarrow{t=2} r_3 = 108 \\quad (108^2 - 2 = 34 \\cdot 7^3)',
          'P(x) = x^2 - 1,\\; p = 2,\\; j = 1: \\quad r \\equiv 3 \\pmod{8},\\; P(3 + 4t) \\equiv 8(1 + t) \\pmod{16} \\implies t \\equiv 1 \\pmod{2} \\implies r\' \\equiv 7 \\pmod{8} \\; (7, 15 \\bmod 16)',
        ],
        note: 'For $x^2 - 2$ mod $7$, $P\'(3) = 6 \\equiv -1 \\pmod{7}$ is invertible so $3 \\to 10 \\to 108$ lifts uniquely; for $x^2 - 1$ mod $2^k$, $j = v_2(2x) = 1$ requires $k \\ge 3$ and steps of $2^{k-1}$ rather than $2^k$!',
        tag: 'worked',
        chips: [{ text: '$108^2 \\equiv 2 \\pmod{343}$', tone: 'gold', tag: 'worked' }],
      },
    ],
    takeaway:
      'Combine CRT (Theorem 4.7) with Hensel’s Lemma to solve $P(x) \\equiv 0 \\pmod{n}$ for any composite $n$: solve modulo each prime $p$, lift each root to $p^e$ via Newton’s step, and glue across prime powers!',
    pitfall:
      'For singular roots ($p \\mid P\'(r)$), a naive step $r + t p^k$ can fail even when a lift exists (e.g., $x^2 \\equiv 1 \\pmod{8}$ at $r = 3$ lifts via $3 + 4t \\equiv 7 \\pmod{8}$, giving $7$ and $15 \\bmod 16$, NOT $3 + 8t$, which yields no lift); always check $v_p(P(r)) \\ge 2v_p(P\'(r)) + 1$!',
    relations: [
      { kind: 'requires', target: '4/lem-4.15' },
      { kind: 'requires', target: '4/thm-4.5' },
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
];
