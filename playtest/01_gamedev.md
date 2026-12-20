# 01 — Systems Game Designer playtest (Claude, "gamedev" persona)

Two games vs the built-in AI through `game/tools/play.js`. Notes are appended as I play.

## Game 1 — Blue vs Hawk (seed 8660603)

### T1–T5
- Opened with I4 (Research Universities), pushed 7 divisions to row 8, loaded a W1 shell into a cannon as a hidden deterrent.
- T2: free kill on the enemy recon at (8,7) (non-divisions die to any attack of strength 2 or more). Cheap and satisfying.
- T3: lost the division that took the recon's cell to conventional artillery. The 50% cannon duel at range 3 is the real early game, and it is a coin-flip grind with no decision inside it: line up on row 8, shoot what is within 3.
- T4: **the hawk broke the taboo with a hidden Leviathan at (0,6): W2 air at (3,9), flight time ZERO** (3 cells at speed 6, the impact lands in the same resolution). It killed 4 divisions, a cannon and a pop-2 city. No warning, no interception (the ABM at (6,12) is out of radius), no decision for me. Taboo rally +5 Resolve +4 IP was nice but did not cover the loss.
- T5: revenge. The enemy sub was revealed by firing, so I hit (0,6) with a W2 air from my own sub: their Leviathan plus a division died, and also flight time zero. Then I set a Launch-on-Warning order on the Spire (W2 ground on their silo).
- **Finding:** at 13x15, SLBMs (speed 6) and most TEL shots arrive the turn they launch. "Watch it come" only happens for cross-board Spire shots (10+ cells). Most nuclear combat is instant and uninterceptable.

### T6–T11
- T6–7: artillery grind. Recon reveals `shell!` on enemy cannons within 2, which is good info design. I lost about one division per turn to 50% shots.
- T8: my sub hit W2 air at (4,5), placed one cell outside the enemy ABM radius on purpose. It killed 5 units (cannon, 2 divisions, crockett, recon). Stacked enemy units are a free buffet for a W2 air burst.
- T9: **the core loop finally showed up.** Two enemy missiles were inbound: a TEL with a 3-cell radar zone and a Spire coming down my column 10, outside radar. I had to weigh dispersal against interception (I had no SAM, and an ABM can't touch a TEL), and whether to let my Spire's Launch-on-Warning fire. I manually launched counterforce at their silo (3 turns of flight), built an ABM on column 10, and fired my TEL plus a scoot. The Spire missile turned out to be a **DECOY**. The TEL W2 hit (7,9) the same turn and killed my radar, cannon, crockett and a division.
  - Loophole: if I launch *manually* in response to a decoy, there is no +2 Infamy. The "shot at nothing" penalty only applies to automatic Launch-on-Warning, so a human who reacts by hand pays nothing extra.
  - Losing the single Watchtower blinds Launch-on-Warning AND the predicted-zone info. It is a 5 IP structure with 1 HP and too much responsibility.
- T10: exchange turn. My TEL W2 killed 3 units (incl. the shelled cannon). My sub W2 hit 4 divisions. Their TEL W2 hit (9,9): 2 divisions and a city. Their Launch-on-Warning fired because my sub's missile entered their radar.
- T11: my counterforce killed their Spire. Their Launch-on-Warning missile killed my sub and 2 divisions. **Doom 58 by T11.** Score 61 vs 69.
- **Finding:** "use it or lose it" is weak because **the arsenal is pooled, not per-launcher**. Losing a silo loses 10 IP of hardware, not the warhead, so riding out costs little and Launch-on-Warning mostly just accelerates Doom.
- **Finding:** the AI rebuilds 4–5 divisions per turn. Ground war is attrition on top of nuclear attrition, so Resolve barely moves (nobody hits cities on purpose) while Doom climbs about 8 per turn.
