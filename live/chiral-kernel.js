// live/chiral-kernel.js — Exact 1e-9 parity JavaScript twin of tools/wasm/chiral_kernel.c (v3.00)
// Every export mirrors chiral_kernel.c identically for deterministic offline fallback & parity tests.

export const ATOM_IDS = {
  H: 0, D: 1, CH3: 2, Et: 3, C: 4, CCH: 5, Ph: 6, CN: 7, CH2OH: 8, CHO: 9,
  COOH: 10, CF3: 11, CH2SH: 12, NH2: 13, NO2: 14, OH: 15, OCH3: 16, F: 17,
  Mg2: 18, SH: 19, Cl: 20, Fe3: 21, Co3: 22, Cu2: 23, Zn2: 24, Br: 25,
  Ru2: 26, I: 27, Pt2: 28,
};

export const GATE_IDS = {
  mirror: 1, sn2: 1,
  charge: 2, redox: 2,
  filter_l: 3, hplc_s: 3,
  filter_r: 4, hplc_r: 4,
  ngp: 5, retain: 5,
  polarimeter: 6,
  ph_acid: 7,
  ph_base: 8,
};

export function cm_cip_rank(atom_id) {
  switch (atom_id | 0) {
    case 0:  return 10;
    case 1:  return 15;
    case 2:  return 60;
    case 3:  return 62;
    case 4:  return 64;
    case 5:  return 67;
    case 6:  return 68;
    case 7:  return 72;
    case 8:  return 74;
    case 9:  return 76;
    case 10: return 78;
    case 11: return 79;
    case 12: return 80;
    case 13: return 85;
    case 14: return 88;
    case 15: return 92;
    case 16: return 95;
    case 17: return 105;
    case 18: return 120;
    case 19: return 160;
    case 20: return 170;
    case 21: return 260;
    case 22: return 270;
    case 23: return 290;
    case 24: return 300;
    case 25: return 350;
    case 26: return 440;
    case 27: return 530;
    case 28: return 780;
    default: return 0;
  }
}

export function cm_tetra_config_3d(
  id0, x0, y0, z0,
  id1, x1, y1, z1,
  id2, x2, y2, z2,
  id3, x3, y3, z3
) {
  const r  = [cm_cip_rank(id0), cm_cip_rank(id1), cm_cip_rank(id2), cm_cip_rank(id3)];
  const px = [x0, x1, x2, x3];
  const py = [-y0, -y1, -y2, -y3];
  const pz = [z0, z1, z2, z3];

  for (let i = 1; i < 4; i++) {
    const tr = r[i], tx = px[i], ty = py[i], tz = pz[i];
    let j = i - 1;
    while (j >= 0 && r[j] < tr) {
      r[j + 1] = r[j];
      px[j + 1] = px[j];
      py[j + 1] = py[j];
      pz[j + 1] = pz[j];
      j--;
    }
    r[j + 1] = tr;
    px[j + 1] = tx;
    py[j + 1] = ty;
    pz[j + 1] = tz;
  }

  if (r[0] === r[1] || r[1] === r[2] || r[2] === r[3]) return 0;

  const v1x = px[0] - px[3], v1y = py[0] - py[3], v1z = pz[0] - pz[3];
  const v2x = px[1] - px[3], v2y = py[1] - py[3], v2z = pz[1] - pz[3];
  const v3x = px[2] - px[3], v3y = py[2] - py[3], v3z = pz[2] - pz[3];

  const cx = v2y * v3z - v2z * v3y;
  const cy = v2z * v3x - v2x * v3z;
  const cz = v2x * v3y - v2y * v3x;
  const det = v1x * cx + v1y * cy + v1z * cz;

  if (det < -1e-6) return 1;
  if (det >  1e-6) return -1;
  return 0;
}

export function cm_alkene_ez(left_top, left_bot, right_top, right_bot) {
  const lt = cm_cip_rank(left_top);
  const lb = cm_cip_rank(left_bot);
  const rt = cm_cip_rank(right_top);
  const rb = cm_cip_rank(right_bot);
  if (lt === lb || rt === rb) return 0;
  return ((lt > lb) === (rt > rb)) ? -1 : 1;
}

export function cm_square_planar(ne, se, sw, nw) {
  ne |= 0; se |= 0; sw |= 0; nw |= 0;
  if (ne === se && se === sw && sw === nw) return 0;
  if (ne === sw && nw === se && ne !== nw) return -1;
  if ((ne === nw && se === sw) || (ne === se && nw === sw)) return 1;
  const arr = [ne, se, sw, nw];
  for (let i = 0; i < 4; i++) {
    for (let j = i + 1; j < 4; j++) {
      if (arr[i] === arr[j]) return (j - i === 2) ? -1 : 1;
    }
  }
  return 0;
}

export function cm_dual_center_class(c1_cfg, c2_cfg, symmetric_ends) {
  c1_cfg |= 0; c2_cfg |= 0; symmetric_ends |= 0;
  if (c1_cfg === 0 || c2_cfg === 0) return 0;
  if (symmetric_ends && (c1_cfg === -c2_cfg)) return 0;
  if (c1_cfg > 0 && c2_cfg > 0) return 1;
  if (c1_cfg < 0 && c2_cfg < 0) return 2;
  if (c1_cfg > 0 && c2_cfg < 0) return 3;
  return 4;
}

export function cm_protonation_charge(ph_bucket, pka_mode) {
  ph_bucket |= 0; pka_mode |= 0;
  if (ph_bucket < 0) ph_bucket = 0;
  if (ph_bucket > 2) ph_bucket = 2;
  if (pka_mode === 0) return ph_bucket === 0 ? 1 : (ph_bucket === 1 ? 0 : -1);
  if (pka_mode === 1) return ph_bucket === 0 ? 0 : -1;
  if (pka_mode === 2) return ph_bucket === 2 ? 0 : 1;
  return ph_bucket === 0 ? -1 : (ph_bucket === 2 ? 1 : 0);
}

export function cm_redox_state(current_state, step_dir) {
  current_state |= 0; step_dir |= 0;
  if (step_dir === 0) return -current_state;
  return step_dir > 0 ? 1 : -1;
}

function aValueX10(atom_id) {
  switch (atom_id | 0) {
    case 0: case 1: return 0;
    case 17: return 6;
    case 7:  return 8;
    case 20: case 25: return 20;
    case 27: return 19;
    case 15: return 39;
    case 16: return 31;
    case 19: return 38;
    case 14: return 46;
    case 10: return 57;
    case 13: return 59;
    case 2:  return 73;
    case 3:  case 8: return 75;
    case 4:  return 92;
    case 11: return 100;
    case 6:  return 120;
    default: return 45;
  }
}

export function cm_chair_strain_x10(sub1_id, sub1_axial, sub2_id, sub2_axial) {
  let s = 0;
  if (sub1_axial | 0) s += aValueX10(sub1_id);
  if (sub2_axial | 0) s += aValueX10(sub2_id);
  return s;
}

function packGateOut(pass, ch, q) {
  const ec = ch > 0 ? 1 : (ch < 0 ? 2 : 0);
  const eq = q  > 0 ? 1 : (q  < 0 ? 2 : 0);
  return (pass ? 1 : 0) | (ec << 4) | (eq << 8);
}

export function cm_eval_gate(gate_type, chiral_state, charge_state, is_meso) {
  let ch = chiral_state | 0;
  let q  = charge_state | 0;
  const meso = (is_meso | 0) !== 0;
  switch (gate_type | 0) {
    case 1: ch = -ch; return packGateOut(1, ch, q);
    case 2: q = q === 0 ? 0 : -q; return packGateOut(1, ch, q);
    case 3: return packGateOut((ch < 0 && !meso) ? 1 : 0, ch, q);
    case 4: return packGateOut((ch > 0 && !meso) ? 1 : 0, ch, q);
    case 5: return packGateOut(1, ch, q);
    case 6: return packGateOut((!meso && ch !== 0) ? 1 : 0, ch, q);
    case 7: if (q < 1) q += 1; return packGateOut(1, ch, q);
    case 8: if (q > -1) q -= 1; return packGateOut(1, ch, q);
    default: return packGateOut(1, ch, q);
  }
}

export function cm_eval_chain_ok(
  n_gates, g0, g1, g2, g3, g4, g5,
  in_chiral, in_charge, is_meso,
  want_chiral, check_charge, want_charge
) {
  const gates = [g0 | 0, g1 | 0, g2 | 0, g3 | 0, g4 | 0, g5 | 0];
  let n = n_gates | 0;
  if (n < 0) n = 0;
  if (n > 6) n = 6;
  let ch = in_chiral | 0;
  let q  = in_charge | 0;
  const meso = (is_meso | 0) !== 0 ? 1 : 0;
  for (let i = 0; i < n; i++) {
    const res = cm_eval_gate(gates[i], ch, q, meso);
    if ((res & 1) === 0) return -(i + 1);
    const ec = (res >> 4) & 3;
    const eq = (res >> 8) & 3;
    ch = ec === 1 ? 1 : (ec === 2 ? -1 : 0);
    q  = eq === 1 ? 1 : (eq === 2 ? -1 : 0);
  }
  if (meso && (want_chiral | 0) !== 0) return 0;
  if (ch !== (want_chiral | 0)) return 0;
  if ((check_charge | 0) && q !== (want_charge | 0)) return 0;
  return 1;
}

export function cm_endless_score(streak, moves, used_hint, n_gates) {
  const s = streak | 0, m = moves | 0, h = used_hint | 0, g = n_gates | 0;
  const mult = s < 1 ? 1 : (s > 25 ? 25 : s);
  let score = 100 * mult;
  if (m <= 3) score += 50;
  else if (m <= 6) score += 25;
  if (!h) score += 40;
  if (g > 0) score += 30 * g;
  return score;
}

export function cm_par_stars(moves, par_moves, used_hint, wrongs) {
  const m = moves | 0, p = Math.max(1, par_moves | 0), h = used_hint | 0, w = wrongs | 0;
  if (!h && w === 0 && m <= p) return 3;
  if (w <= 1 && m <= p + 3) return 2;
  return 1;
}

export function cm_optical_angle_x10(chiral_state, is_meso, base_mag_x10) {
  if ((is_meso | 0) || (chiral_state | 0) === 0) return 0;
  return (chiral_state | 0) > 0 ? (base_mag_x10 | 0) : -(base_mag_x10 | 0);
}

export function cm_total_levels() { return 73; }

export function cm_act_for_level(level_id) {
  const id = level_id | 0;
  if (id <= 10) return 1;
  if (id <= 20) return 2;
  if (id <= 30) return 3;
  if (id <= 40) return 4;
  if (id <= 50) return 5;
  if (id <= 62) return 6;
  if (id <= 72) return 7;
  return 8;
}

export function cm_kernel_version() { return 300; }

export const JS_KERNEL = {
  cm_cip_rank, cm_tetra_config_3d, cm_alkene_ez, cm_square_planar,
  cm_dual_center_class, cm_protonation_charge, cm_redox_state,
  cm_chair_strain_x10, cm_eval_gate, cm_eval_chain_ok, cm_endless_score,
  cm_par_stars, cm_optical_angle_x10, cm_total_levels, cm_act_for_level,
  cm_kernel_version,
};
