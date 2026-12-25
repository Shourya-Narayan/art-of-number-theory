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
    whyItWorks:
      'Each base-$p$ carry trades $p$ units in column $i$ for $1$ unit in column $i + 1$, lowering the digit sum by $p - 1$ per carry (linking Legendre’s formula directly to Kummer’s theorem). At $p = 2$, the exponent $p - 1 = 1$ no longer forces $p^2 \\mid d^{p-1}$ in the quotient $(x^p - y^p)/(x - y)$ (equivalently, $v_2(d^2) = 2$ ties $v_2(2yd) = 2$ when $v_2(d) = 1$), so $x + y$ contributes extra factors of $2$ whenever $x \\equiv -y \\pmod{4}$.',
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
      'When $v_p(a) < v_p(b)$, factoring out the smaller prime power $p^{v_p(a)}$ from $a + b$ leaves a unit coprime to $p$ plus a multiple of $p$, so their sum cannot gain any extra factor of $p$.',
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
      explanation: 'Guaranteed equality $v_p(x + y) = \\min(v_p(x), v_p(y))$ holds only when $v_p(x) \\neq v_p(y)$. Equal valuations ($v_3(1) = v_3(2) = 0$) allow the $3$-free parts to sum to a multiple of $3$, pushing $v_3(1 + 2) = 1 > 0$.',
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
    whyItWorks:
      'Every multiple of $p$ in $\\{1, \\dots, n\\}$ contributes one factor of $p$ ($\\lfloor n/p \\rfloor$ of them), every multiple of $p^2$ contributes a second ($\\lfloor n/p^2 \\rfloor$), and summing over all powers $p^k \\le n$ yields $v_p(n!)$.',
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
    whyItWorks:
      'Trading $p$ units in one base-$p$ column for $1$ unit in the next reduces the digit sum by $p - 1$ per carry, so $\\frac{S_p(m) + S_p(n) - S_p(m+n)}{p - 1}$ counts the exact number of carries when adding $m + n$.',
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
    whyItWorks:
      'Every prime $p \\in (\\frac{2}{3}n, n]$ divides $(2n)!$ twice and $(n!)^2$ twice, so it drops out of $\\binom{2n}{n}$, while Kummer’s bound caps every smaller prime power at $2n$. For $n \\ge 468$, primes $\\le \\frac{2}{3}n$ cannot account for $\\frac{4^n}{2n}$, forcing at least one prime in $(n, 2n]$.',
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
      explanation: 'For $p \\in (\\frac{2}{3}n, n]$ and $n \\ge 3$, we have $p^2 > 2n$ (so no $j \\ge 2$ terms appear) and $2p \\le 2n < 3p$, so $p$ divides $(2n)!$ twice and $(n!)^2$ twice, giving $v_p\\binom{2n}{n} = 2 - 2 = 0$.',
    },
  },
  '8/thm-8.2': {
    whyItWorks:
      'Prime valuation behaves like a logarithm at each prime $p$: products become sums ($v_p(ab) = v_p(a) + v_p(b)$), divisibility becomes coordinatewise $\\le$, and $\\gcd$/$\\operatorname{lcm}$ become $\\min$/$\\max$ at every prime.',
    toyExample: {
      title: 'Checking vₚ(gcd) = min and vₚ(lcm) = max at p = 2',
      setup: 'Take $a = 24 = 2^3 \\cdot 3$ and $b = 36 = 2^2 \\cdot 3^2$, and compare their $2$-adic exponents:',
      math: ['v_2(\\gcd(24, 36)) = v_2(12) = 2 = \\min(3, 2), \\qquad v_2(\\operatorname{lcm}(24, 36)) = v_2(72) = 3 = \\max(3, 2)'],
      result: 'Because $\\min(x, y) + \\max(x, y) = x + y$, the identity $\\gcd(a, b)\\operatorname{lcm}(a, b) = ab$ holds one prime at a time.',
    },
    quickCheck: {
      question: 'When is a positive integer $n$ a perfect cube ($n = m^3$)?',
      options: [
        'When $n \\equiv 1 \\pmod{3}$',
        'When $3 \\mid v_p(n)$ for every prime $p$',
        'When $\\sum_{p} v_p(n)$ is divisible by $3$',
      ],
      answerIndex: 1,
      explanation: 'By unique factorization, $n = m^3$ holds if and only if every prime exponent $v_p(n) = 3v_p(m)$ is divisible by $3$.',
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
      'Expanding $(y + d)^p - y^p$ by the Binomial Theorem gives a $k = 1$ term of valuation $v_p(d) + 1$, while every $k \\ge 2$ term has strictly higher valuation (for $p \\ge 3$, even the final term $d^p$ has $p\\,v_p(d) \\ge v_p(d) + 2$). By the Unique Minimum Principle, the valuation equals $v_p(d) + 1$.',
    toyExample: {
      title: 'Why Every Higher Binomial Term Sits Strictly Above v₃(x − y) + 1',
      setup: 'Evaluate $v_3(4^3 - 1^3)$ via $4 = 1 + 3$ ($d = 3, v_3(d) = 1$):',
      math: ['4^3 - 1^3 = \\binom{3}{1}3 + \\binom{3}{2}3^2 + 3^3 = 9 + 27 + 27 = 63 \\implies v_3 = \\min(2, 3, 3) = 2'],
      result: 'Only when $p = 2$ and $v_2(d) = 1$ do the $k = 1$ and $k = 2$ terms tie at $v_2 = 2$ and allow extra cancellation.',
    },
    quickCheck: {
      question: 'Why does Lemma 8.8 require $p$ to be an odd prime ($p \\ge 3$) for $v_p(x^p - y^p) = v_p(x - y) + 1$?',
      options: [
        'Because even numbers have no binomial coefficients',
        'Because for $p = 2$ and $v_2(x - y) = 1$, the two terms $2yd$ and $d^2$ tie at valuation $2$, allowing higher cancellation ($3^2 - 1^2 = 8$ jumps to $v_2 = 3$)',
        'Because $x^2 - y^2$ never factors modulo $2$',
      ],
      answerIndex: 1,
      explanation: 'For $p \\ge 3$, $v_p(d^p) = p\\,v_p(d) \\ge v_p(d) + 2 > v_p(d) + 1$ always holds, preventing any tie with the $k = 1$ term.',
    },
  },
};
