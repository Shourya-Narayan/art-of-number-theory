import { handLabel, roughRoundRect } from './roughEngine';
import type { InteractiveHitRegion, Palette, PanelLayout } from '../types/proof';

export type CanvasTone = 'blue' | 'gold' | 'green' | 'red' | 'violet';

export interface PillSpec<T = number> {
  id: string;
  label: string;
  value?: T;
  active: boolean;
  tone?: CanvasTone;
  onClick: () => void;
}

export interface DrawPillBarOptions {
  y?: number;
  pillW?: number;
  pillH?: number;
  gap?: number;
  radius?: number;
  fontSize?: number;
  seedBase?: number;
  centerX?: number;
}

function resolveToneColors(pal: Palette, tone: CanvasTone): { soft: string; stroke: string } {
  switch (tone) {
    case 'blue':
      return { soft: pal.blueSoft, stroke: pal.blue };
    case 'green':
      return { soft: pal.greenSoft, stroke: pal.green };
    case 'red':
      return { soft: pal.redSoft, stroke: pal.red };
    case 'violet':
      return { soft: pal.violetSoft, stroke: pal.violet };
    default:
      return { soft: pal.goldSoft, stroke: pal.gold };
  }
}

/** Hit-tests both top-left `'rect'` regions and center-anchored `'circle'` / ellipse regions. */
export function hitTestRegion(r: InteractiveHitRegion, x: number, y: number): boolean {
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
  const pillY = opts.y ?? layout.safeTop + 6;
  const pillH = opts.pillH ?? 24;
  const gap = opts.gap ?? 8;
  const radius = opts.radius ?? 8;
  const fontSize = opts.fontSize ?? 12;
  const seedBase = opts.seedBase ?? 28010;
  const maxAvailableW = Math.max(40, (layout.leftW - 32 - Math.max(0, count - 1) * gap) / Math.max(1, count));
  const pillW = Math.min(opts.pillW ?? 80, maxAvailableW);
  const totalW = count * pillW + Math.max(0, count - 1) * gap;
  const startX = (opts.centerX ?? layout.leftCx) - totalW / 2;

  for (let i = 0; i < count; i++) {
    const p = pills[i];
    const bx = startX + i * (pillW + gap);
    const { soft, stroke } = resolveToneColors(pal, p.tone ?? 'gold');
    roughRoundRect(ctx, bx, pillY, pillW, pillH, radius, {
      fill: p.active ? soft : pal.cardBg,
      stroke: p.active ? stroke : pal.cardBorder,
      lw: p.active ? 2 : 1.2,
      seed: seedBase + i * 17,
    });
    handLabel(ctx, p.label, bx + pillW / 2, pillY + pillH / 2, {
      size: fontSize,
      color: p.active ? stroke : pal.muted,
    });
    registerRegion({
      id: p.id,
      x: bx,
      y: pillY,
      w: pillW,
      h: pillH,
      cursor: 'pointer',
      onClick: p.onClick,
    });
  }

  return { y: pillY, bottomY: pillY + pillH, pillW };
}
