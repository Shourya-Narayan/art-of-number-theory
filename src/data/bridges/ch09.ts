import type { ProofItemData } from '../types';

export const CH09_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-9.0',
    chapter: 9,
    badge: 'Bridge 9.0',
    title: 'Multiplicative Order as a Spinning Clock & Primitive Roots as Full Generators',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 9.1 & Thm 9.8',
    statement:
      'Euler’s Theorem promises $a^{\\varphi(m)} \\equiv 1 \\pmod{m}$, but $a$ often returns to $1$ MUCH sooner! The **multiplicative order** $\\operatorname{ord}_m(a)$ is the **exact** shortest return time $k \\ge 1$ with $a^k \\equiv 1 \\pmod{m}$. When that return time equals the maximum possible $\\varphi(m)$, $a$ is a **primitive root**; its powers visit EVERY coprime residue mod $m$!',
    keyIdea:
      'Think of $\\operatorname{ord}_m(a)$ as the exact circumference of the loop traced by $1, a, a^2, a^3, \\dots \\pmod{m}$. You can ONLY land back on $1$ at exact multiples of the circumference ($a^N \\equiv 1 \\iff \\operatorname{ord}_m(a) \\mid N$)!',
    whyItWorks:
      'This single divisibility rule ($a^N \\equiv 1 \\iff d \\mid N$) is the Swiss Army knife of Olympiad number theory: whenever you see $p \\mid (a^n - 1)$ or $p \\mid (a^n + 1)$, reading off $\\operatorname{ord}_p(a)$ immediately forces prime $p$ into a sharp congruence like $p \\equiv 1 \\pmod{2^{k+1}}$!',
    steps: [
      {
        label: '1. Order Divides Every Exponent That Hits 1',
        math: [
          'd := \\operatorname{ord}_m(a): \\qquad a^N \\equiv 1 \\pmod{m} \\iff d \\mid N \\qquad (\\text{in particular } d \\mid \\varphi(m))',
        ],
        note: 'Write $N = qd + r$ with $0 \\le r < d$: then $1 \\equiv a^N = (a^d)^q a^r \\equiv a^r \\pmod{m}$. Since $d$ is the SMALLEST positive power giving $1$, we MUST have $r = 0$, proving $d \\mid N$ in two lines!',
        isKeyManipulation: true,
        tag: 'b90-div',
        chips: [{ text: '$a^N \\equiv 1 \\iff \\operatorname{ord}_m(a) \\mid N$', tone: 'blue', tag: 'b90-div' }],
      },
      {
        label: '2. The Half-Step Minus-One Trick (a^(2ᵏ) ≡ −1 Locks Exact Order 2ᵏ⁺¹)',
        math: [
          'a^{2^k} \\equiv -1 \\pmod{p} \\; (p \\text{ odd}) \\implies a^{2^{k+1}} \\equiv 1,\\; a^{2^k} \\not\\equiv 1 \\implies \\operatorname{ord}_p(a) = 2^{k+1}',
        ],
        note: 'This is the secret behind Fermat prime divisors! Because every proper divisor of $2^{k+1}$ divides $2^k$, seeing $a^{2^k} \\equiv -1 \\not\\equiv 1 \\pmod{p}$ kills EVERY smaller divisor at once and locks $\\operatorname{ord}_p(a) = 2^{k+1} \\mid (p - 1)$!',
        isKeyManipulation: true,
        tag: 'b90-neg1',
        chips: [{ text: '$a^{2^k} \\equiv -1 \\implies 2^{k+1} \\mid (p - 1)$', tone: 'gold', tag: 'b90-neg1' }],
      },
      {
        label: '3. Primitive Roots Turn Multiplication Into Addition (Discrete Logs)',
        math: [
          'g \\text{ primitive root mod } p \\implies \\{g^0 \\bmod p,\\; g^1 \\bmod p,\\; \\dots,\\; g^{p-2} \\bmod p\\} = \\{1, 2, \\dots, p - 1\\}',
        ],
        note: 'Once $g$ generates every nonzero residue mod $p$, writing $x = g^u$ and $y = g^v$ turns $x^k \\equiv y \\pmod{p}$ into the ordinary linear congruence $ku \\equiv v \\pmod{p - 1}$; immediately telling you how many $k$-th roots exist!',
        tag: 'b90-pr',
        chips: [{ text: '$g^u \\cdot g^v = g^{u+v \\bmod (p-1)}$', tone: 'violet', tag: 'b90-pr' }],
      },
      {
        label: '4. Fast Test to Confirm g Is a Primitive Root mod p',
        math: [
          '\\text{For } p \\nmid g:\\quad g \\text{ is a primitive root mod } p \\iff g^{(p-1)/q} \\not\\equiv 1 \\pmod{p} \\text{ for every prime } q \\mid (p - 1)',
        ],
        note: 'You NEVER need to test all $p - 1$ powers! If $\\operatorname{ord}_p(g)$ were strictly smaller than $p - 1$, it would divide $(p - 1)/q$ for at least one prime factor $q \\mid (p - 1)$. Checking just those few prime quotients suffices!',
        tag: 'b90-test',
        chips: [{ text: 'Test only $(p - 1)/q$ for prime $q \\mid (p-1)$', tone: 'green', tag: 'b90-test' }],
      },
    ],
    takeaway:
      'Translate $a^N \\equiv 1 \\pmod{p}$ into $\\operatorname{ord}_p(a) \\mid \\gcd(N, p - 1)$, use $a^{2^k} \\equiv -1$ to lock exact order $2^{k+1}$, and use primitive roots to linearize power congruences.',
    pitfall:
      'Assuming $a^k \\equiv 1 \\pmod{p}$ means $\\operatorname{ord}_p(a) = k$! It ONLY means $\\operatorname{ord}_p(a) \\mid k$; you must also rule out proper divisors of $k$!',
    relations: [
      { kind: 'appliesTo', target: '9/l1.5' },
      { kind: 'motivates', target: '9/def-9.1' },
      { kind: 'motivates', target: '9/thm-9.2' },
      { kind: 'motivates', target: '9/thm-9.8' },
    ],
  },
  {
    id: 'bridge-9.1',
    chapter: 9,
    badge: 'Bridge 9.1',
    title: 'How to Evaluate Any Legendre Symbol Like a Calculator (QR Playbook)',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 9.11 & Thm 9.15',
    statement:
      'The **Legendre symbol** $\\left(\\frac{a}{p}\\right)$ (for odd prime $p$) is simply a $+1 / -1 / 0$ indicator asking whether $x^2 \\equiv a \\pmod{p}$ has a solution. Using just **four pocket moves** (Reduce, Factor, Supplements for $-1$ and $2$, and Flip via Quadratic Reciprocity), you can evaluate ANY Legendre symbol by hand in 15 seconds!',
    keyIdea:
      'Treat $\\left(\\frac{a}{p}\\right)$ like the Euclidean algorithm with a sign tracker: reduce the top mod the bottom, pull out squares (they equal $+1$) and factors of $-1$ or $2$, then flip when both are odd primes; negating ONLY if BOTH primes are $3 \\pmod{4}$!',
    whyItWorks:
      'Wait: why are squares $+1$ and why does $\\left(\\frac{ab}{p}\\right) = \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right)$? Because with a primitive root $g$, QRs are EVEN powers of $g$ and QNRs are ODD powers; so multiplying two residues just adds exponents mod $2$ (even + even = even, odd + odd = even, even + odd = odd)!',
    steps: [
      {
        label: '1. Move 1 & 2: Reduce Top mod p and Strip Squares',
        math: [
          'a \\equiv b \\pmod{p} \\implies \\left(\\frac{a}{p}\\right) = \\left(\\frac{b}{p}\\right), \\qquad \\left(\\frac{k^2 c}{p}\\right) = \\left(\\frac{c}{p}\\right) \\quad (p \\nmid k)',
        ],
        note: 'Always check negative residues FIRST! For $\\left(\\frac{71}{73}\\right)$, replacing $71$ with $-2 \\pmod{73}$ skips flipping altogether. And any square factor ($4, 9, 16, 25$) simply vanishes as $+1$!',
        tag: 'b91-red',
        chips: [{ text: 'Reduce top (try negatives!) & drop squares', tone: 'blue', tag: 'b91-red' }],
      },
      {
        label: '2. Move 3: The Two Instant Supplements (−1 and 2)',
        math: [
          '\\left(\\frac{-1}{p}\\right) = \\begin{cases} +1 & p \\equiv 1 \\pmod{4} \\\\ -1 & p \\equiv 3 \\pmod{4} \\end{cases}, \\qquad \\left(\\frac{2}{p}\\right) = \\begin{cases} +1 & p \\equiv \\pm 1 \\pmod{8} \\\\ -1 & p \\equiv \\pm 3 \\pmod{8} \\end{cases}',
        ],
        note: 'Memory hook: $-1$ checks mod $4$ ($1$ is $+$, $3$ is $-$); $2$ checks mod $8$; the outer pair $\\{1, 7\\} \\equiv \\pm 1$ is $+1$, while the middle pair $\\{3, 5\\} \\equiv \\pm 3$ is $-1$!',
        isKeyManipulation: true,
        tag: 'b91-supp',
        chips: [{ text: '$-1$: mod $4$; $\\;2$: $\\pm 1$ vs $\\pm 3 \\pmod{8}$', tone: 'gold', tag: 'b91-supp' }],
      },
      {
        label: '3. Move 4: Quadratic Reciprocity Flip',
        math: [
          '\\left(\\frac{q}{p}\\right) = \\begin{cases} -\\left(\\frac{p}{q}\\right) & \\text{if } p \\equiv q \\equiv 3 \\pmod{4}, \\\\ +\\left(\\frac{p}{q}\\right) & \\text{otherwise (at least one } \\equiv 1 \\pmod{4}\\text{)} \\end{cases}',
        ],
        note: 'Almost every flip keeps the SAME sign! You ONLY attach a minus sign when BOTH odd primes sit at $3 \\pmod{4}$ (like $3$ and $7$, or $7$ and $11$).',
        isKeyManipulation: true,
        tag: 'b91-qr',
        chips: [{ text: 'Flip sign ONLY if both $\\equiv 3 \\pmod{4}$', tone: 'violet', tag: 'b91-qr' }],
      },
      {
        label: '4. Live 10-Second Walkthrough: (29 / 53)',
        math: [
          '\\left(\\frac{29}{53}\\right) \\stackrel{\\text{QR}}{=}\\left(\\frac{53}{29}\\right) = \\left(\\frac{-5}{29}\\right) = \\left(\\frac{-1}{29}\\right)\\left(\\frac{5}{29}\\right) = (+1)\\left(\\frac{29}{5}\\right) = \\left(\\frac{4}{5}\\right) = +1',
        ],
        note: 'Look how fast that collapsed: $29 \\equiv 1 \\pmod{4}$ flips cleanly with $+$, $53 \\equiv -5 \\pmod{29}$, $29 \\equiv 1 \\pmod{4}$ kills $(-1/29) = +1$, $5 \\equiv 1 \\pmod{4}$ flips cleanly again, and $4 = 2^2$ gives $+1$!',
        tag: 'b91-ex',
        chips: [{ text: '$x^2 \\equiv 29 \\pmod{53}$ is solvable!', tone: 'green', tag: 'b91-ex' }],
      },
    ],
    takeaway:
      'Run the 4-move loop: Reduce (using negative residues!) $\\to$ Factor & drop squares $\\to$ Evaluate $(-1/p)$ and $(2/p)$ $\\to$ Flip odd primes (negating ONLY when both are $3 \\pmod{4}$).',
    pitfall:
      'Flipping a composite numerator without factoring it first; unless you explicitly switch to the Jacobi symbol (Thm 9.20), where $\\left(\\frac{a}{n}\\right) = +1$ does NOT guarantee $x^2 \\equiv a \\pmod{n}$ is solvable!',
    relations: [
      { kind: 'motivates', target: '9/def-9.11' },
      { kind: 'motivates', target: '9/thm-9.14' },
      { kind: 'motivates', target: '9/thm-9.15' },
      { kind: 'motivates', target: '9/thm-9.20' },
    ],
  },
];
