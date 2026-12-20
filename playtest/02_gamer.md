# Playtest 02 — The Enthusiastic Gamer

Two games vs the AI via the terminal harness. Honest reactions, written as I go.

## Game 1 (Red, seed 56912258)

### Turns 1-4 — "I GOT BLUFFED INTO BREAKING THE TABOO"
- Opening: set a Launch-on-Warning on my Spire right away (W1 on their border city), because the How to Play pitched it as THE thing. Built two divisions, started Research Universities.
- Turn 1 the AI **launched its Spire at me**. Straight up my column-10 lane. Doom 6. My heart rate went up. Only the launcher knows the payload, I can't intercept (my ABM is 4 cells away from that lane), and my LoW is armed. Do I keep it? I upgraded it to a W2 on their divisions near their border city. Chicken time.
- Turn 2: the missile entered my radar, my LoW fired mid-turn. Their missile's predicted impact zone was... my Spire. So LoW literally saved my silo from use-it-or-lose-it. Loved that.
- Turn 3: **their missile was a DECOY**. Mine was a real W2. I broke the nuclear taboo. They get +5 Resolve, +4 IP, I get Infamy 8 and drop to 67 vs 78 on score. The AI played me like a fiddle. This is EXACTLY the story I would tell my friends: "the AI threw a decoy at my silo on turn 1 and my own standing order started the nuclear war." 10/10 moment.
- Silver lining: the W2 erased 3 of their divisions. But they'd moved by the time it landed (flight time!) so it hit the reinforcements behind instead of the front line. Flight time makes nuking units feel like leading a target in a shooter. Cool.
- Turn 4: conventional artillery got two hits, my 2v1 attack worked. Ground war is simple and readable. Rule "strength = 1 + adjacent friendly divisions, strictly greater wins" is easy.
- Confusions: status line says `RP 0` every turn even though research is progressing (24 -> 38). Research is SLOW: ~7 RP/turn, so a 50 RP node takes ~7 turns. "Research something big" feels far away. Build sites next to existing units fail with "illegal site" and I don't know which cells are free without re-running `builds`.

### Turns 5-10 — meat grinder, sub tragedy, first bomber
- Ground war is a grinder: I win most local fights (artillery + 3v1 flanks feel good), but the AI builds 3-5 divisions EVERY turn. Kill 3, 4 more appear. After a while it feels like mowing a lawn that grows back. Not bad, but repetitive.
- T6: fired a cannon nuclear shell (W1 air) at a massed pair expecting a 2-kill... killed one. W1 is radius 0, so "nuke a massed formation" really needs a W2. Mild disappointment; the How-to text "+1 air" made me think air = bigger radius.
- T7: **Leviathan W2 air burst at point-blank range: 3 divisions vaporized.** Flight was only 2 cells so it landed before they could move. THAT felt like nuking a massed formation. Sick.
- T8: **their atomic cannon instantly nuked my sub** at the cell where it launched. I had ordered it to dive away but instant artillery resolves before movement. Brutal and fair: launching reveals you. Lost 12 IP of sub. I learned a lesson and I liked learning it.
- T9: both cannons fired nuclear shells; 2 more divisions gone. Doom is only 25 after ~7 nuclear detonations. The Doom clock feels lenient so far: I'm not scared of it yet.
- T10: launched a Raven (bomber) with a DECOY at their CAPITAL, plus a real W2 Spire at their border city cluster. Raven options list didn't show DECOY (the `actions` list seems truncated) but the order was accepted. Can't wait to see if the AI wastes SAM charges on my decoy bomber.
- Score: I'm behind 67 vs 80 despite winning every exchange. Breaking the taboo + Infamy seems to cost a lot of score, and I can't see the score formula anywhere in the harness. Confused about how I'd ever win on armistice.
- Research: Research Universities finally done T6. Now on Enhanced Radiation (Reaper). Status still shows RP 0.

### Turns 11-14 — THE BIG ONES
- T11: my Spire W2 air burst landed on their border cluster: **5 divisions AND a city in one blast.** I literally said "LET'S GO" out loud. This is the Pentomic dilemma working: the AI massed to beat my divisions and paid for it.
- T12: **the AI wasted a SAM charge on my DECOY bomber** heading for its capital. "Interception of m112: HIT, it was DECOY." Bluffing back after getting bluffed on T1 felt like revenge. Two separate "I'd tell my friends" moments in one game.
- T13-14: Spire W2 air on their western blob: 3 divisions + atomic cannon + city + **their hidden Leviathan that happened to be parked in the blast** (surprise bonus kill!). Meanwhile my divisions overran their other cannon. The war has swung hard my way.
- Also launched a TEL with a W2 and scooted it the same turn (the "TEL exception") — very satisfying shoot-and-scoot.
- Doom is 48 now: one more launch and we hit Brink (phantoms). NOW I'm finally feeling the clock. Every launch from here is a real decision. This is when the game got tense — took 13 turns to get here, though.
- Score: was 67-80, now 65-68. Destroying cities is what actually moves score. I still don't know the formula.
- AI weirdness: their two cannons fired conventional shots at the same empty-ish cell (3,6) almost every turn. And they've launched exactly one strategic missile all game (the T1 decoy). For a "nuclear war" AI it's very passive with nukes; I've had no chance to use my ABM.

### Turns 15-22 — the long middle
- Doom drifted DOWN from 48 to the 20s: the AI researched Hotline, and with nobody launching Doom cools 8/turn. So the clock never actually scared me. Brink (50) only got hit on T28, by me, on purpose.
- Built Reapers (Enhanced Radiation). **Neutron strikes are absurd**: instant, range 4, kill every unit in a 3x3, leave structures standing, +2 Doom. I killed 4, 3, 5, 3, 4... divisions per shot. This is the most fun unit in the game and probably overpowered vs an AI that blobs.
- Frustration: **the AI plugs every hole the same turn I open it.** Moves into a cell that is occupied when you write orders are "illegal" (rejected before resolution), and moves into cells the AI also enters bounce. So: reaper clears a hole -> next turn I order the move -> AI has already refilled it. Several turns of "my moves just didn't happen" with no explanation in the output. I didn't understand why until I noticed the pattern.
- Also confusing: **attacks resolve before moves**. I lost two divisions and a loaded W2 cannon by "retreating" units that got overrun anyway. Not told anywhere I saw.
- Build sites jam up: my home was so full of divisions that every build except one cell came back "illegal site" while I sat on 40-60 IP. Felt like a UI tax.
- Score kept getting WORSE (67-80 -> 56-81) even while I was massacring them: my Infamy (25 by the end) and their Resolve (rising from Propaganda + Hotline) dominate. Armistice formula (found in the bible, not the game UI) is Resolve + 2*pop + cells/5 - Infamy. Winning the war = losing the score. Interesting idea, but I had no in-game way to see that tradeoff.

### Turns 23-29 — DECAPITATION
- Reapers cleared the ring around their capital two turns in a row (11 kills on T27 alone). Captured their SAM site.
- T28: Raised the Stakes (Brinkmanship, +5 Doom, -2 their Resolve) and neutron-cleared the cells next to the capital. My lone division slipped into the cell next to the capital.
- T29: reaper-killed the one unit that could attack my division, then **walked into their Capital. GAME OVER: Red wins by decapitation. Turn 29 of 30.** I was losing 56-81 on score and won with one division and a neutron bomb. That last-turn steal is the kind of thing you scream about.
- Built two Leviathans for a final SLBM salvo on their cities as a backup plan. Never needed them.

### Game 1 verdict: 8/10
- Best: T1-3 decoy bait -> my own LoW broke the taboo (pure story). Close second: last-turn decapitation.
- Worst: turns 15-22, the blocked-move grind where the AI plugged every gap.
- The AI basically never used strategic nukes after T1. I never got to intercept a missile all game.

## Game 2 (Blue)

### Turns 1-3 — REVENGE OF THE DECOY
- Learned from game 1. Turn 1: launched my Spire with a **DECOY** straight up the lane at THEIR silo, exactly what the AI did to me. Turn 2: built an ABM next to my own silo, right on the column-10 lane.
- Turn 2: **the AI's Launch-on-Warning fired on my decoy.** Their real W2 came screaming down my lane.
- Turn 3: assigned both ABM charges -> "Interception of m53: HIT, it was W2." Their only W2 is gone, my decoy fizzled, the taboo is still intact, they paid the Doom and got Infamy 2. Zero cost to me except a decoy.
- That's the whole signature mechanic in three turns: bluff, standing order, interception, all of it. I was grinning. **If the game's tutorial scripted this exact sequence, people would get hooked immediately.**
- Slight disappointment: their missile was intercepted at full health before I learned where it was aimed. I'd love to see the "it was aimed at X" reveal on intercept for extra drama.

### Turns 4-10 — IRON DOME
- T4: the AI fired ANOTHER Spire down my lane. Public arsenal said W1:4, DECOY:1, so 80% real. I had a Launch-on-Warning armed (W2 on their crockett/division cluster). I chickened out and **cleared my standing order**, assigned the ABM instead. Result: "HIT, it was DECOY." If I'd kept the LoW, I'd have broken the taboo AGAIN on a bluff. Clearing it was the right read, and I made the read using the public arsenal count. This is the Stratego-style inference the rules promised and it WORKS. (I did burn an ABM charge on the decoy, so the AI still got something.)
- T8-10: the AI started firing TEL missiles (it researched Flexible Response). Each time the radar gave me a predicted impact zone (3 cells along the lane) and the public count said **DECOY: 0**, so I knew they were real. I scattered units out of the zone and fed SAM charges: **"HIT, it was W2." Twice.** Three W2s intercepted in total. A cheap 5-IP SAM is the MVP of this game so far.
- Doom is 8 on turn 11. The taboo is intact. Total opposite of game 1. I'm playing dove and it's genuinely tense in a different way: each incoming missile is a little puzzle (where's the zone, who do I move, how many charges).
- Ground war: artillery + 3v1 flanks still the bread and butter. The AI artillery is sniping my front divisions every turn too.
- Small gripe: SAM charges don't seem to refill quickly (down to 1 then 0). I'd like to know the recharge rule in the harness output.
