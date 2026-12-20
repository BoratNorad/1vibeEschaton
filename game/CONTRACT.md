# Eschaton v1 — Implementation Contract

Binding interface between `data.js` + `engine.js` (rules), `ai.js` (opponent), and `ui.js` + `index.html` + `style.css` (presentation). The game rules are in `../bible/00_spine.md` sections 0–9. **Where this contract and the spine disagree on an interface, follow the contract. On a rule, follow the spine.**

## Files and load order

Load order in `index.html`: `data.js`, `engine.js`, `ai.js`, `ui.js`.

Everything uses plain browser scripts, with no modules, bundler or libraries. Each file attaches to the global namespace `window.ESC` (`var ESC = window.ESC = window.ESC || {};`). `data.js` and `engine.js` must also run in Node for headless tests: guard with `if (typeof module !== 'undefined') module.exports = ESC;` and use `globalThis`, never `window` directly, in those two files. Node usage:

```js
const ESC = require('./data.js'); require('./engine.js'); require('./ai.js');
```

`data.js` sets `globalThis.ESC`, and the later files reuse it.

## ESC.data (data.js)

```js
ESC.data = {
  W: 13, H: 15, SEA_COLS: [0, 12], MAX_TURNS: 30,
  UNITS:   { division:{ id, name, cost, move, hp, hardened, builtAt:['industry','city','capital'] | ['airbase'] | ['silo'] | ['sea'], requires: researchId|null, ability: 'short signature name', text: 'one-paragraph rules text' }, ... },
  STRUCTS: { capital:{ id, name, cost|null, hp, hardened, income:{ip,rp,fissile}, text }, city, industry, lab, reactor, airbase, abm, sam, radar },
  PAYLOADS:{ W1:{yield:1, fissile:1, ip:1}, W2:{...}, W3:{..., requires:'F4'}, MIRV:{..., requires:'W5'}, DECOY:{yield:0, fissile:0, ip:2} },
  RESEARCH:[ { id:'F1', branch:'Fissile', name, cost, req:['..'], excl:'F5b'|null, text }, ... ],   // all 38 nodes from spine §9
  DOOM: { launch:{cannon:3, crockett:3, tel:3, sapper:3, reaper:2, spire:6, slbm:6, raven:6, mirv:8, fobs:8, kraken:10}, w3:2, city:4, salted:3, cool:3, hotlineCool:8, ravenRefund:3, brink:50, midnight:75 },
  INFAMY: { firstUse:3, city:2, reaper:1, salted:3, fobs:2, kraken:3, falseLaunch:2 },
  SETUP: { ... starting positions for player 0 (mirror for player 1) ... },
  START: { ip:6, rp:0, fissile:2, resolve:30, arsenal:{W1:2,W2:1,W3:0,DECOY:1,MIRV:0} }
};
```

The unit ids are fixed: `division recon crockett cannon tel sapper reaper genie spire hydra leviathan raven kraken`. The structure ids are fixed: `capital city industry lab reactor airbase abm sam radar`. The research ids are exactly as in spine §9 (`F1..F5b, W1..W6, D1..D6, A1..A6, I1..I5, C1..C4 (C2a, C2b), K1..K7`).

## ESC.engine (engine.js): a pure rules engine

```js
ESC.engine = {
  newGame(opts)               // opts: {seed?:number}. Returns a fresh state (players 0=Blue, 1=Red).
  view(state, player)         // deep copy with hidden information removed for `player` (see Visibility)
  unitActions(state, player, unitId)  // [{type, to?, target?, ...}], every legal action for that unit this turn
  buildOptions(state, player) // [{kind:'unit'|'struct'|'payload', type, at?:[x,y], cost:{ip,fissile}}]; `at` is omitted for payloads
  validateOrders(state, player, orders) // {ok:boolean, errors:[string]}
  resolveTurn(state, orders)  // orders = {0:Orders, 1:Orders}. MUTATES and returns {state, events}
  score(state, player)        // armistice score
  cellIndex(x,y), inBounds(x,y), dist(a,b), lanes(from) -> [[dx,dy],...]
  laneCells(state, from, dir) // cells along a ray until the board edge
}
```

Use a seeded RNG stored in `state.rng` (for example mulberry32), so games are reproducible. Do not use `Math.random` in the engine.

### State

```js
{
  turn: 1, rng: <uint32>, W:13, H:15,
  cells: [{terrain:'land'|'sea', owner:0|1|null, fallout:0..3, salted:false, crater:0}],   // index y*W+x
  structures: [{id:'s12', type:'city', owner:0, x, y, hp, maxHp, pop?, charges?, reload?, disabled:0}],
  units:      [{id:'u7', type:'division', owner:0, x, y, hp, hidden:false, shell:null|'W1'|'W2', spent:false, reload:0, standing:null|{target:[x,y], payload:'W2', burst:'ground', trigger:'warning'|'rideout'}, patrol:null|[x,y], disabled:0}],
  missiles:   [{id:'m3', owner:0|1|'phantom', kind:'tel'|'spire'|'slbm'|'mirv'|'raven'|'fobs'|'kraken', x, y, from:[x,y], dir:[dx,dy]|null, path:[[x,y]...]|null, target:[x,y], payload:'W1'|'W2'|'W3'|'MIRV'|'DECOY', burst:'air'|'ground'|'emp'|'salted', speed, launchedTurn, mirvSplit:[[x,y]x3]|null, fakeFor:0|1|null}],
  charges:    [{id, owner, x, y, timer, payload:'W1'}],   // sapper charges
  players: [{ip, rp, fissile, resolve, infamy, arsenal:{W1,W2,W3,DECOY,MIRV}, research:{done:[], current:null, progress:0}, headless:0, launchedThisTurn:false, evacuate:null}, {...}],
  doom: 0, wind:{dir:[dx,dy], next:[dx,dy]}, firstUse:null,
  winner: null | 0 | 1 | 'eschaton', over:false, endReason:'',
  log: [ {turn, text, player?} ]   // human-readable, the latest 200 entries
}
```

### Orders (one per player per turn)

```js
{
  actions: [            // at most one per unit
    {unit:'u7', type:'move',   to:[x,y]},
    {unit:'u7', type:'attack', to:[x,y]},
    {unit:'u3', type:'launch', target:[x,y], payload:'W2', burst:'ground', mode?:'fobs', mirvSplit?:[[x,y],[x,y],[x,y]]}, // spire/hydra/leviathan/raven/tel/kraken
    {unit:'u4', type:'fire',   target:[x,y], nuclear:false},   // cannon (conventional or its shell), crockett, reaper (nuclear only)
    {unit:'u4', type:'loadShell', payload:'W1'},               // cannon
    {unit:'u9', type:'plant',  timer:1|2|3},                   // sapper
    {unit:'u5', type:'scoot',  to:[x,y]},                      // TEL: a launch and a scoot may BOTH be given (the TEL exception)
    {unit:'u3', type:'standing', target:[x,y], payload, burst, trigger:'warning'|'rideout'},
    {unit:'u3', type:'clearStanding'},
    {unit:'u8', type:'patrol', at:[x,y]},                      // genie
    {unit:'u2', type:'moveSea', to:[x,y]}                      // leviathan/kraken, up to 2 sea cells
  ],
  missileCmds: [{missile:'m3', type:'recall'} | {missile:'m3', type:'retarget', target:[x,y]}],  // raven only
  intercepts: [{struct:'s4', missile:'m9'}],  // one charge each. Engages if the missile enters radius during flight.
  builds: [{kind:'unit', type:'division', at:[x,y]}, {kind:'struct', type:'abm', at:[x,y]}, {kind:'payload', type:'W2'}],
  research: 'F1' | null,     // the research to pursue (switching keeps progress per node)
  special: [{type:'evacuate', city:'s3'} | {type:'raiseStakes'}]
}
```

### Rules details that are fixed here

- **Lanes:** ballistic launches (`tel spire hydra(mirv) leviathan(slbm)`) must target a cell on one of the 8 rays from the launcher, at range ≥ 2. TEL range is 6 (9 with D2).
- **Speeds:** tel 3 (4 with D2); spire 5, mirv 4, slbm 6 (each +2 with D1); raven 3, king-step path toward the target; kraken 2 through sea cells (BFS path), then into a coastal land target; fobs is instant-ish (speed 99) but invisible.
- **Flight:** a missile moves cell by cell. Its flight ends when it reaches its target.
- **Interception roll:** an assigned interceptor engages the first time the missile is within Chebyshev radius 2 (or more with research) of the site during movement, including at its starting position. Chance 0.70 (0.85 with A2). On success the missile is removed and its payload is revealed in events/log.
  - ABM engages `spire slbm mirv` (and phantoms).
  - SAM engages `raven tel`.
  - Nothing engages `kraken` or `fobs`.
  - A MIRV splits on its final step (the last step before its target) into 3 W1 detonations at `mirvSplit` cells (each within 2 of the target). An interception before the split kills all three.
- **Launch-on-Warning:** at each flight step, if any enemy (or phantom) missile of kind `spire slbm mirv raven` is within a player's radar coverage, every unit of that player whose standing order has `trigger:'warning'` launches (Doom and Infamy are paid; a W payload is consumed from the arsenal if available, otherwise the order fizzles). Units and radars that are disabled don't count. The standing order is cleared after it fires.
  - Radar coverage is the radius of each friendly Watchtower (4, or 6 with A1), plus radius 1 around the Capital.
  - **Rideout** standing orders (K7) fire when one of the player's structures is destroyed by a nuclear detonation.
- **Phantoms:** `owner:'phantom'`, `fakeFor:p`. Only player p sees one, as an enemy `spire` missile. The other player's view omits it. It fizzles at its target, logged as "FALSE ALARM".
- **Visibility (`view`):** for enemy missiles, `target`, `payload`, `burst` and `mirvSplit` are set to `null`.
  - **Exception:** if the missile is inside the viewer's radar coverage, the view adds `zone: [[x,y]x≤3]`, the target and its neighbours along the lane. With A5, and when 1 step from impact, the view adds `real: true|false`.
  - Enemy `kraken`/`fobs` missiles are omitted entirely.
  - Enemy units with `hidden:true` are omitted unless detected: any viewer Recon within 2, Watchtower within 2 for subs, or A4 radius 3. Detected hidden units are shown with `hidden:true, detected:true`.
  - Enemy cannon `shell` is set to `null` unless the cannon is within 2 of a viewer Recon.
  - Enemy charges are omitted unless detected.
  - Enemy `standing` is set to `null`.
  - Enemy arsenal is replaced by `null` if they have K4.
- **Doom cooling** happens when neither player launched any nuclear weapon this turn (Launch-on-Warning launches count as launches).
- **Wind:** each turn, `wind.dir = wind.next`, and a new `next` is drawn as a random 8-direction, with a 50% chance of staying the same.
- **Incidents:** at Doom ≥ 50, 30% per turn: spawn a phantom heading toward a random structure of a random player p. It is spawned 10–12 cells away on a lane from the enemy home rows, with speed 5.
- **Victory:** checked at the end of resolution, and also immediately after the ground phase for capital entry.

### Events (from resolveTurn, for UI animation)

The UI must tolerate unknown event types.

```js
{t:'launch', missile, kind, owner, from:[x,y]}
{t:'fly', missile, path:[[x,y],...]}            // the cells traversed this turn
{t:'intercept', missile, struct, success, payload}
{t:'low', unit, owner}                           // launch-on-warning fired
{t:'detonate', at:[x,y], yield, burst, owner, payload}
{t:'fizzle', at:[x,y], reason:'decoy'|'phantom'}
{t:'conventional', from, at, hit}
{t:'combat', from, to, result}
{t:'destroyed', what:'unit'|'struct', id, type, at, owner}
{t:'capture', id, type, at, owner}
{t:'headless', player}
{t:'doom', value}
{t:'end', winner, reason}
```

The events list is a full-knowledge stream. Before showing events, the UI must filter what the human should not see: enemy hidden launches (kraken, fobs) until they detonate, and phantoms not meant for the human. Pass `ESC.engine.filterEvents(events, state, player)`, which the engine must also export.

## ESC.ai (ai.js)

```js
ESC.ai.planOrders(view, player, data, engine) -> Orders   // uses ONLY the view (no cheating)
```

The AI must be able to call `engine.unitActions` / `engine.buildOptions` / `engine.validateOrders`. Because those functions take a full state, the engine must accept a view object in their place for the calling player's own pieces. Write those helpers so they work on views: they must not depend on enemy hidden fields.

## ESC.ui (ui.js)

Main menu: New game vs AI (choose side), Hotseat (with a "pass the device" screen between players' orders), How to Play, Codex (units, structures, research from `ESC.data`).

The game screen has:
- **The board:** a canvas or SVG grid with readable icon glyphs drawn in code. No external images.
- **Side panel:** the selected piece's actions, builds, research tree, and a log.
- **Top bar:** Doom gauge (0–100, with markers at 50 and 75), turn number, wind (current and next), and resources for both players (Resolve, Infamy, enemy arsenal counts).
- **Missiles:** each missile in flight is drawn on its lane with a ghosted lane line. The radar zone is highlighted. The pending orders for this turn are shown as arrows.
- **End Turn:** this calls the AI for its orders, then `resolveTurn`, then animates the filtered events (launch trails, intercept flashes, detonation rings, fallout plumes) and finally re-renders.
