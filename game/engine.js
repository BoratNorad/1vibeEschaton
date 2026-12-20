/* Eschaton v1 — rules engine (ESC.engine). Pure rules: no DOM, no Math.random.
 *
 * ============================================================================
 * RULINGS (where the spine is ambiguous, the simplest reasonable rule chosen)
 * ============================================================================
 *  R1  Income is computed at the END of resolveTurn (for the next turn). Turn 1
 *      starts with exactly START resources. RP is a bank: each turn all banked
 *      RP flows into the current research; with no current research it waits.
 *      Progress is kept per node (players[p].research.prog), switching is free.
 *  R2  Builds and payload assembly are paid and placed at the start of
 *      resolution, before launches (so a payload assembled this turn can be
 *      launched this turn). Built units get builtTurn = turn.
 *  R3  Simultaneous launch step: all launches/fires of both players are
 *      committed first (costs paid, missiles placed), then instant weapons
 *      (cannon shell, Crockett, Reaper) and conventional fire are applied
 *      against start-of-turn positions. A launcher killed by an instant still
 *      fires.
 *  R4  Instant weapons accept an optional `burst` ('air' default, 'ground',
 *      'emp' W2+ with W4, 'salted' with F5a). Launch missiles fly in the
 *      same turn they are launched.
 *  R5  Interception charges are spent only when the engagement happens (the
 *      missile comes within radius 2 of the site). Unused assignments expire.
 *  R6  Predicted impact zone: a 3-cell window along the lane that contains the
 *      target, offset by a secret per-missile offset (-1/0/+1), so the zone
 *      narrows the target to 3 cells without always centring on it.
 *  R7  Launch-on-Warning is checked at step 0 (after launches) and after every
 *      flight step. +2 Infamy if every triggering contact was a decoy/phantom.
 *      Standing orders fizzle (and clear) if the unit is reloading, has no
 *      payload in the arsenal, or (Leviathan) the target is no longer on a lane.
 *      Warning orders: Spire, Hydra. Ride-Out orders (K7): Spire, Leviathan.
 *      Ride-Out launches after the impact/charge phase fly next turn.
 *  R8  Hidden state: Leviathan/Kraken are re-hidden at the start of each
 *      resolution and revealed (hidden=false) for the turn they fire. A TEL
 *      becomes hidden when it scoots and visible when it launches without
 *      scooting. Scoot (move up to 2) is only legal together with a launch.
 *  R9  Sapper charges: planted at the launch step (Doom paid then); the timer
 *      first ticks at the end of the NEXT turn, so timer 1 detonates at the
 *      end of the turn after planting.
 *  R10 Raven: a unit with move 0 that must be within 1 of an own, working
 *      Airbase to launch; the unit becomes the missile. Recall returns the
 *      bomber to its launch cell (or nearest free own land). Recall/retarget
 *      are not allowed once a D5 cruise leg has started (within 3 of target).
 *  R11 Kraken: built-in salted W3 (no arsenal), unit is consumed on launch;
 *      Krakens are hidden like Leviathans. Targets: coastal land cells
 *      (land adjacent to sea) reachable through sea.
 *  R12 Payloads per launcher: Spire/Leviathan/Raven W1 W2 W3 DECOY; Hydra MIRV
 *      DECOY; TEL W1 W2 DECOY. Decoys use burst 'air' (irrelevant).
 *  R13 MIRV split cells default to target and its two lane neighbours. They may
 *      be changed while in flight with missileCmd {type:'split'}.
 *  R14 Reaper kills every NON-hardened unit within 1 (silos survive).
 *      Hardened units (Spire/Hydra) and submerged subs are immune to fallout.
 *  R15 Tritium (F3): W1 deals at least 1 damage one ring further (ground W1
 *      radius 1; air W1 radius 2).
 *  R16 Fallout: non-salted fallout drifts 1 cell with the wind each turn; all
 *      non-salted fallout decays by 1 at the end of every even turn. Salted
 *      cells keep their level permanently and do not drift.
 *  R17 Damage to a structure is capped at its remaining HP for Resolve loss.
 *      Capturing an enemy structure costs its former owner 1 Resolve.
 *      Infamy for city strikes applies only to ENEMY cities; soot Doom to any.
 *  R18 Headless lasts 3 full turns after the turn the capital fell; then the
 *      largest remaining city becomes the new Capital (keeps its HP/pop). With
 *      no city left, headless simply ends (no capital: decapitation impossible).
 *      Headless players cannot launch, fire nuclear, plant, or set standing
 *      orders. Dead Hand targets: standing target, else the most populous enemy
 *      city on one of the launcher's lanes, else the lane cell closest to it.
 *  R19 SDI (A6) auto-intercepts the first enemy spire/slbm/mirv/tel launched each
 *      turn (not FOBS). Opponent gets +1 RP/turn while A6 is current or partly
 *      researched and not complete.
 *  R20 EMP: disabled=2 is set and ticks down at the end of each turn, so the
 *      victim is disabled for the rest of this turn and all of the next (no
 *      income, intercepts, radar, standing orders, or actions).
 *  R21 Both players collapsing / entering capitals in the same turn, or an
 *      armistice tie: decided by armistice score; exact tie is a draw
 *      (winner null, over true, endReason 'draw').
 *  R22 Dial-a-Yield refund is paid at launch. Spire reload 2 (1 with D1),
 *      Hydra 2, Leviathan 2; TEL has no reload (arsenal limits it).
 *  R23 Genie patrol cell must be within 3 of the Genie; it persists until it
 *      triggers. Phantoms: speed matches the victim's opponent's Spire speed.
 *  R24 Spine lists 41 research ids (it says 38); all 41 are implemented.
 *
 * ============================================================================
 * CONTRACT ADDITIONS (additive only)
 * ============================================================================
 *  - engine.researchOptions(state, p) -> [researchId] currently selectable.
 *  - engine.mods(state, p) -> derived research modifiers (the hook switch).
 *  - engine.radarCoverage(state, p) -> [{x,y,r}].
 *  - engine.filterEvents as required; events/log entries may carry `vis:p`
 *    (private to player p). view() drops log entries private to the enemy.
 *  - Orders: launch/standing accept `dial` (W2 research, lower yield) and
 *    `mode:'fobs'`; fire accepts `burst`; missileCmds accept
 *    {missile, type:'split', cells:[[x,y]x3]} for own MIRVs in flight.
 *  - unitActions marks TEL scoot entries with requiresLaunch:true.
 *  - State: players[p].research.prog {id:points}; players[p].headlessSince;
 *    units.builtTurn; missiles.stepsLeft/zoneOff/penaids/cruise/dial/pi;
 *    charges.plantedTurn; structures.evac (no-income turns left).
 *  - view() sets isView:true, viewer:p, rng:null. Enemy genie `patrol` is null.
 *  - winner may be null with over:true and endReason 'draw'.
 *  - Events: {t:'plant', vis}, {t:'recall'}, {t:'research', player, id},
 *    {t:'phantom', vis}, {t:'emp', at, owner}, {t:'reconstitute', player}.
 */
(function () {
  'use strict';
  var ESC = globalThis.ESC = globalThis.ESC || {};
  function D() { return ESC.data; }

  var DIRS = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];
  var LANE_LAUNCHERS = { tel: 1, spire: 1, hydra: 1, leviathan: 1 };
  var LAUNCHERS = { tel: 1, spire: 1, hydra: 1, leviathan: 1, raven: 1, kraken: 1 };
  var MISSILE_KIND = { tel: 'tel', spire: 'spire', hydra: 'mirv', leviathan: 'slbm', raven: 'raven', kraken: 'kraken' };
  var LOW_KINDS = { spire: 1, slbm: 1, mirv: 1, raven: 1 };
  var ABM_KINDS = { spire: 1, slbm: 1, mirv: 1 };
  var SAM_KINDS = { raven: 1, tel: 1 };
  var SDI_KINDS = { spire: 1, slbm: 1, mirv: 1, tel: 1 };
  var STRATEGIC = { spire: 1, slbm: 1, mirv: 1, raven: 1, fobs: 1 };
  var SUBS = { leviathan: 1, kraken: 1 };
  var SEA_MOVERS = { leviathan: 1, kraken: 1 };
  var LAUNCH_PAYLOADS = {
    spire: ['W1', 'W2', 'W3', 'DECOY'], leviathan: ['W1', 'W2', 'W3', 'DECOY'], raven: ['W1', 'W2', 'W3', 'DECOY'],
    hydra: ['MIRV', 'DECOY'], tel: ['W1', 'W2', 'DECOY'], kraken: ['W3']
  };

  // ---------------------------------------------------------------- RNG
  function rand(state) { // mulberry32, state kept in state.rng
    var t = (state.rng = (state.rng + 0x6D2B79F5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function randInt(state, n) { return Math.floor(rand(state) * n); }
  function pick(state, arr) { return arr[randInt(state, arr.length)]; }

  // ---------------------------------------------------------------- geometry
  function px(a) { return Array.isArray(a) ? a[0] : a.x; }
  function py(a) { return Array.isArray(a) ? a[1] : a.y; }
  function cellIndex(x, y) { return y * D().W + x; }
  function inBounds(x, y) { return x >= 0 && y >= 0 && x < D().W && y < D().H; }
  function dist(a, b) { return Math.max(Math.abs(px(a) - px(b)), Math.abs(py(a) - py(b))); }
  function sign(n) { return n > 0 ? 1 : n < 0 ? -1 : 0; }
  function lanes(from) {
    var out = [];
    for (var i = 0; i < 8; i++) if (inBounds(px(from) + DIRS[i][0], py(from) + DIRS[i][1])) out.push(DIRS[i].slice());
    return out;
  }
  function laneCells(state, from, dir) {
    var out = [], x = px(from) + dir[0], y = py(from) + dir[1];
    while (inBounds(x, y)) { out.push([x, y]); x += dir[0]; y += dir[1]; }
    return out;
  }
  function onLane(from, to) {
    var dx = px(to) - px(from), dy = py(to) - py(from);
    return (dx !== 0 || dy !== 0) && (dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy));
  }
  function laneDir(from, to) { return [sign(px(to) - px(from)), sign(py(to) - py(from))]; }
  function eq(a, b) { return px(a) === px(b) && py(a) === py(b); }
  function isXY(a) { return Array.isArray(a) && a.length === 2 && Number.isInteger(a[0]) && Number.isInteger(a[1]) && inBounds(a[0], a[1]); }

  // ---------------------------------------------------------------- lookups
  function cell(state, x, y) { return state.cells[cellIndex(x, y)]; }
  function isLand(state, x, y) { return inBounds(x, y) && cell(state, x, y).terrain === 'land'; }
  function isSea(state, x, y) { return inBounds(x, y) && cell(state, x, y).terrain === 'sea'; }
  function unitAt(state, x, y) { for (var i = 0; i < state.units.length; i++) { var u = state.units[i]; if (u.x === x && u.y === y) return u; } return null; }
  function structAt(state, x, y) { for (var i = 0; i < state.structures.length; i++) { var s = state.structures[i]; if (s.x === x && s.y === y) return s; } return null; }
  function unitById(state, id) { for (var i = 0; i < state.units.length; i++) if (state.units[i].id === id) return state.units[i]; return null; }
  function structById(state, id) { for (var i = 0; i < state.structures.length; i++) if (state.structures[i].id === id) return state.structures[i]; return null; }
  function missileById(state, id) { for (var i = 0; i < state.missiles.length; i++) if (state.missiles[i].id === id) return state.missiles[i]; return null; }
  function homeRow(p, y) { return p === 0 ? y >= 8 : y <= 6; }
  function enemyOf(p) { return 1 - p; }
  function isEmptyLand(state, x, y) {
    return isLand(state, x, y) && cell(state, x, y).crater <= 0 && !unitAt(state, x, y) && !structAt(state, x, y);
  }
  function isCoastal(state, x, y) {
    if (!isLand(state, x, y)) return false;
    for (var i = 0; i < 8; i++) if (isSea(state, x + DIRS[i][0], y + DIRS[i][1])) return true;
    return false;
  }
  function has(state, p, id) { return state.players[p].research.done.indexOf(id) >= 0; }
  function newId(state, prefix) { state.nextId = (state.nextId || 1) + 1; return prefix + state.nextId; }

  // ---------------------------------------------------------------- research hooks
  /* The research switch: every node changes behaviour through one of these
   * derived modifiers. Code elsewhere queries mods(state,p).X only. */
  function mods(state, p) {
    var m = {
      reactorFissile: 1, w2Fissile: 2, tritium: false, w3: false, salted: false, clean: false,
      crockettRange: 2, cannonW2: false, dial: false, reaper: false, emp: false, mirv: false, penaids: 0,
      siloSpeedBonus: 0, spireReload: 2, telRange: 6, telSpeed: 3, quietHulls: false, fobs: false, standoff: false, kraken: false,
      radarRadius: 4, interceptChance: 0.70, defCharges: 2, defReloadTurns: 2, aswRadius: 0, discrimination: false, sdi: false,
      industryIP: 3, dispersed: false, warEconomy: false, labRP: D().STRUCTS.lab.income.rp, bunkers: false,
      shelters: false, evacuation: false, swiss: false, propaganda: false, cog: false,
      pal: false, flexible: false, deadHand: false, madman: false, brinkmanship: false, hotline: false, secondStrike: false
    };
    var done = state.players[p].research.done;
    for (var i = 0; i < done.length; i++) {
      switch (done[i]) {
        case 'F1': m.reactorFissile += 1; break;
        case 'F2': m.w2Fissile -= 1; break;
        case 'F3': m.tritium = true; break;
        case 'F4': m.w3 = true; break;
        case 'F5a': m.salted = true; break;
        case 'F5b': m.clean = true; break;
        case 'W1': m.crockettRange = 3; m.cannonW2 = true; break;
        case 'W2': m.dial = true; break;
        case 'W3': m.reaper = true; break;
        case 'W4': m.emp = true; break;
        case 'W5': m.mirv = true; break;
        case 'W6': m.penaids = 1; break;
        case 'D1': m.siloSpeedBonus = 2; m.spireReload = 1; break;
        case 'D2': m.telRange = 9; m.telSpeed = 4; break;
        case 'D3': m.quietHulls = true; break;
        case 'D4': m.fobs = true; break;
        case 'D5': m.standoff = true; break;
        case 'D6': m.kraken = true; break;
        case 'A1': m.radarRadius += 2; break;
        case 'A2': m.interceptChance = 0.85; break;
        case 'A3': m.defCharges = 3; m.defReloadTurns = 1; break;
        case 'A4': m.aswRadius = 3; break;
        case 'A5': m.discrimination = true; break;
        case 'A6': m.sdi = true; break;
        case 'I1': m.industryIP += 1; break;
        case 'I2': m.dispersed = true; break;
        case 'I3': m.warEconomy = true; break;
        case 'I4': m.labRP += 2; break;
        case 'I5': m.bunkers = true; break;
        case 'C1': m.shelters = true; break;
        case 'C2a': m.evacuation = true; break;
        case 'C2b': m.swiss = true; break;
        case 'C3': m.propaganda = true; break;
        case 'C4': m.cog = true; break;
        case 'K1': m.pal = true; break;
        case 'K2': m.flexible = true; break;
        case 'K3': m.deadHand = true; break;
        case 'K4': m.madman = true; break;
        case 'K5': m.brinkmanship = true; break;
        case 'K6': m.hotline = true; break;
        case 'K7': m.secondStrike = true; break;
      }
    }
    return m;
  }
  function researchNode(id) { var r = D().RESEARCH; for (var i = 0; i < r.length; i++) if (r[i].id === id) return r[i]; return null; }
  function canResearch(state, p, id) {
    var n = researchNode(id); if (!n) return false;
    if (has(state, p, id)) return false;
    if (n.excl && has(state, p, n.excl)) return false;
    for (var i = 0; i < n.req.length; i++) if (!has(state, p, n.req[i])) return false;
    return true;
  }
  function researchOptions(state, p) { return D().RESEARCH.filter(function (n) { return canResearch(state, p, n.id); }).map(function (n) { return n.id; }); }
  function onResearchComplete(state, p, id) {
    if (id === 'I2') state.structures.forEach(function (s) { if (s.owner === p && (s.type === 'industry' || s.type === 'lab')) { s.maxHp++; s.hp++; } });
    if (id === 'A3') state.structures.forEach(function (s) { if (s.owner === p && (s.type === 'abm' || s.type === 'sam')) s.charges = Math.max(s.charges, 3); });
  }

  // ---------------------------------------------------------------- derived values
  function missileSpeed(state, p, kind) {
    var m = mods(state, p);
    switch (kind) {
      case 'tel': return m.telSpeed;
      case 'spire': return 5 + m.siloSpeedBonus;
      case 'mirv': return 4 + m.siloSpeedBonus;
      case 'slbm': return 6 + m.siloSpeedBonus;
      case 'raven': return 3;
      case 'kraken': return 2;
      case 'fobs': return 99;
    }
    return 5;
  }
  function payloadCost(state, p, type) {
    var P = D().PAYLOADS[type], f = P.fissile;
    if (type === 'W2') f = mods(state, p).w2Fissile;
    return { ip: P.ip, fissile: f };
  }
  function structMaxHp(state, p, type) {
    var hp = D().STRUCTS[type].hp;
    if ((type === 'industry' || type === 'lab') && mods(state, p).dispersed) hp += 1;
    return hp;
  }
  function structHardened(state, s) {
    if (s.type === 'capital') return true;
    var m = mods(state, s.owner);
    if (m.bunkers && (s.type === 'lab' || s.type === 'reactor' || s.type === 'industry')) return true;
    if (m.swiss && s.type === 'city') return true;
    return false;
  }
  function radarCoverage(state, p) {
    var r = mods(state, p).radarRadius, out = [];
    state.structures.forEach(function (s) {
      if (s.owner !== p || s.disabled > 0) return;
      if (s.type === 'radar') out.push({ x: s.x, y: s.y, r: r });
      else if (s.type === 'capital') out.push({ x: s.x, y: s.y, r: 1 });
    });
    return out;
  }
  function inCoverage(cov, x, y) { for (var i = 0; i < cov.length; i++) if (Math.max(Math.abs(cov[i].x - x), Math.abs(cov[i].y - y)) <= cov[i].r) return true; return false; }

  // How player p perceives missile m: {owner, kind} or null if invisible.
  function perceived(m, p) {
    if (m.owner === 'phantom') return m.fakeFor === p ? { owner: enemyOf(p), kind: 'spire', phantom: true } : null;
    if (m.owner !== p && (m.kind === 'kraken' || m.kind === 'fobs')) return null;
    return { owner: m.owner, kind: m.kind };
  }

  // Is a hidden enemy unit (or charge) detected by viewer?
  function detects(state, viewer, target, isCharge) {
    var sub = !isCharge && SUBS[target.type];
    var vm = mods(state, viewer);
    var quiet = sub && mods(state, target.owner).quietHulls;
    for (var i = 0; i < state.units.length; i++) {
      var u = state.units[i]; if (u.owner !== viewer) continue;
      var d = dist(u, target);
      if (quiet) { if (d <= 1) return true; continue; }
      if (u.type === 'recon' && d <= (sub && vm.aswRadius ? vm.aswRadius : 2)) return true;
      if (sub && u.type === 'leviathan' && vm.aswRadius && d <= vm.aswRadius) return true;
    }
    if (sub) {
      for (var j = 0; j < state.structures.length; j++) {
        var s = state.structures[j]; if (s.owner !== viewer || s.type !== 'radar' || s.disabled > 0) continue;
        var ds = dist(s, target);
        if (quiet ? ds <= 1 : ds <= (vm.aswRadius || 2)) return true;
      }
    }
    return false;
  }
  function reconNear(state, viewer, x, y) {
    for (var i = 0; i < state.units.length; i++) { var u = state.units[i]; if (u.owner === viewer && u.type === 'recon' && dist(u, [x, y]) <= 2) return true; }
    return false;
  }

  // ---------------------------------------------------------------- log
  function log(state, text, vis) {
    var e = { turn: state.turn, text: text };
    if (vis === 0 || vis === 1) e.vis = vis;
    state.log.push(e);
    if (state.log.length > 200) state.log.splice(0, state.log.length - 200);
  }
  var PNAME = ['Blue', 'Red'];

  // ---------------------------------------------------------------- new game
  function newGame(opts) {
    opts = opts || {};
    var d = D();
    var seed = typeof opts.seed === 'number' ? (opts.seed >>> 0) : (Date.now() >>> 0);
    var state = {
      turn: 1, rng: seed, W: d.W, H: d.H, cells: [], structures: [], units: [], missiles: [], charges: [],
      players: [], doom: 0, wind: { dir: [1, 0], next: [1, 0] }, firstUse: null,
      winner: null, over: false, endReason: '', log: [], nextId: 1
    };
    for (var y = 0; y < d.H; y++) for (var x = 0; x < d.W; x++) {
      var sea = d.SEA_COLS.indexOf(x) >= 0;
      state.cells.push({ terrain: sea ? 'sea' : 'land', owner: sea ? null : (y >= 8 ? 0 : y <= 6 ? 1 : null), fallout: 0, salted: false, crater: 0 });
    }
    for (var p = 0; p < 2; p++) {
      var S = d.START;
      state.players.push({ ip: S.ip, rp: S.rp, fissile: S.fissile, resolve: S.resolve, infamy: 0, arsenal: JSON.parse(JSON.stringify(S.arsenal)),
        research: { done: [], current: null, progress: 0, prog: {} }, headless: 0, headlessSince: 0, launchedThisTurn: false, evacuate: null });
    }
    for (p = 0; p < 2; p++) {
      d.SETUP.structures.forEach(function (s) {
        var yy = p === 0 ? s.y : d.H - 1 - s.y;
        addStruct(state, s.type, p, s.x, yy, s.pop);
      });
      d.SETUP.units.forEach(function (u) {
        var yy = p === 0 ? u.y : d.H - 1 - u.y;
        addUnit(state, u.type, p, u.x, yy, 0);
      });
    }
    state.wind.dir = pick(state, DIRS).slice();
    state.wind.next = rand(state) < 0.5 ? state.wind.dir.slice() : pick(state, DIRS).slice();
    log(state, 'The board is set. Doom stands at 0.');
    return state;
  }
  function addStruct(state, type, p, x, y, pop) {
    var hp = type === 'city' ? (pop || 3) : type === 'capital' ? 5 : structMaxHp(state, p, type);
    var s = { id: newId(state, 's'), type: type, owner: p, x: x, y: y, hp: hp, maxHp: hp, disabled: 0, evac: 0 };
    if (type === 'city' || type === 'capital') s.pop = hp;
    if (type === 'abm' || type === 'sam') { s.charges = mods(state, p).defCharges; s.reload = 0; }
    state.structures.push(s);
    return s;
  }
  function addUnit(state, type, p, x, y, builtTurn) {
    var U = D().UNITS[type];
    var u = { id: newId(state, 'u'), type: type, owner: p, x: x, y: y, hp: U.hp, hidden: !!SUBS[type], shell: null, spent: false, reload: 0,
      standing: null, patrol: null, disabled: 0, builtTurn: builtTurn };
    state.units.push(u);
    return u;
  }

  // ---------------------------------------------------------------- action helpers
  function canAct(state, p, u) {
    return u && u.owner === p && !(u.disabled > 0) && u.builtTurn !== state.turn && !state.over;
  }
  function headless(state, p) { return state.players[p].headless > 0; }

  // BFS over cells within `steps` king steps, passing through cells passFn accepts.
  function reach(state, from, steps, passFn) {
    var seen = {}, out = [], frontier = [[px(from), py(from)]];
    seen[cellIndex(px(from), py(from))] = true;
    for (var s = 0; s < steps; s++) {
      var next = [];
      frontier.forEach(function (c) {
        for (var i = 0; i < 8; i++) {
          var x = c[0] + DIRS[i][0], y = c[1] + DIRS[i][1];
          if (!inBounds(x, y)) continue;
          var k = cellIndex(x, y); if (seen[k]) continue; seen[k] = true;
          if (!passFn(x, y)) continue;
          out.push([x, y]); next.push([x, y]);
        }
      });
      frontier = next;
    }
    return out;
  }
  // A hidden enemy unit the mover cannot see does not block ORDERS (otherwise validation
  // would leak its position). Resolution still blocks the move and reveals the contact.
  function blocks(state, p, o) {
    if (!o) return false;
    if (o.owner !== p && o.hidden && !(state.isView) && !detects(state, p, o, false)) return false;
    return true;
  }
  function landMoveDests(state, u, steps) {
    return reach(state, u, steps, function (x, y) {
      if (!isLand(state, x, y) || cell(state, x, y).crater > 0 || blocks(state, u.owner, unitAt(state, x, y))) return false;
      var s = structAt(state, x, y);
      if (s && s.owner !== u.owner && u.type !== 'division') return false;
      return true;
    });
  }
  function seaMoveDests(state, u) {
    return reach(state, u, 2, function (x, y) { return isSea(state, x, y) && !blocks(state, u.owner, unitAt(state, x, y)); });
  }
  function genieDests(state, u) {
    var out = [];
    for (var y = 0; y < D().H; y++) for (var x = 0; x < D().W; x++) {
      if (dist(u, [x, y]) < 1 || dist(u, [x, y]) > 3) continue;
      if (isLand(state, x, y) && cell(state, x, y).crater <= 0 && !unitAt(state, x, y)) {
        var s = structAt(state, x, y); if (s && s.owner !== u.owner) continue;
        out.push([x, y]);
      }
    }
    return out;
  }
  function cellsWithin(from, r, minD) {
    var out = [];
    for (var y = py(from) - r; y <= py(from) + r; y++) for (var x = px(from) - r; x <= px(from) + r; x++)
      if (inBounds(x, y) && dist(from, [x, y]) >= (minD || 0)) out.push([x, y]);
    return out;
  }
  function adjFriendlyDivs(state, u) {
    var n = 0;
    state.units.forEach(function (o) { if (o !== u && o.owner === u.owner && o.type === 'division' && dist(o, u) === 1) n++; });
    return n;
  }
  function airbaseNear(state, p, u) {
    return state.structures.some(function (s) { return s.owner === p && s.type === 'airbase' && !(s.disabled > 0) && dist(s, u) <= 1; });
  }
  // Sea path for a kraken from its cell to a sea cell adjacent to target, then target.
  function krakenPath(state, from, target) {
    var prev = {}, start = cellIndex(px(from), py(from)), q = [[px(from), py(from)]];
    prev[start] = -1;
    while (q.length) {
      var c = q.shift();
      if (dist(c, target) === 1) {
        var path = [[px(target), py(target)]], k = cellIndex(c[0], c[1]);
        while (k !== start) { path.unshift([k % D().W, Math.floor(k / D().W)]); k = prev[k]; }
        return path;
      }
      for (var i = 0; i < 8; i++) {
        var x = c[0] + DIRS[i][0], y = c[1] + DIRS[i][1];
        if (!isSea(state, x, y)) continue;
        var kk = cellIndex(x, y); if (prev[kk] !== undefined) continue;
        prev[kk] = cellIndex(c[0], c[1]); q.push([x, y]);
      }
    }
    return null;
  }
  function launchTargets(state, p, u) {
    var m = mods(state, p), out = [];
    if (LANE_LAUNCHERS[u.type]) {
      lanes(u).forEach(function (d) {
        laneCells(state, u, d).forEach(function (c) {
          var dd = dist(u, c);
          if (dd < 2) return;
          if (u.type === 'tel' && dd > m.telRange) return;
          out.push(c);
        });
      });
    } else if (u.type === 'raven') {
      for (var y = 0; y < D().H; y++) for (var x = 0; x < D().W; x++) if (dist(u, [x, y]) >= 1) out.push([x, y]);
    } else if (u.type === 'kraken') {
      for (var yy = 0; yy < D().H; yy++) for (var xx = 0; xx < D().W; xx++) if (isCoastal(state, xx, yy) && krakenPath(state, u, [xx, yy])) out.push([xx, yy]);
    }
    return out;
  }
  function isLaunchTarget(state, p, u, t) {
    if (!isXY(t)) return false;
    var m = mods(state, p);
    if (LANE_LAUNCHERS[u.type]) {
      if (!onLane(u, t) || dist(u, t) < 2) return false;
      if (u.type === 'tel' && dist(u, t) > m.telRange) return false;
      return true;
    }
    if (u.type === 'raven') return dist(u, t) >= 1;
    if (u.type === 'kraken') return isCoastal(state, t[0], t[1]) && !!krakenPath(state, u, t);
    return false;
  }
  function payloadAllowed(state, p, utype, payload) {
    var list = LAUNCH_PAYLOADS[utype]; if (!list || list.indexOf(payload) < 0) return false;
    return true;
  }
  function burstOptions(state, p, payload) {
    if (payload === 'DECOY') return ['air'];
    var m = mods(state, p), b = ['ground', 'air'];
    var y = D().PAYLOADS[payload] ? D().PAYLOADS[payload].yield : 1;
    if (m.emp && payload !== 'MIRV' && y >= 2) b.push('emp');
    if (m.salted) b.push('salted');
    return b;
  }
  function defaultSplit(target, dir) {
    var t = [px(target), py(target)], d = dir || [1, 0], out = [t];
    [[d[0], d[1]], [-d[0], -d[1]]].forEach(function (o) {
      var c = [t[0] + o[0], t[1] + o[1]];
      out.push(inBounds(c[0], c[1]) ? c : t.slice());
    });
    return out;
  }
  function validSplit(target, cells) {
    return Array.isArray(cells) && cells.length === 3 && cells.every(function (c) { return isXY(c) && dist(c, target) <= 2; });
  }
  function shellOptions(state, p) { return mods(state, p).cannonW2 ? ['W1', 'W2'] : ['W1']; }
  function fireRange(state, p, u, nuclear) {
    if (u.type === 'cannon') return 3;
    if (u.type === 'crockett') return mods(state, p).crockettRange;
    if (u.type === 'reaper') return 4;
    return 0;
  }
  function standingTriggers(state, p, u) {
    var t = [], m = mods(state, p);
    if (u.type === 'spire' || u.type === 'hydra') t.push('warning');
    if (m.secondStrike && (u.type === 'spire' || u.type === 'leviathan')) t.push('rideout');
    return t;
  }

  // ---------------------------------------------------------------- unitActions
  function unitActions(state, player, unitId) {
    var u = unitById(state, unitId), out = [];
    if (!canAct(state, player, u)) return out;
    var p = player, m = mods(state, p), pl = state.players[p], ars = pl.arsenal || {};
    var hl = headless(state, p);
    var U = D().UNITS[u.type];
    function launches(type, extra) {
      var targets = launchTargets(state, p, u);
      LAUNCH_PAYLOADS[u.type].forEach(function (pay) {
        if (u.type !== 'kraken' && !(ars[pay] > 0)) return;
        var bursts = u.type === 'kraken' ? ['salted'] : burstOptions(state, p, pay);
        targets.forEach(function (t) {
          bursts.forEach(function (b) {
            var a = { type: type, target: t.slice(), payload: pay, burst: b };
            if (u.type === 'hydra' && pay === 'MIRV') a.mirvSplit = defaultSplit(t, laneDir(u, t));
            if (extra) for (var k in extra) a[k] = extra[k];
            out.push(a);
          });
        });
      });
    }
    // Movement
    if (u.type === 'division' || ((U.move > 0) && !SEA_MOVERS[u.type] && u.type !== 'genie')) {
      landMoveDests(state, u, U.move).forEach(function (c) { out.push({ type: 'move', to: c }); });
    }
    if (u.type === 'genie') {
      genieDests(state, u).forEach(function (c) { out.push({ type: 'move', to: c }); });
      cellsWithin(u, 3, 0).forEach(function (c) { out.push({ type: 'patrol', at: c }); });
    }
    if (SEA_MOVERS[u.type]) seaMoveDests(state, u).forEach(function (c) { out.push({ type: 'moveSea', to: c }); });
    // Attack
    if (u.type === 'division' && !(cell(state, u.x, u.y).fallout >= 1)) {
      state.units.forEach(function (o) { if (o.owner !== p && dist(o, u) === 1 && !SUBS[o.type]) out.push({ type: 'attack', to: [o.x, o.y] }); });
    }
    // Unit-specific
    switch (u.type) {
      case 'cannon':
        cellsWithin(u, 3, 1).forEach(function (c) { out.push({ type: 'fire', target: c, nuclear: false }); });
        if (u.shell && !hl) cellsWithin(u, 3, 1).forEach(function (c) { out.push({ type: 'fire', target: c, nuclear: true, burst: 'air' }); });
        if (!u.shell) shellOptions(state, p).forEach(function (s) { if (ars[s] > 0) out.push({ type: 'loadShell', payload: s }); });
        break;
      case 'crockett':
        if (!u.spent && !hl) cellsWithin(u, m.crockettRange, 1).forEach(function (c) { out.push({ type: 'fire', target: c, nuclear: true, burst: 'air' }); });
        break;
      case 'reaper':
        if (!hl && ars.W1 > 0) cellsWithin(u, 4, 1).forEach(function (c) { out.push({ type: 'fire', target: c, nuclear: true }); });
        break;
      case 'sapper':
        if (!hl && ars.W1 > 0 && isLand(state, u.x, u.y) && !chargeAt(state, u.x, u.y)) [1, 2, 3].forEach(function (t) { out.push({ type: 'plant', timer: t }); });
        break;
      case 'tel':
        if (!hl) {
          launches('launch');
          landMoveDests(state, u, 2).forEach(function (c) { out.push({ type: 'scoot', to: c, requiresLaunch: true }); });
        }
        break;
      case 'spire': case 'hydra': case 'leviathan':
        if (!hl && u.reload <= 0) {
          launches('launch');
          if (u.type === 'spire' && m.fobs) launches('launch', { mode: 'fobs' });
        }
        if (!hl) standingTriggers(state, p, u).forEach(function (trig) {
          var before = out.length;
          launches('standing', { trigger: trig });
          // standing orders don't need arsenal now: if none listed due to empty arsenal, still offer W1 targets
          if (out.length === before) {
            launchTargets(state, p, u).forEach(function (t) {
              var pay = u.type === 'hydra' ? 'MIRV' : 'W1';
              out.push({ type: 'standing', target: t, payload: pay, burst: 'ground', trigger: trig });
            });
          }
        });
        if (u.standing) out.push({ type: 'clearStanding' });
        break;
      case 'raven':
        if (!hl && airbaseNear(state, p, u)) launches('launch');
        break;
      case 'kraken':
        if (!hl && m.kraken) launches('launch');
        break;
    }
    return out;
  }
  function chargeAt(state, x, y) { for (var i = 0; i < state.charges.length; i++) if (state.charges[i].x === x && state.charges[i].y === y) return state.charges[i]; return null; }

  // ---------------------------------------------------------------- buildOptions
  function buildSites(state, p, builtAt) {
    var out = [], seen = {};
    function add(x, y) { var k = cellIndex(x, y); if (!seen[k]) { seen[k] = 1; out.push([x, y]); } }
    var W = D().W, H = D().H;
    builtAt.forEach(function (b) {
      if (b === 'silo') {
        for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) if (homeRow(p, y) && cell(state, x, y).owner === p && isEmptyLand(state, x, y)) add(x, y);
      } else if (b === 'sea') {
        for (var y2 = 0; y2 < H; y2++) for (var x2 = 0; x2 < W; x2++) {
          if (!isSea(state, x2, y2) || unitAt(state, x2, y2)) continue;
          for (var i = 0; i < 8; i++) { var nx = x2 + DIRS[i][0], ny = y2 + DIRS[i][1]; if (isLand(state, nx, ny) && cell(state, nx, ny).owner === p) { add(x2, y2); break; } }
        }
      } else {
        state.structures.forEach(function (s) {
          if (s.owner !== p || s.type !== b || s.disabled > 0) return;
          for (var i = 0; i < 8; i++) { var x = s.x + DIRS[i][0], y = s.y + DIRS[i][1]; if (isEmptyLand(state, x, y)) add(x, y); }
        });
      }
    });
    return out;
  }
  function structSites(state, p) {
    var out = [];
    for (var y = 0; y < D().H; y++) for (var x = 0; x < D().W; x++) if (homeRow(p, y) && cell(state, x, y).owner === p && isEmptyLand(state, x, y)) out.push([x, y]);
    return out;
  }
  function buildOptions(state, player) {
    var p = player, pl = state.players[p], out = [];
    if (state.over) return out;
    var d = D();
    Object.keys(d.UNITS).forEach(function (t) {
      var U = d.UNITS[t];
      if (U.requires && !has(state, p, U.requires)) return;
      if (pl.ip < U.cost) return;
      buildSites(state, p, U.builtAt).forEach(function (c) { out.push({ kind: 'unit', type: t, at: c, cost: { ip: U.cost, fissile: 0 } }); });
    });
    var sites = null;
    Object.keys(d.STRUCTS).forEach(function (t) {
      var S = d.STRUCTS[t];
      if (S.cost == null || pl.ip < S.cost) return;
      sites = sites || structSites(state, p);
      sites.forEach(function (c) { out.push({ kind: 'struct', type: t, at: c, cost: { ip: S.cost, fissile: 0 } }); });
    });
    Object.keys(d.PAYLOADS).forEach(function (t) {
      var P = d.PAYLOADS[t];
      if (P.requires && !has(state, p, P.requires)) return;
      var c = payloadCost(state, p, t);
      if (pl.ip >= c.ip && pl.fissile >= c.fissile) out.push({ kind: 'payload', type: t, cost: c });
    });
    return out;
  }

  // ---------------------------------------------------------------- validation
  /* Checks orders item by item against `state` (a full state or the player's
   * view). Returns {orders: cleaned copy, errors}. Shared by validateOrders and
   * resolveTurn. A budget tracks IP, Fissile and arsenal across items. */
  function sanitizeOrders(state, p, orders) {
    orders = (orders && typeof orders === 'object') ? orders : {};
    var errors = [], clean = { actions: [], missileCmds: [], intercepts: [], builds: [], research: null, special: [] };
    // Robustness (playtest crash): non-array order fields are dropped with an error.
    ['actions', 'missileCmds', 'intercepts', 'builds', 'special'].forEach(function (k) {
      if (orders[k] != null && !Array.isArray(orders[k])) { errors.push(k + ': must be an array'); orders = Object.assign({}, orders); orders[k] = []; }
    });
    var pl = state.players[p], m = mods(state, p), d = D();
    if (state.over) return { orders: clean, errors: ['game over'] };
    var budget = { ip: pl.ip, fissile: pl.fissile, ars: JSON.parse(JSON.stringify(pl.arsenal || {})) };
    var hl = headless(state, p);
    var usedCells = {};

    // Builds (paid first)
    (orders.builds || []).forEach(function (b, i) {
      var e = checkBuild(state, p, b, budget, usedCells);
      if (e) errors.push('build ' + i + ': ' + e); else clean.builds.push(b);
    });
    // Special
    var evacDone = false, stakesDone = false;
    (orders.special || []).forEach(function (s, i) {
      if (!s) return;
      if (s.type === 'evacuate') {
        var c = structById(state, s.city);
        if (!m.evacuation) errors.push('special ' + i + ': needs Evacuation Plans');
        else if (evacDone) errors.push('special ' + i + ': one evacuation per turn');
        else if (!c || c.owner !== p || c.type !== 'city') errors.push('special ' + i + ': not your city');
        else { evacDone = true; clean.special.push(s); }
      } else if (s.type === 'raiseStakes') {
        if (!m.brinkmanship) errors.push('special ' + i + ': needs Brinkmanship');
        else if (stakesDone) errors.push('special ' + i + ': once per turn');
        else { stakesDone = true; clean.special.push(s); }
      } else errors.push('special ' + i + ': unknown');
    });
    // Research
    if (orders.research != null) {
      if (canResearch(state, p, orders.research)) clean.research = orders.research;
      else errors.push('research ' + orders.research + ': not available');
    }
    // Actions
    var acted = {};
    (orders.actions || []).forEach(function (a, i) {
      if (!a) return;
      var u = unitById(state, a.unit);
      var e = checkAction(state, p, u, a, budget, hl, m, acted);
      if (e) errors.push('action ' + i + ' (' + a.unit + ' ' + a.type + '): ' + e);
      else clean.actions.push(a);
    });
    // TEL scoot requires launch
    clean.actions = clean.actions.filter(function (a) {
      if (a.type !== 'scoot') return true;
      var ok = clean.actions.some(function (b) { return b.unit === a.unit && b.type === 'launch'; });
      if (!ok) errors.push('scoot ' + a.unit + ': requires a launch');
      return ok;
    });
    // Missile commands
    var cmdDone = {};
    (orders.missileCmds || []).forEach(function (c, i) {
      if (!c) return;
      var mi = missileById(state, c.missile);
      var e = null;
      if (!mi || mi.owner !== p) e = 'not your missile';
      else if (cmdDone[c.missile]) e = 'one command per missile';
      else if (c.type === 'recall' || c.type === 'retarget') {
        if (mi.kind !== 'raven') e = 'only Ravens';
        else if (mi.cruise) e = 'cruise leg cannot be changed';
        else if (c.type === 'retarget' && !isXY(c.target)) e = 'bad target';
      } else if (c.type === 'split') {
        if (mi.kind !== 'mirv' || mi.payload !== 'MIRV') e = 'only MIRVs';
        else if (!validSplit(mi.target, c.cells)) e = 'split cells must be within 2 of target';
      } else e = 'unknown command';
      if (e) errors.push('missileCmd ' + i + ': ' + e); else { cmdDone[c.missile] = 1; clean.missileCmds.push(c); }
    });
    // Intercepts
    var used = {};
    (orders.intercepts || []).forEach(function (it, i) {
      if (!it) return;
      var s = structById(state, it.struct), mi = missileById(state, it.missile), e = null;
      var per = mi ? perceived(mi, p) : null;
      // in a view, enemy missiles arrive already transformed
      if (mi && state.isView && mi.owner !== p) per = { owner: mi.owner, kind: mi.kind };
      if (!s || s.owner !== p || (s.type !== 'abm' && s.type !== 'sam')) e = 'not your ABM/SAM';
      else if (s.disabled > 0) e = 'site disabled';
      else if ((used[s.id] || 0) >= (s.charges || 0)) e = 'no charges left';
      else if (!per || per.owner === p) e = 'not a visible enemy missile';
      else if (s.type === 'abm' && !ABM_KINDS[per.kind]) e = 'ABM cannot engage ' + per.kind;
      else if (s.type === 'sam' && !SAM_KINDS[per.kind]) e = 'SAM cannot engage ' + per.kind;
      if (e) errors.push('intercept ' + i + ': ' + e); else { used[s.id] = (used[s.id] || 0) + 1; clean.intercepts.push(it); }
    });
    return { orders: clean, errors: errors };
  }

  function checkBuild(state, p, b, budget, usedCells) {
    var d = D();
    if (!b) return 'empty';
    if (b.kind === 'payload') {
      var P = d.PAYLOADS[b.type]; if (!P) return 'unknown payload';
      if (P.requires && !has(state, p, P.requires)) return 'requires ' + P.requires;
      var c = payloadCost(state, p, b.type);
      if (budget.ip < c.ip || budget.fissile < c.fissile) return 'unaffordable';
      budget.ip -= c.ip; budget.fissile -= c.fissile; budget.ars[b.type] = (budget.ars[b.type] || 0) + 1;
      return null;
    }
    if (!isXY(b.at)) return 'bad cell';
    var k = cellIndex(b.at[0], b.at[1]);
    if (usedCells[k]) return 'cell already used by another build';
    if (b.kind === 'unit') {
      var U = d.UNITS[b.type]; if (!U) return 'unknown unit';
      if (U.requires && !has(state, p, U.requires)) return 'requires ' + U.requires;
      if (budget.ip < U.cost) return 'unaffordable';
      var ok = buildSites(state, p, U.builtAt).some(function (c) { return eq(c, b.at); });
      if (!ok) return 'illegal site';
      budget.ip -= U.cost; usedCells[k] = 1; return null;
    }
    if (b.kind === 'struct') {
      var S = d.STRUCTS[b.type]; if (!S || S.cost == null) return 'unbuildable structure';
      if (budget.ip < S.cost) return 'unaffordable';
      if (!(homeRow(p, b.at[1]) && cell(state, b.at[0], b.at[1]).owner === p && isEmptyLand(state, b.at[0], b.at[1]))) return 'illegal site';
      budget.ip -= S.cost; usedCells[k] = 1; return null;
    }
    return 'unknown kind';
  }

  function checkAction(state, p, u, a, budget, hl, m, acted) {
    if (!u) return 'no such unit';
    if (!canAct(state, p, u)) return 'unit cannot act';
    var prev = acted[u.id];
    if (prev) {
      var pair = (prev === 'launch' && a.type === 'scoot') || (prev === 'scoot' && a.type === 'launch');
      if (!(u.type === 'tel' && pair)) return 'one action per unit';
      acted[u.id] = 'both';
    }
    var U = D().UNITS[u.type], ars = budget.ars;
    var e = (function () {
      switch (a.type) {
        case 'move':
          if (!isXY(a.to)) return 'bad cell';
          if (u.type === 'genie') return genieDests(state, u).some(function (c) { return eq(c, a.to); }) ? null : 'illegal move';
          if (SEA_MOVERS[u.type] || U.move <= 0) return 'cannot move on land';
          return landMoveDests(state, u, U.move).some(function (c) { return eq(c, a.to); }) ? null : 'illegal move';
        case 'moveSea':
          if (!SEA_MOVERS[u.type]) return 'not a sub';
          if (!isXY(a.to)) return 'bad cell';
          return seaMoveDests(state, u).some(function (c) { return eq(c, a.to); }) ? null : 'illegal sea move';
        case 'attack':
          if (u.type !== 'division') return 'only divisions attack';
          if (cell(state, u.x, u.y).fallout >= 1) return 'in fallout';
          if (!isXY(a.to) || dist(u, a.to) !== 1) return 'not adjacent';
          var t = unitAt(state, a.to[0], a.to[1]);
          if (!t || t.owner === p || SUBS[t.type]) return 'no enemy unit there';
          return null;
        case 'scoot':
          if (u.type !== 'tel') return 'only TELs scoot';
          if (!isXY(a.to)) return 'bad cell';
          return landMoveDests(state, u, 2).some(function (c) { return eq(c, a.to); }) ? null : 'illegal scoot';
        case 'patrol':
          if (u.type !== 'genie') return 'only Genies patrol';
          return isXY(a.at) && dist(u, a.at) <= 3 ? null : 'patrol cell must be within 3';
        case 'loadShell':
          if (u.type !== 'cannon') return 'only cannons';
          if (u.shell) return 'already loaded';
          if (shellOptions(state, p).indexOf(a.payload) < 0) return 'shell type not allowed';
          if (!(ars[a.payload] > 0)) return 'no ' + a.payload + ' in arsenal';
          ars[a.payload]--; return null;
        case 'plant':
          if (u.type !== 'sapper') return 'only sappers';
          if (hl) return 'headless';
          if ([1, 2, 3].indexOf(a.timer) < 0) return 'timer must be 1-3';
          if (!isLand(state, u.x, u.y) || chargeAt(state, u.x, u.y)) return 'cannot plant here';
          if (!(ars.W1 > 0)) return 'no W1 in arsenal';
          ars.W1--; return null;
        case 'fire':
          if (!isXY(a.target)) return 'bad target';
          var r = fireRange(state, p, u);
          if (!r) return 'unit cannot fire';
          if (dist(u, a.target) < 1 || dist(u, a.target) > r) return 'out of range';
          if (u.type === 'cannon' && !a.nuclear) return null;
          if (hl) return 'headless';
          if (u.type === 'cannon' && !u.shell) return 'no shell loaded';
          if (u.type === 'crockett' && u.spent) return 'spent';
          if (u.type === 'reaper') { if (!m.reaper) return 'needs Enhanced Radiation'; if (!(ars.W1 > 0)) return 'no W1'; ars.W1--; }
          if (a.burst != null && u.type !== 'reaper') {
            var y = u.type === 'cannon' ? D().PAYLOADS[u.shell].yield : 1;
            var ok = a.burst === 'air' || a.burst === 'ground' || (a.burst === 'salted' && m.salted) || (a.burst === 'emp' && m.emp && y >= 2);
            if (!ok) return 'bad burst';
          }
          return null;
        case 'launch':
          if (!LAUNCHERS[u.type]) return 'not a launcher';
          if (hl) return 'headless';
          if (u.reload > 0) return 'reloading';
          if (u.type === 'raven' && !airbaseNear(state, p, u)) return 'Raven must be within 1 of an Airbase';
          if (u.type === 'kraken' && !m.kraken) return 'needs Doomsday Torpedo';
          if (a.mode === 'fobs' && !(u.type === 'spire' && m.fobs)) return 'FOBS needs a Spire and Fractional Orbital';
          return checkPayloadOrder(state, p, u, a, m, ars, true);
        case 'standing':
          if (hl) return 'headless';
          var trig = standingTriggers(state, p, u);
          if (trig.indexOf(a.trigger) < 0) return 'cannot hold a ' + a.trigger + ' order';
          return checkPayloadOrder(state, p, u, a, m, ars, false);
        case 'clearStanding':
          return u.standing ? null : 'no standing order';
        default: return 'unknown action';
      }
    })();
    if (!e && !prev) acted[u.id] = a.type;
    return e;
  }
  function checkPayloadOrder(state, p, u, a, m, ars, consume) {
    if (!isLaunchTarget(state, p, u, a.target)) return 'illegal target';
    var pay = u.type === 'kraken' ? 'W3' : a.payload;
    if (!payloadAllowed(state, p, u.type, pay)) return 'payload not allowed';
    if (u.type !== 'kraken') {
      var bursts = burstOptions(state, p, pay);
      if (pay !== 'DECOY' && bursts.indexOf(a.burst) < 0) return 'bad burst';
      if (a.mirvSplit != null && !validSplit(a.target, a.mirvSplit)) return 'bad MIRV split';
      if (a.dial != null) {
        if (!m.dial) return 'needs Dial-a-Yield';
        var Y = D().PAYLOADS[pay].yield;
        if (['W1', 'W2', 'W3'].indexOf(pay) < 0 || !Number.isInteger(a.dial) || !(a.dial >= 1 && a.dial < Y)) return 'bad dial';
      }
      if (consume) { if (!(ars[pay] > 0)) return 'no ' + pay + ' in arsenal'; ars[pay]--; }
    }
    return null;
  }

  function validateOrders(state, player, orders) {
    var r = sanitizeOrders(state, player, orders);
    return { ok: r.errors.length === 0, errors: r.errors };
  }

  // ---------------------------------------------------------------- resolution helpers
  function addDoom(state, ctx, n) {
    if (!n) return;
    state.doom = Math.max(0, Math.min(100, state.doom + n));
    ctx.events.push({ t: 'doom', value: state.doom });
  }
  function tacticalDoom(state, p, base) { return Math.max(0, base - (mods(state, p).flexible ? 1 : 0)); }

  function destroyUnit(state, ctx, u, why) {
    var i = state.units.indexOf(u); if (i < 0) return;
    state.units.splice(i, 1);
    ctx.events.push({ t: 'destroyed', what: 'unit', id: u.id, type: u.type, at: [u.x, u.y], owner: u.owner });
    log(state, PNAME[u.owner] + ' ' + D().UNITS[u.type].name + ' destroyed' + (why ? ' (' + why + ')' : '') + '.', SUBS[u.type] || u.hidden ? u.owner : undefined);
  }
  function destroyStruct(state, ctx, s, nuclear) {
    var i = state.structures.indexOf(s); if (i < 0) return;
    state.structures.splice(i, 1);
    s.hp = 0;
    ctx.events.push({ t: 'destroyed', what: 'struct', id: s.id, type: s.type, at: [s.x, s.y], owner: s.owner });
    log(state, PNAME[s.owner] + ' ' + D().STRUCTS[s.type].name + ' destroyed.');
    state.players[s.owner].resolve -= 1;
    if (nuclear) ctx.rideout[s.owner] = true;
    if (s.type === 'capital') capitalLost(state, ctx, s.owner);
  }
  function largestCity(state, p) {
    var best = null;
    state.structures.forEach(function (s) { if (s.owner === p && s.type === 'city' && (!best || s.hp > best.hp)) best = s; });
    return best;
  }
  function reconstitute(state, ctx, p) {
    var c = largestCity(state, p);
    state.players[p].headless = 0;
    if (!c) { log(state, PNAME[p] + ' has no city left to host a government.'); return; }
    c.type = 'capital'; c.pop = c.hp;
    ctx.events.push({ t: 'reconstitute', player: p, at: [c.x, c.y] });
    log(state, PNAME[p] + ' government reconstitutes at (' + c.x + ',' + c.y + ').');
  }
  function capitalLost(state, ctx, p) {
    if (mods(state, p).cog) { log(state, PNAME[p] + ' Continuity of Government: the state survives.'); reconstitute(state, ctx, p); return; }
    var pl = state.players[p];
    pl.headless = 3; pl.headlessSince = state.turn;
    ctx.events.push({ t: 'headless', player: p });
    log(state, PNAME[p] + ' is HEADLESS.');
    if (mods(state, p).deadHand) fireDeadHand(state, ctx, p);
  }

  // BALANCE v1.1: breaking the nuclear taboo costs the user Infamy and the victim rallies
  // (+Resolve, +IP mobilisation). First use is a real cost, not a free tempo gain.
  function breakTaboo(state, ctx, user, infamy) {
    var d = D(), v = state.players[enemyOf(user)];
    if (infamy) state.players[user].infamy += d.INFAMY.firstUse;
    v.resolve += d.TABOO.rallyResolve; v.ip += d.TABOO.rallyIP;
    ctx.events.push({ t: 'taboo', player: user });
    log(state, 'The nuclear taboo is broken by ' + PNAME[user] + '. ' + PNAME[enemyOf(user)] + ' rallies (+' + d.TABOO.rallyResolve + ' Resolve, +' + d.TABOO.rallyIP + ' IP).');
  }

  // Applies one detonation. Returns nothing; mutates state.
  function detonate(state, ctx, owner, x, y, yld, burst, payloadLabel) {
    var d = D(), m = mods(state, owner);
    ctx.events.push({ t: 'detonate', at: [x, y], yield: yld, burst: burst, owner: owner, payload: payloadLabel });
    log(state, PNAME[owner] + ' ' + payloadLabel + ' ' + burst + ' burst at (' + x + ',' + y + ').');
    var first = false;
    if (!state.firstUse) { state.firstUse = { player: owner, turn: state.turn }; first = true; }
    var citiesHit = 0;
    if (burst === 'emp') {
      ctx.events.push({ t: 'emp', at: [x, y], owner: owner });
      state.structures.forEach(function (s) { if (s.owner !== owner && dist(s, [x, y]) <= 3) s.disabled = 2; });
      state.units.forEach(function (u) { if (u.owner !== owner && dist(u, [x, y]) <= 3) u.disabled = 2; });
    } else {
      var air = burst === 'air';
      // BALANCE v1.1: air and ground share the footprint (R = Y-1); air hits +1 harder but
      // spares hardened targets and leaves no fallout/crater. (v1.0 air R=Y was a 5x5 W2.)
      var R = (yld - 1) + (m.tritium && yld === 1 ? 1 : 0);
      var dmgAt = function (dd) { var b = air ? yld + 1 - dd : yld - dd; if (m.tritium && yld === 1) b = Math.max(b, 1); return b; };
      // Units
      state.units.slice().forEach(function (u) {
        var dd = dist(u, [x, y]); if (dd > R) return;
        if (air && D().UNITS[u.type].hardened) return;
        var dm = dmgAt(dd); if (dm <= 0) return;
        u.hp -= dm; if (u.hp <= 0) { destroyUnit(state, ctx, u, 'nuclear'); if (u.owner !== owner) ctx.rideout[u.owner] = true; }
      });
      // Structures
      state.structures.slice().forEach(function (s) {
        var dd = dist(s, [x, y]); if (dd > R) return;
        if (air && structHardened(state, s)) return;
        var dm = dmgAt(dd); if (dm <= 0) return;
        var sm = mods(state, s.owner), pl = state.players[s.owner];
        if (s.type === 'city' && sm.shelters) dm = Math.max(0, dm - 1);
        if (s.type === 'city' && pl.evacuate === s.id) dm = Math.floor(dm / 2);
        dm = Math.min(dm, s.hp);
        if (dm <= 0) return;
        s.hp -= dm;
        if (s.type === 'city' || s.type === 'capital') {
          s.pop = s.hp;
          pl.resolve -= dm * (s.type === 'capital' ? 5 : 2);
          citiesHit++;
          addDoom(state, ctx, d.DOOM.city);
          if (s.owner !== owner) state.players[owner].infamy += d.INFAMY.city;
        }
        if (s.hp <= 0) destroyStruct(state, ctx, s, true);
      });
      if (yld >= 3) addDoom(state, ctx, d.DOOM.w3);
      if (burst === 'ground' || burst === 'salted') {
        var c = cell(state, x, y);
        if (c.terrain === 'land') c.crater = 4;
        var lvl = Math.min(3, yld - (m.clean ? 1 : 0));
        var place = function (cx, cy, l) {
          if (!inBounds(cx, cy) || l <= 0) return;
          var cc = cell(state, cx, cy);
          cc.fallout = Math.max(cc.fallout, Math.min(3, l));
          if (burst === 'salted') cc.salted = true;
        };
        place(x, y, lvl);
        for (var i = 1; i <= yld; i++) place(x + state.wind.dir[0] * i, y + state.wind.dir[1] * i, lvl - 1);
        if (burst === 'salted') { addDoom(state, ctx, d.DOOM.salted); state.players[owner].infamy += d.INFAMY.salted; }
      }
    }
    if (first) breakTaboo(state, ctx, owner, !(m.clean && citiesHit === 0));
  }

  // Create a missile from a launch order (manual, standing, dead hand).
  function createMissile(state, ctx, p, u, a, opts) {
    opts = opts || {};
    var d = D(), m = mods(state, p), pl = state.players[p];
    var kind = a.mode === 'fobs' ? 'fobs' : MISSILE_KIND[u.type];
    var pay = u.type === 'kraken' ? 'W3' : a.payload;
    if (u.type !== 'kraken') {
      if (!(pl.arsenal[pay] > 0)) { log(state, PNAME[p] + ' launch order fizzles: no ' + pay + '.', p); return null; }
      pl.arsenal[pay]--;
    }
    var burst = u.type === 'kraken' ? 'salted' : (pay === 'DECOY' ? 'air' : a.burst || 'ground');
    var dial = null;
    if (a.dial != null && m.dial && ['W1', 'W2', 'W3'].indexOf(pay) >= 0 && a.dial < d.PAYLOADS[pay].yield) {
      dial = a.dial;
      var refund = d.PAYLOADS[pay].fissile - d.PAYLOADS['W' + dial].fissile;
      if (pay === 'W2') refund = payloadCost(state, p, 'W2').fissile - d.PAYLOADS.W1.fissile;
      pl.fissile += Math.max(0, refund);
    }
    var target = [px(a.target), py(a.target)];
    var mi = { id: newId(state, 'm'), owner: p, kind: kind, x: u.x, y: u.y, from: [u.x, u.y], dir: null, path: null, target: target,
      payload: pay, burst: burst, speed: missileSpeed(state, p, kind), launchedTurn: state.turn, mirvSplit: null, fakeFor: null,
      stepsLeft: 0, zoneOff: randInt(state, 3) - 1, penaids: STRATEGIC[kind] ? m.penaids : 0, cruise: false, dial: dial, pi: 0 };
    if (LANE_LAUNCHERS[u.type]) mi.dir = laneDir(u, target);
    if (kind === 'mirv' && pay === 'MIRV') mi.mirvSplit = validSplit(target, a.mirvSplit) ? a.mirvSplit.map(function (c) { return c.slice(); }) : defaultSplit(target, mi.dir);
    if (kind === 'kraken') mi.path = krakenPath(state, u, target);
    if (opts.flyNow) mi.stepsLeft = mi.speed;
    state.missiles.push(mi);
    // costs
    var doomKey = kind === 'slbm' ? 'slbm' : kind;
    var doom = d.DOOM.launch[doomKey];
    if (kind === 'tel') doom = tacticalDoom(state, p, doom);
    addDoom(state, ctx, doom);
    if (kind === 'fobs') pl.infamy += d.INFAMY.fobs;
    if (kind === 'kraken') pl.infamy += d.INFAMY.kraken;
    pl.launchedThisTurn = true;
    // launcher bookkeeping
    if (u.type === 'spire') u.reload = m.spireReload;   // ticks down at the end of each turn
    if (u.type === 'hydra' || u.type === 'leviathan') u.reload = 2;
    if (u.type === 'leviathan') u.hidden = false;
    if (u.type === 'tel') u.hidden = !!opts.scoot;
    if (u.type === 'raven' || u.type === 'kraken') {
      var i = state.units.indexOf(u); if (i >= 0) state.units.splice(i, 1);
    }
    u.standing = null;
    var hiddenLaunch = kind === 'kraken' || kind === 'fobs';
    var ev = { t: 'launch', missile: mi.id, kind: kind, owner: p, from: [u.x, u.y] };
    ctx.events.push(ev);
    log(state, PNAME[p] + ' launches ' + (kind === 'fobs' ? 'a Halo' : D().UNITS[u.type].name) + ' from (' + u.x + ',' + u.y + ').', hiddenLaunch ? p : undefined);
    return mi;
  }

  function fireStanding(state, ctx, p, trigger, flyNow) {
    var fired = 0;
    state.units.slice().forEach(function (u) {
      if (u.owner !== p || !u.standing || u.standing.trigger !== trigger) return;
      if (u.disabled > 0) return;
      var s = u.standing;
      u.standing = null;
      if (u.reload > 0 || !isLaunchTarget(state, p, u, s.target)) { log(state, PNAME[p] + ' standing order on ' + D().UNITS[u.type].name + ' fizzles.', p); return; }
      ctx.events.push({ t: 'low', unit: u.id, owner: p, trigger: trigger });
      var mi = createMissile(state, ctx, p, u, s, { flyNow: flyNow });
      if (mi) { fired++; if (ctx.active && flyNow) ctx.active.push(mi); }
    });
    return fired;
  }

  function fireDeadHand(state, ctx, p) {
    var e = enemyOf(p), pl = state.players[p];
    log(state, PNAME[p] + ' DEAD HAND activates.');
    var cities = state.structures.filter(function (s) { return s.owner === e && (s.type === 'city' || s.type === 'capital'); })
      .sort(function (a, b) { return b.hp - a.hp; });
    state.units.slice().forEach(function (u) {
      if (u.owner !== p || (u.type !== 'spire' && u.type !== 'hydra' && u.type !== 'leviathan')) return;
      var a = u.standing ? JSON.parse(JSON.stringify(u.standing)) : null;
      if (!a || !isLaunchTarget(state, p, u, a.target)) {
        var targets = launchTargets(state, p, u); if (!targets.length) return;
        var t = null;
        for (var i = 0; i < cities.length && !t; i++) for (var j = 0; j < targets.length; j++) if (eq(targets[j], cities[i])) { t = targets[j]; break; }
        if (!t && cities.length) t = targets.slice().sort(function (A, B) { return dist(A, cities[0]) - dist(B, cities[0]); })[0];
        if (!t) t = targets[0];
        var pays = u.type === 'hydra' ? ['MIRV'] : ['W3', 'W2', 'W1'];
        var pay = null; pays.forEach(function (q) { if (!pay && pl.arsenal[q] > 0) pay = q; });
        if (!pay) return;
        a = { target: t, payload: pay, burst: 'ground' };
      }
      u.reload = 0;
      ctx.events.push({ t: 'low', unit: u.id, owner: p, trigger: 'deadhand' });
      var mi = createMissile(state, ctx, p, u, a, { flyNow: !!ctx.active });
      if (mi && ctx.active) ctx.active.push(mi);
    });
  }

  function removeMissile(state, mi) { mi.done = true; var i = state.missiles.indexOf(mi); if (i >= 0) state.missiles.splice(i, 1); }
  function revealLabel(mi) { return mi.owner === 'phantom' ? 'PHANTOM' : mi.payload; }

  // Interception attempt. Returns true if the missile is destroyed.
  function rollIntercept(state, ctx, mi, s, chance) {
    var hit = rand(state) < chance;
    if (hit && mi.penaids > 0) {
      mi.penaids--;
      ctx.events.push({ t: 'intercept', missile: mi.id, struct: s ? s.id : null, success: false, penaids: true, payload: null });
      log(state, 'Interception defeated by penetration aids.');
      return false;
    }
    var iev = { t: 'intercept', missile: mi.id, struct: s ? s.id : null, success: hit, payload: hit ? revealLabel(mi) : null };
    if (mi.owner === 'phantom') iev.fakeFor = mi.fakeFor;
    ctx.events.push(iev);
    if (hit) {
      log(state, 'Missile ' + mi.id + ' intercepted: it was ' + revealLabel(mi) + '.');
      removeMissile(state, mi);
    } else log(state, 'Interception of ' + mi.id + ' missed.');
    return hit;
  }

  // ---------------------------------------------------------------- resolveTurn
  function resolveTurn(state, orders) {
    var events = [];
    if (state.over) return { state: state, events: events };
    var ctx = { events: events, rideout: { 0: false, 1: false }, capitalEntered: [], active: null };
    var d = D();
    orders = orders || {};

    // Pre-phase: validate both players against the start-of-turn state.
    var clean = [0, 1].map(function (p) {
      var r = sanitizeOrders(state, p, orders[p]);
      r.errors.forEach(function (e) { log(state, 'Order rejected: ' + e, p); });
      return r.orders;
    });
    state.units.forEach(function (u) { if (SUBS[u.type]) u.hidden = true; });
    state.players.forEach(function (pl) { pl.launchedThisTurn = false; pl.evacuate = null; });

    // Phase 0: builds, research, specials, setup actions.
    // Both players building on the same (contested) cell: both builds bounce, unpaid.
    var claimed = {};
    [0, 1].forEach(function (p) { clean[p].builds.forEach(function (b) { if (b.at) { var k = cellIndex(b.at[0], b.at[1]); claimed[k] = (claimed[k] || 0) | (1 << p); } }); });
    [0, 1].forEach(function (p) {
      clean[p].builds = clean[p].builds.filter(function (b) {
        if (b.at && claimed[cellIndex(b.at[0], b.at[1])] === 3) { log(state, 'Build at (' + b.at[0] + ',' + b.at[1] + ') blocked: contested cell.', p); return false; }
        return true;
      });
    });
    [0, 1].forEach(function (p) {
      var o = clean[p], pl = state.players[p];
      o.builds.forEach(function (b) {
        if (b.kind === 'payload') {
          var c = payloadCost(state, p, b.type); pl.ip -= c.ip; pl.fissile -= c.fissile; pl.arsenal[b.type]++;
          log(state, PNAME[p] + ' assembles ' + b.type + '.', mods(state, p).madman ? p : undefined);
        } else if (b.kind === 'unit') {
          pl.ip -= d.UNITS[b.type].cost;
          var u = addUnit(state, b.type, p, b.at[0], b.at[1], state.turn);
          log(state, PNAME[p] + ' builds ' + d.UNITS[b.type].name + '.', SUBS[b.type] ? p : undefined);
          if (SUBS[b.type]) u.hidden = true;
        } else {
          pl.ip -= d.STRUCTS[b.type].cost;
          addStruct(state, b.type, p, b.at[0], b.at[1]);
          log(state, PNAME[p] + ' builds ' + d.STRUCTS[b.type].name + '.');
        }
      });
      if (o.research && o.research !== pl.research.current) {
        pl.research.current = o.research;
        pl.research.progress = pl.research.prog[o.research] || 0;
        log(state, PNAME[p] + ' begins research: ' + researchNode(o.research).name + '.');
        if (o.research === 'A6') log(state, PNAME[p] + ' begins the Strategic Defense Initiative! ' + PNAME[enemyOf(p)] + ' gains +1 RP per turn until it completes.');
      }
      o.special.forEach(function (s) {
        if (s.type === 'evacuate') {
          var c = structById(state, s.city); pl.evacuate = s.city; c.evac = 2;
          log(state, PNAME[p] + ' evacuates the city at (' + c.x + ',' + c.y + ').');
        } else if (s.type === 'raiseStakes') {
          // BALANCE v1.2 (playtest: 58/60 win rate): Raise counts as a launch (blocks cooling/Hotline),
          // costs the raiser +1 Infamy, and only bleeds the opponent once Doom is at the Brink.
          addDoom(state, ctx, 5); pl.launchedThisTurn = true; pl.infamy += 1;
          if (state.doom >= D().DOOM.brink) state.players[enemyOf(p)].resolve -= 2;
          log(state, PNAME[p] + ' raises the stakes!');
        }
      });
      o.actions.forEach(function (a) {
        var u = unitById(state, a.unit); if (!u) return;
        if (a.type === 'loadShell') { pl.arsenal[a.payload]--; u.shell = a.payload; log(state, PNAME[p] + ' cannon loads a shell.', p); }
        else if (a.type === 'standing') { u.standing = { target: a.target.slice(), payload: a.payload, burst: a.burst || 'ground', trigger: a.trigger, mirvSplit: a.mirvSplit || null, dial: a.dial == null ? null : a.dial }; log(state, PNAME[p] + ' sets a standing order.', p); }
        else if (a.type === 'clearStanding') { u.standing = null; log(state, PNAME[p] + ' clears a standing order.', p); }
        else if (a.type === 'patrol') { u.patrol = a.at.slice(); log(state, PNAME[p] + ' Genie sets a patrol.', p); }
      });
    });

    // Phase 1: missile commands.
    [0, 1].forEach(function (p) {
      clean[p].missileCmds.forEach(function (c) {
        var mi = missileById(state, c.missile); if (!mi) return;
        if (c.type === 'retarget') { mi.target = c.target.slice(); log(state, PNAME[p] + ' retargets a Raven.', p); }
        else if (c.type === 'split') { mi.mirvSplit = c.cells.map(function (q) { return q.slice(); }); }
        else if (c.type === 'recall') {
          removeMissile(state, mi);
          state.players[p].arsenal[mi.payload]++;
          addDoom(state, ctx, -d.DOOM.ravenRefund);
          var spot = nearestFreeLand(state, p, mi.from);
          if (spot) addUnit(state, 'raven', p, spot[0], spot[1], 0);
          events.push({ t: 'recall', missile: mi.id, owner: p });
          log(state, PNAME[p] + ' recalls a Raven (Doom -' + d.DOOM.ravenRefund + ').');
        }
      });
    });

    // Phase 2: launches (commit all, then apply instants).
    var instants = [];
    [0, 1].forEach(function (p) {
      var pl = state.players[p];
      var scoots = {};
      clean[p].actions.forEach(function (a) { if (a.type === 'scoot') scoots[a.unit] = true; });
      clean[p].actions.forEach(function (a) {
        var u = unitById(state, a.unit); if (!u) return;
        if (a.type === 'launch') createMissile(state, ctx, p, u, a, { scoot: scoots[u.id] });
        else if (a.type === 'plant') {
          pl.arsenal.W1--;
          state.charges.push({ id: newId(state, 'c'), owner: p, x: u.x, y: u.y, timer: a.timer, payload: 'W1', plantedTurn: state.turn });
          addDoom(state, ctx, tacticalDoom(state, p, d.DOOM.launch.sapper));
          pl.launchedThisTurn = true;
          events.push({ t: 'plant', owner: p, at: [u.x, u.y], vis: p });
          log(state, PNAME[p] + ' sapper plants a charge.', p);
        } else if (a.type === 'fire') {
          if (u.type === 'cannon' && !a.nuclear) { instants.push({ kind: 'conv', p: p, u: u, at: a.target, from: [u.x, u.y] }); return; }
          var inst = { kind: u.type, p: p, u: u, at: a.target, from: [u.x, u.y], burst: a.burst || 'air' };
          if (u.type === 'cannon') { inst.payload = u.shell; u.shell = null; addDoom(state, ctx, tacticalDoom(state, p, d.DOOM.launch.cannon)); }
          else if (u.type === 'crockett') { inst.payload = 'W1'; u.spent = true; addDoom(state, ctx, tacticalDoom(state, p, d.DOOM.launch.crockett)); }
          else if (u.type === 'reaper') { inst.payload = 'W1'; pl.arsenal.W1--; addDoom(state, ctx, tacticalDoom(state, p, d.DOOM.launch.reaper)); pl.infamy += d.INFAMY.reaper; }
          pl.launchedThisTurn = true;
          events.push({ t: 'launch', missile: null, kind: u.type, owner: p, from: [u.x, u.y] });
          instants.push(inst);
        }
      });
    });
    instants.forEach(function (it) {
      if (it.kind === 'conv') {
        var t = unitAt(state, it.at[0], it.at[1]);
        var hit = !!(t && t.hp === 1 && rand(state) < 0.5);
        events.push({ t: 'conventional', from: it.from, at: it.at, hit: hit });
        if (hit) destroyUnit(state, ctx, t, 'artillery');
        return;
      }
      if (it.kind === 'reaper') {
        events.push({ t: 'detonate', at: it.at, yield: 1, burst: 'neutron', owner: it.p, payload: 'W1' });
        log(state, PNAME[it.p] + ' Reaper neutron strike at (' + it.at[0] + ',' + it.at[1] + ').');
        if (!state.firstUse) { state.firstUse = { player: it.p, turn: state.turn }; breakTaboo(state, ctx, it.p, !mods(state, it.p).clean); }
        state.units.slice().forEach(function (u) { if (dist(u, it.at) <= 1 && !d.UNITS[u.type].hardened) { destroyUnit(state, ctx, u, 'neutron'); if (u.owner !== it.p) ctx.rideout[u.owner] = true; } });
        return;
      }
      var y = d.PAYLOADS[it.payload].yield;
      detonate(state, ctx, it.p, it.at[0], it.at[1], y, it.burst, it.payload);
      if (it.kind === 'crockett') {
        var risk = mods(state, it.p).crockettRange;
        if (dist(it.from, it.at) >= risk && rand(state) < 1 / 3) { var cu = unitById(state, it.u.id); if (cu) destroyUnit(state, ctx, cu, 'self-irradiated'); }
      }
    });
    [0, 1].forEach(function (p) { if (ctx.rideout[p]) { ctx.rideout[p] = false; fireStanding(state, ctx, p, 'rideout', false); } });
    // SDI: one enemy ballistic missile launched this turn, anywhere.
    [0, 1].forEach(function (p) {
      if (!mods(state, p).sdi) return;
      var mi = state.missiles.filter(function (q) { return q.owner === enemyOf(p) && q.launchedTurn === state.turn && SDI_KINDS[q.kind]; })[0];
      if (mi) { log(state, PNAME[p] + ' SDI engages.'); rollIntercept(state, ctx, mi, null, 0.85); }
    });
    if (checkEschaton(state, events)) return { state: state, events: events };

    // Phase 3: flight.
    flightPhase(state, ctx, clean);

    // Phase 4: impacts.
    state.missiles.filter(function (q) { return q.arrived; }).forEach(function (mi) { impact(state, ctx, mi); });
    [0, 1].forEach(function (p) { if (ctx.rideout[p]) { ctx.rideout[p] = false; fireStanding(state, ctx, p, 'rideout', false); } });
    if (checkEschaton(state, events)) return { state: state, events: events };

    // Phase 5: ground.
    groundPhase(state, ctx, clean);
    if (ctx.capitalEntered.length) {
      if (!checkEschaton(state, events)) {
        var w = ctx.capitalEntered;
        if (w.length === 1) endGame(state, events, w[0], 'decapitation');
        else endByScore(state, events, 'decapitation');
      }
      return { state: state, events: events };
    }

    // Phase 6: charges.
    state.charges.slice().forEach(function (c) {
      if (c.plantedTurn >= state.turn) return;
      c.timer--;
      if (c.timer <= 0) {
        state.charges.splice(state.charges.indexOf(c), 1);
        detonate(state, ctx, c.owner, c.x, c.y, 1, 'ground', 'W1');
      }
    });
    [0, 1].forEach(function (p) { if (ctx.rideout[p]) { ctx.rideout[p] = false; fireStanding(state, ctx, p, 'rideout', false); } });

    // Phase 7: environment, upkeep, income, victory.
    environment(state, ctx);
    checkVictory(state, events);
    if (!state.over) state.turn++;
    return { state: state, events: events };
  }

  function nearestFreeLand(state, p, from) {
    var best = null, bd = 99;
    for (var y = 0; y < D().H; y++) for (var x = 0; x < D().W; x++) {
      if (cell(state, x, y).owner !== p || !isLand(state, x, y) || cell(state, x, y).crater > 0 || unitAt(state, x, y)) continue;
      var s = structAt(state, x, y); if (s && s.owner !== p) continue;
      var dd = dist(from, [x, y]); if (dd < bd) { bd = dd; best = [x, y]; }
    }
    return best;
  }

  function flightPhase(state, ctx, clean) {
    var active = state.missiles.slice();
    ctx.active = active;
    active.forEach(function (mi) { mi.stepsLeft = mi.speed; mi.arrived = mi.arrived || false; });
    var assigns = [];
    [0, 1].forEach(function (p) {
      clean[p].intercepts.forEach(function (it) { assigns.push({ p: p, s: structById(state, it.struct), mid: it.missile, used: false }); });
    });
    var flown = {};
    function checks() {
      // Interceptions
      assigns.forEach(function (as) {
        if (as.used) return;
        var mi = missileById(state, as.mid); var s = as.s;
        if (!mi || !s || state.structures.indexOf(s) < 0 || s.disabled > 0 || !(s.charges > 0)) return;
        if (s.type === 'sam' && mi.cruise) return;
        if (dist(s, mi) > 2) return;
        as.used = true; s.charges--;
        rollIntercept(state, ctx, mi, s, mods(state, as.p).interceptChance);
      });
      // Auto-engagement (BALANCE v1.1): charges NOT reserved by an assignment fire on
      // missiles launched THIS turn (which could not be assigned at order time).
      state.structures.forEach(function (s) {
        if ((s.type !== 'abm' && s.type !== 'sam') || s.disabled > 0 || !(s.charges > 0)) return;
        var reserved = assigns.filter(function (as) { return !as.used && as.s === s; }).length;
        state.missiles.slice().forEach(function (mi) {
          if (mi.done || !(s.charges - reserved > 0) || mi.launchedTurn !== state.turn) return;
          var per = perceived(mi, s.owner); if (!per || per.owner === s.owner) return;
          var kinds = s.type === 'abm' ? ABM_KINDS : SAM_KINDS;
          if (!kinds[per.kind] || (s.type === 'sam' && mi.cruise)) return;
          mi.autoTried = mi.autoTried || {};
          if (mi.autoTried[s.id] || dist(s, mi) > 2) return;
          mi.autoTried[s.id] = true; s.charges--;
          ctx.events.push({ t: 'autoIntercept', struct: s.id, missile: mi.id, vis: s.owner });
          rollIntercept(state, ctx, mi, s, mods(state, s.owner).interceptChance);
        });
      });
      // Genie patrols
      state.units.slice().forEach(function (g) {
        if (g.type !== 'genie' || !g.patrol || g.disabled > 0) return;
        var victims = state.missiles.filter(function (mi) { return mi.kind === 'raven' && mi.owner === enemyOf(g.owner) && !mi.cruise && dist(mi, g.patrol) <= 1; });
        if (!victims.length) return;
        victims.forEach(function (mi) {
          ctx.events.push({ t: 'intercept', missile: mi.id, struct: g.id, success: true, payload: mi.payload, genie: true });
          log(state, 'Genie Wing destroys a Raven: it carried ' + mi.payload + '.');
          removeMissile(state, mi);
        });
        destroyUnit(state, ctx, g, 'consumed');
      });
      // Launch on warning
      [0, 1].forEach(function (p) {
        var armed = state.units.some(function (u) { return u.owner === p && u.standing && u.standing.trigger === 'warning' && !(u.disabled > 0); });
        if (!armed) return;
        var cov = radarCoverage(state, p), pal = mods(state, p).pal;
        var contacts = state.missiles.filter(function (mi) {
          var per = perceived(mi, p);
          if (!per || per.owner === p || !LOW_KINDS[per.kind]) return false;
          if (per.phantom && pal) return false;
          return inCoverage(cov, mi.x, mi.y);
        });
        if (!contacts.length) return;
        log(state, PNAME[p] + ' radar contact: LAUNCH ON WARNING.');
        var fired = fireStanding(state, ctx, p, 'warning', true);
        if (fired && contacts.every(function (mi) { return mi.owner === 'phantom' || mi.payload === 'DECOY'; })) {
          state.players[p].infamy += D().INFAMY.falseLaunch;
        }
      });
      // Stand-off cruise
      state.missiles.forEach(function (mi) {
        if (mi.kind === 'raven' && mi.owner !== 'phantom' && mods(state, mi.owner).standoff && dist(mi, mi.target) <= 3) mi.cruise = true;
      });
    }
    checks();
    var guard = 0;
    while (guard++ < 200) {
      var moving = active.filter(function (mi) { return !mi.done && !mi.arrived && mi.stepsLeft > 0 && state.missiles.indexOf(mi) >= 0; });
      if (!moving.length) break;
      moving.forEach(function (mi) {
        stepMissile(state, mi);
        mi.stepsLeft--;
        (flown[mi.id] = flown[mi.id] || { mi: mi, path: [] }).path.push([mi.x, mi.y]);
        if (mi.x === mi.target[0] && mi.y === mi.target[1]) { mi.arrived = true; mi.stepsLeft = 0; }
      });
      checks();
    }
    Object.keys(flown).forEach(function (k) {
      var f = flown[k];
      var ev = { t: 'fly', missile: f.mi.id, path: f.path, kind: f.mi.kind, owner: f.mi.owner };
      if (f.mi.owner === 'phantom') { ev.fakeFor = f.mi.fakeFor; }
      ctx.events.push(ev);
    });
    ctx.active = null;
  }

  function stepMissile(state, mi) {
    if (mi.kind === 'kraken' && mi.path) {
      var c = mi.path[mi.pi++] || mi.target; mi.x = c[0]; mi.y = c[1]; return;
    }
    if (mi.dir && mi.kind !== 'raven') {
      // Lane missile (also phantom). If somehow off-lane (shouldn't be), home in.
      mi.x += mi.dir[0]; mi.y += mi.dir[1];
      if (!inBounds(mi.x, mi.y)) { mi.x = mi.target[0]; mi.y = mi.target[1]; }
      return;
    }
    mi.x += sign(mi.target[0] - mi.x); mi.y += sign(mi.target[1] - mi.y);
  }

  function impact(state, ctx, mi) {
    removeMissile(state, mi);
    var t = mi.target;
    if (mi.owner === 'phantom') {
      ctx.events.push({ t: 'fizzle', at: t.slice(), reason: 'phantom', missile: mi.id, fakeFor: mi.fakeFor });
      log(state, 'FALSE ALARM: the radar contact was a phantom.', mi.fakeFor);
      return;
    }
    if (mi.payload === 'DECOY') {
      ctx.events.push({ t: 'fizzle', at: t.slice(), reason: 'decoy', missile: mi.id, owner: mi.owner });
      log(state, PNAME[mi.owner] + ' missile fizzles at (' + t[0] + ',' + t[1] + '): it was a DECOY.');
      return;
    }
    if (mi.payload === 'MIRV') {
      var cells = mi.mirvSplit || defaultSplit(t, mi.dir);
      ctx.events.push({ t: 'split', missile: mi.id, cells: cells });
      cells.forEach(function (c) { detonate(state, ctx, mi.owner, c[0], c[1], 1, mi.burst === 'emp' ? 'ground' : mi.burst, 'MIRV'); });
      return;
    }
    var y = mi.dial || D().PAYLOADS[mi.payload].yield;
    detonate(state, ctx, mi.owner, t[0], t[1], y, mi.burst, mi.payload);
  }

  function groundPhase(state, ctx, clean) {
    var attacks = [], moves = [];
    [0, 1].forEach(function (p) {
      clean[p].actions.forEach(function (a) {
        var u = unitById(state, a.unit); if (!u) return;
        if (a.type === 'attack') attacks.push({ u: u, to: a.to });
        else if (a.type === 'move' || a.type === 'scoot' || a.type === 'moveSea') moves.push({ u: u, to: a.to.slice(), scoot: a.type === 'scoot' });
      });
    });
    // Attacks: all use positions at the start of the ground phase.
    var dead = [];
    attacks.forEach(function (at) {
      var att = at.u, def = unitAt(state, at.to[0], at.to[1]);
      if (!def || def.owner === att.owner || SUBS[def.type]) return;
      var as = 1 + adjFriendlyDivs(state, att), win, ds = 0;
      if (def.type !== 'division') win = as >= 2;
      else {
        var st = structAt(state, def.x, def.y);
        ds = 1 + adjFriendlyDivs(state, def) + (st && st.owner === def.owner ? 1 : 0);
        win = as > ds;
      }
      ctx.events.push({ t: 'combat', from: [att.x, att.y], to: at.to.slice(), result: win ? 'win' : 'repulsed', att: as, def: ds });
      if (win) { if (dead.indexOf(def) < 0) dead.push(def); moves.push({ u: att, to: at.to.slice(), advance: true }); }
    });
    dead.forEach(function (u) { destroyUnit(state, ctx, u, 'overrun'); });
    // Moves (including advances). Contested destinations bounce; chains resolve iteratively.
    moves = moves.filter(function (mv) { return state.units.indexOf(mv.u) >= 0; });
    var count = {};
    moves.forEach(function (mv) { var k = cellIndex(mv.to[0], mv.to[1]); count[k] = (count[k] || 0) + 1; });
    var pending = moves.filter(function (mv) {
      if (count[cellIndex(mv.to[0], mv.to[1])] > 1) { ctx.events.push({ t: 'bounce', unit: mv.u.id }); return false; }
      return true;
    });
    var progress = true;
    while (progress && pending.length) {
      progress = false;
      pending = pending.filter(function (mv) {
        var occ = unitAt(state, mv.to[0], mv.to[1]);
        if (occ) {
          if (occ.owner !== mv.u.owner && occ.hidden) {
            occ.hidden = false;
            ctx.events.push({ t: 'contact', unit: occ.id, at: [occ.x, occ.y], by: mv.u.owner });
            log(state, PNAME[mv.u.owner] + ' blunders into a hidden ' + D().UNITS[occ.type].name + ' at (' + occ.x + ',' + occ.y + ').');
          }
          return true;
        }
        var c = cell(state, mv.to[0], mv.to[1]);
        if (c.crater > 0 && c.terrain === 'land') return false;
        mv.u.x = mv.to[0]; mv.u.y = mv.to[1];
        if (mv.scoot) mv.u.hidden = true;
        if (mv.u.type === 'division') enterCell(state, ctx, mv.u);
        progress = true;
        return false;
      });
    }
  }
  function enterCell(state, ctx, u) {
    var c = cell(state, u.x, u.y);
    if (c.terrain === 'land') c.owner = u.owner;
    var s = structAt(state, u.x, u.y);
    if (s && s.owner !== u.owner) {
      var old = s.owner;
      if (s.type === 'capital') { ctx.capitalEntered.push(u.owner); ctx.events.push({ t: 'capture', id: s.id, type: s.type, at: [s.x, s.y], owner: u.owner }); log(state, PNAME[u.owner] + ' storms the enemy Capital!'); return; }
      s.owner = u.owner;
      state.players[old].resolve -= 1;
      if (s.type === 'abm' || s.type === 'sam') s.charges = Math.min(s.charges, mods(state, u.owner).defCharges);
      ctx.events.push({ t: 'capture', id: s.id, type: s.type, at: [s.x, s.y], owner: u.owner });
      log(state, PNAME[u.owner] + ' captures a ' + D().STRUCTS[s.type].name + '.');
    }
  }

  function environment(state, ctx) {
    var d = D(), W = d.W, H = d.H;
    // Fallout drift (non-salted).
    var dir = state.wind.dir, next = new Array(W * H).fill(0), i, x, y;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      var c = cell(state, x, y);
      if (c.salted || !c.fallout) continue;
      var nx = x + dir[0], ny = y + dir[1];
      if (inBounds(nx, ny)) next[cellIndex(nx, ny)] = Math.max(next[cellIndex(nx, ny)], c.fallout);
    }
    for (i = 0; i < W * H; i++) {
      var cc = state.cells[i];
      if (cc.salted) continue;
      cc.fallout = next[i];
      if (state.turn % 2 === 0 && cc.fallout > 0) cc.fallout--;
    }
    // Fallout casualties.
    state.units.slice().forEach(function (u) {
      if (SUBS[u.type] || d.UNITS[u.type].hardened) return;
      if (cell(state, u.x, u.y).fallout >= 2) destroyUnit(state, ctx, u, 'fallout');
    });
    // Craters.
    state.cells.forEach(function (c) { if (c.crater > 0) c.crater--; });
    // Wind.
    state.wind.dir = state.wind.next.slice();
    state.wind.next = rand(state) < 0.5 ? state.wind.dir.slice() : pick(state, DIRS).slice();
    // Doom cooling and Resolve upkeep.
    var launched = state.players[0].launchedThisTurn || state.players[1].launchedThisTurn;
    var hot = mods(state, 0).hotline || mods(state, 1).hotline;
    if (!launched) {
      addDoom(state, ctx, -(hot ? d.DOOM.hotlineCool : d.DOOM.cool));
      if (hot) state.players.forEach(function (pl) { pl.resolve += 1; });
    }
    [0, 1].forEach(function (p) {
      var pl = state.players[p], m = mods(state, p);
      if (state.doom >= d.DOOM.midnight) {
        pl.resolve -= 1;
        if (pl.infamy > state.players[enemyOf(p)].infamy) pl.resolve -= 1; // BALANCE v1.1: the escalator pays more
      }
      if (m.warEconomy && state.doom >= d.DOOM.brink) pl.resolve -= 1;
      if (m.propaganda && state.doom < d.DOOM.brink) pl.resolve += 1;
    });
    // Reloads and timers.
    state.units.forEach(function (u) { if (u.reload > 0) u.reload--; if (u.disabled > 0) u.disabled--; });
    state.structures.forEach(function (s) {
      if (s.disabled > 0) s.disabled--;
      if (s.type === 'abm' || s.type === 'sam') {
        var m = mods(state, s.owner);
        if (s.charges < m.defCharges) { s.reload = (s.reload || 0) + 1; if (s.reload >= m.defReloadTurns) { s.charges++; s.reload = 0; } }
        else s.reload = 0;
      }
    });
    // Headless countdown.
    [0, 1].forEach(function (p) {
      var pl = state.players[p];
      if (pl.headless > 0 && pl.headlessSince < state.turn) { pl.headless--; if (pl.headless === 0) reconstitute(state, ctx, p); }
    });
    // Incidents.
    if (state.doom >= d.DOOM.brink && rand(state) < 0.3) spawnPhantom(state, ctx);
    // Income and research.
    [0, 1].forEach(function (p) { income(state, ctx, p); });
    state.structures.forEach(function (s) { if (s.evac > 0) s.evac--; });
  }

  function spawnPhantom(state, ctx) {
    var p = randInt(state, 2);
    var targets = state.structures.filter(function (s) { return s.owner === p; });
    if (!targets.length) return;
    var t = pick(state, targets);
    var dy = p === 0 ? -1 : 1, dirs = [[-1, dy], [0, dy], [1, dy]];
    var start = null, dir = null, want = 10 + randInt(state, 3);
    var order = dirs.slice().sort(function () { return 0; });
    var first = randInt(state, 3); order = [order[first], order[(first + 1) % 3], order[(first + 2) % 3]];
    for (var i = 0; i < order.length && !start; i++) {
      for (var k = want; k >= 3; k--) {
        var x = t.x + order[i][0] * k, y = t.y + order[i][1] * k;
        if (inBounds(x, y)) { start = [x, y]; dir = [-order[i][0], -order[i][1]]; break; }
      }
    }
    if (!start) return;
    var mi = { id: newId(state, 'm'), owner: 'phantom', kind: 'spire', x: start[0], y: start[1], from: start.slice(), dir: dir, path: null,
      target: [t.x, t.y], payload: 'DECOY', burst: 'air', speed: missileSpeed(state, enemyOf(p), 'spire'), launchedTurn: state.turn,
      mirvSplit: null, fakeFor: p, stepsLeft: 0, zoneOff: randInt(state, 3) - 1, penaids: 0, cruise: false, dial: null, pi: 0 };
    state.missiles.push(mi);
    ctx.events.push({ t: 'phantom', missile: mi.id, vis: p });
    ctx.events.push({ t: 'launch', missile: mi.id, kind: 'spire', owner: 'phantom', fakeFor: p, from: start.slice() });
    log(state, 'Radar contact: an enemy ICBM is inbound.', p);
  }

  function income(state, ctx, p) {
    var pl = state.players[p], m = mods(state, p), ip = 0, rp = 0, fis = 0;
    state.structures.forEach(function (s) {
      if (s.owner !== p || s.disabled > 0 || s.evac > 0) return;
      if (cell(state, s.x, s.y).fallout >= 1 && !(m.shelters && s.type === 'city')) return;
      switch (s.type) {
        case 'capital': ip += 2; rp += D().STRUCTS.capital.income.rp; break;
        case 'city': ip += 1; break;
        case 'industry': ip += m.industryIP; break;
        case 'lab': rp += m.labRP; break;
        case 'reactor': fis += m.reactorFissile; break;
      }
    });
    if (m.warEconomy && state.doom >= D().DOOM.brink) ip += 3;
    var e = state.players[enemyOf(p)].research;
    if (e.done.indexOf('A6') < 0 && (e.current === 'A6' || (e.prog.A6 || 0) > 0)) rp += 1;
    pl.ip += ip; pl.fissile += fis; pl.rp += rp;
    var r = pl.research;
    if (r.current) {
      r.prog[r.current] = (r.prog[r.current] || 0) + pl.rp; pl.rp = 0;
      var n = researchNode(r.current);
      if (r.prog[r.current] >= n.cost) {
        pl.rp = r.prog[r.current] - n.cost;
        r.done.push(r.current);
        delete r.prog[r.current];
        ctx.events.push({ t: 'research', player: p, id: n.id });
        log(state, PNAME[p] + ' completes research: ' + n.name + '.');
        onResearchComplete(state, p, n.id);
        r.current = null; r.progress = 0;
      } else r.progress = r.prog[r.current];
    }
  }

  // ---------------------------------------------------------------- victory
  function score(state, player) {
    var pl = state.players[player], pop = 0, cells = 0;
    state.structures.forEach(function (s) { if (s.owner === player && (s.type === 'city' || s.type === 'capital')) pop += s.hp; });
    state.cells.forEach(function (c) { if (c.owner === player) cells++; });
    return pl.resolve + 2 * pop + Math.floor(cells / 5) - pl.infamy;
  }
  function endGame(state, events, winner, reason) {
    state.over = true; state.winner = winner; state.endReason = reason;
    events.push({ t: 'end', winner: winner, reason: reason });
    log(state, reason === 'eschaton' ? 'ESCHATON. Doom reaches 100. Everyone loses.' :
      winner == null ? 'The game ends in a draw (' + reason + ').' : PNAME[winner] + ' wins by ' + reason + '.');
  }
  function endByScore(state, events, reason) {
    var a = score(state, 0), b = score(state, 1);
    if (a === b) { state.over = true; state.winner = null; state.endReason = 'draw'; events.push({ t: 'end', winner: null, reason: 'draw' }); log(state, 'The game ends in a draw.'); }
    else endGame(state, events, a > b ? 0 : 1, reason);
  }
  function checkEschaton(state, events) {
    if (!state.over && state.doom >= 100) { state.doom = 100; endGame(state, events, 'eschaton', 'eschaton'); }
    return state.over;
  }
  function checkVictory(state, events) {
    if (state.over) return;
    if (checkEschaton(state, events)) return;
    state.players.forEach(function (pl) { if (pl.headless > 0 && pl.resolve < 1) pl.resolve = 1; });
    var c0 = state.players[0].resolve <= 0, c1 = state.players[1].resolve <= 0;
    if (c0 && c1) return endByScore(state, events, 'collapse');
    if (c0) return endGame(state, events, 1, 'collapse');
    if (c1) return endGame(state, events, 0, 'collapse');
    if (state.turn >= D().MAX_TURNS) endByScore(state, events, 'armistice');
  }

  // ---------------------------------------------------------------- view
  function zoneFor(mi) {
    var t = mi.target, dir = mi.dir && mi.kind !== 'raven' ? mi.dir : [sign(t[0] - mi.x), sign(t[1] - mi.y)];
    if (!dir[0] && !dir[1]) dir = [1, 0];
    var c = [t[0] + dir[0] * mi.zoneOff, t[1] + dir[1] * mi.zoneOff], out = [];
    [-1, 0, 1].forEach(function (k) { var q = [c[0] + dir[0] * k, c[1] + dir[1] * k]; if (inBounds(q[0], q[1])) out.push(q); });
    return out;
  }
  function view(state, player) {
    var p = player, e = enemyOf(p);
    var v = JSON.parse(JSON.stringify(state));
    v.isView = true; v.viewer = p; v.rng = null;
    var cov = radarCoverage(state, p), disc = mods(state, p).discrimination;
    // Units
    v.units = [];
    state.units.forEach(function (u) {
      if (u.owner === p) { v.units.push(JSON.parse(JSON.stringify(u))); return; }
      var det = false;
      if (u.hidden) { det = detects(state, p, u, false); if (!det) return; }
      var c = JSON.parse(JSON.stringify(u));
      if (det) c.detected = true;
      c.standing = null; c.patrol = null;
      if (!(u.type === 'cannon' && reconNear(state, p, u.x, u.y))) c.shell = null;
      v.units.push(c);
    });
    // Missiles
    v.missiles = [];
    state.missiles.forEach(function (mi) {
      if (mi.owner === p) { v.missiles.push(JSON.parse(JSON.stringify(mi))); return; }
      var per = perceived(mi, p); if (!per) return;
      var c = { id: mi.id, owner: e, kind: per.kind, x: mi.x, y: mi.y, from: mi.from.slice(), dir: mi.dir ? mi.dir.slice() : null, path: null,
        target: null, payload: null, burst: null, speed: mi.speed, launchedTurn: mi.launchedTurn, mirvSplit: null, fakeFor: null };
      if (inCoverage(cov, mi.x, mi.y)) {
        c.zone = zoneFor(mi);
        if (disc && dist(mi, mi.target) <= 1) c.real = mi.owner !== 'phantom' && mi.payload !== 'DECOY';
      }
      v.missiles.push(c);
    });
    // Charges
    v.charges = [];
    state.charges.forEach(function (ch) {
      if (ch.owner === p) { v.charges.push(JSON.parse(JSON.stringify(ch))); return; }
      if (detects(state, p, ch, true)) v.charges.push({ id: ch.id, owner: ch.owner, x: ch.x, y: ch.y, timer: null, payload: null, detected: true });
    });
    // Players
    // Public arsenal = stockpile + committed-but-unrevealed payloads (in flight, loaded shells,
    // buried charges). A launch therefore never changes the public count: payloads leave
    // the count only when revealed (impact / interception / fizzle). Spine §4.1 inference game.
    var ea = v.players[e].arsenal;
    if (ea) {
      state.missiles.forEach(function (mi) { if (mi.owner === e && mi.payload && ea[mi.payload] != null && mi.kind !== 'kraken') ea[mi.payload]++; });
      state.units.forEach(function (u) { if (u.owner === e && u.shell && ea[u.shell] != null) ea[u.shell]++; });
      state.charges.forEach(function (ch) { if (ch.owner === e && ch.payload && ea[ch.payload] != null) ea[ch.payload]++; });
    }
    if (mods(state, e).madman) v.players[e].arsenal = null;
    v.players[e].evacuate = null;
    // Log
    v.log = v.log.filter(function (l) { return l.vis === undefined || l.vis === p; });
    return v;
  }

  function filterEvents(events, state, player) {
    var p = player, hiddenMissiles = {}, out = [];
    events.forEach(function (ev) {
      if ((ev.t === 'launch') && ev.owner !== p && (ev.kind === 'kraken' || ev.kind === 'fobs')) hiddenMissiles[ev.missile] = true;
    });
    events.forEach(function (ev) {
      if (ev.vis !== undefined && ev.vis !== p) return;
      if (ev.owner === 'phantom' || ev.fakeFor != null) {
        if (ev.fakeFor !== p) return;
        var c = JSON.parse(JSON.stringify(ev));
        if (ev.t !== 'fizzle') { c.owner = enemyOf(p); delete c.fakeFor; }
        out.push(c); return;
      }
      if ((ev.t === 'launch' || ev.t === 'fly') && hiddenMissiles[ev.missile]) return;
      if (ev.t === 'fly' && ev.owner !== p && (ev.kind === 'kraken' || ev.kind === 'fobs')) return;
      if (ev.t === 'destroyed' && ev.what === 'unit' && ev.owner !== p && SUBS[ev.type]) { /* a sunk sub is public knowledge */ }
      out.push(ev);
    });
    return out;
  }

  ESC.engine = {
    newGame: newGame, view: view, unitActions: unitActions, buildOptions: buildOptions, validateOrders: validateOrders,
    resolveTurn: resolveTurn, filterEvents: filterEvents, score: score,
    cellIndex: cellIndex, inBounds: inBounds, dist: dist, lanes: lanes, laneCells: laneCells,
    // additions
    researchOptions: researchOptions, mods: mods, radarCoverage: radarCoverage,
    _internal: { sanitizeOrders: sanitizeOrders, detects: detects, perceived: perceived, rand: rand, zoneFor: zoneFor }
  };

  if (typeof module !== 'undefined') module.exports = ESC;
})();
