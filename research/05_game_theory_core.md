# 05 — Game Theory Core: Structures, Complexity, and the Signature Mechanic for *Eschaton*

*Research brief for an abstract two-player nuclear strategy and tactics game on a grid, with cities, bases, industry, labs, tactical and strategic nuclear units, and a research tree.*

Sources read: Wikipedia articles on Tactical nuclear weapon, Deterrence theory, *The Strategy of Conflict*, Chicken (game), Colonel Blotto, War of attrition (game), Credible threat, Madman theory, Security dilemma, Costly signaling, Focal point, Game complexity, and Twilight Struggle. Some well-known game-theory facts (for example, Prisoner's Dilemma payoffs, Nash and mixed equilibria, and Schelling's "threat that leaves something to chance", which the fetched article only hints at through Kinsley's cliff anecdote) come from standard background knowledge.

---

## 0. TL;DR

- **The theme is about *strategic interaction under the shadow of catastrophe*.** It is not about destruction. The best nuclear game makes players *not* fire most of the time and *feel* every launch. The interesting decisions are "how close to the edge do I dance" (Chicken and brinkmanship), "do they mean it" (credibility and signaling), "where do I put my limited shields" (Blotto), and "fire now or lose the missiles" (preemption and launch-on-warning).
- **#1 recommended signature mechanic: FLIGHT TIME.** Missiles are physical tokens that *travel across the board over several simultaneous turns* with **hidden payloads** (warhead, MIRV, decoy). Every launch opens a **window of dread** in which the defender must choose to intercept (spend scarce shields on what might be a decoy), retaliate now (launch on warning before their silos are hit), or absorb and wait. Every launch is public and costs escalation, so even a bluff is a *costly signal*. It packs Chicken, Blotto, Stratego-style inference, preemption, and use-it-or-lose-it into one visible, tactile system.
- **#2: DEAD HAND DOCTRINE.** Face-down pre-committed retaliation orders that fire automatically when triggered, with bluff cards mixed in. This makes credible threats and salami-slicing below thresholds a central part of play.
- **#3: THE BRINK.** A shared escalation clock fed by a *risk cup*, so escalation raises the *probability* of catastrophe rather than causing it deterministically. This is Schelling's "threat that leaves something to chance" turned into a component.
- **These three stack.** Flight Time is the core turn loop, Dead Hand is the deterrence layer, and The Brink is the global pacing and mutual-loss clock. The game still has *one* hook, the missile in flight, and the other two make it meaningful.

---

## 1. Game-theoretic structures that fit the theme (and why)

### 1.1 Chicken / Hawk-Dove: the master structure
Chicken has two pure equilibria (one swerves, one doesn't), a mixed equilibrium, and a catastrophic outcome if both go straight (−1000 vs ±1 in the canonical matrix). In nuclear crises, as Russell observed, "loss of face" competes with annihilation. Its key features for design:
- **Anti-coordination:** each player wants to do the *opposite* of the other. This produces reading and bluffing, not solved play.
- **Commitment wins:** the player who visibly "throws out the steering wheel" forces the other to swerve. The design must provide *ways to bind yourself* (see Dead Hand) and must make those bindings risky.
- **Correlated equilibrium beats mixing:** a third-party signal (a shared event card, a "hotline" draw) can let both players coordinate on a better outcome. That gives a reason for shared public randomness.

**Board-game translation:** a *shared escalation track* where escalating gives you local advantage while pushing both players toward mutual loss. Twilight Struggle's DEFCON is the proof of concept. If DEFCON hits 1 on your action round, *you* lose. A military-operations requirement *forces* you to keep escalating, so you cannot simply stay passive. Lesson: **pair the cliff with a push toward it.**

### 1.2 Brinkmanship and the threat that leaves something to chance
Brinkmanship is strictly a *move* that deliberately creates shared risk of disaster to coerce. Schelling's insight is that you cannot credibly threaten to *choose* suicide, but you can credibly create a *situation* where disaster *might happen whether or not you want it*. Kinsley's cliff anecdote puts it as convincing the other "that you are prepared to take a higher risk than he is of accidentally falling off the cliff."
**Board-game translation:** escalation should raise the *probability* of an uncontrolled event, not trigger it deterministically. This is the core of The Brink (signature #3). It also lets a disciplined player be "rationally reckless" without the game becoming random, because players *choose* how much risk to add.

### 1.3 War of attrition / all-pay auction
Players choose *how long to hold out*. Costs accrue to both, the winner takes the prize, and both pay at least the loser's bid. In the symmetric mixed equilibrium, expected payoffs are **zero**: the fight dissipates the prize. Overbidding produces Pyrrhic victories.
**Board-game translation:** *bidding for initiative or first strike* with a currency both sides pay (escalation, industry). Standoffs over a contested region, where each round of holding costs readiness, create a natural war of attrition. Use it locally (contesting a city or a strait), not as the whole game, because zero expected value feels bad if it is the main loop.

### 1.4 Colonel Blotto: allocation under simultaneity
Both sides simultaneously split limited resources across battlefields, and each battlefield is won by the larger force. Beyond small totals there is *no pure-strategy optimum*: optimal play is mixed. Variants include unequal battlefield values and asymmetric budgets.
**Board-game translation (excellent fit):**
- Attacker allocates warheads and decoys across targets. Defender allocates interceptors and point defense across cities and bases. Allocations are secret and revealed together.
- Battlefields have *unequal values* (capital > industry > base), so allocation becomes a value-weighted bluffing game.
- *Asymmetric budgets* from research (one player went offense, the other defense) give each match a different Blotto shape.
- Blotto's *unsolvable-in-pure-strategies* nature keeps a game fresh and resistant to rote openings.

### 1.5 Prisoner's Dilemma and the security dilemma: arms races
Each side's defensive buildup looks offensive to the other (Herz, Jervis). The dilemma is most intense when **offensive and defensive weapons are indistinguishable** and **offense has the advantage**. Spirals lead to *preventive* war (strike while ahead) or *preemptive* war (strike before they do).
**Board-game translation:**
- **Dual-use research:** a tech that is defensive in one configuration and offensive in another, researched face-down, so the opponent cannot tell what you are building. Distinguishability becomes a resource: you can *reveal* to reassure, at the cost of information.
- **Destabilizing capstones:** missile defense that would neutralize the opponent's deterrent creates a preventive-war window, so the opponent must strike before it completes. That tension is ready-made.
- **Iterated PD via treaties:** optional arms-limitation agreements (both remove a silo, both skip a research step) with *verification* as a mechanic (spend intel to check). Defection is tempting but detectable with probability.

### 1.6 Credible threats, commitment devices, subgame perfection
A threat is credible only if carrying it out is in your interest *at the moment it is triggered*. Many Nash equilibria rest on non-credible threats and fall apart under backward induction. Commitment devices such as burning bridges, doomsday machines, and automation remove the later choice, which makes the threat credible. *Dr. Strangelove*'s doomsday device failed only because it was revealed too late.
**Board-game translation:** **pre-committed, automatically executed orders** (Dead Hand, signature #2). They are hidden, so the opponent must assess whether a commitment exists. You can *reveal* them to make deterrence work (Strangelove's lesson). Revealing costs your flexibility and tells the opponent exactly where your threshold is, which invites salami tactics just beneath it.

### 1.7 Signaling, costly signaling, madman theory
Cheap talk is discounted, while costly signals separate types because faking them is not worth it. Madman theory tries to make non-credible threats credible through apparent irrationality. The historical record of its success is poor, partly because a "madman" cannot credibly promise *not* to punish compliance.
**Board-game translation:**
- Every visible escalatory act should have a *real* cost (escalation, readiness, industry), so bluffs are possible but never free.
- Decoy launches, alert postures, and forward deployments are signals of varying cost. The opponent reads the cost to estimate sincerity.
- **Madman as reputation:** an optional track that rewards visibly irrational escalation with coercive leverage (the opponent's provocations cost more), but makes de-escalation deals unavailable. That captures the "can't promise restraint" failure mode.

### 1.8 Focal points and thresholds
Without communication, players converge on salient options, such as noon at Grand Central or a 50/50 split. In conflict, *salient lines* (no first use, no strikes on capitals, rivers, borders) become tacitly respected limits. "Tacit maneuvers" such as occupying or evacuating territory communicate intent without words.
**Board-game translation:**
- Board geography should contain **natural firebreaks**: rivers, a demilitarized row, and the tactical/strategic distinction itself.
- The **first nuclear use** should be a large, explicit threshold that flips global rules (escalation rate, available actions). That makes it a focal line both players will negotiate around tacitly.
- Dead Hand triggers reference these focal lines, so thresholds feel natural rather than arbitrary.

### 1.9 Stability–instability paradox
Mutual nuclear capability makes all-out war unlikely and *limited* war more likely (Korea, Vietnam proxies).
**Board-game translation:** this is the **engine of mid-game play**. Strategic forces deter each other at the top, which frees and even encourages conventional and tactical-nuclear maneuvering below the thresholds. The game must make the *sub-threshold* layer rich (a tactical grid battle) and the *top* layer terrifying, and the two must interact.

### 1.10 Mixed strategies and Nash equilibrium as a design target
Good competitive games avoid dominant strategies. If the right play in every key decision is a *mixed* strategy, a probability over options, then reading the opponent always matters and the game cannot be solved by memorization. Blotto, Chicken (mixed equilibrium), matching-pennies interception, and simultaneous orders all have this property. **Design check:** for every core decision, ask whether a rational player should sometimes do each of the main options. If one option is always right, cut or rebalance it.

### 1.11 Fog of war and hidden information
Hidden information turns a game of calculation into a game of *inference*. Stratego's state space (10^115) dwarfs chess (10^44) largely because piece identities are hidden. Thematically, nuclear strategy is *about* uncertainty: where are the subs, which warhead is real, does the doomsday order exist.
**Kinds worth using:**
- *Identity hiding* (Stratego): face-down payloads and research.
- *Location hiding* (Scotland Yard, Fury of Dracula): submarines tracked by sonar pings.
- *Intent hiding:* simultaneous orders and secret doctrine.
- *Public pool, private allocation:* everyone knows you own 3 decoys and 2 MIRVs, but not which is where. This is the key learnability trick: inference becomes counting, not guessing.

### 1.12 Ranking of structures for Eschaton

| Rank | Structure | Why it's the best fit |
|---|---|---|
| 1 | Chicken / brinkmanship with chance | The defining logic of nuclear crisis, and it creates the edge-of-cliff tension |
| 2 | Credible commitment (pre-committed retaliation) | Uniquely nuclear (deterrence *is* commitment), with great bluff potential |
| 3 | Blotto (warheads vs interceptors) | Simultaneous allocation is unsolvable in pure strategies, so it stays fresh |
| 4 | Hidden information and inference | Turns every launch into a mystery, and multiplies the state space |
| 5 | Security dilemma / preventive windows | Gives the research tree a strategic edge and makes "tech race" dramatic |
| 6 | Stability–instability paradox | Justifies a rich tactical layer under the strategic layer |
| 7 | War of attrition | Good for local standoffs and initiative bids, risky as a main loop |
| 8 | Focal points | Shapes board geography and thresholds |
| 9 | Iterated PD (treaties) | A nice optional layer, but adds negotiation overhead |
| 10 | Madman reputation | Flavorful, best as a variant or faction power |

---

## 2. Making the state space and branching factor huge while keeping rules learnable

### 2.1 Benchmarks (from Wikipedia "Game complexity", log10)

| Game | State space | Game tree | Branching factor | Lesson |
|---|---|---|---|---|
| Checkers | 20 | 40 | 2.8 | Few choices, so it gets solved |
| Chess | 44 | 123 | 35 | Heterogeneous pieces, forcing moves |
| Shogi | 71 | 226 | 92 | **Drops** (re-placing captured pieces) explode branching |
| Go 19×19 | 170 | 505 | 250 | Placement anywhere plus a big board |
| Arimaa | 43 | **402** | **17,281** | **Splitting 4 steps across pieces** |
| Stratego | 115 | 535 | ~22 | **Hidden identities** |

Key observations:
- **Arimaa** proves that a small state space can still have an enormous game tree if one turn is a *composite* of several micro-actions distributed across pieces. Its rules are chess-simple.
- **Shogi drops and Go placement** prove that *placement anywhere* is the cheapest way to raise branching.
- **Stratego** proves that hidden identity multiplies *information sets* without adding rules.
- **Simultaneous orders** (Diplomacy) *square* the effective branching, because the joint move space is A × B, and they eliminate tree search in favor of prediction.

### 2.2 Techniques (each with a learnability guard)

1. **Action-point turns split across units (Arimaa).** E.g., 4 Command Points per turn to spend on any mix of move, build, research, launch, and posture. *Guard:* each action is one short verb, and the costs fit on a player-aid card.
2. **Combinatorial placement (Go, Hive, Shogi drops).** Building new units, bases, and interceptor sites *anywhere in your supply network* rather than at fixed spawn points. *Guard:* one placement rule (adjacent to your network or a city).
3. **Simultaneous secret orders (Diplomacy).** Joint move space squared, with Blotto and Chicken logic embedded. *Guard:* resolve with a fixed, printed phase order (Intercept → Move → Impact → Fallout). Few exceptions.
4. **Hidden identity with public pools (Stratego).** Face-down payloads, face-down research, hidden subs. *Guard:* pool composition is public, so inference is counting.
5. **Asymmetric research paths.** A tree with 3–4 branches (e.g., *Triad/Offense, Shield/Defense, Eyes/Intelligence, Industry/Logistics*). Each match players commit to different paths, producing different unit sets and different Blotto budgets. *Guard:* research gives **new verbs on existing components** (a silo can now MIRV) rather than new subsystems.
6. **Multiple viable victory paths.** Forces players to watch several threats at once and widens the space of good plans (Section 4).
7. **Non-transitive (rock-paper-scissors) relationships.** These prevent a single dominant build and drive scouting. Candidate triangles:
   - **Strategic triad:** *ICBM silos* are fast, accurate, and counterforce-capable, but fixed and visible, so they are vulnerable to first strike. *Bombers* are slow but **recallable** (a signaling tool) and can be shot down by air defense. *Submarines* are hidden and survivable but have low accuracy and are hunted by ASW research. *ABM* hurts ICBMs, *air defense* hurts bombers, and *ASW* hurts subs. Each counter is a research branch, so no defender covers all three at once.
   - **Tactical triangle:** *massed armor* beats *dispersed infantry* in a conventional fight. *Tactical nukes* beat *massed armor* (concentration is punished). *Dispersed infantry* beats *tactical nukes* (dispersal wastes yield) but loses to armor. This is the real Cold War dilemma: concentrate to win conventionally, disperse to survive nuclear use.
   - **Information triangle:** *Decoy* beats *Interceptor* (wastes it). *Discrimination radar* beats *Decoy*. *MIRV* beats *discrimination radar* (too many real targets).
8. **Persistent board-altering effects.** Craters and fallout zones permanently change movement and supply, so the board itself evolves (like Go stones that never move). *Guard:* fallout is a token with one rule (blocks supply, decays one step per round).
9. **Dual-use pieces (Twilight Struggle cards, Onitama).** A piece or card can be used for operations *or* its event, and some events help the opponent. **Onitama twist:** when you deploy a technology, a "proliferation" copy goes to the opponent's available pool after a delay. Using your edge teaches the enemy.
10. **Grid size discipline.** Go gets its branching from 361 points. A 12×12 or 13×13 grid is sufficient for Eschaton, because its branching comes from composite turns, simultaneity, and hidden information, not raw size.

### 2.3 Rough complexity estimate for the proposed design
- Command points: 4 per turn over ~15 units and ~40 legal placements gives on the order of 10^5–10^6 composite actions per player per turn (Arimaa-scale).
- Simultaneous: ~10^10–10^12 joint actions per turn.
- Hidden payloads: with ~10 face-down missile/payload tokens drawn from a 3–4 type pool, about 10^4–10^6 possible hidden configurations per information set.
- Over ~20 rounds, the game tree is far beyond Go's 10^505. More importantly, it is **not tree-searchable**: play becomes reading, inference, and bluffing.

### 2.4 Learnability principles (rules budget)
- **One page of verbs:** Move, Build, Research, Launch, Intercept, Posture, Recall, Doctrine.
- **One resolution order,** printed on the board.
- **Public pools** for all hidden things.
- **Escalation as a single currency** that everything feeds into.
- **Teach in layers:** Game 1 is conventional plus Flight Time with warheads only. Game 2 adds decoys and interceptors. Game 3 adds Dead Hand and The Brink.

---

## 3. Ten candidate signature mechanics

Scoring is on five axes (1–5): **Tension** (felt dread per turn), **Depth** (strategic range), **Theme** (feels nuclear), **Novelty** (not seen before in abstract games), and **Elegance** (rules cost).

| Rank | Mechanic | One-line hook | Tens | Depth | Theme | Nov | Eleg | Total |
|---|---|---|---|---|---|---|---|---|
| **1** | **FLIGHT TIME** | Hidden-payload missiles travel across the board over several simultaneous turns; defender intercepts, retaliates on warning, or waits | 5 | 5 | 5 | 4 | 4 | **23** |
| **2** | **DEAD HAND DOCTRINE** | Secret pre-committed retaliation orders that auto-fire when triggered; bluffs mixed in | 5 | 5 | 5 | 4 | 3 | **22** |
| **3** | **THE BRINK** | Shared doomsday clock fed by a risk cup: escalation raises the *chance* of catastrophe | 5 | 4 | 5 | 4 | 4 | **22** |
| 4 | **SALVO (Blotto targeting)** | Each strike round, both secretly allocate warheads/decoys vs interceptors across valued targets | 4 | 4 | 4 | 3 | 5 | 20 |
| 5 | **CRISIS BIDS** | Initiative and first-strike order bid each round with escalation (war of attrition / all-pay) | 4 | 4 | 3 | 3 | 5 | 19 |
| 6 | **SILENT SERVICE** | Hidden-movement submarines tracked by sonar pings; whoever finds subs controls the second-strike balance | 4 | 4 | 5 | 2 | 3 | 18 |
| 7 | **SHARED WIND** | Fallout drifts with a shared wind vector; each player can nudge it, so every strike risks blowing back on you or your allies | 3 | 4 | 4 | 5 | 3 | 19* |
| 8 | **FIREBREAK LADDER** | A rung-by-rung escalation ladder (Kahn); each rung unlocks weapons globally for *both* players, and crossing rungs is a public, irreversible decision | 4 | 4 | 5 | 3 | 4 | 20* |
| 9 | **DUAL-USE LABS** | Face-down research that is ambiguous between offense and defense; revealing reassures but informs; the opponent must decide whether to preventively strike | 3 | 5 | 4 | 4 | 3 | 19 |
| 10 | **HOTLINE TREATIES** | Binding but verifiable arms-control deals; cheating is detectable with probability; violated treaties advance the clock | 3 | 4 | 4 | 3 | 2 | 16 |

*Ranked below some higher totals because they work better as **modules** than as a central hook: the wind is a superb modifier but does not generate decisions every turn by itself, and the ladder overlaps heavily with The Brink.

Other ideas considered and folded in:
- **Launch on warning with bluff launches**, absorbed into Flight Time.
- **Use-it-or-lose-it silos**, absorbed into Flight Time.
- **Proliferation (Onitama card passing)**, a research module.
- **Bomber recall as signaling**, a unit ability inside Flight Time. Launching bombers is a cancelable threat, the purest costly-but-reversible signal.
- **Madman track**, a faction or variant.
- **Mutual hostage cities** (each player places one of their cities in the opponent's control zone at setup), a setup variant creating extended-deterrence dilemmas.

### Why Flight Time edges out Dead Hand and The Brink
- **It is on the board.** Tension is *visible*: a token crawling toward your capital is unforgettable. Dead Hand is in your hand, and The Brink is on a track.
- **It creates decisions on both sides every turn.** The attacker chooses what, where, and when to launch. The defender chooses whether to intercept, retaliate, or wait. Dead Hand decisions are occasional, and The Brink is a modifier.
- **It naturally contains the other structures:** Blotto (interceptors vs inbound), Stratego inference (payload pools), Chicken (do I retaliate on warning?), preemption (use it or lose it), and costly signaling (decoys cost escalation).
- **It scales from tactical to strategic.** Artillery and short-range tactical missiles have 1-turn flight times; ICBMs take 3. The same rule covers every weapon.
- Dead Hand and The Brink both become *more* interesting when missiles take time to arrive, so Flight Time is the right foundation.

---

### 3.1 SIGNATURE #1 — FLIGHT TIME (detailed rules)

**Core idea:** nothing nuclear is instant. A launch places a face-down **Missile token** on the board, and it advances along a declared lane over several rounds. While it flies, both players know *something* is coming, but only the launcher knows *what*. Every missile in flight is a question the defender must answer.

#### Components
- **Missile tokens** (face-down discs), each paired at launch with a face-down **Payload chit** drawn from your private supply.
- **Payload chits** (your supply composition is public, e.g., the starting supply is 4 Warheads, 3 Decoys; research adds more):
  - **Warhead (W1/W2/W3):** yield 1–3. Destroys or damages the target and spreads fallout equal to yield.
  - **Decoy:** no effect on impact. Looks identical in flight.
  - **MIRV** (research): splits at the start of its final flight step into 3 sub-tokens targeting squares within 2 of the original target. The sub-tokens carry hidden chits from a MIRV sub-pool (mix of W1 and Decoy).
  - **Penetration Aid** (research): ignores the first interceptor assigned to it.
- **Interceptor charges**, held at ABM sites, each covering a radius (2 squares base, 3 with research).
- **Escalation track** (feeds The Brink if used; otherwise a simple 0–20 track where 20 = mutual loss).

#### Delivery systems (same rule, different numbers)

| System | Flight time (rounds) | Speed (squares/round) | Notes |
|---|---|---|---|
| Tactical artillery / short-range | 0 (resolves this round) | — | Range 3; can't carry MIRV; escalation +1 |
| Tactical missile | 1 | 4 | Range 6; escalation +1 |
| ICBM (silo) | 2–3 | 6 | Any range; counterforce-accurate; escalation +3 |
| SLBM (sub) | 1–2 | 6 | Launch reveals the sub's square; escalation +3 |
| Bomber | slow, 2–4 | 3 | **Recallable** at any point until impact; shot down by air defense (not ABM); escalation +2 on launch, −1 refunded if recalled |

#### Launching
1. During the secret **Orders** phase, write or plot: launcher, a **lane** (a straight row, column, or diagonal), and a target square on that lane.
2. On reveal, place the Missile token on the launcher with its face-down Payload chit underneath. **Lane is public, target is hidden.** The defender knows the threatened line, not the square.
3. Pay escalation *immediately and publicly*, the same cost whether it carries a warhead or a decoy. **This is the costly-signal rule:** a bluff is never free.

#### Round structure (all simultaneous, fixed resolution order)
1. **Orders:** both players secretly assign command points (4 per round): moves, builds, research, launches, interceptor assignments, recalls.
2. **Reveal.**
3. **Intercept:** each interceptor assigned to a missile within its ABM radius removes it, unless it carries Penetration Aid. **Assignments were written before the reveal**, so you are allocating against missiles you saw *last* round and guessing about new ones. Removed missiles are revealed, so information leaks: if you knock down a decoy, the opponent's remaining pool shifts.
4. **Move:** missiles advance. Missiles reaching their target this round go to Impact.
5. **Launch-on-Warning window:** any player with a missile that will *impact next round* inside their **warning radius** (radar range, a research track) may immediately spend 1 reserve command point per silo to launch it *this round*, outside the normal order phase. A loaded silo destroyed on impact **loses its missile** (use it or lose it). This is the reactive pressure valve.
6. **Impact:** reveal payloads, apply effects (destroy unit, damage city or industry, crater), place fallout.
7. **Fallout and upkeep:** fallout decays or spreads, research progresses, supply is checked.

#### What a defender sees and must decide

| Option | Cost | Risk |
|---|---|---|
| **Intercept** | Interceptor charge (scarce, slow to reload) | It might be a decoy, leaving you defenseless against the real one next round |
| **Launch on warning** | Escalation, and you commit your own missiles | If it was a decoy, *you* just started the nuclear exchange (and on The Brink, you own the risk) |
| **Disperse / evacuate** | Command points (move units, relocate leadership) | Gives up tempo and position elsewhere on the board |
| **Absorb** | Nothing now | If it's real, you lose the target, and possibly the silos you could have fired |

#### Typical turn: the decision tension, narrated
*Round 9. Escalation is at 11 of 20. Red's ICBM launched last round is on the center column, 6 squares from Blue's industrial core. It will arrive in 1 more round. Red's public pool shows 2 Warheads and 2 Decoys remaining unrevealed, plus whatever is under this token. Red also put a bomber in the air two rounds ago and has not recalled it.*

**Blue's dilemma:**
- Blue has 2 interceptor charges at the ABM site covering the industry square. Spending both guarantees the ICBM dies, but the bomber, still out of ABM's reach, is slowly approaching the capital, and air defense there is only 1 point.
- Blue's silo at (4,9) sits **on the same lane** as the ICBM. Is Red aiming at the industry or at the silo? If the silo, Blue should *launch on warning now* or lose that missile.
- Blue counts: Red has spent decoys twice before, both revealed. Red's remaining ratio is 50/50, but Red knows that Blue knows that. A rational Red mixes.
- If Blue launches on warning at Red's capital and Red's ICBM was a decoy, Blue pays +3 escalation (to 14 after Red's earlier cost), crosses the **first-strategic-use** focal line, and hands Red the moral high ground (Red's Dead Hand triggers may fire).

**Red's dilemma:**
- Red's own interceptor coverage is thin because Red spent research on MIRVs, an asymmetric path. If Blue retaliates, Red cannot stop much.
- Red can **recall the bomber**, de-escalating by 1 and signaling restraint, which makes the ICBM look *more* like a bluff. Or Red can keep the bomber on course, making the whole package look committed.
- Red wants Blue to waste interceptors. A decoy ICBM followed by a real bomber is the classic shell game.

Neither side can calculate its way out. The decision is a *mixed strategy* over intercept, retaliate, and absorb, informed by public pool counts, revealed history, and the opponent's escalation tolerance. **Every launch is a micro-game of Chicken with Blotto allocation and Stratego inference.**

#### Why it stays balanced
- **Decoys cost the same escalation as warheads,** so bluffs are possible but never free (costly signaling).
- **Lanes are public,** so the defender always has partial information (no feel-bad surprise kills).
- **Interceptors reload slowly** (1 charge per 2 rounds per site), so defense is a Blotto budget, not a wall.
- **Bombers are recallable,** so there is always a de-escalation tool that is *also* a bluffing tool.
- **Launch on warning exists but is risky,** so it models use-it-or-lose-it without making first strike dominant. Players who keep missiles on subs (hidden, slow to target) do not need to launch on warning, because the triad has a *strategic-stability* payoff.

#### Learnability check
New concepts: a face-down token on a lane, a fixed resolution order, and one reactive window. Everything else (intercept, impact, fallout) is a single-sentence rule. Teach it with warheads only in the first game.

---

### 3.2 SIGNATURE #2 — DEAD HAND DOCTRINE (detailed rules)

**Core idea:** players write *standing orders* in secret before the crisis, and those orders execute automatically when triggered, even if the player would prefer otherwise at that moment. This makes threats credible (subgame-perfect by construction) and creates a hidden-commitment bluffing game.

#### Components
- **Doctrine slots:** 3 per player (research can add a 4th).
- **Trigger cards** (examples):
  - *Any of my cities is struck by a warhead.*
  - *An enemy unit enters [named region / my home rows].*
  - *An enemy strategic missile is launched on a lane through my capital.*
  - *My capital's command post is destroyed* (the true dead hand).
  - *The escalation track reaches X.*
  - *An enemy tactical nuke is used within 3 squares of my units.*
- **Response cards:** *Launch the missile(s) in my* **Locked Silo** *at [target]*; *Release all bombers*; *Escalate +2 and draw a Brink token* (if using The Brink); *Mobilize: gain 3 command points next round*.
- **Bluff card:** a blank Response. Looks identical.
- **Locked silos:** a doctrine that references a silo *locks* it. The missile cannot be used for anything else while locked. **This is the cost that makes doctrine a costly commitment.**

#### Rules
1. **Setting doctrine:** costs 1 command point per card pair. Place a Trigger face-down above a Response face-down in a slot. If the response uses a silo, place a **Lock** marker on that silo publicly. *The opponent sees which silos are locked but not what triggers them,* and a lock can also sit under a bluff (you still pay the lock cost).
2. **Execution is mandatory.** When any trigger condition becomes true, its owner *must* reveal it at the next Impact step, and the response executes. It cannot be declined.
3. **Revocation is slow.** Removing a doctrine requires announcing "Revoking slot N" and waiting 1 full round, during which it remains active. Revocation is visible, so the opponent learns *something*.
4. **Declaration.** You may voluntarily reveal a doctrine at any time. A revealed doctrine stays active. It cannot be revoked for 3 rounds, but it **gains +1 escalation reduction** whenever it deters: if its trigger condition is avoided for a full round while an enemy unit is adjacent to the threshold, you lower escalation by 1. This is Strangelove's lesson as a rule: *a doomsday machine works only if they know about it.*
5. **Intelligence.** Spending 2 command points (or a Spy research ability) lets you peek at one face-down Trigger, but not the Response, so peeking does not tell you whether it is a bluff.

#### Typical turn: the decision tension
Blue has a locked silo facing Red's capital and two face-down doctrines. Red wants to push armor across the river (a focal line) to seize a contested industrial city.
- **Red's question:** is "enemy unit crosses river" one of Blue's triggers? If so, the armor move fires Blue's ICBM automatically and Red has started a strategic exchange over one city. If not, Red gains a city cheaply.
- Red can **salami-slice**: move infantry *to* the riverbank, not across it, to see if Blue reacts or declares. Red can spend 2 CP to peek at one trigger. Red can also send a decoy tactical missile at a Blue unit to test whether "tactical use near my units" is a trigger, at an escalation cost.
- **Blue's question:** declare the river doctrine now and gain deterrence, but tell Red exactly where the line is, so Red will operate one square short of it forever? Or keep it hidden and risk Red blundering into a real war?
- The **stability–instability paradox emerges naturally**: hidden doctrines make Red cautious about big moves, but Red becomes *aggressive* about small, sub-threshold moves that probe for the line.

#### Why it is fun
- It turns deterrence into a **visible but ambiguous** board feature: locked silos are scary, but some are bluffs.
- It rewards **psychological reading** and reputational play across matches.
- It is fully deterministic once set, so there is no randomness in the commitment, only in the opponent's belief.

---

### 3.3 SIGNATURE #3 — THE BRINK (detailed rules)

**Core idea:** a shared **Doomsday Clock** that both players advance. Instead of moving it deterministically, escalatory acts put **risk tokens** into a shared opaque **Crisis Cup**. Each round some tokens are drawn, and drawn tokens move the clock. You never *choose* Armageddon. You choose *how much risk to add*, and whoever's token pushes the clock to midnight carries the blame.

#### Components
- **Clock track:** 0 to 12 (midnight).
- **Crisis Cup** (opaque bag).
- **Risk tokens** in each player's color, plus neutral **Calm** tokens (white).
- **Draw count table:** Clock 0–3 draw 1; 4–6 draw 2; 7–9 draw 3; 10–11 draw 4. Danger accelerates as the clock rises.

#### Rules
1. **Start:** the Cup holds 6 Calm tokens.
2. **Escalation adds risk:** escalatory acts add your colored tokens to the cup. Examples: launch a tactical weapon +1; launch a strategic missile +2; forward-deploy into the border zone +1; go to high alert (+1 command point per round) +1 each round on alert; fail to match a mandated military presence (the Twilight Struggle rule) +1.
3. **De-escalation removes risk:** spending 1 CP lets you remove 1 of *your* tokens (never the opponent's), or add 1 Calm. Recalling a bomber removes 1 of your tokens for free. A mutually agreed hotline action (both spend 1 CP) removes 1 token of each color.
4. **End-of-round draw:** draw tokens per the table. **Calm** goes back with no effect. **Colored** tokens advance the clock by 1 per token; they are set aside (not returned) and *attributed* to that player.
5. **Midnight:** if the clock reaches 12, **Global Exchange** happens. All Dead Hand doctrines fire, all missiles in flight impact, and then the game ends. Scoring: **both players lose** (mutual-loss outcome). For tournament and tie-break purposes only, the player whose token struck midnight is recorded as the *aggressor*, a "you started it" loss. That loss still counts as a loss for both, but it gives a narrative and reputational sting.
6. **Pullback:** at Clock 9+, each player may once per game invoke **Crisis Summit**: both players must spend their next round's orders on de-escalation only, and the cup loses 3 colored tokens of each color (or all of them if fewer). The opponent can decline, but declining adds 2 of the *decliner's* tokens to the cup.

#### Typical turn: the decision tension
The clock is at 8, so 3 tokens are drawn at end of round. The cup holds 6 Calm, 4 Red, and 3 Blue tokens. Red wants to launch a tactical nuke to break Blue's armor concentration (the tactical triangle).
- Launching adds 1 Red token, and the cup becomes 6 Calm, 5 Red, 3 Blue. The chance that at least one of 3 draws is colored is very high. Red is likely to tick the clock, possibly 2–3 ticks, landing at 10–11, where 4 tokens are drawn next round.
- Red can instead spend 2 CP to remove 2 Red tokens *and then* launch, which is the "controlled escalation" option, but those 2 CP were needed to reinforce the river.
- Blue sees Red's risk-taking and must decide whether to match it (escalate to deter) or de-escalate to avoid being *the one* whose token strikes midnight. Since the aggressor flag is cosmetic but the loss is real, **both players want the other to swerve**. This is pure Chicken, with probability doing the steering.

#### Why it is fun
- **Schelling's "threat that leaves something to chance" as a component.** Escalation is a credible tool *because* it is not fully controlled.
- **Pacing:** it naturally creates a rising-tension arc and a ticking finale.
- **Agency within chance:** players choose the token composition, so the risk is legible and computable at the table.
- **The cup is shared:** your tokens can doom both of you, which makes reckless play coercive.

---

### 3.4 The recommended stack (how the three fit together)
- **Flight Time** is the **turn loop**: launches, interceptions, the window of dread.
- **Dead Hand** is the **deterrence layer**: hidden commitments that make certain moves unthinkable and drive sub-threshold play.
- **The Brink** is the **global clock**: pacing, rising tension, and the mutual-loss end state.
- **Interactions:**
  - Every launch (real or decoy) adds risk tokens, so bluffing costs risk.
  - A Dead Hand trigger firing launches missiles that are then *in flight*. The opponent gets a warning window and may respond, so automated retaliation still produces a dramatic multi-round cascade.
  - At midnight, everything in flight lands and every doctrine fires: a spectacular, fully resolved finale.
- **Minimum viable version:** Flight Time plus a plain escalation track (no cup). Add Dead Hand and The Brink as Advanced Rules.

---

## 4. Victory conditions: multiple paths and mutual loss

Design goals: (a) **at least three non-nuclear or limited-nuclear ways to win**, so the game is not just "who nukes harder"; (b) every path is *visible* so the opponent can contest it (like Twilight Struggle's VP track); (c) **mutual loss is real and frequent enough to be feared but rare enough to be avoidable**, roughly 10–20% of games between experienced players.

### 4.1 Paths to victory
1. **Dominance (conventional/territorial).** Control *N* of the key regions (e.g., 5 of 7 marked strategic squares: straits, industrial centers, capitals) at the end of any round. Rewards sub-threshold maneuvering (stability–instability) and the tactical triangle. Like Go territory, contested by presence.
2. **Decapitation.** Occupy the enemy capital with a ground unit for one full round. It requires crossing every threshold, so expect Dead Hand doctrines to fire. High risk, decisive reward. (Hnefatafl lesson: an asymmetric king-escape objective creates a focal piece that both sides orbit.)
3. **Strategic Collapse (countervalue).** Reduce the enemy's surviving **Population + Industry** below a threshold *while your own stays above the survival threshold*. If your strike lowers both sides below survival, it counts as mutual loss, not victory (anti-Pyrrhic rule).
4. **Shield Supremacy (technological).** Complete the **Strategic Defense capstone** and hold it for 2 rounds. This creates a deliberate **preventive-war window**: the capstone is visible on the research track 2–3 steps ahead, so the opponent knows they must strike, sabotage, or win before it completes. This is the security dilemma as a victory condition.
5. **Détente (deterrence or prestige victory).** If the game reaches the final round (e.g., round 20) without midnight, the player with more **Prestige** wins. Prestige is earned by: holding cities, research milestones, deterred aggression (declared doctrines that held), de-escalation actions, and *not* having struck first. It rewards restraint and makes "winning the Cold War without fighting it" a real path.

### 4.2 Mutual loss (everyone loses)
- **Midnight:** the Doomsday Clock reaches 12 (Global Exchange).
- **Nuclear Winter:** total fallout tokens on the board reach a global limit (e.g., 25). Even "winning" strikes push the world toward the cap, so heavy nuclear use is self-limiting. (Optional Shared Wind module: fallout drift decides *whose* territory absorbs it.)
- **Pyrrhic collapse:** both players fall below survival thresholds in the same round.
- **Scoring for leagues:** mutual loss gives 0 to both players, which is worse than any loss by a single victory path (e.g., a normal loss gives 1 point). That makes mutual loss *strictly worse* than conceding to a decisive opponent and gives players a real incentive to swerve. This is the Chicken payoff structure enforced by the scoring rules.

### 4.3 Why this victory structure produces tension
- Paths 1 and 5 reward **restraint**. Paths 2 and 3 reward **escalation**. Path 4 forces **preventive decisions**. Players must constantly re-evaluate which path the opponent is on.
- Mutual loss is the **shared cliff** that makes every escalatory step a Chicken decision.
- No path is safe from interference, so there is no solitaire play.

---

## 5. Lessons from the reference games (applied)

| Game | Core lesson | Application to Eschaton |
|---|---|---|
| **Go** | Simple placement on a big board gives enormous depth. Initiative (*sente*) matters more than material. | Placement-based building. A "sente" concept: forcing launches that demand a response give you initiative. |
| **Chess** | Forcing moves (checks and threats) structure calculation. Heterogeneous pieces. | Missiles in flight are "checks" that demand answers. A distinct unit set. |
| **Hive** | No board, so the placed pieces *are* the board. Pinning matters. | Craters and fallout reshape the board. Supply networks act like Hive's one-hive rule. |
| **Onitama** | Shared, cycling move cards: what you use passes to the opponent. | **Proliferation:** deployed tech passes to the opponent after a delay. |
| **Twilight Struggle** | DEFCON cliff plus a mandated military-ops requirement. Opponent events on your cards. | The Brink cup plus a mandated presence. Dual-use research cards. |
| **Diplomacy** | Simultaneous orders. Support and standoffs. Prediction over calculation. | Simultaneous order phase with a printed resolution order. |
| **Stratego** | Hidden identities with known piece counts give rise to inference and bluffing. | Face-down payloads with public pool counts. |
| **Through the Desert** | Tension between extending your own network and blocking the opponent's, with few pieces per turn. | Supply-network building with limited CP: every build both expands you and blocks them. |
| **Arimaa** | Split steps across pieces lead to giant branching from simple rules, which makes it engine-resistant. | 4 command points per round, freely distributed. |
| **Hnefatafl** | Asymmetric objectives around a key piece. | Decapitation victory centered on the capital. Asymmetric research builds. |

---

## 6. Open design questions to playtest

1. **Flight-time numbers:** do 3-round ICBMs make strategic launches too telegraphed, or is that exactly the tension? Test 2 vs 3.
2. **Decoy ratio:** the starting 4W:3D ratio needs tuning so the defender's interception decision stays near 50/50 in perceived value.
3. **Launch-on-warning abuse:** does reactive launch make first strike pointless? Probably not, because silos are only one leg of the triad. If it does, require radar research for the window.
4. **Cup math:** simulate the Brink cup to target a 10–20% midnight rate among experienced players.
5. **Dead Hand bookkeeping:** keep triggers to a small, precise, iconographic list (~8 cards) to avoid rules arguments.
6. **Game length:** target 60–90 minutes and about 15–20 rounds. Simultaneous orders help speed.
7. **Digital vs physical:** Flight Time and simultaneous orders are trivial in digital form. On a physical board, use order dials or plotted cards, as Diplomacy and Space Empires do.
