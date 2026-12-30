import type { ProofItemData } from './types';

/**
 * Chapter 1: Section 1.1-1.5: Definitions, Theorems & Lemmas (21 verified items from ch01.pdf)
 */
export const CH01_THEORY_ITEMS: ProofItemData[] = [
  {
    id: 'def-1.1',
    chapter: 1,
    badge: 'Def 1.1',
    title: 'The Well-Ordering Principle',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'wop-principle-board',
    source: 'Burton §1.1',
    priority: 'essential',
    page: 8,
    statement:
      'Every nonempty subset $S \\subseteq \\mathbb{Z}_{\\ge 0}$ contains a least element: there exists $m \\in S$ such that $m \\le s$ for all $s \\in S$.',
    keyIdea:
      'Every nonempty subset of $\\mathbb{Z}_{\\ge 0}$ attains a minimum because the nonnegative integers are discrete and bounded below by $0$.',
    steps: [
      {
        label: '1. Statement of the axiom',
        math: ['S \\subseteq \\mathbb{Z}_{\\ge 0},\\; S \\neq \\varnothing \\implies \\exists\\, m \\in S\\text{ with } m \\le s\\;(\\forall\\, s \\in S)'],
        note: 'Equivalently, every strictly decreasing sequence in $\\mathbb{Z}_{\\ge 0}$ terminates after finitely many terms, since the set of values it assumes must have a least element.',
        tag: 'wop-axiom',
        chips: [
          { text: '$S \\subseteq \\mathbb{Z}_{\\ge 0}$', tone: 'blue', tag: 'wop-axiom' },
          { text: '$\\exists\\, \\min S$', tone: 'green', tag: 'wop-axiom' },
        ],
      },
      {
        label: '2. A concrete quadratic example',
        math: [
          'S = \\{n^2 - 7n + 15 : n \\in \\mathbb{Z}_{\\ge 0}\\} = \\{3, 5, 9, 15, 23, \\dots\\}',
          '\\min S = 3 \\quad (\\text{attained at } n \\in \\{3, 4\\})',
        ],
        note: 'Completing the square gives $(n - 7/2)^2 + 11/4$. Since $n \\in \\mathbb{Z}$, we have $|n - 7/2| \\ge 1/2$, so $(n - 7/2)^2 + 11/4 \\ge 3$, and the minimum $3$ is attained at $n = 3$ and $n = 4$.',
        tag: 'wop-ex',
        chips: [{ text: '$\\min(n^2-7n+15) = 3$', tone: 'gold', tag: 'wop-ex' }],
      },
      {
        label: '3. Why the property fails in Q',
        math: ['T = \\left\\{\\frac{1}{n} : n \\in \\mathbb{Z}_{>0}\\right\\} \\subseteq \\mathbb{Q}_{>0} \\implies \\inf T = 0 \\notin T'],
        note: 'Well-Ordering fails over $\\mathbb{Q}_{>0}$ and $\\mathbb{R}_{>0}$ because positive rationals can decrease indefinitely toward $0$ without ever reaching a minimum element in the set.',
        isKeyManipulation: true,
        tag: 'wop-fail',
        chips: [{ text: '$\\{1/n\\}$ has no min in $\\mathbb{Q}_{>0}$', tone: 'red', tag: 'wop-fail' }],
      },
    ],
    takeaway:
      'Well-Ordering is the basis for minimal-counterexample arguments: to prove $P(n)$ for all $n \\ge 0$, assume the failure set $S$ is nonempty and contradict the minimality of $m = \\min S$.',
    pitfall:
      'Forgetting to verify both nonemptiness and a lower bound invalidates Well-Ordering: $S = \\{-n : n \\in \\mathbb{Z}_{>0}\\} \\subseteq \\mathbb{Z}$ is nonempty yet has no least element, while taking $\\min S$ on an empty set of positive combinations (as in $0x + 0y > 0$) produces a spurious contradiction.',
  },
  {
    id: 'thm-1.2',
    chapter: 1,
    badge: 'Thm 1.2',
    title: 'Principle of Finite Induction (Weak & Strong)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'induction-principle-board',
    source: 'Burton §1.1',
    priority: 'both',
    page: 8,
    statement:
      '(a) First Principle of Finite Induction (Weak Induction): If $S \\subseteq \\mathbb{Z}_{\\ge n_0}$ satisfies $n_0 \\in S$ and $(k \\in S \\Rightarrow k + 1 \\in S)$, then $S = \\mathbb{Z}_{\\ge n_0}$.\n(b) Second Principle of Finite Induction (Strong Induction): If $S \\subseteq \\mathbb{Z}_{\\ge n_0}$ satisfies $n_0 \\in S$ and $(\\{n_0, \\dots, k\\} \\subseteq S \\Rightarrow k + 1 \\in S)$, then $S = \\mathbb{Z}_{\\ge n_0}$.',
    keyIdea:
      'Translate the set of counterexamples into $\\mathbb{Z}_{\\ge 0}$ and take its least element $m$ via Well-Ordering; the inductive hypothesis then applies to smaller integers and forces a contradiction.',
    steps: [
      {
        label: '1. Weak induction from a minimal counterexample',
        math: [
          'T = \\mathbb{Z}_{\\ge n_0} \\setminus S \\neq \\varnothing \\implies T - n_0 \\subseteq \\mathbb{Z}_{\\ge 0} \\implies m = \\min T > n_0',
          'm - 1 \\notin T \\implies m - 1 \\in S \\implies m = (m - 1) + 1 \\in S\\;\\text{ (contradiction)}',
        ],
        note: 'Shifting the failure set $T = \\mathbb{Z}_{\\ge n_0} \\setminus S$ by $-n_0$ places it in $\\mathbb{Z}_{\\ge 0}$, so Def 1.1 guarantees a least element $m = \\min T$. Since $n_0 \\in S$, we must have $m > n_0$, so $m - 1 \\ge n_0$ lies outside $T$ and belongs to $S$. The inductive step then forces $m \\in S$, contradicting $m \\in T$.',
        isKeyManipulation: true,
        tag: 'weak-ind',
        chips: [{ text: '$m = \\min(\\mathbb{Z}_{\\ge n_0}\\setminus S)$', tone: 'blue', tag: 'weak-ind' }],
      },
      {
        label: '2. Strong induction via the strengthened prefix set',
        math: [
          'A = \\{k \\in \\mathbb{Z}_{\\ge n_0} : \\{n_0, \\dots, k\\} \\subseteq S\\}',
          'n_0 \\in A \\;\\text{ and }\\; (k \\in A \\implies \\{n_0, \\dots, k\\} \\subseteq S \\implies k + 1 \\in S \\implies k + 1 \\in A)',
          '\\implies A = \\mathbb{Z}_{\\ge n_0} \\implies S = \\mathbb{Z}_{\\ge n_0}',
        ],
        note: 'First induction directly implies strong induction when applied to the prefix set $A = \\{k \\ge n_0 : \\{n_0, \\dots, k\\} \\subseteq S\\}$. Alternatively, taking $m = \\min(\\mathbb{Z}_{\\ge n_0} \\setminus S) > n_0$ directly gives $\\{n_0, \\dots, m - 1\\} \\subseteq S$, so the strong hypothesis forces $m \\in S$.',
        isKeyManipulation: true,
        tag: 'strong-ind',
        chips: [{ text: 'Prefix set $A \\implies S = \\mathbb{Z}_{\\ge n_0}$', tone: 'gold', tag: 'strong-ind' }],
      },
      {
        label: '3. Closing the loop: strong induction implies Well-Ordering',
        math: [
          '\\text{WOP} \\implies \\text{Weak Induction} \\implies \\text{Strong Induction} \\implies \\text{WOP}',
          'U \\subseteq \\mathbb{Z}_{\\ge 0} \\text{ has no } \\min \\implies 0 \\notin U \\;\\text{ and }\\; (\\{0,\\dots,k\\}\\cap U = \\varnothing \\Rightarrow k+1 \\notin U) \\implies U = \\varnothing',
        ],
        note: 'Suppose $U \\subseteq \\mathbb{Z}_{\\ge 0}$ has no least element. Then $0 \\notin U$, because $0$ would otherwise be $\\min U$.\n\nLikewise, whenever $\\{0, \\dots, k\\} \\cap U = \\varnothing$, we must have $k + 1 \\notin U$ or else $k + 1 = \\min U$. Strong induction on $\\mathbb{Z}_{\\ge 0} \\setminus U$ therefore shows every $n \\ge 0$ lies outside $U$, forcing $U = \\varnothing$.',
        tag: 'equiv',
        chips: [{ text: 'WOP ⇔ Induction', tone: 'green', tag: 'equiv' }],
      },
    ],
    takeaway:
      'Strong induction is the natural choice whenever the inductive step splits $n$ into smaller integers $a, b < n$, as in prime factorization, Euclidean descent, and recurrence bounds.',
    pitfall:
      'Check all required base cases in strong induction: if the inductive step refers back to both $k - 1$ and $k - 2$ (as in Fibonacci proofs), verifying only $n_0$ leaves $n_0 + 1$ unproved. Also remember to shift $T$ into $\\mathbb{Z}_{\\ge 0}$ when $n_0 < 0$.',
    relations: [
      { kind: 'requires', target: '1/def-1.1' },
      { kind: 'motivates', target: '1/thm-1.3' },
    ],
  },
  {
    id: 'thm-1.2a',
    chapter: 1,
    badge: 'Thm 1.2a',
    title: 'The Archimedean Property',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §1.1',
    priority: 'essential',
    page: 8,
    statement:
      'If $a$ and $b$ are any positive integers, then there exists a positive integer $n$ such that $na \\ge b$.',
    keyIdea:
      'Assume $na < b$ for every positive integer $n$ and collect the positive gaps $S = \\{b - na : n \\in \\mathbb{Z}_{>0}\\} \\subseteq \\mathbb{Z}_{>0}$. Well-Ordering picks a least gap $m = b - n_0 a$, and taking one more step of size $a$ produces a strictly smaller gap $m - a \\in S$.',
    steps: [
      {
        label: '1. Assume the contrary and form the positive gap set S',
        math: [
          '\\text{Suppose } na < b \\; (\\forall\\, n \\in \\mathbb{Z}_{>0}).\\qquad S = \\{b - na : n \\in \\mathbb{Z}_{>0}\\}',
          'n = 1 \\implies b - a > 0 \\implies S \\neq \\varnothing \\quad\\text{and}\\quad S \\subseteq \\mathbb{Z}_{>0}',
        ],
        note: 'Assuming $na < b$ for every $n \\ge 1$ forces every difference $b - na$ to be a strictly positive integer. At $n = 1$, $b - a \\in S$, so $S$ is a nonempty subset of $\\mathbb{Z}_{>0}$.',
        tag: 'arch-set',
        chips: [{ text: '$S = \\{b - na : n \\ge 1\\} \\subseteq \\mathbb{Z}_{>0}$', tone: 'blue', tag: 'arch-set' }],
      },
      {
        label: '2. Take the least gap via Well-Ordering and step by a',
        math: [
          'm = b - n_0 a = \\min S \\quad (\\text{by Def 1.1})',
          'b - (n_0 + 1)a = (b - n_0 a) - a = m - a \\in S \\quad\\text{with}\\quad m - a < m \\; (\\bot)',
        ],
        note: 'By Def 1.1 (Well-Ordering), $S$ has a least element $m = b - n_0 a$ for some $n_0 \\in \\mathbb{Z}_{>0}$. Stepping from $n_0$ to $n_0 + 1$ yields $b - (n_0 + 1)a = m - a \\in S$. Since $a \\ge 1$, we have $m - a < m$, contradicting the minimality of $m$.',
        isKeyManipulation: true,
        tag: 'arch-wop',
        chips: [{ text: '$m - a < m$ contradicts $\\min S$', tone: 'red', tag: 'arch-wop' }],
      },
      {
        label: '3. Explicit witness and role in the Division Algorithm',
        math: [
          'a \\ge 1 \\implies ba \\ge b \\; (n = b \\text{ already works}), \\qquad \\exists\\, q \\in \\mathbb{Z}:\\; a - qb \\ge 0',
        ],
        note: 'Over $\\mathbb{Z}_{>0}$, choosing $n = b$ already gives $ba \\ge b$ since $a \\ge 1$. The Well-Ordering proof matters because it uses no division and sets up the Division Algorithm (Thm 1.3), where choosing $nb \\ge -a$ guarantees $\\{a - qb \\ge 0\\}$ is nonempty even when $a < 0$ and $b > 0$.',
        tag: 'arch-role',
        chips: [{ text: 'Feeds Division Algorithm (Thm 1.3)', tone: 'green', tag: 'arch-role' }],
      },
    ],
    takeaway:
      'No matter how small the positive step $a \\ge 1$ and how large the target $b \\ge 1$, finitely many multiples of $a$ reach or exceed $b$.',
    pitfall:
      'Do not omit the strict positivity requirement $a \\in \\mathbb{Z}_{>0}$: if $a = 0$, then $na = 0 < b$ for every $n$, and $m - a = m$ fails to give a strictly smaller element of $S$.',
    relations: [
      { kind: 'requires', target: '1/def-1.1' },
      { kind: 'motivates', target: '1/thm-1.3' },
    ],
  },
  {
    id: 'thm-1.2b',
    chapter: 1,
    badge: 'Thm 1.2b',
    title: 'Minimal Criminal and Infinite Descent',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'infinite-descent-board',
    source: 'Burton §1.1 & Fermat',
    priority: 'essential',
    page: 8,
    statement:
      'There exists no infinite strictly decreasing sequence of positive integers $x_0 > x_1 > x_2 > \\dots > 0$. Equivalently, if assuming a nonempty set $C \\subseteq \\mathbb{Z}_{>0}$ of positive counterexamples (or solutions) allows one to construct from its least element $m = \\min C$ another element $m_1 \\in C$ with $0 < m_1 < m$, then $C = \\varnothing$.',
    keyIdea:
      'Pick the smallest positive offender $m = \\min C$ (the Minimal Criminal) via Well-Ordering and construct a strictly smaller positive offender $0 < m_1 < m$, contradicting minimality.',
    steps: [
      {
        label: '1. Minimal Criminal form via Well-Ordering',
        math: [
          'C \\subseteq \\mathbb{Z}_{>0},\\; C \\neq \\varnothing \\implies m = \\min C \\quad (\\text{by Def 1.1})',
          'm \\in C \\implies \\exists\\, m_1 \\in C \\text{ with } 0 < m_1 < m \\; (\\bot) \\implies C = \\varnothing',
        ],
        note: 'Collect all positive integer sizes of counterexamples or nontrivial solutions into $C \\subseteq \\mathbb{Z}_{>0}$. If $C$ were nonempty, Def 1.1 produces a least element $m = \\min C$. Producing a valid member $m_1 \\in C$ with $0 < m_1 < m$ contradicts minimality and forces $C = \\varnothing$.',
        isKeyManipulation: true,
        tag: 'min-crim-wop',
        chips: [{ text: '$m = \\min C \\implies 0 < m_1 < m\\;(\\bot)$', tone: 'green', tag: 'min-crim-wop' }],
      },
      {
        label: '2. Infinite Descent sequence formulation',
        math: [
          'x_0 \\in \\mathbb{Z}_{>0} \\implies x_0 > x_1 > x_2 > \\dots > 0 \\quad (\\text{impossible in } \\mathbb{Z}_{>0})',
        ],
        note: 'Iterating the shrinking step $x_k \\mapsto x_{k+1}$ with $0 < x_{k+1} < x_k$ produces an infinite strictly decreasing sequence in $\\mathbb{Z}_{>0}$, whose set of values would have no least element.',
        tag: 'inf-desc-seq',
        chips: [{ text: 'No infinite descent in $\\mathbb{Z}_{>0}$', tone: 'gold', tag: 'inf-desc-seq' }],
      },
      {
        label: '3. Mandatory strict positivity check',
        math: [
          'a^3 + 2b^3 + 4c^3 = 0,\\; (a, b, c) \\neq (0, 0, 0) \\implies M = |a| + |b| + |c| > 0 \\implies 0 < \\frac{M}{2} < M \\; (\\bot)',
        ],
        note: 'Always verify that the smaller object stays strictly inside the positive set ($m_1 > 0$). Allowing $m_1 = 0$ lets descent terminate at the trivial solution $(0, 0, 0)$ instead of contradicting minimality.',
        isKeyManipulation: true,
        tag: 'pos-check',
        chips: [{ text: 'Verify $0 < m_1 < m$', tone: 'red', tag: 'pos-check' }],
      },
    ],
    takeaway:
      'Minimal Criminal and Infinite Descent are the contrapositive, downward-stepping form of Well-Ordering: choose an explicit positive integer measure to minimize and prove the new solution remains strictly positive.',
    pitfall:
      'Forgetting to prove $m_1 > 0$ breaks a descent argument: if the smaller tuple can collapse to $(0, 0, 0)$, the sequence stops legitimately at $0$ and yields no contradiction.',
    relations: [
      { kind: 'requires', target: '1/def-1.1' },
      { kind: 'motivates', target: '11/thm-11.9' },
    ],
  },
  {
    id: 'thm-1.3',
    chapter: 1,
    badge: 'Thm 1.3',
    title: 'The Division Algorithm',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'division-algorithm-board',
    source: 'Burton §2.1',
    priority: 'both',
    page: 9,
    statement:
      'For any integers $a, b$ with $b \\neq 0$, there exist unique integers $q$ and $r$ such that $a = bq + r$ and $0 \\le r < |b|$. When $b > 0$, explicitly $q = \\lfloor a/b \\rfloor$ and $r = a - b\\lfloor a/b \\rfloor$.',
    keyIdea:
      'Apply Well-Ordering to the set $S = \\{a - bx \\ge 0 : x \\in \\mathbb{Z}\\}$ of nonnegative remainders; its least element $r$ satisfies $r < |b|$, and uniqueness follows from $|b|\\cdot|q_1 - q_2| < |b|$.',
    steps: [
      {
        label: '1. Constructing a nonempty remainder set',
        math: ['S = \\{a - bx : x \\in \\mathbb{Z},\\; a - bx \\ge 0\\} \\subseteq \\mathbb{Z}_{\\ge 0}'],
        note: 'Take $x = -|a|$ if $b > 0$, or $x = |a|$ if $b < 0$. Either way $-bx = |a|\\cdot|b| \\ge |a|$ (since $|b| \\ge 1$), so $a - bx = a + |a|\\cdot|b| \\ge a + |a| \\ge 0$. Thus $S$ is nonempty and has a least element by Def 1.1.',
        tag: 'rem-set',
        chips: [{ text: '$S = \\{a - bx \\ge 0\\}$', tone: 'blue', tag: 'rem-set' }],
      },
      {
        label: '2. Bounding the minimal remainder',
        math: [
          'r = \\min S = a - bq \\ge 0',
          '\\text{If } r \\ge |b|,\\text{ then } s = r - |b| = a - b(q \\pm 1) \\in S \\text{ with } 0 \\le s < r',
        ],
        note: 'Let $r = \\min S = a - bq \\ge 0$. If $r \\ge |b|$, subtracting $|b|$ (shifting $q$ to $q + 1$ when $b > 0$, or $q - 1$ when $b < 0$) puts $s = r - |b|$ into $S$ with $0 \\le s < r$, contradicting $r = \\min S$. Hence $0 \\le r < |b|$.',
        isKeyManipulation: true,
        tag: 'min-rem',
        chips: [{ text: '$0 \\le r < |b|$', tone: 'gold', tag: 'min-rem' }],
      },
      {
        label: '3. Uniqueness and the floor formula for b > 0',
        math: [
          'bq_1 + r_1 = bq_2 + r_2 \\implies |b|\\cdot|q_1 - q_2| = |r_2 - r_1| < |b| \\implies q_1 = q_2,\\; r_1 = r_2',
          'b > 0:\\quad 0 \\le a - bq < b \\iff q \\le \\frac{a}{b} < q + 1 \\iff q = \\left\\lfloor \\frac{a}{b} \\right\\rfloor,\\; r = a - b\\left\\lfloor \\frac{a}{b} \\right\\rfloor',
        ],
        note: 'If $bq_1 + r_1 = bq_2 + r_2$ with $0 \\le r_1, r_2 < |b|$, then $|b|\\cdot|q_1 - q_2| = |r_2 - r_1| < |b|$, forcing $|q_1 - q_2| < 1$. Because $q_1 - q_2$ is an integer, we obtain $q_1 = q_2$ and hence $r_1 = r_2$.\n\nWhen $b > 0$, dividing $0 \\le a - bq < b$ by $b$ yields $q \\le a/b < q + 1$. This uniquely characterizes $q = \\lfloor a/b \\rfloor$ and $r = a - b\\lfloor a/b \\rfloor$.',
        tag: 'unique',
        chips: [
          { text: '$|b||q_1-q_2| < |b|$', tone: 'green', tag: 'unique' },
          { text: '$q = \\lfloor a/b \\rfloor$', tone: 'violet', tag: 'unique' },
        ],
      },
    ],
    takeaway:
      'Because the remainder is always constrained to $0 \\le r < |b|$ even when $a < 0$ or $b < 0$, the Division Algorithm partitions $\\mathbb{Z}$ canonically into $|b|$ residue classes.',
    pitfall:
      'Be careful with negative dividends and negative divisors: $-23 = 5(-5) + 2$ rather than $5(-4) - 3$, and $-23 = (-7)(4) + 5$ because the remainder must lie in $[0, |-7| - 1] = [0, 6]$.\n\nNote also that $q = \\lfloor a/b \\rfloor$ holds only when $b > 0$. For $(-23, -7)$, we get $\\lfloor (-23)/(-7) \\rfloor = 3$, whereas the true quotient is $q = 4 = \\lceil a/b \\rceil$.',
    relations: [{ kind: 'requires', target: '1/def-1.1' }],
  },
  {
    id: 'thm-1.5',
    chapter: 1,
    badge: 'Thm 1.5',
    title: 'Basic Laws of Divisibility',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Burton §2.2',
    priority: 'both',
    page: 11,
    statement:
      'For integers $a, b, c, d, x, y$ (with nonzero divisors): (a) $a \\mid a$; (b) $a \\mid 1 \\iff a = \\pm 1$; (c) $a \\mid b$ and $c \\mid d \\Rightarrow ac \\mid bd$; (d) $a \\mid b$ and $b \\mid c \\Rightarrow a \\mid c$; (e) $a \\mid b$ and $b \\mid a \\iff a = \\pm b$; (f) $a \\mid b$ and $b \\neq 0 \\Rightarrow |a| \\le |b|$; (g) Linearity: $a \\mid b$ and $a \\mid c \\Rightarrow a \\mid (bx + cy)$ for all $x, y \\in \\mathbb{Z}$.',
    keyIdea:
      'Every property follows by writing each divisibility relation as a product in $\\mathbb{Z}$; among them, linearity (g) eliminates variables and the size bound (f) turns divisibility by a nonzero constant into finitely many cases.',
    steps: [
      {
        label: 'Proofs left to the reader',
        math: [],
        note: 'The proofs are left as an exercise to the reader.',
        tag: 'div-exercise',
      },
    ],
    takeaway:
      'To bound $\\gcd(f(n), g(n))$, combine linearity (g) to eliminate $n$ into a constant $K$, check $K \\neq 0$, and apply the size bound (f) to conclude $d \\mid K$.',
    pitfall:
      'In the size bound (f), the hypothesis $b \\neq 0$ cannot be omitted: $a \\mid 0$ places no upper bound on $|a|$. Whenever $K$ depends on a parameter, handle the case $K = 0$ separately.',
  },
  {
    id: 'def-1.6',
    chapter: 1,
    badge: 'Def 1.6',
    title: 'Greatest Common Divisor and Coprimality',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §2.2',
    priority: 'essential',
    page: 12,
    statement:
      'For integers $a, b$ not both zero, $d = \\gcd(a, b)$ is the unique positive integer satisfying (i) $d \\mid a$ and $d \\mid b$, and (ii) if $c \\mid a$ and $c \\mid b$, then $c \\le d$. Integers $a, b$ are coprime (relatively prime) if $\\gcd(a, b) = 1$. A tuple $(a_1,\\dots,a_k)$ is mutually coprime if $\\gcd(a_1,\\dots,a_k)=1$, and pairwise coprime if $\\gcd(a_i,a_j)=1$ for all $i \\neq j$.',
    keyIdea:
      'Because the common divisors of two integers not both zero are bounded above, their greatest element is well-defined; for three or more integers, keep mutual coprimality distinct from the stronger pairwise condition.',
    steps: [
      {
        label: '1. Definition and zero boundary case',
        math: ['d = \\gcd(a,b) > 0: \\quad d \\mid a,\\; d \\mid b, \\quad \\text{and } (c \\mid a,\\, c \\mid b \\Rightarrow c \\le d)', '\\gcd(a, 0) = |a|\\quad (a \\neq 0)'],
        note: 'Every common divisor $c$ divides whichever of $a, b$ is nonzero, so $c \\le |c| \\le \\max(|a|, |b|)$ by Thm 1.5(f). Since $1$ is always a common divisor, the finite nonempty set of positive common divisors attains a unique maximum $d > 0$, with $\\gcd(a, 0) = |a|$.',
        tag: 'gcd-def',
        chips: [{ text: '$\\gcd(a,0) = |a|$', tone: 'blue', tag: 'gcd-def' }],
      },
      {
        label: '2. Mutual vs. pairwise coprimality',
        math: [
          '(6, 10, 15): \\quad \\gcd(6, 10, 15) = 1 \\quad (\\text{mutually coprime})',
          '\\gcd(6,10)=2,\\; \\gcd(10,15)=5,\\; \\gcd(6,15)=3 \\quad (\\text{not pairwise coprime})',
        ],
        note: 'Pairwise coprimality is strictly stronger than mutual coprimality. In $(6, 10, 15)$, no prime divides all three at once, yet each pair shares a prime ($2$, $3$, or $5$), so $6\\cdot 10\\cdot 15 = 900$ fails to divide their common multiple $30$.',
        isKeyManipulation: true,
        tag: 'pairwise',
        chips: [{ text: '$(6,10,15)$ mutually $\\neq$ pairwise', tone: 'red', tag: 'pairwise' }],
      },
      {
        label: '3. Sign symmetry and direct divisibility cases',
        math: [
          '\\gcd(a, b) = \\gcd(b, a) = \\gcd(|a|, |b|), \\qquad \\gcd(a, 1) = 1',
          'a \\neq 0 \\;\\land\\; a \\mid b \\implies \\gcd(a, b) = |a|, \\qquad a, b \\neq 0 \\implies 1 \\le \\gcd(a, b) \\le \\min(|a|, |b|)',
        ],
        note: 'Because $c \\mid a \\iff c \\mid (-a)$, changing the signs of $a$ or $b$ leaves their common divisors unchanged, so $\\gcd(a, b) = \\gcd(|a|, |b|)$. Whenever $a \\neq 0$ and $a \\mid b$, the integer $|a|$ divides both $a$ and $b$, while every common divisor $c$ divides $a$ and satisfies $c \\le |a|$ by Thm 1.5(f), giving $\\gcd(a, b) = |a|$.',
        tag: 'gcd-basic',
        chips: [
          { text: '$\\gcd(a, b) = \\gcd(|a|, |b|)$', tone: 'green', tag: 'gcd-basic' },
          { text: '$a \\mid b \\Rightarrow \\gcd(a, b) = |a|$', tone: 'blue', tag: 'gcd-basic' },
        ],
      },
    ],
    takeaway:
      'From the definition alone, $\\gcd(a, b)$ is always positive and unaffected by signs ($\\gcd(a, b) = \\gcd(|a|, |b|)$), and for three or more integers, pairwise coprimality ($\\gcd(a_i, a_j) = 1$ for every pair) is strictly stronger than mutual coprimality ($\\gcd(a_1, \\dots, a_k) = 1$).',
    pitfall:
      'For $(6, 10, 15)$, we have $\\gcd(6, 10, 15) = 1$ and each of $6, 10, 15$ divides $30$, yet $6 \\cdot 10 \\cdot 15 = 900 \\nmid 30$. Also remember that $\\gcd(0, 0)$ is excluded from Definition 1.6 because every integer divides $0$, leaving no largest common divisor.',
  },
  {
    id: 'thm-1.7',
    chapter: 1,
    badge: 'Thm 1.7',
    title: "Bézout's Identity",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §2.2',
    priority: 'essential',
    page: 12,
    statement:
      'Let $a, b \\in \\mathbb{Z}$ not both zero, and let $d = \\gcd(a, b)$. Then: (a) There exist integers $x, y \\in \\mathbb{Z}$ such that $ax + by = d$. (b) $d$ is the least positive integer expressible as $ax + by$. (c) The set of all integer linear combinations is precisely $\\{ax + by : x, y \\in \\mathbb{Z}\\} = d\\mathbb{Z}$.',
    keyIdea:
      'Apply Well-Ordering to the set $S = \\{ax + by > 0 : x, y \\in \\mathbb{Z}\\}$ of positive linear combinations, and divide $a$ by $d = \\min S$ so that the remainder $r \\in S \\cup \\{0\\}$ is forced to be $0$.',
    whyItWorks:
      'Because subtracting combinations keeps you inside the same family, repeated subtraction of the least positive combination $d$ from $a$ leaves a remainder strictly below $d$ that is itself a combination of $a$ and $b$. Any positive remainder would violate Well-Ordering minimality of $d$, forcing $d \\mid a$ and similarly $d \\mid b$.',
    steps: [
      {
        label: '1. Choosing the smallest positive combination',
        math: [
          'S = \\{ax + by : x, y \\in \\mathbb{Z},\\; ax + by > 0\\} \\neq \\varnothing \\quad (\\text{since } a^2 + b^2 > 0)',
          'd = \\min S = ax_0 + by_0 > 0',
        ],
        note: 'Since $a$ and $b$ are not both zero, $a\\cdot a + b\\cdot b = a^2 + b^2$ is a positive element of $S$. By Well-Ordering (Def 1.1), $S$ contains a least element $d = ax_0 + by_0 > 0$.',
        tag: 'bez-min',
        chips: [{ text: '$d = \\min\\{ax+by > 0\\}$', tone: 'blue', tag: 'bez-min' }],
      },
      {
        label: '2. Proving d divides a and b',
        math: [
          'a = qd + r,\\; 0 \\le r < d',
          'r = a - q(ax_0 + by_0) = a(1 - qx_0) + b(-qy_0)',
          'r > 0 \\implies r \\in S\\text{ with } r < d\\; (\\text{contradiction}) \\implies r = 0 \\implies d \\mid a',
        ],
        note: 'Write $a = qd + r$ with $0 \\le r < d$. Substituting $d = ax_0 + by_0$ expresses $r = a(1 - qx_0) + b(-qy_0)$ as another integer combination of $a$ and $b$. If $r > 0$, then $r \\in S$ with $r < d$, contradicting minimality. Hence $r = 0$, so $d \\mid a$, and similarly $d \\mid b$.',
        isKeyManipulation: true,
        tag: 'bez-div',
        chips: [
          { text: '$r = a(1-qx_0)+b(-qy_0)$', tone: 'gold', tag: 'bez-div' },
          { text: '$r = 0 \\Rightarrow d \\mid a$', tone: 'green', tag: 'bez-div' },
        ],
      },
      {
        label: '3. Maximality and the set of all combinations',
        math: [
          'c \\mid a,\\; c \\mid b \\implies c \\mid (ax_0 + by_0) = d \\implies c \\le d',
          'd \\mid a, b \\implies d \\mid (ax + by); \\qquad kd = a(kx_0) + b(ky_0) \\implies \\{ax + by : x, y \\in \\mathbb{Z}\\} = d\\mathbb{Z}',
        ],
        note: 'If $c \\mid a$ and $c \\mid b$, then linearity from Thm 1.5(g) gives $c \\mid \\text{LHS} = ax_0 + by_0$, so $c \\mid \\text{RHS} = d$. Since $d > 0$, Thm 1.5(f) yields $c \\le |c| \\le d$, proving $d = \\gcd(a, b)$.\n\nMoreover, because $d$ divides $a$ and $b$, every combination $ax + by$ is a multiple of $d$ (lies in $d\\mathbb{Z}$). Conversely, $kd = a(kx_0) + b(ky_0)$ hits every multiple of $d$, proving part (c).',
        tag: 'bez-ideal',
        chips: [
          { text: '$c \\mid a,b \\Rightarrow c \\mid d$', tone: 'violet', tag: 'bez-ideal' },
          { text: '$\\{ax + by\\} = d\\mathbb{Z}$', tone: 'green', tag: 'bez-ideal' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Constructive Euclidean back-substitution',
        summary:
          'Instead of invoking non-constructive Well-Ordering, unwind the Euclidean Algorithm to construct explicit integers $x, y$ with $ax + by = \\gcd(a, b)$.',
        steps: [
          {
            label: '1. Normalizing signs and running Euclidean divisions',
            math: [
              'r_{-1} = |a|,\\; r_0 = |b|, \\qquad r_{i-1} = q_{i+1} r_i + r_{i+1} \\quad (0 \\le r_{i+1} < r_i)',
              'r_n = \\gcd(a, b) > 0, \\qquad r_{n+1} = 0',
            ],
            note: 'Assume without loss of generality that $a, b > 0$ (sign flips merely negate $x$ or $y$, and if $b = 0$ then $a(\\pm 1) + 0\\cdot 0 = |a|$). Repeated Division Algorithm steps yield strictly decreasing remainders ending at $r_n = \\gcd(a, b)$.',
            tag: 'bez-alt-run',
            chips: [{ text: '$r_n = \\gcd(a, b)$', tone: 'blue', tag: 'bez-alt-run' }],
          },
          {
            label: '2. Maintaining every remainder in aℤ + bℤ',
            math: [
              'r_{-1} = a(1) + b(0), \\qquad r_0 = a(0) + b(1)',
              'r_{i+1} = r_{i-1} - q_{i+1} r_i = a(x_{i-1} - q_{i+1} x_i) + b(y_{i-1} - q_{i+1} y_i)',
            ],
            note: 'Initialize $(x_{-1}, y_{-1}) = (1, 0)$ and $(x_0, y_0) = (0, 1)$. Whenever $r_{i-1} = ax_{i-1} + by_{i-1}$ and $r_i = ax_i + by_i$, subtracting $q_{i+1} r_i$ from $r_{i-1}$ preserves the representation $r_{i+1} = ax_{i+1} + by_{i+1}$ inductively.',
            isKeyManipulation: true,
            tag: 'bez-alt-inv',
            chips: [{ text: '$r_{i+1} = a x_{i+1} + b y_{i+1}$', tone: 'gold', tag: 'bez-alt-inv' }],
          },
          {
            label: '3. Back-substituting from rₙ to (x, y)',
            math: [
              'r_n = r_{n-2} - q_n r_{n-1} = \\dots = a x_n + b y_n = \\gcd(a, b)',
              '\\text{Check } (15, 11): \\; 1 = 4 - 1(3) = 4 - (11 - 2\\cdot 4) = 3(15 - 11) - 11 = 15(3) + 11(-4)',
            ],
            note: 'Unwinding the division equations from the final nonzero remainder $r_n$ back to $a$ and $b$ produces explicit Bézout integers $(x, y) = (x_n, y_n)$ in $O(\\log b)$ steps, establishing both existence and an explicit algorithm.',
            tag: 'bez-alt-back',
            chips: [{ text: '$15(3) + 11(-4) = 1$', tone: 'green', tag: 'bez-alt-back' }],
          },
        ],
      },
    ],
    takeaway:
      'Bézout’s Identity turns the order-based definition of $\\gcd(a, b)$ into the algebraic equation $ax + by = d$, letting you prove divisibility and coprimality statements directly by multiplying and combining linear equations.',
    pitfall:
      'Exhibiting integers $x, y$ with $ax + by = k$ does not show $\\gcd(a, b) = k$; it shows only $\\gcd(a, b) \\mid k$ (for instance, $6(3) + 10(-1) = 8$ while $\\gcd(6, 10) = 2$). Only $k = 1$ forces $\\gcd(a, b) = 1$, and Bézout pairs are never unique since $(x + bt, y - at)$ also satisfy the equation.',
    relations: [
      { kind: 'requires', target: '1/def-1.1' },
      { kind: 'requires', target: '1/def-1.6' },
    ],
  },
  {
    id: 'thm-1.8',
    chapter: 1,
    badge: 'Thm 1.8',
    title: "Characterization of Coprimality and Euclid's Lemma",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §2.2',
    priority: 'essential',
    page: 13,
    statement:
      'For integers $a, b$ not both zero (with divisors nonzero): (a) $\\gcd(a, b) = 1 \\iff \\exists\\, x, y \\in \\mathbb{Z}$ with $ax + by = 1$. (b) If $d = \\gcd(a, b)$, then $\\gcd(a/d, b/d) = 1$. (c) If $a \\mid c$, $b \\mid c$, and $\\gcd(a, b) = 1$, then $ab \\mid c$. (d) Euclid\'s Lemma: If $a \\mid bc$ and $\\gcd(a, b) = 1$, then $a \\mid c$. (e) Order-Free GCD Criterion: $d > 0$ equals $\\gcd(a, b) \\iff d \\mid a,\\, d \\mid b$, and $(c \\mid a,\\, c \\mid b \\Rightarrow c \\mid d)$.',
    keyIdea:
      'Multiply the coprime Bézout equation $ax + by = 1$ by $c$ to obtain $c = a(cx) + (bc)y$; each part follows in a few lines from this single equation.',
    steps: [
      {
        label: '1. Coprimality criterion and normalization (a, b)',
        math: [
          'ax + by = 1 \\implies \\forall c\\mid a,b:\\; c \\mid 1 \\implies \\gcd(a,b) = 1',
          'ax + by = d \\implies \\left(\\frac{a}{d}\\right)x + \\left(\\frac{b}{d}\\right)y = 1 \\implies \\gcd\\!\\left(\\frac{a}{d}, \\frac{b}{d}\\right) = 1',
        ],
        note: 'For part (a), $\\gcd(a, b) = 1$ yields $ax + by = 1$ by Thm 1.7(a). Conversely, if $ax + by = 1$, then any common divisor $c$ of $a$ and $b$ must divide $1$, forcing $c \\le |c| \\le 1$ and $\\gcd(a, b) = 1$.\n\nFor part (b), dividing $ax + by = d$ by $d$ produces $(a/d)x + (b/d)y = 1$. This justifies the standard coprime substitution $a = du, b = dv$ with $\\gcd(u, v) = 1$.',
        isKeyManipulation: true,
        tag: 'norm-coprime',
        chips: [{ text: '$a=du,\\, b=dv,\\, \\gcd(u,v)=1$', tone: 'blue', tag: 'norm-coprime' }],
      },
      {
        label: '2. Euclid’s Lemma (d)',
        math: [
          'ax + by = 1 \\xrightarrow{\\times c} acx + (bc)y = c',
          'a \\mid acx \\;\\text{ and }\\; a \\mid bc \\implies a \\mid c',
        ],
        note: 'Since $\\gcd(a, b) = 1$, write $ax + by = 1$ and multiply by $c$ to get $acx + (bc)y = c$. Because $a$ divides both $acx$ and $bc$, linearity gives $a \\mid c$. The coprimality hypothesis is essential: $6 \\mid 4\\cdot 3$, yet $6 \\nmid 4$ and $6 \\nmid 3$.',
        isKeyManipulation: true,
        tag: 'euclid-lem',
        chips: [
          { text: '$c = a(cx) + (bc)y$', tone: 'gold', tag: 'euclid-lem' },
          { text: '$a \\mid bc,\\, \\gcd(a,b)=1 \\Rightarrow a \\mid c$', tone: 'green', tag: 'euclid-lem' },
        ],
      },
      {
        label: '3. Product divisibility and divisibility criterion (c, e)',
        math: [
          'a \\mid c \\implies \\frac{c}{a} \\in \\mathbb{Z},\\; b \\mid a\\!\\left(\\frac{c}{a}\\right),\\; \\gcd(a,b)=1 \\xrightarrow{\\text{Euclid}} b \\mid \\frac{c}{a} \\implies ab \\mid c',
          'c \\mid a,\\; c \\mid b \\implies c \\mid (ax + by) = d; \\qquad \\text{converse: } d > 0,\\; c \\mid d \\implies c \\le |c| \\le d',
        ],
        note: 'For part (c), since $a \\neq 0$ divides $c$, we have $c/a \\in \\mathbb{Z}$. Then $b \\mid a(c/a)$ with $\\gcd(a, b) = 1$ implies $b \\mid (c/a)$ by Euclid’s Lemma, so multiplying by $a$ gives $ab \\mid c$.\n\nFor part (e), if $d = \\gcd(a, b)$, then writing $d = ax + by$ via Thm 1.7(a) forces $c \\mid d$ for every common divisor $c$. Conversely, if $d > 0$ satisfies $d \\mid a, b$ and $c \\mid d$ for every common divisor $c$, then Thm 1.5(f) gives $c \\le |c| \\le d$, so $d = \\gcd(a, b)$.',
        tag: 'prod-div',
        chips: [{ text: '$a\\mid c, b\\mid c, \\gcd=1 \\Rightarrow ab\\mid c$', tone: 'violet', tag: 'prod-div' }],
      },
    ],
    takeaway:
      'Two routine habits come directly from this theorem: factor out $d = \\gcd(a, b)$ via $a = du, b = dv$ with $\\gcd(u, v) = 1$, and prove $\\gcd(A, B) = 1$ by displaying an explicit combination $Ax + By = 1$.',
    pitfall:
      'Canceling $b$ from $a \\mid bc$ fails whenever $\\gcd(a, b) > 1$: for instance, $6 \\mid 4 \\cdot 3$, yet neither $6 \\mid 4$ nor $6 \\mid 3$. Verify coprimality before dropping a factor.',
    relations: [
      { kind: 'requires', target: '1/def-1.6' },
      { kind: 'requires', target: '1/thm-1.7' },
    ],
  },
  {
    id: 'lem-1.8a',
    chapter: 1,
    badge: 'Sec 1.9',
    title: "Euclid's Division Algorithm",
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'euclid-division-algorithm-board',
    source: 'Prime-Factor GCD Intuition · Before Lem 1.9',
    priority: 'essential',
    page: 14,
    statement:
      'Let $a, b$ be integers with $b > 0$, and write $a = bq + r$ with $0 \\le r < b$. Factoring out common prime factors explains why $\\gcd(a + b, b) = \\gcd(a, b)$, $\\gcd(a + 3b, b) = \\gcd(a, b)$, and in general $\\gcd(a, b) = \\gcd(r, b)$.',
    keyIdea:
      'Factoring $d = \\gcd(m, n)$ out of $m + n = d(u + v)$ leaves coprime cofactors $\\gcd(u, v) = 1$, so adding or subtracting multiples of $b$ preserves every common factor shared with $b$.',
    steps: [
      {
        label: '1. Factoring out gcd(m, n) from a sum',
        math: ['m = p^2 q,\\; n = p q^2 r \\; (p, q, r \\text{ distinct primes}) \\implies m + n = pq(p + qr) = \\gcd(m, n)(p + qr)'],
        note: 'For distinct primes $p, q, r$, we have $\\gcd(m, n) = pq$ and $m + n = pq(p + qr)$. In general, writing $m = du$ and $n = dv$ with $d = \\gcd(m, n)$ pulls $d$ outside $m + n = d(u + v)$ with coprime cofactors $\\gcd(u, v) = 1$.',
        tag: 'prime-gcd',
      },
      {
        label: '2. Stepping from a + b and a + 3b to a = bq + r',
        math: ['\\gcd(a + b, b) = \\gcd(a, b), \\qquad \\gcd(a + 3b, b) = \\gcd(a, b)'],
        note: 'Adding any integer multiple of $b$ leaves the common factors with $b$ unchanged, motivating $\\gcd(a, b) = \\gcd(r, b)$ whenever $a = bq + r$.',
        isKeyManipulation: true,
        tag: 'gcd-shift',
      },
      {
        label: '3. Pictorial reduction on a = b × q + r',
        math: ['a = b \\times q + r \\implies \\gcd(a, b) = \\gcd(b, r)'],
        note: 'Replacing the pair $(a, b)$ by the smaller pair $(b, r)$ at every division step sets up Lemma 1.9 and feeds directly into Theorem 1.10.',
        tag: 'gcd-pic',
      },
    ],
    takeaway:
      'Remember the reduction pictorially on $a = b \\times q + r$: the top pair $\\gcd(a, b)$ always equals the bottom pair $\\gcd(b, r)$.',
    pitfall:
      'Only integer multiples of $b$ can be added to or subtracted from $a$ without changing $\\gcd(a, b)$; multiplying $a$ itself by a factor $k > 1$ can introduce extra common factors shared with $b$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.3' },
      { kind: 'requires', target: '1/def-1.6' },
      { kind: 'motivates', target: '1/lem-1.9' },
      { kind: 'motivates', target: '1/thm-1.10' },
    ],
  },
  {
    id: 'lem-1.9',
    chapter: 1,
    badge: 'Lem 1.9',
    title: 'Euclidean Reduction Invariance',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §2.3',
    priority: 'essential',
    page: 14,
    statement:
      'If $a = qb + r$ for integers $a, b, q, r$ (with $a, b$ not both zero), then $\\gcd(a, b) = \\gcd(b, r)$. More generally, $\\gcd(a, b) = \\gcd(a - kb, b)$ for every $k \\in \\mathbb{Z}$.',
    keyIdea:
      'Show that the pairs $(a, b)$ and $(b, r)$ have the exact same set of common divisors, so their greatest elements coincide.',
    steps: [
      {
        label: '1. Forward inclusion of common divisors',
        math: ['c \\mid a \\;\\text{ and }\\; c \\mid b \\implies c \\mid (a - qb) = r'],
        note: 'Since $r = a - qb$ is an integer linear combination of $a$ and $b$, linearity (Thm 1.5(g)) implies that every common divisor of $a$ and $b$ also divides $r$, and hence is a common divisor of $b$ and $r$.',
        tag: 'fwd-inc',
        chips: [{ text: '$c\\mid a,b \\Rightarrow c\\mid b,r$', tone: 'blue', tag: 'fwd-inc' }],
      },
      {
        label: '2. Reverse inclusion of common divisors',
        math: ['c \\mid b \\;\\text{ and }\\; c \\mid r \\implies c \\mid (qb + r) = a'],
        note: 'Conversely, $a = qb + r$ is an integer linear combination of $b$ and $r$, so any common divisor of $b$ and $r$ divides $a$ as well. Thus the two sets of common divisors are equal.',
        tag: 'rev-inc',
        chips: [{ text: '$c\\mid b,r \\Rightarrow c\\mid a,b$', tone: 'gold', tag: 'rev-inc' }],
      },
      {
        label: '3. Equal sets imply equal maxima',
        math: ['\\{c \\in \\mathbb{Z} : c \\mid a,\\; c \\mid b\\} = \\{c \\in \\mathbb{Z} : c \\mid b,\\; c \\mid r\\} \\implies \\gcd(a, b) = \\gcd(b, r)'],
        note: 'Notice that $b = r = 0$ would force $a = qb + r = 0$, so $b$ and $r$ are not both zero and $\\gcd(b, r)$ is well-defined. Because $(a, b)$ and $(b, r)$ share the exact same common divisors, their greatest elements coincide.\n\nNotice also that $k$ in $a - kb$ may be any integer, not merely the Division Algorithm quotient. That lets us subtract any multiple of one argument from the other.',
        isKeyManipulation: true,
        tag: 'gcd-inv',
        chips: [{ text: '$\\gcd(a,b) = \\gcd(a - kb, b)$', tone: 'green', tag: 'gcd-inv' }],
      },
    ],
    takeaway:
      'The reduction $\\gcd(a, b) = \\gcd(a - kb, b)$ for arbitrary $k \\in \\mathbb{Z}$ is the basic step behind both numerical Euclidean computations and symbolic cancellation of variables.',
    pitfall:
      'Replacing $\\gcd(a, b)$ with $\\gcd(ma - kb, b)$ for $|m| > 1$ can inject spurious divisors shared by $m$ and $b$: for example, $\\gcd(3, 4) = 1$, whereas $\\gcd(2 \\cdot 3 - 4, 4) = \\gcd(2, 4) = 2$. Track $\\gcd(m, b)$ whenever you scale the first entry.',
    relations: [{ kind: 'requires', target: '1/thm-1.5' }],
  },
  {
    id: 'thm-1.10',
    chapter: 1,
    badge: 'Thm 1.10',
    title: 'The Euclidean Algorithm',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'euclid-tiling',
    source: 'Burton §2.3',
    priority: 'essential',
    page: 14,
    bookFigure: 'Fig 1.1 · 56 × 21 Euclidean Square Carving',
    statement:
      'Given integers $a \\ge b > 0$, set $r_{-1} = a, r_0 = b$ and apply the Division Algorithm repeatedly: $r_{i-1} = q_{i+1} r_i + r_{i+1}$ with $0 \\le r_{i+1} < r_i$, stopping at the first zero remainder $r_{n+1} = 0$ ($n \\ge 0$). Then the last nonzero term is $r_n = \\gcd(a, b)$ (in particular, if $b \\mid a$ then $n = 0$ and $\\gcd(a,b) = r_0 = b$), and back-substituting yields Bézout integers $x, y$ with $ax + by = r_n$.',
    keyIdea:
      'Strict descent $b > r_1 > r_2 > \\dots \\ge 0$ guarantees termination by Well-Ordering, while Lemma 1.9 keeps $\\gcd$ invariant at every division; back-substitution then recovers Bézout coefficients.',
    whyItWorks:
      'Geometrically, tiling an $a \\times b$ rectangle with $b \\times b$ squares leaves a $b \\times r_1$ strip. A square of side $d$ tiles the original rectangle if and only if it tiles the leftover strip, so the final tile that fits evenly has side $\\gcd(a, b)$.',
    steps: [
      {
        label: '1. First division and square carving',
        whyMove: 'Replace the larger number $a$ by its remainder $r_1 < b$ without losing any common divisor.',
        lines: [
          {
            math: 'a = q_1 b + r_1 \\qquad (0 \\le r_1 < b)',
            reason: 'Divide $a$ by $b$ using the Division Algorithm (Thm 1.3).',
          },
          {
            math: '\\gcd(a, b) = \\gcd(b, r_1)',
            reason: 'By Lem 1.9, $(a, b)$ and $(b, r_1)$ share the exact same common divisors.',
            highlight: true,
          },
        ],
        math: ['a = q_1 b + r_1 \\quad (0 \\le r_1 < b), \\qquad \\gcd(a, b) = \\gcd(b, r_1)'],
        note: 'Geometrically, carving $q_1$ squares of side $b$ from an $a \\times b$ rectangle leaves a $b \\times r_1$ strip. By Lemma 1.9, a square of side $d$ tiles the original rectangle if and only if it tiles the leftover strip.',
        tag: 'rect',
        chips: [{ text: '$d\\mid a, d\\mid b \\iff d\\mid r_1$', tone: 'blue', tag: 'rect' }],
      },
      {
        label: '2. Strict descent of remainders',
        whyMove: 'Repeat the division on the new smaller pair; because remainders drop strictly inside $\\mathbb{Z}_{\\ge 0}$, the process must stop.',
        lines: [
          {
            math: 'r_{i-1} = q_{i+1} r_i + r_{i+1} \\qquad (0 \\le r_{i+1} < r_i)',
            reason: 'Each division produces a remainder strictly smaller than the previous divisor.',
          },
          {
            math: 'b = r_0 > r_1 > r_2 > \\dots > r_n > r_{n+1} = 0',
            reason: 'By Well-Ordering (Def 1.1), a strictly decreasing sequence in $\\mathbb{Z}_{\\ge 0}$ must reach $0$ in finitely many steps.',
            highlight: true,
          },
        ],
        math: ['b > r_1 > r_2 > \\dots > r_n > r_{n+1} = 0'],
        note: 'Because every remainder drops by at least $1$ inside $\\mathbb{Z}_{\\ge 0}$, Well-Ordering (Def 1.1) forces the sequence to hit $r_{n+1} = 0$ after finitely many divisions.',
        tag: 'rem0',
        chips: [{ text: '$b > r_1 > \\dots > r_n > 0$', tone: 'gold', tag: 'rem0' }],
      },
      {
        label: '3. Collapsing the chain to the last nonzero remainder',
        lines: [
          {
            math: '\\gcd(a, b) = \\gcd(b, r_1) = \\gcd(r_1, r_2) = \\dots = \\gcd(r_n, 0) = r_n',
            reason: 'Chain Lem 1.9 across every division, then apply $\\gcd(r_n, 0) = r_n$ (Def 1.6).',
            highlight: true,
          },
          {
            math: '56 = 2 \\cdot 21 + 14, \\quad 21 = 1 \\cdot 14 + 7, \\quad 14 = 2 \\cdot 7 + 0 \\implies \\gcd(56, 21) = 7',
            reason: 'On $(56, 21)$, the last nonzero remainder is $7$, the largest square tile fitting the $56 \\times 21$ rectangle.',
          },
        ],
        math: [
          '\\gcd(a, b) = \\gcd(b, r_1) = \\gcd(r_1, r_2) = \\dots = \\gcd(r_n, 0) = r_n',
          '56 = 2\\cdot 21 + 14, \\quad 21 = 1\\cdot 14 + 7, \\quad 14 = 2\\cdot 7 + 0 \\implies \\gcd(56, 21) = 7',
        ],
        note: 'Every division preserves the greatest common divisor, so the last nonzero remainder $r_n$ equals $\\gcd(a, b)$ without ever factoring $a$ or $b$.',
        isKeyManipulation: true,
        tag: 'tile',
        chips: [{ text: '$\\gcd(56,21) = \\gcd(21,14) = \\gcd(14,7) = 7$', tone: 'gold', tag: 'tile' }],
      },
      {
        label: '4. Extended Euclidean Algorithm for Bézout coefficients',
        whyMove: 'Keep every remainder written as $r_i = ax_i + by_i$ as you go, so $r_n = ax_n + by_n$ drops out automatically at the end.',
        lines: [
          {
            math: 'r_{-1} = a(1) + b(0), \\qquad r_0 = a(0) + b(1)',
            reason: 'Start with $(x_{-1}, y_{-1}) = (1, 0)$ and $(x_0, y_0) = (0, 1)$.',
          },
          {
            math: 'r_{i+1} = r_{i-1} - q_{i+1} r_i = a(x_{i-1} - q_{i+1} x_i) + b(y_{i-1} - q_{i+1} y_i)',
            reason: 'Subtracting $q_{i+1}$ times row $i$ from row $i - 1$ updates $(x_{i+1}, y_{i+1})$ in one forward pass.',
            highlight: true,
          },
          {
            math: '12378 = 4 \\cdot 3054 + 162, \\; \\dots, \\; 24 = 1 \\cdot 18 + 6, \\; 18 = 3 \\cdot 6 + 0 \\implies 6 = 132(12378) - 535(3054)',
            reason: 'Example: check $132 \\cdot 12378 - 535 \\cdot 3054 = 1633896 - 1633890 = 6$.',
          },
        ],
        math: [
          '12378 = 4\\cdot 3054 + 162, \\quad 3054 = 18\\cdot 162 + 138, \\quad 162 = 1\\cdot 138 + 24',
          '138 = 5\\cdot 24 + 18, \\quad 24 = 1\\cdot 18 + 6, \\quad 18 = 3\\cdot 6 + 0',
          '6 = 132\\cdot 12378 - 535\\cdot 3054',
        ],
        note: 'Tracking $x_{i+1} = x_{i-1} - q_{i+1}x_i$ and $y_{i+1} = y_{i-1} - q_{i+1}y_i$ alongside the remainders produces explicit Bézout coefficients $ax_n + by_n = r_n$ in a single forward pass.',
        isKeyManipulation: true,
        tag: 'bezout',
        chips: [{ text: '$6 = 132(12378) - 535(3054)$', tone: 'green', tag: 'bezout' }],
      },
    ],
    takeaway:
      'Each step $a = qb + r$ preserves $\\gcd(a, b)$ while shrinking the pair; tracking the three-column Extended Euclidean table computes Bézout coefficients $ax + by = d$ cleanly.',
    pitfall:
      'Taking the last quotient $q_n$ or the final zero remainder instead of the last nonzero remainder $r_n$, or dropping a minus sign during back-substitution. Always check your final pair $(x, y)$ directly in $ax + by = r_n$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.7' },
      { kind: 'requires', target: '1/lem-1.9' },
    ],
  },
  {
    id: 'thm-1.11',
    chapter: 1,
    badge: 'Thm 1.11',
    title: 'Scaling Law and LCM–GCD Identity',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §2.3–2.4',
    priority: 'both',
    page: 16,
    statement:
      '(a) Scaling Law: For integers $a, b$ not both zero and any nonzero integer $k$, $\\gcd(ka, kb) = |k|\\gcd(a, b)$. (b) LCM–GCD Identity: For positive integers $a, b$, $\\gcd(a, b)\\cdot\\operatorname{lcm}(a, b) = ab$.',
    keyIdea:
      'Normalize once with $d = \\gcd(a, b)$ and coprime quotients $a\' = a/d,\\; b\' = b/d$ (Thm 1.8(b)): this single setup proves both $\\gcd(ka, kb) = |k|d$ and that $L = ab/d = a b\'$ divides every positive common multiple.',
    steps: [
      {
        label: '1. Scaling law via sign invariance and coprime quotients',
        math: [
          'd = \\gcd(a, b),\\; a\' = \\frac{a}{d},\\; b\' = \\frac{b}{d} \\;(\\gcd(a\', b\') = 1), \\qquad d_k = \\gcd(|k|a, |k|b)',
          '|k|d \\mid d_k \\;\\text{ and }\\; \\frac{d_k}{|k|d} \\mid a\', b\' \\implies \\frac{d_k}{|k|d} = 1 \\implies \\gcd(ka, kb) = |k|\\gcd(a, b)',
        ],
        note: 'By sign invariance (Def 1.6), $\\gcd(ka, kb) = \\gcd(|k|a, |k|b)$. Setting $d = \\gcd(a, b)$ and $a\' = a/d, b\' = b/d$ gives $\\gcd(a\', b\') = 1$ (Thm 1.8(b)). Since $|k|d$ divides both $|k|a$ and $|k|b$, $d_k / (|k|d)$ is a positive common divisor of $a\'$ and $b\'$, forcing $d_k = |k|d$.',
        tag: 'scale-law',
        chips: [{ text: '$\\gcd(ka,kb) = |k|\\gcd(a,b)$', tone: 'blue', tag: 'scale-law' }],
      },
      {
        label: '2. Candidate common multiple L = ab/d',
        math: ['d = \\gcd(a,b), \\quad a\' = \\frac{a}{d},\\; b\' = \\frac{b}{d} \\quad (\\gcd(a\', b\') = 1)', 'L = \\frac{ab}{d} = a b\' = b a\''],
        note: 'Reusing $a\' = a/d$ and $b\' = b/d$ with $\\gcd(a\', b\') = 1$, the integer $L = ab/d = a b\' = b a\'$ is a positive common multiple of both $a$ and $b$.',
        isKeyManipulation: true,
        tag: 'lcm-param',
        chips: [{ text: '$L = ab/d = a b\' = b a\'$', tone: 'gold', tag: 'lcm-param' }],
      },
      {
        label: '3. Showing L divides every positive common multiple M',
        math: [
          'a \\mid M,\\; b \\mid M \\implies a\'\\!\\left(\\frac{M}{a}\\right) = b\'\\!\\left(\\frac{M}{b}\\right) \\implies b\' \\mid a\'\\!\\left(\\frac{M}{a}\\right)',
          '\\gcd(a\', b\') = 1 \\xrightarrow{\\text{Euclid}} b\' \\mid \\frac{M}{a} \\implies L = a b\' \\mid M \\implies \\operatorname{lcm}(a, b) = L = \\frac{ab}{d}',
        ],
        note: 'If $M$ is any positive common multiple of $a$ and $b$, dividing $a(M/a) = b(M/b)$ by $d$ gives $a\'(M/a) = b\'(M/b)$. Since $\\gcd(a\', b\') = 1$, Euclid’s Lemma (Thm 1.8(d)) yields $b\' \\mid (M/a)$, so $L = a b\' \\mid M$ and hence $L \\le M$, proving $\\operatorname{lcm}(a, b) = L = ab/d$.',
        tag: 'lcm-fin',
        chips: [{ text: '$\\gcd(a,b)\\operatorname{lcm}(a,b) = ab$', tone: 'green', tag: 'lcm-fin' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Prime-factorization proof',
        summary:
          'Using unique prime factorization (Chapter 2, Thm 2.7), express $\\gcd$ as coordinatewise $\\min$ and $\\operatorname{lcm}$ as $\\max$, and apply $\\min + \\max = \\text{sum}$ at every prime.',
        steps: [
          {
            label: '1. Prime-exponent representation of a, b, and |k|',
            math: [
              'a = \\prod_{p} p^{\\alpha_p}, \\qquad b = \\prod_{p} p^{\\beta_p}, \\qquad |k| = \\prod_{p} p^{\\kappa_p} \\quad (\\alpha_p, \\beta_p, \\kappa_p \\in \\mathbb{Z}_{\\ge 0})',
            ],
            note: 'Using the Fundamental Theorem of Arithmetic (developed formally in Chapter 2, Thm 2.7), represent positive integers $a$, $b$, and $|k|$ by their prime-exponent vectors $(\\alpha_p)$, $(\\beta_p)$, and $(\\kappa_p)$ (for Part (a), sign invariance replaces $a, b$ by $|a|, |b|$, and if $b = 0$ then $\\gcd(ka, 0) = |k||a|$ directly).',
            tag: 'lcm-alt-exp',
            chips: [{ text: '$a = \\prod p^{\\alpha_p},\\; b = \\prod p^{\\beta_p}$', tone: 'blue', tag: 'lcm-alt-exp' }],
          },
          {
            label: '2. Coordinatewise formulas for scaling, gcd, and lcm',
            math: [
              'v_p(\\gcd(a, b)) = \\min(\\alpha_p, \\beta_p), \\qquad v_p(\\operatorname{lcm}(a, b)) = \\max(\\alpha_p, \\beta_p)',
              '\\min(\\kappa_p + \\alpha_p,\\; \\kappa_p + \\beta_p) = \\kappa_p + \\min(\\alpha_p, \\beta_p) \\implies \\gcd(ka, kb) = |k|\\gcd(a, b)',
            ],
            note: 'A prime power $p^e$ divides both $a$ and $b$ if and only if $e \\le \\min(\\alpha_p, \\beta_p)$, and it is a common multiple if and only if $e \\ge \\max(\\alpha_p, \\beta_p)$. Adding $\\kappa_p$ to both exponents shifts their minimum by $\\kappa_p$, proving the scaling law at every prime.',
            isKeyManipulation: true,
            tag: 'lcm-alt-coord',
            chips: [{ text: '$\\gcd = \\min,\\; \\operatorname{lcm} = \\max$', tone: 'gold', tag: 'lcm-alt-coord' }],
          },
          {
            label: '3. Applying min + max = sum at each prime',
            math: [
              '\\min(\\alpha_p, \\beta_p) + \\max(\\alpha_p, \\beta_p) = \\alpha_p + \\beta_p \\quad (\\forall\\, p \\text{ prime})',
              '\\gcd(a, b)\\cdot\\operatorname{lcm}(a, b) = \\prod_{p} p^{\\min(\\alpha_p, \\beta_p) + \\max(\\alpha_p, \\beta_p)} = \\prod_{p} p^{\\alpha_p + \\beta_p} = ab',
            ],
            note: 'For any two nonnegative integers $\\alpha_p, \\beta_p$, we have $\\min(\\alpha_p, \\beta_p) + \\max(\\alpha_p, \\beta_p) = \\alpha_p + \\beta_p$. Multiplying $p^{\\min(\\alpha_p, \\beta_p) + \\max(\\alpha_p, \\beta_p)} = p^{\\alpha_p + \\beta_p}$ over all primes gives $\\gcd(a, b)\\operatorname{lcm}(a, b) = ab$.',
            tag: 'lcm-alt-venn',
            chips: [{ text: '$\\min(\\alpha_p, \\beta_p) + \\max(\\alpha_p, \\beta_p) = \\alpha_p + \\beta_p$', tone: 'green', tag: 'lcm-alt-venn' }],
          },
        ],
      },
    ],
    takeaway:
      'Writing $a = du, b = dv$ with $\\gcd(u, v) = 1$ converts $\\gcd(a, b) = d$ and $\\operatorname{lcm}(a, b) = duv$ into simple polynomial expressions in three variables.',
    pitfall:
      'The identity $\\gcd\\cdot\\operatorname{lcm} = ab$ does not extend to three integers: for $(2, 2, 2)$, we have $\\gcd(2, 2, 2)\\cdot\\operatorname{lcm}(2, 2, 2) = 2\\cdot 2 = 4 \\neq 8$.',
    relations: [{ kind: 'requires', target: '1/thm-1.8' }],
  },
  {
    id: 'thm-1.12',
    chapter: 1,
    badge: 'Thm 1.12',
    title: 'General Solution of ax + by = c',
    kind: 'Thm',
    stage: 'L1',
    mode: 'live',
    liveModuleId: 'linear-diophantine',
    source: 'Burton §2.5',
    priority: 'essential',
    page: 17,
    bookFigure: 'Fig 1.2 · Lattice Line 3x + 5y = 43',
    statement:
      'Let $a, b, c \\in \\mathbb{Z}$ with $a, b$ not both zero and $d = \\gcd(a, b)$. (a) $ax + by = c$ has integer solutions iff $d \\mid c$. (b) Given one particular solution $(x_0, y_0)$, all integer solutions are $(x, y) = (x_0 + \\frac{b}{d}t,\\, y_0 - \\frac{a}{d}t)$ for $t \\in \\mathbb{Z}$. (c) If $a, b > 0$, $d \\mid c$, and $c \\ge 0$ with reduced coefficients $A = a/d,\\; B = b/d,\\; C = c/d$, the number of nonnegative integer solutions satisfies $N_{\\ge 0}(a,b;c) \\in \\{\\lfloor C/(AB) \\rfloor,\\; \\lfloor C/(AB) \\rfloor + 1\\}$.',
    keyIdea:
      'Subtract a particular solution $ax_0 + by_0 = c$ from $ax + by = c$, divide through by $d = \\gcd(a, b)$ so the reduced coefficients $(A, B)$ are coprime, and apply Euclid’s Lemma to parametrize all integer solutions.',
    steps: [
      {
        label: '1. Solvability criterion',
        whyMove: 'Bézout (Thm 1.7(c)) already told us the set of all values of $ax + by$ is $d\\mathbb{Z}$; here we verify both directions explicitly.',
        lines: [
          {
            math: 'ax + by = c \\implies d \\mid \\underbrace{(ax + by)}_{\\text{LHS}} \\implies d \\mid \\underbrace{c}_{\\text{RHS}}',
            reason: 'Necessity: $d = \\gcd(a, b)$ divides $a$ and $b$, so by Thm 1.5(g) $d$ divides $c$.',
          },
          {
            math: 'd \\mid c \\implies C = \\frac{c}{d} \\in \\mathbb{Z}; \\qquad ax_1 + by_1 = d \\xrightarrow{\\times C} a(C x_1) + b(C y_1) = c',
            reason: 'Sufficiency: scale a Bézout pair $(x_1, y_1)$ (Thm 1.7) by the integer $C = c/d$ to build $(x_0, y_0) = (C x_1, C y_1)$.',
            highlight: true,
          },
        ],
        math: ['d = \\gcd(a,b) = ax_1 + by_1, \\quad C = \\frac{c}{d} \\in \\mathbb{Z} \\implies a(C x_1) + b(C y_1) = c'],
        note: 'Thus $ax + by = c$ has at least one integer solution if and only if $d = \\gcd(a, b)$ divides $c$. Always test $d \\mid c$ before computing anything.',
        tag: 'line',
        chips: [{ text: '$d \\mid c \\iff \\text{solvable}$', tone: 'blue', tag: 'line' }],
      },
      {
        label: '2. Parametrizing all integer solutions',
        whyMove: 'Subtract the known solution $ax_0 + by_0 = c$ from $ax + by = c$ to cancel $c$, then divide by $d$ so Euclid’s Lemma applies.',
        lines: [
          {
            math: '(ax + by) - (ax_0 + by_0) = c - c = 0 \\implies a(x - x_0) = -b(y - y_0)',
            reason: 'Canceling $c$ turns the equation into a homogeneous equality.',
          },
          {
            math: 'A = \\frac{a}{d},\\; B = \\frac{b}{d} \\implies A(x - x_0) = -B(y - y_0) \\quad (\\gcd(A, B) = 1)',
            reason: 'Divide by $d > 0$; Thm 1.8(b) guarantees $A$ and $B$ are coprime.',
          },
          {
            math: 'B \\mid A(x - x_0) \\;\\land\\; \\gcd(A, B) = 1 \\xrightarrow{\\text{Thm 1.8(d)}} B \\mid (x - x_0) \\implies x = x_0 + Bt',
            reason: 'When $a, b \\neq 0$, Euclid’s Lemma forces $x - x_0 = Bt$ ($t \\in \\mathbb{Z}$); substituting gives $y = y_0 - At$.',
            highlight: true,
          },
          {
            math: 'a(x_0 + Bt) + b(y_0 - At) = (ax_0 + by_0) + (aB - bA)t = c + (dAB - dBA)t = c',
            reason: 'Direct check confirms every $t \\in \\mathbb{Z}$ works (and if $a = 0$ or $b = 0$, one coordinate stays fixed while the other runs freely over $\\mathbb{Z}$).',
          },
        ],
        math: [
          'a(x - x_0) = -b(y - y_0) \\xrightarrow{\\div d} A(x - x_0) = -B(y - y_0),\\quad \\gcd(A, B) = 1',
          'x = x_0 + Bt, \\qquad y = y_0 - At \\qquad (t \\in \\mathbb{Z})',
          'a(x_0 + Bt) + b(y_0 - At) = (ax_0 + by_0) + (aB - bA)t = c',
        ],
        note: 'Starting from any particular solution $(x_0, y_0)$, every integer solution is reached by stepping along the primitive vector $(b/d, -a/d)$ for $t \\in \\mathbb{Z}$.',
        isKeyManipulation: true,
        tag: 'step',
        chips: [
          { text: 'Base $(x_0, y_0)$', tone: 'blue', tag: 'base' },
          { text: '$x = x_0 + \\frac{b}{d}t,\\; y = y_0 - \\frac{a}{d}t$', tone: 'gold', tag: 'step' },
        ],
      },
      {
        label: '3. Restricting to the nonnegative quadrant',
        whyMove: 'Translate $x \\ge 0$ and $y \\ge 0$ directly into lower and upper bounds on the single integer parameter $t$.',
        lines: [
          {
            math: 'x_0 + Bt \\ge 0 \\iff t \\ge -\\frac{x_0}{B}; \\qquad y_0 - At \\ge 0 \\iff t \\le \\frac{y_0}{A}',
            reason: 'Because $A, B > 0$, dividing preserves both inequalities.',
          },
          {
            math: '3x + 5y = 43:\\; (x_0, y_0) = (1, 8) \\implies -\\frac{1}{5} \\le t \\le \\frac{8}{3} \\implies t \\in \\{0, 1, 2\\}',
            reason: 'The three integer values $t = 0, 1, 2$ give $(1, 8), (6, 5), (11, 2)$.',
            highlight: true,
          },
        ],
        math: [
          'x \\ge 0 \\;\\land\\; y \\ge 0 \\iff -\\frac{x_0}{B} \\le t \\le \\frac{y_0}{A}',
          '3x + 5y = 43:\\quad (x_0, y_0) = (1, 8) \\implies -\\frac{1}{5} \\le t \\le \\frac{8}{3} \\implies t \\in \\{0, 1, 2\\}',
        ],
        note: 'Requiring both coordinates to be nonnegative confines $t$ to the closed interval $[-x_0/B,\\; y_0/A]$, turning the problem into counting integers inside one interval.',
        tag: 'nonneg',
        chips: [
          { text: '$x \\ge 0,\\; y \\ge 0$', tone: 'blue', tag: 'quad' },
          { text: '$3x+5y=43 \\to t \\in \\{0,1,2\\}$', tone: 'green', tag: 'nonneg' },
        ],
      },
      {
        label: '4. Interval length and solution count',
        lines: [
          {
            math: '\\text{Length} = \\frac{y_0}{A} - \\left(-\\frac{x_0}{B}\\right) = \\frac{Ax_0 + By_0}{AB} = \\frac{C}{AB}',
            reason: 'Since $Ax_0 + By_0 = C = c/d$, the interval width is independent of the choice of $(x_0, y_0)$.',
            highlight: true,
          },
          {
            math: '[\\alpha, \\beta] \\text{ of length } \\beta - \\alpha = \\frac{C}{AB} \\ge 0 \\implies \\#([\\alpha, \\beta] \\cap \\mathbb{Z}) \\in \\left\\{\\left\\lfloor \\frac{C}{AB} \\right\\rfloor,\\; \\left\\lfloor \\frac{C}{AB} \\right\\rfloor + 1\\right\\}',
            reason: 'Since $\\beta - \\alpha - 1 < \\lfloor \\beta \\rfloor - \\lceil \\alpha \\rceil + 1 \\le \\beta - \\alpha + 1$, any closed interval of length $L = C/(AB)$ holds $\\lfloor L \\rfloor$ or $\\lfloor L \\rfloor + 1$ integers (on $3x + 5y = 43$, $L = 43/15 \\approx 2.87$ gives $3$).',
          },
        ],
        math: [
          '\\text{Length} = \\frac{y_0}{A} + \\frac{x_0}{B} = \\frac{Ax_0 + By_0}{AB} = \\frac{C}{AB}',
          'N_{\\ge 0}(a, b; c) \\in \\left\\{\\left\\lfloor \\frac{C}{AB} \\right\\rfloor,\\; \\left\\lfloor \\frac{C}{AB} \\right\\rfloor + 1\\right\\} \\quad (43/15 \\approx 2.87 \\Rightarrow 3\\text{ solns})',
        ],
        note: 'Any closed real interval $[\\alpha, \\beta]$ of length $\\beta - \\alpha = C/(AB)$ contains $\\lfloor \\beta \\rfloor - \\lceil \\alpha \\rceil + 1$ integers, which always equals either $\\lfloor C/(AB) \\rfloor$ or $\\lfloor C/(AB) \\rfloor + 1$ depending on its fractional endpoints.',
        isKeyManipulation: true,
        tag: 'count',
        chips: [{ text: 'Length $= C/(AB)$', tone: 'violet', tag: 'count' }],
      },
    ],
    takeaway:
      'Integer solutions to $ax + by = c$ move along the line by the primitive step vector $(b/d, -a/d)$, and when $a, b > 0$ and $c \\ge 0$, the nonnegative solution count is always $\\lfloor C/(AB) \\rfloor$ or $\\lfloor C/(AB) \\rfloor + 1$.',
    pitfall:
      'The interval-length count requires $c \\ge 0$. When $a, b > 0$ and $c < 0$, there are $0$ nonnegative solutions even though $\\lfloor C/(AB) \\rfloor < 0$.\n\nAlso remember to divide the step vector by $d = \\gcd(a, b)$: on $6x + 9y = 15$ starting from $(1, 1)$, stepping by $(9, -6)$ instead of $(3, -2)$ misses valid solutions such as $(4, -1)$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.7' },
      { kind: 'requires', target: '1/thm-1.10' },
    ],
  },
  {
    id: 'thm-1.13',
    chapter: 1,
    badge: 'Thm 1.13',
    title: 'Two-Coin Frobenius Theorem and Symmetry Law',
    kind: 'Thm',
    stage: 'L2',
    mode: 'live',
    liveModuleId: 'frobenius-lanes',
    source: 'Burton §2.5 / MONT',
    priority: 'essential',
    page: 19,
    bookFigure: 'Fig 1.3 · Frobenius (4, 7) Residue Lanes',
    statement:
      'Let $a, b \\ge 2$ be integers with $\\gcd(a, b) = 1$ (if $a = 1$ or $b = 1$, every $n \\ge 0$ is already representable), and call $n \\in \\mathbb{Z}_{\\ge 0}$ representable if $n = ax + by$ for some $x, y \\in \\mathbb{Z}_{\\ge 0}$. Set $g = ab - a - b$. Then: (a) Symmetry Law: For every integer $n$ with $0 \\le n \\le g$, exactly one of $n$ and $g - n$ is representable. (b) Frobenius Number: $g = ab - a - b$ is the largest non-representable integer, and every $n > g$ is representable. (c) Count of Non-Representables: Exactly $\\frac{(a-1)(b-1)}{2}$ nonnegative integers are non-representable.',
    keyIdea:
      'Translate any integer solution of $ax + by = n$ into the unique solution with $0 \\le x \\le b - 1$; representability reduces to the sign of $y$, and $n \\mapsto g - n$ negates that sign inside the same strip.',
    whyItWorks:
      'Because shifting any solution $(x_0, y_0)$ by $(bt, -at)$ changes $x$ by multiples of $b$, every integer $n$ has a unique solution with $0 \\le x \\le b - 1$, and minimizing $x \\ge 0$ maximizes $y = (n - ax)/b$. Thus $n$ is representable iff $y \\ge 0$, and reflecting $n$ to $g - n$ maps $x$ to $b - 1 - x$ while sending $y$ to $-1 - y$.',
    steps: [
      {
        label: '1. Choosing a canonical representative',
        whyMove: 'Among all integer solutions $(x_0 + bt,\\; y_0 - at)$ to $ax + by = n$, pick the one with the smallest nonnegative $x$, because making $x$ as small as possible makes $y$ as large as possible.',
        lines: [
          {
            math: 'ax_0 + by_0 = n; \\qquad x_0 = bq + r \\; (0 \\le r \\le b - 1)',
            reason: 'Thm 1.12 gives one integer solution (since $\\gcd(a, b) = 1$), and Thm 1.3 divides $x_0$ by $b$.',
          },
          {
            math: '(x, y) := (r,\\; y_0 + aq) \\implies ax + by = a(x_0 - bq) + b(y_0 + aq) = n',
            reason: 'This solution satisfies $0 \\le x \\le b - 1$; all solutions are $(x + bt,\\; y - at)$ by Thm 1.12.',
          },
          {
            math: 't \\le -1 \\Rightarrow x + bt < 0; \\qquad t \\ge 1 \\Rightarrow y - at < y',
            reason: 'So $(x, y)$ uniquely maximizes $y$ among all solutions with nonnegative $x$: $n$ is representable $\\iff y \\ge 0$.',
            highlight: true,
          },
        ],
        math: [
          'x_0 = bq + r \\;\\;(0 \\le r \\le b - 1) \\implies n = a(bq + r) + by_0 = ar + b(y_0 + aq)',
          '(x, y) := (r,\\; y_0 + aq) \\implies \\text{all solutions are } (x + bt,\\; y - at),\\; t \\in \\mathbb{Z}',
        ],
        note: 'Reducing $x$ into the strip $0 \\le x \\le b - 1$ turns the two-variable representability question into a single sign test: $n$ is representable if and only if its canonical $y$ satisfies $y \\ge 0$.',
        isKeyManipulation: true,
        tag: 'lanes',
        chips: [{ text: '$0 \\le x \\le b-1 \\Rightarrow y \\ge 0$', tone: 'blue', tag: 'lanes' }],
      },
      {
        label: '2. Proving g = ab - a - b is the threshold',
        lines: [
          {
            math: 'g = ab - a - b = a(b - 1) + b(-1) \\implies (x, y) = (b - 1,\\; -1) \\; (y < 0)',
            reason: 'Because $0 \\le b - 1 \\le b - 1$, this is the canonical pair for $g$; since $y = -1 < 0$, $g$ is not representable.',
            highlight: true,
          },
          {
            math: 'n > ab - a - b \\implies by = n - ax > (ab - a - b) - a(b - 1) = -b \\implies y > -1',
            reason: 'Since $x \\le b - 1$, $n - ax$ strictly exceeds $-b$; dividing by $b > 0$ forces $y > -1$.',
          },
          {
            math: 'y \\in \\mathbb{Z} \\;\\land\\; y > -1 \\implies y \\ge 0 \\implies n \\text{ is representable}',
            reason: 'The smallest integer strictly greater than $-1$ is $0$.',
          },
        ],
        math: [
          'ab - a - b = a(b - 1) + b(-1) \\implies y = -1 < 0 \\quad (\\text{impossible})',
          'n > ab - a - b \\implies by = n - ax > (ab - a - b) - a(b - 1) = -b \\implies y \\ge 0',
        ],
        note: 'Thus $g = ab - a - b$ is unreachable, while every integer $n > g$ forces $y \\ge 0$ and is representable, proving part (b).',
        isKeyManipulation: true,
        tag: 'reach',
        chips: [{ text: '$g(a,b) = ab - a - b$', tone: 'red', tag: 'reach' }],
      },
      {
        label: '3. Pairing n with g - n',
        whyMove: 'Subtract $n = ax + by$ from $g = a(b - 1) + b(-1)$ and notice the new $x$-coordinate stays right inside $[0, b - 1]$.',
        lines: [
          {
            math: 'g - n = \\bigl(a(b - 1) + b(-1)\\bigr) - (ax + by) = a(b - 1 - x) + b(-1 - y)',
            reason: 'Group the $a$-terms and $b$-terms.',
          },
          {
            math: '0 \\le x \\le b - 1 \\implies 0 \\le b - 1 - x \\le b - 1',
            reason: 'So $(b - 1 - x,\\; -1 - y)$ is automatically the canonical pair for $g - n$.',
          },
          {
            math: 'y \\ge 0 \\iff -1 - y \\le -1 < 0',
            reason: 'Exactly one of $y$ and $-1 - y$ is nonnegative, so exactly one of $n$ and $g - n$ is representable.',
            highlight: true,
          },
        ],
        math: [
          'g - n = (ab - a - b) - (ax + by) = a\\underbrace{(b - 1 - x)}_{\\in [0, b-1]} + b(-1 - y)',
          'y \\ge 0 \\iff -1 - y \\le -1 < 0',
        ],
        note: 'Reflecting across $g$ mirrors $[0, g]$ onto itself while flipping the sign of the canonical $y$-coordinate, proving the Symmetry Law (a).',
        isKeyManipulation: true,
        tag: 'mirror',
        chips: [{ text: '$n \\leftrightarrow g - n$', tone: 'violet', tag: 'mirror' }],
      },
      {
        label: '4. Counting non-representable integers',
        lines: [
          {
            math: '\\#\\{0, 1, \\dots, g\\} = g + 1 = ab - a - b + 1 = (a - 1)(b - 1)',
            reason: 'Count all integers in $[0, g]$ (including $0$); since $\\gcd(a, b) = 1$, at least one of $a, b$ is odd, making $g + 1 = (a - 1)(b - 1)$ even and $g$ odd, so $n \\neq g - n$ for every $n$.',
          },
          {
            math: '\\#\\{\\text{non-representable}\\} = \\frac{g + 1}{2} = \\frac{(a - 1)(b - 1)}{2}',
            reason: 'By Step 3, each mirror pair $\\{n, g - n\\}$ has exactly one unreachable integer.',
            highlight: true,
          },
          {
            math: '(a, b) = (4, 7) \\implies g = 28 - 4 - 7 = 17, \\qquad \\#\\text{gaps} = \\frac{3 \\cdot 6}{2} = 9',
            reason: 'Check: the $9$ gaps for $(4, 7)$ are $\\{1, 2, 3, 5, 6, 9, 10, 13, 17\\}$.',
          },
        ],
        math: [
          '\\#\\{\\text{non-representable}\\} = \\frac{g + 1}{2} = \\frac{(a - 1)(b - 1)}{2}',
          '(a, b) = (4, 7) \\implies g = 17, \\quad \\#\\{\\text{gaps}\\} = \\frac{3 \\cdot 6}{2} = 9',
        ],
        note: 'Because $g$ is always odd under coprimality, the reflection has no fixed point and splits $[0, g]$ into $\\frac{1}{2}(a - 1)(b - 1)$ pairs.',
        tag: 'gap',
        chips: [{ text: '$\\#\\text{gaps} = \\frac{(a-1)(b-1)}{2}$', tone: 'green', tag: 'gap' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Remainder-Lane Counting by Division by b (Fig 1.3 View)',
        summary:
          'Partition $\\mathbb{Z}_{\\ge 0}$ into the $b$ lanes by remainder upon division by $b$, locate the smallest representable entry $ra$ in each lane, and count the gaps below it directly.',
        steps: [
          {
            label: '1. Find the least representable entry in each remainder lane',
            lines: [
              {
                math: '0 \\le r_1 < r_2 \\le b - 1:\\; b \\mid (r_2 a - r_1 a) \\xrightarrow{\\text{Thm 1.8(d)}} b \\mid (r_2 - r_1) \\; (\\bot)',
                reason: 'Because $\\gcd(a, b) = 1$, the $b$ numbers $0, a, 2a, \\dots, (b - 1)a$ leave all $b$ distinct remainders upon division by $b$.',
              },
              {
                math: '\\text{Lane of } ra:\\; \\{ra + kb : k \\ge 0\\} \\text{ are representable; } ra - b,\\; ra - 2b,\\; \\dots \\text{ are not}',
                reason: 'If $ax + by$ lies in lane $ra$ ($x, y \\ge 0$), then $b \\mid a(x - r) \\Rightarrow b \\mid (x - r)$: either $x = r$ (so $ax + by \\ge ra$) or $x \\ge b$ (so $ax + by \\ge ab > ra$).',
                highlight: true,
              },
            ],
            math: [
              '\\{0,\\; a,\\; 2a,\\; \\dots,\\; (b - 1)a\\} \\text{ hits every remainder on division by } b \\text{ once } (\\gcd(a, b) = 1)',
              '\\min\\{\\text{representable } n \\text{ in the lane of } ra\\} = ra \\qquad (0 \\le r \\le b - 1)',
            ],
            note: 'Every representable integer $ax + by$ has the same remainder upon division by $b$ as $ax$, and adding $b$ corresponds to increasing $y$ by $1$.\n\nBecause $\\gcd(a, b) = 1$, the multiples $0, a, 2a, \\dots, (b - 1)a$ cover all $b$ remainder lanes. Any representable $ax + by$ in lane $ra$ satisfies $b \\mid (x - r)$, so either $x = r$ (giving $ax + by \\ge ra$) or $x \\ge b$ (giving $ax + by \\ge ab > ra$), making $ra$ the lane minimum.',
            isKeyManipulation: true,
            tag: 'lanes',
            chips: [{ text: 'Lane minimum $= ra$', tone: 'blue', tag: 'lanes' }],
          },
          {
            label: '2. Read off the largest non-representable integer',
            lines: [
              {
                math: '\\max\\{\\text{non-representable in lane } r\\} = ra - b \\qquad (1 \\le r \\le b - 1)',
                reason: 'In lane $r = 0$, $0$ is already representable (zero gaps); for $r \\ge 1$, stepping once below $ra$ gives $ra - b$.',
              },
              {
                math: 'g(a, b) = \\max_{1 \\le r \\le b - 1} (ra - b) = (b - 1)a - b = ab - a - b',
                reason: 'The maximum occurs in the highest lane $r = b - 1$.',
                highlight: true,
              },
            ],
            math: [
              '\\max\\{\\text{non-representable in lane } r\\} = ra - b \\qquad (1 \\le r \\le b - 1)',
              'g(a, b) = \\max_{1 \\le r \\le b - 1} (ra - b) = (b - 1)a - b = ab - a - b',
            ],
            note: 'In the remainder lane of $ra$, every entry $ra + kb$ ($k \\ge 0$) is representable and every nonnegative entry strictly below $ra$ is not. The largest missing entry in lane $r \\ge 1$ is therefore $ra - b$, achieving its maximum at $r = b - 1$, yielding $g = ab - a - b$.',
            isKeyManipulation: true,
            tag: 'gap',
            chips: [{ text: '$\\max(ra - b) = ab - a - b$', tone: 'gold', tag: 'gap' }],
          },
          {
            label: '3. Sum the gaps across all lanes by pairing r with b − r',
            lines: [
              {
                math: '\\#\\{\\text{gaps in lane } r\\} = \\left\\lfloor \\frac{ra}{b} \\right\\rfloor \\qquad (1 \\le r \\le b - 1)',
                reason: 'The nonnegative numbers $ra - kb \\ge 0$ with $k \\ge 1$ satisfy $1 \\le k \\le \\lfloor ra/b \\rfloor$.',
              },
              {
                math: '\\frac{ra}{b} \\notin \\mathbb{Z} \\implies \\left\\lfloor \\frac{ra}{b} \\right\\rfloor + \\left\\lfloor \\frac{(b - r)a}{b} \\right\\rfloor = a - 1',
                reason: 'Because $\\gcd(a, b) = 1$, $b \\nmid ra$, so $\\lfloor u \\rfloor + \\lfloor a - u \\rfloor = a - 1$.',
              },
              {
                math: '\\#\\{\\text{all gaps}\\} = \\sum_{r=1}^{b-1} \\left\\lfloor \\frac{ra}{b} \\right\\rfloor = \\frac{(a - 1)(b - 1)}{2}',
                reason: 'Pairing $r$ with $b - r$ sums $2 \\cdot (\\#\\text{gaps}) = (b - 1)(a - 1)$ (connects to Chapter 7, Lem 7.6).',
                highlight: true,
              },
            ],
            math: [
              '\\#\\{\\text{gaps in lane } r\\} = \\left\\lfloor \\frac{ra}{b} \\right\\rfloor, \\qquad \\left\\lfloor \\frac{ra}{b} \\right\\rfloor + \\left\\lfloor \\frac{(b - r)a}{b} \\right\\rfloor = a - 1 \\quad (1 \\le r \\le b - 1)',
              '\\#\\{\\text{all gaps}\\} = \\sum_{r=1}^{b-1} \\left\\lfloor \\frac{ra}{b} \\right\\rfloor = \\frac{(a - 1)(b - 1)}{2}',
            ],
            note: 'The nonnegative integers strictly below $ra$ in lane $r$ are $ra - b, ra - 2b, \\dots$, giving $\\lfloor ra / b \\rfloor$ gaps in lane $r$.\n\nBecause $\\gcd(a, b) = 1$, $ra/b$ is never an integer for $1 \\le r \\le b - 1$. Pairing term $r$ with $b - r$ sums to $a - 1$ (connecting to Chapter 7, Lem 7.6) and yields $\\frac{1}{2}(a - 1)(b - 1)$ total gaps.',
            tag: 'mirror',
            chips: [{ text: '$\\sum_{r=1}^{b-1} \\lfloor ra/b \\rfloor = \\frac{(a-1)(b-1)}{2}$', tone: 'green', tag: 'mirror' }],
          },
        ],
      },
    ],
    takeaway:
      'The involution $n \\leftrightarrow (ab - a - b) - n$ proves both the Frobenius threshold $ab - a - b$ and the exact gap count $\\frac{1}{2}(a - 1)(b - 1)$ at once.',
    pitfall:
      'Remember both hypotheses: if $\\gcd(a, b) = d > 1$, then infinitely many integers (every non-multiple of $d$) are non-representable; and requiring strictly positive $x, y \\ge 1$ instead of $x, y \\ge 0$ shifts the largest unreachable integer up by $a + b$ to $ab$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.12' },
      { kind: 'appliesTo', target: '1/we-1.26' },
    ],
  },
  {
    id: 'thm-1.15',
    chapter: 1,
    badge: 'Thm 1.15',
    title: 'Additive Subgroups (Ideals) of Z Are Always Multiples dZ',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'ideal-ruler',
    source: 'Abstract Algebra / Ch.1',
    priority: 'essential',
    page: 21,
    bookFigure: 'Fig 1.4 · Ideals 6Z + 10Z = 2Z and 6Z ∩ 10Z = 30Z',
    statement:
      'Call a nonempty set $I \\subseteq \\mathbb{Z}$ an additive subgroup (ideal) if it is closed under subtraction ($x, y \\in I \\implies x - y \\in I$). Every ideal $I \\subseteq \\mathbb{Z}$ is simply all multiples of one nonnegative integer: $I = d\\mathbb{Z}$ for a unique $d \\ge 0$. Consequently: (a) for integers $a_1, \\dots, a_k$ not all zero, $a_1\\mathbb{Z} + \\dots + a_k\\mathbb{Z} = \\gcd(a_1,\\dots,a_k)\\mathbb{Z}$, and (b) for nonzero integers $a, b$ (with $\\operatorname{lcm} > 0$), $a\\mathbb{Z} \\cap b\\mathbb{Z} = \\operatorname{lcm}(a, b)\\mathbb{Z}$.',
    keyIdea:
      'Closure under subtraction implies closure under negation, addition, and integer scaling. Taking $d = \\min(I \\cap \\mathbb{Z}_{>0})$ via Well-Ordering forces every element of $I$ to leave remainder $0$ modulo $d$, proving $I = d\\mathbb{Z}$.',
    whyItWorks:
      'Once $I$ contains a smallest positive element $d$, it contains every multiple $qd$. If any element $x \\in I$ were not a multiple of $d$, dividing $x$ by $d$ would yield a remainder $r = x - qd \\in I$ strictly between $0$ and $d$, contradicting the minimality of $d$.',
    steps: [
      {
        label: '1. Closure properties of an additive subgroup',
        whyMove: 'From the single rule "$x, y \\in I \\implies x - y \\in I$", deduce that $I$ automatically contains $0$, negatives, sums, and all integer multiples.',
        lines: [
          {
            math: 'x \\in I \\implies 0 = x - x \\in I \\implies -x = 0 - x \\in I',
            reason: 'Since $I \\neq \\varnothing$, pick any $x \\in I$; subtracting $x$ from itself puts $0$ in $I$, then $0 - x$ puts $-x$ in $I$.',
          },
          {
            math: 'x, y \\in I \\implies x + y = x - (-y) \\in I \\implies d \\in I \\Rightarrow d\\mathbb{Z} \\subseteq I',
            reason: 'Repeatedly adding $d$ or $-d$ (by induction) places every integer multiple $qd$ inside $I$.',
            highlight: true,
          },
        ],
        math: [
          'x, y \\in I \\implies 0 = x - x \\in I,\\; -x = 0 - x \\in I,\\; x + y = x - (0 - y) \\in I',
          '6\\mathbb{Z} = \\{\\dots, -6, 0, 6, 12, \\dots\\}, \\qquad 10\\mathbb{Z} = \\{\\dots, -10, 0, 10, 20, \\dots\\}',
        ],
        note: 'Closure under subtraction automatically gives $0 \\in I$, negation, addition, and every integer multiple $qd$ of any $d \\in I$, so $d\\mathbb{Z} \\subseteq I$.',
        tag: 'idealA',
        chips: [
          { text: '$d \\in I \\Rightarrow d\\mathbb{Z} \\subseteq I$', tone: 'blue', tag: 'idealA' },
          { text: '$6\\mathbb{Z},\\; 10\\mathbb{Z}$', tone: 'violet', tag: 'idealB' },
        ],
      },
      {
        label: '2. Minimal positive generator via Well-Ordering',
        whyMove: 'Just as in Bézout (Thm 1.7), take the smallest positive element $d \\in I$ and divide any $x \\in I$ by $d$ so the remainder $r$ must be $0$.',
        lines: [
          {
            math: 'I = \\{0\\} \\implies I = 0\\mathbb{Z}; \\qquad I \\neq \\{0\\} \\implies |x| \\in I \\cap \\mathbb{Z}_{>0} \\implies d = \\min(I \\cap \\mathbb{Z}_{>0})',
            reason: 'If $I$ has a nonzero $x$, then $x$ or $-x$ is positive, so Well-Ordering (Def 1.1) gives a least positive element $d$.',
          },
          {
            math: 'x \\in I \\implies x = qd + r \\; (0 \\le r < d) \\implies r = x - qd \\in I',
            reason: 'By Step 1, $qd \\in I$, so subtraction closure puts $r = x - qd$ inside $I$.',
          },
          {
            math: '0 < r < d \\text{ contradicts } d = \\min(I \\cap \\mathbb{Z}_{>0}) \\; (\\bot) \\implies r = 0 \\implies I = d\\mathbb{Z}',
            reason: 'Every $x \\in I$ is a multiple of $d$, giving $I \\subseteq d\\mathbb{Z} \\subseteq I$; uniqueness holds because $d$ is the unique minimum.',
            highlight: true,
          },
        ],
        math: [
          'I = \\{0\\} \\implies I = 0\\mathbb{Z}; \\qquad I \\neq \\{0\\} \\implies I \\cap \\mathbb{Z}_{>0} \\neq \\varnothing \\implies d = \\min(I \\cap \\mathbb{Z}_{>0})',
          'x \\in I \\implies x = qd + r \\; (0 \\le r < d) \\implies r = x - qd \\in I',
          'r \\in I \\text{ with } 0 \\le r < d = \\min(I \\cap \\mathbb{Z}_{>0}) \\implies r = 0 \\implies I = d\\mathbb{Z}',
        ],
        note: 'Well-Ordering forces every nonzero ideal $I$ to equal all multiples of its smallest positive element $d$, while the trivial ideal $\\{0\\}$ equals $0\\mathbb{Z}$.',
        isKeyManipulation: true,
        tag: 'gen',
        chips: [{ text: '$I = d\\mathbb{Z}$', tone: 'gold', tag: 'gen' }],
      },
      {
        label: '3. Sum of ideals and greatest common divisor',
        lines: [
          {
            math: 'I = a_1\\mathbb{Z} + \\dots + a_k\\mathbb{Z} = \\{a_1 x_1 + \\dots + a_k x_k : x_1, \\dots, x_k \\in \\mathbb{Z}\\} = d\\mathbb{Z}',
            reason: 'Closed under subtraction and nonzero (not all $a_1, \\dots, a_k$ equal $0$), so Step 2 gives a unique generator $d > 0$.',
          },
          {
            math: 'a_1, \\dots, a_k \\in d\\mathbb{Z} \\Rightarrow d \\mid a_1, \\dots, a_k; \\qquad c \\mid a_1, \\dots, c \\mid a_k \\implies c \\mid (a_1 x_1 + \\dots + a_k x_k) = d',
            reason: 'Since $d > 0$ divides each $a_i$ and every common divisor $c$ divides $d$ (so $c \\le |c| \\le d$ by Thm 1.5(f)), $d = \\gcd(a_1, \\dots, a_k)$.',
            highlight: true,
          },
        ],
        math: [
          'a_1\\mathbb{Z} + \\dots + a_k\\mathbb{Z} = \\gcd(a_1, \\dots, a_k)\\mathbb{Z}',
          '6\\mathbb{Z} + 10\\mathbb{Z} = 2\\mathbb{Z} \\quad (2 = 6(2) + 10(-1))',
        ],
        note: 'Applying $I = d\\mathbb{Z}$ to $a_1\\mathbb{Z} + \\dots + a_k\\mathbb{Z}$ immediately extends Bézout’s Identity to $k$ integers at once (e.g., $6\\mathbb{Z} + 10\\mathbb{Z} = 2\\mathbb{Z}$).',
        isKeyManipulation: true,
        tag: 'sum',
        chips: [{ text: '$a\\mathbb{Z} + b\\mathbb{Z} = \\gcd(a,b)\\mathbb{Z}$', tone: 'green', tag: 'sum' }],
      },
      {
        label: '4. Intersection of ideals and least common multiple',
        lines: [
          {
            math: 'I = a\\mathbb{Z} \\cap b\\mathbb{Z} = \\{\\text{all common multiples of } a \\text{ and } b\\}',
            reason: 'Closed under subtraction and nonzero since $|ab| > 0$ lies in $I$.',
          },
          {
            math: '\\min(I \\cap \\mathbb{Z}_{>0}) = \\operatorname{lcm}(a, b) \\implies a\\mathbb{Z} \\cap b\\mathbb{Z} = \\operatorname{lcm}(a, b)\\mathbb{Z}',
            reason: 'By Step 2, the smallest positive common multiple generates the entire intersection.',
            highlight: true,
          },
        ],
        math: [
          'a\\mathbb{Z} \\cap b\\mathbb{Z} = \\operatorname{lcm}(a, b)\\mathbb{Z}',
          '6\\mathbb{Z} \\cap 10\\mathbb{Z} = 30\\mathbb{Z} = \\{\\dots, -30, 0, 30, 60, \\dots\\}',
        ],
        note: 'For example, $6\\mathbb{Z} \\cap 10\\mathbb{Z} = 30\\mathbb{Z}$. This proves in one line that $\\operatorname{lcm}(a, b)$ divides every common multiple of $a$ and $b$.',
        tag: 'inter',
        chips: [{ text: '$a\\mathbb{Z} \\cap b\\mathbb{Z} = \\operatorname{lcm}(a,b)\\mathbb{Z}$', tone: 'violet', tag: 'inter' }],
      },
    ],
    takeaway:
      'Recognizing that a subset of $\\mathbb{Z}$ is closed under subtraction reduces it directly to $d\\mathbb{Z}$, a clean observation used in later Chapter 1 exam problems.',
    pitfall:
      'Closure under addition alone is not enough: the additive submonoid $\\{4x + 7y : x, y \\ge 0\\}$ has Frobenius gaps and does not equal $d\\mathbb{Z}$ because it lacks subtraction. Also note the trivial ideal $I = \\{0\\} = 0\\mathbb{Z}$ has no positive generator.',
    relations: [{ kind: 'requires', target: '1/thm-1.7' }],
  },
  {
    id: 'lem-1.16',
    chapter: 1,
    badge: 'Lem 1.16',
    title: 'Basic Properties of Coprimality',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §2.3 / Titu 104',
    priority: 'both',
    page: 22,
    statement:
      'Assume the arguments of every $\\gcd$ below are not both zero. (a) Products & Powers: If $\\gcd(a, c) = \\gcd(b, c) = 1$, then $\\gcd(ab, c) = 1$; if $\\gcd(a, b) = 1$, then $\\gcd(a^m, b^n) = 1$ for all $m, n \\ge 1$. (b) Multiplicativity in One Argument: If $\\gcd(b, c) = 1$, then $\\gcd(a, bc) = \\gcd(a, b)\\cdot\\gcd(a, c)$. (c) Classical Coprime Forms (for $\\gcd(a,b)=1$): $\\gcd(a+b, ab) = 1$, $\\gcd(a+b, a-b) \\in \\{1, 2\\}$, $\\gcd(a+b, a^2-ab+b^2) \\in \\{1, 3\\}$. (d) Coprime-Factor Elimination: If $\\gcd(x, y) = 1$, then $\\gcd(xz, y) = \\gcd(z, y)$.',
    keyIdea:
      'Multiply unit Bézout identities to handle products and powers, apply Euclid’s Lemma on common divisors for elimination and multiplicativity, and rewrite $a^2 - ab + b^2 = (a + b)^2 - 3ab$ for the quadratic form.',
    steps: [
      {
        label: '1. Products and powers of coprime integers (a)',
        math: [
          '(ax_1 + cy_1)(bx_2 + cy_2) = (ab)(x_1x_2) + c(\\cdots) = 1 \\implies \\gcd(ab, c) = 1',
          '\\text{Inductively: } \\gcd(a, b) = 1 \\implies \\gcd(a^m, b^n) = 1',
        ],
        note: 'Multiplying $ax_1 + cy_1 = 1$ and $bx_2 + cy_2 = 1$ expands into $(ab)(x_1 x_2) + c(ax_1 y_2 + bx_2 y_1 + cy_1 y_2) = 1$, proving $\\gcd(ab, c) = 1$ by Thm 1.8(a) without using prime factorization. Repeated application yields $\\gcd(a^m, b^n) = 1$.',
        isKeyManipulation: true,
        tag: 'cop-prod',
        chips: [{ text: '$\\gcd(a^m, b^n) = 1$', tone: 'blue', tag: 'cop-prod' }],
      },
      {
        label: '2. Eliminating coprime factors and multiplicativity (d, b)',
        math: [
          '\\gcd(x, y) = 1 \\implies \\gcd(xz, y) = \\gcd(z, y) \\quad (y, z \\text{ not both } 0)',
          'd = \\gcd(a, b),\\; a\' = \\frac{a}{d},\\; b\' = \\frac{b}{d} \\implies \\gcd(a, bc) = d\\gcd(a\', b\'c) = d\\gcd(a\', c) = \\gcd(a, b)\\gcd(a, c)',
        ],
        note: 'For part (d), suppose $d \\mid xz$ and $d \\mid y$ with $\\gcd(x, y) = 1$. Any common divisor of $d$ and $x$ divides $\\gcd(x, y) = 1$, so $\\gcd(d, x) = 1$. Euclid’s Lemma from Thm 1.8(d) then gives $d \\mid z$, matching the common divisors of $(z, y)$.\n\nFor part (b), set $d = \\gcd(a, b)$, $a\' = a/d$, and $b\' = b/d$ with $\\gcd(a\', b\') = 1$. Scaling by Thm 1.11(a) gives $\\gcd(a, bc) = d \\gcd(a\', b\'c)$, and coprime elimination strips $b\'$ to leave $d \\gcd(a\', c)$.\n\nFinally, since $d \\mid b$ and $\\gcd(b, c) = 1$, we have $\\gcd(d, c) = 1$. Restoring $d$ inside gives $d \\gcd(d a\', c) = \\gcd(a, b)\\gcd(a, c)$.',
        isKeyManipulation: true,
        tag: 'cop-elim',
        chips: [{ text: '$\\gcd(xz, y) = \\gcd(z, y)$', tone: 'gold', tag: 'cop-elim' }],
      },
      {
        label: '3. Standard coprime forms (c)',
        math: [
          'd = \\gcd(a+b, ab) \\implies d \\mid a(a+b)-ab = a^2 \\;\\land\\; d \\mid b^2 \\implies d \\mid \\gcd(a^2,b^2) = 1',
          '\\gcd(a+b, a-b) \\mid (a+b)\\pm(a-b) = 2a, 2b \\implies d \\mid 2',
          'a^2 - ab + b^2 = (a+b)^2 - 3ab \\implies \\gcd(a+b, a^2-ab+b^2) = \\gcd(a+b, 3ab) = \\gcd(a+b, 3) \\in \\{1, 3\\}',
        ],
        note: 'If $d = \\gcd(a + b, ab)$, then $d$ divides $a(a + b) - ab = a^2$ and $b^2$, so $d \\mid \\gcd(a^2, b^2) = 1$ by (a). Writing $a^2 - ab + b^2 = (a + b)^2 - 3ab$ reduces $\\gcd(a + b, a^2 - ab + b^2)$ to $\\gcd(a + b, 3ab)$, and stripping coprime $ab$ via (d) leaves $\\gcd(a + b, 3) \\in \\{1, 3\\}$.',
        isKeyManipulation: true,
        tag: 'cop-forms',
        chips: [
          { text: '$\\gcd(a+b,ab)=1$', tone: 'green', tag: 'cop-forms' },
          { text: '$\\gcd(a+b,a^2-ab+b^2) \\in \\{1,3\\}$', tone: 'violet', tag: 'cop-forms' },
        ],
      },
    ],
    takeaway:
      'Coprime-factor elimination, $\\gcd(xz, y) = \\gcd(z, y)$ whenever $\\gcd(x, y) = 1$, is the key step behind exponential, Fibonacci, and polynomial GCD reductions.',
    pitfall:
      'Multiplicativity $\\gcd(a, bc) = \\gcd(a, b)\\gcd(a, c)$ fails if $\\gcd(b, c) > 1$ (for $a = b = c = 2$, $\\gcd(2, 4) = 2 \\neq 2\\cdot 2$), and you cannot drop $x$ from $\\gcd(xz, y)$ unless $\\gcd(x, y) = 1$.',
    relations: [{ kind: 'requires', target: '1/thm-1.8' }],
  },
  {
    id: 'lem-1.17',
    chapter: 1,
    badge: 'Lem 1.17',
    title: 'Exponential Repunit GCD Identity',
    kind: 'Lem',
    stage: 'L2',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Titu 104 / MONT',
    priority: 'essential',
    page: 23,
    statement:
      'For integers $a > b \\ge 1$ with $\\gcd(a, b) = 1$ and positive integers $m, n$, $\\gcd(a^m - b^m,\\, a^n - b^n) = a^{\\gcd(m,n)} - b^{\\gcd(m,n)}$. In particular (setting $b = 1$), $\\gcd(a^m - 1,\\, a^n - 1) = a^{\\gcd(m,n)} - 1$.',
    keyIdea:
      'Write $m = qn + r$ and decompose $a^{qn+r} - b^{qn+r} = a^r(a^{qn} - b^{qn}) + b^{qn}(a^r - b^r)$. Dropping the multiple of $a^n - b^n$ and stripping the coprime factor $b^{qn}$ transfers the Euclidean Algorithm into the exponents.',
    steps: [
      {
        label: '1. Decomposing the exponent by division',
        math: [
          'm = qn + r \\quad (0 \\le r < n)',
          'a^{qn+r} - b^{qn+r} = a^r(a^{qn} - b^{qn}) + b^{qn}(a^r - b^r)',
        ],
        note: 'Writing $m = qn + r$ with $0 \\le r < n$ and adding and subtracting $a^r b^{qn}$ yields $a^{qn+r} - b^{qn+r} = a^r(a^{qn} - b^{qn}) + b^{qn}(a^r - b^r)$, isolating a multiple of $a^n - b^n$ plus a smaller difference.',
        isKeyManipulation: true,
        tag: 'exp-split',
        chips: [{ text: '$a^r(a^{qn}-b^{qn}) + b^{qn}(a^r-b^r)$', tone: 'gold', tag: 'exp-split' }],
      },
      {
        label: '2. Dropping the multiple and stripping the coprime factor',
        math: [
          '(a^n - b^n) \\mid (a^{qn} - b^{qn}) \\implies \\gcd(a^m - b^m, a^n - b^n) = \\gcd(b^{qn}(a^r - b^r),\\; a^n - b^n)',
          '\\gcd(a, b) = 1 \\implies \\gcd(b, a^n - b^n) = \\gcd(b, a^n) = 1 \\xrightarrow{\\text{Lem 1.16(a)}} \\gcd(b^{qn}, a^n - b^n) = 1',
          '\\xrightarrow{\\text{Lem 1.16(d)}} \\gcd(a^m - b^m, a^n - b^n) = \\gcd(a^r - b^r, a^n - b^n)',
        ],
        note: 'Since $a^n - b^n$ divides $a^{qn} - b^{qn}$, Lemma 1.9 reduces the $\\gcd$ to $\\gcd(b^{qn}(a^r - b^r), a^n - b^n)$. From $\\gcd(a, b) = 1$, we have $\\gcd(b, a^n - b^n) = \\gcd(b, a^n) = 1$, so Lem 1.16(a, d) strips the coprime factor $b^{qn}$ (when $q = 0$, $b^0 = 1$ drops out directly) and leaves $\\gcd(a^r - b^r, a^n - b^n)$.',
        isKeyManipulation: true,
        tag: 'exp-strip',
        chips: [{ text: '$(m, n) \\to (n, r)$', tone: 'blue', tag: 'exp-strip' }],
      },
      {
        label: '3. Descending to gcd(m, n)',
        math: ['\\gcd(a^m - b^m, a^n - b^n) = \\gcd(a^{\\gcd(m,n)} - b^{\\gcd(m,n)},\\; a^0 - b^0) = a^{\\gcd(m,n)} - b^{\\gcd(m,n)}'],
        note: 'Repeating the reduction $(m, n) \\mapsto (n, r)$ executes the Euclidean Algorithm on the exponents until the smaller exponent reaches $0$, where $a^0 - b^0 = 0$ gives $\\gcd(a^{\\gcd(m, n)} - b^{\\gcd(m, n)}, 0) = a^{\\gcd(m, n)} - b^{\\gcd(m, n)}$.',
        tag: 'exp-done',
        chips: [{ text: '$\\gcd(a^m-b^m,a^n-b^n)=a^{\\gcd(m,n)}-b^{\\gcd(m,n)}$', tone: 'green', tag: 'exp-done' }],
      },
    ],
    takeaway:
      'This index-descent identity gives $\\gcd(a^m - b^m, a^n - b^n)$ and $\\gcd(a^m - 1, a^n - 1)$ directly; Chapter 3 (Lem 3.11) specializes it to base-$b$ repunits $R_n^{(b)} = (b^n - 1)/(b - 1)$ by dividing out $b - 1$.',
    pitfall:
      'Do not apply this identity to sums $a^m + 1$ and $a^n + 1$ (as `WE 1.25` shows, $\\gcd(a^m + 1, a^n + 1)$ depends on whether $m/\\gcd(m, n)$ and $n/\\gcd(m, n)$ are both odd), and do not drop the coprimality hypothesis $\\gcd(a, b) = 1$: for $a = 4, b = 2, m = 3, n = 2$, we have $\\gcd(4^3 - 2^3, 4^2 - 2^2) = \\gcd(56, 12) = 4 \\neq 4^1 - 2^1 = 2$.',
    relations: [
      { kind: 'requires', target: '1/lem-1.16' },
      { kind: 'motivates', target: '1/lem-1.18' },
      { kind: 'commonlyConfusedWith', target: '1/we-1.25' },
    ],
  },
  {
    id: 'lem-1.18',
    chapter: 1,
    badge: 'Lem 1.18',
    title: 'Fibonacci Strong Divisibility: gcd(Fₘ, Fₙ) via gcd(m, n)',
    kind: 'Lem',
    stage: 'L2',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §14.2 / Titu 104',
    priority: 'essential',
    page: 24,
    statement:
      'Let $F_0 = 0, F_1 = 1, F_{k+2} = F_{k+1} + F_k$ be the Fibonacci sequence. Then for all positive integers $m, n$, $\\gcd(F_m, F_n) = F_{\\gcd(m,n)}$. In particular, $m \\mid n \\iff F_m \\mid F_n$ (for $m \\ge 3$).',
    keyIdea:
      'Combine three ingredients: consecutive Fibonacci numbers are coprime, $F_{m+n} = F_{m-1}F_n + F_m F_{n+1}$, and coprime-factor elimination reduces $\\gcd(F_{m+n}, F_m)$ to $\\gcd(F_n, F_m)$ so Euclid runs on the indices.',
    steps: [
      {
        label: '1. Coprimality of adjacent Fibonacci numbers',
        math: ['\\gcd(F_{k+1}, F_k) = \\gcd(F_k + F_{k-1}, F_k) = \\gcd(F_{k-1}, F_k) = \\dots = \\gcd(F_1, F_0) = 1'],
        note: 'Applying Lemma 1.9 to $F_{k+1} = F_k + F_{k-1}$ gives $\\gcd(F_{k+1}, F_k) = \\gcd(F_{k-1}, F_k)$. Repeating this shift down to $(F_1, F_0) = (1, 0)$ proves $\\gcd(F_{k+1}, F_k) = 1$ for every $k \\ge 0$.',
        tag: 'fib-cop',
        chips: [{ text: '$\\gcd(F_{k+1}, F_k) = 1$', tone: 'blue', tag: 'fib-cop' }],
      },
      {
        label: '2. Fibonacci addition identity',
        math: ['F_{m+n} = F_{m-1}F_n + F_m F_{n+1} \\qquad (m \\ge 1,\\; n \\ge 0)'],
        note: 'Fix $m \\ge 1$ and induct on $n \\ge 0$. For $n = 0$, $F_m = F_{m-1}\\cdot 0 + F_m\\cdot 1$; for $n = 1$, $F_{m+1} = F_{m-1} + F_m$. Adding the identities for $n$ and $n + 1$ establishes the case $n + 2$.',
        isKeyManipulation: true,
        tag: 'fib-add',
        chips: [{ text: '$F_{m+n} = F_{m-1}F_n + F_m F_{n+1}$', tone: 'gold', tag: 'fib-add' }],
      },
      {
        label: '3. Euclidean descent on the indices',
        math: [
          '\\gcd(F_{m+n}, F_m) = \\gcd(F_{m-1}F_n + F_m F_{n+1},\\; F_m) = \\gcd(F_{m-1}F_n, F_m)',
          '\\gcd(F_{m-1}, F_m) = 1 \\xrightarrow{\\text{Lem 1.16(d)}} \\gcd(F_{m+n}, F_m) = \\gcd(F_n, F_m)',
          '\\text{Iterate subtraction on } (m, n) \\implies \\gcd(F_m, F_n) = \\gcd(F_{\\gcd(m,n)}, F_0) = F_{\\gcd(m,n)}',
        ],
        note: 'Subtracting the multiple $F_m F_{n+1}$ via Lem 1.9 leaves $\\gcd(F_{m+n}, F_m) = \\gcd(F_{m-1}F_n, F_m)$. Since $\\gcd(F_{m-1}, F_m) = 1$, Lem 1.16(d) drops $F_{m-1}$ to give $\\gcd(F_n, F_m)$. Iterating Euclid’s reductions on $(m, n)$ then reaches $\\gcd(F_{\\gcd(m, n)}, F_0) = F_{\\gcd(m, n)}$.\n\nBecause $F_k$ increases strictly for $k \\ge 2$ with $F_2 = 1 < F_3 = 2$, for every $m \\ge 3$ we obtain $F_m \\mid F_n \\iff F_{\\gcd(m, n)} = F_m \\iff \\gcd(m, n) = m \\iff m \\mid n$.',
        isKeyManipulation: true,
        tag: 'fib-desc',
        chips: [{ text: '$\\gcd(F_m, F_n) = F_{\\gcd(m,n)}$', tone: 'green', tag: 'fib-desc' }],
      },
    ],
    takeaway:
      'Strong divisibility sequences such as $a^m - b^m$, $F_m$, and Lucas sequences $U_m$ all share the same three-step reduction: split the index sum, drop the multiple, and strip the coprime coefficient.',
    pitfall:
      'Watch the index $m = 2$: because $F_1 = F_2 = 1$, the equivalence $m \\mid n \\iff F_m \\mid F_n$ requires $m \\ge 3$ (or $m = 1$), since $F_2 = 1$ divides $F_3 = 2$ even though $2 \\nmid 3$. Also check whether a problem uses $F_0 = 0, F_1 = 1$ or shifted indexing.',
    relations: [{ kind: 'requires', target: '1/lem-1.16' }],
  },
  {
    id: 'lem-1.19',
    chapter: 1,
    badge: 'Lem 1.19',
    title: 'Polynomial GCD Elimination and Resultant Bound',
    kind: 'Lem',
    stage: 'L2',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'MONT / ISI-CMI Core',
    priority: 'both',
    page: 25,
    statement:
      '(a) **Linear Determinant Bound**: For integers $a, b, c, d$ and any $n \\in \\mathbb{Z}$ with $an + b$ and $cn + d$ not both zero, $\\gcd(an + b,\\, cn + d) \\mid |ad - bc|$. (b) **Higher-Degree Elimination**: (i) If $P(x) \\in \\mathbb{Z}[x]$ is nonzero of degree $m \\ge 0$ and $a, b \\in \\mathbb{Z}$ with $a \\neq 0$, then for every $n \\in \\mathbb{Z}$ with $P(n)$ and $an + b$ not both zero, $\\gcd(P(n),\\, an + b) \\mid a^m P(-b/a)$; (ii) when $\\gcd(a, b) = 1$, every prime factor dividing $a$ strips out of this bound, and in the root case $P(-b/a) = 0$ (with $an + b \\neq 0$) we have $(an + b) \\mid P(n)$, so $\\gcd(P(n), an + b) = |an + b|$ is unbounded; (iii) more generally, if $P, Q \\in \\mathbb{Z}[x]$ are coprime in $\\mathbb{Q}[x]$, there exists $R \\in \\mathbb{Z}_{>0}$ such that $\\gcd(P(n), Q(n)) \\mid R$ for all $n \\in \\mathbb{Z}$.',
    keyIdea:
      'Multiply $P(n)$ by $a^m$ to clear denominators and substitute $an = (an + b) - b$ to eliminate $n$; when $\\gcd(a, b) = 1$, factors of $a$ are coprime to $an + b$ and drop out of the bound.',
    steps: [
      {
        label: '1. Linear 2×2 determinant bound (a)',
        math: [
          'c(an + b) - a(cn + d) = bc - ad',
          '\\therefore\\; \\gcd(an + b,\\; cn + d) \\mid |ad - bc|',
        ],
        note: 'Cross-multiplying by the leading coefficients $c$ and $a$ cancels the $n$-term in $c(an + b) - a(cn + d) = bc - ad$, so by Theorem 1.5(g) every common divisor of $an + b$ and $cn + d$ divides $|ad - bc|$.',
        isKeyManipulation: true,
        tag: 'poly-det',
        chips: [{ text: '$\\gcd(an+b, cn+d) \\mid |ad-bc|$', tone: 'blue', tag: 'poly-det' }],
      },
      {
        label: '2. Scaling and eliminating n for polynomials (b)(i)–(ii)',
        math: [
          'a^m P(n) - a^m P\\!\\left(-\\frac{b}{a}\\right) = \\sum_{k=1}^m c_k a^{m-k}\\bigl((an)^k - (-b)^k\\bigr) = (an + b) Q \\quad (Q \\in \\mathbb{Z})',
          '\\gcd(a, b) = 1 \\implies \\gcd(a, an + b) = 1 \\implies \\gcd(P(n), an + b) = \\gcd\\!\\left(a^m P(-b/a),\\; an + b\\right)',
        ],
        note: 'Because $an - (-b) = an + b$ factors out of $(an)^k - (-b)^k$ for every $k \\ge 1$, the integer $R = a^m P(-b/a)$ satisfies $a^m P(n) - R = (an + b)Q$ for some $Q \\in \\mathbb{Z}$, forcing $\\gcd(P(n), an + b) \\mid R$ (even if $an + b = 0$).\n\nWhen $\\gcd(a, b) = 1$, we have $\\gcd(a, an + b) = 1$, so Lemma 1.16(d) strips every prime factor of $a$ from $R$. In the root case $R = 0$ (with $an + b \\neq 0$), $(an + b) \\mid a^m P(n)$ implies $(an + b) \\mid P(n)$ by Euclid’s Lemma (Thm 1.8(d)), making the $\\gcd$ equal $|an + b|$.',
        isKeyManipulation: true,
        tag: 'poly-sub',
        chips: [
          { text: '$(an + b) \\mid (a^m P(n) - R)$', tone: 'gold', tag: 'poly-sub' },
          { text: 'Strip $a$-factors from $R$', tone: 'green', tag: 'poly-sub' },
        ],
      },
      {
        label: '3. General polynomial resultant via Q[x] (b)(iii)',
        math: ['A(x)P(x) + B(x)Q(x) = 1 \\text{ in } \\mathbb{Q}[x] \\xrightarrow{\\times R} \\tilde{A}(x)P(x) + \\tilde{B}(x)Q(x) = R \\in \\mathbb{Z}_{>0}'],
        note: 'Because $P$ and $Q$ are coprime in $\\mathbb{Q}[x]$, polynomial Bézout (proved in Chapter 10) gives $A(x)P(x) + B(x)Q(x) = 1$ over $\\mathbb{Q}[x]$. Clearing denominators by a positive integer $R$ yields $\\tilde{A}(x)P(x) + \\tilde{B}(x)Q(x) = R$ in $\\mathbb{Z}[x]$, forcing $\\gcd(P(n), Q(n)) \\mid R$ for all $n \\in \\mathbb{Z}$.',
        tag: 'poly-res',
        chips: [{ text: '$\\gcd(P(n), Q(n)) \\mid R$', tone: 'violet', tag: 'poly-res' }],
      },
    ],
    takeaway:
      'To find the maximum of $\\gcd(P(n), an + b)$ as in `L2.2` and `L2.5`, evaluate $a^m P(-b/a)$, strip all prime factors of $a$ when $\\gcd(a, b) = 1$, and exhibit an integer $n$ attaining the divisor.',
    pitfall:
      'Proving $d \\mid R$ gives only an upper bound on the $\\gcd$. Always check attainability by finding an $n$ with both $d \\mid (an + b)$ and $d \\mid P(n)$ (note that $R \\mid (an + b)$ guarantees $R \\mid P(n)$ only after all factors of $a$ are stripped under $\\gcd(a, b) = 1$).',
    relations: [
      { kind: 'requires', target: '1/thm-1.5' },
      { kind: 'requires', target: '1/lem-1.9' },
      { kind: 'requires', target: '1/lem-1.16' },
      { kind: 'generalizes', target: '1/l1.2' },
    ],
  },
  {
    id: 'thm-1.20',
    chapter: 1,
    badge: 'Thm 1.20',
    title: 'Lamé’s Theorem: Why Euclid’s Algorithm Runs in Logarithmic Steps',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Lamé (1844) / Burton §2.3',
    priority: 'essential',
    statement:
      'If the Euclidean Algorithm on integers $a > b > 0$ performs $n$ division steps to reach remainder $0$, then $b \\ge F_{n+1}$ (the $(n+1)$-th Fibonacci number, with $F_1 = 1, F_2 = 1, F_3 = 2, \\dots$). Consequently, if $b$ has $d$ base-10 digits (so $b < 10^d$), then $n \\le 5d$.',
    keyIdea:
      'Bound the remainders from the bottom up: taking the smallest permissible quotients ($2$ at the final step and $1$ at every earlier step) forces the remainders to grow at least as fast as the Fibonacci sequence.',
    whyItWorks:
      'Every two Euclidean steps shrink the remainder by more than half ($r_{k+2} < \\frac{1}{2} r_k$). Consecutive Fibonacci numbers $(F_{n+2}, F_{n+1})$ hit the worst-case pattern where every earlier quotient equals $1$ and the last equals $2$, yet even Fibonacci numbers grow exponentially like $\\phi^n \\approx 1.618^n$.',
    steps: [
      {
        label: '1. Lower bounds at the bottom of the algorithm',
        math: [
          'r_{-1} = a,\\; r_0 = b,\\; r_{n-1} > 0,\\; r_n = 0',
          'n = 1: \\; b \\ge 1 = F_2,\\; a \\ge 2b \\ge 2 = F_3; \\qquad n \\ge 2: \\; r_{n-1} \\ge 1 = F_2,\\; r_{n-2} \\ge 2 r_{n-1} \\ge 2 = F_3',
        ],
        note: 'Suppose the algorithm finishes in $n$ steps with $r_n = 0$. If $n = 1$, then $a > b > 0$ and $b \\mid a$ force the quotient to be at least $2$, giving $b \\ge 1 = F_2$ and $a \\ge 2 = F_3$. For $n \\ge 2$, $r_{n-2} > r_{n-1} \\ge 1$ and $r_{n-1} \\mid r_{n-2}$ similarly force the final quotient to be at least $2$, so $r_{n-1} \\ge F_2$ and $r_{n-2} \\ge F_3$.',
        tag: 'lame-base',
        chips: [{ text: '$r_{n-1} \\ge F_2,\\; r_{n-2} \\ge F_3$', tone: 'blue', tag: 'lame-base' }],
      },
      {
        label: '2. Backward induction to the Fibonacci sequence',
        math: [
          'r_{k-1} \\ge r_k + r_{k+1} \\ge F_{n+1-k} + F_{n-k} = F_{n+2-k} \\quad (n \\ge 2,\\; k = n-2, \\dots, 0)',
        ],
        note: 'Every earlier quotient is at least $1$, so backward induction gives $r_{k-1} \\ge r_k + r_{k+1} \\ge F_{n+1-k} + F_{n-k} = F_{n+2-k}$, establishing $r_j \\ge F_{n+1-j}$ for all $-1 \\le j \\le n - 1$ (so $b = r_0 \\ge F_{n+1}$ and $a = r_{-1} \\ge F_{n+2}$).',
        isKeyManipulation: true,
        tag: 'lame-ind',
        chips: [{ text: '$b \\ge F_{n+1},\\; a \\ge F_{n+2}$', tone: 'gold', tag: 'lame-ind' }],
      },
      {
        label: '3. Converting exponential growth into a digit bound',
        math: [
          '\\phi = \\frac{1 + \\sqrt{5}}{2} \\implies F_{n+1} \\ge \\phi^{n-1} \\; (\\text{strict for } n \\ge 2), \\qquad \\phi^{n-1} \\le b < 10^d',
          '\\phi^5 = 5\\phi + 3 \\approx 11.09 > 10 \\implies \\log_{10}(\\phi) > \\frac{1}{5}',
          '\\frac{n - 1}{5} \\le (n - 1)\\log_{10}(\\phi) < d \\implies n - 1 < 5d \\implies n \\le 5d',
        ],
        note: 'Using $\\phi^2 = \\phi + 1$, induction shows $F_{n+1} \\ge \\phi^{n-1}$ (strict for $n \\ge 2$). Since $b < 10^d$ and $\\phi^5 = 5\\phi + 3 \\approx 11.09 > 10$, we get $\\phi^{n-1} < 10^d < \\phi^{5d}$, so $n - 1 < 5d$ and hence $n \\le 5d$.',
        tag: 'lame-digits',
        chips: [{ text: '$\\text{steps} \\le 5 \\times \\text{digits}(b)$', tone: 'green', tag: 'lame-digits' }],
      },
    ],
    takeaway:
      'Consecutive Fibonacci numbers $(F_{n+2}, F_{n+1})$ achieve the exact worst-case step count for the Euclidean Algorithm, bounding its runtime by $O(\\log b)$ (at most $5$ divisions per decimal digit of $b$).',
    pitfall:
      'Large quotients do not slow down Euclid’s algorithm; they shrink remainders quickly. The slowest inputs are consecutive Fibonacci numbers $(F_{n+2}, F_{n+1})$, where every quotient except the last equals $1$ (and the final quotient is $q_n = 2$ from $2 = 2 \\cdot 1 + 0$).',
    relations: [
      { kind: 'requires', target: '1/thm-1.10' },
      { kind: 'requires', target: '1/lem-1.18' },
    ],
  },
];
