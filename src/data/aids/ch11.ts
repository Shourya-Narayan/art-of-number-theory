import type { LearningAidEntry } from '../learningAids';

export const CH11_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 11: NONLINEAR DIOPHANTINE EQUATIONS
  // =========================================================================
  '11/bridge-11.0': {
    toyExample: {
      title: 'Ruling Out x² + y² = 403 Modulo 4',
      setup: 'Before factoring or bounding, check $403 \\bmod 4$:',
      math: ['x^2 + y^2 \\equiv 0, 1, \\text{ or } 2 \\pmod{4}, \\qquad 403 \\equiv 3 \\pmod{4} \\implies \\text{no integer solutions}'],
      result: 'A mod-$4$ residue check rules out the equation immediately without any factoring.',
    },
    quickCheck: {
      question: 'What is the cheapest first test to run on $x^3 + y^3 + z^3 = 9k + 4$?',
      options: [
        'Vieta Jumping',
        'Check cubes modulo $9$ ($x^3 \\bmod 9 \\in \\{-1, 0, 1\\}$)',
        'Pell’s equation recurrence',
      ],
      answerIndex: 1,
      explanation: 'Since every cube is congruent to $-1, 0,$ or $+1 \\pmod{9}$, the sum of three cubes can only lie in $\\{-3, -2, -1, 0, 1, 2, 3\\}$ modulo $9$, never $4$ or $5 \\pmod{9}$.',
    },
  },
  '11/bridge-11.1': {
    toyExample: {
      title: 'One Vieta Jump on a² + b² = 4(ab + 1)',
      setup: 'Start from $(a, b) = (8, 2)$ (check: $64 + 4 = 68 = 4(16 + 1)$). Fix $b = 2$ and replace $a$:',
      math: ['a\' = kb - a = 4(2) - 8 = 0 \\implies (0, 2) \\text{ solves } 0^2 + 2^2 = 4(0 + 1) \\implies k = 2^2 = 4'],
      result: 'A single jump moves $(8, 2)$ directly to the boundary $(0, 2)$, showing $k = 2^2$.',
    },
    quickCheck: {
      question: 'In Vieta Jumping, which formula guarantees the flipped root $x\'$ is an integer?',
      options: [
        'Vieta’s product $x\' = C / x$',
        'Vieta’s sum $x\' = B - x$',
        'The quadratic discriminant $\\sqrt{B^2 - 4C}$',
      ],
      answerIndex: 1,
      explanation: 'Because $B$ and $x$ are integers, $x\' = B - x$ is automatically an integer without any divisibility check; Vieta’s product $C / x$ is then used to bound $x\' < x$.',
    },
  },
  '11/thm-11.1': {
    whyItWorks:
      'Squares leave only residues $0$ and $1$ modulo $4$, so subtracting two squares can produce $0, 1,$ or $3 \\pmod{4}$ but never $2 \\pmod{4}$.\n\nConversely, every odd integer $2k + 1 = (k + 1)^2 - k^2$ and every multiple of four $4k = (k + 1)^2 - (k - 1)^2$ splits cleanly, while insisting on positive squares $a > b \\ge 1$ forbids setting $k = 0$ or $k = 1$ and drops $1$ and $4$.',
    toyExample: {
      title: 'Testing n = 4, 6, 7, 8 Over ℤ vs. Positive Integers ℤ>0',
      setup: 'Check which integers can be written as $x^2 - y^2$ over $\\mathbb{Z}$ versus $a^2 - b^2$ with $a, b \\in \\mathbb{Z}_{>0}$:',
      math: ['7 = 4^2 - 3^2,\\; 8 = 3^2 - 1^2 \\; (\\text{both in } \\mathbb{Z}_{>0}); \\qquad 4 = 2^2 - 0^2 \\; (\\mathbb{Z} \\text{ only}); \\qquad 6 \\equiv 2 \\pmod{4} \\; (\\text{impossible})'],
      result: 'Over $\\mathbb{Z}$, only $n \\equiv 2 \\pmod{4}$ fails; over $\\mathbb{Z}_{>0}$, both $1$ and $4$ also drop out because their only representations use $0^2$.',
    },
    quickCheck: {
      question: 'Which positive integer cannot be written as $a^2 - b^2$ with positive integers $a, b \\in \\mathbb{Z}_{>0}$?',
      options: ['$9$', '$4$', '$12$'],
      answerIndex: 1,
      explanation: '$9 = 5^2 - 4^2$ and $12 = 4^2 - 2^2$ work with positive integers, whereas $4 = 2^2 - 0^2$ has no representation with $a > b \\ge 1$ because any two distinct even factors satisfy $(a - b)(a + b) \\ge 2 \\cdot 4 = 8$.',
    },
  },
  '11/thm-11.7': {
    toyExample: {
      title: 'Generating Primitive Pythagorean Triples from (s, t)',
      setup: 'Substitute coprime opposite-parity pairs $s > t \\ge 1$ into $(2st,\\; s^2 - t^2,\\; s^2 + t^2)$:',
      math: ['(s, t) = (2, 1) \\to (4, 3, 5), \\qquad (3, 2) \\to (12, 5, 13), \\qquad (4, 1) \\to (8, 15, 17)'],
      result: 'If $s, t$ are both odd (such as $(3, 1) \\to (6, 8, 10)$), all three entries share the factor $2$ and the triple is not primitive.',
    },
    quickCheck: {
      question: 'In a primitive Pythagorean triple $x^2 + y^2 = z^2$, what is the parity of the legs $x$ and $y$?',
      options: [
        'Both $x$ and $y$ are odd',
        'One leg is even and the other leg is odd',
        'Both $x$ and $y$ are even',
      ],
      answerIndex: 1,
      explanation: 'Both even violates primitivity, and both odd gives $x^2 + y^2 \\equiv 2 \\pmod{4}$, which can never equal a square $z^2$.',
    },
  },
  '11/thm-11.9': {
    toyExample: {
      title: 'Why Fermat Proved x⁴ + y⁴ = z² Instead of x⁴ + y⁴ = z⁴',
      setup: 'Strengthening the right-hand side from $z^4$ to $z^2$ lets the descent close cleanly:',
      math: ['x_0^4 + y_0^4 = z_0^2 \\implies x_0^2 = 2st,\\; y_0^2 = s^2 - t^2,\\; z_0 = s^2 + t^2 \\implies \\text{new smaller } (x_1, y_1, z_1) \\text{ with } z_1 < z_0'],
      result: 'Proving the stronger statement $x^4 + y^4 = z^2$ lets the same equation reappear at the bottom of the descent.',
    },
    quickCheck: {
      question: 'How does proving $x^4 + y^4 = z^2$ has no positive integer solutions immediately settle Fermat’s Last Theorem for $n = 4$?',
      options: [
        'By setting $z = w^2$ inside $x^4 + y^4 = w^4 = (w^2)^2$',
        'By multiplying both sides by $z^2$',
        'By taking square roots of all three terms',
      ],
      answerIndex: 0,
      explanation: 'Any positive solution $(x, y, w)$ to $x^4 + y^4 = w^4$ yields a positive solution $(x, y, w^2)$ to $x^4 + y^4 = z^2$.',
    },
  },
  '11/thm-11.11': {
    toyExample: {
      title: 'Tracing the IMO 1988 P6 Ladder for k = 9',
      setup: 'For $k = 3^2 = 9$, starting from $(0, 3)$ and stepping upward with $a_{n+1} = 9 a_n - a_{n-1}$:',
      math: ['(0, 3) \\to (3, 27) \\to (27, 240) \\qquad (27^2 + 3^2 = 738 = 9(81 + 1))'],
      result: 'Every solution on the $k = 9$ branch climbs from $(0, 3)$ and descends back to $(0, 3)$.',
    },
    quickCheck: {
      question: 'In IMO 1988 P6, if $k = (a^2 + b^2)/(ab + 1)$ is an integer for positive integers $a, b$, what must $k$ be?',
      options: ['A prime number', 'A perfect square', 'An even integer'],
      answerIndex: 1,
      explanation: 'Vieta Jumping descends any positive solution to $(x, 0)$, where $(x^2 + 0)/(0 + 1) = x^2$ forces $k$ to be a perfect square.',
    },
  },
  '11/thm-11.14': {
    toyExample: {
      title: 'Pell Recurrence for x² − 2y² = 1',
      setup: 'Fundamental solution $(x_1, y_1) = (3, 2)$. Multiply $(x_n + y_n\\sqrt{2})$ by $(3 + 2\\sqrt{2})$:',
      math: ['(3, 2) \\to (17, 12) \\to (99, 70) \\qquad (17^2 - 2\\cdot 12^2 = 289 - 288 = 1)'],
      result: 'Each step obeys $x_{n+1} = 6x_n - x_{n-1}$ and $y_{n+1} = 6y_n - y_{n-1}$, growing exponentially while preserving $x^2 - 2y^2 = 1$.',
    },
    quickCheck: {
      question: 'Does $x^2 - 9y^2 = 1$ have infinitely many positive integer solutions?',
      options: [
        'Yes, every Pell equation has infinitely many',
        'No, because $d = 9 = 3^2$ is a perfect square, factoring as $(x - 3y)(x + 3y) = 1$',
        'Yes, starting from $(3, 1)$',
      ],
      answerIndex: 1,
      explanation: 'Pell’s theorem requires $d$ to be non-square. When $d = k^2$, $(x - ky)(x + ky) = 1$ leaves only $(x, y) = (\\pm 1, 0)$.',
    },
  },
  '11/thm-11.15': {
    whyItWorks:
      'Squaring any solution to $x^2 - d y^2 = -1$ produces a $+1$ solution $(u + v\\sqrt{d})^2 = (u^2 + d v^2) + (2 u v)\\sqrt{d}$, while reducing modulo odd prime divisors $p \\mid d$ shows $-1$ must be a quadratic residue mod $p$, ruling out $p \\equiv 3 \\pmod{4}$ as well as $4 \\mid d$.',
    toyExample: {
      title: 'Negative Pell x² − 5y² = −1 vs. x² − 3y² = −1',
      setup: 'Check $(2, 1)$ for $d = 5$ and reduce mod $3$ for $d = 3$:',
      math: ['2^2 - 5(1^2) = -1 \\;(\\text{solvable}), \\qquad x^2 - 3y^2 = -1 \\implies x^2 \\equiv -1 \\pmod{3} \\;(\\text{impossible})'],
      result: 'Any prime $p \\equiv 3 \\pmod{4}$ dividing $d$ rules out $x^2 - d y^2 = -1$ immediately.',
    },
    quickCheck: {
      question:
        'Since $d = 34 = 2 \\cdot 17$ satisfies $4 \\nmid d$ and has no prime factor $p \\equiv 3 \\pmod{4}$, does $x^2 - 34y^2 = -1$ have an integer solution?',
      options: [
        'Yes, because passing all local congruence tests guarantees solvability',
        'No: $4 \\nmid d$ and no $p \\equiv 3 \\pmod{4}$ are necessary but not sufficient, and $x^2 - 34y^2 = -1$ has no integer solution',
        'Yes, with fundamental solution $(35, 6)$',
        'Only if $x$ and $y$ are both even',
      ],
      answerIndex: 1,
      explanation:
        'Passing the mod-$4$ and mod-$p$ checks is necessary, not sufficient. For $d = 34$, the fundamental $+1$ solution is $(35, 6)$ and $\\sqrt{34} = [5; \\overline{1, 4, 1, 10}]$ has even period $L = 4$, proving $x^2 - 34y^2 = -1$ has no integer solutions.',
    },
  },
  '11/thm-11.16': {
    toyExample: {
      title: 'Solving x² − 7y² = 1 via √7 = [2; 1, 1, 1, 4]',
      setup: 'The period has length $L = 4$ (even), so evaluate convergent $p_3 / q_3$ for $[2; 1, 1, 1]$:',
      math: [
        '\\sqrt{7} = [2;\\, \\overline{1, 1, 1, 4}] \\implies [2; 1, 1, 1] = 2 + \\frac{1}{1 + \\frac{1}{1 + 1}} = 2 + \\frac{2}{3} = \\frac{8}{3} \\implies 8^2 - 7(3^2) = 64 - 63 = 1',
      ],
      result: 'Evaluating the convergent $p_{L-1}/q_{L-1} = p_3/q_3$ (one index before $a_L = 2a_0 = 4$) gives the fundamental solution $(8, 3)$.',
    },
    quickCheck: {
      question: 'If the continued fraction of $\\sqrt{d}$ has an odd period length $L$, what does the $(L - 1)$-th convergent $p_{L-1}/q_{L-1}$ solve?',
      options: [
        '$x^2 - dy^2 = +1$',
        '$x^2 - dy^2 = -1$ (negative Pell)',
        '$x^2 - dy^2 = 0$',
      ],
      answerIndex: 1,
      explanation: 'Odd period length $L$ makes $(-1)^L = -1$, so the end of the first period solves negative Pell $x^2 - dy^2 = -1$, and the second period ($2L - 1$) solves $+1$.',
    },
  },
  '11/thm-11.17': {
    toyExample: {
      title: 'Multiplying Two 4-Square Sums via Euler’s Identity',
      setup: 'Write $3 = 1^2 + 1^2 + 1^2 + 0^2$ and $5 = 2^2 + 1^2 + 0^2 + 0^2$:',
      math: ['3 \\cdot 5 = 15 = 3^2 + 2^2 + 1^2 + 1^2'],
      result: 'Because sums of four squares are closed under multiplication, proving Lagrange’s theorem for primes settles all integers.',
    },
    quickCheck: {
      question: 'Why does Lagrange’s Four-Square Theorem not need any modular restriction (unlike the Two-Square Theorem)?',
      options: [
        'Because $4$ is a power of $2$',
        'Because every residue mod $p$ is a sum of two squares ($x^2 + y^2 \\equiv -1$), letting descent reduce $mp$ all the way to $p$',
        'Because every integer is a sum of three squares too',
      ],
      answerIndex: 1,
      explanation: 'Three squares still exclude numbers of the form $8k + 7$ (such as $7$ and $15$), whereas four squares clear every modular obstruction and descend cleanly to $m = 1$ for every prime $p$.',
    },
  },
  '11/def-11.2': {
    whyItWorks:
      'When every monomial has total degree $d$, factoring out $g = \\gcd(x_1, \\dots, x_k)$ pulls $g^d$ out of the entire equation. Dividing through by $g^d$ lets us assume $\\gcd(u_1, \\dots, u_k) = 1$, enabling coprime factoring lemmas and local $p$-adic contradictions that common factors would otherwise hide.',
    toyExample: {
      title: 'Stripping Common Factors from 2x² = y² + z²',
      setup: 'Substitute $(x, y, z) = (gu, gv, gw)$ with $g = \\gcd(x, y, z)$ in $2x^2 = y^2 + z^2$:',
      math: [
        '2(gu)^2 = (gv)^2 + (gw)^2 \\iff g^2(2u^2 - v^2 - w^2) = 0',
        '2u^2 = v^2 + w^2, \\qquad \\gcd(u, v, w) = 1',
      ],
      result: 'Dividing out $g^2$ leaves a primitive equation where parity and $p$-adic checks apply cleanly.',
    },
    quickCheck: {
      question: 'Which Diophantine equation is not homogeneous, so dividing out $\\gcd(x, y)$ directly does not preserve it?',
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
      'Ordering $a_1 \\le a_2 \\le \\dots \\le a_n$ forces $1/a_1 \\ge 1/a_2 \\ge \\dots \\ge 1/a_n$, so their sum $r$ is at most $n/a_1$. That confines the smallest denominator to $1 \\le a_1 \\le \\lfloor n/r \\rfloor$.\n\nSubtracting $1/a_1$ leaves a positive remainder $r_2 = r - 1/a_1$, allowing the exact same average-share bound to pin down each remaining variable in turn.',
    toyExample: {
      title: 'Bounding a₁ in 1/a₁ + 1/a₂ + 1/a₃ = 1',
      setup: 'Order $1 \\le a_1 \\le a_2 \\le a_3$ in $\\frac{1}{a_1} + \\frac{1}{a_2} + \\frac{1}{a_3} = 1$:',
      math: [
        '1 = \\frac{1}{a_1} + \\frac{1}{a_2} + \\frac{1}{a_3} \\le \\frac{3}{a_1} \\implies a_1 \\in \\{2, 3\\}',
        'a_1 = 2:\\; \\frac{1}{a_2} + \\frac{1}{a_3} = \\frac{1}{2} \\le \\frac{2}{a_2} \\implies a_2 \\in \\{3, 4\\} \\implies (2, 3, 6),\\; (2, 4, 4)',
      ],
      result: 'Together with $a_1 = 3 \\implies (3, 3, 3)$, ordering reduces an infinite search to three tuples.',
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
      explanation: 'With four terms $\\le 1/a_1$, their sum is $\\le 4/a_1$, so $1 \\le 4/a_1$ immediately gives $a_1 \\le 4$.',
    },
  },
  '11/thm-11.4': {
    whyItWorks:
      'There are no perfect squares strictly between $Q(n)^2$ and $(Q(n) + 1)^2$. Expanding $(Q(n) + c)^2$ matches the leading terms of $P(n)$ until only lower-degree remainder terms remain, trapping $P(n)$ between consecutive squares for all large $n$.',
    toyExample: {
      title: 'Solving n⁴ + 2n³ + 2n² + 2n + 1 = k²',
      setup: 'Compare $P(n) = n^4 + 2n^3 + 2n^2 + 2n + 1$ with $Q(n) = n^2 + n$:',
      math: [
        'Q(n)^2 = n^4 + 2n^3 + n^2 < P(n) < n^4 + 2n^3 + 3n^2 + 2n + 1 = (Q(n) + 1)^2 \\quad (n \\ge 1)',
        'n = 0:\\; P(0) = 1 = 1^2',
      ],
      result: 'Only $n = 0$ survives among nonnegative integers, since every $n \\ge 1$ lies strictly between consecutive squares.',
    },
    quickCheck: {
      question: 'When can $P(n) = n^2 + n + 7$ equal a perfect square for an integer $n \\ge 7$?',
      options: [
        'Whenever $n$ is prime',
        'When $n$ is a multiple of $7$',
        'Never: for $n \\ge 7$, $n^2 < P(n) < (n+1)^2$ holds, leaving no solutions',
        'Infinitely often by Pell’s equation',
      ],
      answerIndex: 2,
      explanation: 'For $n \\ge 7$, $n^2 < n^2 + n + 7 < n^2 + 2n + 1 = (n+1)^2$ holds unconditionally, trapping $P(n)$ strictly between consecutive squares.',
    },
  },
  '11/def-11.5': {
    whyItWorks:
      'Every non-primitive Pythagorean triple $(gx, gy, gz)$ is a positive integer multiple of a primitive one, so classifying primitive triples yields all integer solutions by scaling. Moreover, in any primitive triple, $x$ and $y$ cannot both be odd because $x^2 + y^2 \\equiv 2 \\pmod{4}$ is never a square.',
    toyExample: {
      title: 'Comparing (6, 8, 10) with (5, 12, 13)',
      setup: 'Compare two triples solving $x^2 + y^2 = z^2$:',
      math: [
        '(6, 8, 10) = 2 \\cdot (3, 4, 5), \\qquad \\gcd(6, 8, 10) = 2 \\implies \\text{non-primitive}',
        '(5, 12, 13):\\; 5^2 + 12^2 = 169 = 13^2,\\qquad \\gcd(5, 12, 13) = 1 \\implies \\text{primitive}',
      ],
      result: 'Every primitive triple has one even leg, one odd leg, and an odd hypotenuse.',
    },
    quickCheck: {
      question: 'In a primitive Pythagorean triple $(x, y, z)$, can both legs $x$ and $y$ be odd?',
      options: [
        'Yes, for example $(1, 1, z)$',
        'No, because $x^2 + y^2 \\equiv 1 + 1 = 2 \\pmod{4}$, which is never a square modulo $4$',
        'Yes, whenever $z$ is divisible by $3$',
        'Only if $x = y$',
      ],
      answerIndex: 1,
      explanation: 'Squares modulo $4$ are only $0$ or $1$, so two odd squares sum to $2 \\pmod{4}$, ruling out $z^2$.',
    },
  },
  '11/lem-11.6': {
    whyItWorks:
      'Unique prime factorization makes every prime exponent $v_p(c^k) = k\\,v_p(c)$ a multiple of $k$. Because $\\gcd(a, b) = 1$, each prime dividing $c$ goes wholly into $a$ or wholly into $b$, keeping $k \\mid v_p(a)$ and $k \\mid v_p(b)$ independently so both factors are $k$-th powers.',
    toyExample: {
      title: 'Splitting a Coprime Square Product 36 = a · b',
      setup: 'Compare coprime and non-coprime factorizations of $36 = 6^2$:',
      math: [
        '\\gcd(4, 9) = 1,\\; 4 \\cdot 9 = 6^2 \\implies 4 = 2^2,\\; 9 = 3^2 \\quad (\\text{both squares})',
        '\\gcd(3, 12) = 3,\\; 3 \\cdot 12 = 6^2 \\implies \\text{neither } 3 \\text{ nor } 12 \\text{ is a square}',
      ],
      result: 'Coprimality keeps each prime’s full exponent inside one factor, forcing both parts to be $k$-th powers.',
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
      'Small moduli force divisibility on $x^2 + y^2 = z^2$: modulo $3$, squares are $0$ or $1$, so two nonzeros would sum to $2 \\not\\equiv z^2$, giving $3 \\mid xy$. Modulo $5$, squares are $0$ or $\\pm 1$, forcing $5 \\mid xyz$.\n\nMeanwhile, in the primitive parametrization $x_0 = 2st$ with $s$ and $t$ of opposite parity, one of $s, t$ is even, ensuring $4 \\mid xy$ and hence $60 \\mid xyz$.',
    toyExample: {
      title: 'Checking 60 | xyz on (3, 4, 5) and (8, 15, 17)',
      setup: 'Verify $3 \\mid xy$, $4 \\mid xy$, and $5 \\mid xyz$ on the smallest primitive triples:',
      math: [
        '(3, 4, 5):\\; 3 \\cdot 4 \\cdot 5 = 60 = 60 \\cdot 1',
        '(8, 15, 17):\\; 8 \\cdot 15 \\cdot 17 = 2040 = 60 \\cdot 34',
      ],
      result: 'On $(3, 4, 5)$, $60$ divides $xyz = 60$ with exact quotient $1$, showing no larger universal constant can hold.',
    },
    quickCheck: {
      question: 'If $3$ divides the hypotenuse $z$ in a Pythagorean triple $(x, y, z)$, what must happen to $x$ and $y$?',
      options: [
        'Both $x$ and $y$ are divisible by $3$',
        'Neither $x$ nor $y$ is divisible by $3$',
        'Exactly one of $x, y$ is divisible by $3$',
        '$x + y \\equiv 1 \\pmod{3}$',
      ],
      answerIndex: 0,
      explanation: 'Modulo $3$, $x^2 + y^2 \\equiv 0$ forces $x^2 \\equiv y^2 \\equiv 0 \\pmod{3}$ because $1 + 1 = 2 \\not\\equiv 0$.',
    },
  },
  '11/thm-11.10': {
    whyItWorks:
      'Because $p \\equiv 3 \\pmod{4}$, $-1$ is a quadratic nonresidue modulo $p$, so $x^2 + y^2 \\equiv 0 \\pmod{p}$ has only the trivial solution $x \\equiv y \\equiv 0 \\pmod{p}$. Substituting $x = p x_1, y = p y_1$ yields a factor of $p^2$ on the left and forces $p \\mid z$, giving infinite $p$-adic descent unless $x = y = z = 0$.',
    toyExample: {
      title: 'One Descent Step for p = 3',
      setup: 'Divide $x^2 + y^2 = 3z^2$ repeatedly by powers of $3$:',
      math: [
        'x^2 + y^2 \\equiv 0 \\pmod{3} \\implies x = 3x_1,\\; y = 3y_1',
        '9(x_1^2 + y_1^2) = 3z^2 \\implies 3(x_1^2 + y_1^2) = z^2 \\implies z = 3z_1 \\implies x_1^2 + y_1^2 = 3z_1^2',
      ],
      result: 'Infinite divisibility by $3$ forces $(x, y, z) = (0, 0, 0)$.',
    },
    quickCheck: {
      question: 'Why does Theorem 11.10 fail when $p = 5$ instead of $p \\equiv 3 \\pmod{4}$?',
      options: [
        '$5$ is too large',
        'For $p = 5 \\equiv 1 \\pmod{4}$, $1^2 + 2^2 = 5 \\cdot 1^2$ is already a nonzero solution because $-1$ is a square mod $5$',
        '$5$ is not prime',
        'Modulo $4$ forbids $p = 5$',
      ],
      answerIndex: 1,
      explanation: 'When $p \\equiv 1 \\pmod{4}$, $p$ itself is a sum of two nonzero squares $a^2 + b^2 = p \\cdot 1^2$, so $x^2 + y^2 \\equiv 0 \\pmod{p}$ has nontrivial solutions.',
    },
  },
  '11/def-11.12': {
    whyItWorks:
      'Pell’s equation $x^2 - dy^2 = 1$ describes norm-$1$ elements in $\\mathbb{Z}[\\sqrt{d}]$. Because $(x + y\\sqrt{d})(x - y\\sqrt{d}) = 1$, every positive solution satisfies $x + y\\sqrt{d} > 1$ with conjugate $0 < x - y\\sqrt{d} < 1$.\n\nSince $x = \\sqrt{1 + dy^2}$ increases strictly with $y \\ge 1$, minimizing $x$, $y$, or $x + y\\sqrt{d}$ picks the same fundamental solution $(x_1, y_1)$, whose powers generate all positive solutions.',
    toyExample: {
      title: 'Fundamental Solution for d = 2 vs. d = 3',
      setup: 'Compare $d = 2$ (negative Pell solvable) with $d = 3$ ($x^2 - 3y^2 = -1$ impossible mod $3$):',
      math: [
        'd = 2:\\; 1^2 - 2(1)^2 = -1,\\qquad (1 + \\sqrt{2})^2 = 3 + 2\\sqrt{2} \\implies 3^2 - 2(2)^2 = +1',
        'd = 3:\\; x^2 - 3y^2 \\equiv x^2 \\not\\equiv -1 \\pmod{3};\\qquad 2^2 - 3(1)^2 = +1',
      ],
      result: 'At $d = 2$, squaring the $-1$ seed $(1, 1)$ jumps straight to $(x_1, y_1) = (3, 2)$; at $d = 3$, mod $3$ blocks $-1$, so the $+1$ search begins directly at $(2, 1)$.',
    },
    quickCheck: {
      question: 'For $d = 4$ (a perfect square), why is $x^2 - 4y^2 = 1$ excluded from Pell’s equation?',
      options: [
        'Because $4$ is even',
        'Because $x^2 - 4y^2 = (x - 2y)(x + 2y) = 1$ factors over $\\mathbb{Z}$, leaving only $(\\pm 1, 0)$',
        'Because $(2, 1)$ satisfies $2^2 - 4(1)^2 = 1$',
        'Because negative Pell always holds when $d$ is a square',
      ],
      answerIndex: 1,
      explanation: 'Factoring as a difference of squares forces $x - 2y = x + 2y = \\pm 1$, giving $y = 0$ and no positive solutions.',
    },
  },
  '11/thm-11.18': {
    toyExample: {
      title: 'Why 28 = 4¹ · 7 Fails Three Squares Even Though 28 ≡ 4 (mod 8)',
      setup: 'Suppose $x^2 + y^2 + z^2 = 28$ and divide out factors of $4$:',
      math: [
        'x^2 + y^2 + z^2 = 28 \\equiv 0 \\pmod{4} \\implies x = 2x_1,\\; y = 2y_1,\\; z = 2z_1',
        'x_1^2 + y_1^2 + z_1^2 = 7 \\equiv 7 \\pmod{8} \\implies \\text{impossible}',
      ],
      result: 'Both $7$ and $4^a \\cdot 7$ ($28, 112, \\dots$) cannot be written as sums of three squares.',
    },
    quickCheck: {
      question:
        'Which of the following integers cannot be written as a sum of three integer squares $x^2 + y^2 + z^2$?',
      options: [
        '$12 = 4 \\cdot 3$',
        '$24 = 4 \\cdot 6$',
        '$60 = 4 \\cdot 15$',
        '$26 = 2 \\cdot 13$',
      ],
      answerIndex: 2,
      explanation:
        '$60 = 4^1(8 \\cdot 1 + 7)$ has the forbidden form $4^a(8b + 7)$. By contrast, $12 = 2^2 + 2^2 + 2^2$, $24 = 4^2 + 2^2 + 2^2$, and $26 = 5^2 + 1^2 + 0^2$ all work.',
    },
  },
  '11/thm-11.19': {
    toyExample: {
      title: 'Convergents of √2 = [1; 2, 2, 2, …] & Unimodular Determinant',
      setup: 'Compute the first four convergents using $p_k = a_k p_{k-1} + p_{k-2}$ and $q_k = a_k q_{k-1} + q_{k-2}$:',
      math: [
        'C_0 = \\frac{1}{1}, \\qquad C_1 = \\frac{3}{2}, \\qquad C_2 = \\frac{7}{5}, \\qquad C_3 = \\frac{17}{12}',
        'p_2 q_1 - q_2 p_1 = 7(2) - 5(3) = -1 = (-1)^1, \\qquad \\left|\\sqrt{2} - \\frac{7}{5}\\right| \\approx 0.0142 < \\frac{1}{5 \\cdot 12} = 0.0167',
      ],
      result: 'The convergents alternate around $\\sqrt{2}$ ($1 < 7/5 < \\sqrt{2} < 17/12 < 3/2$) while satisfying $p_k^2 - 2q_k^2 = (-1)^{k+1}$.',
    },
    quickCheck: {
      question:
        'Suppose $\\gcd(a, b) = 1$, $b > 0$, and $\\left|x - \\frac{a}{b}\\right| < \\frac{1}{b^2}$ (without the factor of $2$ in the denominator). Must $a/b$ be a convergent of $x$?',
      options: [
        'Yes, $1/b^2$ is already enough to force $a/b$ to be a convergent',
        'No: Legendre’s threshold $\\frac{1}{2b^2}$ is sharp (e.g. $|\\sqrt{2} - 4/3| < 1/9$ holds, yet $4/3$ is not a convergent of $\\sqrt{2}$)',
        'Yes, whenever $x$ is a square root',
        'Only when $b$ is prime',
      ],
      answerIndex: 1,
      explanation:
        'Legendre’s proof needs $\\theta < 1/2$ so that $\\omega = 1/\\theta - q_{k-1}/b > 2 - 1 = 1$. At $4/3$ for $\\sqrt{2}$, $|\\sqrt{2} - 4/3| \\approx 0.0809 < 1/9$ yet $> 1/18$, and the convergents of $\\sqrt{2}$ are $1/1, 3/2, 7/5, 17/12, \\dots$, skipping $4/3$.',
    },
  },
  '11/thm-11.20': {
    toyExample: {
      title: 'Checking the Neighbor Law & Mediant Insertion from ℱ₃ to ℱ₄',
      setup: 'Inspect consecutive neighbors $1/3 < 1/2$ in $\\mathcal{F}_3 = (0/1, 1/3, 1/2, 2/3, 1/1)$:',
      math: [
        '3(1) - 1(2) = 1 \\;(\\text{unimodular}), \\qquad \\frac{1 + 1}{3 + 2} = \\frac{2}{5} \\text{ first enters in } \\mathcal{F}_5',
        '\\frac{0}{1} \\text{ and } \\frac{1}{3} \\implies \\text{mediant } \\frac{0+1}{1+3} = \\frac{1}{4} \\text{ enters in } \\mathcal{F}_4',
      ],
      result: 'Every new fraction in $\\mathcal{F}_{n+1}$ arises as the mediant of two $\\mathcal{F}_n$ neighbors whose denominators sum to $n + 1$.',
    },
    quickCheck: {
      question:
        'If $a/b < c/d$ are two reduced fractions in $[0, 1]$ that are not consecutive in any Farey sequence, is their mediant $\\frac{a + c}{b + d}$ guaranteed to be in lowest terms?',
      options: [
        'Yes, the mediant of any two reduced fractions is always reduced',
        'No: automatic reduction relies on $bc - ad = 1$ (for example $1/3$ and $3/5$ have mediant $(1+3)/(3+5) = 4/8 = 1/2$, which reduces)',
        'Yes, provided $b$ and $d$ are both odd',
        'Only when $a + c$ is prime',
      ],
      answerIndex: 1,
      explanation:
        'Automatic lowest terms follows from $b(a + c) - a(b + d) = bc - ad = 1$. For non-neighbors such as $1/3$ and $3/5$, $bc - ad = 9 - 5 = 4 > 1$, allowing $\\gcd(a + c, b + d) = \\gcd(4, 8) = 4 > 1$.',
    },
  },
  '11/we-11.16': {
    toyExample: {
      title: 'Residue Filtering Mod 3 on (3x − 7)(3y − 5) = 92',
      setup: 'Compare an accepted divisor $d = 2$ against a rejected divisor $d = 1$ of $92$:',
      math: [
        'd = 2 \\equiv 2 \\pmod{3},\\; \\frac{92}{d} = 46 \\equiv 1 \\pmod{3} \\implies 3x - 7 = 2,\\; 3y - 5 = 46 \\implies (x, y) = (3, 17)\\; (\\checkmark)',
        'd = 1 \\not\\equiv -7 \\equiv 2 \\pmod{3} \\implies 3x = 8 \\notin 3\\mathbb{Z} \\;(\\text{rejected})',
      ],
      result: 'Scaling by $3$ keeps the factorization in $\\mathbb{Z}$, and filtering divisors by $d \\equiv 2 \\pmod{3}$ leaves exactly $6$ integer pairs $(x, y)$.',
    },
    quickCheck: {
      question: 'After multiplying $3xy - 5x - 7y = 19$ by $3$ to get $(3x - 7)(3y - 5) = 92$, why do you only need to check $d \\equiv 2 \\pmod{3}$ (without separately testing $92/d \\equiv 1 \\pmod{3}$)?',
      options: [
        'Because $92 \\equiv 2 \\pmod{3}$, so whenever $d \\equiv 2 \\pmod{3}$, the complementary divisor $92/d$ automatically satisfies $2(92/d) \\equiv 2 \\implies 92/d \\equiv 1 \\pmod{3}$',
        'Because $92$ is divisible by $3$',
        'Because $y$ is always an integer for any $d$',
      ],
      answerIndex: 0,
      explanation: 'Since $d(92/d) = 92 \\equiv 2 \\pmod{3}$ and $2 \\cdot 1 \\equiv 2 \\pmod{3}$, passing the congruence check on $d$ automatically forces the matching residue $92/d \\equiv 1 \\equiv -5 \\pmod{3}$.',
    },
  },
  '11/we-11.17': {
    toyExample: {
      title: 'Checking Both the Infinite Boundary Family and Interior Solution (16, 11)',
      setup: 'Verify a boundary solution ($y = 0$) and the largest interior solution $(16, 11)$:',
      math: [
        '(3, 0):\\; 3^2 + 0 = 3^2,\\; 0^2 + 9 = 3^2 \\quad (\\text{general boundary: } (3k^2, 0))',
        '(16, 11):\\; 16^2 + 3(11) = 289 = 17^2,\\qquad 11^2 + 3(16) = 169 = 13^2',
      ],
      result: 'With $x \\ge y \\ge 1$, squeezing $x^2 < x^2 + 3y < (x + 2)^2$ forces $3y = 2x + 1$, collapsing the second equation to a finite bound on $y$.',
    },
    quickCheck: {
      question: 'When solving $x^2 + 3y = a^2$ and $y^2 + 3x = b^2$ over nonnegative integers with $x \\ge y$, why must the case $y = 0$ be checked before claiming $x^2 < x^2 + 3y < (x + 2)^2$?',
      options: [
        'Because at $y = 0$ the strict lower bound $x^2 < x^2 + 3y$ fails ($x^2 + 0 = x^2$), hiding the entire infinite family $(3k^2, 0)$',
        'Because $(x + 2)^2$ is negative at $y = 0$',
        'Because $0$ is not a perfect square',
      ],
      answerIndex: 0,
      explanation: 'Zero is a perfect square ($0 = 0^2$), so $y = 0$ turns $x^2 + 3y$ into $x^2$ itself (breaking $x^2 < x^2 + 3y$) and yields infinitely many valid pairs $(3k^2, 0)$ and $(0, 3k^2)$.',
    },
  },
  '11/we-11.18': {
    toyExample: {
      title: 'Checking the Mod-19 Ninth-Power Clash Directly',
      setup: 'Adding both equations yields $(x^3 + y + 1)^2 + z^9 = 147^{157} + 157^{147} + 1$. Reduce modulo $19$:',
      math: [
        '147 \\equiv -5,\\; 157 \\equiv 5,\\; 5^9 \\equiv 1 \\pmod{19} \\implies \\text{RHS} \\equiv 2 + (-8) + 1 = -5 \\equiv 14 \\pmod{19}',
        'z^9 \\equiv 0, 1, \\text{ or } -1 \\pmod{19} \\implies u^2 \\equiv 13, 14, \\text{ or } 15 \\pmod{19} \\;(\\text{none a QR mod } 19)',
      ],
      result: 'Choosing prime $p = 2k + 1 = 19$ collapses $z^9$ to three values $\\{0, \\pm 1\\}$, leaving only three quadratic-residue tests.',
    },
    quickCheck: {
      question: 'To rule out an integer equation of the form $u^2 + z^5 = C$ by modular arithmetic, which prime modulus $p$ collapses $z^5 \\bmod p$ into at most three values $\\{0, 1, -1\\}$?',
      options: ['$p = 5$', '$p = 11$', '$p = 13$'],
      answerIndex: 1,
      explanation: 'At $p = 2(5) + 1 = 11$, Fermat’s Little Theorem gives $z^{10} \\equiv 1 \\pmod{11}$ for $11 \\nmid z$, so $z^5 \\equiv \\pm 1 \\pmod{11}$, leaving only $\\{0, 1, -1\\}$.',
    },
  },
  '11/we-11.19': {
    toyExample: {
      title: 'Verifying Both Area = Perimeter Right Triangles (5, 12, 13) and (6, 8, 10)',
      setup: 'Eliminating $z$ gives $(x - 4)(y - 4) = 8$, yielding two unordered pairs $(x, y) \\in \\{(5, 12), (6, 8)\\}$:',
      math: [
        '(5, 12, 13):\\; \\text{Area} = \\frac{5 \\cdot 12}{2} = 30 = 5 + 12 + 13 \\;(\\text{primitive})',
        '(6, 8, 10):\\; \\text{Area} = \\frac{6 \\cdot 8}{2} = 24 = 6 + 8 + 10 \\;(\\text{non-primitive: } 2 \\times (3, 4, 5))',
      ],
      result: 'Notice that assuming primitivity at the start would miss $(6, 8, 10)$ completely.',
    },
    quickCheck: {
      question: 'After reducing $\\frac{1}{2}xy = x + y + \\sqrt{x^2 + y^2}$ to $(x - 4)(y - 4) = 8$, why are negative divisor pairs like $(x - 4, y - 4) = (-1, -8)$ discarded?',
      options: [
        'Because $(-1, -8)$ gives $y = -4 < 0$ (and even $(-2, -4)$ gives $y = 0$), violating $x, y > 0$ for side lengths of a triangle',
        'Because $8$ has no negative divisors',
        'Because negative divisors violate $x^2 + y^2 = z^2$',
      ],
      answerIndex: 0,
      explanation: 'Every negative divisor pair $(u, v)$ of $8$ has $\\min(u, v) \\le -4$, forcing $x \\le 0$ or $y \\le 0$, which cannot be a positive triangle leg.',
    },
  },
  '11/we-11.20': {
    toyExample: {
      title: 'Why Small Pythagorean Triples Fail Simultaneous Squares x² ± y²',
      setup: 'Test the first two primitive Pythagorean triples $(x, y, z)$ in $x^2 - y^2 = w^2$:',
      math: [
        '(4, 3, 5):\\; 4^2 + 3^2 = 5^2,\\; \\text{yet } 4^2 - 3^2 = 7 \\neq w^2',
        '(12, 5, 13):\\; 12^2 + 5^2 = 13^2,\\; \\text{yet } 12^2 - 5^2 = 119 = 7 \\cdot 17 \\neq w^2',
      ],
      result: 'Both $(4, 3, 5)$ and $(12, 5, 13)$ miss $x^2 - y^2 = w^2$ ($7$ and $119$ are non-squares), and infinite descent proves no larger triple ever hits both squares.',
    },
    quickCheck: {
      question: 'Geometrically, saying that $x^2 + y^2 = z^2$ and $x^2 - y^2 = w^2$ has no positive integer solution is equivalent to which classical statement?',
      options: [
        'No three distinct integer squares can form an arithmetic progression',
        'There is no three-term arithmetic progression of positive squares $w^2 < x^2 < z^2$ whose common difference $y^2$ is also a square (i.e., $1$ is not a congruent number)',
        'No right triangle has integer area',
      ],
      answerIndex: 1,
      explanation: 'Three squares can form an AP (for example $1^2, 5^2, 7^2$ with common difference $24$), yet the common difference $d = y^2$ can never itself be a perfect square.',
    },
  },
  '11/we-11.21': {
    toyExample: {
      title: 'Tracing a Concrete Vieta Descent Path from (5, 2) to Diagonal (1, 1)',
      setup: 'Check $(a, b) = (5, 2)$, where $(5^2 + 2^2 + 1)/(5 \\cdot 2) = 30/10 = 3$, and apply the Vieta flip $x\' = (y^2 + 1)/x$:',
      math: [
        '(5, 2) \\xrightarrow{x\' = (2^2+1)/5 = 1} (2, 1) \\xrightarrow{x\' = (1^2+1)/2 = 1} (1, 1)',
        '\\text{At diagonal }(1, 1):\\; k = \\frac{1^2 + 1^2 + 1}{1 \\cdot 1} = 3',
      ],
      result: 'Because $x\' = (y^2 + 1)/x$ is strictly positive, the descent never hits an axis and must land on $x = y$, locking $k = (2x^2 + 1)/x^2 = 3$.',
    },
    quickCheck: {
      question: 'Why does Vieta Jumping on $a^2 + b^2 + 1 = kab$ terminate at the diagonal $x = y$ instead of reaching an axis $y = 0$ as in IMO 1988 P6 ($a^2 + b^2 = k(ab + 1)$)?',
      options: [
        'Because the Vieta product formula gives $x\' = (y^2 + 1)/x > 0$, making $x\' = 0$ impossible and keeping every flipped pair strictly inside $\\mathbb{Z}_{>0}^2$',
        'Because $k$ must be prime',
        'Because $x\'$ is always larger than $x$',
      ],
      answerIndex: 0,
      explanation: 'In IMO 1988 P6, $x\' = (y^2 - k)/x$ can drop to $0$ (landing on an axis), whereas here $x\' = (y^2 + 1)/x$ is strictly positive for all $x, y \\ge 1$, forcing descent to stop only when $x = y$.',
    },
  },
  '11/we-11.22': {
    toyExample: {
      title: 'Generating the First Four Square Triangular Numbers from Pell (3, 1)',
      setup: 'Iterate $x_{k+1} = 6x_k - x_{k-1}$ on $x^2 - 8y^2 = 1$ and recover $n = (x - 1)/2$, $T_n = y^2$:',
      math: [
        '(x_1, y_1) = (3, 1) \\mapsto T_1 = 1 = 1^2; \\qquad (x_2, y_2) = (17, 6) \\mapsto T_8 = 36 = 6^2',
        '(x_3, y_3) = (99, 35) \\mapsto T_{49} = 1225 = 35^2; \\qquad (x_4, y_4) = (577, 204) \\mapsto T_{288} = 41616 = 204^2',
      ],
      result: 'Every solution to $x^2 - 8y^2 = 1$ automatically has $x$ odd, so $n = (x - 1)/2$ is always a positive integer.',
    },
    quickCheck: {
      question: 'After converting $n(n + 1) = 2m^2$ into $x^2 - 8y^2 = 1$ with $x = 2n + 1$, why is $n = (x - 1)/2$ guaranteed to be an integer for every positive solution $(x, y)$ of $x^2 - 8y^2 = 1$?',
      options: [
        'Because $x^2 = 8y^2 + 1$ is always odd, forcing $x$ to be odd so $x - 1$ is always divisible by $2$',
        'Because $8y^2$ is divisible by $16$',
        'Because $x$ is always prime',
      ],
      answerIndex: 0,
      explanation: 'Checking the recovery map is essential after completing the square: here $x^2 \\equiv 1 \\pmod{8}$ makes $x$ odd automatically, guaranteeing $n = (x - 1)/2 \\in \\mathbb{Z}_{>0}$.',
    },
  },
  '11/we-11.23': {
    toyExample: {
      title: 'Verifying the Minimal 11-Tuple Centered at n = 23',
      setup: 'Check the first valid center $n \\ge 6$ solving $n^2 - 11k^2 = -10$:',
      math: [
        'n = 23,\\; k = 7:\\; 23^2 - 11(7^2) = 529 - 539 = -10 \\;(\\checkmark)',
        '18^2 + 19^2 + \\cdots + 28^2 = 11(23^2 + 10) = 11(539) = 5929 = 77^2',
      ],
      result: 'Multiplying $(23 + 7\\sqrt{11})$ by powers of the fundamental unit $(10 + 3\\sqrt{11})$ generates infinitely many larger valid centers $n$.',
    },
    quickCheck: {
      question: 'Why does the minimal positive $11$-tuple of consecutive squares reject $(n, k) = (1, 1)$ even though $1^2 - 11(1^2) = -10$ satisfies the generalized Pell equation?',
      options: [
        'Because $n = 1$ centers the $11$ terms at $\\{-4, -3, \\dots, 6\\}$, violating the requirement that all $11$ integers be positive ($n - 5 \\ge 1 \\iff n \\ge 6$)',
        'Because $11(1^2 + 10) = 121$ is not a square',
        'Because $n = 1$ is odd',
      ],
      answerIndex: 0,
      explanation: 'Centering $11$ consecutive terms at $n$ spans $n - 5$ through $n + 5$; positivity requires $n - 5 \\ge 1$, ruling out $(1, 1)$ and forcing us to take the next seed $(23, 7)$.',
    },
  },
};
