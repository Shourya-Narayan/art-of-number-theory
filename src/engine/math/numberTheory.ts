/** Pure number theory algorithms (Euclid, valuations, arithmetic functions, reciprocity, continued fractions). */

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

export function lcm(a: number, b: number): number {
  const g = gcd(a, b);
  return g === 0 ? 0 : Math.abs(Math.trunc(a) / g) * Math.abs(Math.trunc(b));
}

export function mod(n: number, m: number): number {
  if (m === 0) return 0;
  return ((n % m) + m) % m;
}

export function modInverse(a: number, m: number): number {
  const modM = Math.trunc(m);
  if (modM <= 1) return -1;
  let oldR = mod(Math.trunc(a), modM);
  let r = modM;
  let oldS = 1;
  let s = 0;
  while (r !== 0) {
    const q = Math.floor(oldR / r);
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
  }
  if (oldR !== 1) return -1;
  return mod(oldS, modM);
}

export function extendedGcd(a: number, b: number): { g: number; x: number; y: number } {
  let oldR = Math.trunc(a);
  let r = Math.trunc(b);
  let oldS = 1;
  let s = 0;
  let oldT = 0;
  let t = 1;
  while (r !== 0) {
    const q = Math.trunc(oldR / r);
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
    [oldT, t] = [t, oldT - q * t];
  }
  if (oldR < 0) {
    return { g: -oldR, x: -oldS, y: -oldT };
  }
  return { g: oldR, x: oldS, y: oldT };
}

export function vp(n: number, p: number): number {
  let x = Math.abs(Math.trunc(n));
  if (x === 0 || p < 2) return 0;
  let e = 0;
  while (x % p === 0) {
    x /= p;
    e++;
  }
  return e;
}

export function isBinomOdd(n: number, k: number): boolean {
  if (k < 0 || k > n) return false;
  return (k & ~n) === 0;
}

export function popcount(n: number): number {
  let x = Math.max(0, Math.trunc(n));
  let c = 0;
  while (x > 0) {
    c += x & 1;
    x >>>= 1;
  }
  return c;
}

/** Ch. 6: Hasse Divisor Lattice & Möbius function */
export function mobius(n: number): number {
  let x = Math.abs(Math.trunc(n));
  if (x === 0) return 0;
  if (x === 1) return 1;
  let primeCount = 0;
  for (let p = 2; p * p <= x; p++) {
    if (x % p === 0) {
      let exp = 0;
      while (x % p === 0) {
        x /= p;
        exp++;
      }
      if (exp > 1) return 0;
      primeCount++;
    }
  }
  if (x > 1) primeCount++;
  return primeCount % 2 === 0 ? 1 : -1;
}

export function getDivisors(n: number): number[] {
  const divs: number[] = [];
  const absN = Math.abs(Math.trunc(n));
  for (let d = 1; d * d <= absN; d++) {
    if (absN % d === 0) {
      divs.push(d);
      if (d * d !== absN) divs.push(absN / d);
    }
  }
  return divs.sort((a, b) => a - b);
}

export function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return true;
}

export function getHasseEdges(divisors: number[]): Array<[number, number]> {
  const edges: Array<[number, number]> = [];
  for (let i = 0; i < divisors.length; i++) {
    for (let j = i + 1; j < divisors.length; j++) {
      const u = divisors[i];
      const v = divisors[j];
      if (v % u === 0 && isPrime(v / u)) {
        edges.push([u, v]);
      }
    }
  }
  return edges;
}

export function isPrimeInt(n: number): boolean {
  if (n < 2) return false;
  if (n === 2 || n === 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

export interface PrimePower {
  p: number;
  exp: number;
}

export function primeFactorization(nIn: number): PrimePower[] {
  let rem = Math.abs(Math.trunc(nIn));
  const out: PrimePower[] = [];
  if (rem < 2) return out;
  for (let d = 2; d * d <= rem; d = d === 2 ? 3 : d + 2) {
    if (rem % d === 0) {
      let exp = 0;
      while (rem % d === 0) {
        rem /= d;
        exp++;
      }
      out.push({ p: d, exp });
    }
  }
  if (rem > 1) out.push({ p: rem, exp: 1 });
  return out;
}

export function eulerPhi(n: number): number {
  let result = n;
  let temp = n;
  for (let p = 2; p * p <= temp; p++) {
    if (temp % p === 0) {
      while (temp % p === 0) temp /= p;
      result -= Math.floor(result / p);
    }
  }
  if (temp > 1) result -= Math.floor(result / temp);
  return result;
}

export function carmichaelLambda(n: number): number {
  let x = Math.trunc(n);
  if (x <= 1) return 1;
  let result = 1;
  let e2 = 0;
  while (x % 2 === 0) {
    x /= 2;
    e2++;
  }
  if (e2 === 2) result = lcm(result, 2);
  else if (e2 >= 3) result = lcm(result, 1 << (e2 - 2));

  for (let p = 3; p * p <= x; p += 2) {
    if (x % p === 0) {
      let pk = 1;
      while (x % p === 0) {
        x /= p;
        pk *= p;
      }
      const lamPk = (pk / p) * (p - 1);
      result = lcm(result, lamPk);
    }
  }
  if (x > 1) {
    result = lcm(result, x - 1);
  }
  return result;
}

/** Ch. 8: General base-p Legendre & Kummer helpers */
export function digitSumBaseP(n: number, p: number): number {
  let x = Math.max(0, Math.trunc(n));
  let sum = 0;
  while (x > 0) {
    sum += x % p;
    x = Math.floor(x / p);
  }
  return sum;
}

export function jacobiSymbol(aIn: number, nIn: number): -1 | 0 | 1 {
  let n = Math.trunc(nIn);
  if (n <= 0 || n % 2 === 0) {
    throw new Error('Jacobi symbol requires a positive odd modulus n.');
  }
  let a = mod(Math.trunc(aIn), n);
  let result: -1 | 1 = 1;
  while (a !== 0) {
    while (a % 2 === 0) {
      a /= 2;
      const nMod8 = n % 8;
      if (nMod8 === 3 || nMod8 === 5) result = (result === 1 ? -1 : 1);
    }
    [a, n] = [n, a];
    if (a % 4 === 3 && n % 4 === 3) result = (result === 1 ? -1 : 1);
    a %= n;
  }
  return n === 1 ? result : 0;
}

export function computeContinuedFractionSqrt(d: number): {
  d: number;
  a0: number;
  period: number[];
  periodLength: number;
  fundamentalPell: [number, number];
  negativePell: [number, number] | null;
} {
  const a0 = Math.floor(Math.sqrt(d));
  if (a0 * a0 === d) {
    throw new Error('d must be nonsquare.');
  }
  let m = 0;
  let den = 1;
  let a = a0;
  const period: number[] = [];
  while (true) {
    m = den * a - m;
    den = (d - m * m) / den;
    a = Math.floor((a0 + m) / den);
    period.push(a);
    if (a === 2 * a0) break;
  }
  const L = period.length;
  // Compute convergent p_{k}/q_{k} where k = L - 1 gives (-1)^L, and k = 2L - 1 gives +1 if L odd
  const evalConv = (steps: number): [number, number] => {
    let pPrev2 = 0, pPrev1 = 1;
    let qPrev2 = 1, qPrev1 = 0;
    for (let i = 0; i <= steps; i++) {
      const ai = i === 0 ? a0 : period[(i - 1) % L];
      const pi = ai * pPrev1 + pPrev2;
      const qi = ai * qPrev1 + qPrev2;
      pPrev2 = pPrev1; pPrev1 = pi;
      qPrev2 = qPrev1; qPrev1 = qi;
    }
    return [pPrev1, qPrev1];
  };
  if (L % 2 === 1) {
    const neg = evalConv(L - 1);
    const pos = evalConv(2 * L - 1);
    return { d, a0, period, periodLength: L, fundamentalPell: pos, negativePell: neg };
  }
  const pos = evalConv(L - 1);
  return { d, a0, period, periodLength: L, fundamentalPell: pos, negativePell: null };
}

export function modPowInt(base: number, exp: number, modN: number): number {
  if (modN <= 1) return 0;
  let result = 1 % modN;
  let b = mod(base, modN);
  let e = Math.max(0, Math.trunc(exp));
  while (e > 0) {
    if ((e & 1) === 1) result = Number((BigInt(result) * BigInt(b)) % BigInt(modN));
    b = Number((BigInt(b) * BigInt(b)) % BigInt(modN));
    e = Math.floor(e / 2);
  }
  return result;
}
