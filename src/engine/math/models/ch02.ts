import { gcd, vp, isPrimeInt, primeFactorization, type PrimePower } from '../numberTheory';

export interface PadicTower {
  p: number;
  va: number;
  vb: number;
  minV: number;
  maxV: number;
}

export function computePadicTowers(a: number, b: number, primes = [2, 3, 5, 7]): PadicTower[] {
  return primes.map((p) => {
    const va = vp(a, p);
    const vb = vp(b, p);
    return { p, va, vb, minV: Math.min(va, vb), maxV: Math.max(va, vb) };
  });
}

export interface Mod30Slot {
  val: number;
  residue: number;
  status: 'div2' | 'div3' | 'div5' | 'prime' | 'coprime-composite';
  coprime30: boolean;
  isPrime: boolean;
}

export function computeMod30Wheel(n: number): {
  n: number;
  items: Mod30Slot[];
  div2Count: number;
  div3OnlyCount: number;
  div5OnlyCount: number;
  coprimeCount: number;
  primeCount: number;
  coprimeSurvivors: number[];
  primeSurvivors: number[];
} {
  const start = Math.max(1, Math.round(n)) + 5; // n+6 .. n+35
  const items: Mod30Slot[] = [];
  let div2Count = 0;
  let div3OnlyCount = 0;
  let div5OnlyCount = 0;
  const coprimeSurvivors: number[] = [];
  const primeSurvivors: number[] = [];

  for (let k = 1; k <= 30; k++) {
    const val = start + k;
    const residue = val % 30;
    const isP = isPrimeInt(val);
    let status: Mod30Slot['status'];
    if (val % 2 === 0) {
      status = 'div2';
      div2Count++;
    } else if (val % 3 === 0) {
      status = 'div3';
      div3OnlyCount++;
    } else if (val % 5 === 0) {
      status = 'div5';
      div5OnlyCount++;
    } else if (isP) {
      status = 'prime';
      coprimeSurvivors.push(val);
      primeSurvivors.push(val);
    } else {
      status = 'coprime-composite';
      coprimeSurvivors.push(val);
    }

    items.push({
      val,
      residue,
      status,
      coprime30: gcd(val, 30) === 1,
      isPrime: isP,
    });
  }

  return {
    n: Math.max(1, Math.round(n)),
    items,
    div2Count,
    div3OnlyCount,
    div5OnlyCount,
    coprimeCount: coprimeSurvivors.length,
    primeCount: primeSurvivors.length,
    coprimeSurvivors,
    primeSurvivors,
  };
}

export interface EuclidFactorInfo extends PrimePower {
  isNew: boolean;
}

export function computeEuclidPrimorial(primesIn: number[]): {
  primes: number[];
  primorial: number;
  shifted: number;
  isPrime: boolean;
  remainders: Array<{ p: number; rem: number }>;
  factors: EuclidFactorInfo[];
  smallestNewPrime: number;
} {
  const primes = primesIn.length ? [...primesIn] : [2];
  let primorial = 1;
  for (const p of primes) primorial *= p;
  const shifted = primorial + 1;
  const remainders = primes.map((p) => ({ p, rem: shifted % p }));
  const listed = new Set(primes);
  const rawFactors = primeFactorization(shifted);
  const factors: EuclidFactorInfo[] = rawFactors.map((f) => ({
    ...f,
    isNew: !listed.has(f.p),
  }));
  return {
    primes,
    primorial,
    shifted,
    isPrime: factors.length === 1 && factors[0].exp === 1,
    remainders,
    factors,
    smallestNewPrime: factors[0]?.p ?? shifted,
  };
}

export type DivisorCellCategory =
  | 'center'
  | 'proper-n'
  | 'below-nondiv'
  | 'above-mirrored'
  | 'upper-ge';

export interface DivisorGridCell {
  x: number;
  y: number;
  twinX: number;
  twinY: number;
  dividesN: boolean;
  relation: 'less' | 'equal' | 'greater';
  category: DivisorCellCategory;
  val: number;
}

export function computeDivisorInvolutionGrid(
  aIn: number,
  bIn: number,
  p = 2,
  q = 3
): {
  p: number;
  q: number;
  a: number;
  b: number;
  nVal: number;
  tauN2: number;
  tauN: number;
  lessThanN: number;
  properDivisorsOfN: number;
  targetCount: number;
  cells: DivisorGridCell[];
} {
  const a = Math.max(1, Math.min(4, Math.round(aIn)));
  const b = Math.max(1, Math.min(4, Math.round(bIn)));
  const logP = Math.log(p);
  const logQ = Math.log(q);
  const cells: DivisorGridCell[] = [];

  for (let x = 0; x <= 2 * a; x++) {
    for (let y = 0; y <= 2 * b; y++) {
      const twinX = 2 * a - x;
      const twinY = 2 * b - y;
      const dividesN = x <= a && y <= b;
      let relation: DivisorGridCell['relation'];
      if (x === a && y === b) {
        relation = 'equal';
      } else {
        const diff = (x - a) * logP + (y - b) * logQ;
        relation = diff < 0 ? 'less' : 'greater';
      }

      let category: DivisorCellCategory;
      if (relation === 'equal') {
        category = 'center';
      } else if (dividesN) {
        category = 'proper-n';
      } else if (relation === 'less') {
        category = 'below-nondiv';
      } else if (x < a || y < b) {
        category = 'above-mirrored';
      } else {
        category = 'upper-ge';
      }

      cells.push({
        x,
        y,
        twinX,
        twinY,
        dividesN,
        relation,
        category,
        val: p ** x * q ** y,
      });
    }
  }

  const tauN2 = (2 * a + 1) * (2 * b + 1);
  const tauN = (a + 1) * (b + 1);
  return {
    p,
    q,
    a,
    b,
    nVal: p ** a * q ** b,
    tauN2,
    tauN,
    lessThanN: (tauN2 - 1) / 2,
    properDivisorsOfN: tauN - 1,
    targetCount: a * b,
    cells,
  };
}

function binomExact(n: number, k: number): number {
  const kk = Math.min(k, n - k);
  let res = 1;
  for (let i = 1; i <= kk; i++) {
    res = Math.round((res * (n - kk + i)) / i);
  }
  return res;
}

function primorialUpTo(n: number): { primorial: number; primes: number[] } {
  const primes: number[] = [];
  let prod = 1;
  for (let i = 2; i <= n; i++) {
    if (isPrimeInt(i)) {
      primes.push(i);
      prod *= i;
    }
  }
  return { primorial: prod, primes };
}

export function computeChebyshevStage(nIn: number): {
  n: number;
  isOdd: boolean;
  m: number;
  primorialN: number;
  bound4n: number;
  primesUpToN: number[];
  leftCutoff: number;
  leftPrimorial: number;
  leftBound: number;
  midPrimes: number[];
  midPrimeProd: number;
  centralBinom: number;
  binomialQuotient: number;
  pow4m: number;
  rowSum2m1: number;
  history: Array<{ k: number; pK: number; bound4k: number; isNewPrime: boolean }>;
} {
  const n = Math.max(1, Math.min(13, Math.round(nIn)));
  const isOdd = n >= 3 && n % 2 === 1;
  const m = isOdd ? (n - 1) / 2 : Math.floor(n / 2);

  const full = primorialUpTo(n);
  const leftCutoff = isOdd ? m + 1 : Math.max(1, n - 1);
  const left = primorialUpTo(leftCutoff);

  const midPrimes = isOdd ? full.primes.filter((p) => p > m + 1) : [];
  const midPrimeProd = midPrimes.reduce((acc, p) => acc * p, 1);
  const centralBinom = isOdd ? binomExact(2 * m + 1, m) : 1;

  const history: Array<{ k: number; pK: number; bound4k: number; isNewPrime: boolean }> = [];
  let running = 1;
  for (let k = 1; k <= n; k++) {
    const newP = isPrimeInt(k);
    if (newP) running *= k;
    history.push({
      k,
      pK: running,
      bound4k: 4 ** k,
      isNewPrime: newP,
    });
  }

  return {
    n,
    isOdd,
    m,
    primorialN: full.primorial,
    bound4n: 4 ** n,
    primesUpToN: full.primes,
    leftCutoff,
    leftPrimorial: left.primorial,
    leftBound: 4 ** leftCutoff,
    midPrimes,
    midPrimeProd,
    centralBinom,
    binomialQuotient: Math.round(centralBinom / Math.max(1, midPrimeProd)),
    pow4m: 4 ** m,
    rowSum2m1: 2 ** (2 * m + 1),
    history,
  };
}

export interface TelescopeStepFactor {
  prime: number;
  exp: number;
  num: number;
  den: number;
}

export interface TelescopeLevel {
  targetK: number;
  m: number;
  nextU: number;
  a: number;
  blockRatioNum: number;
  blockRatioDen: number;
  factors: TelescopeStepFactor[];
}

const SMALL_PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];

export function computeDivisorTelescope(kIn: number): {
  k: number;
  levels: TelescopeLevel[];
  terms: TelescopeStepFactor[];
  tauN2RatioCheck: number;
} {
  let k = Math.max(1, Math.round(kIn));
  if (k % 2 === 0) k += 1;

  const levels: TelescopeLevel[] = [];
  const terms: TelescopeStepFactor[] = [];
  let primeCursor = 0;
  let cur = k;

  while (cur > 1) {
    const m = vp(cur + 1, 2);
    const nextU = (cur + 1) / (1 << m);
    const a = ((1 << m) - 1) * nextU - 1;
    const factors: TelescopeStepFactor[] = [];

    for (let j = 0; j < m; j++) {
      const exp = a * (1 << j);
      const prime = SMALL_PRIMES[primeCursor % SMALL_PRIMES.length];
      primeCursor++;
      const factor: TelescopeStepFactor = {
        prime,
        exp,
        num: 2 * exp + 1,
        den: exp + 1,
      };
      factors.push(factor);
      terms.push(factor);
    }

    const g = gcd(cur, nextU);
    levels.push({
      targetK: cur,
      m,
      nextU,
      a,
      blockRatioNum: cur / g,
      blockRatioDen: nextU / g,
      factors,
    });
    cur = nextU;
  }

  let prodNum = 1;
  let prodDen = 1;
  for (const term of terms) {
    prodNum *= term.num;
    prodDen *= term.den;
    const g = gcd(prodNum, prodDen);
    prodNum /= g;
    prodDen /= g;
  }

  return {
    k,
    levels,
    terms,
    tauN2RatioCheck: prodDen === 1 ? prodNum : prodNum / prodDen,
  };
}

