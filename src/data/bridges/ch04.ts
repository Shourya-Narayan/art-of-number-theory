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
      'For a modulus $m \\ge 1$, congruence $a \\equiv b \\pmod{m}$ means $m \\mid (a - b)$, so $a$ and $b$ leave the same remainder upon division by $m$. Addition, subtraction, and multiplication pass directly to congruences, whereas canceling a common factor $c$ from $ca \\equiv cb \\pmod{m}$ requires dividing the modulus by $\\gcd(c, m)$.',
    keyIdea:
      'Congruence arithmetic matches ordinary integer arithmetic for $+$, $-$, and $\\times$, and choosing balanced residues in $(-m/2, m/2]$ keeps powers small. Division is the one operation that changes: dividing by $c$ modulo $m$ requires an inverse $c^{-1} \\pmod{m}$, which exists precisely when $\\gcd(c, m) = 1$.',
    whyItWorks:
      'For example, $2 \\cdot 1 \\equiv 2 \\cdot 7 \\pmod{12}$, yet $1 \\not\\equiv 7 \\pmod{12}$. Unpacking the divisibility explains why: $12 \\mid 2(7 - 1)$ lets the factor $2$ supply part of the modulus $12$, leaving only $6 \\mid (7 - 1)$.\n\nIn general, $ca \\equiv cb \\pmod{m}$ is equivalent to $a \\equiv b \\pmod{m / \\gcd(c, m)}$, because dividing out $d = \\gcd(c, m)$ leaves $c/d$ coprime to $m/d$.',
    steps: [
      {
        label: '1. Balanced Negative Residues Simplify Powers',
        whyMove: 'Replace any residue larger than $m/2$ by its negative counterpart in $(-m/2, m/2]$ so powers stay tiny without leaving the congruence class.',
        lines: [
          {
            math: '19 - (-1) = 20 \\implies 19 \\equiv -1 \\pmod{20}',
            reason: 'Two integers differing by $20$ sit in the exact same class modulo $20$.',
          },
          {
            math: '19^{99} \\equiv (-1)^{99} = -1 \\equiv 19 \\pmod{20}',
            reason: 'Raising $-1$ to an odd power gives $-1$, then adding $20$ recovers the least nonnegative residue $19$.',
            highlight: true,
          },
        ],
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
        whyMove: 'Translate modular division $ax \\equiv 1 \\pmod{m}$ back into an integer equation $ax + my = 1$ so Bézout’s Identity decides invertibility at once.',
        lines: [
          {
            math: '\\bigl(\\exists\\, x \\in \\mathbb{Z}:\\; ax \\equiv 1 \\pmod{m}\\bigr) \\iff \\bigl(\\exists\\, x, y \\in \\mathbb{Z}:\\; ax + my = 1\\bigr) \\iff \\gcd(a, m) = 1',
            reason: 'By Bézout’s Identity (Thm 1.7), $1$ is an integer combination of $a$ and $m$ iff $\\gcd(a, m) = 1$.',
            highlight: true,
          },
          {
            math: '\\begin{aligned} \\gcd(5, 7) = 1 &:\\; 5 \\cdot 3 = 15 \\equiv 1 \\pmod{7}, \\\\ \\gcd(2, 6) = 2 &:\\; 2x \\equiv 1 \\pmod{6} \\text{ has no solution} \\end{aligned}',
            reason: 'Any factor shared by $a$ and $m$ divides $ax + my$ and prevents it from ever equaling $1$.',
          },
        ],
        math: [
          '\\bigl(\\exists\\, x \\in \\mathbb{Z}:\\; a \\cdot x \\equiv 1 \\pmod{m}\\bigr) \\iff \\bigl(\\exists\\, x, y \\in \\mathbb{Z}:\\; ax + my = 1\\bigr) \\iff \\gcd(a, m) = 1',
        ],
        note: 'Division by $a$ modulo $m$ means multiplication by an integer $x$ satisfying $ax \\equiv 1 \\pmod{m}$. Rewriting this as the linear Diophantine equation $ax + my = 1$ shows via Bézout’s Identity that an inverse exists if and only if $\\gcd(a, m) = 1$.',
        tag: 'b40-inv',
        chips: [{ text: '$a^{-1} \\bmod m \\iff \\gcd(a, m) = 1$', tone: 'gold', tag: 'b40-inv' }],
      },
      {
        label: '3. Exact Cancellation Law',
        whyMove: 'Before dividing both sides of $ca \\equiv cb \\pmod{m}$ by $c$, compute $d = \\gcd(c, m)$ and divide the modulus by $d$ so no solutions are dropped.',
        lines: [
          {
            math: 'ca \\equiv cb \\pmod{m} \\iff a \\equiv b \\pmod{\\frac{m}{\\gcd(c, m)}}',
            reason: 'Canceling $c$ strips the shared factor $d = \\gcd(c, m)$ from the modulus as well.',
            highlight: true,
          },
          {
            math: '6x \\equiv 12 \\pmod{18} \\iff x \\equiv 2 \\pmod{\\frac{18}{\\gcd(6, 18)}} \\iff x \\equiv 2 \\pmod{3}',
            reason: 'Here $d = \\gcd(6, 18) = 6$ reduces modulus $18$ to $18/6 = 3$.',
          },
          {
            math: 'x \\equiv 2, 5, 8, 11, 14, 17 \\pmod{18}',
            reason: 'All six residue classes modulo $18$ satisfy $6x \\equiv 12 \\pmod{18}$; keeping modulus $18$ would lose five of them.',
          },
        ],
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
        whyMove: 'Separate base rules from exponent rules right away: bases reduce modulo $m$, whereas exponents count multiplications and obey a different period.',
        lines: [
          {
            math: 'a \\equiv b \\pmod{m} \\implies a^k \\equiv b^k \\pmod{m} \\qquad (\\forall\\, k \\in \\mathbb{Z}_{\\ge 0})',
            reason: 'Congruence preserves repeated multiplication of the base for any fixed nonnegative exponent $k$.',
          },
          {
            math: '2^{10} = 1024 \\equiv 4 \\pmod{10}, \\qquad 2^{10 \\bmod 10} = 2^0 = 1 \\not\\equiv 4 \\pmod{10}',
            reason: 'Reducing the exponent $10$ modulo $10$ yields $1$ instead of the true remainder $4$.',
            highlight: true,
          },
        ],
        math: [
          '2^{10} = 1024 \\equiv 4 \\pmod{10}, \\qquad 2^{10 \\bmod 10} = 2^0 = 1 \\not\\equiv 4 \\pmod{10}',
        ],
        note: 'Congruences preserve bases rather than exponents: $a \\equiv b \\pmod{m}$ implies $a^k \\equiv b^k \\pmod{m}$ for every integer $k \\ge 0$.\n\nWhen $\\gcd(a, m) = 1$, exponents reduce modulo $\\varphi(m)$ (proved later in Chapter 5). When $\\gcd(a, m) > 1$, powers become periodic only after an initial tail (proved later in Ch. 5, Lemma 5.15).',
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
      'For any simultaneous system $x \\equiv a_i \\pmod{m_i}$ ($1 \\le i \\le k$) with pairwise coprime moduli, the Chinese Remainder Theorem (Theorem 4.7) guarantees a unique solution modulo $m_1 m_2 \\cdots m_k$. In practice, most systems are solved faster by sequential substitution or by constructing coordinate idempotents than by memorizing a general summation formula.',
    keyIdea:
      'Rewrite the first congruence $x \\equiv a_1 \\pmod{m_1}$ as $x = m_1 t + a_1$ and substitute into the next congruence. Each step reduces two simultaneous congruences to a single linear congruence in $t$.',
    whyItWorks:
      'The congruence $x \\equiv a_1 \\pmod{m_1}$ restricts $x$ to the arithmetic progression $a_1 + m_1 t$. Because $\\gcd(m_1, m_2) = 1$, multiplying by $m_1$ permutes the residue classes modulo $m_2$.\n\nThus as $t$ runs through $\\{0, 1, \\dots, m_2 - 1\\}$, the progression hits each residue modulo $m_2$ once and meets $a_2 \\pmod{m_2}$ at a unique class modulo $m_1 m_2$.',
    steps: [
      {
        label: '1. Sequential Substitution',
        whyMove: 'Parametrize the first congruence as $x = 5t + 2$ and drop it directly into the second congruence to obtain a single linear congruence in $t$.',
        lines: [
          {
            math: 'x \\equiv 2 \\pmod{5} \\implies x = 5t + 2 \\qquad (t \\in \\mathbb{Z})',
            reason: 'Captures every integer satisfying the first congruence in one parameter $t$.',
          },
          {
            math: '5t + 2 \\equiv 3 \\pmod{7} \\implies 5t \\equiv 1 \\equiv 15 \\pmod{7} \\implies t \\equiv 3 \\pmod{7}',
            reason: 'Shift $1$ by $+14$ so $5$ divides the right side cleanly, then cancel $5$ (coprime to $7$).',
          },
          {
            math: 't \\equiv 3 \\pmod{7} \\implies x = 5t + 2 \\equiv 5(3) + 2 = 17 \\pmod{35}',
            reason: 'Shifting $t$ by a multiple of $7$ shifts $5t + 2$ by a multiple of $35$; verify $17 = 3(5) + 2 = 2(7) + 3$.',
            highlight: true,
          },
        ],
        math: [
          'x \\equiv 2 \\pmod{5},\\; x \\equiv 3 \\pmod{7} \\implies x = 5t + 2 \\equiv 3 \\pmod{7} \\implies 5t \\equiv 1 \\equiv 15 \\pmod{7} \\implies t \\equiv 3 \\pmod{7}',
        ],
        note: 'Because shifting $t$ by any multiple of $7$ shifts $x = 5t + 2$ by a multiple of $35$, substituting $t \\equiv 3 \\pmod{7}$ yields $x \\equiv 5(3) + 2 = 17 \\pmod{35}$. Direct substitution checks both congruences: $17 = 3 \\cdot 5 + 2$ and $17 = 2 \\cdot 7 + 3$.',
        isKeyManipulation: true,
        tag: 'b41-sub',
        chips: [{ text: '$x = 5t + 2 \\implies x \\equiv 17 \\pmod{35}$', tone: 'blue', tag: 'b41-sub' }],
      },
      {
        label: '2. Coordinate Idempotents for Fixed Moduli',
        whyMove: 'If you need to solve several systems sharing the same moduli $(5, 7)$, precompute the two basis elements $e_1 \\leftrightarrow (1, 0)$ and $e_2 \\leftrightarrow (0, 1)$ once.',
        lines: [
          {
            math: '\\begin{aligned} e_1 &= 21 \\quad \\bigl(21 \\equiv 1 \\pmod{5},\\; 21 \\equiv 0 \\pmod{7}\\bigr), \\\\ e_2 &= 15 \\quad \\bigl(15 \\equiv 0 \\pmod{5},\\; 15 \\equiv 1 \\pmod{7}\\bigr) \\end{aligned}',
            reason: 'Multiples of $7$ hit $1 \\pmod{5}$ at $21 = 3 \\cdot 7$; multiples of $5$ hit $1 \\pmod{7}$ at $15 = 3 \\cdot 5$.',
          },
          {
            math: 'x \\equiv a_1 e_1 + a_2 e_2 = 21 a_1 + 15 a_2 \\pmod{35}',
            reason: 'Reducing modulo $5$ drops $15a_2$ and leaves $a_1$; reducing modulo $7$ drops $21a_1$ and leaves $a_2$.',
            highlight: true,
          },
          {
            math: '(a_1, a_2) = (2, 3) \\implies x \\equiv 2(21) + 3(15) = 87 \\equiv 17 \\pmod{35}',
            reason: 'Matches Step 1 without re-solving a linear congruence.',
          },
        ],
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
        whyMove: 'Before computing any inverses, scan the remainders for a constant shift $x \\equiv a$ (or common deficit $m_i - a \\equiv -a$) that collapses every congruence into one LCM divisibility.',
        lines: [
          {
            math: '\\forall i,\\; x \\equiv a \\pmod{m_i} \\iff \\forall i,\\; m_i \\mid (x - a) \\iff \\operatorname{lcm}(m_1, \\dots, m_k) \\mid (x - a)',
            reason: 'A number divisible by every $m_i$ is divisible by their least common multiple.',
          },
          {
            math: 'x \\equiv 4 \\pmod{5},\\; x \\equiv 6 \\pmod{7},\\; x \\equiv 8 \\pmod{9} \\iff x \\equiv -1 \\pmod{315}',
            reason: 'Every remainder is $1$ below its modulus ($-1$), and $\\operatorname{lcm}(5, 7, 9) = 315$ solves the system in one line.',
            highlight: true,
          },
        ],
        math: [
          'x \\equiv -1 \\pmod{5},\\; x \\equiv -1 \\pmod{7},\\; x \\equiv -1 \\pmod{9} \\implies x \\equiv -1 \\pmod{315} \\quad \\bigl(\\operatorname{lcm}(5, 7, 9) = 315\\bigr)',
        ],
        note: 'Before running substitutions, check whether all remainders equal a common constant $a$ or share a common deficit $m_i - a \\equiv -a \\pmod{m_i}$. Whenever $m_i \\mid (x - a)$ holds for every $i$, the system collapses to $x \\equiv a \\pmod{\\operatorname{lcm}(m_1, \\dots, m_k)}$.',
        isKeyManipulation: true,
        tag: 'b41-same',
        chips: [{ text: 'Constant residue $\\implies \\bmod \\operatorname{lcm}$', tone: 'violet', tag: 'b41-same' }],
      },
      {
        label: '4. Compatibility Check for Non-Coprime Moduli',
        whyMove: 'Whenever two moduli share a common divisor $\\gcd(m_1, m_2) > 1$, test $a_1 \\equiv a_2 \\pmod{\\gcd(m_1, m_2)}$ first so you catch impossible systems early and solve compatible ones modulo $\\operatorname{lcm}(m_1, m_2)$.',
        lines: [
          {
            math: '\\bigl(x \\equiv a_1 \\pmod{m_1},\\; x \\equiv a_2 \\pmod{m_2}\\bigr) \\text{ solvable} \\iff \\gcd(m_1, m_2) \\mid (a_1 - a_2)',
            reason: 'Both congruences must induce the exact same residue modulo $\\gcd(m_1, m_2)$.',
            highlight: true,
          },
          {
            math: 'x \\equiv 2 \\pmod{6},\\; x \\equiv 4 \\pmod{9}:\\quad \\gcd(6, 9) = 3 \\nmid (4 - 2) \\implies \\text{no solution}',
            reason: 'The first forces $x \\equiv 2 \\pmod{3}$ while the second forces $x \\equiv 1 \\pmod{3}$.',
          },
          {
            math: '\\begin{aligned} x \\equiv 5 \\pmod{6},\\; x \\equiv 2 \\pmod{9} &\\implies 5 \\equiv 2 \\pmod{3}, \\\\ x \\equiv 1 \\pmod{2},\\; x \\equiv 2 \\pmod{9} &\\implies x \\equiv 11 \\pmod{18} \\end{aligned}',
            reason: 'Whenever every pair of congruences agrees modulo their pairwise GCD (Thm 4.8), splitting into coprime prime powers ($2$ and $9$ here) yields a unique solution modulo $\\operatorname{lcm}(6, 9) = 18$.',
          },
        ],
        math: [
          'x \\equiv a_1 \\pmod{m_1},\\; x \\equiv a_2 \\pmod{m_2} \\text{ solvable} \\iff \\gcd(m_1, m_2) \\mid (a_1 - a_2)',
        ],
        note: 'When $m_1$ and $m_2$ share a factor $\\gcd(m_1, m_2) > 1$, such as $m_1 = 6$ and $m_2 = 9$ with $\\gcd(6, 9) = 3$, both congruences must agree modulo that GCD. If $a_1 \\not\\equiv a_2 \\pmod{\\gcd(m_1, m_2)}$, no solution exists.\n\nWhen every pair of congruences agrees modulo their pairwise GCD, splitting into coprime prime powers, such as modulo $2$ and modulo $9$, gives a unique solution modulo $\\operatorname{lcm}(m_1, m_2)$.',
        tag: 'b41-noncop',
        chips: [{ text: 'Check $\\gcd(m_1, m_2) \\mid (a_1 - a_2)$', tone: 'green', tag: 'b41-noncop' }],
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
