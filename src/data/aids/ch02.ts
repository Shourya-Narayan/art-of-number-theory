import type { LearningAidEntry } from '../learningAids';

export const CH02_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 2: PRIMES & FUNDAMENTAL THEOREM OF ARITHMETIC
  // =========================================================================
  '2/bridge-2.0': {
    toyExample: {
      title: 'Exponent-Vector GCD & LCM of 72 and 120',
      setup: 'Write both integers as exponent vectors for primes $(2, 3, 5)$:',
      math: [
        '72 = 2^3 \\cdot 3^2 \\cdot 5^0 \\to (3, 2, 0), \\qquad 120 = 2^3 \\cdot 3^1 \\cdot 5^1 \\to (3, 1, 1)',
        '\\gcd \\to (3, 1, 0) = 24, \\qquad \\operatorname{lcm} \\to (3, 2, 1) = 360',
      ],
      result: 'Check: $24 \\times 360 = 8640 = 72 \\times 120$, computed directly from $\\min$ and $\\max$!',
    },
    quickCheck: {
      question: 'In prime-exponent vector language, what does it mean for $n$ to be a perfect cube?',
      options: [
        'Every prime exponent $v_p(n)$ equals $3$',
        'Every prime exponent $v_p(n)$ is divisible by $3$',
        'The sum of all prime exponents is divisible by $3$',
      ],
      answerIndex: 1,
      explanation: 'An integer $n = \\prod p^{e_p}$ equals $m^3$ iff each $e_p = 3 k_p$, i.e. $3 \\mid v_p(n)$ for every prime $p$ (including $e_p = 0, 6, 9, \\dots$).',
    },
  },
  '2/bridge-2.1': {
    toyExample: {
      title: 'Testing 143 vs. 149 Using the √n Cutoff',
      setup: 'Since $\\sqrt{149} < 13$, test ONLY primes $\\{2, 3, 5, 7, 11\\}$:',
      math: ['143 = 11 \\cdot 13 \\; (\\text{caught at } p = 11!), \\qquad 149 \\text{ avoids } 2, 3, 5, 7, 11 \\implies \\text{PRIME!}'],
      result: 'Just five small prime checks separate composite $143$ from prime $149$ with 100% certainty!',
    },
    quickCheck: {
      question: 'To verify whether $n = 289$ is prime, up to which prime MUST you run trial division?',
      options: [
        'Up to $p = 13$ (since $13^2 = 169 < 289$)',
        'Up to $p = 17$ (since $17^2 = 289$)',
        'Up to $p = 143$ (half of $289$)',
      ],
      answerIndex: 1,
      explanation: 'You must test every prime $p \\le \\sqrt{289} = 17$. Stopping at $13$ would miss $289 = 17^2$!',
    },
  },
  '2/def-2.1': {
    whyItWorks:
      'Excluding $1$ from the primes is not an arbitrary convention: if $1$ were prime, then $6 = 2 \\cdot 3 = 1 \\cdot 2 \\cdot 3 = 1^2 \\cdot 2 \\cdot 3$ would destroy unique prime factorization completely!',
    toyExample: {
      title: 'Why 1 Is a Unit, Not Prime or Composite',
      setup: 'Partition all positive integers into three disjoint buckets:',
      math: ['\\text{Unit: } \\{1\\}, \\qquad \\text{Primes: } \\{2, 3, 5, 7, 11, \\dots\\}, \\qquad \\text{Composites: } \\{4, 6, 8, 9, 10, \\dots\\}'],
      result: 'Every integer $n \\ge 2$ falls cleanly into Prime or Composite, while $1$ is the unique positive unit.',
    },
    quickCheck: {
      question: 'Why is $1$ NOT classified as a prime number?',
      options: [
        'Because $1$ is odd',
        'Because allowing $1$ as prime would break uniqueness of prime factorization',
        'Because $1$ has zero divisors',
      ],
      answerIndex: 1,
      explanation: 'If $1$ were prime, $12 = 2^2 \\cdot 3 = 1 \\cdot 2^2 \\cdot 3 = 1^5 \\cdot 2^2 \\cdot 3$ would have infinitely many prime factorizations.',
    },
  },
  '2/thm-2.4': {
    whyItWorks:
      'The smallest divisor $d > 1$ of $n$ cannot split into smaller factors (or those would beat $d$ as a divisor of $n$), so $d$ is automatically prime; and if $n = d \\cdot m$ is composite, $d \\le m$ forces $d^2 \\le n$.',
    toyExample: {
      title: 'Catching Composite 221 Immediately',
      setup: 'Check $\\sqrt{221} < 15$, so test primes up to $13$:',
      math: ['2, 3, 5, 7, 11 \\nmid 221, \\qquad 221 = 13 \\cdot 17 \\implies \\text{composite!}'],
      result: 'The smallest factor $13$ sits right below $\\sqrt{221} \\approx 14.87$, just as Theorem 2.4 promises!',
    },
    quickCheck: {
      question: 'If $n > 1$ has NO prime divisor $p \\le \\sqrt{n}$, what MUST be true about $n$?',
      options: [
        '$n$ is prime',
        '$n$ could still be a product of two primes larger than $\\sqrt{n}$',
        '$n$ is a perfect square',
      ],
      answerIndex: 0,
      explanation: 'Two factors strictly larger than $\\sqrt{n}$ would multiply to strictly MORE than $n$. So $n$ cannot be composite and MUST be prime.',
    },
  },
  '2/lem-2.6': {
    whyItWorks:
      'A prime $p$ has only two divisors ($1$ and $p$): so if $p$ does not divide $a$, then $\\gcd(p, a) = 1$, forcing $p$ into $b$ by Theorem 1.8. Primes are indivisible atoms that cannot split across factors!',
    toyExample: {
      title: 'Prime vs. Composite Behavior on Products',
      setup: 'Compare prime $p = 7$ dividing $21 \\cdot 10$ against composite $6$ dividing $4 \\cdot 9$:',
      math: ['7 \\mid (21 \\cdot 10) \\implies 7 \\mid 21; \\qquad 6 \\mid (4 \\cdot 9) = 36 \\text{ yet } 6 \\nmid 4 \\text{ and } 6 \\nmid 9'],
      result: 'Composite $6$ splits as $2 \\cdot 3$ across $4$ and $9$; prime $7$ stays completely intact inside one factor!',
    },
    quickCheck: {
      question: 'Suppose prime $p$ divides $a^3$. What does Euclid’s Prime Lemma force?',
      options: [
        '$p^3 \\mid a$',
        '$p \\mid a$ (and hence $p^3 \\mid a^3$)',
        '$p = 3$',
      ],
      answerIndex: 1,
      explanation: 'Applying Euclid’s Lemma repeatedly to $p \\mid a \\cdot a \\cdot a$ forces $p \\mid a$.',
    },
  },
  '2/thm-2.7': {
    whyItWorks:
      'Think of prime factorization as factoring into atoms: strong induction breaks any composite piece down until primes remain (existence), and Euclid’s Lemma prevents two factor trees from hiding the same prime inside different branches (uniqueness).',
    toyExample: {
      title: 'Unique Prime DNA of 360',
      setup: 'No matter how you branch a factor tree for $360$ ($36 \\times 10$ or $18 \\times 20$), the leaves match:',
      math: ['360 = 36 \\cdot 10 = (2^2 \\cdot 3^2)(2 \\cdot 5) = 2^3 \\cdot 3^2 \\cdot 5'],
      result: 'Every factorization order ends at the exact same sorted list of prime powers $2^3 \\cdot 3^2 \\cdot 5$.',
    },
    quickCheck: {
      question: 'Which theorem makes the UNIQUENESS half of the Fundamental Theorem of Arithmetic work?',
      options: [
        'Euclid’s Prime Lemma ($p \\mid ab \\implies p \\mid a$ or $p \\mid b$)',
        'The Sieve of Eratosthenes',
        'Fermat’s Little Theorem',
      ],
      answerIndex: 0,
      explanation: 'Strong induction gives existence of a prime factorization, while Euclid’s Lemma matches primes one-by-one to prove uniqueness!',
    },
  },
  '2/thm-2.9': {
    toyExample: {
      title: 'Euclid’s Machine on {2, 3, 5, 7, 11, 13}',
      setup: 'Form $N = 2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1$:',
      math: ['N = 30030 + 1 = 30031 = 59 \\cdot 509'],
      result: 'Notice $N$ is NOT prime itself, yet its prime factors $59$ and $509$ are BRAND NEW primes outside the list!',
    },
    quickCheck: {
      question: 'In Euclid’s proof of infinitely many primes, must $N = p_1 p_2 \\cdots p_k + 1$ itself be prime?',
      options: [
        'Yes, $p_1 \\cdots p_k + 1$ is always prime',
        'No, it only needs a prime factor $q$, which cannot be any $p_i$',
        'Yes, as long as $2$ is included in the product',
      ],
      answerIndex: 1,
      explanation: 'For $2\\cdot 3\\cdot 5\\cdot 7\\cdot 11\\cdot 13 + 1 = 30031 = 59 \\cdot 509$, $N$ is composite! All the proof needs is a prime divisor $q \\mid N$, which leaves remainder $1$ upon division by every $p_i$.',
    },
  },
  '2/thm-2.13': {
    whyItWorks:
      'In $n = m^k$, raising a prime factorization to the $k$-th power multiplies every single exponent by $k$; conversely, if every exponent is a multiple of $k$, you can pull the $k$-th power straight outside!',
    toyExample: {
      title: 'Smallest Multiplier to Turn 72 into a Perfect Cube',
      setup: 'Factor $72 = 2^3 \\cdot 3^2$ and inspect each prime exponent mod $3$:',
      math: ['72 \\cdot m = 2^3 \\cdot 3^2 \\cdot m \\text{ is a cube} \\implies v_3(m) \\equiv 1 \\pmod{3} \\implies m_{\\min} = 3 \\; (72 \\cdot 3 = 216 = 6^3)'],
      result: 'The exponent of $2$ is already a multiple of $3$, and $3^2$ just needs one more $3$ to reach $3^3$!',
    },
    quickCheck: {
      question: 'If $\\gcd(a, b) = 1$ and $ab = c^2$ ($a, b > 0$), what MUST be true?',
      options: [
        'At least one of $a, b$ equals $1$',
        'Both $a$ and $b$ are perfect squares',
        'Both $a$ and $b$ are odd',
      ],
      answerIndex: 1,
      explanation: 'Because $a$ and $b$ share NO primes, every prime power $p^{2e}$ in $c^2$ must go entirely into $a$ or entirely into $b$, making every exponent in both $a$ and $b$ even!',
    },
  },
  '2/def-2.8': {
    whyItWorks:
      'Without fixing a standard ascending order $p_1 < p_2 < \\dots < p_k$, $12$ could be written in six permutations ($2\\cdot 2\\cdot 3$, $2\\cdot 3\\cdot 2$, $3\\cdot 2\\cdot 2$, ...); canonical form gives every positive integer a single standardized serial number.',
    toyExample: {
      title: 'Grouping and Sorting 2520 vs. 1',
      setup: 'Collect duplicate primes into prime powers from smallest prime to largest:',
      math: ['2520 = 2\\cdot 3\\cdot 4\\cdot 5\\cdot 6\\cdot 7 / 2 = 2^3 \\cdot 3^2 \\cdot 5^1 \\cdot 7^1, \\qquad 1 = \\prod_{p \\in \\varnothing} p^{0}'],
      result: 'Sorting bases ($2 < 3 < 5 < 7$) makes canonical factorization unique; keeping $k = 0$ empty product for $n = 1$ avoids dividing special cases everywhere.',
    },
    quickCheck: {
      question: 'Why does the empty product convention define $1$ with $k = 0$ prime factors instead of calling $1$ prime?',
      options: [
        'If $1$ were prime, $6 = 1\\cdot 2\\cdot 3 = 1^7\\cdot 2\\cdot 3$ would violate unique canonical form',
        'Because $1$ has $v_2(1) = 1$',
        'Because canonical form only applies to even numbers',
      ],
      answerIndex: 0,
      explanation: 'Multiplying by $1$ never changes a product, so admitting $1$ as a prime would create infinitely many factorizations for every integer.',
    },
  },
  '2/thm-2.10': {
    whyItWorks:
      'Modulo $4$ or $6$, numbers congruent to $1$ multiply cleanly to stay congruent to $1$. By engineering $N = 4(q_1\\cdots q_r) - 1 \\equiv 3 \\pmod{4}$, the prime factors of $N$ cannot ALL belong to $1 \\pmod{4}$, forcing a fresh prime outside your finite list!',
    toyExample: {
      title: 'Running the 4k + 3 Engine on {7, 11}',
      setup: 'Start with $q_1 = 7, q_2 = 11$ (already $4k+3$ primes, omit $3$ or include it): form $N = 4(7\\cdot 11) - 1$:',
      math: ['N = 4(77) - 1 = 307 \\equiv 3 \\pmod{4} \\quad (\\text{here } 307 \\text{ is prime!})'],
      result: 'If we use $\\{3, 7, 11\\}$: $N = 4(231) - 1 = 923 = 13 \\cdot 71$, and $71 \\equiv 3 \\pmod{4}$ is a brand-new $4k+3$ prime!',
    },
    quickCheck: {
      question: 'Why does Euclid’s shift $4(p_1 \\cdots p_r) + 1$ fail to guarantee a prime of form $4k + 1$?',
      options: [
        '$4P + 1$ can factor as $(4a+3)(4b+3) \\equiv 1 \\pmod{4}$ using only $4k+3$ primes',
        '$4P + 1$ is always even',
        'There are only finitely many $4k + 1$ primes',
      ],
      answerIndex: 0,
      explanation: 'Notice two $4k+3$ factors multiply to $(-1)(-1) = +1 \\pmod{4}$, e.g. $4(5)+1 = 21 = 3\\cdot 7$ uses ONLY $4k+3$ primes!',
    },
  },
  '2/thm-2.11': {
    whyItWorks:
      'Factorial $m!$ already contains every small step $2, 3, \\dots, m$ inside its product. Stepping $k$ units past $m!$ guarantees BOTH terms share factor $k$, giving you an instant runway of $m - 1$ consecutive composites!',
    toyExample: {
      title: 'Concrete Run of 4 Consecutive Composites via 5!',
      setup: 'Take $(n + 1)! = 5! = 120$ and add $k = 2, 3, 4, 5$:',
      math: ['120+2 = 2\\cdot 61, \\quad 120+3 = 3\\cdot 41, \\quad 120+4 = 4\\cdot 31, \\quad 120+5 = 5\\cdot 25'],
      result: 'All four integers $122, 123, 124, 125$ are composite inside the prime gap $(113, 127)$.',
    },
    quickCheck: {
      question: 'If a question asks for $100$ consecutive composite integers using Theorem 2.11, which factorial gives at least $100$ terms cleanly?',
      options: [
        '$100! + 2, \\dots, 100! + 100$',
        '$101! + 2, \\dots, 101! + 101$',
        '$99! + 2, \\dots, 99! + 101$',
      ],
      answerIndex: 1,
      explanation: '$100! + 2$ through $100! + 100$ only has $100 - 2 + 1 = 99$ integers; shifting up to $(n+1)! = 101!$ supplies all $100$ consecutive composites.',
    },
  },
  '2/def-2.12': {
    whyItWorks:
      'Think of $v_p(n)$ as asking how many copies of prime factor $p$ sit inside $n$’s prime bag: $v_p(n) = e$ means dividing by $p$ exactly $e$ times cleans out every $p$ completely.',
    toyExample: {
      title: 'Reading Prime-Exponent Coordinates of 720',
      setup: 'Write $720$ in canonical prime form:',
      math: ['720 = 16 \\cdot 9 \\cdot 5 = 2^4 \\cdot 3^2 \\cdot 5^1 \\implies v_2(720) = 4,\\; v_3(720) = 2,\\; v_5(720) = 1,\\; v_7(720) = 0'],
      result: 'Every prime $p \\ge 7$ automatically gets $v_p(720) = 0$.',
    },
    quickCheck: {
      question: 'What is $v_3(540)$ ($540 = 4 \\cdot 27 \\cdot 5$)?',
      options: ['$1$', '$2$', '$3$'],
      answerIndex: 2,
      explanation: 'Since $540 = 2^2 \\cdot 3^3 \\cdot 5^1$, $3^3 \\parallel 540$, so $v_3(540) = 3$.',
    },
  },
  '2/thm-2.14': {
    whyItWorks:
      'Instead of brute-forcing divisors on three numbers $(a, b, c)$, drop to one prime $p$ at a time where $a, b, c$ are just three exponents $\\alpha \\le \\beta \\le \\gamma$. On sorted numbers, $\\min$ and $\\max$ pick the ends explicitly, proving every lattice identity in one line!',
    toyExample: {
      title: 'Spot Check Theorem 2.14(1) on (4, 6, 15)',
      setup: 'Let $a = 4 = 2^2$, $b = 6 = 2\\cdot 3$, $c = 15 = 3\\cdot 5$:',
      math: ['\\gcd(4,6,15) = 1, \\quad \\operatorname{lcm}(24, 90, 60) = 360 = 4\\cdot 6\\cdot 15'],
      result: 'At $p=2$: exponents $(0, 1, 2)$ give $\\min = 0$, pairwise sums $(0+1, 1+2, 2+0)$ have $\\max = 1+2 = 3$, matching $\\alpha + \\beta + \\gamma$.',
    },
    quickCheck: {
      question: 'When $a = b = c = 2$, what does $\\gcd(a,b,c)\\operatorname{lcm}(ab,bc,ca)$ equal?',
      options: ['$4$', '$8$', '$16$'],
      answerIndex: 1,
      explanation: 'Unlike naive $\\gcd(a,b,c)\\operatorname{lcm}(a,b,c) = 2\\cdot 2 = 4$, Theorem 2.14(1) takes pairwise products inside $\\operatorname{lcm}(4,4,4) = 4$, giving $2\\cdot 4 = 8 = abc$.',
    },
  },
  '2/thm-2.15': {
    whyItWorks:
      'Diophantine equations lock integers ONLY after turning sums into products: SFFT supplies the missing constant $ab$ to factor a hyperbola, telescoping strips $(a \\mp b)$ out of $n$-th powers, and Sophie Germain inserts $\\pm 4a^2 b^2$ to expose a difference of squares.',
    toyExample: {
      title: 'Sophie Germain Splits 629 = 5⁴ + 4 · 1⁴',
      setup: 'Plug $a = 5, b = 1$ into $(a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2)$:',
      math: ['5^4 + 4 = (25 - 10 + 2)(25 + 10 + 2) = 17 \\cdot 37 = 629'],
      result: 'Before testing prime factors up to $25$, Sophie Germain immediately separates $629$ into $17 \\cdot 37$.',
    },
    quickCheck: {
      question: 'To factor $2xy + 3x - 4y = 11$ via non-monic SFFT, what do you multiply both sides by before adding a constant?',
      options: ['$2$ (giving $(2x - 4)(2y + 3) = 22 - 12 = 10$)', '$3$', '$11$'],
      answerIndex: 0,
      explanation: 'Multiplying $cxy + ax + by = k$ by $c = 2$ ensures $2^2 xy = (2x)(2y)$ factors cleanly as $(2x + b)(2y + a) = ck + ab$.',
    },
  },
  '2/thm-2.16': {
    whyItWorks:
      'When you raise a rational $u/v$ to the $k$-th power, EVERY prime exponent in the numerator and denominator automatically becomes a multiple of $k$. By unique prime factorization, an integer $n$ can equal $(u/v)^k$ only if every prime inside $n$ ALREADY carries a $k$-multiple exponent!',
    toyExample: {
      title: 'Instant Irrationality Check on ∛(24) and log₆(15)',
      setup: 'Compare prime valuations of $24 = 2^3 \\cdot 3^1$, and compare prime supports of $6 = 2\\cdot 3$ vs $15 = 3\\cdot 5$:',
      math: ['v_3(24) = 1 \\; (3 \\nmid 1) \\implies \\sqrt[3]{24} \\notin \\mathbb{Q}, \\qquad 6^m = 15^n \\implies 2^m \\cdot 3^m = 3^n \\cdot 5^n \\;(\\text{impossible by } v_2, v_5)'],
      result: 'Both irrationality claims settle in one glance at the prime exponents!',
    },
    quickCheck: {
      question: 'For which integer pairs $(a, b)$ with $a, b \\ge 2$ is $\\ln a / \\ln b$ rational?',
      options: [
        'Whenever $a$ and $b$ have the same parity',
        'Iff $a$ and $b$ are integer powers of a common integer $c \\ge 2$ ($a = c^{s\'}, b = c^{r\'}$)',
        'Whenever $\\gcd(a, b) > 1$',
      ],
      answerIndex: 1,
      explanation: '$\\ln a / \\ln b = s/r \\iff a^r = b^s$, which by FTA holds iff every prime $p$ satisfies proportional exponents $v_p(a)/s\' = v_p(b)/r\'$.',
    },
  },
  '2/we-2.21': {
    whyItWorks:
      'Inside the $(2a+1) \\times (2b+1)$ exponent grid for $d \\mid n^2$, multiplying by $n^2/d$ reflects every dot $(x, y)$ across the center $(a, b) \\leftrightarrow n$. Half of all non-$n$ dots lie strictly below $d = n$; subtracting the inner $[0, a]\\times[0, b]$ divisor box leaves two mirror-image $a\\times b$ rectangles split evenly by $d = n$!',
    toyExample: {
      title: 'Small Model n = 2² · 3¹ = 12 (a = 2, b = 1)',
      setup: 'For $n = 12$, $n^2 = 144$ has $\\tau(144) = 5\\cdot 3 = 15$ divisors; count $d \\mid 144$ with $d < 12$ and $d \\nmid 12$:',
      math: ['\\#\\{d < 12 : d \\mid 144\\} = \\frac{15-1}{2} = 7, \\qquad \\#\\{d < 12 : d \\mid 12\\} = 6 - 1 = 5 \\implies 7 - 5 = 2 = 2\\cdot 1'],
      result: 'The exact two surviving divisors are $8 = 2^3$ ($8 < 12, 8 \\nmid 12$) and $9 = 3^2$ ($9 < 12, 9 \\nmid 12$), matching $ab = 2\\cdot 1 = 2$!',
    },
    quickCheck: {
      question: 'For $n = p^a q^b$ ($p \\neq q$ primes), how many positive divisors of $n^2$ are strictly less than $n$ and do NOT divide $n$?',
      options: ['$a + b$', '$ab$', '$(a+1)(b+1) - 1$'],
      answerIndex: 1,
      explanation: 'Notice $\\frac{(2a+1)(2b+1)-1}{2} - ((a+1)(b+1)-1) = \\frac{4ab + 2a + 2b}{2} - (ab + a + b) = ab$ identically, regardless of which primes $p$ and $q$ are!',
    },
  },
  '2/l2.9': {
    whyItWorks:
      'Every integer from $n+6$ to $n+35$ exceeds $5$, so no prime in the block can be divisible by $2$, $3$, or $5$. Any $30$ consecutive numbers hit every remainder mod $30$ once, so sieving by $2, 3, 5$ leaves at most $\\varphi(30) = 8$ candidate slots, and starting at $n=1$ fills all $8$ with primes!',
    toyExample: {
      title: 'Why n = 20 Drops Below 8 Primes (Spoke 49 = 7²)',
      setup: 'At $n = 20$, $S_{20} = \\{26, 27, \\dots, 55\\}$ still has $8$ numbers coprime to $30$:',
      math: ['\\{29, 31, 37, 41, 43, 47, 49, 53\\} \\quad \\text{but } 49 = 7^2 \\text{ is composite!}'],
      result: 'Coprime-to-$30$ is NECESSARY for primes $> 5$, leaving $8$ upper bound; only intervals dodging $7^2 = 49$ or larger prime products hit all $8$!',
    },
    quickCheck: {
      question: 'How many integers in ANY block of $30$ consecutive integers are coprime to $30 = 2\\cdot 3\\cdot 5$?',
      options: ['$7$', '$\\varphi(30) = 8$', '$10$'],
      answerIndex: 1,
      explanation: 'Thirty consecutive integers form a complete residue system mod $30$, so exactly $\\varphi(30) = 30(1 - 1/2)(1 - 1/3)(1 - 1/5) = 8$ are coprime to $30$.',
    },
  },
  '2/l3.4': {
    whyItWorks:
      'Every prime $p$ strictly between $m+1$ and $2m+1$ appears ONCE in the top $(2m+1)!$ of $\\binom{2m+1}{m}$ and ZERO times in either bottom factorial $m!(m+1)!$. So the middle binomial coefficient silently sweeps up ALL primes in $(m+1, 2m+1]$ at once, while sitting inside $(1+1)^{2m+1}$!',
    toyExample: {
      title: 'Tracking n = 7 (m = 3): C(7, 3) Traps Primes {5, 7}',
      setup: 'Compute $\\binom{7}{3} = \\dfrac{7!}{3!\\cdot 4!}$ and compare against $P(7)/P(4)$:',
      math: ['\\binom{7}{3} = 35 = 5 \\cdot 7, \\qquad P(7) = P(4) \\cdot (5 \\cdot 7) = 6 \\cdot 35 = 210 < 4^4 \\cdot 4^3 = 4^7 = 16384'],
      result: 'Both primes $5$ and $7$ divide $\\binom{7}{3}$ directly (in fact at $m=3$, $\\binom{7}{3}$ equals their exact product $35 < 64 = 4^3$)!',
    },
    quickCheck: {
      question: 'Why does Erdős’s proof bound $P(2m+1)$ using $\\binom{2m+1}{m}$ rather than $\\binom{2m}{m}$?',
      options: [
        '$\\binom{2m+1}{m}$ catches primes in $(m+1, 2m+1]$ and pairs cleanly with equal neighbor $\\binom{2m+1}{m+1}$ so $2\\binom{2m+1}{m} < 2^{2m+1} = 2\\cdot 4^m$',
        '$\\binom{2m}{m}$ is never divisible by any prime',
        '$P(2m+1)$ is always equal to $4^{2m+1}$',
      ],
      answerIndex: 0,
      explanation: 'Since $\\binom{2m+1}{m} = \\binom{2m+1}{m+1}$ are two distinct central terms of the binomial expansion of $(1+1)^{2m+1}$, omitting the outer terms proves $\\binom{2m+1}{m} < 2^{2m} = 4^m$ cleanly.',
    },
  },
  '2/l3.5': {
    whyItWorks:
      'Think of prime factors as multiplying knobs for $\\tau(n^2)/\\tau(n) = \\prod (2e_i+1)/(e_i+1)$. Every factor has an ODD numerator, so the final integer $k$ MUST be odd! Conversely, doubling exponents $a, 2a, 4a, \\dots$ creates a chain of telescoping domino fractions whose numerators cancel denominators down to any target ratio $k/u$!',
    toyExample: {
      title: 'Constructing a Witness for k = 3 and k = 5',
      setup: 'At $k = 3$: $3 + 1 = 2^2 \\cdot 1$ ($m = 2, u = 1 \\implies a = 3 - 1 = 2$); multiply $q_0^2 q_1^4$ ($2^2 \\cdot 3^4$):',
      math: ['k=3:\\; n = 2^2 \\cdot 3^4 \\implies \\frac{\\tau(n^2)}{\\tau(n)} = \\frac{5}{3}\\cdot\\frac{9}{5} = 3; \\qquad k=5:\\; n = 2^2\\cdot 3^4\\cdot 5^2 \\implies \\frac{5}{3}\\cdot\\frac{9}{5}\\cdot\\frac{5}{3} = 5'],
      result: 'Notice how $k = 3$ uses $2^2\\cdot 3^4$ to achieve ratio $3$, and $k = 5$ achieves $5$ cleanly via $2^2\\cdot 3^4\\cdot 5^2$ (since $5+1 = 2\\cdot 3$ reduces to $u=3$)!',
    },
    quickCheck: {
      question: 'Why can $\\tau(n^2) / \\tau(n)$ NEVER equal an even integer like $2$ or $4$?',
      options: [
        '$\\tau(n^2) = \\prod (2a_i + 1)$ is always a product of odd integers, hence odd',
        '$\\tau(n)$ is always even',
        'Every prime exponent $a_i$ must be odd',
      ],
      answerIndex: 0,
      explanation: 'Because $\\tau(n^2) = k\\,\\tau(n)$ is a product of odd factors $2a_i + 1$, any divisor $k$ of $\\tau(n^2)$ MUST be odd.',
    },
  },
};
