import type { LearningAidEntry } from '../learningAids';

export const CH08_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 8: p-ADIC VALUATIONS, LEGENDRE & LTE
  // =========================================================================
  '8/bridge-8.0': {
    toyExample: {
      title: 'Applying LTE to v₃(7¹⁸ − 1)',
      setup: 'Verify the three hypotheses: $3$ is odd, $3 \\mid (7 - 1) = 6$, and $3 \\nmid 7, 1$:',
      math: ['v_3(7^{18} - 1^{18}) = v_3(7 - 1) + v_3(18) = v_3(6) + v_3(18) = 1 + 2 = 3'],
      result: 'Without computing the $16$-digit integer $7^{18} - 1$, LTE establishes $3^3 = 27 \\mid (7^{18} - 1)$ and $3^4 = 81 \\nmid (7^{18} - 1)$.',
    },
    quickCheck: {
      question: 'Can you apply odd-prime LTE to $v_3(5^9 - 2^9)$?',
      options: [
        'Yes: $v_3(5 - 2) + v_3(9) = 1 + 2 = 3$',
        'No, because $5$ and $2$ are both primes',
        'No, because $9$ is odd',
      ],
      answerIndex: 0,
      explanation: 'All three conditions hold: $3$ is odd, $3 \\mid (5 - 2) = 3$, and $3 \\nmid 5, 2$. Therefore $v_3(5^9 - 2^9) = 1 + 2 = 3$.',
    },
  },
  '8/bridge-8.1': {
    toyExample: {
      title: 'Two Side-by-Side Checks: Base-3 Carries in C(11, 5) & the p = 2 LTE Jump',
      setup: 'Add $5 = (12)_3$ and $6 = (20)_3$ in base $3$, and compare $v_2(3^2 - 1^2)$ with odd-prime LTE:',
      math: [
        '(12)_3 + (20)_3 = (102)_3 \\implies 1 \\text{ carry} \\implies v_3\\!\\binom{11}{5} = \\frac{(1+2)+(2+0)-(1+0+2)}{3 - 1} = 1',
        'v_2(3^2 - 1^2) = v_2(3 - 1) + v_2(3 + 1) + v_2(2) - 1 = 1 + 2 + 1 - 1 = 3 \\neq 1 + 1',
      ],
      result: 'Direct check: $\\binom{11}{5} = 462 = 3 \\cdot 154$ ($v_3 = 1$) and $3^2 - 1^2 = 8 = 2^3$ ($v_2 = 3$).',
    },
    quickCheck: {
      question: 'Why does naive odd-prime LTE $v_p(x^p - y^p) = v_p(x - y) + 1$ break at $p = 2$ when $x = 3, y = 1$?',
      options: [
        'Because $2$ does not divide $3 - 1$',
        'Because $\\frac{x^2 - y^2}{x - y} = x + y = 4$ has $v_2(x + y) = 2 > 1$ when $x \\equiv -y \\pmod{4}$',
        'Because $3$ and $1$ are not coprime',
      ],
      answerIndex: 1,
      explanation: 'At $p = 2$, $4 \\nmid (3 - 1)$ forces $4 \\mid (3 + 1)$, so $(3^2 - 1^2)/(3 - 1) = 4$ contributes $+2$ instead of $+1$, giving $v_2(8) = 3$.',
    },
  },
  '8/def-8.1': {
    whyItWorks:
      'Isolating one prime $p$ at a time removes all other prime factors from view: divisibility $a \\mid b$ becomes $v_p(a) \\le v_p(b)$ for every prime $p$, and multiplication becomes addition.',
    toyExample: {
      title: 'Evaluating v₂ and v₃ on a Fraction',
      setup: 'Compute $v_2(40/12)$ and $v_3(40/12)$:',
      math: ['v_2\\!\\left(\\frac{40}{12}\\right) = v_2(40) - v_2(12) = 3 - 2 = 1, \\qquad v_3\\!\\left(\\frac{40}{12}\\right) = 0 - 1 = -1'],
      result: 'Because $v_3(40/12) = -1 < 0$, the fraction $40/12 = 10/3$ is not an integer.',
    },
    quickCheck: {
      question: 'Which rational number belongs to the local ring $\\mathbb{Z}_{(3)} = \\{r \\in \\mathbb{Q} : v_3(r) \\ge 0\\}$?',
      options: ['$\\frac{5}{6}$', '$\\frac{15}{14}$', '$\\frac{7}{9}$'],
      answerIndex: 1,
      explanation: 'We have $v_3(15/14) = 1 - 0 = 1 \\ge 0$ (no factor of $3$ in the reduced denominator), whereas $v_3(5/6) = -1 < 0$ and $v_3(7/9) = -2 < 0$.',
    },
  },
  '8/thm-8.3': {
    whyItWorks:
      'In $p$-adic geometry, integers with larger valuation are closer to $0$, so the ultrametric law says adding a much smaller $p$-adic perturbation cannot alter the size of the dominant term.\n\nCancellation can raise the valuation only when the two summands match in valuation and their leading $p$-free digits sum to a multiple of $p$.',
    toyExample: {
      title: 'Why 1 + 1/2 + 1/3 + 1/4 Is Not an Integer',
      setup: 'Inspect the $2$-adic valuation of each term:',
      math: ['v_2(1) = 0, \\quad v_2(1/2) = -1, \\quad v_2(1/3) = 0, \\quad v_2(1/4) = -2 \\;(\\text{unique min})'],
      result: 'Because $1/4$ is the unique term with $v_2 = -2$, the sum has $v_2 = -2 < 0$ and cannot be an integer.',
    },
    quickCheck: {
      question: 'We have $v_3(1) = 0$ and $v_3(2) = 0$. How does $v_3(1 + 2)$ compare to $\\min(v_3(1), v_3(2))$?',
      options: [
        'It must equal $\\min(0, 0) = 0$ because the Ultrametric Inequality is always an equality',
        'It strictly exceeds the minimum: $v_3(1 + 2) = v_3(3) = 1 > 0$, because equal valuations allow mod-$3$ cancellation',
        'It becomes undefined because $3$ divides $1 + 2$',
      ],
      answerIndex: 1,
      explanation: 'Guaranteed equality $v_p(a + b) = \\min(v_p(a), v_p(b))$ holds only when $v_p(a) \\neq v_p(b)$. Equal valuations ($v_3(1) = v_3(2) = 0$) allow the $3$-free parts to sum to a multiple of $3$, pushing $v_3(1 + 2) = 1 > 0$.',
    },
  },
  '8/lem-8.4': {
    whyItWorks:
      'Factor out the strictly smallest prime power $p^{v_p(a_{i_0})}$ from all $m$ terms: the unique minimal term leaves a residue coprime to $p$, while every other term is divisible by $p$, ruling out cancellation modulo $p$.',
    toyExample: {
      title: 'Odd Harmonic Sum 1 + 1/3 + 1/5 + 1/7 + 1/9 at p = 3',
      setup: 'Compute the $3$-adic valuation of each term in $O_5 = 1 + \\frac{1}{3} + \\frac{1}{5} + \\frac{1}{7} + \\frac{1}{9}$:',
      math: ['v_3(1) = 0,\\; v_3(1/3) = -1,\\; v_3(1/5) = 0,\\; v_3(1/7) = 0,\\; v_3(1/9) = -2 \\;(\\text{unique min})'],
      result: 'Because $1/9$ uniquely attains the minimum $v_3 = -2$, we have $v_3(O_5) = -2 < 0$, so $O_5$ is not an integer.',
    },
    quickCheck: {
      question: 'If $v_3(a_1) = 2$, $v_3(a_2) = 2$, and $v_3(a_3) = 4$, what does the Unique Minimum Principle tell us about $v_3(a_1 + a_2 + a_3)$?',
      options: [
        'It forces $v_3(a_1 + a_2 + a_3) = 2$',
        'Only $v_3(a_1 + a_2 + a_3) \\ge 2$, because the minimum $2$ is tied between $a_1$ and $a_2$',
        'It forces $v_3(a_1 + a_2 + a_3) = 4$',
      ],
      answerIndex: 1,
      explanation: 'The Unique Minimum Principle requires a strictly unique minimum. When two terms tie at $2$ (for instance $a_1 = 9$ and $a_2 = 18$), their sum $27$ raises the valuation to $3$ (or higher if it cancels with $a_3$).',
    },
  },
  '8/thm-8.5': {
    toyExample: {
      title: 'Trailing Zeros of 100! via Legendre',
      setup: 'Compute $v_5(100!)$ (since $v_2(100!) > v_5(100!)$, factors of $5$ determine the trailing zeros):',
      math: ['v_5(100!) = \\left\\lfloor \\frac{100}{5} \\right\\rfloor + \\left\\lfloor \\frac{100}{25} \\right\\rfloor = 20 + 4 = 24'],
      result: 'Thus $100!$ ends in $24$ trailing zeros, found in two integer divisions.',
    },
    quickCheck: {
      question: 'How many trailing zeros does $50!$ have in base $10$?',
      options: ['$10$', '$12$', '$15$'],
      answerIndex: 1,
      explanation: '$v_5(50!) = \\lfloor 50/5 \\rfloor + \\lfloor 50/25 \\rfloor = 10 + 2 = 12$ trailing zeros.',
    },
  },
  '8/thm-8.6': {
    toyExample: {
      title: 'Checking Kummer’s Carry Rule on C(10, 3) for p = 2',
      setup: 'Write $3 = (011)_2$ and $7 = (111)_2$ in binary and add them:',
      math: ['(011)_2 + (111)_2 = (1010)_2 \\implies 3 \\text{ carries} \\implies v_2\\!\\binom{10}{3} = 3'],
      result: 'Direct check: $\\binom{10}{3} = 120 = 2^3 \\cdot 15$, matching the $3$ binary carries.',
    },
    quickCheck: {
      question: 'By Kummer’s Theorem, when is $\\binom{n}{k}$ odd (i.e., $v_2 = 0$)?',
      options: [
        'Whenever $n$ is odd',
        'Whenever adding $k$ and $n - k$ in base $2$ produces no carries',
        'Whenever $k$ is a power of $2$',
      ],
      answerIndex: 1,
      explanation: '$v_2\\binom{n}{k} = 0$ if and only if there are $0$ binary carries in $k + (n - k)$, meaning $k$ and $n - k$ never both have a $1$ in the same bit position.',
    },
  },
  '8/thm-8.9': {
    toyExample: {
      title: 'Exact 5-adic Power of 11²⁵ − 6²⁵',
      setup: 'Check the hypotheses: $p = 5$ is odd, $5 \\mid (11 - 6) = 5$, and $5 \\nmid 11, 6$:',
      math: ['v_5(11^{25} - 6^{25}) = v_5(11 - 6) + v_5(25) = 1 + 2 = 3'],
      result: 'Hence $125$ divides $11^{25} - 6^{25}$, while $625$ does not.',
    },
    quickCheck: {
      question: 'For an odd prime $p$ with $p \\mid (x + y)$ and $p \\nmid x, y$, when does sum-LTE $v_p(x^n + y^n) = v_p(x + y) + v_p(n)$ hold?',
      options: [
        'For all positive integers $n$',
        'Only when $n$ is odd',
        'Only when $n$ is even',
      ],
      answerIndex: 1,
      explanation: 'Sum-LTE comes from replacing $y$ with $-y$, which requires $(-y)^n = -y^n$ and therefore holds only for odd $n$.',
    },
  },
  '8/thm-8.10': {
    whyItWorks:
      'In $x^2 - y^2 = (x - y)(x + y)$ for odd $x, y$, one factor is $2 \\pmod{4}$ and the other is divisible by $4$. Passing to $(x^2)^{n/2} - (y^2)^{n/2}$ guarantees $8 \\mid (x^2 - y^2)$, after which every further factor of $2$ in $n$ lifts $v_2$ by $+1$.',
    toyExample: {
      title: 'Checking the −1 Term in p = 2 LTE on 3⁴ − 1⁴',
      setup: 'Here $x = 3, y = 1$ are odd and $n = 4$ is even:',
      math: ['v_2(3^4 - 1^4) = v_2(3 - 1) + v_2(3 + 1) + v_2(4) - 1 = 1 + 2 + 2 - 1 = 4'],
      result: 'Direct check: $3^4 - 1 = 80 = 2^4 \\cdot 5$, confirming $v_2 = 4$.',
    },
    quickCheck: {
      question: 'Applying odd-prime LTE ($v_2(x - y) + v_2(n)$) to $v_2(3^2 - 1^2)$ gives $1 + 1 = 2$. What is the actual value of $v_2(3^2 - 1^2)$ and why?',
      options: [
        '$2$; odd-prime LTE applies unchanged to $p = 2$',
        '$3$, because $4 \\nmid (3 - 1)$, so even-$n$ $p = 2$ LTE requires $v_2(3 - 1) + v_2(3 + 1) + v_2(2) - 1 = 1 + 2 + 1 - 1 = 3$',
        '$4$, because $v_2(3 + 1) = 2$ multiplies $v_2(2)$',
      ],
      answerIndex: 1,
      explanation: 'Directly $3^2 - 1^2 = 8 = 2^3$, so the valuation is $3$ rather than $2$. Odd-prime LTE fails at $p = 2$ whenever $4 \\nmid (x - y)$ because $v_2(x + y) \\ge 2$ contributes extra factors of $2$.',
    },
  },
  '8/thm-8.11': {
    whyItWorks:
      'Although $a^n - b^n$ inherits prime factors from $a^d - b^d$ for proper divisors $d \\mid n$, Zsigmondy’s theorem (stated here without proof) guarantees that outside the listed exceptions the cyclotomic cofactor $\\Phi_n(a, b)$ supplies a new prime $p$ with $\\operatorname{ord}_p(ab^{-1}) = n$.',
    toyExample: {
      title: 'The Zsigmondy Exception 2⁶ − 1',
      setup: 'Factor $2^n - 1$ for $n = 1, 2, 3, 4, 5, 6$:',
      math: ['2^1-1=1,\\; 2^2-1=3,\\; 2^3-1=7,\\; 2^4-1=3\\cdot 5,\\; 2^5-1=31,\\; 2^6-1 = 63 = 3^2 \\cdot 7 \\;(\\text{no new prime})'],
      result: 'At $n = 6$, $2^6 - 1 = 63$ uses only primes $3$ and $7$ that already divided earlier terms; for every $n > 6$, $2^n - 1$ has a primitive prime divisor.',
    },
    quickCheck: {
      question: 'Which triple $(a, b, n)$ is the classical Zsigmondy exception where $a^n - b^n$ has no primitive prime divisor?',
      options: [
        '$2^5 - 1^5$',
        '$2^6 - 1^6$',
        '$3^6 - 1^6$',
      ],
      answerIndex: 1,
      explanation: '$2^6 - 1 = 63 = 3^2 \\cdot 7$ only uses primes already dividing $2^2 - 1 = 3$ and $2^3 - 1 = 7$.',
    },
  },
  '8/thm-8.13': {
    toyExample: {
      title: 'How Erdős’s Middle Gap Clears on C(20, 10)',
      setup: 'Factor the central binomial coefficient $\\binom{20}{10}$ ($n = 10$, where $\\frac{2}{3}n \\approx 6.67$):',
      math: ['\\binom{20}{10} = 184756 = 2^2 \\cdot 11 \\cdot 13 \\cdot 17 \\cdot 19 \\qquad (v_7 = \\lfloor 20/7 \\rfloor - 2\\lfloor 10/7 \\rfloor = 2 - 2 = 0)'],
      result: 'Every prime power dividing $\\binom{20}{10}$ is at most $20$, the middle-gap prime $7 \\in (\\frac{20}{3}, 10]$ cancels completely, and the primes $11, 13, 17, 19 \\in (10, 20]$ supply the remaining magnitude.',
    },
    quickCheck: {
      question: 'In Erdős’s proof of Bertrand’s Postulate ($n \\ge 3$), why does no prime $p \\in (\\frac{2}{3}n, n]$ divide $\\binom{2n}{n}$?',
      options: [
        'Because $p > n$ cannot divide $(2n)!$',
        'Because $2p \\le 2n < 3p$ forces $v_p\\binom{2n}{n} = \\lfloor 2n/p \\rfloor - 2\\lfloor n/p \\rfloor = 2 - 2 = 0$ (with $p^2 > 2n$)',
        'Because every prime in $(\\frac{2}{3}n, n]$ cancels with $2^n$',
      ],
      answerIndex: 1,
      explanation: 'For $p \\in (\\frac{2}{3}n, n]$ and $n \\ge 3$, we have $p^2 > 2n$ (so no $k \\ge 2$ terms appear) and $2p \\le 2n < 3p$, so $p$ divides $(2n)!$ twice and $(n!)^2$ twice, giving $v_p\\binom{2n}{n} = 2 - 2 = 0$.',
    },
  },
  '8/thm-8.2': {
    whyItWorks:
      'Prime valuation behaves like a logarithm at each prime $p$: products become sums ($v_p(ab) = v_p(a) + v_p(b)$), divisibility becomes coordinatewise $\\le$, and $\\gcd$/$\\operatorname{lcm}$ become $\\min$/$\\max$ at every prime.',
    toyExample: {
      title: 'Checking vₚ(gcd) = min and vₚ(lcm) = max at p = 2',
      setup: 'Take $a = 24 = 2^3 \\cdot 3$ and $b = 36 = 2^2 \\cdot 3^2$, and compare their $2$-adic exponents:',
      math: ['v_2(\\gcd(24, 36)) = v_2(12) = 2 = \\min(3, 2), \\qquad v_2(\\operatorname{lcm}(24, 36)) = v_2(72) = 3 = \\max(3, 2)'],
      result: 'Because $\\min(v_p(a), v_p(b)) + \\max(v_p(a), v_p(b)) = v_p(a) + v_p(b)$, the identity $\\gcd(a, b)\\operatorname{lcm}(a, b) = ab$ holds one prime at a time.',
    },
    quickCheck: {
      question: 'When is a positive integer $a$ a perfect cube ($a = a_0^3$)?',
      options: [
        'When $a \\equiv 1 \\pmod{3}$',
        'When $3 \\mid v_p(a)$ for every prime $p$',
        'When $\\sum_{p} v_p(a)$ is divisible by $3$',
      ],
      answerIndex: 1,
      explanation: 'By unique factorization, $a = a_0^3$ holds if and only if every prime exponent $v_p(a) = 3v_p(a_0)$ is divisible by $3$.',
    },
  },
  '8/lem-8.7': {
    whyItWorks:
      'Factor $x^n - y^n = (x - y)(x^{n-1} + x^{n-2}y + \\cdots + y^{n-1})$. Since $x \\equiv y \\pmod{p}$, each of the $n$ terms in the second factor is congruent to $y^{n-1} \\pmod{p}$, so their sum is $n y^{n-1} \\not\\equiv 0 \\pmod{p}$ whenever $p \\nmid n$.',
    toyExample: {
      title: 'Baseline Valuation on v₃(7⁵ − 1⁵)',
      setup: 'Here $3 \\mid (7 - 1) = 6$, $3 \\nmid 7, 1$, and $3 \\nmid 5$:',
      math: ['7^4 + 7^3 + 7^2 + 7 + 1 \\equiv 1 + 1 + 1 + 1 + 1 = 5 \\not\\equiv 0 \\pmod{3} \\implies v_3(7^5 - 1) = v_3(6) = 1'],
      result: 'When $p \\nmid n$, raising to the $n$-th power adds no new factors of $p$.',
    },
    quickCheck: {
      question: 'What is $v_5(11^7 - 1)$?',
      options: ['$1$', '$2$', '$7$'],
      answerIndex: 0,
      explanation: 'Since $5 \\mid (11 - 1) = 10$ ($v_5(10) = 1$), $5 \\nmid 11, 1$, and $5 \\nmid 7$, Lemma 8.7 gives $v_5(11^7 - 1) = v_5(11 - 1) = 1$.',
    },
  },
  '8/lem-8.8': {
    whyItWorks:
      'Expanding $(y + (x - y))^p - y^p$ by the Binomial Theorem gives a single lowest-order term of valuation $v_p(x - y) + 1$, while every middle term picks up a prime factor from its binomial coefficient and $(x - y)^p$ stays strictly above $v_p(x - y) + 1$ for odd $p$. By Lemma 8.4, no cancellation can occur.',
    toyExample: {
      title: 'Why Every Higher Binomial Term Sits Strictly Above v₃(x − y) + 1',
      setup: 'Evaluate $v_3(4^3 - 1^3)$ via $4 = 1 + 3$ ($4 - 1 = 3, v_3(3) = 1$):',
      math: ['4^3 - 1^3 = \\binom{3}{1}3 + \\binom{3}{2}3^2 + 3^3 = 9 + 27 + 27 = 63 \\implies v_3 = \\min(2, 3, 3) = 2'],
      result: 'Only when $p = 2$ and $v_2(x - y) = 1$ do the linear and quadratic terms tie at $v_2 = 2$ and allow extra cancellation.',
    },
    quickCheck: {
      question: 'Why does Lemma 8.8 require $p$ to be an odd prime ($p \\ge 3$) for $v_p(x^p - y^p) = v_p(x - y) + 1$?',
      options: [
        'Because even numbers have no binomial coefficients',
        'Because for $p = 2$ and $v_2(x - y) = 1$, the two terms $2y(x - y)$ and $(x - y)^2$ tie at valuation $2$, allowing higher cancellation ($3^2 - 1^2 = 8$ jumps to $v_2 = 3$)',
        'Because $x^2 - y^2$ never factors modulo $2$',
      ],
      answerIndex: 1,
      explanation: 'For $p \\ge 3$, $v_p((x - y)^p) = p\\,v_p(x - y) \\ge v_p(x - y) + 2 > v_p(x - y) + 1$ always holds, preventing any tie with the linear term.',
    },
  },
  '8/we-8.13': {
    toyExample: {
      title: 'Unique Minimal 3-adic Valuation on O₅ = 1 + 1/3 + 1/5 + 1/7 + 1/9',
      setup: 'Record $v_3$ of each summand in $O_5$:',
      math: [
        'v_3\\!\\left(1, \\frac{1}{3}, \\frac{1}{5}, \\frac{1}{7}, \\frac{1}{9}\\right) = (0,\\; -1,\\; 0,\\; 0,\\; \\mathbf{-2})',
        '\\text{Unique minimum } -2 \\implies v_3(O_5) = -2 < 0 \\implies O_5 \\notin \\mathbb{Z}',
      ],
      result: 'Since $v_2$ vanishes on every odd denominator, switching to $p = 3$ isolates the unique maximal power $3^M \\le 2n - 1$ because $3 \\cdot 3^M = 3^{M+1}$ and $5 \\cdot 3^M > 3^{M+1}$.',
    },
    quickCheck: {
      question: 'Why cannot two distinct odd integers in $\\{1, 3, 5, \\dots, 2n - 1\\}$ both have $v_3(k) = M$ where $M = \\max v_3(2j - 1)$?',
      options: [
        'The next odd multiple of $3^M$ coprime to $3$ is $5 \\cdot 3^M$, which is strictly larger than $3 \\cdot 3^M = 3^{M+1}$, contradicting maximality of $M$',
        'Because $3^M$ is even',
        'Because only powers of $3$ are odd',
      ],
      answerIndex: 0,
      explanation: 'Any odd interval containing both $1 \\cdot 3^M$ and $5 \\cdot 3^M$ (or $3 \\cdot 3^M$) must contain the odd integer $3^{M+1}$, which has strictly larger $3$-adic valuation $M + 1$.',
    },
  },
  '8/we-8.14': {
    toyExample: {
      title: 'Inverting v₅(n!) = 290 via Base-5 Digit Sum',
      setup: 'Use Legendre’s digit-sum identity $n = 4\\,v_5(n!) + S_5(n) = 1160 + S_5(n)$ to jump straight near the answer:',
      math: [
        'v_5(1160!) = 232 + 46 + 9 + 1 = 288 \\;(\\text{short by } 2)',
        'n = 1165 \\;(v_5 = 289) \\longrightarrow n = 1170 = (14140)_5 \\implies v_5(1170!) = \\frac{1170 - 10}{4} = 290',
      ],
      result: 'Jumping straight to $4T = 1160$ turns a blind search into a $2$-step climb by multiples of $5$.',
    },
    quickCheck: {
      question: 'Is there any positive integer $n$ whose factorial $n!$ ends in exactly $5$ trailing zeros in base $10$?',
      options: [
        'Yes, $n = 25$',
        'No: $v_5(24!) = 4$ and $v_5(25!) = 6$, skipping $5$ completely because $25 = 5^2$ jumps $v_5$ by $+2$',
        'Yes, $n = 20$',
      ],
      answerIndex: 1,
      explanation: 'At $n = 24$, $v_5(24!) = 4$, and multiplying by $25 = 5^2$ adds two factors of $5$ at once, leaping from $4$ straight to $6$ trailing zeros.',
    },
  },
  '8/we-8.15': {
    toyExample: {
      title: 'Checking Both Parts at (m, n) = (3, 2) and Composite n = 9, 12',
      setup: 'Verify $m!(n!)^m \\mid (mn)!$ and the two composite cases of part (b):',
      math: [
        'm = 3, n = 2:\\; 3!(2!)^3 = 6 \\cdot 8 = 48 \\mid 720 = 6! \\quad (720/48 = 15)',
        'n = 9 = 3^2:\\; \\binom{9}{3} = 84 \\;(9 \\nmid 84); \\qquad n = 12:\\; \\binom{12}{9} = 220 \\;(3 \\nmid 220 \\implies 12 \\nmid 220)',
      ],
      result: 'For prime powers $n = p^s$, drop to $k = p^{s-1}$ ($v_p = 1 < s$); for non-prime-powers with $p^s < n$, choose $k = p^s$ ($v_p = 0$).',
    },
    quickCheck: {
      question: 'For a composite number $n$ that is not a prime power (such as $n = 12$ with $p = 3$, $3^2 = 9 < 12$), why does choosing $k = p^s$ guarantee $n \\nmid \\binom{n}{p^s}$?',
      options: [
        'Because $v_p\\!\\binom{n}{p^s} = 0 < v_p(n)$: adding $p^s + (n - p^s) = n$ in base $p$ produces zero carries',
        'Because $\\binom{n}{p^s}$ is always odd',
        'Because $p^s$ divides $n$',
      ],
      answerIndex: 0,
      explanation: 'Since $p^s < n < p^{s+1}$, the leading base-$p$ digit of $n$ at position $s$ is at least $1$, so adding $p^s + (n - p^s) = n$ in base $p$ only increments digit $s$ without overflowing any column, giving $0$ carries and $p \\nmid \\binom{n}{p^s}$.',
    },
  },
  '8/we-8.16': {
    toyExample: {
      title: 'Base-3 Carry Count on C(27, 6) and Base-2 Count on C(12, 6)',
      setup: 'Trace the carries directly via Kummer’s Theorem (Thm 8.6):',
      math: [
        'p = 3,\\; k = 3,\\; j = 6 = (020)_3:\\; (020)_3 + (210)_3 = (1000)_3 \\implies 2 \\text{ carries} = 3 - v_3(6)',
        'n = 6 = (110)_2:\\; v_2\\!\\binom{12}{6} = v_2(924) = 2 = S_2(6)',
      ],
      result: 'Trailing zeros of $j$ produce no carries, while every position from $e = v_p(j)$ up to $k - 1$ carries $1$ into the next column.',
    },
    quickCheck: {
      question: 'What is $v_5\\!\\binom{125}{50}$?',
      options: ['$1$', '$2$', '$3$'],
      answerIndex: 0,
      explanation: 'Here $125 = 5^3$ ($k = 3$) and $v_5(50) = v_5(2 \\cdot 5^2) = 2$, so part (a) gives $v_5\\!\\binom{5^3}{50} = 3 - 2 = 1$ directly.',
    },
  },
  '8/we-8.17': {
    toyExample: {
      title: 'Checking Preconditions on v₇(3¹⁴⁷ + 4¹⁴⁷) and 3ⁿ⁻¹ | 2ⁿ + 1',
      setup: 'Verify odd-prime sum LTE at $p = 7$ and watch $3^{n-1} \\mid 2^n + 1$ fail right past $n = 3$:',
      math: [
        '7 \\mid (3 + 4),\\; 7 \\nmid 3,\\; 147 = 3 \\cdot 7^2 \\text{ odd} \\implies v_7(3^{147} + 4^{147}) = v_7(7) + v_7(147) = 1 + 2 = 3',
        'n = 1:\\; 3^0 \\mid 3\\; (\\checkmark); \\quad n = 3:\\; 3^2 \\mid 9\\; (\\checkmark); \\quad n = 5:\\; v_3(33) = 1 < 4\\; (\\times)',
      ],
      result: 'LTE collapses $3^{n-1} \\mid 2^n + 1$ into $n - 1 \\le 1 + v_3(n)$, which exponential growth $3^e > 2 + e$ rules out for all $n > 3$.',
    },
    quickCheck: {
      question: 'Why must $n$ be proved odd before applying odd-prime sum LTE to $v_3(2^n + 1)$?',
      options: [
        'Because $2^n + 1$ is only divisible by $3$ when $n$ is odd (for even $n$, $2^n + 1 \\equiv 2 \\pmod{3}$, so $v_3 = 0$ and sum LTE does not apply)',
        'Because $v_3(n)$ is undefined for even $n$',
        'Because $3$ is odd',
      ],
      answerIndex: 0,
      explanation: 'Sum LTE requires $n$ odd so that $(x + y) \\mid (x^n + y^n)$. For even $n$, $2^n + 1 \\equiv (-1)^n + 1 = 2 \\pmod{3}$, ruling out divisibility by $3$ immediately.',
    },
  },
  '8/we-8.18': {
    toyExample: {
      title: 'Tracing v₂(3ˣ − 1) Across x = 1, 2, 4',
      setup: 'Compare $3^x - 1$ against $2^{v_2(3^x - 1)}$ using $p = 2$ LTE:',
      math: [
        'x = 1:\\; 3^1 - 1 = 2^1 \\;(\\checkmark); \\qquad x = 2:\\; 3^2 - 1 = 8 = 2^3 \\;(\\checkmark)',
        'x = 4:\\; v_2(3^4 - 1) = v_2(3^2 - 1) + v_2(2) = 4,\\; \\text{yet } 3^4 - 1 = 80 = 2^4 \\cdot 5 > 2^4',
      ],
      result: 'For even $x$, $2^y = 3^x - 1$ forces $2^y = 2^{2 + v_2(x)} \\le 4x$, which already fails for $x \\ge 4$ because $3^x - 1 > 4x$.',
    },
    quickCheck: {
      question: 'For an even exponent $x$, why is $v_2(3^x - 1) = 2 + v_2(x)$ instead of $v_2(3 - 1) + v_2(x) = 1 + v_2(x)$?',
      options: [
        'Because $4 \\nmid (3 - 1)$, so even-$n$ $p = 2$ LTE adds the extra $v_2(3 + 1) - 1 = 2 - 1 = 1$ from the factor $(3 + 1) = 4$',
        'Because $3$ is prime',
        'Because $v_2(x)$ is doubled for even $x$',
      ],
      answerIndex: 0,
      explanation: 'Writing $3^x - 1 = 9^{x/2} - 1$ satisfies $4 \\mid (9 - 1) = 8$, giving $v_2(9 - 1) + v_2(x/2) = 3 + (v_2(x) - 1) = 2 + v_2(x)$.',
    },
  },
  '8/we-8.19': {
    toyExample: {
      title: 'Order Lock at x = 4 vs. Zsigmondy Prime 41 at x = 8',
      setup: 'Check the first two multiples of $4$ in $3^x - 1 = 2^y \\cdot 5^z$:',
      math: [
        'x = 4:\\; 3^4 - 1 = 80 = 2^4 \\cdot 5^1 \\implies (x, y, z) = (4, 4, 1) \\;(\\text{valid})',
        'x = 8:\\; 3^8 - 1 = 6560 = 2^5 \\cdot 5 \\cdot \\mathbf{41} \\;(\\text{primitive prime } 41 \\notin \\{2, 5\\})',
      ],
      result: 'Once $x = 4m \\ge 8$, Zsigmondy guarantees a prime $q \\mid (3^x - 1)$ that divides neither $3^1 - 1 = 2$ nor $3^4 - 1 = 80$, ruling out $\\{2, 5\\}$ immediately.',
    },
    quickCheck: {
      question: 'Why must $4$ divide $x$ in any positive integer solution to $3^x - 1 = 2^y \\cdot 5^z$?',
      options: [
        'Because $z \\ge 1$ requires $5 \\mid (3^x - 1)$, and $\\operatorname{ord}_5(3) = 4$ forces $4 \\mid x$',
        'Because $y$ must equal $4$',
        'Because $3^x - 1$ is divisible by $16$ for all $x$',
      ],
      answerIndex: 0,
      explanation: 'Modulo $5$, the powers of $3$ cycle $3, 4, 2, 1$ with period $4$, so $5 \\mid (3^x - 1)$ holds if and only if $4 \\mid x$.',
    },
  },
};
