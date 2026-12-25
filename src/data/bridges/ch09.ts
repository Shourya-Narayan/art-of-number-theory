import type { ProofItemData } from '../types';

export const CH09_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-9.0',
    chapter: 9,
    badge: 'Bridge 9.0',
    title: 'Multiplicative Order and Primitive Roots',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 9.1 & Thm 9.8',
    statement:
      'Euler’s Theorem (Thm 5.10) shows $a^{\\varphi(m)} \\equiv 1 \\pmod{m}$ whenever $\\gcd(a, m) = 1$, though $a$ often returns to $1$ earlier. The **multiplicative order** $\\operatorname{ord}_m(a)$ is the smallest positive integer $k$ with $a^k \\equiv 1 \\pmod{m}$. When $\\operatorname{ord}_m(a) = \\varphi(m)$, we call $a$ a **primitive root** modulo $m$, meaning its powers generate all $\\varphi(m)$ reduced residues.',
    keyIdea:
      'The powers $1, a, a^2, \\dots \\pmod{m}$ form a cycle of exact length $d = \\operatorname{ord}_m(a)$, so $a^N \\equiv 1 \\pmod{m}$ holds if and only if $d \\mid N$.',
    whyItWorks:
      'Divisibility of exponents ($a^N \\equiv 1 \\iff d \\mid N$) links divisibility of expressions like $a^n - 1$ or $a^n + 1$ directly to the prime $p$: knowing $\\operatorname{ord}_p(a)$ forces $\\operatorname{ord}_p(a) \\mid (p - 1)$, restricting $p$ modulo $\\operatorname{ord}_p(a)$.',
    steps: [
      {
        label: '1. Order divides every exponent that gives 1',
        math: [
          'd := \\operatorname{ord}_m(a): \\qquad a^N \\equiv 1 \\pmod{m} \\iff d \\mid N \\qquad (\\text{in particular } d \\mid \\varphi(m))',
        ],
        note: 'Write $N = qd + r$ with $0 \\le r < d$. Then $1 \\equiv a^N = (a^d)^q a^r \\equiv a^r \\pmod{m}$. By minimality of $d$, we must have $r = 0$, so $d \\mid N$. Taking $N = \\varphi(m)$ gives $d \\mid \\varphi(m)$.',
        isKeyManipulation: true,
        tag: 'b90-div',
        chips: [{ text: '$a^N \\equiv 1 \\iff \\operatorname{ord}_m(a) \\mid N$', tone: 'blue', tag: 'b90-div' }],
      },
      {
        label: '2. Pinning down order 2ᵏ⁺¹ from a^(2ᵏ) ≡ −1',
        math: [
          'a^{2^k} \\equiv -1 \\pmod{p} \\; (p \\text{ odd}) \\implies a^{2^{k+1}} \\equiv 1,\\; a^{2^k} \\not\\equiv 1 \\implies \\operatorname{ord}_p(a) = 2^{k+1}',
        ],
        note: 'Squaring gives $a^{2^{k+1}} \\equiv 1 \\pmod{p}$, and $a^{2^k} \\equiv -1 \\pmod{p}$ implies $p \\nmid a$, so $\\operatorname{ord}_p(a) \\mid 2^{k+1}$. Every proper divisor of $2^{k+1}$ divides $2^k$, yet $a^{2^k} \\equiv -1 \\not\\equiv 1 \\pmod{p}$ (since $p$ is odd). Hence $\\operatorname{ord}_p(a) = 2^{k+1}$, forcing $2^{k+1} \\mid (p - 1)$.',
        isKeyManipulation: true,
        tag: 'b90-neg1',
        chips: [{ text: '$a^{2^k} \\equiv -1 \\implies 2^{k+1} \\mid (p - 1)$', tone: 'gold', tag: 'b90-neg1' }],
      },
      {
        label: '3. Primitive roots turn multiplication into addition modulo p − 1',
        math: [
          'g \\text{ primitive root mod } p \\implies \\{g^0 \\bmod p,\\; g^1 \\bmod p,\\; \\dots,\\; g^{p-2} \\bmod p\\} = \\{1, 2, \\dots, p - 1\\}',
        ],
        note: 'When $g$ generates $(\\mathbb{Z}/p\\mathbb{Z})^\\times$, writing $x \\equiv g^u$ and $y \\equiv g^v \\pmod{p}$ converts a power congruence $x^k \\equiv y \\pmod{p}$ into the linear congruence $ku \\equiv v \\pmod{p - 1}$, determining both solvability and root count.',
        tag: 'b90-pr',
        chips: [{ text: '$g^u \\cdot g^v \\equiv g^{u+v \\bmod (p-1)} \\pmod{p}$', tone: 'violet', tag: 'b90-pr' }],
      },
      {
        label: '4. Testing whether g is a primitive root mod p',
        math: [
          '\\text{For } p \\nmid g:\\quad g \\text{ is a primitive root mod } p \\iff g^{(p-1)/q} \\not\\equiv 1 \\pmod{p} \\text{ for every prime } q \\mid (p - 1)',
        ],
        note: 'You do not need to test all $p - 1$ powers. If $\\operatorname{ord}_p(g) < p - 1$, then $\\operatorname{ord}_p(g)$ is a proper divisor of $p - 1$ and hence divides $(p - 1)/q$ for some prime $q \\mid (p - 1)$. Checking those prime quotients suffices.',
        tag: 'b90-test',
        chips: [{ text: 'Test $(p - 1)/q$ for each prime $q \\mid (p - 1)$', tone: 'green', tag: 'b90-test' }],
      },
    ],
    takeaway:
      'Translate $a^N \\equiv 1 \\pmod{p}$ into $\\operatorname{ord}_p(a) \\mid \\gcd(N, p - 1)$, use $a^{2^k} \\equiv -1$ to pin down exact order $2^{k+1}$, and use primitive roots to convert power congruences into linear congruences modulo $p - 1$.',
    pitfall:
      'Concluding $\\operatorname{ord}_p(a) = k$ from $a^k \\equiv 1 \\pmod{p}$ alone overreaches: that congruence proves only $\\operatorname{ord}_p(a) \\mid k$ until every proper divisor of $k$ is ruled out.\n\nKeep in mind too that most composite moduli lack primitive roots: whenever $m \\notin \\{1, 2, 4, p^k, 2p^k\\}$, Theorem 9.9 guarantees no unit modulo $m$ ever reaches order $\\varphi(m)$.',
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
    title: 'Evaluating Legendre Symbols with Quadratic Reciprocity',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 9.11 & Thm 9.15',
    statement:
      'For an odd prime $p$, the **Legendre symbol** $\\left(\\frac{a}{p}\\right) \\in \\{-1, 0, 1\\}$ records whether $x^2 \\equiv a \\pmod{p}$ is solvable ($+1$ for a nonzero square, $-1$ for a non-square, $0$ if $p \\mid a$). Four routine steps (reduction, factoring, the supplements for $-1$ and $2$, and Quadratic Reciprocity) evaluate any Legendre symbol systematically.',
    keyIdea:
      'Evaluate $\\left(\\frac{a}{p}\\right)$ like the Euclidean algorithm with a sign tracker: reduce the numerator modulo $p$, drop square factors, evaluate $-1$ and $2$ via the supplements, and flip odd primes, changing sign only when both are $3 \\pmod{4}$.',
    whyItWorks:
      'With a primitive root $g$ modulo $p$, quadratic residues are the even powers of $g$ and non-residues are the odd powers. Multiplying two residues adds their exponents modulo $2$, which explains both $\\left(\\frac{ab}{p}\\right) = \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right)$ and why square factors contribute $+1$.',
    steps: [
      {
        label: '1. Reduce the numerator modulo p and drop square factors',
        math: [
          'a \\equiv b \\pmod{p} \\implies \\left(\\frac{a}{p}\\right) = \\left(\\frac{b}{p}\\right), \\qquad \\left(\\frac{k^2 c}{p}\\right) = \\left(\\frac{c}{p}\\right) \\quad (p \\nmid k)',
        ],
        note: 'Using small negative residues often saves a flip: for $\\left(\\frac{71}{73}\\right)$, replacing $71$ by $-2 \\pmod{73}$ avoids reciprocity altogether. Any square factor ($4, 9, 16, 25, \\dots$) coprime to $p$ factors out as $+1$.',
        tag: 'b91-red',
        chips: [{ text: 'Reduce top (including negatives) and drop squares', tone: 'blue', tag: 'b91-red' }],
      },
      {
        label: '2. The two supplements for −1 and 2',
        math: [
          '\\left(\\frac{-1}{p}\\right) = \\begin{cases} +1 & p \\equiv 1 \\pmod{4} \\\\ -1 & p \\equiv 3 \\pmod{4} \\end{cases}, \\qquad \\left(\\frac{2}{p}\\right) = \\begin{cases} +1 & p \\equiv \\pm 1 \\pmod{8} \\\\ -1 & p \\equiv \\pm 3 \\pmod{8} \\end{cases}',
        ],
        note: 'The character of $-1$ depends on $p \\bmod 4$ ($+1$ for $1 \\pmod{4}$, $-1$ for $3 \\pmod{4}$), while the character of $2$ depends on $p \\bmod 8$ ($+1$ for $1, 7 \\pmod{8}$ and $-1$ for $3, 5 \\pmod{8}$).',
        isKeyManipulation: true,
        tag: 'b91-supp',
        chips: [{ text: '$-1$: mod $4$; $\\;2$: $\\pm 1$ vs $\\pm 3 \\pmod{8}$', tone: 'gold', tag: 'b91-supp' }],
      },
      {
        label: '3. Quadratic Reciprocity flip for distinct odd primes',
        math: [
          '\\left(\\frac{q}{p}\\right) = \\begin{cases} -\\left(\\frac{p}{q}\\right) & \\text{if } p \\equiv q \\equiv 3 \\pmod{4}, \\\\ +\\left(\\frac{p}{q}\\right) & \\text{otherwise (at least one } \\equiv 1 \\pmod{4}\\text{)} \\end{cases}',
        ],
        note: 'In three of the four residue-class pairs modulo $4$, flipping preserves the sign. A minus sign appears only when both odd primes $p$ and $q$ are congruent to $3 \\pmod{4}$.',
        isKeyManipulation: true,
        tag: 'b91-qr',
        chips: [{ text: 'Negate only if both primes are $3 \\pmod{4}$', tone: 'violet', tag: 'b91-qr' }],
      },
      {
        label: '4. Worked computation of (29 / 53)',
        math: [
          '\\left(\\frac{29}{53}\\right) \\stackrel{\\text{QR}}{=}\\left(\\frac{53}{29}\\right) = \\left(\\frac{-5}{29}\\right) = \\left(\\frac{-1}{29}\\right)\\left(\\frac{5}{29}\\right) = (+1)\\left(\\frac{29}{5}\\right) = \\left(\\frac{4}{5}\\right) = +1',
        ],
        note: 'Since $29 \\equiv 1 \\pmod{4}$, the first flip keeps the plus sign. Next $53 \\equiv -5 \\pmod{29}$, $\\left(\\frac{-1}{29}\\right) = +1$, $5 \\equiv 1 \\pmod{4}$ keeps the plus sign on the second flip, and $4 = 2^2$ gives $+1$.',
        tag: 'b91-ex',
        chips: [{ text: '$x^2 \\equiv 29 \\pmod{53}$ is solvable', tone: 'green', tag: 'b91-ex' }],
      },
    ],
    takeaway:
      'Repeat four steps: reduce modulo $p$ (using negative residues when smaller), factor out squares, apply the $-1$ and $2$ supplements, and flip odd primes (negating only if both are $3 \\pmod{4}$).',
    pitfall:
      'Flipping a composite numerator without factoring it first, unless you deliberately switch to the Jacobi symbol (Thm 9.20), where $\\left(\\frac{a}{n}\\right) = +1$ does not guarantee that $x^2 \\equiv a \\pmod{n}$ has a solution.',
    relations: [
      { kind: 'motivates', target: '9/def-9.11' },
      { kind: 'motivates', target: '9/thm-9.14' },
      { kind: 'motivates', target: '9/thm-9.15' },
      { kind: 'motivates', target: '9/thm-9.20' },
    ],
  },
];
