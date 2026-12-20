// AI vs AI headless harness: node game/test/ai_vs_ai.js [games=50] [baseSeed=1]
const path = require('path');
const ESC = require(path.join(__dirname, '..', 'data.js'));
require(path.join(__dirname, '..', 'engine.js'));
require(path.join(__dirname, '..', 'ai.js'));

const N = +process.argv[2] || 50;
const BASE = +process.argv[3] || 1;
const VERBOSE = process.argv.includes('-v');
const DOCS = ['hawk', 'dove', 'gambler'];
const pairs = [];
for (const a of DOCS) for (const b of DOCS) pairs.push([a, b]);

const out = { reasons: {}, turns: 0, doom: 0, crashes: 0, invalid: 0, hiddenBlocked: 0, aiTime: 0, aiCalls: 0, maxAi: 0,
  byDoc: {}, launches: {}, firstUseBy: {}, games: 0 };
DOCS.forEach(d => { out.byDoc[d] = { games: 0, wins: 0, losses: 0, eschaton: 0, draws: 0 }; out.launches[d] = 0; out.firstUseBy[d] = 0; });
const crashLog = [], invalidLog = [];

for (let g = 0; g < N; g++) {
  const [d0, d1] = pairs[g % pairs.length];
  const seed = BASE * 1000 + g;
  ESC.ai.reset();
  ESC.ai.configure(0, { doctrine: d0, difficulty: 2, seed: seed * 7 + 1 });
  ESC.ai.configure(1, { doctrine: d1, difficulty: 2, seed: seed * 7 + 2 });
  let state;
  try {
    state = ESC.engine.newGame({ seed });
    let guard = 0;
    while (!state.over && guard++ < 60) {
      const orders = {};
      for (const p of [0, 1]) {
        const view = ESC.engine.view(state, p);
        const t0 = process.hrtime.bigint();
        const o = ESC.ai.planOrders(view, p, ESC.data, ESC.engine);
        const ms = Number(process.hrtime.bigint() - t0) / 1e6;
        out.aiTime += ms; out.aiCalls++; out.maxAi = Math.max(out.maxAi, ms);
        const v = ESC.engine.validateOrders(state, p, o);
        if (!v.ok) {
          // Legal on the AI's view but blocked by a HIDDEN enemy unit (scooted TEL, sub): not AI-knowable.
          // Counted separately (engine/visibility issue: validate rejects instead of bouncing).
          const vv = ESC.engine.validateOrders(view, p, o);
          const hiddenOnly = vv.ok && v.errors.every(e => {
            const m = e.match(/action (\d+)/); if (!m) return false;
            const a = o.actions[+m[1]], c = a && (a.to || a.target);
            return c && state.units.some(u => u.owner !== p && u.hidden && u.x === c[0] && u.y === c[1]);
          });
          if (hiddenOnly) out.hiddenBlocked++;
          else { out.invalid++; if (invalidLog.length < 10) invalidLog.push({ g, p, turn: state.turn, errors: v.errors }); }
        }
        o.actions.forEach(a => { if (a.type === 'launch' || (a.type === 'fire' && a.nuclear)) out.launches[p ? d1 : d0]++; });
        orders[p] = o;
      }
      const res = ESC.engine.resolveTurn(state, orders);
      state = res.state || state;
      if (VERBOSE) console.log(`g${g} t${state.turn} doom=${state.doom} R=${state.players[0].resolve}/${state.players[1].resolve}`);
    }
  } catch (e) {
    out.crashes++;
    if (crashLog.length < 10) crashLog.push({ g, turn: state && state.turn, err: e.stack.split('\n').slice(0, 4).join('\n') });
    continue;
  }
  out.games++;
  const reasonRaw = (state.endReason || (state.over ? 'unknown' : 'unfinished')).toLowerCase();
  const reason = /decap|capital/.test(reasonRaw) ? 'decapitation' : /collapse|surrender|resolve/.test(reasonRaw) ? 'collapse'
    : /armistice|score|turn/.test(reasonRaw) ? 'armistice' : /eschaton|doom/.test(reasonRaw) ? 'eschaton' : reasonRaw;
  out.reasons[reason] = (out.reasons[reason] || 0) + 1;
  out.turns += state.turn; out.doom += state.doom;
  const docs = [d0, d1];
  docs.forEach((d, p) => {
    const s = out.byDoc[d]; s.games++;
    if (state.winner === 'eschaton') s.eschaton++;
    else if (state.winner === p) s.wins++;
    else if (state.winner === 1 - p) s.losses++;
    else s.draws++;
  });
  const fu = state.firstUse && typeof state.firstUse === "object" ? state.firstUse.player : state.firstUse;
  if (fu === 0 || fu === 1) out.firstUseBy[docs[fu]]++;
  if (VERBOSE) console.log(`game ${g}: ${d0} vs ${d1} -> winner ${state.winner} (${state.endReason}) turn ${state.turn} doom ${state.doom}`);
}

console.log(`\n=== ${N} AI-vs-AI games ===`);
console.log('completed:', out.games, ' crashes:', out.crashes, ' invalid orders:', out.invalid, ' (orders blocked by hidden enemy units, not AI-knowable:', out.hiddenBlocked + ')');
console.log('outcomes:', out.reasons);
console.log('avg turns:', (out.turns / Math.max(1, out.games)).toFixed(1), ' avg final doom:', (out.doom / Math.max(1, out.games)).toFixed(1));
console.log('AI time per call: avg', (out.aiTime / Math.max(1, out.aiCalls)).toFixed(1), 'ms, max', out.maxAi.toFixed(1), 'ms');
console.log('by doctrine (W/L/D/eschaton):');
for (const d of DOCS) { const s = out.byDoc[d]; console.log(`  ${d.padEnd(8)} games ${s.games}  W ${s.wins}  L ${s.losses}  D ${s.draws}  E ${s.eschaton}  nuclear launches ${out.launches[d]}  firstUse ${out.firstUseBy[d]}`); }
if (crashLog.length) console.log('crashes:', JSON.stringify(crashLog, null, 1));
if (invalidLog.length) console.log('invalid:', JSON.stringify(invalidLog, null, 1));
