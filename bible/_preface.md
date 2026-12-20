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

