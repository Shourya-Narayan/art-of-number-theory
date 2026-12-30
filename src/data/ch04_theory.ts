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
    interactiveBridge: 'concept-whiteboard',
    page: 139,
    statement:
      'Let $m \\ge 1$ be a positive integer (the modulus). Two integers $a$ and $b$ are congruent modulo $m$, written $a \\equiv b \\pmod{m}$, if $m \\mid (a - b)$, i.e., $a - b = km$ for some $k \\in \\mathbb{Z}$. Otherwise $a$ and $b$ are incongruent modulo $m$, written $a \\not\\equiv b \\pmod{m}$. By Theorem 1.3, every $a \\in \\mathbb{Z}$ is congruent modulo $m$ to a unique $r \\in \\{0, 1, \\dots, m - 1\\}$, called the least nonnegative residue of $a$ modulo $m$.',
    keyIdea:
      'Quotienting out multiples of $m$ collapses $\\mathbb{Z}$ into $m$ residue classes $[r]_m = r + m\\mathbb{Z}$ forming $\\mathbb{Z}/m\\mathbb{Z}$, where divisibility by $m$ becomes equality to $0$.',
    steps: [
      {
        label: '1. Divisibility Definition of Congruence',
        math: ['a \\equiv b \\pmod{m} \\iff m \\mid (a - b) \\iff \\exists\\, k \\in \\mathbb{Z},\\; a = b + km'],
        note: 'Passing from equality in $\\mathbb{Z}$ to congruence modulo $m$ ignores multiples of $m$, reducing any question about $m \\mid (a - b)$ to comparing two residue classes.',
        tag: 'def',
        chips: [
          { text: '$a \\equiv b \\pmod{m}$', tone: 'blue', tag: 'def' },
          { text: '$m \\mid (a - b)$', tone: 'gold', tag: 'def' },
        ],
      },
      {
        label: '2. Unique Least Nonnegative Residue via Division Algorithm',
        math: ['a = qm + r,\\quad 0 \\le r \\le m - 1 \\implies a \\equiv r \\pmod{m}'],
        note: 'By Theorem 1.3 (Division Algorithm), every integer $a$ writes uniquely as $qm + r$ with $0 \\le r \\le m - 1$, placing $a$ in a unique residue class $[r]_m$.',
        isKeyManipulation: true,
        tag: 'residue',
        chips: [
          { text: '$r \\in \\{0, 1, \\dots, m-1\\}$', tone: 'green', tag: 'residue' },
          { text: '$[r]_m = r + m\\mathbb{Z}$', tone: 'violet', tag: 'residue' },
        ],
      },
      {
        label: '3. Concrete Residue Classes, Negative Inputs, and Incongruence',
        math: [
          '-3 = (-1)\\cdot 7 + 4 \\implies -3 \\equiv 4 \\pmod{7}, \\qquad 10 - 4 = 6 \\; (5 \\nmid 6) \\implies 10 \\not\\equiv 4 \\pmod{5}',
          '\\mathbb{Z} = [0]_m \\sqcup [1]_m \\sqcup \\dots \\sqcup [m - 1]_m',
        ],
        note: 'To find the least nonnegative residue of a negative integer such as $-3 \\pmod{7}$, add multiples of $7$ until landing in $\\{0, \\dots, 6\\}$, giving $-3 \\equiv 4 \\pmod{7}$. Conversely, $10 \\not\\equiv 4 \\pmod{5}$ because $5 \\nmid (10 - 4)$; overall, the $m$ residue classes $[0]_m, \\dots, [m - 1]_m$ partition $\\mathbb{Z}$ disjointly.',
        tag: 'engines',
        chips: [
          { text: '$-3 \\equiv 4 \\pmod{7}$', tone: 'blue', tag: 'engines' },
          { text: '$10 \\not\\equiv 4 \\pmod{5}$', tone: 'red', tag: 'engines' },
        ],
      },
    ],
    takeaway:
      'Working modulo $m$ compresses divisibility into arithmetic on $m$ classes, which makes casework finite and exposes structural obstructions.',
    pitfall:
      'Confusing the relation $a \\equiv b \\pmod{m}$ with the remainder operator $a \\bmod m$, forgetting to add $m$ to negative integers when asked for the least nonnegative residue (e.g., $-3 \\equiv 4 \\pmod{7}$, not $-3$), or chaining congruences of different moduli on one line.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'both',
    page: 140,
    statement:
      'Let $m \\ge 1$ and $a, b, c, d \\in \\mathbb{Z}$. (1) Equivalence Relation: Congruence modulo $m$ is reflexive ($a \\equiv a$), symmetric ($a \\equiv b \\implies b \\equiv a$), and transitive ($a \\equiv b, b \\equiv c \\implies a \\equiv c$), partitioning $\\mathbb{Z}$ into $m$ disjoint residue classes $\\overline{0}, \\overline{1}, \\dots, \\overline{m-1}$ forming $\\mathbb{Z}/m\\mathbb{Z}$. (2) Arithmetic Compatibility: If $a \\equiv b \\pmod{m}$ and $c \\equiv d \\pmod{m}$, then $a \\pm c \\equiv b \\pm d \\pmod{m}$, $ac \\equiv bd \\pmod{m}$, $ta \\equiv tb \\pmod{m}$ ($\\forall t \\in \\mathbb{Z}$), and $a^k \\equiv b^k \\pmod{m}$ for every integer $k \\ge 0$; moreover, if $s \\mid m$ ($s \\ge 1$) and $a \\equiv b \\pmod{m}$, then $a \\equiv b \\pmod{s}$. (3) Polynomial Congruence Invariance: For any $P(X) = c_0 + c_1 X + \\dots + c_n X^n \\in \\mathbb{Z}[X]$, $a \\equiv b \\pmod{m} \\implies P(a) \\equiv P(b) \\pmod{m}$.',
    keyIdea:
      'Rewrite $(a \\pm c) - (b \\pm d)$ and $ac - bd = a(c - d) + d(a - b)$ directly in terms of $(a - b)$ and $(c - d)$ via Theorem 1.5(g), then extend by induction to powers and arbitrary polynomials in $\\mathbb{Z}[X]$.',
    steps: [
      {
        label: '1. Equivalence Relation Axioms',
        math: [
          'm \\mid 0 = a - a, \\qquad m \\mid (a - b) \\iff m \\mid (b - a)',
          'm \\mid (a - b) \\text{ and } m \\mid (b - c) \\implies m \\mid ((a - b) + (b - c)) = a - c',
        ],
        note: 'Reflexivity, symmetry, and transitivity follow directly from basic divisibility properties (Theorem 1.5), so congruence modulo $m$ partitions $\\mathbb{Z}$ into $m$ disjoint classes.',
        tag: 'equiv',
        chips: [{ text: '$\\mathbb{Z}/m\\mathbb{Z}$', tone: 'blue', tag: 'equiv' }],
      },
      {
        label: '2. Ring Compatibility and Divisor Projection',
        math: [
          '(a \\pm c) - (b \\pm d) = (a - b) \\pm (c - d), \\qquad ac - bd = a(c - d) + d(a - b)',
        ],
        note: 'Both differences are linear combinations of $a - b$ and $c - d$, hence divisible by $m$ by Theorem 1.5(g) (setting $c = d = t$ gives $ta \\equiv tb \\pmod{m}$). Induction on $k \\ge 0$ (starting from $a^0 = 1 = b^0$) gives $a^k \\equiv b^k \\pmod{m}$, and $s \\mid m \\mid (a - b)$ yields $a \\equiv b \\pmod{s}$ by Theorem 1.5(d).',
        tag: 'ring',
        chips: [
          { text: '$ac \\equiv bd \\pmod{m}$', tone: 'green', tag: 'ring' },
          { text: '$a^k \\equiv b^k \\pmod{m}$', tone: 'gold', tag: 'ring' },
        ],
      },
      {
        label: '3. Polynomial Congruence Invariance',
        math: ['P(a) = c_0 + c_1 a + \\dots + c_n a^n \\equiv c_0 + c_1 b + \\dots + c_n b^n = P(b) \\pmod{m}'],
        note: 'Applying $a^j \\equiv b^j \\pmod{m}$ for $0 \\le j \\le n$, multiplying termwise by integer coefficients $c_0, c_1, \\dots, c_n \\in \\mathbb{Z}$, and summing gives $P(a) \\equiv P(b) \\pmod{m}$ for every $P \\in \\mathbb{Z}[X]$. Setting $m = |a - b|$ when $a \\neq b$ yields the divisibility identity $(a - b) \\mid (P(a) - P(b))$.',
        isKeyManipulation: true,
        tag: 'poly',
        chips: [
          { text: '$P(a) \\equiv P(b) \\pmod{m}$', tone: 'violet', tag: 'poly' },
          { text: '$(a - b) \\mid (P(a) - P(b))$', tone: 'blue', tag: 'poly' },
        ],
      },
    ],
    takeaway:
      'Polynomial invariance $(a - b) \\mid (P(a) - P(b))$ unifies decimal divisibility tests, periodicity of $P(x) \\bmod m$, and Euler’s proof that no non-constant polynomial in $\\mathbb{Z}[X]$ takes only prime values.',
    pitfall:
      'Reducing exponents modulo $m$ ($1 \\equiv 4 \\pmod{3}$, yet $2^1 = 2 \\not\\equiv 16 \\equiv 1 \\pmod{3}$; exponents reduce modulo $\\varphi(m)$ or $\\operatorname{ord}_m(a)$ in Chapter 5, not $m$), or lifting a congruence upward from a divisor $s \\mid m$ to $m$.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 141,
    statement:
      'Let $m \\ge 1$ and $a, b, c \\in \\mathbb{Z}$, and set $d = \\gcd(c, m)$. Then $ca \\equiv cb \\pmod{m} \\iff a \\equiv b \\pmod{\\frac{m}{d}}$. In particular, if $\\gcd(c, m) = 1$, then $ca \\equiv cb \\pmod{m} \\iff a \\equiv b \\pmod{m}$.',
    keyIdea:
      'Translate $ca \\equiv cb \\pmod{m}$ to $m \\mid c(a - b)$, divide both sides by $d = \\gcd(c, m)$ to make the remaining factors coprime, and invoke Euclid’s Lemma.',
    steps: [
      {
        label: '1. Rewrite the Congruence as Divisibility',
        math: ['ca \\equiv cb \\pmod{m} \\iff m \\mid c(a - b) \\iff \\exists\\, k \\in \\mathbb{Z},\\; c(a - b) = km'],
        note: 'Unpacking $ca \\equiv cb \\pmod{m}$ into $m \\mid c(a - b)$ puts the problem back in $\\mathbb{Z}$, where any factor shared by $c$ and $m$ can be factored out explicitly.',
        tag: 'unpack',
        chips: [{ text: '$m \\mid c(a - b)$', tone: 'blue', tag: 'unpack' }],
      },
      {
        label: '2. Divide Out d = gcd(c, m)',
        math: ['d = \\gcd(c, m) \\ge 1 \\implies \\frac{m}{d} \\Bigm| \\frac{c}{d}(a - b), \\qquad \\gcd\\!\\left(\\frac{c}{d}, \\frac{m}{d}\\right) = 1'],
        note: 'Dividing the divisibility relation by $d$ strips the greatest common divisor and leaves $c/d$ and $m/d$ coprime by Theorem 1.8(b).',
        isKeyManipulation: true,
        tag: 'strip',
        chips: [
          { text: '$d = \\gcd(c, m)$', tone: 'gold', tag: 'strip' },
          { text: '$\\gcd(c/d, m/d) = 1$', tone: 'green', tag: 'strip' },
        ],
      },
      {
        label: '3. Cancel the Coprime Factor via Euclid’s Lemma',
        math: ['\\frac{m}{d} \\Bigm| \\frac{c}{d}(a - b) \\iff \\frac{m}{d} \\Bigm| (a - b) \\iff a \\equiv b \\pmod{\\frac{m}{d}}'],
        note: 'Since $\\gcd(c/d, m/d) = 1$, Euclid’s Lemma (Theorem 1.8(d)) gives the forward implication $(m/d) \\mid (a - b)$, while the converse is immediate upon multiplying by $c$; when $d = 1$, the modulus $m$ is unchanged.',
        tag: 'euclid',
        chips: [
          { text: '$a \\equiv b \\pmod{m/d}$', tone: 'violet', tag: 'euclid' },
          { text: '$d = 1 \\implies \\bmod m$', tone: 'blue', tag: 'euclid' },
        ],
      },
    ],
    takeaway:
      'Canceling $c$ from $ca \\equiv cb \\pmod{m}$ divides the modulus by $\\gcd(c, m)$; only factors coprime to $m$ cancel at no cost to the modulus.',
    pitfall:
      'Canceling a factor that is not coprime to $m$ without reducing the modulus: $2x \\equiv 2y \\pmod{6}$ implies $x \\equiv y \\pmod{3}$, not $x \\equiv y \\pmod{6}$ (take $x = 1, y = 4$).',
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
    interactiveBridge: 'concept-whiteboard',
    page: 141,
    statement:
      'Let $m \\ge 1$ be an integer. (1) A set $S = \\{r_1, r_2, \\dots, r_m\\}$ of $m$ integers is a complete residue system (CRS) modulo $m$ if every integer is congruent modulo $m$ to exactly one $r_i \\in S$ (equivalently, $r_i \\not\\equiv r_j \\pmod{m}$ for all $i \\ne j$). The canonical CRS is $\\{0, 1, \\dots, m - 1\\}$; for odd $m$, $\\{-\\frac{m-1}{2}, \\dots, 0, \\dots, \\frac{m-1}{2}\\}$ is the least-absolute CRS. (2) A set $R = \\{u_1, u_2, \\dots, u_{\\varphi(m)}\\}$ is a reduced residue system (RRS) modulo $m$ if $\\gcd(u_i, m) = 1$ for every $i$, the elements $u_i$ are pairwise incongruent modulo $m$, and every integer $x$ with $\\gcd(x, m) = 1$ is congruent modulo $m$ to some $u_i$. Here $\\varphi(m) = |\\{1 \\le k \\le m : \\gcd(k, m) = 1\\}|$ is Euler’s totient function.',
    keyIdea:
      'A CRS picks one representative from every class of $\\mathbb{Z}/m\\mathbb{Z}$ ($m$ elements), while an RRS picks one representative from each invertible class in $(\\mathbb{Z}/m\\mathbb{Z})^\\times$ ($\\varphi(m)$ elements).',
    steps: [
      {
        label: '1. Complete Residue System (CRS)',
        math: ['|S| = m, \\qquad r_i \\not\\equiv r_j \\pmod{m} \\;\\; (\\forall\\, i \\ne j)'],
        note: 'Any $m$ pairwise incongruent integers form a CRS modulo $m$. Alongside $\\{0, 1, \\dots, m - 1\\}$, the symmetric set $\\{-\\frac{m-1}{2}, \\dots, \\frac{m-1}{2}\\}$ (for odd $m$) minimizes magnitudes when checking powers.',
        tag: 'crs',
        chips: [
          { text: '$|S| = m$', tone: 'blue', tag: 'crs' },
          { text: '$\\{0, \\pm 1, \\dots, \\pm \\frac{m-1}{2}\\}$', tone: 'green', tag: 'crs' },
        ],
      },
      {
        label: '2. Reduced Residue System (RRS) and Euler Totient',
        math: ['R = \\{u_1, \\dots, u_{\\varphi(m)}\\}, \\qquad \\gcd(u_i, m) = 1, \\qquad \\varphi(m) = |\\{1 \\le k \\le m : \\gcd(k, m) = 1\\}|'],
        note: 'Filtering a CRS down to classes coprime to $m$ leaves an RRS of size $\\varphi(m)$, matching the unit group $(\\mathbb{Z}/m\\mathbb{Z})^\\times$. For $m = 12$, the canonical RRS is $\\{1, 5, 7, 11\\}$ with $\\varphi(12) = 4$.',
        isKeyManipulation: true,
        tag: 'rrs',
        chips: [
          { text: '$|R| = \\varphi(m)$', tone: 'violet', tag: 'rrs' },
          { text: '$\\varphi(12) = 4$', tone: 'gold', tag: 'rrs' },
        ],
      },
      {
        label: '3. Least-Absolute Residues and Repeated Squaring',
        math: [
          '100 = 64 + 32 + 4: \\quad 3^2 = 9 \\equiv -8,\\; 3^4 \\equiv 64 \\equiv -4,\\; 3^8 \\equiv (-4)^2 = 16 \\equiv -1,\\; 3^{16} \\equiv 1 \\pmod{17}',
          '3^{100} = 3^{64} \\cdot 3^{32} \\cdot 3^4 \\equiv 1 \\cdot 1 \\cdot (-4) \\equiv 13 \\pmod{17}',
        ],
        note: 'Using the least-absolute CRS $\\{0, \\pm 1, \\dots, \\pm 8\\}$ modulo $17$ keeps every squaring tiny ($3^4 \\equiv -4$, $3^8 \\equiv 16 \\equiv -1$), evaluating $3^{100} \\equiv 13 \\pmod{17}$ in four squarings without handling large numbers.',
        tag: 'binexp',
        chips: [{ text: '$3^{100} \\equiv 13 \\pmod{17}$', tone: 'blue', tag: 'binexp' }],
      },
    ],
    takeaway:
      'Symmetric residue systems simplify polynomial and power checks by keeping numbers near $0$, while reduced residue systems isolate the multiplicative group $(\\mathbb{Z}/m\\mathbb{Z})^\\times$ needed for Euler’s and Wilson’s theorems.',
    pitfall:
      'Treating any $m$ distinct integers as a CRS without checking pairwise incongruence modulo $m$ (for instance, $\\{0, 1, 4, 9, 16\\}$ has five integers but repeats residues mod $5$ since $1 \\equiv 16$ and $4 \\equiv 9$), or omitting $\\gcd(u_i, m) = 1$ when verifying an RRS.',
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
    mode: 'live',
    liveModuleId: 'linear-congruence-wheel',
    page: 142,
    statement:
      'Let $m \\ge 1$, $a, b \\in \\mathbb{Z}$, and $d = \\gcd(a, m)$. The linear congruence $ax \\equiv b \\pmod{m}$ admits an integer solution $x$ if and only if $d \\mid b$. When $d \\mid b$, it has exactly $d$ incongruent solutions modulo $m$, given by $x \\equiv x_0 + k \\frac{m}{d} \\pmod{m}$ for $k = 0, 1, \\dots, d - 1$, where $x_0$ is the unique solution modulo $m/d$ to $(a/d)x \\equiv b/d \\pmod{m/d}$. In particular, when $\\gcd(a, m) = 1$, $ax \\equiv b \\pmod{m}$ has a unique solution modulo $m$.',
    keyIdea:
      'Rewrite $ax \\equiv b \\pmod{m}$ as the linear Diophantine equation $ax + my = b$, divide by $d = \\gcd(a, m)$ to obtain a unique residue $x_0 \\pmod{m/d}$, and lift it to $d$ classes modulo $m$.',
    steps: [
      {
        label: '1. Equivalence to a Linear Diophantine Equation',
        whyMove: 'Translate $ax \\equiv b \\pmod{m}$ back into an integer equation $ax + my = b$ so Chapter 1’s Linear Diophantine Theorem (Thm 1.12) resolves solvability at once.',
        lines: [
          {
            math: 'ax \\equiv b \\pmod{m} \\iff m \\mid (ax - b) \\iff \\exists\\, y \\in \\mathbb{Z}:\\; ax + my = b',
            reason: 'Definition 4.1 converts the congruence into an integer linear combination of $a$ and $m$.',
          },
          {
            math: '\\bigl(\\exists\\, x, y \\in \\mathbb{Z}:\\; ax + my = b\\bigr) \\iff d = \\gcd(a, m) \\mid b',
            reason: 'By Theorem 1.12, the Diophantine equation has a solution iff $d = \\gcd(a, m)$ divides $b$.',
            highlight: true,
          },
        ],
        math: ['\\bigl(\\exists\\, x \\in \\mathbb{Z}:\\; ax \\equiv b \\pmod{m}\\bigr) \\iff \\bigl(\\exists\\, x, y \\in \\mathbb{Z}:\\; ax + my = b\\bigr) \\iff d = \\gcd(a, m) \\mid b'],
        note: 'By Theorem 1.12, the integer equation $ax + my = b$ has a solution if and only if $d = \\gcd(a, m)$ divides $b$, establishing the solvability criterion.',
        tag: 'dioph',
        chips: [{ text: '$d = \\gcd(a, m) \\mid b$', tone: 'blue', tag: 'dioph' }],
      },
      {
        label: '2. Reduce Modulo m/d and Solve via Bézout',
        whyMove: 'Divide out $d = \\gcd(a, m)$ from $a, b,$ and $m$ simultaneously so the reduced coefficient $a/d$ becomes coprime to $m/d$ and invertible by Bézout’s Identity.',
        lines: [
          {
            math: 'm \\mid (ax - b) \\iff \\frac{m}{d} \\Bigm| \\left(\\frac{a}{d}x - \\frac{b}{d}\\right) \\iff \\frac{a}{d} x \\equiv \\frac{b}{d} \\pmod{\\frac{m}{d}}',
            reason: 'Dividing the integer divisibility by $d > 0$ yields an equivalent congruence with $\\gcd(a/d, m/d) = 1$ (Thm 1.8(b)).',
          },
          {
            math: '\\exists\\, x_1, y_1 \\in \\mathbb{Z}:\\; \\frac{a}{d} x_1 + \\frac{m}{d} y_1 = 1 \\implies \\frac{a}{d} x_1 \\equiv 1 \\pmod{\\frac{m}{d}}',
            reason: 'Bézout’s Identity (Thm 1.7) supplies integers $x_1, y_1$ giving an inverse $x_1$ of $a/d$ modulo $m/d$.',
          },
          {
            math: 'x_0 := \\frac{b}{d} x_1 \\implies \\frac{a}{d} x_0 \\equiv \\frac{b}{d} \\pmod{\\frac{m}{d}}',
            reason: 'Scaling by the integer $b/d$ produces a solution $x_0$ modulo $m/d$.',
          },
          {
            math: '\\frac{a}{d} x \\equiv \\frac{a}{d} x_0 \\pmod{\\frac{m}{d}} \\xrightarrow{\\text{Thm 4.3}} x \\equiv x_0 \\pmod{\\frac{m}{d}}',
            reason: 'Because $\\gcd(a/d, m/d) = 1$, modular cancellation forces $x_0$ to be unique modulo $m/d$.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{a}{d} x \\equiv \\frac{b}{d} \\pmod{\\frac{m}{d}}, \\qquad \\frac{a}{d} x_1 + \\frac{m}{d} y_1 = 1 \\implies x_0 = \\frac{b}{d} x_1',
        ],
        note: 'When $d \\mid b$, dividing $m \\mid (ax - b)$ by $d$ yields the equivalent congruence $(a/d)x \\equiv (b/d) \\pmod{m/d}$ with $\\gcd(a/d, m/d) = 1$. Bézout’s Identity (Theorem 1.7) gives $x_1, y_1 \\in \\mathbb{Z}$ with $(a/d)x_1 \\equiv 1 \\pmod{m/d}$, so $x_0 = (b/d)x_1$ is the unique solution modulo $m/d$ by Theorem 4.3.',
        isKeyManipulation: true,
        tag: 'bezout',
        chips: [
          { text: '$x \\equiv x_0 \\pmod{m/d}$', tone: 'green', tag: 'bezout' },
          { text: '$x_0 = (b/d)x_1$', tone: 'gold', tag: 'bezout' },
        ],
      },
      {
        label: '3. Count the d Incongruent Lifts Modulo m',
        whyMove: 'Unroll the single class $x \\equiv x_0 \\pmod{m/d}$ into $x = x_0 + k(m/d)$ and check when two lifts collide modulo $m$.',
        lines: [
          {
            math: 'x \\equiv x_0 \\pmod{\\frac{m}{d}} \\iff x = x_0 + k\\frac{m}{d} \\qquad (k \\in \\mathbb{Z})',
            reason: 'Every solution is a shift of $x_0$ by an integer multiple of $m/d$.',
          },
          {
            math: 'x_0 + k_1\\frac{m}{d} \\equiv x_0 + k_2\\frac{m}{d} \\pmod{m} \\iff m \\Bigm| (k_1 - k_2)\\frac{m}{d} \\iff d \\mid (k_1 - k_2)',
            reason: 'Dividing the divisibility by $m/d > 0$ shows two lifts agree modulo $m$ iff $k_1 \\equiv k_2 \\pmod{d}$.',
          },
          {
            math: 'k \\in \\{0, 1, \\dots, d - 1\\} \\implies x \\equiv x_0 + k\\frac{m}{d} \\pmod{m} \\quad (d \\text{ lifts})',
            reason: 'Every $k \\in \\mathbb{Z}$ reduces uniquely modulo $d$ to $\\{0, \\dots, d - 1\\}$, exhausting all $d$ solutions modulo $m$ without repetition (e.g., $4x \\equiv 8 \\pmod{12} \\Rightarrow x \\equiv 2, 5, 8, 11$; unique when $d = 1$).',
            highlight: true,
          },
        ],
        math: [
          'x = x_0 + k\\frac{m}{d}, \\qquad x_0 + k_1\\frac{m}{d} \\equiv x_0 + k_2\\frac{m}{d} \\pmod{m} \\iff d \\mid (k_1 - k_2)',
        ],
        note: 'Two lifts $x_0 + k_1(m/d)$ and $x_0 + k_2(m/d)$ coincide modulo $m$ if and only if $k_1 \\equiv k_2 \\pmod{d}$. Because every integer $k$ reduces modulo $d$ to a unique index in $\\{0, 1, \\dots, d - 1\\}$, these $d$ values exhaust all solutions modulo $m$ without repetition.',
        tag: 'lifts',
        chips: [
          { text: '$x_0 + k(m/d)$', tone: 'violet', tag: 'lifts' },
          { text: '$d \\text{ solutions}$', tone: 'red', tag: 'lifts' },
        ],
      },
    ],
    takeaway:
      'Every linear congruence $ax \\equiv b \\pmod{m}$ has either $0$ solutions (when $d \\nmid b$) or exactly $d = \\gcd(a, m)$ solutions spaced by $m/d$; in particular, units $a$ have unique inverses modulo $m$.',
    pitfall:
      'Forgetting to list all $d$ lifts after dividing by $d = \\gcd(a, m)$: reducing $2x \\equiv 2 \\pmod{6}$ gives $x \\equiv 1 \\pmod{3}$, which corresponds to two solutions modulo $6$, namely $x \\equiv 1$ and $x \\equiv 4 \\pmod{6}$.',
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
    interactiveBridge: 'concept-whiteboard',
    page: 142,
    statement:
      'Let $m \\ge 1$ and $a, b, c, d, r, s \\in \\mathbb{Z}$. Consider the system of congruences in $x, y$: $ax + by \\equiv r \\pmod{m}$ and $cx + dy \\equiv s \\pmod{m}$, and put $\\Delta = ad - bc$. If $\\gcd(\\Delta, m) = 1$, then the system has a unique solution $(x, y)$ modulo $m$, given by $x \\equiv \\Delta^{-1}(dr - bs) \\pmod{m}$ and $y \\equiv \\Delta^{-1}(as - cr) \\pmod{m}$, where $\\Delta\\Delta^{-1} \\equiv 1 \\pmod{m}$.',
    keyIdea:
      'Eliminate one variable at a time to obtain $\\Delta x \\equiv dr - bs$ and $\\Delta y \\equiv as - cr \\pmod{m}$, invert $\\Delta$ using $\\gcd(\\Delta, m) = 1$, and verify sufficiency by back-substitution.',
    steps: [
      {
        label: '1. Eliminate y and x to Expose the Determinant Δ',
        math: [
          'd(ax + by) - b(cx + dy) \\equiv dr - bs \\implies \\Delta x \\equiv dr - bs \\pmod{m}',
          'a(cx + dy) - c(ax + by) \\equiv as - cr \\implies \\Delta y \\equiv as - cr \\pmod{m}',
        ],
        note: 'Taking integer linear combinations of the two congruences eliminates one variable at a time and leaves the $2 \\times 2$ determinant $\\Delta = ad - bc$ in front of the other.',
        isKeyManipulation: true,
        tag: 'elim',
        chips: [
          { text: '$\\Delta = ad - bc$', tone: 'gold', tag: 'elim' },
          { text: '$\\Delta x \\equiv dr - bs$', tone: 'blue', tag: 'elim' },
        ],
      },
      {
        label: '2. Invert Δ Modulo m',
        math: ['\\gcd(\\Delta, m) = 1 \\implies \\exists!\\, \\Delta^{-1} \\pmod{m}:\\; x \\equiv \\Delta^{-1}(dr - bs),\\; y \\equiv \\Delta^{-1}(as - cr) \\pmod{m}'],
        note: 'Because $\\gcd(\\Delta, m) = 1$, Theorem 4.5 supplies a unique modular inverse $\\Delta^{-1} \\pmod{m}$, showing that any solution $(x, y)$ modulo $m$ must match these formulas.',
        tag: 'invert',
        chips: [
          { text: '$\\Delta \\Delta^{-1} \\equiv 1 \\pmod{m}$', tone: 'green', tag: 'invert' },
        ],
      },
      {
        label: '3. Verify Sufficiency by Direct Substitution',
        math: ['ax + by \\equiv \\Delta^{-1}\\bigl(a(dr - bs) + b(as - cr)\\bigr) = \\Delta^{-1}(ad - bc)r \\equiv r \\pmod{m}'],
        note: 'A symmetric substitution confirms $cx + dy \\equiv s \\pmod{m}$, proving that the candidate pair actually solves the system and is therefore the unique solution modulo $m$.',
        tag: 'check',
        chips: [{ text: '$(x, y) \\pmod{m} \\text{ unique}$', tone: 'violet', tag: 'check' }],
      },
    ],
    takeaway:
      'Cramer’s rule carries over to $\\mathbb{Z}/m\\mathbb{Z}$ verbatim whenever $\\gcd(ad - bc, m) = 1$; over a prime modulus $p$, this reduces to the familiar condition $\\Delta \\not\\equiv 0 \\pmod{p}$.',
    pitfall:
      'Checking only $\\Delta \\not\\equiv 0 \\pmod{m}$ when $m$ is composite: modulo $6$, a system with $\\Delta = 2$ or $3$ has a nonzero determinant that still lacks an inverse, so it may have zero solutions or several.',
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
    bookFigure: 'Fig 4.1 · Coordinate Isomorphism ℤ/15ℤ ≅ ℤ/5ℤ × ℤ/3ℤ & Orthogonal Idempotents',
    statement:
      'Let $m_1, m_2, \\dots, m_r \\ge 1$ be pairwise coprime positive integers ($\\gcd(m_i, m_j) = 1$ for $i \\ne j$), and put $M = \\prod_{i=1}^{r} m_i$. For any integers $a_1, a_2, \\dots, a_r$, the simultaneous system $x \\equiv a_1 \\pmod{m_1},\\; x \\equiv a_2 \\pmod{m_2},\\; \\dots,\\; x \\equiv a_r \\pmod{m_r}$ has a unique solution modulo $M$. Explicitly, set $M_i = M/m_i$, choose $y_i \\in \\mathbb{Z}$ with $M_i y_i \\equiv 1 \\pmod{m_i}$, and define the orthogonal idempotents $e_i = M_i y_i$. Then $e_i \\equiv 1 \\pmod{m_i}$ and $e_i \\equiv 0 \\pmod{m_j}$ for $j \\ne i$, and $x \\equiv \\sum_{i=1}^{r} a_i e_i \\pmod{M}$. Equivalently, $\\Phi : \\mathbb{Z}/M\\mathbb{Z} \\to \\prod_{i=1}^{r} \\mathbb{Z}/m_i\\mathbb{Z}$ given by $\\Phi(x \\bmod M) = (x \\bmod m_1, \\dots, x \\bmod m_r)$ is a ring isomorphism.',
    keyIdea:
      'Construct elements $e_i = M_i y_i$ whose coordinate tuples in $\\prod \\mathbb{Z}/m_j\\mathbb{Z}$ are the standard basis vectors $(0, \\dots, 1, \\dots, 0)$, then take the linear combination $\\sum a_i e_i$.',
    whyItWorks:
      'Because $m_i$ is coprime to $M_i = M/m_i$, we can scale $M_i$ to hit $1 \\pmod{m_i}$ while staying divisible by every other modulus $m_j$.\n\nThe resulting elements $e_i$ act as independent coordinate basis vectors in $\\prod \\mathbb{Z}/m_j\\mathbb{Z}$, allowing any tuple of remainders $(a_1, \\dots, a_r)$ to be assembled without interference.',
    steps: [
      {
        label: '1. Reduction Map Φ onto the Product Grid',
        whyMove: 'Package all $r$ congruences at once as a single coordinate map $\\Phi$ from $\\mathbb{Z}/M\\mathbb{Z}$ onto the product grid $\\prod_{i=1}^r \\mathbb{Z}/m_i\\mathbb{Z}$.',
        lines: [
          {
            math: '\\Phi : \\mathbb{Z}/M\\mathbb{Z} \\longrightarrow \\prod_{i=1}^{r} \\mathbb{Z}/m_i\\mathbb{Z}, \\qquad \\Phi(x \\bmod M) = (x \\bmod m_1,\\; \\dots,\\; x \\bmod m_r)',
            reason: 'Since each $m_i$ divides $M = \\prod_{j=1}^r m_j$, changing $x$ by a multiple of $M$ preserves every $x \\bmod m_i$ (Thm 4.2(2)), making $\\Phi$ well-defined.',
          },
          {
            math: '\\Phi(x + x\') = \\Phi(x) + \\Phi(x\'), \\qquad \\Phi(x x\') = \\Phi(x)\\Phi(x\')',
            reason: 'Ring compatibility in every coordinate (Thm 4.2(2)) makes $\\Phi$ a ring homomorphism.',
            highlight: true,
          },
        ],
        math: [
          '\\Phi : \\mathbb{Z}/M\\mathbb{Z} \\longrightarrow \\prod_{i=1}^{r} \\mathbb{Z}/m_i\\mathbb{Z}, \\qquad \\Phi(x \\bmod M) = (x \\bmod m_1,\\; \\dots,\\; x \\bmod m_r)',
          '\\Phi(x + x\') = \\Phi(x) + \\Phi(x\'), \\qquad \\Phi(x x\') = \\Phi(x)\\Phi(x\')',
        ],
        note: 'Because each $m_i$ divides $M = \\prod_{j=1}^r m_j$, changing $x$ by a multiple of $M$ preserves every coordinate $x \\bmod m_i$, so $\\Phi$ is a well-defined ring homomorphism by Theorem 4.2(2). On the $5 \\times 3$ product grid ($M = 15$), each cell $(a, b)$ represents a simultaneous target pair $(x \\bmod 5,\\; x \\bmod 3)$.',
        tag: 'grid',
        chips: [
          { text: '$\\Phi : \\mathbb{Z}/M\\mathbb{Z} \\to \\prod \\mathbb{Z}/m_i\\mathbb{Z}$', tone: 'blue', tag: 'grid' },
          { text: '$\\mathbb{Z}/15\\mathbb{Z} \\to \\mathbb{Z}/5\\mathbb{Z} \\times \\mathbb{Z}/3\\mathbb{Z}$', tone: 'gold', tag: 'grid' },
        ],
      },
      {
        label: '2. Uniqueness Modulo M and Diagonal Walk Injectivity',
        whyMove: 'Prove $\\Phi$ is injective first: if two integers share every remainder mod $m_i$, pairwise coprimality forces their difference to be divisible by the full product $M$.',
        lines: [
          {
            math: '\\Phi(x \\bmod M) = \\Phi(x\' \\bmod M) \\iff m_i \\mid (x - x\') \\quad (\\forall\\, 1 \\le i \\le r)',
            reason: 'Matching coordinates means every modulus $m_i$ divides the difference $x - x\'$.',
          },
          {
            math: '\\gcd(m_i, m_j) = 1 \\; (i \\neq j) \\implies M = \\prod_{i=1}^{r} m_i \\mid (x - x\') \\iff x \\equiv x\' \\pmod{M}',
            reason: 'Inductively multiplying pairwise coprime divisors (Thm 1.8(c), Lem 1.16(a)) proves uniqueness modulo $M$ and injectivity of $\\Phi$.',
            highlight: true,
          },
          {
            math: 'k \\longmapsto (k \\bmod 5,\\; k \\bmod 3) \\quad \\text{visits all } 15 \\text{ cells without collision}',
            reason: 'On the $5 \\times 3$ grid, the diagonal $(+1, +1)$ walk returns to $(0, 0)$ only at $k = 15$.',
          },
        ],
        math: [
          '\\Phi(x \\bmod M) = \\Phi(x\' \\bmod M) \\iff m_i \\mid (x - x\') \\; (\\forall\\, i) \\implies M = \\prod_{i=1}^{r} m_i \\mid (x - x\')',
          'k \\longmapsto (k \\bmod 5,\\; k \\bmod 3) \\quad \\text{visits all } 15 \\text{ cells without repeating}',
        ],
        note: 'If $x$ and $x\'$ satisfy the same system, then $m_i \\mid (x - x\')$ for every $i$. Pairwise coprimality together with Theorem 1.8(c) and Lemma 1.16(a) inductively forces $M \\mid (x - x\')$, proving uniqueness and injectivity of $\\Phi$: on the $5 \\times 3$ grid, the diagonal $(+1, +1)$ walk never collides before $k = 15$.',
        tag: 'walk',
        chips: [
          { text: '$m_i \\mid (x - x\') \\implies M \\mid (x - x\')$', tone: 'blue', tag: 'walk' },
          { text: '$k \\mapsto (k \\bmod 5,\\; k \\bmod 3)$ injective', tone: 'green', tag: 'walk' },
        ],
      },
      {
        label: '3. Construct Orthogonal Idempotents eᵢ = Mᵢ yᵢ',
        whyMove: 'To build an explicit inverse to $\\Phi$, construct standard basis elements $e_i$ that equal $1 \\pmod{m_i}$ while vanishing modulo every other $m_j$ by starting from $M_i = M/m_i$.',
        lines: [
          {
            math: 'M_i := \\frac{M}{m_i} = \\prod_{j \\neq i} m_j \\xrightarrow{\\text{Lem 1.16(a)}} \\gcd(m_i, M_i) = 1',
            reason: 'Because $m_i$ is coprime to every $m_j$ ($j \\neq i$), it is coprime to their product $M_i$.',
          },
          {
            math: '\\exists\\, y_i \\in \\mathbb{Z}:\\; M_i y_i \\equiv 1 \\pmod{m_i} \\; (\\text{Thm 4.5}), \\qquad e_i := M_i y_i',
            reason: 'Inverting $M_i$ modulo $m_i$ keeps $m_j \\mid M_i \\mid e_i$ for all $j \\neq i$, so $\\Phi(e_i) = (0, \\dots, 1, \\dots, 0)$, $e_i^2 \\equiv e_i$, and $e_i e_j \\equiv 0 \\pmod{M}$ ($i \\neq j$).',
            highlight: true,
          },
          {
            math: '(m_1, m_2) = (5, 3):\\quad e_5 = 3 \\cdot 2 = 6 \\leftrightarrow (1, 0), \\qquad e_3 = 5 \\cdot 2 = 10 \\leftrightarrow (0, 1)',
            reason: 'Verify orthogonality: $e_5^2 = 36 \\equiv 6$, $e_3^2 = 100 \\equiv 10$, $e_5 e_3 = 60 \\equiv 0$, and $6 + 10 \\equiv 1 \\pmod{15}$.',
          },
        ],
        math: [
          'M_i = \\frac{M}{m_i}, \\quad \\gcd(m_i, M_i) = 1 \\implies \\exists\\, y_i:\\; M_i y_i \\equiv 1 \\pmod{m_i}; \\qquad e_i = M_i y_i',
          'e_i \\equiv \\begin{cases} 1 \\pmod{m_i}, \\\\ 0 \\pmod{m_j} & (j \\ne i), \\end{cases} \\qquad e_i^2 \\equiv e_i,\\; e_i e_j \\equiv 0 \\pmod{M} \\; (i \\ne j)',
        ],
        note: 'Pairwise coprimality and Lemma 1.16(a) give $\\gcd(m_i, M_i) = 1$, so Theorem 4.5 supplies $y_i$ with $e_i = M_i y_i \\equiv 1 \\pmod{m_i}$, while $m_j \\mid M_i$ forces $e_i \\equiv 0 \\pmod{m_j}$ for all $j \\neq i$.\n\nFor $(m_1, m_2) = (5, 3)$, this yields $e_5 = 6 \\leftrightarrow (1, 0)$ and $e_3 = 10 \\leftrightarrow (0, 1)$, with $6 + 10 = 16 \\equiv 1 \\pmod{15}$.',
        isKeyManipulation: true,
        tag: 'idem5',
        chips: [
          { text: '$e_5 = 6 \\leftrightarrow (1, 0)$', tone: 'gold', tag: 'idem5' },
          { text: '$e_3 = 10 \\leftrightarrow (0, 1)$', tone: 'red', tag: 'idem3' },
        ],
      },
      {
        label: '4. Explicit Coordinate Reconstruction and Ring Isomorphism',
        whyMove: 'Weight each basis idempotent $e_i$ by its target residue $a_i$ and sum them; reducing modulo any $m_j$ eliminates every other term.',
        lines: [
          {
            math: '\\bar{x} := \\sum_{i=1}^{r} a_i e_i \\implies \\bar{x} \\equiv a_j \\cdot 1 + \\sum_{i \\neq j} a_i \\cdot 0 = a_j \\pmod{m_j}',
            reason: 'Because $e_j \\equiv 1 \\pmod{m_j}$ and $e_i \\equiv 0 \\pmod{m_j}$ for $i \\neq j$, $\\bar{x}$ hits every target simultaneously.',
            highlight: true,
          },
          {
            math: '\\Phi : \\mathbb{Z}/M\\mathbb{Z} \\xrightarrow{\\;\\sim\\;} \\prod_{i=1}^{r} \\mathbb{Z}/m_i\\mathbb{Z} \\qquad \\bigl(x \\equiv 6a + 10b \\pmod{15}\\bigr)',
            reason: 'Existence (surjectivity) plus Step 2 (injectivity) makes $\\Phi$ a ring isomorphism; e.g., $(3, 2) \\mapsto 6(3) + 10(2) = 38 \\equiv 8 \\pmod{15}$.',
          },
        ],
        math: [
          '\\bar{x} = \\sum_{i=1}^{r} a_i e_i \\implies \\bar{x} \\equiv a_j \\cdot 1 + \\sum_{i \\ne j} a_i \\cdot 0 = a_j \\pmod{m_j}',
          '\\Phi : \\mathbb{Z}/M\\mathbb{Z} \\xrightarrow{\\;\\sim\\;} \\prod_{i=1}^{r} \\mathbb{Z}/m_i\\mathbb{Z} \\qquad \\bigl(x \\equiv 6a + 10b \\pmod{15}\\bigr)',
        ],
        note: 'Reducing $\\bar{x} = \\sum_{i=1}^r a_i e_i$ modulo each $m_j$ drops every $i \\neq j$ term and retains $a_j$, proving surjectivity and making $\\Phi$ a ring isomorphism. For $x \\equiv 3 \\pmod{5}$ and $x \\equiv 2 \\pmod{3}$, reconstruction gives $x \\equiv 6(3) + 10(2) = 38 \\equiv 8 \\pmod{15}$.',
        isKeyManipulation: true,
        tag: 'target',
        chips: [
          { text: '$x \\equiv \\sum_{i=1}^r a_i e_i \\pmod{M}$', tone: 'green', tag: 'target' },
          { text: '$x \\equiv 6a + 10b \\pmod{15}$', tone: 'gold', tag: 'target' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Counting Bijection Proof (Without Idempotents)',
        summary:
          'Show that the reduction map $\\Phi : \\mathbb{Z}/M\\mathbb{Z} \\to \\prod_{i=1}^r \\mathbb{Z}/m_i\\mathbb{Z}$ is injective; equal finite cardinality $M$ then forces surjectivity.',
        steps: [
          {
            label: '1. Define the Reduction Map and Match Cardinalities',
            whyMove: 'Bypass constructing modular inverses entirely by comparing the finite sizes of the domain $\\mathbb{Z}/M\\mathbb{Z}$ and codomain $\\prod \\mathbb{Z}/m_i\\mathbb{Z}$.',
            lines: [
              {
                math: '\\Phi : \\mathbb{Z}/M\\mathbb{Z} \\longrightarrow \\prod_{i=1}^{r} \\mathbb{Z}/m_i\\mathbb{Z}, \\qquad \\Phi(x \\bmod M) = (x \\bmod m_1,\\; \\dots,\\; x \\bmod m_r)',
                reason: 'Well-defined because $m_i \\mid M$ implies $x \\equiv y \\pmod{M} \\Rightarrow x \\equiv y \\pmod{m_i}$ for each $i$.',
              },
              {
                math: '|\\mathbb{Z}/M\\mathbb{Z}| = M = \\prod_{i=1}^{r} m_i = \\left|\\prod_{i=1}^{r} \\mathbb{Z}/m_i\\mathbb{Z}\\right|',
                reason: 'Domain and codomain are finite sets of identical cardinality $M$.',
                highlight: true,
              },
            ],
            math: [
              '\\Phi : \\mathbb{Z}/M\\mathbb{Z} \\longrightarrow \\prod_{i=1}^{r} \\mathbb{Z}/m_i\\mathbb{Z}, \\qquad \\Phi(x \\bmod M) = (x \\bmod m_1,\\; \\dots,\\; x \\bmod m_r)',
              '|\\mathbb{Z}/M\\mathbb{Z}| = M = \\prod_{i=1}^{r} m_i = \\left|\\prod_{i=1}^{r} \\mathbb{Z}/m_i\\mathbb{Z}\\right|',
            ],
            note: 'Because each $m_i$ divides $M$, changing $x$ by a multiple of $M$ does not alter any coordinate $x \\bmod m_i$, so $\\Phi$ is well-defined. Both domain and codomain are finite sets of size $M = m_1 m_2 \\cdots m_r$.',
            tag: 'crt-alt-map',
            chips: [{ text: '$|\\text{dom}(\\Phi)| = |\\text{cod}(\\Phi)| = M$', tone: 'blue', tag: 'crt-alt-map' }],
          },
          {
            label: '2. Prove Injectivity via Pairwise Coprimality',
            whyMove: 'Reduce injectivity to a pure divisibility check: if two residues match in every coordinate, pairwise coprimality upgrades divisibility by each $m_i$ to divisibility by $M$.',
            lines: [
              {
                math: '\\Phi(x \\bmod M) = \\Phi(y \\bmod M) \\iff m_i \\mid (x - y) \\quad (\\forall\\, 1 \\le i \\le r)',
                reason: 'Equal tuples mean $x$ and $y$ agree modulo every $m_i$.',
              },
              {
                math: '\\gcd(m_i, m_j) = 1 \\; (i \\neq j) \\xrightarrow{\\text{Thm 1.8(c), Lem 1.16(a)}} M = \\prod_{i=1}^{r} m_i \\mid (x - y) \\iff x \\equiv y \\pmod{M}',
                reason: 'Proves $\\Phi$ is injective (two distinct classes modulo $M$ never land on the same tuple).',
                highlight: true,
              },
            ],
            math: [
              '\\Phi(x \\bmod M) = \\Phi(y \\bmod M) \\iff m_i \\mid (x - y) \\quad (\\forall\\, 1 \\le i \\le r)',
              '\\gcd(m_i, m_j) = 1 \\; (i \\neq j) \\xrightarrow{\\text{Thm 1.8(c), Lem 1.16(a)}} M = \\prod_{i=1}^{r} m_i \\mid (x - y) \\iff x \\equiv y \\pmod{M}',
            ],
            note: 'If two classes modulo $M$ have the same image under $\\Phi$, then every $m_i$ divides $x - y$. Pairwise coprimality upgrades this inductively to $M \\mid (x - y)$ by Theorem 1.8(c) and Lemma 1.16(a), proving injectivity and uniqueness.',
            isKeyManipulation: true,
            tag: 'crt-alt-inj',
            chips: [{ text: '$m_i \\mid (x-y) \\Rightarrow M \\mid (x-y)$', tone: 'gold', tag: 'crt-alt-inj' }],
          },
          {
            label: '3. Deduce Surjectivity by Equal Finite Size',
            whyMove: 'Invoke the Pigeonhole Principle: an injective map between two finite sets of the exact same size $M$ must be surjective.',
            lines: [
              {
                math: '\\Phi \\text{ injective} \\;\\land\\; |\\text{dom}(\\Phi)| = |\\text{cod}(\\Phi)| = M < \\infty \\implies \\Phi \\text{ is bijective}',
                reason: 'Every tuple $(a_1, \\dots, a_r)$ admits a unique preimage $x \\bmod M$ without computing any inverse.',
                highlight: true,
              },
              {
                math: '\\Phi(x + y) = \\Phi(x) + \\Phi(y), \\qquad \\Phi(xy) = \\Phi(x)\\Phi(y)',
                reason: 'Ring compatibility (Thm 4.2(2)) upgrades the bijection to a ring isomorphism.',
              },
            ],
            math: [
              '\\Phi \\text{ injective and } |\\text{dom}(\\Phi)| = |\\text{cod}(\\Phi)| = M < \\infty \\implies \\Phi \\text{ is bijective}',
              '\\Phi(x + y) = \\Phi(x) + \\Phi(y), \\qquad \\Phi(xy) = \\Phi(x)\\Phi(y)',
            ],
            note: 'An injective map between two finite sets of equal size $M$ is automatically surjective, so every tuple $(a_1, \\dots, a_r)$ admits a unique solution modulo $M$ without computing inverses; Theorem 4.2 makes $\\Phi$ a ring isomorphism.',
            tag: 'crt-alt-bij',
            chips: [{ text: 'Injective + equal finite size ⇒ bijective', tone: 'green', tag: 'crt-alt-bij' }],
          },
        ],
      },
    ],
    takeaway:
      'CRT splits arithmetic modulo a composite $M = \\prod p_i^{e_i}$ into independent prime-power coordinates, underpinning polynomial root counts, multiplicativity of $\\varphi(n)$, and Olympiad existence constructions.',
    pitfall:
      'Applying CRT to moduli that are only mutually coprime rather than pairwise coprime: $(6, 10, 15)$ satisfies $\\gcd(6, 10, 15) = 1$, yet $x \\equiv 1 \\pmod{6}$ and $x \\equiv 2 \\pmod{10}$ conflict modulo $2$ and have no solution.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 144,
    statement:
      'Let $m_1, m_2, \\dots, m_r \\ge 1$ be arbitrary positive integers and $a_1, \\dots, a_r \\in \\mathbb{Z}$. The system $x \\equiv a_i \\pmod{m_i}$ ($1 \\le i \\le r$) has a solution if and only if $a_i \\equiv a_j \\pmod{\\gcd(m_i, m_j)}$ for all $1 \\le i < j \\le r$. When this compatibility condition holds, the solution is unique modulo $L = \\operatorname{lcm}(m_1, m_2, \\dots, m_r)$.',
    keyIdea:
      'Factor each modulus into prime powers, use pairwise compatibility to discard all non-maximal powers of each prime, and merge the remaining maximal prime powers by coprime CRT.',
    steps: [
      {
        label: '1. Necessity and Uniqueness Modulo L',
        math: [
          '\\gcd(m_i, m_j) \\mid (x - a_i) \\text{ and } \\gcd(m_i, m_j) \\mid (x - a_j) \\implies \\gcd(m_i, m_j) \\mid (a_i - a_j)',
          'm_i \\mid (x - x\') \\; (\\forall i) \\iff L = \\operatorname{lcm}(m_1, \\dots, m_r) \\mid (x - x\')',
        ],
        note: 'Any common solution $x$ forces $a_i \\equiv x \\equiv a_j \\pmod{\\gcd(m_i, m_j)}$, proving necessity. Uniqueness modulo $L = \\operatorname{lcm}(m_1, \\dots, m_r)$ follows from the definition of the least common multiple.',
        tag: 'nec',
        chips: [
          { text: '$a_i \\equiv a_j \\pmod{\\gcd(m_i, m_j)}$', tone: 'blue', tag: 'nec' },
          { text: '$L = \\operatorname{lcm}(m_1, \\dots, m_r)$', tone: 'gold', tag: 'nec' },
        ],
      },
      {
        label: '2. Prime-Power Decomposition of Each Modulus',
        math: [
          '\\forall\\, \\text{prime } p \\mid L:\\quad p^{e_i} \\parallel m_i,\\quad e := \\max_{1 \\le i \\le r} e_i \\implies p^e \\parallel L',
          'x \\equiv a_i \\pmod{m_i} \\iff \\forall\\, \\text{prime } p \\mid L,\\; x \\equiv a_i \\pmod{p^{e_i}}',
        ],
        note: 'When $L = 1$, every $m_i = 1$ so $x = 0$ solves all congruences; otherwise, letting $p^{e_i}$ be the highest power of $p$ dividing $m_i$, Theorem 4.7 replaces each congruence $x \\equiv a_i \\pmod{m_i}$ by its equivalent list of pairwise coprime prime-power congruences.',
        isKeyManipulation: true,
        tag: 'split',
        chips: [
          { text: '$p^{e_i} \\parallel m_i$', tone: 'violet', tag: 'split' },
        ],
      },
      {
        label: '3. Retain the Maximal Power of Each Prime and Recombine',
        math: [
          'e_j = e \\implies p^{e_i} \\mid \\gcd(m_i, m_j) \\mid (a_j - a_i)',
          'x \\equiv a_j \\pmod{p^e} \\; (\\forall\\, \\text{prime } p \\mid L) \\implies \\exists!\\, x \\pmod{L}',
        ],
        note: 'For each prime $p \\mid L$, pick an index $j$ achieving the maximum exponent $e = \\max_i e_i$, so $p^{e_i} \\mid \\gcd(m_i, m_j)$ for every $i$. Pairwise compatibility guarantees $x \\equiv a_j \\pmod{p^e}$ implies every lower-power congruence for $p$, and Theorem 4.7 merges the coprime powers $p^e$ modulo $L$.',
        tag: 'merge',
        chips: [
          { text: '$x \\equiv a_j \\pmod{p^e}$', tone: 'green', tag: 'merge' },
          { text: '$\\exists!\\, x \\pmod{L}$', tone: 'blue', tag: 'merge' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Inductive Two-at-a-Time Merge via Bézout & Distributivity',
        summary: 'Merge congruences two at a time using Linear Congruences (Thm 4.5) and gcd-lcm distributivity (Thm 2.14), avoiding explicit prime factorization of the moduli.',
        steps: [
          {
            label: '1. Two-Congruence Base Case via Linear Congruence (Thm 4.5)',
            whyMove: 'For $r = 1$, uniqueness modulo $m_1$ holds at once; for $r = 2$, parametrize the first congruence as $x = a_1 + m_1 t$ and substitute into the second to collapse the pair into one linear congruence in $t$ solved by Theorem 4.5.',
            lines: [
              {
                math: 'x \\equiv a_1 \\pmod{m_1} \\iff x = a_1 + m_1 t \\implies m_1 t \\equiv a_2 - a_1 \\pmod{m_2}',
                reason: 'Substituting $x = a_1 + m_1 t$ converts the two-congruence system into a single linear congruence in $t$.',
              },
              {
                math: 'd := \\gcd(m_1, m_2) \\mid (a_2 - a_1) \\xrightarrow{\\text{Thm 4.5}} \\exists!\\, t \\pmod{\\frac{m_2}{d}} \\implies \\exists!\\, x \\pmod{\\frac{m_1 m_2}{d} = \\operatorname{lcm}(m_1, m_2)}',
                reason: 'Unique $t \\pmod{m_2/d}$ produces unique $x = a_1 + m_1 t$ modulo $m_1(m_2/d) = \\operatorname{lcm}(m_1, m_2)$.',
                highlight: true,
              },
            ],
            math: [
              'x = a_1 + m_1 t \\equiv a_2 \\pmod{m_2} \\iff m_1 t \\equiv a_2 - a_1 \\pmod{m_2}',
              'd = \\gcd(m_1, m_2) \\mid (a_2 - a_1) \\implies \\exists!\\, t \\pmod{\\frac{m_2}{d}} \\implies \\exists!\\, x \\pmod{\\operatorname{lcm}(m_1, m_2)}',
            ],
            note: 'For one congruence, $x \\equiv a_1 \\pmod{m_1}$ is already unique modulo $m_1$. For two congruences, parametrizing the first as $x = a_1 + m_1 t$ converts the second into $m_1 t \\equiv a_2 - a_1 \\pmod{m_2}$.\n\nBy Theorem 4.5, this is solvable if and only if $d = \\gcd(m_1, m_2)$ divides $a_2 - a_1$. When it does, $t$ is unique modulo $m_2/d$, so $x$ is unique modulo $m_1 m_2 / d = \\operatorname{lcm}(m_1, m_2)$.',
            isKeyManipulation: true,
            tag: 'gcrt-alt-r2',
            chips: [{ text: '$m_1 t \\equiv a_2 - a_1 \\pmod{m_2}$', tone: 'blue', tag: 'gcrt-alt-r2' }],
          },
          {
            label: '2. Inductive merge of x ≡ A (mod Lᵣ) with x ≡ aᵣ₊₁ (mod mᵣ₊₁)',
            whyMove: 'Collapse the first $r$ congruences into one class $A \\pmod{L_r}$ by induction, leaving a single $2$-congruence merge with $m_{r+1}$.',
            lines: [
              {
                math: 'L_r := \\operatorname{lcm}(m_1, \\dots, m_r), \\qquad x \\equiv A \\pmod{L_r} \\;\\land\\; x \\equiv a_{r+1} \\pmod{m_{r+1}}',
                reason: 'By the induction hypothesis, the first $r$ congruences are equivalent to $x \\equiv A \\pmod{L_r}$.',
              },
              {
                math: 'd := \\gcd(L_r,\\; m_{r+1}); \\qquad \\text{Step 1 merges uniquely mod } \\operatorname{lcm}(L_r, m_{r+1}) = L_{r+1} \\iff d \\mid (A - a_{r+1})',
                reason: 'The entire inductive step reduces to verifying one divisibility: $d \\mid (A - a_{r+1})$.',
                highlight: true,
              },
            ],
            math: [
              'L_r = \\operatorname{lcm}(m_1, \\dots, m_r), \\qquad d := \\gcd(L_r,\\; m_{r+1})',
              '\\text{Solvable} \\iff d \\mid (A - a_{r+1})',
            ],
            note: 'By the induction hypothesis, the first $r$ congruences collapse to a single congruence $x \\equiv A \\pmod{L_r}$. Applying Step 1 to this congruence together with $x \\equiv a_{r+1} \\pmod{m_{r+1}}$ yields a unique solution modulo $\\operatorname{lcm}(L_r, m_{r+1}) = L_{r+1}$ precisely when $d = \\gcd(L_r, m_{r+1})$ divides $A - a_{r+1}$.',
            tag: 'gcrt-alt-step',
            chips: [{ text: 'Need $\\gcd(L_r, m_{r+1}) \\mid (A - a_{r+1})$', tone: 'gold', tag: 'gcrt-alt-step' }],
          },
          {
            label: '3. Verify d | (A − aᵣ₊₁) by gcd-lcm distributivity',
            whyMove: 'Distribute $\\gcd(-, m_{r+1})$ across $\\operatorname{lcm}(m_1, \\dots, m_r)$ via Theorem 2.14(4) so pairwise compatibility supplies every piece of $d$.',
            lines: [
              {
                math: '\\forall\\, 1 \\le i \\le r:\\quad \\gcd(m_i, m_{r+1}) \\mid (A - a_i) \\;\\land\\; \\gcd(m_i, m_{r+1}) \\mid (a_i - a_{r+1})',
                reason: 'The first holds since $m_i \\mid (A - a_i)$; the second is the given pairwise compatibility hypothesis.',
              },
              {
                math: '\\forall\\, i \\le r:\\; \\gcd(m_i, m_{r+1}) \\mid (A - a_{r+1}) \\implies \\operatorname{lcm}_{1 \\le i \\le r}\\bigl(\\gcd(m_i, m_{r+1})\\bigr) \\mid (A - a_{r+1})',
                reason: 'Adding the two differences shows every pairwise GCD divides $A - a_{r+1}$, hence so does their LCM.',
              },
              {
                math: 'd = \\gcd\\bigl(\\operatorname{lcm}(m_1, \\dots, m_r),\\; m_{r+1}\\bigr) \\xrightarrow{\\text{Thm 2.14(4)}} \\operatorname{lcm}\\bigl(\\gcd(m_1, m_{r+1}),\\; \\dots,\\; \\gcd(m_r, m_{r+1})\\bigr) \\mid (A - a_{r+1})',
                reason: 'Lattice distributivity identifies that LCM with $d$, completing the induction without factoring.',
                highlight: true,
              },
            ],
            math: [
              'd = \\gcd\\bigl(\\operatorname{lcm}(m_1, \\dots, m_r),\\; m_{r+1}\\bigr) = \\operatorname{lcm}\\bigl(\\gcd(m_1, m_{r+1}),\\; \\dots,\\; \\gcd(m_r, m_{r+1})\\bigr)',
              '\\forall i \\le r:\\; \\gcd(m_i, m_{r+1}) \\mid (A - a_i) + (a_i - a_{r+1}) = A - a_{r+1} \\implies d \\mid (A - a_{r+1})',
            ],
            note: 'For each $1 \\le i \\le r$, $\\gcd(m_i, m_{r+1})$ divides $A - a_i$ because $A \\equiv a_i \\pmod{m_i}$, and it divides $a_i - a_{r+1}$ by pairwise compatibility. Hence it divides their sum $A - a_{r+1}$.\n\nApplying the distributive lattice law of Theorem 2.14(4) inductively shows that $d$ is the least common multiple of these $\\gcd(m_i, m_{r+1})$. Thus $d \\mid (A - a_{r+1})$, closing the induction without factoring the moduli explicitly.',
            isKeyManipulation: true,
            tag: 'gcrt-alt-dist',
            chips: [{ text: 'Distributive law closes induction', tone: 'green', tag: 'gcrt-alt-dist' }],
          },
        ],
      },
    ],
    takeaway:
      'In practice, prime-power splitting both checks compatibility and solves the system: keep only the highest power $p^e$ of each prime dividing $L$ and apply standard CRT modulo $L = \\operatorname{lcm}(m_1, \\dots, m_r)$.',
    pitfall:
      'Stating uniqueness modulo the product $m_1 \\cdots m_r$ instead of $L = \\operatorname{lcm}(m_1, \\dots, m_r)$ (mod $6$ and mod $10$ repeat modulo $30$, not $60$), or checking compatibility only between adjacent congruences instead of all pairs $(i, j)$.',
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
      'By Theorem 4.3, $ar_i \\equiv ar_j \\pmod{m}$ reduces to $r_i \\equiv r_j \\pmod{m/d}$ where $d = \\gcd(a, m)$, which is a bijection on residue classes if and only if $d = 1$ and a $d$-to-$1$ map onto $d\\mathbb{Z}/m\\mathbb{Z}$ otherwise.',
    whyItWorks:
      'On a finite set, injectivity and bijectivity are equivalent. When $\\gcd(a, m) = 1$, modular cancellation prevents collisions under $x \\mapsto ax \\bmod m$, so multiplying an entire residue system by $a$ merely permutes its classes.\n\nWhen $d = \\gcd(a, m) > 1$, the map forgets $x \\bmod d$ and collapses $d$ classes onto each multiple of $d$.',
    steps: [
      {
        label: '1. Translation Bijection S ↦ S + c',
        whyMove: 'Since $|S + c| = |S| = m$ is finite, proving $S + c$ is a CRS reduces to verifying that shifting by $c$ never creates a collision modulo $m$.',
        lines: [
          {
            math: 'r, r\' \\in S:\\quad r + c \\equiv r\' + c \\pmod{m} \\iff r \\equiv r\' \\pmod{m} \\iff r = r\'',
            reason: 'Subtracting $c$ from both sides (Thm 4.2(2)) proves the $m$ shifted elements stay pairwise incongruent.',
            highlight: true,
          },
          {
            math: '|S + c| = m \\;\\land\\; \\text{pairwise incongruent mod } m \\implies S + c \\text{ is a CRS modulo } m',
            reason: 'By Definition 4.4, any $m$ pairwise incongruent integers cover every class of $\\mathbb{Z}/m\\mathbb{Z}$ once.',
          },
        ],
        math: ['r + c \\equiv r\' + c \\pmod{m} \\iff r \\equiv r\' \\pmod{m} \\iff r = r\''],
        note: 'Subtracting $c$ shows that $r + c$ and $r\' + c$ are incongruent whenever $r, r\' \\in S$ are distinct, so $S + c$ consists of $m$ pairwise incongruent residues and forms a CRS modulo $m$.',
        tag: 'arrows',
        chips: [{ text: '$S + c \\equiv S \\pmod{m}$', tone: 'blue', tag: 'arrows' }],
      },
      {
        label: '2. Coprime Scaling Bijection (d = 1)',
        whyMove: 'Use Modular Cancellation (Thm 4.3) to test injectivity of $x \\mapsto ax \\bmod m$, and Lemma 1.16(a) to keep units inside the reduced residue system.',
        lines: [
          {
            math: 'd = \\gcd(a, m) = 1 \\implies \\bigl(ar \\equiv ar\' \\pmod{m} \\iff r \\equiv r\' \\pmod{m}\\bigr)',
            reason: 'Coprime cancellation (Thm 4.3) keeps $r, r\' \\in S$ pairwise incongruent ($r \\equiv r\' \\Rightarrow r = r\'$), so $aS$ has $m$ distinct classes and is a CRS.',
            highlight: true,
          },
          {
            math: '\\gcd(a, m) = 1 \\;\\land\\; \\gcd(u, m) = 1 \\xrightarrow{\\text{Lem 1.16(a)}} \\gcd(au, m) = 1',
            reason: 'Every scaled unit $au$ ($u \\in R$) remains coprime to $m$, and Thm 4.3 keeps all $\\varphi(m)$ classes distinct, so $aR$ is an RRS.',
          },
        ],
        math: [
          'd = \\gcd(a, m) = 1 \\implies \\bigl(ar \\equiv ar\' \\pmod{m} \\iff r = r\'\\bigr)',
          '\\gcd(a, m) = \\gcd(u, m) = 1 \\implies \\gcd(au, m) = 1 \\implies aR \\text{ is an RRS}',
        ],
        note: 'When $\\gcd(a, m) = 1$, Theorem 4.3 ensures pairwise incongruence of both $aS$ and $aR$, and Lemma 1.16(a) keeps every $au$ coprime to $m$, so $aS$ is a CRS and $aR$ is an RRS.',
        isKeyManipulation: true,
        tag: 'gcd',
        chips: [
          { text: '$\\gcd(a, m) = 1$', tone: 'green', tag: 'gcd' },
          { text: '$aS \\equiv S,\\; aR \\equiv R$', tone: 'gold', tag: 'arrows' },
        ],
      },
      {
        label: '3. Non-Coprime d-to-1 Collapse (d > 1)',
        whyMove: 'Apply Theorem 4.5 to $ax \\equiv r \\pmod{m}$ when $d = \\gcd(a, m) > 1$ to see the exact image subgroup and fiber size $d$.',
        lines: [
          {
            math: 'd = \\gcd(a, m) > 1 \\implies \\forall\\, x \\in S,\\; d \\mid ax \\implies \\operatorname{Im}(x \\mapsto ax \\bmod m) \\subseteq \\{0, d, 2d, \\dots, (m/d - 1)d\\}',
            reason: 'Every output is divisible by $d$, missing all residues not divisible by $d$ (so $aS$ cannot be a CRS).',
          },
          {
            math: 'd \\mid r \\xrightarrow{\\text{Thm 4.5}} ax \\equiv r \\pmod{m} \\text{ has } d \\text{ solutions in } S',
            reason: 'Each of the $m/d$ multiples $r \\in \\{0, d, 2d, \\dots, (m/d - 1)d\\}$ receives $d$ preimages (e.g., $x \\mapsto 2x \\pmod{6}$ hits $\\{0, 2, 4\\}$ twice each).',
            highlight: true,
          },
          {
            math: 'd \\mid au \\;\\land\\; d \\mid m \\implies \\gcd(au, m) \\ge d > 1 \\implies aR \\text{ is not an RRS}',
            reason: 'No element of $aR$ stays coprime to $m$, proving the converse direction of both equivalences.',
          },
        ],
        math: ['d = \\gcd(a, m) > 1 \\implies ax \\equiv r \\pmod{m} \\text{ has } d \\text{ solutions for every multiple } r \\text{ of } d'],
        note: 'Every multiple $ax$ is divisible by $d$, and Theorem 4.5 shows each of the $m/d$ multiples of $d$ modulo $m$ has $d$ preimages in $S$ (e.g., $x \\mapsto 2x \\pmod{6}$ maps $2$-to-$1$ onto $\\{0, 2, 4\\}$). For $aR$, $d \\mid au$ implies $\\gcd(au, m) \\ge d > 1$, so $aR$ cannot be an RRS, completing both equivalences.',
        tag: 'image',
        chips: [
          { text: '$d\\text{-to-}1 \\text{ onto } d\\mathbb{Z}/m\\mathbb{Z}$', tone: 'red', tag: 'image' },
        ],
      },
    ],
    takeaway:
      'Whenever $\\gcd(a, m) = 1$, multiplying a CRS or RRS by $a$ leaves any symmetric function of its residues (such as its sum or product) unchanged modulo $m$, which is the standard proof mechanism for Fermat’s and Euler’s theorems.',
    pitfall:
      'Claiming that $aS$ or $aR$ permutes the residue classes without checking $\\gcd(a, m) = 1$: for $a = 2, m = 6$, $\\{0, 2, 4, 0, 2, 4\\}$ misses all odd classes and destroys bijectivity.',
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
    interactiveBridge: 'concept-whiteboard',
    page: 145,
    statement:
      'Let $p$ be a prime. For every $a \\in \\{1, 2, \\dots, p - 1\\}$, there is a unique inverse $a^{-1} \\in \\{1, 2, \\dots, p - 1\\}$ with $a a^{-1} \\equiv 1 \\pmod{p}$, and $a \\equiv a^{-1} \\pmod{p}$ holds iff $a \\in \\{1, p - 1\\}$. Consequently, $(p - 1)! \\equiv -1 \\pmod{p}$. Conversely, if an integer $n \\ge 2$ satisfies $(n - 1)! \\equiv -1 \\pmod{n}$, then $n$ is prime.',
    keyIdea:
      'Pair every element of $\\{2, \\dots, p - 2\\}$ with its distinct modular inverse $a^{-1}$ so their product reduces to $1 \\pmod{p}$, leaving only the two self-inverses $1$ and $p - 1 \\equiv -1$.',
    steps: [
      {
        label: '1. Existence of Inverses, Base Case p = 2, and Self-Inverses',
        math: [
          '\\gcd(a, p) = 1 \\implies \\exists!\\, a^{-1} \\in \\{1, \\dots, p - 1\\}:\\; a a^{-1} \\equiv 1 \\pmod{p}',
          'a \\equiv a^{-1} \\pmod{p} \\iff a^2 \\equiv 1 \\pmod{p} \\iff p \\mid (a - 1)(a + 1)',
        ],
        note: 'Since $\\gcd(a, p) = 1$ for $1 \\le a \\le p - 1$, Theorem 4.5 provides a unique inverse $a^{-1}$ in the same range. For $p = 2$, $1! = 1 \\equiv -1 \\pmod{2}$; for $p \\ge 3$, Lemma 2.6 restricts $a^2 \\equiv 1 \\pmod{p}$ to $a = 1$ and $a = p - 1$.',
        isKeyManipulation: true,
        tag: 'selfinv',
        chips: [
          { text: '$a^2 \\equiv 1 \\pmod{p}$', tone: 'blue', tag: 'selfinv' },
          { text: '$a \\in \\{1, p - 1\\}$', tone: 'gold', tag: 'selfinv' },
        ],
      },
      {
        label: '2. Pair {2, …, p - 2} into (p - 3)/2 Inverse Pairs',
        math: ['(p - 1)! \\equiv 1 \\cdot (p - 1) \\prod_{\\text{pairs}} (a a^{-1}) \\equiv 1 \\cdot (-1) \\cdot 1 = -1 \\pmod{p}'],
        note: 'The remaining $p - 3$ residues partition into $(p - 3)/2$ disjoint pairs $\\{a, a^{-1}\\}$ (empty when $p = 3$), each with product $1 \\pmod{p}$ (for instance, mod $7$: $6! = 1 \\cdot 6 \\cdot (2 \\cdot 4)(3 \\cdot 5) \\equiv -1$).',
        tag: 'pairs',
        chips: [
          { text: '$(p - 1)! \\equiv -1 \\pmod{p}$', tone: 'green', tag: 'pairs' },
        ],
      },
      {
        label: '3. Converse: Composite n Contradicts (n - 1)! ≡ -1 (mod n)',
        math: ['1 < d < n,\\; d \\mid n \\implies d \\mid (n - 1)! \\text{ and } d \\mid ((n - 1)! + 1) \\implies d \\mid 1'],
        note: 'If $n$ had a proper divisor $1 < d < n$, then $d$ would appear as a factor of $(n - 1)!$ while also dividing $(n - 1)! + 1$, forcing $d \\mid 1$, which is impossible. Thus $n$ must be prime.',
        tag: 'converse',
        chips: [{ text: '$d \\mid 1 \\; (\\text{contra.})$', tone: 'red', tag: 'converse' }],
      },
    ],
    takeaway:
      'Inverse pairing on $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ yields Wilson’s congruence $(p - 1)! \\equiv -1 \\pmod{p}$ directly; Chapter 5 (Theorem 5.4) revisits this primality criterion alongside the composite value $(n - 1)! \\equiv 0 \\pmod{n}$ for composite $n > 4$.',
    pitfall:
      'Assuming $(n - 1)! \\equiv -1 \\pmod{n}$ or only two self-inverses modulo composite $n$: for $n = 4$, $3! \\equiv 2 \\pmod{4}$, for composite $n > 4$, $(n - 1)! \\equiv 0 \\pmod{n}$, and modulo $8$, $x^2 \\equiv 1 \\pmod{8}$ has four solutions $\\{1, 3, 5, 7\\}$.',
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
    interactiveBridge: 'concept-whiteboard',
    page: 146,
    statement:
      'Let $m \\ge 1$ and $a, r \\in \\mathbb{Z}$ with $a \\ne 0$ and $\\gcd(a, m) = 1$. The modular fraction $\\frac{r}{a} \\pmod{m}$ denotes the unique residue class $r \\cdot a^{-1} \\pmod{m}$, i.e., the unique solution $x \\pmod{m}$ to $ax \\equiv r \\pmod{m}$.',
    keyIdea:
      'When $\\gcd(a, m) = 1$, writing $\\frac{r}{a} \\pmod{m}$ is shorthand for the unique class solving $ax \\equiv r \\pmod{m}$, letting us postpone computing $a^{-1}$ until the end of a calculation.',
    steps: [
      {
        label: '1. Existence and Uniqueness When gcd(a, m) = 1',
        math: ['\\gcd(a, m) = 1 \\implies \\exists!\\, x \\pmod{m} \\text{ with } ax \\equiv r \\pmod{m}'],
        note: 'Theorem 4.5 guarantees that $ax \\equiv r \\pmod{m}$ has a unique solution modulo $m$ whenever $\\gcd(a, m) = 1$, so the residue class $r a^{-1} \\pmod{m}$ is unambiguously defined.',
        tag: 'unique',
        chips: [
          { text: '$\\gcd(a, m) = 1$', tone: 'green', tag: 'unique' },
          { text: '$\\frac{r}{a} \\equiv r a^{-1} \\pmod{m}$', tone: 'blue', tag: 'unique' },
        ],
      },
      {
        label: '2. Concrete Evaluation via Shifted Multiples',
        math: ['\\frac{1}{2} \\equiv 4 \\pmod{7}, \\qquad -\\frac{1}{4} \\equiv 173 \\pmod{693} \\quad (4 \\cdot 173 = 692 \\equiv -1)'],
        note: 'To evaluate $r/a \\pmod{m}$ by hand, adjust $r$ by a multiple of $m$ until it becomes divisible by $a$ in $\\mathbb{Z}$: here $-1 + 693 = 692 = 4 \\cdot 173$ gives $-1/4 \\equiv 173 \\pmod{693}$.',
        isKeyManipulation: true,
        tag: 'eval',
        chips: [{ text: '$a x \\equiv r \\pmod{m}$', tone: 'gold', tag: 'eval' }],
      },
      {
        label: '3. Restriction to Coprime Denominators',
        math: ['\\gcd(a, m) > 1 \\implies \\frac{r}{a} \\pmod{m} \\text{ is undefined}'],
        note: 'Expressions such as $1/2 \\pmod{6}$ or $2/2 \\pmod{6}$ are undefined because a denominator sharing a factor with $m$ is not invertible in $\\mathbb{Z}/m\\mathbb{Z}$: $2x \\equiv 1 \\pmod{6}$ has no solution, while $2x \\equiv 2 \\pmod{6}$ has two solutions ($1$ and $4$).',
        tag: 'guard',
        chips: [{ text: '$\\gcd(a, m) > 1$ invalid', tone: 'red', tag: 'guard' }],
      },
    ],
    takeaway:
      'Modular fraction notation lets us manipulate rational sums modulo $m$ cleanly before taking a single inverse at the final step.',
    pitfall:
      'Inverting a denominator without checking $\\gcd(a, m) = 1$: $1/2$ is undefined modulo $6$ or $10$ because $\\gcd(2, 6) = 2 > 1$.',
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
    interactiveBridge: 'concept-whiteboard',
    page: 146,
    statement:
      'Let $m \\ge 1$ and suppose $a, b, k \\in \\mathbb{Z} \\setminus \\{0\\}$ are all coprime to $m$. Then: (1) Scaling and Compatibility: $\\frac{kr}{ka} \\equiv \\frac{r}{a} \\pmod{m}$; moreover, if $r_1 \\equiv r_2 \\pmod{m}$ and $a_1 \\equiv a_2 \\pmod{m}$ with $a_1, a_2 \\neq 0$ and $\\gcd(a_1, m) = 1$, then $\\frac{r_1}{a_1} \\equiv \\frac{r_2}{a_2} \\pmod{m}$. (2) Fraction Arithmetic: $\\frac{r}{a} + \\frac{s}{b} \\equiv \\frac{rb + sa}{ab} \\pmod{m}$ and $\\frac{r}{a} \\cdot \\frac{s}{b} \\equiv \\frac{rs}{ab} \\pmod{m}$. (3) Rational Localization Ring $\\mathbb{Z}_{(m)}$: Let $\\mathbb{Z}_{(m)}$ be the set of rational numbers expressible as $r/a \\in \\mathbb{Q}$ with $r, a \\in \\mathbb{Z}$, $a \\neq 0$, and $\\gcd(a, m) = 1$. Then $\\mathbb{Z}_{(m)}$ is a subring of $\\mathbb{Q}$, and the reduction map $\\pi_m : \\mathbb{Z}_{(m)} \\to \\mathbb{Z}/m\\mathbb{Z}$ defined by $\\pi_m(r/a) = r a^{-1} \\bmod m$ is a well-defined ring homomorphism.',
    keyIdea:
      'Multiply through by the coprime common denominator $ab$ to verify that ordinary rational addition, multiplication, and scaling commute with reduction modulo $m$, producing a ring homomorphism $\\pi_m : \\mathbb{Z}_{(m)} \\to \\mathbb{Z}/m\\mathbb{Z}$.',
    steps: [
      {
        label: '1. Scaling and Representative Independence',
        math: ['(ka)(r a^{-1}) \\equiv kr \\pmod{m}, \\qquad a_2(r_1 a_1^{-1}) \\equiv a_1(r_1 a_1^{-1}) \\equiv r_1 \\equiv r_2 \\pmod{m}'],
        note: 'Because $\\gcd(ka, m) = 1$ and $\\gcd(a_2, m) = \\gcd(a_1, m) = 1$, both the scaled congruence and the shifted congruence have a unique solution modulo $m$, which matches $r a^{-1}$ (or $r_1 a_1^{-1}$).',
        tag: 'scale',
        chips: [{ text: '$\\frac{kr}{ka} \\equiv \\frac{r}{a} \\pmod{m}$', tone: 'blue', tag: 'scale' }],
      },
      {
        label: '2. Cross-Multiplied Fraction Sum and Product',
        math: [
          '(ab)(r a^{-1} + s b^{-1}) = br(a a^{-1}) + as(b b^{-1}) \\equiv rb + sa \\pmod{m}',
          '(ab)(r a^{-1} \\cdot s b^{-1}) = (r a a^{-1})(s b b^{-1}) \\equiv rs \\pmod{m}',
        ],
        note: 'Since $\\gcd(ab, m) = 1$ by Lemma 1.16(a), multiplying by $(ab)^{-1} \\pmod{m}$ yields $\\frac{r}{a} + \\frac{s}{b} \\equiv \\frac{rb + sa}{ab}$ and $\\frac{r}{a} \\cdot \\frac{s}{b} \\equiv \\frac{rs}{ab} \\pmod{m}$.',
        isKeyManipulation: true,
        tag: 'arith',
        chips: [
          { text: '$\\frac{r}{a} + \\frac{s}{b} \\equiv \\frac{rb+sa}{ab}$', tone: 'green', tag: 'arith' },
          { text: '$\\frac{r}{a} \\cdot \\frac{s}{b} \\equiv \\frac{rs}{ab}$', tone: 'gold', tag: 'arith' },
        ],
      },
      {
        label: '3. Localization Subring ℤ₍ₘ₎ and Homomorphism πₘ',
        math: [
          '\\mathbb{Z}_{(m)} = \\left\\{\\frac{r}{a} \\in \\mathbb{Q} : \\gcd(a, m) = 1\\right\\}, \\qquad \\pi_m\\!\\left(\\frac{r}{a}\\right) = r a^{-1} \\bmod m',
        ],
        note: 'Since $1 = 1/1$ and $\\gcd(ab, m) = 1$, $\\mathbb{Z}_{(m)}$ is closed under subtraction and multiplication. When $r/a = s/b$ with both denominators coprime to $m$, $rb = sa$ forces $r a^{-1} \\equiv s b^{-1} \\pmod{m}$, so $\\pi_m$ is well-defined.\n\nStep 2 shows $\\pi_m$ preserves $+$, $\\times$, and $1$. Thus $H_4 = \\frac{25}{12} \\in \\mathbb{Z}_{(5)}$ gives $\\pi_5(H_4) \\equiv (1 - 1) + (3 + 2) \\equiv 0 \\pmod{5}$ without computing $25$.',
        tag: 'loc',
        chips: [
          { text: '$\\pi_m : \\mathbb{Z}_{(m)} \\to \\mathbb{Z}/m\\mathbb{Z}$', tone: 'violet', tag: 'loc' },
          { text: '$\\pi_5(H_4) \\equiv 0 \\pmod{5}$', tone: 'blue', tag: 'loc' },
        ],
      },
    ],
    takeaway:
      'Viewing modular fractions as the homomorphism $\\pi_m : \\mathbb{Z}_{(m)} \\to \\mathbb{Z}/m\\mathbb{Z}$ lets us perform rational identities (like harmonic-sum pairings in WE 4.19) before reducing modulo $m$, and clarifies odd-denominator problems like L2.10 and L2.11.',
    pitfall:
      'Reducing an unsimplified fraction modulo $m$ before canceling factors shared with $m$: $6/3 = 2$ lies in $\\mathbb{Z}_{(3)}$ and reduces to $2 \\pmod{3}$ only after writing it with a denominator coprime to $3$, since $6 \\cdot 3^{-1} \\pmod{3}$ is undefined.',
    relations: [
      { kind: 'requires', target: '4/def-4.11' },
    ],
  },
  {
    id: 'lem-4.13',
    chapter: 4,
    badge: 'Lem 4.13',
    title: 'Three Modular Pigeonhole Principles',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 147,
    bookFigure: 'Fig 4.3 · Four-Pair Partition L₁..L₄ of (ℤ/3ℤ)² \\ {(0, 0)}',
    statement:
      'The following principles hold for every positive integer modulus: (1) Contiguous Prefix-Sum Principle: Given any $n$ integers $a_1, a_2, \\dots, a_n$, there exist indices $1 \\le i \\le j \\le n$ such that $n \\mid (a_i + a_{i+1} + \\dots + a_j)$. (2) State-Tuple Periodicity Principle: Let $k \\ge 1$ and let $(x_n)_{n \\ge 0}$ satisfy a $k$-th order recurrence $x_{n+k} \\equiv f(x_{n+k-1}, \\dots, x_n) \\pmod{m}$ for a well-defined map $f : (\\mathbb{Z}/m\\mathbb{Z})^k \\to \\mathbb{Z}/m\\mathbb{Z}$ (e.g., a polynomial in $\\mathbb{Z}[X_1, \\dots, X_k]$). Then $(x_n \\bmod m)_{n \\ge 0}$ is eventually periodic with period at most $m^k$. Moreover, if the state transition map $(z_0, \\dots, z_{k-1}) \\mapsto (z_1, \\dots, z_{k-1}, f)$ on $(\\mathbb{Z}/m\\mathbb{Z})^k$ is injective (e.g., linear recurrence $x_{n+k} \\equiv c_{k-1} x_{n+k-1} + \\dots + c_0 x_n \\pmod{m}$ with $\\gcd(c_0, m) = 1$), the sequence is purely periodic. (3) Zero-Sum Triples in $(\\mathbb{Z}/3\\mathbb{Z})^2$: Among any $9$ elements $\\mathbf{v}_1, \\dots, \\mathbf{v}_9 \\in (\\mathbb{Z}/3\\mathbb{Z})^2$ (with repetitions allowed), there exist three distinct indices $1 \\le i < j < k \\le 9$ such that $\\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k \\equiv (0, 0) \\pmod{3}$.',
    keyIdea:
      'Because $\\mathbb{Z}/m\\mathbb{Z}$ is finite, $n + 1$ prefix sums collide modulo $n$, $m^k + 1$ state tuples repeat (and pull back to $n = 0$ when the transition is bijective), and $9$ vectors in $(\\mathbb{Z}/3\\mathbb{Z})^2$ force either a triple repeat or $5$ distinct vectors that hit four opposite pairs.',
    steps: [
      {
        label: '1. Contiguous Prefix-Sum Principle',
        math: ['0,\\; a_1,\\; a_1 + a_2,\\; \\dots,\\; a_1 + \\dots + a_n \\implies \\exists\\, 1 \\le i \\le j \\le n:\\; (a_1 + \\dots + a_{i-1}) \\equiv (a_1 + \\dots + a_j) \\pmod{n}'],
        note: 'Including the empty sum $0$ produces $n + 1$ prefix sums across only $n$ residue classes modulo $n$. Two must agree, giving $n \\mid (a_i + a_{i+1} + \\dots + a_j)$ directly.',
        isKeyManipulation: true,
        tag: 'prefix',
        chips: [
          { text: '$n + 1 \\text{ sums in } n \\text{ classes}$', tone: 'blue', tag: 'prefix' },
          { text: '$n \\mid (a_i + \\dots + a_j)$', tone: 'gold', tag: 'prefix' },
        ],
      },
      {
        label: '2. State-Tuple Periodicity and Pure Periodicity',
        math: [
          '\\sigma_n = (x_n, \\dots, x_{n+k-1}) \\in (\\mathbb{Z}/m\\mathbb{Z})^k \\implies \\sigma_i = \\sigma_j \\; (0 \\le i < j \\le m^k)',
          '\\gcd(c_0, m) = 1 \\implies x_n \\equiv c_0^{-1}\\bigl(x_{n+k} - c_{k-1} x_{n+k-1} - \\dots - c_1 x_{n+1}\\bigr) \\pmod{m}',
        ],
        note: 'Among the first $m^k + 1$ state tuples, two must coincide as $\\sigma_i = \\sigma_j$, and determinism propagates $\\sigma_{n+(j-i)} = \\sigma_n$ for all $n \\ge i$ with period $j - i \\le m^k$.\n\nWhen the transition $\\tau$ is injective on the finite set $(\\mathbb{Z}/m\\mathbb{Z})^k$, it is bijective. Applying $\\tau^{-1}$ exactly $i$ times pulls $\\sigma_i = \\sigma_j$ back to $\\sigma_0 = \\sigma_{j-i}$.',
        isKeyManipulation: true,
        tag: 'period',
        chips: [
          { text: 'period $j - i \\le m^k$', tone: 'green', tag: 'period' },
          { text: '$\\gcd(c_0, m) = 1 \\implies \\text{pure}$', tone: 'violet', tag: 'period' },
        ],
      },
      {
        label: '3. Zero-Sum Triples in (ℤ/3ℤ)²: Multiplicity and Translation',
        math: ['3\\mathbf{v} \\equiv (0,0) \\pmod{3}; \\qquad \\text{else } \\ge \\lceil 9/2 \\rceil = 5 \\text{ distinct vectors}'],
        note: 'If any vector appears at least $3$ times, those three copies sum to $(0, 0) \\pmod{3}$. Otherwise every vector occurs at most twice, leaving at least $\\lceil 9/2 \\rceil = 5$ distinct vectors; shifting every vector by $-\\mathbf{v}_0$ preserves three-term zero sums and places $(0, 0)$ among them.',
        tag: 'shift9',
        chips: [{ text: '$\\lceil 9/2 \\rceil = 5 \\text{ distinct}$', tone: 'blue', tag: 'shift9' }],
      },
      {
        label: '4. Four Opposite Pairs L₁, L₂, L₃, L₄ Force a Zero-Sum Triple',
        math: [
          'L_1 = \\{\\pm(1, 0)\\},\\; L_2 = \\{\\pm(0, 1)\\},\\; L_3 = \\{\\pm(1, 1)\\},\\; L_4 = \\{\\pm(1, -1)\\}',
          '\\mathbf{u}_1 = (\\varepsilon_1, 0),\\; \\mathbf{u}_2 = (0, \\varepsilon_2),\\; \\mathbf{u}_3 = (\\varepsilon_3, \\varepsilon_3),\\; \\mathbf{u}_4 = (\\varepsilon_4, -\\varepsilon_4)',
        ],
        note: 'If any pair among $L_1, L_2, L_3, L_4$ holds two present vectors, which Pigeonhole forces whenever there are $> 5$ distinct vectors, then $(0,0) + \\mathbf{w} + (-\\mathbf{w}) \\equiv (0,0)$. Otherwise there are $5$ distinct vectors: $(0, 0)$ plus one vector from each pair.\n\nSuppose first that $\\varepsilon_4 = \\varepsilon_3$. When $\\varepsilon_1 = \\varepsilon_3$, we immediately obtain $\\mathbf{u}_1 + \\mathbf{u}_3 + \\mathbf{u}_4 \\equiv (3\\varepsilon_3, 0) \\equiv (0,0)$.\n\nWhen $\\varepsilon_1 = -\\varepsilon_3$, $\\mathbf{u}_3$ and $\\mathbf{u}_4$ have first coordinate $-\\varepsilon_1$ and opposite second entries $\\pm\\varepsilon_3$. One cancels $\\varepsilon_2$, giving $\\mathbf{u}_1 + \\mathbf{u}_2 + \\mathbf{u}_j \\equiv (0,0)$ for $j \\in \\{3, 4\\}$.\n\nThe remaining case $\\varepsilon_4 = -\\varepsilon_3$ follows by swapping the two coordinates.',
        tag: 'pairs4',
        chips: [
          { text: '$L_1, L_2, L_3, L_4$', tone: 'gold', tag: 'pairs4' },
          { text: '$\\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k \\equiv (0,0)$', tone: 'green', tag: 'pairs4' },
        ],
      },
    ],
    takeaway:
      'These three arguments recur across contest combinatorics and number theory: adjoining the empty sum $0$ for subarray divisibility, invertible transitions for pure periodicity (L3.1), and opposite-pair decomposition for zero-sum triples in $(\\mathbb{Z}/3\\mathbb{Z})^2$ (L2.5).',
    pitfall:
      'Omitting the empty prefix sum $0$ leaves only $n$ prefix sums for $n$ classes, and claiming pure periodicity without checking transition injectivity fails on $x_{n+1} \\equiv 2 x_n \\pmod{4}$ starting at $x_0 = 1$, which gives $1, 2, 0, 0, \\dots$ with a preperiod because $\\gcd(2, 4) = 2 > 1$.',
  },
  {
    id: 'lem-4.14',
    chapter: 4,
    badge: 'Lem 4.14',
    title: 'Binomial Lifting Lemma',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 148,
    statement:
      'If $a \\equiv b \\pmod{m}$ for integers $a, b$ and $m \\ge 1$, then $a^m \\equiv b^m \\pmod{m^2}$. More generally, if $a \\equiv b \\pmod{m^k}$ ($k \\ge 1$), then $a^m \\equiv b^m \\pmod{m^{k+1}}$.',
    keyIdea:
      'Write $a = b + q m^k$ and expand $(b + q m^k)^m$ by the Binomial Theorem: the $j = 1$ term supplies an extra factor of $m$ from $\\binom{m}{1} = m$, while every $j \\ge 2$ term already contains $m^{jk}$ with $jk \\ge 2k \\ge k + 1$.',
    steps: [
      {
        label: '1. Parametrize a = b + q mᵏ',
        math: ['a \\equiv b \\pmod{m^k} \\implies a = b + q m^k \\quad (q \\in \\mathbb{Z},\\; k \\ge 1)'],
        note: 'Writing the congruence as an exact integer equality $a = b + q m^k$ lets us track the powers of $m$ produced upon raising both sides to the $m$-th power.',
        tag: 'param',
        chips: [{ text: '$a = b + q m^k$', tone: 'blue', tag: 'param' }],
      },
      {
        label: '2. Expand (b + q mᵏ)ᵐ by the Binomial Theorem',
        math: ['a^m = (b + q m^k)^m = b^m + \\binom{m}{1} b^{m-1} q m^k + \\sum_{j=2}^{m} \\binom{m}{j} b^{m-j} q^j m^{jk}'],
        note: 'Separating $j = 0$, $j = 1$, and $j \\ge 2$ isolates the linear term $\\binom{m}{1} b^{m-1} q m^k = q b^{m-1} m^{k+1}$ from the higher-order sum.',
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
        note: 'Since $k \\ge 1$, every $j \\ge 2$ satisfies $jk \\ge 2k \\ge k + 1$, so every term past $b^m$ is divisible by $m^{k+1}$, giving $a^m \\equiv b^m \\pmod{m^{k+1}}$.',
        tag: 'lift',
        chips: [{ text: '$a^m \\equiv b^m \\pmod{m^{k+1}}$', tone: 'green', tag: 'lift' }],
      },
    ],
    takeaway:
      'Raising $a \\equiv b \\pmod{m^k}$ to the $m$-th power always gains at least one extra factor of $m$ in the modulus, even when $m$ is composite; for prime $m = p$, Chapter 8 refines this lower bound into exact $p$-adic valuation via LTE.',
    pitfall:
      'Expecting a smaller exponent to lift the modulus ($4 \\equiv 1 \\pmod{3}$ gives $4^2 = 16 \\equiv 7 \\not\\equiv 1 \\pmod{9}$, whereas $4^3 = 64 \\equiv 1 \\pmod{9}$ lifts), or assuming the extra factor is exact rather than a lower bound.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 149,
    statement:
      'Let $m \\ge 2$. The implication $ab \\equiv 0 \\pmod{m} \\implies a \\equiv 0 \\pmod{m} \\text{ or } b \\equiv 0 \\pmod{m}$ holds for all $a, b \\in \\mathbb{Z}$ if and only if $m$ is prime. Consequently: (1) For prime $p$, the congruence $x^2 \\equiv c \\pmod{p}$ has at most $2$ incongruent solutions modulo $p$ (and in general any degree-$d$ congruence $P(x) \\equiv 0 \\pmod{p}$ with $p \\nmid \\operatorname{lc}(P)$ has at most $d$ roots modulo $p$). (2) For composite $m$, prime root bounds fail: $x^2 \\equiv 1 \\pmod{8}$ has $4$ solutions $\\{1, 3, 5, 7\\}$, and $x^2 \\equiv x \\pmod{n}$ has $2^{\\omega(n)}$ solutions by Theorem 4.7, where $\\omega(n)$ counts the distinct prime divisors of $n$.',
    keyIdea:
      '$\\mathbb{Z}/m\\mathbb{Z}$ has no zero divisors if and only if $m$ is prime, which allows factoring out linear roots one by one modulo $p$; modulo composite $n$, CRT combines independent local roots multiplicatively.',
    steps: [
      {
        label: '1. Zero-Product Dichotomy',
        math: [
          'm = ab \\; (1 < a, b < m) \\implies ab \\equiv 0 \\pmod{m} \\text{ with } a, b \\not\\equiv 0 \\pmod{m}',
          'p \\text{ prime}: \\quad p \\mid ab \\implies p \\mid a \\text{ or } p \\mid b',
        ],
        note: 'If $m = ab$ is composite with $1 < a, b < m$, then $a$ and $b$ are nonzero residues modulo $m$ whose product vanishes (e.g., $2 \\cdot 3 \\equiv 0 \\pmod{6}$). For prime $p$, Euclid’s Lemma (Lemma 2.6) forbids zero divisors.',
        tag: 'dichot',
        chips: [{ text: '$\\mathbb{Z}/p\\mathbb{Z} \\text{ has no zero divisors}$', tone: 'blue', tag: 'dichot' }],
      },
      {
        label: '2. Prime Root Bound via Factor Theorem and Induction',
        math: [
          'x^2 \\equiv c \\pmod{p}: \\quad \\text{if } \\exists\\, a,\\; (x - a)(x + a) \\equiv 0 \\pmod{p} \\implies x \\equiv \\pm a \\pmod{p}; \\text{ else } 0 \\le 2 \\text{ roots}',
          'P(a) \\equiv 0 \\pmod{p} \\implies P(x) - P(a) = (x - a)Q(x),\\; \\operatorname{lc}(Q) = \\operatorname{lc}(P),\\; \\deg Q = d - 1',
        ],
        note: 'For $d = 0$, a constant $c$ with $p \\nmid c$ has $0$ roots. For $d \\ge 1$, if $P$ has no roots modulo $p$, then the bound $0 \\le d$ holds at once.\n\nOtherwise pick a root $a$ and factor $(x - a)$ out of each difference of powers in $P(x) - P(a)$ to write $P(x) - P(a) = (x - a)Q(x)$ in $\\mathbb{Z}[x]$ with $\\operatorname{lc}(Q) = \\operatorname{lc}(P)$ and $\\deg Q = d - 1$.\n\nBecause $\\mathbb{Z}/p\\mathbb{Z}$ has no zero divisors, every root $x \\not\\equiv a \\pmod{p}$ satisfies $Q(x) \\equiv 0 \\pmod{p}$. Induction then caps the total roots at $1 + (d - 1) = d$.',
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
          'x(x - 1) \\equiv 0 \\pmod{n} \\iff \\forall\\, p^k \\parallel n,\\; x \\equiv 0 \\text{ or } 1 \\pmod{p^k} \\implies 2^{\\omega(n)} \\text{ roots}',
        ],
        note: 'Since $\\gcd(x, x - 1) = 1$, each maximal prime power $p^k \\parallel n$ permits two independent choices ($0$ or $1$), and Theorem 4.7 produces $2^{\\omega(n)}$ roots modulo $n$ (for $n = 15$: $0, 1, 6, 10$, the trivial roots together with the CRT idempotents).',
        tag: 'comp',
        chips: [
          { text: '$2^{\\omega(n)} \\text{ idempotents}$', tone: 'violet', tag: 'comp' },
          { text: '$x \\equiv 0, 1, 6, 10 \\pmod{15}$', tone: 'gold', tag: 'comp' },
        ],
      },
    ],
    takeaway:
      'This dichotomy explains why polynomial congruences behave cleanly modulo primes (Lagrange’s theorem in Chapters 9 and 10) while composite moduli split multiplicatively across prime powers via CRT.',
    pitfall:
      'Concluding from $x(x - 1) \\equiv 0 \\pmod{n}$ that $x \\equiv 0$ or $1 \\pmod{n}$ when $n$ has two or more distinct prime factors (e.g., $x = 6$ and $x = 10$ modulo $15$).',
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
      'Let $P(x) \\in \\mathbb{Z}[x]$, $p$ be a prime, and $r_k \\in \\mathbb{Z}$ satisfy $P(r_k) \\equiv 0 \\pmod{p^k}$ ($k \\ge 1$). (1) If $p \\nmid P\'(r_k)$ (simple root), there is a unique lift $r_{k+1} \\equiv r_k \\pmod{p^k}$ modulo $p^{k+1}$ with $P(r_{k+1}) \\equiv 0 \\pmod{p^{k+1}}$, given by Newton’s step $r_{k+1} \\equiv r_k - P(r_k)(P\'(r_k))^{-1} \\pmod{p^{k+1}}$. (2) If $p \\mid P\'(r_k)$ (singular root), then $r_k$ lifts to all $p$ values $r_k + t p^k$ when $p^{k+1} \\mid P(r_k)$, and to $0$ values when $p^{k+1} \\nmid P(r_k)$. (3) More generally, if $P(r) \\equiv 0 \\pmod{p^k}$ and $v_p(P\'(r)) = j$ with $k \\ge 2j + 1$, then there is a lift $s \\equiv r \\pmod{p^{k-j}}$ satisfying $P(s) \\equiv 0 \\pmod{p^{k+1}}$ and $v_p(P\'(s)) = j$, unique modulo $p^{k+1-j}$ (yielding $p^j$ solutions modulo $p^{k+1}$ congruent to $r \\pmod{p^{k-j}}$, and inductively a unique residue modulo $p^{m-j}$ for every $m \\ge k$).',
    keyIdea:
      'Expand $P(r_k + t p^k)$ by Taylor’s formula: every term of order $m \\ge 2$ carries $p^{mk} \\equiv 0 \\pmod{p^{k+1}}$, leaving a linear congruence $t P\'(r_k) \\equiv -P(r_k)/p^k \\pmod{p}$ for the next base-$p$ digit $t$.',
    whyItWorks:
      'Lifting a root from modulo $p^k$ to modulo $p^{k+1}$ adjusts $r_k$ by $t p^k$, whose square and higher powers vanish modulo $p^{k+1}$. That leaves only the first-order approximation $P(r_k) + t p^k P\'(r_k)$, so lifting becomes a linear congruence in $t \\pmod{p}$ controlled by $P\'(r_k) \\bmod p$.',
    steps: [
      {
        label: '1. Taylor Expand P(rₖ + t·pᵏ) Modulo pᵏ⁺¹',
        whyMove: 'Perturb $r_k$ by $t p^k$ (the general class congruent to $r_k \\pmod{p^k}$) and expand by the Binomial Theorem so every term of order $m \\ge 2$ drops out modulo $p^{k+1}$.',
        lines: [
          {
            math: 'P(r_k + t p^k) = P(r_k) + t p^k P\'(r_k) + \\sum_{m=2}^{\\deg P} \\frac{P^{(m)}(r_k)}{m!}\\, (t p^k)^m, \\qquad \\frac{P^{(m)}(r_k)}{m!} \\in \\mathbb{Z}',
            reason: 'Expanding each power of $(r_k + t p^k)$ by the Binomial Theorem shows every Taylor coefficient $P^{(m)}(r_k)/m!$ is an integer with no $m!$ denominator.',
          },
          {
            math: 'k \\ge 1,\\; m \\ge 2 \\implies mk \\ge 2k \\ge k + 1 \\implies p^{k+1} \\mid (t p^k)^m',
            reason: 'Every quadratic and higher perturbation term vanishes modulo $p^{k+1}$.',
          },
          {
            math: 'P(r_k + t p^k) \\equiv P(r_k) + t p^k P\'(r_k) \\pmod{p^{k+1}}',
            reason: 'Leaves a purely linear expression in the unknown base-$p$ digit $t$.',
            highlight: true,
          },
        ],
        math: [
          'P(r_k + t p^k) = P(r_k) + t p^k P\'(r_k) + \\sum_{m=2}^{\\deg P} \\frac{P^{(m)}(r_k)}{m!}\\, t^m p^{mk}',
          'k \\ge 1,\\; m \\ge 2 \\implies mk \\ge k + 1 \\implies P(r_k + t p^k) \\equiv P(r_k) + t p^k P\'(r_k) \\pmod{p^{k+1}}',
        ],
        note: 'Expanding each power of $(r_k + t p^k)$ in $P(r_k + t p^k)$ by the Binomial Theorem shows that every Taylor coefficient $P^{(m)}(r_k)/m!$ is an integer linear combination of binomial coefficients and powers of $r_k$.\n\nIn particular, $P\'(r_k)$ and $P\'\'(r_k)/2$ lie in $\\mathbb{Z}$ with no denominator $m!$ ever dividing $p$. Every term with $m \\ge 2$ therefore carries $p^{mk}$ with $mk \\ge k + 1$ and vanishes modulo $p^{k+1}$.',
        isKeyManipulation: true,
        tag: 'taylor',
        chips: [
          { text: '$P^{(m)}(r_k)/m! \\in \\mathbb{Z}$', tone: 'blue', tag: 'taylor' },
          { text: '$p^{mk} \\equiv 0 \\pmod{p^{k+1}}$', tone: 'gold', tag: 'taylor' },
        ],
      },
      {
        label: '2. Divide by pᵏ to Solve the Linear Lift Congruence',
        whyMove: 'Because $p^k$ divides both $P(r_k)$ and $t p^k P\'(r_k)$, divide the entire congruence by $p^k$ to reduce lifting to a single linear congruence modulo $p$.',
        lines: [
          {
            math: 'P(r_k) + t p^k P\'(r_k) \\equiv 0 \\pmod{p^{k+1}} \\iff t\\, P\'(r_k) \\equiv -\\frac{P(r_k)}{p^k} \\pmod{p}',
            reason: 'Dividing the modulus and both sides by $p^k$ (Thm 4.3) exposes a linear congruence in $t \\pmod{p}$.',
          },
          {
            math: '\\begin{aligned} p \\nmid P\'(r_k) &\\xrightarrow{\\text{Thm 4.5}} t \\equiv -\\frac{P(r_k)}{p^k}\\,(P\'(r_k))^{-1} \\pmod{p} \\\\ &\\implies r_{k+1} \\equiv r_k - P(r_k)(P\'(r_k))^{-1} \\pmod{p^{k+1}} \\end{aligned}',
            reason: 'Inverting $P\'(r_k)$ modulo $p$ fixes $t \\pmod{p}$ uniquely; since $p^k \\mid P(r_k)$, any inverse of $P\'(r_k)$ modulo $p$ determines Newton’s step modulo $p^{k+1}$.',
            highlight: true,
          },
          {
            math: 'r_{k+1} \\equiv r_k \\pmod{p} \\implies P\'(r_{k+1}) \\equiv P\'(r_k) \\not\\equiv 0 \\pmod{p}',
            reason: 'Simplicity persists automatically at level $k + 1$, so induction lifts $r_k$ uniquely to every $p^m$.',
          },
        ],
        math: [
          'P(r_k) + t p^k P\'(r_k) \\equiv 0 \\pmod{p^{k+1}} \\iff t\\, P\'(r_k) \\equiv -\\frac{P(r_k)}{p^k} \\pmod{p}',
          'p \\nmid P\'(r_k) \\implies t \\equiv -\\frac{P(r_k)}{p^k}\\,(P\'(r_k))^{-1} \\pmod{p} \\quad (\\text{unique lift})',
        ],
        note: 'By Theorem 4.5, when $p \\nmid P\'(r_k)$ this linear congruence fixes $t \\pmod{p}$ uniquely, yielding a unique lift $r_{k+1} = r_k + t p^k \\pmod{p^{k+1}}$. Because $p^k \\mid P(r_k)$, inverting $P\'(r_k)$ modulo $p$ fixes Newton’s step $r_k - P(r_k)(P\'(r_k))^{-1} \\pmod{p^{k+1}}$.\n\nSince $r_{k+1} \\equiv r_k \\pmod{p}$, the condition $p \\nmid P\'(r_{k+1})$ persists, so induction continues to every prime power $p^m$.',
        isKeyManipulation: true,
        tag: 'simple',
        chips: [{ text: 'Unique Newton lift mod $p^{k+1}$', tone: 'green', tag: 'simple' }],
      },
      {
        label: '3. Singular Case (p | P\'(rₖ)) and Generalized 2j + 1 Threshold',
        whyMove: 'When $v_p(P\'(r)) = j \\ge 1$, stepping by $t p^k$ leaves $0 \\cdot t$; shift the step size down to $t p^{k-j}$ so the linear term lands on $p^k (P\'(r)/p^j)$ while quadratic terms still die whenever $2(k - j) \\ge k + 1$.',
        lines: [
          {
            math: 'p \\mid P\'(r_k):\\quad 0 \\cdot t \\equiv -\\frac{P(r_k)}{p^k} \\pmod{p} \\implies \\begin{cases} p \\text{ lifts } (t \\in \\{0, \\dots, p-1\\}) & \\text{if } p^{k+1} \\mid P(r_k), \\\\ 0 \\text{ lifts} & \\text{if } p^{k+1} \\nmid P(r_k) \\end{cases}',
            reason: 'In the standard step $r_k + t p^k$, the derivative term disappears mod $p$, so $t$ either is free or impossible.',
          },
          {
            math: 'v_p(P\'(r)) = j,\\; k \\ge 2j + 1:\\quad s := r + t p^{k-j} \\implies 2(k - j) \\ge k + 1',
            reason: 'The condition $k \\ge 2j + 1$ is the exact threshold keeping $(t p^{k-j})^2 \\equiv 0 \\pmod{p^{k+1}}$.',
          },
          {
            math: 'P(s) \\equiv P(r) + t p^k \\frac{P\'(r)}{p^j} \\equiv 0 \\pmod{p^{k+1}} \\iff t\\,\\frac{P\'(r)}{p^j} \\equiv -\\frac{P(r)}{p^k} \\pmod{p}',
            reason: 'Since $p \\nmid (P\'(r)/p^j)$, this fixes $t \\pmod{p}$ and $s \\pmod{p^{k+1-j}}$ uniquely (giving $p^j$ classes mod $p^{k+1}$), while $k - j \\ge j + 1$ keeps $v_p(P\'(s)) = j$.',
            highlight: true,
          },
        ],
        math: [
          'p \\mid P\'(r_k): \\quad 0 \\cdot t \\equiv -\\frac{P(r_k)}{p^k} \\pmod{p} \\implies \\begin{cases} p \\text{ lifts} & \\text{if } p^{k+1} \\mid P(r_k), \\\\ 0 \\text{ lifts} & \\text{if } p^{k+1} \\nmid P(r_k) \\end{cases}',
          'v_p(P\'(r)) = j,\\; k \\ge 2j + 1: \\quad P(r + t p^{k-j}) \\equiv P(r) + t p^k \\frac{P\'(r)}{p^j} \\equiv 0 \\pmod{p^{k+1}} \\iff t\\,\\frac{P\'(r)}{p^j} \\equiv -\\frac{P(r)}{p^k} \\pmod{p}',
        ],
        note: 'When $v_p(P\'(r)) = j \\ge 1$, the quotient $P\'(r)/p^j$ is an integer coprime to $p$, and stepping by $s = r + t p^{k-j}$ makes every higher Taylor term carry $p^{2(k-j)}$, which vanishes modulo $p^{k+1}$ precisely when $2(k - j) \\ge k + 1$, meaning $k \\ge 2j + 1$.\n\nDividing $P(r) + t p^k (P\'(r)/p^j) \\equiv 0 \\pmod{p^{k+1}}$ by $p^k$ gives $t(P\'(r)/p^j) \\equiv -P(r)/p^k \\pmod{p}$. This fixes $t \\pmod{p}$ and $s \\pmod{p^{k+1-j}}$, yielding $p^j$ lifts modulo $p^{k+1}$, while $k - j \\ge j + 1 > j$ preserves $v_p(P\'(s)) = j$.',
        tag: 'singular',
        chips: [{ text: '$2(k - j) \\ge k + 1 \\iff k \\ge 2j + 1$', tone: 'violet', tag: 'singular' }],
      },
      {
        label: '4. Worked Lifts: √2 mod 7³ and Singular √1 mod 2⁴',
        whyMove: 'Compare one simple lift ($p = 7$) against one singular lift ($p = 2, j = 1$) to see why the $2j + 1$ step shift $3 + 4t$ succeeds where $3 + 8t$ fails.',
        lines: [
          {
            math: '\\begin{aligned} P(x) = x^2 - 2,\\; p = 7 &:\\quad r_1 = 3,\\; P\'(3) = 6 \\equiv -1 \\pmod{7}, \\\\ t_1 \\equiv -(7/7)(-1)^{-1} = 1 &\\implies r_2 = 10,\\quad t_2 = 2 \\implies r_3 = 108 \\end{aligned}',
            reason: 'Since $P(10) = 98 = 2 \\cdot 49$, $t_2 \\equiv -2(-1)^{-1} = 2$ gives $r_3 = 10 + 2(49) = 108$ ($108^2 - 2 = 34 \\cdot 7^3$).',
            highlight: true,
          },
          {
            math: '\\begin{aligned} P(x) = x^2 - 1,\\; p = 2,\\; j = 1 &:\\quad r = 3 \\pmod{8}, \\\\ P(3 + 4t) = 8 + 24t + 16t^2 &\\equiv 8(1 + t) \\pmod{16} \\end{aligned}',
            reason: 'Here $j = v_2(2r) = 1$ requires $k \\ge 2j + 1 = 3$ and step size $2^{k-1} = 4$; $t \\equiv 1 \\pmod{2}$ gives $s = 3 + 4 = 7 \\pmod{8}$, i.e., $7$ and $15 \\pmod{16}$ ($7^2 - 1 = 48$, $15^2 - 1 = 224$).',
          },
        ],
        math: [
          'P(x) = x^2 - 2,\\; p = 7: \\quad r_1 = 3 \\xrightarrow{t=1} r_2 = 10 \\xrightarrow{t=2} r_3 = 108 \\quad (108^2 - 2 = 34 \\cdot 7^3)',
          'P(x) = x^2 - 1,\\; p = 2,\\; j = 1: \\quad r \\equiv 3 \\pmod{8},\\; P(3 + 4t) \\equiv 8(1 + t) \\pmod{16} \\implies t \\equiv 1 \\pmod{2} \\implies s \\equiv 7 \\pmod{8} \\; (7, 15 \\bmod 16)',
        ],
        note: 'For $x^2 - 2$ modulo $7$, $P\'(3) = 6 \\equiv -1 \\pmod{7}$ is invertible, so $3 \\to 10 \\to 108$ lifts uniquely; for $x^2 - 1$ modulo $2^k$, $j = v_2(2x) = 1$ requires $k \\ge 3$ and steps of $2^{k-1}$ rather than $2^k$.',
        tag: 'worked',
        chips: [{ text: '$108^2 \\equiv 2 \\pmod{343}$', tone: 'gold', tag: 'worked' }],
      },
    ],
    takeaway:
      'Together with CRT (Theorem 4.7), Hensel’s Lemma gives a complete procedure for solving $P(x) \\equiv 0 \\pmod{n}$: find roots modulo each prime $p \\mid n$, lift them to $p^e$, and recombine across prime powers.',
    pitfall:
      'Using the simple step $r + t p^k$ at a singular root ($p \\mid P\'(r)$) can miss valid lifts: for $x^2 \\equiv 1 \\pmod{8}$, $r = 3$ lifts to $7$ and $15 \\pmod{16}$ via $3 + 4t$, whereas $3 + 8t$ yields no solution modulo $16$. Always check $v_p(P(r)) \\ge 2v_p(P\'(r)) + 1$.',
    relations: [
      { kind: 'requires', target: '4/lem-4.15' },
      { kind: 'requires', target: '4/thm-4.5' },
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
];
