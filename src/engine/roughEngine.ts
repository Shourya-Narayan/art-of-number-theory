import type { Palette, SummaryLine, ThemeMode } from '../types/proof';
import { clamp, mulberry32 } from './math/core';

const DARK_PALETTE: Palette = Object.freeze({
  theme: 'dark',
  bg: '#121212',
  dot: '#26262b',
  ink: '#f1f5f9',
  muted: '#94a3b8',
  ghost: '#3f3f46',
  accent: '#8b87ff',
  blue: '#4dabf7',
  red: '#ff6b6b',
  green: '#51cf66',
  gold: '#ffd43b',
  violet: '#b197fc',
  halo: 'rgba(18, 18, 18, 0.84)',
  cardBg: 'rgba(24, 24, 28, 0.86)',
  cardBorder: 'rgba(241, 245, 249, 0.18)',
  blueSoft: 'rgba(77, 171, 247, 0.22)',
  redSoft: 'rgba(255, 107, 107, 0.22)',
  greenSoft: 'rgba(81, 207, 102, 0.22)',
  goldSoft: 'rgba(255, 212, 59, 0.24)',
  violetSoft: 'rgba(177, 151, 252, 0.22)',
});

const LIGHT_PALETTE: Palette = Object.freeze({
  theme: 'light',
  bg: '#ffffff',
  dot: '#e2e8f0',
  ink: '#1e1e24',
  muted: '#64748b',
  ghost: '#cbd5e1',
  accent: '#6965db',
  blue: '#1971c2',
  red: '#e03131',
  green: '#2f9e44',
  gold: '#e67700',
  violet: '#6741d9',
  halo: 'rgba(255, 255, 255, 0.88)',
  cardBg: 'rgba(255, 255, 255, 0.90)',
  cardBorder: 'rgba(30, 30, 36, 0.16)',
  blueSoft: 'rgba(25, 113, 194, 0.16)',
  redSoft: 'rgba(224, 49, 49, 0.16)',
  greenSoft: 'rgba(47, 158, 68, 0.16)',
  goldSoft: 'rgba(230, 119, 0, 0.18)',
  violetSoft: 'rgba(103, 65, 217, 0.16)',
});

export function getPalette(theme: ThemeMode): Palette {
  return theme === 'dark' ? DARK_PALETTE : LIGHT_PALETTE;
}

export interface RoughOpts {
  stroke?: string;
  fill?: string;
  lw?: number;
  rough?: number;
  seed?: number;
  alpha?: number;
  dash?: number[];
  doubleStroke?: boolean;
}

export function roughLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  opts: RoughOpts = {}
): void {
  if (!Number.isFinite(x1) || !Number.isFinite(y1) || !Number.isFinite(x2) || !Number.isFinite(y2)) return;
  const {
    stroke = '#1e1e24',
    lw = 2,
    rough = 1.15,
    seed = 101,
    alpha = 1,
    dash,
    doubleStroke = true,
  } = opts;

  const rand = mulberry32(seed);
  const dist = Math.hypot(x2 - x1, y2 - y1);
  if (dist < 0.5) return;

  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (dash) ctx.setLineDash(dash);

  const passes = doubleStroke && !dash ? 2 : 1;
  const maxOffset = Math.min(rough * 1.4, dist * 0.06);

  for (let p = 0; p < passes; p++) {
    const jitter = (scale = 1) => (rand() - 0.5) * 2 * maxOffset * scale;
    const mx1 = x1 + (x2 - x1) * 0.35 + jitter(1.1);
    const my1 = y1 + (y2 - y1) * 0.35 + jitter(1.1);
    const mx2 = x1 + (x2 - x1) * 0.72 + jitter(1.1);
    const my2 = y1 + (y2 - y1) * 0.72 + jitter(1.1);

    ctx.beginPath();
    ctx.moveTo(x1 + jitter(0.55), y1 + jitter(0.55));
    ctx.bezierCurveTo(mx1, my1, mx2, my2, x2 + jitter(0.55), y2 + jitter(0.55));
    ctx.stroke();
  }
  ctx.restore();
}

export function roughPolygon(
  ctx: CanvasRenderingContext2D,
  pts: Array<[number, number]>,
  opts: RoughOpts = {}
): void {
  if (pts.length < 2) return;
  for (const [px, py] of pts) {
    if (!Number.isFinite(px) || !Number.isFinite(py)) return;
  }
  const { fill, stroke, alpha = 1, seed = 202 } = opts;

  if (fill) {
    ctx.save();
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  if (stroke) {
    for (let i = 0; i < pts.length; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[(i + 1) % pts.length];
      roughLine(ctx, x1, y1, x2, y2, { ...opts, seed: seed + i * 37 });
    }
  }
}

export function roughRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r = 10,
  opts: RoughOpts = {}
): void {
  if (
    !Number.isFinite(x) ||
    !Number.isFinite(y) ||
    !Number.isFinite(w) ||
    !Number.isFinite(h) ||
    !Number.isFinite(r) ||
    w <= 0 ||
    h <= 0
  ) {
    return;
  }
  const rad = Math.min(r, w / 2, h / 2);
  const {
    fill,
    stroke,
    lw = 2,
    rough = 1.0,
    seed = 303,
    alpha = 1,
    dash,
    doubleStroke = true,
  } = opts;
  const rand = mulberry32(seed);

  const trace = (j: number) => {
    const jv = () => (rand() - 0.5) * 2 * j;
    ctx.beginPath();
    ctx.moveTo(x + rad + jv(), y + jv());
    ctx.lineTo(x + w - rad + jv(), y + jv());
    ctx.quadraticCurveTo(x + w + jv(), y + jv(), x + w + jv(), y + rad + jv());
    ctx.lineTo(x + w + jv(), y + h - rad + jv());
    ctx.quadraticCurveTo(x + w + jv(), y + h + jv(), x + w - rad + jv(), y + h + jv());
    ctx.lineTo(x + rad + jv(), y + h + jv());
    ctx.quadraticCurveTo(x + jv(), y + h + jv(), x + jv(), y + h - rad + jv());
    ctx.lineTo(x + jv(), y + rad + jv());
    ctx.quadraticCurveTo(x + jv(), y + jv(), x + rad + jv(), y + jv());
    ctx.closePath();
  };

  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  if (fill) {
    trace(0);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (dash) ctx.setLineDash(dash);
    const passes = doubleStroke && !dash ? 2 : 1;
    for (let p = 0; p < passes; p++) {
      trace(rough * 0.85);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function roughCircle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  opts: RoughOpts = {}
): void {
  if (!Number.isFinite(cx) || !Number.isFinite(cy) || !Number.isFinite(r) || r <= 0.5) return;
  const {
    fill,
    stroke,
    lw = 2,
    rough = 1.15,
    seed = 404,
    alpha = 1,
    dash,
    doubleStroke = true,
  } = opts;
  const rand = mulberry32(seed);

  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    const steps = Math.max(20, Math.min(48, Math.round(r * 0.6)));
    const passes = doubleStroke && !dash ? 2 : 1;
    const jScale = Math.min(rough * 1.1, r * 0.05);

    for (let p = 0; p < passes; p++) {
      const startOff = rand() * Math.PI * 2;
      ctx.beginPath();
      for (let i = 0; i <= steps + 1; i++) {
        const ang = startOff + (i / steps) * Math.PI * 2;
        const rad = r + (rand() - 0.5) * 2 * jScale;
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function roughArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  opts: RoughOpts & { headSize?: number } = {}
): void {
  if (!Number.isFinite(x1) || !Number.isFinite(y1) || !Number.isFinite(x2) || !Number.isFinite(y2)) return;
  const { headSize = 10, seed = 606 } = opts;
  roughLine(ctx, x1, y1, x2, y2, opts);
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const a1 = ang - Math.PI * 0.82;
  const a2 = ang + Math.PI * 0.82;
  roughLine(
    ctx,
    x2,
    y2,
    x2 + Math.cos(a1) * headSize,
    y2 + Math.sin(a1) * headSize,
    { ...opts, seed: seed + 17, doubleStroke: false }
  );
  roughLine(
    ctx,
    x2,
    y2,
    x2 + Math.cos(a2) * headSize,
    y2 + Math.sin(a2) * headSize,
    { ...opts, seed: seed + 29, doubleStroke: false }
  );
}

export function roughCurvedArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  cpx: number,
  cpy: number,
  x2: number,
  y2: number,
  opts: RoughOpts & { headSize?: number; bothEnds?: boolean; progress?: number } = {}
): void {
  if (
    !Number.isFinite(x1) ||
    !Number.isFinite(y1) ||
    !Number.isFinite(cpx) ||
    !Number.isFinite(cpy) ||
    !Number.isFinite(x2) ||
    !Number.isFinite(y2)
  ) {
    return;
  }
  const {
    stroke = '#1e1e24',
    lw = 2,
    rough = 1.0,
    seed = 707,
    alpha = 1,
    dash,
    headSize = 9,
    bothEnds = false,
    progress = 1,
  } = opts;
  const p = clamp(progress, 0, 1);
  if (p <= 0.01) return;

  const rand = mulberry32(seed);
  const segs = 24;
  const maxI = Math.max(1, Math.round(segs * p));

  const pt = (u: number): [number, number] => {
    const mu = 1 - u;
    return [
      mu * mu * x1 + 2 * mu * u * cpx + u * u * x2,
      mu * mu * y1 + 2 * mu * u * cpy + u * u * y2,
    ];
  };

  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);

  for (let pass = 0; pass < (dash ? 1 : 2); pass++) {
    ctx.beginPath();
    for (let i = 0; i <= maxI; i++) {
      const u = i / segs;
      const mu = 1 - u;
      const mu2 = mu * mu;
      const twoMuU = 2 * mu * u;
      const u2 = u * u;
      const px = mu2 * x1 + twoMuU * cpx + u2 * x2;
      const py = mu2 * y1 + twoMuU * cpy + u2 * y2;
      const jx = (rand() - 0.5) * rough * 1.1;
      const jy = (rand() - 0.5) * rough * 1.1;
      if (i === 0) ctx.moveTo(px + jx, py + jy);
      else ctx.lineTo(px + jx, py + jy);
    }
    ctx.stroke();
  }
  ctx.restore();

  if (p > 0.25 && headSize > 0) {
    const [ex, ey] = pt(maxI / segs);
    const [pxPrev, pyPrev] = pt(Math.max(0, (maxI - 1) / segs));
    const ang = Math.atan2(ey - pyPrev, ex - pxPrev);
    const a1 = ang - Math.PI * 0.82;
    const a2 = ang + Math.PI * 0.82;
    roughLine(ctx, ex, ey, ex + Math.cos(a1) * headSize, ey + Math.sin(a1) * headSize, {
      stroke,
      lw,
      alpha,
      seed: seed + 41,
      doubleStroke: false,
    });
    roughLine(ctx, ex, ey, ex + Math.cos(a2) * headSize, ey + Math.sin(a2) * headSize, {
      stroke,
      lw,
      alpha,
      seed: seed + 53,
      doubleStroke: false,
    });
  }

  if (bothEnds && p > 0.25 && headSize > 0) {
    const [sx, sy] = pt(0);
    const [nx, ny] = pt(1 / segs);
    const ang = Math.atan2(sy - ny, sx - nx);
    const a1 = ang - Math.PI * 0.82;
    const a2 = ang + Math.PI * 0.82;
    roughLine(ctx, sx, sy, sx + Math.cos(a1) * headSize, sy + Math.sin(a1) * headSize, {
      stroke,
      lw,
      alpha,
      seed: seed + 71,
      doubleStroke: false,
    });
    roughLine(ctx, sx, sy, sx + Math.cos(a2) * headSize, sy + Math.sin(a2) * headSize, {
      stroke,
      lw,
      alpha,
      seed: seed + 83,
      doubleStroke: false,
    });
  }
}

/** Diagonal sketch hachure fill inside a rectangle */
export function hachureRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  opts: { stroke: string; gap?: number; lw?: number; alpha?: number; seed?: number; angle?: number }
): void {
  if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(w) || !Number.isFinite(h) || w <= 2 || h <= 2) return;
  const { stroke, gap = 8, lw = 1.2, alpha = 0.34, seed = 808 } = opts;
  const rand = mulberry32(seed);

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';

  const span = w + h;
  const step = Math.max(4, gap);
  ctx.beginPath();
  for (let d = -h; d <= span; d += step) {
    const j1 = (rand() - 0.5) * 2.2;
    const j2 = (rand() - 0.5) * 2.2;
    ctx.moveTo(x + d + j1, y - 2);
    ctx.lineTo(x + d - h + j2, y + h + 2);
  }
  ctx.stroke();
  ctx.restore();
}

/** Diagonal sketch hachure fill inside an arbitrary polygon */
export function hachurePolygon(
  ctx: CanvasRenderingContext2D,
  pts: Array<[number, number]>,
  opts: { stroke: string; gap?: number; lw?: number; alpha?: number; seed?: number }
): void {
  if (pts.length < 3) return;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [px, py] of pts) {
    if (!Number.isFinite(px) || !Number.isFinite(py)) return;
    if (px < minX) minX = px;
    if (py < minY) minY = py;
    if (px > maxX) maxX = px;
    if (py > maxY) maxY = py;
  }
  const w = maxX - minX;
  const h = maxY - minY;
  if (w <= 2 || h <= 2) return;

  const { stroke, gap = 8, lw = 1.2, alpha = 0.32, seed = 909 } = opts;
  const rand = mulberry32(seed);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.clip();

  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';

  const step = Math.max(4, gap);
  ctx.beginPath();
  for (let d = -h; d <= w + h; d += step) {
    const j1 = (rand() - 0.5) * 2.2;
    const j2 = (rand() - 0.5) * 2.2;
    ctx.moveTo(minX + d + j1, minY - 2);
    ctx.lineTo(minX + d - h + j2, minY + h + 2);
  }
  ctx.stroke();
  ctx.restore();
}

/** Translucent chisel highlighter stroke */
export function highlighterStroke(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 16,
  alpha = 0.28,
  seed = 1001
): void {
  if (!Number.isFinite(x1) || !Number.isFinite(y1) || !Number.isFinite(x2) || !Number.isFinite(y2)) return;
  const rand = mulberry32(seed);
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1 + (rand() - 0.5) * 1.5);
  ctx.quadraticCurveTo(
    (x1 + x2) / 2,
    (y1 + y2) / 2 + (rand() - 0.5) * 2.2,
    x2,
    y2 + (rand() - 0.5) * 1.5
  );
  ctx.stroke();
  ctx.restore();
}

export function dotPoint(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fill: string,
  stroke?: string,
  lw = 1.6
): void {
  if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(r) || r <= 0) return;
  ctx.save();
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  ctx.restore();
}

export function dragHandle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pal: Palette,
  label?: string,
  active = false
): void {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  ctx.save();
  ctx.fillStyle = pal.accent;
  ctx.globalAlpha = active ? 0.28 : 0.16;
  ctx.beginPath();
  ctx.arc(x, y, active ? 16 : 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  dotPoint(ctx, x, y, active ? 7.5 : 6.5, pal.bg, pal.accent, 2.5);
  dotPoint(ctx, x, y, 2.6, pal.accent);

  if (label) {
    handLabel(ctx, label, x, y - 18, {
      size: 16,
      color: pal.accent,
      halo: pal.halo,
      align: 'center',
      weight: '700',
    });
  }
}

export interface LabelOpts {
  size?: number;
  color?: string;
  halo?: string;
  align?: CanvasTextAlign;
  baseline?: CanvasTextBaseline;
  font?: 'hand' | 'ui';
  weight?: string;
  alpha?: number;
}

let activeCanvasUiFont = '"Shantell Sans", "Inter", system-ui, sans-serif';
let activeCanvasHandFont = '"HandBarFix", "Caveat", "HandMathFallback", "Inter", system-ui, sans-serif';

export function setCanvasFontStacks(uiStack: string, handStack: string): void {
  activeCanvasUiFont = uiStack;
  activeCanvasHandFont = handStack;
}

export function getCanvasHandFont(): string {
  return activeCanvasHandFont;
}

export function handLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  opts: LabelOpts = {}
): void {
  if (!Number.isFinite(x) || !Number.isFinite(y) || !text) return;
  const {
    size = 20,
    color = '#1e1e24',
    halo,
    align = 'center',
    baseline = 'middle',
    font = 'hand',
    weight = '700',
    alpha = 1,
  } = opts;

  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.font =
    font === 'ui'
      ? `${weight} ${size}px ${activeCanvasUiFont}`
      : `${weight} ${size}px ${activeCanvasHandFont}`;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.lineJoin = 'round';

  if (halo) {
    ctx.strokeStyle = halo;
    ctx.lineWidth = Math.max(4, size * 0.24);
    ctx.strokeText(text, x, y);
  }
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

export type { SummaryLine };

/** Shared hand-drawn symbolic summary card rendered strictly inside panelLayout */
export function drawSummaryCard(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  lines: SummaryLine[],
  hoverTag: string | null,
  seed = 1234
): void {
  const isCompact = h < 230;
  const headerH = isCompact ? 30 : 38;
  const padY = isCompact ? 10 : 14;
  const nonEmpty = Math.max(1, lines.length);
  const maxAvailH = Math.max(70, h - headerH - padY - 8);
  const lineStep = clamp(maxAvailH / nonEmpty, isCompact ? 19 : 24, 38);
  const fittedH = Math.min(
    h,
    Math.max(isCompact ? 116 : 150, headerH + padY + nonEmpty * lineStep + 10)
  );

  roughRoundRect(ctx, x, y, w, fittedH, 14, {
    fill: pal.cardBg,
    stroke: pal.cardBorder,
    lw: 1.8,
    rough: 0.9,
    seed,
  });

  ctx.save();
  ctx.beginPath();
  ctx.rect(x + 4, y + 2, Math.max(1, w - 8), Math.max(1, fittedH - 4));
  ctx.clip();

  // Header strip
  handLabel(ctx, title, x + 14, y + headerH / 2 + 1, {
    size: isCompact ? 12.5 : 14,
    color: pal.muted,
    align: 'left',
    font: 'ui',
    weight: '700',
  });
  roughLine(ctx, x + 12, y + headerH, x + w - 12, y + headerH, {
    stroke: pal.cardBorder,
    lw: 1.2,
    rough: 0.6,
    seed: seed + 11,
    doubleStroke: false,
  });

  let cy = y + headerH + padY + lineStep * 0.32;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (cy > y + fittedH - 8) break;

    const indent = line.indent || 0;
    if (line.divider) {
      roughLine(ctx, x + 14, cy - lineStep * 0.25, x + w - 14, cy - lineStep * 0.25, {
        stroke: pal.ghost,
        lw: 1.2,
        dash: [4, 4],
        seed: seed + 40 + i,
      });
    }

    const isSpot = Boolean(hoverTag && line.tag && line.tag === hoverTag);
    const isDim = Boolean(hoverTag && line.tag && line.tag !== hoverTag);

    if (line.highlight || isSpot) {
      highlighterStroke(
        ctx,
        x + 12 + indent,
        cy,
        x + w - 14,
        cy,
        isSpot ? pal.gold : line.highlight || pal.gold,
        lineStep * 0.72,
        isSpot ? 0.36 : 0.22,
        seed + 90 + i
      );
    }

    let sz = Math.min(line.size || 21, lineStep * 0.88);
    const availW = Math.max(80, w - 28 - indent);
    if (line.text) {
      ctx.font = `700 ${sz}px ${activeCanvasHandFont}`;
      const measured = ctx.measureText(line.text).width;
      if (measured > availW && measured > 0) {
        sz = Math.max(12, sz * (availW / measured) * 0.96);
      }
    }

    handLabel(ctx, line.text, x + 14 + indent, cy, {
      size: sz,
      color: line.color || pal.ink,
      align: 'left',
      font: 'hand',
      weight: '700',
      alpha: isDim ? 0.4 : 1,
    });

    cy += lineStep;
  }

  ctx.restore();
}
