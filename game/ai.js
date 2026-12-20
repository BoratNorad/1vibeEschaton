/* Eschaton v1 — AI opponent (ai.js)
 * ESC.ai.planOrders(view, player, data, engine, opts?) -> Orders
 * Uses ONLY the view passed in (plus its own memory of earlier views).
 * Personality-driven heuristic AI: doctrine (hawk | dove | gambler) chosen per game,
 * difficulty 0 (easy) .. 2 (hard).
 */
(function () {
  'use strict';
  var G = (typeof globalThis !== 'undefined') ? globalThis : (typeof window !== 'undefined' ? window : this);
  var ESC = G.ESC = G.ESC || {};

  // ---------------------------------------------------------------- utilities
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash3(a, b, c) {
    var h = 2166136261 >>> 0;
    var arr = [a | 0, b | 0, c | 0];
    for (var i = 0; i < 3; i++) { h ^= arr[i]; h = Math.imul(h, 16777619) >>> 0; h ^= h >>> 13; }
    return h >>> 0;
  }
  function cheb(ax, ay, bx, by) { return Math.max(Math.abs(ax - bx), Math.abs(ay - by)); }
  function sgn(v) { return v > 0 ? 1 : v < 0 ? -1 : 0; }
  function cellOf(a) { return a ? (a.to || a.target || a.at || null) : null; }
  function key(c) { return c[0] + ',' + c[1]; }
  function has(list, id) { return !!list && list.indexOf(id) >= 0; }
  function sumReal(a) { return a ? (a.W1 || 0) + (a.W2 || 0) + (a.W3 || 0) + (a.MIRV || 0) : 0; }

  var LOW_KINDS = { spire: 1, slbm: 1, mirv: 1, raven: 1 };
  var ABM_KINDS = { spire: 1, slbm: 1, mirv: 1 };
  var SAM_KINDS = { raven: 1, tel: 1 };
  var TACTICAL_LAUNCHERS = { cannon: 3, tel: 6, crockett: 2, reaper: 4 };

  var UNIT_VAL = { division: 3, recon: 1.5, crockett: 2.5, cannon: 3, tel: 4, sapper: 2, reaper: 4, genie: 3,
    spire: 8, hydra: 10, leviathan: 9, raven: 5, kraken: 6 };
  var STRUCT_VAL = { capital: 6, city: 2.5, industry: 3, lab: 3, reactor: 3.5, airbase: 3, abm: 5, sam: 3, radar: 3 };
  var DEFAULT_SPEED = { tel: 3, spire: 5, mirv: 4, slbm: 6, raven: 3 };

  // ---------------------------------------------------------------- doctrines
  var DOCTRINES = {
    hawk: {
      name: 'hawk', doomAversion: 0.7, firstUsePen: 2, tacThresh: 2.5, stratThresh: 11, stratRetal: 2,
      bluffP: 0.08, interceptBias: 0.9, mass: 1.2, advance: 1.2, cityWill: 0.5,
      research: ['I1', 'K2', 'F1', 'W1', 'D2', 'F2', 'F3', 'A1', 'K1', 'F4', 'W2', 'K5', 'W3', 'A2', 'D1', 'I4', 'C1', 'D5', 'I2'],
      payloadStock: { W1: 4, W2: 2, W3: 1, DECOY: 1 }
    },
    dove: {
      name: 'dove', doomAversion: 1.7, firstUsePen: 14, tacThresh: 7, stratThresh: 30, stratRetal: 6,
      bluffP: 0.02, interceptBias: 1.35, mass: 1.0, advance: 1.0, cityWill: 0,
      research: ['I1', 'C3', 'A1', 'K6', 'A2', 'K1', 'K7', 'I4', 'A3', 'C1', 'A5', 'C2a', 'A4', 'C4', 'I2', 'D3', 'K3'],
      payloadStock: { W1: 1, W2: 2, W3: 0, DECOY: 1 }
    },
    gambler: {
      name: 'gambler', doomAversion: 1.0, firstUsePen: 5, tacThresh: 4, stratThresh: 16, stratRetal: 3,
      bluffP: 0.3, interceptBias: 1.0, mass: 1.0, advance: 1.0, cityWill: 0.2,
      research: ['W6', 'I1', 'F1', 'F2', 'W1', 'D1', 'W5', 'K4', 'A1', 'I4', 'K1', 'D5', 'A2', 'F4', 'D4'],
      payloadStock: { W1: 2, W2: 1, W3: 0, DECOY: 4, MIRV: 2 }
    }
  };
  var DOC_NAMES = ['hawk', 'dove', 'gambler'];

  // ---------------------------------------------------------------- memory
  var MEM = {};     // per player
  var CONFIG = {};  // per player: {doctrine, difficulty, seed}

  function getMem(view, player, opts) {
    var m = MEM[player];
    var turn = view.turn || 1;
    var cfg = Object.assign({}, CONFIG[player] || {}, opts || {});
    var newGame = !m || turn < m.lastTurn || (turn === 1 && m.lastTurn > 1) ||
      (cfg.seed != null && m.seed !== cfg.seed) || (cfg.doctrine && m.doctrine !== cfg.doctrine);
    if (newGame) {
      var seed = cfg.seed != null ? (cfg.seed >>> 0) : (Math.floor(Math.random() * 4294967296) >>> 0);
      var r = mulberry32(hash3(seed, player, 7919));
      var doc = cfg.doctrine && DOCTRINES[cfg.doctrine] ? cfg.doctrine : DOC_NAMES[Math.floor(r() * 3)];
      m = MEM[player] = {
        seed: seed, doctrine: doc, difficulty: cfg.difficulty != null ? cfg.difficulty : 1,
        lastTurn: turn, prevArsenal: null, prevDoom: 0, prevResolve: null, myDoomLast: 0,
        missileP: {}, lastEnemyLaunchTurn: -99, provoked: 0, ravenLaunchTurn: {}, seenMissiles: {}
      };
    }
    if (cfg.difficulty != null) m.difficulty = cfg.difficulty;
    return m;
  }

  // ---------------------------------------------------------------- context
  function buildCtx(view, me, data, engine, mem) {
    var W = view.W || (data && data.W) || 13, H = view.H || (data && data.H) || 15;
    var en = 1 - me;
    var ctx = {
      view: view, me: me, en: en, data: data || {}, engine: engine, mem: mem,
      W: W, H: H, doc: DOCTRINES[mem.doctrine], diff: mem.difficulty,
      rng: mulberry32(hash3(mem.seed, view.turn || 1, me + 101)),
      P: view.players[me], E: view.players[en],
      doom: view.doom || 0, plannedDoom: 0,
      unitGrid: new Array(W * H), structGrid: new Array(W * H),
      myUnits: [], enUnits: [], myStructs: [], enStructs: [],
      used: {}, actions: [], acted: {}, builds: [], special: [], intercepts: [], missileCmds: []
    };
    (view.units || []).forEach(function (u) {
      if (u.hp != null && u.hp <= 0) return;
      ctx.unitGrid[u.y * W + u.x] = u;
      if (u.owner === me) ctx.myUnits.push(u); else ctx.enUnits.push(u);
    });
    (view.structures || []).forEach(function (s) {
      if (s.hp != null && s.hp <= 0 && s.type !== 'capital') return;
      ctx.structGrid[s.y * W + s.x] = s;
      if (s.owner === me) ctx.myStructs.push(s); else if (s.owner === en) ctx.enStructs.push(s);
    });
    ctx.myCap = ctx.myStructs.filter(function (s) { return s.type === 'capital'; })[0] || null;
    ctx.enCap = ctx.enStructs.filter(function (s) { return s.type === 'capital'; })[0] || null;
    if (!ctx.enCap) ctx.enCapCell = me === 0 ? [6, 1] : [6, 13];
    else ctx.enCapCell = [ctx.enCap.x, ctx.enCap.y];
    ctx.myCapCell = ctx.myCap ? [ctx.myCap.x, ctx.myCap.y] : (me === 0 ? [6, 13] : [6, 1]);
    var pr = (ctx.P.research || {}), er = (ctx.E.research || {});
    ctx.myDone = pr.done || []; ctx.enDone = er.done || [];
    ctx.arsenal = Object.assign({ W1: 0, W2: 0, W3: 0, DECOY: 0, MIRV: 0 }, ctx.P.arsenal || {});
    ctx.enArsenal = ctx.E.arsenal || null;
    ctx.ip = ctx.P.ip || 0; ctx.fissile = ctx.P.fissile || 0;
    ctx.enemyMissiles = (view.missiles || []).filter(function (m) { return m.owner !== me; });
    ctx.myMissiles = (view.missiles || []).filter(function (m) { return m.owner === me; });
    ctx.turnsLeft = ((data && data.MAX_TURNS) || 30) - (view.turn || 1);
    var nearCap = ctx.enUnits.filter(function (e) { return e.type === 'division'; })
      .map(function (e) { return cheb(e.x, e.y, ctx.myCapCell[0], ctx.myCapCell[1]); });
    var closest = nearCap.length ? Math.min.apply(null, nearCap) : 99;
    ctx.capDanger = closest <= 4;     // build/garrison near capital
    ctx.existential = closest <= 2;   // first-use taboo relaxed: losing the capital ends the game
    return ctx;
  }

  function inB(ctx, x, y) { return x >= 0 && y >= 0 && x < ctx.W && y < ctx.H; }
  function cellAt(ctx, x, y) { var c = ctx.view.cells && ctx.view.cells[y * ctx.W + x]; return c || { terrain: 'land', fallout: 0 }; }
  function isSea(ctx, x, y) { var c = cellAt(ctx, x, y); return c.terrain === 'sea'; }
  function forward(ctx, y) { return ctx.me === 0 ? (ctx.H - 1 - y) : y; } // 0 at my back row, 14 at enemy back row
  function doomCost(ctx, kind) {
    var d = (ctx.data.DOOM && ctx.data.DOOM.launch) || {};
    var c = d[kind];
    if (c == null) c = { cannon: 3, crockett: 3, tel: 3, sapper: 3, reaper: 2, spire: 6, slbm: 6, raven: 6, mirv: 8, fobs: 8, kraken: 10 }[kind] || 6;
    if (has(ctx.myDone, 'K2') && (kind === 'cannon' || kind === 'crockett' || kind === 'tel' || kind === 'reaper' || kind === 'sapper')) c -= 1;
    return c;
  }
  function launchKind(u) { return { spire: 'spire', leviathan: 'slbm', hydra: 'mirv', raven: 'raven', tel: 'tel', kraken: 'kraken' }[u.type] || u.type; }
  function speedOf(ctx, kind) {
    var s = DEFAULT_SPEED[kind] || 3;
    if (kind === 'tel' && has(ctx.myDone, 'D2')) s = 4;
    if ((kind === 'spire' || kind === 'mirv' || kind === 'slbm') && has(ctx.myDone, 'D1')) s += 2;
    return s;
  }
  function safeActions(ctx, u) {
    try { return ctx.engine.unitActions(ctx.view, ctx.me, u.id) || []; } catch (e) { return []; }
  }

  // Doom penalty: Chicken awareness. Cost grows sharply with current Doom.
  function doomPenalty(ctx, cost) {
    var d = ctx.doom + ctx.plannedDoom;
    var f = 0.25 + Math.pow(d / 40, 2);
    return cost * f * ctx.doc.doomAversion;
  }
  function doomCap(ctx, wins) {
    var margin = 4 + 4 * Math.min(2, ctx.enemyMissiles.length);
    return wins ? 99 - margin : 85;
  }

  // ---------------------------------------------------------------- scoring estimates
  function scoreFor(ctx, p) {
    var pl = ctx.view.players[p], pop = 0, cells = 0;
    (ctx.view.structures || []).forEach(function (s) {
      if (s.owner === p && (s.type === 'city' || s.type === 'capital')) pop += (s.type === 'capital' ? (s.hp || 0) : (s.pop != null ? s.pop : s.hp || 0));
    });
    (ctx.view.cells || []).forEach(function (c) { if (c.owner === p) cells++; });
    return (pl.resolve || 0) + 2 * pop + cells / 5 - (pl.infamy || 0);
  }

  // value of my assets near a cell (for threat estimation)
  function assetValueNear(ctx, cx, cy, r, owner) {
    var v = 0;
    for (var y = cy - r; y <= cy + r; y++) for (var x = cx - r; x <= cx + r; x++) {
      if (!inB(ctx, x, y)) continue;
      var i = y * ctx.W + x, s = ctx.structGrid[i], u = ctx.unitGrid[i];
      var d = cheb(x, y, cx, cy), w = d === 0 ? 1 : 0.6;
      if (s && s.owner === owner) v += w * (STRUCT_VAL[s.type] || 2) * Math.min(2, s.hp || 1) + (s.type === 'capital' ? 8 * w : 0);
      if (u && u.owner === owner) v += w * (UNIT_VAL[u.type] || 2);
    }
    return v;
  }

  // Evaluate a nuclear detonation at (cx,cy). Returns {score, doom, infamy, wins, raw}.
  // flightTurns discounts mobile targets; pIntercept discounts everything.
  function evalBlast(ctx, cx, cy, Y, burst, opt) {
    opt = opt || {};
    var me = ctx.me, en = ctx.en;
    var f3 = Y === 1 && has(ctx.myDone, 'F3');
    var R = Math.max(0, Y - 1);
    if (f3) R = Math.max(R, 1);
    var mobileDisc = Math.pow(0.35, opt.flightTurns || 0);
    var gain = 0, loss = 0, cityHits = 0, enResLoss = 0, myResLoss = 0;
    var enRes = ctx.E.resolve || 30;
    var resVal = 1 + 10 / (enRes + 5);
    for (var y = cy - R; y <= cy + R; y++) for (var x = cx - R; x <= cx + R; x++) {
      if (!inB(ctx, x, y)) continue;
      var d = cheb(x, y, cx, cy);
      var dmg = burst === 'air' ? Y + 1 - d : Y - d;
      if (f3 && d === 1) dmg = Math.max(dmg, 1);
      if (dmg <= 0) continue;
      var i = y * ctx.W + x, u = ctx.unitGrid[i], s = ctx.structGrid[i];
      if (u && !(opt.exclude && opt.exclude === u.id)) {
        var hard = u.type === 'spire' || u.type === 'hydra';
        var hp = u.hp || (hard ? 2 : 1);
        if (!(hard && burst === 'air') && dmg >= hp) {
          var val = UNIT_VAL[u.type] || 2;
          if (u.owner === en) {
            if (u.type === 'division' && cheb(x, y, ctx.myCapCell[0], ctx.myCapCell[1]) <= 4) val += 3;
            gain += val * (hard ? 1 : mobileDisc);
          } else loss += val * 1.1;
        }
      }
      if (s && s.owner != null) {
        var owner = s.owner, oDone = owner === me ? ctx.myDone : ctx.enDone;
        var hardS = s.type === 'capital' || (has(oDone, 'I5') && (s.type === 'lab' || s.type === 'reactor' || s.type === 'industry')) ||
          (s.type === 'city' && has(oDone, 'C2b'));
        if (hardS && burst === 'air') continue;
        var dd = dmg;
        if (s.type === 'city' && has(oDone, 'C1')) dd = Math.max(0, dd - 1);
        var hpS = s.type === 'city' ? (s.pop != null ? s.pop : s.hp) : s.hp;
        if (!hpS || hpS <= 0) continue;
        var applied = Math.min(dd, hpS);
        if (applied <= 0) continue;
        var rl = s.type === 'city' ? 2 * applied : s.type === 'capital' ? 5 * applied : (applied >= hpS ? 1 : 0);
        if (s.type === 'city' || s.type === 'capital') cityHits++;
        var v = (STRUCT_VAL[s.type] || 2) * applied;
        if (owner === en) { gain += v + rl * resVal; enResLoss += rl; }
        else { loss += v * 1.2 + rl * 1.5; myResLoss += rl; }
      }
    }
    // fallout downwind (ground)
    if (burst === 'ground' || burst === 'salted') {
      var wd = (ctx.view.wind && (ctx.view.wind.next || ctx.view.wind.dir)) || [0, 0];
      for (var k = 0; k <= Y; k++) {
        var fx = cx + wd[0] * k, fy = cy + wd[1] * k;
        if (!inB(ctx, fx, fy)) break;
        var lvl = k === 0 ? Y : Y - 1;
        if (lvl <= 0) continue;
        var j = fy * ctx.W + fx, fu = ctx.unitGrid[j], fs = ctx.structGrid[j];
        if (fu && lvl >= 2 && k > 0) { if (fu.owner === en) gain += 0.5 * (UNIT_VAL[fu.type] || 2) * mobileDisc; else loss += 0.5 * (UNIT_VAL[fu.type] || 2); }
        if (fs) { if (fs.owner === en) gain += 0.6; else if (fs.owner === me) loss += 0.8; }
      }
    }
    var doom = (Y >= 3 ? 2 : 0) + 4 * cityHits;
    var infamy = 2 * cityHits;
    var wins = enResLoss > 0 && enResLoss >= enRes && !(ctx.E.headless);
    return { gain: gain, loss: loss, doom: doom, infamy: infamy, cityHits: cityHits, enResLoss: enResLoss, myResLoss: myResLoss, wins: wins };
  }

  // full decision score of a strike
  function strikeScore(ctx, b, launchDoom, extra) {
    extra = extra || {};
    var pHit = 1 - (extra.pIntercept || 0);
    var totalDoom = launchDoom + b.doom * pHit;
    var after = ctx.doom + ctx.plannedDoom + totalDoom;
    if (after >= 100) return -1e9;
    var wins = b.wins && pHit > 0.25;
    if (after > doomCap(ctx, wins)) return -1e9;
    var s = b.gain * pHit - b.loss * pHit;
    s -= doomPenalty(ctx, totalDoom);
    s -= (b.infamy * pHit + (extra.infamy || 0)) * 1.0;
    s -= b.cityHits * pHit * (2 - 2 * ctx.doc.cityWill);
    if (ctx.view.firstUse == null && !extra.decoy) s -= (ctx.existential ? Math.min(3, ctx.doc.firstUsePen) : ctx.doc.firstUsePen) + 3;
    if (extra.strategic) s -= extra.stratPen || 0;
    if (wins) s += 60 * pHit;
    if (ctx.diff < 2) s += (ctx.rng() - 0.5) * (2 - ctx.diff) * 2;
    return s;
  }

  // probability the enemy intercepts a missile of `kind` aimed at (tx,ty)
  function pInterceptAt(ctx, kind, tx, ty) {
    var want = ABM_KINDS[kind] ? 'abm' : SAM_KINDS[kind] ? 'sam' : null;
    if (!want) return 0;
    var pk = has(ctx.enDone, 'A2') ? 0.85 : 0.7;
    var charges = 0;
    ctx.enStructs.forEach(function (s) {
      if (s.type === want && !(s.disabled > 0) && cheb(s.x, s.y, tx, ty) <= 2) charges += (s.charges != null ? s.charges : 2);
    });
    charges = Math.min(charges, 2);
    var p = 1 - Math.pow(1 - pk, charges);
    if (has(ctx.myDone, 'W6') && kind !== 'tel' && kind !== 'raven') p = p * p; // first hit ignored
    return p;
  }

  // ---------------------------------------------------------------- targets for a weapon
  function laneTargets(ctx, u, maxRange) {
    var out = [];
    for (var dx = -1; dx <= 1; dx++) for (var dy = -1; dy <= 1; dy++) {
      if (!dx && !dy) continue;
      for (var k = 2; k <= (maxRange || 20); k++) {
        var x = u.x + dx * k, y = u.y + dy * k;
        if (!inB(ctx, x, y)) break;
        out.push([x, y]);
      }
    }
    return out;
  }
  function weaponTargets(ctx, u, acts, type) {
    var t = [], seen = {}, generic = false;
    acts.forEach(function (a) {
      if (a.type !== type) return;
      var c = a.target || a.to;
      if (c) { var k = key(c); if (!seen[k]) { seen[k] = 1; t.push(c); } }
      else if (a.targets) a.targets.forEach(function (c2) { var k2 = key(c2); if (!seen[k2]) { seen[k2] = 1; t.push(c2); } });
      else generic = true;
    });
    if (!t.length && generic) {
      if (u.type === 'raven') { for (var y = 0; y < ctx.H; y++) for (var x = 0; x < ctx.W; x++) t.push([x, y]); }
      else if (type === 'fire') {
        var rng = u.type === 'cannon' ? 3 : u.type === 'reaper' ? 4 : has(ctx.myDone, 'W1') ? 3 : 2;
        for (var yy = u.y - rng; yy <= u.y + rng; yy++) for (var xx = u.x - rng; xx <= u.x + rng; xx++) if (inB(ctx, xx, yy) && (xx !== u.x || yy !== u.y)) t.push([xx, yy]);
      } else {
        var mr = u.type === 'tel' ? (has(ctx.myDone, 'D2') ? 9 : 6) : 20;
        t = laneTargets(ctx, u, mr);
      }
    }
    return t;
  }
  // keep only cells near something enemy (speed)
  function nearEnemy(ctx, c, r) {
    for (var y = c[1] - r; y <= c[1] + r; y++) for (var x = c[0] - r; x <= c[0] + r; x++) {
      if (!inB(ctx, x, y)) continue;
      var i = y * ctx.W + x, u = ctx.unitGrid[i], s = ctx.structGrid[i];
      if ((u && u.owner === ctx.en) || (s && s.owner === ctx.en)) return true;
    }
    return false;
  }

  function availPayloads(ctx, list) {
    return list.filter(function (p) { return (ctx.arsenal[p] || 0) > 0; });
  }

  // ---------------------------------------------------------------- defense: inference + Blotto interceptors
  function analyzeThreats(ctx) {
    var mem = ctx.mem, E = ctx.enArsenal, prev = mem.prevArsenal;
    var newOnes = ctx.enemyMissiles.filter(function (m) { return mem.missileP[m.id] == null; });
    var prior;
    if (!E) prior = 0.6;
    else {
      // Public counts include committed (in-flight) payloads, so a launch never moves them.
      // Infer from the composition: P(real) ~ warheads / (warheads + decoys), Laplace-smoothed,
      // discounted at the Brink for phantom contacts.
      var r = sumReal(E), dc = E.DECOY || 0;
      prior = (r + 0.5) / (r + dc + 1);
      if (ctx.doom >= 50) prior *= 0.85;
    }
    if (ctx.diff === 0) prior = 0.6;
    newOnes.forEach(function (m) { mem.missileP[m.id] = Math.max(0.05, Math.min(0.97, prior)); });

    ctx.danger = new Float32Array(ctx.W * ctx.H);
    ctx.threats = ctx.enemyMissiles.map(function (m) {
      var p = mem.missileP[m.id] != null ? mem.missileP[m.id] : prior;
      if (m.real === true) p = 1; else if (m.real === false) p = 0;
      var path = [], zone = m.zone && m.zone.length ? m.zone : null, value = 0;
      var dir = m.dir;
      if (zone) {
        var mid = zone[Math.floor(zone.length / 2)];
        if (dir) { var x = m.x, y = m.y; path.push([x, y]); for (var k = 0; k < 20; k++) { if (x === mid[0] && y === mid[1]) break; x += dir[0]; y += dir[1]; if (!inB(ctx, x, y)) break; path.push([x, y]); } }
        else path = [[m.x, m.y], mid];
        zone.forEach(function (z) { value += assetValueNear(ctx, z[0], z[1], 1, ctx.me) / zone.length; });
        zone.forEach(function (z) {
          for (var yy = z[1] - 1; yy <= z[1] + 1; yy++) for (var xx = z[0] - 1; xx <= z[0] + 1; xx++)
            if (inB(ctx, xx, yy)) ctx.danger[yy * ctx.W + xx] += p / zone.length * (cheb(xx, yy, z[0], z[1]) === 0 ? 1.5 : 1);
        });
      } else if (dir) {
        var x2 = m.x, y2 = m.y, best = 0; path.push([x2, y2]);
        for (var k2 = 0; k2 < 20; k2++) {
          x2 += dir[0]; y2 += dir[1]; if (!inB(ctx, x2, y2)) break; path.push([x2, y2]);
          var v = assetValueNear(ctx, x2, y2, 1, ctx.me); if (v > best) best = v;
          if (k2 < (m.speed || 5) + 1) ctx.danger[y2 * ctx.W + x2] += p * 0.25;
        }
        value = best * 0.7;
      } else {
        // raven / unknown: assume it heads toward my most valuable nearby asset
        path = [[m.x, m.y]];
        var bestV = 0, bc = null;
        ctx.myStructs.forEach(function (s) { var v2 = assetValueNear(ctx, s.x, s.y, 1, ctx.me) / (1 + cheb(s.x, s.y, m.x, m.y) / 6); if (v2 > bestV) { bestV = v2; bc = s; } });
        if (bc) path.push([bc.x, bc.y]);
        value = bestV * 0.8;
      }
      if (m.kind === 'mirv') value *= 1.5;
      if (m.kind === 'tel') value *= 0.7;
      return { m: m, p: p, path: path, value: value, zone: zone };
    });
  }

  function canEngage(site, t, radius) {
    for (var i = 0; i < t.path.length; i++) if (cheb(site.x, site.y, t.path[i][0], t.path[i][1]) <= radius) return true;
    // raven: interpolate straight line
    if (t.path.length === 2 && !t.m.dir) {
      var a = t.path[0], b = t.path[1], n = cheb(a[0], a[1], b[0], b[1]);
      for (var k = 0; k <= n; k++) {
        var x = Math.round(a[0] + (b[0] - a[0]) * k / Math.max(1, n)), y = Math.round(a[1] + (b[1] - a[1]) * k / Math.max(1, n));
        if (cheb(site.x, site.y, x, y) <= radius) return true;
      }
    }
    return false;
  }

  function planIntercepts(ctx) {
    var pk = has(ctx.myDone, 'A2') ? 0.85 : 0.7;
    var sites = ctx.myStructs.filter(function (s) { return (s.type === 'abm' || s.type === 'sam') && !(s.disabled > 0) && (s.charges == null ? 2 : s.charges) > 0; });
    if (!sites.length || !ctx.threats.length) return;
    var charges = sites.map(function (s) { return s.charges == null ? 2 : s.charges; });
    var totalCharges = charges.reduce(function (a, b) { return a + b; }, 0);
    var nThreats = ctx.threats.filter(function (t) { return t.value > 0.5; }).length;
    var scarcity = Math.max(0.6, nThreats / Math.max(1, totalCharges));
    var chargeCost = 1.2 * scarcity / ctx.doc.interceptBias;
    var assigned = ctx.threats.map(function () { return 0; });
    var cand = [];
    sites.forEach(function (s, si) {
      ctx.threats.forEach(function (t, ti) {
        var ok = s.type === 'abm' ? (ABM_KINDS[t.m.kind] || t.m.owner === 'phantom') : SAM_KINDS[t.m.kind];
        if (ok && canEngage(s, t, 2 + (has(ctx.myDone, 'A3') ? 0 : 0))) cand.push([si, ti]);
      });
    });
    for (var guard = 0; guard < 40; guard++) {
      var best = null, bestG = chargeCost;
      for (var c = 0; c < cand.length; c++) {
        var si = cand[c][0], ti = cand[c][1];
        if (charges[si] <= 0) continue;
        var t = ctx.threats[ti];
        var g = t.p * t.value * pk * Math.pow(1 - pk, assigned[ti]);
        if (ctx.diff < 2) g *= 0.85 + ctx.rng() * 0.3; // mixed strategy jitter
        if (g > bestG) { bestG = g; best = cand[c]; }
      }
      if (!best) break;
      charges[best[0]]--; assigned[best[1]]++;
      ctx.intercepts.push({ struct: sites[best[0]].id, missile: ctx.threats[best[1]].m.id });
    }
  }

  function planEvacuate(ctx) {
    if (!has(ctx.myDone, 'C2a')) return;
    var best = null, bv = 0.6;
    ctx.myStructs.forEach(function (s) {
      if (s.type !== 'city') return;
      var d = ctx.danger[s.y * ctx.W + s.x];
      if (d > bv) { bv = d; best = s; }
    });
    if (best) ctx.special.push({ type: 'evacuate', city: best.id });
  }

  // ---------------------------------------------------------------- nuclear: tactical + strategic
  function addAction(ctx, a) {
    if (ctx.acted[a.unit] && !(a.type === 'scoot' && ctx.acted[a.unit] === 'launch')) return false;
    ctx.actions.push(a); ctx.acted[a.unit] = a.type; return true;
  }

  function bestBurst(ctx, c, Y, opt) {
    var g = evalBlast(ctx, c[0], c[1], Y, 'ground', opt), a = evalBlast(ctx, c[0], c[1], Y, 'air', opt);
    var sg = g.gain - g.loss, sa = a.gain - a.loss;
    return sa >= sg ? { b: a, burst: 'air' } : { b: g, burst: 'ground' };
  }

  function planTactical(ctx) {
    var weapons = [];
    ctx.myUnits.forEach(function (u) {
      if (!TACTICAL_LAUNCHERS[u.type] || u.disabled > 0) return;
      var acts = safeActions(ctx, u);
      u._acts = acts;
      if (u.type === 'tel') { if (acts.some(function (a) { return a.type === 'launch'; })) weapons.push({ u: u, type: 'launch', acts: acts }); }
      else if (u.type === 'cannon') { if (u.shell && acts.some(function (a) { return a.type === 'fire'; })) weapons.push({ u: u, type: 'fire', acts: acts, Y: u.shell === 'W2' ? 2 : 1 }); }
      else if (u.type === 'crockett') { if (!u.spent && acts.some(function (a) { return a.type === 'fire'; })) weapons.push({ u: u, type: 'fire', acts: acts, Y: 1 }); }
      else if (u.type === 'reaper') { if (ctx.arsenal.W1 > 0 && acts.some(function (a) { return a.type === 'fire'; })) weapons.push({ u: u, type: 'fire', acts: acts, Y: 1, neutron: true }); }
    });
    var thresh = ctx.doc.tacThresh;
    if (ctx.mem.provoked > 0) thresh *= 0.6;
    if (ctx.myCap && ctx.enUnits.some(function (e) { return e.type === 'division' && cheb(e.x, e.y, ctx.myCapCell[0], ctx.myCapCell[1]) <= 2; })) thresh *= 0.4;
    ctx.firedTactical = 0;
    weapons.forEach(function (w) {
      var u = w.u, best = null, bestS = thresh;
      var targets = weaponTargets(ctx, u, w.acts, w.type);
      var kind = u.type === 'tel' ? 'tel' : u.type;
      var lDoom = doomCost(ctx, kind);
      var payloads = w.type === 'launch' ? availPayloads(ctx, ['W1', 'W2', 'W3']) : [null];
      if (w.type === 'launch' && !payloads.length) return;
      targets.forEach(function (c) {
        if (!nearEnemy(ctx, c, 2)) return;
        payloads.forEach(function (pl) {
          var Y = pl ? ({ W1: 1, W2: 2, W3: 3 })[pl] : w.Y;
          var flight = 0, pInt = 0;
          if (w.type === 'launch') { var dd = cheb(u.x, u.y, c[0], c[1]); flight = Math.ceil(dd / speedOf(ctx, 'tel')) - 1; pInt = pInterceptAt(ctx, 'tel', c[0], c[1]); }
          var bb;
          if (w.neutron) {
            bb = { b: evalBlast(ctx, c[0], c[1], 2, 'air', {}), burst: 'air' };
            // neutron: units only, structures intact (recount gain as units only approx)
            bb.b.gain *= 0.7; bb.b.cityHits = 0; bb.b.doom = 0; bb.b.infamy = 1; bb.b.wins = false;
          } else bb = bestBurst(ctx, c, Y, { flightTurns: flight });
          var s = strikeScore(ctx, bb.b, lDoom, { pIntercept: pInt });
          if (pl === 'W2') s -= 1.5; if (pl === 'W3') s -= 3; // conserve bigger warheads
          if (u.type === 'crockett' && cheb(u.x, u.y, c[0], c[1]) >= (has(ctx.myDone, 'W1') ? 3 : 2)) s -= (UNIT_VAL.crockett) / 3;
          if (s > bestS) { bestS = s; best = { c: c, pl: pl, burst: bb.burst }; }
        });
      });
      if (!best) return;
      if (w.type === 'launch') {
        addAction(ctx, { unit: u.id, type: 'launch', target: best.c, payload: best.pl, burst: best.burst });
        ctx.arsenal[best.pl]--;
        // shoot & scoot
        var sc = u._acts.filter(function (a) { return a.type === 'scoot' && a.to; });
        if (sc.length) {
          sc.sort(function (a, b) { return forward(ctx, a.to[1]) - forward(ctx, b.to[1]); });
          var pick = sc.filter(function (a) { return !ctx.used[key(a.to)]; })[0];
          if (pick) { ctx.actions.push({ unit: u.id, type: 'scoot', to: pick.to }); ctx.used[key(pick.to)] = 1; }
        }
      } else {
        addAction(ctx, { unit: u.id, type: 'fire', target: best.c, nuclear: true });
        if (w.neutron) ctx.arsenal.W1--;
      }
      ctx.plannedDoom += doomCost(ctx, kind);
      ctx.firedTactical++;
      // update grid: assume units in blast die (avoid double-targeting)
      markBlast(ctx, best.c, best.pl ? ({ W1: 1, W2: 2, W3: 3 })[best.pl] : w.Y, best.burst);
    });
  }

  function markBlast(ctx, c, Y, burst) {
    var R = Math.max(0, Y - 1);
    for (var y = c[1] - R; y <= c[1] + R; y++) for (var x = c[0] - R; x <= c[0] + R; x++) {
      if (!inB(ctx, x, y)) continue;
      var i = y * ctx.W + x, u = ctx.unitGrid[i];
      if (u && u.owner === ctx.en && u.type !== 'spire' && u.type !== 'hydra') ctx.unitGrid[i] = undefined;
    }
  }

  function enemyStrategicCount(ctx) {
    var n = ctx.enUnits.filter(function (u) { return u.type === 'spire' || u.type === 'hydra' || u.type === 'leviathan'; }).length;
    return Math.max(1, n);
  }

  function siloThreatened(ctx, u) { return ctx.danger && ctx.danger[u.y * ctx.W + u.x] >= 0.45; }

  function planStrategic(ctx) {
    var doc = ctx.doc;
    var strat = ctx.myUnits.filter(function (u) { return (u.type === 'spire' || u.type === 'leviathan' || u.type === 'hydra') && !(u.disabled > 0) && !ctx.acted[u.id]; });
    var stratPen = (doc.name === 'hawk' ? 1.5 : doc.name === 'gambler' ? 3 : 6) * enemyStrategicCount(ctx) * (ctx.view.firstUse == null ? 2 : 1);
    strat.forEach(function (u) {
      var acts = safeActions(ctx, u); u._acts = acts;
      if (!acts.some(function (a) { return a.type === 'launch'; })) return;
      var kind = launchKind(u);
      var payloads = u.type === 'hydra' ? availPayloads(ctx, ['MIRV']) : availPayloads(ctx, ['W3', 'W2', 'W1']);
      if (!payloads.length) return;
      var thresh = doc.stratThresh;
      if (ctx.mem.provoked >= 2) thresh = doc.stratRetal + 4;
      if (siloThreatened(ctx, u) && u.type !== 'leviathan' && doc.name !== 'dove') thresh *= 0.35; // use it or lose it
      if (ctx.turnsLeft <= 3 && scoreFor(ctx, ctx.me) < scoreFor(ctx, ctx.en)) thresh *= 0.6;
      var targets = weaponTargets(ctx, u, acts, 'launch');
      var lDoom = doomCost(ctx, kind), best = null, bestS = thresh;
      targets.forEach(function (c) {
        if (!nearEnemy(ctx, c, 2)) return;
        var dd = cheb(u.x, u.y, c[0], c[1]);
        var flight = Math.ceil(dd / speedOf(ctx, kind)) - 1;
        var pInt = pInterceptAt(ctx, kind, c[0], c[1]);
        payloads.forEach(function (pl) {
          var bb;
          if (pl === 'MIRV') {
            var cells = mirvCells(ctx, c);
            var tot = { gain: 0, loss: 0, doom: 0, infamy: 0, cityHits: 0, enResLoss: 0, wins: false };
            cells.forEach(function (mc) { var b = evalBlast(ctx, mc[0], mc[1], 1, 'ground', { flightTurns: flight }); tot.gain += b.gain; tot.loss += b.loss; tot.doom += b.doom; tot.infamy += b.infamy; tot.cityHits += b.cityHits; tot.enResLoss += b.enResLoss; });
            tot.wins = tot.enResLoss >= (ctx.E.resolve || 30);
            bb = { b: tot, burst: 'ground', split: cells };
          } else bb = bestBurst(ctx, c, ({ W1: 1, W2: 2, W3: 3 })[pl], { flightTurns: flight });
          var s = strikeScore(ctx, bb.b, lDoom, { pIntercept: pInt, strategic: true, stratPen: stratPen });
          if (pl === 'W3') s -= 2;
          if (s > bestS) { bestS = s; best = { c: c, pl: pl, burst: bb.burst, split: bb.split }; }
        });
      });
      if (!best) return;
      var a = { unit: u.id, type: 'launch', target: best.c, payload: best.pl, burst: best.burst };
      if (best.split) a.mirvSplit = best.split;
      if (addAction(ctx, a)) { ctx.arsenal[best.pl]--; ctx.plannedDoom += lDoom; ctx.launchedStrategic = true; markBlast(ctx, best.c, best.pl === 'MIRV' ? 1 : ({ W1: 1, W2: 2, W3: 3 })[best.pl], best.burst); }
    });
  }

  function mirvCells(ctx, c) {
    var cand = [];
    for (var y = c[1] - 2; y <= c[1] + 2; y++) for (var x = c[0] - 2; x <= c[0] + 2; x++) {
      if (!inB(ctx, x, y)) continue;
      var b = evalBlast(ctx, x, y, 1, 'ground', {});
      cand.push({ c: [x, y], v: b.gain - b.loss });
    }
    cand.sort(function (a, b) { return b.v - a.v; });
    var out = cand.slice(0, 3).map(function (o) { return o.c; });
    while (out.length < 3) out.push(c.slice());
    return out;
  }

  // ---------------------------------------------------------------- bluffs (decoys)
  function planBluff(ctx) {
    if ((ctx.arsenal.DECOY || 0) <= 0) return;
    var p = ctx.doc.bluffP;
    if (ctx.doom + ctx.plannedDoom > (ctx.doc.name === 'gambler' ? 45 : 30)) return;
    if (ctx.rng() > p) return;
    // prefer recallable raven (bait for launch-on-warning), else spire/leviathan, else TEL
    var order = ['raven', 'spire', 'leviathan', 'tel'];
    for (var oi = 0; oi < order.length; oi++) {
      var us = ctx.myUnits.filter(function (u) { return u.type === order[oi] && !ctx.acted[u.id] && !(u.disabled > 0); });
      for (var i = 0; i < us.length; i++) {
        var u = us[i], acts = u._acts || safeActions(ctx, u); u._acts = acts;
        if (!acts.some(function (a) { return a.type === 'launch'; })) continue;
        var kind = launchKind(u), lDoom = doomCost(ctx, kind);
        if (ctx.doom + ctx.plannedDoom + lDoom > 55) continue;
        var targets = weaponTargets(ctx, u, acts, 'launch'), best = null, bv = 0;
        targets.forEach(function (c) {
          var v = assetValueNear(ctx, c[0], c[1], 1, ctx.en);
          if (v > bv) { bv = v; best = c; }
        });
        if (!best || bv < 4) continue;
        addAction(ctx, { unit: u.id, type: 'launch', target: best, payload: 'DECOY', burst: 'ground' });
        ctx.arsenal.DECOY--; ctx.plannedDoom += lDoom;
        return;
      }
    }
  }

  // ---------------------------------------------------------------- bombers (signalling)
  function planBombers(ctx) {
    var mem = ctx.mem, turn = ctx.view.turn || 1;
    var enemyEscalating = turn - mem.lastEnemyLaunchTurn <= 1;
    // missile commands for my ravens in flight
    ctx.myMissiles.forEach(function (m) {
      if (m.kind !== 'raven') return;
      var lt = mem.ravenLaunchTurn[m.id] != null ? mem.ravenLaunchTurn[m.id] : (m.launchedTurn || turn - 1);
      var tgt = m.target;
      var distLeft = tgt ? cheb(m.x, m.y, tgt[0], tgt[1]) : 9;
      if (m.payload === 'DECOY') {
        if (distLeft <= 3 || turn - lt >= 2) ctx.missileCmds.push({ missile: m.id, type: 'recall' });
        return;
      }
      var backedDown = mem.lastEnemyLaunchTurn < lt;
      var pRecall = ctx.doc.name === 'dove' ? 0.9 : ctx.doc.name === 'hawk' ? 0.45 : 0.6;
      if (ctx.doom >= 75 || (backedDown && !enemyEscalating && ctx.doom >= 25 && ctx.rng() < pRecall)) {
        ctx.missileCmds.push({ missile: m.id, type: 'recall' });
      } else if (tgt && assetValueNear(ctx, tgt[0], tgt[1], 1, ctx.en) < 1) {
        // target gone: retarget to best enemy structure
        var best = null, bv = 1;
        ctx.enStructs.forEach(function (s) { var v = assetValueNear(ctx, s.x, s.y, 1, ctx.en) - cheb(m.x, m.y, s.x, s.y) * 0.2; if (v > bv) { bv = v; best = s; } });
        if (best) ctx.missileCmds.push({ missile: m.id, type: 'retarget', target: [best.x, best.y] });
      }
    });
    // launch real ravens: coercion (hawk), retaliation (all)
    var ravens = ctx.myUnits.filter(function (u) { return u.type === 'raven' && !ctx.acted[u.id]; });
    if (!ravens.length) return;
    var threatened = ctx.enUnits.some(function (e) { return e.type === 'division' && cheb(e.x, e.y, ctx.myCapCell[0], ctx.myCapCell[1]) <= 4; });
    var want = (ctx.doc.name === 'hawk' && (enemyEscalating || threatened || ctx.mem.provoked > 0)) ||
      (ctx.doc.name === 'gambler' && (threatened || ctx.mem.provoked > 0)) ||
      (ctx.doc.name === 'dove' && ctx.mem.provoked >= 2);
    if (!want) return;
    var payloads = availPayloads(ctx, ['W2', 'W1', 'W3']);
    if (!payloads.length) return;
    ravens.forEach(function (u) {
      var acts = safeActions(ctx, u);
      if (!acts.some(function (a) { return a.type === 'launch'; })) return;
      var lDoom = doomCost(ctx, 'raven');
      if (ctx.doom + ctx.plannedDoom + lDoom > 70) return;
      var best = null, bs = ctx.doc.name === 'hawk' ? 1 : 4;
      ctx.enStructs.concat(ctx.enUnits.filter(function (e) { return e.type === 'division'; })).forEach(function (t) {
        var pl = payloads[0], Y = ({ W1: 1, W2: 2, W3: 3 })[pl];
        var flight = Math.ceil(cheb(u.x, u.y, t.x, t.y) / 3) - 1;
        var bb = bestBurst(ctx, [t.x, t.y], Y, { flightTurns: flight });
        var s = strikeScore(ctx, bb.b, lDoom, { pIntercept: pInterceptAt(ctx, 'raven', t.x, t.y) * 0.8, strategic: true, stratPen: 2 });
        s += 3; // recallable: option value
        if (s > bs) { bs = s; best = { c: [t.x, t.y], pl: pl, burst: bb.burst }; }
      });
      if (best && payloads.length && ctx.arsenal[best.pl] > 0) {
        if (addAction(ctx, { unit: u.id, type: 'launch', target: best.c, payload: best.pl, burst: best.burst })) { ctx.arsenal[best.pl]--; ctx.plannedDoom += lDoom; }
      }
    });
  }

  // ---------------------------------------------------------------- standing orders
  function planStanding(ctx) {
    var doc = ctx.doc, doom = ctx.doom + ctx.plannedDoom;
    var K1 = has(ctx.myDone, 'K1'), K7 = has(ctx.myDone, 'K7');
    var phantomRisk = doom >= 45 && !K1;
    ctx.myUnits.forEach(function (u) {
      if (!(u.type === 'spire' || u.type === 'leviathan' || u.type === 'hydra') || ctx.acted[u.id] || u.disabled > 0) return;
      var acts = u._acts || safeActions(ctx, u); u._acts = acts;
      var canStand = acts.some(function (a) { return a.type === 'standing'; });
      var threatened = siloThreatened(ctx, u);
      var desired = 'none';
      if (doc.name === 'hawk') desired = doom < (phantomRisk ? 55 : 80) ? 'warning' : (K7 ? 'rideout' : 'none');
      else if (doc.name === 'dove') desired = K7 ? 'rideout' : (threatened && doom < 45 ? 'warning' : 'none');
      else desired = (doom < 40 || (K1 && doom < 70) || (threatened && doom < 60)) ? 'warning' : (K7 ? 'rideout' : 'none');
      if (doom + 6 >= 90) desired = K7 ? 'rideout' : 'none';
      if (u.type === 'leviathan' && desired === 'warning' && doc.name !== 'hawk') desired = K7 ? 'rideout' : 'none'; // keep the sub silent
      var cur = u.standing ? u.standing.trigger : 'none';
      if (desired === 'none') {
        if (cur !== 'none' && acts.some(function (a) { return a.type === 'clearStanding'; })) addAction(ctx, { unit: u.id, type: 'clearStanding' });
        return;
      }
      if (!canStand) return;
      var pl = u.type === 'hydra' ? (ctx.arsenal.MIRV > 0 ? 'MIRV' : null) : (ctx.arsenal.W2 > 0 ? 'W2' : ctx.arsenal.W1 > 0 ? 'W1' : ctx.arsenal.W3 > 0 ? 'W3' : null);
      if (!pl) return;
      if (cur === desired && u.standing && u.standing.payload && (ctx.arsenal[u.standing.payload] || 0) > 0) return; // keep existing
      // target: highest-value counterforce/countervalue cell on a lane (from standing actions if enumerated)
      var targets = weaponTargets(ctx, u, acts, 'standing');
      if (!targets.length) targets = weaponTargets(ctx, u, acts, 'launch');
      var best = null, bv = -1e9;
      targets.forEach(function (c) {
        if (!nearEnemy(ctx, c, 1)) return;
        var b = evalBlast(ctx, c[0], c[1], pl === 'W3' ? 3 : pl === 'W1' || pl === 'MIRV' ? 1 : 2, 'ground', {});
        var v = b.gain - b.loss - b.cityHits * 3;
        ctx.enUnits.forEach(function (e) { if ((e.type === 'spire' || e.type === 'hydra') && cheb(e.x, e.y, c[0], c[1]) === 0) v += 6; });
        if (v > bv) { bv = v; best = c; }
      });
      if (!best) return;
      var trig = desired;
      if (trig === 'rideout' && !K7) return;
      var a = { unit: u.id, type: 'standing', target: best, payload: pl, burst: 'ground', trigger: trig };
      addAction(ctx, a);
    });
  }

  // ---------------------------------------------------------------- ground war
  function enemyTacThreat(ctx) {
    var arsenalW = ctx.enArsenal ? (ctx.enArsenal.W1 || 0) + (ctx.enArsenal.W2 || 0) + (ctx.enArsenal.W3 || 0) : 2;
    var t = new Float32Array(ctx.W * ctx.H);
    var base = ctx.view.firstUse != null ? 1 : 0.55;
    ctx.enUnits.forEach(function (e) {
      var r = TACTICAL_LAUNCHERS[e.type];
      if (!r) return;
      if (e.type === 'tel' && arsenalW <= 0) return;
      if (e.type === 'cannon' && arsenalW <= 0 && !e.shell) { if (e.shell === null && arsenalW <= 0) return; }
      if (e.type === 'crockett' && e.spent) return;
      r += 1;
      var w = e.shell ? 1.3 : 1;
      for (var y = e.y - r; y <= e.y + r; y++) for (var x = e.x - r; x <= e.x + r; x++) if (inB(ctx, x, y)) t[y * ctx.W + x] = Math.max(t[y * ctx.W + x], base * w);
    });
    // enemy strategic launch capability near the front also counts lightly
    if (arsenalW >= 2) for (var i = 0; i < t.length; i++) t[i] = Math.max(t[i], 0.2 * base);
    return t;
  }

  function adjCount(ctx, x, y, owner, pos, excludeId) {
    var n = 0;
    for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      var u = pos[key([x + dx, y + dy])];
      if (u && u.owner === owner && u.type === 'division' && u.id !== excludeId) n++;
    }
    return n;
  }

  function planGround(ctx) {
    var me = ctx.me, en = ctx.en, W = ctx.W;
    var divs = ctx.myUnits.filter(function (u) { return u.type === 'division' && !ctx.acted[u.id]; });
    var startPos = {}; // all known units by start cell
    (ctx.view.units || []).forEach(function (u) { if (!(u.hp != null && u.hp <= 0)) startPos[key([u.x, u.y])] = u; });
    var planned = {}; // my divisions' planned end positions (for adjacency)
    ctx.myUnits.forEach(function (u) { if (u.type === 'division') planned[key([u.x, u.y])] = u; });
    var threat = enemyTacThreat(ctx);
    ctx.tacThreat = threat;
    var capThreat = ctx.enUnits.filter(function (e) { return e.type === 'division' && cheb(e.x, e.y, ctx.myCapCell[0], ctx.myCapCell[1]) <= 4; }).length;
    var doc = ctx.doc;
    divs.forEach(function (d) { d._acts = safeActions(ctx, d); });

    function divStrStart(u) { return 1 + adjCount(ctx, u.x, u.y, u.owner, startPos, u.id); }

    // 1) capital entry
    divs.forEach(function (d) {
      if (ctx.acted[d.id]) return;
      d._acts.forEach(function (a) {
        var c = cellOf(a);
        if (!ctx.acted[d.id] && c && c[0] === ctx.enCapCell[0] && c[1] === ctx.enCapCell[1] && (a.type === 'move' || a.type === 'attack')) {
          addAction(ctx, { unit: d.id, type: a.type, to: c }); ctx.used[key(c)] = 1;
        }
      });
    });
    // 2) attacks
    var attacked = {};
    divs.forEach(function (d) {
      if (ctx.acted[d.id]) return;
      var my = divStrStart(d), best = null, bv = 0;
      d._acts.forEach(function (a) {
        if (a.type !== 'attack') return;
        var c = cellOf(a); if (!c) return;
        var e = startPos[key(c)];
        if (!e || e.owner === me) return;
        var win;
        if (e.type === 'division') {
          var ds = 1 + adjCount(ctx, e.x, e.y, en, startPos, e.id);
          var st = ctx.structGrid[c[1] * W + c[0]];
          if (st && st.owner === en) ds += 1;
          win = my > ds;
        } else win = my >= 2;
        if (!win) return;
        var v = (UNIT_VAL[e.type] || 2) + (cheb(c[0], c[1], ctx.myCapCell[0], ctx.myCapCell[1]) <= 4 ? 4 : 0) + (attacked[key(c)] ? -5 : 0);
        var st2 = ctx.structGrid[c[1] * W + c[0]]; if (st2 && st2.owner === en) v += 2;
        if (fallAt(ctx, c) >= 2) v -= 6;
        if (v > bv) { bv = v; best = c; }
      });
      if (best) { addAction(ctx, { unit: d.id, type: 'attack', to: best }); attacked[key(best)] = 1; ctx.used[key(best)] = 1; }
    });
    // 3) moves, front divisions first
    var rest = divs.filter(function (d) { return !ctx.acted[d.id]; });
    var guards = 0, needGuards = capThreat > 0 ? Math.min(4, capThreat + 1) : 0;
    rest.sort(function (a, b) { return cheb(a.x, a.y, ctx.myCapCell[0], ctx.myCapCell[1]) - cheb(b.x, b.y, ctx.myCapCell[0], ctx.myCapCell[1]); });
    var guardSet = {};
    rest.forEach(function (d) { if (guards < needGuards) { guardSet[d.id] = 1; guards++; } });
    rest.sort(function (a, b) { return cheb(a.x, a.y, ctx.enCapCell[0], ctx.enCapCell[1]) - cheb(b.x, b.y, ctx.enCapCell[0], ctx.enCapCell[1]); });
    rest.forEach(function (d) {
      var opts = d._acts.filter(function (a) { return a.type === 'move' && cellOf(a); }).map(function (a) { return cellOf(a); });
      opts.push([d.x, d.y]);
      var best = null, bv = -1e9;
      opts.forEach(function (c) {
        var k = key(c), stay = c[0] === d.x && c[1] === d.y;
        if (!stay && (ctx.used[k] || startPos[k])) return;
        var s = 0;
        var target = guardSet[d.id] ? ctx.myCapCell : ctx.enCapCell;
        s -= cheb(c[0], c[1], target[0], target[1]) * (guardSet[d.id] ? 2 : doc.advance);
        if (guardSet[d.id] && c[0] === ctx.myCapCell[0] && c[1] === ctx.myCapCell[1]) s += 6;
        // massing vs Pentomic dispersal
        delete planned[key([d.x, d.y])];
        var adj = adjCount(ctx, c[0], c[1], me, planned, d.id);
        planned[key([d.x, d.y])] = d;
        var th = threat[c[1] * W + c[0]];
        if (th >= 0.5) s -= 1.4 * Math.max(0, adj - 1) * th; else s += 0.6 * doc.mass * Math.min(adj, 3);
        // keep line: not too far ahead alone
        if (adj === 0) s -= 0.8;
        // incoming danger
        s -= ctx.danger[c[1] * W + c[0]] * 5;
        var fo = fallAt(ctx, c);
        if (fo >= 2) s -= 25; else if (fo === 1) s -= 1.5;
        // enemy attack risk next turn
        var myS = 1 + adj, risk = 0;
        for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
          var e = startPos[key([c[0] + dx, c[1] + dy])];
          if (e && e.owner === en && e.type === 'division') risk = Math.max(risk, 1 + adjCount(ctx, e.x, e.y, en, startPos, e.id));
        }
        if (risk > myS) s -= 2.5 * (risk - myS);
        var st = ctx.structGrid[c[1] * W + c[0]];
        if (st && st.owner === en) s += st.type === 'city' ? 4 : 3;
        s += ctx.rng() * 0.3;
        if (s > bv) { bv = s; best = c; }
      });
      if (best && !(best[0] === d.x && best[1] === d.y)) {
        addAction(ctx, { unit: d.id, type: 'move', to: best });
        ctx.used[key(best)] = 1;
        delete planned[key([d.x, d.y])]; planned[key(best)] = d;
      }
    });
  }
  function fallAt(ctx, c) { var cl = cellAt(ctx, c[0], c[1]); return cl.fallout || 0; }

  // ---------------------------------------------------------------- other units
  function planOtherUnits(ctx) {
    var me = ctx.me, W = ctx.W;
    var startPos = {};
    (ctx.view.units || []).forEach(function (u) { startPos[key([u.x, u.y])] = u; });
    var frontY = ctx.myUnits.filter(function (u) { return u.type === 'division'; }).reduce(function (m, u) { return Math.max(m, forward(ctx, u.y)); }, 7);
    function moveToward(u, acts, scoreFn) {
      var opts = acts.filter(function (a) { return a.type === 'move' && cellOf(a); });
      var best = null, bv = scoreFn([u.x, u.y]);
      opts.forEach(function (a) {
        var c = cellOf(a), k = key(c);
        if (ctx.used[k] || startPos[k]) return;
        var s = scoreFn(c) + ctx.rng() * 0.2;
        if (s > bv) { bv = s; best = c; }
      });
      if (best) { addAction(ctx, { unit: u.id, type: 'move', to: best }); ctx.used[key(best)] = 1; }
    }
    function safety(c) {
      var s = -ctx.danger[c[1] * W + c[0]] * 5 - (fallAt(ctx, c) >= 2 ? 25 : fallAt(ctx, c) * 1.5);
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { var e = startPos[key([c[0] + dx, c[1] + dy])]; if (e && e.owner !== me && e.type === 'division') s -= 3; }
      return s;
    }
    ctx.myUnits.forEach(function (u) {
      if (ctx.acted[u.id] || u.disabled > 0) return;
      var acts = u._acts || safeActions(ctx, u);
      if (!acts.length) return;
      if (u.type === 'cannon') {
        if (!u.shell && ctx.arsenal.W1 > 0 && (ctx.doc.name === 'hawk' || ctx.view.firstUse != null || ctx.doc.name === 'gambler') &&
          acts.some(function (a) { return a.type === 'loadShell'; })) {
          var load = ctx.doc.name === 'hawk' || ctx.rng() < 0.5;
          if (load) { addAction(ctx, { unit: u.id, type: 'loadShell', payload: 'W1' }); ctx.arsenal.W1--; return; }
        }
        // conventional fire
        var best = null, bv = 0;
        acts.forEach(function (a) {
          if (a.type !== 'fire' || a.nuclear) return;
          var c = cellOf(a); if (!c) return;
          var e = ctx.unitGrid[c[1] * W + c[0]];
          if (!e || e.owner === me) return;
          var v = (UNIT_VAL[e.type] || 1) + (cheb(c[0], c[1], ctx.myCapCell[0], ctx.myCapCell[1]) <= 4 ? 3 : 0) + (e.type === 'division' ? 1 : 0);
          if (e.hardened || e.type === 'spire' || e.type === 'hydra') v = 0;
          if (v > bv) { bv = v; best = c; }
        });
        if (best) { addAction(ctx, { unit: u.id, type: 'fire', target: best, nuclear: false }); return; }
        moveToward(u, acts, function (c) { return -Math.abs(forward(ctx, c[1]) - (frontY - 2)) + safety(c); });
      } else if (u.type === 'tel' || u.type === 'crockett' || u.type === 'reaper') {
        var want = u.type === 'tel' ? frontY - 3 : frontY - 1;
        moveToward(u, acts, function (c) { return -Math.abs(forward(ctx, c[1]) - want) - Math.abs(c[0] - 6) * 0.1 + safety(c); });
      } else if (u.type === 'recon') {
        moveToward(u, acts, function (c) {
          var nearest = 99;
          ctx.enUnits.forEach(function (e) { nearest = Math.min(nearest, cheb(e.x, e.y, c[0], c[1])); });
          return -Math.abs(nearest - 2) + forward(ctx, c[1]) * 0.15 + safety(c);
        });
      } else if (u.type === 'leviathan') {
        var mv = acts.filter(function (a) { return a.type === 'moveSea' && cellOf(a); });
        if (!mv.length || ctx.rng() < 0.4) return;
        var bestC = null, bs = subScore(ctx, [u.x, u.y]);
        mv.forEach(function (a) { var c = cellOf(a); if (startPos[key(c)] || ctx.used[key(c)]) return; var s = subScore(ctx, c) + ctx.rng() * 0.3; if (s > bs) { bs = s; bestC = c; } });
        if (bestC) { addAction(ctx, { unit: u.id, type: 'moveSea', to: bestC }); ctx.used[key(bestC)] = 1; }
      } else if (u.type === 'genie') {
        if (!acts.some(function (a) { return a.type === 'patrol'; })) return;
        var er = ctx.enemyMissiles.filter(function (m) { return m.kind === 'raven'; })[0];
        var at = er ? [Math.round((er.x + ctx.myCapCell[0]) / 2), Math.round((er.y + ctx.myCapCell[1]) / 2)] : [ctx.myCapCell[0], ctx.myCapCell[1] + (ctx.me === 0 ? -2 : 2)];
        at = [Math.max(1, Math.min(ctx.W - 2, at[0])), Math.max(0, Math.min(ctx.H - 1, at[1]))];
        if (!u.patrol || key(u.patrol) !== key(at)) {
          var pa = acts.filter(function (a) { return a.type === 'patrol' && a.at; });
          if (pa.length) { pa.sort(function (a, b) { return cheb(a.at[0], a.at[1], at[0], at[1]) - cheb(b.at[0], b.at[1], at[0], at[1]); }); at = pa[0].at; }
          addAction(ctx, { unit: u.id, type: 'patrol', at: at });
        }
      }
    });
  }
  function subScore(ctx, c) {
    // number/value of enemy targets on lanes from c, minus exposure to enemy radar/recon
    var v = 0;
    ctx.enStructs.forEach(function (s) {
      var dx = s.x - c[0], dy = s.y - c[1];
      if ((dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy)) && cheb(s.x, s.y, c[0], c[1]) >= 2) v += (STRUCT_VAL[s.type] || 2) * (s.type === 'capital' ? 2 : 1) * 0.3;
    });
    ctx.enStructs.forEach(function (s) { if (s.type === 'radar' && cheb(s.x, s.y, c[0], c[1]) <= 3) v -= 4; });
    ctx.enUnits.forEach(function (u) { if (u.type === 'recon' && cheb(u.x, u.y, c[0], c[1]) <= 3) v -= 4; });
    if (forward(ctx, c[1]) >= 7) v -= 6; // stay in home waters (also avoids blind collisions with hidden enemy subs)
    return v;
  }

  // ---------------------------------------------------------------- economy
  function countMine(ctx, type) {
    var n = 0;
    ctx.myUnits.forEach(function (u) { if (u.type === type) n++; });
    ctx.myStructs.forEach(function (s) { if (s.type === type) n++; });
    return n;
  }
  function placeScore(ctx, type, at) {
    var x = at[0], y = at[1], fw = forward(ctx, y), back = 14 - fw;
    var near = 0;
    ctx.myStructs.forEach(function (s) { if (cheb(s.x, s.y, x, y) <= 1) near++; });
    var fo = fallAt(ctx, at), s = -fo * 6 - ctx.danger[y * ctx.W + x] * 4;
    var r = ctx.rng() * 0.3;
    switch (type) {
      case 'industry': case 'lab': case 'reactor': case 'airbase': return s + back - 1.5 * near + r;
      case 'abm': case 'sam': {
        var v = 0;
        ctx.myStructs.forEach(function (st) {
          if (st.type === type) { if (cheb(st.x, st.y, x, y) <= 3) v -= 6; return; }
          if (cheb(st.x, st.y, x, y) <= 2) v += (st.type === 'capital' ? 6 : (STRUCT_VAL[st.type] || 2));
        });
        ctx.myUnits.forEach(function (u) { if ((u.type === 'spire' || u.type === 'hydra') && cheb(u.x, u.y, x, y) <= 2) v += 6; });
        return s + v + r - near * 0.3;
      }
      case 'radar': {
        var cov = 0;
        ctx.myStructs.forEach(function (st) { if (st.type === 'radar' && cheb(st.x, st.y, x, y) <= 4) cov -= 3; else if (cheb(st.x, st.y, x, y) <= 4) cov += 1; });
        return s + cov + (fw >= 4 && fw <= 5 ? 2 : 0) + r;
      }
      case 'division': case 'recon': if (ctx.capDanger) return s - cheb(x, y, ctx.myCapCell[0], ctx.myCapCell[1]) * 2 + r; return s + fw * 1.0 - Math.abs(x - ctx.enCapCell[0]) * 0.15 + r;
      case 'cannon': case 'crockett': case 'reaper': return s - Math.abs(fw - 5) + r;
      case 'tel': return s - Math.abs(fw - 3) + r;
      case 'spire': case 'hydra': return s + back - 2 * near + (x > 2 && x < 10 ? 0 : 1) + r;
      case 'leviathan': case 'kraken': return s + subScore(ctx, at) + r;
      default: return s + r;
    }
  }

  function planEconomy(ctx) {
    var doc = ctx.doc, turn = ctx.view.turn || 1;
    var opts;
    try { opts = ctx.engine.buildOptions(ctx.view, ctx.me) || []; } catch (e) { opts = []; }
    var byType = {};
    opts.forEach(function (o) { var k = o.kind + ':' + o.type; (byType[k] = byType[k] || []).push(o); });
    var ip = ctx.ip, fis = ctx.fissile;
    var bought = {};
    function buy(kind, type, saveFor) {
      var list = byType[kind + ':' + type];
      if (!list || !list.length) return 'na';
      var cost = list[0].cost || {};
      var cip = cost.ip || 0, cf = cost.fissile || 0;
      if (cip > ip || cf > fis) return saveFor ? 'save' : 'poor';
      var o;
      if (kind === 'payload') o = list[0];
      else {
        var best = null, bv = -1e9;
        list.forEach(function (c) { if (!c.at || ctx.used[key(c.at)]) return; var s = placeScore(ctx, type, c.at); if (s > bv) { bv = s; best = c; } });
        if (!best) return 'na';
        o = best; ctx.used[key(o.at)] = 1;
      }
      ip -= cip; fis -= cf;
      var b = { kind: kind, type: type }; if (o.at) b.at = o.at;
      ctx.builds.push(b); bought[type] = (bought[type] || 0) + 1;
      return 'ok';
    }
    function cnt(t) { return countMine(ctx, t) + (bought[t] || 0); }
    var divs = cnt('division'), enDivs = ctx.enUnits.filter(function (u) { return u.type === 'division'; }).length;
    var capThreat = ctx.enUnits.some(function (e) { return e.type === 'division' && cheb(e.x, e.y, ctx.myCapCell[0], ctx.myCapCell[1]) <= 4; });
    var wish = [];
    if (capThreat || divs < 3) wish.push(['unit', 'division', 2]);
    if (turn <= 14) {
      wish.push(['struct', 'industry', turn <= 4 ? 2 : 3, true]);
      wish.push(['struct', 'lab', doc.name === 'dove' ? 2 : 2, true]);
      wish.push(['struct', 'reactor', doc.name === 'dove' ? 1 : 2, true]);
    }
    if (divs < enDivs) wish.push(['unit', 'division', enDivs + 1]);
    var enRavens = ctx.enemyMissiles.some(function (m) { return m.kind === 'raven'; }) || ctx.enUnits.some(function (u) { return u.type === 'raven'; });
    var st = doc.payloadStock;
    if (doc.name === 'hawk') {
      wish.push(['payload', 'W1', st.W1], ['unit', 'tel', 2], ['unit', 'cannon', 3], ['payload', 'W2', st.W2], ['unit', 'crockett', 1],
        ['unit', 'recon', 2], ['unit', 'division', 7], ['struct', 'airbase', 1], ['unit', 'raven', 1], ['struct', 'abm', 2],
        ['unit', 'reaper', 1], ['payload', 'W3', st.W3], ['struct', 'radar', 2], ['unit', 'division', 10]);
    } else if (doc.name === 'dove') {
      wish.push(['struct', 'abm', 2], ['struct', 'radar', 2], ['unit', 'division', 7], ['payload', 'W2', st.W2], ['struct', 'sam', enRavens ? 2 : 1],
        ['unit', 'recon', 1], ['struct', 'abm', 3], ['unit', 'leviathan', 2], ['payload', 'W1', st.W1], ['unit', 'cannon', 3],
        ['unit', 'genie', enRavens ? 1 : 0], ['payload', 'DECOY', st.DECOY], ['unit', 'division', 10]);
    } else {
      wish.push(['payload', 'DECOY', 2], ['struct', 'airbase', 1], ['unit', 'raven', 1], ['payload', 'W2', st.W2], ['unit', 'tel', 1],
        ['unit', 'division', 6], ['payload', 'DECOY', st.DECOY], ['payload', 'MIRV', st.MIRV], ['unit', 'hydra', 1], ['struct', 'abm', 1],
        ['payload', 'W1', st.W1], ['unit', 'raven', 2], ['struct', 'radar', 2], ['unit', 'cannon', 2], ['unit', 'division', 9]);
    }
    var guard = 0;
    for (var i = 0; i < wish.length && guard < 40; i++) {
      var w = wish[i], kind = w[0], type = w[1], max = w[2], save = w[3];
      var have = kind === 'payload' ? (ctx.arsenal[type] || 0) + (bought[type] || 0) : cnt(type);
      while (have < max && guard++ < 40) {
        var r = buy(kind, type, save);
        if (r !== 'ok') break;
        have++;
      }
      if (have < max && save && buy(kind, type, false) === 'poor') {
        // saving for an economic structure: only allow emergency builds afterwards
        if (!capThreat) break;
      }
    }
    // spend leftovers on divisions late
    if (ip >= 3 && (turn > 6 || ip >= 12)) { var g2 = 0; while (ip >= 3 && g2++ < 3 && cnt('division') < 12) if (buy('unit', 'division') !== 'ok') break; }
  }

  function planResearch(ctx) {
    var R = ctx.data.RESEARCH || [];
    var byId = {}; R.forEach(function (r) { byId[r.id] = r; });
    var done = ctx.myDone;
    function avail(id) {
      var r = byId[id]; if (!r || has(done, id)) return false;
      if ((r.req || []).some(function (q) { return !has(done, q); })) return false;
      if (r.excl && has(done, r.excl)) return false;
      return true;
    }
    var plan = ctx.doc.research;
    for (var i = 0; i < plan.length; i++) if (avail(plan[i])) return plan[i];
    var cands = R.filter(function (r) { return avail(r.id) && r.id !== 'A6' && r.id !== 'F5a' && r.id !== 'D6' && r.id !== 'K5'; });
    cands.sort(function (a, b) { return (a.cost || 0) - (b.cost || 0); });
    return cands.length ? cands[0].id : null;
  }

  // ---------------------------------------------------------------- validation (greedy, priority ordered)
  function validate(engine, view, player, orders) {
    try { var r = engine.validateOrders(view, player, orders); return r || { ok: true, errors: [] }; }
    catch (e) { return { ok: false, errors: ['exception: ' + (e && e.message)] }; }
  }
  function emptyOrders() { return { actions: [], missileCmds: [], intercepts: [], builds: [], research: null, special: [] }; }
  function legalize(engine, view, player, orders) {
    var r = validate(engine, view, player, orders);
    if (r.ok) return orders;
    var out = emptyOrders();
    out.research = orders.research;
    if (!validate(engine, view, player, out).ok) out.research = null;
    var lists = ['intercepts', 'missileCmds', 'actions', 'special', 'builds'];
    lists.forEach(function (L) {
      (orders[L] || []).forEach(function (item) {
        out[L].push(item);
        if (!validate(engine, view, player, out).ok) out[L].pop();
      });
    });
    // TEL scoot without its launch, etc. — final check
    if (!validate(engine, view, player, out).ok) return emptyOrders();
    return out;
  }

  // ---------------------------------------------------------------- memory update
  function observe(ctx) {
    var mem = ctx.mem, turn = ctx.view.turn || 1;
    var doomDelta = ctx.doom - (mem.prevDoom || 0);
    var enInf = ctx.E.infamy || 0;
    // enemy launched last turn if doom went up more than our own spend (cooling would have lowered it)
    var newEnemyMissiles = ctx.enemyMissiles.filter(function (m) { return !mem.seenMissiles[m.id]; });
    var enemyLaunched = newEnemyMissiles.some(function (m) { return m.owner !== 'phantom'; }) || doomDelta > mem.myDoomLast + 0.5 || (mem.prevEnInf != null && enInf > mem.prevEnInf);
    if (turn > 1 && enemyLaunched) mem.lastEnemyLaunchTurn = turn - 1;
    var res = ctx.P.resolve;
    var myUnits = ctx.view.units.filter(function (u) { return u.owner === ctx.me; }).length;
    var unitDrop = mem.prevUnits != null ? mem.prevUnits - myUnits : 0;
    mem.prevUnits = myUnits;
    var enemyNuked = ctx.view.firstUse != null && ctx.view.firstUse.player !== ctx.me && ctx.view.firstUse !== ctx.me;
    if (enemyNuked && unitDrop >= 2 && enemyLaunched) mem.provoked = Math.min(4, mem.provoked + (unitDrop >= 4 ? 3 : 2)); // flexible response: answer tactical with tactical
    else if (mem.prevResolve != null && res < mem.prevResolve - 1 && enemyNuked) mem.provoked = Math.min(4, mem.provoked + (mem.prevResolve - res >= 5 ? 2 : 1));
    else if (turn - mem.lastEnemyLaunchTurn > 3) mem.provoked = Math.max(0, mem.provoked - 1);
    ctx.enemyMissiles.forEach(function (m) { mem.seenMissiles[m.id] = 1; });
  }
  function remember(ctx, orders) {
    var mem = ctx.mem;
    mem.lastTurn = ctx.view.turn || 1;
    mem.prevArsenal = ctx.enArsenal ? Object.assign({}, ctx.enArsenal) : null;
    mem.prevDoom = ctx.doom;
    mem.prevResolve = ctx.P.resolve;
    mem.prevEnInf = ctx.E.infamy || 0;
    mem.myDoomLast = ctx.plannedDoom;
  }

  // ---------------------------------------------------------------- main
  function planOrders(view, player, data, engine, opts) {
    data = data || ESC.data; engine = engine || ESC.engine;
    var mem = getMem(view, player, opts);
    var ctx = buildCtx(view, player, data, engine, mem);
    if (view.over) return emptyOrders();
    var orders = emptyOrders();
    try {
      observe(ctx);
      analyzeThreats(ctx);
      planIntercepts(ctx);
      planEvacuate(ctx);
      var headless = ctx.P.headless > 0;
      if (!headless) {
        planBombers(ctx);
        planStrategic(ctx);
        planTactical(ctx);
        planBluff(ctx);
      }
      planStanding(ctx);
      planGround(ctx);
      planOtherUnits(ctx);
      if (has(ctx.myDone, 'K5') && ctx.doc.name === 'hawk' && ctx.doom + ctx.plannedDoom < 35 && (ctx.E.resolve || 30) < 12) ctx.special.push({ type: 'raiseStakes' });
      planEconomy(ctx);
      orders.research = planResearch(ctx);
      orders.actions = ctx.actions; orders.builds = ctx.builds; orders.intercepts = ctx.intercepts;
      orders.missileCmds = ctx.missileCmds; orders.special = ctx.special;
    } catch (e) {
      if (ESC.ai && ESC.ai.debug) throw e;
      orders = emptyOrders();
    }
    orders = legalize(engine, view, player, orders);
    // track my ravens for signalling
    orders.actions.forEach(function (a) { if (a.type === 'launch') { var u = ctx.myUnits.filter(function (x) { return x.id === a.unit; })[0]; if (u && u.type === 'raven') mem.pendingRaven = view.turn; } });
    ctx.myMissiles.forEach(function (m) { if (m.kind === 'raven' && mem.ravenLaunchTurn[m.id] == null) mem.ravenLaunchTurn[m.id] = mem.pendingRaven || (view.turn - 1); });
    var planned = 0;
    orders.actions.forEach(function (a) {
      if (a.type === 'launch' || (a.type === 'fire' && a.nuclear)) {
        var u = ctx.myUnits.filter(function (x) { return x.id === a.unit; })[0];
        if (u) planned += doomCost(ctx, u.type === 'tel' || u.type === 'cannon' || u.type === 'crockett' || u.type === 'reaper' ? u.type : launchKind(u));
      }
    });
    ctx.plannedDoom = planned;
    remember(ctx, orders);
    ESC.ai.lastInfo = { player: player, doctrine: mem.doctrine, difficulty: mem.difficulty };
    return orders;
  }

  ESC.ai = {
    planOrders: planOrders,
    DOCTRINES: DOCTRINES,
    configure: function (player, cfg) { CONFIG[player] = Object.assign({}, CONFIG[player] || {}, cfg || {}); delete MEM[player]; },
    reset: function () { MEM = {}; CONFIG = {}; },
    doctrineOf: function (player) { return MEM[player] ? MEM[player].doctrine : null; },
    // Persist AI memory across processes (used by tools/play.js).
    exportState: function () { return JSON.parse(JSON.stringify({ MEM: MEM, CONFIG: CONFIG })); },
    importState: function (st) { MEM = (st && st.MEM) || {}; CONFIG = (st && st.CONFIG) || {}; },
    debug: false
  };

  if (typeof module !== 'undefined') module.exports = globalThis.ESC;
})();
