import type { LearningAidEntry } from '../learningAids';

export const CH04_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 4: CONGRUENCES & CHINESE REMAINDER THEOREM
  // =========================================================================
  '4/bridge-4.0': {
    toyExample: {
      title: 'Compute 17⁵⁰ mod 18 in Three Seconds',
      setup: 'Replace $17$ with its tiny negative residue $-1 \\pmod{18}$:',
      math: ['17 \\equiv -1 \\pmod{18} \\implies 17^{50} \\equiv (-1)^{50} = +1 \\pmod{18}'],
      result: 'Zero long multiplication needed: choosing $-1$ over $17$ kills the entire 50th power instantly!',
    },
    quickCheck: {
      question: 'When canceling $4$ from $4x \\equiv 8 \\pmod{12}$, what is the EXACT equivalent congruence?',
      options: [
        '$x \\equiv 2 \\pmod{12}$',
        '$x \\equiv 2 \\pmod{3}$',
        '$x \\equiv 2 \\pmod{6}$',
      ],
      answerIndex: 1,
      explanation: 'Always divide the modulus by $\\gcd(4, 12) = 4$: $12 / 4 = 3$, giving $x \\equiv 2 \\pmod{3}$ (which captures $x \\equiv 2, 5, 8, \\text{ or } 11 \\pmod{12}$!).',
    },
  },
  '4/bridge-4.1': {
    toyExample: {
      title: 'Two-Clock CRT: x ≡ 1 (mod 3), x ≡ 3 (mod 4)',
      setup: 'Write $x = 4t + 3$ and plug straight into mod $3$:',
      math: ['4t + 3 \\equiv t \\equiv 1 \\pmod{3} \\implies t \\equiv 1 \\pmod{3} \\implies x \\equiv 4(1) + 3 = 7 \\pmod{12}'],
      result: 'Check: $7 = 2(3) + 1$ and $7 = 1(4) + 3$; verified in one line!',
    },
    quickCheck: {
      question: 'Does the system $x \\equiv 2 \\pmod{6}$ and $x \\equiv 4 \\pmod{9}$ have a solution?',
      options: [
        'Yes, a unique solution mod $54$',
        'Yes, a unique solution mod $18$',
        'No, because $2 \\not\\equiv 4 \\pmod{\\gcd(6, 9) = 3}$',
      ],
      answerIndex: 2,
      explanation: 'Any solution must be both $2 \\pmod{3}$ (from mod $6$) and $1 \\pmod{3}$ (from mod $9$), which is impossible!',
    },
  },
  '4/def-4.1': {
    whyItWorks:
      'Grouping integers by their remainder mod $m$ collapses infinitely many integers into $m$ finite clock positions, turning divisibility questions into finite arithmetic.',
    toyExample: {
      title: 'Same Clock Position Mod 7',
      setup: 'Check why $-5, 2, 9, 16$ all belong to the exact same residue class mod $7$:',
      math: ['16 - 9 = 7, \\qquad 9 - 2 = 7, \\qquad 2 - (-5) = 7 \\implies -5 \\equiv 2 \\equiv 9 \\equiv 16 \\pmod{7}'],
      result: 'Every pair differs by an exact multiple of $7$, so they are completely interchangeable in mod-$7$ arithmetic!',
    },
    quickCheck: {
      question: 'Which number is congruent to $-3 \\pmod{11}$?',
      options: ['$3$', '$8$', '$14$'],
      answerIndex: 1,
      explanation: 'Adding $11$ gives $-3 + 11 = 8$, and check: $8 - (-3) = 11$ is divisible by $11$.',
    },
  },
  '4/thm-4.3': {
    whyItWorks:
      'Saying $ca \\equiv cb \\pmod{m}$ means $m$ divides $c(a - b)$. Any prime powers that $c$ and $m$ share can be paid off by $c$ instead of $(a - b)$, so only the reduced modulus $m / \\gcd(c, m)$ must still divide $a - b$!',
    toyExample: {
      title: 'Cancel 6 from 6x ≡ 12 (mod 18) Without Losing Roots',
      setup: 'Rewrite $12 = 6 \\cdot 2$ and shrink the modulus by $d = \\gcd(6, 18) = 6$:',
      math: ['6x \\equiv 6 \\cdot 2 \\pmod{18} \\iff x \\equiv 2 \\pmod{18/6} \\iff x \\equiv 2 \\pmod{3}'],
      result: 'This captures all $6$ residue classes $x \\equiv 2, 5, 8, 11, 14, 17 \\pmod{18}$, whereas forgetting to shrink the modulus misses $5$ of them!',
    },
    quickCheck: {
      question: 'If $10a \\equiv 10b \\pmod{15}$, which congruence is ALWAYS equivalent by Theorem 4.3?',
      options: [
        '$a \\equiv b \\pmod{15}$',
        '$a \\equiv b \\pmod{3}$',
        '$a \\equiv b \\pmod{5}$',
      ],
      answerIndex: 1,
      explanation: 'Since $d = \\gcd(10, 15) = 5$, canceling $10$ shrinks the modulus to $15 / 5 = 3$, giving $a \\equiv b \\pmod{3}$.',
    },
  },
  '4/thm-4.5': {
    whyItWorks:
      '$ax \\equiv b \\pmod{m}$ is literally the linear Diophantine equation $ax - my = b$, so Theorem 1.12 immediately tells us solutions exist iff $d = \\gcd(a, m) \\mid b$, producing $d$ evenly spaced roots mod $m$.',
    toyExample: {
      title: 'Exact Solution Count of 6x ≡ 9 (mod 15)',
      setup: 'Compute $d = \\gcd(6, 15) = 3$. Since $3 \\mid 9$, divide through by $3$:',
      math: ['2x \\equiv 3 \\equiv 8 \\pmod{5} \\implies x \\equiv 4 \\pmod{5} \\implies x \\equiv 4, 9, \\text{ or } 14 \\pmod{15}'],
      result: 'Exactly $d = 3$ incongruent solutions sit modulo $15$, spaced by $15/3 = 5$!',
    },
    quickCheck: {
      question: 'How many incongruent solutions modulo $20$ does $8x \\equiv 12 \\pmod{20}$ have?',
      options: ['None', '$1$ solution', '$4$ solutions'],
      answerIndex: 2,
      explanation: 'Here $d = \\gcd(8, 20) = 4$. Because $4 \\mid 12$, there are exactly $d = 4$ incongruent solutions modulo $20$ (namely $x \\equiv 4, 9, 14, 19$).',
    },
  },
  '4/thm-4.7': {
    toyExample: {
      title: 'CRT Bijection Between mod 12 and (mod 3, mod 4)',
      setup: 'Pair each $x \\bmod 12$ with $(x \\bmod 3,\\; x \\bmod 4)$:',
      math: ['5 \\leftrightarrow (2, 1), \\qquad 11 \\leftrightarrow (2, 3), \\qquad 7 \\leftrightarrow (1, 3)'],
      result: 'All $3 \\times 4 = 12$ pairs occur once, turning mod-$12$ algebra into tiny independent mod-$3$ and mod-$4$ steps!',
    },
    quickCheck: {
      question: 'Suppose $x \\equiv 1 \\pmod{3}$ and $x \\equiv 1 \\pmod{5}$ and $x \\equiv 1 \\pmod{7}$. What is $x \\pmod{105}$?',
      options: ['$x \\equiv 1 \\pmod{105}$', '$x \\equiv 3 \\pmod{105}$', '$x \\equiv 15 \\pmod{105}$'],
      answerIndex: 0,
      explanation: 'Clearly $x = 1$ satisfies all three congruences, and by CRT uniqueness modulo $3 \\cdot 5 \\cdot 7 = 105$, it is the ONLY solution!',
    },
  },
  '4/thm-4.8': {
    whyItWorks:
      'Every shared factor $g = \\gcd(m_i, m_j)$ forces $x$ to leave the same remainder mod $g$ in both congruences; once all overlaps agree, splitting into coprime prime powers reduces straight back to standard CRT!',
    toyExample: {
      title: 'Non-Coprime System Mod 6 and Mod 10',
      setup: 'Solve $x \\equiv 5 \\pmod{6}$ and $x \\equiv 7 \\pmod{10}$ (here $\\gcd(6, 10) = 2$):',
      math: ['5 \\equiv 7 \\equiv 1 \\pmod{2} \\;(\\checkmark) \\implies x \\equiv 1 \\pmod{2},\\; 2 \\pmod{3},\\; 2 \\pmod{5} \\implies x \\equiv 17 \\pmod{30}'],
      result: 'Both agree mod $2$, and the period is $\\operatorname{lcm}(6, 10) = 30$ (NOT $60$)!',
    },
    quickCheck: {
      question: 'If $x \\equiv 3 \\pmod{8}$ and $x \\equiv 7 \\pmod{12}$ is solvable, modulo WHAT number is the solution unique?',
      options: ['$96$', '$24$', '$4$'],
      answerIndex: 1,
      explanation: 'Check compatibility: $3 \\equiv 7 \\pmod{\\gcd(8, 12) = 4}$ holds! The unique solution repeats modulo $\\operatorname{lcm}(8, 12) = 24$ (namely $x \\equiv 19 \\pmod{24}$).',
    },
  },
  '4/lem-4.9': {
    toyExample: {
      title: 'Shuffling Mod 5 by Multiplying by 3',
      setup: 'Multiply $\\{0, 1, 2, 3, 4\\}$ by $a = 3$ (coprime to $5$):',
      math: ['(3 \\cdot 0,\\; 3 \\cdot 1,\\; 3 \\cdot 2,\\; 3 \\cdot 3,\\; 3 \\cdot 4) \\bmod 5 = (0, 3, 1, 4, 2)'],
      result: 'Every residue appears ONCE, which is also why $3x \\equiv b \\pmod{5}$ always has a unique solution!',
    },
    quickCheck: {
      question: 'Does multiplying $\\{0, 1, 2, 3, 4, 5\\}$ by $a = 2$ produce a complete residue system mod $6$?',
      options: [
        'Yes, because $2$ is prime',
        'No, because $\\gcd(2, 6) = 2 > 1$ (only even residues $\\{0, 2, 4\\}$ appear)',
        'Yes, after shifting by $+1$',
      ],
      answerIndex: 1,
      explanation: 'Only multipliers with $\\gcd(a, m) = 1$ permute a complete residue system; $2$ collapses mod $6$ onto $\\{0, 2, 4\\}$.',
    },
  },
  '4/thm-4.16': {
    whyItWorks:
      'Think of Hensel lifting as Newton’s method modulo $p$: writing a lifted root as $r + t p^k$ expands $P(r + t p^k) \\equiv P(r) + t p^k P\'(r) \\pmod{p^{k+1}}$, which solves uniquely for $t$ whenever $P\'(r) \\not\\equiv 0 \\pmod{p}$!',
    toyExample: {
      title: 'Lift x² ≡ 2 (mod 7) Up to mod 49',
      setup: 'Start with root $r = 3$ of $P(x) = x^2 - 2 \\equiv 0 \\pmod{7}$, where $P\'(3) = 6 \\equiv -1 \\not\\equiv 0 \\pmod{7}$:',
      math: ['P(3 + 7t) = (3 + 7t)^2 - 2 \\equiv 7 + 42t \\equiv 0 \\pmod{49} \\iff 1 + 6t \\equiv 0 \\pmod{7} \\implies t = 1 \\implies r_2 = 10'],
      result: 'Check: $10^2 = 100 = 2(49) + 2 \\equiv 2 \\pmod{49}$!',
    },
    quickCheck: {
      question: 'When does a root $r$ of $P(x) \\equiv 0 \\pmod{p}$ lift UNIQUELY to every higher power $p^k$?',
      options: [
        'Whenever $P\'(r) \\equiv 0 \\pmod{p}$',
        'Whenever $P\'(r) \\not\\equiv 0 \\pmod{p}$',
        'Always, for every polynomial $P \\in \\mathbb{Z}[X]$',
      ],
      answerIndex: 1,
      explanation: 'Non-vanishing derivative $P\'(r) \\not\\equiv 0 \\pmod{p}$ guarantees the linear equation for the lift digit $t$ has a unique inverse mod $p$.',
    },
  },
};
