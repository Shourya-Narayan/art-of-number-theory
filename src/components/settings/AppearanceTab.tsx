import { Check, RotateCcw } from 'lucide-react';
import type { CSSProperties } from 'react';
import {
  ACCENT_PALETTES,
  FLOATING_ISLANDS,
  ISLAND_TONES,
  MAX_TOOLBAR_OPACITY,
  MIN_TOOLBAR_OPACITY,
  SURFACE_THEMES,
  getEffectiveIslandStyle,
  rangeFillPercent,
  type FloatingIslandConfig,
  type FloatingIslandId,
  type IslandToneId,
  type PersonalizationSettings,
  type SurfaceThemeId,
} from '../../engine/personalization';
import type { ThemeMode } from '../../types/proof';

interface AppearanceTabProps {
  settings: PersonalizationSettings;
  theme: ThemeMode;
  selectedIsland: 'all' | FloatingIslandId;
  onSelectIsland: (target: 'all' | FloatingIslandId) => void;
  onSelectSurfaceTheme: (next: SurfaceThemeId) => void;
  onUpdateSettings: (patch: Partial<PersonalizationSettings>) => void;
  onUpdateIsland: (id: FloatingIslandId, patch: Partial<FloatingIslandConfig>) => void;
  onResetIslandStyle: (id: FloatingIslandId | 'all') => void;
}

export function AppearanceTab({
  settings,
  theme,
  selectedIsland,
  onSelectIsland,
  onSelectSurfaceTheme,
  onUpdateSettings,
  onUpdateIsland,
  onResetIslandStyle,
}: AppearanceTabProps) {
  const selectedIslandStyle =
    selectedIsland === 'all'
      ? {
          opacity: settings.toolbarOpacity,
          tone: (() => {
            const first = getEffectiveIslandStyle(settings, FLOATING_ISLANDS[0].id).tone;
            const allSame = FLOATING_ISLANDS.every(
              (i) => getEffectiveIslandStyle(settings, i.id).tone === first
            );
            return allSame ? first : ('default' as IslandToneId);
          })(),
        }
      : getEffectiveIslandStyle(settings, selectedIsland);

  const opacityPct = Math.round(selectedIslandStyle.opacity * 100);

  const hasAnyIslandStyleOverride =
    selectedIsland === 'all'
      ? settings.toolbarOpacity !== 1 ||
        Object.values(settings.islands).some(
          (c) => typeof c?.opacity === 'number' || (c?.tone && c.tone !== 'default')
        )
      : Boolean(
          settings.islands[selectedIsland]?.opacity !== undefined ||
            (settings.islands[selectedIsland]?.tone &&
              settings.islands[selectedIsland]?.tone !== 'default')
        );

  const handleIslandOpacityChange = (val: number) => {
    if (selectedIsland === 'all') {
      const nextIslands = { ...settings.islands };
      for (const meta of FLOATING_ISLANDS) {
        const cfg = nextIslands[meta.id];
        if (cfg && typeof cfg.opacity === 'number') {
          const rest = { ...cfg };
          delete rest.opacity;
          if (Object.keys(rest).length === 0) {
            delete nextIslands[meta.id];
          } else {
            nextIslands[meta.id] = rest;
          }
        }
      }
      onUpdateSettings({ toolbarOpacity: val, islands: nextIslands });
    } else {
      onUpdateIsland(selectedIsland, { opacity: val });
    }
  };

  const handleIslandToneChange = (tone: IslandToneId) => {
    if (selectedIsland === 'all') {
      const nextIslands = { ...settings.islands };
      for (const meta of FLOATING_ISLANDS) {
        const prev = nextIslands[meta.id] ?? {};
        const merged: FloatingIslandConfig = { ...prev };
        if (tone === 'default') {
          delete merged.tone;
        } else {
          merged.tone = tone;
        }
        if (Object.keys(merged).length === 0) {
          delete nextIslands[meta.id];
        } else {
          nextIslands[meta.id] = merged;
        }
      }
      onUpdateSettings({ islands: nextIslands });
    } else {
      onUpdateIsland(selectedIsland, { tone });
    }
  };

  return (
    <>
      {/* Surface Themes */}
      <div className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-[13.5px] font-bold text-[var(--ink)]">Surface Theme</div>
            <p className="text-[11.5px] text-[var(--muted)] mt-0.5">
              Curated light and dark studio surfaces matched to proof readability.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {SURFACE_THEMES.map((s) => {
            const active = settings.surfaceTheme === s.id;
            return (
              <button
                key={s.id}
                type="button"
                id={`surfaceTheme-${s.id}`}
                onClick={() => onSelectSurfaceTheme(s.id)}
                aria-pressed={active}
                className={`text-left p-2.5 rounded-xl border transition-colors cursor-pointer flex items-center gap-3 ${
                  active
                    ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--ink)]'
                    : 'bg-[var(--chip-bg)]/60 border-[var(--island-border)] hover:bg-[var(--btn-hover)] text-[var(--ink)]'
                }`}
              >
                <span
                  className="w-11 h-9 rounded-lg border shrink-0 flex flex-col justify-between p-1.5"
                  style={{
                    backgroundColor: s.bgHex,
                    borderColor: s.dotHex,
                  }}
                  aria-hidden="true"
                >
                  <span
                    className="h-1.5 w-6 rounded-full"
                    style={{ backgroundColor: s.inkHex, opacity: 0.78 }}
                  />
                  <span className="flex items-center gap-1">
                    <span
                      className="h-1.5 w-3.5 rounded-full"
                      style={{ backgroundColor: s.dotHex }}
                    />
                    <span
                      className="h-1.5 w-2 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[12.5px] font-bold truncate">{s.label}</span>
                    {active && <Check size={13} className="shrink-0 text-[var(--accent)]" />}
                  </div>
                  <div className="text-[10.5px] text-[var(--muted)] truncate mt-0.5">
                    {s.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accent Palette */}
      <div className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 space-y-3">
        <div>
          <div className="text-[13.5px] font-bold text-[var(--ink)]">Accent Color</div>
          <p className="text-[11.5px] text-[var(--muted)] mt-0.5">
            Highlights active steps, controls, and slider tracks across light and dark modes.
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {ACCENT_PALETTES.map((pal) => {
            const active = settings.accentPalette === pal.id;
            const swatch = theme === 'dark' ? pal.darkHex : pal.lightHex;
            return (
              <button
                key={pal.id}
                type="button"
                id={`accentPalette-${pal.id}`}
                onClick={() => onUpdateSettings({ accentPalette: pal.id })}
                aria-pressed={active}
                className={`px-2.5 py-2 rounded-xl border transition-colors cursor-pointer flex flex-col items-center gap-1.5 ${
                  active
                    ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                    : 'bg-[var(--chip-bg)]/60 border-[var(--island-border)] hover:bg-[var(--btn-hover)] text-[var(--ink)]'
                }`}
              >
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center border border-black/10 dark:border-white/15"
                  style={{ backgroundColor: swatch }}
                  aria-hidden="true"
                >
                  {active && <Check size={13} className="text-white drop-shadow-sm" />}
                </span>
                <span className="text-[11px] font-semibold leading-none">{pal.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Floating Islands Opacity & Color Tone */}
      <div
        id="floatingIslandsStyleCard"
        className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 space-y-3.5"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[13.5px] font-bold text-[var(--ink)]">
              Floating Islands Opacity &amp; Tone
            </div>
            <p className="text-[11.5px] text-[var(--muted)] mt-0.5">
              Customize opacity and color tint globally or per floating island, or right-click any
              island on the board.
            </p>
          </div>
          <button
            type="button"
            id="resetIslandStyleBtn"
            disabled={!hasAnyIslandStyleOverride}
            onClick={() => onResetIslandStyle(selectedIsland)}
            className="tool-btn !h-7 !px-2 text-[11px] border border-[var(--island-border)] shrink-0"
          >
            <RotateCcw size={12} />
            <span>Reset Style</span>
          </button>
        </div>

        {/* Island Selector */}
        <div
          className="flex items-center gap-1.5 flex-wrap"
          role="tablist"
          aria-label="Select floating island to style"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedIsland === 'all'}
            id="islandSelect-all"
            onClick={() => onSelectIsland('all')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
              selectedIsland === 'all'
                ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                : 'bg-[var(--chip-bg)] border-[var(--island-border)] text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            All Islands
          </button>
          {FLOATING_ISLANDS.map((isl) => {
            const active = selectedIsland === isl.id;
            const hasCustom = Boolean(
              settings.islands[isl.id]?.opacity !== undefined ||
                (settings.islands[isl.id]?.tone && settings.islands[isl.id]?.tone !== 'default')
            );
            return (
              <button
                key={isl.id}
                type="button"
                role="tab"
                aria-selected={active}
                id={`islandSelect-${isl.id}`}
                onClick={() => onSelectIsland(isl.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                    : 'bg-[var(--chip-bg)] border-[var(--island-border)] text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span>{isl.shortLabel}</span>
                {hasCustom && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Opacity Meter */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12px] font-bold text-[var(--ink)]">Opacity</span>
            <span
              id="toolbarOpacityValue"
              className="text-[12.5px] font-bold text-[var(--accent)] tabular-nums"
            >
              {opacityPct}%
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-semibold text-[var(--muted)] tabular-nums">25%</span>
            <input
              id="toolbarOpacitySlider"
              type="range"
              min={MIN_TOOLBAR_OPACITY}
              max={MAX_TOOLBAR_OPACITY}
              step={0.05}
              value={selectedIslandStyle.opacity}
              style={
                {
                  '--range-pct': rangeFillPercent(
                    selectedIslandStyle.opacity,
                    MIN_TOOLBAR_OPACITY,
                    MAX_TOOLBAR_OPACITY
                  ),
                } as CSSProperties
              }
              onChange={(e) => handleIslandOpacityChange(Number.parseFloat(e.target.value))}
              aria-label="Floating island opacity"
              className="sketch-range flex-1"
            />
            <span className="text-[11px] font-semibold text-[var(--muted)] tabular-nums">100%</span>
          </div>
        </div>

        {/* Color Tone Picker */}
        <div className="space-y-2 pt-2 border-t border-[var(--island-border)]">
          <span className="text-[12px] font-bold text-[var(--ink)] block">Color Tone</span>
          <div
            className="grid grid-cols-4 sm:grid-cols-8 gap-1.5"
            role="radiogroup"
            aria-label="Floating island color tone"
          >
            {ISLAND_TONES.map((t) => {
              const active = selectedIslandStyle.tone === t.id;
              const swatch = theme === 'dark' ? t.darkSwatch : t.lightSwatch;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  id={`islandTone-${t.id}`}
                  onClick={() => handleIslandToneChange(t.id)}
                  className={`px-1.5 py-1.5 rounded-xl border transition-colors cursor-pointer flex flex-col items-center gap-1 ${
                    active
                      ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                      : 'bg-[var(--chip-bg)]/60 border-[var(--island-border)] hover:bg-[var(--btn-hover)] text-[var(--ink)]'
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-full border border-black/15 dark:border-white/20 flex items-center justify-center"
                    style={{ backgroundColor: swatch }}
                    aria-hidden="true"
                  >
                    {active && (
                      <Check
                        size={11}
                        className={theme === 'dark' ? 'text-white' : 'text-[var(--accent)]'}
                      />
                    )}
                  </span>
                  <span className="text-[10px] font-semibold leading-none truncate max-w-full">
                    {t.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
