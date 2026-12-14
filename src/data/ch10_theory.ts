import type { ProofItemData } from './types';

/**
 * Chapter 10: Part 1: Definitions, Theorems & Lemmas (21 items: def-10.1 through thm-10.22)
 * Original PDF pages 352–373.
 */
export const CH10_THEORY_ITEMS: ProofItemData[] = [
  {
    id: 'def-10.1',
    chapter: 10,
    badge: 'Def 10.1',
    title: 'Polynomial Rings, Degree, and Monic Polynomials',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Polynomial Foundations',
    page: 353,
    statement:
      'Let $R \\in \\{\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{F}_p\\}$ be a commutative coefficient ring. A **polynomial over $R$** is a formal expression $P(X) = a_n X^n + a_{n-1} X^{n-1} + \\dots + a_1 X + a_0$ with $a_i \\in R$. The collection of all such polynomials forms the ring $R[X]$. If $a_n \\neq 0$, we define the **degree** $\\deg P := n$ and the **leading coefficient** $\\operatorname{lc}(P) := a_n$; by convention $\\deg 0 := -\\infty$. A nonzero polynomial is **monic** if $\\operatorname{lc}(P) = 1$. For $A, B \\in R[X]$, we say $A$ **divides** $B$ in $R[X]$, written $A \\mid B$, if $B(X) = A(X)Q(X)$ for some $Q \\in R[X]$.',
    keyIdea:
      'Degree adds cleanly under multiplication over any integral domain, $\\deg(PQ) = \\deg P + \\deg Q$, whereas division with remainder stays inside $\\mathbb{Z}[X]$ ONLY when the divisor leading coefficient is a unit (such as a monic polynomial)!',
    steps: [
      {
        label: '1. Ring Structure and Degree Laws',
        math: [
          '\\deg(P + Q) \\le \\max(\\deg P, \\deg Q), \\qquad \\deg(PQ) = \\deg P + \\deg Q',
        ],
        note: 'Because $R \\in \\{\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{F}_p\\}$ has no zero divisors, leading terms $a_n b_m X^{n+m}$ never cancel when $a_n, b_m \\neq 0$.',
        isKeyManipulation: true,
        tag: 'def-10.1-deg',
        chips: [
          { text: 'deg(PQ) = deg P + deg Q', tone: 'blue' },
          { text: 'deg 0 = −∞', tone: 'ink' },
        ],
      },
      {
        label: '2. Why Non-Monic Division Escapes ℤ[X]',
        math: [
          'X^2 = (2X - 1)\\left(\\frac{1}{2}X + \\frac{1}{4}\\right) + \\frac{1}{4} \\notin \\mathbb{Z}[X]',
        ],
        note: 'Inverting the leading coefficient $b_m = 2$ forces denominators into $\\mathbb{Q}[X]$; guaranteed Euclidean division for arbitrary $A \\in \\mathbb{Z}[X]$ fails whenever $b_m \\neq \\pm 1$.',
        tag: 'def-10.1-escape',
        chips: [{ text: '2X − 1 forces ½', tone: 'red' }],
      },
      {
        label: '3. Monic Division Stays Inside ℤ[X]',
        math: ['X^2 + 3X + 5 = (X - 2)(X + 5) + 15 \\in \\mathbb{Z}[X]'],
        note: 'When the divisor is monic ($b_m = 1$), every quotient term only subtracts integer multiples of $B(X)$, keeping both $Q$ and $R$ strictly inside $\\mathbb{Z}[X]$.',
        isKeyManipulation: true,
        tag: 'def-10.1-monic',
        chips: [{ text: 'Monic divisor ⇒ Q, R ∈ ℤ[X]', tone: 'green' }],
      },
    ],
    takeaway:
      'Always distinguish the coefficient ring: divisibility in $\\mathbb{Q}[X]$ allows scaling by rational constants, whereas $\\mathbb{Z}[X]$ only allows unit scaling by $\\pm 1$ and monic Euclidean division!',
    pitfall:
      'Do NOT confuse the formal polynomial $P(X) \\in \\mathbb{F}_p[X]$ with the function $x \\mapsto P(x)$ on $\\mathbb{F}_p$: $X^p$ and $X$ are distinct polynomials of degrees $p$ and $1$, yet define the exact same function mod $p$!',
  },
  {
    id: 'thm-10.2',
    chapter: 10,
    badge: 'Thm 10.2',
    title: 'Euclidean Division for Polynomials over F[X] and Monic ℤ[X]',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 353,
    statement:
      '(a) Let $F$ be a field ($\\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$, or $\\mathbb{F}_p$) and let $A, B \\in F[X]$ with $B \\neq 0$. There exist unique polynomials $Q, R \\in F[X]$ such that $A(X) = B(X)Q(X) + R(X)$ and $\\deg R < \\deg B$.\n(b) If $A, B \\in \\mathbb{Z}[X]$ and $B$ is **monic** (more generally, $\\operatorname{lc}(B) = \\pm 1$), then the unique quotient $Q$ and remainder $R$ lie in $\\mathbb{Z}[X]$.',
    keyIdea:
      'Kill the leading term of $A(X)$ by subtracting $\\frac{a_n}{b_m} X^{n-m} B(X)$ to drop degree strictly, and apply strong induction; when $b_m = \\pm 1$, the ratio $a_n / b_m$ is always an integer!',
    steps: [
      {
        label: '1. Base Case (deg A < deg B)',
        math: ['\\deg A < \\deg B \\implies Q(X) := 0, \\qquad R(X) := A(X)'],
        note: 'If $\\deg A < \\deg B$ (including $A = 0$ with $\\deg 0 = -\\infty$), setting $Q = 0$ and $R = A$ immediately satisfies $A = BQ + R$ in both $F[X]$ and $\\mathbb{Z}[X]$.',
        tag: 'thm-10.2-base',
        chips: [{ text: 'Q = 0, R = A', tone: 'ink' }],
      },
      {
        label: '2. Leading-Term Elimination Step',
        math: [
          'A_1(X) := A(X) - \\frac{a_n}{b_m} X^{n-m} B(X), \\qquad \\deg A_1 < n',
        ],
        note: 'For $n = \\deg A \\ge m = \\deg B$, the $X^n$ terms cancel exactly. If $b_m = \\pm 1$, then $a_n / b_m \\in \\mathbb{Z}$, so $A_1 \\in \\mathbb{Z}[X]$ without introducing any fractions.',
        isKeyManipulation: true,
        tag: 'thm-10.2-elim',
        chips: [
          { text: 'Drop deg strictly', tone: 'blue' },
          { text: 'bₘ = ±1 ⇒ stays in ℤ[X]', tone: 'green' },
        ],
      },
      {
        label: '3. Inductive Assembly',
        math: [
          'A_1 = BQ_1 + R \\implies A(X) = B(X)\\left(\\frac{a_n}{b_m}X^{n-m} + Q_1(X)\\right) + R(X)',
        ],
        note: 'By strong induction on $\\deg A$, $A_1 = BQ_1 + R$ with $\\deg R < m$; adding the leading quotient term yields the existence of $Q$ and $R$ in the target ring.',
        tag: 'thm-10.2-ind',
        chips: [{ text: 'Strong induction on n', tone: 'violet' }],
      },
      {
        label: '4. Uniqueness via Degree Contradiction',
        math: [
          'BQ_1 + R_1 = BQ_2 + R_2 \\implies B(Q_1 - Q_2) = R_2 - R_1',
        ],
        note: 'If $Q_1 \\neq Q_2$, then $\\deg(B(Q_1 - Q_2)) = \\deg B + \\deg(Q_1 - Q_2) \\ge \\deg B$, contradicting $\\deg(R_2 - R_1) < \\deg B$. Thus $Q_1 = Q_2$ and $R_1 = R_2$.',
        isKeyManipulation: true,
        tag: 'thm-10.2-uniq',
        chips: [{ text: 'deg LHS ≥ deg B > deg RHS (⊥)', tone: 'gold' }],
      },
    ],
    takeaway:
      'Every time you divide $A(X) \\in \\mathbb{Z}[X]$ by a monic polynomial $(X - r)$ or $(X^2 + pX + q)$, the quotient and remainder are GUARANTEED to stay in $\\mathbb{Z}[X]$!',
    relations: [
      { kind: 'requires', target: '10/def-10.1' },
    ],
  },
  {
    id: 'thm-10.3',
    chapter: 10,
    badge: 'Thm 10.3',
    title: 'Remainder Theorem, Factor Theorem, and Multi-Root Factoring',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 354,
    statement:
      'Let $R \\in \\{\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{F}_p\\}$ be an integral domain, $P \\in R[X]$, and $r \\in R$.\n(a) **Remainder Theorem:** There is a unique $Q \\in R[X]$ such that $P(X) = (X - r)Q(X) + P(r)$.\n(b) **Factor Theorem:** $P(r) = 0 \\iff (X - r) \\mid P(X)$ in $R[X]$.\n(c) **Multi-Root Factoring:** If $r_1, \\dots, r_k \\in R$ are pairwise distinct roots of $P$, then $\\prod_{i=1}^k (X - r_i) \\mid P(X)$ in $R[X]$. Consequently, a nonzero $P \\in R[X]$ of degree $d$ has at most $d$ roots in $R$.',
    keyIdea:
      'Divide $P(X)$ by the monic linear polynomial $X - r$ so the remainder is a constant $c = P(r)$, then peel off distinct roots one by one using the zero-divisor-free property of $R$!',
    steps: [
      {
        label: '1. Monic Division by (X − r)',
        math: ['P(X) = (X - r)Q(X) + c, \\qquad \\deg c < 1 \\implies c \\in R'],
        note: 'Because $X - r$ is monic, Theorem 10.2 produces $Q \\in R[X]$ and constant $c \\in R$ even when $R = \\mathbb{Z}$. Substituting $X = r$ forces $c = P(r)$.',
        isKeyManipulation: true,
        tag: 'thm-10.3-rem',
        chips: [{ text: 'Substitute X = r ⇒ c = P(r)', tone: 'blue' }],
      },
      {
        label: '2. Factor Theorem Equivalence',
        math: ['P(r) = 0 \\iff P(X) = (X - r)Q(X) \\iff (X - r) \\mid P(X)'],
        note: 'The remainder vanishes if and only if $P(r) = 0$, proving $(X - r) \\mid P(X)$ over the exact same ring $R$.',
        tag: 'thm-10.3-fac',
        chips: [{ text: 'P(r) = 0 ⇔ (X − r) | P', tone: 'green' }],
      },
      {
        label: '3. Inductive Multi-Root Peeling',
        math: [
          'P(X) = \\prod_{i=1}^{k-1}(X - r_i)\\, Q_{k-1}(X), \\quad 0 = P(r_k) = \\prod_{i=1}^{k-1}(r_k - r_i)\\, Q_{k-1}(r_k)',
          'P(X) = \\prod_{i=1}^{k}(X - r_i)\\, Q_k(X) \\implies \\deg P = k + \\deg Q_k \\ge k \\quad (P \\neq 0)',
        ],
        note: 'Since $r_k \\neq r_i$ for $i < k$ and $R$ is an integral domain, $\\prod (r_k - r_i) \\neq 0$, forcing $Q_{k-1}(r_k) = 0$, hence $(X - r_k) \\mid Q_{k-1}(X)$. Completing the induction gives $\\prod_{i=1}^k(X - r_i) \\mid P(X)$, so for $P \\neq 0$ we get $\\deg P = k + \\deg Q_k \\ge k$.',
        isKeyManipulation: true,
        tag: 'thm-10.3-multi',
        chips: [
          { text: 'No zero divisors ⇒ Q(rₖ) = 0', tone: 'violet' },
          { text: '≤ deg P roots', tone: 'gold' },
        ],
      },
      {
        label: '4. Non-Domain Counterexample (mod 8)',
        math: [
          'X^2 - 1 \\equiv 0 \\pmod{8} \\implies X \\in \\{1, 3, 5, 7\\} \\quad (4 > 2 \\text{ roots!})',
        ],
        note: 'In $\\mathbb{Z}/8\\mathbb{Z}$, $2 \\cdot 4 \\equiv 0$ breaks step 3: $X^2 - 1$ has degree $2$ yet $4$ distinct roots!',
        tag: 'thm-10.3-warn',
        chips: [{ text: 'Integral domain required!', tone: 'red' }],
      },
    ],
    takeaway:
      'Whenever an integer polynomial $P \\in \\mathbb{Z}[X]$ takes the SAME value $c$ at distinct integers $a_1, \\dots, a_k$, immediately write $P(X) - c = (X - a_1)\\cdots(X - a_k)Q(X)$ with $Q \\in \\mathbb{Z}[X]$!',
    pitfall:
      'Never apply the root-count bound $\\#\\text{roots} \\le \\deg P$ modulo a composite number $m$: $\\mathbb{Z}/m\\mathbb{Z}$ has zero divisors and allows root overflow.',
    relations: [
      { kind: 'requires', target: '10/def-10.1' },
      { kind: 'requires', target: '10/thm-10.2' },
    ],
  },
  {
    id: 'thm-10.4',
    chapter: 10,
    badge: 'Thm 10.4',
    title: 'Master Polynomial Divisibility Law',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Olympiad Core #1',
    priority: 'essential',
    page: 355,
    statement:
      'For every polynomial $P(X) \\in \\mathbb{Z}[X]$ and any two distinct integers $a, b \\in \\mathbb{Z}$,\n$$(a - b) \\mid \\bigl(P(a) - P(b)\\bigr).$$\nEquivalently, for every integer modulus $m \\ge 1$, if $a \\equiv b \\pmod{m}$, then $P(a) \\equiv P(b) \\pmod{m}$.',
    keyIdea:
      'Subtract term by term: every power difference $a^k - b^k$ carries an explicit integer factor $(a - b)$, so the entire difference $P(a) - P(b)$ is divisible by $(a - b)$!',
    whyItWorks:
      'An integer polynomial behaves like a smooth ramp with rigid gears: whenever two inputs $a$ and $b$ are $d$ steps apart, every single power $a^k$ and $b^k$ differs by a multiple of $d$, so the outputs $P(a)$ and $P(b)$ MUST also be a multiple of $d$ apart, locking integer polynomials into strict divisibility rules!',
    steps: [
      {
        label: '1. Expand P(a) − P(b) Term by Term',
        math: [
          'P(a) - P(b) = \\sum_{k=1}^{n} a_k (a^k - b^k)',
        ],
        note: 'Subtracting $P(a) - P(b)$ wipes out the constant shift $a_0$ completely, leaving a pure sum of differences $a_k(a^k - b^k)$ for $k \\ge 1$, every single one of which is a multiple of $(a - b)$!',
        tag: 'thm-10.4-diff',
        chips: [{ text: 'a₀ cancels', tone: 'ink' }],
      },
      {
        label: '2. Factor Out (a − b) from Each Power',
        math: [
          'a^k - b^k = (a - b)\\sum_{j=0}^{k-1} a^{k-1-j} b^j \\implies P(a) - P(b) = (a - b)\\sum_{k=1}^n a_k \\sum_{j=0}^{k-1} a^{k-1-j} b^j',
        ],
        note: 'Every coefficient $a_k$ and every product $a^{k-1-j} b^j$ is an integer, so the double sum is an integer $M \\in \\mathbb{Z}$ and $(a - b) \\mid (P(a) - P(b))$.',
        isKeyManipulation: true,
        tag: 'thm-10.4-fac',
        chips: [
          { text: '(a − b) | (P(a) − P(b))', tone: 'blue' },
          { text: 'a ≡ b ⇒ P(a) ≡ P(b)', tone: 'green' },
        ],
      },
      {
        label: '3. Two-Value Congruence Squeeze Example',
        math: [
          'P(1)=4,\\; P(4)=13 \\implies 9 \\mid (P(10)-4) \\text{ and } 6 \\mid (P(10)-13)',
          'P(10) \\equiv 4 \\equiv 13 \\pmod{9}, \\quad P(10) \\equiv 13 \\pmod{6} \\implies P(10) \\equiv 13 \\pmod{18}',
        ],
        note: 'Applying the Master Law to pairs $(10, 1)$ and $(10, 4)$ gives congruences mod $9$ and mod $6$, which combine via $\\operatorname{lcm}(9, 6) = 18$!',
        isKeyManipulation: true,
        tag: 'thm-10.4-ex',
        chips: [{ text: 'Combine via lcm(9, 6) = 18', tone: 'gold' }],
      },
    ],
    takeaway:
      'The instant you see $P \\in \\mathbb{Z}[X]$ together with integer evaluations $P(a_i) = b_i$, write $(a_i - a_j) \\mid (b_i - b_j)$ for EVERY pair $(i, j)$; it cracks the majority of ISI/CMI polynomial problems!',
    relations: [
      { kind: 'requires', target: '10/thm-10.3' },
    ],
  },
  {
    id: 'thm-10.5',
    chapter: 10,
    badge: 'Thm 10.5',
    title: 'Cycle Length ≤ 2 for Integer Polynomial Orbits',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'poly-div-orbit',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 356,
    bookFigure: 'Fig 10.1 · Concrete Orbit of P(X) = 2 + X − X² & Cycle Length ≤ 2',
    statement:
      'Let $P \\in \\mathbb{Z}[X]$, and suppose $a_1, a_2, \\dots, a_k \\in \\mathbb{Z}$ are $k \\ge 1$ pairwise distinct integers forming a cycle under $P$: $P(a_1) = a_2,\\; P(a_2) = a_3,\\; \\dots,\\; P(a_{k-1}) = a_k,\\; P(a_k) = a_1$. Then $k \\le 2$. In particular, no integer polynomial has a cycle of length $\\ge 3$, and any odd-length cycle must have $k = 1$ (a fixed point).',
    keyIdea:
      'The Master Law traps all step lengths $|a_{i+1} - a_i|$ in a circular divisibility chain, forcing EVERY step to have the exact same magnitude $d > 0$, and since their signed sum is $0$, two adjacent steps must cancel!',
    steps: [
      {
        label: '1. Circular Divisibility Chain of Step Lengths',
        math: [
          'k \\ge 2 \\implies d_i := a_{i+1} - a_i \\neq 0 \\; (a_{k+1}:=a_1) \\implies d_i \\mid (P(a_{i+1}) - P(a_i)) = d_{i+1}',
          '|d_1| \\mid |d_2| \\mid \\dots \\mid |d_k| \\mid |d_1| \\implies |d_1| = |d_2| = \\dots = |d_k| = d > 0',
        ],
        note: 'If $k \\le 2$, the bound $k \\le 2$ already holds, so assume $k \\ge 2$ (in fact $k \\ge 3$ for contradiction) with indices read cyclically modulo $k$. Distinctness of $a_1, \\dots, a_k$ then guarantees every $d_i \\neq 0$, so positive integers forming a divisibility loop must all equal a single constant $d > 0$.',
        isKeyManipulation: true,
        tag: 'thm-10.5-chain',
        chips: [
          { text: '|d₁| = |d₂| = ⋯ = |dₖ| = d', tone: 'blue' },
        ],
      },
      {
        label: '2. Zero Telescoping Sum Forces a Sign Flip',
        math: [
          'd_1 + d_2 + \\dots + d_k = \\sum_{i=1}^k (a_{i+1} - a_i) = 0, \\qquad d_i \\in \\{+d, -d\\}',
        ],
        note: 'The steps cannot all be $+d$ (sum $+kd > 0$) nor all $-d$ (sum $-kd < 0$), so somewhere around the cycle two consecutive steps must have opposite signs: $d_i + d_{i+1} = 0$.',
        isKeyManipulation: true,
        tag: 'thm-10.5-flip',
        chips: [{ text: 'Adjacent +d and −d', tone: 'violet' }],
      },
      {
        label: '3. Immediate Backtrack Contradicts k ≥ 3',
        math: [
          'd_i + d_{i+1} = (a_{i+1} - a_i) + (a_{i+2} - a_{i+1}) = a_{i+2} - a_i = 0 \\implies a_{i+2} = a_i',
        ],
        note: 'If $k \\ge 3$, then $a_{i+2}$ and $a_i$ (with indices read cyclically modulo $k$) are distinct vertices of the cycle, contradicting $a_{i+2} = a_i$. Hence $k \\in \\{1, 2\\}$, and $k = 2$ actually occurs (e.g. $P(X) = 2 + X - X^2$ swaps $0 \\leftrightarrow 2$).',
        tag: 'thm-10.5-end',
        chips: [
          { text: 'aᵢ₊₂ = aᵢ ⇒ k ≤ 2', tone: 'green' },
          { text: '0 ↔ 2 under 2+X−X²', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'Any periodic point of an integer polynomial $P \\in \\mathbb{Z}[X]$ is EITHER a fixed point ($P(x) = x$) OR part of a 2-cycle ($P(P(x)) = x$); directly cracking ISI UGB 2019 Q7 and IMO 2006 Q5!',
    relations: [
      { kind: 'requires', target: '10/thm-10.4' },
    ],
  },
  {
    id: 'thm-10.6',
    chapter: 10,
    badge: 'Thm 10.6',
    title: 'Rational Root Theorem & Integer-Step Divisibility',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 357,
    statement:
      'Let $P(X) = a_n X^n + a_{n-1} X^{n-1} + \\dots + a_1 X + a_0 \\in \\mathbb{Z}[X]$ with $a_n \\neq 0$, and let $r = u/v \\in \\mathbb{Q}$ in lowest terms ($\\gcd(u, v) = 1$, $v \\ge 1$) be a root of $P$. Then:\n(a) $u \\mid a_0$ and $v \\mid a_n$.\n(b) For every integer $m \\in \\mathbb{Z}$, $(vm - u) \\mid P(m)$. In particular, $(v - u) \\mid P(1)$ and $(v + u) \\mid P(-1)$.\n(c) (**Monic Integrality Criterion**) If $P$ is monic ($a_n = 1$), then every rational root of $P$ is an integer dividing $a_0$. In particular, for $N \\in \\mathbb{Z}$ and $k \\ge 2$ (with $N \\ge 0$ when $k$ is even), $\\sqrt[k]{N}$ is either an integer or irrational.',
    keyIdea:
      'Clear denominators by multiplying $P(u/v) = 0$ by $v^n$ so coprimality $\\gcd(u, v) = 1$ forces $u \\mid a_0$ and $v \\mid a_n$, and combine with $(vX - u) \\mid P(X)$ in $\\mathbb{Z}[X]$ for the rapid $P(\\pm 1)$ filter!',
    steps: [
      {
        label: '1. Clear Denominators with vⁿ',
        math: [
          'a_n u^n + a_{n-1} u^{n-1} v + \\dots + a_1 u v^{n-1} + a_0 v^n = 0',
        ],
        note: 'Multiply $P(u/v) = 0$ by $v^n$: isolating $a_0 v^n$ shows $u \\mid a_0 v^n$, and isolating $a_n u^n$ shows $v \\mid a_n u^n$.',
        isKeyManipulation: true,
        tag: 'thm-10.6-clear',
        chips: [{ text: 'Multiply by vⁿ', tone: 'blue' }],
      },
      {
        label: '2. Coprimality Forces u | a₀ and v | aₙ',
        math: [
          '\\gcd(u, v) = 1 \\implies \\gcd(u, v^n) = \\gcd(v, u^n) = 1 \\implies u \\mid a_0 \\text{ and } v \\mid a_n',
        ],
        note: 'By Euclid’s Lemma, coprimality strips $v^n$ and $u^n$ completely. When $a_n = 1$, $v \\mid 1$ forces $v = 1$, so $r = u \\in \\mathbb{Z}$ divides $a_0$.',
        isKeyManipulation: true,
        tag: 'thm-10.6-div',
        chips: [
          { text: 'u | a₀, v | aₙ', tone: 'green' },
          { text: 'Monic ⇒ r ∈ ℤ', tone: 'gold' },
        ],
      },
      {
        label: '3. Integer-Step Divisibility via vⁿ P(m)',
        math: [
          'v^n P(m) = v^n(P(m) - P(u/v)) = \\sum_{k=1}^n a_k v^{n-k}((vm)^k - u^k) \\implies (vm - u) \\mid v^n P(m)',
        ],
        note: 'Since $\\gcd(vm - u, v) = \\gcd(u, v) = 1$, we have $\\gcd(vm - u, v^n) = 1$, hence $(vm - u) \\mid P(m)$ for every $m \\in \\mathbb{Z}$, testing $m = \\pm 1$ eliminates almost all candidates!',
        isKeyManipulation: true,
        tag: 'thm-10.6-step',
        chips: [{ text: '(vm − u) | P(m)', tone: 'violet' }],
      },
      {
        label: '4. Fast Factoring Example',
        math: [
          '6X^3 + 7X^2 - 9X + 2 = (2X - 1)(3X - 1)(X + 2)',
        ],
        note: 'Here $P(1) = 6$ and $P(-1) = 12$; filtering $u \\mid 2, v \\mid 6$ by $(v - u) \\mid 6$ and $(v + u) \\mid 12$ immediately spots $r \\in \\{\\frac{1}{2}, \\frac{1}{3}, -2\\}$.',
        tag: 'thm-10.6-ex',
        chips: [{ text: 'P(±1) kills fake roots', tone: 'ink' }],
      },
    ],
    takeaway:
      'To prove a real number $\\alpha$ is irrational (or to force $\\alpha \\in \\mathbb{Z}$ once you know $\\alpha \\in \\mathbb{Q}$), trap $\\alpha$ as a root of a MONIC polynomial in $\\mathbb{Z}[X]$, as in CMI 2014 B2!',
    relations: [
      { kind: 'requires', target: '10/thm-10.4' },
      { kind: 'motivates', target: '10/thm-10.19' },
    ],
  },
  {
    id: 'thm-10.7',
    chapter: 10,
    badge: 'Thm 10.7',
    title: "Lagrange's Theorem on Polynomial Roots in 𝔽ₚ[X]",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 358,
    bookFigure: 'Fig 10.2 · Function Collapse in 𝔽₅[X] vs. Root Overflow mod 8',
    statement:
      'Let $p$ be a prime and let $P(X) = a_d X^d + \\dots + a_1 X + a_0 \\in \\mathbb{Z}[X]$ with $p \\nmid a_d$ (so $\\deg \\overline{P} = d$ in $\\mathbb{F}_p[X]$). Then the congruence $P(x) \\equiv 0 \\pmod{p}$ has at most $d$ incongruent solutions modulo $p$.',
    keyIdea:
      'Because $\\mathbb{F}_p$ is a field (no zero divisors), every root $r \\bmod p$ peels off a linear factor $(X - r)$ dropping degree by $1$, so induction on $d$ caps the root count at $d$!',
    steps: [
      {
        label: '1. Base Case d = 0',
        math: ['P(X) = a_0 \\text{ with } p \\nmid a_0 \\implies P(x) \\equiv 0 \\pmod{p} \\text{ has } 0 \\text{ roots}'],
        note: 'Start the induction at degree $d = 0$: a nonzero constant $a_0 \\not\\equiv 0 \\pmod{p}$ can never equal $0 \\pmod{p}$, so it has $0 \\le 0$ roots in $\\mathbb{F}_p$.',
        tag: 'thm-10.7-base',
        chips: [{ text: 'd = 0 ⇒ 0 roots', tone: 'ink' }],
      },
      {
        label: '2. Peel One Root via Monic Division',
        math: [
          'P(r) \\equiv 0 \\pmod{p} \\implies P(X) = (X - r)Q(X) + P(r) \\equiv (X - r)Q(X) \\pmod{p}',
        ],
        note: 'If $P$ has no root mod $p$, then $0 \\le d$ holds automatically. Otherwise pick any root $r$: factoring out $(X - r)$ lowers the degree to $d - 1$ while keeping the same leading coefficient $a_d \\not\\equiv 0 \\pmod{p}$!',
        isKeyManipulation: true,
        tag: 'thm-10.7-peel',
        chips: [{ text: 'deg Q = d − 1, p ∤ lc(Q)', tone: 'blue' }],
      },
      {
        label: '3. Euclid’s Lemma Prevents Extra Roots',
        math: [
          '0 \\equiv P(s) \\equiv (s - r)Q(s) \\pmod{p}, \\quad s \\not\\equiv r \\pmod{p} \\implies Q(s) \\equiv 0 \\pmod{p}',
        ],
        note: 'Because $p$ is prime, $p \\mid (s - r)Q(s)$ and $p \\nmid (s - r)$ force $p \\mid Q(s)$. By induction $Q$ has $\\le d - 1$ roots mod $p$, giving at most $1 + (d - 1) = d$ roots for $P$.',
        isKeyManipulation: true,
        tag: 'thm-10.7-ind',
        chips: [
          { text: 'Primality of p is essential', tone: 'green' },
          { text: '≤ 1 + (d − 1) = d roots', tone: 'gold' },
        ],
      },
      {
        label: '4. Contrast: Composite Root Overflow',
        math: [
          'X^2 - 1 \\equiv 0 \\pmod{p_1\\cdots p_r} \\text{ has } 2^r \\text{ roots (distinct odd primes } p_i\\text{)}; \\quad X^2 - 1 \\equiv 0 \\pmod{8} \\text{ has } 4 \\text{ roots}',
        ],
        note: 'By CRT, $X^2 - 1$ explodes to $2^r$ roots modulo a product of $r$ distinct odd primes, and $4$ roots mod $8$, confirming Lagrange holds ONLY modulo a prime $p$!',
        tag: 'thm-10.7-over',
        chips: [{ text: 'Composite m ⇒ root overflow', tone: 'red' }],
      },
    ],
    takeaway:
      'Key contrapositive: if a polynomial $P \\in \\mathbb{Z}[X]$ of degree $\\le d$ has MORE than $d$ incongruent roots modulo a prime $p$, then EVERY coefficient of $P$ MUST be divisible by $p$!',
    relations: [
      { kind: 'requires', target: '10/thm-10.3' },
    ],
  },
  {
    id: 'thm-10.8',
    chapter: 10,
    badge: 'Thm 10.8',
    title: 'Identical Polynomials and Function Collapse in 𝔽ₚ[X]',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 359,
    statement:
      'Let $p$ be a prime and work in $\\mathbb{F}_p[X]$.\n(a) **Universal Factorizations:** $X^p - X \\equiv \\prod_{a=0}^{p-1}(X - a) \\pmod{p}$ and $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a) \\pmod{p}$ as polynomials in $\\mathbb{F}_p[X]$.\n(b) **Vanishing Criterion:** $P(a) \\equiv 0 \\pmod{p}$ for all $a \\in \\mathbb{F}_p \\iff (X^p - X) \\mid P(X)$ in $\\mathbb{F}_p[X]$.\n(c) **Function Collapse:** $P(a) \\equiv Q(a) \\pmod{p}$ for all $a \\in \\mathbb{F}_p \\iff P(X) \\equiv Q(X) \\pmod{X^p - X}$ in $\\mathbb{F}_p[X]$. In particular, if $\\deg P, \\deg Q \\le p - 1$ and $P(a) \\equiv Q(a) \\pmod{p}$ for all $a \\in \\mathbb{F}_p$, then $P$ and $Q$ have identical coefficients mod $p$.',
    keyIdea:
      'Subtract the two monic degree-$p$ polynomials $X^p - X$ and $\\prod_{a=0}^{p-1}(X - a)$: their difference has degree $\\le p - 1$ yet vanishes at all $p$ elements of $\\mathbb{F}_p$, so Lagrange’s Theorem forces it to be identically zero!',
    steps: [
      {
        label: '1. Polynomial Difference Has Degree ≤ p − 1',
        math: [
          'D(X) := (X^p - X) - \\prod_{a=0}^{p-1}(X - a) \\implies \\deg D \\le p - 1',
        ],
        note: 'Both $X^p - X$ and $\\prod_{a=0}^{p-1}(X - a)$ start with $1 \\cdot X^p$, so subtracting kills the top $X^p$ term completely and drops the degree of $D(X)$ to at most $p - 1$, setting up Lagrange’s trap!',
        tag: 'thm-10.8-diff',
        chips: [{ text: 'Leading Xᵖ cancels', tone: 'blue' }],
      },
      {
        label: '2. Fermat’s Little Theorem Gives p Roots',
        math: [
          '\\forall a \\in \\mathbb{F}_p:\\; a^p - a \\equiv 0 \\implies D(a) \\equiv 0 \\pmod{p} \\implies D \\equiv 0 \\text{ in } \\mathbb{F}_p[X]',
        ],
        note: 'Since $D$ has $p > \\deg D$ roots in $\\mathbb{F}_p$, Theorem 10.7 forces $D \\equiv 0$ identically! Dividing by $X$ yields $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a)$, whose constant term instantly gives Wilson’s Theorem $(p-1)! \\equiv -1 \\pmod{p}$!',
        isKeyManipulation: true,
        tag: 'thm-10.8-flt',
        chips: [
          { text: 'Xᵖ − X ≡ ∏(X − a)', tone: 'green' },
          { text: 'Recovers Wilson’s Thm!', tone: 'gold' },
        ],
      },
      {
        label: '3. Vanishing & Function Collapse via Euclidean Division',
        math: [
          'P(X) = (X^p - X)Q(X) + R(X), \\quad \\deg R \\le p - 1',
        ],
        note: 'Because $a^p - a = 0$ for every $a \\in \\mathbb{F}_p$, we get $P(a) = R(a)$ everywhere. Thus $P$ vanishes on $\\mathbb{F}_p$ iff $R$ has $p$ roots iff $R \\equiv 0$ iff $(X^p - X) \\mid P$.',
        isKeyManipulation: true,
        tag: 'thm-10.8-collapse',
        chips: [{ text: 'Reduce Xᵖ → X repeatedly', tone: 'violet' }],
      },
      {
        label: '4. Uniqueness Below Degree p',
        math: [
          '\\deg P, \\deg Q \\le p - 1 \\text{ and } P(a) \\equiv Q(a)\\;(\\forall a \\in \\mathbb{F}_p) \\implies P \\equiv Q \\text{ in } \\mathbb{F}_p[X]',
        ],
        note: 'Applying part (b) to $P - Q$ of degree $\\le p - 1$ forces $X^p - X \\mid (P - Q)$, impossible unless $P - Q \\equiv 0$ in $\\mathbb{F}_p[X]$.',
        tag: 'thm-10.8-uniq',
        chips: [{ text: 'Unique rep of deg ≤ p − 1', tone: 'ink' }],
      },
    ],
    takeaway:
      'Every polynomial function on $\\mathbb{F}_p$ collapses uniquely to a polynomial of degree $\\le p - 1$ simply by replacing $X^p$ with $X$, and comparing coefficients of $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a)$ yields Wilson’s Theorem plus symmetric power-sum congruences!',
    relations: [
      { kind: 'requires', target: '10/thm-10.7' },
    ],
  },
  {
    id: 'def-10.9',
    chapter: 10,
    badge: 'Def 10.9',
    title: 'Integer-Valued Polynomials and Finite Differences',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Finite Differences',
    page: 360,
    statement:
      'A polynomial $P \\in \\mathbb{Q}[X]$ is **integer-valued** if $P(n) \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$. Its **forward difference operator** $\\Delta : \\mathbb{Q}[X] \\to \\mathbb{Q}[X]$ is defined by\n$$(\\Delta P)(X) := P(X + 1) - P(X),$$\nwith iterates $\\Delta^0 P := P$ and $\\Delta^k P := \\Delta(\\Delta^{k-1} P)$ for $k \\ge 1$. For $\\deg P = d \\ge 1$ with leading term $a_d X^d$, we have $\\deg(\\Delta P) = d - 1$, $\\Delta^d P(X) = d!\\, a_d$ (constant), and $\\Delta^{d+1} P \\equiv 0$.',
    keyIdea:
      'The forward difference $\\Delta$ is the discrete derivative: it lowers polynomial degree by $1$, preserves integer-valuedness, and annihilates a degree-$d$ polynomial after $d + 1$ applications!',
    steps: [
      {
        label: '1. Integer-Valued Polynomials Can Have Fractions',
        math: [
          'P(X) = \\binom{X}{2} = \\frac{X(X - 1)}{2} \\notin \\mathbb{Z}[X], \\qquad \\text{yet } P(n) \\in \\mathbb{Z} \\; (\\forall n \\in \\mathbb{Z})',
        ],
        note: 'Because one of $n, n - 1$ is always even, $\\binom{n}{2}$ is always an integer even though its coefficients are half-integers!',
        tag: 'def-10.9-ex',
        chips: [{ text: 'P(ℤ) ⊆ ℤ ⇏ P ∈ ℤ[X]', tone: 'red' }],
      },
      {
        label: '2. Degree Drop & Leading Coefficient Law',
        math: [
          '\\Delta(X^d) = (X + 1)^d - X^d = d X^{d-1} + \\binom{d}{2} X^{d-2} + \\dots + 1',
        ],
        note: 'By the Binomial Theorem, $X^d$ cancels and leaves leading term $d X^{d-1}$; exactly matching the power rule of calculus.',
        isKeyManipulation: true,
        tag: 'def-10.9-drop',
        chips: [{ text: 'deg(ΔP) = deg P − 1', tone: 'blue' }],
      },
      {
        label: '3. Iterated Action and Closed-Form Alternating Sum',
        math: [
          '\\Delta^d P(X) = d!\\, a_d, \\qquad \\Delta^k P(X) = \\sum_{j=0}^{k} (-1)^{k-j}\\binom{k}{j} P(X + j)',
        ],
        note: 'Applying $\\Delta$ $d$ times multiplies $a_d$ by $d(d-1)\\cdots 1 = d!$, and expressing $\\Delta = E - I$ (where $EP(X) = P(X+1)$) yields the exact alternating binomial expansion.',
        isKeyManipulation: true,
        tag: 'def-10.9-iter',
        chips: [
          { text: '$\\Delta^d P = d!\\, a_d$', tone: 'green' },
          { text: 'Δ = E − I', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'Forward differences turn any degree-$d$ polynomial into a constant in $d$ steps without touching fractions; the exact engine behind Pólya’s theorem and rapid polynomial extrapolation!',
    relations: [
      { kind: 'motivates', target: '10/thm-10.10' },
    ],
  },
  {
    id: 'thm-10.10',
    chapter: 10,
    badge: 'Thm 10.10',
    title: 'Lagrange Interpolation Formula',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 360,
    statement:
      'Let $F$ be a field, let $x_0, x_1, \\dots, x_d \\in F$ be $d + 1$ pairwise distinct nodes, and let $y_0, y_1, \\dots, y_d \\in F$ be arbitrary values. There exists a **unique** polynomial $P \\in F[X]$ of degree $\\le d$ satisfying $P(x_i) = y_i$ for every $0 \\le i \\le d$, given explicitly by\n$$P(X) = \\sum_{i=0}^{d} y_i \\prod_{\\substack{0 \\le j \\le d \\\\ j \\neq i}} \\frac{X - x_j}{x_i - x_j}.$$',
    keyIdea:
      'Construct $d + 1$ indicator polynomials $L_i(X)$ that equal $1$ at $x_i$ and vanish at every other node $x_j$; scaling by $y_i$ gives existence, and the root bound $\\#\\text{roots} \\le d$ locks in uniqueness!',
    steps: [
      {
        label: '1. Define Lagrange Basis Polynomials',
        math: [
          'L_i(X) := \\prod_{j \\neq i} \\frac{X - x_j}{x_i - x_j}',
          '\\deg L_i = d \\quad (0 \\le i \\le d)',
        ],
        note: 'Because the nodes $x_0, \\dots, x_d$ are pairwise distinct, every denominator $x_i - x_j$ is nonzero in $F$, and each $L_i$ is a product of $d$ linear factors.',
        isKeyManipulation: true,
        tag: 'thm-10.10-basis',
        chips: [
          { text: 'deg Lᵢ = d', tone: 'blue' },
          { text: 'xᵢ ≠ xⱼ ⇒ denom ≠ 0', tone: 'ink' },
        ],
      },
      {
        label: '2. Kronecker Delta Indicator Property',
        math: [
          'L_i(x_i) = 1, \\qquad L_i(x_j) = 0 \\; (j \\neq i)',
        ],
        note: 'Plugging $X = x_i$ makes every fraction $\\frac{x_i - x_j}{x_i - x_j} = 1$, whereas plugging $X = x_j$ ($j \\neq i$) zeroes out the $j$-th factor in the numerator.',
        isKeyManipulation: true,
        tag: 'thm-10.10-delta',
        chips: [{ text: 'Lᵢ(xⱼ) = δᵢⱼ', tone: 'green' }],
      },
      {
        label: '3. Assemble the Interpolant P(X)',
        math: [
          'P(X) := \\sum_{i=0}^{d} y_i L_i(X)',
          'P(x_k) = \\sum_{i=0}^d y_i \\delta_{ik} = y_k',
        ],
        note: 'A linear combination of degree-$d$ polynomials has $\\deg P \\le d$, and evaluating at each node $x_k$ recovers $y_k$ immediately.',
        tag: 'thm-10.10-build',
        chips: [{ text: 'Existence proved', tone: 'violet' }],
      },
      {
        label: '4. Uniqueness via Root-Count Bound',
        math: [
          'D(X) := P_1(X) - P_2(X), \\quad \\deg D \\le d',
          'D(x_0) = \\dots = D(x_d) = 0 \\implies D \\equiv 0',
        ],
        note: 'Any two solutions $P_1, P_2$ of degree $\\le d$ produce a difference $D$ with $d + 1$ distinct roots; by Theorem 10.3(c), $D$ must be the zero polynomial, so $P_1 = P_2$.',
        isKeyManipulation: true,
        tag: 'thm-10.10-uniq',
        chips: [{ text: 'd + 1 roots ⇒ P₁ = P₂', tone: 'gold' }],
      },
    ],
    takeaway:
      'A degree-$d$ polynomial is COMPLETELY determined by its values at any $d + 1$ points; over $\\mathbb{Q}$ or $\\mathbb{F}_p$, and for consecutive integers $0, 1, \\dots, d$, Newton’s finite-difference form computes the exact same unique polynomial in seconds!',
    relations: [
      { kind: 'requires', target: '10/thm-10.3' },
      { kind: 'motivates', target: '10/thm-10.11' },
    ],
  },
  {
    id: 'thm-10.11',
    chapter: 10,
    badge: 'Thm 10.11',
    title: "Pólya's Characterization of Integer-Valued Polynomials",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'finite-diff',
    source: 'Chapter 10 · Core Theorem · LIVE Module',
    priority: 'essential',
    page: 361,
    bookFigure: 'Fig 10.3 · Finite Difference Triangle for P(n) = (n² + n + 2)/2',
    statement:
      'Let $P \\in \\mathbb{Q}[X]$ have degree $d \\ge 0$, and define the binomial polynomials $\\binom{X}{0} := 1$ and $\\binom{X}{k} := \\frac{X(X-1)\\cdots(X-k+1)}{k!}$ for $k \\ge 1$.\n(a) **Newton Expansion:** There exist unique rationals $c_0, c_1, \\dots, c_d \\in \\mathbb{Q}$ such that $P(X) = \\sum_{k=0}^d c_k \\binom{X}{k}$, and explicitly $c_k = (\\Delta^k P)(0)$.\n(b) **Pólya’s Criterion:** The following are equivalent: (i) $P(n) \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$; (ii) $P(n) \\in \\mathbb{Z}$ at $d + 1$ consecutive integers $n_0, n_0 + 1, \\dots, n_0 + d$; (iii) $c_k \\in \\mathbb{Z}$ for every $0 \\le k \\le d$. In particular, $d!\\, P(X) \\in \\mathbb{Z}[X]$ whenever $P$ is integer-valued.',
    keyIdea:
      'Pascal’s identity makes $\\Delta \\binom{X}{k} = \\binom{X}{k-1}$, so the binomial polynomials are the eigen-shift basis of $\\Delta$: evaluating $\\Delta^k P(0)$ reads off the exact Newton coefficient $c_k$ from the left diagonal of the difference triangle!',
    whyItWorks:
      'In calculus, taking derivatives of $x^k$ gives $k x^{k-1}$ and Taylor’s series reconstructs any polynomial from $f^{(k)}(0)$. For discrete integers, forward differences $\\Delta f(x) = f(x+1) - f(x)$ act as the discrete derivative, and $\\binom{X}{k}$ plays the role of $x^k / k!$, so Newton’s formula is literally the discrete Taylor series!',
    steps: [
      {
        label: '1. Binomial Basis Action of Δ',
        math: [
          '\\Delta \\binom{X}{k} = \\binom{X+1}{k} - \\binom{X}{k} = \\binom{X}{k-1} \\quad (k \\ge 1), \\qquad \\Delta \\binom{X}{0} = 0',
        ],
        note: 'Because $\\binom{X}{0}, \\dots, \\binom{X}{d}$ have distinct degrees $0, 1, \\dots, d$, they form a $\\mathbb{Q}$-basis of polynomials of degree $\\le d$, so $P(X) = \\sum_{k=0}^d c_k \\binom{X}{k}$ uniquely.',
        isKeyManipulation: true,
        tag: 'thm-10.11-basis',
        chips: [{ text: 'Δ C(X, k) = C(X, k − 1)', tone: 'blue' }],
      },
      {
        label: '2. Read Off cₖ from the Left Edge ΔᵏP(0)',
        math: [
          '(\\Delta^m P)(X) = \\sum_{k=m}^{d} c_k \\binom{X}{k - m} \\implies (\\Delta^m P)(0) = c_m',
        ],
        note: 'At $X = 0$, $\\binom{0}{0} = 1$ while $\\binom{0}{r} = 0$ for all $r \\ge 1$, so the $m$-th forward difference at $0$ isolates $c_m$ cleanly!',
        isKeyManipulation: true,
        tag: 'thm-10.11-edge',
        chips: [{ text: 'cₖ = ΔᵏP(0)', tone: 'green' }],
      },
      {
        label: '3. Equivalence (i) ⇔ (ii) and (i) ⇔ (iii)',
        math: [
          'P(n_0 + j) \\in \\mathbb{Z} \\; (0 \\le j \\le d) \\implies \\Delta^k P(n_0) \\in \\mathbb{Z} \\implies P(X) = \\sum_{k=0}^d \\Delta^k P(n_0)\\binom{X - n_0}{k}',
        ],
        note: '(i)$\\Rightarrow$(ii) is immediate. For (ii)$\\Rightarrow$(i), applying part (a) to $P(X + n_0)$ gives $P(X) = \\sum_{k=0}^d \\Delta^k P(n_0)\\binom{X - n_0}{k}$; since $P(n_0 + j) \\in \\mathbb{Z}$ ($0 \\le j \\le d$), every $\\Delta^k P(n_0) \\in \\mathbb{Z}$, and $\\binom{n - n_0}{k} \\in \\mathbb{Z}$ for ALL $n \\in \\mathbb{Z}$ (including negative $n - n_0$, since $\\binom{-m}{k} = (-1)^k \\binom{m+k-1}{k}$), proving $P(n) \\in \\mathbb{Z}$. Setting $n_0 = 0$ immediately yields (i)$\\Leftrightarrow$(iii) via $c_k = \\Delta^k P(0)$!',
        isKeyManipulation: true,
        tag: 'thm-10.11-equiv',
        chips: [{ text: 'd + 1 consecutive values suffice!', tone: 'gold' }],
      },
      {
        label: '4. Denominator Bound d! P(X) ∈ ℤ[X]',
        math: [
          'd!\\, P(X) = \\sum_{k=0}^{d} c_k \\frac{d!}{k!} X(X-1)\\cdots(X-k+1) \\in \\mathbb{Z}[X]',
        ],
        note: 'Multiplying by $d!$ clears every denominator $k!$, yielding an ordinary integer-coefficient polynomial; hence $(a - b) \\mid d!(P(a) - P(b))$ for every integer-valued $P$!',
        tag: 'thm-10.11-denom',
        chips: [{ text: 'd! P(X) ∈ ℤ[X]', tone: 'violet' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Induction on Degree d via ΔP',
        summary: 'Induct directly on deg P = d to prove (i) ⇒ (iii): ΔP has degree d − 1 and is integer-valued, then integrate back using Pascal’s telescoping sum.',
        steps: [
          {
            label: '1. Base case d = 0 and degree drop for ΔP',
            math: ['\\deg P = 0 \\implies P(X) = c_0 = P(0) \\in \\mathbb{Z}; \\qquad d \\ge 1 \\implies \\deg(\\Delta P) = d - 1'],
            note: 'For $d = 0$, a constant integer-valued polynomial has $c_0 = P(0) \\in \\mathbb{Z}$. For $d \\ge 1$, $\\Delta P$ has degree $d - 1$ and satisfies $(\\Delta P)(n) = P(n+1) - P(n) \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$.',
            tag: 'ind-drop',
            chips: [{ text: 'ΔP integer-valued, deg d − 1', tone: 'blue', tag: 'ind-drop' }],
          },
          {
            label: '2. Apply induction hypothesis to ΔP and antidifference',
            math: [
              '\\Delta P(X) = \\sum_{k=0}^{d-1} b_k \\binom{X}{k} \\; (b_k \\in \\mathbb{Z}) \\implies Q(X) := P(X) - \\sum_{k=0}^{d-1} b_k \\binom{X}{k + 1}',
              '\\Delta Q(X) = \\Delta P(X) - \\sum_{k=0}^{d-1} b_k \\binom{X}{k} \\equiv 0',
            ],
            note: 'Using $\\Delta\\binom{X}{k+1} = \\binom{X}{k}$, the difference $Q(X)$ satisfies $Q(X+1) = Q(X)$ identically.',
            isKeyManipulation: true,
            tag: 'ind-anti',
            chips: [{ text: 'ΔQ ≡ 0 ⇒ Q is constant', tone: 'green', tag: 'ind-anti' }],
          },
          {
            label: '3. Lock the constant Q(X) = P(0) ∈ ℤ',
            math: ['Q(X) \\equiv Q(0) = P(0) \\in \\mathbb{Z} \\implies P(X) = P(0)\\binom{X}{0} + \\sum_{k=1}^d b_{k-1}\\binom{X}{k}'],
            note: 'Any polynomial with $Q(X+1) = Q(X)$ is constant (infinitely many roots for $Q(X) - Q(0)$), proving every Newton coefficient is an integer!',
            tag: 'ind-done',
            chips: [{ text: 'All cₖ ∈ ℤ by induction', tone: 'gold', tag: 'ind-done' }],
          },
        ],
      },
    ],
    takeaway:
      'Testing $P(n) \\in \\mathbb{Z}$ at just $d + 1$ consecutive integers guarantees $P(n) \\in \\mathbb{Z}$ for EVERY integer $n$, and multiplying by $d!$ lets you deploy the Master Law $(a - b) \\mid d!(P(a) - P(b))$!',
    pitfall:
      'Two classic traps: (1) $P(\\mathbb{Z}) \\subseteq \\mathbb{Z}$ does NOT imply $P \\in \\mathbb{Z}[X]$ ($\\binom{X}{2} = \\frac{1}{2}X^2 - \\frac{1}{2}X$ has fractional coefficients!); (2) the $d + 1$ test points in Pólya’s Criterion MUST be CONSECUTIVE integers, e.g. $P(X) = \\frac{X}{2}$ is integral on $0, 2$ yet fails at $1$!',
    relations: [
      { kind: 'requires', target: '10/def-10.9' },
    ],
  },
  {
    id: 'thm-10.12',
    chapter: 10,
    badge: 'Thm 10.12',
    title: "Schur's Theorem, 1912",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 363,
    statement:
      'Let $P(X) \\in \\mathbb{Z}[X]$ be any non-constant polynomial. Then the set of prime divisors of its nonzero values,\n$$\\mathcal{P}(P) := \\{p \\text{ prime} : \\exists\\, n \\in \\mathbb{Z} \\text{ with } P(n) \\neq 0 \\text{ and } p \\mid P(n)\\},$$\nis **infinite**.',
    keyIdea:
      'If $c = P(0) \\neq 0$ and only finitely many primes $M = p_1\\cdots p_r$ could divide values of $P$, evaluate $P(cmM) / c = 1 + mM Q(cmM)$: for large $m$ its magnitude exceeds $1$, forcing a brand new prime divisor coprime to $M$!',
    steps: [
      {
        label: '1. Trivial Case P(0) = 0',
        math: [
          'P(0) = 0 \\implies P(X) = X Q(X) \\implies p \\mid P(p) \\text{ for all primes } p',
        ],
        note: 'Because $P$ is non-constant it has only finitely many roots, so for all sufficiently large primes $p$ we have $P(p) \\neq 0$ and $p \\mid P(p)$, yielding infinitely many primes immediately.',
        tag: 'thm-10.12-zero',
        chips: [{ text: 'P(0) = 0 ⇒ p | P(p)', tone: 'ink' }],
      },
      {
        label: '2. Assume Finitely Many Primes when c = P(0) ≠ 0',
        math: [
          '\\mathcal{P}(P) = \\{p_1, \\dots, p_r\\}, \\qquad M := p_1 p_2 \\cdots p_r, \\qquad P(X) = c + X Q(X)',
        ],
        note: 'Suppose for contradiction that only finitely many primes appear in $\\mathcal{P}(P)$ (setting $M := 1$ if $\\mathcal{P}(P) = \\varnothing$), and write $P(X) = c + XQ(X)$ with $Q \\in \\mathbb{Z}[X]$ nonzero.',
        tag: 'thm-10.12-setup',
        chips: [{ text: 'M = p₁⋯pᵣ', tone: 'blue' }],
      },
      {
        label: '3. Scale Out c at Multiple cmM',
        math: [
          'P(cmM) = c + cmM\\, Q(cmM) = c\\bigl(1 + mM\\, Q(cmM)\\bigr) =: c\\, N_m',
        ],
        note: 'Because $P(X)$ is non-constant, $|P(cmM)| \\to \\infty$ as $m \\to \\infty$, so $|N_m| = |P(cmM)/c| \\to \\infty$. Choose $m \\in \\mathbb{Z}_{>0}$ large enough that $|N_m| > 1$.',
        isKeyManipulation: true,
        tag: 'thm-10.12-scale',
        chips: [
          { text: 'Nₘ = 1 + mM Q(cmM)', tone: 'violet' },
          { text: '|Nₘ| > 1 for large m', tone: 'gold' },
        ],
      },
      {
        label: '4. Harvest a Forbidden New Prime',
        math: [
          'q \\mid N_m \\implies q \\mid P(cmM) \\neq 0 \\quad \\text{and} \\quad N_m \\equiv 1 \\pmod{M} \\implies q \\nmid M \\quad (\\bot)',
        ],
        note: 'Any prime divisor $q$ of $N_m$ divides $c N_m = P(cmM) \\neq 0$, so $q \\in \\mathcal{P}(P)$ must divide $M$, contradicting $N_m \\equiv 1 \\pmod{M}$!',
        isKeyManipulation: true,
        tag: 'thm-10.12-contra',
        chips: [{ text: 'q | Nₘ ⇒ q ∉ {p₁,…,pᵣ}', tone: 'green' }],
      },
    ],
    takeaway:
      'Schur’s Theorem is BOTH a non-existence theorem (no non-constant $P \\in \\mathbb{Z}[X]$ can produce only primes) AND a prime-harvesting engine for Olympiad CRT constructions like L3.2!',
    pitfall:
      'Always handle $P(0) = 0$ separately before dividing by $c = P(0)$, and never forget to justify $|N_m| > 1$ (since $N_m = \\pm 1$ has NO prime divisors!) using $|P(x)| \\to \\infty$ for non-constant $P$.',
    relations: [
      { kind: 'requires', target: '10/thm-10.4' },
      { kind: 'motivates', target: '10/thm-10.22' },
    ],
  },
  {
    id: 'def-10.13',
    chapter: 10,
    badge: 'Def 10.13',
    title: 'Content, Primitive Polynomials, and Irreducibility',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Factorization & Gauss',
    page: 364,
    statement:
      'For a nonzero polynomial $P(X) = a_n X^n + \\dots + a_0 \\in \\mathbb{Z}[X]$, its **content** is $c(P) := \\gcd(|a_0|, |a_1|, \\dots, |a_n|) \\in \\mathbb{Z}_{>0}$. We call $P$ **primitive** if $c(P) = 1$, and every nonzero $P \\in \\mathbb{Z}[X]$ factors uniquely as $P = c(P) P_0$ with $P_0$ primitive. A non-constant $P \\in \\mathbb{Q}[X]$ is **irreducible in $\\mathbb{Q}[X]$** if it cannot be written as $P = GH$ with $G, H \\in \\mathbb{Q}[X]$ of degrees $\\ge 1$. A nonzero non-unit $P \\in \\mathbb{Z}[X]$ is **irreducible in $\\mathbb{Z}[X]$** if $P = GH$ in $\\mathbb{Z}[X]$ implies $G = \\pm 1$ or $H = \\pm 1$.',
    keyIdea:
      'Every integer polynomial splits cleanly into its scalar GCD content $c(P)$ times a primitive polynomial $P_0$; watching out for constant factors explains why $2X + 2$ is irreducible in $\\mathbb{Q}[X]$ yet reducible in $\\mathbb{Z}[X]$!',
    steps: [
      {
        label: '1. Factor Out the Scalar Content c(P)',
        math: [
          'P(X) = c(P) P_0(X), \\qquad c(P) = \\gcd(|a_0|, \\dots, |a_n|), \\qquad c(P_0) = 1',
        ],
        note: 'Dividing all coefficients of $P$ by their positive GCD produces a primitive polynomial $P_0 \\in \\mathbb{Z}[X]$ with no common prime factor across its coefficients.',
        tag: 'def-10.13-cont',
        chips: [{ text: 'P = c(P)·P₀', tone: 'blue' }],
      },
      {
        label: '2. Extension to Rational Polynomials',
        math: [
          'G \\in \\mathbb{Q}[X] \\setminus \\{0\\} \\implies G(X) = \\frac{u}{v} G_0(X), \\quad u, v \\in \\mathbb{Z}_{>0},\\; \\gcd(u, v) = 1,\\; G_0 \\in \\mathbb{Z}[X] \\text{ primitive}',
        ],
        note: 'Clearing denominators of $G \\in \\mathbb{Q}[X]$ and factoring out the numerator GCD gives a unique positive rational content $c(G) = u/v$ times a primitive integer polynomial $G_0$.',
        isKeyManipulation: true,
        tag: 'def-10.13-rat',
        chips: [{ text: 'Unique primitive shadow G₀', tone: 'green' }],
      },
      {
        label: '3. Subtle Contrast: ℚ[X] vs ℤ[X] Irreducibility',
        math: [
          '2X + 2 = 2(X + 1): \\text{ irreducible in } \\mathbb{Q}[X], \\quad \\text{reducible in } \\mathbb{Z}[X]',
        ],
        note: 'In $\\mathbb{Q}[X]$, $2$ is a unit so $2(X+1)$ is a trivial factorization; in $\\mathbb{Z}[X]$, $2 \\neq \\pm 1$ is a non-unit! Gauss’s Lemma shows that for PRIMITIVE polynomials, the two notions match completely.',
        tag: 'def-10.13-diff',
        chips: [{ text: '2 is a unit in ℚ, not in ℤ', tone: 'gold' }],
      },
    ],
    takeaway:
      'Always pull out the content $c(P)$ first so you work with a primitive polynomial; then irreducibility over $\\mathbb{Q}[X]$ and over $\\mathbb{Z}[X]$ become identical by Gauss’s Lemma!',
    relations: [
      { kind: 'requires', target: '10/def-10.1' },
    ],
  },
  {
    id: 'lem-10.14',
    chapter: 10,
    badge: 'Lem 10.14',
    title: "Gauss's Lemma & Reducibility Equivalence ℚ[X] ↔ ℤ[X]",
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Lemma',
    priority: 'essential',
    page: 364,
    statement:
      '(a) The product of two primitive polynomials in $\\mathbb{Z}[X]$ is primitive.\n(b) For any nonzero $A, B \\in \\mathbb{Z}[X]$, $c(AB) = c(A)c(B)$.\n(c) If $P \\in \\mathbb{Z}[X]$ factors as $P = GH$ in $\\mathbb{Q}[X]$, then there exist nonzero $\\alpha, \\beta \\in \\mathbb{Q}$ with $\\alpha\\beta = 1$ such that $\\alpha G, \\beta H \\in \\mathbb{Z}[X]$ and $P = (\\alpha G)(\\beta H)$ in $\\mathbb{Z}[X]$. Consequently, a primitive $P \\in \\mathbb{Z}[X]$ is irreducible in $\\mathbb{Q}[X]$ if and only if it is irreducible in $\\mathbb{Z}[X]$.',
    keyIdea:
      'If a prime $p$ divided the product of two primitive polynomials, picking the FIRST coefficients $a_{i_0}$ and $b_{j_0}$ not divisible by $p$ creates a survivor term $a_{i_0} b_{j_0} \\not\\equiv 0 \\pmod{p}$ at degree $i_0 + j_0$!',
    steps: [
      {
        label: '1. Pick Minimal Non-Zero Indices mod p',
        math: [
          'A(X) = \\sum a_i X^i, \\; B(X) = \\sum b_j X^j \\text{ primitive}; \\quad p \\nmid a_{i_0},\\; p \\nmid b_{j_0} \\text{ minimal}',
        ],
        note: 'Suppose for contradiction some prime $p$ divides every coefficient of $D = AB$. Since $A$ and $B$ are primitive, each has a smallest index ($i_0$ and $j_0$) whose coefficient is not divisible by $p$.',
        tag: 'lem-10.14-min',
        chips: [{ text: 'Minimal i₀, j₀ with p ∤ coeff', tone: 'blue' }],
      },
      {
        label: '2. Isolate the Surviving Product Coefficient',
        math: [
          'd_{i_0 + j_0} = a_{i_0} b_{j_0} + \\sum_{\\substack{i + j = i_0 + j_0 \\\\ i < i_0}} a_i b_j + \\sum_{\\substack{i + j = i_0 + j_0 \\\\ j < j_0}} a_i b_j \\equiv a_{i_0} b_{j_0} \\not\\equiv 0 \\pmod{p}',
        ],
        note: 'Every other pair $(i, j)$ summing to $i_0 + j_0$ has either $i < i_0$ (so $p \\mid a_i$) or $j < j_0$ (so $p \\mid b_j$). Thus $d_{i_0 + j_0} \\equiv a_{i_0} b_{j_0} \\not\\equiv 0 \\pmod{p}$, contradiction!',
        isKeyManipulation: true,
        tag: 'lem-10.14-surv',
        chips: [{ text: 'd(i₀+j₀) ≡ a(i₀)b(j₀) ≢ 0', tone: 'green' }],
      },
      {
        label: '3. Multiplicativity of Content c(AB) = c(A)c(B)',
        math: [
          'A = c(A)A_0,\\; B = c(B)B_0 \\; (A_0, B_0 \\text{ primitive}) \\implies AB = c(A)c(B)\\,(A_0 B_0)',
          'c(AB) = c(A)c(B)\\,c(A_0 B_0) = c(A)c(B)',
        ],
        note: 'Write $A = c(A)A_0$ and $B = c(B)B_0$ with $A_0, B_0 \\in \\mathbb{Z}[X]$ primitive. Since $A_0 B_0$ is primitive by part (a), $c(A_0 B_0) = 1$, giving $c(AB) = c(A)c(B)$ immediately.',
        tag: 'lem-10.14-mult',
        chips: [{ text: 'c(AB) = c(A) c(B)', tone: 'violet' }],
      },
      {
        label: '4. Transfer Rational Factorizations to ℤ[X]',
        math: [
          'G = \\frac{u_1}{v_1} G_0,\\; H = \\frac{u_2}{v_2} H_0,\\; P = c(P)P_0 \\; (G_0, H_0, P_0 \\text{ primitive},\\; u_i, v_i \\in \\mathbb{Z}_{>0})',
          'v_1 v_2\\, c(P)\\, P_0 = u_1 u_2\\, (G_0 H_0) \\implies \\frac{u_1 u_2}{v_1 v_2} = c(P) \\in \\mathbb{Z}_{>0}, \\qquad \\alpha := \\frac{u_2}{v_2},\\; \\beta := \\frac{v_2}{u_2}',
        ],
        note: 'For nonzero $P$, clear denominators and pull out positive contents to write $G = \\frac{u_1}{v_1} G_0$, $H = \\frac{u_2}{v_2} H_0$, and $P = c(P)P_0$ with $u_i, v_i \\in \\mathbb{Z}_{>0}$ and $G_0, H_0, P_0 \\in \\mathbb{Z}[X]$ primitive. Taking contents on both sides (since $G_0 H_0$ is primitive and all scalars are positive) forces $u_1 u_2 / (v_1 v_2) = c(P) \\in \\mathbb{Z}_{>0}$. Setting $\\alpha := u_2 / v_2$ and $\\beta := v_2 / u_2$ gives $\\alpha\\beta = 1$, $\\alpha G = c(P)G_0 \\in \\mathbb{Z}[X]$, and $\\beta H = H_0 \\in \\mathbb{Z}[X]$, so $P = (\\alpha G)(\\beta H)$ in $\\mathbb{Z}[X]$ (if $P = 0$, WLOG $G = 0$, pick $\\beta \\in \\mathbb{Z}_{>0}$ clearing denominators of $H$ and $\\alpha := 1/\\beta$). For primitive $P$, no factor in $\\mathbb{Z}[X]$ can be a constant $\\neq \\pm 1$ (since it would divide $c(P) = 1$), so irreducibility in $\\mathbb{Q}[X]$ and $\\mathbb{Z}[X]$ coincide.',
        isKeyManipulation: true,
        tag: 'lem-10.14-transfer',
        chips: [{ text: 'ℚ[X] factor ⇒ ℤ[X] factor!', tone: 'gold' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Reduction Modulo p in the Integral Domain 𝔽ₚ[X]',
        summary: 'Use the ring homomorphism ℤ[X] → 𝔽ₚ[X] to prove Part (a) in two lines without index chasing!',
        steps: [
          {
            label: '1. Interpret primitivity as nonzero reduction mod every prime p',
            math: ['P \\in \\mathbb{Z}[X] \\text{ is primitive} \\iff \\overline{P} \\neq 0 \\text{ in } \\mathbb{F}_p[X] \\text{ for every prime } p'],
            note: 'A prime $p$ divides all coefficients of $P$ if and only if the reduced polynomial $\\overline{P} \\in \\mathbb{F}_p[X]$ is the zero polynomial.',
            tag: 'fp-prim',
            chips: [{ text: 'Primitive ⇔ P̄ ≠ 0 in 𝔽ₚ[X]', tone: 'blue', tag: 'fp-prim' }],
          },
          {
            label: '2. Invoke zero-divisor freedom of 𝔽ₚ[X]',
            math: ['\\overline{A} \\neq 0,\\; \\overline{B} \\neq 0 \\text{ in } \\mathbb{F}_p[X] \\implies \\overline{AB} = \\overline{A}\\,\\overline{B} \\neq 0 \\text{ in } \\mathbb{F}_p[X]'],
            note: 'Because $\\mathbb{F}_p$ is a field, $\\mathbb{F}_p[X]$ is an integral domain: the product of two nonzero polynomials has nonzero leading coefficient $\\operatorname{lc}(\\overline{A})\\operatorname{lc}(\\overline{B}) \\neq 0$.',
            isKeyManipulation: true,
            tag: 'fp-dom',
            chips: [{ text: '𝔽ₚ[X] has no zero divisors', tone: 'green', tag: 'fp-dom' }],
          },
          {
            label: '3. Conclude AB is primitive',
            math: ['\\forall\\, p \\text{ prime},\\; \\overline{AB} \\neq 0 \\implies c(AB) = 1'],
            note: 'No prime $p$ can divide the content of $AB$, so $AB$ is primitive, making Part (a) a two-line structural corollary of $\\mathbb{F}_p$ being a field!',
            tag: 'fp-done',
            chips: [{ text: 'c(AB) = 1 instantaneously', tone: 'gold', tag: 'fp-done' }],
          },
        ],
      },
    ],
    takeaway:
      'To prove a polynomial $P \\in \\mathbb{Z}[X]$ is irreducible over $\\mathbb{Q}$, you ONLY ever need to rule out non-trivial factorizations with INTEGER coefficients, never chase rational denominators!',
    pitfall:
      'Never drop the word **primitive** when equating irreducibility in $\\mathbb{Q}[X]$ and $\\mathbb{Z}[X]$: $2X + 2 = 2(X + 1)$ is irreducible in $\\mathbb{Q}[X]$ (since $2$ is a unit in $\\mathbb{Q}$) yet reducible in $\\mathbb{Z}[X]$!',
    relations: [
      { kind: 'requires', target: '10/def-10.13' },
      { kind: 'appliesTo', target: '10/we-10.29' },
    ],
  },
  {
    id: 'thm-10.15',
    chapter: 10,
    badge: 'Thm 10.15',
    title: "Eisenstein's Irreducibility Criterion",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'eisenstein-newton',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 365,
    bookFigure: 'Fig 10.4 · Eisenstein p-Valuation Strip & 2-adic Newton Polygon of (X + 1)⁴ + 1',
    statement:
      'Let $P(X) = a_n X^n + a_{n-1} X^{n-1} + \\dots + a_1 X + a_0 \\in \\mathbb{Z}[X]$ ($n \\ge 1$). If there exists a prime $p$ satisfying:\n(1) $p \\nmid a_n$,\n(2) $p \\mid a_i$ for all $0 \\le i \\le n - 1$, and\n(3) $p^2 \\nmid a_0$,\nthen $P(X)$ is **irreducible in $\\mathbb{Q}[X]$** (and in $\\mathbb{Z}[X]$ if $P$ is primitive).',
    keyIdea:
      'Suppose $P = GH$ in $\\mathbb{Z}[X]$ via Gauss’s Lemma: because $p \\parallel a_0 = b_0 c_0$, $p$ divides exactly one of $b_0, c_0$; tracking the first coefficient of $G$ not divisible by $p$ forces $p \\nmid a_k$ at degree $k \\le \\deg G < n$, contradiction!',
    whyItWorks:
      'Look at $P(X)$ through mod-$p$ goggles: every coefficient except the top one disappears, leaving $\\overline{P}(X) = \\overline{a_n} X^n$. Any factorization $P = GH$ would force BOTH $\\overline{G}$ and $\\overline{H}$ to be pure powers of $X$, which forces $p$ to divide both constant terms $b_0$ and $c_0$, making $p^2 \\mid a_0$, which Eisenstein’s third rule explicitly forbids!',
    steps: [
      {
        label: '1. Lift Rational Factorization to ℤ[X]',
        math: [
          'P(X) = G(X)H(X), \\quad G = \\sum_{i=0}^r b_i X^i, \\; H = \\sum_{j=0}^s c_j X^j \\in \\mathbb{Z}[X], \\quad r, s \\ge 1',
        ],
        note: 'By Gauss’s Lemma (Lem 10.14), any non-trivial factorization in $\\mathbb{Q}[X]$ yields one in $\\mathbb{Z}[X]$ with $r + s = n$ and $1 \\le r, s < n$.',
        tag: 'thm-10.15-gauss',
        chips: [{ text: '1 ≤ r, s < n', tone: 'blue' }],
      },
      {
        label: '2. Split the Constant Term a₀ = b₀ c₀',
        math: [
          'p \\mid a_0 = b_0 c_0 \\quad \\text{and} \\quad p^2 \\nmid a_0 \\implies \\text{WLOG } p \\mid b_0 \\text{ and } p \\nmid c_0',
        ],
        note: 'Condition (2) gives $p \\mid b_0 c_0$, while condition (3) forbids $p$ from dividing BOTH $b_0$ and $c_0$.',
        isKeyManipulation: true,
        tag: 'thm-10.15-const',
        chips: [{ text: 'p | b₀, p ∤ c₀', tone: 'green' }],
      },
      {
        label: '3. Find the Minimal Index k with p ∤ bₖ',
        math: [
          'p \\nmid a_n = b_r c_s \\implies p \\nmid b_r \\implies \\exists\\text{ minimal } k \\in \\{1, \\dots, r\\} \\text{ with } p \\nmid b_k',
        ],
        note: 'Because $p \\nmid b_r$, not all coefficients of $G$ are multiples of $p$; since $p \\mid b_0$, the smallest non-multiple index satisfies $1 \\le k \\le r < n$.',
        tag: 'thm-10.15-mink',
        chips: [{ text: '1 ≤ k ≤ r < n', tone: 'violet' }],
      },
      {
        label: '4. Coefficient aₖ Contradicts Condition (2)',
        math: [
          'a_k = b_k c_0 + b_{k-1} c_1 + \\dots + b_0 c_k \\equiv b_k c_0 \\not\\equiv 0 \\pmod{p} \\quad (\\bot)',
        ],
        note: 'Every term $b_i c_{k-i}$ with $i < k$ is divisible by $p$, while $p \\nmid b_k$ and $p \\nmid c_0$ give $p \\nmid a_k$ for $k < n$, contradicting condition (2)!',
        isKeyManipulation: true,
        tag: 'thm-10.15-contra',
        chips: [{ text: 'p ∤ aₖ with k < n (⊥)', tone: 'red' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Reduction Modulo p to aₙ Xⁿ in 𝔽ₚ[X]',
        summary: 'Reduce P = GH modulo p in the UFD 𝔽ₚ[X]: unique factorization forces both Ḡ and H̄ to be monomials divisible by X!',
        steps: [
          {
            label: '1. Reduce P = GH modulo p in 𝔽ₚ[X]',
            math: ['\\overline{P}(X) = \\overline{a_n} X^n = \\overline{G}(X)\\,\\overline{H}(X) \\quad \\text{in } \\mathbb{F}_p[X] \\quad (\\overline{a_n} \\neq 0)'],
            note: 'Conditions (1) and (2) kill every lower-degree term mod $p$ while keeping $\\overline{a_n} \\neq 0$, so $\\deg \\overline{P} = n = \\deg \\overline{G} + \\deg \\overline{H}$ forces $\\deg \\overline{G} = r \\ge 1$ and $\\deg \\overline{H} = s \\ge 1$.',
            isKeyManipulation: true,
            tag: 'eis-fp1',
            chips: [{ text: 'P̄(X) = aₙ Xⁿ in 𝔽ₚ[X]', tone: 'blue', tag: 'eis-fp1' }],
          },
          {
            label: '2. Unique factorization in 𝔽ₚ[X] forces X | Ḡ and X | H̄',
            math: ['\\overline{G}(X) = \\overline{b_r} X^r, \\qquad \\overline{H}(X) = \\overline{c_s} X^s \\qquad (r, s \\ge 1)'],
            note: 'Because $\\mathbb{F}_p[X]$ is a UFD and $X$ is irreducible, the only factors of $X^n$ (up to scalars) are powers of $X$.',
            isKeyManipulation: true,
            tag: 'eis-fp2',
            chips: [{ text: 'Ḡ = bᵣXʳ, H̄ = cₛXˢ', tone: 'green', tag: 'eis-fp2' }],
          },
          {
            label: '3. Constant terms contradict p² ∤ a₀',
            math: ['r, s \\ge 1 \\implies \\overline{b_0} = \\overline{c_0} = 0 \\implies p \\mid b_0 \\text{ and } p \\mid c_0 \\implies p^2 \\mid b_0 c_0 = a_0 \\; (\\bot)'],
            note: 'Because $r, s \\ge 1$, both $\\overline{G}(X)$ and $\\overline{H}(X)$ have zero constant term mod $p$, forcing $p \\mid b_0$ AND $p \\mid c_0$; hence $p^2 \\mid b_0 c_0 = a_0$, shattering condition (3) in one clean blow!',
            tag: 'eis-fp3',
            chips: [{ text: 'p² | b₀c₀ = a₀ (⊥)', tone: 'red', tag: 'eis-fp3' }],
          },
        ],
      },
    ],
    takeaway:
      'When Eisenstein does not apply directly, ALWAYS try a linear shift $P(X + c)$ (especially $c = \\pm 1$) or reversal $X^n P(1/X)$: both preserve irreducibility over $\\mathbb{Q}[X]$!',
    pitfall:
      'All THREE conditions are mandatory: $X^2 + 4X + 4 = (X + 2)^2$ fails ONLY $2^2 \\nmid a_0$, while $2X^2 + 4X + 2 = 2(X + 1)^2$ fails ONLY $2 \\nmid a_2$ (and is reducible in both $\\mathbb{Q}[X]$ and $\\mathbb{Z}[X]$), always verify $p \\nmid a_n$, $p \\mid a_{0..n-1}$, AND $p^2 \\nmid a_0$!',
    relations: [
      { kind: 'requires', target: '10/def-10.13' },
      { kind: 'requires', target: '10/lem-10.14' },
      { kind: 'appliesTo', target: '10/l1.3' },
    ],
  },
  {
    id: 'thm-10.16',
    chapter: 10,
    badge: 'Thm 10.16',
    title: 'Irreducibility of the Prime Cyclotomic Polynomial Φₚ(X)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 366,
    statement:
      'For every prime $p$, the $p$-th cyclotomic polynomial\n$$\\Phi_p(X) := \\frac{X^p - 1}{X - 1} = X^{p-1} + X^{p-2} + \\dots + X + 1$$\nis **irreducible in $\\mathbb{Q}[X]$** (and in $\\mathbb{Z}[X]$).',
    keyIdea:
      'Shift by $X = Y + 1$ so the all-ones polynomial morphs into binomial coefficients $\\sum_{k=1}^p \\binom{p}{k} Y^{k-1}$, which satisfies Eisenstein at the prime $p$ instantaneously!',
    steps: [
      {
        label: '1. Shift Invariance of Irreducibility',
        math: [
          '\\Phi_p(X) = G(X)H(X) \\iff \\Phi_p(Y + 1) = G(Y + 1)H(Y + 1)',
        ],
        note: 'The substitution $X = Y + 1$ is a ring automorphism of $\\mathbb{Q}[X]$ preserving degrees, so $\\Phi_p(X)$ is irreducible iff $\\Phi_p(Y + 1)$ is irreducible.',
        tag: 'thm-10.16-shift',
        chips: [{ text: 'Shift X = Y + 1', tone: 'blue' }],
      },
      {
        label: '2. Binomial Expansion of Φₚ(Y + 1)',
        math: [
          '\\Phi_p(Y + 1) = \\frac{(Y + 1)^p - 1}{Y} = \\sum_{k=1}^{p} \\binom{p}{k} Y^{k-1} = Y^{p-1} + \\binom{p}{p-1}Y^{p-2} + \\dots + \\binom{p}{2}Y + p',
        ],
        note: 'The constant $-1$ cancels the $k = 0$ term of $(Y + 1)^p$, and dividing by $Y$ drops every exponent by $1$.',
        isKeyManipulation: true,
        tag: 'thm-10.16-bin',
        chips: [{ text: 'Constant term = p', tone: 'violet' }],
      },
      {
        label: '3. Verify All Three Eisenstein Conditions at p',
        math: [
          'p \\nmid 1, \\qquad p \\mid \\binom{p}{k} \\; (1 \\le k \\le p - 1), \\qquad p^2 \\nmid p',
        ],
        note: 'Leading coefficient is $1$; every intermediate binomial coefficient $\\binom{p}{k}$ is divisible by prime $p$; and the constant term is $p$, which is not divisible by $p^2$.',
        isKeyManipulation: true,
        tag: 'thm-10.16-eis',
        chips: [
          { text: 'Eisenstein at p!', tone: 'green' },
          { text: 'Φₚ(X) irreducible', tone: 'gold' },
        ],
      },
    ],
    takeaway:
      'The $X = Y + 1$ Eisenstein shift is the single cleanest irreducibility proof in algebra, and implies that the minimal polynomial of $\\zeta_p = e^{2\\pi i / p}$ has degree $p - 1$!',
    relations: [
      { kind: 'requires', target: '10/thm-10.15' },
      { kind: 'motivates', target: '10/thm-10.18' },
      { kind: 'motivates', target: '10/we-10.28' },
    ],
  },
  {
    id: 'def-10.17',
    chapter: 10,
    badge: 'Def 10.17',
    title: 'Algebraic Numbers, Minimal Polynomials, and Algebraic Integers',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Algebraic Numbers',
    priority: 'essential',
    page: 367,
    statement:
      '(a) A complex number $\\alpha \\in \\mathbb{C}$ is **algebraic (over $\\mathbb{Q}$)** if there exists a nonzero polynomial $P \\in \\mathbb{Q}[X]$ with $P(\\alpha) = 0$; otherwise $\\alpha$ is **transcendental** (e.g. $e, \\pi$). The set of all algebraic numbers is denoted $\\overline{\\mathbb{Q}}$.\n(b) The **minimal polynomial** $m_\\alpha(X) \\in \\mathbb{Q}[X]$ of an algebraic number $\\alpha$ is the unique monic polynomial of minimal degree in $\\mathbb{Q}[X]$ satisfying $m_\\alpha(\\alpha) = 0$; its degree $\\deg m_\\alpha$ is the **degree of $\\alpha$**.\n(c) A number $\\alpha \\in \\mathbb{C}$ is an **algebraic integer** if it is a root of some **monic** polynomial $P \\in \\mathbb{Z}[X]$. The set of all algebraic integers is denoted $\\overline{\\mathbb{Z}}$.',
    keyIdea:
      'Algebraic numbers are roots of nonzero integer polynomials; algebraic integers are the strictly tighter subset where the leading coefficient can be normalized to $1$ inside $\\mathbb{Z}[X]$!',
    steps: [
      {
        label: '1. Clearing Denominators Shows ℚ[X] ⇔ ℤ[X] for Algebraic Numbers',
        math: [
          '\\alpha \\in \\overline{\\mathbb{Q}} \\iff \\exists\\, P \\in \\mathbb{Z}[X] \\setminus \\{0\\},\\; P(\\alpha) = 0',
        ],
        note: 'Multiplying any rational polynomial by the LCM of its denominators produces a nonzero integer polynomial with the exact same roots.',
        tag: 'def-10.17-alg',
        chips: [{ text: 'Algebraic ⇔ root in ℤ[X]', tone: 'blue' }],
      },
      {
        label: '2. Monic Requirement Distinguishes Algebraic Integers',
        math: [
          '\\frac{1 + \\sqrt{5}}{2} \\in \\overline{\\mathbb{Z}} \\;\\text{ (root of } X^2 - X - 1\\text{)}, \\qquad \\frac{1}{2} \\in \\overline{\\mathbb{Q}} \\setminus \\overline{\\mathbb{Z}} \\;\\text{ (root of } 2X - 1\\text{)}',
        ],
        note: 'Even though the golden ratio $\\phi = (1+\\sqrt{5})/2$ looks fractional, it satisfies the MONIC integer polynomial $X^2 - X - 1 = 0$, so $\\phi \\in \\overline{\\mathbb{Z}}$! Meanwhile $1/2$ is algebraic but NOT an algebraic integer.',
        isKeyManipulation: true,
        tag: 'def-10.17-int',
        chips: [
          { text: 'φ = (1+√5)/2 ∈ ℤ̄', tone: 'green' },
          { text: '½ ∉ ℤ̄', tone: 'red' },
        ],
      },
      {
        label: '3. Minimal Polynomial Captures Degree of α',
        math: [
          '\\omega := e^{2\\pi i/3}, \\qquad m_{\\sqrt{2}}(X) = X^2 - 2, \\qquad m_{i}(X) = X^2 + 1, \\qquad m_{\\omega}(X) = X^2 + X + 1',
        ],
        note: 'Every algebraic number carries a canonical monic fingerprint $m_\\alpha(X)$ whose degree measures the dimension of $\\mathbb{Q}(\\alpha)$ over $\\mathbb{Q}$.',
        tag: 'def-10.17-min',
        chips: [{ text: '$m_\\alpha$ monic of min deg', tone: 'gold' }],
      },
    ],
    takeaway:
      'Never judge whether $\\alpha \\in \\overline{\\mathbb{Z}}$ by denominators in its radical expression: check whether its minimal polynomial $m_\\alpha(X)$ has ALL integer coefficients!',
  },
  {
    id: 'thm-10.18',
    chapter: 10,
    badge: 'Thm 10.18',
    title: 'Uniqueness, Divisibility, and Irreducibility of Minimal Polynomials',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 367,
    statement:
      'Let $\\alpha \\in \\overline{\\mathbb{Q}}$ be an algebraic number.\n(a) Its minimal polynomial $m_\\alpha \\in \\mathbb{Q}[X]$ exists and is unique.\n(b) For any $P \\in \\mathbb{Q}[X]$, $P(\\alpha) = 0 \\iff m_\\alpha(X) \\mid P(X)$ in $\\mathbb{Q}[X]$.\n(c) $m_\\alpha(X)$ is irreducible in $\\mathbb{Q}[X]$. Conversely, if $P \\in \\mathbb{Q}[X]$ is monic, irreducible in $\\mathbb{Q}[X]$, and satisfies $P(\\alpha) = 0$, then $P = m_\\alpha$.',
    keyIdea:
      'Euclidean division by $m_\\alpha$ leaves a remainder $R$ with $R(\\alpha) = 0$ and $\\deg R < \\deg m_\\alpha$, forcing $R \\equiv 0$ by minimality, which immediately proves divisibility, uniqueness, and irreducibility!',
    steps: [
      {
        label: '1. Existence via Well-Ordering & Monic Normalization',
        math: [
          'd := \\min\\{\\deg P : P \\in \\mathbb{Q}[X] \\setminus \\{0\\},\\; P(\\alpha) = 0\\}',
        ],
        note: 'By the Well-Ordering Principle, a minimum degree $d \\ge 1$ exists; dividing a witness of degree $d$ by its leading coefficient gives a monic $m_\\alpha$ of degree $d$.',
        tag: 'thm-10.18-ex',
        chips: [{ text: 'Well-Ordering on deg', tone: 'ink' }],
      },
      {
        label: '2. Divisibility Property via Euclidean Division',
        math: [
          'P(X) = m_\\alpha(X)Q(X) + R(X), \\quad \\deg R < \\deg m_\\alpha \\implies R(\\alpha) = P(\\alpha) = 0 \\implies R \\equiv 0',
        ],
        note: 'If $R \\neq 0$, it would be a nonzero annihilator of $\\alpha$ with strictly smaller degree than $m_\\alpha$, contradicting minimality! Hence $m_\\alpha \\mid P$.',
        isKeyManipulation: true,
        tag: 'thm-10.18-div',
        chips: [{ text: '$P(\\alpha) = 0 \\iff m_\\alpha \\mid P$', tone: 'blue' }],
      },
      {
        label: '3. Uniqueness & Irreducibility',
        math: [
          'm_\\alpha = GH \\; (\\deg G, \\deg H < d) \\implies G(\\alpha)H(\\alpha) = 0 \\implies G(\\alpha) = 0 \\text{ or } H(\\alpha) = 0 \\; (\\bot)',
        ],
        note: 'Uniqueness follows because any two monic minimal polynomials divide each other; irreducibility follows because $\\mathbb{C}$ has no zero divisors, so a smaller-degree factor would vanish at $\\alpha$!',
        isKeyManipulation: true,
        tag: 'thm-10.18-irr',
        chips: [
          { text: '$m_\\alpha$ irreducible in $\\mathbb{Q}[X]$', tone: 'green' },
          { text: 'Unique monic irreducible', tone: 'gold' },
        ],
      },
      {
        label: '4. Converse Identification Test',
        math: [
          'P \\text{ monic, irreducible, } P(\\alpha) = 0 \\implies m_\\alpha \\mid P \\implies P = m_\\alpha',
        ],
        note: 'Since $m_\\alpha \\mid P$ and $P$ is irreducible while $\\deg m_\\alpha \\ge 1$, the quotient must be a constant; both being monic forces $P = m_\\alpha$.',
        tag: 'thm-10.18-conv',
        chips: [{ text: 'Monic + Irred + $P(\\alpha)=0 \\Rightarrow m_\\alpha$', tone: 'violet' }],
      },
    ],
    takeaway:
      'To prove a polynomial $P(X)$ is the minimal polynomial of $\\alpha$, you only need THREE checks: (1) $P$ is monic, (2) $P(\\alpha) = 0$, and (3) $P$ is irreducible over $\\mathbb{Q}$!',
    relations: [
      { kind: 'requires', target: '10/def-10.17' },
      { kind: 'requires', target: '10/thm-10.2' },
    ],
  },
  {
    id: 'thm-10.19',
    chapter: 10,
    badge: 'Thm 10.19',
    title: 'Structure Theorem for Algebraic Integers',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Algebraic Number Theory',
    priority: 'low-prob',
    page: 368,
    statement:
      '(a) **Minimal Polynomial Criterion:** $\\alpha \\in \\overline{\\mathbb{Z}} \\iff m_\\alpha(X) \\in \\mathbb{Z}[X]$.\n(b) **Rational Algebraic Integers:** $\\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}$.\n(c) **Ring Closure:** If $\\alpha, \\beta \\in \\overline{\\mathbb{Z}}$, then $\\alpha + \\beta,\\; \\alpha - \\beta,$ and $\\alpha\\beta$ are all in $\\overline{\\mathbb{Z}}$ (so $\\overline{\\mathbb{Z}}$ is a subring of $\\mathbb{C}$, and similarly $\\overline{\\mathbb{Q}}$ is a subfield of $\\mathbb{C}$).',
    keyIdea:
      'Gauss’s Lemma forces any monic factor of a monic integer polynomial to stay in $\\mathbb{Z}[X]$ (proving $m_\\alpha \\in \\mathbb{Z}[X]$), and multiplication by $\\alpha + \\beta$ or $\\alpha\\beta$ on the $mn$-element basis $\\{\\alpha^i \\beta^j\\}$ gives an integer matrix whose characteristic polynomial is monic in $\\mathbb{Z}[X]$!',
    steps: [
      {
        label: '1. Proof of (a): Minimal Polynomial Lies in ℤ[X] via Gauss’s Lemma',
        math: [
          'P = m_\\alpha Q \\text{ in } \\mathbb{Q}[X], \\quad P \\text{ monic} \\in \\mathbb{Z}[X] \\implies d_1 m_\\alpha,\\, d_2 Q \\text{ primitive} \\in \\mathbb{Z}[X]',
          'd_1 d_2 P = (d_1 m_\\alpha)(d_2 Q) \\implies c(d_1 d_2 P) = d_1 d_2 = 1 \\implies d_1 = 1 \\implies m_\\alpha \\in \\mathbb{Z}[X]',
        ],
        note: 'Because $P$ and $m_\\alpha$ are both monic, the quotient $Q$ is also monic. Clear denominators of $m_\\alpha$ and $Q$ by their minimal positive integers $d_1, d_2$: monicity makes both $d_1 m_\\alpha$ and $d_2 Q$ primitive in $\\mathbb{Z}[X]$. Gauss’s Lemma makes their product primitive, so $1 = c(d_1 d_2 P) = d_1 d_2 c(P) = d_1 d_2$, forcing $d_1 = d_2 = 1$ and $m_\\alpha \\in \\mathbb{Z}[X]$!',
        isKeyManipulation: true,
        tag: 'thm-10.19-a',
        chips: [{ text: '$d_1 d_2 = 1 \\Rightarrow m_\\alpha \\in \\mathbb{Z}[X]$', tone: 'blue' }],
      },
      {
        label: '2. Proof of (b): ℤ̄ ∩ ℚ = ℤ',
        math: [
          'q \\in \\overline{\\mathbb{Z}} \\cap \\mathbb{Q} \\implies m_q(X) = X - q \\in \\mathbb{Z}[X] \\implies q \\in \\mathbb{Z}',
        ],
        note: 'Directly from part (a) (or the Monic Rational Root Theorem 10.6(c)): a rational number that is also an algebraic integer MUST be an ordinary integer!',
        isKeyManipulation: true,
        tag: 'thm-10.19-b',
        chips: [{ text: 'ℤ̄ ∩ ℚ = ℤ (Niven engine!)', tone: 'green' }],
      },
      {
        label: '3. Build Finite Integer Spanning Set for α, β ∈ ℤ̄',
        math: [
          '\\mathcal{B} := \\{\\alpha^i \\beta^j : 0 \\le i < m,\\; 0 \\le j < n\\} = \\{v_1, \\dots, v_N\\}, \\qquad N := mn',
        ],
        note: 'If $\\alpha, \\beta$ satisfy monic integer polynomials of degrees $m$ and $n$, then every higher power $\\alpha^m, \\beta^n$ reduces to a $\\mathbb{Z}$-linear combination of lower powers, so $\\mathbb{Z}[\\alpha, \\beta]$ is spanned over $\\mathbb{Z}$ by the $N = mn$ products $v_1, \\dots, v_N$ in $\\mathcal{B}$.',
        tag: 'thm-10.19-span',
        chips: [{ text: 'N = mn generators', tone: 'violet' }],
      },
      {
        label: '4. Characteristic Polynomial Yields Monic Integer Annihilator',
        math: [
          '\\gamma \\in \\{\\alpha \\pm \\beta,\\, \\alpha\\beta\\} \\implies \\gamma v_r = \\sum_{s=1}^N c_{rs} v_s \\; (c_{rs} \\in \\mathbb{Z}), \\qquad C := (c_{rs}) \\in \\mathbb{Z}^{N \\times N}',
          '(\\gamma I_N - C)v = 0 \\; (v \\neq 0) \\implies \\det(\\gamma I_N - C) = 0',
        ],
        note: 'Let $C = (c_{rs}) \\in \\mathbb{Z}^{N \\times N}$ be the integer coefficient matrix and $I_N$ the $N \\times N$ identity matrix. Since the nonzero column vector $v = (v_1, \\dots, v_N)^T$ lies in $\\ker(\\gamma I_N - C)$, we have $\\det(\\gamma I_N - C) = 0$, and $F(X) := \\det(XI_N - C) \\in \\mathbb{Z}[X]$ is MONIC of degree $N$!',
        isKeyManipulation: true,
        tag: 'thm-10.19-det',
        chips: [{ text: 'det(XI − C) monic ∈ ℤ[X]', tone: 'gold' }],
      },
    ],
    takeaway:
      'Combine (b) and (c) for one-line irrationality proofs like Niven’s Theorem: show $2\\cos(r\\pi) = \\zeta + \\zeta^{-1} \\in \\overline{\\mathbb{Z}}$, so whenever it is rational it MUST be an integer in $\\{-2, -1, 0, 1, 2\\}$!',
    relations: [
      { kind: 'requires', target: '10/def-10.17' },
      { kind: 'requires', target: '10/lem-10.14' },
      { kind: 'requires', target: '10/thm-10.18' },
    ],
  },
  {
    id: 'lem-10.20',
    chapter: 10,
    badge: 'Lem 10.20',
    title: 'The Polynomial Exponent GCD Trick: Xᵃ − 1 and Xᵃ − Xᵇ',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Lemma',
    priority: 'essential',
    page: 369,
    statement:
      '(a) For any integers $a, b \\ge 1$, there exist polynomials $U, V \\in \\mathbb{Z}[X]$ such that\n$$U(X)(X^a - 1) + V(X)(X^b - 1) = X^{\\gcd(a,b)} - 1.$$\nIn particular, $\\gcd_{\\mathbb{Q}[X]}(X^a - 1, X^b - 1) = X^{\\gcd(a,b)} - 1$.\n(b) Consequently, if $\\alpha^a = 1$ and $\\alpha^b = 1$, then $\\alpha^{\\gcd(a,b)} = 1$; and if $P \\in \\mathbb{Q}[X]$ divides both $X^a - X^b$ and $X^c - X^b$ ($a, c > b \\ge 0$), then $P \\mid X^b(X^{\\gcd(a-b, c-b)} - 1)$.',
    keyIdea:
      'Polynomial division of $X^a - 1$ by $X^b - 1$ leaves the exact remainder $X^{a \\bmod b} - 1$, mirroring the integer Euclidean Algorithm step-for-step inside $\\mathbb{Z}[X]$!',
    steps: [
      {
        label: '1. Polynomial Euclidean Step Mirrors Integer Euclid',
        math: [
          'a = qb + r \\; (0 \\le r < b) \\implies X^a - 1 = \\Bigl(X^r \\sum_{j=0}^{q-1} X^{jb}\\Bigr)(X^b - 1) + (X^r - 1)',
        ],
        note: 'Write $X^a - 1 = X^r(X^{qb} - 1) + (X^r - 1)$ and factor $X^{qb} - 1 = (X^b - 1)(1 + X^b + \\dots + X^{(q-1)b})$ with integer quotient.',
        isKeyManipulation: true,
        tag: 'lem-10.20-step',
        chips: [{ text: 'Remainder = Xʳ − 1', tone: 'blue' }],
      },
      {
        label: '2. Back-Substitute to Integer Bézout Identity',
        math: [
          'U(X)(X^a - 1) + V(X)(X^b - 1) = X^{\\gcd(a,b)} - 1, \\qquad U, V \\in \\mathbb{Z}[X]',
        ],
        note: 'Iterating the division step on the exponent pair $(a, b) \\mapsto (b, r)$ terminates at $(g, 0)$ where $g := \\gcd(a, b)$; unwinding the quotients produces explicit $U, V \\in \\mathbb{Z}[X]$ with $U(X)(X^a - 1) + V(X)(X^b - 1) = X^g - 1$. Since $g \\mid a$ and $g \\mid b$, $X^g - 1$ also divides both $X^a - 1$ and $X^b - 1$ in $\\mathbb{Z}[X]$, proving $\\gcd_{\\mathbb{Q}[X]}(X^a - 1, X^b - 1) = X^g - 1$.',
        isKeyManipulation: true,
        tag: 'lem-10.20-bez',
        chips: [{ text: '$\\gcd(X^a - 1, X^b - 1) = X^{\\gcd(a,b)} - 1$', tone: 'green' }],
      },
      {
        label: '3. Root & Shifted-Power Consequences',
        math: [
          'X^a - X^b = X^b(X^{a-b} - 1), \\qquad X^c - X^b = X^b(X^{c-b} - 1)',
        ],
        note: 'Evaluating at $\\alpha$ with $\\alpha^a = \\alpha^b = 1$ gives $\\alpha^{\\gcd(a,b)} = 1$. Multiplying the Bézout identity for $(a - b, c - b)$ by $X^b$ proves $P \\mid X^b(X^{\\gcd(a-b,c-b)} - 1)$.',
        tag: 'lem-10.20-shift',
        chips: [{ text: 'Factor out Xᵇ first', tone: 'gold' }],
      },
    ],
    takeaway:
      'Whenever a problem gives two sparse polynomial conditions like $X^a \\equiv X^b$ and $X^c \\equiv X^b$, immediately collapse the exponent differences to $\\gcd(a - b, c - b)$!',
    relations: [
      { kind: 'requires', target: '10/thm-10.2' },
    ],
  },
  {
    id: 'thm-10.22',
    chapter: 10,
    badge: 'Thm 10.22',
    title: 'Constructing n Consecutive k-th-Power-Divisible Integers',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 370,
    bookFigure: 'Fig 10.5 · Wishful Thinking Architecture: CRT Block + Dirichlet Prime Anchor',
    statement:
      'For any integers $n \\ge 1$ and $k \\ge 2$, there exist infinitely many positive integers $x$ such that every one of the $n$ consecutive integers $x + 1, x + 2, \\dots, x + n$ is divisible by the $k$-th power of a prime (in particular, all $n$ consecutive integers are composite and non-$k$-th-power-free).',
    keyIdea:
      'Assign $n$ distinct primes $p_1, \\dots, p_n$ to the $n$ offsets $1, \\dots, n$, solve the pairwise-coprime CRT system $x \\equiv -i \\pmod{p_i^k}$, and lift $x > M$ so every $x + i$ is strictly larger than $p_i^k$!',
    steps: [
      {
        label: '1. Allocate Distinct Prime Powers',
        math: [
          'p_1 < p_2 < \\dots < p_n \\text{ distinct primes} \\implies \\gcd(p_i^k, p_j^k) = 1 \\; (i \\neq j)',
        ],
        note: 'Pick any $n$ distinct primes (for instance the first $n$ primes $2, 3, 5, \\dots, p_n$); their $k$-th powers are pairwise coprime.',
        tag: 'thm-10.22-primes',
        chips: [{ text: 'n distinct primes pᵢ', tone: 'blue' }],
      },
      {
        label: '2. Solve Simultaneous CRT Congruences',
        math: [
          'x \\equiv -i \\pmod{p_i^k} \\quad (1 \\le i \\le n) \\implies x \\equiv x_0 \\pmod{M}, \\quad M := \\prod_{i=1}^n p_i^k',
        ],
        note: 'By the Chinese Remainder Theorem, there is a unique residue $x_0 \\bmod M$ satisfying all $n$ congruences simultaneously, giving infinitely many solutions $x = x_0 + tM$ ($t \\ge 1$).',
        isKeyManipulation: true,
        tag: 'thm-10.22-crt',
        chips: [{ text: 'pᵢᵏ | (x + i) for all i', tone: 'green' }],
      },
      {
        label: '3. Lift Above M to Guarantee Strict Compositeness',
        math: [
          'x = x_0 + tM > M \\implies x + i > p_i^k \\ge 4 \\implies x + i \\text{ composite and } p_i^k \\mid (x + i)',
        ],
        note: 'Choosing $t \\ge 1$ ensures $x + i$ is positive and strictly larger than $p_i^k$ (in fact $p_i^k$ already has $k \\ge 2$, so every multiple is composite).',
        tag: 'thm-10.22-lift',
        chips: [{ text: 'Infinitely many x = x₀ + tM', tone: 'violet' }],
      },
      {
        label: '4. Concrete Numerical Check (n = 3, k = 2)',
        math: [
          'x \\equiv -1 \\pmod{4}, \\; -2 \\pmod{9}, \\; -3 \\pmod{25} \\implies x \\equiv 547 \\pmod{900}',
          '548 = 2^2 \\cdot 137, \\qquad 549 = 3^2 \\cdot 61, \\qquad 550 = 5^2 \\cdot 22',
        ],
        note: 'Using $p_1 = 2, p_2 = 3, p_3 = 5$ gives the triple $(548, 549, 550)$, each visibly divisible by $2^2, 3^2, 5^2$ respectively!',
        tag: 'thm-10.22-ex',
        chips: [{ text: '548, 549, 550 checked!', tone: 'gold' }],
      },
    ],
    takeaway:
      'CRT Block Architecture: whenever an Olympiad problem demands $n$ consecutive integers with $n$ independent divisibility properties, assign disjoint prime pools to each offset $x + i$ and invoke CRT!',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'motivates', target: '10/l3.2' },
      { kind: 'motivates', target: '10/l3.3' },
      { kind: 'motivates', target: '10/l3.5' },
    ],
  },
];
