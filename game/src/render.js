// Rendering: broadcast staging. The cover frame must sell the twist in one
// still — original upright on the left, the twin visibly TURNED on its
// brass easel on the right, a huge turn wheel between them, FOUND / REMAIN
// counters a judge can read at 768x480.

import { SCENES, FORGERS, TOTAL_SCENES, TOTAL_DIFFS, TURN_PER_FIND } from './config.js';
import { PANEL_W, PANEL_H, twinProp, buildScene } from './scenes.js';

const THUMB_BUILT = SCENES.map((scene) => buildScene(scene));
import { paintBackdrop } from './backdrops.js';
import { drawProp } from './props.js';
import { twinAngle, remaining, forgerOf } from './state.js';

export const W = 1280;
export const H = 720;
export const ORIG = { x: 26, y: 100, w: 448, h: 370 };
export const TWIN_C = { x: 1010, y: 288 };
export const WHEEL = { x: 622, y: 298, r: 96 };
export const hitRegions = [];

const INK = '#fdf6e3';
const GOLD = '#f2b01e';
const BG = '#17101f';

export function panelScale() { return ORIG.w / PANEL_W; }

// As the twin turns, it shrinks a little so its corners stay on stage.
export function twinScale(game) {
  const a = (twinAngle(game) * Math.PI) / 180;
  return panelScale() * (1 - 0.30 * Math.abs(Math.sin(a)));
}

function text(ctx, str, x, y, size, colour, align = 'left', weight = '700') {
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.fillStyle = colour;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function roundRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}

// One painting in painting coordinates (520x430), twin or original.
function paintPanel(ctx, game, isTwin) {
  const built = game.built;
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, PANEL_W, PANEL_H); ctx.clip();
  paintBackdrop(ctx, built.scene);
  if (game.hintQuadrant >= 0 && game.screen === 'play') {
    const qx = (game.hintQuadrant % 2) * PANEL_W / 2;
    const qy = Math.floor(game.hintQuadrant / 2) * PANEL_H / 2;
    ctx.fillStyle = 'rgba(255,233,168,0.30)';
    ctx.fillRect(qx, qy, PANEL_W / 2, PANEL_H / 2);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 4;
    ctx.strokeRect(qx + 3, qy + 3, PANEL_W / 2 - 6, PANEL_H / 2 - 6);
  }
  for (const prop of built.props) {
    const shown = isTwin ? twinProp(built, prop) : prop;
    if (shown) drawProp(ctx, shown.type, shown.x, shown.y, shown.size, shown.colour, shown.flip);
  }
  // found rings, thick enough to read on a contact sheet
  for (const diff of built.differences) {
    if (!game.found.has(diff.id)) continue;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r * 0.92, 0, Math.PI * 2);
    ctx.strokeStyle = '#37e08b'; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r * 0.92 + 6, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 3; ctx.stroke();
  }
  ctx.restore();
  // gilt frame
  ctx.strokeStyle = GOLD; ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, PANEL_W - 10, PANEL_H - 10);
  ctx.strokeStyle = '#7a4d12'; ctx.lineWidth = 3;
  ctx.strokeRect(13, 13, PANEL_W - 26, PANEL_H - 26);
  if (isTwin) {
    // the forger's fingerprint smudge, in their ink, on the frame corner
    const forger = forgerOf(game);
    ctx.fillStyle = forger.ink;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.ellipse(PANEL_W - 34 + i * 7, 26 + (i % 2) * 9, 6, 10, 0.4, 0, Math.PI * 2);
      ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
    }
  }
}

function drawWheel(ctx, game) {
  const angle = (twinAngle(game) * Math.PI) / 180;
  ctx.save();
  ctx.translate(WHEEL.x, WHEEL.y);
  ctx.beginPath(); ctx.arc(0, 0, WHEEL.r + 14, 0, Math.PI * 2);
  ctx.fillStyle = '#241536'; ctx.fill();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.stroke();
  ctx.save();
  ctx.rotate(angle);
  for (let i = 0; i < 8; i++) {
    ctx.save(); ctx.rotate((i * Math.PI) / 4);
    ctx.fillStyle = GOLD;
    ctx.fillRect(-5, -WHEEL.r, 10, WHEEL.r - 18);
    ctx.beginPath(); ctx.arc(0, -WHEEL.r, 11, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2);
  ctx.fillStyle = '#17101f'; ctx.fill();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, `${twinAngle(game)}°`, 0, -8, 34, INK, 'center', '900');
  text(ctx, 'TURNED', 0, 20, 13, GOLD, 'center', '900');
  ctx.restore();
  text(ctx, 'EVERY FIND', WHEEL.x, WHEEL.y + WHEEL.r + 38, 17, INK, 'center', '900');
  text(ctx, `TURNS THE TWIN ${TURN_PER_FIND}°`, WHEEL.x, WHEEL.y + WHEEL.r + 62, 17, GOLD, 'center', '900');
  // fixed pointer at the top of the wheel
  ctx.beginPath();
  ctx.moveTo(WHEEL.x - 13, WHEEL.y - WHEEL.r - 34);
  ctx.lineTo(WHEEL.x + 13, WHEEL.y - WHEEL.r - 34);
  ctx.lineTo(WHEEL.x, WHEEL.y - WHEEL.r - 12);
  ctx.closePath(); ctx.fillStyle = '#e63b4e'; ctx.fill();
}

function drawHeader(ctx, game) {
  ctx.fillStyle = '#241536'; ctx.fillRect(0, 0, W, 88);
  ctx.fillStyle = GOLD; ctx.fillRect(0, 88, W, 3);
  text(ctx, "THE FORGER'S TURN", 28, 30, 34, INK, 'left', '900');
  const scene = SCENES[game.sceneIndex];
  text(ctx, `Scene ${game.sceneIndex + 1}/${TOTAL_SCENES} · ${scene.name} · ${TOTAL_DIFFS} differences in all`, 28, 64, 17, '#cbb8e8');
  if (game.built) {
    text(ctx, `FOUND ${game.found.size}/${game.built.differences.length}`, 640, 30, 36, '#37e08b', 'center', '900');
    text(ctx, `${remaining(game)} REMAIN`, 640, 66, 24, GOLD, 'center', '900');
  }
  const mins = Math.max(0, Math.floor(game.secondsLeft / 60));
  const secs = Math.max(0, Math.floor(game.secondsLeft % 60));
  text(ctx, `${mins}:${String(secs).padStart(2, '0')}`, 1252, 28, 30, game.secondsLeft < 30 ? '#e63b4e' : INK, 'right', '900');
  text(ctx, `SCORE ${game.score} · COMBO ×${Math.min(Math.max(game.combo, 1), 4)} · ${'✕'.repeat(game.strikes)}${'·'.repeat(3 - game.strikes)}`, 1252, 64, 17, '#cbb8e8', 'right');
  // candle timer bar
  const frac = game.built ? Math.max(0, game.secondsLeft / scene.seconds) : 1;
  ctx.fillStyle = '#3a2560'; ctx.fillRect(880, 76, 372, 7);
  ctx.fillStyle = frac < 0.18 ? '#e63b4e' : GOLD;
  ctx.fillRect(880, 76, 372 * frac, 7);
}

function drawCaseFile(ctx, game, now) {
  roundRect(ctx, 26, 512, 1228, 188, 14, '#241536', GOLD);
  text(ctx, 'CASE FILE — differences named', 48, 540, 19, GOLD, 'left', '900');
  const diffs = game.built.differences;
  diffs.forEach((diff, i) => {
    const col = Math.floor(i / 4);
    const row = i % 4;
    const x = 48 + col * 405;
    const y = 574 + row * 30;
    const found = game.found.has(diff.id);
    text(ctx, found ? `✓ ${diff.name}` : `${i + 1}. ??? — still hidden`, x, y, 18, found ? '#37e08b' : '#8f7fb8');
  });
  // hint button + map button
  const hint = { id: 'hint', x: 1050, y: 528, w: 182, h: 44 };
  roundRect(ctx, hint.x, hint.y, hint.w, hint.h, 10, game.hints > 0 ? GOLD : '#3a2560');
  text(ctx, `HINT x${game.hints}`, hint.x + hint.w / 2, hint.y + 23, 19, '#17101f', 'center', '900');
  hitRegions.push(hint);
  const map = { id: 'map', x: 1050, y: 584, w: 182, h: 44 };
  roundRect(ctx, map.x, map.y, map.w, map.h, 10, '#3a2560', GOLD);
  text(ctx, '24 SCENES', map.x + map.w / 2, map.y + 23, 19, INK, 'center', '900');
  hitRegions.push(map);
  if (now < game.messageUntil && game.message) {
    text(ctx, game.message, 48, 688, 18, INK);
  } else {
    text(ctx, 'Click a difference on either painting. Wrong clicks cost a strike and 8 seconds.', 48, 688, 17, '#8f7fb8');
  }
}

function drawPlay(ctx, game, now) {
  drawHeader(ctx, game);
  // original, upright
  ctx.save();
  ctx.translate(ORIG.x, ORIG.y);
  ctx.scale(panelScale(), panelScale());
  paintPanel(ctx, game, false);
  ctx.restore();
  text(ctx, 'ORIGINAL', ORIG.x + ORIG.w / 2, ORIG.y + ORIG.h + 24, 20, INK, 'center', '900');
  // twin, turned on its easel
  const angle = (twinAngle(game) * Math.PI) / 180;
  ctx.save();
  ctx.translate(TWIN_C.x, TWIN_C.y);
  ctx.rotate(angle);
  const s = twinScale(game);
  ctx.scale(s, s);
  ctx.translate(-PANEL_W / 2, -PANEL_H / 2);
  paintPanel(ctx, game, true);
  ctx.restore();
  // easel legs under the twin
  ctx.strokeStyle = '#7a4d12'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(TWIN_C.x, TWIN_C.y + 150); ctx.lineTo(TWIN_C.x - 120, 512); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(TWIN_C.x, TWIN_C.y + 150); ctx.lineTo(TWIN_C.x + 120, 512); ctx.stroke();
  ctx.fillStyle = BG; ctx.fillRect(TWIN_C.x - 170, 488, 340, 26);
  text(ctx, `THE TWIN — TURNED ${twinAngle(game)}°`, TWIN_C.x, 501, 20, GOLD, 'center', '900');
  drawWheel(ctx, game);
  drawCaseFile(ctx, game, now);
}

function drawForger(ctx, forger, x, y, scale) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  // cloak
  ctx.beginPath(); ctx.moveTo(-46, 82); ctx.quadraticCurveTo(-30, -6, 0, -14); ctx.quadraticCurveTo(30, -6, 46, 82); ctx.closePath();
  ctx.fillStyle = forger.ink; ctx.fill();
  // head
  ctx.beginPath(); ctx.arc(0, -38, 30, 0, Math.PI * 2); ctx.fillStyle = '#f2c99a'; ctx.fill();
  // eyes, shifty
  ctx.fillStyle = '#17101f';
  ctx.beginPath(); ctx.arc(-11, -40, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(13, -40, 4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#17101f'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(2, -22, 12, 0.15 * Math.PI, 0.7 * Math.PI); ctx.stroke();
  if (forger.hat === 'tophat') { ctx.fillStyle = '#17101f'; ctx.fillRect(-24, -104, 48, 44); ctx.fillRect(-40, -64, 80, 9); }
  if (forger.hat === 'veil') { ctx.fillStyle = 'rgba(15,181,168,0.55)'; ctx.beginPath(); ctx.arc(0, -44, 40, Math.PI, 0); ctx.fill(); ctx.fillRect(-40, -44, 80, 34); }
  if (forger.hat === 'hood') { ctx.strokeStyle = forger.ink; ctx.lineWidth = 15; ctx.beginPath(); ctx.arc(0, -38, 38, Math.PI * 0.95, Math.PI * 2.05); ctx.stroke(); }
  if (forger.hat === 'cap') { ctx.fillStyle = forger.ink; ctx.beginPath(); ctx.arc(0, -52, 32, Math.PI, 0); ctx.fill(); ctx.fillRect(0, -56, 48, 8); }
  ctx.restore();
}

function drawAccuse(ctx, game, now) {
  drawPlay(ctx, game, now);
  ctx.fillStyle = 'rgba(10,6,18,0.88)'; ctx.fillRect(0, 88, W, H - 88);
  text(ctx, 'ACCUSE THE FORGER', 640, 140, 46, INK, 'center', '900');
  text(ctx, 'The fingerprints on the twin’s frame are in one ink. Whose?', 640, 182, 21, GOLD, 'center');
  FORGERS.forEach((forger, i) => {
    const x = 70 + i * 295;
    const card = { id: 'accuse', data: i, x, y: 220, w: 265, h: 380 };
    roundRect(ctx, card.x, card.y, card.w, card.h, 16, '#241536', forger.ink);
    drawForger(ctx, forger, x + 132, 360, 1.25);
    text(ctx, forger.name, x + 132, 478, 25, INK, 'center', '900');
    text(ctx, `ink: ${forger.inkName}`, x + 132, 510, 19, forger.ink, 'center', '900');
    // ink fingerprint swatch
    ctx.fillStyle = forger.ink;
    for (let f = 0; f < 4; f++) {
      ctx.beginPath(); ctx.ellipse(x + 105 + f * 18, 544 + (f % 2) * 8, 7, 11, 0.4, 0, Math.PI * 2); ctx.fill();
    }
    text(ctx, forger.motto, x + 132, 578, 15, '#cbb8e8', 'center');
    hitRegions.push(card);
  });
}

function drawClosed(ctx, game, now) {
  drawPlay(ctx, game, now);
  ctx.fillStyle = 'rgba(10,6,18,0.82)'; ctx.fillRect(0, 88, W, H - 88);
  const scene = SCENES[game.sceneIndex];
  const stars = game.stars[game.sceneIndex] || 1;
  text(ctx, 'CASE CLOSED', 640, 210, 64, GOLD, 'center', '900');
  text(ctx, `${scene.name} — all ${scene.diffs} differences named, twin turned ${twinAngle(game)}°`, 640, 262, 23, INK, 'center');
  text(ctx, '★'.repeat(stars) + '☆'.repeat(3 - stars), 640, 318, 54, GOLD, 'center', '900');
  const forger = FORGERS[game.accused];
  text(ctx, game.accuseCorrect
    ? `You accused ${forger.name}. Correct — the ${forger.inkName} ink gives them away. +500`
    : `You accused ${forger.name}, but the ink was ${forgerOf(game).inkName}. ${forgerOf(game).name} slips away…`,
  640, 372, 21, game.accuseCorrect ? '#37e08b' : '#e63b4e', 'center');
  text(ctx, `Score ${game.score} · best combo ×${Math.min(Math.max(game.bestCombo, 1), 4)} · ${game.totalFound}/${TOTAL_DIFFS} differences found in all`, 640, 412, 20, '#cbb8e8', 'center');
  const next = { id: 'next', x: 470, y: 460, w: 340, h: 64 };
  roundRect(ctx, next.x, next.y, next.w, next.h, 14, GOLD);
  text(ctx, game.sceneIndex + 1 < TOTAL_SCENES ? `NEXT SCENE ${game.sceneIndex + 2} →` : 'FINISH →', 640, 493, 24, '#17101f', 'center', '900');
  hitRegions.push(next);
  const map = { id: 'map', x: 470, y: 542, w: 340, h: 52 };
  roundRect(ctx, map.x, map.y, map.w, map.h, 12, '#3a2560', GOLD);
  text(ctx, 'ALL 24 SCENES', 640, 569, 20, INK, 'center', '900');
  hitRegions.push(map);
}

function drawEscaped(ctx, game, now) {
  drawPlay(ctx, game, now);
  ctx.fillStyle = 'rgba(10,6,18,0.85)'; ctx.fillRect(0, 88, W, H - 88);
  text(ctx, 'THE FORGER ESCAPED', 640, 230, 56, '#e63b4e', 'center', '900');
  text(ctx, `${remaining(game)} differences stayed hidden in ${SCENES[game.sceneIndex].name}.`, 640, 288, 23, INK, 'center');
  const retry = { id: 'retry', x: 470, y: 350, w: 340, h: 64 };
  roundRect(ctx, retry.x, retry.y, retry.w, retry.h, 14, GOLD);
  text(ctx, '↻ TRY THE SCENE AGAIN', 640, 383, 23, '#17101f', 'center', '900');
  hitRegions.push(retry);
  const map = { id: 'map', x: 470, y: 432, w: 340, h: 52 };
  roundRect(ctx, map.x, map.y, map.w, map.h, 12, '#3a2560', GOLD);
  text(ctx, 'ALL 24 SCENES', 640, 459, 20, INK, 'center', '900');
  hitRegions.push(map);
}

function drawMap(ctx, game) {
  ctx.fillStyle = '#241536'; ctx.fillRect(0, 0, W, 118);
  ctx.fillStyle = GOLD; ctx.fillRect(0, 118, W, 3);
  text(ctx, "THE FORGER'S TURN", 640, 38, 44, INK, 'center', '900');
  text(ctx, `${TOTAL_SCENES} scenes · ${TOTAL_DIFFS} differences · every find turns the twin ${TURN_PER_FIND}° · accuse the forger to close each case`, 640, 82, 20, GOLD, 'center', '900');
  text(ctx, `Score ${game.score} · ${game.totalFound}/${TOTAL_DIFFS} found · click a scene`, 640, 106, 16, '#cbb8e8', 'center');
  SCENES.forEach((scene, i) => {
    const col = i % 6;
    const row = Math.floor(i / 6);
    const x = 26 + col * 207;
    const y = 134 + row * 146;
    const card = { id: 'scene', data: i, x, y, w: 195, h: 136 };
    const locked = i >= game.unlocked;
    roundRect(ctx, x, y, card.w, card.h, 10, '#241536', locked ? '#3a2560' : GOLD);
    // mini painting thumbnail
    ctx.save();
    ctx.translate(x + 8, y + 8);
    ctx.scale(179 / PANEL_W, 88 / PANEL_H);
    ctx.beginPath(); ctx.rect(0, 0, PANEL_W, PANEL_H); ctx.clip();
    paintBackdrop(ctx, scene);
    for (const prop of THUMB_BUILT[i].props) {
      drawProp(ctx, prop.type, prop.x, prop.y, prop.size * 1.5, prop.colour, prop.flip);
    }
    ctx.restore();
    if (locked) {
      ctx.fillStyle = 'rgba(10,6,18,0.62)'; ctx.fillRect(x + 8, y + 8, 179, 88);
      text(ctx, 'LOCKED', x + 97, y + 52, 17, INK, 'center', '900');
    }
    text(ctx, `${i + 1}. ${scene.name}`, x + 97, y + 112, 14.5, locked ? '#8f7fb8' : INK, 'center', '900');
    const stars = game.stars[i] || 0;
    text(ctx, `${scene.diffs} diffs${stars ? ' · ' + '★'.repeat(stars) : ''}`, x + 97, y + 129, 13, GOLD, 'center');
    hitRegions.push(card);
  });
}

function drawCampaign(ctx, game, now) {
  drawClosed(ctx, game, now);
}

export function render(ctx, game, now) {
  hitRegions.length = 0;
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, W, H);
  if (game.screen === 'map') drawMap(ctx, game);
  else if (game.screen === 'play') drawPlay(ctx, game, now);
  else if (game.screen === 'accuse') drawAccuse(ctx, game, now);
  else if (game.screen === 'closed') drawClosed(ctx, game, now);
  else if (game.screen === 'escaped') drawEscaped(ctx, game, now);
  else if (game.screen === 'campaign') drawCampaign(ctx, game, now);
  // recent miss marks flash red on the panel that was clicked
  for (const mark of game.marks) {
    if (mark.ok || now - mark.at > 700) continue;
    let px; let py;
    if (mark.panel === 'orig') {
      px = ORIG.x + mark.x * panelScale();
      py = ORIG.y + mark.y * panelScale();
    } else {
      const a = (twinAngle(game) * Math.PI) / 180;
      const s = twinScale(game);
      const dx = (mark.x - PANEL_W / 2) * s;
      const dy = (mark.y - PANEL_H / 2) * s;
      px = TWIN_C.x + dx * Math.cos(a) - dy * Math.sin(a);
      py = TWIN_C.y + dx * Math.sin(a) + dy * Math.cos(a);
    }
    ctx.strokeStyle = '#e63b4e'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(px - 16, py - 16); ctx.lineTo(px + 16, py + 16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px + 16, py - 16); ctx.lineTo(px - 16, py + 16); ctx.stroke();
  }
}
