import { Check, Gauge, Grid, Move, PenTool, RotateCcw } from 'lucide-react';
import type { CSSProperties } from 'react';
import {
  GRID_PATTERNS,
  MAX_DEFAULT_SPEED,
  MIN_DEFAULT_SPEED,
  PEN_WIDTHS,
  hasCustomIslandLayout,
  rangeFillPercent,
  type PersonalizationSettings,
} from '../../engine/personalization';
import type { InkColor, ThemeMode } from '../../types/proof';

const INK_OPTIONS: Array<{ id: InkColor; label: string; lightHex: string; darkHex: string }> = [
  { id: 'gold', label: 'Gold', lightHex: '#e67700', darkHex: '#ffd43b' },
  { id: 'blue', label: 'Blue', lightHex: '#1971c2', darkHex: '#4dabf7' },
  { id: 'red', label: 'Red', lightHex: '#e03131', darkHex: '#ff6b6b' },
  { id: 'green', label: 'Green', lightHex: '#2f9e44', darkHex: '#51cf66' },
];

const SPEED_QUICK_PRESETS = [0.5, 1, 1.5];

interface BoardTabProps {
  settings: PersonalizationSettings;
  theme: ThemeMode;
  onUpdateSettings: (patch: Partial<PersonalizationSettings>) => void;
  onResetAllIslandLayouts: () => void;
}

export function BoardTab({
  settings,
  theme,
  onUpdateSettings,
  onResetAllIslandLayouts,
}: BoardTabProps) {
  const hasCustomLayout = hasCustomIslandLayout(settings);

  return (
    <>
      {/* 1. Movable Floating Islands */}
      <div className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] flex items-center justify-center shrink-0 mt-0.5">
              <Move size={15} />
            </div>
            <div className="min-w-0">
              <div className="text-[13.5px] font-bold text-[var(--ink)]">Movable Toolbars</div>
              <p className="text-[11.5px] text-[var(--muted)] mt-0.5 leading-relaxed">
                Drag any floating island freely anywhere on the board. Drop bar islands near the
                left or right edge to rotate them vertically.
              </p>
            </div>
          </div>

          <button
            type="button"
            id="movableToolbarToggle"
            role="switch"
            aria-checked={settings.movableToolbar}
            onClick={() => onUpdateSettings({ movableToolbar: !settings.movableToolbar })}
            className={`relative shrink-0 inline-flex h-6 w-11 items-center rounded-full border transition-colors cursor-pointer ${
              settings.movableToolbar
                ? 'bg-[var(--accent)] border-[var(--accent)]'
                : 'bg-[var(--chip-bg)] border-[var(--island-border)]'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                settings.movableToolbar ? 'translate-x-5.5' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="pt-2.5 border-t border-[var(--island-border)] flex flex-wrap items-center justify-between gap-2.5">
          <span className="text-[11px] font-semibold text-[var(--muted)] leading-snug">
            {settings.movableToolbar
              ? 'Drag any blank space inside a floating island; toggle off above to lock islands in place.'
              : 'Tip: Press and hold any blank space inside a floating island to auto-activate and move it.'}
          </span>
          <button
            type="button"
            id="resetIslandLayoutBtn"
            disabled={!hasCustomLayout}
            onClick={onResetAllIslandLayouts}
            className="tool-btn !h-7 !px-2.5 text-[11.5px] border border-[var(--island-border)] bg-[var(--chip-bg)]/60 shrink-0"
          >
            <RotateCcw size={12} />
            <span>Reset Layout</span>
          </button>
        </div>
      </div>

      {/* 2. Whiteboard Grid Pattern */}
      <div className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 space-y-3">
        <div className="flex items-center gap-2">
          <Grid size={15} className="text-[var(--accent)]" />
          <div>
            <div className="text-[13.5px] font-bold text-[var(--ink)]">
              Whiteboard Background Grid
            </div>
            <p className="text-[11.5px] text-[var(--muted)] mt-0.5">
              Pick the drafting pattern shown behind geometric figures and derivations.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {GRID_PATTERNS.map((pat) => {
            const active = settings.gridPattern === pat.id;
            return (
              <button
                key={pat.id}
                type="button"
                id={`gridPattern-${pat.id}`}
                aria-pressed={active}
                onClick={() => onUpdateSettings({ gridPattern: pat.id })}
                className={`text-left p-2 rounded-xl border transition-colors cursor-pointer flex flex-col gap-2 ${
                  active
                    ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                    : 'bg-[var(--chip-bg)]/60 border-[var(--island-border)] hover:bg-[var(--btn-hover)] text-[var(--ink)]'
                }`}
              >
                <div
                  className={`h-11 w-full rounded-lg border border-[var(--island-border)] bg-[var(--bg)] grid-preview-${pat.id}`}
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between gap-1 px-0.5">
                  <span className="text-[11.5px] font-bold truncate">{pat.label}</span>
                  {active && <Check size={12} className="shrink-0" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Default Ink & Pen Stroke Width */}
      <div className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 space-y-3.5">
        <div className="flex items-center gap-2">
          <PenTool size={15} className="text-[var(--accent)]" />
          <div>
            <div className="text-[13.5px] font-bold text-[var(--ink)]">Default Annotation Ink</div>
            <p className="text-[11.5px] text-[var(--muted)] mt-0.5">
              Sets your starting pen color and stroke thickness for whiteboard scribbles.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap" role="group" aria-label="Default ink color">
            {INK_OPTIONS.map((ink) => {
              const active = settings.defaultInk === ink.id;
              const hex = theme === 'dark' ? ink.darkHex : ink.lightHex;
              return (
                <button
                  key={ink.id}
                  type="button"
                  id={`defaultInk-${ink.id}`}
                  aria-pressed={active}
                  onClick={() => onUpdateSettings({ defaultInk: ink.id })}
                  className={`px-2.5 py-1.5 rounded-lg border text-[11.5px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                      : 'bg-[var(--chip-bg)]/60 border-[var(--island-border)] text-[var(--ink)] hover:bg-[var(--btn-hover)]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/15"
                    style={{ backgroundColor: hex }}
                    aria-hidden="true"
                  />
                  <span>{ink.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5" role="group" aria-label="Pen stroke width">
            {PEN_WIDTHS.map((w) => {
              const active = settings.penWidth === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  id={`penWidth-${w.id}`}
                  aria-pressed={active}
                  onClick={() => onUpdateSettings({ penWidth: w.id })}
                  className={`px-2.5 py-1.5 rounded-lg border text-[11.5px] font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                      : 'bg-[var(--chip-bg)]/60 border-[var(--island-border)] text-[var(--ink)] hover:bg-[var(--btn-hover)]'
                  }`}
                >
                  <span
                    className="w-4 rounded-full bg-current"
                    style={{ height: `${Math.max(2, Math.round(w.px))}px` }}
                    aria-hidden="true"
                  />
                  <span>{w.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. Default Playback Speed */}
      <div className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Gauge size={15} className="text-[var(--accent)]" />
            <div>
              <div className="text-[13.5px] font-bold text-[var(--ink)]">
                Default Playback Speed
              </div>
              <p className="text-[11.5px] text-[var(--muted)] mt-0.5">
                Controls animation pacing for animated proofs and step walkthroughs.
              </p>
            </div>
          </div>
          <span
            id="defaultSpeedValue"
            className="shrink-0 text-[13px] font-bold text-[var(--accent)] tabular-nums"
          >
            {Math.round(settings.defaultSpeed * 100) / 100}×
          </span>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <span className="text-[11px] font-semibold text-[var(--muted)] tabular-nums">0.25×</span>
          <input
            id="defaultSpeedSlider"
            type="range"
            min={MIN_DEFAULT_SPEED}
            max={MAX_DEFAULT_SPEED}
            step={0.05}
            value={settings.defaultSpeed}
            style={
              {
                '--range-pct': rangeFillPercent(
                  settings.defaultSpeed,
                  MIN_DEFAULT_SPEED,
                  MAX_DEFAULT_SPEED
                ),
              } as CSSProperties
            }
            onChange={(e) =>
              onUpdateSettings({ defaultSpeed: Number.parseFloat(e.target.value) })
            }
            aria-label="Default playback speed"
            className="sketch-range flex-1"
          />
          <span className="text-[11px] font-semibold text-[var(--muted)] tabular-nums">2×</span>
        </div>

        <div className="flex items-center gap-1.5 pt-1">
          {SPEED_QUICK_PRESETS.map((preset) => {
            const active = Math.abs(settings.defaultSpeed - preset) < 0.02;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => onUpdateSettings({ defaultSpeed: preset })}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold tabular-nums transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                    : 'bg-[var(--chip-bg)] border-[var(--island-border)] text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {preset}×
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
