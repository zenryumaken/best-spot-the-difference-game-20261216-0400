// Scene generation: one seeded painting, two panels. The original and the
// twin share every prop; the twin applies exactly the scene's named
// differences (recolour, vanish, swap, shrink, flip) and nothing else.

import { mulberry32, pick, shuffled } from './random.js';
import { PROP_NAMES } from './props.js';

export const PANEL_W = 520;
export const PANEL_H = 430;

const PROP_COLOURS = [
  ['#e63b4e', 'crimson'], ['#f2b01e', 'gold'], ['#0fb5a8', 'teal'],
  ['#8b5cf6', 'violet'], ['#2f9e6e', 'green'], ['#3b82f6', 'blue'],
  ['#f472b6', 'pink'], ['#f97316', 'orange'], ['#eab308', 'yellow'],
  ['#06b6d4', 'cyan'],
];

// Props sit in four loose rows inside the painting, like objects arranged
// in a diorama. Positions are seeded, so a scene is identical every run.
export function buildScene(scene) {
  const rand = mulberry32(scene.seed);
  const props = [];
  const rows = [0.22, 0.44, 0.66, 0.87];
  let id = 0;
  for (let r = 0; r < rows.length; r++) {
    const cols = 8;
    for (let c = 0; c < cols; c++) {
      const type = pick(rand, scene.props.concat(PROP_NAMES.slice(0, 6)));
      const [colour, colourName] = pick(rand, PROP_COLOURS);
      props.push({
        id: id++,
        type,
        colour,
        colourName,
        x: 44 + c * ((PANEL_W - 88) / (cols - 1)) + (rand() - 0.5) * 22,
        y: rows[r] * PANEL_H + (rand() - 0.5) * 16,
        size: 17 + rand() * 9 + r * 2.5,
        flip: rand() < 0.3,
      });
    }
  }

  // Choose the differences: spread across rows so no corner hides them all.
  const order = shuffled(rand, props.slice());
  const chosen = [];
  const usedRows = new Map();
  for (const prop of order) {
    if (chosen.length >= scene.diffs) break;
    const row = Math.floor(prop.id / 8);
    if ((usedRows.get(row) || 0) >= Math.ceil(scene.diffs / 2)) continue;
    usedRows.set(row, (usedRows.get(row) || 0) + 1);
    chosen.push(prop);
  }
  while (chosen.length < scene.diffs) chosen.push(order[chosen.length]);

  const kinds = ['recolour', 'vanish', 'swap', 'shrink', 'flip', 'recolour', 'swap', 'vanish'];
  const differences = chosen.map((prop, i) => {
    const kind = kinds[i % kinds.length];
    const diff = { id: i, propId: prop.id, kind, x: prop.x, y: prop.y, r: Math.max(30, prop.size + 14) };
    if (kind === 'recolour') {
      const others = PROP_COLOURS.filter(([c]) => c !== prop.colour);
      const [colour, colourName] = pick(rand, others);
      diff.twinColour = colour;
      diff.name = `the ${prop.colourName} ${prop.type} turned ${colourName}`;
    } else if (kind === 'vanish') {
      diff.name = `the ${prop.colourName} ${prop.type} vanished`;
    } else if (kind === 'swap') {
      const others = scene.props.filter((t) => t !== prop.type);
      diff.twinType = others.length ? pick(rand, others) : 'star';
      diff.name = `the ${prop.type} became a ${diff.twinType}`;
    } else if (kind === 'shrink') {
      diff.name = `the ${prop.colourName} ${prop.type} shrank`;
    } else {
      diff.name = `the ${prop.colourName} ${prop.type} faces the other way`;
    }
    return diff;
  });

  return { scene, props, differences };
}

// The twin's version of one prop, after its difference (if any) is applied.
export function twinProp(built, prop) {
  const diff = built.differences.find((d) => d.propId === prop.id);
  if (!diff) return prop;
  if (diff.kind === 'vanish') return null;
  const out = { ...prop };
  if (diff.kind === 'recolour') out.colour = diff.twinColour;
  if (diff.kind === 'swap') out.type = diff.twinType;
  if (diff.kind === 'shrink') out.size = prop.size * 0.45;
  if (diff.kind === 'flip') out.flip = !prop.flip;
  return out;
}
