// Deterministic screenshot staging (?shot=cover|map|late|accuse) and the
// headless autotest (?autotest=1). Staging plays by the real rules: finds
// go through markAt, so the twin really turns and counters really move.

import { SCENES, TOTAL_DIFFS } from './config.js';
import { startScene, markAt, accuse, twinAngle, remaining } from './state.js';

function findFirst(game, n, now) {
  const diffs = game.built.differences.slice(0, n);
  for (const diff of diffs) markAt(game, diff.x, diff.y, 'orig', now);
}

export function stageShot(game, shot, now) {
  if (shot === 'map') {
    game.unlocked = SCENES.length;
    game.screen = 'map';
    game.score = 12400;
    game.totalFound = 96;
    game.stars = { 0: 3, 1: 3, 2: 2, 3: 3, 4: 2, 5: 3, 6: 2, 7: 2 };
    return true;
  }
  if (shot === 'cover') {
    // Scene 1 mid-hunt: 3 found, twin turned 45 degrees, 3 still hidden.
    startScene(game, 0, now);
    game.score = 600;
    findFirst(game, 3, now);
    game.message = 'Found: the twin turns 15° with every find — 45° and counting!';
    game.messageUntil = now + 60000;
    return true;
  }
  if (shot === 'late') {
    // A late, hard scene: 8 found, twin turned 120 degrees.
    game.unlocked = SCENES.length;
    startScene(game, 17, now);
    game.score = 9800;
    findFirst(game, 8, now);
    game.message = 'Eight named. The twin has turned 120° — memorised positions are useless now.';
    game.messageUntil = now + 60000;
    return true;
  }
  if (shot === 'accuse') {
    game.unlocked = SCENES.length;
    startScene(game, 5, now);
    game.score = 4200;
    findFirst(game, game.built.differences.length, now); // -> accuse screen
    return true;
  }
  if (shot === 'closed') {
    game.unlocked = SCENES.length;
    startScene(game, 2, now);
    findFirst(game, game.built.differences.length, now);
    accuse(game, SCENES[2].forger);
    return true;
  }
  return false;
}

export function runAutotest(game) {
  const results = [];
  const check = (name, ok) => results.push(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  const now = 100000;

  check('24 scenes', SCENES.length === 24);
  check('218 differences in all', TOTAL_DIFFS === 218);

  startScene(game, 0, now);
  check('scene 1 has 6 differences', game.built.differences.length === 6);
  check('twin starts unturned', twinAngle(game) === 0);
  const d0 = game.built.differences[0];
  check('marking a difference finds it', markAt(game, d0.x, d0.y, 'orig', now) === 'found');
  check('one find turns the twin 15 degrees', twinAngle(game) === 15);
  check('re-marking is already', markAt(game, d0.x, d0.y, 'twin', now) === 'already');
  check('remaining drops', remaining(game) === 5);

  // a point far from every difference is a strike
  let miss = null;
  outer: for (let x = 10; x < 520; x += 17) {
    for (let y = 10; y < 430; y += 17) {
      if (game.built.differences.every((d) => Math.hypot(d.x - x, d.y - y) > d.r + 4)) { miss = { x, y }; break outer; }
    }
  }
  check('empty point is a miss', miss && markAt(game, miss.x, miss.y, 'orig', now) === 'miss');
  check('miss costs a strike', game.strikes === 1);

  // finish the scene -> accuse -> correct accusation closes it
  for (const diff of game.built.differences) {
    if (!game.found.has(diff.id)) markAt(game, diff.x, diff.y, 'twin', now);
  }
  check('all found opens accuse', game.screen === 'accuse');
  check('twin turned 90 degrees after 6 finds', twinAngle(game) === 90);
  accuse(game, SCENES[0].forger);
  check('correct accusation closes the case', game.screen === 'closed' && game.accuseCorrect);
  check('scene 2 unlocked', game.unlocked >= 2);

  // every scene builds with its promised difference count, all named
  let allNamed = true;
  for (let i = 0; i < SCENES.length; i++) {
    startScene(game, i, now);
    if (game.built.differences.length !== SCENES[i].diffs) allNamed = false;
    if (game.built.differences.some((d) => !d.name || d.name.length < 8)) allNamed = false;
    if (game.built.props.length !== 32) allNamed = false;
  }
  check('all 24 scenes build with named differences', allNamed);

  // three strikes -> escaped
  startScene(game, 3, now);
  let strikes = 0;
  for (let x = 5; x < 520 && strikes < 3; x += 23) {
    for (let y = 5; y < 430 && strikes < 3; y += 23) {
      if (game.built.differences.every((d) => Math.hypot(d.x - x, d.y - y) > d.r + 4)) {
        markAt(game, x, y, 'orig', now); strikes++;
      }
    }
  }
  check('three strikes and the forger escapes', game.screen === 'escaped');

  const passed = results.filter((r) => r.startsWith('PASS')).length;
  return { passed, total: results.length, results };
}
