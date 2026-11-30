// live/scenes/MenuScene.js — Neon Stereochemistry Lab Title Screen + 5-Mode 3D Chiral Cycle + Save Register [J] + 2-Step Exit [Q]
import Phaser from 'phaser';
import { COLORS, GAME_W, GAME_H, LEVELS, ATOM_TYPES } from '../config.js';
import { ENANTIOMERS } from '../enantiomers.js';
import { VERSION } from '../version.js';
import { saveManager, MAX_SLOTS } from '../saveManager.js';
import { CHIRAL } from '../chiral-wasm.js';
import { computeChirality, cipRankOf, getCipRankedAtoms, rotateAtoms3D } from '../utils.js';

// Original v1.64 atom & neon palettes for the slowly spinning "(c) 2026 Douglas P. Stoothoff" credit line
const CREDIT_ATOM_COLORS = ['#607d8b', '#eceff1', '#ef5350', '#42a5f5', '#ffa726'];
const CREDIT_NEON_COLORS = [
  '#ff0080', '#ff4400', '#ffaa00', '#aaff00', '#00ffaa',
  '#00e5ff', '#0088ff', '#aa00ff', '#ff00cc',
];

// Title enantiomer cycle cadence & pool cutoff (Cycles 1..73 = 73 missions; Cycle 74+ = full 329-molecule aggregate)
const ROTATIONS_PER_CYCLE = 5;
const CYCLE_RADIANS = ROTATIONS_PER_CYCLE * Math.PI * 2;
const MISSION_ONLY_CYCLES = 73;

const TETRA_SLOTS = [
  [0.0,  -0.92,  0.26],
  [0.84,  0.48,  0.34],
  [-0.84, 0.48,  0.16],
  [0.0,  -0.06, -0.96],
];

// 16 cohesive laboratory holographic fade-out / fade-in kinetic methods (16 x 16 = 256 pairs)
const TRANSITION_METHODS = [
  'radial_expand',
  'radial_condense',
  'helical_vortex',
  'spectral_scan_v',
  'spectral_scan_h',
  'depth_recede',
  'harmonic_ripple',
  'cip_cascade',
  'bond_lattice_peel',
  'mirror_shear',
  'polarimeter_eclipse',
  'orbit_dispersion',
  'crystalline_shimmer',
  'zenith_lift',
  'phase_shutter',
  'quantum_interferometer',
];

// 24 curated dual-tone laboratory spectral families (HSL degrees) + continuous hue drift
const PALETTE_FAMILIES = [
  [188, 38],  [265, 155], [210, 14],  [148, 46],  [236, 336], [176, 26],
  [218, 76],  [282, 178], [198, 22],  [244, 48],  [202, 312], [184, 8],
  [192, 42],  [272, 162], [172, 10],  [196, 52],  [158, 304], [214, 34],
  [164, 292], [254, 40],  [204, 348], [168, 44],  [330, 186], [190, 56],
];

const COLOR_MODES = [
  'matched_pair',
  'complementary_LR',
  'split_complement',
  'prism_drift',
  'atom_halo_blend',
  'counter_ring_glow',
];

const ORNAMENT_STYLES = [
  'single_orbital',
  'double_counter_rings',
  'hex_lattice',
  'oct_lattice',
  'polarimeter_dial',
  'spark_constellation',
  'precision_reticle',
  'chiral_brackets',
];

const EASE_NAMES = ['sineInOut', 'cubicInOut', 'quinticSoft', 'backGentle', 'expGrace'];
const LR_PHASES = ['sync', 'echo_LR', 'echo_RL'];

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16),
  };
}

function hslToHexInt(hDeg, s, l) {
  const h = (((hDeg % 360) + 360) % 360) / 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h * 6) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  const seg = Math.floor(h * 6);
  if (seg === 0) { r = c; g = x; }
  else if (seg === 1) { r = x; g = c; }
  else if (seg === 2) { g = c; b = x; }
  else if (seg === 3) { g = x; b = c; }
  else if (seg === 4) { r = x; b = c; }
  else { r = c; b = x; }
  const ri = Math.max(0, Math.min(255, Math.round((r + m) * 255)));
  const gi = Math.max(0, Math.min(255, Math.round((g + m) * 255)));
  const bi = Math.max(0, Math.min(255, Math.round((b + m) * 255)));
  return (ri << 16) | (gi << 8) | bi;
}

function lerpHexInt(cA, cB, t) {
  const u = Math.max(0, Math.min(1, t));
  const rA = (cA >> 16) & 255, gA = (cA >> 8) & 255, bA = cA & 255;
  const rB = (cB >> 16) & 255, gB = (cB >> 8) & 255, bB = cB & 255;
  const r = Math.round(rA + (rB - rA) * u);
  const g = Math.round(gA + (gB - gA) * u);
  const b = Math.round(bA + (bB - bA) * u);
  return (r << 16) | (g << 8) | b;
}

function evalEase(name, x) {
  const t = Math.max(0, Math.min(1, x));
  if (name === 'cubicInOut') return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  if (name === 'quinticSoft') return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
  if (name === 'backGentle') {
    const c = 0.85;
    return t < 0.5
      ? (Math.pow(2 * t, 2) * ((c + 1) * 2 * t - c)) / 2
      : (Math.pow(2 * t - 2, 2) * ((c + 1) * (t * 2 - 2) + c) + 2) / 2;
  }
  if (name === 'expGrace') return t <= 0 ? 0 : (t >= 1 ? 1 : (1 - Math.pow(2, -8 * t)) / (1 - Math.pow(2, -8)));
  return 0.5 - 0.5 * Math.cos(Math.PI * t);
}

function cloneAtoms(atoms) {
  return atoms.map((a) => ({ type: a.type, x: a.x, y: a.y, z: a.z }));
}

function normalizeToS(atoms) {
  const copy = cloneAtoms(atoms);
  if (computeChirality(copy) === 'R') {
    for (const a of copy) a.x = -a.x;
  }
  return copy;
}

function cloneGraph(graph) {
  return {
    kind: graph.kind,
    bondLen: graph.bondLen,
    nodes: graph.nodes.map((n) => ({ ...n })),
    bonds: graph.bonds.map((b) => ({ ...b })),
    planeLoop: graph.planeLoop ? [...graph.planeLoop] : null,
    angleArc: graph.angleArc ? { ...graph.angleArc } : null,
    piBond: graph.piBond ? { ...graph.piBond } : null,
    mesoAxis: graph.mesoAxis ? { ...graph.mesoAxis } : null,
    ionicKind: graph.ionicKind || null,
  };
}

function mirrorGraphX(graph) {
  const m = cloneGraph(graph);
  for (const n of m.nodes) n.x = -n.x;
  return m;
}

function shortCompoundName(raw) {
  const s = String(raw || 'Chiral Stereocenter').replace(/\s*\([^)]*\)\s*$/g, '').trim();
  return s.length > 34 ? `${s.slice(0, 31)}…` : s;
}

// ---- Extended 5-Mode 3D Molecular Graph Builders (Tetrahedral, Square-Planar Pt2+, Rigid C=C Alkene, Puckered Chair, Dual-Center C2-C3) ----
function buildTetraGraph(atoms, ionicKind = null) {
  const norm = normalizeToS(atoms);
  const ranked = getCipRankedAtoms(norm);
  const prioByIdx = {};
  ranked.forEach((r) => { prioByIdx[r.idx] = r.priority; });
  const nodes = [
    { x: 0, y: 0, z: 0, isCenter: true, label: 'C*', radius: 17, prio: 0 },
    ...norm.map((a, idx) => ({ x: a.x, y: a.y, z: a.z, type: a.type, isCenter: false, prio: prioByIdx[idx] || (idx + 1) })),
  ];
  const bonds = [
    { a: 0, b: 1, style: 'wedge3d' },
    { a: 0, b: 2, style: 'wedge3d' },
    { a: 0, b: 3, style: 'wedge3d' },
    { a: 0, b: 4, style: 'wedge3d' },
  ];
  const left = { kind: 'TETRA_3D', bondLen: 78, nodes, bonds, ionicKind };
  const right = mirrorGraphX(left);
  return { left, right, labelL: '(S)-ENANTIOMER', labelR: '(R)-ENANTIOMER' };
}

function buildSquarePlanarGraphs(sq) {
  const metal = sq.metal || 'Pt2';
  const corners = sq.corners || ['Cl', 'Cl', 'NH2', 'NH2'];
  // Build distinct CIS (90° adjacent identical ligands) on Left and TRANS (180° opposite) on Right!
  const uniq = [...new Set(corners)];
  const aLig = uniq[0] || 'Cl';
  const bLig = uniq[1] || 'NH2';
  const cisLigands   = [aLig, aLig, bLig, bLig];
  const transLigands = [aLig, bLig, aLig, bLig];
  const makeSide = (ligs, isCis) => {
    const pts = [
      [ 0.72, -0.72, 0],
      [ 0.72,  0.72, 0],
      [-0.72,  0.72, 0],
      [-0.72, -0.72, 0],
    ];
    const nodes = [
      { x: 0, y: 0, z: 0, type: metal, isCenter: true, isMetalCenter: true, label: (ATOM_TYPES[metal]?.label || 'Pt²⁺'), radius: 20, prio: 0 },
      ...ligs.map((type, i) => ({
        x: pts[i][0], y: pts[i][1], z: pts[i][2],
        type,
        dispLabel: type === 'NH2' ? 'NH₃' : null,
        isCenter: false,
        prio: i + 1,
      })),
    ];
    rotateAtoms3D(nodes, 0.42, 0.56, 0.14);
    return {
      kind: 'SQUARE_PLANAR',
      bondLen: 76,
      nodes,
      bonds: [
        { a: 0, b: 1, style: 'dative' },
        { a: 0, b: 2, style: 'dative' },
        { a: 0, b: 3, style: 'dative' },
        { a: 0, b: 4, style: 'dative' },
      ],
      planeLoop: [1, 2, 3, 4],
      angleArc: isCis ? { mode: 'cis', iA: 1, iB: 2, color: 0x00e676 } : { mode: 'trans', iA: 1, iB: 3, color: 0xffab00 },
    };
  };
  return {
    left: makeSide(cisLigands, true),
    right: makeSide(transLigands, false),
    labelL: 'CIS-90° PLANAR',
    labelR: 'TRANS-180° PLANAR',
  };
}

function buildAlkeneGraphs(al) {
  // Left = true (Z) (high-CIP groups on SAME side); Right = true (E) (high-CIP on OPPOSITE sides)
  const lHi = cipRankOf(al.leftTop) >= cipRankOf(al.leftBot) ? al.leftTop : al.leftBot;
  const lLo = lHi === al.leftTop ? al.leftBot : al.leftTop;
  const rHi = cipRankOf(al.rightTop) >= cipRankOf(al.rightBot) ? al.rightTop : al.rightBot;
  const rLo = rHi === al.rightTop ? al.rightBot : al.rightTop;

  const makeSide = (lt, lb, rt, rb, isZ) => {
    const nodes = [
      { x: -0.36, y:  0.00, z: 0, isCenter: true, label: 'C', radius: 13, prio: 0 },
      { x:  0.36, y:  0.00, z: 0, isCenter: true, label: 'C', radius: 13, prio: 0 },
      { x: -0.86, y: -0.58, z: 0, type: lt, isCenter: false, prio: 1, isHi: true },
      { x: -0.86, y:  0.58, z: 0, type: lb, isCenter: false, prio: 3, isHi: false },
      { x:  0.86, y: -0.58, z: 0, type: rt, isCenter: false, prio: isZ ? 2 : 4, isHi: isZ },
      { x:  0.86, y:  0.58, z: 0, type: rb, isCenter: false, prio: isZ ? 4 : 2, isHi: !isZ },
    ];
    rotateAtoms3D(nodes, 0.34, 0.30, 0.08);
    return {
      kind: 'ALKENE_EZ',
      bondLen: 76,
      nodes,
      bonds: [
        { a: 0, b: 1, style: 'double' },
        { a: 0, b: 2, style: 'sigma_hi' },
        { a: 0, b: 3, style: 'sigma' },
        { a: 1, b: 4, style: isZ ? 'sigma_hi' : 'sigma' },
        { a: 1, b: 5, style: isZ ? 'sigma' : 'sigma_hi' },
      ],
      piBond: { a: 0, b: 1 },
    };
  };
  return {
    left: makeSide(lHi, lLo, rHi, rLo, true),
    right: makeSide(lHi, lLo, rLo, rHi, false),
    labelL: '(Z)-ALKENE (SAME)',
    labelR: '(E)-ALKENE (OPP)',
  };
}

function buildChairGraphs(ch) {
  const makeSide = (isAxial) => {
    const nodes = [];
    const r = 0.62;
    for (let k = 0; k < 6; k++) {
      const ang = (Math.PI / 3) * k;
      nodes.push({
        x: Math.cos(ang) * r,
        y: (k % 2 === 0 ? 0.17 : -0.17),
        z: Math.sin(ang) * r,
        isCenter: true,
        isRingC: true,
        label: '',
        radius: 6,
        prio: 0,
      });
    }
    // Substituent 1 on C0 (k=0, y=+0.17 -> axial points +y, equatorial points outward +x)
    // Substituent 2 on C3 (k=3, y=-0.17 -> axial points -y, equatorial points outward -x)
    const s1 = isAxial
      ? { x:  r,        y:  0.86, z: 0, type: ch.sub1, isCenter: false, prio: 1 }
      : { x:  r + 0.44, y: -0.02, z: 0, type: ch.sub1, isCenter: false, prio: 1 };
    const s2 = isAxial
      ? { x: -r,        y: -0.86, z: 0, type: ch.sub2, isCenter: false, prio: 2 }
      : { x: -r - 0.44, y:  0.02, z: 0, type: ch.sub2, isCenter: false, prio: 2 };
    nodes.push(s1, s2);
    // Tilt so the classic puckered cyclohexane chair silhouette reads immediately in 3D
    rotateAtoms3D(nodes, 0.32, 0.42, -0.18);
    return {
      kind: 'CONFORMER_CHAIR',
      bondLen: 76,
      nodes,
      bonds: [
        { a: 0, b: 1, style: 'ring' },
        { a: 1, b: 2, style: 'ring' },
        { a: 2, b: 3, style: 'ring' },
        { a: 3, b: 4, style: 'ring' },
        { a: 4, b: 5, style: 'ring' },
        { a: 5, b: 0, style: 'ring' },
        { a: 0, b: 6, style: isAxial ? 'axial' : 'equatorial' },
        { a: 3, b: 7, style: isAxial ? 'axial' : 'equatorial' },
      ],
    };
  };
  return {
    left: makeSide(false),
    right: makeSide(true),
    labelL: 'EQUATORIAL CHAIR',
    labelR: 'AXIAL RING-FLIP',
  };
}

function buildDualCenterGraphs(dual) {
  const pick3 = (atoms) => {
    const filtered = atoms.filter((a) => a.type !== 'C');
    const src = filtered.length >= 3 ? filtered.slice(0, 3) : atoms.slice(0, 3);
    return src.map((a) => a.type);
  };
  const g1 = pick3(dual.c1Atoms);
  const g2 = pick3(dual.c2Atoms);
  const nodes = [
    { x: -0.38, y:  0.00, z:  0.00, isCenter: true, label: 'C2', radius: 13, prio: 0 },
    { x:  0.38, y:  0.00, z:  0.00, isCenter: true, label: 'C3', radius: 13, prio: 0 },
    // Three staggered tetrahedral substituents on C2
    { x: -0.78, y: -0.62, z:  0.24, type: g1[0], isCenter: false, prio: 1 },
    { x: -0.78, y:  0.44, z:  0.48, type: g1[1], isCenter: false, prio: 2 },
    { x: -0.78, y:  0.18, z: -0.70, type: g1[2], isCenter: false, prio: 4 },
    // Three staggered tetrahedral substituents on C3
    { x:  0.78, y:  0.62, z: -0.24, type: g2[0], isCenter: false, prio: 1 },
    { x:  0.78, y: -0.44, z: -0.48, type: g2[1], isCenter: false, prio: 3 },
    { x:  0.78, y: -0.18, z:  0.70, type: g2[2], isCenter: false, prio: 4 },
  ];
  rotateAtoms3D(nodes, 0.28, 0.24, 0.06);
  const left = {
    kind: 'DUAL_CENTER',
    bondLen: 76,
    nodes,
    bonds: [
      { a: 0, b: 1, style: 'sigma_backbone' },
      { a: 0, b: 2, style: 'wedge3d' },
      { a: 0, b: 3, style: 'wedge3d' },
      { a: 0, b: 4, style: 'wedge3d' },
      { a: 1, b: 5, style: 'wedge3d' },
      { a: 1, b: 6, style: 'wedge3d' },
      { a: 1, b: 7, style: 'wedge3d' },
    ],
    mesoAxis: dual.symmetricEnds ? { a: 0, b: 1 } : null,
  };
  const right = mirrorGraphX(left);
  return {
    left,
    right,
    labelL: dual.symmetricEnds ? 'C2–C3 (σ-PAIR L)' : 'C2–C3 DIASTEREOMER L',
    labelR: dual.symmetricEnds ? 'C2–C3 (σ-PAIR R)' : 'C2–C3 MIRROR R',
  };
}

// Build complete molecule catalogs: 73 mission molecules (all 5 representations!) + 256 endless stereoisomers = 329 aggregate
let _CACHED_POOLS = null;
function getTitleMoleculePools() {
  if (_CACHED_POOLS) return _CACHED_POOLS;

  const missionPool = LEVELS.map((L) => {
    let pair = null;
    const ionicKind = L.checkCharge ? (L.pkaMode === 3 ? 'redox' : 'ph') : null;
    if (L.mode === 'SQUARE_PLANAR' && L.squarePlanar) {
      pair = buildSquarePlanarGraphs(L.squarePlanar);
    } else if (L.mode === 'ALKENE_EZ' && L.alkene) {
      pair = buildAlkeneGraphs(L.alkene);
    } else if (L.mode === 'CONFORMER_CHAIR' && L.chair) {
      pair = buildChairGraphs(L.chair);
    } else if (L.mode === 'DUAL_CENTER' && L.dualCenter) {
      pair = buildDualCenterGraphs(L.dualCenter);
    } else {
      const atoms = (L.atoms && L.atoms.length === 4) ? L.atoms : [
        { type: 'OH',   x: 0,     y: -0.92, z:  0.26 },
        { type: 'COOH', x: -0.84, y:  0.48, z:  0.34 },
        { type: 'CH3',  x: 0.84,  y:  0.48, z:  0.16 },
        { type: 'H',    x: 0,     y: -0.06, z: -0.96 },
      ];
      pair = buildTetraGraph(atoms, ionicKind);
    }
    return {
      key: `M${L.id}`,
      source: 'mission',
      levelId: L.id,
      mode: L.mode || 'TETRA_3D',
      name: shortCompoundName(L.compound || L.title),
      tag: `EXP ${String(L.id).padStart(2, '0')}`,
      ...pair,
    };
  });

  const endlessPool = ENANTIOMERS.map((e, idx) => {
    const sorted = [...e.types].sort((a, b) => (ATOM_TYPES[b]?.cipRank || 0) - (ATOM_TYPES[a]?.cipRank || 0));
    const ordered = [sorted[0], sorted[2], sorted[1], sorted[3]];
    const raw = ordered.map((type, i) => ({
      type, x: TETRA_SLOTS[i][0], y: TETRA_SLOTS[i][1], z: TETRA_SLOTS[i][2],
    }));
    const pair = buildTetraGraph(raw, null);
    return {
      key: `E${idx}`,
      source: 'endless',
      endlessIdx: idx,
      mode: 'ENDLESS',
      name: shortCompoundName(e.name),
      tag: 'ENDLESS ARCHIVE',
      ...pair,
    };
  });

  const aggregatePool = [...missionPool, ...endlessPool];
  _CACHED_POOLS = { missionPool, endlessPool, aggregatePool };
  return _CACHED_POOLS;
}

export class MenuScene extends Phaser.Scene {
  constructor() { super({ key: 'MenuScene' }); }

  create() {
    this.cameras.main.setBackgroundColor(COLORS.BG);
    this._overlay = null;
    this._exitArmed = false;
    this._standby = false;
    this._dynLabels = [];
    this._t = 0;
    this._creditRot = 0;
    this._neonPhase = 0;
    this._creditLetters = [];

    const mm = this.registry.get('musicManager');
    if (mm) mm.playTrack('titlebgm');

    // Background image subtly tinted into the dark laboratory palette
    if (this.textures.exists('menu-background')) {
      this.add.image(GAME_W / 2, GAME_H / 2 - 18, 'menu-background')
        .setDisplaySize(GAME_W, GAME_H).setAlpha(0.18).setDepth(0);
    }

    // Subtle scientific grid & central mirror plane
    const bg = this.add.graphics().setDepth(1);
    bg.lineStyle(1, COLORS.GRID, 0.55);
    for (let x = 0; x <= GAME_W; x += 40) bg.lineBetween(x, 0, x, GAME_H);
    for (let y = 0; y <= GAME_H; y += 40) bg.lineBetween(0, y, GAME_W, y);
    bg.lineStyle(2, COLORS.AMBER, 0.35);
    for (let y = 40; y < GAME_H - 60; y += 16) bg.lineBetween(GAME_W / 2, y, GAME_W / 2, y + 8);

    // Decorative mirrored enantiomer sprites framing the title bench
    if (this.textures.exists('molecule-l')) {
      this._sprL = this.add.image(210, 340, 'molecule-l').setScale(0.52).setAlpha(0.26).setDepth(2);
    }
    if (this.textures.exists('molecule-r')) {
      this._sprR = this.add.image(GAME_W - 210, 340, 'molecule-r').setScale(0.52).setAlpha(0.26).setDepth(2);
    }

    // Live animated 3D mirror-enantiomer / 5-mode molecular pair (cycles every 5 full rotations: 73 missions -> 329 aggregate at cycle 74+)
    this._molGfx = this.add.graphics().setDepth(5);
    this._fxGfx = this.add.graphics().setDepth(6);
    this._pools = getTitleMoleculePools();
    this._molCycle = 1;
    this._rotAccum = 0;
    this._molPhase = 'steady';
    this._fx = null;
    this._lastMethodPair = '';
    this._transitionCount = 0;

    const basePair = buildTetraGraph([
      { type: 'OH',   x: 0,     y: -0.92, z:  0.26 },
      { type: 'COOH', x: -0.84, y:  0.48, z:  0.34 },
      { type: 'CH3',  x: 0.84,  y:  0.48, z:  0.16 },
      { type: 'H',    x: 0,     y: -0.06, z: -0.96 },
    ], null);
    this._currentMol = {
      key: 'BASE_LACTIC',
      source: 'mission',
      levelId: 0,
      mode: 'TETRA_3D',
      name: 'Lactic Acid',
      tag: 'CHIRAL PAIR',
      ...basePair,
    };
    this._leftGraph = cloneGraph(this._currentMol.left);
    this._rightGraph = cloneGraph(this._currentMol.right);

    // Neon glow bloom layer under the rotating copyright line
    this._glowGfx = this.add.graphics().setDepth(9);

    // Title Banner (clean, dry, in-fiction!)
    this.add.text(GAME_W / 2, 66, 'CHIRAL MIRROR', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '50px', fontStyle: 'bold',
      color: COLORS.TEXT_CYAN, stroke: '#042233', strokeThickness: 6,
    }).setOrigin(0.5).setDepth(10);

    this.add.text(GAME_W / 2, 109, "NOETHER'S LOGIC  ·  SYMMETRY & STEREOCHEMISTRY", {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '15px', fontStyle: 'bold',
      color: COLORS.TEXT_VIOLET, letterSpacing: 3,
    }).setOrigin(0.5).setDepth(10);

    // Classic v1.64 neon "(c) 2026" + slowly spinning "Douglas P. Stoothoff" credit line
    this._buildCreditLine(136);

    this.add.text(GAME_W / 2, 163, `v${VERSION}  ·  72 Experiments across 7 Acts + Endless Mode  ·  Real 3D CIP & Polarimetry`, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', color: '#7ea8be',
    }).setOrigin(0.5).setDepth(10);

    // Active Researcher Profile Ribbon
    const prof = saveManager.getActive();
    const stars = saveManager.totalStars();
    this._profText = this.add.text(GAME_W / 2, 192,
      `RESEARCHER: ${prof.callsign}   ·   SOLVED: ${prof.completed.length}/72   ·   STARS: ★ ${stars}/216   ·   ENDLESS BEST: ${prof.endlessBestScore}`, {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', color: COLORS.TEXT_AMBER,
        backgroundColor: '#071426', padding: { x: 12, y: 4 },
      }).setOrigin(0.5).setDepth(10);

    // Main Menu Command Stack
    const resumeId = Math.max(1, Math.min(72, prof.highestLevel || 1));
    const startLabel = prof.completed.length > 0
      ? `CONTINUE EXPERIMENT ${String(resumeId).padStart(2, '0')}  [ENTER]`
      : 'BEGIN EXPERIMENT 01  [ENTER]';

    const buttons = [
      { y: 248, w: 390, label: startLabel,                         color: 0x00e5ff, fill: 0x072438, cb: () => this._launch(resumeId) },
      { y: 304, w: 390, label: 'LABORATORY ARCHIVE (7 ACTS · 73)  [E]', color: 0xb388ff, fill: 0x160f2d, cb: () => this.scene.start('LevelSelectScene') },
      { y: 360, w: 390, label: 'ENDLESS RACEMIC RESOLUTION (L73)  [N]', color: 0xffab00, fill: 0x241706, cb: () => this._launch(73) },
      { y: 416, w: 390, label: 'BRIEFING DECK & HALL OF FAME (12p)  [B]', color: 0x00e676, fill: 0x062418, cb: () => this.scene.start('SplashScene', { page: 0 }) },
      { y: 472, w: 190, xOff: -100, label: 'SAVE REGISTER  [J]',   color: 0x40c4ff, fill: 0x071a2b, cb: () => this._openSaveRegister() },
      { y: 472, w: 190, xOff:  100, label: 'HIGH SCORES  [H]',     color: 0xff80ab, fill: 0x260c1b, cb: () => this.scene.start('SplashScene', { page: 1 }) },
    ];

    buttons.forEach((b) => this._makeButton(GAME_W / 2 + (b.xOff || 0), b.y, b.w, 42, b.label, b.color, b.fill, b.cb));

    // Bottom Exit & Mode Strip (above persistent 46px #musicDisplay bar)
    this._exitBtn = this._makeButton(GAME_W / 2, 536, 300, 34,
      window.dpsDesktop ? 'EXIT APPLICATION  [Q]' : 'STANDBY / EXIT  [Q]',
      0xff5252, 0x240a10, () => this._handleExitStep()
    );

    this.add.text(GAME_W / 2, 578,
      `Kernel: ${CHIRAL.source.toUpperCase()} (16 exports)   ·   [ [ / M / ] ] Music Controls   ·   39 Tracks`, {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '10px', color: COLORS.TEXT_DIM,
      }).setOrigin(0.5).setDepth(10);

    // Enantiomer / Isomer role labels (update smoothly for all 5 chemistry representations!)
    this._lblL = this.add.text(210, 488, this._currentMol.labelL, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', fontStyle: 'bold', color: '#00e5ff',
    }).setOrigin(0.5).setDepth(10);
    this._lblR = this.add.text(GAME_W - 210, 488, this._currentMol.labelR, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', fontStyle: 'bold', color: '#ffab00',
    }).setOrigin(0.5).setDepth(10);

    // Subtle specimen captions beneath L & R labels (fade smoothly with each 5-rotation swap)
    this._molCapL = this.add.text(210, 507, this._currentMol.name, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '9.5px', color: '#6b9ab3',
    }).setOrigin(0.5).setAlpha(0.82).setDepth(10);
    this._molCapR = this.add.text(GAME_W - 210, 507, `${this._currentMol.tag} · #01`, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '9.5px', color: '#8f7d57',
    }).setOrigin(0.5).setAlpha(0.82).setDepth(10);

    // Keyboard bindings
    this.input.keyboard.on('keydown', (ev) => {
      if (this._standby) {
        if (ev.code === 'Enter' || ev.code === 'Space' || ev.code === 'Escape') {
          this._closeOverlay();
          this._standby = false;
        }
        return;
      }
      if (this._overlay) {
        if (ev.code === 'Escape') this._closeOverlay();
        return;
      }
      if (ev.code === 'Enter' || ev.code === 'Space') this._launch(resumeId);
      else if (ev.code === 'KeyE') this.scene.start('LevelSelectScene');
      else if (ev.code === 'KeyN') this._launch(73);
      else if (ev.code === 'KeyB') this.scene.start('SplashScene', { page: 0 });
      else if (ev.code === 'KeyH') this.scene.start('SplashScene', { page: 1 });
      else if (ev.code === 'KeyJ') this._openSaveRegister();
      else if (ev.code === 'KeyQ') this._handleExitStep();
      else if (ev.code === 'KeyM' && mm) mm.playRandomTrack();
      else if (ev.code === 'BracketLeft' && mm) mm.previousTrack();
      else if (ev.code === 'BracketRight' && mm) mm.nextTrack();
    });
  }

  // Pick next title molecule: Cycles 1..73 = random from first 73 missions; Cycle 74+ = random from aggregate of ALL 329 game molecules
  _pickNextMolecule(nextCycleNum) {
    const pool = nextCycleNum <= MISSION_ONLY_CYCLES ? this._pools.missionPool : this._pools.aggregatePool;
    const curKey = this._currentMol ? this._currentMol.key : '';
    let pick = pool[Math.floor(Math.random() * pool.length)];
    for (let tries = 0; tries < 8 && pick.key === curKey && pool.length > 1; tries++) {
      pick = pool[Math.floor(Math.random() * pool.length)];
    }
    return pick;
  }

  // Create a cohesive, deeply varied holographic fade-out / fade-in specification (>4.4M combinatorial + continuous HSL variants)
  _createTransitionPlan() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    let outMethod = pick(TRANSITION_METHODS);
    let inMethod = Math.random() < 0.28 ? outMethod : pick(TRANSITION_METHODS);
    if (`${outMethod}>${inMethod}` === this._lastMethodPair) {
      inMethod = TRANSITION_METHODS[(TRANSITION_METHODS.indexOf(inMethod) + 1 + Math.floor(Math.random() * 5)) % TRANSITION_METHODS.length];
    }
    this._lastMethodPair = `${outMethod}>${inMethod}`;

    const famOut = pick(PALETTE_FAMILIES);
    const famIn = Math.random() < 0.4 ? famOut : pick(PALETTE_FAMILIES);
    const driftOut = (Math.random() - 0.5) * 34;
    const driftIn = (Math.random() - 0.5) * 34;
    const satOut = 0.72 + Math.random() * 0.24;
    const satIn = 0.72 + Math.random() * 0.24;
    const lumOut = 0.54 + Math.random() * 0.14;
    const lumIn = 0.54 + Math.random() * 0.14;

    const colorMode = pick(COLOR_MODES);
    const derivePair = (fam, drift, sat, lum) => {
      let hL = fam[0] + drift;
      let hR = fam[1] + drift;
      if (colorMode === 'matched_pair') hR = hL + (Math.random() - 0.5) * 14;
      else if (colorMode === 'complementary_LR') hR = hL + 180;
      else if (colorMode === 'split_complement') hR = hL + (Math.random() < 0.5 ? 145 : 215);
      return {
        hL, hR, sat, lum,
        cL: hslToHexInt(hL, sat, lum),
        cR: hslToHexInt(hR, sat, lum),
        secL: hslToHexInt(hL + 36, Math.min(1, sat * 0.9), Math.min(0.76, lum + 0.12)),
        secR: hslToHexInt(hR - 36, Math.min(1, sat * 0.9), Math.min(0.76, lum + 0.12)),
      };
    };

    const sparkAngles = [];
    const sparkCount = 6 + Math.floor(Math.random() * 7);
    for (let i = 0; i < sparkCount; i++) {
      sparkAngles.push({
        ang: (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.28,
        rMul: 0.65 + Math.random() * 0.68,
        spd: (0.45 + Math.random() * 0.9) * (Math.random() < 0.5 ? 1 : -1),
        sz: 1.5 + Math.random() * 1.6,
      });
    }

    return {
      outMethod,
      inMethod,
      colorMode,
      ornament: pick(ORNAMENT_STYLES),
      easeOut: pick(EASE_NAMES),
      easeIn: pick(EASE_NAMES),
      lrPhase: pick(LR_PHASES),
      outColors: derivePair(famOut, driftOut, satOut, lumOut),
      inColors: derivePair(famIn, driftIn, satIn, lumIn),
      outDur: 1.25 + Math.random() * 0.35,
      pauseDur: 0.14 + Math.random() * 0.08,
      inDur: 1.25 + Math.random() * 0.35,
      elapsed: 0,
      twistSign: Math.random() < 0.5 ? 1 : -1,
      driftDir: Math.random() < 0.5 ? -1 : 1,
      sparkAngles,
    };
  }

  _beginMoleculeTransition(forcedNextMol = null) {
    this._molPhase = 'fade_out';
    this._fx = this._createTransitionPlan();
    this._fx.forcedNextMol = forcedNextMol;
    this._transitionCount += 1;
  }

  _mountNextMolecule(forcedMol = null) {
    this._molCycle += 1;
    const nextMol = forcedMol || this._pickNextMolecule(this._molCycle);
    this._currentMol = nextMol;
    this._leftGraph = cloneGraph(nextMol.left);
    this._rightGraph = cloneGraph(nextMol.right);

    // Start incoming enantiomer pair at a fresh natural 3D perspective angle (mirrored synchronously!)
    const startYaw = (Math.random() - 0.5) * 1.6;
    const startPitch = (Math.random() - 0.5) * 0.45;
    rotateAtoms3D(this._leftGraph.nodes, startYaw, startPitch, 0);
    rotateAtoms3D(this._rightGraph.nodes, -startYaw, startPitch, 0);

    if (this._lblL) this._lblL.setText(nextMol.labelL || '(S)-ENANTIOMER');
    if (this._lblR) this._lblR.setText(nextMol.labelR || '(R)-ENANTIOMER');
    if (this._molCapL) this._molCapL.setText(nextMol.name);
    if (this._molCapR) {
      const cycStr = `#${String(this._molCycle).padStart(2, '0')}`;
      this._molCapR.setText(`${nextMol.tag} · ${cycStr}`);
    }
  }

  // Unified 3D Molecular Graph Renderer — supports ALL 5 chemistry representations (Tetra, Square-Planar, Alkene E/Z, Puckered Chair, Dual-Center)
  // both in steady state (fx=null) AND seamlessly through all 16 holographic fade-out / fade-in transitions!
  _drawTitleGraph(cx, cy, graph, side, baseAccent, phase = 'steady', rawProg = 0, fx = null) {
    const g = this._molGfx;
    const fg = this._fxGfx;
    const R = graph.bondLen || 78;
    const ringR = R + 20;
    const isTrans = fx !== null && (phase === 'out' || phase === 'in');
    const isOut = phase === 'out';

    let vis = 1;
    let dis = 0;
    let bell = 0;
    let pLocal = rawProg;
    let method = 'steady';
    let fxColor = baseAccent;
    let secColor = baseAccent;

    if (isTrans) {
      method = isOut ? fx.outMethod : fx.inMethod;
      const easeName = isOut ? fx.easeOut : fx.easeIn;
      const pal = isOut ? fx.outColors : fx.inColors;

      if (fx.lrPhase === 'echo_LR') {
        pLocal = side < 0 ? Math.min(1, rawProg * 1.12) : Math.max(0, (rawProg - 0.1) / 0.9);
      } else if (fx.lrPhase === 'echo_RL') {
        pLocal = side > 0 ? Math.min(1, rawProg * 1.12) : Math.max(0, (rawProg - 0.1) / 0.9);
      }
      const eased = Math.max(0, Math.min(1, evalEase(easeName, pLocal)));
      vis = isOut ? (1 - eased) : eased;
      dis = 1 - vis;
      bell = Math.sin(Math.PI * Math.max(0, Math.min(1, pLocal)));

      fxColor = side < 0 ? pal.cL : pal.cR;
      secColor = side < 0 ? pal.secL : pal.secR;
      if (fx.colorMode === 'prism_drift') {
        const shift = (isOut ? eased : (1 - eased)) * 68 * side;
        fxColor = hslToHexInt((side < 0 ? pal.hL : pal.hR) + shift, pal.sat, pal.lum);
      } else if (fx.colorMode === 'counter_ring_glow') {
        secColor = side < 0 ? pal.cR : pal.cL;
      }
    }

    const activeAccent = isTrans ? lerpHexInt(baseAccent, fxColor, Math.min(1, bell * 1.15)) : baseAccent;

    // ---- Orbital Ring + Optional Steady Ionic Halo (pH Buffer / Redox missions) ----
    const orbCol = isTrans ? lerpHexInt(0x16324a, fxColor, bell * 0.85) : 0x16324a;
    g.lineStyle(1.2, orbCol, Math.max(0.05, 0.7 * vis));
    g.strokeCircle(cx, cy, ringR);

    if (graph.ionicKind && vis > 0.08) {
      const ionCol = graph.ionicKind === 'redox' ? 0xffab00 : 0x40c4ff;
      const pulse = 0.55 + 0.45 * Math.sin(this._t * 2.6 + side);
      fg.lineStyle(1.3, ionCol, 0.24 * pulse * vis);
      fg.strokeCircle(cx, cy, ringR + 6 + 3 * pulse);
    }

    // ---- Harmonious Laboratory Envelope Ornament during Fade-Out / Fade-In ----
    if (isTrans && bell > 0.01) {
      const ornAlpha = 0.42 * bell;
      const ornRot = this._t * 0.9 * side * fx.twistSign + pLocal * Math.PI * 0.9 * side;
      const drawPoly = (sides, rad, rot, col, a) => {
        fg.lineStyle(1.2, col, a);
        fg.beginPath();
        for (let i = 0; i <= sides; i++) {
          const ang = rot + (Math.PI * 2 * i) / sides;
          const px = cx + Math.cos(ang) * rad;
          const py = cy + Math.sin(ang) * rad;
          if (i === 0) fg.moveTo(px, py); else fg.lineTo(px, py);
        }
        fg.strokePath();
      };

      if (fx.ornament === 'single_orbital') {
        fg.lineStyle(1.6, fxColor, ornAlpha);
        fg.strokeCircle(cx, cy, ringR + (isOut ? dis * 18 : (1 - vis) * 18));
      } else if (fx.ornament === 'double_counter_rings') {
        fg.lineStyle(1.4, fxColor, ornAlpha);
        fg.strokeCircle(cx, cy, ringR * (0.78 + 0.34 * vis));
        fg.lineStyle(1.1, secColor, ornAlpha * 0.8);
        fg.strokeCircle(cx, cy, ringR * (1.16 - 0.22 * vis));
      } else if (fx.ornament === 'hex_lattice') {
        drawPoly(6, ringR * (0.86 + 0.22 * bell), ornRot, fxColor, ornAlpha);
        drawPoly(6, ringR * (0.64 + 0.14 * vis), -ornRot * 0.8, secColor, ornAlpha * 0.65);
      } else if (fx.ornament === 'oct_lattice') {
        drawPoly(8, ringR * (0.9 + 0.18 * dis), ornRot, fxColor, ornAlpha);
      } else if (fx.ornament === 'polarimeter_dial') {
        fg.lineStyle(1.3, fxColor, ornAlpha);
        fg.beginPath();
        fg.arc(cx, cy, ringR + 6, ornRot, ornRot + Math.PI * 1.15, false);
        fg.strokePath();
        fg.lineStyle(1.1, secColor, ornAlpha * 0.85);
        fg.beginPath();
        fg.arc(cx, cy, ringR - 6, -ornRot, -ornRot + Math.PI * 0.9, false);
        fg.strokePath();
      } else if (fx.ornament === 'precision_reticle') {
        const rr = ringR + 8 * bell;
        fg.lineStyle(1.2, fxColor, ornAlpha * 0.85);
        for (let k = 0; k < 4; k++) {
          const ang = ornRot * 0.5 + (Math.PI / 2) * k;
          fg.beginPath();
          fg.moveTo(cx + Math.cos(ang) * (rr - 14), cy + Math.sin(ang) * (rr - 14));
          fg.lineTo(cx + Math.cos(ang) * (rr + 4), cy + Math.sin(ang) * (rr + 4));
          fg.strokePath();
        }
        fg.strokeCircle(cx, cy, rr - 4);
      } else if (fx.ornament === 'chiral_brackets') {
        fg.lineStyle(1.8, fxColor, ornAlpha);
        for (const sgn of [-1, 1]) {
          const baseA = sgn < 0 ? Math.PI : 0;
          fg.beginPath();
          fg.arc(cx, cy, ringR + 7 * bell, baseA - 0.52, baseA + 0.52, false);
          fg.strokePath();
        }
      }

      const sparkAlpha = (fx.ornament === 'spark_constellation' ? 0.62 : 0.36) * bell;
      for (const sp of fx.sparkAngles) {
        const ang = sp.ang * side + sp.spd * pLocal * 1.8;
        const rad = ringR * (0.42 + sp.rMul * (isOut ? (0.45 + dis * 0.65) : (1.1 - vis * 0.55)));
        const sx = cx + Math.cos(ang) * rad;
        const sy = cy + Math.sin(ang) * rad;
        fg.fillStyle(sp.spd > 0 ? fxColor : secColor, sparkAlpha);
        fg.fillCircle(sx, sy, sp.sz * (0.55 + 0.45 * bell));
      }

      if (method === 'spectral_scan_v') {
        const scanY = cy - ringR + (isOut ? pLocal : (1 - pLocal)) * ringR * 2;
        fg.lineStyle(2.0, fxColor, 0.72 * bell);
        fg.lineBetween(cx - ringR, scanY, cx + ringR, scanY);
        fg.lineStyle(6.0, secColor, 0.14 * bell);
        fg.lineBetween(cx - ringR, scanY, cx + ringR, scanY);
      } else if (method === 'spectral_scan_h') {
        const sweep = (isOut ? pLocal : (1 - pLocal)) * ringR * 2 - ringR;
        const scanX = cx + sweep * side;
        fg.lineStyle(2.0, fxColor, 0.72 * bell);
        fg.lineBetween(scanX, cy - ringR, scanX, cy + ringR);
        fg.lineStyle(6.0, secColor, 0.14 * bell);
        fg.lineBetween(scanX, cy - ringR, scanX, cy + ringR);
      } else if (method === 'polarimeter_eclipse') {
        const ang = (pLocal * Math.PI) * side;
        fg.lineStyle(1.8, fxColor, 0.65 * bell);
        fg.lineBetween(cx - Math.cos(ang) * ringR, cy - Math.sin(ang) * ringR, cx + Math.cos(ang) * ringR, cy + Math.sin(ang) * ringR);
      } else if (method === 'phase_shutter') {
        const irisR = Math.max(4, ringR * vis);
        fg.lineStyle(2.2, fxColor, 0.72 * bell);
        fg.strokeCircle(cx, cy, irisR);
      } else if (method === 'harmonic_ripple') {
        for (let r = 0; r < 2; r++) {
          const rp = (pLocal + r * 0.45) % 1;
          fg.lineStyle(1.4, r === 0 ? fxColor : secColor, (1 - rp) * 0.48 * bell);
          fg.strokeCircle(cx, cy, 18 + rp * ringR);
        }
      }
    }

    // ---- Project All 3D Nodes Through Active Kinetic Transition Method ----
    const proj = graph.nodes.map((n, idx) => {
      const baseSx = cx + n.x * R;
      const baseSy = cy + n.y * R;
      let sx = baseSx;
      let sy = baseSy;
      let nVis = vis;
      let bondFrac = 1;
      let sMul = 1;
      let ghostDx = 0;

      if (isTrans) {
        const prio = n.prio || 2;
        if (method === 'radial_expand') {
          const mul = 1 + dis * 0.56;
          sx = cx + n.x * R * mul;
          sy = cy + n.y * R * mul;
          sMul = 1 - dis * 0.25;
        } else if (method === 'radial_condense') {
          const mul = Math.max(0.05, 1 - dis * 0.92);
          sx = cx + n.x * R * mul;
          sy = cy + n.y * R * mul;
          sMul = Math.max(0.25, 1 - dis * 0.65);
        } else if (method === 'helical_vortex') {
          const twist = dis * Math.PI * 1.15 * side * fx.twistSign;
          const radMul = 1 - dis * 0.55;
          const ct = Math.cos(twist), st = Math.sin(twist);
          sx = cx + (n.x * ct - n.y * st) * R * radMul;
          sy = cy + (n.x * st + n.y * ct) * R * radMul;
          sMul = 0.55 + 0.45 * vis;
        } else if (method === 'spectral_scan_v') {
          const normY = (n.y + 1.05) / 2.1;
          const win = isOut ? (1 - Math.max(0, Math.min(1, (pLocal * 1.45 - normY * 0.55) / 0.65)))
                            : Math.max(0, Math.min(1, (pLocal * 1.45 - (1 - normY) * 0.55) / 0.65));
          nVis = evalEase('sineInOut', win);
          sMul = 0.72 + 0.28 * nVis;
        } else if (method === 'spectral_scan_h') {
          const normX = ((n.x * side) + 1.05) / 2.1;
          const win = isOut ? (1 - Math.max(0, Math.min(1, (pLocal * 1.45 - normX * 0.55) / 0.65)))
                            : Math.max(0, Math.min(1, (pLocal * 1.45 - normX * 0.55) / 0.65));
          nVis = evalEase('sineInOut', win);
          sMul = 0.72 + 0.28 * nVis;
        } else if (method === 'depth_recede') {
          const depthScale = 1 - dis * 0.48;
          sx = cx + n.x * R * depthScale;
          sy = cy + n.y * R * depthScale - dis * 12;
          sMul = depthScale;
        } else if (method === 'harmonic_ripple') {
          const dist = Math.hypot(n.x, n.y);
          const wave = Math.sin(dis * Math.PI * 3.5 - dist * 3.0) * 6 * bell;
          const nLen = dist || 1;
          sx = baseSx + (n.x / nLen) * wave;
          sy = baseSy + (n.y / nLen) * wave;
          sMul = 0.78 + 0.22 * vis;
        } else if (method === 'cip_cascade') {
          const order = n.isCenter ? 0 : (isOut ? (4 - Math.min(4, prio)) : (Math.min(4, prio) - 1));
          const local = Math.max(0, Math.min(1, (pLocal - order * 0.14) / 0.52));
          const eLoc = evalEase(isOut ? fx.easeOut : fx.easeIn, local);
          nVis = isOut ? (1 - eLoc) : eLoc;
          const lift = (1 - nVis) * 18;
          sx = cx + n.x * R * (1 + (1 - nVis) * 0.22);
          sy = cy + n.y * R * (1 + (1 - nVis) * 0.22) - lift * 0.35;
          sMul = 0.6 + 0.4 * nVis;
        } else if (method === 'bond_lattice_peel') {
          bondFrac = Math.max(0, 1 - dis * 1.25);
          nVis = Math.max(0, Math.min(1, vis * 1.1));
          sMul = 0.65 + 0.35 * vis;
        } else if (method === 'mirror_shear') {
          const shift = dis * 44 * side;
          sx = baseSx + shift;
          sy = baseSy + n.x * 16 * dis * side;
          ghostDx = -shift * 0.45;
        } else if (method === 'polarimeter_eclipse') {
          const ang = Math.atan2(n.y, n.x);
          const sweep = pLocal * Math.PI * 1.4;
          const phaseAlign = 0.5 + 0.5 * Math.cos(ang - sweep * side);
          nVis = Math.max(0, Math.min(1, vis * (0.65 + 0.35 * phaseAlign)));
          sMul = 0.74 + 0.26 * nVis;
        } else if (method === 'orbit_dispersion') {
          const arc = dis * 1.55 * side * fx.twistSign;
          const ct = Math.cos(arc), st = Math.sin(arc);
          const mul = 1 + dis * 0.34;
          sx = cx + (n.x * ct - n.y * st) * R * mul;
          sy = cy + (n.x * st + n.y * ct) * R * mul;
          bondFrac = Math.max(0, 1 - dis * 1.35);
        } else if (method === 'crystalline_shimmer') {
          const glint = 0.78 + 0.22 * Math.sin(this._t * 16 + idx * 1.9 + side);
          nVis = Math.max(0, Math.min(1, vis * glint));
          sMul = 0.84 + 0.16 * vis + 0.08 * bell * Math.sin(this._t * 12 + idx);
        } else if (method === 'zenith_lift') {
          sx = baseSx + Math.sin(dis * Math.PI * 2 + idx) * 14 * side * bell;
          sy = baseSy + fx.driftDir * dis * 46;
          sMul = 0.72 + 0.28 * vis;
        } else if (method === 'phase_shutter') {
          const dist = Math.hypot(baseSx - cx, baseSy - cy);
          const irisR = ringR * vis;
          nVis = dist <= irisR ? vis : Math.max(0, vis * (1 - (dist - irisR) / 28));
          sMul = 0.5 + 0.5 * nVis;
        } else if (method === 'quantum_interferometer') {
          ghostDx = bell * 20 * side;
          sMul = 0.8 + 0.2 * vis;
        }
      }

      return {
        n, idx, sx, sy, nVis, bondFrac, ghostDx,
        scale: (0.82 + (n.z + 1) * 0.16) * sMul,
      };
    });

    // ---- Extended Representation Structural Underlays (Square Plane, Pi-Cloud, Meso Mirror Plane) ----
    if (graph.planeLoop && vis > 0.04) {
      const pts = graph.planeLoop.map((i) => ({ x: proj[i].sx, y: proj[i].sy }));
      const pCol = graph.angleArc ? graph.angleArc.color : activeAccent;
      g.fillStyle(pCol, 0.07 * vis);
      g.fillPoints(pts, true);
      g.lineStyle(1.4, isTrans ? lerpHexInt(pCol, fxColor, bell * 0.6) : pCol, 0.42 * vis);
      g.strokePoints(pts, true);
      if (graph.angleArc) {
        const pA = proj[graph.angleArc.iA], pB = proj[graph.angleArc.iB], pC = proj[0];
        g.lineStyle(2.0, graph.angleArc.color, 0.78 * vis);
        if (graph.angleArc.mode === 'cis') {
          const mx1 = pC.sx + (pA.sx - pC.sx) * 0.42, my1 = pC.sy + (pA.sy - pC.sy) * 0.42;
          const mx2 = pC.sx + (pB.sx - pC.sx) * 0.42, my2 = pC.sy + (pB.sy - pC.sy) * 0.42;
          g.beginPath(); g.moveTo(mx1, my1); g.lineTo(mx2, my2); g.strokePath();
        } else {
          const mx1 = pC.sx + (pA.sx - pC.sx) * 0.55, my1 = pC.sy + (pA.sy - pC.sy) * 0.55;
          const mx2 = pC.sx + (pB.sx - pC.sx) * 0.55, my2 = pC.sy + (pB.sy - pC.sy) * 0.55;
          g.beginPath(); g.moveTo(mx1, my1); g.lineTo(mx2, my2); g.strokePath();
        }
      }
    }

    if (graph.piBond && vis > 0.04) {
      const pA = proj[graph.piBond.a], pB = proj[graph.piBond.b];
      const mx = (pA.sx + pB.sx) / 2, my = (pA.sy + pB.sy) / 2;
      const len = Math.hypot(pB.sx - pA.sx, pB.sy - pA.sy) || 1;
      const piCol = isTrans ? lerpHexInt(0xb388ff, fxColor, bell * 0.5) : 0xb388ff;
      fg.lineStyle(1.4, piCol, 0.42 * vis);
      fg.strokeCircle(mx, my, len * 0.56);
    }

    if (graph.mesoAxis && vis > 0.04) {
      const pA = proj[graph.mesoAxis.a], pB = proj[graph.mesoAxis.b];
      const mx = (pA.sx + pB.sx) / 2, my = (pA.sy + pB.sy) / 2;
      const dx = pB.sx - pA.sx, dy = pB.sy - pA.sy;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      const pulse = 0.55 + 0.45 * Math.sin(this._t * 3.0);
      fg.lineStyle(1.8, 0xffab00, 0.65 * pulse * vis);
      for (let s = -48; s <= 42; s += 12) {
        fg.lineBetween(mx + nx * s, my + ny * s, mx + nx * (s + 6), my + ny * (s + 6));
      }
    }

    // ---- Depth-Sorted Painter's Order for ALL Bonds + ALL Nodes ----
    const drawList = [];
    for (const b of graph.bonds) {
      const pA = proj[b.a], pB = proj[b.b];
      drawList.push({ kind: 'bond', z: (pA.n.z + pB.n.z) * 0.5 - 0.01, b, pA, pB });
    }
    for (const p of proj) {
      drawList.push({ kind: 'node', z: p.n.z, p });
    }
    drawList.sort((u, v) => u.z - v.z);

    for (const item of drawList) {
      if (item.kind === 'bond') {
        const { b, pA, pB } = item;
        const alpha = Math.min(pA.nVis, pB.nVis);
        const frac = Math.min(pA.bondFrac, pB.bondFrac);
        if (alpha <= 0.015 || frac <= 0.02) continue;

        const bx = pA.sx, by = pA.sy;
        const ex = bx + (pB.sx - bx) * frac;
        const ey = by + (pB.sy - by) * frac;
        const dx = ex - bx, dy = ey - by;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len, ny = dx / len;

        if (b.style === 'double') {
          const c = isTrans ? lerpHexInt(0x00e5ff, fxColor, bell * 0.65) : 0x00e5ff;
          g.lineStyle(3.2, c, 0.94 * alpha);
          g.beginPath();
          g.moveTo(bx + nx * 4.5, by + ny * 4.5); g.lineTo(ex + nx * 4.5, ey + ny * 4.5);
          g.moveTo(bx - nx * 4.5, by - ny * 4.5); g.lineTo(ex - nx * 4.5, ey - ny * 4.5);
          g.strokePath();
        } else if (b.style === 'ring') {
          const c = isTrans ? lerpHexInt(0x00e5ff, fxColor, bell * 0.65) : 0x00e5ff;
          g.lineStyle(3.4, c, 0.88 * alpha);
          g.lineBetween(bx, by, ex, ey);
        } else if (b.style === 'equatorial') {
          const c = isTrans ? lerpHexInt(0x00e676, fxColor, bell * 0.55) : 0x00e676;
          g.lineStyle(3.4, c, 0.94 * alpha);
          g.lineBetween(bx, by, ex, ey);
        } else if (b.style === 'axial') {
          const c = isTrans ? lerpHexInt(0xff5252, fxColor, bell * 0.55) : 0xff5252;
          g.lineStyle(3.4, c, 0.94 * alpha);
          g.lineBetween(bx, by, ex, ey);
        } else if (b.style === 'dative') {
          const c = isTrans ? lerpHexInt(0xb0bec5, fxColor, bell * 0.6) : 0xb0bec5;
          g.lineStyle(3.0, c, 0.85 * alpha);
          g.lineBetween(bx, by, ex, ey);
        } else if (b.style === 'sigma_hi') {
          const c = isTrans ? lerpHexInt(0xffea00, fxColor, bell * 0.55) : 0xffea00;
          g.lineStyle(3.0, c, 0.9 * alpha);
          g.lineBetween(bx, by, ex, ey);
        } else if (b.style === 'sigma_backbone') {
          const c = isTrans ? lerpHexInt(0x00e5ff, fxColor, bell * 0.65) : 0x00e5ff;
          g.lineStyle(3.8, c, 0.92 * alpha);
          g.lineBetween(bx, by, ex, ey);
        } else if (b.style === 'sigma') {
          const c = isTrans ? lerpHexInt(0x78909c, secColor, bell * 0.6) : 0x78909c;
          g.lineStyle(2.6, c, 0.82 * alpha);
          g.lineBetween(bx, by, ex, ey);
        } else {
          // True 3D wedge / hashed dash / in-plane covalent bond
          const dz = pB.n.z - pA.n.z;
          const wedgeCol = isTrans ? lerpHexInt(0x00e5ff, fxColor, bell * 0.72) : 0x00e5ff;
          const dashCol = isTrans ? lerpHexInt(0x8ab4c9, secColor, bell * 0.6) : 0x8ab4c9;
          const planeCol = isTrans ? lerpHexInt(0x80deea, fxColor, bell * 0.65) : 0x80deea;

          if (dz > 0.14 && method !== 'depth_recede') {
            const w = 7.2 * Math.min(1.18, 0.55 + dz) * Math.max(0.35, alpha);
            g.fillStyle(wedgeCol, 0.88 * alpha);
            g.beginPath();
            g.moveTo(bx, by);
            g.lineTo(ex + nx * w, ey + ny * w);
            g.lineTo(ex - nx * w, ey - ny * w);
            g.closePath();
            g.fillPath();
            g.lineStyle(1, 0xe8f4f8, 0.65 * alpha);
            g.strokePath();
          } else if (dz < -0.14 || method === 'depth_recede') {
            const steps = 6;
            g.lineStyle(2, dashCol, 0.85 * alpha);
            for (let i = 1; i <= steps; i++) {
              const u = i / (steps + 1);
              const px = bx + dx * u, py = by + dy * u;
              const hw = 2.4 + 6.0 * u;
              g.lineBetween(px + nx * hw, py + ny * hw, px - nx * hw, py - ny * hw);
            }
          } else {
            g.lineStyle(3.2, planeCol, 0.85 * alpha);
            g.lineBetween(bx, by, ex, ey);
          }
        }
      } else {
        const it = item.p;
        if (it.nVis <= 0.015) continue;
        const n = it.n;

        if (n.isCenter && !n.isMetalCenter) {
          const rad = (n.radius || 17) * (isTrans && method === 'depth_recede' ? (1 - dis * 0.42) : (n.isRingC ? it.scale : (0.76 + 0.24 * it.nVis)));
          g.fillStyle(0x0b1f33, 0.98 * it.nVis);
          g.fillCircle(it.sx, it.sy, rad);
          g.lineStyle(n.isRingC ? 1.6 : 2.4, activeAccent, 0.92 * it.nVis);
          g.strokeCircle(it.sx, it.sy, rad);
          if (n.label && it.nVis > 0.06) {
            const cTxt = this.add.text(it.sx, it.sy, n.label, {
              fontFamily: 'Cascadia Mono, Consolas, monospace',
              fontSize: n.label.length > 2 ? '10px' : '12px', fontStyle: 'bold', color: '#00e5ff',
            }).setOrigin(0.5).setAlpha(it.nVis).setDepth(8);
            this._dynLabels.push(cTxt);
          }
        } else {
          const info = ATOM_TYPES[n.type] || ATOM_TYPES.C;
          const baseRad = n.isMetalCenter ? 19 : (graph.kind === 'DUAL_CENTER' ? info.radius * 0.84 : info.radius);
          const r = baseRad * it.scale;
          const tintBlend = isTrans ? (fx.colorMode === 'atom_halo_blend' ? bell * 0.55 : bell * 0.24) : 0;
          const sphereCol = isTrans ? lerpHexInt(info.color, fxColor, tintBlend) : info.color;

          if (isTrans && Math.abs(it.ghostDx) > 0.5 && bell > 0.05) {
            const ga = 0.24 * it.nVis * bell;
            fg.fillStyle(fxColor, ga);
            fg.fillCircle(it.sx - it.ghostDx, it.sy, r * 0.92);
            fg.fillStyle(secColor, ga);
            fg.fillCircle(it.sx + it.ghostDx, it.sy, r * 0.92);
          }

          if (info.isMetal) {
            const pts = [];
            for (let i = 0; i < 6; i++) {
              const ang = (Math.PI / 3) * i - Math.PI / 6;
              pts.push({ x: it.sx + Math.cos(ang) * (r + 3), y: it.sy + Math.sin(ang) * (r + 3) });
            }
            g.fillStyle(sphereCol, 0.96 * it.nVis);
            g.fillPoints(pts, true);
            g.lineStyle(2.2, 0xffffff, 0.85 * it.nVis);
            g.strokePoints(pts, true);
          } else {
            g.fillStyle(isTrans ? lerpHexInt(info.color, fxColor, bell * 0.7) : info.color, (0.22 + 0.16 * bell) * it.nVis);
            g.fillCircle(it.sx, it.sy, r + 5 + 3 * bell);
            g.fillStyle(sphereCol, 0.96 * it.nVis);
            g.fillCircle(it.sx, it.sy, r);
            g.fillStyle(0xffffff, 0.35 * it.nVis);
            g.fillCircle(it.sx - r * 0.28, it.sy - r * 0.28, r * 0.32);
            g.lineStyle(1.6, isTrans ? lerpHexInt(0xffffff, fxColor, bell * 0.6) : 0xffffff, 0.58 * it.nVis);
            g.strokeCircle(it.sx, it.sy, r);
          }

          if (it.nVis > 0.06) {
            const disp = n.dispLabel || n.label || info.label;
            const txt = this.add.text(it.sx, it.sy, disp, {
              fontFamily: 'Cascadia Mono, Consolas, monospace',
              fontSize: (disp.length > 3 || graph.kind === 'DUAL_CENTER') ? '9.5px' : '11.5px',
              fontStyle: 'bold',
              color: (n.type === 'H' || n.type === 'D' || n.type === 'Pt2' || n.type === 'SH' || n.type === 'CH2SH') ? '#04101c' : '#ffffff',
            }).setOrigin(0.5).setAlpha(it.nVis).setScale(Math.max(0.45, Math.min(1.15, it.scale))).setDepth(8);
            this._dynLabels.push(txt);
          }
        }
      }
    }
  }

  _buildCreditLine(lineY) {
    const FONT_SIZE  = '11px';
    const CHAR_W     = 7.7;
    const LETTER_GAP = 0.5;
    const STEP       = CHAR_W + LETTER_GAP;

    // neon:true = belongs to the bright "(c) 2026" glow group (wider palette, no rotation)
    const segments = [
      { text: '(c)',       dir:  0, neon: true  },
      { text: ' ',         dir:  0, neon: false },
      { text: '2026',      dir:  0, neon: true  },
      { text: ' ',         dir:  0, neon: false },
      { text: 'Douglas',   dir:  1, neon: false },
      { text: ' ',         dir:  0, neon: false },
      { text: 'P.',        dir:  1, neon: false },
      { text: ' ',         dir:  0, neon: false },
      { text: 'Stoothoff', dir: -1, neon: false },
    ];

    const chars = [];
    for (const seg of segments) {
      for (const ch of seg.text) {
        chars.push({ ch, dir: seg.dir, neon: seg.neon });
      }
    }

    const totalW = chars.length * STEP - LETTER_GAP;
    let curX     = GAME_W / 2 - totalW / 2 + CHAR_W / 2;

    chars.forEach(({ ch, dir, neon }, i) => {
      if (ch === ' ') { curX += STEP; return; }

      const colorPhase = (i / chars.length) * Math.PI * 2;
      const startIdx   = Math.floor(Math.random() * CREDIT_ATOM_COLORS.length);

      const obj = this.add.text(curX, lineY, ch, {
        fontFamily: 'Space Mono, Cascadia Mono, Consolas, monospace',
        fontSize: neon ? '13px' : FONT_SIZE,
        fontStyle: (dir !== 0 || neon) ? 'bold' : 'normal',
        color: neon ? CREDIT_NEON_COLORS[0] : CREDIT_ATOM_COLORS[startIdx],
        letterSpacing: 0,
      }).setOrigin(0.5, 0.5).setDepth(11);

      this._creditLetters.push({
        obj,
        x: curX,
        y: lineY,
        colorPhase,
        colorSpeed: neon ? 0.55 + Math.random() * 0.25   // neon cycles faster
                         : 0.18 + Math.random() * 0.14,
        dir,
        neon,
      });

      curX += STEP;
    });
  }

  _launch(levelId) {
    const mm = this.registry.get('musicManager');
    if (mm) mm.playSfx('click');
    this.scene.start('PuzzleScene', { levelId });
  }

  _makeButton(x, y, w, h, label, strokeColor, fillColor, onClick) {
    const mm = this.registry.get('musicManager');
    const bg = this.add.rectangle(x, y, w, h, fillColor, 0.94)
      .setStrokeStyle(2, strokeColor, 0.85).setInteractive({ useHandCursor: true }).setDepth(12);
    const txt = this.add.text(x, y, label, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '13px', fontStyle: 'bold', color: '#e8f4f8',
    }).setOrigin(0.5).setDepth(13);
    bg.on('pointerover', () => { bg.setFillStyle(strokeColor, 0.24); txt.setColor('#ffffff'); });
    bg.on('pointerout', () => { bg.setFillStyle(fillColor, 0.94); txt.setColor('#e8f4f8'); });
    bg.on('pointerdown', () => { if (mm) mm.playSfx('click'); onClick(); });
    return { bg, txt };
  }

  _handleExitStep() {
    const mm = this.registry.get('musicManager');
    if (!this._exitArmed) {
      this._exitArmed = true;
      if (this._exitBtn) {
        this._exitBtn.txt.setText(window.dpsDesktop ? 'CONFIRM EXIT? PRESS [Q] AGAIN' : 'CONFIRM STANDBY? PRESS [Q] AGAIN');
        this._exitBtn.bg.setStrokeStyle(2.5, 0xffea00, 1);
      }
      this.time.delayedCall(4000, () => {
        if (!this.scene.isActive() || this._standby) return;
        this._exitArmed = false;
        if (this._exitBtn && this._exitBtn.txt.active) {
          this._exitBtn.txt.setText(window.dpsDesktop ? 'EXIT APPLICATION  [Q]' : 'STANDBY / EXIT  [Q]');
          this._exitBtn.bg.setStrokeStyle(2, 0xff5252, 0.85);
        }
      });
      return;
    }
    this._exitArmed = false;
    saveManager.flush();
    if (mm) mm.stopAllMusic();
    if (window.dpsDesktop && window.dpsDesktop.quit) {
      window.dpsDesktop.quit();
      return;
    }
    // Web Standby screen (clean reversible exit on itch.io / browsers)
    this._standby = true;
    this._closeOverlay();
    const c = this.add.container(0, 0).setDepth(80);
    c.add(this.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, 0x01040a, 0.96).setInteractive());
    c.add(this.add.rectangle(GAME_W / 2, GAME_H / 2 - 20, 560, 220, 0x061224, 1).setStrokeStyle(2, 0x00e5ff, 0.9));
    c.add(this.add.text(GAME_W / 2, GAME_H / 2 - 80, 'LABORATORY STANDBY', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '24px', fontStyle: 'bold', color: '#00e5ff',
    }).setOrigin(0.5));
    c.add(this.add.text(GAME_W / 2, GAME_H / 2 - 28,
      'Progress saved to Save Register · Audio paused.\nYou may close this browser tab safely, or click below to resume.', {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', color: '#b0cce0', align: 'center',
      }).setOrigin(0.5));
    const rbg = this.add.rectangle(GAME_W / 2, GAME_H / 2 + 44, 240, 38, 0x082a40).setStrokeStyle(2, 0x00e676).setInteractive({ useHandCursor: true });
    const rtx = this.add.text(GAME_W / 2, GAME_H / 2 + 44, 'WAKE LABORATORY  [ENTER]', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold', color: '#00e676',
    }).setOrigin(0.5);
    rbg.on('pointerdown', () => {
      this._closeOverlay();
      this._standby = false;
      if (mm) mm.playTrack('titlebgm');
    });
    c.add([rbg, rtx]);
    this._overlay = c;
  }

  _openSaveRegister() {
    this._closeOverlay();
    const c = this.add.container(0, 0).setDepth(70);
    c.add(this.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, 0x01050c, 0.86).setInteractive());
    c.add(this.add.rectangle(GAME_W / 2, GAME_H / 2 - 24, 780, 490, 0x061020, 0.98).setStrokeStyle(2, 0x40c4ff, 0.95));
    c.add(this.add.text(GAME_W / 2, 118, `RESEARCHER SAVE REGISTER (${MAX_SLOTS} ${window.dpsDesktop ? 'DESKTOP AUTO-CLOUD' : 'WEB'} SLOTS)`, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '17px', fontStyle: 'bold', color: '#40c4ff',
    }).setOrigin(0.5));

    const slots = saveManager.getSlots();
    const activeIdx = saveManager.register.activeSlot;
    slots.forEach((slot, i) => {
      const y = 166 + i * 44;
      const isAct = i === activeIdx;
      const row = this.add.rectangle(GAME_W / 2, y, 710, 36, isAct ? 0x0c2d45 : 0x081629, 0.95)
        .setStrokeStyle(isAct ? 2 : 1, isAct ? 0xffea00 : 0x21445e).setInteractive({ useHandCursor: true });
      const stars = Object.values(slot.stars || {}).reduce((a, b) => a + (b | 0), 0);
      const summary = slot.empty
        ? `[SLOT ${i + 1}]  — EMPTY LABORATORY SLOT —  (Click to initialize)`
        : `[SLOT ${i + 1}] ${isAct ? '★ ' : '  '}${slot.callsign.padEnd(11, ' ')}  Solved: ${String(slot.completed.length).padStart(2, ' ')}/72   ★ ${String(stars).padStart(3, ' ')}/216   Endless: ${slot.endlessBestScore}`;
      const txt = this.add.text(GAME_W / 2 - 335, y, summary, {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px',
        color: isAct ? '#ffea00' : (slot.empty ? '#628399' : '#e8f4f8'),
      }).setOrigin(0, 0.5);
      row.on('pointerdown', () => {
        saveManager.selectSlot(i);
        this.scene.restart();
      });
      c.add([row, txt]);
    });

    const closeBg = this.add.rectangle(GAME_W / 2, 542, 220, 34, 0x162436).setStrokeStyle(1.5, 0x00e5ff).setInteractive({ useHandCursor: true });
    const closeTx = this.add.text(GAME_W / 2, 542, 'CLOSE REGISTER  [ESC]', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold', color: '#00e5ff',
    }).setOrigin(0.5);
    closeBg.on('pointerdown', () => this._closeOverlay());
    c.add([closeBg, closeTx]);
    this._overlay = c;
  }

  _closeOverlay() {
    if (this._overlay) { this._overlay.destroy(true); this._overlay = null; }
  }

  update(_t, dt) {
    if (this._standby) return;
    const step = Math.min(0.05, dt / 1000);
    this._t += step;
    this._creditRot += step * 0.15;   // exact v1.64 stately 0.0025 rad/frame (~42s/turn)
    this._neonPhase += step * 0.72;

    const dYaw = step * 0.65;
    const dPitch = step * 0.25;

    this._molGfx.clear();
    if (this._fxGfx) this._fxGfx.clear();
    if (this._glowGfx) this._glowGfx.clear();
    this._dynLabels.forEach((l) => { if (l && l.active) l.destroy(); });
    this._dynLabels = [];

    if (this._molPhase === 'steady') {
      rotateAtoms3D(this._leftGraph.nodes, dYaw, dPitch, 0);
      rotateAtoms3D(this._rightGraph.nodes, -dYaw, dPitch, 0);
      this._rotAccum += dYaw;

      this._drawTitleGraph(210, 340, this._leftGraph, -1, 0x00e5ff, 'steady', 0, null);
      this._drawTitleGraph(GAME_W - 210, 340, this._rightGraph, 1, 0xffab00, 'steady', 0, null);

      if (this._rotAccum >= CYCLE_RADIANS) {
        this._rotAccum = 0;
        this._beginMoleculeTransition();
      }
    } else if (this._molPhase === 'fade_out' && this._fx) {
      this._fx.elapsed += step;
      const p = Math.min(1, this._fx.elapsed / this._fx.outDur);
      const slow = 1 - 0.32 * p;
      rotateAtoms3D(this._leftGraph.nodes, dYaw * slow, dPitch * slow, 0);
      rotateAtoms3D(this._rightGraph.nodes, -dYaw * slow, dPitch * slow, 0);

      this._drawTitleGraph(210, 340, this._leftGraph, -1, 0x00e5ff, 'out', p, this._fx);
      this._drawTitleGraph(GAME_W - 210, 340, this._rightGraph, 1, 0xffab00, 'out', p, this._fx);

      const fadeAlpha = Math.max(0, 1 - evalEase(this._fx.easeOut, p));
      if (this._lblL) this._lblL.setAlpha(0.25 + 0.75 * fadeAlpha);
      if (this._lblR) this._lblR.setAlpha(0.25 + 0.75 * fadeAlpha);
      if (this._molCapL) this._molCapL.setAlpha(0.82 * fadeAlpha);
      if (this._molCapR) this._molCapR.setAlpha(0.82 * fadeAlpha);
      if (this._sprL) { this._sprL.setAlpha(0.08 + 0.18 * fadeAlpha); this._sprL.setTint(lerpHexInt(0xffffff, this._fx.outColors.cL, 0.5 * p)); }
      if (this._sprR) { this._sprR.setAlpha(0.08 + 0.18 * fadeAlpha); this._sprR.setTint(lerpHexInt(0xffffff, this._fx.outColors.cR, 0.5 * p)); }

      if (p >= 1) {
        this._fx.elapsed = 0;
        this._molPhase = 'pause';
        this._mountNextMolecule(this._fx.forcedNextMol || null);
      }
    } else if (this._molPhase === 'pause' && this._fx) {
      this._fx.elapsed += step;
      const p = Math.min(1, this._fx.elapsed / this._fx.pauseDur);
      const pulse = Math.sin(Math.PI * p);
      if (this._fxGfx) {
        this._fxGfx.lineStyle(1.4, this._fx.inColors.cL, 0.42 * pulse);
        this._fxGfx.strokeCircle(210, 340, 10 + 26 * p);
        this._fxGfx.lineStyle(1.4, this._fx.inColors.cR, 0.42 * pulse);
        this._fxGfx.strokeCircle(GAME_W - 210, 340, 10 + 26 * p);
        this._fxGfx.fillStyle(this._fx.inColors.cL, 0.55 * pulse);
        this._fxGfx.fillCircle(210, 340, 4 * pulse);
        this._fxGfx.fillStyle(this._fx.inColors.cR, 0.55 * pulse);
        this._fxGfx.fillCircle(GAME_W - 210, 340, 4 * pulse);
      }
      if (this._lblL) this._lblL.setAlpha(0.25);
      if (this._lblR) this._lblR.setAlpha(0.25);
      if (this._molCapL) this._molCapL.setAlpha(0);
      if (this._molCapR) this._molCapR.setAlpha(0);
      if (p >= 1) {
        this._fx.elapsed = 0;
        this._molPhase = 'fade_in';
      }
    } else if (this._molPhase === 'fade_in' && this._fx) {
      this._fx.elapsed += step;
      const p = Math.min(1, this._fx.elapsed / this._fx.inDur);
      const ramp = 0.68 + 0.32 * p;
      rotateAtoms3D(this._leftGraph.nodes, dYaw * ramp, dPitch * ramp, 0);
      rotateAtoms3D(this._rightGraph.nodes, -dYaw * ramp, dPitch * ramp, 0);

      this._drawTitleGraph(210, 340, this._leftGraph, -1, 0x00e5ff, 'in', p, this._fx);
      this._drawTitleGraph(GAME_W - 210, 340, this._rightGraph, 1, 0xffab00, 'in', p, this._fx);

      const inAlpha = Math.max(0, Math.min(1, evalEase(this._fx.easeIn, p)));
      if (this._lblL) this._lblL.setAlpha(0.25 + 0.75 * inAlpha);
      if (this._lblR) this._lblR.setAlpha(0.25 + 0.75 * inAlpha);
      if (this._molCapL) this._molCapL.setAlpha(0.82 * inAlpha);
      if (this._molCapR) this._molCapR.setAlpha(0.82 * inAlpha);
      if (this._sprL) { this._sprL.setAlpha(0.08 + 0.18 * inAlpha); this._sprL.setTint(lerpHexInt(this._fx.inColors.cL, 0xffffff, p)); }
      if (this._sprR) { this._sprR.setAlpha(0.08 + 0.18 * inAlpha); this._sprR.setTint(lerpHexInt(this._fx.inColors.cR, 0xffffff, p)); }

      if (p >= 1) {
        this._molPhase = 'steady';
        this._fx = null;
        this._rotAccum = 0;
        if (this._lblL) this._lblL.setAlpha(1);
        if (this._lblR) this._lblR.setAlpha(1);
        if (this._molCapL) this._molCapL.setAlpha(0.82);
        if (this._molCapR) this._molCapR.setAlpha(0.82);
        if (this._sprL) { this._sprL.setAlpha(0.26); this._sprL.clearTint(); }
        if (this._sprR) { this._sprR.setAlpha(0.26); this._sprR.clearTint(); }
      }
    }

    if (this._sprL) this._sprL.rotation += step * 0.14;
    if (this._sprR) this._sprR.rotation -= step * 0.14;

    // Animate "(c) 2026 Douglas P. Stoothoff": neon glow on "(c) 2026", slow CW/CCW spin + atom-color cycle on name letters
    const nAtom = CREDIT_ATOM_COLORS.length;
    const nNeon = CREDIT_NEON_COLORS.length;
    for (const ltr of this._creditLetters) {
      if (ltr.dir !== 0) {
        ltr.obj.setRotation(this._creditRot * ltr.dir);
      }
      ltr.colorPhase += ltr.colorSpeed * step;
      if (ltr.neon) {
        const fi = ((this._neonPhase % (Math.PI * 2)) / (Math.PI * 2)) * nNeon;
        const idxA = Math.floor(fi) % nNeon;
        const idxB = (idxA + 1) % nNeon;
        const frac = fi - Math.floor(fi);
        const ca = hexToRgb(CREDIT_NEON_COLORS[idxA]);
        const cb = hexToRgb(CREDIT_NEON_COLORS[idxB]);
        const r = Math.round(ca.r + (cb.r - ca.r) * frac);
        const gg = Math.round(ca.g + (cb.g - ca.g) * frac);
        const b = Math.round(ca.b + (cb.b - ca.b) * frac);
        const col = `rgb(${r},${gg},${b})`;
        ltr.obj.setColor(col);
        ltr.obj.setAlpha(1);
        ltr.obj.setShadow(0, 0, col, 10, false, true);
        if (this._glowGfx) {
          const hexCol = (r << 16) | (gg << 8) | b;
          const pulse = 0.7 + 0.3 * Math.sin(this._t * 3.2 + ltr.x * 0.04);
          for (let ring = 3; ring >= 1; ring--) {
            this._glowGfx.fillStyle(hexCol, (0.04 * ring) * pulse);
            this._glowGfx.fillCircle(ltr.x, ltr.y, ring * 9);
          }
        }
      } else {
        const fi = ((ltr.colorPhase % (Math.PI * 2)) / (Math.PI * 2)) * nAtom;
        const idxA = Math.floor(fi) % nAtom;
        const idxB = (idxA + 1) % nAtom;
        const frac = fi - Math.floor(fi);
        const ca = hexToRgb(CREDIT_ATOM_COLORS[idxA]);
        const cb = hexToRgb(CREDIT_ATOM_COLORS[idxB]);
        const r = Math.round(ca.r + (cb.r - ca.r) * frac);
        const gg = Math.round(ca.g + (cb.g - ca.g) * frac);
        const b = Math.round(ca.b + (cb.b - ca.b) * frac);
        ltr.obj.setColor(`rgb(${r},${gg},${b})`);
        ltr.obj.setShadow(0, 0, null, 0);
        if (ltr.dir === 0) ltr.obj.setAlpha(0.38);
      }
    }
  }
}
