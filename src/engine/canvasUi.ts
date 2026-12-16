import {
  dotPoint,
  getCanvasHandFont,
  handLabel,
  roughArrow,
  roughCircle,
  roughLine,
  roughRoundRect,
} from './roughEngine';
import { clamp } from './math/core';
import type { InteractiveHitRegion, Palette, PanelLayout } from '../types/proof';

const PLOT_GRID_DASH = [3, 5];

export type CanvasTone = 'blue' | 'gold' | 'green' | 'red' | 'violet' | 'accent' | 'ink' | 'muted';

export interface PillSpec<T = number> {
  id: string;
  label: string;
  value?: T;
  active: boolean;
  tone?: CanvasTone;
  hoverTag?: string;
  onClick?: () => void;
}

export interface DrawPillBarOptions {
  y?: number;
  pillW?: number;
  pillH?: number;
  gap?: number;
  radius?: number;
  fontSize?: number;
  seedBase?: number;
  seedStep?: number;
  centerX?: number;
  activeLw?: number;
  inactiveLw?: number;
  inactiveFill?: string;
  inactiveColor?: string;
}

export interface StageBox {
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
  right: number;
  bottom: number;
}

export interface ComputeStageBoxOptions {
  topY?: number;
  bottomPad?: number;
  sidePad?: number;
  maxW?: number;
  maxH?: number;
  centerShiftX?: number;
  centerShiftY?: number;
}

export interface WheelNodeSpec {
  id: string;
  slot: number;
  label?: string;
  outerLabel?: string;
  tone?: CanvasTone;
  fill?: string;
  stroke?: string;
  labelColor?: string;
  outerColor?: string;
  radius?: number;
  hitRadius?: number;
  lw?: number;
  alpha?: number;
  struckOut?: boolean;
  strikeColor?: string;
  hoverTag?: string;
  onClick?: () => void;
}

export interface DrawModularWheelOptions {
  cx: number;
  cy: number;
  radius: number;
  slotCount?: number;
  startAngle?: number;
  nodeStyle?: 'circle' | 'dot';
  nodeRadius?: number;
  hitRadius?: number;
  fontSize?: number;
  outerFontSize?: number;
  outerOffset?: number;
  ringStroke?: string;
  ringFill?: string;
  ringLw?: number;
  ringDash?: number[];
  ringAlpha?: number;
  showRing?: boolean;
  seedBase?: number;
}

export interface WheelNodePosition {
  id: string;
  x: number;
  y: number;
  slot: number;
}

export interface GridLayout {
  rows: number;
  cols: number;
  gx: number;
  gy: number;
  cellW: number;
  cellH: number;
  gapX: number;
  gapY: number;
  totalW: number;
  totalH: number;
  cellCenter: (r: number, c: number) => [number, number];
}

export interface ComputeGridLayoutOptions {
  topY?: number;
  bottomPad?: number;
  sidePad?: number;
  maxCellW?: number;
  maxCellH?: number;
  minCellW?: number;
  minCellH?: number;
  square?: boolean;
  gapX?: number;
  gapY?: number;
  centerShiftX?: number;
  centerShiftY?: number;
}

export interface GridCellSpec {
  id: string;
  row: number;
  col: number;
  label: string;
  subLabel?: string;
  tone?: CanvasTone;
  fill?: string;
  stroke?: string;
  labelColor?: string;
  subLabelColor?: string;
  active?: boolean;
  lw?: number;
  alpha?: number;
  hoverTag?: string;
  onClick?: () => void;
}

export interface DrawCellGridOptions {
  inset?: number;
  radius?: number;
  fontSize?: number;
  subFontSize?: number;
  lw?: number;
  activeLw?: number;
  seedBase?: number;
}

export interface PlotDomain {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export interface PlotFrame {
  box: Pick<StageBox, 'x' | 'y' | 'w' | 'h'>;
  domain: PlotDomain;
  toX: (x: number) => number;
  toY: (y: number) => number;
  toXY: (x: number, y: number) => [number, number];
}

export interface DrawPlotAxesOptions {
  xGridStep?: number;
  yGridStep?: number;
  xTicks?: ReadonlyArray<number>;
  yTicks?: ReadonlyArray<number>;
  showGrid?: boolean;
  showAxes?: boolean;
  showTicks?: boolean;
  xAxisY?: number;
  yAxisX?: number;
  xAxisLabel?: string;
  yAxisLabel?: string;
  axisColor?: string;
  gridColor?: string;
  tickColor?: string;
  tickFontSize?: number;
  axisLabelFontSize?: number;
  axisLw?: number;
  headSize?: number;
  axisOverhang?: number;
  formatXTick?: (v: number) => string;
  formatYTick?: (v: number) => string;
  seedBase?: number;
}

export interface NumberLineMark {
  id?: string;
  value: number;
  label?: string;
  subLabel?: string;
  tone?: CanvasTone;
  color?: string;
  radius?: number;
  hitRadius?: number;
  style?: 'dot' | 'tick' | 'circle';
  labelPosition?: 'above' | 'below';
  hoverTag?: string;
  onClick?: () => void;
}

export interface DrawNumberLineOptions {
  x: number;
  y: number;
  w: number;
  min: number;
  max: number;
  ticks?: ReadonlyArray<number>;
  tickStep?: number;
  showTicks?: boolean;
  arrowEnds?: boolean;
  trackLabel?: string;
  stroke?: string;
  lw?: number;
  alpha?: number;
  tickHeight?: number;
  tickFontSize?: number;
  labelFontSize?: number;
  seedBase?: number;
  formatTick?: (v: number) => string;
}

export interface LegendItemSpec {
  label: string;
  tone?: CanvasTone;
  color?: string;
  swatch?: 'dot' | 'line' | 'box';
  alpha?: number;
}

export interface DrawLegendRowOptions {
  gap?: number;
  itemW?: number;
  fontSize?: number;
  swatchSize?: number;
  seedBase?: number;
  maxWidth?: number;
}

function finiteOr(v: number | undefined, fallback: number): number {
  return v !== undefined && Number.isFinite(v) ? v : fallback;
}

function positiveOr(v: number | undefined, min: number, fallback: number): number {
  return Math.max(min, finiteOr(v, fallback));
}

function normalizeRange(rawMin: number, rawMax: number): [number, number, number] {
  const a = finiteOr(rawMin, 0);
  const b = finiteOr(rawMax, a + 1);
  let lo = Math.min(a, b);
  let hi = Math.max(a, b);
  if (hi - lo < 1e-9) {
    const center = (lo + hi) / 2;
    lo = center - 0.5;
    hi = center + 0.5;
  }
  return [lo, hi, hi - lo];
}

function niceStep(rawStep: number): number {
  if (!Number.isFinite(rawStep) || rawStep <= 0) return 1;
  const exp = Math.floor(Math.log10(rawStep));
  const pow = Math.pow(10, exp);
  const frac = rawStep / pow;
  const nice = frac <= 1.5 ? 1 : frac <= 3 ? 2 : frac <= 7 ? 5 : 10;
  return nice * pow;
}

function resolveAxisTicks(
  min: number,
  max: number,
  explicit?: ReadonlyArray<number>,
  step?: number
): number[] {
  if (explicit !== undefined) {
    return explicit.filter((v) => Number.isFinite(v));
  }
  const span = max - min;
  if (!Number.isFinite(span) || span <= 0) return [];
  if (step !== undefined && (!Number.isFinite(step) || step <= 0)) return [];

  const rawStep = step !== undefined ? step : niceStep(span / 5);
  const maxCount = 48;
  const effStep = span / rawStep > maxCount ? niceStep(span / maxCount) : rawStep;
  if (!Number.isFinite(effStep) || effStep <= 0) return [];

  const startIdx = Math.ceil(min / effStep - 1e-9);
  const endIdx = Math.floor(max / effStep + 1e-9);
  const ticks: number[] = [];
  for (let k = startIdx; k <= endIdx && ticks.length <= maxCount; k++) {
    const val = k * effStep;
    ticks.push(Math.abs(val) < 1e-9 ? 0 : Number(val.toPrecision(10)));
  }
  return ticks;
}

function formatTickValue(v: number): string {
  if (!Number.isFinite(v)) return '0';
  const clean = Math.abs(v) < 1e-9 ? 0 : Number(v.toFixed(6));
  return `${clean}`;
}

function drawDotWithAlpha(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fill: string,
  stroke: string,
  lw: number,
  alpha: number
): void {
  const a = clamp(finiteOr(alpha, 1), 0, 1);
  if (a < 1) {
    ctx.save();
    ctx.globalAlpha = a;
    dotPoint(ctx, x, y, r, fill, stroke, lw);
    ctx.restore();
  } else {
    dotPoint(ctx, x, y, r, fill, stroke, lw);
  }
}

/** Resolves a semantic CanvasTone into paired soft fill and crisp stroke colors from the active palette. */
export function resolveToneColors(
  pal: Palette,
  tone: CanvasTone = 'gold'
): { soft: string; stroke: string } {
  switch (tone) {
    case 'blue':
      return { soft: pal.blueSoft, stroke: pal.blue };
    case 'green':
      return { soft: pal.greenSoft, stroke: pal.green };
    case 'red':
      return { soft: pal.redSoft, stroke: pal.red };
    case 'violet':
      return { soft: pal.violetSoft, stroke: pal.violet };
    case 'accent':
      return { soft: pal.violetSoft, stroke: pal.accent };
    case 'ink':
      return { soft: pal.cardBg, stroke: pal.ink };
    case 'muted':
      return { soft: pal.cardBg, stroke: pal.muted };
    case 'gold':
    default:
      return { soft: pal.goldSoft, stroke: pal.gold };
  }
}

/** Hit-tests both top-left `'rect'` regions and center-anchored `'circle'` / ellipse regions. */
export function hitTestRegion(r: InteractiveHitRegion, x: number, y: number): boolean {
  if (
    !Number.isFinite(x) ||
    !Number.isFinite(y) ||
    !Number.isFinite(r.x) ||
    !Number.isFinite(r.y) ||
    !Number.isFinite(r.w) ||
    !Number.isFinite(r.h) ||
    r.w <= 0 ||
    r.h <= 0
  ) {
    return false;
  }
  if (r.shape === 'circle') {
    const rx = Math.max(1, r.w / 2);
    const ry = Math.max(1, r.h / 2);
    const dx = (x - r.x) / rx;
    const dy = (y - r.y) / ry;
    return dx * dx + dy * dy <= 1;
  }
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

/**
 * Selects the topmost hit region at `(x, y)` while preferring the closest matching center among
 * overlapping circles above any occluding rectangle.
 */
export function findHitRegion(
  regions: ReadonlyArray<InteractiveHitRegion>,
  x: number,
  y: number,
  opts?: { clickableOnly?: boolean }
): InteractiveHitRegion | null {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  let bestCircle: InteractiveHitRegion | null = null;
  let bestDistSq = Number.POSITIVE_INFINITY;

  for (let i = regions.length - 1; i >= 0; i--) {
    const r = regions[i];
    if (opts?.clickableOnly && !r.onClick) continue;
    if (!hitTestRegion(r, x, y)) continue;

    if (!bestCircle) {
      if (r.shape !== 'circle') return r;
      bestCircle = r;
      bestDistSq = (x - r.x) * (x - r.x) + (y - r.y) * (y - r.y);
      continue;
    }

    if (r.shape !== 'circle') return bestCircle;
    const distSq = (x - r.x) ** 2 + (y - r.y) ** 2;
    if (distSq < bestDistSq) {
      bestCircle = r;
      bestDistSq = distSq;
    }
  }

  return bestCircle;
}

/**
 * Renders a centered row of hand-drawn clickable pill buttons and registers hit regions.
 * Keeps top/bottom preset bars consistent across live canvas modules without duplicating layout math.
 */
export function drawPillBar<T>(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  layout: PanelLayout,
  pills: ReadonlyArray<PillSpec<T>>,
  registerRegion: (r: InteractiveHitRegion) => void,
  opts: DrawPillBarOptions = {}
): { y: number; bottomY: number; pillW: number } {
  const count = pills.length;
  const pillY = finiteOr(opts.y, finiteOr(layout.safeTop, 0) + 6);
  if (count === 0) {
    return { y: pillY, bottomY: pillY, pillW: 0 };
  }

  const pillH = Math.max(10, finiteOr(opts.pillH, 24));
  const gap = Math.max(0, finiteOr(opts.gap, 8));
  const radius = Math.max(0, finiteOr(opts.radius, 8));
  const fontSize = Math.max(6, finiteOr(opts.fontSize, 12));
  const seedBase = finiteOr(opts.seedBase, 28010);
  const seedStep = finiteOr(opts.seedStep, 17);
  const activeLw = positiveOr(opts.activeLw, 0.5, 2);
  const inactiveLw = positiveOr(opts.inactiveLw, 0.5, 1.2);
  const inactiveFill = opts.inactiveFill ?? pal.cardBg;
  const inactiveColor = opts.inactiveColor ?? pal.muted;

  const safeLeftW = Math.max(0, finiteOr(layout.leftW, 320));
  const requestedW = Math.max(8, finiteOr(opts.pillW, 80));
  const maxAvailableW = Math.max(8, (safeLeftW - 32 - Math.max(0, count - 1) * gap) / count);
  const pillW = Math.max(8, Math.min(requestedW, maxAvailableW));

  const totalW = count * pillW + Math.max(0, count - 1) * gap;
  const fallbackCx = finiteOr(layout.leftX, 0) + safeLeftW / 2;
  const centerX = finiteOr(opts.centerX, finiteOr(layout.leftCx, fallbackCx));
  const startX = centerX - totalW / 2;

  for (let i = 0; i < count; i++) {
    const p = pills[i];
    const bx = startX + i * (pillW + gap);
    const { soft, stroke } = resolveToneColors(pal, p.tone ?? 'gold');
    roughRoundRect(ctx, bx, pillY, pillW, pillH, radius, {
      fill: p.active ? soft : inactiveFill,
      stroke: p.active ? stroke : pal.cardBorder,
      lw: p.active ? activeLw : inactiveLw,
      seed: seedBase + i * seedStep,
    });
    handLabel(ctx, p.label, bx + pillW / 2, pillY + pillH / 2, {
      size: fontSize,
      color: p.active ? stroke : inactiveColor,
    });
    registerRegion({
      id: p.id,
      x: bx,
      y: pillY,
      w: pillW,
      h: pillH,
      hoverTag: p.hoverTag,
      cursor: p.onClick ? 'pointer' : undefined,
      onClick: p.onClick,
    });
  }

  return { y: pillY, bottomY: pillY + pillH, pillW };
}

/** Computes a bounded, finite diagram stage box inside the left canvas panel below optional pill bars. */
export function computeStageBox(
  layout: PanelLayout,
  opts: ComputeStageBoxOptions = {}
): StageBox {
  const safeLeftX = finiteOr(layout.leftX, 20);
  const safeLeftW = Math.max(40, finiteOr(layout.leftW, 320));
  const safeLeftCx = finiteOr(layout.leftCx, safeLeftX + safeLeftW / 2);
  const safeTop = finiteOr(layout.safeTop, 80);
  const safeBot = finiteOr(layout.safeBot, safeTop + Math.max(40, finiteOr(layout.safeH, 240)));

  const sidePad = Math.max(0, finiteOr(opts.sidePad, 16));
  const bottomPad = Math.max(0, finiteOr(opts.bottomPad, 16));
  const availTop = finiteOr(opts.topY, safeTop);
  const availBottom = safeBot - bottomPad;

  const availW = Math.max(40, safeLeftW - sidePad * 2);
  const availH = Math.max(40, availBottom - availTop);

  const w =
    opts.maxW !== undefined && Number.isFinite(opts.maxW)
      ? Math.max(40, Math.min(availW, opts.maxW))
      : availW;
  const h =
    opts.maxH !== undefined && Number.isFinite(opts.maxH)
      ? Math.max(40, Math.min(availH, opts.maxH))
      : availH;

  const shiftX = finiteOr(opts.centerShiftX, 0);
  const shiftY = finiteOr(opts.centerShiftY, 0);
  const cx = safeLeftCx + shiftX;
  const cy = availTop + availH / 2 + shiftY;
  const x = cx - w / 2;
  const y = cy - h / 2;

  return {
    x,
    y,
    w,
    h,
    cx,
    cy,
    right: x + w,
    bottom: y + h,
  };
}

/** Returns the `[x, y]` coordinates of a discrete slot around a circular wheel orbit. */
export function circleOrbitPoint(
  cx: number,
  cy: number,
  radius: number,
  slot: number,
  count: number,
  startAngle = -Math.PI / 2
): [number, number] {
  const safeCx = finiteOr(cx, 0);
  const safeCy = finiteOr(cy, 0);
  const safeR = Math.max(0, finiteOr(radius, 0));
  const safeSlot = finiteOr(slot, 0);
  const safeCount = Math.max(1, finiteOr(count, 1));
  const safeStart = finiteOr(startAngle, -Math.PI / 2);
  const angle = safeStart + (safeSlot / safeCount) * Math.PI * 2;
  return [safeCx + Math.cos(angle) * safeR, safeCy + Math.sin(angle) * safeR];
}

/**
 * Renders a circular modular wheel with base ring, circular or dot nodes, inside/outer labels,
 * optional crossed-out X marks, and center-anchored circular hit regions.
 */
export function drawModularWheel(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  nodes: ReadonlyArray<WheelNodeSpec>,
  registerRegion: (r: InteractiveHitRegion) => void,
  opts: DrawModularWheelOptions
): WheelNodePosition[] {
  const cx = finiteOr(opts.cx, 0);
  const cy = finiteOr(opts.cy, 0);
  const wheelR = Math.max(0, finiteOr(opts.radius, 80));
  const slotCount = Math.max(1, finiteOr(opts.slotCount, Math.max(1, nodes.length)));
  const startAngle = finiteOr(opts.startAngle, -Math.PI / 2);
  const nodeStyle = opts.nodeStyle ?? 'circle';
  const defaultNodeR = nodeStyle === 'dot' ? 6 : 14;
  const baseNodeR = positiveOr(opts.nodeRadius, 2, defaultNodeR);
  const fontSize = Math.max(6, finiteOr(opts.fontSize, 14));
  const outerFontSize = Math.max(6, finiteOr(opts.outerFontSize, 12));
  const seedBase = finiteOr(opts.seedBase, 28100);

  if (opts.showRing !== false && wheelR > 0.5) {
    roughCircle(ctx, cx, cy, wheelR, {
      fill: opts.ringFill,
      stroke: opts.ringStroke ?? pal.ghost,
      lw: positiveOr(opts.ringLw, 0.5, 1.5),
      dash: opts.ringDash ?? [5, 5],
      alpha: clamp(finiteOr(opts.ringAlpha, 1), 0, 1),
      seed: seedBase,
    });
  }

  const maxWheelHitR =
    slotCount > 1 && wheelR > 0
      ? Math.max(1.5, wheelR * Math.sin(Math.PI / slotCount) * 0.96)
      : Number.POSITIVE_INFINITY;

  const positions: WheelNodePosition[] = [];

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    const safeSlot = finiteOr(node.slot, i);
    const [x, y] = circleOrbitPoint(cx, cy, wheelR, safeSlot, slotCount, startAngle);
    const nodeR = positiveOr(node.radius, 2, baseNodeR);
    const rawHitR =
      node.hitRadius !== undefined && Number.isFinite(node.hitRadius)
        ? node.hitRadius
        : opts.hitRadius;
    const hitR = Math.min(positiveOr(rawHitR, 4, nodeR + 4), maxWheelHitR);
    const alpha = clamp(finiteOr(node.alpha, 1), 0, 1);
    const lw = positiveOr(node.lw, 0.5, 1.8);
    const toneColors = node.tone ? resolveToneColors(pal, node.tone) : null;
    const fill = node.fill ?? (toneColors ? toneColors.soft : pal.cardBg);
    const stroke = node.stroke ?? (toneColors ? toneColors.stroke : pal.blue);

    if (nodeStyle === 'dot') {
      drawDotWithAlpha(ctx, x, y, nodeR, node.fill ?? stroke, node.stroke ?? pal.bg, lw, alpha);
    } else {
      roughCircle(ctx, x, y, nodeR, {
        fill,
        stroke,
        lw,
        alpha,
        seed: seedBase + 100 + i * 19,
      });
    }

    if (node.label) {
      const defaultLabelColor = nodeStyle === 'dot' ? pal.bg : node.tone ? stroke : pal.ink;
      handLabel(ctx, node.label, x, y, {
        size: fontSize,
        color: node.labelColor ?? defaultLabelColor,
        halo: nodeStyle === 'dot' ? pal.halo : undefined,
        alpha,
      });
    }

    if (node.struckOut) {
      const cr = Math.max(2, nodeR * 0.72);
      const strikeCol = node.strikeColor ?? pal.red;
      const strikeAlpha = Math.min(1, alpha * 0.9);
      roughLine(ctx, x - cr, y - cr, x + cr, y + cr, {
        stroke: strikeCol,
        lw: 2,
        alpha: strikeAlpha,
        seed: seedBase + 300 + i * 13,
        doubleStroke: false,
      });
      roughLine(ctx, x + cr, y - cr, x - cr, y + cr, {
        stroke: strikeCol,
        lw: 2,
        alpha: strikeAlpha,
        seed: seedBase + 350 + i * 13,
        doubleStroke: false,
      });
    }

    if (node.outerLabel) {
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);
      const fallbackAngle = startAngle + (safeSlot / slotCount) * Math.PI * 2;
      const ux = dist > 1e-6 ? dx / dist : Math.cos(fallbackAngle);
      const uy = dist > 1e-6 ? dy / dist : Math.sin(fallbackAngle);
      const defaultOuterDist = nodeStyle === 'dot' ? nodeR + 16 : nodeR + 12;
      const outerDist = Math.max(0, finiteOr(opts.outerOffset, defaultOuterDist));
      handLabel(ctx, node.outerLabel, x + ux * outerDist, y + uy * outerDist, {
        size: outerFontSize,
        color: node.outerColor ?? (node.tone ? stroke : pal.muted),
        halo: pal.halo,
        alpha,
      });
    }

    if (node.onClick || node.hoverTag) {
      registerRegion({
        id: node.id,
        x,
        y,
        w: hitR * 2,
        h: hitR * 2,
        shape: 'circle',
        hoverTag: node.hoverTag,
        cursor: node.onClick ? 'pointer' : undefined,
        onClick: node.onClick,
      });
    }

    positions.push({ id: node.id, x, y, slot: safeSlot });
  }

  return positions;
}

/** Computes a centered grid geometry inside the panel layout with strictly positive cell dimensions. */
export function computeGridLayout(
  layout: PanelLayout,
  rows: number,
  cols: number,
  opts: ComputeGridLayoutOptions = {}
): GridLayout {
  const safeRows = Math.max(1, Math.floor(finiteOr(rows, 1)));
  const safeCols = Math.max(1, Math.floor(finiteOr(cols, 1)));
  const stage = computeStageBox(layout, {
    topY: opts.topY,
    bottomPad: opts.bottomPad ?? 24,
    sidePad: opts.sidePad ?? 28,
    centerShiftX: opts.centerShiftX,
    centerShiftY: opts.centerShiftY,
  });

  const gapX = Math.max(0, finiteOr(opts.gapX, 0));
  const gapY = Math.max(0, finiteOr(opts.gapY, 0));
  const minCellW = Math.max(4, finiteOr(opts.minCellW, 8));
  const minCellH = Math.max(4, finiteOr(opts.minCellH, 8));

  const availW = Math.max(minCellW * safeCols, stage.w - Math.max(0, safeCols - 1) * gapX);
  const availH = Math.max(minCellH * safeRows, stage.h - Math.max(0, safeRows - 1) * gapY);

  let cellW = availW / safeCols;
  let cellH = availH / safeRows;

  if (opts.maxCellW !== undefined && Number.isFinite(opts.maxCellW)) {
    cellW = Math.min(cellW, Math.max(minCellW, opts.maxCellW));
  }
  if (opts.maxCellH !== undefined && Number.isFinite(opts.maxCellH)) {
    cellH = Math.min(cellH, Math.max(minCellH, opts.maxCellH));
  }

  if (opts.square) {
    const minSquare = Math.max(minCellW, minCellH);
    const side = Math.max(minSquare, Math.min(cellW, cellH));
    cellW = side;
    cellH = side;
  }

  cellW = Math.max(minCellW, cellW);
  cellH = Math.max(minCellH, cellH);

  const totalW = safeCols * cellW + Math.max(0, safeCols - 1) * gapX;
  const totalH = safeRows * cellH + Math.max(0, safeRows - 1) * gapY;
  const gx = stage.cx - totalW / 2;
  const gy = stage.cy - totalH / 2;

  const cellCenter = (r: number, c: number): [number, number] => {
    const sr = finiteOr(r, 0);
    const sc = finiteOr(c, 0);
    return [gx + sc * (cellW + gapX) + cellW / 2, gy + sr * (cellH + gapY) + cellH / 2];
  };

  return {
    rows: safeRows,
    cols: safeCols,
    gx,
    gy,
    cellW,
    cellH,
    gapX,
    gapY,
    totalW,
    totalH,
    cellCenter,
  };
}

/** Renders rounded grid cells with primary/secondary labels and registers rectangular hit regions when interactive. */
export function drawCellGrid(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  grid: GridLayout,
  cells: ReadonlyArray<GridCellSpec>,
  registerRegion: (r: InteractiveHitRegion) => void,
  opts: DrawCellGridOptions = {}
): void {
  const safeCellW = Math.max(4, finiteOr(grid.cellW, 24));
  const safeCellH = Math.max(4, finiteOr(grid.cellH, 24));
  const safeGx = finiteOr(grid.gx, 0);
  const safeGy = finiteOr(grid.gy, 0);
  const safeGapX = Math.max(0, finiteOr(grid.gapX, 0));
  const safeGapY = Math.max(0, finiteOr(grid.gapY, 0));

  const reqInset = Math.max(0, finiteOr(opts.inset, 2));
  const insetX = Math.min(reqInset, Math.max(0, (safeCellW - 4) / 2));
  const insetY = Math.min(reqInset, Math.max(0, (safeCellH - 4) / 2));
  const boxW = Math.max(4, safeCellW - insetX * 2);
  const boxH = Math.max(4, safeCellH - insetY * 2);

  const radius = Math.max(0, finiteOr(opts.radius, 6));
  const fontSize = Math.max(6, finiteOr(opts.fontSize, 14));
  const subFontSize = Math.max(6, finiteOr(opts.subFontSize, 10));
  const defaultLw = positiveOr(opts.lw, 0.5, 1.3);
  const activeLw = positiveOr(opts.activeLw, 0.5, 2.2);
  const seedBase = finiteOr(opts.seedBase, 28500);

  for (let i = 0; i < cells.length; i++) {
    const cell = cells[i];
    const sr = finiteOr(cell.row, 0);
    const sc = finiteOr(cell.col, 0);
    const bx = safeGx + sc * (safeCellW + safeGapX) + insetX;
    const by = safeGy + sr * (safeCellH + safeGapY) + insetY;
    const toneColors = cell.tone ? resolveToneColors(pal, cell.tone) : null;
    const fill = cell.fill ?? (toneColors ? toneColors.soft : cell.active ? pal.blueSoft : pal.cardBg);
    const stroke = cell.stroke ?? (toneColors ? toneColors.stroke : cell.active ? pal.blue : pal.cardBorder);
    const lw = positiveOr(cell.lw, 0.5, cell.active ? activeLw : defaultLw);
    const alpha = clamp(finiteOr(cell.alpha, 1), 0, 1);

    roughRoundRect(ctx, bx, by, boxW, boxH, radius, {
      fill,
      stroke,
      lw,
      alpha,
      seed: seedBase + i * 19,
    });

    const textColor = cell.labelColor ?? (cell.tone || cell.active ? stroke : pal.ink);
    if (cell.subLabel) {
      handLabel(ctx, cell.label, bx + boxW / 2, by + boxH * 0.38, {
        size: fontSize,
        color: textColor,
        alpha,
      });
      handLabel(ctx, cell.subLabel, bx + boxW / 2, by + boxH * 0.72, {
        size: subFontSize,
        color: cell.subLabelColor ?? pal.muted,
        alpha,
      });
    } else {
      handLabel(ctx, cell.label, bx + boxW / 2, by + boxH / 2, {
        size: fontSize,
        color: textColor,
        alpha,
      });
    }

    if (cell.onClick || cell.hoverTag) {
      registerRegion({
        id: cell.id,
        x: bx,
        y: by,
        w: boxW,
        h: boxH,
        shape: 'rect',
        hoverTag: cell.hoverTag,
        cursor: cell.onClick ? 'pointer' : undefined,
        onClick: cell.onClick,
      });
    }
  }
}

/** Creates a Cartesian coordinate mapping inside `box` while guarding against zero or inverted spans. */
export function createPlotFrame(
  box: Pick<StageBox, 'x' | 'y' | 'w' | 'h'>,
  domain: PlotDomain
): PlotFrame {
  const bx = finiteOr(box.x, 0);
  const by = finiteOr(box.y, 0);
  const bw = Math.max(1, finiteOr(box.w, 100));
  const bh = Math.max(1, finiteOr(box.h, 100));

  const [xMin, xMax, xSpan] = normalizeRange(domain.xMin, domain.xMax);
  const [yMin, yMax, ySpan] = normalizeRange(domain.yMin, domain.yMax);

  const toX = (x: number): number => bx + ((finiteOr(x, xMin) - xMin) / xSpan) * bw;
  const toY = (y: number): number => by + ((yMax - finiteOr(y, yMin)) / ySpan) * bh;
  const toXY = (x: number, y: number): [number, number] => [toX(x), toY(y)];

  return {
    box: { x: bx, y: by, w: bw, h: bh },
    domain: { xMin, xMax, yMin, yMax },
    toX,
    toY,
    toXY,
  };
}

/** Renders dashed grid lines, arrowed X/Y axes, numeric tick labels, and optional axis titles. */
export function drawPlotGridAndAxes(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  frame: PlotFrame,
  opts: DrawPlotAxesOptions = {}
): void {
  const { x: bx, y: by, w: bw, h: bh } = frame.box;
  const { xMin, xMax, yMin, yMax } = frame.domain;

  const axisColor = opts.axisColor ?? pal.ink;
  const gridColor = opts.gridColor ?? pal.ghost;
  const tickColor = opts.tickColor ?? pal.muted;
  const tickFontSize = Math.max(6, finiteOr(opts.tickFontSize, 13));
  const axisLabelFontSize = Math.max(6, finiteOr(opts.axisLabelFontSize, 17));
  const axisLw = positiveOr(opts.axisLw, 0.5, 2);
  const headSize = Math.max(2, finiteOr(opts.headSize, 8));
  const overhang = Math.max(0, finiteOr(opts.axisOverhang, 8));
  const seedBase = finiteOr(opts.seedBase, 15000);

  const xTicks = resolveAxisTicks(xMin, xMax, opts.xTicks, opts.xGridStep);
  const yTicks = resolveAxisTicks(yMin, yMax, opts.yTicks, opts.yGridStep);

  if (opts.showGrid !== false) {
    for (let i = 0; i < xTicks.length; i++) {
      const sx = frame.toX(xTicks[i]);
      roughLine(ctx, sx, by, sx, by + bh, {
        stroke: gridColor,
        lw: 0.9,
        dash: PLOT_GRID_DASH,
        alpha: 0.55,
        seed: seedBase + i * 7,
      });
    }
    for (let i = 0; i < yTicks.length; i++) {
      const sy = frame.toY(yTicks[i]);
      roughLine(ctx, bx, sy, bx + bw, sy, {
        stroke: gridColor,
        lw: 0.9,
        dash: PLOT_GRID_DASH,
        alpha: 0.55,
        seed: seedBase + 100 + i * 7,
      });
    }
  }

  const defaultAxisY = yMin <= 0 && yMax >= 0 ? 0 : yMin;
  const defaultAxisX = xMin <= 0 && xMax >= 0 ? 0 : xMin;
  const axisYVal = clamp(finiteOr(opts.xAxisY, defaultAxisY), yMin, yMax);
  const axisXVal = clamp(finiteOr(opts.yAxisX, defaultAxisX), xMin, xMax);
  const ay = frame.toY(axisYVal);
  const ax = frame.toX(axisXVal);

  if (opts.showAxes !== false) {
    roughArrow(ctx, bx - overhang, ay, bx + bw + overhang, ay, {
      stroke: axisColor,
      lw: axisLw,
      headSize,
      seed: seedBase + 250,
    });
    roughArrow(ctx, ax, by + bh + overhang, ax, by - overhang, {
      stroke: axisColor,
      lw: axisLw,
      headSize,
      seed: seedBase + 260,
    });
  }

  if (opts.showTicks !== false) {
    for (let i = 0; i < xTicks.length; i++) {
      const tx = xTicks[i];
      const sx = frame.toX(tx);
      if (Math.abs(sx - ax) < 8 && ay < by + bh - 4) continue;
      const lbl = opts.formatXTick ? opts.formatXTick(tx) : formatTickValue(tx);
      handLabel(ctx, lbl, sx, ay + 14, {
        size: tickFontSize,
        color: tickColor,
        halo: pal.halo,
      });
    }
    for (let i = 0; i < yTicks.length; i++) {
      const ty = yTicks[i];
      const sy = frame.toY(ty);
      if (Math.abs(sy - ay) < 8 && ax > bx + 4) continue;
      const lbl = opts.formatYTick ? opts.formatYTick(ty) : formatTickValue(ty);
      handLabel(ctx, lbl, ax - 12, sy, {
        size: tickFontSize,
        color: tickColor,
        halo: pal.halo,
        align: 'right',
      });
    }
  }

  if (opts.xAxisLabel) {
    handLabel(ctx, opts.xAxisLabel, bx + bw + overhang + 12, ay, {
      size: axisLabelFontSize,
      color: axisColor,
      align: 'left',
      halo: pal.halo,
    });
  }
  if (opts.yAxisLabel) {
    handLabel(ctx, opts.yAxisLabel, ax, by - overhang - 14, {
      size: axisLabelFontSize,
      color: axisColor,
      align: 'center',
      halo: pal.halo,
    });
  }
}

/**
 * Renders a horizontal number line with optional ticks, end arrows, and marked points/hit regions.
 * Returns `{ toX }` mapping domain values to canvas X coordinates.
 */
export function drawNumberLine(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  registerRegion: (r: InteractiveHitRegion) => void,
  opts: DrawNumberLineOptions,
  marks: ReadonlyArray<NumberLineMark> = []
): { toX: (v: number) => number } {
  const x0 = finiteOr(opts.x, 0);
  const y0 = finiteOr(opts.y, 0);
  const w = Math.max(16, finiteOr(opts.w, 200));
  const [minVal, maxVal, span] = normalizeRange(opts.min, opts.max);
  const toX = (v: number): number => x0 + ((finiteOr(v, minVal) - minVal) / span) * w;

  const stroke = opts.stroke ?? pal.ink;
  const lw = positiveOr(opts.lw, 0.5, 1.8);
  const alpha = clamp(finiteOr(opts.alpha, 1), 0, 1);
  const tickFontSize = Math.max(6, finiteOr(opts.tickFontSize, 12));
  const labelFontSize = Math.max(6, finiteOr(opts.labelFontSize, 13));
  const tickHeight = positiveOr(opts.tickHeight, 2, 6);
  const seedBase = finiteOr(opts.seedBase, 29010);

  if (opts.trackLabel) {
    handLabel(ctx, opts.trackLabel, x0 - 12, y0, {
      size: labelFontSize,
      color: stroke,
      align: 'right',
      halo: pal.halo,
      alpha,
    });
  }

  roughLine(ctx, x0, y0, x0 + w, y0, {
    stroke,
    lw,
    alpha,
    seed: seedBase,
  });

  if (opts.arrowEnds) {
    const head = Math.min(8, Math.max(4, w * 0.04));
    const aLeft = Math.PI * 0.82;
    const aRight = Math.PI * 0.18;
    roughLine(ctx, x0, y0, x0 + Math.cos(aRight) * head, y0 - Math.sin(aRight) * head, {
      stroke,
      lw,
      alpha,
      seed: seedBase + 11,
      doubleStroke: false,
    });
    roughLine(ctx, x0, y0, x0 + Math.cos(aRight) * head, y0 + Math.sin(aRight) * head, {
      stroke,
      lw,
      alpha,
      seed: seedBase + 17,
      doubleStroke: false,
    });
    roughLine(ctx, x0 + w, y0, x0 + w + Math.cos(aLeft) * head, y0 - Math.sin(aLeft) * head, {
      stroke,
      lw,
      alpha,
      seed: seedBase + 23,
      doubleStroke: false,
    });
    roughLine(ctx, x0 + w, y0, x0 + w + Math.cos(aLeft) * head, y0 + Math.sin(aLeft) * head, {
      stroke,
      lw,
      alpha,
      seed: seedBase + 29,
      doubleStroke: false,
    });
  }

  const wantsTicks =
    opts.showTicks !== false &&
    (opts.ticks !== undefined || opts.tickStep !== undefined || opts.showTicks === true);
  if (wantsTicks) {
    const ticks = resolveAxisTicks(minVal, maxVal, opts.ticks, opts.tickStep);
    for (let i = 0; i < ticks.length; i++) {
      const tv = ticks[i];
      const tx = toX(tv);
      roughLine(ctx, tx, y0 - tickHeight / 2, tx, y0 + tickHeight / 2, {
        stroke: pal.muted,
        lw: 1.2,
        alpha,
        seed: seedBase + 100 + i * 7,
        doubleStroke: false,
      });
      const lbl = opts.formatTick ? opts.formatTick(tv) : formatTickValue(tv);
      handLabel(ctx, lbl, tx, y0 + tickHeight / 2 + 12, {
        size: tickFontSize,
        color: pal.muted,
        halo: pal.halo,
        alpha,
      });
    }
  }

  const interactiveXs = marks
    .filter((mark) => Boolean(mark.onClick || mark.hoverTag))
    .map((mark) => toX(mark.value))
    .filter((vx) => Number.isFinite(vx))
    .sort((a, b) => a - b);
  const distinctInteractiveXs: number[] = [];
  for (let i = 0; i < interactiveXs.length; i++) {
    const vx = interactiveXs[i];
    if (
      distinctInteractiveXs.length === 0 ||
      vx - distinctInteractiveXs[distinctInteractiveXs.length - 1] > 1e-6
    ) {
      distinctInteractiveXs.push(vx);
    }
  }

  for (let i = 0; i < marks.length; i++) {
    const mark = marks[i];
    const mx = toX(mark.value);
    const toneColors = mark.tone ? resolveToneColors(pal, mark.tone) : null;
    const markColor = mark.color ?? (toneColors ? toneColors.stroke : pal.blue);
    const markSoft = toneColors ? toneColors.soft : pal.blueSoft;
    const markR = positiveOr(mark.radius, 2, 5.5);
    const style = mark.style ?? 'dot';

    if (style === 'tick') {
      roughLine(ctx, mx, y0 - markR * 1.6, mx, y0 + markR * 1.6, {
        stroke: markColor,
        lw: 2.2,
        alpha,
        seed: seedBase + 300 + i * 17,
        doubleStroke: false,
      });
    } else if (style === 'circle') {
      roughCircle(ctx, mx, y0, markR, {
        fill: markSoft,
        stroke: markColor,
        lw: 2,
        alpha,
        seed: seedBase + 300 + i * 17,
      });
    } else {
      drawDotWithAlpha(ctx, mx, y0, markR, markColor, pal.bg, 1.5, alpha);
    }

    const pos = mark.labelPosition ?? 'above';
    const labelOffset = markR + 12;
    const labelY = pos === 'below' ? y0 + labelOffset : y0 - labelOffset;
    const subY = pos === 'below' ? y0 - labelOffset : y0 + labelOffset;

    if (mark.label) {
      handLabel(ctx, mark.label, mx, labelY, {
        size: labelFontSize,
        color: markColor,
        halo: pal.halo,
        alpha,
      });
    }
    if (mark.subLabel) {
      handLabel(ctx, mark.subLabel, mx, subY, {
        size: Math.max(6, labelFontSize - 1.5),
        color: pal.muted,
        halo: pal.halo,
        alpha,
      });
    }

    if (mark.onClick || mark.hoverTag) {
      let minNeighborDist = Number.POSITIVE_INFINITY;
      if (distinctInteractiveXs.length > 1) {
        let lo = 0;
        let hi = distinctInteractiveXs.length - 1;
        while (lo < hi) {
          const mid = (lo + hi) >>> 1;
          if (distinctInteractiveXs[mid] < mx) lo = mid + 1;
          else hi = mid;
        }
        let idx = lo;
        if (
          idx > 0 &&
          Math.abs(distinctInteractiveXs[idx - 1] - mx) <
            Math.abs(distinctInteractiveXs[idx] - mx)
        ) {
          idx = idx - 1;
        }
        if (idx > 0) {
          minNeighborDist = Math.min(
            minNeighborDist,
            distinctInteractiveXs[idx] - distinctInteractiveXs[idx - 1]
          );
        }
        if (idx < distinctInteractiveXs.length - 1) {
          minNeighborDist = Math.min(
            minNeighborDist,
            distinctInteractiveXs[idx + 1] - distinctInteractiveXs[idx]
          );
        }
      }
      const maxMarkHitR = Number.isFinite(minNeighborDist)
        ? Math.max(1.5, minNeighborDist * 0.48)
        : Number.POSITIVE_INFINITY;
      const hitR = Math.min(positiveOr(mark.hitRadius, 4, markR + 6), maxMarkHitR);
      registerRegion({
        id: mark.id ?? `nl-mark-${i}`,
        x: mx,
        y: y0,
        w: hitR * 2,
        h: hitR * 2,
        shape: 'circle',
        hoverTag: mark.hoverTag,
        cursor: mark.onClick ? 'pointer' : undefined,
        onClick: mark.onClick,
      });
    }
  }

  return { toX };
}

/** Renders a horizontally centered color-coded swatch and label legend row. */
export function drawLegendRow(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  items: ReadonlyArray<LegendItemSpec>,
  centerX: number,
  y: number,
  opts: DrawLegendRowOptions = {}
): void {
  if (items.length === 0) return;

  const safeCx = finiteOr(centerX, 0);
  const safeY = finiteOr(y, 0);
  const fontSize = Math.max(6, finiteOr(opts.fontSize, 13));
  const swatchSize = Math.max(2, finiteOr(opts.swatchSize, 4.5));
  let gap = Math.max(4, finiteOr(opts.gap, 18));
  const seedBase = finiteOr(opts.seedBase, 29500);
  const swatchW = swatchSize * 2.2;
  const textGap = 6;

  const canMeasure =
    opts.itemW === undefined && typeof ctx.measureText === 'function';
  if (canMeasure) {
    if (typeof ctx.save === 'function') ctx.save();
    ctx.font = `700 ${fontSize}px ${getCanvasHandFont()}`;
  }
  const widths = items.map((item) => {
    if (opts.itemW !== undefined && Number.isFinite(opts.itemW)) {
      return Math.max(16, opts.itemW);
    }
    if (canMeasure) {
      const m = ctx.measureText(item.label);
      if (m && Number.isFinite(m.width)) return swatchW + textGap + Math.max(8, m.width);
    }
    return swatchW + textGap + Math.max(8, item.label.length * fontSize * 0.56);
  });
  if (canMeasure && typeof ctx.restore === 'function') {
    ctx.restore();
  }

  const sumWidths = widths.reduce((acc, val) => acc + val, 0);
  if (opts.maxWidth !== undefined && Number.isFinite(opts.maxWidth) && items.length > 1) {
    const safeMaxW = Math.max(40, opts.maxWidth);
    const maxGap = (safeMaxW - sumWidths) / (items.length - 1);
    gap = clamp(maxGap, 4, gap);
  }

  const totalW = sumWidths + Math.max(0, items.length - 1) * gap;
  let curX = safeCx - totalW / 2;

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const toneColors = item.tone ? resolveToneColors(pal, item.tone) : null;
    const color = item.color ?? (toneColors ? toneColors.stroke : pal.muted);
    const alpha = clamp(finiteOr(item.alpha, 1), 0, 1);
    const swatch = item.swatch ?? 'dot';

    if (swatch === 'line') {
      roughLine(ctx, curX, safeY, curX + swatchW, safeY, {
        stroke: color,
        lw: 2.2,
        alpha,
        seed: seedBase + i * 13,
        doubleStroke: false,
      });
    } else if (swatch === 'box') {
      const boxSide = swatchSize * 2;
      roughRoundRect(ctx, curX, safeY - swatchSize, boxSide, boxSide, 2, {
        fill: toneColors ? toneColors.soft : pal.cardBg,
        stroke: color,
        lw: 1.5,
        alpha,
        seed: seedBase + i * 13,
      });
    } else {
      drawDotWithAlpha(ctx, curX + swatchSize, safeY, swatchSize, color, pal.bg, 1.3, alpha);
    }

    handLabel(ctx, item.label, curX + swatchW + textGap, safeY, {
      size: fontSize,
      color: pal.muted,
      halo: pal.halo,
      align: 'left',
      alpha,
    });

    curX += widths[i] + gap;
  }
}
