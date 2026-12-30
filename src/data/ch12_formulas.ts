export interface FormulaRefLink {
  label: string;
  chapter: number;
  targetId: string;
}

export interface FormulaCardRow {
  concept: string;
  refs: FormulaRefLink[];
  formula: string;
  traps: string;
}

export interface MasterFormulaCard {
  num: number;
  section: string;
  tableLabel: string;
  chapters: number[];
  title: string;
  caption: string;
  primaryTarget: { chapter: number; targetId: string };
  rows: FormulaCardRow[];
}

export interface TriageStep {
  num: number;
  title: string;
  body: string;
}

export const CH12_TRIAGE_PROTOCOL: TriageStep[] = [
  {
    num: 1,
    title: 'Classify the Problem Domain',
    body: 'Is it linear/lattice (Chapter 1), prime-exponent/factoring (Chapter 2), digit/base (Chapter 3), modular/CRT/Hensel/Euler (Chapters 4 and 5), divisor-sum (Chapter 6), floor/conjugate (Chapter 7), valuation/LTE (Chapter 8), orders/QR/two-squares (Chapter 9), integer polynomial (Chapter 10), or nonlinear Diophantine (Chapter 11)?',
  },
  {
    num: 2,
    title: 'Test Small Cases and Check Section 12.2 Signals',
    body: 'Spend 60 seconds testing small cases ($n = 1, 2, 3$) and checking standard obstructions ($\\bmod 3, 4, 8, 9$, parity, or size bounding).',
  },
  {
    num: 3,
    title: 'Audit Hypotheses Before Committing',
    body: 'Before quoting Euler ($a^{\\varphi(n)} \\equiv 1$), LTE ($v_p(x^n \\pm y^n)$), Beatty, Kronecker, or Zsigmondy, verify $\\gcd(a, n) = 1$, $p \\nmid x, y$, parity of $n$, $4 \\mid (x - y)$, irrationality, all Galois conjugates, and the three Zsigmondy exceptions.',
  },
  {
    num: 4,
    title: 'Sanity-Check Boundary Cases on Exit',
    body: 'On UGA MSQ/SCQ and UGB proofs, test $p = 2, 3$, $n = 0, 1$, negative integer roots, and exact equality thresholds before boxing your final answer.',
  },
];

/**
 * Section 12.1: Eleven Master Formula Reference Cards (Tables 12.1–12.11)
 */
export const CH12_FORMULA_CARDS: MasterFormulaCard[] = [
  {
    num: 1,
    section: '12.1.1',
    tableLabel: 'Table 12.1',
    chapters: [1],
    title: 'Chapter 1: Divisibility, Division Algorithm, Euclidean Structure & Ideals',
    caption: 'Euclidean structure, Bézout, ideals, and linear Diophantine equations.',
    primaryTarget: { chapter: 1, targetId: 'thm-1.10' },
    rows: [
      {
        concept: 'Division Algorithm',
        refs: [{ label: 'Thm 1.3', chapter: 1, targetId: 'thm-1.3' }],
        formula:
          'For $a, b \\in \\mathbb{Z}$ ($b \\ne 0$), unique $q, r \\in \\mathbb{Z}$ satisfy $a = bq + r$ with $0 \\le r < |b|$. For $b > 0$, $q = \\lfloor a/b \\rfloor$.',
        traps:
          'Trap for $a < 0, b > 0$: never truncate toward $0$; $-23 = 5(-5) + 2$ ($r = 2$, not $-3$).',
      },
      {
        concept: 'Divisibility Bounds',
        refs: [{ label: 'Thm 1.5', chapter: 1, targetId: 'thm-1.5' }],
        formula:
          '$a \\mid b$ and $b \\ne 0 \\implies |a| \\le |b|$; $d \\mid a, d \\mid b \\implies d \\mid (ax + by)$ ($\\forall x, y \\in \\mathbb{Z}$).',
        traps:
          'Crucial in bounding arguments: if $a \\mid b$ and $0 \\le |b| < |a|$, then $b = 0$.',
      },
      {
        concept: 'Euclidean Reduction',
        refs: [
          { label: 'Lem 1.9', chapter: 1, targetId: 'lem-1.9' },
          { label: 'Thm 1.10', chapter: 1, targetId: 'thm-1.10' },
        ],
        formula:
          'For $a, b \\in \\mathbb{Z}$ not both $0$: $\\gcd(a, b) = \\gcd(a - kb, b)$ ($\\forall k \\in \\mathbb{Z}$); when $b \\ne 0$, $\\gcd(a, b) = \\gcd(b, a \\bmod b)$, and $\\gcd(a, 0) = |a|$ ($a \\ne 0$).',
        traps:
          'Works for polynomials too: subtract multiples of one generator to eliminate high powers of $n$.',
      },
      {
        concept: 'Bézout & Ideals',
        refs: [
          { label: 'Thm 1.7', chapter: 1, targetId: 'thm-1.7' },
          { label: 'Thm 1.15', chapter: 1, targetId: 'thm-1.15' },
        ],
        formula:
          'For $a, b$ not both $0$: $\\gcd(a, b) = \\min\\{ax + by > 0 : x, y \\in \\mathbb{Z}\\}$; $a\\mathbb{Z} + b\\mathbb{Z} = \\gcd(a, b)\\mathbb{Z}$, and for $a, b \\ne 0$, $a\\mathbb{Z} \\cap b\\mathbb{Z} = \\operatorname{lcm}(a, b)\\mathbb{Z}$.',
        traps:
          'Any nonempty $S \\subseteq \\mathbb{Z}$ ($S \\neq \\{0\\}$) closed under subtraction has the form $S = d\\mathbb{Z}$ ($d = \\min S_{>0}$); if $S = \\{0\\}$, $d = 0$.',
      },
      {
        concept: 'Euclid’s Lemma',
        refs: [{ label: 'Thm 1.8', chapter: 1, targetId: 'thm-1.8' }],
        formula:
          'Prime $p \\mid ab \\implies p \\mid a$ or $p \\mid b$; more generally (Thm 1.8(d)), $\\gcd(a, b) = 1$ and $a \\mid bc \\implies a \\mid c$.',
        traps:
          'Coprimality is mandatory: $6 \\mid 4 \\cdot 3$, yet $6 \\nmid 4$ and $6 \\nmid 3$. Also by Thm 1.8(c), $a \\mid c$, $b \\mid c$, and $\\gcd(a, b) = 1 \\implies ab \\mid c$.',
      },
      {
        concept: 'Linear Diophantine',
        refs: [{ label: 'Thm 1.12', chapter: 1, targetId: 'thm-1.12' }],
        formula:
          'For $a, b \\in \\mathbb{Z}$ not both $0$: $ax + by = c$ is solvable over $\\mathbb{Z}^2 \\iff d = \\gcd(a, b) \\mid c$; $x = x_0 + \\frac{b}{d}t$, $y = y_0 - \\frac{a}{d}t$ ($t \\in \\mathbb{Z}$).',
        traps:
          'Divide by $d$ first to get $(A, B, C) = (a/d, b/d, c/d)$. The lattice step is $(B, -A)$. When $d \\mid c$ and $a, b > 0, c \\ge 0$, the count in $\\mathbb{Z}_{\\ge 0}^2$ is $\\lfloor C/(AB) \\rfloor$ or $\\lfloor C/(AB) \\rfloor + 1$ ($= \\lfloor dc/(ab) \\rfloor + 0$ or $1$); check the endpoints directly.',
      },
      {
        concept: 'Two-Coin Frobenius',
        refs: [{ label: 'Thm 1.13', chapter: 1, targetId: 'thm-1.13' }],
        formula:
          'For $a, b \\ge 2$ with $\\gcd(a, b) = 1$: largest integer outside $a\\mathbb{Z}_{\\ge 0} + b\\mathbb{Z}_{\\ge 0}$ is $ab - a - b$, with $(a - 1)(b - 1)/2$ nonnegative gaps.',
        traps:
          'For $0 \\le n \\le ab - a - b$, exactly one of $n$ and $(ab - a - b) - n$ is representable. If $x, y \\ge 1$ strictly, the largest non-representable integer shifts up to $ab$.',
      },
    ],
  },
  {
    num: 2,
    section: '12.1.2',
    tableLabel: 'Table 12.2',
    chapters: [2],
    title: 'Chapter 2: Primes, Fundamental Theorem of Arithmetic, Valuations & Factoring',
    caption: 'FTA, valuation lattice laws, irrationality criteria, and algebraic factorizations.',
    primaryTarget: { chapter: 2, targetId: 'thm-2.13' },
    rows: [
      {
        concept: 'FTA',
        refs: [{ label: 'Thm 2.7', chapter: 2, targetId: 'thm-2.7' }],
        formula:
          'Every integer $n > 1$ writes uniquely (up to order) as $n = \\prod_p p^{v_p(n)}$ with $v_p(n) \\in \\mathbb{Z}_{\\ge 0}$.',
        traps:
          'Fails in non-UFD rings such as $\\mathbb{Z}[\\sqrt{-5}]$; always specify factorization over $\\mathbb{Z}$.',
      },
      {
        concept: 'Multiset $v_p$ Laws',
        refs: [
          { label: 'Def 2.12', chapter: 2, targetId: 'def-2.12' },
          { label: 'Thm 2.13', chapter: 2, targetId: 'thm-2.13' },
        ],
        formula:
          'For $a, b, n, k \\in \\mathbb{Z}_{>0}$: $v_p(ab) = v_p(a) + v_p(b)$; $a \\mid b \\iff v_p(a) \\le v_p(b)\\;\\forall p$; $n = m^k \\iff k \\mid v_p(n)\\;\\forall p$.',
        traps:
          'Converts multiplicative divisibility and $k$-th power equations into linear exponent inequalities.',
      },
      {
        concept: '2- & 3-Var. Lattice',
        refs: [
          { label: 'Thm 1.11', chapter: 1, targetId: 'thm-1.11' },
          { label: 'Thm 2.14', chapter: 2, targetId: 'thm-2.14' },
        ],
        formula:
          'For $a, b, c \\in \\mathbb{Z}_{>0}$: $\\gcd(a, b)\\operatorname{lcm}(a, b) = ab$; $\\gcd(a, b, c)\\operatorname{lcm}(ab, bc, ca) = abc$ and $\\operatorname{lcm}(a, b, c)\\gcd(ab, bc, ca) = abc$.',
        traps:
          '$\\gcd(a, b, c)\\operatorname{lcm}(a, b, c) \\ne abc$ in general; prove identities via $\\alpha \\le \\beta \\le \\gamma$ at any prime $p$.',
      },
      {
        concept: '$\\sqrt{n}$ Sieve Bound',
        refs: [{ label: 'Thm 2.4', chapter: 2, targetId: 'thm-2.4' }],
        formula: 'Every composite $n > 1$ has a prime factor $p \\le \\sqrt{n}$.',
        traps: 'To test primality of $n$, check only primes $p \\le \\lfloor\\sqrt{n}\\rfloor$.',
      },
      {
        concept: 'Irrationality Criteria',
        refs: [{ label: 'Thm 2.16', chapter: 2, targetId: 'thm-2.16' }],
        formula:
          '$\\sqrt[k]{n} \\in \\mathbb{Q} \\iff n = m^k$ for some $m \\in \\mathbb{Z}_{\\ge 0}$ ($n \\in \\mathbb{Z}_{\\ge 0}, k \\ge 2$); $\\log_a b \\in \\mathbb{Q} \\iff a^r = b^s$ ($a, b \\in \\mathbb{Z}_{\\ge 2};\\; r, s \\in \\mathbb{Z}_{>0}$).',
        traps:
          'Irrational whenever prime supports differ (e.g. $6, 15$) or exponent vectors are non-proportional (e.g. $12 = 2^2\\cdot 3$ and $18 = 2\\cdot 3^2$, so $\\ln 12 / \\ln 18 \\notin \\mathbb{Q}$).',
      },
      {
        concept: 'SFFT',
        refs: [{ label: 'WE 2.19', chapter: 2, targetId: 'we-2.19' }],
        formula:
          '$xy + ax + by = k \\iff (x + b)(y + a) = k + ab$; for $c \\neq 0$, $cxy + ax + by = k \\iff (cx + b)(cy + a) = ck + ab$.',
        traps:
          'Test negative divisor pairs as well as positive ones over $\\mathbb{Z}$; for $c \\neq \\pm 1$, retain only divisors $u \\mid (ck + ab)$ with $u \\equiv b \\pmod{c}$ and $(ck + ab)/u \\equiv a \\pmod{c}$.',
      },
      {
        concept: 'Sophie Germain & Cyclotomics',
        refs: [{ label: 'Thm 2.15', chapter: 2, targetId: 'thm-2.15' }],
        formula:
          '$a^4 + 4b^4 = ((a + b)^2 + b^2)((a - b)^2 + b^2)$; $a^n - b^n = (a - b)\\sum_{j=0}^{n-1} a^{n-1-j}b^j$ and odd $a^n + b^n$; $a^3 + b^3 + c^3 - 3abc = \\frac{1}{2}(a + b + c)\\sum_{\\mathrm{cyc}}(a - b)^2$.',
        traps:
          'If $a^n + b^n$ is prime ($a, b \\ge 1, a + b \\ge 3, n \\ge 1$), then $n = 2^k$ ($k \\ge 0$). If $a^n - 1$ is prime ($a \\ge 2, n \\ge 2$), then $a = 2$ and $n$ is prime. Note $\\sum_{\\mathrm{cyc}}(a - b)^2 = 0 \\iff a = b = c$.',
      },
      {
        concept: 'Dirichlet Primes & No Prime Polynomial',
        refs: [
          { label: 'Thm 2.17', chapter: 2, targetId: 'thm-2.17' },
          { label: 'Thm 2.18', chapter: 2, targetId: 'thm-2.18' },
        ],
        formula:
          'For $d \\ge 1$ and $\\gcd(a, d) = 1$, $\\{a + kd : k \\ge 0\\}$ hits infinitely many primes; no non-constant $P \\in \\mathbb{Z}[X]$ produces only primes for all $n \\ge m$.',
        traps:
          'Always verify $\\gcd(a, d) = 1$ before quoting Dirichlet; for non-primality, pick $n_0 \\ge m$ with $|P(n_0)| \\ge 2$ and any prime $p \\mid P(n_0)$, which divides $P(n_0 + kp)$ for all $k$ (and $|P(n_0 + kp)| > p$ for large $k$).',
      },
    ],
  },
  {
    num: 3,
    section: '12.1.3',
    tableLabel: 'Table 12.3',
    chapters: [3],
    title: 'Chapter 3: Base Systems, Digit Sums, Block Rules, Repunits & Cantor Base',
    caption: 'Base-b systems, modular block criteria, repunits, and factorial bases.',
    primaryTarget: { chapter: 3, targetId: 'thm-3.5' },
    rows: [
      {
        concept: 'Base-$b$ Representation & Digits',
        refs: [
          { label: 'Thm 3.1', chapter: 3, targetId: 'thm-3.1' },
          { label: 'Thm 3.3', chapter: 3, targetId: 'thm-3.3' },
        ],
        formula:
          'For $b \\ge 2$ and $N \\in \\mathbb{Z}_{>0}$: unique base-$b$ expansion; $d_b(N) = \\lfloor\\log_b N\\rfloor + 1 = k \\iff b^{k-1} \\le N < b^k$.',
        traps:
          'Watch fractional carries in $\\lfloor m\\log_{10} n \\rfloor$ unless $\\log_{10} n \\in \\mathbb{Z}$.',
      },
      {
        concept: 'Digit Sum $S_b(n)$',
        refs: [{ label: 'Thm 3.9', chapter: 3, targetId: 'thm-3.9' }],
        formula:
          '$n \\equiv S_b(n) \\pmod{b - 1}$; $S_b(m + n) = S_b(m) + S_b(n) - (b - 1)c_b(m, n)$.',
        traps:
          'Subadditive: $S_b(m + n) \\le S_b(m) + S_b(n)$, $S_b(mn) \\le S_b(m)S_b(n)$; also $S_{10}(n) \\le 9\\,d_{10}(n)$ and digit product $g(n) = \\prod d_i \\le n$.',
      },
      {
        concept: 'Modulus & Block Tests',
        refs: [
          { label: 'Thm 3.7', chapter: 3, targetId: 'thm-3.7' },
          { label: 'Thm 3.8', chapter: 3, targetId: 'thm-3.8' },
        ],
        formula:
          '$2^k, 5^k$: last $k$ digits; $3, 9$: $\\sum d_i$; $11$: $\\sum (-1)^i d_i$; $1001 = 7 \\cdot 11 \\cdot 13$: alternating $3$-digit blocks; $999 = 27 \\cdot 37$: sum of $3$-digit blocks; $101$: alt. $2$-digit blocks.',
        traps:
          'Shortcut for $13$: $10^6 \\equiv 1 \\pmod{13}$ reduces decimal digit indices modulo $6$ with cyclic place weights $(+1, -3, -4, -1, +3, +4)$, equivalently $(+1, +10, +9, -1, -10, -9)$.',
      },
      {
        concept: 'Repunit GCD & Divisibility',
        refs: [
          { label: 'Def 3.10', chapter: 3, targetId: 'def-3.10' },
          { label: 'Lem 3.11', chapter: 3, targetId: 'lem-3.11' },
          { label: 'Thm 3.12', chapter: 3, targetId: 'thm-3.12' },
        ],
        formula:
          '$R_n^{(b)} = (b^n - 1)/(b - 1)$; $\\gcd(b^m - 1, b^n - 1) = b^{\\gcd(m, n)} - 1$; $\\gcd(R_m^{(b)}, R_n^{(b)}) = R_{\\gcd(m, n)}^{(b)}$.',
        traps:
          '$R_m^{(b)} \\mid R_n^{(b)} \\iff m \\mid n$. For base $10$ ($R_n = R_n^{(10)}$), $v_3(R_n) = v_3(n)$, while $\\gcd(R_n, 10) = 1$, and $\\gcd(k, 10) = 1 \\implies k \\mid R_{\\varphi(9k)}$.',
      },
      {
        concept: 'Factorial & Zeckendorf Bases',
        refs: [
          { label: 'Thm 3.13', chapter: 3, targetId: 'thm-3.13' },
          { label: 'Thm 3.14', chapter: 3, targetId: 'thm-3.14' },
          { label: 'Thm 3.15', chapter: 3, targetId: 'thm-3.15' },
        ],
        formula:
          '$N = \\sum_{i=1}^{m} f_i \\cdot i!$ ($0 \\le f_i \\le i$, $f_m > 0$); $q \\in \\mathbb{Q}_{>0}$: $q = a_1 + \\sum_{k=2}^{n} \\frac{a_k}{k!}$ ($a_1 \\in \\mathbb{Z}_{\\ge 0}$, $0 \\le a_k \\le k - 1$, $a_n > 0$ for $n \\ge 2$); Zeckendorf ($F_1 = F_2 = 1$): $N = \\sum F_{k_j}$ uniquely with $k_1 \\ge 2$ and $k_{j+1} \\ge k_j + 2$.',
        traps:
          'Greedy extraction works for all three bases (for $q = u/v$, termination occurs by $k \\le v$); Zeckendorf uniqueness relies on $\\sum_{0 \\le j,\\; k - 2j \\ge 2} F_{k - 2j} < F_{k+1}$ (with no two adjacent Fibonacci terms).',
      },
    ],
  },
  {
    num: 4,
    section: '12.1.4',
    tableLabel: 'Table 12.4',
    chapters: [4],
    title: 'Chapter 4: Congruences, Equal Sets, CRT & Modular Pigeonhole',
    caption: 'Modular cancellation, Equal Sets, CRT, and power-residue traps.',
    primaryTarget: { chapter: 4, targetId: 'thm-4.7' },
    rows: [
      {
        concept: 'Cancellation & Inverses',
        refs: [{ label: 'Thm 4.3', chapter: 4, targetId: 'thm-4.3' }],
        formula:
          '$ac \\equiv bc \\pmod{m} \\iff a \\equiv b \\pmod{m / \\gcd(c, m)}$; $c^{-1} \\bmod m$ exists $\\iff \\gcd(c, m) = 1$.',
        traps: 'Do not cancel $c$ without dividing the modulus by $\\gcd(c, m)$.',
      },
      {
        concept: 'Linear Congruence',
        refs: [{ label: 'Thm 4.5', chapter: 4, targetId: 'thm-4.5' }],
        formula:
          '$ax \\equiv b \\pmod{m}$ solvable $\\iff d = \\gcd(a, m) \\mid b$, giving $d$ solutions modulo $m$ ($x_0 + k\\frac{m}{d}$).',
        traps:
          'Divide $(a/d)x \\equiv b/d \\pmod{m/d}$ to find the base solution $x_0$, then lift by $m/d$.',
      },
      {
        concept: 'Equal Sets Principle',
        refs: [{ label: 'Lem 4.9', chapter: 4, targetId: 'lem-4.9' }],
        formula:
          'For a CRS $S$ and RRS $R$ modulo $m$: $S + c$ is a CRS; $aS$ is a CRS and $aR$ is an RRS iff $\\gcd(a, m) = 1$; $R^{-1} = \\{u^{-1} : u \\in R\\}$ is an RRS.',
        traps:
          'Drives quick proofs of FLT, Wilson, and Wolstenholme via permutation invariance (note $R + c$ is generally not an RRS).',
      },
      {
        concept: 'Modular Fractions',
        refs: [
          { label: 'Def 4.11', chapter: 4, targetId: 'def-4.11' },
          { label: 'Lem 4.12', chapter: 4, targetId: 'lem-4.12' },
        ],
        formula:
          'Over $\\mathbb{Z}_{(m)} = \\{r/a : \\gcd(a, m) = 1\\}$, $(r/a) \\mapsto ra^{-1} \\bmod m$ is a well-defined ring homomorphism.',
        traps:
          'Verify every denominator is coprime to $m$ (and to $p^2$ before Wolstenholme-style lifting).',
      },
      {
        concept: 'CRT & Idempotents',
        refs: [{ label: 'Thm 4.7', chapter: 4, targetId: 'thm-4.7' }],
        formula:
          'Pairwise coprime $m_i$: $M = \\prod m_i$, $M_i = M/m_i$, $M_i y_i \\equiv 1 \\pmod{m_i}$, $x \\equiv \\sum a_i e_i \\pmod{M}$ ($e_i = M_i y_i$).',
        traps:
          'Verify pairwise coprimality $\\gcd(m_i, m_j) = 1$ ($i \\ne j$) first; orthogonal idempotents satisfy $e_i^2 \\equiv e_i$, $e_i e_j \\equiv 0$ ($i \\ne j$), $\\sum e_i \\equiv 1 \\pmod{M}$.',
      },
      {
        concept: 'Non-Coprime CRT',
        refs: [{ label: 'Thm 4.8', chapter: 4, targetId: 'thm-4.8' }],
        formula:
          '$x \\equiv a_i \\pmod{m_i}$ solvable $\\iff a_i \\equiv a_j \\pmod{\\gcd(m_i, m_j)}\\;\\forall i, j$; unique $\\bmod \\operatorname{lcm}(m_1, \\dots, m_k)$.',
        traps:
          'Never multiply non-coprime moduli; split each $m_i$ into prime powers and check compatibility.',
      },
      {
        concept: 'Roots, Hensel Lifting & Power Traps',
        refs: [
          { label: 'Lem 4.15', chapter: 4, targetId: 'lem-4.15' },
          { label: 'Thm 4.16', chapter: 4, targetId: 'thm-4.16' },
        ],
        formula:
          'Nonzero deg-$d$ polynomial over $\\mathbb{F}_p$ has $\\le d$ roots; $x^2 \\equiv x \\pmod{n}$ has $2^{\\omega(n)}$ roots. $x^2 \\bmod 8 \\in \\{0, 1, 4\\}$; $x^3 \\bmod 7, 9 \\in \\{0, \\pm 1\\}$.',
        traps:
          'Do not deduce $x(x - 1) \\equiv 0 \\pmod{n} \\implies x \\equiv 0, 1$ for composite $n$. When lifting a root $r \\bmod p^j$ to $\\bmod p^{j+1}$ ($j \\ge 1$, Thm 4.16), a simple root ($p \\nmid P\'(r)$) lifts uniquely, while a singular root ($p \\mid P\'(r)$) gives $p$ lifts if $p^{j+1} \\mid P(r)$ and $0$ otherwise.',
      },
    ],
  },
  {
    num: 5,
    section: '12.1.5',
    tableLabel: 'Table 12.5',
    chapters: [5],
    title: 'Chapter 5: Fermat, Korselt, Wilson, Euler, Lucas & Binomial Congruences',
    caption: 'FLT, Korselt, Wilson, Euler’s theorem, Lucas, and Wolstenholme.',
    primaryTarget: { chapter: 5, targetId: 'thm-5.4' },
    rows: [
      {
        concept: 'Fermat’s Little Theorem',
        refs: [{ label: 'Thm 5.1', chapter: 5, targetId: 'thm-5.1' }],
        formula:
          'For prime $p$: $a^p \\equiv a \\pmod{p}$ ($\\forall a \\in \\mathbb{Z}$), and $p \\nmid a \\implies a^{p-1} \\equiv 1 \\pmod{p}$.',
        traps: 'For $p \\nmid a$, reduce exponents modulo $p - 1$, not modulo $p$.',
      },
      {
        concept: 'Korselt’s Criterion',
        refs: [
          { label: 'Def 5.2', chapter: 5, targetId: 'def-5.2' },
          { label: 'Thm 5.3', chapter: 5, targetId: 'thm-5.3' },
        ],
        formula:
          'Composite $n > 1$ is Carmichael ($a^n \\equiv a \\pmod{n}\\;\\forall a$) $\\iff n$ is squarefree and $(p - 1) \\mid (n - 1)\\;\\forall p \\mid n$.',
        traps:
          'Smallest Carmichael number: $561 = 3 \\cdot 11 \\cdot 17$; every Carmichael number has $\\ge 3$ prime factors.',
      },
      {
        concept: 'Wilson & Gauss-Wilson',
        refs: [
          { label: 'Thm 5.4', chapter: 5, targetId: 'thm-5.4' },
          { label: 'Lem 5.16', chapter: 5, targetId: 'lem-5.16' },
        ],
        formula:
          'Integer $p \\ge 2$ is prime $\\iff (p - 1)! \\equiv -1 \\pmod{p}$; for $n \\ge 2$, $\\prod_{\\gcd(a, n) = 1} a \\equiv -1 \\pmod{n}$ iff $n \\in \\{2, 4, p^k, 2p^k\\}$ ($p$ odd prime, $k \\ge 1$), else $+1$.',
        traps:
          'For $1 \\le k \\le p$: $(p - k)! \\equiv (-1)^k ((k - 1)!)^{-1} \\pmod{p}$. For composite $n > 4$, $(n - 1)! \\equiv 0 \\pmod{n}$ (unique exception $n = 4$: $3! \\equiv 2 \\pmod{4}$).',
      },
      {
        concept: 'Euler’s $\\varphi(n)$ & Shift',
        refs: [
          { label: 'Def 5.6', chapter: 5, targetId: 'def-5.6' },
          { label: 'Thm 5.8', chapter: 5, targetId: 'thm-5.8' },
          { label: 'Thm 5.10', chapter: 5, targetId: 'thm-5.10' },
          { label: 'Lem 5.15', chapter: 5, targetId: 'lem-5.15' },
        ],
        formula:
          '$\\varphi(n) = n\\prod_{p \\mid n}(1 - 1/p)$; $\\gcd(a, n) = 1 \\implies a^{\\varphi(n)} \\equiv 1 \\pmod{n}$. For any $a$ and $k \\ge \\varphi(n)$, $a^k \\equiv a^{\\varphi(n) + (k \\bmod \\varphi(n))} \\pmod{n}$.',
        traps:
          'Do not apply $a^{\\varphi(n)} \\equiv 1$ when $\\gcd(a, n) > 1$; use the non-coprime shift or CRT on prime powers.',
      },
      {
        concept: 'Freshman’s Dream & Power Sums',
        refs: [{ label: 'Lem 5.14', chapter: 5, targetId: 'lem-5.14' }],
        formula:
          '$(x + y)^p \\equiv x^p + y^p \\pmod{p}$; $X^p - X \\equiv \\prod_{a=0}^{p-1}(X - a) \\pmod{p}$; for $k \\in \\mathbb{Z}_{\\ge 0}$, $\\sum_{a=1}^{p-1} a^k \\equiv -1 \\pmod{p}$ if $(p - 1) \\mid k$, and $0 \\pmod{p}$ otherwise.',
        traps:
          'Essential for binomial coefficient expansions modulo primes and character sums in $\\mathbb{F}_p$.',
      },
      {
        concept: 'Lucas’s Theorem',
        refs: [{ label: 'Thm 5.13', chapter: 5, targetId: 'thm-5.13' }],
        formula:
          '$\\binom{n}{m} \\equiv \\prod_i \\binom{n_i}{m_i} \\pmod{p}$ from base-$p$ digits $n_i, m_i \\in \\{0, \\dots, p - 1\\}$.',
        traps:
          'For $p = 2$: $2 \\nmid \\binom{n}{m} \\iff m_i \\le n_i\\;\\forall i$ in binary (row $n$ of Pascal’s triangle has $2^{S_2(n)}$ odd entries); for general prime $p$, $p \\mid \\binom{n}{m}$ iff $m_i > n_i$ for some digit $i$.',
      },
      {
        concept: 'Wolstenholme’s Theorem',
        refs: [{ label: 'Thm 5.12', chapter: 5, targetId: 'thm-5.12' }],
        formula:
          'For prime $p \\ge 5$, $p^2 \\mid \\operatorname{num}(H_{p-1})$ where $H_{p-1} = \\sum_{k=1}^{p-1} \\frac{1}{k}$ (and $\\binom{2p}{p} \\equiv 2 \\pmod{p^3}$).',
        traps: 'Fails at $p = 3$: $H_2 = 3/2$ satisfies $3^1 \\parallel 3$, not $3^2$.',
      },
      {
        concept: 'Primality Certificates & Miller-Rabin',
        refs: [
          { label: 'Thm 5.19', chapter: 5, targetId: 'thm-5.19' },
          { label: 'Thm 5.20', chapter: 5, targetId: 'thm-5.20' },
        ],
        formula:
          'Lucas/Pocklington: $n - 1 = FR$ ($F > \\sqrt{n}$) with $a^{n-1} \\equiv 1 \\pmod{n}$ and $\\gcd(a^{(n-1)/q} - 1, n) = 1$ ($\\forall$ prime $q \\mid F$) certifies $n$ prime; Miller-Rabin (odd $n > 1$, $n - 1 = 2^h m$, $m$ odd): prime $n$ ($n \\nmid a$) forces $a^m \\equiv 1$ or $a^{2^j m} \\equiv -1 \\pmod{n}$ for some $0 \\le j < h$.',
        traps:
          'Strong pseudoprime witnesses defeat Carmichael numbers such as $561$ (base $2$ reaches $1$ via $67 \\not\\equiv \\pm 1$).',
      },
    ],
  },
  {
    num: 6,
    section: '12.1.6',
    tableLabel: 'Table 12.6',
    chapters: [6],
    title: 'Chapter 6: Divisor Sums, Dirichlet Convolution & Möbius Inversion',
    caption: 'Divisor functions, Dirichlet convolution, Möbius inversion, and Mersenne/Fermat structure.',
    primaryTarget: { chapter: 6, targetId: 'thm-6.15' },
    rows: [
      {
        concept: 'Divisor Functions',
        refs: [{ label: 'Thm 6.2', chapter: 6, targetId: 'thm-6.2' }],
        formula:
          '$\\tau(n) = \\prod_i (a_i + 1) < 2\\sqrt{n}$; $\\sigma(n) = \\prod_i \\frac{p_i^{a_i + 1} - 1}{p_i - 1}$; $\\sigma_k(n) = \\prod_i \\frac{p_i^{k(a_i + 1)} - 1}{p_i^k - 1}$ ($k \\ge 1$).',
        traps:
          '$\\tau(n)$ is odd $\\iff n$ is a square. Because $\\tau, \\sigma, \\sigma_k$ are multiplicative, checking identities on prime powers $n = p^e$ suffices.',
      },
      {
        concept: 'Divisor Pairing Laws',
        refs: [{ label: 'Thm 6.3', chapter: 6, targetId: 'thm-6.3' }],
        formula:
          '$\\prod_{d \\mid n} d = n^{\\tau(n)/2}$; $\\sum_{d \\mid n} \\frac{1}{d} = \\frac{\\sigma(n)}{n}$.',
        traps:
          'When $\\tau(n)$ is odd, $n$ is a square, so $n^{\\tau(n)/2} = (\\sqrt{n})^{\\tau(n)} \\in \\mathbb{Z}$.',
      },
      {
        concept: 'Dirichlet Convolution',
        refs: [
          { label: 'Def 6.11', chapter: 6, targetId: 'def-6.11' },
          { label: 'Thm 6.12', chapter: 6, targetId: 'thm-6.12' },
        ],
        formula:
          '$(f * g)(n) = \\sum_{d \\mid n} f(d)g(n/d)$; identity $\\varepsilon(n) = \\lfloor 1/n \\rfloor$; $f, g$ mult. $\\implies f * g$ mult.',
        traps:
          '$f$ is Dirichlet invertible $\\iff f(1) \\ne 0$. Note $\\tau = \\mathbf{1} * \\mathbf{1}$ is multiplicative, not completely multiplicative.',
      },
      {
        concept: 'Gauss Totient & GCD Sum',
        refs: [{ label: 'Thm 6.10', chapter: 6, targetId: 'thm-6.10' }],
        formula:
          '$\\sum_{d \\mid n} \\varphi(d) = n$ ($\\varphi * \\mathbf{1} = \\mathrm{id}$); consequently $\\sum_{k=1}^{n} \\gcd(k, n) = \\sum_{d \\mid n} d\\,\\varphi(n/d)$.',
        traps:
          'Immediate reduction of GCD averages via multiplicative divisor convolutions.',
      },
      {
        concept: 'Möbius Function & Inversion',
        refs: [
          { label: 'Def 6.13', chapter: 6, targetId: 'def-6.13' },
          { label: 'Lem 6.14', chapter: 6, targetId: 'lem-6.14' },
          { label: 'Thm 6.15', chapter: 6, targetId: 'thm-6.15' },
        ],
        formula:
          '$\\mu(1) = 1$, $(-1)^r$ for $r$ distinct primes, $0$ if $p^2 \\mid n$; $\\sum_{d \\mid n} \\mu(d) = \\varepsilon(n)$; $g = f * \\mathbf{1} \\iff f = g * \\mu$.',
        traps:
          'Note $\\sum_{d \\mid n} |\\mu(d)| = 2^{\\omega(n)}$. Second inversion form for $x \\ge 1$: $G(x) = \\sum_{n=1}^{\\lfloor x \\rfloor} F(x/n) \\iff F(x) = \\sum_{n=1}^{\\lfloor x \\rfloor} \\mu(n)G(x/n)$.',
      },
      {
        concept: 'Perfect, Mersenne & Fermat Numbers',
        refs: [
          { label: 'Thm 6.5', chapter: 6, targetId: 'thm-6.5' },
          { label: 'Thm 6.7', chapter: 6, targetId: 'thm-6.7' },
          { label: 'Thm 6.19', chapter: 6, targetId: 'thm-6.19' },
          { label: 'Thm 6.20', chapter: 6, targetId: 'thm-6.20' },
        ],
        formula:
          'Even perfect $\\iff n = 2^{p-1}(2^p - 1)$ with $p$ and $2^p - 1$ prime; any odd perfect $n = p^\\alpha m^2$ ($p$ prime, $p \\nmid m$, $p \\equiv \\alpha \\equiv 1 \\pmod{4}$). $F_n = 2^{2^n} + 1$ ($n \\ge 1$) is prime $\\iff 3^{(F_n - 1)/2} \\equiv -1 \\pmod{F_n}$ (Pepin).',
        traps:
          'Prime factors of $2^p - 1$ ($p$ odd prime) satisfy $q \\equiv 1 \\pmod{2p}$ and $q \\equiv \\pm 1 \\pmod{8}$; prime factors $p$ of $F_n$ ($n \\ge 2$) satisfy $p \\equiv 1 \\pmod{2^{n+2}}$ (yielding $641 \\mid F_5$).',
      },
    ],
  },
  {
    num: 7,
    section: '12.1.7',
    tableLabel: 'Table 12.7',
    chapters: [7],
    title: 'Chapter 7: Floors, Ceilings, Hermite, Gauss Lattice Sum, Beatty & Conjugates',
    caption: 'Floor/ceiling calculus, Hermite, Gauss sums, Dirichlet hyperbola, Beatty, and conjugates.',
    primaryTarget: { chapter: 7, targetId: 'thm-7.7' },
    rows: [
      {
        concept: 'Floor/Ceiling Basics',
        refs: [
          { label: 'Def 7.1', chapter: 7, targetId: 'def-7.1' },
          { label: 'Thm 7.2', chapter: 7, targetId: 'thm-7.2' },
        ],
        formula:
          '$x = \\lfloor x \\rfloor + \\{x\\}$ ($\\{x\\} \\in [0, 1)$); $\\lceil x \\rceil = -\\lfloor -x \\rfloor$; $k \\le \\lfloor x \\rfloor \\iff k \\le x$ ($k \\in \\mathbb{Z}$).',
        traps:
          'Reflection identity: $\\lfloor x \\rfloor + \\lfloor -x \\rfloor = 0$ if $x \\in \\mathbb{Z}$, else $-1$.',
      },
      {
        concept: 'Nesting & Superadditivity',
        refs: [{ label: 'Lem 7.3', chapter: 7, targetId: 'lem-7.3' }],
        formula:
          '$\\lfloor \\lfloor x \\rfloor / n \\rfloor = \\lfloor x/n \\rfloor$, $\\lceil \\lceil x \\rceil / n \\rceil = \\lceil x/n \\rceil$ ($n \\in \\mathbb{Z}_{>0}$); $\\lfloor x \\rfloor + \\lfloor y \\rfloor \\le \\lfloor x + y \\rfloor \\le \\lfloor x \\rfloor + \\lfloor y \\rfloor + 1$.',
        traps:
          'Multiples of $n$ in $\\{a, \\dots, b\\}$ ($a, b \\in \\mathbb{Z},\\; a \\le b$): $\\lfloor b/n \\rfloor - \\lfloor (a - 1)/n \\rfloor$.',
      },
      {
        concept: 'Hermite’s Identity',
        refs: [{ label: 'Thm 7.5', chapter: 7, targetId: 'thm-7.5' }],
        formula:
          '$\\sum_{k=0}^{n-1} \\left\\lfloor x + \\frac{k}{n} \\right\\rfloor = \\lfloor nx \\rfloor$ ($\\forall x \\in \\mathbb{R}, n \\in \\mathbb{Z}_{>0}$).',
        traps:
          'At $n = 2$: $\\lfloor x \\rfloor + \\lfloor x + 1/2 \\rfloor = \\lfloor 2x \\rfloor$ (for $x \\ge 0$, telescopes $\\sum_{k \\ge 0} \\lfloor (x + 2^k)/2^{k+1} \\rfloor = \\lfloor x \\rfloor$).',
      },
      {
        concept: 'Gauss Lattice Sum',
        refs: [{ label: 'Thm 7.7', chapter: 7, targetId: 'thm-7.7' }],
        formula:
          'For $p, q \\in \\mathbb{Z}_{>0}$, $d = \\gcd(p, q)$: $\\sum_{k=1}^{q-1} \\left\\lfloor \\frac{kp}{q} \\right\\rfloor = \\frac{(p - 1)(q - 1) + d - 1}{2}$.',
        traps:
          'For $\\gcd(p, q) = 1$, gives $(p - 1)(q - 1)/2$ (core lattice count for Quadratic Reciprocity).',
      },
      {
        concept: 'Dirichlet Hyperbola',
        refs: [{ label: 'Thm 7.9', chapter: 7, targetId: 'thm-7.9' }],
        formula:
          '$\\sum_{k=1}^{n} \\tau(k) = \\sum_{d=1}^{n} \\left\\lfloor \\frac{n}{d} \\right\\rfloor = 2\\sum_{d=1}^{\\lfloor\\sqrt{n}\\rfloor} \\left\\lfloor \\frac{n}{d} \\right\\rfloor - \\lfloor\\sqrt{n}\\rfloor^2$.',
        traps:
          'Shrinks $O(n)$ divisor sums to $O(\\sqrt{n})$ splits around $s = \\lfloor\\sqrt{n}\\rfloor$; also gives parity $\\lfloor\\sqrt{n}\\rfloor \\bmod 2$.',
      },
      {
        concept: 'Beatty & Conjugate Trick',
        refs: [
          { label: 'Thm 7.10', chapter: 7, targetId: 'thm-7.10' },
          { label: 'Thm 7.11', chapter: 7, targetId: 'thm-7.11' },
        ],
        formula:
          'Irrational $\\alpha, \\beta > 0$ with $1/\\alpha + 1/\\beta = 1 \\implies \\lfloor n\\alpha \\rfloor$ & $\\lfloor n\\beta \\rfloor$ partition $\\mathbb{Z}_{>0}$. For $a, b \\in \\mathbb{Z}_{>0}$ ($b$ nonsquare), $\\alpha = a + \\sqrt{b}$, $\\beta = a - \\sqrt{b}$: $S_n = \\alpha^n + \\beta^n \\in 2\\mathbb{Z}$.',
        traps:
          'Beatty fails if $\\alpha, \\beta \\in \\mathbb{Q}$. For $n \\ge 1$: if $0 < \\beta < 1$, $\\lfloor \\alpha^n \\rfloor = S_n - 1$; if $-1 < \\beta < 0$, $\\lfloor \\alpha^n \\rfloor$ alternates between $S_n - 1$ (even $n$) and $S_n$ (odd $n$).',
      },
    ],
  },
  {
    num: 8,
    section: '12.1.8',
    tableLabel: 'Table 12.8',
    chapters: [8],
    title: 'Chapter 8: p-adic Valuations, Legendre, Kummer, LTE & Zsigmondy',
    caption: 'Ultrametric valuations, Legendre, Kummer, all four LTE cases, and Zsigmondy.',
    primaryTarget: { chapter: 8, targetId: 'thm-8.5' },
    rows: [
      {
        concept: 'Ultrametric Inequality',
        refs: [
          { label: 'Thm 8.3', chapter: 8, targetId: 'thm-8.3' },
          { label: 'Lem 8.4', chapter: 8, targetId: 'lem-8.4' },
        ],
        formula:
          '$v_p(a + b) \\ge \\min(v_p(a), v_p(b))$, with exact equality whenever $v_p(a) \\ne v_p(b)$.',
        traps:
          'Unique Minimum Principle: a rational sum having a unique term with strictly lowest $v_p$ that is negative ($v_p < 0$) cannot be an integer.',
      },
      {
        concept: 'Legendre & Kummer',
        refs: [
          { label: 'Thm 8.5', chapter: 8, targetId: 'thm-8.5' },
          { label: 'Thm 8.6', chapter: 8, targetId: 'thm-8.6' },
        ],
        formula:
          '$v_p(n!) = \\sum_{k \\ge 1} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\frac{n - S_p(n)}{p - 1}$; $v_p\\binom{m + n}{m} = \\frac{S_p(m) + S_p(n) - S_p(m + n)}{p - 1} =$ base-$p$ carries.',
        traps:
          'In composite base $b$, the exponent in $n!$ is $\\min_{p \\mid b} \\lfloor v_p(n!)/v_p(b) \\rfloor$ (check bottlenecks such as $24 = 2^3 \\cdot 3$). Also $v_p\\binom{p^k}{j} = k - v_p(j)$ for $1 \\le j < p^k$.',
      },
      {
        concept: 'LTE Odd $p$',
        refs: [{ label: 'Thm 8.9', chapter: 8, targetId: 'thm-8.9' }],
        formula:
          'Odd prime $p \\nmid x, y$ and $n \\in \\mathbb{Z}_{>0}$: if $p \\mid (x - y)$, $v_p(x^n - y^n) = v_p(x - y) + v_p(n)$; if $p \\mid (x + y)$ and $n$ odd, $v_p(x^n + y^n) = v_p(x + y) + v_p(n)$.',
        traps:
          'Verify $p \\nmid x, y$ and $p \\mid (x \\mp y)$ first (factor out $\\gcd(x, y)$ if needed). If $n$ is even and $p \\mid (x + y)$, then $x^n + y^n \\equiv 2x^n \\not\\equiv 0 \\pmod{p}$, so $v_p(x^n + y^n) = 0$.',
      },
      {
        concept: 'LTE $p = 2$',
        refs: [{ label: 'Thm 8.10', chapter: 8, targetId: 'thm-8.10' }],
        formula:
          'Odd $x, y$ and $n \\in \\mathbb{Z}_{>0}$: if $4 \\mid (x - y)$, $v_2(x^n - y^n) = v_2(x - y) + v_2(n)$. For general even $n$: $v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1$; for odd $n$: $v_2(x^n \\mp y^n) = v_2(x \\mp y)$.',
        traps:
          'Even-$n$ sum trap: for odd $x, y$ and even $n$, $x^n + y^n \\equiv 2 \\pmod{4}$, so $v_2(x^n + y^n) = 1$ with no extra lifting. Do not use $v_2(x - y) + v_2(n)$ when $4 \\nmid (x - y)$ and $n$ is even.',
      },
      {
        concept: 'Zsigmondy’s Theorem',
        refs: [{ label: 'Thm 8.11', chapter: 8, targetId: 'thm-8.11' }],
        formula:
          'Coprime $a > b \\ge 1$, $n \\ge 2$: $a^n - b^n$ has a primitive prime $p \\equiv 1 \\pmod{n}$ except $(a, b, n) = (2, 1, 6)$ or $(n = 2,\\; a + b = 2^k)$; $a^n + b^n$ has an odd primitive prime $p \\equiv 1 \\pmod{2n}$ except $(2, 1, 3)$.',
        traps:
          'Verify $\\gcd(a, b) = 1$ and $n \\ge 2$ first, then test all three exceptions explicitly: $2^6 - 1 = 9 \\cdot 7$, $2^3 + 1 = 9$, and $(n = 2,\\; a + b = 2^k)$ ($k \\ge 2$).',
      },
    ],
  },
  {
    num: 9,
    section: '12.1.9',
    tableLabel: 'Table 12.9',
    chapters: [9],
    title: 'Chapter 9: Multiplicative Orders, Primitive Roots, Quadratic Reciprocity & x² + y²',
    caption: 'Multiplicative orders, primitive roots, quadratic reciprocity, and two squares.',
    primaryTarget: { chapter: 9, targetId: 'thm-9.15' },
    rows: [
      {
        concept: 'Multiplicative Order',
        refs: [
          { label: 'Def 9.1', chapter: 9, targetId: 'def-9.1' },
          { label: 'Thm 9.2', chapter: 9, targetId: 'thm-9.2' },
        ],
        formula:
          '$\\operatorname{ord}_m(a) = \\min\\{k \\ge 1 : a^k \\equiv 1 \\pmod{m}\\}$ ($\\gcd(a, m) = 1$); $a^n \\equiv 1 \\iff \\operatorname{ord}_m(a) \\mid n$.',
        traps:
          '$\\operatorname{ord}_m(a) \\mid \\varphi(m)$; $\\operatorname{ord}_m(a^t) = \\frac{\\operatorname{ord}_m(a)}{\\gcd(t, \\operatorname{ord}_m(a))}$. For prime $p \\mid a^n - 1$, forces $p \\equiv 1 \\pmod{\\operatorname{ord}_p(a)}$.',
      },
      {
        concept: 'Primitive Roots & Power Residues',
        refs: [
          { label: 'Thm 9.8', chapter: 9, targetId: 'thm-9.8' },
          { label: 'Thm 9.9', chapter: 9, targetId: 'thm-9.9' },
          { label: 'Def 9.10', chapter: 9, targetId: 'def-9.10' },
          { label: 'Thm 9.22', chapter: 9, targetId: 'thm-9.22' },
        ],
        formula:
          '$(\\mathbb{Z}/m\\mathbb{Z})^\\times$ is cyclic $\\iff m \\in \\{1, 2, 4, p^e, 2p^e\\}$ ($p$ odd prime, $e \\ge 1$), with $\\varphi(\\varphi(m))$ primitive roots. For $m \\in \\{2, 4, p^e, 2p^e\\}$, $k \\ge 1$, and $\\gcd(a, m) = 1$, $x^k \\equiv a \\pmod{m}$ is solvable $\\iff a^{\\varphi(m)/d} \\equiv 1 \\pmod{m}$ ($d = \\gcd(k, \\varphi(m))$).',
        traps:
          'Generator test (for $\\gcd(g, m) = 1$): $g^{\\varphi(m)/q} \\not\\equiv 1 \\pmod{m}$ for every prime $q \\mid \\varphi(m)$. When solvable, $x^k \\equiv a \\pmod{m}$ has exactly $d$ incongruent roots.',
      },
      {
        concept: 'Euler’s Criterion',
        refs: [{ label: 'Thm 9.12', chapter: 9, targetId: 'thm-9.12' }],
        formula:
          'For odd prime $p \\nmid a$: $\\left(\\frac{a}{p}\\right) \\in \\{-1, 1\\}$ with $\\left(\\frac{a}{p}\\right) \\equiv a^{(p-1)/2} \\pmod{p}$; $\\left(\\frac{ab}{p}\\right) = \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right)$.',
        traps:
          'Reduce $a \\bmod p$ before flipping or factoring; $\\left(\\frac{a^2}{p}\\right) = 1$ for $p \\nmid a$.',
      },
      {
        concept: 'Quadratic Reciprocity & Supplements',
        refs: [
          { label: 'Thm 9.14', chapter: 9, targetId: 'thm-9.14' },
          { label: 'Thm 9.15', chapter: 9, targetId: 'thm-9.15' },
        ],
        formula:
          'Distinct odd primes $p, q$: $\\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right) = (-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}}$; $\\left(\\frac{-1}{p}\\right) = (-1)^{\\frac{p-1}{2}}$; $\\left(\\frac{2}{p}\\right) = (-1)^{\\frac{p^2-1}{8}}$.',
        traps:
          '$-1$ is QR $\\iff p \\equiv 1 \\pmod{4}$; $2$ is QR $\\iff p \\equiv \\pm 1 \\pmod{8}$; for $p > 3$, $-3$ is QR $\\iff p \\equiv 1 \\pmod{3}$.',
      },
      {
        concept: '$p \\equiv 3 \\pmod{4}$ Trap & Thue',
        refs: [
          { label: 'Thm 9.16', chapter: 9, targetId: 'thm-9.16' },
          { label: 'Lem 9.17', chapter: 9, targetId: 'lem-9.17' },
        ],
        formula:
          'If prime $p \\equiv 3 \\pmod{4}$ divides $a^2 + b^2$, then $p \\mid a$ and $p \\mid b$. Thue: for $m \\ge 2$ and $\\gcd(a, m) = 1$, $\\exists\\,1 \\le x, |y| \\le \\lfloor\\sqrt{m}\\rfloor$ with $ax \\equiv y \\pmod{m}$ (strictly $< \\sqrt{p}$ for prime $p$).',
        traps:
          'Thue’s lemma follows from Pigeonhole on $(\\lfloor\\sqrt{m}\\rfloor + 1)^2 > m$ pairs $(u, v)$.',
      },
      {
        concept: 'Fermat Two-Square Theorem',
        refs: [{ label: 'Thm 9.18', chapter: 9, targetId: 'thm-9.18' }],
        formula:
          '$n \\in \\mathbb{Z}_{>0}$ equals $x^2 + y^2$ ($x, y \\in \\mathbb{Z}$) $\\iff v_q(n)$ is even for every prime $q \\equiv 3 \\pmod{4}$.',
        traps:
          'Prime $p = x^2 + y^2 \\iff p = 2$ or $p \\equiv 1 \\pmod{4}$. Jacobi count of ordered $(x, y) \\in \\mathbb{Z}^2$: $r_2(n) = 4(d_1(n) - d_3(n))$, where $d_r(n) = \\#\\{d \\mid n : d \\equiv r \\pmod 4\\}$.',
      },
      {
        concept: 'Composite Quadratic Congruences',
        refs: [{ label: 'Thm 9.21', chapter: 9, targetId: 'thm-9.21' }],
        formula:
          'For $\\gcd(a, n) = 1$ ($n = 2^e \\prod_{i=1}^r p_i^{k_i}$): $x^2 \\equiv a \\pmod{p_i^{k_i}}$ solvable $\\iff \\left(\\frac{a}{p_i}\\right) = 1$ ($2$ roots); $\\bmod 2^e$ solvable iff $e \\le 1$ ($1$ root), $e = 2$ with $a \\equiv 1 \\pmod{4}$ ($2$ roots), or $e \\ge 3$ with $a \\equiv 1 \\pmod{8}$ ($4$ roots), giving $2^{r + \\delta}$ roots ($\\delta = 0, 1, 2$).',
        traps:
          'Do not rely on a composite Jacobi symbol $\\left(\\frac{a}{n}\\right) = 1$ alone: $\\left(\\frac{2}{15}\\right) = 1$, yet $x^2 \\equiv 2 \\pmod{15}$ has no solution.',
      },
      {
        concept: 'Character Sums, Circle Points & Prescribed QR',
        refs: [
          { label: 'Thm 9.23', chapter: 9, targetId: 'thm-9.23' },
          { label: 'Thm 9.24', chapter: 9, targetId: 'thm-9.24' },
        ],
        formula:
          'Odd prime $p$: $\\sum_{x=0}^{p-1} \\left(\\frac{x^2 + c}{p}\\right) = -1$ ($p \\nmid c$); for $p \\nmid a$, $N(x^2 + y^2 \\equiv a \\pmod{p}) = p - (-1)^{(p-1)/2}$; QR + CRT + Dirichlet prescribes $\\left(\\frac{q_i}{p}\\right)$ and yields $p \\mid F_{p - (5/p)}$ ($p \\ne 5$).',
        traps:
          'Character sum equals $p - 1$ (not $-1$) when $p \\mid c$; prescribed QR proves $\\mathbb{Q}$-linear independence of $\\sqrt{n_i}$ for distinct squarefree $n_i$.',
      },
    ],
  },
  {
    num: 10,
    section: '12.1.10',
    tableLabel: 'Table 12.10',
    chapters: [10],
    title: 'Chapter 10: Integer Polynomials, 𝔽ₚ[X], Irreducibility & Algebraic Integers',
    caption: 'Integer polynomials, polynomial Bézout, 𝔽ₚ[X] splitting, Eisenstein, and Kronecker.',
    primaryTarget: { chapter: 10, targetId: 'thm-10.4' },
    rows: [
      {
        concept: 'Polynomial Divisibility',
        refs: [{ label: 'Thm 10.4', chapter: 10, targetId: 'thm-10.4' }],
        formula:
          'For $P \\in \\mathbb{Z}[X]$ and distinct $a, b \\in \\mathbb{Z}$: $(a - b) \\mid (P(a) - P(b))$.',
        traps:
          'Parity test: if $P(0)$ and $P(1)$ are both odd, $P$ has no integer roots. Integer orbits have cycle length $\\le 2$.',
      },
      {
        concept: 'Rational Root & Lagrange',
        refs: [
          { label: 'Thm 10.6', chapter: 10, targetId: 'thm-10.6' },
          { label: 'Thm 10.7', chapter: 10, targetId: 'thm-10.7' },
        ],
        formula:
          '$P(X) = \\sum_{i=0}^{n} c_i X^i \\in \\mathbb{Z}[X]$ ($c_n \\ne 0$), $P(p/q) = 0$ ($\\gcd(p, q) = 1, q \\ge 1$) $\\implies p \\mid c_0, q \\mid c_n$. Nonzero deg-$d$ $P \\in \\mathbb{F}_p[X]$ has $\\le d$ roots in $\\mathbb{F}_p$.',
        traps:
          'If $P$ is monic ($c_n = 1$), every rational root is an integer. Lagrange’s bound fails modulo composite $m$.',
      },
      {
        concept: 'Polynomial Bézout & Resultant Bound',
        refs: [{ label: 'Thm 10.23', chapter: 10, targetId: 'thm-10.23' }],
        formula:
          'For $F, G \\in \\mathbb{Z}[X]$ coprime in $\\mathbb{Q}[X]$, $\\exists\\,A_0, B_0 \\in \\mathbb{Z}[X],\\, C \\in \\mathbb{Z}_{>0}$ with $A_0 F + B_0 G = C$, so $\\gcd(F(n), G(n)) \\mid C$ for all $n \\in \\mathbb{Z}$.',
        traps:
          'Bézout lives in $\\mathbb{Q}[X]$ first; clearing denominators introduces the positive integer constant $C$, not necessarily $1$ in $\\mathbb{Z}[X]$.',
      },
      {
        concept: 'Exact Splitting & Indicator Basis in $\\mathbb{F}_p[X]$',
        refs: [
          { label: 'Thm 10.8', chapter: 10, targetId: 'thm-10.8' },
          { label: 'Thm 10.24', chapter: 10, targetId: 'thm-10.24' },
        ],
        formula:
          'Nonzero $f \\in \\mathbb{F}_p[X]$ has $\\deg f$ distinct roots in $\\mathbb{F}_p \\iff f(X) \\mid (X^p - X)$; $\\varepsilon_a(X) = 1 - (X - a)^{p-1}$ interpolates every function $\\mathbb{F}_p \\to \\mathbb{F}_p$ with degree $\\le p - 1$.',
        traps:
          'Pointwise equality $f(a) = g(a)$ ($\\forall a \\in \\mathbb{F}_p$) means $(X^p - X) \\mid (f - g)$, not coefficient equality ($X^p \\ne X$ in $\\mathbb{F}_p[X]$).',
      },
      {
        concept: 'Schur, Gauss & Eisenstein',
        refs: [
          { label: 'Thm 10.12', chapter: 10, targetId: 'thm-10.12' },
          { label: 'Lem 10.14', chapter: 10, targetId: 'lem-10.14' },
          { label: 'Thm 10.15', chapter: 10, targetId: 'thm-10.15' },
          { label: 'Thm 10.16', chapter: 10, targetId: 'thm-10.16' },
        ],
        formula:
          'Nonconstant $P \\in \\mathbb{Z}[X]$ hits infinitely many prime divisors. Prim. $P \\in \\mathbb{Z}[X]$ irred. in $\\mathbb{Z}[X] \\iff$ irred. in $\\mathbb{Q}[X]$. Eisenstein ($p \\nmid c_n, p \\mid c_{<n}, p^2 \\nmid c_0$) $\\implies$ irred. in $\\mathbb{Q}[X]$.',
        traps:
          'Eisenstein gives irreducibility in $\\mathbb{Z}[X]$ once $P$ is primitive. Shift $P(X + a)$ or reverse $X^n P(1/X)$ when Eisenstein fails directly (e.g. $\\Phi_p(X + 1)$ proves $\\Phi_p$ irreducible).',
      },
      {
        concept: 'Algebraic Integers & Kronecker',
        refs: [
          { label: 'Thm 10.19', chapter: 10, targetId: 'thm-10.19' },
          { label: 'Thm 10.25', chapter: 10, targetId: 'thm-10.25' },
        ],
        formula:
          '$\\overline{\\mathbb{Z}}$ is closed under $+, -, \\times$ with $\\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}$. Kronecker: nonzero $\\alpha \\in \\overline{\\mathbb{Z}}$ with all conjugates $|\\alpha_i| \\le 1$ is a root of unity.',
        traps:
          'Check all Galois conjugates before applying Kronecker: $|\\alpha| \\le 1$ alone fails for $1/\\varphi = (\\sqrt{5} - 1)/2$, whose conjugate has modulus $> 1$.',
      },
    ],
  },
  {
    num: 11,
    section: '12.1.11',
    tableLabel: 'Table 12.11',
    chapters: [11],
    title: 'Chapter 11: Nonlinear Diophantines, Sums of Squares & Continued Fractions',
    caption: 'Pythagorean descent, Vieta jumping, Pell, three/four squares, continued fractions, and Farey.',
    primaryTarget: { chapter: 11, targetId: 'thm-11.11' },
    rows: [
      {
        concept: 'Pythagorean & Infinite Descent',
        refs: [
          { label: 'Thm 11.7', chapter: 11, targetId: 'thm-11.7' },
          { label: 'Thm 11.9', chapter: 11, targetId: 'thm-11.9' },
          { label: 'Thm 11.10', chapter: 11, targetId: 'thm-11.10' },
        ],
        formula:
          'Primitive triples ($2 \\mid b$): $(m^2 - n^2, 2mn, m^2 + n^2)$ ($m > n > 0$, $\\gcd(m, n) = 1$, $2 \\nmid m + n$). Minimal solution yields smaller positive solution $\\implies$ no solution.',
        traps:
          'Always enforce opposite parity $m \\not\\equiv n \\pmod{2}$; $60 \\mid abc$ for every triple. Infinite descent settles $x^4 \\pm y^4 = z^2$ and $x^2 + y^2 = pz^2$ for prime $p \\equiv 3 \\pmod{4}$.',
      },
      {
        concept: 'Vieta Jumping',
        refs: [{ label: 'Thm 11.11', chapter: 11, targetId: 'thm-11.11' }],
        formula:
          'Quadratic $x^2 - myx + y^2 + k = 0$: minimal $x + y$ ($x \\ge y$) flips via $x\' = my - x = (y^2 + k)/x \\in \\mathbb{Z}$.',
        traps:
          'Rule out $x\' < 0$ (domain membership) and check the boundary $x\' = 0$ ($y^2 + k = 0$) and diagonal $x = y$ before claiming $x\' < x$.',
      },
      {
        concept: 'Pell’s Equation',
        refs: [
          { label: 'Thm 11.14', chapter: 11, targetId: 'thm-11.14' },
          { label: 'Thm 11.15', chapter: 11, targetId: 'thm-11.15' },
        ],
        formula:
          '$x^2 - dy^2 = 1$ ($d > 0$ nonsquare): all positive $(x_n, y_n)$ via $x_n + y_n\\sqrt{d} = (x_1 + y_1\\sqrt{d})^n$ ($n \\ge 1$) from fundamental $(x_1, y_1)$ ($n = 0$ gives $(1, 0)$).',
        traps:
          'Negative Pell $x^2 - dy^2 = -1$ is impossible whenever $4 \\mid d$ or any prime $q \\equiv 3 \\pmod{4}$ divides $d$ (necessary, not sufficient: $d = 34 = 2 \\cdot 17$ still has no solution).',
      },
      {
        concept: 'Three-Square Obstruction & Four-Square Theorem',
        refs: [
          { label: 'Thm 11.17', chapter: 11, targetId: 'thm-11.17' },
          { label: 'Thm 11.18', chapter: 11, targetId: 'thm-11.18' },
        ],
        formula:
          'No $n = 4^a(8b + 7)$ ($a, b \\in \\mathbb{Z}_{\\ge 0}$) is a sum of $3$ squares (and every other $n \\ge 0$ is, Legendre), whereas every $n \\in \\mathbb{Z}_{\\ge 0}$ equals $x^2 + y^2 + z^2 + w^2$ (Lagrange).',
        traps:
          'Dividing out $4^a$ works because $x^2 + y^2 + z^2 \\equiv 0 \\pmod{4}$ forces $x, y, z$ all even; four squares evade the $7 \\pmod{8}$ barrier via $1 + 1 + 1 + 4 = 7$.',
      },
      {
        concept: 'Continued Fractions & Farey Neighbors',
        refs: [
          { label: 'Thm 11.19', chapter: 11, targetId: 'thm-11.19' },
          { label: 'Thm 11.20', chapter: 11, targetId: 'thm-11.20' },
        ],
        formula:
          'Convergents satisfy $p_k q_{k-1} - q_k p_{k-1} = (-1)^{k-1}$, and $\\gcd(a, b) = 1, b > 0, |x - a/b| < \\frac{1}{2b^2} \\implies a/b$ is a convergent (Legendre); adjacent Farey terms $a/b < c/d$ satisfy $bc - ad = 1$ with mediant $\\frac{a+c}{b+d}$.',
        traps:
          'For Pell $x^2 - dy^2 = \\pm 1$ ($d \\ge 2$ nonsquare), every positive solution satisfies $|\\sqrt{d} - x/y| < \\frac{1}{2y^2}$ and therefore appears among the convergents $p_k/q_k$ of $\\sqrt{d}$.',
      },
    ],
  },
];
