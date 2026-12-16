// The Forger's Turn — campaign data.
// 24 scenes, 218 named differences. Every difference you find TURNS the
// twin painting 15 degrees on its brass easel, so the picture you memorised
// is never quite where you left it. Close a scene by accusing the forger
// whose ink matches the fingerprints on the frame.

export const TURN_PER_FIND = 15; // degrees the twin turns per find
export const STRIKES_MAX = 3;
export const HINTS_PER_SCENE = 2;

// Four forgers, four inks. The guilty one's ink is smudged on the frame.
export const FORGERS = [
  { name: 'Madame Teal', ink: '#0fb5a8', inkName: 'teal', hat: 'veil', motto: '“I only borrow beauty.”' },
  { name: 'Baron Crimson', ink: '#e63b4e', inkName: 'crimson', hat: 'tophat', motto: '“Red is a signature.”' },
  { name: 'Sister Gold', ink: '#f2b01e', inkName: 'gold', hat: 'hood', motto: '“Gilt hides every sin.”' },
  { name: 'Professor Violet', ink: '#8b5cf6', inkName: 'violet', hat: 'cap', motto: '“Turn it. Nobody notices.”' },
];

// diffs per scene; sums to 218.
const DIFFS = [6, 7, 7, 7, 7, 8, 8, 8, 8, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 11, 11, 11, 12, 12];
export const TOTAL_DIFFS = DIFFS.reduce((a, b) => a + b, 0);

// Each scene: a named place, a backdrop kind, a palette, and the prop
// families that live there. Palettes swing hard between scenes so the
// contact sheet reads as 24 different paintings, not one repeated room.
const SCENE_DEFS = [
  ['The Turning Gallery', 'gallery', ['#2b1b4d', '#4a2a7a', '#f2b01e'], ['frame', 'candle', 'key', 'vase']],
  ['Dawn Bakery', 'street', ['#ff9a5c', '#ffd9a0', '#b84a2b'], ['loaf', 'cup', 'bell', 'flower']],
  ['Harbour of Bells', 'sea', ['#0d3b66', '#1d7a8c', '#faf0ca'], ['boat', 'bell', 'fish', 'star']],
  ['The Clockmaker', 'shelves', ['#3a2a1a', '#8a5a2b', '#f2d492'], ['clock', 'key', 'gear', 'candle']],
  ['Glasshouse Rain', 'garden', ['#14532d', '#2f9e6e', '#d9f99d'], ['flower', 'leaf', 'mushroom', 'butterfly']],
  ['Night Observatory', 'sky', ['#0b1026', '#27356e', '#ffe9a8'], ['star', 'moon', 'telescope', 'planet']],
  ['The Spice Market', 'market', ['#7a1f1f', '#d97706', '#fde68a'], ['jar', 'fruit', 'lamp', 'basket']],
  ['Snowy Chapel', 'snow', ['#274156', '#7fb3d5', '#ffffff'], ['candle', 'bell', 'tree', 'star']],
  ['Desert Caravan', 'desert', ['#b45309', '#f59e0b', '#fff3c4'], ['tent', 'jar', 'sun', 'camel']],
  ['The Sunken Reef', 'reef', ['#063b4d', '#0e7490', '#a5f3fc'], ['fish', 'shell', 'star', 'anchor']],
  ['Autumn Library', 'shelves', ['#4a2410', '#b45309', '#fde68a'], ['book', 'candle', 'globe', 'key']],
  ['Rainy Tram Street', 'street', ['#1e3a5f', '#3b82a0', '#fde68a'], ['tram', 'lamp', 'umbrella', 'clock']],
  ['The Beekeeper', 'garden', ['#713f12', '#eab308', '#fef9c3'], ['bee', 'flower', 'jar', 'tree']],
  ['Pirate Pantry', 'sea', ['#172554', '#0e7490', '#fbbf24'], ['barrel', 'anchor', 'fish', 'key']],
  ['The Toy Workshop', 'shelves', ['#581c87', '#db2777', '#fde68a'], ['rocket', 'ball', 'kite', 'drum']],
  ['Volcano Observatory', 'desert', ['#450a0a', '#dc2626', '#fdba74'], ['telescope', 'star', 'jar', 'sun']],
  ['The Mushroom Court', 'garden', ['#1a2e1a', '#4d7c0f', '#fca5a5'], ['mushroom', 'butterfly', 'leaf', 'candle']],
  ['Ice Cream Pier', 'sea', ['#0e7490', '#f472b6', '#fef3c7'], ['cone', 'boat', 'sun', 'ball']],
  ['The Alchemist', 'shelves', ['#134e4a', '#0fb5a8', '#ccfbf1'], ['flask', 'book', 'candle', 'moon']],
  ['Carnival Midway', 'market', ['#831843', '#e63b4e', '#fde68a'], ['balloon', 'star', 'drum', 'kite']],
  ['The Lighthouse Keeper', 'sea', ['#111827', '#f59e0b', '#e0f2fe'], ['lighthouse', 'boat', 'moon', 'fish']],
  ['Bamboo Tea House', 'garden', ['#052e16', '#16a34a', '#fef3c7'], ['cup', 'leaf', 'lamp', 'flower']],
  ['The Mirror Ballroom', 'gallery', ['#3b0764', '#a855f7', '#f5d0fe'], ['mirror', 'candle', 'star', 'vase']],
  ['The Forger’s Vault', 'gallery', ['#09090b', '#b45309', '#fde68a'], ['frame', 'key', 'crown', 'candle']],
];

export const SCENES = SCENE_DEFS.map(([name, backdrop, palette, props], i) => ({
  index: i,
  name,
  backdrop,
  palette,
  props,
  diffs: DIFFS[i],
  seed: 12016 + i * 977,
  forger: i % FORGERS.length,
  seconds: 150 + DIFFS[i] * 12,
}));

export const TOTAL_SCENES = SCENES.length;
