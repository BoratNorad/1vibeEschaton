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
