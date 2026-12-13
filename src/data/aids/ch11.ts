import type { LearningAidEntry } from '../learningAids';

export const CH11_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 11: NONLINEAR DIOPHANTINE EQUATIONS
  // =========================================================================
  '11/bridge-11.0': {
    toyExample: {
      title: 'Killing x² + y² = 403 in Three Seconds (Weapon 1)',
      setup: 'Before factoring or bounding, check $403 \\bmod 4$:',
      math: ['x^2 + y^2 \\equiv 0, 1, \\text{ or } 2 \\pmod{4}, \\qquad 403 \\equiv 3 \\pmod{4} \\implies \\text{NO integer solutions!}'],
      result: 'Mod-$4$ triage kills the entire equation in one glance without writing a single factor!',
    },
    quickCheck: {
      question: 'What is the cheapest first test to run on $x^3 + y^3 + z^3 = 9k + 4$?',
      options: [
        'Vieta Jumping',
        'Check cubes modulo $9$ ($t^3 \\bmod 9 \\in \\{-1, 0, 1\\}$)',
        'Pell’s equation recurrence',
      ],
      answerIndex: 1,
      explanation: 'Since every cube is congruent to $-1, 0,$ or $+1 \\pmod{9}$, the sum of three cubes can ONLY be congruent to $-3, -2, -1, 0, 1, 2,$ or $3 \\pmod{9}$, NEVER $4$ or $5 \\pmod{9}$!',
    },
  },
  '11/bridge-11.1': {
    toyExample: {
      title: 'One Vieta Jump on a² + b² = 4(ab + 1)',
      setup: 'Start from $(a, b) = (8, 2)$ (check: $64 + 4 = 68 = 4(16 + 1)$). Fix $b = 2$ and flip $a$:',
      math: ['a\' = kb - a = 4(2) - 8 = 0 \\implies (0, 2) \\text{ solves } 0^2 + 2^2 = 4(0 + 1) \\implies k = 2^2 = 4!'],
      result: 'One single jump drops $(8, 2)$ straight to the boundary $(0, 2)$, exposing $k = 2^2$ on sight!',
    },
    quickCheck: {
      question: 'In Vieta Jumping, which formula guarantees the flipped root $x\'$ is an INTEGER?',
      options: [
        'Vieta’s product $x\' = C / x$',
        'Vieta’s sum $x\' = B - x$',
        'The quadratic discriminant $\\sqrt{B^2 - 4C}$',
      ],
      answerIndex: 1,
      explanation: 'Because $B$ and $x$ are integers, $x\' = B - x$ is automatically an integer without any divisibility check; Vieta’s product $C / x$ is used next to bound $x\' < x$!',
    },
  },
  '11/thm-11.1': {
    whyItWorks:
      'Multiplying by $a$ and adding $bc$ turns a tangled two-variable hyperbola $axy + bx + cy = d$ into a clean rectangle $(ax + c)(ay + b) = ad + bc$, where only finitely many divisor pairs can match the constant area!',
    toyExample: {
      title: 'Simon’s Trick on 1/x + 1/y = 1/4',
      setup: 'Clear denominators to $xy - 4x - 4y = 0$, then add $(-4)(-4) = 16$:',
      math: ['(x - 4)(y - 4) = 16 \\implies (x - 4, y - 4) \\in \\{(1, 16), (2, 8), (4, 4), (8, 2), (16, 1)\\}'],
      result: 'All $\\tau(16) = 5$ positive ordered pairs $(5, 20), (6, 12), (8, 8), (12, 6), (20, 5)$ drop straight out!',
    },
    quickCheck: {
      question: 'What constant must you add to both sides of $xy + 5x - 3y = 10$ to factor the left-hand side?',
      options: ['$15$', '$-15$', '$8$'],
      answerIndex: 1,
      explanation: '$(x - 3)(y + 5) = xy + 5x - 3y - 15$, so adding $-15$ gives $(x - 3)(y + 5) = -5$!',
    },
  },
  '11/thm-11.7': {
    toyExample: {
      title: 'Generating Primitive Pythagorean Triples from (m, n)',
      setup: 'Plug coprime opposite-parity pairs $(m, n)$ into $(m^2 - n^2,\\; 2mn,\\; m^2 + n^2)$:',
      math: ['(m, n) = (2, 1) \\to (3, 4, 5), \\qquad (3, 2) \\to (5, 12, 13), \\qquad (4, 1) \\to (15, 8, 17)'],
      result: 'If $m, n$ are both odd (like $(3, 1) \\to (8, 6, 10)$), all three entries share factor $2$ and the triple is NOT primitive!',
    },
    quickCheck: {
      question: 'In a primitive Pythagorean triple $x^2 + y^2 = z^2$, what is the parity of the legs $x$ and $y$?',
      options: [
        'Both $x$ and $y$ are odd',
        'One leg is even and the other leg is odd',
        'Both $x$ and $y$ are even',
      ],
      answerIndex: 1,
      explanation: 'Both even breaks primitivity, and both odd makes $x^2 + y^2 \\equiv 2 \\pmod{4}$, which can NEVER be a square $z^2$!',
    },
  },
  '11/thm-11.9': {
    toyExample: {
      title: 'Why Fermat Proved x⁴ + y⁴ = z² Instead of x⁴ + y⁴ = z⁴',
      setup: 'Strengthening the right-hand side from $z^4$ to $z^2$ lets the descent close cleanly:',
      math: ['x^4 + y^4 = z^2 \\implies x^2 = u^2 - v^2,\\; y^2 = 2uv,\\; z = u^2 + v^2 \\implies \\text{new smaller } (x_1, y_1, z_1) \\text{ with } z_1 < z'],
      result: 'Sometimes proving a STRONGER theorem makes induction or descent far easier because the hypothesis reproduces itself!',
    },
    quickCheck: {
      question: 'How does proving $x^4 + y^4 = z^2$ has no positive integer solutions immediately settle Fermat’s Last Theorem for $n = 4$?',
      options: [
        'By setting $z = w^2$ inside $x^4 + y^4 = w^4 = (w^2)^2$',
        'By multiplying both sides by $z^2$',
        'By taking square roots of all three terms',
      ],
      answerIndex: 0,
      explanation: 'Any positive solution $(x, y, w)$ to $x^4 + y^4 = w^4$ immediately gives a positive solution $(x, y, w^2)$ to $x^4 + y^4 = z^2$!',
    },
  },
  '11/thm-11.11': {
    toyExample: {
      title: 'Tracing the IMO 1988 P6 Ladder for k = 9',
      setup: 'For $k = 3^2 = 9$, starting from $(0, 3)$ and jumping UP with $a_{n+1} = 9 a_n - a_{n-1}$:',
      math: ['(0, 3) \\to (3, 27) \\to (27, 240) \\qquad (27^2 + 3^2 = 738 = 9(81 + 1)!)'],
      result: 'Every solution on the $k = 9$ branch climbs up from $(0, 3)$ and descends right back down to $(0, 3)$!',
    },
    quickCheck: {
      question: 'In IMO 1988 P6, if $k = (a^2 + b^2)/(ab + 1)$ is an integer for positive integers $a, b$, what MUST $k$ be?',
      options: ['A prime number', 'A perfect square', 'An even integer'],
      answerIndex: 1,
      explanation: 'Vieta Jumping descends any positive solution down to $(x, 0)$, where $(x^2 + 0)/(0 + 1) = x^2$ locks $k$ as a perfect square!',
    },
  },
  '11/thm-11.14': {
    whyItWorks:
      'The norm $(x + y\\sqrt{d})(x - y\\sqrt{d}) = x^2 - dy^2$ is multiplicative: multiplying two unit solutions produces a brand-new unit solution, so raising the smallest seed $(x_1 + y_1\\sqrt{d})^n$ generates ALL infinitely many solutions!',
    toyExample: {
      title: 'Pell Ladder for x² − 2y² = 1',
      setup: 'Fundamental solution $(x_1, y_1) = (3, 2)$. Multiply $(x_n + y_n\\sqrt{2})$ by $(3 + 2\\sqrt{2})$:',
      math: ['(3, 2) \\to (17, 12) \\to (99, 70) \\qquad (17^2 - 2\\cdot 12^2 = 289 - 288 = 1!)'],
      result: 'Each step obeys $x_{n+1} = 6x_n - x_{n-1}$ and $y_{n+1} = 6y_n - y_{n-1}$, growing exponentially while keeping $x^2 - 2y^2 = 1$!',
    },
    quickCheck: {
      question: 'Does $x^2 - 9y^2 = 1$ have infinitely many positive integer solutions?',
      options: [
        'Yes, every Pell equation has infinitely many',
        'No, because $d = 9 = 3^2$ is a perfect square, factoring as $(x - 3y)(x + 3y) = 1$',
        'Yes, starting from $(3, 1)$',
      ],
      answerIndex: 1,
      explanation: 'Pell’s theorem strictly requires $d$ to be NON-SQUARE! When $d = k^2$, $(x - ky)(x + ky) = 1$ leaves only $(x, y) = (\\pm 1, 0)$.',
    },
  },
  '11/thm-11.15': {
    toyExample: {
      title: 'Negative Pell x² − 5y² = −1 vs. x² − 3y² = −1',
      setup: 'Test $(2, 1)$ for $d = 5$ and reduce mod $3$ for $d = 3$:',
      math: ['2^2 - 5(1^2) = -1 \\;(\\text{solvable!}), \\qquad x^2 - 3y^2 = -1 \\implies x^2 \\equiv -1 \\pmod{3} \\;(\\text{IMPOSSIBLE!})'],
      result: 'Any prime $q \\equiv 3 \\pmod{4}$ dividing $d$ kills $x^2 - dy^2 = -1$ immediately!',
    },
    quickCheck: {
      question: 'Which negative Pell equation is IMMEDIATELY impossible modulo $4$ or modulo a prime $q \\equiv 3 \\pmod{4}$?',
      options: ['$x^2 - 2y^2 = -1$', '$x^2 - 7y^2 = -1$', '$x^2 - 5y^2 = -1$'],
      answerIndex: 1,
      explanation: 'For $d = 7 \\equiv 3 \\pmod{4}$, $x^2 \\equiv -1 \\pmod{7}$ has no solution (since $\\left(\\frac{-1}{7}\\right) = -1$), killing $x^2 - 7y^2 = -1$!',
    },
  },
  '11/thm-11.16': {
    whyItWorks:
      'Every quadratic irrational $\\sqrt{d}$ repeats its continued-fraction digits periodically; the convergents right before the end of each period minimize $|p^2 - dq^2|$ and land directly on $\\pm 1$!',
    toyExample: {
      title: 'Solving x² − 7y² = 1 via √7 = [2; 1, 1, 1, 4]',
      setup: 'The period has length $L = 4$ (even), so evaluate convergent $p_3 / q_3$ for $[2; 1, 1, 1]$:',
      math: ['[2; 1, 1, 1] = 2 + \\frac{1}{1 + \\frac{1}{1 + 1}} = 2 + \\frac{2}{3} = \\frac{8}{3} \\implies 8^2 - 7(3^2) = 64 - 63 = 1!'],
      result: 'One tiny fraction evaluation lands straight on the exact fundamental solution $(8, 3)$!',
    },
    quickCheck: {
      question: 'If the continued fraction of $\\sqrt{d}$ has an ODD period length $L$, what does the $(L - 1)$-th convergent $p_{L-1}/q_{L-1}$ solve?',
      options: [
        '$x^2 - dy^2 = +1$',
        '$x^2 - dy^2 = -1$ (Negative Pell!)',
        '$x^2 - dy^2 = 0$',
      ],
      answerIndex: 1,
      explanation: 'Odd period length $L$ makes $(-1)^L = -1$, so the end of the first period solves Negative Pell $x^2 - dy^2 = -1$, and the second period ($2L - 1$) solves $+1$!',
    },
  },
  '11/thm-11.17': {
    toyExample: {
      title: 'Multiplying Two 4-Square Sums via Euler’s Identity',
      setup: 'Write $3 = 1^2 + 1^2 + 1^2 + 0^2$ and $5 = 2^2 + 1^2 + 0^2 + 0^2$:',
      math: ['3 \\cdot 5 = 15 = 3^2 + 2^2 + 1^2 + 1^2'],
      result: 'Because sums of four squares stay closed under multiplication, proving Lagrange’s theorem for primes alone settles ALL integers!',
    },
    quickCheck: {
      question: 'Why does Lagrange’s Four-Square Theorem NOT need any modular restriction (unlike Two-Square Theorem)?',
      options: [
        'Because $4$ is a power of $2$',
        'Because every residue mod $p$ is a sum of two squares ($x^2 + y^2 \\equiv -1$), letting descent shrink $mp$ all the way to $p$',
        'Because every integer is a sum of three squares too',
      ],
      answerIndex: 1,
      explanation: 'Three squares still miss $8k + 7$ (like $7$ or $15$), whereas four squares clear every modular hurdle and descend cleanly to $m = 1$ for every prime $p$!',
    },
  },
};
