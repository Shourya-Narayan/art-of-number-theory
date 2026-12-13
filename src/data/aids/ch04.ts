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
    whyItWorks:
      'Think of $\\{0, 1, \\dots, m - 1\\}$ as $m$ chairs around a circle: multiplying every chair number by $a$ deals each person cleanly to a new chair when $\\gcd(a, m) = 1$, whereas $\\gcd(a, m) = d > 1$ collapses $d$ different numbers onto every $d$-th chair!',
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
  '4/thm-4.2': {
    whyItWorks:
      'Modular arithmetic groups integers into $m$ remainder buckets that respect addition, subtraction, multiplication, and powers: once you swap big numbers for small remainders in $[-m/2, m/2]$, every polynomial evaluates identically!',
    toyExample: {
      title: 'Evaluate 999¹⁰⁰ + 2·1001⁵ mod 10 in One Second',
      setup: 'Since $999 \\equiv -1 \\pmod{10}$ and $1001 \\equiv 1 \\pmod{10}$, substitute straight into the polynomial:',
      math: ['999^{100} + 2\\cdot 1001^5 \\equiv (-1)^{100} + 2(1)^5 = 1 + 2 = 3 \\pmod{10}'],
      result: 'Ring compatibility lets you replace enormous inputs with $\\pm 1$ BEFORE raising to any power!',
    },
    quickCheck: {
      question: 'If $a \\equiv b \\pmod{12}$, which smaller modulus MUST also give $a \\equiv b$?',
      options: ['$12 \\cdot 2 = 24$', 'Every divisor $n \\mid 12$ (such as $3, 4, 6$)', 'Only primes larger than $12$'],
      answerIndex: 1,
      explanation: 'If $12 \\mid (a - b)$ and $n \\mid 12$, transitivity gives $n \\mid (a - b)$, so congruences pass freely downward to any divisor of $m$.',
    },
  },
  '4/def-4.4': {
    whyItWorks:
      'Any set picking ONE representative from each of the $m$ residue buckets acts identically to $\\{0, 1, \\dots, m - 1\\}$ (complete residue system), while picking ONE from each coprime bucket gives the $\\varphi(m)$-element reduced system.',
    toyExample: {
      title: 'Least-Absolute CRS Mod 7 and RRS Mod 10',
      setup: 'Balance remainders around $0$ mod $7$, and filter units coprime to $10$:',
      math: ['\\text{Balanced CRS}_7 = \\{-3, -2, -1, 0, 1, 2, 3\\}, \\qquad \\text{RRS}_{10} = \\{1, 3, 7, 9\\} \\; (\\varphi(10) = 4)'],
      result: 'Balanced signs like $\\{-3, \\dots, 3\\}$ cut mental multiplication sizes in half!',
    },
    quickCheck: {
      question: 'Is $S = \\{0, 1, 4, 9, 16\\}$ a complete residue system mod $5$?',
      options: [
        'Yes, it has $5$ elements',
        'No, because $1 \\equiv 16 \\equiv 1 \\pmod 5$ and $4 \\equiv 9 \\pmod 5$ (collides mod $5$)',
        'Yes, because squares are distinct',
      ],
      answerIndex: 1,
      explanation: 'Modulo $5$, the squares are $\\{0, 1, 4, 4, 1\\}$, missing $2$ and $3$; a CRS of size $5$ must hit ALL $5$ distinct classes.',
    },
  },
  '4/lem-4.6': {
    whyItWorks:
      'Ordinary $2 \\times 2$ elimination multiplies by the cofactor matrix and divides by $\\Delta = ad - bc$. Modulo $m$, dividing by $\\Delta$ works iff $\\gcd(\\Delta, m) = 1$, handing you Cramer’s rule cleanly in $\\mathbb{Z}/m\\mathbb{Z}$!',
    toyExample: {
      title: 'Solve 2x + 3y ≡ 1 and 5x + y ≡ 4 (mod 7)',
      setup: 'Compute determinant $\\Delta = 2\\cdot 1 - 3\\cdot 5 = -13 \\equiv 1 \\pmod 7$ (invertible!):',
      math: ['x \\equiv 1^{-1}(1\\cdot 1 - 3\\cdot 4) = -11 \\equiv 3 \\pmod 7, \\qquad y \\equiv 1^{-1}(2\\cdot 4 - 5\\cdot 1) = 3 \\pmod 7'],
      result: 'Check: $2(3)+3(3) = 15 \\equiv 1$, and $5(3)+3 = 18 \\equiv 4 \\pmod 7$!',
    },
    quickCheck: {
      question: 'When is a $2 \\times 2$ linear congruence system with determinant $\\Delta = ad - bc$ GUARANTEED to have a unique solution mod $m$?',
      options: ['$\\gcd(\\Delta, m) = 1$', '$\\Delta = 0$', '$\\gcd(a, m) = 1$'],
      answerIndex: 0,
      explanation: 'Invertibility of $\\Delta \\bmod m$ requires $\\gcd(\\Delta, m) = 1$, just like $\\Delta \\neq 0$ over $\\mathbb{R}$.',
    },
  },
  '4/lem-4.10': {
    whyItWorks:
      'Every nonzero element in $\\mathbb{Z}/p\\mathbb{Z}$ has an inverse, and only $x^2 \\equiv 1 \\pmod p$ has self-inverses $x \\equiv \\pm 1$. Pairing distinct inverses leaves only $1$ and $p-1$ standing alone in $(p-1)!$.',
    toyExample: {
      title: 'Inverse Pairing in (ℤ/7ℤ)× Proves 6! ≡ −1 (mod 7)',
      setup: 'Group $\\{2, 3, 4, 5\\}$ into inverse pairs mod $7$:',
      math: ['(2 \\cdot 4) \\equiv 1, \\quad (3 \\cdot 5) \\equiv 1 \\pmod 7 \\implies 6! = 1 \\cdot (2\\cdot 4)(3\\cdot 5) \\cdot 6 \\equiv 6 \\equiv -1 \\pmod 7'],
      result: 'Both middle chords cancel cleanly to $1$, leaving $1 \\cdot (-1) = -1$!',
    },
    quickCheck: {
      question: 'Why does inverse pairing fail to give $(n-1)! \\equiv -1$ when $n = 15$?',
      options: [
        'Because $n = 15$ is composite, zero divisors like $3$ and $5$ sit in $\\{1,\\dots,14\\}$ so $3 \\cdot 5 = 15 \\equiv 0 \\pmod{15}$',
        'Because $15$ is odd',
        'Because $14$ is even',
      ],
      answerIndex: 0,
      explanation: 'Every composite $n > 4$ places non-trivial divisors whose product equals $0 \\pmod n$ right inside $(n-1)!$.',
    },
  },
  '4/def-4.11': {
    whyItWorks:
      'Whenever $\\gcd(a, m) = 1$, dividing by $a$ modulo $m$ has an exact, unambiguous meaning: multiply by $a^{-1} \\bmod m$. This lets you compute with rational expressions inside congruence problems without clearing denominators prematurely!',
    toyExample: {
      title: 'Evaluate 1/2 + 1/3 Modulo 7',
      setup: 'Since $\\gcd(2, 7) = \\gcd(3, 7) = 1$, compute $2^{-1} \\equiv 4$ and $3^{-1} \\equiv 5 \\pmod 7$ (or add as $5/6$ first!):',
      math: ['\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6} \\equiv \\frac{5}{-1} = -5 \\equiv 2 \\pmod 7 \\qquad (4 + 5 = 9 \\equiv 2)'],
      result: 'Notice adding the fractions into $5/6$ and replacing $6 \\equiv -1$ is even faster than computing both inverses separately!',
    },
    quickCheck: {
      question: 'Which modular fraction is WELL-DEFINED modulo $15$?',
      options: ['$7/3 \\pmod{15}$', '$4/5 \\pmod{15}$', '$1/7 \\pmod{15}$ ($\\gcd(7,15)=1$)'],
      answerIndex: 2,
      explanation: 'Modular division $r/a \\pmod m$ requires $\\gcd(a, m) = 1$: since $3 \\mid 15$ and $5 \\mid 15$, only $a = 7$ is invertible mod $15$ ($7^{-1} \\equiv 13 \\pmod{15}$).',
    },
  },
  '4/lem-4.12': {
    whyItWorks:
      'Fraction algebra depends only on commutative ring axioms and multiplying numerators/denominators by units, so $r/a + s/b = (rb+sa)/(ab)$ works identically modulo $m$ whenever all denominators are coprime to $m$!',
    toyExample: {
      title: 'Sum 1 + 1/2 + 1/3 Modulo 5 Using Fraction Addition',
      setup: 'Combine $1 + 1/2 + 1/3 = 11/6$ directly in $\\mathbb{Z}_{(5)}$:',
      math: ['\\frac{11}{6} \\equiv \\frac{1}{1} = 1 \\pmod 5 \\qquad (\\text{check: } 1 + 3 + 2 = 6 \\equiv 1 \\pmod 5)'],
      result: 'Combining rational fractions BEFORE reducing modulo $5$ skips inverting every denominator individually!',
    },
    quickCheck: {
      question: 'If $1 + 1/2 + 1/3 + 1/4 = 25/12$, why CANNOT we map $25/12$ into $\\mathbb{Z}/6\\mathbb{Z}$ via $\\pi_6$?',
      options: [
        'Because $25$ is a square',
        'Because $\\gcd(12, 6) = 6 \\neq 1$ ($12$ is not a unit mod $6$, so $25/12 \\notin \\mathbb{Z}_{(6)}$)',
        'Because sums of fractions exceed $6$',
      ],
      answerIndex: 1,
      explanation: 'Localization $\\mathbb{Z}_{(m)}$ allows ONLY denominators coprime to $m$; mod $5$ it works ($12 \\equiv 2$), while mod $6$ division by $2$ and $3$ is forbidden.',
    },
  },
  '4/lem-4.13': {
    whyItWorks:
      'Finite modulus $\\mathbb{Z}/m\\mathbb{Z}$ gives a finite pigeonhole box: $n+1$ prefix sums modulo $n$ force a zero difference subarray; $m^k + 1$ state $k$-tuples force recurrence periodicity; and $9$ vectors in $(\\mathbb{Z}/3\\mathbb{Z})^2$ kill any non-zero-sum triple!',
    toyExample: {
      title: 'Find a Zero-Sum Subarray Mod 4 Among {3, 1, 2, 3}',
      setup: 'Form the $5$ prefix sums modulo $4$ ($P_0 = 0, P_1 = 3, P_2 = 0, P_3 = 2, P_4 = 1$):',
      math: ['P_0 \\equiv P_2 \\equiv 0 \\pmod 4 \\implies a_1 + a_2 = 3 + 1 = 4 \\equiv 0 \\pmod 4'],
      result: 'Five prefix sums in four residue buckets guarantee two collide immediately!',
    },
    quickCheck: {
      question: 'Among any $n$ integers $a_1, \\dots, a_n$, what is the LARGEST number of prefix sums $P_0, P_1, \\dots, P_n$ modulo $n$?',
      options: ['$n$ prefix sums', '$n + 1$ prefix sums in $n$ residue classes $\\implies$ guaranteed collision', '$n - 1$ prefix sums'],
      answerIndex: 1,
      explanation: 'Including the empty prefix $P_0 = 0$ creates $n + 1$ prefix sums, forcing at least one colliding pair $P_j \\equiv P_{i-1} \\pmod n$ with non-empty sum $a_i + \\dots + a_j$.',
    },
  },
  '4/lem-4.14': {
    whyItWorks:
      'Think of Binomial Lifting as $(b + t m^k)^m$: every term past $b^m$ gets hit by the Binomial coefficient $\\binom{m}{1} = m$ (giving $t m^{k+1}$) or higher powers $m^{2k} \\ge m^{k+1}$, wiping out ALL correction terms mod $m^{k+1}$!',
    toyExample: {
      title: 'Step From 3 ≡ 1 (mod 2) Up Through Higher Powers of 2',
      setup: 'Watch the modulus climb by one factor of $m = 2$ at every $m$-th power:',
      math: ['3 \\equiv 1 \\pmod 2 \\implies 3^2 = 9 \\equiv 1 \\pmod 4 \\implies 9^2 = 81 \\equiv 1 \\pmod 8'],
      result: 'Every squaring multiplies the exponent of $2$ in $x - 1$ cleanly (and works for ANY modulus $m$, even composite)!',
    },
    quickCheck: {
      question: 'If $a \\equiv b \\pmod{100}$, modulo which higher modulus MUST $a^{10} \\equiv b^{10}$ hold by Binomial Lifting?',
      options: ['$1000$ ($= 10^3$)', '$110$', '$200$'],
      answerIndex: 0,
      explanation: 'Lemma 4.14 with $m = 10, k = 2$ lifts $a \\equiv b \\pmod{10^2}$ directly to $a^{10} \\equiv b^{10} \\pmod{10^3 = 1000}$.',
    },
  },
  '4/lem-4.15': {
    whyItWorks:
      'In prime moduli $\\mathbb{Z}/p\\mathbb{Z}$, a degree-$d$ polynomial can NEVER have more than $d$ roots because $\\mathbb{Z}/p\\mathbb{Z}$ has NO zero divisors ($ab \\equiv 0 \\implies a \\equiv 0$ or $b \\equiv 0$). Over composite moduli $m = \\prod p_i^{e_i}$, CRT multiplies roots across factors!',
    toyExample: {
      title: 'Compare Root Counts of x² ≡ 1 Modulo 7 vs. Modulo 15',
      setup: 'Use zero-product property mod $7$, vs CRT combining $x^2 \\equiv 1 \\pmod 3$ and $\\pmod 5$:',
      math: ['\\bmod 7:\\; x \\in \\{1, 6\\} \\; (2 \\text{ roots}); \\qquad \\bmod 15:\\; x \\in \\{1, 4, 11, 14\\} \\; (2 \\cdot 2 = 4 \\text{ roots!})'],
      result: 'Modulo composite $15$, the quadratic $x^2 - 1 \\equiv 0$ splits across both primes to yield FOUR roots instead of two!',
    },
    quickCheck: {
      question: 'How many solutions does the quadratic $x^2 - x \\equiv 0 \\pmod{105}$ have? ($105 = 3 \\cdot 5 \\cdot 7$.)',
      options: ['$2$', '$2^3 = 8$', '$3$'],
      answerIndex: 1,
      explanation: 'At each prime $p \\in \\{3, 5, 7\\}$, $x(x-1) \\equiv 0$ has $2$ roots ($0$ and $1$), so CRT combines them in $2 \\cdot 2 \\cdot 2 = 8$ ways modulo $105$!',
    },
  },
  '4/l3.3': {
    whyItWorks:
      'Any $n \\times n$ grid needs every entry $(x_0 + i, y_0 + j)$ to share SOME prime. Assigning $n^2$ distinct primes $p_{i,j}$ to every cell and packing each row product into $A_i$ and column product into $B_j$ guarantees row congruences are pairwise coprime and intersect precisely at $p_{i,j}$!',
    toyExample: {
      title: 'Build a 2 × 2 Invisible Block Using Primes {2, 3, 5, 7}',
      setup: 'Arrange $p = \\begin{pmatrix} 2 & 3 \\\\ 5 & 7 \\end{pmatrix}$ so row products are $A_1 = 6, A_2 = 35$ and column products are $B_1 = 10, B_2 = 21$:',
      math: [
        'x_0 \\equiv -1 \\pmod{6},\\; x_0 \\equiv -2 \\pmod{35} \\implies x_0 = 173',
        'y_0 \\equiv -1 \\pmod{10},\\; y_0 \\equiv -2 \\pmod{21} \\implies y_0 = 19',
      ],
      result: 'Verify all four $(173+i, 19+j)$ pairs: $\\gcd(174, 20) = 2 \\ge 2$, $\\gcd(174, 21) = 3 \\ge 3$, $\\gcd(175, 20) = 5 \\ge 5$, and $\\gcd(175, 21) = 7 \\ge 7$. None is coprime!',
    },
    quickCheck: {
      question: 'Why must the $n^2$ primes $p_{i,j}$ be chosen DISTINCT across all $n^2$ cells in the USAMO CRT square?',
      options: [
        'So every pair $(A_i, A_{i\'})$ across rows and $(B_j, B_{j\'})$ across columns stays pairwise coprime for CRT',
        'Because primes only divide consecutive integers if repeated',
        'To make $x_0 = y_0$',
      ],
      answerIndex: 0,
      explanation: 'Chinese Remainder Theorem requires pairwise coprime moduli $A_1, \\dots, A_n$ (and $B_1, \\dots, B_n$), which holds immediately when no prime appears twice in the $n \\times n$ grid!',
    },
  },
};
