import type { ProofItemData } from '../types';

export const CH01_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-1.0',
    chapter: 1,
    badge: 'Bridge 1.0',
    title: 'How to Read & Prove Divisibility (a Divides b vs. Fraction a/b)',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 1.1 & Thm 1.7',
    statement:
      'For integers $a, b \\in \\mathbb{Z}$ with $a \\neq 0$, the notation $a \\mid b$ (“$a$ divides $b$”) is a logical statement, not a fraction: it asserts that there exists an integer $k \\in \\mathbb{Z}$ with $b = ak$. Every divisibility argument rests on this translation ($a \\mid b \\iff \\exists k \\in \\mathbb{Z},\\, b = ak$), together with careful attention to signs, divisibility of $0$, and linear combinations.',
    keyIdea:
      'Translate $a \\mid b$ into the multiplicative equation $b = ak$ with $k \\in \\mathbb{Z}$ rather than introducing fractions. Once expressed as integer equalities, divisibility statements follow from elementary algebra.',
    whyItWorks:
      'The bar notation $a \\mid b$ hides the integer quotient $k$. Writing $b = ak$ and $c = am$ exposes that quotient explicitly, so forming any integer combination $bx + cy = a(kx + my)$ factors out $a$ and proves $a \\mid (bx + cy)$.',
    steps: [
      {
        label: '1. Divisibility relation vs. rational quotient',
        math: [
          '3 \\mid 12 \\;\\text{ holds } (12 = 3 \\cdot 4), \\qquad \\frac{3}{12} = 0.25 \\;\\text{ is a rational number}',
          'd \\mid 0 \\; (d \\neq 0) \\;\\text{ holds } (0 = d \\cdot 0), \\qquad 0 \\mid 5 \\;\\text{ is false } (5 \\neq 0 \\cdot k)',
        ],
        note: 'Distinguish the relation $3 \\mid 12$, which is a proposition that is true or false, from the rational number $3/12$. Also note that every nonzero integer $d$ divides $0$ because $0 = d \\cdot 0$, whereas $0$ divides no nonzero integer.',
        isKeyManipulation: true,
        tag: 'b10-bar',
        chips: [{ text: '$a \\mid b \\iff b = ak$', tone: 'blue', tag: 'b10-bar' }],
      },
      {
        label: '2. Linear combination closure',
        math: [
          'd \\mid a \\;\\text{ and }\\; d \\mid b \\implies a = du,\\; b = dv \\implies ax + by = d(ux + vy) \\implies d \\mid (ax + by)',
        ],
        note: 'Linearity is the standard way to eliminate an unknown variable $n$. For $\\gcd(2n + 3, 5n + 7)$, any positive common divisor $d$ divides $5(2n + 3) - 2(5n + 7) = 1$, forcing $d = 1$ without testing individual values of $n$.',
        isKeyManipulation: true,
        tag: 'b10-lin',
        chips: [{ text: '$d \\mid a, b \\implies d \\mid (ax + by)$', tone: 'gold', tag: 'b10-lin' }],
      },
      {
        label: '3. Sign invariance and nonnegative remainders',
        math: [
          'a \\mid b \\iff (-a) \\mid b \\iff a \\mid (-b), \\qquad -17 = (-4) \\cdot 5 + 3 \\quad (0 \\le r < 5)',
        ],
        note: 'Replacing $a$ or $b$ by its negative merely negates the witness $k$ in $b = ak$, so divisibility is unaffected by sign. In the Division Algorithm with $b > 0$, however, the remainder $r$ must satisfy $0 \\le r < b$, so dividing $-17$ by $5$ yields quotient $-4$ and remainder $3$, not $-2$.',
        tag: 'b10-neg',
        chips: [{ text: '$-17 = 5(-4) + 3$', tone: 'violet', tag: 'b10-neg' }],
      },
      {
        label: '4. Standard three-step proof structure',
        math: [
          '\\text{1. Translate } d \\mid A \\to A = du \\quad\\longrightarrow\\quad \\text{2. Substitute and factor } d(\\dots) \\quad\\longrightarrow\\quad \\text{3. Conclude } d \\mid B',
        ],
        note: 'To prove $d \\mid B$, avoid forming fractions $B/d$ prematurely. Write each divisibility hypothesis as an integer product $A = du$, substitute into $B$, factor out $d$, and check that the remaining cofactor is an integer.',
        tag: 'b10-tmpl',
        chips: [{ text: 'Translate → Factor → Conclude', tone: 'green', tag: 'b10-tmpl' }],
      },
    ],
    takeaway:
      'Replace $a \\mid b$ by $b = ak$ ($k \\in \\mathbb{Z}$), use linear combinations $d \\mid (ax + by)$ to eliminate variables, and keep Division Algorithm remainders in $[0, b - 1]$.',
    pitfall:
      'Reversing the order and writing $12 \\mid 3$ when you mean $3 \\mid 12$ (the divisor goes on the left), or writing $-17 = 5(-3) - 2$ and reporting remainder $-2$ instead of $3$.',
    relations: [
      { kind: 'motivates', target: '1/def-1.1' },
      { kind: 'motivates', target: '1/thm-1.7' },
      { kind: 'motivates', target: '1/thm-1.10' },
    ],
  },
  {
    id: 'bridge-1.1',
    chapter: 1,
    badge: 'Bridge 1.1',
    title: 'Well-Ordering, Strong Induction & Infinite Descent',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 1.7 & Thm 1.12',
    statement:
      'Many number-theory proofs begin by choosing a smallest positive counterexample. This move rests on the Well-Ordering Principle (WOP), which states that every nonempty subset $S \\subseteq \\mathbb{Z}_{\\ge 0}$ has a least element $m = \\min(S)$ and is logically equivalent to Strong Induction and Fermat’s Method of Infinite Descent.',
    keyIdea:
      'No strictly decreasing sequence of nonnegative integers can continue indefinitely. Consequently, if every positive counterexample produces a strictly smaller positive counterexample, the set of counterexamples must be empty.',
    whyItWorks:
      'Ordinary induction steps from $n - 1$ to $n$, whereas Strong Induction assumes all earlier cases $1, \\dots, n - 1$. That broader assumption is essential whenever factoring $n = ab$ splits $n$ into smaller divisors $a, b < n$.\n\nWell-Ordering packages the exact same logic by contradiction: if any case fails, a smallest failing case exists and cannot be reduced to a smaller one.',
    steps: [
      {
        label: '1. Choosing a minimal counterexample',
        math: [
          'S \\subseteq \\mathbb{Z}_{\\ge 0},\\; S \\neq \\emptyset \\implies \\exists\\, m \\in S \\text{ such that } m \\le x \\; (\\forall x \\in S)',
        ],
        note: 'Well-Ordering fails over $\\mathbb{R}_{>0}$ and $\\mathbb{Z}$: the open interval $(0, 1)$ contains $1/2, 1/4, 1/8, \\dots$ with no smallest element, and $\\mathbb{Z}$ is unbounded below. Because $\\mathbb{Z}_{\\ge 0}$ is discrete and bounded below by $0$, every nonempty subset has a least element.',
        tag: 'b11-wop',
        chips: [{ text: 'Nonempty $S \\subseteq \\mathbb{Z}_{\\ge 0}$ has $\\min(S)$', tone: 'blue', tag: 'b11-wop' }],
      },
      {
        label: '2. Why factorization proofs use strong induction',
        math: [
          'P(n_0) \\text{ holds, and } \\bigl(\\forall\\, k \\in [n_0, n-1],\\; P(k)\\bigr) \\implies P(n)',
        ],
        note: 'To prove every integer $n \\ge 2$ has a prime factorization, knowing $P(n - 1)$ says nothing about a composite $n = ab$. Strong induction supplies both $P(a)$ and $P(b)$ at once because $2 \\le a, b < n$.',
        isKeyManipulation: true,
        tag: 'b11-strong',
        chips: [{ text: 'Factoring $n = ab$ needs Strong Induction', tone: 'gold', tag: 'b11-strong' }],
      },
      {
        label: '3. Structure of infinite descent',
        math: [
          '\\text{Pick minimal positive } x_0 \\quad\\longrightarrow\\quad \\text{Construct } 0 < x_1 < x_0 \\quad\\longrightarrow\\quad \\text{Contradiction}',
        ],
        note: 'This structure drives the irrationality of $\\sqrt{2}$, the impossibility of $x^4 + y^4 = z^2$ in positive integers (Thm 11.9), and Vieta Jumping (Thm 11.11): assume a minimal positive solution exists and construct a strictly smaller one.',
        isKeyManipulation: true,
        tag: 'b11-desc',
        chips: [{ text: '$0 < x_1 < x_0 \\implies \\bot$', tone: 'violet', tag: 'b11-desc' }],
      },
      {
        label: '4. Two hypotheses to verify every time',
        math: [
          '\\text{(1) Non-emptiness } (S \\neq \\emptyset) \\qquad \\text{and} \\qquad \\text{(2) Lower bound } (x_1 \\ge 0 \\text{ or } x_1 \\ge 1)',
        ],
        note: 'Both checks are mandatory. In Bézout’s proof (Thm 1.7), we first confirm $S = \\{ax + by > 0\\}$ is nonempty (using $a^2 + b^2 \\in S$ when $a, b$ are not both zero) before taking $d = \\min(S)$; in descent proofs, we verify that the new value $x_1$ remains strictly positive rather than dropping to $0$ or below.',
        tag: 'b11-guard',
        chips: [{ text: 'Check $S \\neq \\emptyset$ and positivity', tone: 'green', tag: 'b11-guard' }],
      },
    ],
    takeaway:
      'Use Strong Induction when splitting $n = ab$, Well-Ordering when constructing a minimal positive remainder or generator $d = ax + by$, and Infinite Descent to rule out positive integer solutions.',
    pitfall:
      'Neglecting to verify that the descended value $x_1$ remains strictly positive: if $x_1 = 0$ is permitted, descent terminates at $0$ instead of giving a contradiction (which is precisely how Vieta Jumping reaches its base case).',
    relations: [
      { kind: 'motivates', target: '1/thm-1.7' },
      { kind: 'motivates', target: '1/thm-1.12' },
      { kind: 'motivates', target: '1/thm-1.15' },
    ],
  },
];
