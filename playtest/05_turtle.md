# 05 — Turtle / Peacekeeper playtest

Persona: no-first-use, deterrence, defense, win on points. Question: can NFU win, and does deterrence exist?
Doctrine: ABMs/SAMs/radar, K7 Ride-Out second strike, Leviathans, civil defense, conventional defense, retaliate only.

## Game 1 vs HAWK (Red, seed 172851978)

### T1-T7 (taboo intact)
- Research K7 first (70 RP; done T9 with 10 start + 7/turn). Built 2 extra ABMs (T2/T3), SAMs (T5, T8), 2nd Leviathan (T6, 12 IP), extra cannons.
- **Conventional war is great for the defender.** Cannons (range 3) out-range Crocketts (range 2): I killed the hawk's first Crockett at (3,8) by artillery on T4 before it could fire. Massed divisions + cannons traded ~8 Blue divisions/recons for 2 of mine by T7. Killing enemy recons matters (they spot for enemy cannons).
- Score stayed ~75-77 both sides; hawk slightly ahead because it builds labs/reactors/industry while I build defenses.

### T8-T13 (hawk breaks taboo; the exchange)
- T7 hawk TEL launch, lane toward my west cluster. **No SAM within 2 of its path, and a SAM built the same turn cannot engage it** (auto-engage only fires on the missile's launch turn; assignment needs an existing struct id). Builds resolve in phase 0, so the struct physically exists in time but has no legal way to shoot. Reactive defense is impossible; you must pre-position.
- **Dispersal failed mechanically**: "move" into a cell that a friendly unit is vacating the same turn is rejected as illegal ("illegal move", dropped). My cluster could not spread out. T8: W2 air at (3,5) killed 2 cannons + 3 divisions + city (2,4). Taboo rally +5 Resolve +4 IP barely covered the city.
- The radar "predicted impact zone" (3,5)(2,4)(1,3): actual target was the FIRST zone cell, not the centre. Misleading if you dodge around the centre.
- T9: I retaliated (SLBM W2 air at (5,8), killed cannon+division). **My SLBM tripped the hawk's Launch-on-Warning**: its Spire fired back down column 10. My retaliation = automatic counter-retaliation. SAM s88 (11,3) intercepted the second TEL (W2) 1/1. ABM s48 intercepted the LoW Spire (W2) 1/1 on T10.
- T10: K7 done. Set Ride-Out on Spire (-> enemy Spire, W2 ground), Leviathan A (-> (5,10) W2 air: industry/lab/2 radars), Leviathan B (-> (6,9) W1 air, unit cluster).
- T11: **Possible deterrence-by-denial**: hawk launched a Raven, I assigned 4 SAM charges to it, hawk RECALLED it next turn (-3 Doom). Only observed "deterred" behaviour so far (may be coincidence: AI can't see my assignments... it can see SAM count).
- T12: hawk cannons (instant W1 x2, uninterceptable) + TEL W2 destroyed my radar and 2 div + cannon. Radar destroyed -> **all three Ride-Outs fired at once** (no option to fire just one). This tripped the hawk's LoW Spire again. Doom 31 -> 59 in ONE turn (my 6+6+6 + its cannons/TEL/spire). Ride-Out is all-or-nothing: a W1 artillery shell on a 5-IP radar commits your whole second strike.
- Ride-Out vs a unit cluster is wasted (units moved; W1 at (6,9) hit empty ground). Ride-Out targets should be structures.
- T13: Ride-Out W2 air at (5,10) destroyed enemy industry, lab, both radars (enemy ABM (4,12) missed twice). Their Spire W1 intercepted by my ABM (2 shots: miss, hit).
- Interceptor ledger after T13: MY defense 3 kills / 4 shots fired, 1 missile unengageable (path outside radius). Enemy defense 0/2. Uninterceptable enemy instant nukes (cannon shells, Crockett) hitting me: 4 (W1) — these did most of the nuclear damage along with 1 TEL.

### T14-T30 and result
- T14: Ride-Out Spire W2 ground destroyed the hawk's Spire at (10,14) (+ a Raven). After this the hawk had no LoW and no ICBM; it kept nuking with TELs and cannon shells only.
- T16: hawk TEL launched from (5,8) at (5,5): range 3, speed 3 -> launched and detonated in the same turn. No SAM within 2 = no chance. 4 divisions dead. Ride-Out (unit-loss trigger) fired automatically.
- T21-T29: **forward SAMs are the one defensive tool that clearly works.** SAMs at (2,3)/(2,4) and later (5,4) auto-engaged FIVE fresh TEL launches: 4 hits (all W2), 1 miss. Each kill saved a 3x3 cluster. But a SAM is 1 HP and every SAM I placed near the front was killed by a W1 cannon shell (uninterceptable) within 1-3 turns, or captured by a walking division (I lost two SAMs to capture).
- Ride-Out kept firing because cheap W1 shells kept killing 1-HP structures/units. Ride-Out results: 4 hits (enemy industry+lab+2 radars; enemy Spire; 5 units at (2,8); 5 units at (10,8)), 2 intercepted by enemy ABMs, 1 wasted on empty ground. It was my most effective weapon. But **no ride-out ever changed what the AI did next**: the hawk launched on T7, 8, 9, 11, 12, 16, 21, 24, 27, 28, 29 regardless.
- Phantoms (Doom >= 50): 4 phantom ICBMs. K7 Ride-Out correctly ignored all of them. I spent 3 ABM charges on them. **Harness leak:** the turn report prints a raw `phantom {"t":"phantom",...}` line for my own phantoms, so I knew they were fake (I assigned ABMs anyway to stay honest).
- **RESULT: LOSS on armistice, 62 vs 68.** Resolve 24 v 24; pop 13 v 15 (= the city the hawk killed on T8 with first use); cells 64 v 101 (= 12 v 20 points; Blue's mass of divisions squats on rows 5-7 and my side). Blue infamy 6, mine 0.
- Breakdown: first use cost the hawk 6 Infamy total, but bought one city (-4 score to me net of rally) AND the cannon/TEL attrition that kept my army off the front. Territory (cells/5) decided the game, and territory is held by bodies, which the hawk can mass because I never countervalue-struck its economy (it built ~45 divisions).
- Armistice score ignores military losses entirely. I killed ~40 Blue units over the game; worth 0 points. Nuking military targets also earns 0 points (and 0 Infamy after the taboo is broken).
- Doom: peaked 66; my ride-outs contributed 6+6+6 (T12), 6 (T16), 6+6 (T24), 6 (T21), 6 (T29) = 54 of the Doom generated. The defender's automatic second strike is the biggest Doom source in the game.

## Game 2 vs GAMBLER (Red, seed 343271046)

### T1-T14 (taboo intact the whole time)
- Opening: C3 Propaganda first (done T6), then K7. Forward SAMs at (4,4)/(8,4)/(6,5) on T2-T6, 2nd Leviathan T5. Propaganda: Resolve 30 -> 35 by T14 with Doom < 20 the whole time. This is the only "peace dividend" in the game and it is real (+1 score/turn).
- Gambler researched W6 Penetration Aids first (an anti-defense node), then spammed Ravens + DECOYs (6 decoys in arsenal by T13).
- **Raven recalls after SAM assignment, now 4 of 5 Ravens (hawk T11; gambler T7, T10, T11-ish):** each time I assigned 4-8 SAM charges to an inbound Raven, it was recalled the next turn (-3 Doom refund). The one that kept coming (m101) was a DECOY and cost me 3 SAM charges (miss, hit "defeated by penaids", hit). The AI's views do not include my intercept assignments, so this is presumably the AI reacting to SAM count/coverage on the path, i.e. **deterrence by denial is the one deterrence effect I can observe.** Note the recall also refunds Doom, so the bluff war is nearly free for the gambler while costing me finite charges.
- Penetration Aids makes a 70% SAM need two hits: P(kill with 2 charges) = 49%. With A2 (85%) = 72%. A single SAM site (2 charges, 1 every 2 turns reload) cannot stop one penaid Raven reliably.
- Conventional: the gambler's 2 cannons at row 8-9 out-shot my cannons every turn (whoever is closer fires first; range 3, instant). I lost ~1 unit/turn to artillery. Enemy divisions walked in and **captured my radar (6,4) and a front SAM (6,5)** — a cheap structure on the front line is a gift to the enemy (and the radar capture also blinded my zone prediction).
- Builds of a structure resolve in phase 0, but the new struct id cannot be used in that turn's intercepts ("not your ABM/SAM"). Reactive SAM placement is always one turn late.
- Score T14: 76 v 81. My Resolve lead (+5 from Propaganda) is cancelled by Blue cells (it holds more of the board with more bodies).
