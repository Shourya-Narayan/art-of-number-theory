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
    hint:
      'Apply Theorem 9.2(3) directly to compute $\\operatorname{ord}_n(a^h)$ in part (a). In part (b), factor $a^{2k} - 1 = (a^k - 1)(a^k + 1) \\equiv 0 \\pmod{p}$ and use primality of $p$ together with minimality of $2k$.',
    keyIdea:
      'The first part asks how raising an element to a divisor $h$ of its order affects the period, which follows directly from the power-order formula in Theorem 9.2(3).\n\nIn the second part, knowing $\\operatorname{ord}_p(a) = 2k$ gives $p \\mid (a^{2k} - 1) = (a^k - 1)(a^k + 1)$. Primality of $p$ leaves only two choices for $a^k \\pmod{p}$, and minimality of the order eliminates $+1$.',
    steps: [
      {
        label: '1. Part (a): Apply the Order of a Power Formula (Thm 9.2(3))',
        math: ['\\operatorname{ord}_n(a^h) = \\frac{\\operatorname{ord}_n(a)}{\\gcd(h, \\operatorname{ord}_n(a))} = \\frac{hk}{\\gcd(h, hk)} = \\frac{hk}{h} = k'],
        note: 'Because $h$ divides $\\operatorname{ord}_n(a) = hk$, we have $\\gcd(h, hk) = h$. By Theorem 9.2(3), raising $a$ to the $h$-th power divides the multiplicative order cleanly by $h$, yielding $\\operatorname{ord}_n(a^h) = k$.',
        tag: 'part-a',
        chips: [{ text: '$\\operatorname{ord}_n(a^h) = k$', tone: 'blue', tag: 'part-a' }],
      },
      {
        label: '2. Part (b): Factor a²ᵏ − 1 ≡ 0 (mod p) via Euclid’s Lemma',
        math: ['a^{2k} - 1 = (a^k - 1)(a^k + 1) \\equiv 0 \\pmod{p} \\xRightarrow{\\text{Lem 2.6}} p \\mid (a^k - 1) \\;\\lor\\; p \\mid (a^k + 1)'],
        note: 'Because $p$ is prime, Euclid’s Lemma guarantees that $p$ divides at least one factor. Primality is essential here: modulo the composite $15$, $(4 - 1)(4 + 1) = 15$ splits across $3$ and $5$ without $15$ dividing either factor.',
        isKeyManipulation: true,
        tag: 'factor-2k',
        chips: [{ text: '$(a^k - 1)(a^k + 1) \\equiv 0 \\pmod{p}$', tone: 'green', tag: 'factor-2k' }],
      },
      {
        label: '3. Rule out aᵏ ≡ 1 (mod p) by minimality of ordp(a) = 2k',
        math: ['k < 2k = \\operatorname{ord}_p(a) \\implies a^k \\not\\equiv 1 \\pmod{p} \\implies a^k \\equiv -1 \\pmod{p}'],
        note: 'Since $0 < k < 2k = \\operatorname{ord}_p(a)$, the minimality of multiplicative order (Def 9.1) prevents $a^k \\equiv 1 \\pmod{p}$, leaving $p \\mid (a^k + 1)$ and hence $a^k \\equiv -1 \\pmod{p}$.',
        tag: 'half-lock',
        chips: [{ text: '$\\operatorname{ord}_p(a) = 2k \\implies a^k \\equiv -1 \\pmod{p}$', tone: 'gold', tag: 'half-lock' }],
      },
    ],
    takeaway:
      'Whenever an element has even order $2k$ modulo a prime $p$, its half-power $a^k$ must equal $-1 \\pmod{p}$; remember that this fails for composite moduli, such as $\\operatorname{ord}_{15}(4) = 2$ with $4^1 \\not\\equiv -1 \\pmod{15}$.',
    pitfall:
      'Applying part (b) to a composite modulus $n$ or skipping the minimality check $a^k \\not\\equiv 1 \\pmod{p}$ leads to false conclusions.\n\nModulo composite $15$, $\\operatorname{ord}_{15}(4) = 2$ is even yet $4^1 \\not\\equiv -1 \\pmod{15}$ because $15 = 3 \\cdot 5$ splits across $(4 - 1)(4 + 1)$. Even modulo prime $p$, knowing only $a^{2k} \\equiv 1$ without exact order $2k$ still permits $a^k \\equiv +1 \\pmod{p}$.',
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
    hint:
      'Verify that if $g$ is a primitive root modulo $p$, then its modular inverse $g^{-1}$ also has order $p - 1$. Check whether $g \\equiv g^{-1} \\pmod{p}$ can happen when $p > 3$, and pair all generators into inverse couples.',
    keyIdea:
      'Evaluating a product over a subset of $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ without listing its elements calls for Wilson-style inverse pairing.\n\nCheck whether the set is closed under $g \\mapsto g^{-1}$. Because $\\operatorname{ord}_p(g^{-1}) = \\operatorname{ord}_p(g)$, primitive roots pair into disjoint couples $\\{g, g^{-1}\\}$ multiplying to $1$, provided no primitive root is its own inverse.',
    steps: [
      {
        label: '1. Show g⁻¹ is also a primitive root modulo p',
        math: ['(g^{-1})^m \\equiv 1 \\pmod{p} \\iff g^m \\equiv 1 \\pmod{p} \\implies \\operatorname{ord}_p(g^{-1}) = \\operatorname{ord}_p(g) = p - 1'],
        note: 'Multiplying $(g^{-1})^m \\equiv 1 \\pmod{p}$ by $g^m$ gives $g^m \\equiv 1 \\pmod{p}$ and vice versa (Thm 9.2(1)). Hence taking modular inverses maps the set of primitive roots modulo $p$ bijectively onto itself.',
        tag: 'inv-prim',
        chips: [{ text: '$\\operatorname{ord}_p(g^{-1}) = p - 1$', tone: 'blue', tag: 'inv-prim' }],
      },
      {
        label: '2. Rule out self-inverses g ≡ g⁻¹ (mod p) using p > 3',
        math: ['g \\equiv g^{-1} \\pmod{p} \\implies g^2 \\equiv 1 \\pmod{p} \\implies p - 1 = \\operatorname{ord}_p(g) \\le 2 \\implies p \\le 3 \\; (\\bot)'],
        note: 'Because $p > 3$ implies $\\operatorname{ord}_p(g) = p - 1 \\ge 4$, no primitive root can satisfy $g^2 \\equiv 1 \\pmod{p}$, so every primitive root $g$ is distinct from its inverse $g^{-1}$ modulo $p$.',
        isKeyManipulation: true,
        tag: 'no-self-inv',
        chips: [{ text: '$p > 3 \\implies g \\not\\equiv g^{-1} \\pmod{p}$', tone: 'green', tag: 'no-self-inv' }],
      },
      {
        label: '3. Partition into φ(p − 1)/2 disjoint pairs {g, g⁻¹} with product 1',
        math: ['\\prod_{\\operatorname{ord}_p(g) = p - 1} g = \\prod_{\\{g, g^{-1}\\}} (g \\cdot g^{-1}) \\equiv 1^{\\varphi(p-1)/2} = 1 \\pmod{p}'],
        note: 'Since $g \\mapsto g^{-1}$ is a fixed-point-free involution on the $\\varphi(p - 1)$ primitive roots, they partition into $\\varphi(p - 1)/2$ disjoint pairs $\\{g, g^{-1}\\}$, each contributing $g \\cdot g^{-1} \\equiv 1 \\pmod{p}$.',
        tag: 'pair-prod',
        chips: [{ text: '$\\prod g \\equiv 1 \\pmod{p}$', tone: 'gold', tag: 'pair-prod' }],
      },
    ],
    takeaway:
      'The hypothesis $p > 3$ is sharp: for $p = 3$ the sole primitive root is $2 \\equiv -1 \\pmod{3}$, which is self-inverse, whereas for every $p > 3$ the order $p - 1 \\ge 4$ excludes self-inverses and pairs all generators into $g \\cdot g^{-1} \\equiv 1$.',
    pitfall:
      'Do not overlook the condition $p > 3$ or confuse the product of primitive roots with Wilson’s product $(p - 1)! \\equiv -1 \\pmod{p}$.\n\nAt $p = 3$, the sole primitive root is $2 \\equiv -1 \\pmod{3}$, which equals its own inverse and leaves product $-1$ instead of $+1$. For every $p > 3$, order $p - 1 \\ge 4$ rules out self-inverse generators.',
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
    hint:
      'Factor $-42 = (-1)\\cdot 2 \\cdot 3 \\cdot 7$ before applying supplements and Quadratic Reciprocity, and replace $71$ by $-2 \\pmod{73}$. For the quadratic congruence modulo $89$, multiply by $4a = 12$ to complete the square and test the discriminant.',
    keyIdea:
      'Before flipping any Legendre symbol, check whether a small negative residue simplifies the numerator. Replacing $71$ by $-2 \\pmod{73}$ avoids reciprocity completely, while $-42 = (-1) \\cdot 2 \\cdot 3 \\cdot 7$ splits cleanly into supplements and small flips.\n\nFor a general quadratic congruence $ax^2 + bx + c \\equiv 0 \\pmod{p}$ with $p \\nmid 2a$, multiplying by $4a$ completes the square and reduces solvability to testing the discriminant.',
    steps: [
      {
        label: '1. Evaluate (−42/61) = +1 via factorization and Quadratic Reciprocity',
        math: [
          '61 \\equiv 5 \\pmod{8} \\implies \\left(\\frac{-1}{61}\\right) = +1,\\; \\left(\\frac{2}{61}\\right) = -1',
          '\\left(\\frac{3}{61}\\right) = \\left(\\frac{61}{3}\\right) = \\left(\\frac{1}{3}\\right) = +1, \\qquad \\left(\\frac{7}{61}\\right) = \\left(\\frac{61}{7}\\right) = \\left(\\frac{5}{7}\\right) = \\left(\\frac{7}{5}\\right) = \\left(\\frac{2}{5}\\right) = -1',
          '\\left(\\frac{-42}{61}\\right) = (+1)(-1)(+1)(-1) = +1',
        ],
        note: 'Factoring $-42 = (-1) \\cdot 2 \\cdot 3 \\cdot 7$ splits the symbol by complete multiplicativity. Because $61 \\equiv 1 \\pmod{4}$ and $5 \\equiv 1 \\pmod{4}$, neither reciprocity flip changes sign, yielding $(+1)(-1)(+1)(-1) = +1$.',
        tag: 'eval-42',
        chips: [{ text: '$\\left(\\frac{-42}{61}\\right) = +1$', tone: 'blue', tag: 'eval-42' }],
      },
      {
        label: '2. Evaluate (71/73) = +1 directly via 71 ≡ −2 (mod 73)',
        math: ['71 \\equiv -2 \\pmod{73},\\; 73 \\equiv 1 \\pmod{8} \\implies \\left(\\frac{71}{73}\\right) = \\left(\\frac{-1}{73}\\right)\\left(\\frac{2}{73}\\right) = (+1)(+1) = +1'],
        note: 'Checking negative residues before flipping saves work: replacing $71$ with $-2 \\pmod{73}$ reduces $\\left(\\frac{71}{73}\\right)$ directly to the First and Second Supplements, giving $(+1)(+1) = +1$ since $73 \\equiv 1 \\pmod{8}$.',
        isKeyManipulation: true,
        tag: 'eval-71',
        chips: [{ text: '$\\left(\\frac{71}{73}\\right) = \\left(\\frac{-2}{73}\\right) = +1$', tone: 'green', tag: 'eval-71' }],
      },
      {
        label: '3. Complete the square on 3x² + 6x + 5 ≡ 0 (mod 89) to test (−24/89)',
        math: ['(6x + 6)^2 \\equiv 36 - 4(3)(5) = -24 \\pmod{89}; \\qquad \\left(\\frac{-24}{89}\\right) = \\left(\\frac{-1}{89}\\right)\\left(\\frac{2}{89}\\right)^3\\left(\\frac{3}{89}\\right) = \\left(\\frac{89}{3}\\right) = \\left(\\frac{2}{3}\\right) = -1'],
        note: 'Multiplying by $4 \\cdot 3 = 12$ preserves the solution set since $\\gcd(12, 89) = 1$, and $y = 6x + 6$ is a bijection modulo $89$. Because $\\left(\\frac{-24}{89}\\right) = -1$, the congruence has no solutions.',
        isKeyManipulation: true,
        tag: 'quad-89',
        chips: [{ text: '$\\left(\\frac{-24}{89}\\right) = -1 \\implies$ no solutions', tone: 'gold', tag: 'quad-89' }],
      },
    ],
    takeaway:
      'Always reduce the numerator modulo $p$ using small signed residues before applying Quadratic Reciprocity, and test $ax^2 + bx + c \\equiv 0 \\pmod{p}$ ($p \\nmid 2a$) by multiplying by $4a$ to evaluate $\\left(\\frac{b^2 - 4ac}{p}\\right)$.',
    pitfall:
      'Flipping a composite or negative numerator directly in Quadratic Reciprocity violates its prime hypothesis: peel out $-1$ and powers of $2$ before flipping odd primes, and notice that replacing $71$ with $-2 \\pmod{73}$ avoids flipping altogether.\n\nCheck $p \\nmid 2a$ before testing the discriminant $b^2 - 4ac$ as well, because $p \\mid a$ collapses the quadratic into a linear congruence.',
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
    hint:
      'Check $n \\bmod 4$ first to eliminate any impossible candidate immediately. Factor the remaining numbers into primes, strip squares of $3 \\pmod{4}$ primes using Theorem 9.16, and use $a = (y + x)/2, b = (y - x)/2$ to halve a factor of $2$.',
    keyIdea:
      'Before factoring any candidate for $x^2 + y^2 = n$, test $n \\bmod 4$. That single check eliminates $2027 \\equiv 3 \\pmod{4}$ right away.\n\nFor $2025$ and $2026$, prime factorization directs the descent. Strip $3^2$ twice from $2025 = 3^4 \\cdot 5^2$ via Theorem 9.16, and reduce $2026 = 2 \\cdot 1013$ to the prime $1013$ using the parity change of variables $(a, b) = (\\frac{y+x}{2}, \\frac{y-x}{2})$.',
    steps: [
      {
        label: '1. n = 2025 = 3⁴ · 5²: strip 3 twice via Thm 9.16 → u² + v² = 25',
        math: ['x^2 + y^2 = 3^4 \\cdot 5^2 \\xRightarrow{\\text{Thm 9.16 (twice)}} x = 9u,\\; y = 9v,\\; u^2 + v^2 = 25 \\implies (u, v) \\in \\{(0, 5), (3, 4)\\}'],
        note: 'Because $3 \\equiv 3 \\pmod{4}$ divides $x^2 + y^2$, Theorem 9.16 forces $3 \\mid x$ and $3 \\mid y$; applying this twice forces $9 \\mid x, y$ and reduces the equation to $u^2 + v^2 = 25$ ($0 \\le u \\le v$), yielding $(x, y) \\in \\{(0, 45), (27, 36)\\}$.',
        isKeyManipulation: true,
        tag: 'sq-2025',
        chips: [{ text: '$2025 \\implies (0, 45), (27, 36)$', tone: 'blue', tag: 'sq-2025' }],
      },
      {
        label: '2. n = 2026 = 2 · 1013: unique split of prime 1013 = 22² + 23²',
        math: ['x \\equiv y \\pmod{2} \\implies a := \\frac{y + x}{2},\\; b := \\frac{y - x}{2} \\in \\mathbb{Z}, \\qquad a^2 + b^2 = \\frac{x^2 + y^2}{2} = 1013 = 22^2 + 23^2 \\implies (x, y) = (1, 45)'],
        note: 'Because $x^2 + y^2 = 2026$ is even, $x$ and $y$ have the same parity, so $a = (y + x)/2$ and $b = (y - x)/2$ are nonnegative integers with $a \\ge b \\ge 0$ and $a^2 + b^2 = 1013$.\n\nTrial division up to $31 < \\sqrt{1013}$ confirms that $1013 \\equiv 1 \\pmod{4}$ is prime. By uniqueness in Theorem 9.18(1), $(a, b) = (23, 22)$ is forced, giving $(x, y) = (1, 45)$.',
        isKeyManipulation: true,
        tag: 'sq-2026',
        chips: [{ text: '$2026 \\implies (1, 45)$ unique', tone: 'green', tag: 'sq-2026' }],
      },
      {
        label: '3. n = 2027 ≡ 3 (mod 4): impossible immediately',
        math: ['x^2 + y^2 \\equiv 0, 1, \\text{ or } 2 \\pmod{4}, \\qquad 2027 \\equiv 3 \\pmod{4} \\implies \\text{no integer solutions}'],
        note: 'Every integer square is congruent to $0$ or $1 \\pmod{4}$, so a sum of two squares can never be congruent to $3 \\pmod{4}$. Thus $2027$ has no representation as $x^2 + y^2$ without needing any factorization.',
        tag: 'sq-2027',
        chips: [{ text: '$2027 \\equiv 3 \\pmod{4} \\implies$ None', tone: 'gold', tag: 'sq-2027' }],
      },
    ],
    takeaway:
      'To list all representations $x^2 + y^2 = n$, peel off every factor $q^2$ ($q \\equiv 3 \\pmod{4}$) using Theorem 9.16, and reduce $x^2 + y^2 = 2m$ to $a^2 + b^2 = m$ via $a = (y + x)/2$, $b = (y - x)/2$.',
    pitfall:
      'Omitting the boundary pair $(0, 45)$ for $2025 = 0^2 + 45^2$ when the problem asks for $0 \\le x \\le y$, or failing to certify that $1013$ is prime before declaring $(1, 45)$ unique for $2026$. If $1013$ factored into two primes congruent to $1 \\pmod{4}$, Brahmagupta–Fibonacci would produce two distinct representations.',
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
    hint:
      'Find a single generator $g$ modulo $7$ by checking $g^2 \\not\\equiv 1$ and $g^3 \\not\\equiv 1 \\pmod{7}$, then list its powers $g^1, \\dots, g^6$. Read off every order via $6/\\gcd(k, 6)$, every primitive root via $\\gcd(k, 6) = 1$, and every square from even exponents.',
    keyIdea:
      'Rather than computing powers of all six residues separately, locate a single element of full order $p - 1 = 6$ first.\n\nSince every order divides $6$, verifying $3^2 \\not\\equiv 1$ and $3^3 \\not\\equiv 1 \\pmod{7}$ confirms that $3$ is a primitive root. Every remaining order and every quadratic residue can then be read directly from the powers $3^k$.',
    whyItWorks:
      'Working out one complete prime table ($p = 7$) shows the three main concepts of Chapter 9 side by side: every order divides $p - 1$, primitive roots generate the full group of units, and quadratic residues are precisely the even powers of a generator.',
    steps: [
      {
        label: '1. Trace Powers of 3 to Confirm 3 Is a Primitive Root mod 7',
        math: [
          '3^1 \\equiv 3,\\quad 3^2 \\equiv 2,\\quad 3^3 \\equiv 6 \\equiv -1,\\quad 3^4 \\equiv 4,\\quad 3^5 \\equiv 5,\\quad 3^6 \\equiv 1 \\pmod{7}',
        ],
        note: 'Because $3^2 \\equiv 2 \\not\\equiv 1$ and $3^3 \\equiv 6 \\not\\equiv 1 \\pmod{7}$, neither proper prime quotient $6/3 = 2$ nor $6/2 = 3$ returns to $1$, confirming $\\operatorname{ord}_7(3) = 6$. All six nonzero residues appear in the orbit.',
        isKeyManipulation: true,
        tag: 'w95-pr',
        chips: [{ text: '$\\operatorname{ord}_7(3) = 6$ (Primitive root)', tone: 'blue', tag: 'w95-pr' }],
      },
      {
        label: '2. Read Off Every Order via ord(3ᵏ) = 6 / gcd(k, 6)',
        math: [
          '\\operatorname{ord}_7(1) = 1, \\quad \\operatorname{ord}_7(6) = 2, \\quad \\operatorname{ord}_7(2) = \\operatorname{ord}_7(4) = 3, \\quad \\operatorname{ord}_7(3) = \\operatorname{ord}_7(5) = 6',
        ],
        note: 'Applying Theorem 9.2(3) via $\\operatorname{ord}_7(3^k) = 6/\\gcd(k, 6)$ determines every order without further exponentiation. Primitive roots correspond to $\\gcd(k, 6) = 1$, giving $3^1 \\equiv 3$ and $3^5 \\equiv 5$, in agreement with $\\varphi(6) = 2$.',
        isKeyManipulation: true,
        tag: 'w95-ord',
        chips: [{ text: 'Primitive roots: $\\{3, 5\\}$ ($\\varphi(6) = 2$)', tone: 'gold', tag: 'w95-ord' }],
      },
      {
        label: '3. Match Quadratic Residues Against Even Powers of 3',
        math: [
          '\\text{Squares mod } 7:\\; 1^2 \\equiv 1,\\; 2^2 \\equiv 4,\\; 3^2 \\equiv 2 \\pmod{7} \\implies \\text{QRs} = \\{1, 2, 4\\}',
          '\\text{Even powers of } 3:\\; 3^2 \\equiv 2,\\; 3^4 \\equiv 4,\\; 3^6 \\equiv 1 \\pmod{7} \\implies \\{1, 2, 4\\} \\text{ exact match}',
        ],
        note: 'The nonzero squares modulo $7$ are precisely the even powers $3^{2m}$, while the odd powers $\\{3^1, 3^3, 3^5\\} = \\{3, 6, 5\\}$ are the three quadratic non-residues. Raising $3^k$ to $(7 - 1)/2 = 3$ therefore gives $+1$ on squares and $-1$ on non-squares.',
        tag: 'w95-qr',
        chips: [{ text: 'QRs $\\{1, 2, 4\\} = \\{3^2, 3^4, 3^6\\}$', tone: 'green', tag: 'w95-qr' }],
      },
    ],
    takeaway:
      'Keep the $p = 7$ table as a quick sanity check for Chapter 9 identities: orders divide $p - 1$, primitive roots sit at $\\gcd(k, p - 1) = 1$, and quadratic residues are the even powers of any primitive root.',
    pitfall:
      'Do not stop the primitive-root check at $g^{(p-1)/2} \\not\\equiv 1 \\pmod{p}$ and declare $6$ a primitive root modulo $7$ merely because $6^3 \\equiv -1 \\not\\equiv 1 \\pmod{7}$.\n\nYou must verify $g^{(p-1)/q} \\not\\equiv 1 \\pmod{p}$ for every prime $q \\mid (p - 1)$. Here $q = 3$ checks $6^2 \\equiv 1 \\pmod{7}$, showing $\\operatorname{ord}_7(6) = 2 < 6$.',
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
    hint:
      'Compute $f^{(n)}(z) = z^{2^n}$ and divide out $z \\neq 0$ to count all $z \\in S^1$ whose minimal period divides $n$. Since $2025 = 3^4 \\cdot 5^2$, use Inclusion-Exclusion over the maximal proper divisors $2025/3$ and $2025/5$.',
    keyIdea:
      'Iterating $f(z) = z^2$ gives $f^{(n)}(z) = z^{2^n}$, so $f^{(n)}(z) = z$ on $S^1$ reduces to $z^{2^n - 1} = 1$, which has $2^n - 1$ distinct solutions.\n\nCounting points of exact minimal period $2025$ is then a divisor-partition problem. Because $f^{(m)}(z) = z$ holds if and only if the minimal period divides $m$, Inclusion–Exclusion over the prime factors $3$ and $5$ of $2025$ isolates $N(2025)$.',
    steps: [
      {
        label: '1. Count all solutions to f⁽ⁿ⁾(z) = z on S¹ as (2ⁿ − 1)-th roots of unity',
        math: ['f^{(n)}(z) = z^{2^n}; \\qquad z \\in S^1 \\implies \\big(f^{(n)}(z) = z \\iff z^{2^n - 1} = 1\\big) \\implies 2^n - 1 \\text{ distinct points}'],
        note: 'Because every point $z \\in S^1$ is nonzero, dividing $z^{2^n} = z$ by $z$ gives $z^{2^n - 1} = 1$, which has exactly $2^n - 1$ distinct complex roots, all lying on the unit circle.',
        tag: 'roots-2n',
        chips: [{ text: '$\\#\\{f^{(n)}(z) = z\\} = 2^n - 1$', tone: 'blue', tag: 'roots-2n' }],
      },
      {
        label: '2. Partition by exact minimal period d | m via Division Algorithm',
        math: ['f^{(m)}(z) = z \\iff d := \\operatorname{per}(z) \\mid m \\implies \\sum_{d \\mid m} N(d) = 2^m - 1'],
        note: 'Let $N(d)$ denote the number of points in $S^1$ of exact period $d$. Writing $m = qd + r$ ($0 \\le r < d$) gives $z = f^{(m)}(z) = f^{(r)}(f^{(qd)}(z)) = f^{(r)}(z)$, so minimality of $d$ forces $r = 0$, i.e., $d \\mid m$.',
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
        note: 'Every proper divisor of $2025 = 3^4 \\cdot 5^2$ divides $2025/3 = 675$, $2025/5 = 405$, or both (their gcd is $135$). Inclusion–Exclusion subtracts the lower-period points and cancels the four $-1$ terms cleanly.',
        isKeyManipulation: true,
        tag: 'pie-2025',
        chips: [{ text: '$2^{2025} - 2^{675} - 2^{405} + 2^{135}$', tone: 'gold', tag: 'pie-2025' }],
      },
    ],
    takeaway:
      'Whenever solutions to $f^{(n)}(z) = z$ partition by minimal period $d \\mid n$, count all fixed points of $f^{(m)}$ first to form $\\sum_{d \\mid m} N(d)$, then recover $N(n)$ via Möbius inversion or Inclusion–Exclusion over the prime divisors of $n$.',
    pitfall:
      'Do not report all $2^{2025} - 1$ solutions of $f^{(2025)}(z) = z$ when asked for exact minimal period $2025$, and remember to add back the shared overlap $2^{135} - 1$ after subtracting $2^{675} - 1$ and $2^{405} - 1$.\n\nAlso avoid writing $2^n$ instead of $2^n - 1$: because $z = 0$ does not lie on $S^1$, $z^{2^n} = z$ divides by $z$ to become $z^{2^n - 1} = 1$.',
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
    hint:
      'Recall that a rational quadratic has rational roots if and only if its discriminant $\\Delta = b^2 - 4ac$ is a perfect square. Since $a, b, c$ are odd, evaluate $\\Delta$ modulo $8$ and compare with the quadratic residues modulo $8$.',
    keyIdea:
      'A quadratic with integer coefficients has a rational root if and only if its discriminant $\\Delta = b^2 - 4ac$ is a perfect square.\n\nBecause $a, b, c$ are odd and $4ac$ already carries a factor of $4$, reducing modulo $8$ is the natural test. We get $b^2 \\equiv 1 \\pmod{8}$ and $4ac \\equiv 4 \\pmod{8}$, forcing $\\Delta \\equiv 5 \\pmod{8}$, which is never a square.',
    steps: [
      {
        label: '1. Reduce rational-root existence to Δ = b² − 4ac being an integer square',
        math: ['\\Delta = b^2 - 4ac = \\left(\\frac{u}{v}\\right)^2 \\; (\\gcd(u, v) = 1) \\implies \\Delta v^2 = u^2 \\implies v = 1 \\implies \\Delta = k^2 \\; (k \\in \\mathbb{Z})'],
        note: 'By the quadratic formula, $ax^2 + bx + c = 0$ has rational roots if and only if $\\Delta \\in \\mathbb{Z}$ is a rational square. Since $\\gcd(u, v) = 1$, $\\Delta v^2 = u^2$ forces $v^2 \\mid 1$, so $\\Delta$ must be an integer square.',
        tag: 'disc-sq',
        chips: [{ text: 'Rational root $\\iff \\Delta = k^2$', tone: 'blue', tag: 'disc-sq' }],
      },
      {
        label: '2. Evaluate Δ = b² − 4ac modulo 8 for odd a, b, c',
        math: ['b \\text{ odd} \\implies b^2 \\equiv 1 \\pmod{8}; \\qquad ac \\text{ odd} \\implies 4ac \\equiv 4 \\pmod{8} \\implies \\Delta \\equiv 1 - 4 \\equiv 5 \\pmod{8}'],
        note: 'Every odd integer satisfies $b^2 \\equiv 1 \\pmod{8}$, and an odd product $ac$ satisfies $4ac \\equiv 4 \\pmod{8}$. Distinctness of $a, b, c$ is not even needed: oddness alone forces $\\Delta \\equiv 5 \\pmod{8}$.',
        isKeyManipulation: true,
        tag: 'mod8-5',
        chips: [{ text: '$\\Delta \\equiv 5 \\pmod{8}$', tone: 'green', tag: 'mod8-5' }],
      },
      {
        label: '3. Rule out squares mod 8 to conclude 0 rational roots (Option A)',
        math: ['k^2 \\equiv 0, 1, \\text{ or } 4 \\pmod{8} \\implies \\Delta \\neq k^2 \\implies 0 \\text{ rational roots. Option (A)}'],
        note: 'The squares modulo $8$ are $0, 1,$ and $4$, so $\\Delta \\equiv 5 \\pmod{8}$ can never equal $k^2$. Therefore $ax^2 + bx + c$ has $0$ rational roots, confirming Option (A).',
        tag: 'opt-a',
        chips: [{ text: 'Option (A): must be $0$', tone: 'gold', tag: 'opt-a' }],
      },
    ],
    takeaway:
      'Any integer quadratic $ax^2 + bx + c$ with $a, b, c$ all odd satisfies $\\Delta = b^2 - 4ac \\equiv 5 \\pmod{8}$, which rules out rational roots immediately because $5$ is not a square modulo $8$.',
    pitfall:
      'Stopping after checking the discriminant $\\Delta = b^2 - 4ac$ modulo $4$: because $\\Delta \\equiv 1 \\pmod{4}$ is a valid square modulo $4$, a mod-$4$ test reveals no contradiction. Whenever $b$ is odd and the term $4ac$ carries a factor of $4$, step up to modulo $8$ where $b^2 \\equiv 1 \\pmod{8}$ forces $\\Delta \\equiv 5 \\pmod{8}$.',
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
    hint:
      'Factor out all trailing zeros by writing $m = 10^t r$ with $10 \\nmid r$, so $r$ ends in $6$ (and any tens digit of $r$ is $0$ or $6$). Compute $v_2(m)$ and $v_5(m)$ in terms of $t$ and compare their parities.',
    keyIdea:
      'Checking the units digit alone fails because $4^2 = 16$ and $6^2 = 36$ both end in $6$. Looking one digit further after stripping trailing zeros reveals the obstruction.\n\nWrite $m = 10^t r$ with $10 \\nmid r$. Then $r$ ends in $6$, $06$, or $66$, so $r \\equiv 2 \\pmod{4}$ and $5 \\nmid r$, forcing $v_2(m) = t + 1$ and $v_5(m) = t$ to have opposite parity.',
    steps: [
      {
        label: '1. Factor out all trailing zeros m = 10ᵗ r (10 ∤ r)',
        math: ['m = k^2 \\in \\mathbb{Z}_{>0}, \\qquad m = 10^t r \\quad (t \\ge 0,\\; 10 \\nmid r)'],
        note: 'Under the standard ISI convention $\\mathbb{N} = \\mathbb{Z}_{>0}$ (excluding $m = 0 = 0^2$), $m > 0$ has only digits $6$ and $0$. Factoring out all $t$ trailing zeros leaves a positive integer $r$ whose units digit must be $6$.',
        tag: 'strip-zeros',
        chips: [{ text: '$m = 10^t r$, units digit of $r$ is $6$', tone: 'blue', tag: 'strip-zeros' }],
      },
      {
        label: '2. Compute exact 5-adic and 2-adic valuations of m',
        math: ['5 \\nmid r,\\; r \\bmod 100 \\in \\{6, 06, 66\\} \\implies r \\equiv 2 \\pmod{4} \\implies v_5(m) = t,\\; v_2(m) = t + 1'],
        note: 'Since $r$ ends in $6$, $5 \\nmid r$ gives $v_5(r) = 0$ and $v_5(m) = t$. Meanwhile the last two digits of $r$ can only be $6$, $06$, or $66$, all of which are congruent to $2 \\pmod{4}$, giving $v_2(r) = 1$ and $v_2(m) = t + 1$.',
        isKeyManipulation: true,
        tag: 'val-clash',
        chips: [{ text: '$v_2(m) - v_5(m) = 1$', tone: 'green', tag: 'val-clash' }],
      },
      {
        label: '3. Parity clash contradicts squareness m = k²',
        math: ['m = k^2 \\implies 2 \\mid v_2(m) \\;\\land\\; 2 \\mid v_5(m) \\implies 2 \\mid (v_2(m) - v_5(m)) = 1 \\; (\\bot)'],
        note: 'By Theorem 2.13(1), every prime valuation of a perfect square is even, so $v_2(m)$ and $v_5(m)$ would both have to be even, contradicting $v_2(m) - v_5(m) = 1$.',
        tag: 'parity-kill',
        chips: [{ text: '$v_2(m), v_5(m)$ cannot both be even', tone: 'gold', tag: 'parity-kill' }],
      },
    ],
    takeaway:
      'For base-$10$ square obstructions with possible trailing zeros, compare $v_2(m)$ against $v_5(m)$ directly: any non-zero tail $r$ with $v_2(r) \\not\\equiv v_5(r) \\pmod{2}$ rules out $m$ being a square regardless of how many zeros follow.',
    pitfall:
      'Stopping at the units digit fails because $4^2 = 16$ and $6^2 = 36$ both end in $6$, and assuming $m$ ends in $6$ misses trailing zeros.\n\nWhen $m$ carries $t \\ge 1$ trailing zeros, as in $600$, the congruence $m \\equiv 0 \\pmod{4}$ hides the obstruction until you pull out $10^t$ and compare $v_2(m) = t + 1$ with $v_5(m) = t$.',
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
    hint:
      'Write the odd square $8n + 1 = (2k + 1)^2$ with $k \\ge 1$ and solve for $2n$ in terms of $k$. Compare the resulting product with $k^2$ and $(k + 1)^2$, and test small $k$ to rule out the other answer choices.',
    keyIdea:
      'Because $8n + 1$ is odd, writing it as $(2k + 1)^2$ with $k \\ge 1$ cancels the $+1$ and yields $2n = k(k + 1)$.\n\nAs a product of two consecutive positive integers, $2n$ lies strictly between $k^2$ and $(k + 1)^2$ and cannot be a square, while $n = 1$ and $n = 6$ rule out options (A) and (B).',
    steps: [
      {
        label: '1. Parametrize odd square 8n + 1 = (2k + 1)² → 2n = k(k + 1)',
        math: ['8n + 1 = (2k + 1)^2 = 4k^2 + 4k + 1 \\; (k \\ge 1) \\implies 2n = k(k + 1)'],
        note: 'Since $n \\ge 1$, $8n + 1 \\ge 9$ is an odd square, so $8n + 1 = (2k + 1)^2$ for some integer $k \\ge 1$. Subtracting $1$ and dividing by $4$ gives $2n = k(k + 1)$.',
        isKeyManipulation: true,
        tag: 'param-2k1',
        chips: [{ text: '$2n = k(k + 1)\\; (k \\ge 1)$', tone: 'blue', tag: 'param-2k1' }],
      },
      {
        label: '2. Squeeze 2n strictly between consecutive squares k² and (k + 1)²',
        math: ['k \\ge 1 \\implies k^2 < k(k + 1) < k^2 + 2k + 1 = (k + 1)^2 \\implies 2n \\text{ is not a perfect square}'],
        note: 'For every $k \\ge 1$, $k(k + 1)$ lies strictly between the consecutive perfect squares $k^2$ and $(k + 1)^2$, so $2n$ cannot be a perfect square. Thus statement (C) holds for all valid $n$.',
        isKeyManipulation: true,
        tag: 'sq-squeeze',
        chips: [{ text: '$k^2 < 2n < (k + 1)^2$', tone: 'green', tag: 'sq-squeeze' }],
      },
      {
        label: '3. Eliminate Options (A) and (B) with small counterexamples',
        math: ['n = 1:\\; 8(1) + 1 = 3^2 \\; (\\text{refutes B}); \\qquad n = 6:\\; 8(6) + 1 = 7^2 \\; (\\text{refutes A}) \\implies \\text{Option (C)}'],
        note: 'Testing small triangular numbers gives $n = 1$, which is a perfect square and refutes B, alongside $n = 6$, which is even and refutes A. That confirms Option (C) as the unique correct choice.',
        tag: 'opt-c',
        chips: [{ text: 'Option (C): $2n$ cannot be a square', tone: 'gold', tag: 'opt-c' }],
      },
    ],
    takeaway:
      'Parametrizing an odd square as $(2k + 1)^2 = 8 \\cdot \\frac{k(k + 1)}{2} + 1$ identifies $8n + 1 = \\text{square}$ with $n$ being a triangular number, and the consecutive-square squeeze $k^2 < k(k + 1) < (k + 1)^2$ proves $2n$ is never a square for $k \\ge 1$.',
    pitfall:
      'Do not guess that a triangular number $n = k(k + 1)/2$ can never be a square. Both $n = 1$ and $n = 36 = 8 \\cdot 9 / 2$ refute that claim right away.\n\nAlso note where the hypothesis $n > 0$ enters. At $n = 0$ and $k = 0$, both $8n + 1 = 1^2$ and $2n = 0^2$ are squares, so $k \\ge 1$ is essential for the strict squeeze $k^2 < k(k + 1) < (k + 1)^2$.',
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
    hint:
      'Before attempting any prime factorization of $2007$, compute $2007 \\bmod 4$ and compare it with all possible values of $x^2 + y^2 \\pmod{4}$.',
    keyIdea:
      'Before factoring $2007$ to apply the full sum-of-two-squares theorem, test the equation modulo $4$. Since $x^2 + y^2$ can only leave remainder $0, 1,$ or $2 \\pmod{4}$ while $2007 \\equiv 3 \\pmod{4}$, no integer solutions exist.',
    steps: [
      {
        label: '1. List all possible residues of x² + y² modulo 4',
        math: ['x^2, y^2 \\equiv 0 \\text{ or } 1 \\pmod{4} \\implies x^2 + y^2 \\equiv 0, 1, \\text{ or } 2 \\pmod{4}'],
        note: 'Every integer square is congruent to $0 \\pmod{4}$ (if even) or $1 \\pmod{4}$ (if odd), so the sum of two integer squares can leave only $0, 1,$ or $2 \\pmod{4}$, and never $3 \\pmod{4}$.',
        tag: 'mod4-sq',
        chips: [{ text: '$x^2 + y^2 \\not\\equiv 3 \\pmod{4}$', tone: 'blue', tag: 'mod4-sq' }],
      },
      {
        label: '2. Check 2007 mod 4 (and confirm via Theorem 9.18)',
        math: ['2007 = 4 \\cdot 501 + 3 \\equiv 3 \\pmod{4}, \\qquad \\big(2007 = 3^2 \\cdot 223,\\; 223 \\equiv 3 \\pmod{4},\\; v_{223}(2007) = 1\\big)'],
        note: 'Because $2007 \\equiv 3 \\pmod{4}$, the mod-$4$ obstruction already rules out all integer solutions. Factoring $2007 = 3^2 \\cdot 223$ gives an independent confirmation via Theorem 9.18(2), since $223 \\equiv 3 \\pmod{4}$ enters to the odd exponent $1$.',
        isKeyManipulation: true,
        tag: 'check-2007',
        chips: [{ text: '$2007 \\equiv 3 \\pmod{4}$', tone: 'green', tag: 'check-2007' }],
      },
      {
        label: '3. Conclude zero integer solutions: Option (A)',
        math: ['x^2 + y^2 = 2007 \\implies \\text{no integer solutions (Option A)}'],
        note: 'With $2007 \\equiv 3 \\pmod{4}$ eliminating every integer pair $(x, y)$, there are no positive integer solutions to $x^2 + y^2 = 2007$, confirming Option (A).',
        tag: 'opt-none',
        chips: [{ text: 'Option (A): None', tone: 'gold', tag: 'opt-none' }],
      },
    ],
    takeaway:
      'Whenever an equation asks for integer solutions to $x^2 + y^2 = n$, check $n \\bmod 4$ first: $n \\equiv 3 \\pmod{4}$ rules out solutions immediately without requiring factorization.',
    pitfall:
      'Assuming the converse of the mod-$4$ test is a classic trap: $n \\equiv 1 \\pmod{4}$ does not guarantee a two-square sum, as $21 = 3 \\cdot 7 \\equiv 1 \\pmod{4}$ fails with both $v_3(21)$ and $v_7(21)$ odd.\n\nLikewise, factoring $2007 = 3^2 \\cdot 223$ does not finish at the even power $3^2$ because the remaining prime $223 \\equiv 3 \\pmod{4}$ has odd exponent $1$.',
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
    hint:
      'Assume $n > 1$ and choose $p$ to be the smallest prime factor of $n$. Ask what $\\gcd(n, p - 1)$ must equal, then compare $2^n \\equiv \\pm 1 \\pmod{p}$ with $2^{p-1} \\equiv 1 \\pmod{p}$ via Theorem 9.2.',
    keyIdea:
      'When an exponent $n$ also divides $2^n \\pm 1$, look for a prime factor $p \\mid n$ whose totient $p - 1$ shares no factor with $n$. Picking $p$ to be the smallest prime divisor of $n$ guarantees $\\gcd(n, p - 1) = 1$, because every prime dividing $p - 1$ is strictly smaller than $p$.\n\nThat coprimality collapses $\\operatorname{ord}_p(2) \\mid \\gcd(n, p - 1) = 1$ in the minus case and $\\operatorname{ord}_p(2) \\mid \\gcd(2n, p - 1) \\mid 2$ in the plus case.',
    steps: [
      {
        label: '1. Part (1): n | (2ⁿ − 1) forces gcd(n, p − 1) = 1 for smallest p | n',
        math: ['n > 1 \\text{ odd},\\; p := P^-(n) \\ge 3 \\implies \\gcd(n, p - 1) = 1; \\qquad d := \\operatorname{ord}_p(2) \\mid \\gcd(n, p - 1) = 1 \\implies p \\mid (2^1 - 1) = 1 \\; (\\bot)'],
        note: 'Since $2^n - 1$ is odd, any $n > 1$ dividing it is odd, so its smallest prime divisor $p$ satisfies $p \\ge 3$. No prime factor of $n$ can divide $p - 1$, hence $\\gcd(n, p - 1) = 1$, forcing $d = 1$ and $p \\mid 1$, a contradiction.',
        isKeyManipulation: true,
        tag: 'min-p-minus',
        chips: [{ text: '$\\gcd(n, p - 1) = 1 \\implies n = 1$', tone: 'blue', tag: 'min-p-minus' }],
      },
      {
        label: '2. Part (2): n | (2ⁿ + 1) forces ordp(2) | gcd(2n, p − 1) = 2',
        math: ['n > 1 \\text{ odd},\\; p := P^-(n) \\ge 3: \\quad 2^n \\equiv -1 \\implies 2^{2n} \\equiv 1 \\pmod{p} \\implies d := \\operatorname{ord}_p(2) \\mid \\gcd(2n, p - 1) = 2'],
        note: 'Again $2^n + 1$ is odd, so the smallest prime divisor $p$ of $n > 1$ is odd and satisfies $\\gcd(n, p - 1) = 1$. Since $p - 1$ is even, $\\gcd(2n, p - 1) = 2$, restricting $d = \\operatorname{ord}_p(2)$ to $\\{1, 2\\}$.',
        isKeyManipulation: true,
        tag: 'min-p-plus',
        chips: [{ text: '$d \\mid \\gcd(2n, p - 1) = 2$', tone: 'green', tag: 'min-p-plus' }],
      },
      {
        label: '3. Rule out d = 1 to force d = 2, p = 3, and 3 | n',
        math: ['p \\ge 3 \\implies 2^1 \\not\\equiv 1 \\pmod{p} \\implies d = 2 \\implies p \\mid (2^2 - 1) = 3 \\implies p = 3 \\mid n'],
        note: 'Since $p \\ge 3$, $2^1 \\not\\equiv 1 \\pmod{p}$ eliminates $d = 1$ and leaves $d = 2$. Hence $p \\mid (2^2 - 1) = 3$, forcing the smallest prime divisor of $n$ to be $p = 3$, so $3 \\mid n$.',
        tag: 'force-3',
        chips: [{ text: '$p = 3 \\implies 3 \\mid n$', tone: 'gold', tag: 'force-3' }],
      },
    ],
    takeaway:
      'Choosing $p$ to be the smallest prime divisor of $n$ automatically forces $\\gcd(n, p - 1) = 1$, a standard Olympiad move whenever $n$ divides an exponential expression $a^n \\pm 1$.',
    pitfall:
      'Selecting an arbitrary prime factor $p \\mid n$ rather than the smallest prime divisor $p = P^-(n)$, or forgetting to establish $n$ odd first. Only the minimal prime factor guarantees $\\gcd(n, p - 1) = 1$: for $n = 21$, choosing the larger factor $p = 7$ leaves $\\gcd(21, 6) = 3 > 1$ and breaks the order collapse.',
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
    hint:
      'From $a^{2^k} \\equiv -1 \\pmod{p}$, square once to pin down $\\operatorname{ord}_p(a) = 2^{k+1}$ and deduce $2^{k+1} \\mid (p - 1)$. For infinitude, plug $a = 2 p_1 \\cdots p_m$ into $a^{2^k} + 1$ so every prime factor is odd and new.',
    keyIdea:
      'For any odd prime $p \\mid (a^{2^k} + 1)$, the congruence $a^{2^k} \\equiv -1 \\pmod{p}$ implies $a^{2^{k+1}} \\equiv 1 \\pmod{p}$ while ruling out $a^{2^k} \\equiv 1 \\pmod{p}$, pinning down $\\operatorname{ord}_p(a) = 2^{k+1} \\mid (p - 1)$.\n\nOnce every odd prime divisor of $a^{2^k} + 1$ is forced into $1 \\pmod{2^{k+1}}$, evaluating at $a = 2p_1 \\cdots p_m$ yields a Euclid-style proof of infinitude.',
    steps: [
      {
        label: '1. Pin down ordp(a) = 2ᵏ⁺¹ for every odd prime p | (a^(2ᵏ) + 1)',
        math: ['a^{2^k} \\equiv -1 \\pmod{p} \\implies a^{2^{k+1}} \\equiv 1 \\pmod{p}; \\qquad d := \\operatorname{ord}_p(a) \\mid 2^{k+1},\\; d \\nmid 2^k \\implies d = 2^{k+1}'],
        note: 'Because $p$ is odd, $p \\nmid a$ and $-1 \\not\\equiv 1 \\pmod{p}$. The only divisor of $2^{k+1}$ that does not divide $2^k$ is $2^{k+1}$ itself, so Theorem 9.2(1) gives $2^{k+1} \\mid (p - 1)$.',
        isKeyManipulation: true,
        tag: 'ord-2k1',
        chips: [{ text: '$2^{k+1} = \\operatorname{ord}_p(a) \\mid (p - 1)$', tone: 'blue', tag: 'ord-2k1' }],
      },
      {
        label: '2. Construct odd Euclid number N = (2p₁⋯pₘ)^(2ᵏ) + 1',
        math: ['a := 2p_1 p_2 \\cdots p_m \\; (\\text{empty product } 1 \\text{ if } m = 0), \\qquad N := a^{2^k} + 1 > 1 \\text{ odd}'],
        note: 'Assuming only finitely many primes $p_1, \\dots, p_m \\equiv 1 \\pmod{2^{k+1}}$, setting $a = 2p_1 \\cdots p_m$ ensures $N = a^{2^k} + 1 > 1$ is odd (excluding $q = 2$) and satisfies $N \\equiv 1 \\pmod{p_i}$, so any prime divisor $q \\mid N$ is odd and distinct from every $p_i$.',
        tag: 'euclid-2k1',
        chips: [{ text: '$N = \\Phi_{2^{k+1}}(2p_1 \\cdots p_m)$', tone: 'green', tag: 'euclid-2k1' }],
      },
      {
        label: '3. New prime factor q ≡ 1 (mod 2ᵏ⁺¹) contradicts finiteness',
        math: ['q \\mid N \\implies q \\equiv 1 \\pmod{2^{k+1}}, \\qquad N \\equiv 1 \\pmod{p_i} \\implies q \\notin \\{p_1, \\dots, p_m\\} \\; (\\bot)'],
        note: 'By Step 1, every prime divisor $q$ of $N$ satisfies $q \\equiv 1 \\pmod{2^{k+1}}$, yet $q \\notin \\{p_1, \\dots, p_m\\}$. This contradiction proves that there are infinitely many primes congruent to $1 \\pmod{2^{k+1}}$ for every $k \\ge 0$.',
        tag: 'dirichlet-2k',
        chips: [{ text: 'Infinitely many $p \\equiv 1 \\pmod{2^{k+1}}$', tone: 'gold', tag: 'dirichlet-2k' }],
      },
    ],
    takeaway:
      'Observing that $a^{2^k} + 1 = \\Phi_{2^{k+1}}(a)$ unifies WE 9.23 and WE 9.24: evaluating $2$-power cyclotomic polynomials at $2p_1 \\cdots p_m$ gives an elementary proof of Dirichlet’s theorem for every progression $1 \\pmod{2^{k+1}}$.',
    pitfall:
      'Applying $2^{k+1} \\mid (p - 1)$ to $p = 2$ (when $a$ is odd, $a^{2^k} + 1$ is even and divisible by $2$, which violates $2^{k+1} \\mid (p - 1)$ for $k \\ge 1$), or omitting the factor $2$ from $a = 2p_1 \\cdots p_m$, which makes $N = a^{2^k} + 1$ even and lets $q = 2$ divide $N$.',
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
    title: 'Diophantine Impossibility via Sum-of-Two-Squares Obstruction (y² = x³ + 7)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Titu / MONT',
    page: 349,
    statement:
      'Prove that the Diophantine equation $y^2 = x^3 + 7$ has no integer solutions $(x, y) \\in \\mathbb{Z}^2$.',
    hint:
      'Check $x \\bmod 4$ first to force $x \\equiv 1 \\pmod{4}$ and $y$ even. Then add $1$ to both sides to rewrite the equation as $y^2 + 1^2 = x^3 + 8 = (x + 2)(x^2 - 2x + 4)$ and check the quadratic factor modulo $4$ for Theorem 9.16.',
    keyIdea:
      'Direct modular checks do not finish $y^2 = x^3 + 7$: modulo $4$, the case $x \\equiv 1 \\pmod{4}$ with $y$ even still survives.\n\nTo reach Theorem 9.16, shift both sides by $1$ so the cubic side factors: $y^2 + 1^2 = x^3 + 8 = (x + 2)(x^2 - 2x + 4)$. Then $x \\equiv 1 \\pmod{4}$ forces $x^2 - 2x + 4 \\equiv 3 \\pmod{4}$, supplying a prime factor $p \\equiv 3 \\pmod{4}$ of $y^2 + 1^2$.',
    steps: [
      {
        label: '1. Reduce modulo 4 to force x ≡ 1 (mod 4)',
        math: ['x \\text{ even} \\implies y^2 \\equiv 3 \\pmod{4} \\; (\\bot); \\qquad x \\equiv 3 \\pmod{4} \\implies y^2 \\equiv 3 + 3 \\equiv 2 \\pmod{4} \\; (\\bot) \\implies x \\equiv 1 \\pmod{4}'],
        note: 'Because every integer square is congruent to $0$ or $1 \\pmod{4}$, even $x$ gives $y^2 \\equiv 3 \\pmod{4}$ and $x \\equiv 3 \\pmod{4}$ gives $y^2 \\equiv 2 \\pmod{4}$, leaving $x \\equiv 1 \\pmod{4}$ as the sole survivor.',
        tag: 'mod4-x1',
        chips: [{ text: '$x \\equiv 1 \\pmod{4}$', tone: 'blue', tag: 'mod4-x1' }],
      },
      {
        label: '2. Shift by +1 to create y² + 1² = (x + 2)(x² − 2x + 4)',
        math: ['y^2 + 1^2 = x^3 + 8 = (x + 2)(x^2 - 2x + 4), \\qquad x^2 - 2x + 4 = (x - 1)^2 + 3 \\ge 3 \\;\\land\\; \\equiv 3 \\pmod{4}'],
        note: 'Adding $1$ to both sides creates a sum of two squares on the left and a sum of cubes $x^3 + 2^3$ on the right. Since $x \\equiv 1 \\pmod{4}$, the factor $(x - 1)^2 + 3$ is positive, odd, and congruent to $3 \\pmod{4}$.',
        isKeyManipulation: true,
        tag: 'shift-plus1',
        chips: [{ text: '$x^2 - 2x + 4 \\equiv 3 \\pmod{4}$', tone: 'green', tag: 'shift-plus1' }],
      },
      {
        label: '3. Apply Theorem 9.16 to a prime factor p ≡ 3 (mod 4) of x² − 2x + 4',
        math: ['\\exists\\, p \\equiv 3 \\pmod{4}:\\; p \\mid (x^2 - 2x + 4) \\mid (y^2 + 1^2) \\xRightarrow{\\text{Thm 9.16}} p \\mid 1 \\; (\\bot)'],
        note: 'A product of primes all congruent to $1 \\pmod{4}$ remains congruent to $1 \\pmod{4}$, so $x^2 - 2x + 4 \\equiv 3 \\pmod{4}$ must have a prime factor $p \\equiv 3 \\pmod{4}$. Then $p \\mid (y^2 + 1^2)$ forces $p \\mid 1$ by Theorem 9.16, a contradiction.',
        isKeyManipulation: true,
        tag: 'spring-trap',
        chips: [{ text: '$p \\mid (y^2 + 1^2) \\implies p \\mid 1\\; (\\bot)$', tone: 'gold', tag: 'spring-trap' }],
      },
    ],
    takeaway:
      'To prove impossibility for Mordell equations $y^2 = x^3 + c$, shift both sides to a sum of squares $y^2 + d^2 = x^3 + (c + d^2)$ whose cubic side factors, force a factor congruent to $3 \\pmod{4}$, and apply Theorem 9.16.',
    pitfall:
      'Never extract a prime divisor $p \\equiv 3 \\pmod{4}$ without checking positivity first. A negative integer congruent to $3 \\pmod{4}$, such as $-1$ or $-5$, need not have any prime factor congruent to $3 \\pmod{4}$.\n\nThat is why we work with $x^2 - 2x + 4 = (x - 1)^2 + 3 \\ge 3$ instead of $x + 2$, which can equal $-1$ at $x = -3$ unless $x \\ge -1$ is established first.',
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
    hint:
      'Express the indicator for "$a$ and $a + 1$ are both quadratic residues" as $\\frac{1}{4}\\bigl(1 + (\\frac{a}{p})\\bigr)\\bigl(1 + (\\frac{a+1}{p})\\bigr)$ and sum over $a = 1, \\dots, p - 2$. To evaluate $S$, factor out $a^2$ and substitute $b = a^{-1}$.',
    keyIdea:
      'To count consecutive quadratic residues $(a, a + 1)$ algebraically, encode each residue condition with the indicator $\\frac{1}{2}\\bigl(1 + (\\frac{a}{p})\\bigr)$.\n\nMultiplying two consecutive indicators produces linear Legendre sums, each missing one boundary term, alongside $S = \\sum_{a=1}^{p-2} \\left(\\frac{a(a + 1)}{p}\\right)$. Adjoining the zero term $a = p - 1$ and pulling out $a^2$ evaluates $S$ directly.',
    steps: [
      {
        label: '1. Pull out a² via a⁻¹ to evaluate the Jacobsthal sum S = −1',
        math: ['S = \\sum_{a=1}^{p-1} \\left(\\frac{a^2(1 + a^{-1})}{p}\\right) = \\sum_{u \\in \\mathbb{F}_p \\setminus \\{1\\}} \\left(\\frac{u}{p}\\right) = \\sum_{u \\in \\mathbb{F}_p} \\left(\\frac{u}{p}\\right) - \\left(\\frac{1}{p}\\right) = 0 - 1 = -1'],
        note: 'Adjoining $a = p - 1$ adds $\\left(\\frac{(p - 1)p}{p}\\right) = 0$. Pulling out $a^2$ leaves $u := 1 + a^{-1}$, which runs bijectively over $\\mathbb{F}_p \\setminus \\{1\\}$ as $a$ runs over $\\mathbb{F}_p^\\times$, giving $S = 0 - \\left(\\frac{1}{p}\\right) = -1$.',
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
        note: 'For $a \\in \\{1, \\dots, p - 2\\}$, neither $a$ nor $a + 1$ is divisible by $p$, so $\\bigl(1 + (\\frac{a}{p})\\bigr)\\bigl(1 + (\\frac{a + 1}{p})\\bigr)$ equals $4$ when both are quadratic residues and $0$ otherwise. Expanding converts the count into character sums.',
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
        note: 'The first linear sum omits only $p - 1 \\equiv -1$ (and $0$), while the second omits only $1$ (and $0$). Substituting these values together with $S = -1$ yields $N_{\\mathrm{RR}} = \\frac{p - 4 - (-1/p)}{4}$, which equals $0$ at $p = 5$ and is at least $1$ for every $p \\ge 7$.',
        tag: 'close-nrr',
        chips: [{ text: '$N_{\\mathrm{RR}} = \\frac{p - 4 - (-1/p)}{4}$', tone: 'gold', tag: 'close-nrr' }],
      },
    ],
    takeaway:
      'Multiplying Legendre indicators $\\frac{1}{4}(1 \\pm (\\frac{a}{p}))(1 \\pm (\\frac{a+1}{p}))$ and pulling out $a^2$ inside $\\left(\\frac{a(a + 1)}{p}\\right)$ gives exact closed formulas for all four consecutive QR/QNR pair counts modulo $p$.',
    pitfall:
      'Do not set the truncated linear sums $\\sum_{a=1}^{p-2} \\left(\\frac{a}{p}\\right)$ and $\\sum_{a=1}^{p-2} \\left(\\frac{a+1}{p}\\right)$ equal to $0$, and do not drop the factor of $1/4$ from the two indicators.\n\nOmitting $a = p - 1$ from the first sum and $a + 1 = 1$ from the second leaves $-\\left(\\frac{-1}{p}\\right)$ and $-1$, creating the exact split between $\\frac{p - 5}{4}$ and $\\frac{p - 3}{4}$.',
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
    hint:
      'List all four divisors of $\\varphi(p) = 2q$ for a safe prime $p = 2q + 1$. Show that any residue $a \\not\\equiv -1 \\pmod{p}$ with $\\left(\\frac{a}{p}\\right) = -1$ must have order $2q$, then evaluate $\\left(\\frac{2}{p}\\right)$ and $\\left(\\frac{-2}{p}\\right)$ by Theorem 9.14.',
    keyIdea:
      'For a safe prime $p = 2q + 1$, the totient $\\varphi(p) = 2q$ has only four divisors: $1, 2, q,$ and $2q$. Certifying a primitive root $a$ therefore takes just two checks.\n\nShowing $\\left(\\frac{a}{p}\\right) = -1$ rules out orders $1$ and $q$ via Euler’s Criterion, and checking $a \\not\\equiv -1 \\pmod{p}$ rules out order $2$. The First and Second Supplements then settle $a = 2$ and $a = -2$ according to $q \\bmod 4$.',
    steps: [
      {
        label: '1. Restrict possible orders modulo p = 2q + 1 to {1, 2, q, 2q}',
        math: ['q \\ge 3 \\text{ odd prime} \\implies p = 2q + 1 \\ge 7, \\qquad \\operatorname{ord}_p(a) \\mid \\varphi(p) = 2q \\implies \\operatorname{ord}_p(a) \\in \\{1, 2, q, 2q\\}'],
        note: 'Because $p - 1 = 2q$ with $q$ an odd prime, every nonzero residue modulo $p$ has order in $\\{1, 2, q, 2q\\}$. Showing $a^q \\equiv -1 \\pmod{p}$ eliminates orders $1$ and $q$, and showing $a^2 \\not\\equiv 1 \\pmod{p}$ eliminates order $2$.',
        tag: 'safe-divisors',
        chips: [{ text: '$\\operatorname{ord}_p(a) \\in \\{1, 2, q, 2q\\}$', tone: 'blue', tag: 'safe-divisors' }],
      },
      {
        label: '2. Part (a) q ≡ 1 (mod 4): p ≡ 3 (mod 8) forces (2/p) = −1 ⇒ ord = 2q',
        math: ['q = 4k + 1 \\implies p = 8k + 3 \\equiv 3 \\pmod{8} \\implies 2^q = 2^{(p-1)/2} \\equiv \\left(\\frac{2}{p}\\right) = -1 \\pmod{p}'],
        note: 'By Euler’s Criterion and the Second Supplement, $2^q \\equiv -1 \\pmod{p}$, which rules out $\\operatorname{ord}_p(2) \\in \\{1, q\\}$. Since $p \\ge 7$ does not divide $2^2 - 1 = 3$, order $2$ is also excluded, forcing $\\operatorname{ord}_p(2) = 2q = \\varphi(p)$.',
        isKeyManipulation: true,
        tag: 'safe-q1',
        chips: [{ text: '$q \\equiv 1 \\pmod{4} \\implies 2$ primitive mod $p$', tone: 'green', tag: 'safe-q1' }],
      },
      {
        label: '3. Part (b) q ≡ 3 (mod 4): p ≡ 7 (mod 8) forces (−2/p) = −1 ⇒ ord = 2q',
        math: ['q = 4k + 3 \\implies p = 8k + 7 \\equiv 7 \\pmod{8} \\implies (-2)^q \\equiv \\left(\\frac{-1}{p}\\right)\\left(\\frac{2}{p}\\right) = (-1)(+1) = -1 \\pmod{p}'],
        note: 'Combining the First and Second Supplements for $p \\equiv 7 \\pmod{8}$ gives $(-2)^q \\equiv -1 \\pmod{p}$, ruling out orders $1$ and $q$. Since $p \\ge 7 \\nmid ((-2)^2 - 1) = 3$, order $2$ is also ruled out, giving $\\operatorname{ord}_p(p - 2) = \\operatorname{ord}_p(-2) = 2q = \\varphi(p)$.',
        isKeyManipulation: true,
        tag: 'safe-q3',
        chips: [{ text: '$q \\equiv 3 \\pmod{4} \\implies p - 2$ primitive mod $p$', tone: 'gold', tag: 'safe-q3' }],
      },
    ],
    takeaway:
      'For any safe prime $p = 2q + 1$ ($q \\ge 3$ prime), every quadratic non-residue $a \\not\\equiv -1 \\pmod{p}$ is automatically a primitive root modulo $p$, since $\\left(\\frac{a}{p}\\right) = -1$ rules out orders $1$ and $q$ and $a \\not\\equiv -1$ rules out order $2$.',
    pitfall:
      'Do not check $\\left(\\frac{a}{p}\\right) = -1$ alone without ruling out $\\operatorname{ord}_p(a) = 2$, and do not apply part (a) when $q \\equiv 3 \\pmod{4}$.\n\nWhen $q \\equiv 3 \\pmod{4}$, as in $p = 23 = 2 \\cdot 11 + 1$, we have $p \\equiv 7 \\pmod{8}$ and $\\left(\\frac{2}{p}\\right) = +1$, so $2$ has order $q$ rather than $2q$. Meanwhile $a = -1$ is a non-residue of order $2$, not a primitive root.',
    relations: [
      { kind: 'requires', target: '9/thm-9.12' },
      { kind: 'requires', target: '9/thm-9.14' },
      { kind: 'requires', target: '9/thm-9.2' },
    ],
  },
];
