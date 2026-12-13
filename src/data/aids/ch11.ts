import type { LearningAidEntry } from '../learningAids';

export const CH11_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 11: NONLINEAR DIOPHANTINE EQUATIONS
  // =========================================================================
  '11/bridge-11.0': {
    whyItWorks:
      'Nonlinear integer equations are too wild to invert like linear algebra, so each tool acts as a progressively finer filter: small moduli rule out impossible residue patterns, size inequalities bound variables into finite boxes, factoring turns sums into finite divisor lists, and descent collapses minimal solutions into contradictions.',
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
    whyItWorks:
      'Viewing $a^2 - k b a + (b^2 - k) = 0$ as a quadratic in one variable exposes a hidden partner root $a\' = k b - a = (b^2 - k)/a$. Because jumping replaces the larger coordinate with a strictly smaller root whenever $a > b$, any positive solution must slide down to a base edge case where $a \\le b$ or $a\' \\le 0$.',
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
    whyItWorks:
      'Reducing $x^2 = (z - y)(z + y)$ forces $(z - y)/2$ and $(z + y)/2$ to be coprime positive integers whose product is the square $(x/2)^2$. Lemma 11.6 immediately splits them into pure squares $t^2$ and $s^2$, recovering all primitive triples without missing a single one.',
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
    whyItWorks:
      'Parametrizing the outer Pythagorean equation $(x^2)^2 + (y^2)^2 = z^2$ turns the odd leg into $y^2 = s^2 - t^2$ or $x^2 = 2st$, spawning a nested second Pythagorean triple $a^2 + b^2 = s^2$ whose legs are strictly smaller fourth roots $(x_1, y_1)$ with $z_1 < z_0$, violating the well-ordering of positive integers.',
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
    whyItWorks:
      'Minimizing $a + b$ among all counterexample pairs $(a, b)$ for a fixed non-square $k$ traps the Vieta partner root $a\' = kb - a = (b^2 - k)/a$: if $a\' = 0$, then $k = b^2$ is already a square; if $a\' < 0$, then $k(a\'b + 1) = (a\')^2 + b^2 > 0$ forces $a\'b + 1 > 0$, impossible since $b \\ge 1$ makes $a\'b + 1 \\le 0$; and $0 < a\' < a$ contradicts minimality of $a + b$.',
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
    whyItWorks:
      'Every integer solution to $x^2 - dy^2 = -1$ lifts by squaring to a $+1$ solution $(u + v\\sqrt{d})^2 = (u^2 + dv^2) + (2uv)\\sqrt{d}$, while modular reduction shows $-1$ must be a quadratic residue modulo every odd prime dividing $d$, excluding $p \\equiv 3 \\pmod 4$ and $4 \\mid d$.',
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
    whyItWorks:
      'Euler’s four-square norm identity $(a_1^2+a_2^2+a_3^2+a_4^2)(b_1^2+b_2^2+b_3^2+b_4^2) = c_1^2+c_2^2+c_3^2+c_4^2$ makes the set of sums of four squares multiplicatively closed, reducing everything to primes $p$. For odd primes, pigeonhole produces $x^2 + y^2 + 1 = mp$ with $1 \\le m < p$, and descent reduces $m$ to $1$.',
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
  '11/def-11.2': {
    whyItWorks:
      'When every monomial has total degree $d$, scaling all variables by $g = \\gcd(x_1, \\dots, x_k)$ factors out $g^d$ cleanly from the entire equation. Stripping $g$ lets you assume $\\gcd(u_1, \\dots, u_k) = 1$, unlocking coprime factoring lemmas and local $p$-adic contradictions that would otherwise be masked by common factors.',
    toyExample: {
      title: 'Strip common factors from 2x^2 = y^2 + z^2',
      setup: 'Substitute $(x, y, z) = (gu, gv, gw)$ with $g = \\gcd(x, y, z)$ in $2x^2 = y^2 + z^2$:',
      math: [
        '2(gu)^2 = (gv)^2 + (gw)^2 \\iff g^2(2u^2 - v^2 - w^2) = 0',
        '2u^2 = v^2 + w^2, \\qquad \\gcd(u, v, w) = 1',
      ],
      result: 'Dividing out $g^2$ leaves a coprime primitive equation where parity and $p$-adic checks apply cleanly!',
    },
    quickCheck: {
      question: 'Which Diophantine equation is NOT homogeneous, so dividing out $\\gcd(x, y)$ directly does NOT preserve it?',
      options: [
        '$x^3 + y^3 = 3z^3$',
        '$x^2 + y^2 = z^2$',
        '$x^2 - 5y^2 = 7$',
        '$xy + yz + zx = 0$',
      ],
      answerIndex: 2,
      explanation: 'In $x^2 - 5y^2 = 7$, the left side has degree $2$ while the constant $7$ has degree $0$, so scaling $(gx, gy)$ multiplies the left by $g^2$ without scaling $7$.',
    },
  },
  '11/lem-11.3': {
    whyItWorks:
      'Ordering $a_1 \\le a_2 \\le \\dots \\le a_n$ forces $1/a_1 \\ge 1/a_2 \\ge \\dots \\ge 1/a_n$, so their sum $r$ cannot exceed $n / a_1$, trapping the smallest denominator inside $1 \\le a_1 \\le \\lfloor n/r \\rfloor$. Peeling off $1/a_1$ leaves a positive remainder $r_2 = r - 1/a_1$ and repeats the exact same trap on the remaining $n - 1$ variables.',
    toyExample: {
      title: 'Bound a_1 in 1/a_1 + 1/a_2 + 1/a_3 = 1',
      setup: 'Order $1 \\le a_1 \\le a_2 \\le a_3$ in $\\frac{1}{a_1} + \\frac{1}{a_2} + \\frac{1}{a_3} = 1$:',
      math: [
        '1 = \\frac{1}{a_1} + \\frac{1}{a_2} + \\frac{1}{a_3} \\le \\frac{3}{a_1} \\implies a_1 \\in \\{2, 3\\}',
        'a_1 = 2:\\; \\frac{1}{a_2} + \\frac{1}{a_3} = \\frac{1}{2} \\le \\frac{2}{a_2} \\implies a_2 \\in \\{3, 4\\} \\implies (2, 3, 6),\\; (2, 4, 4)',
      ],
      result: 'Together with $a_1 = 3 \\implies (3, 3, 3)$, bounding reduces an infinite domain to three tuples!',
    },
    quickCheck: {
      question: 'If $1 \\le a_1 \\le a_2 \\le a_3 \\le a_4$ satisfy $\\frac{1}{a_1} + \\frac{1}{a_2} + \\frac{1}{a_3} + \\frac{1}{a_4} = 1$, what is the tightest upper bound on $a_1$?',
      options: [
        '$a_1 \\le 2$',
        '$a_1 \\le 4$',
        '$a_1 \\le 8$',
        '$a_1$ can be arbitrarily large',
      ],
      answerIndex: 1,
      explanation: 'With four terms $\\le 1/a_1$, their sum is $\\le 4/a_1$, so $1 \\le 4/a_1$ immediately enforces $a_1 \\le 4$.',
    },
  },
  '11/thm-11.4': {
    whyItWorks:
      'Integers leave a strict gap between $Q(n)^2$ and $(Q(n) + 1)^2$ containing zero perfect squares! Expanding $(Q(n) + c)^2$ matches the dominant higher-degree terms of $P(n)$ until only small remainder terms stay strictly bounded between consecutive square brackets for all large $n$.',
    toyExample: {
      title: 'Solve n^4 + 2n^3 + 2n^2 + 2n + 1 = m^2',
      setup: 'Compare $P(n) = n^4 + 2n^3 + 2n^2 + 2n + 1$ with $Q(n) = n^2 + n$:',
      math: [
        'Q(n)^2 = n^4 + 2n^3 + n^2 < P(n) < n^4 + 2n^3 + 3n^2 + 2n + 1 = (Q(n) + 1)^2 \\quad (n \\ge 1)',
        'n = 0:\\; P(0) = 1 = 1^2',
      ],
      result: 'Only $n = 0$ survives among nonnegative integers; all $n \\ge 1$ are squeezed strictly between consecutive squares!',
    },
    quickCheck: {
      question: 'When can $P(n) = n^2 + n + 7$ possibly equal a perfect square for an integer $n \\ge 7$?',
      options: [
        'Whenever $n$ is prime',
        'When $n$ is a multiple of $7$',
        'For $n \\ge 7$, $n^2 < P(n) < (n+1)^2$ holds unconditionally, leaving ZERO solutions!',
        'Infinitely often by Pell’s equation',
      ],
      answerIndex: 2,
      explanation: 'For $n \\ge 7$, $n^2 < n^2 + n + 7 < n^2 + 2n + 1 = (n+1)^2$ holds unconditionally, trapping $P(n)$ strictly between consecutive squares.',
    },
  },
  '11/def-11.5': {
    whyItWorks:
      'Every non-primitive Pythagorean triple $(gx, gy, gz)$ is just an integer multiple of a primitive one, so classifying primitive triples gives all integer solutions via scaling. Moreover, in any primitive triple, $x$ and $y$ cannot both be odd because $x^2 + y^2 \\equiv 2 \\pmod{4}$ can never equal $z^2$.',
    toyExample: {
      title: 'Check (6, 8, 10) vs. (5, 12, 13)',
      setup: 'Compare two triples solving $x^2 + y^2 = z^2$:',
      math: [
        '(6, 8, 10) = 2 \\cdot (3, 4, 5), \\qquad \\gcd(6, 8, 10) = 2 \\implies \\text{non-primitive}',
        '(5, 12, 13):\\; 5^2 + 12^2 = 169 = 13^2,\\qquad \\gcd(5, 12, 13) = 1 \\implies \\text{primitive!}',
      ],
      result: 'Every primitive triple has one even leg and one odd leg with an odd hypotenuse!',
    },
    quickCheck: {
      question: 'In a primitive Pythagorean triple $(x, y, z)$, can BOTH legs $x$ and $y$ be odd?',
      options: [
        'Yes, for example $(1, 1, z)$',
        'No, because $x^2 + y^2 \\equiv 1 + 1 = 2 \\pmod{4}$, which is never a square modulo $4$',
        'Yes, whenever $z$ is divisible by $3$',
        'Only if $x = y$',
      ],
      answerIndex: 1,
      explanation: 'Squares modulo $4$ are only $0$ or $1$, so two odd squares sum to $2 \\pmod 4$, ruling out $z^2$ immediately.',
    },
  },
  '11/lem-11.6': {
    whyItWorks:
      'Unique prime factorization splits every prime exponent $v_p(c^k) = k \\, v_p(c)$ into multiples of $k$. Because $\\gcd(a, b) = 1$, each prime dividing $c$ goes wholly into $a$ or wholly into $b$, preserving $k \\mid v_p(a)$ and $k \\mid v_p(b)$ independently so each factor is an exact $k$-th power.',
    toyExample: {
      title: 'Split coprime square product 36 = a * b',
      setup: 'Compare coprime vs. non-coprime factorizations of $36 = 6^2$:',
      math: [
        '\\gcd(4, 9) = 1,\\; 4 \\cdot 9 = 6^2 \\implies 4 = 2^2,\\; 9 = 3^2 \\quad (\\text{both squares!})',
        '\\gcd(3, 12) = 3,\\; 3 \\cdot 12 = 6^2 \\implies \\text{neither } 3 \\text{ nor } 12 \\text{ is a square!}',
      ],
      result: 'Coprimality prevents prime factors from splitting across $a$ and $b$, forcing each part to be a $k$-th power!',
    },
    quickCheck: {
      question: 'Suppose $\\gcd(a, b) = 1$ and $ab = c^3$ for positive integers $a, b, c$. What must be true?',
      options: [
        'Both $a$ and $b$ are perfect squares',
        'Both $a$ and $b$ are perfect cubes',
        '$a$ divides $b$',
        '$a + b$ is a cube',
      ],
      answerIndex: 1,
      explanation: 'Every prime dividing $a$ avoids $b$, so its full multiplicity $3 v_p(c)$ lands in $a$, making $a = u^3$ and $b = v^3$.',
    },
  },
  '11/lem-11.8': {
    whyItWorks:
      'Testing $x^2 + y^2 = z^2$ against small moduli forces zero residues: modulo $3$ squares are $0, 1$ (so two nonzeros give $2 \\not\\equiv z^2$); modulo $5$ squares are $0, \\pm 1$ (forcing one term to $0$ unless $1 - 1 \\equiv 0$, i.e. $5 \\mid z$); and modulo $8$ with $s, t$ opposite parity pushes an extra factor of $4$ into $x = 2st$ or $2 \\mid st$.',
    toyExample: {
      title: 'Check 60 | xyz on (3, 4, 5) and (8, 15, 17)',
      setup: 'Verify $3 \\mid xy$, $4 \\mid xy$, and $5 \\mid xyz$ on the smallest primitive triples:',
      math: [
        '(3, 4, 5):\\; 3 \\cdot 4 \\cdot 5 = 60 = 60 \\cdot 1',
        '(8, 15, 17):\\; 8 \\cdot 15 \\cdot 17 = 2040 = 60 \\cdot 34',
      ],
      result: 'No matter how large $(x, y, z)$ grows, $60$ divides $xyz$ in every Pythagorean triple!',
    },
    quickCheck: {
      question: 'If $3$ divides the hypotenuse $z$ in a Pythagorean triple $(x, y, z)$, what must happen to $x$ and $y$?',
      options: [
        'Both $x$ and $y$ are divisible by $3$',
        'Neither $x$ nor $y$ is divisible by $3$',
        'Exactly one of $x, y$ is divisible by $3$',
        '$x + y \\equiv 1 \\pmod 3$',
      ],
      answerIndex: 0,
      explanation: 'Modulo $3$, $x^2 + y^2 \\equiv 0$ forces $x^2 \\equiv y^2 \\equiv 0 \\pmod 3$ because $1 + 1 = 2 \\not\\equiv 0$.',
    },
  },
  '11/thm-11.10': {
    whyItWorks:
      'Because $p \\equiv 3 \\pmod 4$, $-1$ is not a quadratic residue modulo $p$, so $x^2 + y^2 \\equiv 0 \\pmod p$ has ONLY the trivial solution $x \\equiv y \\equiv 0 \\pmod p$. Substituting $x = p x_1, y = p y_1$ drops a factor of $p^2$ on the left and forces $p \\mid z$, enabling an infinite $p$-adic descent $(x, y, z) \\to (z_1, x_1, y_1)$ unless $x = y = z = 0$.',
    toyExample: {
      title: 'Watch one descent step for p = 3',
      setup: 'Divide $x^2 + y^2 = 3z^2$ repeatedly by powers of $3$:',
      math: [
        'x^2 + y^2 \\equiv 0 \\pmod{3} \\implies x = 3x_1,\\; y = 3y_1',
        '9(x_1^2 + y_1^2) = 3z^2 \\implies 3(x_1^2 + y_1^2) = z^2 \\implies z = 3z_1 \\implies x_1^2 + y_1^2 = 3z_1^2',
      ],
      result: 'Infinite $3$-divisibility forces $(x, y, z) = (0, 0, 0)$!',
    },
    quickCheck: {
      question: 'Why does Theorem 11.10 fail when $p = 5$ instead of $p \\equiv 3 \\pmod 4$?',
      options: [
        '$5$ is too large',
        'For $p = 5 \\equiv 1 \\pmod 4$, $1^2 + 2^2 = 5 \\cdot 1^2$ is already a nonzero solution because $-1$ IS a square mod $5$',
        '$5$ is not prime',
        'Modulo $4$ forbids $p = 5$',
      ],
      answerIndex: 1,
      explanation: 'When $p \\equiv 1 \\pmod 4$, $p$ itself is a sum of two nonzero squares $a^2 + b^2 = p \\cdot 1^2$, breaking the mod-$p$ vanishing gate.',
    },
  },
  '11/def-11.12': {
    whyItWorks:
      'Pell’s equation $x^2 - dy^2 = 1$ encodes units of norm $+1$ in the quadratic ring $\\mathbb{Z}[\\sqrt{d}]$. Because $(x + y\\sqrt{d})(x - y\\sqrt{d}) = 1$, positive solutions satisfy $x + y\\sqrt{d} > 1$ with conjugate $0 < x - y\\sqrt{d} < 1$, forcing every positive solution to live at discrete integer powers of a single smallest unit $> 1$.',
    toyExample: {
      title: 'Fundamental solution for d = 2 vs. d = 3',
      setup: 'Contrast $d = 2$ (negative Pell solvable) against $d = 3$ ($x^2 - 3y^2 = -1$ impossible mod $3$):',
      math: [
        'd = 2:\\; 1^2 - 2(1)^2 = -1,\\qquad (1 + \\sqrt{2})^2 = 3 + 2\\sqrt{2} \\implies 3^2 - 2(2)^2 = +1',
        'd = 3:\\; x^2 - 3y^2 \\equiv x^2 \\not\\equiv -1 \\pmod{3};\\qquad 2^2 - 3(1)^2 = +1',
      ],
      result: 'Every non-square $d > 1$ has infinitely many $+1$ solutions generated by its fundamental unit $(x_1, y_1)$!',
    },
    quickCheck: {
      question: 'For $d = 4$ (a perfect square), why is $x^2 - 4y^2 = 1$ excluded from Pell’s equation?',
      options: [
        'Because $4$ is even',
        'Because $x^2 - 4y^2 = (x - 2y)(x + 2y) = 1$ factors completely over $\\mathbb{Z}$, leaving only $(\\pm 1, 0)$',
        'Because $(2, 1)$ satisfies $2^2 - 4(1)^2 = 1$',
        'Because negative Pell always holds when $d$ is a square',
      ],
      answerIndex: 1,
      explanation: 'Difference of two squares forces $x - 2y = x + 2y = \\pm 1$, giving $y = 0$ and zero positive solutions.',
    },
  },
};
