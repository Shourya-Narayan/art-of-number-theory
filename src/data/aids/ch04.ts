import type { LearningAidEntry } from '../learningAids';

export const CH04_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 4: CONGRUENCES & CHINESE REMAINDER THEOREM
  // =========================================================================
  '4/bridge-4.0': {
    toyExample: {
      title: 'Evaluating 17⁵⁰ Modulo 18 Using a Signed Residue',
      setup: 'Replace $17$ by its balanced residue $-1 \\pmod{18}$:',
      math: ['17 \\equiv -1 \\pmod{18} \\implies 17^{50} \\equiv (-1)^{50} = 1 \\pmod{18}'],
      result: 'Choosing $-1$ instead of $17$ avoids expanding large powers while preserving the congruence class modulo $18$.',
    },
    quickCheck: {
      question: 'When canceling $4$ from $4x \\equiv 8 \\pmod{12}$, which congruence is equivalent?',
      options: [
        '$x \\equiv 2 \\pmod{12}$',
        '$x \\equiv 2 \\pmod{3}$',
        '$x \\equiv 2 \\pmod{6}$',
      ],
      answerIndex: 1,
      explanation: 'Divide the modulus by $\\gcd(4, 12) = 4$: $12 / 4 = 3$, yielding $x \\equiv 2 \\pmod{3}$, which captures all four solutions $x \\equiv 2, 5, 8, 11 \\pmod{12}$.',
    },
  },
  '4/bridge-4.1': {
    toyExample: {
      title: 'Two-Modulus CRT: x ≡ 1 (mod 3), x ≡ 3 (mod 4)',
      setup: 'Write $x = 4t + 3$ and substitute into the congruence modulo $3$:',
      math: ['4t + 3 \\equiv t \\equiv 1 \\pmod{3} \\implies t \\equiv 1 \\pmod{3} \\implies x \\equiv 4(1) + 3 = 7 \\pmod{12}'],
      result: 'Direct verification confirms $7 = 2(3) + 1$ and $7 = 1(4) + 3$.',
    },
    quickCheck: {
      question: 'Does the system $x \\equiv 2 \\pmod{6}$ and $x \\equiv 4 \\pmod{9}$ have a solution?',
      options: [
        'Yes, a unique solution mod $54$',
        'Yes, a unique solution mod $18$',
        'No, because $2 \\not\\equiv 4 \\pmod{3}$ where $\\gcd(6, 9) = 3$',
      ],
      answerIndex: 2,
      explanation: 'The first congruence forces $x \\equiv 2 \\pmod{3}$ while the second forces $x \\equiv 1 \\pmod{3}$, so no integer can satisfy both.',
    },
  },
  '4/def-4.1': {
    whyItWorks:
      'Identifying integers that differ by a multiple of $m$ reduces $\\mathbb{Z}$ to $m$ residue classes while preserving addition, subtraction, and multiplication, turning divisibility questions into finite arithmetic.',
    toyExample: {
      title: 'Equivalence Class of 2 Modulo 7',
      setup: 'Verify that $-5, 2, 9, 16$ all lie in the same residue class modulo $7$:',
      math: ['16 - 9 = 7, \\qquad 9 - 2 = 7, \\qquad 2 - (-5) = 7 \\implies -5 \\equiv 2 \\equiv 9 \\equiv 16 \\pmod{7}'],
      result: 'Each pair differs by a multiple of $7$, so any of these integers can be substituted for another in congruences modulo $7$.',
    },
    quickCheck: {
      question: 'Which number is congruent to $-3 \\pmod{11}$?',
      options: ['$3$', '$8$', '$14$'],
      answerIndex: 1,
      explanation: 'Adding $11$ gives $-3 + 11 = 8$, and indeed $8 - (-3) = 11$ is divisible by $11$.',
    },
  },
  '4/thm-4.3': {
    whyItWorks:
      'The congruence $ca \\equiv cb \\pmod{m}$ says $m \\mid c(a - b)$. Any prime powers shared by $c$ and $m$ are already contributed by $c$, so $a - b$ only needs to supply the remaining quotient $m / \\gcd(c, m)$.',
    toyExample: {
      title: 'Canceling 6 from 6x ≡ 12 (mod 18)',
      setup: 'Write $12 = 6 \\cdot 2$ and divide the modulus by $d = \\gcd(6, 18) = 6$:',
      math: ['6x \\equiv 6 \\cdot 2 \\pmod{18} \\iff x \\equiv 2 \\pmod{18/6} \\iff x \\equiv 2 \\pmod{3}'],
      result: 'This recovers all $6$ residue classes $x \\equiv 2, 5, 8, 11, 14, 17 \\pmod{18}$, whereas keeping modulus $18$ would lose $5$ of them.',
    },
    quickCheck: {
      question: 'If $10a \\equiv 10b \\pmod{15}$, which congruence is equivalent by Theorem 4.3?',
      options: [
        '$a \\equiv b \\pmod{15}$',
        '$a \\equiv b \\pmod{3}$',
        '$a \\equiv b \\pmod{5}$',
      ],
      answerIndex: 1,
      explanation: 'Since $d = \\gcd(10, 15) = 5$, canceling $10$ divides the modulus to $15 / 5 = 3$, giving $a \\equiv b \\pmod{3}$.',
    },
  },
  '4/thm-4.5': {
    whyItWorks:
      'Rewriting $ax \\equiv b \\pmod{m}$ as the linear Diophantine equation $ax - my = b$ brings in Theorem 1.12 directly. Integer solutions exist if and only if $d = \\gcd(a, m)$ divides $b$, and dividing by $d$ fixes $x$ uniquely modulo $m/d$, yielding $d$ classes modulo $m$.',
    toyExample: {
      title: 'Solution Count of 6x ≡ 9 (mod 15)',
      setup: 'Compute $d = \\gcd(6, 15) = 3$. Since $3 \\mid 9$, divide the entire congruence by $3$:',
      math: ['2x \\equiv 3 \\equiv 8 \\pmod{5} \\implies x \\equiv 4 \\pmod{5} \\implies x \\equiv 4, 9, \\text{ or } 14 \\pmod{15}'],
      result: 'There are $d = 3$ incongruent solutions modulo $15$, spaced by $15 / 3 = 5$.',
    },
    quickCheck: {
      question: 'Solving $2x \\equiv 2 \\pmod{6}$ yields which complete solution set modulo $6$?',
      options: [
        'Only $x \\equiv 1 \\pmod{6}$ ($1$ solution)',
        '$x \\equiv 1 \\pmod{3}$, giving $2$ incongruent solutions $x \\equiv 1, 4 \\pmod{6}$',
        'No solutions, because $\\gcd(2, 6) = 2 > 1$',
      ],
      answerIndex: 1,
      explanation: 'Dividing $2x \\equiv 2 \\pmod{6}$ by $d = \\gcd(2, 6) = 2$ shrinks the modulus to $6/2 = 3$ and gives $x \\equiv 1 \\pmod{3}$, which lifts to $x \\equiv 1$ and $x \\equiv 4 \\pmod{6}$.',
    },
  },
  '4/thm-4.7': {
    toyExample: {
      title: 'CRT Bijection Between mod 12 and (mod 3, mod 4)',
      setup: 'Pair each $x \\bmod 12$ with $(x \\bmod 3,\\; x \\bmod 4)$:',
      math: ['5 \\leftrightarrow (2, 1), \\qquad 11 \\leftrightarrow (2, 3), \\qquad 7 \\leftrightarrow (1, 3)'],
      result: 'Each of the $3 \\times 4 = 12$ residue pairs occurs once, splitting mod-$12$ arithmetic into independent mod-$3$ and mod-$4$ coordinates.',
    },
    quickCheck: {
      question: 'Suppose $x \\equiv 1 \\pmod{3}$, $x \\equiv 1 \\pmod{5}$, and $x \\equiv 1 \\pmod{7}$. What is $x \\pmod{105}$?',
      options: ['$x \\equiv 1 \\pmod{105}$', '$x \\equiv 3 \\pmod{105}$', '$x \\equiv 15 \\pmod{105}$'],
      answerIndex: 0,
      explanation: 'The integer $x = 1$ satisfies all three congruences, and by CRT uniqueness modulo $3 \\cdot 5 \\cdot 7 = 105$, it is the unique residue class.',
    },
  },
  '4/thm-4.8': {
    whyItWorks:
      'Every shared divisor $g = \\gcd(m_i, m_j)$ forces $x$ to leave the same remainder modulo $g$ in both congruences. Once all pairwise overlaps agree, factoring into prime powers and keeping only the highest power of each prime reduces the system to standard coprime CRT.',
    toyExample: {
      title: 'Non-Coprime System Mod 6 and Mod 10',
      setup: 'Solve $x \\equiv 5 \\pmod{6}$ and $x \\equiv 7 \\pmod{10}$ (here $\\gcd(6, 10) = 2$):',
      math: ['5 \\equiv 7 \\equiv 1 \\pmod{2} \\;(\\checkmark) \\implies x \\equiv 1 \\pmod{2},\\; 2 \\pmod{3},\\; 2 \\pmod{5} \\implies x \\equiv 17 \\pmod{30}'],
      result: 'The congruences agree modulo $2$, and the unique solution repeats modulo $\\operatorname{lcm}(6, 10) = 30$, not $60$.',
    },
    quickCheck: {
      question: 'If $x \\equiv 3 \\pmod{8}$ and $x \\equiv 7 \\pmod{12}$ is solvable, modulo which number is the solution unique?',
      options: ['$96$', '$24$', '$4$'],
      answerIndex: 1,
      explanation: 'Compatibility holds since $3 \\equiv 7 \\pmod{4}$ (where $\\gcd(8, 12) = 4$), and by Theorem 4.8 the solution is unique modulo $\\operatorname{lcm}(8, 12) = 24$ (explicitly $x \\equiv 19 \\pmod{24}$).',
    },
  },
  '4/lem-4.9': {
    toyExample: {
      title: 'Permuting Mod 5 by Multiplying by 3',
      setup: 'Multiply $\\{0, 1, 2, 3, 4\\}$ by $a = 3$ (coprime to $5$):',
      math: ['(3 \\cdot 0,\\; 3 \\cdot 1,\\; 3 \\cdot 2,\\; 3 \\cdot 3,\\; 3 \\cdot 4) \\bmod 5 = (0, 3, 1, 4, 2)'],
      result: 'Every residue modulo $5$ appears once, which also reflects why $3x \\equiv b \\pmod{5}$ has a unique solution for every $b$.',
    },
    quickCheck: {
      question: 'Does multiplying $\\{0, 1, 2, 3, 4, 5\\}$ by $a = 2$ produce a complete residue system mod $6$?',
      options: [
        'Yes, because $2$ is prime',
        'No, because $\\gcd(2, 6) = 2 > 1$ (only even residues $\\{0, 2, 4\\}$ appear)',
        'Yes, after shifting by $+1$',
      ],
      answerIndex: 1,
      explanation: 'Only multipliers with $\\gcd(a, m) = 1$ permute a complete residue system; multiplying by $2$ maps $\\mathbb{Z}/6\\mathbb{Z}$ two-to-one onto $\\{0, 2, 4\\}$.',
    },
  },
  '4/thm-4.16': {
    toyExample: {
      title: 'Lifting x² ≡ 2 (mod 7) to Modulo 49',
      setup: 'Start with root $r = 3$ of $P(x) = x^2 - 2 \\equiv 0 \\pmod{7}$, where $P\'(3) = 6 \\equiv -1 \\not\\equiv 0 \\pmod{7}$:',
      math: ['P(3 + 7t) = (3 + 7t)^2 - 2 \\equiv 7 + 42t \\equiv 0 \\pmod{49} \\iff 1 + 6t \\equiv 0 \\pmod{7} \\implies t = 1 \\implies r_2 = 10'],
      result: 'Direct check: $10^2 = 100 = 2(49) + 2 \\equiv 2 \\pmod{49}$.',
    },
    quickCheck: {
      question: 'When does a root $r$ of $P(x) \\equiv 0 \\pmod{p}$ lift uniquely to every higher power $p^k$?',
      options: [
        'Whenever $P\'(r) \\equiv 0 \\pmod{p}$',
        'Whenever $P\'(r) \\not\\equiv 0 \\pmod{p}$',
        'Always, for every polynomial $P \\in \\mathbb{Z}[X]$',
      ],
      answerIndex: 1,
      explanation: 'When $P\'(r) \\not\\equiv 0 \\pmod{p}$, $P\'(r)$ is invertible modulo $p$, so the linear lift equation determines each base-$p$ digit $t$ uniquely.',
    },
  },
  '4/thm-4.2': {
    whyItWorks:
      'The quotient map $\\mathbb{Z} \\to \\mathbb{Z}/m\\mathbb{Z}$ preserves addition and multiplication, so any integer polynomial built from $+$, $-$, and $\\times$ gives the same residue modulo $m$ whether you reduce inputs before or after evaluating.',
    toyExample: {
      title: 'Evaluating 999¹⁰⁰ + 2·1001⁵ Modulo 10',
      setup: 'Since $999 \\equiv -1 \\pmod{10}$ and $1001 \\equiv 1 \\pmod{10}$, substitute before taking powers:',
      math: ['999^{100} + 2\\cdot 1001^5 \\equiv (-1)^{100} + 2(1)^5 = 1 + 2 = 3 \\pmod{10}'],
      result: 'Ring compatibility allows replacing large bases with $\\pm 1$ before raising to high exponents.',
    },
    quickCheck: {
      question: 'If $a \\equiv b \\pmod{12}$, which smaller modulus must also satisfy $a \\equiv b$?',
      options: ['$12 \\cdot 2 = 24$', 'Every divisor $s \\mid 12$ (such as $3, 4, 6$)', 'Only primes larger than $12$'],
      answerIndex: 1,
      explanation: 'If $12 \\mid (a - b)$ and $s \\mid 12$, transitivity of divisibility yields $s \\mid (a - b)$, so congruences project downward to every positive divisor $s$ of $m$.',
    },
  },
  '4/def-4.4': {
    whyItWorks:
      'Any choice of one representative from each residue class in $\\mathbb{Z}/m\\mathbb{Z}$ works identically to $\\{0, 1, \\dots, m - 1\\}$ inside congruence calculations; keeping only representatives coprime to $m$ isolates the $\\varphi(m)$-element unit group $(\\mathbb{Z}/m\\mathbb{Z})^\\times$.',
    toyExample: {
      title: 'Least-Absolute CRS Mod 7 and RRS Mod 10',
      setup: 'Center representatives around $0$ modulo $7$, and select units coprime to $10$:',
      math: ['\\text{Balanced CRS}_7 = \\{-3, -2, -1, 0, 1, 2, 3\\}, \\qquad \\text{RRS}_{10} = \\{1, 3, 7, 9\\} \\; (\\varphi(10) = 4)'],
      result: 'Signed representatives in $\\{-3, \\dots, 3\\}$ halve the maximum magnitude during power calculations.',
    },
    quickCheck: {
      question: 'Is $S = \\{0, 1, 4, 9, 16\\}$ a complete residue system mod $5$?',
      options: [
        'Yes, it has $5$ elements',
        'No, because $16 \\equiv 1 \\pmod{5}$ and $9 \\equiv 4 \\pmod{5}$',
        'Yes, because squares are distinct',
      ],
      answerIndex: 1,
      explanation: 'Modulo $5$, these five integers reduce to $\\{0, 1, 4, 4, 1\\}$, omitting $2$ and $3$; a CRS modulo $5$ must hit all $5$ distinct classes.',
    },
  },
  '4/lem-4.6': {
    whyItWorks:
      'Eliminating one variable in a $2 \\times 2$ system multiplies by the adjugate matrix and leaves $\\Delta = ad - bc$ on the diagonal. Modulo $m$, multiplying by $\\Delta^{-1}$ is valid whenever $\\gcd(\\Delta, m) = 1$, reproducing Cramer’s rule in $\\mathbb{Z}/m\\mathbb{Z}$.',
    toyExample: {
      title: 'Solving 2x + 3y ≡ 1 and 5x + y ≡ 4 (mod 7)',
      setup: 'Compute $\\Delta = 2\\cdot 1 - 3\\cdot 5 = -13 \\equiv 1 \\pmod{7}$, which is coprime to $7$:',
      math: ['x \\equiv 1^{-1}(1\\cdot 1 - 3\\cdot 4) = -11 \\equiv 3 \\pmod{7}, \\qquad y \\equiv 1^{-1}(2\\cdot 4 - 5\\cdot 1) = 3 \\pmod{7}'],
      result: 'Checking both congruences confirms $2(3) + 3(3) = 15 \\equiv 1$ and $5(3) + 3 = 18 \\equiv 4 \\pmod{7}$.',
    },
    quickCheck: {
      question: 'When is a $2 \\times 2$ linear congruence system with determinant $\\Delta = ad - bc$ guaranteed to have a unique solution mod $m$?',
      options: ['$\\gcd(\\Delta, m) = 1$', '$\\Delta = 0$', '$\\gcd(a, m) = 1$'],
      answerIndex: 0,
      explanation: 'Inverting $\\Delta$ modulo $m$ requires $\\gcd(\\Delta, m) = 1$, the modular analogue of $\\Delta \\neq 0$ over $\\mathbb{R}$.',
    },
  },
  '4/lem-4.10': {
    whyItWorks:
      'Every nonzero class in $\\mathbb{Z}/p\\mathbb{Z}$ has a unique inverse, and since $p$ is prime, $x^2 \\equiv 1 \\pmod{p}$ has only the two solutions $x \\equiv \\pm 1$. Pairing every other element with its distinct inverse leaves only $1$ and $p - 1$ unpaired in $(p - 1)!$.',
    toyExample: {
      title: 'Inverse Pairing in (ℤ/7ℤ)× Proves 6! ≡ −1 (mod 7)',
      setup: 'Group $\\{2, 3, 4, 5\\}$ into inverse pairs modulo $7$:',
      math: ['(2 \\cdot 4) \\equiv 1, \\quad (3 \\cdot 5) \\equiv 1 \\pmod{7} \\implies 6! = 1 \\cdot (2\\cdot 4)(3\\cdot 5) \\cdot 6 \\equiv 6 \\equiv -1 \\pmod{7}'],
      result: 'Both interior pairs multiply to $1 \\pmod{7}$, leaving $1 \\cdot (-1) = -1$.',
    },
    quickCheck: {
      question: 'Why does inverse pairing fail to give $(n-1)! \\equiv -1$ when $n = 15$?',
      options: [
        'Because $n = 15$ is composite, zero divisors like $3$ and $5$ sit in $\\{1,\\dots,14\\}$ so $3 \\cdot 5 = 15 \\equiv 0 \\pmod{15}$',
        'Because $15$ is odd',
        'Because $14$ is even',
      ],
      answerIndex: 0,
      explanation: 'For every composite $n > 4$, nontrivial divisors of $n$ appear inside $(n - 1)!$ and make $(n - 1)! \\equiv 0 \\pmod{n}$.',
    },
  },
  '4/def-4.11': {
    whyItWorks:
      'Whenever $\\gcd(a, m) = 1$, multiplying by $a^{-1} \\pmod{m}$ gives a well-defined meaning to dividing by $a$ modulo $m$, so rational expressions with coprime denominators can be manipulated directly inside congruences.',
    toyExample: {
      title: 'Evaluating 1/2 + 1/3 Modulo 7',
      setup: 'Since $\\gcd(2, 7) = \\gcd(3, 7) = 1$, either add as $5/6$ first or invert $2^{-1} \\equiv 4$ and $3^{-1} \\equiv 5 \\pmod{7}$:',
      math: ['\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6} \\equiv \\frac{5}{-1} = -5 \\equiv 2 \\pmod{7} \\qquad (4 + 5 = 9 \\equiv 2)'],
      result: 'Combining the rational fractions to $5/6$ and replacing $6$ by $-1 \\pmod{7}$ avoids computing separate inverses.',
    },
    quickCheck: {
      question: 'Which modular fraction is well-defined modulo $15$?',
      options: ['$7/3 \\pmod{15}$', '$4/5 \\pmod{15}$', '$1/7 \\pmod{15}$ ($\\gcd(7,15)=1$)'],
      answerIndex: 2,
      explanation: 'A modular fraction $r/a \\pmod{m}$ requires $\\gcd(a, m) = 1$: since $3 \\mid 15$ and $5 \\mid 15$, only $a = 7$ is invertible modulo $15$ ($7^{-1} \\equiv 13 \\pmod{15}$).',
    },
  },
  '4/lem-4.12': {
    whyItWorks:
      'Ordinary fraction identities depend only on commutative ring laws and inverting common denominators, so $r/a + s/b = (rb + sa)/(ab)$ commutes with reduction modulo $m$ whenever all denominators are coprime to $m$.',
    toyExample: {
      title: 'Summing 1 + 1/2 + 1/3 Modulo 5 via Fraction Addition',
      setup: 'Combine $1 + 1/2 + 1/3 = 11/6$ in $\\mathbb{Z}_{(5)}$ before reducing modulo $5$:',
      math: ['\\frac{11}{6} \\equiv \\frac{1}{1} = 1 \\pmod{5} \\qquad (\\text{check: } 1 + 3 + 2 = 6 \\equiv 1 \\pmod{5})'],
      result: 'Adding rational terms before applying $\\pi_5$ reduces the entire sum in one step instead of inverting each denominator separately.',
    },
    quickCheck: {
      question: 'If $1 + 1/2 + 1/3 + 1/4 = 25/12$, why can we not apply $\\pi_6$ to $25/12$?',
      options: [
        'Because $25$ is a square',
        'Because $\\gcd(12, 6) = 6 \\neq 1$ ($12$ is not a unit mod $6$, so $25/12 \\notin \\mathbb{Z}_{(6)}$)',
        'Because sums of fractions exceed $6$',
      ],
      answerIndex: 1,
      explanation: 'The localization $\\mathbb{Z}_{(m)}$ contains only rationals whose lowest-terms denominator is coprime to $m$; $12$ is invertible mod $5$, but not mod $6$.',
    },
  },
  '4/lem-4.13': {
    whyItWorks:
      'Because $\\mathbb{Z}/m\\mathbb{Z}$ is finite, any sufficiently long list of derived objects must repeat a class: $n + 1$ prefix sums force a divisible subarray, $m^k + 1$ state tuples force recurrence periodicity, and $9$ vectors in $(\\mathbb{Z}/3\\mathbb{Z})^2$ leave no room to avoid a zero-sum triple.',
    toyExample: {
      title: 'Zero-Sum Subarray Mod 4 Among {3, 1, 2, 3}',
      setup: 'List the $5$ prefix sums modulo $4$ ($P_0 = 0, P_1 = 3, P_2 = 0, P_3 = 2, P_4 = 1$):',
      math: ['P_0 \\equiv P_2 \\equiv 0 \\pmod{4} \\implies a_1 + a_2 = 3 + 1 = 4 \\equiv 0 \\pmod{4}'],
      result: 'Five prefix sums placed into four residue classes modulo $4$ guarantee at least one matching pair.',
    },
    quickCheck: {
      question: 'Including $P_0 = 0$, how many prefix sums $P_0, P_1, \\dots, P_n$ do $n$ integers $a_1, \\dots, a_n$ produce modulo $n$?',
      options: ['$n$ prefix sums', '$n + 1$ prefix sums in $n$ residue classes, guaranteeing a collision', '$n - 1$ prefix sums'],
      answerIndex: 1,
      explanation: 'Adjoining the empty prefix $P_0 = 0$ creates $n + 1$ prefix sums across $n$ residue classes modulo $n$, guaranteeing $P_j \\equiv P_{i-1} \\pmod{n}$ for some $1 \\le i \\le j \\le n$.',
    },
  },
  '4/lem-4.14': {
    whyItWorks:
      'Raising both sides to the $m$-th power forces every error term beyond $b^m$ to gain at least one additional factor of $m$: the linear perturbation multiplies by the exponent $m$ itself, and quadratic or higher perturbations multiply $m^k$ against itself.\n\nUnlike prime-only Hensel lifting, this exponent boost works for every composite modulus $m$ without needing derivatives.',
    toyExample: {
      title: 'Lifting 3 ≡ 1 (mod 2) Through Powers of 2',
      setup: 'Apply Lemma 4.14 repeatedly with $m = 2$, raising to the $2$-nd power at each step:',
      math: ['3 \\equiv 1 \\pmod{2} \\implies 3^2 = 9 \\equiv 1 \\pmod{4} \\implies 9^2 = 81 \\equiv 1 \\pmod{8}'],
      result: 'Each squaring adds at least one factor of $2$ to the modulus, and the same binomial argument works for any integer $m \\ge 1$, composite or prime.',
    },
    quickCheck: {
      question: 'If $a \\equiv b \\pmod{100}$, modulo which higher modulus must $a^{10} \\equiv b^{10}$ hold by Binomial Lifting?',
      options: ['$1000$ ($= 10^3$)', '$110$', '$200$'],
      answerIndex: 0,
      explanation: 'Lemma 4.14 with $m = 10$ and $k = 2$ lifts $a \\equiv b \\pmod{10^2}$ to $a^{10} \\equiv b^{10} \\pmod{10^3 = 1000}$.',
    },
  },
  '4/lem-4.15': {
    whyItWorks:
      'Because $\\mathbb{Z}/p\\mathbb{Z}$ has no zero divisors, factoring out each root $(x - r)$ drops the degree by $1$ and caps a degree-$d$ congruence at $d$ roots. Modulo a composite $m = \\prod p_i^{e_i}$, CRT pairs roots independently across prime powers and multiplies the total count.',
    toyExample: {
      title: 'Root Counts of x² ≡ 1 Modulo 7 vs. Modulo 15',
      setup: 'Compare the prime modulus $7$ with the composite modulus $15 = 3 \\cdot 5$ via CRT:',
      math: ['\\bmod 7:\\; x \\in \\{1, 6\\} \\; (2 \\text{ roots}); \\qquad \\bmod 15:\\; x \\in \\{1, 4, 11, 14\\} \\; (2 \\cdot 2 = 4 \\text{ roots})'],
      result: 'Modulo composite $15$, the two roots mod $3$ and two roots mod $5$ combine into four solutions.',
    },
    quickCheck: {
      question: 'How many incongruent solutions does the quadratic congruence $x^2 \\equiv 1 \\pmod{8}$ have modulo $8$?',
      options: [
        'At most $2$ (namely $x \\equiv \\pm 1 \\pmod{8}$)',
        '$4$ solutions: $x \\equiv 1, 3, 5, 7 \\pmod{8}$',
        '$8$ solutions (every residue mod $8$)',
      ],
      answerIndex: 1,
      explanation: 'Because $8$ is composite, $\\mathbb{Z}/8\\mathbb{Z}$ has zero divisors and the prime degree bound does not apply: every odd integer satisfies $(2k + 1)^2 = 4k(k + 1) + 1 \\equiv 1 \\pmod{8}$, giving $4$ solutions.',
    },
  },
  '4/l3.3': {
    whyItWorks:
      'Visible lattice points from the origin correspond precisely to coprime coordinate pairs, so hiding an entire square block means giving every interior coordinate pair a shared prime obstacle.\n\nDedicating a fresh prime to each position decouples the horizontal shifts from the vertical shifts, guaranteeing that no prime appears in two distinct moduli within the same congruence system.',
    toyExample: {
      title: 'Constructing a 2 × 2 Invisible Block Using {2, 3, 5, 7}',
      setup: 'Place $p = \\begin{pmatrix} 2 & 3 \\\\ 5 & 7 \\end{pmatrix}$ so row products are $A_1 = 6, A_2 = 35$ and column products are $B_1 = 10, B_2 = 21$:',
      math: [
        'x_0 \\equiv -1 \\pmod{6},\\; x_0 \\equiv -2 \\pmod{35} \\implies x_0 = 173',
        'y_0 \\equiv -1 \\pmod{10},\\; y_0 \\equiv -2 \\pmod{21} \\implies y_0 = 19',
      ],
      result: 'Checking all four points $(173 + i, 19 + j)$ gives $\\gcd(174, 20) = 2$, $\\gcd(174, 21) = 3$, $\\gcd(175, 20) = 5$, and $\\gcd(175, 21) = 7$, so none is coprime.',
    },
    quickCheck: {
      question: 'Why must the $n^2$ primes $p_{i,j}$ be chosen distinct across all $n^2$ cells in the CRT lattice construction?',
      options: [
        'So every pair $(A_i, A_{i\'})$ across rows and $(B_j, B_{j\'})$ across columns stays pairwise coprime for CRT',
        'Because primes only divide consecutive integers if repeated',
        'To make $x_0 = y_0$',
      ],
      answerIndex: 0,
      explanation: 'Theorem 4.7 requires pairwise coprime moduli $A_1, \\dots, A_n$ (and similarly $B_1, \\dots, B_n$), which is guaranteed when no prime is reused in the $n \\times n$ grid.',
    },
  },
  '4/we-4.16': {
    toyExample: {
      title: 'Prime-Power Splitting on x ≡ 1 (mod 6), x ≡ 7 (mod 10)',
      setup: 'Split $6 = 2 \\cdot 3$ and $10 = 2 \\cdot 5$ to test overlap at $p = 2$ before running CRT:',
      math: [
        'x \\equiv 1 \\pmod{2} \\text{ and } x \\equiv 7 \\equiv 1 \\pmod{2} \\;(\\text{compatible})',
        'x \\equiv 1 \\pmod{2},\\; x \\equiv 1 \\pmod{3},\\; x \\equiv 2 \\pmod{5} \\implies x \\equiv 7 \\pmod{30}',
      ],
      result: 'Direct check confirms $7 = 1(6) + 1$ and $7 = 0(10) + 7$, repeating uniquely modulo $\\operatorname{lcm}(6, 10) = 30$ rather than $60$.',
    },
    quickCheck: {
      question: 'Does the non-coprime system $x \\equiv 5 \\pmod{12}$ and $x \\equiv 11 \\pmod{18}$ admit an integer solution?',
      options: [
        'No, because $\\gcd(12, 18) = 6 > 1$',
        'No, because $5 \\not\\equiv 11 \\pmod{12}$',
        'Yes: $5 \\equiv 11 \\pmod{6}$ satisfies compatibility, giving the unique class $x \\equiv 29 \\pmod{36}$',
      ],
      answerIndex: 2,
      explanation: 'Non-coprime moduli do not prevent solutions. Compatibility requires $a_1 \\equiv a_2 \\pmod{\\gcd(m_1, m_2)}$; here $11 - 5 = 6$ is divisible by $\\gcd(12, 18) = 6$, yielding $x \\equiv 29 \\pmod{36}$.',
    },
  },
  '4/we-4.17': {
    toyExample: {
      title: 'Modular Cramer’s Rule on a 2 × 2 System Mod 8',
      setup: 'Solve $3x + y \\equiv 5 \\pmod{8}$ and $x + 2y \\equiv 4 \\pmod{8}$:',
      math: [
        '\\Delta = 3(2) - 1(1) = 5, \\qquad 5^{-1} \\equiv 5 \\pmod{8}',
        'x \\equiv 5(5\\cdot 2 - 1\\cdot 4) = 30 \\equiv 6 \\pmod{8}, \\qquad y \\equiv 5(3\\cdot 4 - 5\\cdot 1) = 35 \\equiv 3 \\pmod{8}',
      ],
      result: 'Checking both equations ($3\\cdot 6 + 3 = 21 \\equiv 5$ and $6 + 2\\cdot 3 = 12 \\equiv 4 \\pmod{8}$) confirms the unique solution.',
    },
    quickCheck: {
      question: 'When does a $2 \\times 2$ linear congruence system $ax + by \\equiv r$, $cx + dy \\equiv s \\pmod{16}$ have a unique solution $(x, y) \\pmod{16}$ for every right-hand side $(r, s)$?',
      options: [
        'Whenever $\\Delta = ad - bc$ is odd',
        'Whenever $\\Delta = ad - bc \\neq 0$',
        'Whenever $a$ and $d$ are both odd',
      ],
      answerIndex: 0,
      explanation: 'By Lemma 4.6, unique solvability holds if and only if $\\gcd(\\Delta, 16) = 1$, which for modulus $16 = 2^4$ means $\\Delta$ is odd.',
    },
  },
  '4/we-4.18': {
    toyExample: {
      title: 'Sum Invariant at m = 3 (Works) vs. m = 4 (Fails)',
      setup: 'Compare $\\sum_{i=1}^m c_i \\equiv \\frac{m(m - 1)}{2} \\pmod{m}$ against $2 \\cdot \\frac{m(m - 1)}{2} \\pmod{m}$:',
      math: [
        'm = 3:\\; (0 + 0,\\; 1 + 1,\\; 2 + 2) \\equiv (0, 2, 1) \\pmod{3} \\;(\\text{valid CRS})',
        'm = 4:\\; \\sum (a_i + b_i) \\equiv 6 + 6 \\equiv 0 \\not\\equiv 2 \\equiv \\sum c_i \\pmod{4} \\;(\\text{impossible})',
      ],
      result: 'Every even $m$ produces a parity mismatch $0 \\not\\equiv m/2 \\pmod{m}$, whereas every odd $m$ succeeds with $a_i = b_i = i$.',
    },
    quickCheck: {
      question: 'For an even modulus $m$, what is the sum $0 + 1 + 2 + \\dots + (m - 1) \\pmod{m}$?',
      options: ['$0 \\pmod{m}$', '$m/2 \\pmod{m}$', '$1 \\pmod{m}$'],
      answerIndex: 1,
      explanation: 'Because $m - 1$ is odd, $\\frac{m}{2}(m - 1) = \\frac{m}{2} \\cdot m - \\frac{m}{2} \\equiv \\frac{m}{2} \\pmod{m}$, which doubles to $0 \\not\\equiv m/2 \\pmod{m}$.',
    },
  },
  '4/we-4.19': {
    toyExample: {
      title: 'Wolstenholme Numerator at p = 5 vs. Edge Failure at p = 3',
      setup: 'Compute $H_{p-1} = \\sum_{k=1}^{p-1} \\frac{1}{k}$ explicitly for $p = 5$ and $p = 3$:',
      math: [
        'p = 5:\\; H_4 = 1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} = \\frac{25}{12} \\implies 5^2 \\mid 25',
        'p = 3:\\; H_2 = 1 + \\frac{1}{2} = \\frac{3}{2} \\implies 3 \\mid 3 \\text{ but } 3^2 \\nmid 3',
      ],
      result: 'At $p = 5$, $\\sum_{j=1}^4 j^2 = 30 \\equiv 0 \\pmod{5}$ supplies the second factor of $5$; at $p = 3$, $\\sum_{j=1}^2 j^2 = 5 \\not\\equiv 0 \\pmod{3}$ because $6$ is not invertible mod $3$.',
    },
    quickCheck: {
      question: 'Where in the proof of $p^2 \\mid \\operatorname{num}(H_{p-1})$ is the hypothesis $p \\ge 5$ actually used?',
      options: [
        'To guarantee that $\\sum_{j=1}^{p-1} j^2 = \\frac{(p - 1)p(2p - 1)}{6}$ is divisible by $p$ (which fails when $p \\mid 6$)',
        'Because $H_{p-1}$ has an odd number of terms for $p = 3$',
        'Because $k \\mapsto k^{-1}$ is not a bijection modulo $3$',
      ],
      answerIndex: 0,
      explanation: 'For $p = 2$ or $p = 3$, the denominator $6$ cancels the factor $p$ in $p(p - 1)(2p - 1)/6$; for $p \\ge 5$, $\\gcd(6, p) = 1$ keeps the factor $p$ intact.',
    },
  },
  '4/we-4.20': {
    toyExample: {
      title: 'Wilson Product Obstruction at p = 5',
      setup: 'Suppose $a_i b_i$ forms a CRS mod $5$. The single multiple of $5$ must come from pairing $5$ with $5$ (leaving $4$ nonzero classes):',
      math: [
        '\\prod_{k \\neq i} (a_k b_k) \\equiv (4!)^2 \\equiv (-1)^2 = +1 \\pmod{5}',
        '\\text{Yet any reduced residue system satisfies } \\prod_{r=1}^4 r = 4! \\equiv -1 \\pmod{5}',
      ],
      result: 'At $p = 5$, comparing $+1 \\equiv (4!)^2$ against $-1 \\equiv 4! \\pmod{5}$ forces $5 \\mid 2$, ruling out any valid pairing; the exact same clash holds for every odd prime $p$.',
    },
    quickCheck: {
      question: 'Why does the contradiction $(p - 1)!^2 \\equiv (p - 1)! \\pmod{p}$ fail at $p = 2$?',
      options: [
        'Because $+1 \\equiv -1 \\pmod{2}$, and indeed $(1, 2) \\cdot (1, 2) = (1, 4) \\equiv (1, 0) \\pmod{2}$ is a CRS',
        'Because $2$ has no complete residue system',
        'Because Wilson’s Theorem is false for $p = 2$',
      ],
      answerIndex: 0,
      explanation: 'Wilson’s Theorem holds for $p = 2$ ($1! \\equiv -1 \\equiv 1 \\pmod{2}$), so $+1 \\equiv -1 \\pmod{2}$ produces no clash and $(1 \\cdot 1, 2 \\cdot 2) \\equiv (1, 0)$ works.',
    },
  },
  '4/we-4.21': {
    toyExample: {
      title: 'Two Consecutive Non-Squarefree Integers via (2², 3²)',
      setup: 'Solve $n + 1 \\equiv 0 \\pmod{4}$ and $n + 2 \\equiv 0 \\pmod{9}$:',
      math: [
        'n \\equiv 3 \\pmod{4},\\; n \\equiv 7 \\pmod{9} \\implies n = 7 \\implies (n + 1, n + 2) = (8, 9) = (2^2 \\cdot 2,\\; 3^2)',
      ],
      result: 'Both $8 = 2^2 \\cdot 2$ and $9 = 3^2$ carry prime-square factors, and the same distinct-prime-square assignment extends to any run length $k$.',
    },
    quickCheck: {
      question: 'Why must the moduli $p_1^2, p_2^2, \\dots, p_k^2$ in $n \\equiv -i \\pmod{p_i^2}$ use pairwise distinct primes $p_i$?',
      options: [
        'So the moduli $p_i^2$ are pairwise coprime and CRT guarantees a solution',
        'Because $p^2$ never divides an odd integer',
        'To make $n + 1$ prime',
      ],
      answerIndex: 0,
      explanation: 'Distinct primes make $p_1^2, \\dots, p_k^2$ pairwise coprime, guaranteeing a unique residue class modulo $(p_1 \\cdots p_k)^2$ by Theorem 4.7.',
    },
  },
  '4/we-4.22': {
    toyExample: {
      title: 'Repunit Pigeonhole Collision for n = 6 vs. n = 7',
      setup: 'Track $R_k \\bmod 6$ until two repunits repeat:',
      math: [
        'n = 6:\\; R_1 \\equiv 1,\\; R_2 \\equiv 5,\\; R_3 \\equiv 3,\\; R_4 \\equiv 1 \\pmod{6} \\implies R_4 - R_1 = 1110 = 6 \\cdot 185',
        'n = 7 \\;(\\gcd(7, 10) = 1):\\; 7 \\mid R_6 = 111111 = 7 \\cdot 15873 \\quad (6 \\le 7)',
      ],
      result: 'For $n = 6$, the trailing zero in $1110 = 10 \\cdot 111$ is mandatory because $2 \\mid 6$; for $n = 7$, $\\gcd(7, 10) = 1$ cancels powers of $10$ and leaves the pure repunit $R_6 = 111111$.',
    },
    quickCheck: {
      question: 'Why does the pure repunit conclusion $n \\mid R_m$ require $\\gcd(n, 10) = 1$?',
      options: [
        'Because every repunit $R_m$ ends in $1$, so neither $2$ nor $5$ can ever divide $R_m$',
        'Because Pigeonhole fails when $n$ is even',
        'Because $R_m$ is always prime',
      ],
      answerIndex: 0,
      explanation: 'The difference $R_j - R_i = 10^i R_{j-i}$ always produces a $0\\text{–}1$ multiple, yet canceling $10^i$ requires $\\gcd(n, 10) = 1$ since no repunit is divisible by $2$ or $5$.',
    },
  },
};
