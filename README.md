# The Lighthouse Keeper's Almanac

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/sura19/spotdiff16-entry-v2/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/sura19/spotdiff16-entry-v2/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A complete, original spot-the-difference game about one lighthouse keeper's
year. Eight hand-drawn-by-code "plates" — a harbour dawn dense with crates,
bunting and gulls, the lamp room, the kitchen shelf, tidepools, the
boathouse, a storm watch with a far ship on the horizon, the chart desk
and the dusk garden — each shown as twin pictures with differences hidden
by design in the clutter: a pennant changes colour, a fish slips from its
crate, a barrel band turns crimson. **88 differences** in all, climbing a ladder from Easy to Grandmaster.

## How to play

Open `game/index.html` in a desktop browser (any static server works, e.g.
`npx serve game`). It plays fully offline: no network requests, no external
assets, no fonts — every scene is procedural canvas art and every sound is
synthesized with WebAudio.

- Click a difference on **either** twin to ring it in gold on both plates;
  the slim double ring frames the detail without hiding it, and the points
  (plus your streak) float up from the find.
- The big counter shows how many remain; the keeper's journal names each
  difference as you find it and keeps the rest as `?` chips.
- Wrong clicks cost time and break your streak. Streaks raise the score.
- **Lantern hint (H)** glows around one hidden difference, a few per plate.
- Modes: **Classic** (beat each plate's clock), **Blitz** (75 seconds,
  +4s per find), **Zen** (no clock, just the hunt).
- **Almanac map (M)** shows all eight plates with difficulty, difference
  counts and your stars (saved locally). Keys 1–8 jump to a plate.
- Keyboard hunt: arrow keys move the crosshair, Tab switches twin,
  Enter/Space marks, P pauses, R restarts, N goes to the next plate.
- Deep links stage a plate, e.g. `game/index.html?plate=3&found=0,2,4,6,8`.

## The eight plates

| # | Plate | Rank | Differences |
|---|-------|------|-------------|
| 1 | First Light at Gull Rock | Easy | 11 |
| 2 | The Lamp Room | Easy | 9 |
| 3 | The Keeper's Kitchen Shelf | Medium | 11 |
| 4 | Tidepool Morning | Medium | 10 |
| 5 | The Boathouse | Hard | 11 |
| 6 | Storm Watch | Hard | 12 |
| 7 | Chart & Compass Desk | Expert | 12 |
| 8 | The Keeper's Garden at Dusk | Grandmaster | 12 |

## Source layout

- `game/src/paint-kit.js` — shared procedural drawing helpers
- `game/src/scenes-coast.js` — first light, tidepool, boathouse, storm plates
- `game/src/scenes-keeper.js` — lamp room, kitchen, chart desk, garden plates
- `game/src/engine.js` — hunt state, modes, scoring, hints, clock
- `game/src/render.js` — twin panels, found rings, hint glow, sparkles
- `game/src/hud.js` — counter, timer bar, journal, overlay, almanac map
- `game/src/input.js` — mouse and keyboard hunting
- `game/src/audio.js` — synthesized chimes, thuds and fanfare
- `game/src/main.js` — boot, wiring, deep-link staging
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to the output
  directory and writes `dossier.json` via the kit's `vendor/makefun-game.ts`

Everything is original: the keeper, Marmalade the cat, the plates, the names
and the sounds were made for this entry. MIT licensed.
