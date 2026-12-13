import type { LearningAidEntry } from '../learningAids';

export const CH10_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 10: INTEGER POLYNOMIALS & IRREDUCIBILITY
  // =========================================================================
  '10/bridge-10.0': {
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
};
