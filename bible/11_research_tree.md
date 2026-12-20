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
