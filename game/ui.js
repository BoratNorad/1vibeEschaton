/* Eschaton — ui.js : presentation layer (board, panels, menus, animation). */
(function () {
'use strict';
var ESC = window.ESC = window.ESC || {};
var D = null, E = null;
var NS = 'http://www.w3.org/2000/svg';
var C = 40, PAD = 18;
var PN = ['Blue', 'Red'];
var COLS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
var SAVE_KEY = 'eschaton.save.v1', THEME_KEY = 'eschaton.theme';
var PAYS = ['W1', 'W2', 'W3', 'MIRV', 'DECOY'];
var KIND_NAME = { tel: 'TEL missile', spire: 'ICBM (Spire)', slbm: 'SLBM (Leviathan)', mirv: 'MIRV (Hydra)', raven: 'Raven bomber', fobs: 'Halo (FOBS)', kraken: 'Kraken torpedo' };
var DIRS8 = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];

var app = {
  screen: 'menu', state: null, hotseat: false, human: 0, ai: 1, current: 0,
  orders: { 0: null, 1: null }, view: null, boardView: null, phase: 'plan',
  sel: null, tgt: null, tab: 'cmd', replay: {}, showCov: false, lastClick: null,
  pageReturn: 'menu', endHidden: false
};
var anim = { running: false, skip: false, timers: [] };
var L = {};

/* ================= utilities ================= */
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
function W() { return (app.state && app.state.W) || (D && D.W) || 13; }
function H() { return (app.state && app.state.H) || (D && D.H) || 15; }
function MAXT() { return (D && D.MAX_TURNS) || 30; }
function cx(x) { return x * C + C / 2; }
function cy(y) { return y * C + C / 2; }
function cname(c) { return c ? (COLS[c[0]] || '?') + (c[1] + 1) : '?'; }
function cheb(a, b) { return Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])); }
function same(a, b) { return !!(a && b && a[0] === b[0] && a[1] === b[1]); }
function inB(x, y) { return x >= 0 && y >= 0 && x < W() && y < H(); }
function cellOf(v, x, y) { return (v && v.cells && v.cells[y * W() + x]) || {}; }
function uniq(a) { var o = []; a.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }
function arr(a) { return Array.isArray(a) ? a : []; }
function tryCall(fn, fb) { try { return fn(); } catch (e) { console.warn('[eschaton ui]', e); return fb; } }
function uName(t) { return (D && D.UNITS && D.UNITS[t] && D.UNITS[t].name) || t; }
function sName(t) { return (D && D.STRUCTS && D.STRUCTS[t] && D.STRUCTS[t].name) || t; }
function kName(k) { return KIND_NAME[k] || k || 'missile'; }
function hasTech(v, p, id) { var pl = v && v.players && v.players[p]; return !!(pl && pl.research && arr(pl.research.done).indexOf(id) >= 0); }
function colOf(owner, viewer) { if (owner === 0 || owner === 1) return owner; return 1 - (viewer == null ? app.current : viewer); }
function mid(x) { return x && typeof x === 'object' ? x.id : x; }
function cellArg(c) { return Array.isArray(c) && c.length >= 2 ? [c[0], c[1]] : null; }
function f1(n) { return Math.round(n * 10) / 10; }

function Reg() { this.fns = []; }
Reg.prototype.attr = function (fn) { return ' data-h="' + (this.fns.push(fn) - 1) + '"'; };
Reg.prototype.btn = function (label, fn, cls, dis, title) {
  return '<button class="btn ' + (cls || '') + '"' + this.attr(fn) + (dis ? ' disabled' : '') + (title ? ' title="' + esc(title) + '"' : '') + '>' + label + '</button>';
};
Reg.prototype.attach = function (root) {
  var self = this;
  root.onclick = function (e) {
    var b = e.target.closest && e.target.closest('[data-h]');
    if (!b || b.disabled || !root.contains(b)) return;
    var f = self.fns[+b.getAttribute('data-h')];
    if (f) { e.stopPropagation(); f(e, b); }
  };
};
var panelReg = new Reg(), modalReg = new Reg(), screenReg = new Reg(), topReg = new Reg(), toolReg = new Reg();

/* ================= views & engine wrappers ================= */
function makeView(state, p) {
  if (E && E.view) { var v = tryCall(function () { return E.view(state, p); }, null); if (v) return v; }
  return clone(state);
}
function refreshView() { if (app.state) app.view = makeView(app.state, app.current); app.boardView = app.view; }
function emptyOrders(p) {
  var pl = app.state && app.state.players && app.state.players[p];
  return { actions: [], missileCmds: [], intercepts: [], builds: [], research: (pl && pl.research && pl.research.current) || null, special: [] };
}
function ensureOrders(p) { if (!app.orders[p]) app.orders[p] = emptyOrders(p); return app.orders[p]; }
function ord() { return ensureOrders(app.current); }
function findUnit(id, v) { return arr((v || app.view || {}).units).find(function (u) { return u.id === id; }); }
function findStruct(id, v) { return arr((v || app.view || {}).structures).find(function (s) { return s.id === id; }); }
function findMissile(id, v) { return arr((v || app.view || {}).missiles).find(function (m) { return m.id === id; }); }
function unitActions(u) {
  var r = tryCall(function () { return E.unitActions(app.view, app.current, u.id); }, null);
  if (!Array.isArray(r)) r = tryCall(function () { return E.unitActions(app.state, app.current, u.id); }, []);
  return arr(r);
}
function buildOpts() {
  if (app._bo && app._bo.turn === app.view.turn && app._bo.p === app.current && app._bo.st === app.state) return app._bo.list;
  var r = tryCall(function () { return E.buildOptions(app.view, app.current); }, null);
  if (!Array.isArray(r)) r = tryCall(function () { return E.buildOptions(app.state, app.current); }, []);
  app._bo = { turn: app.view.turn, p: app.current, st: app.state, list: arr(r) };
  return app._bo.list;
}
function filterEv(events, state, p) {
  if (E && E.filterEvents) { var r = tryCall(function () { return E.filterEvents(events, state, p); }, null); if (Array.isArray(r)) return r; }
  var hide = {};
  return arr(events).filter(function (ev) {
    if (!ev) return false;
    if (ev.t === 'launch' && ev.owner !== p && (ev.kind === 'kraken' || ev.kind === 'fobs')) { hide[mid(ev.missile)] = 1; return false; }
    if ((ev.t === 'fly' || ev.t === 'intercept') && hide[mid(ev.missile)]) return false;
    return true;
  });
}

/* ================= glyphs ================= */
function pips(n, max, y) {
  n = Math.max(0, n | 0); var tot = Math.max(n, max | 0); if (!tot) return '';
  var s = '', w = tot * 5.2;
  for (var i = 0; i < tot; i++) s += '<circle cx="' + f1(-w / 2 + 2.6 + i * 5.2) + '" cy="' + y + '" r="1.9" class="pip' + (i < n ? ' on' : '') + '"/>';
  return s;
}
function trefoil(r1, r2) {
  var s = '';
  [-90, 30, 150].forEach(function (a) {
    var a1 = (a - 30) * Math.PI / 180, a2 = (a + 30) * Math.PI / 180;
    s += '<path fill="currentColor" d="M' + f1(r1 * Math.cos(a1)) + ' ' + f1(r1 * Math.sin(a1)) + 'L' + f1(r2 * Math.cos(a1)) + ' ' + f1(r2 * Math.sin(a1)) +
      'A' + r2 + ' ' + r2 + ' 0 0 1 ' + f1(r2 * Math.cos(a2)) + ' ' + f1(r2 * Math.sin(a2)) + 'L' + f1(r1 * Math.cos(a2)) + ' ' + f1(r1 * Math.sin(a2)) +
      'A' + r1 + ' ' + r1 + ' 0 0 0 ' + f1(r1 * Math.cos(a1)) + ' ' + f1(r1 * Math.sin(a1)) + 'Z"/>';
  });
  return s + '<circle r="' + (r1 * 0.6) + '" fill="currentColor"/>';
}
function star(cx0, cy0, ro, ri) {
  var d = '';
  for (var i = 0; i < 10; i++) {
    var r = i % 2 ? ri : ro, a = -Math.PI / 2 + i * Math.PI / 5;
    d += (i ? 'L' : 'M') + f1(cx0 + r * Math.cos(a)) + ' ' + f1(cy0 + r * Math.sin(a));
  }
  return d + 'Z';
}
var BOX = '<rect class="gc" x="-13" y="-9" width="26" height="18" rx="1.5"/>';
var BOMBER = 'M0 -13L2 -4L14 6V8.5L2 3.5L1.2 9.5L5 12.5V13.5H-5V12.5L-1.2 9.5L-2 3.5L-14 8.5V6L-2 -4Z';
var GU = {
  division: function () { return BOX + '<path class="gs" d="M-13 -9L13 9M13 -9L-13 9"/>'; },
  recon: function () { return BOX + '<path class="gs" d="M-13 9L13 -9"/><circle cx="-6" cy="-3" r="2" fill="currentColor"/>'; },
  crockett: function (o) { return '<rect class="gc" x="-11" y="-6" width="22" height="13" rx="1.5"/><path d="M-8 4L6 -3" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="7.5" cy="-3.6" r="3.2" fill="currentColor"/>' + (o.spent ? '<path class="gk" stroke-width="1.6" d="M-12 9L12 -9"/>' : ''); },
  cannon: function (o) { return '<path d="M-13 9H11" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M-5 3L13 -12" stroke="currentColor" stroke-width="4.6" stroke-linecap="round"/><circle cx="-4" cy="3.5" r="5.6" class="gc"/><circle cx="-4" cy="3.5" r="1.7" fill="currentColor"/>' + (o.shell ? '<circle cx="9" cy="5" r="3.6" class="shell"/>' : ''); },
  tel: function () { return '<path d="M-11 -1L8 -10" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/><path d="M8 -12.5L14 -12.2L10.4 -7.3Z" fill="currentColor"/><rect class="gc" x="-14" y="0" width="28" height="7" rx="1.5"/><circle cx="-9" cy="10" r="2.5" fill="currentColor"/><circle cx="0" cy="10" r="2.5" fill="currentColor"/><circle cx="9" cy="10" r="2.5" fill="currentColor"/>'; },
  sapper: function () { return BOX + '<path class="gs" d="M-7 5V-3H7V5M0 -3V5"/>'; },
  reaper: function () { return BOX + '<g transform="scale(.95)">' + trefoil(2.6, 7.6) + '</g>'; },
  genie: function () { return '<path d="M0 -13L10 9L0 4.5L-10 9Z" fill="currentColor"/><path d="M0 -10V3" class="gs" style="stroke:var(--chip)" stroke-width="1.2"/><circle cx="0" cy="10.5" r="1.8" fill="currentColor"/>'; },
  spire: function (o) { return '<circle r="13.5" class="gc" stroke-width="2.8"/><circle r="9.8" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 2"/><path d="M0 -9.5L3 -4.5V5.5L5.2 8.8H-5.2L-3 5.5V-4.5Z" fill="currentColor"/>' + reloadMark(o); },
  hydra: function (o) { var s = '<circle r="13.5" class="gc" stroke-width="2.8"/><circle r="9.8" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 2"/>'; [[-5, 1], [0, -3], [5, 1]].forEach(function (p) { s += '<path fill="currentColor" d="M' + p[0] + ' ' + (p[1] - 5) + 'l2.4 3.6v7.4h-4.8v-7.4z"/>'; }); return s + reloadMark(o); },
  leviathan: function () { return '<path d="M-15 2Q-15 -3.4 -9 -3.4H10Q16 -3.4 16 1Q16 5.2 10 5.2H-9Q-15 5.2 -15 2Z" fill="currentColor"/><path d="M-4 -3.4V-9H4.5L5.5 -3.4Z" fill="currentColor"/><path d="M-16 -2L-13 2L-16 6" class="gs" stroke-width="1.4"/><circle cx="8" cy="1" r="1.2" class="chipf"/><circle cx="3" cy="1" r="1.2" class="chipf"/>'; },
  raven: function () { return '<path d="' + BOMBER + '" fill="currentColor"/>'; },
  kraken: function () { return '<path d="M-14 0Q-14 -4.5 -9 -4.5H9L15 0L9 4.5H-9Q-14 4.5 -14 0Z" fill="currentColor"/><path d="M-12 -4.5L-15 -8M-12 4.5L-15 8" class="gs"/><g transform="translate(1 0) scale(.42)" style="color:var(--chip)">' + trefoil(2.6, 8) + '</g>'; },
  _unknown: function () { return BOX + '<text y="4" text-anchor="middle" font-size="11" fill="currentColor">?</text>'; }
};
function reloadMark(o) { return o && o.reload > 0 ? '<circle cx="10" cy="-10" r="5" fill="var(--doom)"/><text x="10" y="-7.2" font-size="8" font-weight="700" text-anchor="middle" fill="#1a0d04">' + o.reload + '</text>' : ''; }
var GS = {
  capital: function () { return '<rect x="-13" y="5" width="26" height="6" fill="currentColor"/><path d="M-10.5 5A10.5 9.5 0 0 1 10.5 5Z" fill="currentColor"/><path d="M-6 5V1M0 5V0M6 5V1" stroke="var(--chip)" stroke-width="1.4"/><rect x="-0.9" y="-9" width="1.8" height="5" fill="currentColor"/><path d="' + star(0, -11.5, 4.6, 2) + '" class="gc" stroke-width="1.3"/>'; },
  city: function (o) {
    var pop = o.pop != null ? o.pop : (o.hp || 0), n = Math.max(0, Math.min(6, pop | 0));
    if (n === 0) return '<path d="M-12 10L-8 5L-4 8L0 3L5 7L9 4L12 10Z" fill="currentColor" opacity=".55"/><path d="M-12 10H12" class="gs"/>';
    var hs = [12, 18, 9, 15, 20, 11], bw = 4.6, gap = 0.9, tot = n * (bw + gap) - gap, s = '';
    for (var i = 0; i < n; i++) {
      var x = -tot / 2 + i * (bw + gap), hh = hs[i];
      s += '<rect x="' + f1(x) + '" y="' + (10 - hh) + '" width="' + bw + '" height="' + hh + '" fill="currentColor"/>';
      for (var wy = 12 - hh; wy < 7; wy += 4) s += '<rect x="' + f1(x + 1.6) + '" y="' + wy + '" width="1.4" height="1.6" class="chipf"/>';
    }
    return s + '<path d="M-14 10H14" class="gs" stroke-width="1.4"/>';
  },
  industry: function (o) { return '<path d="M-13 10V-1L-6 -6.5V-1L1 -6.5V-1L8 -6.5V10Z" fill="currentColor"/><rect x="9" y="-12" width="4" height="22" fill="currentColor"/>' + hpPips(o); },
  lab: function (o) { return '<path d="M-3.5 -12H3.5M-2.5 -12V-3L-11 10H11L2.5 -3V-12" class="gc"/><path d="M-7.6 5H7.6L11 10H-11Z" fill="currentColor"/><circle cx="-1" cy="1" r="1.3" fill="currentColor"/>' + hpPips(o); },
  reactor: function (o) { return '<path d="M-11 10Q-5 0 -8 -9H8Q5 0 11 10Z" fill="currentColor"/><path d="M-4 -12Q0 -15 4 -12" class="gs"/><circle cy="2" r="3" class="chipf"/><circle cy="2" r="1.2" fill="currentColor"/>' + hpPips(o); },
  airbase: function () { return '<g transform="rotate(35)"><rect x="-3.6" y="-14" width="7.2" height="28" fill="currentColor"/><path d="M0 -11V11" class="dash"/></g><g transform="rotate(-35)"><rect x="-3" y="-11" width="6" height="22" fill="currentColor"/></g>'; },
  abm: function (o) { return '<path d="M-12 -5A12 10 0 0 0 12 -5Z" fill="currentColor"/><path d="M0 1V7M-6 8H6" class="gs" stroke-width="2.4"/><path d="M0 -5L5 -12" class="gs"/><circle cx="5" cy="-12" r="1.9" fill="currentColor"/>' + pips(o.charges, o.maxCharges || 2, 13); },
  sam: function (o) { return '<path d="M-11 7H11" class="gs" stroke-width="3"/><path d="M-7 5L3 -10M-1 5L9 -10" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M3 -10l-1.6 -3 3.3 1zM9 -10l-1.6 -3 3.3 1z" fill="currentColor"/>' + pips(o.charges, o.maxCharges || 2, 13); },
  radar: function () { return '<path d="M0 0L0 -13A13 13 0 0 1 11.3 -6.5Z" fill="currentColor" opacity=".3"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="5s" repeatCount="indefinite"/></path><path d="M0 10V-2M-7 10H7" class="gs" stroke-width="2.4"/><path d="M-9 -7A9.5 7 0 0 0 8 -1" class="gs" stroke-width="2.8"/><circle cx="-1" cy="-4" r="1.9" fill="currentColor"/>'; }
};
function hpPips(o) { return o && o.maxHp && o.hp < o.maxHp ? pips(o.hp, o.maxHp, 15) : ''; }
function glyphInner(kind, type, o) {
  var fn = (kind === 'struct' ? GS : GU)[type] || GU._unknown;
  return tryCall(function () { return fn(o || {}); }, GU._unknown());
}
function glyphAt(kind, type, X, Y, owner, o, sc) {
  o = o || {};
  var cls = 'pc own' + (owner === 0 || owner === 1 ? owner : 'N') + (o.disabled > 0 ? ' dis' : '') + (o.hidden ? ' hid' : '');
  return '<g class="' + cls + '" transform="translate(' + f1(X) + ' ' + f1(Y) + ')' + (sc && sc !== 1 ? ' scale(' + sc + ')' : '') + '">' + glyphInner(kind, type, o) + '</g>';
}
function iconSVG(kind, type, owner, o, cls) {
  return '<svg class="ico ' + (cls || '') + '" viewBox="-18 -18 36 36"><g class="own' + (owner === 0 || owner === 1 ? owner : 'N') + '">' + glyphInner(kind, type, o || {}) + '</g></svg>';
}
function missileGlyph(kind, dir, enemyUnknown) {
  var ang = dir ? Math.atan2(dir[1], dir[0]) * 180 / Math.PI : -90;
  if (kind === 'raven') return '<g transform="rotate(' + f1(ang + 90) + ') scale(.72)"><path d="' + BOMBER + '" fill="currentColor" stroke="var(--chip)" stroke-width="1.2"/></g>';
  if (kind === 'kraken') return '<g transform="rotate(' + f1(ang) + ') scale(.7)">' + GU.kraken() + '</g>';
  return '<circle r="9.5" class="tok"' + (kind === 'mirv' ? ' stroke-width="3"' : '') + '/><g transform="rotate(' + f1(ang) + ')"><path d="M8 0L3 -3H-5L-7.5 -5.5V5.5L-5 3H3Z" fill="currentColor"/></g>';
}

/* ================= board drawing ================= */
function defsSVG() {
  var pat = function (id, w, sw, cross) {
    return '<pattern id="' + id + '" width="' + w + '" height="' + w + '" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + w + '" class="hatch" stroke-width="' + sw + '"/>' + (cross ? '<line x1="0" y1="' + (w / 2) + '" x2="' + w + '" y2="' + (w / 2) + '" class="hatch" stroke-width="' + sw + '"/>' : '') + '</pattern>';
  };
  var mk = function (id, cls) { return '<marker id="' + id + '" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" class="' + cls + '"/></marker>'; };
  return '<defs>' + pat('fo1', 9, 1.2) + pat('fo2', 6, 1.6) + pat('fo3', 4, 2) + pat('foS', 6, 1.6, true) + mk('arr0', 'mk0') + mk('arr1', 'mk1') + '</defs>';
}
function craterSVG(x, y, t) {
  var X = cx(x), Y = cy(y), rays = '';
  for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4 + 0.3; rays += 'M' + f1(X + 9 * Math.cos(a)) + ' ' + f1(Y + 9 * Math.sin(a)) + 'L' + f1(X + (15 + (i % 3) * 2) * Math.cos(a)) + ' ' + f1(Y + (15 + (i % 3) * 2) * Math.sin(a)); }
  return '<circle cx="' + X + '" cy="' + Y + '" r="13" class="cr-rim"/><circle cx="' + X + '" cy="' + Y + '" r="8.5" class="cr-pit"/><path d="' + rays + '" class="cr-ray"/>' + (t ? '<text class="cr-t" x="' + (X + 11) + '" y="' + (Y + 17) + '">' + t + '</text>' : '');
}
function drawCells(v, prev) {
  var s = '', w = W(), h = H(), x, y;
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    var c = cellOf(v, x, y), sea = c.terrain === 'sea' || (!c.terrain && D && arr(D.SEA_COLS).indexOf(x) >= 0);
    s += '<rect class="cell ' + (sea ? 'sea' : 'land') + '" x="' + x * C + '" y="' + y * C + '" width="' + C + '" height="' + C + '"/>';
    if (sea) s += '<path class="wave" d="M' + (x * C + 9) + ' ' + (y * C + 16) + 'q4 -3 8 0t8 0M' + (x * C + 15) + ' ' + (y * C + 27) + 'q4 -3 8 0t8 0"/>';
    if (c.owner === 0 || c.owner === 1) s += '<rect class="terr t' + c.owner + '" x="' + x * C + '" y="' + y * C + '" width="' + C + '" height="' + C + '"/>';
  }
  var fy = Math.floor(h / 2);
  s += '<rect class="front" x="0" y="' + fy * C + '" width="' + w * C + '" height="' + C + '"/>';
  s += '<path class="frontline" d="M0 ' + fy * C + 'H' + w * C + 'M0 ' + (fy + 1) * C + 'H' + w * C + '"/>';
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    var cc = cellOf(v, x, y), lv = Math.max(0, Math.min(3, cc.fallout | 0));
    if (lv > 0) {
      var pl = prev ? (cellOf(prev, x, y).fallout | 0) : lv, nw = lv > pl ? ' fo-new' : '';
      s += '<g class="' + nw + '"><rect class="fo-tint l' + lv + '" x="' + x * C + '" y="' + y * C + '" width="' + C + '" height="' + C + '"/><rect fill="url(#' + (cc.salted ? 'foS' : 'fo' + lv) + ')" x="' + x * C + '" y="' + y * C + '" width="' + C + '" height="' + C + '"/></g>';
    } else if (cc.salted) s += '<rect fill="url(#foS)" opacity=".5" x="' + x * C + '" y="' + y * C + '" width="' + C + '" height="' + C + '"/>';
    if (cc.crater > 0) s += craterSVG(x, y, cc.crater);
  }
  var g = '';
  for (x = 1; x < w; x++) g += 'M' + x * C + ' 0V' + h * C;
  for (y = 1; y < h; y++) g += 'M0 ' + y * C + 'H' + w * C;
  s += '<path class="gridl" d="' + g + '"/><rect class="border" x="0" y="0" width="' + w * C + '" height="' + h * C + '"/>';
  for (x = 0; x < w; x++) s += '<text class="clabel" x="' + cx(x) + '" y="-6">' + COLS[x] + '</text>';
  for (y = 0; y < h; y++) s += '<text class="clabel" x="-9" y="' + (cy(y) + 3) + '">' + (y + 1) + '</text>';
  return s;
}
function hasOrder(uid) { return arr(ord().actions).some(function (a) { return a.unit === uid; }); }
function drawPieces(v, o) {
  var s = '', p = app.current, occ = {}, cnt = {};
  arr(v.structures).forEach(function (st) {
    occ[st.x + ',' + st.y] = 1;
    s += glyphAt('struct', st.type, cx(st.x), cy(st.y), st.owner, st, 1);
    if (st.type === 'city' || st.type === 'capital') s += '<text class="glbl" x="' + (cx(st.x) + 13) + '" y="' + (cy(st.y) - 9) + '">' + (st.type === 'city' ? (st.pop != null ? st.pop : st.hp) : st.hp) + '</text>';
  });
  arr(v.units).forEach(function (u) {
    if (u.hp != null && u.hp <= 0) return;
    var k = u.x + ',' + u.y, n = cnt[k] = (cnt[k] || 0) + 1, X = cx(u.x), Y = cy(u.y), sc = 1;
    if (occ[k] || n > 1) { sc = 0.6; X += (n % 2 ? 8 : -8); Y += 8; s += '<circle class="plate" cx="' + X + '" cy="' + Y + '" r="10.5"/>'; }
    s += glyphAt('unit', u.type, X, Y, u.owner, u, sc);
    if (!o.noOrders && u.owner === p && hasOrder(u.id)) s += '<circle class="obadge own' + p + '" cx="' + (cx(u.x) + 15) + '" cy="' + (cy(u.y) - 15) + '" r="3.4"/>';
    if (u.owner === p && u.standing) s += '<text class="lowb" x="' + (cx(u.x) - 18) + '" y="' + (cy(u.y) - 11) + '">' + (u.standing.trigger === 'rideout' ? 'R/O' : 'LoW') + '</text>';
  });
  arr(v.charges).forEach(function (c) {
    var X = cx(c.x) - 12, Y = cy(c.y) + 12;
    s += '<g class="own' + colOf(c.owner) + '"><path class="chg" d="M' + X + ' ' + (Y - 7) + 'l7 7l-7 7l-7 -7z"/><text class="chgt" x="' + X + '" y="' + (Y + 3) + '">' + (c.timer != null ? c.timer : '?') + '</text></g>';
  });
  return s;
}
function laneToEdge(x, y, d) {
  var pts = [[x, y]], k = 0;
  while (d && (d[0] || d[1]) && k < 40) { x += d[0]; y += d[1]; if (!inB(x, y)) break; pts.push([x, y]); k++; }
  return pts;
}
function polyPts(cells) { return cells.map(function (c) { return f1(cx(c[0])) + ',' + f1(cy(c[1])); }).join(' '); }
function etaOf(m) { if (!m.target || !m.speed) return null; return Math.max(1, Math.ceil(cheb([m.x, m.y], m.target) / m.speed)); }
function xMark(c, r) { var X = cx(c[0]), Y = cy(c[1]); return '<path class="tgx" d="M' + (X - r) + ' ' + (Y - r) + 'L' + (X + r) + ' ' + (Y + r) + 'M' + (X + r) + ' ' + (Y - r) + 'L' + (X - r) + ' ' + (Y + r) + '"/>'; }
function drawMissiles(v) {
  var lanes = '', zones = '', toks = '', p = app.current;
  arr(v.missiles).forEach(function (m) {
    var own = m.owner === p, col = colOf(m.owner);
    var g = '<g class="own' + col + '">';
    if (m.dir) g += '<polyline class="lane" points="' + polyPts(laneToEdge(m.x, m.y, m.dir)) + '"/>';
    else if (arr(m.path).length) g += '<polyline class="lane" points="' + polyPts([[m.x, m.y]].concat(m.path)) + '"/>';
    if (own && m.target) {
      g += '<polyline class="lane fly" points="' + polyPts([[m.x, m.y], m.target]) + '"/>' + xMark(m.target, 7);
      var eta = etaOf(m);
      var flip = m.target[0] >= W() - 3;
      g += '<text class="eta" text-anchor="' + (flip ? 'end' : 'start') + '" x="' + (cx(m.target[0]) + (flip ? -9 : 9)) + '" y="' + (cy(m.target[1]) - 8) + '">' + esc((m.payload || '') + (eta ? ' ETA ' + eta : '')) + '</text>';
      arr(m.mirvSplit).forEach(function (c) { g += xMark(c, 4); });
    }
    lanes += g + '</g>';
    if (!own && arr(m.zone).length) m.zone.forEach(function (c) { zones += '<rect class="zone z' + col + '" x="' + (c[0] * C + 2) + '" y="' + (c[1] * C + 2) + '" width="' + (C - 4) + '" height="' + (C - 4) + '" rx="4"/>'; });
    var t = '<g class="own' + col + '" transform="translate(' + cx(m.x) + ' ' + cy(m.y) + ')">' + missileGlyph(m.kind, m.dir);
    if (!own) t += '<text class="qmark" x="11" y="-7">?</text>';
    if (m.real === true || m.real === false) t += '<rect class="rtagbg" x="-17" y="10" width="34" height="11" rx="2"/><text class="rtag" x="0" y="18.5">' + (m.real ? 'REAL' : 'DECOY') + '</text>';
    toks += t + '</g>';
  });
  return { lanes: lanes, zones: zones, toks: toks };
}
function arrowLine(a, b, cls, col, shorten) {
  var x1 = cx(a[0]), y1 = cy(a[1]), x2 = cx(b[0]), y2 = cy(b[1]), dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, s = shorten == null ? 12 : shorten;
  x1 += dx / len * s * 0.6; y1 += dy / len * s * 0.6; x2 -= dx / len * s; y2 -= dy / len * s;
  return '<path class="ord ' + cls + '" d="M' + f1(x1) + ' ' + f1(y1) + 'L' + f1(x2) + ' ' + f1(y2) + '" marker-end="url(#arr' + col + ')"/>';
}
function drawOrders(v) {
  var o = ord(), p = app.current, s = '<g class="own' + p + '">';
  arr(o.actions).forEach(function (a) {
    var u = findUnit(a.unit); if (!u) return;
    var from = [u.x, u.y], to = cellArg(a.to), tg = cellArg(a.target), at = cellArg(a.at);
    switch (a.type) {
      case 'move': case 'moveSea': if (to) s += arrowLine(from, to, '', p); break;
      case 'scoot': if (to) s += arrowLine(from, to, 'st', p); break;
      case 'attack': if (to) s += arrowLine(from, to, 'atk', p); break;
      case 'launch':
        if (tg) { s += arrowLine(from, tg, 'ln', p, 10) + xMark(tg, 8) + '<text class="otxt" x="' + (cx(tg[0]) + 10) + '" y="' + (cy(tg[1]) + 16) + '">' + esc((a.payload || '') + (a.mode === 'fobs' ? ' FOBS' : '')) + '</text>'; arr(a.mirvSplit).forEach(function (c) { s += xMark(c, 4); }); }
        break;
      case 'fire': if (tg) s += arrowLine(from, tg, a.nuclear ? 'atk ln' : 'ln', p) + '<circle class="ord" cx="' + cx(tg[0]) + '" cy="' + cy(tg[1]) + '" r="' + (a.nuclear ? 13 : 8) + '"/>'; break;
      case 'standing': if (tg) s += arrowLine(from, tg, 'st', p) + '<rect class="ord st" x="' + (tg[0] * C + 4) + '" y="' + (tg[1] * C + 4) + '" width="' + (C - 8) + '" height="' + (C - 8) + '" rx="5"/><text class="otxt" x="' + (tg[0] * C + 2) + '" y="' + (tg[1] * C - 2) + '">LoW ' + esc(a.payload || '') + '</text>'; break;
      case 'patrol': if (at) s += arrowLine(from, at, 'st', p) + '<circle class="ord st" cx="' + cx(at[0]) + '" cy="' + cy(at[1]) + '" r="16"/>'; break;
      default: s += '<text class="otxt" x="' + (cx(u.x) - 18) + '" y="' + (cy(u.y) + 19) + '">' + esc(a.type === 'plant' ? 'PLANT ' + (a.timer || '') : a.type === 'loadShell' ? 'LOAD ' + (a.payload || '') : a.type === 'clearStanding' ? 'CLR' : a.type) + '</text>';
    }
  });
  arr(o.builds).forEach(function (b) {
    var at = cellArg(b.at); if (!at) return;
    s += '<g class="bghost">' + glyphAt(b.kind === 'struct' ? 'struct' : 'unit', b.type, cx(at[0]), cy(at[1]), p, { pop: 1, charges: 0 }, 0.85) + '</g><text class="otxt" x="' + (at[0] * C + 2) + '" y="' + (at[1] * C + 10) + '">BUILD</text>';
  });
  arr(o.intercepts).forEach(function (ic) {
    var st = findStruct(ic.struct), m = findMissile(ic.missile); if (!st || !m) return;
    s += arrowLine([st.x, st.y], [m.x, m.y], 'ic', p, 10);
  });
  arr(o.missileCmds).forEach(function (mc) {
    var m = findMissile(mc.missile); if (!m) return;
    if (mc.type === 'retarget' && cellArg(mc.target)) s += arrowLine([m.x, m.y], mc.target, 'ln', p) + xMark(mc.target, 7);
    if (mc.type === 'split') arr(mc.cells).forEach(function (c) { s += xMark(c, 4); });
    s += '<text class="otxt" x="' + (cx(m.x) - 16) + '" y="' + (cy(m.y) + 22) + '">' + (mc.type === 'recall' ? 'RECALL' : mc.type === 'split' ? 'SPLIT' : 'RETARGET') + '</text>';
  });
  arr(o.special).forEach(function (sp) {
    if (sp.type === 'evacuate') { var c = findStruct(sp.city); if (c) s += '<text class="otxt" x="' + (c.x * C + 1) + '" y="' + (c.y * C + 38) + '">EVAC</text>'; }
  });
  return s + '</g>';
}
function sqRect(c, r, cls, col) {
  var x0 = Math.max(0, c[0] - r), y0 = Math.max(0, c[1] - r), x1 = Math.min(W() - 1, c[0] + r), y1 = Math.min(H() - 1, c[1] + r);
  return '<rect class="' + cls + (col != null ? ' own' + col : '') + '" x="' + (x0 * C + 2) + '" y="' + (y0 * C + 2) + '" width="' + ((x1 - x0 + 1) * C - 4) + '" height="' + ((y1 - y0 + 1) * C - 4) + '" rx="8"/>';
}
function radarR(v, owner) { return 4 + (hasTech(v, owner, 'A1') ? 2 : 0); }
function structRadius(v, st) { if (st.type === 'radar') return radarR(v, st.owner); if (st.type === 'abm' || st.type === 'sam') return 2; if (st.type === 'capital') return 1; return 0; }
function drawCoverage(v) {
  var s = '', p = app.current;
  arr(v.structures).forEach(function (st) {
    if (st.owner !== p || st.disabled > 0) return;
    if (st.type === 'radar' || st.type === 'capital') s += sqRect([st.x, st.y], structRadius(v, st), 'cov-r', p);
    if (st.type === 'abm' || st.type === 'sam') s += sqRect([st.x, st.y], 2, 'cov-a', p);
  });
  return s;
}
function drawHL(v) {
  var s = '';
  if (app.tgt) {
    arr(app.tgt.cells).forEach(function (c) { s += '<rect class="tcell" x="' + (c[0] * C + 1.5) + '" y="' + (c[1] * C + 1.5) + '" width="' + (C - 3) + '" height="' + (C - 3) + '" rx="3"/>'; });
    arr(app.tgt.marks).forEach(function (c, i) { s += '<circle class="mmark" cx="' + cx(c[0]) + '" cy="' + cy(c[1]) + '" r="' + (8 + i * 3) + '"/>'; });
  }
  var so = selObj();
  if (so) s += '<rect class="selring" x="' + (so.x * C + 1) + '" y="' + (so.y * C + 1) + '" width="' + (C - 2) + '" height="' + (C - 2) + '" rx="4"/>';
  return s;
}
function renderBoard(v, o) {
  o = o || {};
  if (!v) return;
  app.boardView = v;
  L.cells.innerHTML = drawCells(v, o.prev);
  L.cov.innerHTML = (app.showCov && !o.noOrders) ? drawCoverage(v) : '';
  var mm = o.noMissiles ? { lanes: '', zones: '', toks: '' } : drawMissiles(v);
  L.zone.innerHTML = mm.zones;
  L.lanes.innerHTML = mm.lanes;
  L.pieces.innerHTML = drawPieces(v, o);
  L.missiles.innerHTML = mm.toks;
  L.orders.innerHTML = o.noOrders ? '' : drawOrders(v);
  L.hl.innerHTML = o.noOrders ? '' : drawHL(v);
  $('board').classList.toggle('ruin', !!o.ruin);
}
function renderTools() {
  var R = toolReg = new Reg(), s = '';
  if (anim.running) s = R.btn('Skip animation (Space)', skipAnim, 'sm') + '<span class="hint">Resolving turn&hellip;</span>';
  else if (app.screen === 'game' || app.screen === 'end') {
    s = R.btn('Coverage', function () { app.showCov = !app.showCov; renderTools(); renderBoard(app.boardView, app.screen === 'end' ? { noOrders: true, ruin: app.state && app.state.winner === 'eschaton' } : {}); }, 'sm' + (app.showCov ? ' on' : ''), false, 'Show your radar and interceptor coverage');
    s += '<span class="hint">' + (app.tgt ? esc(app.tgt.label) + ' &middot; click a highlighted cell, Esc to cancel' : app.screen === 'end' ? 'Game over. Hover pieces to inspect the final board.' : 'Click a piece to command it. Hover for details.') + '</span>';
  }
  $('boardTools').innerHTML = s; R.attach($('boardTools'));
}

/* ================= top bar ================= */
function doomLabel(d) { return d >= 75 ? 'Midnight Hour' : d >= 50 ? 'The Brink' : d >= 25 ? 'Tension' : 'Quiet'; }
function windArrow(d, nx) {
  if (!d || (!d[0] && !d[1])) return '<svg viewBox="-11 -11 22 22" class="' + (nx ? 'nx' : '') + '"><circle r="3" fill="currentColor"/></svg>';
  var a = Math.atan2(d[1], d[0]) * 180 / Math.PI;
  return '<svg viewBox="-11 -11 22 22" class="' + (nx ? 'nx' : '') + '"><circle r="10" fill="none" stroke="currentColor" stroke-opacity=".25"/><g transform="rotate(' + f1(a) + ')"><path d="M-7 0H4" stroke="currentColor" stroke-width="2.2"/><path d="M8 0L2 -4.5V4.5Z" fill="currentColor"/></g></svg>';
}
function arsenalStr(a) {
  if (!a) return '<span>Arsenal hidden (Madman)</span>';
  return PAYS.map(function (k) { return '<span><i>' + (k === 'DECOY' ? 'DCY' : k) + '</i>' + (a[k] | 0) + '</span>'; }).join('');
}
function playerBlock(v, q, own, full) {
  var pl = (v.players || [])[q] || {};
  var you = !app.hotseat && q === app.human ? ' (you)' : (app.hotseat && own ? ' (orders)' : '');
  var s = '<div class="pb own' + q + '"><div class="pbh">' + PN[q].toUpperCase() + you + (pl.headless > 0 ? '<span class="tag-hl">HEADLESS</span>' : '') + '</div>';
  s += '<div class="pbs"><span title="Resolve: at 0 you surrender"><i>RES</i>' + (pl.resolve != null ? pl.resolve : '?') + '</span><span title="Infamy: subtracted from final score"><i>INF</i>' + (pl.infamy | 0) + '</span>';
  if (own || full) s += '<span title="Industry points"><i>IP</i>' + (pl.ip | 0) + '</span><span title="Research points"><i>RP</i>' + (pl.rp | 0) + '</span><span title="Fissile material"><i>FIS</i>' + (pl.fissile | 0) + '</span>';
  s += '</div><div class="pba">' + arsenalStr(pl.arsenal) + '</div></div>';
  return s;
}
function renderTop(v) {
  var R = topReg = new Reg(), p = app.current, d = Math.max(0, Math.min(100, (v && v.doom) | 0)), full = app.screen === 'end';
  var s = '<div class="brand">ESCHATON</div>';
  if (v && app.screen !== 'menu') {
    s += '<div class="doom' + (d >= 75 ? ' mid' : d >= 50 ? ' brink' : '') + '" id="doomBox" title="Shared Doom track. 50 The Brink (phantom contacts), 75 Midnight Hour (panic), 100 ESCHATON: both lose."><div class="dtop"><span class="dl">DOOM</span><b id="doomVal">' + d + '</b><span class="dlab" id="doomLab">' + doomLabel(d) + '</span></div><div class="dtrack"><div class="dfill" id="doomFill" style="width:' + d + '%"></div><i class="m50"></i><i class="m75"></i></div></div>';
    s += '<div class="tb-turn"><span>TURN</span><b>' + (v.turn || 1) + '</b>/' + MAXT() + '</div>';
    s += '<div class="tb-wind" title="Wind: fallout drifts this way. Current and next turn."><span>WIND</span>' + windArrow(v.wind && v.wind.dir) + '<span>NEXT</span>' + windArrow(v.wind && v.wind.next, true) + '</div>';
    s += playerBlock(v, p, true, full) + playerBlock(v, 1 - p, false, full);
  }
  s += '<div class="tb-btns">' + R.btn('Rules', function () { showHowTo(app.screen); }, 'sm ghost') + R.btn(themeLabel(), cycleTheme, 'sm ghost', false, 'Toggle light / dark') + (app.screen !== 'menu' ? R.btn('Menu', confirmMenu, 'sm ghost') : '') + '</div>';
  $('topbar').innerHTML = s; R.attach($('topbar'));
}
function setDoom(val) {
  var d = Math.max(0, Math.min(100, val | 0));
  if ($('doomVal')) $('doomVal').textContent = d;
  if ($('doomFill')) $('doomFill').style.width = d + '%';
  if ($('doomLab')) $('doomLab').textContent = doomLabel(d);
  var b = $('doomBox'); if (b) { b.classList.toggle('brink', d >= 50 && d < 75); b.classList.toggle('mid', d >= 75); }
}
function themeLabel() { var t = document.documentElement.getAttribute('data-theme'); return t === 'dark' ? 'Dark' : t === 'light' ? 'Light' : 'Auto'; }
function cycleTheme() {
  var t = document.documentElement.getAttribute('data-theme'), n = !t ? 'light' : t === 'light' ? 'dark' : null;
  if (n) document.documentElement.setAttribute('data-theme', n); else document.documentElement.removeAttribute('data-theme');
  try { if (n) localStorage.setItem(THEME_KEY, n); else localStorage.removeItem(THEME_KEY); } catch (e) {}
  renderTop(app.screen === 'menu' ? null : app.boardView);
}

/* ================= selection & targeting ================= */
function selObj() {
  if (!app.sel || !app.view) return null;
  if (app.sel.kind === 'unit') return findUnit(app.sel.id);
  if (app.sel.kind === 'struct') return findStruct(app.sel.id);
  if (app.sel.kind === 'missile') return findMissile(app.sel.id);
  return null;
}
function itemsAt(v, x, y) {
  var p = app.current, l = [];
  arr(v.units).forEach(function (u) { if (u.x === x && u.y === y) l.push({ kind: 'unit', id: u.id, own: u.owner === p, o: 0 }); });
  arr(v.missiles).forEach(function (m) { if (m.x === x && m.y === y) l.push({ kind: 'missile', id: m.id, own: m.owner === p, o: 1 }); });
  arr(v.structures).forEach(function (s) { if (s.x === x && s.y === y) l.push({ kind: 'struct', id: s.id, own: s.owner === p, o: 2 }); });
  l.sort(function (a, b) { return (b.own - a.own) || (a.o - b.o); });
  return l;
}
function startTarget(t) { app.tgt = t; app.tab = 'cmd'; renderPlan(); }
function cancelTarget() { if (!app.tgt) return; app.tgt = null; renderPlan(); }
function evtCell(e) {
  var svg = $('board'), m = svg.getScreenCTM(); if (!m) return null;
  var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
  var q = pt.matrixTransform(m.inverse()), x = Math.floor(q.x / C), y = Math.floor(q.y / C);
  return inB(x, y) ? [x, y] : null;
}
function onBoardClick(e) {
  if (anim.running) { skipAnim(); return; }
  if (app.screen !== 'game' || app.phase !== 'plan' || !app.view) return;
  var c = evtCell(e); if (!c) return;
  if (app.tgt) {
    var t = app.tgt;
    if (arr(t.cells).some(function (d) { return same(d, c); })) {
      var keep = tryCall(function () { return t.onPick(c[0], c[1]); }, false);
      if (!keep && app.tgt === t) app.tgt = null;
      renderPlan(); return;
    }
    app.tgt = null;
  }
  var items = itemsAt(app.view, c[0], c[1]);
  if (!items.length) { app.sel = null; renderPlan(); return; }
  var idx = 0;
  if (app.sel && same(app.lastClick, c)) {
    var cur = items.findIndex(function (it) { return it.kind === app.sel.kind && it.id === app.sel.id; });
    if (cur >= 0) idx = (cur + 1) % items.length;
  }
  app.lastClick = c; app.sel = { kind: items[idx].kind, id: items[idx].id }; app.tab = 'cmd';
  renderPlan();
}
function onBoardMove(e) {
  var v = app.boardView;
  if (!v || app.screen === 'menu' || app.screen === 'pass') return hideTip();
  var c = evtCell(e);
  if (!c) { L.hover.innerHTML = ''; return hideTip(); }
  var h = '<rect class="hovcell" x="' + c[0] * C + '" y="' + c[1] * C + '" width="' + C + '" height="' + C + '"/>';
  arr(v.structures).forEach(function (st) {
    if (st.x === c[0] && st.y === c[1]) { var r = structRadius(v, st); if (r && st.type !== 'capital') h += sqRect(c, r, 'rad', colOf(st.owner)); }
  });
  L.hover.innerHTML = h;
  showTip(e, tipHtml(v, c));
}
function hideTip() { var t = $('tooltip'); if (t) t.style.display = 'none'; }
function showTip(e, html) {
  var t = $('tooltip'); if (!html) return hideTip();
  t.innerHTML = html; t.style.display = 'block';
  var w = t.offsetWidth, hh = t.offsetHeight, x = e.clientX + 16, y = e.clientY + 14;
  if (x + w > window.innerWidth - 6) x = e.clientX - w - 12;
  if (y + hh > window.innerHeight - 6) y = e.clientY - hh - 10;
  t.style.left = Math.max(4, x) + 'px'; t.style.top = Math.max(4, y) + 'px';
}
function unitStats(u) {
  var d = (D.UNITS || {})[u.type] || {}, s = [];
  s.push('HP ' + (u.hp != null ? u.hp : '?') + '/' + (d.hp || u.hp || 1) + (d.hardened ? ' hardened' : ''));
  if (d.move != null) s.push('Move ' + d.move);
  if (u.reload > 0) s.push('Reloading ' + u.reload);
  if (u.shell) s.push('Shell: ' + u.shell);
  if (u.spent) s.push('Spent');
  if (u.disabled > 0) s.push('DISABLED');
  if (u.hidden) s.push(u.detected ? 'Hidden (detected)' : 'Hidden');
  if (u.patrol) s.push('Patrol ' + cname(u.patrol));
  return s;
}
function structStats(st) {
  var d = (D.STRUCTS || {})[st.type] || {}, s = [];
  if (st.type === 'city') s.push('Pop ' + (st.pop != null ? st.pop : st.hp));
  s.push('HP ' + st.hp + '/' + (st.maxHp || d.hp || st.hp) + (d.hardened ? ' hardened' : ''));
  if (st.charges != null) s.push('Charges ' + st.charges + (st.reload ? ' (reload ' + st.reload + ')' : ''));
  var inc = d.income; if (inc) { var t = []; if (inc.ip) t.push('+' + inc.ip + ' IP'); if (inc.rp) t.push('+' + inc.rp + ' RP'); if (inc.fissile) t.push('+' + inc.fissile + ' Fis'); if (t.length) s.push(t.join(' ')); }
  if (st.type === 'radar') s.push('Radar radius ' + radarR(app.boardView, st.owner));
  if (st.type === 'abm' || st.type === 'sam') s.push('Radius 2');
  if (st.disabled > 0) s.push('DISABLED');
  return s;
}
function missileStats(m) {
  var own = m.owner === app.current, s = [];
  s.push('From ' + cname(m.from) + (m.speed ? ', speed ' + m.speed : ''));
  if (own || app.screen === 'end') {
    if (m.payload) s.push('Payload ' + m.payload + (m.burst ? ' (' + m.burst + ')' : ''));
    if (m.target) s.push('Target ' + cname(m.target) + (etaOf(m) ? ', ETA ' + etaOf(m) + ' turn(s)' : ''));
  } else {
    s.push('Payload and target unknown');
    if (arr(m.zone).length) s.push('Radar track: impact near ' + m.zone.map(cname).join(', '));
    if (m.real === true || m.real === false) s.push('Discriminated: ' + (m.real ? 'REAL warhead' : 'DECOY'));
  }
  return s;
}
function tipHtml(v, c) {
  var out = [], x = c[0], y = c[1], cell = cellOf(v, x, y);
  arr(v.units).forEach(function (u) { if (u.x === x && u.y === y) out.push('<div class="tl"><b class="own' + colOf(u.owner) + '">' + esc(uName(u.type)) + '</b> <small>' + PN[u.owner] + ' &middot; ' + esc(((D.UNITS || {})[u.type] || {}).ability || '') + '</small>' + esc(unitStats(u).join(' · ')) + (u.standing ? '<small>Standing order: ' + esc((u.standing.payload || '') + ' at ' + cname(u.standing.target) + ' (' + (u.standing.trigger || 'warning') + ')') + '</small>' : '') + '</div>'); });
  arr(v.structures).forEach(function (st) { if (st.x === x && st.y === y) out.push('<div class="tl"><b class="own' + colOf(st.owner) + '">' + esc(sName(st.type)) + '</b> <small>' + PN[st.owner] + '</small>' + esc(structStats(st).join(' · ')) + '</div>'); });
  arr(v.missiles).forEach(function (m) { if (m.x === x && m.y === y) out.push('<div class="tl"><b class="own' + colOf(m.owner) + '">' + esc(kName(m.kind)) + '</b> <small>' + (m.owner === app.current ? 'yours' : 'enemy') + ' &middot; in flight</small>' + esc(missileStats(m).join(' · ')) + '</div>'); });
  arr(v.charges).forEach(function (ch) { if (ch.x === x && ch.y === y) out.push('<div class="tl"><b>Buried charge</b> <small>' + PN[colOf(ch.owner)] + '</small>' + (ch.timer != null ? 'Detonates in ' + ch.timer : '') + '</div>'); });
  var cs = [cname(c), cell.terrain === 'sea' ? 'Sea' : 'Land'];
  if (cell.owner === 0 || cell.owner === 1) cs.push(PN[cell.owner] + ' territory'); else cs.push('Neutral');
  if (cell.fallout > 0) cs.push('Fallout ' + cell.fallout + (cell.salted ? ' (salted)' : ''));
  if (cell.crater > 0) cs.push('Crater ' + cell.crater + 't');
  out.push('<div class="tl"><small>' + esc(cs.join(' · ')) + '</small></div>');
  return out.join('');
}

/* ================= actions ================= */
var NEEDS_TARGET = { move: 1, attack: 1, launch: 1, fire: 1, scoot: 1, standing: 1, patrol: 1, moveSea: 1 };
function actionCell(a) { return cellArg(a.to) || cellArg(a.target) || cellArg(a.at); }
function fieldFor(t) { return { move: 'to', attack: 'to', scoot: 'to', moveSea: 'to', patrol: 'at' }[t] || 'target'; }
function groupKey(a) { var k = a.type; if (a.type === 'fire') k += a.nuclear ? ':N' : ':C'; if (a.type === 'loadShell') k += ':' + (a.payload || ''); return k; }
function addCell(g, c) { c = cellArg(c); if (c && !g.cells.some(function (d) { return same(d, c); })) g.cells.push(c); }
function groupActions(u, list) {
  var groups = {}, order = [];
  list.forEach(function (a) {
    if (!a || !a.type) return;
    var k = groupKey(a);
    if (!groups[k]) { groups[k] = { key: k, type: a.type, items: [], cells: [] }; order.push(k); }
    var g = groups[k]; g.items.push(a);
    arr(a.targets || a.cells).forEach(function (c) { addCell(g, c); });
    addCell(g, actionCell(a));
  });
  order.forEach(function (k) { var g = groups[k]; if ((g.type === 'launch' || g.type === 'standing') && !g.cells.length) fallbackLaunchCells(u).forEach(function (c) { addCell(g, c); }); });
  return order.map(function (k) { return groups[k]; });
}
function fallbackLaunchCells(u) {
  var v = app.view, p = app.current, out = [], x, y;
  if (u.type === 'raven') { for (y = 0; y < H(); y++) for (x = 0; x < W(); x++) if (cheb([x, y], [u.x, u.y]) >= 1) out.push([x, y]); return out; }
  if (u.type === 'kraken') {
    for (y = 0; y < H(); y++) for (x = 0; x < W(); x++) {
      if (cellOf(v, x, y).terrain === 'sea') continue;
      if (DIRS8.some(function (d) { return inB(x + d[0], y + d[1]) && cellOf(v, x + d[0], y + d[1]).terrain === 'sea'; })) out.push([x, y]);
    }
    return out;
  }
  var range = u.type === 'tel' ? (hasTech(v, p, 'D2') ? 9 : 6) : 99;
  DIRS8.forEach(function (d) { for (var k = 2; k <= range; k++) { var xx = u.x + d[0] * k, yy = u.y + d[1] * k; if (!inB(xx, yy)) break; out.push([xx, yy]); } });
  return out;
}
function actionLabel(g, u) {
  switch (g.type) {
    case 'move': return 'Move';
    case 'attack': return 'Attack';
    case 'moveSea': return 'Move (sea)';
    case 'launch': return u.type === 'kraken' ? 'Launch Kraken torpedo' : u.type === 'raven' ? 'Fly strike mission' : 'Launch missile';
    case 'fire': if (u.type === 'crockett') return 'Fire pocket nuke (W1, instant)'; if (u.type === 'reaper') return 'Neutron kill (instant)'; return /:N$/.test(g.key) ? 'Fire nuclear shell (instant)' : 'Fire conventional';
    case 'loadShell': return 'Load nuclear shell' + (g.items[0].payload ? ' (' + g.items[0].payload + ')' : '');
    case 'plant': return 'Plant buried charge';
    case 'scoot': return 'Scoot (with a launch: move 2 and hide)';
    case 'standing': return 'Set standing order (Launch on Warning)';
    case 'clearStanding': return 'Clear standing order';
    case 'patrol': return 'Set patrol cell';
  }
  return g.type;
}
function chooseGroup(u, g) {
  if (g.cells.length) {
    startTarget({ label: uName(u.type) + ': ' + actionLabel(g, u), cells: g.cells, onPick: function (x, y) { pickActionTarget(u, g, x, y); return false; } });
    return;
  }
  if (g.type === 'plant') {
    var timers = uniq(g.items.map(function (a) { return a.timer; }).filter(Boolean)); if (!timers.length) timers = [1, 2, 3];
    return choiceModal('Buried charge timer', 'The charge is hidden. It detonates as a ground burst (crater and fallout) when the timer runs out. The sapper may walk away next turn.', timers.map(function (t) { return { label: t + ' turn' + (t > 1 ? 's' : ''), fn: function () { addAction({ unit: u.id, type: 'plant', timer: t }); } }; }));
  }
  if (g.items.length > 1) {
    return choiceModal(actionLabel(g, u), '', g.items.map(function (a) { return { label: esc(describeExtra(a) || a.type), fn: function () { addAction(cleanAction(a, u)); } }; }));
  }
  addAction(cleanAction(g.items[0], u));
}
function describeExtra(a) { var s = []; Object.keys(a).forEach(function (k) { if (['type', 'unit', 'to', 'target', 'at', 'targets', 'cells'].indexOf(k) < 0 && a[k] != null && typeof a[k] !== 'object') s.push(k + ': ' + a[k]); }); return s.join(', '); }
function cleanAction(a, u) { var o = Object.assign({}, a, { unit: u.id }); delete o.targets; delete o.cells; return o; }
function pickActionTarget(u, g, x, y) {
  var cands = g.items.filter(function (a) { return same(actionCell(a), [x, y]); });
  if (g.type === 'launch' || g.type === 'standing') { openLaunchComposer(u, [x, y], g, cands); return; }
  var a = cleanAction(cands[0] || { type: g.type }, u); a.type = g.type;
  a[fieldFor(g.type)] = [x, y];
  if (g.type === 'fire') a.nuclear = (u.type === 'crockett' || u.type === 'reaper') ? true : (cands[0] && cands[0].nuclear != null ? !!cands[0].nuclear : /:N$/.test(g.key));
  addAction(a);
}
function addAction(a) {
  var o = ord(), u = findUnit(a.unit), tel = u && u.type === 'tel' && (a.type === 'launch' || a.type === 'scoot');
  o.actions = o.actions.filter(function (x) {
    if (x.unit !== a.unit) return true;
    if (tel && (x.type === 'launch' || x.type === 'scoot') && x.type !== a.type) return true;
    return false;
  });
  o.actions.push(a); afterOrderChange();
}
function removeWhere(listName, pred) { var o = ord(); o[listName] = arr(o[listName]).filter(function (x) { return !pred(x); }); afterOrderChange(); }
function afterOrderChange() { app.tgt = null; renderPlan(); save(); }
function launchKind(u, fobs) { return fobs ? 'fobs' : { spire: 'spire', hydra: 'mirv', leviathan: 'slbm', raven: 'raven', tel: 'tel', kraken: 'kraken' }[u.type] || u.type; }
function launchSpeed(u, fobs) {
  var v = app.view, p = app.current, d1 = hasTech(v, p, 'D1') ? 2 : 0;
  if (fobs) return 99;
  return { tel: hasTech(v, p, 'D2') ? 4 : 3, spire: 5 + d1, hydra: 4 + d1, leviathan: 6 + d1, raven: 3, kraken: 2 }[u.type] || 3;
}
function remainingArsenal() {
  var pl = app.view.players[app.current] || {}, a = Object.assign({}, pl.arsenal || {});
  arr(ord().actions).forEach(function (x) {
    var u = findUnit(x.unit);
    if (x.type === 'launch' && x.payload && !(u && u.type === 'kraken')) a[x.payload] = (a[x.payload] | 0) - 1;
    if (x.type === 'loadShell') a[x.payload || 'W1'] = (a[x.payload || 'W1'] | 0) - 1;
    if (x.type === 'plant') a.W1 = (a.W1 | 0) - 1;
    if (x.type === 'fire' && u && u.type === 'reaper') a.W1 = (a.W1 | 0) - 1;
  });
  return a;
}
var BURST_HELP = { ground: 'Ground: hits hardened targets, leaves a crater and fallout downwind.', air: 'Air: radius +1, no fallout, cannot damage hardened targets (Spire, Hydra, Capital).', emp: 'EMP: no damage; disables enemy structures and units within 3 for a turn.', salted: 'Salted: ground burst with permanent fallout. +3 Doom, +3 Infamy.' };
function openLaunchComposer(u, target, g, cands) {
  var v = app.view, p = app.current, standing = g.type === 'standing';
  var ars = (v.players[p] || {}).arsenal || {}, rem = remainingArsenal();
  var payloads = u.type === 'kraken' ? [] : uniq(cands.map(function (a) { return a.payload; }).filter(Boolean));
  if (!payloads.length && u.type !== 'kraken') {
    if (u.type === 'hydra') payloads = ['MIRV'];
    else if (u.type === 'kraken') payloads = [];
    else payloads = ['W1', 'W2', 'W3', 'DECOY'].filter(function (k) { return k !== 'W3' || hasTech(v, p, 'F4') || (ars.W3 | 0) > 0; });
  }
  var avail = function (k) { return standing ? (ars[k] | 0) > 0 : (rem[k] | 0) > 0; };
  var bursts = ['ground', 'air']; if (hasTech(v, p, 'W4')) bursts.push('emp'); if (hasTech(v, p, 'F5a')) bursts.push('salted');
  cands.forEach(function (a) { if (a.burst && bursts.indexOf(a.burst) < 0) bursts.push(a.burst); });
  var canFobs = !standing && u.type === 'spire' && (hasTech(v, p, 'D4') || cands.some(function (a) { return a.mode === 'fobs'; }));
  var triggers = ['warning']; if (standing && (hasTech(v, p, 'K7') || cands.some(function (a) { return a.trigger === 'rideout'; }))) triggers.push('rideout');
  var st = { payload: payloads.filter(avail)[0] || payloads[0] || null, burst: 'ground', fobs: false, trigger: 'warning' };
  function draw() {
    showModal(function (R) {
      var dist = cheb([u.x, u.y], target), spd = launchSpeed(u, st.fobs), eta = Math.max(1, Math.ceil(dist / spd));
      var kd = launchKind(u, st.fobs), doom = ((D.DOOM || {}).launch || {})[kd];
      var s = '<h3>' + (standing ? 'Standing order' : 'Launch') + ' &middot; ' + esc(uName(u.type)) + '</h3>';
      s += '<div class="cmeta">' + cname([u.x, u.y]) + ' &rarr; ' + cname(target) + '. ' + (standing ? 'Fires automatically when an enemy strategic missile (or phantom) enters your radar coverage' + (st.trigger === 'rideout' ? '' : '') + '. ' : 'Distance ' + dist + ' at speed ' + spd + ': impact in ' + (u.type === 'tel' && dist <= spd ? 'this turn' : eta + ' turn(s)') + '. ') + (doom != null ? 'Doom +' + doom + ' on launch, decoy or not.' : '') + '</div>';
      if (payloads.length) {
        s += '<div class="crow"><label>Payload (hidden from the enemy)</label><div class="seg">';
        payloads.forEach(function (k) {
          var n = standing ? (ars[k] | 0) : (rem[k] | 0);
          s += R.btn(k + ' <small>&times;' + n + '</small>', function () { st.payload = k; draw(); }, 'sm' + (st.payload === k ? ' on' : ''), !avail(k) && !standing);
        });
        s += '</div></div>';
      } else if (u.type === 'kraken') s += '<p class="hint">Built-in W3 salted warhead. Invisible in flight, immune to ABM. +10 Doom, +3 Infamy.</p>';
      if (st.payload && st.payload !== 'DECOY' && u.type !== 'kraken') {
        s += '<div class="crow"><label>Burst</label><div class="seg">';
        bursts.forEach(function (b) { s += R.btn(b.toUpperCase(), function () { st.burst = b; draw(); }, 'sm' + (st.burst === b ? ' on' : '')); });
        s += '</div><p class="hint">' + esc(BURST_HELP[st.burst] || '') + '</p></div>';
      }
      if (st.payload === 'DECOY') s += '<p class="hint">A decoy looks identical in flight and costs the same Doom. It fizzles at the target, but may soak interceptors or trip the enemy\'s standing orders.</p>';
      if (canFobs) s += '<div class="crow"><label class="chk"><input type="checkbox"' + (st.fobs ? ' checked' : '') + ' id="fobsChk"> <span><b>Halo (FOBS)</b>: invisible in flight, cannot be intercepted, does not trip Launch on Warning. +8 Doom, +2 Infamy.</span></label></div>';
      if (standing && triggers.length > 1) {
        s += '<div class="crow"><label>Trigger</label><div class="seg">' + R.btn('Launch on Warning', function () { st.trigger = 'warning'; draw(); }, 'sm' + (st.trigger === 'warning' ? ' on' : '')) + R.btn('Ride Out', function () { st.trigger = 'rideout'; draw(); }, 'sm' + (st.trigger === 'rideout' ? ' on' : '')) + '</div><p class="hint">' + (st.trigger === 'rideout' ? 'Fires only after one of your structures is destroyed by a nuke. Decoys and phantoms cannot trip it.' : 'Fires the moment an enemy strategic missile is inside your radar. Decoys and phantoms can trip it.') + '</p></div>';
      }
      if (st.payload === 'MIRV' && !standing) s += '<p class="hint">After confirming, place the 3 W1 warheads anywhere within 2 of the target (3 clicks).</p>';
      var ok = u.type === 'kraken' || (st.payload && (standing || avail(st.payload)));
      s += '<div class="mbtns">' + R.btn('Cancel', closeModal, 'ghost') + R.btn(standing ? 'Set order' : (st.payload === 'MIRV' ? 'Place warheads' : 'Confirm launch'), function () { confirm_(); }, 'warn', !ok) + '</div>';
      return s;
    });
    var fc = $('fobsChk'); if (fc) fc.onchange = function () { st.fobs = fc.checked; draw(); };
  }
  function confirm_() {
    closeModal();
    var a = { unit: u.id, type: g.type, target: target };
    if (u.type === 'kraken') { var c0 = cands[0] || {}; a.payload = c0.payload || 'W3'; a.burst = c0.burst || 'salted'; }
    else { a.payload = st.payload; a.burst = st.payload === 'DECOY' ? 'ground' : st.burst; }
    if (st.fobs) a.mode = 'fobs';
    if (standing) a.trigger = st.trigger;
    if (a.payload === 'MIRV' && !standing) return startMirv(a);
    addAction(a);
  }
  draw();
}
function startMirv(base) {
  var picks = [], cells = [], t = base.target;
  for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) if (inB(t[0] + dx, t[1] + dy)) cells.push([t[0] + dx, t[1] + dy]);
  startTarget({ label: 'Place MIRV warhead 1 of 3', cells: cells, marks: picks, onPick: function (x, y) {
    picks.push([x, y]);
    if (picks.length < 3) { app.tgt.label = 'Place MIRV warhead ' + (picks.length + 1) + ' of 3'; return true; }
    var a = Object.assign({}, base, { mirvSplit: picks.slice() }); app.tgt = null; addAction(a); return false;
  } });
}
function choiceModal(title, text, opts) {
  showModal(function (R) {
    var s = '<h3>' + esc(title) + '</h3>' + (text ? '<p class="hint">' + esc(text) + '</p>' : '') + '<div class="seg">';
    opts.forEach(function (o) { s += R.btn(o.label, function () { closeModal(); o.fn(); }, o.cls || ''); });
    return s + '</div><div class="mbtns">' + R.btn('Cancel', closeModal, 'ghost') + '</div>';
  });
}
function engageable(st, m) {
  if (st.type === 'abm') return m.kind === 'spire' || m.kind === 'slbm' || m.kind === 'mirv' || m.owner === 'phantom';
  if (st.type === 'sam') return m.kind === 'raven' || m.kind === 'tel';
  return false;
}

/* ================= descriptions ================= */
function describeAction(a) {
  var u = findUnit(a.unit), n = u ? uName(u.type) + ' ' + cname([u.x, u.y]) : a.unit;
  switch (a.type) {
    case 'move': case 'moveSea': return n + ' moves to ' + cname(a.to);
    case 'attack': return n + ' attacks ' + cname(a.to);
    case 'scoot': return n + ' scoots to ' + cname(a.to);
    case 'launch': return n + ' LAUNCHES ' + (a.payload || '') + (a.burst && a.payload !== 'DECOY' ? ' ' + a.burst : '') + (a.mode === 'fobs' ? ' (Halo)' : '') + ' at ' + cname(a.target) + (a.mirvSplit ? ' [split ' + a.mirvSplit.map(cname).join(' ') + ']' : '');
    case 'fire': return n + (a.nuclear ? ' fires NUCLEAR at ' : ' fires at ') + cname(a.target);
    case 'loadShell': return n + ' loads a ' + (a.payload || 'W1') + ' shell';
    case 'plant': return n + ' plants a charge (' + (a.timer || '?') + '-turn timer)';
    case 'standing': return n + ' standing order: ' + (a.payload || '') + ' at ' + cname(a.target) + (a.trigger === 'rideout' ? ' (ride out)' : ' (LoW)');
    case 'clearStanding': return n + ' clears its standing order';
    case 'patrol': return n + ' patrols ' + cname(a.at);
  }
  return n + ' ' + a.type;
}
function costOf(b, opts) {
  var o = arr(opts).find(function (x) { return x.kind === b.kind && x.type === b.type && x.cost; });
  if (o) return { ip: o.cost.ip | 0, fissile: o.cost.fissile | 0 };
  if (b.kind === 'payload') { var pd = (D.PAYLOADS || {})[b.type] || {}; return { ip: pd.ip | 0, fissile: pd.fissile | 0 }; }
  var d = (b.kind === 'unit' ? D.UNITS : D.STRUCTS)[b.type] || {}; return { ip: d.cost | 0, fissile: 0 };
}
function pendingSpend(opts) { var s = { ip: 0, fissile: 0 }; arr(ord().builds).forEach(function (b) { var c = costOf(b, opts); s.ip += c.ip; s.fissile += c.fissile; }); return s; }
function progressOf(pl, id) {
  var r = (pl && pl.research) || {};
  if (r.progress && typeof r.progress === 'object') return r.progress[id] | 0;
  if (r.prog && typeof r.prog === 'object' && r.prog[id] != null) return r.prog[id] | 0;
  if (r.progressBy && typeof r.progressBy === 'object') return r.progressBy[id] | 0;
  return r.current === id ? (r.progress | 0) : 0;
}
function researchStatus(v, p, node) {
  var done = arr(((v.players[p] || {}).research || {}).done);
  if (done.indexOf(node.id) >= 0) return 'done';
  if (node.excl && done.indexOf(node.excl) >= 0) return 'excl';
  if (arr(D.RESEARCH).some(function (r) { return r.excl === node.id && done.indexOf(r.id) >= 0; })) return 'excl';
  if (arr(node.req).every(function (q) { return done.indexOf(q) >= 0; })) return 'avail';
  return 'locked';
}
function rName(id) { var r = arr(D && D.RESEARCH).find(function (x) { return x.id === id; }); return r ? r.name : id; }

/* ================= panel ================= */
function renderPlan() {
  if (!app.view) return;
  renderBoard(app.view, {});
  renderPanel();
  renderTools();
}
function renderPanel() {
  var R = panelReg = new Reg(), v = app.view;
  var tabs = [['cmd', 'Command'], ['build', 'Build'], ['ars', 'Arsenal'], ['res', 'Research'], ['log', 'Log']];
  $('tabs').innerHTML = tabs.map(function (t) { return '<button class="tab' + (app.tab === t[0] ? ' on' : '') + '"' + R.attr(function () { app.tab = t[0]; renderPanel(); }) + '>' + t[1] + '</button>'; }).join('');
  var body = '';
  if (!v) body = '';
  else if (anim.running) body = '<div class="sec"><h4>Resolving turn</h4><p class="hint">Missiles are in the air. Click the board or press Space to skip the animation.</p></div>';
  else if (app.screen === 'end') body = app.tab === 'res' ? tabRes(R) : app.tab === 'ars' ? tabArs(R) : tabLog(R);
  else body = ({ cmd: tabCmd, build: tabBuild, ars: tabArs, res: tabRes, log: tabLog }[app.tab] || tabCmd)(R);
  $('panelBody').innerHTML = body;
  var foot = '';
  if (app.screen === 'game' && v) {
    var o = ord(), n = arr(o.actions).length + arr(o.builds).length + arr(o.intercepts).length + arr(o.missileCmds).length + arr(o.special).length;
    foot = '<span class="foot-info">' + n + ' order' + (n === 1 ? '' : 's') + '</span>' + '<button class="btn pri" id="endTurnBtn"' + R.attr(endTurn) + (app.phase !== 'plan' || anim.running ? ' disabled' : '') + '>End Turn ' + (v.turn || 1) + '</button>';
  } else if (app.screen === 'end') {
    foot = R.btn('Show result', function () { app.endHidden = false; showEndCard(); }, '') + R.btn('Main menu', showMenu, 'pri');
  }
  $('panelFoot').innerHTML = foot;
  R.attach($('panel'));
}
function sec(title, inner, right) { return '<div class="sec"><h4>' + title + (right ? '<span class="r">' + right + '</span>' : '') + '</h4>' + inner + '</div>'; }
function tabCmd(R) {
  var s = '';
  if (app.tgt) s += '<div class="tgtbar"><b>' + esc(app.tgt.label) + '</b><span>Click a highlighted cell.</span>' + R.btn('Cancel', cancelTarget, 'sm') + '</div>';
  s += selectionHtml(R) + incomingHtml(R) + specialsHtml(R) + pendingHtml(R);
  return s;
}
function selectionHtml(R) {
  var v = app.view, p = app.current, obj = selObj();
  if (!obj) {
    app.sel = null;
    var own = arr(v.units).filter(function (u) { return u.owner === p; });
    var chips = own.map(function (u) { return '<span class="chip own' + p + (hasOrder(u.id) ? ' done' : '') + '"' + R.attr(function () { app.sel = { kind: 'unit', id: u.id }; renderPlan(); }) + ' title="' + esc(uName(u.type)) + '">' + iconSVG('unit', u.type, p, u) + cname([u.x, u.y]) + '</span>'; }).join('');
    var defs = arr(v.structures).filter(function (st) { return st.owner === p && (st.type === 'abm' || st.type === 'sam'); });
    var dchips = defs.map(function (st) { return '<span class="chip own' + p + '"' + R.attr(function () { app.sel = { kind: 'struct', id: st.id }; renderPlan(); }) + '>' + iconSVG('struct', st.type, p, st) + sName(st.type) + ' ' + (st.charges | 0) + '</span>'; }).join('');
    return sec('Your forces', '<p class="hint">Select a piece on the board, or pick one here. Faded chips already have orders.</p><div class="chips">' + chips + '</div>' + (dchips ? '<p class="hint" style="margin-top:8px">Interceptors</p><div class="chips">' + dchips + '</div>' : ''));
  }
  var k = app.sel.kind, mine = obj.owner === p, col = colOf(obj.owner), s = '';
  var title = k === 'unit' ? uName(obj.type) : k === 'struct' ? sName(obj.type) : kName(obj.kind);
  var icon = k === 'missile' ? '<svg class="ico" viewBox="-18 -18 36 36"><g class="own' + col + '">' + missileGlyph(obj.kind, obj.dir) + '</g></svg>' : iconSVG(k, obj.type, obj.owner, obj);
  s += '<div class="selhead">' + icon + '<div><h3 class="own' + col + '">' + esc(title) + '</h3><div class="meta">' + (mine ? 'Yours' : (obj.owner === 'phantom' ? 'Enemy' : PN[obj.owner])) + ' &middot; ' + cname([obj.x, obj.y]) + '</div></div>' + '<span style="margin-left:auto">' + R.btn('&times;', function () { app.sel = null; app.tgt = null; renderPlan(); }, 'x ghost', false, 'Deselect') + '</span></div>';
  var stats = k === 'unit' ? unitStats(obj) : k === 'struct' ? structStats(obj) : missileStats(obj);
  s += '<div class="stats">' + stats.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>';
  var dd = k === 'unit' ? (D.UNITS || {})[obj.type] : k === 'struct' ? (D.STRUCTS || {})[obj.type] : null;
  if (dd && (dd.text || dd.ability)) s += '<div class="rules">' + (dd.ability ? '<b>' + esc(dd.ability) + '.</b> ' : '') + esc(dd.text || '') + '</div>';
  if (mine && k === 'unit') s += unitActionsHtml(R, obj);
  if (mine && k === 'struct' && (obj.type === 'abm' || obj.type === 'sam')) s += interceptHtml(R, obj);
  if (mine && k === 'missile' && obj.kind === 'raven') s += ravenHtml(R, obj);
  if (mine && k === 'missile' && obj.kind === 'mirv' && obj.payload === 'MIRV' && obj.target) s += mirvCmdHtml(R, obj);
  var others = itemsAt(v, obj.x, obj.y).filter(function (it) { return !(it.kind === app.sel.kind && it.id === app.sel.id); });
  if (others.length) s += '<p class="hint">Also here: ' + others.map(function (it) { var o2 = it.kind === 'unit' ? findUnit(it.id) : it.kind === 'struct' ? findStruct(it.id) : findMissile(it.id); var nm = it.kind === 'unit' ? uName(o2.type) : it.kind === 'struct' ? sName(o2.type) : kName(o2.kind); return '<a href="#" style="color:inherit"' + R.attr(function (e) { e.preventDefault(); app.sel = { kind: it.kind, id: it.id }; renderPlan(); }) + '>' + esc(nm) + '</a>'; }).join(', ') + '</p>';
  return '<div class="sec">' + s + '</div>';
}
function unitActionsHtml(R, u) {
  var p = app.current, s = '', groups = groupActions(u, unitActions(u));
  var queued = arr(ord().actions).filter(function (a) { return a.unit === u.id; });
  queued.forEach(function (a) { s += '<div class="queued own' + p + '"><span class="grow">' + esc(describeAction(a)) + '</span>' + R.btn('&times;', function () { removeWhere('actions', function (x) { return x === a; }); }, 'x ghost', false, 'Remove order') + '</div>'; });
  if (u.standing) s += '<div class="queued own' + p + '"><span class="grow">Armed standing order: ' + esc((u.standing.payload || '') + ' at ' + cname(u.standing.target) + ' (' + (u.standing.trigger === 'rideout' ? 'ride out' : 'launch on warning') + ')') + '</span></div>';
  if (!groups.length) return s + '<p class="hint">No legal actions this turn.</p>';
  s += '<div class="acts">';
  groups.forEach(function (g) {
    var need = NEEDS_TARGET[g.type] && !g.cells.length;
    s += '<button class="btn act' + (g.type === 'launch' || (g.type === 'fire' && /:N$/.test(g.key)) || (g.type === 'fire' && u.type !== 'cannon') ? ' warn' : '') + '"' + R.attr(function () { chooseGroup(u, g); }) + (need ? ' disabled' : '') + '>' + esc(actionLabel(g, u)) + '<span class="n">' + (g.cells.length ? g.cells.length + ' cell' + (g.cells.length > 1 ? 's' : '') : '') + '</span></button>';
  });
  return s + '</div>';
}
function interceptHtml(R, st) {
  var v = app.view, p = app.current, o = ord();
  var used = arr(o.intercepts).filter(function (i) { return i.struct === st.id; }).length;
  var ch = st.disabled > 0 ? 0 : (st.charges | 0), free = ch - used;
  var targets = arr(v.missiles).filter(function (m) { return m.owner !== p && engageable(st, m); });
  var s = '<p class="hint">' + ch + ' charge' + (ch === 1 ? '' : 's') + ', ' + used + ' assigned. A charge engages the first time the missile is within 2 of this site during flight: ' + (hasTech(v, p, 'A2') ? '85' : '70') + '% hit. It is wasted on a decoy. ' + (st.type === 'abm' ? 'Engages ICBM, SLBM and MIRV.' : 'Engages Raven bombers and TEL missiles.') + '</p>';
  if (!targets.length) return s + '<p class="hint">No visible enemy missiles this site can engage.</p>';
  targets.forEach(function (m) {
    var n = arr(o.intercepts).filter(function (i) { return i.struct === st.id && i.missile === m.id; }).length;
    s += '<div class="row own' + colOf(m.owner) + '"><span class="grow">' + esc(kName(m.kind)) + ' at ' + cname([m.x, m.y]) + '<span class="sub">distance ' + cheb([st.x, st.y], [m.x, m.y]) + (arr(m.zone).length ? ' &middot; tracked impact near ' + m.zone.map(cname).join(' ') : '') + (m.real != null ? ' &middot; ' + (m.real ? 'REAL' : 'DECOY') : '') + '</span></span><b>' + n + '</b>' +
      R.btn('+', function () { ord().intercepts.push({ struct: st.id, missile: m.id }); afterOrderChange(); }, 'sm', free <= 0) +
      R.btn('&minus;', function () { var l = ord().intercepts, i = l.findIndex(function (x) { return x.struct === st.id && x.missile === m.id; }); if (i >= 0) l.splice(i, 1); afterOrderChange(); }, 'sm', n === 0) + '</div>';
  });
  return s;
}
function ravenHtml(R, m) {
  var cmd = arr(ord().missileCmds).find(function (c) { return c.missile === m.id; });
  var s = '<p class="hint">Bombers can change their mind. Recall refunds ' + (((D.DOOM || {}).ravenRefund) || 3) + ' Doom and returns the payload.</p><div class="seg">';
  s += R.btn('Recall', function () { removeWhere('missileCmds', function (c) { return c.missile === m.id; }); ord().missileCmds.push({ missile: m.id, type: 'recall' }); afterOrderChange(); }, 'sm' + (cmd && cmd.type === 'recall' ? ' on' : ''));
  s += R.btn('Retarget', function () {
    var cells = []; for (var y = 0; y < H(); y++) for (var x = 0; x < W(); x++) cells.push([x, y]);
    startTarget({ label: 'Retarget bomber', cells: cells, onPick: function (x, y) { var l = ord(); l.missileCmds = l.missileCmds.filter(function (c) { return c.missile !== m.id; }); l.missileCmds.push({ missile: m.id, type: 'retarget', target: [x, y] }); afterOrderChange(); return false; } });
  }, 'sm' + (cmd && cmd.type === 'retarget' ? ' on' : ''));
  if (cmd) s += R.btn('Clear', function () { removeWhere('missileCmds', function (c) { return c.missile === m.id; }); }, 'sm ghost');
  return s + '</div>';
}
function mirvCmdHtml(R, m) {
  var cmd = arr(ord().missileCmds).find(function (c) { return c.missile === m.id; });
  var s = '<p class="hint">Re-place the three W1 warheads (within 2 of ' + cname(m.target) + ') now that the enemy has committed interceptors.</p><div class="seg">';
  s += R.btn(cmd ? 'Re-place again' : 'Place warheads', function () {
    var picks = [], cells = [], t = m.target;
    for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) if (inB(t[0] + dx, t[1] + dy)) cells.push([t[0] + dx, t[1] + dy]);
    startTarget({ label: 'MIRV warhead 1 of 3', cells: cells, marks: picks, onPick: function (x, y) {
      picks.push([x, y]);
      if (picks.length < 3) { app.tgt.label = 'MIRV warhead ' + (picks.length + 1) + ' of 3'; return true; }
      var l = ord(); l.missileCmds = l.missileCmds.filter(function (c) { return c.missile !== m.id; });
      l.missileCmds.push({ missile: m.id, type: 'split', cells: picks.slice() }); afterOrderChange(); return false;
    } });
  }, 'sm');
  if (cmd) s += R.btn('Clear', function () { removeWhere('missileCmds', function (c) { return c.missile === m.id; }); }, 'sm ghost');
  return s + '</div>';
}
function incomingHtml(R) {
  var v = app.view, p = app.current, o = ord();
  var inc = arr(v.missiles).filter(function (m) { return m.owner !== p; });
  if (!inc.length) return '';
  var rows = inc.map(function (m) {
    var n = arr(o.intercepts).filter(function (i) { return i.missile === m.id; }).length;
    return '<div class="row own' + colOf(m.owner) + '"' + R.attr(function () { app.sel = { kind: 'missile', id: m.id }; renderPlan(); }) + ' style="cursor:pointer"><span class="grow">' + esc(kName(m.kind)) + ' at ' + cname([m.x, m.y]) + '<span class="sub">' + (arr(m.zone).length ? 'Impact near ' + m.zone.map(cname).join(' ') : 'Target unknown') + (m.real != null ? ' &middot; ' + (m.real ? 'REAL' : 'DECOY') : '') + '</span></span><span class="sub">' + n + ' interceptor' + (n === 1 ? '' : 's') + '</span></div>';
  }).join('');
  return sec('Incoming', rows, inc.length + ' contact' + (inc.length > 1 ? 's' : ''));
}
function specialsHtml(R) {
  var v = app.view, p = app.current, o = ord(), s = '';
  if (hasTech(v, p, 'C2a')) {
    var ev = arr(o.special).find(function (x) { return x.type === 'evacuate'; });
    var cities = arr(v.structures).filter(function (st) { return st.owner === p && st.type === 'city' && (st.pop == null || st.pop > 0); });
    s += '<p class="hint">Evacuate one city: halves its damage this turn, no output for 2 turns.</p><div class="seg">' + cities.map(function (c) {
      return R.btn(cname([c.x, c.y]) + ' (' + (c.pop != null ? c.pop : c.hp) + ')', function () { o.special = o.special.filter(function (x) { return x.type !== 'evacuate'; }); if (!(ev && ev.city === c.id)) o.special.push({ type: 'evacuate', city: c.id }); afterOrderChange(); }, 'sm' + (ev && ev.city === c.id ? ' on' : ''));
    }).join('') + '</div>';
  }
  if (hasTech(v, p, 'K5')) {
    var rs = arr(o.special).some(function (x) { return x.type === 'raiseStakes'; });
    s += '<p class="hint" style="margin-top:8px">Raise the Stakes: +5 Doom, opponent loses 2 Resolve.</p>' + R.btn(rs ? 'Raising the stakes (undo)' : 'Raise the Stakes', function () { if (rs) o.special = o.special.filter(function (x) { return x.type !== 'raiseStakes'; }); else o.special.push({ type: 'raiseStakes' }); afterOrderChange(); }, 'sm' + (rs ? ' warn' : ''));
  }
  return s ? sec('Specials', s) : '';
}
function pendingHtml(R) {
  var o = ord(), p = app.current, rows = [], bo = buildOpts();
  var row = function (txt, fn) { rows.push('<div class="queued own' + p + '"><span class="grow">' + esc(txt) + '</span>' + R.btn('&times;', fn, 'x ghost', false, 'Remove') + '</div>'); };
  arr(o.actions).forEach(function (a) { row(describeAction(a), function () { removeWhere('actions', function (x) { return x === a; }); }); });
  arr(o.missileCmds).forEach(function (c) { var m = findMissile(c.missile); row((c.type === 'recall' ? 'Recall bomber' : c.type === 'split' ? 'MIRV split ' + arr(c.cells).map(cname).join(' ') : 'Retarget bomber to ' + cname(c.target)) + (m ? ' at ' + cname([m.x, m.y]) : ''), function () { removeWhere('missileCmds', function (x) { return x === c; }); }); });
  arr(o.intercepts).forEach(function (ic) { var st = findStruct(ic.struct), m = findMissile(ic.missile); row((st ? sName(st.type) + ' ' + cname([st.x, st.y]) : ic.struct) + ' intercepts ' + (m ? kName(m.kind) + ' at ' + cname([m.x, m.y]) : ic.missile), function () { removeWhere('intercepts', function (x) { return x === ic; }); }); });
  arr(o.builds).forEach(function (b) { var c = costOf(b, bo); row('Build ' + (b.kind === 'payload' ? b.type + ' warhead' : (b.kind === 'unit' ? uName(b.type) : sName(b.type)) + ' at ' + cname(b.at)) + ' (' + c.ip + ' IP' + (c.fissile ? ', ' + c.fissile + ' Fis' : '') + ')', function () { removeWhere('builds', function (x) { return x === b; }); }); });
  arr(o.special).forEach(function (sp) { var c = sp.city && findStruct(sp.city); row(sp.type === 'evacuate' ? 'Evacuate city ' + (c ? cname([c.x, c.y]) : '') : sp.type === 'raiseStakes' ? 'Raise the Stakes' : sp.type, function () { removeWhere('special', function (x) { return x === sp; }); }); });
  var rs = o.research ? '<p class="hint">Research: <b>' + esc(o.research + ' ' + rName(o.research)) + '</b></p>' : '<p class="hint">No research selected. Choose one in the Research tab.</p>';
  return sec('Pending orders', (rows.length ? rows.join('') : '<p class="hint">No orders yet. Units without orders hold position.</p>') + rs, rows.length ? R.btn('Clear all', function () { var r = o.research; app.orders[app.current] = emptyOrders(app.current); app.orders[app.current].research = r; afterOrderChange(); }, 'sm ghost') : '');
}
function tabBuild(R) {
  var v = app.view, p = app.current, pl = v.players[p] || {}, opts = buildOpts(), sp = pendingSpend(opts);
  var ipL = (pl.ip | 0) - sp.ip, fiL = (pl.fissile | 0) - sp.fissile;
  var s = '<div class="budget"><span>IP <b class="' + (ipL < 0 ? 'neg' : '') + '">' + ipL + '</b> / ' + (pl.ip | 0) + '</span><span>Fissile <b class="' + (fiL < 0 ? 'neg' : '') + '">' + fiL + '</b> / ' + (pl.fissile | 0) + '</span></div>';
  var used = arr(ord().builds).map(function (b) { return cellArg(b.at); }).filter(Boolean);
  ['unit', 'struct'].forEach(function (kind) {
    var types = {}, order = [];
    opts.forEach(function (o) { if (o.kind !== kind) return; if (!types[o.type]) { types[o.type] = { cost: o.cost || {}, cells: [] }; order.push(o.type); } var c = cellArg(o.at); if (c && !used.some(function (u) { return same(u, c); })) types[o.type].cells.push(c); });
    var rows = order.map(function (t) {
      var g = types[t], d = (kind === 'unit' ? D.UNITS : D.STRUCTS)[t] || {}, ip = g.cost.ip | 0, fi = g.cost.fissile | 0;
      var afford = ip <= ipL && fi <= fiL;
      return '<div class="row">' + iconSVG(kind, t, p, { pop: 2, charges: 2, maxCharges: 2 }, 'sm') + '<span class="grow"><b>' + esc(kind === 'unit' ? uName(t) : sName(t)) + '</b> <span class="sub">' + ip + ' IP' + (fi ? ', ' + fi + ' Fis' : '') + (d.ability ? ' &middot; ' + esc(d.ability) : '') + '</span></span>' +
        R.btn('Place', function () { startTarget({ label: 'Place ' + (kind === 'unit' ? uName(t) : sName(t)), cells: g.cells, onPick: function (x, y) { ord().builds.push({ kind: kind, type: t, at: [x, y] }); afterOrderChange(); return false; } }); }, 'sm', !afford || !g.cells.length, g.cells.length + ' sites') + '</div>';
    }).join('');
    s += sec(kind === 'unit' ? 'Units' : 'Structures', rows || '<p class="hint">Nothing buildable.</p>');
  });
  s += '<p class="hint">Warheads are assembled in the Arsenal tab. Builds complete at the end of the turn.</p>';
  return s;
}
function tabArs(R) {
  var v = app.view, p = app.current, e = 1 - p, pl = v.players[p] || {}, rem = app.screen === 'game' ? remainingArsenal() : (pl.arsenal || {}), a = pl.arsenal || {};
  var s = '<div class="ars">' + PAYS.map(function (k) { return '<div class="own' + p + '"><b>' + (a[k] | 0) + '</b><small>' + (k === 'DECOY' ? 'DECOY' : k) + (rem[k] !== a[k] ? ' (' + (rem[k] | 0) + ' free)' : '') + '</small></div>'; }).join('') + '</div>';
  s = sec('Your arsenal <span style="font-weight:400">(public)</span>', s);
  if (app.screen === 'game') {
    var opts = buildOpts().filter(function (o) { return o.kind === 'payload'; }), sp = pendingSpend(buildOpts());
    var ipL = (pl.ip | 0) - sp.ip, fiL = (pl.fissile | 0) - sp.fissile;
    var rows = opts.map(function (o) {
      var c = o.cost || {}, pd = (D.PAYLOADS || {})[o.type] || {}, q = arr(ord().builds).filter(function (b) { return b.kind === 'payload' && b.type === o.type; }).length;
      return '<div class="row"><span class="grow"><b>' + esc(o.type) + '</b> <span class="sub">' + (c.fissile | 0) + ' Fis, ' + (c.ip | 0) + ' IP' + (pd.yield != null ? ' &middot; yield ' + pd.yield : '') + (q ? ' &middot; ' + q + ' queued' : '') + '</span></span>' + R.btn('Assemble', function () { ord().builds.push({ kind: 'payload', type: o.type }); afterOrderChange(); }, 'sm', (c.ip | 0) > ipL || (c.fissile | 0) > fiL) + '</div>';
    }).join('');
    s += sec('Assemble warheads', '<div class="budget"><span>IP <b>' + ipL + '</b></span><span>Fissile <b>' + fiL + '</b></span></div>' + (rows || '<p class="hint">Nothing can be assembled now.</p>'));
  }
  var ea = (v.players[e] || {}).arsenal;
  s += sec(PN[e] + ' arsenal', ea ? '<div class="ars">' + PAYS.map(function (k) { return '<div class="own' + e + '"><b>' + (ea[k] | 0) + '</b><small>' + k + '</small></div>'; }).join('') + '</div><p class="hint">Count what is left against what is in the air. A missile whose launcher has only decoys left is not worth an interceptor.</p>' : '<p class="hint">Hidden: ' + PN[e] + ' has Madman Doctrine.</p>');
  return s;
}
function tabRes(R) {
  var v = app.view, p = app.current, e = 1 - p, pl = v.players[p] || {}, ep = v.players[e] || {}, cur = app.screen === 'game' ? ord().research : (pl.research || {}).current;
  var s = '<p class="hint">One project at a time. All research is public. RP this turn: ' + (pl.rp | 0) + '.</p>';
  var er = ep.research || {};
  s += '<p class="hint"><b class="own' + e + '">' + PN[e] + '</b> is researching ' + (er.current ? '<b>' + esc(er.current + ' ' + rName(er.current)) + '</b>' : 'nothing') + '; done: ' + (arr(er.done).length ? arr(er.done).join(', ') : 'none') + '.</p>';
  var branches = [], by = {};
  arr(D.RESEARCH).forEach(function (r) { if (!by[r.branch]) { by[r.branch] = []; branches.push(r.branch); } by[r.branch].push(r); });
  branches.forEach(function (b) {
    s += '<div class="branch"><h5>' + esc(b) + '</h5>';
    by[b].forEach(function (r) {
      var stt = researchStatus(v, p, r), prog = progressOf(pl, r.id), isCur = cur === r.id;
      var cls = 'node own' + p + ' ' + stt + (isCur ? ' cur' : '');
      var click = stt === 'avail' && app.screen === 'game' ? R.attr(function () { ord().research = isCur ? null : r.id; afterOrderChange(); }) : '';
      s += '<div class="' + cls + '"' + click + '><div class="nh"><span class="nid">' + esc(r.id) + '</span><b>' + esc(r.name) + '</b><span class="nc">' + (prog ? prog + '/' : '') + r.cost + ' RP</span></div><div class="nt">' + esc(r.text || '') + '</div>' +
        ((arr(r.req).length || r.excl) ? '<div class="nr">' + (arr(r.req).length ? 'Requires ' + arr(r.req).join(' + ') : '') + (r.excl ? (arr(r.req).length ? ' &middot; ' : '') + 'Excludes ' + esc(r.excl) : '') + '</div>' : '') +
        (prog && stt !== 'done' ? '<div class="prog"><i style="width:' + Math.min(100, prog / r.cost * 100) + '%"></i></div>' : '') + '</div>';
    });
    s += '</div>';
  });
  return s;
}
function tabLog() {
  var lg = arr(app.view && app.view.log).slice(-80).reverse();
  if (!lg.length) return '<p class="hint">Nothing has happened yet.</p>';
  return '<div class="log">' + lg.map(function (l) { return '<div><span class="t">T' + (l.turn != null ? l.turn : '') + '</span>' + (l.player === 0 || l.player === 1 ? '<b class="own' + l.player + '">' + PN[l.player] + '</b> ' : '') + esc(l.text) + '</div>'; }).join('') + '</div>';
}

/* ================= modal / screen ================= */
function showModal(build) {
  modalReg = new Reg();
  var m = $('modal');
  m.innerHTML = '<div class="mback"></div><div class="mbox" role="dialog">' + build(modalReg) + '</div>';
  m.classList.add('open'); modalReg.attach(m);
  m.querySelector('.mback').onclick = closeModal;
}
function closeModal() { var m = $('modal'); m.classList.remove('open'); m.innerHTML = ''; }
function modalOpen() { return $('modal').classList.contains('open'); }
function setScreen(cls, html) { var s = $('screen'); s.className = 'show ' + cls; s.innerHTML = html; screenReg.attach(s); s.scrollTop = 0; }
function hideScreen() { var s = $('screen'); s.className = ''; s.innerHTML = ''; }
function toast(title, text) {
  var t = $('toast'); t.innerHTML = '<b>' + esc(title) + '</b>' + esc(text || '');
  t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 7000);
  t.onclick = function () { t.classList.remove('show'); };
}
function banner(title, sub, cls) {
  var b = $('banner'); b.className = 'show ' + (cls || ''); b.innerHTML = '<b>' + esc(title) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '');
}
function hideBanner() { $('banner').className = ''; }

/* ================= turn flow ================= */
function sanitize(o) {
  o = clone(o) || {};
  ['actions', 'missileCmds', 'intercepts', 'builds', 'special'].forEach(function (k) { o[k] = arr(o[k]); });
  if (o.research === undefined) o.research = null;
  return o;
}
function endTurn() {
  if (app.screen !== 'game' || app.phase !== 'plan' || anim.running || modalOpen()) return;
  var p = app.current, o = sanitize(ord());
  var res = tryCall(function () { return E.validateOrders(app.state, p, o); }, null) || { ok: true, errors: [] };
  if (res && res.ok === false) {
    showModal(function (R) { return '<h3>Orders need attention</h3><ul>' + arr(res.errors).map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul><div class="mbtns">' + R.btn('Back to orders', closeModal, 'pri') + '</div>'; });
    return;
  }
  app.orders[p] = o; app.sel = null; app.tgt = null;
  if (app.hotseat) {
    if (p === 0) { app.current = 1; ensureOrders(1); showPass(1); save(); return; }
    resolveNow(); return;
  }
  var aiP = app.ai, aiOrd = null;
  if (ESC.ai && ESC.ai.planOrders) aiOrd = tryCall(function () { return ESC.ai.planOrders(makeView(app.state, aiP), aiP, D, E); }, null);
  app.orders[aiP] = sanitize(aiOrd || emptyOrders(aiP));
  resolveNow();
}
function resolveNow() {
  var prev = clone(app.state);
  var orders = { 0: sanitize(app.orders[0] || emptyOrders(0)), 1: sanitize(app.orders[1] || emptyOrders(1)) };
  var out = tryCall(function () { return E.resolveTurn(app.state, orders); }, null);
  if (!out) {
    app.state = prev;
    showModal(function (R) { return '<h3>Engine error</h3><p class="hint">The rules engine failed to resolve this turn. Your orders are kept; try changing them.</p><div class="mbtns">' + R.btn('OK', closeModal, 'pri') + '</div>'; });
    if (app.hotseat) { app.current = 0; hideScreen(); app.screen = 'game'; }
    refreshView(); renderAll(); return;
  }
  if (out.state) app.state = out.state;
  var events = arr(out.events);
  app.orders = { 0: null, 1: null };
  app.replay = {};
  (app.hotseat ? [0, 1] : [app.human]).forEach(function (q) {
    app.replay[q] = { prev: makeView(prev, q), events: filterEv(events, app.state, q), prevDoom: prev.doom | 0, turn: prev.turn };
  });
  if (app.hotseat && !app.state.over) { app.current = 0; save(); showPass(0); return; }
  app.current = app.hotseat ? 0 : app.human;
  save();
  runReplay(app.current).then(function () { if (app.state.over && app.screen !== 'menu') showEnd(); });
}
function runReplay(q) {
  var r = app.replay[q]; delete app.replay[q];
  app.screen = 'game'; hideScreen();
  refreshView();
  if (!r) { app.phase = 'plan'; renderAll(); return Promise.resolve(); }
  return playReplay(r.prev, r.events, q).then(function () {
    if (app.screen === 'menu') return;
    app.phase = 'plan'; refreshView(); ensureOrders(app.current);
    renderTop(app.view); renderBoard(app.view, { prev: r.prev }); renderPanel(); renderTools();
    var sm = summarize(r.events, q, r.prevDoom, app.state.doom | 0);
    toast('Turn ' + r.turn + ' resolved', sm);
    save();
  });
}
function summarize(evs, q, d0, d1) {
  var c = { myL: 0, enL: 0, icS: 0, icF: 0, det: 0, dec: 0, fa: 0, lostU: 0, killU: 0, lostS: 0, killS: 0, low: 0 };
  arr(evs).forEach(function (e) {
    if (!e) return;
    if (e.t === 'launch') { if (e.owner === q) c.myL++; else c.enL++; }
    else if (e.t === 'intercept') { if (e.success) c.icS++; else c.icF++; }
    else if (e.t === 'detonate') c.det++;
    else if (e.t === 'fizzle') { if (e.reason === 'phantom') c.fa++; else c.dec++; }
    else if (e.t === 'low') c.low++;
    else if (e.t === 'destroyed') { if (e.owner === q) { if (e.what === 'struct') c.lostS++; else c.lostU++; } else { if (e.what === 'struct') c.killS++; else c.killU++; } }
  });
  var parts = [];
  if (c.myL || c.enL) parts.push('Launches: you ' + c.myL + ', enemy ' + c.enL);
  if (c.low) parts.push(c.low + ' Launch-on-Warning');
  if (c.icS || c.icF) parts.push('Intercepts ' + c.icS + ' hit / ' + c.icF + ' miss');
  if (c.det) parts.push(c.det + ' detonation' + (c.det > 1 ? 's' : ''));
  if (c.dec) parts.push(c.dec + ' decoy' + (c.dec > 1 ? 's' : '') + ' fizzled');
  if (c.fa) parts.push('false alarm');
  if (c.lostU || c.lostS) parts.push('You lost ' + c.lostU + ' unit(s), ' + c.lostS + ' structure(s)');
  if (c.killU || c.killS) parts.push('Enemy lost ' + c.killU + ' unit(s), ' + c.killS + ' structure(s)');
  parts.push('Doom ' + d0 + ' → ' + d1);
  return parts.join(' · ');
}

/* ================= animation ================= */
function tween(ms, fn) {
  return new Promise(function (res) {
    if (anim.skip || ms <= 0) { fn(1); return res(); }
    var t0 = performance.now(), done = false;
    function fin() { if (done) return; done = true; fn(1); res(); }
    var guard = setTimeout(fin, ms + 400); anim.timers.push({ id: guard, res: fin });
    function step(now) { if (done) return; if (anim.skip) return fin(); var t = Math.min(1, (now - t0) / ms); fn(t); if (t < 1) requestAnimationFrame(step); else { clearTimeout(guard); fin(); } }
    requestAnimationFrame(step);
  });
}
function wait(ms) { return new Promise(function (res) { if (anim.skip) return res(); var id = setTimeout(res, ms); anim.timers.push({ id: id, res: res }); }); }
function skipAnim() {
  if (!anim.running) return;
  anim.skip = true;
  var ts = anim.timers; anim.timers = [];
  ts.forEach(function (t) { clearTimeout(t.id); t.res(); });
  hideBanner();
}
function svgEl(tag, attrs, inner) {
  var el = document.createElementNS(NS, tag);
  Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
  if (inner) el.innerHTML = inner;
  L.anim.appendChild(el); return el;
}
function mkToken(id, kind, owner, pos, dir, viewer) {
  var col = colOf(owner, viewer);
  var trail = svgEl('polyline', { 'class': 'trail own' + col, points: '' });
  var g = svgEl('g', { 'class': 'own' + col }, missileGlyph(kind, dir));
  var t = { id: id, g: g, trail: trail, pos: pos.slice(), pts: [[cx(pos[0]), cy(pos[1])]], col: col, kind: kind };
  placeTok(t, cx(pos[0]), cy(pos[1]));
  return t;
}
function placeTok(t, X, Y) { t.g.setAttribute('transform', 'translate(' + f1(X) + ' ' + f1(Y) + ')'); t.X = X; t.Y = Y; }
function killTok(t) { if (!t) return; if (t.g.parentNode) t.g.parentNode.removeChild(t.g); t.trail.classList.add('fade'); t.dead = true; }
function floatText(X, Y, txt, cls) {
  var el = svgEl('text', { 'class': 'ftxt ' + (cls || ''), x: X, y: Y });
  el.textContent = txt;
  return tween(900, function (t) { el.setAttribute('y', f1(Y - 14 * t)); el.setAttribute('opacity', t < 0.7 ? 1 : f1(1 - (t - 0.7) / 0.3)); }).then(function () { el.remove(); });
}
function groupEvents(evs) {
  var out = [];
  arr(evs).forEach(function (ev) {
    if (!ev || !ev.t) return;
    var par = { fly: 1, launch: 1, detonate: 1, destroyed: 1, doom: 1, conventional: 1, combat: 1, capture: 1 }[ev.t];
    var last = out[out.length - 1];
    if (par && last && last.t === ev.t) last.list.push(ev); else out.push({ t: ev.t, list: [ev] });
  });
  return out;
}
function playReplay(prev, events, q) {
  anim.running = true; anim.skip = false; anim.timers = [];
  app.phase = 'anim';
  var keepCur = app.current; app.current = q;
  renderTop(prev); renderBoard(prev, { noOrders: true, noMissiles: true }); renderPanel(); renderTools();
  L.anim.innerHTML = '';
  var tokens = {};
  arr(prev.missiles).forEach(function (m) { tokens[m.id] = mkToken(m.id, m.kind, m.owner, [m.x, m.y], m.dir, q); });
  var groups = groupEvents(events), i = 0;
  function next() {
    if (i >= groups.length || anim.skip) return Promise.resolve();
    var g = groups[i++];
    return tryCall(function () { return playGroup(g, tokens, prev, q); }, Promise.resolve()).then(function () { return wait(60); }).then(next, next);
  }
  return wait(250).then(next).then(function () {
    anim.running = false; anim.skip = false; anim.timers = [];
    L.anim.innerHTML = ''; hideBanner(); app.current = keepCur;
  });
}
function tokAt(tokens, c) { return Object.keys(tokens).map(function (k) { return tokens[k]; }).filter(function (t) { return !t.dead && same(t.pos, c); }); }
function playGroup(g, tokens, prev, q) {
  var list = g.list;
  switch (g.t) {
    case 'launch': {
      list.forEach(function (e) {
        var id = mid(e.missile), from = cellArg(e.from) || [0, 0], m = findMissile(id, app.view);
        var dir = (e.dir) || (m && m.dir) || null;
        if (id != null && !tokens[id]) tokens[id] = mkToken(id, e.kind, e.owner, from, dir, q);
        var r = svgEl('circle', { 'class': 'flash', cx: cx(from[0]), cy: cy(from[1]), r: 4 });
        tween(500, function (t) { r.setAttribute('r', f1(4 + 16 * t)); r.setAttribute('opacity', f1(1 - t)); }).then(function () { r.remove(); });
      });
      return wait(450);
    }
    case 'fly': {
      var movers = list.map(function (e) {
        var id = mid(e.missile), path = arr(e.path).map(cellArg).filter(Boolean), t = tokens[id];
        if (!path.length) return null;
        if (!t) { var mm = findMissile(id, prev); t = tokens[id] = mkToken(id, (mm && mm.kind) || 'spire', mm ? mm.owner : 1 - q, path[0], mm && mm.dir, q); }
        var pts = [t.pos.slice()]; path.forEach(function (c) { if (!same(c, pts[pts.length - 1])) pts.push(c); });
        return { t: t, pts: pts, base: t.pts.slice() };
      }).filter(Boolean);
      var maxLen = Math.max.apply(null, [1].concat(movers.map(function (m) { return m.pts.length - 1; })));
      var dur = Math.min(1800, 110 * maxLen + 200);
      return tween(dur, function (k) {
        movers.forEach(function (mv) {
          var n = mv.pts.length - 1; if (n <= 0) return;
          var f = k * n, i0 = Math.min(n - 1, Math.floor(f)), fr = f - i0, a = mv.pts[i0], b = mv.pts[i0 + 1];
          var X = cx(a[0]) + (cx(b[0]) - cx(a[0])) * fr, Y = cy(a[1]) + (cy(b[1]) - cy(a[1])) * fr;
          placeTok(mv.t, X, Y);
          var tp = mv.base.concat(mv.pts.slice(1, i0 + 1).map(function (c) { return [cx(c[0]), cy(c[1])]; })).concat([[X, Y]]);
          mv.t.trail.setAttribute('points', tp.map(function (p) { return f1(p[0]) + ',' + f1(p[1]); }).join(' '));
          if (k >= 1) { mv.t.pos = mv.pts[n].slice(); mv.t.pts = tp; }
        });
      });
    }
    case 'intercept': {
      var e = list[0], t = tokens[mid(e.missile)], st = findStruct(e.struct, prev) || findStruct(e.struct, app.view);
      var X = t ? t.X : null, Y = t ? t.Y : null;
      if (X == null) return Promise.resolve();
      var beam = st ? svgEl('line', { 'class': 'ibeam own' + colOf(st.owner, q), x1: cx(st.x), y1: cy(st.y), x2: X, y2: Y }) : null;
      var fl = svgEl('circle', { 'class': 'flash', cx: X, cy: Y, r: 3 });
      var txt = e.success ? 'INTERCEPTED' + (e.payload ? ' · ' + e.payload : '') : 'MISSED';
      floatText(X, Y - 14, txt);
      return tween(650, function (k) { fl.setAttribute('r', f1(3 + (e.success ? 16 : 8) * k)); fl.setAttribute('opacity', f1(1 - k)); if (beam) beam.setAttribute('opacity', f1(1 - k)); }).then(function () {
        fl.remove(); if (beam) beam.remove(); if (e.success) killTok(t); return wait(250);
      });
    }
    case 'low': {
      var ow = list[0].owner;
      banner('LAUNCH ON WARNING', (ow === q ? 'Your' : PN[ow] + '’s') + ' standing orders are firing', 'b' + (ow === 0 || ow === 1 ? ow : ''));
      return wait(1300).then(hideBanner);
    }
    case 'detonate': {
      var ps = list.map(function (e) {
        var at = cellArg(e.at); if (!at) return Promise.resolve();
        tokAt(tokens, at).forEach(killTok);
        var y = e.yield | 0, burst = e.burst || 'ground';
        var rC = burst === 'emp' ? 3 : burst === 'neutron' ? 1 : Math.max(0, y - 1);
        var half = rC * C + C / 2, X = cx(at[0]), Y = cy(at[1]);
        var cls = burst === 'air' ? 'boom-a' : (burst === 'emp' || burst === 'neutron') ? 'boom-e' : burst === 'salted' ? 'boom-s' : 'boom-g';
        var ring = svgEl('rect', { 'class': cls, x: X, y: Y, width: 0, height: 0, rx: 6 });
        var core = svgEl('circle', { 'class': 'flash', cx: X, cy: Y, r: 2 });
        if (burst !== 'air' && burst !== 'emp' && burst !== 'neutron') svgEl('circle', { 'class': 'scorch', cx: X, cy: Y, r: 12 });
        floatText(X, Y - half - 4, (e.payload || ('Y' + y)) + ' · ' + burst.toUpperCase());
        if (e.doom != null) setDoom(e.doom);
        return tween(850, function (k) {
          var ee = 1 - Math.pow(1 - k, 3), h = half * ee;
          ring.setAttribute('x', f1(X - h)); ring.setAttribute('y', f1(Y - h)); ring.setAttribute('width', f1(2 * h)); ring.setAttribute('height', f1(2 * h));
          ring.setAttribute('opacity', f1(burst === 'air' || burst === 'emp' ? 1 - k * 0.8 : 0.85 - k * 0.6));
          core.setAttribute('r', f1(2 + 14 * Math.sin(Math.PI * Math.min(1, k * 1.4)))); core.setAttribute('opacity', f1(1 - k));
        }).then(function () { core.remove(); return tween(400, function (k) { ring.setAttribute('opacity', f1((burst === 'air' || burst === 'emp' ? 0.2 : 0.25) * (1 - k))); }); }).then(function () { ring.remove(); });
      });
      return Promise.all(ps);
    }
    case 'fizzle': {
      var f = list[0], at2 = cellArg(f.at);
      if (at2) tokAt(tokens, at2).forEach(killTok);
      if (f.reason === 'phantom') { banner('FALSE ALARM', 'The radar contact was a phantom', 'b-doom'); return wait(1300).then(hideBanner); }
      return at2 ? floatText(cx(at2[0]), cy(at2[1]), 'DECOY') : Promise.resolve();
    }
    case 'conventional': {
      return Promise.all(list.map(function (e) {
        var a = cellArg(e.from), b = cellArg(e.at); if (!a || !b) return Promise.resolve();
        var ln = svgEl('line', { 'class': 'ibeam ownN', x1: cx(a[0]), y1: cy(a[1]), x2: cx(a[0]), y2: cy(a[1]) });
        return tween(350, function (k) { ln.setAttribute('x2', f1(cx(a[0]) + (cx(b[0]) - cx(a[0])) * k)); ln.setAttribute('y2', f1(cy(a[1]) + (cy(b[1]) - cy(a[1])) * k)); }).then(function () { ln.remove(); return floatText(cx(b[0]), cy(b[1]), e.hit ? 'HIT' : 'miss'); });
      }));
    }
    case 'combat': {
      return Promise.all(list.map(function (e) {
        var a = cellArg(e.from), b = cellArg(e.to); if (!a || !b) return Promise.resolve();
        var X = (cx(a[0]) + cx(b[0])) / 2, Y = (cy(a[1]) + cy(b[1])) / 2;
        var fl = svgEl('circle', { 'class': 'flash', cx: X, cy: Y, r: 3 });
        floatText(X, Y - 8, typeof e.result === 'string' ? e.result.toUpperCase() : 'CLASH');
        return tween(500, function (k) { fl.setAttribute('r', f1(3 + 8 * k)); fl.setAttribute('opacity', f1(1 - k)); }).then(function () { fl.remove(); });
      }));
    }
    case 'destroyed': {
      list.forEach(function (e) {
        var at = cellArg(e.at); if (!at) return;
        var X = cx(at[0]), Y = cy(at[1]), r = 11;
        svgEl('path', { 'class': 'xmark own' + colOf(e.owner, q), d: 'M' + (X - r) + ' ' + (Y - r) + 'L' + (X + r) + ' ' + (Y + r) + 'M' + (X + r) + ' ' + (Y - r) + 'L' + (X - r) + ' ' + (Y + r) });
      });
      return wait(400);
    }
    case 'capture': {
      list.forEach(function (e) { var at = cellArg(e.at); if (at) floatText(cx(at[0]), cy(at[1]) - 6, 'CAPTURED'); });
      return wait(500);
    }
    case 'headless': {
      var pl = list[0].player;
      banner((PN[pl] || '?').toUpperCase() + ' IS HEADLESS', 'The capital has fallen. No launches for 3 turns.', 'b' + pl);
      return wait(1500).then(hideBanner);
    }
    case 'taboo': {
      var tp = list[0].player;
      banner('THE TABOO IS BROKEN', (PN[tp] || '?') + ' used a nuclear weapon first. ' + (PN[1 - tp] || '?') + ' rallies: +Resolve, +IP.', 'b-doom');
      return wait(1600).then(hideBanner);
    }
    case 'autoIntercept': {
      list.forEach(function (e) { var s = (app.view && app.view.structures || []).find(function (x) { return x.id === e.struct; }); if (s) floatText(cx(s.x), cy(s.y) - 6, 'AUTO-ENGAGE'); });
      return wait(350);
    }
    case 'contact': {
      list.forEach(function (e) { var at = cellArg(e.at); if (at) floatText(cx(at[0]), cy(at[1]) - 6, 'CONTACT!'); });
      return wait(500);
    }
    case 'doom': { setDoom(list[list.length - 1].value); return wait(120); }
    case 'end': return wait(200);
  }
  return Promise.resolve();
}

/* ================= screens ================= */
function renderAll() {
  renderTop(app.screen === 'menu' ? null : app.boardView || app.view);
  if (app.view && (app.screen === 'game' || app.screen === 'pass' || app.screen === 'page')) { renderBoard(app.view, {}); renderPanel(); renderTools(); }
}
function menuArt() {
  var s = '<svg class="menu-art" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice">';
  for (var x = 0; x <= 1000; x += 50) s += '<path d="M' + x + ' 0V700" stroke="var(--grid)"/>';
  for (var y = 0; y <= 700; y += 50) s += '<path d="M0 ' + y + 'H1000" stroke="var(--grid)"/>';
  s += '<g class="own0"><path class="lane" d="M150 600L850 -100" style="opacity:.55"/><g transform="translate(350 400)">' + missileGlyph('spire', [1, -1]) + '</g><g transform="translate(150 600) scale(1.4)">' + GU.spire({}) + '</g></g>';
  s += '<g class="own1"><path class="lane" d="M880 120L0 648" style="opacity:.55"/><g transform="translate(680 240)">' + missileGlyph('slbm', [-1, 0.6]) + '<text class="qmark" x="12" y="-8">?</text></g><g transform="translate(880 120) scale(1.4)">' + GU.leviathan({}) + '</g></g>';
  return s + '</svg>';
}
function loadSaved() { try { var s = localStorage.getItem(SAVE_KEY); if (!s) return null; var d = JSON.parse(s); return d && d.state && !d.state.over ? d : null; } catch (e) { return null; } }
function showMenu() {
  closeModal(); anim.skip = true; app.screen = 'menu'; app.tgt = null; app.sel = null; hideTip();
  renderTop(null);
  var R = screenReg = new Reg(), saved = loadSaved(), ok = D && E;
  var s = '<div class="menu">' + menuArt() + '<h1>ESCHATON</h1><p class="sub">Two players. One board. One shared Doom track. Nothing nuclear is instant.</p><div class="mbtn">';
  if (saved && ok) s += R.btn('Continue (turn ' + (saved.state.turn || 1) + ')', function () { restore(saved); }, 'pri');
  s += R.btn('Play vs AI', aiSetup, saved ? '' : 'pri', !ok) + R.btn('Hotseat', function () { newGame({ hotseat: true }); }, '', !ok) + R.btn('How to Play', function () { showHowTo('menu'); }) + R.btn('Codex', function () { showCodex('menu'); }, '', !D);
  s += '</div>';
  if (!ok) s += '<p class="err">The rules engine (data.js / engine.js) did not load, so a game cannot start.</p>';
  if (ok && !(ESC.ai && ESC.ai.planOrders)) s += '<p class="err">ai.js did not load: the AI opponent will hold position.</p>';
  s += '<p class="foot">' + R.btn('Theme: ' + themeLabel(), function () { cycleTheme(); showMenu(); }, 'sm ghost') + '</p></div>';
  setScreen('opaque', s);
}
function aiSetup() {
  var side = 0;
  function draw() {
    showModal(function (R) {
      return '<h3>Play vs AI</h3><div class="crow"><label>Your side</label><div class="seg">' + R.btn('Blue', function () { side = 0; draw(); }, 'blue' + (side === 0 ? ' on' : '')) + R.btn('Red', function () { side = 1; draw(); }, 'red' + (side === 1 ? ' on' : '')) + '</div><p class="hint">Blue holds the south (rows 9 to 15), Red the north. The game is symmetric and turns are simultaneous.</p></div>' +
        '<div class="crow"><label>Seed (optional)</label><input type="text" id="seedIn" inputmode="numeric" placeholder="random"></div>' +
        '<div class="mbtns">' + R.btn('Cancel', closeModal, 'ghost') + R.btn('Start', function () { var sv = ($('seedIn') || {}).value; closeModal(); newGame({ hotseat: false, human: side, seed: sv }); }, 'pri') + '</div>';
    });
  }
  draw();
}
function newGame(o) {
  var seed = parseInt(o.seed, 10); if (!isFinite(seed)) seed = Math.floor(Math.random() * 4294967295);
  var st = tryCall(function () { return E.newGame({ seed: seed >>> 0 }); }, null);
  if (!st) { showModal(function (R) { return '<h3>Could not start</h3><p class="hint">The engine failed to create a game.</p><div class="mbtns">' + R.btn('OK', closeModal, 'pri') + '</div>'; }); return; }
  app.state = st; app.hotseat = !!o.hotseat; app.human = o.hotseat ? 0 : (o.human | 0); app.ai = 1 - app.human;
  app.current = app.human; app.orders = { 0: null, 1: null }; app.replay = {}; app.sel = null; app.tgt = null; app.tab = 'cmd'; app.phase = 'plan'; app.endHidden = false;
  anim.running = false; anim.skip = false;
  closeModal();
  if (app.hotseat) { save(); showPass(0); return; }
  app.screen = 'game'; hideScreen(); refreshView(); ensureOrders(app.current); renderAll(); save();
  toast('Turn 1', 'You are ' + PN[app.human] + '. Select a piece to give it orders, then End Turn (Space).');
}
function showPass(p) {
  app.screen = 'pass'; app.phase = 'pass'; app.current = p; hideTip(); closeModal();
  renderTop(null);
  var R = screenReg = new Reg();
  setScreen('opaque', '<div class="pass"><p class="cond" style="letter-spacing:.2em">TURN ' + ((app.state && app.state.turn) || 1) + ' &middot; HOTSEAT</p><h2 class="own' + p + '">' + PN[p].toUpperCase() + '</h2><p>Pass the device to ' + PN[p] + '. ' + PN[1 - p] + ', look away.</p>' + R.btn('I am ' + PN[p] + ': show my board', function () { revealFor(p); }, 'pri') + '<p style="margin-top:20px">' + R.btn('Main menu', showMenu, 'sm ghost') + '</p></div>');
}
function revealFor(p) {
  app.current = p; app.screen = 'game'; hideScreen(); ensureOrders(p);
  if (app.replay[p]) { runReplay(p).then(function () { if (app.state.over && app.screen !== 'menu') showEnd(); }); return; }
  app.phase = 'plan'; refreshView(); renderAll(); save();
}
function restore(d) {
  app.state = d.state; app.hotseat = !!d.hotseat; app.human = d.human | 0; app.ai = d.ai != null ? d.ai : 1 - app.human;
  app.current = d.current != null ? d.current : app.human; app.orders = d.orders || { 0: null, 1: null }; app.replay = {};
  app.sel = null; app.tgt = null; app.tab = 'cmd'; app.phase = 'plan'; app.endHidden = false;
  closeModal();
  if (app.state.over) { showEnd(); return; }
  if (app.hotseat && d.phase === 'pass') { showPass(app.current); return; }
  app.screen = 'game'; hideScreen(); refreshView(); ensureOrders(app.current); renderAll();
}
function confirmMenu() {
  showModal(function (R) { return '<h3>Leave to main menu?</h3><p class="hint">' + (app.screen === 'end' ? 'The game is over.' : 'The game is saved and can be continued from the menu.') + '</p><div class="mbtns">' + R.btn('Stay', closeModal, 'ghost') + R.btn('Main menu', function () { save(); showMenu(); }, 'pri') + '</div>'; });
}
function showEnd() {
  var s = app.state; app.screen = 'end'; app.phase = 'over'; app.tgt = null; app.sel = null;
  app.view = clone(s); app.boardView = app.view;
  if (app.tab === 'cmd' || app.tab === 'build') app.tab = 'log';
  renderTop(app.view); renderBoard(app.view, { noOrders: true, ruin: s.winner === 'eschaton' }); renderPanel(); renderTools();
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  save();
  showEndCard();
}
function showEndCard() {
  var s = app.state, R = screenReg = new Reg(), h;
  var sc = [0, 1].map(function (p) { return tryCall(function () { return E.score(s, p); }, null); });
  var reason = s.endReason || '';
  if (s.winner === 'eschaton') {
    h = '<div class="endcard esch"><h2>ESCHATON</h2><p class="lose">Everyone loses.</p><p class="why">' + esc(reason || 'The Doom track reached 100.') + '</p>';
  } else {
    var w = s.winner, title = (w === 0 || w === 1) ? (app.hotseat ? PN[w].toUpperCase() + ' WINS' : (w === app.human ? 'VICTORY' : 'DEFEAT')) : 'GAME OVER';
    h = '<div class="endcard"><h2 class="' + (w === 0 || w === 1 ? 'own' + w : '') + '">' + title + '</h2><p class="why">' + esc(reason) + '</p>';
    if (sc[0] != null) h += '<table><tr><td class="own0"><b>Blue</b></td><td>' + sc[0] + '</td></tr><tr><td class="own1"><b>Red</b></td><td>' + sc[1] + '</td></tr></table><p class="hint">Armistice score: Resolve + 2 &times; population + cells / 5 &minus; Infamy</p>';
  }
  h += '<div class="mbtns" style="justify-content:center">' + R.btn('Review board', function () { app.endHidden = true; hideScreen(); }, 'ghost') + R.btn('New game', function () { app.hotseat ? newGame({ hotseat: true }) : newGame({ hotseat: false, human: app.human }); }) + R.btn('Main menu', showMenu, 'pri') + '</div></div>';
  setScreen('endov', h);
}
function mini(w, h, inner) {
  var s = '<svg viewBox="-4 -4 ' + (w * C + 8) + ' ' + (h * C + 8) + '">';
  for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) s += '<rect x="' + x * C + '" y="' + y * C + '" width="' + C + '" height="' + C + '" fill="var(--table)" stroke="var(--grid)"/>';
  return s + inner + '</svg>';
}
function gl(kind, type, x, y, owner, o, sc) { return glyphAt(kind, type, cx(x), cy(y), owner, o || {}, sc || 1); }
function showHowTo(ret) {
  if (app.screen !== 'page') app.pageReturn = ret || 'menu';
  app.screen = 'page'; hideTip();
  var R = screenReg = new Reg();
  var tok = function (x, y, dir, owner, extra) { return '<g class="own' + owner + '" transform="translate(' + cx(x) + ' ' + cy(y) + ')">' + missileGlyph('spire', dir) + (extra || '') + '</g>'; };
  var cards = [
    ['Win, or everyone loses', mini(5, 2, gl('struct', 'capital', 3, 0, 1) + gl('unit', 'division', 2, 1, 0) + '<path class="ord own0" d="M95 66L122 40" stroke-width="2.5" style="color:var(--p0)"/>' + '<g transform="translate(20 20)" style="color:var(--doom)"><rect x="-14" y="-5" width="28" height="10" rx="5" fill="none" stroke="currentColor"/><rect x="-14" y="-5" width="22" height="10" rx="5" fill="currentColor"/></g>'),
      'Decapitation: march a division into the enemy Capital. Collapse: their Resolve hits 0. Armistice: best score after turn 30. But if Doom reaches 100, the game ends in ESCHATON and both players lose.'],
    ['Simultaneous turns', mini(5, 2, gl('unit', 'division', 1, 1, 0) + gl('unit', 'division', 3, 0, 1) + '<path class="ord" style="color:var(--p0)" d="M60 60L100 40" marker-end="url(#arr0)"/>'),
      'Both players write secret orders (one action per unit, builds, research, intercepts), then everything resolves at once in a fixed order: launches, flight, impacts, ground war, environment.'],
    ['Flight time', mini(6, 2, '<g class="own0"><polyline class="lane" points="' + polyPts([[0, 1], [5, 1]]) + '"/>' + xMark([4, 1], 7) + '<text class="eta" x="175" y="45">ETA 2</text></g>' + gl('unit', 'spire', 0, 1, 0) + tok(2, 1, [1, 0], 0)),
      'Every nuke is a token flying along a public lane (8 directions) at a few cells per turn. Both sides watch it come; only the launcher knows the target and payload. Artillery, Crockett and Reaper are the only instant weapons.'],
    ['Hidden payloads and decoys', mini(5, 2, tok(1, 0, [1, 0], 1, '<text class="qmark" x="11" y="-7">?</text>') + tok(3, 1, [1, 0], 1, '<text class="qmark" x="11" y="-7">?</text>') + '<text x="100" y="74" class="glbl" font-size="10">W2? DECOY?</text>'),
      'Payloads are W1, W2, W3, MIRV or DECOY. A decoy costs the same Doom as a warhead. Arsenal counts are public, so count what the enemy has left against what is in the air.'],
    ['Interceptors', mini(5, 3, sqRect([2, 2], 2, 'cov-a', 0).replace('class="cov-a own0"', 'class="cov-a own0"') + gl('struct', 'abm', 2, 2, 0, { charges: 2, maxCharges: 2 }) + tok(4, 0, [-1, 1], 1) + '<path class="ord ic own0" d="M100 100L150 30"/>'),
      'Select your ABM (vs ICBM, SLBM, MIRV) or SAM (vs bombers, TEL) and assign charges to visible enemy missiles. A charge rolls 70% when the missile comes within 2. Wasted on a decoy; a hit reveals the payload.'],
    ['Launch on Warning', mini(6, 3, sqRect([1, 1], 1, 'cov-r', 0) + gl('struct', 'radar', 1, 1, 0) + gl('unit', 'spire', 4, 2, 0) + '<text class="lowb" x="162" y="99">LoW</text>' + tok(2, 0, [-1, 1], 1)),
      'Give a silo a secret standing order: target and payload. It fires mid-turn the moment an enemy strategic missile enters your radar. Your silo survives, but a decoy or a phantom contact can trip it, and you pay the Doom.'],
    ['Doom', '<svg viewBox="0 0 248 60"><rect x="10" y="22" width="228" height="14" rx="7" fill="var(--table2)" stroke="var(--line)"/><rect x="10" y="22" width="150" height="14" rx="7" fill="var(--doom)"/><path d="M124 16V42M181 16V42" stroke="var(--ink)" stroke-width="2"/><text x="124" y="12" class="clabel" font-size="10">50 BRINK</text><text x="181" y="12" class="clabel" font-size="10">75 MIDNIGHT</text><text x="124" y="54" class="clabel" font-size="10">Launches +2 to +10 &middot; cools 3 on quiet turns</text></svg>',
      'One shared track. Launches, W3 blasts and city strikes raise it. At 50 phantom contacts appear; at 75 both sides lose Resolve each turn. It cools only when nobody launches.'],
    ['Fallout and wind', mini(5, 2, '<rect x="80" y="0" width="40" height="40" fill="url(#fo3)"/><rect x="120" y="0" width="40" height="40" fill="url(#fo2)"/><rect x="160" y="0" width="40" height="40" fill="url(#fo1)"/>' + craterSVG(2, 0, 4) + '<g transform="translate(140 60)" style="color:var(--ink)"><path d="M-14 0H8" stroke="currentColor" stroke-width="2"/><path d="M14 0L6 -5V5Z" fill="currentColor"/></g>'),
      'Ground bursts crater the target and lay fallout downwind; it drifts with the wind (current and next are shown) and decays. Units ending a turn in fallout 2+ die; structures in fallout produce nothing. Air bursts hit 1 harder on the same footprint but leave no fallout and cannot hurt hardened targets. The first player to detonate a nuke breaks the taboo: +Infamy, and the victim rallies (+5 Resolve, +4 IP). Spare interceptor charges auto-engage brand-new launches.'],
    ['Ground war', mini(5, 2, gl('unit', 'division', 1, 1, 0) + gl('unit', 'division', 2, 1, 0) + gl('unit', 'division', 3, 1, 0) + gl('unit', 'division', 2, 0, 1)),
      'Divisions move one cell. Attack strength = 1 + adjacent friendly divisions; strictly greater wins. Massing wins conventional fights, and one W2 deletes the whole mass.'],
    ['Controls', '<svg viewBox="0 0 248 60"><text x="10" y="20" class="clabel" text-anchor="start" font-size="12" style="text-anchor:start">Click piece: actions &middot; click again: cycle stack</text><text x="10" y="38" class="clabel" font-size="12" style="text-anchor:start">Space / Enter: end turn or skip animation</text><text x="10" y="56" class="clabel" font-size="12" style="text-anchor:start">Esc: cancel targeting &middot; hover: details</text></svg>',
      'Pending orders appear on the board as arrows and in the Command tab. End Turn validates them first. In hotseat, pass the device between turns; each player only sees their own view.']
  ];
  var s = '<div class="page">' + R.btn('Back', closePage, 'pri back') + '<h2>HOW TO PLAY</h2><p class="hint">Eschaton is a two-player game of nuclear brinkmanship on a 13&times;15 grid. Each missile is a small game of Chicken played on a public clock.</p><div class="howgrid">';
  cards.forEach(function (c) { s += '<div class="howcard"><h3>' + c[0] + '</h3>' + c[1].replace('<svg ', '<svg ') + '<p>' + c[2] + '</p></div>'; });
  s += '</div></div>';
  setScreen('opaque', s.replace(/<svg viewBox/g, '<svg xmlns="' + NS + '" viewBox'));
  // markers/patterns live in the board defs; howto svgs reference them by id (same document).
}
function closePage() {
  if (app.pageReturn === 'game' || app.pageReturn === 'end') {
    hideScreen(); app.screen = app.pageReturn;
    if (app.pageReturn === 'end' && !app.endHidden) showEndCard();
    renderPanel(); renderTools();
    renderTop(app.boardView);
  } else if (app.pageReturn === 'pass') { app.screen = 'pass'; showPass(app.current); }
  else showMenu();
}
function showCodex(ret, tab) {
  if (app.screen !== 'page') app.pageReturn = ret || 'menu';
  app.screen = 'page'; tab = tab || 'units';
  var R = screenReg = new Reg(), s = '<div class="page">' + R.btn('Back', closePage, 'pri back') + '<h2>CODEX</h2><div class="cxtabs">';
  [['units', 'Units'], ['structs', 'Structures'], ['payloads', 'Warheads'], ['research', 'Research']].forEach(function (t) { s += R.btn(t[1], function () { showCodex(app.pageReturn, t[0]); }, 'sm' + (tab === t[0] ? ' on' : '')); });
  s += '</div><div class="cx">';
  if (tab === 'units') Object.keys(D.UNITS || {}).forEach(function (k) {
    var u = D.UNITS[k];
    s += '<div class="cxcard">' + iconSVG('unit', k, 0, { charges: 2 }) + '<div><h4>' + esc(u.name || k) + '</h4><div class="m">' + (u.cost != null ? u.cost + ' IP' : '') + (u.move != null ? ' &middot; move ' + u.move : '') + (u.hp != null ? ' &middot; ' + u.hp + ' HP' : '') + (u.hardened ? ' hardened' : '') + (arr(u.builtAt).length ? ' &middot; built at ' + u.builtAt.join('/') : '') + (u.requires ? ' &middot; requires ' + esc(u.requires + ' ' + rName(u.requires)) : '') + '</div><p>' + (u.ability ? '<b>' + esc(u.ability) + '.</b> ' : '') + esc(u.text || '') + '</p></div></div>';
  });
  if (tab === 'structs') Object.keys(D.STRUCTS || {}).forEach(function (k) {
    var t = D.STRUCTS[k], inc = t.income || {};
    s += '<div class="cxcard">' + iconSVG('struct', k, 0, { pop: 3, charges: 2, maxCharges: 2 }) + '<div><h4>' + esc(t.name || k) + '</h4><div class="m">' + (t.cost != null ? t.cost + ' IP' : 'not buildable') + ' &middot; ' + (t.hp != null ? t.hp : '?') + ' HP' + (t.hardened ? ' hardened' : '') + (inc.ip ? ' &middot; +' + inc.ip + ' IP' : '') + (inc.rp ? ' +' + inc.rp + ' RP' : '') + (inc.fissile ? ' +' + inc.fissile + ' Fis' : '') + '</div><p>' + esc(t.text || '') + '</p></div></div>';
  });
  if (tab === 'payloads') Object.keys(D.PAYLOADS || {}).forEach(function (k) {
    var p = D.PAYLOADS[k];
    s += '<div class="cxcard"><svg class="ico" viewBox="-18 -18 36 36"><g class="own1">' + missileGlyph(k === 'MIRV' ? 'mirv' : 'spire', [1, -1]) + '</g></svg><div><h4>' + esc(k) + '</h4><div class="m">yield ' + (p.yield != null ? p.yield : '?') + ' &middot; ' + (p.fissile | 0) + ' Fissile + ' + (p.ip | 0) + ' IP' + (p.requires ? ' &middot; requires ' + esc(p.requires + ' ' + rName(p.requires)) : '') + '</div><p>' + esc(p.text || (k === 'DECOY' ? 'Looks identical in flight, costs the same Doom, fizzles at the target.' : k === 'MIRV' ? 'Splits into 3 W1 warheads within 2 of the target on its last step.' : 'Radius ' + Math.max(0, (p.yield | 0) - 1) + ' ground, +1 air.')) + '</p></div></div>';
  });
  if (tab === 'research') arr(D.RESEARCH).forEach(function (r) {
    s += '<div class="cxcard"><div><h4><span class="cond" style="color:var(--muted)">' + esc(r.id) + '</span> ' + esc(r.name) + '</h4><div class="m">' + esc(r.branch) + ' &middot; ' + r.cost + ' RP' + (arr(r.req).length ? ' &middot; requires ' + r.req.join(' + ') : '') + (r.excl ? ' &middot; excludes ' + r.excl : '') + '</div><p>' + esc(r.text || '') + '</p></div></div>';
  });
  s += '</div></div>';
  setScreen('opaque', s);
}

/* ================= persistence ================= */
function saveObj() {
  if (!app.state) return { screen: 'menu' };
  return { v: 1, state: app.state, hotseat: app.hotseat, human: app.human, ai: app.ai, current: app.current, orders: app.orders, phase: app.screen === 'pass' ? 'pass' : 'plan', screen: app.screen };
}
function save() {
  if (!app.state || app.state.over) return;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(saveObj())); } catch (e) {}
}

/* ================= keyboard ================= */
function onKey(e) {
  var tag = (e.target && e.target.tagName) || '';
  if (modalOpen()) { if (e.key === 'Escape') closeModal(); return; }
  if (anim.running && (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape')) { e.preventDefault(); skipAnim(); return; }
  if (e.key === 'Escape') {
    if (app.tgt) { cancelTarget(); return; }
    if (app.screen === 'page') return closePage();
    if (app.sel && app.screen === 'game') { app.sel = null; renderPlan(); }
    return;
  }
  if ((e.key === ' ' || e.key === 'Enter') && !/INPUT|TEXTAREA|SELECT|BUTTON/.test(tag)) {
    if (app.screen === 'game' && app.phase === 'plan') { e.preventDefault(); endTurn(); }
    else if (app.screen === 'pass') { e.preventDefault(); revealFor(app.current); }
  }
}

/* ================= boot ================= */
function initDom() {
  if (app.dom) return; app.dom = true;
  try { var th = localStorage.getItem(THEME_KEY); if (th === 'dark' || th === 'light') document.documentElement.setAttribute('data-theme', th); } catch (e) {}
  var svg = $('board'), vw = W() * C, vh = H() * C;
  svg.setAttribute('viewBox', (-PAD) + ' ' + (-PAD) + ' ' + (vw + PAD * 2) + ' ' + (vh + PAD * 2));
  svg.innerHTML = defsSVG() + ['cells', 'cov', 'zone', 'lanes', 'hl', 'pieces', 'orders', 'missiles', 'hover', 'anim'].map(function (n) { return '<g id="ly-' + n + '"></g>'; }).join('');
  ['cells', 'cov', 'zone', 'lanes', 'hl', 'pieces', 'orders', 'missiles', 'hover', 'anim'].forEach(function (n) { L[n] = $('ly-' + n); });
  L.hover.setAttribute('pointer-events', 'none'); L.anim.setAttribute('pointer-events', 'none');
  svg.addEventListener('click', onBoardClick);
  svg.addEventListener('mousemove', onBoardMove);
  svg.addEventListener('mouseleave', function () { hideTip(); L.hover.innerHTML = ''; });
  document.addEventListener('keydown', onKey);
  $('screen').addEventListener('click', function () { if (anim.running) skipAnim(); });
}
var started = false;
function start(data) {
  if (started) return; started = true;
  D = ESC.data || null; E = ESC.engine || null;
  try { initDom(); } catch (e) { console.error(e); }
  try { if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(function () { return saveObj(); }); } catch (e) {}
  if (!D || !E) { showMenu(); return; }
  var d = data && data.state ? data : null;
  if (d && !d.state.over && d.screen !== 'menu') { tryCall(function () { restore(d); }, null); if (app.screen !== 'menu') return; }
  showMenu();
}
ESC.ui = { start: start, app: app, showMenu: showMenu, _t: { newGame: newGame, endTurn: endTurn, skipAnim: skipAnim, groupActions: groupActions, unitActions: unitActions, chooseGroup: chooseGroup, pickActionTarget: pickActionTarget, renderPlan: renderPlan, showHowTo: showHowTo, showCodex: showCodex, showEnd: showEnd, anim: anim, ord: ord } };
try {
  var hot = window.claude && window.claude.hot;
  if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
} catch (e) { console.error(e); start({}); }
})();
