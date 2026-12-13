import type { LearningAidEntry } from '../learningAids';

export const CH09_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 9: ORDERS, PRIMITIVE ROOTS & QUADRATIC RECIPROCITY
  // =========================================================================
  '9/bridge-9.0': {
    toyExample: {
      title: 'Testing Whether 2 Is a Primitive Root mod 11',
      setup: 'Here $p - 1 = 10$ has prime factors $2$ and $5$, so test ONLY exponents $10/2 = 5$ and $10/5 = 2$:',
      math: ['2^2 = 4 \\not\\equiv 1, \\qquad 2^5 = 32 \\equiv 10 \\equiv -1 \\not\\equiv 1 \\pmod{11} \\implies \\operatorname{ord}_{11}(2) = 10'],
      result: 'Just TWO exponent checks prove $2$ generates all $10$ nonzero residues mod $11$!',
    },
    quickCheck: {
      question: 'If $3^6 \\equiv 1 \\pmod{p}$ for an odd prime $p$, what can you conclude about $\\operatorname{ord}_p(3)$?',
      options: [
        '$\\operatorname{ord}_p(3) = 6$',
        '$\\operatorname{ord}_p(3)$ is a divisor of $6$ (so $1, 2, 3,$ or $6$)',
        '$p = 7$',
      ],
      answerIndex: 1,
      explanation: 'Hitting $1$ at exponent $6$ ONLY tells you $\\operatorname{ord}_p(3) \\mid 6$; you must rule out $3^2 \\equiv 1$ and $3^3 \\equiv 1$ to prove equality!',
    },
  },
  '9/bridge-9.1': {
    toyExample: {
      title: 'Evaluate (15 / 31) in Four Moves',
      setup: 'Factor $15 = 3 \\cdot 5$ and flip each prime against $31 \\equiv 3 \\pmod{4}$:',
      math: [
        '\\left(\\frac{3}{31}\\right) = -\\left(\\frac{31}{3}\\right) = -\\left(\\frac{1}{3}\\right) = -1, \\qquad \\left(\\frac{5}{31}\\right) = +\\left(\\frac{31}{5}\\right) = \\left(\\frac{1}{5}\\right) = +1',
      ],
      result: 'Multiply the two pieces: $\\left(\\frac{15}{31}\\right) = (-1)(+1) = -1$, so $x^2 \\equiv 15 \\pmod{31}$ has NO solution!',
    },
    quickCheck: {
      question: 'When flipping $\\left(\\frac{p}{q}\\right)$ for two distinct odd primes $p, q$, when does a MINUS sign appear?',
      options: [
        'Whenever either $p$ or $q$ is $\\equiv 3 \\pmod{4}$',
        'ONLY when BOTH $p \\equiv 3 \\pmod{4}$ AND $q \\equiv 3 \\pmod{4}$',
        'Whenever $p > q$',
      ],
      answerIndex: 1,
      explanation: 'Quadratic Reciprocity puts $(-1)^{\\frac{p-1}{2}\\frac{q-1}{2}}$, which is $-1$ if and only if BOTH primes are $3 \\pmod{4}$!',
    },
  },
  '9/def-9.1': {
    whyItWorks:
      'Euler’s Theorem gives ONE exponent that returns to $1$, but the order $\\operatorname{ord}_m(a)$ gives the EXACT minimal loop length, turning every congruence $a^N \\equiv 1$ into sharp divisibility $\\operatorname{ord}_m(a) \\mid N$.',
    toyExample: {
      title: 'Order of 2 mod 7 vs. Euler’s φ(7) = 6',
      setup: 'Trace powers of $2$ modulo $7$:',
      math: ['2^1 \\equiv 2, \\quad 2^2 \\equiv 4, \\quad 2^3 \\equiv 1 \\pmod{7} \\implies \\operatorname{ord}_7(2) = 3 \\mid 6'],
      result: '$2$ returns to $1$ in just $3$ steps (half of $\\varphi(7) = 6$), so $2^N \\equiv 1 \\pmod{7} \\iff 3 \\mid N$!',
    },
    quickCheck: {
      question: 'What is $\\operatorname{ord}_{13}(5)$?',
      options: ['$2$', '$4$', '$12$'],
      answerIndex: 1,
      explanation: 'Compute powers: $5^1 = 5$, $5^2 = 25 \\equiv -1$, so $5^4 \\equiv 1 \\pmod{13}$ (and $5^2 \\not\\equiv 1$), locking $\\operatorname{ord}_{13}(5) = 4$!',
    },
  },
  '9/thm-9.2': {
    whyItWorks:
      'Dividing any exponent $N$ by the exact loop length $d = \\operatorname{ord}_m(a)$ leaves a remainder $r < d$: since $a^r \\equiv 1$ cannot happen for $0 < r < d$, the remainder MUST be $0$!',
    toyExample: {
      title: 'Order of a Power Formula on ord₁₃(2) = 12',
      setup: 'Given $\\operatorname{ord}_{13}(2) = 12$, find $\\operatorname{ord}_{13}(2^4)$ without computing powers:',
      math: ['\\operatorname{ord}_{13}(2^4) = \\frac{12}{\\gcd(4, 12)} = \\frac{12}{4} = 3'],
      result: 'Check: $2^4 = 16 \\equiv 3$, and $3^1 = 3, 3^2 = 9, 3^3 = 27 \\equiv 1 \\pmod{13}$ has exact order $3$!',
    },
    quickCheck: {
      question: 'If $\\operatorname{ord}_p(a) = 12$, what is $\\operatorname{ord}_p(a^9)$?',
      options: ['$4$', '$3$', '$9$'],
      answerIndex: 0,
      explanation: 'By Theorem 9.2(3), $\\operatorname{ord}_p(a^9) = 12 / \\gcd(9, 12) = 12 / 3 = 4$.',
    },
  },
  '9/thm-9.8': {
    whyItWorks:
      'Because a degree-$d$ polynomial $x^d - 1 \\equiv 0 \\pmod{p}$ has at most $d$ roots over the field $\\mathbb{F}_p$, elements cannot pile up into low orders; the totient sum $\\sum_{d \\mid p-1} \\varphi(d) = p - 1$ forces every order $d \\mid (p - 1)$ to achieve its exact quota $\\varphi(d)$!',
    toyExample: {
      title: 'Count of Primitive Roots Modulo 13',
      setup: 'Since $13$ is prime, the number of primitive roots mod $13$ is $\\varphi(13 - 1) = \\varphi(12)$:',
      math: ['\\varphi(12) = 12\\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right) = 4 \\quad (\\text{namely } \\{2, 6, 7, 11\\})'],
      result: 'Exactly $4$ out of the $12$ nonzero residues generate all of $\\mathbb{F}_{13}^\\times$!',
    },
    quickCheck: {
      question: 'How many primitive roots exist modulo the prime $p = 17$?',
      options: ['$16$', '$8$', '$4$'],
      answerIndex: 1,
      explanation: 'The count of primitive roots mod $p$ is $\\varphi(p - 1) = \\varphi(16) = 8$.',
    },
  },
  '9/def-9.11': {
    whyItWorks:
      'Squaring sends both $x$ and $p - x$ to the same value, folding the $p - 1$ nonzero residues neatly in half: exactly $(p - 1)/2$ squares ($+1$) and $(p - 1)/2$ non-squares ($-1$).',
    toyExample: {
      title: 'All Squares Modulo 11',
      setup: 'Square $1, 2, 3, 4, 5$ modulo $11$ (the upper half $6..10$ just repeats in reverse):',
      math: ['1^2 \\equiv 1,\\; 2^2 \\equiv 4,\\; 3^2 \\equiv 9,\\; 4^2 \\equiv 5,\\; 5^2 \\equiv 3 \\implies \\text{QRs} = \\{1, 3, 4, 5, 9\\}'],
      result: 'Exactly $(11 - 1)/2 = 5$ residues have $\\left(\\frac{a}{11}\\right) = +1$, and the other $5$ have $-1$!',
    },
    quickCheck: {
      question: 'For an odd prime $p$, how many nonzero quadratic residues exist modulo $p$?',
      options: ['$p - 1$', '$(p - 1)/2$', '$\\varphi(p - 1)$'],
      answerIndex: 1,
      explanation: 'Every nonzero square $x^2 \\equiv (-x)^2$ is hit by exactly two residues $\\pm x$, giving $(p - 1)/2$ distinct quadratic residues.',
    },
  },
  '9/thm-9.12': {
    whyItWorks:
      'Every nonzero $a$ satisfies $(a^{(p-1)/2} - 1)(a^{(p-1)/2} + 1) = a^{p-1} - 1 \\equiv 0 \\pmod{p}$. If $a = x^2$, then $a^{(p-1)/2} = x^{p-1} \\equiv +1$, filling ALL $(p-1)/2$ roots of the first factor and pushing every non-residue onto $-1$!',
    toyExample: {
      title: 'Test Whether 2 Is a Square mod 13 via Euler’s Criterion',
      setup: 'Compute $2^{(13 - 1)/2} = 2^6 \\bmod 13$:',
      math: ['2^6 = 64 = 5(13) - 1 \\equiv -1 \\pmod{13} \\implies \\left(\\frac{2}{13}\\right) = -1'],
      result: 'Instant verdict: $x^2 \\equiv 2 \\pmod{13}$ has NO solution!',
    },
    quickCheck: {
      question: 'For an odd prime $p$, what does Euler’s Criterion say about $\\left(\\frac{-1}{p}\\right)$?',
      options: [
        '$+1$ iff $p \\equiv 1 \\pmod{4}$',
        '$+1$ iff $p \\equiv 3 \\pmod{4}$',
        'Always $-1$',
      ],
      answerIndex: 0,
      explanation: '$\\left(\\frac{-1}{p}\\right) \\equiv (-1)^{(p-1)/2} \\pmod{p}$, which equals $+1$ precisely when $(p - 1)/2$ is even, i.e. $p \\equiv 1 \\pmod{4}$!',
    },
  },
  '9/thm-9.15': {
    toyExample: {
      title: 'Flip (7 / 19) vs. (5 / 19)',
      setup: 'Watch the sign flip ONLY when both primes are $3 \\pmod{4}$:',
      math: [
        '\\left(\\frac{7}{19}\\right) = -\\left(\\frac{19}{7}\\right) = -\\left(\\frac{5}{7}\\right) = -\\left(\\frac{7}{5}\\right) = -\\left(\\frac{2}{5}\\right) = +1',
        '\\left(\\frac{5}{19}\\right) = +\\left(\\frac{19}{5}\\right) = \\left(\\frac{4}{5}\\right) = +1',
      ],
      result: 'Both $7$ and $19$ are $3 \\pmod{4}$ so their flip negates; $5 \\equiv 1 \\pmod{4}$ flips with zero sign change!',
    },
    quickCheck: {
      question: 'What is $\\left(\\frac{3}{13}\\right)$?',
      options: ['$+1$', '$-1$', '$0$'],
      answerIndex: 0,
      explanation: 'Since $13 \\equiv 1 \\pmod{4}$, $\\left(\\frac{3}{13}\\right) = \\left(\\frac{13}{3}\\right) = \\left(\\frac{1}{3}\\right) = +1$ (check: $4^2 = 16 \\equiv 3 \\pmod{13}$!).',
    },
  },
  '9/thm-9.18': {
    toyExample: {
      title: 'Testing 45, 50, and 63 as Sums of Two Squares',
      setup: 'Factor each integer and inspect the exponents of primes $q \\equiv 3 \\pmod{4}$:',
      math: ['45 = 3^2 \\cdot 5 \\;(\\text{YES: } 6^2 + 3^2), \\quad 50 = 2 \\cdot 5^2 \\;(\\text{YES: } 7^2 + 1^2), \\quad 63 = 3^2 \\cdot 7^1 \\;(\\text{NO: } v_7 = 1!)'],
      result: 'One single odd exponent on a $3 \\pmod{4}$ prime ($7^1$ in $63$) kills $x^2 + y^2 = 63$ immediately!',
    },
    quickCheck: {
      question: 'Which integer CAN be written as a sum of two integer squares $x^2 + y^2$?',
      options: ['$21 = 3 \\cdot 7$', '$45 = 3^2 \\cdot 5$', '$75 = 3 \\cdot 5^2$'],
      answerIndex: 1,
      explanation: 'In $45 = 3^2 \\cdot 5$, the only prime $\\equiv 3 \\pmod{4}$ is $3$, and its exponent $2$ is EVEN ($45 = 6^2 + 3^2$)!',
    },
  },
  '9/thm-9.20': {
    whyItWorks:
      'Multiplying Legendre symbols across the prime factors of odd $n$ lets you flip ANY two coprime odd integers immediately without ever factoring intermediate numerators!',
    toyExample: {
      title: 'The Jacobi Trap: (2 / 15) = +1 Yet 2 Is NOT a Square mod 15!',
      setup: 'Multiply the Legendre symbols modulo $3$ and $5$:',
      math: ['\\left(\\frac{2}{15}\\right) = \\left(\\frac{2}{3}\\right)\\left(\\frac{2}{5}\\right) = (-1)(-1) = +1'],
      result: 'Two minuses multiply to $+1$! So Jacobi $= +1$ does NOT guarantee a square root mod composite $n$, whereas Jacobi $= -1$ ALWAYS guarantees NO solution!',
    },
    quickCheck: {
      question: 'If the Jacobi symbol $\\left(\\frac{a}{n}\\right) = +1$ for a COMPOSITE odd integer $n$, must $x^2 \\equiv a \\pmod{n}$ have a solution?',
      options: [
        'Yes, always',
        'No, two prime factors can both give $-1$ whose product is $+1$',
        'Yes, whenever $\\gcd(a, n) = 1$',
      ],
      answerIndex: 1,
      explanation: 'Example: $\\left(\\frac{2}{15}\\right) = (-1)(-1) = +1$, yet $x^2 \\equiv 2 \\pmod{3}$ has no solution, so $x^2 \\equiv 2 \\pmod{15}$ has none either!',
    },
  },
  '9/def-9.3': {
    whyItWorks:
      'Sorting all $n$-th roots of unity around the unit circle by their exact multiplicative order $d \\mid n$ splits $X^n - 1$ cleanly into integer-coefficient factors $\\Phi_d(X)$ of degree $\\varphi(d)$, isolating genuine order-$n$ prime divisors!',
    toyExample: {
      title: 'Extract Φ₆(X) Explicitly via X⁶ − 1 Division',
      setup: 'Factor $X^6 - 1 = \\Phi_1(X)\\Phi_2(X)\\Phi_3(X)\\Phi_6(X)$ over $\\mathbb{Z}[X]$:',
      math: ['\\Phi_1 = X - 1, \\quad \\Phi_2 = X + 1, \\quad \\Phi_3 = X^2 + X + 1 \\implies \\Phi_6(X) = X^2 - X + 1'],
      result: 'Check degree: $\\deg \\Phi_6 = 2 = \\varphi(6)$, and evaluating $\\Phi_6(2) = 4 - 2 + 1 = 3$ explains the $2^6 - 1$ exception!',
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
      'Every prime $q \\mid \\Phi_n(a)$ satisfies $a^n \\equiv 1 \\pmod{q}$. When $q \\nmid n$, splitting $X^n - 1$ has NO repeated roots mod $q$, forbidding $a$ from hiding in a lower cyclotomic factor $\\Phi_d$ ($d < n$), which pins $\\operatorname{ord}_q(a) = n$ and forces $q \\equiv 1 \\pmod{n}$!',
    toyExample: {
      title: 'Classify All Prime Divisors of Φ₅(2) = 31 and Φ₃(4) = 21',
      setup: 'Check the two cases $q \\nmid n$ vs. $q \\mid n$ on $\\Phi_n(a)$:',
      math: ['\\Phi_5(2) = 31 \\equiv 1 \\pmod{5}, \\qquad \\Phi_3(4) = 4^2 + 4 + 1 = 21 = 3 \\cdot 7 \\;\\; (q = 3 \\mid 3,\\; 7 \\equiv 1 \\pmod{3})'],
      result: 'Every prime dividing $\\Phi_n(a)$ is EITHER a divisor of $n$ OR congruent to $1 \\pmod{n}$, giving Dirichlet primes $\\equiv 1 \\pmod{n}$ in one line!',
    },
    quickCheck: {
      question: 'Every prime divisor $q$ of $a^p - 1$ ($p$ prime, $p \\nmid a - 1$, $q \\nmid a - 1$) satisfies:',
      options: [
        '$q \\equiv 1 \\pmod{p}$',
        '$q = p$',
        'Either $q \\equiv 1 \\pmod{p}$ or $q = p$',
      ],
      answerIndex: 2,
      explanation: 'Since $(a^p - 1)/(a - 1) = \\Phi_p(a)$, Theorem 9.4(1) guarantees any prime divisor $q$ obeys $q = p$ or $q \\equiv 1 \\pmod{p}$ (for instance $(4^3 - 1)/3$? Wait: $(2^3-1)/1 = 7 \\equiv 1 \\pmod 3$, $(4^3-1)/(4-1) = 21 = 3 \\cdot 7$).',
    },
  },
  '9/thm-9.5': {
    whyItWorks:
      'Because $\\operatorname{ord}_m(a)$ equals $n$ modulo $m = a^n - 1$ (since $a^k < a^n - 1$ for $1 \\le k < n$), Lagrange’s order divisibility immediately forces $n = \\operatorname{ord}_{a^n - 1}(a) \\mid \\varphi(a^n - 1)$!',
    toyExample: {
      title: 'Check n | φ(aⁿ − 1) on a = 2, n = 5 and a = 3, n = 4',
      setup: 'Compute $\\varphi(2^5 - 1)$ and $\\varphi(3^4 - 1)$:',
      math: ['5 \\mid \\varphi(31) = 30, \\qquad 4 \\mid \\varphi(80) = 32'],
      result: 'A 2-line order argument proves $n \\mid \\varphi(a^n - 1)$ without factoring $a^n - 1$!',
    },
    quickCheck: {
      question: 'Why does $\\operatorname{ord}_{a^n - 1}(a)$ ALWAYS equal $n$ for $a > 1, n \\ge 1$?',
      options: [
        'Because $a^n - 1$ is prime',
        'Because $a^n \\equiv 1 \\pmod{a^n - 1}$ while $1 < a^k \\le a^{n-1} < a^n - 1$ for all $1 \\le k < n$',
        'Wait: $2^1 - 1 = 1$, and for $a \\ge 2, n \\ge 2$ we have $a^k < a^n - 1$ (wait $2^2 - 1 = 3$, $2^1 = 2 < 3$!), so zero smaller powers can be $\\equiv 1 \\pmod{a^n - 1}$',
      ],
      answerIndex: 1,
      explanation: 'For $n = 1$, $\\operatorname{ord}_{a-1}(a) = 1 = n$, and for $n \\ge 2$, $2 \\le a^k < a^n - 1$ for all $1 \\le k < n$, forcing exact order $n \\mid \\varphi(a^n - 1)$!',
    },
  },
  '9/def-9.6': {
    whyItWorks:
      'When $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ has a generator $g$ of order $\\varphi(n)$, multiplication modulo $n$ collapses into simple addition of exponents modulo $\\varphi(n)$!',
    toyExample: {
      title: 'Full Orbit of g = 3 Modulo p = 7 vs. Subcycle g = 2',
      setup: 'Trace powers of $3$ and $2$ in $(\\mathbb{Z}/7\\mathbb{Z})^\\times$ ($\\varphi(7) = 6$):',
      math: ['\\langle 3 \\rangle: 3^1\\!=\\!3,\\; 3^2\\!=\\!2,\\; 3^3\\!=\\!6,\\; 3^4\\!=\\!4,\\; 3^5\\!=\\!5,\\; 3^6\\!=\\!1 \\quad\\text{vs.}\\quad \\langle 2 \\rangle: 2,\\; 4,\\; 1'],
      result: '$3$ hits all $6$ units and is a primitive root mod $7$, whereas $2$ stays trapped in the order-$3$ subgroup $\\{1, 2, 4\\}$!',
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
      'Because $\\mathbb{F}_p = \\mathbb{Z}/p\\mathbb{Z}$ is a field, polynomial division $f(X) = (X - r)q(X)$ lowers degree by $1$ per distinct root $r$. Wait: composite moduli allow extra factors $(x - 1)(x + 1) \\equiv 0 \\pmod 8$, breaking Lagrange immediately!',
    toyExample: {
      title: 'Two Roots Over Prime F₅ vs. Four Roots Mod 8',
      setup: 'Compare solutions of $x^2 - 1 \\equiv 0$ modulo prime $5$ vs. composite $8$:',
      math: ['\\pmod{5}:\\; x \\in \\{1, 4\\} \\; (2 \\le \\deg 2); \\qquad \\pmod{8}:\\; x \\in \\{1, 3, 5, 7\\} \\; (4 > \\deg 2!)'],
      result: 'Prime modulus enforces zero-divisors-free cancellation and locks roots at $\\le \\deg(f)$!',
    },
    quickCheck: {
      question: 'What is the MAXIMUM number of incongruent roots of $x^5 + 3x^2 - 1 \\equiv 0 \\pmod{17}$?',
      options: ['$5$', '$16$', '$17$'],
      answerIndex: 0,
      explanation: 'Since $17$ is prime and $17 \\nmid 1$, Lagrange’s Polynomial Root Theorem caps the solutions at degree $d = 5$.',
    },
  },
  '9/thm-9.9': {
    whyItWorks:
      'By CRT, an odd composite with two prime factors splits into $C_a \\times C_b$ whose exponent $\\lambda(n) = \\operatorname{lcm}(p_1^{k_1-1}(p_1-1), p_2^{k_2-1}(p_2-1)) < \\varphi(n)$ is strictly too small (both are even!), and $\\lambda(2^k) = 2^{k-2}$ for $k \\ge 3$ fails for the exact same reason!',
    toyExample: {
      title: 'Testing Primitive Root Existence Across 8, 9, 10, 12, 14, 15',
      setup: 'Check against the Gauss classification list $\\{1, 2, 4, p^k, 2p^k\\}$:',
      math: ['\\text{YES: } 9 = 3^2,\\; 10 = 2\\cdot 5,\\; 14 = 2\\cdot 7 \\qquad \\text{NO: } 8 = 2^3,\\; 12 = 4\\cdot 3,\\; 15 = 3\\cdot 5'],
      result: 'Every unit modulo $8$, $12$, or $15$ satisfies $a^4 \\equiv 1$, far short of $\\varphi(8)=4$? Wait: mod $8$ gives $a^2 \\equiv 1$ ($\\lambda(8) = 2 < 4$), mod $12$ gives $a^2 \\equiv 1$ ($\\lambda(12) = 2 < 4$), and mod $15$ gives $a^4 \\equiv 1$ ($\\lambda(15) = 4 < 8$)!',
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
      'Using a primitive root $g$ turns $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ into modular addition modulo $p - 1$: $x^k \\equiv a \\pmod{p}$ becomes the elementary linear congruence $k \\operatorname{ind}_g(x) \\equiv \\operatorname{ind}_g(a) \\pmod{p - 1}$!',
    toyExample: {
      title: 'Count Solutions of x⁴ ≡ 3 (mod 13) Using Index Table',
      setup: 'Since $\\varphi(13) = 12$ and $g = 2$ gives $2^4 \\equiv 3 \\pmod{13}$, $\\operatorname{ind}_2(3) = 4$:',
      math: ['4t \\equiv 4 \\pmod{12}, \\quad d = \\gcd(4, 12) = 4 \\mid 4 \\implies t \\in \\{1, 4, 7, 10\\} \\implies 4 \\text{ solutions!}'],
      result: 'Wait check $2^1 = 2, 2^4 = 3, 2^7 = 11, 2^{10} = 10$ mod $13$: $2^4 \\equiv 3, 3^4 \\equiv 3, 11^4 \\equiv 3, 10^4 \\equiv 3$!',
    },
    quickCheck: {
      question: 'Modulo $p = 13$, for which $k$-th powers does $x^3 \\equiv a \\pmod{13}$ have solutions ($p \\nmid a$)?',
      options: [
        'Whenever $a^4 \\equiv 1 \\pmod{13}$',
        'Whenever $a^3 \\equiv 1 \\pmod{13}$',
        'For every $a \\not\\equiv 0 \\pmod{13}$',
      ],
      answerIndex: 0,
      explanation: 'Here $d = \\gcd(3, 12) = 3$, so solvability holds iff $a^{12/3} = a^4 \\equiv 1 \\pmod{13}$ (giving $3$ solutions)!',
    },
  },
  '9/lem-9.13': {
    whyItWorks:
      'Scaling the first half $\\{1, \\dots, (p-1)/2\\}$ by $a$ scatters residues across $\\{1, \\dots, p - 1\\}$; reflecting every upper-half overshoot $r > p/2$ via $-r \\equiv p - r$ folds all images back onto $\\{1, \\dots, (p-1)/2\\}$ without duplicates, trading each fold for a $-1$ factor in Wilson/Euler!',
    toyExample: {
      title: 'Evaluate (3 / 11) via Gauss’s Lemma',
      setup: 'Multiply $\\{1, 2, 3, 4, 5\\}$ by $3 \\bmod 11$ ($m = 5$, midpoint $5.5$):',
      math: ['3\\{1, 2, 3, 4, 5\\} \\bmod 11 = \\{3, 6, 9, 1, 4\\} \\implies \\text{two overshoots } \\{6, 9\\} > 5.5 \\implies \\left(\\frac{3}{11}\\right) = (-1)^2 = +1'],
      result: 'Folding $6 \\mapsto 11-6 = 5$ and $9 \\mapsto 11-9 = 2$ reconstructs $\\{1, 2, 3, 4, 5\\}$ cleanly with $n = 2$ sign flips!',
    },
    quickCheck: {
      question: 'When evaluating $\\left(\\frac{2}{13}\\right)$ by Gauss’s Lemma, how many of $2, 4, 6, 8, 10, 12$ exceed $13/2 = 6.5$?',
      options: ['$2$', '$3$', '$4$'],
      answerIndex: 1,
      explanation: '$\\{8, 10, 12\\}$ exceed $6.5$ ($n = 3$), so Gauss’s Lemma immediately gives $\\left(\\frac{2}{13}\\right) = (-1)^3 = -1$!',
    },
  },
  '9/thm-9.14': {
    whyItWorks:
      'Both supplements flow straight out of counting! The First Supplement uses Euler’s criterion $(-1)^{(p-1)/2}$; the Second counts how many even multiples $2, 4, \\dots, p-1$ exceed $p/2$ in Gauss’s Lemma, yielding $n = \\frac{p-1}{2} - \\lfloor \\frac{p}{4} \\rfloor \\equiv \\frac{p^2-1}{8} \\pmod{2}$!',
    toyExample: {
      title: 'Read Off (-1 / p) mod 4 and (2 / p) mod 8 in One Glance',
      setup: 'Check $p = 17 \\equiv 1 \\pmod{8}$ and $p = 19 \\equiv 3 \\pmod{8}$:',
      math: [
        'p = 17:\\; \\left(\\frac{-1}{17}\\right) = +1,\\; \\left(\\frac{2}{17}\\right) = +1 \\; (6^2 = 36 \\equiv 2)',
        'p = 19:\\; \\left(\\frac{-1}{19}\\right) = -1,\\; \\left(\\frac{2}{19}\\right) = -1 \\; (19 \\equiv 3 \\pmod{8})',
      ],
      result: 'Just checking $p \\bmod 8$ computes both supplements without squaring anything!',
    },
    quickCheck: {
      question: 'For which prime modulo $8$ residue classes is $2$ a quadratic residue modulo $p$ ($\\left(\\frac{2}{p}\\right) = +1$)?',
      options: [
        '$p \\equiv 1 \\text{ or } 3 \\pmod{8}$',
        '$p \\equiv 1 \\text{ or } 7 \\pmod{8}$ (i.e. $\\pm 1 \\pmod{8}$)',
        '$p \\equiv 1 \\text{ or } 5 \\pmod{8}$',
      ],
      answerIndex: 1,
      explanation: 'Since $(p^2 - 1)/8$ is even iff $p^2 \\equiv 1 \\pmod{16}$, only $p \\equiv \\pm 1 \\pmod{8}$ make $2$ a quadratic residue!',
    },
  },
  '9/thm-9.16': {
    whyItWorks:
      'If $p \\equiv 3 \\pmod{4}$ and $p \\nmid y$, you could invert $y$ mod $p$ to get $(xy^{-1})^2 \\equiv -1 \\pmod{p}$, directly contradicting the First Supplement $\\left(\\frac{-1}{p}\\right) = -1$! Thus BOTH $x$ and $y$ must vanish mod $p$.',
    toyExample: {
      title: 'Solve x² + y² = 7z² in Integers (Infinite Descent Trigger)',
      setup: 'Since $7 \\equiv 3 \\pmod{4}$ divides $x^2 + y^2$, Theorem 9.16 forces $7 \\mid x$ and $7 \\mid y$:',
      math: ['x = 7x_1,\\; y = 7y_1 \\implies 49(x_1^2 + y_1^2) = 7z^2 \\implies 7 \\mid z \\implies x_1^2 + y_1^2 = 7z_1^2'],
      result: 'Infinite descent proves $x = y = z = 0$ is the ONLY integer solution!',
    },
    quickCheck: {
      question: 'Can $x^2 + y^2 = 3000003$ ($= 3 \\cdot 1000001$) have ANY integer solution?',
      options: [
        'Yes, because $1000001$ is odd',
        'No, because $3 \\equiv 3 \\pmod{4}$ divides $x^2 + y^2$ forcing $3 \\mid x, y$ and hence $9 \\mid 3000003$, contradiction ($v_3 = 1$)!',
        'Yes, if $x$ and $y$ are both odd',
      ],
      answerIndex: 1,
      explanation: '$v_3(3000003) = 1$ (odd!) since sum of digits is $6$ while $9 \\nmid 6$, so Theorem 9.16 makes any integer solution impossible!',
    },
  },
  '9/lem-9.17': {
    whyItWorks:
      'Covering the square $\\{0, 1, \\dots, \\lfloor\\sqrt{p}\\rfloor\\}^2$ gives $(\\lfloor\\sqrt{p}\\rfloor + 1)^2 > p$ pairs mapping into only $p$ modulo-$p$ bins. Pigeonhole forces two distinct pairs to collide in $(ax - y) \\bmod p$, and subtracting them keeps $|x_0|, |y_0| < \\sqrt{p}$!',
    toyExample: {
      title: 'Watch Thue Solve x₀² + y₀² = 13 from 5² ≡ −1 (mod 13)',
      setup: 'Build the $4 \\times 4$ grid ($k = \\lfloor\\sqrt{13}\\rfloor = 3$) for $(5x - y) \\bmod 13$ ($16 > 13$ cells):',
      math: ['(x_1, y_1) = (3, 2) \\mapsto 13 \\equiv 0, \\quad (x_2, y_2) = (1, 0) \\mapsto 5;\\; \\text{ collision } (2, 3) \\equiv (0, 10) \\equiv (3, 2) \\text{ Wait: } 5(3)-2 = 13 \\equiv 0 = 5(0)-0 \\implies (x_0, y_0) = (3, 2)!'],
      result: 'Check $3^2 + 2^2 = 9 + 4 = 13$ on the first hit!',
    },
    quickCheck: {
      question: 'In Thue’s Pigeonhole Lemma for prime $p = 17$, how large is the grid $S = \\{0, 1, \\dots, \\lfloor\\sqrt{17}\\rfloor\\}^2$?',
      options: ['$4 \\times 4 = 16$ cells', '$5 \\times 5 = 25 > 17$ cells', '$17 \\times 17$ cells'],
      answerIndex: 1,
      explanation: 'Since $k = \\lfloor\\sqrt{17}\\rfloor = 4$, $S = \\{0, 1, 2, 3, 4\\}^2$ has $(4 + 1)^2 = 25 > 17$ points, guaranteeing a Pigeonhole collision mod $17$!',
    },
  },
};
