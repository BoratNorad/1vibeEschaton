# ESCHATON — The Bible

> An abstract strategy game of tactical and strategic nuclear war.
> Two players. One board. One shared Doomsday track. Nothing nuclear is instant.

Living document. Sections 0–9 are the **canon spine** (binding). Chapters 10+ are the **expanded codex**: future content, designed to the same rules. Research sources: `research/01–05`.

---

## 0. The One Thing (signature mechanic)

**FLIGHT TIME + STANDING ORDERS.**

1. **Every nuclear weapon is a token in flight.** A launch puts a missile token on the board. It flies along a **public lane** (one of the 8 queen directions from the launcher) toward a **hidden target square**, carrying a **hidden payload** (W1 / W2 / W3 / MIRV / **DECOY**). Both players watch it come. Only the launcher knows what it is and where it lands.
2. **A decoy costs the same escalation as a warhead.** Bluffing is always possible and never free (costly signalling).
3. **The defender answers every missile:** spend scarce interceptor charges (which may be wasted on a decoy), disperse/evacuate (losing tempo), retaliate, or absorb.
4. **Standing orders.** A silo can be given a secret *Launch-on-Warning* order: a pre-chosen target and payload. It fires automatically, mid-resolution, the moment an enemy strategic missile enters your radar coverage. A decoy can trip it, and so can a phantom radar contact (false alarm). If it fires, you paid the escalation and you crossed the line.
   - *Why:* Launch on Warning keeps your silos from being destroyed while still loaded ("use it or lose it"), but it hands your opponent the trigger. Leaving it off means riding out the strike.
5. **Everything feeds one shared track: DOOM (0–100).** At 100 the game ends in **ESCHATON** and **both players lose.** Every launch is a move in a game of Chicken played on a public clock.

The result: each launch is a small game of its own. It combines Chicken (the shared Doom track), Colonel Blotto (spreading interceptors across many incoming threats), Stratego-style inference (the public arsenal counts against the payloads already revealed), and use-it-or-lose-it pressure (Launch on Warning). That is a mixed-strategy problem with no single correct answer.

---

## 1. Design Pillars

1. **Nothing nuclear is instant** (except battlefield artillery and Crockett, which are short-ranged and cheap in Doom). Time is the tension.
2. **Ambiguity is the weapon.** Hidden payloads, hidden subs, hidden sapper charges, identical-looking artillery batteries, decoys, phantoms.
3. **Massing wins conventional fights; dispersal survives nuclear ones** (the Pentomic dilemma). Division combat rewards adjacency, and blast radius punishes it.
4. **The commons punishes both.** Doom, fallout, and Infamy are shared or public costs. The worst outcome is mutual.
5. **Every unit has exactly one signature ability that creates a decision.** No unit is a "+damage" stat stick.
6. **Research is asymmetric identity.** Mutually exclusive nodes and rule-changing nodes give each game's two players different toolkits.
7. **Learnable rules, huge state space.** Rules use a few verbs (move, attack, launch, fire, plant, intercept, build, research, standing order). The state space comes from simultaneous orders × hidden information × spatial geometry.

---

## 2. Board

- **13 columns × 15 rows** square grid. Coordinates `(x,y)`, origin top-left.
- **Sea:** columns 0 and 12 (all rows). Everything else is land.
- **Red (player 1)** home rows 0–6. **Blue (player 0)** home rows 8–14. Row 7 is the neutral **Front**.
- Cells carry overlays: `owner` (territory), `fallout` 0–3, `crater` (turns remaining; impassable), `salted` (fallout never decays).
- Distance = **Chebyshev** (king distance) unless stated. "Lane" = one of 8 queen rays.

### 2.1 Starting setup (Blue; Red is mirrored with y' = 14 − y)

| Piece | Cell(s) |
|---|---|
| Capital (pop 5) | (6,13) |
| City pop 3 | (3,12), (9,12) |
| City pop 2 | (2,10), (10,10) |
| Industry | (5,11), (7,11) |
| Lab | (6,11) |
| Reactor | (4,13) |
| Airbase | (8,13) |
| ABM Battery | (6,12) |
| Watchtower (radar) | (6,10) |
| Spire (silo ICBM) | (10,14) |
| Atomic Cannon (artillery) | (4,10) and (8,10) |
| Division ×5 | (2,9) (4,9) (6,9) (8,9) (10,9) |
| Recon | (6,8) |
| Leviathan (sub) | (0,11) |

Territory: rows 8–14 owned by Blue at start, rows 0–6 by Red, row 7 neutral.

**Starting resources (each):** IP 6, RP 10, Fissile 2, Resolve 30, Infamy 0, Arsenal `{W1:2, W2:1, W3:0, DECOY:1, MIRV:0}`.

---

## 3. Turn Structure (simultaneous)

Each turn:

1. **Income.** IP, RP and Fissile are produced by structures that are not destroyed, disabled, or in fallout. RP is added to the current research.
2. **Orders (secret, simultaneous).** Each player writes:
   - one **action per unit** (move / attack / launch / fire / plant / scoot / standing order / special);
   - **missile commands** (recall or retarget bombers);
   - **intercept assignments** (each ABM/SAM charge onto a visible enemy missile);
   - **builds** (units, structures, warheads);
   - a **research choice**.
3. **Resolution (fixed order):**
   1. **Missile commands:** recalls and retargets.
   2. **Launches:** tokens appear on their launchers. Doom is paid immediately and publicly. **Instant weapons** (Atomic Cannon, Crockett, Reaper) detonate now, hitting positions from the start of the turn.
   3. **Flight:** missiles advance one cell at a time, interleaved by step (every missile takes step 1, then step 2, and so on). At each step:
      - **Interception:** a missile assigned an interceptor and inside that site's radius rolls once to be intercepted. If hit, its payload is **revealed** to both players.
      - **Auto-engagement (v1.1):** ABM/SAM charges *not reserved by an assignment* automatically engage enemy missiles **launched this turn** that come within radius. Without this, a fresh close-range launch could never be intercepted. The trade-off is that charges you reserve for known threats aren't free for surprises.
      - **Launch on Warning:** if an enemy strategic missile (ICBM / SLBM / MIRV / bomber, or a phantom) is inside a player's radar coverage, all of that player's armed standing orders fire, launching new missiles that start flying in the next step.
   4. **Impacts:** missiles at their target detonate (decoys and phantoms fizzle and are revealed).
   5. **Ground phase:** division moves and attacks resolve simultaneously (see §6).
   6. **Charges:** sapper charge timers tick, and any at zero detonate.
   7. **Environment:** fallout drifts and decays, then the wind shifts. Doom cools if nobody launched this turn. Incidents roll. Victory is checked.

---

## 4. Resources and Shared Tracks

| Resource | Source | Spent on |
|---|---|---|
| **IP** (industry points) | Industry +3, City +1, Capital +2 | Units, structures, warhead assembly |
| **RP** (research points) | Lab +5, Capital +2 (start with 10 banked) | Research tree |
| **Fissile** | Reactor +1 | Warheads (yield ↔ material tradeoff) |
| **Resolve** (per player, starts 30) | Lost when your cities, capital and structures are hit | 0 means you **surrender** |
| **Infamy** (per player, public) | Crossing firebreaks, striking cities, salted or neutron use | Subtracted from your final score |
| **DOOM** (shared, 0–100) | Launches and city strikes | 100 means **ESCHATON**: both lose |

### 4.1 Warhead assembly (Arsenal, counts are PUBLIC)

| Payload | Cost | Yield | Requires |
|---|---|---|---|
| W1 (tactical) | 1 Fissile + 1 IP | 1 | — |
| W2 (fission) | 2 Fissile + 2 IP | 2 | — |
| W3 (thermonuclear) | 4 Fissile + 3 IP | 3 | research *Thermonuclear Staging* |
| MIRV | 3 Fissile + 4 IP | 3 × W1 | research *MIRV Bus* |
| DECOY | 2 IP | 0 | — |

Both players see each other's arsenal counts (unless *Madman Doctrine* is researched). **The public count includes committed but unrevealed payloads** (missiles in flight, loaded cannon shells, buried sapper charges). A launch never changes the public count; a payload leaves it only when revealed by impact, interception or fizzle. Otherwise every launch would leak its payload. Counting is part of the inference game: "Red shows 1 W2 and 2 DECOY, including whatever is in the air, so this missile is about 33% real."

### 4.2 Doom costs

- **Launch** (paid on launch, the same whether the payload is a warhead or a decoy):

| Launch type | Doom |
|---|---|
| Atomic Cannon (nuclear), Crockett, TEL | +3 |
| Reaper | +2 |
| Spire, Leviathan, Raven | +6 |
| Hydra/MIRV, Halo (FOBS) | +8 |
| Kraken | +10 |

- **Detonation:** W3 +2. Each city or capital damaged +4 (soot). Salted +3.
- **Cooling:** −3 at the end of any turn in which nobody launched a nuclear weapon.
- **Recalling a Raven** refunds 3 Doom.
- **Thresholds:**
  - **≥ 50 (The Brink):** each turn there is a 30% chance of a **phantom contact**, a fake enemy ICBM appearing on a random player's side. It looks exactly like a real one to that player and can trip their standing orders.
  - **≥ 75 (Midnight Hour):** both players lose 1 Resolve per turn (panic). The player with more Infamy loses 1 more (v1.1: the escalator pays).

### 4.3 Infamy

| Event | Infamy |
|---|---|
| First nuclear detonation of the game ("Taboo broken") | +4 to the user, **and the victim rallies: +5 Resolve, +4 IP** (v1.1) |
| Each city or capital damaged by your nuke | +2 |
| Reaper use | +1 |
| Salted detonation | +3 |
| Halo (FOBS) launch | +2 |
| Kraken | +3 |
| Launch-on-Warning fired by a decoy or phantom (you shot first at nothing) | +2 |

---

## 5. Nuclear Effects

- **Yield Y:** W1 = 1, W2 = 2, W3 = 3.
- **Radius** R = Y − 1 (W1 hits one cell, W2 radius 1, W3 radius 2, Chebyshev).
- **Damage** at distance d: `Y − d` for a ground burst, `Y + 1 − d` for an air burst. **Air and ground share the footprint R = Y − 1** (v1.1; v1.0's wider air burst turned one W2 into a 5×5 board wipe).
- **Burst modes** (chosen at launch, hidden):
  - **Ground:** damages hardened targets, leaves a crater (center cell impassable for 4 turns) and creates fallout.
  - **Air:** +1 damage, no fallout, **cannot damage hardened targets** (Spire, Hydra, Capital count as hardened).
  - **EMP** (research): no damage. Disables every enemy structure and unit within radius 3 for 1 turn (no income, no intercepts, no radar, no standing orders).
- **Hit points:**
  - Units have 1 HP except Spire / Hydra (2, hardened).
  - Structures: City HP = pop (each damage point = −1 pop, −2 Resolve), Capital 5 (hardened, −5 Resolve per damage), Industry/Lab/Reactor 2, ABM/SAM/Radar/Airbase 1.
  - A destroyed structure costs its owner −1 Resolve. A capital at 0 HP makes its owner **Headless** (see §7).
- **Fallout:**
  - **Placement:** a ground burst puts fallout Y on the center and Y − 1 on the next Y cells downwind.
  - **Movement:** fallout drifts 1 cell with the wind each turn, then decays by 1 every 2 turns (salted never decays).
  - **Effects:**
    - Units ending a turn in fallout ≥ 2 die.
    - Divisions in fallout 1 cannot attack.
    - Structures in fallout ≥ 1 produce nothing.
- **Wind:** one shared direction (8-way). The current wind and **next turn's wind** are both public. Aim upwind of the enemy so the plume drifts onto them.
- **Hidden payload reveal:** payloads stay hidden until impact or interception.

---

## 6. Ground War (the battlefield layer)

- **Movement:** a Division moves 1 cell (king move), cannot enter sea, craters, or an occupied cell.
- **Attack:** target an adjacent enemy unit.
  - **Attacker strength** = 1 + the number of *friendly divisions adjacent to the attacker*.
  - **Defender strength** = 1 + the number of *friendly divisions adjacent to the defender*, +1 if standing on its own structure.
  - Strictly greater wins: the defender is destroyed and the attacker advances into the cell. A tie means no effect.
  - Against a non-division unit, attacker strength ≥ 2 wins automatically.
- **Simultaneity:** attacks use positions at the start of the ground phase. Moves that collide on one empty cell all bounce.
- **Contact (v1.1):** you may order a move into a cell holding a *hidden* enemy unit (sub, scooted TEL). It is blocked at resolution and the hidden unit is **revealed**, so probing with cheap units is a real tactic.
- **Capture:** a division entering an enemy structure takes it (owner flips). Entering a cell flips territory ownership.
  - **Entering the enemy Capital wins the game.**
- This is where tactical nukes earn their keep. A massed line (each division strength 3–4) beats a thin line, but one W2 deletes all of it.

---

## 7. Victory

| Outcome | Condition |
|---|---|
| **Decapitation** | A division enters the enemy Capital, so you win. |
| **Collapse** | Enemy Resolve reaches 0, so they surrender and you win. *A Headless player cannot surrender*: their Resolve floors at 1 until they regain government. |
| **Armistice** | At the end of turn 30, score = Resolve + 2 × surviving population + owned cells ÷ 5 − Infamy. Higher score wins. |
| **ESCHATON** | Doom reaches 100: **both players lose.** The game shows the cratered board. |

**Headless:** your Capital is at 0 HP. For 3 turns you cannot issue launches (standing orders still fire, and *Dead Hand* fires all of them). After that, government reconstitutes at your largest city. The game theory: decapitating your enemy removes their ability to *stop*.

---

## 8. Canon Units (v1)

Every unit has one signature ability. A **(Nuke)** tag means it uses arsenal payloads or Doom.

| Unit | Cost | Built at | Move | Signature ability |
|---|---|---|---|---|
| **Division** | 3 IP | Industry/City/Capital (adjacent empty cell) | 1 | **Massed Assault:** strength = 1 + adjacent friendly divisions. The only unit that captures. |
| **Recon** | 2 IP | same | 2 | **Eyes:** reveals all hidden enemy units (subs, scooted TELs, sapper charges, nuclear-shell battery) within 2. |
| **Crockett** (recoilless atomic team) | 4 IP | same | 1 | **Pocket Nuke:** carries its own built-in W1 (no arsenal or fissile), range 2, instant. One shot, then it becomes inert. **At range 2 it rolls 1/3 to irradiate itself** (dies). +3 Doom. |
| **Atomic Cannon** (nuclear artillery) | 5 IP | same | 1 | **Shell Game:** fires conventionally every turn (range 3, kills 1-HP units 50% of the time, no Doom), *or* fires its one secret **nuclear shell** (W1 from the arsenal, instant, uninterceptable). Which of your cannons holds a shell is hidden until it fires or a Recon reveals it. Load a shell: special action (consumes a W1 from the arsenal). |
| **TEL** (road-mobile tactical missile) | 6 IP | same | 1 | **Shoot & Scoot:** launches a tactical missile (range 6, speed 3, lane-bound), *then may move 2 in the same turn* and becomes **hidden** until spotted. |
| **Sapper** (atomic demolition team) | 4 IP | same | 1 | **Buried Charge:** plants a hidden W1 (from the arsenal) on its own cell with a secret 1–3 turn timer. On detonation it is always a ground burst: crater + fallout. Terrain denial. The sapper may walk away. |
| **Reaper** (enhanced-radiation launcher) | 7 IP | same | 1 | **Neutron Kill:** instant, range 4. Kills every unit within radius 1, **leaves all structures intact** (ready to capture). +1 Infamy, +2 Doom, no fallout, no soot. *Requires Enhanced Radiation.* Uses W1. |
| **Genie Wing** (nuclear air-to-air) | 6 IP | Airbase | 3 (flies) | **Formation Killer:** sets a patrol cell. Any enemy bomber whose flight passes within 1 of the cell is destroyed, *all of them*, and the Genie is consumed. It cannot tell decoy bombers from real ones. |
| **Spire** (silo ICBM) | 10 IP | own land, home rows | 0 | **Hardened + Standing Orders:** 2 HP, hardened. Unlimited range on lanes, speed 5. The only unit that can hold a **Launch-on-Warning** order at start. After firing it reloads in 2 turns. |
| **Hydra** (MIRV silo) | 14 IP | own land, home rows | 0 | **Split:** its missile flies at speed 4. On its final step it splits into 3 W1 warheads that the launcher places *anywhere within 2 of the target, after interceptors have committed*. Requires MIRV Bus, uses the MIRV payload. Hardened, 2 HP. |
| **Leviathan** (ballistic-missile sub) | 12 IP | sea cell adjacent to own coast | 2 (sea) | **Silent Running:** always hidden from the enemy except the turn it fires (its position is revealed) or when a Recon or radar detects it. Lane launch, speed 6. *Survives decapitation* (secure second strike). |
| **Raven** (strategic bomber) | 8 IP | Airbase | — | **Recall:** flies toward any target (king-step path, speed 3, not lane-bound). Each turn it may be **recalled** (refund 3 Doom, payload back to the arsenal) or **retargeted**. It is the only nuclear weapon that can change its mind. It is shot down by SAM and Genie, not ABM. |
| **Kraken** (doomsday torpedo) | 10 IP | sea, own coast | 2 (sea) | **Coastal Apocalypse:** launched as a torpedo with speed 2 along the sea toward a coastal land cell. **Invisible in flight and immune to ABM.** Detonates as W3 salted (permanent fallout). +10 Doom, +3 Infamy. *Requires Doomsday Torpedo.* |

**Structures** (built on own empty land):

| Structure | Cost | HP | Function |
|---|---|---|---|
| Capital | — | 5 (hardened) | +2 IP +1 RP. Its loss makes you Headless. |
| City | — | pop | +1 IP. Population is score and Resolve. |
| Industry | 8 IP | 2 | +3 IP. Builds ground units next to it. |
| Lab | 8 IP | 2 | +3 RP. |
| Reactor | 10 IP | 2 | +1 Fissile. |
| Airbase | 8 IP | 1 | Builds Raven and Genie. Bombers launch from it. |
| **ABM Battery** | 8 IP | 1 | **2 charges**, radius 2, 70% intercept vs ICBM/SLBM/MIRV, reloads 1 charge every 2 turns. |
| **SAM Site** | 5 IP | 1 | 2 charges, radius 2, 70% vs Raven and TEL missiles. |
| **Watchtower** (radar) | 5 IP | 1 | Radar coverage radius 4. Launch-on-Warning triggers on contacts inside it. **Track:** enemy missiles inside coverage show a 3-cell *predicted impact zone* (target ±1 along the lane). Detects subs within 2. |

**Halo (FOBS)** is a launch mode of the Spire (research *Fractional Orbital*). The missile is invisible in flight, cannot be intercepted by assignment, and **does not trip Launch on Warning**. It costs +8 Doom and +2 Infamy.

---

## 9. Canon Research (v1, 41 nodes, 7 branches)

Research costs RP. You pursue one node at a time. Exclusive pairs are marked ⟂. All research is public, so your opponent can watch your doctrine form (the security dilemma).

**Fissile (F)**
- **F1 Breeder Reactors (40):** Reactors +1 Fissile.
- **F2 Gas Centrifuges (60, F1):** W2 costs 1 Fissile less.
- **F3 Tritium Boosting (60, F1):** your W1 detonate at radius 1 (damage 1 on the ring).
- **F4 Thermonuclear Staging (100, F2):** unlocks W3 assembly.
- **F5a Salted Casings (80, F4) ⟂ F5b:** you may choose *salted* on ground bursts (permanent fallout, +3 Infamy, +3 Doom).
- **F5b Clean Design (80, F4) ⟂ F5a:** your fallout is placed at −1 level, and your strikes on non-city targets never earn Infamy.

**Warhead Design (W)**
- **W1 Miniaturization (50):** Crockett range 3 (self-irradiation now only at range 3), and Atomic Cannon may load W2 shells.
- **W2 Dial-a-Yield (60):** at launch you may detonate any warhead at a lower yield, and the difference in Fissile is refunded.
- **W3 Enhanced Radiation (70):** unlocks the Reaper.
- **W4 EMP Optimization (80, W1):** unlocks the EMP burst mode (W2+).
- **W5 MIRV Bus (120, W1 + F2):** unlocks the MIRV payload and the Hydra.
- **W6 Penetration Aids (70):** each of your strategic missiles ignores the first successful interception against it.

**Delivery (D)**
- **D1 Solid Fuel (50):** Spire/Hydra/Leviathan missiles +2 speed, and Spire reload becomes 1 turn.
- **D2 Extended-Range TEL (40):** TEL range 9, speed 4.
- **D3 Quiet Hulls (70):** Leviathan is detected only by adjacent units/radar.
- **D4 Fractional Orbital (110, D1):** unlocks the Halo launch mode.
- **D5 Stand-off Cruise (60):** Raven releases its payload 3 cells from the target. The final leg cannot be engaged by SAM or Genie.
- **D6 Doomsday Torpedo (130, D3):** unlocks the Kraken.

**Defense & Detection (A)**
- **A1 Phased Array (50):** Watchtower radius +2.
- **A2 Hit-to-Kill (60):** intercept chance 85%.
- **A3 Layered Defense (80, A2):** ABM/SAM hold 3 charges and reload 1 every turn.
- **A4 ASW Network (60):** Recon, Watchtower and Leviathan detect subs (and Kraken) within 3.
- **A5 Decoy Discrimination (90, A1):** enemy missiles inside your radar coverage are revealed as *DECOY* or *REAL* (not yield) when 1 step from impact.
- **A6 Strategic Defense Initiative (160, A3):** each turn, one enemy ballistic missile is auto-intercepted (85%) on its launch step, anywhere. *When you begin this research, your opponent is notified and gains +1 RP per turn until it completes* (window of vulnerability).

**Industry & Economy (I)**
- **I1 Automation (40):** Industry +1 IP.
- **I2 Dispersed Industry (60):** Industry and Labs +1 HP.
- **I3 War Economy (60):** +3 IP per turn while Doom ≥ 50, but −1 Resolve per turn while Doom ≥ 50.
- **I4 Research Universities (50):** Labs +2 RP.
- **I5 Hardened Bunkers (80, I2):** Labs, Reactors and Industry become hardened (immune to air bursts).

**Civil Defense (C)**
- **C1 Fallout Shelters (50):** cities take −1 damage from every detonation (min 0), and fallout no longer stops city income.
- **C2a Evacuation Plans (60) ⟂ C2b:** the unit-less action *Evacuate* (one city per turn) halves its damage this turn, rounded down, but the city produces nothing for 2 turns.
- **C2b Swiss Model (60) ⟂ C2a:** all cities are hardened against air bursts.
- **C3 Propaganda Ministry (50):** +1 Resolve per turn while Doom < 50.
- **C4 Continuity of Government (90, C1):** you never become Headless. If the capital falls, government moves instantly to your largest city.

**Command & Doctrine (K)**
- **K1 Permissive Action Links (40):** your standing orders ignore phantom contacts.
- **K2 Flexible Response (60):** your tactical launches (Cannon, Crockett, TEL, Reaper, Sapper) cost −1 Doom.
- **K3 Dead Hand (100, K1):** if you become Headless, *every* Spire, Hydra and Leviathan you own fires immediately at the enemy's highest-pop cities (or at its standing-order targets).
- **K4 Madman Doctrine (80):** your arsenal counts become hidden from the opponent.
- **K5 Brinkmanship (70):** special action once per turn, *Raise the Stakes*: +5 Doom, opponent −2 Resolve.
- **K6 Hotline (50):** if neither player launches this turn, Doom cools −8 instead of −3 and both players gain +1 Resolve.
- **K7 Second-Strike Doctrine (70):** Leviathan and Spire may hold standing orders with the *Ride Out* trigger: they fire only after one of your structures is destroyed, **or one of your units is killed**, by an enemy nuke (v1.1). Decoys and phantoms can never trip it.

---

## 9.5 Balance Log

**v1.1** (post-integration, AI-vs-AI playtests, 50 games per run, 3 doctrines × 9 pairings)

| Change | Why |
|---|---|
| Public arsenal includes committed payloads | v1.0 leaked every payload at launch, which broke the core mechanic |
| Air-burst footprint = ground (R = Y − 1), +1 damage | A W2 air burst killed 7 of 11 units on turn 1 |
| Taboo: +4 Infamy, and the victim gets +5 Resolve and +4 IP | Hawk won 80% because first use was free tempo |
| Midnight: the higher-Infamy player loses 1 extra Resolve | The escalator should pay for the panic |
| Ride Out also triggers on units lost to nukes | Dove deterrence couldn't answer tactical first use |
| Unreserved charges auto-engage fresh launches | Sea-edge subs struck capitals with zero chance of interception |
| Lab 5 RP, Capital 2 RP, start with 10 RP | At 4 RP/turn a player finished only 2–5 nodes per game |
| Moving into hidden units is legal and reveals them | Validation leaked hidden positions |

| Measure | v1.0 | v1.1 |
|---|---|---|
| Hawk win rate | 80% | 57–71% |
| Dove win rate | 20% | 44–47% |
| Collapse share of endings | 80% | 50% |
| Average game length | 17 turns | 24 turns |
| Eschaton | rare | about 1 in 50 games |

**Watch:** Hawk still leads. The next lever is the Doom cost of strategic weapons fired at battlefield targets (Landing Class, Ch. 10 §10.1).
