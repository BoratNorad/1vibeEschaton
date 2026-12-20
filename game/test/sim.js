/* Headless Eschaton test: targeted unit tests + 200 random-order games.
 * Run: node game/test/sim.js [games]   */
'use strict';
const ESC = require('../data.js');
require('../engine.js');
const E = ESC.engine, D = ESC.data;

// ------------------------------------------------------------ utilities
function mulberry(seed) {
  let s = seed >>> 0;
  return function () {
    let t = (s = (s + 0x6D2B79F5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let failures = 0;
function assert(cond, msg) {
  if (!cond) { failures++; console.error('ASSERT FAILED: ' + msg); if (failures > 20) { console.error('too many failures'); process.exit(1); } }
}
const NUKE_TYPES = { launch: 1, fire: 1, plant: 1, standing: 1, loadShell: 1 };

// ------------------------------------------------------------ random orders
function randomOrders(state, p, rnd, aggression) {
  const pick = arr => arr[Math.floor(rnd() * arr.length)];
  const v = E.view(state, p);
  const orders = { actions: [], missileCmds: [], intercepts: [], builds: [], research: null, special: [] };
  const ok = () => E.validateOrders(v, p, orders).ok;
  function tryAdd(list, item) { list.push(item); if (!ok()) { list.pop(); return false; } return true; }

  // research
  const ro = E.researchOptions(v, p);
  if (ro.length && (!v.players[p].research.current || rnd() < 0.05)) orders.research = pick(ro);
  // builds (random affordable, up to 3 attempts)
  for (let i = 0; i < 3; i++) {
    const opts = E.buildOptions(v, p);
    if (!opts.length || rnd() < 0.3) break;
    const b = pick(opts);
    const item = { kind: b.kind, type: b.type };
    if (b.at) item.at = b.at;
    tryAdd(orders.builds, item);
  }
  // unit actions: choose an action type uniformly, then a concrete action
  v.units.filter(u => u.owner === p).forEach(u => {
    if (rnd() < 0.15) return;
    const acts = E.unitActions(v, p, u.id);
    if (!acts.length) return;
    const byType = {};
    acts.forEach(a => { if (a.type === 'scoot') return; (byType[a.type] = byType[a.type] || []).push(a); });
    let types = Object.keys(byType);
    const tame = types.filter(t => !NUKE_TYPES[t] || (t === 'fire' && byType.fire.some(a => !a.nuclear)));
    if (rnd() > aggression && tame.length) types = tame;
    if (!types.length) return;
    const t = pick(types);
    let cand = byType[t];
    if (t === 'fire' && types === tame) cand = cand.filter(a => !a.nuclear);
    const a = Object.assign({ unit: u.id }, pick(cand));
    if (tryAdd(orders.actions, a) && u.type === 'tel' && a.type === 'launch' && rnd() < 0.7) {
      const sc = acts.filter(x => x.type === 'scoot');
      if (sc.length) { const s = Object.assign({ unit: u.id }, pick(sc)); delete s.requiresLaunch; tryAdd(orders.actions, s); }
    }
  });
  // intercepts
  v.structures.filter(s => s.owner === p && (s.type === 'abm' || s.type === 'sam')).forEach(s => {
    const enemy = v.missiles.filter(m => m.owner !== p);
    for (let i = 0; i < (s.charges || 0) && enemy.length; i++) if (rnd() < 0.7) tryAdd(orders.intercepts, { struct: s.id, missile: pick(enemy).id });
  });
  // missile commands
  v.missiles.filter(m => m.owner === p && m.kind === 'raven').forEach(m => {
    const r = rnd();
    if (r < 0.2) tryAdd(orders.missileCmds, { missile: m.id, type: 'recall' });
    else if (r < 0.35) tryAdd(orders.missileCmds, { missile: m.id, type: 'retarget', target: [Math.floor(rnd() * D.W), Math.floor(rnd() * D.H)] });
  });
  // specials
  if (rnd() < 0.2) tryAdd(orders.special, { type: 'raiseStakes' });
  const cities = v.structures.filter(s => s.owner === p && s.type === 'city');
  if (cities.length && rnd() < 0.2) tryAdd(orders.special, { type: 'evacuate', city: pick(cities).id });

  const val = E.validateOrders(v, p, orders);
  assert(val.ok, 'random orders validate on view: ' + val.errors.join('; '));
  return orders;
}

// ------------------------------------------------------------ invariants
function checkInvariants(state, tag) {
  assert(state.doom >= 0 && state.doom <= 100, tag + ' doom range ' + state.doom);
  state.units.forEach(u => {
    const c = state.cells[E.cellIndex(u.x, u.y)];
    if (c.terrain === 'sea') assert(u.type === 'leviathan' || u.type === 'kraken', tag + ' unit on sea: ' + u.type);
    assert(E.inBounds(u.x, u.y), tag + ' unit out of bounds');
  });
  const seen = {};
  state.units.forEach(u => { const k = u.x + ',' + u.y; assert(!seen[k], tag + ' two units on ' + k + ' ' + JSON.stringify(state.units.filter(o => o.x === u.x && o.y === u.y).map(o => [o.type, o.owner, o.builtTurn, o.hidden]))); seen[k] = 1; });
  state.players.forEach((pl, p) => {
    assert(pl.ip >= 0 && pl.fissile >= 0 && pl.rp >= 0, tag + ' negative resources p' + p + ' ' + JSON.stringify([pl.ip, pl.fissile, pl.rp]));
    Object.keys(pl.arsenal).forEach(k => assert(pl.arsenal[k] >= 0, tag + ' negative arsenal ' + k));
  });
}
function checkView(state, p, tag) {
  const v = E.view(state, p), e = 1 - p, det = E._internal.detects;
  assert(v.rng === null, tag + ' rng leaked');
  v.units.filter(u => u.owner === e).forEach(u => {
    const real = state.units.find(x => x.id === u.id);
    assert(real, tag + ' phantom unit in view');
    if (real.hidden) assert(u.detected && det(state, p, real, false), tag + ' hidden unit leaked ' + real.type);
    assert(u.standing === null, tag + ' enemy standing leaked');
    assert(u.patrol === null, tag + ' enemy patrol leaked');
    if (u.shell) assert(state.units.some(r => r.owner === p && r.type === 'recon' && E.dist(r, u) <= 2), tag + ' shell leaked');
  });
  state.units.filter(u => u.owner === e && u.hidden && !det(state, p, u, false)).forEach(u => {
    assert(!v.units.some(x => x.id === u.id), tag + ' undetected hidden unit present');
  });
  v.missiles.forEach(m => {
    assert(m.owner !== 'phantom', tag + ' phantom marker leaked');
    if (m.owner === p) return;
    assert(m.target === null && m.payload === null && m.burst === null && m.mirvSplit === null && m.fakeFor === null, tag + ' missile secret leaked');
    assert(m.kind !== 'kraken' && m.kind !== 'fobs', tag + ' invisible missile leaked');
    assert(m.zoneOff === undefined && m.dial === undefined, tag + ' missile internals leaked');
  });
  state.missiles.filter(m => m.owner === 'phantom' && m.fakeFor !== p).forEach(m => assert(!v.missiles.some(x => x.id === m.id), tag + ' foreign phantom leaked'));
  v.charges.filter(c => c.owner === e).forEach(c => assert(c.timer === null && c.payload === null && c.detected, tag + ' charge leaked'));
  v.log.forEach(l => assert(l.vis === undefined || l.vis === p, tag + ' private log leaked'));
  if (state.players[e].research.done.includes('K4')) assert(v.players[e].arsenal === null, tag + ' madman arsenal leaked');
  // filtered events must not include enemy invisible launches
}

// ------------------------------------------------------------ targeted tests
function mk(state, f) {
  const m = Object.assign({ id: 'mt' + (state.nextId++), owner: 0, kind: 'spire', x: 0, y: 0, from: [f.x, f.y], dir: null, path: null, target: null,
    payload: 'W2', burst: 'ground', speed: 5, launchedTurn: state.turn - 1, mirvSplit: null, fakeFor: null, stepsLeft: 0, zoneOff: 0, penaids: 0,
    cruise: false, dial: null, pi: 0 }, f);
  state.missiles.push(m); return m;
}
const empty = () => ({ actions: [], missileCmds: [], intercepts: [], builds: [], research: null, special: [] });
const S = (st, type, owner) => st.structures.find(s => s.type === type && s.owner === owner);
const U = (st, type, owner) => st.units.find(u => u.type === type && u.owner === owner);
const cellAt = (st, x, y) => st.cells[E.cellIndex(x, y)];

function testInterceptReveal() {
  let hits = 0, misses = 0;
  for (let seed = 1; seed < 40; seed++) {
    const st = E.newGame({ seed });
    const m = mk(st, { owner: 0, x: 6, y: 7, dir: [0, -1], target: [6, 1], payload: 'W2' });
    const abm = S(st, 'abm', 1);
    const o = { 0: empty(), 1: empty() }; o[1].intercepts = [{ struct: abm.id, missile: m.id }];
    assert(E.validateOrders(E.view(st, 1), 1, o[1]).ok, 'intercept order valid on view');
    const { events } = E.resolveTurn(st, o);
    const ev = events.find(e => e.t === 'intercept' && e.missile === m.id);
    assert(ev, 'intercept engaged');
    if (ev.success) { hits++; assert(ev.payload === 'W2', 'payload revealed on interception'); assert(!events.some(e => e.t === 'detonate'), 'intercepted missile does not detonate'); assert(st.log.some(l => /intercepted: it was W2/.test(l.text) && l.vis === undefined), 'reveal logged publicly'); }
    else { misses++; assert(ev.payload === null, 'miss does not reveal'); }
  }
  assert(hits > 0 && misses > 0, 'intercept rolls both ways');
  console.log('  ok interception reveals payload (' + hits + ' hits / ' + misses + ' misses)');
}
function testLowDecoy() {
  const st = E.newGame({ seed: 7 });
  const spire = U(st, 'spire', 0);
  const o0 = empty(); o0.actions = [{ unit: spire.id, type: 'standing', target: [10, 0], payload: 'W2', burst: 'ground', trigger: 'warning' }];
  assert(E.validateOrders(st, 0, o0).ok, 'standing order valid');
  mk(st, { owner: 1, x: 6, y: 5, dir: [0, 1], target: [6, 10], payload: 'DECOY', burst: 'air' });
  const inf0 = st.players[0].infamy, w2 = st.players[0].arsenal.W2;
  const { events } = E.resolveTurn(st, { 0: o0, 1: empty() });
  assert(events.some(e => e.t === 'low' && e.owner === 0), 'LoW fired');
  assert(events.some(e => e.t === 'launch' && e.owner === 0 && e.kind === 'spire'), 'LoW launched a spire missile');
  assert(st.players[0].infamy === inf0 + 2, 'false launch infamy +2 (got ' + (st.players[0].infamy - inf0) + ')');
  assert(st.players[0].arsenal.W2 === w2 - 1, 'LoW consumed W2');
  assert(U(st, 'spire', 0).standing === null, 'standing order cleared');
  assert(events.some(e => e.t === 'fizzle' && e.reason === 'decoy'), 'decoy fizzled');
  console.log('  ok LoW triggered by decoy fires');
}
function testMirv() {
  const st = E.newGame({ seed: 3 });
  const split = [[5, 1], [7, 1], [6, 3]];
  mk(st, { owner: 0, kind: 'mirv', x: 6, y: 5, dir: [0, -1], target: [6, 2], payload: 'MIRV', speed: 4, mirvSplit: split });
  const { events } = E.resolveTurn(st, { 0: empty(), 1: empty() });
  const dets = events.filter(e => e.t === 'detonate' && e.payload === 'MIRV');
  assert(dets.length === 3, 'MIRV gives 3 detonations');
  split.forEach(c => assert(dets.some(d => d.at[0] === c[0] && d.at[1] === c[1] && d.yield === 1), 'detonation at split cell ' + c));
  // retarget split in flight via missileCmd
  const st2 = E.newGame({ seed: 3 });
  const m2 = mk(st2, { owner: 0, kind: 'mirv', x: 6, y: 13, dir: [0, -1], target: [6, 2], payload: 'MIRV', speed: 4, mirvSplit: split });
  const o = empty(); o.missileCmds = [{ missile: m2.id, type: 'split', cells: [[4, 2], [8, 2], [6, 4]] }];
  assert(E.validateOrders(st2, 0, o).ok, 'split cmd valid');
  E.resolveTurn(st2, { 0: o, 1: empty() });
  assert(st2.missiles.find(m => m.id === m2.id).mirvSplit[0][0] === 4, 'split updated');
  console.log('  ok MIRV split');
}
function testFallout() {
  const st = E.newGame({ seed: 5 });
  st.wind.dir = [1, 0];
  mk(st, { owner: 0, x: 3, y: 7, dir: [0, -1], target: [3, 5], payload: 'W2', burst: 'ground' });
  E.resolveTurn(st, { 0: empty(), 1: empty() });
  // placed: (3,5)=2, (4,5)=1, (5,5)=1; drifted east by 1 (turn 1, no decay)
  assert(cellAt(st, 3, 5).fallout === 0, 'center drifted away');
  assert(cellAt(st, 4, 5).fallout === 2, 'center level drifted east');
  assert(cellAt(st, 6, 5).fallout === 1, 'tail drifted east');
  assert(cellAt(st, 3, 5).crater > 0, 'crater left');
  // decay on even turn: drift again
  st.wind.dir = [1, 0];
  E.resolveTurn(st, { 0: empty(), 1: empty() });
  assert(cellAt(st, 5, 5).fallout === 1, 'drift + decay on turn 2');
  console.log('  ok fallout drift');
}
function testRavenRecall() {
  const st = E.newGame({ seed: 9 });
  st.units.push({ id: 'uR', type: 'raven', owner: 0, x: 9, y: 13, hp: 1, hidden: false, shell: null, spent: false, reload: 0, standing: null, patrol: null, disabled: 0, builtTurn: 0 });
  st.doom = 40;
  const o = empty(); o.actions = [{ unit: 'uR', type: 'launch', target: [6, 1], payload: 'W1', burst: 'ground' }];
  assert(E.validateOrders(st, 0, o).ok, 'raven launch valid: ' + E.validateOrders(st, 0, o).errors);
  E.resolveTurn(st, { 0: o, 1: empty() });
  assert(st.doom === 46, 'raven launch +6 doom');
  const m = st.missiles.find(x => x.kind === 'raven');
  assert(m && st.players[0].arsenal.W1 === 1, 'raven in flight, W1 consumed');
  const o2 = empty(); o2.missileCmds = [{ missile: m.id, type: 'recall' }];
  const { events } = E.resolveTurn(st, { 0: o2, 1: empty() });
  assert(events.some(e => e.t === 'recall'), 'recall event');
  assert(st.players[0].arsenal.W1 === 2, 'payload returned');
  assert(st.doom === 40, 'refund 3 + cooling 3 (got ' + st.doom + ')');
  assert(U(st, 'raven', 0), 'bomber returned');
  console.log('  ok raven recall refund');
}
function testShellHidden() {
  const st = E.newGame({ seed: 11 });
  const can = U(st, 'cannon', 0);
  const o = empty(); o.actions = [{ unit: can.id, type: 'loadShell', payload: 'W1' }];
  E.resolveTurn(st, { 0: o, 1: empty() });
  const own = E.view(st, 0).units.find(u => u.id === can.id), foe = E.view(st, 1).units.find(u => u.id === can.id);
  assert(own.shell === 'W1', 'owner sees shell');
  assert(foe && foe.shell === null, 'enemy does not see shell');
  assert(!E.view(st, 1).log.some(l => /shell/.test(l.text)), 'shell load not in enemy log');
  const rec = U(st, 'recon', 1); rec.x = can.x + 1; rec.y = can.y - 1;
  assert(E.view(st, 1).units.find(u => u.id === can.id).shell === 'W1', 'recon within 2 reveals shell');
  // fire it: instant detonation
  rec.x = 6; rec.y = 6;
  const o2 = empty(); o2.actions = [{ unit: can.id, type: 'fire', target: [can.x, can.y - 3], nuclear: true }];
  assert(E.validateOrders(st, 0, o2).ok, 'nuclear fire valid');
  const { events } = E.resolveTurn(st, { 0: o2, 1: empty() });
  assert(events.some(e => e.t === 'detonate' && e.payload === 'W1'), 'shell detonated');
  console.log('  ok cannon shell hidden in view');
}
function testHiddenLaunches() {
  const st = E.newGame({ seed: 13 });
  st.players[0].research.done.push('D1', 'D4');
  const sp = U(st, 'spire', 0);
  const o = empty(); o.actions = [{ unit: sp.id, type: 'launch', target: [10, 4], payload: 'W1', burst: 'air', mode: 'fobs' }];
  assert(E.validateOrders(st, 0, o).ok, 'fobs valid');
  // Red has warning order; FOBS must not trip it
  const rs = U(st, 'spire', 1);
  const o1 = empty(); o1.actions = [{ unit: rs.id, type: 'standing', target: [10, 14], payload: 'W1', burst: 'ground', trigger: 'warning' }];
  const { events } = E.resolveTurn(st, { 0: o, 1: o1 });
  const f1 = E.filterEvents(events, st, 1);
  assert(!f1.some(e => e.t === 'launch' && e.kind === 'fobs'), 'fobs launch hidden from enemy');
  assert(f1.some(e => e.t === 'detonate'), 'fobs detonation visible');
  assert(!events.some(e => e.t === 'low'), 'fobs does not trip LoW');
  console.log('  ok FOBS invisible');
}

function testDeadHandAndReaper() {
  const st = E.newGame({ seed: 21 });
  st.players[1].research.done.push('K1', 'K3');
  S(st, 'capital', 1).hp = 1;
  mk(st, { owner: 0, x: 6, y: 4, dir: [0, -1], target: [6, 1], payload: 'W2', burst: 'ground' });
  const { events } = E.resolveTurn(st, { 0: empty(), 1: empty() });
  assert(events.some(e => e.t === 'headless' && e.player === 1), 'red headless');
  assert(events.some(e => e.t === 'low' && e.trigger === 'deadhand' && e.owner === 1), 'dead hand fired');
  assert(st.players[1].headless > 0 && st.players[1].resolve >= 1, 'headless floor');
  const sp = U(st, 'spire', 1);
  assert(E.unitActions(st, 1, sp.id).every(a => a.type !== 'launch'), 'headless cannot launch');
  for (let i = 0; i < 3; i++) E.resolveTurn(st, { 0: empty(), 1: empty() });
  assert(st.players[1].headless === 0 && S(st, 'capital', 1), 'government reconstituted');
  // Reaper
  const st2 = E.newGame({ seed: 22 });
  st2.players[0].research.done.push('W3');
  st2.units.push({ id: 'uP', type: 'reaper', owner: 0, x: 6, y: 9, hp: 1, hidden: false, shell: null, spent: false, reload: 0, standing: null, patrol: null, disabled: 0, builtTurn: 0 });
  st2.units = st2.units.filter(u => !(u.x === 6 && u.y === 8));
  const o = empty(); o.actions = [{ unit: 'uP', type: 'fire', target: [6, 5], nuclear: true }];
  assert(E.validateOrders(st2, 0, o).ok, 'reaper valid ' + E.validateOrders(st2, 0, o).errors);
  const before = st2.units.filter(u => u.owner === 1 && E.dist(u, [6, 5]) <= 1).length, sBefore = st2.structures.length;
  E.resolveTurn(st2, { 0: o, 1: empty() });
  assert(before > 0 && st2.units.filter(u => u.owner === 1 && E.dist(u, [6, 5]) <= 1).length === 0, 'reaper kills units');
  assert(st2.structures.length === sBefore && st2.players[0].infamy === 5, 'reaper spares structures, +1 infamy (+4 taboo)');
  console.log('  ok dead hand / headless / reconstitution / reaper');
}

// ------------------------------------------------------------ random games
function runGames(n, boost, label) {
  const outcomes = { decapitation: 0, collapse: 0, armistice: 0, eschaton: 0, draw: 0 };
  const wins = { 0: 0, 1: 0 };
  const coverage = {}, researched = {};
  let totalTurns = 0, launches = 0, phantoms = 0, lows = 0, maxDoomAvg = 0;
  for (let g = 0; g < n; g++) {
    const rnd = mulberry(1000 + g);
    const aggression = [0.03, 0.08, 0.2, 0.5][g % 4];
    const st = E.newGame({ seed: (boost ? 70000 : 5000) + g });
    let maxDoom = 0;
    try {
      while (!st.over) {
        const tag = 'g' + g + ' t' + st.turn;
        if (boost) st.players.forEach(pl => { pl.ip += 12; pl.rp += 25; pl.fissile += 3; });
        const orders = { 0: randomOrders(st, 0, rnd, aggression), 1: randomOrders(st, 1, rnd, aggression) };
        const turnBefore = st.turn;
        const res = E.resolveTurn(st, orders);
        res.events.forEach(e => { const key = e.t + (e.kind ? ':' + e.kind : '') + (e.burst ? ':' + e.burst : '') + (e.trigger ? ':' + e.trigger : '') + (e.reason ? ':' + e.reason : '') + (e.genie ? ':genie' : '') + (e.penaids ? ':penaids' : ''); coverage[key] = (coverage[key] || 0) + 1; if (e.t === 'launch' && e.owner !== 'phantom') launches++; if (e.t === 'phantom') phantoms++; if (e.t === 'low') lows++; });
        [0, 1].forEach(p => {
          const f = E.filterEvents(res.events, st, p);
          f.forEach(e => {
            assert(e.owner !== 'phantom', tag + ' phantom event leaked');
            if (e.t === 'launch' && e.owner !== p) assert(e.kind !== 'kraken' && e.kind !== 'fobs', tag + ' hidden launch leaked');
            assert(e.vis === undefined || e.vis === p, tag + ' private event leaked');
          });
        });
        maxDoom = Math.max(maxDoom, st.doom);
        checkInvariants(st, tag);
        checkView(st, 0, tag); checkView(st, 1, tag);
        assert(st.turn <= D.MAX_TURNS, tag + ' exceeded max turns');
        if (!st.over) assert(st.turn === turnBefore + 1, tag + ' turn advanced');
        if (turnBefore > D.MAX_TURNS) break;
      }
    } catch (err) {
      failures++; console.error('CRASH in game ' + g + ' turn ' + st.turn + ': ' + err.stack); if (failures > 5) process.exit(1);
    }
    assert(st.over, 'game ' + g + ' ended');
    const reason = st.endReason === 'draw' ? 'draw' : st.endReason;
    outcomes[reason] = (outcomes[reason] || 0) + 1;
    if (st.winner === 0 || st.winner === 1) wins[st.winner]++;
    totalTurns += st.turn; maxDoomAvg += maxDoom;
    st.players.forEach(pl => pl.research.done.forEach(id => { researched[id] = 1; }));
  }
  console.log('\n' + (label || 'Random games') + ': ' + n);
  console.log('  outcomes:', JSON.stringify(outcomes));
  console.log('  wins: Blue ' + wins[0] + ', Red ' + wins[1]);
  console.log('  avg length: ' + (totalTurns / n).toFixed(2) + ' turns; avg peak doom ' + (maxDoomAvg / n).toFixed(1));
  if (boost) { console.log('  research nodes completed at least once: ' + Object.keys(researched).length + '/' + D.RESEARCH.length); console.log('  event coverage: ' + Object.keys(coverage).sort().map(k => k + '=' + coverage[k]).join(' ')); }
  console.log('  launches/game ' + (launches / n).toFixed(1) + ', LoW firings/game ' + (lows / n).toFixed(2) + ', phantoms/game ' + (phantoms / n).toFixed(2));
}

function perAggression(n) {
  const levels = [0.03, 0.08, 0.2, 0.5];
  levels.forEach(ag => {
    const out = {}; let turns = 0;
    for (let g = 0; g < n; g++) {
      const rnd = mulberry(77 + g * 13), st = E.newGame({ seed: 900 + g });
      while (!st.over) E.resolveTurn(st, { 0: randomOrders(st, 0, rnd, ag), 1: randomOrders(st, 1, rnd, ag) });
      out[st.endReason] = (out[st.endReason] || 0) + 1; turns += st.turn;
    }
    console.log('  aggression ' + ag + ': ' + JSON.stringify(out) + ' avg ' + (turns / n).toFixed(1) + ' turns');
  });
}

console.log('Unit tests:');
[testInterceptReveal, testLowDecoy, testMirv, testFallout, testRavenRecall, testShellHidden, testHiddenLaunches, testDeadHandAndReaper].forEach(t => {
  try { t(); } catch (e) { failures++; console.error('CRASH in ' + t.name + ': ' + e.stack); }
});
const N = parseInt(process.argv[2] || '200', 10);
const t0 = Date.now();
runGames(N);
runGames(100, true, 'Stress games (boosted economy: +12 IP, +25 RP, +3 Fissile per turn)');
console.log('  (' + ((Date.now() - t0) / 1000).toFixed(1) + 's)');
if (process.argv.includes('--ag')) perAggression(25);
if (failures) { console.error('\nFAILED: ' + failures + ' assertion(s)'); process.exit(1); }
console.log('\nALL TESTS PASSED');
