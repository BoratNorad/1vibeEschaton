# Eschaton playtest report: balance, ideas, verdict

**Status: in progress.** Updated as each playtester finishes. Full raw reports are in `playtest/00–08_*.md`.

**Play it:** https://boratnorad.github.io/1vibeEschaton/ (phone and desktop)

## Who played

| # | Playtester | Games | Result |
|---|---|---|---|
| 00 | Claude (orchestrator) | 1 vs hidden doctrine | Lost T19 (decapitation) after breaking the taboo |
| 06 | Madman / escalator | 2 (vs Dove, vs Hawk) | Won both by Collapse (T18, T16) via Raise the Stakes |
| 01 | Game designer | running | |
| 02 | Excited gamer | running | |
| 03 | Poker bluffer | running | |
| 04 | Min-maxer / exploit hunter | running | |
| 05 | Turtle / peacekeeper | running | |
| 07 | New player / UX | running | |
| 08 | Wargamer / historian | running | |

## Top actionable fixes (filtered; the rest is in the raw reports)

1. **K5 Raise the Stakes is broken.** It doesn't count as a launch, so Doom still cools, which makes it a free −2 Resolve per turn on the opponent. With Hotline, Raise actually *lowers* Doom. The madman won 2/2 games on it. **Fix:** Raise counts as a launch (blocks cooling and Hotline) and costs the raiser 1 Resolve.
2. **Timing order kills the "nothing is instant" pillar for TELs.** Moves and TEL scoot resolve *after* impacts, so dispersal and shoot-and-scoot never work the turn you need them, and TEL strikes at range ≤ 3 have no warning at all. **Fix:** scoot resolves right after launch; TEL missiles take at least 1 full turn of flight.
3. **First use is a slow suicide regardless of how the war goes.** The Taboo penalty (Infamy, plus a rally for the victim) stacks with the extra Midnight drain for the more infamous player. Claude killed about 3× more units and still lost the Resolve race. Yet the madman shows Infamy never bites when you win fast by Collapse. **Fix:** move the Infamy penalty off the Midnight drain and onto something that matters mid-game. Options: Infamy ≥ 6 makes neutral row 7 hostile, or opponent research is cheaper by Infamy%.
4. **The Doom endgame is deterministic and safe.** The madman sat at 90–96 for 6+ turns with no risk. **Fix (Fog of Doom):** above 85, show Doom only as a band, and add an accidental-launch chance growing past 90. No cooling while any missile is in flight.
5. **Phantoms are detectable.** They spawn from impossible cells (sea or empty squares), and the terminal harness printed the raw event (now fixed). **Fix:** spawn phantoms at real enemy launcher positions, or as a contact "from off-board".
6. **Armistice score ignores the battlefield.** Unit kills and territory barely count. Add +1 per enemy structure destroyed and territory ÷ 3.
7. **Conventional artillery dominates the early game** (free, range 3, 50% kill, fires before movement). Cut to 33%, or resolve it after movement.
8. **A losing player holds an Eschaton veto.** Spite-launching to 100 costs nothing when you're losing anyway. **Fix:** the player who pushes Doom to 100 counts as the loser of record (score −50), or Eschaton gives the *lower-Infamy* player a "survivor" partial credit.
9. **UX:**
   - add a research queue, or auto-continue when a node finishes;
   - allow moving into a cell a friendly unit vacates this turn;
   - say *why* a build site is illegal.

## The one thing to take into the main Eschaton game

*(Final pick at the end; current leading candidate below.)*

**Standing orders that fire in the middle of resolution, triggered by information the opponent controls.** In Claude's game, a Ride-Out order set three turns earlier auto-fired at an enemy city that Claude no longer wanted to hit. In the madman's game, a phantom radar contact tripped two armed Spires and pushed Doom from 82 to 94 in one turn. These were the best moments in both games, and they come from one rule: you pre-commit, and the world (or your opponent's bluff) pulls the trigger.
