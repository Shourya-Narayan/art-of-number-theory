import type { LearningAidEntry } from '../learningAids';

export const CH09_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 9: ORDERS, PRIMITIVE ROOTS & QUADRATIC RECIPROCITY
  // =========================================================================
  '9/bridge-9.0': {
    toyExample: {
      title: 'Testing Whether 2 Is a Primitive Root mod 11',
      setup: 'Here $p - 1 = 10$ has prime factors $2$ and $5$, so test ONLY exponents $10/2 = 5$ and $10/5 = 2$:',
      math: ['2^2 = 4 \\not\\equiv 1, \\qquad 2^5 = 32 \\equiv 10 \\equiv -1 \\not\\equiv 1 \\pmod{11} \\implies \\operatorname{ord}_{11}(2) = 10'],
      result: 'Just TWO exponent checks prove $2$ generates all $10$ nonzero residues mod $11$!',
    },
    quickCheck: {
      question: 'If $3^6 \\equiv 1 \\pmod{p}$ for an odd prime $p$, what can you conclude about $\\operatorname{ord}_p(3)$?',
      options: [
        '$\\operatorname{ord}_p(3) = 6$',
        '$\\operatorname{ord}_p(3)$ is a divisor of $6$ (so $1, 2, 3,$ or $6$)',
        '$p = 7$',
      ],
      answerIndex: 1,
      explanation: 'Hitting $1$ at exponent $6$ ONLY tells you $\\operatorname{ord}_p(3) \\mid 6$; you must rule out $3^2 \\equiv 1$ and $3^3 \\equiv 1$ to prove equality!',
    },
  },
  '9/bridge-9.1': {
    toyExample: {
      title: 'Evaluate (15 / 31) in Four Moves',
      setup: 'Factor $15 = 3 \\cdot 5$ and flip each prime against $31 \\equiv 3 \\pmod{4}$:',
      math: [
        '\\left(\\frac{3}{31}\\right) = -\\left(\\frac{31}{3}\\right) = -\\left(\\frac{1}{3}\\right) = -1, \\qquad \\left(\\frac{5}{31}\\right) = +\\left(\\frac{31}{5}\\right) = \\left(\\frac{1}{5}\\right) = +1',
      ],
      result: 'Multiply the two pieces: $\\left(\\frac{15}{31}\\right) = (-1)(+1) = -1$, so $x^2 \\equiv 15 \\pmod{31}$ has NO solution!',
    },
    quickCheck: {
      question: 'When flipping $\\left(\\frac{p}{q}\\right)$ for two distinct odd primes $p, q$, when does a MINUS sign appear?',
      options: [
        'Whenever either $p$ or $q$ is $\\equiv 3 \\pmod{4}$',
        'ONLY when BOTH $p \\equiv 3 \\pmod{4}$ AND $q \\equiv 3 \\pmod{4}$',
        'Whenever $p > q$',
      ],
      answerIndex: 1,
      explanation: 'Quadratic Reciprocity puts $(-1)^{\\frac{p-1}{2}\\frac{q-1}{2}}$, which is $-1$ if and only if BOTH primes are $3 \\pmod{4}$!',
    },
  },
  '9/def-9.1': {
    whyItWorks:
      'Euler’s Theorem gives ONE exponent that returns to $1$, but the order $\\operatorname{ord}_m(a)$ gives the EXACT minimal loop length, turning every congruence $a^N \\equiv 1$ into sharp divisibility $\\operatorname{ord}_m(a) \\mid N$.',
    toyExample: {
      title: 'Order of 2 mod 7 vs. Euler’s φ(7) = 6',
      setup: 'Trace powers of $2$ modulo $7$:',
      math: ['2^1 \\equiv 2, \\quad 2^2 \\equiv 4, \\quad 2^3 \\equiv 1 \\pmod{7} \\implies \\operatorname{ord}_7(2) = 3 \\mid 6'],
      result: '$2$ returns to $1$ in just $3$ steps (half of $\\varphi(7) = 6$), so $2^N \\equiv 1 \\pmod{7} \\iff 3 \\mid N$!',
    },
    quickCheck: {
      question: 'What is $\\operatorname{ord}_{13}(5)$?',
      options: ['$2$', '$4$', '$12$'],
      answerIndex: 1,
      explanation: 'Compute powers: $5^1 = 5$, $5^2 = 25 \\equiv -1$, so $5^4 \\equiv 1 \\pmod{13}$ (and $5^2 \\not\\equiv 1$), locking $\\operatorname{ord}_{13}(5) = 4$!',
    },
  },
  '9/thm-9.2': {
    whyItWorks:
      'Dividing any exponent $N$ by the exact loop length $d = \\operatorname{ord}_m(a)$ leaves a remainder $r < d$: since $a^r \\equiv 1$ cannot happen for $0 < r < d$, the remainder MUST be $0$!',
    toyExample: {
      title: 'Order of a Power Formula on ord₁₃(2) = 12',
      setup: 'Given $\\operatorname{ord}_{13}(2) = 12$, find $\\operatorname{ord}_{13}(2^4)$ without computing powers:',
      math: ['\\operatorname{ord}_{13}(2^4) = \\frac{12}{\\gcd(4, 12)} = \\frac{12}{4} = 3'],
      result: 'Check: $2^4 = 16 \\equiv 3$, and $3^1 = 3, 3^2 = 9, 3^3 = 27 \\equiv 1 \\pmod{13}$ has exact order $3$!',
    },
    quickCheck: {
      question: 'If $\\operatorname{ord}_p(a) = 12$, what is $\\operatorname{ord}_p(a^9)$?',
      options: ['$4$', '$3$', '$9$'],
      answerIndex: 0,
      explanation: 'By Theorem 9.2(3), $\\operatorname{ord}_p(a^9) = 12 / \\gcd(9, 12) = 12 / 3 = 4$.',
    },
  },
  '9/thm-9.8': {
    whyItWorks:
      'Because a degree-$d$ polynomial $x^d - 1 \\equiv 0 \\pmod{p}$ has at most $d$ roots over the field $\\mathbb{F}_p$, elements cannot pile up into low orders; the totient sum $\\sum_{d \\mid p-1} \\varphi(d) = p - 1$ forces every order $d \\mid (p - 1)$ to achieve its exact quota $\\varphi(d)$!',
    toyExample: {
      title: 'Count of Primitive Roots Modulo 13',
      setup: 'Since $13$ is prime, the number of primitive roots mod $13$ is $\\varphi(13 - 1) = \\varphi(12)$:',
      math: ['\\varphi(12) = 12\\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right) = 4 \\quad (\\text{namely } \\{2, 6, 7, 11\\})'],
      result: 'Exactly $4$ out of the $12$ nonzero residues generate all of $\\mathbb{F}_{13}^\\times$!',
    },
    quickCheck: {
      question: 'How many primitive roots exist modulo the prime $p = 17$?',
      options: ['$16$', '$8$', '$4$'],
      answerIndex: 1,
      explanation: 'The count of primitive roots mod $p$ is $\\varphi(p - 1) = \\varphi(16) = 8$.',
    },
  },
  '9/def-9.11': {
    whyItWorks:
      'Squaring sends both $x$ and $p - x$ to the same value, folding the $p - 1$ nonzero residues neatly in half: exactly $(p - 1)/2$ squares ($+1$) and $(p - 1)/2$ non-squares ($-1$).',
    toyExample: {
      title: 'All Squares Modulo 11',
      setup: 'Square $1, 2, 3, 4, 5$ modulo $11$ (the upper half $6..10$ just repeats in reverse):',
      math: ['1^2 \\equiv 1,\\; 2^2 \\equiv 4,\\; 3^2 \\equiv 9,\\; 4^2 \\equiv 5,\\; 5^2 \\equiv 3 \\implies \\text{QRs} = \\{1, 3, 4, 5, 9\\}'],
      result: 'Exactly $(11 - 1)/2 = 5$ residues have $\\left(\\frac{a}{11}\\right) = +1$, and the other $5$ have $-1$!',
    },
    quickCheck: {
      question: 'For an odd prime $p$, how many nonzero quadratic residues exist modulo $p$?',
      options: ['$p - 1$', '$(p - 1)/2$', '$\\varphi(p - 1)$'],
      answerIndex: 1,
      explanation: 'Every nonzero square $x^2 \\equiv (-x)^2$ is hit by exactly two residues $\\pm x$, giving $(p - 1)/2$ distinct quadratic residues.',
    },
  },
  '9/thm-9.12': {
    whyItWorks:
      'Every nonzero $a$ satisfies $(a^{(p-1)/2} - 1)(a^{(p-1)/2} + 1) = a^{p-1} - 1 \\equiv 0 \\pmod{p}$. If $a = x^2$, then $a^{(p-1)/2} = x^{p-1} \\equiv +1$, filling ALL $(p-1)/2$ roots of the first factor and pushing every non-residue onto $-1$!',
    toyExample: {
      title: 'Test Whether 2 Is a Square mod 13 via Euler’s Criterion',
      setup: 'Compute $2^{(13 - 1)/2} = 2^6 \\bmod 13$:',
      math: ['2^6 = 64 = 5(13) - 1 \\equiv -1 \\pmod{13} \\implies \\left(\\frac{2}{13}\\right) = -1'],
      result: 'Instant verdict: $x^2 \\equiv 2 \\pmod{13}$ has NO solution!',
    },
    quickCheck: {
      question: 'For an odd prime $p$, what does Euler’s Criterion say about $\\left(\\frac{-1}{p}\\right)$?',
      options: [
        '$+1$ iff $p \\equiv 1 \\pmod{4}$',
        '$+1$ iff $p \\equiv 3 \\pmod{4}$',
        'Always $-1$',
      ],
      answerIndex: 0,
      explanation: '$\\left(\\frac{-1}{p}\\right) \\equiv (-1)^{(p-1)/2} \\pmod{p}$, which equals $+1$ precisely when $(p - 1)/2$ is even, i.e. $p \\equiv 1 \\pmod{4}$!',
    },
  },
  '9/thm-9.15': {
    toyExample: {
      title: 'Flip (7 / 19) vs. (5 / 19)',
      setup: 'Watch the sign flip ONLY when both primes are $3 \\pmod{4}$:',
      math: [
        '\\left(\\frac{7}{19}\\right) = -\\left(\\frac{19}{7}\\right) = -\\left(\\frac{5}{7}\\right) = -\\left(\\frac{7}{5}\\right) = -\\left(\\frac{2}{5}\\right) = +1',
        '\\left(\\frac{5}{19}\\right) = +\\left(\\frac{19}{5}\\right) = \\left(\\frac{4}{5}\\right) = +1',
      ],
      result: 'Both $7$ and $19$ are $3 \\pmod{4}$ so their flip negates; $5 \\equiv 1 \\pmod{4}$ flips with zero sign change!',
    },
    quickCheck: {
      question: 'What is $\\left(\\frac{3}{13}\\right)$?',
      options: ['$+1$', '$-1$', '$0$'],
      answerIndex: 0,
      explanation: 'Since $13 \\equiv 1 \\pmod{4}$, $\\left(\\frac{3}{13}\\right) = \\left(\\frac{13}{3}\\right) = \\left(\\frac{1}{3}\\right) = +1$ (check: $4^2 = 16 \\equiv 3 \\pmod{13}$!).',
    },
  },
  '9/thm-9.18': {
    toyExample: {
      title: 'Testing 45, 50, and 63 as Sums of Two Squares',
      setup: 'Factor each integer and inspect the exponents of primes $q \\equiv 3 \\pmod{4}$:',
      math: ['45 = 3^2 \\cdot 5 \\;(\\text{YES: } 6^2 + 3^2), \\quad 50 = 2 \\cdot 5^2 \\;(\\text{YES: } 7^2 + 1^2), \\quad 63 = 3^2 \\cdot 7^1 \\;(\\text{NO: } v_7 = 1!)'],
      result: 'One single odd exponent on a $3 \\pmod{4}$ prime ($7^1$ in $63$) kills $x^2 + y^2 = 63$ immediately!',
    },
    quickCheck: {
      question: 'Which integer CAN be written as a sum of two integer squares $x^2 + y^2$?',
      options: ['$21 = 3 \\cdot 7$', '$45 = 3^2 \\cdot 5$', '$75 = 3 \\cdot 5^2$'],
      answerIndex: 1,
      explanation: 'In $45 = 3^2 \\cdot 5$, the only prime $\\equiv 3 \\pmod{4}$ is $3$, and its exponent $2$ is EVEN ($45 = 6^2 + 3^2$)!',
    },
  },
  '9/thm-9.20': {
    whyItWorks:
      'Multiplying Legendre symbols across the prime factors of odd $n$ lets you flip ANY two coprime odd integers immediately without ever factoring intermediate numerators!',
    toyExample: {
      title: 'The Jacobi Trap: (2 / 15) = +1 Yet 2 Is NOT a Square mod 15!',
      setup: 'Multiply the Legendre symbols modulo $3$ and $5$:',
      math: ['\\left(\\frac{2}{15}\\right) = \\left(\\frac{2}{3}\\right)\\left(\\frac{2}{5}\\right) = (-1)(-1) = +1'],
      result: 'Two minuses multiply to $+1$! So Jacobi $= +1$ does NOT guarantee a square root mod composite $n$, whereas Jacobi $= -1$ ALWAYS guarantees NO solution!',
    },
    quickCheck: {
      question: 'If the Jacobi symbol $\\left(\\frac{a}{n}\\right) = +1$ for a COMPOSITE odd integer $n$, must $x^2 \\equiv a \\pmod{n}$ have a solution?',
      options: [
        'Yes, always',
        'No, two prime factors can both give $-1$ whose product is $+1$',
        'Yes, whenever $\\gcd(a, n) = 1$',
      ],
      answerIndex: 1,
      explanation: 'Example: $\\left(\\frac{2}{15}\\right) = (-1)(-1) = +1$, yet $x^2 \\equiv 2 \\pmod{3}$ has no solution, so $x^2 \\equiv 2 \\pmod{15}$ has none either!',
    },
  },
};
