# 06 — Madman / Escalator playtest

Personality: Nixon's madman theory. Strike first, push Doom deliberately, threaten Eschaton. Question: is brinkmanship rewarded, punished, or suicidal?

## Game 1 — Blue vs Dove AI (seed 67092969)

### T1–T5
- T1: opened by launching the Spire (W2 air at city (10,4)) and the Leviathan (W1 air at city (9,2)). I loaded a cannon shell and started researching K5 Brinkmanship. Doom went 0→12 in one turn.
- T2: the Spire W2 air burst deleted the city (10,4) plus a division. The SLBM was intercepted by the ABM at (6,2) (the AI assigned it). Taboo broken: I took +6 Infamy (4 for the taboo, 2 for the city), and Red rallied with +5 Resolve and +4 IP. Doom only went 12→13: the +4 soot was offset by the −3 cooling, because no *launch* happened that turn (both missiles were already in flight). **So mid-flight turns count as "nobody launched" and cool Doom.** That is odd: there were two nukes in the air and the world still calmed down.
- T3–T5: I used nukes as artillery: a cannon shell (W1 air) on a division, a Crockett (self-irradiated at range 2; the 1/3 roll is felt), the second cannon shell, a TEL W1 on a division, and a 2nd Spire (built T3) W1 on city (2,4). Ground combat goes well once the nukes have thinned the enemy's massed lines.
- After T5: Doom 41, my Infamy 8, Red Infamy 0, Resolve 30 vs 25. Score 66 vs 64. **The Dove has not fired a single nuke back.** It builds ABM/SAM/radar and researches C3 Propaganda. Escalation against the dove has cost me nothing except Infamy.
- Note: W1 is a weak payload (one cell). Every launch is ~3–6 Doom for one cell. Escalation is "expensive per kill" but the dove's non-response makes it free.
- Builds: placing a Raven "at airbase (8,13)" was rejected as an illegal site (maybe it must be placed on an adjacent cell? The builds list shows genie at cells next to the airbase, and Raven is not listed). Harness friction.

### T6–T14: the climb to the brink
- T6: Doom 41→50 from a TEL W1 plus a pure **Spire DECOY launch** (+6 Doom, no hope of damage). Launching decoys purely to buy Doom works: it is the cheapest way to walk the track up (2 IP for +6 Doom).
- T7–T8: Raven W1 at city (3,2), TEL W1, cannon shell. K5 finished on T8 (70 RP took 8 turns at 7 RP/turn plus the 10 banked).
- T9: first **Raise the Stakes**. Doom 62→70, Red Resolve 25→23. Raise is not a launch, but I launched a TEL in the same turn anyway.
- T10: Raise plus a cannon shell, and the Raven hit city (3,2) (+4 soot). Doom 70→82, past Midnight. Red Resolve 23→16 in one turn (Raise −2, city −4, midnight −1).
- **T10–T11: phantom drama.** A phantom spawned against Red (their ABM shot it down: "it was PHANTOM", one wasted charge). Then I got a phantom ICBM "launched from (0,6)", which is a **sea cell** with no Red unit there (a tell). It entered my radar and **both of my armed Spires fired Launch-on-Warning**: Doom 82→94 in one turn, plus Infamy. I had armed them on purpose (madman: "my silos are on a hair trigger"), and the cost was real: I lost 12 Doom of headroom and both reloads to a ghost. That was the most dramatic moment of the game.
- **Harness leak:** the turn report prints `phantom {"t":"phantom","missile":"m101","vis":0}` plus "ENEMY launched spire ... from (0,6)". The raw phantom event shows up in the report, so a human player *knows* it is fake. play.js needs to filter that event (or filterEvents leaks it).
- T12–T14: Doom sat at 94–96. Every turn became a real decision: "Raise (+5) and hope nobody launches, or cool (−3)?" The lever I found is **alternating Raise and no-launch turns**. Raise +5 and cooling −3 nets +2 per turn, while Red loses 3 Resolve per turn (2 from Raise, 1 from Midnight) and I lose 2 (Midnight plus the higher-Infamy penalty). Red Resolve went 16→15→12→11→8, mine 28→26→24→22→20.
- The Dove AI **never launched a single nuke** in 14 turns, even with Doom at 96 and its Resolve collapsing. It researched Hotline (K6) at Doom 93, which is a sensible reaction, but Hotline needs *neither* player to launch and doesn't stop Raise the Stakes.
- Conventional cannon fire (no Doom) became the main ground weapon at the brink. Nukes are frozen out above ~92 because one cannon shell (+3) could end the world. **That freeze is the interesting part: at Doom 90+ the battlefield goes conventional and the Doom track itself becomes the weapon.**

### T15–T18: strangled with the Doom track
- T15: cooled (95→92). Red Resolve 8→7.
- T16: Raise. 92→94 net, Red 7→4. Red finished **Hotline (K6)**.
- **Hotline backfires on the dove.** With Hotline, a no-launch turn cools −8 instead of −3. Raise the Stakes is not a launch, so Raise every turn nets **−3 Doom/turn**: I can Raise *every* turn indefinitely and Doom still goes *down*. Hotline's +1 Resolve goes to both players, so the 3 Resolve/turn gap still favours me. Hotline effectively *funds* my brinkmanship.
- T17: Raise (94→91), Red 4→2. T18: Raise, **Red collapses. Blue wins by Collapse on T18.**
- Final: Doom 91 at the end, peak 96. My Resolve 15, my Infamy 12, Red Infamy 0. Red fired **zero** nukes all game.
- **Verdict G1: brinkmanship vs the Dove is dominant.** The Dove's Infamy advantage never mattered, because Collapse bypasses the armistice score where Infamy counts. K5 Raise the Stakes did about 12 of Red's ~33 Resolve loss (6 uses × 2), and Midnight did ~8 more. Raise is a Doom-neutral Resolve drain when paired with cooling.

## Game 2 — Blue vs Hawk AI

### T1–T8
- Same opening (Spire W2 air at (10,4), SLBM W1 at (9,2), the SLBM intercepted again). **The Hawk had a Launch-on-Warning order on its Spire from T1**, and my opening strike tripped it: Red's W2 came straight down column 10 at my Spire. Doom 0→18 on T1.
- From then on Red's Spire re-armed LOW and fired *every time* one of my strategic missiles crossed its radar (T1, T4, T6), always down the same lane at my Spire (10,14). I built an ABM at (10,12) on T2 just for that lane. It intercepted 3 of 3 (one roll missed, the second charge hit). That ABM was the best 8 IP I spent all game.
- **Use-it-or-lose-it worked as designed**: I armed my own Spires with LOW orders, and they fired the moment Red's counter-launch entered my radar. Real LOW-vs-LOW exchanges, entirely automatic. A tense bit of chess.
- T7: my second ground-burst W1 on Red's Spire (10,0) (hardened, 2 HP, needs two ground W1s) destroyed it. Red's TEL W1 hit my lab (9,10). Red has no strategic launcher left. Red is stockpiling: W1:7, W2:2.
- K5 finished on T6 here (an earlier lab). First Raise on T7: Doom 65→79 (Raise plus cannon plus my LOW Spire). T8: Raise, no launches, 79→81.
- Resolve after T8: me 25, Red 19. Infamy me 8, Red 0.

### T9–T16: the race at the brink
- T9: Raise. Red launched a TEL (W2, K2 makes it cost +2 Doom). Doom 81→88. My SAM at (5,12) intercepted it on T10.
- T10–T12: Raise every turn. Doom 88→90→92→94 (Raise +5, cooling −3 on the turns nobody launched). Red Resolve 16→13→10→7, mine 23→21→19→17. **The Hawk stopped launching nukes from T10 onward.** It kept fighting conventionally and captured my city (10,10) and lab (11,10) on T15–T16.
- T13: Doom 94. I *skipped* the Raise: 94+5 = 99, and any Red TEL (+2) would have meant Eschaton. In engine.js, `checkEschaton` runs mid-resolution, before cooling. **This was the one genuinely tense decision of the game.** Then I alternated (T14 Raise →93, T15 cool →90).
- My Leviathan was killed by *conventional artillery* at (0,9) on T14, probably revealed by a Red recon earlier. My "secure second strike" died to a cannon.
- T16: Raise (Doom 95). Red Resolve 2→0. **Blue wins by Collapse on T16.** Final: me Resolve ~8, Infamy 8; Red Infamy 0. Eschaton never happened.

---

## FINAL ASSESSMENT

### Outcomes
| Game | Opponent | Result | Turn | Peak Doom | Final Doom | Raises | My Resolve / Infamy at end | Red Infamy |
|---|---|---|---|---|---|---|---|---|
| G1 | Dove | **Win, Collapse** | 18 | 96 | 91 | 7 (−14 Red Resolve) | 15 / 12 | 0 |
| G2 | Hawk | **Win, Collapse** | 16 | 95 | 95 | 8 (−16 Red Resolve) | ~8 / 8 | 0 |

### Is escalation dominant or punished?
**Dominant. Essentially unpunished.** Numbers:
- Red's total Resolve loss was ~35 per game (30 plus the +5 taboo rally). Raise the Stakes alone did **14–16** of it, Midnight drain did **~8–9**, and city strikes, structures and captures did the rest. K5 (70 RP) is the strongest node I touched.
- **Raise is Doom-neutral when paired with cooling.** Raise +5 and no-launch cooling −3 nets +2 Doom/turn for −2 enemy Resolve. Against a Hotline owner it nets **−3 Doom/turn**, so Hotline *subsidises* the madman (G1).
- At Midnight the escalator pays 1 extra Resolve (the v1.1 change), but Raise's −2 outweighs it: the net Resolve swing is still +1/turn for the raiser, and the raiser can start the race with a lead built by first use.
- **Infamy is toothless against Collapse.** I ended with 8–12 Infamy against 0. It only matters at an armistice, and collapse arrives at T16–18, long before T30.
- The Taboo rally (+5 Resolve, +4 IP) was recovered within 2 turns of Raise plus Midnight.
- The real cost of escalation was **opportunity**: above ~90 Doom I couldn't use *any* nuke, so the battlefield went conventional and the enemy captured two structures. That's a good emergent effect, but it didn't stop the Resolve race.

### Did phantoms, false alarms and the Midnight drain create drama?
- **Phantoms, yes, once, and it was great.** G1 T11: a phantom tripped both of my armed Spires, Doom 82→94, +Infamy, both silos reloading. In G1 a phantom also ate one of Red's ABM charges. Other phantoms were dull because I had no orders armed.
- **But phantoms spawn from impossible positions**: "ENEMY launched spire from (0,6)" (a sea cell), "(12,9)" (sea), "(2,0)" with no Red unit there. A careful player can identify them.
- **Harness leak:** play.js prints the raw `phantom {"t":"phantom",...,"vis":0}` event, which tells a human outright that it's fake.
- **Midnight drain is the engine of the endgame.** It's what makes the Resolve race; it didn't feel like panic, it felt like a timer.

### Is the Doom track legible and tense?
Legible: yes. The 50 and 75 markers matter, and it's clear who caused what. Tense: **only moderately**, because the track is **perfectly deterministic and fully public**. The raiser knows exactly how much headroom there is (I hugged 90–96 for 6 turns without risk), and the only uncertainty is the opponent's launches. Both AIs stopped launching near the brink, so the uncertainty vanished. One quirk: turns where missiles are *in flight* but nobody launched still cool −3 ("two nukes in the air, world calms down").

### Did Eschaton happen or feel credible?
**Never happened in 34 turns at Doom 50–96.** It felt credible exactly once (T13, G2: Raise to 99 with a Hawk that launches TELs). Otherwise it's a wall I could see and steer around. The AIs never weaponised it back at me, for example by threatening to cross the line themselves to make *me* back down.

### Exotic weapons
EMP (W4) researched in G1 but never used: you need W2+ and Fissile, and by the time I had it Doom was ~93, where a +6 launch is suicide. Kraken (D3→D6, 200 RP) was not reached by T16. Salted was out of reach (280 RP). **Doomsday weapons are dead content for a brink strategy**: Kraken's +10 can't be spent above 90, and the game ends by Collapse before you research them.

### Exact changes proposed
1. **Raise the Stakes counts as a nuclear launch for cooling and Hotline**, so no −3 or −8 that turn, and the raiser loses 1 Resolve. A raiser then climbs +5/turn and gets 2–3 raises at the brink, not unlimited.
2. **Cooling requires no missiles in flight**, not just no launches this turn.
3. **Midnight penalty scales with Infamy:** the higher-Infamy player loses `1 + floor(Infamy/5)` extra (12 Infamy means −3/turn). That makes Infamy bite before T30.
4. **Phantoms originate from a plausible enemy launcher**: a real enemy Spire or Leviathan, or at least a land cell in enemy home rows. Filter `t:'phantom'` events in play.js (and verify `filterEvents`).
5. **AI: respond to Raise.** When the opponent has K5 and Doom ≥ 75, the AI should (a) research K5 itself or (b) use limited nuclear strikes on the raiser's cities to win the Resolve race, instead of freezing. Neither doctrine fought the Doom race.

### Top 5 actionable items
1. Fix K5 Raise the Stakes: it cancels cooling and Hotline, and costs the raiser −1 Resolve. Right now it is a free, Doom-neutral Resolve drain and won both games.
2. Make Infamy matter before the armistice (Midnight penalty scaled by Infamy, or Infamy lowering the Collapse threshold). Escalation currently has no lasting price.
3. No Doom cooling while missiles are airborne.
4. Phantom realism: a plausible origin, and stop play.js leaking the phantom event.
5. Give the AI a brink policy: contest the Doom race, punish raisers, use Hotline only when it actually helps.

### 2 new ideas for the brink endgame
1. **Fog of Doom (accident risk):** above 85, Doom is shown only as a band ("85–89", "90–94", "95+"). Each turn at 90+ there is a `(Doom − 89) × 5%` chance of an **Accident**: a random armed standing order (either side) fires, or +3 Doom. The brink stops being a precise ledge a careful madman can hug at 96 and becomes a real gamble, which is what madman theory is about.
2. **Ultimatum / Swerve:** at Midnight, a player may issue an **Ultimatum** (public): "Stand down or I raise again." Next turn the opponent either **Swerves** (Doom −10, they lose 3 Resolve, the ultimatum issuer gains +2 score) or **Holds** (if the issuer doesn't follow through with a Raise or a launch, *the issuer* loses 4 Resolve: a bluff called). That turns Chicken into an explicit decision with face-saving costs instead of an attrition timer.
