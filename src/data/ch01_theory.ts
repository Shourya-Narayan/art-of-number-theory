import type { ProofItemData } from './types';

/**
 * Chapter 1: Section 1.1–1.5: Definitions, Theorems & Lemmas (19 verified items from ch01.pdf)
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
          'S = \\{n^2 - 7n + 15 : n \\in \\mathbb{Z}_{\\ge 0}\\} = \\{15, 9, 5, 3, 3, 5, 9, \\dots\\}',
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
    title: 'Archimedean Property and Finite Induction',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Burton §1.1',
    priority: 'both',
    page: 8,
    statement:
      '(a) Archimedean Property: For any $a, b \\in \\mathbb{Z}_{>0}$, there exists $n \\in \\mathbb{Z}_{>0}$ with $na \\ge b$. (b) First Principle of Finite Induction: If $S \\subseteq \\mathbb{Z}_{\\ge n_0}$ satisfies $n_0 \\in S$ and $(k \\in S \\Rightarrow k+1 \\in S)$, then $S = \\mathbb{Z}_{\\ge n_0}$. (c) Strong Induction: If $S \\subseteq \\mathbb{Z}_{\\ge n_0}$ satisfies $n_0 \\in S$ and $(\\{n_0,\\dots,k\\} \\subseteq S \\Rightarrow k+1 \\in S)$, then $S = \\mathbb{Z}_{\\ge n_0}$.',
    keyIdea:
      'Translate the set of counterexamples into $\\mathbb{Z}_{\\ge 0}$ and take its least element $m$ via Well-Ordering; the inductive hypothesis then applies to smaller integers and forces a contradiction.',
    steps: [
      {
        label: '1. Archimedean property via Well-Ordering',
        math: [
          '\\text{Suppose } na < b\\;(\\forall n \\ge 1).\\quad S = \\{b - na : n \\in \\mathbb{Z}_{>0}\\} \\subseteq \\mathbb{Z}_{>0}',
          'm = b - n_0 a = \\min S \\implies b - (n_0 + 1)a = m - a < m,\\; m - a \\in S\\;\\text{ (contradiction)}',
        ],
        note: 'Suppose $na < b$ for all $n \\ge 1$. Then $S = \\{b - na : n \\ge 1\\}$ lies in $\\mathbb{Z}_{>0}$ and is nonempty (since $b - a \\in S$ at $n = 1$), so Def 1.1 yields a least element $m = b - n_0 a$. Stepping to $n_0 + 1$ produces $m - a \\in S$ with $m - a < m$, contradicting minimality.',
        isKeyManipulation: true,
        tag: 'arch-wop',
        chips: [
          { text: '$S = \\{b - na\\}$', tone: 'blue', tag: 'arch-wop' },
          { text: '$m - a < m$', tone: 'red', tag: 'arch-wop' },
        ],
      },
      {
        label: '2. Induction from a minimal counterexample',
        math: [
          'T = \\mathbb{Z}_{\\ge n_0} \\setminus S \\neq \\varnothing \\implies T - n_0 \\subseteq \\mathbb{Z}_{\\ge 0} \\implies m = \\min T > n_0',
          '\\{n_0, \\dots, m-1\\} \\subseteq S \\implies m = (m-1)+1 \\in S\\;\\text{ (contradiction)}',
        ],
        note: 'Shifting the failure set $T = \\mathbb{Z}_{\\ge n_0} \\setminus S$ by $-n_0$ places it in $\\mathbb{Z}_{\\ge 0}$, so Def 1.1 guarantees a least element $m = \\min T$. Since $n_0 \\in S$, we must have $m > n_0$.\n\nBy minimality of $m$, every integer $k \\in \\{n_0, \\dots, m - 1\\}$ lies outside $T$ and hence belongs to $S$, including $m - 1$. Either induction hypothesis then forces $m \\in S$, contradicting $m \\in T$.',
        isKeyManipulation: true,
        tag: 'min-crim',
        chips: [{ text: '$m = \\min(\\mathbb{Z}_{\\ge n_0}\\setminus S)$', tone: 'gold', tag: 'min-crim' }],
      },
      {
        label: '3. Equivalence of Well-Ordering and strong induction',
        math: [
          '\\text{WOP} \\implies \\text{First Induction} \\implies \\text{Strong Induction} \\implies \\text{WOP}',
          'U \\subseteq \\mathbb{Z}_{\\ge 0} \\text{ has no } \\min \\implies 0 \\notin U \\;\\text{ and }\\; (\\{0,\\dots,k\\}\\cap U = \\varnothing \\Rightarrow k+1 \\notin U) \\implies U = \\varnothing',
        ],
        note: 'First induction implies strong induction when applied to the strengthened set $A = \\{k \\ge n_0 : \\{n_0, \\dots, k\\} \\subseteq S\\}$. Conversely, suppose $U \\subseteq \\mathbb{Z}_{\\ge 0}$ has no least element. Then $0 \\notin U$, because $0$ would otherwise be $\\min U$.\n\nLikewise, whenever $\\{0, \\dots, k\\} \\cap U = \\varnothing$, we must have $k + 1 \\notin U$ or else $k + 1 = \\min U$. Strong induction on $\\mathbb{Z}_{\\ge 0} \\setminus U$ therefore shows every $n \\ge 0$ lies outside $U$, forcing $U = \\varnothing$.',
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
    id: 'thm-1.3',
    chapter: 1,
    badge: 'Thm 1.3',
    title: 'The Division Algorithm',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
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
        note: 'Taking $x = -|a|\\cdot\\operatorname{sgn}(b)$ gives $a - bx = a + |a|\\cdot|b| \\ge a + |a| \\ge 0$, since $|b| \\ge 1$. Thus $S$ is a nonempty subset of $\\mathbb{Z}_{\\ge 0}$ and has a least element by Def 1.1.',
        tag: 'rem-set',
        chips: [{ text: '$S = \\{a - bx \\ge 0\\}$', tone: 'blue', tag: 'rem-set' }],
      },
      {
        label: '2. Bounding the minimal remainder',
        math: [
          'r = \\min S = a - bq \\ge 0',
          '\\text{If } r \\ge |b|,\\text{ then } s = r - |b| = a - b(q \\pm 1) \\in S \\text{ with } 0 \\le s < r',
        ],
        note: 'Let $r = \\min S = a - bq \\ge 0$. If $r \\ge |b|$, then subtracting $|b|$ (by shifting $q$ by $\\operatorname{sgn}(b) = \\pm 1$) produces $s = r - |b| \\in S$ with $0 \\le s < r$, contradicting the minimality of $r$. Hence $0 \\le r < |b|$.',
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
    id: 'def-1.4',
    chapter: 1,
    badge: 'Def 1.4',
    title: 'Divisibility',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Burton §2.2',
    priority: 'essential',
    page: 11,
    statement:
      'For integers $a, b$ with $a \\neq 0$, we say $a$ divides $b$ (written $a \\mid b$) if there exists an integer $c \\in \\mathbb{Z}$ such that $b = ac$. Otherwise we write $a \\nmid b$.',
    keyIdea:
      'Rewrite each divisibility hypothesis $a \\mid b$ as an integer equation $b = ac$ rather than introducing rational fractions.',
    steps: [
      {
        label: '1. Multiplicative definition',
        math: ['a \\mid b \\iff \\exists\\, c \\in \\mathbb{Z}\\text{ such that } b = ac \\quad (a \\neq 0)'],
        note: 'The statement $a \\mid b$ is a logical assertion ("$b$ is an integer multiple of $a$"), whereas $b/a$ is a rational number. Translating $a \\mid b$ into $b = ac$ keeps all subsequent manipulations inside $\\mathbb{Z}$.',
        tag: 'div-def',
        chips: [{ text: '$a \\mid b \\iff b = ac$', tone: 'blue', tag: 'div-def' }],
      },
      {
        label: '2. Zero and unit cases',
        math: ['a \\mid 0\\;(\\forall a \\neq 0)\\text{ since } 0 = a\\cdot 0, \\qquad \\pm 1 \\mid b\\;(\\forall b \\in \\mathbb{Z})'],
        note: 'Since $0 = a \\cdot 0$, every nonzero integer divides $0$. On the other hand, $0 \\cdot c = 0$ for all $c \\in \\mathbb{Z}$, so $0$ divides no nonzero integer, while $\\pm 1$ divide every integer.',
        tag: 'div-zero',
        chips: [{ text: '$a \\mid 0$ for all $a \\neq 0$', tone: 'green', tag: 'div-zero' }],
      },
      {
        label: '3. Sign invariance and non-cancellation',
        math: [
          'a \\mid b \\iff (-a) \\mid b \\iff a \\mid (-b), \\qquad 6 \\mid 4 \\cdot 3 \\text{ yet } 6 \\nmid 4,\\; 6 \\nmid 3',
        ],
        note: 'Negating $a$ or $b$ merely replaces $c$ by $-c$ in $b = ac$, so signs do not affect divisibility. Note however that $a \\mid bc$ does not imply $a \\mid b$ or $a \\mid c$ in general; for instance, $6 \\mid 4\\cdot 3$ while $6 \\nmid 4$ and $6 \\nmid 3$.',
        isKeyManipulation: true,
        tag: 'div-trap',
        chips: [{ text: '$a\\mid bc \\not\\Rightarrow a\\mid b\\text{ or }c$', tone: 'red', tag: 'div-trap' }],
      },
    ],
    takeaway:
      'Reserve the slash $b/a$ for rational quotients once divisibility is known; writing $b = ac$ keeps divisibility proofs clean and purely integral.',
    pitfall:
      'Skipping the $y = 0$ case when deducing $|x| \\le |y|$ from $x \\mid y$ is a classic trap: the full rule is $x \\mid y \\implies y = 0 \\text{ or } |x| \\le |y|$ (so $7 \\mid 0$ holds with $|7| > |0|$). Keep in mind as well that $0 \\nmid b$ for every $b \\neq 0$.',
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
        label: '1. Order, product, and unit laws (a)–(e)',
        math: [
          'b = ar,\\; a = bs \\implies a = ars \\implies rs = 1 \\implies r,s \\in \\{\\pm 1\\} \\implies a = \\pm b',
          'b = ar,\\; c = bs \\implies c = a(rs) \\implies a \\mid c',
        ],
        note: 'Writing $a = a \\cdot 1$ gives reflexivity, while $ac = 1$ in $\\mathbb{Z}$ forces $a = c = \\pm 1$ for the unit law. For products and transitivity, $b = ar$ and $d = cs$ yield $bd = (ac)(rs)$, and $b = ar, c = bs$ give $c = a(rs)$.\n\nFor mutual divisibility in part (e), $b = ar$ and $a = bs$ combine into $a(1 - rs) = 0$. Since $a \\neq 0$, we obtain $rs = 1$, so $r, s \\in \\{\\pm 1\\}$ and $a = \\pm b$. Conversely, $a = \\pm b$ divides in both directions.',
        tag: 'div-laws',
        chips: [{ text: '$a\\mid b,\\, b\\mid a \\iff a = \\pm b$', tone: 'blue', tag: 'div-laws' }],
      },
      {
        label: '2. Size bound for nonzero multiples (f)',
        math: ['a \\mid b,\\; b \\neq 0 \\implies b = ac\\text{ with } |c| \\ge 1 \\implies |a| \\le |a|\\cdot|c| = |b|'],
        note: 'If $a \\mid b$ and $b \\neq 0$, then $b = ac$ with $c \\neq 0$, so $|c| \\ge 1$ and $|a| \\le |a|\\cdot|c| = |b|$. Thus proving $D \\mid K$ for a nonzero constant $K$ restricts $D$ to finitely many candidates.',
        isKeyManipulation: true,
        tag: 'size-bound',
        chips: [{ text: '$b \\neq 0 \\Rightarrow |a| \\le |b|$', tone: 'gold', tag: 'size-bound' }],
      },
      {
        label: '3. Linearity of divisibility (g)',
        math: ['b = ar,\\; c = as \\implies bx + cy = a(rx + sy) \\implies a \\mid (bx + cy)'],
        note: 'From $b = ar$ and $c = as$, we obtain $bx + cy = a(rx + sy)$ for any integers $x, y$, so $a \\mid (bx + cy)$. Choosing $x$ and $y$ to cancel a variable $n$ reduces variable divisibility to a constant bound.',
        isKeyManipulation: true,
        tag: 'linearity',
        chips: [{ text: '$a \\mid (bx + cy)$', tone: 'green', tag: 'linearity' }],
      },
    ],
    takeaway:
      'To bound $\\gcd(f(n), g(n))$, combine linearity (g) to eliminate $n$ into a constant $K$, check $K \\neq 0$, and apply the size bound (f) to conclude $d \\mid K$.',
    pitfall:
      'In the size bound (f), the hypothesis $b \\neq 0$ cannot be omitted: $a \\mid 0$ places no upper bound on $|a|$. Whenever $K$ depends on a parameter, handle the case $K = 0$ separately.',
    relations: [{ kind: 'requires', target: '1/def-1.4' }],
  },
  {
    id: 'def-1.6',
    chapter: 1,
    badge: 'Def 1.6',
    title: 'Greatest Common Divisor and Coprimality',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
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
        label: '3. Product divisibility for pairwise coprime divisors',
        math: [
          '\\gcd(a_i, a_j) = 1\\; (i \\neq j) \\;\\land\\; a_i \\mid N \\;(\\forall i) \\implies (a_1 a_2 \\cdots a_k) \\mid N',
        ],
        note: 'When $a_1, \\dots, a_k$ are pairwise coprime, Lemma 1.16(a) ensures $\\gcd(a_1 \\cdots a_{j-1}, a_j) = 1$ at each stage, so applying Thm 1.8(c) inductively upgrades $a_i \\mid N$ for all $i$ to product divisibility $(a_1 a_2 \\cdots a_k) \\mid N$.',
        tag: 'pairwise-prod',
        chips: [{ text: 'Pairwise $\\Rightarrow \\prod a_i \\mid N$', tone: 'green', tag: 'pairwise-prod' }],
      },
    ],
    takeaway:
      'Whenever a theorem upgrades individual divisibilities $a_i \\mid N$ to $(a_1 \\cdots a_k) \\mid N$ (including the Chinese Remainder Theorem in Chapter 4), verify pairwise coprimality rather than mutual coprimality.',
    pitfall:
      'For $(6, 10, 15)$, we have $\\gcd(6, 10, 15) = 1$ and each of $6, 10, 15$ divides $30$, yet $6 \\cdot 10 \\cdot 15 = 900 \\nmid 30$. Also remember that $\\gcd(0, 0)$ is excluded from Definition 1.6 because every integer divides $0$, leaving no largest common divisor.',
    relations: [{ kind: 'requires', target: '1/def-1.4' }],
  },
  {
    id: 'thm-1.7',
    chapter: 1,
    badge: 'Thm 1.7',
    title: "Bézout's Identity",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Burton §2.2',
    priority: 'essential',
    page: 12,
    statement:
      'Let $a, b \\in \\mathbb{Z}$ not both zero, and let $d = \\gcd(a, b)$. Then: (a) There exist integers $x, y \\in \\mathbb{Z}$ such that $ax + by = d$. (b) $d$ is the least positive integer expressible as $ax + by$. (c) The set of all integer linear combinations is precisely $\\{ax + by : x, y \\in \\mathbb{Z}\\} = d\\mathbb{Z}$.',
    keyIdea:
      'Apply Well-Ordering to the set $S = \\{au + bv > 0 : u, v \\in \\mathbb{Z}\\}$ of positive linear combinations, and divide $a$ by $d = \\min S$ so that the remainder $r \\in S \\cup \\{0\\}$ is forced to be $0$.',
    whyItWorks:
      'The set of integer linear combinations of $a$ and $b$ is closed under subtraction and therefore under taking remainders. Consequently, its smallest positive element $d$ must divide both $a$ and $b$; otherwise the leftover remainder would be a smaller positive combination.',
    steps: [
      {
        label: '1. Choosing the smallest positive combination',
        math: [
          'S = \\{au + bv : u,v \\in \\mathbb{Z},\\; au + bv > 0\\} \\neq \\varnothing \\quad (\\text{since } a^2 + b^2 > 0)',
          'd = \\min S = ax + by > 0',
        ],
        note: 'Since $a$ and $b$ are not both zero, $a\\cdot a + b\\cdot b = a^2 + b^2$ is a positive element of $S$. By Well-Ordering (Def 1.1), $S$ contains a least element $d = ax + by > 0$.',
        tag: 'bez-min',
        chips: [{ text: '$d = \\min\\{au+bv > 0\\}$', tone: 'blue', tag: 'bez-min' }],
      },
      {
        label: '2. Proving d divides a and b',
        math: [
          'a = qd + r,\\; 0 \\le r < d',
          'r = a - q(ax + by) = a(1 - qx) + b(-qy)',
          'r > 0 \\implies r \\in S\\text{ with } r < d\\; (\\text{contradiction}) \\implies r = 0 \\implies d \\mid a',
        ],
        note: 'Write $a = qd + r$ with $0 \\le r < d$. Substituting $d = ax + by$ expresses $r = a(1 - qx) + b(-qy)$ as another integer combination of $a$ and $b$. If $r > 0$, then $r \\in S$ with $r < d$, contradicting minimality. Hence $r = 0$, so $d \\mid a$, and similarly $d \\mid b$.',
        isKeyManipulation: true,
        tag: 'bez-div',
        chips: [
          { text: '$r = a(1-qx)+b(-qy)$', tone: 'gold', tag: 'bez-div' },
          { text: '$r = 0 \\Rightarrow d \\mid a$', tone: 'green', tag: 'bez-div' },
        ],
      },
      {
        label: '3. Maximality and ideal equality',
        math: [
          'c \\mid a,\\; c \\mid b \\implies c \\mid (ax + by) = d \\implies c \\le d',
          'd \\mid a, b \\implies d \\mid (au + bv); \\qquad kd = a(kx) + b(ky) \\implies \\{au + bv : u,v \\in \\mathbb{Z}\\} = d\\mathbb{Z}',
        ],
        note: 'If $c \\mid a$ and $c \\mid b$, then linearity from Thm 1.5g gives $c \\mid (ax + by) = d$. Since $d > 0$, the size bound in Thm 1.5f yields $c \\le |c| \\le d$, so $d = \\gcd(a, b)$. This proves the first two claims.\n\nMoreover, because $d$ divides both $a$ and $b$, every integer combination $au + bv$ lies in $d\\mathbb{Z}$. Conversely, $kd = a(kx) + b(ky)$ realizes every multiple of $d$, proving part (c).',
        tag: 'bez-ideal',
        chips: [
          { text: '$c \\mid a,b \\Rightarrow c \\mid d$', tone: 'violet', tag: 'bez-ideal' },
          { text: '$a\\mathbb{Z}+b\\mathbb{Z} = d\\mathbb{Z}$', tone: 'green', tag: 'bez-ideal' },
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
            note: 'Assume without loss of generality that $a, b > 0$ (sign flips merely negate $x$ or $y$, and if $b = 0$ then $a\\cdot\\operatorname{sgn}(a) + 0\\cdot 0 = |a|$). Repeated Division Algorithm steps yield strictly decreasing remainders ending at $r_n = \\gcd(a, b)$.',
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
      'Bézout’s Identity turns the order-based definition of $\\gcd(a, b)$ into an algebraic equation $ax + by = d$, which directly yields Euclid’s Lemma and the characterization of ideals in $\\mathbb{Z}$.',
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
        note: 'For part (a), $\\gcd(a, b) = 1$ yields $ax + by = 1$ by Thm 1.7a. Conversely, if $ax + by = 1$, then any common divisor $c$ of $a$ and $b$ must divide $1$, forcing $c \\le |c| \\le 1$ and $\\gcd(a, b) = 1$.\n\nFor part (b), dividing $ax + by = d$ by $d$ produces $(a/d)x + (b/d)y = 1$. This justifies the standard coprime substitution $a = du, b = dv$ with $\\gcd(u, v) = 1$.',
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
          'c = ar,\\; b \\mid ar,\\; \\gcd(a,b)=1 \\xrightarrow{\\text{Euclid}} b \\mid r \\implies r = bs \\implies c = abs',
          'c \\mid a,\\; c \\mid b \\implies c \\mid (ax + by) = d; \\qquad \\text{converse: } d > 0,\\; c \\mid d \\implies c \\le |c| \\le d',
        ],
        note: 'For part (c), write $c = ar$. Then $b \\mid ar$ with $\\gcd(a, b) = 1$ implies $b \\mid r$ by Euclid’s Lemma, giving $ab \\mid c$.\n\nFor part (e), if $d = \\gcd(a, b)$, then writing $d = ax + by$ via Thm 1.7a forces $c \\mid d$ for every common divisor $c$. Conversely, if $d > 0$ satisfies $d \\mid a, b$ and $c \\mid d$ for every common divisor $c$, then Thm 1.5f gives $c \\le |c| \\le d$, so $d = \\gcd(a, b)$.',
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
    id: 'lem-1.9',
    chapter: 1,
    badge: 'Lem 1.9',
    title: 'Euclidean Reduction Invariance',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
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
        note: 'Since $r = a - qb$ is an integer linear combination of $a$ and $b$, linearity (Thm 1.5g) implies that every common divisor of $a$ and $b$ also divides $r$, and hence is a common divisor of $b$ and $r$.',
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
        math: ['\\operatorname{CD}(a,b) = \\operatorname{CD}(b,r) \\implies \\gcd(a, b) = \\gcd(b, r)'],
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
        math: ['a = q_1 b + r_1 \\quad (0 \\le r_1 < b), \\qquad \\gcd(a, b) = \\gcd(b, r_1)'],
        note: 'Carving $q_1$ squares of side $b$ from an $a \\times b$ rectangle leaves a $b \\times r_1$ strip. By Lemma 1.9, a side length $d$ divides both $a$ and $b$ if and only if it divides both $b$ and $r_1$.',
        tag: 'rect',
        chips: [{ text: '$d\\mid a, d\\mid b \\iff d\\mid r_1$', tone: 'blue', tag: 'rect' }],
      },
      {
        label: '2. Strict descent of remainders',
        math: ['b > r_1 > r_2 > \\dots > r_n > r_{n+1} = 0'],
        note: 'Each division produces a remainder strictly smaller than the previous divisor, forming a strictly decreasing chain of nonnegative integers. By Well-Ordering, some remainder $r_{n+1}$ must reach $0$ in finitely many steps (in fact $O(\\log b)$ by Lamé’s Theorem, Thm 1.20).',
        tag: 'rem0',
        chips: [{ text: '$b > r_1 > \\dots > r_n > 0$', tone: 'gold', tag: 'rem0' }],
      },
      {
        label: '3. Collapsing the chain to the last nonzero remainder',
        math: [
          '\\gcd(a, b) = \\gcd(b, r_1) = \\gcd(r_1, r_2) = \\dots = \\gcd(r_n, 0) = r_n',
          '56 = 2\\cdot 21 + 14, \\quad 21 = 1\\cdot 14 + 7, \\quad 14 = 2\\cdot 7 + 0 \\implies \\gcd(56, 21) = 7',
        ],
        note: 'Chaining Lemma 1.9 across all divisions gives $\\gcd(a, b) = \\gcd(r_n, 0) = r_n$. Thus the final nonzero remainder equals $\\gcd(a, b)$ and corresponds to the largest square tile fitting the $a \\times b$ rectangle.',
        isKeyManipulation: true,
        tag: 'tile',
        chips: [{ text: '$\\gcd(56,21) = \\gcd(21,14) = \\gcd(14,7) = 7$', tone: 'gold', tag: 'tile' }],
      },
      {
        label: '4. Extended Euclidean Algorithm for Bézout coefficients',
        math: [
          '12378 = 4\\cdot 3054 + 162, \\quad 3054 = 18\\cdot 162 + 138, \\quad 162 = 1\\cdot 138 + 24',
          '138 = 5\\cdot 24 + 18, \\quad 24 = 1\\cdot 18 + 6, \\quad 18 = 3\\cdot 6 + 0',
          '6 = 132\\cdot 12378 - 535\\cdot 3054',
        ],
        note: 'Starting from $(x_{-1}, y_{-1}) = (1, 0)$ and $(x_0, y_0) = (0, 1)$, updating $x_{i+1} = x_{i-1} - q_{i+1} x_i$ and $y_{i+1} = y_{i-1} - q_{i+1} y_i$ maintains $r_i = ax_i + by_i$ in a single forward pass without separate back-substitution.',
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
    source: 'Burton §2.3–2.4',
    priority: 'both',
    page: 16,
    statement:
      '(a) Scaling Law: For integers $a, b$ not both zero and any nonzero integer $k$, $\\gcd(ka, kb) = |k|\\gcd(a, b)$. (b) LCM–GCD Identity: For positive integers $a, b$, $\\gcd(a, b)\\cdot\\operatorname{lcm}(a, b) = ab$.',
    keyIdea:
      'For the scaling law, factor $|k|$ out of the least positive linear combination in Bézout’s Identity; for $\\gcd\\cdot\\operatorname{lcm} = ab$, set $a = du, b = dv$ with $\\gcd(u, v) = 1$ and verify $m = duv$ divides every common multiple.',
    steps: [
      {
        label: '1. Scaling law via Bézout minima',
        math: [
          '\\gcd(ka, kb) = \\min\\{(ka)x + (kb)y > 0\\} = |k|\\cdot\\min\\{au + bv > 0\\} = |k|\\gcd(a,b)',
        ],
        note: 'Setting $(u, v) = (\\operatorname{sgn}(k)x, \\operatorname{sgn}(k)y)$ accounts for negative $k$ and bijects $\\mathbb{Z}^2$. Factoring $|k|$ out of every positive combination $(ka)x + (kb)y$ scales the minimum by $|k|$, yielding $\\gcd(ka, kb) = |k|\\gcd(a, b)$.',
        tag: 'scale-law',
        chips: [{ text: '$\\gcd(ka,kb) = |k|\\gcd(a,b)$', tone: 'blue', tag: 'scale-law' }],
      },
      {
        label: '2. Coprime parametrization of a and b',
        math: ['d = \\gcd(a,b), \\quad a = du,\\; b = dv \\quad \\text{with } \\gcd(u, v) = 1', 'm = \\frac{ab}{d} = duv = av = bu'],
        note: 'Writing $d = \\gcd(a, b)$ gives $a = du$ and $b = dv$ with $\\gcd(u, v) = 1$ by Thm 1.8(b). Then $m = ab/d = duv$ satisfies $m = av = bu$, so $m$ is a positive common multiple of $a$ and $b$.',
        isKeyManipulation: true,
        tag: 'lcm-param',
        chips: [{ text: '$m = duv = ab/d$', tone: 'gold', tag: 'lcm-param' }],
      },
      {
        label: '3. Showing m divides every common multiple',
        math: [
          'a \\mid M,\\; b \\mid M \\implies M = ar = bs \\implies dur = dvs \\implies ur = vs',
          '\\gcd(u, v) = 1 \\xrightarrow{\\text{Euclid}} v \\mid r \\implies m = av \\mid ar = M',
        ],
        note: 'If $M$ is any positive common multiple of $a$ and $b$, writing $M = ar = bs$ gives $ur = vs$. Since $\\gcd(u, v) = 1$, Euclid’s Lemma (Thm 1.8d) yields $v \\mid r$, so $m = av \\mid ar = M$ and hence $m \\le M$, proving $\\operatorname{lcm}(a, b) = m = ab/d$.',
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
            note: 'Using the Fundamental Theorem of Arithmetic (developed formally in Chapter 2, Thm 2.7), represent positive integers $a$, $b$, and $|k|$ by their prime-exponent vectors $(\\alpha_p)$, $(\\beta_p)$, and $(\\kappa_p)$ over all primes $p$, with finitely many nonzero entries.',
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
        math: ['d = \\gcd(a,b) = au + bv, \\quad c = dk \\implies a(uk) + b(vk) = c'],
        note: 'If $d \\mid c$, write $c = dk$ and scale a Bézout identity $au + bv = d$ by $k$ to obtain $a(uk) + b(vk) = c$. Conversely, any integer solution $(x, y)$ exhibits $c$ as a linear combination of $a$ and $b$, so $d \\mid c$.',
        tag: 'line',
        chips: [{ text: '$d \\mid c \\iff \\text{solvable}$', tone: 'blue', tag: 'line' }],
      },
      {
        label: '2. Parametrizing all integer solutions',
        math: [
          'a(x - x_0) = -b(y - y_0) \\xrightarrow{\\div d} A(x - x_0) = -B(y - y_0),\\quad \\gcd(A, B) = 1',
          'x = x_0 + Bt, \\qquad y = y_0 - At \\qquad (t \\in \\mathbb{Z})',
          'a(x_0 + Bt) + b(y_0 - At) = (ax_0 + by_0) + (aB - bA)t = c',
        ],
        note: 'Set $A = a/d$ and $B = b/d$, so $\\gcd(A, B) = 1$ by Thm 1.8b. If $b = 0$, then $A = \\pm 1$ and $B = 0$, so $x = x_0$ while $y = y_0 - At$ ranges over all of $\\mathbb{Z}$, and the case $a = 0$ is symmetric.\n\nWhen $a, b \\neq 0$, Euclid’s Lemma (Thm 1.8d) forces $B \\mid (x - x_0)$. Writing $x = x_0 + Bt$ gives $y = y_0 - At$, and direct substitution confirms $ax + by = c$.',
        isKeyManipulation: true,
        tag: 'step',
        chips: [
          { text: 'Base $(x_0, y_0)$', tone: 'blue', tag: 'base' },
          { text: '$x = x_0 + \\frac{b}{d}t,\\; y = y_0 - \\frac{a}{d}t$', tone: 'gold', tag: 'step' },
        ],
      },
      {
        label: '3. Restricting to the nonnegative quadrant',
        math: [
          'x \\ge 0 \\;\\land\\; y \\ge 0 \\iff -\\frac{x_0}{B} \\le t \\le \\frac{y_0}{A}',
          '3x + 5y = 43:\\quad (x_0, y_0) = (1, 8) \\implies -\\frac{1}{5} \\le t \\le \\frac{8}{3} \\implies t \\in \\{0, 1, 2\\}',
        ],
        note: 'Requiring $x = x_0 + Bt \\ge 0$ and $y = y_0 - At \\ge 0$ restricts $t$ to the closed interval $[-x_0/B, y_0/A]$. For $3x + 5y = 43$ with $(x_0, y_0) = (1, 8)$, this gives $t \\in \\{0, 1, 2\\}$, yielding $(1, 8), (6, 5), (11, 2)$.',
        tag: 'nonneg',
        chips: [
          { text: '$x \\ge 0,\\; y \\ge 0$', tone: 'blue', tag: 'quad' },
          { text: '$3x+5y=43 \\to t \\in \\{0,1,2\\}$', tone: 'green', tag: 'nonneg' },
        ],
      },
      {
        label: '4. Interval length and solution count',
        math: [
          'L = \\frac{y_0}{A} + \\frac{x_0}{B} = \\frac{Ax_0 + By_0}{AB} = \\frac{C}{AB}',
          'N_{\\ge 0}(a, b; c) \\in \\{\\lfloor L \\rfloor,\\; \\lfloor L \\rfloor + 1\\} \\quad (L = 43/15 \\approx 2.87 \\Rightarrow 3\\text{ solns})',
        ],
        note: 'Since $Ax_0 + By_0 = C$, the interval width simplifies to $L = C/(AB)$, completely independent of the base solution $(x_0, y_0)$.\n\nFor any closed interval $[\\alpha, \\beta]$ of length $L = \\beta - \\alpha \\ge 0$, writing $\\alpha = n + \\theta$ with $\\theta \\in [0, 1)$ shows that the integer count $\\lfloor \\beta \\rfloor - \\lceil \\alpha \\rceil + 1$ is either $\\lfloor L \\rfloor$ or $\\lfloor L \\rfloor + 1$.',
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
      'Every integer $n$ has a unique smallest nonnegative $x \\in [0, b - 1]$ satisfying $ax \\equiv n \\pmod{b}$, which maximizes the leftover $y = (n - ax)/b$. Thus $n$ is representable if and only if $y \\ge 0$, and reflecting $n$ to $g - n$ maps $x$ to $b - 1 - x$ while sending $y$ to $-1 - y$.',
    steps: [
      {
        label: '1. Choosing a canonical representative',
        math: [
          'x_0 = bq + r \\;\\;(0 \\le r \\le b - 1) \\implies n = a(bq + r) + by_0 = ar + b(y_0 + aq)',
          '(x, y) := (r,\\; y_0 + aq) \\implies \\text{all solutions are } (x + bt,\\; y - at),\\; t \\in \\mathbb{Z}',
        ],
        note: 'Since $\\gcd(a, b) = 1$, Thm 1.12 gives an integer solution $(x_0, y_0)$ to $ax + by = n$. Dividing $x_0$ by $b$ via the Division Algorithm (Thm 1.3) gives $x_0 = bq + r$ with $0 \\le r \\le b - 1$, so $(x, y) = (r, y_0 + aq)$ is a solution in the strip $0 \\le x \\le b - 1$.\n\nBy Thm 1.12, every integer solution has the form $(x + bt, y - at)$ for $t \\in \\mathbb{Z}$. Taking $t \\le -1$ forces $x + bt \\le -1 < 0$, while taking $t \\ge 1$ gives $x + bt \\ge b$ and lowers the second coordinate to $y - at < y$.\n\nThus $(x, y)$ is the unique solution with $0 \\le x \\le b - 1$ and maximizes the second coordinate among all solutions with nonnegative first coordinate, so $n$ is representable if and only if $y \\ge 0$.',
        isKeyManipulation: true,
        tag: 'lanes',
        chips: [{ text: '$0 \\le x \\le b-1 \\Rightarrow y \\ge 0$', tone: 'blue', tag: 'lanes' }],
      },
      {
        label: '2. Proving g = ab - a - b is the threshold',
        math: [
          'ab - a - b = a(b - 1) + b(-1) \\implies y = -1 < 0 \\quad (\\text{impossible})',
          'n > ab - a - b \\implies by = n - ax > (ab - a - b) - a(b - 1) = -b \\implies y \\ge 0',
        ],
        note: 'For $n = ab - a - b$, the canonical representative has $x = b - 1$ and $y = -1 < 0$, so $n$ is not representable. For any $n > ab - a - b$, we obtain $by = n - ax > -b$, so $y > -1$, and since $y \\in \\mathbb{Z}$ this forces $y \\ge 0$.',
        isKeyManipulation: true,
        tag: 'reach',
        chips: [{ text: '$g(a,b) = ab - a - b$', tone: 'red', tag: 'reach' }],
      },
      {
        label: '3. Pairing n with g - n',
        math: [
          'g - n = (ab - a - b) - (ax + by) = a\\underbrace{(b - 1 - x)}_{\\in [0, b-1]} + b(-1 - y)',
          'y \\ge 0 \\iff -1 - y \\le -1 < 0',
        ],
        note: 'Since $0 \\le x \\le b - 1$ implies $0 \\le b - 1 - x \\le b - 1$, the canonical representative of $g - n$ is $(b - 1 - x,\\; -1 - y)$. Because $y \\ge 0$ holds if and only if $-1 - y \\le -1 < 0$, exactly one of $n$ and $g - n$ is representable.',
        isKeyManipulation: true,
        tag: 'mirror',
        chips: [{ text: '$n \\leftrightarrow g - n$', tone: 'violet', tag: 'mirror' }],
      },
      {
        label: '4. Counting non-representable integers',
        math: [
          '\\#\\{\\text{non-representable}\\} = \\frac{g + 1}{2} = \\frac{(a - 1)(b - 1)}{2}',
          '(a, b) = (4, 7) \\implies g = 17, \\quad \\#\\{\\text{gaps}\\} = \\frac{3 \\cdot 6}{2} = 9',
        ],
        note: 'The involution $n \\leftrightarrow g - n$ pairs the $g + 1 = (a - 1)(b - 1)$ integers in $[0, g]$ so that each pair contains one representable and one non-representable integer. Thus exactly $\\frac{1}{2}(a - 1)(b - 1)$ values fail; for $(4, 7)$, $g = 17$ with $9$ gaps.',
        tag: 'gap',
        chips: [{ text: '$\\#\\text{gaps} = \\frac{(a-1)(b-1)}{2}$', tone: 'green', tag: 'gap' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Residue-Lane Counting Modulo b (Fig 1.3 View)',
        summary:
          'Partition $\\mathbb{Z}_{\\ge 0}$ into the $b$ residue lanes modulo $b$, locate the smallest representable entry $ra$ in each lane, and count the gaps below it directly.',
        steps: [
          {
            label: '1. Find the least representable entry in each residue class mod b',
            math: [
              '\\{0,\\; a,\\; 2a,\\; \\dots,\\; (b - 1)a\\} \\text{ hits every residue class mod } b \\text{ once } (\\gcd(a, b) = 1)',
              '\\min\\{\\text{representable } n \\equiv ra \\pmod{b}\\} = ra \\qquad (0 \\le r \\le b - 1)',
            ],
            note: 'Every representable integer $ax + by$ lies in the same residue class modulo $b$ as $ax$, and adding $b$ corresponds to increasing $y$ by $1$.\n\nBecause $\\gcd(a, b) = 1$, the multiples $0, a, 2a, \\dots, (b - 1)a$ cover all $b$ residue classes modulo $b$. Each $ra$ is the smallest representable integer in its lane, since any $x \\ge b$ gives $ax > ra$.',
            isKeyManipulation: true,
            tag: 'lanes',
            chips: [{ text: 'Lane minimum $= ra$', tone: 'blue', tag: 'lanes' }],
          },
          {
            label: '2. Read off the largest non-representable integer',
            math: [
              '\\max\\{\\text{non-representable in lane } r\\} = ra - b \\qquad (1 \\le r \\le b - 1)',
              'g(a, b) = \\max_{1 \\le r \\le b - 1} (ra - b) = (b - 1)a - b = ab - a - b',
            ],
            note: 'In lane $ra \\bmod b$, every entry $ra + kb$ ($k \\ge 0$) is representable and every nonnegative entry strictly below $ra$ is not. The largest missing entry in lane $r \\ge 1$ is therefore $ra - b$, which achieves its global maximum at $r = b - 1$, yielding $g = ab - a - b$.',
            isKeyManipulation: true,
            tag: 'gap',
            chips: [{ text: '$\\max(ra - b) = ab - a - b$', tone: 'gold', tag: 'gap' }],
          },
          {
            label: '3. Sum the gaps across all lanes by pairing r with b − r',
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
        math: [
          'x, y \\in I \\implies 0 = x - x \\in I,\\; -x = 0 - x \\in I,\\; x + y = x - (0 - y) \\in I',
          '6\\mathbb{Z} = \\{\\dots, -6, 0, 6, 12, \\dots\\}, \\qquad 10\\mathbb{Z} = \\{\\dots, -10, 0, 10, 20, \\dots\\}',
        ],
        note: 'From $x, y \\in I \\implies x - y \\in I$ and $I \\neq \\varnothing$, we obtain $0 = x - x \\in I$, $-x = 0 - x \\in I$, and $x + y = x - (-y) \\in I$. By induction, $qd \\in I$ for all $q \\in \\mathbb{Z}$ whenever $d \\in I$, so $d\\mathbb{Z} \\subseteq I$.',
        tag: 'idealA',
        chips: [
          { text: '$d \\in I \\Rightarrow d\\mathbb{Z} \\subseteq I$', tone: 'blue', tag: 'idealA' },
          { text: '$6\\mathbb{Z},\\; 10\\mathbb{Z}$', tone: 'violet', tag: 'idealB' },
        ],
      },
      {
        label: '2. Minimal positive generator via Well-Ordering',
        math: [
          'I = \\{0\\} \\implies I = 0\\mathbb{Z}; \\qquad I \\neq \\{0\\} \\implies I \\cap \\mathbb{Z}_{>0} \\neq \\varnothing \\implies d = \\min(I \\cap \\mathbb{Z}_{>0})',
          'x \\in I \\implies x = qd + r,\\; 0 \\le r < d \\implies r = x - qd \\in I \\implies r = 0 \\implies I = d\\mathbb{Z}',
        ],
        note: 'If $I = \\{0\\}$, then $I = 0\\mathbb{Z}$. Otherwise any nonzero $x \\in I$ places $|x| \\in I \\cap \\mathbb{Z}_{>0}$, so Def 1.1 supplies a least positive element $d = \\min(I \\cap \\mathbb{Z}_{>0})$.\n\nDividing any $x \\in I$ by $d$ gives $r = x - qd \\in I$ with $0 \\le r < d$, forcing $r = 0$ and hence $I = d\\mathbb{Z}$. Uniqueness of $d \\ge 0$ follows because $d$ is the least positive element of $I$, or $0$ when $I = \\{0\\}$.',
        isKeyManipulation: true,
        tag: 'gen',
        chips: [{ text: '$I = d\\mathbb{Z}$', tone: 'gold', tag: 'gen' }],
      },
      {
        label: '3. Sum of ideals and greatest common divisor',
        math: [
          'a_1\\mathbb{Z} + \\dots + a_k\\mathbb{Z} = \\gcd(a_1, \\dots, a_k)\\mathbb{Z}',
          '6\\mathbb{Z} + 10\\mathbb{Z} = 2\\mathbb{Z} \\quad (2 = 6(2) + 10(-1))',
        ],
        note: 'Since $a_1\\mathbb{Z} + \\dots + a_k\\mathbb{Z}$ is closed under subtraction and nonzero (as not all $a_i$ are $0$), its unique positive generator $d$ divides every $a_i$ while being an integer linear combination of them, so $d = \\gcd(a_1, \\dots, a_k)$ by Thm 1.8(e).',
        isKeyManipulation: true,
        tag: 'sum',
        chips: [{ text: '$a\\mathbb{Z} + b\\mathbb{Z} = \\gcd(a,b)\\mathbb{Z}$', tone: 'green', tag: 'sum' }],
      },
      {
        label: '4. Intersection of ideals and least common multiple',
        math: [
          'a\\mathbb{Z} \\cap b\\mathbb{Z} = \\operatorname{lcm}(a, b)\\mathbb{Z}',
          '6\\mathbb{Z} \\cap 10\\mathbb{Z} = 30\\mathbb{Z} = \\{\\dots, -30, 0, 30, 60, \\dots\\}',
        ],
        note: 'The intersection $a\\mathbb{Z} \\cap b\\mathbb{Z}$ consists of all common multiples of $a$ and $b$, is closed under subtraction, and contains $|ab| > 0$. Its minimal positive generator is therefore $\\operatorname{lcm}(a, b)$, proving that $\\operatorname{lcm}(a, b)$ divides every common multiple.',
        tag: 'inter',
        chips: [{ text: '$a\\mathbb{Z} \\cap b\\mathbb{Z} = \\operatorname{lcm}(a,b)\\mathbb{Z}$', tone: 'violet', tag: 'inter' }],
      },
    ],
    takeaway:
      'Recognizing that a subset of $\\mathbb{Z}$ is closed under subtraction reduces it immediately to $d\\mathbb{Z}$, a clean observation used in ISI UGB 2021 Q2 (`L2.8`) and CMI 2016 A7 (`L2.3`).',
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
          'd_1 = \\gcd(a, b),\\; a = d_1 u,\\; b = d_1 v \\implies \\gcd(a, bc) = d_1\\gcd(u, vc) = d_1\\gcd(u, c) = \\gcd(a, b)\\gcd(a, c)',
        ],
        note: 'For part (d), suppose $c \\mid xz$ and $c \\mid y$ with $\\gcd(x, y) = 1$. Any common divisor of $c$ and $x$ divides $\\gcd(x, y) = 1$, so $\\gcd(c, x) = 1$. Euclid’s Lemma from Thm 1.8d then gives $c \\mid z$, matching the common divisors of $(z, y)$.\n\nFor part (b), write $a = d_1 u$ and $b = d_1 v$ with $d_1 = \\gcd(a, b)$ and $\\gcd(u, v) = 1$. Scaling by Thm 1.11a gives $\\gcd(a, bc) = d_1 \\gcd(u, vc)$, and coprime elimination strips $v$ to leave $d_1 \\gcd(u, c)$.\n\nFinally, since $d_1 \\mid b$ and $\\gcd(b, c) = 1$, we have $\\gcd(d_1, c) = 1$. Restoring $d_1$ inside gives $d_1 \\gcd(d_1 u, c) = \\gcd(a, b)\\gcd(a, c)$.',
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
        note: 'Since $a^n - b^n$ divides $a^{qn} - b^{qn}$, Lemma 1.9 reduces the $\\gcd$ to $\\gcd(b^{qn}(a^r - b^r), a^n - b^n)$. From $\\gcd(a, b) = 1$, we have $\\gcd(b, a^n - b^n) = \\gcd(b, a^n) = 1$, so Lem 1.16(a, d) strips the coprime factor $b^{qn}$ (when $q = 0$, $b^0 = 1$ drops out immediately) and leaves $\\gcd(a^r - b^r, a^n - b^n)$.',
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
      'Do not apply this identity to sums $a^m + 1$ and $a^n + 1$ (as `WE 1.25` shows, $\\gcd(a^m + 1, a^n + 1)$ depends on whether $v_2(m) = v_2(n)$), and do not drop the coprimality hypothesis $\\gcd(a, b) = 1$: for $a = 4, b = 2, m = 3, n = 2$, we have $\\gcd(4^3 - 2^3, 4^2 - 2^2) = \\gcd(56, 12) = 4 \\neq 4^1 - 2^1 = 2$.',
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
    title: 'Fibonacci Strong Divisibility: gcd(F_m, F_n) = F_{gcd(m,n)}',
    kind: 'Lem',
    stage: 'L2',
    mode: 'algebraic',
    source: 'Burton §14.2 / Titu 104',
    priority: 'essential',
    page: 24,
    statement:
      'Let $F_0 = 0, F_1 = 1, F_{k+2} = F_{k+1} + F_k$ be the Fibonacci sequence. Then for all positive integers $m, n$, $\\gcd(F_m, F_n) = F_{\\gcd(m,n)}$. In particular, $m \\mid n \\iff F_m \\mid F_n$ (for $m \\ge 3$).',
    keyIdea:
      'Combine three ingredients: consecutive Fibonacci numbers are coprime, $F_{u+v} = F_{u-1}F_v + F_u F_{v+1}$, and coprime-factor elimination reduces $\\gcd(F_{u+v}, F_u)$ to $\\gcd(F_v, F_u)$ so Euclid runs on the indices.',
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
        math: ['F_{u+v} = F_{u-1}F_v + F_u F_{v+1} \\qquad (u \\ge 1,\\; v \\ge 0)'],
        note: 'Fix $u \\ge 1$ and induct on $v \\ge 0$. For $v = 0$, $F_u = F_{u-1}\\cdot 0 + F_u\\cdot 1$; for $v = 1$, $F_{u+1} = F_{u-1} + F_u$. Adding the identities for $v$ and $v + 1$ establishes the case $v + 2$.',
        isKeyManipulation: true,
        tag: 'fib-add',
        chips: [{ text: '$F_{u+v} = F_{u-1}F_v + F_u F_{v+1}$', tone: 'gold', tag: 'fib-add' }],
      },
      {
        label: '3. Euclidean descent on the indices',
        math: [
          '\\gcd(F_{u+v}, F_u) = \\gcd(F_{u-1}F_v + F_u F_{v+1},\\; F_u) = \\gcd(F_{u-1}F_v, F_u)',
          '\\gcd(F_{u-1}, F_u) = 1 \\xrightarrow{\\text{Lem 1.16(d)}} \\gcd(F_{u+v}, F_u) = \\gcd(F_v, F_u)',
          '\\text{Iterate } m = qn + r \\implies \\gcd(F_m, F_n) = \\gcd(F_{\\gcd(m,n)}, F_0) = F_{\\gcd(m,n)}',
        ],
        note: 'Modulo $F_u$, the term $F_u F_{v+1}$ vanishes, leaving $\\gcd(F_{u+v}, F_u) = \\gcd(F_{u-1}F_v, F_u)$. Since $\\gcd(F_{u-1}, F_u) = 1$, Lem 1.16d drops $F_{u-1}$ to give $\\gcd(F_v, F_u)$. Iterating Euclid’s divisions on $(m, n)$ then reaches $\\gcd(F_{\\gcd(m, n)}, F_0) = F_{\\gcd(m, n)}$.\n\nBecause $F_k$ increases strictly for $k \\ge 2$ with $F_2 = 1 < F_3 = 2$, for every $m \\ge 3$ we obtain $F_m \\mid F_n \\iff F_{\\gcd(m, n)} = F_m \\iff \\gcd(m, n) = m \\iff m \\mid n$.',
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
          'g \\mid (an + b) \\;\\land\\; g \\mid (cn + d) \\implies g \\mid \\bigl(c(an + b) - a(cn + d)\\bigr) = bc - ad',
          '\\therefore\\; \\gcd(an + b,\\; cn + d) \\mid |ad - bc|',
        ],
        note: 'Let $g = \\gcd(an + b, cn + d)$. Cross-multiplying by the leading coefficients $c$ and $a$ cancels the $n$-term in $c(an + b) - a(cn + d) = bc - ad$, so by Theorem 1.5(g) we obtain $g \\mid |ad - bc|$.',
        isKeyManipulation: true,
        tag: 'poly-det',
        chips: [{ text: '$\\gcd(an+b, cn+d) \\mid |ad-bc|$', tone: 'blue', tag: 'poly-det' }],
      },
      {
        label: '2. Scaling and eliminating n for polynomials (b)(i)–(ii)',
        math: [
          'a^m P(n) - a^m P\\!\\left(-\\frac{b}{a}\\right) = \\sum_{k=1}^m c_k a^{m-k}\\bigl((an)^k - (-b)^k\\bigr) \\quad \\text{is divisible by } an + b',
          '\\gcd(a, b) = 1 \\implies \\gcd(a, an + b) = 1 \\implies \\gcd(P(n), an + b) = \\gcd\\!\\left(a^m P(-b/a),\\; an + b\\right)',
        ],
        note: 'Since $an - (-b) = an + b$ divides $(an)^k - (-b)^k$ for every $k \\ge 1$, the integer $R = a^m P(-b/a)$ satisfies $(an + b) \\mid (a^m P(n) - R)$, which forces $\\gcd(P(n), an + b) \\mid R$.\n\nWhen $\\gcd(a, b) = 1$, we have $\\gcd(a, an + b) = 1$, so Lemma 1.16d strips every prime factor of $a$ from $R$. In the root case $R = 0$, $(an + b) \\mid a^m P(n)$ implies $(an + b) \\mid P(n)$ by Euclid’s Lemma (Thm 1.8d), making the $\\gcd$ equal $|an + b|$.',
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
      'Proving $d \\mid R$ gives only an upper bound on the $\\gcd$. Always check attainability by finding an $n$ with both $d \\mid (an + b)$ and $d \\mid P(n)$ (note that $an + b \\equiv 0 \\pmod{R}$ guarantees $R \\mid P(n)$ only after all factors of $a$ are stripped under $\\gcd(a, b) = 1$).',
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
    source: 'Lamé (1844) / Burton §2.3',
    priority: 'essential',
    statement:
      'If the Euclidean Algorithm on integers $a > b > 0$ performs $n$ division steps to reach remainder $0$, then $b \\ge F_{n+1}$ (the $(n+1)$-th Fibonacci number, with $F_1 = 1, F_2 = 1, F_3 = 2, \\dots$). Consequently, the number of division steps is at most $5$ times the number of base-10 digits of $b$.',
    keyIdea:
      'Bound the remainders from the bottom up: taking the smallest permissible quotients ($q_n \\ge 2$ at the end and $q_i \\ge 1$ earlier) forces the remainders to grow at least as fast as the Fibonacci sequence.',
    whyItWorks:
      'Every two Euclidean steps reduce the remainder by at least a factor of $2$ ($r_{k+2} < \\frac{1}{2} r_k$). Consecutive Fibonacci numbers $(F_{n+2}, F_{n+1})$ force every quotient except the last to equal $1$ (with final quotient $q_n = 2$), yet even Fibonacci numbers grow exponentially like $\\phi^n \\approx 1.618^n$.',
    steps: [
      {
        label: '1. Lower bounds at the bottom of the algorithm',
        math: [
          'r_{-1} = a,\\; r_0 = b,\\; r_{n-1} > 0,\\; r_n = 0',
          'n = 1: \\; b \\ge 1 = F_2,\\; a = q_1 b \\ge 2 = F_3; \\qquad n \\ge 2: \\; r_{n-1} \\ge 1 = F_2,\\; r_{n-2} = q_n r_{n-1} \\ge 2 = F_3',
        ],
        note: 'Suppose the algorithm finishes in $n$ steps with $r_n = 0$. If $n = 1$, then $a > b > 0$ and $b \\mid a$ force $q_1 \\ge 2$, giving $b \\ge 1 = F_2$ and $a \\ge 2 = F_3$. For $n \\ge 2$, $r_{n-2} > r_{n-1} \\ge 1$ and $r_{n-1} \\mid r_{n-2}$ similarly force $q_n \\ge 2$, so $r_{n-1} \\ge F_2$ and $r_{n-2} \\ge F_3$.',
        tag: 'lame-base',
        chips: [{ text: '$r_{n-1} \\ge F_2,\\; r_{n-2} \\ge F_3$', tone: 'blue', tag: 'lame-base' }],
      },
      {
        label: '2. Backward induction to the Fibonacci sequence',
        math: [
          'r_{k-1} = q_{k+1} r_k + r_{k+1} \\ge 1 \\cdot r_k + r_{k+1} \\ge F_{n+1-k} + F_{n-k} = F_{n+2-k} \\quad (n \\ge 2,\\; k = n-2, \\dots, 0)',
        ],
        note: 'Every earlier quotient satisfies $q_{k+1} \\ge 1$, so backward induction gives $r_{k-1} = q_{k+1}r_k + r_{k+1} \\ge F_{n+1-k} + F_{n-k} = F_{n+2-k}$. Evaluating at $k = 1$ and $k = 0$ yields $b = r_0 \\ge F_{n+1}$ and $a = r_{-1} \\ge F_{n+2}$.',
        isKeyManipulation: true,
        tag: 'lame-ind',
        chips: [{ text: '$b \\ge F_{n+1},\\; a \\ge F_{n+2}$', tone: 'gold', tag: 'lame-ind' }],
      },
      {
        label: '3. Converting exponential growth into a digit bound',
        math: [
          '\\phi = \\frac{1 + \\sqrt{5}}{2} \\implies F_{n+1} \\ge \\phi^{n-1} \\; (\\text{strict for } n \\ge 2), \\qquad \\phi^{n-1} \\le b < 10^d',
          '\\phi^5 > 10 \\implies \\log_{10}(\\phi) > \\frac{1}{5} \\implies \\frac{n - 1}{5} < d \\implies n - 1 < 5d \\implies n \\le 5d',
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
