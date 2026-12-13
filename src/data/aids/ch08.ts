import type { LearningAidEntry } from '../learningAids';

export const CH08_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 8: p-ADIC VALUATIONS, LEGENDRE & LTE
  // =========================================================================
  '8/bridge-8.0': {
    toyExample: {
      title: 'Firing LTE on v₃(7¹⁸ − 1)',
      setup: 'Check the 3 conditions: $3$ is odd, $3 \\mid (7 - 1) = 6$, and $3 \\nmid 7, 1$:',
      math: ['v_3(7^{18} - 1^{18}) = v_3(7 - 1) + v_3(18) = v_3(6) + v_3(18) = 1 + 2 = 3'],
      result: 'Without computing $7^{18}$ (a 16-digit number!), LTE proves $3^3 = 27 \\mid (7^{18} - 1)$ and $3^4 = 81 \\nmid (7^{18} - 1)$!',
    },
    quickCheck: {
      question: 'Can you apply odd-prime LTE to $v_3(5^9 - 2^9)$?',
      options: [
        'Yes: $v_3(5 - 2) + v_3(9) = 1 + 2 = 3$',
        'No, because $5$ and $2$ are both primes',
        'No, because $9$ is odd',
      ],
      answerIndex: 0,
      explanation: 'All three checks pass! $3$ is odd, $3 \\mid (5 - 2) = 3$, and $3 \\nmid 5, 2$. So $v_3(5^9 - 2^9) = 1 + 2 = 3$.',
    },
  },
  '8/def-8.1': {
    whyItWorks:
      'Isolating ONE prime $p$ at a time strips away all noise from other primes: divisibility $a \\mid b$ becomes $v_p(a) \\le v_p(b)$ for every $p$, and products turn into simple sums!',
    toyExample: {
      title: 'Evaluating v₂ and v₃ on a Fraction',
      setup: 'Compute $v_2(40/12)$ and $v_3(40/12)$:',
      math: ['v_2\\!\\left(\\frac{40}{12}\\right) = v_2(40) - v_2(12) = 3 - 2 = 1, \\qquad v_3\\!\\left(\\frac{40}{12}\\right) = 0 - 1 = -1'],
      result: 'Because $v_3(40/12) = -1 < 0$, the fraction $40/12 = 10/3$ is NOT an integer!',
    },
    quickCheck: {
      question: 'If $v_5(a) = 2$ and $v_5(b) = 4$, what is $v_5(a + b)$?',
      options: ['$2$', '$4$', '$6$'],
      answerIndex: 0,
      explanation: 'Since $v_5(a) \\neq v_5(b)$, the Unique Minimum Principle locks $v_5(a + b) = \\min(2, 4) = 2$ with equality!',
    },
  },
  '8/thm-8.3': {
    whyItWorks:
      'Pull out the smaller power $p^{v_p(a)}$ from $a + b$: the first term becomes a unit not divisible by $p$, while the second still carries at least one factor of $p$, so their sum can NEVER pick up an extra factor of $p$!',
    toyExample: {
      title: 'Why 1 + 1/2 + 1/3 + 1/4 Is Never an Integer',
      setup: 'Look at the $2$-adic valuation of each term:',
      math: ['v_2(1) = 0, \\quad v_2(1/2) = -1, \\quad v_2(1/3) = 0, \\quad v_2(1/4) = -2 \\;(\\text{unique min!})'],
      result: 'Because $1/4$ is the UNIQUE term with $v_2 = -2$, the sum has $v_2 = -2 < 0$ and cannot be an integer!',
    },
    quickCheck: {
      question: 'When can $v_p(a + b)$ be STRICTLY GREATER than $\\min(v_p(a), v_p(b))$?',
      options: [
        'Only when $v_p(a) = v_p(b)$ (a tie!)',
        'Whenever $a$ and $b$ are both odd',
        'Never, equality always holds',
      ],
      answerIndex: 0,
      explanation: 'Cancellation creating extra factors of $p$ can ONLY happen when the two valuations TIE (e.g., $v_2(3) = v_2(5) = 0$, yet $v_2(3 + 5) = 3$).',
    },
  },
  '8/lem-8.4': {
    whyItWorks:
      'Factor out the strictly smallest prime power $p^{v_p(a_{i_0})}$ from all $m$ terms: the unique minimal term leaves a unit $u \\not\\equiv 0 \\pmod{p}$, while every other term leaves a multiple of $p$, making cancellation mod $p$ impossible!',
    toyExample: {
      title: 'Odd Harmonic Sum 1 + 1/3 + 1/5 + 1/7 + 1/9 at p = 3',
      setup: 'Inspect the $3$-adic valuation of each term in $O_5 = 1 + \\frac{1}{3} + \\frac{1}{5} + \\frac{1}{7} + \\frac{1}{9}$:',
      math: ['v_3(1) = 0,\\; v_3(1/3) = -1,\\; v_3(1/5) = 0,\\; v_3(1/7) = 0,\\; v_3(1/9) = -2 \\;(\\text{unique min!})'],
      result: 'Because $1/9$ uniquely attains the minimum $v_3 = -2$, $v_3(O_5) = -2 < 0$, so $O_5$ can NEVER be an integer!',
    },
    quickCheck: {
      question: 'If $v_3(a_1) = 2$, $v_3(a_2) = 2$, and $v_3(a_3) = 4$, what does the Unique Minimum Principle tell us about $v_3(a_1 + a_2 + a_3)$?',
      options: [
        'It forces $v_3(a_1 + a_2 + a_3) = 2$',
        'Only $v_3(a_1 + a_2 + a_3) \\ge 2$, because the minimum $2$ is TIED between $a_1$ and $a_2$',
        'It forces $v_3(a_1 + a_2 + a_3) = 4$',
      ],
      answerIndex: 1,
      explanation: 'The Unique Minimum Principle requires a STRICTLY unique minimum! When two terms tie at $2$ (for instance $a_1 = 9$ and $a_2 = 18$), their sum $27$ jumps to $v_3 = 3$ (or even higher if it cancels $a_3$).',
    },
  },
  '8/thm-8.5': {
    whyItWorks:
      'Every multiple of $p$ up to $n$ contributes one factor of $p$ ($\\lfloor n/p \\rfloor$ of them), every multiple of $p^2$ contributes a second ($\\lfloor n/p^2 \\rfloor$), and so on up the tower of powers of $p$!',
    toyExample: {
      title: 'Trailing Zeros of 100! via Legendre',
      setup: 'Count $v_5(100!)$ (since $v_2(100!) > v_5(100!)$, factors of $5$ set the trailing zeros):',
      math: ['v_5(100!) = \\left\\lfloor \\frac{100}{5} \\right\\rfloor + \\left\\lfloor \\frac{100}{25} \\right\\rfloor = 20 + 4 = 24'],
      result: 'So $100!$ ends in exactly $24$ zeros, computed in two mental divisions!',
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
      'Trading $p$ units in one base-$p$ column for $1$ unit in the next reduces the digit sum by $(p - 1)$ per carry, so $\\frac{S_p(m) + S_p(n) - S_p(m+n)}{p - 1}$ counts the exact number of carries in $m + n$!',
    toyExample: {
      title: 'Check Kummer’s Carry Rule on C(10, 3) for p = 2',
      setup: 'Write $3 = (011)_2$ and $7 = (111)_2$ in binary and add them:',
      math: ['(011)_2 + (111)_2 = (1010)_2 \\implies 3 \\text{ carries} \\implies v_2\\!\\binom{10}{3} = 3'],
      result: 'Check: $\\binom{10}{3} = 120 = 2^3 \\cdot 15$, matching $v_2 = 3$ carries on the nose!',
    },
    quickCheck: {
      question: 'By Kummer’s Theorem, when is $\\binom{n}{k}$ ODD (i.e., $v_2 = 0$)?',
      options: [
        'Whenever $n$ is odd',
        'Whenever adding $k$ and $n - k$ in base $2$ produces ZERO carries',
        'Whenever $k$ is a power of $2$',
      ],
      answerIndex: 1,
      explanation: '$v_2\\binom{n}{k} = 0$ iff there are $0$ binary carries in $k + (n - k)$, i.e. $k$ and $n - k$ never both have a $1$ in the same bit position!',
    },
  },
  '8/thm-8.9': {
    toyExample: {
      title: 'Exact 5-adic Power of 11²⁵ − 6²⁵',
      setup: 'Check: $p = 5$ is odd, $5 \\mid (11 - 6) = 5$, and $5 \\nmid 11, 6$:',
      math: ['v_5(11^{25} - 6^{25}) = v_5(11 - 6) + v_5(25) = 1 + 2 = 3'],
      result: 'So $125$ divides $11^{25} - 6^{25}$, while $625$ does not!',
    },
    quickCheck: {
      question: 'For odd prime $p$ with $p \\mid (x + y)$ and $p \\nmid x, y$, when does sum-LTE $v_p(x^n + y^n) = v_p(x + y) + v_p(n)$ hold?',
      options: [
        'For ALL positive integers $n$',
        'ONLY when $n$ is ODD',
        'ONLY when $n$ is EVEN',
      ],
      answerIndex: 1,
      explanation: 'Sum-LTE comes from replacing $y$ by $-y$, which requires $(-y)^n = -y^n$, so $n$ MUST be odd!',
    },
  },
  '8/thm-8.10': {
    whyItWorks:
      'Because $-1 \\equiv 1 \\pmod{2}$, odd squares create parity cancellation: in $x^2 - y^2 = (x - y)(x + y)$, one of $(x - y, x + y)$ is $2 \\pmod{4}$ and the other is divisible by $4$. Once $n$ hits an even power or $4 \\mid (x - y)$, the $p = 2$ lifting ladder behaves smoothly with slope $+v_2(n)$ after accounting for both $x - y$ and $x + y$!',
    toyExample: {
      title: 'Spot the −1 in p = 2 LTE on 3⁴ − 1⁴',
      setup: 'Here $x = 3, y = 1$ are odd and $n = 4$ is even:',
      math: ['v_2(3^4 - 1^4) = v_2(3 - 1) + v_2(3 + 1) + v_2(4) - 1 = 1 + 2 + 2 - 1 = 4'],
      result: 'Check directly: $3^4 - 1 = 80 = 2^4 \\cdot 5$, confirming $v_2 = 4$ on the nose!',
    },
    quickCheck: {
      question: 'What is $v_2(5^8 - 1)$?',
      options: ['$4$', '$5$', '$6$'],
      answerIndex: 1,
      explanation: '$v_2(5 - 1) + v_2(5 + 1) + v_2(8) - 1 = 2 + 1 + 3 - 1 = 5$ (or since $4 \\mid (5 - 1)$, $v_2(5 - 1) + v_2(8) = 2 + 3 = 5$!).',
    },
  },
  '8/thm-8.11': {
    whyItWorks:
      'Every term $a^n - b^n$ carries old prime factors from smaller divisors $d \\mid n$, but cyclotomic growth outpaces them so fast that (outside a tiny handful of exceptions like $2^6 - 1$) a brand-new prime factor MUST appear!',
    toyExample: {
      title: 'The Famous Zsigmondy Exception: 2⁶ − 1',
      setup: 'Check prime factors of $2^n - 1$ for $n = 1, 2, 3, 4, 5, 6$:',
      math: ['2^1-1=1,\\; 2^2-1=3,\\; 2^3-1=7,\\; 2^4-1=3\\cdot 5,\\; 2^5-1=31,\\; 2^6-1 = 63 = 3^2 \\cdot 7 \\;(\\text{NO new prime!})'],
      result: 'At $n = 6$, $2^6 - 1 = 63$ recycles ONLY old primes $3$ and $7$; for EVERY $n > 6$, $2^n - 1$ has a brand-new primitive prime!',
    },
    quickCheck: {
      question: 'Which triple $(a, b, n)$ is the classic Zsigmondy exception where $a^n - b^n$ has NO primitive prime divisor?',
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
      'Every prime $p \\in (\\frac{2}{3}n, n]$ appears twice in $(2n)!$ and once in $(n!)^2$, canceling completely out of $\\binom{2n}{n}$, while Kummer caps every smaller prime power at $\\le 2n$; for $n \\ge 468$, small primes cannot reach $\\frac{4^n}{2n}$, forcing a prime in $(n, 2n]$!',
    toyExample: {
      title: 'Watch Erdős’s Middle Gap Clear on C(20, 10)',
      setup: 'Factor the central binomial coefficient $\\binom{20}{10}$ ($n = 10$, where $\\frac{2}{3}n \\approx 6.67$):',
      math: ['\\binom{20}{10} = 184756 = 2^2 \\cdot 11 \\cdot 13 \\cdot 17 \\cdot 19 \\qquad (v_7 = \\lfloor 20/7 \\rfloor - 2\\lfloor 10/7 \\rfloor = 2 - 2 = 0)'],
      result: 'Every prime power dividing $\\binom{20}{10}$ is $\\le 20$, the middle-gap prime $7 \\in (\\frac{20}{3}, 10]$ vanishes completely, and primes $11, 13, 17, 19 \\in (10, 20]$ supply the missing bulk!',
    },
    quickCheck: {
      question: 'In Erdős’s proof of Bertrand’s Postulate ($n \\ge 3$), why does NO prime $p \\in (\\frac{2}{3}n, n]$ divide $\\binom{2n}{n}$?',
      options: [
        'Because $p > n$ cannot divide $(2n)!$',
        'Because $2p \\le 2n < 3p$ forces $v_p\\binom{2n}{n} = \\lfloor 2n/p \\rfloor - 2\\lfloor n/p \\rfloor = 2 - 2 = 0$ (with $p^2 > 2n$)',
        'Because every prime in $(\\frac{2}{3}n, n]$ cancels with $2^n$',
      ],
      answerIndex: 1,
      explanation: 'For $p \\in (\\frac{2}{3}n, n]$ and $n \\ge 3$, we have $p^2 > 2n$ (so no $j \\ge 2$ terms exist) and $2p \\le 2n < 3p$, so $p$ divides $(2n)!$ twice and $(n!)^2$ twice, yielding $v_p\\binom{2n}{n} = 2 - 2 = 0$!',
    },
  },
  '8/thm-8.2': {
    whyItWorks:
      'Prime factorization acts like taking base-specific logarithms at each prime $p$: multiplication becomes addition ($v_p(ab) = v_p(a) + v_p(b)$), divisibility turns into coordinate-wise $\\le$, and $\\gcd$/$\\operatorname{lcm}$ simply take $\\min$/$\\max$ across every prime!',
    toyExample: {
      title: 'Check v_p(gcd) = min and v_p(lcm) = max at p = 2',
      setup: 'Take $a = 24 = 2^3 \\cdot 3$ and $b = 36 = 2^2 \\cdot 3^2$, and read $2$-adic exponents:',
      math: ['v_2(\\gcd(24, 36)) = v_2(12) = 2 = \\min(3, 2), \\qquad v_2(\\operatorname{lcm}(24, 36)) = v_2(72) = 3 = \\max(3, 2)'],
      result: 'Because $\\min(x, y) + \\max(x, y) = x + y$, $\\gcd(a, b)\\operatorname{lcm}(a, b) = ab$ holds prime by prime!',
    },
    quickCheck: {
      question: 'When is a positive integer $n$ a perfect cube ($n = m^3$)?',
      options: [
        'When $n \\equiv 1 \\pmod{3}$',
        'When $3 \\mid v_p(n)$ for EVERY prime $p$',
        'When $\\sum_{p} v_p(n)$ is divisible by $3$',
      ],
      answerIndex: 1,
      explanation: 'By unique factorization, $n = m^3$ holds if and only if EVERY prime exponent $v_p(n) = 3v_p(m)$ is a multiple of $3$.',
    },
  },
  '8/lem-8.7': {
    whyItWorks:
      'Factor $x^n - y^n = (x - y)(x^{n-1} + x^{n-2}y + \\cdots + y^{n-1})$. Modulo $p$, since $x \\equiv y \\pmod{p}$, all $n$ terms in the second factor equal $y^{n-1} \\not\\equiv 0 \\pmod{p}$, summing to $n y^{n-1} \\not\\equiv 0 \\pmod{p}$ whenever $p \\nmid n$!',
    toyExample: {
      title: 'Baseline Valuation on v₃(7⁵ − 1⁵)',
      setup: 'Here $3 \\mid (7 - 1) = 6$, $3 \\nmid 7, 1$, and $3 \\nmid 5$:',
      math: ['7^4 + 7^3 + 7^2 + 7 + 1 \\equiv 1 + 1 + 1 + 1 + 1 = 5 \\not\\equiv 0 \\pmod{3} \\implies v_3(7^5 - 1) = v_3(6) = 1'],
      result: 'With $p \\nmid n$, raising to the $n$-th power adds ZERO new factors of $p$!',
    },
    quickCheck: {
      question: 'What is $v_5(11^7 - 1)$?',
      options: ['$1$', '$2$', '$7$'],
      answerIndex: 0,
      explanation: 'Since $5 \\mid (11 - 1) = 10$ ($v_5(10) = 1$) and $5 \\nmid 7$, Baseline Valuation locks $v_5(11^7 - 1) = v_5(11 - 1) = 1$ immediately!',
    },
  },
  '8/lem-8.8': {
    whyItWorks:
      'Expand $(y + d)^p - y^p$ by the Binomial Theorem ($p$ odd): the $k = 1$ term has valuation $v_p(d) + 1$, whereas every $k \\ge 2$ term picks up extra $d^k$ (or $d^p$ when $p$ is odd so $p v_p(d) > v_p(d) + 1$). Unique Minimum Principle locks the sum at $v_p(d) + 1$!',
    toyExample: {
      title: 'Watch Every Higher Binomial Term Sit Strictly Above v₃(x − y) + 1',
      setup: 'Evaluate $v_3(4^3 - 1^3)$ via $4 = 1 + 3$ ($d = 3, v_3(d) = 1$):',
      math: ['4^3 - 1^3 = \\binom{3}{1}3 + \\binom{3}{2}3^2 + 3^3 = 9 + 27 + 27 = 63 \\implies v_3 = \\min(2, 3, 3) = 2'],
      result: 'Only for $p = 2, v_2(d) = 1$ do $k = 1$ ($v_2 = 2$) and $k = 2$ ($v_2 = 2$) tie and escape by cancellation!',
    },
    quickCheck: {
      question: 'Why does Lemma 8.8 require $p$ to be an ODD prime ($p \\ge 3$) for $v_p(x^p - y^p) = v_p(x - y) + 1$?',
      options: [
        'Because even numbers have no binomial coefficients',
        'Because for $p = 2$ and $v_2(x - y) = 1$, the two terms $2yd$ and $d^2$ TIE at valuation $2$, allowing higher cancellation ($3^2 - 1^2 = 8$ jumps to $v_2 = 3$)',
        'Because $x^2 - y^2$ never factors modulo $2$',
      ],
      answerIndex: 1,
      explanation: 'For $p \\ge 3$, $v_p(d^p) = p\\,v_p(d) \\ge v_p(d) + 2 > v_p(d) + 1$ unconditionally, preventing any tie with $k = 1$!',
    },
  },
};
