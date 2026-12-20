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
