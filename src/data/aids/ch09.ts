import type { LearningAidEntry } from '../learningAids';

export const CH09_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 9: ORDERS, PRIMITIVE ROOTS & QUADRATIC RECIPROCITY
  // =========================================================================
  '9/bridge-9.0': {
    toyExample: {
      title: 'Testing Whether 2 Is a Primitive Root mod 11',
      setup: 'Here $p - 1 = 10$ has prime factors $2$ and $5$, so we test only the prime quotients $10/2 = 5$ and $10/5 = 2$:',
      math: ['2^2 = 4 \\not\\equiv 1, \\qquad 2^5 = 32 \\equiv 10 \\equiv -1 \\not\\equiv 1 \\pmod{11} \\implies \\operatorname{ord}_{11}(2) = 10'],
      result: 'Just two exponent checks suffice to prove that $2$ generates all $10$ nonzero residues modulo $11$.',
    },
    quickCheck: {
      question: 'If $3^6 \\equiv 1 \\pmod{p}$ for an odd prime $p$, what can you conclude about $\\operatorname{ord}_p(3)$?',
      options: [
        '$\\operatorname{ord}_p(3) = 6$',
        '$\\operatorname{ord}_p(3)$ is a divisor of $6$ (so $1, 2, 3,$ or $6$)',
        '$p = 7$',
      ],
      answerIndex: 1,
      explanation: 'Knowing $3^6 \\equiv 1 \\pmod{p}$ only gives $\\operatorname{ord}_p(3) \\mid 6$; you must rule out $3^2 \\equiv 1$ and $3^3 \\equiv 1$ before concluding equality.',
    },
  },
  '9/bridge-9.1': {
    toyExample: {
      title: 'Evaluate $\\left(\\frac{15}{31}\\right)$ in Four Moves',
      setup: 'Factor $15 = 3 \\cdot 5$ and flip each prime against $31 \\equiv 3 \\pmod{4}$:',
      math: [
        '\\left(\\frac{3}{31}\\right) = -\\left(\\frac{31}{3}\\right) = -\\left(\\frac{1}{3}\\right) = -1, \\qquad \\left(\\frac{5}{31}\\right) = +\\left(\\frac{31}{5}\\right) = \\left(\\frac{1}{5}\\right) = +1',
      ],
      result: 'Multiplying the two factors gives $\\left(\\frac{15}{31}\\right) = (-1)(+1) = -1$, so $x^2 \\equiv 15 \\pmod{31}$ has no solution.',
    },
    quickCheck: {
      question: 'When flipping $\\left(\\frac{p}{q}\\right)$ for two distinct odd primes $p, q$, when does a minus sign appear?',
      options: [
        'Whenever either $p$ or $q$ is $\\equiv 3 \\pmod{4}$',
        'Only when both $p \\equiv 3 \\pmod{4}$ and $q \\equiv 3 \\pmod{4}$',
        'Whenever $p > q$',
      ],
      answerIndex: 1,
      explanation: 'Quadratic Reciprocity multiplies by $(-1)^{\\frac{p-1}{2}\\frac{q-1}{2}}$, which equals $-1$ if and only if both primes are congruent to $3 \\pmod{4}$.',
    },
  },
  '9/def-9.1': {
    whyItWorks:
      'Euler’s Theorem provides one exponent that sends $a$ back to $1$, whereas the order $\\operatorname{ord}_n(a)$ gives the exact minimal period, converting every congruence $a^m \\equiv 1 \\pmod{n}$ into exact divisibility $\\operatorname{ord}_n(a) \\mid m$.',
    toyExample: {
      title: 'Order of 2 mod 7 vs. Euler’s φ(7) = 6',
      setup: 'Trace powers of $2$ modulo $7$:',
      math: ['2^1 \\equiv 2, \\quad 2^2 \\equiv 4, \\quad 2^3 \\equiv 1 \\pmod{7} \\implies \\operatorname{ord}_7(2) = 3 \\mid 6'],
      result: 'Here $2$ returns to $1$ after $3$ steps (half of $\\varphi(7) = 6$), so $2^m \\equiv 1 \\pmod{7} \\iff 3 \\mid m$.',
    },
    quickCheck: {
      question: 'What is $\\operatorname{ord}_{13}(5)$?',
      options: ['$2$', '$4$', '$12$'],
      answerIndex: 1,
      explanation: 'Computing powers gives $5^1 = 5$, $5^2 = 25 \\equiv -1$, and $5^4 \\equiv 1 \\pmod{13}$. Since $5^2 \\not\\equiv 1 \\pmod{13}$, we have $\\operatorname{ord}_{13}(5) = 4$.',
    },
  },
  '9/thm-9.2': {
    whyItWorks:
      'Dividing any exponent $m$ by the minimal period $k = \\operatorname{ord}_n(a)$ as $m = qk + r$ leaves a remainder $0 \\le r < k$. Since $a^r \\equiv 1 \\pmod{n}$ cannot occur for a strictly positive remainder below $k$, that remainder must be $0$.',
    toyExample: {
      title: 'Order of a Power Formula on ord₁₃(2) = 12',
      setup: 'Given $\\operatorname{ord}_{13}(2) = 12$, find $\\operatorname{ord}_{13}(2^4)$ without computing powers:',
      math: ['\\operatorname{ord}_{13}(2^4) = \\frac{12}{\\gcd(4, 12)} = \\frac{12}{4} = 3'],
      result: 'As a direct check, $2^4 = 16 \\equiv 3$, and $3^1 = 3,\\; 3^2 = 9,\\; 3^3 = 27 \\equiv 1 \\pmod{13}$ has exact order $3$.',
    },
    quickCheck: {
      question: 'Modulo $7$, we have $\\operatorname{ord}_7(2) = 3$ and $\\operatorname{ord}_7(4) = 3$. What is $\\operatorname{ord}_7(2 \\cdot 4)$?',
      options: [
        '$9 = 3 \\cdot 3$, by multiplying the two orders',
        '$3$, because both elements have order $3$',
        '$1$, because $2 \\cdot 4 = 8 \\equiv 1 \\pmod{7}$; the product rule $\\operatorname{ord}_n(ab) = \\operatorname{ord}_n(a)\\operatorname{ord}_n(b)$ fails unless $\\gcd(\\operatorname{ord}_n(a), \\operatorname{ord}_n(b)) = 1$',
      ],
      answerIndex: 2,
      explanation: 'Theorem 9.2(4) requires $\\gcd(\\operatorname{ord}_n(a), \\operatorname{ord}_n(b)) = 1$. Here $\\gcd(3, 3) = 3 > 1$ and $4 \\equiv 2^{-1} \\pmod{7}$, so $\\operatorname{ord}_7(2 \\cdot 4) = \\operatorname{ord}_7(1) = 1 \\neq 9$.',
    },
  },
  '9/thm-9.8': {
    toyExample: {
      title: 'Count of Primitive Roots Modulo 13',
      setup: 'Since $13$ is prime, the number of primitive roots modulo $13$ is $\\varphi(13 - 1) = \\varphi(12)$:',
      math: ['\\varphi(12) = 12\\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right) = 4 \\quad (\\text{namely } \\{2, 6, 7, 11\\})'],
      result: 'Exactly $4$ of the $12$ nonzero residues generate all of $\\mathbb{F}_{13}^\\times$.',
    },
    quickCheck: {
      question: 'How many primitive roots exist modulo the prime $p = 17$?',
      options: ['$16$', '$8$', '$4$'],
      answerIndex: 1,
      explanation: 'The count of primitive roots modulo $p$ is $\\varphi(p - 1) = \\varphi(16) = 8$.',
    },
  },
  '9/def-9.11': {
    whyItWorks:
      'Squaring sends both $x$ and $p - x$ to the same residue, pairing the $p - 1$ nonzero classes modulo $p$ two-to-one into $(p - 1)/2$ squares ($+1$) and $(p - 1)/2$ non-squares ($-1$).',
    toyExample: {
      title: 'All Squares Modulo 11',
      setup: 'Square $1, 2, 3, 4, 5$ modulo $11$ (the upper half $6, \\dots, 10$ repeats the same squares in reverse):',
      math: ['1^2 \\equiv 1,\\; 2^2 \\equiv 4,\\; 3^2 \\equiv 9,\\; 4^2 \\equiv 5,\\; 5^2 \\equiv 3 \\implies \\text{QRs} = \\{1, 3, 4, 5, 9\\}'],
      result: 'Exactly $(11 - 1)/2 = 5$ residues satisfy $\\left(\\frac{a}{11}\\right) = +1$, and the remaining $5$ satisfy $-1$.',
    },
    quickCheck: {
      question: 'For an odd prime $p$, how many nonzero quadratic residues exist modulo $p$?',
      options: ['$p - 1$', '$(p - 1)/2$', '$\\varphi(p - 1)$'],
      answerIndex: 1,
      explanation: 'Every nonzero square $x^2 \\equiv (-x)^2$ is attained by exactly two residues $\\pm x$, giving $(p - 1)/2$ distinct quadratic residues.',
    },
  },
  '9/thm-9.12': {
    whyItWorks:
      'Every nonzero $a \\in \\mathbb{F}_p^\\times$ satisfies $(a^{(p-1)/2} - 1)(a^{(p-1)/2} + 1) = a^{p-1} - 1 \\equiv 0 \\pmod{p}$. Each quadratic residue $a = x^2$ satisfies $a^{(p-1)/2} = x^{p-1} \\equiv +1$, accounting for all $(p - 1)/2$ roots of the first factor and forcing every non-residue onto $-1$.',
    toyExample: {
      title: 'Test Whether 2 Is a Square mod 13 via Euler’s Criterion',
      setup: 'Compute $2^{(13 - 1)/2} = 2^6 \\bmod 13$:',
      math: ['2^6 = 64 = 5(13) - 1 \\equiv -1 \\pmod{13} \\implies \\left(\\frac{2}{13}\\right) = -1'],
      result: 'Since the half-power equals $-1 \\pmod{13}$, $x^2 \\equiv 2 \\pmod{13}$ has no solution.',
    },
    quickCheck: {
      question: 'For an odd prime $p$, what does Euler’s Criterion say about $\\left(\\frac{-1}{p}\\right)$?',
      options: [
        '$+1$ iff $p \\equiv 1 \\pmod{4}$',
        '$+1$ iff $p \\equiv 3 \\pmod{4}$',
        'Always $-1$',
      ],
      answerIndex: 0,
      explanation: '$\\left(\\frac{-1}{p}\\right) \\equiv (-1)^{(p-1)/2} \\pmod{p}$, which equals $+1$ precisely when $(p - 1)/2$ is even, i.e., $p \\equiv 1 \\pmod{4}$.',
    },
  },
  '9/thm-9.15': {
    toyExample: {
      title: 'Flip $\\left(\\frac{7}{19}\\right)$ vs. $\\left(\\frac{5}{19}\\right)$',
      setup: 'Compare a pair with both primes congruent to $3 \\pmod{4}$ against a pair containing a prime congruent to $1 \\pmod{4}$:',
      math: [
        '\\left(\\frac{7}{19}\\right) = -\\left(\\frac{19}{7}\\right) = -\\left(\\frac{5}{7}\\right) = -\\left(\\frac{7}{5}\\right) = -\\left(\\frac{2}{5}\\right) = +1',
        '\\left(\\frac{5}{19}\\right) = +\\left(\\frac{19}{5}\\right) = \\left(\\frac{4}{5}\\right) = +1',
      ],
      result: 'Because $7$ and $19$ are both $3 \\pmod{4}$, their flip introduces a minus sign; since $5 \\equiv 1 \\pmod{4}$, flipping $\\left(\\frac{5}{19}\\right)$ preserves the sign.',
    },
    quickCheck: {
      question: 'What is $\\left(\\frac{3}{13}\\right)$?',
      options: ['$+1$', '$-1$', '$0$'],
      answerIndex: 0,
      explanation: 'Since $13 \\equiv 1 \\pmod{4}$, $\\left(\\frac{3}{13}\\right) = \\left(\\frac{13}{3}\\right) = \\left(\\frac{1}{3}\\right) = +1$ (indeed $4^2 = 16 \\equiv 3 \\pmod{13}$).',
    },
  },
  '9/thm-9.18': {
    toyExample: {
      title: 'Testing 45, 50, and 63 as Sums of Two Squares',
      setup: 'Factor each integer and inspect the exponents of primes $q \\equiv 3 \\pmod{4}$:',
      math: ['45 = 3^2 \\cdot 5 \\;(\\text{yes: } 6^2 + 3^2), \\quad 50 = 2 \\cdot 5^2 \\;(\\text{yes: } 7^2 + 1^2), \\quad 63 = 3^2 \\cdot 7^1 \\;(\\text{no: } v_7(63) = 1)'],
      result: 'A single odd exponent on a prime $q \\equiv 3 \\pmod{4}$ (here $7^1$ dividing $63$) rules out $x^2 + y^2 = 63$.',
    },
    quickCheck: {
      question: 'Which integer can be written as a sum of two integer squares $x^2 + y^2$?',
      options: ['$21 = 3 \\cdot 7$', '$45 = 3^2 \\cdot 5$', '$75 = 3 \\cdot 5^2$'],
      answerIndex: 1,
      explanation: 'In $45 = 3^2 \\cdot 5$, the only prime congruent to $3 \\pmod{4}$ is $3$, and its exponent $2$ is even ($45 = 6^2 + 3^2$).',
    },
  },
  '9/thm-9.20': {
    whyItWorks:
      'Multiplying Legendre symbols across the prime factors of an odd integer $n$ preserves both supplements and the reciprocity sign rule, allowing flips of coprime odd integers without factoring intermediate numerators.',
    toyExample: {
      title: 'Counterexample: $\\left(\\frac{2}{15}\\right) = +1$ Yet $2$ Is Not a Square mod $15$',
      setup: 'Multiply the Legendre symbols modulo $3$ and $5$:',
      math: ['\\left(\\frac{2}{15}\\right) = \\left(\\frac{2}{3}\\right)\\left(\\frac{2}{5}\\right) = (-1)(-1) = +1'],
      result: 'Two minus signs multiply to $+1$: a Jacobi symbol of $+1$ does not guarantee a square root modulo composite $n$, whereas a Jacobi symbol of $-1$ always proves no solution exists.',
    },
    quickCheck: {
      question: 'Evaluate the Jacobi symbol $\\left(\\frac{2}{15}\\right)$ and decide whether $x^2 \\equiv 2 \\pmod{15}$ has an integer solution:',
      options: [
        '$\\left(\\frac{2}{15}\\right) = +1$, so $x^2 \\equiv 2 \\pmod{15}$ must have a solution',
        '$\\left(\\frac{2}{15}\\right) = \\left(\\frac{2}{3}\\right)\\left(\\frac{2}{5}\\right) = (-1)(-1) = +1$, yet $x^2 \\equiv 2 \\pmod{15}$ has no solution',
        '$\\left(\\frac{2}{15}\\right) = -1$, so $x^2 \\equiv 2 \\pmod{15}$ has no solution',
      ],
      answerIndex: 1,
      explanation: 'Because $2$ is a non-residue modulo both $3$ and $5$, the Jacobi symbol multiplies two minus signs to $+1$, yet $x^2 \\equiv 2 \\pmod{15}$ is not solvable.',
    },
  },
  '9/def-9.3': {
    whyItWorks:
      'Dividing $X^n - 1$ by the lower-order factors $\\prod_{d \\mid n,\\, d < n} \\Phi_d(X)$ strips away every root whose period already divides a proper divisor of $n$.\n\nBecause each divisor is monic over $\\mathbb{Z}[X]$, polynomial long division keeps all coefficients integral by induction, letting us study primitive orders directly through integer evaluations $\\Phi_n(a)$.',
    toyExample: {
      title: 'Extract Φ₆(X) Explicitly via X⁶ − 1 Division',
      setup: 'Factor $X^6 - 1 = \\Phi_1(X)\\Phi_2(X)\\Phi_3(X)\\Phi_6(X)$ over $\\mathbb{Z}[X]$:',
      math: ['\\Phi_1 = X - 1, \\quad \\Phi_2 = X + 1, \\quad \\Phi_3 = X^2 + X + 1 \\implies \\Phi_6(X) = X^2 - X + 1'],
      result: 'Here $\\deg \\Phi_6 = 2 = \\varphi(6)$, and $\\Phi_6(2) = 4 - 2 + 1 = 3$ explains why $2^6 - 1 = 63$ has no prime divisor congruent to $1 \\pmod{6}$.',
    },
    quickCheck: {
      question: 'What is the degree of the cyclotomic polynomial $\\Phi_{12}(X)$?',
      options: ['$12$', '$\\varphi(12) = 4$', '$6$'],
      answerIndex: 1,
      explanation: 'The primitive $12$-th roots of unity are $e^{2\\pi i k / 12}$ with $\\gcd(k, 12) = 1$, giving $\\deg \\Phi_{12} = \\varphi(12) = 4$.',
    },
  },
  '9/thm-9.4': {
    whyItWorks:
      'Every prime $q \\mid \\Phi_n(a)$ satisfies $a^n \\equiv 1 \\pmod{q}$. When $q \\nmid n$, the derivative $n X^{n-1}$ shares no root with $X^n - 1$ modulo $q$, so $X^n - 1$ has no repeated roots modulo $q$; thus $a$ cannot also be a root of any lower-order cyclotomic factor, forcing $\\operatorname{ord}_q(a) = n$ and $q \\equiv 1 \\pmod{n}$.',
    toyExample: {
      title: 'Classify All Prime Divisors of Φ₅(2) = 31 and Φ₃(4) = 21',
      setup: 'Check the two cases $q \\nmid n$ vs. $q \\mid n$ on $\\Phi_n(a)$:',
      math: ['\\Phi_5(2) = 31 \\equiv 1 \\pmod{5}, \\qquad \\Phi_3(4) = 4^2 + 4 + 1 = 21 = 3 \\cdot 7 \\;\\; (q = 3 \\mid 3,\\; 7 \\equiv 1 \\pmod{3})'],
      result: 'Every prime dividing $\\Phi_n(a)$ either divides $n$ or satisfies $q \\equiv 1 \\pmod{n}$, giving a direct route to primes in the progression $1 \\pmod{n}$.',
    },
    quickCheck: {
      question: 'Every prime divisor $q$ of $\\Phi_p(a) = \\frac{a^p - 1}{a - 1}$ ($p$ prime, $a \\in \\mathbb{Z} \\setminus \\{1\\}$) satisfies:',
      options: [
        '$q \\equiv 1 \\pmod{p}$',
        '$q = p$',
        'Either $q \\equiv 1 \\pmod{p}$ or $q = p$',
      ],
      answerIndex: 2,
      explanation: 'Since $(a^p - 1)/(a - 1) = \\Phi_p(a)$, Theorem 9.4(1) guarantees that any prime divisor $q$ satisfies $q = p$ or $q \\equiv 1 \\pmod{p}$ (for example, $(4^3 - 1)/(4 - 1) = 21 = 3 \\cdot 7$ exhibits both possibilities).',
    },
  },
  '9/thm-9.5': {
    whyItWorks:
      'Since $a \\ge 2$, the sequence $a, a^2, \\dots, a^n$ climbs steadily and hits $1 \\pmod{a^n - 1}$ for the first time at exponent $n$ (no earlier term can reach a nonzero multiple of $a^n - 1$). Euler’s divisibility law then forces $n \\mid \\varphi(a^n - 1)$ without factoring $a^n - 1$.',
    toyExample: {
      title: 'Check n | φ(aⁿ − 1) on a = 2, n = 5 and a = 3, n = 4',
      setup: 'Compute $\\varphi(2^5 - 1)$ and $\\varphi(3^4 - 1)$:',
      math: ['5 \\mid \\varphi(31) = 30, \\qquad 4 \\mid \\varphi(80) = 32'],
      result: 'The order argument establishes $n \\mid \\varphi(a^n - 1)$ directly without needing the prime factorization of $a^n - 1$.',
    },
    quickCheck: {
      question: 'Why does $\\operatorname{ord}_{a^n - 1}(a)$ always equal $n$ for $a > 1, n \\ge 1$?',
      options: [
        'Because $a^n - 1$ is prime',
        'Because $a^n \\equiv 1 \\pmod{a^n - 1}$ while $1 < a^k \\le a^{n-1} < a^n - 1$ for all $1 \\le k < n$',
        'Because $a$ is always a primitive root modulo $a^n - 1$',
      ],
      answerIndex: 1,
      explanation: 'For $n = 1$, $\\operatorname{ord}_{a - 1}(a) = 1 = n$, and for $n \\ge 2$, every $1 \\le k < n$ satisfies $2 \\le a^k < a^n - 1$, so no smaller positive exponent can satisfy $a^k \\equiv 1 \\pmod{a^n - 1}$.',
    },
  },
  '9/def-9.6': {
    whyItWorks:
      'When $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ has a generator $g$ of order $\\varphi(n)$, every unit can be written uniquely as a power of $g$ with exponent in $\\{0, \\dots, \\varphi(n) - 1\\}$, converting multiplication modulo $n$ into addition of exponents modulo $\\varphi(n)$.',
    toyExample: {
      title: 'Full Orbit of g = 3 Modulo p = 7 vs. Subcycle g = 2',
      setup: 'Trace powers of $3$ and $2$ in $(\\mathbb{Z}/7\\mathbb{Z})^\\times$ ($\\varphi(7) = 6$):',
      math: ['\\langle 3 \\rangle: 3^1\\!\\equiv\\!3,\\; 3^2\\!\\equiv\\!2,\\; 3^3\\!\\equiv\\!6,\\; 3^4\\!\\equiv\\!4,\\; 3^5\\!\\equiv\\!5,\\; 3^6\\!\\equiv\\!1 \\pmod{7} \\quad\\text{vs.}\\quad \\langle 2 \\rangle: 2,\\; 4,\\; 1'],
      result: '$3$ visits all $6$ units and is a primitive root modulo $7$, whereas $2$ remains inside the order-$3$ subgroup $\\{1, 2, 4\\}$.',
    },
    quickCheck: {
      question: 'Which residue is a primitive root modulo $p = 5$?',
      options: ['$1$', '$2$', '$4$'],
      answerIndex: 1,
      explanation: 'Modulo $5$, $2^1 \\equiv 2,\\; 2^2 \\equiv 4,\\; 2^3 \\equiv 3,\\; 2^4 \\equiv 1 \\pmod{5}$ has order $4 = \\varphi(5)$, whereas $\\operatorname{ord}_5(1) = 1$ and $\\operatorname{ord}_5(4) = 2$.',
    },
  },
  '9/lem-9.7': {
    whyItWorks:
      'Because $\\mathbb{F}_p = \\mathbb{Z}/p\\mathbb{Z}$ has no zero divisors, factoring out $(X - x_0)$ lowers the degree by $1$ for each distinct root $x_0$. By contrast, composite moduli admit zero divisors such as $(x - 1)(x + 1) \\equiv 0 \\pmod{8}$, allowing more roots than the degree.',
    toyExample: {
      title: 'Two Roots Over Prime 𝔽₅ vs. Four Roots Mod 8',
      setup: 'Compare solutions of $x^2 - 1 \\equiv 0$ modulo prime $5$ vs. composite $8$:',
      math: ['\\text{Mod } 5:\\; x \\in \\{1, 4\\} \\; (2 \\le \\deg f); \\qquad \\text{Mod } 8:\\; x \\in \\{1, 3, 5, 7\\} \\; (4 > \\deg f)'],
      result: 'Primality of the modulus forbids zero divisors and caps the root count at $\\deg(f)$.',
    },
    quickCheck: {
      question: 'What is the maximum number of incongruent roots of $x^5 + 3x^2 - 1 \\equiv 0 \\pmod{17}$?',
      options: ['$5$', '$16$', '$17$'],
      answerIndex: 0,
      explanation: 'Since $17$ is prime and $17 \\nmid 1$, Lagrange’s Polynomial Root Theorem caps the number of incongruent solutions at the degree $d = 5$.',
    },
  },
  '9/thm-9.9': {
    whyItWorks:
      'By CRT, a modulus $n = n_1 n_2$ with coprime $n_1, n_2 \\ge 3$ has even totients $\\varphi(n_1)$ and $\\varphi(n_2)$. Thus $\\operatorname{lcm}(\\varphi(n_1), \\varphi(n_2)) \\le \\varphi(n)/2 < \\varphi(n)$, capping every unit’s order below $\\varphi(n)$.\n\nFor $2^k$ with $k \\ge 3$, every odd unit already satisfies $a^{2^{k-2}} \\equiv 1 \\pmod{2^k}$, leaving only $\\{1, 2, 4, p^k, 2p^k\\}$ as cyclic moduli.',
    toyExample: {
      title: 'Testing Primitive Root Existence Across 8, 9, 10, 12, 14, 15',
      setup: 'Check each modulus against Gauss’s classification $\\{1, 2, 4, p^k, 2p^k\\}$:',
      math: ['\\text{Cyclic: } 9 = 3^2,\\; 10 = 2\\cdot 5,\\; 14 = 2\\cdot 7 \\qquad \\text{Not cyclic: } 8 = 2^3,\\; 12 = 4\\cdot 3,\\; 15 = 3\\cdot 5'],
      result: 'Modulo $8$ and $12$ every unit satisfies $a^2 \\equiv 1$ (max order $2 < 4$), and modulo $15$ every unit satisfies $a^4 \\equiv 1$ (max order $4 < 8$).',
    },
    quickCheck: {
      question: 'Which modulus possesses a primitive root?',
      options: ['$n = 8$', '$n = 15$', '$n = 18$'],
      answerIndex: 2,
      explanation: '$18 = 2 \\cdot 3^2$ has the form $2p^k$ ($p = 3$), whereas $8 = 2^3$ and $15 = 3 \\cdot 5$ lie outside $\\{1, 2, 4, p^k, 2p^k\\}$.',
    },
  },
  '9/def-9.10': {
    whyItWorks:
      'Choosing a primitive root $g$ modulo $n \\in \\{2, 4, p^k, 2p^k\\}$ turns the multiplicative group $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ into addition modulo $\\varphi(n)$.\n\nMultiplication becomes index addition, and power congruences $x^k \\equiv a \\pmod{n}$ become linear congruences $k\\operatorname{ind}_g(x) \\equiv \\operatorname{ind}_g(a) \\pmod{\\varphi(n)}$.',
    toyExample: {
      title: 'Count Solutions of x⁴ ≡ 3 (mod 13) Using Index Table',
      setup: 'Since $\\varphi(13) = 12$ and $g = 2$ gives $2^4 \\equiv 3 \\pmod{13}$, we have $\\operatorname{ind}_2(3) = 4$:',
      math: ['4t \\equiv 4 \\pmod{12}, \\quad d = \\gcd(4, 12) = 4 \\mid 4 \\implies t \\in \\{1, 4, 7, 10\\} \\implies 4 \\text{ solutions}'],
      result: 'Evaluating $2^t \\bmod 13$ at $t \\in \\{1, 4, 7, 10\\}$ gives $x \\in \\{2, 3, 11, 10\\}$, each satisfying $x^4 \\equiv 3 \\pmod{13}$.',
    },
    quickCheck: {
      question: 'Modulo $p = 13$, for which $k$-th powers does $x^3 \\equiv a \\pmod{13}$ have solutions ($p \\nmid a$)?',
      options: [
        'Whenever $a^4 \\equiv 1 \\pmod{13}$',
        'Whenever $a^3 \\equiv 1 \\pmod{13}$',
        'For every $a \\not\\equiv 0 \\pmod{13}$',
      ],
      answerIndex: 0,
      explanation: 'Here $d = \\gcd(3, 12) = 3$, so solvability holds if and only if $a^{12/3} = a^4 \\equiv 1 \\pmod{13}$, in which case there are $3$ solutions.',
    },
  },
  '9/lem-9.13': {
    whyItWorks:
      'Multiplying $\\{1, \\dots, (p-1)/2\\}$ by $a$ scatters residues across $\\{1, \\dots, p - 1\\}$. Reflecting every upper-half residue $r > p/2$ via $p - r \\equiv -r \\pmod{p}$ maps the set bijectively back onto $\\{1, \\dots, (p-1)/2\\}$, trading each reflection for a factor of $-1$ in the product.',
    toyExample: {
      title: 'Evaluate $\\left(\\frac{3}{11}\\right)$ via Gauss’s Lemma',
      setup: 'Multiply $\\{1, 2, 3, 4, 5\\}$ by $3 \\bmod 11$ ($m = 5$, midpoint $5.5$):',
      math: ['3\\{1, 2, 3, 4, 5\\} \\bmod 11 = \\{3, 6, 9, 1, 4\\} \\implies \\text{two overshoots } \\{6, 9\\} > 5.5 \\implies \\left(\\frac{3}{11}\\right) = (-1)^2 = +1'],
      result: 'Reflecting $6 \\mapsto 11 - 6 = 5$ and $9 \\mapsto 11 - 9 = 2$ recovers $\\{1, 2, 3, 4, 5\\}$ with $n = 2$ sign flips.',
    },
    quickCheck: {
      question: 'When evaluating $\\left(\\frac{2}{13}\\right)$ by Gauss’s Lemma, how many of $2, 4, 6, 8, 10, 12$ exceed $13/2 = 6.5$?',
      options: ['$2$', '$3$', '$4$'],
      answerIndex: 1,
      explanation: 'The three residues $\\{8, 10, 12\\}$ exceed $6.5$ ($n = 3$), so Gauss’s Lemma gives $\\left(\\frac{2}{13}\\right) = (-1)^3 = -1$.',
    },
  },
  '9/thm-9.14': {
    whyItWorks:
      'Quadratic Reciprocity flips odd primes cleanly, so $-1$ and $2$ are the only two base factors that cannot be inverted by reciprocity and must be evaluated directly from $p \\bmod 4$ and $p \\bmod 8$.\n\nBoth laws depend solely on the parity of an elementary count in $\\{1, \\dots, (p-1)/2\\}$, letting you strip signs and factors of $2$ immediately during Legendre calculations.',
    toyExample: {
      title: 'Evaluating $\\left(\\frac{-1}{p}\\right)$ mod $4$ and $\\left(\\frac{2}{p}\\right)$ mod $8$',
      setup: 'Check $p = 17 \\equiv 1 \\pmod{8}$ and $p = 19 \\equiv 3 \\pmod{8}$:',
      math: [
        'p = 17:\\; \\left(\\frac{-1}{17}\\right) = +1,\\; \\left(\\frac{2}{17}\\right) = +1 \\; (6^2 = 36 \\equiv 2)',
        'p = 19:\\; \\left(\\frac{-1}{19}\\right) = -1,\\; \\left(\\frac{2}{19}\\right) = -1 \\; (19 \\equiv 3 \\pmod{8})',
      ],
      result: 'Knowing $p \\bmod 8$ determines both supplements immediately without testing squares.',
    },
    quickCheck: {
      question: 'For which prime modulo $8$ residue classes is $2$ a quadratic residue modulo $p$ ($\\left(\\frac{2}{p}\\right) = +1$)?',
      options: [
        '$p \\equiv 1 \\text{ or } 3 \\pmod{8}$',
        '$p \\equiv 1 \\text{ or } 7 \\pmod{8}$ (i.e. $\\pm 1 \\pmod{8}$)',
        '$p \\equiv 1 \\text{ or } 5 \\pmod{8}$',
      ],
      answerIndex: 1,
      explanation: 'Because $(p^2 - 1)/8$ is even if and only if $p^2 \\equiv 1 \\pmod{16}$, precisely the classes $p \\equiv \\pm 1 \\pmod{8}$ make $2$ a quadratic residue.',
    },
  },
  '9/thm-9.16': {
    whyItWorks:
      'Because $\\mathbb{F}_p$ is a field with no square root of $-1$ whenever $p \\equiv 3 \\pmod{4}$, the quadratic form $x^2 + y^2$ has no nontrivial zeros modulo $p$ and can vanish only at $(0, 0)$.\n\nEach prime $p \\equiv 3 \\pmod{4}$ dividing $x^2 + y^2$ therefore enters both coordinates simultaneously, pulling out a full factor of $p^2$ and powering both the Two-Square Theorem and $p$-adic descent.',
    toyExample: {
      title: 'Solving x² + y² = 7z² in Integers by Infinite Descent',
      setup: 'Since $7 \\equiv 3 \\pmod{4}$ divides $x^2 + y^2$, Theorem 9.16 forces $7 \\mid x$ and $7 \\mid y$:',
      math: ['x = 7x_1,\\; y = 7y_1 \\implies 49(x_1^2 + y_1^2) = 7z^2 \\implies 7 \\mid z \\implies x_1^2 + y_1^2 = 7z_1^2'],
      result: 'Infinite descent proves that $x = y = z = 0$ is the only integer solution.',
    },
    quickCheck: {
      question: 'Can $x^2 + y^2 = 3000003$ ($= 3 \\cdot 1000001$) have any integer solution?',
      options: [
        'Yes, because $1000001$ is odd',
        'No, because $3 \\equiv 3 \\pmod{4}$ divides $x^2 + y^2$, forcing $3 \\mid x, y$ and hence $9 \\mid 3000003$, contradicting $v_3(3000003) = 1$',
        'Yes, if $x$ and $y$ are both odd',
      ],
      answerIndex: 1,
      explanation: 'The digit sum of $3000003$ is $6$, which is divisible by $3$ but not by $9$, so $v_3(3000003) = 1$ is odd and Theorem 9.16 rules out any integer solution.',
    },
  },
  '9/lem-9.17': {
    whyItWorks:
      'The square grid $\\{0, 1, \\dots, \\lfloor\\sqrt{p}\\rfloor\\}^2$ contains $(\\lfloor\\sqrt{p}\\rfloor + 1)^2 > p$ pairs mapping into only $p$ residue classes modulo $p$. Pigeonhole forces two distinct pairs to share $(ax - y) \\bmod p$, and their difference $(x_0, y_0)$ keeps both coordinates strictly under $\\sqrt{p}$.',
    toyExample: {
      title: 'Solving x₀² + y₀² = 13 via Thue from 5² ≡ −1 (mod 13)',
      setup: 'Use the $4 \\times 4$ grid ($k = \\lfloor\\sqrt{13}\\rfloor = 3$) for $(5x - y) \\bmod 13$ ($16 > 13$ cells):',
      math: ['(x_1, y_1) = (3, 2) \\mapsto 5(3) - 2 = 13 \\equiv 0 \\pmod{13}, \\qquad (x_2, y_2) = (0, 0) \\mapsto 0 \\pmod{13} \\implies (x_0, y_0) = (3, 2)'],
      result: 'Subtracting the colliding grid points gives $(x_0, y_0) = (3, 2)$ with $1 \\le x_0, y_0 < \\sqrt{13}$ and $3^2 + 2^2 = 13$.',
    },
    quickCheck: {
      question: 'In Thue’s Pigeonhole Lemma for prime $p = 17$, how large is the grid $S = \\{0, 1, \\dots, \\lfloor\\sqrt{17}\\rfloor\\}^2$?',
      options: ['$4 \\times 4 = 16$ cells', '$5 \\times 5 = 25 > 17$ cells', '$17 \\times 17$ cells'],
      answerIndex: 1,
      explanation: 'Since $k = \\lfloor\\sqrt{17}\\rfloor = 4$, the grid $S = \\{0, 1, 2, 3, 4\\}^2$ has $(4 + 1)^2 = 25 > 17$ points, guaranteeing a Pigeonhole collision modulo $17$.',
    },
  },
  '9/thm-9.21': {
    toyExample: {
      title: 'Count All Solutions of x² ≡ 1 (mod 120) via Prime-Power Decomposition',
      setup: 'Factor $120 = 2^3 \\cdot 3 \\cdot 5$ ($e = 3 \\implies \\delta = 2$, $r = 2$) and test $a = 1$ locally:',
      math: [
        '1 \\equiv 1 \\pmod{8} \\; (4 \\text{ roots mod } 8), \\qquad \\left(\\frac{1}{3}\\right) = 1 \\; (2 \\text{ roots}), \\qquad \\left(\\frac{1}{5}\\right) = 1 \\; (2 \\text{ roots})',
        '\\#\\text{solutions mod } 120 = 4 \\cdot 2 \\cdot 2 = 2^{2 + 2} = 16',
      ],
      result: 'CRT combines $4 \\times 2 \\times 2$ local choices into $16$ incongruent square roots of $1$ modulo $120$.',
    },
    quickCheck: {
      question: 'How many incongruent solutions does $x^2 \\equiv 17 \\pmod{40}$ ($40 = 2^3 \\cdot 5$) have?',
      options: ['$0$', '$4$', '$8$'],
      answerIndex: 0,
      explanation: 'Modulo $8$, $17 \\equiv 1 \\pmod{8}$ has $4$ solutions, but modulo $5$, $17 \\equiv 2 \\pmod{5}$ has $\\left(\\frac{2}{5}\\right) = -1$. Because no solution exists modulo $5$, there are $0$ solutions modulo $40$.',
    },
  },
  '9/thm-9.22': {
    toyExample: {
      title: 'Test Cubic Solvability of x³ ≡ 5 and x³ ≡ 4 Modulo 13',
      setup: 'Here $\\varphi(13) = 12$ and $d = \\gcd(3, 12) = 3$, so test $a^{12/3} = a^4 \\bmod 13$:',
      math: [
        '5^4 = 625 = 48 \\cdot 13 + 1 \\equiv 1 \\pmod{13} \\implies 3 \\text{ solutions } (x \\equiv 7, 8, 11)',
        '4^4 = 256 = 19 \\cdot 13 + 9 \\equiv 9 \\not\\equiv 1 \\pmod{13} \\implies 0 \\text{ solutions}',
      ],
      result: 'A single modular fourth power settles cubic solvability modulo $13$ without constructing an index table.',
    },
    quickCheck: {
      question: 'How many incongruent solutions does $x^6 \\equiv 7 \\pmod{19}$ have?',
      options: ['$0$', '$3$', '$6$'],
      answerIndex: 2,
      explanation: 'Here $\\varphi(19) = 18$ and $d = \\gcd(6, 18) = 6$. Since $7^{18/6} = 7^3 = 343 = 18 \\cdot 19 + 1 \\equiv 1 \\pmod{19}$, the congruence is solvable and has exactly $d = 6$ incongruent solutions modulo $19$.',
    },
  },
  '9/thm-9.23': {
    toyExample: {
      title: 'Count All Points on x² + y² ≡ 1 Over 𝔽₅ vs. 𝔽₇',
      setup: 'Apply $N = p - (-1)^{(p-1)/2}$ to $p = 5 \\equiv 1 \\pmod{4}$ and $p = 7 \\equiv 3 \\pmod{4}$:',
      math: [
        'p = 5:\\; N = 5 - 1 = 4 \\quad (\\text{namely } (\\pm 1, 0),\\; (0, \\pm 1))',
        'p = 7:\\; N = 7 - (-1) = 8 \\quad (\\text{namely } (\\pm 1, 0),\\; (0, \\pm 1),\\; (\\pm 2, \\pm 2))',
      ],
      result: 'Modulo $5$ ($1 \\pmod{4}$) gives $p - 1 = 4$ circle points, whereas modulo $7$ ($3 \\pmod{4}$) gives $p + 1 = 8$ points.',
    },
    quickCheck: {
      question: 'For an odd prime $p$, what is the exact value of $\\sum_{x=0}^{p-1} \\left(\\frac{x^2 + 1}{p}\\right)$?',
      options: ['$0$', '$-1$', '$p - 1$'],
      answerIndex: 1,
      explanation: 'Since $p \\nmid 1$, Theorem 9.23(2) gives $\\sum_{x=0}^{p-1} \\left(\\frac{x^2 + c}{p}\\right) = -1$ for every $p \\nmid c$, regardless of whether $p \\equiv 1$ or $3 \\pmod{4}$.',
    },
  },
  '9/thm-9.24': {
    toyExample: {
      title: 'Verify Both Prescribed-QR Primes and Fibonacci Entry mod 11 & 13',
      setup: 'Check $\\left(\\frac{2}{p}\\right) = -1, \\left(\\frac{3}{p}\\right) = +1$ (via $p \\equiv 5 \\pmod{8}, p \\equiv 1 \\pmod{3} \\implies p \\equiv 13 \\pmod{24}$) and $p \\mid F_{p - (5/p)}$:',
      math: [
        'p = 13:\\; \\left(\\frac{2}{13}\\right) = -1,\\; \\left(\\frac{3}{13}\\right) = \\left(\\frac{13}{3}\\right) = +1',
        'p = 11 \\equiv 1 \\pmod{5} \\implies 11 \\mid F_{10} = 55; \\qquad p = 13 \\equiv 3 \\pmod{5} \\implies 13 \\mid F_{14} = 377 = 13 \\cdot 29',
      ],
      result: 'Here $p = 13 \\equiv 5 \\pmod{8}$ achieves both prescribed characters simultaneously, and the Fibonacci entry points match $\\left(\\frac{5}{11}\\right) = +1$ and $\\left(\\frac{5}{13}\\right) = -1$.',
    },
    quickCheck: {
      question: 'To guarantee infinitely many primes $p$ with $\\left(\\frac{2}{p}\\right) = -1$ and $\\left(\\frac{q}{p}\\right) = \\left(\\frac{p}{q}\\right)$ (no QR sign flip for any odd $q$), which congruence mod $8$ should you impose on $p$?',
      options: [
        '$p \\equiv 1 \\pmod{8}$',
        '$p \\equiv 3 \\pmod{8}$',
        '$p \\equiv 5 \\pmod{8}$',
      ],
      answerIndex: 2,
      explanation: 'We require both $p \\equiv 1 \\pmod{4}$ (so QR flips with $+1$ for all odd $q$) and $p \\equiv \\pm 3 \\pmod{8}$ (so $\\left(\\frac{2}{p}\\right) = -1$). The unique residue class modulo $8$ satisfying both conditions is $p \\equiv 5 \\pmod{8}$.',
    },
  },
  '9/we-9.20': {
    toyExample: {
      title: 'Lifting g = 2 from Mod 5 to Mod 25 and Mod 50',
      setup: 'Check the single lift test $g^{p-1} \\not\\equiv 1 \\pmod{p^2}$ and generate the odd roots for $50$:',
      math: [
        '2^4 = 16 \\not\\equiv 1 \\pmod{25} \\implies 2 \\text{ generates } (\\mathbb{Z}/25\\mathbb{Z})^\\times',
        '2^i \\bmod 25 \\;(\\gcd(i, 20) = 1):\\; \\{2, 8, 3, 12, 23, 17, 22, 13\\} \\implies \\text{odd } 3 \\text{ generates } (\\mathbb{Z}/50\\mathbb{Z})^\\times',
      ],
      result: 'Because $3$ is odd and generates modulo $25$, it automatically generates modulo $50 = 2 \\cdot 5^2$ (whereas $2$ fails mod $50$ since $\\gcd(2, 50) = 2$).',
    },
    quickCheck: {
      question: 'Suppose $g$ is a primitive root modulo an odd prime $p$, yet $g^{p-1} \\equiv 1 \\pmod{p^2}$ (for example $g = 7$ mod $5$, where $7^4 = 2401 \\equiv 1 \\pmod{25}$). Which residue is guaranteed to be a primitive root modulo $p^2$?',
      options: ['$g + p$', '$g^2$', '$2g$'],
      answerIndex: 0,
      explanation: 'Expanding $(g + p)^{p-1} \\equiv g^{p-1} + (p - 1)g^{p-2}p \\equiv 1 - g^{p-2}p \\not\\equiv 1 \\pmod{p^2}$ proves that $g + p$ always lifts cleanly whenever $g$ fails.',
    },
  },
  '9/we-9.21': {
    toyExample: {
      title: 'Checking Euler–Lucas on Euler’s Factor $641 \\mid F_5$',
      setup: 'For $n = 5$, Euler–Lucas forces every prime divisor $q \\mid F_5 = 2^{32} + 1$ to satisfy $q \\equiv 1 \\pmod{128}$ (since $2^{5+2} = 128$):',
      math: [
        'F_5 = 4{,}294{,}967{,}297 = 641 \\cdot 6{,}700{,}417',
        '641 = 5 \\cdot 128 + 1 \\equiv 1 \\pmod{128}, \\qquad 6{,}700{,}417 = 52{,}347 \\cdot 128 + 1 \\equiv 1 \\pmod{128}',
      ],
      result: 'Upgrading $2^{n+1}$ to $2^{n+2}$ via $\\left(\\frac{2}{q}\\right) = +1$ lets Euler check only primes of the form $128k + 1$ ($257$, then $641$) to split $F_5$.',
    },
    quickCheck: {
      question: 'Why does Euler–Lucas $q \\equiv 1 \\pmod{2^{n+2}}$ require $n \\ge 2$ (failing at $F_1 = 5$)?',
      options: [
        'At $n = 1$, $q = 5$ only gives $q \\equiv 1 \\pmod{4}$, not $q \\equiv 1 \\pmod{8}$, so $2$ is a quadratic non-residue modulo $5$ and we do not gain the extra factor of $2$',
        'Because $F_1 = 5$ is composite',
        'Because $\\operatorname{ord}_5(2) = 2$',
      ],
      answerIndex: 0,
      explanation: 'For $n \\ge 2$, $2^{n+1} \\ge 8$ forces $q \\equiv 1 \\pmod{8}$, guaranteeing $\\left(\\frac{2}{q}\\right) = +1$ and doubling $2^{n+1}$ to $2^{n+2}$; at $n = 1$, $2^{n+1} = 4$ and $5 \\equiv 5 \\pmod{8}$ has $\\left(\\frac{2}{5}\\right) = -1$.',
    },
  },
  '9/we-9.22': {
    toyExample: {
      title: 'Checking Prime Factors of 2⁶ + 1 and 2⁵ + 1',
      setup: 'Inspect both parts of the theorem on concrete values:',
      math: [
        'n = 6 = 2^1 \\cdot 3:\\; 2^6 + 1 = 65 = 5 \\cdot 13 \\implies 5 \\equiv 1,\\; 13 \\equiv 1 \\pmod{4} \\;(2^{1+1} = 4)',
        'n = 5 \\text{ (odd prime)}:\\; 2^5 + 1 = 33 = 3 \\cdot 11 \\implies q = 3 \\text{ or } 11 \\equiv 1 \\pmod{10}',
      ],
      result: 'Absorbing the odd part into $a = 2^m$ locks $2^{k+1} \\mid (q - 1)$, while keeping base $2$ for prime $p$ leaves only $\\operatorname{ord}_q(2) \\in \\{2, 2p\\}$.',
    },
    quickCheck: {
      question: 'When $p$ is an odd prime and $q$ is a prime divisor of $2^p + 1$, why is $q = 3$ the only possible exception to $q \\equiv 1 \\pmod{2p}$?',
      options: [
        'Because $\\operatorname{ord}_q(2)$ divides $2p$ without dividing $p$, leaving only $2$ (which forces $q \\mid 2^2 - 1 = 3$) or $2p$ (which forces $2p \\mid q - 1$)',
        'Because $3$ divides $2^p - 1$',
        'Because $2^p + 1$ is always divisible by $9$',
      ],
      answerIndex: 0,
      explanation: 'From $2^p \\equiv -1 \\pmod{q}$ we get $2^{2p} \\equiv 1$ and $2^p \\not\\equiv 1$, so $\\operatorname{ord}_q(2) \\in \\{2, 2p\\}$. Order $2$ gives $q \\mid (2 + 1) = 3$; order $2p$ gives $q \\equiv 1 \\pmod{2p}$.',
    },
  },
  '9/we-9.23': {
    toyExample: {
      title: 'Inspecting Odd Prime Factors of n² + 1 and Euclid’s (2P)² + 1',
      setup: 'Test $n^2 + 1$ on $n = 10$ and $n = 18$:',
      math: [
        'n = 10 = 2 \\cdot 5:\\; 10^2 + 1 = 101 \\text{ (fresh prime } \\equiv 1 \\pmod{4})',
        'n = 18:\\; 18^2 + 1 = 325 = 5^2 \\cdot 13 \\;(\\text{every odd prime factor is } \\equiv 1 \\pmod{4})',
      ],
      result: 'Including the factor $2$ inside $N = (2p_1 \\cdots p_k)^2 + 1$ keeps $N$ odd so its smallest prime factor is guaranteed odd, hence $\\equiv 1 \\pmod{4}$.',
    },
    quickCheck: {
      question: 'Why does the Euclid construction use $N = (2p_1 \\cdots p_k)^2 + 1$ instead of $N = (p_1 \\cdots p_k)^2 + 1$?',
      options: [
        'Multiplying by $2$ forces $N = (2p_1 \\cdots p_k)^2 + 1$ to be odd, immediately ensuring that every prime factor $q \\mid N$ is odd and satisfies $\\left(\\frac{-1}{q}\\right) = +1$',
        'Because $(p_1 \\cdots p_k)^2 + 1$ is always divisible by $p_1$',
        'Because $N$ must be divisible by $4$',
      ],
      answerIndex: 0,
      explanation: 'Multiplying by $2$ makes $(2P)^2 + 1$ odd, immediately guaranteeing that every prime divisor $q \\mid N$ is an odd prime without needing to strip a factor of $2$ first.',
    },
  },
  '9/we-9.24': {
    toyExample: {
      title: 'Every Odd Prime Factor of n⁴ + 1 Lands in 1 (mod 8)',
      setup: 'Factor $n^4 + 1$ for even $n = 2, 4, 12$:',
      math: [
        '2^4 + 1 = 17 \\equiv 1 \\pmod{8}, \\qquad 4^4 + 1 = 257 \\equiv 1 \\pmod{8}',
        '12^4 + 1 = 20737 = 89 \\cdot 233 \\quad (89 = 11 \\cdot 8 + 1,\\; 233 = 29 \\cdot 8 + 1)',
      ],
      result: 'Since $n^4 \\equiv -1 \\pmod{p}$ locks $\\operatorname{ord}_p(n) = 8$, Lagrange’s theorem forces $8 \\mid (p - 1)$ for every odd prime factor $p$.',
    },
    quickCheck: {
      question: 'If an odd prime $p$ divides $n^4 + 1$, why is $\\operatorname{ord}_p(n)$ guaranteed to equal $8$ (and never $2$ or $4$)?',
      options: [
        'Because $n^4 \\equiv -1 \\not\\equiv 1 \\pmod{p}$ rules out every divisor of $4$, while $n^8 \\equiv (-1)^2 = 1 \\pmod{p}$ forces $\\operatorname{ord}_p(n) \\mid 8$',
        'Because $n$ must be a primitive root modulo $p$',
        'Because $4$ is composite',
      ],
      answerIndex: 0,
      explanation: 'Any divisor of $8$ that does not divide $4$ must equal $8$ itself, and $p$ odd ensures $-1 \\not\\equiv 1 \\pmod{p}$.',
    },
  },
  '9/we-9.25': {
    toyExample: {
      title: 'Two-Step QR Check and Direct Square Root of 29 mod 53',
      setup: 'Verify solvability and the explicit root $x_0 = 33$ for $x^2 \\equiv 29 \\pmod{53}$:',
      math: [
        '\\left(\\frac{29}{53}\\right) = \\left(\\frac{53}{29}\\right) = \\left(\\frac{-5}{29}\\right) = \\left(\\frac{29}{5}\\right) = \\left(\\frac{4}{5}\\right) = +1',
        '33^2 = 1089 = 20 \\cdot 53 + 29 \\equiv 29 \\pmod{53} \\implies x \\equiv \\pm 33 \\equiv 33, 20 \\pmod{53}',
      ],
      result: 'When $p \\equiv 5 \\pmod{8}$ and $a^{(p-1)/4} \\equiv -1 \\pmod{p}$, multiplying by $2^{(p-1)/2} \\equiv -1$ produces an even exponent whose square root is immediate.',
    },
    quickCheck: {
      question: 'For a prime $p \\equiv 3 \\pmod{4}$ and a quadratic residue $a \\pmod{p}$, why is $x \\equiv a^{(p+1)/4} \\pmod{p}$ always a square root with no extra $2$-factor needed?',
      options: [
        'Because $(p + 1)/4$ is an integer and $x^2 = a^{(p+1)/2} = a \\cdot a^{(p-1)/2} \\equiv a \\cdot (+1) = a \\pmod{p}$',
        'Because $2$ is always a square modulo $p \\equiv 3 \\pmod{4}$',
        'Because $a^{(p-1)/4} \\equiv 1 \\pmod{p}$',
      ],
      answerIndex: 0,
      explanation: 'When $p \\equiv 3 \\pmod{4}$, Euler’s Criterion $a^{(p-1)/2} \\equiv +1$ directly turns $a^{(p+1)/2} = (a^{(p+1)/4})^2$ into $a$; only $p \\equiv 1 \\pmod{4}$ requires handling $a^{(p-1)/4} = -1$.',
    },
  },
  '9/we-9.26': {
    toyExample: {
      title: 'Counting Circle Points x² + y² ≡ c (mod p) for p = 5 vs. p = 3',
      setup: 'Check $N_p(0) = p + (p - 1)\\left(\\frac{-1}{p}\\right)$ and $N_p(c) = p - \\left(\\frac{-1}{p}\\right)$ ($c \\neq 0$) directly:',
      math: [
        'p = 5 \\;\\left(\\left(\\frac{-1}{5}\\right) = +1\\right):\\; N_5(0) = 5 + 4 = 9,\\; N_5(1) = 5 - 1 = 4 \\;\\{(\\pm 1,0),(0,\\pm 1)\\}',
        'p = 3 \\;\\left(\\left(\\frac{-1}{3}\\right) = -1\\right):\\; N_3(0) = 3 - 2 = 1 \\;\\{(0,0)\\},\\; N_3(1) = 3 + 1 = 4',
      ],
      result: 'In every case $N_p(c) \\ge p - 1 \\ge 2 > 0$ for $c \\neq 0$ (and $N_p(0) \\ge 1$), proving every residue in $\\mathbb{F}_p$ is a sum of two squares.',
    },
    quickCheck: {
      question: 'For an odd prime $p \\equiv 3 \\pmod{4}$ and $c \\not\\equiv 0 \\pmod{p}$, how many solutions $(x, y) \\in \\mathbb{F}_p^2$ does $x^2 + y^2 \\equiv c \\pmod{p}$ have?',
      options: ['$p - 1$', '$p + 1$', '$1$'],
      answerIndex: 1,
      explanation: 'Because $\\left(\\frac{-1}{p}\\right) = -1$ when $p \\equiv 3 \\pmod{4}$, the formula $N_p(c) = p - \\left(\\frac{-1}{p}\\right)$ gives $p - (-1) = p + 1$ solutions.',
    },
  },
  '9/we-9.27': {
    toyExample: {
      title: 'Certifying 3 as a Primitive Root of F₂ = 17 in One QR Flip',
      setup: 'Since $\\varphi(17) = 16 = 2^4$, the unique maximal proper divisor of $\\varphi(17)$ is $8$:',
      math: [
        '17 \\equiv 2 \\pmod{3},\\; 17 \\equiv 1 \\pmod{4} \\implies \\left(\\frac{3}{17}\\right) = \\left(\\frac{17}{3}\\right) = \\left(\\frac{2}{3}\\right) = -1',
        '3^8 \\equiv \\left(\\frac{3}{17}\\right) = -1 \\not\\equiv 1 \\pmod{17} \\implies \\operatorname{ord}_{17}(3) = 16',
      ],
      result: 'Every Fermat prime $F_n$ ($n \\ge 1$) satisfies $F_n \\equiv 2 \\pmod{3}$ and $F_n \\equiv 1 \\pmod{4}$, so $3$ is universally a primitive root.',
    },
    quickCheck: {
      question: 'Why does proving $\\left(\\frac{3}{F_n}\\right) = -1$ immediately prove $3$ is a primitive root modulo a Fermat prime $F_n = 2^{2^n} + 1$, whereas $\\left(\\frac{3}{7}\\right) = -1$ does not alone prove $3$ is a primitive root modulo $7$?',
      options: [
        'Because $F_n - 1 = 2^{2^n}$ has only one prime factor ($2$), so ruling out $3^{(F_n-1)/2} \\equiv 1$ rules out every proper divisor; for $p = 7$, $7 - 1 = 6$ also has prime factor $3$, so you must also check $3^{6/3} = 3^2 \\not\\equiv 1 \\pmod{7}$',
        'Because $3$ is not a primitive root modulo $7$',
        'Because Quadratic Reciprocity fails for $p = 7$',
      ],
      answerIndex: 0,
      explanation: 'A primitive root check tests $a^{(p-1)/q} \\not\\equiv 1 \\pmod{p}$ for every prime $q \\mid (p - 1)$. When $p - 1 = 2^m$, the sole prime factor is $q = 2$, matching Euler’s Criterion $\\left(\\frac{a}{p}\\right) = -1$ identically.',
    },
  },
};
