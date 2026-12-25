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
      title: 'Evaluate (15 / 31) in Four Moves',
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
      'Euler’s Theorem provides one exponent that sends $a$ back to $1$, whereas the order $\\operatorname{ord}_m(a)$ gives the exact minimal period, converting every congruence $a^N \\equiv 1 \\pmod{m}$ into exact divisibility $\\operatorname{ord}_m(a) \\mid N$.',
    toyExample: {
      title: 'Order of 2 mod 7 vs. Euler’s φ(7) = 6',
      setup: 'Trace powers of $2$ modulo $7$:',
      math: ['2^1 \\equiv 2, \\quad 2^2 \\equiv 4, \\quad 2^3 \\equiv 1 \\pmod{7} \\implies \\operatorname{ord}_7(2) = 3 \\mid 6'],
      result: 'Here $2$ returns to $1$ after $3$ steps (half of $\\varphi(7) = 6$), so $2^N \\equiv 1 \\pmod{7} \\iff 3 \\mid N$.',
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
      'Dividing any exponent $N$ by the minimal period $d = \\operatorname{ord}_m(a)$ leaves a remainder $0 \\le r < d$. Since $a^r \\equiv 1 \\pmod{m}$ cannot occur for $0 < r < d$, the remainder must be $0$.',
    toyExample: {
      title: 'Order of a Power Formula on ord₁₃(2) = 12',
      setup: 'Given $\\operatorname{ord}_{13}(2) = 12$, find $\\operatorname{ord}_{13}(2^4)$ without computing powers:',
      math: ['\\operatorname{ord}_{13}(2^4) = \\frac{12}{\\gcd(4, 12)} = \\frac{12}{4} = 3'],
      result: 'As a direct check, $2^4 = 16 \\equiv 3$, and $3^1 = 3, 3^2 = 9, 3^3 = 27 \\equiv 1 \\pmod{13}$ has exact order $3$.',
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
    whyItWorks:
      'Because a degree-$d$ polynomial $x^d - 1 \\equiv 0 \\pmod{p}$ has at most $d$ roots over the field $\\mathbb{F}_p$, elements cannot accumulate in low orders; the identity $\\sum_{d \\mid p-1} \\varphi(d) = p - 1$ forces every divisor $d \\mid (p - 1)$ to attain its full quota $\\varphi(d)$.',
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
      title: 'Flip (7 / 19) vs. (5 / 19)',
      setup: 'Compare a pair with both primes congruent to $3 \\pmod{4}$ against a pair containing a prime congruent to $1 \\pmod{4}$:',
      math: [
        '\\left(\\frac{7}{19}\\right) = -\\left(\\frac{19}{7}\\right) = -\\left(\\frac{5}{7}\\right) = -\\left(\\frac{7}{5}\\right) = -\\left(\\frac{2}{5}\\right) = +1',
        '\\left(\\frac{5}{19}\\right) = +\\left(\\frac{19}{5}\\right) = \\left(\\frac{4}{5}\\right) = +1',
      ],
      result: 'Because $7$ and $19$ are both $3 \\pmod{4}$, their flip introduces a minus sign; since $5 \\equiv 1 \\pmod{4}$, flipping $(5/19)$ preserves the sign.',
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
      math: ['45 = 3^2 \\cdot 5 \\;(\\text{yes: } 6^2 + 3^2), \\quad 50 = 2 \\cdot 5^2 \\;(\\text{yes: } 7^2 + 1^2), \\quad 63 = 3^2 \\cdot 7^1 \\;(\\text{no: } v_7 = 1)'],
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
      title: 'Counterexample: (2 / 15) = +1 Yet 2 Is Not a Square mod 15',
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
      'Partitioning all $n$-th roots of unity on the unit circle by their exact multiplicative order $d \\mid n$ factors $X^n - 1$ into monic integer polynomials $\\Phi_d(X)$ of degree $\\varphi(d)$, isolating the roots of exact order $n$.',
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
      'Every prime $q \\mid \\Phi_n(a)$ satisfies $a^n \\equiv 1 \\pmod{q}$. When $q \\nmid n$, the derivative $n X^{n-1}$ shares no root with $X^n - 1$ modulo $q$, so $X^n - 1$ has no repeated roots modulo $q$; thus $a$ cannot also be a root of $\\Phi_d$ for $d < n$, forcing $\\operatorname{ord}_q(a) = n$ and $q \\equiv 1 \\pmod{n}$.',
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
      'Modulo the composite $M = a^n - 1$, every smaller positive power $1 \\le k < n$ satisfies $0 < a^k - 1 < M$, so $M \\nmid (a^k - 1)$ and $\\operatorname{ord}_M(a) = n$ immediately; Theorem 9.2(1) then forces $n \\mid \\varphi(a^n - 1)$.',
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
      'When $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ has a generator $g$ of order $\\varphi(n)$, every unit can be written uniquely as $g^k$ ($0 \\le k < \\varphi(n)$), converting multiplication modulo $n$ into addition of exponents modulo $\\varphi(n)$.',
    toyExample: {
      title: 'Full Orbit of g = 3 Modulo p = 7 vs. Subcycle g = 2',
      setup: 'Trace powers of $3$ and $2$ in $(\\mathbb{Z}/7\\mathbb{Z})^\\times$ ($\\varphi(7) = 6$):',
      math: ['\\langle 3 \\rangle: 3^1\\!=\\!3,\\; 3^2\\!=\\!2,\\; 3^3\\!=\\!6,\\; 3^4\\!=\\!4,\\; 3^5\\!=\\!5,\\; 3^6\\!=\\!1 \\quad\\text{vs.}\\quad \\langle 2 \\rangle: 2,\\; 4,\\; 1'],
      result: '$3$ visits all $6$ units and is a primitive root modulo $7$, whereas $2$ remains inside the order-$3$ subgroup $\\{1, 2, 4\\}$.',
    },
    quickCheck: {
      question: 'Which residue is a primitive root modulo $p = 5$?',
      options: ['$1$', '$2$', '$4$'],
      answerIndex: 1,
      explanation: 'Modulo $5$, $2^1 = 2, 2^2 = 4, 2^3 = 3, 2^4 = 1$ has order $4 = \\varphi(5)$, whereas $\\operatorname{ord}_5(1) = 1$ and $\\operatorname{ord}_5(4) = 2$.',
    },
  },
  '9/lem-9.7': {
    whyItWorks:
      'Because $\\mathbb{F}_p = \\mathbb{Z}/p\\mathbb{Z}$ has no zero divisors, factoring out $(X - r)$ lowers the degree by $1$ for each distinct root $r$. By contrast, composite moduli admit zero divisors such as $(x - 1)(x + 1) \\equiv 0 \\pmod{8}$, allowing more roots than the degree.',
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
      'By CRT, a modulus $n = uv$ with coprime $u, v \\ge 3$ has even totients $\\varphi(u)$ and $\\varphi(v)$. Thus $\\operatorname{lcm}(\\varphi(u), \\varphi(v)) \\le \\varphi(n)/2 < \\varphi(n)$, capping every unit’s order below $\\varphi(n)$.\n\nFor $2^k$ with $k \\ge 3$, every odd unit already satisfies $a^{2^{k-2}} \\equiv 1 \\pmod{2^k}$, leaving only $\\{1, 2, 4, p^k, 2p^k\\}$ as cyclic moduli.',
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
      title: 'Evaluate (3 / 11) via Gauss’s Lemma',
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
      'Both supplements reduce to direct parity checks: the First Supplement substitutes $a = -1$ into Euler’s Criterion, while the Second counts how many even multiples $2, 4, \\dots, p - 1$ exceed $p/2$ in Gauss’s Lemma, giving $n = \\frac{p-1}{2} - \\lfloor \\frac{p}{4} \\rfloor \\equiv \\frac{p^2-1}{8} \\pmod{2}$.',
    toyExample: {
      title: 'Evaluating (−1 / p) mod 4 and (2 / p) mod 8',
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
      'If $p \\equiv 3 \\pmod{4}$ and $p \\nmid y$, inverting $y$ modulo $p$ gives $(xy^{-1})^2 \\equiv -1 \\pmod{p}$, contradicting the First Supplement $\\left(\\frac{-1}{p}\\right) = -1$. Hence both $x$ and $y$ must be divisible by $p$.',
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
    whyItWorks:
      'CRT splits $x^2 \\equiv a \\pmod{n}$ across prime powers. For every odd prime power $p^k$, the derivative $2x \\not\\equiv 0 \\pmod{p}$ is invertible, so each of the $2$ mod-$p$ roots lifts uniquely by Hensel’s Lemma.\n\nBy contrast, $2^e$ with $e \\ge 3$ requires $a \\equiv 1 \\pmod{8}$ and allows half-period shifts $\\pm x + 2^{e-1}$, doubling the number of solutions modulo $2^e$ to $4$.',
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
    whyItWorks:
      'When $n$ has a primitive root $g$, writing $x \\equiv g^y$ and $a \\equiv g^b$ converts $x^k \\equiv a \\pmod{n}$ into the linear congruence $ky \\equiv b \\pmod{\\varphi(n)}$, which is solvable if and only if $d = \\gcd(k, \\varphi(n)) \\mid b$, equivalently $a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}$.',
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
    whyItWorks:
      'Every quadratic curve $y^2 \\equiv f(x) \\pmod{p}$ contributes $1 + \\left(\\frac{f(x)}{p}\\right)$ points for each $x \\in \\mathbb{F}_p$.\n\nRewriting $y^2 - x^2 \\equiv c$ as $uv \\equiv c$ counts $p - 1$ points directly, fixing $\\sum \\left(\\frac{x^2 + c}{p}\\right) = -1$ and yielding $p - (-1)^{(p-1)/2}$ points on the circle $x^2 + y^2 \\equiv a$.',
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
    whyItWorks:
      'Quadratic Reciprocity translates prescribed Legendre symbols $\\left(\\frac{q_i}{p}\\right) = \\varepsilon_i$ into congruences on $p$ modulo $8$ and each odd prime $q_i$.\n\nCRT merges these congruences into a single coprime arithmetic progression, and Dirichlet’s Theorem supplies infinitely many primes $p$ isolating any chosen $\\sqrt{q_1}$ as a non-square in $\\mathbb{F}_p$.',
    toyExample: {
      title: 'Verify Both Prescribed-QR Primes and Fibonacci Entry mod 11 & 13',
      setup: 'Check $\\left(\\frac{2}{p}\\right) = -1, \\left(\\frac{3}{p}\\right) = +1$ (via $p \\equiv 5 \\pmod{8}, p \\equiv 1 \\pmod{3} \\implies p \\equiv 13 \\pmod{24}$) and $p \\mid F_{p - (5/p)}$:',
      math: [
        'p = 13:\\; \\left(\\frac{2}{13}\\right) = -1,\\; \\left(\\frac{3}{13}\\right) = \\left(\\frac{13}{3}\\right) = +1',
        'p = 11 \\equiv 1 \\pmod{5} \\implies 11 \\mid F_{10} = 55; \\qquad p = 13 \\equiv 3 \\pmod{5} \\implies 13 \\mid F_{14} = 377 = 13 \\cdot 29',
      ],
      result: 'Here $p = 13 \\equiv 5 \\pmod{8}$ achieves both prescribed characters simultaneously, and the Fibonacci entry points match $(5/11) = +1$ and $(5/13) = -1$.',
    },
    quickCheck: {
      question: 'To guarantee infinitely many primes $p$ with $\\left(\\frac{2}{p}\\right) = -1$ and $\\left(\\frac{q}{p}\\right) = \\left(\\frac{p}{q}\\right)$ (no QR sign flip for any odd $q$), which congruence mod $8$ should you impose on $p$?',
      options: [
        '$p \\equiv 1 \\pmod{8}$',
        '$p \\equiv 3 \\pmod{8}$',
        '$p \\equiv 5 \\pmod{8}$',
      ],
      answerIndex: 2,
      explanation: 'We require both $p \\equiv 1 \\pmod{4}$ (so QR flips with $+1$ for all odd $q$) and $p \\equiv \\pm 3 \\pmod{8}$ (so $(2/p) = -1$). The unique residue class modulo $8$ satisfying both conditions is $p \\equiv 5 \\pmod{8}$.',
    },
  },
};
