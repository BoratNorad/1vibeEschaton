# Playtest 00: Claude (orchestrator) plays Blue vs a hidden-doctrine AI

Save file: `playtest/saves/claude_g1` (seed 2026). Played through `game/tools/play.js`.

## Turn-by-turn notes

**T1–T2.**
- *Moves:* I opened economically: researched Automation and loaded a hidden W1 shell into a cannon (the public count doesn't move, which is the point). On T2 I built an Industry and a Lab.
- *Red:* built a Crockett and 2 W1s on turn 1. That reads as Hawk.
- *Lost:* my Recon pushed to the front row and died to conventional artillery, which fires before the ground phase. Lesson: the front row is a kill zone for 1-HP units.

**T3.** Red massed pairs of divisions on the front.
- *Nuke check:* every W2 air-burst cell that would wipe them also hit my own row-9 divisions (radius 1). **Friendly-fire geometry is a real constraint once lines are adjacent**, and that's good design.
- *Taboo:* waiting is +EV now. If Red uses a nuke first, I get +5 Resolve and +4 IP. **The taboo rule creates a second-mover incentive**: each side wants the other to go first, which is exactly the Kahn firebreak logic.

**T4.** Three newly built divisions served as adjacency supports the same turn they were built.
- *Result:* this gave strength 4 vs 1 and 3 vs 2. Two attacks and two artillery hits killed 4 Red units.
- *Concern:* **same-turn build + support is very strong.** New units can't act, but they add strength right away, so an IP lead converts directly into front-line wins. Consider making new units give no support on their first turn.

**T5.** I overran Red's isolated division and its Crockett, and artillery killed a recon. I lost one division to artillery.
- *State:* Red has now lost 8 units to my 2. The taboo is intact at Doom 0.
- *AI note:* the AI keeps feeding single units into the front where they get picked off.

## Running observations

- **Research doesn't auto-continue.** After a node completes, `current` goes blank and RP accrues to nothing until you pick again. UX: offer a research queue, or auto-pick the cheapest available node.
- **Orders validation:** you can't move into a cell a friendly unit is leaving this turn, even though the resolver handles move chains. That's a big source of friction in order entry.
- **Conventional artillery is efficient** (50% kill on any 1-HP unit at range 3, free, every turn). It dominates the early front more than nukes do. Probably fine, but watch it.
