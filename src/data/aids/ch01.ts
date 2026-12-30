import type { LearningAidEntry } from '../learningAids';

export const CH01_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 1: DIVISIBILITY, EUCLID & LINEAR DIOPHANTINE
  // =========================================================================
  '1/bridge-1.0': {
    toyExample: {
      title: 'Eliminating n in gcd(2n + 3, 5n + 7)',
      setup: 'Suppose $d$ divides both $2n + 3$ and $5n + 7$. Match the $n$-coefficients and subtract:',
      math: [
        '5(2n + 3) - 2(5n + 7) = (10n + 15) - (10n + 14) = 1',
      ],
      result: 'Since $d \\mid \\text{LHS} \\implies d \\mid \\text{RHS} \\implies d \\mid 1$, we obtain $\\gcd(2n + 3, 5n + 7) = 1$ for every integer $n$, without testing particular values.',
    },
    quickCheck: {
      question: 'Which statement about divisibility and remainders is true?',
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
      title: 'Infinite descent on √2 = a/b',
      setup: 'Assume $\\sqrt{2} = a/b$ with minimal positive denominator $b$:',
      math: [
        'a^2 = 2b^2 \\implies a = 2a_1 \\implies 4a_1^2 = 2b^2 \\implies b = 2b_1 \\implies \\sqrt{2} = \\frac{a_1}{b_1}',
      ],
      result: 'This constructs a strictly smaller positive denominator $0 < b_1 = b/2 < b$, contradicting Well-Ordering.',
    },
    quickCheck: {
      question: 'Why does the Well-Ordering Principle fail for the open interval $(0, 1) \\subset \\mathbb{R}$?',
      options: [
        'Because $(0, 1)$ is empty',
        'Because $(0, 1)$ contains negative numbers',
        'Because for any $x \\in (0, 1)$, $x/2$ is strictly smaller and still in $(0, 1)$',
      ],
      answerIndex: 2,
      explanation: 'Well-Ordering requires a discrete set bounded below, such as $\\mathbb{Z}_{\\ge 0}$. In $(0, 1)$, halving produces $1/2, 1/4, 1/8, \\dots$ indefinitely with no least element.',
    },
  },
  '1/def-1.1': {
    whyItWorks:
      'Because the nonnegative integers are discrete (spaced $1$ unit apart) and bounded below by $0$, any nonempty subset cannot decrease indefinitely and must contain a least element. This is the foundation for both Strong Induction and Infinite Descent.',
    toyExample: {
      title: 'Smallest positive linear combination of 6 and 9',
      setup: 'Consider $S = \\{6x + 9y > 0 : x, y \\in \\mathbb{Z}\\}$:',
      math: ['6(-1) + 9(1) = 3 \\in S, \\qquad 3 \\mid (6x + 9y) \\implies \\min(S) = 3'],
      result: 'Every element of $S$ is a positive multiple of $3$, so Well-Ordering selects $\\min(S) = 3 = \\gcd(6, 9)$.',
    },
    quickCheck: {
      question: 'Which set is guaranteed to have a smallest element by the Well-Ordering Principle?',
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
      'If a statement failed for some nonnegative integer, Well-Ordering would give a least counterexample $m$. Strong induction guarantees that every case smaller than $m$ holds, which forces the statement at $m$ as well and rules out any counterexample.',
    toyExample: {
      title: 'Why $n = ab$ needs strong induction',
      setup: 'Prove every integer $n \\ge 2$ is divisible by a prime by checking $n = 12$:',
      math: ['12 = 3 \\cdot 4 \\quad (2 \\le 3 < 12 \\text{ and } 2 \\le 4 < 12) \\implies 3 \\text{ is prime (or } 4 = 2\\cdot 2 \\text{ has prime } 2\\text{)}'],
      result: 'Knowing only $P(11)$ gives no information about $12$, whereas strong induction supplies both $P(3)$ and $P(4)$.',
    },
    quickCheck: {
      question: 'When proving by Strong Induction that every integer $n \\ge 2$ has a prime factor, why does the Weak Induction hypothesis $P(n - 1)$ fall short for a composite $n = ab$?',
      options: [
        'Because $a$ and $b$ satisfy $2 \\le a, b < n$ and are generally much smaller than $n - 1$, so you need $P(k)$ for all $k < n$',
        'Because $n - 1$ is always prime whenever $n$ is composite',
        'Because Strong Induction removes the need for a base case',
      ],
      answerIndex: 0,
      explanation: 'For $n = 12 = 3 \\cdot 4$, neither factor equals $n - 1 = 11$; Strong Induction supplies $P(k)$ for every integer $2 \\le k < n$.',
    },
  },
  '1/thm-1.2a': {
    whyItWorks:
      'Every step from $n$ to $n + 1$ shrinks the remaining gap $b - na$ by $a \\ge 1$. Because a nonempty set of positive integers cannot keep shrinking forever, the multiples $na$ must eventually reach or exceed $b$.',
    toyExample: {
      title: 'Overtaking $b = 100$ with step size $a = 7$',
      setup: 'Track the positive gaps $100 - 7n$ as $n$ increases:',
      math: ['100 - 7(14) = 2 > 0, \\qquad 100 - 7(15) = -5 \\le 0 \\implies 15 \\cdot 7 = 105 \\ge 100'],
      result: 'The smallest multiple overtaking $100$ is $n = 15$, right after the least positive gap $2$ drops below $0$ on the next step.',
    },
    quickCheck: {
      question: 'To prove by the Archimedean Property that $na \\ge b$ for some $n \\ge 1$, which set is tested under Well-Ordering?',
      options: [
        '$S = \\{b - na > 0 : n \\in \\mathbb{Z}_{>0}\\}$ (assuming $na < b$ for all $n$)',
        '$S = \\{na - b : n \\in \\mathbb{Z}\\}$ (all positive and negative integers)',
        '$S = \\{b / (na) : n \\in \\mathbb{Z}_{>0}\\}$',
      ],
      answerIndex: 0,
      explanation: 'Under the assumption $na < b$ for all $n$, the set $S = \\{b - na : n \\in \\mathbb{Z}_{>0}\\}$ lies in $\\mathbb{Z}_{>0}$, so its least element $b - n_0 a$ is strictly larger than $b - (n_0 + 1)a \\in S$.',
    },
  },
  '1/thm-1.2b': {
    whyItWorks:
      'Every step of Infinite Descent reduces a positive integer measure by at least $1$. Since a positive integer $x_0$ can decrease at most $x_0 - 1$ times before hitting $0$, any rule producing $0 < x_1 < x_0$ from every positive solution proves that no positive solution exists.',
    toyExample: {
      title: 'Halving the denominator of $\\sqrt{2}$',
      setup: 'Assuming $\\sqrt{2} = a / b$ with minimal positive denominator $b$:',
      math: ['a^2 = 2b^2 \\implies a = 2a_1 \\implies b^2 = 2a_1^2 \\implies b = 2b_1 \\implies 0 < b_1 < b \\; (\\bot)'],
      result: 'Both $a$ and $b$ must be even, producing a strictly smaller positive denominator $b_1 = b / 2 < b$.',
    },
    quickCheck: {
      question: 'In an Infinite Descent proof over $\\mathbb{Z}_{>0}$, what goes wrong if your descent step only guarantees $0 \\le x_1 < x_0$ instead of $0 < x_1 < x_0$?',
      options: [
        'Nothing changes because $0$ is smaller than $x_0$',
        'The sequence can hit $x_1 = 0$ and stop validly at a trivial solution instead of contradicting minimality',
        'Well-Ordering no longer applies to $x_0$',
      ],
      answerIndex: 1,
      explanation: 'Allowing $x_1 = 0$ permits a legitimate boundary/trivial solution (such as $(0, 0, 0)$ in $a^3 + 2b^3 + 4c^3 = 0$), so you must verify $x_1 > 0$ to contradict minimality in $\\mathbb{Z}_{>0}$.',
    },
  },
  '1/thm-1.3': {
    whyItWorks:
      'Shifting $a$ by integer multiples of $b$ lands inside the interval $[0, |b| - 1]$, and because that interval has width less than $|b|$, it can contain at most one integer of the form $a - qb$.',
    toyExample: {
      title: 'Division Algorithm on positive vs. negative inputs',
      setup: 'Compare dividing $+23$ and $-23$ by $b = 6$:',
      math: ['23 = 6(3) + 5 \\quad (0 \\le 5 < 6), \\qquad -23 = 6(-4) + 1 \\quad (0 \\le 1 < 6)'],
      result: 'For $-23$, step past $-18$ down to $-24$, then add $+1$ so that the remainder satisfies $0 \\le r < 6$.',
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
  '1/thm-1.5': {
    whyItWorks:
      'Rewriting $a \\mid b$ as $b = ak$ turns divisibility into integer multiplication, so transitivity, linear combinations, and size bounds ($|a| \\le |b|$ for $b \\neq 0$) follow directly from basic algebra in $\\mathbb{Z}$.',
    toyExample: {
      title: 'Using the size bound to narrow down divisors',
      setup: 'Suppose $n + 2$ divides $n + 10$ for a positive integer $n$:',
      math: ['(n + 2) \\mid \\bigl((n + 10) - (n + 2)\\bigr) = 8 \\implies n + 2 \\in \\{4, 8\\} \\implies n \\in \\{2, 6\\}'],
      result: 'Subtracting eliminates $n$, and the size bound $n + 2 \\le 8$ reduces infinitely many candidates to $n \\in \\{2, 6\\}$.',
    },
    quickCheck: {
      question: 'If $d \\mid (3n + 4)$ and $d \\mid (n + 1)$, what must $d$ divide?',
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
      'Every nonzero integer has only finitely many divisors, so intersecting the divisor lists of $a$ and $b$ yields a finite nonempty set with a unique maximum. With three or more numbers, common factors can appear inside individual pairs without dividing every entry at once, which is why pairwise coprimality is strictly stronger than mutual coprimality.',
    toyExample: {
      title: 'Mutually vs. pairwise coprime on (6, 10, 15)',
      setup: 'Compare the overall GCD against all pairwise GCDs of $6, 10, 15$:',
      math: ['\\gcd(6, 10, 15) = 1, \\qquad \\gcd(6, 10) = 2,\\quad \\gcd(10, 15) = 5,\\quad \\gcd(6, 15) = 3'],
      result: 'Although $6, 10,$ and $15$ each divide $30$, their product $900$ does not divide $30$ because they are mutually coprime rather than pairwise coprime.',
    },
    quickCheck: {
      question: 'What is $\\gcd(0, -14)$ according to Definition 1.6?',
      options: ['$-14$', '$0$', '$14$'],
      answerIndex: 2,
      explanation: 'Every nonzero integer divides $0$, so the common divisors of $0$ and $-14$ are all divisors of $-14$, whose greatest positive element is $|-14| = 14$.',
    },
  },
  '1/thm-1.7': {
    toyExample: {
      title: 'Bézout combination for (15, 11)',
      setup: 'Find integers $x, y$ such that $15x + 11y = \\gcd(15, 11) = 1$:',
      math: ['15 = 1(11) + 4, \\quad 11 = 2(4) + 3, \\quad 4 = 1(3) + 1 \\implies 1 = 15(3) + 11(-4)'],
      result: 'Checking gives $15(3) + 11(-4) = 45 - 44 = 1$, certifying $\\gcd(15, 11) = 1$ in a single identity.',
    },
    quickCheck: {
      question: 'If $6x + 10y = 14$ has an integer solution, what does Bézout’s Theorem guarantee about $\\gcd(6, 10)$?',
      options: [
        '$\\gcd(6, 10)$ must equal $14$',
        '$\\gcd(6, 10)$ must divide $14$',
        '$6$ and $10$ must be coprime',
      ],
      answerIndex: 1,
      explanation: 'The set of values taken by $ax + by$ over $x, y \\in \\mathbb{Z}$ consists of all multiples of $d = \\gcd(a, b)$. Here $d = 2$ divides $14$, so solutions exist even though $d \\neq 14$.',
    },
  },
  '1/thm-1.8': {
    whyItWorks:
      'When $\\gcd(a, b) = 1$, multiplying Bézout’s identity $ax + by = 1$ by $c$ gives $acx + bcy = c$. If $a \\mid bc$, then $a$ divides both terms on the left and therefore divides $c$.',
    toyExample: {
      title: 'Why coprimality is needed in Euclid’s Lemma',
      setup: 'Compare $4 \\mid (2 \\cdot 6)$ against $5 \\mid (3 \\cdot 10)$:',
      math: ['4 \\mid 12 \\text{ yet } 4 \\nmid 2 \\text{ and } 4 \\nmid 6 \\; (\\gcd(4, 2) = 2 > 1); \\qquad 5 \\mid 30,\\; \\gcd(5, 3) = 1 \\implies 5 \\mid 10'],
      result: 'When $\\gcd(a, b) > 1$, the factors of $a$ can split across $b$ and $c$; coprimality prevents any such split.',
    },
    quickCheck: {
      question: 'Suppose $6 \\mid 15k$ for an integer $k$. What is the strongest divisibility conclusion about $k$?',
      options: [
        '$6 \\mid k$',
        '$2 \\mid k$',
        '$3 \\mid k$',
      ],
      answerIndex: 1,
      explanation: 'Dividing both $6$ and $15$ by $\\gcd(6, 15) = 3$ converts $6 \\mid 15k$ into $2 \\mid 5k$. Since $\\gcd(2, 5) = 1$, Euclid’s Lemma forces $2 \\mid k$ (and $k = 2$ already works since $6 \\mid 30$).',
    },
  },
  '1/lem-1.8a': {
    whyItWorks:
      'Dividing $a$ and $b$ by $d = \\gcd(a, b)$ removes every shared prime power, so the reduced quotients share no prime divisor. Shifting one quotient by any integer multiple of the other therefore introduces no new common prime divisor.',
    toyExample: {
      title: 'Prime-factor view on $m = 12$ and $n = 18$',
      setup: 'Factor $12 = 2^2 \\cdot 3$ and $18 = 2 \\cdot 3^2$, so $\\gcd(12, 18) = 2 \\cdot 3 = 6$:',
      math: ['12 + 18 = 6(2 + 3) = 6 \\cdot 5, \\qquad \\gcd(2 + 3, 3) = \\gcd(5, 3) = 1 \\implies \\gcd(30, 18) = 6'],
      result: 'Adding $18$ to $12$ leaves the outer factor $6 = \\gcd(12, 18)$ untouched because the inner cofactors stay coprime.',
    },
    quickCheck: {
      question: 'If $a = bq + r$ with $0 \\le r < b$, which pair has the exact same greatest common divisor as $(a, b)$?',
      options: [
        '$(b, q)$',
        '$(b, r)$',
        '$(q, r)$',
      ],
      answerIndex: 1,
      explanation: 'From $a = b \\times q + r$, subtracting $q$ copies of $b$ from $a$ leaves the common factors with $b$ unchanged, so $\\gcd(a, b) = \\gcd(b, r)$.',
    },
  },
  '1/lem-1.9': {
    whyItWorks:
      'Adding or subtracting a multiple $kb$ creates a reversible linear transformation between $(a, b)$ and $(b, a - kb)$. Because divisibility closes under integer combinations in both directions, no factor can divide one pair while skipping the other, letting Euclid shrink magnitudes freely.',
    toyExample: {
      title: 'Eliminating n in gcd(3n + 7, n + 2)',
      setup: 'Subtract $3(n + 2)$ from the first argument without changing the GCD:',
      math: ['\\gcd(3n + 7,\\; n + 2) = \\gcd\\bigl((3n + 7) - 3(n + 2),\\; n + 2\\bigr) = \\gcd(1,\\; n + 2) = 1'],
      result: 'Because $k = 3$ works for every integer $n$, one subtraction reduces the variable GCD directly to $1$.',
    },
    quickCheck: {
      question: 'Using Lemma 1.9, what does $\\gcd(10n + 3,\\; 2n + 1)$ simplify to after subtracting $5(2n + 1)$?',
      options: [
        '$\\gcd(2n + 1,\\; 2)$',
        '$\\gcd(2n + 1,\\; 3)$',
        '$\\gcd(2n + 1,\\; 5)$',
      ],
      answerIndex: 0,
      explanation: '$(10n + 3) - 5(2n + 1) = -2$, and by sign invariance (Def 1.6), $\\gcd(2n + 1, -2) = \\gcd(2n + 1, 2) = 1$ (since $2n + 1$ is odd).',
    },
  },
  '1/thm-1.10': {
    toyExample: {
      title: 'Euclidean reduction of gcd(252, 105)',
      setup: 'Repeatedly replace the larger number by its remainder upon division by the smaller:',
      math: ['252 = 2(105) + 42 \\implies 105 = 2(42) + 21 \\implies 42 = 2(21) + 0'],
      result: 'The last nonzero remainder is $21$, so $\\gcd(252, 105) = 21$ without factoring either number.',
    },
    quickCheck: {
      question: 'In Euclid’s algorithm, which step gives $\\gcd(a, b)$?',
      options: [
        'The first quotient $q_1$',
        'The last nonzero remainder',
        'The sum of all remainders',
      ],
      answerIndex: 1,
      explanation: 'Each step preserves $\\gcd(r_{k-1}, r_k)$. When $r_{m+1} = 0$, $\\gcd(r_m, 0) = r_m$, the last nonzero remainder.',
    },
  },
  '1/thm-1.11': {
    whyItWorks:
      'Writing $a = du$ and $b = dv$ with $d = \\gcd(a, b)$ and $\\gcd(u, v) = 1$, every common multiple of $a$ and $b$ is divisible by $duv = ab/d$. Dividing $ab$ by $d$ removes the extra copy of $d$ counted twice in $a \\cdot b$, leaving $\\operatorname{lcm}(a, b)$.',
    toyExample: {
      title: 'Checking gcd · lcm = ab on (12, 18)',
      setup: 'Compute both values for $a = 12$ and $b = 18$:',
      math: ['\\gcd(12, 18) = 6, \\qquad \\operatorname{lcm}(12, 18) = \\frac{12 \\cdot 18}{6} = 36'],
      result: 'Checking gives $6 \\times 36 = 216 = 12 \\times 18$, so once Euclid’s algorithm finds $\\gcd(a, b)$, dividing $ab$ by $\\gcd(a, b)$ gives $\\operatorname{lcm}(a, b)$ directly.',
    },
    quickCheck: {
      question: 'Two positive integers $a, b$ satisfy $\\gcd(a, b) = 4$ and $ab = 480$. What is $\\operatorname{lcm}(a, b)$?',
      options: ['$120$', '$60$', '$240$'],
      answerIndex: 0,
      explanation: 'By Theorem 1.11(b), $\\operatorname{lcm}(a, b) = ab / \\gcd(a, b) = 480 / 4 = 120$.',
    },
  },
  '1/thm-1.12': {
    whyItWorks:
      'Given one integer solution $(x_0, y_0)$ to $ax + by = c$, any other solution $(x, y)$ satisfies $a(x - x_0) = -b(y - y_0)$. Dividing by $d = \\gcd(a, b)$ makes the coefficients coprime, so all shifts have the form $(+bt/d, -at/d)$.',
    toyExample: {
      title: 'All solutions of 6x + 15y = 21',
      setup: 'First divide through by $d = \\gcd(6, 15) = 3$ to get $2x + 5y = 7$:',
      math: ['(x_0, y_0) = (1, 1) \\implies (x, y) = (1 + 5t,\\; 1 - 2t) \\qquad (t \\in \\mathbb{Z})'],
      result: 'Checking $t = -1$ gives $(x, y) = (-4, 3)$, and indeed $6(-4) + 15(3) = -24 + 45 = 21$.',
    },
    quickCheck: {
      question: 'Which linear Diophantine equation has no integer solutions?',
      options: [
        '$14x + 21y = 35$',
        '$12x + 18y = 25$',
        '$9x - 4y = 1$',
      ],
      answerIndex: 1,
      explanation: 'In $12x + 18y = 25$, $\\gcd(12, 18) = 6$, and $6 \\nmid 25$, so no integers $x, y$ satisfy the equation.',
    },
  },
  '1/thm-1.13': {
    toyExample: {
      title: 'Coin denominations (3, 5)',
      setup: 'Find the largest unreachable total and the number of gaps for denominations $a = 3, b = 5$:',
      math: ['g(3, 5) = 3 \\cdot 5 - 3 - 5 = 7, \\qquad \\#\\text{gaps} = \\frac{(3 - 1)(5 - 1)}{2} = 4'],
      result: 'The $4$ unreachable positive integers are $\\{1, 2, 4, 7\\}$; every integer $n \\ge 8$ can be represented.',
    },
    quickCheck: {
      question: 'Using only $4$-cent and $7$-cent stamps, what is the largest postage amount you cannot form?',
      options: ['$17$', '$18$', '$21$'],
      answerIndex: 0,
      explanation: 'Since $\\gcd(4, 7) = 1$, Frobenius gives $g(4, 7) = 4 \\cdot 7 - 4 - 7 = 28 - 11 = 17$. (Check: $18 = 4 + 7 + 7$.)',
    },
  },
  '1/thm-1.15': {
    toyExample: {
      title: 'Generator of the ideal generated by 18 and 30',
      setup: 'Consider $I = \\{18x + 30y : x, y \\in \\mathbb{Z}\\}$:',
      math: ['\\min(I \\cap \\mathbb{Z}_{>0}) = \\gcd(18, 30) = 6 \\implies I = 6\\mathbb{Z}'],
      result: 'Every integer combination of $18$ and $30$ is a multiple of $6$, and every multiple of $6$ is attained.',
    },
    quickCheck: {
      question: 'Suppose $I \\subseteq \\mathbb{Z}$ is closed under subtraction and contains $12$ and $20$. What must be true about the positive generator $d$ of $I$?',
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
      'When $\\gcd(x, y) = 1$, no common divisor of $xz$ and $y$ can share a factor with $x$, so Euclid’s Lemma guarantees $\\gcd(xz, y) = \\gcd(z, y)$. This lets us remove any coprime multiplier from inside a $\\gcd$.',
    toyExample: {
      title: 'Stripping powers of 2 inside gcd(360, 75)',
      setup: 'Notice $360 = 8 \\cdot 45$ and $\\gcd(8, 75) = 1$:',
      math: ['\\gcd(8 \\cdot 45,\\; 75) = \\gcd(45,\\; 75) = 15'],
      result: 'Removing the coprime factor $8$ reduces the computation directly to $\\gcd(45, 75) = 15$.',
    },
    quickCheck: {
      question: 'If $\\gcd(a, b) = 1$, what are all possible values of $\\gcd(a + b,\\; a^2 - ab + b^2)$?',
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
      'Writing $a^{qn+r} - b^{qn+r} = a^r(a^{qn} - b^{qn}) + b^{qn}(a^r - b^r)$ splits off a multiple of $a^n - b^n$ and leaves $a^r - b^r$ multiplied by the coprime factor $b^{qn}$. Thus each Euclidean step on the numbers corresponds to a Euclidean step on the exponents.',
    toyExample: {
      title: 'Reducing gcd(2¹² − 1, 2⁸ − 1) via exponents',
      setup: 'Apply Lemma 1.17 directly to the exponents $12$ and $8$:',
      math: ['\\gcd(2^{12} - 1,\\; 2^8 - 1) = 2^{\\gcd(12, 8)} - 1 = 2^4 - 1 = 15'],
      result: 'Direct check: $\\gcd(4095, 255) = 15$, obtained without factoring $4095$.',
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
      'Consecutive Fibonacci numbers are coprime, and the addition identity $F_{u+v} = F_{u-1}F_v + F_u F_{v+1}$ drops the multiple $F_u F_{v+1}$ via Lemma 1.9 before Lemma 1.16(d) strips the coprime factor $F_{u-1}$. Euclid’s algorithm therefore acts directly on the indices.',
    toyExample: {
      title: 'Computing gcd(F₁₂, F₈) via indices',
      setup: 'Use $\\gcd(F_m, F_n) = F_{\\gcd(m, n)}$ on $(m, n) = (12, 8)$:',
      math: ['\\gcd(F_{12}, F_8) = F_{\\gcd(12, 8)} = F_4 = 3 \\quad (\\text{check: } F_{12} = 144,\\; F_8 = 21,\\; \\gcd(144, 21) = 3)'],
      result: 'Reducing the indices directly turns $\\gcd(144, 21)$ into $F_4 = 3$.',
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
      'Multiplying $P(n)$ by $a^m$ pairs every $n^k$ with $a^k$ so $(an)^k - (-b)^k$ is cleanly divisible by $an + b$, leaving the integer constant $a^m P(-b/a)$. When $\\gcd(a, b) = 1$, every factor of $a$ is coprime to $an + b$ and strips out of that bound.',
    toyExample: {
      title: 'Bounding gcd(n² + 1, 2n + 3) and stripping powers of 2',
      setup: 'Multiply $P(n) = n^2 + 1$ by $a^2 = 4$ and split out $(2n + 3)$ via difference of squares:',
      math: ['4(n^2 + 1) = (2n)^2 + 4 = (2n - 3)(2n + 3) + 13 \\implies \\gcd(4(n^2 + 1),\\; 2n + 3) = \\gcd(13,\\; 2n + 3)'],
      result: 'Because $\\gcd(2, 2n + 3) = 1$, stripping $4$ via Lemma 1.16(d) preserves the GCD and restricts $\\gcd(n^2 + 1, 2n + 3)$ to a divisor of $13$.',
    },
    quickCheck: {
      question: 'Evaluating $2^2 P(-3/2)$ for $P(n) = 2n^2 + n + 1$ and $2n + 3$ gives $R = 16$. Since $2n + 3$ is odd, what is the sharp bound on $\\gcd(P(n), 2n + 3)$?',
      options: [
        'It can reach $16$',
        'It must divide $1$ (after stripping $2^4$ from $16$)',
        'It must equal $8$',
      ],
      answerIndex: 1,
      explanation: 'Since $\\gcd(2, 2n + 3) = 1$, every power of $2$ strips out of $R = 16$, giving $\\gcd(2n^2 + n + 1, 2n + 3) = 1$ for all integers $n$.',
    },
  },
  '1/thm-1.20': {
    toyExample: {
      title: 'Worst-case input for 4 Euclidean steps: (8, 5)',
      setup: 'Consecutive Fibonacci numbers $F_6 = 8, F_5 = 5$ force every quotient except the last to equal $1$:',
      math: ['8 = 1(5) + 3, \\quad 5 = 1(3) + 2, \\quad 3 = 1(2) + 1, \\quad 2 = 2(1) + 0'],
      result: 'The algorithm takes $4$ steps for the $1$-digit number $b = 5$, staying within Lamé’s bound of $5 \\times 1 = 5$ steps.',
    },
    quickCheck: {
      question: 'Which inputs make Euclid’s algorithm take the maximum possible number of steps for their size?',
      options: [
        'Powers of $2$, like $(2^n, 2^{n-1})$',
        'Consecutive Fibonacci numbers $(F_{n+1}, F_n)$',
        'Two consecutive odd primes',
      ],
      answerIndex: 1,
      explanation: 'Consecutive Fibonacci numbers force every quotient except the last to equal $1$ (with final quotient $q_n = 2$), shrinking remainders as slowly as possible.',
    },
  },
  '1/we-1.20': {
    toyExample: {
      title: 'Checking the Quotient Substitution on 98c − 199d = 68',
      setup: 'Set $k = c - 2d$ so $98k - 3d = 68$. Since $0 \\le d \\le 99$, we have $68 \\le 98k \\le 365$, so test which $k \\in \\{1, 2, 3\\}$ makes $98k - 68$ divisible by $3$:',
      math: [
        'k = 1:\\; 3d = 98(1) - 68 = 30 \\implies d = 10,\\; c = 21 \\;(\\$10.21 \\text{ swapped to } \\$21.10)',
        '\\text{Check: } 21.10 - 0.68 = 20.42 = 2 \\times 10.21; \\qquad k = 4 \\implies d = 108 > 99',
      ],
      result: 'Reducing $199 = 2 \\cdot 98 + 3$ cuts the entire search to one valid value $k = 1$, locking the original check at $\\$10.21$.',
    },
    quickCheck: {
      question: 'In $98c - 199d = 68$ with $0 \\le c, d \\le 99$, why does substituting $k = c - 2d$ beat blind trial on $d$?',
      options: [
        'It guarantees $k$ must be even',
        'It shrinks the coefficient of $d$ from $199$ down to $3$, leaving at most three values of $k$ to check for divisibility by $3$',
        'It eliminates the upper bound $c \\le 99$',
      ],
      answerIndex: 1,
      explanation: 'Writing $199 = 2 \\cdot 98 + 3$ gives $98k - 3d = 68$, so $d = (98k - 68)/3 \\in [0, 99]$ confines $k$ immediately to $\\{1, 2, 3\\}$.',
    },
  },
  '1/we-1.21': {
    toyExample: {
      title: 'Comparing Bases $b = 4$ vs. $b = 3$ in $\\{b^k + 2\\}$',
      setup: 'Use $(b^2 + 2) - (b - 2)(b + 2) = 6$ to see why $d \\mid 6$ holds for every base $b$, while the exact $\\gcd$ depends on the remainders of $b$ upon division by $2$ and $3$:',
      math: [
        'b = 4:\\; 4^k + 2 = (4^k - 1) + 3 \\;(\\text{even and divisible by } 3) \\implies \\gcd(6, 18, 66, \\dots) = 6',
        'b = 3:\\; 3^k + 2 \\;(\\text{odd and leaves remainder } 2 \\text{ on division by } 3) \\implies \\gcd(5, 11, 29, \\dots) = 1',
      ],
      result: 'Eliminating the base between $k = 1$ and $k = 2$ always caps $d \\mid 6$, and checking divisibility by $2$ and $3$ determines which divisor of $6$ survives.',
    },
    quickCheck: {
      question: 'What is $\\gcd(2001 + 2,\\; 2001^2 + 2,\\; 2001^3 + 2,\\; \\dots)$?',
      options: ['$1$', '$2$', '$6$'],
      answerIndex: 0,
      explanation: 'Every common divisor still divides $6$, yet $2001 = 3 \\cdot 667$ is odd and divisible by $3$, so $2001^k + 2$ is odd and leaves remainder $2$ upon division by $3$, leaving $\\gcd = 1$.',
    },
  },
  '1/we-1.22': {
    toyExample: {
      title: 'Homogeneous Divisibility Witness (a, b) = (14, 7)',
      setup: 'Check $(a, b) = (14, 7)$, where $d = \\gcd(14, 7) = 7$ and $(u, v) = (2, 1)$:',
      math: [
        'a^2 + ab + b^2 = 196 + 98 + 49 = 343 = 7^3, \\qquad ab(a + b) = 98 \\cdot 21 = 6 \\cdot 343',
        'u^2 + uv + v^2 = 7 \\mid d = 7 \\implies |a - b| = 7 > \\sqrt[3]{98} \\approx 4.61',
      ],
      result: 'Canceling $d^2$ exposes $(u^2 + uv + v^2) \\mid d$, forcing $d$ to be at least $u^2 + uv + v^2$ and driving $|a - b| > \\sqrt[3]{ab}$.',
    },
    quickCheck: {
      question: 'After writing $a = du$ and $b = dv$ with $\\gcd(u, v) = 1$, why does $(u^2 + uv + v^2) \\mid d\\,uv(u + v)$ imply $(u^2 + uv + v^2) \\mid d$?',
      options: [
        'Because $u^2 + uv + v^2$ is always prime',
        'Because $\\gcd(u, v) = 1$ forces $u^2 + uv + v^2$ to be coprime to $u$, $v$, and $u + v$',
        'Because $d$ must divide $uv$',
      ],
      answerIndex: 1,
      explanation: 'Any common divisor of $u$ and $u^2 + uv + v^2$ divides $v^2$ (so $\\gcd = 1$ by Lemma 1.16(a)), and any common divisor of $u + v$ and $(u + v)^2 - uv$ divides $uv$, so Euclid’s Lemma sends $u^2 + uv + v^2$ straight into $d$.',
    },
  },
  '1/we-1.23': {
    toyExample: {
      title: 'Divisible Pair (6, 12) vs. Non-Divisible Pair (6, 9)',
      setup: 'Write $m = du, n = dv$ ($\\gcd(u, v) = 1$) so $\\operatorname{lcm}(m, n) + \\gcd(m, n) - (m + n) = d(u - 1)(v - 1)$:',
      math: [
        '(6, 12):\\; d = 6,\\; (u, v) = (1, 2) \\implies 12 + 6 - 18 = 6(0)(1) = 0',
        '(6, 9):\\; d = 3,\\; (u, v) = (2, 3) \\implies 18 + 3 - 15 = 3(1)(2) = 6 > 0',
      ],
      result: 'The gap $\\operatorname{lcm} + \\gcd - (m + n)$ vanishes if and only if $u = 1$ or $v = 1$, meaning one of $m, n$ divides the other.',
    },
    quickCheck: {
      question: 'For all positive integers $m, n$, how does $\\operatorname{lcm}(m, n) + \\gcd(m, n)$ compare to $m + n$?',
      options: [
        'It is always $\\le m + n$',
        'It can be strictly smaller when $\\gcd(m, n) = 1$',
        'It is always $\\ge m + n$, with equality if and only if $m \\mid n$ or $n \\mid m$',
      ],
      answerIndex: 2,
      explanation: 'Factoring out $d = \\gcd(m, n)$ yields $\\operatorname{lcm}(m, n) + \\gcd(m, n) - (m + n) = d(u - 1)(v - 1) \\ge 0$, zero precisely when $u = 1$ or $v = 1$.',
    },
  },
  '1/we-1.24': {
    toyExample: {
      title: 'Parity Split on $\\gcd(5^m + 7^m, 5^n + 7^n)$',
      setup: 'Evaluate two coprime exponent pairs $(m, n)$ with matching versus opposite parities:',
      math: [
        '(m, n) = (1, 3) \\;(\\text{both odd}):\\; \\gcd(5 + 7,\\; 125 + 343) = \\gcd(12, 468) = 12',
        '(m, n) = (1, 2) \\;(\\text{odd, even}):\\; \\gcd(5 + 7,\\; 25 + 49) = \\gcd(12, 74) = 2',
      ],
      result: 'Both odd gives $12 = 5 + 7$, while one even and one odd strips the factor $3$ and extra factor of $2$, collapsing the $\\gcd$ to $2$.',
    },
    quickCheck: {
      question: 'For coprime $m, n$ with $m$ odd and $n$ even, why can $3$ never divide $\\gcd(5^m + 7^m, 5^n + 7^n)$?',
      options: [
        'Writing $n = 2r$ gives $5^{2r} + 7^{2r} = (25^r - 1) + (49^r - 1) + 2$, which leaves remainder $2$ upon division by $3$',
        'Because $5 + 7 = 12$ is not divisible by $3$',
        'Because $3$ divides $7^n - 5^n$ only when $n$ is odd',
      ],
      answerIndex: 0,
      explanation: 'Since $3 \\mid (25 - 1)$ and $3 \\mid (49 - 1)$, both $25^r - 1$ and $49^r - 1$ are multiples of $3$, so $5^{2r} + 7^{2r}$ leaves remainder $2$ on division by $3$ and rules out $3$.',
    },
  },
  '1/we-1.25': {
    toyExample: {
      title: 'Comparing Both Odd vs. One Even Reduced Exponents at a = 3',
      setup: 'Keep $g = \\gcd(m, n) = 3$ fixed while changing whether $u = m/g$ and $v = n/g$ are both odd:',
      math: [
        '(m, n) = (3, 9) \\;(u = 1, v = 3 \\text{ both odd}):\\; \\gcd(3^3 + 1,\\; 3^9 + 1) = \\gcd(28, 19684) = 28 = 3^3 + 1',
        '(m, n) = (3, 6) \\;(u = 1, v = 2):\\; \\gcd(3^3 + 1,\\; 3^6 + 1) = \\gcd(28, 730) = 2',
      ],
      result: 'When both $m/g$ and $n/g$ are odd (same power of $2$ in $m$ and $n$), the full factor $a^g + 1$ survives; when one is even, $d$ divides $2$, collapsing to $1$ (even $a$) or $2$ (odd $a$).',
    },
    quickCheck: {
      question: 'What is $\\gcd(2^{12} + 1,\\; 2^{20} + 1)$?',
      options: ['$2^4 + 1 = 17$', '$2$', '$1$'],
      answerIndex: 0,
      explanation: 'Here $g = \\gcd(12, 20) = 4$, and $u = 12/4 = 3$, $v = 20/4 = 5$ are both odd, so the formula gives $2^4 + 1 = 17$.',
    },
  },
  '1/we-1.26': {
    toyExample: {
      title: 'Lattice Triangle Count for 4x + 6y + z = 24',
      setup: 'For $(a, b) = (4, 6)$, the open rectangle $(b - 1) \\times (a - 1) = 5 \\times 3$ contains $15$ interior points, and the diagonal $4x + 6y = 24$ passes through $\\gcd(4, 6) - 1 = 1$ interior point $(3, 2)$:',
      math: [
        '\\frac{(4 - 1)(6 - 1) - (\\gcd(4, 6) - 1)}{2} = \\frac{15 - 1}{2} = 7',
        '\\text{Valid }(x, y):\\; (1,1),(1,2),(1,3),(2,1),(2,2),(3,1),(4,1)',
      ],
      result: 'Half-turn symmetry $(x, y) \\leftrightarrow (6 - x, 4 - y)$ pairs the $14$ off-diagonal points into $7$ below and $7$ above the diagonal.',
    },
    quickCheck: {
      question: 'How many positive integer triples $(x, y, z)$ satisfy $5x + 7y + z = 35$?',
      options: ['$12$', '$11$', '$24$'],
      answerIndex: 0,
      explanation: 'Since $\\gcd(5, 7) = 1$, no interior point lies on the diagonal, so half of the $(5 - 1)(7 - 1) = 24$ rectangle points lie strictly below it, giving $24/2 = 12$.',
    },
  },
};
