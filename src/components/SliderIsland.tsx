import { memo, type CSSProperties } from 'react';
import { rangeFillPercent } from '../engine/personalization';
import { useFloatingIsland, type FloatingIslandController } from '../hooks/useFloatingIsland';
import type { SliderConfig } from '../types/proof';

interface SliderIslandProps {
  slider: SliderConfig;
  value: number;
  extra?: Record<string, number>;
  islandController: FloatingIslandController;
  onChange: (v: number) => void;
}

export const SliderIsland = memo(function SliderIsland({ slider, value, extra, islandController, onChange }: SliderIslandProps) {
  const sliderIsland = useFloatingIsland<HTMLDivElement>('slider', islandController);
  return (
    <div
      id="sliderIsland"
      {...sliderIsland.props}
      className={`island ${sliderIsland.className}`}
      role="region"
      aria-label={slider.label}
    >
      <span className="slider-island-label text-[11.5px] font-bold text-[var(--muted)] whitespace-nowrap">
        {slider.label}
      </span>
      <input
        type="range"
        className="sketch-range slider-island-input w-[112px] sm:w-[138px]"
        min={slider.min}
        max={slider.max}
        step={slider.step}
        value={value}
        style={{ '--range-pct': rangeFillPercent(value, slider.min, slider.max) } as CSSProperties}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        aria-label={slider.label}
      />
      <span className="slider-island-value text-[12px] font-bold text-[var(--accent)] whitespace-nowrap tabular-nums min-w-[64px] text-right">
        {slider.formatValue(value, extra)}
      </span>
    </div>
  );
});
