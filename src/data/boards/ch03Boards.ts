import type { ContentId } from '../contentIdentity';
import type { ConceptBoardSpec } from './types';

/**
 * Interactive whiteboard concept boards for all 12 non-LIVE theory items in Chapter 3.
 * Each board uses a tailored visual decomposition, an independent non-circular example
 * (distinct from `src/data/aids/ch03.ts`), a 2-column chalkboard proof (`lines` + `whyMove`),
 * and chronologically ordered post-proof reflections.
 */
export const CH03_CONCEPT_BOARDS: Partial<Record<ContentId, ConceptBoardSpec>> = {
  '3/thm-3.1': {
    intuition: {
      kind: 'basic',
      text: 'Dividing a positive integer $N$ repeatedly by $b \\ge 2$ peels off its units digit as a unique remainder in $\\{0, \\dots, b - 1\\}$ and shrinks the quotient until it stops. Because every lower digit sum stays strictly below the next power $b^k$, no two distinct digit strings can ever evaluate to the same integer.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for any base $b > 1$ and any positive integer $N$',
      rows: [
        {
          badge: 'Existence',
          title: 'Polynomial Form',
          parts: [
            { type: 'pill', math: 'N \\in \\mathbb{Z}_{>0},\\; b > 1', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'N = \\sum_{i=0}^{k} a_i b^i', tone: 'green' },
          ],
        },
        {
          badge: 'Bounds',
          title: 'Valid Digits',
          parts: [
            { type: 'pill', math: '0 \\le a_i \\le b - 1 \\; (0 \\le i \\le k)', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'a_k \\neq 0 \\; (k \\ge 0)', tone: 'violet' },
          ],
        },
        {
          badge: 'Uniqueness',
          title: 'Two Valid Forms',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\sum_{i=0}^{k} a_i b^i = \\sum_{i=0}^{m} c_i b^i \\; (0 \\le c_i < b,\\; c_m \\neq 0)', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'm = k \\;\\text{ and }\\; a_i = c_i \\; (0 \\le i \\le k)', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Peeling off the base-$5$ digits of $N = 137$ by repeated Euclidean division',
      caption: 'Each division by $5$ extracts the next digit from right to left and shrinks the quotient strictly.',
      arrowLabel: '$\\div 5$',
      nodes: [
        { math: 'q_0 = 137', sublabel: 'start $N$', tone: 'blue' },
        { math: 'q_1 = 27', sublabel: 'rem $a_0 = 2$', tone: 'gold' },
        { math: 'q_2 = 5', sublabel: 'rem $a_1 = 2$', tone: 'gold' },
        { math: 'q_3 = 1', sublabel: 'rem $a_2 = 0$', tone: 'violet' },
        { math: 'q_4 = 0', sublabel: 'top $a_3 = 1$', tone: 'green' },
      ],
      footer: 'Reading the remainders from the last step back to the first gives $137 = 1\\cdot 5^3 + 0\\cdot 5^2 + 2\\cdot 5 + 2 = (1022)_5$, and checking $125 + 10 + 2 = 137$ verifies the telescoping reconstruction.',
    },
    example: {
      heading: 'Check the length bracket and uniqueness on:',
      setupMath: 'N = 137 \\text{ in base } b = 5',
      branches: [
        {
          pillMath: '5^3 = 125 \\le 137 < 625 = 5^4',
          pillTone: 'blue',
          label: 'locks the top exponent at $k = 3$ ($4$ digits)',
        },
        {
          pillMath: '137 = 1\\cdot 5^3 + 0\\cdot 5^2 + 2\\cdot 5 + 2',
          pillTone: 'gold',
          label: 'each digit lies in $\\{0, 1, 2, 3, 4\\}$ with $a_3 = 1 \\neq 0$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '137 = (1022)_5 \\text{ uniquely}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Convert $N = 89$ into base $b = 4$ by repeated division by $4$. Enter the resulting $4$-digit base-$4$ string:',
        inputPrefix: 'base-$4$ digits $=$',
        placeholder: 'digits',
        acceptedAnswers: ['1121'],
        correctFeedback: 'Correct: $89 = 4(22) + 1$, $22 = 4(5) + 2$, $5 = 4(1) + 1$, $1 = 4(0) + 1$, so reading bottom-to-top gives $(1121)_4 = 64 + 16 + 8 + 1 = 89$.',
        wrongFeedback: 'Divide $89$ repeatedly by $4$ ($89 \\to 22 \\to 5 \\to 1 \\to 0$) and read the remainders from last to first.',
        revealAnswer: 'Answer: $1121$, since $89 = 1\\cdot 64 + 1\\cdot 16 + 2\\cdot 4 + 1 = (1121)_4$.',
      },
    },
    proof: {
      eyebrow: 'Division Algorithm + Well-Ordering',
      title: 'Proof of Existence and Uniqueness in Base $b$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Existence via strictly decreasing quotients',
          whyMove: 'Apply the Division Algorithm (Thm 1.3) iteratively to pull out one base-$b$ remainder at a time until the quotient drops below $b$.',
          lines: [
            {
              math: 'q_0 := N; \\qquad q_i = q_{i+1} b + a_i \\quad (0 \\le a_i < b \\text{ while } q_i \\ge b)',
              reason: 'Theorem 1.3 supplies a unique quotient $q_{i+1}$ and remainder $a_i \\in \\{0, \\dots, b - 1\\}$ at each step.',
            },
            {
              math: 'q_i \\ge b \\ge 2 \\implies 1 \\le q_{i+1} = \\frac{q_i - a_i}{b} \\le \\frac{q_i}{2} < q_i',
              reason: 'Each positive quotient drops strictly, so Well-Ordering (Def 1.1) forces a first index $k \\ge 0$ with $1 \\le q_k < b$.',
              highlight: true,
            },
            {
              math: 'a_k := q_k \\in \\{1, \\dots, b - 1\\} \\implies \\sum_{i=0}^{k} a_i b^i = \\sum_{i=0}^{k-1} (q_i - q_{i+1} b) b^i + q_k b^k = q_0 = N',
              reason: 'Substituting $a_i = q_i - q_{i+1} b$ makes all intermediate terms $q_1 b, \\dots, q_k b^k$ telescope and cancel in pairs (with empty sum $0$ if $k = 0$, i.e., $N < b$).',
            },
          ],
        },
        {
          heading: '2. Uniqueness of the length $k$ via the geometric bound',
          whyMove: 'Trap $N$ between consecutive powers of $b$ by replacing every digit with its maximum legal value $b - 1$.',
          lines: [
            {
              math: 'N = \\sum_{i=0}^{k} a_i b^i \\ge a_k b^k \\ge b^k',
              reason: 'Since $a_k \\ge 1$ and every $a_i \\ge 0$, the leading term alone puts $N \\ge b^k$.',
            },
            {
              math: 'N \\le \\sum_{i=0}^{k} (b - 1) b^i = (b - 1)\\frac{b^{k+1} - 1}{b - 1} = b^{k+1} - 1 < b^{k+1}',
              reason: 'Even if every digit equals $b - 1$, the geometric sum stays strictly below $b^{k+1}$.',
              highlight: true,
            },
            {
              math: 'b^k \\le N < b^{k+1} \\;\\land\\; b^m \\le N < b^{m+1} \\implies m = k',
              reason: 'If $m > k$, then $m \\ge k + 1$ forces $N \\ge b^m \\ge b^{k+1} > N$, a contradiction; symmetrically $k > m$ is impossible.',
            },
          ],
        },
        {
          heading: '3. Uniqueness of every digit at the lowest mismatch',
          whyMove: 'Cancel matching lower digits and divide by $b^r$ so the first differing digit pair must be divisible by $b$ while staying strictly narrower than $b$.',
          lines: [
            {
              math: '\\sum_{i=0}^{k} a_i b^i = \\sum_{i=0}^{k} c_i b^i, \\qquad r := \\min\\{i : a_i \\neq c_i\\}',
              reason: 'Assume two valid representations differ and pick the smallest differing index $r$ (Def 1.1).',
            },
            {
              math: '(a_r - c_r) b^r = \\sum_{i=r+1}^{k} (c_i - a_i) b^i \\implies a_r - c_r = b \\sum_{i=r+1}^{k} (c_i - a_i) b^{i - r - 1}',
              reason: 'Canceling matching terms $i < r$ and dividing both sides by $b^r > 0$ proves $b \\mid (a_r - c_r)$ (empty sum $0$ if $r = k$).',
            },
            {
              math: '0 \\le a_r, c_r \\le b - 1 \\implies 0 < |a_r - c_r| \\le b - 1 < b \\quad (\\bot \\text{ to } b \\mid (a_r - c_r))',
              reason: 'By Thm 1.5(f), a nonzero multiple of $b$ has magnitude at least $b$; hence no mismatch index $r$ exists.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm31-top-down',
        label: 'Alternative uniqueness direction:',
        prompt: 'Could Step 3 have chosen the largest differing index $r$ instead of the smallest one?',
        answer: 'Yes. If $a_r > c_r$ at the largest differing index $r$, then $b^r \\le (a_r - c_r) b^r = \\sum_{i=0}^{r-1}(c_i - a_i) b^i \\le \\sum_{i=0}^{r-1}(b - 1)b^i = b^r - 1$, giving the contradiction $b^r \\le b^r - 1$ (with empty sum $0$ if $r = 0$). Both top-down and bottom-up uniqueness proofs rely on the same digit bound $0 \\le a_i, c_i \\le b - 1$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does Theorem 3.1 fail if we relax the digit upper bound from $a_i \\le b - 1$ to $a_i \\le b$?',
      answer: 'Allowing $a_i = b$ immediately creates carries with two valid spellings: for instance, $b = 1\\cdot b + 0 = 0\\cdot b + b$, so uniqueness collapses at every multiple of $b$.',
    },
  },

  '3/def-3.2': {
    intuition: {
      kind: 'basic',
      text: 'Once Theorem 3.1 guarantees unique coefficients $a_k, \\dots, a_0$, writing them side by side as $(a_k \\dots a_0)_b$ turns a long sum of powers into one compact address. The leading-digit rule $a_k \\neq 0$ fixes the digit count, while changing the base simply changes the grouping size.',
    },
    statementFlow: {
      label: 'Definition:',
      subtitle: 'for integer base $b > 1$ and positive integer $N$ (with $0 = (0)_b$)',
      rows: [
        {
          badge: 'Place Value',
          title: 'Compact String',
          highlight: true,
          parts: [
            { type: 'pill', math: 'N = (a_k a_{k-1} \\dots a_1 a_0)_b', tone: 'blue' },
            { type: 'connector', text: 'means', tone: 'accent' },
            { type: 'pill', math: '\\sum_{i=0}^{k} a_i b^i \\quad (a_i \\in \\{0, \\dots, b - 1\\},\\; a_k \\neq 0)', tone: 'green' },
          ],
        },
        {
          badge: 'Decimal',
          title: 'Overbar Rule',
          parts: [
            { type: 'pill', math: 'b = 10:\\; \\overline{a_k \\dots a_0}', tone: 'gold' },
            { type: 'connector', text: 'distinguishes digits from product $a_k \\cdots a_0$', tone: 'accent' },
          ],
        },
        {
          badge: 'Zero & $b > 10$',
          title: 'Conventions',
          parts: [
            { type: 'pill', math: '0 = (0)_b', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'A = 10,\\; B = 11,\\; \\dots', tone: 'blue' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'Four standard bases and what each digit slot represents',
      cards: [
        {
          math: 'b = 2 \\text{ (Binary): } 25 = (11001)_2',
          label: 'Digits $\\{0, 1\\}$ write every positive integer uniquely as a sum of distinct powers of $2$ ($16 + 8 + 1$).',
          tone: 'blue',
        },
        {
          math: 'b = 3 \\text{ (Ternary): } 25 = (221)_3',
          label: 'Digits $\\{0, 1, 2\\}$ use weights $1, 3, 9, 27, \\dots$ ($2\\cdot 9 + 2\\cdot 3 + 1 = 25$).',
          tone: 'green',
        },
        {
          math: 'b = 8 \\text{ (Octal): } 250 = (372)_8',
          label: 'Digits $0$ to $7$ group $3$ binary bits at a time ($3\\cdot 64 + 7\\cdot 8 + 2 = 250$).',
          tone: 'gold',
        },
        {
          math: 'b = 16 \\text{ (Hex): } 44 = (2C)_{16}',
          label: 'Letters $A$ through $F$ represent values $10$ through $15$ ($2\\cdot 16 + 12 = 44$).',
          tone: 'violet',
        },
      ],
    },
    example: {
      heading: 'Convert a decimal integer to base $6$ and check back:',
      setupMath: 'N = 415 \\quad (b = 6)',
      branches: [
        {
          pillMath: '415 = 6(69)+1,\\; 69 = 6(11)+3,\\; 11 = 6(1)+5,\\; 1 = 6(0)+1',
          pillTone: 'blue',
          label: 'remainders read bottom-to-top give $1, 5, 3, 1$',
        },
        {
          pillMath: '1\\cdot 216 + 5\\cdot 36 + 3\\cdot 6 + 1 = 216 + 180 + 18 + 1',
          pillTone: 'gold',
          label: 'polynomial evaluation recovers $415$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '415 = (1531)_6',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'In hexadecimal ($b = 16$, where $A = 10$ and $B = 11$), what decimal integer does $(3B)_{16}$ equal?',
        inputPrefix: '$(3B)_{16} =$',
        acceptedAnswers: ['59'],
        correctFeedback: 'Correct: $(3B)_{16} = 3 \\cdot 16 + 11 = 48 + 11 = 59$.',
        wrongFeedback: 'Evaluate $3 \\cdot 16^1 + B \\cdot 16^0$ with $B = 11$.',
        revealAnswer: 'Answer: $59$, since $(3B)_{16} = 3 \\cdot 16 + 11 = 59$.',
      },
    },
    proof: {
      eyebrow: 'Counting & Conversion Rules',
      title: 'How Place-Value Constraints Count $k$-Digit Strings',
      tone: 'green',
      steps: [
        {
          heading: '1. Exact count of $k$-digit positive integers in base $b$ ($k \\ge 1$)',
          whyMove: 'Treat the leading slot separately from the remaining $k - 1$ slots because $a_{k-1} = 0$ is disallowed.',
          lines: [
            {
              math: 'N = (a_{k-1} a_{k-2} \\dots a_0)_b \\iff a_{k-1} \\in \\{1, \\dots, b - 1\\},\\; a_i \\in \\{0, \\dots, b - 1\\} \\; (i < k - 1)',
              reason: 'Theorem 3.1 establishes a bijection between valid $k$-digit strings and integers in $[b^{k-1}, b^k - 1]$.',
            },
            {
              math: '\\#\\{k\\text{-digit base-}b\\text{ integers}\\} = (b - 1) \\cdot b^{k-1} = b^k - b^{k-1}',
              reason: 'There are $b - 1$ choices for $a_{k-1}$ and $b$ independent choices for each of the other $k - 1$ positions.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Why binary represents every positive integer as a unique sum of distinct powers of $2$',
          lines: [
            {
              math: 'b = 2 \\implies a_i \\in \\{0, 1\\} \\implies N = \\sum_{i :\\, a_i = 1} 2^i',
              reason: 'Each digit $a_i$ acts as an on-off indicator for whether $2^i$ is included in the sum.',
            },
            {
              math: '\\text{Uniqueness in Thm 3.1} \\implies \\text{unique nonempty finite subset } I \\subset \\mathbb{Z}_{\\ge 0} \\text{ with } N = \\sum_{i \\in I} 2^i',
              reason: 'Two different subsets $I \\neq J$ correspond to different binary digit vectors and therefore different integers.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def32-count',
        label: 'Leading-digit check:',
        prompt: 'How many $3$-digit positive integers exist in base $5$, and what are the smallest and largest among them?',
        answer: 'There are $(5 - 1)\\cdot 5^2 = 100$ such integers, running from $(100)_5 = 25$ up to $(444)_5 = 124$ (and indeed $124 - 25 + 1 = 100$).',
      },
    ],
    thinkPrompt: {
      question: 'Think: why must we write an overbar in $\\overline{a_1 a_0}$ when $a_1$ and $a_0$ are decimal digits, rather than writing $a_1 a_0$?',
      answer: 'In standard algebra, $a_1 a_0$ means the product $a_1 \\cdot a_0$, whereas $\\overline{a_1 a_0}$ denotes the place-value integer $10a_1 + a_0$. For $a_1 = 3, a_0 = 4$, we have $a_1 a_0 = 12$ while $\\overline{a_1 a_0} = 34$.',
    },
  },

  '3/thm-3.3': {
    intuition: {
      kind: 'basic',
      text: 'Having $D = D_b(N)$ digits in base $b$ means sitting inside the half-open interval $[b^{D-1}, b^D)$. Taking $\\log_b$ turns powers into exponents and translates that bracket into $D - 1 \\le \\log_b N < D$, which identifies $D - 1$ as $\\lfloor \\log_b N \\rfloor$ and pins $D_b(a^n)/n$ within $1/n$ of $\\log_b a$.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for integer base $b > 1$, positive integer $N$, and $a \\ge 2$ in (b)',
      rows: [
        {
          badge: '(a)',
          title: 'Exact Digit Count',
          highlight: true,
          parts: [
            { type: 'pill', math: 'D_b(N) = \\lfloor \\log_b N \\rfloor + 1', tone: 'green' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'b^{D_b(N)-1} \\le N < b^{D_b(N)}', tone: 'blue' },
          ],
        },
        {
          badge: '(b)',
          title: 'Asymptotic Rate',
          parts: [
            { type: 'pill', math: '\\lim_{n \\to \\infty} \\dfrac{D_b(a^n)}{n} = \\log_b a', tone: 'gold' },
            { type: 'connector', text: 'via', tone: 'accent' },
            { type: 'pill', math: '\\log_b a < \\dfrac{D_b(a^n)}{n} \\le \\log_b a + \\dfrac{1}{n}', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Watching $D_{10}(2^n)/n$ squeeze onto $\\log_{10} 2 \\approx 0.30103$',
      caption: 'The floor rounding error is at most $1$ digit, so dividing by $n$ shrinks it to at most $1/n$.',
      headers: ['Power $2^n$', '$n \\log_{10} 2$', 'Exact $D_{10}(2^n)$', 'Ratio $D_{10}(2^n)/n$'],
      rows: [
        { cells: ['$2^{10} = 1024$', '$3.0103$', '$4$', '$0.40000$'] },
        { cells: ['$2^{20} = 1{,}048{,}576$', '$6.0206$', '$7$', '$0.35000$'] },
        { cells: ['$2^{100}$', '$30.1030$', '$31$', '$0.31000$'] },
        { cells: ['$2^{1000}$', '$301.0300$', '$302$', '$0.30200$'], highlight: true },
      ],
      footer: 'Notice that $D_{10}(2^n)/n$ stays strictly above $\\log_{10} 2$ while converging steadily downward as $1/n \\to 0$.',
    },
    example: {
      heading: 'Compare digit counts of one number across two bases:',
      setupMath: 'N = 5^6 = 15625',
      branches: [
        {
          pillMath: '10^4 = 10000 \\le 15625 < 100000 = 10^5',
          pillTone: 'blue',
          label: 'gives $D_{10}(5^6) = \\lfloor \\log_{10} 15625 \\rfloor + 1 = 4 + 1 = 5$',
        },
        {
          pillMath: '4^6 = 4096 \\le 15625 < 16384 = 4^7',
          pillTone: 'gold',
          label: 'gives $D_4(5^6) = \\lfloor 6 \\log_4 5 \\rfloor + 1 = 6 + 1 = 7$',
        },
      ],
      conclusion: {
        connector: 'match',
        pillMath: 'D_{10}(5^6) = 5,\\quad D_4(5^6) = 7',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Using $\\log_{10} 2 \\approx 0.30103$, how many decimal digits does $2^{50}$ have?',
        inputPrefix: '$D_{10}(2^{50}) =$',
        acceptedAnswers: ['16'],
        correctFeedback: 'Correct: $50 \\log_{10} 2 \\approx 15.0515$, so $D_{10}(2^{50}) = \\lfloor 15.0515 \\rfloor + 1 = 16$ (indeed $2^{50} \\approx 1.126 \\times 10^{15}$ has $16$ digits).',
        wrongFeedback: 'Compute $\\lfloor 50 \\cdot 0.30103 \\rfloor + 1$. Remember to add $1$ after taking the floor.',
        revealAnswer: 'Answer: $16$, since $D_{10}(2^{50}) = \\lfloor 50 \\log_{10} 2 \\rfloor + 1 = \\lfloor 15.0515 \\rfloor + 1 = 16$.',
      },
    },
    proof: {
      eyebrow: 'Logarithmic Monotonicity + Squeeze Theorem',
      title: 'Proof of the Exact Digit Count and Asymptotic Limit',
      tone: 'gold',
      steps: [
        {
          heading: '1. Part (a): translate the base-$b$ power bracket using $\\log_b$',
          whyMove: 'Theorem 3.1 already brackets every $D$-digit number between $b^{D-1}$ and $b^D$; taking $\\log_b$ isolates $D - 1$ directly.',
          lines: [
            {
              math: 'D := D_b(N) \\iff b^{D-1} \\le N < b^D',
              reason: 'A $D$-digit base-$b$ integer has leading digit at least $1$ and maximal value $b^D - 1$ (Thm 3.1).',
            },
            {
              math: 'b > 1 \\implies \\log_b \\text{ is strictly increasing} \\implies D - 1 \\le \\log_b N < D',
              reason: 'Applying $\\log_b$ preserves both the weak left inequality and the strict right inequality.',
            },
            {
              math: 'D - 1 \\in \\mathbb{Z},\\; D - 1 \\le \\log_b N < D \\iff D - 1 = \\lfloor \\log_b N \\rfloor \\implies D_b(N) = \\lfloor \\log_b N \\rfloor + 1',
              reason: 'This half-open interval is the defining characterization of the floor function.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Part (b): trap $D_b(a^n)$ within width $1$ and squeeze',
          whyMove: 'Replace the nonlinear floor $\\lfloor n \\log_b a \\rfloor$ by the universal unit-width floor bounds.',
          lines: [
            {
              math: 'D_b(a^n) = \\lfloor \\log_b(a^n) \\rfloor + 1 = \\lfloor n \\log_b a \\rfloor + 1',
              reason: 'Apply part (a) to $N = a^n$ and pull down the exponent $n$ via $\\log_b(a^n) = n \\log_b a$.',
            },
            {
              math: 'n \\log_b a - 1 < \\lfloor n \\log_b a \\rfloor \\le n \\log_b a \\implies n \\log_b a < D_b(a^n) \\le n \\log_b a + 1',
              reason: 'Add $1$ across all three sides of the standard floor inequality.',
            },
            {
              math: '\\log_b a < \\frac{D_b(a^n)}{n} \\le \\log_b a + \\frac{1}{n} \\xrightarrow{n \\to \\infty} \\lim_{n \\to \\infty} \\frac{D_b(a^n)}{n} = \\log_b a',
              reason: 'Dividing by $n > 0$ sends $1/n \\to 0$, so the Squeeze Theorem locks the limit to $\\log_b a$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm33-ratio',
        label: 'Comparing two bases at once:',
        prompt: 'What is $\\lim_{n \\to \\infty} \\frac{D_{10}(a^n)}{D_2(a^n)}$ for any fixed integer $a \\ge 2$?',
        answer: 'Dividing numerator and denominator by $n$ gives $\\frac{\\log_{10} a}{\\log_2 a} = \\log_{10} 2 \\approx 0.30103$, independent of $a$: decimal uses about $0.301$ times as many digits as binary.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does $\\lceil \\log_b N \\rceil$ fail as a digit-count formula even though it matches $D_b(N)$ for almost all integers $N$?',
      answer: 'At every exact power $N = b^k$ ($k \\ge 0$), $\\log_b(b^k) = k$ is already an integer, so $\\lceil \\log_b(b^k) \\rceil = k$, undercounting the actual $k + 1$ digits of $(1\\underbrace{0\\dots 0}_k)_b$ by $1$.',
    },
  },

  '3/def-3.4': {
    intuition: {
      kind: 'basic',
      text: 'Extending place value past the radix point to negative powers $b^{-1}, b^{-2}, \\dots$ lets us represent any positive real number $x$ as an integer part plus a convergent fractional tail in $[0, 1]$. Tails split into three behaviors: terminating (ending in $0$s), eventually periodic (repeating after a preperiod $t$), or non-periodic.',
    },
    statementFlow: {
      label: 'Definition:',
      subtitle: 'for integer base $b > 1$ and real $x > 0$',
      rows: [
        {
          badge: 'Radix Series',
          title: 'Integer + Tail',
          highlight: true,
          parts: [
            { type: 'pill', math: 'x = \\sum_{i=0}^{k} a_i b^i + \\sum_{j=1}^{\\infty} a_{-j} b^{-j}', tone: 'blue' },
            { type: 'connector', text: 'written', tone: 'accent' },
            { type: 'pill', math: '(a_k \\dots a_0 . a_{-1} a_{-2} \\dots)_b', tone: 'green' },
          ],
        },
        {
          badge: 'Terminating',
          title: 'Zero Tail',
          parts: [
            { type: 'pill', math: '\\exists\\, t \\ge 0:\\; a_{-j} = 0 \\; (\\forall j > t)', tone: 'gold' },
            { type: 'connector', text: 'finite fractional string', tone: 'accent' },
          ],
        },
        {
          badge: 'Periodic',
          title: 'Periodic Tail',
          parts: [
            { type: 'pill', math: 't \\ge 0,\\; L \\ge 1', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'a_{-(j+L)} = a_{-j} \\; (\\forall j > t)', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'How the same rational number changes tail behavior across bases',
      caption: 'Whether a fraction terminates or repeats depends on both the fraction and the chosen base $b$.',
      headers: ['Fraction $x$', 'Base $b$', 'Radix expansion', 'Tail classification'],
      rows: [
        { cells: ['$\\frac{7}{16}$', '$b = 2$', '$(0.0111)_2$', 'Terminating ($4$ binary places)'] },
        { cells: ['$\\frac{5}{12}$', '$b = 12$', '$(0.5)_{12}$', 'Terminating ($1$ base-$12$ place)'], highlight: true },
        { cells: ['$\\frac{5}{12}$', '$b = 10$', '$(0.41\\overline{6})_{10}$', 'Eventually periodic: preperiod $t = 2$, period $L = 1$'] },
        { cells: ['$\\frac{2}{5}$', '$b = 2$', '$(0.\\overline{0110})_2$', 'Purely periodic: preperiod $t = 0$, period $L = 4$'] },
      ],
      footer: 'Observe $\\frac{5}{12}$: repeating in base $10$ with preperiod $2$, yet terminating in a single digit in base $12$.',
    },
    example: {
      heading: 'Evaluate a finite base-$5$ radix fraction:',
      setupMath: 'x = (0.23)_5',
      branches: [
        {
          pillMath: 'a_{-1} = 2,\\; a_{-2} = 3,\\; a_{-j} = 0 \\; (j \\ge 3)',
          pillTone: 'blue',
          label: 'terminating expansion with $2$ fractional places',
        },
        {
          pillMath: 'x = 2\\cdot 5^{-1} + 3\\cdot 5^{-2} = \\frac{10}{25} + \\frac{3}{25}',
          pillTone: 'gold',
          label: 'combining over the common denominator $5^2 = 25$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '(0.23)_5 = \\frac{13}{25}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Write $(0.34)_5 = \\frac{u}{25}$ as an ordinary fraction over $25$. What is the numerator $u$?',
        inputPrefix: '$u =$',
        acceptedAnswers: ['19'],
        correctFeedback: 'Correct: $(0.34)_5 = \\frac{3}{5} + \\frac{4}{25} = \\frac{15 + 4}{25} = \\frac{19}{25}$.',
        wrongFeedback: 'Compute $3 \\cdot 5^{-1} + 4 \\cdot 5^{-2}$ over the denominator $25$.',
        revealAnswer: 'Answer: $u = 19$, because $\\frac{3}{5} + \\frac{4}{25} = \\frac{19}{25}$.',
      },
    },
    proof: {
      eyebrow: 'Geometric Series Verification',
      title: 'Why Every Radix Tail Converges Inside $[0, 1]$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Bounding any digit sequence by the maximal geometric tail',
          whyMove: 'Compare an arbitrary sequence of legal digits $0 \\le a_{-j} \\le b - 1$ against the all-$(b - 1)$ geometric series.',
          lines: [
            {
              math: '0 \\le a_{-j} b^{-j} \\le (b - 1) b^{-j} \\qquad (\\forall\\, j \\ge 1)',
              reason: 'Every fractional digit satisfies $0 \\le a_{-j} \\le b - 1$ and $b^{-j} > 0$.',
            },
            {
              math: '\\sum_{j=1}^{k} (b - 1) b^{-j} = (b - 1) \\cdot \\frac{b^{-1}(1 - b^{-k})}{1 - b^{-1}} = 1 - b^{-k} \\xrightarrow{k \\to \\infty} 1',
              reason: 'The finite geometric sum telescopes cleanly, and $b^{-k} \\to 0$ since $b \\ge 2$.',
              highlight: true,
            },
            {
              math: '0 \\le \\sum_{j=1}^{\\infty} a_{-j} b^{-j} \\le \\sum_{j=1}^{\\infty} (b - 1) b^{-j} = 1',
              reason: 'Monotone bounded partial sums guarantee absolute convergence to a limit in $[0, 1]$.',
            },
          ],
        },
        {
          heading: '2. Reading preperiod $t$ and period $L$ on a repeating tail',
          lines: [
            {
              math: '(0.41\\overline{6})_{10}:\\; a_{-1} = 4,\\; a_{-2} = 1,\\; a_{-j} = 6 \\; (j \\ge 3) \\implies t = 2,\\; L = 1',
              reason: 'The relation $a_{-(j+1)} = a_{-j}$ fails at $j = 2$ ($6 \\neq 1$) and holds for all $j > 2$.',
            },
            {
              math: '(0.\\overline{0110})_2 = \\frac{0\\cdot 8 + 1\\cdot 4 + 1\\cdot 2 + 0}{2^4 - 1} = \\frac{6}{15} = \\frac{2}{5} \\qquad (t = 0,\\; L = 4)',
              reason: 'A purely periodic block of $L$ digits sums via $\\sum_{j=1}^{\\infty} b^{-jL} = 1/(b^L - 1)$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def34-term-per',
        label: 'Inclusion check:',
        prompt: 'Is every terminating radix expansion also eventually periodic under Definition 3.4?',
        answer: 'Yes. If $a_{-j} = 0$ for all $j > t$, then $a_{-(j+1)} = a_{-j} = 0$ for all $j > t$, so it satisfies the eventually periodic condition with preperiod $t$ and period $L = 1$ (repeating the digit $0$).',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did our upper bound give $[0, 1]$ (including the endpoint $1$) rather than the half-open interval $[0, 1)$?',
      answer: 'When every fractional digit takes its maximum value $a_{-j} = b - 1$, the tail series $(0.\\overline{b - 1})_b$ converges to $1$ itself. That exact endpoint saturation creates the dual expansion $(1.000\\dots)_b = (0.\\overline{b - 1})_b$ analyzed in the next theorem.',
    },
  },

  '3/thm-3.5': {
    intuition: {
      kind: 'key-tip',
      text: 'Base-$b$ long division of a reduced fraction $p/q$ tracks remainders $b^j p \\bmod q$. Prime factors of $q$ shared with $b$ (the $b$-smooth part $q_0$) clear out in $t$ steps to form the preperiod; once they vanish, the coprime part $q_1$ loops cleanly with period $\\operatorname{ord}_{q_1}(b)$.',
    },
    statementFlow: {
      label: 'Three-Part Structure:',
      subtitle: 'for integer base $b > 1$ and real $x > 0$ (when $x \\in \\mathbb{Q} \\setminus \\mathbb{Z}$, write $\\{x\\} = p/q$ reduced, $q = q_0 q_1$ with $q_0$ $b$-smooth)',
      rows: [
        {
          badge: '(a)',
          title: 'Greedy Existence',
          parts: [
            { type: 'pill', math: 'r_0 = \\{x\\},\\; a_{-j} = \\lfloor b r_{j-1} \\rfloor', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'r_j = \\{b r_{j-1}\\} \\in [0, 1)', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Uniqueness vs. $b$-adic Dual',
          parts: [
            { type: 'pill', math: '\\text{Two expansions (unique otherwise)}', tone: 'red' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'x = m / b^k \\; (m \\in \\mathbb{Z}_{>0},\\; k \\in \\mathbb{Z}_{\\ge 0})', tone: 'gold' },
          ],
        },
        {
          badge: '(c)',
          title: 'Rational Preperiod & Period',
          highlight: true,
          parts: [
            { type: 'pill', math: 'q = q_0 q_1 \\; (\\gcd(q_1, b) = 1)', tone: 'blue' },
            { type: 'connector', text: 'gives', tone: 'accent' },
            { type: 'pill', math: 't = \\min\\{k \\ge 0 : q_0 \\mid b^k\\}', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'q_1 = 1 \\text{ (term.)} \\;\\lor\\; L = \\operatorname{ord}_{q_1}(b)', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Predicting termination, preperiod $t$, and period $L$ from $q = q_0 q_1$',
      caption: 'Factor the reduced denominator $q$ into primes dividing $b$ ($q_0$) and primes coprime to $b$ ($q_1$).',
      headers: ['Reduced $p/q$ & base $b$', 'Split $q = q_0 \\cdot q_1$', 'Predicted $(t, L)$', 'Actual expansion'],
      rows: [
        { cells: ['$\\frac{3}{16}$ in base $10$', '$q_0 = 2^4 = 16,\\; q_1 = 1$', 'Terminates at $t = 4$ ($16 \\mid 10^4$)', '$0.1875$ (dual $0.1874\\overline{9}$)'] },
        { cells: ['$\\frac{5}{18}$ in base $10$', '$q_0 = 2,\\; q_1 = 9$', '$t = 1,\\; L = \\operatorname{ord}_9(10) = 1$', '$0.2\\overline{7}$'] },
        { cells: ['$\\frac{11}{28}$ in base $10$', '$q_0 = 2^2 = 4,\\; q_1 = 7$', '$t = 2,\\; L = \\operatorname{ord}_7(10) = 6$', '$0.39\\overline{285714}$'], highlight: true },
        { cells: ['$\\frac{1}{15}$ in base $2$', '$q_0 = 1,\\; q_1 = 15$', '$t = 0,\\; L = \\operatorname{ord}_{15}(2) = 4$', '$(0.\\overline{0001})_2$'] },
      ],
      footer: 'Notice that $q_0$ controls only the preperiod $t$ while $q_1$ controls only the period $L$, and the numerator $p$ never changes $(t, L)$ once $\\gcd(p, q) = 1$.',
    },
    example: {
      heading: 'Predict the full decimal structure of:',
      setupMath: '\\frac{11}{28} \\text{ in base } b = 10 \\qquad (\\gcd(11, 28) = 1)',
      branches: [
        {
          pillMath: '28 = 2^2 \\cdot 7 \\implies q_0 = 4,\\; q_1 = 7',
          pillTone: 'blue',
          label: '$4 \\nmid 10$ while $4 \\mid 100$ locks the preperiod at $t = 2$',
        },
        {
          pillMath: '10^1\\equiv 3,\\; 10^2\\equiv 2,\\; 10^3\\equiv 6,\\; 10^6\\equiv 1 \\pmod{7}',
          pillTone: 'gold',
          label: 'least positive exponent with $7 \\mid (10^L - 1)$ is $L = 6$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\frac{11}{28} = 0.39\\overline{285714} \\; (t = 2,\\; L = 6)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For the reduced fraction $\\frac{5}{44}$ in base $10$ ($44 = 2^2 \\cdot 11$), what is its minimal period length $L$?',
        inputPrefix: '$L =$',
        acceptedAnswers: ['2'],
        correctFeedback: 'Correct: $q_0 = 4$ gives preperiod $t = 2$, and $q_1 = 11$ has $10^1 \\equiv -1$ and $10^2 \\equiv 1 \\pmod{11}$, so $L = \\operatorname{ord}_{11}(10) = 2$ (matching $5/44 = 0.11\\overline{36}$).',
        wrongFeedback: 'Split $44 = q_0 q_1$ with $q_0 = 4$ and $q_1 = 11$, then find the smallest $L \\ge 1$ such that $11 \\mid (10^L - 1)$.',
        revealAnswer: 'Answer: $L = 2$, because $q_1 = 11$ satisfies $11 \\nmid 9$ and $11 \\mid 99 = 10^2 - 1$, matching $5/44 = 0.11\\overline{36}$.',
      },
    },
    proof: {
      eyebrow: 'Greedy Remainders + Pigeonhole + Coprime Splitting',
      title: 'Proof of Existence, Dual Ambiguity, and Exact Period Lengths',
      tone: 'violet',
      steps: [
        {
          heading: '1. Part (a): greedy digit extraction converges and avoids $(b - 1)$-tails',
          whyMove: 'Unroll $r_{j-1} = (a_{-j} + r_j)/b$ inductively so the truncation error equals $r_j b^{-j} < b^{-j} \\to 0$.',
          lines: [
            {
              math: 'r_0 = \\{x\\} \\in [0, 1); \\qquad a_{-j} = \\lfloor b r_{j-1} \\rfloor \\in \\{0, \\dots, b - 1\\},\\; r_j = b r_{j-1} - a_{-j} \\in [0, 1)',
              reason: 'Because $0 \\le b r_{j-1} < b$, its integer part is a legal base-$b$ digit and its remainder stays in $[0, 1)$.',
            },
            {
              math: '0 \\le r_0 - \\left(\\frac{a_{-1}}{b} + \\frac{a_{-2}}{b^2} + \\dots + \\frac{a_{-j}}{b^j}\\right) = \\frac{r_j}{b^j} < b^{-j} \\xrightarrow{j \\to \\infty} 0',
              reason: 'Iterating $r_{j-1} = (a_{-j} + r_j)/b$ shows the series converges to $\\{x\\}$ (and never ends in all $(b - 1)$s, else $r_t = 1$, contradicting $r_t < 1$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Part (b): non-uniqueness forces tail saturation at a $b$-adic rational',
          whyMove: 'Pad the shorter integer part with leading zeros, compare two distinct expansions $(a_j)$ and $(c_j)$ at their largest differing position $s$ (with $a_s > c_s$ by symmetry), divide by $b^s$, and squeeze the difference against the maximal tail sum $1$.',
          lines: [
            {
              math: 's := \\max\\{j : a_j \\neq c_j\\}, \\quad a_s > c_s \\implies 1 \\le a_s - c_s = \\sum_{j=1}^{\\infty} (c_{s-j} - a_{s-j}) b^{-j} \\le \\sum_{j=1}^{\\infty} (b - 1)b^{-j} = 1',
              reason: 'Both inequalities must collapse to equality at every single term $j \\ge 1$.',
              highlight: true,
            },
            {
              math: 'a_s - c_s = 1,\\; c_{s-j} = b - 1,\\; a_{s-j} = 0 \\; (\\forall j \\ge 1) \\implies x = \\frac{m}{b^{\\max(0, -s)}}',
              reason: 'Any two distinct expansions must be one terminating and one $(b - 1)$-tail, allowing at most two; every $m/b^k$ admits both via $\\sum_{j=1}^{\\infty}(b - 1)b^{-j} = 1$.',
            },
          ],
        },
        {
          heading: '3. Part (c): periodicity $\\iff$ rationality, termination, and existence of $L = \\operatorname{ord}_{q_1}(b)$',
          whyMove: 'Convert periodic tails to rationals via geometric series, and in the converse track $p_j = q r_j \\equiv b^j p \\pmod q$ using Pigeonhole.',
          lines: [
            {
              math: '\\text{Eventually periodic} \\implies x = I + \\frac{m_1}{b^t} + \\frac{m_2}{b^t(b^L - 1)} \\in \\mathbb{Q}',
              reason: 'With integer part $I = \\sum_{i=0}^k a_i b^i$, preperiod block $m_1 = \\sum_{j=1}^t a_{-j} b^{t-j}$, and repeating $L$-digit block $m_2 = \\sum_{j=1}^L a_{-(t+j)} b^{L-j}$, summing the geometric tail over $1/(b^L - 1)$ writes $x \\in \\mathbb{Q}$ (even when $I = x - 1$ with a $(b - 1)$-tail).',
            },
            {
              math: '\\{x\\} = \\frac{p}{q} \\; (\\gcd(p, q) = 1),\\; q = q_0 q_1 \\; (\\gcd(q_1, b) = 1),\\; p_j := q r_j \\equiv b^j p \\pmod{q}',
              reason: 'If $\\{x\\} = 0$, $r_j = 0$ terminates immediately; otherwise $\\gcd(p, q) = 1$ gives $r_j = 0 \\iff q \\mid b^j p \\iff q_0 q_1 \\mid b^j$, which holds for some $j$ iff $q_1 = 1$.',
            },
            {
              math: 'q_1 > 1 \\xrightarrow{\\text{Pigeonhole on } 1, b, \\dots, b^{q_1}} q_1 \\mid b^{j_1}(b^{j_2 - j_1} - 1) \\xrightarrow{\\text{Thm 1.8(d)}} q_1 \\mid (b^{j_2 - j_1} - 1)',
              reason: 'Two powers $0 \\le j_1 < j_2 \\le q_1$ match modulo $q_1$; since $\\gcd(q_1, b^{j_1}) = 1$, Euclid’s Lemma cancels $b^{j_1}$, so a least positive $L = \\operatorname{ord}_{q_1}(b)$ exists.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Proving $t$ and $L$ are simultaneously minimal for $q_1 > 1$',
          whyMove: 'Translate digit periodicity into remainder equality $r_{j+L_0} = r_j$ and split the divisibility cleanly across the coprime factors $q_0$ and $q_1$.',
          lines: [
            {
              math: 'a_{-(j+L_0)} = a_{-j} \\; (\\forall j > t_0) \\iff r_{j+L_0} = r_j \\; (\\forall j \\ge t_0) \\iff q_0 q_1 \\mid b^j(b^{L_0} - 1)p',
              reason: 'Equal remainders produce identical greedy digits, and identical tails yield equal remainders $r_j = (0.a_{-(j+1)} a_{-(j+2)}\\dots)_b$.',
            },
            {
              math: '\\gcd(p, q_0 q_1) = \\gcd(q_0, q_1) = \\gcd(q_0, b^{L_0} - 1) = \\gcd(q_1, b^j) = 1',
              reason: 'Every prime dividing $q_0$ divides $b$, so it cannot divide $b^{L_0} - 1$; likewise $q_1$ shares no prime with $b^j$.',
            },
            {
              math: 'q_0 q_1 \\mid b^j(b^{L_0} - 1)p \\xrightarrow{\\text{Thm 1.8(c)–(d)}} \\bigl(q_0 \\mid b^j \\;\\land\\; q_1 \\mid (b^{L_0} - 1)\\bigr) \\iff \\bigl(j \\ge t \\;\\land\\; L \\mid L_0\\bigr)',
              reason: 'Here $q_1 \\mid (b^{L_0} - 1) \\implies q_1 \\mid \\gcd(b^{L_0} - 1, b^L - 1) = b^{\\gcd(L_0, L)} - 1$ (Lem 1.17), so minimality of $L$ forces $L \\mid L_0$, proving $t$ and $L$ minimal.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm35-reduced',
        label: 'Why lowest terms is essential:',
        prompt: 'What goes wrong if you apply Theorem 3.5(c) to $\\frac{7}{28}$ without reducing to lowest terms first?',
        answer: 'On unreduced $q = 28 = 4 \\cdot 7$, the formula predicts $q_1 = 7$ and period $L = 6$. After canceling $\\gcd(7, 28) = 7$, the reduced fraction is $\\frac{1}{4}$ with $q_0 = 4, q_1 = 1$, which terminates as $0.25$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why can the preperiod $t$ of $\\frac{p}{q}$ in base $10$ be computed directly from $v_2(q)$ and $v_5(q)$ as $t = \\max(v_2(q), v_5(q))$?',
      answer: 'In base $10 = 2^1 \\cdot 5^1$, the $10$-smooth part is $q_0 = 2^{v_2(q)} 5^{v_5(q)}$, and $q_0 \\mid 10^t = 2^t 5^t$ holds if and only if $t \\ge v_2(q)$ and $t \\ge v_5(q)$ (by Thm 2.13(2)), so the smallest such $t$ is $\\max(v_2(q), v_5(q))$.',
    },
  },

  '3/thm-3.7': {
    intuition: {
      kind: 'key-tip',
      text: 'A base-$b$ integer $N = (a_k \\dots a_0)_b$ is literally the value $P(b)$ of its digit polynomial $P(x) = \\sum a_i x^i$. Replacing $b$ by any congruent value $v \\equiv b \\pmod d$ preserves the remainder modulo $d$, so $v = 1$, $v = -1$, and $b^r \\equiv 0$ generate every classical divisibility rule in every base at once.',
    },
    statementFlow: {
      label: 'Universal Rules:',
      subtitle: 'for any $P(x) = \\sum_{i=0}^{k} a_i x^i \\in \\mathbb{Z}[x]$ in (a), specialized to $N = (a_k \\dots a_0)_b = P(b)$ in (b)–(d)',
      rows: [
        {
          badge: '(a)',
          title: 'Polynomial Law',
          highlight: true,
          parts: [
            { type: 'pill', math: 'u \\equiv v \\pmod{d}', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'P(u) \\equiv P(v) \\pmod{d}', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Divisors of $b - 1$',
          parts: [
            { type: 'pill', math: 'd \\mid (b - 1)', tone: 'gold' },
            { type: 'connector', text: 'gives', tone: 'accent' },
            { type: 'pill', math: 'N \\equiv \\sum_{i=0}^{k} a_i \\pmod{d}', tone: 'green' },
          ],
        },
        {
          badge: '(c)',
          title: 'Divisors of $b + 1$',
          parts: [
            { type: 'pill', math: 'd \\mid (b + 1)', tone: 'violet' },
            { type: 'connector', text: 'gives', tone: 'accent' },
            { type: 'pill', math: 'N \\equiv \\sum_{i=0}^{k} (-1)^i a_i \\pmod{d}', tone: 'green' },
          ],
        },
        {
          badge: '(d)',
          title: 'Divisors of $b^r$',
          parts: [
            { type: 'pill', math: 'd \\mid b^r', tone: 'blue' },
            { type: 'connector', text: 'gives', tone: 'accent' },
            { type: 'pill', math: 'N \\equiv \\sum_{i=0}^{\\min(k, r-1)} a_i b^i \\pmod{d}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Testing all three rules on $N = (29A)_{12} = 406$ in base $b = 12$ ($A = 10$)',
      caption: 'One polynomial $P(x) = 2x^2 + 9x + 10$ evaluated at $x = 12$ handles three different moduli.',
      headers: ['Rule & modulus', 'Base reduction', 'Shortcut evaluation', 'Exact check on $406$'],
      rows: [
        { cells: ['Part (b): $d = 11 \\mid (12 - 1)$', '$12 \\equiv 1 \\pmod{11}$', '$P(1) = 2 + 9 + 10 = 21 \\equiv 10 \\pmod{11}$', '$406 = 11(36) + 10$'] },
        { cells: ['Part (c): $d = 13 \\mid (12 + 1)$', '$12 \\equiv -1 \\pmod{13}$', '$P(-1) = 10 - 9 + 2 = 3 \\pmod{13}$', '$406 = 13(31) + 3$'], highlight: true },
        { cells: ['Part (d): $d = 9 \\mid 12^2 = 144$', '$12^2 \\equiv 0 \\pmod{9}$', 'Last $2$ digits $(9A)_{12} = 118 \\equiv 1 \\pmod{9}$', '$406 = 9(45) + 1$'] },
      ],
      footer: 'Notice in Part (c) that $a_0 = 10$ carries $+1$, $a_1 = 9$ carries $-1$, and $a_2 = 2$ carries $+1$.',
    },
    example: {
      heading: 'Apply parts (b) and (c) in base $9$ to:',
      setupMath: 'N = (3475)_9 = 2579',
      branches: [
        {
          pillMath: '8 = 9 - 1 \\implies N \\equiv 3 + 4 + 7 + 5 = 19 \\equiv 3 \\pmod{8}',
          pillTone: 'blue',
          label: 'checks out: $2579 = 8(322) + 3$',
        },
        {
          pillMath: '10 = 9 + 1 \\implies N \\equiv 5 - 7 + 4 - 3 = -1 \\equiv 9 \\pmod{10}',
          pillTone: 'gold',
          label: 'gives the decimal units digit $9$ of $2579$ without converting',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: 'N \\equiv 3 \\pmod{8},\\quad N \\equiv 9 \\pmod{10}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Use Theorem 3.7(b) to find the remainder when the base-$7$ integer $(4263)_7$ is divided by $6$:',
        inputPrefix: 'remainder $=$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Correct: since $7 \\equiv 1 \\pmod{6}$, $(4263)_7 \\equiv 4 + 2 + 6 + 3 = 15 \\equiv 3 \\pmod{6}$ (indeed $(4263)_7 = 1515 = 6 \\cdot 252 + 3$).',
        wrongFeedback: 'Since $6 = 7 - 1$, sum the base-$7$ digits $4 + 2 + 6 + 3$ and reduce modulo $6$.',
        revealAnswer: 'Answer: $3$, because $7 \\equiv 1 \\pmod{6}$ implies $(4263)_7 \\equiv 4 + 2 + 6 + 3 = 15 \\equiv 3 \\pmod{6}$.',
      },
    },
    proof: {
      eyebrow: 'Power-Difference Factorization (Thm 2.15)',
      title: 'Proof of the Polynomial Reduction Law and Base-$b$ Rules',
      tone: 'blue',
      steps: [
        {
          heading: '1. Part (a): prove $d \\mid (u - v) \\implies d \\mid (P(u) - P(v))$',
          whyMove: 'Factor $u - v$ out of each monomial difference $u^i - v^i$ using Theorem 2.15(2), then combine linearly.',
          lines: [
            {
              math: 'P(u) - P(v) = \\sum_{i=0}^{k} a_i (u^i - v^i) = \\sum_{i=1}^{k} a_i (u^i - v^i)',
              reason: 'The constant terms $a_0 - a_0 = 0$ cancel cleanly.',
            },
            {
              math: 'i \\ge 1 \\implies u^i - v^i = (u - v)(u^{i-1} + u^{i-2}v + \\dots + v^{i-1}) \\xrightarrow{d \\mid (u - v)} d \\mid (u^i - v^i)',
              reason: 'By Thm 2.15(2) and transitivity (Thm 1.5(d)), $d$ divides every monomial difference $u^i - v^i$.',
              highlight: true,
            },
            {
              math: 'a_i \\in \\mathbb{Z} \\xrightarrow{\\text{Thm 1.5(g)}} d \\mid \\sum_{i=1}^{k} a_i (u^i - v^i) = P(u) - P(v)',
              reason: 'Any integer linear combination of multiples of $d$ is divisible by $d$.',
            },
          ],
        },
        {
          heading: '2. Parts (b) and (c): specialize to $P(x) = \\sum_{i=0}^k a_i x^i$ at $v = 1$ and $v = -1$',
          lines: [
            {
              math: 'd \\mid (b - 1) \\implies N = P(b) \\equiv P(1) = \\sum_{i=0}^{k} a_i \\pmod{d}',
              reason: 'Apply part (a) with $u = b$ and $v = 1$.',
            },
            {
              math: 'd \\mid (b + 1) = b - (-1) \\implies N = P(b) \\equiv P(-1) = \\sum_{i=0}^{k} (-1)^i a_i \\pmod{d}',
              reason: 'Apply part (a) with $u = b$ and $v = -1$ (units digit $a_0$ gets $(-1)^0 = +1$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Part (d): drop all place values at index $i \\ge r$ when $d \\mid b^r$',
          lines: [
            {
              math: 'N = \\sum_{i=0}^{\\min(k, r-1)} a_i b^i + b^r \\sum_{i=r}^{k} a_i b^{i-r}',
              reason: 'Split the base-$b$ expansion into its trailing $r$ digits and a multiple of $b^r$ (empty sum if $k < r$).',
            },
            {
              math: 'd \\mid b^r \\implies d \\mid \\left(N - \\sum_{i=0}^{\\min(k, r-1)} a_i b^i\\right) \\implies N \\equiv \\sum_{i=0}^{\\min(k, r-1)} a_i b^i \\pmod{d}',
              reason: 'Every term with $i \\ge r$ is a multiple of $b^r$, hence divisible by $d$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm37-nonint',
        label: 'Check the coefficient hypothesis:',
        prompt: 'Does Theorem 3.7(a) still hold if $P(x)$ has rational (non-integer) coefficients, such as $P(x) = \\frac{1}{2}x(x + 1)$?',
        answer: 'Not blindly modulo every $d$: for $P(x) = \\frac{1}{2}x(x + 1)$ and $d = 2$, we have $0 \\equiv 2 \\pmod{2}$, yet $P(0) = 0$ while $P(2) = 3 \\equiv 1 \\pmod{2}$. Denominators sharing factors with $d$ break part (a).',
      },
    ],
    thinkPrompt: {
      question: 'Think: why can Theorem 3.7 produce a $3$-digit block test in base $10$ without proving any new theorem?',
      answer: 'Grouping decimal digits in threes rewrites $N$ in base $B = 10^3 = 1000$. Applying Theorem 3.7(b) to $B - 1 = 999 = 27 \\cdot 37$ and Theorem 3.7(c) to $B + 1 = 1001 = 7 \\cdot 11 \\cdot 13$ immediately gives the $3$-digit block rules.',
    },
  },

  '3/def-3.10': {
    intuition: {
      kind: 'basic',
      text: 'A string of $n$ ones in base $b$ looks awkward to factor as digits, yet it is just the finite geometric sum $1 + b + \\dots + b^{n-1} = (b^n - 1)/(b - 1)$. Replacing $n$ digits with one fraction turns repdigit arithmetic into ordinary exponential algebra.',
    },
    statementFlow: {
      label: 'Definition:',
      subtitle: 'for integer base $b \\ge 2$ and length $n \\in \\mathbb{Z}_{>0}$',
      rows: [
        {
          badge: 'Base $b$',
          title: 'Generalized Repunit',
          highlight: true,
          parts: [
            { type: 'pill', math: 'R_n^{(b)} := (\\underbrace{11\\dots 1}_{n})_b', tone: 'blue' },
            { type: 'connector', text: '$=$', tone: 'accent' },
            { type: 'pill', math: '\\sum_{j=0}^{n-1} b^j = \\dfrac{b^n - 1}{b - 1}', tone: 'green' },
          ],
        },
        {
          badge: 'Base $10$',
          title: 'Decimal Repunit',
          parts: [
            { type: 'pill', math: 'R_n = \\dfrac{10^n - 1}{9}', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'R_1 = 1,\\; R_2 = 11,\\; R_3 = 111,\\; \\dots', tone: 'violet' },
          ],
        },
        {
          badge: 'Base $2$',
          title: 'Mersenne Numbers',
          parts: [
            { type: 'pill', math: 'R_n^{(2)} = 2^n - 1 = M_n', tone: 'blue' },
            { type: 'connector', text: 'since $b - 1 = 1$', tone: 'accent' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'Four views of base-$b$ repunits',
      cards: [
        {
          math: 'R_4^{(3)} = (1111)_3 = \\frac{3^4 - 1}{2} = 40',
          label: 'Factors by blocks as $R_2^{(3)} R_2^{(9)} = (11)_3(101)_3 = 4 \\cdot 10 = 40$.',
          tone: 'blue',
        },
        {
          math: 'R_3^{(5)} = (111)_5 = \\frac{5^3 - 1}{4} = 31',
          label: 'Prime index $n = 3$ can yield a prime repunit in base $5$ (though $R_3^{(10)} = 111 = 3 \\cdot 37$ is composite).',
          tone: 'green',
        },
        {
          math: 'R_6^{(b)} = R_2^{(b)} R_3^{(b^2)} = R_3^{(b)} R_2^{(b^3)}',
          label: 'Splitting $6$ ones as $3$ pairs or $2$ triples gives two distinct algebraic factorizations.',
          tone: 'gold',
        },
        {
          math: 'R_{m+n}^{(b)} = b^n R_m^{(b)} + R_n^{(b)}',
          label: 'Concatenating $m$ ones followed by $n$ ones shifts the first block left by $b^n$.',
          tone: 'violet',
        },
      ],
    },
    example: {
      heading: 'Compare two block factorizations of the base-$3$ repunit:',
      setupMath: 'R_6^{(3)} = (111111)_3 = \\frac{3^6 - 1}{2} = 364',
      branches: [
        {
          pillMath: '3\\text{ blocks of } 2:\\; (11)_3 (10101)_3 = 4 \\cdot 91 = 364',
          pillTone: 'blue',
          label: '$R_2^{(3)} = 4$ and $R_3^{(9)} = 1 + 9 + 81 = 91$',
        },
        {
          pillMath: '2\\text{ blocks of } 3:\\; (111)_3 (1001)_3 = 13 \\cdot 28 = 364',
          pillTone: 'gold',
          label: '$R_3^{(3)} = 13$ and $R_2^{(27)} = 1 + 27 = 28$',
        },
      ],
      conclusion: {
        connector: 'match',
        pillMath: '364 = 4 \\cdot 91 = 13 \\cdot 28',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute the decimal value of the base-$4$ repunit $R_4^{(4)} = (1111)_4 = \\frac{4^4 - 1}{4 - 1}$:',
        inputPrefix: '$R_4^{(4)} =$',
        acceptedAnswers: ['85'],
        correctFeedback: 'Correct: $R_4^{(4)} = \\frac{256 - 1}{3} = \\frac{255}{3} = 85$ (which also equals $64 + 16 + 4 + 1 = 85$).',
        wrongFeedback: 'Evaluate $\\frac{4^4 - 1}{3} = \\frac{255}{3}$, or sum $4^3 + 4^2 + 4 + 1$.',
        revealAnswer: 'Answer: $85$, since $R_4^{(4)} = (4^4 - 1)/(4 - 1) = 255/3 = 85 = 5 \\cdot 17$.',
      },
    },
    proof: {
      eyebrow: 'Geometric Series & Block Grouping',
      title: 'Deriving the Closed Form and Block Factorization',
      tone: 'gold',
      steps: [
        {
          heading: '1. Closed formula $R_n^{(b)} = (b^n - 1)/(b - 1)$',
          whyMove: 'Multiply $R_n^{(b)}$ by $b - 1$ so every interior power of $b$ cancels in a telescoping difference.',
          lines: [
            {
              math: '(b - 1) R_n^{(b)} = (b - 1)\\sum_{j=0}^{n-1} b^j = \\sum_{j=0}^{n-1} (b^{j+1} - b^j) = b^n - 1',
              reason: 'All intermediate terms $b, b^2, \\dots, b^{n-1}$ cancel in pairs (Thm 2.15(2)).',
              highlight: true,
            },
            {
              math: 'b \\ge 2 \\implies b - 1 \\ge 1 > 0 \\implies R_n^{(b)} = \\frac{b^n - 1}{b - 1}',
              reason: 'Dividing by the positive integer $b - 1$ gives the closed form for every $n \\ge 1$.',
            },
          ],
        },
        {
          heading: '2. Block factorization $R_{km}^{(b)} = R_m^{(b)} \\cdot R_k^{(b^m)}$',
          whyMove: 'Group the $km$ powers of $b$ into $k$ consecutive chunks of length $m$ and factor $R_m^{(b)}$ out of the closed form.',
          lines: [
            {
              math: 'R_{km}^{(b)} = \\frac{(b^m)^k - 1}{b - 1} = \\frac{b^m - 1}{b - 1} \\sum_{j=0}^{k-1} (b^m)^j = R_m^{(b)} \\cdot R_k^{(b^m)}',
              reason: 'Factoring $b^m - 1$ from $(b^m)^k - 1$ separates the repunit into $k$ blocks of length $m$.',
              highlight: true,
            },
            {
              math: 'k, m \\ge 2 \\implies R_m^{(b)} \\ge b + 1 > 1 \\;\\land\\; R_k^{(b^m)} \\ge b^m + 1 > 1 \\implies R_{km}^{(b)} \\text{ composite}',
              reason: 'So a repunit $R_n^{(b)}$ with $n \\ge 2$ can be prime only when the index $n$ is prime.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def310-converse',
        label: 'Converse check:',
        prompt: 'If $p$ is a prime number, must the decimal repunit $R_p = (10^p - 1)/9$ be prime?',
        answer: 'No. Primality of $n$ is necessary for $R_n$ ($n \\ge 2$) to be prime, not sufficient: $R_3 = 111 = 3 \\cdot 37$, $R_5 = 11111 = 41 \\cdot 271$, and $R_7 = 1111111 = 239 \\cdot 4649$ are all composite. After $R_2 = 11$, the next decimal repunit prime is $R_{19}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why is $R_1^{(b)} = 1$ excluded when stating that prime repunits must have prime index $n$?',
      answer: 'At $n = 1$, $R_1^{(b)} = 1$ is a unit (neither prime nor composite by Def 2.1), and $n = 1$ is not prime either; the composite-index split $n = km$ with $k, m \\ge 2$ applies only to composite indices $n \\ge 4$.',
    },
  },

  '3/lem-3.11': {
    intuition: {
      kind: 'key-tip',
      text: 'Multiplying both repunits by $b - 1$ clears the denominator and hands the problem straight to Chapter 1’s exponential GCD identity $\\gcd(b^m - 1, b^n - 1) = b^{\\gcd(m, n)} - 1$ (Lem 1.17). Dividing back by $b - 1$ proves that the GCD of two repunits is the repunit of their index GCD.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for integer base $b \\ge 2$ and positive integers $m, n$',
      rows: [
        {
          badge: '(a)',
          title: 'Divisibility Equivalence',
          parts: [
            { type: 'pill', math: 'R_m^{(b)} \\mid R_n^{(b)}', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'm \\mid n', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Strong Divisibility GCD',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\gcd\\!\\left(R_m^{(b)},\\; R_n^{(b)}\\right)', tone: 'gold' },
            { type: 'connector', text: '$=$', tone: 'accent' },
            { type: 'pill', math: 'R_{\\gcd(m, n)}^{(b)}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'Common block divisors of $R_{12}$ and $R_{18}$ meet at $\\gcd(12, 18) = 6$',
      caption: 'Every divisor of the index produces a repunit divisor, and the largest shared index divisor sets the exact GCD.',
      rows: [
        {
          label: 'Divisors of $R_{12}$:',
          items: [
            { math: 'R_1', tone: 'blue' },
            { math: 'R_2', tone: 'blue' },
            { math: 'R_3', tone: 'blue' },
            { math: 'R_4', tone: 'violet' },
            { math: 'R_6', tone: 'green', highlight: true },
            { math: 'R_{12}', tone: 'violet' },
          ],
          note: 'indices $d \\mid 12$',
        },
        {
          label: 'Divisors of $R_{18}$:',
          items: [
            { math: 'R_1', tone: 'blue' },
            { math: 'R_2', tone: 'blue' },
            { math: 'R_3', tone: 'blue' },
            { math: 'R_6', tone: 'green', highlight: true },
            { math: 'R_9', tone: 'gold' },
            { math: 'R_{18}', tone: 'gold' },
          ],
          note: 'indices $d \\mid 18$',
        },
      ],
      takeawayMath: '\\gcd(R_{12}^{(b)}, R_{18}^{(b)}) = R_{\\gcd(12, 18)}^{(b)} = R_6^{(b)} \\qquad (\\text{for } b = 2:\\; \\gcd(4095, 262143) = 63 = 2^6 - 1)',
      takeawayNote: 'Notice that no extraneous prime factor can sneak into $\\gcd(R_{12}^{(b)}, R_{18}^{(b)})$ beyond $R_6^{(b)}$ itself.',
    },
    example: {
      heading: 'Watch the Euclidean reduction run inside the indices on:',
      setupMath: '\\gcd(R_{14},\\; R_6) \\quad (b = 10)',
      branches: [
        {
          pillMath: 'R_{14} - 10^8 R_6 = R_8,\\quad R_8 - 10^2 R_6 = R_2',
          pillTone: 'blue',
          label: 'mirrors $14 = 2(6) + 2$ step by step',
        },
        {
          pillMath: '\\gcd(R_{14}, R_6) = \\gcd(R_2, R_6) = R_2 = 11',
          pillTone: 'gold',
          label: 'since $2 \\mid 6$ gives $R_2 \\mid R_6$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\gcd(R_{14}, R_6) = R_{\\gcd(14, 6)} = R_2 = 11',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Use Lemma 3.11 to find the exact decimal integer $\\gcd(R_{12}, R_{16})$:',
        inputPrefix: '$\\gcd(R_{12}, R_{16}) =$',
        acceptedAnswers: ['1111'],
        correctFeedback: 'Correct: $\\gcd(12, 16) = 4$, so $\\gcd(R_{12}, R_{16}) = R_4 = 1111$.',
        wrongFeedback: 'Compute $d = \\gcd(12, 16)$ first, then write out the $d$-digit decimal repunit $R_d$.',
        revealAnswer: 'Answer: $1111$, because $\\gcd(12, 16) = 4$ gives $\\gcd(R_{12}, R_{16}) = R_4 = 1111$.',
      },
    },
    proof: {
      eyebrow: 'GCD Scaling + Exponential GCD (Lem 1.17)',
      title: 'Proof of the Repunit GCD and Divisibility Laws',
      tone: 'green',
      steps: [
        {
          heading: '1. Prove part (b) by scaling with $b - 1$ and invoking Lemma 1.17',
          whyMove: 'Clear the common denominator $b - 1$ via GCD scaling (Thm 1.11) so the problem matches $\\gcd(b^m - 1, b^n - 1)$ directly.',
          lines: [
            {
              math: '(b - 1)\\gcd\\!\\left(R_m^{(b)},\\; R_n^{(b)}\\right) = \\gcd\\!\\left((b - 1)R_m^{(b)},\\; (b - 1)R_n^{(b)}\\right) = \\gcd(b^m - 1,\\; b^n - 1)',
              reason: 'By Thm 1.11 (scaling by $b - 1 \\ge 1$) and Def 3.10 ($(b - 1)R_n^{(b)} = b^n - 1$).',
            },
            {
              math: '\\gcd(b^m - 1,\\; b^n - 1) = b^{\\gcd(m, n)} - 1 = (b - 1) R_{\\gcd(m, n)}^{(b)}',
              reason: 'Apply Lem 1.17 directly to $b^m - 1$ and $b^n - 1$ (since $b > 1$ and $\\gcd(b, 1) = 1$).',
              highlight: true,
            },
            {
              math: 'b - 1 > 0 \\implies \\gcd\\!\\left(R_m^{(b)},\\; R_n^{(b)}\\right) = R_{\\gcd(m, n)}^{(b)}',
              reason: 'Cancel the positive factor $b - 1$ from both sides to complete part (b).',
            },
          ],
        },
        {
          heading: '2. Deduce part (a): $R_m^{(b)} \\mid R_n^{(b)} \\iff m \\mid n$',
          whyMove: 'Combine part (b) with strict monotonicity of $n \\mapsto R_n^{(b)}$ to prove both directions in one equivalence.',
          lines: [
            {
              math: 'R_m^{(b)} \\mid R_n^{(b)} \\iff \\gcd\\!\\left(R_m^{(b)},\\; R_n^{(b)}\\right) = R_m^{(b)} \\iff R_{\\gcd(m, n)}^{(b)} = R_m^{(b)}',
              reason: 'A positive integer divides another iff their GCD equals the first; then substitute part (b).',
            },
            {
              math: 'R_{n+1}^{(b)} - R_n^{(b)} = b^n > 0 \\implies R_1^{(b)} < R_2^{(b)} < R_3^{(b)} < \\dots',
              reason: 'Because $n \\mapsto R_n^{(b)}$ is strictly increasing on $\\mathbb{Z}_{>0}$, equal outputs force equal indices.',
            },
            {
              math: 'R_{\\gcd(m, n)}^{(b)} = R_m^{(b)} \\iff \\gcd(m, n) = m \\iff m \\mid n',
              reason: 'Matching the indices establishes $R_m^{(b)} \\mid R_n^{(b)} \\iff m \\mid n$ in both directions at once.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem311-coprime',
        label: 'Pairwise coprime families:',
        prompt: 'What does Lemma 3.11 say about the sequence $R_2, R_3, R_5, R_7, R_{11}, \\dots$ indexed by distinct primes?',
        answer: 'For any two distinct primes $p \\neq q$, $\\gcd(p, q) = 1$ gives $\\gcd(R_p, R_q) = R_1 = 1$. Thus repunits at distinct prime indices are pairwise coprime (yielding another proof that there are infinitely many primes).',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did we need strict monotonicity $R_1^{(b)} < R_2^{(b)} < \\dots$ in the final line of Step 2?',
      answer: 'Knowing $R_{\\gcd(m, n)}^{(b)} = R_m^{(b)}$ equates two outputs of the function $n \\mapsto R_n^{(b)}$. To conclude that the inputs match ($\\gcd(m, n) = m$), the function must be injective, which follows immediately from $R_{n+1}^{(b)} - R_n^{(b)} = b^n > 0$.',
    },
  },

  '3/thm-3.12': {
    intuition: {
      kind: 'key-tip',
      text: 'Every decimal repunit $R_n = (10^n - 1)/9$ splits primes into three clean worlds: $2$ and $5$ never divide $R_n$ (units digit is $1$); $p = 3$ interacts with the denominator $9$ to obey $v_3(R_n) = v_3(n)$; and every prime $p \\ge 7$ divides $R_n$ precisely when $\\operatorname{ord}_p(10) \\mid n$.',
    },
    statementFlow: {
      label: 'Three Prime Regimes:',
      subtitle: 'for decimal repunits $R_n = (10^n - 1)/9$ ($n \\in \\mathbb{Z}_{>0}$)',
      rows: [
        {
          badge: '(a)',
          title: 'Primes $2$ and $5$',
          parts: [
            { type: 'pill', math: 'p \\in \\{2, 5\\}', tone: 'red' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'p \\nmid R_n \\; (\\forall n \\ge 1)', tone: 'blue' },
          ],
        },
        {
          badge: '(b)',
          title: 'Exact $3$-adic Law',
          highlight: true,
          parts: [
            { type: 'pill', math: '3^a \\mid R_n \\iff 3^a \\mid n', tone: 'gold' },
            { type: 'connector', text: 'precisely', tone: 'accent' },
            { type: 'pill', math: 'v_3(R_n) = v_3(n)', tone: 'green' },
          ],
        },
        {
          badge: '(c)',
          title: 'Primes $p \\ge 7$ & Coprime $k$',
          parts: [
            { type: 'pill', math: 'p \\notin \\{2, 3, 5\\}:\\; p \\mid R_n \\iff \\operatorname{ord}_p(10) \\mid n', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\gcd(k, 10) = 1 \\implies k \\mid R_{m\\operatorname{ord}_{9k}(10)}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Prime divisibility rules across the three regimes of $R_n$',
      caption: 'Notice how $p = 3$ follows $v_3(n)$, while every prime $p \\ge 7$ waits for multiples of its multiplicative order $\\operatorname{ord}_p(10)$.',
      headers: ['Divisor', 'Regime', 'Exact criterion for $d \\mid R_n$', 'First witness $R_n$'],
      rows: [
        { cells: ['$2$ or $5$', 'Part (a)', 'Never ($R_n \\equiv 1 \\pmod{10}$)', 'None'] },
        { cells: ['$3^3 = 27$', 'Part (b)', '$v_3(n) \\ge 3 \\iff 27 \\mid n$', '$R_{27}$ (since $v_3(27) = 3$)'], highlight: true },
        { cells: ['$11$', 'Part (c)', '$\\operatorname{ord}_{11}(10) = 2 \\mid n$', '$R_2 = 11$'] },
        { cells: ['$101$', 'Part (c)', '$\\operatorname{ord}_{101}(10) = 4 \\mid n$', '$R_4 = 1111 = 11 \\cdot 101$'] },
        { cells: ['$41$', 'Part (c)', '$\\operatorname{ord}_{41}(10) = 5 \\mid n$', '$R_5 = 11111 = 41 \\cdot 271$'] },
        { cells: ['$13$', 'Part (c)', '$\\operatorname{ord}_{13}(10) = 6 \\mid n$', '$R_6 = 111111 = 111 \\cdot 7 \\cdot 11 \\cdot 13$'] },
      ],
      footer: 'Combining criteria uses $\\operatorname{lcm}$: for instance, $21 = 3 \\cdot 7$ divides $R_n$ iff $3 \\mid n$ and $6 \\mid n$, i.e. $6 \\mid n$ (matching $R_6 = 21 \\cdot 5291$ and $\\operatorname{ord}_{189}(10) = 6$).',
    },
    example: {
      heading: 'Combine parts (b) and (c) to test $21 = 3 \\cdot 7$ against $R_n$:',
      setupMath: 'k = 21 = 3 \\cdot 7 \\qquad (\\gcd(21, 10) = 1)',
      branches: [
        {
          pillMath: '3 \\mid R_n \\iff 3 \\mid n, \\qquad 7 \\mid R_n \\iff 6 \\mid n',
          pillTone: 'blue',
          label: 'part (b) gives $3 \\mid n$, and part (c) gives $\\operatorname{ord}_7(10) = 6 \\mid n$',
        },
        {
          pillMath: '9k = 189 \\implies 10^6 - 1 = 999999 = 189 \\cdot 5291',
          pillTone: 'gold',
          label: '$L = \\operatorname{ord}_{189}(10) = 6$ confirms $21 \\mid R_{6m}$ for every $m \\ge 1$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '21 \\mid R_n \\iff 6 \\mid n',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'What is the smallest positive integer $n$ such that both $27 \\mid R_n$ and $11 \\mid R_n$?',
        inputPrefix: '$n =$',
        acceptedAnswers: ['54'],
        correctFeedback: 'Correct: part (b) forces $27 \\mid n$ ($v_3(n) \\ge 3$) and part (c) forces $\\operatorname{ord}_{11}(10) = 2 \\mid n$, so the smallest solution is $\\operatorname{lcm}(27, 2) = 54$.',
        wrongFeedback: 'Apply part (b) for $27 = 3^3$ and part (c) for $11$ ($\\operatorname{ord}_{11}(10) = 2$), then take their least common multiple.',
        revealAnswer: 'Answer: $n = 54$, since $27 \\mid R_n \\iff 27 \\mid n$ and $11 \\mid R_n \\iff 2 \\mid n$, giving $\\operatorname{lcm}(27, 2) = 54$.',
      },
    },
    proof: {
      eyebrow: '3-adic Induction + Division by Order',
      title: 'Proof of the Three Repunit Divisibility Laws',
      tone: 'violet',
      steps: [
        {
          heading: '1. Part (a): rule out $2$ and $5$',
          whyMove: 'Check the units digit of $R_n$ modulo $10$ first so both primes $2$ and $5$ are eliminated in one line before tackling $p = 3$ and $p \\ge 7$.',
          lines: [
            {
              math: 'R_n = 10 R_{n-1} + 1 \\equiv 1 \\pmod{10} \\qquad (R_0 := 0)',
              reason: 'Every decimal repunit ends in $1$, so neither $2$ nor $5$ can divide $R_n$.',
            },
          ],
        },
        {
          heading: '2. Part (b): prove $v_3(R_{3^a}) = a$ by induction, then extend to $n = 3^a m$',
          whyMove: 'Use block factorization (Def 3.10) to write $R_{3^{a+1}}/R_{3^a} = 10^{2\\cdot 3^a} + 10^{3^a} + 1$ and reduce modulo $9$ so each tripling of the index adds one exact factor of $3$.',
          lines: [
            {
              math: 'a = 0:\\; R_1 = 1 \\implies v_3(R_1) = 0; \\qquad 10 \\equiv 1 \\pmod{9} \\implies 10^{3^a} \\equiv 1 \\pmod{9}',
              reason: 'Raising $10 \\equiv 1 \\pmod 9$ to any power $3^a$ keeps the residue equal to $1$ modulo $9$.',
            },
            {
              math: '\\frac{R_{3^{a+1}}}{R_{3^a}} = 10^{2\\cdot 3^a} + 10^{3^a} + 1 \\equiv 1 + 1 + 1 = 3 \\pmod{9} \\implies v_3\\!\\left(\\frac{R_{3^{a+1}}}{R_{3^a}}\\right) = 1',
              reason: 'An integer congruent to $3 \\pmod 9$ is divisible by $3$ but not by $9$, so its $3$-adic valuation equals $1$.',
              highlight: true,
            },
            {
              math: 'v_3(R_{3^{a+1}}) = v_3(R_{3^a}) + 1 \\implies v_3(R_{3^a}) = a \\quad (\\forall\\, a \\ge 0)',
              reason: 'By induction (Thm 1.2) and additivity of $v_3$ (Thm 2.13(1)), $v_3(R_{3^a}) = a$.',
            },
            {
              math: 'n = 3^a m \\; (3 \\nmid m) \\implies \\frac{R_n}{R_{3^a}} = 1 + 10^{3^a} + \\dots + 10^{(m-1)3^a} \\equiv m \\not\\equiv 0 \\pmod{3}',
              reason: 'Since $10^{3^a} \\equiv 1 \\pmod 3$, the $m$-term block cofactor adds zero factors of $3$, yielding $v_3(R_n) = v_3(R_{3^a}) = a = v_3(n)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Part (c): order criterion for $p \\notin \\{2, 3, 5\\}$ and general coprime $k$',
          whyMove: 'Remove the denominator $9$ via $\\gcd(p, 9) = 1$, then apply Lemma 3.11 to $\\gcd(R_n, R_L)$ where $L = \\operatorname{ord}_p(10)$.',
          lines: [
            {
              math: 'p \\notin \\{2, 3, 5\\} \\implies \\gcd(p, 9) = 1 \\xrightarrow{\\text{Thm 1.8(d)}} \\bigl(p \\mid R_n \\iff p \\mid (10^n - 1)\\bigr)',
              reason: 'Since $9 R_n = 10^n - 1$ and $p$ is coprime to $9$, Euclid’s Lemma removes the denominator $9$.',
            },
            {
              math: 'L := \\operatorname{ord}_p(10) \\text{ is the least positive index with } p \\mid R_L; \\qquad L \\mid n \\xrightarrow{\\text{Lem 3.11(a)}} R_L \\mid R_n \\implies p \\mid R_n',
              reason: 'Since $\\gcd(p, 10) = 1$, Theorem 3.5(c) guarantees $L = \\operatorname{ord}_p(10)$ exists; then $p \\mid R_L \\iff p \\mid (10^L - 1)$ gives the backward direction immediately.',
            },
            {
              math: 'p \\mid R_n \\;\\land\\; p \\mid R_L \\implies p \\mid \\gcd(R_n, R_L) = R_{\\gcd(n, L)} \\implies \\gcd(n, L) = L \\iff L \\mid n',
              reason: 'By Lem 3.11(b) and $1 \\le \\gcd(n, L) \\le L$, minimality of $L$ forces $\\gcd(n, L) = L$, i.e., $L \\mid n$.',
              highlight: true,
            },
            {
              math: '\\gcd(k, 10) = 1 \\implies \\gcd(9k, 10) = 1 \\xrightarrow{\\text{Thm 3.5}} \\operatorname{ord}_{9k}(10) \\text{ exists}',
              reason: 'Since $9$ is coprime to $10$, $\\gcd(9k, 10) = 1$, so Theorem 3.5 guarantees the multiplicative order exists.',
            },
            {
              math: 'L = \\operatorname{ord}_{9k}(10) \\implies 9k \\mid (10^{mL} - 1) = 9 R_{mL} \\implies k \\mid R_{mL} \\quad (\\forall\\, m \\ge 1)',
              reason: 'Setting $L = \\operatorname{ord}_{9k}(10)$ puts $9$ into the modulus up front; dividing $9k \\mid 9 R_{mL}$ by $9$ gives $k \\mid R_{mL}$ for every $m \\ge 1$.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm312-why-9k',
        label: 'Why $\\operatorname{ord}_{9k}(10)$ instead of $\\operatorname{ord}_k(10)$?',
        prompt: 'In the final line of Step 3, why could we not just take $L = \\operatorname{ord}_k(10)$ when $3 \\mid k$?',
        answer: 'Take $k = 3$: $\\operatorname{ord}_3(10) = 1$, yet $3 \\nmid R_1 = 1$ because dividing $10^1 - 1 = 9$ by $9$ strips away both factors of $3$. Taking $L = \\operatorname{ord}_{9k}(10)$ puts $9$ into the modulus up front, so $9k \\mid (10^L - 1)$ survives division by $9$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did we reduce $10^{2\\cdot 3^a} + 10^{3^a} + 1$ modulo $9$ rather than modulo $3$ in Step 2?',
      answer: 'Reducing modulo $3$ gives $1 + 1 + 1 \\equiv 0 \\pmod{3}$, which only proves $v_3 \\ge 1$. Reducing modulo $9$ gives $1 + 1 + 1 \\equiv 3 \\pmod{9}$, which shows both $3 \\mid$ and $9 \\nmid$ at once, locking $v_3 = 1$ exactly.',
    },
  },

  '3/thm-3.13': {
    intuition: {
      kind: 'basic',
      text: 'Instead of fixed decimal column weights $1, 10, 100, \\dots$, factorial base uses growing weights $1!, 2!, 3!, 4!, \\dots$ with digit cap $0 \\le f_i \\le i$ in slot $i$. Just as $99\\dots 9 = 10^m - 1 < 10^m$ secures uniqueness in base $10$, the telescoping sum $\\sum_{i=1}^m i \\cdot i! = (m + 1)! - 1 < (m + 1)!$ prevents carry collisions here.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for every positive integer $N$',
      rows: [
        {
          badge: 'Expansion',
          title: 'Factorial Weights',
          highlight: true,
          parts: [
            { type: 'pill', math: 'N = \\sum_{i=1}^{m} f_i \\cdot i!', tone: 'green' },
            { type: 'connector', text: 'unique with', tone: 'accent' },
            { type: 'pill', math: '0 \\le f_i \\le i \\; (1 \\le i \\le m)', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'f_m > 0', tone: 'gold' },
          ],
        },
        {
          badge: 'Key Bound',
          title: 'Max Lower Tail',
          parts: [
            { type: 'pill', math: '\\sum_{i=1}^{m} i \\cdot i! = (m + 1)! - 1', tone: 'violet' },
            { type: 'connector', text: '$<$', tone: 'accent' },
            { type: 'pill', math: '(m + 1)!', tone: 'blue' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Why lower factorial digits can never reach the next factorial weight',
      caption: 'Maxing out every digit $f_i = i$ in slots $1$ through $m$ lands $1$ unit shy of $(m + 1)!$.',
      headers: ['Slots $1, \\dots, m$', 'Maximal sum $\\sum_{i=1}^m i \\cdot i!$', 'Exact value', 'Next weight $(m + 1)!$'],
      rows: [
        { cells: ['$m = 1$', '$1 \\cdot 1!$', '$1$', '$2! = 2$'] },
        { cells: ['$m = 2$', '$1 \\cdot 1! + 2 \\cdot 2!$', '$5$', '$3! = 6$'] },
        { cells: ['$m = 3$', '$1 \\cdot 1! + 2 \\cdot 2! + 3 \\cdot 3!$', '$23$', '$4! = 24$'] },
        { cells: ['$m = 4$', '$1 \\cdot 1! + 2 \\cdot 2! + 3 \\cdot 3! + 4 \\cdot 4!$', '$119$', '$5! = 120$'], highlight: true },
      ],
      footer: 'Every row satisfies $\\text{max lower sum} = (m + 1)! - 1 < (m + 1)!$, mirroring $99\\dots 9 = 10^m - 1 < 10^m$ in decimal.',
    },
    example: {
      heading: 'Expand $N = 85$ in factorial base by greedy division:',
      setupMath: 'N = 85 \\qquad (4! = 24 \\le 85 < 120 = 5!)',
      branches: [
        {
          pillMath: '85 = 3\\cdot 24 + 13,\\quad 13 = 2\\cdot 6 + 1',
          pillTone: 'blue',
          label: 'gives $f_4 = 3$ and $f_3 = 2$, leaving remainder $1$',
        },
        {
          pillMath: '1 = 0\\cdot 2 + 1 = 0\\cdot 2! + 1\\cdot 1!',
          pillTone: 'gold',
          label: 'gives $f_2 = 0$ and $f_1 = 1$, all respecting $0 \\le f_i \\le i$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '85 = 3\\cdot 4! + 2\\cdot 3! + 0\\cdot 2! + 1\\cdot 1!',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'In the unique factorial base expansion of $N = 67 = f_4 \\cdot 4! + f_3 \\cdot 3! + f_2 \\cdot 2! + f_1 \\cdot 1!$, what is the coefficient $f_3$?',
        inputPrefix: '$f_3 =$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Correct: $67 = 2 \\cdot 24 + 19$, and $19 = 3 \\cdot 6 + 1 = 3 \\cdot 3! + 0 \\cdot 2! + 1 \\cdot 1!$, so $f_3 = 3$ (which is legal since $0 \\le f_3 \\le 3$).',
        wrongFeedback: 'Subtract $2 \\cdot 4! = 48$ from $67$ to leave $19$, then divide $19$ by $3! = 6$.',
        revealAnswer: 'Answer: $f_3 = 3$, since $67 = 2 \\cdot 4! + 3 \\cdot 3! + 0 \\cdot 2! + 1 \\cdot 1! = 48 + 18 + 0 + 1$.',
      },
    },
    proof: {
      eyebrow: 'Strong Induction + Telescoping Uniqueness',
      title: 'Proof of Existence and Uniqueness of Factorial Base',
      tone: 'blue',
      steps: [
        {
          heading: '1. Existence by greedy strong induction on $N$',
          whyMove: 'Bracket $N$ between $m!$ and $(m + 1)!$ so Euclidean division by $m!$ automatically produces a legal top digit $1 \\le f_m \\le m$ and a smaller remainder.',
          lines: [
            {
              math: 'N = 1:\\; 1 = 1 \\cdot 1!; \\qquad N > 1:\\; \\exists\\, m \\ge 1 \\text{ with } m! \\le N < (m + 1)!',
              reason: 'Because $m! \\to \\infty$ strictly for $m \\ge 1$, a unique factorial interval contains $N$.',
            },
            {
              math: 'N = f_m \\cdot m! + N\' \\qquad (0 \\le N\' < m!)',
              reason: 'Apply the Division Algorithm (Thm 1.3) to divide $N$ by $m!$.',
            },
            {
              math: 'm! \\le N < (m + 1)m! \\implies 1 \\le f_m \\le m; \\qquad N\' < m! \\le N',
              reason: 'If $N\' = 0$, set $f_1 = \\dots = f_{m-1} = 0$; otherwise strong induction (Thm 1.2) expands $N\'$ in indices $\\le m - 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Telescoping upper bound on lower slots',
          whyMove: 'Rewrite $i \\cdot i!$ as $(i + 1)! - i!$ so the sum of maximal lower digits collapses in one line.',
          lines: [
            {
              math: 'i \\cdot i! = (i + 1 - 1)\\, i! = (i + 1)! - i!',
              reason: 'Elementary factorial identity valid for every $i \\ge 1$.',
            },
            {
              math: '\\sum_{i=1}^{m} i \\cdot i! = \\sum_{i=1}^{m} \\bigl((i + 1)! - i!\\bigr) = (m + 1)! - 1! = (m + 1)! - 1 < (m + 1)!',
              reason: 'All intermediate factorials $2!, 3!, \\dots, m!$ cancel in pairs.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Uniqueness of top index $m$ and every digit $f_i$',
          whyMove: 'Compare two expansions $(f_i)$ and $(g_i)$ at their largest differing slot $k$: one unit at slot $k$ outweighs the entire lower tail below $k$.',
          lines: [
            {
              math: 'm! \\le f_m m! \\le N \\le \\sum_{i=1}^{m} i \\cdot i! = (m + 1)! - 1 < (m + 1)!',
              reason: 'Step 2 brackets $N$ in $[m!, (m + 1)!)$, locking the top index $m$ uniquely.',
            },
            {
              math: 'k := \\max\\{i : f_i \\neq g_i\\}, \\quad f_k > g_k \\implies (f_k - g_k)\\, k! = \\sum_{i=1}^{k - 1} (g_i - f_i)\\, i!',
              reason: 'Cancel matching slots above $k$ and isolate the difference at index $k$.',
            },
            {
              math: 'k! \\le (f_k - g_k)\\, k! \\le \\sum_{i=1}^{k - 1} i \\cdot i! = k! - 1 < k! \\quad (\\bot)',
              reason: 'By Step 2 (with empty sum $0 = 1! - 1$ when $k = 1$), the upper bound contradicts $k! \\le k! - 1$, proving $f_i = g_i$ for all $i$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm313-bottom-up',
        label: 'Bottom-up algorithm:',
        prompt: 'How can you extract $(f_1, f_2, \\dots, f_m)$ from right to left using successive remainders, without knowing $m!$ in advance?',
        answer: 'Divide $N$ by $2$ (remainder $f_1$), divide that quotient by $3$ (remainder $f_2$), divide the next quotient by $4$ (remainder $f_3$), and continue dividing by $i + 1$ until the quotient hits $0$. Because $N = f_1 + 2(f_2 + 3(f_3 + \\dots))$, each step pulls out $f_i$ directly.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why must factorial base start at $1!$ rather than $0!$, and why must $f_i \\le i$ instead of $f_i \\le i + 1$?',
      answer: 'Because $0! = 1! = 1$, including $0!$ would give two different slots of weight $1$ ($1 = 1\\cdot 0! = 1\\cdot 1!$). Likewise, allowing $f_i = i + 1$ gives $(i + 1)\\cdot i! = (i + 1)!$, breaking uniqueness immediately.',
    },
  },

  '3/thm-3.14': {
    intuition: {
      kind: 'key-tip',
      text: 'In a fixed base like $10$, fractions such as $1/3$ or $1/7$ repeat forever because $10^k$ is never divisible by $3$ or $7$. Factorial denominators $n!$ eventually absorb the denominator of any positive rational $q$, forcing its greedy expansion to terminate in finitely many terms.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for every positive rational $q \\in \\mathbb{Q}_{>0}$',
      rows: [
        {
          badge: 'Finite Sum',
          title: 'Rational Cantor Form',
          highlight: true,
          parts: [
            { type: 'pill', math: 'q = a_1 + \\dfrac{a_2}{2!} + \\dfrac{a_3}{3!} + \\dots + \\dfrac{a_n}{n!}', tone: 'green' },
            { type: 'connector', text: 'unique with', tone: 'accent' },
            { type: 'pill', math: 'a_1 \\in \\mathbb{Z}_{\\ge 0}', tone: 'blue' },
          ],
        },
        {
          badge: 'Digit Caps',
          title: 'Bounded Numerators',
          parts: [
            { type: 'pill', math: '0 \\le a_k \\le k - 1 \\; (2 \\le k \\le n)', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'n = 1 \\;\\text{ or }\\; a_n \\neq 0', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Greedy factorial extraction of $q = \\frac{7}{10}$ terminates at $5!$ (well before $10!$)',
      caption: 'At step $k$, multiply the current remainder by $k$: its floor is $a_k$ and its fractional part is $r_k$.',
      arrowLabel: 'next $k$',
      nodes: [
        { math: 'r_1 = \\frac{7}{10}', sublabel: '$a_1 = 0$', tone: 'blue' },
        { math: '2r_1 = 1 + \\frac{2}{5}', sublabel: '$a_2 = 1$', tone: 'gold' },
        { math: '3r_2 = 1 + \\frac{1}{5}', sublabel: '$a_3 = 1$', tone: 'gold' },
        { math: '4r_3 = 0 + \\frac{4}{5}', sublabel: '$a_4 = 0$', tone: 'violet' },
        { math: '5r_4 = 4 + 0', sublabel: '$a_5 = 4,\\; r_5 = 0$', tone: 'green' },
      ],
      footer: 'Checking the sum gives $\\frac{1}{2!} + \\frac{1}{3!} + \\frac{0}{4!} + \\frac{4}{5!} = \\frac{60 + 20 + 0 + 4}{120} = \\frac{84}{120} = \\frac{7}{10}$. It stops at $k = 5$ because $10 \\mid 5! = 120$.',
    },
    example: {
      heading: 'Contrast early termination ($7/10$) with prime denominator ($1/7$):',
      setupMath: '\\frac{1}{7} \\text{ vs. } \\frac{7}{10}',
      branches: [
        {
          pillMath: '\\frac{7}{10} = 0 + \\frac{1}{2!} + \\frac{1}{3!} + \\frac{0}{4!} + \\frac{4}{5!}',
          pillTone: 'blue',
          label: 'terminates at $n = 5 < 10$ because $10 \\mid 5!$',
        },
        {
          pillMath: '\\frac{1}{7} = \\frac{3}{4!} + \\frac{2}{5!} + \\frac{0}{6!} + \\frac{6}{7!}',
          pillTone: 'gold',
          label: 'prime $7 \\nmid 6!$ forces full length $n = 7$ ($\\frac{105+14+1}{840} = \\frac{1}{7}$)',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '10 \\mid 5! \\text{ and } 7 \\mid 7! \\text{ govern where } q \\text{ terminates}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Write $\\frac{19}{24} = 0 + \\frac{a_2}{2!} + \\frac{a_3}{3!} + \\frac{a_4}{4!}$ in unique factorial base form. What is $a_4$?',
        inputPrefix: '$a_4 =$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Correct: $2(19/24) = 1 + 7/12$ ($a_2 = 1$), $3(7/12) = 1 + 3/4$ ($a_3 = 1$), and $4(3/4) = 3 + 0$ ($a_4 = 3$), matching $\\frac{1}{2} + \\frac{1}{6} + \\frac{3}{24} = \\frac{19}{24}$.',
        wrongFeedback: 'Run $a_k = \\lfloor k r_{k-1} \\rfloor$ starting at $r_1 = 19/24$: find $a_2, r_2$, then $a_3, r_3$, then $a_4 = 4 r_3$.',
        revealAnswer: 'Answer: $a_4 = 3$, since $\\frac{19}{24} = \\frac{12 + 4 + 3}{24} = \\frac{1}{2!} + \\frac{1}{3!} + \\frac{3}{4!}$.',
      },
    },
    proof: {
      eyebrow: 'Denominator Clearing + Telescoping Tail Bound',
      title: 'Proof of Finite Existence and Uniqueness for Rationals',
      tone: 'green',
      steps: [
        {
          heading: '1. Greedy recursion and clearing the denominator with $d!$',
          whyMove: 'Pick a positive integer denominator $d$ with $d q \\in \\mathbb{Z}$ and multiply the partial expansion at step $d$ by $d!$ so the leftover remainder $r_d$ is forced to be an integer inside $[0, 1)$.',
          lines: [
            {
              math: 'a_1 = \\lfloor q \\rfloor, \\qquad r_1 = q - a_1 \\in (0, 1) \\qquad (q \\notin \\mathbb{Z},\\; d q \\in \\mathbb{Z},\\; d \\ge 2)',
              reason: 'If $q \\in \\mathbb{Z}_{>0}$, then $n = 1, a_1 = q$ finishes existence; otherwise $q \\notin \\mathbb{Z}$ has fractional part $r_1 \\in (0, 1)$ and some integer denominator $d \\ge 2$.',
            },
            {
              math: 'a_k := \\lfloor k r_{k-1} \\rfloor \\in \\{0, \\dots, k - 1\\}, \\quad r_k := k r_{k-1} - a_k \\in [0, 1) \\quad (k = 2, \\dots, d)',
              reason: 'Unrolling $r_{k-1} = (a_k + r_k)/k$ gives $q = a_1 + \\sum_{k=2}^{d} \\frac{a_k}{k!} + \\frac{r_d}{d!}$.',
            },
            {
              math: 'r_d = d! q - d!\\left(a_1 + \\sum_{k=2}^{d} \\frac{a_k}{k!}\\right) = (d - 1)!(d q) - d!\\, a_1 - \\sum_{k=2}^{d} \\frac{d!}{k!}\\, a_k \\in \\mathbb{Z} \\cap [0, 1) \\implies r_d = 0',
              reason: 'Since $d q \\in \\mathbb{Z}$ and $k! \\mid d!$ for all $k \\le d$, every term on the right is an integer, forcing $r_d = 0$. Trim trailing zeros.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Telescoping upper bound on any finite fractional tail',
          whyMove: 'Maximize every remaining numerator $a_k \\le k - 1$ and telescope $\\frac{k - 1}{k!} = \\frac{1}{(k - 1)!} - \\frac{1}{k!}$.',
          lines: [
            {
              math: '\\frac{k - 1}{k!} = \\frac{k}{k!} - \\frac{1}{k!} = \\frac{1}{(k - 1)!} - \\frac{1}{k!}',
              reason: 'Exact rational analogue of the integer telescoping identity from Thm 3.13.',
            },
            {
              math: '0 \\le \\sum_{k=j}^{n} \\frac{a_k}{k!} \\le \\sum_{k=j}^{n} \\left(\\frac{1}{(k - 1)!} - \\frac{1}{k!}\\right) = \\frac{1}{(j - 1)!} - \\frac{1}{n!} < \\frac{1}{(j - 1)!} \\qquad (2 \\le j \\le n)',
              reason: 'Because $n$ is finite, $-1/n! < 0$ makes the inequality strict (no infinite $(k - 1)$-tail ambiguity can occur).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Inductively extract $a_j = c_j$ by multiplying by $j!$ and taking floors',
          whyMove: 'After matching the first $j - 1$ coefficients of two expansions $(a_k)$ and $(c_k)$, multiply by $j!$ so the remaining tail shrinks inside $[0, 1)$ and the floor isolates $a_j = c_j$.',
          lines: [
            {
              math: '\\text{Pad both finite sums to common length } n: \\qquad a_1 + \\sum_{k=2}^{n} \\frac{a_k}{k!} = c_1 + \\sum_{k=2}^{n} \\frac{c_k}{k!}',
              reason: 'At $j = 2$, Step 2 puts both fractional tails inside $[0, 1)$, so taking floors locks $a_1 = \\lfloor q \\rfloor = c_1$.',
            },
            {
              math: 'a_j + j!\\sum_{k=j+1}^{n} \\frac{a_k}{k!} = c_j + j!\\sum_{k=j+1}^{n} \\frac{c_k}{k!}, \\qquad 0 \\le j!\\sum_{k=j+1}^{n} \\frac{a_k}{k!} < 1',
              reason: 'After matching up to $j - 1$, multiplying by $j!$ traps both tails strictly inside $[0, 1)$ (with empty sum $0$ if $j = n$), forcing $a_j = c_j$.',
              highlight: true,
            },
            {
              math: '\\forall k,\\; a_k = c_k \\;\\land\\; (n = 1 \\text{ or } a_n \\neq 0) \\implies \\text{identical lengths and coefficients}',
              reason: 'Disallowing trailing zeros makes the final index $n$ unique as well.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm314-irrational',
        label: 'Connection to irrationality:',
        prompt: 'Why does Theorem 3.14 immediately give a classic proof that $e = \\sum_{k=0}^{\\infty} \\frac{1}{k!}$ is irrational?',
        answer: 'For $e - 1 = 1 + \\frac{1}{2!} + \\frac{1}{3!} + \\dots$, every coefficient satisfies $a_k = 1 \\le k - 1$ for $k \\ge 2$ and never terminates. If $e$ were rational with denominator $d$, multiplying by $d!$ would force the positive tail $d!\\sum_{k=d+1}^{\\infty} 1/k! \\in (0, 1)$ to be an integer, contradiction.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did Theorem 3.14 have zero dual-expansion ambiguity (unlike base $b$ where $0.5 = 0.4\\overline{9}$)?',
      answer: 'Because Theorem 3.14 restricts to finite sums of length $n$. The telescoping tail bound $\\frac{1}{(j - 1)!} - \\frac{1}{n!}$ stays strictly below $\\frac{1}{(j - 1)!}$ for every finite $n$; only an infinite maximal tail $\\sum_{k=j}^{\\infty} \\frac{k - 1}{k!} = \\frac{1}{(j - 1)!}$ can tie the upper bound.',
    },
  },

  '3/thm-3.15': {
    intuition: {
      kind: 'basic',
      text: 'The Fibonacci rule $F_{k-1} + F_k = F_{k+1}$ behaves like an automatic carry: whenever two adjacent Fibonacci numbers appear together, they merge into the next Fibonacci number. Forbidding consecutive indices removes every such merge and leaves a unique greedy decomposition for every positive integer.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'with $F_1 = 1, F_2 = 1, F_3 = 2, F_4 = 3, F_5 = 5, \\dots$ ($F_{n+2} = F_{n+1} + F_n$)',
      rows: [
        {
          badge: 'Zeckendorf',
          title: 'Unique Sparse Sum',
          highlight: true,
          parts: [
            { type: 'pill', math: 'N \\in \\mathbb{Z}_{>0}', tone: 'blue' },
            { type: 'connector', text: 'writes uniquely as', tone: 'accent' },
            { type: 'pill', math: 'N = \\sum_{j=1}^{r} F_{k_j}', tone: 'green' },
          ],
        },
        {
          badge: 'Index Rules',
          title: 'Gap $\\ge 2$, Start at $F_2$',
          parts: [
            { type: 'pill', math: 'k_1 \\ge 2', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'k_{j+1} \\ge k_j + 2 \\; (1 \\le j < r)', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Greedy Zeckendorf descent on $N = 75$ automatically enforces index gaps $\\ge 2$',
      caption: 'At each step, peel off the largest $F_k \\le N$; because $N - F_k < F_{k+1} - F_k = F_{k-1}$, the adjacent term $F_{k-1}$ is skipped automatically.',
      arrowLabel: 'peel max $F_k$',
      nodes: [
        { math: '75', sublabel: '$F_{10} = 55 \\le 75 < 89$', tone: 'blue' },
        { math: '20', sublabel: 'gap $10 - 7 = 3$', tone: 'gold' },
        { math: '7', sublabel: 'gap $7 - 5 = 2$', tone: 'gold' },
        { math: '2', sublabel: 'gap $5 - 3 = 2$', tone: 'violet' },
        { math: '0', sublabel: '$F_{10} + F_7 + F_5 + F_3$', tone: 'green' },
      ],
      footer: 'Check: $55 + 13 + 5 + 2 = 75$, with non-consecutive indices $10, 7, 5, 3$. As a bit-string over $(F_{10}, \\dots, F_2)$, $75 = (100101010)_F$ contains no adjacent $11$.',
    },
    example: {
      heading: 'Check the alternating telescoping bound behind uniqueness:',
      setupMath: 'F_2 + F_4 + F_6 + F_8 \\quad \\text{and} \\quad F_3 + F_5 + F_7 + F_9',
      branches: [
        {
          pillMath: '1 + 3 + 8 + 21 = 33 = 34 - 1 = F_9 - 1',
          pillTone: 'blue',
          label: 'maximal non-consecutive sum up to even index $k = 8$',
        },
        {
          pillMath: '2 + 5 + 13 + 34 = 54 = 55 - 1 = F_{10} - 1',
          pillTone: 'gold',
          label: 'maximal non-consecutive sum up to odd index $k = 9$',
        },
      ],
      conclusion: {
        connector: 'stay strictly below',
        pillMath: '\\sum F_{k - 2j} = F_{k+1} - 1 < F_{k+1}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Find the unique Zeckendorf representation of $N = 45$ ($F_2=1, F_3=2, F_4=3, F_5=5, F_6=8, F_7=13, F_8=21, F_9=34, F_{10}=55$). What is the smallest Fibonacci number appearing in this sum?',
        inputPrefix: 'smallest $F_k =$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Correct: $45 - 34 = 11$, $11 - 8 = 3$, giving $45 = 34 + 8 + 3 = F_9 + F_6 + F_4$, whose smallest term is $F_4 = 3$.',
        wrongFeedback: 'Subtract the largest Fibonacci number $\\le 45$ ($34$), then the largest $\\le 11$ ($8$), and see what remains.',
        revealAnswer: 'Answer: $3$, because $45 = 34 + 8 + 3 = F_9 + F_6 + F_4$ (with gaps $9 - 6 = 3$ and $6 - 4 = 2$).',
      },
    },
    proof: {
      eyebrow: 'Greedy Strong Induction + Telescoping Bound',
      title: 'Proof of Existence and Uniqueness in Zeckendorf’s Theorem',
      tone: 'violet',
      steps: [
        {
          heading: '1. Existence by greedy strong induction on $N$',
          whyMove: 'Pick the largest $F_k \\le N$ so the Fibonacci recurrence $F_{k+1} - F_k = F_{k-1}$ forces the remainder strictly below $F_{k-1}$.',
          lines: [
            {
              math: 'N = 1:\\; 1 = F_2; \\qquad N > 1:\\; \\exists\\, k \\ge 2 \\text{ with } F_k \\le N < F_{k+1}',
              reason: 'Since $(F_n)_{n \\ge 2}$ is strictly increasing and unbounded, a unique interval $[F_k, F_{k+1})$ contains $N$.',
            },
            {
              math: 'N\' := N - F_k \\implies 0 \\le N\' < F_{k+1} - F_k = F_{k-1}',
              reason: 'If $N\' = 0$, then $N = F_k$ is already valid; otherwise $1 \\le N\' < F_{k-1} \\le N$.',
              highlight: true,
            },
            {
              math: 'N\' = \\sum_{j=1}^{r-1} F_{k_j} \\; (k_{r-1} \\le k - 2) \\implies N = F_k + \\sum_{j=1}^{r-1} F_{k_j} \\quad (k - k_{r-1} \\ge 2)',
              reason: 'Strong induction expands $N\'$, and $N\' < F_{k-1}$ rules out $F_{k-1}$, preserving every index gap $\\ge 2$.',
            },
          ],
        },
        {
          heading: '2. Telescoping upper bound on any valid sum with top index $\\le k$',
          whyMove: 'Rewrite $F_n = F_{n+1} - F_{n-1}$ so the alternating-index sum $F_k + F_{k-2} + \\dots$ telescopes directly to $F_{k+1} - 1$.',
          lines: [
            {
              math: 'k \\ge 2 \\text{ even}:\\quad F_2 + F_4 + \\dots + F_k = (F_3 - F_1) + (F_5 - F_3) + \\dots + (F_{k+1} - F_{k-1}) = F_{k+1} - 1',
              reason: 'Even indices telescope in adjacent pairs using $F_1 = 1$.',
            },
            {
              math: 'k \\ge 3 \\text{ odd}:\\quad F_3 + F_5 + \\dots + F_k = (F_4 - F_2) + (F_6 - F_4) + \\dots + (F_{k+1} - F_{k-1}) = F_{k+1} - 1',
              reason: 'Odd indices telescope using $F_2 = 1$. Any valid sum $F_{m_1} + \\dots + F_{m_s}$ ($m_1 \\ge 2$, gaps $\\ge 2$, $m_s \\le k$) satisfies $m_{s-t} \\le k - 2t$, so monotonicity of $(F_n)_{n \\ge 2}$ bounds it by $F_{k+1} - 1 < F_{k+1}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Uniqueness by canceling common terms',
          whyMove: 'Strip away shared Fibonacci terms so the two reduced sums have disjoint indices; then the larger top index alone outweighs the entire other sum.',
          lines: [
            {
              math: '\\text{Cancel common terms} \\implies N\' = \\sum_{j=1}^{r} F_{k_j} = \\sum_{j=1}^{s} F_{m_j} > 0',
              reason: 'Neither side can be empty since every $F_n \\ge 1$, and disjoint index sets force distinct top indices $k_r \\neq m_s$.',
            },
            {
              math: '\\text{Assume } k_r > m_s \\implies k_r \\ge m_s + 1 \\implies N\' \\ge F_{k_r} \\ge F_{m_s + 1}',
              reason: 'The left sum is at least its single top term $F_{k_r} \\ge F_{m_s + 1}$.',
            },
            {
              math: 'N\' = \\sum_{j=1}^{s} F_{m_j} \\le F_{m_s + 1} - 1 < F_{m_s + 1} \\le N\' \\quad (\\bot)',
              reason: 'Step 2 bounds the right sum strictly below $F_{m_s + 1}$, contradicting $N\' \\ge F_{m_s + 1}$ and proving uniqueness.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm315-family',
        label: 'Unified Chapter 3 principle:',
        prompt: 'What single inequality links the uniqueness proofs of Base $b$ (Thm 3.1), Factorial Base (Thm 3.13), and Zeckendorf (Thm 3.15)?',
        answer: 'In all three systems, the maximal legal tail using smaller basis weights equals the next basis weight minus $1$: $(b - 1)\\sum_{i=0}^{k-1} b^i = b^k - 1$, $\\sum_{i=1}^{m} i \\cdot i! = (m + 1)! - 1$, and $\\sum F_{k - 2j} = F_{k+1} - 1$. Staying strictly below the next weight blocks every carry ambiguity.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why do we start Zeckendorf indices at $k_1 \\ge 2$ instead of $k_1 \\ge 1$, and what breaks if consecutive indices are allowed?',
      answer: 'Since $F_1 = F_2 = 1$, allowing $F_1$ lets $1$ be written as both $F_1$ and $F_2$ (and $4 = F_4 + F_1 = F_4 + F_2$). Allowing consecutive indices lets $F_{k+1}$ split into $F_k + F_{k-1}$, as in $13 = F_7 = F_6 + F_5$.',
    },
  },
};
