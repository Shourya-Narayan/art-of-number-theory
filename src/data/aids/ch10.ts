import type { LearningAidEntry } from '../learningAids';

export const CH10_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 10: INTEGER POLYNOMIALS & IRREDUCIBILITY
  // =========================================================================
  '10/bridge-10.0': {
    whyItWorks:
      'Every integer polynomial $P(X) \\in \\mathbb{Z}[X]$ shares the rigid algebraic structure $X^k - Y^k = (X - Y)(X^{k-1} + \\dots + Y^{k-1})$ across every term. Summing over all monomials forces $(a - b)$ to divide $P(a) - P(b)$ simultaneously for every pair of integers $a \\neq b$.',
    toyExample: {
      title: 'Killing a Fake Integer Polynomial in Two Seconds',
      setup: 'Can ANY polynomial $P \\in \\mathbb{Z}[X]$ satisfy $P(2) = 5$ and $P(7) = 12$?',
      math: ['(7 - 2) = 5 \\mid (P(7) - P(2)) = 12 - 5 = 7 \\quad (5 \\nmid 7 \\implies \\text{IMPOSSIBLE!})'],
      result: 'No matter how high the degree, the Master Law rules out EVERY polynomial $P \\in \\mathbb{Z}[X]$ immediately!',
    },
    quickCheck: {
      question: 'If $P \\in \\mathbb{Z}[X]$ satisfies $P(1) = 3$, which value is IMPOSSIBLE for $P(5)$?',
      options: ['$7$', '$11$', '$10$'],
      answerIndex: 2,
      explanation: 'By the Master Law, $(5 - 1) = 4$ must divide $P(5) - 3$. Since $10 - 3 = 7$ is not divisible by $4$, $P(5) = 10$ is impossible!',
    },
  },
  '10/bridge-10.1': {
    whyItWorks:
      'Expanding $c(X - r_1)\\cdots(X - r_n)$ expresses every coefficient directly as a sign-alternating symmetric polynomial in the roots. Over $\\mathbb{Z}$, each root also pulls out a literal linear factor $(X - r_i)$ without leaving any fractional remainder.',
    toyExample: {
      title: 'Computing (1 + r₁)(1 + r₂)(1 + r₃) Without Finding Roots',
      setup: 'Let $r_1, r_2, r_3$ be the roots of $P(X) = X^3 - 2X^2 + 5X - 1 = (X - r_1)(X - r_2)(X - r_3)$:',
      math: ['P(-1) = (-1 - r_1)(-1 - r_2)(-1 - r_3) = -(1 + r_1)(1 + r_2)(1 + r_3) = -1 - 2 - 5 - 1 = -9'],
      result: 'Negating gives $(1 + r_1)(1 + r_2)(1 + r_3) = 9$ in two seconds, with zero cubic formula!',
    },
    quickCheck: {
      question: 'Suppose $P \\in \\mathbb{Z}[X]$ has $P(0) = 7$ and $P(1) = 13$. How many integer roots can $P$ have?',
      options: ['Zero', 'At most $1$', 'Depends on $\\deg P$'],
      answerIndex: 0,
      explanation: 'Both $P(0)$ and $P(1)$ are ODD, so for every integer $n$, $P(n) \\equiv P(n \\bmod 2) \\equiv 1 \\not\\equiv 0 \\pmod{2}$. Zero integer roots!',
    },
  },
  '10/thm-10.4': {
    whyItWorks:
      'Because $a - b$ divides $a^k - b^k$ for every nonnegative exponent $k$, linearity passes that divisibility through $P(a) - P(b) = \\sum c_k (a^k - b^k)$ with an integer quotient. In modular arithmetic, evaluating $P(X)$ commutes completely with reduction modulo $m$.',
    toyExample: {
      title: 'Pinning P(10) from Two Values',
      setup: 'Suppose $P \\in \\mathbb{Z}[X]$ has $P(1) = 4$ and $P(4) = 13$:',
      math: ['9 \\mid (P(10) - 4) \\;\\land\\; 6 \\mid (P(10) - 13) \\implies P(10) \\equiv 13 \\pmod{\\operatorname{lcm}(9, 6) = 18}'],
      result: 'Two evaluations lock $P(10)$ modulo $18$ without knowing a single coefficient of $P$!',
    },
    quickCheck: {
      question: 'For $P \\in \\mathbb{Z}[X]$, if $P(a) = b$ and $P(b) = c$ with $a, b, c$ distinct integers, which divisibility MUST hold?',
      options: [
        '$(a - b) \\mid (b - c)$',
        '$(a - c) \\mid (b - c)$',
        '$a \\mid c$',
      ],
      answerIndex: 0,
      explanation: 'Plug $(a, b)$ straight into $(a - b) \\mid (P(a) - P(b)) = b - c$!',
    },
  },
  '10/thm-10.11': {
    whyItWorks:
      'The product of $k$ consecutive integers is ALWAYS divisible by $k!$, so $\\binom{X}{k}$ takes integer values at every integer while having denominator $k!$, forming the exact $\\mathbb{Z}$-basis of all integer-valued polynomials!',
    toyExample: {
      title: 'Expanding X(X + 1)/2 in the Binomial Basis',
      setup: 'Notice $P(X) = \\frac{1}{2}X^2 + \\frac{1}{2}X \\notin \\mathbb{Z}[X]$ yet $P(n) \\in \\mathbb{Z}$ for all $n$:',
      math: ['\\frac{X(X + 1)}{2} = \\binom{X}{2} + \\binom{X}{1} \\quad (\\text{pure integer combination of } \\binom{X}{k}!)'],
      result: 'Every integer-valued polynomial is just an integer linear combination of $\\binom{X}{0}, \\binom{X}{1}, \\dots, \\binom{X}{d}$!',
    },
    quickCheck: {
      question: 'If a degree-$3$ polynomial $P \\in \\mathbb{Q}[X]$ satisfies $P(n) \\in \\mathbb{Z}$ for all integers $n$, which multiple MUST lie in $\\mathbb{Z}[X]$?',
      options: ['$P(X)$ itself', '$3 P(X)$', '$3!\\, P(X) = 6 P(X)$'],
      answerIndex: 2,
      explanation: 'By Pólya’s Theorem, $P(X) = \\sum_{k=0}^3 c_k \\binom{X}{k}$ with $c_k \\in \\mathbb{Z}$. Multiplying by $3! = 6$ clears every binomial denominator!',
    },
  },
  '10/thm-10.15': {
    whyItWorks:
      'Reducing a hypothetical nontrivial factorization $P = AB$ modulo $p$ turns $P(X) \\equiv a_n X^n \\pmod{p}$, forcing BOTH $A$ and $B$ to have constant terms divisible by $p$, which makes $p^2 \\mid a_0$; contradicting $p^2 \\nmid a_0$!',
    toyExample: {
      title: 'Instant Irreducibility of X⁴ + 6X² + 15X + 3',
      setup: 'Test Eisenstein at prime $p = 3$:',
      math: ['3 \\nmid 1 \\;(\\text{leading}), \\qquad 3 \\mid 0, 6, 15, 3 \\;(\\text{all lower}), \\qquad 3^2 = 9 \\nmid 3 \\;(\\text{constant})'],
      result: 'All three Eisenstein checks pass for $p = 3$, proving irreducibility over $\\mathbb{Q}$ in three seconds!',
    },
    quickCheck: {
      question: 'Why does Eisenstein at $p = 2$ FAIL on $X^3 + 2X + 4$?',
      options: [
        'Because $2$ divides the leading coefficient',
        'Because $2^2 = 4$ divides the constant term $4$',
        'Because the $X^2$ coefficient is $0$',
      ],
      answerIndex: 1,
      explanation: 'Eisenstein strictly requires $p^2 \\nmid a_0$. (And $0$ IS divisible by $p$, so missing terms never hurt Eisenstein!)',
    },
  },
  '10/def-10.1': {
    whyItWorks:
      'Specifying the coefficient ring $R$ determines which operations are legal without leaving the ring. Making a polynomial monic gives leading coefficient $1$, so you can always match and cancel the highest power of a dividend using elements already inside $R$.',
    toyExample: {
      title: 'Monic vs. non-monic in Z[X]',
      setup: 'Compare $P(X) = X^3 - 5X + 2$ against $Q(X) = 2X^3 + X - 1$ over $\\mathbb{Z}[X]$:',
      math: [
        'P(X) = 1 \\cdot X^3 - 5X + 2 \\quad (\\deg P = 3,\\; a_3 = 1 \\implies \\text{monic})',
        'Q(X) = 2 \\cdot X^3 + X - 1 \\quad (a_3 = 2 \\neq 1 \\implies \\text{not monic})',
      ],
      result: 'A monic divisor lets you clear leading terms over $\\mathbb{Z}[X]$ without introducing fractions!',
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
      explanation: 'Always sort by highest power of $X$: the $X^5$ term has coefficient $-1$, which is not $+1$, so $P$ is not monic.',
    },
  },
  '10/thm-10.2': {
    whyItWorks:
      'Long division strips the highest-degree discrepancy $a_n B(X) X^{n-m}$ one step at a time using either field inverses in $F$ or the trivial unit inverse $1^{-1} = 1$ when $B$ is monic in $\\mathbb{Z}[X]$. Each step strictly drops the remainder degree until $\\deg R < \\deg B$, forcing uniqueness.',
    toyExample: {
      title: 'Monic integer polynomial division',
      setup: 'Divide $A(X) = X^3 + 2X + 5$ by the monic divisor $B(X) = X^2 - 1$ inside $\\mathbb{Z}[X]$:',
      math: [
        '(X^3 + 2X + 5) - X(X^2 - 1) = 3X + 5',
        'A(X) = X(X^2 - 1) + (3X + 5), \\qquad \\deg(3X + 5) = 1 < 2',
      ],
      result: 'Both quotient $X$ and remainder $3X + 5$ stay cleanly in $\\mathbb{Z}[X]$ because $b_2 = 1$!',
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
      explanation: 'Over $\\mathbb{Z}$, dividing by the leading coefficient $b_m$ stays in $\\mathbb{Z}$ without restrictions precisely when $b_m = \\pm 1$.',
    },
  },
  '10/thm-10.3': {
    whyItWorks:
      'Since $X - r$ is monic of degree $1$, dividing $P(X)$ by $X - r$ leaves a constant remainder $R$, and substituting $X = r$ kills $Q(r)(r - r)$ to expose $R = P(r)$. Over an integral domain, distinct roots peel off independent linear factors without lowering the multiplicity of remaining roots.',
    toyExample: {
      title: 'Remainder at X = 2',
      setup: 'Evaluate the remainder of $P(X) = X^4 - 3X^2 + 5X - 1$ modulo $X - 2$ without long division:',
      math: [
        'R = P(2) = 16 - 12 + 10 - 1 = 13',
        '(n - 2) \\mid (P(n) - 13) \\quad \\text{for every integer } n \\neq 2',
      ],
      result: 'The Remainder Theorem links $(X - r)$ division directly to evaluation at $X = r$!',
    },
    quickCheck: {
      question: 'A nonzero polynomial $P(X) \\in \\mathbb{Q}[X]$ of degree $4$ vanishes at $0, 1, 2, 3, 4$. What must $P(X)$ be?',
      options: [
        'A constant nonzero polynomial',
        'Identically zero, contradicting nonzero degree $4$',
        'Divisible by $X^5 + 1$',
        'Only possible if $P$ has non-integer coefficients',
      ],
      answerIndex: 1,
      explanation: 'Over an integral domain such as $\\mathbb{Q}$ or $\\mathbb{Z}$, a nonzero polynomial of degree $d$ has at most $d$ roots.',
    },
  },
  '10/thm-10.5': {
    whyItWorks:
      'Writing $a_{i+1} - a_i = P(a_i) - P(a_{i-1})$ locks consecutive step gaps into a cyclic divisibility chain, forcing all step sizes $|a_{i+1} - a_i|$ to be equal! Since nonzero equal-magnitude steps that close up back to $a_1$ must alternate signs $+d, -d, \\dots$, any cycle of length $\\ge 3$ repeats a value immediately.',
    toyExample: {
      title: 'Length-2 vs. impossible length-3 cycle',
      setup: 'Compare $P(X) = 3 - X$ on $(1, 2)$ against a hypothetical $3$-cycle of distinct integers:',
      math: [
        'P(1) = 2,\\; P(2) = 1 \\implies \\Delta_1 = +1,\\; \\Delta_2 = -1 \\implies |\\Delta_1| = |\\Delta_2| = 1',
        'k = 3:\\; \\varepsilon_1 d + \\varepsilon_2 d + \\varepsilon_3 d = 0 \\; (\\varepsilon_i \\in \\{\\pm 1\\}) \\implies \\text{sign flip } (+d, -d) \\implies a_3 = a_1',
      ],
      result: 'Every cycle of distinct integers in $\\mathbb{Z}[X]$ has length at most $2$!',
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
      explanation: 'Circular divisibility $|a_2-a_1| \\mid |a_3-a_2| \\mid \\dots \\mid |a_1-a_k| \\mid |a_2-a_1|$ squeezes all nonzero step magnitudes to equality.',
    },
  },
  '10/thm-10.6': {
    whyItWorks:
      'Multiplying $P(u/v) = 0$ by $v^n$ clears denominators into $a_n u^n + v(\\text{integer}) = 0$, isolating $v \\mid a_n u^n$ and $u \\mid a_0 v^n$. Since $\\gcd(u, v) = 1$, Euclid forces $u \\mid a_0$ and $v \\mid a_n$, plus shifted divisibility $(u - kv) \\mid P(k)$ at every integer $k$.',
    toyExample: {
      title: 'Prune candidates using P(1) and P(-1)',
      setup: 'Screen candidates for $P(X) = 2X^3 - X^2 + 3X + 6$ using Integer-Step Divisibility:',
      math: [
        'u \\mid 6,\\; v \\mid 2,\\; \\gcd(u, v) = 1 \\implies r \\in \\{\\pm 1, \\pm 2, \\pm 3, \\pm 6, \\pm \\tfrac{1}{2}, \\pm \\tfrac{3}{2}\\}',
        'P(-1) = -2 - 1 - 3 + 6 = 0 \\implies r = -1 \\text{ works immediately!}',
      ],
      result: 'Combined with $(u - kv) \\mid P(k)$ at $k = \\pm 1$, invalid rational root candidates vanish rapidly!',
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
      explanation: 'For a monic polynomial, $a_n = 1$, so $v \\mid 1$ forces the reduced denominator $v = 1$, making $r = u$ an integer.',
    },
  },
  '10/thm-10.7': {
    whyItWorks:
      'Because $\\mathbb{F}_p$ is a field ($p$ prime), zero divisors do not exist, so polynomial division by $(X - r)$ lowers the degree by $1$ per distinct root without altering the leading term. Over a composite modulus like $\\mathbb{Z}/8\\mathbb{Z}$, $X^2 - 1$ has $4$ roots ($1, 3, 5, 7$) because zero divisors break domain uniqueness.',
    toyExample: {
      title: 'Prime vs. composite root count',
      setup: 'Compare the solutions of $X^2 - 1 \\equiv 0$ modulo $7$ vs. modulo $8$:',
      math: [
        '\\bmod 7:\\; (X - 1)(X + 1) \\equiv 0 \\implies X \\equiv 1, 6 \\pmod{7} \\quad (2 \\text{ roots} \\le \\deg 2)',
        '\\bmod 8:\\; X^2 \\equiv 1 \\implies X \\equiv 1, 3, 5, 7 \\pmod{8} \\quad (4 \\text{ roots}!)',
      ],
      result: 'Primality of $p$ makes $\\mathbb{F}_p[X]$ an integral domain, capping roots by the degree!',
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
      explanation: 'For example, $pX + 1 \\equiv 1 \\pmod p$ has degree $0$, while $pX \\equiv 0 \\pmod p$ has all $p$ elements as roots because the degree-$1$ coefficient vanished.',
    },
  },
  '10/thm-10.8': {
    whyItWorks:
      'By Fermat’s Little Theorem, every element of $\\mathbb{F}_p$ satisfies $X^p - X \\equiv 0$, so $X^p - X$ shares all $p$ roots with $\\prod_{a=0}^{p-1}(X - a)$ and has the same degree and leading coefficient $1$. Over a finite field, two polynomials that agree as functions only differ by a multiple of $X^p - X$, forcing exact coefficient equality whenever degrees are $< p$.',
    toyExample: {
      title: 'Compare coefficients in X^3 - X mod 3',
      setup: 'Expand $\\prod_{a=0}^{2}(X - a)$ modulo $3$ to recover Wilson’s Theorem:',
      math: [
        'X(X - 1)(X - 2) = X^3 - 3X^2 + 2X \\equiv X^3 - X \\pmod{3}',
        '\\text{Constant term of } (X - 1)(X - 2):\\; (-1)(-2) = 2! \\equiv -1 \\pmod{3}',
      ],
      result: 'Coefficient matching inside $X^{p-1} - 1$ modulo $p$ yields Wilson’s Theorem and symmetric prime sums!',
    },
    quickCheck: {
      question: 'Suppose $A(X), B(X) \\in \\mathbb{F}_7[X]$ have $\\deg A, \\deg B \\le 5$ and $A(x) \\equiv B(x) \\pmod{7}$ for all $x \\in \\mathbb{F}_7$. What follows?',
      options: [
        'Only $A(0) \\equiv B(0) \\pmod 7$',
        '$A(X)$ and $B(X)$ have identical coefficients modulo $7$',
        '$A(X) - B(X) = X^7 - X$',
        'Their degrees must differ by $1$',
      ],
      answerIndex: 1,
      explanation: 'Since $\\deg(A - B) \\le 5 < 7$ and $A - B$ has $7$ roots in the field $\\mathbb{F}_7$, Lagrange forces $A - B \\equiv 0$ coefficient by coefficient.',
    },
  },
  '10/def-10.9': {
    whyItWorks:
      'Binomial polynomials $\\binom{X}{k} = \\frac{X(X-1)\\cdots(X-k+1)}{k!}$ always output integers on $\\mathbb{Z}$ despite having rational denominators, because any product of $k$ consecutive integers is divisible by $k!$. Moreover, $\\Delta \\binom{X}{k} = \\binom{X}{k-1}$ mirrors integration on the discrete lattice.',
    toyExample: {
      title: 'An integer-valued non-integer polynomial',
      setup: 'Evaluate $P(X) = \\frac{X^2 + X}{2} = \\binom{X+1}{2}$ at integers and take $\\Delta P(X)$:',
      math: [
        'P(1) = 1,\\; P(2) = 3,\\; P(3) = 6,\\; P(4) = 10 \\in \\mathbb{Z} \\quad (\\text{even though } \\tfrac{1}{2} \\notin \\mathbb{Z})',
        '\\Delta P(X) = P(X + 1) - P(X) = X + 1',
      ],
      result: 'Every forward difference $\\Delta$ lowers degree by $1$ while preserving integrality on $\\mathbb{Z}$!',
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
      explanation: 'Expanding $P(X) = \\sum_{k=0}^d c_k \\binom{X}{k}$ gives integers $c_k = \\Delta^k P(0)$, and clearing denominators by $d!$ puts the whole sum into $\\mathbb{Z}[X]$.',
    },
  },
  '10/thm-10.10': {
    whyItWorks:
      'Each Lagrange basis polynomial $L_i(X) = \\prod_{j \\neq i} \\frac{X - x_j}{x_i - x_j}$ acts like an indicator Kronecker delta on the nodes: $L_i(x_i) = 1$ and $L_i(x_j) = 0$ for $j \\neq i$. Forming the weighted sum $\\sum y_i L_i(X)$ hits every target value without affecting any other node, and degree $< d + 1$ locks uniqueness.',
    toyExample: {
      title: 'Interpolate a quadratic in two lines',
      setup: 'Reconstruct the unique degree-$\\le 2$ polynomial with $P(0)=1,\\; P(1)=3,\\; P(2)=9$:',
      math: [
        'P(X) = 1 \\cdot \\frac{(X-1)(X-2)}{2} + 3 \\cdot \\frac{X(X-2)}{-1} + 9 \\cdot \\frac{X(X-1)}{2}',
        'P(X) = 2X^2 + 1 \\qquad (P(0)=1,\\; P(1)=3,\\; P(2)=9)',
      ],
      result: 'At most one polynomial of degree $\\le d$ passes through any $d + 1$ given points!',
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
      explanation: 'Any difference $P - Q$ of degree $\\le d$ vanishing at $d + 1$ points in $F$ must be the zero polynomial.',
    },
  },
  '10/thm-10.12': {
    whyItWorks:
      'By substituting $X = a_0 k t$ where $a_0 = P(0) \\neq 0$, dividing out $a_0$ leaves $Q(t) = 1 + t \\cdot (\\text{integer divisible by } k)$. Choosing $t$ large forces $|Q(t)| > 1$, so $Q(t)$ must have a prime factor $p$, yet $Q(t) \\equiv 1 \\pmod{k}$ guarantees $p \\nmid k$, creating brand-new primes outside any finite set $S$ (setting $k = \\prod_{q \\in S} q$).',
    toyExample: {
      title: 'Force a prime outside S = {2, 3, 5}',
      setup: 'Apply Schur’s trick to $P(X) = X^2 + 6$ with $k = 2 \\cdot 3 \\cdot 5 = 30$:',
      math: [
        'P(6 \\cdot 30 \\cdot t) = P(180t) = 6(5400t^2 + 1)',
        't = 1:\\; 5401 \\equiv 1 \\pmod{30},\\qquad 5401 = 11 \\cdot 491',
      ],
      result: 'Both $11$ and $491$ divide values of $P$ while avoiding every prime in $\\{2, 3, 5\\}$!',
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
      explanation: 'If $P(X) = 6$, its values only have prime divisors $\\{2, 3\\}$. Non-constancy is needed so $|Q(t)| \\to \\infty$ with $t$.',
    },
  },
  '10/def-10.13': {
    whyItWorks:
      'Pulling out the content $c(P) = \\gcd(|a_0|, \\dots, |a_n|)$ factors out the global integer scaling factor and leaves a primitive polynomial whose coefficients are globally coprime. Tracking content separates arithmetic divisibility (numbers) cleanly from algebraic reducibility (degrees $\\ge 1$).',
    toyExample: {
      title: 'Extract content from 6X^2 - 12X + 18',
      setup: 'Factor out the content of $P(X) = 6X^2 - 12X + 18$:',
      math: [
        'c(P) = \\gcd(6, 12, 18) = 6 \\implies P(X) = 6(X^2 - 2X + 3)',
        '\\gcd(1, 2, 3) = 1 \\implies P^*(X) = X^2 - 2X + 3 \\text{ is primitive}',
      ],
      result: '$P$ is irreducible in $\\mathbb{Q}[X]$ (unit $6$), yet reducible in $\\mathbb{Z}[X]$ because $6 \\neq \\pm 1$!',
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
      explanation: 'The only units in $\\mathbb{Z}$ are $\\pm 1$, whereas every nonzero rational number $6$ has inverse $1/6$ in $\\mathbb{Q}$.',
    },
  },
  '10/lem-10.14': {
    whyItWorks:
      'If two primitive polynomials $A, B \\in \\mathbb{Z}[X]$ had a prime $p$ dividing every coefficient of $AB$, reducing modulo $p$ would give $\\overline{A} \\cdot \\overline{B} = 0$ in the integral domain $\\mathbb{F}_p[X]$ while both $\\overline{A}$ and $\\overline{B}$ are nonzero: an instant contradiction! Canceling common denominators then converts any $\\mathbb{Q}[X]$ factorization cleanly into $\\mathbb{Z}[X]$.',
    toyExample: {
      title: 'Why mod p kills reducible products of primitives',
      setup: 'Multiply primitive factors $A(X) = 2X + 1$ and $B(X) = X + 2$ and test mod $2$:',
      math: [
        '(2X + 1)(X + 2) = 2X^2 + 5X + 2',
        '(2X + 1) \\equiv 1,\\; (X + 2) \\equiv X \\pmod{2} \\implies A \\cdot B \\equiv X \\not\\equiv 0 \\pmod{2}',
      ],
      result: 'No prime can divide every coefficient of a product of two primitive polynomials!',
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
      explanation: 'Because $c(A^* B^*) = 1$, rational scaling denominators cancel cleanly against $c(P) \\in \\mathbb{Z}$, keeping all coefficients integers.',
    },
  },
  '10/thm-10.16': {
    whyItWorks:
      'Substituting $X = T + 1$ shifts the troublesome constant term $1$ into $(T+1)^p - 1 = T^p + \\binom{p}{1}T^{p-1} + \\dots + pT$. Dividing by $(X - 1) = T$ exposes a monic polynomial $T^{p-1} + p(\\dots) + p$ whose coefficients are ALL divisible by $p$ except leading $1$, and whose constant term $\\binom{p}{1} = p$ is NOT divisible by $p^2$: textbook Eisenstein!',
    toyExample: {
      title: 'Test the shift X = T + 1 for p = 5',
      setup: 'Shift $\\Phi_5(X) = X^4 + X^3 + X^2 + X + 1$ by setting $X = T + 1$:',
      math: [
        '(T + 1)^5 - 1 = T^5 + 5T^4 + 10T^3 + 10T^2 + 5T',
        '\\Phi_5(T + 1) = \\frac{(T + 1)^5 - 1}{T} = T^4 + 5T^3 + 10T^2 + 10T + 5',
      ],
      result: 'Now $5$ divides $5, 10, 10, 5$ while $5 \\nmid 1$ and $5^2 \\nmid 5$, proving $\\Phi_5$ irreducible by Eisenstein!',
    },
    quickCheck: {
      question: 'Why do we substitute $X = T + 1$ before applying Eisenstein to $\\Phi_p(X) = X^{p-1} + \\dots + X + 1$?',
      options: [
        'To double the degree of $\\Phi_p$',
        'Because shifting turns all $1$ coefficients into binomial coefficients $\\binom{p}{k}$ divisible by $p$, with constant term $p$',
        'Because $X = 1$ is a root of $\\Phi_p$',
        'Only to make the polynomial even',
      ],
      answerIndex: 1,
      explanation: 'Evaluating $\\Phi_p$ directly shows coefficients all equal to $1$, which no prime divides; shifting by $1$ creates prime divisibility $p \\mid \\binom{p}{k}$ everywhere below $T^{p-1}$.',
    },
  },
  '10/def-10.17': {
    whyItWorks:
      'Every algebraic number lies in a finite-degree extension $\\mathbb{Q}[\\alpha]$, so collecting monic polynomials vanishing at $\\alpha$ lets us pick the unique generator of smallest degree. Insisting on monic $\\mathbb{Z}[X]$ for algebraic integers mirrors ordinary integers inside rationals.',
    toyExample: {
      title: 'Find the minimal polynomial of sqrt(2) + 1',
      setup: 'Let $\\alpha = \\sqrt{2} + 1$ and eliminate the square root:',
      math: [
        '\\alpha - 1 = \\sqrt{2} \\implies (\\alpha - 1)^2 = 2 \\implies \\alpha^2 - 2\\alpha - 1 = 0',
        'm_\\alpha(X) = X^2 - 2X - 1 \\in \\mathbb{Z}[X] \\text{ (monic and irreducible!)}',
      ],
      result: 'Because $m_\\alpha$ is monic with integer coefficients, $\\sqrt{2} + 1$ is an algebraic integer!',
    },
    quickCheck: {
      question: 'Which number is algebraic over $\\mathbb{Q}$ ($\\in \\overline{\\mathbb{Q}}$) but NOT an algebraic integer ($\\notin \\overline{\\mathbb{Z}}$)?',
      options: [
        '$\\sqrt{5}$',
        '$\\frac{1 + \\sqrt{5}}{2}$ (root of $X^2 - X - 1$)',
        '$\\frac{1}{2}$ (root of $2X - 1$)',
        '$i$ (root of $X^2 + 1$)',
      ],
      answerIndex: 2,
      explanation: 'Any rational $r \\in \\overline{\\mathbb{Z}} \\cap \\mathbb{Q}$ must be an ordinary integer, so $1/2$ is algebraic ($2X - 1 = 0$) yet fails the monic $\\mathbb{Z}[X]$ test.',
    },
  },
  '10/thm-10.18': {
    whyItWorks:
      'Division with remainder $P(X) = Q(X)m_\\alpha(X) + R(X)$ evaluated at $\\alpha$ forces $R(\\alpha) = 0$; by minimality of $\\deg m_\\alpha$, the remainder $R$ must vanish identically! Irreducibility follows identically because if $m_\\alpha = AB$ dropped degree, $\\alpha$ would root either $A$ or $B$, contradicting minimality.',
    toyExample: {
      title: 'Kill high powers with the minimal polynomial',
      setup: 'Use $m_\\phi(X) = X^2 - X - 1$ for $\\phi = \\frac{1 + \\sqrt{5}}{2}$ to factor $P(X) = X^4 - 3X^2 + 1$:',
      math: [
        'P(\\phi) = (\\phi^2)^2 - 3\\phi^2 + 1 = (\\phi + 1)^2 - 3(\\phi + 1) + 1 = 0',
        'X^4 - 3X^2 + 1 = (X^2 + X - 1)(X^2 - X - 1)',
      ],
      result: 'Any polynomial in $\\mathbb{Q}[X]$ vanishing at $\\alpha$ is automatically a multiple of $m_\\alpha(X)$!',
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
      explanation: 'Because $m_\\alpha$ has minimal positive degree among all polynomials vanishing at $\\alpha$, dividing $P$ by $m_\\alpha$ forces remainder $R = 0$.',
    },
  },
  '10/thm-10.19': {
    whyItWorks:
      'Gauss’s Lemma pulls any integer monic polynomial vanishing at $\\alpha$ back so that the minimal polynomial $m_\\alpha(X)$ itself has integer coefficients. Matrix multiplication on finitely generated $\\mathbb{Z}$-modules generated by monomials turns any sum or product of algebraic integers into an eigenvalue of a companion integer matrix, hence a root of a monic $\\mathbb{Z}[X]$ polynomial.',
    toyExample: {
      title: 'Why golden ratio sums stay algebraic integers',
      setup: 'Test $\\alpha = \\frac{1+\\sqrt{5}}{2}$ and $\\beta = \\sqrt{2}$ inside $\\overline{\\mathbb{Z}}$:',
      math: [
        'm_\\alpha(X) = X^2 - X - 1 \\in \\mathbb{Z}[X], \\qquad m_\\beta(X) = X^2 - 2 \\in \\mathbb{Z}[X]',
        '\\alpha + \\beta \\in \\overline{\\mathbb{Z}} \\quad (\\text{ring closure!}) \\qquad \\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}',
      ],
      result: 'Algebraic integers form a subring of $\\mathbb{C}$ whose only rational members are ordinary integers $\\mathbb{Z}$!',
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
      explanation: 'By the Rational Root Theorem with leading coefficient $1$, any rational root has reduced denominator dividing $1$, so $r \\in \\mathbb{Z}$.',
    },
  },
  '10/lem-10.20': {
    whyItWorks:
      'Running the Euclidean algorithm directly on the exponents mimics $X^a - 1 = (X^b - 1)(\\dots) + X^{a-qb}(X^{r} - 1) + (X^r - 1)$, mirroring $a = qb + r$ step for step! Every Euclidean remainder drop in the integer exponents induces an exact polynomial remainder step with coefficients solely $\\pm 1$ in $\\mathbb{Z}[X]$.',
    toyExample: {
      title: 'Verify Bezout for X^6 - 1 and X^4 - 1',
      setup: 'Compute $\\gcd(X^6 - 1, X^4 - 1)$ directly by exponent reduction:',
      math: [
        '\\gcd(6, 4) = 2 \\implies (1)(X^6 - 1) + (-X^2)(X^4 - 1) = X^2 - 1',
        '\\gcd_{\\mathbb{Q}[X]}(X^6 - 1, X^4 - 1) = X^{\\gcd(6, 4)} - 1',
      ],
      result: 'The polynomial GCD of $X^a - 1$ and $X^b - 1$ simply takes $\\gcd(a, b)$ in the exponent!',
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
      'Unlike simple $n! + 2, \\dots, n! + n$ blocks which only force compositeness, picking $n$ distinct primes $p_1, \\dots, p_n$ lets CRT glue a single modulus block $x \\equiv -j \\pmod{p_j^k}$ simultaneously for every $j = 1, \\dots, n$. Because the moduli $p_1^k, \\dots, p_n^k$ are pairwise coprime, Chinese Remainder guarantees infinitely many positive solutions $x$.',
    toyExample: {
      title: 'Build 3 consecutive integers divisible by prime squares',
      setup: 'Solve the CRT block for $(n, k) = (3, 2)$ using primes $2, 3, 5$:',
      math: [
        'x \\equiv -1 \\pmod{4}, \\qquad x \\equiv -2 \\pmod{9}, \\qquad x \\equiv -3 \\pmod{25}',
        'x \\equiv 547 \\pmod{900} \\implies 548 = 4\\cdot 137,\\; 549 = 9\\cdot 61,\\; 550 = 25\\cdot 22',
      ],
      result: 'CRT produces infinitely many runs of $n$ consecutive integers each divisible by a prime $k$-th power!',
    },
    quickCheck: {
      question: 'Why does Theorem 10.22 choose $n$ distinct primes $p_1, \\dots, p_n$ and impose $x \\equiv -j \\pmod{p_j^k}$?',
      options: [
        'So the moduli $p_1^k, \\dots, p_n^k$ are pairwise coprime, guaranteeing a CRT solution',
        'So $p_1 + \\dots + p_n$ is prime',
        'Because $n!$ would be too small',
        'Because powers of a single prime work simultaneously for $x+1$ and $x+2$',
      ],
      answerIndex: 0,
      explanation: 'Chinese Remainder Theorem requires pairwise coprime moduli; $p_1^k, \\dots, p_n^k$ have no common prime factors.',
    },
  },
};
