import type { ProofItemData } from './types';

/**
 * Chapter 9 Theory Items (23 items):
 * def-9.1 through thm-9.24 (skipping 9.19), including 5 LIVE modules: thm-9.8 (primitive-root-cycle), thm-9.12 (qr-mirror-symmetry), lem-9.13 (gauss-qr-lemma), thm-9.15 (eisenstein-qr), and lem-9.17 (thue-pigeonhole).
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 318,
    statement:
      'Let $n \\ge 1$ be an integer and let $a \\in \\mathbb{Z}$ satisfy $\\gcd(a, n) = 1$. The multiplicative order of $a$ modulo $n$, denoted $\\operatorname{ord}_n(a)$, is the least positive integer $k \\ge 1$ such that $a^k \\equiv 1 \\pmod{n}$. Because $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$ by Euler\'s Theorem (Thm 5.10), the set $S := \\{m \\in \\mathbb{Z}_{>0} : a^m \\equiv 1 \\pmod{n}\\}$ is nonempty, so the Well-Ordering Principle (Def 1.1) guarantees that $\\operatorname{ord}_n(a)$ exists and satisfies $1 \\le \\operatorname{ord}_n(a) \\le \\varphi(n)$. (For $n = 1$, every integer satisfies $a^1 \\equiv 1 \\pmod{1}$, so $\\operatorname{ord}_1(a) = 1$.)',
    keyIdea:
      'Replace Euler’s universal exponent $\\varphi(n)$ with the exact minimal period $k = \\operatorname{ord}_n(a)$, whose existence is guaranteed by the Well-Ordering Principle.',
    steps: [
      {
        label: '1. Well-definedness via Euler’s Theorem and Well-Ordering',
        math: ['S := \\{m \\ge 1 : a^m \\equiv 1 \\pmod{n}\\}, \\qquad \\gcd(a, n) = 1 \\xRightarrow{\\text{Thm 5.10}} a^{\\varphi(n)} \\equiv 1 \\pmod{n} \\implies S \\neq \\emptyset'],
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
        note: 'Because $a^4 \\equiv 1 \\pmod{3}$ and $a^4 \\equiv 1 \\pmod{5}$ for all coprime $a$, CRT caps every unit modulo $15$ at order $\\le \\lambda(15) = \\operatorname{lcm}(2, 4) = 4 < \\varphi(15) = 8$ (Thm 5.17).',
        isKeyManipulation: true,
        tag: 'mod15-ex',
        chips: [{ text: '$\\max \\operatorname{ord}_{15}(a) = 4 < 8$', tone: 'gold', tag: 'mod15-ex' }],
      },
    ],
    pitfall:
      'First, $\\operatorname{ord}_n(a)$ is defined only when $\\gcd(a, n) = 1$. Whenever $\\gcd(a, n) > 1$, no positive power $a^k$ can ever be congruent to $1 \\pmod{n}$.\n\nSecond, checking $a^m \\equiv 1 \\pmod{n}$ proves only $\\operatorname{ord}_n(a) \\mid m$. You cannot claim $\\operatorname{ord}_n(a) = m$ until every proper divisor of $m$ is ruled out.',
    takeaway:
      'Verify $\\gcd(a, n) = 1$ before writing $\\operatorname{ord}_n(a)$, and distinguish between Euler’s upper bound $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$ and the exact order $\\operatorname{ord}_n(a)$, which can be strictly smaller for composite moduli.',
  },
  {
    id: 'thm-9.2',
    chapter: 9,
    badge: 'Thm 9.2',
    title: 'Fundamental Order Divisibility Theorem',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 319,
    statement:
      'Let $n \\ge 1$ and $a \\in \\mathbb{Z}$ with $\\gcd(a, n) = 1$, and set $k = \\operatorname{ord}_n(a)$. Then: (1) Divisibility Criterion: For any integer $m \\ge 0$, $a^m \\equiv 1 \\pmod{n}$ if and only if $k \\mid m$; in particular $\\operatorname{ord}_n(a) \\mid \\varphi(n)$ (and viewing $a^{-1}$ as the inverse of $a$ modulo $n$, $a^m \\equiv 1 \\pmod{n} \\iff k \\mid m$ holds for all $m \\in \\mathbb{Z}$ with $\\operatorname{ord}_n(a^{-1}) = \\operatorname{ord}_n(a)$). (2) Exact Periodicity: For $i, j \\ge 0$, $a^i \\equiv a^j \\pmod{n} \\iff i \\equiv j \\pmod{k}$, so $1, a, a^2, \\dots, a^{k-1}$ are pairwise incongruent modulo $n$. (3) Order of a Power: For every integer $m \\ge 1$, $\\operatorname{ord}_n(a^m) = \\frac{k}{\\gcd(m, k)}$. (4) Coprime-Order Multiplication: If $\\gcd(b, n) = 1$ and $\\ell = \\operatorname{ord}_n(b)$ satisfies $\\gcd(k, \\ell) = 1$, then $\\operatorname{ord}_n(ab) = k\\ell$.',
    keyIdea:
      'Dividing $m$ by $k$ via the Division Algorithm converts $a^m \\equiv 1 \\pmod{n}$ into $k \\mid m$, from which periodicity, the power-order formula $\\frac{k}{\\gcd(m, k)}$, and coprime-order multiplication all follow by Euclid’s Lemma.',
    steps: [
      {
        label: '1. Divisibility Criterion via Division Algorithm m = qk + r',
        math: [
          'm = qk + r \\; (0 \\le r < k) \\implies a^m = (a^k)^q a^r \\equiv a^r \\pmod{n}',
          'a^m \\equiv 1 \\pmod{n} \\iff a^r \\equiv 1 \\pmod{n} \\iff r = 0 \\iff k \\mid m',
        ],
        note: 'Write $m = qk + r$ with $0 \\le r < k$: minimality of $k$ forces $r = 0$, while conversely $k \\mid m$ gives $a^m = (a^k)^{m/k} \\equiv 1 \\pmod{n}$. Applying this to $m = \\varphi(n)$ yields $k \\mid \\varphi(n)$.\n\nFor $m < 0$, write $a^{-|m|} := (a^{-1})^{|m|}$ and multiply by $a^{|m|}$ to get $(a^{-1})^{|m|} \\equiv 1 \\iff a^{|m|} \\equiv 1 \\pmod{n}$. This proves $\\operatorname{ord}_n(a^{-1}) = \\operatorname{ord}_n(a)$ and extends $a^m \\equiv 1 \\iff k \\mid m$ to all $m \\in \\mathbb{Z}$.',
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
        math: [
          'g := \\gcd(m, k),\\; d := \\operatorname{ord}_n(a^m): \\qquad (a^m)^{k/g} = (a^k)^{m/g} \\equiv 1 \\pmod{n} \\implies d \\mid \\frac{k}{g}',
          'a^{md} = (a^m)^d \\equiv 1 \\pmod{n} \\implies k \\mid md \\implies \\frac{k}{g} \\mid \\frac{m}{g}\\,d \\xRightarrow{\\text{Thm 1.8(d)}} \\frac{k}{g} \\mid d',
        ],
        note: 'Set $g = \\gcd(m, k)$ and $d = \\operatorname{ord}_n(a^m)$. Both $k/g$ and $m/g$ are integers with $\\gcd(k/g, m/g) = 1$ (Thm 1.8(b)), so Euclid’s Lemma (Thm 1.8(d)) forces $(k/g) \\mid d$, and mutual divisibility pins $d = k/g$.',
        isKeyManipulation: true,
        tag: 'pow-ord',
        chips: [{ text: '$\\operatorname{ord}_n(a^m) = \\frac{k}{\\gcd(m,k)}$', tone: 'gold', tag: 'pow-ord' }],
      },
      {
        label: '4. Coprime-Order Multiplication: gcd(k, ℓ) = 1 ⇒ ordₙ(ab) = kℓ',
        math: [
          'h := \\operatorname{ord}_n(ab): \\qquad (ab)^{k\\ell} = (a^k)^\\ell (b^\\ell)^k \\equiv 1 \\pmod{n} \\implies h \\mid k\\ell',
          '1 \\equiv \\bigl((ab)^h\\bigr)^\\ell = a^{\\ell h}(b^\\ell)^h \\equiv a^{\\ell h} \\pmod{n} \\implies k \\mid \\ell h \\xRightarrow{\\text{Thm 1.8(d)}} k \\mid h',
          '\\text{Symmetrically } \\ell \\mid h; \\qquad \\gcd(k, \\ell) = 1 \\xRightarrow{\\text{Thm 1.8(c)}} k\\ell \\mid h \\implies h = k\\ell',
        ],
        note: 'Let $h = \\operatorname{ord}_n(ab)$. With $\\gcd(k, \\ell) = 1$, Euclid’s Lemma (Thm 1.8(d)) gives $k \\mid h$ and symmetrically $\\ell \\mid h$, so Theorem 1.8(c) forces $k\\ell \\mid h$ and hence $h = k\\ell$. Coprimality is vital: $\\operatorname{ord}_{15}(4) = \\operatorname{ord}_{15}(11) = 2$, yet $\\operatorname{ord}_{15}(44) = 2 \\neq 4$.',
        tag: 'coprime-prod',
        chips: [{ text: '$\\gcd(k, \\ell) = 1 \\implies \\operatorname{ord}_n(ab) = k\\ell$', tone: 'violet', tag: 'coprime-prod' }],
      },
    ],
    pitfall:
      'Never assume $\\operatorname{ord}_n(ab) = \\operatorname{ord}_n(a)\\operatorname{ord}_n(b)$ without first verifying $\\gcd(\\operatorname{ord}_n(a), \\operatorname{ord}_n(b)) = 1$.\n\nWhen two orders share a common factor, cancellation can shrink the product’s order sharply. For instance, $\\operatorname{ord}_7(2) = 3$ and $\\operatorname{ord}_7(4) = 3$, yet $\\operatorname{ord}_7(2 \\cdot 4) = \\operatorname{ord}_7(1) = 1 \\neq 9$.',
    takeaway:
      'Theorem 9.2 is the workhorse of multiplicative number theory: it converts every exponent congruence $a^m \\equiv 1 \\pmod{n}$ into exact divisibility $\\operatorname{ord}_n(a) \\mid \\gcd(m, \\varphi(n))$, linking exponents directly to prime divisors.',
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
    interactiveBridge: 'concept-whiteboard',
    page: 320,
    statement:
      'For each integer $n \\ge 1$, the $n$-th cyclotomic polynomial is the monic polynomial whose roots are the $\\varphi(n)$ primitive $n$-th roots of unity in $\\mathbb{C}$: $\\Phi_n(X) := \\prod_{\\substack{1 \\le k \\le n \\\\ \\gcd(k, n) = 1}} (X - e^{2\\pi i k/n})$. Grouping all $n$-th roots of unity $e^{2\\pi i j/n}$ by their exact order $d = n/\\gcd(j, n) \\mid n$ yields $X^n - 1 = \\prod_{d \\mid n} \\Phi_d(X)$. By induction on $n$ via monic polynomial division, each $\\Phi_n(X) \\in \\mathbb{Z}[X]$ is monic of degree $\\varphi(n)$, with explicit Möbius formula $\\Phi_n(X) = \\prod_{d \\mid n} (X^d - 1)^{\\mu(n/d)}$, and $\\Phi_1(0) = -1$ while $\\Phi_n(0) = +1$ for all $n \\ge 2$.',
    keyIdea:
      'Partition all $n$-th roots of unity by their exact multiplicative order $d \\mid n$ so that $X^n - 1 = \\prod_{d \\mid n} \\Phi_d(X)$ forces every $\\Phi_n(X)$ to be monic with integer coefficients.',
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
        note: 'By induction, $\\prod_{d \\mid n,\\; d < n} \\Phi_d(X) \\in \\mathbb{Z}[X]$ is monic; dividing $X^n - 1$ by this monic product in $\\mathbb{Z}[X]$ (formalized later in Thm 10.2) matches the exact quotient in $\\mathbb{C}[X]$, forcing $\\Phi_n(X) \\in \\mathbb{Z}[X]$ with $\\deg \\Phi_n = \\varphi(n)$, while Möbius inversion (Thm 6.15) yields the closed product.',
        isKeyManipulation: true,
        tag: 'cyclo-int',
        chips: [{ text: '$\\Phi_n(X) \\in \\mathbb{Z}[X],\\; \\deg = \\varphi(n)$', tone: 'green', tag: 'cyclo-int' }],
      },
      {
        label: '3. Key small cases and constant term Φₙ(0) = ±1',
        math: ['\\Phi_1 = X - 1,\\; \\Phi_2 = X + 1,\\; \\Phi_4 = X^2 + 1,\\; \\Phi_6 = X^2 - X + 1; \\qquad \\Phi_n(0) = \\begin{cases} -1 & n = 1, \\\\ +1 & n \\ge 2 \\end{cases}'],
        note: 'Evaluating $X^n - 1 = \\prod_{d \\mid n} \\Phi_d(X)$ at $X = 0$ and inducting on $n$ fixes $\\Phi_n(0) = +1$ for all $n \\ge 2$, which implies $\\gcd(a, \\Phi_n(a)) = 1$ for every integer $a$.',
        tag: 'cyclo-vals',
        chips: [{ text: '$\\Phi_n(0) = +1\\; (n \\ge 2)$', tone: 'gold', tag: 'cyclo-vals' }],
      },
    ],
    pitfall:
      'Assuming every coefficient of $\\Phi_n(X)$ lies in $\\{-1, 0, 1\\}$ holds up to $n = 104$ and then breaks at $\\Phi_{105}(X)$ (the first index divisible by three distinct odd primes $3 \\cdot 5 \\cdot 7$), which carries $-2$ on $X^7$ and $X^{41}$. Note also that $\\Phi_1(0) = -1$, whereas $\\Phi_n(0) = +1$ for every $n \\ge 2$.',
    takeaway:
      'Every $a^n - 1$ factors over $\\mathbb{Z}$ as $\\prod_{d \\mid n} \\Phi_d(a)$, and $\\Phi_n(0) = \\pm 1$ guarantees that $\\Phi_n(a)$ is always coprime to $a$.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 321,
    statement:
      '(1) Let $p$ be a prime and let $a \\in \\mathbb{Z} \\setminus \\{1\\}$. If $q$ is any prime dividing $\\frac{a^p - 1}{a - 1} = a^{p-1} + a^{p-2} + \\dots + a + 1$, then either $q \\equiv 1 \\pmod{p}$ or $q = p$. (2) More generally, let $n \\ge 1$ and $a \\in \\mathbb{Z}$. If $q$ is any prime dividing $\\Phi_n(a)$, write $n = q^r m$ where $r = v_q(n) \\ge 0$ (Def 2.12) and $q \\nmid m$. Then $\\operatorname{ord}_q(a) = m$ and $q \\equiv 1 \\pmod{m}$. In particular, if $q \\nmid n$, then $\\operatorname{ord}_q(a) = n$ and $q \\equiv 1 \\pmod{n}$; consequently every prime divisor $q$ of $\\Phi_n(a)$ satisfies either $q \\equiv 1 \\pmod{n}$ or $q \\mid n$.',
    keyIdea:
      'Set $d = \\operatorname{ord}_q(a)$. When $q \\nmid n$, evaluating $(X^n - 1)/(X^d - 1)$ at $X = a$ forces $q \\mid (n/d) \\mid n$ if $d < n$, pinning $d = n$; when $n = q^r m$ with $r \\ge 1$, Frobenius modulo $q$ reduces $\\Phi_n(X) \\equiv \\Phi_m(X)^{\\varphi(q^r)} \\pmod{q}$ back to the $r = 0$ case.',
    steps: [
      {
        label: '1. Prime case Φₚ(a) = (aᵖ − 1)/(a − 1): d ∈ {1, p}',
        math: [
          'q \\mid \\frac{a^p - 1}{a - 1} \\implies \\gcd(a, q) = 1,\\; a^p \\equiv 1 \\pmod{q}',
          'd := \\operatorname{ord}_q(a) \\mid p \\implies d \\in \\{1, p\\}',
        ],
        note: 'Set $d = \\operatorname{ord}_q(a)$. If $d = p$, Fermat gives $p \\mid (q - 1)$, i.e., $q \\equiv 1 \\pmod{p}$. If $d = 1$, $a \\equiv 1 \\pmod{q}$ gives $0 \\equiv a^{p-1} + \\dots + a + 1 \\equiv p \\pmod{q}$, forcing $q = p$.',
        tag: 'prime-cyclo',
        chips: [{ text: '$q \\equiv 1 \\pmod{p}$ or $q = p$', tone: 'blue', tag: 'prime-cyclo' }],
      },
      {
        label: '2. General case r = 0 (q ∤ n): quotient polynomial locks d = n',
        math: [
          'q \\mid \\Phi_n(a) \\mid (a^n - 1) \\implies \\gcd(a, q) = 1,\\; \\operatorname{ord}_q(a) \\mid n',
          'd := \\operatorname{ord}_q(a) < n \\implies \\Phi_n(X) \\mid \\frac{X^n - 1}{X^d - 1} = 1 + X^d + \\dots + X^{n - d} \\implies 0 \\equiv \\frac{n}{d} \\pmod{q} \\; (\\bot)',
        ],
        note: 'Since $\\Phi_n(0) = \\pm 1$, $q \\mid \\Phi_n(a)$ forces $\\gcd(a, q) = 1$, and $\\Phi_n(a) \\mid (a^n - 1)$ gives $d := \\operatorname{ord}_q(a) \\mid n$. Suppose $d < n$.\n\nEvery cyclotomic factor of $X^d - 1$ has index strictly below $n$, so $\\Phi_n(X)$ divides $(X^n - 1)/(X^d - 1)$ in $\\mathbb{Z}[X]$, forcing $q \\mid (n/d) \\mid n$ against $q \\nmid n$. Thus $d = n \\mid (q - 1)$, giving $q \\equiv 1 \\pmod{n}$.',
        isKeyManipulation: true,
        tag: 'coprime-n',
        chips: [{ text: '$q \\nmid n \\implies \\operatorname{ord}_q(a) = n$', tone: 'green', tag: 'coprime-n' }],
      },
      {
        label: '3. General case n = qʳm (r ≥ 1): Frobenius mod q reduces to Φₘ(a)',
        math: [
          '\\Phi_m(X)^{q^r} \\equiv \\Phi_m(X^{q^r}) = \\Phi_n(X)\\,\\Phi_m(X^{q^{r-1}}) \\equiv \\Phi_n(X)\\,\\Phi_m(X)^{q^{r-1}} \\pmod{q}',
          '\\implies \\Phi_n(X) \\equiv \\Phi_m(X)^{q^{r-1}(q - 1)} = \\Phi_m(X)^{\\varphi(q^r)} \\pmod{q}',
        ],
        note: 'Since $q \\nmid m$, the roots of $\\Phi_m(X^{q^r})$ are precisely the roots of unity of exact order $m, qm, \\dots, q^r m$, while $\\Phi_m(X^{q^{r-1}})$ collects orders up to $q^{r-1}m$, giving $\\Phi_m(X^{q^r}) = \\Phi_n(X)\\,\\Phi_m(X^{q^{r-1}})$.\n\nApply Frobenius term by term in $\\mathbb{F}_q[X]$ and cancel the nonzero monic polynomial $\\Phi_m(X)^{q^{r-1}}$ in the integral domain $\\mathbb{F}_q[X]$ to obtain $\\Phi_n(X) \\equiv \\Phi_m(X)^{\\varphi(q^r)} \\pmod{q}$.\n\nEquivalently, at $X = a$, $q \\mid \\Phi_n(a)$ implies $q \\mid \\Phi_m(a)^{q^r}$ and hence $q \\mid \\Phi_m(a)$ without polynomial division. Applying the $r = 0$ case then yields $\\operatorname{ord}_q(a) = m$ and $q \\equiv 1 \\pmod{m}$.',
        isKeyManipulation: true,
        tag: 'frob-drop',
        chips: [{ text: '$\\Phi_n(X) \\equiv \\Phi_m(X)^{\\varphi(q^r)} \\pmod{q}$', tone: 'gold', tag: 'frob-drop' }],
      },
    ],
    pitfall:
      'Never drop the "$q \\mid n$" branch in Theorem 9.4: a prime divisor $q$ of $\\Phi_n(a)$ is forced to obey $q \\equiv 1 \\pmod{n}$ only when $q \\nmid n$. Primes dividing $n$ itself can divide $\\Phi_n(a)$ without being congruent to $1 \\pmod{n}$ (for instance, $\\Phi_3(4) = 4^2 + 4 + 1 = 21 = 3 \\cdot 7$ is divisible by $q = 3$).',
    takeaway:
      'Every prime divisor $q$ of $\\Phi_n(a)$ satisfies either $q \\equiv 1 \\pmod{n}$ or $q \\mid n$, providing an elementary Euclid-style method to produce infinitely many primes $q \\equiv 1 \\pmod{n}$.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 322,
    statement:
      'For all integers $a > 1$ and $n \\ge 1$, $n \\mid \\varphi(a^n - 1)$.',
    keyIdea:
      'Work modulo the composite integer $a^n - 1$ directly: every smaller positive power of $a$ minus $1$ lies strictly between $0$ and $a^n - 1$, locking $\\operatorname{ord}_{a^n - 1}(a) = n$, after which Theorem 9.2(1) yields $n \\mid \\varphi(a^n - 1)$.',
    steps: [
      {
        label: '1. Set M = aⁿ − 1 and verify gcd(a, M) = 1',
        math: ['M := a^n - 1 \\ge 1, \\qquad a \\cdot a^{n-1} - M = 1 \\implies \\gcd(a, M) = 1'],
        note: 'Setting $M = a^n - 1 \\ge 1$, the identity $a \\cdot a^{n-1} - M = 1$ proves $\\gcd(a, M) = 1$, so $\\operatorname{ord}_M(a)$ is well defined and satisfies $a^n \\equiv 1 \\pmod{M}$.',
        tag: 'set-m',
        chips: [{ text: '$\\gcd(a, M) = 1$', tone: 'blue', tag: 'set-m' }],
      },
      {
        label: '2. Size inequality forces exact order ordₘ(a) = n',
        math: ['a \\ge 2,\\; 1 \\le k < n \\implies 0 < a^k - 1 < M \\implies M \\nmid (a^k - 1) \\implies \\operatorname{ord}_M(a) = n'],
        note: 'For $n = 1$, $a^1 \\equiv 1 \\pmod{a - 1}$ gives $\\operatorname{ord}_M(a) = 1$; for $n \\ge 2$, no smaller positive exponent $k < n$ can make $a^k - 1$ a multiple of $M = a^n - 1$, locking $\\operatorname{ord}_M(a) = n$.',
        isKeyManipulation: true,
        tag: 'size-lock',
        chips: [{ text: '$\\operatorname{ord}_M(a) = n$', tone: 'green', tag: 'size-lock' }],
      },
      {
        label: '3. Apply Theorem 9.2(1) to conclude n | φ(aⁿ − 1)',
        math: ['n = \\operatorname{ord}_M(a) \\mid \\varphi(M) = \\varphi(a^n - 1)'],
        note: 'For example, $3^4 - 1 = 80$ has $\\varphi(80) = 32$, and indeed $4 \\mid 32$; the proof holds uniformly without factoring $a^n - 1$.',
        tag: 'div-phi',
        chips: [{ text: '$n \\mid \\varphi(a^n - 1)$', tone: 'gold', tag: 'div-phi' }],
      },
    ],
    pitfall:
      'Theorem 9.5 requires $a > 1$, since at $a = 1$ we get $a^n - 1 = 0$. It proves $n \\mid \\varphi(a^n - 1)$ for the composite modulus $a^n - 1$, not that $a^n - 1$ must have a prime factor $p \\equiv 1 \\pmod{n}$.\n\nRecall Zsigmondy’s exception $2^6 - 1 = 63 = 3^2 \\cdot 7$: here $6 \\mid \\varphi(63) = 36$ holds even though neither $3$ nor $7$ is congruent to $1 \\pmod{6}$.',
    takeaway:
      'Do not restrict multiplicative orders to prime moduli: choosing a composite modulus tailored to the expression (here $a^n - 1$) yields $n \\mid \\varphi(a^n - 1)$ directly without knowing any prime factors of $a^n - 1$.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 322,
    statement:
      'Let $n \\ge 1$. An integer $g$ with $\\gcd(g, n) = 1$ is called a primitive root modulo $n$ if $\\operatorname{ord}_n(g) = \\varphi(n)$. Equivalently, by Theorem 9.2(2), the powers $g, g^2, \\dots, g^{\\varphi(n)}$ run through a complete reduced residue system modulo $n$ (Def 4.4), so $(\\mathbb{Z}/n\\mathbb{Z})^\\times = \\langle g \\bmod n \\rangle$ is cyclic.',
    keyIdea:
      'A primitive root $g$ generates every coprime residue modulo $n$ as a power of $g$, showing that $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ is cyclic and turning modular multiplication into exponent addition modulo $\\varphi(n)$.',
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
        note: 'Every unit modulo $8$ has order dividing $2 < \\varphi(8) = 4$, because $X^2 - 1 \\equiv 0 \\pmod{8}$ has four solutions instead of at most two.',
        isKeyManipulation: true,
        tag: 'mod8-fail',
        chips: [{ text: '$x^2 \\equiv 1 \\pmod{8}$ has 4 roots', tone: 'gold', tag: 'mod8-fail' }],
      },
      {
        label: '3. Practical verification test for primitive root status',
        math: ['\\text{For } \\gcd(g, n) = 1:\\quad \\operatorname{ord}_n(g) = \\varphi(n) \\iff g^{\\varphi(n)/q} \\not\\equiv 1 \\pmod{n} \\quad \\text{for every prime } q \\mid \\varphi(n)'],
        note: 'Since $\\operatorname{ord}_n(g) \\mid \\varphi(n)$, any proper divisor of $\\varphi(n)$ divides $\\varphi(n)/q$ for some prime $q \\mid \\varphi(n)$, so checking those prime quotients suffices.',
        tag: 'prim-test',
        chips: [{ text: 'Check $g^{\\varphi(n)/q} \\not\\equiv 1 \\pmod{n}$', tone: 'green', tag: 'prim-test' }],
      },
    ],
    pitfall:
      'Checking $g^{\\varphi(n)} \\equiv 1 \\pmod{n}$ proves nothing because every unit satisfies Euler’s Theorem, and checking only $g^{\\varphi(n)/2} \\not\\equiv 1 \\pmod{n}$ misses odd prime divisors of $\\varphi(n)$.\n\nYou must verify $g^{\\varphi(n)/q} \\not\\equiv 1 \\pmod{n}$ for every prime $q \\mid \\varphi(n)$. Modulo $7$, for example, $6^3 \\equiv -1 \\not\\equiv 1$, yet $6^2 \\equiv 1$ rules out $6$ at $q = 3$.',
    takeaway:
      'To certify that $g$ is a primitive root modulo $n$, verify $\\gcd(g, n) = 1$ and check $g^{\\varphi(n)/q} \\not\\equiv 1 \\pmod{n}$ for every prime divisor $q$ of $\\varphi(n)$.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 323,
    statement:
      'Let $p$ be a prime and let $f(X) = c_d X^d + c_{d-1} X^{d-1} + \\dots + c_1 X + c_0 \\in \\mathbb{Z}[X]$ be a polynomial of degree $d \\ge 0$ with $p \\nmid c_d$. Then the congruence $f(x) \\equiv 0 \\pmod{p}$ has at most $d$ mutually incongruent solutions modulo $p$.',
    keyIdea:
      'Induct on the degree $d$ by dividing out a monic linear factor $(X - x_0)$ in $\\mathbb{Z}[X]$ and invoking Euclid’s Lemma for prime $p$.\n\nThis lean root bound over $\\mathbb{F}_p$ is the exact ingredient needed to prove primitive roots exist modulo $p$ in Theorem 9.8. Chapter 10 develops the full polynomial-ring theory in Theorem 10.7 and Theorem 10.24.',
    steps: [
      {
        label: '1. Base case d = 0 and trivial zero-root case',
        math: ['d = 0:\\quad f(X) = c_0 \\text{ with } p \\nmid c_0 \\implies f(x) \\equiv 0 \\pmod{p} \\text{ has } 0 \\le 0 \\text{ solutions}'],
        note: 'When $d = 0$, $p \\nmid c_0$ gives $0$ roots. For $d \\ge 1$, if $f(x) \\equiv 0 \\pmod{p}$ has no solutions, then $0 \\le d$ holds immediately.',
        tag: 'base-d0',
        chips: [{ text: '$d = 0 \\implies 0$ roots', tone: 'blue', tag: 'base-d0' }],
      },
      {
        label: '2. Factor out a root x₀ via monic division in ℤ[X]',
        math: ['f(x_0) \\equiv 0 \\pmod{p} \\implies f(X) = (X - x_0)f_1(X) + f(x_0), \\qquad \\deg f_1 = d - 1,\\; \\operatorname{lc}(f_1) = c_d'],
        note: 'Dividing by the monic polynomial $(X - x_0)$ stays strictly in $\\mathbb{Z}[X]$ and preserves the leading coefficient $c_d$ (so $p \\nmid c_d$).',
        isKeyManipulation: true,
        tag: 'factor-root',
        chips: [{ text: '$f(X) = (X - x_0)f_1(X) + f(x_0)$', tone: 'green', tag: 'factor-root' }],
      },
      {
        label: '3. Euclid’s Lemma splits roots and closes the induction',
        math: ['f(x) \\equiv (x - x_0)f_1(x) \\equiv 0 \\pmod{p} \\implies x \\equiv x_0 \\pmod{p} \\;\\lor\\; f_1(x) \\equiv 0 \\pmod{p} \\implies \\#\\text{roots} \\le 1 + (d - 1) = d'],
        note: 'Primality of $p$ (Lem 2.6) is essential here: over composite moduli such as $8$, zero divisors allow $X^2 - 1 \\equiv 0 \\pmod{8}$ to have $4 > 2$ roots.',
        isKeyManipulation: true,
        tag: 'euclid-split',
        chips: [{ text: '$\\#\\text{roots mod } p \\le \\deg f$', tone: 'gold', tag: 'euclid-split' }],
      },
    ],
    pitfall:
      'First, $p$ must be prime: over composite $8$, the quadratic $X^2 - 1 \\equiv 0 \\pmod{8}$ has four solutions $\\{1, 3, 5, 7\\}$.\n\nSecond, verify $p \\nmid c_d$. If $p$ divides every coefficient of $f$, then $f(x) \\equiv 0 \\pmod{p}$ is satisfied by all $p$ residues in $\\mathbb{F}_p$, exceeding $\\deg f$.',
    takeaway:
      'Lemma 9.7 provides the root bound ($X^d - 1 \\equiv 0 \\pmod{p}$ has at most $d$ roots) needed to prove $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ is cyclic; see Chapter 10 (Thm 10.7, Thm 10.24) for the full polynomial-ring machinery over $\\mathbb{F}_p$.',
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
      'Let $\\psi(d)$ count units of exact order $d$: Lagrange’s root bound forces $\\psi(d) \\le \\varphi(d)$ for every $d \\mid (p - 1)$, and subtracting from Gauss’s identity $\\sum_{d \\mid (p-1)} \\varphi(d) = p - 1$ forces $\\psi(d) = \\varphi(d)$ for every divisor $d$.',
    whyItWorks:
      'Partitioning the $p - 1$ nonzero residues modulo $p$ by their exact order $d \\mid (p - 1)$ yields counts $\\psi(d)$ summing to $p - 1$. Because $X^d - 1 \\equiv 0 \\pmod{p}$ has at most $d$ roots, each count obeys $\\psi(d) \\le \\varphi(d)$.\n\nGauss’s identity $\\sum_{d \\mid (p - 1)} \\varphi(d) = p - 1$ matches that exact total, so no divisor can fall short of $\\varphi(d)$. In particular, $\\psi(p - 1) = \\varphi(p - 1) \\ge 1$.',
    steps: [
      {
        label: '1. Partition {1, …, p − 1} by exact order d | (p − 1)',
        whyMove: 'Partition the $p - 1$ nonzero residues modulo $p$ by their exact multiplicative order $d \\mid (p - 1)$ so we can match each order count $\\psi(d)$ against Gauss’s totient identity.',
        lines: [
          {
            math: '\\psi(d) := \\#\\bigl\\{a \\in \\{1, 2, \\dots, p - 1\\} : \\operatorname{ord}_p(a) = d\\bigr\\} \\qquad (d \\mid (p - 1))',
            reason: 'By Theorem 9.2(1), every unit $a \\in (\\mathbb{Z}/p\\mathbb{Z})^\\times$ has a unique order $d$ dividing $\\varphi(p) = p - 1$.',
          },
          {
            math: '\\{1, 2, \\dots, p - 1\\} = \\bigsqcup_{d \\mid (p - 1)} \\{a : \\operatorname{ord}_p(a) = d\\} \\implies \\sum_{d \\mid (p - 1)} \\psi(d) = p - 1',
            reason: 'Disjoint order classes exhaust all $p - 1$ nonzero residues modulo $p$, fixing the total sum of $\\psi(d)$ at $p - 1$.',
            highlight: true,
          },
        ],
        math: ['\\psi(d) := \\#\\{a \\in \\{1, \\dots, p - 1\\} : \\operatorname{ord}_p(a) = d\\} \\implies \\sum_{d \\mid (p - 1)} \\psi(d) = p - 1'],
        note: 'By Theorem 9.2(1), every nonzero residue $a \\in \\{1, \\dots, p - 1\\}$ has a unique order $d = \\operatorname{ord}_p(a)$ dividing $\\varphi(p) = p - 1$, so the counts $\\psi(d)$ partition all $p - 1$ units and sum to $p - 1$.',
        tag: 'units',
        chips: [
          { text: '$\\sum_{d \\mid p-1} \\psi(d) = p - 1$', tone: 'blue', tag: 'units' },
          { text: 'Units $a \\in (\\mathbb{Z}/p\\mathbb{Z})^\\times$', tone: 'gold', tag: 'base' },
        ],
      },
      {
        label: '2. Prove ψ(d) ≤ φ(d) via Lagrange’s bound on Xᵈ − 1 ≡ 0 (mod p)',
        whyMove: 'Show $\\psi(d) \\le \\varphi(d)$ by capturing every root of $X^d - 1 \\equiv 0 \\pmod{p}$ inside the cyclic orbit of a single element $a$ of order $d$, using Lagrange’s root bound (Lem 9.7).',
        lines: [
          {
            math: '\\psi(d) = 0 \\implies 0 < \\varphi(d); \\qquad \\psi(d) \\ge 1 \\implies \\exists\\, a \\text{ with } \\operatorname{ord}_p(a) = d',
            reason: 'If no element has order $d$, the bound $\\psi(d) \\le \\varphi(d)$ is immediate; otherwise fix one witness $a$ of order $d$.',
          },
          {
            math: '\\bigl\\{1, a, a^2, \\dots, a^{d-1}\\bigr\\} \\subseteq \\bigl\\{x \\in \\mathbb{F}_p : x^d \\equiv 1 \\pmod{p}\\bigr\\}, \\qquad \\#\\text{roots} \\stackrel{\\text{Lem 9.7}}{\\le} d',
            reason: 'All $d$ powers of $a$ are distinct (Thm 9.2(2)) and satisfy $x^d \\equiv 1 \\pmod{p}$, saturating Lagrange’s upper bound of at most $d$ roots (Lemma 9.7).',
          },
          {
            math: '\\operatorname{ord}_p(a^k) = \\frac{d}{\\gcd(k, d)} = d \\iff \\gcd(k, d) = 1 \\implies \\psi(d) = \\varphi(d) \\;\\; \\bigl(\\text{hence } \\psi(d) \\le \\varphi(d)\\bigr)',
            reason: 'Every order-$d$ element must lie in $\\{1, a, \\dots, a^{d-1}\\}$, and Theorem 9.2(3) selects the $\\varphi(d)$ exponents coprime to $d$, giving $\\psi(d) = \\varphi(d)$ whenever $\\psi(d) \\ge 1$ and hence $\\psi(d) \\le \\varphi(d)$ in all cases.',
            highlight: true,
          },
        ],
        math: ['\\psi(d) \\ge 1,\\; \\operatorname{ord}_p(a) = d \\implies \\{x : x^d \\equiv 1 \\pmod{p}\\} = \\{1, a, a^2, \\dots, a^{d-1}\\}'],
        note: 'The $d$ powers $1, a, \\dots, a^{d-1}$ form an orbit of $d$ distinct roots of $X^d - 1 \\equiv 0 \\pmod{p}$, which has at most $d$ roots by Lemma 9.7; hence every element of order $d$ is $a^k$ with $\\operatorname{ord}_p(a^k) = d/\\gcd(k, d) = d \\iff \\gcd(k, d) = 1$, giving $\\psi(d) = \\varphi(d)$ (so $\\psi(d) \\le \\varphi(d)$ in all cases).',
        isKeyManipulation: true,
        tag: 'orbit',
        chips: [
          { text: 'Orbit $\\{1, a, \\dots, a^{d-1}\\}$', tone: 'violet', tag: 'orbit' },
          { text: '$\\psi(d) \\in \\{0, \\varphi(d)\\} \\implies \\psi(d) \\le \\varphi(d)$', tone: 'green', tag: 'order' },
        ],
      },
      {
        label: '3. Squeeze with Gauss’s divisor-sum identity ∑ φ(d) = p − 1',
        whyMove: 'Compare the sum of $\\psi(d)$ against Gauss’s identity $\\sum_{d \\mid (p - 1)} \\varphi(d) = p - 1$: a sum of nonnegative shortfalls equaling zero forces every single shortfall to vanish.',
        lines: [
          {
            math: '\\sum_{d \\mid (p - 1)} \\varphi(d) \\stackrel{\\text{Thm 6.10}}{=} p - 1 = \\sum_{d \\mid (p - 1)} \\psi(d), \\qquad \\varphi(d) - \\psi(d) \\ge 0',
            reason: 'Gauss’s divisor-sum identity matches Step 1’s total $p - 1$, while Step 2 guarantees every difference $\\varphi(d) - \\psi(d)$ is nonnegative.',
          },
          {
            math: '\\sum_{d \\mid (p - 1)} \\bigl(\\varphi(d) - \\psi(d)\\bigr) = 0 \\implies \\psi(d) = \\varphi(d) \\quad \\text{for every } d \\mid (p - 1)',
            reason: 'Nonnegative integers summing to $0$ must each be $0$, locking the exact order count $\\psi(d) = \\varphi(d)$ for every divisor $d$.',
            highlight: true,
          },
        ],
        math: ['\\sum_{d \\mid (p - 1)} \\big(\\varphi(d) - \\psi(d)\\big) = (p - 1) - (p - 1) = 0 \\implies \\psi(d) = \\varphi(d) \\quad (\\forall\\, d \\mid (p - 1))'],
        note: 'Each nonnegative shortfall $\\varphi(d) - \\psi(d) \\ge 0$ must vanish individually by Gauss’s identity (Thm 6.10). Every divisor $d \\mid (p - 1)$ therefore attains its exact quota $\\psi(d) = \\varphi(d)$ with zero units missed.',
        isKeyManipulation: true,
        tag: 'order',
        chips: [
          { text: '$\\psi(d) = \\varphi(d)$ for all $d \\mid p - 1$', tone: 'gold', tag: 'order' },
          { text: 'Zero shortfall ($\\varphi(d) - \\psi(d) = 0$)', tone: 'green', tag: 'missed' },
        ],
      },
      {
        label: '4. Verify ψ(p − 1) = φ(p − 1) ≥ 1 & cyclic generation',
        whyMove: 'Specialize the exact order formula $\\psi(d) = \\varphi(d)$ to the top divisor $d = p - 1$ to certify that at least one primitive root exists and generates all of $(\\mathbb{Z}/p\\mathbb{Z})^\\times$.',
        lines: [
          {
            math: 'd = p - 1 \\implies \\psi(p - 1) = \\varphi(p - 1) \\ge 1 \\implies \\exists\\, g \\in (\\mathbb{Z}/p\\mathbb{Z})^\\times \\text{ with } \\operatorname{ord}_p(g) = p - 1',
            reason: 'Since $p - 1 \\ge 1$, $\\varphi(p - 1) \\ge 1$ guarantees existence of a generator $g$ and counts all $\\varphi(p - 1)$ primitive roots modulo $p$.',
            highlight: true,
          },
          {
            math: '\\langle g \\rangle = \\{g^0, g^1, \\dots, g^{p-2}\\} = (\\mathbb{Z}/p\\mathbb{Z})^\\times \\qquad \\bigl(\\text{e.g. } p = 13:\\; \\varphi(12) = 4 \\text{ roots } \\{2, 6, 7, 11\\}\\bigr)',
            reason: 'Exact periodicity (Thm 9.2(2)) makes the $p - 1$ powers of $g$ sweep the entire multiplicative group, proving $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ is cyclic.',
          },
        ],
        math: ['\\psi(p - 1) = \\varphi(p - 1) \\ge 1 \\implies \\exists\\, g \\in (\\mathbb{Z}/p\\mathbb{Z})^\\times \\text{ with } \\langle g \\rangle = (\\mathbb{Z}/p\\mathbb{Z})^\\times'],
        note: 'Setting $d = p - 1$ guarantees $\\psi(p - 1) = \\varphi(p - 1) \\ge 1$ primitive roots, proving $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ is cyclic (e.g. Fig 9.1 for $p = 13$: $\\{2, 6, 7, 11\\}$ have order $12$).',
        tag: 'verdict',
        chips: [{ text: '$\\varphi(p - 1) \\ge 1$ primitive roots', tone: 'green', tag: 'verdict' }],
      },
    ],
    pitfall:
      'Confusing the count of primitive roots modulo $p$ with $\\varphi(p) = p - 1$ overcounts drastically: there are $\\varphi(p - 1) = \\varphi(\\varphi(p))$ primitive roots, not $p - 1$.\n\nKeep in mind that Theorem 9.8 is non-constructive: certifying a concrete generator $g$ still requires verifying $g^{(p-1)/q} \\not\\equiv 1 \\pmod{p}$ for every prime $q \\mid (p - 1)$.',
    takeaway:
      'Pairing an upper bound ($\\psi(d) \\le \\varphi(d)$) with an exact sum identity ($\\sum \\psi(d) = \\sum \\varphi(d)$) proves existence and exact counts simultaneously, a template that recurs across finite-field algebra.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'both',
    page: 324,
    statement:
      'An integer $n \\ge 1$ possesses a primitive root if and only if $n \\in \\{1, 2, 4, p^k, 2p^k\\}$, where $p$ is an odd prime and $k \\ge 1$. Moreover, whenever a primitive root exists modulo $n$, there are exactly $\\varphi(\\varphi(n))$ primitive roots modulo $n$.',
    keyIdea:
      'Rule out $2^k$ ($k \\ge 3$) via the exponent cap $2^{k-2}$ modulo $2^k$ and coprime products $n = n_1 n_2$ ($n_1, n_2 \\ge 3$) via the CRT exponent cap $\\operatorname{lcm}(\\varphi(n_1), \\varphi(n_2)) \\le \\varphi(n)/2$; then lift a primitive root $g$ modulo $p$ satisfying $g^{p-1} \\not\\equiv 1 \\pmod{p^2}$ to all $p^k$, and adjust parity for $2p^k$.',
    steps: [
      {
        label: '1. Base cases n = 1, 2, 4 and failure for n = 2ᵏ (k ≥ 3)',
        math: ['k = 3:\\; a \\text{ odd} \\implies a^2 \\equiv 1 \\pmod{8}; \\qquad a^{2^{k-2}} = 1 + 2^k t \\implies a^{2^{k-1}} = 1 + 2^{k+1}t + 2^{2k}t^2 \\equiv 1 \\pmod{2^{k+1}}'],
        note: 'For $n \\in \\{1, 2, 4\\}$, generators are $1, 1, 3$. For $n = 2^k$ with $k \\ge 3$, induction gives $\\operatorname{ord}_n(a) \\le 2^{k-2} < 2^{k-1} = \\varphi(n)$, ruling out all $2^k$ ($k \\ge 3$).',
        tag: 'pow2-fail',
        chips: [{ text: '$a^{2^{k-2}} \\equiv 1 \\pmod{2^k}$', tone: 'blue', tag: 'pow2-fail' }],
      },
      {
        label: '2. Failure for coprime n = n₁n₂ (n₁, n₂ ≥ 3) via CRT exponent cap',
        math: ['2 \\mid \\gcd(\\varphi(n_1), \\varphi(n_2)) \\implies \\operatorname{lcm}(\\varphi(n_1), \\varphi(n_2)) \\le \\frac{\\varphi(n)}{2} < \\varphi(n) \\implies a^{\\operatorname{lcm}(\\varphi(n_1), \\varphi(n_2))} \\equiv 1 \\pmod{n}'],
        note: 'Any $n \\notin \\{1, 2, 4, p^k, 2p^k\\}$ is either $2^k$ with $k \\ge 3$, already ruled out in Step 1, or factors as $n = n_1 n_2$ with $\\gcd(n_1, n_2) = 1$ and $n_1, n_2 \\ge 3$ by splitting off a power of $2$ (at least $4$) or one odd prime power.\n\nBecause Euler’s totient is even for every integer $\\ge 3$, the Chinese Remainder Theorem (Thm 4.7) caps $\\operatorname{ord}_n(a)$ at $\\operatorname{lcm}(\\varphi(n_1), \\varphi(n_2)) \\le \\varphi(n)/2$ for every unit $a$, eliminating every remaining composite modulus.',
        isKeyManipulation: true,
        tag: 'crt-cap',
        chips: [{ text: '$\\operatorname{ord}_n(a) \\le \\varphi(n)/2$', tone: 'violet', tag: 'crt-cap' }],
      },
      {
        label: '3. Lift mod p → mod p² → mod pᵏ via binomial induction',
        math: ['g \\in \\{g_0, g_0 + p\\} \\text{ with } g^{p-1} \\not\\equiv 1 \\pmod{p^2} \\implies g^{p^{k-1}(p-1)} = 1 + p^k t_k \\quad (p \\nmid t_k)'],
        note: 'If $g_0^{p-1} \\equiv 1 \\pmod{p^2}$, then $(g_0 + p)^{p-1} \\equiv 1 - p g_0^{p-2} \\not\\equiv 1 \\pmod{p^2}$. Since $p \\ge 3$, every intermediate binomial coefficient is divisible by $p$, so its term is divisible by $p^{1 + 2k}$ ($1 + 2k \\ge k + 2$), while $pk \\ge 3k \\ge k + 2$.\n\nHence $(1 + p^k t_k)^p \\equiv 1 + p^{k+1} t_k \\pmod{p^{k+2}}$ advances the induction. Since $(p - 1) = \\operatorname{ord}_p(g) \\mid \\operatorname{ord}_{p^k}(g) \\mid p^{k-1}(p - 1)$, we have $\\operatorname{ord}_{p^k}(g) = p^{k_0}(p - 1)$ with $0 \\le k_0 \\le k - 1$.\n\nFor $k \\ge 2$, the $(k - 1)$-th equation $g^{p^{k-2}(p-1)} = 1 + p^{k-1} t_{k-1} \\not\\equiv 1 \\pmod{p^k}$ rules out every $k_0 \\le k - 2$, forcing $\\operatorname{ord}_{p^k}(g) = p^{k-1}(p - 1) = \\varphi(p^k)$.',
        isKeyManipulation: true,
        tag: 'pk-lift',
        chips: [{ text: '$g^{p-1} \\not\\equiv 1 \\pmod{p^2}$ lifts to all $p^k$', tone: 'green', tag: 'pk-lift' }],
      },
      {
        label: '4. Parity shift for 2pᵏ and exact count φ(φ(n))',
        math: ['g_1 := \\begin{cases} g & \\text{if } g \\text{ odd,} \\\\ g + p^k & \\text{if } g \\text{ even} \\end{cases} \\implies \\operatorname{ord}_{2p^k}(g_1) = \\varphi(2p^k); \\qquad \\#\\text{prim. roots} = \\varphi(\\varphi(n))'],
        note: 'Making $g_1$ odd preserves $g_1 \\equiv g \\pmod{p^k}$ and $\\gcd(g_1, 2p^k) = 1$. Since every power of odd $g_1$ is $1 \\pmod{2}$ automatically, CRT gives $\\operatorname{ord}_{2p^k}(g_1) = \\operatorname{ord}_{p^k}(g) = \\varphi(p^k) = \\varphi(2p^k)$.\n\nWhenever a generator $g$ exists, $\\operatorname{ord}_n(g^t) = \\varphi(n)$ holds if and only if $\\gcd(t, \\varphi(n)) = 1$, giving exactly $\\varphi(\\varphi(n))$ primitive roots.',
        tag: 'count-2pk',
        chips: [{ text: '$n \\in \\{1, 2, 4, p^k, 2p^k\\},\\; \\varphi(\\varphi(n))$', tone: 'gold', tag: 'count-2pk' }],
      },
    ],
    pitfall:
      'First, do not omit $n = 4$ or $n = 2p^k$ from the cyclic list $\\{1, 2, 4, p^k, 2p^k\\}$, and never include $n = 8$ or $4p$.\n\nSecond, do not assume every primitive root $g$ modulo $p$ lifts to $p^2$ on its own. Always check $g^{p-1} \\not\\equiv 1 \\pmod{p^2}$: modulo $5$, $g = 7$ is primitive yet $7^4 = 2401 \\equiv 1 \\pmod{25}$, so $7$ fails modulo $25$ while $7 + 5 = 12$ lifts to every $5^k$.',
    takeaway:
      'Keep the cyclic classification $\\{1, 2, 4, p^k, 2p^k\\}$, the exact count $\\varphi(\\varphi(n))$, and the lifting criterion $g^{p-1} \\not\\equiv 1 \\pmod{p^2}$ ready whenever an argument invokes a primitive root modulo a non-prime $n$.',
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
    title: 'Modular Indices (Discrete Logarithms)',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 326,
    statement:
      'Suppose $n \\ge 2$ possesses a primitive root $g$ (i.e., $n \\in \\{2, 4, p^k, 2p^k\\}$ by Thm 9.9). For every integer $a$ with $\\gcd(a, n) = 1$, there exists a unique integer $t \\in \\{0, 1, \\dots, \\varphi(n) - 1\\}$ such that $g^t \\equiv a \\pmod{n}$, called the **index** (or discrete logarithm) of $a$ to the base $g$ modulo $n$ and written $\\operatorname{ind}_g a$. Indices satisfy the logarithm laws $\\operatorname{ind}_g 1 = 0$, $\\operatorname{ind}_g g = 1$, $\\operatorname{ind}_g(ab) \\equiv \\operatorname{ind}_g a + \\operatorname{ind}_g b \\pmod{\\varphi(n)}$, and $\\operatorname{ind}_g(a^k) \\equiv k\\operatorname{ind}_g a \\pmod{\\varphi(n)}$ for all $k \\ge 1$ (and for $n \\ge 3$, $\\operatorname{ind}_g(-1) = \\frac{\\varphi(n)}{2}$).',
    keyIdea:
      'A primitive root $g$ sets up a group isomorphism $\\operatorname{ind}_g : (\\mathbb{Z}/n\\mathbb{Z})^\\times \\xrightarrow{\\sim} \\mathbb{Z}/\\varphi(n)\\mathbb{Z}$ that converts modular multiplication into addition and modular powers into scalar multiples modulo $\\varphi(n)$, powering the $k$-th power residue theorem (Thm 9.22).',
    steps: [
      {
        label: '1. Well-defined bijection onto {0, 1, …, φ(n) − 1}',
        math: ['g^t \\equiv a \\pmod{n} \\quad (0 \\le t \\le \\varphi(n) - 1) \\iff t = \\operatorname{ind}_g a, \\qquad \\operatorname{ind}_g 1 = 0,\\; \\operatorname{ind}_g g = 1'],
        note: 'Because $\\operatorname{ord}_n(g) = \\varphi(n)$, the powers $g^0, g^1, \\dots, g^{\\varphi(n)-1}$ run through a reduced residue system modulo $n$ without repeats (Thm 9.2(2)), so every unit $a$ modulo $n$ has a unique index $\\operatorname{ind}_g a \\in \\{0, \\dots, \\varphi(n) - 1\\}$.',
        tag: 'ind-iso',
        chips: [{ text: '$\\operatorname{ind}_g : (\\mathbb{Z}/n\\mathbb{Z})^\\times \\xrightarrow{\\sim} \\mathbb{Z}/\\varphi(n)\\mathbb{Z}$', tone: 'blue', tag: 'ind-iso' }],
      },
      {
        label: '2. Discrete logarithm laws modulo φ(n)',
        math: [
          'g^{\\operatorname{ind}_g(ab)} \\equiv ab \\equiv g^{\\operatorname{ind}_g a + \\operatorname{ind}_g b} \\pmod{n} \\iff \\operatorname{ind}_g(ab) \\equiv \\operatorname{ind}_g a + \\operatorname{ind}_g b \\pmod{\\varphi(n)}',
          '\\operatorname{ind}_g(a^k) \\equiv k\\operatorname{ind}_g a \\pmod{\\varphi(n)}, \\qquad \\operatorname{ind}_g(-1) = \\frac{\\varphi(n)}{2} \\; (n \\ge 3)',
        ],
        note: 'Exact periodicity in Theorem 9.2(2) converts congruence of powers of $g$ modulo $n$ into congruence of exponents modulo $\\varphi(n)$, and induction gives the power law.\n\nFor $n \\ge 3$, $-1$ has exact order $2$, which forces $2\\operatorname{ind}_g(-1) \\equiv 0 \\pmod{\\varphi(n)}$ with $\\operatorname{ind}_g(-1) \\neq 0$, hence $\\operatorname{ind}_g(-1) = \\varphi(n)/2$.',
        isKeyManipulation: true,
        tag: 'kth-power',
        chips: [{ text: '$\\operatorname{ind}_g(a^k) \\equiv k\\operatorname{ind}_g a \\pmod{\\varphi(n)}$', tone: 'green', tag: 'kth-power' }],
      },
      {
        label: '3. Concrete index table mod 13 (g = 2, φ(13) = 12) and linearization',
        math: [
          '2^0\\!=\\!1,\\; 2^1\\!=\\!2,\\; 2^2\\!=\\!4,\\; 2^3\\!=\\!8,\\; 2^4\\!\\equiv\\!3,\\; 2^5\\!\\equiv\\!6,\\; 2^6\\!\\equiv\\!12,\\; 2^7\\!\\equiv\\!11,\\; 2^8\\!\\equiv\\!9,\\; 2^9\\!\\equiv\\!5,\\; 2^{10}\\!\\equiv\\!10,\\; 2^{11}\\!\\equiv\\!7',
          'x^4 \\equiv 3 \\pmod{13} \\iff 4\\operatorname{ind}_2 x \\equiv 4 \\pmod{12} \\iff \\operatorname{ind}_2 x \\in \\{1, 4, 7, 10\\} \\iff x \\equiv 2, 3, 11, 10 \\pmod{13}',
        ],
        note: 'From the base-$g$ table for $g = 2$ modulo $13$, $\\operatorname{ind}_2 3 = 4$ and $\\operatorname{ind}_2 5 = 9$ verify multiplication directly: $4 + 9 = 13 \\equiv 1 = \\operatorname{ind}_2 2 \\pmod{12}$, matching $3 \\cdot 5 = 15 \\equiv 2$.\n\nSimilarly, $x^4 \\equiv 3 \\pmod{13}$ linearizes to $4\\operatorname{ind}_2 x \\equiv 4 \\pmod{12}$, which previews the general $k$-th power residue criterion proved later in Theorem 9.22.',
        tag: 'mod13-ex',
        chips: [{ text: 'Index table linearizes $x^k \\equiv a \\pmod{n}$', tone: 'gold', tag: 'mod13-ex' }],
      },
    ],
    pitfall:
      'Modular indices $\\operatorname{ind}_g a$ obey arithmetic modulo $\\varphi(n)$, never modulo $n$. They are defined only when $n \\in \\{2, 4, p^k, 2p^k\\}$ admits a primitive root $g$ and $\\gcd(a, n) = 1$.\n\nAlso never write $\\operatorname{ind}_g(a + b) \\equiv \\operatorname{ind}_g a + \\operatorname{ind}_g b$: indices linearize multiplication, not addition.',
    takeaway:
      'Use $\\operatorname{ind}_g$ as a modular logarithm base $g$ whose values live modulo $\\varphi(n)$; Theorem 9.22 applies it to turn any $k$-th power congruence $x^k \\equiv a \\pmod{n}$ into a linear congruence modulo $\\varphi(n)$.',
    relations: [
      { kind: 'requires', target: '9/def-9.6' },
      { kind: 'requires', target: '9/thm-9.9' },
      { kind: 'motivates', target: '9/thm-9.12' },
    ],
  },
  {
    id: 'thm-9.22',
    chapter: 9,
    badge: 'Thm 9.22',
    title: 'Power Residue & k-th Root Criterion via Modular Indices',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    source: 'Burton §8.4 Thm 8.11–8.12 (Index Calculus)',
    statement:
      'Let $n \\in \\{2, 4, p^e, 2p^e\\}$ ($p$ odd prime, $e \\ge 1$) be a modulus possessing a primitive root $g$ (Thm 9.9), let $k \\ge 1$, and let $a \\in \\mathbb{Z}$ satisfy $\\gcd(a, n) = 1$. Set $d := \\gcd(k, \\varphi(n))$. Then the $k$-th power congruence $x^k \\equiv a \\pmod{n}$ is solvable if and only if $d \\mid \\operatorname{ind}_g a$, or equivalently $a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}$. Whenever solvable, $x^k \\equiv a \\pmod{n}$ has exactly $d$ incongruent solutions modulo $n$, and among the $\\varphi(n)$ units modulo $n$ there are precisely $\\frac{\\varphi(n)}{d}$ $k$-th power residues.',
    keyIdea:
      'Taking modular indices $\\operatorname{ind}_g$ converts the nonlinear power equation $x^k \\equiv a \\pmod{n}$ into the linear congruence $k\\operatorname{ind}_g x \\equiv \\operatorname{ind}_g a \\pmod{\\varphi(n)}$.\n\nLinear Congruence theory (Thm 4.5) then resolves it completely via $d = \\gcd(k, \\varphi(n))$, generalizing Euler’s Criterion ($k = 2, n = p$) to arbitrary $k$-th powers.',
    whyItWorks:
      'Because a primitive root $g$ identifies the multiplicative group $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ with the additive group $\\mathbb{Z}/\\varphi(n)\\mathbb{Z}$, raising $x \\equiv g^{\\operatorname{ind}_g x}$ to the $k$-th power simply multiplies its index by $k$ modulo $\\varphi(n)$.\n\nTesting whether $a$ is a $k$-th power therefore reduces immediately to checking divisibility by $d = \\gcd(k, \\varphi(n))$.',
    steps: [
      {
        label: '1. Linearize xᵏ ≡ a (mod n) via a Primitive Root',
        math: [
          'x \\equiv g^{\\operatorname{ind}_g x},\\; a \\equiv g^{\\operatorname{ind}_g a} \\pmod{n} \\quad \\bigl(\\operatorname{ind}_g x,\\; \\operatorname{ind}_g a \\in \\{0, \\dots, \\varphi(n) - 1\\}\\bigr)',
          'x^k \\equiv a \\pmod{n} \\iff g^{k\\operatorname{ind}_g x} \\equiv g^{\\operatorname{ind}_g a} \\pmod{n} \\iff k\\operatorname{ind}_g x \\equiv \\operatorname{ind}_g a \\pmod{\\varphi(n)}',
        ],
        note: 'Since $\\gcd(a, n) = 1$, every solution $x$ also satisfies $\\gcd(x, n) = 1$, so $x \\mapsto \\operatorname{ind}_g x$ is a bijection between units modulo $n$ and residues modulo $\\varphi(n)$; exact periodicity (Thm 9.2(2)) converts $g^{k\\operatorname{ind}_g x} \\equiv g^{\\operatorname{ind}_g a} \\pmod{n}$ into $k\\operatorname{ind}_g x \\equiv \\operatorname{ind}_g a \\pmod{\\varphi(n)}$.',
        tag: 'idx-lin',
        chips: [{ text: '$x^k \\equiv a \\iff k\\operatorname{ind}_g x \\equiv \\operatorname{ind}_g a \\pmod{\\varphi(n)}$', tone: 'blue', tag: 'idx-lin' }],
      },
      {
        label: '2. Apply Linear Congruence Solvability to Count d = gcd(k, φ(n)) Roots',
        math: [
          'd = \\gcd(k, \\varphi(n)):\\quad k\\operatorname{ind}_g x \\equiv \\operatorname{ind}_g a \\pmod{\\varphi(n)} \\text{ solvable} \\iff d \\mid \\operatorname{ind}_g a',
          '\\text{When } d \\mid \\operatorname{ind}_g a:\\quad \\operatorname{ind}_g x \\equiv \\operatorname{ind}_g x_0,\\; \\operatorname{ind}_g x_0 + \\frac{\\varphi(n)}{d},\\; \\dots,\\; \\operatorname{ind}_g x_0 + (d - 1)\\frac{\\varphi(n)}{d} \\pmod{\\varphi(n)}',
        ],
        note: 'By Linear Congruence solvability (Thm 4.5), $k\\operatorname{ind}_g x \\equiv \\operatorname{ind}_g a \\pmod{\\varphi(n)}$ has solutions if and only if $d \\mid \\operatorname{ind}_g a$. When it does, there are exactly $d$ incongruent indices modulo $\\varphi(n)$, yielding $d$ pairwise incongruent roots $x \\pmod{n}$.',
        isKeyManipulation: true,
        tag: 'idx-lin-sol',
        chips: [{ text: 'Solvable $\\iff d \\mid \\operatorname{ind}_g a$ ($d$ roots)', tone: 'green', tag: 'idx-lin-sol' }],
      },
      {
        label: '3. Eliminate the Primitive Root for a Direct Power Test',
        math: [
          'd \\mid \\operatorname{ind}_g a \\iff \\varphi(n) \\mid (\\operatorname{ind}_g a)\\cdot\\frac{\\varphi(n)}{d} \\iff g^{(\\operatorname{ind}_g a)\\,\\varphi(n)/d} \\equiv 1 \\pmod{n} \\iff a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}',
        ],
        note: 'Multiplying both sides of $d \\mid \\operatorname{ind}_g a$ by $\\varphi(n)/d$ turns index divisibility into $\\varphi(n) \\mid \\operatorname{ind}_g(a^{\\varphi(n)/d})$. By Theorem 9.2(1), this holds if and only if $a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}$, giving a solvability test that never requires finding $g$.',
        isKeyManipulation: true,
        tag: 'idx-free',
        chips: [{ text: '$x^k \\equiv a \\text{ solvable} \\iff a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}$', tone: 'gold', tag: 'idx-free' }],
      },
      {
        label: '4. Count All k-th Power Residues and Recover Euler’s Criterion',
        math: [
          '\\#\\{a \\in (\\mathbb{Z}/n\\mathbb{Z})^\\times : d \\mid \\operatorname{ind}_g a\\} = \\frac{\\varphi(n)}{d}; \\qquad n = p \\text{ odd},\\; k = 2 \\implies d = 2,\\; a^{(p-1)/2} \\equiv 1 \\pmod{p}',
        ],
        note: 'Exactly $\\varphi(n)/d$ values in $\\{0, \\dots, \\varphi(n) - 1\\}$ are multiples of $d$, giving $\\varphi(n)/d$ distinct $k$-th power residues modulo $n$. Specializing to $k = 2$ and odd prime $n = p$ recovers Euler’s Criterion in Theorem 9.12.\n\nFor instance, $x^3 \\equiv 5 \\pmod{13}$ has $d = \\gcd(3, 12) = 3$ and $5^4 = 625 \\equiv 1 \\pmod{13}$, yielding three cube roots: $7, 8,$ and $11$.',
        tag: 'idx-euler',
        chips: [{ text: '$\\varphi(n)/d$ power residues; $k=2 \\Rightarrow$ Euler', tone: 'violet', tag: 'idx-euler' }],
      },
    ],
    takeaway:
      'Whenever $n \\in \\{2, 4, p^e, 2p^e\\}$ and $\\gcd(a, n) = 1$, a single modular exponentiation $a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}$ ($d = \\gcd(k, \\varphi(n))$) settles $x^k \\equiv a \\pmod{n}$, yielding either $0$ or $d$ solutions.',
    pitfall:
      'Never apply $a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}$ when $n$ has no primitive root. For example, at $n = 8$ ($\\varphi(8) = 4$) and $k = 2$ ($d = 2$), $a = 3$ satisfies $3^{4/2} = 9 \\equiv 1 \\pmod{8}$, yet $x^2 \\equiv 3 \\pmod{8}$ has no solution because $(\\mathbb{Z}/8\\mathbb{Z})^\\times$ is not cyclic; decompose via CRT first.',
    relations: [
      { kind: 'requires', target: '9/thm-9.9' },
      { kind: 'requires', target: '9/def-9.10' },
      { kind: 'requires', target: '4/thm-4.5' },
      { kind: 'generalizes', target: '9/thm-9.12' },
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 326,
    statement:
      'Let $p$ be an odd prime and let $a \\in \\mathbb{Z}$ with $p \\nmid a$. We say that $a$ is a quadratic residue modulo $p$ (QR) if the congruence $x^2 \\equiv a \\pmod{p}$ has a solution $x \\in \\mathbb{Z}$, and a quadratic non-residue modulo $p$ (QNR) otherwise. The Legendre symbol $\\left(\\frac{a}{p}\\right)$ is defined for every $a \\in \\mathbb{Z}$ and odd prime $p$ by $\\left(\\frac{a}{p}\\right) := +1$ if $p \\nmid a$ and $a$ is a QR mod $p$, $-1$ if $p \\nmid a$ and $a$ is a QNR mod $p$, and $0$ if $p \\mid a$. Observe that for every $a \\in \\mathbb{Z}$, the number of solutions to $x^2 \\equiv a \\pmod{p}$ in $\\mathbb{F}_p$ is precisely $1 + \\left(\\frac{a}{p}\\right)$.',
    keyIdea:
      'Encode whether $x^2 \\equiv a \\pmod{p}$ is solvable as a value in $\\{-1, 0, +1\\}$ so that the exact number of square roots of $a$ in $\\mathbb{F}_p$ is always $1 + \\left(\\frac{a}{p}\\right)$.',
    steps: [
      {
        label: '1. Three-valued definition of the Legendre symbol (a/p)',
        math: ['\\left(\\frac{a}{p}\\right) := \\begin{cases} +1 & \\text{if } p \\nmid a \\text{ and } a \\text{ is a QR mod } p, \\\\ -1 & \\text{if } p \\nmid a \\text{ and } a \\text{ is a QNR mod } p, \\\\ 0 & \\text{if } p \\mid a \\end{cases}'],
        note: 'The Legendre symbol $\\left(\\frac{a}{p}\\right)$ is defined only when the denominator $p$ is an odd prime; it takes value $0$ when $p \\mid a$ and $\\pm 1$ otherwise.',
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
        note: 'Replacing root counts by $1 + \\left(\\frac{a}{p}\\right)$ converts finite-field curve point-counting problems (WE 9.26, L3.4) directly into algebraic character sums.',
        tag: 'char-bridge',
        chips: [{ text: '$\\sum_{a \\in \\mathbb{F}_p} \\left(\\frac{a}{p}\\right) = 0$', tone: 'gold', tag: 'char-bridge' }],
      },
    ],
    takeaway:
      'Keep the root-count indicator $1 + \\left(\\frac{a}{p}\\right)$ ready for counting points over $\\mathbb{F}_p$, and always factor composite moduli via CRT before testing quadratic solvability.',
    pitfall:
      'The Legendre symbol $\\left(\\frac{a}{p}\\right)$ is defined only for odd primes $p$. For composite $n = 15$, the product $\\left(\\frac{2}{3}\\right)\\left(\\frac{2}{5}\\right) = (-1)(-1) = +1$, yet $x^2 \\equiv 2 \\pmod{15}$ has no solution because $2$ is a non-residue modulo both $3$ and $5$.',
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
      'Write $a \\equiv g^k \\pmod{p}$ via a primitive root $g$ (Thm 9.8): $a$ is a square if and only if $k$ is even, which is equivalent to $a^{(p-1)/2} \\equiv 1 \\pmod{p}$, establishing even bisection and complete multiplicativity together.',
    steps: [
      {
        label: '1. Express a ≡ gᵏ (mod p): QR ⇔ k even ⇔ half-power ≡ 1',
        whyMove: 'Represent any nonzero residue $a \\equiv g^k \\pmod{p}$ via a primitive root $g$ (Thm 9.8) so being a square becomes parity of the index $k$, which $a^{(p-1)/2} \\bmod p$ detects.',
        lines: [
          {
            math: 'p \\mid a \\implies \\left(\\frac{a}{p}\\right) = 0 \\equiv a^{(p-1)/2} \\pmod{p}; \\qquad p \\nmid a \\implies a \\equiv g^k \\pmod{p} \\; (0 \\le k \\le p - 2)',
            reason: 'When $p \\mid a$, both sides equal $0 \\pmod{p}$ since $(p - 1)/2 \\ge 1$ for odd prime $p$; for $p \\nmid a$, a primitive root $g$ assigns a unique index $k$ modulo $p - 1$.',
          },
          {
            math: 'a \\equiv x^2 = g^{2j} \\pmod{p} \\iff 2j \\equiv k \\pmod{p - 1} \\iff 2 \\mid k \\qquad (\\text{since } 2 \\mid (p - 1))',
            reason: 'Because $p - 1$ is even, $2j \\equiv k \\pmod{p - 1}$ is solvable if and only if $k$ is even.',
          },
          {
            math: 'a^{(p-1)/2} \\equiv g^{k(p-1)/2} \\equiv 1 \\pmod{p} \\iff (p - 1) \\mid \\frac{k(p - 1)}{2} \\iff 2 \\mid k \\iff \\left(\\frac{a}{p}\\right) = +1',
            reason: 'By Theorem 9.2(1), $g^{k(p-1)/2} \\equiv 1 \\pmod{p}$ holds precisely when $k$ is even, establishing the QR half of Euler’s Criterion.',
            highlight: true,
          },
        ],
        math: ['a \\equiv g^k \\pmod{p}:\\quad \\left(\\frac{a}{p}\\right) = 1 \\iff 2 \\mid k \\iff (p - 1) \\mid \\frac{k(p - 1)}{2} \\iff a^{(p-1)/2} \\equiv 1 \\pmod{p}'],
        note: 'If $p \\mid a$ both sides are $0$. For $p \\nmid a$, $g^{2j} \\equiv g^k \\iff 2j \\equiv k \\pmod{p-1}$, forcing $k = 2j$ (with $j$ chosen in $\\{0, \\dots, (p - 3)/2\\}$), so $a^{(p-1)/2} \\equiv (g^{p-1})^j \\equiv 1 \\pmod{p}$.',
        isKeyManipulation: true,
        tag: 'euler',
        chips: [{ text: '$a$ is QR $\\iff 2 \\mid \\operatorname{ind}_g a$', tone: 'blue', tag: 'euler' }],
      },
      {
        label: '2. Even bisection and the QNR half-power ≡ −1 case',
        whyMove: 'Count even versus odd exponents in $\\{0, 1, \\dots, p - 2\\}$ for even bisection, then factor Fermat’s identity $a^{p-1} - 1 \\equiv 0 \\pmod{p}$ to force every non-residue onto $-1$.',
        lines: [
          {
            math: 'k \\in \\{0, 1, \\dots, p - 2\\}: \\quad \\frac{p - 1}{2} \\text{ even exponents (QRs)} \\quad\\text{and}\\quad \\frac{p - 1}{2} \\text{ odd exponents (QNRs)}',
            reason: 'Since $p - 1$ is even, the $p - 1$ indices split evenly into $(p - 1)/2$ quadratic residues and $(p - 1)/2$ non-residues.',
          },
          {
            math: '\\bigl(a^{(p-1)/2} - 1\\bigr)\\bigl(a^{(p-1)/2} + 1\\bigr) = a^{p-1} - 1 \\equiv 0 \\pmod{p} \\implies a^{(p-1)/2} \\equiv \\pm 1 \\pmod{p}',
            reason: 'By Fermat’s Little Theorem and primality of $p$, every nonzero residue sends $a^{(p-1)/2}$ to either $+1$ or $-1 \\pmod{p}$.',
          },
          {
            math: 'a \\text{ QNR} \\implies a^{(p-1)/2} \\not\\equiv +1 \\pmod{p} \\implies a^{(p-1)/2} \\equiv -1 = \\left(\\frac{a}{p}\\right) \\pmod{p}',
            reason: 'Step 1 rules out $+1$ for non-residues, and $p$ odd ensures $+1 \\not\\equiv -1 \\pmod{p}$, completing Euler’s Criterion.',
            highlight: true,
          },
        ],
        math: ['\\big(a^{(p-1)/2} - 1\\big)\\big(a^{(p-1)/2} + 1\\big) = a^{p-1} - 1 \\equiv 0 \\pmod{p} \\implies \\left(\\frac{a}{p}\\right) \\equiv a^{(p-1)/2} \\pmod{p}'],
        note: 'Among $k \\in \\{0, \\dots, p - 2\\}$, exactly $\\frac{p - 1}{2}$ exponents are even, giving the quadratic residues, and $\\frac{p - 1}{2}$ are odd, giving the non-residues.\n\nSince $p$ is odd, we have $1 \\not\\equiv -1 \\pmod{p}$. Non-residues cannot satisfy $a^{(p-1)/2} \\equiv 1 \\pmod{p}$, so they must satisfy $a^{(p-1)/2} \\equiv -1 \\pmod{p}$.',
        tag: 'bisect',
        chips: [{ text: '$\\frac{p-1}{2}$ QRs and $\\frac{p-1}{2}$ QNRs', tone: 'gold', tag: 'bisect' }],
      },
      {
        label: '3. Complete multiplicativity and p/2 mirror symmetry',
        whyMove: 'Apply Euler’s Criterion to $ab$ so exponent laws yield congruence modulo $p$, then lift congruence to exact equality in $\\{-1, 0, +1\\}$ because $p \\ge 3$ never divides $2$.',
        lines: [
          {
            math: 'a \\equiv b \\pmod{p} \\implies \\left(\\frac{a}{p}\\right) = \\left(\\frac{b}{p}\\right); \\qquad p \\nmid a \\implies \\left(\\frac{a^2}{p}\\right) = +1',
            reason: 'Whenever $a \\equiv b \\pmod{p}$, both $p \\mid a$ and solvability of $x^2 \\equiv a \\pmod{p}$ are preserved (Def 9.11); for $p \\nmid a$, taking $x = a$ solves $x^2 \\equiv a^2 \\pmod{p}$.',
          },
          {
            math: '\\left(\\frac{ab}{p}\\right) \\equiv (ab)^{(p-1)/2} = a^{(p-1)/2} b^{(p-1)/2} \\equiv \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right) \\pmod{p}',
            reason: 'Euler’s Criterion turns the Legendre symbol of a product into the product of the two Legendre symbols modulo $p$.',
          },
          {
            math: '\\left(\\frac{ab}{p}\\right),\\; \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right) \\in \\{-1, 0, +1\\},\\; p \\ge 3 \\implies \\left(\\frac{ab}{p}\\right) = \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right) \\implies \\left(\\frac{-a}{p}\\right) = \\left(\\frac{-1}{p}\\right)\\left(\\frac{a}{p}\\right)',
            reason: 'Two elements of $\\{-1, 0, +1\\}$ congruent modulo odd prime $p \\ge 3$ ($p \\nmid 2$) must be equal, proving complete multiplicativity and Fig 9.2 mirror symmetry via $\\left(\\frac{-a}{p}\\right) = \\left(\\frac{-1}{p}\\right)\\left(\\frac{a}{p}\\right)$.',
            highlight: true,
          },
        ],
        math: ['\\left(\\frac{ab}{p}\\right) \\equiv (ab)^{(p-1)/2} = a^{(p-1)/2} b^{(p-1)/2} \\equiv \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right) \\pmod{p} \\implies \\left(\\frac{ab}{p}\\right) = \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right)'],
        note: 'Congruence invariance in Part 3 follows immediately from Definition 9.11, since $a \\equiv b \\pmod{p}$ preserves both $p \\mid a$ and the solvability of $x^2 \\equiv a \\pmod{p}$. For $p \\nmid a$, taking $x = a$ gives $\\left(\\frac{a^2}{p}\\right) = 1$.\n\nIn the multiplicativity congruence, both sides lie in $\\{-1, 0, 1\\}$. Since $p \\ge 3$ does not divide $2$, congruence modulo $p$ forces exact equality, explaining the Fig 9.2 mirror symmetry via $\\left(\\frac{-a}{p}\\right) = \\left(\\frac{-1}{p}\\right)\\left(\\frac{a}{p}\\right)$.',
        isKeyManipulation: true,
        tag: 'mirror',
        chips: [{ text: '$\\left(\\frac{-a}{p}\\right) = \\left(\\frac{-1}{p}\\right)\\left(\\frac{a}{p}\\right)$', tone: 'green', tag: 'mirror' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Pairing Elements with a/x (Primitive-Root-Free)',
        summary: 'Pair every unit x in (ℤ/pℤ)× with a x⁻¹ mod p and apply Wilson’s Theorem without using primitive roots.',
        steps: [
          {
            label: '1. Pair each x with its partner y ≡ a x⁻¹ (mod p)',
            whyMove: 'Pair every unit $x \\in (\\mathbb{Z}/p\\mathbb{Z})^\\times$ with $y \\equiv a x^{-1} \\pmod{p}$ so multiplying all units produces a power of $a$ without invoking primitive roots.',
            lines: [
              {
                math: '\\tau(x) := a x^{-1} \\bmod p \\quad \\bigl(x \\in \\{1, 2, \\dots, p - 1\\}\\bigr) \\implies \\tau(\\tau(x)) \\equiv a(ax^{-1})^{-1} = x \\pmod{p}',
                reason: 'Because $p \\nmid a$, multiplication by $a$ composed with inversion is a well-defined involution on $(\\mathbb{Z}/p\\mathbb{Z})^\\times$.',
              },
              {
                math: '\\tau(x) = x \\iff x \\equiv a x^{-1} \\pmod{p} \\iff x^2 \\equiv a \\pmod{p}',
                reason: 'An element pairs with itself if and only if it is a square root of $a$ modulo $p$, giving either $0$ or $2$ fixed points.',
                highlight: true,
              },
            ],
            math: ['x \\cdot y \\equiv a \\pmod{p}, \\qquad x \\equiv y \\pmod{p} \\iff x^2 \\equiv a \\pmod{p}'],
            note: 'For fixed $p \\nmid a$, the map $x \\mapsto a x^{-1} \\pmod{p}$ is an involution on $\\{1, 2, \\dots, p - 1\\}$ whose fixed points are precisely the square roots of $a$ mod $p$.',
            tag: 'pair-inv',
            chips: [{ text: 'Fixed points $\\iff x^2 \\equiv a$', tone: 'blue', tag: 'pair-inv' }],
          },
          {
            label: '2. Compute (p − 1)! in the QNR case vs. the QR case',
            whyMove: 'Multiply all $p - 1$ residues grouped by their $\\tau$-pairs so $(p - 1)! \\bmod p$ evaluates to $+a^{(p-1)/2}$ for non-residues and $-a^{(p-1)/2}$ for residues.',
            lines: [
              {
                math: 'a \\text{ QNR (0 fixed points)}: \\quad (p - 1)! \\equiv \\prod_{\\{x, y\\}} (xy) \\equiv a^{(p-1)/2} \\pmod{p}',
                reason: 'All $p - 1$ units break into $(p - 1)/2$ disjoint $2$-element pairs, each multiplying to $a \\pmod{p}$.',
              },
              {
                math: 'a \\text{ QR (2 fixed points } \\pm r\\text{)}: \\quad (p - 1)! \\equiv r(-r)\\cdot a^{(p-3)/2} = -r^2 a^{(p-3)/2} \\equiv -a^{(p-1)/2} \\pmod{p}',
                reason: 'The two fixed points multiply to $-r^2 \\equiv -a$, while the remaining $(p - 3)/2$ pairs contribute $a^{(p-3)/2}$, flipping the sign.',
                highlight: true,
              },
            ],
            math: [
              '\\text{QNR (0 fixed pts): } (p - 1)! \\equiv a^{(p-1)/2} \\pmod{p}',
              '\\text{QR (2 fixed pts } \\pm r\\text{): } (p - 1)! \\equiv r(-r) \\cdot a^{(p-3)/2} = -a^{(p-1)/2} \\pmod{p}',
            ],
            note: 'Every non-fixed pair $\\{x, y\\}$ multiplies to $a$; in the QR case, the two fixed points $r$ and $-r$ multiply to $-r^2 \\equiv -a$, flipping the sign of the product.',
            isKeyManipulation: true,
            tag: 'pair-prod',
            chips: [{ text: 'QNR: $+a^{(p-1)/2}$, QR: $-a^{(p-1)/2}$', tone: 'green', tag: 'pair-prod' }],
          },
          {
            label: '3. Compare with Wilson’s Theorem (p − 1)! ≡ −1 (mod p)',
            whyMove: 'Equate both factored evaluations of $(p - 1)!$ with Wilson’s Theorem $(p - 1)! \\equiv -1 \\pmod{p}$ to isolate $a^{(p-1)/2} \\equiv \\pm 1 \\pmod{p}$ directly.',
            lines: [
              {
                math: 'a \\text{ QNR}: \\quad a^{(p-1)/2} \\equiv (p - 1)! \\stackrel{\\text{Thm 5.4}}{\\equiv} -1 \\pmod{p}',
                reason: 'Wilson’s Theorem immediately sets $a^{(p-1)/2} \\equiv -1 \\pmod{p}$ when $a$ has no square roots modulo $p$.',
              },
              {
                math: 'a \\text{ QR}: \\quad -a^{(p-1)/2} \\equiv (p - 1)! \\equiv -1 \\pmod{p} \\implies a^{(p-1)/2} \\equiv +1 \\pmod{p}',
                reason: 'Canceling $-1$ on both sides yields $a^{(p-1)/2} \\equiv +1 \\pmod{p}$, proving Euler’s Criterion without primitive roots.',
                highlight: true,
              },
            ],
            math: ['\\text{QNR} \\implies a^{(p-1)/2} \\equiv -1; \\qquad \\text{QR} \\implies -a^{(p-1)/2} \\equiv -1 \\implies a^{(p-1)/2} \\equiv +1 \\pmod{p}'],
            note: 'Comparing both products with Wilson’s Theorem $(p - 1)! \\equiv -1 \\pmod{p}$ (Thm 5.4) establishes Euler’s Criterion without invoking primitive roots.',
            tag: 'pair-wilson',
            chips: [{ text: 'Wilson closes Euler’s Criterion', tone: 'gold', tag: 'pair-wilson' }],
          },
        ],
      },
    ],
    takeaway:
      'Euler’s Criterion links quadratic characters directly to exponentiation, proving complete multiplicativity in two lines and explaining why the product of two non-residues is always a residue.',
    pitfall:
      'Euler’s Criterion requires $p$ to be an odd prime: at $p = 2$, $(p - 1)/2$ is not an integer, and when $p \\mid a$ both sides equal $0$ rather than $\\pm 1$. Always verify $p \\nmid a$ before writing $a^{(p-1)/2} \\equiv \\pm 1 \\pmod{p}$.',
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
      'Reflect every overshooting residue $v > p/2$ via $p - v \\equiv -v \\pmod{p}$ back into $\\{1, \\dots, \\frac{p-1}{2}\\}$: the $m = \\frac{p-1}{2}$ folded numbers permute $\\{1, \\dots, m\\}$ at a sign cost of $(-1)^n$.',
    steps: [
      {
        label: '1. Split multiples ja mod p across p/2 and fold upper half back',
        whyMove: 'Partition the least positive residues $r_1, \\dots, r_m$ of $a, 2a, \\dots, ma \\pmod{p}$ ($m = \\frac{p-1}{2}$) across the midpoint $p/2$ and fold every overshoot $v > p/2$ back into $\\{1, \\dots, m\\}$ via $p - v$.',
        lines: [
          {
            math: 'm := \\frac{p - 1}{2}, \\qquad \\{r_1, \\dots, r_m\\} = \\{u : u < p/2\\} \\sqcup \\{v : v > p/2\\} \\qquad \\bigl(m - n \\text{ lower } u,\\; n \\text{ upper } v\\bigr)',
            reason: 'Since $p \\nmid a$ and $p$ is odd, every $r_j \\in \\{1, \\dots, p - 1\\}$ falls strictly below or strictly above $p/2$, splitting into $m - n$ lower values $u$ and $n$ upper values $v$.',
          },
          {
            math: '\\frac{p}{2} < v \\le p - 1 \\implies 1 \\le p - v \\le \\frac{p - 1}{2} = m, \\qquad p - v \\equiv -v \\pmod{p}',
            reason: 'Reflecting each upper residue $v$ via $p - v$ moves all $m$ folded values into $\\{1, 2, \\dots, m\\}$ at a sign cost of $-1$ modulo $p$.',
            highlight: true,
          },
        ],
        math: ['m := \\frac{p - 1}{2}, \\quad \\{r_1, \\dots, r_m\\} = \\{u : u < p/2\\} \\sqcup \\{v : v > p/2\\} \\;\\; (m - n \\text{ lower},\\; n \\text{ upper})'],
        note: 'Each reflected value $p - v$ satisfies $1 \\le p - v \\le m$, placing all $m$ folded integers (the $m - n$ lower values $u$ together with the $n$ reflected values $p - v$) inside $\\{1, 2, \\dots, m\\}$.',
        tag: 'split',
        chips: [{ text: '$1 \\le u,\\; p - v \\le \\frac{p-1}{2}$', tone: 'blue', tag: 'split' }],
      },
      {
        label: '2. Prove all m folded residues are pairwise distinct (a permutation)',
        whyMove: 'Prove that no two of the $m$ folded values (lower $u$ and reflected upper $p - v$) can coincide so they form a bijection onto $\\{1, 2, \\dots, m\\}$ whose product equals $m!$.',
        lines: [
          {
            math: 'r_{j_1} = r_{j_2} \\;\\lor\\; p - r_{j_1} = p - r_{j_2} \\implies (j_1 - j_2)a \\equiv 0 \\pmod{p} \\;\\; \\bigl(\\bot \\text{ since } 0 < |j_1 - j_2| < m < p\\bigr)',
            reason: 'Because $p \\nmid a$ and $0 < |j_1 - j_2| < m < p$, distinct multiples $j_1 a$ and $j_2 a$ ($1 \\le j_1, j_2 \\le m$) cannot share a remainder, ruling out collisions within either half.',
          },
          {
            math: 'u = p - v \\implies r_{j_1} + r_{j_2} = p \\implies (j_1 + j_2)a \\equiv 0 \\pmod{p} \\;\\; \\bigl(\\bot \\text{ since } 2 \\le j_1 + j_2 \\le 2m = p - 1\\bigr)',
            reason: 'No lower residue $u = r_{j_1}$ can collide with a reflected upper residue $p - v = p - r_{j_2}$ because $2 \\le j_1 + j_2 \\le p - 1$ prevents $p \\mid (j_1 + j_2)$.',
          },
          {
            math: '\\{u : u < p/2\\} \\cup \\{p - v : v > p/2\\} = \\{1, 2, \\dots, m\\}',
            reason: 'Having $m$ pairwise distinct integers inside the $m$-element set $\\{1, \\dots, m\\}$ proves they permute $\\{1, \\dots, m\\}$ directly.',
            highlight: true,
          },
        ],
        math: ['u = p - v \\implies (j_1 + j_2)a \\equiv 0 \\pmod{p} \\; (\\bot \\text{ since } 2 \\le j_1 + j_2 \\le p - 1)'],
        note: 'Similarly, two residues from the same half cannot agree without contradicting $0 < |j_1 - j_2| < p$ and $p \\nmid a$. Thus the $m$ folded numbers form an exact permutation of $\\{1, 2, \\dots, m\\}$ (Fig 9.3).',
        isKeyManipulation: true,
        tag: 'perm',
        chips: [{ text: '$\\{u, p - v\\} = \\{1, \\dots, m\\}$', tone: 'green', tag: 'perm' }],
      },
      {
        label: '3. Multiply modulo p, cancel m!, and invoke Euler’s Criterion',
        whyMove: 'Multiply all $m$ folded residues modulo $p$, cancel the invertible factorial $m!$, and compare $a^{(p-1)/2} \\equiv (-1)^n \\pmod{p}$ with Euler’s Criterion.',
        lines: [
          {
            math: 'm! = \\left(\\prod_{r_j < p/2} r_j\\right)\\left(\\prod_{r_j > p/2} (p - r_j)\\right) \\equiv (-1)^n \\prod_{j=1}^m r_j \\equiv (-1)^n \\prod_{j=1}^m (ja) = (-1)^n a^m m! \\pmod{p}',
            reason: 'Each of the $n$ reflected terms contributes $-1 \\pmod{p}$, and reassembling the original residues restores $\\prod_{j=1}^m (ja) = a^m m!$.',
          },
          {
            math: 'p \\nmid m! \\implies 1 \\equiv (-1)^n a^{(p-1)/2} \\pmod{p} \\implies a^{(p-1)/2} \\equiv (-1)^n \\pmod{p}',
            reason: 'Since every factor in $m! = 1 \\cdot 2 \\cdots \\frac{p-1}{2}$ lies below $p$, $m!$ cancels cleanly modulo $p$.',
          },
          {
            math: '\\left(\\frac{a}{p}\\right) \\stackrel{\\text{Thm 9.12}}{\\equiv} a^{(p-1)/2} \\equiv (-1)^n \\pmod{p} \\implies \\left(\\frac{a}{p}\\right) = (-1)^n',
            reason: 'Comparing with Euler’s Criterion (Theorem 9.12(1)), both sides lie in $\\{\\pm 1\\}$ and odd prime $p \\ge 3$ does not divide $2$, forcing exact equality.',
            highlight: true,
          },
        ],
        math: ['m! = \\left(\\prod_{r_j < p/2} r_j\\right)\\left(\\prod_{r_j > p/2} (p - r_j)\\right) \\equiv (-1)^n \\prod_{j=1}^m (ja) = (-1)^n a^m m! \\pmod{p} \\implies \\left(\\frac{a}{p}\\right) = (-1)^n'],
        note: 'Since $p \\nmid m!$, we can cancel $m!$ to obtain $a^{(p-1)/2} \\equiv (-1)^n \\pmod{p}$. Comparing this with Euler’s Criterion in Theorem 9.12(1) for $p \\ge 3$ forces $\\left(\\frac{a}{p}\\right) = (-1)^n$.',
        isKeyManipulation: true,
        tag: 'sign',
        chips: [{ text: '$\\left(\\frac{a}{p}\\right) = (-1)^n$', tone: 'gold', tag: 'sign' }],
      },
    ],
    pitfall:
      'In Gauss’s Lemma, every multiple $ja$ ($1 \\le j \\le \\frac{p - 1}{2}$) must be reduced to its least positive residue in $\\{1, 2, \\dots, p - 1\\}$ before counting how many exceed $p/2$, and $p$ must be an odd prime with $p \\nmid a$. Do not count raw unreduced multiples $ja > p/2$ or extend $j$ past $(p - 1)/2$.',
    takeaway:
      'Gauss’s Lemma turns the algebraic Legendre symbol into a parity count $(-1)^n$, forming the direct bridge to both the Second Supplement $\\left(\\frac{2}{p}\\right)$ and Eisenstein’s lattice proof of Quadratic Reciprocity.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 329,
    statement:
      'For every odd prime $p$: (1) First Supplement: $\\left(\\frac{-1}{p}\\right) = (-1)^{(p-1)/2} = +1$ if $p \\equiv 1 \\pmod{4}$ and $-1$ if $p \\equiv 3 \\pmod{4}$. (2) Second Supplement: $\\left(\\frac{2}{p}\\right) = (-1)^{(p^2 - 1)/8} = +1$ if $p \\equiv \\pm 1 \\pmod{8}$ and $-1$ if $p \\equiv \\pm 3 \\pmod{8}$.',
    keyIdea:
      'Apply Euler’s Criterion directly to $-1$ for the First Supplement, and count how many doubles $2j$ ($1 \\le j \\le \\frac{p - 1}{2}$) exceed $p/2$ in Gauss’s Lemma for the Second Supplement.',
    steps: [
      {
        label: '1. First Supplement (−1/p) directly from Euler’s Criterion',
        math: ['\\left(\\frac{-1}{p}\\right) \\equiv (-1)^{(p-1)/2} \\pmod{p} \\implies \\left(\\frac{-1}{p}\\right) = \\begin{cases} +1 & p \\equiv 1 \\pmod{4}, \\\\ -1 & p \\equiv 3 \\pmod{4} \\end{cases}'],
        note: 'Because $p \\ge 3$, the residues $+1$ and $-1$ are distinct modulo $p$ ($p \\nmid 2$), so the congruence $(-1)^{(p-1)/2} \\equiv \\left(\\frac{-1}{p}\\right) \\pmod{p}$ forces exact equality.',
        tag: 'first-supp',
        chips: [{ text: '$\\left(\\frac{-1}{p}\\right) = (-1)^{(p-1)/2}$', tone: 'blue', tag: 'first-supp' }],
      },
      {
        label: '2. Second Supplement (2/p) via Gauss’s Lemma on 2j ∈ (p/2, p)',
        math: ['1 \\le j \\le \\frac{p - 1}{2}:\\quad 2j > \\frac{p}{2} \\iff j \\ge \\left\\lfloor \\frac{p}{4} \\right\\rfloor + 1 \\implies n = \\frac{p - 1}{2} - \\left\\lfloor \\frac{p}{4} \\right\\rfloor'],
        note: 'Every multiple $2j$ already lies in $[2, p - 1]$, so it is its own least positive residue modulo $p$ with no modular reduction needed. Because $p$ is odd, $p/4$ is not an integer, so $j > p/4$ holds if and only if $j \\ge \\lfloor p/4 \\rfloor + 1$.',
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
      'Keep both supplements close at hand: $-1$ is a quadratic residue if and only if $p \\equiv 1 \\pmod{4}$, and $2$ is a quadratic residue if and only if $p \\equiv \\pm 1 \\pmod{8}$. They strip out every sign and power of $2$ before you apply Quadratic Reciprocity to odd primes.',
    pitfall:
      'Mixing up the mod-$8$ classes of the Second Supplement is a common slip: $\\left(\\frac{2}{p}\\right) = +1$ holds for $p \\equiv 1, 7 \\pmod{8}$ (i.e., $\\pm 1 \\pmod{8}$), not $p \\equiv 1, 3 \\pmod{8}$. As a sanity check, $2 \\equiv 3^2 \\pmod{7}$ ($7 \\equiv -1 \\pmod{8}$), while squares modulo $3$ are only $\\{0, 1\\}$.',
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
      'Prove Eisenstein’s Parity Lemma $n \\equiv \\sum_{x=1}^{(p-1)/2} \\lfloor qx/p \\rfloor \\pmod{2}$ for odd primes $p \\neq q$, then partition the $\\frac{p-1}{2} \\times \\frac{q-1}{2}$ lattice rectangle along the diagonal $qx = py$, which contains no interior lattice points because $\\gcd(p, q) = 1$.',
    whyItWorks:
      'Whether $p$ is a square modulo $q$ and whether $q$ is a square modulo $p$ look unrelated at first glance. Eisenstein connects them by expressing each Legendre symbol as the parity of lattice points in one triangular half of a $\\frac{p-1}{2} \\times \\frac{q-1}{2}$ rectangle.\n\nTogether the two triangles partition the entire rectangle, so the parity of its point count $\\frac{p-1}{2}\\cdot\\frac{q-1}{2}$ determines whether the two symbols agree or have opposite sign.',
    steps: [
      {
        label: '1. Eisenstein’s Parity Lemma and the half-box lattice R',
        whyMove: 'Convert Gauss’s overshoot count $n$ for $q \\bmod p$ into the parity of the floor sum $S(q, p) = \\sum_{x=1}^{(p-1)/2} \\lfloor qx/p \\rfloor$, turning the Legendre symbol $\\left(\\frac{q}{p}\\right)$ into a lattice-point count.',
        lines: [
          {
            math: 'qx = p\\left\\lfloor \\frac{qx}{p} \\right\\rfloor + r_x \\implies q\\sum_{x=1}^{(p-1)/2} x = p\\,S(q, p) + \\sum_{r_x < p/2} r_x + \\sum_{r_x > p/2} r_x',
            reason: 'For $1 \\le x \\le (p - 1)/2$, let $r_x \\in \\{1, \\dots, p - 1\\}$ be the least positive remainder of $qx$ modulo $p$, so $qx = p\\lfloor qx/p \\rfloor + r_x$, and split the remainders across $p/2$.',
          },
          {
            math: '\\sum_{x=1}^{(p-1)/2} x = \\sum_{r_x < p/2} r_x + \\sum_{r_x > p/2} (p - r_x) = np + \\sum_{r_x < p/2} r_x - \\sum_{r_x > p/2} r_x',
            reason: 'By Gauss’s Lemma (Lemma 9.13), folding the $n$ overshoots $r_x > p/2$ via $p - r_x$ permutes $\\{1, \\dots, (p - 1)/2\\}$, so their sum equals $\\sum_{x=1}^{(p-1)/2} x$.',
          },
          {
            math: '(q - 1)\\sum_{x=1}^{(p-1)/2} x = p\\,S(q, p) - np + 2\\sum_{r_x > p/2} r_x \\implies n \\equiv S(q, p) = \\sum_{x=1}^{(p-1)/2} \\left\\lfloor \\frac{qx}{p} \\right\\rfloor \\pmod{2}',
            reason: 'Subtracting cancels the lower-half sum; since $p$ and $q$ are odd, $2 \\mid (q - 1)$ and $p \\equiv 1 \\pmod{2}$, yielding Eisenstein’s Parity Lemma, which we next interpret on the lattice $R = \\{1, \\dots, \\frac{p-1}{2}\\} \\times \\{1, \\dots, \\frac{q-1}{2}\\}$ of size $|R| = \\frac{p-1}{2}\\cdot\\frac{q-1}{2}$.',
            highlight: true,
          },
        ],
        math: [
          'R := \\left\\{1, \\dots, \\frac{p-1}{2}\\right\\} \\times \\left\\{1, \\dots, \\frac{q-1}{2}\\right\\}, \\qquad S(q, p) := \\sum_{x=1}^{(p-1)/2} \\left\\lfloor \\frac{qx}{p} \\right\\rfloor',
          '(q - 1)\\sum_{x=1}^{(p-1)/2} x = p\\,S(q, p) - np + 2\\sum_{r_x > p/2} r_x \\implies n \\equiv S(q, p) \\pmod{2}',
        ],
        note: 'Write $qx = p\\lfloor qx/p \\rfloor + r_x$ with $1 \\le r_x \\le p - 1$ for $1 \\le x \\le (p - 1)/2$ and split the remainders across $p/2$, with $n$ overshoots $r_x > p/2$ as in Lemma 9.13.\n\nSubtracting the folded-permutation sum cancels the lower-half remainders, and oddness of $p$ and $q$ forces $n \\equiv S(q, p) \\pmod{2}$. We now count the $|R| = \\frac{p-1}{2}\\cdot\\frac{q-1}{2}$ lattice points in $R$.',
        isKeyManipulation: true,
        tag: 'box',
        chips: [{ text: '$|R| = \\frac{p-1}{2}\\cdot\\frac{q-1}{2}$ and $n \\equiv S(q, p) \\pmod{2}$', tone: 'blue', tag: 'box' }],
      },
      {
        label: '2. Diagonal qx = py misses R and links both floor sums',
        whyMove: 'Combine Eisenstein’s floor sums $S(q, p)$ and $S(p, q)$ inside the half-rectangle $R$ and check that the diagonal $qx = py$ avoids every lattice point of $R$.',
        lines: [
          {
            math: '\\left(\\frac{q}{p}\\right)\\left(\\frac{p}{q}\\right) = (-1)^{S(q, p) + S(p, q)}, \\qquad S(q, p) := \\sum_{x=1}^{(p-1)/2} \\left\\lfloor \\frac{qx}{p} \\right\\rfloor, \\quad S(p, q) := \\sum_{y=1}^{(q-1)/2} \\left\\lfloor \\frac{py}{q} \\right\\rfloor',
            reason: 'Applying Step 1 symmetrically to the distinct odd primes $(q, p)$ and $(p, q)$ writes the product of Legendre symbols as $(-1)^{S(q, p) + S(p, q)}$.',
          },
          {
            math: 'R := \\left\\{1, \\dots, \\frac{p-1}{2}\\right\\} \\times \\left\\{1, \\dots, \\frac{q-1}{2}\\right\\}, \\qquad qx = py \\;\\land\\; \\gcd(p, q) = 1 \\implies p \\mid x \\;\\; (\\bot)',
            reason: 'Since distinct primes satisfy $\\gcd(p, q) = 1$ and $1 \\le x \\le (p - 1)/2 < p$, Euclid’s Lemma keeps every point of $R$ off the diagonal $y = \\frac{q}{p}x$, splitting $R$ into two disjoint triangles.',
            highlight: true,
          },
        ],
        math: [
          '\\left(\\frac{q}{p}\\right)\\left(\\frac{p}{q}\\right) = (-1)^{S(q, p) + S(p, q)}, \\qquad S(q, p) := \\sum_{x=1}^{(p-1)/2} \\left\\lfloor \\frac{qx}{p} \\right\\rfloor, \\quad S(p, q) := \\sum_{y=1}^{(q-1)/2} \\left\\lfloor \\frac{py}{q} \\right\\rfloor',
          '(x, y) \\in R,\\; qx = py \\implies p \\mid x \\;\\; (\\bot \\text{ since } 1 \\le x \\le \\tfrac{p-1}{2} < p)',
        ],
        note: 'Applying Eisenstein’s Parity Lemma to $(q, p)$ and symmetrically to $(p, q)$ (valid since $p$ and $q$ are distinct odd primes) yields $(-1)^{S(q, p) + S(p, q)}$. Because $\\gcd(p, q) = 1$, no lattice point $(x, y) \\in R$ can satisfy $qx = py$, so the diagonal $y = \\frac{q}{p}x$ splits $R$ cleanly into two disjoint triangles.',
        tag: 'diag',
        chips: [{ text: 'Diagonal $qx = py$ hits $0$ points of $R$', tone: 'red', tag: 'diag' }],
      },
      {
        label: '3. Partition R into S(q, p) below and S(p, q) above the diagonal',
        whyMove: 'Identify $S(q, p)$ as the exact count of lattice points of $R$ strictly below $qx = py$ and $S(p, q)$ as the count strictly above it so their sum equals the full rectangle area $|R|$.',
        lines: [
          {
            math: '1 \\le x \\le \\frac{p - 1}{2} \\implies \\frac{qx}{p} < \\frac{q}{2} \\implies \\left\\lfloor \\frac{qx}{p} \\right\\rfloor \\le \\frac{q - 1}{2}',
            reason: 'Every integer $y$ with $1 \\le y \\le \\lfloor qx/p \\rfloor$ automatically stays within $R$ and satisfies $py < qx$.',
          },
          {
            math: 'S(q, p) = \\#\\{(x, y) \\in R : py < qx\\}, \\qquad S(p, q) = \\#\\{(x, y) \\in R : qx < py\\}',
            reason: 'Summing over columns $x$ counts points below the diagonal; symmetrically, summing over rows $y$ counts points above it.',
          },
          {
            math: 'S(q, p) + S(p, q) = |R| = \\frac{p - 1}{2} \\cdot \\frac{q - 1}{2}',
            reason: 'Since Step 2 ruled out $qx = py$ on $R$, the two triangular regions partition all $\\frac{p - 1}{2}\\cdot\\frac{q - 1}{2}$ lattice points of $R$.',
            highlight: true,
          },
        ],
        math: [
          '1 \\le x \\le \\frac{p-1}{2} \\implies \\frac{qx}{p} < \\frac{q}{2} \\implies \\left\\lfloor \\frac{qx}{p} \\right\\rfloor \\le \\frac{q - 1}{2}',
          'S(q, p) + S(p, q) = |R| = \\frac{p - 1}{2} \\cdot \\frac{q - 1}{2}',
        ],
        note: 'For each $1 \\le x \\le \\frac{p-1}{2}$, the strict bound $\\frac{qx}{p} < \\frac{q}{2}$ ensures $\\lfloor \\frac{qx}{p} \\rfloor \\le \\frac{q-1}{2}$, so every integer $1 \\le y \\le \\lfloor qx/p \\rfloor$ lies inside $R$ strictly below the diagonal $qx = py$.\n\nThus $S(q, p)$ counts all lattice points of $R$ below the diagonal, and symmetrically $S(p, q)$ counts all points above it, giving $S(q, p) + S(p, q) = |R|$.',
        isKeyManipulation: true,
        tag: 'below',
        chips: [
          { text: '$S(q, p)$ points below diagonal', tone: 'blue', tag: 'below' },
          { text: '$S(p, q)$ points above diagonal', tone: 'violet', tag: 'above' },
        ],
      },
      {
        label: '4. Conclude Quadratic Reciprocity from lattice area parity',
        whyMove: 'Substitute the exact lattice count $S(q, p) + S(p, q) = \\frac{p - 1}{2}\\cdot\\frac{q - 1}{2}$ into Step 2’s sign exponent to obtain Gauss’s Law of Quadratic Reciprocity.',
        lines: [
          {
            math: '\\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right) = (-1)^{S(q, p) + S(p, q)} = (-1)^{\\frac{p - 1}{2} \\cdot \\frac{q - 1}{2}}',
            reason: 'Replacing the combined floor sum by the rectangle count $|R|$ completes Eisenstein’s geometric proof immediately.',
            highlight: true,
          },
          {
            math: '\\frac{p - 1}{2}\\cdot\\frac{q - 1}{2} \\text{ odd} \\iff p \\equiv q \\equiv 3 \\pmod{4} \\implies \\left(\\frac{p}{q}\\right) = \\begin{cases} -\\left(\\frac{q}{p}\\right) & p \\equiv q \\equiv 3 \\pmod{4}, \\\\ +\\left(\\frac{q}{p}\\right) & \\text{otherwise} \\end{cases}',
            reason: 'A product of two integers is odd precisely when both factors are odd, yielding the familiar mod-$4$ flip rule.',
          },
        ],
        math: [
          '\\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right) = (-1)^{S(q, p) + S(p, q)} = (-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}}',
          '\\left(\\frac{p}{q}\\right) = \\begin{cases} -\\left(\\frac{q}{p}\\right) & \\text{if } p \\equiv q \\equiv 3 \\pmod{4}, \\\\ +\\left(\\frac{q}{p}\\right) & \\text{otherwise} \\end{cases}',
        ],
        note: 'Substituting $S(q, p) + S(p, q) = \\frac{p - 1}{2} \\cdot \\frac{q - 1}{2}$ from Step 3 into Step 2 proves Gauss’s Law of Quadratic Reciprocity; the exponent $\\frac{p-1}{2}\\cdot\\frac{q-1}{2}$ is odd if and only if both $\\frac{p-1}{2}$ and $\\frac{q-1}{2}$ are odd, i.e., $p \\equiv q \\equiv 3 \\pmod{4}$.',
        isKeyManipulation: true,
        tag: 'qr',
        chips: [{ text: '$\\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right) = (-1)^{\\frac{p-1}{2}\\frac{q-1}{2}}$', tone: 'green', tag: 'qr' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · V. Lebesgue’s Sphere-Counting Proof Over 𝔽ₚ (MONT §8.7)',
        summary: 'Count solutions N to the q-variable unit sphere x₁² + ⋯ + xq² ≡ 1 (mod p) two ways: modulo q via cyclic shifts, and explicitly via Legendre character sums.',
        steps: [
          {
            label: '1. Count Solutions of x₁² + ⋯ + xq² ≡ 1 (mod p) Modulo q via Cyclic Shifts',
            whyMove: 'Act on the $q$-variable unit sphere $S \\subseteq \\mathbb{F}_p^q$ by cyclic coordinate shifts so non-constant tuples vanish modulo $q$ and only constant tuples survive.',
            lines: [
              {
                math: 'S := \\bigl\\{(x_1, \\dots, x_q) \\in \\mathbb{F}_p^q : x_1^2 + \\dots + x_q^2 \\equiv 1 \\pmod{p}\\bigr\\}, \\qquad \\sigma(x_1, \\dots, x_q) := (x_2, \\dots, x_q, x_1)',
                reason: 'Because $q$ is prime, every $\\sigma$-orbit has size $q$ (non-constant tuples) or size $1$ (constant tuples $(x, \\dots, x)$).',
              },
              {
                math: 'N := |S| \\equiv \\#\\{x \\in \\mathbb{F}_p : q x^2 \\equiv 1 \\pmod{p}\\} = \\#\\{u \\in \\mathbb{F}_p : u^2 \\equiv q \\pmod{p}\\} = 1 + \\left(\\frac{q}{p}\\right) \\pmod{q}',
                reason: 'Setting $u := qx$ (invertible since $p \\neq q$) links the fixed-point count modulo $q$ directly to $\\left(\\frac{q}{p}\\right)$.',
                highlight: true,
              },
            ],
            math: [
              'S := \\bigl\\{(x_1, \\dots, x_q) \\in \\mathbb{F}_p^q : x_1^2 + \\dots + x_q^2 \\equiv 1 \\pmod{p}\\bigr\\}, \\qquad N := |S|',
              '(x_1, x_2, \\dots, x_q) \\mapsto (x_2, \\dots, x_q, x_1) \\implies N \\equiv \\#\\{x \\in \\mathbb{F}_p : q x^2 \\equiv 1 \\pmod{p}\\} = 1 + \\left(\\frac{q}{p}\\right) \\pmod{q}',
            ],
            note: 'Cyclic shifts partition $S$ into orbits whose sizes divide the prime $q$: every non-constant tuple has orbit size $q$ (vanishing mod $q$), leaving only constant tuples $(x, \\dots, x)$ solving $q x^2 \\equiv 1 \\pmod{p}$, i.e., $(qx)^2 \\equiv q \\pmod{p}$, whose count is exactly $1 + \\left(\\frac{q}{p}\\right)$.',
            isKeyManipulation: true,
            tag: 'leb-shift',
            chips: [{ text: '$N \\equiv 1 + (q/p) \\pmod{q}$', tone: 'blue', tag: 'leb-shift' }],
          },
          {
            label: '2. Express N₂(c) on the Circle x² + y² ≡ c (mod p) via Character Sums',
            whyMove: 'Record the exact $2$-variable circle counts $N_2(c)$ and $N_2(0)$ over $\\mathbb{F}_p$ so we can step the sphere dimension up by $2$ at a time via convolution.',
            lines: [
              {
                math: '\\varepsilon := \\left(\\frac{-1}{p}\\right) = (-1)^{(p-1)/2}, \\qquad N_2(c) = p - \\varepsilon \\quad (c \\in \\mathbb{F}_p^\\times)',
                reason: 'Set $\\varepsilon = \\left(\\frac{-1}{p}\\right)$. By the circle point-count formula proved independently later in Thm 9.23 (from Thm 9.12 and Thm 9.14 alone), every nonzero $c \\in \\mathbb{F}_p^\\times$ gives $N_2(c) = p - \\varepsilon$ solutions to $x^2 + y^2 \\equiv c \\pmod{p}$.',
              },
              {
                math: 'N_2(0) = p^2 - (p - 1)(p - \\varepsilon) = p + (p - 1)\\varepsilon = (p - \\varepsilon) + p\\varepsilon',
                reason: 'Subtracting the $p - 1$ nonzero radii from all $p^2$ pairs isolates the $c = 0$ spike $p\\varepsilon$ above the baseline $p - \\varepsilon$.',
                highlight: true,
              },
            ],
            math: [
              'N_n(a) := \\#\\{(x_1, \\dots, x_n) \\in \\mathbb{F}_p^n : x_1^2 + \\dots + x_n^2 \\equiv a \\pmod{p}\\}, \\qquad \\varepsilon := \\left(\\frac{-1}{p}\\right) = (-1)^{(p-1)/2}',
              'N_2(c) = p - \\varepsilon \\; (p \\nmid c), \\qquad N_2(0) = p^2 - (p - 1)(p - \\varepsilon) = p + (p - 1)\\varepsilon',
            ],
            note: 'By the circle point count proved independently later in Thm 9.23 (using only Thm 9.12 and Thm 9.14), every nonzero radius $c \\in \\mathbb{F}_p^\\times$ gives $N_2(c) = p - \\varepsilon$ circle points, and subtracting $(p - 1)(p - \\varepsilon)$ from all $p^2$ pairs yields $N_2(0) = p + (p - 1)\\varepsilon = (p - \\varepsilon) + p\\varepsilon$.',
            tag: 'leb-circle',
            chips: [{ text: '$N_2(c) = p - \\varepsilon$ ($c \\neq 0$)', tone: 'green', tag: 'leb-circle' }],
          },
          {
            label: '3. Induct the Two-Variable Recurrence to Obtain Exact Sphere Count Nq(1)',
            whyMove: 'Split the $n + 2$ variables as $(x_1, \\dots, x_n)$ plus $(x_{n+1}, x_{n+2})$ so the constant baseline $p - \\varepsilon$ sums over all of $\\mathbb{F}_p^n$ and produces a geometric recurrence in $p^* = \\varepsilon p$.',
            lines: [
              {
                math: 'N_{n+2}(a) = \\sum_{b \\in \\mathbb{F}_p} N_n(b)\\,N_2(a - b) = (p - \\varepsilon)\\sum_{b \\in \\mathbb{F}_p} N_n(b) + p\\varepsilon\\,N_n(a) = (p - \\varepsilon)p^n + p^* N_n(a)',
                reason: 'Separating the $b = a$ spike $p\\varepsilon = p^*$ leaves $\\sum_b N_n(b) = p^n$, yielding a linear two-step recurrence.',
              },
              {
                math: 'N_{n+2}(a) - p^{n+1} = p^*\\bigl(N_n(a) - p^{n-1}\\bigr), \\qquad N_1(1) - p^0 = 2 - 1 = 1 \\implies N_q(1) = p^{q-1} + (p^*)^{(q-1)/2}',
                reason: 'Iterating $(q - 1)/2$ times from $n = 1$ yields the exact closed formula for the sphere size $N = N_q(1)$.',
                highlight: true,
              },
            ],
            math: [
              'N_{n+2}(a) = \\sum_{b \\in \\mathbb{F}_p} N_n(b)\\,N_2(a - b) = (p - \\varepsilon)\\sum_{b \\in \\mathbb{F}_p} N_n(b) + p\\varepsilon\\,N_n(a) = (p - \\varepsilon)p^n + p^* N_n(a)',
              'N_{n+2}(a) - p^{n+1} = p^*\\bigl(N_n(a) - p^{n-1}\\bigr) \\;\\; (p^* := \\varepsilon p) \\implies N_q(1) = p^{q-1} + (p^*)^{(q-1)/2}',
            ],
            note: 'Splitting the convolution into $b \\neq a$ and $b = a$ gives $N_{n+2}(a) - p^{n+1} = p^*(N_n(a) - p^{n-1})$ with $p^* := (-1)^{(p-1)/2} p$. Since $N_1(1) - p^0 = (1 + (1/p)) - 1 = 1$, inducting $(q - 1)/2$ steps yields the exact closed count $N = N_q(1) = p^{q-1} + (p^*)^{(q-1)/2}$.',
            isKeyManipulation: true,
            tag: 'leb-exact',
            chips: [{ text: '$N_q(1) = p^{q-1} + (p^*)^{(q-1)/2}$', tone: 'violet', tag: 'leb-exact' }],
          },
          {
            label: '4. Compare Both Counts Modulo q to Deduce Quadratic Reciprocity',
            whyMove: 'Reduce the closed formula $N_q(1) = p^{q-1} + (p^*)^{(q-1)/2}$ modulo $q$ using Fermat’s Little Theorem and Euler’s Criterion, then match it against Step 1’s congruence.',
            lines: [
              {
                math: '1 + \\left(\\frac{q}{p}\\right) \\equiv N_q(1) = p^{q-1} + (-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}} p^{(q-1)/2} \\equiv 1 + (-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}}\\left(\\frac{p}{q}\\right) \\pmod{q}',
                reason: 'Since $p \\neq q$, Fermat gives $p^{q-1} \\equiv 1 \\pmod{q}$ and Euler’s Criterion replaces $p^{(q-1)/2}$ by $\\left(\\frac{p}{q}\\right) \\pmod{q}$.',
              },
              {
                math: '\\left(\\frac{q}{p}\\right) \\equiv (-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}}\\left(\\frac{p}{q}\\right) \\pmod{q} \\implies \\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right) = (-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}}',
                reason: 'Subtracting $1$ equates two elements of $\\{\\pm 1\\}$ modulo the odd prime $q \\ge 3$, forcing exact equality.',
                highlight: true,
              },
            ],
            math: [
              '1 + \\left(\\frac{q}{p}\\right) \\equiv N_q(1) = p^{q-1} + (-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}} p^{(q-1)/2} \\equiv 1 + (-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}}\\left(\\frac{p}{q}\\right) \\pmod{q}',
              '\\implies \\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right) = (-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}}',
            ],
            note: 'By Fermat’s Little Theorem $p^{q-1} \\equiv 1 \\pmod{q}$ and Euler’s Criterion $p^{(q-1)/2} \\equiv \\left(\\frac{p}{q}\\right) \\pmod{q}$. Subtracting $1$ leaves two $\\{\\pm 1\\}$ values congruent modulo odd prime $q \\ge 3$, forcing exact equality (MONT §8.7 Thm 8.7.1).',
            isKeyManipulation: true,
            tag: 'leb-qr',
            chips: [{ text: 'Mod $q$ comparison proves QR', tone: 'gold', tag: 'leb-qr' }],
          },
        ],
      },
      {
        title: 'Worked Application · Rapid QR Evaluation on (71/101)',
        summary: 'Apply the 3-step loop (reduce mod p, peel −1 and 2, flip odd primes) using Quadratic Reciprocity on a concrete competition symbol.',
        steps: [
          {
            label: '1. Flip (71/101) with no sign change since 101 ≡ 1 (mod 4)',
            whyMove: 'Check $101 \\bmod 4$ first so Quadratic Reciprocity flips $\\left(\\frac{71}{101}\\right)$ without introducing a minus sign, then reduce $101 \\bmod 71$ to shrink the top entry.',
            lines: [
              {
                math: '71,\\; 101 \\text{ distinct odd primes}, \\qquad 101 = 4 \\cdot 25 + 1 \\equiv 1 \\pmod{4}',
                reason: 'Having at least one prime congruent to $1 \\pmod{4}$ guarantees a sign-preserving reciprocity flip.',
              },
              {
                math: '\\left(\\frac{71}{101}\\right) \\stackrel{\\text{QR}}{=} +\\left(\\frac{101}{71}\\right) = \\left(\\frac{30}{71}\\right)',
                reason: 'Reducing $101 = 71 + 30 \\equiv 30 \\pmod{71}$ cuts the numerator down to an easily factored integer.',
                highlight: true,
              },
            ],
            math: ['101 \\equiv 1 \\pmod{4} \\implies \\left(\\frac{71}{101}\\right) = +\\left(\\frac{101}{71}\\right) = \\left(\\frac{30}{71}\\right)'],
            note: 'Because $101 \\equiv 1 \\pmod{4}$, flipping $71$ and $101$ introduces no minus sign; reducing $101 \\bmod 71$ lowers the numerator to $30$.',
            tag: 'qr-step1',
            chips: [{ text: '$101 \\equiv 1 \\pmod 4 \\implies$ no flip sign', tone: 'blue', tag: 'qr-step1' }],
          },
          {
            label: '2. Factor 30 = 2 · 3 · 5 and apply Second Supplement + QR',
            whyMove: 'Factor $30 = 2 \\cdot 3 \\cdot 5$ into prime factors so complete multiplicativity splits $\\left(\\frac{30}{71}\\right)$ into the Second Supplement plus two small reciprocity flips.',
            lines: [
              {
                math: '\\left(\\frac{30}{71}\\right) = \\left(\\frac{2}{71}\\right)\\left(\\frac{3}{71}\\right)\\left(\\frac{5}{71}\\right), \\qquad 71 \\equiv 7 \\equiv -1 \\pmod{8} \\implies \\left(\\frac{2}{71}\\right) = +1',
                reason: 'Complete multiplicativity splits $30$, and $71 \\equiv -1 \\pmod{8}$ evaluates $\\left(\\frac{2}{71}\\right) = +1$ via Theorem 9.14(2).',
              },
              {
                math: '3 \\equiv 71 \\equiv 3 \\pmod{4} \\implies \\left(\\frac{3}{71}\\right) = -\\left(\\frac{71}{3}\\right) = -\\left(\\frac{2}{3}\\right) = -(-1) = +1',
                reason: 'Both $3$ and $71$ are $3 \\pmod{4}$, so QR adds a minus sign that cancels $\\left(\\frac{2}{3}\\right) = -1$.',
                highlight: true,
              },
            ],
            math: [
              '\\left(\\frac{30}{71}\\right) = \\left(\\frac{2}{71}\\right)\\left(\\frac{3}{71}\\right)\\left(\\frac{5}{71}\\right)',
              '71 \\equiv 7 \\pmod{8} \\implies \\left(\\frac{2}{71}\\right) = +1; \\quad 71 \\equiv 3 \\pmod{4} \\implies \\left(\\frac{3}{71}\\right) = -\\left(\\frac{71}{3}\\right) = -\\left(\\frac{2}{3}\\right) = +1',
            ],
            note: 'Both $3$ and $71$ are congruent to $3 \\pmod{4}$, so flipping $(3/71)$ introduces a minus sign that cancels $\\left(\\frac{2}{3}\\right) = -1$ to yield $+1$.',
            isKeyManipulation: true,
            tag: 'qr-step2',
            chips: [{ text: '$(2/71) = +1$, $(3/71) = +1$', tone: 'green', tag: 'qr-step2' }],
          },
          {
            label: '3. Finish (5/71) via 5 ≡ 1 (mod 4)',
            whyMove: 'Evaluate the final prime factor $\\left(\\frac{5}{71}\\right)$ via $5 \\equiv 1 \\pmod{4}$ and multiply all three $+1$ values together to settle $\\left(\\frac{71}{101}\\right)$.',
            lines: [
              {
                math: '5 \\equiv 1 \\pmod{4} \\implies \\left(\\frac{5}{71}\\right) = +\\left(\\frac{71}{5}\\right) = \\left(\\frac{1}{5}\\right) = +1',
                reason: 'Because $5 \\equiv 1 \\pmod{4}$, flipping keeps $+1$, and $71 \\equiv 1 \\pmod{5}$ is an immediate square.',
              },
              {
                math: '\\left(\\frac{71}{101}\\right) = \\left(\\frac{2}{71}\\right)\\left(\\frac{3}{71}\\right)\\left(\\frac{5}{71}\\right) = (+1)(+1)(+1) = +1',
                reason: 'All three prime symbols equal $+1$, confirming that $x^2 \\equiv 71 \\pmod{101}$ has two solutions.',
                highlight: true,
              },
            ],
            math: ['\\left(\\frac{5}{71}\\right) = \\left(\\frac{71}{5}\\right) = \\left(\\frac{1}{5}\\right) = +1 \\implies \\left(\\frac{71}{101}\\right) = (+1)(+1)(+1) = +1'],
            note: 'Because $5 \\equiv 1 \\pmod{4}$, the final flip keeps the plus sign, confirming in three steps that $71$ is a quadratic residue modulo $101$.',
            tag: 'qr-step3',
            chips: [{ text: '$(71/101) = +1$', tone: 'gold', tag: 'qr-step3' }],
          },
        ],
      },
    ],
    takeaway:
      'For distinct odd primes $p$ and $q$, Quadratic Reciprocity flips $\\left(\\frac{p}{q}\\right) \\leftrightarrow \\left(\\frac{q}{p}\\right)$ with a minus sign only when both $p$ and $q$ are congruent to $3 \\pmod{4}$.',
    pitfall:
      'Never flip $\\left(\\frac{a}{p}\\right)$ before peeling out signs ($-1$), powers of $2$, and factoring $a$ into odd primes (unless you consciously use the Jacobi symbol, Thm 9.20). Flipping a negative or even numerator directly breaks the sign formula.',
    relations: [
      { kind: 'requires', target: '9/def-9.11' },
      { kind: 'requires', target: '9/lem-9.13' },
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 335,
    source: 'Curriculum Pillar · Factor-Free Reciprocity',
    statement:
      'For any integer $a$ and positive odd integer $n = p_1^{e_1} \\cdots p_r^{e_r}$, define the Jacobi symbol $\\left(\\frac{a}{n}\\right) := \\prod_{i=1}^r \\left(\\frac{a}{p_i}\\right)^{e_i}$ (with $\\left(\\frac{a}{1}\\right) = 1$). Then $\\left(\\frac{a}{n}\\right)$ is completely multiplicative in both $a$ and $n$, depends only on $a \\bmod n$, and for all coprime positive odd integers $m, n$ obeys the identical supplements and reciprocity law: $\\left(\\frac{-1}{n}\\right) = (-1)^{(n-1)/2}$, $\\left(\\frac{2}{n}\\right) = (-1)^{(n^2-1)/8}$, and $\\left(\\frac{m}{n}\\right)\\left(\\frac{n}{m}\\right) = (-1)^{\\frac{m-1}{2}\\cdot\\frac{n-1}{2}}$.',
    keyIdea:
      'For odd integers $m, n$, the maps $n \\mapsto \\frac{n-1}{2} \\bmod 2$ and $n \\mapsto \\frac{n^2-1}{8} \\bmod 2$ turn multiplication into addition modulo $2$, lifting both supplements and Quadratic Reciprocity verbatim from primes to arbitrary odd composite denominators.',
    steps: [
      {
        label: '1. Multiplicative Definition & Periodicity Modulo n',
        math: [
          '\\left(\\frac{a}{n}\\right) = \\prod_{i=1}^r \\left(\\frac{a}{p_i}\\right)^{e_i}, \\qquad \\left(\\frac{a_1 a_2}{n}\\right) = \\left(\\frac{a_1}{n}\\right)\\left(\\frac{a_2}{n}\\right), \\qquad \\left(\\frac{a}{mn}\\right) = \\left(\\frac{a}{m}\\right)\\left(\\frac{a}{n}\\right)',
          'a_1 \\equiv a_2 \\pmod{n} \\implies \\forall i,\\; a_1 \\equiv a_2 \\pmod{p_i} \\implies \\left(\\frac{a_1}{n}\\right) = \\left(\\frac{a_2}{n}\\right)',
        ],
        note: 'Complete multiplicativity in both slots follows directly from grouping the prime factorizations of $m, n$ and using the multiplicativity of each Legendre symbol (Thm 9.12(4)).',
        tag: 'jacobi-def',
        chips: [{ text: 'Bimultiplicative & periodic mod $n$', tone: 'blue', tag: 'jacobi-def' }],
      },
      {
        label: '2. Prove Both Supplements via Odd-Integer Additive Homomorphisms',
        math: [
          '\\frac{mn - 1}{2} - \\frac{m - 1}{2} - \\frac{n - 1}{2} = \\frac{(m - 1)(n - 1)}{2} \\equiv 0 \\pmod{2} \\implies \\left(\\frac{-1}{n}\\right) = (-1)^{(n-1)/2}',
          '\\frac{(mn)^2 - 1}{8} - \\frac{m^2 - 1}{8} - \\frac{n^2 - 1}{8} = \\frac{(m^2 - 1)(n^2 - 1)}{8} \\equiv 0 \\pmod{2} \\implies \\left(\\frac{2}{n}\\right) = (-1)^{(n^2-1)/8}',
        ],
        note: 'Because $m, n$ are odd, $2 \\mid (m - 1)$ and $2 \\mid (n - 1)$ make $(m - 1)(n - 1)/2$ even, while $8 \\mid (m^2 - 1)$ and $8 \\mid (n^2 - 1)$ make $(m^2 - 1)(n^2 - 1)/8$ even (in fact divisible by $8$). Induction over $n = \\prod p_i^{e_i}$ then proves both supplements from Theorem 9.14.',
        isKeyManipulation: true,
        tag: 'supplements',
        chips: [{ text: '$\\frac{mn-1}{2} \\equiv \\frac{m-1}{2} + \\frac{n-1}{2} \\pmod{2}$', tone: 'green', tag: 'supplements' }],
      },
      {
        label: '3. Lift Prime Quadratic Reciprocity to Odd Coprime m, n',
        math: [
          'p \\nmid n = \\prod_{i=1}^r p_i^{e_i} \\implies \\left(\\frac{p}{n}\\right)\\left(\\frac{n}{p}\\right) = (-1)^{\\frac{p - 1}{2}\\sum_{i=1}^r e_i \\frac{p_i - 1}{2}} = (-1)^{\\frac{p - 1}{2}\\cdot\\frac{n - 1}{2}} \\implies \\left(\\frac{m}{n}\\right)\\left(\\frac{n}{m}\\right) = (-1)^{\\frac{m-1}{2}\\cdot\\frac{n-1}{2}}',
        ],
        note: 'First apply prime Quadratic Reciprocity (Thm 9.15) to any odd prime $p \\nmid n$ against each factor $p_i$ of $n = \\prod_{i=1}^r p_i^{e_i}$ and collapse the exponent sum via Step 2.\n\nFactoring $m = \\prod_{i=1}^r p_i^{e_i}$ (coprime to $n$) and applying that prime-versus-$n$ identity to each factor $p_i$ then collapses the second sum by Step 2 to give $(-1)^{\\frac{m - 1}{2}\\cdot\\frac{n - 1}{2}}$.',
        isKeyManipulation: true,
        tag: 'extended-qr',
        chips: [{ text: 'Flip without factoring', tone: 'gold', tag: 'extended-qr' }],
      },
      {
        label: '4. Fast Factor-Free Computation & Crucial Non-Residue Warning',
        math: [
          '\\left(\\frac{219}{383}\\right) = -\\left(\\frac{383}{219}\\right) = -\\left(\\frac{4 \\cdot 41}{219}\\right) = -\\left(\\frac{41}{219}\\right) = -\\left(\\frac{219}{41}\\right) = -\\left(\\frac{14}{41}\\right) = -\\left(\\frac{7}{41}\\right) = -\\left(\\frac{41}{7}\\right) = -\\left(\\frac{-1}{7}\\right) = +1',
          '\\text{Counterexample: } \\left(\\frac{2}{15}\\right) = \\left(\\frac{2}{3}\\right)\\left(\\frac{2}{5}\\right) = (-1)(-1) = +1, \\quad \\text{yet } x^2 \\equiv 2 \\pmod{15} \\text{ has no solution}',
        ],
        note: 'We evaluated $\\left(\\frac{219}{383}\\right) = +1$ (and since $383$ is prime, $219$ is indeed a square modulo $383$) without ever factoring $219 = 3 \\cdot 73$, peeling out only powers of $2$ along the way.',
        tag: 'fast-eval',
        chips: [{ text: '$\\left(\\frac{2}{15}\\right) = +1$ yet non-QR', tone: 'red', tag: 'fast-eval' }],
      },
    ],
    takeaway:
      'To evaluate a Legendre symbol $\\left(\\frac{a}{p}\\right)$ rapidly, treat it as a Jacobi symbol: reduce modulo the denominator, extract powers of $2$, and flip odd integers directly without factoring composite numerators.',
    pitfall:
      'For composite odd $n$, $\\left(\\frac{a}{n}\\right) = -1$ does prove that $a$ is a quadratic non-residue modulo $n$, whereas $\\left(\\frac{a}{n}\\right) = +1$ does not guarantee solvability.\n\nThe classic counterexample is $\\left(\\frac{2}{15}\\right) = \\left(\\frac{2}{3}\\right)\\left(\\frac{2}{5}\\right) = (-1)(-1) = +1$, yet $x^2 \\equiv 2 \\pmod{15}$ has no solution because $2$ is a non-residue modulo both $3$ and $5$.',
    relations: [
      { kind: 'requires', target: '9/def-9.11' },
      { kind: 'requires', target: '9/thm-9.14' },
      { kind: 'requires', target: '9/thm-9.15' },
    ],
  },
  {
    id: 'thm-9.21',
    chapter: 9,
    badge: 'Thm 9.21',
    title: 'Quadratic Congruences Modulo Prime Powers & Composite Moduli',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    source: 'Burton §9.4 Thm 9.11–9.13 (Composite Quadratic Congruences)',
    statement:
      'Let $n = 2^e \\prod_{i=1}^r p_i^{k_i}$ (distinct odd primes $p_i$, $k_i \\ge 1$, $e \\ge 0$) and let $a \\in \\mathbb{Z}$ satisfy $\\gcd(a, n) = 1$. Then $x^2 \\equiv a \\pmod{n}$ is solvable if and only if: (1) $\\left(\\frac{a}{p_i}\\right) = +1$ for every odd prime $p_i \\mid n$; and (2) for the $2$-adic factor, either $e \\le 1$ (no condition), $e = 2$ with $a \\equiv 1 \\pmod{4}$, or $e \\ge 3$ with $a \\equiv 1 \\pmod{8}$. When solvable, the exact number of incongruent solutions modulo $n$ is $2^{r + \\delta}$, where $\\delta = 0$ if $e \\le 1$, $\\delta = 1$ if $e = 2$, and $\\delta = 2$ if $e \\ge 3$ (specifically $2$ solutions mod each $p_i^{k_i}$, and $1, 2, 4$ solutions mod $2^e$ for $e = 1, 2, \\ge 3$ respectively).',
    keyIdea:
      'Split $x^2 \\equiv a \\pmod{n}$ into independent prime-power congruences via CRT (Thm 4.7). Odd prime powers lift uniquely from modulo $p$ by Hensel’s Lemma because $2x \\not\\equiv 0 \\pmod{p}$.\n\nPowers of $2$ behave differently: for $e \\ge 3$, solvability requires $a \\equiv 1 \\pmod{8}$ and yields four solutions, $\\pm x$ and $\\pm x + 2^{e-1}$.',
    whyItWorks:
      'Because coprime moduli act independently under CRT, solving $x^2 \\equiv a \\pmod{n}$ reduces to prime powers. For odd $p$, the derivative $2x$ is invertible modulo $p$, so each of the two roots modulo $p$ lifts uniquely to $p^k$.\n\nFor $p = 2$, the derivative $2x$ is always even. That forces $a \\equiv 1 \\pmod{8}$ and lets half-shifts $x + 2^{e-1}$ square to the same residue modulo $2^e$, producing four solutions instead of two.',
    steps: [
      {
        label: '1. Lift Odd Prime Roots Modulo pᵏ via Hensel’s Lemma (2 Solutions)',
        math: [
          'x_1^2 \\equiv a \\pmod{p} \\implies 2x_1 \\not\\equiv 0 \\pmod{p} \\; (p \\text{ odd},\\; p \\nmid a)',
          'x^2 \\equiv a \\pmod{p^k} \\text{ solvable} \\iff \\left(\\frac{a}{p}\\right) = +1 \\quad (\\text{with exactly } 2 \\text{ solutions } \\pm x \\bmod p^k)',
        ],
        note: 'Necessity is immediate since $p \\mid p^k$. Conversely, if $\\left(\\frac{a}{p}\\right) = +1$, there are $2$ roots $\\pm x_1 \\pmod{p}$ with invertible derivative $2x_1 \\not\\equiv 0 \\pmod{p}$, so Hensel’s Lemma (Thm 4.16) lifts each root uniquely to $p^k$ via $x_{k_0 + 1} \\equiv x_{k_0} - (2x_{k_0})^{-1}(x_{k_0}^2 - a) \\pmod{p^{k_0 + 1}}$.',
        isKeyManipulation: true,
        tag: 'odd-pk-lift',
        chips: [{ text: 'Odd $p^k$: solvable $\\iff (a/p) = 1$ ($2$ roots)', tone: 'blue', tag: 'odd-pk-lift' }],
      },
      {
        label: '2. Classify Powers of 2: Mod 2, Mod 4, and the Mod 8 Condition for 2ᵉ',
        math: [
          'e = 1:\\; x \\equiv 1 \\pmod{2}; \\qquad e = 2:\\; a \\equiv 1 \\pmod{4}; \\qquad e \\ge 3:\\; a \\equiv 1 \\pmod{8}',
          'x_{e_0}^2 \\equiv a + 2^{e_0} \\pmod{2^{e_0 + 1}} \\; (e_0 \\ge 3) \\implies (x_{e_0} + 2^{e_0 - 1})^2 \\equiv a + (1 + x_{e_0})2^{e_0} \\equiv a \\pmod{2^{e_0 + 1}}',
        ],
        note: 'For odd $x$, we always have $x^2 \\equiv 1 \\pmod{8}$, which makes $a \\equiv 1 \\pmod{4}$ necessary for $e = 2$ and $a \\equiv 1 \\pmod{8}$ necessary for $e \\ge 3$.\n\nConversely, $x_3 = 1$ solves $x^2 \\equiv a \\pmod{8}$. For $e_0 \\ge 3$, $2e_0 - 2 \\ge e_0 + 1$ and $x_{e_0}$ is odd, so either $x_{e_0}$ itself or $x_{e_0} + 2^{e_0 - 1}$ lifts any mod-$2^{e_0}$ solution to $2^{e_0 + 1}$ inductively.',
        isKeyManipulation: true,
        tag: 'pow2-lift',
        chips: [{ text: '$2^e$ ($e \\ge 3$): solvable $\\iff a \\equiv 1 \\pmod{8}$', tone: 'green', tag: 'pow2-lift' }],
      },
      {
        label: '3. Count the Exact 4 Solutions Modulo 2ᵉ (e ≥ 3) via Difference of Squares',
        math: [
          'x^2 \\equiv x_0^2 \\pmod{2^e} \\iff 2^e \\mid (x - x_0)(x + x_0), \\qquad 2 \\parallel \\gcd(x - x_0, x + x_0)',
          '\\iff 2^{e-1} \\mid (x - x_0) \\;\\lor\\; 2^{e-1} \\mid (x + x_0) \\iff x \\equiv \\pm x_0 \\text{ or } \\pm x_0 + 2^{e-1} \\pmod{2^e}',
        ],
        note: 'Because $x$ and $x_0$ are odd, $(x + x_0) - (x - x_0) = 2x_0 \\equiv 2 \\pmod{4}$. Exactly one of the two even factors $x - x_0$ and $x + x_0$ is $2 \\pmod{4}$ while the other is divisible by $4$, so $2 \\parallel \\gcd(x - x_0, x + x_0)$.\n\nTherefore $2^e$ divides their product if and only if $2^{e-1}$ divides one of the factors. Since $e \\ge 3$, the four classes $\\pm x_0$ and $\\pm x_0 + 2^{e-1}$ are pairwise distinct modulo $2^e$.',
        tag: 'pow2-count',
        chips: [{ text: '$e \\ge 3$: exactly $4$ roots mod $2^e$', tone: 'violet', tag: 'pow2-count' }],
      },
      {
        label: '4. Assemble General Composite Moduli via CRT (Exact Root Count)',
        math: [
          '\\#\\text{solutions mod } n = (\\#\\text{mod } 2^e)\\prod_{i=1}^r (\\#\\text{mod } p_i^{k_i}) = 2^{\\delta} \\cdot 2^r = 2^{r + \\delta}, \\qquad \\delta = \\begin{cases} 0 & e \\le 1, \\\\ 1 & e = 2, \\\\ 2 & e \\ge 3 \\end{cases}',
        ],
        note: 'By the Chinese Remainder Theorem (Thm 4.7), $x^2 \\equiv a \\pmod{n}$ is equivalent to the prime-power system modulo $2^e$ and $p_i^{k_i}$, so solutions exist if and only if all local conditions hold together.\n\nTheir solution counts multiply to $2^{r + \\delta}$. For instance, $x^2 \\equiv 49 \\pmod{120}$ has $r = 2$ and $e = 3$, giving $2^{2 + 2} = 16$ solutions.',
        isKeyManipulation: true,
        tag: 'crt-count',
        chips: [{ text: 'Total roots $= 2^{r + \\delta}$ via CRT', tone: 'gold', tag: 'crt-count' }],
      },
    ],
    takeaway:
      'To test solvability and count roots of $x^2 \\equiv a \\pmod{n}$ ($\\gcd(a, n) = 1$), factor $n = 2^e \\prod p_i^{k_i}$, check $\\left(\\frac{a}{p_i}\\right) = +1$ at each odd prime individually (not via the Jacobi product), check $a \\bmod 4$ or $8$ for $2^e$, and multiply the local counts to get $2^{r + \\delta}$.',
    pitfall:
      'First, never rely on the Jacobi symbol $\\left(\\frac{a}{n}\\right) = +1$ alone instead of checking each prime factor individually: $\\left(\\frac{2}{15}\\right) = +1$ yet there are zero solutions.\n\nSecond, for $2^e$ with $e \\ge 3$, $x^2 \\equiv a \\pmod{2^e}$ requires $a \\equiv 1 \\pmod{8}$, not modulo $4$, and yields four roots rather than two. Third, always verify $\\gcd(a, n) = 1$ before applying this count.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '4/thm-4.16' },
      { kind: 'requires', target: '9/def-9.11' },
      { kind: 'commonlyConfusedWith', target: '9/thm-9.20' },
    ],
  },
  {
    id: 'thm-9.23',
    chapter: 9,
    badge: 'Thm 9.23',
    title: 'Legendre Character Sums & Counting Circle Points x² + y² ≡ a in 𝔽ₚ',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    source: 'MONT §8.4–8.5 Lem 8.4.1–8.4.3 & Thm 8.5.1',
    statement:
      'Let $p$ be an odd prime. (1) Linear Character Sum: For any $a, b \\in \\mathbb{Z}$ with $p \\nmid a$, $\\sum_{x=0}^{p-1} \\left(\\frac{ax + b}{p}\\right) = 0$. (2) Quadratic Character Sum: For any $c \\in \\mathbb{Z}$ with $p \\nmid c$, $\\sum_{x=0}^{p-1} \\left(\\frac{x^2 + c}{p}\\right) = -1$ (more generally, for $p \\nmid A$, $\\sum_{x=0}^{p-1} \\left(\\frac{Ax^2 + Bx + C}{p}\\right) = -\\left(\\frac{A}{p}\\right)$ when $p \\nmid (B^2 - 4AC)$, and $(p - 1)\\left(\\frac{A}{p}\\right)$ when $p \\mid (B^2 - 4AC)$). (3) Circle Point Count: For any $a \\in \\mathbb{Z}$ with $p \\nmid a$, the exact number of solutions $(x, y) \\in \\mathbb{F}_p^2$ to $x^2 + y^2 \\equiv a \\pmod{p}$ is $N = \\sum_{x=0}^{p-1}\\left(1 + \\left(\\frac{a - x^2}{p}\\right)\\right) = p - (-1)^{(p-1)/2}$ (so $p - 1$ if $p \\equiv 1 \\pmod{4}$, and $p + 1$ if $p \\equiv 3 \\pmod{4}$).',
    keyIdea:
      'Count solutions to the hyperbola $y^2 - x^2 \\equiv c \\pmod{p}$ in two ways: sum $1 + \\left(\\frac{x^2 + c}{p}\\right)$ over $x$, or factor $(y - x)(y + x) \\equiv c \\pmod{p}$, which has $p - 1$ solutions.\n\nComparing the two counts pins down $\\sum \\left(\\frac{x^2 + c}{p}\\right) = -1$ without casework and yields the circle count $x^2 + y^2 \\equiv a$ directly.',
    whyItWorks:
      'When counting points on $y^2 \\equiv x^2 + c \\pmod{p}$ or $y^2 \\equiv a - x^2 \\pmod{p}$, each $x$ contributes $1 + \\left(\\frac{x^2 + c}{p}\\right)$ (or $1 + \\left(\\frac{a - x^2}{p}\\right)$) solutions, turning curve geometry over $\\mathbb{F}_p$ into a Legendre sum.\n\nFor $y^2 - x^2 \\equiv c$, the coordinate change $x_1 = y - x$, $y_1 = y + x$ turns the hyperbola into $x_1 y_1 \\equiv c$. Every nonzero $x_1$ pairs with a unique $y_1 = c x_1^{-1}$, giving $p - 1$ points and fixing the quadratic sum at $-1$.',
    steps: [
      {
        label: '1. Linear Legendre Sum Vanishes by Affine Permutation of 𝔽ₚ',
        math: [
          'p \\nmid a \\implies \\{ax + b \\bmod p : x \\in \\mathbb{F}_p\\} = \\mathbb{F}_p \\implies \\sum_{x=0}^{p-1} \\left(\\frac{ax + b}{p}\\right) = \\sum_{y=0}^{p-1} \\left(\\frac{y}{p}\\right) = 0 + \\frac{p - 1}{2}(+1) + \\frac{p - 1}{2}(-1) = 0',
        ],
        note: 'Because $p \\nmid a$, the affine map $x \\mapsto ax + b \\pmod{p}$ is a bijection on $\\mathbb{F}_p$.\n\nBy Even Bisection in Theorem 9.12(2), the $+1$ values from quadratic residues and $-1$ values from non-residues occur equally often alongside $\\left(\\frac{0}{p}\\right) = 0$, so the linear sum cancels cleanly to $0$.',
        tag: 'char-lin',
        chips: [{ text: '$\\sum_{x=0}^{p-1} (\\frac{ax+b}{p}) = 0$ ($p \\nmid a$)', tone: 'blue', tag: 'char-lin' }],
      },
      {
        label: '2. Quadratic Sum ∑ (x² + c / p) = −1 via Hyperbola Bijection x₁y₁ ≡ c',
        math: [
          '\\#\\{(x, y) \\in \\mathbb{F}_p^2 : y^2 - x^2 \\equiv c \\pmod{p}\\} = \\sum_{x=0}^{p-1} \\left(1 + \\left(\\frac{x^2 + c}{p}\\right)\\right) = p + \\sum_{x=0}^{p-1} \\left(\\frac{x^2 + c}{p}\\right)',
          'x_1 := y - x,\\; y_1 := y + x \\; (p \\text{ odd}) \\implies x_1 y_1 \\equiv c \\pmod{p} \\implies p - 1 \\text{ points} \\implies \\sum_{x=0}^{p-1} \\left(\\frac{x^2 + c}{p}\\right) = -1',
        ],
        note: 'Because $p$ is odd, $2$ is invertible modulo $p$, so $(x, y) \\mapsto (x_1, y_1) = (y - x, y + x)$ is a bijection on $\\mathbb{F}_p^2$ with inverse $x = (y_1 - x_1)/2$, $y = (y_1 + x_1)/2$.\n\nSince $p \\nmid c$, every nonzero $x_1 \\in \\mathbb{F}_p^\\times$ determines a unique $y_1 \\equiv c x_1^{-1} \\pmod{p}$. This gives $p - 1$ points and forces the quadratic sum to equal $-1$ uniformly for every $c \\not\\equiv 0 \\pmod{p}$.',
        isKeyManipulation: true,
        tag: 'char-quad',
        chips: [{ text: '$\\sum_{x=0}^{p-1} (\\frac{x^2 + c}{p}) = -1$ ($p \\nmid c$)', tone: 'green', tag: 'char-quad' }],
      },
      {
        label: '3. Count Circle Points x² + y² ≡ a (mod p): p − (−1/p)',
        math: [
          'N = \\sum_{x=0}^{p-1} \\left(1 + \\left(\\frac{a - x^2}{p}\\right)\\right) = p + \\left(\\frac{-1}{p}\\right)\\sum_{x=0}^{p-1} \\left(\\frac{x^2 - a}{p}\\right) = p - \\left(\\frac{-1}{p}\\right) = p - (-1)^{(p-1)/2}',
        ],
        note: 'Factor out $\\left(\\frac{-1}{p}\\right)$ via complete multiplicativity in Theorem 9.12(4) and apply Step 2 with $c = -a$, which is valid since $p \\nmid a$.\n\nBy the First Supplement in Theorem 9.14(1), the circle holds exactly $p - 1$ points when $p \\equiv 1 \\pmod{4}$ and $p + 1$ points when $p \\equiv 3 \\pmod{4}$.',
        isKeyManipulation: true,
        tag: 'circle-count',
        chips: [{ text: '$N = p - (-1)^{(p-1)/2} \\in \\{p - 1, p + 1\\}$', tone: 'gold', tag: 'circle-count' }],
      },
      {
        label: '4. General Quadratic Discriminant Formula & Stereographic Interpretation',
        math: [
          '4A(Ax^2 + Bx + C) = (2Ax + B)^2 - \\Delta \\; (\\Delta = B^2 - 4AC) \\implies \\sum_{x=0}^{p-1} \\left(\\frac{Ax^2 + Bx + C}{p}\\right) = \\begin{cases} -\\left(\\frac{A}{p}\\right) & p \\nmid \\Delta, \\\\ (p - 1)\\left(\\frac{A}{p}\\right) & p \\mid \\Delta \\end{cases}',
        ],
        note: 'Completing the square reduces any quadratic with $p \\nmid A$ to Step 2 via the bijection $y = 2Ax + B$. Geometrically, stereographic projection from a point on $x^2 + y^2 \\equiv a$ over $\\mathbb{F}_p$ maps slopes $t \\in \\mathbb{F}_p \\cup \\{\\infty\\}$ to points on the circle.\n\nOnly slopes solving $t^2 \\equiv -1 \\pmod{p}$ fail to intersect again: two missing asymptotes when $p \\equiv 1 \\pmod{4}$ leave $p - 1$ points, while zero missing asymptotes when $p \\equiv 3 \\pmod{4}$ leave all $p + 1$ points.',
        tag: 'stereo-gen',
        chips: [{ text: 'Stereographic: $(p + 1) - (1 + (-1/p))$', tone: 'violet', tag: 'stereo-gen' }],
      },
    ],
    takeaway:
      'Keep $\\sum_{x=0}^{p-1} \\left(\\frac{x^2 + c}{p}\\right) = -1$ ($p \\nmid c$) and the circle count $p - (-1)^{(p-1)/2}$ at hand: they resolve consecutive-QR counts, quadratic curve counts over $\\mathbb{F}_p$, and V. Lebesgue’s proof of Quadratic Reciprocity (Thm 9.15 Proof 2).',
    pitfall:
      'Never apply $\\sum_{x=0}^{p-1} \\left(\\frac{x^2 + c}{p}\\right) = -1$ when $p \\mid c$, or when the discriminant $\\Delta = B^2 - 4AC$ vanishes modulo $p$.\n\nWhen $p \\mid c$, $\\left(\\frac{x^2}{p}\\right) = +1$ for all $p - 1$ nonzero $x$ and $0$ at $x = 0$, so the sum jumps from $-1$ to $p - 1$. Likewise, $x^2 + y^2 \\equiv 0 \\pmod{p}$ degenerates into lines with $p + (p - 1)(-1)^{(p-1)/2}$ points.',
    relations: [
      { kind: 'requires', target: '9/thm-9.12' },
      { kind: 'requires', target: '9/thm-9.14' },
      { kind: 'motivates', target: '9/thm-9.18' },
    ],
  },
  {
    id: 'thm-9.16',
    chapter: 9,
    badge: 'Thm 9.16',
    title: 'Prime Divisors of x² + y² Congruent to 3 (mod 4)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 332,
    statement:
      'Let $p \\equiv 3 \\pmod{4}$ be a prime. If $x, y \\in \\mathbb{Z}$ satisfy $p \\mid (x^2 + y^2)$, then $p \\mid x$ and $p \\mid y$ (and hence $p^2 \\mid (x^2 + y^2)$).',
    keyIdea:
      'If $p \\nmid y$, invert $y$ modulo $p$ to obtain $(xy^{-1})^2 \\equiv -1 \\pmod{p}$, contradicting the First Supplement $\\left(\\frac{-1}{p}\\right) = -1$ for $p \\equiv 3 \\pmod{4}$.',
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
      'Whenever a prime $p \\equiv 3 \\pmod{4}$ divides $x^2 + y^2$, it must divide both $x$ and $y$, which immediately resolves Mordell equations such as $y^2 + 1 = x^3 + 8$ (L3.3) and proves necessity in Fermat’s Two-Square Theorem.',
    pitfall:
      'This divisibility property holds only for primes $p \\equiv 3 \\pmod{4}$. For $p = 2$ ($2 \\mid 1^2 + 1^2$) or $p \\equiv 1 \\pmod{4}$ ($5 \\mid 1^2 + 2^2$), $p$ can divide $x^2 + y^2$ while dividing neither $x$ nor $y$.',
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
      'Map the $(\\lfloor\\sqrt{p}\\rfloor + 1)^2 > p$ pairs in $\\{0, 1, \\dots, \\lfloor\\sqrt{p}\\rfloor\\}^2$ to $(ax - y) \\bmod p$: the Pigeonhole Principle forces a collision whose difference $(x_0, y_0)$ obeys $1 \\le x_0, |y_0| < \\sqrt{p}$.',
    steps: [
      {
        label: '1. Build the (k + 1) × (k + 1) grid with k = ⌊√p⌋ so |S| > p',
        whyMove: 'Choose side length $k + 1 = \\lfloor\\sqrt{p}\\rfloor + 1$ so the square lattice $S = \\{0, 1, \\dots, k\\}^2$ holds strictly more than $p$ points while keeping every coordinate difference below $\\sqrt{p}$.',
        lines: [
          {
            math: 'k := \\lfloor \\sqrt{p} \\rfloor \\implies k < \\sqrt{p} < k + 1',
            reason: 'Since $p$ is prime, $\\sqrt{p}$ is irrational, giving strict bounds on both sides of $\\sqrt{p}$.',
          },
          {
            math: 'S := \\{0, 1, \\dots, k\\}^2 \\implies |S| = (k + 1)^2 > (\\sqrt{p})^2 = p',
            reason: 'Squaring $k + 1 > \\sqrt{p}$ ensures $S$ has strictly more grid pairs than the $p$ residue classes modulo $p$.',
            highlight: true,
          },
        ],
        math: ['k := \\lfloor \\sqrt{p} \\rfloor, \\qquad S := \\{0, 1, \\dots, k\\}^2 \\implies |S| = (k + 1)^2 > (\\sqrt{p})^2 = p'],
        note: 'Because $k + 1 > \\sqrt{p}$, there are strictly more grid points in $S$ than residue classes in $\\{0, 1, \\dots, p - 1\\}$ (e.g. $4^2 = 16 > 13$ in Fig 9.5).',
        tag: 'grid',
        chips: [{ text: '$(k + 1)^2 > p$', tone: 'blue', tag: 'grid' }],
      },
      {
        label: '2. Map S into ℤ/pℤ via (x, y) ↦ (ax − y) mod p',
        whyMove: 'Send every pair $(x, y) \\in S$ to the linear combination $(ax - y) \\bmod p$ so the Pigeonhole Principle forces two distinct lattice points into the same residue class.',
        lines: [
          {
            math: 'r : S \\to \\{0, 1, \\dots, p - 1\\}, \\qquad r(x, y) := (ax - y) \\bmod p',
            reason: 'Each of the $(k + 1)^2$ pairs in $S$ lands in one of only $p$ possible remainder boxes modulo $p$.',
          },
          {
            math: '|S| = (k + 1)^2 > p \\xRightarrow{\\text{Pigeonhole}} \\exists\\, (x_1, y_1) \\neq (x_2, y_2) \\in S \\text{ with } ax_1 - y_1 \\equiv ax_2 - y_2 \\pmod{p}',
            reason: 'Because the domain strictly outnumbers the codomain, at least two distinct grid points must collide modulo $p$.',
            highlight: true,
          },
        ],
        math: ['r(x, y) := (ax - y) \\bmod p \\in \\{0, 1, \\dots, p - 1\\}, \\qquad |S| = (k + 1)^2 > p'],
        note: 'Sending every grid point $(x, y) \\in S$ to the remainder $(ax - y) \\bmod p$ maps more than $p$ inputs into only $p$ possible residues modulo $p$, so the Pigeonhole Principle forces at least two distinct pairs $(x_1, y_1) \\neq (x_2, y_2)$ to collide.',
        isKeyManipulation: true,
        tag: 'map',
        chips: [{ text: '$r(x, y) = (ax - y) \\bmod p$ ($|S| > p$)', tone: 'violet', tag: 'map' }],
      },
      {
        label: '3. Subtract colliding grid pairs and verify 1 ≤ x₀, |y₀| < √p',
        whyMove: 'Subtract the two colliding pairs $(x_1, y_1)$ and $(x_2, y_2)$ to cancel the shared remainder and verify that neither coordinate difference can vanish.',
        lines: [
          {
            math: 'ax_1 - y_1 \\equiv ax_2 - y_2 \\pmod{p} \\implies a(x_1 - x_2) \\equiv y_1 - y_2 \\pmod{p}, \\qquad |x_1 - x_2|,\\; |y_1 - y_2| \\le k < \\sqrt{p}',
            reason: 'Both coordinates lie in $[0, k]$, so their differences stay bounded in absolute value by $k < \\sqrt{p} < p$.',
          },
          {
            math: 'x_1 = x_2 \\implies p \\mid (y_1 - y_2) \\implies y_1 = y_2 \\; (\\bot)',
            reason: 'If $x_1 = x_2$, then $p \\mid (y_1 - y_2)$ with $|y_1 - y_2| < p$ forces $y_1 = y_2$, contradicting $(x_1, y_1) \\neq (x_2, y_2)$.',
          },
          {
            math: 'y_1 = y_2 \\implies p \\mid a(x_1 - x_2) \\xRightarrow{p \\nmid a} p \\mid (x_1 - x_2) \\implies x_1 = x_2 \\; (\\bot)',
            reason: 'Similarly, if $y_1 = y_2$, then $p \\nmid a$ and $|x_1 - x_2| < p$ force $x_1 = x_2$, again contradicting distinctness.',
          },
          {
            math: 'x_0 := x_1 - x_2,\\; y_0 := y_1 - y_2 \\; (x_1 > x_2 \\text{ WLOG}) \\implies 1 \\le x_0 < \\sqrt{p},\\; 1 \\le |y_0| < \\sqrt{p},\\; ax_0 \\equiv y_0 \\pmod{p}',
            reason: 'Swapping the two pairs if needed makes $x_0 > 0$ while keeping $y_0 \\neq 0$ and $|y_0| < \\sqrt{p}$.',
            highlight: true,
          },
        ],
        math: [
          'ax_1 - y_1 \\equiv ax_2 - y_2 \\pmod{p} \\implies a(x_1 - x_2) \\equiv y_1 - y_2 \\pmod{p}',
          'x_0 := x_1 - x_2,\\; y_0 := y_1 - y_2 \\; (x_1 > x_2 \\text{ WLOG}) \\implies 1 \\le x_0 < \\sqrt{p},\\; 1 \\le |y_0| < \\sqrt{p},\\; ax_0 \\equiv y_0 \\pmod{p}',
        ],
        note: 'Since $|x_1 - x_2|, |y_1 - y_2| \\le k < \\sqrt{p} < p$ and $p \\nmid a$, neither $x_1 = x_2$ nor $y_1 = y_2$ can occur without forcing both pairs equal; swapping pairs if needed gives $1 \\le x_0 < \\sqrt{p}$, $1 \\le |y_0| < \\sqrt{p}$, and $ax_0 \\equiv y_0 \\pmod{p}$.',
        isKeyManipulation: true,
        tag: 'coll1',
        chips: [
          { text: '$a(x_1 - x_2) \\equiv y_1 - y_2 \\pmod{p}$', tone: 'red', tag: 'coll1' },
          { text: '$1 \\le x_0, |y_0| < \\sqrt{p}$', tone: 'gold', tag: 'coll2' },
        ],
      },
      {
        label: '4. Square to extract x₀² + y₀² = p when a² ≡ −1',
        whyMove: 'Apply the small congruence $ax_0 \\equiv y_0 \\pmod{p}$ to a root of $a^2 \\equiv -1 \\pmod{p}$ so $p \\mid (x_0^2 + y_0^2)$ and the strict box bound $0 < x_0^2 + y_0^2 < 2p$ leaves only $p$.',
        lines: [
          {
            math: 'a^2 \\equiv -1 \\pmod{p} \\;\\land\\; y_0 \\equiv ax_0 \\pmod{p} \\implies x_0^2 + y_0^2 \\equiv x_0^2 + a^2 x_0^2 = (1 + a^2)x_0^2 \\equiv 0 \\pmod{p}',
            reason: 'Squaring $y_0 \\equiv ax_0 \\pmod{p}$ turns $x_0^2 + y_0^2$ into a multiple of $p$.',
          },
          {
            math: '1 \\le x_0, |y_0| < \\sqrt{p} \\implies 0 < x_0^2 + y_0^2 < p + p = 2p \\implies x_0^2 + y_0^2 = p',
            reason: 'Because $p$ is the sole positive multiple of $p$ strictly below $2p$, the sum of squares must equal $p$ itself.',
            highlight: true,
          },
        ],
        math: ['a^2 \\equiv -1 \\pmod{p},\\; a x_0 \\equiv y_0 \\implies p \\mid (x_0^2 + y_0^2),\\quad 0 < x_0^2 + y_0^2 < 2p \\implies x_0^2 + y_0^2 = p'],
        note: 'Because both $x_0$ and $|y_0|$ lie strictly below $\\sqrt{p}$, we have $0 < x_0^2 + y_0^2 < p + p = 2p$. The only positive multiple of $p$ in $(0, 2p)$ is $p$ itself, proving Fermat’s Two-Square Theorem directly.',
        isKeyManipulation: true,
        tag: 'sumsq',
        chips: [{ text: '$x_0^2 + y_0^2 = p$', tone: 'green', tag: 'sumsq' }],
      },
    ],
    pitfall:
      'Setting the grid bound to $k = \\lfloor \\sqrt{p} \\rfloor - 1$ instead of $k = \\lfloor \\sqrt{p} \\rfloor$ leaves too few pairs: you need $(k + 1)^2 > p$ grid points to force a Pigeonhole collision across $p$ residues.\n\nWatch the sign of $y_0 = y_1 - y_2$ as well: since $1 \\le |y_0| < \\sqrt{p}$ can be negative, retain $\\pm$ when writing $ax \\equiv \\pm y \\pmod{p}$ in positive integers.',
    takeaway:
      'Thue’s Lemma represents any nonzero residue $a \\bmod p$ as a small modular fraction $y_0 / x_0 \\pmod{p}$ with both $|x_0|$ and $|y_0|$ strictly below $\\sqrt{p}$, converting $a^2 \\equiv -1 \\pmod{p}$ directly into $x_0^2 + y_0^2 = p$.',
  },
  {
    id: 'thm-9.18',
    chapter: 9,
    badge: 'Thm 9.18',
    title: "Fermat's Two-Square Theorem & General Sum-of-Two-Squares Criterion",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 333,
    statement:
      '(1) Primes: A prime $p$ can be written as $p = x^2 + y^2$ ($x, y \\in \\mathbb{Z}$) if and only if $p = 2$ or $p \\equiv 1 \\pmod{4}$. Moreover, for $p \\equiv 1 \\pmod{4}$, this representation is unique up to signs and interchanging $x$ and $y$. (2) General Integers: A positive integer $n = 2^e \\prod_i p_i^{a_i} \\prod_j q_j^{b_j}$ (with distinct primes $p_i \\equiv 1 \\pmod{4}$ and $q_j \\equiv 3 \\pmod{4}$) is a sum of two integer squares $n = x^2 + y^2$ if and only if every exponent $b_j = v_{q_j}(n)$ (Def 2.12) of a prime $q_j \\equiv 3 \\pmod{4}$ is even.',
    keyIdea:
      'For $p \\equiv 1 \\pmod{4}$, apply Thue’s Lemma to a root of $a^2 \\equiv -1 \\pmod{p}$ to bound $0 < x_0^2 + y_0^2 < 2p$ with $p \\mid (x_0^2 + y_0^2)$; use Brahmagupta–Fibonacci for uniqueness and products, and Theorem 9.16 for evenness of $v_q(n)$.',
    whyItWorks:
      'Every prime $p \\equiv 1 \\pmod{4}$ admits a modular square root of $-1$ ($a^2 + 1 \\equiv 0 \\pmod{p}$), meaning $p$ divides a sum of two squares. Thue’s Pigeonhole Lemma replaces $(a, 1)$ by a small pair $(x_0, y_0)$ with $0 < x_0^2 + y_0^2 < 2p$, and the only multiple of $p$ strictly between $0$ and $2p$ is $p$ itself.',
    steps: [
      {
        label: '1. Prime existence: mod 4 obstruction + Thue squeeze for p ≡ 1 (mod 4)',
        math: ['a^2 \\equiv -1 \\pmod{p},\\; ax_0 \\equiv y_0 \\pmod{p} \\implies p \\mid (x_0^2 + y_0^2) \\;\\land\\; 0 < x_0^2 + y_0^2 < 2p \\implies x_0^2 + y_0^2 = p'],
        note: 'For $p = 2$, we have $2 = 1^2 + 1^2$, while primes $p \\equiv 3 \\pmod{4}$ fail modulo $4$. For $p \\equiv 1 \\pmod{4}$, the First Supplement in Theorem 9.14(1) supplies $a^2 \\equiv -1 \\pmod{p}$, and Thue’s Lemma (Lem 9.17) confines $x_0^2 + y_0^2$ strictly between $0$ and $2p$.',
        isKeyManipulation: true,
        tag: 'thue-squeeze',
        chips: [{ text: '$0 < x_0^2 + y_0^2 < 2p \\implies = p$', tone: 'blue', tag: 'thue-squeeze' }],
      },
      {
        label: '2. Uniqueness for p ≡ 1 (mod 4) via Brahmagupta–Fibonacci',
        math: ['p^2 = (x_1^2 + y_1^2)(x_2^2 + y_2^2) = (x_1 y_2 - x_2 y_1)^2 + (x_1 x_2 + y_1 y_2)^2 = (x_1 y_2 + x_2 y_1)^2 + (x_1 x_2 - y_1 y_2)^2'],
        note: 'By sign symmetry, assume $x_1, y_1, x_2, y_2 > 0$; all four are nonzero since $p$ is odd. Because $x_1^2 y_2^2 \\equiv (-y_1^2)(-x_2^2) = y_1^2 x_2^2 \\pmod{p}$, prime $p$ divides either $x_1 y_2 - x_2 y_1$ or $x_1 y_2 + x_2 y_1$.\n\nIf $p \\mid (x_1 y_2 - x_2 y_1)$, then $x_1 x_2 + y_1 y_2 > 0$ forces $(x_1 y_2 - x_2 y_1)^2 < p^2$, so $x_1 y_2 = x_2 y_1$ and $(x_1, y_1) = (x_2, y_2)$. Otherwise $p \\mid (x_1 y_2 + x_2 y_1) > 0$ forces $x_1 y_2 + x_2 y_1 = p$ and $x_1 x_2 = y_1 y_2$, giving $(x_1, y_1) = (y_2, x_2)$.',
        isKeyManipulation: true,
        tag: 'unique-bf',
        chips: [{ text: 'Unique up to signs & swap', tone: 'green', tag: 'unique-bf' }],
      },
      {
        label: '3. General sufficiency: Brahmagupta–Fibonacci closes products',
        math: ['(x_1^2 + y_1^2)(x_2^2 + y_2^2) = (x_1 x_2 - y_1 y_2)^2 + (x_1 y_2 + y_1 x_2)^2, \\qquad \\prod_j q_j^{b_j} = \\Bigl(\\prod_j q_j^{b_j/2}\\Bigr)^{\\!2} + 0^2 \\; (2 \\mid b_j)'],
        note: 'Every $2$, every $p_i \\equiv 1 \\pmod{4}$, and the even-exponent product $\\prod_j q_j^{b_j}$ are sums of two squares, so repeated Brahmagupta–Fibonacci multiplies them into $n = x^2 + y^2$.',
        tag: 'bf-prod',
        chips: [{ text: 'Products of $x_1^2+y_1^2$ stay sums of two squares', tone: 'violet', tag: 'bf-prod' }],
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
        summary: 'Use two involutions on the finite set S = {(x,y,z) ∈ ℤ>0³ : x² + 4yz = p} to force a fixed point with y = z.',
        steps: [
          {
            label: '1. Define the finite windmill set S for p = 4k + 1',
            whyMove: 'Model $p = 4k + 1$ as the finite positive-integer solution set $S$ of $x^2 + 4yz = p$ so an odd-cardinality involution argument can force a symmetric solution $y = z$.',
            lines: [
              {
                math: 'S := \\bigl\\{(x, y, z) \\in \\mathbb{Z}_{>0}^3 : x^2 + 4yz = p\\bigr\\}, \\qquad p = 4k + 1 \\implies (1, 1, k) \\in S',
                reason: 'Since $1^2 + 4(1)(k) = 4k + 1 = p$, the triple $(1, 1, k)$ lies in $S$, showing $S$ is nonempty.',
              },
              {
                math: 'x^2 < p \\;\\land\\; 4yz < p \\implies 1 \\le x < \\sqrt{p},\\; 1 \\le y, z < \\frac{p}{4} \\implies |S| < \\infty',
                reason: 'Strict positivity bounds all three coordinates above, guaranteeing that $S$ is a finite set.',
                highlight: true,
              },
            ],
            math: ['S := \\bigl\\{(x, y, z) \\in \\mathbb{Z}_{>0}^3 : x^2 + 4yz = p\\bigr\\}'],
            note: 'Because $x^2 < p$ and $4yz < p$, $S$ is finite, and $S$ contains $(1, 1, k)$ since $1^2 + 4(1)(k) = 4k + 1 = p$.',
            tag: 'zag-set',
            chips: [{ text: '$|S| < \\infty$, $(1, 1, k) \\in S$', tone: 'blue', tag: 'zag-set' }],
          },
          {
            label: '2. Zagier’s piecewise involution has unique fixed point (1, 1, k)',
            whyMove: 'Define Zagier’s three-branch piecewise involution $f$ on $S$ and locate its unique fixed point $(1, 1, k)$ so pairing all non-fixed triples proves $|S|$ is odd.',
            lines: [
              {
                math: 'f(x, y, z) := \\begin{cases} (x + 2z,\\; z,\\; y - x - z) & x < y - z, \\\\ (2y - x,\\; y,\\; x - y + z) & y - z < x < 2y, \\\\ (x - 2y,\\; x - y + z,\\; y) & x > 2y \\end{cases}',
                reason: 'Primality of $p$ forbids $x = y - z$ ($p = (y + z)^2$) and $x = 2y$ ($p = 4y(y + z)$), so the three strict regions partition $S$ with $f \\circ f = \\operatorname{id}_S$.',
              },
              {
                math: 'f(x, y, z) = (x, y, z) \\iff x = 2y - x \\iff x = y \\implies x(x + 4z) = p',
                reason: 'Only the middle branch can fix a triple, where $x = 2y - x$ forces $x = y$ and factors $p = x(x + 4z)$.',
              },
              {
                math: 'x = 1,\\; x + 4z = p \\implies (x, y, z) = (1, 1, k) \\implies |S| \\equiv 1 \\pmod{2}',
                reason: 'Because $p = 4k + 1$ is prime and $x + 4z > x \\ge 1$, the sole fixed point is $(1, 1, k)$; pairing all remaining triples shows $|S|$ is odd.',
                highlight: true,
              },
            ],
            math: ['f(x, y, z) := \\begin{cases} (x + 2z,\\; z,\\; y - x - z) & x < y - z, \\\\ (2y - x,\\; y,\\; x - y + z) & y - z < x < 2y, \\\\ (x - 2y,\\; x - y + z,\\; y) & x > 2y \\end{cases}'],
            note: 'Boundary equalities $x = y - z$, giving $p = (y + z)^2$, and $x = 2y$, giving $p = 4y(y + z)$, cannot occur for prime $p$, so the three strict branches partition $S$.\n\nDirect algebra confirms $f(f(x, y, z)) = (x, y, z)$ while preserving $x^2 + 4yz = p$. The middle branch fixes $(x, y, z)$ if and only if $x = y$, forcing $x(x + 4z) = p$ and hence $x = y = 1$, $z = k$, so $|S|$ is odd.',
            isKeyManipulation: true,
            tag: 'zag-inv',
            chips: [{ text: '1 fixed pt $\\implies |S|$ is odd', tone: 'green', tag: 'zag-inv' }],
          },
          {
            label: '3. Simple swap (x, y, z) ↦ (x, z, y) must also have a fixed point',
            whyMove: 'Apply the coordinate swap $g(x, y, z) = (x, z, y)$ to the odd-sized set $S$: its non-fixed orbits pair up by twos, forcing at least one fixed triple $(x, y, y)$.',
            lines: [
              {
                math: 'g(x, y, z) := (x, z, y) \\implies g(S) \\subseteq S,\\; g \\circ g = \\operatorname{id}_S \\implies |\\operatorname{Fix}(g)| \\equiv |S| \\equiv 1 \\pmod{2}',
                reason: 'Any involution on a finite set preserves parity of the fixed-point count, so $g$ cannot be fixed-point-free on odd $|S|$.',
              },
              {
                math: '\\exists\\, (x, y, y) \\in S \\implies p = x^2 + 4y^2 = x^2 + (2y)^2',
                reason: 'A fixed point of $g$ satisfies $y = z$, expressing $p$ directly as a sum of two integer squares.',
                highlight: true,
              },
            ],
            math: ['g(x, y, z) := (x, z, y) \\text{ is an involution on odd } |S| \\implies \\exists\\, (x, y, y) \\in S \\implies p = x^2 + (2y)^2'],
            note: 'Any involution on a finite set of odd cardinality must have at least one fixed point $(x, y, y)$, which yields $p = x^2 + (2y)^2$.',
            tag: 'zag-done',
            chips: [{ text: '$p = x^2 + (2y)^2$', tone: 'gold', tag: 'zag-done' }],
          },
        ],
      },
      {
        title: 'Proof 3 · Euler’s Infinite Descent on mp = x² + y² (Burton Thm 13.2)',
        summary: 'Seed x₀² + 1² = m₀p with 0 < m₀ < p from (−1/p) = 1, then reduce coordinates mod m into (−m/2, m/2] and divide Brahmagupta–Fibonacci by m² to descend to m = 1.',
        steps: [
          {
            label: '1. Seed a Minimal Multiple mp = x² + y² with 0 < m < p',
            whyMove: 'Use $\\left(\\frac{-1}{p}\\right) = +1$ to produce an initial multiple $m_0 p = x_0^2 + 1^2$ with $0 < m_0 < p$, then choose the minimal positive multiple $m$ by Well-Ordering.',
            lines: [
              {
                math: 'p \\equiv 1 \\pmod{4} \\xRightarrow{\\text{Thm 9.14(1)}} \\exists\\, x_0 \\in \\left\\{1, \\dots, \\frac{p - 1}{2}\\right\\} : x_0^2 + 1^2 = m_0 p',
                reason: 'Picking the smaller square root of $-1 \\pmod{p}$ keeps $x_0 \\le (p - 1)/2$ and guarantees $p \\mid (x_0^2 + 1^2)$.',
              },
              {
                math: '0 < m_0 p = x_0^2 + 1 < \\frac{p^2}{4} + 1 < p^2 \\implies 1 \\le m_0 < p',
                reason: 'Since $x_0 \\le (p - 1)/2$, the multiple $m_0 p = x_0^2 + 1$ lies strictly below $p^2$, giving $1 \\le m_0 < p$.',
              },
              {
                math: 'm := \\min\\bigl\\{t \\ge 1 : \\exists\\, x, y \\in \\mathbb{Z},\\; tp = x^2 + y^2\\bigr\\} \\in [1, p - 1]',
                reason: 'Because the set of positive multiples of $p$ representable as $x^2 + y^2$ is nonempty, Well-Ordering picks a minimal $m \\in [1, p - 1]$.',
                highlight: true,
              },
            ],
            math: [
              'p \\equiv 1 \\pmod{4} \\implies \\exists\\, x_0 \\in \\left\\{1, \\dots, \\frac{p - 1}{2}\\right\\} : x_0^2 + 1^2 = m_0 p \\quad \\bigl(0 < m_0 p < \\frac{p^2}{4} + 1 < p^2 \\implies 1 \\le m_0 < p\\bigr)',
            ],
            note: 'Since $\\left(\\frac{-1}{p}\\right) = +1$ by Theorem 9.14(1), pick the smaller root $1 \\le x_0 \\le (p - 1)/2$ of $x^2 \\equiv -1 \\pmod{p}$, guaranteeing $0 < m_0 < p$. By Well-Ordering, let $m \\ge 1$ be the least positive integer with $mp = x^2 + y^2$ for integers $x, y$.',
            tag: 'euler-seed',
            chips: [{ text: 'Minimal $m \\in [1, p - 1]$ with $mp = x^2 + y^2$', tone: 'blue', tag: 'euler-seed' }],
          },
          {
            label: '2. Reduce (x, y) Modulo m into (−m/2, m/2] to Build 0 < m′ < m',
            whyMove: 'Assume $m > 1$ and reduce $(x, y)$ modulo $m$ into the symmetric interval $(-m/2, m/2]$ so $u^2 + v^2 = m m\'$ yields a strictly smaller positive multiplier $0 < m\' < m$.',
            lines: [
              {
                math: 'u \\equiv x,\\; v \\equiv y \\pmod{m} \\;\\; \\bigl(|u|, |v| \\le \\tfrac{m}{2}\\bigr) \\implies u^2 + v^2 \\equiv x^2 + y^2 = mp \\equiv 0 \\pmod{m} \\implies u^2 + v^2 = m m\'',
                reason: 'Centering the remainders modulo $m$ preserves divisibility by $m$ while capping both squares at $m^2/4$.',
              },
              {
                math: 'm\' = 0 \\implies m \\mid x,\\; m \\mid y \\implies m^2 \\mid mp \\implies m \\mid p \\; (\\bot)',
                reason: 'Since $1 < m < p$ and $p$ is prime, $m$ cannot divide $p$, ruling out $m\' = 0$.',
              },
              {
                math: '0 < m m\' = u^2 + v^2 \\le \\frac{m^2}{4} + \\frac{m^2}{4} = \\frac{m^2}{2} \\implies 1 \\le m\' \\le \\frac{m}{2} < m',
                reason: 'The half-modulus bounds $|u|, |v| \\le m/2$ therefore trap $m\'$ as a strictly smaller positive integer below $m$.',
                highlight: true,
              },
            ],
            math: [
              'm > 1:\\quad u \\equiv x,\\; v \\equiv y \\pmod{m},\\; |u|, |v| \\le \\frac{m}{2} \\implies u^2 + v^2 \\equiv x^2 + y^2 \\equiv 0 \\pmod{m} \\implies u^2 + v^2 = m m\'',
              '0 < m m\' = u^2 + v^2 \\le \\frac{m^2}{4} + \\frac{m^2}{4} = \\frac{m^2}{2} \\implies 1 \\le m\' \\le \\frac{m}{2} < m',
            ],
            note: 'If $m\' = 0$, then $u = v = 0$, so $m \\mid x$ and $m \\mid y$, forcing $m^2 \\mid (x^2 + y^2) = mp$ and hence $m \\mid p$, contradicting $1 < m < p$ for prime $p$. Thus $m\'$ is a strictly positive integer obeying $1 \\le m\' \\le m/2 < m$.',
            isKeyManipulation: true,
            tag: 'euler-red',
            chips: [{ text: '$u^2 + v^2 = mm\'$ with $0 < m\' < m$', tone: 'green', tag: 'euler-red' }],
          },
          {
            label: '3. Apply Brahmagupta–Fibonacci and Divide by m² to Force m = 1',
            whyMove: 'Multiply $mp = x^2 + y^2$ by $m m\' = u^2 + v^2$ via Brahmagupta–Fibonacci so both resulting squares are divisible by $m^2$, contradicting the minimality of $m$.',
            lines: [
              {
                math: 'm^2 m\' p = (x^2 + y^2)(u^2 + v^2) = (xu + yv)^2 + (xv - yu)^2',
                reason: 'Brahmagupta–Fibonacci expresses $m^2 m\' p$ as a sum of two integer squares built linearly from $(x, y)$ and $(u, v)$.',
              },
              {
                math: 'xu + yv \\equiv x^2 + y^2 = mp \\equiv 0 \\pmod{m}, \\qquad xv - yu \\equiv xy - yx = 0 \\pmod{m}',
                reason: 'Because $u \\equiv x$ and $v \\equiv y \\pmod{m}$, both $xu + yv$ and $xv - yu$ are divisible by $m$.',
              },
              {
                math: 'X := \\frac{xu + yv}{m},\\; Y := \\frac{xv - yu}{m} \\in \\mathbb{Z} \\implies X^2 + Y^2 = m\' p',
                reason: 'Dividing the Brahmagupta–Fibonacci identity by $m^2$ yields integer coordinates $(X, Y)$ representing $m\' p$.',
              },
              {
                math: '1 \\le m\' < m \\text{ contradicts minimality of } m \\implies m = 1 \\implies p = x^2 + y^2',
                reason: 'A smaller positive multiple $m\' < m$ contradicts Well-Ordering, forcing $m = 1$ and completing Euler’s descent.',
                highlight: true,
              },
            ],
            math: [
              'm^2 m\' p = (x^2 + y^2)(u^2 + v^2) = (xu + yv)^2 + (xv - yu)^2',
              'xu + yv \\equiv x^2 + y^2 \\equiv 0,\\; xv - yu \\equiv xy - yx = 0 \\pmod{m} \\implies \\left(\\frac{xu + yv}{m}\\right)^2 + \\left(\\frac{xv - yu}{m}\\right)^2 = m\' p \\; (\\bot)',
            ],
            note: 'Because both $xu + yv$ and $xv - yu$ are divisible by $m$, dividing by $m^2$ exhibits integers $X, Y$ with $X^2 + Y^2 = m\' p$ and $0 < m\' < m$, contradicting the minimality of $m$. Therefore $m = 1$, proving $p = x^2 + y^2$ (Burton Thm 13.2).',
            isKeyManipulation: true,
            tag: 'euler-desc',
            chips: [{ text: '$X^2 + Y^2 = m\'p$ ($m\' < m$) $\\implies m = 1$', tone: 'gold', tag: 'euler-desc' }],
          },
        ],
      },
    ],
    takeaway:
      'A positive integer $n$ is a sum of two squares if and only if every prime $q \\equiv 3 \\pmod{4}$ enters $n$ with an even exponent, and every prime $p \\equiv 1 \\pmod{4}$ has a unique representation up to signs and order.',
    pitfall:
      'Rejecting odd powers of $2$ in the two-square criterion is an easy mistake: $2 = 1^2 + 1^2$ is already a sum of two squares, so $v_2(n)$ may be any nonnegative integer (even or odd). Only primes $q \\equiv 3 \\pmod{4}$ must appear with even exponents.',
    relations: [
      { kind: 'requires', target: '9/lem-9.17' },
      { kind: 'requires', target: '9/thm-9.14' },
      { kind: 'requires', target: '9/thm-9.16' },
      { kind: 'motivates', target: '9/l3.3' },
      { kind: 'motivates', target: '11/thm-11.17' },
    ],
  },
  {
    id: 'thm-9.24',
    chapter: 9,
    badge: 'Thm 9.24',
    title: 'Prescribed Quadratic Character Primes, Linear Independence of √nᵢ & Fibonacci Entry mod p',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'MONT §9.6 Lem 9.6.1 & Thm 9.6.1 · Burton Thm 14.5',
    statement:
      '(1) Prescribed Quadratic Characters: Given any distinct primes $q_1, \\dots, q_k$ and arbitrary signs $\\varepsilon_1, \\dots, \\varepsilon_k \\in \\{+1, -1\\}$, there exist infinitely many odd primes $p$ satisfying $\\left(\\frac{q_i}{p}\\right) = \\varepsilon_i$ for every $1 \\le i \\le k$. (2) Linear Independence of Square Roots: For any distinct squarefree positive integers $n_1, \\dots, n_\\ell$, the real numbers $\\sqrt{n_1}, \\dots, \\sqrt{n_\\ell}$ are linearly independent over $\\mathbb{Q}$. (3) Companion QR Application (Fibonacci Entry Point, Burton Thm 14.5): Independently of (1)–(2), for every odd prime $p \\neq 5$, $p \\mid F_{p - (5/p)}$ (so $p \\mid F_{p-1}$ if $p \\equiv \\pm 1 \\pmod{5}$ and $p \\mid F_{p+1}$ if $p \\equiv \\pm 2 \\pmod{5}$, where $(5/p) = \\left(\\frac{5}{p}\\right)$).',
    keyIdea:
      'Fix $p \\equiv 1$ or $5 \\pmod{8}$ so that $p \\equiv 1 \\pmod{4}$ prevents any sign flip in Quadratic Reciprocity while prescribing $\\left(\\frac{2}{p}\\right) = \\pm 1$. Merge the mod-$q_i$ congruences via CRT and invoke Dirichlet’s Theorem (Thm 2.17).\n\nSplitting every prime except $q_1$ modulo $p$ rules out any nontrivial rational relation among $\\sqrt{n_1}, \\dots, \\sqrt{n_\\ell}$, while expanding Binet’s formula $2^{n-1} F_n$ modulo $p$ proves $p \\mid F_{p - (5/p)}$.',
    whyItWorks:
      'Quadratic Reciprocity converts a quadratic-character condition on $q_i$ modulo an unknown prime $p$ into a linear congruence on $p$ modulo $q_i$.\n\nOnce CRT bundles those congruences into a single arithmetic progression, Dirichlet’s Theorem supplies infinitely many primes $p$ modulo which $q_1$ remains a non-square while every other $\\sqrt{q_i}$ reduces cleanly into $\\mathbb{F}_p$.',
    steps: [
      {
        label: '1. Realize Any Prescribed Signs (qᵢ/p) = εᵢ via QR, CRT & Dirichlet',
        math: [
          'p \\equiv 1 \\pmod{8} \\; (\\varepsilon_2 = +1 \\text{ or } 2 \\notin \\{q_i\\}), \\quad p \\equiv 5 \\pmod{8} \\; (\\varepsilon_2 = -1); \\qquad \\left(\\frac{p}{q_i}\\right) = \\varepsilon_i \\; (q_i \\text{ odd})',
          'p \\equiv 1 \\pmod{4} \\xRightarrow{\\text{QR}} \\left(\\frac{q_i}{p}\\right) = \\left(\\frac{p}{q_i}\\right) = \\varepsilon_i \\quad (q_i \\text{ odd}); \\qquad \\left(\\frac{2}{p}\\right) = \\begin{cases} +1 & p \\equiv 1 \\pmod{8}, \\\\ -1 & p \\equiv 5 \\pmod{8} \\end{cases}',
        ],
        note: 'Both $1$ and $5 \\pmod{8}$ satisfy $p \\equiv 1 \\pmod{4}$, preventing any QR sign flip for odd $q_i$. Meanwhile Theorem 9.14(2) gives $(2/p) = +1$ for $1 \\pmod{8}$ and $-1$ for $5 \\pmod{8}$.\n\nFor each odd $q_i$, Theorem 9.12(2) fixes a nonzero class $p \\bmod q_i$ with $(p/q_i) = \\varepsilon_i$. CRT in Theorem 4.7 merges these into one reduced class modulo $8\\prod_{q_i > 2} q_i$, avoiding $p = 2$ and every $q_i$, and Theorem 2.17 yields infinitely many such primes $p$.',
        isKeyManipulation: true,
        tag: 'prescribe-qr',
        chips: [{ text: 'QR + CRT + Dirichlet $\\implies \\infty$ primes $p$', tone: 'blue', tag: 'prescribe-qr' }],
      },
      {
        label: '2. Induct on Prime Count k to Map ℤ[√q₂, …, √qₖ] Into 𝔽ₚ',
        math: [
          '\\alpha + \\beta\\sqrt{q_1} = 0 \\implies \\alpha^2 = q_1 \\beta^2 \\qquad \\Bigl(\\alpha = \\sum_{n \\mid q_2 \\cdots q_k} a_n \\sqrt{n},\\; \\beta = \\sum_{n \\mid q_2 \\cdots q_k} a_{q_1 n} \\sqrt{n}\\Bigr)',
          '\\left(\\frac{q_1}{p}\\right) = -1,\\; \\left(\\frac{q_i}{p}\\right) = +1 \\; (i \\ge 2),\\; s_i^2 \\equiv q_i \\pmod{p} \\implies \\psi_\\sigma(\\alpha)^2 \\equiv q_1 \\psi_\\sigma(\\beta)^2 \\pmod{p}',
        ],
        note: 'Induct on the number $k$ of distinct primes $\\{q_1, \\dots, q_k\\}$ dividing $n_1 \\cdots n_\\ell$. The base case $k = 0$ holds because $\\{1\\}$ is $\\mathbb{Q}$-linearly independent.\n\nGiven a $\\mathbb{Q}$-linear relation among $\\sqrt{n_1}, \\dots, \\sqrt{n_\\ell}$, clear denominators and pad unused divisors of $q_1 \\cdots q_k$ with $a_n = 0$ to obtain integers $a_n$ satisfying $\\alpha + \\beta\\sqrt{q_1} = 0$.\n\nBy Step 1, pick a prime $p > \\max(2, q_1, \\dots, q_k, \\max_n |a_{q_1 n}|)$. Sending $\\sqrt{q_i} \\mapsto \\sigma_i s_i \\in \\mathbb{F}_p^\\times$ yields a ring homomorphism $\\psi_\\sigma : \\mathbb{Z}[\\sqrt{q_2}, \\dots, \\sqrt{q_k}] \\to \\mathbb{F}_p$ for every $\\sigma \\in \\{\\pm 1\\}^{k-1}$.\n\nEach $\\psi_\\sigma$ is well-defined because $\\{\\sqrt{n} : n \\mid q_2 \\cdots q_k\\}$ is $\\mathbb{Q}$-linearly independent by the induction hypothesis.',
        isKeyManipulation: true,
        tag: 'hom-fp',
        chips: [{ text: '$\\psi_\\sigma(\\alpha)^2 \\equiv q_1 \\psi_\\sigma(\\beta)^2 \\pmod{p}$', tone: 'green', tag: 'hom-fp' }],
      },
      {
        label: '3. Average Over All ± Sign Homomorphisms to Prove Linear Independence',
        math: [
          '\\left(\\frac{q_1}{p}\\right) = -1 \\implies \\psi_\\sigma(\\beta) \\equiv 0 \\pmod{p} \\;\\; (\\forall\\, \\sigma \\in \\{\\pm 1\\}^{k-1})',
          '\\sum_{\\sigma \\in \\{\\pm 1\\}^{k-1}} \\Bigl(\\prod_{q_i \\mid n_0} \\sigma_i\\Bigr) \\psi_\\sigma(\\beta) = 2^{k-1} a_{q_1 n_0} \\prod_{q_i \\mid n_0} s_i \\equiv 0 \\pmod{p} \\implies p \\mid a_{q_1 n_0} \\implies a_{q_1 n_0} = 0',
        ],
        note: 'Because $q_1$ is a quadratic non-residue modulo $p$, the congruence $\\psi_\\sigma(\\alpha)^2 \\equiv q_1 \\psi_\\sigma(\\beta)^2 \\pmod{p}$ forces $\\psi_\\sigma(\\beta) \\equiv 0 \\pmod{p}$ for all $2^{k-1}$ choices of $\\sigma$.\n\nWeighting by $\\prod_{q_i \\mid n_0} \\sigma_i$ and summing cancels every $n \\neq n_0$ identically. Since $p \\nmid 2 s_i$ and $p > |a_{q_1 n_0}|$, every $a_{q_1 n_0} = 0$, forcing $\\beta = 0$, $\\alpha = 0$, and every $a_n = 0$ by the induction hypothesis on $\\{\\sqrt{n} : n \\mid q_2 \\cdots q_k\\}$ (MONT Thm 9.6.1).',
        isKeyManipulation: true,
        tag: 'walsh-kill',
        chips: [{ text: 'Sign average forces $a_{q_1 n} = 0$ $\\forall n$', tone: 'violet', tag: 'walsh-kill' }],
      },
      {
        label: '4. Companion QR Application: Fibonacci Entry Divisibility p | F(p − (5/p))',
        math: [
          '2^{n-1} F_n = \\sum_{\\substack{1 \\le k \\le n \\\\ k \\text{ odd}}} \\binom{n}{k} 5^{(k-1)/2} \\implies F_p \\equiv 5^{(p-1)/2} \\equiv \\left(\\frac{5}{p}\\right) \\pmod{p}',
          '2 F_{p+1} \\equiv 2^p F_{p+1} \\equiv \\binom{p+1}{1} + \\binom{p+1}{p} 5^{(p-1)/2} \\equiv 1 + \\left(\\frac{5}{p}\\right) \\pmod{p} \\implies p \\mid F_{p - \\left(\\frac{5}{p}\\right)}',
        ],
        note: 'Expand Binet’s formula $2^{n-1} F_n = ((1 + \\sqrt{5})^n - (1 - \\sqrt{5})^n)/(2\\sqrt{5})$ binomially using purely integer arithmetic. For odd prime $p \\neq 5$, $p \\mid \\binom{p}{k}$ for $1 \\le k < p$ leaves $F_p \\equiv \\left(\\frac{5}{p}\\right) \\pmod{p}$.\n\nLikewise, $p \\mid \\binom{p+1}{k}$ for $2 \\le k \\le p - 1$ gives $2 F_{p+1} \\equiv 1 + \\left(\\frac{5}{p}\\right) \\pmod{p}$. Thus $(5/p) = -1$ implies $p \\mid F_{p+1}$, while $(5/p) = +1$ gives $F_{p+1} \\equiv F_p \\equiv 1$ and $F_{p-1} \\equiv 0 \\pmod{p}$ (Burton Thm 14.5).',
        tag: 'fib-qr',
        chips: [{ text: '$p \\mid F_{p - (5/p)}$ ($p \\equiv \\pm 1$ vs. $\\pm 2 \\pmod{5}$)', tone: 'gold', tag: 'fib-qr' }],
      },
    ],
    takeaway:
      'Combining Quadratic Reciprocity, CRT, and Dirichlet’s Theorem constructs primes with arbitrary prescribed quadratic characters for finite-field irrationality proofs, while Binet’s binomial expansion links Fibonacci divisibility directly to $\\left(\\frac{5}{p}\\right) = \\left(\\frac{p}{5}\\right)$.',
    pitfall:
      'First, if $q_i = 2$ has prescribed sign $\\varepsilon_i = -1$, do not fix $p \\equiv 1 \\pmod{8}$, which forces $\\left(\\frac{2}{p}\\right) = +1$. Use $p \\equiv 5 \\pmod{8}$ instead so $p \\equiv 1 \\pmod{4}$ still holds while $\\left(\\frac{2}{p}\\right) = -1$.\n\nSecond, in Burton Thm 14.5, $p \\mid F_{p - (5/p)}$ requires an odd prime $p \\neq 5$: at $p = 5$ we have $5 \\mid F_5 = 5$, and at $p = 2$ we have $2 \\mid F_3 = 2$.',
    relations: [
      { kind: 'requires', target: '9/thm-9.15' },
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '2/thm-2.17' },
    ],
  },
];
