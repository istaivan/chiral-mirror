// live/utils.js — Real 3D Stereochemistry Math & Multi-Mode Visual Renderer (v3.00)
// Powered by CHIRAL WASM kernel (16 exports, 1e-9 parity with C99 & UE 5.8 C++).

import { ATOM_TYPES, COLORS, GATE_META } from './config.js';
import { CHIRAL, ATOM_IDS, GATE_IDS } from './chiral-wasm.js';

export function atomIdOf(type) {
  return ATOM_IDS[type] !== undefined ? ATOM_IDS[type] : 0;
}

export function cipRankOf(type) {
  return CHIRAL.cm_cip_rank(atomIdOf(type));
}

// ---- True 3D SO(3) rigid rotation (preserves chirality det(R)=+1!) ----
export function rotateAtoms3D(atoms, dYaw = 0, dPitch = 0, dRoll = 0) {
  const cy = Math.cos(dYaw), sy = Math.sin(dYaw);
  const cp = Math.cos(dPitch), sp = Math.sin(dPitch);
  const cr = Math.cos(dRoll), sr = Math.sin(dRoll);
  for (const a of atoms) {
    let x = a.x, y = a.y, z = a.z;
    if (dYaw) {
      const nx = x * cy + z * sy;
      const nz = -x * sy + z * cy;
      x = nx; z = nz;
    }
    if (dPitch) {
      const ny = y * cp - z * sp;
      const nz = y * sp + z * cp;
      y = ny; z = nz;
    }
    if (dRoll) {
      const nx = x * cr - y * sr;
      const ny = x * sr + y * cr;
      x = nx; y = ny;
    }
    a.x = x; a.y = y; a.z = z;
  }
}

// ---- Exact tetrahedral (R)/(S) configuration via WASM kernel ----
export function computeChirality(atoms) {
  if (!atoms || atoms.length < 4) return 'ACHIRAL';
  const a0 = atoms[0], a1 = atoms[1], a2 = atoms[2], a3 = atoms[3];
  const cfg = CHIRAL.cm_tetra_config_3d(
    atomIdOf(a0.type), a0.x, a0.y, a0.z,
    atomIdOf(a1.type), a1.x, a1.y, a1.z,
    atomIdOf(a2.type), a2.x, a2.y, a2.z,
    atomIdOf(a3.type), a3.x, a3.y, a3.z
  );
  if (cfg > 0) return 'R';
  if (cfg < 0) return 'S';
  return 'ACHIRAL';
}

// Sort substituents descending by CIP rank -> returns array with .priority (1..4)
export function getCipRankedAtoms(atoms) {
  const ranked = atoms.map((a, idx) => ({ atom: a, idx, rank: cipRankOf(a.type) }));
  ranked.sort((a, b) => b.rank - a.rank);
  ranked.forEach((r, i) => { r.priority = i + 1; });
  return ranked;
}

// Mirror-invert a 3D tetrahedral center (x -> -x reflection, det = -1 => flips R <-> S!)
export function invertTetra3D(atoms) {
  for (const a of atoms) a.x = -a.x;
}

// ---- Mode 2: Alkene (E)/(Z) ----
export function computeAlkeneEZ(alkene) {
  const res = CHIRAL.cm_alkene_ez(
    atomIdOf(alkene.leftTop), atomIdOf(alkene.leftBot),
    atomIdOf(alkene.rightTop), atomIdOf(alkene.rightBot)
  );
  return res > 0 ? 'E' : (res < 0 ? 'Z' : 'NONE');
}

export function flipAlkeneEZ(alkene) {
  const tmp = alkene.rightTop;
  alkene.rightTop = alkene.rightBot;
  alkene.rightBot = tmp;
}

// ---- Mode 3: Square-Planar Pt(II) CIS/TRANS ----
export function computeSquarePlanar(sq) {
  const c = sq.corners;
  const res = CHIRAL.cm_square_planar(atomIdOf(c[0]), atomIdOf(c[1]), atomIdOf(c[2]), atomIdOf(c[3]));
  return res > 0 ? 'CIS' : (res < 0 ? 'TRANS' : 'NONE');
}

export function toggleSquarePlanar(sq) {
  // Swap adjacent corners SE(1) <-> SW(2) => toggles CIS <-> TRANS cleanly!
  const tmp = sq.corners[1];
  sq.corners[1] = sq.corners[2];
  sq.corners[2] = tmp;
}

// ---- Mode 4: Dual-Center Diastereomer / MESO ----
export function computeDualCenter(dual) {
  const c1 = computeChirality(dual.c1Atoms);
  const c2 = computeChirality(dual.c2Atoms);
  const i1 = c1 === 'R' ? 1 : (c1 === 'S' ? -1 : 0);
  const i2 = c2 === 'R' ? 1 : (c2 === 'S' ? -1 : 0);
  const cls = CHIRAL.cm_dual_center_class(i1, i2, dual.symmetricEnds ? 1 : 0);
  const map = ['MESO', 'RR', 'SS', 'RS', 'SR'];
  return {
    c1, c2,
    cls: map[cls] || 'MESO',
    isMeso: cls === 0,
    chiralInt: cls === 1 ? 1 : (cls === 2 ? -1 : (cls === 3 ? 1 : (cls === 4 ? -1 : 0))),
  };
}

// ---- Mode 5: Cyclohexane Chair Conformer ----
export function computeChairState(chair) {
  const curStrain = CHIRAL.cm_chair_strain_x10(
    atomIdOf(chair.sub1), chair.sub1Axial ? 1 : 0,
    atomIdOf(chair.sub2), chair.sub2Axial ? 1 : 0
  );
  const flipStrain = CHIRAL.cm_chair_strain_x10(
    atomIdOf(chair.sub1), chair.sub1Axial ? 0 : 1,
    atomIdOf(chair.sub2), chair.sub2Axial ? 0 : 1
  );
  const isLowest = curStrain <= flipStrain;
  return {
    strainKj: curStrain / 10,
    altStrainKj: flipStrain / 10,
    isLowest,
    label: isLowest ? 'EQ' : 'AX',
  };
}

export function flipChair(chair) {
  chair.sub1Axial = !chair.sub1Axial;
  chair.sub2Axial = !chair.sub2Axial;
}

// ---- Beamline Gate Evaluation via WASM kernel ----
export function evalBeamline(gates, inChiralInt, inCharge, isMeso, wantChiralInt, checkCharge, wantCharge) {
  const gids = [0, 0, 0, 0, 0, 0];
  for (let i = 0; i < Math.min(6, gates.length); i++) {
    gids[i] = GATE_IDS[gates[i]] || 0;
  }
  return CHIRAL.cm_eval_chain_ok(
    gates.length, gids[0], gids[1], gids[2], gids[3], gids[4], gids[5],
    inChiralInt, inCharge, isMeso ? 1 : 0,
    wantChiralInt, checkCharge ? 1 : 0, wantCharge
  );
}

// ---- Crisp 3D Wedge / Dash / Metal Drawing Helpers ----
function drawAtomSphere(g, x, y, radius, info, opts = {}) {
  const r = radius * (opts.scale || 1);
  if (info.isMetal) {
    // Hexagonal crystalline transition-metal ion
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const ang = (Math.PI / 3) * i - Math.PI / 6;
      pts.push({ x: x + Math.cos(ang) * (r + 3), y: y + Math.sin(ang) * (r + 3) });
    }
    g.fillStyle(info.color, opts.alpha ?? 0.96);
    g.fillPoints(pts, true);
    g.lineStyle(2.2, 0xffffff, 0.85);
    g.strokePoints(pts, true);
  } else {
    // Glow halo
    g.fillStyle(info.color, 0.22 * (opts.alpha ?? 1));
    g.fillCircle(x, y, r + 5);
    // Core sphere
    g.fillStyle(info.color, opts.alpha ?? 0.96);
    g.fillCircle(x, y, r);
    // Specular highlight
    g.fillStyle(0xffffff, 0.35);
    g.fillCircle(x - r * 0.28, y - r * 0.28, r * 0.32);
    g.lineStyle(1.6, opts.highlight ? 0xffea00 : 0xffffff, opts.highlight ? 0.95 : 0.55);
    g.strokeCircle(x, y, r);
  }
}

function drawBond3D(g, cx, cy, ax, ay, z) {
  const dx = ax - cx, dy = ay - cy;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  if (z > 0.14) {
    // SOLID WEDGE (coming out of screen toward viewer!)
    const w = 7.5 * Math.min(1.2, 0.55 + z);
    g.fillStyle(0x00e5ff, 0.88);
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(ax + nx * w, ay + ny * w);
    g.lineTo(ax - nx * w, ay - ny * w);
    g.closePath();
    g.fillPath();
    g.lineStyle(1, 0xe8f4f8, 0.65);
    g.strokePath();
  } else if (z < -0.14) {
    // HASHED DASH (receding into screen away from viewer!)
    const steps = 6;
    g.lineStyle(2, 0x8ab4c9, 0.85);
    for (let i = 1; i <= steps; i++) {
      const t = i / (steps + 1);
      const px = cx + dx * t, py = cy + dy * t;
      const hw = (2.5 + 6.5 * t);
      g.beginPath();
      g.moveTo(px + nx * hw, py + ny * hw);
      g.lineTo(px - nx * hw, py - ny * hw);
      g.strokePath();
    }
  } else {
    // IN-PLANE COVALENT BOND
    g.lineStyle(3.2, 0x80deea, 0.85);
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(ax, ay);
    g.strokePath();
  }
}

// Draw 3D Tetrahedral molecule (sorted back-to-front by z so depth occlusion looks real!)
export function drawTetraMolecule(g, labelsArr, scene, cx, cy, atoms, opts = {}) {
  const R = opts.bondLen || 92;
  const showCip = Boolean(opts.showCip);
  const selectedIdx = opts.selectedIdx ?? -1;
  const ranked = getCipRankedAtoms(atoms);
  const prioByIdx = {};
  ranked.forEach((r) => { prioByIdx[r.idx] = r.priority; });

  // Draw subtle orbital ring
  g.lineStyle(1.2, opts.activeRing ? 0xffea00 : 0x16324a, opts.activeRing ? 0.65 : 0.7);
  g.strokeCircle(cx, cy, R + 20);

  // Painter's order: draw rear bonds/atoms (z < 0), then central C, then front (z >= 0)
  const items = atoms.map((a, idx) => ({
    a, idx,
    sx: cx + a.x * R,
    sy: cy + a.y * R,
    scale: 0.82 + (a.z + 1) * 0.16,
    prio: prioByIdx[idx],
  }));
  items.sort((u, v) => u.a.z - v.a.z);

  const drawItem = (it) => {
    const info = ATOM_TYPES[it.a.type] || ATOM_TYPES.C;
    drawBond3D(g, cx, cy, it.sx, it.sy, it.a.z);
    drawAtomSphere(g, it.sx, it.sy, info.radius, info, {
      scale: it.scale,
      highlight: it.idx === selectedIdx,
    });
    const txt = scene.add.text(it.sx, it.sy, info.label, {
      fontFamily: 'Cascadia Mono, Consolas, monospace',
      fontSize: info.label.length > 3 ? '10px' : '12px',
      fontStyle: 'bold',
      color: (it.a.type === 'H' || it.a.type === 'D' || it.a.type === 'Pt2' || it.a.type === 'SH' || it.a.type === 'CH2SH') ? '#04101c' : '#ffffff',
    }).setOrigin(0.5).setDepth(opts.depth || 20);
    labelsArr.push(txt);

    if (showCip) {
      const pColors = ['#ffea00', '#00e5ff', '#b388ff', '#90a4ae'];
      const pc = pColors[it.prio - 1] || '#ffffff';
      const badge = scene.add.text(it.sx + 16, it.sy - 16, `${it.prio}`, {
        fontFamily: 'Cascadia Mono, Consolas, monospace',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#020710',
        backgroundColor: pc,
        padding: { x: 4, y: 1 },
      }).setOrigin(0.5).setDepth((opts.depth || 20) + 2);
      labelsArr.push(badge);
    }
  };

  items.filter((it) => it.a.z < 0).forEach(drawItem);

  // Central stereocenter carbon/atom
  const centerLabel = opts.centerLabel || 'C*';
  g.fillStyle(0x0b1f33, 0.98);
  g.fillCircle(cx, cy, 17);
  g.lineStyle(2.4, opts.accentColor || COLORS.CYAN, 0.95);
  g.strokeCircle(cx, cy, 17);
  const cTxt = scene.add.text(cx, cy, centerLabel, {
    fontFamily: 'Cascadia Mono, Consolas, monospace',
    fontSize: '12px', fontStyle: 'bold', color: '#00e5ff',
  }).setOrigin(0.5).setDepth(opts.depth || 20);
  labelsArr.push(cTxt);

  items.filter((it) => it.a.z >= 0).forEach(drawItem);

  // If showCip, draw gentle 1->2->3 priority arc hint
  if (showCip && ranked.length === 4) {
    const p1 = items.find((i) => i.prio === 1);
    const p2 = items.find((i) => i.prio === 2);
    const p3 = items.find((i) => i.prio === 3);
    if (p1 && p2 && p3) {
      g.lineStyle(1.6, 0xffea00, 0.55);
      g.beginPath();
      g.moveTo(p1.sx, p1.sy);
      g.lineTo(p2.sx, p2.sy);
      g.lineTo(p3.sx, p3.sy);
      g.strokePath();
    }
  }
}

// ---- Draw Mode 2: Rigid C=C Alkene (E)/(Z) ----
export function drawAlkeneMolecule(g, labelsArr, scene, cx, cy, alkene, opts = {}) {
  const half = 48;
  const armX = 56, armY = 58;
  const showCip = Boolean(opts.showCip);

  // Double bond C=C rigid pi-bar
  g.lineStyle(4, 0x00e5ff, 0.95);
  g.beginPath();
  g.moveTo(cx - half, cy - 6); g.lineTo(cx + half, cy - 6);
  g.moveTo(cx - half, cy + 6); g.lineTo(cx + half, cy + 6);
  g.strokePath();

  // Subtle pi-cloud halo
  g.lineStyle(1.5, 0xb388ff, 0.45);
  g.strokeRoundedRect(cx - half - 8, cy - 18, (half + 8) * 2, 36, 14);

  const slots = [
    { key: 'leftTop',  tx: cx - half - armX, ty: cy - armY, cX: cx - half, cY: cy, side: 'L' },
    { key: 'leftBot',  tx: cx - half - armX, ty: cy + armY, cX: cx - half, cY: cy, side: 'L' },
    { key: 'rightTop', tx: cx + half + armX, ty: cy - armY, cX: cx + half, cY: cy, side: 'R' },
    { key: 'rightBot', tx: cx + half + armX, ty: cy + armY, cX: cx + half, cY: cy, side: 'R' },
  ];

  const lHiTop = cipRankOf(alkene.leftTop) > cipRankOf(alkene.leftBot);
  const rHiTop = cipRankOf(alkene.rightTop) > cipRankOf(alkene.rightBot);

  for (const s of slots) {
    const type = alkene[s.key];
    const info = ATOM_TYPES[type] || ATOM_TYPES.C;
    const isHi = (s.side === 'L') ? ((s.key === 'leftTop') === lHiTop) : ((s.key === 'rightTop') === rHiTop);
    g.lineStyle(3.2, isHi ? 0xffea00 : 0x628399, isHi ? 0.9 : 0.7);
    g.beginPath(); g.moveTo(s.cX, s.cY); g.lineTo(s.tx, s.ty); g.strokePath();
    drawAtomSphere(g, s.tx, s.ty, info.radius + 2, info, { highlight: showCip && isHi });
    labelsArr.push(scene.add.text(s.tx, s.ty, info.label, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold',
      color: (type === 'H' || type === 'D') ? '#04101c' : '#ffffff',
    }).setOrigin(0.5).setDepth(22));
    if (showCip) {
      labelsArr.push(scene.add.text(s.tx + (s.side === 'L' ? -22 : 22), s.ty - 16, isHi ? 'HI(1)' : 'LO(2)', {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '9px', fontStyle: 'bold',
        color: isHi ? '#ffea00' : '#7ea8be',
      }).setOrigin(0.5).setDepth(23));
    }
  }

  // Two sp2 carbon centers
  for (const x of [cx - half, cx + half]) {
    g.fillStyle(0x0b1f33, 1); g.fillCircle(x, cy, 16);
    g.lineStyle(2.2, 0x00e5ff, 1); g.strokeCircle(x, cy, 16);
    labelsArr.push(scene.add.text(x, cy, 'C', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '13px', fontStyle: 'bold', color: '#00e5ff',
    }).setOrigin(0.5).setDepth(22));
  }
  labelsArr.push(scene.add.text(cx, cy - 28, 'RIGID C=C π-BOND', {
    fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '9px', color: '#b388ff',
  }).setOrigin(0.5).setDepth(22));
}

// ---- Draw Mode 3: Square-Planar Pt(II) Coordination Complex ----
export function drawSquarePlanarMolecule(g, labelsArr, scene, cx, cy, sq, opts = {}) {
  const d = 82;
  const pts = [
    { x: cx + d, y: cy - d, ang: 'NE' },
    { x: cx + d, y: cy + d, ang: 'SE' },
    { x: cx - d, y: cy + d, ang: 'SW' },
    { x: cx - d, y: cy - d, ang: 'NW' },
  ];
  const cfg = computeSquarePlanar(sq);

  // Square plane outline
  g.lineStyle(1.6, cfg === 'CIS' ? 0x00e676 : 0xffab00, 0.45);
  g.strokeRect(cx - d, cy - d, d * 2, d * 2);

  // Angle indicator (90° CIS vs 180° TRANS)
  g.lineStyle(2.5, cfg === 'CIS' ? 0x00e676 : 0xff5252, 0.8);
  g.beginPath();
  if (cfg === 'CIS') {
    g.arc(cx, cy, 38, -Math.PI * 0.75, -Math.PI * 0.25, false);
  } else {
    g.moveTo(cx - 46, cy + 46); g.lineTo(cx + 46, cy - 46);
  }
  g.strokePath();

  // Four coordinate dative bonds + ligands
  for (let i = 0; i < 4; i++) {
    const type = sq.corners[i];
    const info = ATOM_TYPES[type] || ATOM_TYPES.NH2;
    g.lineStyle(3.2, 0xb0bec5, 0.85);
    g.beginPath(); g.moveTo(cx, cy); g.lineTo(pts[i].x, pts[i].y); g.strokePath();
    drawAtomSphere(g, pts[i].x, pts[i].y, info.radius + 2, info);
    const disp = type === 'NH2' ? 'NH₃' : info.label;
    labelsArr.push(scene.add.text(pts[i].x, pts[i].y, disp, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold', color: '#ffffff',
    }).setOrigin(0.5).setDepth(22));
  }

  // Central Pt2+ metal
  const mInfo = ATOM_TYPES[sq.metal || 'Pt2'];
  drawAtomSphere(g, cx, cy, 22, mInfo);
  labelsArr.push(scene.add.text(cx, cy, mInfo.label, {
    fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold', color: '#04101c',
  }).setOrigin(0.5).setDepth(23));
  labelsArr.push(scene.add.text(cx, cy + d + 28, cfg === 'CIS' ? '90° ADJACENT — CIS ISOMER' : '180° OPPOSITE — TRANS ISOMER', {
    fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', fontStyle: 'bold',
    color: cfg === 'CIS' ? '#00e676' : '#ffab00',
  }).setOrigin(0.5).setDepth(22));
}

// ---- Draw Mode 4: Dual-Center C2-C3 Diastereomer / MESO ----
export function drawDualCenterMolecule(g, labelsArr, scene, cx, cy, dual, opts = {}) {
  const dx = 94;
  const activeCenter = opts.activeCenter || 0;
  const res = computeDualCenter(dual);

  // Central C2-C3 sigma bond
  g.lineStyle(4, 0x00e5ff, 0.9);
  g.beginPath(); g.moveTo(cx - dx, cy); g.lineTo(cx + dx, cy); g.strokePath();

  // Internal mirror plane σ when MESO!
  if (res.isMeso) {
    g.lineStyle(2.5, 0xffab00, 0.95);
    for (let y = cy - 105; y < cy + 105; y += 12) {
      g.beginPath(); g.moveTo(cx, y); g.lineTo(cx, y + 6); g.strokePath();
    }
    labelsArr.push(scene.add.text(cx, cy - 118, 'σ INTERNAL MIRROR PLANE — MESO ([α]_D = 0.0°)', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', fontStyle: 'bold',
      color: '#ffab00', backgroundColor: '#1a1204', padding: { x: 6, y: 2 },
    }).setOrigin(0.5).setDepth(25));
  }

  drawTetraMolecule(g, labelsArr, scene, cx - dx, cy, dual.c1Atoms, {
    bondLen: 68, showCip: opts.showCip, activeRing: activeCenter === 0,
    centerLabel: 'C2', accentColor: activeCenter === 0 ? 0xffea00 : 0x00e5ff, depth: 20,
  });
  drawTetraMolecule(g, labelsArr, scene, cx + dx, cy, dual.c2Atoms, {
    bondLen: 68, showCip: opts.showCip, activeRing: activeCenter === 1,
    centerLabel: 'C3', accentColor: activeCenter === 1 ? 0xffea00 : 0x00e5ff, depth: 20,
  });

  labelsArr.push(scene.add.text(cx - dx, cy + 98, `C2: (${res.c1})${activeCenter === 0 ? ' ◀ ACTIVE' : ''}`, {
    fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', fontStyle: 'bold',
    color: activeCenter === 0 ? '#ffea00' : '#7ea8be',
  }).setOrigin(0.5).setDepth(23));
  labelsArr.push(scene.add.text(cx + dx, cy + 98, `C3: (${res.c2})${activeCenter === 1 ? ' ◀ ACTIVE' : ''}`, {
    fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', fontStyle: 'bold',
    color: activeCenter === 1 ? '#ffea00' : '#7ea8be',
  }).setOrigin(0.5).setDepth(23));
}

// ---- Draw Mode 5: Cyclohexane Chair Conformer ----
export function drawChairMolecule(g, labelsArr, scene, cx, cy, chair, opts = {}) {
  const st = computeChairState(chair);
  const flipped = !chair.sub1Axial;
  // Classic 3D chair hexagon vertices (flipped horizontally on ring-flip!)
  const f = flipped ? -1 : 1;
  const ring = [
    { x: cx - 95 * f, y: cy + 16 }, // C1 (left-down or right-down)
    { x: cx - 42 * f, y: cy - 30 }, // C2
    { x: cx + 48 * f, y: cy - 10 }, // C3
    { x: cx + 95 * f, y: cy - 42 }, // C4 (right-up)
    { x: cx + 42 * f, y: cy + 12 }, // C5
    { x: cx - 48 * f, y: cy - 8  }, // C6
  ];

  // Draw cyclohexane chair carbon framework
  g.lineStyle(4, 0x00e5ff, 0.9);
  g.beginPath();
  g.moveTo(ring[0].x, ring[0].y);
  for (let i = 1; i < 6; i++) g.lineTo(ring[i].x, ring[i].y);
  g.closePath();
  g.strokePath();

  // Subtle C vertices
  for (const p of ring) {
    g.fillStyle(0x0b1f33, 1); g.fillCircle(p.x, p.y, 7);
    g.lineStyle(1.6, 0x00e5ff, 0.8); g.strokeCircle(p.x, p.y, 7);
  }

  // Substituent 1 on C4 (ring[3]) and Substituent 2 on C1 (ring[0])
  const subs = [
    { type: chair.sub1, axial: chair.sub1Axial, p: ring[3], dirY: -1, dirX: f },
    { type: chair.sub2, axial: chair.sub2Axial, p: ring[0], dirY: 1,  dirX: -f },
  ];

  for (const s of subs) {
    const info = ATOM_TYPES[s.type] || ATOM_TYPES.CH3;
    const tx = s.axial ? s.p.x : s.p.x + s.dirX * 68;
    const ty = s.axial ? s.p.y + s.dirY * 68 : s.p.y + s.dirY * 18;
    g.lineStyle(3.2, s.axial ? 0xff5252 : 0x00e676, 0.95);
    g.beginPath(); g.moveTo(s.p.x, s.p.y); g.lineTo(tx, ty); g.strokePath();
    drawAtomSphere(g, tx, ty, info.radius + 2, info, { highlight: s.axial });
    labelsArr.push(scene.add.text(tx, ty, info.label, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold', color: '#ffffff',
    }).setOrigin(0.5).setDepth(23));
    const tag = s.axial ? `AXIAL (+${(info.aVal || 4.5).toFixed(1)} kJ)` : 'EQUATORIAL (0.0 kJ)';
    labelsArr.push(scene.add.text(tx, ty + (s.dirY < 0 ? -24 : 24), tag, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '10px', fontStyle: 'bold',
      color: s.axial ? '#ff5252' : '#00e676',
    }).setOrigin(0.5).setDepth(23));
  }

  labelsArr.push(scene.add.text(cx, cy + 96,
    `1,3-DIAXIAL STRAIN ΔG = ${st.strainKj.toFixed(1)} kJ/mol  (${st.isLowest ? 'LOWEST-ENERGY CHAIR ✓' : `FLIP SAVES ${(st.strainKj - st.altStrainKj).toFixed(1)} kJ/mol`})`, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', fontStyle: 'bold',
      color: st.isLowest ? '#00e676' : '#ffab00',
    }).setOrigin(0.5).setDepth(23));
}

// ---- Draw Named Real-Chemistry Beamline Gates ----
export function drawBeamlineGates(g, labelsArr, scene, x0, x1, cy, gates, mode = 'TETRA_3D') {
  if (!gates || !gates.length) return;
  const n = gates.length;
  const span = x1 - x0;
  for (let i = 0; i < n; i++) {
    const key = gates[i];
    const meta = GATE_META[key] || GATE_META.mirror;
    const gx = x0 + (span * (i + 1)) / (n + 1);
    let label = meta.short;
    if (mode === 'ALKENE_EZ' && key === 'filter_r') label = 'HPLC (E)';
    if (mode === 'ALKENE_EZ' && key === 'filter_l') label = 'HPLC (Z)';
    if (mode === 'ALKENE_EZ' && key === 'mirror') label = 'hν ISOM';
    if (mode === 'SQUARE_PLANAR' && key === 'filter_r') label = 'HPLC CIS';
    if (mode === 'SQUARE_PLANAR' && key === 'filter_l') label = 'HPLC TRN';
    if (mode === 'SQUARE_PLANAR' && key === 'mirror') label = 'ISOMER';

    // Vertical reaction gate pillar
    g.lineStyle(2.4, meta.color, 0.85);
    g.beginPath(); g.moveTo(gx, cy - 115); g.lineTo(gx, cy + 115); g.strokePath();
    g.fillStyle(0x061020, 0.94);
    g.fillRoundedRect(gx - 38, cy - 28, 76, 56, 7);
    g.lineStyle(2, meta.color, 0.95);
    g.strokeRoundedRect(gx - 38, cy - 28, 76, 56, 7);

    labelsArr.push(scene.add.text(gx, cy - 8, label, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '10px', fontStyle: 'bold', color: meta.hex,
    }).setOrigin(0.5).setDepth(18));
    labelsArr.push(scene.add.text(gx, cy + 11, meta.sub, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '8px', color: '#9ab9cc',
    }).setOrigin(0.5).setDepth(18));
    labelsArr.push(scene.add.text(gx, cy - 126, `G${i + 1}`, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '9px', color: meta.hex,
    }).setOrigin(0.5).setDepth(18));
  }
}
