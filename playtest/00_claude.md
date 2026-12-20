# Playtest 00: Claude (orchestrator) plays Blue vs a hidden-doctrine AI

Save file: `playtest/saves/claude_g1` (seed 2026). Played through `game/tools/play.js`.

## Turn-by-turn notes

**T1–T2.**
- *Moves:* I opened economically: researched Automation and loaded a hidden W1 shell into a cannon (the public count doesn't move, which is the point). On T2 I built an Industry and a Lab.
- *Red:* built a Crockett and 2 W1s on turn 1. That reads as Hawk.
- *Lost:* my Recon pushed to the front row and died to conventional artillery, which fires before the ground phase. Lesson: the front row is a kill zone for 1-HP units.

**T3.** Red massed pairs of divisions on the front.
- *Nuke check:* every W2 air-burst cell that would wipe them also hit my own row-9 divisions (radius 1). **Friendly-fire geometry is a real constraint once lines are adjacent**, and that's good design.
- *Taboo:* waiting is +EV now. If Red uses a nuke first, I get +5 Resolve and +4 IP. **The taboo rule creates a second-mover incentive**: each side wants the other to go first, which is exactly the Kahn firebreak logic.

**T4.** Three newly built divisions served as adjacency supports the same turn they were built.
- *Result:* this gave strength 4 vs 1 and 3 vs 2. Two attacks and two artillery hits killed 4 Red units.
- *Concern:* **same-turn build + support is very strong.** New units can't act, but they add strength right away, so an IP lead converts directly into front-line wins. Consider making new units give no support on their first turn.

**T5.** I overran Red's isolated division and its Crockett, and artillery killed a recon. I lost one division to artillery.
- *State:* Red has now lost 8 units to my 2. The taboo is intact at Doom 0.
- *AI note:* the AI keeps feeding single units into the front where they get picked off.

## Running observations

- **Research doesn't auto-continue.** After a node completes, `current` goes blank and RP accrues to nothing until you pick again. UX: offer a research queue, or auto-pick the cheapest available node.
- **Orders validation:** you can't move into a cell a friendly unit is leaving this turn, even though the resolver handles move chains. That's a big source of friction in order entry.
- **Conventional artillery is efficient** (50% kill on any 1-HP unit at range 3, free, every turn). It dominates the early front more than nukes do. Probably fine, but watch it.

**T6–T7.** Red's artillery deleted 4 of my front-line divisions over two turns.
- *Timing:* "Retreat" doesn't work against same-turn artillery, because artillery resolves before movement and attacks use start-of-turn positions.
- *Red:* built **6 divisions in one turn**. The AI's economy snowballs.
- *Me:* moved my Leviathan into a lane on Red's massed left wing.

**T8: the taboo breaks, and the core mechanic is fantastic.** I fired a simultaneous triple strike:
1. Sub W2 air burst on 6 massed units (all died, including both cannons and a Crockett).
2. A hidden W1 shell on the second cannon.
3. A TEL W2 at Red's industry/lab/radar cluster.

In the **same resolution**:
- A Red sub I never saw at (0,4) fired a W2 into my massed center. It killed my cannon, TEL, 2 divisions and **both of my radars**.
- My SLBM entering Red's radar **tripped Red's Launch-on-Warning order**, and their Spire auto-fired at my Spire.

This was the most dramatic turn of any game I've seen. Simultaneous orders plus standing orders make the exact story the design wants.

**BUG/RULES: shoot-and-scoot is useless against same-turn strikes.** The scoot resolves in the ground phase, *after* impacts, so my TEL died before moving. Fix: resolve the scoot right after the TEL's launch, before flight and impacts.

**T9.**
- *My hits:* the TEL W2 landed and destroyed Red's Industry, Lab, Radar and a Recon.
- *Red's hit:* a TEL W2 at (10,9) killed 4 divisions **and destroyed my city at (10,10)**. My dispersal moves happened *after* impact (same timing problem).
- **Lesson:** dispersal is a *next-turn* decision. You must disperse before the threat is visible. Interesting, but it makes TEL strikes (flight time of 1 turn, invisible on launch turn) much stronger than the "Flight Time" pillar intends. TELs effectively have zero warning.
- *Me:* launched a counterforce W2 ground burst from my Spire at Red's Spire (3-turn flight up column 10).

**T10: the radar track works.**
- *Zones:* Red's Spire missile showed predicted zone = my Spire. The TEL missile showed zone (9,7)–(9,9) = my cannon.
- *Defense:* my SAM intercepted the TEL missile, revealing a W2. Both ABM shots on the Spire missile missed (9% chance). It was only a W1 ground, and my hardened Spire survived on 1 HP.
- *Cannon:* fired its W1 shell before it could be killed.
- *Score:* Doom 45, Resolve 23 vs 32, armistice score 60 vs 77. I'm behind because **breaking the taboo cost me Infamy 4 and gave Red +5 Resolve and +4 IP**, and Red has since destroyed one of my cities. Red is ahead on points even though I killed far more units. Resolve and score don't care about unit kills at all.

**T11–T13.**
- *Defense:* the v1.1 auto-engage rule paid off when my ABM shot down a surprise SLBM W2 from Red's hidden sub.
- *Counterforce:* my W2 ground burst destroyed Red's Spire.
- *Sub duel:* my sub killed Red's revealed sub (subs live only in sea columns 0/12, so they're always on each other's lanes. Neat geometry).
- **Standing orders bite back:** Red nuked my radar, which **auto-fired my Ride-Out order** at Red's city (10,4). That was a countervalue escalation I'd pre-committed to three turns earlier and no longer wanted. It's exactly the commitment-device logic the design is after.

**T14–T17: Midnight.**
- *Defense:* a SAM built that very turn auto-engaged and killed **two** Red TEL W2s.
- *The death clock:* Doom 76 put me past Midnight. I had more Infamy (6 vs 2), so I drained 2 Resolve/turn to Red's 1. **That's a death clock for whoever broke the taboo.**
- *De-escalation:* I tried one quiet turn (Doom −3), but the AI kept launching.
- *Gamble:* my sub's W2 ground burst on Red's capital landed (both ABM shots missed), taking Red **24 → 11 Resolve**.

**T18–T19: lost by decapitation.**
- *Kill shot denied:* my revealed sub sat on the front sea row (0,7) and was sunk by *conventional artillery* before it reloaded.
- *Chicken math:* a second capital hit would have collapsed Red, but Doom 84 + 10 risked hitting 100 (ESCHATON).
- *End:* my center was gutted by TEL W2s, and on T19 a Red division walked into my capital. **Final: Red wins by decapitation on T19.** Resolve 4 vs 10, Doom 84, Infamy 8 vs 2.
- *Spite option:* I declined to drive Doom to 100 out of spite, but I easily could have. **A losing player holds an Eschaton veto.**

## Verdict (Claude, as player and designer)

**The core works.** T8 (simultaneous strikes, a hidden sub reveal, an LoW auto-fire) and T12 (my own Ride-Out firing at a city I no longer wanted to hit) were genuinely great moments. The radar "predicted zone" makes interception a real allocation puzzle, and SAM/ABM auto-engage makes defense worth buying.

**Biggest problems, in my order:**
1. **Taboo + Midnight make first use a slow suicide, regardless of military result.** I killed about 3× more units and still lost every Resolve race. Breaking the taboo gives Infamy, Infamy gives faster Midnight drain, and Midnight is permanent because the AI keeps launching. The two penalties stack. Fix: drop the rally IP, or apply the Midnight extra drain only while the Infamy gap is ≥ 4, or let Infamy decay 1 per 3 quiet turns.
2. **Timing order makes dispersal and shoot-and-scoot useless the turn you need them.** Moves resolve after impacts, and TEL scoot happens in the ground phase. TEL strikes at range ≤ 3 have zero warning, which undercuts the "nothing is instant" pillar. Fixes:
   - (a) scoot resolves immediately after launch;
   - (b) TEL minimum flight = 1 turn (it spawns, then moves next turn);
   - (c) or a "brace" order: a unit may move *before* impacts if it hasn't attacked.
3. **Score ignores what happened on the battlefield.** Armistice = Resolve + pop − Infamy, so unit kills, territory and structures barely count. Add destroyed enemy structures × 1 and territory ÷ 3.
4. **The AI's economy snowballs** (6 divisions/turn), and conventional artillery (free, 50% kill, range 3, fires before movement) dominates the front more than nukes do. Cut to 33%, or have artillery fire after movement.
5. **UX friction:** no research queue; can't move into a cell a friend vacates the same turn; build-site rules are opaque (lots of "illegal site").
6. **Front-row sea cells (0,7)/(12,7) are in conventional artillery range.** Subs there die to free shots, so either that's intended, or artillery shouldn't hit subs.
