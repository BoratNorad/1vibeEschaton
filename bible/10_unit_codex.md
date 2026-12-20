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
