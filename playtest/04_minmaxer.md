# 04 — Min-maxer / exploit hunter notes

Personality: speedrunner. Goal: cheapest, most degenerate, most reliable win; rule edges; bugs.
Read: bible/00_spine.md, game/engine.js, game/data.js (not ai.js).

## Running notes

### Rules read-through: candidate exploits (before testing)
- **Raise the Stakes (K5) never counts as a launch**: +5 Doom but cooling still applies (-3, or -8 with Hotline), and the opponent loses 2 Resolve every turn. Net +2 Doom/turn for a 2 Resolve/turn bleed with no Infamy. K5 is only 70 RP. With 2 extra Labs it finishes around turn 5. That is about 25 turns x 2 = 50 Resolve, more than the 30 the opponent starts with. Prime suspect for a zero-nuke collapse win.
- **Hotline (K6) helps everyone**: if EITHER player has it, cooling is -8 and BOTH get +1 Resolve. K5 + K6 together: Doom falls 3/turn while you still bleed the opponent 1/turn net.
- **Capturing structures gives forward spawn points**: units build adjacent to ANY own industry/city/capital, with no home-row limit. Capture Red Industry (7,3), build a Division at (7,2), and the next turn it steps into the Capital (6,1).
- **TEL missiles ignore ABMs**: only SAMs engage TELs, and nobody starts with a SAM. A TEL launched from (6,8) up the centre lane reaches (6,2) (the ABM) with no chance of interception unless the opponent builds a SAM.
- **Conventional cannon fire** costs no Doom, kills a 1-HP unit 50% of the time, works every turn, and can be blind-fired at hidden units.
- **A division attack kills a Spire** (any non-division falls to strength 2).
- **Raven recall loop**: launch +6 Doom, recall -3 Doom; the recall turn also cools -3. Over 2 turns the net is 0.
- **Arithmetic**: Doom 0 to 100 at -3 cooling, so Eschaton needs a deliberate push.

### Harness results (playtest/saves/mm_harness.js: my side = built-in AI plus an exploit overlay, vs AI hawk/dove/gambler, 60 games, both sides)
| My strategy | Win | Loss | Eschaton | Avg win turn |
|---|---|---|---|---|
| Plain dove AI (baseline) | 19 | 41 | 0 | 30 (all armistice) |
| **Bleed** (K5 first + 3 Labs, Raise the Stakes every turn, then C3) | 54 | 4 | 2 | 19.6 (48 collapses) |
| **Bleed, never nuke** | **58** | **1** | 1 | 20.7 |
| Bleed, 1 Lab only (no extra Labs) | 55 | 5 | 0 | 21.1 |
| Bleed + Hotline | 51 | 4 | 3 | 22.8 |
| Bleed on hawk base | 48 | 0 | 12 | **14.9** |
| Division spam rush (all IP into Divisions, greedy attacks) | 46 | 14 | 0 | 28.2 (mostly armistice) |
| Rush + bleed, never nuke | 59 | 1 | 0 | 21.0 |
| Bleed vs an opponent forced to research K6 then C3 (the "counter") | 55 | 4 | 1 | 25.1 |
| Bleed vs an opponent that mirrors K5 and raises every turn | 18 | 9 | **33** | 16.6 |

=> **Raise the Stakes is the dominant strategy.** It turns a 32% baseline into 97% without a single launch. The only "counter" is mirroring it, and the mirror ends in Eschaton 55% of the time (+10 -3 = +7 Doom/turn).

### Game 1 (play.js, seed 1, AI dove, me Blue): WIN, armistice T30, score 77-70
- T1 saved IP; T2 built 2 Labs; K5 done at the end of T5 (turn 6 onward: Raise every turn). C3 at T8, then K1, A2, C1, I4, I1, A1, K6, K7.
- The AI baseline marched my Divisions forward and lost 10 of them by T10. Red then flooded my west flank and captured my city (2,10), ABM, SAM, reactor and radars. Score fell to 60 vs 73 at T21.
- The bleed still won. Red got C3 (T8) and K6 (T16), so its net bleed fell to about -1/turn. Red Resolve went 30 -> 7. Mine went 30 -> 48, because **Resolve has no cap**: C3 +1 and Hotline +1 every quiet turn. The score swung from -13 to +7 over T21-30 with zero launches by me.
- Neither of us nuked my 15-unit flank blob, even though a single W2 air burst at (2,11) would have killed 7 Divisions.
- Bug/AI note: my unspent IP piled up to 88 (and Red's hawk AI reached 120 IP in a harness game). The AI stops spending in the late game.

### Game 2 (play.js, seed 7, AI hawk, me Red): WIN, collapse at the end of T17, zero launches by me
- Turtle variant: my Divisions never leave the home rows except for winning attacks, and spare IP goes into Divisions. T2: 2 Labs. K5 done at the end of T5, then I raised every turn. C3 at T8.
- Hawk Blue broke the taboo at T7 with TEL strikes on my Division line (W2 ground at (6,5) and (5,5)). ABMs cannot touch TELs, so I added a SAM late. I rallied +5 Resolve and +4 IP; Blue took +4 Infamy, +2 more for a city.
- Hawk Blue launches + my +5/turn pushed Doom to 80 by T15. **Midnight with Infamy 0 vs 8**: Blue lost 2 (Raise) + 1 (panic) + 1 (higher Infamy) = 4/turn while I lost 1. Blue Resolve went 14 -> 10 -> 6 -> 2.
- T17, Doom 81: I *stopped* raising, because Midnight alone would finish Blue (2 - 2 = 0) and a 5-Doom bump was the only way to lose (to Eschaton). Blue collapsed. Final Resolve: me 20, Blue <= 0.
- Lesson: with clean hands, Raise the Stakes doubles as a Midnight lever. The higher-Infamy rule (v1.1 "the escalator pays") punishes whoever launched, not whoever pushed Doom up.

### Patched-engine experiments (playtest/saves/engine_patched.js, harness `bleednuke`, 60 games)
| Raise the Stakes variant | Win | Loss | Esch |
|---|---|---|---|
| current (+5 Doom, opp -2, cooling still applies) | 58 | 1 | 1 |
| opp -0 (Doom only) | 16 | 15 | 28 |
| opp -1 | 52 | 5 | 3 |
| opp -2 only at Doom >= 50, suppresses cooling, bot stops at 85 | 54 | 6 | 0 |
| same, opp -1 and +2 Infamy to the raiser | 16 | 42 | 2 |
| **opp -2 only at Doom >= 50 after the raise, suppresses cooling, +1 Infamy to the raiser, bot stops at 70** | **33** | **25** | 1 |

### Edge probes (playtest/saves/mm_edges.js)
- **CRASH: fractional Dial-a-Yield.** `{type:'launch', payload:'W2', dial:1.5}` passes validateOrders (`a.dial >= 1 && a.dial < Y`), then `createMissile` reads `PAYLOADS['W1.5'].fissile` and throws, killing resolveTurn for both players. A standing order with dial 1.5 crashes later, when it fires.
- **CRASH: non-array order lists.** `{actions:'x'}` or `{builds:{}}` makes validateOrders/resolveTurn throw (`(orders.actions||[]).forEach is not a function`).
- **Overkill shield.** Red at Resolve 4, capital hit by a W2 ground burst: capital at 5 HP survives with 3, Red goes to -2 and *collapses*. Capital at 2 HP is destroyed, Red goes Headless, Resolve floors at 1, and Red *survives*. Destroying the capital rescues a player who was about to collapse. A losing player can also nuke their own capital (or reconstituted city-capital) to buy 3 turns.
- **Forward spawn confirmed.** Division captures Red Industry (7,3), builds a Division at (7,2) on a Red-owned cell, then steps into (6,1): decapitation on T3 of the probe. One division slipping through is a 2-turn win.
- **Raven DECOY launch/recall loop is Doom-neutral** (6 -> 0 -> 6 -> 0): a free, endless strategic-missile contact that trips enemy LoW and ties up SAMs/Genies.
- **Resolve is uncapped.** C3 + K6 over 20 quiet turns: 70 vs 50 (the opponent also gets +20 from *my* Hotline).
- Headless players may still Load Shell and Raise the Stakes (minor).
- Two winning attacks on one defender: defender dies, both attackers bounce (consistent with the rules, just surprising).
- Self-nuking your own city: you take the taboo Infamy and the *enemy* rallies (+5 Resolve, +4 IP). No exploit.
- Doctrine meta (harness, mixed opponents): plain hawk AI 40/60, plain dove 19/60. Hawk with nukes stripped: 0/60, because its plan depends on them.

## FINAL: ranked exploits, bugs, and what held up

### Dominant strategies / exploits (most severe first)
1. **Brinkmanship bleed (CRITICAL).** Repro: T1 research K5, bank IP; T2 build 2 Labs (16 IP); K5 lands at the end of T5. From T6 add `special:[{type:'raiseStakes'}]` every turn; research C3 next; never launch. The opponent loses 2 Resolve/turn. Doom rises only 2/turn because Raise is not a launch and cooling still applies. Result: 58/60 wins, average win T20.7, zero Infamy. It still wins 55/60 when the opponent counters with K6 + C3. The only real answer is mirroring it, which ends in Eschaton 55% of the time. **Fix (tested, 33-25-1, near baseline):** Raise the Stakes counts as a launch for cooling; +1 Infamy to the raiser; the opponent's -2 Resolve applies only if Doom >= 50 after the raise. Optionally raise the K5 cost from 70 to 100.
2. **Clean-hands Midnight (HIGH).** With Infamy 0, push Doom to >= 75 (Raise the Stakes does it without launching). Then a higher-Infamy opponent loses 2/turn to panic (plus 2 from Raise) while you lose 1. This ended Game 2. **Fix:** the Midnight surcharge goes to whoever added the most Doom in the last 3 turns (track `doomAdded[p]`), not to whoever has the most Infamy. Or Raise adds +1 Infamy (see #1).
3. **Uncapped Resolve / armistice farming (HIGH).** C3 (+1 while Doom < 50) and Hotline (+1 to BOTH on quiet turns) stack forever: 30 -> 70 over 20 quiet turns. Game 1 swung from -13 to +7 on score this way. **Fix:** cap Resolve at 40 (start + 10); Hotline gives +1 only to its owner.
4. **Forward spawn via capture (MEDIUM-HIGH).** Ground units build next to ANY own industry/city/capital, and there is no cell-owner or home-row check. Capture Red Industry (7,3), build a Division at (7,2), and step into the capital (6,1) the next turn. **Fix:** in `buildSites`, require the build cell to be owned by the builder and the structure to have been held since the start of the previous turn (no spawning the turn after capture).
5. **TEL vs ABM gap (MEDIUM).** No starting SAM, and ABMs ignore TELs. The hawk AI's TEL W2 ground bursts wiped 5 Divisions per strike in Game 2. **Fix:** give the starting setup a SAM (e.g. Blue (5,12), mirrored), or let ABMs engage TELs at 40%.
6. **Raven DECOY loop (LOW-MEDIUM).** Launch +6, then recall -3 plus -3 cooling: Doom-neutral. It is an endless strategic contact that trips LoW and soaks SAM/Genie charges. **Fix:** the recall refund is 3 only if the Raven never entered enemy radar; otherwise 0. Or a recalled Raven cannot launch for 2 turns.
7. **Eschaton spite (DESIGN).** A player losing on score at T25+ gives up nothing by forcing Doom to 100 (Spire +6, SLBM +6, TEL +3, Raise +5 = +20/turn). **Fix:** Eschaton is scored as a loss for the player who pushed Doom over 100 and a draw for the other.

### Bugs (with repro)
- **B1 CRASH:** `launch`/`standing` with a fractional `dial` (e.g. W2, `dial:1.5`, needs W2 research) validates, then throws in `createMissile` (`PAYLOADS['W1.5']`). Fix: in `checkPayloadOrder`, require `Number.isInteger(a.dial)`.
- **B2 CRASH:** a non-array `actions`/`builds`/`intercepts`/`missileCmds`/`special` throws in `sanitizeOrders`. Fix: `Array.isArray(x) ? x : []`.
- **B3 Overkill shield:** destroying the capital in the same turn that would collapse the victim floors their Resolve at 1 and saves them (Resolve-4 repro in mm_edges.js test 2). A dying player can also self-nuke to stall. Fix: in `checkVictory`, apply the Headless floor only when `headlessSince < state.turn`.
- **B4 (AI):** the AI stops spending IP late (Red hawk 120 IP unspent at T30; my dove-hint side 88 IP).
- **B5 (minor):** Headless players can `loadShell` and `raiseStakes`. The spine's "cannot issue launches" probably intends to cover shells.

### Surprisingly balanced / robust
- **The taboo rally works.** Every first strike I saw gave the victim +5 Resolve, +4 IP and the moral high ground. Nuking without a plan is net negative.
- Ground combat ties and the +1 on own structure make a turtle line hard to crack without nukes. My greedy rush won 77%, almost all by armistice; decapitation needed T13+.
- The Raven recall cannot drive Doom below cooling, so there is no negative-Doom farm.
- Simultaneous double attacks, swaps and bounces resolve cleanly. No illegal states were found in about 2,000 simulated games.
- The ABM ring around the capital, plus 70% interception, makes single-missile decapitation unreliable.

### Played games
- G1 seed 1 vs dove (Blue): **won, armistice T30**, 77-70.
- G2 seed 7 vs hawk (Red): **won, collapse T17**, no launches.
Tools: playtest/saves/mm_harness.js (strategy sweeps), mm_rush.js, mm_orders.js (play.js order helper: dove hint + overlay), mm_edges.js (probes), engine_patched.js + mm_harness_p.js (fix tests).
