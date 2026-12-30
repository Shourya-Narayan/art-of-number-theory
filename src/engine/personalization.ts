import type { InkColor, ThemeMode } from '../types/proof';
import type { StudyOrderMode } from './studyArcs';

export type FloatingIslandId =
  | 'nav'
  | 'tools'
  | 'studio'
  | 'controls'
  | 'dock'
  | 'zoom'
  | 'mode'
  | 'slider';

export type IslandOrientation = 'horizontal' | 'vertical';

export type IslandToneId =
  | 'default'
  | 'glass'
  | 'indigo'
  | 'cobalt'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'violet';

export interface FloatingIslandConfig {
  opacity?: number; // 0.25 .. 1.0
  tone?: IslandToneId;
  x?: number;
  y?: number;
  orientation?: IslandOrientation;
}

export interface FloatingIslandMeta {
  id: FloatingIslandId;
  label: string;
  shortLabel: string;
  canRotateVertical: boolean;
}

export const FLOATING_ISLANDS: FloatingIslandMeta[] = [
  { id: 'nav', label: 'Navigation Bar', shortLabel: 'Navigation', canRotateVertical: true },
  { id: 'tools', label: 'Drawing Tools', shortLabel: 'Tools', canRotateVertical: true },
  { id: 'studio', label: 'Notes & Account', shortLabel: 'Notes', canRotateVertical: true },
  { id: 'controls', label: 'Display & Settings', shortLabel: 'Controls', canRotateVertical: true },
  { id: 'dock', label: 'Proof Story Dock', shortLabel: 'Story Dock', canRotateVertical: false },
  { id: 'zoom', label: 'Zoom Control', shortLabel: 'Zoom', canRotateVertical: true },
  { id: 'mode', label: 'View Mode Switch', shortLabel: 'View Mode', canRotateVertical: true },
  { id: 'slider', label: 'Parameter Slider', shortLabel: 'Slider', canRotateVertical: true },
];

export interface IslandToneMeta {
  id: IslandToneId;
  label: string;
  lightSwatch: string;
  darkSwatch: string;
}

export const ISLAND_TONES: IslandToneMeta[] = [
  { id: 'default', label: 'Default', lightSwatch: '#ffffff', darkSwatch: '#1f232b' },
  { id: 'glass', label: 'Frosted', lightSwatch: '#eef2f7', darkSwatch: '#272f3d' },
  { id: 'indigo', label: 'Indigo', lightSwatch: '#e8e7fb', darkSwatch: '#25244a' },
  { id: 'cobalt', label: 'Cobalt', lightSwatch: '#e3f0fb', darkSwatch: '#182b42' },
  { id: 'emerald', label: 'Emerald', lightSwatch: '#e3f5e8', darkSwatch: '#173226' },
  { id: 'amber', label: 'Amber', lightSwatch: '#fcf1d9', darkSwatch: '#362916' },
  { id: 'rose', label: 'Rose', lightSwatch: '#fce6ec', darkSwatch: '#3a1c28' },
  { id: 'violet', label: 'Violet', lightSwatch: '#efe7fc', darkSwatch: '#2c1f44' },
];

export type SurfaceThemeId = 'paper' | 'ivory' | 'obsidian' | 'slate';

export type AccentPaletteId = 'indigo' | 'cobalt' | 'emerald' | 'amber' | 'rose' | 'violet';

export type GridPatternId = 'dots' | 'graph' | 'ruled' | 'none';

export type PenWidthId = 'thin' | 'medium' | 'bold';

export type FontCategory = 'Whiteboard' | 'Sans-Serif' | 'Serif' | 'Monospace' | 'Handwriting';

export type FontPresetId =
  | 'inter'
  | 'shantell'
  | 'system'
  | 'arial'
  | 'helvetica'
  | 'verdana'
  | 'trebuchet'
  | 'tahoma'
  | 'segoe'
  | 'georgia'
  | 'times'
  | 'palatino'
  | 'garamond'
  | 'courier'
  | 'consolas'
  | 'caveat'
  | 'comic';

export interface SurfaceThemeMeta {
  id: SurfaceThemeId;
  label: string;
  subtitle: string;
  polarity: ThemeMode;
  bgHex: string;
  surfaceHex: string;
  inkHex: string;
  dotHex: string;
}

export const SURFACE_THEMES: SurfaceThemeMeta[] = [
  {
    id: 'paper',
    label: 'Paper Light',
    subtitle: 'Crisp studio whiteboard',
    polarity: 'light',
    bgHex: '#ffffff',
    surfaceHex: '#f8fafc',
    inkHex: '#1e1e24',
    dotHex: '#cbd5e1',
  },
  {
    id: 'ivory',
    label: 'Warm Ivory',
    subtitle: 'Low-glare parchment',
    polarity: 'light',
    bgHex: '#fbf8f1',
    surfaceHex: '#f3ede0',
    inkHex: '#25211a',
    dotHex: '#d8ceb9',
  },
  {
    id: 'obsidian',
    label: 'Obsidian Dark',
    subtitle: 'Deep matte charcoal',
    polarity: 'dark',
    bgHex: '#121212',
    surfaceHex: '#1c1c21',
    inkHex: '#f1f5f9',
    dotHex: '#2e2e36',
  },
  {
    id: 'slate',
    label: 'Slate Chalkboard',
    subtitle: 'Midnight blue-slate',
    polarity: 'dark',
    bgHex: '#0f1722',
    surfaceHex: '#162030',
    inkHex: '#eef4fb',
    dotHex: '#273549',
  },
];

export interface AccentPaletteMeta {
  id: AccentPaletteId;
  label: string;
  lightHex: string;
  darkHex: string;
}

export const ACCENT_PALETTES: AccentPaletteMeta[] = [
  { id: 'indigo', label: 'Indigo', lightHex: '#6965db', darkHex: '#8b87ff' },
  { id: 'cobalt', label: 'Cobalt', lightHex: '#1971c2', darkHex: '#4dabf7' },
  { id: 'emerald', label: 'Emerald', lightHex: '#2f9e44', darkHex: '#51cf66' },
  { id: 'amber', label: 'Amber', lightHex: '#d97706', darkHex: '#fbbf24' },
  { id: 'rose', label: 'Rose', lightHex: '#e11d48', darkHex: '#fb7185' },
  { id: 'violet', label: 'Violet', lightHex: '#7c3aed', darkHex: '#a78bfa' },
];

export interface GridPatternMeta {
  id: GridPatternId;
  label: string;
  description: string;
}

export const GRID_PATTERNS: GridPatternMeta[] = [
  { id: 'dots', label: 'Dot Grid', description: 'Subtle drafting dots' },
  { id: 'graph', label: 'Graph Paper', description: 'Crisp 24px square mesh' },
  { id: 'ruled', label: 'Ruled Lines', description: 'Notebook horizontal lines' },
  { id: 'none', label: 'Blank', description: 'Clean distraction-free canvas' },
];

export interface PenWidthMeta {
  id: PenWidthId;
  label: string;
  px: number;
}

export const PEN_WIDTHS: PenWidthMeta[] = [
  { id: 'thin', label: 'Thin', px: 2.1 },
  { id: 'medium', label: 'Medium', px: 3.2 },
  { id: 'bold', label: 'Bold', px: 4.8 },
];

export interface FontPreset {
  id: FontPresetId;
  label: string;
  category: FontCategory;
  uiStack: string;
  handStack: string;
  /** Optional canvas UI label stack so hand-drawn visuals can keep whiteboard lettering when prose uses Inter. */
  canvasUiStack?: string;
}

export const FONT_PRESETS: FontPreset[] = [
  {
    id: 'inter',
    label: 'Inter + Sketch Headings (Default)',
    category: 'Whiteboard',
    uiStack: '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    handStack: '"HandBarFix", "Caveat", "HandMathFallback", "Inter", system-ui, sans-serif',
    canvasUiStack: '"Shantell Sans", "Inter", system-ui, sans-serif',
  },
  {
    id: 'shantell',
    label: 'Shantell Sans (Whiteboard)',
    category: 'Whiteboard',
    uiStack: '"Shantell Sans", cursive, system-ui, sans-serif',
    handStack: '"HandBarFix", "Caveat", "HandMathFallback", "Inter", system-ui, sans-serif',
  },
  {
    id: 'system',
    label: 'System UI',
    category: 'Sans-Serif',
    uiStack: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    handStack: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  {
    id: 'arial',
    label: 'Arial',
    category: 'Sans-Serif',
    uiStack: 'Arial, Helvetica, sans-serif',
    handStack: 'Arial, Helvetica, sans-serif',
  },
  {
    id: 'helvetica',
    label: 'Helvetica',
    category: 'Sans-Serif',
    uiStack: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    handStack: '"Helvetica Neue", Helvetica, Arial, sans-serif',
  },
  {
    id: 'verdana',
    label: 'Verdana',
    category: 'Sans-Serif',
    uiStack: 'Verdana, Geneva, sans-serif',
    handStack: 'Verdana, Geneva, sans-serif',
  },
  {
    id: 'trebuchet',
    label: 'Trebuchet MS',
    category: 'Sans-Serif',
    uiStack: '"Trebuchet MS", "Lucida Grande", sans-serif',
    handStack: '"Trebuchet MS", "Lucida Grande", sans-serif',
  },
  {
    id: 'tahoma',
    label: 'Tahoma',
    category: 'Sans-Serif',
    uiStack: 'Tahoma, Geneva, Verdana, sans-serif',
    handStack: 'Tahoma, Geneva, Verdana, sans-serif',
  },
  {
    id: 'segoe',
    label: 'Segoe UI',
    category: 'Sans-Serif',
    uiStack: '"Segoe UI", Roboto, system-ui, sans-serif',
    handStack: '"Segoe UI", Roboto, system-ui, sans-serif',
  },
  {
    id: 'georgia',
    label: 'Georgia',
    category: 'Serif',
    uiStack: 'Georgia, "Times New Roman", serif',
    handStack: 'Georgia, "Times New Roman", serif',
  },
  {
    id: 'times',
    label: 'Times New Roman',
    category: 'Serif',
    uiStack: '"Times New Roman", Times, Georgia, serif',
    handStack: '"Times New Roman", Times, Georgia, serif',
  },
  {
    id: 'palatino',
    label: 'Palatino',
    category: 'Serif',
    uiStack: '"Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif',
    handStack: '"Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif',
  },
  {
    id: 'garamond',
    label: 'Garamond',
    category: 'Serif',
    uiStack: 'Garamond, Baskerville, Georgia, serif',
    handStack: 'Garamond, Baskerville, Georgia, serif',
  },
  {
    id: 'courier',
    label: 'Courier New',
    category: 'Monospace',
    uiStack: '"Courier New", Courier, monospace',
    handStack: '"Courier New", Courier, monospace',
  },
  {
    id: 'consolas',
    label: 'Consolas / Menlo',
    category: 'Monospace',
    uiStack: 'Consolas, Menlo, Monaco, "Liberation Mono", monospace',
    handStack: 'Consolas, Menlo, Monaco, "Liberation Mono", monospace',
  },
  {
    id: 'caveat',
    label: 'Caveat',
    category: 'Handwriting',
    uiStack: '"HandBarFix", "Caveat", "HandMathFallback", "Inter", sans-serif',
    handStack: '"HandBarFix", "Caveat", "HandMathFallback", "Inter", sans-serif',
  },
  {
    id: 'comic',
    label: 'Comic Sans MS',
    category: 'Handwriting',
    uiStack: '"Comic Sans MS", "Comic Neue", cursive, sans-serif',
    handStack: '"Comic Sans MS", "Comic Neue", cursive, sans-serif',
  },
];

export interface PersonalizationSettings {
  // Appearance
  surfaceTheme: SurfaceThemeId;
  accentPalette: AccentPaletteId;
  toolbarOpacity: number; // 0.25 .. 1.0 (default fallback for all islands)
  // Per-island appearance & layout overrides
  islands: Partial<Record<FloatingIslandId, FloatingIslandConfig>>;
  // Board
  movableToolbar: boolean;
  gridPattern: GridPatternId;
  defaultInk: InkColor;
  penWidth: PenWidthId;
  defaultSpeed: number; // 0.25 .. 2.0
  // Reading
  fontId: FontPresetId;
  readingScale: number; // 0.85 .. 1.25
  mathScale: number; // 0.90 .. 1.35
  reducedMotion: boolean;
  studyOrderMode: StudyOrderMode;
}

export const MIN_TOOLBAR_OPACITY = 0.25;
export const MAX_TOOLBAR_OPACITY = 1.0;
export const MIN_DEFAULT_SPEED = 0.25;
export const MAX_DEFAULT_SPEED = 2.0;
export const MIN_READING_SCALE = 0.85;
export const MAX_READING_SCALE = 1.25;
export const MIN_MATH_SCALE = 0.9;
export const MAX_MATH_SCALE = 1.35;

export const PERSONALIZATION_STORAGE_KEY = 'nt-personalization-v1';

export const DEFAULT_PERSONALIZATION: PersonalizationSettings = {
  surfaceTheme: 'paper',
  accentPalette: 'indigo',
  toolbarOpacity: 1.0,
  islands: {},
  movableToolbar: false,
  gridPattern: 'dots',
  defaultInk: 'gold',
  penWidth: 'medium',
  defaultSpeed: 0.5,
  fontId: 'inter',
  readingScale: 1.0,
  mathScale: 1.0,
  reducedMotion: false,
  studyOrderMode: 'arcs',
};

function clampStep(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  const clamped = Math.min(max, Math.max(min, value));
  return Math.round(clamped * 100) / 100;
}

export function clampToolbarOpacity(value: number): number {
  return clampStep(value, MIN_TOOLBAR_OPACITY, MAX_TOOLBAR_OPACITY, DEFAULT_PERSONALIZATION.toolbarOpacity);
}

export function clampDefaultSpeed(value: number): number {
  return clampStep(value, MIN_DEFAULT_SPEED, MAX_DEFAULT_SPEED, DEFAULT_PERSONALIZATION.defaultSpeed);
}

export function clampReadingScale(value: number): number {
  return clampStep(value, MIN_READING_SCALE, MAX_READING_SCALE, DEFAULT_PERSONALIZATION.readingScale);
}

export function clampMathScale(value: number): number {
  return clampStep(value, MIN_MATH_SCALE, MAX_MATH_SCALE, DEFAULT_PERSONALIZATION.mathScale);
}

/**
 * Computes a CSS percentage string ('0%'..'100%') for custom filled range tracks.
 */
export function rangeFillPercent(value: number, min: number, max: number): string {
  if (!Number.isFinite(value) || !Number.isFinite(min) || !Number.isFinite(max) || max <= min) {
    return '0%';
  }
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  return `${Math.round(pct * 10) / 10}%`;
}

export function isValidFloatingIslandId(val: unknown): val is FloatingIslandId {
  return typeof val === 'string' && FLOATING_ISLANDS.some((i) => i.id === val);
}

export function getFloatingIslandMeta(id: FloatingIslandId): FloatingIslandMeta {
  return FLOATING_ISLANDS.find((i) => i.id === id) ?? FLOATING_ISLANDS[0];
}

export function isValidIslandTone(val: unknown): val is IslandToneId {
  return typeof val === 'string' && ISLAND_TONES.some((t) => t.id === val);
}

export function getEffectiveIslandStyle(
  settings: PersonalizationSettings,
  id: FloatingIslandId
): { opacity: number; tone: IslandToneId } {
  const cfg = settings.islands[id];
  return {
    opacity: typeof cfg?.opacity === 'number' ? clampToolbarOpacity(cfg.opacity) : settings.toolbarOpacity,
    tone: cfg?.tone && isValidIslandTone(cfg.tone) ? cfg.tone : 'default',
  };
}

export function clampIslandPosition(
  x: number,
  y: number,
  width: number,
  height: number,
  viewportW: number,
  viewportH: number,
  margin = 8
): { x: number; y: number } {
  const safeW = Math.max(1, viewportW);
  const safeH = Math.max(1, viewportH);
  const maxX = Math.max(margin, safeW - Math.max(0, width) - margin);
  const maxY = Math.max(margin, safeH - Math.max(0, height) - margin);
  const cx = Number.isFinite(x) ? Math.min(maxX, Math.max(margin, x)) : margin;
  const cy = Number.isFinite(y) ? Math.min(maxY, Math.max(margin, y)) : margin;
  return { x: Math.round(cx), y: Math.round(cy) };
}

/**
 * Determines whether a dragged floating island is close enough to the left or right
 * viewport edge (below the top bar clearance) to auto-rotate into a vertical bar.
 */
export function resolveIslandSideOrientation(
  x: number,
  y: number,
  width: number,
  viewportW: number,
  canRotateVertical: boolean
): { orientation: IslandOrientation; side: 'left' | 'right' | null } {
  if (!canRotateVertical) {
    return { orientation: 'horizontal', side: null };
  }
  const edgeThreshold = 72;
  const topClearance = 64;
  if (y >= topClearance) {
    if (x <= edgeThreshold) {
      return { orientation: 'vertical', side: 'left' };
    }
    if (x + width >= viewportW - edgeThreshold) {
      return { orientation: 'vertical', side: 'right' };
    }
  }
  return { orientation: 'horizontal', side: null };
}

export function hasCustomIslandLayout(settings: PersonalizationSettings): boolean {
  for (const cfg of Object.values(settings.islands)) {
    if (!cfg) continue;
    if (typeof cfg.x === 'number' || typeof cfg.y === 'number' || cfg.orientation === 'vertical') {
      return true;
    }
  }
  return false;
}

export function resetAllIslandLayouts(
  settings: PersonalizationSettings
): PersonalizationSettings {
  const nextIslands: Partial<Record<FloatingIslandId, FloatingIslandConfig>> = {};
  for (const [key, cfg] of Object.entries(settings.islands)) {
    if (!cfg || !isValidFloatingIslandId(key)) continue;
    const preserved: FloatingIslandConfig = {};
    if (typeof cfg.opacity === 'number') preserved.opacity = cfg.opacity;
    if (cfg.tone && cfg.tone !== 'default') preserved.tone = cfg.tone;
    if (Object.keys(preserved).length > 0) {
      nextIslands[key] = preserved;
    }
  }
  return {
    ...settings,
    islands: nextIslands,
  };
}

export function updateFloatingIslandConfig(
  settings: PersonalizationSettings,
  id: FloatingIslandId,
  patch: Partial<FloatingIslandConfig>
): PersonalizationSettings {
  const prevCfg = settings.islands[id] ?? {};
  const merged: FloatingIslandConfig = { ...prevCfg, ...patch };
  if (merged.tone === 'default') delete merged.tone;
  if (merged.opacity === undefined) delete merged.opacity;
  if (merged.orientation === 'horizontal' && merged.x === undefined && merged.y === undefined) {
    delete merged.orientation;
  }
  const nextIslands = { ...settings.islands };
  if (Object.keys(merged).length === 0) {
    delete nextIslands[id];
  } else {
    nextIslands[id] = merged;
  }
  return {
    ...settings,
    islands: nextIslands,
  };
}

export function resetSingleIsland(
  settings: PersonalizationSettings,
  id: FloatingIslandId
): PersonalizationSettings {
  const nextIslands = { ...settings.islands };
  delete nextIslands[id];
  return {
    ...settings,
    islands: nextIslands,
  };
}

export function resetSingleIslandStyle(
  settings: PersonalizationSettings,
  id: FloatingIslandId
): PersonalizationSettings {
  const prevCfg = settings.islands[id];
  if (!prevCfg) return settings;
  const preserved: FloatingIslandConfig = {};
  if (typeof prevCfg.x === 'number' && typeof prevCfg.y === 'number') {
    preserved.x = prevCfg.x;
    preserved.y = prevCfg.y;
  }
  if (prevCfg.orientation) {
    preserved.orientation = prevCfg.orientation;
  }
  const nextIslands = { ...settings.islands };
  if (Object.keys(preserved).length === 0) {
    delete nextIslands[id];
  } else {
    nextIslands[id] = preserved;
  }
  return {
    ...settings,
    islands: nextIslands,
  };
}

export function getSurfaceTheme(id: unknown): SurfaceThemeMeta {
  if (typeof id === 'string') {
    const found = SURFACE_THEMES.find((s) => s.id === id);
    if (found) return found;
  }
  return SURFACE_THEMES[0];
}

export function getSurfaceThemeForPolarity(
  current: SurfaceThemeId,
  polarity: ThemeMode
): SurfaceThemeId {
  const meta = getSurfaceTheme(current);
  if (meta.polarity === polarity) return meta.id;
  return polarity === 'dark' ? 'obsidian' : 'paper';
}

export function getAccentPalette(id: unknown): AccentPaletteMeta {
  if (typeof id === 'string') {
    const found = ACCENT_PALETTES.find((a) => a.id === id);
    if (found) return found;
  }
  return ACCENT_PALETTES[0];
}

export function getGridPattern(id: unknown): GridPatternMeta {
  if (typeof id === 'string') {
    const found = GRID_PATTERNS.find((g) => g.id === id);
    if (found) return found;
  }
  return GRID_PATTERNS[0];
}

export function getPenWidth(id: unknown): PenWidthMeta {
  if (typeof id === 'string') {
    const found = PEN_WIDTHS.find((p) => p.id === id);
    if (found) return found;
  }
  return PEN_WIDTHS[1];
}

export function getPenWidthPx(id: unknown): number {
  return getPenWidth(id).px;
}

export function isValidInkColor(val: unknown): val is InkColor {
  return val === 'gold' || val === 'blue' || val === 'red' || val === 'green';
}

export function isValidStudyOrderMode(val: unknown): val is StudyOrderMode {
  return val === 'arcs' || val === 'book';
}

export function getFontPreset(id: unknown): FontPreset {
  if (typeof id === 'string') {
    const found = FONT_PRESETS.find((f) => f.id === id);
    if (found) return found;
  }
  return FONT_PRESETS[0];
}

function sanitizeIslands(
  raw: unknown
): Partial<Record<FloatingIslandId, FloatingIslandConfig>> {
  if (!raw || typeof raw !== 'object') return {};
  const src = raw as Record<string, unknown>;
  const out: Partial<Record<FloatingIslandId, FloatingIslandConfig>> = {};

  for (const meta of FLOATING_ISLANDS) {
    const entry = src[meta.id];
    if (!entry || typeof entry !== 'object') continue;
    const obj = entry as Record<string, unknown>;
    const clean: FloatingIslandConfig = {};

    if (typeof obj.opacity === 'number' && Number.isFinite(obj.opacity)) {
      clean.opacity = clampToolbarOpacity(obj.opacity);
    }
    if (isValidIslandTone(obj.tone) && obj.tone !== 'default') {
      clean.tone = obj.tone;
    }
    if (
      typeof obj.x === 'number' &&
      Number.isFinite(obj.x) &&
      typeof obj.y === 'number' &&
      Number.isFinite(obj.y)
    ) {
      clean.x = Math.round(obj.x);
      clean.y = Math.round(obj.y);
    }
    if (obj.orientation === 'vertical' && meta.canRotateVertical) {
      clean.orientation = 'vertical';
    } else if (obj.orientation === 'horizontal' && typeof clean.x === 'number') {
      clean.orientation = 'horizontal';
    }

    if (Object.keys(clean).length > 0) {
      out[meta.id] = clean;
    }
  }

  return out;
}

export function sanitizePersonalization(raw: unknown): PersonalizationSettings {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_PERSONALIZATION, islands: {} };
  }
  const obj = raw as Record<string, unknown>;
  const movableToolbar = Boolean(obj.movableToolbar);
  const toolbarOpacity =
    typeof obj.toolbarOpacity === 'number'
      ? clampToolbarOpacity(obj.toolbarOpacity)
      : DEFAULT_PERSONALIZATION.toolbarOpacity;
  const surfaceTheme = getSurfaceTheme(obj.surfaceTheme).id;
  const accentPalette = getAccentPalette(obj.accentPalette).id;
  const gridPattern = getGridPattern(obj.gridPattern).id;
  const defaultInk: InkColor = isValidInkColor(obj.defaultInk)
    ? obj.defaultInk
    : DEFAULT_PERSONALIZATION.defaultInk;
  const penWidth = getPenWidth(obj.penWidth).id;
  const defaultSpeed =
    typeof obj.defaultSpeed === 'number'
      ? clampDefaultSpeed(obj.defaultSpeed)
      : DEFAULT_PERSONALIZATION.defaultSpeed;
  const fontId = getFontPreset(obj.fontId).id;
  const readingScale =
    typeof obj.readingScale === 'number'
      ? clampReadingScale(obj.readingScale)
      : DEFAULT_PERSONALIZATION.readingScale;
  const mathScale =
    typeof obj.mathScale === 'number'
      ? clampMathScale(obj.mathScale)
      : DEFAULT_PERSONALIZATION.mathScale;
  const reducedMotion = Boolean(obj.reducedMotion);
  const studyOrderMode: StudyOrderMode = isValidStudyOrderMode(obj.studyOrderMode)
    ? obj.studyOrderMode
    : DEFAULT_PERSONALIZATION.studyOrderMode;
  // Note: islands are intentionally preserved even when movableToolbar is false
  // so disabling Movable Toolbars locks floating islands in place until Reset Layout is pressed.
  const islands = sanitizeIslands(obj.islands);

  return {
    surfaceTheme,
    accentPalette,
    toolbarOpacity,
    islands,
    movableToolbar,
    gridPattern,
    defaultInk,
    penWidth,
    defaultSpeed,
    fontId,
    readingScale,
    mathScale,
    reducedMotion,
    studyOrderMode,
  };
}

export function loadPersonalizationSettings(storage?: Storage): PersonalizationSettings {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return { ...DEFAULT_PERSONALIZATION, islands: {} };
    const raw = store.getItem(PERSONALIZATION_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PERSONALIZATION, islands: {} };
    return sanitizePersonalization(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_PERSONALIZATION, islands: {} };
  }
}

export function savePersonalizationSettings(
  settings: PersonalizationSettings,
  storage?: Storage
): void {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return;
    store.setItem(PERSONALIZATION_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}
