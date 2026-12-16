// Game state and rules: find differences, the twin turns, accuse the forger.

import { SCENES, FORGERS, TURN_PER_FIND, STRIKES_MAX, HINTS_PER_SCENE } from './config.js';
import { buildScene } from './scenes.js';

export function newGame() {
  return {
    screen: 'map', // map | play | accuse | closed | escaped | campaign
    sceneIndex: 0,
    built: null,
    found: new Set(),
    strikes: 0,
    hints: HINTS_PER_SCENE,
    hintQuadrant: -1,
    secondsLeft: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    marks: [], // {x, y, panel, ok, at} feedback rings
    message: '',
    messageUntil: 0,
    unlocked: 1,
    stars: {}, // sceneIndex -> 1..3
    accused: -1,
    accuseCorrect: false,
    totalFound: 0,
    startedAt: 0,
  };
}

export function startScene(game, index, now) {
  game.sceneIndex = index;
  game.built = buildScene(SCENES[index]);
  game.found = new Set();
  game.strikes = 0;
  game.hints = HINTS_PER_SCENE;
  game.hintQuadrant = -1;
  game.secondsLeft = SCENES[index].seconds;
  game.combo = 0;
  game.marks = [];
  game.accused = -1;
  game.screen = 'play';
  game.startedAt = now;
  game.message = `Scene ${index + 1} of ${SCENES.length} — find ${SCENES[index].diffs}. Every find turns the twin ${TURN_PER_FIND}°.`;
  game.messageUntil = now + 4200;
}

export function twinAngle(game) {
  return game.found.size * TURN_PER_FIND;
}

export function remaining(game) {
  return game.built ? game.built.differences.length - game.found.size : 0;
}

// A click in painting coordinates (either panel, already un-rotated for the
// twin). Returns 'found' | 'already' | 'miss'.
export function markAt(game, x, y, panel, now) {
  if (game.screen !== 'play') return 'miss';
  const diff = game.built.differences.find(
    (d) => Math.hypot(d.x - x, d.y - y) <= d.r,
  );
  if (diff && !game.found.has(diff.id)) {
    game.found.add(diff.id);
    game.totalFound += 1;
    game.combo += 1;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    const gained = 100 * Math.min(game.combo, 4);
    game.score += gained;
    game.marks.push({ x, y, panel, ok: true, at: now });
    game.message = `Found: ${diff.name}. +${gained} — the twin turns to ${twinAngle(game)}°!`;
    game.messageUntil = now + 3400;
    if (remaining(game) === 0) {
      game.screen = 'accuse';
      game.message = 'Every difference found. Now accuse the forger — whose ink is on the frame?';
      game.messageUntil = now + 6000;
    }
    return 'found';
  }
  if (diff) {
    game.message = `Already found: ${diff.name}.`;
    game.messageUntil = now + 2200;
    return 'already';
  }
  game.strikes += 1;
  game.combo = 0;
  game.secondsLeft = Math.max(0, game.secondsLeft - 8);
  game.marks.push({ x, y, panel, ok: false, at: now });
  game.message = `No difference there. Strike ${game.strikes} of ${STRIKES_MAX}, −8 seconds.`;
  game.messageUntil = now + 2800;
  if (game.strikes >= STRIKES_MAX) game.screen = 'escaped';
  return 'miss';
}

export function useHint(game, now) {
  if (game.screen !== 'play' || game.hints <= 0) return false;
  const hidden = game.built.differences.filter((d) => !game.found.has(d.id));
  if (!hidden.length) return false;
  const target = hidden[0];
  game.hintQuadrant = (target.x > 260 ? 1 : 0) + (target.y > 215 ? 2 : 0);
  game.hints -= 1;
  game.score = Math.max(0, game.score - 50);
  game.message = 'The lantern glows over one quarter of both paintings.';
  game.messageUntil = now + 3200;
  return true;
}

export function accuse(game, forgerIndex) {
  if (game.screen !== 'accuse') return false;
  game.accused = forgerIndex;
  game.accuseCorrect = forgerIndex === SCENES[game.sceneIndex].forger;
  if (game.accuseCorrect) game.score += 500;
  const timeBonus = Math.round(game.secondsLeft) * 2;
  game.score += timeBonus;
  const stars = game.strikes === 0 && game.accuseCorrect ? 3 : game.strikes <= 1 ? 2 : 1;
  game.stars[game.sceneIndex] = Math.max(game.stars[game.sceneIndex] || 0, stars);
  game.unlocked = Math.max(game.unlocked, Math.min(SCENES.length, game.sceneIndex + 2));
  game.screen = game.sceneIndex === SCENES.length - 1 ? 'campaign' : 'closed';
  return true;
}

export function tick(game, dtSeconds) {
  if (game.screen !== 'play') return;
  game.secondsLeft -= dtSeconds;
  if (game.secondsLeft <= 0) {
    game.secondsLeft = 0;
    game.screen = 'escaped';
  }
}

export function forgerOf(game) {
  return FORGERS[SCENES[game.sceneIndex].forger];
}
