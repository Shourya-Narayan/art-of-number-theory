import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ACCENT_PALETTES,
  DEFAULT_PERSONALIZATION,
  FLOATING_ISLANDS,
  FONT_PRESETS,
  GRID_PATTERNS,
  ISLAND_TONES,
  SURFACE_THEMES,
  clampDefaultSpeed,
  clampIslandPosition,
  clampMathScale,
  clampReadingScale,
  clampToolbarOpacity,
  getEffectiveIslandStyle,
  getFontPreset,
  getPenWidthPx,
  getSurfaceThemeForPolarity,
  hasCustomIslandLayout,
  rangeFillPercent,
  resetAllIslandLayouts,
  resetSingleIsland,
  resolveIslandSideOrientation,
  sanitizePersonalization,
  updateFloatingIslandConfig,
} from './personalization';

test('clampToolbarOpacity and speed/scale clamps enforce bounds', () => {
  assert.equal(clampToolbarOpacity(0.1), 0.25);
  assert.equal(clampToolbarOpacity(1.4), 1);
  assert.equal(clampToolbarOpacity(0.654), 0.65);
  assert.equal(clampToolbarOpacity(Number.NaN), DEFAULT_PERSONALIZATION.toolbarOpacity);

  assert.equal(clampDefaultSpeed(0.1), 0.25);
  assert.equal(clampDefaultSpeed(4.0), 2.0);
  assert.equal(clampReadingScale(0.5), 0.85);
  assert.equal(clampReadingScale(1.6), 1.25);
  assert.equal(clampMathScale(0.4), 0.9);
  assert.equal(clampMathScale(2.0), 1.35);

  assert.equal(rangeFillPercent(0.25, 0.25, 1.0), '0%');
  assert.equal(rangeFillPercent(1.0, 0.25, 1.0), '100%');
  assert.equal(rangeFillPercent(0.625, 0.25, 1.0), '50%');
});

test('FONT_PRESETS, SURFACE_THEMES, ACCENT_PALETTES, and GRID_PATTERNS provide complete curated sets', () => {
  const ids = new Set(FONT_PRESETS.map((f) => f.id));
  for (const required of ['inter', 'shantell', 'system', 'arial', 'helvetica', 'verdana', 'georgia', 'times', 'courier', 'consolas', 'caveat']) {
    assert.ok(ids.has(required as never), `Missing standard font preset: ${required}`);
  }
  assert.equal(getFontPreset('georgia').label, 'Georgia');
  assert.equal(getFontPreset('nonexistent').id, 'inter');

  assert.equal(SURFACE_THEMES.length, 4);
  assert.equal(ACCENT_PALETTES.length, 6);
  assert.equal(GRID_PATTERNS.length, 4);
  assert.equal(FLOATING_ISLANDS.length, 8);
  assert.equal(ISLAND_TONES.length, 8);
  assert.equal(getSurfaceThemeForPolarity('ivory', 'light'), 'ivory');
  assert.equal(getSurfaceThemeForPolarity('ivory', 'dark'), 'obsidian');
  assert.equal(getSurfaceThemeForPolarity('slate', 'dark'), 'slate');
  assert.equal(getSurfaceThemeForPolarity('slate', 'light'), 'paper');
  assert.ok(getPenWidthPx('thin') < getPenWidthPx('medium'));
  assert.ok(getPenWidthPx('medium') < getPenWidthPx('bold'));
});

test('sanitizePersonalization locks custom island positions in place when movableToolbar is disabled', () => {
  const locked = sanitizePersonalization({
    movableToolbar: false,
    toolbarOpacity: 0.72,
    fontId: 'georgia',
    islands: {
      tools: { x: 24, y: 180, orientation: 'vertical', opacity: 0.6, tone: 'cobalt' },
      dock: { x: 140, y: 640, orientation: 'vertical', opacity: 0.85, tone: 'emerald' },
      unknown: { x: 10, y: 10 },
    },
  });
  assert.equal(locked.movableToolbar, false);
  assert.equal(locked.toolbarOpacity, 0.72);
  assert.equal(locked.fontId, 'georgia');
  // Custom island position & vertical orientation are preserved (locked in place)
  assert.deepEqual(locked.islands.tools, {
    x: 24,
    y: 180,
    orientation: 'vertical',
    opacity: 0.6,
    tone: 'cobalt',
  });
  // Dock cannot rotate vertical, so orientation is stripped while x/y/style stay intact
  assert.deepEqual(locked.islands.dock, {
    x: 140,
    y: 640,
    opacity: 0.85,
    tone: 'emerald',
  });
  assert.equal(hasCustomIslandLayout(locked), true);

  // Reset layout restores positions & orientations while preserving custom opacity/tone
  const afterLayoutReset = resetAllIslandLayouts(locked);
  assert.equal(hasCustomIslandLayout(afterLayoutReset), false);
  assert.deepEqual(afterLayoutReset.islands.tools, { opacity: 0.6, tone: 'cobalt' });
  assert.deepEqual(afterLayoutReset.islands.dock, { opacity: 0.85, tone: 'emerald' });

  // Reset single island clears everything for that island
  const afterSingleReset = resetSingleIsland(afterLayoutReset, 'tools');
  assert.equal(afterSingleReset.islands.tools, undefined);
  assert.deepEqual(getEffectiveIslandStyle(afterSingleReset, 'tools'), {
    opacity: 0.72,
    tone: 'default',
  });
  assert.deepEqual(getEffectiveIslandStyle(afterSingleReset, 'dock'), {
    opacity: 0.85,
    tone: 'emerald',
  });

  // Update helper cleans up default tone cleanly
  const updated = updateFloatingIslandConfig(afterSingleReset, 'dock', { tone: 'default' });
  assert.deepEqual(updated.islands.dock, { opacity: 0.85 });
});

test('clampIslandPosition and resolveIslandSideOrientation handle edges and non-rotatable islands', () => {
  assert.deepEqual(clampIslandPosition(-50, -20, 200, 44, 1280, 800), { x: 8, y: 8 });
  assert.deepEqual(clampIslandPosition(1400, 900, 200, 44, 1280, 800), { x: 1072, y: 748 });

  assert.deepEqual(resolveIslandSideOrientation(20, 180, 240, 1280, true), {
    orientation: 'vertical',
    side: 'left',
  });
  assert.deepEqual(resolveIslandSideOrientation(1010, 240, 240, 1280, true), {
    orientation: 'vertical',
    side: 'right',
  });
  // Near top bar stays horizontal even close to left edge
  assert.deepEqual(resolveIslandSideOrientation(20, 20, 240, 1280, true), {
    orientation: 'horizontal',
    side: null,
  });
  // Middle of screen stays horizontal
  assert.deepEqual(resolveIslandSideOrientation(420, 300, 240, 1280, true), {
    orientation: 'horizontal',
    side: null,
  });
  // StoryDock (canRotateVertical = false) always stays horizontal
  assert.deepEqual(resolveIslandSideOrientation(12, 300, 600, 1280, false), {
    orientation: 'horizontal',
    side: null,
  });
});

test('sanitizePersonalization preserves extended appearance, board, and reading settings', () => {
  const customized = sanitizePersonalization({
    surfaceTheme: 'slate',
    accentPalette: 'emerald',
    movableToolbar: true,
    toolbarOpacity: 0.55,
    gridPattern: 'graph',
    defaultInk: 'blue',
    penWidth: 'bold',
    defaultSpeed: 1.25,
    fontId: 'courier',
    readingScale: 1.15,
    mathScale: 1.2,
    reducedMotion: true,
    studyOrderMode: 'book',
  });
  assert.equal(customized.surfaceTheme, 'slate');
  assert.equal(customized.accentPalette, 'emerald');
  assert.equal(customized.movableToolbar, true);
  assert.equal(customized.gridPattern, 'graph');
  assert.equal(customized.defaultInk, 'blue');
  assert.equal(customized.penWidth, 'bold');
  assert.equal(customized.defaultSpeed, 1.25);
  assert.equal(customized.readingScale, 1.15);
  assert.equal(customized.mathScale, 1.2);
  assert.equal(customized.reducedMotion, true);
  assert.equal(customized.studyOrderMode, 'book');

  assert.equal(DEFAULT_PERSONALIZATION.studyOrderMode, 'arcs');
  assert.equal(sanitizePersonalization({ studyOrderMode: 'invalid' }).studyOrderMode, 'arcs');
});
