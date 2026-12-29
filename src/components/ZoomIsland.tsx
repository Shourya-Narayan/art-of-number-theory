import { Minus, Plus } from 'lucide-react';
import { memo } from 'react';
import {
  DEFAULT_ZOOM,
  canZoomIn,
  canZoomOut,
  formatZoomPercent,
} from '../engine/zoomControl';
import { useFloatingIsland, type FloatingIslandController } from '../hooks/useFloatingIsland';

interface ZoomIslandProps {
  zoom: number;
  hasPanOffset?: boolean;
  isReadingOnly?: boolean;
  islandController: FloatingIslandController;
  onZoomOut: () => void;
  onZoomIn: () => void;
  onResetZoom: () => void;
}

export const ZoomIsland = memo(function ZoomIsland({
  zoom,
  hasPanOffset = false,
  isReadingOnly = false,
  islandController,
  onZoomOut,
  onZoomIn,
  onResetZoom,
}: ZoomIslandProps) {
  const zoomIsland = useFloatingIsland<HTMLDivElement>('zoom', islandController);
  const isDefault = Math.abs(zoom - DEFAULT_ZOOM) < 0.005 && !hasPanOffset;
  const label = formatZoomPercent(zoom);

  return (
    <div
      id="zoomIsland"
      {...zoomIsland.props}
      className={`island zoom-island ${isReadingOnly && isDefault ? 'is-reading-quiet' : ''} ${zoomIsland.className}`}
      role="group"
      aria-label="Workspace zoom"
    >
      <button
        type="button"
        id="zoomOutBtn"
        className="tool-btn icon-only"
        disabled={!canZoomOut(zoom)}
        onClick={onZoomOut}
        title="Zoom out (Alt+Scroll Down or Ctrl+-)"
        aria-label="Zoom out"
      >
        <Minus size={14} />
      </button>

      <button
        type="button"
        id="zoomResetBtn"
        className={`tool-btn zoom-readout tabular-nums ${!isDefault ? 'is-modified' : ''}`}
        onClick={onResetZoom}
        title={
          isDefault
            ? 'Zoom level 100% (Alt+Scroll to zoom, Middle-drag to pan)'
            : `Reset zoom (${label}) and pan to center (Ctrl+0)`
        }
        aria-label={`Zoom ${label}, click to reset zoom and pan`}
      >
        {label}
      </button>

      <button
        type="button"
        id="zoomInBtn"
        className="tool-btn icon-only"
        disabled={!canZoomIn(zoom)}
        onClick={onZoomIn}
        title="Zoom in (Alt+Scroll Up or Ctrl++)"
        aria-label="Zoom in"
      >
        <Plus size={14} />
      </button>
    </div>
  );
});
