import type { ProofItemData } from './types';

/**
 * Chapter 9 Theory Items (19 items):
 * def-9.1 through thm-9.20 (skipping 9.19), including LIVE thm-9.8 (primitive-root-cycle), thm-9.15 (eisenstein-qr), and lem-9.17 (thue-pigeonhole).
 */
export const CH09_THEORY_ITEMS: ProofItemData[] = [
  {
    id: 'def-9.1',
    chapter: 9,
    badge: 'Def 9.1',
    title: 'Multiplicative Order Modulo n',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 318,
    statement:
      'Let $n \\ge 1$ be an integer and let $a \\in \\mathbb{Z}$ satisfy $\\gcd(a, n) = 1$. The multiplicative order of $a$ modulo $n$, denoted $\\operatorname{ord}_n(a)$, is the least positive integer $k \\ge 1$ such that $a^k \\equiv 1 \\pmod{n}$. Because $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$ by Euler\'s Theorem (Chapter 5), the set $S := \\{m \\in \\mathbb{Z}_{>0} : a^m \\equiv 1 \\pmod{n}\\}$ is nonempty, so the Well-Ordering Principle (Def 1.1) guarantees that $\\operatorname{ord}_n(a)$ exists and satisfies $1 \\le \\operatorname{ord}_n(a) \\le \\varphi(n)$. (For $n = 1$, every integer satisfies $a^1 \\equiv 1 \\pmod{1}$, so $\\operatorname{ord}_1(a) = 1$.)',
    keyIdea:
      'Replace Euler\'s coarse universal period $\\varphi(n)$ with the exact minimal period $k = \\operatorname{ord}_n(a)$ guaranteed by Well-Ordering!',
    steps: [
      {
        label: '1. Well-definedness via Euler’s Theorem and Well-Ordering',
        math: ['\\gcd(a, n) = 1 \\implies a^{\\varphi(n)} \\equiv 1 \\pmod{n} \\implies S := \\{m \\ge 1 : a^m \\equiv 1 \\pmod{n}\\} \\neq \\emptyset'],
        note: 'Because $\\varphi(n) \\in S$, the Well-Ordering Principle guarantees a unique least element $k = \\operatorname{ord}_n(a) \\in [1, \\varphi(n)]$.',
        tag: 'ord-def',
        chips: [{ text: '$1 \\le \\operatorname{ord}_n(a) \\le \\varphi(n)$', tone: 'blue', tag: 'ord-def' }],
      },
      {
        label: '2. Prime modulus example: (ℤ/7ℤ)× achieves full order 6',
        math: ['\\operatorname{ord}_7(1) = 1, \\quad \\operatorname{ord}_7(6) = 2, \\quad \\operatorname{ord}_7(2) = \\operatorname{ord}_7(4) = 3, \\quad \\operatorname{ord}_7(3) = \\operatorname{ord}_7(5) = 6'],
        note: 'Modulo the prime $n = 7$ ($\\varphi(7) = 6$), both $3$ and $5$ reach the maximum possible order $6$.',
        tag: 'mod7-ex',
        chips: [{ text: '$\\operatorname{ord}_7(3) = \\operatorname{ord}_7(5) = 6$', tone: 'green', tag: 'mod7-ex' }],
      },
      {
        label: '3. Composite contrast: (ℤ/15ℤ)× caps at order 4 < φ(15) = 8',
        math: ['\\operatorname{ord}_{15}(4) = \\operatorname{ord}_{15}(11) = \\operatorname{ord}_{15}(14) = 2, \\qquad \\operatorname{ord}_{15}(2) = \\operatorname{ord}_{15}(7) = \\operatorname{ord}_{15}(8) = \\operatorname{ord}_{15}(13) = 4'],
        note: 'Because $x^4 \\equiv 1 \\pmod{3}$ and $x^4 \\equiv 1 \\pmod{5}$ for all coprime $x$, CRT caps every unit modulo $15$ at order $\\le 4 < \\varphi(15) = 8$.',
        isKeyManipulation: true,
        tag: 'mod15-ex',
        chips: [{ text: '$\\max \\operatorname{ord}_{15}(x) = 4 < 8$', tone: 'gold', tag: 'mod15-ex' }],
      },
    ],
    takeaway:
      'Writing $\\operatorname{ord}_n(a)$ always requires $\\gcd(a, n) = 1$ first; never confuse $a^{\\varphi(n)} \\equiv 1$ with $\\operatorname{ord}_n(a) = \\varphi(n)$!',
  },
  {
    id: 'thm-9.2',
    chapter: 9,
    badge: 'Thm 9.2',
    title: 'Fundamental Order Divisibility Theorem',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 319,
    statement:
      'Let $n \\ge 1$ and $a \\in \\mathbb{Z}$ with $\\gcd(a, n) = 1$, and set $k = \\operatorname{ord}_n(a)$. Then: (1) Divisibility Criterion: For any integer $m \\ge 0$, $a^m \\equiv 1 \\pmod{n}$ if and only if $k \\mid m$; in particular $\\operatorname{ord}_n(a) \\mid \\varphi(n)$ (and viewing $a^{-1}$ as the inverse of $a$ modulo $n$, $a^m \\equiv 1 \\pmod{n} \\iff k \\mid m$ holds for all $m \\in \\mathbb{Z}$ with $\\operatorname{ord}_n(a^{-1}) = \\operatorname{ord}_n(a)$). (2) Exact Periodicity: For $i, j \\ge 0$, $a^i \\equiv a^j \\pmod{n} \\iff i \\equiv j \\pmod{k}$, so $1, a, a^2, \\dots, a^{k-1}$ are pairwise incongruent modulo $n$. (3) Order of a Power: For every integer $m \\ge 1$, $\\operatorname{ord}_n(a^m) = \\frac{k}{\\gcd(m, k)}$. (4) Coprime-Order Multiplication: If $\\gcd(b, n) = 1$ with $r = \\operatorname{ord}_n(a)$ and $s = \\operatorname{ord}_n(b)$ satisfying $\\gcd(r, s) = 1$, then $\\operatorname{ord}_n(ab) = rs$.',
    keyIdea:
      'Division Algorithm $m = qk + r$ turns $a^m \\equiv 1 \\pmod{n}$ into $k \\mid m$, from which periodicity, power-scaling $\\frac{k}{\\gcd(m,k)}$, and coprime-order multiplication all follow by Euclid\'s Lemma!',
    steps: [
      {
        label: '1. Divisibility Criterion via Division Algorithm m = qk + r',
        math: ['m = qk + r \\; (0 \\le r < k) \\implies 1 \\equiv a^m = (a^k)^q a^r \\equiv a^r \\pmod{n} \\implies r = 0 \\implies k \\mid m'],
        note: 'Conversely $k \\mid m \\implies a^m = (a^k)^q \\equiv 1 \\pmod{n}$. Applying this to $m = \\varphi(n)$ yields $k \\mid \\varphi(n)$; negatives and $a^{-1}$ obey $(a^{-1})^m \\equiv 1 \\iff a^m \\equiv 1$.',
        isKeyManipulation: true,
        tag: 'div-crit',
        chips: [{ text: '$a^m \\equiv 1 \\iff k \\mid m$', tone: 'blue', tag: 'div-crit' }],
      },
      {
        label: '2. Exact Periodicity via Modular Cancellation',
        math: ['i \\ge j \\ge 0:\\quad a^i \\equiv a^j \\pmod{n} \\iff a^{i-j} \\equiv 1 \\pmod{n} \\iff k \\mid (i - j) \\iff i \\equiv j \\pmod{k}'],
        note: 'Canceling $a^j$ is valid since $\\gcd(a^j, n) = 1$ (Thm 4.3). For $0 \\le j < i \\le k - 1$, $0 < i - j < k$ forces all $k$ powers $1, a, \\dots, a^{k-1}$ to be distinct modulo $n$.',
        tag: 'periodicity',
        chips: [{ text: '$1, a, \\dots, a^{k-1}$ distinct mod $n$', tone: 'green', tag: 'periodicity' }],
      },
      {
        label: '3. Order of a Power: ordₙ(aᵐ) = k / gcd(m, k)',
        math: ['d := \\gcd(m, k),\\; h := \\operatorname{ord}_n(a^m):\\quad (a^m)^{k/d} = (a^k)^{m/d} \\equiv 1 \\pmod{n} \\implies h \\mid \\frac{k}{d}', 'a^{mh} = (a^m)^h \\equiv 1 \\pmod{n} \\implies k \\mid mh \\implies \\frac{k}{d} \\mid \\frac{m}{d}h \\implies \\frac{k}{d} \\mid h'],
        note: 'Since $\\gcd(k/d, m/d) = 1$, Euclid\'s Lemma (Thm 1.8) forces $(k/d) \\mid h$, so $h = k/d = k/\\gcd(m, k)$.',
        isKeyManipulation: true,
        tag: 'pow-ord',
        chips: [{ text: '$\\operatorname{ord}_n(a^m) = \\frac{k}{\\gcd(m,k)}$', tone: 'gold', tag: 'pow-ord' }],
      },
      {
        label: '4. Coprime-Order Multiplication: gcd(r, s) = 1 ⇒ ordₙ(ab) = rs',
        math: ['t := \\operatorname{ord}_n(ab):\\quad (ab)^{rs} = (a^r)^s (b^s)^r \\equiv 1 \\pmod{n} \\implies t \\mid rs', '(ab)^{ts} \\equiv a^{ts} \\equiv 1 \\pmod{n} \\implies r \\mid ts \\implies r \\mid t,\\; \\text{symmetrically } s \\mid t \\implies rs \\mid t'],
        note: 'Let $t := \\operatorname{ord}_n(ab)$. With $\\gcd(r, s) = 1$, Euclid\'s Lemma gives $r \\mid t$ and $s \\mid t$, forcing $t = rs$. (Coprimality is vital: $\\operatorname{ord}_{15}(4) = \\operatorname{ord}_{15}(11) = 2$, yet $\\operatorname{ord}_{15}(44) = 2 \\neq 4$.)',
        tag: 'coprime-prod',
        chips: [{ text: '$\\gcd(r, s) = 1 \\implies \\operatorname{ord}_n(ab) = rs$', tone: 'violet', tag: 'coprime-prod' }],
      },
    ],
    takeaway:
      'Theorem 9.2 is the engine of the entire chapter: it converts modular exponent equations $a^m \\equiv 1 \\pmod{n}$ into exact divisibility $k \\mid m$ and $k \\mid \\varphi(n)$!',
    relations: [
      { kind: 'requires', target: '9/def-9.1' },
    ],
  },
  {
    id: 'def-9.3',
    chapter: 9,
    badge: 'Def 9.3',
    title: 'The n-th Cyclotomic Polynomial Φₙ(X)',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    page: 320,
    statement:
      'For each integer $n \\ge 1$, the $n$-th cyclotomic polynomial is the monic polynomial whose roots are the $\\varphi(n)$ primitive $n$-th roots of unity in $\\mathbb{C}$: $\\Phi_n(X) := \\prod_{\\substack{1 \\le k \\le n \\\\ \\gcd(k, n) = 1}} (X - e^{2\\pi i k/n})$. Grouping all $n$-th roots of unity $e^{2\\pi i j/n}$ by their exact order $d = n/\\gcd(j, n) \\mid n$ yields $X^n - 1 = \\prod_{d \\mid n} \\Phi_d(X)$. By induction on $n$ via monic polynomial division, each $\\Phi_n(X) \\in \\mathbb{Z}[X]$ is monic of degree $\\varphi(n)$, with explicit Möbius formula $\\Phi_n(X) = \\prod_{d \\mid n} (X^d - 1)^{\\mu(n/d)}$, and $\\Phi_1(0) = -1$ while $\\Phi_n(0) = +1$ for all $n \\ge 2$.',
    keyIdea:
      'Partition all $n$-th roots of unity by their exact multiplicative order $d \\mid n$ so $X^n - 1 = \\prod_{d \\mid n} \\Phi_d(X)$ forces every $\\Phi_n(X)$ to be monic in $\\mathbb{Z}[X]$!',
    steps: [
      {
        label: '1. Root-of-unity definition and partition of Xⁿ − 1',
        math: ['\\Phi_n(X) := \\prod_{\\substack{1 \\le k \\le n \\\\ \\gcd(k, n) = 1}} \\!\\left(X - e^{2\\pi i k / n}\\right), \\qquad X^n - 1 = \\prod_{d \\mid n} \\Phi_d(X)'],
        note: 'Every $n$-th root of unity $e^{2\\pi i j/n}$ has a unique exact order $d = n/\\gcd(j, n) \\mid n$, partitioning the $n$ roots of $X^n - 1$ cleanly across $\\Phi_d(X)$.',
        tag: 'cyclo-def',
        chips: [{ text: '$X^n - 1 = \\prod_{d \\mid n} \\Phi_d(X)$', tone: 'blue', tag: 'cyclo-def' }],
      },
      {
        label: '2. Integrality Φₙ(X) ∈ ℤ[X] and Möbius inversion formula',
        math: ['\\Phi_n(X) = \\frac{X^n - 1}{\\prod_{d \\mid n,\\; d < n} \\Phi_d(X)} \\in \\mathbb{Z}[X], \\qquad \\Phi_n(X) = \\prod_{d \\mid n} (X^d - 1)^{\\mu(n/d)}'],
        note: 'Monic polynomial division in $\\mathbb{Z}[X]$ inductively guarantees integer coefficients and $\\deg \\Phi_n = \\varphi(n)$; Möbius inversion (Thm 6.15) gives the closed product.',
        isKeyManipulation: true,
        tag: 'cyclo-int',
        chips: [{ text: '$\\Phi_n(X) \\in \\mathbb{Z}[X],\\; \\deg = \\varphi(n)$', tone: 'green', tag: 'cyclo-int' }],
      },
      {
        label: '3. Key small cases and constant term Φₙ(0) = ±1',
        math: ['\\Phi_1 = X - 1,\\; \\Phi_2 = X + 1,\\; \\Phi_4 = X^2 + 1,\\; \\Phi_6 = X^2 - X + 1; \\qquad \\Phi_n(0) = \\begin{cases} -1 & n = 1, \\\\ +1 & n \\ge 2 \\end{cases}'],
        note: 'Inducting on $-1 = \\prod_{d \\mid n} \\Phi_d(0)$ locks $\\Phi_n(0) = +1$ for all $n \\ge 2$, which instantly guarantees $\\gcd(a, \\Phi_n(a)) = 1$!',
        tag: 'cyclo-vals',
        chips: [{ text: '$\\Phi_n(0) = +1\\; (n \\ge 2)$', tone: 'gold', tag: 'cyclo-vals' }],
      },
    ],
    takeaway:
      'Every $a^n - 1$ splits over $\\mathbb{Z}$ into $\\prod_{d \\mid n} \\Phi_d(a)$, and $\\Phi_n(0) = \\pm 1$ guarantees that no prime dividing $a$ can ever divide $\\Phi_n(a)$!',
    relations: [
      { kind: 'motivates', target: '9/l3.2' },
      { kind: 'motivates', target: '9/we-9.24' },
    ],
  },
  {
    id: 'thm-9.4',
    chapter: 9,
    badge: 'Thm 9.4',
    title: 'Prime Divisors of (aᵖ − 1)/(a − 1) and Φₙ(a)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 321,
    statement:
      '(1) Let $p$ be a prime and let $a \\in \\mathbb{Z} \\setminus \\{1\\}$. If $q$ is any prime dividing $\\frac{a^p - 1}{a - 1} = a^{p-1} + a^{p-2} + \\dots + a + 1$, then either $q \\equiv 1 \\pmod{p}$ or $q = p$. (2) More generally, let $n \\ge 1$ and $a \\in \\mathbb{Z}$. If $q$ is any prime dividing $\\Phi_n(a)$, write $n = q^r m$ where $r = v_q(n) \\ge 0$ (Def 2.12) and $q \\nmid m$. Then $\\operatorname{ord}_q(a) = m$ and $q \\equiv 1 \\pmod{m}$. In particular, if $q \\nmid n$, then $\\operatorname{ord}_q(a) = n$ and $q \\equiv 1 \\pmod{n}$; consequently every prime divisor $q$ of $\\Phi_n(a)$ satisfies either $q \\equiv 1 \\pmod{n}$ or $q \\mid n$.',
    keyIdea:
      'When $q \\nmid n$, dividing $\\frac{X^n - 1}{X^d - 1}$ at $X = a$ forces $q \\mid (n/d) \\mid n$ if $d < n$, locking $\\operatorname{ord}_q(a) = n$; when $n = q^r m$, Frobenius modulo $q$ collapses $\\Phi_n(X) \\equiv \\Phi_m(X)^{\\varphi(q^r)} \\pmod{q}$!',
    steps: [
      {
        label: '1. Prime case Φₚ(a) = (aᵖ − 1)/(a − 1): d ∈ {1, p}',
        math: ['q \\mid \\frac{a^p - 1}{a - 1} \\implies \\gcd(a, q) = 1,\\; a^p \\equiv 1 \\pmod{q} \\implies d = \\operatorname{ord}_q(a) \\in \\{1, p\\}'],
        note: 'If $d = p$, Fermat gives $p \\mid (q - 1)$, i.e., $q \\equiv 1 \\pmod{p}$. If $d = 1$, $a \\equiv 1 \\pmod{q}$ gives $0 \\equiv \\sum_{j=0}^{p-1} a^j \\equiv p \\pmod{q}$, forcing $q = p$.',
        tag: 'prime-cyclo',
        chips: [{ text: '$q \\equiv 1 \\pmod{p}$ or $q = p$', tone: 'blue', tag: 'prime-cyclo' }],
      },
      {
        label: '2. General case r = 0 (q ∤ n): quotient polynomial locks order of a mod q to n',
        math: ['d < n,\\; n = kd \\implies \\Phi_n(X) \\mid \\frac{X^n - 1}{X^d - 1} = \\sum_{j=0}^{k-1} X^{jd} \\implies 0 \\equiv \\sum_{j=0}^{k-1} a^{jd} \\equiv k = \\frac{n}{d} \\pmod{q} \\; (\\bot)'],
        note: 'Since $\\Phi_n(0) = \\pm 1$, $q \\mid \\Phi_n(a)$ forces $\\gcd(a, q) = 1$. Any $d < n$ gives $q \\mid k \\mid n$, contradicting $q \\nmid n$; thus $\\operatorname{ord}_q(a) = n \\mid (q - 1)$, so $q \\equiv 1 \\pmod{n}$.',
        isKeyManipulation: true,
        tag: 'coprime-n',
        chips: [{ text: '$q \\nmid n \\implies \\operatorname{ord}_q(a) = n$', tone: 'green', tag: 'coprime-n' }],
      },
      {
        label: '3. General case n = qʳm (r ≥ 1): Frobenius mod q reduces to Φₘ(a)',
        math: ['\\Phi_m(X^{q^r}) = \\Phi_{q^r m}(X)\\,\\Phi_m(X^{q^{r-1}}) \\implies \\Phi_n(X) \\equiv \\frac{\\Phi_m(X)^{q^r}}{\\Phi_m(X)^{q^{r-1}}} = \\Phi_m(X)^{q^{r-1}(q-1)} \\pmod{q}'],
        note: 'Since $q \\nmid m$, the roots of $\\Phi_m(X^{q^s})$ are precisely the roots of unity of exact order $q^t m$ ($0 \\le t \\le s$), so $\\Phi_m(X^{q^s}) = \\prod_{t=0}^s \\Phi_{q^t m}(X)$ and hence $\\Phi_m(X^{q^r}) = \\Phi_{q^r m}(X)\\,\\Phi_m(X^{q^{r-1}})$. Because $f(X^{q^s}) \\equiv f(X)^{q^s} \\pmod{q}$ in $\\mathbb{Z}[X]$ and $\\Phi_m(X^{q^{r-1}})$ is monic, $q \\mid \\Phi_n(a)$ forces $q \\mid \\Phi_m(a)$, reducing immediately to the $r = 0$ case: $\\operatorname{ord}_q(a) = m$ and $q \\equiv 1 \\pmod{m}$!',
        isKeyManipulation: true,
        tag: 'frob-drop',
        chips: [{ text: '$\\Phi_n(X) \\equiv \\Phi_m(X)^{\\varphi(q^r)} \\pmod{q}$', tone: 'gold', tag: 'frob-drop' }],
      },
    ],
    takeaway:
      'Every prime divisor $q$ of $\\Phi_n(a)$ satisfies either $q \\equiv 1 \\pmod{n}$ or $q \\mid n$, giving an elementary Euclid-style engine for infinitely many primes $q \\equiv 1 \\pmod{n}$!',
    relations: [
      { kind: 'requires', target: '9/def-9.3' },
      { kind: 'requires', target: '9/thm-9.2' },
      { kind: 'appliesTo', target: '9/l3.2' },
      { kind: 'appliesTo', target: '9/we-9.24' },
    ],
  },
  {
    id: 'thm-9.5',
    chapter: 9,
    badge: 'Thm 9.5',
    title: 'Universal Order Corollary: n | φ(aⁿ − 1)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 322,
    statement:
      'For all integers $a > 1$ and $n \\ge 1$, $n \\mid \\varphi(a^n - 1)$.',
    keyIdea:
      'Take the composite modulus $M = a^n - 1$ directly: $a^k - 1 < M$ for all $1 \\le k < n$ forces $\\operatorname{ord}_M(a) = n$ in three lines, so $n \\mid \\varphi(M)$ by Theorem 9.2(1)!',
    steps: [
      {
        label: '1. Set M = aⁿ − 1 and verify gcd(a, M) = 1',
        math: ['M := a^n - 1 \\ge 1, \\qquad a \\cdot a^{n-1} - M = 1 \\implies \\gcd(a, M) = 1'],
        note: 'Because $a$ and $M$ are coprime, $\\operatorname{ord}_M(a)$ is well defined and satisfies $a^n \\equiv 1 \\pmod{M}$.',
        tag: 'set-m',
        chips: [{ text: '$\\gcd(a, a^n - 1) = 1$', tone: 'blue', tag: 'set-m' }],
      },
      {
        label: '2. Size inequality locks exact order ordₘ(a) = n',
        math: ['a \\ge 2,\\; 1 \\le k < n \\implies 0 < a^k - 1 < a^n - 1 = M \\implies M \\nmid (a^k - 1) \\implies \\operatorname{ord}_M(a) = n'],
        note: 'No smaller positive exponent $k < n$ can make $a^k - 1$ a multiple of $M$, so the minimal period is strictly $n$.',
        isKeyManipulation: true,
        tag: 'size-lock',
        chips: [{ text: '$\\operatorname{ord}_{a^n - 1}(a) = n$', tone: 'green', tag: 'size-lock' }],
      },
      {
        label: '3. Apply Theorem 9.2(1) to conclude n | φ(aⁿ − 1)',
        math: ['n = \\operatorname{ord}_M(a) \\mid \\varphi(M) = \\varphi(a^n - 1)'],
        note: 'For example, $M = 3^4 - 1 = 80$ has $\\varphi(80) = 32$, and indeed $4 \\mid 32$, without ever factoring $a^n - 1$!',
        tag: 'div-phi',
        chips: [{ text: '$n \\mid \\varphi(a^n - 1)$', tone: 'gold', tag: 'div-phi' }],
      },
    ],
    takeaway:
      'Never restrict multiplicative orders to prime moduli: taking $M = a^n - 1$ directly proves $n \\mid \\varphi(a^n - 1)$ in three lines without knowing a single prime factor of $a^n - 1$!',
    relations: [
      { kind: 'requires', target: '9/def-9.1' },
      { kind: 'requires', target: '9/thm-9.2' },
    ],
  },
  {
    id: 'def-9.6',
    chapter: 9,
    badge: 'Def 9.6',
    title: 'Primitive Root Modulo n',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 322,
    statement:
      'Let $n \\ge 1$. An integer $g$ with $\\gcd(g, n) = 1$ is called a primitive root modulo $n$ if $\\operatorname{ord}_n(g) = \\varphi(n)$. Equivalently, by Theorem 9.2(2), the powers $g, g^2, \\dots, g^{\\varphi(n)}$ run through a complete reduced residue system modulo $n$ (Def 4.4), so $(\\mathbb{Z}/n\\mathbb{Z})^\\times = \\langle g \\bmod n \\rangle$ is cyclic.',
    keyIdea:
      'A primitive root $g$ generates EVERY coprime residue modulo $n$ as a power $g^k$, making $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ cyclic and turning multiplication into exponent addition mod $\\varphi(n)$!',
    steps: [
      {
        label: '1. Maximal-order characterization ordₙ(g) = φ(n)',
        math: ['\\gcd(g, n) = 1 \\;\\land\\; \\operatorname{ord}_n(g) = \\varphi(n) \\iff (\\mathbb{Z}/n\\mathbb{Z})^\\times = \\{g^1, g^2, \\dots, g^{\\varphi(n)}\\}'],
        note: 'By Theorem 9.2(2), $\\operatorname{ord}_n(g) = \\varphi(n)$ means the first $\\varphi(n)$ powers of $g$ are pairwise incongruent and exhaust all $\\varphi(n)$ units modulo $n$.',
        tag: 'prim-def',
        chips: [{ text: '$(\\mathbb{Z}/n\\mathbb{Z})^\\times = \\langle g \\rangle$', tone: 'blue', tag: 'prim-def' }],
      },
      {
        label: '2. Why composite moduli can fail: modulo 8 has 4 square roots of 1',
        math: ['(\\mathbb{Z}/8\\mathbb{Z})^\\times = \\{1, 3, 5, 7\\}, \\qquad 1^2 \\equiv 3^2 \\equiv 5^2 \\equiv 7^2 \\equiv 1 \\pmod{8}'],
        note: 'Every unit modulo $8$ has order dividing $2 < \\varphi(8) = 4$, because $X^2 - 1 \\equiv 0 \\pmod{8}$ has FOUR roots instead of at most two!',
        isKeyManipulation: true,
        tag: 'mod8-fail',
        chips: [{ text: '$x^2 \\equiv 1 \\pmod{8}$ has 4 roots!', tone: 'gold', tag: 'mod8-fail' }],
      },
      {
        label: '3. Practical verification test for primitive root status',
        math: ['\\operatorname{ord}_n(g) = \\varphi(n) \\iff g^{\\varphi(n)/q} \\not\\equiv 1 \\pmod{n} \\quad \\text{for every prime } q \\mid \\varphi(n)'],
        note: 'Since $\\operatorname{ord}_n(g) \\mid \\varphi(n)$, any proper divisor of $\\varphi(n)$ divides $\\varphi(n)/q$ for some prime $q \\mid \\varphi(n)$.',
        tag: 'prim-test',
        chips: [{ text: 'Check $g^{\\varphi(n)/q} \\not\\equiv 1 \\pmod{n}$', tone: 'green', tag: 'prim-test' }],
      },
    ],
    takeaway:
      'To prove $g$ is a primitive root modulo $n$, Euler\'s Theorem is never enough; you must verify $g^{\\varphi(n)/q} \\not\\equiv 1 \\pmod{n}$ for every prime $q \\mid \\varphi(n)$!',
    relations: [
      { kind: 'requires', target: '9/def-9.1' },
      { kind: 'motivates', target: '9/lem-9.7' },
    ],
  },
  {
    id: 'lem-9.7',
    chapter: 9,
    badge: 'Lem 9.7',
    title: "Lagrange's Polynomial Root Theorem in 𝔽ₚ[X]",
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 323,
    statement:
      'Let $p$ be a prime and let $f(X) = c_d X^d + c_{d-1} X^{d-1} + \\dots + c_1 X + c_0 \\in \\mathbb{Z}[X]$ be a polynomial of degree $d \\ge 0$ with $p \\nmid c_d$. Then the congruence $f(x) \\equiv 0 \\pmod{p}$ has at most $d$ mutually incongruent solutions modulo $p$.',
    keyIdea:
      'Induct on degree $d$: factor out $(X - r)$ via monic polynomial division $f(X) = (X - r)q(X) + f(r)$ and invoke Euclid\'s Lemma because $p$ is prime!',
    steps: [
      {
        label: '1. Base case d = 0 and trivial zero-root case',
        math: ['d = 0:\\quad f(X) = c_0 \\text{ with } p \\nmid c_0 \\implies f(x) \\equiv 0 \\pmod{p} \\text{ has } 0 \\le 0 \\text{ solutions}'],
        note: 'For $d \\ge 1$, if $f(x) \\equiv 0 \\pmod{p}$ has no solutions then $0 \\le d$ holds immediately.',
        tag: 'base-d0',
        chips: [{ text: '$d = 0 \\implies 0$ roots', tone: 'blue', tag: 'base-d0' }],
      },
      {
        label: '2. Factor out a root r via monic division in ℤ[X]',
        math: ['f(r) \\equiv 0 \\pmod{p} \\implies f(X) = (X - r)q(X) + f(r), \\qquad \\deg q = d - 1,\\; \\operatorname{lc}(q) = c_d'],
        note: 'Dividing by the monic polynomial $(X - r)$ stays strictly in $\\mathbb{Z}[X]$ and preserves the leading coefficient $c_d$ (so $p \\nmid c_d$).',
        isKeyManipulation: true,
        tag: 'factor-root',
        chips: [{ text: '$f(X) = (X - r)q(X) + f(r)$', tone: 'green', tag: 'factor-root' }],
      },
      {
        label: '3. Euclid’s Lemma splits roots and closes the induction',
        math: ['(x - r)q(x) \\equiv 0 \\pmod{p} \\implies x \\equiv r \\pmod{p} \\;\\lor\\; q(x) \\equiv 0 \\pmod{p} \\implies \\#\\text{roots} \\le 1 + (d - 1) = d'],
        note: 'Primality of $p$ (Lem 2.6) is essential here; over composite moduli like $8$, zero divisors allow $X^2 - 1 \\equiv 0 \\pmod{8}$ to have $4 > 2$ roots!',
        isKeyManipulation: true,
        tag: 'euclid-split',
        chips: [{ text: '$\\#\\text{roots mod } p \\le \\deg f$', tone: 'gold', tag: 'euclid-split' }],
      },
    ],
    takeaway:
      'Lagrange\'s root bound in $\\mathbb{F}_p[X]$ is the exact algebraic reason $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ is cyclic: $X^d - 1 \\equiv 0 \\pmod{p}$ can never have more than $d$ roots!',
  },
  {
    id: 'thm-9.8',
    chapter: 9,
    badge: 'Thm 9.8',
    title: 'Exact Order Count and Existence of Primitive Roots Modulo p',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'primitive-root-cycle',
    priority: 'essential',
    bookFigure: 'Fig 9.1 · Multiplicative Cycle of (ℤ/13ℤ)× Generated by g = 2',
    page: 323,
    statement:
      'Let $p$ be a prime. For every positive divisor $d \\mid (p - 1)$, there are exactly $\\varphi(d)$ incongruent integers modulo $p$ of multiplicative order $d$ modulo $p$. In particular, setting $d = p - 1$, there are exactly $\\varphi(p - 1) \\ge 1$ primitive roots modulo $p$, so $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ is always cyclic.',
    keyIdea:
      'Let $\\psi(d)$ count units of exact order $d$: Lagrange\'s Theorem forces $\\psi(d) \\le \\varphi(d)$ for every $d \\mid (p - 1)$, and subtracting from Gauss\'s identity $\\sum_{d \\mid (p-1)} \\varphi(d) = p - 1$ forces $\\psi(d) = \\varphi(d)$ everywhere!',
    whyItWorks:
      'Imagine $p - 1$ people sorted into buckets by their exact multiplicative order $d \\mid (p - 1)$. Lagrange’s polynomial bound caps each bucket at $\\varphi(d)$ people, yet the sum of all bucket caps equals $p - 1$; the exact headcount! So EVERY bucket must be 100% full, including the top bucket of primitive roots of order $p - 1$!',
    steps: [
      {
        label: '1. Partition {1, …, p − 1} by exact order d | (p − 1)',
        math: ['\\psi(d) := \\#\\{a \\in \\{1, \\dots, p - 1\\} : \\operatorname{ord}_p(a) = d\\} \\implies \\sum_{d \\mid (p - 1)} \\psi(d) = p - 1'],
        note: 'By Theorem 9.2(1), every nonzero residue modulo $p$ has some order dividing $\\varphi(p) = p - 1$.',
        tag: 'order-part',
        chips: [{ text: '$\\sum_{d \\mid p-1} \\psi(d) = p - 1$', tone: 'blue', tag: 'order-part' }],
      },
      {
        label: '2. Prove ψ(d) ≤ φ(d) via Lagrange’s bound on Xᵈ − 1 ≡ 0 (mod p)',
        math: ['\\psi(d) \\ge 1,\\; \\operatorname{ord}_p(a) = d \\implies \\{x : x^d \\equiv 1 \\pmod{p}\\} = \\{1, a, a^2, \\dots, a^{d-1}\\}'],
        note: 'The $d$ powers $1, a, \\dots, a^{d-1}$ are distinct roots of $X^d - 1 \\equiv 0 \\pmod{p}$, which has at most $d$ roots by Lemma 9.7; hence every element of order $d$ is $a^k$ with $\\operatorname{ord}_p(a^k) = d/\\gcd(k, d) = d \\iff \\gcd(k, d) = 1$, giving $\\psi(d) = \\varphi(d)$ (so $\\psi(d) \\le \\varphi(d)$ in all cases).',
        isKeyManipulation: true,
        tag: 'psi-le-phi',
        chips: [{ text: '$\\psi(d) \\in \\{0, \\varphi(d)\\} \\implies \\psi(d) \\le \\varphi(d)$', tone: 'green', tag: 'psi-le-phi' }],
      },
      {
        label: '3. Squeeze with Gauss’s divisor-sum identity ∑ φ(d) = p − 1',
        math: ['\\sum_{d \\mid (p - 1)} \\big(\\varphi(d) - \\psi(d)\\big) = (p - 1) - (p - 1) = 0 \\implies \\psi(d) = \\varphi(d) \\quad (\\forall\\, d \\mid (p - 1))'],
        note: 'Each summand $\\varphi(d) - \\psi(d) \\ge 0$ must vanish individually (Thm 6.10). Every divisor $d \\mid (p - 1)$ achieves exact count $\\psi(d) = \\varphi(d)$.',
        isKeyManipulation: true,
        tag: 'gauss-squeeze',
        chips: [{ text: '$\\psi(d) = \\varphi(d)$ for all $d \\mid p - 1$', tone: 'gold', tag: 'gauss-squeeze' }],
      },
      {
        label: '4. Verify ψ(p − 1) = φ(p − 1) ≥ 1 & cyclic generation',
        math: ['\\psi(p - 1) = \\varphi(p - 1) \\ge 1 \\implies \\exists\\, g \\in (\\mathbb{Z}/p\\mathbb{Z})^\\times \\text{ with } \\langle g \\rangle = (\\mathbb{Z}/p\\mathbb{Z})^\\times'],
        note: 'Setting $d = p - 1$ guarantees $\\psi(p - 1) = \\varphi(p - 1) \\ge 1$ primitive roots, proving $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ is cyclic (e.g. Fig 9.1 for $p = 13$: $\\{2, 6, 7, 11\\}$ have order $12$).',
        tag: 'cyclic-gen',
        chips: [{ text: '$\\varphi(p - 1) \\ge 1$ primitive roots', tone: 'green', tag: 'cyclic-gen' }],
      },
    ],
    takeaway:
      'The Lagrange-plus-Gauss squeeze is one of the cleanest non-constructive existence proofs in mathematics: it proves BOTH existence and the exact count $\\varphi(d)$ for every $d \\mid (p - 1)$ at once!',
    relations: [
      { kind: 'requires', target: '9/def-9.6' },
      { kind: 'requires', target: '9/lem-9.7' },
      { kind: 'requires', target: '9/thm-9.2' },
    ],
  },
  {
    id: 'thm-9.9',
    chapter: 9,
    badge: 'Thm 9.9',
    title: 'Primitive Root Theorem: Complete Classification of Moduli',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'both',
    page: 324,
    statement:
      'An integer $n \\ge 1$ possesses a primitive root if and only if $n \\in \\{1, 2, 4, p^k, 2p^k\\}$, where $p$ is an odd prime and $k \\ge 1$. Moreover, whenever a primitive root exists modulo $n$, there are exactly $\\varphi(\\varphi(n))$ primitive roots modulo $n$.',
    keyIdea:
      'Kill $2^k$ ($k \\ge 3$) via $a^{2^{k-2}} \\equiv 1 \\pmod{2^k}$ and coprime $uv$ ($u, v \\ge 3$) via CRT $\\operatorname{lcm}(\\varphi(u), \\varphi(v)) \\le \\varphi(n)/2$; then lift a primitive root $g$ mod $p$ with $g^{p-1} \\not\\equiv 1 \\pmod{p^2}$ to all $p^k$ and choose an odd representative for $2p^k$!',
    steps: [
      {
        label: '1. Base cases n = 1, 2, 4 and failure for n = 2ᵏ (k ≥ 3)',
        math: ['k = 3:\\; (2m+1)^2 \\equiv 1 \\pmod{8}; \\qquad a^{2^{k-2}} = 1 + 2^k t \\implies a^{2^{k-1}} = 1 + 2^{k+1}t + 2^{2k}t^2 \\equiv 1 \\pmod{2^{k+1}}'],
        note: 'Modulo $1, 2, 4$, generators are $1, 1, 3$. For $k \\ge 3$, induction gives $\\operatorname{ord}_{2^k}(a) \\le 2^{k-2} < 2^{k-1} = \\varphi(2^k)$, ruling out all $2^k$ ($k \\ge 3$).',
        tag: 'pow2-fail',
        chips: [{ text: '$a^{2^{k-2}} \\equiv 1 \\pmod{2^k}$', tone: 'blue', tag: 'pow2-fail' }],
      },
      {
        label: '2. Failure for coprime n = uv (u, v ≥ 3) via CRT exponent cap',
        math: ['2 \\mid \\gcd(\\varphi(u), \\varphi(v)) \\implies L := \\operatorname{lcm}(\\varphi(u), \\varphi(v)) \\le \\frac{\\varphi(n)}{2} < \\varphi(n) \\implies a^L \\equiv 1 \\pmod{n}'],
        note: 'Because $\\varphi(m)$ is even for all $m \\ge 3$, CRT (Thm 4.7) forces $a^L \\equiv 1 \\pmod{n}$ for every unit $a$, eliminating every $n \\notin \\{1, 2, 4, p^k, 2p^k\\}$.',
        isKeyManipulation: true,
        tag: 'crt-cap',
        chips: [{ text: '$\\operatorname{ord}_n(a) \\le \\varphi(n)/2$', tone: 'violet', tag: 'crt-cap' }],
      },
      {
        label: '3. Lift mod p → mod p² → mod pᵏ via binomial induction',
        math: ['g \\in \\{r, r + p\\} \\text{ with } g^{p-1} \\not\\equiv 1 \\pmod{p^2} \\implies g^{p^{k-1}(p-1)} = 1 + p^k t_k \\quad (p \\nmid t_k)'],
        note: 'If $r^{p-1} \\equiv 1 \\pmod{p^2}$, then $(r+p)^{p-1} \\equiv 1 - p r^{p-2} \\not\\equiv 1 \\pmod{p^2}$. Since $p \\ge 3$ ($p \\mid \\binom{p}{j}$ for $2 \\le j \\le p-1$ and $p^p \\ge p^3$), raising $(1 + p^k t_k)^p \\equiv 1 + p^{k+1} t_k \\pmod{p^{k+2}}$ advances the induction. Thus $d := \\operatorname{ord}_{p^k}(g)$ obeys $(p - 1) = \\operatorname{ord}_p(g) \\mid d \\mid p^{k-1}(p - 1)$, giving $d = p^j(p - 1)$ ($0 \\le j \\le k - 1$); for $k \\ge 2$, the $(k - 1)$-th equation $g^{p^{k-2}(p-1)} = 1 + p^{k-1} t_{k-1} \\not\\equiv 1 \\pmod{p^k}$ eliminates $j \\le k - 2$, forcing $\\operatorname{ord}_{p^k}(g) = p^{k-1}(p - 1) = \\varphi(p^k)$.',
        isKeyManipulation: true,
        tag: 'pk-lift',
        chips: [{ text: '$g^{p-1} \\not\\equiv 1 \\pmod{p^2}$ lifts to all $p^k$', tone: 'green', tag: 'pk-lift' }],
      },
      {
        label: '4. Parity shift for 2pᵏ and exact count φ(φ(n))',
        math: ['G := \\begin{cases} g & \\text{if } g \\text{ odd,} \\\\ g + p^k & \\text{if } g \\text{ even} \\end{cases} \\implies \\operatorname{ord}_{2p^k}(G) = \\varphi(2p^k); \\qquad \\#\\text{prim. roots} = \\varphi(\\varphi(n))'],
        note: 'Making $G$ odd preserves $G \\equiv g \\pmod{p^k}$ and $\\gcd(G, 2p^k) = 1$. Whenever a generator $g$ exists, $\\operatorname{ord}_n(g^i) = \\varphi(n) \\iff \\gcd(i, \\varphi(n)) = 1$, giving $\\varphi(\\varphi(n))$ primitive roots.',
        tag: 'count-2pk',
        chips: [{ text: '$n \\in \\{1, 2, 4, p^k, 2p^k\\},\\; \\varphi(\\varphi(n))$', tone: 'gold', tag: 'count-2pk' }],
      },
    ],
    takeaway:
      'Know the exact cyclic list $\\{1, 2, 4, p^k, 2p^k\\}$, the count $\\varphi(\\varphi(n))$, and the one-line lift check $g^{p-1} \\not\\equiv 1 \\pmod{p^2}$ cold!',
    relations: [
      { kind: 'requires', target: '9/def-9.1' },
      { kind: 'requires', target: '9/def-9.6' },
      { kind: 'requires', target: '9/thm-9.8' },
    ],
  },
  {
    id: 'def-9.10',
    chapter: 9,
    badge: 'Def 9.10',
    title: 'Modular Indices (Discrete Logarithms) and Power Residues',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 326,
    statement:
      'Suppose $n \\ge 2$ possesses a primitive root $g$. For every integer $a$ with $\\gcd(a, n) = 1$, there exists a unique integer $t \\in \\{0, 1, \\dots, \\varphi(n) - 1\\}$ such that $g^t \\equiv a \\pmod{n}$, called the index of $a$ to the base $g$ modulo $n$ and written $\\operatorname{ind}_g a$. Indices obey $\\operatorname{ind}_g(ab) \\equiv \\operatorname{ind}_g a + \\operatorname{ind}_g b \\pmod{\\varphi(n)}$ and $\\operatorname{ind}_g(a^k) \\equiv k\\operatorname{ind}_g a \\pmod{\\varphi(n)}$. Consequently, for $k \\ge 1$ and $\\gcd(a, n) = 1$, $x^k \\equiv a \\pmod{n}$ is solvable if and only if $d := \\gcd(k, \\varphi(n))$ divides $\\operatorname{ind}_g a$ (equivalently $a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}$), and when solvable it has exactly $d$ incongruent solutions modulo $n$.',
    keyIdea:
      'Taking discrete logarithms $\\operatorname{ind}_g$ converts the nonlinear power congruence $x^k \\equiv a \\pmod{n}$ into the linear congruence $k\\operatorname{ind}_g x \\equiv \\operatorname{ind}_g a \\pmod{\\varphi(n)}$!',
    steps: [
      {
        label: '1. Discrete logarithm isomorphism mod φ(n)',
        math: ['g^t \\equiv a \\pmod{n} \\iff t = \\operatorname{ind}_g a; \\qquad \\operatorname{ind}_g(ab) \\equiv \\operatorname{ind}_g a + \\operatorname{ind}_g b \\pmod{\\varphi(n)}'],
        note: 'Uniqueness of $t \\in \\{0, \\dots, \\varphi(n) - 1\\}$ follows directly from Theorem 9.2(2) because $\\operatorname{ord}_n(g) = \\varphi(n)$.',
        tag: 'ind-iso',
        chips: [{ text: '$\\operatorname{ind}_g(a^k) \\equiv k\\operatorname{ind}_g a \\pmod{\\varphi(n)}$', tone: 'blue', tag: 'ind-iso' }],
      },
      {
        label: '2. Power-residue solvability criterion via d = gcd(k, φ(n))',
        math: ['x^k \\equiv a \\pmod{n} \\iff k\\operatorname{ind}_g x \\equiv \\operatorname{ind}_g a \\pmod{\\varphi(n)} \\iff d \\mid \\operatorname{ind}_g a \\iff a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}'],
        note: 'By Linear Congruence solvability (Thm 4.5), there are either $0$ solutions or exactly $d = \\gcd(k, \\varphi(n))$ incongruent solutions modulo $n$.',
        isKeyManipulation: true,
        tag: 'kth-power',
        chips: [{ text: 'Solvable $\\iff a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}$', tone: 'green', tag: 'kth-power' }],
      },
      {
        label: '3. Concrete check mod 13 (g = 2, φ(13) = 12): x⁴ ≡ 3 and x³ ≡ 5',
        math: ['x^4 \\equiv 3 \\pmod{13}:\\; 4\\operatorname{ind}_2 x \\equiv 4 \\pmod{12} \\implies x \\equiv 2, 3, 11, 10; \\qquad x^3 \\equiv 5:\\; 3\\operatorname{ind}_2 x \\equiv 9 \\implies x \\equiv 8, 11, 7'],
        note: 'Since $\\operatorname{ind}_2 3 = 4$ ($4 \\mid 4$) and $\\operatorname{ind}_2 5 = 9$ ($3 \\mid 9$), we get $4$ fourth-root solutions and $3$ cube-root solutions instantly.',
        tag: 'mod13-ex',
        chips: [{ text: '$d$ solutions when $d \\mid \\operatorname{ind}_g a$', tone: 'gold', tag: 'mod13-ex' }],
      },
    ],
    takeaway:
      'Setting $k = 2$ and $n = p$ (odd prime) in the power-residue criterion $a^{\\varphi(n)/d} \\equiv 1$ recovers Euler\'s Criterion $a^{(p-1)/2} \\equiv 1 \\pmod{p}$ immediately!',
    relations: [
      { kind: 'requires', target: '9/def-9.6' },
      { kind: 'requires', target: '9/thm-9.9' },
      { kind: 'motivates', target: '9/thm-9.12' },
    ],
  },
  {
    id: 'def-9.11',
    chapter: 9,
    badge: 'Def 9.11',
    title: 'Quadratic Residue and the Legendre Symbol',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 326,
    statement:
      'Let $p$ be an odd prime and let $a \\in \\mathbb{Z}$ with $p \\nmid a$. We say that $a$ is a quadratic residue modulo $p$ (QR) if the congruence $x^2 \\equiv a \\pmod{p}$ has a solution $x \\in \\mathbb{Z}$, and a quadratic non-residue modulo $p$ (QNR) otherwise. The Legendre symbol $\\left(\\frac{a}{p}\\right)$ is defined for every $a \\in \\mathbb{Z}$ and odd prime $p$ by $\\left(\\frac{a}{p}\\right) := +1$ if $p \\nmid a$ and $a$ is a QR mod $p$, $-1$ if $p \\nmid a$ and $a$ is a QNR mod $p$, and $0$ if $p \\mid a$. Observe that for every $a \\in \\mathbb{Z}$, the number of solutions to $x^2 \\equiv a \\pmod{p}$ in $\\mathbb{F}_p$ is precisely $1 + \\left(\\frac{a}{p}\\right)$.',
    keyIdea:
      'Encode whether $x^2 \\equiv a \\pmod{p}$ is solvable as a $\\{-1, 0, +1\\}$ sign so the exact number of square roots of $a$ in $\\mathbb{F}_p$ is always $1 + \\left(\\frac{a}{p}\\right)$!',
    steps: [
      {
        label: '1. Three-valued definition of the Legendre symbol (a/p)',
        math: ['\\left(\\frac{a}{p}\\right) := \\begin{cases} +1 & \\text{if } p \\nmid a \\text{ and } a \\text{ is a QR mod } p, \\\\ -1 & \\text{if } p \\nmid a \\text{ and } a \\text{ is a QNR mod } p, \\\\ 0 & \\text{if } p \\mid a \\end{cases}'],
        note: 'Crucial pitfall guard: the Legendre symbol is ONLY defined when the denominator $p$ is an ODD prime!',
        tag: 'leg-def',
        chips: [{ text: '$\\left(\\frac{a}{p}\\right) \\in \\{-1, 0, +1\\}$', tone: 'blue', tag: 'leg-def' }],
      },
      {
        label: '2. Exact square-root count formula 1 + (a/p) in 𝔽ₚ',
        math: ['\\#\\{x \\in \\mathbb{F}_p : x^2 \\equiv a \\pmod{p}\\} = 1 + \\left(\\frac{a}{p}\\right) \\in \\{0, 1, 2\\}'],
        note: 'Since $p$ is odd, $x \\not\\equiv -x \\pmod{p}$ whenever $x \\not\\equiv 0 \\pmod{p}$: QRs have $2$ roots ($\\pm x$), $0$ has $1$ root, and QNRs have $0$ roots.',
        isKeyManipulation: true,
        tag: 'root-count',
        chips: [{ text: '$\\#\\{x^2 = a\\} = 1 + \\left(\\frac{a}{p}\\right)$', tone: 'green', tag: 'root-count' }],
      },
      {
        label: '3. Immediate counting application to curves over 𝔽ₚ',
        math: ['\\sum_{a \\in \\mathbb{F}_p} \\left(1 + \\left(\\frac{a}{p}\\right)\\right) = p \\implies \\sum_{a \\in \\mathbb{F}_p} \\left(\\frac{a}{p}\\right) = 0'],
        note: 'Replacing root counts by $1 + \\left(\\frac{b}{p}\\right)$ turns curve point-counting problems (WE 9.26, L3.4) directly into character sums!',
        tag: 'char-bridge',
        chips: [{ text: '$\\sum_{a \\in \\mathbb{F}_p} \\left(\\frac{a}{p}\\right) = 0$', tone: 'gold', tag: 'char-bridge' }],
      },
    ],
    takeaway:
      'Never evaluate $\\left(\\frac{a}{n}\\right)$ for a composite $n$ as if it were prime: factor $n$ via CRT first! And memorize the exact root-count indicator $1 + \\left(\\frac{a}{p}\\right)$.',
    pitfall:
      'The Legendre symbol $\\left(\\frac{a}{p}\\right)$ is defined ONLY for odd primes $p$! For composite $n = 15$, $\\left(\\frac{2}{3}\\right)\\left(\\frac{2}{5}\\right) = (-1)(-1) = +1$, yet $x^2 \\equiv 2 \\pmod{15}$ has NO solution because $2$ is a non-residue modulo BOTH $3$ and $5$!',
  },
  {
    id: 'thm-9.12',
    chapter: 9,
    badge: 'Thm 9.12',
    title: "Euler's Criterion and Multiplicativity of the Legendre Symbol",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'qr-mirror-symmetry',
    priority: 'essential',
    bookFigure: 'Fig 9.2 · Mirror Symmetry of Quadratic Residues Around p/2 (p = 11 vs. p = 13)',
    page: 327,
    statement:
      'Let $p$ be an odd prime and let $a, b \\in \\mathbb{Z}$. Then: (1) Euler\'s Criterion: $\\left(\\frac{a}{p}\\right) \\equiv a^{(p-1)/2} \\pmod{p}$. (2) Even Bisection: Among $\\{1, 2, \\dots, p - 1\\}$, there are exactly $\\frac{p - 1}{2}$ quadratic residues and $\\frac{p - 1}{2}$ quadratic non-residues modulo $p$. (3) Congruence Invariance and Squares: If $a \\equiv b \\pmod{p}$, then $\\left(\\frac{a}{p}\\right) = \\left(\\frac{b}{p}\\right)$; for $p \\nmid a$, $\\left(\\frac{a^2}{p}\\right) = 1$. (4) Complete Multiplicativity: $\\left(\\frac{ab}{p}\\right) = \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right)$.',
    keyIdea:
      'Write $a \\equiv g^k \\pmod{p}$ via a primitive root $g$ (Thm 9.8): $a$ is a square iff $k$ is even, iff $a^{(p-1)/2} \\equiv 1 \\pmod{p}$, which instantly proves both even bisection and complete multiplicativity!',
    steps: [
      {
        label: '1. Express a ≡ gᵏ (mod p): QR ⇔ k is even ⇔ a^((p−1)/2) ≡ 1',
        math: ['a \\equiv g^k \\pmod{p}:\\quad \\left(\\frac{a}{p}\\right) = 1 \\iff 2 \\mid k \\iff (p - 1) \\mid \\frac{k(p - 1)}{2} \\iff a^{(p-1)/2} \\equiv 1 \\pmod{p}'],
        note: 'If $p \\mid a$ both sides are $0$. For $p \\nmid a$, $g^{2j} \\equiv g^k \\iff 2j \\equiv k \\pmod{p-1}$, forcing $k = 2m$, so $a^{(p-1)/2} \\equiv (g^{p-1})^m \\equiv 1$.',
        isKeyManipulation: true,
        tag: 'euler-qr',
        chips: [{ text: '$a$ is QR $\\iff 2 \\mid \\operatorname{ind}_g a$', tone: 'blue', tag: 'euler-qr' }],
      },
      {
        label: '2. Fermat factorization seals the QNR case a^((p−1)/2) ≡ −1',
        math: ['\\big(a^{(p-1)/2} - 1\\big)\\big(a^{(p-1)/2} + 1\\big) = a^{p-1} - 1 \\equiv 0 \\pmod{p} \\implies \\left(\\frac{a}{p}\\right) \\equiv a^{(p-1)/2} \\pmod{p}'],
        note: 'Because $p$ is odd ($1 \\not\\equiv -1 \\pmod{p}$), non-residues must hit the opposite root $a^{(p-1)/2} \\equiv -1 \\pmod{p}$.',
        tag: 'euler-qnr',
        chips: [{ text: '$\\left(\\frac{a}{p}\\right) \\equiv a^{(p-1)/2} \\pmod{p}$', tone: 'green', tag: 'euler-qnr' }],
      },
      {
        label: '3. Even bisection and complete multiplicativity',
        math: ['\\left(\\frac{ab}{p}\\right) \\equiv (ab)^{(p-1)/2} = a^{(p-1)/2} b^{(p-1)/2} \\equiv \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right) \\pmod{p} \\implies \\left(\\frac{ab}{p}\\right) = \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right)'],
        note: 'Among $k \\in \\{0, \\dots, p-2\\}$, exactly $\\frac{p-1}{2}$ are even (QRs) and $\\frac{p-1}{2}$ are odd (QNRs). Since both sides lie in $\\{-1, 0, 1\\}$ and $p \\ge 3 \\nmid 2$, congruence mod $p$ forces exact equality (and explains Fig 9.2 mirror symmetry via $\\left(\\frac{-a}{p}\\right) = \\left(\\frac{-1}{p}\\right)\\left(\\frac{a}{p}\\right)$).',
        isKeyManipulation: true,
        tag: 'mult-law',
        chips: [{ text: '$\\left(\\frac{ab}{p}\\right) = \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right)$', tone: 'gold', tag: 'mult-law' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Pairing Elements with a/x (Primitive-Root-Free)',
        summary: 'Pair every unit x in (ℤ/pℤ)× with a x⁻¹ mod p and apply Wilson’s Theorem: zero primitive roots needed!',
        steps: [
          {
            label: '1. Pair each x with its partner y ≡ a x⁻¹ (mod p)',
            math: ['x \\cdot y \\equiv a \\pmod{p}, \\qquad x \\equiv y \\pmod{p} \\iff x^2 \\equiv a \\pmod{p}'],
            note: 'For fixed $p \\nmid a$, the map $x \\mapsto a x^{-1} \\pmod{p}$ is an involution on $\\{1, 2, \\dots, p - 1\\}$ whose fixed points are precisely the square roots of $a$ mod $p$.',
            tag: 'pair-inv',
            chips: [{ text: 'Fixed points $\\iff x^2 \\equiv a$', tone: 'blue', tag: 'pair-inv' }],
          },
          {
            label: '2. Compute (p − 1)! in the QNR case vs. the QR case',
            math: [
              '\\text{QNR (0 fixed pts): } (p - 1)! \\equiv a^{(p-1)/2} \\pmod{p}',
              '\\text{QR (2 fixed pts } \\pm r\\text{): } (p - 1)! \\equiv r(-r) \\cdot a^{(p-3)/2} = -a^{(p-1)/2} \\pmod{p}',
            ],
            note: 'Every non-fixed pair $\\{x, y\\}$ multiplies to $a$; in the QR case, the two fixed points $r$ and $-r$ multiply to $-r^2 \\equiv -a$, flipping the sign!',
            isKeyManipulation: true,
            tag: 'pair-prod',
            chips: [{ text: 'QNR: $+a^{(p-1)/2}$, QR: $-a^{(p-1)/2}$', tone: 'green', tag: 'pair-prod' }],
          },
          {
            label: '3. Compare with Wilson’s Theorem (p − 1)! ≡ −1 (mod p)',
            math: ['\\text{QNR} \\implies a^{(p-1)/2} \\equiv -1; \\qquad \\text{QR} \\implies -a^{(p-1)/2} \\equiv -1 \\implies a^{(p-1)/2} \\equiv +1 \\pmod{p}'],
            note: 'Wilson’s Theorem (Thm 5.4) seals Euler’s Criterion in three lines without invoking primitive roots!',
            tag: 'pair-wilson',
            chips: [{ text: 'Wilson closes Euler’s Criterion', tone: 'gold', tag: 'pair-wilson' }],
          },
        ],
      },
    ],
    takeaway:
      'Euler\'s Criterion bridges powers and quadratic characters: it proves complete multiplicativity in two lines and makes every $\\left(\\frac{-1}{p}\\right)$ mirror symmetry transparent!',
    pitfall:
      'Euler’s Criterion requires $p$ to be an ODD prime: at $p = 2$, $(p-1)/2$ is not even an integer, and for $p \\mid a$ both sides equal $0$ (not $\\pm 1$), always check $p \\nmid a$ before claiming $a^{(p-1)/2} \\equiv \\pm 1 \\pmod{p}$!',
    relations: [
      { kind: 'requires', target: '9/def-9.11' },
      { kind: 'requires', target: '9/thm-9.8' },
      { kind: 'appliesTo', target: '9/we-9.21' },
    ],
  },
  {
    id: 'lem-9.13',
    chapter: 9,
    badge: 'Lem 9.13',
    title: "Gauss's Lemma",
    kind: 'Lem',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'gauss-qr-lemma',
    priority: 'essential',
    bookFigure: 'Fig 9.3 · Visualizing Gauss’s Lemma Sign-Flip (p = 11, a = 3)',
    page: 328,
    statement:
      'Let $p$ be an odd prime and let $a \\in \\mathbb{Z}$ with $p \\nmid a$. Consider the $\\frac{p - 1}{2}$ least positive residues $r_1, r_2, \\dots, r_{(p-1)/2}$ of the multiples $1 \\cdot a, 2 \\cdot a, \\dots, \\frac{p - 1}{2} \\cdot a \\pmod{p}$, and let $n$ denote the number of indices $j$ for which $r_j > \\frac{p}{2}$. Then $\\left(\\frac{a}{p}\\right) = (-1)^n$.',
    keyIdea:
      'Reflect every overshooting residue $v_i > p/2$ via $p - v_i \\equiv -v_i \\pmod{p}$ into $\\{1, \\dots, \\frac{p-1}{2}\\}$: the $m = \\frac{p-1}{2}$ folded numbers permute $\\{1, \\dots, m\\}$ at a sign cost of $(-1)^n$!',
    steps: [
      {
        label: '1. Split multiples ja mod p across p/2 and fold upper half back',
        math: ['m := \\frac{p - 1}{2}, \\quad \\{r_1, \\dots, r_m\\} = \\{u_1, \\dots, u_k\\} \\sqcup \\{v_1, \\dots, v_n\\} \\;\\; (u_i < p/2 < v_i)'],
        note: 'Each reflected value $p - v_i$ satisfies $1 \\le p - v_i \\le m$, placing all $k + n = m$ integers $u_1, \\dots, u_k, p - v_1, \\dots, p - v_n$ inside $\\{1, 2, \\dots, m\\}$.',
        tag: 'split-fold',
        chips: [{ text: '$1 \\le u_i,\\; p - v_i \\le \\frac{p-1}{2}$', tone: 'blue', tag: 'split-fold' }],
      },
      {
        label: '2. Prove all m folded residues are pairwise distinct (a permutation)',
        math: ['u_i = p - v_{i\'} \\implies (j + j\')a \\equiv 0 \\pmod{p} \\; (\\bot \\text{ since } 2 \\le j + j\' \\le p - 1)'],
        note: 'Similarly $u_i = u_{i\'}$ or $p - v_i = p - v_{i\'}$ contradicts $0 < |j - j\'| < p$ and $p \\nmid a$. Thus the $m$ folded numbers form an exact permutation of $\\{1, 2, \\dots, m\\}$ (Fig 9.3)!',
        isKeyManipulation: true,
        tag: 'perm-proof',
        chips: [{ text: '$\\{u_i, p - v_i\\} = \\{1, \\dots, m\\}$', tone: 'green', tag: 'perm-proof' }],
      },
      {
        label: '3. Multiply modulo p, cancel m!, and invoke Euler’s Criterion',
        math: ['m! = \\left(\\prod_{i=1}^k u_i\\right)\\left(\\prod_{i=1}^n (p - v_i)\\right) \\equiv (-1)^n \\prod_{j=1}^m (ja) = (-1)^n a^m m! \\pmod{p} \\implies \\left(\\frac{a}{p}\\right) = (-1)^n'],
        note: 'Canceling $m!$ ($p \\nmid m!$) yields $a^{(p-1)/2} \\equiv (-1)^n \\pmod{p}$; comparing with Euler\'s Criterion (Thm 9.12(1)) for $p \\ge 3$ forces $\\left(\\frac{a}{p}\\right) = (-1)^n$.',
        isKeyManipulation: true,
        tag: 'cancel-mfact',
        chips: [{ text: '$\\left(\\frac{a}{p}\\right) = (-1)^n$', tone: 'gold', tag: 'cancel-mfact' }],
      },
    ],
    takeaway:
      'Gauss\'s Lemma transforms the algebraic Legendre symbol into a pure counting parity $(-1)^n$; directly unlocking BOTH the Second Supplement $\\left(\\frac{2}{p}\\right)$ and Eisenstein\'s lattice proof of Quadratic Reciprocity!',
    relations: [
      { kind: 'requires', target: '9/thm-9.12' },
    ],
  },
  {
    id: 'thm-9.14',
    chapter: 9,
    badge: 'Thm 9.14',
    title: 'First and Second Supplements to Quadratic Reciprocity',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 329,
    statement:
      'For every odd prime $p$: (1) First Supplement: $\\left(\\frac{-1}{p}\\right) = (-1)^{(p-1)/2} = +1$ if $p \\equiv 1 \\pmod{4}$ and $-1$ if $p \\equiv 3 \\pmod{4}$. (2) Second Supplement: $\\left(\\frac{2}{p}\\right) = (-1)^{(p^2 - 1)/8} = +1$ if $p \\equiv \\pm 1 \\pmod{8}$ and $-1$ if $p \\equiv \\pm 3 \\pmod{8}$.',
    keyIdea:
      'Plug $a = -1$ into Euler\'s Criterion for the First Supplement, and count how many doubles $2j$ ($1 \\le j \\le \\frac{p-1}{2}$) exceed $p/2$ in Gauss\'s Lemma for the Second Supplement!',
    steps: [
      {
        label: '1. First Supplement (−1/p) directly from Euler’s Criterion',
        math: ['\\left(\\frac{-1}{p}\\right) \\equiv (-1)^{(p-1)/2} \\pmod{p} \\implies \\left(\\frac{-1}{p}\\right) = \\begin{cases} +1 & p \\equiv 1 \\pmod{4}, \\\\ -1 & p \\equiv 3 \\pmod{4} \\end{cases}'],
        note: 'Because $p \\ge 3$, the residues $+1$ and $-1$ are distinct modulo $p$ ($p \\nmid 2$), so the congruence $(-1)^{(p-1)/2} \\equiv \\left(\\frac{-1}{p}\\right) \\pmod{p}$ immediately locks into exact equality!',
        tag: 'first-supp',
        chips: [{ text: '$\\left(\\frac{-1}{p}\\right) = (-1)^{(p-1)/2}$', tone: 'blue', tag: 'first-supp' }],
      },
      {
        label: '2. Second Supplement (2/p) via Gauss’s Lemma on 2j ∈ (p/2, p)',
        math: ['1 \\le j \\le \\frac{p - 1}{2}:\\quad 2j > \\frac{p}{2} \\iff j \\ge \\left\\lfloor \\frac{p}{4} \\right\\rfloor + 1 \\implies n = \\frac{p - 1}{2} - \\left\\lfloor \\frac{p}{4} \\right\\rfloor'],
        note: 'Every multiple $2j$ already lies in $[2, p - 1]$, so it is its own least positive residue modulo $p$: zero modular reduction needed!',
        isKeyManipulation: true,
        tag: 'gauss-2',
        chips: [{ text: '$n = \\frac{p - 1}{2} - \\lfloor p/4 \\rfloor$', tone: 'green', tag: 'gauss-2' }],
      },
      {
        label: '3. Match parity across all four odd classes p = 8k + r',
        math: [
          'n = \\begin{cases} 2k & p = 8k + 1, \\\\ 2k + 1 & p = 8k + 3 \\text{ or } 8k + 5, \\\\ 2k + 2 & p = 8k + 7 \\end{cases} \\implies n \\equiv \\frac{p^2 - 1}{8} \\pmod{2}',
        ],
        note: 'Both $n$ and $(p^2 - 1)/8$ are even for $p \\equiv 1, 7 \\pmod{8}$ ($+1$) and odd for $p \\equiv 3, 5 \\pmod{8}$ ($-1$), giving $\\left(\\frac{2}{p}\\right) = (-1)^{(p^2 - 1)/8}$.',
        isKeyManipulation: true,
        tag: 'mod8-table',
        chips: [{ text: '$\\left(\\frac{2}{p}\\right) = (-1)^{(p^2 - 1)/8}$', tone: 'gold', tag: 'mod8-table' }],
      },
    ],
    takeaway:
      'Memorize both supplements cold: $-1$ is a QR iff $p \\equiv 1 \\pmod{4}$, and $2$ is a QR iff $p \\equiv \\pm 1 \\pmod{8}$; they peel off every sign and factor of $2$ before Quadratic Reciprocity flips odd primes!',
    pitfall:
      'Never confuse the mod-$8$ classes of the Second Supplement: $\\left(\\frac{2}{p}\\right) = +1$ holds for $p \\equiv 1, 7 \\pmod{8}$ (i.e. $\\pm 1 \\pmod 8$), NOT $p \\equiv 1, 3 \\pmod{8}$; quick sanity check: $2 \\equiv 3^2 \\pmod{7}$ ($7 \\equiv -1 \\pmod 8$) while squares mod $3$ are only $\\{0, 1\\}$!',
    relations: [
      { kind: 'requires', target: '9/def-9.11' },
      { kind: 'requires', target: '9/lem-9.13' },
      { kind: 'requires', target: '9/thm-9.12' },
      { kind: 'appliesTo', target: '9/we-9.21' },
      { kind: 'motivates', target: '9/thm-9.15' },
    ],
  },
  {
    id: 'thm-9.15',
    chapter: 9,
    badge: 'Thm 9.15',
    title: 'Law of Quadratic Reciprocity (Gauss)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'eisenstein-qr',
    priority: 'essential',
    bookFigure: 'Fig 9.4 · Eisenstein Rectangle Partition for p = 7, q = 11',
    page: 330,
    statement:
      'If $p$ and $q$ are distinct odd primes, then $\\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right) = (-1)^{\\frac{p - 1}{2} \\cdot \\frac{q - 1}{2}}$. Equivalently, $\\left(\\frac{p}{q}\\right) = \\left(\\frac{q}{p}\\right)$ unless both $p \\equiv 3 \\pmod{4}$ and $q \\equiv 3 \\pmod{4}$, in which case $\\left(\\frac{p}{q}\\right) = -\\left(\\frac{q}{p}\\right)$.',
    keyIdea:
      'Prove Eisenstein\'s Parity Lemma $n \\equiv \\sum_{j=1}^{(p-1)/2} \\lfloor ja/p \\rfloor \\pmod{2}$ for odd $a$, then partition the $\\frac{p-1}{2} \\times \\frac{q-1}{2}$ integer rectangle along the diagonal $qx = py$ (no lattice point on the diagonal since $\\gcd(p, q) = 1$)!',
    whyItWorks:
      'Whether $p$ is a square mod $q$ and whether $q$ is a square mod $p$ look completely unrelated; until Eisenstein translates each Legendre symbol into the parity of lattice points in one half of a $\\frac{p-1}{2} \\times \\frac{q-1}{2}$ rectangle. Together both halves tile the whole rectangle, whose area $\\frac{p-1}{2}\\cdot\\frac{q-1}{2}$ instantly dictates whether the two symbols agree or flip!',
    steps: [
      {
        label: '1. Eisenstein’s Parity Lemma: link Gauss’s n to floor sum mod 2',
        math: [
          'a\\sum_{j=1}^m j = p\\sum_{j=1}^m q_j + \\sum_{i=1}^k u_i + \\sum_{i=1}^n v_i',
          '\\sum_{j=1}^m j = np + \\sum_{i=1}^k u_i - \\sum_{i=1}^n v_i',
          '(a - 1)\\sum_{j=1}^m j = p\\sum_{j=1}^m q_j - np + 2\\sum_{i=1}^n v_i',
          '\\implies n \\equiv \\sum_{j=1}^{(p-1)/2} \\left\\lfloor \\frac{ja}{p} \\right\\rfloor \\pmod{2}',
        ],
        note: 'Write $m = (p-1)/2$ and $ja = pq_j + r_j$ with $q_j = \\lfloor ja/p \\rfloor$. Subtracting the two sums cancels $\\sum u_i$; because $a$ and $p$ are odd, $a - 1 \\equiv 0$ and $p \\equiv 1 \\pmod{2}$, yielding $n \\equiv \\sum q_j \\pmod{2}$!',
        isKeyManipulation: true,
        tag: 'eisenstein-parity',
        chips: [{ text: '$n \\equiv \\sum \\lfloor ja/p \\rfloor \\pmod{2}$', tone: 'blue', tag: 'eisenstein-parity' }],
      },
      {
        label: '2. Express (q/p)(p/q) via the two floor sums S(q, p) and S(p, q)',
        math: [
          '\\left(\\frac{q}{p}\\right)\\left(\\frac{p}{q}\\right) = (-1)^{S(q, p) + S(p, q)}',
          'S(q, p) := \\sum_{x=1}^{(p-1)/2} \\left\\lfloor \\frac{qx}{p} \\right\\rfloor, \\qquad S(p, q) := \\sum_{y=1}^{(q-1)/2} \\left\\lfloor \\frac{py}{q} \\right\\rfloor',
        ],
        note: 'Apply Eisenstein\'s Parity Lemma to $(a, p) = (q, p)$ and symmetrically to $(p, q)$ (valid because both $p, q$ are distinct odd primes).',
        tag: 'two-sums',
        chips: [{ text: '$(-1)^{S(q,p) + S(p,q)}$', tone: 'green', tag: 'two-sums' }],
      },
      {
        label: '3. Partition the Eisenstein lattice rectangle R along diagonal qx = py',
        math: [
          'R = \\left\\{1, \\dots, \\frac{p-1}{2}\\right\\} \\times \\left\\{1, \\dots, \\frac{q-1}{2}\\right\\}, \\qquad |R| = \\frac{p-1}{2} \\cdot \\frac{q-1}{2}',
          'S(q, p) + S(p, q) = |R| \\implies \\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right) = (-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}}',
        ],
        note: 'No $(x, y) \\in R$ lies on $qx = py$ (since $\\gcd(p, q) = 1$ would force $p \\mid x \\le \\frac{p-1}{2}$). Points strictly below $qx = py$ count $S(q, p)$ and points strictly above count $S(p, q)$, partitioning $R$ cleanly.',
        isKeyManipulation: true,
        tag: 'rect-partition',
        chips: [{ text: '$S(q,p) + S(p,q) = |R|$', tone: 'gold', tag: 'rect-partition' }],
      },
      {
        label: '4. Conclude Quadratic Reciprocity from lattice area parity',
        math: ['S(q, p) + S(p, q) = \\frac{p - 1}{2} \\cdot \\frac{q - 1}{2} \\implies \\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right) = (-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}}'],
        note: 'Substituting $S(q, p) + S(p, q) = \\frac{p-1}{2}\\cdot\\frac{q-1}{2}$ into $(-1)^{S(q,p) + S(p,q)}$ seals Gauss’s Golden Theorem in one parity equation!',
        isKeyManipulation: true,
        tag: 'qr-conclude',
        chips: [{ text: '$\\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right) = (-1)^{\\frac{p-1}{2}\\frac{q-1}{2}}$', tone: 'green', tag: 'qr-conclude' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Rapid QR Evaluation Playbook on (71/101)',
        summary: 'Practice the 3-step loop (reduce mod p, peel −1 and 2, flip odd primes) on a concrete competition symbol.',
        steps: [
          {
            label: '1. Flip (71/101) with zero sign change since 101 ≡ 1 (mod 4)',
            math: ['101 \\equiv 1 \\pmod{4} \\implies \\left(\\frac{71}{101}\\right) = +\\left(\\frac{101}{71}\\right) = \\left(\\frac{30}{71}\\right)'],
            note: 'Because $101 \\equiv 1 \\pmod{4}$, flipping $71$ and $101$ introduces NO minus sign; reducing $101 \\bmod 71$ drops the numerator to $30$.',
            tag: 'qr-step1',
            chips: [{ text: '$101 \\equiv 1 \\pmod 4 \\implies$ no flip sign', tone: 'blue', tag: 'qr-step1' }],
          },
          {
            label: '2. Factor 30 = 2 · 3 · 5 and apply Second Supplement + QR',
            math: [
              '\\left(\\frac{30}{71}\\right) = \\left(\\frac{2}{71}\\right)\\left(\\frac{3}{71}\\right)\\left(\\frac{5}{71}\\right)',
              '71 \\equiv 7 \\pmod{8} \\implies \\left(\\frac{2}{71}\\right) = +1; \\quad 71 \\equiv 3 \\pmod{4} \\implies \\left(\\frac{3}{71}\\right) = -\\left(\\frac{71}{3}\\right) = -\\left(\\frac{2}{3}\\right) = +1',
            ],
            note: 'Both $3$ and $71$ are $\\equiv 3 \\pmod{4}$, so flipping $(3/71)$ picks up a minus sign that cancels $\\left(\\frac{2}{3}\\right) = -1$!',
            isKeyManipulation: true,
            tag: 'qr-step2',
            chips: [{ text: '$(2/71) = +1$, $(3/71) = +1$', tone: 'green', tag: 'qr-step2' }],
          },
          {
            label: '3. Finish (5/71) via 5 ≡ 1 (mod 4)',
            math: ['\\left(\\frac{5}{71}\\right) = \\left(\\frac{71}{5}\\right) = \\left(\\frac{1}{5}\\right) = +1 \\implies \\left(\\frac{71}{101}\\right) = (+1)(+1)(+1) = +1'],
            note: 'Three lines of mental arithmetic verify $71$ is a quadratic residue modulo $101$: zero trial squaring needed!',
            tag: 'qr-step3',
            chips: [{ text: '$(71/101) = +1$', tone: 'gold', tag: 'qr-step3' }],
          },
        ],
      },
    ],
    takeaway:
      'Quadratic Reciprocity flips $\\left(\\frac{p}{q}\\right) \\leftrightarrow \\left(\\frac{q}{p}\\right)$ with a minus sign ONLY when BOTH odd primes satisfy $p \\equiv q \\equiv 3 \\pmod{4}$, and holds strictly for distinct odd primes!',
    pitfall:
      'Never flip $\\left(\\frac{a}{p}\\right)$ before peeling out signs ($-1$), powers of $2$, and factoring $a$ into odd primes (unless you consciously use the Jacobi symbol, Thm 9.20)! Flipping a negative or even numerator directly breaks the sign formula.',
    relations: [
      { kind: 'requires', target: '9/def-9.11' },
      { kind: 'requires', target: '9/lem-9.13' },
    ],
  },
  {
    id: 'thm-9.16',
    chapter: 9,
    badge: 'Thm 9.16',
    title: 'The x² + y² Prime Divisor Trap',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 332,
    statement:
      'Let $p \\equiv 3 \\pmod{4}$ be a prime. If $x, y \\in \\mathbb{Z}$ satisfy $p \\mid (x^2 + y^2)$, then $p \\mid x$ and $p \\mid y$ (and hence $p^2 \\mid (x^2 + y^2)$).',
    keyIdea:
      'If $p \\nmid y$, invert $y$ modulo $p$ to create $(xy^{-1})^2 \\equiv -1 \\pmod{p}$, immediately contradicting $\\left(\\frac{-1}{p}\\right) = -1$ for $p \\equiv 3 \\pmod{4}$!',
    steps: [
      {
        label: '1. Assume p ∤ y and invert y modulo p',
        math: ['p \\nmid y \\implies \\exists\\, y^{-1} \\pmod{p}; \\qquad x^2 \\equiv -y^2 \\pmod{p} \\implies (xy^{-1})^2 \\equiv -1 \\pmod{p}'],
        note: 'Dividing the congruence $x^2 + y^2 \\equiv 0 \\pmod{p}$ by $y^2$ turns $-1$ into a quadratic residue modulo $p$.',
        isKeyManipulation: true,
        tag: 'invert-y',
        chips: [{ text: '$(xy^{-1})^2 \\equiv -1 \\pmod{p}$', tone: 'blue', tag: 'invert-y' }],
      },
      {
        label: '2. Contradict First Supplement (−1/p) = −1 for p ≡ 3 (mod 4)',
        math: ['\\left(\\frac{-1}{p}\\right) = +1 \\quad \\text{vs.} \\quad p \\equiv 3 \\pmod{4} \\xRightarrow{\\text{Thm 9.14(1)}} \\left(\\frac{-1}{p}\\right) = -1 \\; (\\bot)'],
        note: 'No square can equal $-1$ modulo a prime $p \\equiv 3 \\pmod{4}$, forcing the assumption $p \\nmid y$ to fail.',
        isKeyManipulation: true,
        tag: 'trap-contra',
        chips: [{ text: '$\\left(\\frac{-1}{p}\\right) = -1 \\implies p \\mid y$', tone: 'gold', tag: 'trap-contra' }],
      },
      {
        label: '3. Deduce p | x, p | y, and p² | (x² + y²)',
        math: ['p \\mid y \\;\\land\\; p \\mid (x^2 + y^2) \\implies p \\mid x^2 \\implies p \\mid x \\implies p^2 \\mid (x^2 + y^2)'],
        note: 'Euclid\'s Lemma (Lem 2.6) gives $p \\mid x$, so $p^2$ divides $x^2 + y^2$ and dividing by $p^2$ drops $v_p$ by $2$ at every step.',
        tag: 'p2-drop',
        chips: [{ text: '$p \\mid x,\\; p \\mid y,\\; p^2 \\mid (x^2 + y^2)$', tone: 'green', tag: 'p2-drop' }],
      },
    ],
    takeaway:
      'Whenever a prime $p \\equiv 3 \\pmod{4}$ divides a sum of two squares $x^2 + y^2$, it MUST divide both $x$ and $y$; instantly killing Mordell equations like $y^2 + 1 = x^3 + 8$ (L3.3) and proving necessity in Fermat\'s Two-Square Theorem!',
    pitfall:
      'The trap fires ONLY for primes $p \\equiv 3 \\pmod{4}$! For $p = 2$ ($2 \\mid 1^2 + 1^2$) or $p \\equiv 1 \\pmod{4}$ ($5 \\mid 1^2 + 2^2$), $p$ divides $x^2 + y^2$ while dividing neither $x$ nor $y$.',
    relations: [
      { kind: 'requires', target: '9/thm-9.14' },
    ],
  },
  {
    id: 'lem-9.17',
    chapter: 9,
    badge: 'Lem 9.17',
    title: "Thue's Pigeonhole Lemma",
    kind: 'Lem',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'thue-pigeonhole',
    priority: 'essential',
    bookFigure: 'Fig 9.5 · Thue’s Pigeonhole Grid {0, 1, 2, 3}² for p = 13, a = 5',
    page: 332,
    statement:
      'Let $p$ be a prime and let $a \\in \\mathbb{Z}$ with $p \\nmid a$. Then there exist integers $x_0, y_0$ satisfying $1 \\le x_0 < \\sqrt{p}$, $1 \\le |y_0| < \\sqrt{p}$, and $ax_0 \\equiv y_0 \\pmod{p}$. Equivalently, $ax \\equiv \\pm y \\pmod{p}$ has a solution in positive integers $1 \\le x, y < \\sqrt{p}$.',
    keyIdea:
      'Map the $(\\lfloor\\sqrt{p}\\rfloor + 1)^2 > p$ pairs in $\\{0, 1, \\dots, \\lfloor\\sqrt{p}\\rfloor\\}^2$ to $(ax - y) \\bmod p$: Pigeonhole forces a collision whose difference $(x_0, y_0)$ obeys $1 \\le x_0, |y_0| < \\sqrt{p}$!',
    steps: [
      {
        label: '1. Build the (k + 1) × (k + 1) grid with k = ⌊√p⌋ so |S| > p',
        math: ['k := \\lfloor \\sqrt{p} \\rfloor, \\qquad S := \\{0, 1, \\dots, k\\}^2 \\implies |S| = (k + 1)^2 > (\\sqrt{p})^2 = p'],
        note: 'Because $k + 1 > \\sqrt{p}$, there are strictly more grid points in $S$ than residue classes in $\\{0, 1, \\dots, p - 1\\}$ (e.g. $4^2 = 16 > 13$ in Fig 9.5).',
        tag: 'grid-size',
        chips: [{ text: '$(k + 1)^2 > p$', tone: 'blue', tag: 'grid-size' }],
      },
      {
        label: '2. Apply Pigeonhole to (x, y) ↦ (ax − y) mod p',
        math: ['\\exists\\, (x_1, y_1) \\neq (x_2, y_2) \\in S:\\quad ax_1 - y_1 \\equiv ax_2 - y_2 \\pmod{p} \\implies a(x_1 - x_2) \\equiv y_1 - y_2 \\pmod{p}'],
        note: 'Two distinct pairs collide in the same residue modulo $p$, and subtracting them keeps both coordinates bounded by $k < \\sqrt{p}$.',
        isKeyManipulation: true,
        tag: 'pigeon-hit',
        chips: [{ text: '$a(x_1 - x_2) \\equiv y_1 - y_2 \\pmod{p}$', tone: 'green', tag: 'pigeon-hit' }],
      },
      {
        label: '3. Rule out zero coordinates and normalize x₀ > 0',
        math: ['x_1 = x_2 \\implies p \\mid (y_1 - y_2) \\implies y_1 = y_2 \\; (\\bot); \\qquad x_0 := x_1 - x_2 \\in [1, k],\\; |y_0| := |y_1 - y_2| \\in [1, k]'],
        note: 'Since $|x_1 - x_2|, |y_1 - y_2| \\le k < \\sqrt{p} < p$ and $p \\nmid a$, neither difference can vanish; swapping pairs if needed gives $1 \\le x_0 < \\sqrt{p}$, $1 \\le |y_0| < \\sqrt{p}$, and $ax_0 \\equiv y_0 \\pmod{p}$.',
        tag: 'nonzero-bounds',
        chips: [{ text: '$1 \\le x_0, |y_0| < \\sqrt{p}$', tone: 'gold', tag: 'nonzero-bounds' }],
      },
      {
        label: '4. Square to extract x₀² + y₀² = p when a² ≡ −1',
        math: ['a^2 \\equiv -1 \\pmod{p},\\; a x_0 \\equiv y_0 \\implies p \\mid (x_0^2 + y_0^2),\\quad 0 < x_0^2 + y_0^2 < 2p \\implies x_0^2 + y_0^2 = p'],
        note: 'Because both $x_0$ and $|y_0|$ lie strictly below $\\sqrt{p}$, $0 < x_0^2 + y_0^2 < p + p = 2p$. The ONLY positive multiple of $p$ in $(0, 2p)$ is $p$ itself, proving Fermat’s Two-Square Theorem directly!',
        isKeyManipulation: true,
        tag: 'extract-sumsq',
        chips: [{ text: '$x_0^2 + y_0^2 = p$', tone: 'green', tag: 'extract-sumsq' }],
      },
    ],
    takeaway:
      'Thue\'s Lemma shrinks ANY modular ratio $a \\bmod p$ into a fraction $y_0/x_0 \\pmod{p}$ with BOTH numerator and denominator strictly under $\\sqrt{p}$, turning $a^2 \\equiv -1 \\pmod{p}$ straight into $x_0^2 + y_0^2 = p$!',
  },
  {
    id: 'thm-9.18',
    chapter: 9,
    badge: 'Thm 9.18',
    title: "Fermat's Two-Square Theorem & General Sum-of-Two-Squares Criterion",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 333,
    statement:
      '(1) Primes: A prime $p$ can be written as $p = x^2 + y^2$ ($x, y \\in \\mathbb{Z}$) if and only if $p = 2$ or $p \\equiv 1 \\pmod{4}$. Moreover, for $p \\equiv 1 \\pmod{4}$, this representation is unique up to signs and interchanging $x$ and $y$. (2) General Integers: A positive integer $n = 2^e \\prod_i p_i^{a_i} \\prod_j q_j^{b_j}$ (with distinct primes $p_i \\equiv 1 \\pmod{4}$ and $q_j \\equiv 3 \\pmod{4}$) is a sum of two integer squares $n = x^2 + y^2$ if and only if every exponent $b_j = v_{q_j}(n)$ (Def 2.12) of a prime $q_j \\equiv 3 \\pmod{4}$ is even.',
    keyIdea:
      'For $p \\equiv 1 \\pmod{4}$, feed $a^2 \\equiv -1 \\pmod{p}$ into Thue\'s Lemma to squeeze $0 < x_0^2 + y_0^2 < 2p$ with $p \\mid (x_0^2 + y_0^2)$; use Brahmagupta–Fibonacci for both uniqueness and general products, and Theorem 9.16 for evenness of $v_q(n)$!',
    whyItWorks:
      'Every $1 \\pmod{4}$ prime has a modular square root of $-1$ ($a^2 + 1 \\equiv 0 \\pmod{p}$), which means $p$ divides a sum of two squares. Thue’s pigeonhole lemma shrinks $(a, 1)$ down to a tiny pair $(x_0, y_0)$ with $0 < x_0^2 + y_0^2 < 2p$, and the ONLY multiple of $p$ strictly between $0$ and $2p$ is $p$ itself!',
    steps: [
      {
        label: '1. Prime existence: mod 4 obstruction + Thue squeeze for p ≡ 1 (mod 4)',
        math: ['a^2 \\equiv -1 \\pmod{p},\\; ax_0 \\equiv y_0 \\pmod{p} \\implies p \\mid (x_0^2 + y_0^2) \\;\\land\\; 0 < x_0^2 + y_0^2 < 2p \\implies x_0^2 + y_0^2 = p'],
        note: 'For $p = 2$, $2 = 1^2 + 1^2$; primes $p \\equiv 3 \\pmod{4}$ fail mod $4$. For $p \\equiv 1 \\pmod{4}$, First Supplement (Thm 9.14(1)) gives $a^2 \\equiv -1 \\pmod{p}$ and Thue (Lem 9.17) traps $x_0^2 + y_0^2$ strictly between $0$ and $2p$.',
        isKeyManipulation: true,
        tag: 'thue-squeeze',
        chips: [{ text: '$0 < x_0^2 + y_0^2 < 2p \\implies = p$', tone: 'blue', tag: 'thue-squeeze' }],
      },
      {
        label: '2. Uniqueness for p ≡ 1 (mod 4) via Brahmagupta–Fibonacci',
        math: ['p^2 = (x_1^2 + y_1^2)(x_2^2 + y_2^2) = (x_1 y_2 - x_2 y_1)^2 + (x_1 x_2 + y_1 y_2)^2 = (x_1 y_2 + x_2 y_1)^2 + (x_1 x_2 - y_1 y_2)^2'],
        note: 'Fix $x_1, y_1, x_2, y_2 > 0$ WLOG by sign symmetry (all are nonzero since $p$ is odd). Since $x_1^2 y_2^2 \\equiv (-y_1^2)(-x_2^2) = y_1^2 x_2^2 \\pmod{p}$, $p$ divides either $x_1 y_2 - x_2 y_1$ (whose square is $< p^2$ since $x_1 x_2 + y_1 y_2 > 0$, forcing $x_1 y_2 = x_2 y_1 \\implies (x_1, y_1) = (x_2, y_2)$) or $x_1 y_2 + x_2 y_1 > 0$ (whose square is $\\le p^2$, forcing $x_1 y_2 + x_2 y_1 = p$ and $x_1 x_2 = y_1 y_2 \\implies (x_1, y_1) = (y_2, x_2)$).',
        isKeyManipulation: true,
        tag: 'unique-bf',
        chips: [{ text: 'Unique up to signs & swap', tone: 'green', tag: 'unique-bf' }],
      },
      {
        label: '3. General sufficiency: Brahmagupta–Fibonacci closes products',
        math: ['(u^2 + v^2)(w^2 + z^2) = (uw - vz)^2 + (uz + vw)^2, \\qquad \\prod_j q_j^{b_j} = Q^2 + 0^2 \\; (2 \\mid b_j)'],
        note: 'Every $2$, every $p_i \\equiv 1 \\pmod{4}$, and the even-exponent product $Q^2$ are sums of two squares, so repeated Brahmagupta–Fibonacci multiplies them into $n = x^2 + y^2$.',
        tag: 'bf-prod',
        chips: [{ text: 'Products of $u^2+v^2$ stay $U^2+V^2$', tone: 'violet', tag: 'bf-prod' }],
      },
      {
        label: '4. General necessity: Theorem 9.16 strips q² repeatedly',
        math: ['q \\equiv 3 \\pmod{4},\\; q \\mid (x^2 + y^2) \\xRightarrow{\\text{Thm 9.16}} q \\mid x,\\; q \\mid y \\implies v_q(n) = 2 + v_q(n/q^2) \\implies 2 \\mid v_q(n)'],
        note: 'Dividing $x, y$ by $q$ drops $v_q(n)$ by $2$ until $q$ vanishes, forcing every $v_q(n)$ for $q \\equiv 3 \\pmod{4}$ to be even (e.g. $2024 = 2^3 \\cdot 11 \\cdot 23$ fails; $2020 = 2^2 \\cdot 5 \\cdot 101 = 38^2 + 24^2$ succeeds).',
        tag: 'even-vq',
        chips: [{ text: '$n = x^2 + y^2 \\iff 2 \\mid v_q(n)\\; (q \\equiv 3 \\pmod{4})$', tone: 'gold', tag: 'even-vq' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Zagier’s Involution on x² + 4yz = p (One-Sentence Proof)',
        summary: 'Use two involutions on the finite set S = {(x,y,z) ∈ ℤ>0³ : x² + 4yz = p} to force a fixed point with y = z!',
        steps: [
          {
            label: '1. Define the finite windmill set S for p = 4k + 1',
            math: ['S := \\bigl\\{(x, y, z) \\in \\mathbb{Z}_{>0}^3 : x^2 + 4yz = p\\bigr\\}'],
            note: 'Because $x^2 < p$ and $4yz < p$, $S$ is finite, and $S$ contains $(1, 1, k)$ since $1^2 + 4(1)(k) = 4k + 1 = p$.',
            tag: 'zag-set',
            chips: [{ text: '$|S| < \\infty$, $(1, 1, k) \\in S$', tone: 'blue', tag: 'zag-set' }],
          },
          {
            label: '2. Zagier’s piecewise involution has UNIQUE fixed point (1, 1, k)',
            math: ['f(x, y, z) := \\begin{cases} (x + 2z,\\; z,\\; y - x - z) & x < y - z, \\\\ (2y - x,\\; y,\\; x - y + z) & y - z < x < 2y, \\\\ (x - 2y,\\; x - y + z,\\; y) & x > 2y \\end{cases}'],
            note: 'Boundary equalities $x = y - z$ (giving $p = (y + z)^2$) and $x = 2y$ (giving $p = 4y(y + z)$) cannot occur when $p$ is prime, so the three strict branches partition $S$. Direct algebra shows $f(f(x, y, z)) = (x, y, z)$ preserving $x^2 + 4yz = p$, and the middle branch fixes $(x, y, z)$ iff $x = y$, forcing $x(x + 4z) = p \\implies x = y = 1, z = k$! Hence $|S|$ is ODD!',
            isKeyManipulation: true,
            tag: 'zag-inv',
            chips: [{ text: '1 fixed pt $\\implies |S|$ is odd!', tone: 'green', tag: 'zag-inv' }],
          },
          {
            label: '3. Simple swap (x, y, z) ↦ (x, z, y) must also have a fixed point',
            math: ['g(x, y, z) := (x, z, y) \\text{ is an involution on odd } |S| \\implies \\exists\\, (x, y, y) \\in S \\implies p = x^2 + (2y)^2'],
            note: 'Any involution on a set of odd cardinality MUST have at least one fixed point $(x, y, y)$, instantly producing $p = x^2 + (2y)^2$!',
            tag: 'zag-done',
            chips: [{ text: '$p = x^2 + (2y)^2$', tone: 'gold', tag: 'zag-done' }],
          },
        ],
      },
    ],
    takeaway:
      'A positive integer $n$ is a sum of two squares iff EVERY prime $q \\equiv 3 \\pmod{4}$ enters $n$ with an EVEN exponent, and primes $p \\equiv 1 \\pmod{4}$ have a UNIQUE representation up to signs and swap!',
    pitfall:
      'Do NOT reject odd powers of $2$ in the general criterion: $2 = 1^2 + 1^2$ is itself a sum of two squares, so $v_2(n)$ can be ANY nonnegative integer (even OR odd), ONLY primes $q \\equiv 3 \\pmod{4}$ must have even exponent!',
    relations: [
      { kind: 'requires', target: '9/lem-9.17' },
      { kind: 'requires', target: '9/thm-9.14' },
      { kind: 'requires', target: '9/thm-9.16' },
      { kind: 'motivates', target: '9/l3.3' },
      { kind: 'motivates', target: '11/thm-11.17' },
    ],
  },
  {
    id: 'thm-9.20',
    chapter: 9,
    badge: 'Thm 9.20',
    title: 'The Jacobi Symbol & Extended Quadratic Reciprocity',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 335,
    source: 'Curriculum Pillar · Factor-Free Reciprocity',
    statement:
      'For any integer $a$ and positive odd integer $n = p_1^{e_1} \\cdots p_r^{e_r}$, define the Jacobi symbol $\\left(\\frac{a}{n}\\right) := \\prod_{i=1}^r \\left(\\frac{a}{p_i}\\right)^{e_i}$ (with $\\left(\\frac{a}{1}\\right) = 1$). Then $\\left(\\frac{a}{n}\\right)$ is completely multiplicative in both $a$ and $n$, depends only on $a \\bmod n$, and for all coprime positive odd integers $m, n$ obeys the identical supplements and reciprocity law: $\\left(\\frac{-1}{n}\\right) = (-1)^{(n-1)/2}$, $\\left(\\frac{2}{n}\\right) = (-1)^{(n^2-1)/8}$, and $\\left(\\frac{m}{n}\\right)\\left(\\frac{n}{m}\\right) = (-1)^{\\frac{m-1}{2}\\cdot\\frac{n-1}{2}}$.',
    keyIdea:
      'For odd integers $u, v$, the maps $u \\mapsto \\frac{u-1}{2} \\bmod 2$ and $u \\mapsto \\frac{u^2-1}{8} \\bmod 2$ turn multiplication into addition mod $2$; lifting every prime reciprocity sign verbatim to arbitrary odd composite denominators without ever factoring!',
    steps: [
      {
        label: '1. Multiplicative Definition & Periodicity Modulo n',
        math: [
          '\\left(\\frac{a}{n}\\right) = \\prod_{i=1}^r \\left(\\frac{a}{p_i}\\right)^{e_i}, \\qquad \\left(\\frac{ab}{n}\\right) = \\left(\\frac{a}{n}\\right)\\left(\\frac{b}{n}\\right), \\qquad \\left(\\frac{a}{mn}\\right) = \\left(\\frac{a}{m}\\right)\\left(\\frac{a}{n}\\right)',
          'a \\equiv b \\pmod{n} \\implies \\forall i,\\; a \\equiv b \\pmod{p_i} \\implies \\left(\\frac{a}{n}\\right) = \\left(\\frac{b}{n}\\right)',
        ],
        note: 'Complete multiplicativity in both slots follows directly from grouping the prime factorizations of $m, n$ and using the multiplicativity of each Legendre symbol (Def 9.11).',
        tag: 'jacobi-def',
        chips: [{ text: 'Bimultiplicative & periodic mod $n$', tone: 'blue', tag: 'jacobi-def' }],
      },
      {
        label: '2. Prove Both Supplements via Odd-Integer Additive Homomorphisms',
        math: [
          '\\frac{uv - 1}{2} - \\frac{u - 1}{2} - \\frac{v - 1}{2} = \\frac{(u - 1)(v - 1)}{2} \\equiv 0 \\pmod{2} \\implies \\left(\\frac{-1}{n}\\right) = (-1)^{(n-1)/2}',
          '\\frac{(uv)^2 - 1}{8} - \\frac{u^2 - 1}{8} - \\frac{v^2 - 1}{8} = \\frac{(u^2 - 1)(v^2 - 1)}{8} \\equiv 0 \\pmod{2} \\implies \\left(\\frac{2}{n}\\right) = (-1)^{(n^2-1)/8}',
        ],
        note: 'Because $u, v$ are odd, $2 \\mid (u - 1)$ and $2 \\mid (v - 1)$ make $(u-1)(v-1)/2$ even, while $8 \\mid (u^2 - 1)$ and $8 \\mid (v^2 - 1)$ make $(u^2-1)(v^2-1)/8$ even (in fact divisible by $8$)! Induction over $n = \\prod p_i^{e_i}$ proves both supplements from Theorem 9.14.',
        isKeyManipulation: true,
        tag: 'supplements',
        chips: [{ text: '$\\frac{uv-1}{2} \\equiv \\frac{u-1}{2} + \\frac{v-1}{2} \\pmod{2}$', tone: 'green', tag: 'supplements' }],
      },
      {
        label: '3. Lift Prime Quadratic Reciprocity to Odd Coprime m, n',
        math: [
          '\\left(\\frac{m}{n}\\right)\\left(\\frac{n}{m}\\right) = \\prod_{i, j} \\left[\\left(\\frac{p_i}{q_j}\\right)\\left(\\frac{q_j}{p_i}\\right)\\right]^{e_i f_j} = (-1)^{\\sum_{i, j} e_i f_j \\frac{p_i - 1}{2}\\frac{q_j - 1}{2}} = (-1)^{\\frac{m-1}{2}\\cdot\\frac{n-1}{2}}',
        ],
        note: 'Applying prime Quadratic Reciprocity (Thm 9.15) to every pair $(p_i, q_j)$ produces the product $\\bigl(\\sum_i e_i \\frac{p_i - 1}{2}\\bigr)\\bigl(\\sum_j f_j \\frac{q_j - 1}{2}\\bigr) \\equiv \\frac{m-1}{2}\\cdot\\frac{n-1}{2} \\pmod{2}$ by Step 2!',
        isKeyManipulation: true,
        tag: 'extended-qr',
        chips: [{ text: 'Flip without factoring!', tone: 'gold', tag: 'extended-qr' }],
      },
      {
        label: '4. Fast Factor-Free Computation & Crucial Non-Residue Warning',
        math: [
          '\\left(\\frac{219}{383}\\right) = -\\left(\\frac{383}{219}\\right) = -\\left(\\frac{4 \\cdot 41}{219}\\right) = -\\left(\\frac{41}{219}\\right) = -\\left(\\frac{219}{41}\\right) = -\\left(\\frac{14}{41}\\right) = -\\left(\\frac{7}{41}\\right) = -\\left(\\frac{41}{7}\\right) = -\\left(\\frac{-1}{7}\\right) = +1',
          '\\text{WARNING: } \\left(\\frac{2}{15}\\right) = \\left(\\frac{2}{3}\\right)\\left(\\frac{2}{5}\\right) = (-1)(-1) = +1, \\quad \\text{yet } x^2 \\equiv 2 \\pmod{15} \\text{ has NO solution!}',
        ],
        note: 'We evaluated $\\left(\\frac{219}{383}\\right) = +1$ (since $383$ is prime, $219$ IS a square mod $383$!) without ever factoring $219 = 3 \\cdot 73$, only pulling out powers of $2$!',
        tag: 'fast-eval',
        chips: [{ text: '$\\left(\\frac{2}{15}\\right) = +1$ yet non-QR!', tone: 'red', tag: 'fast-eval' }],
      },
    ],
    takeaway:
      'To compute a Legendre symbol $\\left(\\frac{a}{p}\\right)$ quickly, treat it as a Jacobi symbol: reduce mod the denominator, pull out powers of $2$, and flip odd numbers immediately without wasting time factoring composite numerators!',
    pitfall:
      'For composite odd $n$, $\\left(\\frac{a}{n}\\right) = -1$ DOES prove $a$ is a quadratic non-residue mod $n$, but $\\left(\\frac{a}{n}\\right) = +1$ does NOT prove $a$ is a quadratic residue (an even number of $-1$ Legendre factors cancel, as in $\\left(\\frac{2}{15}\\right) = (-1)(-1) = +1$)!',
    relations: [
      { kind: 'requires', target: '9/def-9.11' },
      { kind: 'requires', target: '9/thm-9.14' },
      { kind: 'requires', target: '9/thm-9.15' },
    ],
  },
];
