import type { ProofItemData } from '../types';

export const CH03_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-3.0',
    chapter: 3,
    badge: 'Bridge 3.0',
    title: 'Base-b Numbers Are Just Polynomials Evaluated at b',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 3.1 & Thm 3.8',
    statement:
      'Writing a positive integer $n$ in base $b \\ge 2$ as $(d_k d_{k-1} \\dots d_1 d_0)_b$ is literally evaluating the polynomial $P(X) = d_k X^k + \\dots + d_1 X + d_0$ at $X = b$, with each digit constrained to $0 \\le d_i \\le b - 1$. Seeing base-$b$ expansions as polynomials explains EVERY divisibility test ($3, 9, 11, 7, 13$) in one single move.',
    keyIdea:
      'Every divisibility rule in base $b$ comes from reducing powers of $b$ modulo $m$: because $b \\equiv 1 \\pmod{b - 1}$, $P(b) \\equiv P(1) = \\sum d_i$; because $b \\equiv -1 \\pmod{b + 1}$, $P(b) \\equiv P(-1) = \\sum (-1)^i d_i$!',
    whyItWorks:
      'People memorize separate rules for $3, 9, 11, 7, 13$ as if they were magic spells. Actually they are all the SAME polynomial evaluation: replace $10$ by $1$ (mod $9$), by $-1$ (mod $11$), or replace $1000 = 10^3$ by $-1$ (mod $7, 11, 13$ because $7 \\cdot 11 \\cdot 13 = 1001$)!',
    steps: [
      {
        label: '1. Polynomial View of Place Value',
        math: [
          '(d_k \\dots d_1 d_0)_b = \\sum_{i=0}^k d_i b^i = P(b), \\qquad 0 \\le d_i \\le b - 1',
        ],
        note: 'In base $10$, $4729 = 4 \\cdot 10^3 + 7 \\cdot 10^2 + 2 \\cdot 10 + 9$; in base $2$, $(1011)_2 = 1 \\cdot 2^3 + 0 \\cdot 2^2 + 1 \\cdot 2 + 1 = 11$. One universal formula handles every base $b \\ge 2$ identically!',
        tag: 'b30-poly',
        chips: [{ text: '$(d_k \\dots d_0)_b = P(b)$', tone: 'blue', tag: 'b30-poly' }],
      },
      {
        label: '2. Why Mod (b − 1) Sums Digits & Mod (b + 1) Alternates Digits',
        math: [
          'b \\equiv 1 \\pmod{b - 1} \\implies P(b) \\equiv \\sum_{i=0}^k d_i \\pmod{b - 1}; \\qquad b \\equiv -1 \\pmod{b + 1} \\implies P(b) \\equiv \\sum_{i=0}^k (-1)^i d_i \\pmod{b + 1}',
        ],
        note: 'Set $b = 10$: $b - 1 = 9$ (and its divisor $3$) gives the digit-sum test, while $b + 1 = 11$ gives the alternating digit-sum test! Set $b = 16$ (hex): $15$ sums hex digits and $17$ alternates them!',
        isKeyManipulation: true,
        tag: 'b30-tests',
        chips: [{ text: '$b \\equiv \\pm 1 \\implies$ sum / alt-sum', tone: 'gold', tag: 'b30-tests' }],
      },
      {
        label: '3. Grouping Digits into Base bᵐ (The 1001 Miracle)',
        math: [
          '10^3 = 1000 = 1001 - 1 = 7 \\cdot 11 \\cdot 13 - 1 \\implies 10^3 \\equiv -1 \\pmod{7},\\; \\pmod{11},\\; \\text{and } \\pmod{13}',
        ],
        note: 'Think of chopping a decimal number into 3-digit blocks as rewriting it in base $B = 1000$! Since $1000 \\equiv -1$ modulo each of $7, 11,$ and $13$, the alternating sum of 3-digit blocks tests all three moduli at once!',
        isKeyManipulation: true,
        tag: 'b30-1001',
        chips: [{ text: '$1001 = 7 \\cdot 11 \\cdot 13$', tone: 'violet', tag: 'b30-1001' }],
      },
      {
        label: '4. Converting Between Bases by Repeated Division',
        math: [
          'n = b q + d_0 \\quad (0 \\le d_0 < b) \\implies \\text{remainders read bottom-to-top spell } (d_k \\dots d_1 d_0)_b',
        ],
        note: 'Dividing $n$ by $b$ strips off the units digit $d_0$ as the remainder and shifts all higher digits right by one slot into $q$. Repeating until $q = 0$ unpacks the unique base-$b$ digits step by step!',
        tag: 'b30-conv',
        chips: [{ text: 'Remainders mod $b$ = digits', tone: 'green', tag: 'b30-conv' }],
      },
    ],
    takeaway:
      'Treat every base-$b$ integer as a polynomial $P(b)$: reducing $b$ or $b^m$ to $+1$ or $-1$ modulo $d$ immediately generates every digit-sum and block-alternating divisibility test.',
    pitfall:
      'Reversing the sign alternation when testing mod $11$ or mod $7/13$, always start with $+1$ on the RIGHTMOST (units) digit or rightmost 3-digit block, then alternate $-, +, -, \\dots$ moving left!',
    relations: [
      { kind: 'motivates', target: '3/thm-3.1' },
      { kind: 'motivates', target: '3/thm-3.12' },
      { kind: 'motivates', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'bridge-3.1',
    chapter: 3,
    badge: 'Bridge 3.1',
    title: 'Why Repunits 111…1 Are Just Geometric Series (bⁿ − 1)/(b − 1)',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 3.10 & Thm 3.12',
    statement:
      'Integers made of repeated digits like $111111$ or $444\\dots 4888\\dots 89$ look intimidating on exams until you replace every block of $n$ ones with the **exact algebraic formula** $R_n = \\frac{10^n - 1}{9}$ (and in base $b$, $R_n^{(b)} = \\frac{b^n - 1}{b - 1}$). That single substitution turns mysterious digit strings into clean high-school algebra!',
    keyIdea:
      'Never leave a repeated-digit integer written with dots ($\\underbrace{11\\dots 1}_n$)! Immediately rewrite $\\underbrace{d d\\dots d}_n = d \\cdot \\frac{10^n - 1}{9}$ and substitute $u = 10^n$: suddenly giant repdigits collapse into simple quadratics like $(2u + 1)^2 / 9$!',
    whyItWorks:
      'Multiplying $R_n = 1 + 10 + 10^2 + \\dots + 10^{n-1}$ by $9$ turns every digit into $9$, giving $\\underbrace{99\\dots 9}_n = 10^n - 1$. Dividing back by $9$ replaces $n$ separate place-value terms with ONE single exponential $10^n$, unlocking factoring, GCDs, and perfect-square proofs immediately!',
    steps: [
      {
        label: '1. Turn Any Block of Identical Digits Into One Exponential',
        math: [
          'R_n := \\underbrace{11\\dots 1}_{n\\text{ ones}} = \\frac{10^n - 1}{9}, \\qquad \\underbrace{dd\\dots d}_{n} = d \\cdot \\frac{10^n - 1}{9}',
        ],
        note: 'Test on $n = 3$: $111 = (1000 - 1)/9 = 999/9$, and $777 = 7(10^3 - 1)/9$. In any base $b \\ge 2$, the exact same telescoping geometric series gives $(11\\dots 1)_b = (b^n - 1)/(b - 1)$.',
        isKeyManipulation: true,
        tag: 'b31-rep',
        chips: [{ text: '$R_n = (10^n - 1)/9$', tone: 'blue', tag: 'b31-rep' }],
      },
      {
        label: '2. Classic Exam Magic: Why 44…488…89 Is Always a Perfect Square!',
        math: [
          'N = \\underbrace{44\\dots 4}_{n}\\underbrace{88\\dots 8}_{n-1}9 = 4\\cdot \\frac{10^n - 1}{9}\\cdot 10^n + 8\\cdot \\frac{10^n - 1}{9} + 1',
          '= \\frac{4\\cdot 10^{2n} + 4\\cdot 10^n + 1}{9} = \\left(\\frac{2\\cdot 10^n + 1}{3}\\right)^2 = (\\underbrace{66\\dots 6}_{n-1}7)^2',
        ],
        note: 'Setting $u = 10^n$ turns the entire $2n$-digit monster into $\\frac{4u^2 + 4u + 1}{9} = \\left(\\frac{2u + 1}{3}\\right)^2$! Since $2\\cdot 10^n + 1$ has digit sum $3$, it divides cleanly by $3$, proving $49 = 7^2$, $4489 = 67^2$, $444889 = 667^2$, and so on forever!',
        isKeyManipulation: true,
        tag: 'b31-sq',
        chips: [{ text: '$44\\dots 488\\dots 89 = (66\\dots 67)^2$', tone: 'gold', tag: 'b31-sq' }],
      },
      {
        label: '3. Composite Length Forces Composite Repunit (d | n ⇒ Rd | Rn)',
        math: [
          'n = dk \\implies \\underbrace{11\\dots 1}_{dk} = \\underbrace{11\\dots 1}_{d} \\cdot \\bigl(1 + 10^d + 10^{2d} + \\dots + 10^{(k-1)d}\\bigr)',
        ],
        note: 'Chop $R_{dk}$ into $k$ identical blocks of $d$ ones! That instantly proves $R_d \\mid R_n$ whenever $d \\mid n$; for instance $R_6 = 111111 = 111 \\cdot 1001 = 11 \\cdot 10101$. So for $n \\ge 2$, a repunit $R_n$ can ONLY be prime when $n$ itself is prime (note $R_1 = 1$ is not prime)!',
        tag: 'b31-div',
        chips: [{ text: '$d \\mid n \\implies R_d \\mid R_n$', tone: 'violet', tag: 'b31-div' }],
      },
      {
        label: '4. Repunit GCD Mirrors Index GCD',
        math: [
          '\\gcd(R_m, R_n) = R_{\\gcd(m, n)} \\qquad (\\text{e.g., } \\gcd(R_6, R_9) = R_3 = 111)',
        ],
        note: 'Because $R_m$ and $R_n$ satisfy the exact Euclidean step $R_m - 10^{m-n} R_n = R_{m-n}$ (and $\\gcd(10^{m-n}, R_n) = 1$), Euclid’s algorithm runs directly on the INDICES $m$ and $n$, landing straight on $R_{\\gcd(m, n)}$!',
        tag: 'b31-gcd',
        chips: [{ text: '$\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$', tone: 'green', tag: 'b31-gcd' }],
      },
    ],
    takeaway:
      'Replace every block of $n$ repeated digits $d$ with $d(10^n - 1)/9$, set $u = 10^n$ to spot algebraic squares or factorizations, and remember $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$.',
    pitfall:
      'Forgetting to verify that the final fraction (like $\\frac{2\\cdot 10^n + 1}{3}$) is actually an INTEGER! Always check the denominator cancels via digit-sum divisibility.',
    relations: [
      { kind: 'motivates', target: '3/def-3.10' },
      { kind: 'motivates', target: '3/lem-3.11' },
      { kind: 'motivates', target: '3/thm-3.12' },
    ],
  },
];
