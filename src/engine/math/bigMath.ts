/** Shared BigInt arithmetic utilities used by Ch. 4 CRT and Ch. 8 ultrametric / Zsigmondy models. */

export function bigGcd(aIn: bigint, bIn: bigint): bigint {
  let a = aIn < 0n ? -aIn : aIn;
  let b = bIn < 0n ? -bIn : bIn;
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

export function bigModInv(aIn: bigint, mIn: bigint): bigint {
  let a = ((aIn % mIn) + mIn) % mIn;
  let b = mIn;
  let u = 1n;
  let v = 0n;
  while (b !== 0n) {
    const q = a / b;
    [a, b] = [b, a - q * b];
    [u, v] = [v, u - q * v];
  }
  return ((u % mIn) + mIn) % mIn;
}

export function solveBigCrt(residues: bigint[], moduli: bigint[]): { x: bigint; M: bigint } {
  const M = moduli.reduce((acc, m) => acc * m, 1n);
  let sum = 0n;
  for (let i = 0; i < moduli.length; i++) {
    const mi = moduli[i];
    const Mi = M / mi;
    const yi = bigModInv(Mi, mi);
    const ri = ((residues[i] % mi) + mi) % mi;
    sum = (sum + ri * Mi * yi) % M;
  }
  return { x: sum === 0n ? M : sum, M };
}

export function vpBig(valIn: bigint, p: number): number {
  if (valIn === 0n) return 99;
  let x = valIn < 0n ? -valIn : valIn;
  const bp = BigInt(p);
  let e = 0;
  while (x % bp === 0n) {
    x /= bp;
    e++;
  }
  return e;
}

export function distinctPrimeFactorsBig(valIn: bigint): number[] {
  let rem = valIn < 0n ? -valIn : valIn;
  const primes: number[] = [];
  if (rem < 2n) return primes;
  let d = 2n;
  while (d * d <= rem) {
    if (rem % d === 0n) {
      primes.push(Number(d));
      while (rem % d === 0n) rem /= d;
    }
    d = d === 2n ? 3n : d + 2n;
  }
  if (rem > 1n) primes.push(Number(rem));
  return primes;
}
