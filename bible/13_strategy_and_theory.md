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
