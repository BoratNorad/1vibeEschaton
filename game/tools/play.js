#!/usr/bin/env node
/* Eschaton terminal harness: play the real engine against the built-in AI, one turn per command.
 *
 *   node play.js new  <save> [--side 0|1] [--doctrine hawk|dove|gambler] [--difficulty 0-2] [--seed N]
 *   node play.js show <save>                 board + status + your pieces (with action summary)
 *   node play.js actions <save> <unitId> [type]   legal actions for one unit (optionally one type)
 *   node play.js builds <save>               build/assembly options and costs
 *   node play.js research <save>             available research nodes
 *   node play.js threats <save>              enemy missiles in flight as you see them
 *   node play.js hint <save> [doctrine]      what the built-in AI would order for you (baseline)
 *   node play.js turn <save> <orders.json | '{...json...}'>   validate, AI moves, resolve, report
 *   node play.js log <save> [n]              last n visible log lines
 *
 * Saves are JSON files (path as given, ".json" appended if missing). The AI only ever sees its own
 * view (no cheating); you only see yours. Orders format: game/CONTRACT.md ("Orders").
 * Invalid orders are rejected with the engine's error list; pass --drop to discard invalid items.
 */
const fs = require('fs');
const path = require('path');
const G = path.join(__dirname, '..');
const ESC = require(path.join(G, 'data.js'));
require(path.join(G, 'engine.js'));
require(path.join(G, 'ai.js'));
const E = ESC.engine, A = ESC.ai, D = ESC.data;

const args = process.argv.slice(2);
const cmd = args[0];
const flag = (k, def) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : def; };
const has = (k) => args.includes('--' + k);
const savePath = (n) => (n.endsWith('.json') ? n : n + '.json');
const load = (n) => JSON.parse(fs.readFileSync(savePath(n), 'utf8'));
const store = (n, g) => fs.writeFileSync(savePath(n), JSON.stringify(g));

const PN = ['Blue', 'Red'];
const UG = { division: 'D', recon: 'R', crockett: 'K', cannon: 'A', tel: 'T', sapper: 'S', reaper: 'N', genie: 'G', spire: 'I', hydra: 'H', leviathan: 'L', raven: 'B', kraken: 'Z' };
const SG = { capital: '@', city: 'C', industry: 'F', lab: 'Y', reactor: 'X', airbase: 'P', abm: 'M', sam: 'Q', radar: 'W' };
const xy = (o) => '(' + (Array.isArray(o) ? o[0] + ',' + o[1] : o.x + ',' + o.y) + ')';

function legend() {
  return 'Legend: each cell = [structure][unit][overlay]. YOURS = UPPERCASE, enemy = lowercase.\n' +
    '  Structures: @ capital, C city, F industry, Y lab, X reactor, P airbase, M ABM, Q SAM, W radar\n' +
    '  Units: D division, R recon, K crockett, A cannon, T TEL, S sapper, N reaper, G genie, I spire, H hydra, L leviathan, B raven, Z kraken\n' +
    '  Overlay: 1-3 fallout level, o crater, * missile in flight (yours *, enemy !), ~ sea. Coordinates are (x,y); x = column 0-12, y = row 0-14.';
}

function board(v, me) {
  const W = v.W, H = v.H;
  const grid = [];
  for (let y = 0; y < H; y++) { grid.push([]); for (let x = 0; x < W; x++) grid[y].push({ s: ' ', u: ' ', o: v.cells[y * W + x].terrain === 'sea' ? '~' : '.' }); }
  v.cells.forEach((c, i) => { const x = i % W, y = Math.floor(i / W); if (c.fallout > 0) grid[y][x].o = String(c.fallout); else if (c.crater > 0) grid[y][x].o = 'o'; });
  v.structures.forEach((s) => { const g = SG[s.type] || '?'; grid[s.y][s.x].s = s.owner === me ? g : g.toLowerCase(); if (s.type === '@') grid[s.y][s.x].s = s.owner === me ? '@' : '&'; });
  v.structures.forEach((s) => { if (s.type === 'capital' && s.owner !== me) grid[s.y][s.x].s = '&'; });
  v.units.forEach((u) => { const g = UG[u.type] || '?'; grid[u.y][u.x].u = u.owner === me ? g : g.toLowerCase(); });
  v.missiles.forEach((m) => { if (m.x != null) grid[m.y][m.x].o = m.owner === me ? '*' : '!'; });
  let out = '     ' + Array.from({ length: W }, (_, x) => String(x).padStart(2, ' ') + ' ').join('') + '\n';
  for (let y = 0; y < H; y++) {
    out += String(y).padStart(3, ' ') + '  ' + grid[y].map((c) => c.s + c.u + c.o).join('') + (y === 7 ? '   <- front (neutral row)' : y === 0 ? '   (Red home rows 0-6)' : y === 14 ? '   (Blue home rows 8-14)' : '') + '\n';
  }
  return out + '  (enemy capital shown as &)';
}

function status(v, me) {
  const P = v.players, e = 1 - me, ars = (a) => a ? Object.entries(a).map(([k, n]) => k + ':' + n).join(' ') : 'HIDDEN';
  let s = `TURN ${v.turn}/${D.MAX_TURNS}   DOOM ${v.doom}/100 (Brink 50: phantoms; Midnight 75: Resolve drain; 100 = ESCHATON, both lose)\n`;
  s += `Wind now ${JSON.stringify(v.wind.dir)} next ${JSON.stringify(v.wind.next)} (fallout drifts this way)   Taboo: ${v.firstUse ? 'broken by ' + PN[v.firstUse.player] + ' on turn ' + v.firstUse.turn : 'intact'}\n`;
  s += `YOU (${PN[me]}): Resolve ${P[me].resolve}  Infamy ${P[me].infamy}  IP ${P[me].ip}  RP ${P[me].rp}  Fissile ${P[me].fissile}  Arsenal ${ars(P[me].arsenal)}` +
    `  Research: done [${P[me].research.done.join(',')}] current ${P[me].research.current || '-'}${P[me].headless ? '  HEADLESS ' + P[me].headless : ''}\n`;
  s += `ENEMY (${PN[e]}): Resolve ${P[e].resolve}  Infamy ${P[e].infamy}  public arsenal (incl. in-flight) ${ars(P[e].arsenal)}  Research done [${P[e].research.done.join(',')}] current ${P[e].research.current || '-'}${P[e].headless ? '  HEADLESS' : ''}\n`;
  s += `Score now: you ${E.score(v, me)} vs enemy ${E.score(v, e)} (armistice at turn ${D.MAX_TURNS})`;
  return s;
}

function summarizeActions(v, me, u) {
  let acts = [];
  try { acts = E.unitActions(v, me, u.id) || []; } catch (e) { return 'ERR ' + e.message; }
  const by = {};
  acts.forEach((a) => { (by[a.type] = by[a.type] || []).push(a); });
  return Object.entries(by).map(([t, l]) => {
    if (t === 'attack') return 'attack[' + l.map((a) => xy(a.to)).join(' ') + ']';
    if (t === 'move' || t === 'moveSea') return t + '(' + l.length + ')';
    if (t === 'loadShell' || t === 'plant') return t + '[' + l.map((a) => a.payload || a.timer).join(',') + ']';
    return t + '(' + l.length + ' options)';
  }).join(' ') || '(no actions)';
}

function pieces(v, me) {
  let s = 'YOUR UNITS (id type pos | legal actions; details: `actions <save> <id>`):\n';
  v.units.filter((u) => u.owner === me).forEach((u) => {
    const extra = [u.shell ? 'shell=' + u.shell : '', u.reload ? 'reload ' + u.reload : '', u.standing ? 'STANDING ' + u.standing.trigger + '->' + xy(u.standing.target) + ' ' + u.standing.payload : '', u.hidden ? 'hidden' : '', u.disabled ? 'DISABLED' : '', u.spent ? 'spent' : ''].filter(Boolean).join(' ');
    s += `  ${u.id.padEnd(5)} ${u.type.padEnd(9)} ${xy(u).padEnd(7)} ${extra ? '[' + extra + '] ' : ''}| ${summarizeActions(v, me, u)}\n`;
  });
  s += 'YOUR STRUCTURES: ' + v.structures.filter((x) => x.owner === me).map((x) => `${x.id}:${x.type}${xy(x)}hp${x.hp}${x.charges != null ? ' ch' + x.charges : ''}${x.disabled ? ' DISABLED' : ''}`).join('  ') + '\n';
  s += 'ENEMY UNITS SEEN: ' + (v.units.filter((u) => u.owner !== me).map((u) => `${u.id}:${u.type}${xy(u)}${u.detected ? '(detected)' : ''}${u.shell ? ' shell!' : ''}`).join('  ') || 'none') + '\n';
  s += 'ENEMY STRUCTURES: ' + v.structures.filter((x) => x.owner !== me).map((x) => `${x.id}:${x.type}${xy(x)}hp${x.hp}`).join('  ') + '\n';
  if (v.charges.length) s += 'CHARGES: ' + v.charges.map((c) => `${c.owner === me ? 'yours' : 'enemy'} ${xy(c)} timer ${c.timer == null ? '?' : c.timer}`).join('  ') + '\n';
  return s;
}

function threats(v, me) {
  if (!v.missiles.length) return 'MISSILES IN FLIGHT: none';
  return 'MISSILES IN FLIGHT:\n' + v.missiles.map((m) => {
    if (m.owner === me) return `  yours ${m.id} ${m.kind} at ${xy(m)} -> target ${xy(m.target)} payload ${m.payload} ${m.burst} speed ${m.speed}`;
    return `  ENEMY ${m.id} ${m.kind} at ${xy(m)} lane dir ${JSON.stringify(m.dir)} speed ${m.speed} target ? payload ?` +
      (m.zone ? ` | RADAR predicted impact zone ${m.zone.map(xy).join(' ')}` : ' | (outside your radar: zone unknown)') + (m.real != null ? ` | DISCRIMINATED: ${m.real ? 'REAL' : 'DECOY'}` : '');
  }).join('\n');
}

function show(g) {
  const v = E.view(g.state, g.human);
  return [board(v, g.human), legend(), status(v, g.human), threats(v, g.human), pieces(v, g.human)].join('\n\n');
}

function evText(ev, me) {
  const who = (o) => (o === me ? 'YOU' : o === 1 - me ? 'ENEMY' : String(o));
  switch (ev.t) {
    case 'launch': return `${who(ev.owner)} launched ${ev.kind} ${ev.missile || ''} from ${ev.from ? xy(ev.from) : '?'}`;
    case 'intercept': return `Interception of ${ev.missile}: ${ev.success ? 'HIT, it was ' + ev.payload : ev.penaids ? 'defeated by penaids' : 'missed'}`;
    case 'autoIntercept': return `Your ${ev.struct} auto-engaged fresh launch ${ev.missile}`;
    case 'low': return `LAUNCH ON WARNING (${ev.trigger || 'warning'}) fired by ${who(ev.owner)}`;
    case 'detonate': return `DETONATION ${ev.payload} ${ev.burst} at ${xy(ev.at)} by ${who(ev.owner)}`;
    case 'fizzle': return `Fizzle at ${xy(ev.at)} (${ev.reason})`;
    case 'conventional': return `Conventional artillery at ${xy(ev.at)}: ${ev.hit ? 'hit' : 'miss'}`;
    case 'combat': return `Combat ${xy(ev.from)} -> ${xy(ev.to)}: ${ev.result} (${ev.att} vs ${ev.def})`;
    case 'destroyed': return `${who(ev.owner)} ${ev.type} destroyed at ${xy(ev.at)}`;
    case 'capture': return `${who(ev.owner)} captured ${ev.type} at ${xy(ev.at)}`;
    case 'headless': return `${who(ev.player)} IS HEADLESS`;
    case 'taboo': return `THE NUCLEAR TABOO IS BROKEN by ${who(ev.player)}`;
    case 'contact': return `Contact! hidden unit revealed at ${xy(ev.at)}`;
    case 'end': return `GAME OVER: winner ${ev.winner === me ? 'YOU' : ev.winner === 1 - me ? 'ENEMY' : ev.winner} (${ev.reason})`;
    case 'fly': case 'doom': case 'bounce': case 'phantom': case 'research': return null; // phantom must look like a real launch
    default: return ev.t + ' ' + JSON.stringify(ev).slice(0, 120);
  }
}

function parseOrders(src) {
  const txt = fs.existsSync(src) ? fs.readFileSync(src, 'utf8') : src;
  const o = JSON.parse(txt);
  return Object.assign({ actions: [], missileCmds: [], intercepts: [], builds: [], research: null, special: [] }, o);
}

function main() {
  if (!cmd || cmd === 'help') { console.log(fs.readFileSync(__filename, 'utf8').split('*/')[0]); return; }
  const name = args[1];
  if (cmd === 'new') {
    const human = +flag('side', 0), seed = +flag('seed', Math.floor(Math.random() * 1e9));
    const state = E.newGame({ seed });
    A.reset();
    const cfg = { seed: seed + 17, difficulty: +flag('difficulty', 2) };
    if (flag('doctrine')) cfg.doctrine = flag('doctrine');
    A.configure(1 - human, cfg);
    const g = { state, human, ai: 1 - human, aiState: A.exportState(), history: [] };
    store(name, g);
    console.log(`New game "${name}" seed ${seed}. You are ${PN[human]}. AI doctrine: ${cfg.doctrine || 'random (hidden)'}.\n`);
    console.log(show(g));
    return;
  }
  const g = load(name);
  A.importState(g.aiState);
  const v = E.view(g.state, g.human);
  if (cmd === 'show') return console.log(show(g));
  if (cmd === 'threats') return console.log(threats(v, g.human));
  if (cmd === 'log') return console.log(v.log.slice(-(+args[2] || 30)).map((l) => `[T${l.turn}] ${l.text}`).join('\n'));
  if (cmd === 'actions') {
    let acts = E.unitActions(v, g.human, args[2]) || [];
    if (args[3]) acts = acts.filter((a) => a.type === args[3]);
    const lim = +flag('limit', 400);
    console.log(acts.slice(0, lim).map((a) => JSON.stringify(Object.assign({ unit: args[2] }, a))).join('\n') + (acts.length > lim ? `\n... ${acts.length - lim} more (use --limit)` : ''));
    return;
  }
  if (cmd === 'builds') {
    const b = E.buildOptions(v, g.human) || [];
    const by = {};
    b.forEach((o) => { const k = o.kind + ':' + o.type; (by[k] = by[k] || { cost: o.cost, at: [] }); if (o.at) by[k].at.push(xy(o.at)); });
    console.log(Object.entries(by).map(([k, o]) => `${k.padEnd(18)} cost ${o.cost.ip}IP${o.cost.fissile ? ' +' + o.cost.fissile + 'F' : ''}${o.at.length ? '  at ' + o.at.join(' ') : ''}`).join('\n'));
    return;
  }
  if (cmd === 'research') {
    const ids = (E.researchOptions ? E.researchOptions(v, g.human) : []);
    const P = v.players[g.human].research;
    console.log(D.RESEARCH.filter((n) => ids.includes(n.id)).map((n) => `${n.id.padEnd(4)} ${n.branch.padEnd(20)} ${n.name.padEnd(28)} ${n.cost}RP (progress ${(P.prog && P.prog[n.id]) || 0})${n.excl ? ' EXCLUSIVE with ' + n.excl : ''}\n      ${n.text}`).join('\n'));
    return;
  }
  if (cmd === 'hint') {
    const save = A.exportState();
    A.configure(g.human, { doctrine: args[2] || 'dove', difficulty: 2, seed: 99 });
    const o = A.planOrders(v, g.human, D, E);
    A.importState(save);
    console.log(JSON.stringify(o, null, 1));
    return;
  }
  if (cmd === 'turn') {
    if (g.state.over) return console.log('Game is over: ' + g.state.endReason + ' winner ' + g.state.winner);
    let mine = parseOrders(args[2]);
    let val = E.validateOrders(v, g.human, mine);
    if (!val.ok) {
      if (!has('drop')) { console.log('ORDERS REJECTED (fix or pass --drop):\n  ' + val.errors.join('\n  ')); process.exitCode = 1; return; }
      const san = E._internal && E._internal.sanitizeOrders ? E._internal.sanitizeOrders(g.state, g.human, mine) : null;
      if (san) { console.log('Dropped invalid items:\n  ' + san.errors.join('\n  ')); mine = san.orders; }
    }
    const aiOrders = A.planOrders(E.view(g.state, g.ai), g.ai, D, E);
    const turn = g.state.turn;
    const { events } = E.resolveTurn(g.state, { [g.human]: mine, [g.ai]: aiOrders });
    g.aiState = A.exportState();
    const vis = E.filterEvents(events, g.state, g.human);
    const lines = vis.map((e) => evText(e, g.human)).filter(Boolean);
    g.history.push({ turn, orders: mine, events: lines });
    store(name, g);
    console.log(`=== TURN ${turn} RESOLVED ===`);
    console.log(lines.join('\n') || '(quiet turn)');
    const nv = E.view(g.state, g.human);
    console.log('\nLog:\n' + nv.log.filter((l) => l.turn === turn).map((l) => '  ' + l.text).join('\n'));
    if (g.state.over) { console.log(`\n##### GAME OVER: ${g.state.endReason}. Winner: ${g.state.winner === g.human ? 'YOU' : g.state.winner === g.ai ? 'AI (' + (A.doctrineOf(g.ai) || '?') + ')' : g.state.winner} #####`); return; }
    console.log('\n' + show(g));
    return;
  }
  console.log('Unknown command. Run with no args for help.');
}
main();
