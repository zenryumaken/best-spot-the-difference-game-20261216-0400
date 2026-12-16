// Painted backdrops: one painter per place kind, driven by the scene
// palette. Both panels share the backdrop; only props can differ.

import { mulberry32 } from './random.js';
import { PANEL_W, PANEL_H } from './scenes.js';

function gradient(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

function disc(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill();
}

function hills(ctx, colour, base, amp, rand) {
  ctx.beginPath(); ctx.moveTo(0, PANEL_H);
  for (let x = 0; x <= PANEL_W; x += 40) {
    ctx.lineTo(x, base + Math.sin(x * 0.02 + rand() * 2) * amp);
  }
  ctx.lineTo(PANEL_W, PANEL_H); ctx.closePath();
  ctx.fillStyle = colour; ctx.fill();
}

function stars(ctx, rand, n, colour) {
  for (let i = 0; i < n; i++) disc(ctx, rand() * PANEL_W, rand() * PANEL_H * 0.55, 1.5 + rand() * 2, colour);
}

export function paintBackdrop(ctx, scene) {
  const [deep, mid, accent] = scene.palette;
  const rand = mulberry32(scene.seed ^ 0x5eed);
  gradient(ctx, mid, deep);

  if (scene.backdrop === 'sky' || scene.backdrop === 'gallery') {
    stars(ctx, rand, 70, accent);
    disc(ctx, PANEL_W * 0.82, 62, 30, accent);
    hills(ctx, deep, PANEL_H * 0.78, 16, rand);
  } else if (scene.backdrop === 'sea' || scene.backdrop === 'reef') {
    disc(ctx, PANEL_W * 0.16, 58, 28, accent);
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    for (let i = 0; i < 26; i++) {
      const y = PANEL_H * 0.45 + rand() * PANEL_H * 0.5;
      ctx.fillRect(rand() * PANEL_W, y, 26 + rand() * 40, 3);
    }
    hills(ctx, deep, PANEL_H * 0.88, 10, rand);
  } else if (scene.backdrop === 'shelves' || scene.backdrop === 'market') {
    for (let r = 0; r < 4; r++) {
      const y = PANEL_H * (0.30 + r * 0.21);
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(14, y, PANEL_W - 28, 9);
      ctx.fillStyle = accent;
      ctx.fillRect(14, y, PANEL_W - 28, 3);
    }
    stars(ctx, rand, 18, 'rgba(255,255,255,0.5)');
  } else if (scene.backdrop === 'street') {
    for (let i = 0; i < 7; i++) {
      const w = 58 + rand() * 40;
      const h = 120 + rand() * 150;
      ctx.fillStyle = i % 2 ? deep : 'rgba(0,0,0,0.35)';
      ctx.fillRect(i * (PANEL_W / 7), PANEL_H * 0.72 - h, w, h);
      ctx.fillStyle = accent;
      for (let wy = 0; wy < 4; wy++) for (let wx = 0; wx < 2; wx++) {
        if (rand() < 0.65) ctx.fillRect(i * (PANEL_W / 7) + 10 + wx * 26, PANEL_H * 0.72 - h + 16 + wy * 34, 13, 17);
      }
    }
    ctx.fillStyle = deep; ctx.fillRect(0, PANEL_H * 0.72, PANEL_W, PANEL_H * 0.28);
  } else if (scene.backdrop === 'snow') {
    stars(ctx, rand, 90, '#ffffff');
    hills(ctx, '#e8f4fb', PANEL_H * 0.74, 20, rand);
    hills(ctx, '#ffffff', PANEL_H * 0.86, 12, rand);
  } else if (scene.backdrop === 'desert') {
    disc(ctx, PANEL_W * 0.78, 66, 36, accent);
    hills(ctx, mid, PANEL_H * 0.7, 26, rand);
    hills(ctx, deep, PANEL_H * 0.86, 14, rand);
  } else { // garden
    disc(ctx, PANEL_W * 0.85, 56, 26, accent);
    hills(ctx, deep, PANEL_H * 0.72, 18, rand);
    hills(ctx, 'rgba(0,0,0,0.3)', PANEL_H * 0.88, 10, rand);
    for (let i = 0; i < 40; i++) disc(ctx, rand() * PANEL_W, PANEL_H * 0.7 + rand() * PANEL_H * 0.28, 2.5, accent);
  }

  // vignette so the props pop against the painting
  const v = ctx.createRadialGradient(PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.35, PANEL_W / 2, PANEL_H / 2, PANEL_W * 0.75);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(0,0,0,0.32)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}
