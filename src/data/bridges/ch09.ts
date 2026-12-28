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
        whyMove: 'Divide any exponent $N$ with $a^N \\equiv 1 \\pmod{m}$ by the minimal period $d = \\operatorname{ord}_m(a)$ so minimality forces the remainder to vanish.',
        lines: [
          {
            math: 'N = qd + r \\quad (0 \\le r < d), \\qquad a^d \\equiv 1 \\pmod{m} \\implies a^N = (a^d)^q a^r \\equiv a^r \\pmod{m}',
            reason: 'The Division Algorithm reduces $a^N \\pmod{m}$ to a strictly smaller exponent $r < d$ without changing the residue.',
          },
          {
            math: 'a^N \\equiv 1 \\pmod{m} \\implies a^r \\equiv 1 \\pmod{m} \\implies r = 0 \\implies d \\mid N \\quad (\\text{in particular } d \\mid \\varphi(m))',
            reason: 'Any $0 < r < d$ with $a^r \\equiv 1 \\pmod{m}$ contradicts minimality of $d$; plugging in Euler’s $N = \\varphi(m)$ yields $d \\mid \\varphi(m)$.',
            highlight: true,
          },
        ],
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
        whyMove: 'Square $a^{2^k} \\equiv -1 \\pmod{p}$ to bound $\\operatorname{ord}_p(a) \\mid 2^{k+1}$, then exploit the fact that every proper divisor of a power of $2$ already divides $2^k$.',
        lines: [
          {
            math: 'a^{2^k} \\equiv -1 \\pmod{p} \\; (p \\text{ odd}) \\implies p \\nmid a, \\qquad a^{2^{k+1}} = \\bigl(a^{2^k}\\bigr)^2 \\equiv (-1)^2 = 1 \\pmod{p}',
            reason: 'Because $-1 \\not\\equiv 0 \\pmod{p}$, $a$ is coprime to $p$, and Step 1 gives $\\operatorname{ord}_p(a) \\mid 2^{k+1}$.',
          },
          {
            math: '\\text{Proper divisor } d \\mid 2^{k+1} \\implies d \\mid 2^k, \\quad \\text{yet } a^{2^k} \\equiv -1 \\not\\equiv 1 \\pmod{p} \\implies \\operatorname{ord}_p(a) = 2^{k+1} \\mid (p - 1)',
            reason: 'Oddness of $p$ ensures $-1 \\not\\equiv 1 \\pmod{p}$, ruling out every proper divisor and pinning $2^{k+1} \\mid (p - 1)$.',
            highlight: true,
          },
        ],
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
        whyMove: 'Rewrite nonzero residues as powers of a generator $g$ so exact periodicity modulo $p - 1$ turns modular multiplication and $k$-th powers into linear arithmetic on exponents.',
        lines: [
          {
            math: '\\operatorname{ord}_p(g) = p - 1 \\implies \\bigl\\{g^0 \\bmod p,\\; g^1 \\bmod p,\\; \\dots,\\; g^{p-2} \\bmod p\\bigr\\} = \\{1, 2, \\dots, p - 1\\}',
            reason: 'All $p - 1$ powers of a primitive root $g$ are distinct modulo $p$, hitting every nonzero residue once.',
          },
          {
            math: 'x \\equiv g^u,\\; y \\equiv g^v \\pmod{p} \\implies \\bigl(x^k \\equiv y \\pmod{p} \\iff g^{ku} \\equiv g^v \\pmod{p} \\iff ku \\equiv v \\pmod{p - 1}\\bigr)',
            reason: 'Comparing exponents modulo $\\operatorname{ord}_p(g) = p - 1$ reduces any power congruence to a linear congruence (Thm 4.5).',
            highlight: true,
          },
        ],
        math: [
          'g \\text{ primitive root mod } p \\implies \\{g^0 \\bmod p,\\; g^1 \\bmod p,\\; \\dots,\\; g^{p-2} \\bmod p\\} = \\{1, 2, \\dots, p - 1\\}',
        ],
        note: 'When $g$ generates $(\\mathbb{Z}/p\\mathbb{Z})^\\times$, writing $x \\equiv g^u$ and $y \\equiv g^v \\pmod{p}$ converts a power congruence $x^k \\equiv y \\pmod{p}$ into the linear congruence $ku \\equiv v \\pmod{p - 1}$, determining both solvability and root count.',
        tag: 'b90-pr',
        chips: [{ text: '$g^u \\cdot g^v \\equiv g^{u+v \\bmod (p-1)} \\pmod{p}$', tone: 'violet', tag: 'b90-pr' }],
      },
      {
        label: '4. Testing whether g is a primitive root mod p',
        whyMove: 'Test only the maximal proper divisors $(p - 1)/q$ for primes $q \\mid (p - 1)$, because any order strictly smaller than $p - 1$ must divide at least one of those prime quotients.',
        lines: [
          {
            math: 'd := \\operatorname{ord}_p(g) \\mid (p - 1) \\quad\\text{and}\\quad d < p - 1 \\implies \\exists\\, q \\text{ prime with } q \\mid \\frac{p - 1}{d} \\implies d \\mid \\frac{p - 1}{q}',
            reason: 'If $g$ fails to be primitive, the integer quotient $(p - 1)/d > 1$ has a prime factor $q$, placing $d$ inside $(p - 1)/q$.',
          },
          {
            math: 'g \\text{ is a primitive root mod } p \\iff \\forall\\, q \\text{ prime dividing } (p - 1),\\; g^{(p - 1)/q} \\not\\equiv 1 \\pmod{p}',
            reason: 'By Step 1, $g^{(p-1)/q} \\not\\equiv 1 \\pmod{p}$ eliminates every divisor of $(p - 1)/q$, certifying $\\operatorname{ord}_p(g) = p - 1$ in a handful of checks.',
            highlight: true,
          },
        ],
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
        whyMove: 'Shrink the top entry modulo $p$ (allowing small negative residues) and strip out squares coprime to $p$ before touching reciprocity, keeping every intermediate number small.',
        lines: [
          {
            math: 'a \\equiv b \\pmod{p} \\implies \\left(\\frac{a}{p}\\right) = \\left(\\frac{b}{p}\\right), \\qquad \\text{e.g. } \\left(\\frac{71}{73}\\right) = \\left(\\frac{-2}{73}\\right)',
            reason: 'Solvability of $x^2 \\equiv a \\pmod{p}$ depends only on $a \\bmod p$, and switching to $-2 \\equiv 71 \\pmod{73}$ avoids flipping $71$ altogether.',
          },
          {
            math: 'p \\nmid k \\implies \\left(\\frac{k^2 c}{p}\\right) = \\left(\\frac{k}{p}\\right)^2 \\left(\\frac{c}{p}\\right) = (+1)\\left(\\frac{c}{p}\\right) = \\left(\\frac{c}{p}\\right)',
            reason: 'Complete multiplicativity sends every nonzero square $k^2$ to $(\\pm 1)^2 = +1$, leaving only the squarefree odd part.',
            highlight: true,
          },
        ],
        math: [
          'a \\equiv b \\pmod{p} \\implies \\left(\\frac{a}{p}\\right) = \\left(\\frac{b}{p}\\right), \\qquad \\left(\\frac{k^2 c}{p}\\right) = \\left(\\frac{c}{p}\\right) \\quad (p \\nmid k)',
        ],
        note: 'Using small negative residues often saves a flip: for $\\left(\\frac{71}{73}\\right)$, replacing $71$ by $-2 \\pmod{73}$ avoids reciprocity altogether. Any square factor ($4, 9, 16, 25, \\dots$) coprime to $p$ factors out as $+1$.',
        tag: 'b91-red',
        chips: [{ text: 'Reduce top (including negatives) and drop squares', tone: 'blue', tag: 'b91-red' }],
      },
      {
        label: '2. The two supplements for −1 and 2',
        whyMove: 'Evaluate the sign $-1$ from $p \\bmod 4$ and every factor of $2$ from $p \\bmod 8$, because neither $-1$ nor $2$ is an odd prime eligible for a reciprocity flip.',
        lines: [
          {
            math: '\\left(\\frac{-1}{p}\\right) = (-1)^{(p-1)/2} = \\begin{cases} +1 & p \\equiv 1 \\pmod{4}, \\\\ -1 & p \\equiv 3 \\pmod{4} \\end{cases}',
            reason: 'The First Supplement reads the quadratic character of $-1$ directly from the residue class of $p$ modulo $4$.',
          },
          {
            math: '\\left(\\frac{2}{p}\\right) = (-1)^{(p^2 - 1)/8} = \\begin{cases} +1 & p \\equiv \\pm 1 \\pmod{8}, \\\\ -1 & p \\equiv \\pm 3 \\pmod{8} \\end{cases}',
            reason: 'The Second Supplement reads the character of $2$ from $p \\bmod 8$ ($+1$ for $1, 7 \\pmod{8}$; $-1$ for $3, 5 \\pmod{8}$).',
            highlight: true,
          },
        ],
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
        whyMove: 'Swap two distinct odd primes $q$ and $p$ to shrink the larger modulus by reduction, tracking the single sign rule from $(p \\bmod 4, q \\bmod 4)$.',
        lines: [
          {
            math: '\\left(\\frac{q}{p}\\right)\\left(\\frac{p}{q}\\right) = (-1)^{\\frac{p - 1}{2} \\cdot \\frac{q - 1}{2}}',
            reason: 'The exponent $\\frac{p - 1}{2}\\cdot\\frac{q - 1}{2}$ is odd precisely when both factors are odd, i.e., $p \\equiv q \\equiv 3 \\pmod{4}$.',
          },
          {
            math: '\\left(\\frac{q}{p}\\right) = \\begin{cases} -\\left(\\frac{p}{q}\\right) & \\text{if } p \\equiv q \\equiv 3 \\pmod{4}, \\\\ +\\left(\\frac{p}{q}\\right) & \\text{if } p \\equiv 1 \\pmod{4} \\text{ or } q \\equiv 1 \\pmod{4} \\end{cases}',
            reason: 'Only the $(3, 3) \\pmod{4}$ pair flips sign; the other three residue-class pairs preserve the sign across the inversion.',
            highlight: true,
          },
        ],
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
        whyMove: 'Chain reduction, the $-1$ supplement, and two sign-preserving QR flips on $\\left(\\frac{29}{53}\\right)$ so the denominator shrinks $53 \\to 29 \\to 5$ down to an immediate square.',
        lines: [
          {
            math: '29 \\equiv 1 \\pmod{4} \\implies \\left(\\frac{29}{53}\\right) \\stackrel{\\text{QR}}{=} +\\left(\\frac{53}{29}\\right) = \\left(\\frac{-5}{29}\\right) = \\left(\\frac{-1}{29}\\right)\\left(\\frac{5}{29}\\right)',
            reason: 'Since $29 \\equiv 1 \\pmod{4}$, the flip keeps $+1$, and choosing $53 \\equiv -5 \\pmod{29}$ avoids factoring $24$.',
          },
          {
            math: '\\left(\\frac{-1}{29}\\right) = +1, \\qquad 5 \\equiv 1 \\pmod{4} \\implies \\left(\\frac{5}{29}\\right) \\stackrel{\\text{QR}}{=} +\\left(\\frac{29}{5}\\right) = \\left(\\frac{4}{5}\\right) = +1',
            reason: 'Both $29$ and $5$ are $1 \\pmod{4}$, leaving $\\left(\\frac{2^2}{5}\\right) = +1$ and confirming $x^2 \\equiv 29 \\pmod{53}$ is solvable.',
            highlight: true,
          },
        ],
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
