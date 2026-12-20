/* Eschaton v1 — static game data (ESC.data). See ../bible/00_spine.md and CONTRACT.md. */
(function () {
  'use strict';
  var ESC = globalThis.ESC = globalThis.ESC || {};

  var GROUND = ['industry', 'city', 'capital'];

  var UNITS = {
    division: { id: 'division', name: 'Division', cost: 3, move: 1, hp: 1, hardened: false, builtAt: GROUND, requires: null,
      ability: 'Massed Assault',
      text: 'Moves 1 (king move) or attacks an adjacent enemy unit. Strength = 1 + adjacent friendly Divisions (+1 when defending on its own structure). Strictly greater strength destroys the defender and advances into its cell; vs. a non-Division, strength 2+ wins. The only unit that captures structures and territory. Entering the enemy Capital wins the game. Cannot attack while standing in fallout.' },
    recon: { id: 'recon', name: 'Recon', cost: 2, move: 2, hp: 1, hardened: false, builtAt: GROUND, requires: null,
      ability: 'Eyes',
      text: 'Moves up to 2. Reveals every hidden enemy unit (subs, scooted TELs), buried sapper charge and loaded cannon shell within 2.' },
    crockett: { id: 'crockett', name: 'Crockett', cost: 4, move: 1, hp: 1, hardened: false, builtAt: GROUND, requires: null,
      ability: 'Pocket Nuke',
      text: 'Fires its own built-in W1 (no arsenal, no Fissile) at any cell within 2, instantly (air burst unless ground is chosen). One shot, then inert. Firing at maximum range: 1/3 chance the team irradiates itself and dies. +3 Doom. Miniaturization: range 3, risk only at range 3.' },
    cannon: { id: 'cannon', name: 'Atomic Cannon', cost: 5, move: 1, hp: 1, hardened: false, builtAt: GROUND, requires: null,
      ability: 'Shell Game',
      text: 'Each turn either fires conventionally at a cell within 3 (50% to kill a 1-HP unit there, no Doom) or fires its secret nuclear shell (instant, uninterceptable, +3 Doom). Load Shell: special action that moves a W1 (W2 with Miniaturization) from the arsenal into the cannon. Whether a cannon holds a shell is hidden unless an enemy Recon is within 2.' },
    tel: { id: 'tel', name: 'TEL', cost: 6, move: 1, hp: 1, hardened: false, builtAt: GROUND, requires: null,
      ability: 'Shoot & Scoot',
      text: 'Launches a tactical missile (W1/W2/Decoy) along a lane, range 2-6, speed 3 (+3 Doom). In the same turn it may also Scoot up to 2 cells, becoming hidden until an enemy Recon spots it or it launches again without scooting. Extended-Range TEL: range 9, speed 4.' },
    sapper: { id: 'sapper', name: 'Sapper', cost: 4, move: 1, hp: 1, hardened: false, builtAt: GROUND, requires: null,
      ability: 'Buried Charge',
      text: 'Plants a hidden W1 (from the arsenal) on its own cell with a secret 1-3 turn timer (+3 Doom when planted). Timer ticks at the end of each following turn; at zero it detonates as a ground burst (crater + fallout). The sapper may walk away.' },
    reaper: { id: 'reaper', name: 'Reaper', cost: 7, move: 1, hp: 1, hardened: false, builtAt: GROUND, requires: 'W3',
      ability: 'Neutron Kill',
      text: 'Instantly fires a W1 (from the arsenal) at a cell within 4: kills every non-hardened unit within 1, leaves structures intact. No crater, fallout or soot. +2 Doom, +1 Infamy. Requires Enhanced Radiation.' },
    genie: { id: 'genie', name: 'Genie Wing', cost: 6, move: 3, hp: 1, hardened: false, builtAt: ['airbase'], requires: null,
      ability: 'Formation Killer',
      text: 'Flies up to 3 (ignores terrain). Patrol: set a patrol cell within 3. Every enemy bomber whose flight passes within 1 of that cell is destroyed (decoys included) and the Genie is consumed. Cannot engage Stand-off Cruise final legs.' },
    spire: { id: 'spire', name: 'Spire', cost: 10, move: 0, hp: 2, hardened: true, builtAt: ['silo'], requires: null,
      ability: 'Hardened + Standing Orders',
      text: 'Silo ICBM, 2 HP, hardened (immune to air bursts and fallout). Launches along any lane at range 2+, speed 5 (+6 Doom); reloads in 2 turns. May hold a secret Launch-on-Warning standing order that fires automatically when an enemy strategic missile enters your radar coverage. With Fractional Orbital it may launch as a Halo (FOBS): invisible, uninterceptable, never trips LoW, +8 Doom, +2 Infamy.' },
    hydra: { id: 'hydra', name: 'Hydra', cost: 14, move: 0, hp: 2, hardened: true, builtAt: ['silo'], requires: 'W5',
      ability: 'Split',
      text: 'MIRV silo, 2 HP, hardened. Launches a MIRV (or Decoy) along a lane, speed 4 (+8 Doom). On arrival it splits into 3 W1 detonations at cells you choose within 2 of the target (adjustable each turn while in flight). Interception before arrival kills all three. May hold a Launch-on-Warning order. Requires MIRV Bus.' },
    leviathan: { id: 'leviathan', name: 'Leviathan', cost: 12, move: 2, hp: 1, hardened: false, builtAt: ['sea'], requires: null,
      ability: 'Silent Running',
      text: 'Ballistic-missile sub. Moves up to 2 sea cells. Always hidden except the turn it fires or when detected (Recon or Watchtower within 2). Launches along a lane, speed 6 (+6 Doom); reloads in 2 turns. Survives decapitation. With Second-Strike Doctrine it may hold a Ride-Out standing order.' },
    raven: { id: 'raven', name: 'Raven', cost: 8, move: 0, hp: 1, hardened: false, builtAt: ['airbase'], requires: null,
      ability: 'Recall',
      text: 'Strategic bomber; must be within 1 of a friendly Airbase to launch. Flies a king-step path to any cell, speed 3 (+6 Doom). Each turn it may be recalled (refund 3 Doom, payload returns to the arsenal, bomber returns) or retargeted. Shot down by SAM and Genie, not ABM. Trips Launch-on-Warning.' },
    kraken: { id: 'kraken', name: 'Kraken', cost: 10, move: 2, hp: 1, hardened: false, builtAt: ['sea'], requires: 'D6',
      ability: 'Coastal Apocalypse',
      text: 'Doomsday torpedo sub; hidden like a Leviathan. Launches itself through the sea (speed 2) at a coastal land cell. Invisible in flight, immune to ABM and SAM. Detonates as a salted W3 ground burst (built-in, no arsenal): permanent fallout. +10 Doom, +3 Infamy. Requires Doomsday Torpedo.' }
  };

  var STRUCTS = {
    capital: { id: 'capital', name: 'Capital', cost: null, hp: 5, hardened: true, income: { ip: 2, rp: 2, fissile: 0 },
      text: 'Population 5, hardened. +2 IP, +2 RP. Each damage point costs 5 Resolve. Builds ground units. Its loss makes you Headless; an enemy Division entering it wins the game. Gives radar coverage radius 1.' },
    city: { id: 'city', name: 'City', cost: null, hp: 3, hardened: false, income: { ip: 1, rp: 0, fissile: 0 },
      text: 'HP = population. +1 IP. Each damage point costs 1 pop and 2 Resolve. Builds ground units. Population counts toward the armistice score.' },
    industry: { id: 'industry', name: 'Industry', cost: 8, hp: 2, hardened: false, income: { ip: 3, rp: 0, fissile: 0 },
      text: '+3 IP. Builds ground units on adjacent empty cells.' },
    lab: { id: 'lab', name: 'Lab', cost: 8, hp: 2, hardened: false, income: { ip: 0, rp: 5, fissile: 0 },
      text: '+5 RP.' },
    reactor: { id: 'reactor', name: 'Reactor', cost: 10, hp: 2, hardened: false, income: { ip: 0, rp: 0, fissile: 1 },
      text: '+1 Fissile.' },
    airbase: { id: 'airbase', name: 'Airbase', cost: 8, hp: 1, hardened: false, income: { ip: 0, rp: 0, fissile: 0 },
      text: 'Builds Ravens and Genie Wings on adjacent empty cells. Ravens launch from it.' },
    abm: { id: 'abm', name: 'ABM Battery', cost: 8, hp: 1, hardened: false, income: { ip: 0, rp: 0, fissile: 0 },
      text: '2 charges, radius 2. Assign a charge to a visible enemy ICBM/SLBM/MIRV: it rolls once (70%) when the missile first comes within 2. Reloads 1 charge every 2 turns.' },
    sam: { id: 'sam', name: 'SAM Site', cost: 5, hp: 1, hardened: false, income: { ip: 0, rp: 0, fissile: 0 },
      text: '2 charges, radius 2. Assign a charge to a visible enemy Raven or TEL missile: 70% when it first comes within 2. Reloads 1 charge every 2 turns.' },
    radar: { id: 'radar', name: 'Watchtower', cost: 5, hp: 1, hardened: false, income: { ip: 0, rp: 0, fissile: 0 },
      text: 'Radar coverage radius 4: Launch-on-Warning triggers on enemy strategic missiles inside it, and tracked missiles show a 3-cell predicted impact zone. Detects subs within 2.' }
  };

  var PAYLOADS = {
    W1: { id: 'W1', yield: 1, fissile: 1, ip: 1, requires: null },
    W2: { id: 'W2', yield: 2, fissile: 2, ip: 2, requires: null },
    W3: { id: 'W3', yield: 3, fissile: 4, ip: 3, requires: 'F4' },
    MIRV: { id: 'MIRV', yield: 1, fissile: 3, ip: 4, requires: 'W5' },
    DECOY: { id: 'DECOY', yield: 0, fissile: 0, ip: 2, requires: null }
  };

  function R(id, branch, name, cost, req, excl, text) {
    return { id: id, branch: branch, name: name, cost: cost, req: req, excl: excl, text: text };
  }

  var RESEARCH = [
    R('F1', 'Fissile', 'Breeder Reactors', 40, [], null, 'Reactors produce +1 Fissile.'),
    R('F2', 'Fissile', 'Gas Centrifuges', 60, ['F1'], null, 'W2 costs 1 Fissile less.'),
    R('F3', 'Fissile', 'Tritium Boosting', 60, ['F1'], null, 'Your W1 detonations deal at least 1 damage one ring further (ground W1 hits radius 1).'),
    R('F4', 'Fissile', 'Thermonuclear Staging', 100, ['F2'], null, 'Unlocks W3 assembly.'),
    R('F5a', 'Fissile', 'Salted Casings', 80, ['F4'], 'F5b', 'You may choose salted ground bursts: permanent fallout, +3 Infamy, +3 Doom.'),
    R('F5b', 'Fissile', 'Clean Design', 80, ['F4'], 'F5a', 'Your fallout is placed 1 level lower, and strikes that damage no city never earn Infamy.'),

    R('W1', 'Warhead Design', 'Miniaturization', 50, [], null, 'Crockett range 3 (self-irradiation only at range 3); Atomic Cannons may load W2 shells.'),
    R('W2', 'Warhead Design', 'Dial-a-Yield', 60, [], null, 'At launch you may set a lower yield; the Fissile difference is refunded.'),
    R('W3', 'Warhead Design', 'Enhanced Radiation', 70, [], null, 'Unlocks the Reaper.'),
    R('W4', 'Warhead Design', 'EMP Optimization', 80, ['W1'], null, 'Unlocks the EMP burst mode (W2+): no damage, disables enemy units and structures within 3 for a turn.'),
    R('W5', 'Warhead Design', 'MIRV Bus', 120, ['W1', 'F2'], null, 'Unlocks the MIRV payload and the Hydra.'),
    R('W6', 'Warhead Design', 'Penetration Aids', 70, [], null, 'Each of your strategic missiles ignores the first successful interception against it.'),

    R('D1', 'Delivery', 'Solid Fuel', 50, [], null, 'Spire/Hydra/Leviathan missiles +2 speed; Spire reload becomes 1 turn.'),
    R('D2', 'Delivery', 'Extended-Range TEL', 40, [], null, 'TEL range 9, speed 4.'),
    R('D3', 'Delivery', 'Quiet Hulls', 70, [], null, 'Your subs are detected only by adjacent enemy units or radar.'),
    R('D4', 'Delivery', 'Fractional Orbital', 110, ['D1'], null, 'Unlocks the Halo (FOBS) launch mode for Spires.'),
    R('D5', 'Delivery', 'Stand-off Cruise', 60, [], null, 'Ravens release within 3 of the target: that final leg cannot be engaged by SAM or Genie (nor recalled).'),
    R('D6', 'Delivery', 'Doomsday Torpedo', 130, ['D3'], null, 'Unlocks the Kraken.'),

    R('A1', 'Defense & Detection', 'Phased Array', 50, [], null, 'Watchtower radius +2.'),
    R('A2', 'Defense & Detection', 'Hit-to-Kill', 60, [], null, 'Intercept chance 85%.'),
    R('A3', 'Defense & Detection', 'Layered Defense', 80, ['A2'], null, 'ABM/SAM hold 3 charges and reload 1 every turn.'),
    R('A4', 'Defense & Detection', 'ASW Network', 60, [], null, 'Recon, Watchtower and Leviathan detect subs (and Krakens) within 3.'),
    R('A5', 'Defense & Detection', 'Decoy Discrimination', 90, ['A1'], null, 'Enemy missiles inside your radar coverage are shown as DECOY or REAL when 1 step from impact.'),
    R('A6', 'Defense & Detection', 'Strategic Defense Initiative', 160, ['A3'], null, 'Each turn one enemy ballistic missile is auto-intercepted (85%) on its launch step. While you research it, your opponent gains +1 RP per turn.'),

    R('I1', 'Industry & Economy', 'Automation', 40, [], null, 'Industry +1 IP.'),
    R('I2', 'Industry & Economy', 'Dispersed Industry', 60, [], null, 'Industry and Labs +1 HP.'),
    R('I3', 'Industry & Economy', 'War Economy', 60, [], null, '+3 IP per turn while Doom >= 50, but -1 Resolve per turn while Doom >= 50.'),
    R('I4', 'Industry & Economy', 'Research Universities', 50, [], null, 'Labs +2 RP.'),
    R('I5', 'Industry & Economy', 'Hardened Bunkers', 80, ['I2'], null, 'Labs, Reactors and Industry become hardened (immune to air bursts).'),

    R('C1', 'Civil Defense', 'Fallout Shelters', 50, [], null, 'Cities take 1 less damage from every detonation; fallout no longer stops city income.'),
    R('C2a', 'Civil Defense', 'Evacuation Plans', 60, [], 'C2b', 'Action Evacuate (one city per turn): its damage this turn is halved (round down), but it produces nothing for 2 turns.'),
    R('C2b', 'Civil Defense', 'Swiss Model', 60, [], 'C2a', 'All your cities are hardened against air bursts.'),
    R('C3', 'Civil Defense', 'Propaganda Ministry', 50, [], null, '+1 Resolve per turn while Doom < 50.'),
    R('C4', 'Civil Defense', 'Continuity of Government', 90, ['C1'], null, 'You never become Headless: if the Capital falls, government moves instantly to your largest city.'),

    R('K1', 'Command & Doctrine', 'Permissive Action Links', 40, [], null, 'Your standing orders ignore phantom contacts.'),
    R('K2', 'Command & Doctrine', 'Flexible Response', 60, [], null, 'Your tactical launches (Cannon, Crockett, TEL, Reaper, Sapper) cost 1 less Doom.'),
    R('K3', 'Command & Doctrine', 'Dead Hand', 100, ['K1'], null, 'If you become Headless, every Spire, Hydra and Leviathan you own fires immediately (standing-order target, else the enemy\'s most populous city it can reach).'),
    R('K4', 'Command & Doctrine', 'Madman Doctrine', 80, [], null, 'Your arsenal counts are hidden from the opponent.'),
    R('K5', 'Command & Doctrine', 'Brinkmanship', 70, [], null, 'Once per turn, Raise the Stakes: +5 Doom and +1 Infamy to you; if Doom is then 50+, the opponent loses 2 Resolve. Counts as a launch (no Doom cooling that turn).'),
    R('K6', 'Command & Doctrine', 'Hotline', 50, [], null, 'If neither player launches this turn, Doom cools 8 instead of 3 and both players gain +1 Resolve.'),
    R('K7', 'Command & Doctrine', 'Second-Strike Doctrine', 70, [], null, 'Spires and Leviathans may hold Ride-Out standing orders: they fire only after one of your structures is destroyed by a nuke. Decoys and phantoms never trip them.')
  ];

  // Blue (player 0). Red is mirrored with y' = 14 - y.
  var SETUP = {
    structures: [
      { type: 'capital', x: 6, y: 13, pop: 5 },
      { type: 'city', x: 3, y: 12, pop: 3 }, { type: 'city', x: 9, y: 12, pop: 3 },
      { type: 'city', x: 2, y: 10, pop: 2 }, { type: 'city', x: 10, y: 10, pop: 2 },
      { type: 'industry', x: 5, y: 11 }, { type: 'industry', x: 7, y: 11 },
      { type: 'lab', x: 6, y: 11 },
      { type: 'reactor', x: 4, y: 13 },
      { type: 'airbase', x: 8, y: 13 },
      { type: 'abm', x: 6, y: 12 },
      { type: 'radar', x: 6, y: 10 }
    ],
    units: [
      { type: 'spire', x: 10, y: 14 },
      { type: 'cannon', x: 4, y: 10 }, { type: 'cannon', x: 8, y: 10 },
      { type: 'division', x: 2, y: 9 }, { type: 'division', x: 4, y: 9 }, { type: 'division', x: 6, y: 9 },
      { type: 'division', x: 8, y: 9 }, { type: 'division', x: 10, y: 9 },
      { type: 'recon', x: 6, y: 8 },
      { type: 'leviathan', x: 0, y: 11 }
    ]
  };

  ESC.data = {
    W: 13, H: 15, SEA_COLS: [0, 12], MAX_TURNS: 30,
    UNITS: UNITS,
    STRUCTS: STRUCTS,
    PAYLOADS: PAYLOADS,
    RESEARCH: RESEARCH,
    DOOM: { launch: { cannon: 3, crockett: 3, tel: 3, sapper: 3, reaper: 2, spire: 6, slbm: 6, raven: 6, mirv: 8, fobs: 8, kraken: 10 },
      w3: 2, city: 4, salted: 3, cool: 3, hotlineCool: 8, ravenRefund: 3, brink: 50, midnight: 75 },
    INFAMY: { firstUse: 4, city: 2, reaper: 1, salted: 3, fobs: 2, kraken: 3, falseLaunch: 2 },
    TABOO: { rallyResolve: 5, rallyIP: 4 },
    SETUP: SETUP,
    START: { ip: 6, rp: 10, fissile: 2, resolve: 30, arsenal: { W1: 2, W2: 1, W3: 0, DECOY: 1, MIRV: 0 } }
  };

  if (typeof module !== 'undefined') module.exports = ESC;
})();
