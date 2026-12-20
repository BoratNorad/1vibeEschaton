# 03 — The Bluffer (poker player) playtest

Persona: professional poker player. I care about information asymmetry, reads, pot odds and fold equity.
Two games: G1 vs gambler, G2 vs hawk. Built around decoys, bait launches, Raven recall bluffs, hidden shells, sub positioning.

## Game 1 vs Gambler (seed 131094486), I am Blue

### Turns 1-5
- T1: Spire launches a DECOY at Red city (10,4) (+6 Doom, 2 IP). Loaded a hidden W1 shell into cannon u15. Research K4 Madman. Sub moving north toward (0,7), which puts Red's capital (6,1) on its diagonal lane.
- T2: The decoy entered Red radar and **tripped Red's Launch-on-Warning**. Red Spire fired (+6 Doom, +2 Infamy for Red, false launch). My decoy fizzled.
  Red's missile came down column 10 at my Spire. Built ABM at (9,11) to cover the column.
- T3: Built a Raven, launched it with a DECOY at Red capital. Red recon killed my recon.
- T4: **Red's predicted impact zone showed exactly ONE cell (10,14)**: the edge clipped the 3-cell window, so the exact target leaked (see leaks). Intercepted m50 with s51: it was a W2. My decoy Raven entered Red radar and **tripped Red LoW a second time** (Red Infamy 2->4 while my Raven was STILL IN FLIGHT, which tells the defender its contact was a decoy; see leaks).
- T5: Recalled the decoy Raven (refund 3 Doom, decoy back to the arsenal). Intercepted m61 (W1). Ground counterattack: 3 Red divisions overrun (they had pushed into my massed line).

Bluff ledger so far:
| Bluff | My cost | Red's cost / my gain |
|---|---|---|
| T1 Spire decoy -> LoW bait | 6 Doom, 2 IP | Red 6 Doom, +2 Infamy, lost a W2 (I intercepted it with 1 ABM charge) |
| T3 Raven decoy -> LoW bait, recalled T5 | net 3 Doom, 0 IP (decoy came back) | Red 6 Doom, +2 Infamy, lost a W1 (intercepted) |
Net: I paid 9 Doom and 2 IP. Red paid 12 Doom, 4 Infamy (= 4 armistice points) and 2 real warheads. Both of Red's strikes went down my one covered lane (column 10, at my Spire), so a single ABM placed on that lane absorbed them. **Strongly +EV.** The Raven recall is the cheapest bait in the game: 3 net Doom for a guaranteed LoW trip.

### Turns 6-13
- T6-T8: Third Raven-decoy bait. **Red LoW tripped again** (Red Infamy 4->6). Recalled the Raven on T8 for 3 Doom back. This time Red's warhead was a W2 at my city (10,10). I put both s51 charges on it: one missed, and the hit was cancelled by Red's W6 Penetration Aids. City, ABM and a division lost. **Red broke the taboo**, so I got +5 Resolve and +4 IP, and Red's Infamy went to 12.
- Bait results: Red's LoW fired on 3 of 3 decoy contacts. It **did not** fire on my one real Spire W2 (T9-T10), probably because its silo was reloading or unarmed. The decoys did the opposite of what decoys normally do: they drew fire. **Against this AI, a decoy's job is to trip LoW, not to soak interceptors.**
- T9-T10: Real Spire W2 ground at (10,6) on Red's massed east wing: 3 divisions and a cannon deleted. From Red's side my public arsenal was about 50% decoy, but it had no ABM cover on column 10, so the read didn't matter.
- T10: K4 Madman completed. From then on Red sees my arsenal as `null`, and my assembly log lines are correctly hidden. **But Red's view still shows my IP and Fissile** (see leaks).
- T11: A Red TEL W2 air burst at (4,10) (zone (4,10),(3,11),(2,12): it was the first cell). It took out my shell cannon, 4 divisions and an industry. Before it landed I fired the hidden W1 shell at (3,7) (use it or lose it): 1 division killed for 3 Doom. The shell had sat hidden 10 turns. A Red recon did get within 3 once. Red never fired at that cannon until the TEL salvo, so it is unclear whether the hidden shell had any deterrent value.
- T11-T13: **Red ran Raven recall bluffs on me twice.** It launched a Raven, flew it into my radar (zone over capital/ABM, then lab/radar), and recalled it the turn before it would enter my SAM's radius 2. My SAM charges were never spent, so the bluff cost Red 3 net Doom each time and cost me nothing. I hold **no standing orders**, so there is nothing for Red to bait. **A player with no LoW cannot be baited.** Against an LoW-prone opponent, not arming LoW strictly dominates.

Ledger update: 3 bait trips cost me net 12 Doom and 2 IP. Red paid 18 Doom and 6 Infamy and sent 3 real warheads: 2 intercepted, 1 landed for city + ABM + division (but that also gave me the taboo rally). Red's 2 Raven bluffs gained it nothing.

### Turns 14-21
- T14-T16: Fourth Raven bait. **Red's LoW did NOT fire** (its silo was apparently unarmed). I recalled for net 3 Doom, so this was a pure loss. The LoW farm is not guaranteed, but 3 of 4 trips worked.
- T16: **Hidden sub pays off.** The Leviathan had sat at (0,7) for 13 turns. It fired an SLBM W2 air burst at (2,5), outside Red ABM radius: **6 divisions, a cannon and a city** destroyed. Score went 69-65 to 66-57.
  - **Leak observed:** in the same turn Red's public W1 count fell 4->3 with no W1 revealed anywhere. The destroyed cannon (1,4) had been carrying a hidden shell, and the shell silently left the public count. So killing a cannon tells you whether it had a shell.
- T17: My sub moved north into a hidden **Red sub at (0,5)**: "Contact! hidden unit revealed". Nice emergent sonar ping.
- T17 and T20: Red's hidden TEL (launch, then scoot) hit me twice with W2s around (6,9): cannon, 6 divisions, recon and my radar (twice). **The TEL is the most effective deception unit in the game.** It is hidden, it is cheap in Doom (+3), and it cannot be targeted unless a Recon happens to be within 2. My recon did reveal it on T19, along with "cannon (4,6) shell!", but I had nothing in reach to kill it.
- T19: Spire W2 air burst at (10,9), 4 divisions deleted (the missile never entered Red radar, so it couldn't trip LoW). T20: SLBM W2 air burst at (4,5), 2 divisions, the shelled cannon and a radar deleted.
- T20: **Phantom leak.** At Brink, a phantom "ENEMY spire m179" was generated for me, and the harness printed the raw event `phantom {"t":"phantom","missile":"m179","vis":0}`. The phantom also "launched from (7,0)": that is a Red Raven cell, not a Spire or sub, and Red's real Spire at (10,0) showed reload 0. Three independent tells that it was fake.
- T11-T18: Red's Raven bluffs (launch, then recall just before SAM range) happened 3 times. They had zero effect on me.
