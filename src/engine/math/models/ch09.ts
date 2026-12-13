import { mod, isPrimeInt } from '../numberTheory';

/** Ch. 9: Eisenstein Lattice for Quadratic Reciprocity */
export function computeEisensteinQR(p: number, q: number): {
  halfP: number;
  halfQ: number;
  muQP: number; // sum_{x=1}^{(p-1)/2} floor(q*x/p)
  muPQ: number; // sum_{y=1}^{(q-1)/2} floor(p*y/q)
  totalPts: number;
  sign: 1 | -1;
} {
  const halfP = (p - 1) / 2;
  const halfQ = (q - 1) / 2;
  let muQP = 0;
  for (let x = 1; x <= halfP; x++) muQP += Math.floor((q * x) / p);
  let muPQ = 0;
  for (let y = 1; y <= halfQ; y++) muPQ += Math.floor((p * y) / q);
  const totalPts = halfP * halfQ;
  const sign: 1 | -1 = totalPts % 2 === 0 ? 1 : -1;
  return { halfP, halfQ, muQP, muPQ, totalPts, sign };
}

/** Ch. 9 (Fig 9.5 · Lem 9.17): Thue's Pigeonhole Grid {0, ..., k}^2 */
export interface ThueCell {
  x: number;
  y: number;
  r: number;
}

export interface ThueCollision {
  r: number;
  p1: [number, number];
  p2: [number, number];
  x0: number;
  y0: number;
  sumSq: number;
}

export function computeThueGrid(
  p: number,
  a: number
): {
  p: number;
  a: number;
  k: number;
  gridSize: number;
  totalCells: number;
  cells: ThueCell[];
  collisions: ThueCollision[];
} {
  const k = Math.floor(Math.sqrt(p));
  const gridSize = k + 1;
  const cells: ThueCell[] = [];
  const byResidue = new Map<number, Array<[number, number]>>();

  for (let x = 0; x <= k; x++) {
    for (let y = 0; y <= k; y++) {
      const r = (((a * x - y) % p) + p) % p;
      cells.push({ x, y, r });
      const list = byResidue.get(r) || [];
      list.push([x, y]);
      byResidue.set(r, list);
    }
  }

  const collisions: ThueCollision[] = [];
  for (const [r, pts] of byResidue.entries()) {
    if (pts.length >= 2) {
      // Normalize so p1 has larger x (giving x0 > 0)
      const [aPt, bPt] = pts[0][0] >= pts[1][0] ? [pts[0], pts[1]] : [pts[1], pts[0]];
      const x0 = aPt[0] - bPt[0];
      const y0 = aPt[1] - bPt[1];
      collisions.push({
        r,
        p1: aPt,
        p2: bPt,
        x0,
        y0,
        sumSq: x0 * x0 + y0 * y0,
      });
    }
  }
  collisions.sort((u, v) => u.r - v.r);

  return {
    p,
    a,
    k,
    gridSize,
    totalCells: gridSize * gridSize,
    cells,
    collisions,
  };
}

export function computePrimitiveRootCycle(p: number, g: number): {
  p: number;
  g: number;
  powers: number[];
  order: number;
  isPrimitiveRoot: boolean;
} {
  const powers: number[] = [];
  let cur = 1;
  for (let k = 0; k < p - 1; k++) {
    powers.push(cur);
    cur = mod(cur * g, p);
    if (cur === 1) break;
  }
  return {
    p,
    g,
    powers,
    order: powers.length,
    isPrimitiveRoot: powers.length === p - 1,
  };
}

/** Ch. 9 (Thm 9.12 · Fig 9.2): Mirror Symmetry of Quadratic Residues around p/2 */
export interface QrMirrorItem {
  k: number;
  isQR: boolean;
  mirror: number;
  mirrorIsQR: boolean;
}

export function computeQrMirrorSymmetry(pIn: number): {
  p: number;
  half: number;
  pMod4: 1 | 3;
  negOneIsQR: boolean;
  items: QrMirrorItem[];
  qrList: number[];
  qnrList: number[];
} {
  const p = isPrimeInt(pIn) && pIn >= 3 ? Math.round(pIn) : 11;
  const half = (p - 1) / 2;
  const qrSet = new Set<number>();
  for (let x = 1; x <= half; x++) qrSet.add(mod(x * x, p));

  const items: QrMirrorItem[] = [];
  const qrList: number[] = [];
  const qnrList: number[] = [];
  for (let k = 1; k < p; k++) {
    const isQR = qrSet.has(k);
    if (isQR) qrList.push(k);
    else qnrList.push(k);
    items.push({
      k,
      isQR,
      mirror: p - k,
      mirrorIsQR: qrSet.has(p - k),
    });
  }

  return {
    p,
    half,
    pMod4: (p % 4 === 1 ? 1 : 3),
    negOneIsQR: p % 4 === 1,
    items,
    qrList,
    qnrList,
  };
}

/** Ch. 9 (Lem 9.13 · Fig 9.3): Gauss's Lemma Sign-Flip Map */
export interface GaussFlipEntry {
  j: number;
  productModP: number;
  overshoots: boolean;
  foldedVal: number;
}

export function computeGaussQrLemma(
  pIn: number,
  aIn: number
): {
  p: number;
  a: number;
  m: number;
  entries: GaussFlipEntry[];
  overshootCount: number;
  legendreSymbol: 1 | -1;
  isExactPermutation: boolean;
} {
  const p = isPrimeInt(pIn) && pIn >= 3 ? Math.round(pIn) : 11;
  const a = mod(Math.round(aIn), p) || 1;
  const m = (p - 1) / 2;
  const entries: GaussFlipEntry[] = [];
  let overshootCount = 0;

  for (let j = 1; j <= m; j++) {
    const r = mod(j * a, p);
    const overshoots = r > m;
    if (overshoots) overshootCount++;
    const foldedVal = overshoots ? p - r : r;
    entries.push({
      j,
      productModP: r,
      overshoots,
      foldedVal,
    });
  }

  const foldedSet = new Set(entries.map((e) => e.foldedVal));
  const isExactPermutation = foldedSet.size === m && !foldedSet.has(0);

  return {
    p,
    a,
    m,
    entries,
    overshootCount,
    legendreSymbol: overshootCount % 2 === 0 ? 1 : -1,
    isExactPermutation,
  };
}
