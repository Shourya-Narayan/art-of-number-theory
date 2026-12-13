import type { LearningAidEntry } from '../learningAids';

export const CH07_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 7: FLOOR, CEILING & FRACTIONAL PART
  // =========================================================================
  '7/bridge-7.0': {
    toyExample: {
      title: 'Watch the Carry Jump on ⌊x + y⌋',
      setup: 'Compare $x = 2.4, y = 3.3$ (no carry) with $x = 2.6, y = 3.7$ (carry!):',
      math: ['\\lfloor 2.4 + 3.3 \\rfloor = 5 = 2 + 3 + 0, \\qquad \\lfloor 2.6 + 3.7 \\rfloor = 6 = 2 + 3 + 1'],
      result: 'The extra $+1$ fires if and only if the decimal tails sum to at least $1$ ($0.6 + 0.7 = 1.3 \\ge 1$)!',
    },
    quickCheck: {
      question: 'What are $\\lfloor -3.2 \\rfloor$ and $\\{-3.2\\}$?',
      options: [
        '$-3$ and $0.2$',
        '$-4$ and $0.8$',
        '$-3$ and $-0.2$',
      ],
      answerIndex: 1,
      explanation: 'Floor ALWAYS rounds DOWN (left on the number line), so $\\lfloor -3.2 \\rfloor = -4$, and $\\{-3.2\\} = -3.2 - (-4) = 0.8 \\in [0, 1)$.',
    },
  },
  '7/def-7.1': {
    whyItWorks:
      'Separating $x = \\lfloor x \\rfloor + \\{x\\}$ splits any real number into a rigid integer grid coordinate and a bounded error term in $[0, 1)$ that can be squeezed by inequalities.',
    toyExample: {
      title: 'Solving ⌊x⌋ + 2{x} = 4.6 by Splitting x = n + f',
      setup: 'Set $n = \\lfloor x \\rfloor \\in \\mathbb{Z}$ and $f = \\{x\\} \\in [0, 1)$:',
      math: ['n + 2f = 4.6, \\quad 0 \\le 2f < 2 \\implies n \\in \\{3, 4\\} \\implies (3, 0.8) \\text{ or } (4, 0.3)'],
      result: 'Because $2f$ is trapped in $[0, 2)$, only two integer choices for $n$ survive, giving $x \\in \\{3.8, 4.3\\}$!',
    },
    quickCheck: {
      question: 'Which double inequality is equivalent to $\\lfloor x \\rfloor = n$?',
      options: [
        '$n < x \\le n + 1$',
        '$n \\le x < n + 1$',
        '$n - 1 \\le x < n$',
      ],
      answerIndex: 1,
      explanation: 'The floor $n$ is the largest integer $\\le x$, which means $n \\le x$ and the next integer $n + 1$ strictly exceeds $x$.',
    },
  },
  '7/thm-7.2': {
    whyItWorks:
      'Every floor identity in Theorem 7.2 comes from writing $x = n + f$ ($0 \\le f < 1$): integers slide out freely, reflection flips $f$ to $1 - f$ producing $-1$, superadditivity tracks the carry $\\lfloor \\{x\\} + \\{y\\} \\rfloor \\in \\{0, 1\\}$, and shifting by $\\tfrac{1}{2}$ rounds to the nearest integer!',
    toyExample: {
      title: 'Reflection Identity and Negative-Product Warning',
      setup: 'Test $\\lfloor x \\rfloor + \\lfloor -x \\rfloor$ on $x = 2.3$, and compare $\\lfloor xy \\rfloor$ with $\\lfloor x \\rfloor\\lfloor y \\rfloor$ on $x = y = -0.5$:',
      math: ['\\lfloor 2.3 \\rfloor + \\lfloor -2.3 \\rfloor = 2 + (-3) = -1, \\qquad \\lfloor (-0.5)(-0.5) \\rfloor = 0 < 1 = (-1)(-1)'],
      result: 'Non-integer reflection always gives $-1$, while the product inequality $\\lfloor x \\rfloor \\lfloor y \\rfloor \\le \\lfloor xy \\rfloor$ strictly requires $x, y \\ge 0$!',
    },
    quickCheck: {
      question: 'For a non-integer $x \\notin \\mathbb{Z}$, what is $\\lfloor x \\rfloor + \\lfloor -x \\rfloor$?',
      options: ['$0$', '$-1$', '$+1$'],
      answerIndex: 1,
      explanation: 'Write $x = n + f$ with $0 < f < 1$; then $-x = (-n - 1) + (1 - f)$, so $\\lfloor x \\rfloor + \\lfloor -x \\rfloor = n + (-n - 1) = -1$.',
    },
  },
  '7/lem-7.3': {
    whyItWorks:
      'Every integer multiple $km$ sits below $\\lfloor x \\rfloor$ if and only if it sits below $x$ (Universal Equivalence), so dropping the fractional tail $\\{x\\} < 1$ never crosses a multiple of $m$ and nested floor division $\\lfloor \\lfloor x \\rfloor / m \\rfloor = \\lfloor x / m \\rfloor$ holds identically.',
    toyExample: {
      title: 'Verify Nested Floor Division on x = 23.9, m = 5',
      setup: 'Compare flooring once vs. flooring twice:',
      math: ['\\left\\lfloor \\frac{\\lfloor 23.9 \\rfloor}{5} \\right\\rfloor = \\left\\lfloor \\frac{23}{5} \\right\\rfloor = 4 = \\left\\lfloor \\frac{23.9}{5} \\right\\rfloor = \\lfloor 4.78 \\rfloor'],
      result: 'The fractional tail $0.9 < 1$ can never push $23$ up to $25$, so both expressions always match!',
    },
    quickCheck: {
      question: 'How many integers in $\\{14, 15, \\dots, 50\\}$ are divisible by $7$?',
      options: [
        '$\\lfloor 50/7 \\rfloor - \\lfloor 14/7 \\rfloor = 5$',
        '$\\lfloor 50/7 \\rfloor - \\lfloor 13/7 \\rfloor = 6$',
        '$\\lfloor (50 - 14)/7 \\rfloor = 5$',
      ],
      answerIndex: 1,
      explanation: 'By Lemma 7.3(2), multiples of $n$ in $\\{a, \\dots, b\\}$ are counted by $\\lfloor b/n \\rfloor - \\lfloor (a - 1)/n \\rfloor = \\lfloor 50/7 \\rfloor - \\lfloor 13/7 \\rfloor = 7 - 1 = 6$ (using $a - 1 = 13$ avoids dropping $a = 14$!).',
    },
  },
  '7/thm-7.5': {
    whyItWorks:
      'Factoring out $\\lfloor x \\rfloor$ reduces every term to $0 \\le \\{x\\} < 1$. As the shift $k/n$ steps in equal increments across the $n$ bins of $[0, 1)$, the top $j = \\lfloor n\\{x\\} \\rfloor$ shifts spill over $1$ to contribute $+1$ while the remaining $n - j$ stay below $1$, matching $\\lfloor nx \\rfloor$ bit for bit!',
    toyExample: {
      title: 'Test Hermite’s Identity for n = 3 and x = 2.4',
      setup: 'Check $\\lfloor x \\rfloor + \\lfloor x + 1/3 \\rfloor + \\lfloor x + 2/3 \\rfloor = \\lfloor 3x \\rfloor$:',
      math: ['\\lfloor 2.4 \\rfloor + \\lfloor 2.733\\dots \\rfloor + \\lfloor 3.066\\dots \\rfloor = 2 + 2 + 3 = 7 = \\lfloor 7.2 \\rfloor'],
      result: 'Only the last shifted term crosses an integer boundary, matching the exact carry inside $\\lfloor 3(2.4) \\rfloor = 7$!',
    },
    quickCheck: {
      question: 'By Hermite’s Identity, what does $\\lfloor x \\rfloor + \\left\\lfloor x + \\frac{1}{2} \\right\\rfloor$ ALWAYS equal?',
      options: [
        '$2\\lfloor x \\rfloor$',
        '$\\lfloor 2x \\rfloor$',
        '$\\lfloor 2x \\rfloor + 1$',
      ],
      answerIndex: 1,
      explanation: 'Setting $n = 2$ in Hermite’s Identity gives $\\lfloor x \\rfloor + \\lfloor x + 1/2 \\rfloor = \\lfloor 2x \\rfloor$ for every real $x$!',
    },
  },
  '7/thm-7.7': {
    toyExample: {
      title: 'Gauss Lattice Sum for Coprime (p, q) = (3, 5)',
      setup: 'Count lattice points below the diagonal $y = \\frac{5}{3}x$ for $x = 1, 2$:',
      math: ['\\left\\lfloor \\frac{5}{3} \\right\\rfloor + \\left\\lfloor \\frac{10}{3} \\right\\rfloor = 1 + 3 = 4 = \\frac{(3 - 1)(5 - 1)}{2}'],
      result: 'Zero lattice points sit ON the diagonal since $\\gcd(3, 5) = 1$, so the $(3 - 1) \\times (5 - 1) = 8$ points split $4$ below and $4$ above!',
    },
    quickCheck: {
      question: 'For coprime positive integers $p$ and $q$, what is $\\sum_{k=1}^{p-1} \\lfloor kq/p \\rfloor$?',
      options: [
        '$(p - 1)(q - 1)$',
        '$\\frac{(p - 1)(q - 1)}{2}$',
        '$\\frac{(p - 1)(q - 1)}{4}$',
      ],
      answerIndex: 1,
      explanation: 'The open rectangle $(0, p) \\times (0, q)$ has $(p - 1)(q - 1)$ interior lattice points, split evenly in half across the diagonal!',
    },
  },
  '7/thm-7.10': {
    toyExample: {
      title: 'Golden-Ratio Beatty Partition (φ and φ²)',
      setup: 'Since $\\frac{1}{\\phi} + \\frac{1}{\\phi^2} = 1$ with $\\phi \\approx 1.618$ and $\\phi^2 \\approx 2.618$:',
      math: ['B_\\phi = \\{1, 3, 4, 6, 8, 9, 11, \\dots\\}, \\qquad B_{\\phi^2} = \\{2, 5, 7, 10, 13, \\dots\\}'],
      result: 'Every positive integer $1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, \\dots$ lands in EXACTLY one sequence, with zero collisions and zero gaps!',
    },
    quickCheck: {
      question: 'Why must $\\alpha$ and $\\beta$ be IRRATIONAL in Beatty’s Theorem ($1/\\alpha + 1/\\beta = 1$)?',
      options: [
        'So that $\\lfloor k\\alpha \\rfloor$ is always positive',
        'So that $N/\\alpha$ and $N/\\beta$ are never integers, preventing collisions and gaps',
        'Because rational numbers cannot satisfy $1/\\alpha + 1/\\beta = 1$',
      ],
      answerIndex: 1,
      explanation: 'For rational $\\alpha = 2, \\beta = 2$, $B_2 = \\{2, 4, 6, \\dots\\}$ collides on EVERY even integer and skips every odd integer!',
    },
  },
  '7/thm-7.12': {
    toyExample: {
      title: 'Dirichlet Approximation of π with N = 7',
      setup: 'With denominator bound $N = 7$, Dirichlet promises $|q\\pi - p| < 1/7$:',
      math: ['q = 7, \\; p = 22: \\quad |7\\pi - 22| \\approx 0.00885 < \\frac{1}{7} \\implies \\left|\\pi - \\frac{22}{7}\\right| < \\frac{1}{49}'],
      result: 'That is why $22/7$ is shockingly accurate: Pigeonhole on fractional parts forces far better than $1/(2q)$ accuracy!',
    },
    quickCheck: {
      question: 'In Dirichlet’s Approximation Theorem, how many boxes partition $[0, 1)$ when testing multiples $0, \\alpha, 2\\alpha, \\dots, N\\alpha$?',
      options: ['$N$ boxes of width $1/N$', '$N + 1$ boxes', '$2N$ boxes'],
      answerIndex: 0,
      explanation: 'Placing $N + 1$ fractional parts into $N$ subintervals of length $1/N$ forces two into the same box, so their difference lands within $1/N$ of an integer!',
    },
  },
  '7/thm-7.4': {
    whyItWorks:
      'To count $p$-factors inside $n!$, slice horizontal rows by powers $p, p^2, p^3, \\dots$: every multiple of $p^k$ contributes an extra $1$, and Nesting Collapse $m_k = \\lfloor m_{k-1}/p \\rfloor$ lets you iteratively divide the previous quotient by $p$ instead of computing huge powers!',
    toyExample: {
      title: 'Compute v₃(100!) by Iterated Nesting Collapse',
      setup: 'Keep dividing by $3$ and taking floors until hitting $0$:',
      math: [
        '\\lfloor 100/3 \\rfloor = 33 \\xrightarrow{/3} 11 \\xrightarrow{/3} 3 \\xrightarrow{/3} 1 \\xrightarrow{/3} 0',
        'v_3(100!) = 33 + 11 + 3 + 1 = 48',
      ],
      result: 'Four tiny integer divisions find the exact power of $3$ dividing $100!$!',
    },
    quickCheck: {
      question: 'What is the highest power of $5$ dividing $125!$ ($v_5(125!)$)?',
      options: ['$25$', '$30$', '$31$'],
      answerIndex: 2,
      explanation: '$\\lfloor 125/5 \\rfloor + \\lfloor 25/5 \\rfloor + \\lfloor 5/5 \\rfloor = 25 + 5 + 1 = 31$.',
    },
  },
  '7/lem-7.6': {
    whyItWorks:
      'Reflecting a real number $u = x/p$ to $1 - u$ flips fractional parts: $\\lfloor u \\rfloor + \\lfloor 1 - u \\rfloor$ is $0$ whenever $u$ is non-integer (the two remainders sum to $1$) and $1$ when $u \\in \\mathbb{Z}$ (zero remainders!). Multiplying by $p$ pairs every opposite ray inside Gauss’s rectangle!',
    toyExample: {
      title: 'Check Symmetry Pair on p = 5, q = 7',
      setup: 'Pair column $k = 2$ with its mirror column $7 - 2 = 5$:',
      math: ['\\left\\lfloor \\frac{2 \\cdot 5}{7} \\right\\rfloor + \\left\\lfloor \\frac{5 \\cdot 5}{7} \\right\\rfloor = \\left\\lfloor \\frac{10}{7} \\right\\rfloor + \\left\\lfloor \\frac{25}{7} \\right\\rfloor = 1 + 3 = 4 = p - 1'],
      result: 'Wait: because $7 \\nmid 10$, the mirror column drops from $5$ down to $4$, whereas when $q \\mid kp$ the sum hits $p$!',
    },
    quickCheck: {
      question: 'When $q \\nmid kp$, what does $\\left\\lfloor \\frac{kp}{q} \\right\\rfloor + \\left\\lfloor \\frac{(q - k)p}{q} \\right\\rfloor$ equal?',
      options: ['$p$', '$p - 1$', '$q - 1$'],
      answerIndex: 1,
      explanation: 'Since $kp/q$ is NOT an integer, the two fractional parts sum to $1$, making the sum of floors equal to $\\frac{kp + (q-k)p}{q} - 1 = p - 1$.',
    },
  },
  '7/thm-7.8': {
    whyItWorks:
      'Instead of looping over each integer $k \\le n$ and finding its divisors $d \\mid k$, swap the order of summation: fix divisor $d$ first and count how many multiples $k = md \\le n$ exist (literally $\\lfloor n/d \\rfloor$ multiples)!',
    toyExample: {
      title: 'Sum τ(1) + τ(2) + ⋯ + τ(6) by Swapping Sums',
      setup: 'Instead of summing divisors per number ($1+2+2+3+2+4$), sum $\\lfloor 6/d \\rfloor$ per divisor $d$:',
      math: ['\\sum_{d=1}^6 \\left\\lfloor \\frac{6}{d} \\right\\rfloor = 6 + 3 + 2 + 1 + 1 + 1 = 14 = \\sum_{k=1}^6 \\tau(k)'],
      result: 'Counting multiples $\\lfloor n/d \\rfloor$ transforms divisor statistics into fast floor sums!',
    },
    quickCheck: {
      question: 'What does $\\sum_{k=1}^{10} \\tau(k)$ equal using Theorem 7.8?',
      options: [
        '$\\sum_{d=1}^{10} \\lfloor 10/d \\rfloor = 10 + 5 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 = 27$',
        '$10 \\cdot \\tau(10) = 40$',
        '$20$',
      ],
      answerIndex: 0,
      explanation: 'By swapping the double sum $\\sum_{k=1}^n \\sum_{d \\mid k} 1 = \\sum_{d=1}^n \\lfloor n/d \\rfloor$, adding the ten floors gives $27$.',
    },
  },
  '7/thm-7.9': {
    toyExample: {
      title: 'Count All Pairs dq ≤ 12 via Wing Reflection (s = 3)',
      setup: 'With $s = \\lfloor \\sqrt{12} \\rfloor = 3$, double one wing $\\sum_{d=1}^3 \\lfloor 12/d \\rfloor$ and subtract $s^2$:',
      math: ['\\sum_{k=1}^{12} \\tau(k) = 2(12 + 6 + 4) - 3^2 = 2(22) - 9 = 44 - 9 = 35'],
      result: 'Only $3$ terms needed instead of $12$, and immediately $\\sum_{k=1}^{12} \\tau(k) \\equiv 3 \\equiv 1 \\pmod{2}$!',
    },
    quickCheck: {
      question: 'Modulo $2$, what is $\\sum_{k=1}^{50} \\tau(k) \\bmod 2$ using Dirichlet’s parity corollary?',
      options: ['$0$', '$1$ (since $\\lfloor \\sqrt{50} \\rfloor = 7$ is odd)', '$2$'],
      answerIndex: 1,
      explanation: 'Wait: $\\sum_{k=1}^n \\tau(k) = 2W - s^2 \\equiv s^2 \\equiv s \\pmod{2}$, and $s = \\lfloor \\sqrt{50} \\rfloor = 7$ is odd!',
    },
  },
  '7/thm-7.11': {
    whyItWorks:
      'Pairing $\\alpha = a + \\sqrt{b}$ with $\\beta = a - \\sqrt{b}$ makes all odd radicals cancel in $S_n = \\alpha^n + \\beta^n \\in 2\\mathbb{Z}$! Whenever $|\\beta| < 1$, $\\beta^n$ shrinks into $(-1, 1)$, locking $\\alpha^n = S_n - \\beta^n$ right next to an even integer so its floor and fractional part can be read off on sight!',
    toyExample: {
      title: 'Pin ⌊(2 + √3)³⌋ and Track Fractional Part Tendency',
      setup: 'Here $\\alpha = 2 + \\sqrt{3}$ and $0 < \\beta = 2 - \\sqrt{3} \\approx 0.268 < 1$, so $S_n = \\alpha^n + \\beta^n$ satisfies $S_0 = 2, S_1 = 4, S_{n+2} = 4S_{n+1} - S_n$:',
      math: [
        'S_2 = 4(4) - 2 = 14, \\qquad S_3 = 4(14) - 4 = 52',
        '\\lfloor (2 + \\sqrt{3})^3 \\rfloor = S_3 - 1 = 51, \\qquad \\{(2 + \\sqrt{3})^3\\} = 1 - (2 - \\sqrt{3})^3 \\approx 0.9808',
      ],
      result: 'Zero binomial radicals computed by hand: recurrence $S_n$ plus $0 < \\beta^n < 1$ hands us exact floor $51$ and proves $(2 + \\sqrt{3})^n$ approaches $1^-$ geometrically!',
    },
    quickCheck: {
      question: 'For $\\alpha = 3 + \\sqrt{5}$ ($\\beta = 3 - \\sqrt{5} \\in (0, 1)$), what is $\\lfloor \\alpha^n \\rfloor$ in terms of $S_n = \\alpha^n + \\beta^n$?',
      options: ['$S_n$', '$S_n - 1$', '$S_n + 1$'],
      answerIndex: 1,
      explanation: 'Because $0 < \\beta^n < 1$, subtracting $\\beta^n$ pulls $\\alpha^n = S_n - \\beta^n$ into $(S_n - 1, S_n)$, so its floor is ALWAYS $S_n - 1$!',
    },
  },
  '7/l2.1': {
    whyItWorks:
      'Every non-square $n$ sits in either the lower half $[k^2 + 1, k^2 + k]$ or the upper half $[k^2 + k + 1, (k+1)^2 - 1]$ of its square block. From upper offset $t$, one step jumps to $(k+1)^2 + (t - 1)$ in the next lower half, and a second step lands in the next upper half with offset strictly shrunk to $t - 1$!',
    toyExample: {
      title: 'Watch Offset t Shrink from n = 15 (k = 3, t = 3) to 36',
      setup: 'Start at $15 = 3^2 + 3 + 3$ (upper half, $k = 3, t = 3$); step length is $\\lfloor \\sqrt{n} \\rfloor$:',
      math: [
        '15 \\xrightarrow{+3} 18\\; (4^2 + 2) \\xrightarrow{+4} 22\\; (4^2 + 4 + 2,\\; t=2)',
        '22 \\xrightarrow{+4} 26\\; (5^2 + 1) \\xrightarrow{+5} 31\\; (5^2 + 5 + 1,\\; t=1) \\xrightarrow{+5} 36 = 6^2!',
      ],
      result: 'Every 2 steps drops $t$ by $1$, reaching a perfect square in exact $2t - 1 = 5$ steps!',
    },
    quickCheck: {
      question: 'Starting from $n = 22 = 4^2 + 4 + 2$ (upper half with $t = 2$), how many applications of $f(n) = n + \\lfloor \\sqrt{n} \\rfloor$ hit a perfect square?',
      options: ['$2$ steps', '$2t - 1 = 3$ steps ($22 \\to 26 \\to 31 \\to 36$)', '$5$ steps'],
      answerIndex: 1,
      explanation: 'At upper offset $t$, Well-Ordering terminates in $2t - 1 = 2(2) - 1 = 3$ exact steps: $22 + 4 = 26$, $26 + 5 = 31$, $31 + 5 = 36 = 6^2$!',
    },
  },
};
