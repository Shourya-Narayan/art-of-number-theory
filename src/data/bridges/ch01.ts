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
      'The bar notation $a \\mid b$ hides the integer quotient $k$. Writing $b = ak_1$ and $c = ak_2$ exposes those quotients explicitly, so forming any integer combination $bx + cy = a(k_1 x + k_2 y)$ factors out $a$ and proves $a \\mid (bx + cy)$.',
    steps: [
      {
        label: '1. Divisibility relation vs. rational quotient',
        whyMove:
          'Whenever you see $a \\mid b$, immediately rewrite it as the integer product $b = ak$ so you never slip into fraction arithmetic.',
        lines: [
          {
            math: 'a \\mid b \\iff \\exists\\, k \\in \\mathbb{Z} \\text{ such that } b = ak \\quad (a \\neq 0)',
            reason: 'A true/false statement about integers (divisor on the left, multiple on the right), not the rational number $a/b$.',
            highlight: true,
          },
          {
            math: '3 \\mid 12 \\; (12 = 3 \\cdot 4), \\qquad \\frac{3}{12} = 0.25',
            reason: '$3 \\mid 12$ is true (witness $k = 4$), whereas $3/12$ is a number.',
          },
          {
            math: 'a \\mid 0 \\; (0 = a \\cdot 0 \\text{ for } a \\neq 0), \\qquad 0 \\nmid 5',
            reason: 'Every nonzero integer divides $0$; no integer $k$ satisfies $5 = 0 \\cdot k$.',
          },
        ],
        math: [
          '3 \\mid 12 \\;\\text{ holds } (12 = 3 \\cdot 4), \\qquad \\frac{3}{12} = 0.25 \\;\\text{ is a rational number}',
          'a \\mid 0 \\; (a \\neq 0) \\;\\text{ holds } (0 = a \\cdot 0), \\qquad 0 \\mid 5 \\;\\text{ is false } (5 \\neq 0 \\cdot k)',
        ],
        note: 'Treat $a \\mid b$ as a shorthand for the integer equation $b = ak$, with the divisor on the left and the multiple on the right. Every nonzero integer divides $0$ (with $k = 0$), while $0$ divides no nonzero integer.',
        isKeyManipulation: true,
        tag: 'b10-bar',
        chips: [{ text: '$a \\mid b \\iff b = ak$', tone: 'blue', tag: 'b10-bar' }],
      },
      {
        label: '2. Linear combination closure',
        whyMove:
          'To eliminate a variable $n$ between two expressions, scale each so their $n$-terms match, subtract, and watch $d \\mid \\text{LHS} \\implies d \\mid \\text{RHS}$.',
        lines: [
          {
            math: 'd \\mid a \\;\\land\\; d \\mid b \\implies a = d k_1,\\; b = d k_2 \\quad (k_1, k_2 \\in \\mathbb{Z})',
            reason: 'Translate both divisibilities into explicit integer products.',
          },
          {
            math: 'ax + by = d(k_1 x + k_2 y) \\implies d \\mid (ax + by) \\quad (\\forall\\, x, y \\in \\mathbb{Z})',
            reason: 'Factor out $d$; since $k_1 x + k_2 y \\in \\mathbb{Z}$, $d$ divides any combination.',
            highlight: true,
          },
          {
            math: 'd \\mid (2n + 3),\\; d \\mid (5n + 7) \\implies d \\mid \\underbrace{5(2n+3) - 2(5n+7)}_{\\text{LHS}} = \\underbrace{1}_{\\text{RHS}} \\implies d \\mid 1',
            reason: 'Matching $10n$ eliminates $n$ for every integer $n$, forcing $d = \\pm 1$ (so the only positive common divisor is $1$).',
          },
        ],
        math: [
          'd \\mid a \\;\\text{ and }\\; d \\mid b \\implies a = d k_1,\\; b = d k_2 \\implies ax + by = d(k_1 x + k_2 y) \\implies d \\mid (ax + by)',
        ],
        note: 'Because $d$ divides $\\text{LHS} = 5(2n + 3) - 2(5n + 7)$, it must divide $\\text{RHS} = 1$, forcing $d = \\pm 1$ (so the only positive common divisor is $1$) for every integer $n$ without testing particular values.',
        isKeyManipulation: true,
        tag: 'b10-lin',
        chips: [{ text: '$d \\mid a, b \\implies d \\mid (ax + by)$', tone: 'gold', tag: 'b10-lin' }],
      },
      {
        label: '3. Sign invariance and nonnegative remainders',
        lines: [
          {
            math: 'b = ak \\iff b = (-a)(-k) \\iff -b = a(-k)',
            reason: 'Flipping signs only flips the integer witness $k$, so divisibility ignores signs.',
          },
          {
            math: '-17 = 5(-4) + 3 \\qquad (0 \\le 3 < 5)',
            reason: 'For a negative dividend, step down past $-17$ to $-20$ so quotient is $-4$ and remainder is $3 \\in [0, 4]$, never $-2$.',
            highlight: true,
          },
        ],
        math: [
          'a \\mid b \\iff (-a) \\mid b \\iff a \\mid (-b), \\qquad -17 = (-4) \\cdot 5 + 3 \\quad (0 \\le 3 < 5)',
        ],
        note: 'Divisibility is blind to minus signs, but remainders are not: dividing $-17$ by $5$ gives quotient $-4$ and remainder $3$, never $-2$.',
        tag: 'b10-neg',
        chips: [{ text: '$-17 = 5(-4) + 3$', tone: 'violet', tag: 'b10-neg' }],
      },
      {
        label: '4. Standard three-step proof habit',
        lines: [
          {
            math: '\\text{1. Rewrite } a \\mid b \\text{ as } b = ak \\; (k \\in \\mathbb{Z})',
            reason: 'Replace the bar with an integer equation.',
          },
          {
            math: '\\text{2. Substitute } b = ak \\text{ and factor out } a \\text{ as } a(\\cdots)',
            reason: 'Combine the integer equations, pull out $a$, and verify that the cofactor inside the parentheses is an integer.',
          },
          {
            math: '\\text{3. Read off that } a \\text{ divides the target}',
            reason: 'No fractions ever enter the proof.',
            highlight: true,
          },
        ],
        math: [
          '\\text{1. Translate } a \\mid b \\to b = ak \\quad\\longrightarrow\\quad \\text{2. Substitute and factor } a(\\dots) \\quad\\longrightarrow\\quad \\text{3. Conclude divisibility by } a',
        ],
        note: 'Every divisibility proof in Chapter 1 follows this exact loop: write hypotheses as integer products, combine or substitute to factor out $a$, and verify that the remaining cofactor lies in $\\mathbb{Z}$.',
        tag: 'b10-tmpl',
        chips: [{ text: 'Translate → Factor → Conclude', tone: 'green', tag: 'b10-tmpl' }],
      },
    ],
    takeaway:
      'Replace $a \\mid b$ by $b = ak$ ($k \\in \\mathbb{Z}$), use linear combinations $d \\mid (ax + by)$ to eliminate variables, and keep Division Algorithm remainders in $[0, b - 1]$.',
    pitfall:
      'Reversing the order and writing $12 \\mid 3$ when you mean $3 \\mid 12$ (the divisor goes on the left), assuming $a \\mid bc$ forces $a \\mid b$ or $a \\mid c$ for composite $a$ (e.g., $6 \\mid 4 \\cdot 3$ yet $6 \\nmid 4$ and $6 \\nmid 3$), or writing $-17 = 5(-3) - 2$ and reporting remainder $-2$ instead of $3$.',
    relations: [
      { kind: 'motivates', target: '1/def-1.1' },
      { kind: 'motivates', target: '1/thm-1.5' },
      { kind: 'motivates', target: '1/def-1.6' },
      { kind: 'motivates', target: '1/thm-1.7' },
      { kind: 'motivates', target: '1/thm-1.10' },
    ],
  },
  {
    id: 'bridge-1.1',
    chapter: 1,
    badge: 'Bridge 1.1',
    title: 'Well-Ordering, Induction & Infinite Descent',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    interactiveBridge: 'wop-induction-descent-flowchart',
    source: 'Interactive Proof-Method Flowchart',
    statement:
      'Mathematical Induction (Weak and Strong), the Well-Ordering Principle (WOP), and Fermat’s Method of Infinite Descent are logically equivalent proof methods over $\\mathbb{Z}_{\\ge 0}$ that prove the elementary theorems of Number Theory.',
    keyIdea:
      'Every nonempty subset of $\\mathbb{Z}_{\\ge 0}$ has a least element, which is equivalent to both Weak/Strong Induction and the impossibility of an infinite strictly decreasing sequence in $\\mathbb{Z}_{>0}$.',
    whyItWorks:
      'All three principles repackage the discreteness and lower bound of $\\mathbb{Z}_{\\ge 0}$: Weak Induction steps from $n - 1$ to $n$, Strong Induction assumes all $k < n$ for divisor splits $n = ab$, WOP picks a minimal positive witness $d = \\min(S)$, and Infinite Descent rules out positive solutions via $0 < x_1 < x_0$.',
    steps: [
      {
        label: '1. Equivalence triad: Induction ≡ WOP ≡ Infinite Descent',
        math: [
          '\\text{WOP} \\iff \\text{Strong Induction} \\iff \\text{Weak Induction} \\iff \\text{Infinite Descent}',
        ],
        note: 'All three proof methods prove the exact same theorems over $\\mathbb{Z}_{\\ge 0}$: choose whichever perspective fits the structure of the problem, from Division Algorithm and Bézout to FTA, Fermat Little Theorem, and Vieta Jumping.',
        isKeyManipulation: true,
        tag: 'b11-equiv',
        chips: [{ text: 'Induction ≡ WOP ≡ Descent', tone: 'blue', tag: 'b11-equiv' }],
      },
      {
        label: '2. Click Induction: Weak vs. Strong branches',
        math: [
          '\\text{Weak: } P(n - 1) \\implies P(n) \\qquad\\text{vs.}\\qquad \\text{Strong: } (\\forall k < n,\\; P(k)) \\implies P(n)',
        ],
        note: 'Weak Induction fits $+1$ steps, as in Fermat Little Theorem (proved later in Ch. 5, Thm 5.1), whereas Strong Induction handles multiplicative splits $n = ab$ with $2 \\le a, b < n$, as in the Fundamental Theorem of Arithmetic (proved later in Ch. 2, Thm 2.7).',
        isKeyManipulation: true,
        tag: 'b11-strong',
        chips: [{ text: 'Weak (+1) vs. Strong (n = ab)', tone: 'violet', tag: 'b11-strong' }],
      },
      {
        label: '3. Click WOP: least-element witness',
        math: [
          'S \\subseteq \\mathbb{Z}_{\\ge 0},\\; S \\neq \\emptyset \\implies \\exists\\, m = \\min(S)',
        ],
        note: 'Well-Ordering extracts a minimal positive witness directly: taking the least positive integer combination proves Bézout’s Identity (Thm 1.7), and minimizing nonnegative remainders proves the Division Algorithm (Thm 1.3). Always check $S \\neq \\emptyset$ and the lower bound.',
        tag: 'b11-wop',
        chips: [{ text: 'Nonempty $S \\subseteq \\mathbb{Z}_{\\ge 0}$ has $\\min(S)$', tone: 'gold', tag: 'b11-wop' }],
      },
      {
        label: '4. Click Infinite Descent: shrinking positive solutions',
        math: [
          '\\text{Minimal } x_0 \\in \\mathbb{Z}_{>0} \\quad\\longrightarrow\\quad 0 < x_1 < x_0 \\quad\\longrightarrow\\quad \\bot',
        ],
        note: 'Infinite Descent assumes a least positive counterexample and builds a strictly smaller positive one, as in $\\sqrt{2} \\notin \\mathbb{Q}$, Fermat Last Theorem for $n = 4$ (proved later in Ch. 11, Thm 11.9), and Vieta Jumping (proved later in Ch. 11, Thm 11.11). Always verify $x_1 > 0$.',
        tag: 'b11-desc',
        chips: [{ text: '$0 < x_1 < x_0 \\implies \\bot$', tone: 'green', tag: 'b11-desc' }],
      },
    ],
    takeaway:
      'Use Weak Induction for $+1$ steps, Strong Induction for $n = ab$ splits, WOP for minimal positive witnesses like Bézout, and Infinite Descent to eliminate positive integer solutions.',
    pitfall:
      'Neglecting to verify non-emptiness $S \\neq \\emptyset$ in WOP or strict positivity $x_1 > 0$ in Infinite Descent: if $x_1 = 0$ is allowed, descent terminates cleanly at $0$ instead of giving a contradiction.',
    relations: [
      { kind: 'motivates', target: '1/thm-1.7' },
      { kind: 'motivates', target: '1/thm-1.12' },
      { kind: 'motivates', target: '1/thm-1.15' },
    ],
  },
];
