import { gcd, getDivisors, eulerPhi } from '../numberTheory';

/** Ch. 6 (Thm 6.9 · Fig 6.2): Coprime Divisor Tensor Bijection d1|m, d2|n <-> d1d2|mn */
export interface DivisorTensorCell {
  row: number;
  col: number;
  d1: number;
  d2: number;
  product: number;
  fD1: number;
  fD2: number;
  fProd: number;
}

export type MultiplicativeFuncId = 'one' | 'id' | 'phi';

function evalMultFunc(mode: MultiplicativeFuncId, n: number): number {
  if (mode === 'one') return 1;
  if (mode === 'id') return n;
  return eulerPhi(n);
}

export function computeDivisorTensor(
  mIn: number,
  nIn: number,
  mode: MultiplicativeFuncId = 'id'
): {
  m: number;
  n: number;
  mn: number;
  coprime: boolean;
  divsM: number[];
  divsN: number[];
  cells: DivisorTensorCell[];
  sumM: number;
  sumN: number;
  sumMN: number;
  isBijection: boolean;
} {
  const m = Math.max(1, Math.round(mIn));
  const n = Math.max(1, Math.round(nIn));
  const mn = m * n;
  const coprime = gcd(m, n) === 1;
  const divsM = getDivisors(m);
  const divsN = getDivisors(n);

  const cells: DivisorTensorCell[] = [];
  const seen = new Set<number>();
  for (let i = 0; i < divsM.length; i++) {
    for (let j = 0; j < divsN.length; j++) {
      const d1 = divsM[i];
      const d2 = divsN[j];
      const prod = d1 * d2;
      seen.add(prod);
      cells.push({
        row: i,
        col: j,
        d1,
        d2,
        product: prod,
        fD1: evalMultFunc(mode, d1),
        fD2: evalMultFunc(mode, d2),
        fProd: evalMultFunc(mode, prod),
      });
    }
  }

  const sumM = divsM.reduce((s, d) => s + evalMultFunc(mode, d), 0);
  const sumN = divsN.reduce((s, d) => s + evalMultFunc(mode, d), 0);
  const divsMN = getDivisors(mn);
  const sumMN = divsMN.reduce((s, d) => s + evalMultFunc(mode, d), 0);

  return {
    m,
    n,
    mn,
    coprime,
    divsM,
    divsN,
    cells,
    sumM,
    sumN,
    sumMN,
    isBijection: coprime && seen.size === divsM.length * divsN.length && seen.size === divsMN.length,
  };
}

/** Ch. 6 (Thm 6.10 · Fig 6.3): Reduced-Fraction Buckets for sum_{d|n} phi(d) = n */
export interface ReducedFractionEntry {
  rawNum: number;
  rawDen: number;
  num: number;
  den: number;
  g: number;
}

export interface TotientBucket {
  d: number;
  g: number;
  phiD: number;
  fractions: ReducedFractionEntry[];
}

export function computeTotientBuckets(nIn: number): {
  n: number;
  buckets: TotientBucket[];
  totalFractions: number;
  sumPhiD: number;
} {
  const n = Math.max(2, Math.round(nIn));
  const divs = getDivisors(n);
  const map = new Map<number, ReducedFractionEntry[]>();
  for (const d of divs) map.set(d, []);

  for (let k = 1; k <= n; k++) {
    const g = gcd(k, n);
    const num = k / g;
    const den = n / g;
    map.get(den)?.push({ rawNum: k, rawDen: n, num, den, g });
  }

  const buckets: TotientBucket[] = divs.map((d) => ({
    d,
    g: n / d,
    phiD: eulerPhi(d),
    fractions: map.get(d) ?? [],
  }));

  const sumPhiD = buckets.reduce((acc, b) => acc + b.phiD, 0);
  return {
    n,
    buckets,
    totalFractions: buckets.reduce((acc, b) => acc + b.fractions.length, 0),
    sumPhiD,
  };
}
