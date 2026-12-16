// Pointer and keyboard input. Clicks on the twin are un-rotated by the
// current turn angle, so a difference can be marked on either painting.

import { ORIG, TWIN_C, W, H, hitRegions, panelScale, twinScale } from './render.js';
import { PANEL_W, PANEL_H } from './scenes.js';
import { twinAngle } from './state.js';

export function toCanvas(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

// Returns {panel, x, y} in painting coordinates, or null outside both.
export function paintingPoint(game, px, py) {
  const s = panelScale();
  if (px >= ORIG.x && px <= ORIG.x + ORIG.w && py >= ORIG.y && py <= ORIG.y + ORIG.h) {
    return { panel: 'orig', x: (px - ORIG.x) / s, y: (py - ORIG.y) / s };
  }
  const a = (twinAngle(game) * Math.PI) / 180;
  const ts = twinScale(game);
  const dx = px - TWIN_C.x;
  const dy = py - TWIN_C.y;
  const rx = dx * Math.cos(-a) - dy * Math.sin(-a);
  const ry = dx * Math.sin(-a) + dy * Math.cos(-a);
  const x = rx / ts + PANEL_W / 2;
  const y = ry / ts + PANEL_H / 2;
  if (x >= 0 && x <= PANEL_W && y >= 0 && y <= PANEL_H) return { panel: 'twin', x, y };
  return null;
}

export function hitButton(px, py) {
  for (let i = hitRegions.length - 1; i >= 0; i--) {
    const r = hitRegions[i];
    if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return r;
  }
  return null;
}
