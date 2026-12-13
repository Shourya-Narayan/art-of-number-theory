import { clamp } from '../core';
import { popcount, isPrimeInt, digitSumBaseP } from '../numberTheory';
import { bigGcd, vpBig, distinctPrimeFactorsBig } from '../bigMath';

/** Ch. 8: Legendre Layer-Cake & Kummer carries (p=2) */
export function computeLegendreBase2(n: number): {
  layers: Array<{ power: number; count: number; multiples: number[] }>;
  total: number;
  digitSum: number;
  carriesHalf: number;
} {
  const layers: Array<{ power: number; count: number; multiples: number[] }> = [];
  let power = 2;
  let total = 0;
  while (power <= n) {
    const count = Math.floor(n / power);
    const multiples: number[] = [];
    for (let m = power; m <= n; m += power) multiples.push(m);
    layers.push({ power, count, multiples });
    total += count;
    power *= 2;
  }
  const digitSum = popcount(n);
  // Carries when adding k + (n-k) in base 2 for k = floor(n/2)
  const k = Math.floor(n / 2);
  const m = n - k;
  let carriesHalf = 0;
  let carry = 0;
  let a = k;
  let b = m;
  while (a > 0 || b > 0 || carry > 0) {
    const sum = (a & 1) + (b & 1) + carry;
    carry = sum >= 2 ? 1 : 0;
    if (carry) carriesHalf++;
    a >>>= 1;
    b >>>= 1;
  }
  return { layers, total, digitSum, carriesHalf };
}

export function computeLegendreBaseP(n: number, p: number): {
  n: number;
  p: number;
  layers: Array<{ power: number; count: number; multiples: number[] }>;
  total: number;
  digitSum: number;
  digits: string;
} {
  const N = Math.max(1, Math.round(n));
  const P = Math.max(2, Math.round(p));
  const layers: Array<{ power: number; count: number; multiples: number[] }> = [];
  let power = P;
  let total = 0;
  while (power <= N) {
    const count = Math.floor(N / power);
    const multiples: number[] = [];
    for (let m = power; m <= N; m += power) multiples.push(m);
    layers.push({ power, count, multiples });
    total += count;
    power *= P;
  }
  return {
    n: N,
    p: P,
    layers,
    total,
    digitSum: digitSumBaseP(N, P),
    digits: N.toString(P),
  };
}

export function computeKummerCarries(m: number, k: number, p: number): {
  m: number;
  k: number;
  n: number;
  p: number;
  digitsK: number[];
  digitsRest: number[];
  digitsSum: number[];
  carries: number[];
  totalCarries: number;
} {
  const N = Math.max(0, Math.round(m));
  const K = clamp(Math.round(k), 0, N);
  const R = N - K;
  const P = Math.max(2, Math.round(p));
  const digitsK: number[] = [];
  const digitsRest: number[] = [];
  const digitsSum: number[] = [];
  const carries: number[] = [];
  let a = K;
  let b = R;
  let carry = 0;
  let totalCarries = 0;
  while (a > 0 || b > 0 || carry > 0) {
    const da = a % P;
    const db = b % P;
    const s = da + db + carry;
    const nextCarry = s >= P ? 1 : 0;
    digitsK.push(da);
    digitsRest.push(db);
    digitsSum.push(s % P);
    carries.push(nextCarry);
    totalCarries += nextCarry;
    carry = nextCarry;
    a = Math.floor(a / P);
    b = Math.floor(b / P);
  }
  if (digitsK.length === 0) {
    digitsK.push(0);
    digitsRest.push(0);
    digitsSum.push(0);
    carries.push(0);
  }
  return {
    m: N,
    k: K,
    n: R,
    p: P,
    digitsK,
    digitsRest,
    digitsSum,
    carries,
    totalCarries,
  };
}

/** Ch. 8 (Lem 8.4 · Fig 8.1): Ultrametric Unique Minimum Principle vs Tie */
export interface UltrametricTerm {
  label: string;
  num: number;
  den: number;
  vpVal: number;
  isUniqueMin: boolean;
}

export function computeUltrametricOddHarmonic(
  mIn: number,
  pIn = 3
): {
  m: number;
  p: number;
  terms: UltrametricTerm[];
  minVp: number;
  minIndices: number[];
  hasUniqueMin: boolean;
  sumNumStr: string;
  sumDenStr: string;
  sumVp: number;
} {
  const m = Math.max(2, Math.min(10, Math.round(mIn)));
  const p = isPrimeInt(pIn) && pIn >= 3 ? Math.round(pIn) : 3;

  let lcmDen = 1n;
  const dens: number[] = [];
  for (let k = 1; k <= m; k++) {
    const d = 2 * k - 1;
    dens.push(d);
    const bd = BigInt(d);
    lcmDen = (lcmDen * bd) / bigGcd(lcmDen, bd);
  }

  let totalNum = 0n;
  for (const d of dens) totalNum += lcmDen / BigInt(d);
  const g = bigGcd(totalNum, lcmDen);
  totalNum /= g;
  const reducedDen = lcmDen / g;

  const vpVals = dens.map((d) => {
    let e = 0;
    let x = d;
    while (x % p === 0) {
      x /= p;
      e++;
    }
    return -e;
  });
  const minVp = Math.min(...vpVals);
  const minIndices = vpVals.map((v, i) => (v === minVp ? i : -1)).filter((i) => i >= 0);
  const hasUniqueMin = minIndices.length === 1;

  const terms: UltrametricTerm[] = dens.map((d, i) => ({
    label: d === 1 ? '1' : `1/${d}`,
    num: 1,
    den: d,
    vpVal: vpVals[i],
    isUniqueMin: hasUniqueMin && i === minIndices[0],
  }));

  return {
    m,
    p,
    terms,
    minVp,
    minIndices,
    hasUniqueMin,
    sumNumStr: totalNum.toString(),
    sumDenStr: reducedDen.toString(),
    sumVp: vpBig(totalNum, p) - vpBig(reducedDen, p),
  };
}

/** Ch. 8 (Thm 8.11 · Fig 8.6): Zsigmondy Primitive Prime Birth Chart */
export interface ZsigmondyRow {
  n: number;
  valStr: string;
  primes: Array<{ p: number; isPrimitive: boolean }>;
  isException: boolean;
}

export function computeZsigmondyChart(
  aIn: number,
  bIn: number,
  isSum: boolean,
  maxNIn = 8
): {
  a: number;
  b: number;
  isSum: boolean;
  rows: ZsigmondyRow[];
} {
  const a = Math.max(2, Math.round(aIn));
  const b = Math.max(1, Math.min(a - 1, Math.round(bIn)));
  const maxN = Math.max(2, Math.min(10, Math.round(maxNIn)));
  const seenPrimes = new Set<number>();
  const rows: ZsigmondyRow[] = [];

  for (let n = 1; n <= maxN; n++) {
    const ba = BigInt(a) ** BigInt(n);
    const bb = BigInt(b) ** BigInt(n);
    const val = isSum ? ba + bb : ba - bb;
    const facs = val > 1n ? distinctPrimeFactorsBig(val) : [];
    const primes = facs.map((p) => ({
      p,
      isPrimitive: n >= 2 && !seenPrimes.has(p),
    }));
    for (const p of facs) seenPrimes.add(p);

    const hasPrim = primes.some((pr) => pr.isPrimitive);
    const isException = n >= 2 && !hasPrim;
    rows.push({
      n,
      valStr: val.toString(),
      primes,
      isException,
    });
  }

  return { a, b, isSum, rows };
}
