# 07 — Brand-new player playtest (never read the bible)

Learned only from How to Play cards, Codex text (data.js), and CONTRACT "Orders". Game: playtest/saves/newbie_g1, Blue vs random-doctrine AI.

## Pre-game read (How to Play + Codex)
- Hook lands: "each missile is a small game of Chicken on a public clock" is a great one-liner. Win/lose card is clear-ish.
- Confused immediately: what is "Resolve" and how do I lose it? Collapse = Resolve 0, but the How-To never says what costs Resolve except Midnight drain and (Codex) city/capital damage. "Infamy" appears in the Fallout card with no definition at all. What does Infamy *do*?
- "Armistice: best score after turn 30" — score formula is never explained anywhere. The harness shows "Score 75 vs 75" and I have no idea what it is made of (Codex hints: city population counts).
- IP / RP / Fissile are used everywhere but never expanded. I guessed IP = industry points (money), RP = research, Fissile = bomb material.
- Payload card says "W1, W2, W3" — I had to go to the Warheads tab to learn yield = radius-ish. Codex payload text is auto-generated ("Radius 0 ground, +1 air") — "radius 0" for W1 reads like "does nothing".
- 40 research nodes on turn 1 is a wall. No "recommended first pick".
- "Launch on Warning" card is the most interesting idea but I could not tell from the card how to set it (Codex: "standing order").

## Turns 1-4
- T1: Marched divisions to row 8, built 2 divisions, research Research Universities. Fine. RP display shows "RP 0" every turn because it is auto-poured into the current research — I thought my research was broken until I ran `research` and saw progress 24.
- T2: Cannon conventional fire killed their Recon (50%). Felt smart. My division's attack on the same cell just silently did nothing (target already dead).
- T3: Big fight. Won 3v1 and 3v2. Lost a division to a 3v2 counterattack I did not see coming: combat is simultaneous and supporters count from START-of-turn positions even if the supporter is itself attacking elsewhere. Nowhere in the rules. Took a while to reverse-engineer.
- T4: Order REJECTED: "illegal move" when moving a division into a cell my other division was vacating that same turn. Rule not documented; the error doesn't say why.
- T4: A move order (u20 to an empty cell) silently didn't happen. No log line. Probably a bounce with an enemy entering the same cell — but I am guessing. Silent failures are the #1 trust-killer for a new player.
- T4: Artillery resolves BEFORE movement: my division that moved forward was killed at its *starting* cell. Useful once you know; the How-To order list ("launches, flight, impacts, ground war, environment") doesn't say where artillery sits.
- Red out-builds me (4 divisions/turn vs my 3) — they took Automation. Economy matters more than I thought.

## Turns 5-10
- T5: `builds` only lists what I can afford right now, so on T1 I thought Labs/Industry/ABM were not buildable at all (only SAM/Watchtower showed with 6 IP). In the harness this is confusing; hopefully the browser greys them out instead of hiding them.
- T5: Codex says Spire is "built at silo" but there is no Silo structure anywhere. The build list offers Spire on any empty home cell for 10 IP. So... a Spire IS its silo? Unclear.
- T5-T8: Enemy Atomic Cannons (range 3, 50%) killed one of my front-line divisions almost every turn. Their cannon sits behind their wall where I can't reach it. Felt helpless; How-To never mentions artillery at all except "Artillery, Crockett and Reaper are the only instant weapons".
- T7: BIG lesson: retreating doesn't save you. Artillery and attacks resolve BEFORE movement, so my retreating units died on their start cells. Once I learned this I started fighting differently, but nothing told me.
- T6/T8: Combat maths is learnable and satisfying once you get it: I won 3v1, 4v2, 5v1 by keeping divisions in blobs. "Strictly greater wins" is clear.
- T9: First nuke. TEL W2 ground burst on a clump of 4 enemies next to my city, wind blowing north toward them. Felt very smart choosing ground burst to avoid hitting my own city with the bigger air radius, and launching along the one lane that worked. TEL + Scoot in the same turn is a cool trick.
- T10: It worked (2 kills — the others had moved). But: taboo broken → Red +5 Resolve +4 IP, me +4 Infamy, and the armistice score went from 74-79 to 70-85. Net: 2 cheap divisions cost me ~11 points of score swing. The How-To mentions the rally but not that Infamy hurts score (I'm inferring). I'd have liked a confirm dialog: "This will break the nuclear taboo: enemy +5 Resolve, +4 IP, you +4 Infamy."
- T10: Doom was 3 after the launch and dropped back to 0 next turn. Doom feels toothless so far — a single tactical launch is basically free on the Doom track.
- Order rejected "illegal site" for building on a cell a unit was standing on (the build list was truncated in my terminal). Fine.
- Score formula still a mystery 10 turns in. That's the armistice win condition — I can't plan for it.

## Turns 11-14
- T11: Fired my cannon's W1 shell as an AIR burst into a row of 3 enemies, expecting radius 1 (Codex Warheads tab: "W1 ... Radius 0 ground, +1 air"). It killed ONE. So "+1 air" means +1 damage, not +1 radius; the How-To card ("air bursts hit 1 harder on the same footprint") was right and the Codex line is misleading. I wasted a nuke and Infamy on a 1-cell hit. Most misleading text in the game for me.
- T11: Lost my cannon + recon to an enemy push the same turn. Enemy cannon still murdering one front unit per turn.
- T12: Leviathan SLBM W2 ground burst at range 5 — speed 6 means it lands THE SAME TURN, i.e. effectively instant. Killed 4 divisions. Felt brilliant. "Flight time" card made me think all strategic missiles are slow; short-range shots are not.
- T12: research silently went idle after completing ("current -") and RP piled up unspent. I have to remember to re-pick every time. A queue or auto-pick would help.
- T13: Enemy Spire missile flying down column x=10. My ABM was 4 columns away — useless. Realised ABM radius 2 is tiny relative to a 13-wide board; I had to build a second ABM right on the lane. Built it this turn; next turn I could assign charges. Good tension.
- T13: My original ABM auto-engaged and killed an enemy SLBM W2 (the "spare charges auto-engage brand-new launches" line in the Fallout card — buried in the wrong card, I only understood it after it happened).
- T13: Went big: Spire W2 air at their city (x=10 lane), TEL W2 air at their radar/lab/industry block, TEL DECOY alongside. 
- T14: Payoff: my two ABM charges were both... one spent on their missile, which was a DECOY. Their SAM killed my real TEL W2 and let the decoy through. They out-decoyed me. Meanwhile my Spire air-burst destroyed a city, 2 cannons and 5 divisions. This turn was the most fun I've had: everything flying at once, reveals on interception. This is the game.
- Doom only ~34 after 5 launches + a city strike; cooling 3/turn is generous. I don't feel the Doom pressure yet.
- Can I assign two charges from one ABM to the same missile? Order was accepted, log only showed one roll — unclear if the second was used or refunded.

## Turns 15-18
- T15: Discovered that building an Industry on the front line gives you a forward spawn point (ground units are built adjacent to Industry). Felt very clever: 8 divisions spawned right on the front next turn.
- T16: Spire W2 air on their artillery clump: cannon + 5 divisions gone. Their cannon had been killing a unit of mine every turn for 10 turns; relief.
- T17: Leviathan air burst on their center (5 divisions + 2 radars, landed same turn). Then... THEIR Leviathan, which I had seen surface once at (12,4) and forgot about, put a W2 ground burst on my forward blob: 9 divisions + the new Industry gone in one hit. The How-To literally warned me ("one W2 deletes the whole mass") and I still did it. Fair, and memorable — but the UI never reminded me that a known enemy sub was within range of my blob. A "units at risk" overlay would be great.
- T17: My units that I had ordered to move forward all died on their start cells (impacts happen before movement). Consistent now that I know it.
- T18: Penetration Aids research proc'd ("interception defeated by penaids"), then the second ABM roll missed; spire W2 air killed 6 more. Very satisfying reveal.
- T18: Doom hit 55 (Brink) and I got nervous; skipped launching one turn and it fell to 47. The 3/turn cooling makes Doom a resource you can "bank" — interesting, but means Brink is easy to dip in and out of.
- My Resolve dropped 30 → 29 on T17 with no log line explaining why. Came back to 30 next turn. No idea.
- IP is piling up (70+) because every legal build cell near my cities/industry is occupied. Spawn space, not money, is the real limiter, and the UI never says so — the build list just shrinks.
- Score: 69 vs 81 and I've killed ~40 divisions to their ~20 of mine. I genuinely do not know what makes the score move. Killing units doesn't seem to.

## Turns 19-22
- T19: Leviathan SLBM at their center got intercepted (penaids ate the first hit, second ABM hit). Fine — that's the dice.
- T20: TELs built at a forward Industry fire instantly at range 2-3 (speed 4). TEL W2 air cleared their center wall. Spire W2 air next to their city: city went 3 → 1 HP and THE SCORE MOVED (70-80 → 68-71). FINALLY understood: score is tied to city population / Resolve, not to units killed. 20 turns in. This should be on the Win card in one line.
- T21: Leviathan moved 2 sea cells to sit on the capital's diagonal, then W2 GROUND burst on their Capital (hardened, so air would do nothing — I remembered!). Penaids beat one interceptor, the other missed. Capital 5 → 3 HP, Resolve 33 → 21, ABM and 6 guard divisions gone. Score flipped to 65-54 in my favour. Best moment of the game.
- T22: Doom 76 → Midnight. I lost 2 Resolve, enemy lost only 1. Why the asymmetry? Not explained (maybe their Propaganda Ministry?). The UI says "both sides lose Resolve each turn" but doesn't say how much.
- T22: TEL W2 at their last undamaged city got shot down by a SAM — I forgot SAMs hit TEL missiles and that Penetration Aids only covers *strategic* missiles. Codex is clear on this, my fault, but the targeting UI could warn "path crosses enemy SAM coverage".
- T22: Spire can be built ON a crater (only legal site). Odd but OK.
- IP 143 unspent: nowhere legal to build. Lots of wasted economy late game.
- Decision point: I'm ahead 63-53 at Doom 79. Midnight drain hurts me more than them. Switching to "hold the lead, let Doom cool, intercept everything" for the armistice. That I could reason this out = the game's systems are legible once learned, just not *taught*.

## Turns 23-30 (result: WIN by armistice, 66-50)
- T23: "ENEMY launched spire from (9,2)" + "Radar contact: an enemy ICBM is inbound" — but (9,2) is a city, their public arsenal didn't change, and Doom went DOWN by 8 (Hotline cooling = nobody launched). I deduced it was a phantom. Felt like a genius. Spent one ABM charge anyway to be safe; it confirmed PHANTOM. Great mechanic — but it only works because I happened to understand Hotline cooling; a casual player would just panic. Good panic, though.
- T23-27: Quiet turns. Hotline + Propaganda give +1/+1 Resolve per turn at low Doom, and the enemy's score climbed ~3/turn vs my ~1. My 10-point lead shrank to 4 by T28. Didn't understand why their score grew faster (they captured one of my Reactors — do structures count?).
- T26: Enemy division walked into my back line and captured a Reactor. No warning, no "your structure is under threat" indicator.
- T28: Panic, so one last double strike: Leviathan W2 ground on their Capital again + Spire W2 air on a city as a second target to split their ABMs. Penaids beat both first interceptions; the city shot died, the capital shot landed: Resolve 27 → 17, score 64-48. That's the winning move and it felt earned.
- T28: Enemy division overran my crater-Spire (3 vs 0). Spires have 2 HP and are "hardened" but die to any division walking in — fine but surprising.
- T29: My Leviathan, revealed after firing, was killed by artillery at sea on the next turn. Lesson (not in rules): move the sub after firing.
- T30: AI launched an SLBM and a spire on the very last turn; game ended before they landed. Last-turn launches are free (no consequence) — possible exploit / anticlimax. Also Doom never mattered: peaked at 79, never threatened 100.
- End: 426 IP and 97 Fissile unspent. Economy is massively oversupplied late; build sites are the cap.

### Overall feel as a newbie
- First 5 turns: confused but curious. Turns 9-22: genuinely gripping (missiles in flight, reveals, penaids, decoys, phantoms). Last 7 turns: coasting.
- Would I play again after 10 minutes? Yes — but only because the T9 nuke landed and felt clever. If my first nuke had been the radius-0 W1 air burst I'd have felt cheated and possibly quit.
