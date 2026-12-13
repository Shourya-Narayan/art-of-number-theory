import type { LearningAidEntry } from '../learningAids';

export const CH01_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 1: DIVISIBILITY, EUCLID & LINEAR DIOPHANTINE
  // =========================================================================
  '1/bridge-1.0': {
    toyExample: {
      title: 'Kill n in gcd(2n + 3, 5n + 7)',
      setup: 'Suppose $d$ divides both $2n + 3$ and $5n + 7$. Match the $n$-coefficients and subtract:',
      math: [
        '5(2n + 3) - 2(5n + 7) = (10n + 15) - (10n + 14) = 1',
      ],
      result: 'Since $d \\mid 1$, we get $\\gcd(2n + 3, 5n + 7) = 1$ for EVERY integer $n$, without testing a single value!',
    },
    quickCheck: {
      question: 'Which statement about divisibility and remainders is TRUE?',
      options: [
        '$0 \\mid 7$ is true because $0$ divides every integer',
        '$7 \\mid 0$ is true, and dividing $-17$ by $5$ gives remainder $+3$',
        'Dividing $-17$ by $5$ gives quotient $-3$ and remainder $-2$',
      ],
      answerIndex: 1,
      explanation: 'Since $0 = 7 \\cdot 0$, every nonzero integer divides $0$. In the Division Algorithm, remainders must satisfy $0 \\le r < 5$, so $-17 = 5(-4) + 3$.',
    },
  },
  '1/bridge-1.1': {
    toyExample: {
      title: 'Infinite Descent on √2 = a/b',
      setup: 'Assume $\\sqrt{2} = a/b$ with minimal positive denominator $b$:',
      math: [
        'a^2 = 2b^2 \\implies a = 2a_1 \\implies 4a_1^2 = 2b^2 \\implies b = 2b_1 \\implies \\sqrt{2} = \\frac{a_1}{b_1}',
      ],
      result: 'We built a strictly smaller positive denominator $0 < b_1 = b/2 < b$, contradicting Well-Ordering!',
    },
    quickCheck: {
      question: 'Why does the Well-Ordering Principle fail for the open interval $(0, 1) \\subset \\mathbb{R}$?',
      options: [
        'Because $(0, 1)$ is empty',
        'Because $(0, 1)$ contains negative numbers',
        'Because for any $x \\in (0, 1)$, $x/2$ is strictly smaller and still in $(0, 1)$',
      ],
      answerIndex: 2,
      explanation: 'WOP requires a discrete lower-bounded set like $\\mathbb{Z}_{\\ge 0}$. In $(0, 1)$ you can halve forever ($1/2, 1/4, 1/8, \\dots$) without ever hitting a minimum.',
    },
  },
  '1/def-1.1': {
    whyItWorks:
      'Because nonnegative integers are spaced 1 unit apart and cannot go below 0, any nonempty pile of them must have a bottom element, giving us both Strong Induction and Infinite Descent.',
    toyExample: {
      title: 'Smallest Positive Linear Combination of 6 and 9',
      setup: 'Consider $S = \\{6x + 9y > 0 : x, y \\in \\mathbb{Z}\\}$:',
      math: ['6(-1) + 9(1) = 3 \\in S, \\qquad 3 \\mid (6x + 9y) \\implies \\min(S) = 3'],
      result: 'Every element of $S$ is a positive multiple of $3$, so Well-Ordering picks out $3 = \\gcd(6, 9)$ cleanly!',
    },
    quickCheck: {
      question: 'Which set is GUARANTEED to have a smallest element by the Well-Ordering Principle?',
      options: [
        'The set of all negative integers $\\{-1, -2, -3, \\dots\\}$',
        'The set of all positive multiples of $7$ exceeding $100$',
        'The set of all positive rational numbers $p/q > 0$',
      ],
      answerIndex: 1,
      explanation: 'Positive multiples of $7$ above $100$ form a nonempty subset of $\\mathbb{Z}_{\\ge 0}$, so WOP guarantees a least element (namely $105$).',
    },
  },
  '1/thm-1.2': {
    whyItWorks:
      'Because any nonempty subset of $\\mathbb{Z}_{\\ge 0}$ has a smallest member, any hypothetical counterexample set would contain a FIRST counterexample $m$: strong induction already secures every case before $m$, making a failure at $m$ impossible.',
    toyExample: {
      title: 'Why $n = ab$ Needs Strong Induction',
      setup: 'Prove every integer $n \\ge 2$ is divisible by a prime by checking $n = 12$:',
      math: ['12 = 3 \\cdot 4 \\quad (2 \\le 3 < 12 \\text{ and } 2 \\le 4 < 12) \\implies 3 \\text{ is prime (or } 4 = 2\\cdot 2 \\text{ has prime } 2\\text{)}'],
      result: 'Knowing only $P(11)$ gives zero leverage on $12$; Strong Induction hands you BOTH $P(3)$ and $P(4)$ automatically!',
    },
    quickCheck: {
      question: 'To prove by the Archimedean Property that $na \\ge b$ for some $n \\ge 1$, which set is tested under Well-Ordering?',
      options: [
        '$S = \\{b - na > 0 : n \\in \\mathbb{Z}_{>0}\\}$ (assuming $na < b$ for all $n$)',
        '$S = \\{na - b : n \\in \\mathbb{Z}\\}$ (all positive and negative integers)',
        '$S = \\{b / (na) : n \\in \\mathbb{Z}_{>0}\\}$',
      ],
      answerIndex: 0,
      explanation: 'Under the contradiction assumption $na < b$ for all $n$, $S = \\{b - na\\}$ lies in $\\mathbb{Z}_{>0}$, so its minimum $b - n_0 a$ is immediately beaten by $b - (n_0 + 1)a$.',
    },
  },
  '1/thm-1.3': {
    whyItWorks:
      'Stepping backwards from $a$ in jumps of size $b$ eventually drops you into the window $[0, b - 1]$, and because that window is strictly narrower than one jump $b$, you can only land in ONE spot.',
    toyExample: {
      title: 'Division Algorithm on Positive vs. Negative Inputs',
      setup: 'Compare dividing $+23$ and $-23$ by $b = 6$:',
      math: ['23 = 6(3) + 5 \\quad (0 \\le 5 < 6), \\qquad -23 = 6(-4) + 1 \\quad (0 \\le 1 < 6)'],
      result: 'For $-23$, go one step PAST $-18$ down to $-24$, then step UP by $+1$ so the remainder stays nonnegative!',
    },
    quickCheck: {
      question: 'What are the unique quotient $q$ and remainder $r$ when dividing $a = -19$ by $b = 4$?',
      options: [
        '$q = -4,\\; r = -3$',
        '$q = -5,\\; r = 1$',
        '$q = -4,\\; r = 3$',
      ],
      answerIndex: 1,
      explanation: 'Check: $4(-5) + 1 = -20 + 1 = -19$, and $0 \\le 1 < 4$. Remainder $-3$ violates $r \\ge 0$.',
    },
  },
  '1/def-1.4': {
    whyItWorks:
      'Writing $a \\mid b$ as $b = ac$ keeps everything inside the integers, so you never accidentally introduce fractions or cancel a factor before coprimality allows it.',
    toyExample: {
      title: 'Testing $0$, Negatives, and Non-Divisibility',
      setup: 'Check three classic edge cases of the definition $b = ac$:',
      math: ['0 = 5 \\cdot 0 \\implies 5 \\mid 0, \\qquad -18 = (-6) \\cdot 3 \\implies (-6) \\mid (-18), \\qquad 4 \\nmid 14 \\; (14/4 \\notin \\mathbb{Z})'],
      result: 'Zero is divisible by every nonzero integer, signs never affect divisibility, and $a \\mid b$ always puts the divisor on the LEFT!',
    },
    quickCheck: {
      question: 'Which statement is ALWAYS true for every nonzero integer $a$?',
      options: [
        '$0 \\mid a$',
        '$a \\mid 0$',
        'If $a \\mid bc$, then $a \\mid b$ or $a \\mid c$',
      ],
      answerIndex: 1,
      explanation: 'Since $0 = a \\cdot 0$, $a \\mid 0$ always holds. Meanwhile $0 \\mid a$ is false for $a \\neq 0$, and $6 \\mid 4 \\cdot 3$ shows $a \\mid bc$ fails without coprimality.',
    },
  },
  '1/thm-1.5': {
    whyItWorks:
      'Writing $a \\mid b$ as $b = ak$ turns divisibility into multiplication, so transitivity, linear combinations, and size bounds ($|a| \\le |b|$ for $b \\neq 0$) follow immediately from ordinary integer arithmetic.',
    toyExample: {
      title: 'Using Size Bound to Trap Unknown Divisors',
      setup: 'Suppose $n + 2$ divides $n + 10$ for a positive integer $n$:',
      math: ['(n + 2) \\mid \\bigl((n + 10) - (n + 2)\\bigr) = 8 \\implies n + 2 \\in \\{4, 8\\} \\implies n \\in \\{2, 6\\}'],
      result: 'Subtracting killed $n$, and the size bound $n + 2 \\le 8$ instantly reduced infinitely many integers down to $n = 2, 6$!',
    },
    quickCheck: {
      question: 'If $d \\mid (3n + 4)$ and $d \\mid (n + 1)$, what MUST $d$ divide?',
      options: [
        '$d \\mid 1$, so $d = \\pm 1$',
        '$d \\mid 3$, so $d \\in \\{\\pm 1, \\pm 3\\}$',
        '$d \\mid 4$, so $d \\in \\{\\pm 1, \\pm 2, \\pm 4\\}$',
      ],
      answerIndex: 0,
      explanation: 'Compute $(3n + 4) - 3(n + 1) = 1$. Any common divisor $d$ divides this linear combination, so $d \\mid 1$.',
    },
  },
  '1/def-1.6': {
    whyItWorks:
      'Every common divisor of $a$ and $b$ lies in $[-\\max(|a|,|b|), \\max(|a|,|b|)]$, so the greatest common divisor always exists; distinguishing mutual from pairwise coprimality guards against subtle overlap of primes across $3+$ numbers.',
    toyExample: {
      title: 'Mutually vs. Pairwise Coprime on (6, 10, 15)',
      setup: 'Compare the overall GCD against all pairwise GCDs of $6, 10, 15$:',
      math: ['\\gcd(6, 10, 15) = 1, \\qquad \\gcd(6, 10) = 2,\\quad \\gcd(10, 15) = 5,\\quad \\gcd(6, 15) = 3'],
      result: 'Although $6, 10, 15$ all divide $30$, their product $900$ does NOT divide $30$ because they are only mutually coprime, not pairwise coprime!',
    },
    quickCheck: {
      question: 'What is $\\gcd(0, -14)$ according to Definition 1.6?',
      options: ['$-14$', '$0$', '$14$'],
      answerIndex: 2,
      explanation: 'Every nonzero integer divides $0$, so the common divisors of $0$ and $-14$ are all divisors of $-14$, whose greatest positive element is $|-14| = 14$.',
    },
  },
  '1/thm-1.7': {
    whyItWorks:
      'Every step of Euclid’s algorithm replaces a pair by a linear combination of the same two numbers, so tracing those steps backwards expresses $\\gcd(a, b)$ directly as $ax + by$.',
    toyExample: {
      title: 'Bézout Combination for (15, 11)',
      setup: 'Find integers $x, y$ such that $15x + 11y = \\gcd(15, 11) = 1$:',
      math: ['15 = 1(11) + 4, \\quad 11 = 2(4) + 3, \\quad 4 = 1(3) + 1 \\implies 1 = 15(3) + 11(-4)'],
      result: 'Check: $15(3) + 11(-4) = 45 - 44 = 1$, proving $\\gcd(15, 11) = 1$ in a single equation!',
    },
    quickCheck: {
      question: 'If $6x + 10y = 14$ has an integer solution, what does Bézout’s Theorem guarantee about $\\gcd(6, 10)$?',
      options: [
        '$\\gcd(6, 10)$ must equal $14$',
        '$\\gcd(6, 10)$ must divide $14$',
        '$6$ and $10$ must be coprime',
      ],
      answerIndex: 1,
      explanation: 'The set of integer values of $ax + by$ is ALL multiples of $d = \\gcd(a, b)$. Here $d = 2$ divides $14$, so solutions exist (even though $d \\neq 14$).',
    },
  },
  '1/thm-1.8': {
    whyItWorks:
      'When $\\gcd(a, b) = 1$, multiplying Bézout’s identity $ax + by = 1$ by $c$ produces $acx + bcy = c$: if $a$ divides $bc$, then $a$ divides BOTH terms on the left and is forced to divide $c$!',
    toyExample: {
      title: 'Why Coprimality Is Essential in Euclid’s Lemma',
      setup: 'Compare $4 \\mid (2 \\cdot 6)$ against $5 \\mid (3 \\cdot 10)$:',
      math: ['4 \\mid 12 \\text{ yet } 4 \\nmid 2 \\text{ and } 4 \\nmid 6 \\; (\\gcd(4, 2) = 2 > 1); \\qquad 5 \\mid 30,\\; \\gcd(5, 3) = 1 \\implies 5 \\mid 10'],
      result: 'When $\\gcd(a, b) > 1$, $a$ can split its factors across $b$ and $c$; coprimality blocks splitting completely!',
    },
    quickCheck: {
      question: 'Suppose $6 \\mid 15k$ for an integer $k$. What is the strongest divisibility conclusion about $k$?',
      options: [
        '$6 \\mid k$',
        '$2 \\mid k$',
        '$3 \\mid k$',
      ],
      answerIndex: 1,
      explanation: 'Divide both $6$ and $15$ by $\\gcd(6, 15) = 3$: $6 \\mid 15k \\iff 2 \\mid 5k$. Since $\\gcd(2, 5) = 1$, Euclid’s Lemma forces $2 \\mid k$ (test $k = 2$: $6 \\mid 30$!).',
    },
  },
  '1/lem-1.9': {
    whyItWorks:
      'Every integer dividing both $a$ and $b$ also divides $a - kb$, and every integer dividing $b$ and $a - kb$ reconstructs $a = (a - kb) + kb$, so the two pairs share the exact same set of common divisors!',
    toyExample: {
      title: 'Kill n Instantly in gcd(3n + 7, n + 2)',
      setup: 'Subtract $3(n + 2)$ from the first argument without changing the GCD:',
      math: ['\\gcd(3n + 7,\\; n + 2) = \\gcd\\bigl((3n + 7) - 3(n + 2),\\; n + 2\\bigr) = \\gcd(1,\\; n + 2) = 1'],
      result: 'Because $k = 3$ is valid for EVERY integer $n$, one subtraction drops a variable GCD straight to $1$!',
    },
    quickCheck: {
      question: 'Using Lemma 1.9, what does $\\gcd(10n + 3,\\; 2n + 1)$ simplify to after subtracting $5(2n + 1)$?',
      options: [
        '$\\gcd(2n + 1,\\; 2)$',
        '$\\gcd(2n + 1,\\; 3)$',
        '$\\gcd(2n + 1,\\; 5)$',
      ],
      answerIndex: 0,
      explanation: '$(10n + 3) - 5(2n + 1) = -2$, and $\\gcd(2n + 1, -2) = \\gcd(2n + 1, 2) = 1$ (since $2n + 1$ is odd).',
    },
  },
  '1/thm-1.10': {
    whyItWorks:
      'Subtracting any multiple of $b$ from $a$ never changes the set of common divisors, so replacing $(a, b)$ with $(b, r)$ shrinks the numbers rapidly while preserving $\\gcd(a, b)$ untouched until the remainder hits $0$.',
    toyExample: {
      title: 'Three-Step Euclidean Collapse of gcd(252, 105)',
      setup: 'Repeatedly replace the larger number by its remainder modulo the smaller:',
      math: ['252 = 2(105) + 42 \\implies 105 = 2(42) + 21 \\implies 42 = 2(21) + 0'],
      result: 'The last nonzero remainder is $21$, so $\\gcd(252, 105) = 21$ without factoring either number!',
    },
    quickCheck: {
      question: 'In Euclid’s algorithm, which step gives $\\gcd(a, b)$?',
      options: [
        'The first quotient $q_1$',
        'The last NONZERO remainder',
        'The sum of all remainders',
      ],
      answerIndex: 1,
      explanation: 'Each step preserves $\\gcd(r_{k-1}, r_k)$. When $r_{m+1} = 0$, $\\gcd(r_m, 0) = r_m$, the last nonzero remainder.',
    },
  },
  '1/thm-1.11': {
    whyItWorks:
      'Multiplying $a$ and $b$ counts every shared prime factor TWICE; dividing by $\\gcd(a, b)$ removes the duplicate overlap once, leaving the exact smallest common multiple $\\operatorname{lcm}(a, b)$.',
    toyExample: {
      title: 'Verify gcd · lcm = ab on (12, 18)',
      setup: 'Compute both values for $a = 12$ and $b = 18$:',
      math: ['\\gcd(12, 18) = 6, \\qquad \\operatorname{lcm}(12, 18) = \\frac{12 \\cdot 18}{6} = 36'],
      result: 'Check: $6 \\times 36 = 216 = 12 \\times 18$, and $\\operatorname{lcm}$ is instant once Euclid gives $\\gcd$!',
    },
    quickCheck: {
      question: 'Two positive integers $a, b$ satisfy $\\gcd(a, b) = 4$ and $ab = 480$. What is $\\operatorname{lcm}(a, b)$?',
      options: ['$120$', '$60$', '$240$'],
      answerIndex: 0,
      explanation: 'By Theorem 1.11, $\\operatorname{lcm}(a, b) = ab / \\gcd(a, b) = 480 / 4 = 120$.',
    },
  },
  '1/thm-1.12': {
    whyItWorks:
      'Once you find ONE point $(x_0, y_0)$ on the line $ax + by = c$, moving to any other integer point means adding $+b/d$ to $x$ and subtracting $-a/d$ from $y$ so the net change $a(b/d) + b(-a/d) = 0$ cancels perfectly.',
    toyExample: {
      title: 'All Solutions of 6x + 15y = 21',
      setup: 'First divide through by $d = \\gcd(6, 15) = 3$ to get $2x + 5y = 7$:',
      math: ['(x_0, y_0) = (1, 1) \\implies (x, y) = (1 + 5t,\\; 1 - 2t) \\qquad (t \\in \\mathbb{Z})'],
      result: 'Check $t = -1$: $(x, y) = (-4, 3)$ gives $6(-4) + 15(3) = -24 + 45 = 21$!',
    },
    quickCheck: {
      question: 'Which linear Diophantine equation has NO integer solutions?',
      options: [
        '$14x + 21y = 35$',
        '$12x + 18y = 25$',
        '$9x - 4y = 1$',
      ],
      answerIndex: 1,
      explanation: 'In $12x + 18y = 25$, $\\gcd(12, 18) = 6$, and $6 \\nmid 25$, so no integer pair $(x, y)$ can ever hit $25$.',
    },
  },
  '1/thm-1.13': {
    toyExample: {
      title: 'Chicken McNugget Coins: (3, 5)',
      setup: 'Find the largest unreachable total and total gap count for coins $a = 3, b = 5$:',
      math: ['g(3, 5) = 3 \\cdot 5 - 3 - 5 = 7, \\qquad \\#\\text{gaps} = \\frac{(3 - 1)(5 - 1)}{2} = 4'],
      result: 'The exact $4$ unreachable positive integers are $\\{1, 2, 4, 7\\}$; every integer $\\ge 8$ can be made!',
    },
    quickCheck: {
      question: 'Using only $4$-cent and $7$-cent stamps, what is the largest postage amount you CANNOT form?',
      options: ['$17$', '$18$', '$21$'],
      answerIndex: 0,
      explanation: 'Since $\\gcd(4, 7) = 1$, Frobenius gives $g(4, 7) = 4 \\cdot 7 - 4 - 7 = 28 - 11 = 17$. (Check: $18 = 4 + 7 + 7$.)',
    },
  },
  '1/thm-1.15': {
    whyItWorks:
      'Take the smallest positive integer $d$ in a nonempty additive subgroup $I$. Dividing any other $x \\in I$ by $d$ leaves a remainder $r = x - qd \\in I$ with $0 \\le r < d$, which MUST be $0$ by minimality of $d$!',
    toyExample: {
      title: 'Generator of the Ideal Generated by 18 and 30',
      setup: 'Consider $I = \\{18x + 30y : x, y \\in \\mathbb{Z}\\}$:',
      math: ['\\min(I \\cap \\mathbb{Z}_{>0}) = \\gcd(18, 30) = 6 \\implies I = 6\\mathbb{Z}'],
      result: 'Every combination of $18$ and $30$ is simply a multiple of $6$, and every multiple of $6$ is reachable!',
    },
    quickCheck: {
      question: 'Suppose $I \\subseteq \\mathbb{Z}$ is closed under subtraction and contains $12$ and $20$. What MUST be true about the positive generator $d$ of $I$?',
      options: [
        '$d$ must divide $\\gcd(12, 20) = 4$',
        '$d$ must be a multiple of $\\operatorname{lcm}(12, 20) = 60$',
        '$d$ must equal $8$',
      ],
      answerIndex: 0,
      explanation: 'By Theorem 1.15, $I = d\\mathbb{Z}$. Since $12, 20 \\in d\\mathbb{Z}$, $d$ divides both $12$ and $20$, hence $d \\mid 4$ (so $I$ is $4\\mathbb{Z}$, $2\\mathbb{Z}$, or $\\mathbb{Z}$).',
    },
  },
  '1/lem-1.16': {
    whyItWorks:
      'Coprime-factor elimination $\\gcd(xz, y) = \\gcd(z, y)$ (when $\\gcd(x, y) = 1$) works because no common divisor of $y$ and $z$ can hide inside $x$; you can strip any coprime multiplier out of a $\\gcd$ for free.',
    toyExample: {
      title: 'Strip Powers of 2 Inside gcd(360, 75)',
      setup: 'Notice $360 = 8 \\cdot 45$ and $\\gcd(8, 75) = 1$:',
      math: ['\\gcd(8 \\cdot 45,\\; 75) = \\gcd(45,\\; 75) = 15'],
      result: 'Dropping the coprime factor $8$ immediately turns a bulky GCD into $\\gcd(45, 75) = 15$!',
    },
    quickCheck: {
      question: 'If $\\gcd(a, b) = 1$, what are ALL possible values of $\\gcd(a + b,\\; a^2 - ab + b^2)$?',
      options: [
        '$\\{1, 2\\}$',
        '$\\{1, 3\\}$',
        'Only $\\{1\\}$',
      ],
      answerIndex: 1,
      explanation: 'Since $a^2 - ab + b^2 = (a + b)^2 - 3ab$ and $\\gcd(a + b, ab) = 1$, stripping $ab$ leaves $\\gcd(a + b, 3) \\in \\{1, 3\\}$.',
    },
  },
  '1/lem-1.17': {
    whyItWorks:
      'Writing $a^{qn+r} - b^{qn+r} = a^r(a^{qn} - b^{qn}) + b^{qn}(a^r - b^r)$ isolates a clean multiple of $a^n - b^n$ and a remainder scaled by coprime $b^{qn}$, moving Euclid’s algorithm straight into the exponents!',
    toyExample: {
      title: 'Collapse gcd(2¹² − 1, 2⁸ − 1) in One Line',
      setup: 'Apply Lemma 1.17 directly to the exponents $12$ and $8$:',
      math: ['\\gcd(2^{12} - 1,\\; 2^8 - 1) = 2^{\\gcd(12, 8)} - 1 = 2^4 - 1 = 15'],
      result: 'Check directly: $\\gcd(4095, 255) = 15$, without factoring $4095$!',
    },
    quickCheck: {
      question: 'What is $\\gcd(3^{15} - 1,\\; 3^{10} - 1)$?',
      options: [
        '$3^5 - 1 = 242$',
        '$3^2 - 1 = 8$',
        '$3^{15-10} + 1 = 244$',
      ],
      answerIndex: 0,
      explanation: 'By Lemma 1.17 with $a = 3, b = 1$, $\\gcd(3^{15} - 1, 3^{10} - 1) = 3^{\\gcd(15, 10)} - 1 = 3^5 - 1 = 242$.',
    },
  },
  '1/lem-1.18': {
    whyItWorks:
      'Every pair of adjacent Fibonacci numbers is coprime, and $F_{u+v} = F_{u-1}F_v + F_u F_{v+1}$ drops $F_u F_{v+1}$ modulo $F_u$ before stripping coprime $F_{u-1}$, running Euclidean descent directly on the Fibonacci indices!',
    toyExample: {
      title: 'Compute gcd(F₁₂, F₈) Without Listing Large Terms',
      setup: 'Use $\\gcd(F_m, F_n) = F_{\\gcd(m, n)}$ on $(m, n) = (12, 8)$:',
      math: ['\\gcd(F_{12}, F_8) = F_{\\gcd(12, 8)} = F_4 = 3 \\quad (\\text{check: } F_{12} = 144,\\; F_8 = 21,\\; \\gcd(144, 21) = 3)'],
      result: 'Index descent cuts $(144, 21)$ straight down to $F_4 = 3$ in one step!',
    },
    quickCheck: {
      question: 'Since $F_5 = 5$, for which indices $n \\ge 1$ is the Fibonacci number $F_n$ divisible by $5$?',
      options: [
        'Only when $n$ is a power of $5$',
        'Whenever $5 \\mid n$',
        'Only when $n$ is odd',
      ],
      answerIndex: 1,
      explanation: '$5 \\mid F_n \\iff F_5 \\mid F_n \\iff \\gcd(F_5, F_n) = F_5 \\iff F_{\\gcd(5, n)} = F_5 \\iff 5 \\mid n$.',
    },
  },
  '1/lem-1.19': {
    whyItWorks:
      'Modulo $an + b$, we have $an \\equiv -b$, so scaling $P(n)$ by $a^m$ clears every fraction in $P(-b/a)$ and eliminates $n$ completely; when $\\gcd(a, b) = 1$, factors of $a$ cannot divide $an + b$ and strip cleanly off the bound!',
    toyExample: {
      title: 'Bound gcd(n² + 1, 2n + 3) and Strip Powers of 2',
      setup: 'Multiply $P(n) = n^2 + 1$ by $a^2 = 4$ and substitute $2n \\equiv -3 \\pmod{2n + 3}$:',
      math: ['4(n^2 + 1) = (2n)^2 + 4 \\equiv (-3)^2 + 4 = 13 \\pmod{2n + 3} \\implies \\gcd(n^2 + 1,\\; 2n + 3) \\mid 13'],
      result: 'Because $\\gcd(2, 2n + 3) = 1$, multiplying by $4$ changed zero common divisors and bounded the GCD to $\\{1, 13\\}$!',
    },
    quickCheck: {
      question: 'Evaluating $2^2 P(-3/2)$ for $P(n) = 2n^2 + n + 1$ and $2n + 3$ gives $R = 16$. Since $2n + 3$ is odd, what is the TRUE bound on $\\gcd(P(n), 2n + 3)$?',
      options: [
        'It can reach $16$',
        'It must divide $1$ (after stripping $2^4$ from $16$)',
        'It must equal $8$',
      ],
      answerIndex: 1,
      explanation: 'Since $\\gcd(2, 2n + 3) = 1$, every power of $2$ is stripped from $R = 16$, proving $\\gcd(2n^2 + n + 1, 2n + 3) = 1$ for all $n$!',
    },
  },
  '1/thm-1.20': {
    toyExample: {
      title: 'Worst-Case Input for 4 Euclidean Steps: (8, 5)',
      setup: 'Watch consecutive Fibonacci numbers $F_6 = 8, F_5 = 5$ force every quotient to be $1$:',
      math: ['8 = 1(5) + 3, \\quad 5 = 1(3) + 2, \\quad 3 = 1(2) + 1, \\quad 2 = 2(1) + 0'],
      result: 'It takes $4$ steps for $b = 5$ ($1$ digit), safely below Lamé’s cap of $5 \\times 1 = 5$ steps!',
    },
    quickCheck: {
      question: 'Which inputs make Euclid’s algorithm take the MAXIMUM possible number of steps for their size?',
      options: [
        'Powers of $2$, like $(2^n, 2^{n-1})$',
        'Consecutive Fibonacci numbers $(F_{n+1}, F_n)$',
        'Two consecutive odd primes',
      ],
      answerIndex: 1,
      explanation: 'Consecutive Fibonacci numbers force every quotient to be the smallest possible ($q_i = 1$), shrinking as slowly as possible.',
    },
  },
};
