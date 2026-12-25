import type { ProofItemData } from '../types';

export const CH04_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-4.0',
    chapter: 4,
    badge: 'Bridge 4.0',
    title: 'Clock Arithmetic, Modular Inverses & Safe Cancellation',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 4.1 & Thm 4.5',
    statement:
      'Congruence $a \\equiv b \\pmod{m}$ means $m \\mid (a - b)$, so $a$ and $b$ leave the same remainder upon division by $m$. Addition, subtraction, and multiplication pass directly to congruences, whereas canceling a common factor $c$ from $ca \\equiv cb \\pmod{m}$ requires dividing the modulus by $\\gcd(c, m)$.',
    keyIdea:
      'Congruence arithmetic matches ordinary integer arithmetic for $+$, $-$, and $\\times$, and choosing balanced residues in $(-m/2, m/2]$ keeps powers small. Division is the one operation that changes: dividing by $c$ modulo $m$ requires an inverse $c^{-1} \\pmod{m}$, which exists precisely when $\\gcd(c, m) = 1$.',
    whyItWorks:
      'For example, $2 \\cdot 1 \\equiv 2 \\cdot 7 \\pmod{12}$, yet $1 \\not\\equiv 7 \\pmod{12}$. Unpacking the divisibility explains why: $12 \\mid 2(7 - 1)$ lets the factor $2$ supply part of the modulus $12$, leaving only $6 \\mid (7 - 1)$.\n\nIn general, $ca \\equiv cb \\pmod{m}$ is equivalent to $a \\equiv b \\pmod{m / \\gcd(c, m)}$, because dividing out $d = \\gcd(c, m)$ leaves $c/d$ coprime to $m/d$.',
    steps: [
      {
        label: '1. Balanced Negative Residues Simplify Powers',
        math: [
          '19 \\equiv -1 \\pmod{20} \\implies 19^{99} \\equiv (-1)^{99} = -1 \\equiv 19 \\pmod{20}',
        ],
        note: 'Replacing large residues such as $19$ by $-1$ modulo $20$ is valid because $19 - (-1) = 20$. Working with representatives in $(-m/2, m/2]$ keeps intermediate products and powers small without altering any congruence class.',
        isKeyManipulation: true,
        tag: 'b40-neg',
        chips: [{ text: 'Balanced residues near $0$', tone: 'blue', tag: 'b40-neg' }],
      },
      {
        label: '2. Characterization of Modular Inverses',
        math: [
          '\\bigl(\\exists\\, x \\in \\mathbb{Z}:\\; a \\cdot x \\equiv 1 \\pmod{m}\\bigr) \\iff \\bigl(\\exists\\, x, y \\in \\mathbb{Z}:\\; ax + my = 1\\bigr) \\iff \\gcd(a, m) = 1',
        ],
        note: 'Division by $a$ modulo $m$ means multiplication by an integer $x$ satisfying $ax \\equiv 1 \\pmod{m}$. Rewriting this as the linear Diophantine equation $ax + my = 1$ shows via Bézout’s Identity that an inverse exists if and only if $\\gcd(a, m) = 1$.',
        tag: 'b40-inv',
        chips: [{ text: '$a^{-1} \\bmod m \\iff \\gcd(a, m) = 1$', tone: 'gold', tag: 'b40-inv' }],
      },
      {
        label: '3. Exact Cancellation Law',
        math: [
          'ca \\equiv cb \\pmod{m} \\iff a \\equiv b \\pmod{\\frac{m}{\\gcd(c, m)}}',
        ],
        note: 'Consider $6x \\equiv 12 \\pmod{18}$. Dividing by $6$ reduces the modulus to $18 / \\gcd(6, 18) = 3$, yielding $x \\equiv 2 \\pmod{3}$, which accounts for all six residue classes $x \\equiv 2, 5, 8, 11, 14, 17 \\pmod{18}$.',
        isKeyManipulation: true,
        tag: 'b40-canc',
        chips: [{ text: 'Modulus shrinks by $\\gcd(c, m)$', tone: 'violet', tag: 'b40-canc' }],
      },
      {
        label: '4. Exponents Do Not Reduce Modulo m',
        math: [
          '2^{10} = 1024 \\equiv 4 \\pmod{10}, \\qquad 2^{10 \\bmod 10} = 2^0 = 1 \\not\\equiv 4 \\pmod{10}',
        ],
        note: 'Congruences preserve bases rather than exponents: $a \\equiv b \\pmod{m}$ implies $a^k \\equiv b^k \\pmod{m}$ for every integer $k \\ge 0$.\n\nWhen $\\gcd(a, m) = 1$, exponents reduce modulo $\\varphi(m)$ (Chapter 5). When $\\gcd(a, m) > 1$, powers become periodic only after an initial tail (Lemma 5.15).',
        tag: 'b40-exp',
        chips: [{ text: 'Reduce bases mod $m$, not exponents', tone: 'green', tag: 'b40-exp' }],
      },
    ],
    takeaway:
      'Use small signed residues to simplify powers, divide the modulus by $\\gcd(c, m)$ whenever canceling $c$, and keep bases and exponents under separate rules.',
    pitfall:
      'Canceling a factor $c$ that shares a divisor with $m$ without reducing the modulus: turning $2x \\equiv 4 \\pmod{6}$ into $x \\equiv 2 \\pmod{6}$ drops the second solution $x \\equiv 5 \\pmod{6}$.',
    relations: [
      { kind: 'appliesTo', target: '4/l1.6' },
      { kind: 'motivates', target: '4/def-4.1' },
      { kind: 'motivates', target: '4/thm-4.2' },
      { kind: 'motivates', target: '4/thm-4.3' },
      { kind: 'motivates', target: '4/thm-4.5' },
    ],
  },
  {
    id: 'bridge-4.1',
    chapter: 4,
    badge: 'Bridge 4.1',
    title: 'How to Solve Any CRT System Without Memorizing Formulas',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 4.7 & Thm 4.8',
    statement:
      'The Chinese Remainder Theorem (Theorem 4.7) guarantees a unique solution modulo $m_1 m_2 \\cdots m_k$ whenever the moduli are pairwise coprime. In practice, most systems are solved faster by sequential substitution or by constructing coordinate idempotents than by memorizing a general summation formula.',
    keyIdea:
      'Rewrite the first congruence $x \\equiv a_1 \\pmod{m_1}$ as $x = m_1 t + a_1$ and substitute into the next congruence. Each step reduces two simultaneous congruences to a single linear congruence in $t$.',
    whyItWorks:
      'The congruence $x \\equiv a_1 \\pmod{m_1}$ restricts $x$ to the arithmetic progression $a_1 + m_1 t$. Because $\\gcd(m_1, m_2) = 1$, multiplying by $m_1$ permutes the residue classes modulo $m_2$.\n\nThus as $t$ runs through $\\{0, 1, \\dots, m_2 - 1\\}$, the progression hits each residue modulo $m_2$ once and meets $a_2 \\pmod{m_2}$ at a unique class modulo $m_1 m_2$.',
    steps: [
      {
        label: '1. Sequential Substitution',
        math: [
          'x \\equiv 2 \\pmod{5},\\; x \\equiv 3 \\pmod{7} \\implies x = 5t + 2 \\equiv 3 \\pmod{7} \\implies 5t \\equiv 1 \\equiv 15 \\pmod{7} \\implies t \\equiv 3 \\pmod{7}',
        ],
        note: 'Writing $t = 7k + 3$ and substituting back into $x = 5t + 2$ yields $x = 5(7k + 3) + 2 = 35k + 17$, so $x \\equiv 17 \\pmod{35}$. Direct substitution checks both congruences: $17 = 3 \\cdot 5 + 2$ and $17 = 2 \\cdot 7 + 3$.',
        isKeyManipulation: true,
        tag: 'b41-sub',
        chips: [{ text: '$x = 5t + 2 \\implies x \\equiv 17 \\pmod{35}$', tone: 'blue', tag: 'b41-sub' }],
      },
      {
        label: '2. Coordinate Idempotents for Fixed Moduli',
        math: [
          'e_1 = 21 \\;\\bigl(e_1 \\equiv 1 \\pmod{5},\\; e_1 \\equiv 0 \\pmod{7}\\bigr), \\qquad e_2 = 15 \\;\\bigl(e_2 \\equiv 0 \\pmod{5},\\; e_2 \\equiv 1 \\pmod{7}\\bigr)',
          'x \\equiv a_1 e_1 + a_2 e_2 = 21 a_1 + 15 a_2 \\pmod{35}',
        ],
        note: 'When the moduli stay fixed and only the remainders change, finding $e_1 \\equiv (1, 0)$ and $e_2 \\equiv (0, 1)$ once lets us assemble any target $(a_1, a_2)$ linearly. For $(a_1, a_2) = (2, 3)$, we get $2(21) + 3(15) = 87 \\equiv 17 \\pmod{35}$.',
        tag: 'b41-sw',
        chips: [{ text: '$e_1 = 21,\\; e_2 = 15$', tone: 'gold', tag: 'b41-sw' }],
      },
      {
        label: '3. Common Remainder or Common Deficit Shortcut',
        math: [
          'x \\equiv -1 \\pmod{5},\\; x \\equiv -1 \\pmod{7},\\; x \\equiv -1 \\pmod{9} \\implies x \\equiv -1 \\pmod{315} \\quad \\bigl(\\operatorname{lcm}(5, 7, 9) = 315\\bigr)',
        ],
        note: 'Before running substitutions, check whether all remainders equal a common constant $c$ or share a common deficit $m_i - c \\equiv -c \\pmod{m_i}$. Whenever $m_i \\mid (x - c)$ holds for every $i$, the system collapses to $x \\equiv c \\pmod{\\operatorname{lcm}(m_1, \\dots, m_k)}$.',
        isKeyManipulation: true,
        tag: 'b41-same',
        chips: [{ text: 'Constant residue $\\implies \\bmod \\operatorname{lcm}$', tone: 'violet', tag: 'b41-same' }],
      },
      {
        label: '4. Compatibility Check for Non-Coprime Moduli',
        math: [
          'x \\equiv a \\pmod{m},\\; x \\equiv b \\pmod{n} \\text{ solvable} \\iff \\gcd(m, n) \\mid (a - b)',
        ],
        note: 'When $m$ and $n$ share a factor $g = \\gcd(m, n)$, such as $m = 6$ and $n = 9$ with $g = 3$, both congruences must agree modulo $g$. If $a \\not\\equiv b \\pmod{g}$, no solution exists.\n\nWhen every pair of congruences agrees modulo their pairwise GCD, splitting into coprime prime powers, such as modulo $2$ and modulo $9$, gives a unique solution modulo $\\operatorname{lcm}(m, n)$.',
        tag: 'b41-noncop',
        chips: [{ text: 'Check $\\gcd(m, n) \\mid (a - b)$', tone: 'green', tag: 'b41-noncop' }],
      },
    ],
    takeaway:
      'Scan for a shared remainder or deficit first; otherwise substitute $x = m_1 t + a_1$ one congruence at a time, and check $\\gcd(m_i, m_j) \\mid (a_i - a_j)$ whenever moduli share factors.',
    pitfall:
      'Applying coprime CRT to non-coprime moduli such as $4$ and $6$: either the congruences conflict modulo $2$ and have no solution, or they agree and repeat modulo $\\operatorname{lcm}(4, 6) = 12$ rather than $24$.',
    relations: [
      { kind: 'appliesTo', target: '4/l1.6' },
      { kind: 'motivates', target: '4/lem-4.9' },
      { kind: 'motivates', target: '4/thm-4.7' },
      { kind: 'motivates', target: '4/thm-4.8' },
    ],
  },
];
