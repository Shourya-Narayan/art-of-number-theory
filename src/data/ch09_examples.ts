import type { ProofItemData } from './types';

/**
 * Chapter 9 Worked Examples (8 items):
 * we-9.20 through we-9.27, with altSolutions on we-9.21.
 */
export const CH09_EXAMPLE_ITEMS: ProofItemData[] = [
  {
    id: 'we-9.20',
    chapter: 9,
    badge: 'WE 9.20',
    title: 'Lifting a Primitive Root Modulo 5 to Modulo 25 and Modulo 50',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    page: 336,
    statement:
      'Find all primitive roots modulo $25$ and exhibit one primitive root modulo $50$.',
    hint:
      'Find a primitive root $r$ modulo $5$ first, then test whether $r^4 \\not\\equiv 1 \\pmod{25}$ to lift it to a generator $g$ modulo $25$. Take powers $g^i$ with $\\gcd(i, 20) = 1$ for all primitive roots mod $25$, and pick an odd one for mod $50$.',
    keyIdea:
      'Both $25 = 5^2$ and $50 = 2 \\cdot 5^2$ belong to the cyclic list in Theorem 9.9, so we never need to test all $20$ units modulo $25$ by hand.\n\nStart with a primitive root $r$ modulo $5$ and verify $r^{p-1} \\not\\equiv 1 \\pmod{p^2}$ to lift it to a generator $g$ modulo $25$. The remaining $\\varphi(20) = 8$ roots come from $g^i$ with $\\gcd(i, 20) = 1$, and any odd one generates modulo $50$.',
    steps: [
      {
        label: '1. Verify g = 2 lifts directly from modulo 5 to modulo 25',
        math: ['2^1 = 2,\\; 2^2 = 4 \\not\\equiv 1 \\pmod{5} \\implies \\operatorname{ord}_5(2) = 4; \\qquad 2^4 = 16 \\not\\equiv 1 \\pmod{25}'],
        note: 'Since $\\operatorname{ord}_5(2) = 4$ and $2^{5-1} = 16 \\not\\equiv 1 \\pmod{25}$, Theorem 9.9 (Step 3) shows that $g = 2$ lifts directly to a primitive root modulo $25$. As a direct check, $2^4 \\equiv 16$ and $2^{10} = 1024 \\equiv -1 \\pmod{25}$, confirming $\\operatorname{ord}_{25}(2) = 20 = \\varphi(25)$.',
        isKeyManipulation: true,
        tag: 'lift-25',
        chips: [{ text: '$2^4 = 16 \\not\\equiv 1 \\pmod{25}$', tone: 'blue', tag: 'lift-25' }],
      },
      {
        label: '2. Enumerate all φ(20) = 8 primitive roots modulo 25 via 2ⁱ',
        math: [
          '\\gcd(i, 20) = 1 \\implies i \\in \\{1, 3, 7, 9, 11, 13, 17, 19\\}',
          '2^i \\bmod 25 \\in \\{2,\\; 8,\\; 3,\\; 12,\\; 23,\\; 17,\\; 22,\\; 13\\}',
        ],
        note: 'By Theorem 9.2(3), $\\operatorname{ord}_{25}(2^i) = 20 / \\gcd(i, 20)$ equals $20$ precisely when $\\gcd(i, 20) = 1$, so these $8$ residues are all the primitive roots modulo $25$. Notice that $7$ is absent: although $7 \\equiv 2 \\pmod{5}$ is primitive modulo $5$, $7^4 = 2401 \\equiv 1 \\pmod{25}$, so its lift fails.',
        isKeyManipulation: true,
        tag: 'enum-8',
        chips: [{ text: '$\\{2, 3, 8, 12, 13, 17, 22, 23\\}$', tone: 'green', tag: 'enum-8' }],
      },
      {
        label: '3. Lift to n = 50 = 2 · 5² by picking any odd generator mod 25',
        math: ['3 \\text{ is odd and } \\operatorname{ord}_{25}(3) = 20 = \\varphi(50) \\implies \\operatorname{ord}_{50}(3) = 20 = \\varphi(50)'],
        note: 'Because $\\varphi(50) = \\varphi(25) = 20$, any odd generator modulo $25$ is coprime to $50$ and has the same multiplicative order modulo $50$ as modulo $25$. Thus $3$ (or $2 + 25 = 27$) is a primitive root modulo $50$ by Theorem 9.9 (Step 4).',
        tag: 'lift-50',
        chips: [{ text: '$3$ (or $27$) is primitive mod $50$', tone: 'gold', tag: 'lift-50' }],
      },
    ],
    takeaway:
      'A primitive root $r$ modulo $p$ lifts to every $p^k$ ($k \\ge 2$) whenever $r^{p-1} \\not\\equiv 1 \\pmod{p^2}$ (if that fails, $r + p$ always succeeds), and any odd primitive root modulo $p^k$ automatically generates modulo $2p^k$.',
    pitfall:
      'Assuming every primitive root $r$ modulo $p$ automatically lifts to $p^2$ fails at $p = 5$: $7$ is primitive modulo $5$, yet $7^4 = 2401 \\equiv 1 \\pmod{25}$, giving order $4 < 20$.\n\nReusing an even generator modulo $p^2$ (such as $g = 2$) for $2p^2$ also breaks because $\\gcd(2, 50) = 2 > 1$ is not a unit modulo $50$; add $p^k$ to make an even generator odd.',
    relations: [
      { kind: 'requires', target: '9/def-9.6' },
      { kind: 'requires', target: '9/thm-9.2' },
      { kind: 'requires', target: '9/thm-9.9' },
    ],
  },
  {
    id: 'we-9.21',
    chapter: 9,
    badge: 'WE 9.21',
    title: 'Prime Divisors of Fermat Numbers Fₙ = 2^(2ⁿ) + 1 (Euler–Lucas)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    page: 337,
    statement:
      'Prove that for every $n \\ge 2$, every prime divisor $q$ of the Fermat number $F_n = 2^{2^n} + 1$ satisfies $q \\equiv 1 \\pmod{2^{n+2}}$.',
    hint:
      'From $2^{2^n} \\equiv -1 \\pmod{q}$, pin down $\\operatorname{ord}_q(2) = 2^{n+1}$ so $2^{n+1} \\mid (q - 1)$. For $n \\ge 2$, note that $8 \\mid (q - 1)$ makes $2$ a quadratic residue modulo $q$, allowing Euler’s Criterion to supply the extra factor of $2$.',
    keyIdea:
      'From $2^{2^n} \\equiv -1 \\pmod{q}$, order arithmetic pins down $\\operatorname{ord}_q(2) = 2^{n+1}$, giving $2^{n+1} \\mid (q - 1)$. That is still one factor of $2$ short of the desired $2^{n+2}$.\n\nWhen $n \\ge 2$, we gain the missing factor of $2$ by proving $2$ is a square modulo $q$. Either build the explicit square root $y = 2^{3m} - 2^m$ or use $q \\equiv 1 \\pmod{8}$ with the Second Supplement, then apply Fermat’s Little Theorem to get $2^{(q-1)/2} \\equiv 1 \\pmod{q}$.',
    steps: [
      {
        label: '1. Pin down exact order ordq(2) = 2ⁿ⁺¹ from 2^(2ⁿ) ≡ −1 (mod q)',
        math: ['2^{2^n} \\equiv -1 \\pmod{q} \\implies 2^{2^{n+1}} \\equiv 1 \\pmod{q}, \\qquad \\operatorname{ord}_q(2) \\mid 2^{n+1},\\; \\operatorname{ord}_q(2) \\nmid 2^n \\implies \\operatorname{ord}_q(2) = 2^{n+1}'],
        note: 'Since $F_n$ is odd, $q$ is an odd prime, so $-1 \\not\\equiv 1 \\pmod{q}$. The only divisor of $2^{n+1}$ that does not divide $2^n$ is $2^{n+1}$ itself, which gives $2^{n+1} \\mid (q - 1)$ by Theorem 9.2(1).',
        isKeyManipulation: true,
        tag: 'ord-fermat',
        chips: [{ text: '$\\operatorname{ord}_q(2) = 2^{n+1}$', tone: 'blue', tag: 'ord-fermat' }],
      },
      {
        label: '2. Exhibit an explicit square root y = 2³ᵐ − 2ᵐ of 2 modulo q',
        math: ['m := 2^{n-2} \\ge 1 \\; (4m = 2^n), \\qquad y := 2^{3m} - 2^m \\implies y^2 = 2^{2m}(2^{4m} + 1) - 2 \\cdot 2^{4m} \\equiv 0 - 2(-1) = 2 \\pmod{q}'],
        note: 'Because $n \\ge 2$, $m = 2^{n-2}$ is a positive integer with $4m = 2^n$. Expanding $y^2 = 2^{6m} - 2 \\cdot 2^{4m} + 2^{2m} = 2^{2m}(2^{4m} + 1) - 2 \\cdot 2^{4m}$ and substituting $2^{4m} \\equiv -1 \\pmod{q}$ yields $y^2 \\equiv 2 \\pmod{q}$, explicitly proving that $2$ is a square modulo $q$.',
        isKeyManipulation: true,
        tag: 'explicit-sqrt2',
        chips: [{ text: '$(2^{3m} - 2^m)^2 \\equiv 2 \\pmod{q}$', tone: 'green', tag: 'explicit-sqrt2' }],
      },
      {
        label: '3. Apply Fermat’s Little Theorem to double the modulus to 2ⁿ⁺² | (q − 1)',
        math: ['2^{(q-1)/2} \\equiv (y^2)^{(q-1)/2} = y^{q-1} \\equiv 1 \\pmod{q} \\implies 2^{n+1} \\mid \\frac{q - 1}{2} \\implies q \\equiv 1 \\pmod{2^{n+2}}'],
        note: 'Since $q \\nmid 2$, $q \\nmid y$, so Fermat’s Little Theorem yields $2^{(q-1)/2} \\equiv y^{q-1} \\equiv 1 \\pmod{q}$ and hence $2^{n+1} \\mid (q - 1)/2$. For $n = 5$, this narrows prime factors of $F_5$ to $128k + 1$, by which Euler found $F_5 = 641 \\cdot 6700417$ with $641 = 5 \\cdot 128 + 1$.',
        tag: 'euler-lucas',
        chips: [{ text: '$q \\equiv 1 \\pmod{2^{n+2}}$', tone: 'gold', tag: 'euler-lucas' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt Solution · Second Supplement & Euler’s Criterion',
        summary: 'Use q ≡ 1 (mod 8) directly with the Second Supplement (2/q) = +1 instead of constructing y = 2³ᵐ − 2ᵐ.',
        steps: [
          {
            label: '1. Deduce q ≡ 1 (mod 8) from ordq(2) = 2ⁿ⁺¹ (n ≥ 2)',
            math: ['n \\ge 2 \\implies 8 \\mid 2^{n+1} = \\operatorname{ord}_q(2) \\mid (q - 1) \\implies q \\equiv 1 \\pmod{8}'],
            note: 'Step 1 already establishes $2^{n+1} \\mid (q - 1)$. Whenever $n \\ge 2$, we have $2^{n+1} \\ge 8$, so $8 \\mid (q - 1)$ and therefore $q \\equiv 1 \\pmod{8}$.',
            tag: 'alt-mod8',
          },
          {
            label: '2. Apply Second Supplement (2/q) = +1 and Euler’s Criterion',
            math: ['q \\equiv 1 \\pmod{8} \\xRightarrow{\\text{Thm 9.14(2)}} \\left(\\frac{2}{q}\\right) = +1 \\xRightarrow{\\text{Thm 9.12(1)}} 2^{(q-1)/2} \\equiv 1 \\pmod{q}'],
            note: 'By the Second Supplement to Quadratic Reciprocity, $q \\equiv 1 \\pmod{8}$ makes $2$ a quadratic residue modulo $q$, and Euler’s Criterion translates $\\left(\\frac{2}{q}\\right) = +1$ directly into $2^{(q-1)/2} \\equiv 1 \\pmod{q}$.',
            isKeyManipulation: true,
            tag: 'alt-supp2',
          },
          {
            label: '3. Order divisibility forces 2ⁿ⁺² | (q − 1)',
            math: ['\\operatorname{ord}_q(2) = 2^{n+1} \\mid \\frac{q - 1}{2} \\implies 2^{n+2} \\mid (q - 1) \\implies q \\equiv 1 \\pmod{2^{n+2}}'],
            note: 'Because $2^{(q-1)/2} \\equiv 1 \\pmod{q}$, Theorem 9.2(1) forces $\\operatorname{ord}_q(2) = 2^{n+1}$ to divide $(q - 1)/2$, upgrading the congruence immediately to $q \\equiv 1 \\pmod{2^{n+2}}$.',
            tag: 'alt-fin',
          },
        ],
      },
    ],
    takeaway:
      'Whenever an order bound on $2$ gives $q \\equiv 1 \\pmod{8}$, quadratic reciprocity upgrades the exponent condition to $2^{(q-1)/2} \\equiv 1 \\pmod{q}$, gaining an extra factor of $2$ in the divisor of $q - 1$.',
    pitfall:
      'Applying $q \\equiv 1 \\pmod{2^{n+2}}$ to $n = 0$ or $n = 1$ fails immediately: $F_0 = 3$ satisfies only $3 \\equiv 1 \\pmod{2}$ and $F_1 = 5$ satisfies only $5 \\equiv 1 \\pmod{4}$.\n\nThe condition $n \\ge 2$ is precisely what forces $8 \\mid 2^{n+1} \\mid (q - 1)$, giving $q \\equiv 1 \\pmod{8}$ and $\\left(\\frac{2}{q}\\right) = +1$.',
    relations: [
      { kind: 'requires', target: '9/thm-9.2' },
      { kind: 'motivates', target: '9/we-9.22' },
    ],
  },
  {
    id: 'we-9.22',
    chapter: 9,
    badge: 'WE 9.22',
    title: 'Prime Divisors of 2ⁿ + 1',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    page: 338,
    statement:
      'Let $n \\ge 1$ be a positive integer and write $n = 2^k m$ with $k \\ge 0$ and $m$ odd. Prove that every prime divisor $q$ of $2^n + 1$ satisfies $q \\equiv 1 \\pmod{2^{k+1}}$, and show further that if $n = p$ is an odd prime, then every prime divisor $q$ of $2^p + 1$ satisfies either $q = 3$ or $q \\equiv 1 \\pmod{2p}$.',
    hint:
      'Write $2^n + 1 = (2^m)^{2^k} + 1$ and compute the multiplicative order of $a = 2^m$ modulo $q$ for the first claim. When $n = p$ is an odd prime, track $\\operatorname{ord}_q(2)$ directly instead: which divisors of $2p$ do not divide $p$?',
    keyIdea:
      'When $n$ is not a power of $2$, write $n = 2^k m$ with $m$ odd to uncover a Fermat-type congruence $(2^m)^{2^k} \\equiv -1 \\pmod{q}$. Packing the odd factor $m$ into the base $a = 2^m$ fixes $\\operatorname{ord}_q(a) = 2^{k+1}$.\n\nFor the second part with $n = p$ an odd prime, keep the base as $2$ itself. Then $\\operatorname{ord}_q(2)$ must divide $2p$ without dividing $p$, leaving only the two options $2$ and $2p$.',
    steps: [
      {
        label: '1. Set a = 2ᵐ to rewrite 2ⁿ + 1 = a^(2ᵏ) + 1',
        math: ['n = 2^k m \\; (m \\text{ odd}),\\quad a := 2^m \\implies a^{2^k} \\equiv -1 \\pmod{q} \\;\\land\\; a^{2^{k+1}} \\equiv 1 \\pmod{q}'],
        note: 'Since $2^n + 1$ is odd, every prime divisor $q$ is odd, so $-1 \\not\\equiv 1 \\pmod{q}$. Thus $a^{2^k} \\equiv -1 \\pmod{q}$ rules out $a^{2^k} \\equiv 1 \\pmod{q}$ while squaring gives $a^{2^{k+1}} \\equiv 1 \\pmod{q}$.',
        isKeyManipulation: true,
        tag: 'pack-a',
        chips: [{ text: '$a = 2^m,\\; a^{2^k} \\equiv -1 \\pmod{q}$', tone: 'blue', tag: 'pack-a' }],
      },
      {
        label: '2. Pin down ordq(a) = 2ᵏ⁺¹ to prove q ≡ 1 (mod 2ᵏ⁺¹)',
        math: ['d := \\operatorname{ord}_q(a) \\mid 2^{k+1},\\; d \\nmid 2^k \\implies d = 2^{k+1} \\mid (q - 1) \\implies q \\equiv 1 \\pmod{2^{k+1}}'],
        note: 'Every proper divisor of $2^{k+1}$ divides $2^k$, so the conditions $d \\mid 2^{k+1}$ and $d \\nmid 2^k$ force $d = 2^{k+1}$, and Theorem 9.2(1) gives $2^{k+1} \\mid (q - 1)$. When $m = 1$ and $k \\ge 2$, WE 9.21 sharpens this to $2^{k+2} \\mid (q - 1)$.',
        tag: 'general-2k',
        chips: [{ text: '$q \\equiv 1 \\pmod{2^{k+1}}$', tone: 'green', tag: 'general-2k' }],
      },
      {
        label: '3. Odd prime n = p: restrict ordq(2) to {2, 2p}',
        math: ['2^p \\equiv -1 \\pmod{q} \\implies e := \\operatorname{ord}_q(2) \\mid 2p,\\; e \\nmid p \\implies e \\in \\{2, 2p\\}'],
        note: 'If $e = 2$, then $q \\mid (2^2 - 1) = 3$, forcing $q = 3$ (which indeed divides $2^p + 1$ for every odd $p$). If $e = 2p$, then Theorem 9.2(1) forces $2p \\mid (q - 1)$, i.e., $q \\equiv 1 \\pmod{2p}$.',
        isKeyManipulation: true,
        tag: 'odd-p-case',
        chips: [{ text: '$q = 3$ or $q \\equiv 1 \\pmod{2p}$', tone: 'gold', tag: 'odd-p-case' }],
      },
    ],
    takeaway:
      'For prime divisors of $b^n + 1$, absorbing the odd part of $n = 2^k m$ into the base $a = b^m$ isolates the pure $2$-power order $2^{k+1}$, whereas testing the raw base $b$ when $n = p$ is prime restricts $\\operatorname{ord}_q(b)$ to $\\{2, 2p\\}$.',
    pitfall:
      'Overlooking the prime $q = 3$ when $n = p$ is an odd prime misses a guaranteed divisor: $2^p + 1 \\equiv (-1)^p + 1 = 0 \\pmod{3}$ holds for every odd $p$, corresponding to order $2$.\n\nExtending $q \\equiv 1 \\pmod{2n}$ to composite odd $n$ also fails: $2^{15} + 1 = 3^2 \\cdot 11 \\cdot 331$ is divisible by $11 \\not\\equiv 1 \\pmod{30}$ because $\\operatorname{ord}_{11}(2) = 10$ is a proper divisor of $30$.',
    relations: [
      { kind: 'requires', target: '9/thm-9.2' },
      { kind: 'motivates', target: '9/l3.1' },
    ],
  },
  {
    id: 'we-9.23',
    chapter: 9,
    badge: 'WE 9.23',
    title: 'Odd Prime Divisors of n² + 1 and Infinitely Many Primes ≡ 1 (mod 4)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    page: 338,
    statement:
      'Prove that every odd prime divisor $p$ of $n^2 + 1$ ($n \\in \\mathbb{Z}$) satisfies $p \\equiv 1 \\pmod{4}$, and deduce that there are infinitely many primes congruent to $1 \\pmod{4}$.',
    hint:
      'From $n^2 \\equiv -1 \\pmod{p}$, apply the First Supplement (Theorem 9.14) to pin $p \\bmod 4$. To prove infinitude in Euclid’s style, build $N = (2p_1 \\cdots p_k)^2 + 1$ so $N$ stays odd and coprime to every $p_i$.',
    keyIdea:
      'Any odd prime $p \\mid (n^2 + 1)$ satisfies $n^2 \\equiv -1 \\pmod{p}$, which is the exact condition $\\left(\\frac{-1}{p}\\right) = +1$ characterizing $p \\equiv 1 \\pmod{4}$.\n\nBecause every odd prime factor of a square plus $1$ lands in that class, Euclid’s argument adapts via $N = (2p_1 p_2 \\cdots p_k)^2 + 1$. The factor of $2$ keeps $N$ odd, and adding $1$ rules out every listed prime.',
    steps: [
      {
        label: '1. Classify odd prime factors of n² + 1 via (−1/p) = +1',
        math: ['p \\mid (n^2 + 1) \\; (p \\text{ odd}) \\implies n^2 \\equiv -1 \\pmod{p} \\implies \\left(\\frac{-1}{p}\\right) = +1 \\xRightarrow{\\text{Thm 9.14(1)}} p \\equiv 1 \\pmod{4}'],
        note: 'Because $p$ is odd and $n^2 \\equiv -1 \\pmod{p}$, $-1$ is a quadratic residue modulo $p$, so the First Supplement forces $p \\equiv 1 \\pmod{4}$. Equivalently, $n^2 \\equiv -1$ and $n^4 \\equiv 1 \\pmod{p}$ force $\\operatorname{ord}_p(n) = 4 \\mid (p - 1)$.',
        isKeyManipulation: true,
        tag: 'quad-lock4',
        chips: [{ text: '$p \\mid (n^2 + 1) \\implies p \\equiv 1 \\pmod{4}$', tone: 'blue', tag: 'quad-lock4' }],
      },
      {
        label: '2. Construct Euclid-style odd integer N = (2p₁⋯pₖ)² + 1',
        math: ['\\text{Assume finite list } p_1, \\dots, p_k \\equiv 1 \\pmod{4} \\; (k \\ge 1): \\qquad N := (2p_1 p_2 \\cdots p_k)^2 + 1 > 1'],
        note: 'The list is nonempty since $5 \\equiv 1 \\pmod{4}$. Including the factor $2$ ensures that $N$ is odd (ruling out the prime divisor $2$), while adding $1$ gives $N \\equiv 1 \\pmod{p_i}$, so none of $p_1, \\dots, p_k$ can divide $N$.',
        tag: 'euclid-n4',
        chips: [{ text: '$N = (2p_1 \\cdots p_k)^2 + 1$ is odd', tone: 'green', tag: 'euclid-n4' }],
      },
      {
        label: '3. Extract a fresh prime q ≡ 1 (mod 4) to reach contradiction',
        math: ['q \\mid N \\implies q \\equiv 1 \\pmod{4}, \\qquad N \\equiv 1 \\pmod{p_i} \\implies q \\notin \\{p_1, \\dots, p_k\\} \\; (\\bot)'],
        note: 'Since $N > 1$ is odd, it has an odd prime divisor $q$. By Step 1, $q \\mid N$ forces $q \\equiv 1 \\pmod{4}$, while $N \\equiv 1 \\pmod{p_i}$ shows $q \\notin \\{p_1, \\dots, p_k\\}$, contradicting the assumption that the list was complete.',
        tag: 'contra-1mod4',
        chips: [{ text: 'Infinitely many $p \\equiv 1 \\pmod{4}$', tone: 'gold', tag: 'contra-1mod4' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Pure Multiplicative Order Proof (Without Legendre Symbols)",
        summary: "Read off $\\operatorname{ord}_p(n) = 4$ straight from $n^2 \\equiv -1 \\pmod{p}$ and apply Theorem 9.2 to get $4 \\mid (p - 1)$ without ever introducing quadratic residues.",
        steps: [
          {
            label: "1. Lock ordₚ(n) = 4 directly from n² ≡ −1 (mod p)",
            math: [
              "p \\mid (n^2 + 1) \\; (p \\text{ odd}) \\implies n^2 \\equiv -1 \\not\\equiv 1 \\pmod{p}, \\qquad n^4 \\equiv (-1)^2 = 1 \\pmod{p}"
            ],
            note: "Because $p$ is odd, $-1 \\not\\equiv 1 \\pmod{p}$, so $n^2 \\not\\equiv 1 \\pmod{p}$ while $n^4 \\equiv 1 \\pmod{p}$. Thus $\\operatorname{ord}_p(n)$ divides $4$ without dividing $2$, pinning $\\operatorname{ord}_p(n) = 4$.",
            isKeyManipulation: true,
            tag: "we-9.23-alt-1",
            chips: [
              {
                text: "$\\operatorname{ord}_p(n) = 4$",
                tone: "blue",
                tag: "we-9.23-alt-1"
              }
            ]
          },
          {
            label: "2. Invoke order divisibility to force p ≡ 1 (mod 4)",
            math: [
              "4 = \\operatorname{ord}_p(n) \\mid (p - 1) \\implies p \\equiv 1 \\pmod{4}"
            ],
            note: "By Theorem 9.2 and Fermat’s Little Theorem, $\\operatorname{ord}_p(n) \\mid (p - 1)$, giving $p \\equiv 1 \\pmod{4}$ immediately without referencing Euler’s Criterion or the First Supplement.",
            tag: "we-9.23-alt-2",
            chips: [
              {
                text: "$4 \\mid (p - 1)$",
                tone: "gold",
                tag: "we-9.23-alt-2"
              }
            ]
          },
          {
            label: "3. Finish Euclid’s infinitude argument via N = (2p₁ ⋯ pₖ)² + 1",
            math: [
              "q \\mid N = (2p_1 \\cdots p_k)^2 + 1 \\implies q \\text{ odd},\\; q \\notin \\{p_1, \\dots, p_k\\},\\; q \\equiv 1 \\pmod{4}"
            ],
            note: "This order proof scales directly to $n^{2^m} + 1$ (WE 9.24 and L3.2) where Legendre symbols no longer suffice, because $\\operatorname{ord}_p(n) = 2^{m+1}$ works identically for every $m \\ge 1$.",
            tag: "we-9.23-alt-3",
            chips: [
              {
                text: "Generalizes to $2^{m+1}$",
                tone: "green",
                tag: "we-9.23-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Whereas the linear expression $4P - 1$ suffices to produce primes congruent to $3 \\pmod{4}$ (Thm 2.10), forcing primes into $1 \\pmod{4}$ requires a quadratic polynomial: $(2P)^2 + 1$ guarantees that every prime factor makes $-1$ a quadratic residue.',
    pitfall:
      'Omitting the factor of $2$ in Euclid’s construction via $N = (p_1 p_2 \\cdots p_k)^2 + 1$ makes $N \\equiv 2 \\pmod{4}$ because every $p_i \\equiv 1 \\pmod{4}$ is odd.\n\nThat lets the even prime $q = 2 \\not\\equiv 1 \\pmod{4}$ enter as a divisor; placing $2$ inside the square keeps $N$ odd, or you must divide out the single factor of $2$ first.',
    relations: [
      { kind: 'requires', target: '9/thm-9.14' },
      { kind: 'motivates', target: '9/we-9.24' },
    ],
  },
  {
    id: 'we-9.24',
    chapter: 9,
    badge: 'WE 9.24',
    title: 'Infinitely Many Primes Congruent to 1 (mod 8)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    page: 339,
    statement:
      'Prove that every odd prime divisor $p$ of $n^4 + 1$ satisfies $p \\equiv 1 \\pmod{8}$, and deduce that there are infinitely many primes congruent to $1 \\pmod{8}$.',
    hint:
      'For any odd prime $p \\mid (n^4 + 1)$, rewrite $n^4 \\equiv -1 \\pmod{p}$ and determine $\\operatorname{ord}_p(n)$ using Theorem 9.2. Then adapt Euclid’s construction by evaluating $(2p_1 \\cdots p_k)^4 + 1$.',
    keyIdea:
      'To force prime divisors into $1 \\pmod{8}$ instead of $1 \\pmod{4}$, replace $n^2 + 1$ by $n^4 + 1 = \\Phi_8(n)$. Any odd prime $p \\mid (n^4 + 1)$ satisfies $n^4 \\equiv -1 \\pmod{p}$, which pins down $\\operatorname{ord}_p(n) = 8 \\mid (p - 1)$, and evaluating at $2p_1 \\cdots p_k$ then completes the Euclid-style proof.',
    steps: [
      {
        label: '1. Pin down ordp(n) = 8 for every odd prime p | (n⁴ + 1)',
        math: ['n^4 \\equiv -1 \\pmod{p} \\implies n^8 \\equiv 1 \\pmod{p}; \\qquad d := \\operatorname{ord}_p(n) \\mid 8,\\; d \\nmid 4 \\implies d = 8'],
        note: 'Since $p$ is odd, $-1 \\not\\equiv 1 \\pmod{p}$, so $d = 8$ is the unique divisor of $8$ not dividing $4$, giving $8 \\mid (p - 1)$ by Theorem 9.2(1). This also follows directly from $n^4 + 1 = \\Phi_8(n)$ via Theorem 9.4(2).',
        isKeyManipulation: true,
        tag: 'ord-8',
        chips: [{ text: '$\\operatorname{ord}_p(n) = 8 \\implies p \\equiv 1 \\pmod{8}$', tone: 'blue', tag: 'ord-8' }],
      },
      {
        label: '2. Build odd Euclid integer N = (2p₁⋯pₖ)⁴ + 1',
        math: ['\\text{Assume finite list } p_1, \\dots, p_k \\equiv 1 \\pmod{8} \\; (k \\ge 1): \\qquad N := (2p_1 p_2 \\cdots p_k)^4 + 1 > 1'],
        note: 'The list is nonempty since $17 \\equiv 1 \\pmod{8}$. Setting $N = (2p_1 \\cdots p_k)^4 + 1$ ensures $N > 1$ is odd and coprime to every $p_i$, so any prime divisor $q \\mid N$ is odd and satisfies $(2p_1 \\cdots p_k)^4 \\equiv -1 \\pmod{q}$.',
        tag: 'build-n8',
        chips: [{ text: '$N = \\Phi_8(2p_1 \\cdots p_k)$', tone: 'green', tag: 'build-n8' }],
      },
      {
        label: '3. New prime factor q ≡ 1 (mod 8) contradicts finiteness',
        math: ['q \\mid N \\implies q \\equiv 1 \\pmod{8}, \\qquad N \\equiv 1 \\pmod{p_i} \\implies q \\notin \\{p_1, \\dots, p_k\\} \\; (\\bot)'],
        note: 'By Step 1, $q \\mid N$ forces $q \\equiv 1 \\pmod{8}$, while $N \\equiv 1 \\pmod{p_i}$ prevents $q$ from matching any $p_i$. Every finite list therefore misses a prime congruent to $1 \\pmod{8}$, so there are infinitely many.',
        tag: 'inf-1mod8',
        chips: [{ text: 'Infinitely many $p \\equiv 1 \\pmod{8}$', tone: 'gold', tag: 'inf-1mod8' }],
      },
    ],
    takeaway:
      'Evaluating a cyclotomic polynomial at $mP$ (here $\\Phi_8(2p_1 \\cdots p_k)$) excludes $2$ and every listed prime while forcing $\\operatorname{ord}_q(2p_1 \\cdots p_k) = m$, yielding an elementary proof of Dirichlet’s theorem for $p \\equiv 1 \\pmod{m}$.',
    pitfall:
      'Replacing $n^4 + 1 = \\Phi_8(n)$ with a quadratic such as $n^2 - 2$ or $n^2 + 2$ fails to isolate $p \\equiv 1 \\pmod{8}$.\n\nOdd prime divisors of $n^2 - 2$ satisfy $\\left(\\frac{2}{p}\\right) = +1$, which also admits $p \\equiv 7 \\pmod{8}$ (as in $3^2 - 2 = 7$), while $n^2 + 2$ admits $p \\equiv 3 \\pmod{8}$; pinning $1 \\pmod{8}$ requires exact order $8$ via $n^4 + 1$.',
    relations: [
      { kind: 'requires', target: '9/thm-9.2' },
    ],
  },
  {
    id: 'we-9.25',
    chapter: 9,
    badge: 'WE 9.25',
    title: 'Testing and Explicitly Solving x² ≡ 29 (mod 53)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    page: 340,
    statement:
      'Determine whether $x^2 \\equiv 29 \\pmod{53}$ is solvable, and if so, find all solutions modulo $53$.',
    hint:
      'Evaluate $\\left(\\frac{29}{53}\\right)$ via Quadratic Reciprocity first. Because $53 \\equiv 5 \\pmod{8}$, inspect $29^{13} \\pmod{53}$: if it equals $-1$, multiply by $2^{26} \\equiv -1 \\pmod{53}$ to obtain an even exponent whose square root is immediate.',
    keyIdea:
      'Before hunting for a square root of $29$ modulo $53$, use Quadratic Reciprocity to confirm solvability in one line. Once $\\left(\\frac{29}{53}\\right) = +1$, note that $53 \\equiv 5 \\pmod{8}$, so Euler’s Criterion gives $29^{26} \\equiv 1$ and hence $29^{13} \\equiv \\pm 1 \\pmod{53}$.\n\nWhen $29^{13} \\equiv -1$, multiplying by the quadratic non-residue $2^{26} \\equiv -1$ restores $+1$ and raises the exponent of $29$ to an even number, letting us extract a square root directly.',
    steps: [
      {
        label: '1. Test solvability via Quadratic Reciprocity and Second Supplement',
        math: ['\\left(\\frac{29}{53}\\right) = \\left(\\frac{53}{29}\\right) = \\left(\\frac{24}{29}\\right) = \\left(\\frac{2^2}{29}\\right)\\left(\\frac{2}{29}\\right)\\left(\\frac{3}{29}\\right) = 1 \\cdot (-1) \\cdot \\left(\\frac{29}{3}\\right) = -\\left(\\frac{2}{3}\\right) = +1'],
        note: 'Because $29 \\equiv 53 \\equiv 1 \\pmod{4}$, the first reciprocity flip preserves the sign, and $29 \\equiv 5 \\pmod{8}$ gives $\\left(\\frac{2}{29}\\right) = -1$. Thus $\\left(\\frac{29}{53}\\right) = +1$, so $x^2 \\equiv 29 \\pmod{53}$ has two incongruent solutions.',
        isKeyManipulation: true,
        tag: 'qr-test53',
        chips: [{ text: '$\\left(\\frac{29}{53}\\right) = +1$', tone: 'blue', tag: 'qr-test53' }],
      },
      {
        label: '2. Compute 29¹³ ≡ −1 (mod 53) and cancel its sign with 2²⁶ ≡ −1',
        math: [
          '29^2 \\equiv (-24)^2 = 576 \\equiv -7 \\pmod{53} \\implies 29^{13} \\equiv (-24)(-7)^6 \\equiv (-24)(-4)^3 \\equiv (-24)(-11) = 264 \\equiv -1 \\pmod{53}',
          '53 \\equiv 5 \\pmod{8} \\implies 2^{26} \\equiv \\left(\\frac{2}{53}\\right) = -1 \\implies 29 \\equiv 29 \\cdot 2^{26} \\cdot 29^{13} = \\big(2^{13} \\cdot 29^7\\big)^2 \\pmod{53}',
        ],
        note: 'Since $29^{13} \\equiv -1$ and $2^{26} \\equiv -1 \\pmod{53}$, their product is $1 \\pmod{53}$. Multiplying $29$ by $2^{26} \\cdot 29^{13}$ turns the odd exponent $1$ of $29$ into the even exponent $14$, exposing an explicit square root.',
        isKeyManipulation: true,
        tag: 'cancel-sign',
        chips: [{ text: '$x_0 \\equiv 2^{13} \\cdot 29^7 \\pmod{53}$', tone: 'green', tag: 'cancel-sign' }],
      },
      {
        label: '3. Evaluate x₀ ≡ 33 (mod 53) and verify both solutions',
        math: ['2^{13} \\equiv 30,\\; 29^7 \\equiv 17 \\pmod{53} \\implies x_0 \\equiv 30 \\cdot 17 = 510 \\equiv 33 \\pmod{53} \\implies x \\equiv 20, 33 \\pmod{53}'],
        note: 'Evaluating by repeated squaring gives $2^{13} \\equiv 30$ and $29^7 \\equiv 17 \\pmod{53}$, hence $x_0 \\equiv 33$ and $-x_0 \\equiv 20 \\pmod{53}$. Direct verification confirms $33^2 = 1089 = 20 \\cdot 53 + 29$ and $20^2 = 400 = 7 \\cdot 53 + 29$.',
        tag: 'roots-20-33',
        chips: [{ text: '$x \\equiv 20, 33 \\pmod{53}$', tone: 'gold', tag: 'roots-20-33' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Explicit √(−1) Mod 53 from 53 = 7² + 2² (Avoiding 2¹³ Calculation)",
        summary: "Use $53 = 7^2 + 2^2$ to read off $i \\equiv 7 \\cdot 2^{-1} \\equiv 30 \\pmod{53}$ satisfying $i^2 \\equiv -1$, then take $x_0 \\equiv 30 \\cdot 29^7 \\equiv 33 \\pmod{53}$ directly.",
        steps: [
          {
            label: "1. Read off a square root of −1 modulo 53 from 53 = 7² + 2²",
            math: [
              "53 = 7^2 + 2^2 \\implies 7^2 \\equiv -2^2 \\pmod{53} \\implies (7 \\cdot 2^{-1})^2 \\equiv -1 \\pmod{53}",
              "2^{-1} \\equiv 27 \\pmod{53} \\implies i_0 := 7 \\cdot 27 = 189 \\equiv 30 \\pmod{53} \\quad (30^2 = 900 \\equiv -1)"
            ],
            note: "Because $53 \\equiv 1 \\pmod{4}$, writing $53 = 7^2 + 2^2$ gives a square root of $-1$ modulo $53$ immediately without searching for a quadratic non-residue or evaluating $2^{13} \\bmod 53$.",
            isKeyManipulation: true,
            tag: "we-9.25-alt-1",
            chips: [
              {
                text: "$30^2 \\equiv -1 \\pmod{53}$",
                tone: "blue",
                tag: "we-9.25-alt-1"
              }
            ]
          },
          {
            label: "2. Compute 29⁷ mod 53 and check 29¹³ ≡ −1",
            math: [
              "29^2 = 841 \\equiv -7,\\quad 29^4 \\equiv 49 \\equiv -4,\\quad 29^6 \\equiv 28,\\quad 29^7 \\equiv 28 \\cdot 29 = 812 \\equiv 17 \\pmod{53}"
            ],
            note: "Since $29^{13} = (29^7)(29^6) \\equiv 17 \\cdot 28 = 476 = 9 \\cdot 53 - 1 \\equiv -1 \\pmod{53}$, multiplying $29^{14} \\equiv -29$ by $i_0^2 = 30^2 \\equiv -1$ cancels the negative sign.",
            tag: "we-9.25-alt-2",
            chips: [
              {
                text: "$29^7 \\equiv 17 \\pmod{53}$",
                tone: "gold",
                tag: "we-9.25-alt-2"
              }
            ]
          },
          {
            label: "3. Multiply by i₀ = 30 to obtain x₀ ≡ 33 (mod 53)",
            math: [
              "(30 \\cdot 29^7)^2 \\equiv (-1)(29^{13} \\cdot 29) \\equiv (-1)(-1)29 = 29 \\pmod{53}",
              "x_0 \\equiv 30 \\cdot 17 = 510 \\equiv 33 \\pmod{53} \\implies x \\equiv 33, 20 \\pmod{53}"
            ],
            note: "Whenever $p = a^2 + b^2$ is easy to spot for $p \\equiv 5 \\pmod{8}$, $i_0 \\equiv ab^{-1} \\pmod{p}$ gives a fast one-line square root $x_0 \\equiv i_0 \\cdot a^{(p+3)/8}$ whenever $a^{(p-1)/4} \\equiv -1$.",
            tag: "we-9.25-alt-3",
            chips: [
              {
                text: "$x \\equiv 33, 20 \\pmod{53}$",
                tone: "green",
                tag: "we-9.25-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'For any prime $p \\equiv 5 \\pmod{8}$ and quadratic residue $a$, check $a^{(p-1)/4} \\pmod{p}$: if it equals $+1$, then $x \\equiv a^{(p+3)/8}$ is a square root; if it equals $-1$, multiplying by $2^{(p-1)/2} \\equiv -1$ gives the explicit root $x \\equiv 2^{(p-1)/4} a^{(p+3)/8} \\pmod{p}$.',
    pitfall:
      'Applying the $p \\equiv 3 \\pmod{4}$ formula $x \\equiv a^{(p+1)/4} \\pmod{p}$ when $p \\equiv 5 \\pmod{8}$ fails immediately because $(53 + 1)/4$ is not an integer. Remember as well to report both roots, $33$ and $53 - 33 = 20$.\n\nFor $p \\equiv 5 \\pmod{8}$, evaluate $a^{(p-1)/4} \\pmod{p}$ first: $a^{(p+3)/8}$ works only when that check gives $+1$, whereas $-1$ requires multiplying by $2^{(p-1)/4}$.',
    relations: [
      { kind: 'requires', target: '9/thm-9.12' },
      { kind: 'requires', target: '9/thm-9.14' },
      { kind: 'requires', target: '9/thm-9.15' },
      { kind: 'appliesTo', target: '9/l1.3' },
    ],
  },
  {
    id: 'we-9.26',
    chapter: 9,
    badge: 'WE 9.26',
    title: 'Character-Sum Point Counting for x² + y² ≡ c (mod p) in 𝔽ₚ²',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    page: 341,
    statement:
      'Let $p$ be an odd prime and $c \\in \\mathbb{F}_p$. Using Legendre character sums, compute the exact number $N_p(c)$ of solutions $(x, y) \\in \\mathbb{F}_p^2$ to $x^2 + y^2 \\equiv c \\pmod{p}$ for both $c \\equiv 0$ and $c \\not\\equiv 0 \\pmod{p}$, and deduce that every residue modulo $p$ is a sum of two squares in $\\mathbb{F}_p$.',
    hint:
      'Separate $c \\equiv 0$ from $c \\not\\equiv 0 \\pmod{p}$, and write the number of solutions for a fixed $a = x^2$ as $(1 + (\\frac{a}{p}))(1 + (\\frac{c - a}{p}))$. Expand over $a \\in \\mathbb{F}_p$, drop the vanishing linear sums, and substitute $b = a^{-1}$ in the product sum.',
    keyIdea:
      'Pairing squares $x^2$ and $y^2$ directly is awkward because quadratic residues sit irregularly inside $\\mathbb{F}_p$. Instead, count roots of $x^2 \\equiv a$ and $y^2 \\equiv c - a$ algebraically using the indicator $1 + \\left(\\frac{u}{p}\\right)$.\n\nBoth linear Legendre sums vanish by Theorem 9.12(2), leaving only the quadratic sum $\\sum_a \\left(\\frac{a(c - a)}{p}\\right)$. Factoring out $a^2$ and setting $b = a^{-1}$ evaluates it cleanly.',
    steps: [
      {
        label: '1. Expand indicator sum and cancel both linear Legendre sums',
        math: ['N_p(c) = \\sum_{a \\in \\mathbb{F}_p} \\left(1 + \\left(\\frac{a}{p}\\right)\\right)\\left(1 + \\left(\\frac{c - a}{p}\\right)\\right) = p + \\sum_{a \\in \\mathbb{F}_p} \\left(\\frac{a(c - a)}{p}\\right)'],
        note: 'Because $\\mathbb{F}_p^\\times$ contains $\\frac{p-1}{2}$ quadratic residues and $\\frac{p-1}{2}$ non-residues while $\\left(\\frac{0}{p}\\right) = 0$, both linear sums $\\sum_{a} \\left(\\frac{a}{p}\\right)$ and $\\sum_{a} \\left(\\frac{c - a}{p}\\right)$ vanish.',
        isKeyManipulation: true,
        tag: 'expand-ind',
        chips: [{ text: '$N_p(c) = p + \\sum \\left(\\frac{a(c-a)}{p}\\right)$', tone: 'blue', tag: 'expand-ind' }],
      },
      {
        label: '2. Evaluate case c ≡ 0 (mod p): Nₚ(0) = p + (p − 1)(−1/p)',
        math: ['c \\equiv 0:\\quad \\sum_{a \\in \\mathbb{F}_p^\\times} \\left(\\frac{-a^2}{p}\\right) = (p - 1)\\left(\\frac{-1}{p}\\right) \\implies N_p(0) = \\begin{cases} 2p - 1 & p \\equiv 1 \\pmod{4}, \\\\ 1 & p \\equiv 3 \\pmod{4} \\end{cases}'],
        note: 'For $a = 0$ the summand vanishes; for every $a \\in \\mathbb{F}_p^\\times$, multiplicativity gives $\\left(\\frac{-a^2}{p}\\right) = \\left(\\frac{-1}{p}\\right)$, summing to $(p - 1)\\left(\\frac{-1}{p}\\right)$.',
        tag: 'case-c0',
        chips: [{ text: '$N_p(0) = p + (p - 1)\\left(\\frac{-1}{p}\\right)$', tone: 'green', tag: 'case-c0' }],
      },
      {
        label: '3. Case c ≢ 0: pull out a² via b = a⁻¹ to get Nₚ(c) = p − (−1/p)',
        math: [
          '\\left(\\frac{a(c - a)}{p}\\right) = \\left(\\frac{a^2(cb - 1)}{p}\\right) = \\left(\\frac{cb - 1}{p}\\right) \\qquad (b = a^{-1} \\in \\mathbb{F}_p^\\times)',
          '\\sum_{u \\in \\mathbb{F}_p \\setminus \\{-1\\}} \\left(\\frac{u}{p}\\right) = -\\left(\\frac{-1}{p}\\right) \\implies N_p(c) = p - \\left(\\frac{-1}{p}\\right) \\ge p - 1 \\ge 2 > 0',
        ],
        note: 'As $a$ runs over $\\mathbb{F}_p^\\times$, $u := ca^{-1} - 1$ takes every value in $\\mathbb{F}_p$ except $-1$. Subtracting that single missing term from $\\sum_{u \\in \\mathbb{F}_p} \\left(\\frac{u}{p}\\right) = 0$ yields $N_p(c) = p - \\left(\\frac{-1}{p}\\right) \\ge 2$, proving that every residue in $\\mathbb{F}_p$ is a sum of two squares.',
        isKeyManipulation: true,
        tag: 'case-c-nonzero',
        chips: [{ text: '$N_p(c) = p - \\left(\\frac{-1}{p}\\right) \\ge 2$', tone: 'gold', tag: 'case-c-nonzero' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt (c ≢ 0): Rational Stereographic Parametrization of the Circle in 𝔽ₚ²",
        summary: "Pick one point $(x_0, y_0)$ on $x^2 + y^2 \\equiv c \\pmod{p}$ via Pigeonhole, then sweep lines of slope $t \\in \\mathbb{F}_p \\cup \\{\\infty\\}$ to count all points geometrically without character sums.",
        steps: [
          {
            label: "1. Find a base point (x₀, y₀) on the circle by Pigeonhole",
            math: [
              "|\\{x^2 : x \\in \\mathbb{F}_p\\}| = \\frac{p + 1}{2}, \\qquad |\\{c - y^2 : y \\in \\mathbb{F}_p\\}| = \\frac{p + 1}{2}",
              "\\frac{p + 1}{2} + \\frac{p + 1}{2} = p + 1 > p \\implies \\exists\\, (x_0, y_0) \\in \\mathbb{F}_p^2:\\; x_0^2 + y_0^2 \\equiv c \\pmod{p}"
            ],
            note: "Both sets have size $(p + 1)/2$ inside the $p$-element field $\\mathbb{F}_p$, so Pigeonhole forces them to overlap at some point $(x_0, y_0)$ on the circle (already proving every $c$ is a sum of two squares in $\\mathbb{F}_p$).",
            tag: "we-9.26-alt-1",
            chips: [
              {
                text: "Pigeonhole yields base $(x_0, y_0)$",
                tone: "blue",
                tag: "we-9.26-alt-1"
              }
            ]
          },
          {
            label: "2. Intersect every line y − y₀ = t(x − x₀) with the circle",
            math: [
              "(1 + t^2)(x - x_0) \\equiv -2(x_0 + t y_0) \\pmod{p}"
            ],
            note: "Substituting $y = y_0 + t(x - x_0)$ into $x^2 + y^2 \\equiv x_0^2 + y_0^2 \\pmod{p}$ and factoring out $x - x_0$ gives a linear equation for the second intersection point $(x, y)$. Whenever $1 + t^2 \\not\\equiv 0 \\pmod{p}$, each slope $t \\in \\mathbb{F}_p$ produces a unique circle point (the tangent slope recovers $(x_0, y_0)$, and the vertical slope $t = \\infty$ gives $(x_0, -y_0)$).",
            isKeyManipulation: true,
            tag: "we-9.26-alt-2",
            chips: [
              {
                text: "Bijection with $1 + t^2 \\not\\equiv 0$",
                tone: "violet",
                tag: "we-9.26-alt-2"
              }
            ]
          },
          {
            label: "3. Subtract the forbidden asymptotic slopes t² ≡ −1 (mod p)",
            math: [
              "\\#\\{t \\in \\mathbb{F}_p : t^2 \\equiv -1\\} = 1 + \\left(\\frac{-1}{p}\\right) \\implies N_p(c) = (p + 1) - \\left(1 + \\left(\\frac{-1}{p}\\right)\\right) = p - \\left(\\frac{-1}{p}\\right)"
            ],
            note: "Out of the $p + 1$ slopes in $\\mathbb{F}_p \\cup \\{\\infty\\}$, the only ones yielding no second finite point satisfy $1 + t^2 \\equiv 0 \\pmod{p}$ (where $x_0 + ty_0 \\not\\equiv 0$ because $c \\neq 0$). Subtracting those $1 + (-1/p)$ slopes leaves $p - (-1/p)$ points.",
            tag: "we-9.26-alt-3",
            chips: [
              {
                text: "$N_p(c) = p - (-1/p)$",
                tone: "green",
                tag: "we-9.26-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Factoring $a^2$ out of $\\left(\\frac{a(c - a)}{p}\\right) = \\left(\\frac{ca^{-1} - 1}{p}\\right)$ converts a quadratic character sum into a complete sum missing one residue, a standard technique for counting points on quadratic curves over $\\mathbb{F}_p$.',
    pitfall:
      'Do not apply the substitution $u = c a^{-1} - 1$ before separating $a = 0$ and the degenerate case $c \\equiv 0 \\pmod{p}$.\n\nWhen $p \\mid c$, the expression $c a^{-1} - 1$ collapses constantly to $-1$ instead of sweeping $\\mathbb{F}_p \\setminus \\{-1\\}$. As a result, $N_p(0) = p + (p - 1)\\left(\\frac{-1}{p}\\right)$ differs sharply from the nonzero formula $N_p(c) = p - \\left(\\frac{-1}{p}\\right)$.',
    relations: [
      { kind: 'requires', target: '9/def-9.11' },
      { kind: 'requires', target: '9/thm-9.12' },
      { kind: 'appliesTo', target: '9/l3.4' },
    ],
  },
  {
    id: 'we-9.27',
    chapter: 9,
    badge: 'WE 9.27',
    title: "Unifying Orders, Euler's Criterion, and Reciprocity: 3 as a Primitive Root of Fermat Primes",
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    page: 342,
    statement:
      'Let $F_n = 2^{2^n} + 1$ ($n \\ge 1$) be a Fermat prime (for example $F_1 = 5, F_2 = 17, F_3 = 257, F_4 = 65537$). Prove that $3$ is a primitive root modulo $F_n$.',
    hint:
      'Observe that $\\varphi(F_n) = 2^{2^n}$ has $2$ as its only prime divisor. What single Legendre-symbol check (via Euler’s Criterion) therefore certifies that $3$ has full order $2^{2^n}$ modulo $F_n$, and what is $F_n \\bmod 12$ for $n \\ge 1$?',
    keyIdea:
      'Proving that a fixed small integer is a primitive root for an entire infinite family of primes is unusual, so look at $\\varphi(F_n) = F_n - 1 = 2^{2^n}$.\n\nBecause $2$ is the only prime dividing $2^{2^n}$, the primitive-root test collapses to a single half-power check $3^{(F_n - 1)/2} \\not\\equiv 1 \\pmod{F_n}$. Euler’s Criterion identifies that condition with $\\left(\\frac{3}{F_n}\\right) = -1$.',
    steps: [
      {
        label: '1. Pure power-of-2 totient reduces generator test to (3/Fₙ) = −1',
        math: ['\\varphi(F_n) = 2^{2^n} \\implies \\Big(\\operatorname{ord}_{F_n}(3) = 2^{2^n} \\iff 3^{(F_n - 1)/2} \\not\\equiv 1 \\pmod{F_n} \\iff \\left(\\frac{3}{F_n}\\right) = -1\\Big)'],
        note: 'Since $2$ is the sole prime divisor of $\\varphi(F_n) = 2^{2^n}$, every proper divisor of $\\varphi(F_n)$ divides $(F_n - 1)/2$. By Theorem 9.2(1) and Euler’s Criterion in Theorem 9.12(1), $3$ has maximal order precisely when $\\left(\\frac{3}{F_n}\\right) = -1$.',
        isKeyManipulation: true,
        tag: 'fermat-qnr',
        chips: [{ text: 'Primitive root $\\iff \\left(\\frac{3}{F_n}\\right) = -1$', tone: 'blue', tag: 'fermat-qnr' }],
      },
      {
        label: '2. Compute Fₙ mod 3 and Fₙ mod 4 for n ≥ 1',
        math: ['n \\ge 1 \\implies 2^n \\ge 2 \\text{ even} \\implies F_n = 4^{2^{n-1}} + 1 \\equiv 1 + 1 = 2 \\pmod{3}, \\qquad F_n = 2^{2^n} + 1 \\equiv 1 \\pmod{4}'],
        note: 'For every $n \\ge 1$, the exponent $2^n$ is even and at least $2$, so $4 \\mid 2^{2^n}$ gives $F_n \\equiv 1 \\pmod{4}$ (ensuring no sign change under Quadratic Reciprocity) while $4^{2^{n-1}} \\equiv 1 \\pmod{3}$ gives $F_n \\equiv 2 \\pmod{3}$.',
        tag: 'fn-mod34',
        chips: [{ text: '$F_n \\equiv 2 \\pmod{3},\\; 1 \\pmod{4}$', tone: 'green', tag: 'fn-mod34' }],
      },
      {
        label: '3. Flip (3/Fₙ) via Quadratic Reciprocity to conclude ord = φ(Fₙ)',
        math: ['\\left(\\frac{3}{F_n}\\right) = \\left(\\frac{F_n}{3}\\right) = \\left(\\frac{2}{3}\\right) = -1 \\implies 3^{(F_n - 1)/2} \\equiv -1 \\pmod{F_n} \\implies \\operatorname{ord}_{F_n}(3) = 2^{2^n} = \\varphi(F_n)'],
        note: 'Quadratic Reciprocity evaluates $\\left(\\frac{3}{F_n}\\right) = \\left(\\frac{2}{3}\\right) = -1$, so $3^{(F_n - 1)/2} \\equiv -1 \\not\\equiv 1 \\pmod{F_n}$. Because every proper divisor of $2^{2^n}$ divides $2^{2^n - 1}$, this forces $\\operatorname{ord}_{F_n}(3) = \\varphi(F_n)$.',
        isKeyManipulation: true,
        tag: 'qr-flip3',
        chips: [{ text: '$\\left(\\frac{3}{F_n}\\right) = -1 \\implies 3$ generates $\\mathbb{F}_{F_n}^\\times$', tone: 'gold', tag: 'qr-flip3' }],
      },
    ],
    takeaway:
      'When $p - 1 = 2^m$ is a power of $2$ (a Fermat prime), quadratic non-residues and primitive roots modulo $p$ are the exact same set, so Quadratic Reciprocity alone suffices to certify a generator.',
    pitfall:
      'Do not drop either hypothesis "$n \\ge 1$" or "$F_n$ is prime". At $n = 0$, $3$ divides $F_0 = 3$, and at $n = 5$, $F_5 = 641 \\cdot 6700417$ is composite and has no primitive root by Theorem 9.9.\n\nLikewise, do not assume every quadratic non-residue is a primitive root for a general prime $p$. Modulo $p = 7$, $6$ is a non-residue yet has order $2 < 6$ because $p - 1$ carries an odd prime factor.',
    relations: [
      { kind: 'requires', target: '9/thm-9.12' },
      { kind: 'requires', target: '9/thm-9.15' },
      { kind: 'requires', target: '9/thm-9.2' },
      { kind: 'motivates', target: '9/l3.5' },
    ],
  },
];
