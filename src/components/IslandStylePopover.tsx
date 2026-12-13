import { Check, Palette, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import {
  ISLAND_TONES,
  MAX_TOOLBAR_OPACITY,
  MIN_TOOLBAR_OPACITY,
  getEffectiveIslandStyle,
  getFloatingIslandMeta,
  rangeFillPercent,
  type FloatingIslandConfig,
  type FloatingIslandId,
  type IslandToneId,
  type PersonalizationSettings,
} from '../engine/personalization';
import type { ThemeMode } from '../types/proof';

interface IslandStylePopoverProps {
  islandId: FloatingIslandId;
  anchorX: number;
  anchorY: number;
  settings: PersonalizationSettings;
  theme: ThemeMode;
  onUpdateIsland: (id: FloatingIslandId, patch: Partial<FloatingIslandConfig>) => void;
  onResetIsland: (id: FloatingIslandId) => void;
  onOpenAppearanceSettings: () => void;
  onClose: () => void;
}

const POPOVER_WIDTH = 298;
const VIEWPORT_MARGIN = 12;

function computePopoverCoords(
  anchorX: number,
  anchorY: number,
  width: number,
  height: number
): { left: number; top: number } {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

  const maxLeft = Math.max(VIEWPORT_MARGIN, vw - width - VIEWPORT_MARGIN);
  const left = Math.max(VIEWPORT_MARGIN, Math.min(anchorX, maxLeft));

  // Prefer opening below the cursor; if it would overflow the bottom edge, flip upward above the anchor.
  const fitsBelow = anchorY + height + VIEWPORT_MARGIN <= vh;
  const preferredTop = fitsBelow ? anchorY : anchorY - height - 10;
  const maxTop = Math.max(VIEWPORT_MARGIN, vh - height - VIEWPORT_MARGIN);
  const top = Math.max(VIEWPORT_MARGIN, Math.min(preferredTop, maxTop));

  return { left, top };
}

export function IslandStylePopover({
  islandId,
  anchorX,
  anchorY,
  settings,
  theme,
  onUpdateIsland,
  onResetIsland,
  onOpenAppearanceSettings,
  onClose,
}: IslandStylePopoverProps) {
  const popRef = useRef<HTMLDivElement | null>(null);
  const meta = getFloatingIslandMeta(islandId);
  const { opacity, tone } = getEffectiveIslandStyle(settings, islandId);
  const cfg = settings.islands[islandId];
  const hasAnyOverride = Boolean(cfg && Object.keys(cfg).length > 0);

  const [coords, setCoords] = useState<{ left: number; top: number }>(() =>
    computePopoverCoords(anchorX, anchorY, POPOVER_WIDTH, 340)
  );

  useLayoutEffect(() => {
    const updatePosition = () => {
      const rect = popRef.current?.getBoundingClientRect();
      const w = rect && rect.width > 0 ? rect.width : POPOVER_WIDTH;
      const h = rect && rect.height > 0 ? rect.height : 340;
      setCoords(computePopoverCoords(anchorX, anchorY, w, h));
    };
    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [anchorX, anchorY, islandId]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (popRef.current && target && !popRef.current.contains(target)) {
        onClose();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleSelectTone = (nextTone: IslandToneId) => {
    onUpdateIsland(islandId, { tone: nextTone });
  };

  return (
    <div
      ref={popRef}
      id="islandStylePopover"
      role="dialog"
      aria-label={`Customize ${meta.label}`}
      style={{
        left: `${coords.left}px`,
        top: `${coords.top}px`,
        width: `${POPOVER_WIDTH}px`,
        maxHeight: `calc(100dvh - ${VIEWPORT_MARGIN * 2}px)`,
      }}
      className="fixed z-[80] overflow-y-auto rounded-2xl border border-[var(--island-border)] bg-[var(--drawer-bg)] backdrop-blur-xl shadow-[0_18px_46px_rgba(15,23,42,0.24)] dark:shadow-[0_22px_54px_rgba(0,0,0,0.68)] p-3.5 space-y-3"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <Palette size={14} className="text-[var(--accent)] shrink-0" />
          <span className="text-[12.5px] font-bold text-[var(--ink)] truncate">{meta.label}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="tool-btn icon-only !w-7 !h-7"
          aria-label="Close island menu"
        >
          <X size={14} />
        </button>
      </div>

      {/* Opacity Slider */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11.5px] font-semibold text-[var(--muted)]">Opacity</span>
          <span
            id="popoverIslandOpacityValue"
            className="text-[12px] font-bold text-[var(--accent)] tabular-nums"
          >
            {Math.round(opacity * 100)}%
          </span>
        </div>
        <input
          id="popoverIslandOpacitySlider"
          type="range"
          min={MIN_TOOLBAR_OPACITY}
          max={MAX_TOOLBAR_OPACITY}
          step={0.05}
          value={opacity}
          style={
            {
              '--range-pct': rangeFillPercent(
                opacity,
                MIN_TOOLBAR_OPACITY,
                MAX_TOOLBAR_OPACITY
              ),
            } as CSSProperties
          }
          onChange={(e) =>
            onUpdateIsland(islandId, { opacity: Number.parseFloat(e.target.value) })
          }
          aria-label={`${meta.label} opacity`}
          className="sketch-range w-full"
        />
      </div>

      {/* Color Tone Swatches */}
      <div className="space-y-1.5">
        <span className="text-[11.5px] font-semibold text-[var(--muted)] block">Color Tone</span>
        <div className="grid grid-cols-4 gap-1.5" role="radiogroup" aria-label={`${meta.label} color tone`}>
          {ISLAND_TONES.map((t) => {
            const active = tone === t.id;
            const swatch = theme === 'dark' ? t.darkSwatch : t.lightSwatch;
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={active}
                id={`popoverTone-${t.id}`}
                onClick={() => handleSelectTone(t.id)}
                className={`px-1.5 py-1.5 rounded-lg border text-[10.5px] font-semibold flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                    : 'bg-[var(--chip-bg)]/60 border-[var(--island-border)] text-[var(--ink)] hover:bg-[var(--btn-hover)]'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border border-black/15 dark:border-white/20 flex items-center justify-center"
                  style={{ backgroundColor: swatch }}
                  aria-hidden="true"
                >
                  {active && (
                    <Check
                      size={10}
                      className={theme === 'dark' ? 'text-white' : 'text-[var(--accent)]'}
                    />
                  )}
                </span>
                <span className="truncate max-w-full leading-none">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-2 border-t border-[var(--island-border)] flex items-center justify-between gap-2">
        <button
          type="button"
          id="popoverResetIslandBtn"
          disabled={!hasAnyOverride}
          onClick={() => {
            onResetIsland(islandId);
            onClose();
          }}
          className="tool-btn !h-7 !px-2 text-[11px] border border-[var(--island-border)]"
          title="Reset this island's position, opacity, and tone"
        >
          <RotateCcw size={12} />
          <span>Reset Island</span>
        </button>

        <button
          type="button"
          id="popoverAllSettingsBtn"
          onClick={() => {
            onClose();
            onOpenAppearanceSettings();
          }}
          className="tool-btn !h-7 !px-2 text-[11px] text-[var(--accent)]"
        >
          <SlidersHorizontal size={12} />
          <span>Settings…</span>
        </button>
      </div>
    </div>
  );
}
