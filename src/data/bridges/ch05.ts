import type { ProofItemData } from '../types';

export const CH05_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-5.0',
    chapter: 5,
    badge: 'Bridge 5.0',
    title: 'Fermat vs. Euler vs. Carmichael: Choosing the Right Exponent Reducer',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 5.1 & Thm 5.10',
    statement:
      'Chapter 5 hands you four power-reduction theorems: **Fermat’s Little Theorem** ($a^{p-1} \\equiv 1$), **Euler’s Theorem** ($a^{\\varphi(n)} \\equiv 1$), **Carmichael’s $\\lambda(n)$** ($a^{\\lambda(n)} \\equiv 1$), and the **Non-Coprime Euler Lasso** (Lem 5.15). Beginners constantly mix up WHICH one applies: here is the 4-second decision tree.',
    keyIdea:
      'Always ask TWO questions in order: **(1) Is $\\gcd(a, n) = 1$?** and **(2) Is $n$ prime or composite?** Coprime + prime $\\to$ Fermat; coprime + composite $\\to$ Euler/Carmichael; NOT coprime $\\to$ split by CRT or use the Euler Lasso!',
    whyItWorks:
      'When $\\gcd(a, n) = 1$, powers $1, a, a^2, \\dots \\pmod{n}$ form a pure circle with NO tail, returning cleanly to $1$ after a divisor of $\\varphi(n)$ steps. When $\\gcd(a, n) > 1$, powers can NEVER return to $1$; instead they walk down a short tail into a closed loop (the Euler Lasso)!',
    steps: [
      {
        label: '1. Prime Modulus p: Fermat’s Little Theorem',
        math: [
          'p \\nmid a \\implies a^{p-1} \\equiv 1 \\pmod{p}, \\qquad \\text{and for ALL } a \\in \\mathbb{Z}:\\; a^p \\equiv a \\pmod{p}',
        ],
        note: 'To compute $a^E \\bmod p$ when $p \\nmid a$, simply shrink the exponent $E \\bmod (p - 1)$! Even faster: watch for small anchors like $a^k \\equiv -1$ or $+1$ that cut the period even shorter than $p - 1$.',
        tag: 'b50-flt',
        chips: [{ text: 'Prime $p \\nmid a$: reduce $E \\bmod (p - 1)$', tone: 'blue', tag: 'b50-flt' }],
      },
      {
        label: '2. Composite Modulus n with gcd(a, n) = 1: Euler & Carmichael',
        math: [
          '\\gcd(a, n) = 1 \\implies a^{\\varphi(n)} \\equiv 1 \\pmod{n} \\quad\\text{and sharper: }\\; a^{\\lambda(n)} \\equiv 1 \\pmod{n}',
        ],
        note: 'For $n = 100 = 4 \\cdot 25$, Euler gives $\\varphi(100) = 40$, while Carmichael’s $\\lambda(100) = \\operatorname{lcm}(\\varphi(4), \\varphi(25)) = \\operatorname{lcm}(2, 20) = 20$ cuts the work in HALF automatically!',
        isKeyManipulation: true,
        tag: 'b50-eul',
        chips: [{ text: '$\\lambda(100) = 20$ beats $\\varphi(100) = 40$', tone: 'gold', tag: 'b50-eul' }],
      },
      {
        label: '3. The Trap When gcd(a, n) > 1: Split via CRT or Lasso',
        math: [
          '2^{100} \\bmod 100:\\quad 2^{100} \\equiv 0 \\pmod{4},\\quad 2^{20} \\equiv 1 \\pmod{25} \\implies 2^{100} \\equiv 1 \\pmod{25} \\implies 2^{100} \\equiv 76 \\pmod{100}',
        ],
        note: 'NEVER apply $2^{40} \\equiv 1 \\pmod{100}$, that is FALSE because $2^{40}$ is even! Instead split $100 = 4 \\times 25$: mod $4$ vanishes immediately ($0$), mod $25$ IS coprime so Euler works ($1$), and CRT stitches $(0, 1)$ straight to $76$!',
        isKeyManipulation: true,
        tag: 'b50-trap',
        chips: [{ text: 'Not coprime? Split $n$ into coprime powers!', tone: 'violet', tag: 'b50-trap' }],
      },
      {
        label: '4. Power Towers a^(b^c) mod n: Peel From the Bottom Up',
        math: [
          '\\gcd(a, n) = 1 \\implies a^{b^c} \\bmod n \\text{ needs } b^c \\bmod \\varphi(n) \\text{ (or } \\lambda(n)\\text{)}',
        ],
        note: 'Work from the bottom modulus upward: to find $7^{7^7} \\bmod 100$, first find the cycle of $7$ mod $100$ ($7^4 \\equiv 1$, period $4$), THEN reduce the upper exponent $7^7$ modulo $4$ ($\\equiv 3$), and plug back in ($7^3 \\equiv 43$)!',
        tag: 'b50-tower',
        chips: [{ text: 'Base mod $n$ → Exp mod period', tone: 'green', tag: 'b50-tower' }],
      },
    ],
    takeaway:
      'Check $\\gcd(a, n) = 1$ FIRST! If coprime, reduce exponents modulo $\\varphi(n)$ or $\\lambda(n)$; if NOT coprime, factor $n$ into prime powers via CRT or apply the Euler Lasso.',
    pitfall:
      'Claiming $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$ when $\\gcd(a, n) > 1$ (e.g., $2^{\\varphi(10)} = 2^4 = 16 \\not\\equiv 1 \\pmod{10}$!).',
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
    title: 'Wilson’s Theorem by Pairing Inverses: Why (p − 1)! ≡ −1 Makes Instant Sense',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 5.4 & Thm 5.5',
    statement:
      'At first glance, **Wilson’s Theorem** $(p - 1)! \\equiv -1 \\pmod{p}$ feels like a coincidence about factorials. In reality, it is a pure **partner-cancellation dance**: almost every number in $\\{1, 2, \\dots, p - 1\\}$ pairs up with a distinct modular inverse to multiply to $1$, leaving ONLY the two lonely self-inverses $1$ and $p - 1 \\equiv -1$!',
    keyIdea:
      'Inside $(p - 1)! = 1 \\cdot 2 \\cdots (p - 1)$, every element $a$ has a unique inverse $a^{-1} \\pmod{p}$. Solving $a \\equiv a^{-1} \\iff a^2 \\equiv 1 \\pmod{p}$ leaves ONLY $a = 1$ and $a = p - 1$ unpaired, so the whole product collapses to $1 \\cdot (p - 1) \\equiv -1$!',
    whyItWorks:
      'Primality is the lock that makes $a^2 - 1 = (a - 1)(a + 1) \\equiv 0 \\pmod{p}$ have ONLY two roots ($\\pm 1$). For composite $n > 4$, the factors of $n$ already sit inside $(n - 1)!$, smashing $(n - 1)! \\equiv 0 \\pmod{n}$ instead of $-1$!',
    steps: [
      {
        label: '1. Watch the Pairing Dance Live for p = 7 and p = 11',
        math: [
          'p = 7:\\quad 6! = 1 \\cdot (2 \\cdot 4) \\cdot (3 \\cdot 5) \\cdot 6 \\equiv 1 \\cdot 1 \\cdot 1 \\cdot (-1) = -1 \\pmod{7}',
          'p = 11:\\quad 10! = 1 \\cdot (2\\cdot 6)(3\\cdot 4)(5\\cdot 9)(7\\cdot 8) \\cdot 10 \\equiv -1 \\pmod{11}',
        ],
        note: 'Check each pair modulo $7$: $2 \\cdot 4 = 8 \\equiv 1$ and $3 \\cdot 5 = 15 \\equiv 1$! All interior factors evaporate into $1$, leaving ONLY the endpoints $1$ and $p - 1 \\equiv -1$ standing at the end!',
        isKeyManipulation: true,
        tag: 'b51-dance',
        chips: [{ text: 'Interior pairs multiply to $1$', tone: 'blue', tag: 'b51-dance' }],
      },
      {
        label: '2. Why Only 1 and p − 1 Stand Alone',
        math: [
          'a \\equiv a^{-1} \\pmod{p} \\iff a^2 - 1 = (a - 1)(a + 1) \\equiv 0 \\pmod{p} \\iff a \\in \\{1,\\; p - 1\\}',
        ],
        note: 'For $p = 2$, $1! = 1 \\equiv -1 \\pmod{2}$ holds trivially. For an odd prime $p$, Euclid’s Lemma forces $p \\mid (a - 1)$ or $p \\mid (a + 1)$, so every other residue $a \\in \\{2, \\dots, p - 2\\}$ is strictly distinct from its inverse $a^{-1}$, forming $(p - 3)/2$ clean pairs!',
        tag: 'b51-self',
        chips: [{ text: 'Self-inverses mod $p$: only $\\pm 1$', tone: 'gold', tag: 'b51-self' }],
      },
      {
        label: '3. Fold (p − 1)! in Half to Get ((p − 1)/2)!² (Square Roots of −1!)',
        math: [
          '\\text{Odd prime } p:\\; (p - 1)! = \\prod_{k=1}^{(p-1)/2} k(p - k) \\equiv (-1)^{(p-1)/2} \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\equiv -1 \\pmod{p}',
          'p \\equiv 1 \\pmod{4} \\implies \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\equiv -1 \\pmod{p}',
        ],
        note: 'For an odd prime $p$, replacing the top half $p - k$ with $-k \\pmod{p}$ folds Wilson’s factorial cleanly in half! When $p \\equiv 1 \\pmod{4}$, the sign $(-1)^{(p-1)/2} = +1$ vanishes and hands you an EXPLICIT square root of $-1$ modulo $p$!',
        isKeyManipulation: true,
        tag: 'b51-half',
        chips: [{ text: '$((p-1)/2)!$ solves $x^2 \\equiv -1 \\pmod{p}$', tone: 'violet', tag: 'b51-half' }],
      },
      {
        label: '4. Composite Check: Why (n − 1)! ≡ 0 for Every Composite n > 4',
        math: [
          'n = ab \\; (1 < a < b < n) \\implies ab \\mid (n - 1)!; \\qquad n = p^2 \\; (p \\ge 3) \\implies p \\cdot (2p) \\mid (n - 1)!',
        ],
        note: 'Every composite $n > 4$ hides its own factors inside $\\{1, \\dots, n - 1\\}$, forcing $(n - 1)! \\equiv 0 \\pmod{n}$. Only the tiny exception $n = 4$ gives $3! = 6 \\equiv 2 \\pmod{4}$, because $2p = 4$ is NOT smaller than $n = 4$!',
        tag: 'b51-comp',
        chips: [{ text: 'Composite $n > 4 \\implies (n - 1)! \\equiv 0$', tone: 'green', tag: 'b51-comp' }],
      },
    ],
    takeaway:
      'Wilson’s Theorem is inverse pairing leaving $\\pm 1$ unpaired; folding $(p - 1)!$ via $p - k \\equiv -k$ immediately produces the explicit solution $x = ((p - 1)/2)!$ to $x^2 \\equiv -1 \\pmod{p}$ for primes $p \\equiv 1 \\pmod{4}$.',
    pitfall:
      'Forgetting the single composite exception $n = 4$: $(4 - 1)! = 6 \\equiv 2 \\not\\equiv 0 \\pmod{4}$, whereas every composite $n \\ge 6$ satisfies $(n - 1)! \\equiv 0 \\pmod{n}$.',
    relations: [
      { kind: 'motivates', target: '5/thm-5.4' },
      { kind: 'motivates', target: '5/thm-5.5' },
    ],
  },
];
