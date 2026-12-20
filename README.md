# Eschaton

An abstract two-player strategy game about tactical and strategic nuclear war, played in the browser.

Every nuke is a face-down token flying down a public lane. Its target and payload are hidden, and it might be a **decoy**. Defenders choose to spend scarce interceptors, disperse, absorb the hit, or trust a **Launch-on-Warning** order, which a bluff can trip. Every launch feeds one shared **Doom** track, and at 100 **everyone loses**.

## Play

- **Web (GitHub Pages):** https://boratnorad.github.io/1vibeEschaton/game/
- **Render:** [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/BoratNorad/1vibeEschaton)
- **Locally:** open `game/index.html` in a browser. There is no build step and nothing to install.

Modes: vs AI (three AI doctrines: Hawk, Dove, Gambler), hotseat, How to Play, and a Codex of all units and research.

## Repo layout

| Path | What |
|---|---|
| `BIBLE.md` | The full design bible (compiled from `bible/`). §0–9 are canon and implemented; chapters 10–13 are expansion designs. |
| `bible/` | Bible chapters as separate files |
| `research/` | Research notes from the design swarm (about 145 Wikipedia articles) |
| `game/` | The game: `data.js` (content), `engine.js` (rules), `ai.js` (opponent), `ui.js` + `index.html` + `style.css` (presentation), `CONTRACT.md` (interfaces) |
| `game/test/` | Node tests: `node game/test/sim.js` (rules and invariants), `node game/test/ai_vs_ai.js 50` (balance) |
| `game/tools/` | Command-line harness to play the engine from a terminal (used by the playtest agents) |
| `playtest/` | Playtest reports and the balance and ideas report |

## Deploy

`render.yaml` is a Render Blueprint for a static site published from `./game`. On Render, go to **New → Blueprint**, connect this repo, and Render serves it.
