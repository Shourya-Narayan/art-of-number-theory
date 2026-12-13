import { gcd, mod, modInverse, isPrimeInt, primeFactorization, eulerPhi, carmichaelLambda, modPowInt } from '../numberTheory';

/** Ch. 5: Wilson's Inverse-Pairing Wheel */
export function computeWilsonPairs(p: number): {
  poles: [number, number];
  pairs: Array<[number, number]>;
} {
  const seen = new Set<number>([1, p - 1]);
  const pairs: Array<[number, number]> = [];
  for (let a = 2; a <= p - 2; a++) {
    if (seen.has(a)) continue;
    const inv = modInverse(a, p);
    if (inv > 0 && inv !== a) {
      seen.add(a);
      seen.add(inv);
      pairs.push([a, inv]);
    }
  }
  return { poles: [1, p - 1], pairs };
}

export function computeEulerLasso(a: number, n: number): {
  a: number;
  n: number;
  phiN: number;
  preperiod: number;
  period: number;
  tail: Array<{ k: number; val: number }>;
  cycle: Array<{ k: number; val: number }>;
  evalMod: (k: number) => number;
  reducedExp: (k: number) => number;
} {
  const phiN = eulerPhi(n);
  const seen = new Map<number, number>();
  const seq: number[] = [];
  let cur = 1 % n;
  let k = 0;

  while (!seen.has(cur)) {
    seen.set(cur, k);
    seq.push(cur);
    cur = (cur * a) % n;
    k++;
  }

  const preperiod = seen.get(cur)!;
  const period = k - preperiod;

  const tail = seq.slice(0, preperiod).map((val, idx) => ({ k: idx, val }));
  const cycle = seq.slice(preperiod).map((val, idx) => ({ k: preperiod + idx, val }));

  const evalMod = (exp: number): number => {
    if (exp < preperiod) return seq[exp];
    return seq[preperiod + ((exp - preperiod) % period)];
  };

  const reducedExp = (exp: number): number => {
    if (exp < phiN) return exp;
    return phiN + (exp % phiN);
  };

  return { a, n, phiN, preperiod, period, tail, cycle, evalMod, reducedExp };
}

function findPrimitiveRootModPrime(p: number): number {
  if (p === 2) return 1;
  const phi = p - 1;
  const facs = primeFactorization(phi);
  for (let g = 2; g < p; g++) {
    if (facs.every((f) => modPowInt(g, phi / f.p, p) !== 1)) {
      return g;
    }
  }
  return 2;
}

/** Ch. 5 (Thm 5.3 · Fig 5.1): Korselt's Criterion & Counter-Witness Generator */
export interface KorseltPrimeCheck {
  p: number;
  exp: number;
  pMinus1: number;
  dividesNMinus1: boolean;
  remainder: number;
}

export function computeKorseltCheck(nIn: number): {
  n: number;
  nMinus1: number;
  isComposite: boolean;
  isSquareFree: boolean;
  allDivide: boolean;
  isCarmichael: boolean;
  primeChecks: KorseltPrimeCheck[];
  witnessBase: number | null;
  witnessPowerModN: number | null;
  witnessReason: 'prime' | 'square-factor' | 'primitive-root-fail' | 'carmichael';
} {
  const n = Math.max(4, Math.round(nIn));
  const nMinus1 = n - 1;
  const isComposite = !isPrimeInt(n);
  const factors = primeFactorization(n);
  const isSquareFree = factors.every((f) => f.exp === 1);
  const primeChecks: KorseltPrimeCheck[] = factors.map((f) => ({
    p: f.p,
    exp: f.exp,
    pMinus1: f.p - 1,
    dividesNMinus1: nMinus1 % (f.p - 1) === 0,
    remainder: nMinus1 % (f.p - 1),
  }));
  const allDivide = primeChecks.every((c) => c.dividesNMinus1);

  if (!isComposite) {
    return {
      n,
      nMinus1,
      isComposite,
      isSquareFree,
      allDivide,
      isCarmichael: false,
      primeChecks,
      witnessBase: null,
      witnessPowerModN: null,
      witnessReason: 'prime',
    };
  }

  const sqFactor = factors.find((f) => f.exp >= 2);
  if (sqFactor) {
    // Witness a = 1 + n / p has gcd(a, n) = 1 and a^p ≡ 1 (mod n), yet p ∤ (n - 1)
    const a = 1 + Math.floor(n / sqFactor.p);
    return {
      n,
      nMinus1,
      isComposite,
      isSquareFree,
      allDivide,
      isCarmichael: false,
      primeChecks,
      witnessBase: a,
      witnessPowerModN: modPowInt(a, nMinus1, n),
      witnessReason: 'square-factor',
    };
  }

  const badDiv = primeChecks.find((c) => !c.dividesNMinus1);
  if (badDiv) {
    const p = badDiv.p;
    const g = findPrimitiveRootModPrime(p);
    const other = Math.floor(n / p);
    const invOther = modInverse(other, p);
    // CRT lift: a ≡ g (mod p), a ≡ 1 (mod n/p)
    const a = other === 1 ? g : mod(1 + (g - 1) * invOther * other, n);
    return {
      n,
      nMinus1,
      isComposite,
      isSquareFree,
      allDivide,
      isCarmichael: false,
      primeChecks,
      witnessBase: a,
      witnessPowerModN: modPowInt(a, nMinus1, n),
      witnessReason: 'primitive-root-fail',
    };
  }

  return {
    n,
    nMinus1,
    isComposite,
    isSquareFree,
    allDivide,
    isCarmichael: true,
    primeChecks,
    witnessBase: null,
    witnessPowerModN: null,
    witnessReason: 'carmichael',
  };
}

/** Ch. 5 (WE 5.18 · Fig 5.5): Euler / Carmichael Power Tower Collapse */
export interface PowerTowerTier {
  tier: number;
  base: number;
  modulus: number;
  phi: number;
  lambda: number;
  exactOrder: number;
  expValueModModulus: number;
  result: number;
}

function multOrder(aIn: number, modN: number): number {
  if (modN <= 1) return 1;
  const a = mod(aIn, modN);
  if (gcd(a, modN) !== 1) return 0;
  let cur = a;
  for (let k = 1; k <= modN; k++) {
    if (cur === 1) return k;
    cur = (cur * a) % modN;
  }
  return 0;
}

export function computeEulerPowerTower(
  basesIn: number[],
  modNIn: number
): {
  bases: number[];
  modN: number;
  tiers: PowerTowerTier[];
  finalValue: number;
  coprimeChain: boolean;
} {
  const modN = Math.max(2, Math.round(modNIn));
  const bases = basesIn.map((b) => Math.max(1, Math.round(b)));
  if (bases.length === 0) {
    return { bases: [], modN, tiers: [], finalValue: 1 % modN, coprimeChain: true };
  }

  // Build modulus ladder via working period (exactOrder if coprime, else phi) top-down
  const modLadder: number[] = [modN];
  let coprimeChain = true;
  for (let i = 0; i < bases.length - 1; i++) {
    const m = modLadder[i];
    const b = bases[i];
    if (gcd(b, m) !== 1) coprimeChain = false;
    const ord = multOrder(b, m);
    const phi = eulerPhi(m);
    const nextM = ord > 0 ? ord : phi;
    modLadder.push(Math.max(1, nextM));
  }

  const tierResults = new Array<number>(bases.length);
  tierResults[bases.length - 1] = mod(bases[bases.length - 1], modLadder[bases.length - 1]);

  for (let i = bases.length - 2; i >= 0; i--) {
    const expMod = tierResults[i + 1];
    const m = modLadder[i];
    const b = bases[i];
    if (gcd(b, m) === 1) {
      tierResults[i] = modPowInt(b, expMod, m);
    } else {
      // Lem 5.15 stabilization shift when base and tier modulus share a factor
      const exactSmall = i === bases.length - 2 && bases[i + 1] < modLadder[i + 1] ? bases[i + 1] : null;
      const effectiveExp = exactSmall !== null ? exactSmall : expMod + modLadder[i + 1];
      tierResults[i] = modPowInt(b, effectiveExp, m);
    }
  }

  const tiers: PowerTowerTier[] = bases.map((b, i) => {
    const m = modLadder[i];
    return {
      tier: i,
      base: b,
      modulus: m,
      phi: eulerPhi(m),
      lambda: carmichaelLambda(m),
      exactOrder: multOrder(b, m),
      expValueModModulus: i + 1 < tierResults.length ? tierResults[i + 1] : 1,
      result: tierResults[i],
    };
  });

  return {
    bases,
    modN,
    tiers,
    finalValue: tierResults[0],
    coprimeChain,
  };
}
