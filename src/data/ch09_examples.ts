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
    keyIdea:
      'Find a primitive root $r$ modulo $5$, apply the $p \\to p^2$ lift condition $r^{p-1} \\not\\equiv 1 \\pmod{p^2}$ from Theorem 9.9 to obtain a generator $g$ modulo $25$, list $g^i \\bmod 25$ for $\\gcd(i, \\varphi(25)) = 1$, and pick an odd lift for modulo $50$.',
    steps: [
      {
        label: '1. Verify g = 2 lifts directly from modulo 5 to modulo 25',
        math: ['2^1 = 2,\\; 2^2 = 4 \\not\\equiv 1 \\pmod{5} \\implies \\operatorname{ord}_5(2) = 4; \\qquad 2^4 = 16 \\not\\equiv 1 \\pmod{25}'],
        note: 'By Theorem 9.9 (Step 3), because $2^{5-1} \\not\\equiv 1 \\pmod{25}$, $g = 2$ lifts directly to a primitive root modulo $25$ (indeed $2^4 = 16$ and $2^{10} = 1024 \\equiv -1 \\pmod{25}$, so $\\operatorname{ord}_{25}(2) = 20 = \\varphi(25)$).',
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
        note: 'By Theorem 9.2(3), these $8$ residues are ALL primitive roots modulo $25$. (Notice $7$ is missing: $7^4 = 2401 \\equiv 1 \\pmod{25}$, so $7$ is a primitive root mod $5$ whose lift fails mod $25$!)',
        isKeyManipulation: true,
        tag: 'enum-8',
        chips: [{ text: '$\\{2, 3, 8, 12, 13, 17, 22, 23\\}$', tone: 'green', tag: 'enum-8' }],
      },
      {
        label: '3. Lift to n = 50 = 2 · 5² by picking any odd generator mod 25',
        math: ['3 \\text{ is odd and } \\operatorname{ord}_{25}(3) = 20 = \\varphi(50) \\implies \\operatorname{ord}_{50}(3) = 20 = \\varphi(50)'],
        note: 'By Theorem 9.9 (Step 4), any odd representative in the list modulo $25$ (such as $3$, or $2 + 25 = 27$) is automatically a primitive root modulo $50$!',
        tag: 'lift-50',
        chips: [{ text: '$3$ (or $27$) is primitive mod $50$', tone: 'gold', tag: 'lift-50' }],
      },
    ],
    takeaway:
      'A primitive root $r$ modulo $p$ lifts to ALL $p^k$ ($k \\ge 2$) whenever $r^{p-1} \\not\\equiv 1 \\pmod{p^2}$ (otherwise $r + p$ works), and any odd primitive root modulo $p^k$ is automatically a primitive root modulo $2p^k$.',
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
    keyIdea:
      'Lock $\\operatorname{ord}_q(2) = 2^{n+1}$ from $2^{2^n} \\equiv -1 \\pmod{q}$, then gain an extra factor of $2$ by exhibiting an explicit square root $y = 2^{3m} - 2^m$ of $2$ modulo $q$ (or invoking the Second Supplement)!',
    steps: [
      {
        label: '1. Pin down exact order ordq(2) = 2ⁿ⁺¹ from 2^(2ⁿ) ≡ −1 (mod q)',
        math: ['2^{2^n} \\equiv -1 \\pmod{q} \\implies 2^{2^{n+1}} \\equiv 1 \\pmod{q}, \\qquad \\operatorname{ord}_q(2) \\mid 2^{n+1},\\; \\operatorname{ord}_q(2) \\nmid 2^n \\implies \\operatorname{ord}_q(2) = 2^{n+1}'],
        note: 'Since $F_n$ is odd, $q$ is an odd prime ($-1 \\not\\equiv 1 \\pmod{q}$). The only divisor of $2^{n+1}$ not dividing $2^n$ is $2^{n+1}$ itself, giving $2^{n+1} \\mid (q - 1)$ by Theorem 9.2(1).',
        isKeyManipulation: true,
        tag: 'ord-fermat',
        chips: [{ text: '$\\operatorname{ord}_q(2) = 2^{n+1}$', tone: 'blue', tag: 'ord-fermat' }],
      },
      {
        label: '2. Exhibit an explicit square root y = 2³ᵐ − 2ᵐ of 2 modulo q',
        math: ['m := 2^{n-2} \\ge 1 \\; (4m = 2^n), \\qquad y := 2^{3m} - 2^m \\implies y^2 = 2^{2m}(2^{4m} + 1) - 2 \\cdot 2^{4m} \\equiv 0 - 2(-1) = 2 \\pmod{q}'],
        note: 'Because $n \\ge 2$, $m = 2^{n-2}$ is a positive integer and $2^{4m} \\equiv -1 \\pmod{q}$, so $y^2 \\equiv 2 \\pmod{q}$ explicitly proves $2$ is a square modulo $q$!',
        isKeyManipulation: true,
        tag: 'explicit-sqrt2',
        chips: [{ text: '$(2^{3m} - 2^m)^2 \\equiv 2 \\pmod{q}$', tone: 'green', tag: 'explicit-sqrt2' }],
      },
      {
        label: '3. Apply Fermat’s Little Theorem to double the modulus to 2ⁿ⁺² | (q − 1)',
        math: ['2^{(q-1)/2} \\equiv (y^2)^{(q-1)/2} = y^{q-1} \\equiv 1 \\pmod{q} \\implies 2^{n+1} \\mid \\frac{q - 1}{2} \\implies q \\equiv 1 \\pmod{2^{n+2}}'],
        note: 'For $n = 5$, $2^7 = 128$ restricts prime divisors of $F_5$ to $128k + 1$, by which Euler discovered $F_5 = 641 \\cdot 6700417$ with $641 = 5 \\cdot 128 + 1$!',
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
            note: 'Step 1 already establishes $2^{n+1} \\mid (q - 1)$, which immediately forces $q \\equiv 1 \\pmod{8}$ for every $n \\ge 2$.',
            tag: 'alt-mod8',
          },
          {
            label: '2. Trigger Second Supplement (2/q) = +1 and Euler’s Criterion',
            math: ['q \\equiv 1 \\pmod{8} \\xRightarrow{\\text{Thm 9.14(2)}} \\left(\\frac{2}{q}\\right) = +1 \\xRightarrow{\\text{Thm 9.12(1)}} 2^{(q-1)/2} \\equiv 1 \\pmod{q}'],
            note: 'Quadratic Reciprocity\'s Second Supplement proves $2$ is a quadratic residue mod $q$ in one line.',
            isKeyManipulation: true,
            tag: 'alt-supp2',
          },
          {
            label: '3. Order divisibility immediately forces 2ⁿ⁺² | (q − 1)',
            math: ['\\operatorname{ord}_q(2) = 2^{n+1} \\mid \\frac{q - 1}{2} \\implies 2^{n+2} \\mid (q - 1) \\implies q \\equiv 1 \\pmod{2^{n+2}}'],
            note: 'Because $2$ is a quadratic residue mod $q$, Euler’s Criterion gives $2^{(q-1)/2} \\equiv 1 \\pmod{q}$, forcing $\\operatorname{ord}_q(2) = 2^{n+1}$ to divide $(q-1)/2$; a razor-sharp two-line upgrade to $q \\equiv 1 \\pmod{2^{n+2}}$!',
            tag: 'alt-fin',
          },
        ],
      },
    ],
    takeaway:
      'For $q \\mid (2^{2^n} + 1)$ ($n \\ge 2$), the order lock $\\operatorname{ord}_q(2) = 2^{n+1}$ gives $8 \\mid (q - 1)$, which triggers $\\left(\\frac{2}{q}\\right) = +1$ (equivalently $y = 2^{3\\cdot 2^{n-2}} - 2^{2^{n-2}}$ squares to $2$) and doubles the modulus to $2^{n+2} \\mid (q - 1)$.',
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
    keyIdea:
      'Package $a = 2^m$ so $a^{2^k} \\equiv -1 \\pmod{q}$ locks $\\operatorname{ord}_q(a) = 2^{k+1}$; for $n = p$ odd prime, $2^p \\equiv -1 \\pmod{q}$ restricts $\\operatorname{ord}_q(2)$ to divisors of $2p$ not dividing $p$, namely $\\{2, 2p\\}$!',
    steps: [
      {
        label: '1. Package a = 2ᵐ to rewrite 2ⁿ + 1 = a^(2ᵏ) + 1',
        math: ['n = 2^k m \\; (m \\text{ odd}),\\quad a := 2^m \\implies a^{2^k} \\equiv -1 \\pmod{q} \\;\\land\\; a^{2^{k+1}} \\equiv 1 \\pmod{q}'],
        note: 'Since $2^n + 1$ is odd, any prime divisor $q$ is odd, so $-1 \\not\\equiv 1 \\pmod{q}$; meaning $a^{2^k} \\equiv -1$ cannot drop to $1$ any earlier and locks $\\operatorname{ord}_q(a) = 2^{k+1}$!',
        isKeyManipulation: true,
        tag: 'pack-a',
        chips: [{ text: '$a = 2^m,\\; a^{2^k} \\equiv -1 \\pmod{q}$', tone: 'blue', tag: 'pack-a' }],
      },
      {
        label: '2. Lock ordq(a) = 2ᵏ⁺¹ to prove q ≡ 1 (mod 2ᵏ⁺¹)',
        math: ['d := \\operatorname{ord}_q(a) \\mid 2^{k+1},\\; d \\nmid 2^k \\implies d = 2^{k+1} \\mid (q - 1) \\implies q \\equiv 1 \\pmod{2^{k+1}}'],
        note: 'The unique divisor of $2^{k+1}$ not dividing $2^k$ is $2^{k+1}$ itself. (When $m = 1$ and $k \\ge 2$, WE 9.21 sharpens this further to $2^{k+2} \\mid (q - 1)$.)',
        tag: 'general-2k',
        chips: [{ text: '$q \\equiv 1 \\pmod{2^{k+1}}$', tone: 'green', tag: 'general-2k' }],
      },
      {
        label: '3. Odd prime n = p: restrict ordq(2) to {2, 2p}',
        math: ['2^p \\equiv -1 \\pmod{q} \\implies e := \\operatorname{ord}_q(2) \\mid 2p,\\; e \\nmid p \\implies e \\in \\{2, 2p\\}'],
        note: 'If $e = 2$, then $q \\mid (2^2 - 1) = 3$, forcing $q = 3$ (which always divides $2^p + 1$). If $e = 2p$, then Theorem 9.2(1) forces $2p \\mid (q - 1)$, i.e., $q \\equiv 1 \\pmod{2p}$.',
        isKeyManipulation: true,
        tag: 'odd-p-case',
        chips: [{ text: '$q = 3$ or $q \\equiv 1 \\pmod{2p}$', tone: 'gold', tag: 'odd-p-case' }],
      },
    ],
    takeaway:
      'Writing $n = 2^k m$ turns $2^n + 1$ into $(2^m)^{2^k} + 1$, immediately fixing $\\operatorname{ord}_q(2^m) = 2^{k+1}$; for $n = p$, $\\operatorname{ord}_q(2) \\mid 2p$ and $\\operatorname{ord}_q(2) \\nmid p$ restricts $e$ to $\\{2, 2p\\}$.',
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
    keyIdea:
      'Use the First Supplement (Thm 9.14(1)) on $n^2 \\equiv -1 \\pmod{p}$ to lock $p \\equiv 1 \\pmod{4}$, then run a Euclid-style contradiction on $N = (2p_1 p_2 \\cdots p_k)^2 + 1$!',
    steps: [
      {
        label: '1. Classify odd prime factors of n² + 1 via (−1/p) = +1',
        math: ['p \\mid (n^2 + 1) \\; (p \\text{ odd}) \\implies n^2 \\equiv -1 \\pmod{p} \\implies \\left(\\frac{-1}{p}\\right) = +1 \\xRightarrow{\\text{Thm 9.14(1)}} p \\equiv 1 \\pmod{4}'],
        note: 'Equivalently, $n^2 \\equiv -1$ and $n^4 \\equiv 1 \\pmod{p}$ force $\\operatorname{ord}_p(n) = 4 \\mid (p - 1)$.',
        isKeyManipulation: true,
        tag: 'quad-lock4',
        chips: [{ text: '$p \\mid (n^2 + 1) \\implies p \\equiv 1 \\pmod{4}$', tone: 'blue', tag: 'quad-lock4' }],
      },
      {
        label: '2. Construct Euclid-style odd integer N = (2p₁⋯pₖ)² + 1',
        math: ['\\text{Assume finite list } p_1, \\dots, p_k \\equiv 1 \\pmod{4} \\; (k \\ge 1): \\qquad N := (2p_1 p_2 \\cdots p_k)^2 + 1 > 1'],
        note: 'Just like Euclid’s classic proof, multiplying by $2$ forces $N$ to be odd (excluding $q = 2$), while adding $1$ guarantees $N \\equiv 1 \\pmod{p_i}$ so none of the old primes can divide $N$.',
        tag: 'euclid-n4',
        chips: [{ text: '$N = (2p_1 \\cdots p_k)^2 + 1$ is odd', tone: 'green', tag: 'euclid-n4' }],
      },
      {
        label: '3. Extract a fresh prime q ≡ 1 (mod 4) to reach contradiction',
        math: ['q \\mid N \\implies q \\equiv 1 \\pmod{4}, \\qquad N \\equiv 1 \\pmod{p_i} \\implies q \\notin \\{p_1, \\dots, p_k\\} \\; (\\bot)'],
        note: 'Any prime $q \\mid N$ divides a square plus $1$, forcing $q \\equiv 1 \\pmod{4}$, yet $q$ cannot match any $p_i$, producing a brand-new $1 \\pmod{4}$ prime and shattering finiteness!',
        tag: 'contra-1mod4',
        chips: [{ text: 'Infinitely many $p \\equiv 1 \\pmod{4}$', tone: 'gold', tag: 'contra-1mod4' }],
      },
    ],
    takeaway:
      'Whereas $4P - 1$ suffices to produce primes $\\equiv 3 \\pmod{4}$ (Thm 2.10), primes $\\equiv 1 \\pmod{4}$ require a quadratic obstruction: $(2P)^2 + 1$ forces every odd prime factor to make $-1$ a quadratic residue!',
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
    priority: 'essential',
    page: 339,
    statement:
      'Prove that every odd prime divisor $p$ of $n^4 + 1$ satisfies $p \\equiv 1 \\pmod{8}$, and deduce that there are infinitely many primes congruent to $1 \\pmod{8}$.',
    keyIdea:
      'From $n^4 \\equiv -1 \\pmod{p}$, force $\\operatorname{ord}_p(n) = 8 \\mid (p - 1)$ (equivalently $n^4 + 1 = \\Phi_8(n)$ in Thm 9.4), then apply Euclid\'s construction to $N = (2p_1 \\cdots p_k)^4 + 1$!',
    steps: [
      {
        label: '1. Lock ordp(n) = 8 for every odd prime p | (n⁴ + 1)',
        math: ['n^4 \\equiv -1 \\pmod{p} \\implies n^8 \\equiv 1 \\pmod{p}; \\qquad d := \\operatorname{ord}_p(n) \\mid 8,\\; d \\nmid 4 \\implies d = 8'],
        note: 'Since $p$ is odd, $-1 \\not\\equiv 1 \\pmod{p}$, so $d = 8$ is the unique divisor of $8$ not dividing $4$. (Also immediate from $n^4 + 1 = \\Phi_8(n)$ via Thm 9.4(2)!)',
        isKeyManipulation: true,
        tag: 'ord-8',
        chips: [{ text: '$\\operatorname{ord}_p(n) = 8 \\implies p \\equiv 1 \\pmod{8}$', tone: 'blue', tag: 'ord-8' }],
      },
      {
        label: '2. Build odd Euclid integer N = (2p₁⋯pₖ)⁴ + 1',
        math: ['\\text{Assume finite list } p_1, \\dots, p_k \\equiv 1 \\pmod{8} \\; (k \\ge 1): \\qquad N := (2p_1 p_2 \\cdots p_k)^4 + 1 > 1'],
        note: 'Using the fourth power $(2p_1\\cdots p_k)^4 + 1$ guarantees $N > 1$ is odd and coprime to every $p_i$, so its smallest prime divisor $q$ is odd and forces $a^4 \\equiv -1 \\pmod{q}$.',
        tag: 'build-n8',
        chips: [{ text: '$N = \\Phi_8(2p_1 \\cdots p_k)$', tone: 'green', tag: 'build-n8' }],
      },
      {
        label: '3. New prime factor q ≡ 1 (mod 8) contradicts finiteness',
        math: ['q \\mid N \\implies q \\equiv 1 \\pmod{8}, \\qquad N \\equiv 1 \\pmod{p_i} \\implies q \\notin \\{p_1, \\dots, p_k\\} \\; (\\bot)'],
        note: 'Since $q \\mid N$ forces $q \\equiv 1 \\pmod{8}$ while $N \\equiv 1 \\pmod{p_i}$ forbids $q \\in \\{p_1, \\dots, p_k\\}$, every finite list misses a new prime; proving infinitely many primes $\\equiv 1 \\pmod{8}$!',
        tag: 'inf-1mod8',
        chips: [{ text: 'Infinitely many $p \\equiv 1 \\pmod{8}$', tone: 'gold', tag: 'inf-1mod8' }],
      },
    ],
    takeaway:
      'Any cyclotomic expression $\\Phi_m(2p_1 \\cdots p_k)$ blocks $2$ and every listed $p_i$ while locking $\\operatorname{ord}_q(2p_1 \\cdots p_k) = m$, yielding an elementary proof of Dirichlet\'s theorem for $p \\equiv 1 \\pmod{m}$.',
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
    keyIdea:
      'Use Quadratic Reciprocity (Thm 9.15) to confirm $\\left(\\frac{29}{53}\\right) = +1$, then exploit $53 \\equiv 5 \\pmod{8}$ (where $2^{26} \\equiv -1$) to cancel the sign of $29^{13} \\equiv -1$ and extract an explicit square root!',
    steps: [
      {
        label: '1. Test solvability via Quadratic Reciprocity and Second Supplement',
        math: ['\\left(\\frac{29}{53}\\right) = \\left(\\frac{53}{29}\\right) = \\left(\\frac{24}{29}\\right) = \\left(\\frac{2^2}{29}\\right)\\left(\\frac{2}{29}\\right)\\left(\\frac{3}{29}\\right) = 1 \\cdot (-1) \\cdot \\left(\\frac{29}{3}\\right) = -\\left(\\frac{2}{3}\\right) = +1'],
        note: 'Both $29, 53 \\equiv 1 \\pmod{4}$ (no flip!), and $29 \\equiv 5 \\pmod{8}$ gives $\\left(\\frac{2}{29}\\right) = -1$. Hence $x^2 \\equiv 29 \\pmod{53}$ has two incongruent solutions modulo $53$.',
        isKeyManipulation: true,
        tag: 'qr-test53',
        chips: [{ text: '$\\left(\\frac{29}{53}\\right) = +1$', tone: 'blue', tag: 'qr-test53' }],
      },
      {
        label: '2. Compute 29¹³ ≡ −1 (mod 53) and cancel its sign with 2²⁶ ≡ −1',
        math: [
          '29^2 \\equiv (-24)^2 = 576 \\equiv -7 \\pmod{53} \\implies 29^{13} \\equiv (-24)(-7)^6 \\equiv (-24)(-4)^3 \\equiv 264 \\equiv -1 \\pmod{53}',
          '53 \\equiv 5 \\pmod{8} \\implies 2^{26} \\equiv \\left(\\frac{2}{53}\\right) = -1 \\implies 29 \\equiv 29 \\cdot 2^{26} \\cdot 29^{13} = \\big(2^{13} \\cdot 29^7\\big)^2 \\pmod{53}',
        ],
        note: 'Multiplying $29$ by $2^{26} \\cdot 29^{13} \\equiv (-1)(-1) = 1$ turns the odd exponent $1$ of $29$ into the even exponent $14$!',
        isKeyManipulation: true,
        tag: 'cancel-sign',
        chips: [{ text: '$x_0 \\equiv 2^{13} \\cdot 29^7 \\pmod{53}$', tone: 'green', tag: 'cancel-sign' }],
      },
      {
        label: '3. Evaluate x₀ ≡ 33 (mod 53) and verify both solutions',
        math: ['2^{13} \\equiv 30,\\; 29^7 \\equiv 17 \\pmod{53} \\implies x_0 \\equiv 30 \\cdot 17 = 510 \\equiv 33 \\pmod{53} \\implies x \\equiv 20, 33 \\pmod{53}'],
        note: 'Direct check: $33^2 = 1089 = 20 \\cdot 53 + 29 \\equiv 29 \\pmod{53}$ and $20^2 = 400 = 7 \\cdot 53 + 29 \\equiv 29 \\pmod{53}$!',
        tag: 'roots-20-33',
        chips: [{ text: '$x \\equiv 20, 33 \\pmod{53}$', tone: 'gold', tag: 'roots-20-33' }],
      },
    ],
    takeaway:
      'Notice the explicit root trick for $p \\equiv 5 \\pmod{8}$: if $a^{(p-1)/4} \\equiv +1$, then $x = a^{(p+3)/8}$ works immediately; if $a^{(p-1)/4} \\equiv -1$, multiply by $2^{(p-1)/2} \\equiv -1$ to get $x = 2^{(p-1)/4} a^{(p+3)/8}$!',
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
    keyIdea:
      'Rewrite the solution count via $1 + \\left(\\frac{b}{p}\\right)$, sum over $a = x^2 \\in \\mathbb{F}_p$, cancel linear Legendre sums by Theorem 9.12(2), and substitute $b = a^{-1}$ to collapse $\\sum_{a \\in \\mathbb{F}_p} \\left(\\frac{a(c - a)}{p}\\right)$!',
    steps: [
      {
        label: '1. Expand indicator sum and cancel both linear Legendre sums',
        math: ['N_p(c) = \\sum_{a \\in \\mathbb{F}_p} \\left(1 + \\left(\\frac{a}{p}\\right)\\right)\\left(1 + \\left(\\frac{c - a}{p}\\right)\\right) = p + \\sum_{a \\in \\mathbb{F}_p} \\left(\\frac{a(c - a)}{p}\\right)'],
        note: 'Because there are $\\frac{p-1}{2}$ QRs and $\\frac{p-1}{2}$ QNRs in $\\mathbb{F}_p^\\times$ (and $\\left(\\frac{0}{p}\\right) = 0$), both $\\sum \\left(\\frac{a}{p}\\right) = 0$ and $\\sum \\left(\\frac{c - a}{p}\\right) = 0$.',
        isKeyManipulation: true,
        tag: 'expand-ind',
        chips: [{ text: '$N_p(c) = p + \\sum \\left(\\frac{a(c-a)}{p}\\right)$', tone: 'blue', tag: 'expand-ind' }],
      },
      {
        label: '2. Evaluate case c ≡ 0 (mod p): Nₚ(0) = p + (p − 1)(−1/p)',
        math: ['c \\equiv 0:\\quad \\sum_{a \\in \\mathbb{F}_p^\\times} \\left(\\frac{-a^2}{p}\\right) = (p - 1)\\left(\\frac{-1}{p}\\right) \\implies N_p(0) = \\begin{cases} 2p - 1 & p \\equiv 1 \\pmod{4}, \\\\ 1 & p \\equiv 3 \\pmod{4} \\end{cases}'],
        note: 'For $a = 0$ the summand vanishes; for every $a \\in \\mathbb{F}_p^\\times$, $\\left(\\frac{-a^2}{p}\\right) = \\left(\\frac{-1}{p}\\right)$.',
        tag: 'case-c0',
        chips: [{ text: '$N_p(0) = p + (p - 1)\\left(\\frac{-1}{p}\\right)$', tone: 'green', tag: 'case-c0' }],
      },
      {
        label: '3. Case c ≢ 0: pull out a² via b = a⁻¹ to get Nₚ(c) = p − (−1/p)',
        math: [
          '\\left(\\frac{a(c - a)}{p}\\right) = \\left(\\frac{a^2(cb - 1)}{p}\\right) = \\left(\\frac{cb - 1}{p}\\right) \\qquad (b = a^{-1} \\in \\mathbb{F}_p^\\times)',
          '\\sum_{u \\in \\mathbb{F}_p \\setminus \\{-1\\}} \\left(\\frac{u}{p}\\right) = -\\left(\\frac{-1}{p}\\right) \\implies N_p(c) = p - \\left(\\frac{-1}{p}\\right) \\ge p - 1 \\ge 2 > 0',
        ],
        note: 'As $a$ runs over $\\mathbb{F}_p^\\times$, $u := cb - 1$ omits ONLY $-1$. Setting $c = 1$ counts points on the modular circle $x^2 + y^2 \\equiv 1 \\pmod p$, and $N_p(c) \\ge 1$ for all $c \\in \\mathbb{F}_p$ proves every residue mod $p$ is a sum of two squares!',
        isKeyManipulation: true,
        tag: 'case-c-nonzero',
        chips: [{ text: '$N_p(c) = p - \\left(\\frac{-1}{p}\\right) \\ge 2$', tone: 'gold', tag: 'case-c-nonzero' }],
      },
    ],
    takeaway:
      'Pulling out $a^2$ inside $\\left(\\frac{a(c - a)}{p}\\right) = \\left(\\frac{ca^{-1} - 1}{p}\\right)$ turns quadratic character sums into shifted complete residue sums $\\sum_{u \\neq -1} \\left(\\frac{u}{p}\\right) = -\\left(\\frac{-1}{p}\\right)$; a master weapon for $\\mathbb{F}_p$ curve counts.',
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
    keyIdea:
      'Because $\\varphi(F_n) = 2^{2^n}$ is a pure power of $2$, $3$ is a primitive root modulo $F_n$ if and only if $3^{(F_n - 1)/2} \\not\\equiv 1 \\pmod{F_n}$, which Euler\'s Criterion reduces straight to $\\left(\\frac{3}{F_n}\\right) = -1$!',
    steps: [
      {
        label: '1. Pure power-of-2 totient collapses generator test to (3/Fₙ) = −1',
        math: ['\\varphi(F_n) = 2^{2^n} \\implies \\Big(\\operatorname{ord}_{F_n}(3) = 2^{2^n} \\iff 3^{(F_n - 1)/2} \\not\\equiv 1 \\pmod{F_n} \\iff \\left(\\frac{3}{F_n}\\right) = -1\\Big)'],
        note: 'Because $2$ is the ONLY prime divisor of $\\varphi(F_n) = 2^{2^n}$, failing the half-exponent test forces maximal order (Thm 9.2(1) + Thm 9.12(1)).',
        isKeyManipulation: true,
        tag: 'fermat-qnr',
        chips: [{ text: 'Primitive root $\\iff \\left(\\frac{3}{F_n}\\right) = -1$', tone: 'blue', tag: 'fermat-qnr' }],
      },
      {
        label: '2. Compute Fₙ mod 3 and Fₙ mod 4 for n ≥ 1',
        math: ['n \\ge 1 \\implies 2^n \\ge 2 \\text{ even} \\implies F_n = 4^{2^{n-1}} + 1 \\equiv 1 + 1 = 2 \\pmod{3}, \\qquad F_n = 2^{2^n} + 1 \\equiv 1 \\pmod{4}'],
        note: 'Both congruences hold uniformly for every $n \\ge 1$, guaranteeing no sign flip in Quadratic Reciprocity!',
        tag: 'fn-mod34',
        chips: [{ text: '$F_n \\equiv 2 \\pmod{3},\\; 1 \\pmod{4}$', tone: 'green', tag: 'fn-mod34' }],
      },
      {
        label: '3. Flip (3/Fₙ) via Quadratic Reciprocity to conclude ord = φ(Fₙ)',
        math: ['\\left(\\frac{3}{F_n}\\right) = \\left(\\frac{F_n}{3}\\right) = \\left(\\frac{2}{3}\\right) = -1 \\implies 3^{(F_n - 1)/2} \\equiv -1 \\pmod{F_n} \\implies \\operatorname{ord}_{F_n}(3) = 2^{2^n} = \\varphi(F_n)'],
        note: 'Because $\\varphi(F_n) = 2^{2^n}$ is a pure power of $2$, failing the half-power test $3^{(F_n - 1)/2} \\equiv -1 \\pmod{F_n}$ eliminates EVERY proper divisor of $\\varphi(F_n)$, locking $3$ as a primitive root for every $n \\ge 1$!',
        isKeyManipulation: true,
        tag: 'qr-flip3',
        chips: [{ text: '$\\left(\\frac{3}{F_n}\\right) = -1 \\implies 3$ generates $\\mathbb{F}_{F_n}^\\times$', tone: 'gold', tag: 'qr-flip3' }],
      },
    ],
    takeaway:
      'Whenever $\\varphi(p) = 2^m$ is a power of $2$ (a Fermat prime), EVERY quadratic non-residue modulo $p$ is automatically a primitive root modulo $p$, so Quadratic Reciprocity alone proves generator status!',
    relations: [
      { kind: 'requires', target: '9/thm-9.12' },
      { kind: 'requires', target: '9/thm-9.15' },
      { kind: 'requires', target: '9/thm-9.2' },
      { kind: 'motivates', target: '9/l3.5' },
    ],
  },
];
