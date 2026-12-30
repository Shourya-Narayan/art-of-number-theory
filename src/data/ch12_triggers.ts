export interface TriggerSignalRow {
  id: number;
  part: 'I' | 'II' | 'III';
  chapter: number;
  targetId: string;
  signal: string;
  firstStrike: string;
  secondStrike: string;
  refs: Array<{ label: string; chapter: number; targetId: string }>;
}

/**
 * Section 12.2: All 42 Rapid Exam-Hall Trigger Signals (36 core Ch.12 signals + 6 Olympiad & classical extensions)
 */
export const CH12_TRIGGER_SIGNALS: TriggerSignalRow[] = [
  // =========================================================================
  // PART I: FOUNDATIONS, PRIME FACTORIZATION, BASES & CONGRUENCE (1–14)
  // =========================================================================
  {
    id: 1,
    part: 'I',
    chapter: 1,
    targetId: 'thm-1.13',
    signal: '$ax + by = c$, two-coin weights, or lattice reachability',
    firstStrike:
      'Divide by $d = \\gcd(a, b)$; check $d \\mid c$ and apply Two-Coin Frobenius $AB - A - B$ to the reduced coprime pair $(A, B) = (a/d, b/d)$ when $A, B \\ge 2$ (Theorem 1.13).',
    secondStrike:
      'Check $x, y \\ge 0$ vs. $x, y \\ge 1$ (which shifts the threshold to $AB$); verify boundary $t$-values directly.',
    refs: [
      { label: 'Thm 1.12', chapter: 1, targetId: 'thm-1.12' },
      { label: 'Thm 1.13', chapter: 1, targetId: 'thm-1.13' },
    ],
  },
  {
    id: 2,
    part: 'I',
    chapter: 1,
    targetId: 'lem-1.9',
    signal: '$\\gcd(f(n), g(n))$ with $f, g \\in \\mathbb{Z}[X]$',
    firstStrike:
      'Subtract polynomial multiples of $f$ from $g$ (Lemma 1.9) or apply polynomial Bézout (Theorem 10.23) to eliminate $n$ down to a constant $C$.',
    secondStrike:
      'Every divisor of $C$ is a candidate, not automatically attained; check parity/residues and exhibit an $n$ achieving the maximum.',
    refs: [
      { label: 'Lem 1.9', chapter: 1, targetId: 'lem-1.9' },
      { label: 'L2.2', chapter: 1, targetId: 'l2.2' },
    ],
  },
  {
    id: 3,
    part: 'I',
    chapter: 1,
    targetId: 'thm-1.15',
    signal: 'Nonempty subset $S \\subseteq \\mathbb{Z}$ closed under $+$ and $-$',
    firstStrike:
      'Invoke Principal Ideal Theorem (Theorem 1.15): $S = d\\mathbb{Z}$ where $d = \\min S_{>0}$ (when $S \\neq \\{0\\}$, else $d = 0$).',
    secondStrike:
      'Check whether $S \\subseteq \\mathbb{Z}_{\\ge 0}$ has subtraction closure ($a, b \\in S,\\; a \\ge b \\implies a - b \\in S$).',
    refs: [
      { label: 'Thm 1.15', chapter: 1, targetId: 'thm-1.15' },
      { label: 'L2.8', chapter: 1, targetId: 'l2.8' },
    ],
  },
  {
    id: 4,
    part: 'I',
    chapter: 1,
    targetId: 'l2.6',
    signal: 'Numbers $a_1, \\dots, a_k$ leave the same remainder $r \\pmod{N}$',
    firstStrike:
      'Take pairwise differences: $N \\mid \\gcd(a_2 - a_1, a_3 - a_2, \\dots)$.',
    secondStrike:
      'Do not forget $N > r$; test all divisors of the gcd exceeding $r$.',
    refs: [{ label: 'Ch.1 L2.6', chapter: 1, targetId: 'l2.6' }],
  },
  {
    id: 5,
    part: 'I',
    chapter: 2,
    targetId: 'thm-2.13',
    signal: 'Multi-variable divisibility mixed with $\\gcd$ and $\\operatorname{lcm}$',
    firstStrike:
      'Pass to $p$-adic valuations $v_p$ at an arbitrary prime $p$: $\\min / \\max$ lattice laws (Theorem 2.13).',
    secondStrike:
      'Sort $v_p(a) \\le v_p(b) \\le v_p(c)$ by symmetry before computing $\\min / \\max$.',
    refs: [
      { label: 'Thm 2.13', chapter: 2, targetId: 'thm-2.13' },
      { label: 'Thm 2.14', chapter: 2, targetId: 'thm-2.14' },
    ],
  },
  {
    id: 6,
    part: 'I',
    chapter: 2,
    targetId: 'thm-2.16',
    signal: 'Prove $\\sum \\sqrt{p_i}$ or $\\log_a b$ is irrational',
    firstStrike:
      'Isolate one radical and square (or write $a^r = b^s$ and compare prime valuations via FTA, Theorem 2.16).',
    secondStrike:
      'Watch for radical products that simplify (e.g., $\\sqrt{3}\\sqrt{7} = \\sqrt{21}$): isolate the product radical before squaring, and check exponent proportionality for $\\log_a b$.',
    refs: [{ label: 'Thm 2.16', chapter: 2, targetId: 'thm-2.16' }],
  },
  {
    id: 7,
    part: 'I',
    chapter: 2,
    targetId: 'thm-2.15',
    signal: 'Prime $p$ of form $a^n + b^n$ or $a^n - b^n$ ($a > b \\ge 1$)',
    firstStrike:
      'Factor out odd divisors of $n$: $a^n + b^n$ prime ($a > b \\ge 1, n \\ge 1$) $\\implies n = 2^k$ ($k \\ge 0$); $a^n - 1$ prime ($a \\ge 2, n \\ge 2$) $\\implies a = 2$ and $n$ is prime.',
    secondStrike:
      'For $a^n - b^n$ prime ($n \\ge 2$), $a - b = 1$ and $n$ prime are both necessary; $2^n - 1$ is composite whenever $n$ is composite.',
    refs: [
      { label: 'Thm 2.15', chapter: 2, targetId: 'thm-2.15' },
      { label: 'Ch.2 L2.11', chapter: 2, targetId: 'l2.11' },
    ],
  },
  {
    id: 8,
    part: 'I',
    chapter: 3,
    targetId: 'thm-3.3',
    signal: 'Number of digits $d_b(N)$ or digit growth of $a^n$',
    firstStrike:
      'Translate $k$ digits in base $b$ into $b^{k-1} \\le N < b^k$, i.e., $\\lfloor\\log_b N\\rfloor + 1$ (Theorem 3.3).',
    secondStrike:
      'Fractional-part carry in $\\lfloor m\\log_{10} n \\rfloor$ flips digit-count parity unless $\\log_{10} n \\in \\mathbb{Z}$.',
    refs: [
      { label: 'Thm 3.3', chapter: 3, targetId: 'thm-3.3' },
      { label: 'Ch.3 L2.2', chapter: 3, targetId: 'l2.2' },
    ],
  },
  {
    id: 9,
    part: 'I',
    chapter: 3,
    targetId: 'thm-3.8',
    signal: 'Large decimal integer $\\bmod 7, 11, 13, 37$',
    firstStrike:
      'Group in $3$-digit blocks ($10^3 \\equiv -1$ modulo $7, 11,$ and $13$; $10^3 \\equiv 1 \\pmod{37}$) or $2$-digit blocks ($10^2 \\equiv -1 \\pmod{101}$) via Theorem 3.8.',
    secondStrike:
      'For $13$, remember $10^6 \\equiv 1 \\pmod{13}$ makes individual digit place weights periodic $\\bmod 6$, while $3$-digit blocks alternate sign.',
    refs: [
      { label: 'Thm 3.5', chapter: 3, targetId: 'thm-3.5' },
      { label: 'Thm 3.8', chapter: 3, targetId: 'thm-3.8' },
    ],
  },
  {
    id: 10,
    part: 'I',
    chapter: 3,
    targetId: 'lem-3.11',
    signal: 'Repunit $R_n = 11\\dots 1$ or $b^n - 1$ divisibility',
    firstStrike:
      'Use $\\gcd(R_m^{(b)}, R_n^{(b)}) = R_{\\gcd(m, n)}^{(b)}$ and $R_m^{(b)} \\mid R_n^{(b)} \\iff m \\mid n$ (Lemma 3.11).',
    secondStrike:
      'Remember $v_3(R_n) = v_3(n)$, while $\\gcd(R_n, 10) = 1$ and $\\gcd(k, 10) = 1 \\implies k \\mid R_{\\varphi(9k)}$.',
    refs: [{ label: 'Lem 3.11', chapter: 3, targetId: 'lem-3.11' }],
  },
  {
    id: 11,
    part: 'I',
    chapter: 3,
    targetId: 'thm-3.14',
    signal: 'Finite expansion in $1/k!$ or dyadic rationals',
    firstStrike:
      'Clear denominators by $k!$ or express fraction via geometric sum $2^{-a}/(1 - 2^{-d})$ (Theorem 3.5).',
    secondStrike:
      'Check uniqueness tail bound $\\sum_{k=r+1}^{n} \\frac{k - 1}{k!} < \\frac{1}{r!}$ and $0 \\le a_k \\le k - 1$ (Theorem 3.14).',
    refs: [
      { label: 'Thm 3.5', chapter: 3, targetId: 'thm-3.5' },
      { label: 'Thm 3.14', chapter: 3, targetId: 'thm-3.14' },
    ],
  },
  {
    id: 12,
    part: 'I',
    chapter: 4,
    targetId: 'lem-4.13',
    signal: 'Sum of contiguous subarray or tuple sum div. by $n$',
    firstStrike:
      'Form $n + 1$ prefix sums $S_0, \\dots, S_n \\pmod{n}$ and apply Pigeonhole (Lemma 4.13).',
    secondStrike:
      'For $m$-tuples $\\bmod p$, use zero-sum or cap-set bounds in $\\mathbb{F}_p^k$ (e.g. $9$ pts in $\\mathbb{F}_3^2$).',
    refs: [
      { label: 'Lem 4.13', chapter: 4, targetId: 'lem-4.13' },
      { label: 'Ch.4 L2.5', chapter: 4, targetId: 'l2.5' },
    ],
  },
  {
    id: 13,
    part: 'I',
    chapter: 4,
    targetId: 'thm-4.8',
    signal: 'Simultaneous congruences with non-coprime moduli $m_i$',
    firstStrike:
      'Check compatibility $a_i \\equiv a_j \\pmod{\\gcd(m_i, m_j)}$ (Theorem 4.8); split into maximal prime powers.',
    secondStrike:
      'Do not multiply non-coprime moduli; the unique solution lives modulo $\\operatorname{lcm}(m_1, \\dots, m_k)$.',
    refs: [
      { label: 'Thm 4.7', chapter: 4, targetId: 'thm-4.7' },
      { label: 'Thm 4.8', chapter: 4, targetId: 'thm-4.8' },
    ],
  },
  {
    id: 14,
    part: 'I',
    chapter: 4,
    targetId: 'lem-4.9',
    signal: 'Symmetric sum or product over $\\{1, \\dots, m\\}$ or $\\mathbb{Z}/m\\mathbb{Z}$',
    firstStrike:
      'Apply Equal Sets ($S + c$, $aS$ when $\\gcd(a, m) = 1$, or $k \\leftrightarrow k^{-1}$, Lemma 4.9).',
    secondStrike:
      'Pair $\\frac{1}{k} + \\frac{1}{p - k}$ in $H_{p-1}$ to extract $p$; verify $p \\ge 5$ for Wolstenholme $\\bmod p^2$.',
    refs: [
      { label: 'Lem 4.9', chapter: 4, targetId: 'lem-4.9' },
      { label: 'Thm 5.12', chapter: 5, targetId: 'thm-5.12' },
    ],
  },

  // =========================================================================
  // PART II: EULER, MULTIPLICATIVE FUNCTIONS, FLOORS & p-ADIC (15–28)
  // =========================================================================
  {
    id: 15,
    part: 'II',
    chapter: 5,
    targetId: 'thm-5.10',
    signal: 'Huge power tower $a^{b^c} \\bmod m$',
    firstStrike:
      'Factor $m$, compute $\\varphi(m)$, check $\\gcd(a, m) = 1$, and cascade Euler’s Theorem (Theorem 5.10) upward.',
    secondStrike:
      'Do not reduce exponents $\\bmod m$. If $\\gcd(a, m) > 1$, split $m$ by CRT or use $a^k \\equiv a^{\\varphi(m) + (k \\bmod \\varphi(m))} \\pmod{m}$ for $k \\ge \\varphi(m)$ (Lemma 5.15).',
    refs: [
      { label: 'Thm 5.10', chapter: 5, targetId: 'thm-5.10' },
      { label: 'Lem 5.15', chapter: 5, targetId: 'lem-5.15' },
    ],
  },
  {
    id: 16,
    part: 'II',
    chapter: 5,
    targetId: 'thm-5.4',
    signal: '$(p - k)! \\bmod p$ or $\\sum_{k=1}^{N} k! \\bmod 10^r$',
    firstStrike:
      'Anchor at Wilson $(p - 1)! \\equiv -1 \\pmod{p}$ (Theorem 5.4) and step backward; truncate $k! \\equiv 0 \\pmod{10^r}$ once $v_5(k!) \\ge r$ (always guaranteed by $k \\ge 5r$, and earlier for $r \\ge 6$).',
    secondStrike:
      'Verify $p$ is prime before quoting Wilson; for composite $n > 4$, $(n - 1)! \\equiv 0 \\pmod{n}$ (unique exception $n = 4$, where $3! \\equiv 2 \\pmod{4}$).',
    refs: [{ label: 'Thm 5.4', chapter: 5, targetId: 'thm-5.4' }],
  },
  {
    id: 17,
    part: 'II',
    chapter: 5,
    targetId: 'thm-5.13',
    signal: '$\\binom{N}{K} \\bmod p$ or parity in Pascal’s Triangle',
    firstStrike:
      'Convert $N, K$ to base $p$ and apply Lucas’s Theorem $\\prod \\binom{N_i}{K_i} \\pmod{p}$ (Theorem 5.13).',
    secondStrike:
      'Any base-$p$ digit $K_i > N_i$ makes the binomial coefficient vanish $\\bmod p$; row $n$ has $2^{S_2(n)}$ odd entries.',
    refs: [{ label: 'Thm 5.13', chapter: 5, targetId: 'thm-5.13' }],
  },
  {
    id: 18,
    part: 'II',
    chapter: 6,
    targetId: 'thm-6.3',
    signal: '$\\tau(n)$, $\\sum d_i$, $\\sum 1/d_i$, or $\\prod d_i$',
    firstStrike:
      'Pair $d \\leftrightarrow n/d$: $\\prod d = n^{\\tau(n)/2}$, $\\sum \\frac{1}{d} = \\frac{\\sigma(n)}{n}$; $\\tau(n)$ odd $\\iff n$ square (Theorem 6.3).',
    secondStrike:
      'If $\\tau(n)$ is given in prime factors, list possible exponent shapes $(a_1, \\dots, a_r)$.',
    refs: [{ label: 'Thm 6.3', chapter: 6, targetId: 'thm-6.3' }],
  },
  {
    id: 19,
    part: 'II',
    chapter: 6,
    targetId: 'l2.1',
    signal: 'Divisors split into residue classes ($\\bmod 3, 4$)',
    firstStrike:
      'Express difference as $\\sum_{d \\mid n} \\chi(d)$ using a completely multiplicative character $\\chi$.',
    secondStrike:
      'Evaluate $\\sum_{d \\mid p^k} \\chi(d)$ locally at each prime power $p^k$.',
    refs: [{ label: 'Ch.6 L2.1', chapter: 6, targetId: 'l2.1' }],
  },
  {
    id: 20,
    part: 'II',
    chapter: 6,
    targetId: 'thm-6.15',
    signal: 'Divisor sum $g(n) = \\sum_{d \\mid n} f(d)$ or $\\sum_{k=1}^{n} \\gcd(k, n)$',
    firstStrike:
      'Recognize Dirichlet convolution $g = f * \\mathbf{1}$ and invert via Möbius $f = g * \\mu$ (Theorem 6.15).',
    secondStrike:
      'Check multiplicativity of $f$ and $g$ first; once multiplicative, verifying an identity on prime powers $n = p^e$ suffices.',
    refs: [
      { label: 'Thm 6.10', chapter: 6, targetId: 'thm-6.10' },
      { label: 'Thm 6.15', chapter: 6, targetId: 'thm-6.15' },
    ],
  },
  {
    id: 21,
    part: 'II',
    chapter: 6,
    targetId: 'thm-6.5',
    signal: 'Even perfect number or $\\sigma(n) = kn$',
    firstStrike:
      'Invoke Euclid–Euler $n = 2^{p-1}(2^p - 1)$ with $p$ and $2^p - 1$ prime (Theorem 6.5), or track the ratio $\\sigma(n)/n$.',
    secondStrike:
      'Remember $\\sigma(p^e)/p^e < \\frac{p}{p - 1}$; test prime powers to bound small prime factors.',
    refs: [{ label: 'Thm 6.5', chapter: 6, targetId: 'thm-6.5' }],
  },
  {
    id: 22,
    part: 'II',
    chapter: 7,
    targetId: 'thm-7.5',
    signal: 'Sum $\\sum_{k=0}^{n-1} \\lfloor x + k/n \\rfloor$ or $\\sum_{k=1}^{q-1} \\lfloor kp/q \\rfloor$',
    firstStrike:
      'Apply Hermite’s Identity ($= \\lfloor nx \\rfloor$, Theorem 7.5) or Gauss’s Lattice Sum (Theorem 7.7).',
    secondStrike:
      'Check summation bounds carefully ($0$ to $n - 1$ vs. truncated slice; $d = \\gcd(p, q)$).',
    refs: [
      { label: 'Thm 7.5', chapter: 7, targetId: 'thm-7.5' },
      { label: 'Thm 7.7', chapter: 7, targetId: 'thm-7.7' },
    ],
  },
  {
    id: 23,
    part: 'II',
    chapter: 7,
    targetId: 'l2.1',
    signal: 'Floor eq. $|ax - \\lfloor bx \\rfloor| = c$ or $f(n) = n + \\lfloor\\sqrt{n}\\rfloor$',
    firstStrike:
      'Split $x = n + f$ ($n \\in \\mathbb{Z}, 0 \\le f < 1$) or locate square intervals $k^2 \\le n < (k + 1)^2$.',
    secondStrike:
      'Do not square or invert inequalities with floors without checking signs.',
    refs: [
      { label: 'Ch.7 L2.1', chapter: 7, targetId: 'l2.1' },
      { label: 'Ch.7 L2.4', chapter: 7, targetId: 'l2.4' },
    ],
  },
  {
    id: 24,
    part: 'II',
    chapter: 7,
    targetId: 'thm-7.11',
    signal: 'Integer or fractional part of $(a + \\sqrt{b})^n$',
    firstStrike:
      'Pair with algebraic conjugate: $S_n = (a + \\sqrt{b})^n + (a - \\sqrt{b})^n \\in 2\\mathbb{Z}$ (Theorem 7.11).',
    secondStrike:
      'Check the sign of $\\beta = a - \\sqrt{b} \\in (-1, 1)$: if $0 < \\beta < 1$, $\\lfloor \\alpha^n \\rfloor = S_n - 1$ ($n \\ge 1$); if $-1 < \\beta < 0$, parity of $n$ alternates $\\lfloor \\alpha^n \\rfloor$ between $S_n - 1$ (even $n$) and $S_n$ (odd $n$).',
    refs: [{ label: 'Thm 7.11', chapter: 7, targetId: 'thm-7.11' }],
  },
  {
    id: 25,
    part: 'II',
    chapter: 7,
    targetId: 'thm-7.10',
    signal: 'Two sequences partitioning $\\mathbb{Z}_{>0}$ via $\\lfloor n\\alpha \\rfloor, \\lfloor n\\beta \\rfloor$',
    firstStrike:
      'Apply Beatty’s Theorem (Theorem 7.10): check $\\alpha, \\beta > 0$ irrational and $1/\\alpha + 1/\\beta = 1$.',
    secondStrike:
      'If $\\alpha, \\beta \\in \\mathbb{Q}$, Beatty’s partition fails at common multiples.',
    refs: [{ label: 'Thm 7.10', chapter: 7, targetId: 'thm-7.10' }],
  },
  {
    id: 26,
    part: 'II',
    chapter: 8,
    targetId: 'thm-8.5',
    signal: 'Power $p^e \\parallel n!$ or trailing zeros of $n!$ in base $b$',
    firstStrike:
      'Use Legendre $\\frac{n - S_p(n)}{p - 1}$ (Theorem 8.5); take $\\min_{p \\mid b} \\lfloor v_p(n!)/v_p(b) \\rfloor$.',
    secondStrike:
      'Do not assume the largest prime factor of $b$ is the bottleneck (e.g. $24 = 2^3 \\cdot 3$).',
    refs: [
      { label: 'Thm 8.5', chapter: 8, targetId: 'thm-8.5' },
      { label: 'Ch.8 L2.1', chapter: 8, targetId: 'l2.1' },
    ],
  },
  {
    id: 27,
    part: 'II',
    chapter: 8,
    targetId: 'thm-8.6',
    signal: 'Exact prime power $p^e \\parallel \\binom{m + n}{m}$ or $\\binom{2n}{n}$',
    firstStrike:
      'Apply Kummer’s Theorem (Theorem 8.6): count carries in $m + n$ in base $p$; $v_2\\binom{2n}{n} = S_2(n)$.',
    secondStrike:
      'For $\\binom{p^k}{j}$ ($1 \\le j < p^k$), recall the direct formula $v_p\\binom{p^k}{j} = k - v_p(j)$.',
    refs: [{ label: 'Thm 8.6', chapter: 8, targetId: 'thm-8.6' }],
  },
  {
    id: 28,
    part: 'II',
    chapter: 8,
    targetId: 'thm-8.9',
    signal: 'High powers in $x^n \\pm y^n$ or $a^x - b^y = c$',
    firstStrike:
      'Apply LTE (Theorems 8.9 and 8.10) after factoring out $\\gcd(x, y)$, or Zsigmondy (Theorem 8.11) to force primitive primes and bound $n$.',
    secondStrike:
      'Verify $p \\nmid x, y$ first, watch for even-$n$ sums ($v_p = 0$ for odd $p \\mid x + y$; $v_2 = 1$ for $p = 2$), check $4 \\mid (x - y)$ at $p = 2$, and test all three Zsigmondy exceptions.',
    refs: [
      { label: 'Thm 8.9', chapter: 8, targetId: 'thm-8.9' },
      { label: 'Thm 8.10', chapter: 8, targetId: 'thm-8.10' },
      { label: 'Thm 8.11', chapter: 8, targetId: 'thm-8.11' },
    ],
  },

  // =========================================================================
  // PART III: ORDERS, RECIPROCITY, POLYNOMIALS & DIOPHANTINES (29–36)
  // =========================================================================
  {
    id: 29,
    part: 'III',
    chapter: 9,
    targetId: 'thm-9.2',
    signal: 'Period of $z \\mapsto z^k$ on $S^1$, or prime $p \\mid a^n - 1$',
    firstStrike:
      'Use multiplicative order $\\operatorname{ord}_p(a) \\mid n$ and $p \\equiv 1 \\pmod{\\operatorname{ord}_p(a)}$ (Theorem 9.2); Möbius for exact period.',
    secondStrike:
      'Distinguish “period divides $n$” from “exact period equals $n$”.',
    refs: [
      { label: 'Thm 9.2', chapter: 9, targetId: 'thm-9.2' },
      { label: 'Ch.9 L2.1', chapter: 9, targetId: 'l2.1' },
    ],
  },
  {
    id: 30,
    part: 'III',
    chapter: 9,
    targetId: 'thm-9.16',
    signal: '$p \\mid (x^2 + y^2)$ with $p \\equiv 3 \\pmod{4}$, or $x^2 + y^2 = N$',
    firstStrike:
      'Since $\\left(\\frac{-1}{p}\\right) = -1$, force $p \\mid x$ and $p \\mid y$ (Theorem 9.16); check $v_q(N)$ even for all $q \\equiv 3 \\pmod{4}$.',
    secondStrike:
      'Reducing modulo $4$ already rules out $N \\equiv 3 \\pmod{4}$; prime factors $\\equiv 3 \\pmod{4}$ must appear to even powers.',
    refs: [
      { label: 'Thm 9.16', chapter: 9, targetId: 'thm-9.16' },
      { label: 'Thm 9.18', chapter: 9, targetId: 'thm-9.18' },
    ],
  },
  {
    id: 31,
    part: 'III',
    chapter: 9,
    targetId: 'thm-9.15',
    signal: 'Quadratic congruence $ax^2 + bx + c \\equiv 0 \\pmod{p}$',
    firstStrike:
      'Complete the square $(2ax + b)^2 \\equiv b^2 - 4ac \\pmod{p}$ and evaluate $\\left(\\frac{\\Delta}{p}\\right)$ via QR (Theorem 9.15).',
    secondStrike:
      'Handle $p = 2$ and $p \\mid a$ separately before multiplying by $4a$, and check $\\Delta \\equiv 0 \\pmod{p}$ ($1$ double root) before applying Euler’s criterion.',
    refs: [{ label: 'Thm 9.15', chapter: 9, targetId: 'thm-9.15' }],
  },
  {
    id: 32,
    part: 'III',
    chapter: 10,
    targetId: 'thm-10.4',
    signal: 'Integer polynomial $P \\in \\mathbb{Z}[X]$ at integer arguments',
    firstStrike:
      'Use $(a - b) \\mid (P(a) - P(b))$ (Theorem 10.4) everywhere; check parity of $P(0)$ and $P(1)$.',
    secondStrike:
      'Cycles $P(a_1) = a_2, \\dots, P(a_k) = a_1$ have constant step $|a_{i+1} - a_i|$, forcing $k \\le 2$.',
    refs: [{ label: 'Thm 10.4', chapter: 10, targetId: 'thm-10.4' }],
  },
  {
    id: 33,
    part: 'III',
    chapter: 10,
    targetId: 'thm-10.6',
    signal: 'Prove $x \\in \\mathbb{Q}$ is an integer, or irreducibility over $\\mathbb{Q}$',
    firstStrike:
      'Build monic $P(x) = 0$ in $\\mathbb{Z}[X]$ (Theorem 10.6 $\\implies x \\in \\mathbb{Z}$); shift $P(X + a)$ for Eisenstein (Theorem 10.15).',
    secondStrike:
      'Verify $P$ is monic before concluding rational roots are integers, and confirm $P$ is primitive before transferring irreducibility from $\\mathbb{Q}[X]$ to $\\mathbb{Z}[X]$.',
    refs: [
      { label: 'Thm 10.6', chapter: 10, targetId: 'thm-10.6' },
      { label: 'Thm 10.15', chapter: 10, targetId: 'thm-10.15' },
    ],
  },
  {
    id: 34,
    part: 'III',
    chapter: 11,
    targetId: 'thm-11.1',
    signal: 'Quadratic Diophantine $x^2 + ax + b = y^2$ or $xy + ax + by = c$',
    firstStrike:
      'Complete the square ($4y^2 - (2x + a)^2 = 4b - a^2$, Theorem 11.1) or apply SFFT $(x + b)(y + a) = c + ab$ (scale by $d$ first for $dxy + ax + by = c$).',
    secondStrike:
      'Test negative divisor pairs as well as positive ones over $\\mathbb{Z}$, and check parity or congruence filters when solving back for $x$ and $y$.',
    refs: [{ label: 'Thm 11.1', chapter: 11, targetId: 'thm-11.1' }],
  },
  {
    id: 35,
    part: 'III',
    chapter: 11,
    targetId: 'thm-11.4',
    signal: 'Higher-degree polynomial $P(n) = y^2$ (e.g. deg. $4$ or $6$)',
    firstStrike:
      'Sandwich $P(n)$ between consecutive squares $Q(n)^2 < P(n) < (Q(n) + 1)^2$ (Theorem 11.4).',
    secondStrike:
      'Test all small $n$ below the threshold where the bounding inequality starts holding.',
    refs: [{ label: 'Thm 11.4', chapter: 11, targetId: 'thm-11.4' }],
  },
  {
    id: 36,
    part: 'III',
    chapter: 11,
    targetId: 'thm-11.11',
    signal: 'Symmetric $a^2 + b^2 + k = mab$ or $a^2 + b^2 = q(ab + 1)$',
    firstStrike:
      'Enlarge the domain to include $0$ when needed, assume minimal $a + b$ with $a \\ge b$, and flip via Vieta root $a\' = mb - a = (b^2 + k)/a$ (or $(b^2 - q)/a$ for $a^2 + b^2 = q(ab + 1)$, Theorem 11.11).',
    secondStrike:
      'Rule out $a\' < 0$ (domain membership), and check the boundary $a\' = 0$ ($b^2 + k = 0$ or $b^2 = q$) and diagonal $a = b$ before claiming $a\' < a$.',
    refs: [{ label: 'Thm 11.11', chapter: 11, targetId: 'thm-11.11' }],
  },
  {
    id: 37,
    part: 'I',
    chapter: 2,
    targetId: 'thm-2.17',
    signal: 'Constructive existence: "prove infinitely many $n$ such that..." or prescribed primes mod $d$',
    firstStrike:
      'Assign disjoint prime-power divisibility via CRT (Theorem 4.7), invoke Dirichlet’s Theorem (Theorem 2.17) on $\\gcd(a, d) = 1$, or generate infinite algebraic families via Pell recurrences.',
    secondStrike:
      'Verify $\\gcd(a, d) = 1$ before applying Dirichlet and ensure all chosen CRT moduli are pairwise coprime so no local constraints collide.',
    refs: [
      { label: 'Thm 2.17', chapter: 2, targetId: 'thm-2.17' },
      { label: 'Thm 4.7', chapter: 4, targetId: 'thm-4.7' },
    ],
  },
  {
    id: 38,
    part: 'III',
    chapter: 9,
    targetId: 'thm-9.21',
    signal: 'Quadratic congruence $x^2 \\equiv a \\pmod{n}$ with composite $n$ or prime power $2^k, p^k$',
    firstStrike:
      'Split $n$ into prime powers by CRT: for $\\gcd(a, n) = 1$, require $\\left(\\frac{a}{p}\\right) = 1$ for odd $p^k$, $a \\equiv 1 \\pmod{4}$ for $4 \\parallel n$, and $a \\equiv 1 \\pmod{8}$ for $2^k$ ($k \\ge 3$, Theorem 9.21).',
    secondStrike:
      'Do not conclude solvability from a composite Jacobi symbol $\\left(\\frac{a}{n}\\right) = 1$ alone: $\\left(\\frac{2}{15}\\right) = 1$ even though $x^2 \\equiv 2 \\pmod{15}$ has no solution.',
    refs: [
      { label: 'Thm 9.21', chapter: 9, targetId: 'thm-9.21' },
      { label: 'Thm 9.20', chapter: 9, targetId: 'thm-9.20' },
    ],
  },
  {
    id: 39,
    part: 'III',
    chapter: 10,
    targetId: 'thm-10.24',
    signal: 'Polynomial root multiplicity or arbitrary function $h: \\mathbb{F}_p \\to \\mathbb{F}_p$ in $\\mathbb{F}_p[X]$',
    firstStrike:
      'Check exact splitting $f(X) \\mid (X^p - X)$ or interpolate directly via indicator polynomials $\\varepsilon_a(X) = 1 - (X - a)^{p-1}$ of degree $\\le p - 1$ (Theorem 10.24).',
    secondStrike:
      'Do not confuse pointwise agreement $f(a) \\equiv g(a) \\pmod{p}$ with coefficient equality: $X^p - X$ vanishes everywhere on $\\mathbb{F}_p$ yet is nonzero in $\\mathbb{F}_p[X]$.',
    refs: [
      { label: 'Thm 10.24', chapter: 10, targetId: 'thm-10.24' },
      { label: 'Thm 10.8', chapter: 10, targetId: 'thm-10.8' },
    ],
  },
  {
    id: 40,
    part: 'III',
    chapter: 10,
    targetId: 'thm-10.25',
    signal: 'Sum of roots of unity, cyclotomic trig value, or bounded algebraic integer $|\\alpha_i| \\le 1$',
    firstStrike:
      'Form the monic minimal polynomial in $\\mathbb{Z}[X]$, track every Galois conjugate, and apply Kronecker’s Unit-Circle Theorem (Theorem 10.25) to force roots of unity.',
    secondStrike:
      'Checking $|\\alpha| \\le 1$ on $\\alpha$ alone is not enough: every Galois conjugate $\\alpha_i$ must satisfy $|\\alpha_i| \\le 1$.',
    refs: [
      { label: 'Thm 10.25', chapter: 10, targetId: 'thm-10.25' },
      { label: 'Thm 10.19', chapter: 10, targetId: 'thm-10.19' },
    ],
  },
  {
    id: 41,
    part: 'III',
    chapter: 11,
    targetId: 'thm-11.18',
    signal: 'Sum of three squares $x^2 + y^2 + z^2 = n$ or $4^a(8b + 7)$ obstruction',
    firstStrike:
      'Reduce modulo $8$ (squares lie in $\\{0, 1, 4\\}$, blocking $8b + 7$) and descend by parity modulo $4$ whenever $4 \\mid n$ (Theorem 11.18).',
    secondStrike:
      'Three squares fail precisely on $4^a(8b + 7)$ ($a, b \\ge 0$), whereas four squares represent every non-negative integer (Theorem 11.17); keep the $3$-square and $4$-square criteria separate.',
    refs: [
      { label: 'Thm 11.18', chapter: 11, targetId: 'thm-11.18' },
      { label: 'Thm 11.17', chapter: 11, targetId: 'thm-11.17' },
    ],
  },
  {
    id: 42,
    part: 'III',
    chapter: 11,
    targetId: 'thm-11.19',
    signal: 'Tight rational approximation $|x - a/b| < \\frac{1}{2b^2}$, Farey neighbors, or mediants',
    firstStrike:
      'Invoke Legendre’s continued-fraction criterion ($a/b$ must be a convergent $p_k/q_k$, Theorem 11.19) or the Farey unimodular determinant $bc - ad = 1$ (Theorem 11.20).',
    secondStrike:
      'Verify $\\gcd(a, b) = 1$, $b > 0$, and the strict constant $\\frac{1}{2b^2}$ before claiming $a/b$ is a convergent (the bound $\\frac{1}{b^2}$ alone is too weak).',
    refs: [
      { label: 'Thm 11.19', chapter: 11, targetId: 'thm-11.19' },
      { label: 'Thm 11.20', chapter: 11, targetId: 'thm-11.20' },
    ],
  },
];
