import { gcd, mod, isPrimeInt } from '../numberTheory';
import { bigGcd, solveBigCrt } from '../bigMath';

/** Ch. 4: CRT Grid Z/15Z ≅ Z/5Z × Z/3Z */
export function computeCRT15(x: number): {
  x: number;
  a: number; // x mod 5
  b: number; // x mod 3
  reconstructed: number;
} {
  const xMod = mod(Math.round(x), 15);
  const a = xMod % 5;
  const b = xMod % 3;
  // e_5 = 6 ≡ (1, 0), e_3 = 10 ≡ (0, 1)
  const reconstructed = mod(6 * a + 10 * b, 15);
  return { x: xMod, a, b, reconstructed };
}

/** Ch. 4 (Fig 4.2 · Lem 4.9): Equal Sets scaling map x -> a*x (mod m) */
export function computeEqualSetsMap(a: number, m: number): {
  a: number;
  m: number;
  d: number;
  isBijection: boolean;
  mapping: Array<{ x: number; y: number }>;
  image: number[];
  fiberSize: number;
} {
  const modM = Math.max(1, Math.round(m));
  const d = gcd(a, modM);
  const mapping: Array<{ x: number; y: number }> = [];
  const imgSet = new Set<number>();
  for (let x = 0; x < modM; x++) {
    const y = mod(a * x, modM);
    mapping.push({ x, y });
    imgSet.add(y);
  }
  return {
    a,
    m: modM,
    d,
    isBijection: d === 1,
    mapping,
    image: [...imgSet].sort((u, v) => u - v),
    fiberSize: d,
  };
}

/** Ch. 4 (Thm 4.16): Hensel Lifting Tree for P(x) = x^2 - c modulo p^k */
export interface HenselNode {
  k: number;
  modulus: number;
  root: number;
  parentRoot: number | null;
  pVal: number;
  deriv: number;
  isSimple: boolean;
  status: 'unique-lift' | 'singular-branch' | 'dead-singular';
  tValues: number[];
  children: number[];
}

export function computeHenselLiftTree(
  cIn: number,
  pIn: number,
  maxKIn = 4
): {
  c: number;
  p: number;
  maxK: number;
  levels: HenselNode[][];
  allNodes: HenselNode[];
} {
  const p = isPrimeInt(pIn) ? Math.round(pIn) : 7;
  const maxK = Math.max(2, Math.min(4, Math.round(maxKIn)));
  const c = Math.trunc(cIn);

  const level1: HenselNode[] = [];
  for (let r = 0; r < p; r++) {
    const pVal = r * r - c;
    if (mod(pVal, p) === 0) {
      const deriv = 2 * r;
      const isSimple = mod(deriv, p) !== 0;
      const tValues: number[] = [];
      for (let t = 0; t < p; t++) {
        const cand = r + t * p;
        if (mod(cand * cand - c, p * p) === 0) tValues.push(t);
      }
      const status: HenselNode['status'] = isSimple
        ? 'unique-lift'
        : tValues.length > 0
          ? 'singular-branch'
          : 'dead-singular';
      level1.push({
        k: 1,
        modulus: p,
        root: r,
        parentRoot: null,
        pVal,
        deriv,
        isSimple,
        status,
        tValues,
        children: tValues.map((t) => r + t * p),
      });
    }
  }

  const levels: HenselNode[][] = [level1];
  for (let k = 2; k <= maxK; k++) {
    const prev = levels[levels.length - 1];
    const pk = Math.pow(p, k);
    const nextMod = pk * p;
    const curLevel: HenselNode[] = [];
    for (const parent of prev) {
      for (const root of parent.children) {
        const pVal = root * root - c;
        const deriv = 2 * root;
        const isSimple = mod(deriv, p) !== 0;
        const tValues: number[] = [];
        if (k < maxK) {
          for (let t = 0; t < p; t++) {
            const cand = root + t * pk;
            if (mod(cand * cand - c, nextMod) === 0) tValues.push(t);
          }
        } else {
          // Inspect one lookahead step to distinguish dying singular leaves
          for (let t = 0; t < p; t++) {
            const cand = root + t * pk;
            if (mod(cand * cand - c, nextMod) === 0) tValues.push(t);
          }
        }
        const status: HenselNode['status'] = isSimple
          ? 'unique-lift'
          : tValues.length > 0
            ? 'singular-branch'
            : 'dead-singular';
        curLevel.push({
          k,
          modulus: pk,
          root,
          parentRoot: parent.root,
          pVal,
          deriv,
          isSimple,
          status,
          tValues,
          children: tValues.map((t) => root + t * pk),
        });
      }
    }
    levels.push(curLevel);
  }

  return {
    c,
    p,
    maxK,
    levels,
    allNodes: levels.flat(),
  };
}

const CRT_GRID_PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53];

/** Ch. 4 (L3.3 · Fig 4.5): USAMO 1995 CRT Invisible n x n Lattice Square */
export interface CrtLatticeCell {
  row: number;
  col: number;
  prime: number;
  rowValStr: string;
  colValStr: string;
  gcdAtLeastP: boolean;
  exactGcdMin: number;
}

export function computeCrtLatticeBlock(
  nIn: number,
  shuffled = false
): {
  n: number;
  primes: number[][];
  rowProducts: bigint[];
  colProducts: bigint[];
  x0: bigint;
  y0: bigint;
  modulusX: bigint;
  modulusY: bigint;
  cells: CrtLatticeCell[];
  allNonCoprime: boolean;
} {
  const n = Math.max(2, Math.min(4, Math.round(nIn)));
  const pool = CRT_GRID_PRIMES.slice(0, n * n);
  const perm = shuffled && n === 2 ? [2, 7, 5, 3] : shuffled && n === 3 ? [2, 11, 5, 17, 3, 23, 7, 13, 19] : pool;

  const primes: number[][] = [];
  for (let i = 0; i < n; i++) {
    primes.push(perm.slice(i * n, (i + 1) * n));
  }

  const rowProducts: bigint[] = [];
  const rowRes: bigint[] = [];
  for (let i = 0; i < n; i++) {
    const prod = primes[i].reduce((acc, p) => acc * BigInt(p), 1n);
    rowProducts.push(prod);
    rowRes.push(BigInt(-(i + 1)));
  }

  const colProducts: bigint[] = [];
  const colRes: bigint[] = [];
  for (let j = 0; j < n; j++) {
    let prod = 1n;
    for (let i = 0; i < n; i++) prod *= BigInt(primes[i][j]);
    colProducts.push(prod);
    colRes.push(BigInt(-(j + 1)));
  }

  const { x: x0, M: modulusX } = solveBigCrt(rowRes, rowProducts);
  const { x: y0, M: modulusY } = solveBigCrt(colRes, colProducts);

  const cells: CrtLatticeCell[] = [];
  let allNonCoprime = true;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const rx = x0 + BigInt(i + 1);
      const cy = y0 + BigInt(j + 1);
      const g = bigGcd(rx, cy);
      const p = primes[i][j];
      const ok = rx % BigInt(p) === 0n && cy % BigInt(p) === 0n && g >= BigInt(p);
      if (!ok) allNonCoprime = false;
      cells.push({
        row: i,
        col: j,
        prime: p,
        rowValStr: rx.toString(),
        colValStr: cy.toString(),
        gcdAtLeastP: ok,
        exactGcdMin: g > 999999n ? p : Number(g),
      });
    }
  }

  return {
    n,
    primes,
    rowProducts,
    colProducts,
    x0,
    y0,
    modulusX,
    modulusY,
    cells,
    allNonCoprime,
  };
}
