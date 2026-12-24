# best-open-world-game-20261224

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/zyy2169969551-hash/best-open-world-game-20261224/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/zyy2169969551-hash/best-open-world-game-20261224/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**Emberfall Vale**

A complete, original open-world adventure in a single static HTML file.
Built for the make.fun "Make the best open world game" bounty
(`best-open-world-game-20261224-0000`).

## Play

Open `game/index.html` in any desktop browser — it runs fully offline from
static files, no build step, no network requests, no external assets.
Or serve it locally:

```sh
node serve.ts        # then open the printed localhost URL
```

## The world

A 4800×3600 vale with five distinct regions — green meadow, pine forest,
sun-baked desert, snow peaks, and a great lake crossed by a stone bridge —
linked by dirt roads between named landmarks: **Emberfall Village**,
**Skywatch Tower**, the **Frost Shrine**, the **Sunken Ruins**, **Ember
Camp**, and **Wren's Hut**. The world is generated from a fixed seed, so
every player explores the same vale. A full day/night cycle (5 minutes)
brings dusk, stars, and lamplight.

## How to play

| Input | Action |
| --- | --- |
| WASD / arrow keys | Move |
| SHIFT | Sprint (uses stamina) |
| Mouse | Aim your sword |
| Click / SPACE | Sword swing |
| E | Talk to villagers / interact / light the beacon |
| M | Full map of the vale |
| P / H / ESC | Pause & help |
| N | Sound on/off |

Follow the golden **!** quest marker through a six-quest story chain:
talk to Elder Maren → gather 5 ember herbs → defeat 4 vale wolves →
deliver the herbs to the hermit at the Frost Shrine → light the Skywatch
beacon → defeat **the Ash Warden** in the Sunken Ruins. Along the way:
NPC dialogue, enemy AI (wolves, scorpions, frost wraiths, bandits, and a
boss that enrages at low health), collectibles (coins, herbs, crystals,
hearts, sunfruit), an inventory, health/stamina, a minimap plus full map
with quest markers, procedural WebAudio music and sound effects, death and
respawn, and a win screen with run stats — then free roam.

## For the judge (dossier)

- `game/index.html` — the entire game: inline CSS/JS, canvas rendering,
  procedural WebAudio, zero external references. All art is drawn in code;
  the name, places, characters, and music are original.
- `screenshots/` — four real rendered frames (title screen, village quest
  gameplay, full map, boss fight at the Sunken Ruins).
- `main.ts` — Node 22 entry program: pre-checks the entry (offline,
  feature markers, screenshot caps), copies `game/` + `screenshots/` to the
  output directory, and writes `dossier.json` via the vendored make.fun
  library in `vendor/makefun-game.ts` (unmodified).
- Local check: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && ls out`

## License

MIT — see `LICENSE`.
