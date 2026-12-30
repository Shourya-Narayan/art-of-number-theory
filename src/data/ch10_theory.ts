import type { ProofItemData } from './types';

/**
 * Chapter 10: Part 1: Definitions, Theorems & Lemmas (24 items: def-10.1 through thm-10.25)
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Polynomial Foundations',
    page: 353,
    statement:
      'Let $R \\in \\{\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{F}_p\\}$ be a commutative coefficient ring. A **polynomial over $R$** is a formal expression $P(X) = a_n X^n + a_{n-1} X^{n-1} + \\dots + a_1 X + a_0$ with $a_i \\in R$. The collection of all such polynomials forms the ring $R[X]$. If $a_n \\neq 0$, we define the **degree** $\\deg P := n$ and the **leading coefficient** $\\operatorname{lc}(P) := a_n$; by convention $\\deg 0 := -\\infty$. A nonzero polynomial is **monic** if $\\operatorname{lc}(P) = 1$. For $A, B \\in R[X]$, we say $A$ **divides** $B$ in $R[X]$, written $A \\mid B$, if $B(X) = A(X)Q(X)$ for some $Q \\in R[X]$.',
    keyIdea:
      'Over any integral domain, degree is additive under multiplication ($\\deg(PQ) = \\deg P + \\deg Q$), whereas polynomial division with remainder stays inside $\\mathbb{Z}[X]$ only when the divisor has leading coefficient $\\pm 1$ (in particular, when it is monic).',
    steps: [
      {
        label: '1. Ring Structure and Degree Laws',
        math: [
          '\\deg(P + Q) \\le \\max(\\deg P, \\deg Q), \\qquad \\deg(PQ) = \\deg P + \\deg Q',
        ],
        note: 'Because $R \\in \\{\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{F}_p\\}$ has no zero divisors, leading terms $\\operatorname{lc}(P)\\operatorname{lc}(Q) X^{\\deg P + \\deg Q}$ never cancel when $P, Q \\neq 0$, giving $\\deg(PQ) = \\deg P + \\deg Q$.',
        isKeyManipulation: true,
        tag: 'def-10.1-deg',
        chips: [
          { text: 'deg(PQ) = deg P + deg Q', tone: 'blue', tag: 'def-10.1-deg' },
          { text: 'deg 0 = −∞', tone: 'ink', tag: 'def-10.1-deg' },
        ],
      },
      {
        label: '2. Why Non-Monic Division Escapes ℤ[X]',
        math: [
          'X^2 = (2X - 1)\\left(\\frac{1}{2}X + \\frac{1}{4}\\right) + \\frac{1}{4} \\notin \\mathbb{Z}[X]',
        ],
        note: 'Inverting the leading coefficient $\\operatorname{lc}(B) = 2$ forces denominators into $\\mathbb{Q}[X]$; Euclidean division for arbitrary $A \\in \\mathbb{Z}[X]$ fails to stay in $\\mathbb{Z}[X]$ whenever $\\operatorname{lc}(B) \\neq \\pm 1$.',
        tag: 'def-10.1-escape',
        chips: [{ text: '2X − 1 forces ½', tone: 'red', tag: 'def-10.1-escape' }],
      },
      {
        label: '3. Monic Division Stays Inside ℤ[X]',
        math: ['X^2 + 3X + 5 = (X - 2)(X + 5) + 15 \\in \\mathbb{Z}[X]'],
        note: 'When the divisor is monic ($\\operatorname{lc}(B) = 1$), each quotient term subtracts an integer multiple of $B(X)$, keeping both $Q$ and $R$ inside $\\mathbb{Z}[X]$.',
        isKeyManipulation: true,
        tag: 'def-10.1-monic',
        chips: [{ text: 'Monic divisor ⇒ Q, R ∈ ℤ[X]', tone: 'green', tag: 'def-10.1-monic' }],
      },
    ],
    takeaway:
      'Keep track of the ambient coefficient ring: divisibility in $\\mathbb{Q}[X]$ ignores nonzero rational scalars, whereas $\\mathbb{Z}[X]$ permits only unit scaling by $\\pm 1$ and unrestricted Euclidean division only by divisors with leading coefficient $\\pm 1$.',
    pitfall:
      'Keep a formal polynomial $P(X) \\in \\mathbb{F}_p[X]$ distinct from the evaluation map $x \\mapsto P(x)$ on $\\mathbb{F}_p$: $X^p$ and $X$ have different degrees $p$ and $1$, yet define the exact same function modulo $p$.',
  },
  {
    id: 'thm-10.2',
    chapter: 10,
    badge: 'Thm 10.2',
    title: 'Euclidean Division for Polynomials over F[X] and Monic ℤ[X]',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 353,
    statement:
      '(a) Let $F$ be a field ($\\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$, or $\\mathbb{F}_p$) and let $A, B \\in F[X]$ with $B \\neq 0$. There exist unique polynomials $Q, R \\in F[X]$ such that $A(X) = B(X)Q(X) + R(X)$ and $\\deg R < \\deg B$.\n(b) If $A, B \\in \\mathbb{Z}[X]$ and $B$ is **monic** (more generally, $\\operatorname{lc}(B) = \\pm 1$), then the unique quotient $Q$ and remainder $R$ lie in $\\mathbb{Z}[X]$.',
    keyIdea:
      'Cancel the leading term of $A(X)$ by subtracting $\\frac{\\operatorname{lc}(A)}{\\operatorname{lc}(B)} X^{\\deg A - \\deg B} B(X)$ to drop the degree strictly and apply strong induction; when $\\operatorname{lc}(B) = \\pm 1$, the ratio stays in $\\mathbb{Z}$.',
    steps: [
      {
        label: '1. Base Case (deg A < deg B)',
        math: ['\\deg A < \\deg B:\\qquad Q(X) = 0, \\qquad R(X) = A(X)'],
        note: 'If $\\deg A < \\deg B$ (including $A = 0$ with $\\deg 0 = -\\infty$), setting $Q = 0$ and $R = A$ directly satisfies $A = BQ + R$ in both $F[X]$ and $\\mathbb{Z}[X]$.',
        tag: 'thm-10.2-base',
        chips: [{ text: 'Q = 0, R = A', tone: 'ink', tag: 'thm-10.2-base' }],
      },
      {
        label: '2. Leading-Term Elimination Step',
        math: [
          'A_1(X) := A(X) - \\frac{\\operatorname{lc}(A)}{\\operatorname{lc}(B)} X^{\\deg A - \\deg B} B(X), \\qquad \\deg A_1 < \\deg A',
        ],
        note: 'When $\\deg A \\ge \\deg B$, the leading terms cancel exactly. When $\\operatorname{lc}(B) = \\pm 1$, the ratio $\\operatorname{lc}(A) / \\operatorname{lc}(B)$ lies in $\\mathbb{Z}$, so $A_1 \\in \\mathbb{Z}[X]$ without introducing denominators.',
        isKeyManipulation: true,
        tag: 'thm-10.2-elim',
        chips: [
          { text: 'Drop deg strictly', tone: 'blue', tag: 'thm-10.2-elim' },
          { text: 'lc(B) = ±1 ⇒ stays in ℤ[X]', tone: 'green', tag: 'thm-10.2-elim' },
        ],
      },
      {
        label: '3. Inductive Assembly',
        math: [
          'A_1 = BQ_1 + R \\implies A(X) = B(X)\\left(\\frac{\\operatorname{lc}(A)}{\\operatorname{lc}(B)}X^{\\deg A - \\deg B} + Q_1(X)\\right) + R(X)',
        ],
        note: 'By strong induction on $\\deg A$, we write $A_1 = BQ_1 + R$ with $\\deg R < \\deg B$; combining the leading quotient term with $Q_1$ establishes existence of $Q$ and $R$ in the target ring.',
        tag: 'thm-10.2-ind',
        chips: [{ text: 'Strong induction on deg A', tone: 'violet', tag: 'thm-10.2-ind' }],
      },
      {
        label: '4. Uniqueness via Degree Contradiction',
        math: [
          'BQ_1 + R_1 = BQ_2 + R_2 \\implies B(Q_1 - Q_2) = R_2 - R_1',
        ],
        note: 'If $Q_1 \\neq Q_2$, then $\\deg(B(Q_1 - Q_2)) = \\deg B + \\deg(Q_1 - Q_2) \\ge \\deg B$, contradicting $\\deg(R_2 - R_1) < \\deg B$. Thus $Q_1 = Q_2$ and consequently $R_1 = R_2$.',
        isKeyManipulation: true,
        tag: 'thm-10.2-uniq',
        chips: [{ text: 'deg LHS ≥ deg B > deg RHS (⊥)', tone: 'gold', tag: 'thm-10.2-uniq' }],
      },
    ],
    takeaway:
      'Dividing any $A(X) \\in \\mathbb{Z}[X]$ by a monic polynomial such as $X - r$ or $X^2 + pX + q$ always keeps both the quotient and remainder inside $\\mathbb{Z}[X]$.',
    pitfall:
      'Do not assume Euclidean division of $A, B \\in \\mathbb{Z}[X]$ keeps $Q, R$ inside $\\mathbb{Z}[X]$ when $\\operatorname{lc}(B) \\neq \\pm 1$. Dividing $X^2$ by $2X - 1$ gives $Q(X) = \\frac{1}{2}X + \\frac{1}{4}$ and $R(X) = \\frac{1}{4}$.\n\nTo stay in $\\mathbb{Z}[X]$, first multiply $A(X)$ by $\\operatorname{lc}(B)^{\\deg A - \\deg B + 1}$ to clear denominators, a technique known as pseudo-division.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 354,
    statement:
      'Let $R \\in \\{\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{F}_p\\}$ be an integral domain, $P \\in R[X]$, and $r \\in R$.\n(a) **Remainder Theorem:** There is a unique $Q \\in R[X]$ such that $P(X) = (X - r)Q(X) + P(r)$.\n(b) **Factor Theorem:** $P(r) = 0 \\iff (X - r) \\mid P(X)$ in $R[X]$.\n(c) **Multi-Root Factoring:** If $r_1, \\dots, r_k \\in R$ are pairwise distinct roots of $P$, then $\\prod_{i=1}^k (X - r_i) \\mid P(X)$ in $R[X]$. Consequently, a nonzero $P \\in R[X]$ of degree $d$ has at most $d$ roots in $R$.',
    keyIdea:
      'Divide $P(X)$ by the monic linear factor $X - r$ to leave a constant remainder $P_0 = P(r)$, then peel off distinct roots inductively using the absence of zero divisors in $R$.',
    steps: [
      {
        label: '1. Monic Division by (X − r)',
        math: ['P(X) = (X - r)Q(X) + P_0, \\qquad \\deg P_0 < 1 \\implies P_0 \\in R'],
        note: 'Because $X - r$ is monic, Theorem 10.2 produces $Q \\in R[X]$ and a constant $P_0 \\in R$ even when $R = \\mathbb{Z}$. Evaluating at $X = r$ forces $P_0 = P(r)$.',
        isKeyManipulation: true,
        tag: 'thm-10.3-rem',
        chips: [{ text: 'Substitute X = r ⇒ P₀ = P(r)', tone: 'blue', tag: 'thm-10.3-rem' }],
      },
      {
        label: '2. Factor Theorem Equivalence',
        math: ['P(r) = 0 \\iff P(X) = (X - r)Q(X) \\iff (X - r) \\mid P(X)'],
        note: 'The remainder $P(r)$ vanishes if and only if $P(X) = (X - r)Q(X)$, establishing $(X - r) \\mid P(X)$ inside the same ring $R[X]$.',
        tag: 'thm-10.3-fac',
        chips: [{ text: 'P(r) = 0 ⇔ (X − r) | P', tone: 'green', tag: 'thm-10.3-fac' }],
      },
      {
        label: '3. Inductive Multi-Root Peeling',
        math: [
          'P(X) = \\prod_{i=1}^{k-1}(X - r_i)\\, Q_{k-1}(X), \\quad 0 = P(r_k) = \\prod_{i=1}^{k-1}(r_k - r_i)\\, Q_{k-1}(r_k)',
          'P(X) = \\prod_{i=1}^{k}(X - r_i)\\, Q_k(X) \\implies \\deg P = k + \\deg Q_k \\ge k \\quad (P \\neq 0)',
        ],
        note: 'Since $r_k \\neq r_i$ for $i < k$ and $R$ is an integral domain, $\\prod (r_k - r_i) \\neq 0$, forcing $Q_{k-1}(r_k) = 0$ and hence $(X - r_k) \\mid Q_{k-1}(X)$. Completing the induction gives $\\prod_{i=1}^k(X - r_i) \\mid P(X)$, so for $P \\neq 0$ we get $\\deg P = k + \\deg Q_k \\ge k$.',
        isKeyManipulation: true,
        tag: 'thm-10.3-multi',
        chips: [
          { text: 'No zero divisors ⇒ Q(rₖ) = 0', tone: 'violet', tag: 'thm-10.3-multi' },
          { text: '≤ deg P roots', tone: 'gold', tag: 'thm-10.3-multi' },
        ],
      },
      {
        label: '4. Non-Domain Counterexample (mod 8)',
        math: [
          'X^2 - 1 \\equiv 0 \\pmod{8} \\implies X \\in \\{1, 3, 5, 7\\} \\quad (4 > 2 \\text{ roots})',
        ],
        note: 'In $\\mathbb{Z}/8\\mathbb{Z}$, zero divisors such as $2 \\cdot 4 \\equiv 0$ break Step 3: the quadratic $X^2 - 1$ has degree $2$ yet $4$ distinct roots modulo $8$.',
        tag: 'thm-10.3-warn',
        chips: [{ text: 'Integral domain required', tone: 'red', tag: 'thm-10.3-warn' }],
      },
    ],
    takeaway:
      'Whenever an integer polynomial $P \\in \\mathbb{Z}[X]$ takes the same value $c$ at distinct integers $a_1, \\dots, a_k$, write $P(X) - c = (X - a_1)\\cdots(X - a_k)Q(X)$ with $Q \\in \\mathbb{Z}[X]$.',
    pitfall:
      'Applying the root bound $\\#\\text{roots} \\le \\deg P$ modulo a composite $m$ fails because $\\mathbb{Z}/m\\mathbb{Z}$ contains zero divisors: $X^2 - 1 \\equiv 0 \\pmod{8}$ has $4$ roots ($1, 3, 5, 7$) and $X(X - 1) \\equiv 0 \\pmod{6}$ has $4$ roots ($0, 1, 3, 4$) despite degree $2$.',
    relations: [
      { kind: 'requires', target: '10/def-10.1' },
      { kind: 'requires', target: '10/thm-10.2' },
    ],
  },
  {
    id: 'thm-10.23',
    chapter: 10,
    badge: 'Thm 10.23',
    title: "Polynomial GCD & Bézout's Identity in ℚ[X] (Integer Resultant Bound)",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'poly-bezout-resultant',
    source: 'MONT §7.1 Lem 7.1.1–7.1.3 (Polynomial Bézout)',
    priority: 'essential',
    statement:
      'Let $F, G \\in \\mathbb{Q}[X]$ be polynomials not both zero.\n(a) **Polynomial GCD & Bézout in $\\mathbb{Q}[X]$:** The Euclidean Algorithm in $\\mathbb{Q}[X]$ produces a unique monic greatest common divisor $D = \\gcd(F, G) \\in \\mathbb{Q}[X]$ together with polynomials $A, B \\in \\mathbb{Q}[X]$ such that $A(X)F(X) + B(X)G(X) = D(X)$.\n(b) **Integer Resultant Bound:** If $F, G \\in \\mathbb{Z}[X]$ share no common complex root (equivalently $D = 1$), clearing denominators yields polynomials $A_0, B_0 \\in \\mathbb{Z}[X]$ and a positive integer constant $C \\in \\mathbb{Z}_{>0}$ such that $A_0(X)F(X) + B_0(X)G(X) = C$. Consequently, $\\gcd(F(n), G(n)) \\mid C$ for all $n \\in \\mathbb{Z}$.',
    keyIdea:
      'Because $\\mathbb{Q}[X]$ admits Euclidean division with strictly dropping degrees, Euclid’s Algorithm constructs $AF + BG = D$ just as in $\\mathbb{Z}$.\n\nWhen $F, G \\in \\mathbb{Z}[X]$ share no complex root, we get $D = 1$. Clearing denominators yields $A_0 F + B_0 G = C \\in \\mathbb{Z}_{>0}$, confining $\\gcd(F(n), G(n))$ to divisors of $C$ for every integer $n$.',
    whyItWorks:
      'In $\\mathbb{Z}$, Euclid’s Algorithm shrinks positive remainders until the last nonzero remainder exposes the integer GCD as a linear combination. Over $\\mathbb{Q}[X]$, polynomial degree plays the exact same role as magnitude, dropping at each step until the monic GCD appears.\n\nClearing rational denominators then turns $AF + BG = 1$ into a fixed integer constant $C$ that $\\gcd(F(n), G(n))$ must divide for every $n \\in \\mathbb{Z}$.',
    steps: [
      {
        label: '1. Euclidean Algorithm in ℚ[X] and Monic Normalization',
        whyMove: 'Run Euclidean division in the field polynomial ring $\\mathbb{Q}[X]$ to write $F = GQ + F_1$ with $\\deg F_1 < \\deg G$; repeating this degree drop terminates at a zero remainder and exposes the unique monic GCD $D$.',
        lines: [
          {
            math: 'G = 0:\\qquad D(X) = \\frac{F(X)}{\\operatorname{lc}(F)},\\quad A(X) = \\frac{1}{\\operatorname{lc}(F)},\\quad B(X) = 0',
            reason: 'In the base case $G = 0$ (so $F \\neq 0$ by hypothesis), rescaling $F$ by its leading coefficient gives monic $D$ and $AF + BG = D$ immediately.',
          },
          {
            math: 'G \\neq 0 \\xRightarrow{\\text{Thm 10.2(a)}} F(X) = G(X)Q(X) + F_1(X) \\qquad (Q, F_1 \\in \\mathbb{Q}[X],\\; \\deg F_1 < \\deg G)',
            reason: 'When $G \\neq 0$, Euclidean division in $\\mathbb{Q}[X]$ (Theorem 10.2(a)) produces a quotient polynomial $Q$ and remainder $F_1$ of strictly smaller degree.',
          },
          {
            math: '\\deg G > \\deg F_1 > \\dots > \\deg F_k \\ge 0,\\; F_{k+1} = 0; \\qquad D(X) = \\frac{F_k(X)}{\\operatorname{lc}(F_k)} \\in \\mathbb{Q}[X] \\text{ monic}',
            reason: 'By Well-Ordering on nonnegative integers, repeating $(F, G) \\mapsto (G, F_1)$ terminates at $F_{k+1} = 0$; rescaling the last nonzero remainder $F_k$ gives monic $D$.',
            highlight: true,
          },
        ],
        math: [
          'G \\neq 0 \\implies F(X) = G(X)Q(X) + F_1(X) \\qquad (Q, F_1 \\in \\mathbb{Q}[X],\\; \\deg F_1 < \\deg G)',
          '\\deg G > \\deg F_1 > \\deg F_2 > \\dots \\ge 0 \\implies D(X) = \\frac{F_k(X)}{\\operatorname{lc}(F_k)} \\in \\mathbb{Q}[X] \\text{ monic}',
        ],
        note: 'If $G = 0$, terminate right away with $D = F/\\operatorname{lc}(F)$, $A = 1/\\operatorname{lc}(F)$, and $B = 0$. Otherwise, repeated Euclidean division via Theorem 10.2(a) in $\\mathbb{Q}[X]$ writes $F = GQ + F_1$ with $\\deg F_1 < \\deg G$ and replaces $(F, G)$ with $(G, F_1)$.\n\nThe nonnegative degrees $\\deg G > \\deg F_1 > \\deg F_2 > \\dots \\ge 0$ strictly decrease and terminate at remainder $0$. Normalizing the last nonzero remainder $F_k$ by its leading coefficient produces a monic polynomial $D \\in \\mathbb{Q}[X]$.',
        tag: 'thm-10.23-euclid',
        chips: [{ text: 'Strictly dropping deg terminates', tone: 'blue', tag: 'thm-10.23-euclid' }],
      },
      {
        label: '2. Back-Substitution Proves Polynomial Bézout AF + BG = D',
        whyMove: 'Unwind the division step $F = GQ + F_1$ by strong induction on $\\deg G$ to construct $AF + BG = D$, then verify that $D$ captures the exact common-divisor set of $F$ and $G$.',
        lines: [
          {
            math: 'A_1 G + B_1 F_1 = D \\; (A_1, B_1 \\in \\mathbb{Q}[X]) \\xrightarrow{F_1 = F - GQ} B_1 F + (A_1 - B_1 Q)G = D',
            reason: 'Since $\\deg F_1 < \\deg G$, strong induction supplies $A_1, B_1 \\in \\mathbb{Q}[X]$ for $(G, F_1)$; substituting $F_1 = F - GQ$ and grouping terms sets $A = B_1$ and $B = A_1 - B_1 Q$.',
            highlight: true,
          },
          {
            math: 'F = GQ + F_1 \\implies \\bigl(D_1 \\mid F, G \\iff D_1 \\mid G, F_1\\bigr); \\qquad D_1 \\mid F \\;\\land\\; D_1 \\mid G \\implies D_1 \\mid (AF + BG) = D',
            reason: 'Each Euclidean step preserves all common divisors, giving $D \\mid F$ and $D \\mid G$ by induction, while $AF + BG = D$ forces every common divisor $D_1$ to divide $D$.',
          },
        ],
        math: [
          '\\exists\\, A, B \\in \\mathbb{Q}[X]:\\; A(X)F(X) + B(X)G(X) = D(X)',
          'D_1 \\mid F \\text{ and } D_1 \\mid G \\implies D_1 \\mid (AF + BG) = D',
        ],
        note: 'By strong induction on $\\deg G$, the smaller pair $(G, F_1)$ admits $A_1 G + B_1 F_1 = D$ with $D \\mid G$ and $D \\mid F_1$. Replacing $F_1$ with $F - GQ$ lifts that relation to $AF + BG = D$ inside $\\mathbb{Q}[X]$.\n\nBecause $F = GQ + F_1$, the pairs $(F, G)$ and $(G, F_1)$ share the same divisor set, ensuring $D \\mid F$ and $D \\mid G$. Any competing common divisor $D_1$ divides $AF + BG = D$, certifying uniqueness of monic $D = \\gcd(F, G)$.',
        isKeyManipulation: true,
        tag: 'thm-10.23-bezout',
        chips: [{ text: 'AF + BG = D in ℚ[X]', tone: 'green', tag: 'thm-10.23-bezout' }],
      },
      {
        label: '3. No Common Complex Root Forces D = 1 and Clears Denominators',
        whyMove: 'Equate having no common complex root with $\\deg D = 0$ (so $D = 1$), then multiply $AF + BG = 1$ by the positive LCM of all denominators in $A$ and $B$ to return to $\\mathbb{Z}[X]$.',
        lines: [
          {
            math: '\\exists\\, \\alpha \\in \\mathbb{C}:\\; F(\\alpha) = G(\\alpha) = 0 \\iff D(\\alpha) = 0 \\iff \\deg D \\ge 1; \\qquad \\text{no common root} \\iff D(X) = 1',
            reason: 'By the Fundamental Theorem of Algebra, $\\deg D \\ge 1$ supplies a complex root $\\alpha$ of $D$ (hence a common root of $F$ and $G$), and conversely $D(\\alpha) = A(\\alpha)F(\\alpha) + B(\\alpha)G(\\alpha) = 0$ captures any common root.',
          },
          {
            math: 'C := \\operatorname{lcm}(\\text{denominators of } A, B) \\in \\mathbb{Z}_{>0},\\; A_0 := CA,\\; B_0 := CB \\in \\mathbb{Z}[X] \\implies A_0(X)F(X) + B_0(X)G(X) = C',
            reason: 'Clearing rational denominators moves the Bézout identity into $\\mathbb{Z}[X]$ at the price of replacing $1$ with a fixed positive integer $C$.',
            highlight: true,
          },
        ],
        math: [
          'F, G \\text{ share no root in } \\mathbb{C} \\iff \\deg D = 0 \\iff D = 1',
          'C := \\operatorname{lcm}(\\text{denominators of } A, B) \\in \\mathbb{Z}_{>0} \\implies A_0(X)F(X) + B_0(X)G(X) = C \\quad (A_0, B_0 \\in \\mathbb{Z}[X])',
        ],
        note: 'If $\\deg D \\ge 1$, the Fundamental Theorem of Algebra gives a complex root $\\alpha$ of $D$, which is also a common root of $F$ and $G$. Conversely, any common root $\\alpha \\in \\mathbb{C}$ obeys $D(\\alpha) = A(\\alpha)F(\\alpha) + B(\\alpha)G(\\alpha) = 0$, so $\\deg D \\ge 1$.\n\nWhen $D = 1$, multiply $AF + BG = 1$ by the positive LCM $C$ of all denominators in $A$ and $B$. This yields integer polynomials $A_0 = CA$ and $B_0 = CB$ satisfying $A_0 F + B_0 G = C$.',
        isKeyManipulation: true,
        tag: 'thm-10.23-clear',
        chips: [{ text: 'A₀F + B₀G = C ∈ ℤ>0', tone: 'violet', tag: 'thm-10.23-clear' }],
      },
      {
        label: '4. Uniform Integer GCD Bound and Concrete Verification',
        whyMove: 'Evaluate the integer polynomial identity $A_0(X)F(X) + B_0(X)G(X) = C$ at an arbitrary integer $n$ so every common divisor of $F(n)$ and $G(n)$ is confined to the divisors of the single constant $C$.',
        lines: [
          {
            math: '\\gcd\\bigl(F(n), G(n)\\bigr) \\mid F(n),\\, G(n) \\implies \\gcd\\bigl(F(n), G(n)\\bigr) \\mid \\bigl(A_0(n)F(n) + B_0(n)G(n)\\bigr) = C \\quad (\\forall\\, n \\in \\mathbb{Z})',
            reason: 'Since $A_0(n), B_0(n) \\in \\mathbb{Z}$, the greatest common divisor divides the integer linear combination $C$, bounding it uniformly in $n$.',
            highlight: true,
          },
          {
            math: '(1 - 2X - X^2)(X^2 + 1) + (X + 2)(X^3 + 2) = 5 \\implies \\gcd(n^2 + 1,\\, n^3 + 2) \\mid 5 \\quad \\bigl(n = 2:\\; \\gcd(5, 10) = 5\\bigr)',
            reason: 'On $F = X^2 + 1$ and $G = X^3 + 2$, Euclidean back-substitution gives $C = 5$, and $n = 2$ ($\\gcd(5, 10) = 5$) shows that the divisor bound $5$ is sharp.',
          },
        ],
        math: [
          '\\gcd\\bigl(F(n), G(n)\\bigr) \\mid \\bigl(A_0(n)F(n) + B_0(n)G(n)\\bigr) = C \\quad (\\forall\\, n \\in \\mathbb{Z})',
          '(1 - 2X - X^2)(X^2 + 1) + (X + 2)(X^3 + 2) = 5 \\implies \\gcd(n^2 + 1,\\, n^3 + 2) \\mid 5 \\quad (\\forall\\, n \\in \\mathbb{Z})',
        ],
        note: 'Evaluating $A_0 F + B_0 G = C$ at any integer $n$ forces $\\gcd(F(n), G(n)) \\mid C$ uniformly. For $F(X) = X^2 + 1$ and $G(X) = X^3 + 2$, Euclidean back-substitution yields $(1 - 2X - X^2)(X^2 + 1) + (X + 2)(X^3 + 2) = 5$, proving $\\gcd(n^2 + 1, n^3 + 2) \\mid 5$ for all $n$ (attained at $n = 2$, where $\\gcd(5, 10) = 5$).',
        isKeyManipulation: true,
        tag: 'thm-10.23-bound',
        chips: [
          { text: '$\\gcd(F(n), G(n)) \\mid C$', tone: 'gold', tag: 'thm-10.23-bound' },
          { text: '$\\gcd(n^2 + 1, n^3 + 2) \\mid 5$', tone: 'blue', tag: 'thm-10.23-bound' },
        ],
      },
    ],
    takeaway:
      'When two integer polynomials $F, G \\in \\mathbb{Z}[X]$ share no complex root, polynomial Bézout produces a single constant $C \\in \\mathbb{Z}_{>0}$ with $\\gcd(F(n), G(n)) \\mid C$ for all $n \\in \\mathbb{Z}$, reducing variable GCD questions to a finite divisor check.',
    pitfall:
      'Polynomial Bézout $A(X)F(X) + B(X)G(X) = 1$ holds over $\\mathbb{Q}[X]$, not necessarily with $C = 1$ in $\\mathbb{Z}[X]$. For coprime $F(X) = X^2 + 1$ and $G(X) = X^3 + 2$, $\\mathbb{Z}[X]$ gives $A_0 F + B_0 G = 5$, and $5 \\mid F(2), G(2)$ rules out $C = 1$.\n\nAlso remember that $A_0 F + B_0 G = C$ proves divisibility $\\gcd(F(n), G(n)) \\mid C$, not equality.',
    relations: [
      { kind: 'requires', target: '10/thm-10.2' },
      { kind: 'generalizes', target: '1/thm-1.7' },
      { kind: 'generalizes', target: '1/lem-1.9' },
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Core Lemma',
    priority: 'essential',
    page: 369,
    statement:
      '(a) For any integers $a, b \\ge 1$, there exist polynomials $U, V \\in \\mathbb{Z}[X]$ such that $U(X)(X^a - 1) + V(X)(X^b - 1) = X^{\\gcd(a,b)} - 1$. In particular, $\\gcd_{\\mathbb{Q}[X]}(X^a - 1, X^b - 1) = X^{\\gcd(a,b)} - 1$.\n(b) Consequently, if $\\alpha^a = 1$ and $\\alpha^b = 1$, then $\\alpha^{\\gcd(a,b)} = 1$; and if $P \\in \\mathbb{Q}[X]$ divides both $X^a - X^b$ and $X^c - X^b$ ($a, c > b \\ge 0$), then $P \\mid X^b(X^{\\gcd(a-b, c-b)} - 1)$.',
    keyIdea:
      'Dividing $X^a - 1$ by $X^b - 1$ leaves the remainder $X^{a \\bmod b} - 1$ with an integer quotient, mirroring the integer Euclidean Algorithm step by step inside $\\mathbb{Z}[X]$.',
    steps: [
      {
        label: '1. Polynomial Euclidean Step Mirrors Integer Euclid',
        math: [
          'a = qb + r \\; (q \\ge 0,\\; 0 \\le r < b) \\implies X^a - 1 = X^r\\Bigl(\\sum_{j=0}^{q-1} X^{jb}\\Bigr)(X^b - 1) + (X^r - 1)',
        ],
        note: 'Write $a = qb + r$ ($q \\ge 0$, $0 \\le r < b$) by the Division Algorithm, split $X^a - 1 = X^r(X^{qb} - 1) + (X^r - 1)$, and factor $X^{qb} - 1 = (X^b - 1)\\sum_{j=0}^{q-1} X^{jb}$ with an integer polynomial quotient (the empty sum $0$ when $q = 0$).',
        isKeyManipulation: true,
        tag: 'lem-10.20-step',
        chips: [{ text: 'Remainder = Xʳ − 1', tone: 'blue', tag: 'lem-10.20-step' }],
      },
      {
        label: '2. Back-Substitute to Integer Bézout Identity',
        math: [
          'U(X)(X^a - 1) + V(X)(X^b - 1) = X^{\\gcd(a,b)} - 1, \\qquad U, V \\in \\mathbb{Z}[X]',
        ],
        note: 'Iterating the division step $(a, b) \\mapsto (b, r)$ strictly reduces the second entry until reaching $(\\gcd(a, b), 0)$. Unwinding the quotients produces explicit $U, V \\in \\mathbb{Z}[X]$ satisfying $U(X)(X^a - 1) + V(X)(X^b - 1) = X^{\\gcd(a,b)} - 1$.\n\nSince $\\gcd(a, b) \\mid a$ and $\\gcd(a, b) \\mid b$, the polynomial $X^{\\gcd(a,b)} - 1$ also divides both $X^a - 1$ and $X^b - 1$ in $\\mathbb{Z}[X]$, proving $\\gcd_{\\mathbb{Q}[X]}(X^a - 1, X^b - 1) = X^{\\gcd(a,b)} - 1$.',
        isKeyManipulation: true,
        tag: 'lem-10.20-bez',
        chips: [{ text: '$\\gcd(X^a - 1, X^b - 1) = X^{\\gcd(a,b)} - 1$', tone: 'green', tag: 'lem-10.20-bez' }],
      },
      {
        label: '3. Root & Shifted-Power Consequences',
        math: [
          'X^a - X^b = X^b(X^{a-b} - 1), \\qquad X^c - X^b = X^b(X^{c-b} - 1)',
        ],
        note: 'Evaluating part (a) at $\\alpha$ with $\\alpha^a = \\alpha^b = 1$ gives $\\alpha^{\\gcd(a,b)} = 1$. Multiplying the Bézout identity for $(a - b, c - b)$ by $X^b$ writes $X^b(X^{\\gcd(a-b,c-b)} - 1) = U(X)(X^a - X^b) + V(X)(X^c - X^b)$, so any common divisor $P$ of $X^a - X^b$ and $X^c - X^b$ divides $X^b(X^{\\gcd(a-b,c-b)} - 1)$.',
        tag: 'lem-10.20-shift',
        chips: [{ text: 'Factor out Xᵇ first', tone: 'gold', tag: 'lem-10.20-shift' }],
      },
    ],
    takeaway:
      'Whenever two sparse polynomial conditions link powers $X^a \\equiv X^b$ and $X^c \\equiv X^b$, factor out $X^b$ and collapse the exponent differences to $\\gcd(a - b, c - b)$.',
    pitfall:
      'Do not apply $\\gcd(X^a - 1, X^b - 1) = X^{\\gcd(a,b)} - 1$ directly to $X^a + 1$ and $X^b + 1$. With plus signs, $\\gcd(X^a + 1, X^b + 1)$ equals $X^{\\gcd(a,b)} + 1$ only when $v_2(a) = v_2(b)$; whenever $v_2(a) \\neq v_2(b)$ (such as $X^2 + 1$ and $X^4 + 1$), the polynomial GCD is $1$.',
    relations: [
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Olympiad Core #1',
    priority: 'essential',
    page: 355,
    statement:
      'For every polynomial $P(X) \\in \\mathbb{Z}[X]$ and any two distinct integers $a, b \\in \\mathbb{Z}$, $(a - b) \\mid \\bigl(P(a) - P(b)\\bigr)$. Equivalently, for every integer modulus $m \\ge 1$, if $a \\equiv b \\pmod{m}$, then $P(a) \\equiv P(b) \\pmod{m}$.',
    keyIdea:
      'Subtract term by term: every power difference $a^k - b^k$ carries an explicit factor $(a - b)$ with an integer cofactor, so $(a - b)$ divides the entire difference $P(a) - P(b)$.',
    whyItWorks:
      'Polynomial evaluation uses only addition and multiplication, both of which respect congruences modulo any integer $m$. Whenever $a$ and $b$ differ by a multiple of $m$, every power $a^k$ and $b^k$ agrees modulo $m$, and integer coefficients preserve that congruence across the full sum $P(a) - P(b)$.',
    steps: [
      {
        label: '1. Expand P(a) − P(b) Term by Term',
        math: [
          'P(a) - P(b) = \\sum_{k=1}^{\\deg P} c_k (a^k - b^k)',
        ],
        note: 'For constant $P$ (including $P = 0$), $P(a) - P(b) = 0 = (a - b) \\cdot 0$. For $\\deg P \\ge 1$, writing $P(X) = \\sum_{k=0}^{\\deg P} c_k X^k$ and subtracting $P(a) - P(b)$ cancels the constant term $c_0$, leaving weighted differences $c_k(a^k - b^k)$ for $k \\ge 1$, each divisible by $(a - b)$.',
        tag: 'thm-10.4-diff',
        chips: [{ text: 'c₀ cancels', tone: 'ink', tag: 'thm-10.4-diff' }],
      },
      {
        label: '2. Factor Out (a − b) from Each Power',
        math: [
          'a^k - b^k = (a - b)\\bigl(a^{k-1} + a^{k-2}b + \\dots + b^{k-1}\\bigr) \\implies P(a) - P(b) = (a - b)\\sum_{k=1}^{\\deg P} c_k \\bigl(a^{k-1} + \\dots + b^{k-1}\\bigr)',
        ],
        note: 'Because every coefficient $c_k$ and every product of powers of $a$ and $b$ is an integer, the cofactor sum lies in $\\mathbb{Z}$, establishing $(a - b) \\mid (P(a) - P(b))$.',
        isKeyManipulation: true,
        tag: 'thm-10.4-fac',
        chips: [
          { text: '(a − b) | (P(a) − P(b))', tone: 'blue', tag: 'thm-10.4-fac' },
          { text: 'a ≡ b ⇒ P(a) ≡ P(b)', tone: 'green', tag: 'thm-10.4-fac' },
        ],
      },
      {
        label: '3. Two-Value Congruence Squeeze Example',
        math: [
          'P(1)=4,\\; P(4)=13 \\implies 9 \\mid (P(10)-4) \\text{ and } 6 \\mid (P(10)-13)',
          'P(10) \\equiv 4 \\equiv 13 \\pmod{9}, \\quad P(10) \\equiv 13 \\pmod{6} \\implies P(10) \\equiv 13 \\pmod{18}',
        ],
        note: 'Applying the divisibility law to the pairs $(10, 1)$ and $(10, 4)$ yields congruences modulo $9$ and modulo $6$, which combine modulo $\\operatorname{lcm}(9, 6) = 18$.',
        isKeyManipulation: true,
        tag: 'thm-10.4-ex',
        chips: [{ text: 'Combine via lcm(9, 6) = 18', tone: 'gold', tag: 'thm-10.4-ex' }],
      },
    ],
    takeaway:
      'Whenever a problem gives $P \\in \\mathbb{Z}[X]$ along with integer evaluations $P(a_i) = b_i$, write down $(a_i - a_j) \\mid (b_i - b_j)$ for every pair $(i, j)$; this is the standard opening move on ISI/CMI polynomial problems.',
    pitfall:
      'The law $(a - b) \\mid (P(a) - P(b))$ requires $P \\in \\mathbb{Z}[X]$ and fails for integer-valued polynomials with fractional coefficients: for $P(X) = \\frac{X(X-1)}{2}$, $P(2) - P(0) = 1$ is not divisible by $2 - 0 = 2$ (only $(a - b) \\mid d!(P(a) - P(b))$ holds via Pólya’s Theorem 10.11).',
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
      'Theorem 10.4 traps the step lengths $|a_{i+1} - a_i|$ in a cyclic divisibility chain, forcing every step to have the same magnitude $d > 0$; since the signed steps sum to $0$, two adjacent steps must have opposite signs and cancel.',
    steps: [
      {
        label: '1. Circular Divisibility Chain of Step Lengths',
        whyMove: 'When $k = 1$, the bound $k \\le 2$ already holds; for $k \\ge 2$ (reading indices cyclically modulo $k$ with $a_{k+1} := a_1$), define the consecutive jumps $d_i = a_{i+1} - a_i$ and apply Theorem 10.4 around the loop so cyclic divisibility forces all step lengths $|d_i|$ to coincide.',
        lines: [
          {
            math: 'k \\ge 2,\\; a_{k+1} := a_1,\\; d_i := a_{i+1} - a_i \\neq 0 \\xRightarrow{\\text{Thm 10.4}} d_i \\mid \\bigl(P(a_{i+1}) - P(a_i)\\bigr) = a_{i+2} - a_{i+1} = d_{i+1}',
            reason: 'For $k \\ge 2$ with indices read cyclically modulo $k$, pairwise distinctness guarantees every $d_i \\neq 0$, and Theorem 10.4 links each jump $d_i$ directly to $d_{i+1}$.',
          },
          {
            math: '|d_1| \\mid |d_2| \\mid \\dots \\mid |d_k| \\mid |d_1| \\implies |d_1| \\le |d_2| \\le \\dots \\le |d_k| \\le |d_1| \\implies |d_1| = |d_2| = \\dots = |d_k| = d > 0',
            reason: 'A circular divisibility chain of positive integers squeezes every magnitude into equality, leaving only a sign choice $d_i = \\pm d$.',
            highlight: true,
          },
        ],
        math: [
          'k \\ge 2,\\; a_{k+1} := a_1,\\; d_i := a_{i+1} - a_i \\neq 0 \\implies d_i \\mid \\bigl(P(a_{i+1}) - P(a_i)\\bigr) = d_{i+1}',
          '|d_1| \\mid |d_2| \\mid \\dots \\mid |d_k| \\mid |d_1| \\implies |d_1| = |d_2| = \\dots = |d_k| = d > 0',
        ],
        note: 'When $k = 1$, the bound $k \\le 2$ already holds, so assume $k \\ge 2$ with indices read cyclically modulo $k$, setting $a_{k+1} := a_1$. Because $a_1, \\dots, a_k$ are pairwise distinct, every step $d_i = a_{i+1} - a_i$ is nonzero.\n\nApplying Theorem 10.4 around the cycle locks $|d_1|, \\dots, |d_k|$ into a cyclic divisibility chain of positive integers, forcing every $|d_i|$ to equal a common value $d > 0$.',
        isKeyManipulation: true,
        tag: 'chain',
        chips: [
          { text: '$d_i \\mid d_{i+1}$ around cycle', tone: 'blue', tag: 'chain' },
          { text: '$|d_1| = |d_2| = \\dots = |d_k| = d$', tone: 'gold', tag: 'equal' },
        ],
      },
      {
        label: '2. Zero Telescoping Sum Forces a Sign Flip',
        whyMove: 'Sum all $k$ signed jumps around the closed cycle: telescoping to zero prevents all jumps from sharing one sign, forcing an adjacent sign reversal $+d, -d$ (or $-d, +d$).',
        lines: [
          {
            math: 'd_1 + d_2 + \\dots + d_k = \\sum_{i=1}^k (a_{i+1} - a_i) = 0, \\qquad d_i \\in \\{+d, -d\\} \\; (d > 0)',
            reason: 'A closed walk returns to $a_1$, so the signed steps telescope to $0$, which also rules out odd $k \\ge 3$ by parity.',
          },
          {
            math: '\\text{All } d_i = +d \\implies \\sum d_i = +kd > 0; \\quad \\text{all } d_i = -d \\implies \\sum d_i = -kd < 0 \\implies \\exists\\, i:\\; d_i + d_{i+1} = 0',
            reason: 'Because both $+d$ and $-d$ occur around the cycle, some consecutive pair $d_i, d_{i+1}$ must carry opposite signs.',
            highlight: true,
          },
        ],
        math: [
          'd_1 + d_2 + \\dots + d_k = \\sum_{i=1}^k (a_{i+1} - a_i) = 0, \\qquad d_i \\in \\{+d, -d\\}',
        ],
        note: 'The steps cannot all be $+d$ (sum $+kd > 0$) nor all $-d$ (sum $-kd < 0$), and in fact odd $k \\ge 3$ already fails parity since an odd number of $\\pm d$ terms cannot sum to $0$. Somewhere around the cycle two consecutive steps must have opposite signs, giving $d_i + d_{i+1} = 0$.',
        isKeyManipulation: true,
        tag: 'flip',
        chips: [{ text: '$\\sum d_i = 0 \\implies$ adjacent $+d, -d$', tone: 'violet', tag: 'flip' }],
      },
      {
        label: '3. Immediate Backtrack Contradicts k ≥ 3',
        whyMove: 'Expand the zero sum $d_i + d_{i+1} = 0$ of the adjacent opposite steps to see that the orbit returns to $a_i$ in two steps, contradicting distinctness whenever $k \\ge 3$.',
        lines: [
          {
            math: '0 = d_i + d_{i+1} = (a_{i+1} - a_i) + (a_{i+2} - a_{i+1}) = a_{i+2} - a_i \\implies a_{i+2} = a_i',
            reason: 'Canceling two consecutive steps of equal magnitude and opposite sign sends the orbit directly back from $a_{i+1}$ to $a_i$.',
            highlight: true,
          },
          {
            math: 'k \\ge 3 \\implies a_{i+2} \\neq a_i \\; (\\bot) \\implies k \\in \\{1, 2\\}; \\qquad P(X) = 2 + X - X^2 :\\; 0 \\leftrightarrow 2',
            reason: 'For $k \\ge 3$, $a_{i+2}$ and $a_i$ (with indices read cyclically modulo $k$) are distinct cycle vertices, leaving only $k \\in \\{1, 2\\}$, with $k = 2$ witnessed by $P(X) = 2 + X - X^2$ swapping $0 \\leftrightarrow 2$.',
          },
        ],
        math: [
          'd_i + d_{i+1} = (a_{i+1} - a_i) + (a_{i+2} - a_{i+1}) = a_{i+2} - a_i = 0 \\implies a_{i+2} = a_i',
        ],
        note: 'If $k \\ge 3$, then $a_{i+2}$ and $a_i$ (with indices read cyclically modulo $k$) are distinct vertices of the cycle, contradicting $a_{i+2} = a_i$. Hence $k \\in \\{1, 2\\}$, and $k = 2$ does occur (for example, $P(X) = 2 + X - X^2$ swaps $0 \\leftrightarrow 2$).',
        tag: 'verdict',
        chips: [
          { text: '$a_{i+2} = a_i$ breaks distinctness', tone: 'red', tag: 'collision' },
          { text: '$k \\le 2$; $0 \\leftrightarrow 2$ under $2 + X - X^2$', tone: 'green', tag: 'verdict' },
        ],
      },
    ],
    takeaway:
      'Any periodic integer point of $P \\in \\mathbb{Z}[X]$ is either a fixed point ($P(x) = x$) or part of a $2$-cycle ($P(P(x)) = x$), which is the key structural input to ISI UGB 2019 Q7 and IMO 2006 Q5.',
    pitfall:
      'The cycle bound $k \\le 2$ relies strictly on $P \\in \\mathbb{Z}[X]$ and integer orbits $a_i \\in \\mathbb{Z}$. Over $\\mathbb{Q}[X]$ (even for integer-valued polynomials), cycles of length $\\ge 3$ exist: for example, $P(X) = -\\frac{3}{2}X^2 + \\frac{5}{2}X + 1$ sends $0 \\mapsto 1 \\mapsto 2 \\mapsto 0$ in a $3$-cycle on $\\{0, 1, 2\\}$.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 357,
    statement:
      'Let $P(X) = a_n X^n + a_{n-1} X^{n-1} + \\dots + a_1 X + a_0 \\in \\mathbb{Z}[X]$ with $a_n \\neq 0$, and let $r = u/v \\in \\mathbb{Q}$ in lowest terms ($\\gcd(u, v) = 1$, $v \\ge 1$) be a root of $P$. Then:\n(a) $u \\mid a_0$ and $v \\mid a_n$.\n(b) For every integer $m \\in \\mathbb{Z}$, $(vm - u) \\mid P(m)$. In particular, $(v - u) \\mid P(1)$ and $(v + u) \\mid P(-1)$.\n(c) (**Monic Integrality Criterion**) If $P$ is monic ($a_n = 1$), then every rational root of $P$ is an integer dividing $a_0$. In particular, for $N \\in \\mathbb{Z}$ and $k \\ge 2$ (with $N \\ge 0$ when $k$ is even), $\\sqrt[k]{N}$ is either an integer or irrational.',
    keyIdea:
      'Clearing denominators in $P(u/v) = 0$ by $v^n$ combines with $\\gcd(u, v) = 1$ to force $u \\mid a_0$ and $v \\mid a_n$, while factoring $v^n(P(m) - P(u/v))$ yields $(vm - u) \\mid P(m)$ for rapid candidate filtering at $m = \\pm 1$.',
    steps: [
      {
        label: '1. Clear Denominators with vⁿ',
        math: [
          'a_n u^n + a_{n-1} u^{n-1} v + \\dots + a_1 u v^{n-1} + a_0 v^n = 0',
        ],
        note: 'Multiply $P(u/v) = 0$ by $v^n$: moving $a_0 v^n$ to the right shows $u \\mid a_0 v^n$, and moving $a_n u^n$ to the right shows $v \\mid a_n u^n$.',
        isKeyManipulation: true,
        tag: 'thm-10.6-clear',
        chips: [{ text: 'Multiply by vⁿ', tone: 'blue', tag: 'thm-10.6-clear' }],
      },
      {
        label: '2. Coprimality Forces u | a₀ and v | aₙ',
        math: [
          '\\gcd(u, v) = 1 \\implies \\gcd(u, v^n) = \\gcd(v, u^n) = 1 \\implies u \\mid a_0 \\text{ and } v \\mid a_n',
        ],
        note: 'By Euclid’s Lemma, coprimality strips out $v^n$ and $u^n$ completely. When $a_n = 1$, $v \\mid 1$ ($v \\ge 1$) forces $v = 1$, so $r = u \\in \\mathbb{Z}$ divides $a_0$; applying this to $X^k - N$ shows $\\sqrt[k]{N}$ is either an integer or irrational.',
        isKeyManipulation: true,
        tag: 'thm-10.6-div',
        chips: [
          { text: 'u | a₀, v | aₙ', tone: 'green', tag: 'thm-10.6-div' },
          { text: 'Monic ⇒ r ∈ ℤ', tone: 'gold', tag: 'thm-10.6-div' },
        ],
      },
      {
        label: '3. Integer-Step Divisibility via vⁿ P(m)',
        math: [
          'v^n P(m) = v^n\\bigl(P(m) - P(u/v)\\bigr) = a_n\\bigl((vm)^n - u^n\\bigr) + a_{n-1}v\\bigl((vm)^{n-1} - u^{n-1}\\bigr) + \\dots + a_1 v^{n-1}(vm - u) \\implies (vm - u) \\mid v^n P(m)',
        ],
        note: 'Since $\\gcd(vm - u, v) = \\gcd(u, v) = 1$, we have $\\gcd(vm - u, v^n) = 1$, hence $(vm - u) \\mid P(m)$ for every $m \\in \\mathbb{Z}$. Checking $m = \\pm 1$ eliminates most invalid candidates quickly.',
        isKeyManipulation: true,
        tag: 'thm-10.6-step',
        chips: [{ text: '(vm − u) | P(m)', tone: 'violet', tag: 'thm-10.6-step' }],
      },
      {
        label: '4. Fast Factoring Example',
        math: [
          '6X^3 + 7X^2 - 9X + 2 = (2X - 1)(3X - 1)(X + 2)',
        ],
        note: 'Here $P(1) = 6$ and $P(-1) = 12$; filtering $u \\mid 2, v \\mid 6$ by $(v - u) \\mid 6$ and $(v + u) \\mid 12$ quickly isolates the roots $r \\in \\{\\frac{1}{2}, \\frac{1}{3}, -2\\}$.',
        tag: 'thm-10.6-ex',
        chips: [{ text: 'P(±1) filters out false roots', tone: 'ink', tag: 'thm-10.6-ex' }],
      },
    ],
    takeaway:
      'To prove a real number $\\alpha$ is irrational (or to promote $\\alpha \\in \\mathbb{Q}$ to $\\alpha \\in \\mathbb{Z}$), exhibit $\\alpha$ as a root of a monic polynomial in $\\mathbb{Z}[X]$, as in CMI 2014 B2.',
    pitfall:
      'Always reduce $r = u/v$ to lowest terms ($\\gcd(u, v) = 1$) before claiming $u \\mid a_0$ and $v \\mid a_n$, and remember that having no rational root implies irreducibility over $\\mathbb{Q}$ only when $\\deg P \\le 3$. For $\\deg P \\ge 4$, $X^4 + 4 = (X^2 - 2X + 2)(X^2 + 2X + 2)$ has no rational roots yet factors in $\\mathbb{Z}[X]$.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 358,
    bookFigure: 'Fig 10.2 · Function Collapse in 𝔽₅[X] vs. Root Overflow mod 8',
    statement:
      'Let $p$ be a prime and let $P(X) = a_d X^d + \\dots + a_1 X + a_0 \\in \\mathbb{Z}[X]$ with $p \\nmid a_d$ (so $\\deg \\overline{P} = d$ in $\\mathbb{F}_p[X]$). Then the congruence $P(x) \\equiv 0 \\pmod{p}$ has at most $d$ incongruent solutions modulo $p$.',
    keyIdea:
      'Upgrading Chapter 9’s primitive-root lemma (Lem 9.7) to the full ring $\\mathbb{F}_p[X]$: because $\\mathbb{F}_p$ is a field with no zero divisors, factoring out $(X - x_1)$ for any root $x_1 \\bmod p$ lowers the degree by $1$ and bounds the root count at $d$ by induction.',
    steps: [
      {
        label: '1. Base Case d = 0',
        math: ['P(X) = a_0 \\text{ with } p \\nmid a_0 \\implies P(x) \\equiv 0 \\pmod{p} \\text{ has } 0 \\text{ roots}'],
        note: 'Start the induction at degree $d = 0$: a nonzero constant $a_0 \\not\\equiv 0 \\pmod{p}$ can never vanish modulo $p$, so it has $0 \\le 0$ roots in $\\mathbb{F}_p$.',
        tag: 'thm-10.7-base',
        chips: [{ text: 'd = 0 ⇒ 0 roots', tone: 'ink', tag: 'thm-10.7-base' }],
      },
      {
        label: '2. Peel One Root via Monic Division',
        math: [
          'P(x_1) \\equiv 0 \\pmod{p} \\implies P(X) = (X - x_1)Q(X) + P(x_1) \\equiv (X - x_1)Q(X) \\pmod{p}',
        ],
        note: 'If $P$ has no root modulo $p$, then $0 \\le d$ holds at once. Otherwise pick any root $x_1$: factoring out $(X - x_1)$ lowers the degree to $d - 1$ while preserving the leading coefficient $a_d \\not\\equiv 0 \\pmod{p}$.',
        isKeyManipulation: true,
        tag: 'thm-10.7-peel',
        chips: [{ text: 'deg Q = d − 1, p ∤ lc(Q)', tone: 'blue', tag: 'thm-10.7-peel' }],
      },
      {
        label: '3. Euclid’s Lemma Prevents Extra Roots',
        math: [
          '0 \\equiv P(x_2) \\equiv (x_2 - x_1)Q(x_2) \\pmod{p}, \\quad x_2 \\not\\equiv x_1 \\pmod{p} \\implies Q(x_2) \\equiv 0 \\pmod{p}',
        ],
        note: 'Because $p$ is prime, $p \\mid (x_2 - x_1)Q(x_2)$ and $p \\nmid (x_2 - x_1)$ force $p \\mid Q(x_2)$. By induction $Q$ has at most $d - 1$ roots mod $p$, giving at most $1 + (d - 1) = d$ roots for $P$.',
        isKeyManipulation: true,
        tag: 'thm-10.7-ind',
        chips: [
          { text: 'Primality of p is essential', tone: 'green', tag: 'thm-10.7-ind' },
          { text: '≤ 1 + (d − 1) = d roots', tone: 'gold', tag: 'thm-10.7-ind' },
        ],
      },
      {
        label: '4. Contrast: Composite Root Overflow',
        math: [
          'X^2 - 1 \\equiv 0 \\pmod{p_1\\cdots p_r} \\text{ has } 2^r \\text{ roots (distinct odd primes } p_i\\text{)}; \\quad X^2 - 1 \\equiv 0 \\pmod{8} \\text{ has } 4 \\text{ roots}',
        ],
        note: 'By CRT, $X^2 - 1$ acquires $2^r$ roots modulo a product of $r$ distinct odd primes, and $4$ roots modulo $8$, illustrating why Lagrange’s bound holds only modulo a prime $p$.',
        tag: 'thm-10.7-over',
        chips: [{ text: 'Composite m ⇒ root overflow', tone: 'red', tag: 'thm-10.7-over' }],
      },
    ],
    takeaway:
      'Key contrapositive: if a polynomial $P \\in \\mathbb{Z}[X]$ of degree $\\le d$ has more than $d$ incongruent roots modulo a prime $p$, then $p$ divides every coefficient of $P$.\n\nThis upgrades Lemma 9.7 to the full $\\mathbb{F}_p[X]$ framework behind function collapse (Thm 10.8) and exact splitting $f \\mid (X^p - X)$ in Theorem 10.24.',
    pitfall:
      'First, the modulus $p$ must be prime: modulo $8$, $X^2 - 1$ has $4 > 2$ roots.\n\nSecond, verify $p \\nmid a_d$ so that $\\deg \\overline{P} = d$ in $\\mathbb{F}_p[X]$. If $p$ divides every coefficient, as in $pX + p$, then $P(x) \\equiv 0 \\pmod{p}$ holds for all $p$ residues regardless of formal degree.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 359,
    statement:
      'Let $p$ be a prime and work in $\\mathbb{F}_p[X]$.\n(a) **Universal Factorizations:** $X^p - X \\equiv \\prod_{a=0}^{p-1}(X - a) \\pmod{p}$ and $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a) \\pmod{p}$ as polynomials in $\\mathbb{F}_p[X]$.\n(b) **Vanishing Criterion:** $P(a) \\equiv 0 \\pmod{p}$ for all $a \\in \\mathbb{F}_p \\iff (X^p - X) \\mid P(X)$ in $\\mathbb{F}_p[X]$.\n(c) **Function Collapse:** $P(a) \\equiv Q(a) \\pmod{p}$ for all $a \\in \\mathbb{F}_p \\iff P(X) \\equiv Q(X) \\pmod{X^p - X}$ in $\\mathbb{F}_p[X]$. In particular, if $\\deg P, \\deg Q \\le p - 1$ and $P(a) \\equiv Q(a) \\pmod{p}$ for all $a \\in \\mathbb{F}_p$, then $P$ and $Q$ have identical coefficients mod $p$.',
    keyIdea:
      'Subtract the two monic degree-$p$ polynomials $X^p - X$ and $\\prod_{a=0}^{p-1}(X - a)$: their difference has degree at most $p - 1$ yet vanishes at all $p$ elements of $\\mathbb{F}_p$, so Lagrange’s Theorem forces it to be identically zero.',
    steps: [
      {
        label: '1. Polynomial Difference Has Degree ≤ p − 1',
        math: [
          'D(X) := (X^p - X) - \\prod_{a=0}^{p-1}(X - a) \\implies \\deg D \\le p - 1',
        ],
        note: 'Both $X^p - X$ and $\\prod_{a=0}^{p-1}(X - a)$ have leading term $X^p$, so subtracting cancels the degree-$p$ term and lowers $\\deg D$ to at most $p - 1$.',
        tag: 'thm-10.8-diff',
        chips: [{ text: 'Leading Xᵖ cancels', tone: 'blue', tag: 'thm-10.8-diff' }],
      },
      {
        label: '2. Fermat’s Little Theorem Gives p Roots',
        math: [
          '\\forall a \\in \\mathbb{F}_p:\\; a^p - a \\equiv 0 \\implies D(a) \\equiv 0 \\pmod{p} \\implies D \\equiv 0 \\text{ in } \\mathbb{F}_p[X]',
        ],
        note: 'Because $D$ has $p > \\deg D$ roots in $\\mathbb{F}_p$, Theorem 10.7 forces $D \\equiv 0$ identically. Dividing by $X$ yields $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a)$, whose constant term $(-1)^{p-1}(p - 1)! \\equiv -1 \\pmod{p}$ recovers Wilson’s Theorem $(p - 1)! \\equiv -1 \\pmod{p}$ for every prime $p$ (including $p = 2$).',
        isKeyManipulation: true,
        tag: 'thm-10.8-flt',
        chips: [
          { text: 'Xᵖ − X ≡ ∏(X − a)', tone: 'green', tag: 'thm-10.8-flt' },
          { text: 'Recovers Wilson’s Theorem', tone: 'gold', tag: 'thm-10.8-flt' },
        ],
      },
      {
        label: '3. Vanishing & Function Collapse via Euclidean Division',
        math: [
          'P(X) = (X^p - X)Q(X) + R(X), \\quad \\deg R \\le p - 1',
        ],
        note: 'Because $a^p - a = 0$ for every $a \\in \\mathbb{F}_p$, we have $P(a) = R(a)$ at every element of the field. Thus $P$ vanishes on $\\mathbb{F}_p$ if and only if $R$ has $p$ roots, which happens if and only if $R \\equiv 0$, or equivalently $(X^p - X) \\mid P$.',
        isKeyManipulation: true,
        tag: 'thm-10.8-collapse',
        chips: [{ text: 'Reduce Xᵖ → X repeatedly', tone: 'violet', tag: 'thm-10.8-collapse' }],
      },
      {
        label: '4. Uniqueness Below Degree p',
        math: [
          '\\deg P, \\deg Q \\le p - 1 \\text{ and } P(a) \\equiv Q(a)\\;(\\forall a \\in \\mathbb{F}_p) \\implies P \\equiv Q \\text{ in } \\mathbb{F}_p[X]',
        ],
        note: 'Applying part (b) to $P - Q$ of degree $\\le p - 1$ forces $(X^p - X) \\mid (P - Q)$, which is impossible unless $P - Q \\equiv 0$ in $\\mathbb{F}_p[X]$.',
        tag: 'thm-10.8-uniq',
        chips: [{ text: 'Unique rep of deg ≤ p − 1', tone: 'ink', tag: 'thm-10.8-uniq' }],
      },
    ],
    takeaway:
      'Every polynomial function on $\\mathbb{F}_p$ reduces uniquely to a polynomial of degree $\\le p - 1$ by replacing $X^p$ with $X$, and comparing coefficients of $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a)$ yields Wilson’s Theorem together with symmetric power-sum congruences.',
    pitfall:
      'Do not confuse pointwise equality $P(a) \\equiv Q(a) \\pmod{p}$ for all $a \\in \\mathbb{F}_p$ with coefficient equality in $\\mathbb{F}_p[X]$: $X^p$ and $X$ agree at every element of $\\mathbb{F}_p$ yet have distinct degrees $p$ and $1$. Coefficient equality is guaranteed only after verifying $\\deg P, \\deg Q \\le p - 1$.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Finite Differences',
    page: 360,
    statement:
      'A polynomial $P \\in \\mathbb{Q}[X]$ is **integer-valued** if $P(n) \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$. Its **forward difference operator** $\\Delta : \\mathbb{Q}[X] \\to \\mathbb{Q}[X]$ is defined by $(\\Delta P)(X) := P(X + 1) - P(X)$, with iterates $\\Delta^0 P := P$ and $\\Delta^k P := \\Delta(\\Delta^{k-1} P)$ for $k \\ge 1$. For $\\deg P = d \\ge 1$ with leading term $a_d X^d$, we have $\\deg(\\Delta P) = d - 1$, $\\Delta^d P(X) = d!\\, a_d$ (constant), and $\\Delta^{d+1} P \\equiv 0$.',
    keyIdea:
      'The forward difference operator $\\Delta$ behaves as a discrete derivative: it lowers polynomial degree by $1$, preserves integer-valuedness, and reduces any degree-$d$ polynomial to $0$ after $d + 1$ applications.',
    steps: [
      {
        label: '1. Integer-Valued Polynomials Can Have Fractions',
        math: [
          'P(X) = \\binom{X}{2} = \\frac{X(X - 1)}{2} \\notin \\mathbb{Z}[X], \\qquad \\text{yet } P(n) \\in \\mathbb{Z} \\; (\\forall n \\in \\mathbb{Z})',
        ],
        note: 'Because one of any two consecutive integers $n, n - 1$ is even, $\\binom{n}{2}$ is always an integer even though its coefficients are half-integers.',
        tag: 'def-10.9-ex',
        chips: [{ text: 'P(ℤ) ⊆ ℤ ⇏ P ∈ ℤ[X]', tone: 'red', tag: 'def-10.9-ex' }],
      },
      {
        label: '2. Degree Drop & Leading Coefficient Law',
        math: [
          '\\Delta(X^d) = (X + 1)^d - X^d = d X^{d-1} + \\binom{d}{2} X^{d-2} + \\dots + 1',
        ],
        note: 'By the Binomial Theorem, $X^d$ cancels and leaves leading term $d X^{d-1}$, matching the degree-lowering behavior of differentiation.',
        isKeyManipulation: true,
        tag: 'def-10.9-drop',
        chips: [{ text: 'deg(ΔP) = deg P − 1', tone: 'blue', tag: 'def-10.9-drop' }],
      },
      {
        label: '3. Iterated Action and Closed-Form Alternating Sum',
        math: [
          '\\Delta^d P(X) = d!\\, a_d, \\qquad \\Delta^k P(X) = \\sum_{j=0}^{k} (-1)^{k-j}\\binom{k}{j} P(X + j)',
        ],
        note: 'Applying $\\Delta$ $d$ times multiplies $a_d$ by $d(d - 1)\\cdots 1 = d!$, and writing $\\Delta = E - I$ (where $EP(X) = P(X + 1)$ commutes with $I$) produces the alternating binomial formula.',
        isKeyManipulation: true,
        tag: 'def-10.9-iter',
        chips: [
          { text: '$\\Delta^d P = d!\\, a_d$', tone: 'green', tag: 'def-10.9-iter' },
          { text: 'Δ = E − I', tone: 'gold', tag: 'def-10.9-iter' },
        ],
      },
    ],
    takeaway:
      'Forward differences reduce any degree-$d$ polynomial to the constant $d!\\, a_d$ in $d$ integer-preserving steps, providing the mechanism behind Pólya’s Theorem and polynomial extrapolation.',
    pitfall:
      'Do not assume an integer-valued polynomial $P(\\mathbb{Z}) \\subseteq \\mathbb{Z}$ lies in $\\mathbb{Z}[X]$, and do not confuse $\\Delta^d P = d!\\, a_d$ with $a_d$ itself: for $P(X) = \\binom{X}{d}$, $a_d = 1/d!$ while $\\Delta^d P = 1$.',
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
    mode: 'live',
    liveModuleId: 'lagrange-interpolation',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 360,
    statement:
      'Let $F$ be a field, let $x_0, x_1, \\dots, x_d \\in F$ be $d + 1$ pairwise distinct nodes, and let $y_0, y_1, \\dots, y_d \\in F$ be arbitrary values. There exists a **unique** polynomial $P \\in F[X]$ of degree $\\le d$ satisfying $P(x_i) = y_i$ for every $0 \\le i \\le d$, given explicitly by $P(X) = \\sum_{i=0}^{d} y_i \\prod_{\\substack{0 \\le j \\le d \\\\ j \\neq i}} \\frac{X - x_j}{x_i - x_j}$.',
    keyIdea:
      'Construct $d + 1$ indicator polynomials $L_i(X)$ taking value $1$ at $x_i$ and $0$ at every other node $x_j$; taking their weighted sum gives existence, and the root-count bound $\\#\\text{roots} \\le d$ establishes uniqueness.',
    steps: [
      {
        label: '1. Define Lagrange Basis Polynomials',
        whyMove: 'Build a dedicated degree-$d$ basis polynomial $L_i(X)$ for each node $x_i$ by multiplying $(X - x_j)$ over all other nodes $j \\neq i$ and dividing by $(x_i - x_j)$ so it normalizes at $x_i$.',
        lines: [
          {
            math: 'x_0, x_1, \\dots, x_d \\in F \\text{ distinct} \\implies \\forall\\, j \\neq i,\\; x_i - x_j \\neq 0 \\text{ in the field } F',
            reason: 'Pairwise distinctness of the nodes ensures every denominator $x_i - x_j$ is invertible in the coefficient field $F$.',
          },
          {
            math: 'L_i(X) := \\prod_{\\substack{0 \\le j \\le d \\\\ j \\neq i}} \\frac{X - x_j}{x_i - x_j} \\in F[X], \\qquad \\deg L_i = d \\quad (0 \\le i \\le d)',
            reason: 'Each $L_i(X)$ is a product of $d$ linear factors over $F$, giving exact degree $d$ and roots at all $d$ nodes $x_j$ ($j \\neq i$).',
            highlight: true,
          },
        ],
        math: [
          'L_i(X) := \\prod_{j \\neq i} \\frac{X - x_j}{x_i - x_j}',
          '\\deg L_i = d \\quad (0 \\le i \\le d)',
        ],
        note: 'Because the nodes $x_0, \\dots, x_d$ are pairwise distinct, every denominator $x_i - x_j$ is nonzero in $F$, and each $L_i$ is a product of $d$ linear factors.',
        isKeyManipulation: true,
        tag: 'thm-10.10-basis',
        chips: [
          { text: 'deg Lᵢ = d', tone: 'blue', tag: 'thm-10.10-basis' },
          { text: 'xᵢ ≠ xⱼ ⇒ denom ≠ 0', tone: 'ink', tag: 'thm-10.10-basis' },
        ],
      },
      {
        label: '2. Kronecker Delta Indicator Property',
        whyMove: 'Verify that each basis polynomial $L_i(X)$ behaves like a Kronecker delta $\\delta_{ij}$ on the node set $\\{x_0, \\dots, x_d\\}$ so scaling $L_i$ by $y_i$ never disturbs any other node.',
        lines: [
          {
            math: 'L_i(x_i) = \\prod_{j \\neq i} \\frac{x_i - x_j}{x_i - x_j} = \\prod_{j \\neq i} 1 = 1',
            reason: 'At its own node $x_i$, every numerator matches its denominator identically, making the entire product equal to $1$.',
          },
          {
            math: 'j \\neq i \\implies \\text{factor } (x_j - x_j) = 0 \\text{ appears in numerator} \\implies L_i(x_j) = 0 \\implies L_i(x_j) = \\delta_{ij}',
            reason: 'At any other node $x_j$, the matching numerator factor vanishes, collapsing $L_i(x_j)$ to $0$ and certifying the Kronecker delta law.',
            highlight: true,
          },
        ],
        math: [
          'L_i(x_i) = 1, \\qquad L_i(x_j) = 0 \\; (j \\neq i)',
        ],
        note: 'Evaluating at $X = x_i$ makes every factor $\\frac{x_i - x_j}{x_i - x_j} = 1$, whereas evaluating at $X = x_j$ ($j \\neq i$) makes the $j$-th numerator factor vanish.',
        isKeyManipulation: true,
        tag: 'thm-10.10-delta',
        chips: [{ text: 'Lᵢ(xⱼ) = δᵢⱼ', tone: 'green', tag: 'thm-10.10-delta' }],
      },
      {
        label: '3. Assemble the Interpolant P(X)',
        whyMove: 'Take the weighted linear combination $P(X) = \\sum_{i=0}^d y_i L_i(X)$ so the degree stays at most $d$ while the indicator property selects $y_j$ at each node $x_j$.',
        lines: [
          {
            math: 'P(X) := \\sum_{i=0}^d y_i L_i(X) \\in F[X], \\qquad \\deg P \\le \\max_{0 \\le i \\le d} \\deg L_i = d',
            reason: 'Adding $F$-scalar multiples of degree-$d$ polynomials cannot raise the degree above $d$, establishing the degree bound.',
          },
          {
            math: 'P(x_j) = \\sum_{i=0}^d y_i L_i(x_j) = \\sum_{i=0}^d y_i \\delta_{ij} = y_j \\qquad (0 \\le j \\le d)',
            reason: 'Every term with $i \\neq j$ vanishes at $x_j$ and the $i = j$ term evaluates to $y_j \\cdot 1$, proving existence of the interpolant.',
            highlight: true,
          },
        ],
        math: [
          'P(X) := \\sum_{i=0}^{d} y_i L_i(X)',
          'P(x_j) = \\sum_{i=0}^d y_i \\delta_{ij} = y_j',
        ],
        note: 'As a linear combination of degree-$d$ polynomials, $P$ has degree $\\le d$, and evaluating at each node $x_j$ recovers $P(x_j) = y_j$ directly.',
        tag: 'thm-10.10-build',
        chips: [{ text: 'Existence proved', tone: 'violet', tag: 'thm-10.10-build' }],
      },
      {
        label: '4. Uniqueness via Root-Count Bound',
        whyMove: 'Subtract any two interpolating polynomials $P_1$ and $P_2$ of degree at most $d$: their difference $P_1 - P_2$ vanishes at all $d + 1$ distinct nodes, exceeding its maximum degree and forcing $P_1 = P_2$.',
        lines: [
          {
            math: 'P_1, P_2 \\in F[X],\\; \\deg P_1, \\deg P_2 \\le d,\\; P_1(x_i) = P_2(x_i) = y_i \\implies \\deg(P_1 - P_2) \\le d,\\; (P_1 - P_2)(x_i) = 0 \\; (0 \\le i \\le d)',
            reason: 'The difference $P_1 - P_2$ inherits the degree ceiling $d$ while acquiring all $d + 1$ distinct nodes $x_0, \\dots, x_d$ as roots.',
          },
          {
            math: 'P_1 - P_2 \\neq 0 \\xRightarrow{\\text{Thm 10.3(c)}} \\#\\text{roots}(P_1 - P_2) \\le \\deg(P_1 - P_2) \\le d < d + 1 \\; (\\bot) \\implies P_1 - P_2 \\equiv 0 \\implies P_1 = P_2',
            reason: 'By Theorem 10.3(c) over the field $F$, a nonzero polynomial of degree $\\le d$ cannot have $d + 1$ distinct roots, proving uniqueness.',
            highlight: true,
          },
        ],
        math: [
          '\\deg(P_1 - P_2) \\le d, \\qquad (P_1 - P_2)(x_0) = \\dots = (P_1 - P_2)(x_d) = 0 \\implies P_1 - P_2 \\equiv 0',
        ],
        note: 'Any two solutions $P_1, P_2$ of degree $\\le d$ produce a difference $P_1 - P_2$ with $d + 1$ distinct roots; by Theorem 10.3(c), $P_1 - P_2$ must be the zero polynomial, so $P_1 = P_2$.',
        isKeyManipulation: true,
        tag: 'thm-10.10-uniq',
        chips: [{ text: 'd + 1 roots ⇒ P₁ = P₂', tone: 'gold', tag: 'thm-10.10-uniq' }],
      },
    ],
    takeaway:
      'Over any field (such as $\\mathbb{Q}$ or $\\mathbb{F}_p$), a degree-$d$ polynomial is uniquely determined by its values at any $d + 1$ points; when the nodes are consecutive integers $0, 1, \\dots, d$, Newton’s forward-difference form computes the same interpolant more directly.',
    pitfall:
      'Interpolating integer data $(x_i, y_i) \\in \\mathbb{Z}^2$ produces a polynomial in $\\mathbb{Q}[X]$, not necessarily in $\\mathbb{Z}[X]$. Check the denominators $\\prod_{j \\neq i}(x_i - x_j)$ (or test $(x_i - x_j) \\mid (y_i - y_j)$) before concluding that the interpolant has integer coefficients.',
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
      'Pascal’s identity gives $\\Delta \\binom{X}{k} = \\binom{X}{k-1}$, so the binomial polynomials form the shift basis of $\\Delta$: evaluating $\\Delta^k P(0)$ reads off each Newton coefficient $c_k$ along the left diagonal of the difference triangle.',
    whyItWorks:
      'In calculus, differentiation lowers $X^k / k!$ to $X^{k-1} / (k - 1)!$ and Taylor’s formula reconstructs a polynomial from $P^{(k)}(0)$. On $\\mathbb{Z}$, the forward difference $\\Delta$ lowers $\\binom{X}{k}$ to $\\binom{X}{k-1}$, so Newton’s expansion serves as the discrete Taylor series with exact integer-valued basis elements.',
    steps: [
      {
        label: '1. Binomial Basis Action of Δ',
        whyMove: 'Switch from the monomial basis $1, X, \\dots, X^d$ to the binomial basis $\\binom{X}{0}, \\dots, \\binom{X}{d}$ because Pascal’s identity makes the forward difference operator $\\Delta$ act as a simple index shift.',
        lines: [
          {
            math: '\\deg\\binom{X}{k} = k \\; (0 \\le k \\le d) \\implies \\exists!\\, c_0, \\dots, c_d \\in \\mathbb{Q} :\\; P(X) = \\sum_{k=0}^d c_k \\binom{X}{k}',
            reason: 'Because the $d + 1$ polynomials $\\binom{X}{k}$ have distinct degrees $0, 1, \\dots, d$, they span all polynomials of degree $\\le d$ uniquely over $\\mathbb{Q}$.',
          },
          {
            math: '\\Delta\\binom{X}{k} = \\binom{X + 1}{k} - \\binom{X}{k} = \\frac{X(X-1)\\cdots(X-k+2)}{k!}\\bigl((X + 1) - (X - k + 1)\\bigr) = \\binom{X}{k - 1} \\; (k \\ge 1), \\quad \\Delta\\binom{X}{0} = 0',
            reason: 'Factoring out the $k - 1$ shared linear factors yields Pascal’s polynomial identity, dropping each basis index by $1$ (with $\\Delta\\binom{X}{0} = \\Delta(1) = 0$).',
            highlight: true,
          },
        ],
        math: [
          '\\Delta \\binom{X}{k} = \\binom{X+1}{k} - \\binom{X}{k} = \\binom{X}{k-1} \\quad (k \\ge 1), \\qquad \\Delta \\binom{X}{0} = 0',
        ],
        note: 'Because $\\binom{X}{0}, \\dots, \\binom{X}{d}$ have distinct degrees $0, 1, \\dots, d$, they form a $\\mathbb{Q}$-basis for polynomials of degree $\\le d$, so $P(X) = \\sum_{k=0}^d c_k \\binom{X}{k}$ uniquely, and $\\Delta$ shifts every basis index down by $1$.',
        isKeyManipulation: true,
        tag: 'row0',
        chips: [
          { text: '$P(X) = \\sum c_k \\binom{X}{k}$ on row $0$', tone: 'blue', tag: 'row0' },
          { text: '$\\Delta\\binom{X}{k} = \\binom{X}{k - 1}$', tone: 'violet', tag: 'row1' },
        ],
      },
      {
        label: '2. Read Off cₖ from the Left Edge ΔᵏP(0)',
        whyMove: 'Apply $\\Delta$ repeatedly $j$ times and evaluate at $X = 0$: just like Taylor coefficients at $0$, every higher binomial term vanishes at $0$ and leaves $c_j$ visible on the left spine.',
        lines: [
          {
            math: '(\\Delta^j P)(X) = \\sum_{k=j}^d c_k \\binom{X}{k - j} = c_j \\binom{X}{0} + \\sum_{k=j+1}^{d} c_k \\binom{X}{k - j}',
            reason: 'Iterating Step 1 eliminates every term with $k < j$ and shifts the remaining indices down by $j$, matching row $j$ of the difference table.',
          },
          {
            math: '\\binom{0}{0} = 1, \\quad \\binom{0}{k - j} = 0 \\; (k > j) \\implies (\\Delta^j P)(0) = c_j \\qquad (0 \\le j \\le d)',
            reason: 'Evaluating row $j$ at $X = 0$ annihilates every $k > j$ term, proving the Newton formula $c_j = (\\Delta^j P)(0)$.',
            highlight: true,
          },
        ],
        math: [
          '(\\Delta^j P)(X) = \\sum_{k=j}^{d} c_k \\binom{X}{k - j} \\implies (\\Delta^j P)(0) = c_j',
        ],
        note: 'At $X = 0$, we have $\\binom{0}{0} = 1$ while $\\binom{0}{k - j} = 0$ for every $k > j$, so evaluating the $j$-th forward difference row at $0$ reads off $c_j$ along the left spine of the difference triangle.',
        isKeyManipulation: true,
        tag: 'row1',
        chips: [
          { text: '$\\Delta^1 P$ lowers degree by $1$', tone: 'violet', tag: 'row1' },
          { text: 'Spine entries $c_k = \\Delta^k P(0)$', tone: 'green', tag: 'spine' },
        ],
      },
      {
        label: '3. Equivalence (i) ⇔ (ii) and (i) ⇔ (iii)',
        whyMove: 'Shift the Newton expansion to start at $n_0$ so $d + 1$ consecutive integer values populate the entire difference triangle down to constant $\\Delta^d P$, forcing every shifted binomial coefficient into $\\mathbb{Z}$.',
        lines: [
          {
            math: 'P(n_0 + j) \\in \\mathbb{Z} \\; (0 \\le j \\le d) \\implies \\Delta^k P(n_0) = \\sum_{j=0}^k (-1)^{k-j}\\binom{k}{j} P(n_0 + j) \\in \\mathbb{Z} \\quad (0 \\le k \\le d)',
            reason: 'Each forward difference along the left edge at $n_0$ is an integer linear combination of the $d + 1$ consecutive integer values.',
          },
          {
            math: 'P(X) = \\sum_{k=0}^d \\Delta^k P(n_0)\\binom{X - n_0}{k}, \\qquad \\binom{n}{k} \\in \\mathbb{Z} \\; (\\forall\\, n \\in \\mathbb{Z}) \\implies P(n) \\in \\mathbb{Z} \\; (\\forall\\, n \\in \\mathbb{Z})',
            reason: 'Applying part (a) to the shifted polynomial $P(Y + n_0)$ and setting $Y = X - n_0$ yields this expansion; since $\\binom{n}{k} \\in \\mathbb{Z}$ for all integers $n$ (including negative inputs via $\\binom{-m}{k} = (-1)^k\\binom{m+k-1}{k}$), (ii) implies (i).',
            highlight: true,
          },
          {
            math: 'n_0 = 0:\\quad \\forall\\, n \\in \\mathbb{Z},\\; P(n) \\in \\mathbb{Z} \\iff \\forall\\, 0 \\le k \\le d,\\; c_k = \\Delta^k P(0) \\in \\mathbb{Z}',
            reason: 'Setting $n_0 = 0$ equates global integer-valuedness with integrality of all $d + 1$ spine coefficients $c_0, \\dots, c_d$.',
          },
        ],
        math: [
          'P(n_0 + j) \\in \\mathbb{Z} \\; (0 \\le j \\le d) \\implies \\Delta^k P(n_0) \\in \\mathbb{Z} \\implies P(X) = \\sum_{k=0}^d \\Delta^k P(n_0)\\binom{X - n_0}{k}',
        ],
        note: 'If $P$ is integer-valued on all of $\\mathbb{Z}$, then in particular it takes integer values at any $d + 1$ consecutive integers. Conversely, applying part (a) to $P(X + n_0)$ gives $P(X) = \\sum_{k=0}^d \\Delta^k P(n_0)\\binom{X - n_0}{k}$, with $\\Delta^d P$ constant and $\\Delta^{d+1} P \\equiv 0$.\n\nSince $P(n_0 + j) \\in \\mathbb{Z}$ for $0 \\le j \\le d$, every $\\Delta^k P(n_0)$ is an integer. Moreover, $\\binom{n - n_0}{k} \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$, including negative inputs via $\\binom{-n}{k} = (-1)^k \\binom{n+k-1}{k}$, proving $P(n) \\in \\mathbb{Z}$.\n\nFinally, setting $n_0 = 0$ equates integer-valuedness with every Newton coefficient $c_k = \\Delta^k P(0)$ lying in $\\mathbb{Z}$, completing all equivalences.',
        isKeyManipulation: true,
        tag: 'row2',
        chips: [
          { text: '$\\Delta^d P$ constant from $d + 1$ values', tone: 'gold', tag: 'row2' },
          { text: '$\\Delta^{d+1} P \\equiv 0$ closes the triangle', tone: 'green', tag: 'row3' },
        ],
      },
      {
        label: '4. Denominator Bound d! P(X) ∈ ℤ[X]',
        whyMove: 'Multiply the integer-coefficient binomial expansion $P(X) = \\sum_{k=0}^d c_k \\binom{X}{k}$ by $d!$ so every denominator $k!$ cancels into the integer factor $d!/k!$, landing $d!\\, P(X)$ inside $\\mathbb{Z}[X]$.',
        lines: [
          {
            math: 'c_k = \\Delta^k P(0) \\in \\mathbb{Z} \\implies d!\\, P(X) = \\sum_{k=0}^d c_k \\frac{d!}{k!} X(X - 1)\\cdots(X - k + 1) \\in \\mathbb{Z}[X]',
            reason: 'For $0 \\le k \\le d$, the ratio $d!/k!$ is an integer, clearing every fractional denominator into $\\mathbb{Z}[X]$ simultaneously.',
            highlight: true,
          },
          {
            math: 'd!\\, P(X) \\in \\mathbb{Z}[X] \\xRightarrow{\\text{Thm 10.4}} (n_1 - n_2) \\mid d!\\bigl(P(n_1) - P(n_2)\\bigr) \\qquad (\\forall\\, n_1, n_2 \\in \\mathbb{Z})',
            reason: 'Once scaled into $\\mathbb{Z}[X]$, Theorem 10.4 applies directly, extending the divisibility law to every integer-valued polynomial.',
          },
        ],
        math: [
          'd!\\, P(X) = \\sum_{k=0}^{d} c_k \\frac{d!}{k!} X(X-1)\\cdots(X-k+1) \\in \\mathbb{Z}[X]',
        ],
        note: 'Because every spine coefficient $c_k = \\Delta^k P(0)$ is an integer, multiplying by $d!$ clears every denominator $k!$ into an integer polynomial, which in turn yields $(n_1 - n_2) \\mid d!(P(n_1) - P(n_2))$ for every integer-valued polynomial $P$ of degree $d$.',
        tag: 'spine',
        chips: [{ text: 'Spine $c_k \\in \\mathbb{Z} \\implies d!\\, P(X) \\in \\mathbb{Z}[X]$', tone: 'green', tag: 'spine' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Induction on Degree d via ΔP',
        summary: 'Induct directly on deg P = d to prove (i) ⇒ (iii): ΔP has degree d − 1 and is integer-valued, then antidifference back using Pascal’s telescoping sum.',
        steps: [
          {
            label: '1. Base case d = 0 and degree drop for ΔP',
            whyMove: 'Start an induction on $d = \\deg P$ by checking the constant case $d = 0$, then pass to $\\Delta P$ because differencing lowers the degree by $1$ while preserving integer values on $\\mathbb{Z}$.',
            lines: [
              {
                math: 'd = 0:\\quad P(X) = c_0 = P(0) \\in \\mathbb{Z} \\implies P(X) = c_0 \\binom{X}{0} \\quad (c_0 \\in \\mathbb{Z})',
                reason: 'A constant integer-valued polynomial is already an integer multiple of $\\binom{X}{0} = 1$, anchoring the induction.',
              },
              {
                math: 'd \\ge 1 \\implies \\deg(\\Delta P) = d - 1 \\quad\\text{and}\\quad (\\Delta P)(n) = P(n + 1) - P(n) \\in \\mathbb{Z} \\; (\\forall\\, n \\in \\mathbb{Z})',
                reason: 'Since $\\Delta P$ has strictly smaller degree $d - 1$ and maps $\\mathbb{Z}$ into $\\mathbb{Z}$, the induction hypothesis applies directly to $\\Delta P$.',
                highlight: true,
              },
            ],
            math: ['\\deg P = 0 \\implies P(X) = c_0 = P(0) \\in \\mathbb{Z}; \\qquad d \\ge 1 \\implies \\deg(\\Delta P) = d - 1'],
            note: 'For $d = 0$, a constant integer-valued polynomial has $c_0 = P(0) \\in \\mathbb{Z}$. For $d \\ge 1$, $\\Delta P$ has degree $d - 1$ and satisfies $(\\Delta P)(n) = P(n+1) - P(n) \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$.',
            tag: 'ind-drop',
            chips: [{ text: 'ΔP integer-valued, deg d − 1', tone: 'blue', tag: 'ind-drop' }],
          },
          {
            label: '2. Apply induction hypothesis to ΔP and antidifference',
            whyMove: 'Expand $\\Delta P$ in the binomial basis by induction, then subtract the shifted sum $\\sum b_k \\binom{X}{k + 1}$ whose forward difference cancels $\\Delta P$ identically.',
            lines: [
              {
                math: '\\Delta P(X) = \\sum_{k=0}^{d-1} b_k \\binom{X}{k} \\; (b_k \\in \\mathbb{Z}), \\qquad Q(X) := P(X) - \\sum_{k=0}^{d-1} b_k \\binom{X}{k + 1}',
                reason: 'Raising each binomial index from $k$ to $k + 1$ constructs an explicit discrete antiderivative for $\\Delta P$.',
              },
              {
                math: '\\Delta Q(X) = \\Delta P(X) - \\sum_{k=0}^{d-1} b_k \\Delta\\binom{X}{k + 1} = \\Delta P(X) - \\sum_{k=0}^{d-1} b_k \\binom{X}{k} \\equiv 0',
                reason: 'Using $\\Delta\\binom{X}{k+1} = \\binom{X}{k}$, the difference $Q$ has identically zero forward difference, so $Q(X + 1) = Q(X)$.',
                highlight: true,
              },
            ],
            math: [
              '\\Delta P(X) = \\sum_{k=0}^{d-1} b_k \\binom{X}{k} \\; (b_k \\in \\mathbb{Z}); \\qquad Q(X) := P(X) - \\sum_{k=0}^{d-1} b_k \\binom{X}{k + 1}',
              '\\Delta Q(X) = \\Delta P(X) - \\sum_{k=0}^{d-1} b_k \\binom{X}{k} \\equiv 0',
            ],
            note: 'Using $\\Delta\\binom{X}{k+1} = \\binom{X}{k}$, the difference $Q(X)$ satisfies $\\Delta Q \\equiv 0$, meaning $Q(X + 1) = Q(X)$ as polynomials in $\\mathbb{Q}[X]$.',
            isKeyManipulation: true,
            tag: 'ind-anti',
            chips: [{ text: 'ΔQ ≡ 0 ⇒ Q is constant', tone: 'green', tag: 'ind-anti' }],
          },
          {
            label: '3. Lock the constant Q(X) = P(0) ∈ ℤ',
            whyMove: 'Use the root-count bound over $\\mathbb{Q}[X]$ to show a polynomial with $Q(X + 1) = Q(X)$ must be constant, then evaluate at $X = 0$ to pin that constant down to $P(0) \\in \\mathbb{Z}$.',
            lines: [
              {
                math: 'Q(X + 1) = Q(X) \\implies \\forall\\, n \\in \\mathbb{Z},\\; Q(n) - Q(0) = 0 \\xRightarrow{\\text{Thm 10.3(c)}} Q(X) \\equiv Q(0)',
                reason: 'A polynomial with infinitely many roots ($n \\in \\mathbb{Z}$) must be identically zero, forcing $Q(X)$ to equal the constant $Q(0)$.',
              },
              {
                math: '\\binom{0}{k+1} = 0 \\; (k \\ge 0) \\implies Q(0) = P(0) \\in \\mathbb{Z} \\implies P(X) = P(0)\\binom{X}{0} + \\sum_{k=1}^d b_{k-1}\\binom{X}{k}',
                reason: 'Evaluating $Q(0)$ drops every higher binomial term and leaves $P(0) \\in \\mathbb{Z}$, completing the inductive proof that every $c_k \\in \\mathbb{Z}$.',
                highlight: true,
              },
            ],
            math: ['Q(X) \\equiv Q(0) = P(0) \\in \\mathbb{Z} \\implies P(X) = P(0)\\binom{X}{0} + \\sum_{k=1}^d b_{k-1}\\binom{X}{k}'],
            note: 'Any polynomial satisfying $Q(X + 1) = Q(X)$ is constant because $Q(X) - Q(0)$ vanishes at every integer, completing the induction that all Newton coefficients lie in $\\mathbb{Z}$.',
            tag: 'ind-done',
            chips: [{ text: 'All cₖ ∈ ℤ by induction', tone: 'gold', tag: 'ind-done' }],
          },
        ],
      },
    ],
    takeaway:
      'Verifying $P(n) \\in \\mathbb{Z}$ at $d + 1$ consecutive integers suffices to prove $P(n) \\in \\mathbb{Z}$ for all integers $n$, and scaling by $d!$ puts $d!\\, P(X)$ inside $\\mathbb{Z}[X]$ so Theorem 10.4 applies.',
    pitfall:
      'First, $P(\\mathbb{Z}) \\subseteq \\mathbb{Z}$ does not imply $P \\in \\mathbb{Z}[X]$, as shown by $\\binom{X}{2} = \\frac{1}{2}X^2 - \\frac{1}{2}X$.\n\nSecond, the $d + 1$ test integers in Pólya’s Criterion must be consecutive. For instance, $P(X) = \\frac{X}{2}$ takes integer values at $0$ and $2$ yet fails at $1$.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 363,
    statement:
      'Let $P(X) \\in \\mathbb{Z}[X]$ be any non-constant polynomial. Then the set of prime divisors of its nonzero values, $\\mathcal{P}(P) := \\{p \\text{ prime} : \\exists\\, n \\in \\mathbb{Z} \\text{ with } P(n) \\neq 0 \\text{ and } p \\mid P(n)\\}$, is **infinite**.',
    keyIdea:
      'If $c = P(0) \\neq 0$ and only finitely many primes $M = p_1\\cdots p_r$ divided nonzero values of $P$, then $P(cmM)/c = 1 + mMQ(cmM)$ has magnitude $> 1$ for large $m$ while remaining congruent to $1 \\pmod{M}$, forcing a prime divisor outside $\\{p_1, \\dots, p_r\\}$.',
    steps: [
      {
        label: '1. Trivial Case P(0) = 0',
        math: [
          'P(0) = 0 \\implies P(X) = X Q(X) \\implies p \\mid P(p) \\text{ for all primes } p',
        ],
        note: 'Because $P$ is non-constant, it has only finitely many roots, so for all sufficiently large primes $p$ we have $P(p) \\neq 0$ and $p \\mid P(p)$, yielding infinitely many primes in $\\mathcal{P}(P)$.',
        tag: 'thm-10.12-zero',
        chips: [{ text: 'P(0) = 0 ⇒ p | P(p)', tone: 'ink', tag: 'thm-10.12-zero' }],
      },
      {
        label: '2. Assume Finitely Many Primes when c = P(0) ≠ 0',
        math: [
          '\\mathcal{P}(P) = \\{p_1, \\dots, p_r\\}, \\qquad M := p_1 p_2 \\cdots p_r, \\qquad P(X) = c + X Q(X)',
        ],
        note: 'Suppose for contradiction that only finitely many primes appear in $\\mathcal{P}(P)$ (setting $M := 1$ if $\\mathcal{P}(P) = \\varnothing$), and write $P(X) = c + XQ(X)$ with $Q \\in \\mathbb{Z}[X]$ nonzero.',
        tag: 'thm-10.12-setup',
        chips: [{ text: 'M = p₁⋯pᵣ', tone: 'blue', tag: 'thm-10.12-setup' }],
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
          { text: 'Nₘ = 1 + mM Q(cmM)', tone: 'violet', tag: 'thm-10.12-scale' },
          { text: '|Nₘ| > 1 for large m', tone: 'gold', tag: 'thm-10.12-scale' },
        ],
      },
      {
        label: '4. Harvest a Forbidden New Prime',
        math: [
          'p \\mid N_m \\implies p \\mid P(cmM) \\neq 0 \\quad \\text{and} \\quad N_m \\equiv 1 \\pmod{M} \\implies p \\nmid M \\quad (\\bot)',
        ],
        note: 'Since $|N_m| > 1$, $N_m$ has some prime divisor $p$. Then $p \\mid cN_m = P(cmM) \\neq 0$, so $p \\in \\mathcal{P}(P)$ must divide $M$, contradicting $N_m \\equiv 1 \\pmod{M}$.',
        isKeyManipulation: true,
        tag: 'thm-10.12-contra',
        chips: [{ text: 'p | Nₘ ⇒ p ∉ {p₁,…,pᵣ}', tone: 'green', tag: 'thm-10.12-contra' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · MONT Prime-Elimination via Shift Divisibility P(n) | P(n + k P(n))',
        summary: 'Use MONT Lem 7.4.1 (P(n) | P(n + k P(n))) and shift to any non-root anchor a so R(Y) = P(a + cY)/c eliminates the P(0) = 0 case split and avoids any finite prime set {p₁, …, pₖ} directly.',
        steps: [
          {
            label: '1. Shift Divisibility P(n) | P(n + kP(n)) and Anchor Normalization',
            whyMove: 'Shift the input to any integer anchor $a$ where $c = P(a) \\neq 0$ and scale the variable by $c$ so that $P(a + cY)$ factors out $c$, unifying the $P(0) = 0$ and $P(0) \\neq 0$ cases.',
            lines: [
              {
                math: '\\bigl(n + kP(n)\\bigr) - n = kP(n) \\xRightarrow{\\text{Thm 10.4}} kP(n) \\mid \\bigl(P(n + kP(n)) - P(n)\\bigr) \\implies P(n) \\mid P\\bigl(n + kP(n)\\bigr)',
                reason: 'Applying the divisibility law to an offset that is itself a multiple of $P(n)$ yields MONT Lemma 7.4.1 for all $n, k \\in \\mathbb{Z}$.',
              },
              {
                math: '\\deg P \\ge 1 \\implies \\exists\\, a \\in \\mathbb{Z} \\text{ with } P(a) \\neq 0; \\qquad P(a + X) = P(a) + X Q(X) \\; (Q \\in \\mathbb{Z}[X] \\setminus \\{0\\})',
                reason: 'A non-constant polynomial has at most $\\deg P$ roots (Thm 10.3(c)), so picking any non-root anchor $a$ lets Theorem 10.3(a) factor out $X$ from $P(a + X) - P(a)$.',
              },
              {
                math: 'c := P(a) \\neq 0, \\qquad R(Y) := \\frac{P(a + cY)}{c} = 1 + Y\\,Q(cY) \\in \\mathbb{Z}[Y], \\qquad \\deg R = \\deg P \\ge 1',
                reason: 'Setting $c := P(a)$ and substituting $X = cY$ cancels $c$ from every term and normalizes the constant term to $R(0) = 1$ inside $\\mathbb{Z}[Y]$.',
                highlight: true,
              },
            ],
            math: [
              'k P(n) \\mid \\bigl(P(n + k P(n)) - P(n)\\bigr) \\implies P(n) \\mid P\\bigl(n + k P(n)\\bigr) \\quad (\\forall\\, n, k \\in \\mathbb{Z})',
              'c := P(a) \\neq 0,\\; P(a + X) = c + X Q(X); \\qquad R(Y) := \\frac{P(a + cY)}{c} = 1 + Y\\,Q(cY) \\in \\mathbb{Z}[Y]',
            ],
            note: 'By Theorem 10.4, $P(n) \\mid P(n + k P(n))$ for all $n, k \\in \\mathbb{Z}$ (MONT Lem 7.4.1). Because non-constant $P$ has at most $\\deg P$ roots, pick any anchor $a \\in \\mathbb{Z}$ with $c = P(a) \\neq 0$ (avoiding a separate $P(0) = 0$ case) so $R(Y) = P(a + cY)/c = 1 + Y Q(cY) \\in \\mathbb{Z}[Y]$ is non-constant with $R(0) = 1$.',
            isKeyManipulation: true,
            tag: 'mont-shift',
            chips: [
              { text: 'P(n) | P(n + kP(n))', tone: 'blue', tag: 'mont-shift' },
              { text: 'R(0) = 1, R ∈ ℤ[Y]', tone: 'violet', tag: 'mont-shift' },
            ],
          },
          {
            label: '2. Scale by M = p₁⋯pₖ to Eliminate Any Finite Prime Set',
            whyMove: 'Feed multiples $Y = Mt$ of the product $M = p_1\\cdots p_k$ into $R(Y) = 1 + Y Q(cY)$ so every output is forced to $1 \\pmod{M}$ while still growing unboundedly in magnitude.',
            lines: [
              {
                math: 'M := p_1 p_2 \\cdots p_k \\; (M := 1 \\text{ if } k = 0) \\implies R(Mt) = 1 + Mt\\,Q(cMt) \\equiv 1 \\pmod{M}',
                reason: 'Setting $Y = Mt$ forces $R(Mt) \\equiv 1 \\pmod{M}$, decoupling $R(Mt)$ from every prime in $\\{p_1, \\dots, p_k\\}$ even if some $p_1, \\dots, p_k$ divides $c$.',
              },
              {
                math: '\\deg R = \\deg P \\ge 1 \\implies \\lim_{t \\to \\infty} |R(Mt)| = \\infty \\implies \\exists\\, t \\in \\mathbb{Z}_{>0} \\text{ with } |R(Mt)| > 1',
                reason: 'Because $R$ is non-constant, choosing $t$ large enough ensures $|R(Mt)| > 1$, guaranteeing that $R(Mt)$ admits a prime factor.',
                highlight: true,
              },
            ],
            math: [
              'M := p_1 p_2 \\cdots p_k \\implies R(Mt) = 1 + Mt\\, Q(cMt) \\equiv 1 \\pmod{M}',
              '\\deg R = \\deg P \\ge 1 \\implies \\lim_{t \\to \\infty} |R(Mt)| = \\infty \\implies \\exists\\, t \\in \\mathbb{Z}_{>0},\\; |R(Mt)| > 1',
            ],
            note: 'Given any finite list of primes $\\{p_1, \\dots, p_k\\}$ (with $M := 1$ if empty), evaluating $R$ at multiples $Mt$ gives $R(Mt) \\equiv 1 \\pmod{M}$, even for primes dividing $c$. Since $R$ is non-constant, $|R(Mt)| > 1$ for sufficiently large $t \\ge 1$.',
            isKeyManipulation: true,
            tag: 'mont-elim',
            chips: [{ text: 'R(Mt) ≡ 1 (mod M)', tone: 'green', tag: 'mont-elim' }],
          },
          {
            label: '3. Harvest a Brand-New Prime Outside {p₁, …, pₖ}',
            whyMove: 'Extract any prime divisor $p$ of $R(Mt)$ and verify both that $p$ divides the nonzero value $P(a + cMt)$ and that $p$ is coprime to $M$, ruling out every prime in $\\{p_1, \\dots, p_k\\}$.',
            lines: [
              {
                math: '|R(Mt)| > 1 \\implies \\exists\\, p \\text{ prime with } p \\mid R(Mt) \\implies p \\mid c\\,R(Mt) = P(a + cMt) \\neq 0',
                reason: 'Since $c \\neq 0$ and $|R(Mt)| > 1$, the evaluation $P(a + cMt)$ is nonzero and divisible by $p$, placing $p \\in \\mathcal{P}(P)$.',
              },
              {
                math: 'R(Mt) \\equiv 1 \\pmod{M} \\implies \\gcd\\bigl(R(Mt), M\\bigr) = 1 \\implies p \\nmid M \\implies p \\notin \\{p_1, \\dots, p_k\\}',
                reason: 'Coprimality with $M$ excludes every prime in the arbitrary finite list $\\{p_1, \\dots, p_k\\}$, proving $\\mathcal{P}(P)$ is infinite.',
                highlight: true,
              },
            ],
            math: [
              'p \\mid R(Mt) \\implies p \\mid c\\, R(Mt) = P(a + cMt) \\neq 0 \\quad \\text{and} \\quad \\gcd(R(Mt), M) = 1 \\implies p \\notin \\{p_1, \\dots, p_k\\}',
            ],
            note: 'Any prime divisor $p$ of $R(Mt)$ divides $P(a + cMt) = c R(Mt) \\neq 0$, so $p \\in \\mathcal{P}(P)$, while $R(Mt) \\equiv 1 \\pmod{M}$ rules out every listed prime. Because $\\{p_1, \\dots, p_k\\}$ was arbitrary, $\\mathcal{P}(P)$ is infinite (MONT Thm 7.4.1).',
            tag: 'mont-done',
            chips: [{ text: 'New prime p ∉ {p₁,…,pₖ}', tone: 'gold', tag: 'mont-done' }],
          },
        ],
      },
    ],
    takeaway:
      'Schur’s Theorem serves both as an obstruction (no non-constant $P \\in \\mathbb{Z}[X]$ takes only prime values) and as an inexhaustible prime source for CRT constructions such as L3.2.',
    pitfall:
      'Handle $P(0) = 0$ before dividing by $c = P(0)$ (or shift to an anchor $a$ with $P(a) \\neq 0$), remember that $P$ must be non-constant (a constant like $P(X) = 6$ only supplies primes $\\{2, 3\\}$), and explicitly justify $|N_m| > 1$ via $|P(x)| \\to \\infty$ so that $N_m \\neq \\pm 1$ is guaranteed to have a prime divisor.',
    relations: [
      { kind: 'requires', target: '10/thm-10.4' },
      { kind: 'motivates', target: '10/thm-10.22' },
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 370,
    bookFigure: 'Fig 10.5 · Wishful Thinking Architecture: CRT Block + Dirichlet Prime Anchor',
    statement:
      'For any integers $n \\ge 1$ and $k \\ge 2$, there exist infinitely many positive integers $x$ such that every one of the $n$ consecutive integers $x + 1, x + 2, \\dots, x + n$ is divisible by the $k$-th power of a prime (in particular, all $n$ consecutive integers are composite and non-$k$-th-power-free).',
    keyIdea:
      'Assign $n$ distinct primes $p_1, \\dots, p_n$ to the $n$ offsets $1, \\dots, n$, solve the pairwise-coprime CRT system $x \\equiv -i \\pmod{p_i^k}$, and lift $x > M$ so every $x + i$ strictly exceeds $p_i^k$.',
    steps: [
      {
        label: '1. Allocate Distinct Prime Powers',
        math: [
          'p_1 < p_2 < \\dots < p_n \\text{ distinct primes} \\implies \\gcd(p_i^k, p_j^k) = 1 \\; (i \\neq j)',
        ],
        note: 'Choose any $n$ distinct primes (for instance the first $n$ primes $2, 3, 5, \\dots, p_n$); their $k$-th powers share no prime factors and are pairwise coprime.',
        tag: 'thm-10.22-primes',
        chips: [{ text: 'n distinct primes pᵢ', tone: 'blue', tag: 'thm-10.22-primes' }],
      },
      {
        label: '2. Solve Simultaneous CRT Congruences',
        math: [
          'M := \\prod_{i=1}^n p_i^k, \\qquad x \\equiv -i \\pmod{p_i^k} \\; (1 \\le i \\le n) \\implies x \\equiv x_0 \\pmod{M} \\; (x_0 \\in \\{0, 1, \\dots, M - 1\\})',
        ],
        note: 'By the Chinese Remainder Theorem, there is a unique residue $x_0 \\in \\{0, 1, \\dots, M - 1\\}$ satisfying all $n$ congruences simultaneously, giving infinitely many solutions $x = x_0 + tM$ ($t \\ge 1$).',
        isKeyManipulation: true,
        tag: 'thm-10.22-crt',
        chips: [{ text: 'pᵢᵏ | (x + i) for all i', tone: 'green', tag: 'thm-10.22-crt' }],
      },
      {
        label: '3. Lift Above M to Guarantee Strict Compositeness',
        math: [
          't \\ge 1 \\implies x = x_0 + tM \\ge M \\implies x + i > M \\ge p_i^k \\ge 4 \\implies x + i \\text{ composite and } p_i^k \\mid (x + i)',
        ],
        note: 'Because $x_0 \\ge 0$, choosing $t \\ge 1$ ensures $x \\ge M$ and hence $x + i > M \\ge p_i^k \\ge 4$ for every $1 \\le i \\le n$ (and since $k \\ge 2$, every positive multiple of $p_i^k$ is already composite).',
        tag: 'thm-10.22-lift',
        chips: [{ text: 'Infinitely many x = x₀ + tM', tone: 'violet', tag: 'thm-10.22-lift' }],
      },
      {
        label: '4. Concrete Numerical Check (n = 3, k = 2)',
        math: [
          'x \\equiv -1 \\pmod{4}, \\; -2 \\pmod{9}, \\; -3 \\pmod{25} \\implies x \\equiv 547 \\pmod{900}',
          '548 = 2^2 \\cdot 137, \\qquad 549 = 3^2 \\cdot 61, \\qquad 550 = 5^2 \\cdot 22',
        ],
        note: 'For $n = 3$ and $k = 2$, taking $p_1 = 2, p_2 = 3, p_3 = 5$ produces the consecutive triple $(548, 549, 550)$, visibly divisible by $2^2$, $3^2$, and $5^2$ respectively.',
        tag: 'thm-10.22-ex',
        chips: [{ text: '548, 549, 550 verified', tone: 'gold', tag: 'thm-10.22-ex' }],
      },
    ],
    takeaway:
      'Whenever a construction asks for $n$ consecutive integers to satisfy $n$ independent divisibility conditions, assign disjoint prime pools to the offsets $x + 1, \\dots, x + n$ and solve the resulting CRT system.',
    pitfall:
      'Never reuse a prime $p$ across two offsets $x + i$ and $x + j$ in the CRT system, and do not assume $n! + 2, \\dots, n! + n$ gives prime $k$-th power divisibility: reusing $p$ breaks pairwise coprimality of the moduli, while $n! + j$ only ensures a factor $j$ rather than $p_j^k$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'motivates', target: '10/l3.2' },
      { kind: 'motivates', target: '10/l3.3' },
      { kind: 'motivates', target: '10/l3.5' },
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Factorization & Gauss',
    page: 364,
    statement:
      'For a nonzero polynomial $P(X) = a_n X^n + \\dots + a_0 \\in \\mathbb{Z}[X]$, its **content** is $c(P) := \\gcd(|a_0|, |a_1|, \\dots, |a_n|) \\in \\mathbb{Z}_{>0}$. We call $P$ **primitive** if $c(P) = 1$, and every nonzero $P \\in \\mathbb{Z}[X]$ factors uniquely as $P = c(P) P_0$ with $P_0$ primitive. A non-constant $P \\in \\mathbb{Q}[X]$ is **irreducible in $\\mathbb{Q}[X]$** if it cannot be written as $P = GH$ with $G, H \\in \\mathbb{Q}[X]$ of degrees $\\ge 1$. A nonzero non-unit $P \\in \\mathbb{Z}[X]$ is **irreducible in $\\mathbb{Z}[X]$** if $P = GH$ in $\\mathbb{Z}[X]$ implies $G = \\pm 1$ or $H = \\pm 1$.',
    keyIdea:
      'Every nonzero integer polynomial factors uniquely into its scalar content $c(P)$ times a primitive polynomial $P_0$; separating scalar factors clarifies why $2X + 2$ is irreducible in $\\mathbb{Q}[X]$ yet reducible in $\\mathbb{Z}[X]$.',
    steps: [
      {
        label: '1. Factor Out the Scalar Content c(P)',
        math: [
          'P(X) = c(P) P_0(X), \\qquad c(P) = \\gcd(|a_0|, \\dots, |a_n|), \\qquad c(P_0) = 1',
        ],
        note: 'Dividing all coefficients of $P$ by their positive GCD produces a primitive polynomial $P_0 \\in \\mathbb{Z}[X]$ whose coefficients share no common prime factor.',
        tag: 'def-10.13-cont',
        chips: [{ text: 'P = c(P)·P₀', tone: 'blue', tag: 'def-10.13-cont' }],
      },
      {
        label: '2. Extension to Rational Polynomials',
        math: [
          'G \\in \\mathbb{Q}[X] \\setminus \\{0\\} \\implies G(X) = c(G)\\, G_0(X), \\quad c(G) \\in \\mathbb{Q}_{>0},\\; G_0 \\in \\mathbb{Z}[X] \\text{ primitive}',
        ],
        note: 'Clearing denominators of $G \\in \\mathbb{Q}[X]$ and factoring out the numerator GCD gives a unique positive rational content $c(G) \\in \\mathbb{Q}_{>0}$ times a primitive integer polynomial $G_0$.',
        isKeyManipulation: true,
        tag: 'def-10.13-rat',
        chips: [{ text: 'Unique primitive shadow G₀', tone: 'green', tag: 'def-10.13-rat' }],
      },
      {
        label: '3. Subtle Contrast: ℚ[X] vs ℤ[X] Irreducibility',
        math: [
          '2X + 2 = 2(X + 1): \\text{ irreducible in } \\mathbb{Q}[X], \\quad \\text{reducible in } \\mathbb{Z}[X]',
        ],
        note: 'In $\\mathbb{Q}[X]$, $2$ is a unit so $2(X + 1)$ is trivial; in $\\mathbb{Z}[X]$, $2 \\neq \\pm 1$ is a non-unit. Gauss’s Lemma shows that for primitive polynomials, the two notions of irreducibility agree.',
        tag: 'def-10.13-diff',
        chips: [{ text: '2 is a unit in ℚ, not in ℤ', tone: 'gold', tag: 'def-10.13-diff' }],
      },
    ],
    takeaway:
      'Factor out the content $c(P)$ at the start to reduce to a primitive polynomial, where irreducibility over $\\mathbb{Q}[X]$ and over $\\mathbb{Z}[X]$ coincide by Gauss’s Lemma.',
    pitfall:
      'Never confuse irreducibility in $\\mathbb{Q}[X]$ with irreducibility in $\\mathbb{Z}[X]$ when $c(P) > 1$: $3X^2 + 3 = 3(X^2 + 1)$ is irreducible in $\\mathbb{Q}[X]$ (since $3$ is a unit in $\\mathbb{Q}$) yet reducible in $\\mathbb{Z}[X]$ because $3 \\neq \\pm 1$ is a non-unit factor.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Core Lemma',
    priority: 'essential',
    page: 364,
    statement:
      '(a) The product of two primitive polynomials in $\\mathbb{Z}[X]$ is primitive.\n(b) For any nonzero $A, B \\in \\mathbb{Z}[X]$, $c(AB) = c(A)c(B)$.\n(c) If $P \\in \\mathbb{Z}[X]$ factors as $P = GH$ in $\\mathbb{Q}[X]$, then there exist nonzero $\\alpha, \\beta \\in \\mathbb{Q}$ with $\\alpha\\beta = 1$ such that $\\alpha G, \\beta H \\in \\mathbb{Z}[X]$ and $P = (\\alpha G)(\\beta H)$ in $\\mathbb{Z}[X]$. Consequently, a primitive $P \\in \\mathbb{Z}[X]$ is irreducible in $\\mathbb{Q}[X]$ if and only if it is irreducible in $\\mathbb{Z}[X]$.',
    keyIdea:
      'If a prime $p$ divided every coefficient of the product of two primitive polynomials, picking the smallest indices $i_0, j_0$ with $p \\nmid a_{i_0}, b_{j_0}$ leaves $d_{i_0 + j_0} \\equiv a_{i_0} b_{j_0} \\not\\equiv 0 \\pmod{p}$, a contradiction.',
    steps: [
      {
        label: '1. Pick Minimal Non-Zero Indices mod p',
        math: [
          'A(X) = \\sum a_i X^i, \\; B(X) = \\sum b_j X^j \\text{ primitive}; \\quad p \\nmid a_{i_0},\\; p \\nmid b_{j_0} \\text{ minimal}',
        ],
        note: 'Suppose for contradiction some prime $p$ divides every coefficient of $D = AB$. Since $A$ and $B$ are primitive, each has a smallest index ($i_0$ and $j_0$) whose coefficient is not divisible by $p$.',
        tag: 'lem-10.14-min',
        chips: [{ text: 'Minimal i₀, j₀ with p ∤ coeff', tone: 'blue', tag: 'lem-10.14-min' }],
      },
      {
        label: '2. Isolate the Surviving Product Coefficient',
        math: [
          'd_{i_0 + j_0} = a_{i_0} b_{j_0} + \\sum_{\\substack{i + j = i_0 + j_0 \\\\ i < i_0}} a_i b_j + \\sum_{\\substack{i + j = i_0 + j_0 \\\\ j < j_0}} a_i b_j \\equiv a_{i_0} b_{j_0} \\not\\equiv 0 \\pmod{p}',
        ],
        note: 'Every other pair $(i, j)$ summing to $i_0 + j_0$ has either $i < i_0$ (so $p \\mid a_i$) or $j < j_0$ (so $p \\mid b_j$). Thus $d_{i_0 + j_0} \\equiv a_{i_0} b_{j_0} \\not\\equiv 0 \\pmod{p}$, contradicting $p \\mid d_{i_0 + j_0}$.',
        isKeyManipulation: true,
        tag: 'lem-10.14-surv',
        chips: [{ text: 'd(i₀+j₀) ≡ a(i₀)b(j₀) ≢ 0', tone: 'green', tag: 'lem-10.14-surv' }],
      },
      {
        label: '3. Multiplicativity of Content c(AB) = c(A)c(B)',
        math: [
          'A = c(A)A_0,\\; B = c(B)B_0 \\; (A_0, B_0 \\text{ primitive}) \\implies AB = c(A)c(B)\\,(A_0 B_0)',
          'c(AB) = c(A)c(B)\\,c(A_0 B_0) = c(A)c(B)',
        ],
        note: 'Write $A = c(A)A_0$ and $B = c(B)B_0$ with $A_0, B_0 \\in \\mathbb{Z}[X]$ primitive. Since $A_0 B_0$ is primitive by part (a), $c(A_0 B_0) = 1$, giving $c(AB) = c(A)c(B)$ immediately.',
        tag: 'lem-10.14-mult',
        chips: [{ text: 'c(AB) = c(A) c(B)', tone: 'violet', tag: 'lem-10.14-mult' }],
      },
      {
        label: '4. Transfer Rational Factorizations to ℤ[X]',
        math: [
          'G = \\frac{u_1}{v_1} G_0,\\; H = \\frac{u_2}{v_2} H_0,\\; P = c(P)P_0 \\; (G_0, H_0, P_0 \\text{ primitive},\\; u_i, v_i \\in \\mathbb{Z}_{>0})',
          'v_1 v_2\\, c(P)\\, P_0 = u_1 u_2\\, (G_0 H_0) \\implies \\frac{u_1 u_2}{v_1 v_2} = c(P) \\in \\mathbb{Z}_{>0}',
          '\\alpha := \\frac{u_2}{v_2},\\; \\beta := \\frac{v_2}{u_2} \\implies \\alpha\\beta = 1,\\quad \\alpha G = c(P)G_0 \\in \\mathbb{Z}[X],\\quad \\beta H = H_0 \\in \\mathbb{Z}[X]',
        ],
        note: 'For nonzero $P$, clear denominators and pull out positive contents to write $G = \\frac{u_1}{v_1} G_0$, $H = \\frac{u_2}{v_2} H_0$, and $P = c(P)P_0$ with $u_i, v_i \\in \\mathbb{Z}_{>0}$ and $G_0, H_0, P_0 \\in \\mathbb{Z}[X]$ primitive.\n\nBecause $G_0 H_0$ is primitive and all scalars are positive, taking contents forces $u_1 u_2/(v_1 v_2) = c(P) \\in \\mathbb{Z}_{>0}$. Set $\\alpha := u_2/v_2$ and $\\beta := v_2/u_2$ to get $\\alpha\\beta = 1$, $\\alpha G = c(P)G_0$, and $\\beta H = H_0$ in $\\mathbb{Z}[X]$.\n\nThus $P = (\\alpha G)(\\beta H)$ in $\\mathbb{Z}[X]$. If $P = 0$, assume by symmetry that $G = 0$, pick $\\beta \\in \\mathbb{Z}_{>0}$ clearing denominators of $H$, and set $\\alpha := 1/\\beta$.\n\nFinally, when $P$ is primitive, no factor in $\\mathbb{Z}[X]$ can be a constant other than $\\pm 1$, because any such constant would divide $c(P) = 1$. Hence irreducibility over $\\mathbb{Q}[X]$ and over $\\mathbb{Z}[X]$ coincide.',
        isKeyManipulation: true,
        tag: 'lem-10.14-transfer',
        chips: [{ text: 'ℚ[X] factor ⇒ ℤ[X] factor', tone: 'gold', tag: 'lem-10.14-transfer' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Reduction Modulo p in the Integral Domain 𝔽ₚ[X]',
        summary: 'Use the ring homomorphism ℤ[X] → 𝔽ₚ[X] to prove Part (a) in two lines without index chasing.',
        steps: [
          {
            label: '1. Interpret primitivity as nonzero reduction mod every prime p',
            whyMove: 'Translate the integer content condition $c(P) = 1$ into the ring homomorphism $\\mathbb{Z}[X] \\to \\mathbb{F}_p[X]$ so divisibility of all coefficients by $p$ becomes simply $\\overline{P} = 0$.',
            lines: [
              {
                math: '\\pi_p : \\mathbb{Z}[X] \\to \\mathbb{F}_p[X], \\qquad P(X) \\longmapsto \\overline{P}(X) \\; (\\text{coefficients reduced mod } p)',
                reason: 'Reducing every coefficient modulo a prime $p$ defines a ring homomorphism respecting polynomial addition and multiplication.',
              },
              {
                math: 'c(P) = 1 \\iff \\forall\\, p \\text{ prime},\\; p \\nmid c(P) \\iff \\forall\\, p \\text{ prime},\\; \\overline{P} \\neq 0 \\text{ in } \\mathbb{F}_p[X]',
                reason: 'A prime divides every coefficient of $P$ if and only if the reduced polynomial $\\overline{P}$ collapses to $0$ in $\\mathbb{F}_p[X]$.',
                highlight: true,
              },
            ],
            math: ['P \\in \\mathbb{Z}[X] \\text{ is primitive} \\iff \\overline{P} \\neq 0 \\text{ in } \\mathbb{F}_p[X] \\text{ for every prime } p'],
            note: 'A prime $p$ divides all coefficients of $P$ if and only if the reduced polynomial $\\overline{P} \\in \\mathbb{F}_p[X]$ is the zero polynomial.',
            tag: 'fp-prim',
            chips: [{ text: 'Primitive ⇔ P̄ ≠ 0 in 𝔽ₚ[X]', tone: 'blue', tag: 'fp-prim' }],
          },
          {
            label: '2. Invoke zero-divisor freedom of 𝔽ₚ[X]',
            whyMove: 'Multiply the nonzero reductions $\\overline{A}$ and $\\overline{B}$ inside $\\mathbb{F}_p[X]$, where the absence of zero divisors prevents their leading terms from canceling modulo $p$.',
            lines: [
              {
                math: '\\overline{A} \\neq 0,\\; \\overline{B} \\neq 0 \\text{ in } \\mathbb{F}_p[X] \\implies \\operatorname{lc}(\\overline{A}) \\not\\equiv 0,\\; \\operatorname{lc}(\\overline{B}) \\not\\equiv 0 \\pmod{p}',
                reason: 'Each nonzero reduced polynomial has a well-defined leading coefficient in the field $\\mathbb{F}_p^\\times$.',
              },
              {
                math: '\\operatorname{lc}(\\overline{A}\\,\\overline{B}) = \\operatorname{lc}(\\overline{A})\\operatorname{lc}(\\overline{B}) \\neq 0 \\text{ in } \\mathbb{F}_p \\implies \\overline{AB} = \\overline{A}\\,\\overline{B} \\neq 0 \\text{ in } \\mathbb{F}_p[X]',
                reason: 'Because $\\mathbb{F}_p$ is a field with no zero divisors, the product $\\overline{AB}$ remains nonzero in $\\mathbb{F}_p[X]$.',
                highlight: true,
              },
            ],
            math: ['\\overline{A} \\neq 0,\\; \\overline{B} \\neq 0 \\text{ in } \\mathbb{F}_p[X] \\implies \\overline{AB} = \\overline{A}\\,\\overline{B} \\neq 0 \\text{ in } \\mathbb{F}_p[X]'],
            note: 'Because $\\mathbb{F}_p$ is a field, $\\mathbb{F}_p[X]$ is an integral domain: the product of two nonzero polynomials has nonzero leading coefficient $\\operatorname{lc}(\\overline{A})\\operatorname{lc}(\\overline{B}) \\neq 0$.',
            isKeyManipulation: true,
            tag: 'fp-dom',
            chips: [{ text: '𝔽ₚ[X] has no zero divisors', tone: 'green', tag: 'fp-dom' }],
          },
          {
            label: '3. Conclude AB is primitive',
            whyMove: 'Combine Step 1 and Step 2 across all primes $p$: since $\\overline{AB} \\neq 0$ modulo every prime, no prime can divide the content of $AB$.',
            lines: [
              {
                math: '\\forall\\, p \\text{ prime},\\; \\overline{AB} \\neq 0 \\text{ in } \\mathbb{F}_p[X] \\implies \\forall\\, p \\text{ prime},\\; p \\nmid c(AB)',
                reason: 'Not a single prime divides every coefficient of $AB$, eliminating every possible prime divisor of $c(AB)$.',
              },
              {
                math: 'c(AB) \\in \\mathbb{Z}_{>0} \\text{ has no prime divisors} \\implies c(AB) = 1 \\implies AB \\text{ is primitive}',
                reason: 'The only positive integer with no prime factors is $1$, closing Gauss’s Lemma Part (a) without tracking indices.',
                highlight: true,
              },
            ],
            math: ['\\forall\\, p \\text{ prime},\\; \\overline{AB} \\neq 0 \\implies c(AB) = 1'],
            note: 'No prime $p$ divides every coefficient of $AB$, so $AB$ is primitive, turning Part (a) into a direct consequence of $\\mathbb{F}_p[X]$ having no zero divisors.',
            tag: 'fp-done',
            chips: [{ text: 'c(AB) = 1 directly', tone: 'gold', tag: 'fp-done' }],
          },
        ],
      },
    ],
    takeaway:
      'To prove $P \\in \\mathbb{Z}[X]$ is irreducible over $\\mathbb{Q}$, it suffices to rule out nontrivial factorizations in $\\mathbb{Z}[X]$; rational denominators need never be chased.',
    pitfall:
      'Do not omit the primitivity hypothesis when equating irreducibility in $\\mathbb{Q}[X]$ and $\\mathbb{Z}[X]$: $2X + 2 = 2(X + 1)$ is irreducible in $\\mathbb{Q}[X]$ (as $2$ is a unit in $\\mathbb{Q}$) yet reducible in $\\mathbb{Z}[X]$.',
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
      'Transfer a hypothetical factorization $P = BC$ to $\\mathbb{Z}[X]$ via Gauss’s Lemma: since $p \\parallel a_0 = b_0 c_0$, $p$ divides exactly one of $b_0, c_0$; locating the first coefficient $b_k$ of $B$ not divisible by $p$ forces $p \\nmid a_k$ for some $k \\le \\deg B < n$, contradiction.',
    whyItWorks:
      'Reducing $P(X)$ modulo $p$ deletes every lower-degree term and leaves $\\overline{P}(X) = \\overline{a_n} X^n$ in the unique factorization domain $\\mathbb{F}_p[X]$.\n\nAny nontrivial factorization $P = BC$ forces both $\\overline{B}$ and $\\overline{C}$ to be positive powers of $X$. Then $p$ divides both $b_0$ and $c_0$, giving $p^2 \\mid a_0$ against condition (3).',
    steps: [
      {
        label: '1. Lift Rational Factorization to ℤ[X]',
        whyMove: 'Invoke Gauss’s Lemma first to replace any hypothetical nontrivial factorization of $P$ in $\\mathbb{Q}[X]$ by an integer factorization $P = BC$ in $\\mathbb{Z}[X]$ with positive degrees, so $p$-divisibility applies directly to factor coefficients.',
        lines: [
          {
            math: 'P(X) = B_0(X)C_0(X) \\text{ in } \\mathbb{Q}[X] \\; (\\deg B_0, \\deg C_0 \\ge 1) \\xRightarrow{\\text{Lem 10.14}} P(X) = B(X)C(X) \\text{ in } \\mathbb{Z}[X]',
            reason: 'Gauss’s Lemma clears rational denominators without altering degrees, giving $\\deg B + \\deg C = n$ with $1 \\le \\deg B, \\deg C < n$.',
            highlight: true,
          },
          {
            math: 'B(X) = b_0 + b_1 X + \\dots + b_{\\deg B} X^{\\deg B},\\qquad C(X) = c_0 + c_1 X + \\dots + c_{\\deg C} X^{\\deg C} \\in \\mathbb{Z}[X]',
            reason: 'Expanding $P = BC$ expresses each coefficient $a_k$ of $P$ as the integer convolution $b_k c_0 + b_{k-1} c_1 + \\dots + b_0 c_k$.',
          },
        ],
        math: [
          'P(X) = B(X)C(X) \\in \\mathbb{Z}[X], \\qquad 1 \\le \\deg B, \\deg C < n',
        ],
        note: 'By Gauss’s Lemma (Lem 10.14), any nontrivial factorization of $P$ in $\\mathbb{Q}[X]$ gives a factorization $P = BC$ in $\\mathbb{Z}[X]$ with $\\deg B + \\deg C = n$ and $1 \\le \\deg B, \\deg C < n$.\n\nGeometrically, the three Eisenstein conditions place the $p$-adic Newton polygon on the single segment from $(0, 1)$ to $(n, 0)$, which contains no interior lattice points.',
        tag: 'poly',
        chips: [
          { text: 'Lift $P = BC$ to $\\mathbb{Z}[X]$, $\\deg B, \\deg C \\ge 1$', tone: 'blue', tag: 'poly' },
          { text: 'Newton hull $(0, 1) \\to (n, 0)$', tone: 'gold', tag: 'hull' },
        ],
      },
      {
        label: '2. Split the Constant Term a₀ = b₀ c₀',
        whyMove: 'Examine the constant term equation $a_0 = b_0 c_0$ modulo $p$ and $p^2$: since $p \\parallel a_0$, Euclid’s Lemma forces $p$ into one constant term while strictly excluding it from the other.',
        lines: [
          {
            math: 'p \\mid a_0 = b_0 c_0 \\implies p \\mid b_0 \\;\\lor\\; p \\mid c_0; \\qquad p^2 \\nmid a_0 = b_0 c_0 \\implies \\neg(p \\mid b_0 \\;\\land\\; p \\mid c_0)',
            reason: 'Condition (2) puts at least one factor of $p$ into $b_0 c_0$, while condition (3) forbids $p$ from dividing both $b_0$ and $c_0$.',
          },
          {
            math: '\\text{WLOG (swapping } B, C \\text{ if needed):} \\qquad p \\mid b_0 \\quad\\text{and}\\quad p \\nmid c_0',
            reason: 'By symmetry between $B$ and $C$, we assign the sole factor of $p$ to $b_0$, leaving $c_0$ coprime to $p$.',
            highlight: true,
          },
        ],
        math: [
          'p \\mid a_0 = b_0 c_0 \\quad \\text{and} \\quad p^2 \\nmid a_0 \\implies \\text{WLOG } p \\mid b_0 \\text{ and } p \\nmid c_0',
        ],
        note: 'Condition (2) gives $p \\mid b_0 c_0$, while condition (3) prevents $p$ from dividing both $b_0$ and $c_0$; swapping $B$ and $C$ if necessary, we may take $p \\mid b_0$ and $p \\nmid c_0$.',
        isKeyManipulation: true,
        tag: 'split',
        chips: [{ text: '$p \\mid b_0$ and $p \\nmid c_0$', tone: 'violet', tag: 'split' }],
      },
      {
        label: '3. Find the Minimal Index k with p ∤ bₖ',
        whyMove: 'Contrast $p \\mid b_0$ with the leading term $p \\nmid b_{\\deg B}$: because not all coefficients of $B$ are divisible by $p$, Well-Ordering picks a smallest index $k \\le \\deg B < n$ where $p \\nmid b_k$.',
        lines: [
          {
            math: 'p \\nmid a_n = b_{\\deg B} c_{\\deg C} \\implies p \\nmid b_{\\deg B}',
            reason: 'Condition (1) prevents $p$ from dividing the leading coefficient $b_{\\deg B}$ of $B$, so at least one coefficient of $B$ escapes divisibility by $p$.',
          },
          {
            math: 'k := \\min\\{k\' \\ge 1 : p \\nmid b_{k\'}\\} \\implies 1 \\le k \\le \\deg B < n, \\qquad p \\mid b_0, b_1, \\dots, b_{k-1}, \\quad p \\nmid b_k',
            reason: 'Because $\\deg B < n$, this first non-multiple index $k$ lies strictly below $n$, placing $a_k$ inside the range of condition (2).',
            highlight: true,
          },
        ],
        math: [
          'p \\nmid a_n = b_{\\deg B} c_{\\deg C} \\implies p \\nmid b_{\\deg B} \\implies \\exists\\text{ minimal } k \\in \\{1, \\dots, \\deg B\\} \\text{ with } p \\nmid b_k',
        ],
        note: 'Because $p \\nmid b_{\\deg B}$, not all coefficients of $B$ are multiples of $p$; since $p \\mid b_0$, the smallest index with $p \\nmid b_k$ satisfies $1 \\le k \\le \\deg B < n$.',
        tag: 'minimal',
        chips: [{ text: 'Minimal $k \\le \\deg B < n$ with $p \\nmid b_k$', tone: 'gold', tag: 'minimal' }],
      },
      {
        label: '4. Coefficient aₖ Contradicts Condition (2)',
        whyMove: 'Reduce the convolution formula for $a_k$ modulo $p$: minimality of $k$ zeroes out every earlier term $b_{k-1} c_1, \\dots, b_0 c_k$, leaving the single nonzero product $b_k c_0 \\not\\equiv 0 \\pmod{p}$ against condition (2).',
        lines: [
          {
            math: 'a_k = b_k c_0 + b_{k-1} c_1 + \\dots + b_0 c_k \\equiv b_k c_0 + 0 + \\dots + 0 = b_k c_0 \\pmod{p}',
            reason: 'Padding $c_j := 0$ for $j > \\deg C$, every earlier coefficient $b_0, \\dots, b_{k-1}$ is divisible by $p$, collapsing the sum modulo $p$ to $b_k c_0$.',
          },
          {
            math: 'p \\nmid b_k \\;\\land\\; p \\nmid c_0 \\implies p \\nmid b_k c_0 \\implies p \\nmid a_k \\quad (k < n) \\;\\; (\\bot \\text{ against condition (2)})',
            reason: 'Condition (2) demands $p \\mid a_k$ for all $k < n$, so no nontrivial factorization exists and $P$ is irreducible over $\\mathbb{Q}$ (and in $\\mathbb{Z}[X]$ when $P$ is primitive by Lem 10.14).',
            highlight: true,
          },
        ],
        math: [
          'a_k = b_k c_0 + b_{k-1} c_1 + \\dots + b_0 c_k \\equiv b_k c_0 \\not\\equiv 0 \\pmod{p} \\quad (\\bot)',
        ],
        note: 'Padding higher coefficients of $C$ by $0$ above $\\deg C$, every term after $b_k c_0$ carries a factor from $b_0, \\dots, b_{k-1}$ divisible by $p$, while $p \\nmid b_k$ and $p \\nmid c_0$ force $p \\nmid a_k$ with $k < n$, contradicting condition (2) and proving irreducibility over $\\mathbb{Q}$.',
        isKeyManipulation: true,
        tag: 'verdict',
        chips: [{ text: '$a_k \\equiv b_k c_0 \\not\\equiv 0 \\pmod{p}$ ($\\bot$)', tone: 'green', tag: 'verdict' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Reduction Modulo p to aₙ Xⁿ in 𝔽ₚ[X]',
        summary: 'Reduce P = GH modulo p in the UFD 𝔽ₚ[X]: unique factorization forces both Ḡ and H̄ to be monomials divisible by X.',
        steps: [
          {
            label: '1. Reduce P = GH modulo p in 𝔽ₚ[X]',
            whyMove: 'Reducing $P = GH$ modulo $p$ moves the factorization into the polynomial ring $\\mathbb{F}_p[X]$, where conditions (1) and (2) collapse $P$ to the single monomial $\\overline{a_n} X^n$ and expose unique factorization directly.',
            lines: [
              {
                math: 'P = GH \\text{ in } \\mathbb{Z}[X] \\; (\\deg G, \\deg H \\ge 1) \\implies \\overline{P}(X) = \\overline{a_n} X^n = \\overline{G}(X)\\,\\overline{H}(X) \\text{ in } \\mathbb{F}_p[X]',
                reason: 'Condition (2) sends $a_0, \\dots, a_{n-1}$ to $0 \\pmod{p}$, while condition (1) keeps $\\overline{a_n} \\neq 0$ in $\\mathbb{F}_p$.',
              },
              {
                math: '\\deg \\overline{G} + \\deg \\overline{H} = \\deg \\overline{P} = n = \\deg G + \\deg H \\;\\land\\; \\deg \\overline{G} \\le \\deg G,\\; \\deg \\overline{H} \\le \\deg H \\implies \\deg \\overline{G} = \\deg G \\ge 1,\\; \\deg \\overline{H} = \\deg H \\ge 1',
                reason: 'Neither factor can drop degree modulo $p$, so both $\\overline{G}$ and $\\overline{H}$ retain positive degrees in $\\mathbb{F}_p[X]$.',
                highlight: true,
              },
            ],
            math: ['\\overline{P}(X) = \\overline{a_n} X^n = \\overline{G}(X)\\,\\overline{H}(X) \\quad \\text{in } \\mathbb{F}_p[X] \\quad (\\overline{a_n} \\neq 0)'],
            note: 'Conditions (1) and (2) remove every lower-degree term modulo $p$ while keeping $\\overline{a_n} \\neq 0$, so $\\deg \\overline{P} = n = \\deg \\overline{G} + \\deg \\overline{H}$ forces $\\deg \\overline{G} = \\deg G \\ge 1$ and $\\deg \\overline{H} = \\deg H \\ge 1$.',
            isKeyManipulation: true,
            tag: 'eis-fp1',
            chips: [{ text: 'P̄(X) = aₙ Xⁿ in 𝔽ₚ[X]', tone: 'blue', tag: 'eis-fp1' }],
          },
          {
            label: '2. Unique factorization in 𝔽ₚ[X] forces X | Ḡ and X | H̄',
            whyMove: 'Use unique factorization in the field polynomial ring $\\mathbb{F}_p[X]$: because $X$ is irreducible, every factor of $\\overline{a_n} X^n$ must be a scalar multiple of a pure power of $X$.',
            lines: [
              {
                math: '\\overline{G}(X)\\,\\overline{H}(X) = \\overline{a_n} X^n \\text{ in the UFD } \\mathbb{F}_p[X] \\implies \\overline{G}(X) = \\operatorname{lc}(\\overline{G}) X^{\\deg G}, \\quad \\overline{H}(X) = \\operatorname{lc}(\\overline{H}) X^{\\deg H}',
                reason: 'Since $\\mathbb{F}_p[X]$ has unique factorization into irreducibles, no irreducible polynomial other than $X$ can divide $\\overline{G}$ or $\\overline{H}$.',
                highlight: true,
              },
              {
                math: '\\deg G \\ge 1 \\;\\land\\; \\deg H \\ge 1 \\implies X \\mid \\overline{G}(X) \\quad\\text{and}\\quad X \\mid \\overline{H}(X) \\text{ in } \\mathbb{F}_p[X]',
                reason: 'Positive degrees ensure that both $\\overline{G}$ and $\\overline{H}$ carry at least one factor of $X$, forcing both constant terms to vanish mod $p$.',
              },
            ],
            math: ['\\overline{G}(X) = \\operatorname{lc}(\\overline{G}) X^{\\deg G}, \\qquad \\overline{H}(X) = \\operatorname{lc}(\\overline{H}) X^{\\deg H} \\qquad (\\deg G, \\deg H \\ge 1)'],
            note: 'Because $\\mathbb{F}_p[X]$ is a UFD and $X$ is irreducible, the only divisors of $\\overline{a_n} X^n$ up to nonzero scalars in $\\mathbb{F}_p$ are powers of $X$.',
            isKeyManipulation: true,
            tag: 'eis-fp2',
            chips: [{ text: 'Ḡ, H̄ are pure powers of X', tone: 'green', tag: 'eis-fp2' }],
          },
          {
            label: '3. Constant terms contradict p² ∤ a₀',
            whyMove: 'Read off the constant terms $\\overline{G}(0) = \\overline{H}(0) = 0$ in $\\mathbb{F}_p$ and multiply them back in $\\mathbb{Z}$ to produce $p^2 \\mid a_0$, directly violating condition (3).',
            lines: [
              {
                math: '\\overline{G}(0) = 0, \\quad \\overline{H}(0) = 0 \\text{ in } \\mathbb{F}_p \\implies p \\mid G(0) \\quad\\text{and}\\quad p \\mid H(0)',
                reason: 'Vanishing of the reduced constant terms modulo $p$ means $p$ divides both integer constant terms $G(0)$ and $H(0)$.',
              },
              {
                math: 'p \\mid G(0) \\;\\land\\; p \\mid H(0) \\implies p^2 \\mid G(0)H(0) = P(0) = a_0 \\qquad (\\bot \\text{ against condition (3): } p^2 \\nmid a_0)',
                reason: 'Multiplying the two divisibilities violates $p^2 \\nmid a_0$, finishing Eisenstein’s Criterion in three steps over $\\mathbb{F}_p[X]$.',
                highlight: true,
              },
            ],
            math: ['\\deg G, \\deg H \\ge 1 \\implies \\overline{G}(0) = \\overline{H}(0) = 0 \\implies p \\mid G(0) \\text{ and } p \\mid H(0) \\implies p^2 \\mid G(0)H(0) = a_0 \\; (\\bot)'],
            note: 'Since $\\deg G, \\deg H \\ge 1$, both $\\overline{G}(X)$ and $\\overline{H}(X)$ have zero constant term in $\\mathbb{F}_p[X]$, forcing $p \\mid G(0)$ and $p \\mid H(0)$, and thus $p^2 \\mid G(0)H(0) = a_0$, contradicting condition (3).',
            tag: 'eis-fp3',
            chips: [{ text: 'p² | G(0)H(0) = a₀ (⊥)', tone: 'red', tag: 'eis-fp3' }],
          },
        ],
      },
    ],
    takeaway:
      'When Eisenstein does not apply directly, test a linear shift $P(X + c)$ (especially $c = \\pm 1$) or reciprocal reversal $X^n P(1/X)$, since both preserve irreducibility over $\\mathbb{Q}[X]$.',
    pitfall:
      'All three conditions must be checked: $X^2 + 4X + 4 = (X + 2)^2$ fails only $2^2 \\nmid a_0$, while $2X^2 + 4X + 2 = 2(X + 1)^2$ fails only $2 \\nmid a_2$ (and is reducible in both $\\mathbb{Q}[X]$ and $\\mathbb{Z}[X]$).',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 366,
    statement:
      'For every prime $p$, the $p$-th cyclotomic polynomial $\\Phi_p(X) := \\frac{X^p - 1}{X - 1} = X^{p-1} + X^{p-2} + \\dots + X + 1$ is **irreducible in $\\mathbb{Q}[X]$** (and in $\\mathbb{Z}[X]$).',
    keyIdea:
      'Shifting $X \\mapsto X + 1$ converts the all-ones polynomial into the binomial sum $\\sum_{k=1}^p \\binom{p}{k} X^{k-1}$, to which Eisenstein’s Criterion applies directly at the prime $p$.',
    steps: [
      {
        label: '1. Shift Invariance of Irreducibility',
        math: [
          '\\Phi_p(X) = G(X)H(X) \\iff \\Phi_p(X + 1) = G(X + 1)H(X + 1)',
        ],
        note: 'The substitution $X \\mapsto X + 1$ is a ring automorphism of $\\mathbb{Q}[X]$ preserving degrees, so $\\Phi_p(X)$ is irreducible over $\\mathbb{Q}$ if and only if $\\Phi_p(X + 1)$ is.',
        tag: 'thm-10.16-shift',
        chips: [{ text: 'Shift X ↦ X + 1', tone: 'blue', tag: 'thm-10.16-shift' }],
      },
      {
        label: '2. Binomial Expansion of Φₚ(X + 1)',
        math: [
          '\\Phi_p(X + 1) = \\frac{(X + 1)^p - 1}{X} = \\sum_{k=1}^{p} \\binom{p}{k} X^{k-1} = X^{p-1} + \\binom{p}{p-1}X^{p-2} + \\dots + \\binom{p}{2}X + p',
        ],
        note: 'Subtracting $1$ cancels the constant term of $(X + 1)^p$, and dividing through by $X$ shifts every exponent down by $1$, leaving constant term $\\binom{p}{1} = p$.',
        isKeyManipulation: true,
        tag: 'thm-10.16-bin',
        chips: [{ text: 'Constant term = p', tone: 'violet', tag: 'thm-10.16-bin' }],
      },
      {
        label: '3. Verify All Three Eisenstein Conditions at p',
        math: [
          'p \\nmid 1, \\qquad p \\mid \\binom{p}{k} \\; (1 \\le k \\le p - 1), \\qquad p^2 \\nmid p',
        ],
        note: 'The leading coefficient is $1$, and $p^2 \\nmid p$ holds for the constant term. For every $1 \\le k \\le p - 1$, prime $p$ divides the numerator $p!$ of $\\binom{p}{k}$ while dividing neither $k!$ nor $(p - k)!$, forcing $p \\mid \\binom{p}{k}$.',
        isKeyManipulation: true,
        tag: 'thm-10.16-eis',
        chips: [
          { text: 'Eisenstein at p', tone: 'green', tag: 'thm-10.16-eis' },
          { text: 'Φₚ(X) irreducible', tone: 'gold', tag: 'thm-10.16-eis' },
        ],
      },
    ],
    takeaway:
      'The $X = Y + 1$ shift is the canonical model for shifted Eisenstein proofs and establishes that the minimal polynomial of $\\zeta_p = e^{2\\pi i / p}$ has degree $p - 1$.',
    pitfall:
      'The expression $\\Phi_n(X) = (X^n - 1)/(X - 1)$ holds only when $n = p$ is prime. For composite $n$, $(X^n - 1)/(X - 1)$ is reducible because it splits into proper cyclotomic factors $\\Phi_d(X)$ ($1 < d \\mid n$): for example, $(X^4 - 1)/(X - 1) = (X + 1)(X^2 + 1) = \\Phi_2(X)\\Phi_4(X)$.',
    relations: [
      { kind: 'requires', target: '10/thm-10.15' },
      { kind: 'motivates', target: '10/thm-10.18' },
      { kind: 'motivates', target: '10/we-10.28' },
    ],
  },
  {
    id: 'thm-10.24',
    chapter: 10,
    badge: 'Thm 10.24',
    title: 'Exact Splitting, Indicator Polynomials in 𝔽ₚ[X] & Residue-Exponent Divisibility',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'MONT §5.9 Thm 5.9.5, §9.4 Ex 9.4.11 & Lem 1.12.1',
    priority: 'essential',
    statement:
      'Let $p$ be a prime.\n(a) **Exact Splitting Criterion:** A nonzero polynomial $f \\in \\mathbb{F}_p[X]$ has $\\deg f$ pairwise distinct roots in $\\mathbb{F}_p$ if and only if $f(X) \\mid (X^p - X)$ in $\\mathbb{F}_p[X]$.\n(b) **Indicator Basis in $\\mathbb{F}_p[X]$:** For each $a \\in \\mathbb{F}_p$, $\\varepsilon_a(X) := 1 - (X - a)^{p-1}$ equals $1$ at $X = a$ and $0$ on $\\mathbb{F}_p \\setminus \\{a\\}$. Hence every function $h : \\mathbb{F}_p \\to \\mathbb{F}_p$ is represented uniquely by a polynomial of degree $\\le p - 1$, namely $H(X) = \\sum_{a \\in \\mathbb{F}_p} h(a)\\,\\varepsilon_a(X)$.\n(c) **Residue-Exponent Divisibility:** For nonnegative integers $a_0, \\dots, a_{p-1}$, $\\Phi_p(X) \\mid \\sum_{i=0}^{p-1} X^{a_i}$ in $\\mathbb{Z}[X]$ if and only if $\\{a_0, \\dots, a_{p-1}\\}$ is a complete residue system modulo $p$.',
    keyIdea:
      'Three consequences follow from $X^p - X = \\prod_{a \\in \\mathbb{F}_p}(X - a)$ and $\\Phi_p(X) \\mid (X^p - 1)$. Exact splitting is simply divisibility into the square-free product $X^p - X$, and Fermat’s Little Theorem turns $1 - (X - a)^{p-1}$ into a Kronecker delta basis.\n\nFinally, reducing exponents modulo $p$ compresses $\\sum X^{a_i} \\bmod \\Phi_p(X)$ into a polynomial of degree at most $p - 1$ that must be a multiple of $\\Phi_p$.',
    whyItWorks:
      'Over $\\mathbb{F}_p$, the single polynomial $X^p - X$ holds every field element as a simple root. That turns root-splitting over $\\mathbb{F}_p$ into the algebraic divisibility condition $f \\mid (X^p - X)$ without ever computing a root.\n\nSimilarly, because $\\Phi_p(X) = 1 + X + \\dots + X^{p-1}$ is monic of degree $p - 1$, a sum of $p$ monomials $X^{a_i}$ can be a multiple of $\\Phi_p$ only if every residue $0, 1, \\dots, p - 1$ appears with multiplicity $1$.',
    steps: [
      {
        label: '1. Exact Splitting Criterion via Root Counting on Xᵖ − X',
        math: [
          'X^p - X = \\prod_{a \\in \\mathbb{F}_p}(X - a) \\text{ in } \\mathbb{F}_p[X]',
          'f \\mid (X^p - X) \\implies X^p - X = f f_1 \\implies p = \\#\\text{roots}(f f_1) \\le \\#\\text{roots}(f) + \\#\\text{roots}(f_1) \\le \\deg f + \\deg f_1 = p',
        ],
        note: 'If $f$ has $\\deg f$ distinct roots $a_1, \\dots, a_{\\deg f} \\in \\mathbb{F}_p$, then $f = \\operatorname{lc}(f)\\prod_{i=1}^{\\deg f}(X - a_i)$ divides $\\prod_{a \\in \\mathbb{F}_p}(X - a) = X^p - X$.\n\nConversely, if $X^p - X = f f_1$, Theorem 10.7 caps the root counts of $f$ and $f_1$ at $\\deg f$ and $\\deg f_1$. Because their union covers all $p$ elements of $\\mathbb{F}_p$, equality holds and $\\#\\text{roots}(f) = \\deg f$.',
        isKeyManipulation: true,
        tag: 'thm-10.24-split',
        chips: [{ text: 'deg f distinct roots ⇔ f | (Xᵖ − X)', tone: 'blue', tag: 'thm-10.24-split' }],
      },
      {
        label: '2. Indicator Basis εₐ(X) = 1 − (X − a)ᵖ⁻¹ and Unique Interpolation',
        math: [
          '\\varepsilon_a(a) = 1 - 0^{p-1} = 1, \\qquad a_0 \\neq a \\implies (a_0 - a)^{p-1} = 1 \\implies \\varepsilon_a(a_0) = 0',
          'H(X) := \\sum_{a \\in \\mathbb{F}_p} h(a)\\,\\varepsilon_a(X) \\implies \\deg H \\le p - 1 \\text{ and } H(a_0) = h(a_0) \\; (\\forall\\, a_0 \\in \\mathbb{F}_p)',
        ],
        note: 'By Fermat’s Little Theorem, $(a_0 - a)^{p-1} = 1$ for every $a_0 \\neq a$ in $\\mathbb{F}_p$, making $\\varepsilon_a$ an exact point indicator of degree $p - 1$.\n\nThis matches the Lagrange basis polynomial from Theorem 10.10 because $\\prod_{a_1 \\neq a}(a - a_1) = (p - 1)! \\equiv -1 \\pmod{p}$, and uniqueness of $H$ with $\\deg H \\le p - 1$ follows from Theorem 10.8(c).',
        isKeyManipulation: true,
        tag: 'thm-10.24-ind',
        chips: [{ text: 'εₐ(X) = 1 − (X − a)ᵖ⁻¹', tone: 'green', tag: 'thm-10.24-ind' }],
      },
      {
        label: '3. Reduce Exponents Modulo p Against Xᵖ − 1 and Φₚ(X)',
        math: [
          'a_i = p q_i + r_i \\; (q_i \\ge 0,\\; 0 \\le r_i \\le p - 1) \\implies X^{a_i} - X^{r_i} = X^{r_i}(X^{p q_i} - 1) \\equiv 0 \\pmod{\\Phi_p(X)}',
          '\\sum_{i=0}^{p-1} X^{a_i} \\equiv \\sum_{i=0}^{p-1} X^{r_i} \\pmod{\\Phi_p(X)}, \\qquad \\deg\\!\\left(\\sum_{i=0}^{p-1} X^{r_i}\\right) \\le p - 1 = \\deg \\Phi_p',
        ],
        note: 'Write $a_i = p q_i + r_i$ with $q_i \\ge 0$ and $0 \\le r_i \\le p - 1$. Because $\\Phi_p(X) \\mid (X^p - 1)$ and $(X^p - 1) \\mid (X^{p q_i} - 1)$ in $\\mathbb{Z}[X]$, reducing every exponent $a_i$ to $r_i$ leaves the residue class modulo $\\Phi_p(X)$ unchanged, giving a polynomial in $\\mathbb{Z}[X]$ of degree $\\le p - 1$ evaluating to $p$ at $X = 1$.',
        tag: 'thm-10.24-red',
        chips: [{ text: 'Reduce exponents aᵢ mod p', tone: 'violet', tag: 'thm-10.24-red' }],
      },
      {
        label: '4. Constant-Multiple Lock Forces a Complete Residue System',
        math: [
          '\\Phi_p(X) \\mid \\sum_{i=0}^{p-1} X^{r_i} \\iff \\frac{1}{\\Phi_p(X)}\\sum_{i=0}^{p-1} X^{r_i} \\in \\mathbb{Z} \\xrightarrow{X = 1} \\frac{p}{\\Phi_p(1)} = 1',
          '\\sum_{i=0}^{p-1} X^{r_i} = \\Phi_p(X) = 1 + X + \\dots + X^{p-1} \\iff \\{a_0, \\dots, a_{p-1}\\} \\text{ is a CRS mod } p',
        ],
        note: 'Since $\\Phi_p$ is monic of degree $p - 1$, it divides the degree-$\\le (p - 1)$ reduced sum in $\\mathbb{Z}[X]$ if and only if the quotient is an integer constant. Evaluating at $X = 1$ pins that constant to $p / \\Phi_p(1) = 1$, forcing every residue modulo $p$ to appear once.\n\nBy the irreducibility of $\\Phi_p$ in Theorem 10.16, this divisibility is also equivalent to $\\sum_{i=0}^{p-1} \\zeta_p^{a_i} = 0$.',
        isKeyManipulation: true,
        tag: 'thm-10.24-crs',
        chips: [{ text: 'Φₚ | ∑Xᵃⁱ ⇔ {aᵢ} is CRS mod p', tone: 'gold', tag: 'thm-10.24-crs' }],
      },
    ],
    takeaway:
      'Use $f \\mid (X^p - X)$ to test exact splitting over $\\mathbb{F}_p$ algebraically, such as $X^d - 1 \\mid X^p - X$ when $d \\mid (p - 1)$, and use $1 - (X - a)^{p-1}$ to build finite-field indicators as in Chevalley–Warning.\n\nLikewise, $\\Phi_p(X) \\mid \\sum_{i=0}^{p-1} X^{a_i}$ turns vanishing prime root-of-unity sums directly into complete residue systems.',
    pitfall:
      'First, $f(X) \\mid (X^p - X)$ requires distinct roots in $\\mathbb{F}_p$. A polynomial with repeated roots like $(X - 1)^2$ splits over $\\mathbb{F}_p$ yet does not divide $X^p - X$.\n\nSecond, for composite $n$, $\\Phi_n(X) \\mid \\sum_{i=0}^{n-1} X^{a_i}$ does not force $\\{a_i\\}$ to be a complete residue system modulo $n$. At $n = 6$, $\\Phi_6(X) = X^2 - X + 1$ divides $2 + 2X^2 + 2X^4$ even though $\\{0, 2, 4, 0, 2, 4\\}$ misses every odd residue.',
    relations: [
      { kind: 'requires', target: '10/thm-10.7' },
      { kind: 'requires', target: '10/thm-10.8' },
      { kind: 'requires', target: '5/lem-5.14' },
      { kind: 'requires', target: '10/thm-10.16' },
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Algebraic Numbers',
    priority: 'essential',
    page: 367,
    statement:
      '(a) A complex number $\\alpha \\in \\mathbb{C}$ is **algebraic (over $\\mathbb{Q}$)** if there exists a nonzero polynomial $P \\in \\mathbb{Q}[X]$ with $P(\\alpha) = 0$; otherwise $\\alpha$ is **transcendental** (e.g. $e, \\pi$). The set of all algebraic numbers is denoted $\\overline{\\mathbb{Q}}$.\n(b) The **minimal polynomial** $m_\\alpha(X) \\in \\mathbb{Q}[X]$ of an algebraic number $\\alpha$ is the unique monic polynomial of minimal degree in $\\mathbb{Q}[X]$ satisfying $m_\\alpha(\\alpha) = 0$; its degree $\\deg m_\\alpha$ is the **degree of $\\alpha$**.\n(c) A number $\\alpha \\in \\mathbb{C}$ is an **algebraic integer** if it is a root of some **monic** polynomial $P \\in \\mathbb{Z}[X]$. The set of all algebraic integers is denoted $\\overline{\\mathbb{Z}}$.',
    keyIdea:
      'Algebraic numbers are roots of nonzero polynomials in $\\mathbb{Z}[X]$; algebraic integers are the strictly smaller subset admitting a monic polynomial in $\\mathbb{Z}[X]$.',
    steps: [
      {
        label: '1. Clearing Denominators Shows ℚ[X] ⇔ ℤ[X] for Algebraic Numbers',
        math: [
          '\\alpha \\in \\overline{\\mathbb{Q}} \\iff \\exists\\, P \\in \\mathbb{Z}[X] \\setminus \\{0\\},\\; P(\\alpha) = 0',
        ],
        note: 'Multiplying any rational polynomial by the LCM of its denominators produces a nonzero integer polynomial with the exact same roots.',
        tag: 'def-10.17-alg',
        chips: [{ text: 'Algebraic ⇔ root in ℤ[X]', tone: 'blue', tag: 'def-10.17-alg' }],
      },
      {
        label: '2. Monic Requirement Distinguishes Algebraic Integers',
        math: [
          '\\frac{1 + \\sqrt{5}}{2} \\in \\overline{\\mathbb{Z}} \\;\\text{ (root of } X^2 - X - 1\\text{)}, \\qquad \\frac{1}{2} \\in \\overline{\\mathbb{Q}} \\setminus \\overline{\\mathbb{Z}} \\;\\text{ (root of } 2X - 1\\text{)}',
        ],
        note: 'Even though the golden ratio $\\phi = (1 + \\sqrt{5})/2$ looks fractional, it satisfies the monic integer polynomial $X^2 - X - 1 = 0$, so $\\phi \\in \\overline{\\mathbb{Z}}$, whereas $1/2$ is algebraic but not an algebraic integer.',
        isKeyManipulation: true,
        tag: 'def-10.17-int',
        chips: [
          { text: 'φ = (1+√5)/2 ∈ ℤ̄', tone: 'green', tag: 'def-10.17-int' },
          { text: '½ ∉ ℤ̄', tone: 'red', tag: 'def-10.17-int' },
        ],
      },
      {
        label: '3. Minimal Polynomial Captures Degree of α',
        math: [
          '\\omega := e^{2\\pi i/3}, \\qquad m_{\\sqrt{2}}(X) = X^2 - 2, \\qquad m_{i}(X) = X^2 + 1, \\qquad m_{\\omega}(X) = X^2 + X + 1',
        ],
        note: 'Every algebraic number carries a canonical monic minimal polynomial $m_\\alpha(X)$ whose degree equals the dimension $[\\mathbb{Q}(\\alpha) : \\mathbb{Q}]$.',
        tag: 'def-10.17-min',
        chips: [{ text: '$m_\\alpha$ monic of min deg', tone: 'gold', tag: 'def-10.17-min' }],
      },
    ],
    takeaway:
      'Do not test $\\alpha \\in \\overline{\\mathbb{Z}}$ by scanning a radical expression for denominators; check whether its minimal polynomial $m_\\alpha(X)$ lies in $\\mathbb{Z}[X]$.',
    pitfall:
      'Apparent fractions in a radical formula can be misleading: $\\frac{1 + \\sqrt{5}}{2}$ and $\\frac{1 + \\sqrt{-3}}{2}$ are algebraic integers (roots of monic $X^2 - X - 1$ and $X^2 - X + 1$), whereas $\\frac{1 + \\sqrt{3}}{2}$ has minimal polynomial $X^2 - X - \\frac{1}{2} \\notin \\mathbb{Z}[X]$ and is not an algebraic integer.',
  },
  {
    id: 'thm-10.18',
    chapter: 10,
    badge: 'Thm 10.18',
    title: 'Uniqueness, Divisibility, and Irreducibility of Minimal Polynomials',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Core Theorem',
    priority: 'essential',
    page: 367,
    statement:
      'Let $\\alpha \\in \\overline{\\mathbb{Q}}$ be an algebraic number.\n(a) Its minimal polynomial $m_\\alpha \\in \\mathbb{Q}[X]$ exists and is unique.\n(b) For any $P \\in \\mathbb{Q}[X]$, $P(\\alpha) = 0 \\iff m_\\alpha(X) \\mid P(X)$ in $\\mathbb{Q}[X]$.\n(c) $m_\\alpha(X)$ is irreducible in $\\mathbb{Q}[X]$. Conversely, if $P \\in \\mathbb{Q}[X]$ is monic, irreducible in $\\mathbb{Q}[X]$, and satisfies $P(\\alpha) = 0$, then $P = m_\\alpha$.',
    keyIdea:
      'Euclidean division by $m_\\alpha$ leaves a remainder $R$ satisfying $R(\\alpha) = 0$ and $\\deg R < \\deg m_\\alpha$, forcing $R \\equiv 0$ by degree minimality; divisibility, uniqueness, and irreducibility all follow directly.',
    steps: [
      {
        label: '1. Existence via Well-Ordering & Monic Normalization',
        math: [
          'd := \\min\\{\\deg P : P \\in \\mathbb{Q}[X] \\setminus \\{0\\},\\; P(\\alpha) = 0\\}',
        ],
        note: 'By the Well-Ordering Principle, a minimum degree $d \\ge 1$ exists; dividing a witness of degree $d$ by its leading coefficient gives a monic polynomial $m_\\alpha$ of degree $d$.',
        tag: 'thm-10.18-ex',
        chips: [{ text: 'Well-Ordering on deg', tone: 'ink', tag: 'thm-10.18-ex' }],
      },
      {
        label: '2. Divisibility Property via Euclidean Division',
        math: [
          'P(X) = m_\\alpha(X)Q(X) + R(X), \\quad \\deg R < \\deg m_\\alpha \\implies R(\\alpha) = P(\\alpha) = 0 \\implies R \\equiv 0',
        ],
        note: 'If $R \\neq 0$, then $R \\in \\mathbb{Q}[X]$ would vanish at $\\alpha$ with strictly smaller degree than $m_\\alpha$, contradicting minimality. Hence $R \\equiv 0$ and $m_\\alpha \\mid P$.',
        isKeyManipulation: true,
        tag: 'thm-10.18-div',
        chips: [{ text: '$P(\\alpha) = 0 \\iff m_\\alpha \\mid P$', tone: 'blue', tag: 'thm-10.18-div' }],
      },
      {
        label: '3. Uniqueness & Irreducibility',
        math: [
          'm_\\alpha = GH \\; (\\deg G, \\deg H < d) \\implies G(\\alpha)H(\\alpha) = 0 \\implies G(\\alpha) = 0 \\text{ or } H(\\alpha) = 0 \\; (\\bot)',
        ],
        note: 'Uniqueness follows because any two monic minimal polynomials divide each other; irreducibility follows because $\\mathbb{C}$ has no zero divisors, so a proper factor would vanish at $\\alpha$ with degree $< d$.',
        isKeyManipulation: true,
        tag: 'thm-10.18-irr',
        chips: [
          { text: '$m_\\alpha$ irreducible in $\\mathbb{Q}[X]$', tone: 'green', tag: 'thm-10.18-irr' },
          { text: 'Unique monic irreducible', tone: 'gold', tag: 'thm-10.18-irr' },
        ],
      },
      {
        label: '4. Converse Identification Test',
        math: [
          'P \\text{ monic, irreducible, } P(\\alpha) = 0 \\implies m_\\alpha \\mid P \\implies P = m_\\alpha',
        ],
        note: 'Since $m_\\alpha \\mid P$, $\\deg m_\\alpha \\ge 1$, and $P$ is irreducible, the quotient must be a nonzero constant; both polynomials being monic forces $P = m_\\alpha$.',
        tag: 'thm-10.18-conv',
        chips: [{ text: 'Monic + Irred + $P(\\alpha)=0 \\Rightarrow m_\\alpha$', tone: 'violet', tag: 'thm-10.18-conv' }],
      },
    ],
    takeaway:
      'To certify that $P(X)$ is the minimal polynomial of $\\alpha$, verify three properties: $P$ is monic, $P(\\alpha) = 0$, and $P$ is irreducible in $\\mathbb{Q}[X]$.',
    pitfall:
      'A monic polynomial $P \\in \\mathbb{Q}[X]$ with $P(\\alpha) = 0$ is not the minimal polynomial $m_\\alpha$ until irreducibility over $\\mathbb{Q}$ is proved: $\\zeta_6 = e^{2\\pi i/6}$ vanishes at $X^6 - 1$ and $(X^6 - 1)/(X - 1)$, yet its minimal polynomial is the quadratic $\\Phi_6(X) = X^2 - X + 1$.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Chapter 10 · Algebraic Number Theory',
    priority: 'low-prob',
    page: 368,
    statement:
      '(a) **Minimal Polynomial Criterion:** $\\alpha \\in \\overline{\\mathbb{Z}} \\iff m_\\alpha(X) \\in \\mathbb{Z}[X]$.\n(b) **Rational Algebraic Integers:** $\\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}$.\n(c) **Ring Closure:** If $\\alpha, \\beta \\in \\overline{\\mathbb{Z}}$, then $\\alpha + \\beta,\\; \\alpha - \\beta,$ and $\\alpha\\beta$ are all in $\\overline{\\mathbb{Z}}$ (so $\\overline{\\mathbb{Z}}$ is a subring of $\\mathbb{C}$, and similarly $\\overline{\\mathbb{Q}}$ is a subfield of $\\mathbb{C}$).',
    keyIdea:
      'Gauss’s Lemma forces any monic factor of a monic integer polynomial to stay inside $\\mathbb{Z}[X]$, which proves $m_\\alpha \\in \\mathbb{Z}[X]$.\n\nFor ring closure, multiplication by $\\alpha \\pm \\beta$ or $\\alpha\\beta$ on the $mn$-element spanning set $\\{\\alpha^i \\beta^j\\}$ defines an integer matrix whose characteristic polynomial is monic in $\\mathbb{Z}[X]$.',
    steps: [
      {
        label: '1. Proof of (a): Minimal Polynomial Lies in ℤ[X] via Gauss’s Lemma',
        math: [
          'P = m_\\alpha Q \\text{ in } \\mathbb{Q}[X], \\quad P \\text{ monic} \\in \\mathbb{Z}[X] \\implies d_1 m_\\alpha,\\, d_2 Q \\text{ primitive} \\in \\mathbb{Z}[X]',
          'd_1 d_2 P = (d_1 m_\\alpha)(d_2 Q) \\implies c(d_1 d_2 P) = d_1 d_2 = 1 \\implies d_1 = 1 \\implies m_\\alpha \\in \\mathbb{Z}[X]',
        ],
        note: 'By Theorem 10.18(b), $m_\\alpha \\mid P$ in $\\mathbb{Q}[X]$; since $P$ and $m_\\alpha$ are monic, $Q$ is monic as well. Clear denominators of $m_\\alpha$ and $Q$ using minimal positive integers $d_1$ and $d_2$ so that $d_1 m_\\alpha$ and $d_2 Q$ lie in $\\mathbb{Z}[X]$.\n\nBoth scaled polynomials are primitive: any prime $p$ dividing all coefficients of $d_1 m_\\alpha$ would divide its leading coefficient $d_1$, putting $(d_1/p)m_\\alpha \\in \\mathbb{Z}[X]$ against minimality of $d_1$.\n\nGauss’s Lemma therefore makes $(d_1 m_\\alpha)(d_2 Q) = d_1 d_2 P$ primitive. Since monic $P$ has $c(P) = 1$, taking contents gives $1 = c(d_1 d_2 P) = d_1 d_2$, forcing $d_1 = d_2 = 1$ and $m_\\alpha \\in \\mathbb{Z}[X]$.',
        isKeyManipulation: true,
        tag: 'thm-10.19-a',
        chips: [{ text: '$d_1 d_2 = 1 \\Rightarrow m_\\alpha \\in \\mathbb{Z}[X]$', tone: 'blue', tag: 'thm-10.19-a' }],
      },
      {
        label: '2. Proof of (b): ℤ̄ ∩ ℚ = ℤ',
        math: [
          'q \\in \\overline{\\mathbb{Z}} \\cap \\mathbb{Q} \\implies m_q(X) = X - q \\in \\mathbb{Z}[X] \\implies q \\in \\mathbb{Z}',
        ],
        note: 'This follows at once from part (a), or from the Monic Rational Root Theorem in Theorem 10.6(c): any rational number that is also an algebraic integer must be an ordinary integer.',
        isKeyManipulation: true,
        tag: 'thm-10.19-b',
        chips: [{ text: 'ℤ̄ ∩ ℚ = ℤ (used in Niven)', tone: 'green', tag: 'thm-10.19-b' }],
      },
      {
        label: '3. Build Finite Integer Spanning Set for α, β ∈ ℤ̄',
        math: [
          '\\mathcal{B} := \\{\\alpha^i \\beta^j : 0 \\le i < m,\\; 0 \\le j < n\\} = \\{v_1, \\dots, v_N\\}, \\qquad N := mn',
        ],
        note: 'If $\\alpha, \\beta$ satisfy monic integer polynomials of degrees $m$ and $n$, then higher powers $\\alpha^m, \\beta^n$ reduce to $\\mathbb{Z}$-linear combinations of lower powers, so $\\mathbb{Z}[\\alpha, \\beta]$ is spanned over $\\mathbb{Z}$ by the $N = mn$ products $v_1, \\dots, v_N$ in $\\mathcal{B}$.',
        tag: 'thm-10.19-span',
        chips: [{ text: 'N = mn generators', tone: 'violet', tag: 'thm-10.19-span' }],
      },
      {
        label: '4. Characteristic Polynomial Gives a Monic Integer Relation',
        math: [
          '\\gamma \\in \\{\\alpha \\pm \\beta,\\, \\alpha\\beta\\}:\\quad \\gamma v_r = \\sum_{s=1}^N c_{rs} v_s \\; (c_{rs} \\in \\mathbb{Z}), \\qquad C := (c_{rs}) \\in \\mathbb{Z}^{N \\times N}',
          '(\\gamma I_N - C)v = 0 \\; (v \\neq 0) \\implies \\det(\\gamma I_N - C) = 0',
        ],
        note: 'Let $C = (c_{rs}) \\in \\mathbb{Z}^{N \\times N}$ be the integer coefficient matrix and $I_N$ the $N \\times N$ identity matrix. Since $1 = \\alpha^0 \\beta^0 \\in \\mathcal{B}$, the vector $v = (v_1, \\dots, v_N)^T$ is nonzero and lies in $\\ker(\\gamma I_N - C)$.\n\nHence $\\det(\\gamma I_N - C) = 0$, where $F(X) := \\det(X I_N - C) \\in \\mathbb{Z}[X]$ is monic. The same spanning argument over $\\mathbb{Q}$, with $C \\in \\mathbb{Q}^{N \\times N}$, closes $\\overline{\\mathbb{Q}}$ under addition, subtraction, and multiplication.\n\nFor nonzero $\\alpha \\in \\overline{\\mathbb{Q}}$, irreducibility prevents $X \\mid m_\\alpha$ (else $m_\\alpha = X$ and $\\alpha = 0$), so $c_0 \\neq 0$ in $m_\\alpha(X) = \\sum_{j=0}^d c_j X^j$. Reversing coefficients yields $\\sum_{j=0}^d c_j (1/\\alpha)^{d-j} = 0$, proving $\\overline{\\mathbb{Q}}$ is a subfield of $\\mathbb{C}$.',
        isKeyManipulation: true,
        tag: 'thm-10.19-det',
        chips: [{ text: 'det(XI − C) monic ∈ ℤ[X]', tone: 'gold', tag: 'thm-10.19-det' }],
      },
    ],
    takeaway:
      'Parts (b) and (c) yield compact irrationality proofs such as Niven’s Theorem: show $2\\cos(r\\pi) = \\zeta + \\zeta^{-1} \\in \\overline{\\mathbb{Z}}$, so whenever it is rational it must be an integer in $\\{-2, -1, 0, 1, 2\\}$.',
    pitfall:
      'The ring $\\overline{\\mathbb{Z}}$ is closed under addition, subtraction, and multiplication, but not under division. For example, $1, 2 \\in \\overline{\\mathbb{Z}}$ yet $1/2 \\notin \\overline{\\mathbb{Z}}$.\n\nSimilarly, $\\sqrt{2} \\in \\overline{\\mathbb{Z}}$ while $1/\\sqrt{2}$ has minimal polynomial $X^2 - \\frac{1}{2} \\notin \\mathbb{Z}[X]$; only algebraic units with constant term $\\pm 1$ are invertible in $\\overline{\\mathbb{Z}}$.',
    relations: [
      { kind: 'requires', target: '10/def-10.17' },
      { kind: 'requires', target: '10/lem-10.14' },
      { kind: 'requires', target: '10/thm-10.18' },
    ],
  },
  {
    id: 'thm-10.25',
    chapter: 10,
    badge: 'Thm 10.25',
    title: "Galois Conjugates & Kronecker's Unit-Circle Theorem",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'kronecker-unit-disk',
    source: 'MONT §7.7 Thm 7.7.5–7.7.6 (Kronecker Unit-Circle)',
    priority: 'essential',
    statement:
      'Let $\\alpha \\in \\overline{\\mathbb{Z}}$ be a nonzero algebraic integer with minimal polynomial $m_\\alpha(X) \\in \\mathbb{Z}[X]$ of degree $d$, and let $\\alpha = \\alpha_1, \\alpha_2, \\dots, \\alpha_d \\in \\mathbb{C}$ be all complex roots (**Galois conjugates**) of $m_\\alpha$.\n(a) **Conjugate Invariance:** For every $g \\in \\mathbb{Z}[X]$, if $g(\\alpha) = 0$, then $m_\\alpha \\mid g$ and hence $g(\\alpha_i) = 0$ for all $1 \\le i \\le d$. Moreover, the conjugates $\\alpha_1, \\dots, \\alpha_d$ are pairwise distinct.\n(b) **Kronecker’s Unit-Circle Theorem:** If every conjugate satisfies $|\\alpha_i| \\le 1$ ($1 \\le i \\le d$), then $\\alpha$ is a **root of unity** (i.e. $\\alpha^r = 1$ for some integer $r \\ge 1$).',
    keyIdea:
      'Form the monic power-root polynomials $P_k(X) = \\prod_{i=1}^d (X - \\alpha_i^k)$. Symmetry forces every $P_k$ into $\\mathbb{Z}[X]$, while $|\\alpha_i| \\le 1$ traps each coefficient inside $[-\\binom{d}{j}, \\binom{d}{j}]$.\n\nOnly finitely many polynomials $P_k$ can occur, leaving finitely many values for $\\alpha^k$ and forcing $\\alpha^{k_2} = \\alpha^{k_1}$, hence $\\alpha^{k_2 - k_1} = 1$.',
    whyItWorks:
      'Raising all conjugates $\\alpha_i$ to powers $k = 1, 2, 3, \\dots$ keeps every $\\alpha_i^k$ inside the closed unit disk, trapping the integer coefficients of $\\prod(X - \\alpha_i^k)$ inside a fixed finite box.\n\nBy the Pigeonhole Principle, the powers $\\alpha^k$ visit only finitely many complex numbers, forcing $\\alpha^{k_2} = \\alpha^{k_1}$ and therefore $\\alpha^{k_2 - k_1} = 1$.',
    steps: [
      {
        label: '1. Conjugate Invariance and Distinctness of Roots',
        whyMove: 'Use the minimality and irreducibility of $m_\\alpha \\in \\mathbb{Z}[X]$ to show that every integer polynomial vanishing at $\\alpha$ also vanishes at all $d$ conjugates, and check $\\gcd(m_\\alpha, m_\\alpha\') = 1$ to certify distinctness.',
        lines: [
          {
            math: '\\alpha \\in \\overline{\\mathbb{Z}} \\xRightarrow{\\text{Thm 10.19}} m_\\alpha \\in \\mathbb{Z}[X] \\text{ monic, irred.}; \\qquad g(\\alpha) = 0 \\xRightarrow{\\text{Thm 10.18}} m_\\alpha \\mid g \\implies g(\\alpha_i) = 0 \\; (1 \\le i \\le d)',
            reason: 'By Theorems 10.18 and 10.19, $m_\\alpha \\in \\mathbb{Z}[X]$ is monic and irreducible; every root $\\alpha_i$ of $m_\\alpha$ satisfies $m_\\alpha(\\alpha_i) = 0$, so $m_\\alpha \\mid g$ propagates $g(\\alpha) = 0$ to all conjugates.',
          },
          {
            math: '0 \\le \\deg m_\\alpha\' = d - 1 < d = \\deg m_\\alpha \\;\\land\\; m_\\alpha \\text{ irred. in } \\mathbb{Q}[X] \\implies \\gcd_{\\mathbb{Q}[X]}(m_\\alpha, m_\\alpha\') = 1',
            reason: 'In characteristic $0$, $m_\\alpha\' \\neq 0$ has degree $d - 1 < d$, so irreducibility forces $\\gcd(m_\\alpha, m_\\alpha\') = 1$; a repeated root $\\beta$ would make $(X - \\beta)$ divide both $m_\\alpha$ and $m_\\alpha\'$, so all $d$ conjugates are distinct.',
            highlight: true,
          },
        ],
        math: [
          'g \\in \\mathbb{Z}[X],\\; g(\\alpha) = 0 \\implies m_\\alpha \\mid g \\implies g(\\alpha_i) = 0 \\quad (1 \\le i \\le d)',
          '\\deg m_\\alpha\' = d - 1 < d \\text{ and } m_\\alpha \\text{ irreducible} \\implies \\gcd_{\\mathbb{Q}[X]}(m_\\alpha, m_\\alpha\') = 1',
        ],
        note: 'By Theorems 10.18 and 10.19, $m_\\alpha \\in \\mathbb{Z}[X]$ is monic and irreducible over $\\mathbb{Q}$. Any $g \\in \\mathbb{Z}[X]$ vanishing at $\\alpha$ is therefore divisible by $m_\\alpha$ and vanishes at every conjugate $\\alpha_i$.\n\nMoreover, the formal derivative $m_\\alpha\' \\neq 0$ has degree $d - 1 < d$, so irreducibility forces $\\gcd(m_\\alpha, m_\\alpha\') = 1$ and guarantees that all $d$ conjugates are distinct.',
        tag: 'thm-10.25-conj',
        chips: [{ text: 'g(α) = 0 ⇒ g(αᵢ) = 0 ∀i', tone: 'blue', tag: 'thm-10.25-conj' }],
      },
      {
        label: '2. Build Integer Power-Root Polynomials Pₖ(X)',
        whyMove: 'Form the monic polynomial $P_k(X) = \\prod_{i=1}^d (X - \\alpha_i^k)$ for each $k \\ge 1$ so symmetry in $\\alpha_1, \\dots, \\alpha_d$ keeps every coefficient $c_{k, j}$ inside $\\mathbb{Z}$ without computing the individual roots.',
        lines: [
          {
            math: 'P_k(X) := \\prod_{i=1}^d (X - \\alpha_i^k) = X^d + \\sum_{j=1}^d c_{k, j}\\, X^{d-j} \\qquad (k \\ge 1)',
            reason: 'Expanding the product writes each coefficient $c_{k, j}$ as $(-1)^j$ times the $j$-th elementary symmetric polynomial in $\\alpha_1^k, \\dots, \\alpha_d^k$.',
          },
          {
            math: 'c_{k, j} \\text{ symmetric in } \\alpha_1, \\dots, \\alpha_d \\text{ and } m_\\alpha \\in \\mathbb{Z}[X] \\implies c_{k, j} \\in \\mathbb{Z} \\implies P_k(X) \\in \\mathbb{Z}[X]',
            reason: 'By the Fundamental Theorem of Symmetric Polynomials, every $c_{k, j}$ is an integer polynomial in the integer coefficients of $m_\\alpha$.',
            highlight: true,
          },
        ],
        math: [
          'P_k(X) := \\prod_{i=1}^{d} (X - \\alpha_i^k) = X^d + \\sum_{j=1}^{d} c_{k, j}\\, X^{d-j} \\in \\mathbb{Z}[X] \\qquad (k \\ge 1)',
        ],
        note: 'For every $k \\ge 1$, each coefficient $c_{k, j}$ is a symmetric polynomial with integer coefficients in $\\alpha_1, \\dots, \\alpha_d$.\n\nBy the Fundamental Theorem of Symmetric Polynomials, each $c_{k, j}$ is an integer polynomial in the integer coefficients of $m_\\alpha$, proving $P_k \\in \\mathbb{Z}[X]$.',
        isKeyManipulation: true,
        tag: 'thm-10.25-pk',
        chips: [{ text: 'Symmetry ⇒ Pₖ(X) ∈ ℤ[X]', tone: 'violet', tag: 'thm-10.25-pk' }],
      },
      {
        label: '3. Bound Every Coefficient via |αᵢ| ≤ 1 to Limit Distinct Pₖ',
        whyMove: 'Apply the triangle inequality with $|\\alpha_i| \\le 1$ to trap every integer coefficient $c_{k, j}$ of $P_k(X)$ inside a fixed bounded interval $[-\\binom{d}{j}, \\binom{d}{j}]$, leaving only finitely many possible polynomials $P_k$.',
        lines: [
          {
            math: '|\\alpha_i| \\le 1 \\implies |\\alpha_i^k| = |\\alpha_i|^k \\le 1 \\implies |c_{k, j}| \\le \\sum_{1 \\le i_1 < \\dots < i_j \\le d} |\\alpha_{i_1}^k \\cdots \\alpha_{i_j}^k| \\le \\binom{d}{j}',
            reason: 'Each $c_{k, j}$ sums $\\binom{d}{j}$ signed products of $j$ numbers of modulus at most $1$, bounding $|c_{k, j}|$ independently of $k$.',
          },
          {
            math: 'c_{k, j} \\in \\mathbb{Z} \\cap \\left[-\\binom{d}{j},\\, \\binom{d}{j}\\right] \\implies \\#\\{P_k : k \\ge 1\\} \\le \\prod_{j=1}^d \\left(2\\binom{d}{j} + 1\\right) < \\infty',
            reason: 'Finitely many integer choices for each of the $d$ coefficients means the infinite sequence $P_1, P_2, \\dots$ takes only finitely many distinct values.',
            highlight: true,
          },
        ],
        math: [
          '|\\alpha_i| \\le 1 \\implies |\\alpha_i^k| \\le 1 \\implies |c_{k, j}| \\le \\binom{d}{j} \\qquad (1 \\le j \\le d)',
          '\\#\\{P_k : k \\ge 1\\} \\le \\prod_{j=1}^{d} \\left(2\\binom{d}{j} + 1\\right) < \\infty',
        ],
        note: 'Since $c_{k, j}$ is a signed sum of $\\binom{d}{j}$ products of $j$ factors each having modulus $\\le 1$, the triangle inequality traps every integer coefficient of $P_k$ inside $[-\\binom{d}{j}, \\binom{d}{j}]$. Therefore the infinite sequence $P_1, P_2, P_3, \\dots$ takes only finitely many distinct polynomial values.',
        isKeyManipulation: true,
        tag: 'thm-10.25-bound',
        chips: [{ text: '|cⱼ| ≤ C(d, j) ⇒ finitely many Pₖ', tone: 'green', tag: 'thm-10.25-bound' }],
      },
      {
        label: '4. Finite Root Pool and Pigeonhole Force αʳ = 1',
        whyMove: 'Collect all roots of the finitely many distinct polynomials $P_k$ into one finite pool: since every power $\\alpha^k$ vanishes at $P_k$, the Pigeonhole Principle forces a collision $\\alpha^{k_2} = \\alpha^{k_1}$.',
        lines: [
          {
            math: '\\#\\bigcup_{k \\ge 1} \\{\\text{roots of } P_k\\} \\le d\\cdot \\#\\{P_k : k \\ge 1\\} < \\infty, \\qquad \\forall\\, k \\ge 1,\\; P_k(\\alpha^k) = 0',
            reason: 'Each distinct degree-$d$ polynomial contributes at most $d$ complex roots, trapping the entire infinite orbit $\\{\\alpha^k\\}_{k \\ge 1}$ inside a finite set.',
          },
          {
            math: '\\exists\\, k_2 > k_1 \\ge 1:\\; \\alpha^{k_2} = \\alpha^{k_1} \\xrightarrow{\\alpha \\neq 0} \\alpha^{k_2 - k_1} = 1 \\qquad (k_2 - k_1 \\ge 1)',
            reason: 'By the Pigeonhole Principle two distinct exponents collide; dividing by $\\alpha^{k_1} \\neq 0$ yields $\\alpha^r = 1$ with $r = k_2 - k_1 \\ge 1$, proving $\\alpha$ is a root of unity.',
            highlight: true,
          },
        ],
        math: [
          '\\bigcup_{k \\ge 1} \\{\\text{roots of } P_k\\} \\text{ is finite}, \\qquad \\forall\\, k \\ge 1:\\; P_k(\\alpha^k) = 0',
          '\\exists\\, k_2 > k_1 \\ge 1:\\; \\alpha^{k_2} = \\alpha^{k_1} \\xrightarrow{\\alpha \\neq 0} \\alpha^{k_2 - k_1} = 1',
        ],
        note: 'Because only finitely many distinct polynomials $P_k$ occur and each has degree $d$, the union of all their complex roots is finite.\n\nSince $\\alpha^k = \\alpha_1^k$ is a root of $P_k(X)$ for every $k \\ge 1$, the Pigeonhole Principle forces $\\alpha^{k_2} = \\alpha^{k_1}$ for some $k_2 > k_1 \\ge 1$. Dividing by $\\alpha^{k_1} \\neq 0$ yields $\\alpha^{k_2 - k_1} = 1$.',
        isKeyManipulation: true,
        tag: 'thm-10.25-pigeon',
        chips: [{ text: '$\\alpha^{k_2} = \\alpha^{k_1} \\implies \\alpha^r = 1$', tone: 'gold', tag: 'thm-10.25-pigeon' }],
      },
    ],
    takeaway:
      'Kronecker’s Theorem is the sharpest rigidity result for algebraic integers: any nonzero algebraic integer whose conjugates all lie inside the closed unit disk must be a root of unity, so in fact every conjugate lies strictly on the unit circle $|\\alpha_i| = 1$.',
    pitfall:
      'First, checking $|\\alpha| \\le 1$ alone fails: $\\alpha = \\sqrt{2} - 1 \\in \\overline{\\mathbb{Z}}$ has $|\\alpha| \\approx 0.414 < 1$, yet its conjugate $-\\sqrt{2} - 1$ has modulus $2.414 > 1$, so $\\alpha$ is not a root of unity.\n\nSecond, dropping $\\alpha \\in \\overline{\\mathbb{Z}}$ also fails: $\\alpha = \\frac{3 + 4i}{5}$ satisfies $|\\alpha| = |\\overline{\\alpha}| = 1$, yet its minimal polynomial is $X^2 - \\frac{6}{5}X + 1 \\notin \\mathbb{Z}[X]$ and $\\alpha$ is not a root of unity.',
    relations: [
      { kind: 'requires', target: '10/thm-10.18' },
      { kind: 'requires', target: '10/thm-10.19' },
    ],
  },
];
