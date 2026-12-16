// The Forger's Turn — entry point. 24 scenes, 218 differences; every find
// turns the twin painting 15 degrees, and each case closes by accusing
// the forger whose ink fingerprints the frame.

import { SCENES } from './config.js';
import { newGame, startScene, markAt, useHint, accuse, tick } from './state.js';
import { render, W, H } from './render.js';
import { toCanvas, paintingPoint, hitButton } from './input.js';
import { stageShot, runAutotest } from './shots.js';
import { ensureAudio, playFind, playMiss, playHint, playAccuse } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = W;
canvas.height = H;

const game = newGame();
const params = new URLSearchParams(location.search);
const now0 = performance.now();

if (params.get('autotest') === '1') {
  const { passed, total, results } = runAutotest(game);
  document.title = `AUTOTEST ${passed}/${total}`;
  document.getElementById('status').textContent = results.join('\n');
  console.log(results.join('\n'));
  startScene(game, 0, now0);
} else if (params.get('shot')) {
  stageShot(game, params.get('shot'), now0);
} else {
  // resume progress
  try {
    const saved = JSON.parse(localStorage.getItem('forgers-turn') || 'null');
    if (saved) {
      game.unlocked = saved.unlocked || 1;
      game.stars = saved.stars || {};
      game.score = saved.score || 0;
      game.totalFound = saved.totalFound || 0;
    }
  } catch { /* private mode: play unsaved */ }
  game.screen = 'map';
}

function save() {
  try {
    localStorage.setItem('forgers-turn', JSON.stringify({
      unlocked: game.unlocked, stars: game.stars,
      score: game.score, totalFound: game.totalFound,
    }));
  } catch { /* ignore */ }
}

function announce() {
  const el = document.getElementById('status');
  if (el) el.textContent = game.message || '';
}

canvas.addEventListener('pointerdown', (event) => {
  ensureAudio();
  const { x, y } = toCanvas(event, canvas);
  const now = performance.now();
  const button = hitButton(x, y);
  if (button) {
    if (button.id === 'scene' && button.data < game.unlocked) startScene(game, button.data, now);
    else if (button.id === 'hint' && useHint(game, now)) playHint();
    else if (button.id === 'map') { game.screen = 'map'; save(); }
    else if (button.id === 'next') {
      if (game.sceneIndex + 1 < SCENES.length) startScene(game, game.sceneIndex + 1, now);
      else game.screen = 'map';
      save();
    } else if (button.id === 'retry') startScene(game, game.sceneIndex, now);
    else if (button.id === 'accuse') {
      accuse(game, button.data);
      playAccuse(game.accuseCorrect);
      save();
    }
    announce();
    return;
  }
  if (game.screen === 'play') {
    const point = paintingPoint(game, x, y);
    if (point) {
      const result = markAt(game, point.x, point.y, point.panel, now);
      if (result === 'found') playFind(game.combo);
      else if (result === 'miss') playMiss();
      announce();
    }
  }
});

window.addEventListener('keydown', (event) => {
  const now = performance.now();
  if (event.key === 'h' || event.key === 'H') { if (useHint(game, now)) playHint(); }
  if (event.key === 'm' || event.key === 'M' || event.key === 'Escape') game.screen = 'map';
  if ((event.key === 'Enter' || event.key === ' ') && game.screen === 'map') {
    startScene(game, Math.min(game.unlocked - 1, SCENES.length - 1), now);
  }
  announce();
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (!params.get('shot')) tick(game, dt);
  render(ctx, game, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
