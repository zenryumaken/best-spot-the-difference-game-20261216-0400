# The Forger's Turn — 24 scenes, 218 differences, the twin turns every find

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/zenryumaken/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/zenryumaken/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A spot-the-difference game with a twist you can see: **every difference you
find turns the twin painting 15° on its brass easel.** Memorised positions
rot away under you — by the last finds of a hard scene the twin is upside
down. Close each case by **accusing the forger** whose ink matches the
fingerprints smudged on the twin's frame.

## The campaign

- **24 scenes, 218 named differences** — from the Turning Gallery (6) to
  the Forger's Vault (12), each scene a different painted place: dawn
  bakery, harbour of bells, glasshouse rain, night observatory, spice
  market, sunken reef, carnival midway, mirror ballroom…
- **4 forgers, 4 inks** — Madame Teal, Baron Crimson, Sister Gold and
  Professor Violet. The guilty ink is on the frame; accuse right for +500.
- Every difference is named in the case file as you find it ("the crimson
  kettle turned teal", "the gold bell vanished"…).
- Candle timer, 3 strikes (−8s each), lantern hints that glow over one
  quarter of both paintings, combo scoring ×1–×4, stars per scene,
  progress saved locally.
- Click either painting — clicks on the turned twin are un-rotated by the
  current angle. Keys: `H` hint, `M` scene map, `Enter` play.

## Run it

Static files, no build step, no network: open `game/index.html`, or
`node serve.ts` and visit http://localhost:8080.

Headless check: open `game/index.html?autotest=1` (17 rule checks).
Screenshot staging: `?shot=cover|map|late|accuse`.

## Layout

- `game/src/config.js` — 24 scenes, 4 forgers, campaign numbers
- `game/src/scenes.js` — seeded painting + named differences
- `game/src/props.js` / `backdrops.js` — hand-drawn vector art
- `game/src/state.js` — rules: find, turn, strike, hint, accuse
- `game/src/render.js` — broadcast staging, turn wheel, case file
- `game/src/input.js` — clicks, un-rotated for the twin
- `main.ts` — hands the game in (copies `game/` + `screenshots/`, writes `dossier.json`)

MIT licensed. All art, names and scenes are original and procedural.
