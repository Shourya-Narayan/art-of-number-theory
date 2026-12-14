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
      'Discrete nonnegative integers cannot descend forever; any nonempty set of nonnegative integers hits a hard floor $m \\in S$.',
    steps: [
      {
        label: '1. Axiom Statement',
        math: ['S \\subseteq \\mathbb{Z}_{\\ge 0},\\; S \\neq \\varnothing \\implies \\exists\\, m \\in S\\text{ with } m \\le s\\;(\\forall\\, s \\in S)'],
        note: 'Equivalently, every strictly decreasing sequence in $\\mathbb{Z}_{\\ge 0}$ must terminate in finitely many steps.',
        tag: 'wop-axiom',
        chips: [
          { text: '$S \\subseteq \\mathbb{Z}_{\\ge 0}$', tone: 'blue', tag: 'wop-axiom' },
          { text: '$\\exists\\, \\min S$', tone: 'green', tag: 'wop-axiom' },
        ],
      },
      {
        label: '2. Concrete Verification',
        math: [
          'S = \\{n^2 - 7n + 15 : n \\in \\mathbb{Z}_{\\ge 0}\\} = \\{15, 9, 5, 3, 3, 5, 9, \\dots\\}',
          '\\min S = 3 \\quad (\\text{attained at } n \\in \\{3, 4\\})',
        ],
        note: 'Completing the square gives $(n - 7/2)^2 + 11/4$; since $n \\in \\mathbb{Z}$, $|n - 7/2| \\ge 1/2$, so $(n - 7/2)^2 + 11/4 \\ge 1/4 + 11/4 = 3$, achieving $\\min S = 3$.',
        tag: 'wop-ex',
        chips: [{ text: '$\\min(n^2-7n+15) = 3$', tone: 'gold', tag: 'wop-ex' }],
      },
      {
        label: '3. Counterexample in Q',
        math: ['T = \\left\\{\\frac{1}{n} : n \\in \\mathbb{Z}_{>0}\\right\\} \\subseteq \\mathbb{Q}_{>0} \\implies \\inf T = 0 \\notin T'],
        note: 'WOP fails over $\\mathbb{Q}_{>0}$ and $\\mathbb{R}_{>0}$ because positive rationals can decrease indefinitely without reaching a minimum.',
        isKeyManipulation: true,
        tag: 'wop-fail',
        chips: [{ text: '$\\{1/n\\}$ has no min in $\\mathbb{Q}_{>0}$', tone: 'red', tag: 'wop-fail' }],
      },
    ],
    takeaway:
      'Well-Ordering is the engine of minimal-counterexample (infinite descent) proofs: to show $P(n)$ holds for all $n$, assume the failure set $S$ is nonempty and contradict the existence of $m = \\min S$.',
    pitfall:
      'Always verify TWO hypotheses before invoking WOP: (1) $S$ is nonempty, and (2) $S$ is bounded below in $\\mathbb{Z}$ (or contained in $\\mathbb{Z}_{\\ge 0}$).',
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
      'Put the counterexample set $T$ in $\\mathbb{Z}_{\\ge 0}$ and pick its minimal criminal $m = \\min T$ via Well-Ordering to trigger an immediate contradiction.',
    steps: [
      {
        label: '1. Archimedean via WOP',
        math: [
          '\\text{Suppose } na < b\\;(\\forall n \\ge 1).\\quad S = \\{b - na : n \\in \\mathbb{Z}_{>0}\\} \\subseteq \\mathbb{Z}_{>0}',
          'm = b - n_0 a = \\min S \\implies b - (n_0 + 1)a = m - a < m,\\; m - a \\in S\\;\\text{ (contradiction!)}',
        ],
        note: 'If $na$ could never reach $b$, the gaps $b - na$ would stay positive forever; stepping once more from $n_0$ to $n_0 + 1$ shrinks the supposed smallest gap $m$ to $m - a < m$, breaking Well-Ordering.',
        isKeyManipulation: true,
        tag: 'arch-wop',
        chips: [
          { text: '$S = \\{b - na\\}$', tone: 'blue', tag: 'arch-wop' },
          { text: '$m - a < m$', tone: 'red', tag: 'arch-wop' },
        ],
      },
      {
        label: '2. Minimal Criminal for Induction',
        math: [
          'T = \\mathbb{Z}_{\\ge n_0} \\setminus S \\neq \\varnothing \\implies T - n_0 \\subseteq \\mathbb{Z}_{\\ge 0} \\implies m = \\min T > n_0',
          '\\{n_0, \\dots, m-1\\} \\subseteq S \\implies m = (m-1)+1 \\in S\\;\\text{ (contradiction!)}',
        ],
        note: 'Shifting $T - n_0 \\subseteq \\mathbb{Z}_{\\ge 0}$ lets Def 1.1 pick $m = \\min T$; since $n_0 \\in S$, we have $m > n_0$, so $m - 1 \\in S$ forces $m \\in S$.',
        isKeyManipulation: true,
        tag: 'min-crim',
        chips: [{ text: '$m = \\min(\\mathbb{Z}_{\\ge n_0}\\setminus S)$', tone: 'gold', tag: 'min-crim' }],
      },
      {
        label: '3. Strong Induction & Full Equivalence',
        math: [
          '\\text{WOP} \\implies \\text{First Induction} \\implies \\text{Strong Induction} \\implies \\text{WOP}',
          'U \\subseteq \\mathbb{Z}_{\\ge 0} \\text{ has no } \\min \\implies \\forall n \\ge 0,\\; (\\{0,\\dots,n-1\\}\\cap U = \\varnothing \\Rightarrow n \\notin U) \\implies U = \\varnothing',
        ],
        note: 'First Induction implies Strong Induction via $A = \\{k : \\{n_0,\\dots,k\\}\\subseteq S\\}$. Conversely, if $U \\subseteq \\mathbb{Z}_{\\ge 0}$ has no minimum, strong induction shows $n \\notin U$ for all $n \\ge 0$, forcing $U = \\varnothing$ and completing the equivalence.',
        tag: 'equiv',
        chips: [{ text: 'WOP ⇔ Induction', tone: 'green', tag: 'equiv' }],
      },
    ],
    takeaway:
      'Strong induction is your default tool whenever a problem splits $n$ into smaller pieces $a, b < n$ (prime factorization, Euclidean descent, Fibonacci bounds).',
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
      'Apply Well-Ordering to the set $S = \\{a - bx \\ge 0 : x \\in \\mathbb{Z}\\}$ of nonnegative remainders; its minimum $r$ must satisfy $r < |b|$.',
    steps: [
      {
        label: '1. Construct Remainder Set',
        math: ['S = \\{a - bx : x \\in \\mathbb{Z},\\; a - bx \\ge 0\\} \\subseteq \\mathbb{Z}_{\\ge 0}'],
        note: 'Pick $x = -|a| \\cdot \\operatorname{sgn}(b)$: then $a - bx = a + |a|\\cdot|b| \\ge a + |a| \\ge 0$, proving $S \\neq \\varnothing$.',
        tag: 'rem-set',
        chips: [{ text: '$S = \\{a - bx \\ge 0\\}$', tone: 'blue', tag: 'rem-set' }],
      },
      {
        label: '2. Minimal Remainder Bound',
        math: [
          'r = \\min S = a - bq \\ge 0',
          '\\text{If } r \\ge |b|,\\text{ then } r\' = r - |b| = a - b(q \\pm 1) \\in S \\text{ with } 0 \\le r\' < r',
        ],
        note: 'If the smallest nonnegative remainder $r$ were still at least $|b|$, we could peel off one more copy of $|b|$ and land on a strictly smaller nonnegative remainder $r - |b| \\in S$, contradicting minimality.',
        isKeyManipulation: true,
        tag: 'min-rem',
        chips: [{ text: '$0 \\le r < |b|$', tone: 'gold', tag: 'min-rem' }],
      },
      {
        label: '3. Uniqueness & Odd-Square App',
        math: [
          'bq_1 + r_1 = bq_2 + r_2 \\implies |b|\\cdot|q_1 - q_2| = |r_2 - r_1| < |b| \\implies q_1 = q_2,\\; r_1 = r_2',
          '(2k+1)^2 = 4k(k+1) + 1 = 8m + 1',
        ],
        note: 'Uniqueness follows since the only multiple of $|b|$ strictly smaller than $|b|$ in magnitude is $0$. Dividing by $4$ or $2$ immediately shows every odd square is $8m+1$.',
        tag: 'unique',
        chips: [
          { text: '$|b||q_1-q_2| < |b|$', tone: 'green', tag: 'unique' },
          { text: '$(2k+1)^2 = 8m+1$', tone: 'violet', tag: 'unique' },
        ],
      },
    ],
    takeaway:
      'The remainder is ALWAYS nonnegative ($0 \\le r < |b|$), even when $a < 0$ or $b < 0$. This canonically partitions $\\mathbb{Z}$ into $|b|$ residue classes.',
    pitfall:
      'Negative dividends trap careless solvers: $-23 = 5(-5) + 2$ (NOT $5(-4) - 3$), and $-23 = (-7)(4) + 5$ since $0 \\le 5 < |-7| = 7$.',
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
      'Rewrite every divisibility statement $a \\mid b$ immediately into an algebraic integer equation $b = ac$; avoid fractions until divisibility is proven.',
    steps: [
      {
        label: '1. Multiplicative Witness',
        math: ['a \\mid b \\iff \\exists\\, c \\in \\mathbb{Z}\\text{ such that } b = ac \\quad (a \\neq 0)'],
        note: 'Keep the two symbols separate: $a \\mid b$ is a yes/no sentence ("$b$ is an integer multiple of $a$"), whereas $b/a$ is a fraction. Turning $a \\mid b$ into $b = ac$ keeps every equation inside $\\mathbb{Z}$.',
        tag: 'div-def',
        chips: [{ text: '$a \\mid b \\iff b = ac$', tone: 'blue', tag: 'div-def' }],
      },
      {
        label: '2. Zero & Unit Edge Cases',
        math: ['a \\mid 0\\;(\\forall a \\neq 0)\\text{ since } 0 = a\\cdot 0, \\qquad \\pm 1 \\mid b\\;(\\forall b \\in \\mathbb{Z})'],
        note: 'Because $0 = a \\cdot 0$, every nonzero integer divides $0$ cleanly; conversely, $0 \\cdot c$ is always $0$, so $0$ can never divide a nonzero number $b$.',
        tag: 'div-zero',
        chips: [{ text: '$a \\mid 0$ always ($a\\neq 0$)', tone: 'green', tag: 'div-zero' }],
      },
      {
        label: '3. Sign Invariance & Cancellation Caution',
        math: [
          'a \\mid b \\iff (-a) \\mid b \\iff a \\mid (-b), \\qquad 6 \\mid 4 \\cdot 3 \\text{ yet } 6 \\nmid 4,\\; 6 \\nmid 3',
        ],
        note: 'Negating either integer only flips the sign of $c$ in $b = ac$, so divisibility ignores signs. However, $a \\mid bc$ does NOT imply $a \\mid b$ or $a \\mid c$ unless $\\gcd(a, b) = 1$ (Euclid\'s Lemma, Thm 1.8).',
        isKeyManipulation: true,
        tag: 'div-trap',
        chips: [{ text: '$a\\mid bc \\not\\Rightarrow a\\mid b\\text{ or }c$', tone: 'red', tag: 'div-trap' }],
      },
    ],
    takeaway:
      'Never write $a / b$ when you mean $a \\mid b$. Translating $a \\mid b$ into $b = ac$ turns divisibility logic into elementary algebra.',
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
      'Linearity $a \\mid b,\\, a \\mid c \\Rightarrow a \\mid (bx + cy)$ and the Size Bound $|a| \\le |b|$ (when $b \\neq 0$) are the two workhorses of all Olympiad divisibility eliminations.',
    steps: [
      {
        label: '1. Order & Unit Laws (a)–(e)',
        math: [
          'b = ar,\\; a = bs \\implies a = ars \\implies rs = 1 \\implies r,s \\in \\{\\pm 1\\} \\implies a = \\pm b',
          'b = ar,\\; c = bs \\implies c = a(rs) \\implies a \\mid c',
        ],
        note: 'Reflexivity, transitivity, products, and antisymmetry up to sign follow directly from substituting witnesses.',
        tag: 'div-laws',
        chips: [{ text: '$a\\mid b,\\, b\\mid a \\iff a = \\pm b$', tone: 'blue', tag: 'div-laws' }],
      },
      {
        label: '2. Size Bound (f)',
        math: ['a \\mid b,\\; b \\neq 0 \\implies b = ac\\text{ with } |c| \\ge 1 \\implies |a| \\le |a|\\cdot|c| = |b|'],
        note: 'The moment you prove $D \\mid K$ with a nonzero constant $K$, the possibilities for $D$ become finite!',
        isKeyManipulation: true,
        tag: 'size-bound',
        chips: [{ text: '$b \\neq 0 \\Rightarrow |a| \\le |b|$', tone: 'gold', tag: 'size-bound' }],
      },
      {
        label: '3. Linearity Law (g)',
        math: ['b = ar,\\; c = as \\implies bx + cy = a(rx + sy) \\implies a \\mid (bx + cy)'],
        note: 'Choose integer multipliers $x, y$ strategically to cancel the variable $n$ and leave a pure constant!',
        isKeyManipulation: true,
        tag: 'linearity',
        chips: [{ text: '$a \\mid (bx + cy)$', tone: 'green', tag: 'linearity' }],
      },
    ],
    takeaway:
      'To bound $\\gcd(f(n), g(n))$, use Linearity (g) to eliminate $n$ into a nonzero constant $K$, then apply Size Bound (f) to conclude $d \\mid K$ so $d \\le |K|$.',
    pitfall:
      'In Size Bound (f), you MUST verify $b \\neq 0$! If $b = 0$, then $a \\mid 0$ imposes no upper bound on $|a|$.',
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
      'Distinguish sharply between mutually coprime and pairwise coprime; CRT and product divisibility require PAIRWISE coprimality.',
    steps: [
      {
        label: '1. GCD Definition & Boundary',
        math: ['d = \\gcd(a,b) > 0: \\quad d \\mid a,\\; d \\mid b, \\quad \\text{and } (c \\mid a,\\, c \\mid b \\Rightarrow c \\le d)', '\\gcd(a, 0) = |a|\\quad (a \\neq 0)'],
        note: 'Every common divisor of $a, b$ is bounded above by $\\max(|a|, |b|)$, so the greatest common divisor exists and is positive.',
        tag: 'gcd-def',
        chips: [{ text: '$\\gcd(a,0) = |a|$', tone: 'blue', tag: 'gcd-def' }],
      },
      {
        label: '2. Mutually vs. Pairwise Coprime',
        math: [
          '(6, 10, 15): \\quad \\gcd(6, 10, 15) = 1 \\quad (\\text{mutually coprime})',
          '\\gcd(6,10)=2,\\; \\gcd(10,15)=5,\\; \\gcd(6,15)=3 \\quad (\\text{NOT pairwise coprime!})',
        ],
        note: 'Pairwise coprime is much stronger: in $(6, 10, 15)$ no single prime divides all three at once, yet every pair shares a prime ($2$, $3$, or $5$), so their product $900$ does not divide their common multiple $30$.',
        isKeyManipulation: true,
        tag: 'pairwise',
        chips: [{ text: '$(6,10,15)$ mutually $\\neq$ pairwise', tone: 'red', tag: 'pairwise' }],
      },
      {
        label: '3. Pairwise Coprime Product Rule',
        math: [
          '\\gcd(a_i, a_j) = 1\\; (i \\neq j) \\;\\land\\; a_i \\mid N \\;(\\forall i) \\implies (a_1 a_2 \\cdots a_k) \\mid N',
        ],
        note: 'Whenever moduli are pairwise coprime, no prime can appear in two different $a_i$, so their prime-power budgets do not overlap and every $a_i \\mid N$ upgrades cleanly to product divisibility $(a_1\\cdots a_k) \\mid N$.',
        tag: 'pairwise-prod',
        chips: [{ text: 'Pairwise $\\Rightarrow \\prod a_i \\mid N$', tone: 'green', tag: 'pairwise-prod' }],
      },
    ],
    takeaway:
      'Whenever a theorem says "if $a_1,\\dots,a_k$ each divide $N$, then $a_1\\cdots a_k \\mid N$", check that the $a_i$ are PAIRWISE coprime, not merely mutually coprime.',
    pitfall:
      'For $(6,10,15)$, $30$ is divisible by $6, 10, 15$ even though $6\\cdot 10\\cdot 15 = 900 \\nmid 30$.',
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
      'Let $d$ be the LEAST positive integer in $S = \\{au + bv > 0 : u, v \\in \\mathbb{Z}\\}$ via Well-Ordering, then divide $a$ by $d$ to force remainder $r = 0$.',
    whyItWorks:
      'Think of walking along the number line using steps of size $a$ and $b$. The smallest positive step $d$ you can construct must measure out BOTH $a$ and $b$ evenly; otherwise the leftover remainder would be an even smaller reachable step!',
    steps: [
      {
        label: '1. Minimal Positive Combination',
        math: [
          'S = \\{au + bv : u,v \\in \\mathbb{Z},\\; au + bv > 0\\} \\neq \\varnothing \\quad (\\text{since } a^2 + b^2 > 0)',
          'd = \\min S = ax + by > 0',
        ],
        note: 'Since $a, b$ are not both zero, $a\\cdot a + b\\cdot b = a^2 + b^2 \\in S$, so WOP guarantees a minimum $d = ax + by$.',
        tag: 'bez-min',
        chips: [{ text: '$d = \\min\\{au+bv > 0\\}$', tone: 'blue', tag: 'bez-min' }],
      },
      {
        label: '2. Force d | a and d | b',
        math: [
          'a = qd + r,\\; 0 \\le r < d',
          'r = a - q(ax + by) = a(1 - qx) + b(-qy)',
          'r > 0 \\implies r \\in S\\text{ with } r < d\\; (\\text{contradiction!}) \\implies r = 0 \\implies d \\mid a',
        ],
        note: 'The magic is that the remainder $r = a - qd$ is STILL a linear combination of $a$ and $b$, so $r$ cannot be positive without beating the minimum $d$. Hence $r = 0$, giving $d \\mid a$, and symmetry gives $d \\mid b$.',
        isKeyManipulation: true,
        tag: 'bez-div',
        chips: [
          { text: '$r = a(1-qx)+b(-qy)$', tone: 'gold', tag: 'bez-div' },
          { text: '$r = 0 \\Rightarrow d \\mid a$', tone: 'green', tag: 'bez-div' },
        ],
      },
      {
        label: '3. Maximality & Ideal Equality',
        math: [
          'c \\mid a,\\; c \\mid b \\implies c \\mid (ax + by) = d \\implies c \\le d',
          'd \\mid a, b \\implies d \\mid (au + bv); \\qquad kd = a(kx) + b(ky) \\implies \\{au + bv : u,v \\in \\mathbb{Z}\\} = d\\mathbb{Z}',
        ],
        note: 'Every common divisor $c$ actually DIVIDES $d$, upgrading the order definition of $\\gcd$ to a divisibility property! Moreover, $d \\mid a, b$ puts every $au + bv$ in $d\\mathbb{Z}$, while $kd = a(kx) + b(ky)$ realizes every multiple of $d$, proving both inclusions.',
        tag: 'bez-ideal',
        chips: [
          { text: '$c \\mid a,b \\Rightarrow c \\mid d$', tone: 'violet', tag: 'bez-ideal' },
          { text: '$a\\mathbb{Z}+b\\mathbb{Z} = d\\mathbb{Z}$', tone: 'green', tag: 'bez-ideal' },
        ],
      },
    ],
    takeaway:
      'Bézout turns $\\gcd(a,b)$ from an inequality ("largest") into an algebraic equation $ax + by = d$, immediately unlocking Euclid\'s Lemma and every ideal proof.',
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
      'Multiply the Bézout unit equation $ax + by = 1$ by $c$ to get $c = a(cx) + (bc)y$: every part drops out in two lines.',
    steps: [
      {
        label: '1. Coprimality & Normalization (a, b)',
        math: [
          'ax + by = 1 \\implies \\forall c\\mid a,b:\\; c \\mid 1 \\implies \\gcd(a,b) = 1',
          'ax + by = d \\implies \\left(\\frac{a}{d}\\right)x + \\left(\\frac{b}{d}\\right)y = 1 \\implies \\gcd\\!\\left(\\frac{a}{d}, \\frac{b}{d}\\right) = 1',
        ],
        note: 'Dividing a pair by its $\\gcd$ always leaves a coprime pair; the standard "coprime parametrization" $a = du, b = dv$ with $\\gcd(u,v)=1$.',
        isKeyManipulation: true,
        tag: 'norm-coprime',
        chips: [{ text: '$a=du,\\, b=dv,\\, \\gcd(u,v)=1$', tone: 'blue', tag: 'norm-coprime' }],
      },
      {
        label: '2. Euclid\'s Lemma (d)',
        math: [
          'ax + by = 1 \\xrightarrow{\\times c} acx + (bc)y = c',
          'a \\mid acx \\;\\text{ and }\\; a \\mid bc \\implies a \\mid c',
        ],
        note: 'Multiplying $1 = ax + by$ by $c$ exposes $a$ in both terms. Without $\\gcd(a,b)=1$, this fails: $6 \\mid 4 \\cdot 3$, yet $6 \\nmid 4$ and $6 \\nmid 3$.',
        isKeyManipulation: true,
        tag: 'euclid-lem',
        chips: [
          { text: '$c = a(cx) + (bc)y$', tone: 'gold', tag: 'euclid-lem' },
          { text: '$a \\mid bc,\\, \\gcd(a,b)=1 \\Rightarrow a \\mid c$', tone: 'green', tag: 'euclid-lem' },
        ],
      },
      {
        label: '3. Product Divisibility & Criterion (c, e)',
        math: [
          'c = ar,\\; b \\mid ar,\\; \\gcd(a,b)=1 \\xrightarrow{\\text{Euclid}} b \\mid r \\implies r = bs \\implies c = abs',
          'c \\mid a,\\; c \\mid b \\implies c \\mid (ax + by) = d; \\qquad \\text{converse: } d > 0,\\; c \\mid d \\implies c \\le |c| \\le d',
        ],
        note: 'Part (e) works both ways: Bézout gives $c \\mid d$, and conversely $d > 0$ with $c \\mid d$ forces $c \\le |c| \\le d$ by Thm 1.5(f), locking $d = \\gcd(a, b)$ purely by divisibility.',
        tag: 'prod-div',
        chips: [{ text: '$a\\mid c, b\\mid c, \\gcd=1 \\Rightarrow ab\\mid c$', tone: 'violet', tag: 'prod-div' }],
      },
    ],
    takeaway:
      'Master two instant reflexes: (1) write $a = du, b = dv$ with $\\gcd(u,v)=1$; (2) to prove $\\gcd(A,B)=1$, exhibit $Ax + By = 1$ explicitly.',
    pitfall:
      'Never cancel a factor from $a \\mid bc$ without checking $\\gcd(a,b) = 1$: e.g., $6 \\mid 4\\cdot 3$ gives neither $6 \\mid 4$ nor $6 \\mid 3$.',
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
      'Prove the set of common divisors of $(a, b)$ is IDENTICAL to the set of common divisors of $(b, r)$.',
    steps: [
      {
        label: '1. Forward Inclusion',
        math: ['c \\mid a \\;\\text{ and }\\; c \\mid b \\implies c \\mid (a - qb) = r'],
        note: 'Because $r = a - qb$ is an integer linear combination of $a$ and $b$, Linearity (Thm 1.5g) guarantees that any divisor shared by $a$ and $b$ automatically passes down to $r$.',
        tag: 'fwd-inc',
        chips: [{ text: '$c\\mid a,b \\Rightarrow c\\mid b,r$', tone: 'blue', tag: 'fwd-inc' }],
      },
      {
        label: '2. Reverse Inclusion',
        math: ['c \\mid b \\;\\text{ and }\\; c \\mid r \\implies c \\mid (qb + r) = a'],
        note: 'Going backward uses the exact same Linearity law on $a = qb + r$: any divisor shared by $b$ and $r$ reconstructs a divisor of $a$, so not a single common divisor is gained or lost.',
        tag: 'rev-inc',
        chips: [{ text: '$c\\mid b,r \\Rightarrow c\\mid a,b$', tone: 'gold', tag: 'rev-inc' }],
      },
      {
        label: '3. Equal Sets ⇒ Equal Maxima',
        math: ['\\operatorname{CD}(a,b) = \\operatorname{CD}(b,r) \\implies \\gcd(a, b) = \\gcd(b, r)'],
        note: 'Because $k$ can be ANY integer (even negative, not just the quotient $q$), we can add or subtract any multiple of one argument from the other.',
        isKeyManipulation: true,
        tag: 'gcd-inv',
        chips: [{ text: '$\\gcd(a,b) = \\gcd(a - kb, b)$', tone: 'green', tag: 'gcd-inv' }],
      },
    ],
    takeaway:
      'The most-used computational identity in Chapter 1: $\\gcd(a, b) = \\gcd(a - kb, b)$ works for ANY integer $k \\in \\mathbb{Z}$, allowing instant symbolic cancellation of variables.',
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
      'Strict descent $b > r_1 > r_2 > \\dots \\ge 0$ guarantees termination; Lem 1.9 keeps $\\gcd$ invariant at every step (geometrically, carving maximal squares from an $a \\times b$ rectangle leaves tiles of side $\\gcd(a,b)$).',
    whyItWorks:
      'Picture tiling an $a \\times b$ floor with the largest possible square tiles. Slicing off $b \\times b$ squares never changes which tile sizes fit the leftover strip, so the final square that fits cleanly is $\\gcd(a, b)$.',
    steps: [
      {
        label: '1. Rectangle Division & First Square Carving',
        math: ['a = q_1 b + r_1 \\quad (0 \\le r_1 < b), \\qquad \\gcd(a, b) = \\gcd(b, r_1)'],
        note: 'Carving $q_1$ maximal $b \\times b$ squares from an $a \\times b$ rectangle leaves a $b \\times r_1$ strip; by Lemma 1.9, any common tile side $d$ dividing $a$ and $b$ also divides $r_1$ and vice versa.',
        tag: 'euclid-rect',
        chips: [{ text: '$d\\mid a, d\\mid b \\iff d\\mid r_1$', tone: 'blue', tag: 'euclid-rect' }],
      },
      {
        label: '2. Strict Remainder Descent',
        math: ['b > r_1 > r_2 > \\dots > r_n > r_{n+1} = 0'],
        note: 'Since the remainders are strictly decreasing nonnegative integers, Well-Ordering forces some $r_{n+1} = 0$ in at most $b$ steps (in fact $O(\\log b)$ by Lamé, Thm 1.20).',
        tag: 'euclid-desc',
        chips: [{ text: '$b > r_1 > \\dots > r_n > 0$', tone: 'gold', tag: 'euclid-desc' }],
      },
      {
        label: '3. Chain Collapse to Exact d×d Tile',
        math: [
          '\\gcd(a, b) = \\gcd(b, r_1) = \\gcd(r_1, r_2) = \\dots = \\gcd(r_n, 0) = r_n',
          '56 = 2\\cdot 21 + 14, \\quad 21 = 1\\cdot 14 + 7, \\quad 14 = 2\\cdot 7 + 0 \\implies \\gcd(56, 21) = 7',
        ],
        note: 'Chaining Lemma 1.9 across every carving wave leaves the last nonzero remainder $r_n = \\gcd(a, b)$, which geometrically is the side length of the largest square tile fitting the entire $a \\times b$ rectangle.',
        isKeyManipulation: true,
        tag: 'euclid-chain',
        chips: [{ text: '$\\gcd(56,21) = \\gcd(21,14) = \\gcd(14,7) = 7$', tone: 'gold', tag: 'euclid-chain' }],
      },
      {
        label: '4. Extended Euclidean Algorithm',
        math: [
          '12378 = 4\\cdot 3054 + 162, \\quad 3054 = 18\\cdot 162 + 138, \\quad 162 = 1\\cdot 138 + 24',
          '138 = 5\\cdot 24 + 18, \\quad 24 = 1\\cdot 18 + 6, \\quad 18 = 3\\cdot 6 + 0',
          '6 = 132\\cdot 12378 - 535\\cdot 3054',
        ],
        note: 'Starting from $(x_{-1}, y_{-1}) = (1, 0)$ and $(x_0, y_0) = (0, 1)$, updating $x_{i+1} = x_{i-1} - q_{i+1} x_i$ and $y_{i+1} = y_{i-1} - q_{i+1} y_i$ keeps $r_i = ax_i + by_i$ in one forward pass without messy back-substitution.',
        isKeyManipulation: true,
        tag: 'ext-euclid',
        chips: [{ text: '$6 = 132(12378) - 535(3054)$', tone: 'green', tag: 'ext-euclid' }],
      },
    ],
    takeaway:
      'Every square-carving step $a = qb + r$ preserves the greatest common tile size $\\gcd(a,b)$; tracking the 3-column Extended Euclid table computes $ax + by = d$ cleanly.',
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
      'For Scaling, compare least positive linear combinations; for $\\gcd\\cdot\\operatorname{lcm} = ab$, write $d = \\gcd(a,b)$, $a = du$, $b = dv$ with $\\gcd(u,v)=1$ and show $m = duv$ is the least common multiple.',
    steps: [
      {
        label: '1. Scaling via Bézout Minima',
        math: [
          '\\gcd(ka, kb) = \\min\\{(ka)x + (kb)y > 0\\} = |k|\\cdot\\min\\{ax\' + by\' > 0\\} = |k|\\gcd(a,b)',
        ],
        note: 'Setting $(x\', y\') = (\\operatorname{sgn}(k)x, \\operatorname{sgn}(k)y)$ handles negative $k$ and bijects $\\mathbb{Z}^2$, so factoring $|k|$ out of the positive combinations scales the minimum by $|k|$.',
        tag: 'scale-law',
        chips: [{ text: '$\\gcd(ka,kb) = |k|\\gcd(a,b)$', tone: 'blue', tag: 'scale-law' }],
      },
      {
        label: '2. Coprime Parametrization',
        math: ['d = \\gcd(a,b), \\quad a = du,\\; b = dv \\quad \\text{with } \\gcd(u, v) = 1', 'm = \\frac{ab}{d} = duv = av = bu'],
        note: 'Because $a = du$ and $b = dv$, writing $m = duv$ displays $m = av$ (a multiple of $a$) and $m = bu$ (a multiple of $b$) simultaneously, without double-counting the shared factor $d$.',
        isKeyManipulation: true,
        tag: 'lcm-param',
        chips: [{ text: '$m = duv = ab/d$', tone: 'gold', tag: 'lcm-param' }],
      },
      {
        label: '3. Divisibility by m',
        math: [
          'a \\mid M,\\; b \\mid M \\implies M = ar = bs \\implies dur = dvs \\implies ur = vs',
          '\\gcd(u, v) = 1 \\xrightarrow{\\text{Euclid}} v \\mid r \\implies m = av \\mid ar = M',
        ],
        note: 'Every positive common multiple $M$ satisfies $m \\mid M$, so Size Bound (Thm 1.5(f)) forces $m \\le M$; thus $\\operatorname{lcm}(a,b) = m = ab/d$, i.e., $\\gcd(a,b)\\operatorname{lcm}(a,b) = ab$.',
        tag: 'lcm-fin',
        chips: [{ text: '$\\gcd(a,b)\\operatorname{lcm}(a,b) = ab$', tone: 'green', tag: 'lcm-fin' }],
      },
    ],
    takeaway:
      'Setting $a = du, b = dv$ with $\\gcd(u,v)=1$ simultaneously turns $\\gcd(a,b)=d$ and $\\operatorname{lcm}(a,b)=duv$ into clean multiplicative variables.',
    pitfall:
      'Do NOT generalize $\\gcd\\cdot\\operatorname{lcm} = abc$ to three integers! For $(2, 2, 2)$, $\\gcd\\cdot\\operatorname{lcm} = 2\\cdot 2 = 4 \\neq 8$.',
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
      'Let $a, b, c \\in \\mathbb{Z}$ with $a, b$ not both zero and $d = \\gcd(a, b)$. (a) $ax + by = c$ has integer solutions iff $d \\mid c$. (b) Given one particular solution $(x_0, y_0)$, all integer solutions are $(x, y) = (x_0 + \\frac{b}{d}t,\\, y_0 - \\frac{a}{d}t)$ for $t \\in \\mathbb{Z}$. (c) If $a, b > 0$, $d \\mid c$, and $c \\ge 0$ with $a\'=a/d, b\'=b/d, c\'=c/d$, the number of nonnegative integer solutions satisfies $N_{\\ge 0}(a,b;c) \\in \\{\\lfloor c\'/(a\'b\') \\rfloor,\\; \\lfloor c\'/(a\'b\') \\rfloor + 1\\}$.',
    keyIdea:
      'Subtract the particular solution $ax_0 + by_0 = c$ from $ax + by = c$, divide by $d = \\gcd(a,b)$ to make $(a\',b\')$ coprime, and apply Euclid\'s Lemma.',
    steps: [
      {
        label: '1. Solvability Criterion',
        math: ['d = \\gcd(a,b) = au + bv, \\quad c = dk \\implies a(uk) + b(vk) = c'],
        note: 'In the other direction, any integer pair $(x, y)$ satisfying $ax + by = c$ makes $c$ a linear combination of $a$ and $b$; since $d = \\gcd(a, b)$ divides both $a$ and $b$, it must divide $c$.',
        tag: 'dio-solv',
        chips: [{ text: '$d \\mid c \\iff \\text{solvable}$', tone: 'blue', tag: 'dio-solv' }],
      },
      {
        label: '2. Parametric Lattice Family',
        math: [
          'a(x - x_0) = -b(y - y_0) \\xrightarrow{\\div d} a\'(x - x_0) = -b\'(y - y_0),\\quad \\gcd(a\', b\') = 1',
          'x = x_0 + b\'t, \\qquad y = y_0 - a\'t \\qquad (t \\in \\mathbb{Z})',
          'a(x_0 + b\'t) + b(y_0 - a\'t) = (ax_0 + by_0) + (ab\' - ba\')t = c',
        ],
        note: 'If $b = 0$ (so $a\' = \\pm 1, b\' = 0$), then $x = x_0$ and $y = y_0 - a\'t$ sweeps $\\mathbb{Z}$ (symmetrically for $a = 0$). For $a, b \\neq 0$, Euclid\'s Lemma gives $b\' \\mid (x - x_0)$, forcing $x - x_0 = b\'t$ and $y - y_0 = -a\'t$; substituting back verifies $c$ identically.',
        isKeyManipulation: true,
        tag: 'dio-param',
        chips: [{ text: '$x = x_0 + \\frac{b}{d}t,\\; y = y_0 - \\frac{a}{d}t$', tone: 'gold', tag: 'dio-param' }],
      },
      {
        label: '3. Nonnegative Quadrant Constraint',
        math: [
          'x \\ge 0 \\;\\land\\; y \\ge 0 \\iff -\\frac{x_0}{b\'} \\le t \\le \\frac{y_0}{a\'}',
          '3x + 5y = 43:\\quad (x_0, y_0) = (1, 8) \\implies -\\frac{1}{5} \\le t \\le \\frac{8}{3} \\implies t \\in \\{0, 1, 2\\}',
        ],
        note: 'Requiring both coordinates $x = x_0 + b\'t$ and $y = y_0 - a\'t$ to be nonnegative restricts $t$ to the closed interval $[-x_0/b\', y_0/a\']$; for Fig 1.2 ($3x+5y=43$), this picks out $(1,8), (6,5), (11,2)$.',
        tag: 'dio-quad',
        chips: [{ text: '$3x+5y=43 \\to t \\in \\{0,1,2\\}$', tone: 'green', tag: 'dio-quad' }],
      },
      {
        label: '4. Interval Length & Exact Count',
        math: [
          'L = \\frac{y_0}{a\'} + \\frac{x_0}{b\'} = \\frac{a\'x_0 + b\'y_0}{a\'b\'} = \\frac{c\'}{a\'b\'}',
          'N_{\\ge 0}(a, b; c) \\in \\{\\lfloor L \\rfloor,\\; \\lfloor L \\rfloor + 1\\} \\quad (L = 43/15 \\approx 2.87 \\Rightarrow 3\\text{ solns})',
        ],
        note: 'Because $a\'x_0 + b\'y_0 = c\'$, the interval endpoints cancel and the width depends ONLY on $c\'/(a\'b\')$; any closed interval of length $L$ captures either $\\lfloor L \\rfloor$ or $\\lfloor L \\rfloor + 1$ integer parameters $t$.',
        isKeyManipulation: true,
        tag: 'dio-count',
        chips: [{ text: 'Length $= c\'/(a\'b\')$', tone: 'violet', tag: 'dio-count' }],
      },
    ],
    takeaway:
      'Every linear Diophantine line has step vector $(+b/d, -a/d)$, and the nonnegative solution count is ALWAYS $\\lfloor c\'/(a\'b\') \\rfloor$ or $\\lfloor c\'/(a\'b\') \\rfloor + 1$ when $c \\ge 0$.',
    pitfall:
      'The interval-length count requires $c \\ge 0$: if $c < 0$ with $a, b > 0$, the interval is empty ($N_{\\ge 0} = 0$), whereas $\\lfloor c\'/(a\'b\') \\rfloor < 0$.',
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
      'Let $a, b \\ge 2$ be integers with $\\gcd(a, b) = 1$ (if $a = 1$ or $b = 1$, every $n \\ge 0$ is already representable), and call $n \\in \\mathbb{Z}_{\\ge 0}$ representable if $n = ax + by$ for some $x, y \\in \\mathbb{Z}_{\\ge 0}$. Set $g = ab - a - b$. Then: (a) Symmetry Law: For every integer $n$ with $0 \\le n \\le g$, EXACTLY ONE of $n$ and $g - n$ is representable. (b) Frobenius Number: $g = ab - a - b$ is the largest non-representable integer, and every $n > g$ is representable. (c) Count of Non-Representables: Exactly $\\frac{(a-1)(b-1)}{2}$ nonnegative integers are non-representable.',
    keyIdea:
      'Shift any solution of $ax + by = n$ uniquely into the fundamental strip $0 \\le x \\le b - 1$; then $n$ is representable iff the corresponding $y \\ge 0$, and $n \\mapsto (ab - a - b) - n$ reflects $(x, y)$ across the strip boundary!',
    whyItWorks:
      'Every amount $n$ has ONE cheapest way to match $n \\pmod b$ using $a$-coins ($0 \\le x \\le b - 1$). You can pay $n$ iff the leftover $n - ax$ is non-negative, and pairing $n$ with $g - n$ flips that leftover sign cleanly!',
    steps: [
      {
        label: '1. Unique Fundamental Representative',
        math: ['n = ax + by \\quad \\text{with unique } x \\in \\{0, 1, \\dots, b - 1\\},\\; y \\in \\mathbb{Z}'],
        note: 'By Thm 1.12, shifting $(x, y) \\mapsto (x + bt, y - at)$ selects a unique $x \\in [0, b-1]$, maximizing $y$ among all integer solutions with $x \\ge 0$. Thus $n$ is representable $\\iff$ this unique $y \\ge 0$.',
        isKeyManipulation: true,
        tag: 'frob-strip',
        chips: [{ text: '$0 \\le x \\le b-1 \\Rightarrow y \\ge 0$', tone: 'blue', tag: 'frob-strip' }],
      },
      {
        label: '2. Largest Impossible & Threshold',
        math: [
          'ab - a - b = a(b - 1) + b(-1) \\implies y = -1 < 0 \\quad (\\text{impossible!})',
          'n > ab - a - b \\implies by = n - ax > (ab - a - b) - a(b - 1) = -b \\implies y \\ge 0',
        ],
        note: 'Since $y > -1$ and $y \\in \\mathbb{Z}$, we MUST have $y \\ge 0$, so every $n \\ge (a-1)(b-1)$ is representable!',
        isKeyManipulation: true,
        tag: 'frob-num',
        chips: [{ text: '$g(a,b) = ab - a - b$', tone: 'red', tag: 'frob-num' }],
      },
      {
        label: '3. Mirror Involution',
        math: [
          'g - n = (ab - a - b) - (ax + by) = a\\underbrace{(b - 1 - x)}_{\\in [0, b-1]} + b\\underbrace{(-1 - y)}_{y\'}',
          'y \\ge 0 \\iff y\' = -1 - y \\le -1 < 0',
        ],
        note: 'Reflecting $n \\mapsto g - n$ reverses the sign condition cleanly inside the fundamental strip: whenever $n$ has $y \\ge 0$ (reachable), its mirror partner $g - n$ has $y\' < 0$ (unreachable), and vice versa!',
        isKeyManipulation: true,
        tag: 'frob-sym',
        chips: [{ text: '$n \\leftrightarrow g - n$', tone: 'violet', tag: 'frob-sym' }],
      },
      {
        label: '4. Exact Gap Count',
        math: [
          '\\#\\{\\text{non-representable}\\} = \\frac{g + 1}{2} = \\frac{(a - 1)(b - 1)}{2}',
          '(a, b) = (4, 7) \\implies g = 17, \\quad \\#\\{\\text{gaps}\\} = \\frac{3 \\cdot 6}{2} = 9',
        ],
        note: 'Because $n \\leftrightarrow g - n$ pairs the $g + 1 = (a - 1)(b - 1)$ integers in $[0, g]$ into one hit and one gap each, exactly half fail; for Fig 1.3 $(4, 7)$, $g = 17$ and $9$ totals are impossible.',
        tag: 'frob-count',
        chips: [{ text: '$\\#\\text{gaps} = \\frac{(a-1)(b-1)}{2}$', tone: 'green', tag: 'frob-count' }],
      },
    ],
    takeaway:
      'The Frobenius Symmetry Law $n \\leftrightarrow (ab-a-b)-n$ is a 3-line proof of BOTH the threshold $ab-a-b$ AND the exact count $\\frac{(a-1)(b-1)}{2}$, and shows up verbatim in ISI/CMI combinatorics & coin problems.',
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
      'Call a nonempty set $I \\subseteq \\mathbb{Z}$ an **additive subgroup (ideal)** if it is closed under subtraction ($x, y \\in I \\implies x - y \\in I$). Every ideal $I \\subseteq \\mathbb{Z}$ is simply all multiples of one nonnegative integer: $I = d\\mathbb{Z}$ for a unique $d \\ge 0$. Consequently: (a) for integers $a_1, \\dots, a_k$ not all zero, $a_1\\mathbb{Z} + \\dots + a_k\\mathbb{Z} = \\gcd(a_1,\\dots,a_k)\\mathbb{Z}$, and (b) for nonzero integers $a, b$ (with $\\operatorname{lcm} > 0$), $a\\mathbb{Z} \\cap b\\mathbb{Z} = \\operatorname{lcm}(a, b)\\mathbb{Z}$.',
    keyIdea:
      'Closure under subtraction forces $0, -x, x+y, kx \\in I$. Take $d = \\min(I \\cap \\mathbb{Z}_{>0})$ via Well-Ordering and divide any $x \\in I$ by $d$: the remainder $r = x - qd \\in I$ must be $0$, locking $I = d\\mathbb{Z}$.',
    whyItWorks:
      'A set closed under subtraction acts like evenly spaced marks on a ruler: once you find the smallest positive gap $d$ in the set, every other element must land on an exact multiple of $d$, or else the remainder would create a smaller gap.',
    steps: [
      {
        label: '1. Subgroup Multiples & Closure',
        math: [
          'x, y \\in I \\implies 0 = x - x \\in I,\\; -x = 0 - x \\in I,\\; x + y = x - (0 - y) \\in I',
          '6\\mathbb{Z} = \\{\\dots, -6, 0, 6, 12, \\dots\\}, \\qquad 10\\mathbb{Z} = \\{\\dots, -10, 0, 10, 20, \\dots\\}',
        ],
        note: 'Any set $I \\subseteq \\mathbb{Z}$ closed under subtraction contains $0$, negatives, and all integer multiples $qd$ once $d \\in I$, so $d\\mathbb{Z} \\subseteq I$ for every generator $d$ inside $I$.',
        tag: 'pit-sub',
        chips: [{ text: '$d \\in I \\Rightarrow d\\mathbb{Z} \\subseteq I$', tone: 'blue', tag: 'pit-sub' }],
      },
      {
        label: '2. Minimal Positive Generator',
        math: [
          'I = \\{0\\} \\implies I = 0\\mathbb{Z}; \\qquad I \\neq \\{0\\} \\implies I \\cap \\mathbb{Z}_{>0} \\neq \\varnothing \\implies d = \\min(I \\cap \\mathbb{Z}_{>0})',
          'x \\in I \\implies x = qd + r,\\; 0 \\le r < d \\implies r = x - qd \\in I \\implies r = 0 \\implies I = d\\mathbb{Z}',
        ],
        note: 'Taking $d = \\min(I \\cap \\mathbb{Z}_{>0})$ via Well-Ordering and dividing any $x \\in I$ by $d$ puts the remainder $r = x - qd$ inside $I$; since $0 \\le r < d$, minimality forces $r = 0$, proving $I = d\\mathbb{Z}$.',
        isKeyManipulation: true,
        tag: 'pit-min',
        chips: [{ text: '$I = d\\mathbb{Z}$', tone: 'gold', tag: 'pit-min' }],
      },
      {
        label: '3. Ideal Sum Equals gcd',
        math: [
          'a_1\\mathbb{Z} + \\dots + a_k\\mathbb{Z} = \\gcd(a_1, \\dots, a_k)\\mathbb{Z}',
          '6\\mathbb{Z} + 10\\mathbb{Z} = 2\\mathbb{Z} \\quad (2 = 6(2) + 10(-1))',
        ],
        note: 'Because $a\\mathbb{Z} + b\\mathbb{Z}$ is closed under subtraction and contains $a$ and $b$, its minimal positive generator divides both $a$ and $b$ while remaining an integer combination $ax + by$, matching $\\gcd(a, b)\\mathbb{Z}$!',
        isKeyManipulation: true,
        tag: 'pit-sum',
        chips: [{ text: '$a\\mathbb{Z} + b\\mathbb{Z} = \\gcd(a,b)\\mathbb{Z}$', tone: 'green', tag: 'pit-sum' }],
      },
      {
        label: '4. Ideal Intersection Equals lcm',
        math: [
          'a\\mathbb{Z} \\cap b\\mathbb{Z} = \\operatorname{lcm}(a, b)\\mathbb{Z}',
          '6\\mathbb{Z} \\cap 10\\mathbb{Z} = 30\\mathbb{Z} = \\{\\dots, -30, 0, 30, 60, \\dots\\}',
        ],
        note: 'The intersection $a\\mathbb{Z} \\cap b\\mathbb{Z}$ is also closed under subtraction and holds all common multiples of $a$ and $b$, so its minimal positive generator is $\\operatorname{lcm}(a, b)$ and every common multiple is a multiple of $\\operatorname{lcm}(a, b)$.',
        tag: 'pit-cap',
        chips: [{ text: '$a\\mathbb{Z} \\cap b\\mathbb{Z} = \\operatorname{lcm}(a,b)\\mathbb{Z}$', tone: 'violet', tag: 'pit-cap' }],
      },
    ],
    takeaway:
      'Recognizing that a subset of $\\mathbb{Z}$ is closed under subtraction instantly collapses it to $d\\mathbb{Z}$; a clean shortcut on ISI UGB 2021 Q2 (`L2.8`) and CMI 2016 A7 (`L2.3`).',
    relations: [{ kind: 'requires', target: '1/thm-1.7' }],
  },
  {
    id: 'lem-1.16',
    chapter: 1,
    badge: 'Lem 1.16',
    title: 'Coprimality Toolkit',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Burton §2.3 / Titu 104',
    priority: 'both',
    page: 22,
    statement:
      'Assume the arguments of every $\\gcd$ below are not both zero. (a) Products & Powers: If $\\gcd(a, c) = \\gcd(b, c) = 1$, then $\\gcd(ab, c) = 1$; if $\\gcd(a, b) = 1$, then $\\gcd(a^m, b^n) = 1$ for all $m, n \\ge 1$. (b) Multiplicativity in One Argument: If $\\gcd(b, c) = 1$, then $\\gcd(a, bc) = \\gcd(a, b)\\cdot\\gcd(a, c)$. (c) Classical Coprime Forms (for $\\gcd(a,b)=1$): $\\gcd(a+b, ab) = 1$, $\\gcd(a+b, a-b) \\in \\{1, 2\\}$, $\\gcd(a+b, a^2-ab+b^2) \\in \\{1, 3\\}$. (d) Coprime-Factor Elimination: If $\\gcd(x, y) = 1$, then $\\gcd(xz, y) = \\gcd(z, y)$.',
    keyIdea:
      'Multiply Bézout equations for (a); apply Euclid\'s Lemma to split common divisors for (b) and (d); use $a^2-ab+b^2 = (a+b)^2 - 3ab$ for (c).',
    steps: [
      {
        label: '1. Product & Power Closure (a)',
        math: [
          '(ax_1 + cy_1)(bx_2 + cy_2) = (ab)(x_1x_2) + c(\\cdots) = 1 \\implies \\gcd(ab, c) = 1',
          '\\text{Inductively: } \\gcd(a, b) = 1 \\implies \\gcd(a^m, b^n) = 1',
        ],
        note: 'Multiplying two unit Bézout equations produces a unit Bézout equation for $(ab, c)$ directly: zero prime factorization needed!',
        isKeyManipulation: true,
        tag: 'cop-prod',
        chips: [{ text: '$\\gcd(a^m, b^n) = 1$', tone: 'blue', tag: 'cop-prod' }],
      },
      {
        label: '2. Coprime-Factor Elimination (d) & (b)',
        math: [
          '\\gcd(x, y) = 1 \\implies \\gcd(xz, y) = \\gcd(z, y) \\quad (y, z \\text{ not both } 0)',
          'd_1 = \\gcd(a, b),\\; a = d_1 a\',\\; b = d_1 b\' \\implies \\gcd(a, bc) = d_1\\gcd(a\', b\'c) = d_1\\gcd(a\', c) = \\gcd(a, b)\\gcd(a, c)',
        ],
        note: 'For (d), if $c \\mid xz$ and $c \\mid y$ with $\\gcd(x,y)=1$, then $\\gcd(c,x)=1$, so Euclid\'s Lemma forces $c \\mid z$, matching all common divisors. For (b), $\\gcd(b, c) = 1$ gives $\\gcd(d_1, c) = 1$; applying (d) twice via $\\gcd(a\', b\') = 1$ and $d_1$ yields $\\gcd(a\', b\'c) = \\gcd(a\', c) = \\gcd(a, c)$.',
        isKeyManipulation: true,
        tag: 'cop-elim',
        chips: [{ text: '$\\gcd(xz, y) = \\gcd(z, y)$', tone: 'gold', tag: 'cop-elim' }],
      },
      {
        label: '3. Classical Forms (c)',
        math: [
          'd = \\gcd(a+b, ab) \\implies d \\mid a(a+b)-ab = a^2 \\;\\land\\; d \\mid b^2 \\implies d \\mid \\gcd(a^2,b^2) = 1',
          '\\gcd(a+b, a-b) \\mid (a+b)\\pm(a-b) = 2a, 2b \\implies d \\mid 2',
          'a^2 - ab + b^2 = (a+b)^2 - 3ab \\implies \\gcd(a+b, a^2-ab+b^2) = \\gcd(a+b, 3ab) = \\gcd(a+b, 3) \\in \\{1, 3\\}',
        ],
        note: 'Rewriting $a^2 - ab + b^2 = (a + b)^2 - 3ab$ kills the $(a+b)^2$ term inside the $\\gcd$; because we already proved $\\gcd(a + b, ab) = 1$, Coprime-Factor Elimination strips $ab$ cleanly, leaving only $\\gcd(a + b, 3) \\in \\{1, 3\\}$!',
        isKeyManipulation: true,
        tag: 'cop-forms',
        chips: [
          { text: '$\\gcd(a+b,ab)=1$', tone: 'green', tag: 'cop-forms' },
          { text: '$\\gcd(a+b,a^2-ab+b^2) \\in \\{1,3\\}$', tone: 'violet', tag: 'cop-forms' },
        ],
      },
    ],
    takeaway:
      'Coprime-Factor Elimination $\\gcd(xz, y) = \\gcd(z, y)$ when $\\gcd(x,y)=1$ is the secret razor behind exponential, Fibonacci, and polynomial GCD reductions.',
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
      'Write $m = qn + r$ and split $a^{qn+r} - b^{qn+r} = a^r(a^{qn} - b^{qn}) + b^{qn}(a^r - b^r)$; since $a^n - b^n$ divides the first term and is coprime to $b^{qn}$, Euclidean descent moves directly into the EXPONENTS!',
    steps: [
      {
        label: '1. Exponent Division Split',
        math: [
          'm = qn + r \\quad (0 \\le r < n)',
          'a^{qn+r} - b^{qn+r} = a^r(a^{qn} - b^{qn}) + b^{qn}(a^r - b^r)',
        ],
        note: 'Adding and subtracting the bridge term $a^r b^{qn}$ is the exact algebraic trick that exposes a clean factor of $a^{qn} - b^{qn}$ (divisible by $a^n - b^n$) plus a leftover scaled by $b^{qn}$.',
        isKeyManipulation: true,
        tag: 'exp-split',
        chips: [{ text: '$a^r(a^{qn}-b^{qn}) + b^{qn}(a^r-b^r)$', tone: 'gold', tag: 'exp-split' }],
      },
      {
        label: '2. Strip Multiple & Coprime Factor',
        math: [
          '(a^n - b^n) \\mid (a^{qn} - b^{qn}) \\implies \\gcd(a^m - b^m, a^n - b^n) = \\gcd(b^{qn}(a^r - b^r),\\; a^n - b^n)',
          '\\gcd(a, b) = 1 \\implies \\gcd(b, a^n - b^n) = \\gcd(b, a^n) = 1 \\xrightarrow{\\text{Lem 1.16(a)}} \\gcd(b^{qn}, a^n - b^n) = 1',
          '\\xrightarrow{\\text{Lem 1.16(d)}} \\gcd(a^m - b^m, a^n - b^n) = \\gcd(a^r - b^r, a^n - b^n)',
        ],
        note: 'Because $\\gcd(b, a^n - b^n) = \\gcd(b, a^n) = 1$, Lem 1.16(a) keeps $\\gcd(b^{qn}, a^n - b^n) = 1$ ($q = 0$ gives $b^0 = 1$ trivially), so $b^{qn}$ vanishes by Coprime-Factor Elimination, turning $(m, n)$ into $(n, r)$!',
        isKeyManipulation: true,
        tag: 'exp-strip',
        chips: [{ text: '$(m, n) \\to (n, r)$', tone: 'blue', tag: 'exp-strip' }],
      },
      {
        label: '3. Terminate at gcd(m, n)',
        math: ['\\gcd(a^m - b^m, a^n - b^n) = \\gcd(a^{\\gcd(m,n)} - b^{\\gcd(m,n)},\\; a^0 - b^0) = a^{\\gcd(m,n)} - b^{\\gcd(m,n)}'],
        note: 'Repeating $(m, n) \\to (n, r)$ runs the ordinary Euclidean Algorithm right inside the exponents until the smaller exponent hits $0$, where $a^0 - b^0 = 0$ leaves $a^{\\gcd(m,n)} - b^{\\gcd(m,n)}$.',
        tag: 'exp-done',
        chips: [{ text: '$\\gcd(a^m-b^m,a^n-b^n)=a^{\\gcd(m,n)}-b^{\\gcd(m,n)}$', tone: 'green', tag: 'exp-done' }],
      },
    ],
    takeaway:
      'Whenever $\\gcd$ wraps a sequence satisfying an addition-like splitting identity, Euclidean descent transfers directly from the VALUES to the INDICES.',
    pitfall:
      'Do NOT confuse $a^m - 1$ with $a^m + 1$! For plus signs, $\\gcd(a^m + 1, a^n + 1)$ depends on the 2-adic parity of $m/g$ and $n/g$ (see `WE 1.25`).',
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
      'Three modular steps: (1) consecutive Fibonacci numbers are coprime; (2) addition law $F_{u+v} = F_{u-1}F_v + F_u F_{v+1}$; (3) strip $F_u F_{v+1}$ and coprime $F_{u-1}$ to descend $(u+v, u) \\to (v, u)$!',
    steps: [
      {
        label: '1. Consecutive Coprimality',
        math: ['\\gcd(F_{k+1}, F_k) = \\gcd(F_k + F_{k-1}, F_k) = \\gcd(F_{k-1}, F_k) = \\dots = \\gcd(F_1, F_0) = 1'],
        note: 'Subtracting $F_k$ from $F_{k+1} = F_k + F_{k-1}$ slides the index down by $1$ without changing the $\\gcd$; repeating until $\\gcd(F_1, F_0) = 1$ proves every adjacent Fibonacci pair is coprime.',
        tag: 'fib-cop',
        chips: [{ text: '$\\gcd(F_{k+1}, F_k) = 1$', tone: 'blue', tag: 'fib-cop' }],
      },
      {
        label: '2. Fibonacci Addition Identity',
        math: ['F_{u+v} = F_{u-1}F_v + F_u F_{v+1} \\qquad (u \\ge 1,\\; v \\ge 0)'],
        note: 'Base $v=0$: $F_u = F_{u-1}\\cdot 0 + F_u\\cdot 1$; $v=1$: $F_{u+1} = F_{u-1} + F_u$. Induction on $v$ adds the previous two cases.',
        isKeyManipulation: true,
        tag: 'fib-add',
        chips: [{ text: '$F_{u+v} = F_{u-1}F_v + F_u F_{v+1}$', tone: 'gold', tag: 'fib-add' }],
      },
      {
        label: '3. Index Euclidean Descent',
        math: [
          '\\gcd(F_{u+v}, F_u) = \\gcd(F_{u-1}F_v + F_u F_{v+1},\\; F_u) = \\gcd(F_{u-1}F_v, F_u)',
          '\\gcd(F_{u-1}, F_u) = 1 \\xrightarrow{\\text{Lem 1.16(d)}} \\gcd(F_{u+v}, F_u) = \\gcd(F_v, F_u)',
          '\\text{Iterate } m = qn + r \\implies \\gcd(F_m, F_n) = \\gcd(F_{\\gcd(m,n)}, F_0) = F_{\\gcd(m,n)}',
        ],
        note: 'Repeated subtraction of $n$ from $m$ mirrors the Euclidean Algorithm on $(m, n)$ down to $(\\gcd(m,n), 0)$.',
        isKeyManipulation: true,
        tag: 'fib-desc',
        chips: [{ text: '$\\gcd(F_m, F_n) = F_{\\gcd(m,n)}$', tone: 'green', tag: 'fib-desc' }],
      },
    ],
    takeaway:
      'Strong divisibility sequences ($a^m - b^m$, $F_m$, Lucas $U_m$) ALL follow the exact same 3-step template: addition splitting $\\to$ drop multiple $\\to$ strip coprime coefficient.',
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
      '(a) Linear Determinant Bound: For integers $a, b, c, d$ and any $n \\in \\mathbb{Z}$ with $an+b, cn+d$ not both zero, $\\gcd(an+b,\\, cn+d) \\mid |ad - bc|$. (b) Higher-Degree Elimination: (i) If $P(x) \\in \\mathbb{Z}[x]$ is nonzero of degree $m \\ge 0$ and $a \\neq 0$, then for any $n \\in \\mathbb{Z}$ with $P(n), an+b$ not both zero, $\\gcd(P(n),\\, an+b) \\mid a^m P(-b/a)$; moreover if $\\gcd(a, b) = 1$, strip all prime factors dividing $a$ from the bound! (ii) Degenerate case $R = a^m P(-b/a) = 0$ (with $an + b \\neq 0$): writing $g = \\gcd(a, b)$ and $a\' = a/g, b\' = b/g$, Gauss\'s Lemma gives $(a\'x + b\') \\mid P(x)$ in $\\mathbb{Z}[x]$, so $|a\'n + b\'| \\mid \\gcd(P(n), an + b)$ is unbounded as $|n| \\to \\infty$ (equaling $|an+b|$ when $g = 1$). (iii) General $P, Q \\in \\mathbb{Z}[x]$ coprime in $\\mathbb{Q}[x]$: $\\exists\\, R \\in \\mathbb{Z}_{>0}$ with $\\gcd(P(n), Q(n)) \\mid R$ for all $n \\in \\mathbb{Z}$.',
    keyIdea:
      'Clear denominators by multiplying $P(n)$ by $a^m$ (which is coprime to $an+b$ when $\\gcd(a,b)=1$), then substitute $an \\equiv -b \\pmod{an+b}$ to annihilate $n$ completely!',
    steps: [
      {
        label: '1. Linear 2×2 Determinant Elimination (a)',
        math: [
          'd \\mid (an+b) \\;\\land\\; d \\mid (cn+d_0) \\implies d \\mid \\big(c(an+b) - a(cn+d_0)\\big) = bc - ad_0',
          '\\therefore\\; \\gcd(an+b,\\; cn+d_0) \\mid |ad_0 - bc|',
        ],
        note: 'Cross-multiplying by the leading coefficients cancels $n$ in one line, leaving the $2 \\times 2$ determinant.',
        isKeyManipulation: true,
        tag: 'poly-det',
        chips: [{ text: '$\\gcd(an+b, cn+d) \\mid |ad-bc|$', tone: 'blue', tag: 'poly-det' }],
      },
      {
        label: '2. Scaling & Substitution (b)(i)',
        math: [
          'an \\equiv -b \\pmod{an+b} \\implies a^m P(n) = \\sum_{k=0}^m c_k a^{m-k}(an)^k \\equiv \\sum_{k=0}^m c_k a^{m-k}(-b)^k = a^m P\\!\\left(-\\frac{b}{a}\\right)',
          '\\gcd(a, b) = 1 \\implies \\gcd(a, an+b) = 1 \\implies \\gcd(P(n), an+b) = \\gcd\\!\\left(a^m P(-b/a),\\; an+b\\right)',
        ],
        note: 'Even better: after computing $R = a^m P(-b/a)$, divide out EVERY prime factor of $a$ from $R$ because $\\gcd(a, an+b) = 1$!',
        isKeyManipulation: true,
        tag: 'poly-sub',
        chips: [
          { text: '$an \\equiv -b$', tone: 'gold', tag: 'poly-sub' },
          { text: 'Strip $a$-factors from $a^m P(-b/a)$', tone: 'green', tag: 'poly-sub' },
        ],
      },
      {
        label: '3. General Bézout in Q[x] (b)(iii)',
        math: ['A(x)P(x) + B(x)Q(x) = 1 \\text{ in } \\mathbb{Q}[x] \\xrightarrow{\\times R} \\tilde{A}(x)P(x) + \\tilde{B}(x)Q(x) = R \\in \\mathbb{Z}_{>0}'],
        note: 'Clearing denominators of the polynomial Bézout identity yields a uniform integer resultant bound $R$ for all $n \\in \\mathbb{Z}$.',
        tag: 'poly-res',
        chips: [{ text: '$\\gcd(P(n), Q(n)) \\mid R$', tone: 'violet', tag: 'poly-res' }],
      },
    ],
    takeaway:
      'On any ISI/CMI "maximum possible $\\gcd(P(n), an+b)$" problem (`L2.2`, `L2.5`), evaluate $a^m P(-b/a)$, strip factors of $a$, and exhibit ONE $n$ attaining the divisor!',
    pitfall:
      'Finding $d \\mid R$ only gives an UPPER BOUND. Always verify attainability by finding an integer $n$ with BOTH $d \\mid (an + b)$ and $d \\mid P(n)$ (note: $an + b \\equiv 0 \\pmod{R}$ alone guarantees $R \\mid P(n)$ only when $\\gcd(a, b) = 1$ and all prime factors of $a$ are stripped from $R$)!',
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
      'If the Euclidean Algorithm on integers $a > b > 0$ performs $n$ division steps to reach remainder $0$, then $b \\ge F_{n+1}$ (the $(n+1)$-th Fibonacci number, with $F_1 = 1, F_2 = 1, F_3 = 2, \\dots$). Consequently, the number of division steps is at most $5$ times the number of base-10 digits of $b$!',
    keyIdea:
      'Run the remainders BACKWARD from the bottom: to force $n$ steps using the smallest possible inputs, every quotient must be as tiny as possible ($q_i = 1$), which literally builds the Fibonacci sequence $1, 2, 3, 5, 8, 13, \\dots$!',
    whyItWorks:
      'Every two division steps cut the remainder at least in half ($r_{k+2} < \\frac{1}{2} r_k$). Consecutive Fibonacci numbers $(F_{n+2}, F_{n+1})$ are the slowest possible inputs because every quotient equals $1$, yet even Fibonacci numbers grow exponentially like $\\phi^n \\approx (1.618)^n$!',
    steps: [
      {
        label: '1. Reverse-Engineer the Smallest Possible Remainders',
        math: [
          'r_{-1} = a,\\; r_0 = b,\\; r_{n-1} > 0,\\; r_n = 0',
          'n = 1: \\; b \\ge 1 = F_2,\\; a = q_1 b \\ge 2 = F_3; \\qquad n \\ge 2: \\; r_{n-1} \\ge 1 = F_2,\\; r_{n-2} = q_n r_{n-1} \\ge 2 = F_3',
        ],
        note: 'With $n$ division steps reaching $r_n = 0$, the case $n = 1$ gives $q_1 \\ge 2$ (as $a > b > 0$), so $b \\ge F_2, a \\ge F_3$. For $n \\ge 2$, $r_{n-2} > r_{n-1} \\ge 1$ and $r_{n-1} \\mid r_{n-2}$ force $q_n \\ge 2$, giving $r_{n-1} \\ge F_2$ and $r_{n-2} \\ge F_3$.',
        tag: 'lame-base',
        chips: [{ text: '$r_{n-1} \\ge F_2,\\; r_{n-2} \\ge F_3$', tone: 'blue', tag: 'lame-base' }],
      },
      {
        label: '2. Climb Upward with q ≥ 1 to Recover Fibonacci',
        math: [
          'r_{k-1} = q_{k+1} r_k + r_{k+1} \\ge 1 \\cdot r_k + r_{k+1} \\ge F_{n+1-k} + F_{n-k} = F_{n+2-k} \\quad (n \\ge 2,\\; k = n-2, \\dots, 0)',
        ],
        note: 'Each earlier quotient is at least $1$, so backward induction gives $r_k \\ge F_{n+1-k}$; reaching $k = 1$ ($r_0 = b$) and $k = 0$ ($r_{-1} = a$) proves $b \\ge F_{n+1}$ and $a \\ge F_{n+2}$!',
        isKeyManipulation: true,
        tag: 'lame-ind',
        chips: [{ text: '$b \\ge F_{n+1},\\; a \\ge F_{n+2}$', tone: 'gold', tag: 'lame-ind' }],
      },
      {
        label: '3. Translate Exponential Fibonacci Growth Into Digit Bound',
        math: [
          '\\phi = \\frac{1 + \\sqrt{5}}{2} \\implies F_{n+1} \\ge \\phi^{n-1} \\; (\\text{strict for } n \\ge 2), \\qquad \\phi^{n-1} \\le b < 10^d',
          '\\phi^5 > 10 \\implies \\log_{10}(\\phi) > \\frac{1}{5} \\implies \\frac{n - 1}{5} < d \\implies n - 1 < 5d \\implies n \\le 5d',
        ],
        note: 'Since $\\phi^2 = \\phi + 1$, induction gives $F_{n+1} \\ge \\phi^{n-1}$ (equality at $n = 1$, strict for $n \\ge 2$). As $\\phi^5 = 5\\phi + 3 \\approx 11.09 > 10$, we get $n - 1 < 5d$ (trivially at $n = 1$), so integer $n$ satisfies $n \\le 5d$!',
        tag: 'lame-digits',
        chips: [{ text: '$\\text{steps} \\le 5 \\times \\text{digits}(b)$', tone: 'green', tag: 'lame-digits' }],
      },
    ],
    takeaway:
      'Consecutive Fibonacci numbers $(F_{n+2}, F_{n+1})$ are the exact worst-case input for Euclid’s algorithm, guaranteeing $O(\\log b)$ runtime ($\\le 5$ steps per decimal digit).',
    pitfall:
      'Assuming the slowest inputs must have huge quotients: huge quotients shrink remainders rapidly, whereas tiny quotients $q_i = 1$ (Fibonacci pairs) drag the algorithm out the longest!',
    relations: [
      { kind: 'requires', target: '1/thm-1.10' },
      { kind: 'requires', target: '1/lem-1.18' },
    ],
  },
];
