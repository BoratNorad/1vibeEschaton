# 04 — Weapon Effects, Weapon Development, and the Research Tree

Research notes for **Eschaton**, an abstract strategy board game about nuclear war. This file covers weapon effects, weapon development, a research tree with 63 nodes, and the economy that feeds it.

---

## 0. Sources read

I started at *Tactical nuclear weapon* and read these Wikipedia articles with WebFetch in December 2026:

1. Tactical nuclear weapon
2. Effects of nuclear explosions
3. Nuclear fallout
4. Nuclear electromagnetic pulse
5. Neutron bomb
6. Salted bomb
7. Nuclear winter
8. Air burst
9. Nuclear weapon design (gun-type, implosion, levitated pit, boosting, staging, linear implosion)
10. Boosted fission weapon
11. Thermonuclear weapon
12. Pure fusion weapon
13. Circular error probable
14. Enriched uranium
15. Reactor-grade plutonium
16. Nuclear reactor
17. Nuclear weapons testing
18. Nuclear proliferation
19. Fallout shelter
20. Hardened aircraft shelter
21. Civil defense
22. Nuclear weapon yield
23. Multiple independently targetable reentry vehicle (MIRV)
24. Nuclear bunker buster
25. Anti-ballistic missile
26. Dead Hand (Perimeter)

Caveat: several of these pages are very long, and WebFetch read only the first ~100k characters of some. That means the crater data and part of the fallout and winter material were not read. Where I use a figure that did **not** come from these pages, I flag it as *[outside source]*.

---

## 1. Facts that matter for the design

### 1.1 Where the energy goes (Effects of nuclear explosions)
- Blast is about **50%** (50–60% for low yield near sea level). Thermal is about **35%** (35–45%). Prompt radiation is about **5%**, and more for a neutron bomb (about **40%**). Residual radiation (fallout) is **5–10%**.
- **Cube-root scaling.** Radii and optimum burst height grow with Y^(1/3). A tenfold yield increase gives about 2.15x the radius, so the destroyed *area* grows only about 4.6x. The optimum height is about 220 m x Y^(1/3) (0.22 km at 1 kt, 1 km at 100 kt, 4.7 km at 10 Mt).
- Ground ranges for air bursts, in km:

| Effect | 1 kt | 20 kt | 1 Mt | 20 Mt |
|---|---|---|---|---|
| 20 psi (urban areas levelled) | 0.2 | 0.6 | 2.4 | 6.4 |
| 5 psi (most buildings destroyed) | 0.6 | 1.7 | 6.2 | 17 |
| 1 psi (moderate damage) | 1.7 | 4.7 | 17 | 47 |
| 3rd-degree burns | 0.6 | 2.5 | 12 | 38 |
| Lethal prompt radiation (slant range) | 0.8 | 1.4 | 2.3 | 4.7 |

- **Design point:** thermal range overtakes blast range as yield rises, and prompt-radiation range barely grows. Above about 50 kt, prompt radiation "can be largely ignored." Big bombs are fire bombs. Small bombs are radiation bombs.
- About 5 psi destroys most buildings, and 8 psi destroys brick houses. Lungs are damaged at about 70 kPa (10 psi).
- **Firestorms:** Hiroshima had one within about 20 minutes. Nagasaki had none despite the higher yield, so firestorms depend on the target as well as the yield.
- **Radar blackout:** 1 Mt of fission yield can blank VHF/UHF radar over about 400 km for about 5 minutes.

### 1.2 Air burst vs ground burst (Air burst, Fallout, Bunker buster)
- An air burst spreads energy widely, and the reflected wave forms a **Mach stem** that strengthens blast near the ground. It is used against **soft targets**: cities, airfields, radars, mobile ICBMs. Keeping the fireball off the ground means little debris and **little local fallout**.
- A surface burst pulls soil into the cloud. Fallout lands near ground zero within about 1 hour, and more than half lands within 24 hours. It creates a crater and couples energy into the ground, which kills **hardened** targets.
- **Earth penetrators** (B61-11) put more energy into the ground: "a low-yield weapon can produce seismic forces beyond those of a surface burst of twice its yield." The cost is **more local fallout per kiloton**. Containment would need more than 100 m of depth, which penetrators cannot reach.

### 1.3 Fallout (Nuclear fallout, Fallout shelter)
- Fallout comes in three phases. Local fallout arrives in minutes to hours. Intermediate fallout arrives over 1–30 days. Global fallout comes down from the stratosphere over months to years.
- **Plume shape:** Castle Bravo (15 Mt surface burst) left a cigar-shaped area more than 500 km long and up to 100 km wide. Stronger wind makes the plume longer and narrower. The *total* deposited activity does not depend on wind.
- **7–10 rule:** each sevenfold increase in time cuts the dose rate tenfold. Activity drops 50% in the first hour and 80% in the first day. Decay is fast at first and slow later (a power law).
- **Shielding:** a halving thickness is 1 cm of lead, 6 cm of concrete, 9 cm of packed earth, or 150 m of air. Ten halvings give a protection factor of about 1000. A right-angle entrance cuts dose by about 90%. Shelters are planned for about 2 weeks.
- Fission fallout comes mostly from fission products. Clean thermonuclear weapons produce fallout mostly from neutron activation.

### 1.4 EMP (Nuclear electromagnetic pulse)
- **E1** lasts nanoseconds and destroys solid-state electronics; surge protectors are too slow. **E2** is lightning-like, easy to protect against, but arrives right after E1 has disabled protection. **E3** lasts tens to hundreds of seconds, is like a geomagnetic storm, and damages **transformers and long lines**.
- A high-altitude burst affects a **continent-sized area**: 400–500 km over Kansas covers the whole continental US. Starfish Prime (1.44 Mt at 400 km) did damage 1,445 km away in Hawaii.
- For a ground burst, EMP stays within about 16 km and is not notable outside the blast area.
- **Vacuum tubes** are much more resistant, which is why Soviet aircraft kept them. **Fiber optics** are immune. Equipment that is **powered on** is more vulnerable. Reactor containment acts as a Faraday cage.
- Low-yield fission weapons with thin casings make proportionally **more** EMP: a 10 kt weapon can reach about 40% of Starfish's EMP. E3 scales with total yield.

### 1.5 Neutron bomb (ERW)
- Prompt radiation rises to about 40% of energy. The casing lets neutrons out, and 14 MeV fusion neutrons are used. Yield is capped at about **10 kt**. Above that, blast and thermal radii overtake the radiation radius.
- At 1 kt: severe structural damage to about 600 m, **lethal to tank crews to about 690 m**, and incapacitation of people outdoors to about 900 m. Concrete cuts neutron dose by 10x. Boron and hydrogen-rich armor layers help. **Depleted-uranium armor can fission and add dose.**
- It was designed against massed armor. It was also used in an **ABM role** (W66 on Sprint), where neutrons make incoming warheads fizzle.
- It was politically toxic, called the "capitalist bomb" because it kills people and spares property. Allies refused to host it.

### 1.6 Salted bomb
- Salting is meant to "render a large area uninhabitable." Candidate isotopes are cobalt-60, gold-198, tantalum-182, and zinc-65; sodium-24 has a 15 h half-life. Szilard proposed the idea in 1950 as a warning about a doomsday device. *[outside source: Co-60 half-life is about 5.27 years]*.

### 1.7 Nuclear winter
- City firestorms carry soot into the stratosphere. The injection depends on **firestorm energy, not bomb size** (Hiroshima's firestorm released about 1,000x the bomb's energy).
- 100 firestorms put about 1–5 Tg of soot aloft, cooling the planet about 1 °C for 2–3 years. More than 5 Tg causes multi-year food shortages. A full US–USSR war cools the planet by more than 5 °C, and over 80% of the world could starve, **mostly in countries not involved in the war**.
- An India–Pakistan exchange (50 x 15 kt per side) gives about 5 Tg of soot and up to 70% ozone loss at high latitudes.
- The models are contested (the Kuwait oil fires did not match predictions) and depend heavily on assumed firestorm counts.

### 1.8 Weapon development (Design, Boosted, Thermonuclear, Yield, Enrichment, Reactor-grade Pu, Pure fusion)
- **Gun-type:** HEU only. Little Boy used 64 kg of 80% HEU, and **under 2% fissioned**. It is simple, reliable, and was used without a test. **It cannot use plutonium**, which predetonates.
- **Implosion:** Fat Man used 6.2 kg of Pu, and about 20% fissioned. It is efficient but **wide** (1.5 m vs 61 cm) and needs about 3 t of HE.
- **Levitated pit** (Sandstone, 1948): more than 2x Fat Man's yield from similar material.
- **Two-point linear implosion:** inefficient but compact. It is used for artillery shells and demolition munitions.
- **Boosting** (Greenhouse Item, 1951): D-T gas adds neutrons, but fusion supplies only about 1% of the energy. It allows smaller diameters, less Pu, and resistance to predetonation. It gave about a 100x efficiency gain from 1947 to 1971. **Tritium's half-life is 12.3 years**, and it decays to He-3, a neutron poison, so tritium must be **recharged**.
- **Teller–Ulam:** X-rays from the primary compress the secondary. Li-6 deuteride breeds tritium in place. The uranium tamper supplies **more than 80% of the yield** in US weapons **and most of the fallout**. Replacing it with lead gives a clean bomb that is "less fallout but lower yield for its weight." Tsar Bomba was 50 Mt with a lead tamper, and its full configuration was 100 Mt.
- Ivy Mike (1952, 10.4 Mt) used liquid deuterium, weighed about 73 t, and was undeliverable. **Sloika** (layer cake) was an early Soviet alternative capped below 1 Mt.
- **Yield limits:** pure fission is capped (Ivy King reached 500 kt). Fusion has **no known upper limit**.
- **Yield-to-weight:** Little Boy reached about 4 kt/t, modern warheads 600–2,200 kt/t, and the B41 about 5.1 Mt/t. The practical maximum is about 6 Mt/t. Davy Crockett weighed 23 kg for 0.02 kt.
- **MIRV logic:** because destruction scales with the cube root, **many small warheads beat one big one**. Minuteman III replaced one 1.2 Mt warhead with 3 x 170 kt, and better accuracy made up for the lower yield.
- **Enrichment:** LEU is under 20% U-235 (reactors use 3–5%), HEU is 20% or more, weapons-grade is 85% or more. The critical mass of 85% HEU is about 50 kg. Gaseous diffusion takes about 2,400–2,500 kWh/SWU, centrifuges about 40–50 kWh/SWU (about 50x more efficient). The **calutron** was a WWII brute-force method. Laser enrichment (SILEX) is newer. Enrichment leaves **depleted uranium**, used for armor, penetrators, and tampers.
- **Plutonium grades** by Pu-240 content: super-grade under 3%, weapons-grade under 7%, fuel-grade 7–19%, reactor-grade over 19%. Weapons-grade Pu needs **short irradiation (weeks)**. A power reactor at about 45 GWd/t gives roughly 50% Pu-239 and 25% Pu-240. Pu-240 causes predetonation, and yield can fall **10–100x**. Reactor-grade Pu also runs hot. Magnox/PIPPA reactors were **dual-use**, making power and plutonium.
- **Reactors:** graphite and heavy-water reactors run on **natural uranium**, so they need no enrichment. Light-water reactors need enriched fuel. Reprocessing recovers Pu, which is the proliferation risk.
- **Pure fusion:** hypothetical. No fission trigger means no fissile signature, so it would be undetectable by current safeguards. The US spent 1952–1992 on it without success.

### 1.9 Testing, proliferation, defense, C2
- **Test types:** atmospheric, underground, underwater, and exoatmospheric (EMP). Tests validate designs, study effects, and signal resolve. The US ran about 1,054 tests, the USSR about 715.
- The **PTBT (1963)** banned all but underground tests. The **CTBT (1996)** bans everything but is not in force. Since then, states have relied on subcritical tests and **computer simulation (stockpile stewardship)**. Seismic monitoring detects underground tests.
- **Proliferation:** the NPT and IAEA safeguards use accounting, seals, and inspections, but *cannot enforce*. The **Additional Protocol** targets undeclared sites. **Latency/threshold states** can build quickly on demand. The **A.Q. Khan network** sold centrifuges. India built its 1974 bomb from a "peaceful" reactor. UN sanctions follow tests.
- **Hardened aircraft shelters** survive a near miss but not precision weapons. In the Gulf War, a "one-two punch" (blow the doors, then bomb) or a 2,000 lb LGB through the roof destroyed more than half of Iraq's shelters. The alternatives are **dispersal** (Sweden's Bas 90 road bases) and tunnels.
- **ABM:** Spartan (5 Mt, exoatmospheric X-ray kill) and Sprint (1–3 kt ERW, neutron kill). Decoys and debris confuse radar. **MIRV made defense many times more expensive than offense.** The ABM Treaty allowed 100 interceptors at one site. Defenders' own high-altitude bursts **blind their own radar**.
- **Dead Hand / Perimeter:** a "fail-deadly" system armed in a crisis. If its sensors detect nuclear detonations on home soil and contact with command is lost, launch authority passes down, and a **command rocket** relays launch orders. Its purpose was to remove the incentive to decapitate.
- **CEP:** the radius containing 50% of impacts. For a circular normal distribution, 50% land within 1 CEP, 43.7% between 1 and 2 CEP, 6.1% between 2 and 3 CEP, and 0.2% beyond. *[outside source: the arms-control lethality index K ≈ Y^(2/3)/CEP², so halving CEP equals multiplying yield by 8 against hard targets.]*

---

## 2. Effects model on a grid

Use a **hex grid**, where one hex is about a 5–10 km "district." The values below are **abstracted** but follow the real *ratios*: cube-root scaling, fire outranging blast at high yield, and radiation mattering only at low yield.

### 2.1 Yield classes
Each class is about 10x the previous one in energy and about +1 ring in radius, which is the cube-root rule.

| Class | Name | Real analogue | Annihilation ring (≈20 psi) | Blast ring (≈5 psi) | Fire ring (thermal/1 psi) | Prompt-rad ring |
|---|---|---|---|---|---|---|
| Y0 | Micro | Davy Crockett, 0.02 kt | — (GZ blast 1) | — | — | GZ |
| Y1 | Tactical | 1–20 kt | GZ | 0 | 1 | 1 |
| Y2 | Strategic | 100–500 kt | GZ | 1 | 2 | 1 |
| Y3 | Heavy | ~1 Mt | 1 | 2 | 3 | 1 |
| Y4 | Super | ~10 Mt | 1 | 3 | 5 | 1 |
| Y5 | Doomsday | 50+ Mt | 2 | 4 | 7 | 1 |

Ring 0 is the ground zero (GZ) hex. Ring *n* means all hexes within distance *n*. Prompt radiation never extends past ring 1, which encodes the real fact that radiation range barely scales.

### 2.2 Damage levels vs hardness
Each ring deals a **damage value**: Annihilation 3, Blast 2, Fire 1. Every target has a **Hardness** value:

- **H0, Soft:** cities, units in the open, labs, factories, bombers on the ground.
- **H1, Protected:** dug-in troops, shelters, armored units, sheltered aircraft (HAS).
- **H2, Hardened:** missile silos, command bunkers.
- **H3, Deep:** mountain bunkers (Kosvinsky- or Yamantau-type).

Resolution: if damage is greater than hardness, the target is **destroyed**. If damage equals hardness, it is **crippled** (flipped and out of action until repaired). If damage is less than hardness, it is unaffected.

### 2.3 Burst height: the core tactical choice
Choose the burst height when the weapon is committed. The player declares it before rolling scatter.

| Mode | Rings | GZ damage | Fallout | EMP | Notes |
|---|---|---|---|---|---|
| **Air burst** (optimum height) | Blast and Fire rings **+1** (Mach stem, wider spread) | 3 | **None** | Local | Best against cities and soft targets. Can start **firestorms** in city hexes in the Fire ring (Y2+). |
| **Ground burst** | Fire ring **−1** | **4 (crater)** | **Yes**, a plume downwind | Local only | Kills H3 only at Y3+ GZ. Leaves a **Crater** token (impassable for 2 rounds, and permanently costs one slot in the hex). |
| **Penetrator burst** (needs a research node) | Blast and Fire rings **−1** | **5** | **Heavy** (+1 intensity) | None | Treated as one yield class higher *for GZ damage only*. Delivery must be by bomb or slow reentry vehicle. |
| **High-altitude burst** (needs a research node) | **No blast or fire** | 0 | None (adds to the global track at Y3+) | **Huge** (see 2.6) | Also creates **radar blackout**. |

This puts the real counterforce/countervalue doctrine on the board. Cities are killed best with air bursts, which are clean. Silos are killed with ground bursts, which are dirty. So **attacking a player's missiles poisons the land downwind**, which may be your own territory or a neutral player's.

### 2.4 Accuracy: CEP as a scatter mechanic
Every delivery system has a **CEP rating C** (0–3). After declaring the target hex, roll **1d6 for distance** and, if needed, **1d6 for direction** (the 6 hex faces):

| d6 | Deviation | Matches CEP distribution |
|---|---|---|
| 1–3 | Hits the aim hex | about 50% within 1 CEP |
| 4–5 | Moves **C** hexes | about 44% between 1 and 2 CEP |
| 6 | Moves **2C** hexes | about 6% at 2–3 CEP (rounded up, to make it felt) |

- C = 0 means the weapon always hits: terminal-guided or late-era systems.
- Make **yield vs accuracy a real trade**. A hardened target in the GZ hex needs damage 3–5, and the GZ is the only ring that reaches that damage. A miss by one hex drops damage to ring-1 values. So against silos, **accuracy beats yield**. Against cities, which are big and soft, accuracy hardly matters. This reflects the K ≈ Y^(2/3)/CEP² intuition without the math.
- **Optional bracket rule:** a player may fire 2 weapons at the same hard target and take the better scatter roll. This is real "two-on-one" targeting, and it costs warheads.
- **Bombers** roll scatter at C = 1 but may **re-aim** (move the aim point 1 hex) if they survive air defense. This represents human judgment.

### 2.5 Fallout: wind, plume, decay
**Wind:** at the start of each round, the first player rolls a d6 for wind direction, or uses the **jet-stream rule**: direction shifts at most one face per round. Wind **strength** is 1d3.

**Plume placement** happens immediately for each ground or penetrator burst. Place Radiation tokens on the GZ hex and then in a line downwind:

- Plume length equals **yield class + wind strength** hexes. Plume width is 1 hex, widening to 3 hexes from the midpoint for Y3 and above. This is Bravo's cigar shape.
- **Intensity:** the GZ hex starts at intensity **yield class + 1** (penetrator +1, clean warhead −1). Intensity drops by 1 every 2 hexes downwind, with a minimum of 1.
- **Stronger wind gives a longer, thinner plume at the same total.** Total tokens stay roughly constant, which matches the article's "wind-independent casualties."

**Effects of radiation intensity** on a hex:

| Intensity | Effect |
|---|---|
| 4+ (Lethal) | Unsheltered population and units are destroyed if they **start** a turn here. Nothing can be built. |
| 3 (Severe) | Units are crippled. Cities produce 0. Labs are closed. |
| 2 (Hazard) | Units entering lose their action. Production is halved. |
| 1 (Trace) | Bookkeeping only. Counts toward the global contamination track after the game, or toward an "uninhabitable" scoring rule. |

**Decay that follows the 7–10 rule:** tokens record the round they were placed. A token loses 1 intensity when it is **1, 2, 4, and 8 rounds old** (doubling intervals). This gives fast early decay and a long tail, which approximates the real power law (*dose rate ∝ t^-1.2*) using only a round marker. Players can physically stack tokens on a "decay ladder" on the side of the board.

**Salted (cobalt) tokens** use a different ladder: they lose 1 intensity only every **8 rounds**. In practice they are permanent area denial for most of the game.

**Shelters** reduce effective intensity by 2 for population and units inside. A full Swiss-style shelter (from the research tree) reduces it by 3. One halving thickness is not much; ten halvings (factor 1000) is a lot.

### 2.6 EMP
- **Local EMP**, from any surface or air burst: units in the **Blast ring+1** that are **Electronic** (most late-game units, and every "solid-state" upgrade) are crippled for one round. This rarely matters, because the blast already killed them.
- **High-altitude EMP (HEMP)**, from a high-altitude burst. Radius by yield: Y1 4 hexes, Y2 6, Y3 8, Y4 10. These radii are deliberately flat, because EMP scales only with the square root of yield and **low-yield fission weapons are disproportionately good EMP sources**. Inside the radius:
  - **E1:** Electronic units are **Stunned**. They cannot move, fire, or launch next round. This **disables without destroying**. Units **powered on**, meaning those that acted this round or are on alert, are Crippled instead.
  - **E3** (Y3+ only): each Industry hex gets a **Grid Down** token, halving its output until repaired (costs 1 Industry). Long-line infrastructure is hit and short-cabled vehicles are not.
  - **Radar blackout:** Detection and ABM in the radius cannot target anything until the end of the next round. This is the classic precursor strike.
  - **Immune:** units with the *Vacuum-Tube Avionics* or *Fiber/Hardened C3* upgrades, reactors (containment acts as a Faraday cage), and "Analog" early-era units.
- This creates a timing game. **A HEMP the turn before the main strike** blinds the defense and freezes the enemy's alert forces. The cost is a warhead that killed nothing.

### 2.7 Neutron (ERW) warheads
- Available at Y0–Y1 only (the real 10 kt cap).
- The **prompt-radiation ring is +1** (ring 2). Inside it, **all units, including armored H1 units, are destroyed**. Buildings, Industry, and Labs take only the normal blast value of their ring (Y1: GZ only).
- **Buildings survive and can be captured.** This is unique among weapons: it is how you take an enemy factory intact.
- Fallout is minimal: one intensity-1 *activation* token on the GZ hex.
- **DU-armored units** (see Economy) take damage +1 from ERW, because DU fissions. **Borated armor** (a research node) negates ERW against units.
- Political cost: using an ERW costs **2 Prestige** (or Tension), and allies may refuse basing. This is the "capitalist bomb" problem.
- **ABM role:** an ERW interceptor (from the research tree) forces any warhead it engages to roll for **fizzle**: 1–4 drops two yield classes and 5–6 kills it. **Boosted primaries resist**, fizzling only on a 1–2.

### 2.8 Fire, firestorms, and nuclear winter
- When a **city** hex is in the Fire ring of an **air burst of Y2+**, roll a d6. On 4+ (3+ for Dense cities), it becomes a **Firestorm**. The city is destroyed regardless of its hardness, and **1 Soot** is added to the **global Winter Track**.
- **Soot comes from burning cities, not from megatons.** Ten Y1 weapons on ten cities produce more winter than one Y5 weapon on open ground. This is the most important real finding to preserve, because it punishes the "many small warheads on cities" MIRV logic.
- **Winter Track** (shared by all players):
  - 0–4: no effect.
  - **5 (Ozone Hole):** all units in the open suffer −1 production per city each round. This is UV damage to crops.
  - **8 (Famine):** every player loses 1 Population per city per round unless it is fed by a Stockpile.
  - **12 (Nuclear Winter):** all Industry is halved, and research costs +50%.
  - **15 (Eschaton):** the game ends immediately. Either **everyone loses**, or, in a variant, the player with the most *sheltered population* "wins" a pyrrhic victory.
  - Most of the deaths fall on players who did not fire. This gives neutral or third players a reason to intervene.
- Soot is removed at 1 per 3 rounds, reflecting the contested fact that smoke may clear within months or persist.

### 2.9 Global contamination track (optional)
Atmospheric tests, Y4+ ground bursts, and high-altitude bursts each add 1 to a **Global Fallout** track. At thresholds this raises **Tension** for every player and triggers "**Test Ban**" pressure (see the research tree). It is the bomb-pulse and Castle Bravo backlash.

---

## 3. Economy: fissile material, industry, and research

### 3.1 Resources
| Resource | Source | Uses | Special |
|---|---|---|---|
| **Industry (IP)** | Cities and Industry hexes | Build facilities, delivery systems, and units, make Li-D, repair | Hit by EMP E3 (Grid Down) and fallout |
| **Research (RP)** | Labs (in cities) | Buy research nodes | Labs are H0 and are juicy targets |
| **HEU** | Enrichment plants (IP → SWU → HEU) | Gun-type, implosion, primaries | Each HEU produced also gives **1 DU** |
| **Pu (weapons-grade)** | Reactors in *Production* mode | Implosion and boosted primaries | Most efficient fissile |
| **Pu (reactor-grade)** | Reactors in *Power* mode (by-product) | Implosion only, with a fizzle risk | Free, but unreliable |
| **Tritium (T)** | Reactors in *Tritium* mode | Boosting, ERW | **Decays:** lose 1 T for every 4 held at the end of each era (12.3-year half-life) |
| **Lithium deuteride (LiD)** | Industry (2 IP each) after the Li-6 node | Thermonuclear secondaries | Stable |
| **DU** | Enrichment by-product | Dirty tampers (+1 yield class), DU armor | Free and plentiful, which makes uranium users dirty by default |

### 3.2 Facilities
- **Reactor** (graphite or heavy water, runs on natural uranium, no enrichment needed). Each round, choose one mode:
  - *Power:* +2 IP and 1 reactor-grade Pu every other round.
  - *Production:* 1 weapons-grade Pu, no IP. This is the short-burnup cycle.
  - *Tritium:* 1 T, no IP. Tritium competes with plutonium for neutrons.
  This is the Magnox/PIPPA dual-use dilemma, decided every round.
- **Enrichment plant:** convert IP into HEU. A **calutron** costs 4 IP per HEU, **gaseous diffusion** 3 IP, **centrifuge** 1 IP (about 50x more energy-efficient in reality, softened here), and **laser** 1 IP and is concealable. Enrichment plants are **visible** to all players unless they are clandestine.
- **Lab:** produces 1 RP and can be upgraded.
- **Reprocessing plant:** needed before any reactor Pu can be used. It is a separate vulnerable target, a real choke point.
- **Assembly plant:** converts materials into warheads. Its capacity limits warheads per round.

### 3.3 Warhead recipes (the yield-vs-material trade)
| Design | Material cost | Yield | Weight | Reliability | Fallout | Notes |
|---|---|---|---|---|---|---|
| Gun-type | **3 HEU** | Y1 | 3 | **Always works, no test needed** | Normal | Cannot use Pu. Wasteful (under 2% efficiency). |
| Implosion (basic) | 1 WG-Pu **or** 2 HEU | Y1 | 4 (wide) | Untested: fizzles on 1–2 | Normal | Too wide for missiles until *Miniaturization*. |
| Implosion with RG-Pu | 2 RG-Pu | Y1 | 4 | Fizzles (drops 2 classes) on 1–3 | Normal | The "cheap plutonium" trap. |
| Levitated pit | 1 fissile (any) | Y1 (or Y2 at 3 fissile) | 3 | — | Normal | More than 2x efficiency. |
| Linear implosion | 2 fissile | Y0 | 1 | — | Low | Artillery and demolition. |
| Boosted fission | 1 fissile + 1 T | Y2 | 2 | Predetonation-resistant | Normal | **Needs tritium recharge.** |
| Sloika (layer cake) | 2 fissile + 2 LiD | Y3 max | 5 | — | Dirty | Early thermonuclear dead end, capped at Y3. |
| Teller–Ulam | Primary (1 fissile + 1 T) + **1 LiD per class above Y2** | Y3–Y5 | 2 + classes | — | Dirty (DU tamper) | Yield is limited by **LiD and payload**, not fissile. |
| Clean T–U (lead tamper) | as above, no DU | **−1 class** | same | — | **−2 intensity** | The Tsar Bomba choice. |
| Salted | T–U + 1 Cobalt (2 IP) | −1 class | +1 | — | **Persistent** tokens | Area denial or doomsday. |
| ERW | 1 fissile + 2 T | Y1 | 2 | — | Minimal | Section 2.7. |
| Pure fusion | 3 LiD + 2 T + 4 IP | Y0–Y1 | 2 | — | None | **No fissile, invisible to safeguards.** Late-game hypothetical. |

- **Fission is capped at Y2** (Ivy King's 500 kt). Fusion is uncapped but heavy.
- **Weight vs payload:** artillery carries 1, an SRBM 2, a cruise missile 2, an ICBM 4, a bomber 8, and a MIRV bus 4 split among warheads. Miniaturization lowers weight by 1 (minimum 1). This connects warhead design to delivery systems the way it really was: Fat Man was 1.5 m wide.
- **Many small or one big?** A MIRV bus with 3 x Y2 warheads covers more area than 1 x Y3 for the same payload, which is the real cube-root logic. Small warheads on cities make **more firestorms and more soot**, so the efficient choice also feeds the shared doom track.

### 3.4 Interlocks (why the economy forms a web, not a list)
1. **Reactors choose IP, Pu, or T every round.** The economy, the warheads, and the warhead upkeep compete for the same building.
2. **Enrichment produces DU.** Uranium-route players get free dirty yield and DU armor, but DU armor is vulnerable to ERW.
3. **Tritium decays.** A boosted or thermonuclear arsenal has **upkeep**, so a large stockpile drains reactor time forever. A player can *choose* to let warheads lapse into "unboosted" Y1 mode.
4. **Research needs labs in cities, cities produce IP, and cities are the softest targets.** Countervalue strikes also slow the victim's research.
5. **Testing turns warheads into reliability and RP.** Validating a design means spending a real warhead.
6. **Visibility:** enrichment and reprocessing plants are public by default. Others can see a "breakout" coming, which drives first-strike and sanctions dynamics.

---

## 4. Research tree: 7 branches, 63 nodes

**Conventions**
- Cost is in RP. A typical lab output is 1–3 RP per round, so nodes take 1–6 rounds.
- **[X]** marks a mutually exclusive choice: taking one locks the other forever.
- **[R]** marks a rule change, which may affect all players.
- **[H]** marks a node that hurts opponents.
- Prerequisites name node IDs. Every effect is meant to be unique, with no flat percentage bonuses.

### A. Fissile Production (8 nodes)
| ID | Node | Cost | Prereqs | Effect |
|---|---|---|---|---|
| A1 | **Graphite Pile** | 2 | — | Lets you build Reactors (natural uranium, no enrichment). Unlocks *Power* and *Production* modes. |
| A2 | **Calutron Separation** | 2 | — | Lets you build Enrichment plants at 4 IP/HEU. Each plant also counts as a Lab for 0 RP. Brute force, but you can start immediately. |
| A3 | **Gaseous Diffusion** | 4 | A2 | Enrichment costs 3 IP/HEU. The plant **counts as 2 Industry hexes for targeting**: it is huge, visible, and a priority target. |
| A4 | **Gas Centrifuge Cascade** | 6 | A2 | Enrichment costs 1 IP/HEU. Plants can be **split into 2 smaller hexes**, so one strike no longer stops production. |
| A5 | **PUREX Reprocessing** | 4 | A1 | Lets you build a Reprocessing plant. Without it, reactor Pu cannot be used. You may **stockpile Separated Pu**, and while you hold 3 or more, every opponent gains +1 Tension toward you each round. |
| A6 | **Short-Burn Cycling** | 3 | A5 | Reactors in Production mode yield **Super-grade Pu**: implosion designs never fizzle and need no test. |
| A7 | **Tritium Breeding Targets** | 4 | A1 | Unlocks Tritium mode. Once per era, one reactor may run Tritium *and* Production together. |
| A8 | **Laser Isotope Separation** | 8 | A4 | Enrichment plants are **hidden** (place face down; opponents see only a "?" facility). Counters *Safeguards Regime* (D6). |

### B. Warhead Design (12 nodes)
| ID | Node | Cost | Prereqs | Effect |
|---|---|---|---|---|
| B1 | **Gun Assembly** | 1 | — | Gun-type recipe (3 HEU → Y1, always reliable). |
| B2 | **Implosion Lens** | 3 | — | Implosion recipe. Your **first** implosion warhead must be tested (or fizzles on 1–2). |
| B3 | **Levitated Pit** | 3 | B2 | Halves fissile cost of implosion and unlocks the Y2 pure-fission recipe (3 fissile). |
| B4 | **D-T Boosting** | 5 | B3, A7 | Boosted recipe (1 fissile + 1 T → Y2). Boosted warheads ignore *neutron-kill fizzles* from enemy ERW ABMs, except on a 1–2. Tritium upkeep applies. |
| B5 | **Miniaturization** | 5 | B3 | All warhead weights −1. Warheads fit missiles, and implosion is no longer "wide." Unlocks *Linear Implosion* (Y0 shells, weight 1). |
| B6 | **Teller–Ulam Staging** | 8 | B4, E4 | Thermonuclear recipes Y3–Y5. Your first one requires a test **at Y3 or above**, which adds to the Global Fallout track. |
| B6x | **Sloika (Layer Cake)** **[X with B6 until B6 is bought]** | 4 | B3, E4 | Early thermonuclear capped at Y3, weight 5, but needs **no tritium**. Later buying B6 costs 3 RP less. A shortcut that is a dead end. |
| B7 | **Clean Tamper** **[X with B8]** | 4 | B6 | Clean recipe (−1 class, −2 fallout). Firing clean weapons reduces Prestige loss by 1. **Your clean ground bursts do not create plumes of intensity 3 or more.** |
| B8 | **Salted Casing (Cobalt)** **[X with B7] [H]** | 5 | B6 | Salted recipe with persistent tokens. **Doomsday option:** declaring a stockpile of 3 Salted Y4+ weapons as a "Doomsday Device" means any strike on your capital **automatically** detonates them (a fail-deadly deterrent). Opponents must assume it is real. |
| B9 | **Enhanced Radiation (ERW)** | 5 | B4 | ERW recipe and the capture rule (2.7). Unlocks the *ERW Interceptor* in D4. |
| B10 | **Earth Penetrator** | 5 | B5 | Unlocks penetrator bursts (GZ damage 5, heavy fallout). Delivery by bomber or *Maneuvering RV* only. |
| B11 | **Pure Fusion Trigger** | 12 | B6, D7, E6 | Pure-fusion recipe: **no fissile**, invisible to Safeguards and Test Detection, Y0–Y1. Each use generates no fallout tokens but **ignores Arms Control treaties** (they cannot be invoked against it). |

### C. Delivery Systems (9 nodes)
| ID | Node | Cost | Prereqs | Effect |
|---|---|---|---|---|
| C1 | **Strategic Bomber** | 2 | — | Bombers: payload 8, range 6, C = 1, **recallable** (can abort after launch and return the warhead). Can be intercepted by air defense. |
| C2 | **Nuclear Artillery** | 2 | B5 or B1 | Artillery: range 2, payload 1, C = 0 at range 1 and C = 1 at range 2. **Ground units can fire nuclear rounds.** Forward-deployed tactical weapons can be **overrun and captured**. |
| C3 | **Ballistic Missile (SRBM/IRBM)** | 4 | B5 | Missiles: payload 2, range 8, C = 2, cannot be recalled, and **arrive the same round**. |
| C4 | **ICBM** | 6 | C3 | Payload 4, range unlimited, C = 2. Silos are H2. |
| C5 | **Inertial Guidance Mk II** | 5 | C3 | All missiles C − 1. **[R]** Your opponents' H2 silos now count as H1 against your missiles (counterforce becomes viable). This is the node that makes the *enemy's* arsenal vulnerable. |
| C6 | **MIRV Bus** | 7 | C4, B5 | One ICBM carries up to 3 warheads (total weight 4), aimed at separate hexes within 3 of each other. **[H]** Each MIRV you deploy gives every opponent +1 Tension (destabilizing, use-or-lose). |
| C7 | **Ballistic Missile Submarine (SLBM)** | 8 | C3, E5 | Submarines are hidden (secret position on a pad). They can only be destroyed by *ASW Sonar Net* (D5). They guarantee second strike: **you cannot be eliminated while a sub survives**. |
| C8 | **Cruise Missile (Terrain-Following)** | 5 | B5, C3 | Payload 2, range 6, C = 0. **Ignores radar and ABM**, but can be shot down by fighters or air defense on a 5–6. Slow: it arrives at the **end** of the next round, so it cannot be used for a first strike. |
| C9 | **Maneuvering Reentry Vehicle / HGV** | 9 | C6 or C5 | Missile warheads **ignore the first ABM intercept roll** and can perform penetrator bursts. |

### D. Defense & Detection (8 nodes)
| ID | Node | Cost | Prereqs | Effect |
|---|---|---|---|---|
| D1 | **Early-Warning Radar (DEW Line)** | 2 | — | Incoming missiles are **revealed** at launch, so the defender may react with Launch on Warning (G3) before impact. Radar sites are H0. |
| D2 | **Hardened Aircraft Shelters** | 3 | E1 | Bombers on the ground become H1. **But** an attacker with C5 or precision-guidance doctrine treats them as H0 (the Gulf War "one-two punch"). |
| D3 | **Dispersal Bases (Bas 90)** **[X with D2]** | 3 | E1 | Bombers may base on any friendly road hex (mobile, H0). An attacker must target each one separately. Each base costs 1 IP per round in upkeep. |
| D4 | **Nuclear ABM (Spartan/Sprint)** | 7 | D1, B4 | Build ABM sites (limit of 1 per city). Each site rolls to intercept one incoming warhead (5–6, or 4–6 with ERW interceptors from B9). **Intercepts are themselves high-altitude bursts**: they blind *your own* radar for a round (your radar is subject to blackout). |
| D5 | **ASW Sonar Net** | 6 | D1, E3 | Once per round, search a sea zone. Any enemy sub there is revealed and attackable. **[H]** It directly undermines opponents' C7 second-strike guarantee. |
| D6 | **Safeguards Regime (IAEA)** **[R] [H]** | 4 | G1 | Every player's Enrichment and Reprocessing plants **must be placed face up**, and their fissile stocks are public. Players who refuse (any hidden facility) gain +2 Tension with all others. Counter: A8. |
| D7 | **Seismic Test Detection** **[H]** | 3 | D1 | You learn the **yield class and design** of any test anywhere, and may **copy** (buy at half cost) the warhead node an opponent just tested. This represents radiochemical forensics. |
| D8 | **Vacuum-Tube Hardening** **[X with E7]** | 3 | — | Your units are **EMP-immune** (not Electronic), but your missiles' C is permanently at least 1 (analog guidance). Soviet-style resilience against precision. |

### E. Industry & Economy (9 nodes)
| ID | Node | Cost | Prereqs | Effect |
|---|---|---|---|---|
| E1 | **Military-Industrial Complex** | 2 | — | Industry hexes can build delivery units directly. Once per round, convert 2 IP into 1 RP. |
| E2 | **Dual-Use Power Program** | 3 | A1 | Reactors in *Power* mode also give **+1 RP** (civil science). But each one counts as "latent capability": opponents gain Tension only from your reactors in *Production* mode, so you can hide intent behind power. |
| E3 | **Heavy Engineering** | 3 | E1 | Repairing Crippled facilities costs 1 IP instead of 2. Craters can be filled (removed) for 2 IP. |
| E4 | **Lithium-6 Separation** | 4 | E1 | Lets Industry produce LiD (2 IP each). Required for thermonuclear designs. |
| E5 | **Naval Shipyards** | 4 | E1 | Build submarines and surface navy. Coastal cities produce +1 IP when not irradiated. |
| E6 | **Supercomputing (Stockpile Stewardship)** | 6 | E1, G1 | **Replaces testing**: you may certify a design without detonating it (costs 3 RP instead of a warhead), and it adds nothing to Global Fallout. Required for B11. |
| E7 | **Solid-State Electronics** **[X with D8]** | 4 | E1 | All your missiles C − 1, and labs produce +1 RP. All your units are **Electronic** (vulnerable to EMP E1). |
| E8 | **Hardened Grid & Fiber** | 5 | E7 or E3 | Immune to E3 Grid Down. Your C3 network is EMP-immune, so you are not affected by "loss of command" (see G6). |
| E9 | **Strategic Stockpiles** | 3 | E1 | Store up to 5 IP as "Food/Stock" tokens. Each token protects 1 city from Famine for a round on the Winter Track. |

### F. Civil Defense & Society (7 nodes)
| ID | Node | Cost | Prereqs | Effect |
|---|---|---|---|---|
| F1 | **Duck and Cover** | 1 | — | When a city is destroyed by Blast (not Annihilation), keep 1 Population token as survivors. Survivors can resettle. |
| F2 | **Sirens & CONELRAD** | 2 | D1 or F1 | When you have Early Warning (D1), sheltered cities in the Fire ring are only Crippled, not destroyed. |
| F3 | **Swiss Universal Shelters** **[X with F4]** | 6 | F2, E3 | Every city counts as Sheltered (fallout intensity −3 for population, H1 against blast). Cities cost +1 IP to found. **[R]** Opponents' "countervalue" attacks on you yield half victory points. |
| F4 | **Crisis Relocation** **[X with F3]** | 4 | F2 | Once per game, as a declared action, **evacuate** all cities: population moves to the countryside and cities produce 0 for 2 rounds. **[H]** Evacuating is a visible signal: all opponents gain +3 Tension and may treat it as preparation for a first strike. |
| F5 | **Kearny Fallout Meters** | 2 | F1 | You see the exact decay ladder of all radiation tokens. Your units and population can move through intensity-2 hexes without losing actions. |
| F6 | **Continuity of Government** | 5 | F3 or F4, G2 | Your capital can be **relocated** once to any friendly hex. Destroying the capital no longer triggers "Loss of Command" (G6). |
| F7 | **Recovery Administration** | 4 | F1, E3 | After a strike, destroyed cities can be **rebuilt** at half cost if they are not in an intensity-2+ hex. Each rebuilt city returns 1 RP of "reconstruction research." |

### G. Command, Control & Doctrine (10 nodes)
| ID | Node | Cost | Prereqs | Effect |
|---|---|---|---|---|
| G1 | **Arms Control Diplomacy** | 2 | — | You may **propose treaties** (PTBT, ABM, START-style limits). If all players accept, the treaty becomes a public rule. A player who breaks it loses Prestige and must reveal all their facilities. |
| G2 | **Hardened Command Bunker** | 3 | E3 | Your command post is H3. Required for G4 and F6. |
| G3 | **Launch on Warning** **[X with G5]** | 4 | D1 | When incoming missiles are revealed, you may **fire all alert-ready missiles before impact**. Risk: each round in crisis, roll a d6. On a 1 there is a **false alarm**, and you must either launch one missile at a random opponent or lose 2 Prestige by standing down. |
| G4 | **Dead Hand (Perimeter)** **[H]** | 7 | G2, D1 | Fail-deadly. If your capital and command are destroyed, **all** surviving launchers fire automatically at targets you pre-recorded secretly at activation. Decapitation strikes against you become suicidal, but you lose control: you cannot cancel the launch, even for a peace deal. |
| G5 | **Ride-Out Doctrine** **[X with G3]** | 3 | G2 | You never launch on warning. In exchange, your **retaliatory strikes ignore enemy ABM rolls on the first round** (pre-planned penetration). Your opponents get no "false alarm" risk from you, so their Tension toward you rises half as fast. |
| G6 | **Flexible Response** **[X with G7]** | 4 | G1 | You may make **limited strikes** (one warhead, Y0–Y2) without triggering automatic total retaliation. **[R]** Opponents' Dead Hand and Doomsday devices ignore Y0–Y1 strikes on non-capital hexes. Escalation ladder rules apply. |
| G7 | **Massive Retaliation** **[X with G6]** | 3 | G1 | Any nuclear attack on you or an ally lets you fire **every** delivery vehicle in one free action. **[H]** Opponents adjacent to you need 1 more Tension to start a war, because deterrence is credible. But you can never make a limited strike. |
| G8 | **Nuclear Sharing** | 4 | G1, C1 | Place up to 2 of your warheads with an ally. They can deliver them with their own units, which extends your range. If the ally is overrun, the warheads may be captured. |
| G9 | **Proliferation Network (A.Q. Khan)** **[H]** | 3 | A4 | Once per round, **sell** any of your fissile or warhead nodes to another player for IP. That player pays half the RP cost. Each sale adds +1 Global Tension and makes you a *Pariah* target under Safeguards (D6). |
| G10 | **Counterforce Targeting Doctrine** | 5 | C5, G2 | Your first strike may target **only** enemy launchers (no cities) and earns a "Clean First Strike" bonus: enemy retaliation is limited to surviving launchers (no Dead Hand trigger) unless the enemy has G4. Ground bursts are required, and their fallout drifts as normal. |

### 4.1 Tree overview
```
FISSILE    A1 Pile ─┬─ A5 PUREX ── A6 Short-Burn
                    ├─ A7 Tritium
           A2 Calutron ─┬─ A3 Diffusion
                        └─ A4 Centrifuge ── A8 Laser ; G9 Khan
WARHEAD    B1 Gun
           B2 Implosion ── B3 Levitated ─┬─ B4 Boost(+A7) ─┬─ B6 T-U(+E4) ─┬─ B7 Clean  [X]
                                         │                 │               ├─ B8 Salted [X]
                                         │                 │               └─ B11 Pure Fusion(+D7,E6)
                                         │                 └─ B9 ERW
                                         ├─ B5 Miniaturize ── B10 Penetrator
                                         └─ B6x Sloika(+E4) [shortcut]
DELIVERY   C1 Bomber   C2 Artillery   C3 Missile ─┬─ C4 ICBM ── C6 MIRV ── C9 MaRV
                                                  ├─ C5 Guidance ─────────┘
                                                  ├─ C7 SLBM(+E5)
                                                  └─ C8 Cruise
DEFENSE    D1 Radar ─┬─ D4 ABM(+B4) ; D5 ASW(+E3) ; D7 Seismic ; F2
                     └─ G3/G4
           D2 HAS [X] D3 Dispersal     D8 Vacuum Tubes [X] E7 Solid State
           D6 Safeguards (G1)
INDUSTRY   E1 MIC ─┬─ E3 Heavy Eng ── E8 Grid
                   ├─ E4 Li-6 ; E5 Shipyards ; E9 Stockpiles
                   ├─ E6 Supercomputing (+G1)
                   └─ E7 Solid-State [X D8]
           A1 ── E2 Dual-Use Power
CIVIL      F1 Duck&Cover ─┬─ F2 Sirens ─┬─ F3 Swiss [X] F4 Relocation ── F6 COG
                          ├─ F5 Kearny  └──────────────
                          └─ F7 Recovery
DOCTRINE   G1 Arms Control ─┬─ G6 Flexible [X] G7 Massive ; G8 Sharing ; D6 ; E6
           G2 Bunker ─┬─ G4 Dead Hand ; G5 Ride-Out [X] G3 LOW ; G10 Counterforce
```
The count is 63 nodes including B6x, with 7 exclusive pairs: B6/B6x (soft), B7/B8, D2/D3, D8/E7, F3/F4, G3/G5, G6/G7.

### 4.2 Design notes on the tree
- **There are two fissile routes, and you need both eventually.** The uranium route (A2–A4) is visible and IP-hungry but enables gun-type bombs without testing. The plutonium route (A1, A5, A6) is cheaper per warhead, needs reprocessing (a choke point), and competes with tritium and IP for reactor time.
- **Testing is a decision, not a formality.** B2 and B6 need a test unless you have E6. Tests feed D7 for spying opponents and add to Global Fallout. A G1 treaty can make atmospheric tests cost Prestige. This reproduces PTBT/CTBT history mechanically.
- **Nodes that hurt others:** C5 (makes enemy silos softer), C6 (raises everyone's Tension), D5 (breaks enemy subs), D6 (forces enemy transparency), D7 (copies enemy tech), F4 (frightens everyone), G4 (makes decapitation suicidal), G7 (raises the war threshold), G9 (spreads tech and tension), B8 (permanent area denial and doomsday).
- **Rule-changers:** C5, D6, F3, G1, G6. Plus B11, which ignores treaties.
- **Non-weapon upgrades:** labs (E2, E6, E7), cities (F1–F7, E5), industry (E1, E3, E8, E9), and units (D2, D3, D8, E7, B9 capture, C2 artillery).
- **Self-harm built in:** D4 blinds your own radar. E7 makes you EMP-vulnerable. G3 risks false alarms. G4 removes your off-switch. B8 poisons the land you might want to take. A5 stockpiles provoke neighbors.

---

## 5. Suggested parameters and open questions
- **Scale:** a 2–4 player map of about 15x15 hexes with 6–8 cities each makes Y3+ yields feel enormous. Y4 Fire ring 5 (6 when air burst) covers most of a player's territory, which is intended: superweapons are deterrents, not tools.
- **Tension/Prestige track:** many nodes reference Tension. It should be the shared clock for when war starts and the main cost of "hurt others" nodes. This needs its own design doc.
- **Victory** could be counted as surviving population plus Prestige minus a Winter-Track penalty, which rewards not firing. Or use a "last command standing" mode, but then the Winter Track ending must make total war self-defeating.
- **Playtest risks:** the A2→A4 rush is probably too strong, so consider a cap of 1 centrifuge per Industry. MIRV plus guidance (C5, C6) may make first strikes dominant, which is historically accurate; C7 subs and G4 are the intended counters. Watch the cost of D4 ABM; historically defense lost the cost exchange, and the game should reflect that.
- **Data I did not verify** (pages truncated): crater dimensions, the detailed fallout dose-rate maps, and the late sections of *Nuclear winter*. The Co-60 half-life and the CEP lethality formula come from outside the fetched pages.
