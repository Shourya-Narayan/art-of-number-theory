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
    whyItWorks:
      'Because $\\mathbb{Z}/m\\mathbb{Z}$ is finite, $x \\mapsto ax \\bmod m$ is a bijection precisely when it is injective. By Theorem 4.3, this holds if and only if $\\gcd(a, m) = 1$. Otherwise $d = \\gcd(a, m) > 1$ maps residue classes $d$-to-$1$ onto the multiples of $d$.',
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
    whyItWorks:
      'Expanding $P(r + t p^k)$ modulo $p^{k+1}$ drops all terms of degree $2$ or higher in $t p^k$, leaving the linear approximation $P(r) + t p^k P\'(r) \\equiv 0 \\pmod{p^{k+1}}$. Dividing by $p^k$ gives a linear congruence for the base-$p$ digit $t$, which has a unique solution whenever $p \\nmid P\'(r)$.',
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
      options: ['$12 \\cdot 2 = 24$', 'Every divisor $n \\mid 12$ (such as $3, 4, 6$)', 'Only primes larger than $12$'],
      answerIndex: 1,
      explanation: 'If $12 \\mid (a - b)$ and $n \\mid 12$, transitivity of divisibility yields $n \\mid (a - b)$, so congruences project downward to every divisor of $m$.',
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
      setup: 'Compute $\\Delta = 2\\cdot 1 - 3\\cdot 5 = -13 \\equiv 1 \\pmod 7$, which is coprime to $7$:',
      math: ['x \\equiv 1^{-1}(1\\cdot 1 - 3\\cdot 4) = -11 \\equiv 3 \\pmod 7, \\qquad y \\equiv 1^{-1}(2\\cdot 4 - 5\\cdot 1) = 3 \\pmod 7'],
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
      math: ['(2 \\cdot 4) \\equiv 1, \\quad (3 \\cdot 5) \\equiv 1 \\pmod 7 \\implies 6! = 1 \\cdot (2\\cdot 4)(3\\cdot 5) \\cdot 6 \\equiv 6 \\equiv -1 \\pmod 7'],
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
      math: ['\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6} \\equiv \\frac{5}{-1} = -5 \\equiv 2 \\pmod 7 \\qquad (4 + 5 = 9 \\equiv 2)'],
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
      math: ['\\frac{11}{6} \\equiv \\frac{1}{1} = 1 \\pmod 5 \\qquad (\\text{check: } 1 + 3 + 2 = 6 \\equiv 1 \\pmod 5)'],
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
      math: ['P_0 \\equiv P_2 \\equiv 0 \\pmod 4 \\implies a_1 + a_2 = 3 + 1 = 4 \\equiv 0 \\pmod 4'],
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
      'In the binomial expansion of $(b + q m^k)^m$, the $j = 1$ term picks up a factor of $m$ from $\\binom{m}{1} = m$ (reaching $m^{k+1}$), while every $j \\ge 2$ term carries $m^{jk}$ with $jk \\ge 2k \\ge k + 1$, so all terms past $b^m$ vanish modulo $m^{k+1}$.',
    toyExample: {
      title: 'Lifting 3 ≡ 1 (mod 2) Through Powers of 2',
      setup: 'Apply Lemma 4.14 repeatedly with $m = 2$, raising to the $2$-nd power at each step:',
      math: ['3 \\equiv 1 \\pmod 2 \\implies 3^2 = 9 \\equiv 1 \\pmod 4 \\implies 9^2 = 81 \\equiv 1 \\pmod 8'],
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
      'Every grid cell $(x_0 + i, y_0 + j)$ needs a common prime divisor $p_{i,j}$. Assigning $n^2$ distinct primes to the $n^2$ cells makes both the row products $A_i = \\prod_j p_{i,j}$ and the column products $B_j = \\prod_i p_{i,j}$ pairwise coprime.\n\nCRT then solves for $x_0$ and $y_0$ independently via $x_0 \\equiv -i \\pmod{A_i}$ and $y_0 \\equiv -j \\pmod{B_j}$, ensuring $p_{i,j} \\mid \\gcd(x_0 + i, y_0 + j)$ at every cell.',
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
};
