# ESCHATON — Design Bible v1.1

*A design bible for an abstract strategy game about tactical and strategic nuclear war. Compiled from about 145 Wikipedia articles read by a research swarm, then designed, built and playtested by a build swarm.*

## The one fun thing: Flight Time + Standing Orders

> **Every nuke is a face-down token flying down a public lane.** You can see the line it travels. You can't see the target, and you can't see whether it is a W3 or a **decoy**. A decoy costs the same escalation as a warhead.
>
> When a token is coming, you choose:
> - **Spend** a scarce interceptor charge, which might be wasted on a decoy.
> - **Disperse** your units, which costs tempo.
> - **Absorb** the hit.
> - **Trust your standing orders.** A Launch-on-Warning order fires your silos automatically the moment an enemy strategic missile enters your radar. A decoy can set it off, and so can a phantom radar contact at the Brink. Then *you* shot first, at nothing, on a shared Doom clock where 100 means **everyone loses**.

The hook works because one physical system combines five classic game-theory structures:

- **Chicken:** the shared Doom track.
- **Colonel Blotto:** spreading interceptors across incoming threats.
- **Stratego inference:** the public arsenal counts include payloads in flight, so you count the cards.
- **Costly signalling:** a decoy costs the same Doom as a real warhead.
- **Commitment devices:** standing orders that can be turned against you.

No move is provably right, which is the point.

**If only one idea moves into the main Eschaton game, it should be this one: a decoy that baits the opponent's automatic retaliation into firing first.**

## How to read this document

| Part | Status | Contents |
|---|---|---|
| §0–9 The Spine | **Canon** (implemented in `game/`) | Signature mechanic, board, turn order, resources, Doom/Infamy/Resolve, effects, ground war, victory, 13 units, 9 structures, 41 research nodes, balance log |
| Ch. 10 Unit Codex | Expansion | 59 more units, the Landing Class rule, standing-order grammar, counter web, the top 10 for v2 |
| Ch. 11 Research Tree | Expansion | 115 nodes in 8 branches (adds Intelligence & Deception), 13 doctrinal forks, 9 capstone victory routes, testing/fizzle/treaty mechanics, archetype paths |
| Ch. 12 World Systems | Expansion | Doctrine cards, firebreak ladder, 40-card Incident deck, Letters of Last Resort, diplomacy/treaties, DEFCON, secret war aims, maps, 3–4 player play, Soot/famine, modes, puzzles |
| Ch. 13 Strategy & Theory | Analysis | State-space estimates (about 10^150–10^234), openings, decoy and interceptor math, Launch-on-Warning baiting, balance watch-list, playtest metrics, 25 open questions |
| `research/01–05` | Source notes | Tactical systems, strategic forces, doctrine, effects and R&D, game theory |

Interface contract for code: `game/CONTRACT.md`.

---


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


# Chapter 10 — Expanded Unit Codex

> Every piece is a question you ask your opponent.

**Status:** Expanded codex. This chapter is not canon. It is designed against the spine (§0–§9), and where it contradicts the spine, the spine wins. Rules text is written so it can be dropped into the resolution order of §3.3 without new verbs. The only additions are the **Landing Class** rule (§10.1), a **standing-order grammar** (§10.2), and a handful of new research nodes (§10.13).

**Sources:** `research/01_tactical_systems.md`, `research/02_strategic_forces.md`, and general Cold War history: Pershing II, SS-20 Pioneer, Hound Dog, Skybolt, Snark, Thor, Jupiter, Peacekeeper Rail Garrison, Dense Pack, Sprint, Spartan, Safeguard, A-135, Nike Hercules, SOSUS, ASROC, Mk 45 ASTOR, Typhoon, Tu-160, B-2, Perimeter, DSP/Oko, Excalibur, Project Thor, Plowshare, Burevestnik, DF-26, Iskander, Hades/Pluton, Blue Peacock.

**Contents**
- 10.0 How to read an entry
- 10.1 New core rule: Landing Class (where it lands decides what it is)
- 10.2 Standing-order grammar
- 10.3 Design intent of the canon units and structures
- 10.4 Battlefield and conventional (6)
- 10.5 Tactical nuclear (7)
- 10.6 Theater and intermediate (7)
- 10.7 Strategic delivery (7)
- 10.8 Defense and interception (6)
- 10.9 Sensors and C3 (8)
- 10.10 Naval and ASW (6)
- 10.11 Exotic and doomsday (6)
- 10.12 Civil and economic structures (6)
- 10.13 Unit tiers and unlocks
- 10.14 The counter web
- 10.15 Top 10 for v2

**Total: 59 new units and structures**, plus design-intent notes for all 13 canon units and 9 canon structures.

---

## 10.0 How to read an entry

Each entry has a stat line:

| Field | Meaning |
|---|---|
| **Cost** | IP unless stated otherwise. Fissile is listed separately. |
| **Built at** | Where it appears. "Ground" means an empty cell adjacent to your Industry, City or Capital (as for the canon Division). |
| **Move** | Cells per turn (king steps). "—" means immobile. "Sea" means sea cells only. "Fly" means it ignores terrain. |
| **HP / Hard** | Hit points, and whether it is hardened (immune to air bursts, per §5). |
| **Range** | Maximum target distance (Chebyshev). "Lane ∞" means unlimited range along a queen lane. |
| **Speed** | Cells per flight step for a missile it launches. "Instant" means it detonates in the Launches step. |
| **Doom** | Doom paid on launch (§4.2). Any Landing Class surcharge (§10.1) is extra. |
| **Infamy** | Infamy earned per use, on top of the §4.3 events. |
| **Class** | Nominal class: **B** (battlefield), **T** (theater) or **S** (strategic). See §10.1. |
| **Req.** | Research required. See §10.13. "(new)" marks a node this chapter proposes. |

Every unit has **exactly one** signature ability. Properties shared by a whole family, such as *Submerged* for all submarines (hidden as a Leviathan is) or *Bomber* for aircraft (engaged by SAM and Genie), are keywords, not signatures.

---

## 10.1 New core rule: LANDING CLASS

### The research finding
"Tactical" is not a property of the weapon. A 500 km missile is tactical to Russia and strategic to Pakistan. The same W1 fired at a tank column on the Front and at a capital's suburbs is two different events politically. So the escalation cost should follow **where the weapon lands, measured from the victim's side**, and not the launcher's label.

### Zones (measured from the owner of the impact cell)

| Zone | Blue-owned cells | Red-owned cells | Tier |
|---|---|---|---|
| **Battlefield** | rows 7–9, any neutral cell, and **any cell owned by the launcher** (fighting on your own soil) | rows 5–7 | 0 |
| **Theater** | rows 10–11 | rows 3–4 | 1 |
| **Heartland** | rows 12–14, **plus any cell within 1 of a City or Capital** (any row) | rows 0–2, plus any cell within 1 of a City or Capital | 2 |

Zones are computed from the **current** owner of the cell, so captured territory carries its zone with it. A city that ends up near the Front still projects a Heartland ring around itself, which means urban fighting is strategic by definition.

### Rule 10.1a — Reclassification surcharge (at impact)
Every nuclear weapon has a **nominal class** (B = tier 0, T = 1, S = 2). When a **real payload** detonates, compare the zone tier of the impact cell with the weapon's nominal tier:
- **Zone tier higher than nominal tier:** pay **+3 Doom per tier of difference**, and the launcher gains **+1 Infamy** ("you used a battlefield weapon as a strategic one").
- **Zone tier equal or lower:** no surcharge and no refund. Strategic weapons used on the Front are wasteful, not cheap.

Decoys and intercepted payloads never detonate, so they never pay the surcharge. The *launch* cost is what keeps bluffing honest, as §0.2 requires.

### Rule 10.1b — Heartland-bound contacts trip Launch on Warning
A non-strategic missile (class B or T) inside a player's radar coverage normally does **not** trip Launch on Warning. **Exception:** if that player's Watchtower Track shows a predicted impact zone that includes **any of that player's Heartland cells**, the missile counts as a **strategic contact** for that player's standing orders.

*Consequence:* a TEL shot at a city looks exactly like the start of a strategic war to the defender's radar. Tactical weapons pointed at the rear are **automatically escalatory**, without any designer fiat. Pointed at the Front, they are "safe". This is the firebreak, drawn on the map.

### Rule 10.1c — Firebreak Infamy (extends §4.3)
- The first **Theater-zone** nuclear detonation of the game: +1 Infamy to its user.
- The first **Heartland-zone** nuclear detonation of the game: +2 Infamy to its user.

These stack with "Taboo broken" (+3). That gives three public, one-time thresholds: the first use, the first deep strike, and the first strike on the homeland.

### Canon unit classes
- **B:** Atomic Cannon, Crockett, Sapper, TEL, Reaper.
- **T:** none in v1. TEL becomes T with D2 Extended-Range TEL.
- **S:** Spire, Hydra, Leviathan, Raven, Halo, Kraken.

*Worked example.* Blue's TEL at (6,9) fires a W1 at Red's Industry (5,3). That cell is Red rows 3–4, so Theater (tier 1). The TEL is nominal B (tier 0). Launch costs +3 Doom. Impact costs +3 Doom more and +1 Infamy, plus the one-time +1 for the first Theater-zone detonation. If the target had been Red's city at (3,2), the cell would be Heartland, and the missile would also have tripped Red's Spire on Launch on Warning the moment Red's Watchtower Tracked it.

---

## 10.2 Standing-order grammar

The spine has one standing order: Launch on Warning (with K7's Ride Out variant). The codex generalises it so that every unit with a standing order writes the same three parts in secret:

> **TRIGGER → RESPONSE → TARGET**

- **Trigger** is one of: *Warning* (a strategic contact enters your radar coverage, as in §3.3 step 3), *Confirmed* (the same contact is in coverage on two consecutive steps; needs a Keyhouse), *Ride Out* (one of your structures is destroyed by a nuke; needs K7), *Proximity* (an enemy unit ends a move within N), *Muzzle Flash* (an enemy instant weapon or missile launches within N), or *Command Rocket* (needs a Herald).
- **Response** is whatever the unit's signature allows: launch, flush, fire conventionally, or detonate.
- **Target** is a cell, plus a payload where one is used.

A standing order stays in force until it fires or its owner cancels it during orders. Standing orders that fire **mid-resolution** do so in the step they are tripped, and any missiles they launch start flying in the next step (§3.3). An EMP-disabled unit's standing orders do not fire (§5).

---

## 10.3 Design intent of the canon units and structures

Each note gives the decision the piece forces and what answers it. This is the baseline the codex is built against.

### Units

| Unit | Class | Creates the decision | Countered by |
|---|---|---|---|
| **Division** | — | *Mass or disperse?* Adjacency wins fights, and adjacency also feeds blast radius. It is the only unit that captures, so every plan ends with one. | Atomic Cannon shells, Reaper, W2 air bursts on clumps; a bigger mass. |
| **Recon** | — | *Where do I look?* It is the only mobile reveal, and it is fragile (1 HP), so you have to choose which secret to break this turn: the hidden shell, the scooted TEL, or the sub. | Conventional cannon fire, being out-paced, decoys (Potemkin dummies waste its time). |
| **Crockett** | B | *Is it worth giving a sergeant the trigger?* Cheap, instant and Doom-light, but one shot and self-irradiating at range. It keeps the Front permanently nuclear. | Recon followed by conventional fire; Quincunx dispersal; Longbow counter-battery. |
| **Atomic Cannon** | B | *Which gun is loaded?* The shell game makes every artillery piece a possible nuke, so your opponent has to mass less on every axis, not just one. | Recon (reveals shells), Longbow, the Reaper's radius, dispersal. |
| **TEL** | B | *Strike now and vanish, or hold?* Shoot & Scoot gives tactical reach with survivability. Under the Landing Class rule its range is long enough to reach Theater cells, and that is where it gets dangerous. | SAM sites, Hedgehog boost-phase fire, Recon sweeps, Longbow (only if it fails to scoot). |
| **Sapper** | B | *Where will the enemy want to be in 1–3 turns?* Terrain denial by prediction. A hidden timer makes the board itself a threat. | Recon, the Spade (fills its crater after the fact), not walking into the cell. |
| **Reaper** | B | *Kill the army, keep the city?* It spares structures for capture, at an Infamy price. It is the conventional-victory nuke. | Dispersal (radius 1), Levies (which re-spawn), Broadcast House (Infamy feeds enemy Resolve). |
| **Genie Wing** | — | *Where will the bombers fly?* A patrol cell is a guess about the enemy's route. It kills everything that comes near, real or decoy. | Spreading bombers apart (Wraith twins), Stand-off Cruise (D5), missiles instead of bombers. |
| **Spire** | S | *Leave it on hair trigger or ride out?* Launch on Warning protects it and hands the trigger to the enemy (decoys and phantoms). It is the anchor of the Doom game. | Hydra counterforce (2 HP, hardened), Halo (no warning), Gaslight phantoms, Lancet/Narwhal speed. |
| **Hydra** | S | *Commit interceptors before the split?* Placement after commitment defeats point defense. It is the first-strike machine, and its existence pressures the enemy to strike it first. | Dense Pack (fratricide), SDI (boost kill before the split), Excalibur. |
| **Leviathan** | S | *Hunt or hide?* The secure second strike. It survives decapitation, so it makes a first strike irrational. | Orca trail, Thresher depth bombs, Listening Line, ASW research. |
| **Raven** | S | *Signal or strike?* It is the only weapon you can call back, which makes it the bluff and the escalation probe. Launching on warning is safe with it. | SAM, Genie, Hercules; slowness (the target disperses). |
| **Kraken** | S | *Accept the coastal sword of Damocles?* It ignores ABM entirely and punishes turtling behind missile defense, at huge Doom and Infamy. | ASW detection (A4), Thresher, Orca; keeping key assets inland. |

### Structures

| Structure | Creates the decision | Countered by |
|---|---|---|
| **Capital** | The decapitation target. Hitting it removes the enemy's ability to *stop*. | ABM coverage, C4 Continuity, Mirror, Citadel Ring. |
| **City** | Countervalue. Score, Resolve and soot (Doom) live here. Hitting cities wins Collapse races but feeds Doom and Infamy. | Shelters (C1), Deep Shelter, Reconstruction Corps. |
| **Industry** | Tempo. Lose it and you can't replace what you fire. | Dispersed Industry (I2), Hardened Bunkers (I5). |
| **Lab** | Doctrine speed. It is a public clock on the enemy's next toy. | The same hardening as Industry. |
| **Reactor** | Fissile, which is the true ceiling on how many real warheads (versus decoys) you can have. | Bunkers; the Yellowcake Pit as a backup. |
| **Airbase** | The bomber leg. Its single HP makes it the first-strike magnet. | Albatross airborne alert, Flattop, dispersal. |
| **ABM Battery** | Blotto. Two charges across many tracks. Decoys drain it. | Decoys, Mirage, Hydra, Halo, Skipper, Kraken. |
| **SAM Site** | Slow-threat insurance against bombers and TELs. | Missiles, Stand-off Cruise, Gryphon terrain-hugging. |
| **Watchtower** | It creates the warning window, and with it the hair trigger. Your radar is also your opponent's trigger on you. | EMP, Spartan blackout, Gaslight, Gryphon, Narwhal, Halo. |

---

## 10.4 Battlefield and conventional

### 10.4.1 QUINCUNX — Pentomic Battle Group
*Inspiration:* US Army Pentomic division (1957–63): five self-contained battle groups spread out so that one tactical nuke could not delete a spearhead.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 4 | Ground | 1 | 1 | no | adj. | — | 0 | 0 | — | K8 Pentomic Doctrine (new) |

**Signature — Dispersed Formation.** A Quincunx is a Division for capture and for other units' Massed Assault counts. Its **own** attack and defense strength is `1 + the number of friendly Divisions or Quincunxes at exactly distance 2 on one of its 8 lanes` (that is, (±2,0), (0,±2) or (±2,±2)). Friendly units at distance 1 add **nothing** to a Quincunx's strength. A Quincunx standing on its own structure gets the usual +1.

**Creates the decision:** fight in a checkerboard. A spaced line of Quincunxes can match a massed line's strength while a W1 deletes one piece, not three. But the gaps are holes that enemy divisions can walk into, and a W2 air burst (radius 2) still covers a whole 5×5 checkerboard.

**Countered by:** massed regular Divisions (they still out-strength a thin line locally, and can push into the gaps); air-burst W2+; the Big Annie precursor wave, which knocks pieces out of their distance-2 support spacing.

---

### 10.4.2 SPADE — Combat Engineers
*Inspiration:* Engineer battalions and Soviet IMR obstacle-clearing vehicles; the doctrine of breaching ADM craters.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 3 | Ground | 1 | 1 | no | — | — | 0 | 0 | — | I6 Combat Engineering (new) |

**Signature — Craterwork.** A Spade may enter crater cells (normally impassable). At the end of the Ground phase, if a Spade occupies a crater cell, that crater is **removed**, and the Spade does not die from fallout in that cell this turn. (It still dies at the end of any later turn spent in fallout ≥2.)

**Creates the decision:** nuclear terrain denial is no longer permanent, but undoing it takes a turn and puts your engineer exactly where the enemy just nuked. Do you reopen the lane now (and invite a second shot), or route around it?

**Countered by:** a second Sapper or Tripwire charge on the same chokepoint; Atomic Cannon conventional fire (1 HP, sitting still); the fallout clock (a Spade can't stay two turns).

---

### 10.4.3 LANCER — Armored Cavalry / Operational Maneuver Group
*Inspiration:* 11th Armored Cavalry Regiment in the Fulda Gap; the Soviet OMG doctrine of exploiting nuclear breaches with NBC-sealed armor.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 5 | Ground | 1 (3*) | 1 | no | adj. | — | 0 | 0 | — | K9 Operational Maneuver (new) |

**Signature — Exploitation.** In any turn in which a nuclear detonation occurred within 3 of the Lancer during that turn's Impacts step (or Launches step, for instant weapons), the Lancer may move up to **3** cells in the Ground phase. It may enter and pass through cells with fallout 1 (not ≥2) without penalty, and it may make one attack **after** moving. That attack resolves in a separate *Exploitation step* after all other Ground-phase attacks, using strengths at that moment. A Lancer counts as a Division for capture but gives no Massed Assault support.

**Creates the decision:** your nukes become tempo. A W1 that opens a hole is followed the same turn by a Lancer driving through it to a structure or the Capital. The enemy has to ask whether a nuke near the front is the prelude to a breakthrough. Using it means detonating near your own forces.

**Countered by:** Tripwire charges behind the line; Levies spawning around struck cities; Quincunx depth (no single hole); the wind, since fallout ≥2 blocks the hole.

---

### 10.4.4 LONGBOW — Counter-Battery Rocket Battery
*Inspiration:* M270 MLRS paired with AN/TPQ-37 Firefinder counter-battery radar, which locates a firing gun from its shell and answers in seconds.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 5 | Ground | 1 | 1 | no | 5 | conv. | 0 | 0 | — | A7 Counter-Battery Radar (new) |

**Signature — Counter-Battery Order (standing order, trigger *Muzzle Flash*).** Instead of acting, a Longbow may hold a COUNTER-BATTERY order. When any enemy **instant** weapon (Atomic Cannon conventional or nuclear, Crockett, Reaper, Blunderbuss, Lockbox, Big Annie, Hercules ground mode) or any TEL-class launcher (TEL, Lancet, Mirage, Janus, Ultimatum, Hearthguard) fires from a cell within 5 of the Longbow, the Longbow fires a conventional strike at that **launch cell** at the start of the Ground phase. It destroys any 1-HP unit there on 4 in 6. Firing reveals the Longbow and ends the order. Units that moved away from the launch cell before the Ground phase (Shoot & Scoot TELs) are not hit. Without an order, a Longbow may fire conventionally like an Atomic Cannon (range 5, 50% kill, no Doom).

**Creates the decision:** the enemy's shell game now has a price. Firing a hidden-shell cannon within 5 of a possible Longbow probably costs the cannon. The Longbow's owner, though, has to choose between parking it on a standing order (passive) and actively shelling.

**Countered by:** TEL Shoot & Scoot (fire and leave); Recon spotting it, then Crockett or Cannon fire first; Dragonfly drops behind it; firing from beyond 5 (Lancet, Spire).

---

### 10.4.5 LEVY — Home Guard
*Inspiration:* Volkssturm, Swiss militia, the British Home Guard, and Soviet civil defense: populations that turn into defenders when their towns burn.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| free (spawned) | see ability | 1 | 1 | no | — | — | 0 | 0 | — | C5 Civil Militia (new) |

**Signature — Rally to the Ruins.** Whenever one of your Cities or your Capital takes damage, place one Levy on an empty, fallout-free land cell adjacent to it (owner's choice, if one exists). A Levy cannot attack or capture, and it does not raise its own strength. It does count as a friendly Division when computing the **defender strength** of adjacent friendly Divisions. Maximum 6 Levies on the board per player.

**Creates the decision:** countervalue strikes now arm the defense. Bombing a city before a ground assault on the Capital makes the assault harder. The attacker has to sequence: take the city by land first, or nuke it and fight the militia.

**Countered by:** the Reaper (kills units and spares the city, and it doesn't damage the city, so no new Levies spawn); Lancer exploitation; fallout plumes (Levies die in fallout ≥2 like anyone else).

---

### 10.4.6 DRAGONFLY — Air Assault Helicopter
*Inspiration:* MGR-3 Little John (a helicopter-liftable nuclear rocket built for airborne assault); UH-1 and Mi-8 air mobility.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 4 | Airbase | 3 (fly) | 1 | no | — | — | 0 | 0 | — | D8 Air Mobility (new) |

**Signature — Lift.** A Dragonfly that begins its turn adjacent to one friendly ground unit (Division, Quincunx, Recon, Crockett, Sapper, Nightjar, Spade, Blunderbuss or Lantern) may carry it. The Dragonfly flies up to 3 cells, ignoring sea, craters, fallout and units, and sets the passenger down on an empty cell adjacent to its final cell. The passenger cannot act until next turn. While flying, a Dragonfly is a Bomber-keyword target: SAM sites (and Hercules) within their radius may assign a charge to it (70%). If it is hit, the passenger is lost too.

**Creates the decision:** threat projection over craters and behind lines. A dropped Crockett or Sapper appears where the enemy thought it was safe. But it is visible in flight and arrives a turn before it can act, which gives the enemy one turn to answer.

**Countered by:** SAM and Hercules coverage of the rear; Recon and conventional fire on the landing zone; Tripwire charges.

---

## 10.5 Tactical nuclear (class B)

### 10.5.1 BLUNDERBUSS — Unguided Nuclear Rocket
*Inspiration:* MGR-1 Honest John: unguided, spin-stabilized, so inaccurate that only a nuclear warhead made it "accurate enough".

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 4 | Ground | 1 | 1 | no | 5 | instant | +3 | 0 | B | — |

Uses W1 or W2 from the arsenal.

**Signature — Scatter & Dial.** Fires instantly at a cell within 5. Roll a d6 for scatter. On 1–2 it lands on target. On 3–6 it drifts 1 cell in a random 8-way direction; at range 4–5 a roll of 5–6 drifts 2 cells instead. **After** the landing cell is revealed and before damage, the owner chooses one of: detonate at full yield; **dial down** a W2 to W1 (refund 1 Fissile); or **dud** it (no detonation; the payload returns to the arsenal; launch Doom stays paid).

**Creates the decision:** cheap reach with yield as damage control. Big yield covers a miss but risks fratricide, a Heartland ring (§10.1) and soot. Dudding a bad roll keeps your W2 but burns the Doom anyway.

**Countered by:** Longbow counter-battery; Recon plus conventional fire; Quincunx spacing (scatter makes the 1-cell W1 unreliable); a Lantern helps the *owner* (it cancels scatter).

---

### 10.5.2 LOCKBOX — Custody-Locked Heavy Howitzer
*Inspiration:* W33 8-inch shell, which had a combination-lock cover that had to be opened before it could be loaded.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | Ground | 1 | 1 | no | 3 | instant | +3 | 0 | B | W1 Miniaturization |

**Signature — Combination Lock.** A Lockbox fires conventionally like an Atomic Cannon. As a special action it may **Unlock**: it consumes a W2 from the arsenal (the public counts drop) and a face-up *Unlocked* marker is placed on it. On any later turn, an Unlocked Lockbox may fire that W2 instantly (uninterceptable, range 3). As a special action an Unlocked Lockbox may instead **Relock**: the W2 returns to the arsenal, Doom −2 and +2 Resolve to its owner. Relocking is possible once per Lockbox per game.

**Creates the decision:** the open threat. The Cannon hides its shell; the Lockbox announces its shell a turn early. Unlocking is deterrence ("cross this line and it fires"), and the enemy gets a turn to pre-empt, disperse or back off. Relocking turns a stand-down into a resource.

**Countered by:** pre-emptive strike on the visible 1-HP gun; the Reaper; Longbow; dispersal inside its range-3 footprint.

---

### 10.5.3 BIG ANNIE — Atomic Super-Gun
*Inspiration:* M65 "Atomic Annie", the 280 mm gun that fired the Grable shot (1953), which revealed the *precursor* shock that wrecked vehicles outside the fireball.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 9 | Ground | 1 limbered / 0 emplaced | 1 | no | 6 | instant | +3 | 0 | B | W1 Miniaturization |

Emplacing or limbering takes the unit's action. It fires only when emplaced. Uses W1 or W2.

**Signature — Precursor Wave.** Annie fires only **air bursts**. After damage is applied, every surviving unit at exactly distance R+2 from ground zero (one ring beyond the air-burst radius) is **pushed 1 cell directly away** from ground zero (diagonally if it lies on a diagonal). If that cell is sea, crater, occupied or a structure, the unit is **Disordered** instead: it cannot move or attack this turn.

**Creates the decision:** reshape the front instead of deleting it. Push enemy divisions out of mutual adjacency (breaking Massed Assault) or into a fallout plume, with no fallout of your own. It is a huge, slow, obvious target that must be protected.

**Countered by:** anything that can hit a 1-HP immobile gun (Lancet, TEL, Crockett at range); Recon followed by fire; scattering units so the push accomplishes nothing.

---

### 10.5.4 NIGHTJAR — Green Light Team
*Inspiration:* B54 SADM "Green Light" teams: special forces who parachuted or swam a backpack nuke behind enemy lines and had to guard it until the timer ran out.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 5 | Ground | 1 | 1 | no | 6 (insert) | — | +3 on detonation | 0 | B | I6 Combat Engineering (new) |

**Signature — Deep Insertion.** As its action, a Nightjar not adjacent to any enemy unit may **Insert**. It moves to any empty land cell in enemy territory within 6 that is not adjacent to an enemy unit or Watchtower, and immediately plants a hidden W1 charge (from the arsenal) on that cell with a secret timer of 1 or 2 turns. After insertion the Nightjar is **hidden** (as a scooted TEL) and must remain on the charge's cell. It is killed by the blast. If the Nightjar is destroyed or moves before detonation, the charge is **disarmed**, and the player who disarmed it adds that W1 to **their own** arsenal. Detonation is a ground burst, and the Landing Class surcharge applies (most targets will be Theater or Heartland).

**Creates the decision:** a deep strike that ignores ABM, radar and lanes. You pay in Landing Class Doom, and you risk handing the enemy a free warhead. The defender has 1–2 turns to find a hidden team somewhere behind their lines.

**Countered by:** Recon sweeps; Watchtower-adjacent placement of key structures (no-insert zones); Levies and Divisions in the rear; Treaty Hall reveals.

---

### 10.5.5 WARDEN — Tripwire Mine Team
*Inspiration:* W45 MADM, emplaced to channel armor into kill zones; and Britain's Blue Peacock nuclear mine, which reportedly needed live chickens to keep its electronics warm.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 4 | Ground | 1 | 1 | no | own cell | — | +3 on detonation | 0 | B | I6 Combat Engineering (new) |

**Signature — Tripwire Order (standing order, trigger *Proximity 1*).** As its action, a Warden plants a hidden W1 charge (from the arsenal) on its own cell **with no timer**. The charge detonates as a ground burst during the Ground phase, **after all moves and before any attacks**, the first time an enemy Division, Quincunx, Lancer or Levy **ends a move** within 1 of it. Eight turns after planting, a Tripwire charge that has not fired goes inert and is lost ("the hens died"). The Warden may walk away after planting.

**Creates the decision:** the Sapper is offense by prediction; the Warden is defense by deterrence. Its W1 only goes off if the enemy advances, and it expires if they never come. The attacker must probe with Recon, pay for Spades, or accept that each step forward might be nuked, but the warhead is locked up for eight turns either way.

**Countered by:** Recon (reveals charges within 2); Dragonfly lifts over the belt; advancing with Recon or Dummies, which do not trip it; simply not attacking on that axis, which wastes the warhead.

---

### 10.5.6 TALON — Dual-Key Strike Fighter
*Inspiration:* NATO nuclear sharing with B61 dial-a-yield bombs. The B61's *laydown* mode delays the burst so the aircraft can escape at low altitude.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | Airbase / Flattop | 4 (fly) | 1 | no | 8 from base | — | +3 on drop | 0 | B | — |

Carries W1, W2 or DECOY.

**Signature — Laydown Delivery.** A Talon flies a visible king-step path of up to 4 cells per turn to a target cell within 8 of its base. It cannot be recalled or retargeted. On arrival it places a **Laydown token** (payload hidden) on the target cell, pays the Doom, and returns to base next turn. The Laydown token is **visible** to both players. It detonates in the Impacts step of the *following* turn and **cannot be intercepted**. A Division, Quincunx or Spade that ends the Ground phase on the token's cell **disarms** it: if the payload is real, the disarming player adds it to their own arsenal; if it is a decoy, it is simply removed.

**Creates the decision:** certainty traded for warning. The defender sees exactly where it will go off and has one turn to choose among evacuation, a dash to disarm it (standing on ground zero if it's real and the timing is wrong), or calling the bluff.

**Countered by:** SAM, Hercules and Genie en route (it is a Bomber); adjacent defenders who disarm it; dispersal away from the visible token.

---

### 10.5.7 HEARTHGUARD — Home-Soil Missile
*Inspiration:* French Pluton (1974–93). Its range could reach only West Germany (an ally) or France itself, so it defended by threatening the ground being fought over. Pakistan's Nasr plays the same role against "Cold Start" incursions.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | Ground | 1 | 1 | no | 5 | 3 (lane) | +1 | 0 | B | K2 Flexible Response |

**Signature — Home Soil.** A Hearthguard may target **only** cells in your own territory or on the Front row (row 7). Its launches cost +1 Doom instead of +3. Its detonations never pay the Landing Class surcharge and never earn Infamy, except "Taboo broken". If one detonation destroys 2 or more enemy Divisions, Quincunxes or Lancers, you gain +1 Resolve.

**Creates the decision:** a cheap, guilt-free nuke that only works once the enemy is already inside your house. You will crater your own land, kill your own production, and the plume may drift over your own cities. Every invader must weigh the step that makes them a legal Hearthguard target.

**Countered by:** fighting on the Front and not crossing into enemy territory; Quincunx dispersal; the wind (pick a turn when its plume would blow home); Hedgehog boost-phase snipes.

---

## 10.6 Theater and intermediate (class T)

This is the gray zone. These weapons can reach the enemy's Theater rows cheaply and the Heartland expensively. Under §10.1, each of them is a battlefield weapon or a strategic one depending on the cell it is aimed at, and the enemy's radar decides which before it lands.

### 10.6.1 LANCET — Precision Theater Missile
*Inspiration:* Pershing II: radar-area-correlation terminal guidance (about 30 m CEP), and a flight time short enough that Moscow feared decapitation.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 9 | Ground | 1 | 1 | no | 10 | special | +5 | 0 | T | D7 Terminal Correlation (new) |

Uses W1 or W2.

**Signature — Correlator Strike.** A Lancet's missile reaches its target in **exactly 2 flight steps**, whatever the distance (it moves ⌈distance/2⌉ cells per step). In exchange it is **Fully Tracked**: from the moment of launch, the defender sees its **exact target cell** (not a 3-cell zone), whether or not it is in radar coverage. If that cell is in the defender's Heartland, it counts as a strategic contact for their standing orders from launch onward.

**Creates the decision:** speed traded for transparency. The defender knows precisely what is about to be hit and has two steps to act: intercept, retaliate, or evacuate (but evacuation happens in orders, which is already too late). Aiming it at the Heartland trips every Launch-on-Warning order on the board.

**Countered by:** ABM or Hornet sited on the obvious targets, with two full interception steps; Launch on Warning (a Heartland Lancet triggers it); Keyhouse confirmation, since a 2-step flight still satisfies it; Hedgehog boost-phase fire.

---

### 10.6.2 SABER — Garrisoned Intermediate Missile
*Inspiration:* SS-20 Pioneer: mobile IRBMs housed in garages with sliding roofs, dispersing to pre-surveyed field sites. The Pioneer drove the 1980s Euromissile crisis.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 10 (+2 per extra garage) | Ground | special | 1 | no | 9 | 4 (lane) | +5 | 0 | T | D2 Extended-Range TEL |

**Signature — Three Garages.** When a Saber is built, its owner places **three identical Garage markers** on own-territory land cells, each at least 2 apart, and secretly records which one holds the Saber. Garages are visible; the Saber is not. As its action, the Saber may relocate secretly to another of its garages within 4 (the board does not change). It launches from its garage, which reveals that garage as occupied until the Saber next relocates. A struck empty garage is removed and can be rebuilt for 2 IP. A Recon ending adjacent to a garage learns whether it is occupied.

**Creates the decision:** counterforce becomes a 1-in-3 guess. Strike all three garages (3 warheads and 3 launches' worth of Doom), scout first, or leave it alone. For the owner: firing reveals the real garage, so do you fire and relocate, or fire and pray?

**Countered by:** Recon scouting (an adjacent Recon reads one garage per turn); area weapons, such as a W3 ground burst or a W2 air burst (radius 2) centred between two garages spaced exactly 2 apart; Eye satellites (a launch reveals the real garage at once); striking the instant after it fires, before it can relocate.

---

### 10.6.3 MIRAGE — Decoy-Shedding Quasi-Ballistic Missile
*Inspiration:* 9K720 Iskander: maneuvering, dual-capable, and releasing decoys to confuse air defenses (seen in Ukraine from 2022).

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 8 | Ground | 1 | 1 | no | 8 | 4 (lane) | +4 | 0 | T | W6 Penetration Aids |

**Signature — Shed Decoy.** Launching a Mirage consumes its payload **plus one DECOY** from the arsenal. After its first flight step, the token **splits** into a *leading* and a *trailing* token on the same lane, one cell apart. Each has its own hidden target on that lane; one carries the payload and the other the decoy. Interceptor assignments written against a Mirage must specify **leading** or **trailing**. An unspecified assignment goes to the leading token. Both tokens count as separate contacts for Launch on Warning and Track.

**Creates the decision:** the defender splits two charges or gambles on one. The attacker decides at launch whether the real payload leads (a shorter shot) or trails (deeper), and the defender reads the attacker's habits. The decoy costs a public decoy token, so arsenal counting still works.

**Countered by:** Hornet (decoys pass through without spending a charge); A5 Decoy Discrimination; Spartan exo-burst (both tokens are within 1 of each other); arsenal counting (no decoys left means no Mirage).

---

### 10.6.4 ULTIMATUM — Pre-Strategic Warning Shot
*Inspiration:* French Hades and its doctrine of the *ultime avertissement*: one last nuclear warning before strategic use.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 8 | Ground | 1 | 1 | no | 7 | 4 (lane) | +4 | 0 | T | K5 Brinkmanship |

W1 only.

**Signature — Last Warning.** An Ultimatum may only target a cell containing **no units and no structures**. Its target is **public** from launch. On impact it detonates as a W1 air burst (it can still harm units that moved in). It counts as a nuclear detonation (Taboo, Firebreaks), but never pays the Landing Class surcharge. In their next orders, the opponent must publicly choose one of:
- **STAND DOWN:** they launch no nuclear weapon next turn, and none of their units may move closer to the demonstration cell or attack within 3 of it next turn. Doom −4.
- **DEFY:** they lose 3 Resolve, and the Ultimatum's owner holds an *Escalation Warrant*: their next nuclear launch within 3 turns earns no Infamy of any kind.

**Creates the decision:** a nuke converted into a negotiation. Both choices hurt the receiver. A high-Resolve opponent can afford to defy, which licenses your next strike. It is a public, legible rung on the ladder.

**Countered by:** high Resolve (defy cheaply); Broadcast House (Infamy is still public pressure, and the warrant only removes Infamy); Hedgehog snipe at launch; striking the visible launcher before it fires.

---

### 10.6.5 GRYPHON — Ground-Launched Cruise Missile
*Inspiration:* BGM-109G Gryphon GLCM and TERCOM terrain-following: low, slow, invisible to the early-warning radars that watch for ballistic arcs.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 7 | Ground | 1 | 1 | no | 10 | 2 (path) | +4 | 0 | T | D5 Stand-off Cruise |

**Signature — Terrain Hugging.** A Gryphon's missile is **not lane-bound**. At launch the owner secretly writes a king-step path of up to 10 cells. The missile is **invisible** to the enemy except while within 1 of an enemy Watchtower, Recon, SAM, Hercules or any enemy unit; it is then shown as a contact without Track. It **never trips Launch on Warning** (not even Heartland-bound) and cannot be engaged by ABM. SAM and Hercules sites may engage it only while it is within 1 of them.

**Creates the decision:** the quiet strike. The Doom is paid publicly, so the enemy knows *something* was launched and from where, but not where it is going. It takes up to five turns' worth of steps, which gives targets time to move. The defender must decide what to protect without knowing the path.

**Countered by:** a picket of SAMs, Recons and cheap units (any contact within 1 reveals it); mobility (Ghost Train, Nomad, Saber garages); Grid Hub-protected Watchtowers.

---

### 10.6.6 JANUS — Swing-Role Dual-Capable Missile
*Inspiration:* DF-26 "Guam Killer", whose launchers can hot-swap conventional and nuclear warheads in the field, so an observer cannot tell which is coming.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 8 | Ground | 1 | 1 | no | 9 | 4 (lane) | **deferred** | 0 | T | K4 Madman Doctrine |

Payloads: any arsenal payload, or **CONV** (1 IP, built on the spot; 1 damage to the target cell only, cannot damage hardened targets).

**Signature — Deferred Ledger.** A Janus pays **no Doom at launch**. Doom is paid when the payload is revealed: **+4** if it was nuclear (at impact, or at interception if it is shot down and revealed as nuclear), **+0** if it was CONV or DECOY. In flight it is a normal nuclear contact for Track, interception and Launch on Warning (including the Heartland rule, §10.1b).

**Creates the decision:** the Doom track stops telling the truth. Normally the public Doom spike at launch confirms that a launch happened; with Janus, every launch looks the same (zero), so a defender who fires Launch on Warning at a CONV round has escalated over a conventional strike and gets the Infamy for it (Rule §4.3: Launch on Warning tripped by nothing). This respects §0.2: all Janus payloads cost the same *observable* escalation at launch.

**Countered by:** A5 Decoy Discrimination, which reads CONV as REAL (it does have a payload); Keyhouse confirmed orders plus a policy of riding out; Hedgehog boost snipes; Treaty Hall reveals.

---

### 10.6.7 JUPITER — Forward-Based IRBM
*Inspiration:* PGM-19 Jupiter and PGM-17 Thor: liquid-fueled, soft and forward-deployed in Turkey, Italy and Britain. The Jupiters were quietly traded away to end the Cuban Missile Crisis.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | own land within 2 of row 7 | — | 1 | no | 12 | 5 (lane) | +6 | 0 | T | — |

**Signature — Bargaining Chip.** As a special action, a Jupiter's owner may **Dismantle** it: remove it, Doom −6, +2 Resolve. If **both** players dismantle at least one Jupiter, Lancet or Saber in the same turn, the Trade happens: Doom −6 more, and both players gain +1 Resolve.

**Creates the decision:** the cheapest long-range missile in the game, sitting on the front line where it will be killed if it is not used. Every turn it stands, it is a use-it-or-lose-it problem for its owner and a pre-emption temptation for the enemy, and it is also the best de-escalation token available. Build it to trade it.

**Countered by:** Crockett, Atomic Cannon, Blunderbuss and the Reaper (it is near the Front and has 1 HP); Lancers; the opponent refusing to reciprocate the Trade.

---

## 10.7 Strategic delivery (class S)

### 10.7.1 GHOST TRAIN — Rail-Garrison ICBM
*Inspiration:* Peacekeeper Rail Garrison and the Soviet RT-23 Molodets "nuclear trains": missiles kept in garrison that flush onto the rail net on strategic warning.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 13 | own home rows | 1 (own land) | 1 | no | Lane ∞ | 5 | +6 | 0 | S | D1 Solid Fuel |

**Signature — Flush on Warning (standing order, trigger *Warning*, response *move*).** A Ghost Train may hold a FLUSH standing order instead of a launch order. When it is tripped (by the same condition as Launch on Warning), the train immediately moves up to 3 cells through own-territory land and becomes **hidden** until it next launches or is spotted (Recon within 2, or Watchtower within 1). Flushing costs **no Doom** and **never earns Infamy**, even when it was tripped by a decoy or phantom. A flushed train **cannot launch next turn** (it is unsurveyed). In garrison (not flushed) it is visible and may launch normally or hold an ordinary Launch-on-Warning order.

**Creates the decision:** an answer to warning that isn't a launch. Use-it-or-lose-it becomes move-it-or-lose-it. A false alarm costs you tempo (a turn without that missile), not Doom or Infamy. It hands you a calmer posture, at the cost of a launcher that is never ready on the turn after a scare.

**Countered by:** Halo (does not trip warning, so the train never flushes); Narwhal (trips warning only on its final step, which is too late); Gaslight (repeated phantoms keep it permanently unsurveyed); area W3 on its garrison before it flushes.

---

### 10.7.2 ALBATROSS — Airborne-Alert Launch Platform
*Inspiration:* Operation Chrome Dome (B-52s on 24-hour airborne alert), the GAM-87 Skybolt air-launched ballistic missile, and the AGM-28 Hound Dog.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 11 | Airbase / Flattop | 3 (fly, own land + Front) | 1 | no | Lane ∞ from current cell | 5 | +6 | 0 | S | D1 Solid Fuel |

**Signature — Chrome Dome.** An Albatross may take off to **Airborne Alert**: it is placed on any own-territory cell within 3 of its base and may stay aloft up to **3 consecutive turns**, after which it must end a turn on an Airbase or Flattop, or it is lost. While aloft it is immune to strikes on its base, moves up to 3 cells per turn over own territory and the Front, may hold a Launch-on-Warning standing order, and may launch **one** air-launched ballistic missile per sortie along **any of the 8 lanes radiating from its current cell**. It is visible, and SAM, Hercules and Genie may engage it as a Bomber.

**Creates the decision:** a mobile lane origin. A Spire's 8 lanes are fixed and memorized by the enemy; the Albatross moves its lanes each turn, so the defender's ABM placement against known launch geometry fails. The cost is that alert is a clock: you can't stay up forever, and you are visible to fighters.

**Countered by:** Genie patrols and Hercules rings near the Front; striking airbases on the turn it must land; the 3-turn clock (wait it out).

---

### 10.7.3 WRAITH — Stealth Bomber
*Inspiration:* B-2 Spirit and Tu-160 Blackjack: penetrating bombers that fly under strict radio silence and are hard to track.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 12 | Airbase / Flattop | 3 (fly, path) | 1 | no | ∞ | 3 | +6 | 0 | S | D5 Stand-off Cruise |

**Signature — Stealth Twin.** When a Wraith launches, its owner places **two identical bomber tokens**: the Wraith and its **Shadow**. Each follows its own secretly plotted king-step path, and both are moved publicly. SAM, Hercules and Genie assignments must name one token; a hit Shadow is revealed and removed. **Neither token can be recalled or retargeted** (radio silence). The Shadow vanishes when the Wraith reaches its target. Both tokens count as strategic contacts.

**Creates the decision:** the anti-Raven. The Raven keeps its options open; the Wraith gives them up for a 50% defensive shell game. Launching it is a commitment: no recall Doom refund and no change of heart.

**Countered by:** Genie Formation Killer when the twins fly within 1 of each other; layered SAM sites that can afford to shoot both; dispersal of the targets (the bomber is slow).

---

### 10.7.4 BEHEMOTH — Heavy Missile Submarine
*Inspiration:* Typhoon-class SSBN: the largest submarine ever built, 20 tubes, designed to break out from under Arctic ice and fire en masse.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 16 | sea adj. own coast | 1 (sea) | 2 | no | Lane ∞ | 6 | +6 per missile | 0 | S | D3 Quiet Hulls |

*Submerged* (keyword: hidden like a Leviathan). It does not survive decapitation (that is a Leviathan signature).

**Signature — Ripple Salvo.** As one action, the Behemoth may launch **up to 3 missiles**, each on a **different lane** from its cell, each with its own payload and hidden target. Doom is paid per missile. After a salvo the Behemoth is **revealed for 2 turns** and cannot move during them. It may salvo at most once every 4 turns.

**Creates the decision:** Blotto in one action. Three simultaneous threats on three lanes overload two-charge ABM batteries in a way that sequential launches don't. But +18 Doom in one turn is a staggering public spike, and a revealed, immobile 16-IP boat is a prize.

**Countered by:** Thresher depth bombs during the 2 revealed turns; Orca trail (it sinks before the salvo appears); Spartan exo-burst (if lanes converge); Doom itself (a salvo near the Brink is suicidal).

---

### 10.7.5 SKIPPER — Hypersonic Glide Silo
*Inspiration:* Avangard (UR-100UTTKh, then Sarmat) and DF-ZF: a boost-glide vehicle that maneuvers in its terminal phase so its impact point can't be predicted.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 15 | own home rows | — | 2 | yes | Lane ∞ | 5 then 1 | +8 | +1 | S | D4 Fractional Orbital |

**Signature — Glide Phase.** The missile flies its lane at speed 5 for **2 flight steps**, then becomes a **glider**. On each later step it moves 1 cell to any of the 3 cells within 45° of its lane direction (owner's secret choice, moved publicly), for up to 6 glide steps, then detonates where its owner's hidden target says (the target must be reachable). A glider **never shows a predicted impact zone**. ABM interceptors roll at **half chance** against it (35%, or 43% with A2) unless the ABM site is within 1 of the glider's current cell.

**Creates the decision:** defense becomes a moving guess. Each glide step can turn, so the defender's charges must be spent early at bad odds or late from close range. The glide phase is slow, though, so it gives the most warning steps in the game.

**Countered by:** Hornet (it fires only on the final step, from within 1, at full odds); Dense Pack; Excalibur (boost-phase, before it glides); a Hydra strike on the hardened silo before launch.

---

### 10.7.6 NOMAD — Road-Mobile ICBM
*Inspiration:* RT-2PM Topol and Yars: heavy TELs that live in garrisons in peacetime and disperse to field sites on alert, at great manpower cost.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 12 | Ground | 2 (deployed) | 1 | no | Lane ∞ | 5 | +6 | 0 | S | D1 Solid Fuel |

**Signature — Field Deployment.** A Nomad has two postures. In **GARRISON** (on or adjacent to a friendly Industry, City or Capital) it is visible and free. Ordering **DEPLOY** makes it hidden at its current cell. Each turn deployed costs **1 IP upkeep** (paid in Income; if unpaid, it returns to visibility), and it may move 2 cells hidden. A Nomad **cannot launch on a turn in which it moved**, or on the turn it deploys (survey required). It may hold a Launch-on-Warning order only if it did not move this turn.

**Creates the decision:** survivability on a meter. Deployed Nomads are nearly unkillable but bleed IP every turn; garrisoned ones are free and are first-strike targets. Deploying is public (the token vanishes), so it is also a visible signal of alert.

**Countered by:** Recon sweeps and Watchtower-adjacent detection; economic war (Industry strikes starve the upkeep); the Eye satellite (a launch reveals its cell, and it cannot move and fire in the same turn, so it is pinned for a turn); striking when its owner is short of IP.

---

### 10.7.7 NARWHAL — Depressed-Trajectory Submarine
*Inspiration:* Close-in SLBM patrols firing depressed trajectories: short flight times with low apogee under early-warning radar coverage. This is the decapitation scenario.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 13 | sea adj. own coast | 2 (sea) | 1 | no | 8 (depressed) / Lane ∞ | 8 / 6 | +6 | 0 | S | D3 Quiet Hulls |

*Submerged.*

**Signature — Depressed Trajectory.** A Narwhal within 3 of an enemy land cell may launch **depressed**: its missile moves 8 cells per flight step (so it reaches any target within 8 in one step), carries **only W1 or W2**, and is **below the radar**. It is not shown in radar coverage, cannot be Tracked or assigned interceptors, and does not trip standing orders **until its final flight step** before impact. On that step it appears and may trip Warning-triggered orders, which fire into the next step as usual. Otherwise it launches like a Leviathan.

**Creates the decision:** the decapitation shot. A Narwhal turns warning time to zero against targets near the coast, but plain Launch-on-Warning still fires on its final step, so it cannot prevent retaliation. It can only prevent *confirmed* or *considered* retaliation. It is the best possible counter to cautious doctrine and the worst against a hair trigger.

**Countered by:** plain Launch on Warning (still fires); Hornet (point defense fires on the final step regardless of radar); Orca trail and Listening Line (it must come close to shore to use the ability); C4 Continuity of Government and Mirror (decapitation fails).

---

## 10.8 Defense and interception

Design rule for this category: **no defense is a better ABM Battery.** Each one changes *what* can be intercepted, *when*, or *what it costs*, so that the interception economy (charges versus threats versus decoys) stays a Blotto problem with a different shape for each defender.

### 10.8.1 HORNET — Terminal Point-Defense Interceptor
*Inspiration:* Sprint: a 100-g terminal interceptor that engaged warheads in the last seconds after re-entry had stripped away balloon decoys.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | own land | — | 1 | no | radius 1 | — | 0 | 0 | — | A2 Hit-to-Kill |

1 charge; reloads 1 every 2 turns.

**Signature — Atmospheric Filter.** A Hornet's charge is **never assigned** in orders. It fires automatically at the first enemy ballistic missile (Spire, Hydra warhead, Leviathan, Narwhal, Behemoth, TEL-class, Skipper glider) that is within 1 of the Hornet **on that missile's final flight step** and **carries a real payload**. Decoys pass through: they are not engaged and do not spend the charge. Intercept chance 85%. Against a Hydra, it may engage only one warhead after the split.

**Creates the decision:** a decoy-proof defense that covers almost nothing. It sits on the one thing you cannot lose (the Capital, a Spire) and makes decoys pointless *there*. The attacker must spend real warheads, aim one cell off (a W2 still hits at radius 1), or saturate. As a side effect, if the Hornet *doesn't* fire, the defender learns the incoming token was a decoy, one step too late to matter.

**Countered by:** Hydra splits placed outside radius 1; W2+ aimed at an adjacent cell; two real warheads in one turn; Gryphon and bombers (not ballistic).

---

### 10.8.2 SPARTAN — Exo-Atmospheric Nuclear Interceptor
*Inspiration:* LIM-49 Spartan: a 5 Mt exo-atmospheric ABM whose X-ray burst killed warheads across a wide volume, and whose plasma blinded friendly radar.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 10 | own land | — | 1 | no | radius 4 | — | +1 per shot | 0 | — | A3 Layered Defense |

2 charges; reloads 1 every 3 turns.

**Signature — Exo-Burst.** Spartan charges are assigned like ABM charges (70%). If an intercept succeeds, **every other enemy missile within 1 of the intercepted missile** is also destroyed, and all payloads are revealed. Every Spartan shot, hit or miss, is a nuclear detonation in space: +1 Doom, and **Blackout**: every radar (both players') within 3 of the intercept cell provides **no coverage on the next flight step** (no Track, no Warning triggers, no Hornet or Citadel Ring auto-fire inside that area).

**Creates the decision:** an answer to clustered threats (Mirage pairs, Behemoth salvos on converging lanes, MIRV buses before their split) that blinds you. A follow-up missile one step behind sails through the blackout. Spend the charge now, or keep your eyes open?

**Countered by:** staggered launches (the second missile arrives in the blackout); spread lanes; Narwhal (it doesn't appear until it is too late anyway); Doom pressure (each shot adds to the commons).

---

### 10.8.3 CITADEL RING — Capital Nuclear ABM
*Inspiration:* A-35 and A-135 around Moscow: the only long-lived city ABM system, with nuclear-tipped interceptors that would detonate over the city they defended.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 12 | adj. own Capital (max 1) | — | 2 | yes | radius 2 of Capital | — | +1 per shot | 0 | — | A3 Layered Defense |

4 charges; reloads 1 every 2 turns.

**Signature — Automatic Nuclear Terminal.** The Ring's charges are **never assigned**. On every flight step it fires one charge at each enemy missile or bomber within 2 of your Capital (70%), oldest contact first, **decoys included**. Each shot detonates a **W1 air burst at the missile's cell**: it damages your own units and non-hardened structures there (radius 1 as an air burst), causes no fallout, and adds +1 Doom.

**Creates the decision:** total automatic protection of the Capital that you cannot switch off and that bleeds on decoys. Each shot scorches your own cities near the Capital and feeds the commons. A decoy storm on your Capital costs you charges, Doom and your own suburbs.

**Countered by:** decoys and Mirage pairs (drain it); Gryphon and Halo (not engaged in time); Skyfall; Lancers on the ground (it does nothing about divisions).

---

### 10.8.4 HEDGEHOG — Mobile Boost-Phase Air Defense
*Inspiration:* Forward SAM batteries and boost-phase intercept theory: the missile is hottest, slowest and most vulnerable during its first seconds of flight.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 4 | Ground | 1 | 1 | no | 3 | — | 0 | 0 | — | A7 Counter-Battery Radar (new) |

1 charge; reloads 1 every 2 turns.

**Signature — Boost Watch (standing order, trigger *Muzzle Flash 3*).** A Hedgehog may hold a BOOST WATCH order. When an enemy **non-instant** missile (TEL, Lancet, Mirage, Janus, Ultimatum, Hearthguard, Gryphon, or a strategic missile) is launched from a cell within 3 of the Hedgehog, the Hedgehog rolls to intercept it **on its launch step**, before it moves (60%). On a hit the payload is revealed and **destroyed outright** (removed from the game, not returned). A Mirage killed this way never splits.

**Creates the decision:** forward launch areas become no-fire zones. The attacker must launch from deeper (losing range) or kill the Hedgehog first, which reveals intent. The defender risks a 1-HP unit right at the front.

**Countered by:** Crockett, Cannon and Blunderbuss (instant weapons are not engaged); Recon followed by conventional fire; launching from beyond 3; Big Annie's precursor push.

---

### 10.8.5 DENSE PACK — Closely-Spaced Basing Bunker
*Inspiration:* The MX "Dense Pack" proposal (1982): silos packed so tightly that incoming warheads would destroy each other (fratricide). It was never built.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | adj. own Spire/Hydra/Skipper | — | 2 | yes | radius 2 | — | 0 | 0 | — | I5 Hardened Bunkers |

**Signature — Fratricide Field.** In each Impacts step, if **two or more** enemy nuclear detonations (including MIRV warheads, air bursts and Laydowns) would occur within 2 of the Dense Pack, **the defender chooses one** to detonate. All the others are destroyed by its debris before they explode (payloads revealed, no Doom or Infamy at impact). Instant weapons resolve in the Launches step and are each considered separately.

**Creates the decision:** multiple warheads into one silo field fail. Counterforce now needs **sequencing**: one warhead per turn, so more turns and more warning. That kills the "two warheads per silo" first-strike math and makes MIRVs a weaker opener against a Dense Pack owner.

**Countered by:** single precise warheads per turn (Lancet, Talon Laydown, Thunderbolt rods); one big W3 on the bunker itself; Nightjar charges (they arrive on their own timer).

---

### 10.8.6 HERCULES — Nuclear SAM Ring
*Inspiration:* MIM-14 Nike Hercules: SAM rings around cities with a secondary surface-to-surface mode against pre-surveyed coordinates.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 7 | own land | — | 1 | no | radius 3 / 6 | instant (ground mode) | +3 (ground mode) | 0 | B (ground mode) | A1 Phased Array |

2 charges (vs bombers, Dragonflies, TEL missiles, Gryphons within 1); reloads 1 every 2 turns.

**Signature — Registered Ground Mode.** When a Hercules is built, its owner **secretly records one registered cell** within 6. Once per game, as its action, it may fire in surface-to-surface mode: an **instant**, uninterceptable W1 (from the arsenal) on the registered cell, ground or air burst. It then **permanently loses** its intercept charges.

**Creates the decision:** a shield that is secretly a sword aimed at one pre-chosen cell. The enemy must guess which crossroads, which garage or which forward base is pre-registered, and avoid it, which is free area denial. The owner gives up its air defense for one guaranteed shot.

**Countered by:** never stopping on the same cells twice (mobility); Recon can't read the registration, but Treaty Hall reveals can; Talon and Raven saturation, since its charges are only 2; striking it first.

---

## 10.9 Sensors and C3 (command, control, communications)

### 10.9.1 EYE — Launch-Detection Satellite
*Inspiration:* DSP and Oko infrared early-warning satellites. On 26 September 1983 an Oko satellite reported a US launch from sunlight glinting off clouds, and Stanislav Petrov chose not to believe it.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 10 | Lab (orbital; its ground station is a 1-HP structure adj. to the Lab) | — | 1 (station) | no | board | — | 0 | 0 | — | A1 Phased Array |

**Signature — Wire to the Trigger.** The Eye reports **every enemy launch** board-wide: the launcher's cell, the lane, and the step. This reveals hidden launchers (Leviathan, Narwhal, Behemoth, scooted TEL, Nomad, Saber garage) and detects Halo and Gryphon **launches**, but not their paths. It does not detect Kraken. Each turn in orders, set it to **ADVISORY** (information only) or **WIRED** (every enemy strategic launch anywhere counts as having entered your radar coverage for Warning-triggered standing orders). While WIRED, you roll **twice** for Brink phantom contacts (§4.2), and Gaslight phantoms against you also count as Wired contacts.

**Creates the decision:** Petrov's dilemma as a toggle. Wiring the Eye to your silos means no first strike can catch them loaded, and it doubles your false alarms near the Brink. Do you trust the machine?

**Countered by:** EMP on its ground station; Gaslight; Doom ≥ 50 (phantoms make WIRED dangerous); Kraken; Thunderbolt rods (no launch flash, but radar sees them).

---

### 10.9.2 MIRROR — Airborne Command Post
*Inspiration:* Operation Looking Glass. The EC-135 flew continuously from 1961 to 1990 with a general aboard who could assume National Command Authority.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 8 | Airbase | 3 (fly, own territory) | 1 | no | — | — | 0 | 0 | — | K1 Permissive Action Links |

**Signature — Succession.** A Mirror may be kept **AIRBORNE**, costing 2 IP per turn; it must spend one turn on an Airbase after every 4 airborne turns. If your Capital reaches 0 HP while a Mirror is airborne, you **do not become Headless**: government passes to the Mirror. While the Mirror governs, each of your nuclear launches costs +1 Doom (crude command). If a governing Mirror is destroyed (SAM, Hercules, Genie, or a detonation on its cell), you become Headless for 3 turns at once.

**Creates the decision:** a temporary, expensive insurance policy against decapitation, which is cheaper than C4 Continuity of Government but must be timed. Keeping it up for a whole crisis drains IP; landing it at the wrong moment opens the window.

**Countered by:** striking the Capital on the turn it must land (the landing schedule is predictable); Genie patrols over its routes; economic pressure on the upkeep.

---

### 10.9.3 HERALD — Command Rocket (Perimeter)
*Inspiration:* Perimeter ("Dead Hand"): once armed by leadership in a crisis, a command rocket (15P011) flies over the silo fields broadcasting launch orders through jamming and nuclear effects.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 12 | own home rows | — | 2 | yes | board | — | +3 to arm | 0 | — | K3 Dead Hand |

**Signature — Command Rocket.** As a special action, the Herald may be **ARMED**: a public marker is placed and +3 Doom is paid. Disarming is a special action: Doom −3, once per game. While it is armed, if **(a)** your Capital is reduced to 0 HP, or **(b)** 3 or more of your structures are destroyed by nuclear detonations in a single turn, the Herald fires at the end of that Impacts step. **Every** Spire, Hydra, Skipper, Ghost Train, Nomad, Leviathan and Albatross you own that holds **any** standing order fires it immediately at its written target. This ignores EMP-disable, Headlessness, Blackout and the trigger condition written on the order.

**Creates the decision:** a public, armed commitment that makes large counterforce or decapitation strikes suicidal, and that is selective (only your pre-written orders fire, unlike K3's all-out city strike). Arming it is a visible escalation the opponent can read. You can stay *off* hair trigger safely, because the Herald guarantees the response.

**Countered by:** strikes that destroy at most 2 structures per turn (salami tactics); Halo or Thunderbolt against the Herald itself (hardened, 2 HP) before arming; patience: arming costs +3 Doom up front and disarming is allowed only once, so an opponent who simply waits near the Brink pressures the owner to disarm and lose the deterrent.

---

### 10.9.4 KEYHOUSE — Launch Control Center
*Inspiration:* Minuteman launch control centers (one LCC per 10 silos, with two-officer, two-key launch and cross-checking between centers).

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 7 | own land | — | 2 | yes | radius 4 | — | 0 | 0 | — | K1 Permissive Action Links |

**Signature — Two-Step Confirmation.** Spires, Hydras, Skippers, Ghost Trains and Nomads within 4 of a Keyhouse may hold **CONFIRMED** standing orders instead of plain Warning orders. A Confirmed order fires only when **the same enemy contact** has been inside your radar coverage on **two consecutive flight steps**. Phantom contacts (Brink or Gaslight) inside coverage of a radar within 4 of a Keyhouse **dissolve after one step** (cross-checked sensors), so they can never satisfy confirmation. A Confirmed order that fires on a decoy earns **no Infamy** (procedure was followed).

**Creates the decision:** hair trigger versus confirmation delay. Confirmation filters phantoms and launders the Infamy of a decoy-triggered launch, but your silo fires one step later. Against fast threats (Narwhal, Lancet at short range, a Halo you can't see at all), one step is everything.

**Countered by:** Narwhal (appears on the final step only, never confirmed); Halo; short-range Lancet salvos; EMP on the Keyhouse (disabled orders don't fire).

---

### 10.9.5 LANTERN — Forward Observer Drone
*Inspiration:* Pluton's CT-20 targeting drone, the M28 Davy Crockett's spotting rifle, and modern laser designators.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | Ground | 2 | 1 | no | 2 | — | 0 | 0 | — | — |

**Signature — Terminal Designation.** Your TEL-class missiles (TEL, Lancet, Mirage, Janus, Ultimatum, Hearthguard) whose target cell is within 2 of a Lantern may, **on their final flight step, shift their target 1 cell** (owner's choice). This happens after interceptor assignments and evacuations are fixed. Your Blunderbuss shots at a cell within 2 of a Lantern **do not scatter**.

**Creates the decision:** precision that the enemy can see coming. A Lantern next to their line says "the next tactical shot lands *here*, give or take one", which makes Track's predicted zone unreliable and pushes the enemy to kill a cheap drone before the missile lands.

**Countered by:** Recon and conventional fire (1 HP, cheap but exposed); Quincunx (one-cell shifts rarely catch two pieces); Hornet (still fires on the final step).

---

### 10.9.6 BACKSCATTER — Over-the-Horizon Radar
*Inspiration:* Duga ("Russian Woodpecker") and other over-the-horizon backscatter radars, which bounce signals off the ionosphere to see thousands of km. Nuclear bursts and solar storms disturb that layer.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | own land | — | 1 | no | band | — | 0 | 0 | — | A1 Phased Array |

**Signature — Skywave.** At build, choose one of the 8 lane directions (a special action can rotate it). Backscatter provides **radar coverage** (for Track and Warning triggers) in a band 3 cells wide, centred on that lane, from **distance 4** out to the board edge. It sees far, not near: cells within 3 of it are not covered. Coverage **fails entirely** on any flight step of a turn in which a nuclear detonation occurred anywhere on the board this turn or last turn (ionosphere disturbed).

**Creates the decision:** cheap, deep warning that is perfect in peace and gone in war. It sees launches early enough to make Launch on Warning attractive, and the first detonation of an exchange switches it off. That rewards the player who strikes first, which is exactly the instability it should model.

**Countered by:** any nuclear detonation (even an Ultimatum demonstration) the turn before your real strike; striking along a lane outside its band; Gryphon (never trips anything).

---

### 10.9.7 GASLIGHT — Spoofing Station
*Inspiration:* False-alarm history: the 1960 Thule moonrise, the 1979 NORAD training tape, the 1983 Oko sunlight glint, combined with electronic-warfare ghost-track injection.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 7 | own land (hidden: placed secretly, revealed by Recon within 2) | — | 1 | no | board | — | +1 per use | +2 if traced | — | A5 Decoy Discrimination |

**Signature — Ghost Track.** Once every 3 turns, as a special order, inject **one phantom contact** into the enemy's radar picture. Choose an entry cell on the enemy's side of the Front and a lane. It behaves **exactly like a Brink phantom**: it looks like a real enemy strategic missile to the victim, moves as a speed-5 missile, can trip their Warning-triggered standing orders, and fizzles at the end of its lane or when it leaves coverage. Each use costs +1 Doom (the provocation itself raises tension). When the phantom fizzles, roll a d6: on 4–6 the spoof is **traced**. The Gaslight is revealed and you gain +2 Infamy.

**Creates the decision:** make *them* shoot first at nothing. A tripped standing order costs the victim Doom, +2 Infamy (shooting at a phantom), and a real launch at your targets. That is a dangerous gift: their retaliation is real, and the Doom it adds is shared. Whether to use it depends on how close to 100 everyone is.

**Countered by:** K1 Permissive Action Links (phantoms ignored); Keyhouse confirmation; Ghost Train FLUSH orders (they turn phantoms into tempo loss, not launches); Recon finding the hidden station.

---

### 10.9.8 POTEMKIN WORKS — Maskirovka Yard
*Inspiration:* Soviet *maskirovka* (inflatable tanks, dummy missile sites) and the Allied ghost army of WWII.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | own land | — | 1 | no | — | — | 0 | 0 | — | K4 Madman Doctrine |

**Signature — Dummies.** As a build, a Potemkin Works produces a **Dummy** for 2 IP, placed as a unit would be. The owner secretly records which unit type it imitates: Division, Atomic Cannon, TEL, Lockbox, Nomad, Jupiter, SAM Site or Watchtower. A Dummy looks and moves exactly like that type, but it cannot attack, fire, capture, intercept, plant, trip Tripwires or provide coverage. It is revealed and removed when attacked, struck by a detonation, or when an enemy Recon ends adjacent to it. A player may have at most 4 Dummies.

**Creates the decision:** cheap lies that soak up expensive truths. A Dummy Jupiter at the front draws a W1; Dummy Watchtowers make the enemy think your radar picture is wider than it is (and so whether Heartland-bound shots will trip your orders). The enemy spends Recon tempo or warheads to sort fact from fiction.

**Countered by:** Recon (the cheap truth); Reaper (it kills units in radius 1 regardless); patience (Dummies never act, so a unit that never fires is suspect).

---

## 10.10 Naval and ASW

Columns 0 and 12 are sea. Until now the sea held only Leviathans and Krakens. This section makes it a contested space: a hunt with hidden positions, trailing and area weapons.

### 10.10.1 ORCA — Hunter-Killer Submarine
*Inspiration:* Cold War SSN trailing operations, in which attack submarines shadowed enemy SSBNs for weeks, ready to sink them at the first sign of launch preparations.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 9 | sea adj. own coast | 2 (sea) | 1 | no | adj. | — | 0 | 0 | — | A4 ASW Network |

*Submerged.*

**Signature — Trail.** When an Orca ends its move adjacent to an enemy submarine that is **currently revealed** to its owner, it may secretly declare **TRAIL**. While trailing, the Orca automatically moves with the target, staying adjacent, even after the target submerges again. If the trailed submarine **launches**, the Orca sinks it on 5 in 6 at the start of the Launches step, **before its missiles appear** (no Doom paid, payloads returned to the arsenal). Whenever the target moves its full 2 cells in a turn, roll a d6: on 4–6 the trail is broken. The target's owner is **never told** whether it was trailed.

**Creates the decision:** the secure second strike becomes uncertain. A Leviathan that was ever revealed may be shadowed, and its owner can only guess. Do you sprint to shake a trail that may not exist (and stay predictable), or trust your quiet?

**Countered by:** Thresher depth bombs (an Orca next to its quarry is in the 3×3 too); Tether torpedoes; constant full-speed movement by the target; D3 Quiet Hulls (harder to get revealed in the first place).

---

### 10.10.2 THRESHER — ASW Frigate
*Inspiration:* RUR-5 ASROC with the W44 depth bomb, the Mk 101 "Lulu" and the B57: nuclear depth charges, where precision was unnecessary.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 7 | sea adj. own coast | 2 (sea) | 1 | no | 2–3 | instant | +2 | 0 | B | A4 ASW Network |

Visible surface ship.

**Signature — Sound the Deep.** Fires an instant nuclear depth bomb (W1 from the arsenal) at a **sea** cell at distance 2–3. It destroys **every submarine and Kraken**, hidden or not and **friendly included**, in that cell and all adjacent sea cells. Adjacent coastal land cells take 1 damage. The detonation counts for Taboo but never pays the Landing Class surcharge and creates no land fallout. It can attack a Kraken torpedo in flight if the Kraken's cell is targeted.

**Creates the decision:** pay a W1 and +2 Doom to search where you cannot see. It is the only way to kill what is never revealed, and it is blind: you might be bombing empty water, or your own Orca.

**Countered by:** Tether torpedoes (ships are their targets); Talon or Flattop aircraft strikes (it is visible); subs staying more than 3 away; Listening Line misdirection (the hunter needs a lead).

---

### 10.10.3 LISTENING LINE — Seabed Sonar Array
*Inspiration:* SOSUS: hydrophone arrays across the GIUK gap that tracked Soviet submarines transiting to the Atlantic.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 5 | own coastal land | — | 1 | no | 3 | — | 0 | 0 | — | A4 ASW Network |

**Signature — Barrier.** At build, designate a straight line of up to 5 contiguous sea cells within 3 of the structure. Any enemy submarine or Kraken that **moves into or through** a barrier cell is revealed to you at the end of its move, for that turn. Units that **do not move** are never detected by it, even when sitting on the line.

**Creates the decision:** the sea gets a membrane. Subs must choose between moving (and maybe being detected) and sitting still (which predictable sitting makes vulnerable to Thresher area bombing). It also feeds Orcas the "revealed" status they need to trail.

**Countered by:** stillness; Narwhal (it can launch from outside the line if it is already in position); EMP or strikes on the 1-HP structure; routing around a 5-cell line.

---

### 10.10.4 TETHER — Wire-Guided Torpedo Boat
*Inspiration:* Mk 45 ASTOR: a wire-guided nuclear torpedo detonated on command. Crews joked it had a "pK of 2": the target and the firing sub.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 8 | sea adj. own coast | 2 (sea) | 1 | no | wire | 3 (steered) | +2 | 0 | B | A4 ASW Network |

*Submerged.*

**Signature — pK 2.** As its action, launches a wire-guided torpedo token (W1 from the arsenal, +2 Doom) into an adjacent sea cell. The torpedo is **hidden from the enemy**. Each later turn in which the Tether **does not move**, its owner steers the torpedo up to 3 sea cells, freely. On any turn the owner may **command detonation**: it destroys every ship, submarine and Kraken within 1, and adjacent coastal land cells take 1 damage. If the Tether is within 2 of the detonation, **it is destroyed too**. If the Tether moves or is destroyed before detonation, the wire is cut and the torpedo sinks (payload lost).

**Creates the decision:** the only nuclear weapon that can chase a moving target, at the price of being pinned in place for the whole hunt, and often dying with the prey.

**Countered by:** Orca (it hunts a sub that cannot move); Thresher area bombing; Listening Line (the torpedo is hidden, but the stationary Tether may already have been revealed on its way in).

---

### 10.10.5 SEA GHOST — Cruise-Missile Attack Submarine
*Inspiration:* SLCM-N and TLAM-N: nuclear cruise missiles on attack submarines that look exactly like conventional cruise missiles.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 10 + magazine | sea adj. own coast | 2 (sea) | 1 | no | 8 | 2 (path) | +3 nuclear / 0 conv. | 0 | T | D5 Stand-off Cruise |

*Submerged.*

**Signature — Mixed Magazine.** When built, a Sea Ghost loads **3 tubes**. Its owner secretly assigns each tube **NUCLEAR** (consumes a W1 at build, so the public arsenal counts drop) or **CONVENTIONAL** (1 IP; 1 damage to one cell, cannot harm hardened targets). It fires one tube per turn. The missile flies like a Gryphon: a secret king-step path, invisible except within 1 of an enemy unit or radar, never trips Launch on Warning, and is engaged only by SAM or Hercules within 1. Doom is paid at launch by tube type (+3 nuclear, 0 conventional), so each launch reveals that tube. **The remaining tubes stay secret.**

**Creates the decision:** the enemy sees that your W1 count dropped by 2 when you built two Sea Ghosts, but not which boat holds them. Every Sea Ghost must be hunted as if it were nuclear. That is the overcommitment trap the real SLCM-N debate is about.

**Countered by:** Orca, Thresher and Listening Line; SAM pickets on the coast; arsenal counting (the total nuclear tube count is public).

---

### 10.10.6 FLATTOP — Carrier Battle Group
*Inspiration:* Nuclear-capable carriers (A-5 Vigilante, A-6 Intruder, later B61 carriage) and the Poseidon torpedo's stated purpose of killing carrier groups.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 14 | sea adj. own coast | 1 (sea) | 2 | no | — | — | 0 | 0 | — | D8 Air Mobility (new) |

Visible surface ship.

**Signature — Floating Airbase.** A Flattop counts as an **Airbase** at its current sea cell. Talons, Genie Wings, Dragonflies, Albatrosses and Wraiths may be built at it, launched from it and recovered by it, with all ranges and paths measured from its current cell. If the Flattop is destroyed, every aircraft based on it that is not currently aloft is lost with it.

**Creates the decision:** the bomber leg goes to sea and moves. Air threats now come from the flank, and an Albatross on alert has a mobile landing pad. It is also the single most valuable target on the water, so it draws Krakens, Tethers and Threshers.

**Countered by:** Tether torpedoes; Kraken (its blast at a coastal cell covers adjacent sea); Lancet or Spire strikes (it is visible and slow); Genie patrols at the coast for its sorties.

---

## 10.11 Exotic and doomsday

Each of these pieces bends one rule of the game. They are slow to unlock, expensive, and mostly prestige traps or commitment devices. They teach the game's lessons by making the player suffer them.

### 10.11.1 TSAR — The Demonstration Bomb
*Inspiration:* Tsar Bomba (1961): about 50 Mt, militarily useless, a political demonstration. Its Tu-95V crew was given roughly 50% odds of survival.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 20 IP + 8 Fissile (once per game) | Airbase (as a Raven payload) | Raven at speed 2 | — | — | Raven | — | +6 (Raven) | +4 if used in war | S | F4 Thermonuclear Staging + W2 Dial-a-Yield |

**Signature — Demonstration or Doom.** Tsar is a **W4 payload** (yield 4, radius 3) carried only by a Raven, which flies at speed 2 and cannot be recalled while carrying it. It has two uses:
- **TEST:** detonate it on an empty cell in your own back row. +6 Doom; the opponent loses 6 Resolve and may not use Raise the Stakes (K5) for 3 turns. No Infamy. No reclassification (own soil).
- **WAR:** a W4 ground burst at its target: +8 Doom on detonation (on top of the Raven's +6), +4 Infamy, and all radar on the board provides no coverage for the whole next turn.

**Creates the decision:** spend 8 Fissile (four W2s, eight decoy-backed bluffs) on one bomb that is best used *not* on the enemy. The Test is a large Resolve swing at great Doom cost. The War use is a slow bomber that the enemy will see coming for turns.

**Countered by:** SAM, Hercules and Genie against its slow Raven; the opportunity cost (a Hydra does more); Broadcast House (+4 Infamy feeds their Resolve).

---

### 10.11.2 SKYFALL — Nuclear-Powered Cruise Missile
*Inspiration:* 9M730 Burevestnik and Project Pluto/SLAM: unlimited range, loitering, a radioactive exhaust ("flying Chernobyl"), and a poor test record (Nyonoksa, 2019).

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 14 | adj. own Reactor | — | 1 | no | ∞ | 2 (path) | +8 | +1 | S | D6 Doomsday Torpedo |

Carries W1, W2 or W3.

**Signature — Endless Loiter.** A Skyfall launches like a Gryphon (secret king-step path, invisible except within 1 of enemy units or radar, never trips Launch on Warning, engaged only by SAM or Hercules within 1). It has **no range limit** and may **loiter**: each turn its owner moves it up to 2 cells or holds it, and may rewrite its hidden target at any time. Every cell it enters gets **fallout 1**, visible to both players. Each turn aloft, roll a d6: on a 1 it **crashes** in its current cell and its payload detonates there as a ground burst (all Landing Class rules apply).

**Creates the decision:** a sword that hangs over the board for as long as you dare. It is a permanent threat with a visible but delayed trail, a radioactive smear across your own land, and a 1-in-6 chance each turn of nuking wherever it happens to be (possibly your own soil, or the enemy Heartland, which carries the surcharge either way).

**Countered by:** SAM and Hercules pickets along the visible trail; its own crash roll; Recon and units as tripwires (anything within 1 sees it).

---

### 10.11.3 DOOMSDAY MACHINE — Cobalt Commitment Device
*Inspiration:* Herman Kahn's hypothetical cobalt doomsday device, and *Dr. Strangelove*: "The whole point of the Doomsday Machine is lost if you keep it a secret!"

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 25 IP + 6 Fissile (once per game) | own home rows | — | 3 | yes | board | — | +5 on completion | +3 on completion | — | F5a Salted Casings + K3 Dead Hand |

**Signature — The Whole Point.** When built, choose **PUBLIC** or **SECRET** (a secret machine is built as a "Lab extension" that looks like an ordinary 8-IP Lab, but costs the full price). While it stands, **every enemy nuclear detonation in your Heartland adds +6 Doom** on top of all normal costs. If Doom reaches **90** while it stands, Doom immediately becomes **100: ESCHATON**. A SECRET machine is revealed the first time its surcharge applies.

**Creates the decision:** make striking your homeland unaffordable for everyone, at the price of tying the world to a tripwire at 90 that you can't control either. Kept public, it deters. Kept secret, it is the movie: it only punishes, and never prevents.

**Countered by:** fighting entirely outside its Heartland (Battlefield and Theater targets, Lancers, Reapers on the Front); a 3-HP hardened strike (W3 ground burst, or Thunderbolt rods) to destroy it, which costs +6 Doom since it is in the Heartland; Treaty Hall and the Hotline (keeping Doom far from 90).

---

### 10.11.4 EXCALIBUR — X-Ray Laser Battle Station
*Inspiration:* Project Excalibur (SDI): a nuclear explosion in orbit pumping X-ray lasers at boosting missiles. Tests were inconclusive.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 15 | Lab (orbital) | — | — | — | board | — | +4 when fired | +1 | — | A6 Strategic Defense Initiative |

**Signature — Pumped Shot.** In orders, **arm** Excalibur by consuming a W2 from the arsenal. Arming is public, since the arsenal count drops. It stays armed until it fires. In the first Flight phase in which any enemy ballistic missile is on its **launch step**, Excalibur fires automatically at step 0: up to **3** enemy ballistic missiles on their launch step, anywhere, each roll 85% to be destroyed (a destroyed Hydra loses all three warheads; payloads revealed). Excalibur is then destroyed: +4 Doom, +1 Infamy, and all radar on the board is blacked out for the rest of that Flight phase.

**Creates the decision:** a one-turn shield that the enemy can see is loaded, which effectively says "don't launch ballistic missiles", indefinitely. The enemy can wait, switch to bombers, Gryphons and Krakens, or bait it with a single decoy launch (which wastes it on cheap shots) before the real salvo.

**Countered by:** a single decoy launch to trigger it; non-ballistic delivery (Raven, Wraith, Gryphon, Skyfall, Kraken, Nightjar); instant weapons.

---

### 10.11.5 THUNDERBOLT — Kinetic Orbital Bombardment
*Inspiration:* Project Thor, "Rods from God": tungsten rods dropped from orbit, with nuclear-class kinetic energy against hardened targets and no nuclear yield.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 14 (orbital; ground station 1 HP adj. to a Lab) | Lab | — | 1 (station) | no | board | 2 steps | **0** | 0 | — | D4 Fractional Orbital |

**Signature — Kinetic Strike.** Once every 3 turns, drop a rod. A token appears directly above any target cell and impacts after 2 flight steps. It deals **3 damage to that single cell only**, damages hardened targets, and causes no radius, no fallout, no Doom and no Infamy (it is not nuclear: Taboo and Firebreaks are unaffected). To enemy radar it is **indistinguishable from a strategic warhead**: it is a strategic contact that can trip Launch on Warning and can be assigned ABM charges (at half chance, since it is a dense, fast rod).

**Creates the decision:** a Doom-free counterforce strike that looks like the end of the world on the enemy's scope. Destroy a Spire without touching the commons, but if their silo is on a standing order, they fire a real nuke back at you, and **that** is the escalation, which they pay for. Who started it?

**Countered by:** EMP or a strike on its 1-HP ground station; Hornet (it carries a "real payload" for the filter); Keyhouse plus a ride-out posture (don't let a rod start a nuclear war).

---

### 10.11.6 PLOWSHARE — Nuclear Excavation Rig
*Inspiration:* Operation Plowshare and the Soviet "Nuclear Explosions for the National Economy" program: peaceful nuclear explosions to dig canals and harbors (Sedan crater, Lake Chagan).

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | Ground | 1 | 1 | no | own cell | — | +3 | 0 | — | I6 Combat Engineering (new) + F2 Gas Centrifuges |

**Signature — Nuclear Excavation.** As its action, a Plowshare standing on its own territory, on a land cell within 2 of a sea cell, detonates a W2 (from the arsenal) under itself. All units and structures on the affected cells are destroyed. That cell, and every cell on the straight line to the nearest sea cell, becomes **permanent Sea (Canal)** with fallout 2 (which decays normally). Submarines and ships may now enter it. Counts for Taboo; no Infamy ("peaceful explosion"); no Landing Class surcharge.

**Creates the decision:** terraform the sea lanes. A canal lets your Leviathans hide inland, puts Narwhals in range of new targets and lets Tethers hunt deeper. But it also gives **the enemy's** Kraken, which targets coastal land cells, a brand-new coastline next to your structures.

**Countered by:** Kraken (more coast means more targets); Threshers moving into the canal; Listening Lines across its mouth; the Doom price of a W2 that kills nobody.

---

## 10.12 Civil and economic structures

### 10.12.1 DEEP SHELTER — Population Ark
*Inspiration:* Swiss mandatory shelter law; Soviet metro shelters; McNamara's estimate of $40 per life saved by shelters versus $700 per life by ABM.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | adj. own City/Capital | — | 2 | yes | — | — | 0 | 0 | — | C1 Fallout Shelters |

**Signature — Population Ark.** As an order (one per turn), move 1 pop from the adjacent City into the Shelter (max 2 sheltered) or back out. Sheltered pop produces no IP, does not count as City HP, and cannot be killed unless the Shelter itself is destroyed. It still counts as surviving population for the Armistice score. A City reduced to 0 pop with sheltered pop is **not destroyed**: it can be repopulated by moving pop back. Moving pop in is **public**.

**Creates the decision:** income now or insurance later. Sheltering is a public declaration that you expect a strike, which is a signal the opponent can read as fear or as preparation for a strike of your own.

**Countered by:** W3 ground bursts (hardened, but not immune to ground bursts); long wars (sheltered pop produces nothing); Reaper (shelters do not protect units, so Levies don't help).

---

### 10.12.2 YELLOWCAKE PIT — Uranium Mine
*Inspiration:* Uranium mining and its tailings: radioactive waste heaps, from Wismut in East Germany to the Navajo Nation.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | own Theater-zone land | — | 2 | no | — | — | 0 | 0 | — | F1 Breeder Reactors |

**Signature — Tailings.** +1 Fissile per turn. During each Environment step, after the wind shifts, the Pit's cell and the **next cell downwind** are set to at least fallout 1. That fallout drifts and decays normally afterward, so the plume follows the wind across your own land.

**Creates the decision:** more Fissile means more real warheads and fewer bluffs, but its placement becomes a wind puzzle. The plume will sometimes sit on your own Industry (no income) or a forward division (cannot attack). The public wind forecast tells you when.

**Countered by:** strikes (2 HP, unhardened, in Theater rows, so a cheap target with only a Theater surcharge); the wind itself; F5b Clean Design does not reduce it (it is not a detonation).

---

### 10.12.3 GRID HUB — Hardened Power Interconnect
*Inspiration:* EMP studies of electrical grids, and the 2003 Northeast blackout's cascade failure.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 5 | own land | — | 1 | yes | radius 2 | — | 0 | 0 | — | I2 Dispersed Industry |

**Signature — Interconnect.** Your structures within 2 of a Grid Hub **ignore EMP disable**: they keep income, intercepts, radar coverage and standing orders. If the Grid Hub is **destroyed or EMP-disabled itself** (it is hardened against air bursts, not against EMP aimed at it), all your structures within 2 **produce nothing and provide no radar or intercepts next turn** (cascade failure).

**Creates the decision:** EMP immunity bought with a single point of failure. Clustering around a hub protects you from the blind-then-strike opener, and tells the enemy exactly which cell to hit to blind everything.

**Countered by:** an EMP centred on the Hub (radius 3 covers it); a ground burst on the Hub; Nightjar insertion.

---

### 10.12.4 TREATY HALL — Verification Office
*Inspiration:* INF and START on-site inspections, Open Skies overflights, and the 1991 Presidential Nuclear Initiatives (unilateral withdrawals as de-escalation).

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | own land | — | 1 | no | — | — | 0 | 0 | — | K6 Hotline |

**Signature — Open Skies.** Once per turn, as an order, **publicly reveal one of your own hidden facts**: a submarine's position; which Atomic Cannon holds a shell; a Sapper, Tripwire or Nightjar charge's location; which Saber garage is occupied; whether a given unit is a Dummy; a Hercules registration; or that a given launcher holds a standing order (not its target). You gain +1 Resolve and Doom −2. If the opponent reveals a fact **of the same category** in the same turn, both players gain +1 more Resolve. It cannot lower Doom on a turn in which you launched a nuclear weapon.

**Creates the decision:** your secrets become currency. Every hidden fact is worth something to you as ambiguity and something as de-escalation. Revealing a Leviathan's position calms the world and makes it huntable.

**Countered by:** an opponent who never reciprocates (you disarm alone); Orca and Thresher acting on your revealed positions; a 1-HP target for anyone who wants the crisis to continue.

---

### 10.12.5 BROADCAST HOUSE — Emergency Broadcast and Foreign Press
*Inspiration:* CONELRAD and the Emergency Broadcast System; world opinion as a strategic factor (the neutron-bomb backlash of 1977–78).

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 5 | own land | — | 1 | no | — | — | 0 | 0 | — | C3 Propaganda Ministry |

**Signature — Bear Witness.** Whenever the opponent gains Infamy, you gain that much **Resolve** (maximum 4 per turn). If your Broadcast House is destroyed by a nuclear detonation, the opponent gains +2 Infamy (the world saw it), which this Broadcast House, being gone, does not convert.

**Creates the decision:** Infamy stops being a score-only penalty paid at turn 30. It becomes immediate Resolve for the victim, so a Collapse strategy built on dirty strikes refills the very bar it is draining. Silencing the station first costs Infamy too.

**Countered by:** clean warfare (Clean Design F5b, Battlefield-zone targets, no cities); a conventional raid (Lancer, Dragonfly-dropped Division) that captures it without Infamy; Ultimatum's Escalation Warrant.

---

### 10.12.6 RECONSTRUCTION CORPS — Civil Recovery Unit
*Inspiration:* Post-strike recovery planning (the US Federal Civil Defense Administration and the Soviet MPVO), and the reconstruction of Hiroshima.

| Cost | Built at | Move | HP | Hard | Range | Speed | Doom | Infamy | Class | Req. |
|---|---|---|---|---|---|---|---|---|---|---|
| 3 | Ground | 1 | 1 | no | adj. | — | 0 | 0 | — | C1 Fallout Shelters |

**Signature — Rebuild.** As its action, a Corps adjacent to a damaged friendly City restores **1 pop** (never above the City's starting pop), at most once per City per 3 turns, and only if neither the Corps nor the City is in fallout ≥1. Each pop restored gives its owner **+1 Resolve**. A Corps cannot enter fallout cells.

**Creates the decision:** countervalue damage is no longer permanent. A struck city can be partly restored in the long game, which forces the attacker to choose between re-striking (more Doom, more Infamy) and accepting a recovering enemy. The attacker's best answer is fallout, aimed by the wind, since it stops recovery.

**Countered by:** ground bursts upwind of cities (fallout blocks it); Salted Casings (permanent); conventional fire (1 HP); the Reaper.

---

## 10.13 Unit tiers and unlocks

### 10.13.1 Proposed new research nodes
These slot into the canon branches of §9. Costs are calibrated against the canon roots (40–60 RP).

| Node | Branch | Cost | Prereq. | Unlocks |
|---|---|---|---|---|
| **K8 Pentomic Doctrine** | Command & Doctrine | 40 | — | Quincunx |
| **K9 Operational Maneuver** | Command & Doctrine | 50 | K8 | Lancer |
| **I6 Combat Engineering** | Industry | 40 | — | Spade, Warden, Nightjar; with F2: Plowshare |
| **A7 Counter-Battery Radar** | Defense & Detection | 50 | — | Longbow, Hedgehog |
| **C5 Civil Militia** | Civil Defense | 30 | — | Levy (Rally to the Ruins) |
| **D7 Terminal Correlation** | Delivery | 70 | D2 | Lancet |
| **D8 Air Mobility** | Delivery | 40 | — | Dragonfly, Flattop |

### 10.13.2 Tiers
- **Tier 0** needs no research.
- **Tier 1** needs one root node.
- **Tier 2** needs a second-level node or two roots.
- **Tier 3** needs a capstone (third level or deeper, or two second-level nodes).

| Tier | Category | Unit | Requires |
|---|---|---|---|
| 0 | Tactical | Blunderbuss | — |
| 0 | Tactical | Talon | — (Airbase) |
| 0 | Theater | Jupiter | — |
| 0 | C3 | Lantern | — |
| 1 | Battlefield | Quincunx | K8 |
| 1 | Battlefield | Spade | I6 |
| 1 | Battlefield | Longbow | A7 |
| 1 | Battlefield | Levy | C5 |
| 1 | Battlefield | Dragonfly | D8 |
| 1 | Tactical | Lockbox | W1 |
| 1 | Tactical | Big Annie | W1 |
| 1 | Tactical | Nightjar | I6 |
| 1 | Tactical | Warden | I6 |
| 1 | Tactical | Hearthguard | K2 |
| 1 | Theater | Saber | D2 |
| 1 | Theater | Mirage | W6 |
| 1 | Theater | Ultimatum | K5 |
| 1 | Theater | Gryphon | D5 |
| 1 | Theater | Janus | K4 |
| 1 | Strategic | Ghost Train | D1 |
| 1 | Strategic | Albatross | D1 |
| 1 | Strategic | Wraith | D5 |
| 1 | Strategic | Nomad | D1 |
| 1 | Strategic | Behemoth | D3 |
| 1 | Strategic | Narwhal | D3 |
| 1 | Defense | Hornet | A2 |
| 1 | Defense | Hedgehog | A7 |
| 1 | Defense | Hercules | A1 |
| 1 | C3 | Eye | A1 |
| 1 | C3 | Backscatter | A1 |
| 1 | C3 | Mirror | K1 |
| 1 | C3 | Keyhouse | K1 |
| 1 | C3 | Potemkin Works | K4 |
| 1 | Naval | Orca, Thresher, Listening Line, Tether | A4 |
| 1 | Naval | Sea Ghost | D5 |
| 1 | Naval | Flattop | D8 |
| 1 | Civil | Deep Shelter, Reconstruction Corps | C1 |
| 1 | Civil | Yellowcake Pit | F1 |
| 1 | Civil | Grid Hub | I2 |
| 1 | Civil | Treaty Hall | K6 |
| 1 | Civil | Broadcast House | C3 |
| 2 | Battlefield | Lancer | K8 → K9 |
| 2 | Theater | Lancet | D2 → D7 |
| 2 | Defense | Spartan | A2 → A3 |
| 2 | Defense | Citadel Ring | A2 → A3 |
| 2 | Defense | Dense Pack | I2 → I5 |
| 2 | C3 | Herald | K1 → K3 |
| 2 | C3 | Gaslight | A1 → A5 |
| 2 | Strategic | Skipper | D1 → D4 |
| 2 | Exotic | Thunderbolt | D1 → D4 |
| 2 | Exotic | Skyfall | D3 → D6 |
| 2 | Exotic | Plowshare | F1 → F2, plus I6 |
| 3 | Exotic | Tsar | F1 → F2 → F4, plus W2 |
| 3 | Exotic | Excalibur | A2 → A3 → A6 |
| 3 | Exotic | Doomsday Machine | F1 → F2 → F4 → F5a, plus K1 → K3 |

**Doctrine signatures.** The exclusive pairs of §9 now steer each player's codex:
- **F5a Salted** opens the Doomsday Machine. **F5b Clean** pairs naturally with Hearthguard, Reaper and Broadcast House (clean war, Infamy weaponized against a dirty opponent).
- **C2a Evacuation** and **C2b Swiss Model** both pair with Deep Shelter, in different ways: Evacuation trades income for one turn of safety, while the Shelter trades income for permanent safety.

Because research is public (§9), a Lab racing toward K3 tells the enemy that a Herald is coming. A player heading down A5 is probably about to build a Gaslight.

---

## 10.14 The counter web

### 10.14.1 Design rule
Every piece must lose to at least one piece that it does not itself beat, and every major counter must itself be counterable. The web below is deliberately made of **loops**, so that no single composition dominates and the right build depends on the opponent's (public) research.

### 10.14.2 Rock-paper-scissors loops

**Loop A — The Pentomic dilemma (ground)**
> Massed Divisions → beat → Quincunx line (local strength) → beats → tactical artillery (Atomic Cannon, Blunderbuss, Lockbox: a W1 kills only one checker) → beats → massed Divisions (one shell, three dead).

**Loop B — The artillery duel**
> Longbow → beats → hidden-shell artillery (Atomic Cannon, Lockbox, Big Annie: counter-battery) → beats → Lancer breakthroughs (instant shells on the exploitation lane) → beats → Longbow (fast armor overruns soft static batteries, strength ≥2 versus a non-division wins automatically).
> Side-cycle: TEL → beats → Longbow (scoot away) → while Hedgehog → beats → TEL (boost snipe) → while Crockett → beats → Hedgehog (instant, not engageable).

**Loop C — The interception economy (silo war)**
> Hydra → beats → Hornet (splits land outside radius 1) → beats → Lancet (single real warhead into point defense, decoys useless) → beats → Dense Pack (one precise warhead per turn never triggers fratricide) → beats → Hydra (three warheads, two die).

**Loop D — The trigger game (standing orders)**
> Gaslight → beats → plain Launch on Warning (phantoms trip it: Doom and Infamy to the victim) → beats → Narwhal (a hair trigger still fires on the final step) → beats → Keyhouse confirmation (never confirmed in time) → beats → Gaslight (phantoms dissolve).
> Side-cycle: Ghost Train FLUSH defuses Gaslight (a phantom costs only tempo), but Halo beats Ghost Train (no warning, so it never flushes).

**Loop E — The deep (naval)**
> Orca → beats → Tether (a pinned boat is easy prey) → beats → Thresher (hunts the visible frigate) → beats → Orca (a depth bomb kills the trailer next to its quarry). All three prey on Leviathan, Behemoth, Narwhal and Sea Ghost, which beat everything on land.

**Loop F — The triad (strategic composition)**
> Bombers (Raven, Wraith, Albatross) → beat → ABM-heavy defense (ABM can't touch them) → which beats → missile-heavy offense (Spire, Hydra, Skipper) → which beats → SAM-heavy defense (SAM can't touch missiles) → which beats → bombers.
> Krakens, Gryphons and Skyfall slip under all of these, at a Doom and Infamy price; ASW and coastal SAM pickets close that gap.

**Loop G — The commons (escalation doctrine)**
> Doomsday Machine → beats → Heartland strategies (Hydra on cities, Nightjar on the Capital: +6 Doom each) → beats → Broadcast House turtles (strategic Collapse races outpace Infamy-to-Resolve) → beats → tactical "clean war" on the Front (Reaper and Hearthguard spam feeds the victim Resolve through Infamy, and Rally to the Ruins) → beats → Doomsday Machine (never touches the Heartland, so the machine is a 31-IP paperweight).

**Loop H — Ambiguity versus knowledge**
> Potemkin dummies and Saber garages → beat → counterforce warheads (wasted on fakes) → which beat → Recon screens (warheads kill Recon too, and it's cheaper to nuke a cluster than scout it) → which beat → dummies and garages (cheap truth).
> Treaty Hall is the cooperative exit from this loop: both players reveal and both gain.

### 10.14.3 Quick matrix: who answers what

| Threat | Hard counter | Soft counter | What the threat beats |
|---|---|---|---|
| Massed Divisions | Atomic Cannon, Reaper | Big Annie push, Warden | Quincunx, Levies |
| Quincunx | Massed Divisions | W2 air burst | Tactical artillery |
| Lancer | Instant artillery, Warden | Levies | Longbow, rear structures |
| Atomic Cannon / Lockbox | Longbow | Recon + fire | Massed Divisions |
| TEL | Hedgehog | SAM, Recon | Longbow, Annie |
| Nightjar | Recon sweep | Watchtower no-insert zones | Hardened structures (via ground burst) |
| Talon Laydown | Division disarm, SAM | evacuation | Hornet, ABM (not interceptable) |
| Lancet | Hornet, ABM (2 sure steps) | Launch on Warning | Dense Pack, Keyhouse |
| Mirage | Hornet | A5 Discrimination, Spartan | ABM charge economy |
| Janus | Keyhouse + ride-out | A5 Discrimination | Doom-reading, hair triggers |
| Gryphon / Skyfall | SAM and unit pickets | mobility | ABM, radar, Launch on Warning |
| Jupiter | Instant tactical strikes | the Trade | anything soft within 12 |
| Hydra | Dense Pack, Excalibur | SDI | Hornet, single ABM |
| Skipper | Hornet | Dense Pack | ABM placement |
| Narwhal | plain LoW, Hornet | Orca, Listening Line | Keyhouse, decapitation-sensitive builds |
| Behemoth | Orca, Thresher | Doom pressure | 2-charge batteries |
| Ghost Train | Halo, Narwhal | Gaslight harassment | Counterforce first strikes |
| Albatross | Genie, Hercules | land-turn timing | Fixed-geometry ABM |
| Wraith | Genie (twins too close) | layered SAM | Raven-tuned SAM picks |
| Gaslight | K1 PALs, Keyhouse | Ghost Train, Recon | Hair-trigger Spires, the Eye on WIRED |
| Eye (WIRED) | Gaslight, Brink | EMP on station | Halo surprise, hidden launchers |
| Herald | salami strikes (≤2 structures/turn) | Treaty pressure | decapitation, large counterforce |
| Dense Pack | Lancet, Thunderbolt | W3 on bunker | Hydra, Behemoth salvos |
| Citadel Ring | Decoys, Mirage | Gryphon | Capital strikes |
| Leviathan family | Orca, Thresher, Listening Line | Treaty reveals | everything on land |
| Doomsday Machine | Battlefield/Theater-only war | hardened strike (costly) | Heartland strategies |
| Thunderbolt | ground station strike, EMP | Keyhouse ride-out | Hardened silos (no Doom) |

---

## 10.15 Top 10 for v2

Ranked by **fun per unit of complexity**. Complexity means new rules, new UI and new code paths. Fun means new decisions per game. Every pick reuses an existing spine system (phantoms, Launch-on-Warning triggers, interception, Doom timing, Track) instead of adding a new one.

| Rank | Unit | Complexity | Why it earns its slot |
|---|---|---|---|
| **1** | **Gaslight** | Very low: the phantom-contact code exists (§4.2 Brink). Add one order and one trace roll. | It turns the Brink's random false alarm into a **weapon you aim**, and gives every player a reason to research K1, build Keyhouses or flush trains. It creates the single most dramatic moment in the game: *they* fire first, at nothing, and both players pay the Doom. |
| **2** | **Janus** | Very low: move the Doom payment from launch to reveal. | One line of rules breaks the Doom track's honesty. Every launch now has a hidden escalation cost, and Launch on Warning becomes a real gamble against a possibly conventional strike. The inference game reaches the commons itself. |
| **3** | **Hornet** | Low: auto-fire on the final step, with a payload check. | It is the first defense that makes decoys *bad* somewhere, which deepens the bluff game instead of ending it. It creates Loop C, and its silence ("it didn't fire, it was a decoy") is a lovely information leak. |
| **4** | **Ghost Train** | Low: a new response on the existing Warning trigger. | It gives the use-it-or-lose-it problem a third answer (move it). Players get a calmer doctrine, which makes the hair-trigger players' choice into a real choice rather than the default. |
| **5** | **Dense Pack** | Low: one check in the Impacts step. | It is the cleanest counter to the Hydra, which is currently the strongest first-strike piece. Turning counterforce into multi-turn sequencing generates the warning turns the whole game is built on. |
| **6** | **Lancet** | Low: a fixed 2-step flight and a full Track reveal. | The purest "time versus information" trade in the codex. With the Landing Class rule, it demonstrates the theater gray zone perfectly: the same missile is a front-line tool or a Launch-on-Warning trigger depending on its aim. |
| **7** | **Longbow** | Medium-low: a *Muzzle Flash* trigger and a conventional shot. | It brings standing orders down to the battlefield, gives the Atomic Cannon shell game a real price, and makes Shoot & Scoot matter. It also introduces the standing-order grammar (§10.2) with a cheap unit. |
| **8** | **Jupiter** | Low: a dismantle action, plus a both-players bonus check. | The game's first explicit **de-escalation piece**. The Cuban trade as a mechanic makes Armistice a live path and gives the Doom track a downward lever that requires cooperation. |
| **9** | **Talon (Laydown)** | Medium: a visible delayed token and a disarm rule. | Delivery that cannot be stopped but is fully telegraphed, which flips the usual hidden-target pattern. Disarming by standing on ground zero is a brilliant game of Chicken in miniature. |
| **10** | **Orca** | Medium: a hidden trail state and a pre-launch sink check. | The sea needs one predator for the Leviathan's "secure second strike" to be a decision rather than a fact. Its owner's uncertainty ("am I being trailed?") adds a hidden-information layer without new UI beyond one flag. |

**Ship alongside them:** the **Landing Class rule (§10.1)**. It is a rules change rather than a unit, and it is the cheapest way to give v1's TEL and Atomic Cannon the gray-zone tension the research identified. Rule 10.1b in particular needs no new UI: it reuses the Watchtower's Track zone.

**Honorable mentions:** Plowshare (spectacular, but it needs dynamic terrain), Doomsday Machine (thematically perfect, but needs careful Doom tuning near 90), and Narwhal (it completes Loop D, but needs a "below radar" rendering state).


# Chapter 11 — The Research Tree (Full)

> Expanded codex. Binding sources: `00_spine.md` §3–§9. Design inputs: `research/04_effects_and_research.md` (63-node draft and economy) and `research/03_doctrine_escalation.md` (doctrine, escalation, incidents).
> This chapter keeps every canon node from spine §9 with the same id, cost, prerequisite and effect. It extends the tree to **115 nodes in 8 branches** and adds the research rules that the larger tree needs.

---

## 11.0 Scope, canon notes and conventions

**Canon note: the count.** The §9 header says "38 nodes", but the list holds **41 entries** (F1–F5b = 6, W1–W6 = 6, D1–D6 = 6, A1–A6 = 6, I1–I5 = 5, C1–C4 incl. C2a/C2b = 5, K1–K7 = 7). This chapter keeps all 41 unchanged. Spine §9 should be corrected to read "41 nodes". Nothing here changes a canon effect. Where a new rule touches a canon node, a *Codex note* says how they interact.

**Branches (8).** Fissile **F**, Warhead Design **W**, Delivery **D**, Defense & Detection **A**, Industry & Economy **I**, Civil Defense **C**, Command & Doctrine **K**, and the new **Intelligence & Deception S** ("Shadow").

**Node entry format**

> **ID Name** · cost RP · Tier n · Prereq: … · Exclusive: … · Tags
> Rules text.

**Tags**

| Tag | Meaning |
|---|---|
| **[N]** | Plain numeric boost (capped at 15% of the tree; actual 11/115 = 9.6%) |
| **[R]** | Changes a rule or creates a new decision |
| **[O]** | Affects the opponent directly (espionage, sabotage, treaty, coercion) |
| **[S]** | Uses the signature mechanic: flight time, decoys, Launch on Warning, radar zones, phantoms |
| **[!]** | Alarm node: starting it notifies the opponent and pays them a Countermeasure Grant (§11.1.7) |
| **[C]** | Capstone (tier 5): defines a victory route or playstyle |
| **⟂** | Mutually exclusive: completing one permanently locks the other(s) |

**Canon wording kept.** "Hardened" means immune to air bursts (§5). "Special action" means a unit or structure spends its single order for the turn (§3.2). "Strategic missile" means ICBM / SLBM / MIRV / bomber, as in §3.3.

---

## 11.1 Research mechanics

### 11.1.1 RP economy

**Income (canon).** Lab +3 RP, Capital +1 RP, paid at step 1 (Income) into the current project. Labs in fallout ≥ 1, disabled (EMP, sabotage) or destroyed produce nothing that turn.

**Codex sources of RP**

| Source | Amount | Node |
|---|---|---|
| Research Universities | Labs +2 RP | I4 (canon) |
| Crash Program | 3 IP → 2 RP, at most 6 IP per turn (+4 RP) | I7 |
| Nuclear test | 10 × yield RP, or half underground (§11.1.4) | — |
| Industrial Espionage | +2 RP per Agent on an enemy Lab | S11 |
| Countermeasure Grant | +1 RP per turn (+2 vs capstones) while the opponent researches an alarm node | §11.1.7 |
| Blueprints | A copied node costs 50% (60% for stolen blueprints) | A7, S11 |

**Cost bands by tier**

| Tier | Cost | Gate (completed nodes needed, besides prerequisites) |
|---|---|---|
| 1 | 40–50 | — |
| 2 | 50–70 | — |
| 3 | 70–100 | 1 |
| 4 | 100–160 | 2 |
| 5 (capstone) | 150–180 | 3 |

**Overflow and switching.**
- RP beyond a node's cost carries into the next project.
- You may switch projects in Orders. The old project is **Shelved** and keeps its progress. You may hold only **one** shelved project. Shelving a second one discards the older shelved progress.

**Pacing reality check (important).** The canon economy is slow by design. From the archetype simulations (§11.11):

| Investment | RP per game (30 turns) | Nodes per game |
|---|---|---|
| Start only (1 Lab + Capital) | ~120 | 2 |
| 3 Labs | ~280 | 4–5 |
| 3 Labs + I4 | ~370–450 | 5–6 |
| 4–5 Labs + I4 + I7 Crash | ~550–800 | 7–10 |

So a player finishes **5–8 of 115 nodes** in a typical game. Each node is a choice of identity, and a **capstone is a commitment that arrives on turns 19–26**. Every Lab costs 8 IP that could have been 2⅔ Divisions. That trade between science and guns is the first strategic decision of the game.

### 11.1.2 One project at a time vs. parallel labs

- **Default (canon):** one project. All RP goes to it.
- **Parallel Programs (I8):** two projects, *Primary* and *Secondary*. In Orders, assign each Lab to one of them. Capital RP and Codex sources always go to the Primary. There is never a third project.
- **Why not freely parallel:** the tree's identity comes from commitment. Parallel research is a node that you buy, and its cost is a tier-2 slot.

### 11.1.3 Design reliability and fizzles

Each **design** has a public status, **Proven** or **Untested**.

| Design | Unlocked by | Status at game start |
|---|---|---|
| W1, W2, DECOY | — | Proven |
| W3 | F4 | — |
| Layer Cake (LC) | F9 | — |
| MIRV | W5 | — |
| Tsar (W4) | W8a | — |
| Pure Fusion (PF) | W13 | — |
| EMP burst | W4 | — |
| Neutron (Reaper) | W3 | — |
| Penetrator burst | W7 | — |
| Tritium-boosted W1 | F3 | — |
| Salted burst | F5a | — |

- **Untested** designs **fizzle 1/3 of the time** when detonated (roll at Impacts). Reactor-grade warheads (F10) fizzle 1/3 even when Proven, and 1/2 when Untested.
- **Fizzle results** (always revealed publicly as "FIZZLE"):

| Design | On a fizzle |
|---|---|
| W3, LC, Tsar, PF, boosted W1 | Detonates at yield 1, radius 0, ground burst. The W3 detonation Doom (+2) is not paid. |
| MIRV | Each RV rolls separately at 1/6. A failed RV does nothing. |
| EMP | No effect. |
| Neutron | Resolves as a plain W1 ground burst: structures are damaged and fallout falls, which spoils the capture. |
| Penetrator | Resolves as a normal ground burst of its yield. |
| Salted | Detonates unsalted. The +3 Doom and +3 Infamy for salting are not paid. |

- Launch Doom is **always** paid in full. A fizzle is still a launch.
- **Becoming Proven:** the design is Proven after (a) a Test (§11.1.4); (b) its first combat detonation that does not fizzle; or (c) *Stockpile Stewardship* (I11): pay 15 RP from your current project.
- **Inference:** design status is public, even under K4 Madman (which hides counts, not designs). "Red's W3 is untested, so that missile has a one-in-three chance of a dud" is legitimate table talk.

### 11.1.4 Nuclear testing

**Test** is a special action of any of your Labs. Remove one payload from your arsenal. You may make **at most 1 test per turn**. You cannot test while Headless.

| Mode | RP to current project | Doom | Infamy | Other |
|---|---|---|---|---|
| **Atmospheric** | 10 × yield (W1 10, W2 20, W3/MIRV 30, LC 25, Tsar 40, PF 20, DECOY 0) | +(yield + 1) | +1 | Counts as a detonation: Doom does not cool this turn. Proves the design. Detected by A7. |
| **Underground** | half, rounded down | +1 | 0 | Does not block cooling. Proves the design. Detected by A7, which learns the yield and design. |

- A test **is not a use**. It does not break the Taboo (§4.3 "first detonation" means on the board), it does not trip Launch on Warning, and it causes no city damage.
- Testing a design you have already Proven still pays RP. This is the "signalling test": it costs Doom and buys science and a message.
- **PTBT** forbids atmospheric tests and **CTBT** forbids all tests (§11.1.6).

### 11.1.5 Tech theft

1. **Seismic copy (A7).** When the opponent **detonates or tests** a design whose unlocking node you lack, you receive a **Blueprint** of that node. A Blueprint costs **50%** of the node. Its prerequisites are waived, but tier gating and exclusivity still apply: you cannot copy a node that is exclusive with one you hold, and copying it locks the partner. Copied designs start **Untested**.

| Observed event | Blueprint of |
|---|---|
| W3 detonation | F4 |
| MIRV split | W5 |
| EMP burst | W4 |
| Reaper kill | W3 |
| Salted burst | F5a |
| Clean burst (−1 fallout) | F5b |
| Halo detonation | D4 |
| Kraken | D6 |
| Penetrator | W7 |
| Layer Cake | F9 |
| Tsar | W8a |
| Boosted W1 | F3 |

   **Not copyable:** Pure Fusion (W13, no fission signature), every capstone, and every non-design node.
2. **Stolen blueprints (S11).** An Agent in an enemy Lab copies any node the opponent **completes**, at 60%.
3. **Blueprints are public.** The victim sees "Blue holds a Blueprint of F4". Blueprints never expire.
4. **Poisoned blueprint (S9a).** A Double Agent may hand over a *poisoned* Blueprint. The thief's design is Unreliable (fizzles 1/3 even when Proven) until the thief proves it by a Test.

### 11.1.6 Arms-control treaties

- **Proposing.** Proposing is a special action of the Capital, open to any player with no node needed. With K6 *Hotline* it is a free action. The proposal is public. The opponent accepts by writing **Accept** in their next Orders. The treaty takes effect at the next Income.
- **Effect.** For **both** players, the listed nodes are **locked**. They cannot be started, any progress on them is frozen, and their Blueprints cannot be used. **Doom drops immediately** by the rebate shown.
- **Limits.** At most 3 treaties may be in force. A player with I6c *Autarky* cannot propose or accept treaties.
- **Grandfathering.** If either player has already completed a locked node, the treaty may still be signed. The holder keeps the node but may not build its unit or structure while the treaty holds, and the rebate is halved.

| Treaty | Locks (both players) | Additional clause | Doom |
|---|---|---|---|
| **PTBT** (Partial Test Ban) | — | No atmospheric tests | −4 |
| **CTBT** (requires PTBT) | W13 | No tests at all | −5 |
| **ABM Treaty** | A3, A6, A8b, A13 | Each player keeps at most 2 ABM Batteries | −8 |
| **Outer Space Treaty** | D4, D12, S4 | — | −6 |
| **SALT** | W5, W12, D13 | Spire + Hydra count is frozen at its current number | −8 |
| **INF** | D2, D9 | No new TELs. Existing TELs are dismantled for a refund of 3 IP each. | −6 |
| **Seabed & Doomsday Ban** | D6, F5a, F11 | — | −10 |

- **Violation.** A player violates a treaty by **completing** a locked node or building a banned unit or structure. The violator gets +4 Infamy and +5 Doom, the opponent gets +3 Resolve, the treaty is void, and the violator cannot propose treaties for 5 turns.
- **Covert violation** is possible through S6 *Disinformation*: you research a locked node under a cover name. It is caught the moment the node completes, because completion is public. Cover buys time, never safety.
- **Withdrawal.** Withdrawal is a Capital special action. It costs +4 Doom at the announcement, gives no Infamy, and takes effect after 3 turns (the historical ABM notice period).

### 11.1.7 The security-dilemma notification rule

All research is public (canon). The Codex makes this precise.

1. **Public information.** At the start of each Orders phase, both players see the opponent's **current project(s)**, **RP invested**, **shelved project**, **completed nodes**, **Blueprints held**, and **design statuses**.
2. **Alarm nodes [!].** On the turn a player starts an alarm node, the opponent is notified: "*Window of vulnerability: Red has begun D13.*" The opponent then receives a **Countermeasure Grant** of +1 RP per turn (+2 if the alarm node is a capstone) until the node completes or is shelved. Shelving does not refund the grant.
3. **Canon anchor.** A6 SDI is the original alarm node, and its canon +1 RP/turn *is* the Countermeasure Grant. Grants do not stack: one alarm node in progress pays one grant.
4. **Cover programs.** S6 hides the true node and suppresses the alarm, unless the opponent has an Agent in your Lab or uses S1 option (b).
5. **Alarm list.** A6, W5, W8a, D4, D6, D9, D12, D13, F5a, F11, A13, C11, I12, K14a, S14.

### 11.1.8 New components introduced by this chapter

| Component | Node | Cost | HP | Visibility | Summary |
|---|---|---|---|---|---|
| Listening Post (structure) | S1 | 5 IP | 1 | public | SIGINT queries, Ghost Tracks |
| Agent (token) | S2 | 2 IP | — | hidden | Sits on an enemy structure |
| Dummy (unit) | S3 | 1 IP (Dummy Spire 3 IP) | 1 | mimics | Looks like a real unit |
| OTH Array (structure) | A9 | 6 IP | 1 | public | Sees every launch |
| Sentinel (AWACS unit) | A12 | 6 IP at Airbase | 1 | public | Mobile radar |
| Covert Reactor | F8 | 10 IP | 2 | hidden | Reactor that looks like an empty cell |
| Shadow Factory | I9 | 6 IP | 1 | hidden | +1 IP, builds ground units |
| Vault | C11 | 6 IP | — | hidden | Survival shelter |
| Doomsday Machine | F11 | 20 IP | 3, hardened | public | Fail-deadly device |
| Rail Spire | D7b | 10 IP | 1 | hidden | Mobile ICBM |

**Hidden structures** (Covert Reactor, Shadow Factory, Vault) are revealed by: Recon within 1, Satellite Recon (S4), an Agent on an adjacent structure, or any detonation that damages their cell.

---

## 11.2 Fissile (F) — 13 nodes

```
F10 Reactor-Grade Weapons      F6a Dual-Use Power ⟂ F6b Graphite Piles
F1 Breeder Reactors ─┬─ F2 Gas Centrifuges ─┬─ F4 Thermonuclear Staging ─┬─ F5a Salted ⟂ F5b Clean
                     │                      │                            │     └── F11 DOOMSDAY MACHINE [C]
                     │                      ├─ F8 Laser Enrichment       │
                     │                      ├─ F9 Layer Cake ············┘ (F4 costs −30 if F9 held)
                     │                      └─ (W5 MIRV Bus, with W1)
                     ├─ F3 Tritium Boosting
                     └─ F7 PUREX Reprocessing
```

> **F1 Breeder Reactors** · 40 · T1 · Prereq: — · Excl: — · **[N]** *(canon)*
> Reactors +1 Fissile.

> **F2 Gas Centrifuges** · 60 · T2 · Prereq: F1 · Excl: — · **[N]** *(canon)*
> W2 costs 1 Fissile less.

> **F3 Tritium Boosting** · 60 · T2 · Prereq: F1 · Excl: — · **[R]** *(canon)*
> Your W1 detonate at radius 1 (damage 1 on the ring).
> *Codex note:* this creates the "boosted W1" design, which starts Untested (§11.1.3).

> **F4 Thermonuclear Staging** · 100 · T3 · Prereq: F2 · Excl: — · **[R]** *(canon)*
> Unlocks W3 assembly.
> *Codex note:* if you hold F9, F4 costs 70.

> **F5a Salted Casings** · 80 · T3 · Prereq: F4 · Excl: ⟂ F5b · **[R][!]** *(canon)*
> You may choose *salted* on ground bursts (permanent fallout, +3 Infamy, +3 Doom).

> **F5b Clean Design** · 80 · T3 · Prereq: F4 · Excl: ⟂ F5a · **[R]** *(canon)*
> Your fallout is placed at −1 level, and your strikes on non-city targets never earn Infamy.

> **F6a Dual-Use Power Program** · 50 · T1 · Prereq: — · Excl: ⟂ F6b · **[R][O]**
> Each Reactor gets a secret **mode**, written in Orders:
> - *Power:* +2 IP, no Fissile.
> - *Weapons:* normal Fissile output.
>
> Your **Fissile stockpile is hidden** from the opponent. Your arsenal counts stay public unless you have K4. The opponent can no longer count your breakout. They see warheads appear, never the material behind them.

> **F6b Graphite Piles** · 40 · T1 · Prereq: — · Excl: ⟂ F6a · **[R]**
> - Reactors cost **6 IP** (not 10) and may be built on any land you own, including captured Front cells.
> - **Chernobyl clause:** a Reactor of yours destroyed by a nuclear detonation releases fallout 2 on its cell and fallout 1 on the next 2 cells downwind, and costs you 1 extra Resolve.
>
> Cheap material, hostage geography.

> **F7 PUREX Reprocessing** · 60 · T2 · Prereq: F1 · Excl: — · **[R]**
> Special action at a Reactor, **Recycle**: dismantle one payload in your arsenal and regain its full Fissile cost (the IP is lost). A DECOY recycles into 1 IP.
> The change in public arsenal counts is visible, so you can reshape your force mid-game ("two W1s became one W2"). This is also how a player disarms to stay inside SALT.

> **F8 Laser Enrichment (SILEX)** · 90 · T3 · Prereq: F2 · Excl: — · **[R][O]**
> - You may build **Covert Reactors**: 10 IP, 2 HP, hidden structures (§11.1.8).
> - A Covert Reactor produces Fissile even in fallout 1.
> - Its output does not appear in S1 option (b) reports. The opponent's estimate of your material is now always a lower bound.

> **F9 Layer Cake (Sloika)** · 70 · T2 · Prereq: F2 · Excl: — · **[R]**
> - Unlocks the **LC** payload: 3 Fissile + 3 IP. It deals damage as yield 3 but has **radius 1**. It may be ground burst only.
> - It does **not** count as W3 for the +2 detonation Doom, and the Hydra cannot carry it.
> - If you later research F4, F4 costs 70.
>
> An early heavy hitter for counterforce that is a dead end for city-busting.

> **F10 Reactor-Grade Weapons** · 40 · T1 · Prereq: — · Excl: — · **[R]**
> You may assemble W1 and W2 paying **2 IP in place of each Fissile**. Such warheads are **Unreliable**: they fizzle 1/3 even when the design is Proven. You track them secretly. The opponent sees an ordinary W1/W2 in your counts.
> Quantity over certainty, which turns every enemy interception decision into a gamble on a dud.

> **F11 THE DOOMSDAY MACHINE** · 150 · **T5** · Prereq: F5a · Excl: — · **[C][O][R][!]**
> Build the **Doomsday Machine**: 20 IP, 3 HP, hardened, in your home rows, one per game. Its existence and location are **public**, because a secret doomsday device deters no one. While it stands:
> - **(a) Fail-deadly.** If a nuclear detonation damages your Capital, an enemy Division enters your Capital, or your Resolve would fall to 0, **Doom becomes 100 (ESCHATON)**.
> - **(b) Strangelove Dividend.** At the end of each turn with Doom ≥ 50, the opponent loses 1 Resolve.
> - **(c) On completion:** +5 Doom, +3 Infamy.
> - **(d) EMP blinds it.** If the Machine is disabled by EMP, (a) does not apply that turn.
>
> **Victory route — Blackmail:** the opponent cannot win by Decapitation or Collapse until the Machine is destroyed. You win by Collapse through the Dividend or on Armistice score. **Counterplay:** ground bursts (it is hardened) and the EMP-then-decapitate window.

---

## 11.3 Warhead Design (W) — 14 nodes

```
W1 Miniaturization ─┬─ W4 EMP Optimization
                    ├─ W5 MIRV Bus (+F2) [!]
                    ├─ W7 Earth Penetrator
                    ├─ W8b Tactical Stockpile ⟂ W8a Big Bomb (F4) [!]
                    └─ W9 Atomic Demolition Infiltration
W2 Dial-a-Yield ─┬─ W11 Variable Fuzing
                 └─ W13 PURE FUSION (+I11) [C]
W3 Enhanced Radiation ── W10 Neutron Interceptor (+A2)
W6 Penetration Aids ─┬─ W12 Chaff Ghosts
                     └─ (D11 MaRV)
```

> **W1 Miniaturization** · 50 · T1 · Prereq: — · Excl: — · **[R]** *(canon)*
> Crockett range 3 (self-irradiation now only at range 3), and Atomic Cannon may load W2 shells.

> **W2 Dial-a-Yield** · 60 · T2 · Prereq: — · Excl: — · **[R]** *(canon)*
> At launch you may detonate any warhead at a lower yield, and the difference in Fissile is refunded.

> **W3 Enhanced Radiation** · 70 · T2 · Prereq: — · Excl: — · **[R]** *(canon)*
> Unlocks the Reaper.

> **W4 EMP Optimization** · 80 · T3 · Prereq: W1 · Excl: — · **[R]** *(canon)*
> Unlocks the EMP burst mode (W2+).

> **W5 MIRV Bus** · 120 · T4 · Prereq: W1 + F2 · Excl: — · **[R][!]** *(canon)*
> Unlocks the MIRV payload and the Hydra.

> **W6 Penetration Aids** · 70 · T2 · Prereq: — · Excl: — · **[R]** *(canon)*
> Each of your strategic missiles ignores the first successful interception against it.

> **W7 Earth Penetrator** · 80 · T3 · Prereq: W1 · Excl: — · **[R]**
> New burst mode, **Penetrator**, for W1/W2 delivered by Raven or Atomic Cannon.
> - Radius 0. Damage at ground zero = yield + 1, and it **ignores hardening**.
> - Fallout as a ground burst, +1 on the center cell.
>
> One W1 Penetrator kills a 2-HP Spire or Hydra. Counterforce without megatons, paid for in dirt.

> **W8a Big Bomb Doctrine (Tsar)** · 90 · T3 · Prereq: F4 · Excl: ⟂ W8b · **[R][!]**
> - Unlocks the **Tsar** payload: 7 Fissile + 5 IP, yield 4 (radius 3; air burst radius 4).
> - Only a Spire or Raven can carry it. Its launch costs +4 Doom over the launcher's normal cost, and its detonation costs +4 Doom (instead of the W3 +2).
> - Your Tsar count is **always public**, even under K4. Terror only works when it is seen.

> **W8b Tactical Stockpile Doctrine** · 60 · T2 · Prereq: W1 · Excl: ⟂ W8a · **[R]**
> You may assemble **T-W1**: 0 Fissile + 2 IP, yield 1.
> - Only Atomic Cannon, Sapper and Reaper can use it. A T-W1 can never ride a strategic missile, a TEL or a Raven.
> - T-W1s are counted separately in your public arsenal.
>
> The battlefield fights with cheap nukes while the strategic deterrent stays small and readable.

> **W9 Atomic Demolition Infiltration** · 60 · T2 · Prereq: W1 · Excl: — · **[R]**
> - Your Sappers are **hidden** while not adjacent to an enemy unit, even in enemy territory.
> - Their charge timer may be set from 0 to 5 turns.
> - A charge planted *on* an enemy structure's cell detonates as W1 ground burst +1 damage to that structure.

> **W10 Neutron Interceptor** · 80 · T3 · Prereq: W3 + A2 · Excl: — · **[R][S]**
> An ABM Battery may fire a **Neutron Intercept** instead of a charge. It consumes one W1 from your arsenal.
> - It **automatically destroys** one missile within radius, and Penetration Aids do not negate it.
> - It is a nuclear detonation over your own soil: +2 Doom. All units of yours within 1 of the intercept cell die.
> - Every Watchtower of yours within 3 of the intercept cell **is blinded until end of turn**: no Track and no Launch-on-Warning triggers from it.
>
> The perfect shot blinds you to the second wave.

> **W11 Variable Fuzing** · 70 · T2 · Prereq: W2 · Excl: — · **[R][S]**
> You choose the burst mode (ground / air / EMP / Penetrator) **at Impacts** instead of at launch, after interceptions, evacuations and dispersals are known.
> The defender can no longer infer the burst mode from your lane, because your aim stays undecided until the last cell.

> **W12 Chaff Ghosts** · 70 · T2 · Prereq: W6 · Excl: — · **[R][S]**
> When a Spire, Hydra or Leviathan launches, you may pay 1 IP to release a **Ghost twin**: a second token on any lane from the same launcher, at the same speed, with its own hidden "target".
> - The twin costs **half** the launcher's Doom, rounded up (the costly signal is discounted, not removed).
> - It is indistinguishable from a missile, trips Launch on Warning, may be intercepted (the charge is spent and the token is revealed as CHAFF), and fizzles on arrival.
> - Max 1 twin per launch. A5 identifies it as DECOY 1 step from impact.

> **W13 PURE FUSION** · 170 · **T5** · Prereq: W2 + I11 · Excl: — · **[C][R]**
> Unlocks the **PF** payload: 0 Fissile + 5 IP, yield 2.
> - **No fallout** in any burst mode.
> - **No soot:** cities damaged by PF add no Doom.
> - **No Infamy** for non-city targets.
> - Its tests cost 0 Doom and 0 Infamy and do not block cooling.
> - A7 and S11 cannot copy it, and your PF count is **always hidden**.
> - The Taboo (first detonation +3 Infamy) and launch Doom still apply.
>
> **Playstyle — Clean Warfighter:** nuclear fire becomes a routine tool of the ground war, which pushes for Decapitation without feeding the clock past the launch cost.

---

## 11.4 Delivery (D) — 14 nodes

```
D1 Solid Fuel ─┬─ D4 Fractional Orbital [!]
               ├─ D8 Depressed Trajectory
               └─ D12 Hypersonic Glide (+D11) [!]
D2 Extended-Range TEL ── D9 Forward Basing (Pershing) [!]
D3 Quiet Hulls ── D6 Doomsday Torpedo [!]
D5 Stand-off Cruise          D10 Airborne Alert
D7a Superhardened Silos ⟂ D7b Rail-Mobile Missiles
W6 Penetration Aids ── D11 MaRV ─┬─ D12
                                 └─ D13 SPLENDID FIRST STRIKE [C][!]
```

> **D1 Solid Fuel** · 50 · T1 · Prereq: — · Excl: — · **[N]** *(canon)*
> Spire/Hydra/Leviathan missiles +2 speed, and Spire reload becomes 1 turn.

> **D2 Extended-Range TEL** · 40 · T1 · Prereq: — · Excl: — · **[N]** *(canon)*
> TEL range 9, speed 4.

> **D3 Quiet Hulls** · 70 · T2 · Prereq: — · Excl: — · **[R]** *(canon)*
> Leviathan is detected only by adjacent units/radar.

> **D4 Fractional Orbital** · 110 · T4 · Prereq: D1 · Excl: — · **[R][S][!]** *(canon)*
> Unlocks the Halo launch mode.

> **D5 Stand-off Cruise** · 60 · T2 · Prereq: — · Excl: — · **[R]** *(canon)*
> Raven releases its payload 3 cells from the target. The final leg cannot be engaged by SAM or Genie.

> **D6 Doomsday Torpedo** · 130 · T4 · Prereq: D3 · Excl: — · **[R][!]** *(canon)*
> Unlocks the Kraken.

> **D7a Superhardened Silos** · 70 · T2 · Prereq: — · Excl: ⟂ D7b · **[R]**
> - Your Spires and Hydras take damage **only from detonations centered on their own cell** (ring damage ignored).
> - New ones cost +4 IP.
>
> Counterforce now needs a direct hit, preferably with a Penetrator, so the attacker spends 2 warheads per silo.

> **D7b Rail-Mobile Missiles** · 70 · T2 · Prereq: — · Excl: ⟂ D7a · **[R][S]**
> Your Spires may be built as **Rail Spires**: 10 IP, 1 HP, not hardened, **hidden** (§11.1.8).
> - A Rail Spire moves up to 2 cells per turn on owned land in your home rows. It cannot launch in a turn it moves.
> - Its standing order **does** fire after a move, from the new cell, on the new lane geometry.
> - It is revealed when it fires, or by Recon within 2, S4, or an Agent on an adjacent structure.

> **D8 Depressed Trajectory** · 80 · T3 · Prereq: D1 · Excl: — · **[R][S]**
> A Leviathan may launch **Depressed**: speed +3, range 8, and the token is **invisible until it enters an enemy radar coverage**. It appears there and trips Launch on Warning normally from that step.
> Flight time is cut, and so is the defender's interceptor decision window.

> **D9 Forward Basing (Pershing)** · 60 · T2 · Prereq: D2 · Excl: — · **[R][S][O][!]**
> A TEL standing within 2 of row 7 may fire a **Pershing**: strategic for ABM, Launch on Warning and Infamy purposes, range 8, speed 6, **+5 Doom**.
> **Crisis instability:** at the end of each turn in which you have a Pershing-capable TEL within 2 of the Front, Doom +1.

> **D10 Airborne Alert (Chrome Dome)** · 50 · T1 · Prereq: — · Excl: — · **[R][S]**
> Special action at an Airbase: a loaded Raven goes **aloft** over the Airbase.
> - Aloft it cannot be destroyed by strikes on the Airbase, only by SAM/Genie.
> - It may hold a **Launch-on-Warning standing order**. When the order fires, it launches as a Raven (Doom paid) and **may be recalled next turn** (refund 3 Doom, payload returned). It is the only reversible standing order in the game.
> - **Upkeep:** 1 IP per turn per aloft Raven.
> - **Broken Arrow:** while Doom ≥ 50, roll 1/6 per aloft Raven each turn. On a hit it crashes in your territory: payload lost, no detonation, +2 Doom.

> **D11 Maneuvering Reentry Vehicles (MaRV)** · 100 · T3 · Prereq: W6 · Excl: — · **[R][S]**
> Once per flight, at the start of any flight step, a strategic missile of yours may **Jink**: secretly move its target up to 2 cells.
> The defender's Watchtower *predicted impact zone* keeps showing the original zone, so your Track data becomes a lie. MaRV-equipped launches cost +1 Doom (declare it at launch).

> **D12 Hypersonic Glide Vehicle** · 130 · T4 · Prereq: D11 + D1 · Excl: — · **[R][S][!]**
> A Spire may launch a **Glide**: +8 Doom, speed 7, and it follows any king-step path (not lane-bound).
> - Intercept chance against it is halved.
> - It trips Launch on Warning only when it is within 2 cells of its target.
>
> A weapon designed to beat the reaction window.

> **D13 SPLENDID FIRST STRIKE** · 170 · **T5** · Prereq: D11 · Excl: — · **[C][O][R][!]**
> - **(a) Time-on-Target.** In one Orders phase per game, you may launch every strategic launcher you own as a single salvo, choosing each missile's speed (1 to its maximum) so that all impact on the same flight step. The opponent's Launch on Warning still triggers normally.
> - **(b) Disarmament Victory.** At the end of any turn, if the opponent controls **no Spire, Hydra, Leviathan, loaded Airbase, or Kraken**, while you control at least 2 strategic launchers and 2 arsenal warheads, the opponent capitulates. The check uses the *true* board, so hidden Leviathans count.
>
> **Victory route — Disarmament.** **Counterplay:** D3/D7b hidden forces, K3 Dead Hand, SALT (which locks D13).

---

## 11.5 Defense & Detection (A) — 14 nodes

```
A1 Phased Array ─┬─ A5 Decoy Discrimination
                 ├─ A9 Over-the-Horizon Radar
                 ├─ A10 Sensor Fusion ⟂ K10 Hair Trigger
                 └─ A12 Sentinel AWACS
A2 Hit-to-Kill ─┬─ A3 Layered Defense ─┬─ A6 SDI [!]
                │                      └─ A13 FUTILITY SHIELD (+A8a or A8b) [C][!]
                ├─ A8a Point Defense ⟂ A8b Area Defense
                └─ W10 Neutron Interceptor (+W3)
A4 ASW Network      A7 Seismic Monitoring      A11 Interceptor Squadrons
```

> **A1 Phased Array** · 50 · T1 · Prereq: — · Excl: — · **[N][S]** *(canon)*
> Watchtower radius +2.

> **A2 Hit-to-Kill** · 60 · T2 · Prereq: — · Excl: — · **[N]** *(canon)*
> Intercept chance 85%.

> **A3 Layered Defense** · 80 · T3 · Prereq: A2 · Excl: — · **[N]** *(canon)*
> ABM/SAM hold 3 charges and reload 1 every turn.

> **A4 ASW Network** · 60 · T2 · Prereq: — · Excl: — · **[R]** *(canon)*
> Recon, Watchtower and Leviathan detect subs (and Kraken) within 3.

> **A5 Decoy Discrimination** · 90 · T3 · Prereq: A1 · Excl: — · **[R][S]** *(canon)*
> Enemy missiles inside your radar coverage are revealed as *DECOY* or *REAL* (not yield) when 1 step from impact.
> *Codex note:* Chaff Ghosts (W12) and Ghost Tracks (S5) show as DECOY.

> **A6 Strategic Defense Initiative** · 160 · T4 · Prereq: A3 · Excl: — · **[R][O][!]** *(canon)*
> Each turn, one enemy ballistic missile is auto-intercepted (85%) on its launch step, anywhere. *When you begin this research, your opponent is notified and gains +1 RP per turn until it completes* (window of vulnerability).

> **A7 Seismic Monitoring Network** · 50 · T1 · Prereq: — · Excl: — · **[R][O]**
> You learn the yield, design and burst mode of every enemy detonation and test, underground included. You receive **Blueprints** as in §11.1.5.
> You also learn whether each enemy detonation was a FIZZLE because the design was Untested or because it was Unreliable (F10, S9a). This exposes reactor-grade stockpiles.

> **A8a Point Defense (Sprint)** · 70 · T2 · Prereq: A2 · Excl: ⟂ A8b · **[R][S]**
> Your ABM Batteries have radius 1. An assigned charge is **not committed until it fires**: you may assign one charge to several missiles, and it fires at the first of them to enter radius 1. The others are released.
> The battery becomes a silo-shield that cannot be wasted by spreading decoys across lanes, but it protects one point only.

> **A8b Area Defense (Spartan)** · 70 · T2 · Prereq: A2 · Excl: ⟂ A8a · **[R][S]**
> Your ABM Batteries have radius 4 and must roll at the **first** step a target is in range.
> - A successful intercept is exo-atmospheric. The payload is **not revealed**.
> - Every Watchtower of yours within 4 of the intercept loses coverage for the rest of the turn (radar blackout).

> **A9 Over-the-Horizon Radar** · 80 · T3 · Prereq: A1 · Excl: — · **[R][S]**
> Build an **OTH Array** (6 IP, 1 HP). It has no Launch-on-Warning coverage of its own.
> It reveals the **launcher and lane** of every enemy launch anywhere at the moment of launch: Halo, Depressed (D8) and Glide (D12) launches appear as "launched on lane X" even though their tokens stay hidden. They still cannot be assigned interceptors unless otherwise visible.

> **A10 Sensor Fusion (Dual Phenomenology)** · 60 · T2 · Prereq: A1 · Excl: ⟂ K10 · **[R][S]**
> A contact trips your standing orders only at a step where it is inside the coverage of **two** of your sensors: Watchtowers, Sentinels, or one sensor plus an OTH Array anywhere.
> Any phantom or Ghost Track that enters dual coverage is revealed as PHANTOM and removed.
> *Contrast with K1:* PAL ignores phantoms everywhere but trusts any real contact. Fusion filters real decoys too, but only where you have built overlap.

> **A11 Interceptor Squadrons** · 50 · T1 · Prereq: — · Excl: — · **[R]**
> Each Airbase gains 1 intercept charge per turn: radius 3, 70%, versus Ravens only. It **can** engage the stand-off final leg of D5. A Raven it shoots down reveals its payload.

> **A12 Sentinel (AWACS)** · 70 · T2 · Prereq: A1 · Excl: — · **[R][S]**
> Unlocks the **Sentinel**: 6 IP at an Airbase, flies (move 3), 1 HP.
> - It gives radar coverage of radius 3 around itself, which counts as a Watchtower for Track, Launch on Warning and sub detection (within 1).
> - It is shot down by an enemy SAM within 2 or a Genie patrol.
>
> Radar zones become mobile, so you can move your own trigger line.

> **A13 FUTILITY SHIELD** · 170 · **T5** · Prereq: A3 + (A8a or A8b) · Excl: — · **[C][O][R][!]**
> - Each **REAL** enemy strategic missile you intercept costs the opponent 1 Resolve and gives you +1 Resolve. Decoys and ghosts give nothing.
> - At the end of any turn in which nobody launched, all your ABM Batteries reload fully.
>
> **Victory route — Futility:** drive the opponent to Collapse by letting their arsenal break on your shield. **Counterplay:** Kraken and Halo (no interception), sabotage of batteries (S7), and the ABM Treaty.

---

## 11.6 Industry & Economy (I) — 14 nodes

```
I1 Automation ── I9 Shadow Factories
I2 Dispersed Industry ─┬─ I5 Hardened Bunkers
                       └─ I10 Reconstruction Engineering
I3 War Economy        I7 Crash Program
I4 Research Universities ─┬─ I8 Parallel Programs ─┐
                          └─ I11 Supercomputing ── (W13 Pure Fusion)
I6a Command Economy ⟂ I6b Market Economy ⟂ I6c Autarky ─┴─ I12 HEGEMONY [C][!]
```

> **I1 Automation** · 40 · T1 · Prereq: — · Excl: — · **[N]** *(canon)*
> Industry +1 IP.

> **I2 Dispersed Industry** · 60 · T2 · Prereq: — · Excl: — · **[N]** *(canon)*
> Industry and Labs +1 HP.

> **I3 War Economy** · 60 · T2 · Prereq: — · Excl: — · **[R]** *(canon)*
> +3 IP per turn while Doom ≥ 50, but −1 Resolve per turn while Doom ≥ 50.

> **I4 Research Universities** · 50 · T1 · Prereq: — · Excl: — · **[N]** *(canon)*
> Labs +2 RP.

> **I5 Hardened Bunkers** · 80 · T3 · Prereq: I2 · Excl: — · **[R]** *(canon)*
> Labs, Reactors and Industry become hardened (immune to air bursts).

> **I6a Command Economy** · 60 · T2 · Prereq: — · Excl: ⟂ I6b, I6c · **[R]**
> - Cities produce 0 IP. Each Industry produces +2 IP.
> - Once per turn you may **Requisition**: −1 Resolve, +4 IP.
>
> Your wealth concentrates in a few 2-HP targets. One W2 on an Industry pair is now a crippling strike.

> **I6b Market Economy** · 60 · T2 · Prereq: — · Excl: ⟂ I6a, I6c · **[R]**
> - While Doom < 50, each City produces +1 IP. While Doom ≥ 50, Cities produce 0 (capital flight).
> - Once per turn you may buy 1 RP for 2 IP.
>
> Prosperity depends on peace, so your opponent can tax you just by pushing the clock.

> **I6c Autarky** · 60 · T2 · Prereq: — · Excl: ⟂ I6a, I6b · **[R][O]**
> - Your structures in fallout 1 produce normally (only fallout ≥ 2 stops them).
> - Enemy Agents cannot be placed on your Industry or Reactors.
> - You may not propose or accept treaties.

> **I7 Crash Program (Manhattan Project)** · 50 · T1 · Prereq: — · Excl: — · **[R][O]**
> Free action in Orders: pay IP into your current project at **3 IP → 2 RP**, at most 6 IP per turn. Every payment is announced to the opponent: "Blue is crashing F4."

> **I8 Parallel Programs** · 70 · T2 · Prereq: I4 · Excl: — · **[R]**
> You may run **two** projects (§11.1.2). Assign each Lab in Orders.

> **I9 Shadow Factories** · 60 · T2 · Prereq: I1 · Excl: — · **[R]**
> - Build **Shadow Factories**: 6 IP, 1 HP, hidden structures.
> - Each produces +1 IP and can build ground units on an adjacent cell. They may be built on any land you own, including captured cells.
> - A unit built there appears hidden for its first turn.

> **I10 Reconstruction Engineering** · 60 · T2 · Prereq: I2 · Excl: — · **[R]**
> - A destroyed structure of yours leaves a **Ruin**.
> - Special action of an adjacent Division: **Rebuild** the Ruin for half its cost, rounded up. Cities return at pop 1, and a rebuilt City restores +1 Resolve.
> - A Division may instead **Clear** an adjacent crater (removed).

> **I11 Supercomputing (Stockpile Stewardship)** · 80 · T3 · Prereq: I4 · Excl: — · **[R]**
> - Pay 15 RP from your current project to make one design **Proven** without testing.
> - Your Labs are immune to EMP disabling.
> - This node is required for W13.

> **I12 HEGEMONY (Arsenal of Democracy)** · 170 · **T5** · Prereq: I8 + any I6 · Excl: — · **[C][O][R][!]**
> - **(a) Hegemony Victory.** At the end of each turn, if your income (IP + RP + 2 × Fissile) is at least **double** the opponent's and Doom < 60, place a Hegemony marker. Otherwise remove them all. On the 4th consecutive marker, the opponent sues for peace and you win.
> - **(b) Outspend.** Once per turn, pay 6 IP: the opponent's current project loses 10 RP (arms-race exhaustion). The opponent is notified.
>
> **Counterplay:** countervalue strikes on Industry, Brinkmanship (K5) to push Doom to 60, sabotage.

---

## 11.7 Civil Defense (C) — 13 nodes

```
C1 Fallout Shelters ─┬─ C4 Continuity of Government ── C11 THE REMNANT [C][!]
                     ├─ C7a Total Defense ⟂ C7b Open Society (C3)
                     ├─ C8 CONELRAD
                     └─ C10 Metro Shelters
C2a Evacuation Plans ⟂ C2b Swiss Model
C3 Propaganda Ministry ─┬─ C7b
                        └─ C9 Home Front
C5 Duck and Cover      C6 Radiological Defense
```

> **C1 Fallout Shelters** · 50 · T1 · Prereq: — · Excl: — · **[R]** *(canon)*
> Cities take −1 damage from every detonation (min 0), and fallout no longer stops city income.

> **C2a Evacuation Plans** · 60 · T2 · Prereq: — · Excl: ⟂ C2b · **[R]** *(canon)*
> The unit-less action *Evacuate* (one city per turn) halves its damage this turn, rounded down, but the city produces nothing for 2 turns.

> **C2b Swiss Model** · 60 · T2 · Prereq: — · Excl: ⟂ C2a · **[R]** *(canon)*
> All cities are hardened against air bursts.

> **C3 Propaganda Ministry** · 50 · T1 · Prereq: — · Excl: — · **[N]** *(canon)*
> +1 Resolve per turn while Doom < 50.

> **C4 Continuity of Government** · 90 · T3 · Prereq: C1 · Excl: — · **[R]** *(canon)*
> You never become Headless. If the capital falls, government moves instantly to your largest city.

> **C5 Duck and Cover** · 40 · T1 · Prereq: — · Excl: — · **[R]**
> A City that is **not** at ground zero of a detonation cannot be reduced below pop 1 by that detonation. Survivors keep the city capturable and scoring, so near misses stop being city kills.

> **C6 Radiological Defense (Kearny Meters)** · 50 · T1 · Prereq: — · Excl: — · **[R]**
> - Your Divisions may attack while in fallout 1.
> - The first time a Division of yours ends a turn in fallout ≥ 2, it survives and is marked **Dosed**. A Dosed Division dies the next time.
> - You see the exact decay timer of every fallout cell.

> **C7a Total Defense (Mobilization)** · 70 · T2 · Prereq: C1 · Excl: ⟂ C7b · **[R]**
> Once per City per game, when an enemy Division ends its move adjacent to one of your Cities, a free **Militia** Division appears in an empty cell adjacent to that City. Militia cannot leave your home rows.
> A citizen army turns Decapitation drives into slogs.

> **C7b Open Society** · 60 · T2 · Prereq: C3 · Excl: ⟂ C7a · **[R][O]**
> - Each time the opponent damages one of your Cities with a nuke, they gain +1 extra Infamy and you gain +1 Resolve (the rally effect).
> - **Free press:** your **build orders are public** at the end of resolution.

> **C8 CONELRAD (Emergency Broadcast)** · 60 · T2 · Prereq: C1 · Excl: — · **[R][S]**
> Each of your Cities that lies inside the Watchtower **predicted impact zone** of an incoming enemy strategic missile when it detonates takes −1 damage from it (sirens). This stacks with C1.
> Cities outside radar get no warning. Radar coverage becomes civil defense, and MaRV (D11) jinks defeat it.

> **C9 Home Front (Rationing)** · 60 · T2 · Prereq: C3 · Excl: — · **[R]**
> At Midnight Hour (Doom ≥ 75) you do not lose Resolve to panic. Instead, lose 1 IP per City per turn (0 IP stops the conversion, and panic resumes).

> **C10 Metro Shelters** · 100 · T3 · Prereq: C1 · Excl: — · **[R]**
> Your Capital and your Cities of pop ≥ 3 take damage only from detonations at ground zero on their own cell. Ring damage is ignored.

> **C11 THE REMNANT (Vault Program)** · 170 · **T5** · Prereq: C4 · Excl: — · **[C][O][R][!]**
> - Build **Vaults**: 6 IP, hidden, one per City cell.
> - **Remnant Victory:** if ESCHATON occurs, compare *sheltered population* (the current pop of each City holding an intact Vault). If yours is strictly greater **and the opponent does not hold C11**, you win a Remnant Victory. The game still records ESCHATON. If both hold C11, ESCHATON remains both-lose.
> - Completing C11: **+10 Doom** (the world sees one side planning to survive).
>
> **Playstyle — Survivalist:** the only player who might *want* the clock to strike, and the most dangerous destabilizer in the tree. This is deliberate: it is the MAD argument against shelters, made playable.

---

## 11.8 Command & Doctrine (K) — 17 nodes

```
K1 PAL ─┬─ K3 Dead Hand
        └─ K9 Petrov Protocol
K2 Flexible Response ── K8b Escalate-to-De-escalate
K8a No First Use ⟂ K8b ⟂ K8c Massive Retaliation
K4 Madman   K5 Brinkmanship   K11 War Plans   K12 Pentomic   K13 Demonstration Shot
K6 Hotline ── K14b DÉTENTE [C]                       ⟂
K7 Second-Strike + (D3 or D7b) ── K14a POWER TO HURT [C][!]
K10 Hair Trigger ⟂ A10 Sensor Fusion
```

> **K1 Permissive Action Links** · 40 · T1 · Prereq: — · Excl: — · **[R][S]** *(canon)*
> Your standing orders ignore phantom contacts.
> *Codex note:* Ghost Tracks (S5) are phantom contacts.

> **K2 Flexible Response** · 60 · T2 · Prereq: — · Excl: — · **[R]** *(canon)*
> Your tactical launches (Cannon, Crockett, TEL, Reaper, Sapper) cost −1 Doom.

> **K3 Dead Hand** · 100 · T3 · Prereq: K1 · Excl: — · **[R]** *(canon)*
> If you become Headless, *every* Spire, Hydra and Leviathan you own fires immediately at the enemy's highest-pop cities (or at its standing-order targets).

> **K4 Madman Doctrine** · 80 · T3 · Prereq: — · Excl: — · **[R][O]** *(canon)*
> Your arsenal counts become hidden from the opponent.

> **K5 Brinkmanship** · 70 · T2 · Prereq: — · Excl: — · **[R][O]** *(canon)*
> Special action once per turn, *Raise the Stakes*: +5 Doom, opponent −2 Resolve.

> **K6 Hotline** · 50 · T1 · Prereq: — · Excl: — · **[R]** *(canon)*
> If neither player launches this turn, Doom cools −8 instead of −3 and both players gain +1 Resolve.
> *Codex note:* also makes treaty proposals free actions (§11.1.6).

> **K7 Second-Strike Doctrine** · 70 · T2 · Prereq: — · Excl: — · **[R][S]** *(canon)*
> Leviathan and Spire may hold standing orders with the *Ride Out* trigger: they fire only after one of your structures is destroyed by a nuke. Decoys and phantoms can never trip it.

> **K8a No First Use Pledge** · 40 · T1 · Prereq: — · Excl: ⟂ K8b, K8c · **[R][O]**
> - While no nuclear detonation has occurred in the game, you gain +1 Resolve per turn.
> - The opponent's first nuclear detonation costs them **+3 extra Infamy**.
> - **Breaking the pledge** (you launch before any enemy detonation): +6 Infamy, −6 Resolve, and the node's effects end.

> **K8b Escalate to De-escalate** · 60 · T2 · Prereq: K2 · Excl: ⟂ K8a, K8c · **[R][O]**
> After you detonate a tactical weapon (Cannon, Crockett, TEL, Reaper, Sapper), the opponent must choose in their next Orders:
> - **Stand down:** make no nuclear launch that turn; or
> - **Refuse:** lose 3 Resolve.
>
> If they stand down, you both gain +1 Resolve. If they launch anyway, **you** lose 3 Resolve. This is the coercive nuclear shot, which backfires if called.

> **K8c Massive Retaliation** · 50 · T1 · Prereq: — · Excl: ⟂ K8a, K8b · **[R][O]**
> - In the turn after an enemy nuclear detonation damages any of your structures, each of your strategic launches costs −2 Doom (pre-authorized response).
> - If in that turn you launch **no** strategic missile, you lose 4 Resolve (credibility collapse).

> **K9 Petrov Protocol** · 50 · T2 · Prereq: K1 · Excl: — · **[R][S]**
> Your standing orders **do not fire** at a step where exactly **one** enemy strategic contact (real, decoy, ghost or phantom) is inside your radar coverage. With 2 or more contacts, they fire normally.
> A real first strike is never one missile, so a lone probe can no longer trigger you. A probe of two can.

> **K10 Hair Trigger (Launch Under Attack)** · 60 · T2 · Prereq: — · Excl: ⟂ A10 · **[R][S]**
> - Your Hydras and TELs may hold standing orders.
> - Any standing order may be set to **Hair**: it fires when **any** enemy missile enters your coverage, including TEL missiles and Ravens.
> - A Spire firing on Hair launches at +1 speed for its first turn.

> **K11 War Plans (SIOP)** · 70 · T2 · Prereq: — · Excl: — · **[R]**
> - In Orders you may write up to 2 sealed **War Plans**, each listing up to 4 launchers (any type) with targets and payloads.
> - Executing a plan is one Capital special action and launches all of its launchers, **even while Headless**.
> - Rewriting a plan costs 5 RP. A planned launch whose target is already destroyed still fires (overkill), and you cannot cancel it.

> **K12 Pentomic Reorganization** · 50 · T1 · Prereq: — · Excl: — · **[R]**
> A Division may take the **Disperse** stance as its action.
> - While Dispersed, it cannot attack and counts as 0 for adjacency strength.
> - It survives any detonation that would deal it exactly 1 damage.
>
> Massing wins fights and dispersal survives nukes. Now you choose per division, per turn.

> **K13 Demonstration Shot** · 50 · T1 · Prereq: — · Excl: — · **[R][O]**
> A strategic missile whose hidden target is a sea cell or an empty unowned cell refunds half its launch Doom at impact.
> The opponent loses 2 Resolve and must publicly reveal, for each of their silos, **whether** it holds a standing order (yes/no).

> **K14a POWER TO HURT (Hostage Doctrine)** · 180 · **T5** · Prereq: K7 + (D3 or D7b) · Excl: ⟂ K14b · **[C][O][R][!]**
> - A **Hostage** is an undamaged enemy City or Capital that is the target of an armed standing order held by a **secure** launcher: a hidden Leviathan, a hidden Rail Spire, an aloft Raven (D10), or any launcher on a K7 Ride-Out order.
> - You publicly mark Hostage cities, but not their launchers.
> - At the end of each turn with Doom ≥ 40, the opponent loses 1 Resolve per Hostage (the Capital counts 2), at most 4 per turn.
> - If you ever damage an enemy City with a nuke, this node stops working for the rest of the game. Leverage spent is leverage gone.
>
> **Victory route — Coercion** (Schelling): Collapse without striking a city.

> **K14b DÉTENTE (Grand Bargain)** · 180 · **T5** · Prereq: K6 · Excl: ⟂ K14a · **[C][O][R]**
> From turn 18 on, you may declare **Détente** in Orders if, at the end of the previous turn, all of these held:
> - Doom ≤ 20;
> - no nuclear detonation in the last 6 turns;
> - at least one treaty in force (or S10a Open Skies);
> - your Resolve > the opponent's.
>
> If the opponent makes **no nuclear launch** that turn, you win (Détente Victory). If they launch, Détente fails: they gain +4 Infamy and you gain +5 Resolve.
> **Victory route — Peace.** Chicken inverted: the only way to stop you is to be the one who shoots.

---

## 11.9 Intelligence & Deception (S) — 16 nodes (new branch)

**Agents (S2) in brief.** Placing an Agent is a Capital special action costing 2 IP, at most 1 per turn. Choose any enemy structure. The Agent token is hidden, and the opponent is *not* told it arrived. You may hold at most 3 Agents. An Agent is lost when its host is destroyed, captured or Swept.

**What an Agent reveals, by host** (at the start of each of your Orders phases)

| Host | You learn |
|---|---|
| Lab | The true current project, which defeats S6 |
| Spire / Hydra | Its standing order: trigger, target and payload |
| Industry | Last turn's builds, including hidden units |
| Airbase | The payload of each Raven launched from it |
| Reactor | Fissile stock and every Covert Reactor |
| Capital | Opponent Raven targets and treaty intentions (Capital requires S14) |

```
S1 SIGINT ─┬─ S2 HUMINT ─┬─ S6 Disinformation
           │             ├─ S7 Sabotage ── S14 FIFTH COLUMN [C][!]
           │             ├─ S11 Industrial Espionage
           │             └─ S13 Sleeper Network (+S8)
           ├─ S4 Satellite Recon
           └─ S5 Ghost Tracks
S3 Maskirovka ── S12 Noisemakers
S8 Counterintelligence ─┬─ S9a Double Agents ⟂ S9b The Purge
                        └─ S13
S10a Open Skies ⟂ S10b Iron Curtain
```

> **S1 Signals Intelligence** · 40 · T1 · Prereq: — · Excl: — · **[R][O]**
> Build **Listening Posts** (5 IP, 1 HP). At the start of Orders, each Listening Post answers one question of your choice:
> - **(a)** how many armed standing orders the opponent holds;
> - **(b)** the opponent's true current project, RP invested and Fissile stock;
> - **(c)** whether one named enemy Atomic Cannon holds a nuclear shell.

> **S2 HUMINT Network** · 60 · T2 · Prereq: S1 · Excl: — · **[R][O]**
> Unlocks **Agents** (see the table above).

> **S3 Maskirovka (Dummy Forces)** · 50 · T1 · Prereq: — · Excl: — · **[R][S]**
> Build **Dummies**: 1 IP each (a Dummy Spire costs 3 IP). Each looks to the opponent exactly like a Division, TEL, Atomic Cannon, Recon or Spire.
> - Dummies move as the imitated unit, cannot attack or launch, die to any damage, and count 0 for adjacency.
> - They are revealed by Recon only within 1 (not 2), by S4, or by an Agent.
> - A Dummy Spire draws warheads and can never be told apart from orbit.

> **S4 Satellite Reconnaissance** · 80 · T3 · Prereq: S1 · Excl: — · **[R][O]**
> Once per turn, choose a 3×3 land area. At the start of your next Orders, every hidden enemy unit, Dummy, hidden structure and Sapper charge in it is revealed to you.
> Satellites are blind in any turn in which an EMP burst occurred anywhere.

> **S5 Ghost Tracks (Electronic Warfare)** · 90 · T3 · Prereq: S1 · Excl: — · **[R][O][S]**
> Special action of a Listening Post, at most once every 3 turns: inject a **Ghost Track**, a phantom contact (§4.2) that starts in your home rows on a lane of your choice and flies at speed 5 toward the opponent.
> - Only the opponent sees it.
> - It can be assigned interceptors (charges are spent) and **trips standing orders**. If it does, the opponent pays the canon +2 Infamy for firing at nothing.
> - It vanishes at Impacts, revealed as PHANTOM.
> - Cost: +2 Doom when injected.
> - Defeated by K1, A10, A5 (shown as DECOY 1 step out) and K9 (if it is alone). An Agent in that Listening Post tells its owner the truth.

> **S6 Disinformation (Cover Programs)** · 60 · T2 · Prereq: S2 · Excl: — · **[R][O]**
> When you start a node, you may pay +10% of its cost to run it under **Cover**. The opponent is shown another same-tier node you have not completed.
> - The alarm notification and Countermeasure Grant are suppressed.
> - The truth appears on completion ("cover program exposed"), or earlier to an Agent in your Lab or S1 option (b).

> **S7 Sabotage** · 90 · T3 · Prereq: S2 · Excl: — · **[R][O][S]**
> Special action of an Agent, consuming it. Its host suffers:

> | Host | Effect |
> |---|---|
> | Industry, Lab, Reactor, Airbase | Produces / launches nothing for 2 turns |
> | ABM / SAM | Loses all charges |
> | Watchtower | No coverage this turn |
> | Spire / Hydra | Its next launch is a **Dud**: it detonates as DECOY, the payload is lost, and the owner pays Doom. The owner is not told. If the next launch is a Launch-on-Warning, it fires a dud. |

> Each sabotage except a Dud is revealed at resolution, and you gain +1 Infamy.

> **S8 Counterintelligence** · 50 · T1 · Prereq: — · Excl: — · **[R][O]**
> - You always know **how many** enemy Agents are on your structures.
> - Special action of your Capital once per turn, **Sweep** one structure: any Agent there is removed, and the opponent loses 1 Resolve.

> **S9a Double Agents** · 70 · T2 · Prereq: S8 · Excl: ⟂ S9b · **[R][O]**
> A Swept Agent may be **Turned** instead of removed. It stays, the opponent is not told, and each turn **you write what it reports**: false standing orders, false projects, false Fissile.
> A Turned Agent cannot Sabotage, but it can hand over a **poisoned Blueprint** (§11.1.5).

> **S9b The Purge** · 70 · T2 · Prereq: S8 · Excl: ⟂ S9a · **[R][O]**
> - Each Sweep covers the chosen structure and all structures adjacent to it.
> - Each Agent caught costs the opponent 2 Resolve.
> - Your Labs produce −1 RP each (paranoia stifles science).

> **S10a Open Skies** · 60 · T2 · Prereq: — · Excl: ⟂ S10b · **[R][O]**
> Propose Open Skies as a free action. If the opponent accepts in their next Orders:
> - all hidden land units and structures of **both** players are revealed at the start of each turn (subs excepted);
> - Doom −8 immediately;
> - both players gain +1 Resolve per turn while Doom < 50.
>
> If declined, you gain +2 Resolve. Open Skies ends permanently if either player builds a hidden structure or unit, and the builder gains +3 Infamy. It counts as a treaty for K14b.

> **S10b Iron Curtain** · 60 · T2 · Prereq: — · Excl: ⟂ S10a · **[R][O]**
> - Enemy Recon in your home rows reveals only within 1.
> - Enemy Satellite areas over your home rows are 2×2.
> - Your RP invested is hidden (only the node name shows).
> - **Paranoia:** at the Brink (Doom ≥ 50), the phantom contact always appears on **your** side.

> **S11 Industrial Espionage** · 70 · T2 · Prereq: S2 · Excl: — · **[R][O]**
> - Each Agent on an enemy Lab moves RP: you gain +2 RP, they lose 1 RP, per turn.
> - When the opponent **completes** a node while you have an Agent on any of their Labs, you receive a **stolen Blueprint** at 60% (§11.1.5).

> **S12 Noisemakers** · 60 · T2 · Prereq: S3 · Excl: — · **[R][S]**
> Each Leviathan carries 2 **Noisemakers**. Special action: place one on a sea cell within 3. The opponent sees it as a **detected Leviathan**.
> - It moves 2 per turn as you direct and lasts 3 turns.
> - It is revealed when attacked or when adjacent to an enemy unit.
> - Kraken may also deploy them.

> **S13 Sleeper Network** · 100 · T4 · Prereq: S2 + S8 · Excl: — · **[R][O]**
> - Your Agents survive Sweeps on a 1/2 roll.
> - When an Agent's host is destroyed, the Agent moves to an adjacent enemy structure instead of being lost.
> - You may hold 4 Agents.

> **S14 FIFTH COLUMN (Regime Change)** · 180 · **T5** · Prereq: S7 · Excl: — · **[C][O][R][!]**
> - Agents may be placed on the **enemy Capital**, and you may hold up to 5 Agents.
> - **Coup:** a Capital special action, usable if at the end of the previous turn you had an Agent on the enemy Capital **and** on 3 other enemy structures, and the opponent's Resolve ≤ 10. Roll d6 + your Agent count − the number of S8/S9a/S9b/S13 nodes the opponent holds.
>   - **On 8+:** the government falls, the opponent surrenders, and you win (Coup Victory). This bypasses "a Headless player cannot surrender".
>   - **Otherwise:** all your Agents are lost, you gain +4 Infamy, and the opponent gains +5 Resolve.
>
> **Victory route — Subversion.** **Counterplay:** S8 and its children, keeping Resolve above 10, and destroying the Listening Posts and Capital that feed the network.

---

## 11.10 Tree audit

### 11.10.1 Counts

| Branch | Canon | New | Total | Capstones |
|---|---|---|---|---|
| F Fissile | 6 | 7 | 13 | F11 |
| W Warhead Design | 6 | 8 | 14 | W13 |
| D Delivery | 6 | 8 | 14 | D13 |
| A Defense & Detection | 6 | 8 | 14 | A13 |
| I Industry & Economy | 5 | 9 | 14 | I12 |
| C Civil Defense | 5 | 8 | 13 | C11 |
| K Command & Doctrine | 7 | 10 | 17 | K14a, K14b |
| S Intelligence & Deception | 0 | 16 | 16 | S14 |
| **Total** | **41** | **74** | **115** | **9** |

- **Plain numeric [N]:** 11 nodes, all of them canon: F1, F2, D1, D2, A1, A2, A3, I1, I2, I4, C3. That is **9.6%**, under the 15% cap, and **no new node is a plain boost**.
- **Exclusive forks (13):**
  1. F5a ⟂ F5b
  2. F6a ⟂ F6b
  3. W8a ⟂ W8b
  4. D7a ⟂ D7b
  5. A8a ⟂ A8b
  6. A10 ⟂ K10 (cross-branch: trust the sensors vs trust the trigger)
  7. I6a ⟂ I6b ⟂ I6c (triad)
  8. C2a ⟂ C2b
  9. C7a ⟂ C7b
  10. K8a ⟂ K8b ⟂ K8c (triad)
  11. K14a ⟂ K14b
  12. S9a ⟂ S9b
  13. S10a ⟂ S10b
- **Opponent-affecting [O] (35):** F6a, F8, F11, D9, D13, A6, A7, A13, I6c, I7, I12, C7b, C11, K4, K5, K8a, K8b, K8c, K13, K14a, K14b, S1, S2, S4, S5, S6, S7, S8, S9a, S9b, S10a, S10b, S11, S13, S14.
- **Signature-mechanic [S] (27):** W10, W11, W12, D4, D7b, D8, D9, D10, D11, D12, A1, A5, A8a, A8b, A9, A10, A12, C8, K1, K7, K9, K10, S3, S5, S7, S12, and the D13 Time-on-Target salvo.
- **Non-weapon coverage:**

| Area | Nodes |
|---|---|
| Cities | C1, C2a/b, C5, C8, C10, I6a/b, I10 |
| Labs | I4, I8, I11, S9b, S11 |
| Reactors | F1, F6a/b, F7, F8 |
| Industry | I1, I2, I5, I6, I9 |
| Divisions | K12, C6, C7a, I10 |
| Sensors | A1, A5, A9, A10, A12, S1, S4 |
| Command | C4, K3, K11, S14 |
| Doom / Infamy / Resolve | K5, K6, K8a–c, K13, K14a/b, C3, C7b, C9, S5, S10a |

### 11.10.2 Capstones: nine routes

| Capstone | Route | Win condition | Primary counter |
|---|---|---|---|
| F11 Doomsday Machine | **Blackmail** | Collapse via Strangelove Dividend; immune to Decapitation and Collapse | Ground burst or EMP the Machine; Seabed Ban |
| W13 Pure Fusion | **Clean Warfighter** | Decapitation through cheap clean fire | CTBT; Point Defense; K8a Infamy trap |
| D13 Splendid First Strike | **Disarmament** | Opponent has no strategic launchers | Hidden forces (D3, D7b), Dead Hand, SALT |
| A13 Futility Shield | **Futility** | Collapse by intercepting the enemy's arsenal | Kraken, Halo, Sabotage, ABM Treaty |
| I12 Hegemony | **Economic** | 4 turns at 2× income | Push Doom ≥ 60, strike Industry |
| C11 The Remnant | **Survivalist** | Win *through* ESCHATON | Take C11 too; strike Vault cities |
| K14a Power to Hurt | **Coercion** | Collapse without hitting a city | ASW (A4), S4, Sweeps that expose launchers |
| K14b Détente | **Peace** | Declared peace that nobody breaks | Brinkmanship; be willing to launch (and pay Infamy) |
| S14 Fifth Column | **Subversion** | Coup at Resolve ≤ 10 | Counterintelligence, high Resolve |

### 11.10.3 Signature-mechanic interaction web

A probe missile meets each defensive posture differently.

| Attacker tool → / Defender posture ↓ | Lone decoy | Chaff twin (W12) | Ghost Track (S5) | Brink phantom | Depressed / Glide |
|---|---|---|---|---|---|
| **No node** | Trips Launch on Warning | Trips | Trips (+2 Infamy to defender) | Trips | Trips late |
| **K1 PAL** | Trips | Trips | Ignored | Ignored | Trips late |
| **K9 Petrov** | Ignored if alone | Never alone (twin = 2 contacts) → trips | Ignored if alone | Ignored if alone | Trips if paired |
| **A10 Fusion** | Trips only in overlap | Trips only in overlap | Revealed in overlap | Revealed in overlap | Trips in overlap |
| **K7 Ride Out** | Never | Never | Never | Never | Fires after damage |
| **K10 Hair** | Trips | Trips | Trips | Trips | Trips (any type) |

**Design intent.** Every defensive doctrine has an attacker answer, and every answer costs Doom, IP or a node. Chaff exists to beat Petrov, Petrov exists to beat ghosts and phantoms, and Fusion beats both but needs overlapping radar that the opponent can Sabotage.

---

## 11.11 Archetype research paths

The simulation assumes canon income: Lab +3, Capital +1. Labs are built from turn 1 at 8 IP each, and a structure produces from the next turn's Income. "RP/t" is income per turn. "Σ" is cumulative RP.

### 11.11.1 Fortress (Defense + Civil): "they cannot touch us"

**Builds:** 3 extra Labs by turn 3 (4 total), ABM Batteries every few turns.

| Turns | RP/t | Σ | Completes |
|---|---|---|---|
| 1 | 4 | 4 | — |
| 2 | 7 | 11 | — |
| 3 | 10 | 21 | — |
| 4–6 | 13 | 60 | **I4** Research Universities (T6) |
| 7–9 | 21 | 123 | **A2** Hit-to-Kill (T9) |
| 10–11 | 21 | 165 | **C1** Fallout Shelters (T11) |
| 12–15 | 21 | 249 | **A3** Layered Defense (T15) |
| 16–18 | 21 | 312 | **A8a** Point Defense (T18) |
| 19–26 | 21 | 480 | **A13 FUTILITY SHIELD** (T26) — alarm: opponent +2 RP/t from T19 |

**Plan.** Point Defense around silos and Capital, C1 for cities, then bleed the opponent's Resolve with every real missile they waste.
**Weak to:** Kraken and Halo (no interception). S7 Sabotage on batteries. **ABM Treaty** proposals: refusing a −8 Doom deal while Doom is high looks terrible, and accepting kills the path. Chaff (W12) and MaRV (D11) to dilute charges. And Hegemony, because Fortress spends its IP on batteries rather than industry.

### 11.11.2 First-Striker (Delivery + Warhead): "win the first five minutes"

**Builds:** 3 extra Labs (4 total), 2 Spires, and **two atmospheric W2 tests** (T12 and T17, +20 RP each, +3 Doom and +1 Infamy each).

| Turns | RP/t | Σ | Completes |
|---|---|---|---|
| 1–3 | 4 / 7 / 10 | 21 | — |
| 4–6 | 13 | 60 | **I4** (T6) |
| 7–9 | 21 | 123 | **W6** Penetration Aids (T9) |
| 10–11 | 21 | 165 | — |
| 12 | 41 (test) | 206 | **D1** Solid Fuel (T12) |
| 13–16 | 21 | 290 | **D11** MaRV (T16) |
| 17 | 41 (test) | 331 | — |
| 18–23 | 21 | 457 | **D13 SPLENDID FIRST STRIKE** (T23) — alarm from T17 |

**Plan.** PenAids and MaRV make each warhead count, then a Time-on-Target salvo removes every launcher in one step.
**Weak to:** hidden second strike (D3 Leviathans, D7b Rail Spires, S12 Noisemakers make the target set unknowable), K3 Dead Hand, A8a Point Defense (charges cannot be baited off), **SALT** (locks D13), and Doom. Two tests plus the salvo put the First-Striker at the Brink before the shot.

### 11.11.3 Shadow War (Intelligence & Deception): "never fire a shot"

**Builds:** 3 extra Labs, 2 Listening Posts, Agents every turn from T12, and Dummy Spires.

| Turns | RP/t | Σ | Completes |
|---|---|---|---|
| 1–6 | 4 → 13 | 60 | **I4** (T6) |
| 7–8 | 21 | 102 | **S1** SIGINT (T8) |
| 9–11 | 21 | 165 | **S2** HUMINT (T11) |
| 12–13 | 21 | 207 | **S3** Maskirovka (T13) |
| 14–17 | 21 | 291 | **S7** Sabotage (T17) |
| 18–26 | 21 | 480 | **S14 FIFTH COLUMN** (T26) — alarm from T18 unless run under S6 cover |

**Plan.** Agents on Spires reveal standing orders, so you know exactly which probe trips what. Duds neuter their Launch on Warning. Dummies soak strikes. Then the Coup at Resolve ≤ 10, which pairs naturally with K5 Brinkmanship from a partner path.
**Weak to:** S8 / S9b Purge (each catch costs Resolve *and* the Coup roll). Early raw aggression, since the Shadow player has the fewest real units. Players who keep Resolve high (C3, K6). And the Coup failure, which gives +5 Resolve to the target and resets the network.

### 11.11.4 Industrial Juggernaut (Industry & Economy): "outbuild the apocalypse"

**Builds:** 4 extra Labs by T4 (5 total, 32 IP, so very few Divisions before turn 6).

| Turns | RP/t | Σ | Completes |
|---|---|---|---|
| 1–4 | 4 / 7 / 10 / 13 | 34 | — |
| 5 | 16 | 50 | **I4** (T5) |
| 6–7 | 26 | 102 | **I7** Crash Program (T7) |
| 8–9 | 30 (crash) | 162 | **I1** Automation (T9) |
| 10–11 | 30 | 222 | **I6b** Market Economy (T11) |
| 12–13 | 30 | 282 | **I8** Parallel Programs (T13) |
| 14–19 | 30 | 462 | **I12 HEGEMONY** (T19); win possible at T23 |

**Plan.** The fastest capstone in the tree. Keep Doom below 50 (Market) and below 60 (Hegemony), and Outspend the opponent's own capstone.
**Weak to:** **Brinkmanship** (K5: two Raise the Stakes and the Market crashes), countervalue strikes on its Industry, an early Decapitation rush against its thin army, and S7 / S11 Agents on its many Labs.

### 11.11.5 Deterrence Purist (Doctrine): "nobody has to die"

**Builds:** 2 extra Labs, Leviathans, a Hotline-driven treaty programme.

| Turns | RP/t | Σ | Completes |
|---|---|---|---|
| 1–6 | 4 → 10 | 51 | **I4** (T6) |
| 7–10 | 16 | 115 | **K6** Hotline (T10); propose PTBT free, T11 |
| 11–12 | 16 | 147 | **K8a** No First Use (T12) |
| 13–15 | 16 | 195 | **K1** PAL (T15) |
| 16–26 | 16 | 371 | **K14b DÉTENTE** (T26); declare T27 |

**Plan.** NFU makes any opponent detonation costly. The Hotline drives Doom down. The PTBT plus another treaty satisfies Détente's treaty clause. Then the opponent must choose between letting you win and shooting first.
**Weak to:** **Brinkmanship** (Doom > 20 blocks Détente), **K8b Escalate-to-De-escalate**, which forces Resolve bleed while NFU forbids an answer, Splendid First Strike (its Leviathans are its only answer), and a Fifth Column opponent, though high Resolve blunts it. Its RP total is the lowest of the five, which is the price of Doom-friendly play with few Labs.

### 11.11.6 Counter matrix (who beats whom)

| ↓ attacker / defender → | Fortress | First-Striker | Shadow | Juggernaut | Purist |
|---|---|---|---|---|---|
| **Fortress** | — | strong (A8a) | weak | weak | even |
| **First-Striker** | weak | — | even | strong | strong |
| **Shadow** | strong (Sabotage ABMs) | strong (Duds) | — | even | even |
| **Juggernaut** | strong (Outspend) | weak | even | — | strong |
| **Purist** | even | weak | weak | weak (needs K5) | — |

---

## 11.12 v2 implementation priority

Ranking = **Fun × 2 − Complexity** (both on 1–5). Engine dependencies are listed so that work can be batched. Prerequisite engine work: the reliability/fizzle system and the Test action (§11.1.3–4) are about 1 day of work and unlock W-branch tuning.

| Rank | Node | Fun | Cx | Score | Why first | Engine work |
|---|---|---|---|---|---|---|
| 1 | **K9 Petrov Protocol** | 5 | 1 | 9 | One-line rule that changes every probe decision | Count contacts in coverage per flight step |
| 2 | **S5 Ghost Tracks** | 5 | 2 | 8 | Player-controlled phantoms. Reuses Brink phantom code | Listening Post structure, phantom spawn API |
| 3 | **D10 Airborne Alert** | 5 | 2 | 8 | The only recallable Launch on Warning; pure signature | Raven state "aloft", standing order on Raven |
| 4 | **S3 Maskirovka** | 5 | 2 | 8 | Dummies are Stratego for silos | Per-viewer unit type masking |
| 5 | **K14b Détente** | 5 | 2 | 8 | A peace victory that makes the *aggressor* sweat | Condition check, declaration order |
| 6 | **W11 Variable Fuzing** | 4 | 1 | 7 | Moves one choice to Impacts | Burst mode chosen at impact |
| 7 | **K13 Demonstration Shot** | 4 | 1 | 7 | Coercive signalling with an info payoff | Target-type refund, reveal flags |
| 8 | **K12 Pentomic** | 4 | 1 | 7 | Brings Pillar 3 into the ground war | Division stance flag |
| 9 | **S7 Sabotage** (+S2 Agents) | 5 | 3 | 7 | Dud Launch on Warning is the best story in the tree | Agent tokens, hidden host effects |
| 10 | **A7 Seismic + Blueprints** | 4 | 2 | 6 | Tech theft makes testing and using weapons a giveaway | Blueprint cost modifier, design map |
| 11 | **W12 Chaff Ghosts** | 4 | 2 | 6 | The answer to Petrov; cheapened bluffing | Twin token with half Doom |
| 12 | **A8a / A8b fork** | 4 | 2 | 6 | First real defensive doctrine choice | Deferred charge commit; blackout |
| 13 | **W10 Neutron Interceptor** | 4 | 2 | 6 | Perfect shot vs blinding yourself | Self-blind radar, friendly fire |
| 14 | **D7b Rail-Mobile** | 4 | 3 | 5 | A hidden mobile deterrent; feeds K14a | Hidden structure movement |
| 15 | **C8 CONELRAD** | 3 | 1 | 5 | Makes radar zones protect cities | Predicted-zone lookup at impact |

**Deliberately deferred:** the capstones F11, C11 and S14 are heavy and swing games; ship them after telemetry on Doom curves. Also deferred are I6 (triad economics needs balance passes) and treaties beyond PTBT/ABM (start with 2 to test the lock UI).

---

*End of Chapter 11.*


# Chapter 12 — World Systems & Expansion Modules

> Expanded codex. Everything here is **optional, modular, and subordinate to the Spine (§0–9)**.
> Each module states exactly which spine step it hooks into. Where a module changes a spine rule, the text says **OVERRIDES §x** explicitly; otherwise the spine rule stands unchanged.
> Sources: `research/03` (doctrine, ladder, incidents, dead hand), `research/05` (Chicken, Blotto, commitment, Brink), `research/01/02/04` (units, effects, winter).

---

## 12.0 Module Conventions

### 12.0.1 Where modules plug into the turn

The spine turn (§3) gains two optional sub-steps and nothing else:

| Step | Spine | Module hooks |
|---|---|---|
| 1 | Income | Alert upkeep (12.3), Treaty dividends (12.6), Refugee upkeep (12.9) |
| **1.5** | *(new)* **Parley** | Hotline offers, Ultimatums, Stand-Down, Commitments, Treaties (12.6). Doctrine change (12.1). |
| 2 | Orders | Alert change, Letters (12.5), Exercise tokens (12.3) are written here, secretly |
| 3.0 | *(new)* **Posture reveal** | Alert changes and Exercise tokens are revealed simultaneously, before missile commands |
| 3.1–3.6 | Resolution | Firebreak checks (12.2) after every detonation; Letter triggers (12.5) checked at the same moments as Launch on Warning |
| 3.7 | Environment | Incident draws (12.4), Soot effects (12.9), Firebreak floors applied to cooling (12.2) |

### 12.0.2 New shared quantities introduced by modules

| Track | Owner | Range | Start | Visible | Introduced by |
|---|---|---|---|---|---|
| **Credibility** | per player | 0–10 | 5 | Public | Doctrine, Diplomacy, Letters |
| **Alert (DEFCON)** | per player | 5 → 1 | 4 | Public (Exercises excepted) | 12.3 |
| **Firebreak state** | shared | 0–4 | 0 | Public | 12.2 |
| **Soot** | shared | 0–30 | 0 | Public | 12.9 |
| **Prestige** | per player | 0–40 | 0 | Public | Cold War mode only (12.10) |

### 12.0.3 Credibility (the common currency of commitment)

Credibility measures whether the world believes your threats. It is only ever changed by modules.

- **Gains:** honouring a commitment (+1), declining-to-mirror an Alert raise (the *Perroots option*, +1), having a Hotline offer refused (+1, max once per 3 turns), an Ultimatum complied with (+1).
- **Losses:** breaking Doctrine (−3 to −5, per card), failing to enforce an Ultimatum (−3), breaking a Treaty (−4), failing a public Red Line (−4) or a private one (−2).
- **Bands:**
  - **Iron Word (8–10):** your refused-and-enforced Ultimatums cost the refuser an extra −3 Resolve; your refused Stand-Down offers give the refuser +1 Infamy.
  - **Normal (3–7):** no modifier.
  - **Paper Tiger (0–2):** you cannot issue Ultimatums or Red Lines; your Doctrine Card *benefit* is suspended (its restriction still binds).
- **Armistice:** add **(Credibility − 5)** to your final score (range −5…+5). (Additive to §7; does not override it.)

### 12.0.4 Arsenal-count interpretation (clarification used throughout)

Arsenal counts (§4.1) are **unrevealed** counts: a payload leaves the public count only when it is *revealed* (impact, interception, decoy fizzle). Launching does **not** decrement the visible count, otherwise launches would leak payload identity. Builds increment the visible count publicly. All counting math in Chapters 12–13 assumes this.

---

## 12.1 Doctrine Cards

### 12.1.1 Procedure

1. **Setup:** each player secretly selects 1 Doctrine Card from the 10 below. Both are revealed simultaneously at the start of turn 1, step 3.0.
2. **Change:** during Parley, only while Doom < 25 and Firebreak state ≤ 1. Costs **2 Credibility**; the new card is public and takes effect next turn. A player may change Doctrine at most twice per game.
3. **Breaking:** an action that violates your card's *Restriction* is legal; the engine resolves it, then applies the card's *Breach* penalty and flips the card to **Discredited** (no benefit, no restriction) for the rest of the game, unless the card says otherwise.
4. **Synergy with Research:** Doctrine Cards are declarations; research nodes (K2 Flexible Response, K4 Madman Doctrine, etc.) are capabilities. A card and a node with the same name stack as stated on the card.

### 12.1.2 The cards

#### D1 — NO FIRST USE
- **Benefit:** +2 Credibility on reveal. **Retaliation Licence:** if the opponent breaks the Taboo (Firebreak I), for the next 3 turns your nuclear detonations earn **no Infamy** except the per-city +2 (§4.3), and you immediately gain +3 Resolve (world sympathy).
- **Restriction:** you may not cause the game's first nuclear detonation. Your standing orders may use only the *Ride Out* trigger (K7) or Letters (12.5) until Firebreak I is crossed by the opponent. A Launch-on-Warning order armed while holding NFU is a breach the moment it fires before Taboo.
- **Breach:** −4 Credibility, +4 Infamy (in addition to the spine's +3 Taboo), opponent +3 Resolve. Card flips to Discredited.
- **Tell / design intent:** strongest for a player ahead conventionally (§6 ground war). "A luxury afforded to the strong."

#### D2 — MASSIVE RETALIATION
- **Benefit:** Spire costs **8 IP** (not 10). **The Threat:** any nuclear detonation by the opponent that damages a unit or structure *in your home rows* costs them **+5 Doom** on top of normal costs.
- **Restriction:** (a) If the opponent damages anything of yours with a nuclear detonation, you **must** launch at least one *real* warhead on a strategic delivery (Spire, Hydra, Leviathan, Raven) at a target in the opponent's home rows within the next 2 turns. (b) Your tactical launches (Cannon shell, Crockett, TEL, Reaper, Sapper) cost **+1 Doom** (no graduated options).
- **Breach (fail to retaliate):** −5 Credibility, opponent gains **Called Bluff**: +4 Resolve and the Threat surcharge ends permanently. No Infamy.
- **Tell:** cheap and loud; collapses the first time someone salami-slices beneath it.

#### D3 — FLEXIBLE RESPONSE
- **Benefit:** once per turn, one tactical launch costs −1 Doom (stacks with K2 for −2, minimum 1). Raven recall refunds **4** Doom (not 3).
- **Restriction:** (a) **Upkeep of options:** at the end of each turn you must own ≥ 4 Divisions **and** ≥ 1 tactical nuclear delivery unit (loaded Cannon, Crockett, TEL, Reaper, or a Sapper with a planted or ready charge). Each turn you fail: −1 Credibility (not a breach). (b) You may not launch more than 2 strategic missiles in a single turn (LoW launches count).
- **Breach (3+ strategic launches in one turn):** −3 Credibility, +1 Infamy.
- **Synergy:** with K2 researched, the Raven refund becomes 5 and the upkeep requirement drops to 3 Divisions.

#### D4 — ESCALATE TO DE-ESCALATE
- **Benefit:** **Coercive Shot.** The first time you cause a nuclear detonation that damages **only units** (no structures, no cities), at the next Parley the opponent must either **offer a Stand-Down** (12.6) or lose **4 Resolve**. If they offer and you accept, Doom −8 immediately (respecting the firebreak floor).
- **Restriction:** (a) After your Coercive Shot, if the opponent answers with a nuclear detonation of equal or higher yield within 2 turns, you lose 4 Resolve (the bluff is called). (b) You may not damage a city or capital until the opponent has damaged one of yours.
- **Breach (strike a city first):** −4 Credibility, +3 Infamy.
- **Tell:** the most dangerous card at the table; it *wants* Firebreak I.

#### D5 — MINIMUM DETERRENCE
- **Benefit:** Leviathans cost **9 IP** and cannot be detected by Watchtowers (only Recon, ASW research, or Incidents). Your city strikes earn −1 Infamy each (minimum +1).
- **Restriction:** never own more than **3 strategic launchers** (Spire + Hydra + Leviathan); never research W5 MIRV Bus, A6 SDI, or D4 Fractional Orbital; never hold more than **6 real warhead units** (W1 = 1, W2 = 2, W3 = 3, MIRV = 3).
- **Breach:** −3 Credibility, +2 Infamy.

#### D6 — LAUNCH-ON-WARNING POSTURE
- **Benefit:** Spires, Hydras **and Leviathans** may hold LoW orders; setting a standing order is a *free* action (does not consume the unit's action). Your Watchtowers count +1 radius **for LoW triggering only** (not Track or sub detection).
- **Restriction:** (a) You may not research K1 PAL. (b) From turn 3 on you must keep ≥ 1 armed LoW order at all times. (c) The Brink phantom roll (§4.2) applies to you from **Doom ≥ 40** (not 50).
- **Breach:** each turn ending with zero armed LoW orders: −2 Credibility (no flip; the card stays and keeps biting).
- **Tell:** "Fire the first time anything moves." Deterrence by hair trigger.

#### D7 — MADMAN
- **Benefit:** **Unhinged Ultimatums:** when an Ultimatum you issue is refused, the refuser loses **2 Resolve immediately**, whether or not you enforce it, and your failure to enforce costs only −1 Credibility. You may refuse any Hotline or Stand-Down offer with no Credibility gain to the offerer.
- **Restriction:** you may never *offer* Stand-Down, Hotline pacts, or Treaties, nor accept an Armistice-by-agreement. At Doom ≥ 75 your panic loss is **2 Resolve/turn** (not 1). Opponent compliance with your Ultimatums never earns you Credibility ("can't promise restraint").
- **Breach (offer anything conciliatory):** −5 Credibility, card flips.
- **Synergy:** with K4 Madman Doctrine researched, your Decoys cost **3 IP** (not 2), a deliberate tax on uncountable bluffing (see 13.6 watch-list).

#### D8 — DAMAGE LIMITATION (Counterforce)
- **Benefit:** nuclear damage you deal to Spires, Hydras, Airbases, ABM Batteries, SAM Sites and Watchtowers **never earns Infamy** (including Taboo's +3 if your first detonation hits only such targets), and your ground bursts deal **+1 damage at distance 0** to hardened targets.
- **Restriction:** no nuclear damage to cities or capital until the opponent has damaged one of yours.
- **Breach:** −4 Credibility, +3 Infamy.

#### D9 — ASSURED DESTRUCTION (Hostage Doctrine)
- **Benefit:** every nuclear strike the opponent makes on **your** Spire, Hydra or Leviathan costs them +2 Doom (counterforce is declared destabilizing). At Armistice, +1 score per enemy city with pop ≥ 2 that lies on a lane of one of your surviving Leviathans or Spires (hostages held).
- **Restriction:** you may not nuclear-strike enemy strategic launchers. You must own ≥ 1 Leviathan from turn 6 on (−1 Credibility per turn without, not a breach).
- **Breach (counterforce strike):** −3 Credibility, +1 Infamy.

#### D10 — CALCULATED AMBIGUITY
- **Benefit:** you pick **two** Doctrine Cards secretly; the public sees only "Ambiguity." No restriction binds you while ambiguous. Once, during any Parley, you may **Clarify**: reveal one of the two as your real doctrine, *provided you have not yet violated its restriction*. It then applies fully (benefit and restriction) for the rest of the game.
- **Cost:** start at Credibility 3 (not 5). You cannot issue Ultimatums or Red Lines until you Clarify.
- **Breach:** if you never Clarify by turn 15, −3 Credibility at turn 15.

---

## 12.2 The Escalation Ladder: Firebreaks on Doom

Doom (§4.2) measures *how much* risk is accumulated. Firebreaks measure *which qualitative lines* have been crossed. They never close: a crossed firebreak permanently raises the **Doom floor** (the value cooling cannot go below) and changes the rules.

**Escalator:** the player whose detonation (or launch, for Spasm) first satisfies a firebreak trigger. If both satisfy it in the same resolution step, **both** are Escalators and both pay.

| # | Firebreak | Trigger (first time in the game) | Escalator pays | Global, permanent effects |
|---|---|---|---|---|
| 0 | **Peace** | — | — | Doom floor 0. Cooling −3 (§4.2). |
| I | **TABOO** | Any nuclear detonation (W1+, EMP included; decoys and phantoms never count) | +3 Infamy (this *is* the spine's "Taboo broken", not additional) | Doom floor **10**. Incident draws +1 per turn (if 12.4 in use). **Demonstration Shot** loses its discount (below). |
| II | **CENTRAL SANCTUARY** | A nuclear detonation on any cell of the *victim's* home rows (Blue 8–14, Red 0–6), or nuclear damage to any structure | +2 Infamy | Doom floor **25**. Cooling becomes **−2**. Victim gains a 2-turn Retaliation Licence (their detonations in the Escalator's home rows earn no Infamy except per-city). |
| III | **CITY LINE** | Any city or capital loses ≥ 1 pop to a nuclear effect | +4 Infamy (in addition to §4.3 per-city +2) | Doom floor **40**. Cooling becomes **−1**. Both players −2 Resolve immediately (shock). Soot track activates (12.9). K6 Hotline bonus cooling becomes −5 (not −8). |
| IV | **SPASM** | Doom ≥ 90 at the end of any turn, **or** one player launches ≥ 4 strategic missiles (Spire, Hydra, Leviathan, Raven, Halo, Kraken; LoW and Letter launches count) in one turn | +2 Infamy (if triggered by a 4-launch turn; if triggered by Doom ≥ 90, both players +2) | Doom floor **80**. No cooling. Hotline, Stand-Down, Treaties disabled. Ravens cannot be recalled. Every armed standing order **re-arms automatically** after reload. Each turn in which *any* launch occurs: Doom +2 extra. **Exit:** two consecutive turns with no launch by anyone end Spasm (state returns to III but the floor stays 80). |

**Firebreak order is not forced.** A first detonation on a city crosses I, II and III in the same step; the Escalator pays 3 + 2 + 4 = 9 Infamy plus +2 per city (§4.3). That is the price of skipping rungs.

**Demonstration Shot** (verb available at Peace): a launch whose hidden target is a sea cell, or a land cell with no unit or structure within 2. It crosses Taboo, but the Escalator's Taboo Infamy is **+1** instead of +3. At the next Parley the opponent must choose: lower their Alert by 1 step toward 5, or lose 3 Resolve. After Firebreak I a demonstration is just a launch.

**Why it works:** Doom is a fluid; firebreaks are ratchets. Players can buy back Doom with quiet turns, but never back below the floor of the lines they crossed. Each firebreak also makes cooling weaker, so the *rate* of de-escalation falls as the war deepens: −3, −2, −1, 0.

---

## 12.3 Alert Levels (per-player DEFCON)

**Change rule:** during Orders, a player may move their Alert **one step toward 1** or **any number of steps toward 5**. Changes reveal at step 3.0. Start: Alert 4 (Cold War mode: 5).

| Alert | Name | Permissions | Upkeep (step 1) | Incident draws |
|---|---|---|---|---|
| 5 | **Fade Out** | No standing orders. Spire/Hydra/Leviathan/Raven may launch only if you were at ≤ 4 at the **start** of this turn. | Income **+1 IP** | 0 |
| 4 | **Double Take** | Standing orders only with *Ride Out* (K7) trigger or Letters. All launches legal. | 0 | 0 |
| 3 | **Round House** | **Launch-on-Warning orders may be armed** (OVERRIDES §8 Spire note: without this module the Spire may hold LoW at any time). | 1 IP | 1 |
| 2 | **Fast Pace** | Spire reload −1 turn (min 1). **Airborne Alert:** one Raven may orbit over own territory; it cannot be destroyed on the Airbase and its launch Doom is paid only when it leaves own territory. | 2 IP | 1, +1 if opponent is at ≤ 2 |
| 1 | **Cocked Pistol** | All standing orders re-arm automatically after reload. ABM/SAM max charges +1. | 3 IP and −1 RP | 2 |

Additional rules:
- **Mirror Pressure / Perroots option.** If the opponent moved toward 1 this turn and you do *not* move toward 1 next turn, gain +1 Credibility and remove the top card of the Incident deck unseen (once per 3 turns).
- **Exercise.** During Orders you may place a face-down Exercise token. For this turn your displayed Alert is 1 step lower than your true Alert; you gain none of the permissions. The opponent immediately draws 1 Incident card at step 3.0. Exercises in consecutive turns give the opponent +1 Credibility each time (provocation).
- **Cocked Pistol tax:** at Alert 1, Doom +1 at the end of each turn per player at Alert 1.

---

## 12.4 The Incident Deck

### 12.4.1 Procedure
- **Deck:** 40 cards, shuffled at setup. Reshuffle the discard when empty.
- **Draws:** at step 3.7, each player draws per their Alert (12.3). Without the Alert module: 0 at Doom < 25, 1 at 25–49, 2 at ≥ 50. +1 per player after Firebreak I.
- **Visibility:** **Public** cards are shown to both. **Private** cards are shown only to the drawer. **Hidden** cards are resolved by the engine and shown to nobody until they resolve (then revealed in the log) — this preserves phantom ambiguity in the digital game. In tabletop, the opponent holds Hidden cards face-down and resolves them as a referee.
- **Timing:** unless stated, effects apply **during the next turn's resolution**.
- **Coexistence:** the spine's Brink phantom roll (30% at Doom ≥ 50) remains in force; Incidents are additional.
- **Rock the Boat:** with K5 Brinkmanship, "Raise the Stakes" may instead shuffle 2 extra *Sunlight on High Cloud* cards into the deck (no Doom), opponent −2 Resolve.

### 12.4.2 Card list (23 types, 40 cards)

| # | Card | Qty | Vis. | Effect |
|---|---|---|---|---|
| 1 | **Quiet Night** | 10 | Public | No effect. |
| 2 | **Sunlight on High Cloud** (Petrov) | 2 | Hidden | One phantom contact enters the drawer's radar coverage on a random lane. **Petrov Check:** if it is the only enemy strategic contact in flight, each of the drawer's armed LoW orders holds fire on a d6 roll of 1–3. (No check under D6 LoW Posture.) |
| 3 | **Training Tape** | 1 | Hidden | **5 phantom contacts** appear on lanes through the drawer's capital zone. No Petrov Check (it looks like a real first strike). K1 PAL ignores them. |
| 4 | **Moonrise over the Array** | 2 | Hidden | One phantom contact at the edge of the drawer's largest-radius Watchtower. With A5 Decoy Discrimination it is revealed as non-real 1 step before "impact." |
| 5 | **Sounding Rocket** | 1 | Public (announced as "unidentified launch") | A neutral rocket appears on row 7 heading for a random player's home rows. **Both** players' standing orders treat it as an enemy contact. It fizzles at the end of flight. Each LoW it trips earns its owner the §4.3 +2 Infamy. |
| 6 | **Satellite Glitch** | 2 | Private | One random Watchtower of the drawer gives no coverage, no Track and no LoW triggering next turn. The opponent is not told. |
| 7 | **Solar Storm** | 1 | Public | All radar for both players is offline next turn: no Track, no LoW triggers, no sub detection by radar. Recon still sees. |
| 8 | **Rogue Commander** | 2 | Public on trigger | Only if Firebreak ≥ II or Doom ≥ 50: one of the drawer's loaded Atomic Cannons or Crocketts fires its nuke at the nearest enemy unit in range at step 3.2. It is the drawer's launch for Doom, Infamy and firebreaks. No eligible unit: no effect. |
| 9 | **Broken Arrow** | 2 | Public | The drawer loses 1 real warhead (lowest yield) from the arsenal; Doom +1. If a drawer Raven is in flight it crashes instead: payload revealed, fallout 1 on its cell if real. |
| 10 | **Autumn Forge** (Able Archer) | 1 | Public | The drawer's opponent is running a large exercise. At the next Parley, the drawer must either raise Alert 1 step (free) or take the Perroots option (+1 Credibility, remove top deck card unseen). If the drawer raises, the opponent draws 1 extra Incident next turn. |
| 11 | **Defector** | 2 | Private | Drawer chooses one: see one enemy standing order (target + payload), the cell of one enemy Leviathan, which enemy Cannon holds a shell, or one enemy Letter's trigger. |
| 12 | **Mole in the Lab** | 1 | Private / public loss | Drawer +10 RP to current research; opponent −10 RP progress (the opponent sees the loss, not the cause). |
| 13 | **Leaked War Plan** | 1 | Public | One random armed standing order of the drawer is revealed to the opponent (target and burst; payload stays hidden). |
| 14 | **Arkhipov's Veto** | 1 | Public | Next turn the drawer's Leviathan standing orders and Letters cannot fire; Leviathans launch only by explicit order. |
| 15 | **Stray Bomber** | 1 | Public | If the drawer has a Raven in flight, it drifts 1 cell toward the nearest enemy radar coverage and counts as entering it (may trip LoW). Otherwise no effect. |
| 16 | **Accidental Arming** | 1 | Hidden | One random unarmed Spire of the drawer gains a LoW order at a random legal target with its best available payload for next turn only. Revealed in the log after resolution. |
| 17 | **Hotline Breakthrough** | 2 | Public | Doom −5 now (respecting the firebreak floor). Both players +1 Resolve. |
| 18 | **Peace March** | 1 | Public | If the drawer did not launch this turn: +2 Resolve. If they did: +1 Infamy. |
| 19 | **Reactor Scram** | 1 | Public | A random Reactor of the drawer produces no Fissile for 2 turns. At Doom ≥ 50, fallout 1 on its cell. |
| 20 | **Spy Plane Down** | 1 | Public | The drawer's Recon nearest the Front is destroyed; drawer +1 Infamy; opponent +1 Credibility. No Recon: no effect. |
| 21 | **Fishing Trawler** | 1 | Private | Reveals to the drawer the nearest enemy Leviathan or Kraken to the drawer's coast for 1 turn. |
| 22 | **Bear at the Fence** | 1 | Public | One random ABM Battery of the drawer has 0 charges next turn (sabotage alarm). |
| 23 | **Hot Mic** | 1 | Public | The drawer's next Parley message is automatically a **Public Commitment** (12.6) if it names a trigger and response. |
| 24 | **Intelligence Overestimate** | 1 | Hidden | For 3 turns the drawer's view of the opponent's arsenal shows +1 W2 that does not exist (the "missile gap"). Revealed at postgame. |

(10 + 30 action cards = 40. Non-Quiet density 75%: about 1 meaningful event per 1.33 draws.)

---

## 12.5 Dead Hand & Letters of Last Resort

### 12.5.1 Letters
- **Components:** each player has **4 Letter slots**. A Letter is a sealed pair: one **Trigger** + one **Order**, or a Trigger + **BLANK** order (the bluff).
- **Writing:** during Orders, costs 1 IP per Letter (BLANKs cost the same). Each Letter is attached **publicly** to one strategic launcher (Spire, Hydra, Leviathan, or a Raven on its Airbase): a sealed-envelope icon is visible on the piece. A launcher holds at most 1 Letter.
- **Cost of commitment:** a lettered launcher may still fire normally, but doing so **voids** its Letter (discarded unrevealed). It may not hold a LoW order while lettered.
- **Triggers** (8, iconographic):
  1. **Headless** (your capital at 0 HP).
  2. **Capital Struck** (capital takes ≥ 1 nuclear damage).
  3. **Cities Burn (N)** (your total city pop lost to nukes reaches N; choose N = 2, 4 or 6 when writing).
  4. **Invasion** (an enemy Division ends a turn on a cell of your home rows at or beyond row R, chosen when writing).
  5. **Clock (X)** (Doom reaches X = 60, 75 or 90).
  6. **Silo Loss** (any of your Spires or Hydras is destroyed).
  7. **Close Burst** (an enemy detonation within 2 of any of your units or structures in your home rows).
  8. **Black Launch** (an enemy Halo or Kraken is revealed).
- **Orders:** (a) *Fire:* this launcher at a written target cell, payload and burst. (b) *Salvo:* all your lettered launchers fire their own Fire orders (BLANKs stay silent). (c) *Hair Trigger:* raise your Alert to 1 and arm LoW on every un-lettered Spire. (d) *Fail-Safe:* disarm all your standing orders and recall all your Ravens. (e) *BLANK*.
- **Execution:** checked at the same moments as LoW (each flight step, and after impacts). A triggered Letter is revealed; its order executes at the **next** flight step (or step 3.2 of the next turn if it triggered after impacts). Execution is mandatory. Letters fire even while Headless (they are standing orders under §7).
- **Revocation:** announce "Revoke slot N" at Parley; the Letter stays live for that full turn, then is discarded **unrevealed**. The opponent sees the envelope disappear.
- **Declaration:** you may reveal a Letter at Parley. It cannot then be revoked for 3 turns. For every 3 consecutive turns a declared Letter's trigger is *not* met while an enemy unit or missile is within 2 of its triggering condition (adjudicated by the engine as "tested"), gain +1 Credibility. (Strangelove's lesson: a deterrent works only if they know.)
- **Intelligence:** a Recon that ends 2 consecutive turns adjacent to a lettered launcher learns its **Trigger only**. A BLANK has a trigger too, so peeking never distinguishes bluff from threat. The Defector card does the same.

### 12.5.2 Perimeter (requires K3 Dead Hand)
- **Arm / Disarm:** a public toggle at Parley. Disarming takes effect one full turn later ("the system checks whether links are live").
- **While armed:** (a) phantom contacts never trip your standing orders; (b) K3 fires as written if you become Headless; (c) **Link Failure:** at Doom ≥ 75, at step 3.7 roll d12 for you; on a 1, K3 fires as if you were Headless. (d) Upkeep 1 IP/turn.
- **Design intent:** Perimeter lets you ride out false alarms safely (Yarynich) at the price of removing your off-ramp and adding an 8.3% per-turn catastrophic tail near Midnight.

---

## 12.6 Diplomacy & Signalling

All instruments are offered during **Parley (step 1.5)**. Free chat is permitted and is **cheap talk**: it binds nobody. Only the instruments below bind, and only through Credibility, Resolve, Infamy and Doom.

### 12.6.1 Hotline Pact
- **Availability:** everyone, once per turn. K6 Hotline improves it.
- **Offer:** "Quiet turn." If accepted, for this turn any launch by either signatory costs **+4 Doom** and **−2 Credibility** to the launcher. If nobody launches: Doom −3 extra (stacks with normal cooling; with K6, the spine's −8 replaces normal cooling and the −3 extra still applies), both +1 Resolve.
- **Refused:** offerer +1 Credibility (max once per 3 turns).

### 12.6.2 Ultimatum
- **Form:** a demand from a menu (all engine-verifiable):
  - withdraw all Divisions from a named 3×3 area;
  - lower Alert to ≥ 4;
  - recall a named Raven;
  - switch away from a named research node (progress kept but frozen 5 turns);
  - dismantle a named structure (refund 25% IP);
  - cede a named cell or neutral city;
  - accept an Armistice now (score as §7).
- **Deadline:** 1 or 2 turns. **Threatened category:** *Tactical* (detonation against units), *Counterforce* (against a strategic launcher or military structure in home rows), or *Countervalue* (against a city).
- **Comply:** complier −2 Resolve; issuer +1 Credibility. The issuer may not attack anything inside the complied area for 3 turns (breach: −4 Credibility, +2 Infamy).
- **Refuse:** the issuer must, within 1 turn after the deadline, cause a nuclear detonation of the threatened category against the refuser, or lose **3 Credibility**. If enforced and the issuer is Iron Word, the refuser loses 3 Resolve extra.
- Paper Tiger players cannot issue Ultimatums.

### 12.6.3 Stand-Down
- **Offer:** both players lower Alert by 1 or 2 steps (offer specifies), **disarm all standing orders** (the engine verifies and disarms without revealing targets), recall all Ravens.
- **Accepted:** Doom −6 immediately (respecting the floor); both +1 Credibility.
- **Refused:** offerer +1 Credibility (shared cap with Hotline). Disabled during Spasm.

### 12.6.4 Commitments (public vs private)
- **Public Red Line:** name a Letter trigger (12.5) and a response category. It is shown to both players and in the world log. If the trigger occurs and you respond in category within 1 turn: +1 Credibility. If not: **−4 Credibility**.
- **Private Red Line:** shown only to the opponent. Failing costs only −2 Credibility, honouring gives +0. The **recipient** may at any later Parley **Leak** it, converting it to a public Red Line from the moment it was made (retroactive stakes; leaking costs the leaker nothing but is logged).
- **Design intent:** public commitments are costly signals (Schelling's burned bridges); private ones are cheap but weaponizable by the recipient.

### 12.6.5 Treaties
**Signing:** either player proposes at Parley; both accept; the treaty is in force from step 3.0. **Duration:** 8 turns, renewable. **Withdrawal:** legal with 3 turns' notice, −1 Credibility. **Breach:** −4 Credibility, +3 Infamy, treaty void; the victim gains **Betrayed**: +3 Resolve and a free Alert change of any size.

**Breach detection:**
- **Open breaches** (public actions: builds, research, detonations) are detected automatically, 100%.
- **Covert breaches** are only possible against hidden quantities: Leviathan count, arsenal counts under K4, scooted TELs, Letters. Each signatory gets **2 Inspections per treaty term**: at Parley, name the treaty; the engine checks the opponent and reports *Compliant* or *Violation*. A real violation is detected with **75%** (d4 ≠ 1). A Defector card detects with 100%. A false "Compliant" is never reported as a violation.

| Treaty | Terms | Dividend while in force |
|---|---|---|
| **Test Ban** (requires the *Testing* rule below) | No test detonations. | Both +1 Resolve every 3 turns. Doom cooling −1 extra on quiet turns. |
| **Intermediate Forces** (INF analog) | No TEL units; Atomic Cannons may not load nuclear shells; no Crocketts. On signing, existing TELs and Crocketts are dismantled (refund 3 IP each); loaded shells return to arsenal. | Doom −10 once on signing. Each signatory +1 IP per turn (freed budget). |
| **Defense Limitation** (ABM Treaty analog) | ≤ 1 ABM Battery each; no research of A3 Layered Defense or A6 SDI (starting either is an open breach). | Doom −8 once; both +1 Credibility. |
| **Arms Limitation Talks** (SALT analog) | ≤ 3 strategic launchers each (Spire + Hydra + Leviathan); ≤ 6 real warhead units (W1 = 1, W2 = 2, W3 = 3, MIRV = 3). | Both +1 Resolve per 2 turns; Hydra and Leviathan builds over the cap are covert-breach candidates (subs are hidden). |

**Testing rule (enables Test Ban):** when F4 Thermonuclear Staging, F5a/F5b, W3 Enhanced Radiation, W4 EMP Optimization or W5 MIRV Bus completes, it is **Untested**: weapons using it **dud on a d6 roll of 1** (a dud fizzles like a decoy, still paid). A **Test** is a special action: detonate any real warhead on an empty cell of your own home rows with no structure within 2. It costs +2 Doom, earns no Infamy, does **not** cross Firebreak I, and marks one node Tested.

---

## 12.7 Secret War Aims (limited-victory cards)

**Procedure:** at setup each player draws 4 War Aims and keeps 2 secretly. Completed aims are revealed at the moment of completion (or at game end for "end" aims).

**Scoring:** each completed aim adds **+10** to Armistice score. **Limited Victory:** at Parley, a player who has completed both aims while the opponent has completed none, with Doom < 50 and Firebreak ≤ II, may **demand terms**. The opponent chooses: accept (game ends; demander wins a *Limited Victory*, recorded below a Decapitation/Collapse win) or refuse (demander +5 score and +1 Credibility; opponent +1 Infamy; game continues).

| # | War Aim | Condition (exact) |
|---|---|---|
| 1 | **Buffer Zone** | At game end you own ≥ 9 of the 13 Front-row (row 7) cells. |
| 2 | **Clean Hands** | Game ends with your Infamy ≤ 2 and opponent's ≥ 6. |
| 3 | **Disarming Blow** | Destroy 2 enemy Spires/Hydras while no enemy city has lost pop to your weapons. |
| 4 | **Silent Fleet** | Your Leviathan(s) are never detected for 10 consecutive turns. |
| 5 | **Breakout** | Complete F4 and W5 before turn 20. |
| 6 | **Iron Curtain** | No enemy Division ends any turn in your home rows from turn 10 to game end. |
| 7 | **Forward Base** | Own a structure in the opponent's home rows at the end of 3 consecutive turns. |
| 8 | **Shield** | Intercept 4 real warheads over the game. |
| 9 | **Détente Architect** | Have 2 Treaties in force simultaneously at the end of any turn. |
| 10 | **Coercer** | Have 2 Ultimatums complied with. |
| 11 | **Neutral Friend** | Control 2 neutral cities at game end (map-dependent). |
| 12 | **Paper Tiger** | Opponent's Credibility ≤ 2 at the end of any turn. |
| 13 | **Brinksman** | Survive 3 consecutive turns at Doom ≥ 75 without launching yourself. |
| 14 | **Economic Victor** | Your IP income is ≥ 1.5× the opponent's at the end of any turn after turn 12. |
| 15 | **Decapitate the Sword** | Destroy the enemy Airbase and every enemy Raven. |
| 16 | **Unbroken** | Your capital takes no damage and you never become Headless. |
| 17 | **Firebreak Keeper** | Game ends with Firebreak state ≤ I. |
| 18 | **Sea Denial** | Destroy an enemy Leviathan. |

---

## 12.8 Terrain, Maps & Multiplayer

### 12.8.1 Terrain types (each one rule)

| Terrain | Symbol | Rule |
|---|---|---|
| **Mountain** | Λ | Structures on a mountain are **hardened** (immune to air bursts). Spires/Hydras on mountains ignore damage from detonations at distance ≥ 1 (need a direct hit). A Division defending on a mountain gets +1 strength. Recon's move ends on entering. A Watchtower on a mountain has +1 radius. **Fallout drifting into a mountain stops there** (stacks, max 3). |
| **River** | ≈ | River cells are impassable to Divisions, Recon, Sappers and ground units (like sea, but Leviathans cannot enter). |
| **Bridge / Ford** | ═ | A river cell that ground units may enter. A defender on a bridge gets +1 strength. A crater on a bridge (any ground burst or Sapper charge) **destroys it permanently**: it becomes river. This is the ADM's purpose. |
| **Lake** | ○ | Inland sea: Leviathan-capable if ≥ 4 connected cells; never adjacent to ocean, so subs there are trapped but safe from Kraken lanes. |
| **Island** | ▲ | Land surrounded by sea. **Amphibious Lift:** a Division on an own coastal cell may move to an island cell within 3 sea cells, costing 2 IP and ending its turn. |
| **Neutral City** | ◎ | Pop 2–3, no owner. A Division entering captures it (income +1, pop counts for score). Nuclear damage to a neutral city: +4 Infamy, +4 Doom, and it is lost to everyone. Each intact neutral city at Armistice gives +2 score to the player with lower Infamy (ties: nobody). |

### 12.8.2 Map catalogue (13 × 15 unless noted; Blue/Red mirrored)

1. **Standard Plain:** the spine board.
2. **Divided Highlands:** mountains on (3,7), (4,7), (8,7), (9,7) and (6,5)/(6,9). The Front has two passes, at x = 5–7 and at the coasts. Spire placement on (6,5)/(6,9) mountains makes the Capital Column (13.4.1) hardened.
3. **Twin Rivers:** rivers along rows 6 and 8 for x = 1–11, with bridges at x = 2, 6, 10. Row 7 is an island strip. Sappers decide the war's tempo.
4. **Archipelago (15 × 15):** columns 0, 1, 13, 14 are sea; islands at (2,7) and (12,7) carry neutral cities of pop 3. Subs dominate. Used for the "Thirteen Days" crisis.
5. **The Gap:** a single 3-wide corridor at x = 5–7 through mountain rows 6–8 (Fulda analog). Massing versus dispersal at its purest.
6. **Neutral Belt:** three neutral cities on row 7 at x = 2, 6, 10. Stability-instability: conventional war over neutrals under the nuclear shadow.

### 12.8.3 3–4 player variants

- **Boards:** 3 players on 19 × 19 with home zones in three 6-row wedges (Y-shaped Front). 4 players: 19 × 19, corners; or 2 v 2 on 15 × 21 (allies share a long edge).
- **Doom:** one shared track, 0–100, same costs. Cooling −3 only if **nobody** launched. Thresholds unchanged. ESCHATON: **all** lose.
- **Victory:** Decapitation eliminates the victim (their units become neutral rubble); Collapse likewise. Armistice at turn 30: highest score wins. A 2 v 2 team scores the **lower** of the two partners' scores (forces protecting the weak ally).
- **Alliance cards:** formal, public. Allies share radar coverage (each partner's LoW may trigger off the other's Watchtowers if they choose), may build structures in each other's home rows, and may assign interceptors to missiles over the partner's land.
- **Nuclear Umbrella pledge:** a patron names a protégé. Benefit: the protégé's cities count as the patron's for Letter trigger 3 (Cities Burn) and the protégé gains +1 Resolve per 3 turns. Test: if a protégé city loses pop to a nuke and the patron does not cause a nuclear detonation against the attacker within 2 turns: patron −4 Credibility, and the protégé rolls d6: 1–2 stays, 3–4 becomes neutral, 5–6 **proliferates**.
- **Proliferation (also available as an AI "Minor Power" in 2-player games on Neutral Belt):** a non-nuclear party has a Program track 0–6, +1 per turn, +2 if any neighbour's Infamy ≥ 10 or an umbrella failed. At 6 it gains one TEL with 1 W1 (rebuilt every 6 turns) and a LoW order aimed at whoever last struck it. Each nuclear minor adds +1 Incident draw per turn for everyone, and its launches feed Doom.

---

## 12.9 Population, Economy & the Soot Track

### 12.9.1 Civil defense
- **Shelter** (structure modifier, 4 IP, max 2 per city): each Shelter reduces nuclear damage to that city by 1 per detonation (stacks with C1, minimum 0) and halves Refugee generation (rounded down). Building a Shelter is public and counts as a **rung signal**: the opponent may move Alert 1 step toward 1 for free next turn.
- **Evacuation** (C2a) produces Refugees equal to half the city's pop (rounded down) for its duration.

### 12.9.2 Refugees
- At step 3.7, each city in fallout ≥ 1 sends **1 pop** out as a Refugee token to the nearest friendly city not in fallout.
- A Refugee counts **1 pop for score** but produces nothing and costs **1 IP upkeep** per turn at the host city.
- When the origin city's fallout clears, its refugees return (if the origin still exists).
- No destination: the refugee is lost (−1 pop, −2 Resolve).
- Refugees in a city that is struck are lost as pop (counts toward Soot and Resolve as normal).

### 12.9.3 Soot (separate from Doom)

Doom is the *political* clock; Soot is the *physical* commons. The spine's +4 Doom per city damaged stands; Soot measures the long tail. Soot is active from Firebreak III, or from setup in the "Long Night" variant.

- **Sources:** +1 per city pop lost to a nuclear effect; +2 per capital pop lost; +1 per Industry destroyed; +1 extra per **air burst of W2+** that damages a city (firestorm); +0 for strikes on non-city cells.
- **Clearing:** −1 per 4 consecutive turns with no detonation.

| Soot | Stage | Effect (both players) |
|---|---|---|
| 5 | **Haze** | Doom cooling 1 weaker (minimum 0). |
| 10 | **Cooling** | Every Industry −1 IP. |
| 15 | **Failed Harvest** | Famine: every 2 turns each player loses 1 pop from their largest city unless they own a **Granary** (6 IP structure; covers 3 famine events, then exhausted). |
| 20 | **Nuclear Winter** | IP income halved (rounded down); each Lab −1 RP; Doom +2 per turn. |
| 25 | **Long Night** | Doom +5 per turn. |

The design point from `research/04`: soot comes from burning cities, not megatons, so ten W1 on ten cities hurt the world far more than one W3 on a silo field. MIRV countervalue is self-deterring.

---

## 12.10 Game Modes

### 12.10.1 Cold War (détente race)
- Start Doom 20, Alert 5, Firebreak 0. Doctrine, Diplomacy and Treaties on.
- **Prestige** per turn: +1 base; +3 per research node completed that turn; +1 per neutral city held; +1 if Credibility ≥ 7; +1 per Treaty in force; +2 per Ultimatum complied with by the opponent this turn.
- **Win:** first to **25 Prestige** at the end of a turn (ties: higher Credibility, then lower Infamy).
- **Detonation ends the Cold War:** the game converts to standard rules on the spot; the Escalator loses 10 score and all their Prestige converts to score at 1:2 (opponent at 1:1).
- Conventional ground war is legal throughout: the stability-instability paradox in its purest form.

### 12.10.2 Crisis scenarios (abstracted)
1. **Thirteen Days** (Archipelago; 8 turns). Red has 2 TELs under construction on the island at (12,7), complete at the end of turn 3. Doom 45; Blue Alert 2, Red Alert 3. **Blue wins:** the TELs are removed (Ultimatum compliance or destroyed) without Firebreak I. **Red wins:** a TEL is operational at the end of turn 8, *or* Blue dismantles its Spire under a treaty or Ultimatum. Any player who crosses Firebreak I loses unless it was a retaliation. ESCHATON: both lose.
2. **Autumn Forge** (Standard; 10 turns). Blue begins a 4-turn Exercise (a face-down token every turn, true Alert 4). Red's Alert is **hidden** for this scenario and starts at 2 with one LoW order armed. The Incident deck is stacked with 2 Training Tape and 1 Autumn Forge in the top 6. **Blue wins:** complete 4 Exercise turns with no detonation. **Red wins:** Blue lowers Alert to 5 or abandons the exercise before turn 4, with no detonation. Detonation: the Escalator loses.
3. **Sunlight** (solo; 1 turn). Doom 52, 1 contact inbound, Petrov Check disabled. You hold two armed LoW orders. Choose: disarm (risk −8 Resolve if real) or keep (risk +2 Infamy and Firebreak I if phantom). Scored over 20 randomized seeds.
4. **Border Fire** (Neutral Belt; 12 turns). Both start with 2 Leviathans and K7. Doom 30. A conventional fight over the central neutral city. Tactical nukes cost +2 Doom extra. Tests whether secure second strikes make small wars feel safe.

### 12.10.3 Campaign
Seven linked games (Crisis → Conventional War → Limited Nuclear → Counterforce → Treaty → Proxy War → Final Crisis). Persistence: (a) the Doctrine Card carries over and may be changed only between chapters at −2 Credibility; (b) **one** research node per chapter carries over; (c) salted cells persist into the next map; (d) **World Opinion** = cumulative Infamy difference, which sets starting Credibility (5 ± 1 per 5 points of difference, clamped 2–8); (e) ESCHATON in any chapter ends the campaign for both players.

### 12.10.4 Puzzle mode
Single-turn puzzles. Interceptions are **deterministic hits** unless the puzzle is labelled *Odds*. Each puzzle has one optimal answer, scored by worst-case outcome. Three launch puzzles:

**P1 — "Two Charges, Three Threats."** Red's unrevealed pool is W2 ×1, DECOY ×2. Red has exactly 3 missiles in flight, so all three payloads are airborne. Their Track zones contain: A, the Blue capital (6,13); B, city (9,12) pop 3; C, city (3,12) pop 3. Blue's ABM at (6,12) can reach all three, with 2 charges. Burst modes are unknown. *Minimize worst-case Resolve loss.*
*Solution:* **never leave A**. Guard A plus one city, and leave **B** unintercepted. Worst cases:
- **A unguarded:** a ground W2 on the capital deals 2 damage (−10 Resolve) and destroys the ABM (−1), so **−11**. An air burst cannot touch the hardened capital.
- **C unguarded:** an air W2 deals −6 to the city, destroys the Reactor (4,13) (−1), and deals 1 damage to the pop-2 city (2,10) (−2), so **−9**.
- **B unguarded:** this is the mirror image of C. An air W2 deals −6 to the city, destroys the Airbase (8,13) (−1), and deals 1 damage to (10,10) (−2), so **−9**.

B and C tie on Resolve. The tie-break is economic: protect the Reactor, because Fissile (+1/turn) is the scarcest input, and give up the Airbase. The general lesson: the *capital-zone* contact always draws a charge when the payload could be a ground burst, because hardened targets are binary: an air burst does nothing and a ground burst is catastrophic.
*(Rules assumption: a destroyed city also costs the §5 "−1 for a destroyed structure"; it applies equally to B and C and does not change the answer. Fallout placed this turn does not decay this turn.)*

**P2 — "Upwind."** Wind east, next wind east. Red Divisions (holding) are at (2,4), (3,4), (7,4) and (8,4), plus a Red Spire (2 HP, hardened) at (5,4). One W3 arrives this turn. *Kill all five.*
*Solution:* **ground burst at (4,4).** The blast (radius 2) kills (2,4) and (3,4) and deals 2 damage to the Spire at distance 1, destroying it. The plume puts 3 at (4,4) and 2 on (5..7,4). At step 3.7 it drifts east, so (5,4) = 3 and (6,4), (7,4), (8,4) = 2, which kills (7,4) and (8,4). An air burst cannot touch the Spire. A ground burst at (5,4) misses (2,4). One at (3,4) leaves the Spire at 1 damage.

**P3 — "Blind Them First."** Red's Watchtower at (6,4), radius 4, protects a Red Spire at (10,0) armed with LoW. You have a loaded Atomic Cannon at (6,7) and a Leviathan at (12,2) carrying a W2. *Destroy the Spire without tripping its LoW, in one turn.*
*Solution:* fire the Cannon's W1 at (6,4) and launch the Leviathan at (10,0) with a ground burst, both in the same turn. Instant weapons detonate at step 3.2, before flight. The Watchtower (1 HP) dies first, so no coverage exists when the SLBM enters (10,0) at flight step 2. The ground W2 at distance 0 deals 2 damage and kills the hardened Spire. No interception is possible, because the missile did not exist when assignments were written. (This is a watch-list item; see 13.6, item 2.)

### 12.10.5 Co-op vs the Clock
- Two players cooperate as the two governments' **crisis teams**. The engine runs a **Hawk deck**: each turn each player receives 1 Hawk order (for example "launch a demonstration shot", "raise Alert to 2", "arm LoW on Spire").
- Each Hawk order must be either **executed** or **defused**. Defusing costs the cooperating pair a shared pool of **Restraint tokens**: 12 at start, +1 per quiet turn, maximum 15. The cost is 1–3 tokens, printed on the card.
- Incident draws are doubled.
- **Win (both):** reach turn 20 with Doom < 50, both Resolve ≥ 10, and Firebreak ≤ I.
- **Traitor variant:** one player may secretly hold a War Aim (12.7) that pays only if Firebreak II is crossed.

---

## 12.11 UX & Presentation Features

1. **Full replay** with scrubber, step-level granularity (each flight step, each interception roll).
2. **Fog-of-war replay reveal:** replay first from *your* information set, then toggle "God view" to see true payloads, targets, standing orders, Letters and sub paths.
3. **"What They Knew" postgame:** a side-by-side timeline of each player's information set at each decision. "On turn 14 Red saw 3 contacts and believed P(real) = 33%; actually 1 was real."
4. **Counting assistant:** optional overlay showing the opponent's unrevealed pool and a Bayesian P(real) per contact (togglable for purists; disabled in ranked by default).
5. **Lane lens:** hover a launcher to see its 8 lanes and every target on them; hover an enemy cell to see every known enemy launcher whose lanes cross it.
6. **Plume preview:** shows fallout placement plus the next-turn drift using the public next wind.
7. **Doom forecast ribbon:** headroom to the next threshold and firebreak floor; "turns of silence needed to cool to X."
8. **Order-sheet diff:** before submission, shows "this order will trip your own LoW" and "this launch crosses Firebreak II" warnings.
9. **Postgame stats:** launches by type, decoy ratio, intercept efficiency, LoW firings by cause (real / decoy / phantom), Doom curve, Infamy timeline, Credibility timeline, first-detonation turn, cities lost, armistice breakdown.
10. **Crisis Log** narration: auto-written prose of the game's escalation in the style of a declassified report.
11. **Cratered-board ending screen** for ESCHATON (spine §7), held for 10 seconds without UI.
12. **Spectator mode** with delayed God view (2 turns) for streams.
13. **Hotseat masking** for tabletop-style local play; plotted orders hidden behind a handoff screen.
14. **Accessibility:** colour-blind fallout palette (shape-coded levels 1–3), screen-reader lane descriptions.
15. **Puzzle editor** with solution verifier (brute-force worst-case search over hidden payload assignments).

---

## 12.12 Module Compatibility Matrix

| Module | Requires | Recommended with | Conflicts |
|---|---|---|---|
| Doctrine | Credibility | Diplomacy | — |
| Firebreaks | — | Soot | — |
| Alert | — | Incidents | D6 LoW Posture modifies it |
| Incidents | — | Alert | Puzzle mode |
| Letters / Perimeter | Credibility; K3 for Perimeter | Doctrine | Minimum Deterrence caps launchers |
| Diplomacy & Treaties | Credibility | Testing rule | Madman card blocks offers |
| War Aims | — | Terrain maps | — |
| Soot / Refugees | Firebreaks (for activation) | — | — |

**Recommended bundles:** *Teaching:* none. *Standard+:* Firebreaks, Alert, Incidents. *Grand Crisis:* everything except Campaign rules.


# Chapter 13 — Strategy, Game Theory & Balance

> Analytical companion to the Spine (§0–9). Every number below is derived from canon values unless marked *(module)*, which refers to Chapter 12.
> Coordinates are Blue's view; Red is mirrored with y' = 14 − y.
> Rules interpretations used here (also listed as open questions in 13.9):
> (a) Arsenal counts drop on **reveal**, not on launch (12.0.4).
> (b) One interceptor charge per missile per site. Stacking is open question Q1.
> (c) Interceptors can only be assigned to missiles that were **visible when orders were written** (§3.2: "onto a visible enemy missile").

---

## 13.1 Why Eschaton Resists Solving

### 13.1.1 Baseline economy (used everywhere below)

| Per player, start | Value |
|---|---|
| IP income | Industry 3 × 2 + City 1 × 4 + Capital 2 = **12/turn**. Turn 1 begins with income, so 6 + 12 = **18 IP** |
| RP income | Lab 3 + Capital 1 = **4/turn**. A 40-RP node takes 10 turns; the whole tree (~2,700 RP) is unreachable |
| Fissile | Start 2, Reactor **+1/turn**: about 32 Fissile over 30 turns without investment |
| Armistice baseline | Resolve 30 + 2 × pop 15 + 91 cells ÷ 5 (≈ 18.2) = **≈ 78.2** |

### 13.1.2 State-space estimate

The board has 13 × 15 = 195 cells, 165 of them land. The estimate below is for a typical mid-game snapshot: about 40 units on the board, about 30 structures, 20 fallout cells, and 3 missiles in flight.

| Component | Count | log₁₀ |
|---|---|---|
| Unit placement: C(165, 40) | positions | 38.5 |
| Unit identity: 40 units across 13 types × 2 owners (with heavy constraint discount) | types | ~45 |
| Structures: HP, ownership, built-location variety | — | ~27 |
| Fallout: C(195, 20) × 3²⁰ levels | overlays | 36.5 |
| Craters: 5 cells × 4 timer values; salted flags | overlays | ~12 |
| Research states: ≈ 10¹⁰ per player (order-constrained subsets, current node, progress) | ×2 | 20 |
| Resources: IP, RP, Fissile, Resolve, Infamy | ×2 | ~13 |
| Arsenals: 5 payload counts each | ×2 | ~10 |
| Doom (101) × current/next wind (64) × turn (30) | global | 5.3 |
| 3 missiles in flight: lane position, target, payload, burst | hidden | ~17 |
| Standing orders, cannon shells, sapper charges and timers, sub positions | hidden | ~10 |
| **Total (upper bound)** | | **≈ 10²³⁴** |

Discounting aggressively for reachability (most fallout and unit configurations can't arise in play) still leaves a floor around **10¹⁵⁰**. For comparison: chess 10⁴⁴, Stratego 10¹¹⁵, Go 10¹⁷⁰.

### 13.1.3 Branching factor (orders per player per turn)

**Turn 1, Blue:**

| Order slot | Options |
|---|---|
| 5 Divisions × 9 (stay + 8 moves; no attacks yet) | 9⁵ ≈ 5.9 × 10⁴ |
| Recon (move 2) | 25 |
| 2 Atomic Cannons × ~12 (move, conventional fire, load) | 144 |
| Leviathan: ~5 moves + launch (3 land lanes × ~12 targets × 4 payloads × 2 bursts) | ~300 |
| Spire: hold, launch (~216), or standing order (~216) | ~430 |
| Builds with 18 IP: ~150 single builds; multisets of 1–3 | ~10⁵ |
| Research choice (≈ 25 nodes with no prerequisites) | 25 |
| **Product** | **≈ 7 × 10¹⁹** |

**Mid-game (turn 15)** adds about 12 Divisions with attack options (≈ 12 each, so 10¹³), TELs, intercept assignments (k charges over m contacts gives (m + 1)ᵏ), and additional silos. That comes to **10³⁰–10³⁵ per player**.

Orders are simultaneous, so the joint branching is the product of both players' options: **10⁴⁰ on turn 1 and 10⁶⁰–10⁷⁰ mid-game**. Over 30 turns, the joint game tree exceeds **10¹²⁰⁰** before counting chance nodes:
- intercept rolls (0.7 / 0.85);
- conventional cannon fire (0.5);
- Crockett self-irradiation (1/3);
- Brink phantoms (0.3/turn);
- *(module)* Incidents.

Strategically distinct branching, after pruning obviously dominated orders, is still about **10³–10⁵ per player**. That is Arimaa-scale per player, and squared by simultaneity.

### 13.1.4 Information sets

A mid-game Blue player is uncertain about:

| Hidden fact | Possibilities |
|---|---|
| 3 enemy missiles: target within a Track zone or lane (≈ 12), payload (≈ 3), burst (≈ 3, if EMP is researched) | ≈ 36³ ≈ 4.7 × 10⁴ |
| 2 armed standing orders, ≈ 200 each | 4 × 10⁴ |
| Which of 3 Cannons hold shells | 8 |
| Leviathan cell (movement-consistent set) | ≈ 6 |
| Scooted TEL position | ≈ 10 |
| Sapper charges (cell × timer) | ≈ 30 |
| *(module)* 4 Letters (8 triggers × 5 orders, BLANK included) | 2.6 × 10⁶ |

Each information set therefore contains **≈ 10¹⁴ world states (≈ 10²⁰ with Letters)**.

### 13.1.5 Why no "solution" exists even in principle

1. **The game is general-sum, not zero-sum.** ESCHATON is a joint loss, so the payoff matrix has Chicken's structure, with multiple equilibria (each player swerving) and an equilibrium-selection problem. The counterfactual-regret methods that solved heads-up poker converge to equilibrium only in two-player zero-sum games. Computing a Nash equilibrium in a general-sum game is PPAD-hard, and even if one were found, it would not tell a player which equilibrium the opponent is playing.
2. **Simultaneous moves create matching-pennies subgames.** Intercept versus decoy and LoW versus bait have no pure-strategy optimum (13.4.4–13.4.6). Optimal play is mixed, so it is unmemorizable by construction.
3. **The game depends on public counting plus private allocation** (Stratego). Inference is tractable for humans and enormous for search.
4. **Persistent board scarring** (craters, salted cells) means no two late-game positions share an opening book.

---

## 13.2 The Core Dilemmas of Every Turn

1. **Launch now or keep the option?** An unfired missile coerces every turn. A fired one coerces once.
2. **Real or decoy?** This is a fissile-scarcity question (13.4.4).
3. **Intercept, save, or ignore?** Charges reload at 0.5 per turn per battery, so spending one is borrowing against the future.
4. **Arm Launch-on-Warning?** It protects the silo, but gives the opponent the trigger (13.4.6).
5. **Mass or disperse?** Adjacency is strength, and adjacency is also blast exposure (13.4.3).
6. **Guns, shields or growth?** Every IP spent on a Lab is 1/3 of a Division not built, and research at 4 RP/turn is glacial unless invested in.
7. **Reveal or conceal?** Firing a cannon conventionally tells the opponent nothing; loading a shell is hidden. Recon reveals, and Recon is the scarcest intelligence in the game.
8. **The cooling free-rider problem.** Cooling (−3) is a *public good* that the first launcher destroys. If the opponent is going to launch this turn anyway, your own launch costs only its sticker Doom. If nobody else launches, your launch effectively costs sticker + 3 (a Cannon shot costs "6", not 3). **Consequence: launches cluster.** Once one player decides to fire, the other's marginal Doom cost drops by 3, so expect paired volleys, not isolated shots. Good players exploit this by firing in turns where they predict the opponent fires.

---

## 13.3 Opening Theory

Openings are fixed by three facts:
- turn 1 has 18 IP;
- research is 4 RP/turn until Labs are built;
- the two starting Spires share **column x = 10**. Blue's is at (10,14) and Red's at (10,0), 14 cells apart, so a Spire launch needs 3 turns of flight at speed 5.

### Opening A — "Iron Front" (conventional mass)
*Idea:* win the ground war before anyone dares the Taboo, using the stability-instability paradox from move one.

| Turn | IP (start → spent) | Builds | Moves / actions | Research |
|---|---|---|---|---|
| 1 | 18 → 17 | Industry (3,13) 8; Division ×3 at (5,10), (7,10), (3,11) | Recon (6,8)→(6,7), flipping a Front cell | I1 Automation (40) |
| 2 | 1 + 15 = 16 → 12 | Division ×4 | Front line row 9 → row 8 | I1 |
| 3 | 4 + 15 = 19 → 14 | Division ×3, SAM Site 5 | Cannon (4,10): **load shell** (W1) | I1 |
| 4 | 5 + 15 = 20 → 20 | Industry (9,13) 8, Division ×4 | Line enters row 7 as a *paired lattice* (13.4.3) | I1 |
| 5 | 0 + 18 = 18 → 18 | Division ×6 | Form 3-wide wedges at x = 2–4 and 8–10, out of reach of Red cannons (more than 3 from (4,4) and (8,4)) | I1 (done turn 10) |

By turn 5 Blue fields **≈ 25 Divisions** to Red's 5–15. **Weakness:** zero Doom spent and no deterrent upgrades, and a massed army is a W1/W2 magnet. **Red's book reply:** the "Pentomic Shell Game": load both cannons, build 2 Crocketts (8 IP), keep the Red line in pairs at rows 5–6, and wait for Blue to mass within 3 of a cannon.

### Opening B — "Lab Gambit" (tempo into tech)
*Idea:* buy research tempo early and win the late game with a toolkit the opponent lacks.

| Turn | IP | Builds | Moves / actions | Research (RP) |
|---|---|---|---|---|
| 1 | 18 → 16 | Lab (2,14) 8, Lab (11,12) 8, dispersed at distance 9 from each other and ≥ 4 from the capital | Divisions hold row 9 | I4 Research Universities (4/50) |
| 2 | 2 + 12 = 14 → 8 | Division ×2, Recon | Recon picket toward (2,7) | I4 (14) |
| 3 | 6 + 12 = 18 → 13 | Reactor (3,14) 10, Division | — | I4 (24) |
| 4 | 5 + 12 = 17 → 13 | Lab #4 8, SAM 5 | — | I4 (34) |
| 5 | 4 + 12 = 16 → 14 | ABM #2 8 covering the Lab at (11,12) and the Spire; Division ×2 | — | I4 (44 → done turn 6) |

After turn 6 Blue has **4 Labs × 5 + 1 = 21 RP/turn**, about 5× baseline. That gives F1 by turn 8, F2 by turn 11, and W5 MIRV Bus by turn ~19 (W1 50 + W5 120 = 170 RP ≈ 8 more turns). **Why the Labs are spread:** two Labs adjacent to the capital at (5,13) and (7,13) would both die to one W2 air burst on the (hardened, unharmed) capital, since damage 2 at d = 1 against HP 2 kills them. **Weakness:** about 10 Divisions against Iron Front's 25. Iron Front reaches row 10 by turn 9 if unanswered.

### Opening C — "Capital Column" (strategic pressure)
*Idea:* exploit the geometry fact in 13.4.1 that **only Spires on column x = 6 can ever reach the enemy capital**.

| Turn | IP | Builds | Moves / actions | Research |
|---|---|---|---|---|
| 1 | 18 → 13 | Spire (6,14) 10; Division 3 | Spire (10,14): **LoW order** → (10,0), W2 ground (2 damage kills the hardened Red Spire) | K1 PAL (40) |
| 2 | 5 + 12 = 17 → 12 | Reactor (3,14) 10, Decoy 2 | Spire (6,14) unarmed: a "threat in being" | K1 |
| 3 | 5 + 12 = 17 → 13 | ABM #2 at (9,13) 8, covering Spire (10,14), city (9,12) and Airbase (8,13); Watchtower (9,9) 5, giving 1 extra step of warning on column 10 | — | K1 |
| 4 | 4 + 12 = 16 → 16 | W2 ×2 (4 IP + 4 Fissile); Division ×4 12 | — | K1 |
| 5 | 0 + 12 = 12 → 12 | Division ×4 | Arsenal: W1 2, W2 3, Decoy 2 | K1 (done turn 10) |

**Effect:** Red's capital column (6,0)–(6,6) holds the Red capital, ABM (6,2), Lab (6,3) and Watchtower (6,4). Every one of them now sits on a live Blue lane. Red's ABM (6,2), radius 2, already covers (6,0)–(6,4), so this is the *defended axis*: 13 cells of flight (3 turns), interceptable. **Red's book reply:** mirror it with a Spire at (6,0). This produces the **Column Standoff**: two Spires 14 cells apart on one file, each on the other's lane, with LoW on both. That is the purest mutual-hostage position in the game.

### Opening D — "Silent Service" (secure second strike)
*Idea:* occupy the **Twin Diagonals** (0,7) and (12,7), the only sea cells that threaten the enemy capital at 6 cells. At speed 6 that is a **one-turn flight**, which under interpretation (c) cannot be intercepted.

| Turn | IP | Builds | Moves / actions | Research |
|---|---|---|---|---|
| 1 | 18 → 14 | Leviathan #2 at (12,11) 12; Recon 2 | Leviathan A (0,11)→(0,9) | A4 ASW Network (60) |
| 2 | 4 + 12 = 16 → 14 | Lab (2,14) 8; Division ×2 6 | A (0,9)→**(0,7)**; B (12,11)→(12,9) | A4 |
| 3 | 2 + 12 = 14 → 10 | Decoy 2, SAM 5, Division 3 | B (12,9)→**(12,7)** | A4 |
| 4 | 4 + 12 = 16 → 10 | Reactor 10 | Both subs hold; Recon picket at (6,7) | A4 |
| 5 | 6 + 12 = 18 → 14 | W2 (2 IP, 2 Fissile); Division ×4; bank 4 | — | A4 (done turn ~9 with the extra Lab) |

**Threat:** two W2 ground bursts on (6,1) in one turn deal 4 damage, which is **−20 Resolve, uninterceptable**. **Red's book reply:** Recon pickets. A Red Recon on (2,6) sees (0,7) (distance 2). A detected sub on (0,7) is within **conventional** Atomic Cannon range (3) of (3,7) on the Front, so it can be killed at 50% per shot with **no Doom**. The Twin Diagonals are contested by the ground war.

### Opening matrix (expected tendencies, to be verified in playtest)

| vs | Iron Front | Lab Gambit | Capital Column | Silent Service |
|---|---|---|---|---|
| **Iron Front** | mirror: tactical nukes decide | favoured (tempo) | slightly favoured | even: subs can't stop Divisions |
| **Lab Gambit** | unfavoured | mirror | even | favoured late (A4 hunts subs) |
| **Capital Column** | slightly unfavoured | even | Column Standoff | unfavoured: subs survive, silos don't |
| **Silent Service** | even | unfavoured late | favoured | mirror: picket war on the coasts |

The intended result is a non-transitive loop: Iron Front beats Lab Gambit, Lab Gambit beats Silent Service, Silent Service beats Capital Column, and Capital Column fights evenly with Lab Gambit.

---

## 13.4 Mid-game Concepts

### 13.4.1 Lane geometry: silos only hit queen-rays

Because strategic missiles are lane-bound, **where a silo stands decides what it can ever threaten**. Placement is positional, as in chess.

**Facts on the standard board:**
- **The Capital Column.** From home rows 8–14, the only lane into Red's capital (6,1) is column x = 6. The diagonals would need x = 6 ± k with k ≥ 7, which is off-board. The same holds in mirror for Blue's capital (6,13). Hydra is a partial exception, since it splits within 2 of the target, so a Hydra on columns 4–8 can reach the capital. Ravens are the only other ground-launched answer.
- **The Silo Duel File.** Both starting Spires sit on column 10. From turn 1 each starting Spire targets the other, plus the enemy pop-2 city on (10,4) / (10,10). The starting Spire can hit nothing else of value: its NW diagonal from (10,14) reaches Red territory only at (2,6), (1,5) and (0,4).
- **The Twin Diagonals.** Sea cells (0,7) and (12,7) are 6 cells from **both** capitals on diagonals: one turn of flight at Leviathan speed 6. Row lanes give (0,1)/(12,1) against Red's capital and (0,13)/(12,13) against Blue's.
- **Forward silos see more.** A Spire at row 14 reaches only its column (7 enemy home cells). At (6,11) it reaches 11; at (6,8), 17 (column 7 plus 5 on each diagonal). **A forward silo has about 2.4× the target set** but sits inside Cannon range (3), Crockett range (2–3), TEL range (6) and capture reach.
- **Lane shadow.** Any cell no known enemy launcher ray crosses is safe from Spires and Hydras. With 1 enemy Spire on column 10, about 85% of your home cells are in shadow. Shadows evaporate when Leviathans (mobile rays) and Ravens (unbound) appear. That is why the sub and the bomber are the real counter-value threat, and why tracking enemy subs is worth whole turns of Recon.
- **Radar entry steps.** A Red missile flying down column 10 enters Blue's starting radar (Watchtower (6,10), radius 4) at (10,6). That gives LoW 2 turns of flight warning for a Spire target but **zero interception chance** on the launch turn.

**Heuristics:**
1. Build Spires where their rays cross ≥ 2 enemy high-value cells and where enemy rays cross as few of your own as possible.
2. Never stack a Lab or Industry on the enemy Silo Duel file.
3. Count enemy rays over your capital each turn. A count of 0 means only subs and Ravens matter.

### 13.4.2 Fallout and wind play

- **The kill check sees the plume after one drift.** Impacts happen at step 3.4. Fallout drifts at step 3.7, before the "ends a turn in fallout ≥ 2" check. **Aim one cell upwind of the strip you want to kill.**
- Units cannot dodge a same-turn plume: their moves were written before the burst.
- **Plume shapes** (ground burst, before drift):

| Yield | Fallout ≥ 2 cells | Fallout 1 cells | Lethal strip after drift | Lethal window* |
|---|---|---|---|---|
| W1 | none (center 1) | GZ | none | — |
| W2 | GZ (2) | 2 cells downwind | 1 cell | 2 turns |
| W3 | GZ (3) + 3 cells downwind (2) | — | **4 cells** | 2 turns (4 for the GZ cell) |

\*Decay is 1 per 2 turns, so a "2" stays lethal for 2 turns and a "3" for 4.
- **Plumes as walls.** A W3 ground plume laid *across* an attack axis (wind perpendicular to the enemy advance) creates a 4-cell impassable-in-practice barrier for 2 turns. That is cheaper than holding the line.
- **Economic denial.** Structures in fallout ≥ 1 produce nothing. A W2 ground burst 2 cells upwind of an Industry pair denies about 6 IP/turn for 2–4 turns without hitting a structure. Under *(module)* Firebreaks, that also avoids Central Sanctuary only if the burst lands outside home rows.
- **Blowback horizon.** Next turn's wind is public; the turn after is not. Plan plumes exactly 1 drift ahead and treat drift 2 as a 1/8 gamble per direction.

### 13.4.3 Massing vs dispersal (the Pentomic dilemma, quantified)

Lethal footprints against 1-HP units:

| Burst | Footprint | Cells |
|---|---|---|
| W1 ground | GZ only (W1 radius 0) | 1 |
| W1 air | 3 × 3 | 9 |
| W2 ground | 3 × 3 | 9 |
| W2 air | 5 × 5 | 25 |
| W3 ground / air | 5 × 5 / 7 × 7 | 25 / 49 |

| Formation | Strength per Division | Divisions killed by W1 air | Killed by W2 air |
|---|---|---|---|
| Line of 5 on one row | ends 2, inner 3 | 3 | 5 |
| 2 × 3 block | corners 4, middle 6 | 6 | 6 |
| Paired lattice (pairs 3+ apart) | 2 | 2 | 2 (4 if pairs are ≤ 4 apart) |
| Fully dispersed (3+ apart) | 1 | 1 | 1–2 |

**Exchange rate:**
- A Cannon W1 costs 1 Fissile + 1 IP + 5 IP of Cannon, and +3 Doom.
- Killing a 2 × 3 block destroys **18 IP** of Divisions, about **6 IP per Doom**.
- Killing a paired lattice pair destroys 6 IP, about **2 IP per Doom**.

**The 3-cell rule:** mass only beyond 3 cells of any enemy Cannon (instant, uninterceptable) and beyond 4 of a Reaper. Inside that radius, fight in pairs. The Iron Front wedge exists to attack *from* outside cannon range *into* it in a single ground phase.

**Shell inference:** if the opponent has n Cannons and has spent k W1 loads (inferred from W1 production versus reveals), each Cannon holds a shell with probability k/n. A Recon within 2 collapses this to certainty. One Recon (2 IP) that removes one shell threat is the best-value unit in the mid-game.

### 13.4.4 Decoy economics (expected-value analysis)

Model one contact entering one ABM's radius. The attacker chooses **Real (W)** or **Decoy (D)**. The defender chooses **Intercept (I)** or **Not (N)**.

Parameters:
- **L** = damage value of the real hit;
- **c** = value of one interceptor charge, i.e. its future protection;
- **k** = attacker's **opportunity cost** of committing a real warhead rather than a decoy (Fissile and IP difference, plus Infamy if the target is a city).
- Launch Doom is identical for W and D (§0.2), so **Doom cancels out of the comparison**.

Attacker payoff:

| | Defender N | Defender I (70%) |
|---|---|---|
| **W** | L − k | 0.3L + c − k |
| **D** | 0 | c |

- W beats D by **L(1 − 0.7q) − k**, where q is the defender's intercept probability. **If k < 0.3L, real warheads strictly dominate decoys.** Decoys are only correct when real warheads are *scarce* (high k): early game, Fissile-starved, or saving W2/W3 for hardened targets. This is the designed result: decoys are a scarcity tool, not a free lunch.
- Defender indifference: p·L = 0.3p·L + c, so **p\* = c / (0.7L)**. This is the real-probability above which intercepting is right.
- Attacker indifference: **q\* = (L − k) / (0.7L)**.

**Worked numbers.** A W2 ground burst (2 damage) on a pop-3 city costs the defender 4 Resolve + 4 score (2 pop × 2) = 8, and the attacker gains 2 Infamy, so L ≈ 6 net. A charge is worth about one future save: c ≈ 0.7 × 0.5 × 6 ≈ 2.1. Then **p\* ≈ 2.1 / 4.2 = 0.5**: intercept any city-bound contact you believe is more than 50% real.

**Counting example.** Red's unrevealed pool shows W2 1, Decoy 2, with 2 contacts in flight.
- Prior P(real) for each contact = 1/3 if Red's stockpile is empty.
- If Blue intercepts contact 1 and it reveals DECOY, contact 2 updates to 1/2.
- If it reveals W2, contact 2 updates to 0 and is guaranteed safe.

**Pool hygiene:** never let your unrevealed pool reach zero decoys. At zero, every contact is known real, the defender's LoW becomes free to arm, and every charge goes on the right target. One 2-IP decoy kept in reserve is worth more than its face value.

### 13.4.5 Interceptor Blotto

Define P(stop) as the chance that no real warhead gets through one ABM with 2 charges at 70%, with r real among n contacts (single assignment per contact):

| n contacts, r real | Defender's best (guessing uniformly) | P(stop) |
|---|---|---|
| 1, 1 | assign 1 | 0.70 |
| 2, 2 | assign both | 0.49 |
| 2, 1 | assign both | 0.70 |
| 3, 1 | assign 2 of 3 | 2/3 × 0.7 = **0.47** |
| 3, 2 | assign 2 of 3 | 1/3 × 0.49 = 0.16 |
| 4, 1 | assign 2 of 4 | 0.35 |

Modifiers:
- **A2 Hit-to-Kill (85%):** 3,1 becomes 0.57.
- **W6 PenAids:** a single charge can never stop a missile. If stacking is allowed (Q1), 2 charges on 1 contact give 0.7 × 0.7 = 0.49.

**Doom economics of defense:**
- One battery reloads 0.5 charges/turn.
- Each successful interception forces the attacker to pay another full launch to retry: **0.7 × 6 = 4.2 Doom per charge spent against a Spire.**
- Interceptors' true function is to *tax Doom*, pushing the attacker's campaign toward the Brink. A defender with 3 batteries (6 charges) imposes about 25 Doom of retry cost, a quarter of the clock.

**Coverage Blotto:** a battery covers 5 × 5 = 25 cells, and home rows hold 77 land cells. Weight batteries by **value under live rays** (13.4.1), not by raw value. A city in lane shadow needs no ABM until a Leviathan is unlocated. Use the Watchtower's 3-cell **Track zone** to assign only to contacts whose zone contains something worth more than 2c.

### 13.4.6 Launch-on-Warning baiting

**Bait cost** (a contact routed through enemy radar):

| Bait | Doom | IP | Net |
|---|---|---|---|
| Decoy on a Spire | 6 | 2 | 6 Doom |
| Decoy on a Leviathan | 6 | 2 | 6 Doom, sub revealed |
| **Raven with decoy, recalled after tripping** | 6 − 3 = **3** | 2 | **cheapest** (watch-list #3) |

**Bait payoff** when their LoW fires:
- the opponent pays +6 Doom;
- the opponent takes +2 Infamy (§4.3, decoy-tripped);
- if their warhead detonates, the opponent is likely the **Taboo Escalator** (+3 Infamy) and, *(module)*, crosses Central Sanctuary;
- their silo is empty for 2 turns;
- their LoW target is revealed on impact.

**Bait risk:** you absorb their pre-chosen strike. But **lane geometry makes LoW targets predictable**. Blue's starting Spire can only hit Red's column 10 and a near-empty diagonal. An ABM at Red (10,2) covers (8–12, 0–4), which includes the Red Spire (10,0) and the city (10,4). With that ABM in place, the expected damage from a baited Blue LoW is 30% of one hit, against roughly 8 points of Infamy, Doom and Taboo blame shifted onto Blue.

**Arming heuristics:**
1. Arm LoW when the enemy's unrevealed **decoy count = 0** and Doom < 50 (no phantoms). Every contact is then real.
2. Disarm when the enemy has a Raven and an Airbase in range: the 3-Doom bait is available.
3. Prefer K7 *Ride Out* once a Leviathan is at sea. Ride Out cannot be baited, and a survivable sub makes riding out affordable.
4. K1 PAL protects against phantoms, **not** decoys. A5 Discrimination reveals decoys 1 step before impact, which is too late for LoW (it fires on entry).

### 13.4.7 The stability-instability paradox in play

Once both players hold a **secure second strike** (an undetected Leviathan, plus K7 or Letters), a disarming first strike cannot succeed. The strategic layer freezes, and **tactical use becomes cheap by comparison**:

| Doom budget | Tactical shot pairs (3 + 3/turn, no cooling) | with K2 (2 + 2) |
|---|---|---|
| 0 → 50 (Brink) | ~8 turns | ~12 turns |
| 0 → 75 (Midnight) | ~12 turns | ~19 turns |

Expect the mid-game to become **a tactical nuclear war of attrition under a frozen strategic umbrella**. The decisive skill is converting Doom into territory and Resolve at the best rate:
- Cannon shots on massed lines: **6 IP/Doom**.
- Reaper on Divisions guarding a structure: kills plus capture, **≈ 8–10 IP/Doom**.
- Strategic launches on cities: about 6 net points for 10 Doom (6 launch + 4 soot), so **0.6 points/Doom**.

The paradox in one sentence: **because nobody can win the big war, the small war becomes winnable, and that is what fills the Doom track.**

### 13.4.8 Research as signalling: the security dilemma

All research is public.
- **A6 SDI** costs 160 RP. At 10 RP/turn it takes 16 turns, during which the opponent gains +16 RP. That is a full-length **preventive-war window**, and it usually ends either in the opponent striking before completion or in a Defense Limitation Treaty *(module)*.
- **F4 → W5** (Thermonuclear + MIRV) reads as first-strike intent and should prompt Leviathan investment from the opponent.
- **C-branch shelters** read as "planning to fight." *(Module)* The Shelter rung signal formalizes this.

### 13.4.9 The decapitation paradox

The capital is hardened with HP 5, and each point of damage costs **5 Resolve**.
- 4 damage gives **−20 Resolve**.
- The 5th point makes the opponent **Headless**: their Resolve floors at 1 and they **cannot surrender**, so your Collapse win is suspended for 3 turns while their standing orders (and K3) still fire.

**Rule of coercion: stop at 4 capital damage.** Finish with structures and cities. One example path to exactly 30 Resolve:
- capital 4 damage: −20;
- one pop-3 city destroyed: −6 − 1;
- three structures destroyed: −3.

---

## 13.5 Endgame

### 13.5.1 Doom management

- **Headroom:** H = 99 − Doom.
- **Maximum single-turn Doom an opponent can add:** M = Σ launch costs of all their ready launchers + 4 × the cities they can reach + 2 × the W3 they hold. A typical late arsenal (2 Spires + Hydra + Leviathan + 2 Cannons) gives 6 + 6 + 8 + 6 + 3 + 3 = 32, plus about 12 for cities, so **M ≈ 44**.
- **The leader's rule:** when ahead on Armistice score, keep **H > M_opponent**. Otherwise the opponent can threaten to end the game in a mutual loss (see the Spoiler, 13.6 #1).
- **Cooling arithmetic:** turns of silence to reach a target T = ⌈(Doom − T) / 3⌉. With K6 Hotline it is /8. *(Module)* Firebreak floors cap the result.

### 13.5.2 Armistice scoring math

Score = Resolve + 2 × pop + cells ÷ 5 − Infamy. Starting score ≈ 78.2.

| Event | Score swing |
|---|---|
| Your city loses 1 pop to a nuke | −2 (pop) − 2 (Resolve) = **−4** |
| Your capital takes 1 damage | −5 Resolve (and −2 if capital pop counts down; see Q11) |
| You take 1 enemy row of 13 cells | +2.6 |
| A structure of yours destroyed | −1 |
| Your first detonation (Taboo) | −3 |
| Your nuke damages a city | −2 per city |
| W2 air burst on a pop-3 city (city goes to 0) | defender −13; attacker −2 (−5 if it is also the Taboo) |

**Danger:** countervalue strikes are **net positive** at Armistice for the attacker, by +8 to +11 per city. Only retaliation and Doom deter them (watch-list #5).

### 13.5.3 The last turns

- **Turn-30 backward induction.** Retaliation after turn 30 is impossible. Only standing orders and Letters resolving in the same turn can answer, and their missiles land that turn only if the flight is ≤ 1 turn. This invites a **Turn-30 sucker punch** with instant or one-turn weapons (Cannons, Crocketts, Twin-Diagonal SLBMs).
- **Defensive play from turn 27:** arm Ride Out (K7) or Letters on Leviathans, re-arm LoW once the enemy decoy count reaches 0, keep H > M, and move subs off detectable cells.
- **Proposed fix (watch-list #4):** in-flight missiles resolve in **overtime** after turn 30 before scoring, and launches on turns 29–30 earn double Infamy.

---

## 13.6 Balance Watch-List (likely degenerate strategies and proposed fixes)

| # | Strategy | Why it may be degenerate | Detection metric | Proposed fix (in order of preference) |
|---|---|---|---|---|
| 1 | **Eschaton Spoiler** | A player certain to lose at Armistice is indifferent between losing and ESCHATON (both are "a loss"), so they can extort with the threat of pushing Doom to 100. | Share of Eschaton games where the Eschaton-pusher trailed at turn 25 by > 15 points | League scoring **Win 3 / Loss 1 / Eschaton 0 for both**; the player whose launch crosses 100 is recorded as "Aggressor" (rating −). Add a *Concede with Terms* option worth 1.5. |
| 2 | **Same-turn uninterceptable strikes** (Twin Diagonal SLBM; *Blind-and-Knife*: Cannon kills the Watchtower, then a same-turn SLBM hits a silo with no LoW and no intercept; see Puzzle P3) | Interceptors only engage missiles visible at orders, so 1-turn flights bypass all defense. | % of strategic hits with flight ≤ 1 turn; Leviathan-on-(0,7)/(12,7) frequency | **Zone Intercept:** a charge may be left on *Auto*. It engages the first enemy missile entering its radius at 50% (versus 70% assigned). Alternative: minimum strategic flight time of 2 turns (Leviathan speed 6 → 4). |
| 3 | **Raven bait** | Launch a decoy Raven into radar, trip enemy LoW, recall for a 3-Doom refund: the cheapest bait, at 3 net Doom. | LoW firings triggered by Ravens later recalled | A LoW tripped by a Raven that is later recalled transfers the +2 Infamy to the **recaller** and voids the refund. Or: Ravens trip LoW only within 2 of a Watchtower. |
| 4 | **Turn-30 sucker punch** | No retaliation window on the last turn. | Detonations on turns 29–30 vs the turn-20–28 average | Overtime resolution of everything in flight, plus double Infamy on turns 29–30. Or a hidden end: Armistice at the end of turn 27 + d4 (announced as "talks begin" at turn 27). |
| 5 | **Countervalue farming** | City strikes net +8 to +11 Armistice points for the attacker. | Correlation between city hits dealt and Armistice wins | Per-city Infamy +2 → **+4**, or *(module)* City Line +4 Infamy plus Soot effects. Or score "hostage" cities (D9) for the defender. |
| 6 | **Neutron Blitz** | A Reaper (range 4, radius 1, structures intact) clears capital defenders, then a Division walks in for an instant win. The capital is 6 rows from the Front. | Decapitation wins with a Reaper used within 2 turns before | Capital defender +2 strength (like a structure bonus doubled), or entering the capital requires holding it through the next ground phase. |
| 7 | **Shield turtle** | A3 + A6 (one free 85% intercept/turn plus 3-charge batteries reloading 1/turn) makes strategic attack futile, then the turtle wins on the ground. | Win rate of A6 completers; average strategic hits suffered after A6 | Already taxed (+1 RP/turn to the opponent). If needed: A6 interceptor fires only at Doom ≥ 25, or its auto-intercept also trips the owner's Firebreak counter. |
| 8 | **Madman decoy fog** | K4 hides counts, so counting inference dies and decoys at 2 IP become maximal. | Decoy share of launches for K4 owners > 50% | K4 holders' decoys cost 3 IP; K4 hides the split but shows the **total** payload count. |
| 9 | **Starting Silo Duel** | Mirror setup puts both Spires on file x = 10: a first-strike race on turn 1 if LoW is unarmed. | Strategic launches on turns 1–3 | Switch to **point symmetry** (180° rotation; Red Spire at (2,0)), which breaks the shared file. This also changes the Twin Diagonals, so retest 13.4.1. |
| 10 | **Cold Peace stall** | No detonations; game decided by small cell differences; low drama. | Detonation-free share > 50% among experienced players | Add War Aims *(module)*, or award +1 score per turn to the player with more Front cells. |
| 11 | **Resolve farming** | C3 Propaganda (+1/turn) plus K6 Hotline (+1 per quiet turn) gives up to +2 Resolve/turn, about +40 over a quiet game. | Final Resolve > 50 | **Resolve cap 40**, or C3 stops while K6 is active. |
| 12 | **Kraken inevitability** | Invisible, ABM-immune, salted W3 on a coastal cell. Columns 1 and 11 hold cities (2,10) and (10,10). | Kraken pick rate and win rate | A4 is the counter; if pick rate exceeds 40%, Kraken also requires an Alert of 2 or less *(module)* and is revealed on launch for 1 step. |
| 13 | **Halo first strike** | Invisible, uninterceptable, no LoW: the perfect counter-silo weapon. | Spires destroyed by Halo before firing | Leviathans are the intended answer. If insufficient: Halo launch is public (lane hidden), +2 Doom. |
| 14 | **Hydra post-commit split** | Interception matters only against the bus; the 3 W1 land within 2 of the target after commitments. | Hydra hit-rate vs Spire hit-rate | Bus speed 4 is the counterweight. If needed, Watchtower Track shows a 5-cell zone for Hydras. |
| 15 | **Paired volleys** (13.2 #8) | Clustering is intended, but if it makes cooling irrelevant, Doom races out of control. | Share of turns with exactly one launcher | Acceptable if Eschaton stays in 8–15%. Otherwise cooling −4. |

---

## 13.7 Playtest Metrics to Log

| # | Metric | Target band (experienced players) |
|---|---|---|
| 1 | ESCHATON rate | 8–15% |
| 2 | Detonation-free games | 20–35% |
| 3 | Win-path split: Armistice / Decapitation / Collapse | 50–65 / 10–20 / 15–25% |
| 4 | Blue vs Red win rate | 48–52% |
| 5 | First-detonation turn (median, IQR) | 10–16 |
| 6 | Peak Doom (median) | 55–75 |
| 7 | Turns spent at Doom ≥ 50 / ≥ 75 | 4–8 / 0–3 |
| 8 | Decoy share of strategic launches | 25–40% |
| 9 | Interceptor charges spent on decoys | 30–45% (near indifference) |
| 10 | Intercept attempts on contacts with P(real) < p\* | log, for teaching |
| 11 | LoW firings by cause (real / decoy / phantom / Raven-recalled) | phantom + decoy < 40% of firings |
| 12 | Standing-order arm rate by turn | rising curve, not flat 100% |
| 13 | Strategic hits with flight ≤ 1 turn | < 20% |
| 14 | City hits per game, and Armistice-winner correlation | correlation ≤ 0.2 |
| 15 | Research pick rate per node; win rate when picked | no node > 70% pick among winners |
| 16 | Opening frequency and win rate | top opening < 35% of games |
| 17 | Comeback rate (trailing by ≥ 10 at turn 15, wins) | ≥ 25% |
| 18 | Final Armistice margin (median) | 5–15 points |
| 19 | Leviathan first-detection turn | median > turn 10 |
| 20 | Infamy at game end (winner / loser) | winner < loser in ≥ 55% |
| 21 | Order-entry time per turn | < 90 s median |
| 22 | Game length | 60–90 min, 22–30 turns |
| 23 | *(module)* Credibility at end vs win | positive, ≤ 0.3 correlation |
| 24 | *(module)* Firebreak reached (distribution) | III or above in ≤ 40% |
| 25 | *(module)* Incident-caused escalations (Rogue, Accidental Arming, phantoms tripping LoW) | 5–12% of games crossing Taboo |
| 26 | Headless events; Dead Hand firings | Headless ≤ 15% of games |
| 27 | Subjective tension rating per turn (in-app 1–5 poll) | rising arc, peak at Doom 50–75 |

---

## 13.8 Teaching Strategy (short)

Teach players to ask four questions every turn:
1. **Whose rays cross my valuables?**
2. **What can arrive with no warning** (instant weapons, 1-turn flights)?
3. **What is P(real)** for each contact, by counting?
4. **What does the Doom headroom let either of us do?**

---

## 13.9 Open Design Questions (25)

1. **Interceptor stacking:** may 2+ charges from one or more sites be assigned to the same missile, with independent rolls? This changes the PenAids and Blotto tables.
2. **Same-turn interception:** may assignments target missiles launched this turn? If not, adopt Zone Intercept (watch-list #2)?
3. **Arsenal count timing:** confirm counts decrement on reveal, not launch (12.0.4). Otherwise hidden payloads leak at launch.
4. **Missiles in flight at end of turn 30:** discarded, or resolved in overtime?
5. **Phantom contacts:** do they get a Track zone, can they absorb interceptor charges, and do they show a payload "fizzle" reveal?
6. **Recalled Raven trips LoW:** who takes the Infamy (watch-list #3)?
7. **Mirror vs point-symmetric setup:** the shared Spire file x = 10 and the Twin Diagonals both derive from mirroring.
8. **Territory scoring:** do sea cells count toward "owned cells ÷ 5"? (91 vs 77 cells.)
9. **Fallout decay timing:** does freshly placed fallout decay on its placement turn?
10. **Capital pop:** does capital damage also reduce pop (and Armistice score), or only Resolve?
11. **Headless Resolve floor:** is the overkill-shield (13.4.9) intended? Should Headless Resolve still decline, with surrender deferred?
12. **Simultaneous Decapitation:** if both players enter enemy capitals in the same ground phase, is it a draw, or does Armistice scoring decide?
13. **Cannon shell loading:** is the load action visible (but not which Cannon), or fully hidden?
14. **Cooling curve:** should cooling scale with Doom (e.g. −5 below 25, −3 at 25–49, −2 at 50+) to make the Brink sticky?
15. **Resolve cap:** 40? (Watch-list #11.)
16. **League scoring:** adopt 3/1/0 with Eschaton = 0 for both (watch-list #1)?
17. **Standing-order retargeting:** free each turn, or a unit action? (This affects LoW predictability.)
18. **Hydra split warheads:** can the 3 W1 be intercepted individually on the split step?
19. **Kraken counterplay:** is A4 enough, or does the Kraken need a launch tell?
20. **Incident density:** is 75% non-Quiet too swingy for competitive play? Should there be a ranked "Lite deck" of 20 cards with 50% Quiet?
21. **Credibility vs Resolve weight:** is ±5 at Armistice enough to make Doctrine breaches hurt?
22. **Sea-burst fallout:** does a demonstration shot at sea drift plume onto the coast?
23. **3–4 player Doom:** keep costs as they are (faster Eschaton), or scale launch Doom ×0.75?
24. **AI opponent:** depth-limited search with determinized information sets (ISMCTS), or CFR on an abstracted "posture" game? What abstraction preserves the bluffing?
25. **Teaching layers:** is the order Ground → Warheads → Decoys/Interceptors → LoW → Research → Modules right, or should LoW come before decoys because it creates the core tension?
