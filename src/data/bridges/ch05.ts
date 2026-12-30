import type { ProofItemData } from '../types';

export const CH05_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-5.0',
    chapter: 5,
    badge: 'Bridge 5.0',
    title: 'Fermat, Euler, and Carmichael: Choosing the Right Exponent Reduction',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 5.1 & Thm 5.10',
    statement:
      'Chapter 5 introduces four ways to reduce large exponents modulo $n$: **Fermat’s Little Theorem** ($a^{p-1} \\equiv 1$), **Euler’s Theorem** ($a^{\\varphi(n)} \\equiv 1$), **Carmichael’s function** ($a^{\\lambda(n)} \\equiv 1$), and the **non-coprime exponent shift** (Lem 5.15). Picking the right one comes down to two quick checks on $\\gcd(a, n)$ and the factorization of $n$.',
    keyIdea:
      'Check two things before reducing an exponent: first whether $\\gcd(a, n) = 1$, and second whether $n$ is prime or composite. Coprime bases reduce modulo $p - 1$, $\\varphi(n)$, or $\\lambda(n)$; non-coprime bases require splitting $n$ into prime powers via CRT or shifting the exponent past the initial pre-period.',
    whyItWorks:
      'When $\\gcd(a, n) = 1$, multiplication by $a$ is invertible modulo $n$, so the sequence $1, a, a^2, \\dots \\pmod{n}$ is purely periodic and returns to $1$ after a divisor of $\\varphi(n)$ steps.\n\nWhen $\\gcd(a, n) > 1$, no positive power of $a$ can equal $1 \\pmod{n}$. Instead, the sequence passes through a short pre-period before entering a cycle.',
    steps: [
      {
        label: '1. Prime modulus p: Fermat’s Little Theorem',
        whyMove: 'First check whether the modulus $p$ is prime and $p \\nmid a$; if so, the exponent reduces cleanly modulo $p - 1$ (and even faster if a smaller divisor of $p - 1$ already hits $\\pm 1$).',
        lines: [
          {
            math: 'p \\nmid a \\implies a^{p-1} \\equiv 1 \\pmod{p}, \\qquad \\forall\\, a \\in \\mathbb{Z}:\\; a^p \\equiv a \\pmod{p}',
            reason: 'Fermat’s Little Theorem (Thm 5.1) sets period dividing $p - 1$ for coprime bases and keeps $a^p \\equiv a$ unconditionally.',
            highlight: true,
          },
          {
            math: '3^{50} \\bmod 7:\\; 3^6 \\equiv 1 \\pmod{7},\\; 50 = 8(6) + 2 \\implies 3^{50} \\equiv 3^2 = 9 \\equiv 2 \\pmod{7}',
            reason: 'Dividing the exponent by $p - 1 = 6$ (or noting $3^3 = 27 \\equiv -1 \\pmod{7}$) drops the power to $3^2$ at once.',
          },
        ],
        math: [
          'p \\nmid a \\implies a^{p-1} \\equiv 1 \\pmod{p}, \\qquad \\text{and for every } a \\in \\mathbb{Z}:\\; a^p \\equiv a \\pmod{p}',
        ],
        note: 'To evaluate $a^k \\bmod p$ when $p \\nmid a$, reduce the exponent $k$ modulo $p - 1$. In practice, also watch for a smaller divisor of $p - 1$ where the power already hits $\\pm 1 \\pmod{p}$, which shortens the arithmetic further.',
        tag: 'b50-flt',
        chips: [{ text: 'Prime $p \\nmid a$: reduce $k \\bmod (p - 1)$', tone: 'blue', tag: 'b50-flt' }],
      },
      {
        label: '2. Composite modulus n with gcd(a, n) = 1: Euler and Carmichael',
        whyMove: 'When $n$ is composite and $\\gcd(a, n) = 1$, replace $p - 1$ with $\\varphi(n)$, or tighten it further to Carmichael’s $\\lambda(n) = \\operatorname{lcm}_{p^k \\parallel n} \\lambda(p^k)$.',
        lines: [
          {
            math: '\\gcd(a, n) = 1 \\implies a^{\\varphi(n)} \\equiv 1 \\pmod{n} \\quad \\text{and sharper:} \\quad a^{\\lambda(n)} \\equiv 1 \\pmod{n}',
            reason: 'Euler’s Theorem (Thm 5.10) uses the full unit-group order $\\varphi(n)$, while Thm 5.17 uses the exact universal exponent $\\lambda(n)$.',
            highlight: true,
          },
          {
            math: 'n = 100 = 4 \\cdot 25:\\quad \\varphi(100) = 2 \\cdot 20 = 40, \\qquad \\lambda(100) = \\operatorname{lcm}(2, 20) = 20',
            reason: 'Because $2$ divides $20$, every coprime base already satisfies $a^{20} \\equiv 1 \\pmod{100}$, halving Euler’s exponent.',
          },
        ],
        math: [
          '\\gcd(a, n) = 1 \\implies a^{\\varphi(n)} \\equiv 1 \\pmod{n} \\quad\\text{and sharper: }\\; a^{\\lambda(n)} \\equiv 1 \\pmod{n}',
        ],
        note: 'For $n = 100 = 4 \\cdot 25$, Euler’s theorem gives $\\varphi(100) = 40$, whereas Carmichael’s exponent $\\lambda(100) = \\operatorname{lcm}(\\lambda(4), \\lambda(25)) = \\operatorname{lcm}(2, 20) = 20$ already reduces every coprime base to $1$.',
        isKeyManipulation: true,
        tag: 'b50-eul',
        chips: [{ text: '$\\lambda(100) = 20$ improves on $\\varphi(100) = 40$', tone: 'gold', tag: 'b50-eul' }],
      },
      {
        label: '3. Non-coprime base gcd(a, n) > 1: split by CRT or shift',
        whyMove: 'Whenever $\\gcd(a, n) > 1$, stop before applying Euler directly (for instance, $2^{40} \\equiv 1 \\pmod{100}$ fails because $2^{40}$ is even): separate the shared prime factors by CRT so coprime pieces use Euler and shared pieces vanish.',
        lines: [
          {
            math: '2^{100} \\bmod 100:\\quad 100 = 4 \\cdot 25 \\implies 2^{100} \\equiv 0 \\pmod{4}',
            reason: 'Since $100 \\ge 2$, the shared prime power $4 = 2^2$ divides $2^{100}$ immediately.',
          },
          {
            math: '\\gcd(2, 25) = 1,\\; \\varphi(25) = 20 \\implies 2^{100} = (2^{20})^5 \\equiv 1^5 = 1 \\pmod{25}',
            reason: 'Euler’s Theorem applies safely to the coprime factor $25$.',
          },
          {
            math: '2^{100} \\equiv 0 \\pmod{4},\\; 2^{100} \\equiv 1 \\pmod{25} \\xrightarrow{\\text{CRT}} 2^{100} \\equiv 76 \\pmod{100}',
            reason: 'Checking multiples of $25$ plus $1$ ($1, 26, 51, 76$) lands on $76 = 4 \\cdot 19$; alternatively, Lemma 5.15 shifts the exponent directly to $2^{40 + (100 \\bmod 40)} = 2^{60} \\equiv 76 \\pmod{100}$.',
            highlight: true,
          },
        ],
        math: [
          '2^{100} \\bmod 100:\\quad 2^{100} \\equiv 0 \\pmod{4},\\quad 2^{20} \\equiv 1 \\pmod{25} \\implies 2^{100} \\equiv 1 \\pmod{25} \\implies 2^{100} \\equiv 76 \\pmod{100}',
        ],
        note: 'Euler’s theorem does not give $2^{40} \\equiv 1 \\pmod{100}$ because $2^{40}$ is even. Splitting $100 = 4 \\cdot 25$ separates the shared prime: modulo $4$ the power is $0$, modulo $25$ we have $\\gcd(2, 25) = 1$ so Euler applies, and CRT recombines $(0, 1)$ to $76 \\pmod{100}$.\n\nAlternatively, Lemma 5.15 shifts the exponent directly to $2^{40 + (100 \\bmod 40)} = 2^{60} \\equiv 76 \\pmod{100}$.',
        isKeyManipulation: true,
        tag: 'b50-trap',
        chips: [{ text: 'When $\\gcd(a, n) > 1$, split $n$ into prime powers', tone: 'violet', tag: 'b50-trap' }],
      },
      {
        label: '4. Power towers modulo n: work from the bottom up',
        whyMove: 'Find the period of the bottom base $a$ modulo $n$ first, then push the problem one level up by reducing the upper tower $b^c$ modulo that period.',
        lines: [
          {
            math: '\\gcd(a, n) = 1 \\implies a^{b^c} \\bmod n \\text{ is determined by } b^c \\bmod \\varphi(n) \\text{ (or } \\operatorname{ord}_n(a)\\text{)}',
            reason: 'Bases reduce modulo $n$, whereas exponents reduce modulo the multiplicative period of $a$ modulo $n$.',
          },
          {
            math: '7^4 = 2401 \\equiv 1 \\pmod{100} \\implies \\text{need } 7^7 \\bmod 4',
            reason: 'Spotting the exact order $4$ of $7$ modulo $100$ shrinks the upper modulus from $40$ down to $4$.',
          },
          {
            math: '7 \\equiv -1 \\pmod{4} \\implies 7^7 \\equiv (-1)^7 = -1 \\equiv 3 \\pmod{4} \\implies 7^{7^7} \\equiv 7^3 = 343 \\equiv 43 \\pmod{100}',
            reason: 'Substituting the reduced exponent $3$ back into the base power yields the last two digits $43$.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(a, n) = 1 \\implies a^{b^c} \\bmod n \\text{ depends on } b^c \\bmod \\varphi(n) \\text{ (or } \\lambda(n)\\text{)}',
        ],
        note: 'Start with the base modulus and climb upward. For $7^{7^7} \\bmod 100$, note that $7^4 = 2401 \\equiv 1 \\pmod{100}$, so we only need $7^7 \\bmod 4$. Since $7 \\equiv -1 \\pmod{4}$, we get $7^7 \\equiv -1 \\equiv 3 \\pmod{4}$, and hence $7^{7^7} \\equiv 7^3 \\equiv 43 \\pmod{100}$.',
        tag: 'b50-tower',
        chips: [{ text: 'Base mod $n$, then exponent mod period', tone: 'green', tag: 'b50-tower' }],
      },
    ],
    takeaway:
      'Always check $\\gcd(a, n) = 1$ first. For coprime bases, reduce exponents modulo $\\varphi(n)$ or $\\lambda(n)$; when $\\gcd(a, n) > 1$, factor $n$ into prime powers via CRT or use the non-coprime shift in Lemma 5.15.',
    pitfall:
      'Applying $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$ when $\\gcd(a, n) > 1$ (for instance, $2^{\\varphi(10)} = 2^4 = 16 \\equiv 6 \\not\\equiv 1 \\pmod{10}$), or reducing an exponent modulo $n$ instead of $\\varphi(n)$ or $\\lambda(n)$ (for instance, $3^{10} \\equiv 3^{10 \\bmod 4} = 9 \\not\\equiv 1 = 3^{10 \\bmod 10} \\pmod{10}$).',
    relations: [
      { kind: 'motivates', target: '5/lem-5.15' },
      { kind: 'motivates', target: '5/thm-5.1' },
      { kind: 'motivates', target: '5/thm-5.10' },
      { kind: 'motivates', target: '5/thm-5.17' },
    ],
  },
  {
    id: 'bridge-5.1',
    chapter: 5,
    badge: 'Bridge 5.1',
    title: 'Wilson’s Theorem by Inverse Pairing: Why (p − 1)! ≡ −1 (mod p)',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 5.4 & Thm 5.5',
    statement:
      'Wilson’s Theorem states that $(p - 1)! \\equiv -1 \\pmod{p}$ for every prime $p$. Rather than being a coincidence about factorials, it comes from pairing each residue in $\\{1, 2, \\dots, p - 1\\}$ with its modular inverse so that every pair multiplies to $1$, leaving only the two self-inverses $1$ and $p - 1 \\equiv -1$.',
    keyIdea:
      'In $(p - 1)! = 1 \\cdot 2 \\cdots (p - 1)$, every factor $a$ has a unique inverse $a^{-1} \\pmod{p}$. The congruence $a \\equiv a^{-1} \\pmod{p}$ is equivalent to $a^2 \\equiv 1 \\pmod{p}$, which modulo a prime has only the solutions $a \\equiv 1$ and $a \\equiv p - 1$, leaving the product congruent to $1 \\cdot (p - 1) \\equiv -1$.',
    whyItWorks:
      'Primality guarantees that $(a - 1)(a + 1) \\equiv 0 \\pmod{p}$ has only the two roots $a \\equiv \\pm 1$. When $n > 4$ is composite, its proper factors already appear among $1, 2, \\dots, n - 1$, forcing $(n - 1)! \\equiv 0 \\pmod{n}$ instead.',
    steps: [
      {
        label: '1. Inverse pairing for p = 7 and p = 11',
        whyMove: 'Group each interior factor of $(p - 1)!$ with its modular inverse so every interior pair collapses to $1 \\pmod{p}$.',
        lines: [
          {
            math: 'p = 7:\\quad 6! = 1 \\cdot (2 \\cdot 4)(3 \\cdot 5) \\cdot 6 \\equiv 1 \\cdot 1 \\cdot 1 \\cdot (-1) = -1 \\pmod{7}',
            reason: 'Here $2 \\cdot 4 = 8 \\equiv 1$ and $3 \\cdot 5 = 15 \\equiv 1 \\pmod{7}$, leaving only the endpoints $1$ and $6 \\equiv -1$.',
          },
          {
            math: 'p = 11:\\quad 10! = 1 \\cdot (2 \\cdot 6)(3 \\cdot 4)(5 \\cdot 9)(7 \\cdot 8) \\cdot 10 \\equiv 1 \\cdot 1^4 \\cdot (-1) = -1 \\pmod{11}',
            reason: 'The four interior pairs ($12, 12, 45, 56$) are each $1 \\pmod{11}$, collapsing $10!$ directly to $-1 \\pmod{11}$.',
            highlight: true,
          },
        ],
        math: [
          'p = 7:\\quad 6! = 1 \\cdot (2 \\cdot 4) \\cdot (3 \\cdot 5) \\cdot 6 \\equiv 1 \\cdot 1 \\cdot 1 \\cdot (-1) = -1 \\pmod{7}',
          'p = 11:\\quad 10! = 1 \\cdot (2\\cdot 6)(3\\cdot 4)(5\\cdot 9)(7\\cdot 8) \\cdot 10 \\equiv -1 \\pmod{11}',
        ],
        note: 'Modulo $7$, we have $2 \\cdot 4 = 8 \\equiv 1$ and $3 \\cdot 5 = 15 \\equiv 1$. Every residue between $2$ and $p - 2$ cancels with its inverse, leaving only the endpoints $1$ and $p - 1 \\equiv -1$.',
        isKeyManipulation: true,
        tag: 'b51-dance',
        chips: [{ text: 'Interior inverse pairs multiply to $1$', tone: 'blue', tag: 'b51-dance' }],
      },
      {
        label: '2. Why only 1 and p − 1 are self-inverse',
        whyMove: 'Solve $a \\equiv a^{-1} \\pmod{p}$ by factoring $a^2 - 1 = (a - 1)(a + 1)$ so primality via Euclid’s Lemma restricts self-inverses to the endpoints.',
        lines: [
          {
            math: 'a \\equiv a^{-1} \\pmod{p} \\iff a^2 - 1 = (a - 1)(a + 1) \\equiv 0 \\pmod{p}',
            reason: 'Multiplying both sides by $a$ turns the self-inverse condition into a factored quadratic congruence.',
          },
          {
            math: 'p \\mid (a - 1)(a + 1) \\xrightarrow{\\text{Lem 2.6}} p \\mid (a - 1) \\;\\text{ or }\\; p \\mid (a + 1) \\iff a \\in \\{1,\\; p - 1\\}',
            reason: 'For an odd prime $p$, Euclid’s Lemma (Lemma 2.6) leaves no interior residue in $\\{2, \\dots, p - 2\\}$ self-inverse, giving $(p - 3)/2$ disjoint pairs (and $p = 2$ gives $1! = 1 \\equiv -1 \\pmod{2}$ directly).',
            highlight: true,
          },
        ],
        math: [
          'a \\equiv a^{-1} \\pmod{p} \\iff a^2 - 1 = (a - 1)(a + 1) \\equiv 0 \\pmod{p} \\iff a \\in \\{1,\\; p - 1\\}',
        ],
        note: 'For $p = 2$, $1! = 1 \\equiv -1 \\pmod{2}$ holds directly. For an odd prime $p$, Euclid’s Lemma (Lemma 2.6) forces $p \\mid (a - 1)$ or $p \\mid (a + 1)$, so every residue in $\\{2, \\dots, p - 2\\}$ is distinct from its inverse, giving $(p - 3)/2$ disjoint pairs.',
        tag: 'b51-self',
        chips: [{ text: 'Self-inverses mod $p$: only $\\pm 1$', tone: 'gold', tag: 'b51-self' }],
      },
      {
        label: '3. Folding (p − 1)! in half to construct a square root of −1',
        whyMove: 'Pair each $k \\le (p - 1)/2$ with its mirror image $p - k \\equiv -k \\pmod{p}$ instead of its inverse so $(p - 1)!$ turns into a signed square.',
        lines: [
          {
            math: '(p - 1)! = \\prod_{k=1}^{(p-1)/2} k(p - k) \\equiv \\prod_{k=1}^{(p-1)/2} k(-k) = (-1)^{(p-1)/2} \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\pmod{p}',
            reason: 'Pulling out one minus sign from each of the $(p - 1)/2$ pairs turns the two halves of $(p - 1)!$ into a square.',
          },
          {
            math: 'p \\equiv 1 \\pmod{4} \\implies (-1)^{(p-1)/2} = +1 \\implies \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\equiv (p - 1)! \\equiv -1 \\pmod{p}',
            reason: 'When $4 \\mid (p - 1)$, the sign becomes $+1$, handing us the explicit root $x = ((p - 1)/2)!$ of $x^2 \\equiv -1 \\pmod{p}$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Odd prime } p:\\; (p - 1)! = \\prod_{k=1}^{(p-1)/2} k(p - k) \\equiv (-1)^{(p-1)/2} \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\equiv -1 \\pmod{p}',
          'p \\equiv 1 \\pmod{4} \\implies \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\equiv -1 \\pmod{p}',
        ],
        note: 'Replacing the upper factor $p - k$ by $-k \\pmod{p}$ pairs the two halves of $(p - 1)!$. When $p \\equiv 1 \\pmod{4}$, the sign $(-1)^{(p-1)/2}$ is $+1$, so $x = ((p - 1)/2)!$ explicitly solves $x^2 \\equiv -1 \\pmod{p}$.',
        isKeyManipulation: true,
        tag: 'b51-half',
        chips: [{ text: '$((p-1)/2)!$ solves $x^2 \\equiv -1 \\pmod{p}$', tone: 'violet', tag: 'b51-half' }],
      },
      {
        label: '4. Composite moduli: why (n − 1)! ≡ 0 for every composite n > 4',
        whyMove: 'Split composite $n = ab$ using its smallest prime factor $a$: separate distinct factors ($a < b$) from squares of a prime ($n = a^2$) to spot where $n = 4$ is the unique exception.',
        lines: [
          {
            math: 'a := \\text{smallest prime } \\mid n,\\; b := \\frac{n}{a}: \\qquad 1 < a < b < n \\implies a, b \\text{ distinct in } \\{1, \\dots, n - 1\\} \\implies ab \\mid (n - 1)!',
            reason: 'Whenever $a \\ne b$, both factors appear separately inside the factorial product $(n - 1)!$.',
          },
          {
            math: 'a = b \\; (n = a^2):\\quad a \\ge 3 \\implies 1 < a < 2a < a^2 = n \\implies a \\cdot (2a) \\mid (n - 1)! \\implies n \\mid (n - 1)!',
            reason: 'Since $a$ is prime and $a \\ge 3$, both $a$ and $2a$ fit strictly below $a^2$, supplying two factors of $a$.',
            highlight: true,
          },
          {
            math: 'n = 4 = 2^2:\\quad 2a = 4 \\not< 4 \\implies 3! = 6 \\equiv 2 \\not\\equiv 0 \\pmod{4}',
            reason: 'Only at $n = 4$ does $2a$ reach $n$, leaving $n = 4$ as the sole composite integer with $(n - 1)! \\not\\equiv 0 \\pmod{n}$.',
          },
        ],
        math: [
          'n = ab \\; (1 < a < b < n) \\implies ab \\mid (n - 1)!; \\qquad n = p^2 \\; (p \\ge 3) \\implies p \\cdot (2p) \\mid (n - 1)!',
        ],
        note: 'Take $a$ to be the smallest prime factor of composite $n$ and set $b = n/a$. If $a < b$, then $a$ and $b$ appear as distinct factors in $(n - 1)!$, so $n = ab \\mid (n - 1)!$.\n\nOtherwise $n = a^2$ with $a$ prime. For $a \\ge 3$, we have $a < 2a < a^2$, placing both $a$ and $2a$ inside $(n - 1)!$. That leaves $n = 4$ as the sole exception, since $2a = 4$ is not less than $4$.',
        tag: 'b51-comp',
        chips: [{ text: 'Composite $n > 4 \\implies (n - 1)! \\equiv 0$', tone: 'green', tag: 'b51-comp' }],
      },
    ],
    takeaway:
      'Wilson’s Theorem is inverse pairing modulo a prime; folding $(p - 1)!$ via $p - k \\equiv -k$ gives the explicit solution $x = ((p - 1)/2)!$ to $x^2 \\equiv -1 \\pmod{p}$ whenever $p \\equiv 1 \\pmod{4}$.',
    pitfall:
      'Overlooking the single composite exception $n = 4$: $(4 - 1)! = 6 \\equiv 2 \\not\\equiv 0 \\pmod{4}$, whereas every composite $n \\ge 6$ satisfies $(n - 1)! \\equiv 0 \\pmod{n}$.',
    relations: [
      { kind: 'motivates', target: '5/thm-5.4' },
      { kind: 'motivates', target: '5/thm-5.5' },
    ],
  },
];
