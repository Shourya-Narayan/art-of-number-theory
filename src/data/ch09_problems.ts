import type { ProofItemData } from './types';

/**
 * Chapter 9 Tiered Problems (15 items):
 * 5 Level 1 (l1.1–l1.5) + 5 Level 2 ISI PYQs (l2.1–l2.5) + 5 Level 3 Olympiad (l3.1–l3.5).
 */
export const CH09_PROBLEM_ITEMS: ProofItemData[] = [
  // ===================== LEVEL 1 (5) =====================
  {
    id: 'l1.1',
    chapter: 9,
    badge: 'L1.1',
    title: 'Order Scaling & Half-Order Congruence',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton Core',
    page: 342,
    statement:
      'Let $n \\ge 1$ and $a \\in \\mathbb{Z}$ with $\\gcd(a, n) = 1$. (a) If $\\operatorname{ord}_n(a) = hk$ for positive integers $h, k$, prove that $\\operatorname{ord}_n(a^h) = k$. (b) If $n = p$ is an odd prime and $\\operatorname{ord}_p(a) = 2k$, prove that $a^k \\equiv -1 \\pmod{p}$.',
    keyIdea:
      'Invoke the Order of a Power Formula (Thm 9.2(3)) for (a), and factor $a^{2k} - 1 = (a^k - 1)(a^k + 1) \\equiv 0 \\pmod{p}$ using primality of $p$ for (b).',
    steps: [
      {
        label: '1. Part (a): Apply the Order of a Power Formula (Thm 9.2(3))',
        math: ['\\operatorname{ord}_n(a^h) = \\frac{\\operatorname{ord}_n(a)}{\\gcd(h, \\operatorname{ord}_n(a))} = \\frac{hk}{\\gcd(h, hk)} = \\frac{hk}{h} = k'],
        note: 'Whenever $h$ divides $\\operatorname{ord}_n(a)$, raising $a$ to the $h$-th power cleanly divides the order by $h$.',
        tag: 'part-a',
        chips: [{ text: '$\\operatorname{ord}_n(a^h) = k$', tone: 'blue', tag: 'part-a' }],
      },
      {
        label: '2. Part (b): Factor a²ᵏ − 1 ≡ 0 (mod p) via Euclid’s Lemma',
        math: ['a^{2k} - 1 = (a^k - 1)(a^k + 1) \\equiv 0 \\pmod{p} \\xRightarrow{\\text{Lem 2.6}} p \\mid (a^k - 1) \\;\\lor\\; p \\mid (a^k + 1)'],
        note: 'Primality of $p$ is decisive here; over composite moduli like $15$, $(4 - 1)(4 + 1) = 15$ splits across distinct prime factors!',
        isKeyManipulation: true,
        tag: 'factor-2k',
        chips: [{ text: '$(a^k - 1)(a^k + 1) \\equiv 0 \\pmod{p}$', tone: 'green', tag: 'factor-2k' }],
      },
      {
        label: '3. Rule out aᵏ ≡ 1 (mod p) by minimality of ordp(a) = 2k',
        math: ['k < 2k = \\operatorname{ord}_p(a) \\implies a^k \\not\\equiv 1 \\pmod{p} \\implies a^k \\equiv -1 \\pmod{p}'],
        note: 'Minimality of the order (Def 9.1) eliminates the first factor, locking $a^k \\equiv -1 \\pmod{p}$!',
        tag: 'half-lock',
        chips: [{ text: '$\\operatorname{ord}_p(a) = 2k \\implies a^k \\equiv -1 \\pmod{p}$', tone: 'gold', tag: 'half-lock' }],
      },
    ],
    takeaway:
      'Whenever $\\operatorname{ord}_p(a) = 2k$ for a prime $p$, the half-power $a^k$ is locked at $-1 \\pmod{p}$; a move that fails for composite moduli such as $\\operatorname{ord}_{15}(4) = 2$ where $4^1 \\not\\equiv -1 \\pmod{15}$.',
    relations: [
      { kind: 'requires', target: '9/def-9.1' },
      { kind: 'requires', target: '9/thm-9.2' },
    ],
  },
  {
    id: 'l1.2',
    chapter: 9,
    badge: 'L1.2',
    title: 'Product of All Primitive Roots Modulo p',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Burton Core',
    page: 343,
    statement:
      'Let $p > 3$ be a prime. Prove that the product of all $\\varphi(p - 1)$ primitive roots modulo $p$ (taking one representative from each congruence class) is congruent to $1 \\pmod{p}$.',
    keyIdea:
      'Pair each primitive root $g$ with its modular inverse $g^{-1}$ and rule out self-inverses $g \\equiv g^{-1} \\pmod{p}$ when $p > 3$!',
    steps: [
      {
        label: '1. Show g⁻¹ is also a primitive root modulo p',
        math: ['(g^{-1})^m \\equiv 1 \\pmod{p} \\iff g^m \\equiv 1 \\pmod{p} \\implies \\operatorname{ord}_p(g^{-1}) = \\operatorname{ord}_p(g) = p - 1'],
        note: 'By Theorem 9.2(1), taking modular inverses maps the set of primitive roots modulo $p$ bijectively onto itself.',
        tag: 'inv-prim',
        chips: [{ text: '$\\operatorname{ord}_p(g^{-1}) = p - 1$', tone: 'blue', tag: 'inv-prim' }],
      },
      {
        label: '2. Rule out self-inverses g ≡ g⁻¹ (mod p) using p > 3',
        math: ['g \\equiv g^{-1} \\pmod{p} \\implies g^2 \\equiv 1 \\pmod{p} \\implies p - 1 = \\operatorname{ord}_p(g) \\le 2 \\implies p \\le 3 \\; (\\bot)'],
        note: 'Because $p > 3$ forces $\\operatorname{ord}_p(g) = p - 1 \\ge 4$, no primitive root can equal its own inverse modulo $p$!',
        isKeyManipulation: true,
        tag: 'no-self-inv',
        chips: [{ text: '$p > 3 \\implies g \\not\\equiv g^{-1} \\pmod{p}$', tone: 'green', tag: 'no-self-inv' }],
      },
      {
        label: '3. Partition into φ(p − 1)/2 disjoint pairs {g, g⁻¹} with product 1',
        math: ['\\prod_{\\operatorname{ord}_p(g) = p - 1} g = \\prod_{\\{g, g^{-1}\\}} (g \\cdot g^{-1}) \\equiv 1^{\\varphi(p-1)/2} = 1 \\pmod{p}'],
        note: 'Multiplying across all $\\frac{\\varphi(p-1)}{2}$ disjoint inverse pairs yields $1 \\pmod{p}$ immediately.',
        tag: 'pair-prod',
        chips: [{ text: '$\\prod g \\equiv 1 \\pmod{p}$', tone: 'gold', tag: 'pair-prod' }],
      },
    ],
    takeaway:
      'Notice why $p > 3$ matters: for $p = 3$, the unique primitive root is $2 \\equiv -1 \\not\\equiv 1 \\pmod{3}$, whereas for every $p > 3$, $\\operatorname{ord}_p(g) = p - 1 \\ge 4$ excludes $g \\equiv g^{-1}$ and pairs all generators into $g \\cdot g^{-1} \\equiv 1$.',
    relations: [
      { kind: 'requires', target: '9/thm-9.2' },
      { kind: 'requires', target: '9/thm-9.8' },
    ],
  },
  {
    id: 'l1.3',
    chapter: 9,
    badge: 'L1.3',
    title: 'Legendre Evaluation & Quadratic Congruence Test',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton Core',
    page: 343,
    statement:
      'Evaluate $\\left(\\frac{-42}{61}\\right)$ and $\\left(\\frac{71}{73}\\right)$, and determine whether the quadratic congruence $3x^2 + 6x + 5 \\equiv 0 \\pmod{89}$ has solutions.',
    keyIdea:
      'Factor out $-1$ and $2$ before flipping odd primes via Quadratic Reciprocity (Thm 9.15), reduce $71 \\equiv -2 \\pmod{73}$ before flipping, and scale $3x^2 + 6x + 5 \\equiv 0$ by $4 \\cdot 3 = 12$ to isolate the discriminant!',
    steps: [
      {
        label: '1. Evaluate (−42/61) = +1 via factorization and Quadratic Reciprocity',
        math: [
          '61 \\equiv 5 \\pmod{8} \\implies \\left(\\frac{-1}{61}\\right) = +1,\\; \\left(\\frac{2}{61}\\right) = -1',
          '\\left(\\frac{3}{61}\\right) = \\left(\\frac{61}{3}\\right) = \\left(\\frac{1}{3}\\right) = +1, \\qquad \\left(\\frac{7}{61}\\right) = \\left(\\frac{61}{7}\\right) = \\left(\\frac{5}{7}\\right) = \\left(\\frac{7}{5}\\right) = \\left(\\frac{2}{5}\\right) = -1',
          '\\left(\\frac{-42}{61}\\right) = (+1)(-1)(+1)(-1) = +1',
        ],
        note: 'Factoring $-42 = (-1) \\cdot 2 \\cdot 3 \\cdot 7$ and noting $61, 5 \\equiv 1 \\pmod{4}$ avoids any sign flips!',
        tag: 'eval-42',
        chips: [{ text: '$\\left(\\frac{-42}{61}\\right) = +1$', tone: 'blue', tag: 'eval-42' }],
      },
      {
        label: '2. Evaluate (71/73) = +1 in one line via 71 ≡ −2 (mod 73)',
        math: ['71 \\equiv -2 \\pmod{73},\\; 73 \\equiv 1 \\pmod{8} \\implies \\left(\\frac{71}{73}\\right) = \\left(\\frac{-1}{73}\\right)\\left(\\frac{2}{73}\\right) = (+1)(+1) = +1'],
        note: 'Always check negative residues before flipping! Replacing $71$ with $-2 \\pmod{73}$ turns a big Legendre symbol into the two instant Supplements $\\left(\\frac{-1}{73}\\right)\\left(\\frac{2}{73}\\right) = (+1)(+1) = +1$.',
        isKeyManipulation: true,
        tag: 'eval-71',
        chips: [{ text: '$\\left(\\frac{71}{73}\\right) = \\left(\\frac{-2}{73}\\right) = +1$', tone: 'green', tag: 'eval-71' }],
      },
      {
        label: '3. Complete the square on 3x² + 6x + 5 ≡ 0 (mod 89) to test (−24/89)',
        math: ['(6x + 6)^2 \\equiv 36 - 4(3)(5) = -24 \\pmod{89}; \\qquad \\left(\\frac{-24}{89}\\right) = \\left(\\frac{-1}{89}\\right)\\left(\\frac{2}{89}\\right)^3\\left(\\frac{3}{89}\\right) = \\left(\\frac{89}{3}\\right) = \\left(\\frac{2}{3}\\right) = -1'],
        note: 'Multiplying by $12 = 4 \\cdot 3$ preserves equivalence since $\\gcd(12, 89) = 1$, and $y = 6x + 6$ is invertible mod $89$. Since $\\left(\\frac{-24}{89}\\right) = -1$, the congruence has NO solutions.',
        isKeyManipulation: true,
        tag: 'quad-89',
        chips: [{ text: '$\\left(\\frac{-24}{89}\\right) = -1 \\implies$ NO solutions', tone: 'gold', tag: 'quad-89' }],
      },
    ],
    takeaway:
      'Before flipping $\\left(\\frac{a}{p}\\right)$, reduce $a \\bmod p$ to pull out small factors like $-2$ (turning $71$ into $-2 \\bmod 73$), and solve $ax^2 + bx + c \\equiv 0 \\pmod{p}$ ($p \\nmid 2a$) by scaling by $4a$ to test $\\left(\\frac{b^2 - 4ac}{p}\\right)$.',
    relations: [
      { kind: 'requires', target: '9/thm-9.12' },
      { kind: 'requires', target: '9/thm-9.14' },
      { kind: 'requires', target: '9/thm-9.15' },
    ],
  },
  {
    id: 'l1.4',
    chapter: 9,
    badge: 'L1.4',
    title: 'Sums of Two Squares: 2025, 2026, 2027',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton Core',
    page: 344,
    statement:
      'Determine which of the integers $2025$, $2026$, and $2027$ can be written as $x^2 + y^2$ ($x, y \\in \\mathbb{Z}$). For each one that can, find all pairs $(x, y)$ of integers with $0 \\le x \\le y$ satisfying $x^2 + y^2 = n$.',
    keyIdea:
      'Prime-factorize each integer and inspect primes $q \\equiv 3 \\pmod{4}$ (Thm 9.18); strip $3^2$ twice via Theorem 9.16 for $2025$, reduce $x^2 + y^2 = 2026$ to $a^2 + b^2 = 1013$ via uniqueness, and kill $2027$ mod $4$!',
    steps: [
      {
        label: '1. n = 2025 = 3⁴ · 5²: strip 3 twice via Thm 9.16 → u² + v² = 25',
        math: ['x^2 + y^2 = 3^4 \\cdot 5^2 \\xRightarrow{\\text{Thm 9.16 (twice)}} x = 9u,\\; y = 9v,\\; u^2 + v^2 = 25 \\implies (u, v) \\in \\{(0, 5), (3, 4)\\}'],
        note: 'Since $3 \\equiv 3 \\pmod{4}$ enters to even exponent $4$, $2025$ is solvable; stripping $9$ leaves $u^2 + v^2 = 25$ ($0 \\le u \\le 3$), giving $(x, y) \\in \\{(0, 45), (27, 36)\\}$.',
        isKeyManipulation: true,
        tag: 'sq-2025',
        chips: [{ text: '$2025 \\implies (0, 45), (27, 36)$', tone: 'blue', tag: 'sq-2025' }],
      },
      {
        label: '2. n = 2026 = 2 · 1013: unique split of prime 1013 = 22² + 23²',
        math: ['x \\equiv y \\pmod{2} \\implies a := \\frac{y + x}{2},\\; b := \\frac{y - x}{2} \\in \\mathbb{Z}, \\qquad a^2 + b^2 = \\frac{x^2 + y^2}{2} = 1013 = 22^2 + 23^2 \\implies (x, y) = (1, 45)'],
        note: 'Because $x^2 + y^2 = 2026$ is even, $x \\equiv y \\pmod{2}$, ensuring $a = \\frac{y+x}{2}$ and $b = \\frac{y-x}{2}$ are integers. Trial division up to $31 < \\sqrt{1013}$ confirms $1013 \\equiv 1 \\pmod{4}$ is prime; by uniqueness for $1013$ (Thm 9.18(1)), $\\{a, b\\} = \\{22, 23\\}$, uniquely giving $(x, y) = (1, 45)$.',
        isKeyManipulation: true,
        tag: 'sq-2026',
        chips: [{ text: '$2026 \\implies (1, 45)$ unique', tone: 'green', tag: 'sq-2026' }],
      },
      {
        label: '3. n = 2027 ≡ 3 (mod 4): impossible immediately',
        math: ['x^2 + y^2 \\equiv 0, 1, \\text{ or } 2 \\pmod{4}, \\qquad 2027 \\equiv 3 \\pmod{4} \\implies \\text{NO integer solutions}'],
        note: 'Before factoring anything, always test mod $4$: since squares are only $0$ or $1 \\pmod{4}$, their sum can never hit $3 \\pmod{4}$, killing $2027$ in one line!',
        tag: 'sq-2027',
        chips: [{ text: '$2027 \\equiv 3 \\pmod{4} \\implies$ None', tone: 'gold', tag: 'sq-2027' }],
      },
    ],
    takeaway:
      'When solving $x^2 + y^2 = n$ explicitly, strip every $q^2$ ($q \\equiv 3 \\pmod{4}$) by Theorem 9.16, and reduce $x^2 + y^2 = 2p$ to $a^2 + b^2 = p$ via $(a, b) = (\\frac{y + x}{2}, \\frac{y - x}{2})$!',
    relations: [
      { kind: 'requires', target: '9/thm-9.16' },
      { kind: 'requires', target: '9/thm-9.18' },
      { kind: 'motivates', target: '9/l2.5' },
    ],
  },
  {
    id: 'l1.5',
    chapter: 9,
    badge: 'L1.5',
    title: 'Warm-Up: Finding Your First Multiplicative Order & Primitive Root mod 7',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Chapter 9 · Guided Warm-Up Drill',
    page: 344,
    statement:
      'Working modulo the prime $p = 7$: (a) Compute $\\operatorname{ord}_7(a)$ for every nonzero residue $a \\in \\{1, 2, 3, 4, 5, 6\\}$; (b) Identify all primitive roots modulo $7$ and check that their count equals $\\varphi(6)$; (c) List all quadratic residues modulo $7$ and confirm they are precisely the even powers of a primitive root.',
    keyIdea:
      'Every order modulo $7$ must divide $p - 1 = 6$, so the only legal orders are $1, 2, 3,$ and $6$; testing powers of $3$ visits every nonzero residue mod $7$ in a single 6-step cycle!',
    whyItWorks:
      'Computing one complete small table ($p = 7$) makes all of Chapter 9 click visually: you literally see orders dividing $p - 1$, primitive roots generating the whole group, and quadratic residues appearing on the exact even beats of the generator cycle!',
    steps: [
      {
        label: '1. Trace Powers of 3 to Confirm 3 Is a Primitive Root mod 7',
        math: [
          '3^1 \\equiv 3,\\quad 3^2 \\equiv 2,\\quad 3^3 \\equiv 6 \\equiv -1,\\quad 3^4 \\equiv 4,\\quad 3^5 \\equiv 5,\\quad 3^6 \\equiv 1 \\pmod{7}',
        ],
        note: 'Because $3^2 \\equiv 2 \\not\\equiv 1$ and $3^3 \\equiv 6 \\not\\equiv 1 \\pmod{7}$, neither proper prime quotient $6/3 = 2$ nor $6/2 = 3$ hits $1$, confirming $\\operatorname{ord}_7(3) = 6$. All six nonzero residues appear!',
        isKeyManipulation: true,
        tag: 'w95-pr',
        chips: [{ text: '$\\operatorname{ord}_7(3) = 6$ (Primitive root)', tone: 'blue', tag: 'w95-pr' }],
      },
      {
        label: '2. Read Off Every Order via ord(3ᵏ) = 6 / gcd(k, 6)',
        math: [
          '\\operatorname{ord}_7(1) = 1, \\quad \\operatorname{ord}_7(6) = 2, \\quad \\operatorname{ord}_7(2) = \\operatorname{ord}_7(4) = 3, \\quad \\operatorname{ord}_7(3) = \\operatorname{ord}_7(5) = 6',
        ],
        note: 'Using Theorem 9.2(3), $\\operatorname{ord}_7(3^k) = 6/\\gcd(k, 6)$ fills the entire table immediately! The primitive roots correspond to $\\gcd(k, 6) = 1$ ($k = 1, 5$), giving $3$ and $3^5 \\equiv 5$, matching $\\varphi(6) = 2$!',
        isKeyManipulation: true,
        tag: 'w95-ord',
        chips: [{ text: 'Primitive roots: $\\{3, 5\\}$ ($\\varphi(6) = 2$)', tone: 'gold', tag: 'w95-ord' }],
      },
      {
        label: '3. Match Quadratic Residues Against Even Powers of 3',
        math: [
          '\\text{Squares mod } 7:\\; 1^2 \\equiv 1,\\; 2^2 \\equiv 4,\\; 3^2 \\equiv 2 \\pmod{7} \\implies \\text{QRs} = \\{1, 2, 4\\}',
          '\\text{Even powers of } 3:\\; 3^2 \\equiv 2,\\; 3^4 \\equiv 4,\\; 3^6 \\equiv 1 \\pmod{7} \\implies \\{1, 2, 4\\} \\text{ exact match!}',
        ],
        note: 'Every nonzero square is literally an even power $3^{2m}$, while the odd powers $\\{3^1, 3^3, 3^5\\} = \\{3, 6, 5\\}$ are the three quadratic non-residues; this is why Euler’s Criterion $a^{(p-1)/2} \\equiv \\pm 1$ works!',
        tag: 'w95-qr',
        chips: [{ text: 'QRs $\\{1, 2, 4\\} = \\{3^2, 3^4, 3^6\\}$', tone: 'green', tag: 'w95-qr' }],
      },
    ],
    takeaway:
      'Keep the $p = 7$ table in your head as a miniature laboratory: orders divide $p - 1$, primitive roots sit at $\\gcd(k, p - 1) = 1$, and QRs are simply the even powers of any primitive root.',
    relations: [
      { kind: 'requires', target: '9/def-9.1' },
      { kind: 'requires', target: '9/thm-9.2' },
      { kind: 'requires', target: '9/thm-9.8' },
    ],
  },

  // ===================== LEVEL 2: ISI / CMI PYQs (5) =====================
  {
    id: 'l2.1',
    chapter: 9,
    badge: 'L2.1',
    title: 'Points of Exact Period 2025 Under z ↦ z² on S¹',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2026, Q4',
    isPyq: true,
    page: 345,
    statement:
      'Let $S^1 = \\{z \\in \\mathbb{C} \\mid |z| = 1\\}$ be the unit circle in the complex plane. Let $f : S^1 \\to S^1$ be the map given by $f(z) = z^2$. We define $f^{(1)} := f$ and $f^{(k+1)} := f \\circ f^{(k)}$ for $k \\ge 1$. The smallest positive integer $n$ such that $f^{(n)}(z) = z$ is called the period of $z$. Determine the total number of points in $S^1$ of period $2025$. (Hint: $2025 = 3^4 \\times 5^2$.)',
    keyIdea:
      'Express $f^{(n)}(z) = z^{2^n}$, translate $f^{(n)}(z) = z$ into the $2^n - 1$ roots of unity $z^{2^n - 1} = 1$, partition by minimal period $\\sum_{d \\mid m} N(d) = 2^m - 1$, and apply Inclusion–Exclusion / Möbius inversion over primes $3$ and $5$ of $2025$!',
    steps: [
      {
        label: '1. Count all solutions to f⁽ⁿ⁾(z) = z on S¹ as (2ⁿ − 1)-th roots of unity',
        math: ['f^{(n)}(z) = z^{2^n}; \\qquad z \\in S^1 \\implies \\big(f^{(n)}(z) = z \\iff z^{2^n - 1} = 1\\big) \\implies 2^n - 1 \\text{ distinct points}'],
        note: 'Because every $z \\in S^1$ is nonzero, dividing by $z$ leaves $z^{2^n - 1} = 1$, which has exactly $2^n - 1$ roots on the unit circle.',
        tag: 'roots-2n',
        chips: [{ text: '$\\#\\{f^{(n)}(z) = z\\} = 2^n - 1$', tone: 'blue', tag: 'roots-2n' }],
      },
      {
        label: '2. Partition by exact minimal period d | m via Division Algorithm',
        math: ['f^{(m)}(z) = z \\iff d := \\operatorname{per}(z) \\mid m \\implies \\sum_{d \\mid m} N(d) = 2^m - 1'],
        note: 'Writing $m = qd + r$ ($0 \\le r < d$) gives $z = f^{(m)}(z) = f^{(r)}(f^{(qd)}(z)) = f^{(r)}(z)$, forcing $r = 0$, i.e., $d \\mid m$.',
        isKeyManipulation: true,
        tag: 'period-sum',
        chips: [{ text: '$\\sum_{d \\mid m} N(d) = 2^m - 1$', tone: 'green', tag: 'period-sum' }],
      },
      {
        label: '3. Apply Inclusion–Exclusion / Möbius inversion on 2025 = 3⁴ · 5²',
        math: [
          'N(2025) = \\sum_{d \\mid 2025} N(d) - \\sum_{d \\mid 675} N(d) - \\sum_{d \\mid 405} N(d) + \\sum_{d \\mid 135} N(d)',
          '= (2^{2025} - 1) - (2^{675} - 1) - (2^{405} - 1) + (2^{135} - 1) = 2^{2025} - 2^{675} - 2^{405} + 2^{135}',
        ],
        note: 'Every proper divisor of $2025$ divides $2025/3 = 675$, $2025/5 = 405$, or both ($\\gcd(675, 405) = 135$), so the four $-1$ constants cancel cleanly!',
        isKeyManipulation: true,
        tag: 'pie-2025',
        chips: [{ text: '$2^{2025} - 2^{675} - 2^{405} + 2^{135}$', tone: 'gold', tag: 'pie-2025' }],
      },
    ],
    takeaway:
      'In any dynamical system $f^{(n)}(z) = z$ where solutions are partitioned by minimal period $d \\mid n$, first count ALL solutions to $f^{(m)}(z) = z$ ($\\sum_{d \\mid m} N(d)$), then isolate $N(n)$ via Möbius inversion / Inclusion–Exclusion over prime factors of $n$.',
    relations: [
      { kind: 'requires', target: '9/thm-9.2' },
    ],
  },
  {
    id: 'l2.2',
    chapter: 9,
    badge: 'L2.2',
    title: 'Rational Roots of Odd Quadratics ax² + bx + c',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    priority: 'essential',
    source: 'ISI UGA 2020, Q19',
    isPyq: true,
    page: 346,
    statement:
      'If $a, b, c$ are distinct odd natural numbers, then the number of rational roots of the polynomial $ax^2 + bx + c$: (A) must be $0$. (B) must be $1$. (C) must be $2$. (D) cannot be determined from the given data.',
    keyIdea:
      'Examine the discriminant $\\Delta = b^2 - 4ac$ modulo $8$: oddness of $a, b, c$ locks $\\Delta \\equiv 1 - 4 \\equiv 5 \\pmod{8}$, which is NEVER a square modulo $8$!',
    steps: [
      {
        label: '1. Reduce rational-root existence to Δ = b² − 4ac being an integer square',
        math: ['\\Delta = b^2 - 4ac = \\left(\\frac{u}{v}\\right)^2 \\; (\\gcd(u, v) = 1) \\implies \\Delta v^2 = u^2 \\implies v = 1 \\implies \\Delta = k^2 \\; (k \\in \\mathbb{Z})'],
        note: 'By the quadratic formula, rational roots exist iff $\\Delta \\in \\mathbb{Z}$ is a rational square, hence an integer square.',
        tag: 'disc-sq',
        chips: [{ text: 'Rational root $\\iff \\Delta = k^2$', tone: 'blue', tag: 'disc-sq' }],
      },
      {
        label: '2. Evaluate Δ = b² − 4ac modulo 8 for odd a, b, c',
        math: ['b \\text{ odd} \\implies b^2 \\equiv 1 \\pmod{8}; \\qquad ac \\text{ odd} \\implies 4ac \\equiv 4 \\pmod{8} \\implies \\Delta \\equiv 1 - 4 \\equiv 5 \\pmod{8}'],
        note: 'Notice we don\'t even need $a, b, c$ to be distinct; mere oddness locks $\\Delta \\equiv 5 \\pmod{8}$ universally!',
        isKeyManipulation: true,
        tag: 'mod8-5',
        chips: [{ text: '$\\Delta \\equiv 5 \\pmod{8}$', tone: 'green', tag: 'mod8-5' }],
      },
      {
        label: '3. Rule out squares mod 8 to conclude 0 rational roots (Option A)',
        math: ['k^2 \\equiv 0, 1, \\text{ or } 4 \\pmod{8} \\implies \\Delta \\neq k^2 \\implies 0 \\text{ rational roots. Option (A)}'],
        note: 'No integer square is ever congruent to $5 \\pmod{8}$, so $ax^2 + bx + c$ has zero rational roots.',
        tag: 'opt-a',
        chips: [{ text: 'Option (A): must be $0$', tone: 'gold', tag: 'opt-a' }],
      },
    ],
    takeaway:
      'Odd quadratics $ax^2 + bx + c$ ($a, b, c$ odd) ALWAYS satisfy $\\Delta = b^2 - 4ac \\equiv 1 - 4 \\equiv 5 \\pmod{8}$, which is never a square modulo $8$; an instant zero-rational-root obstruction!',
    relations: [
      { kind: 'requires', target: '9/thm-9.14' },
      { kind: 'motivates', target: '9/l2.3' },
      { kind: 'motivates', target: '9/l2.4' },
    ],
  },
  {
    id: 'l2.3',
    chapter: 9,
    badge: 'L2.3',
    title: 'No Natural Number with Digits Solely 6 and 0 Is a Square',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q26',
    isPyq: true,
    page: 346,
    statement:
      'Let $m$ be a natural number with digits consisting entirely of $6$\'s and $0$\'s. Prove that $m$ is not the square of a natural number.',
    keyIdea:
      'Strip trailing zeros $m = 10^t r$ ($10 \\nmid r$, $m > 0$) and compare $v_2(m)$ against $v_5(m)$: the core $r$ ends in $6$, $06$, or $66$, forcing $v_2(m) = t + 1$ while $v_5(m) = t$, so both cannot be even!',
    steps: [
      {
        label: '1. Factor out all trailing zeros m = 10ᵗ r (10 ∤ r)',
        math: ['m = k^2 \\in \\mathbb{Z}_{>0}, \\qquad m = 10^t r \\quad (t \\ge 0,\\; 10 \\nmid r)'],
        note: 'Under the standard ISI convention $\\mathbb{N} = \\mathbb{Z}_{>0}$ (excluding $m = 0 = 0^2$), $m > 0$ uses only digits $6$ and $0$, so stripping all trailing zeros leaves a positive integer $r$ whose units digit MUST be $6$.',
        tag: 'strip-zeros',
        chips: [{ text: '$m = 10^t r$, units digit of $r$ is $6$', tone: 'blue', tag: 'strip-zeros' }],
      },
      {
        label: '2. Compute exact 5-adic and 2-adic valuations of m',
        math: ['5 \\nmid r,\\; r \\bmod 100 \\in \\{6, 06, 66\\} \\implies r \\equiv 2 \\pmod{4} \\implies v_5(m) = t,\\; v_2(m) = t + 1'],
        note: 'Every allowed ending ($6$, $06$, or $66$) is $2 \\pmod{4}$, giving $v_2(r) = 1$ while $v_5(r) = 0$!',
        isKeyManipulation: true,
        tag: 'val-clash',
        chips: [{ text: '$v_2(m) - v_5(m) = 1$', tone: 'green', tag: 'val-clash' }],
      },
      {
        label: '3. Parity clash contradicts squareness m = k²',
        math: ['m = k^2 \\implies 2 \\mid v_2(m) \\;\\land\\; 2 \\mid v_5(m) \\implies 2 \\mid (v_2(m) - v_5(m)) = 1 \\; (\\bot)'],
        note: 'By Theorem 2.13(1), all $p$-adic valuations of a perfect square must be even, so $v_2(m) - v_5(m) = 1$ is impossible!',
        tag: 'parity-kill',
        chips: [{ text: '$v_2(m), v_5(m)$ cannot both be even', tone: 'gold', tag: 'parity-kill' }],
      },
    ],
    takeaway:
      'For base-$10$ square obstructions ending in trailing zeros, compare $v_2(m)$ against $v_5(m)$ instead of manually dividing out $10^{2s}$: any tail parity clash $v_2(r) \\not\\equiv v_5(r) \\pmod{2}$ kills squareness immediately.',
    relations: [
      { kind: 'motivates', target: '9/l2.4' },
    ],
  },
  {
    id: 'l2.4',
    chapter: 9,
    badge: 'L2.4',
    title: 'When 8n + 1 Is a Square, 2n Cannot Be a Square',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    priority: 'essential',
    source: 'ISI 2016 Sample UGA, Q61 (also 2015 Sample, Q3)',
    isPyq: true,
    page: 347,
    statement:
      'If $n$ is a positive integer such that $8n + 1$ is a perfect square, then: (A) $n$ must be odd (B) $n$ cannot be a perfect square (C) $2n$ cannot be a perfect square (D) none of the above.',
    keyIdea:
      'Write $8n + 1 = (2k + 1)^2$ ($k \\ge 1$) to get $2n = k(k + 1)$ trapped strictly between $k^2$ and $(k + 1)^2$, and eliminate (A) and (B) with $n = 1$ and $n = 6$!',
    steps: [
      {
        label: '1. Parametrize odd square 8n + 1 = (2k + 1)² → 2n = k(k + 1)',
        math: ['8n + 1 = (2k + 1)^2 = 4k^2 + 4k + 1 \\; (k \\ge 1) \\implies 2n = k(k + 1)'],
        note: 'Since $8n + 1$ is an odd square $\\ge 9$, writing it as $(2k + 1)^2$ with $k \\ge 1$ cancels the $+1$ and divides by $4$, turning $8n + 1$ being a perfect square into the consecutive product $2n = k(k + 1)$.',
        isKeyManipulation: true,
        tag: 'param-2k1',
        chips: [{ text: '$2n = k(k + 1)\\; (k \\ge 1)$', tone: 'blue', tag: 'param-2k1' }],
      },
      {
        label: '2. Squeeze 2n strictly between consecutive squares k² and (k + 1)²',
        math: ['k \\ge 1 \\implies k^2 < k(k + 1) < k^2 + 2k + 1 = (k + 1)^2 \\implies 2n \\text{ is not a perfect square}'],
        note: 'No integer strictly between two consecutive perfect squares can itself be a square, proving (C) holds for every $n \\ge 1$!',
        isKeyManipulation: true,
        tag: 'sq-squeeze',
        chips: [{ text: '$k^2 < 2n < (k + 1)^2$', tone: 'green', tag: 'sq-squeeze' }],
      },
      {
        label: '3. Eliminate Options (A) and (B) with tiny counterexamples',
        math: ['n = 1:\\; 8(1) + 1 = 3^2 \\; (\\text{kills B}); \\qquad n = 6:\\; 8(6) + 1 = 7^2 \\; (\\text{kills A}) \\implies \\text{Option (C)}'],
        note: '$n = 1$ is a perfect square (refuting B) and $n = 6$ is even (refuting A), uniquely confirming Option (C).',
        tag: 'opt-c',
        chips: [{ text: 'Option (C): $2n$ cannot be a square', tone: 'gold', tag: 'opt-c' }],
      },
    ],
    takeaway:
      'Writing an odd square as $(2k + 1)^2 = 8 \\cdot \\frac{k(k + 1)}{2} + 1$ converts $8n + 1$ being a perfect square into $2n = k(k + 1)$, and consecutive integers $k(k + 1)$ ($k \\ge 1$) are trapped strictly between $k^2$ and $(k + 1)^2$.',
  },
  {
    id: 'l2.5',
    chapter: 9,
    badge: 'L2.5',
    title: 'Positive Integer Solutions to x² + y² = 2007',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGA, Q75',
    isPyq: true,
    page: 347,
    statement:
      'Consider the equation $x^2 + y^2 = 2007$. How many solutions $(x, y)$ exist such that $x$ and $y$ are positive integers? (A) None (B) Exactly two (C) More than two but finitely many (D) Infinitely many.',
    keyIdea:
      'Reduce modulo $4$ ($2007 \\equiv 3 \\pmod{4}$ vs. $x^2 + y^2 \\equiv 0, 1, \\text{ or } 2 \\pmod{4}$), or factor $2007 = 3^2 \\cdot 223$ and apply Theorem 9.18(2)!',
    steps: [
      {
        label: '1. List all possible residues of x² + y² modulo 4',
        math: ['x^2, y^2 \\equiv 0 \\text{ or } 1 \\pmod{4} \\implies x^2 + y^2 \\equiv 0, 1, \\text{ or } 2 \\pmod{4}'],
        note: 'Every integer square leaves remainder $0$ (even) or $1$ (odd) mod $4$, so adding two squares can only produce $0, 1,$ or $2 \\pmod{4}$, NEVER $3 \\pmod{4}$!',
        tag: 'mod4-sq',
        chips: [{ text: '$x^2 + y^2 \\not\\equiv 3 \\pmod{4}$', tone: 'blue', tag: 'mod4-sq' }],
      },
      {
        label: '2. Check 2007 mod 4 (and confirm via Theorem 9.18)',
        math: ['2007 = 4 \\cdot 501 + 3 \\equiv 3 \\pmod{4}, \\qquad \\big(2007 = 3^2 \\cdot 223,\\; 223 \\equiv 3 \\pmod{4},\\; v_{223}(2007) = 1\\big)'],
        note: 'Since $2007 \\equiv 3 \\pmod{4}$, the one-line mod-$4$ obstruction kills it immediately, and factoring $2007 = 3^2 \\cdot 223$ confirms the odd exponent on $223 \\equiv 3 \\pmod{4}$ fails Theorem 9.18(2) too.',
        isKeyManipulation: true,
        tag: 'check-2007',
        chips: [{ text: '$2007 \\equiv 3 \\pmod{4}$', tone: 'green', tag: 'check-2007' }],
      },
      {
        label: '3. Conclude zero integer solutions: Option (A)',
        math: ['x^2 + y^2 = 2007 \\implies \\text{NO integer solutions. Option (A) None}'],
        note: 'With $2007 \\equiv 3 \\pmod{4}$ ruling out every integer pair $(x, y)$, there are zero solutions; solved in seconds without even factoring $2007$, confirming option (A).',
        tag: 'opt-none',
        chips: [{ text: 'Option (A): None', tone: 'gold', tag: 'opt-none' }],
      },
    ],
    takeaway:
      'Before factoring $n$ in $x^2 + y^2 = n$, always check $n \\bmod 4$ first: $n \\equiv 3 \\pmod{4}$ kills integer solutions in one line.',
    relations: [
      { kind: 'requires', target: '9/thm-9.18' },
    ],
  },

  // ===================== LEVEL 3: OLYMPIAD EXTENSIONS (5) =====================
  {
    id: 'l3.1',
    chapter: 9,
    badge: 'L3.1',
    title: 'Minimal Prime Divisor Order Descent for 2ⁿ ± 1',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Titu / MONT',
    page: 348,
    statement:
      'Prove that $n = 1$ is the only positive integer dividing $2^n - 1$, whereas every integer $n > 1$ dividing $2^n + 1$ must be divisible by $3$.',
    keyIdea:
      'Let $p$ be the SMALLEST prime factor of $n > 1$: then every prime dividing $n$ is $\\ge p > p - 1$, making $\\gcd(n, p - 1) = 1$ automatically and collapsing $\\operatorname{ord}_p(2) \\mid \\gcd(n, p - 1)$ (or $\\gcd(2n, p - 1)$)!',
    steps: [
      {
        label: '1. Part (1): n | (2ⁿ − 1) forces gcd(n, p − 1) = 1 for smallest p | n',
        math: ['n > 1 \\text{ odd},\\; p := P^-(n) \\ge 3 \\implies \\gcd(n, p - 1) = 1; \\qquad d := \\operatorname{ord}_p(2) \\mid \\gcd(n, p - 1) = 1 \\implies p \\mid (2^1 - 1) = 1 \\; (\\bot)'],
        note: 'Because $p$ is the smallest prime divisor of $n$, no prime factor of $n$ can divide $p - 1$. Thus $d = 1$ forces $p \\mid 1$, contradiction; hence $n = 1$ is unique!',
        isKeyManipulation: true,
        tag: 'min-p-minus',
        chips: [{ text: '$\\gcd(n, p - 1) = 1 \\implies n = 1$', tone: 'blue', tag: 'min-p-minus' }],
      },
      {
        label: '2. Part (2): n | (2ⁿ + 1) forces ordp(2) | gcd(2n, p − 1) | 2',
        math: ['n > 1 \\text{ odd},\\; p := P^-(n) \\ge 3: \\quad 2^n \\equiv -1 \\implies 2^{2n} \\equiv 1 \\pmod{p} \\implies d := \\operatorname{ord}_p(2) \\mid \\gcd(2n, p - 1) \\mid 2'],
        note: 'Again $\\gcd(n, p - 1) = 1$ by minimality of $p$, so $\\gcd(2n, p - 1)$ divides $2$, restricting $d \\in \\{1, 2\\}$.',
        isKeyManipulation: true,
        tag: 'min-p-plus',
        chips: [{ text: '$d \\mid \\gcd(2n, p - 1) \\mid 2$', tone: 'green', tag: 'min-p-plus' }],
      },
      {
        label: '3. Rule out d = 1 to force d = 2, p = 3, and 3 | n',
        math: ['p \\ge 3 \\implies 2^1 \\not\\equiv 1 \\pmod{p} \\implies d = 2 \\implies p \\mid (2^2 - 1) = 3 \\implies p = 3 \\mid n'],
        note: 'Since $p \\ge 3$, $2^1 \\not\\equiv 1 \\pmod{p}$ kills $d = 1$ and leaves $d = 2$ as the sole survivor; forcing $p \\mid (2^2 - 1) = 3$, so the smallest prime divisor of $n$ MUST be $3$!',
        tag: 'force-3',
        chips: [{ text: '$p = 3 \\implies 3 \\mid n$', tone: 'gold', tag: 'force-3' }],
      },
    ],
    takeaway:
      'The "smallest prime divisor $p \\mid n$" trick makes $\\gcd(n, p - 1) = 1$ automatically, collapsing $\\operatorname{ord}_p(a) \\mid \\gcd(n, p - 1)$ to $1$ (or $\\gcd(2n, p - 1)$ to $2$) in two lines!',
    relations: [
      { kind: 'requires', target: '9/thm-9.2' },
    ],
  },
  {
    id: 'l3.2',
    chapter: 9,
    badge: 'L3.2',
    title: 'Odd Prime Divisors of a^(2ᵏ) + 1 and Dirichlet Special Case',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu / MONT',
    page: 348,
    statement:
      'Let $a > 1$ and $k \\ge 0$ be integers. Prove that every odd prime divisor $p$ of $a^{2^k} + 1$ satisfies $2^{k+1} \\mid (p - 1)$. Deduce that for every integer $k \\ge 0$, there exist infinitely many primes congruent to $1 \\pmod{2^{k+1}}$.',
    keyIdea:
      'Prove $\\operatorname{ord}_p(a) = 2^{k+1}$ from $a^{2^k} \\equiv -1 \\pmod{p}$, then run a Euclid-style contradiction on $N = (2p_1 p_2 \\cdots p_m)^{2^k} + 1$!',
    steps: [
      {
        label: '1. Lock ordp(a) = 2ᵏ⁺¹ for every odd prime p | (a^(2ᵏ) + 1)',
        math: ['a^{2^k} \\equiv -1 \\pmod{p} \\implies a^{2^{k+1}} \\equiv 1 \\pmod{p}; \\qquad d := \\operatorname{ord}_p(a) \\mid 2^{k+1},\\; d \\nmid 2^k \\implies d = 2^{k+1}'],
        note: 'Because $p$ is odd, $p \\nmid a$ and $-1 \\not\\equiv 1 \\pmod{p}$, so the unique divisor of $2^{k+1}$ not dividing $2^k$ is $2^{k+1}$; Theorem 9.2(1) gives $2^{k+1} \\mid (p - 1)$.',
        isKeyManipulation: true,
        tag: 'ord-2k1',
        chips: [{ text: '$2^{k+1} = \\operatorname{ord}_p(a) \\mid (p - 1)$', tone: 'blue', tag: 'ord-2k1' }],
      },
      {
        label: '2. Construct odd Euclid number N = (2p₁⋯pₘ)^(2ᵏ) + 1',
        math: ['a := 2p_1 p_2 \\cdots p_m \\; (\\text{empty product } 1 \\text{ if } m = 0), \\qquad N := a^{2^k} + 1 > 1 \\text{ odd}'],
        note: 'Because $a$ is even, $N = a^{2^k} + 1 > 1$ is odd (ruling out $q = 2$) and satisfies $N \\equiv 1 \\pmod{p_i}$, so any prime divisor $q \\mid N$ is odd and brand-new.',
        tag: 'euclid-2k1',
        chips: [{ text: '$N = \\Phi_{2^{k+1}}(2p_1 \\cdots p_m)$', tone: 'green', tag: 'euclid-2k1' }],
      },
      {
        label: '3. New prime factor q ≡ 1 (mod 2ᵏ⁺¹) contradicts finiteness',
        math: ['q \\mid N \\implies q \\equiv 1 \\pmod{2^{k+1}}, \\qquad N \\equiv 1 \\pmod{p_i} \\implies q \\notin \\{p_1, \\dots, p_m\\} \\; (\\bot)'],
        note: 'This yields an elementary proof of Dirichlet\'s theorem for every modulus $2^{k+1}$ ($k \\ge 0$) simultaneously!',
        tag: 'dirichlet-2k',
        chips: [{ text: 'Infinitely many $p \\equiv 1 \\pmod{2^{k+1}}$', tone: 'gold', tag: 'dirichlet-2k' }],
      },
    ],
    takeaway:
      'Notice that $a^{2^k} + 1 = \\Phi_{2^{k+1}}(a)$: evaluating cyclotomic polynomials on $2\\prod p_i$ gives elementary Euclid-style proofs of infinitely many primes $\\equiv 1 \\pmod{2^{k+1}}$ for all $k \\ge 0$.',
    relations: [
      { kind: 'requires', target: '9/thm-9.2' },
      { kind: 'generalizes', target: '9/we-9.23' },
      { kind: 'generalizes', target: '9/we-9.24' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 9,
    badge: 'L3.3',
    title: 'Diophantine Impossibility via the x² + y² Trap (y² = x³ + 7)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Titu / MONT',
    page: 349,
    statement:
      'Prove that the Diophantine equation $y^2 = x^3 + 7$ has no integer solutions $(x, y) \\in \\mathbb{Z}^2$.',
    keyIdea:
      'Force $x \\equiv 1 \\pmod{4}$ modulo $4$, add $1$ to both sides to factor $y^2 + 1 = (x + 2)(x^2 - 2x + 4)$, capture a prime factor $p \\equiv 3 \\pmod{4}$ of $x^2 - 2x + 4 \\equiv 3 \\pmod{4}$, and spring Theorem 9.16!',
    steps: [
      {
        label: '1. Reduce modulo 4 to force x ≡ 1 (mod 4)',
        math: ['x \\text{ even} \\implies y^2 \\equiv 3 \\pmod{4} \\; (\\bot); \\qquad x \\equiv 3 \\pmod{4} \\implies y^2 \\equiv 3 + 3 \\equiv 2 \\pmod{4} \\; (\\bot) \\implies x \\equiv 1 \\pmod{4}'],
        note: 'Because every integer square is congruent to $0$ or $1 \\pmod{4}$, only $x \\equiv 1 \\pmod{4}$ survives modulo $4$.',
        tag: 'mod4-x1',
        chips: [{ text: '$x \\equiv 1 \\pmod{4}$', tone: 'blue', tag: 'mod4-x1' }],
      },
      {
        label: '2. Shift by +1 to create y² + 1² = (x + 2)(x² − 2x + 4)',
        math: ['y^2 + 1^2 = x^3 + 8 = (x + 2)(x^2 - 2x + 4), \\qquad x^2 - 2x + 4 = (x - 1)^2 + 3 \\ge 3 \\;\\land\\; \\equiv 3 \\pmod{4}'],
        note: 'Adding $1$ creates BOTH a sum of two squares on the left AND a positive odd factor congruent to $3 \\pmod{4}$ on the right!',
        isKeyManipulation: true,
        tag: 'shift-plus1',
        chips: [{ text: '$x^2 - 2x + 4 \\equiv 3 \\pmod{4}$', tone: 'green', tag: 'shift-plus1' }],
      },
      {
        label: '3. Feed a forced prime p ≡ 3 (mod 4) into the x² + y² Trap (Thm 9.16)',
        math: ['\\exists\\, p \\equiv 3 \\pmod{4}:\\; p \\mid (x^2 - 2x + 4) \\mid (y^2 + 1^2) \\xRightarrow{\\text{Thm 9.16}} p \\mid 1 \\; (\\bot)'],
        note: 'A product of primes all $\\equiv 1 \\pmod{4}$ is $\\equiv 1 \\pmod{4}$, so $x^2 - 2x + 4$ MUST have a prime divisor $p \\equiv 3 \\pmod{4}$, forcing $p \\mid 1$!',
        isKeyManipulation: true,
        tag: 'spring-trap',
        chips: [{ text: '$p \\mid (y^2 + 1^2) \\implies p \\mid 1\\; (\\bot)$', tone: 'gold', tag: 'spring-trap' }],
      },
    ],
    takeaway:
      'To rule out Mordell equations $y^2 = x^3 + c$, shift both sides to a sum of squares $y^2 + d^2 = x^3 + (c + d^2)$ that factors cleanly modulo $4$, and feed a forced $3 \\pmod{4}$ prime factor into Theorem 9.16.',
    relations: [
      { kind: 'requires', target: '9/thm-9.16' },
    ],
  },
  {
    id: 'l3.4',
    chapter: 9,
    badge: 'L3.4',
    title: 'Jacobsthal Sum and Consecutive Quadratic Residues',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu / MONT',
    page: 349,
    statement:
      'Let $p \\ge 5$ be a prime. Evaluate the character sum $S = \\sum_{a=1}^{p-2} \\left(\\frac{a(a + 1)}{p}\\right)$, and deduce the exact number of integers $a \\in \\{1, 2, \\dots, p - 2\\}$ such that both $a$ and $a + 1$ are quadratic residues modulo $p$.',
    keyIdea:
      'Include $a = p - 1$ (zero term), factor out $a^2$ inside $\\left(\\frac{a(a + 1)}{p}\\right) = \\left(\\frac{1 + a^{-1}}{p}\\right)$ to get $S = -1$, then expand the Legendre indicator product $\\frac{1}{4}\\left(1 + \\left(\\frac{a}{p}\\right)\\right)\\left(1 + \\left(\\frac{a + 1}{p}\\right)\\right)$!',
    steps: [
      {
        label: '1. Pull out a² via a⁻¹ to evaluate the Jacobsthal sum S = −1',
        math: ['S = \\sum_{a=1}^{p-1} \\left(\\frac{a^2(1 + a^{-1})}{p}\\right) = \\sum_{u \\in \\mathbb{F}_p \\setminus \\{1\\}} \\left(\\frac{u}{p}\\right) = \\sum_{u \\in \\mathbb{F}_p} \\left(\\frac{u}{p}\\right) - \\left(\\frac{1}{p}\\right) = 0 - 1 = -1'],
        note: 'Including $a = p - 1$ adds $\\left(\\frac{(p-1)p}{p}\\right) = 0$, and $u := 1 + a^{-1}$ runs bijectively over $\\mathbb{F}_p \\setminus \\{1\\}$ as $a$ runs over $\\mathbb{F}_p^\\times$!',
        isKeyManipulation: true,
        tag: 'jacobsthal-s',
        chips: [{ text: '$S = -1$', tone: 'blue', tag: 'jacobsthal-s' }],
      },
      {
        label: '2. Expand the consecutive-QR indicator sum for 4 N(RR)',
        math: [
          'N_{\\mathrm{RR}} := \\#\\left\\{a \\in \\{1, \\dots, p - 2\\} : \\left(\\frac{a}{p}\\right) = \\left(\\frac{a + 1}{p}\\right) = 1\\right\\}',
          '4N_{\\mathrm{RR}} = \\sum_{a=1}^{p-2} \\left(1 + \\left(\\frac{a}{p}\\right)\\right)\\left(1 + \\left(\\frac{a + 1}{p}\\right)\\right) = (p - 2) + \\sum_{a=1}^{p-2} \\left(\\frac{a}{p}\\right) + \\sum_{a=1}^{p-2} \\left(\\frac{a + 1}{p}\\right) + S',
        ],
        note: 'Let $N_{\\mathrm{RR}}$ count consecutive QR pairs $(a, a+1)$ in $\\{1, \\dots, p - 2\\}$. The indicator $\\frac{1}{2}\\bigl(1 + (\\frac{a}{p})\\bigr)$ equals $1$ for a QR and $0$ for a QNR, so multiplying two consecutive indicators counts $4$ for every $(R, R)$ pair and $0$ otherwise; converting counting into algebra!',
        isKeyManipulation: true,
        tag: 'expand-4nrr',
        chips: [{ text: '$\\frac{1}{4}(1 + (\\frac{a}{p}))(1 + (\\frac{a+1}{p}))$', tone: 'green', tag: 'expand-4nrr' }],
      },
      {
        label: '3. Subtract the single missing boundary terms to close N(RR)',
        math: [
          '\\sum_{a=1}^{p-2} \\left(\\frac{a}{p}\\right) = -\\left(\\frac{-1}{p}\\right), \\qquad \\sum_{a=1}^{p-2} \\left(\\frac{a + 1}{p}\\right) = -\\left(\\frac{1}{p}\\right) = -1',
          'N_{\\mathrm{RR}} = \\frac{p - 4 - \\left(\\frac{-1}{p}\\right)}{4} = \\begin{cases} \\frac{p - 5}{4} & p \\equiv 1 \\pmod{4}, \\\\ \\frac{p - 3}{4} & p \\equiv 3 \\pmod{4} \\end{cases}',
        ],
        note: 'Substituting $S = -1$ closes $N_{\\mathrm{RR}}$ cleanly (notice $N_{\\mathrm{RR}} = 0$ at $p = 5$ and $N_{\\mathrm{RR}} \\ge 1$ for every $p \\ge 7$)!',
        tag: 'close-nrr',
        chips: [{ text: '$N_{\\mathrm{RR}} = \\frac{p - 4 - (-1/p)}{4}$', tone: 'gold', tag: 'close-nrr' }],
      },
    ],
    takeaway:
      'Legendre-indicator products $\\frac{1}{4}(1 \\pm (\\frac{a}{p}))(1 \\pm (\\frac{a+1}{p}))$ coupled with factoring $a^2$ inside $\\left(\\frac{a(a + 1)}{p}\\right)$ count consecutive QR/QNR patterns exactly!',
    relations: [
      { kind: 'requires', target: '9/def-9.11' },
      { kind: 'requires', target: '9/thm-9.12' },
    ],
  },
  {
    id: 'l3.5',
    chapter: 9,
    badge: 'L3.5',
    title: 'Primitive Roots of Safe Primes',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu / MONT',
    page: 350,
    statement:
      'Let $q$ be an odd prime such that $p = 2q + 1$ is also prime (a safe prime, e.g., $p = 7, 11, 23, 47, 59$). (a) If $q \\equiv 1 \\pmod{4}$, prove that $2$ is a primitive root modulo $p$. (b) If $q \\equiv 3 \\pmod{4}$, prove that $p - 2$ (i.e., $-2$) is a primitive root modulo $p$.',
    keyIdea:
      'Because $\\varphi(p) = 2q$, every nonzero residue has order in $\\{1, 2, q, 2q\\}$: computing $\\left(\\frac{2}{p}\\right) = -1$ (for $q \\equiv 1 \\pmod{4}$) or $\\left(\\frac{-2}{p}\\right) = -1$ (for $q \\equiv 3 \\pmod{4}$) eliminates $1$ and $q$, while $p \\ge 7$ eliminates $2$!',
    steps: [
      {
        label: '1. Restrict possible orders modulo p = 2q + 1 to {1, 2, q, 2q}',
        math: ['q \\ge 3 \\text{ odd prime} \\implies p = 2q + 1 \\ge 7, \\qquad \\operatorname{ord}_p(a) \\mid \\varphi(p) = 2q \\implies \\operatorname{ord}_p(a) \\in \\{1, 2, q, 2q\\}'],
        note: 'To prove $\\operatorname{ord}_p(a) = 2q$, it suffices to show $a^q \\equiv -1 \\pmod{p}$ (ruling out $1, q$) and $a^2 \\not\\equiv 1 \\pmod{p}$ (ruling out $2$).',
        tag: 'safe-divisors',
        chips: [{ text: '$\\operatorname{ord}_p(a) \\in \\{1, 2, q, 2q\\}$', tone: 'blue', tag: 'safe-divisors' }],
      },
      {
        label: '2. Part (a) q ≡ 1 (mod 4): p ≡ 3 (mod 8) forces (2/p) = −1 ⇒ ord = 2q',
        math: ['q = 4k + 1 \\implies p = 8k + 3 \\equiv 3 \\pmod{8} \\implies 2^q = 2^{(p-1)/2} \\equiv \\left(\\frac{2}{p}\\right) = -1 \\pmod{p}'],
        note: 'Thus $\\operatorname{ord}_p(2) \\notin \\{1, q\\}$, and $p \\ge 7 \\nmid (2^2 - 1) = 3$ rules out $\\operatorname{ord}_p(2) = 2$, forcing $\\operatorname{ord}_p(2) = 2q = \\varphi(p)$!',
        isKeyManipulation: true,
        tag: 'safe-q1',
        chips: [{ text: '$q \\equiv 1 \\pmod{4} \\implies 2$ primitive mod $p$', tone: 'green', tag: 'safe-q1' }],
      },
      {
        label: '3. Part (b) q ≡ 3 (mod 4): p ≡ 7 (mod 8) forces (−2/p) = −1 ⇒ ord = 2q',
        math: ['q = 4k + 3 \\implies p = 8k + 7 \\equiv 7 \\pmod{8} \\implies (-2)^q \\equiv \\left(\\frac{-1}{p}\\right)\\left(\\frac{2}{p}\\right) = (-1)(+1) = -1 \\pmod{p}'],
        note: 'Again $(-2)^2 - 1 = 3 \\not\\equiv 0 \\pmod{p}$ ($p \\ge 7$) rules out order $2$, forcing $\\operatorname{ord}_p(p - 2) = \\operatorname{ord}_p(-2) = 2q = \\varphi(p)$!',
        isKeyManipulation: true,
        tag: 'safe-q3',
        chips: [{ text: '$q \\equiv 3 \\pmod{4} \\implies p - 2$ primitive mod $p$', tone: 'gold', tag: 'safe-q3' }],
      },
    ],
    takeaway:
      'For safe primes $p = 2q + 1$ ($q \\ge 3$ prime), any residue $a \\not\\equiv \\pm 1 \\pmod{p}$ with $\\left(\\frac{a}{p}\\right) = -1$ is instantly forced to have order $2q = \\varphi(p)$!',
    relations: [
      { kind: 'requires', target: '9/thm-9.12' },
      { kind: 'requires', target: '9/thm-9.14' },
      { kind: 'requires', target: '9/thm-9.2' },
    ],
  },
];
