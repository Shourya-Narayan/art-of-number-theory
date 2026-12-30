import type { LearningAidEntry } from '../learningAids';

export const CH10_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 10: INTEGER POLYNOMIALS & IRREDUCIBILITY
  // =========================================================================
  '10/bridge-10.0': {
    toyExample: {
      title: 'Ruling Out an Integer Polynomial in One Step',
      setup: 'Can any polynomial $P \\in \\mathbb{Z}[X]$ satisfy $P(2) = 5$ and $P(7) = 12$?',
      math: ['(7 - 2) = 5 \\mid (P(7) - P(2)) = 12 - 5 = 7 \\quad (5 \\nmid 7 \\implies \\text{impossible})'],
      result: 'Regardless of the degree of $P$, the divisibility law rules out every polynomial $P \\in \\mathbb{Z}[X]$ at once.',
    },
    quickCheck: {
      question: 'If $P \\in \\mathbb{Z}[X]$ satisfies $P(1) = 3$, which value is impossible for $P(5)$?',
      options: ['$7$', '$11$', '$10$'],
      answerIndex: 2,
      explanation: 'By Theorem 10.4, $5 - 1 = 4$ must divide $P(5) - 3$. Since $10 - 3 = 7$ is not divisible by $4$, $P(5) = 10$ cannot occur.',
    },
  },
  '10/bridge-10.1': {
    toyExample: {
      title: 'Computing (1 + r₁)(1 + r₂)(1 + r₃) Without Finding Roots',
      setup: 'Let $r_1, r_2, r_3$ be the roots of $P(X) = X^3 - 2X^2 + 5X - 1 = (X - r_1)(X - r_2)(X - r_3)$:',
      math: ['P(-1) = (-1 - r_1)(-1 - r_2)(-1 - r_3) = -(1 + r_1)(1 + r_2)(1 + r_3) = -1 - 2 - 5 - 1 = -9'],
      result: 'Negating gives $(1 + r_1)(1 + r_2)(1 + r_3) = 9$ directly, without solving the cubic.',
    },
    quickCheck: {
      question: 'Suppose $P \\in \\mathbb{Z}[X]$ has $P(0) = 7$ and $P(1) = 13$. How many integer roots can $P$ have?',
      options: ['Zero', 'At most $1$', 'Depends on $\\deg P$'],
      answerIndex: 0,
      explanation: 'Both $P(0)$ and $P(1)$ are odd, so for every integer $n$, $P(n) \\equiv P(n \\bmod 2) \\equiv 1 \\not\\equiv 0 \\pmod{2}$. Hence $P$ has no integer roots.',
    },
  },
  '10/thm-10.4': {
    toyExample: {
      title: 'Pinning Down P(10) from Two Values',
      setup: 'Suppose $P \\in \\mathbb{Z}[X]$ has $P(1) = 4$ and $P(4) = 13$:',
      math: ['9 \\mid (P(10) - 4) \\;\\land\\; 6 \\mid (P(10) - 13) \\implies P(10) \\equiv 13 \\pmod{\\operatorname{lcm}(9, 6) = 18}'],
      result: 'Two evaluations determine $P(10)$ modulo $18$ without knowing any coefficients of $P$.',
    },
    quickCheck: {
      question: 'For $P \\in \\mathbb{Z}[X]$, if $P(a) = b$ and $P(b) = c$ with $a, b, c$ distinct integers, which divisibility must hold?',
      options: [
        '$(a - b) \\mid (b - c)$',
        '$(a - c) \\mid (b - c)$',
        '$a \\mid c$',
      ],
      answerIndex: 0,
      explanation: 'Apply $(a - b) \\mid (P(a) - P(b))$ directly to the pair $(a, b)$ to obtain $(a - b) \\mid (b - c)$.',
    },
  },
  '10/thm-10.11': {
    toyExample: {
      title: 'Expanding X(X + 1)/2 in the Binomial Basis',
      setup: 'Notice that $P(X) = \\frac{1}{2}X^2 + \\frac{1}{2}X \\notin \\mathbb{Z}[X]$, yet $P(n) \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$:',
      math: ['\\frac{X(X + 1)}{2} = \\binom{X}{2} + \\binom{X}{1} \\quad \\left(\\text{integer linear combination of } \\binom{X}{k}\\right)'],
      result: 'Here $c_0 = 0, c_1 = 1, c_2 = 1$ all lie in $\\mathbb{Z}$, certifying $\\frac{n(n + 1)}{2} \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$ and showing why $2!\\, P(X) = X^2 + X \\in \\mathbb{Z}[X]$.',
    },
    quickCheck: {
      question: 'If a degree-$3$ polynomial $P \\in \\mathbb{Q}[X]$ satisfies $P(n) \\in \\mathbb{Z}$ for all integers $n$, which multiple must lie in $\\mathbb{Z}[X]$?',
      options: ['$P(X)$ itself', '$3 P(X)$', '$3!\\, P(X) = 6 P(X)$'],
      answerIndex: 2,
      explanation: 'By Pólya’s Theorem, $P(X) = \\sum_{k=0}^3 c_k \\binom{X}{k}$ with $c_k \\in \\mathbb{Z}$. Multiplying by $3! = 6$ clears every binomial denominator.',
    },
  },
  '10/thm-10.15': {
    toyExample: {
      title: 'Irreducibility of X⁴ + 6X² + 15X + 3 via Eisenstein',
      setup: 'Test Eisenstein’s Criterion at the prime $p = 3$:',
      math: ['3 \\nmid 1 \\;(\\text{leading}), \\qquad 3 \\mid 0, 6, 15, 3 \\;(\\text{all lower}), \\qquad 3^2 = 9 \\nmid 3 \\;(\\text{constant})'],
      result: 'All three Eisenstein conditions hold at $p = 3$, establishing irreducibility over $\\mathbb{Q}$.',
    },
    quickCheck: {
      question: 'Why does Eisenstein’s Criterion at $p = 2$ fail on $X^3 + 2X + 4$?',
      options: [
        'Because $2$ divides the leading coefficient',
        'Because $2^2 = 4$ divides the constant term $4$',
        'Because the $X^2$ coefficient is $0$',
      ],
      answerIndex: 1,
      explanation: 'Eisenstein’s third condition requires $p^2 \\nmid a_0$, which fails since $4 \\mid 4$. A missing $X^2$ term has coefficient $0$, which is divisible by $2$ and causes no issue.',
    },
  },
  '10/def-10.1': {
    whyItWorks:
      'Specifying the coefficient ring $R$ determines which divisions stay inside $R[X]$. A monic polynomial has leading coefficient $1$, so cancelling the top term of a dividend never requires inverting a non-unit in $R$.',
    toyExample: {
      title: 'Monic vs. Non-Monic Polynomials in ℤ[X]',
      setup: 'Compare $P(X) = X^3 - 5X + 2$ against $Q(X) = 2X^3 + X - 1$ over $\\mathbb{Z}[X]$:',
      math: [
        'P(X) = 1 \\cdot X^3 - 5X + 2 \\quad (\\deg P = 3,\\; a_3 = 1 \\implies \\text{monic})',
        'Q(X) = 2 \\cdot X^3 + X - 1 \\quad (a_3 = 2 \\neq 1 \\implies \\text{not monic})',
      ],
      result: 'A monic divisor lets us eliminate leading terms inside $\\mathbb{Z}[X]$ without introducing rational denominators.',
    },
    quickCheck: {
      question: 'What is the degree and leading coefficient of $P(X) = 7 + 4X - X^5 \\in \\mathbb{Z}[X]$?',
      options: [
        'Degree $5$, leading coefficient $7$',
        'Degree $5$, leading coefficient $-1$',
        'Degree $1$, leading coefficient $4$',
        'Degree $5$, monic because $|-1| = 1$',
      ],
      answerIndex: 1,
      explanation: 'Always read the leading coefficient from the highest power of $X$: the $X^5$ term has coefficient $-1 \\neq 1$, so $P$ has degree $5$ and is not monic.',
    },
  },
  '10/thm-10.2': {
    whyItWorks:
      'Polynomial long division subtracts $(\\operatorname{lc}(A) / \\operatorname{lc}(B)) X^{\\deg A - \\deg B} B(X)$ at each step, using either field inverses in $F$ or the unit condition $\\operatorname{lc}(B) = \\pm 1$ in $\\mathbb{Z}[X]$. Each step strictly lowers the degree until $\\deg R < \\deg B$, and comparing degrees proves uniqueness.',
    toyExample: {
      title: 'Monic Integer Polynomial Division',
      setup: 'Divide $A(X) = X^3 + 2X + 5$ by the monic divisor $B(X) = X^2 - 1$ inside $\\mathbb{Z}[X]$:',
      math: [
        '(X^3 + 2X + 5) - X(X^2 - 1) = 3X + 5',
        'A(X) = X(X^2 - 1) + (3X + 5), \\qquad \\deg(3X + 5) = 1 < 2',
      ],
      result: 'Both the quotient $X$ and the remainder $3X + 5$ remain in $\\mathbb{Z}[X]$ because $\\operatorname{lc}(B) = 1$.',
    },
    quickCheck: {
      question: 'Why does Euclidean polynomial division always work in $\\mathbb{Z}[X]$ when the divisor $B(X)$ is monic?',
      options: [
        'Because $\\mathbb{Z}$ is a field',
        'Because cancelling the leading term only requires dividing by the leading coefficient $1$',
        'Because monic polynomials always have integer roots',
        'Because the remainder is always $0$',
      ],
      answerIndex: 1,
      explanation: 'Over $\\mathbb{Z}$, dividing an arbitrary integer leading coefficient $\\operatorname{lc}(A)$ by $\\operatorname{lc}(B)$ stays in $\\mathbb{Z}$ without restriction precisely when $\\operatorname{lc}(B) = \\pm 1$.',
    },
  },
  '10/thm-10.3': {
    whyItWorks:
      'Since $X - r$ is monic of degree $1$, dividing $P(X)$ by $X - r$ leaves a constant remainder $P_0$, and evaluating at $X = r$ cancels $(r - r)Q(r)$ to give $P_0 = P(r)$. Over an integral domain, distinct roots pull out independent linear factors because nonzero factors cannot multiply to zero.',
    toyExample: {
      title: 'Remainder Modulo X − 2',
      setup: 'Find the remainder of $P(X) = X^4 - 3X^2 + 5X - 1$ modulo $X - 2$ without long division:',
      math: [
        'R = P(2) = 16 - 12 + 10 - 1 = 13',
        '(n - 2) \\mid (P(n) - 13) \\quad \\text{for every integer } n \\neq 2',
      ],
      result: 'Evaluating $P(2) = 13$ reads off the exact remainder modulo $X - 2$ directly and confirms $(n - 2) \\mid (P(n) - 13)$ for all integers $n \\neq 2$.',
    },
    quickCheck: {
      question: 'A polynomial $P(X) \\in \\mathbb{Q}[X]$ of degree at most $4$ vanishes at $0, 1, 2, 3, 4$. What must $P(X)$ be?',
      options: [
        'A constant nonzero polynomial',
        'The zero polynomial $P(X) \\equiv 0$',
        'Divisible by $X^5 + 1$',
        'Only possible if $P$ has non-integer coefficients',
      ],
      answerIndex: 1,
      explanation: 'Over an integral domain such as $\\mathbb{Q}$ or $\\mathbb{Z}$, a nonzero polynomial of degree $d$ has at most $d$ roots, so five distinct roots force $P \\equiv 0$.',
    },
  },
  '10/thm-10.5': {
    whyItWorks:
      'Writing $a_{i+1} - a_i = P(a_i) - P(a_{i-1})$ places consecutive differences into a cyclic divisibility chain, forcing all step sizes $|a_{i+1} - a_i|$ to equal a single positive integer $d$.\n\nBecause nonzero steps of equal size summing to $0$ must include an adjacent pair $+d$ and $-d$, any cycle of length at least $3$ backtracks and repeats a vertex.',
    toyExample: {
      title: 'Length-2 Cycle vs. Impossible Length-4 Cycle',
      setup: 'Compare $P(X) = 3 - X$ on $(1, 2)$ against a hypothetical $4$-cycle of distinct integers (odd $k$ such as $k = 3$ already fail by parity since $\\sum_{i=1}^3 \\varepsilon_i \\neq 0$):',
      math: [
        'P(1) = 2,\\; P(2) = 1 \\implies \\Delta_1 = +1,\\; \\Delta_2 = -1 \\implies |\\Delta_1| = |\\Delta_2| = 1',
        'k = 4:\\; \\varepsilon_1 d + \\varepsilon_2 d + \\varepsilon_3 d + \\varepsilon_4 d = 0 \\; (\\varepsilon_i \\in \\{\\pm 1\\}) \\implies \\text{adjacent } (+d, -d) \\implies a_{i+2} = a_i',
      ],
      result: 'Odd cycles fail parity immediately, while even cycles of length $k \\ge 4$ contain an adjacent $(+d, -d)$ backtrack that repeats a vertex, capping every cycle length at $2$.',
    },
    quickCheck: {
      question: 'In a cycle $P(a_i) = a_{i+1}$ of distinct integers for $P \\in \\mathbb{Z}[X]$, what must be true of the differences $a_{i+1} - a_i$?',
      options: [
        'They strictly increase around the cycle',
        'They all have the exact same absolute value $|a_2 - a_1|$',
        'They are all prime numbers',
        'Each difference is double the previous one',
      ],
      answerIndex: 1,
      explanation: 'Circular divisibility $|a_2-a_1| \\mid |a_3-a_2| \\mid \\dots \\mid |a_1-a_k| \\mid |a_2-a_1|$ forces all nonzero step magnitudes to be equal.',
    },
  },
  '10/thm-10.6': {
    whyItWorks:
      'Multiplying $P(u/v) = 0$ by $v^n$ clears denominators to give $a_n u^n + v(\\text{integer}) = 0$, isolating $v \\mid a_n u^n$ and $u \\mid a_0 v^n$. Because $\\gcd(u, v) = 1$, Euclid’s Lemma yields $u \\mid a_0$ and $v \\mid a_n$, while factoring $v^n(P(m) - P(u/v))$ produces $(vm - u) \\mid P(m)$ for every integer $m$.',
    toyExample: {
      title: 'Pruning Candidates Using P(1) and P(−1)',
      setup: 'Screen rational root candidates for $P(X) = 2X^3 - X^2 + 3X + 6$:',
      math: [
        'u \\mid 6,\\; v \\mid 2,\\; \\gcd(u, v) = 1 \\implies r \\in \\{\\pm 1, \\pm 2, \\pm 3, \\pm 6, \\pm \\tfrac{1}{2}, \\pm \\tfrac{3}{2}\\}',
        'P(1) = 10, \\qquad P(-1) = -2 - 1 - 3 + 6 = 0 \\implies r = -1 \\text{ is a root}',
      ],
      result: 'Evaluating $P(1) = 10$ and $P(-1) = 0$ immediately catches the root $r = -1$ and eliminates any fraction $u/v$ whose step $v - u$ fails to divide $10$.',
    },
    quickCheck: {
      question: 'If a monic polynomial $P(X) \\in \\mathbb{Z}[X]$ has a rational root $r \\in \\mathbb{Q}$, what must $r$ be?',
      options: [
        'A fraction with denominator $2$',
        'An integer dividing the constant term $a_0$',
        'Always $\\pm 1$',
        'An irrational algebraic integer',
      ],
      answerIndex: 1,
      explanation: 'For a monic polynomial, $a_n = 1$, so $v \\mid 1$ forces the reduced denominator $v = 1$, making $r = u$ an integer dividing $a_0$.',
    },
  },
  '10/thm-10.7': {
    whyItWorks:
      'Because $\\mathbb{F}_p$ is a field ($p$ prime), there are no zero divisors, so dividing by $(X - x_1)$ reduces the degree by $1$ for each distinct root $x_1$ without altering the leading coefficient. Modulo a composite number such as $8$, zero divisors allow $X^2 - 1$ to have $4$ roots ($1, 3, 5, 7$).',
    toyExample: {
      title: 'Prime vs. Composite Root Count',
      setup: 'Compare the solutions of $X^2 - 1 \\equiv 0$ modulo $7$ against modulo $8$:',
      math: [
        '\\bmod 7:\\; (X - 1)(X + 1) \\equiv 0 \\implies X \\equiv 1, 6 \\pmod{7} \\quad (2 \\text{ roots} \\le \\deg 2)',
        '\\bmod 8:\\; X^2 \\equiv 1 \\implies X \\equiv 1, 3, 5, 7 \\pmod{8} \\quad (4 \\text{ roots})',
      ],
      result: 'Modulo prime $7$, $X^2 - 1$ hits its exact degree cap of $2$ roots ($1, 6$), whereas modulo composite $8$ zero divisors double the count to $4$ roots ($1, 3, 5, 7$).',
    },
    quickCheck: {
      question: 'Why does the condition $p \\nmid a_d$ matter in Lagrange’s Theorem modulo $p$?',
      options: [
        'If $p \\mid a_d$, the polynomial vanishes identically or drops degree modulo $p$',
        'Because $a_d$ must equal $p$',
        'Because roots are multiplied by $a_d$',
        'It only matters when $p = 2$',
      ],
      answerIndex: 0,
      explanation: 'For example, $pX + 1 \\equiv 1 \\pmod{p}$ drops to degree $0$, while $pX \\equiv 0 \\pmod{p}$ has all $p$ residues as roots because its degree-$1$ coefficient vanishes mod $p$.',
    },
  },
  '10/thm-10.8': {
    whyItWorks:
      'By Fermat’s Little Theorem, every element of $\\mathbb{F}_p$ is a root of $X^p - X$. Both $X^p - X$ and $\\prod_{a=0}^{p-1}(X - a)$ are monic of degree $p$, so their difference has degree at most $p - 1$ yet $p$ roots, forcing it to vanish.\n\nConsequently, any two polynomials that agree pointwise on $\\mathbb{F}_p$ differ by a multiple of $X^p - X$.',
    toyExample: {
      title: 'Comparing Coefficients of X³ − X mod 3',
      setup: 'Expand $\\prod_{a=0}^{2}(X - a)$ modulo $3$ to recover Wilson’s Theorem:',
      math: [
        'X(X - 1)(X - 2) = X^3 - 3X^2 + 2X \\equiv X^3 - X \\pmod{3}',
        '\\text{Constant term of } (X - 1)(X - 2):\\; (-1)(-2) = 2! \\equiv -1 \\pmod{3}',
      ],
      result: 'Matching coefficients of $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a) \\pmod{p}$ recovers Wilson’s Theorem and symmetric sums mod $p$.',
    },
    quickCheck: {
      question:
        'In $\\mathbb{F}_5[X]$, the polynomial $P(X) = X^5 - X$ satisfies $P(a) \\equiv 0 \\pmod{5}$ for every $a \\in \\mathbb{F}_5$. What does this imply about $P(X)$ as a polynomial in $\\mathbb{F}_5[X]$?',
      options: [
        '$P(X)$ must be the zero polynomial in $\\mathbb{F}_5[X]$',
        '$P(X)$ is still a nonzero degree-$5$ polynomial in $\\mathbb{F}_5[X]$; coefficient vanishing requires $\\deg P \\le 4$',
        '$P(X)$ has no roots in $\\mathbb{F}_5$',
        'All coefficients of $P(X)$ are divisible by $5$',
      ],
      answerIndex: 1,
      explanation:
        'Pointwise vanishing on $\\mathbb{F}_p$ only forces $(X^p - X) \\mid P(X)$, not $P \\equiv 0$ in $\\mathbb{F}_p[X]$. Here $X^5 - X$ has nonzero leading coefficient $1$ and degree $5$; pointwise equality implies coefficient equality only when $\\deg P, \\deg Q \\le p - 1 = 4$.',
    },
  },
  '10/def-10.9': {
    whyItWorks:
      'Binomial polynomials $\\binom{X}{k} = \\frac{X(X-1)\\cdots(X-k+1)}{k!}$ always output integers on $\\mathbb{Z}$ despite having denominator $k!$, because every product of $k$ consecutive integers is divisible by $k!$. Moreover, $\\Delta \\binom{X}{k} = \\binom{X}{k-1}$ gives $\\Delta$ a clean action on this basis.',
    toyExample: {
      title: 'An Integer-Valued Polynomial Outside ℤ[X]',
      setup: 'Evaluate $P(X) = \\frac{X^2 + X}{2} = \\binom{X+1}{2}$ at integers and take $\\Delta P(X)$:',
      math: [
        'P(1) = 1,\\; P(2) = 3,\\; P(3) = 6,\\; P(4) = 10 \\in \\mathbb{Z} \\quad (\\text{even though } \\tfrac{1}{2} \\notin \\mathbb{Z})',
        '\\Delta P(X) = P(X + 1) - P(X) = X + 1',
      ],
      result: 'Applying $\\Delta$ once turns the fractional quadratic $\\frac{X^2 + X}{2}$ into the integer linear polynomial $X + 1$, and a second difference locks at constant $2! \\cdot \\frac{1}{2} = 1$.',
    },
    quickCheck: {
      question: 'Which statement about an integer-valued polynomial $P \\in \\mathbb{Q}[X]$ of degree $d$ is guaranteed true?',
      options: [
        'Every coefficient of $P$ must be an integer',
        '$d! \\, P(X)$ must belong to $\\mathbb{Z}[X]$',
        '$P(0)$ must be $0$',
        '$P$ cannot take prime values',
      ],
      answerIndex: 1,
      explanation: 'Expanding $P(X) = \\sum_{k=0}^d c_k \\binom{X}{k}$ gives integers $c_k = \\Delta^k P(0)$, and multiplying by $d!$ clears every denominator $k!$ into $\\mathbb{Z}[X]$.',
    },
  },
  '10/thm-10.10': {
    whyItWorks:
      'Each Lagrange basis polynomial $L_i(X) = \\prod_{j \\neq i} \\frac{X - x_j}{x_i - x_j}$ behaves like a Kronecker delta on the nodes, taking value $1$ at $x_i$ and $0$ at every $x_j$ with $j \\neq i$.\n\nThe weighted sum $\\sum y_i L_i(X)$ therefore hits every target value at once, and the degree bound on roots ensures that no second polynomial of degree at most $d$ can agree on all $d + 1$ points.',
    toyExample: {
      title: 'Interpolating a Quadratic from Three Points',
      setup: 'Reconstruct the unique degree-$\\le 2$ polynomial with $P(0)=1$, $P(1)=3$, and $P(2)=9$:',
      math: [
        'P(X) = 1 \\cdot \\frac{(X-1)(X-2)}{2} + 3 \\cdot \\frac{X(X-2)}{-1} + 9 \\cdot \\frac{X(X-1)}{2}',
        'P(X) = 2X^2 + 1 \\qquad (P(0)=1,\\; P(1)=3,\\; P(2)=9)',
      ],
      result: 'The three points $(0, 1), (1, 3), (2, 9)$ lock down $P(X) = 2X^2 + 1$ uniquely among polynomials of degree $\\le 2$, and the intermediate halves cancel cleanly into $\\mathbb{Z}[X]$.',
    },
    quickCheck: {
      question: 'Why does knowing $d + 1$ distinct evaluations uniquely determine a polynomial of degree at most $d$ over a field $F$?',
      options: [
        'Because the difference of any two such polynomials would have $d + 1$ roots despite degree $\\le d$',
        'Because polynomials over $F$ are always symmetric',
        'Because the leading coefficient must be $1$',
        'Because $d!$ divides every value',
      ],
      answerIndex: 0,
      explanation: 'Any difference $P - Q$ of degree $\\le d$ vanishing at $d + 1$ points in $F$ has more roots than its degree and must therefore be the zero polynomial.',
    },
  },
  '10/thm-10.12': {
    whyItWorks:
      'When $P(0) \\neq 0$, substituting $X = n P(0) M$ and dividing out $P(0)$ yields $1 + n M\\, Q(n P(0) M)$.\n\nTaking $M = p_1 \\cdots p_r$ for any finite list of primes and choosing $n$ large forces $|P(n P(0) M)/P(0)| > 1$ while remaining congruent to $1 \\pmod{M}$, so every prime divisor of that cofactor lies outside $\\{p_1, \\dots, p_r\\}$.',
    toyExample: {
      title: 'Forcing a Prime Outside {2, 3, 5}',
      setup: 'Apply Schur’s construction to $P(X) = X^2 + 6$ with $M = 2 \\cdot 3 \\cdot 5 = 30$:',
      math: [
        'P(6 \\cdot 30 \\cdot n) = P(180n) = 6(5400n^2 + 1)',
        'n = 1:\\; 5401 \\equiv 1 \\pmod{30},\\qquad 5401 = 11 \\cdot 491',
      ],
      result: 'Both $11$ and $491$ divide values of $P$ while avoiding every prime in $\\{2, 3, 5\\}$.',
    },
    quickCheck: {
      question: 'Why does Schur’s Theorem exclude constant polynomials $P(X) = c$?',
      options: [
        'Constant polynomials can have degree $> 1$',
        'A nonzero constant $c$ only ever produces the finite set of prime divisors of $c$',
        '$c = 0$ is not an integer',
        'Constant polynomials violate Gauss’s Lemma',
      ],
      answerIndex: 1,
      explanation: 'If $P(X) = 6$, its values only have prime divisors $\\{2, 3\\}$. Non-constancy is required so that $|P(n P(0) M)/P(0)| \\to \\infty$ as $n \\to \\infty$.',
    },
  },
  '10/def-10.13': {
    whyItWorks:
      'Factoring out the content $c(P) = \\gcd(|a_0|, \\dots, |a_n|)$ separates the scalar integer factor from a primitive polynomial whose coefficients share no common prime divisor. This cleanly distinguishes numerical divisibility from positive-degree polynomial factorization.',
    toyExample: {
      title: 'Extracting Content from 6X² − 12X + 18',
      setup: 'Factor out the content of $P(X) = 6X^2 - 12X + 18$:',
      math: [
        'c(P) = \\gcd(6, 12, 18) = 6 \\implies P(X) = 6(X^2 - 2X + 3)',
        '\\gcd(1, 2, 3) = 1 \\implies P_0(X) = X^2 - 2X + 3 \\text{ is primitive}',
      ],
      result: '$P$ is irreducible in $\\mathbb{Q}[X]$ (since $6$ is a unit in $\\mathbb{Q}$), yet reducible in $\\mathbb{Z}[X]$ because $6 \\neq \\pm 1$.',
    },
    quickCheck: {
      question: 'When is a constant polynomial factor $6$ considered a valid non-unit factorization in $\\mathbb{Z}[X]$ vs. $\\mathbb{Q}[X]$?',
      options: [
        'Non-unit in both rings',
        'Non-unit in $\\mathbb{Z}[X]$, but a unit in $\\mathbb{Q}[X]$ (trivial scaling)',
        'Unit in $\\mathbb{Z}[X]$ only',
        'Irreducible in $\\mathbb{Q}[X]$',
      ],
      answerIndex: 1,
      explanation: 'The only units in $\\mathbb{Z}$ are $\\pm 1$, whereas every nonzero rational number such as $6$ has an inverse $1/6$ in $\\mathbb{Q}$.',
    },
  },
  '10/lem-10.14': {
    whyItWorks:
      'If a prime $p$ divided every coefficient of $AB$ for primitive $A, B \\in \\mathbb{Z}[X]$, reducing modulo $p$ would give $\\overline{A}\\,\\overline{B} = 0$ in the integral domain $\\mathbb{F}_p[X]$ with $\\overline{A}, \\overline{B} \\neq 0$, a contradiction.\n\nThus products of primitive polynomials stay primitive, and clearing denominators transfers any nontrivial factorization in $\\mathbb{Q}[X]$ directly into $\\mathbb{Z}[X]$.',
    toyExample: {
      title: 'Why Reduction Mod p Preserves Primitivity',
      setup: 'Multiply primitive polynomials $A(X) = 2X + 1$ and $B(X) = X + 2$, then reduce modulo $2$:',
      math: [
        '(2X + 1)(X + 2) = 2X^2 + 5X + 2',
        '(2X + 1) \\equiv 1,\\; (X + 2) \\equiv X \\pmod{2} \\implies A \\cdot B \\equiv X \\not\\equiv 0 \\pmod{2}',
      ],
      result: 'Even though $2$ divides the outer coefficients of $2X^2 + 5X + 2$, the middle coefficient $5 \\equiv 1 \\pmod{2}$ survives, keeping $(2X + 1)(X + 2)$ primitive.',
    },
    quickCheck: {
      question: 'According to Gauss’s Lemma, if $P \\in \\mathbb{Z}[X]$ factors as $P = F G$ in $\\mathbb{Q}[X]$ with $\\deg F, \\deg G \\ge 1$, what can you conclude?',
      options: [
        'Fractional coefficients are unavoidable in general',
        'You can rescale $F, G$ by rational constants to get a factorization $P = A B$ inside $\\mathbb{Z}[X]$ with the same degrees',
        '$P$ must have integer roots',
        'The content of $P$ must be $1$',
      ],
      answerIndex: 1,
      explanation: 'Because $c(F_0 G_0) = 1$ for the primitive parts $F_0, G_0 \\in \\mathbb{Z}[X]$, rational scaling denominators cancel cleanly against $c(P) \\in \\mathbb{Z}$, leaving integer polynomials of the same degrees.',
    },
  },
  '10/thm-10.16': {
    whyItWorks:
      'Shifting $X \\mapsto X + 1$ transforms $(X^p - 1)/(X - 1)$ into $((X + 1)^p - 1)/X = X^{p-1} + \\binom{p}{p-1}X^{p-2} + \\dots + p$. Every non-leading coefficient is a binomial coefficient $\\binom{p}{k}$ divisible by $p$, while the constant term is $p$, which is not divisible by $p^2$, satisfying Eisenstein’s Criterion.',
    toyExample: {
      title: 'Applying the Shift X ↦ X + 1 for p = 5',
      setup: 'Shift $\\Phi_5(X) = X^4 + X^3 + X^2 + X + 1$ by replacing $X$ with $X + 1$:',
      math: [
        '(X + 1)^5 - 1 = X^5 + 5X^4 + 10X^3 + 10X^2 + 5X',
        '\\Phi_5(X + 1) = \\frac{(X + 1)^5 - 1}{X} = X^4 + 5X^3 + 10X^2 + 10X + 5',
      ],
      result: 'Now $5$ divides $5, 10, 10, 5$ while $5 \\nmid 1$ and $5^2 \\nmid 5$, so Eisenstein proves $\\Phi_5$ irreducible.',
    },
    quickCheck: {
      question: 'Why do we shift $X \\mapsto X + 1$ before applying Eisenstein to $\\Phi_p(X) = X^{p-1} + \\dots + X + 1$?',
      options: [
        'To double the degree of $\\Phi_p$',
        'Because shifting turns all $1$ coefficients into binomial coefficients $\\binom{p}{k}$ divisible by $p$, with constant term $p$',
        'Because $X = 1$ is a root of $\\Phi_p$',
        'Only to make the polynomial even',
      ],
      answerIndex: 1,
      explanation: 'All coefficients of $\\Phi_p(X)$ equal $1$, so no prime divides them; shifting by $+1$ introduces $p \\mid \\binom{p}{k}$ for every term below $X^{p-1}$ and leaves constant term $p$.',
    },
  },
  '10/def-10.17': {
    whyItWorks:
      'Every algebraic number vanishes at some nonzero polynomial in $\\mathbb{Q}[X]$, so choosing the monic one of smallest degree gives a canonical polynomial $m_\\alpha(X)$. Restricting to monic polynomials in $\\mathbb{Z}[X]$ defines algebraic integers, generalizing ordinary integers inside $\\mathbb{Q}$.',
    toyExample: {
      title: 'Finding the Minimal Polynomial of √2 + 1',
      setup: 'Let $\\alpha = \\sqrt{2} + 1$ and eliminate the square root:',
      math: [
        '\\alpha - 1 = \\sqrt{2} \\implies (\\alpha - 1)^2 = 2 \\implies \\alpha^2 - 2\\alpha - 1 = 0',
        'm_\\alpha(X) = X^2 - 2X - 1 \\in \\mathbb{Z}[X] \\quad (\\text{monic and irreducible})',
      ],
      result: 'Because $m_\\alpha$ is monic with integer coefficients, $\\sqrt{2} + 1$ is an algebraic integer.',
    },
    quickCheck: {
      question: 'Which number is algebraic over $\\mathbb{Q}$ ($\\in \\overline{\\mathbb{Q}}$) but not an algebraic integer ($\\notin \\overline{\\mathbb{Z}}$)?',
      options: [
        '$\\sqrt{5}$',
        '$\\frac{1 + \\sqrt{5}}{2}$ (root of $X^2 - X - 1$)',
        '$\\frac{1}{2}$ (root of $2X - 1$)',
        '$i$ (root of $X^2 + 1$)',
      ],
      answerIndex: 2,
      explanation: 'Any rational algebraic integer must be an ordinary integer ($\\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}$), so $1/2$ is algebraic ($2X - 1 = 0$) yet fails the monic $\\mathbb{Z}[X]$ test.',
    },
  },
  '10/thm-10.18': {
    whyItWorks:
      'Dividing $P(X)$ by $m_\\alpha(X)$ gives $P = Q m_\\alpha + R$ with $\\deg R < \\deg m_\\alpha$. Evaluating at $\\alpha$ yields $R(\\alpha) = 0$, so minimality of $\\deg m_\\alpha$ forces $R \\equiv 0$.\n\nIrreducibility follows for the same reason: any proper factorization $m_\\alpha = AB$ would make $A(\\alpha) = 0$ or $B(\\alpha) = 0$ at a strictly smaller degree.',
    toyExample: {
      title: 'Reducing High Powers with the Minimal Polynomial',
      setup: 'Use $m_\\phi(X) = X^2 - X - 1$ for $\\phi = \\frac{1 + \\sqrt{5}}{2}$ to factor $P(X) = X^4 - 3X^2 + 1$:',
      math: [
        'P(\\phi) = (\\phi^2)^2 - 3\\phi^2 + 1 = (\\phi + 1)^2 - 3(\\phi + 1) + 1 = 0',
        'X^4 - 3X^2 + 1 = (X^2 + X - 1)(X^2 - X - 1)',
      ],
      result: 'Checking $P(\\phi) = 0$ via $\\phi^2 = \\phi + 1$ predicted $(X^2 - X - 1) \\mid (X^4 - 3X^2 + 1)$ before performing polynomial division.',
    },
    quickCheck: {
      question: 'Suppose $m_\\alpha(X) \\in \\mathbb{Q}[X]$ is the minimal polynomial of $\\alpha$, and $P \\in \\mathbb{Q}[X]$ satisfies $P(\\alpha) = 0$. What must happen?',
      options: [
        '$P(X)$ divides $m_\\alpha(X)$',
        '$m_\\alpha(X)$ divides $P(X)$ in $\\mathbb{Q}[X]$',
        '$\\deg P = \\deg m_\\alpha$',
        '$P$ has no other roots',
      ],
      answerIndex: 1,
      explanation: 'Because $m_\\alpha$ has minimal positive degree among all polynomials in $\\mathbb{Q}[X]$ vanishing at $\\alpha$, Euclidean division of $P$ by $m_\\alpha$ leaves remainder $R \\equiv 0$.',
    },
  },
  '10/thm-10.19': {
    whyItWorks:
      'Because a monic integer polynomial is already primitive, rational denominators cannot hide inside its irreducible factors over $\\mathbb{Q}[X]$, keeping every minimal polynomial integral and forcing $\\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}$.\n\nEncoding $\\alpha$ and $\\beta$ as linear operators on a finitely generated $\\mathbb{Z}$-module lets Cayley-Hamilton produce monic integer relations for sums and products without computing explicit polynomials by hand.',
    toyExample: {
      title: 'Ring Closure for Algebraic Integers',
      setup: 'Test $\\alpha = \\frac{1+\\sqrt{5}}{2}$ and $\\beta = \\sqrt{2}$ inside $\\overline{\\mathbb{Z}}$:',
      math: [
        'm_\\alpha(X) = X^2 - X - 1 \\in \\mathbb{Z}[X], \\qquad m_\\beta(X) = X^2 - 2 \\in \\mathbb{Z}[X]',
        '\\alpha + \\beta \\in \\overline{\\mathbb{Z}} \\quad (\\text{ring closure}), \\qquad \\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}',
      ],
      result: 'Both $\\frac{1 + \\sqrt{5}}{2}$ and $\\sqrt{2}$ lie in $\\overline{\\mathbb{Z}}$, so their sum stays in $\\overline{\\mathbb{Z}}$ (satisfying a monic quartic in $\\mathbb{Z}[X]$) without expanding its polynomial by hand.',
    },
    quickCheck: {
      question: 'If a rational number $r \\in \\mathbb{Q}$ satisfies a monic polynomial equation $r^n + c_{n-1}r^{n-1} + \\dots + c_0 = 0$ with $c_i \\in \\mathbb{Z}$, what must $r$ be?',
      options: [
        'Any reduced fraction $u/v$',
        'An integer $r \\in \\mathbb{Z}$',
        'Always $0$ or $\\pm 1$',
        'Even',
      ],
      answerIndex: 1,
      explanation: 'By the Rational Root Theorem with leading coefficient $1$, any rational root has reduced denominator dividing $1$, forcing $r \\in \\mathbb{Z}$.',
    },
  },
  '10/lem-10.20': {
    whyItWorks:
      'Writing $a = qb + r$ ($0 \\le r < b$), the geometric identity $X^{qb} - 1 = (X^b - 1)\\sum_{j=0}^{q-1} X^{jb}$ isolates the leftover remainder $X^r - 1$ without introducing fractions.\n\nThis polynomial parallel to Lemma 1.17 shows why roots of unity shared by $X^a - 1$ and $X^b - 1$ are precisely the $\\gcd(a, b)$-th roots of unity.',
    toyExample: {
      title: 'Verifying Bézout for X⁶ − 1 and X⁴ − 1',
      setup: 'Compute $\\gcd(X^6 - 1, X^4 - 1)$ directly by exponent reduction:',
      math: [
        '\\gcd(6, 4) = 2 \\implies (1)(X^6 - 1) + (-X^2)(X^4 - 1) = X^2 - 1',
        '\\gcd_{\\mathbb{Q}[X]}(X^6 - 1, X^4 - 1) = X^{\\gcd(6, 4)} - 1',
      ],
      result: 'Subtracting $X^2(X^4 - 1)$ from $X^6 - 1$ isolates $X^2 - 1$ directly in $\\mathbb{Z}[X]$, matching $X^{\\gcd(6, 4)} - 1$ with zero fractions.',
    },
    quickCheck: {
      question: 'Suppose a root $\\zeta$ satisfies $\\zeta^{15} = 1$ and $\\zeta^{21} = 1$. Which smaller power of $\\zeta$ is automatically $1$?',
      options: [
        '$\\zeta^6 = 1$',
        '$\\zeta^3 = 1$',
        '$\\zeta^5 = 1$',
        '$\\zeta^{35} = 1$',
      ],
      answerIndex: 1,
      explanation: 'Since $\\gcd(15, 21) = 3$, there exist integers $u, v$ with $15u + 21v = 3$, forcing $\\zeta^3 = (\\zeta^{15})^u (\\zeta^{21})^v = 1$.',
    },
  },
  '10/thm-10.22': {
    whyItWorks:
      'Whereas the factorial block $n! + 2, \\dots, n! + n$ only ensures compositeness, choosing $n$ distinct primes $p_1, \\dots, p_n$ lets CRT impose $x \\equiv -i \\pmod{p_i^k}$ simultaneously for $i = 1, \\dots, n$. Pairwise coprimality of $p_1^k, \\dots, p_n^k$ guarantees infinitely many positive solutions $x$.',
    toyExample: {
      title: 'Building 3 Consecutive Integers Divisible by Prime Squares',
      setup: 'Solve the CRT system for $(n, k) = (3, 2)$ using primes $2, 3, 5$:',
      math: [
        'x \\equiv -1 \\pmod{4}, \\qquad x \\equiv -2 \\pmod{9}, \\qquad x \\equiv -3 \\pmod{25}',
        'x \\equiv 547 \\pmod{900} \\implies 548 = 4\\cdot 137,\\; 549 = 9\\cdot 61,\\; 550 = 25\\cdot 22',
      ],
      result: 'Adding any positive multiple of $900 = 4 \\cdot 9 \\cdot 25$ to $547$ generates infinitely many consecutive triples $(548 + 900t, 549 + 900t, 550 + 900t)$ divisible by $2^2, 3^2, 5^2$.',
    },
    quickCheck: {
      question: 'Why does Theorem 10.22 choose $n$ distinct primes $p_1, \\dots, p_n$ and impose $x \\equiv -i \\pmod{p_i^k}$?',
      options: [
        'So the moduli $p_1^k, \\dots, p_n^k$ are pairwise coprime, guaranteeing a CRT solution',
        'So $p_1 + \\dots + p_n$ is prime',
        'Because $n!$ would be too small',
        'Because powers of a single prime work simultaneously for $x+1$ and $x+2$',
      ],
      answerIndex: 0,
      explanation: 'The Chinese Remainder Theorem requires pairwise coprime moduli; choosing distinct primes ensures $p_1^k, \\dots, p_n^k$ share no common prime factor.',
    },
  },
  '10/thm-10.23': {
    toyExample: {
      title: 'Uniform Integer GCD Bound for n² + 1 and n³ + 2',
      setup: 'Eliminate $X$ from $F(X) = X^2 + 1$ and $G(X) = X^3 + 2$ using Euclidean division in $\\mathbb{Z}[X]$:',
      math: [
        'X^3 + 2 = X(X^2 + 1) + (-X + 2), \\qquad X^2 + 1 = (-X - 2)(-X + 2) + 5',
        '(1 - 2X - X^2)(X^2 + 1) + (X + 2)(X^3 + 2) = 5 \\implies \\gcd(n^2 + 1,\\, n^3 + 2) \\mid 5',
      ],
      result: 'For every integer $n$, $\\gcd(n^2 + 1, n^3 + 2)$ can only be $1$ or $5$ (attaining $5$ at $n = 2$).',
    },
    quickCheck: {
      question:
        'If $F, G \\in \\mathbb{Z}[X]$ share no common complex root, what is the strongest universal guarantee from Polynomial Bézout over $\\mathbb{Z}[X]$?',
      options: [
        'There always exist $A_0, B_0 \\in \\mathbb{Z}[X]$ with $A_0 F + B_0 G = 1$',
        'There exist $A_0, B_0 \\in \\mathbb{Z}[X]$ and a fixed $C \\in \\mathbb{Z}_{>0}$ with $A_0 F + B_0 G = C$, so $\\gcd(F(n), G(n)) \\mid C$ for all $n \\in \\mathbb{Z}$',
        '$\\gcd(F(n), G(n)) = 1$ for every $n \\in \\mathbb{Z}$',
        '$F(n) - G(n)$ must be constant',
      ],
      answerIndex: 1,
      explanation:
        'Bézout yields $AF + BG = 1$ in $\\mathbb{Q}[X]$; clearing denominators gives $A_0 F + B_0 G = C \\in \\mathbb{Z}_{>0}$, not necessarily $C = 1$ (for instance, $F(X) = X^2 + 1$ and $G(X) = X^3 + 2$ satisfy $\\gcd(F(2), G(2)) = 5$).',
    },
  },
  '10/thm-10.24': {
    toyExample: {
      title: 'Indicator Basis & Residue-Exponent Check for p = 3',
      setup: 'Build the indicator at $a = 1$ in $\\mathbb{F}_3[X]$ and test $\\Phi_3(X) = X^2 + X + 1$ on $X^7 + X^5 + X^3$:',
      math: [
        '\\varepsilon_1(X) = 1 - (X - 1)^2 \\equiv 2X^2 + 2X \\pmod{3} \\implies \\varepsilon_1(0) = 0,\\; \\varepsilon_1(1) = 1,\\; \\varepsilon_1(2) = 0',
        '7 \\equiv 1,\\; 5 \\equiv 2,\\; 3 \\equiv 0 \\pmod{3} \\implies X^7 + X^5 + X^3 \\equiv X + X^2 + 1 = \\Phi_3(X) \\equiv 0 \\pmod{\\Phi_3(X)}',
      ],
      result: 'Both finite-field indicator interpolation and prime cyclotomic divisibility reduce directly to residues modulo $p$.',
    },
    quickCheck: {
      question:
        'Why does $f(X) = (X - 2)^2 \\in \\mathbb{F}_5[X]$ fail the divisibility condition $f(X) \\mid (X^5 - X)$ even though all its roots lie in $\\mathbb{F}_5$?',
      options: [
        'Because $2$ is not a root of $X^5 - X$',
        'Because $X^5 - X = \\prod_{a=0}^4 (X - a)$ has only simple roots in $\\mathbb{F}_5$, so no squared factor $(X - 2)^2$ can divide it',
        'Because $\\deg f < 5$',
        'Because $5$ is an odd prime',
      ],
      answerIndex: 1,
      explanation:
        'The divisibility $f \\mid (X^p - X)$ characterizes polynomials with $\\deg f$ distinct roots in $\\mathbb{F}_p$; repeated roots fail because $X^p - X$ is squarefree.',
    },
  },
  '10/thm-10.25': {
    toyExample: {
      title: 'Root of Unity vs. Unit-Disk Non-Example',
      setup: 'Contrast $\\alpha = \\frac{1 + i\\sqrt{3}}{2}$ (root of $X^2 - X + 1$) against $\\beta = \\sqrt{2} - 1$ (root of $X^2 + 2X - 1$):',
      math: [
        '|\\alpha| = |\\overline{\\alpha}| = 1 \\text{ and } \\alpha \\in \\overline{\\mathbb{Z}} \\implies \\alpha^6 = 1 \\quad (\\text{root of unity})',
        '|\\beta| = \\sqrt{2} - 1 < 1, \\quad \\text{yet } |\\beta_2| = |-\\sqrt{2} - 1| = \\sqrt{2} + 1 > 1 \\implies \\beta^r \\neq 1 \\; (\\forall\\, r \\ge 1)',
      ],
      result: 'Kronecker’s Theorem requires all Galois conjugates to lie inside the closed unit disk, not merely $\\alpha$ itself.',
    },
    quickCheck: {
      question:
        'Why does $\\alpha = \\frac{3 + 4i}{5}$ satisfy $|\\alpha| = |\\overline{\\alpha}| = 1$ yet fail to be a root of unity under Kronecker’s Theorem?',
      options: [
        'Because its complex conjugate has modulus $> 1$',
        'Because $\\alpha$ is not an algebraic integer: its minimal polynomial $X^2 - \\frac{6}{5}X + 1$ does not lie in $\\mathbb{Z}[X]$',
        'Because $\\alpha$ is transcendental over $\\mathbb{Q}$',
        'Because Kronecker’s Theorem only applies to real numbers',
      ],
      answerIndex: 1,
      explanation:
        'Kronecker’s proof relies on $P_k(X) \\in \\mathbb{Z}[X]$ so that bounded coefficients leave only finitely many polynomials. For $\\frac{3+4i}{5}$, the denominator $5$ violates $\\alpha \\in \\overline{\\mathbb{Z}}$, and its powers never repeat on the unit circle.',
    },
  },
  '10/we-10.24': {
    toyExample: {
      title: 'Why Value 9 Is Reachable While 8 Is Impossible',
      setup: 'Construct $P(X) = (X + 2)(X + 1)(X - 1)(X - 2) + 5$, which equals $5$ at $x \\in \\{-2, -1, 1, 2\\}$:',
      math: [
        'P(0) = (2)(1)(-1)(-2) + 5 = 4 + 5 = 9 \\;(\\text{minimum possible gap } |P(n) - 5| = 4)',
        '|P(n) - 5| = |n - a||n - b||n - c||n - d||Q(n)| \\ge 1 \\cdot 1 \\cdot 2 \\cdot 2 = 4 \\;(\\text{rules out } \\pm 1, \\pm 2, \\pm 3)',
      ],
      result: 'Four distinct nonzero integers have product at least $|(-2)(-1)(1)(2)| = 4$, blocking every integer strictly inside $(1, 9) \\setminus \\{5\\}$ while allowing $1$ and $9$.',
    },
    quickCheck: {
      question: 'If $P(X) \\in \\mathbb{Z}[X]$ takes the value $5$ at five distinct integers, what is the smallest positive value $|P(n) - 5|$ can attain for an integer $n$ with $P(n) \\neq 5$?',
      options: ['$4$', '$12$', '$24$'],
      answerIndex: 1,
      explanation: 'Five pairwise distinct nonzero integers have minimum absolute product achieved by $\\{-2, -1, 1, 2, 3\\}$, whose product is $2 \\cdot 1 \\cdot 1 \\cdot 2 \\cdot 3 = 12$.',
    },
  },
  '10/we-10.25': {
    toyExample: {
      title: 'Exact Root Count of xᵈ ≡ 1 (mod 13) for d = 10 and d = 8',
      setup: 'Apply $g = \\gcd(d, p - 1)$ at $p = 13$ ($p - 1 = 12$):',
      math: [
        'd = 10:\\; g = \\gcd(10, 12) = 2 \\implies x^{10} \\equiv 1 \\iff x^2 \\equiv 1 \\implies x \\in \\{1, 12\\} \\;(2 \\text{ roots})',
        'd = 8:\\; g = \\gcd(8, 12) = 4 \\implies x^8 \\equiv 1 \\iff x^4 \\equiv 1 \\implies x \\in \\{1, 5, 8, 12\\} \\;(4 \\text{ roots})',
      ],
      result: 'Factoring $X^{12} - 1 = (X^4 - 1)(X^8 + X^4 + 1)$ over $\\mathbb{F}_{13}$ leaves no slack: $12$ total roots split as $4 + 8$, forcing every factor to hit its full degree.',
    },
    quickCheck: {
      question: 'How many incongruent solutions does $x^{15} \\equiv 1 \\pmod{19}$ have?',
      options: ['$15$', '$3$', '$6$'],
      answerIndex: 1,
      explanation: 'By WE 10.25, the exact number of roots of $x^d \\equiv 1 \\pmod{p}$ is $\\gcd(d, p - 1) = \\gcd(15, 18) = 3$.',
    },
  },
  '10/we-10.26': {
    toyExample: {
      title: 'Minimal Period Allows 2-Cycles but Forbids 3-Cycles',
      setup: 'Compare $P(X) = -X$ (period $2$) against any hypothetical $3$-cycle in $\\mathbb{Z}[X]$:',
      math: [
        'P(X) = -X:\\; 1 \\mapsto -1 \\mapsto 1 \\implies P^{(2)}(1) = 1 \\text{ with } P(1) \\neq 1 \\;(\\text{even } k = 2 \\text{ allows } m = 2)',
        'P^{(3)}(x) = x \\implies \\text{minimal period } m \\mid 3 \\text{ and } m \\in \\{1, 2\\} \\implies m = 1 \\implies P(x) = x',
      ],
      result: 'Passing to the minimal return time $m$ ensures distinct orbit vertices for Theorem 10.5 and supplies $m \\mid k$, pinning $m = 1$ for every odd $k$.',
    },
    quickCheck: {
      question: 'Why cannot Theorem 10.5 be applied directly to $x_0, P(x_0), P^{(2)}(x_0), \\dots, P^{(k-1)}(x_0)$ without first passing to the minimal return time $m$?',
      options: [
        'Because Theorem 10.5 requires the $m$ orbit vertices to be pairwise distinct so that every consecutive difference $x_{i+1} - x_i$ is nonzero',
        'Because $P^{(k)}(x_0)$ might not be an integer',
        'Because $k$ might be prime',
      ],
      answerIndex: 0,
      explanation: 'Theorem 10.5 proves $|x_1 - x_0| = |x_2 - x_1| = \\dots$ using cyclic divisibility among nonzero differences; repeated vertices would create $0 \\mid 0$ and break the cycle-length proof.',
    },
  },
  '10/we-10.27': {
    toyExample: {
      title: 'Sharpness Witness X(X − 1)(X − 2) vs. Non-Sharp X³ − X + 2',
      setup: 'Compute $\\Delta^3 P(0) = P(3) - 3P(2) + 3P(1) - P(0) = 3! = 6$ on two monic cubics:',
      math: [
        'P(X) = X(X - 1)(X - 2):\\; P(n) = 6\\binom{n}{3} \\implies \\gcd\\{P(n)\\} = 6 = 3! \\;(\\text{sharp})',
        'Q(X) = X^3 - X + 2:\\; Q(0) = 2,\\; Q(1) = 2,\\; Q(2) = 8 \\implies \\gcd\\{Q(n)\\} = 2 \\mid 6',
      ],
      result: 'Since $g = \\gcd\\{P(n)\\}$ divides $P(0), P(1), \\dots, P(d)$, it automatically divides their integer combination $\\Delta^d P(0) = d!$.',
    },
    quickCheck: {
      question: 'For a monic degree-$4$ polynomial $P(X) \\in \\mathbb{Q}[X]$ with $P(n) \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$, what is the sharp universal divisor ceiling $D$ such that $\\gcd\\{P(n) : n \\in \\mathbb{Z}\\} \\mid D$?',
      options: ['$4$', '$12$', '$24$'],
      answerIndex: 2,
      explanation: 'For a monic degree-$d$ integer-valued polynomial, $\\Delta^d P(0) = d!$ is an integer combination of $P(0), \\dots, P(d)$, giving $g \\mid 4! = 24$ (attained by $X(X - 1)(X - 2)(X - 3)$).',
    },
  },
  '10/we-10.28': {
    toyExample: {
      title: 'Explicit Local Factorizations of X⁴ + 1 Mod 2, 3, 5, 7',
      setup: 'Watch all three quadratic identities split $X^4 + 1$ modulo the first four primes even though $X^4 + 1$ is irreducible over $\\mathbb{Q}$:',
      math: [
        'p = 2:\\; (X + 1)^4; \\qquad p = 5 \\;(-1 \\equiv 2^2):\\; (X^2 - 2)(X^2 + 2)',
        'p = 3 \\;(-2 \\equiv 1^2):\\; (X^2 + X - 1)(X^2 - X - 1); \\qquad p = 7 \\;(2 \\equiv 3^2):\\; (X^2 + 3X + 1)(X^2 - 3X + 1)',
      ],
      result: 'Because $\\left(\\frac{-1}{p}\\right)\\left(\\frac{2}{p}\\right) = \\left(\\frac{-2}{p}\\right)$, the three Legendre symbols cannot all equal $-1$, so one of the three splits works at every odd prime $p$.',
    },
    quickCheck: {
      question: 'What does $X^4 + 1$ teach us about the mod-$p$ irreducibility test over $\\mathbb{Q}[X]$?',
      options: [
        'Irreducibility modulo some prime $p \\nmid \\operatorname{lc}(P)$ proves irreducibility over $\\mathbb{Q}$, but reducibility modulo every prime $p$ does not imply reducibility over $\\mathbb{Q}$',
        'A polynomial is irreducible over $\\mathbb{Q}$ if and only if it is irreducible modulo at least one prime $p$',
        '$X^4 + 1$ factors over $\\mathbb{Q}[X]$ into two quadratics',
      ],
      answerIndex: 0,
      explanation: 'The mod-$p$ irreducibility test is strictly one-way (sufficient, not necessary): $X^4 + 1$ is globally irreducible via shifted Eisenstein at $p = 2$, yet splits locally in $\\mathbb{F}_p[X]$ for every prime $p$.',
    },
  },
  '10/we-10.29': {
    toyExample: {
      title: 'Eliminating All Three Quadratic Conjugate Pairings of √2 + √3',
      setup: 'Pair $\\alpha = \\sqrt{2} + \\sqrt{3}$ with each of the three other roots of $X^4 - 10X^2 + 1$:',
      math: [
        '\\beta = \\sqrt{2} - \\sqrt{3} \\implies \\alpha + \\beta = 2\\sqrt{2} \\notin \\mathbb{Q}',
        '\\beta = -\\sqrt{2} + \\sqrt{3} \\implies \\alpha + \\beta = 2\\sqrt{3} \\notin \\mathbb{Q}; \\qquad \\beta = -\\sqrt{2} - \\sqrt{3} \\implies \\alpha\\beta = -5 - 2\\sqrt{6} \\notin \\mathbb{Q}',
      ],
      result: 'None of the three candidate quadratic factors $(X - \\alpha)(X - \\beta)$ lies in $\\mathbb{Q}[X]$, proving $X^4 - 10X^2 + 1$ is irreducible over $\\mathbb{Q}$.',
    },
    quickCheck: {
      question: 'Why did checking only the three sums and products of $\\sqrt{2} + \\sqrt{3}$ with its three conjugates suffice to rule out all quadratic factors of $X^4 - 10X^2 + 1$ in $\\mathbb{Q}[X]$?',
      options: [
        'Because any monic quadratic factor in $\\mathbb{Q}[X]$ either contains $\\sqrt{2} + \\sqrt{3}$ as a root (pairing it with one of the three remaining roots) or its complementary factor does',
        'Because $X^4 - 10X^2 + 1$ has only three complex roots',
        'Because every quadratic in $\\mathbb{Q}[X]$ has rational roots',
      ],
      answerIndex: 0,
      explanation: 'In any factorization $P = Q_1 Q_2$ into two monic quadratics in $\\mathbb{Q}[X]$, the root $\\sqrt{2} + \\sqrt{3}$ lies in one of the two factors, paired with exactly one of the other three roots.',
    },
  },
  '10/we-10.30': {
    toyExample: {
      title: 'Flanking Prime p = 17 for k = 1 via CRT on (2², 3²)',
      setup: 'For $k = 1$, choose primes $q_{-1} = 2 > 1$ and $q_{+1} = 3 > 1$ so $p - 1$ is divisible by $4$ and $p + 1$ by $9$:',
      math: [
        'x \\equiv 1 \\pmod{4},\\; x \\equiv -1 \\pmod{9} \\implies x \\equiv 17 \\pmod{36},\\; \\gcd(17, 36) = 1',
        'p = 17:\\; p - 1 = 16 = 2^4 \\;(2^2 \\mid 16), \\qquad p + 1 = 18 = 2 \\cdot 3^2 \\;(3^2 \\mid 18)',
      ],
      result: 'Choosing every $q_j > k$ guarantees $q_j \\nmid j$, making $\\gcd(a, M) = 1$ automatic so Dirichlet’s Theorem supplies infinitely many such primes $p$.',
    },
    quickCheck: {
      question: 'Why does the proof insist on picking the $2k$ distinct primes $q_j$ to satisfy $q_j > k$?',
      options: [
        'Because if $q_j \\mid j$ then $x \\equiv -j \\equiv 0 \\pmod{q_j}$ would force $q_j \\mid a$, ruining $\\gcd(a, M) = 1$ needed for Dirichlet’s Theorem',
        'Because CRT fails for small primes',
        'Because $p - k$ would be negative otherwise',
      ],
      answerIndex: 0,
      explanation: 'Since $1 \\le |j| \\le k$, choosing $q_j > k$ guarantees $q_j \\nmid j$, so $a \\equiv -j \\not\\equiv 0 \\pmod{q_j}$ for every $q_j$, certifying $\\gcd(a, M) = 1$.',
    },
  },
  '10/we-10.31': {
    toyExample: {
      title: 'Two Consecutive Composites Carrying Primes > 3 (k = 2, m = 1, B = 3)',
      setup: 'Pick $k m = 2$ primes $> 3$, namely $5$ and $7$, and solve $x + 1 \\equiv 0 \\pmod{5}$, $x + 2 \\equiv 0 \\pmod{7}$:',
      math: [
        'x \\equiv 19 \\pmod{35} \\implies x = 19 > \\max(5, 7)',
        '(x + 1,\\; x + 2) = (20, 21) = (4 \\cdot 5,\\; 3 \\cdot 7) \\quad (\\text{both composite with primes } 5, 7 > 3)',
      ],
      result: 'Lifting $x > \\max_i M_i$ prevents $x + i$ from equaling $M_i$ itself, guaranteeing compositeness even in the boundary case $m = 1$.',
    },
    quickCheck: {
      question: 'In WE 10.31, why must the positive CRT solution $x$ be lifted to satisfy $x > \\max_i M_i$ (especially when $m = 1$)?',
      options: [
        'Because when $m = 1$, each bucket $M_i = q_{i,1}$ is a single prime, so $x + i = M_i$ would leave $x + i$ prime instead of composite',
        'Because CRT only yields negative numbers',
        'Because $M_1, \\dots, M_k$ are not coprime for small $x$',
      ],
      answerIndex: 0,
      explanation: 'If $m = 1$, $M_i$ is prime, so $M_i \\mid (x + i)$ guarantees compositeness only once $x + i > M_i$, which holds for every $i$ as soon as $x > \\max_i M_i$.',
    },
  },
};
