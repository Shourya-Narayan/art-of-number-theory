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
      'Congruence $a \\equiv b \\pmod{m}$ simply means $m \\mid (a - b)$; equivalently, $a$ and $b$ land at the exact same hour on an $m$-hour clock. Addition, subtraction, and multiplication work freely on the clock, while **division** (canceling $c$ from $ca \\equiv cb \\pmod{m}$) is ONLY safe when you shrink the clock by $\\gcd(c, m)$!',
    keyIdea:
      'You can ALWAYS add, subtract, and multiply congruences freely, and you can even swap big numbers for small **negative** residues like $-1$ or $-2$. The ONE trap is division: dividing by $c$ requires multiplying by $c^{-1} \\pmod{m}$, which exists if and only if $\\gcd(c, m) = 1$!',
    whyItWorks:
      'On a 12-hour clock, $2 \\cdot 1 \\equiv 2 \\cdot 7 \\pmod{12}$ ($2 \\equiv 14$), yet $1 \\not\\equiv 7 \\pmod{12}$! Why? Because $12 \\mid 2(7 - 1)$ lets the factor $2$ absorb part of the modulus $12$, leaving only $6 \\mid (7 - 1)$. Remembering the exact rule $ca \\equiv cb \\pmod{m} \\iff a \\equiv b \\pmod{m / \\gcd(c, m)}$ makes cancellation errors impossible!',
    steps: [
      {
        label: '1. Balanced Negative Residues Shrink Big Arithmetic',
        math: [
          '19 \\equiv -1 \\pmod{20} \\implies 19^{99} \\equiv (-1)^{99} = -1 \\equiv 19 \\pmod{20}',
        ],
        note: 'Never fight large positive residues like $19$ or $98$ when $-1$ or $-2$ sits right next door! Choosing residues in $(-m/2, m/2]$ keeps powers tiny and cuts arithmetic mistakes by 90%.',
        isKeyManipulation: true,
        tag: 'b40-neg',
        chips: [{ text: 'Use $\\{-1, -2\\}$ near $m$', tone: 'blue', tag: 'b40-neg' }],
      },
      {
        label: '2. What a Modular Inverse Actually Is',
        math: [
          '\\bigl(\\exists\\, x \\in \\mathbb{Z}:\\; a \\cdot x \\equiv 1 \\pmod{m}\\bigr) \\iff \\bigl(\\exists\\, x, y \\in \\mathbb{Z}:\\; ax + my = 1\\bigr) \\iff \\gcd(a, m) = 1',
        ],
        note: 'Dividing by $a$ modulo $m$ really means multiplying by an integer $x$ whose product with $a$ wraps around to $1 \\pmod{m}$. By Bézout’s Identity, such an inverse exists if and only if $\\gcd(a, m) = 1$!',
        tag: 'b40-inv',
        chips: [{ text: '$a^{-1} \\bmod m \\iff \\gcd(a, m) = 1$', tone: 'gold', tag: 'b40-inv' }],
      },
      {
        label: '3. The Exact Cancellation Law (Never Lose Solutions!)',
        math: [
          'ca \\equiv cb \\pmod{m} \\iff a \\equiv b \\pmod{\\frac{m}{\\gcd(c, m)}}',
        ],
        note: 'Test it on $6x \\equiv 12 \\pmod{18}$: dividing by $6$ shrinks the modulus from $18$ to $18/\\gcd(6, 18) = 3$, giving $x \\equiv 2 \\pmod{3}$, which captures ALL SIX solutions $x \\equiv 2, 5, 8, 11, 14, 17 \\pmod{18}$!',
        isKeyManipulation: true,
        tag: 'b40-canc',
        chips: [{ text: 'Modulus shrinks by $\\gcd(c, m)$', tone: 'violet', tag: 'b40-canc' }],
      },
      {
        label: '4. Never Reduce Exponents Modulo m!',
        math: [
          '2^{10} = 1024 \\equiv 4 \\pmod{10}, \\qquad 2^{10 \\bmod 10} = 2^0 = 1 \\not\\equiv 4 \\pmod{10} \\; (\\times!)',
        ],
        note: 'Congruence preserves bases ($a \\equiv b \\implies a^k \\equiv b^k \\pmod{m}$), NOT exponents! When $\\gcd(a, m) = 1$, exponents repeat with period dividing $\\varphi(m)$ (Euler\'s Theorem, Chapter 5); when $\\gcd(a, m) > 1$ (like $2$ mod $10$), powers only enter a periodic loop after a preperiod tail (Lemma 5.15), never modulo $m$.',
        tag: 'b40-exp',
        chips: [{ text: 'Reduce bases mod $m$, NEVER exponents!', tone: 'green', tag: 'b40-exp' }],
      },
    ],
    takeaway:
      'Use negative residues near $m$ for speed, cancel common factors by dividing the modulus by $\\gcd(c, m)$, and never reduce an exponent modulo $m$.',
    pitfall:
      'Canceling a factor $c$ that shares a prime with $m$ without shrinking the modulus (e.g., turning $2x \\equiv 4 \\pmod{6}$ into only $x \\equiv 2 \\pmod{6}$ and missing $x \\equiv 5 \\pmod{6}$).',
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
      'The Chinese Remainder Theorem (Thm 4.7) guarantees a unique solution modulo $m_1 m_2 \\cdots m_k$ when the moduli are pairwise coprime, AND you do NOT need to memorize a giant summation formula to solve one by hand! Two intuitive methods (**Sequential Substitution** and **Switch Anchors**) solve every exam CRT system in under 30 seconds.',
    keyIdea:
      'Turn $x \\equiv a_1 \\pmod{m_1}$ into $x = m_1 t + a_1$ and plug straight into the next congruence! That converts a scary multi-clock puzzle into a single tiny linear congruence for $t$.',
    whyItWorks:
      'Think of CRT as setting two spinning dials simultaneously: the first dial ($\\bmod m_1$) locks your position to the arithmetic progression $a_1, a_1 + m_1, a_1 + 2m_1, \\dots$. Because $\\gcd(m_1, m_2) = 1$, jumping by $m_1$ hits EVERY residue on the second dial ($\\bmod m_2$) exactly once; so one unique jump $t$ aligns both dials!',
    steps: [
      {
        label: '1. Method 1: Sequential Substitution (Fastest by Hand)',
        math: [
          'x \\equiv 2 \\pmod{5},\\; x \\equiv 3 \\pmod{7} \\implies x = 5t + 2 \\equiv 3 \\pmod{7} \\implies 5t \\equiv 1 \\equiv 15 \\implies t \\equiv 3 \\pmod{7}',
        ],
        note: 'Substitute $t = 7k + 3$ right back into $x = 5t + 2 = 5(7k + 3) + 2 = 35k + 17$, giving $x \\equiv 17 \\pmod{35}$! Check: $17 = 3 \\cdot 5 + 2$ and $17 = 2 \\cdot 7 + 3$; verified in 10 seconds!',
        isKeyManipulation: true,
        tag: 'b41-sub',
        chips: [{ text: '$x = 5t + 2 \\implies x \\equiv 17 \\pmod{35}$', tone: 'blue', tag: 'b41-sub' }],
      },
      {
        label: '2. Method 2: Switch Anchors (Best When Changing Right-Hand Sides)',
        math: [
          'e_1 = 21 \\;\\bigl(e_1 \\equiv 1 \\pmod{5},\\; e_1 \\equiv 0 \\pmod{7}\\bigr), \\qquad e_2 = 15 \\;\\bigl(e_2 \\equiv 0 \\pmod{5},\\; e_2 \\equiv 1 \\pmod{7}\\bigr)',
          'x \\equiv a_1 e_1 + a_2 e_2 = 21 a_1 + 15 a_2 \\pmod{35}',
        ],
        note: 'Think of $e_1 = 21$ and $e_2 = 15$ as light switches: $21$ is $1 \\pmod{5}$ and $0 \\pmod{7}$, while $15$ is $0 \\pmod{5}$ and $1 \\pmod{7}$. Plugging $a_1 = 2, a_2 = 3$ gives $2(21) + 3(15) = 87 \\equiv 17 \\pmod{35}$!',
        tag: 'b41-sw',
        chips: [{ text: '$e_1 = 21,\\; e_2 = 15$', tone: 'gold', tag: 'b41-sw' }],
      },
      {
        label: '3. Shortcut: Same Remainder or Same Deficit Collapses Instantly',
        math: [
          'x \\equiv -1 \\pmod{5},\\; x \\equiv -1 \\pmod{7},\\; x \\equiv -1 \\pmod{9} \\implies x \\equiv -1 \\pmod{\\operatorname{lcm}(5, 7, 9) = 315}',
        ],
        note: 'Before doing ANY calculation, check if all remainders match ($r_i = c$) OR if every remainder sits the same distance below its modulus ($a_i = m_i - c \\equiv -c$)! If so, $x \\equiv \\pm c \\pmod{\\operatorname{lcm}}$ in one line!',
        isKeyManipulation: true,
        tag: 'b41-same',
        chips: [{ text: 'Constant residue $\\implies \\bmod \\operatorname{lcm}$', tone: 'violet', tag: 'b41-same' }],
      },
      {
        label: '4. Non-Coprime Moduli: Always Check Compatibility First!',
        math: [
          'x \\equiv a \\pmod{m},\\; x \\equiv b \\pmod{n} \\text{ solvable} \\iff \\gcd(m, n) \\mid (a - b)',
        ],
        note: 'If $m = 6$ and $n = 9$ share $\\gcd = 3$, check $a \\equiv b \\pmod{3}$ first! If they disagree mod $3$, there are ZERO solutions; if they agree, split into coprime prime powers ($\\bmod 2$ and $\\bmod 9$) and solve modulo $\\operatorname{lcm}(6, 9) = 18$.',
        tag: 'b41-noncop',
        chips: [{ text: 'Check $\\gcd(m, n) \\mid (a - b)$ first!', tone: 'green', tag: 'b41-noncop' }],
      },
    ],
    takeaway:
      'Check for identical/deficit remainders first; otherwise substitute $x = m_1 t + a_1$ sequentially, and always check $\\gcd(m_i, m_j) \\mid (a_i - a_j)$ when moduli are not coprime.',
    pitfall:
      'Blindly applying the CRT formula to non-coprime moduli (like mod $4$ and mod $6$): either the system has no solution or its true period is $\\operatorname{lcm}(4, 6) = 12$, NOT $24$!',
    relations: [
      { kind: 'appliesTo', target: '4/l1.6' },
      { kind: 'motivates', target: '4/lem-4.9' },
      { kind: 'motivates', target: '4/thm-4.7' },
      { kind: 'motivates', target: '4/thm-4.8' },
    ],
  },
];
