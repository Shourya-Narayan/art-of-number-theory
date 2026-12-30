import type { PanelLayout } from '../../types/proof';

/** Deterministic PRNG (Mulberry32): never use Math.random() in render loops */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function clamp(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.max(lo, Math.min(hi, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp(t, 0, 1);
}

export function easeOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

/** Unified Safe Panel Layout clear of top toolbar, #sliderIsland, and #storyDock */
export function computePanelLayout(w: number, h: number, hasSlider: boolean): PanelLayout {
  const safeW = Math.max(360, Number.isFinite(w) ? w : 1440);
  const safeHRaw = Math.max(480, Number.isFinite(h) ? h : 900);

  // Stacked full-width mobile layout on narrow screens (< 640px) so the diagram sits cleanly
  // above the summary card with zero horizontal clipping off the right viewport edge.
  if (safeW < 640) {
    const padX = 12;
    const contentW = Math.max(220, safeW - padX * 2);
    const safeTop = hasSlider ? 162 : 114;
    const totalBot = Math.min(safeHRaw - 16, Math.max(safeTop + 260, safeHRaw - 86));
    const totalSpan = Math.max(260, totalBot - safeTop);
    const gap = 10;
    const cardH = clamp(Math.round(totalSpan * 0.4), 148, 230);
    const diagramH = Math.max(160, totalSpan - cardH - gap);
    const safeBot = safeTop + diagramH;
    const cardY = safeBot + gap;

    return {
      w: safeW,
      h: safeHRaw,
      safeTop,
      safeBot,
      safeH: diagramH,
      leftX: padX,
      leftW: contentW,
      leftCx: padX + contentW / 2,
      leftCy: safeTop + diagramH / 2,
      cardX: padX,
      cardY,
      cardW: contentW,
      cardH: Math.max(120, Math.min(cardH, Math.max(120, totalBot - cardY))),
      minCardY: cardY,
    };
  }

  const isTwoRowToolbar = safeW < 980;
  const safeTop = isTwoRowToolbar
    ? safeW < 680 && hasSlider
      ? 198
      : 158
    : safeHRaw < 680
      ? 112
      : 118;
  const safeBot = Math.max(safeTop + 190, safeHRaw - (isTwoRowToolbar ? 210 : 222));
  const safeH = Math.max(180, safeBot - safeTop);

  const cardW = isTwoRowToolbar
    ? clamp(safeW * 0.34, 210, 310)
    : clamp(safeW * 0.29, 240, 355);
  const leftX = safeW < 780 ? 20 : 48;
  const rightMargin = safeW < 780 ? 20 : 48;
  const leftW = Math.max(220, safeW - leftX - cardW - (safeW < 780 ? 36 : 58));
  const cardX = Math.max(leftX + leftW + 14, safeW - rightMargin - cardW);
  const actualCardW = Math.max(200, Math.min(cardW, safeW - rightMargin - cardX));

  const minCardY = isTwoRowToolbar
    ? hasSlider
      ? safeW < 680
        ? 204
        : 164
      : 156
    : hasSlider
      ? 126
      : 102;
  const maxCardH = Math.max(160, safeBot - minCardY);
  const cardH = Math.min(maxCardH, Math.max(250, safeH * 0.86));
  const centeredCardY = safeTop + Math.max(0, (safeH - cardH) * 0.45);
  const cardY = clamp(centeredCardY, minCardY, Math.max(minCardY, safeBot - cardH));

  return {
    w: safeW,
    h: safeHRaw,
    safeTop,
    safeBot,
    safeH,
    leftX,
    leftW,
    leftCx: leftX + leftW / 2,
    leftCy: safeTop + safeH / 2,
    cardX,
    cardY,
    cardW: actualCardW,
    cardH,
    minCardY,
  };
}
