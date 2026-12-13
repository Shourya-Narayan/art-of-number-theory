export type ThemeMode = 'light' | 'dark';
export type ToolMode = 'drag' | 'highlight' | 'pen';
export type InkColor = 'gold' | 'blue' | 'red' | 'green';
export type StageTag = 'Thm' | 'Ex' | 'L1' | 'L2' | 'L3';
export type ChipTone = 'ink' | 'blue' | 'red' | 'green' | 'gold' | 'violet';

export interface Palette {
  theme: ThemeMode;
  bg: string;
  dot: string;
  ink: string;
  muted: string;
  ghost: string;
  accent: string;
  blue: string;
  red: string;
  green: string;
  gold: string;
  violet: string;
  halo: string;
  cardBg: string;
  cardBorder: string;
  blueSoft: string;
  redSoft: string;
  greenSoft: string;
  goldSoft: string;
  violetSoft: string;
}

export interface PanelLayout {
  w: number;
  h: number;
  safeTop: number;
  safeBot: number;
  safeH: number;
  leftX: number;
  leftW: number;
  leftCx: number;
  leftCy: number;
  cardX: number;
  cardY: number;
  cardW: number;
  cardH: number;
  minCardY: number;
}

export interface FormulaChip {
  text: string;
  tag?: string;
  tone?: ChipTone;
}

export interface ProofStep {
  label: string;
  duration?: number; // base ms at 1.0x speed
  isResult?: boolean;
  chips: (param: number, state: Record<string, number>) => FormulaChip[];
}

export interface SliderConfig {
  label: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  formatValue: (v: number, extra?: Record<string, number>) => string;
}

export interface DragHandleHit {
  id: string;
  x: number;
  y: number;
  radius: number;
  onDrag: (
    nx: number,
    ny: number,
    layout: PanelLayout,
    setParam: (v: number) => void,
    setExtra: (k: string, v: number) => void
  ) => void;
}

export interface InteractiveHitRegion {
  id: string;
  /** Top-left X when `shape` is omitted/`'rect'`; center X when `shape === 'circle'`. */
  x: number;
  /** Top-left Y when `shape` is omitted/`'rect'`; center Y when `shape === 'circle'`. */
  y: number;
  w: number;
  h: number;
  shape?: 'rect' | 'circle';
  hoverTag?: string;
  cursor?: string;
  onClick?: () => void;
}

export interface ProofRenderArgs {
  ctx: CanvasRenderingContext2D;
  pal: Palette;
  layout: PanelLayout;
  stepIdx: number;
  t: number; // 0..1 animation progress within current step
  param: number;
  extra: Record<string, number>;
  hoverTag: string | null;
  pointer: { x: number; y: number } | null;
  registerHandle: (h: DragHandleHit) => void;
  registerRegion: (r: InteractiveHitRegion) => void;
  setParam?: (v: number) => void;
  setExtra?: (k: string, v: number) => void;
  navigateToProof?: (chapter: number, id: string, step?: number) => void;
}

export interface ProofModule {
  /** Unique live module identifier referenced by `ProofItemData.liveModuleId`. */
  id: string;
  chapter: number;
  badge: string;
  /** Short dock heading, strictly <= 38 characters. */
  title: string;
  stage: StageTag;
  hint?: string;
  slider?: SliderConfig;
  defaultExtra?: Record<string, number>;
  /** Set true when `render` reads `pointer` so WhiteboardCanvas repaints on passive hover. */
  usesPointerHover?: boolean;
  steps: ProofStep[];
  /**
   * Deterministic canvas renderer using `src/engine/roughEngine.ts` helpers.
   */
  render: (args: ProofRenderArgs) => void;
}

export interface ScribbleStroke {
  tool: 'highlight' | 'pen';
  color: InkColor;
  points: Array<{ x: number; y: number }>;
}

export interface SummaryLine {
  text: string;
  color?: string;
  size?: number;
  highlight?: string;
  divider?: boolean;
  tag?: string;
  indent?: number;
}
