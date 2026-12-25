import { Check, Layers, Sparkles, Type } from 'lucide-react';
import { Suspense, useState, type CSSProperties } from 'react';
import {
  FONT_PRESETS,
  MAX_MATH_SCALE,
  MAX_READING_SCALE,
  MIN_MATH_SCALE,
  MIN_READING_SCALE,
  getFontPreset,
  rangeFillPercent,
  type FontCategory,
  type PersonalizationSettings,
} from '../../engine/personalization';
import { ChunkBoundary, createRetryableLazy } from '../ChunkBoundary';

const LazyMathText = createRetryableLazy(() =>
  import('../LazyMath').then((m) => ({ default: m.LazyMathText }))
);

const FONT_CATEGORIES: Array<'All' | FontCategory> = [
  'All',
  'Whiteboard',
  'Sans-Serif',
  'Serif',
  'Monospace',
  'Handwriting',
];

interface ReadingTabProps {
  settings: PersonalizationSettings;
  onUpdateSettings: (patch: Partial<PersonalizationSettings>) => void;
}

export function ReadingTab({ settings, onUpdateSettings }: ReadingTabProps) {
  const [fontCategory, setFontCategory] = useState<'All' | FontCategory>('All');

  const activeFont = getFontPreset(settings.fontId);
  const filteredFonts =
    fontCategory === 'All'
      ? FONT_PRESETS
      : FONT_PRESETS.filter((f) => f.category === fontCategory);
  const readingPct = Math.round(settings.readingScale * 100);
  const mathPct = Math.round(settings.mathScale * 100);

  return (
    <>
      {/* 1. Reading & Math Scale Sliders + Live Preview */}
      <div className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 space-y-4">
        <div className="space-y-3">
          {/* Reading text scale */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-bold text-[var(--ink)]">Reading Text Scale</span>
              <span
                id="readingScaleValue"
                className="text-[12.5px] font-bold text-[var(--accent)] tabular-nums"
              >
                {readingPct}%
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-semibold text-[var(--muted)] tabular-nums">85%</span>
              <input
                id="readingScaleSlider"
                type="range"
                min={MIN_READING_SCALE}
                max={MAX_READING_SCALE}
                step={0.05}
                value={settings.readingScale}
                style={
                  {
                    '--range-pct': rangeFillPercent(
                      settings.readingScale,
                      MIN_READING_SCALE,
                      MAX_READING_SCALE
                    ),
                  } as CSSProperties
                }
                onChange={(e) =>
                  onUpdateSettings({ readingScale: Number.parseFloat(e.target.value) })
                }
                aria-label="Reading text scale"
                className="sketch-range flex-1"
              />
              <span className="text-[11px] font-semibold text-[var(--muted)] tabular-nums">
                125%
              </span>
            </div>
          </div>

          {/* KaTeX Math scale */}
          <div className="space-y-1.5 pt-2 border-t border-[var(--island-border)]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-bold text-[var(--ink)]">
                Math Formula Scale (KaTeX)
              </span>
              <span
                id="mathScaleValue"
                className="text-[12.5px] font-bold text-[var(--accent)] tabular-nums"
              >
                {mathPct}%
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-semibold text-[var(--muted)] tabular-nums">90%</span>
              <input
                id="mathScaleSlider"
                type="range"
                min={MIN_MATH_SCALE}
                max={MAX_MATH_SCALE}
                step={0.05}
                value={settings.mathScale}
                style={
                  {
                    '--range-pct': rangeFillPercent(
                      settings.mathScale,
                      MIN_MATH_SCALE,
                      MAX_MATH_SCALE
                    ),
                  } as CSSProperties
                }
                onChange={(e) =>
                  onUpdateSettings({ mathScale: Number.parseFloat(e.target.value) })
                }
                aria-label="Math formula scale"
                className="sketch-range flex-1"
              />
              <span className="text-[11px] font-semibold text-[var(--muted)] tabular-nums">
                135%
              </span>
            </div>
          </div>
        </div>

        {/* Live Typography & KaTeX Preview */}
        <div
          className="px-4 py-3 rounded-lg bg-[var(--chip-bg)] border border-[var(--island-border)] text-[var(--ink)] leading-[1.75]"
          style={{
            fontFamily: activeFont.uiStack,
            fontSize: `${Math.round(15 * settings.readingScale * 10) / 10}px`,
          }}
        >
          <ChunkBoundary
            onReset={LazyMathText.reset}
            fallback={
              <span>
                Bézout&apos;s Identity: For integers a, b not both zero, there exist integers x, y
                with ax + by = gcd(a, b).
              </span>
            }
          >
            <Suspense
              fallback={
                <span>
                  Bézout&apos;s Identity: For integers a, b not both zero, there exist integers x, y
                  with ax + by = gcd(a, b).
                </span>
              }
            >
              <LazyMathText
                disableLinks
                text="Bézout's Identity: For integers $a, b$ not both zero, there exist $x, y \in \mathbb{Z}$ with $ax + by = \gcd(a,b)$."
              />
            </Suspense>
          </ChunkBoundary>
        </div>
      </div>

      {/* 2. Chapter Study Order */}
      <div className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 space-y-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] flex items-center justify-center shrink-0 mt-0.5">
            <Layers size={15} />
          </div>
          <div className="min-w-0">
            <div className="text-[13.5px] font-bold text-[var(--ink)]">Chapter Study Order</div>
            <p className="text-[11.5px] text-[var(--muted)] mt-0.5 leading-relaxed">
              Study Arcs interleaves each theorem with its worked examples and Level-1 drills. Book Order groups by Bridges, Theory, Examples, and Practice.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Chapter study order">
          {(
            [
              {
                id: 'arcs',
                label: 'Study Arcs',
                caption: 'Interleaved theory + practice',
              },
              {
                id: 'book',
                label: 'Book Order',
                caption: 'Classic textbook stages',
              },
            ] as const
          ).map((option) => {
            const active = settings.studyOrderMode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onUpdateSettings({ studyOrderMode: option.id })}
                className={`px-3 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                    : 'bg-[var(--chip-bg)] border-[var(--island-border)] text-[var(--ink)] hover:border-[var(--accent-border)]'
                }`}
              >
                <div className="text-[12.5px] font-bold leading-tight">{option.label}</div>
                <div className="text-[11px] text-[var(--muted)] mt-0.5 leading-snug">
                  {option.caption}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Reduced Motion Toggle */}
      <div className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 flex items-center justify-between gap-4">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles size={15} />
          </div>
          <div className="min-w-0">
            <div className="text-[13.5px] font-bold text-[var(--ink)]">Reduce Motion</div>
            <p className="text-[11.5px] text-[var(--muted)] mt-0.5 leading-relaxed">
              Minimizes UI transitions and step cross-fade animations for calmer reading.
            </p>
          </div>
        </div>
        <button
          type="button"
          id="reducedMotionToggle"
          role="switch"
          aria-checked={settings.reducedMotion}
          onClick={() => onUpdateSettings({ reducedMotion: !settings.reducedMotion })}
          className={`relative shrink-0 inline-flex h-6 w-11 items-center rounded-full border transition-colors cursor-pointer ${
            settings.reducedMotion
              ? 'bg-[var(--accent)] border-[var(--accent)]'
              : 'bg-[var(--chip-bg)] border-[var(--island-border)]'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
              settings.reducedMotion ? 'translate-x-5.5' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {/* 3. Clean Single-Scroll Font Picker (NO nested inner scrollbar) */}
      <div className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <Type size={15} className="text-[var(--accent)]" />
            <div className="text-[13.5px] font-bold text-[var(--ink)]">Typeface</div>
          </div>
          <span className="text-[11.5px] font-semibold text-[var(--accent)]">
            Active: {activeFont.label}
          </span>
        </div>

        {/* Category filter row */}
        <div className="flex items-center gap-1 flex-wrap">
          {FONT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFontCategory(cat)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                fontCategory === cat
                  ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                  : 'bg-[var(--chip-bg)] border-[var(--island-border)] text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Full-flow font cards: scrolls cleanly with the Reading pane */}
        <div id="fontPickerGrid" className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {filteredFonts.map((f) => {
            const selected = settings.fontId === f.id;
            return (
              <button
                key={f.id}
                type="button"
                id={`fontOption-${f.id}`}
                aria-pressed={selected}
                onClick={() => onUpdateSettings({ fontId: f.id })}
                className={`text-left px-3 py-2 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-1.5 ${
                  selected
                    ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                    : 'bg-[var(--chip-bg)]/65 border-[var(--island-border)] text-[var(--ink)] hover:bg-[var(--btn-hover)]'
                }`}
              >
                <div className="min-w-0">
                  <div
                    className="text-[13px] font-semibold truncate"
                    style={{ fontFamily: f.uiStack }}
                  >
                    {f.label}
                  </div>
                  <div className="text-[10px] text-[var(--muted)] mt-0.5">{f.category}</div>
                </div>
                {selected && <Check size={14} className="shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
