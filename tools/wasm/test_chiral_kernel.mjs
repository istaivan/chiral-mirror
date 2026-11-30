#!/usr/bin/env node
// tools/wasm/test_chiral_kernel.mjs — 1e-9 parity + real-chemistry law verification (C99 WASM === JS Twin)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JS_KERNEL, ATOM_IDS } from '../../live/chiral-kernel.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const wasmPath = path.resolve(__dirname, '../../live/chiral_kernel.wasm');

const wasmBytes = fs.readFileSync(wasmPath);
const { instance } = await WebAssembly.instantiate(wasmBytes, {});
const W = instance.exports;

let checks = 0;
function eq(name, a, b) {
  checks++;
  if (Math.abs(a - b) > 1e-9) {
    throw new Error(`PARITY/ASSERT FAIL [${name}]: wasm=${a} js=${b}`);
  }
}

// 1. All 16 exports exist
for (const fn of Object.keys(JS_KERNEL)) {
  if (typeof W[fn] !== 'function') throw new Error(`Missing WASM export: ${fn}`);
}
eq('export_count', Object.keys(JS_KERNEL).length, 16);

// 2. IUPAC CIP rank monotonicity & exact textbook ordering
for (let id = 0; id <= 29; id++) {
  eq(`cip_${id}`, W.cm_cip_rank(id), JS_KERNEL.cm_cip_rank(id));
}
// Br > Cl > SH > F > OH > NH2 > CH2SH > COOH > CHO > CH2OH > CN > Ph > C > Et > CH3 > D > H
const ordered = [
  ATOM_IDS.H, ATOM_IDS.D, ATOM_IDS.CH3, ATOM_IDS.Et, ATOM_IDS.C, ATOM_IDS.CCH,
  ATOM_IDS.Ph, ATOM_IDS.CN, ATOM_IDS.CH2OH, ATOM_IDS.CHO, ATOM_IDS.COOH,
  ATOM_IDS.CF3, ATOM_IDS.CH2SH, ATOM_IDS.NH2, ATOM_IDS.NO2, ATOM_IDS.OH,
  ATOM_IDS.OCH3, ATOM_IDS.F, ATOM_IDS.Mg2, ATOM_IDS.SH, ATOM_IDS.Cl,
  ATOM_IDS.Fe3, ATOM_IDS.Co3, ATOM_IDS.Cu2, ATOM_IDS.Zn2, ATOM_IDS.Br,
  ATOM_IDS.Ru2, ATOM_IDS.I, ATOM_IDS.Pt2,
];
for (let i = 1; i < ordered.length; i++) {
  const lo = W.cm_cip_rank(ordered[i - 1]);
  const hi = W.cm_cip_rank(ordered[i]);
  if (!(hi > lo)) throw new Error(`CIP ordering violated at index ${i}: ${lo} vs ${hi}`);
  checks++;
}

// 3. 3D Tetrahedral (R)/(S) + SO(3) rotation invariance (det(R) = +1) + reflection inversion!
const basePts = [
  [0, -1, 0],           // P1 top (screen y=-1)
  [0.8660254, 0.5, 0],  // P2 bottom-right (screen y=+0.5)
  [-0.8660254, 0.5, 0], // P3 bottom-left (screen y=+0.5)
  [0, 0, -1],           // P4 dash away from viewer (z=-1)
];
// L-Alanine R/S check: NH2(1) > COOH(2) > CH3(3) > H(4)
// With H away (-z) and NH2(top) -> COOH(bottom-right) -> CH3(bottom-left) clockwise => (R) = +1
const cfgR = W.cm_tetra_config_3d(
  ATOM_IDS.NH2,  ...basePts[0],
  ATOM_IDS.COOH, ...basePts[1],
  ATOM_IDS.CH3,  ...basePts[2],
  ATOM_IDS.H,    ...basePts[3]
);
eq('tetra_R_expected', cfgR, 1);
eq('tetra_R_parity', cfgR, JS_KERNEL.cm_tetra_config_3d(
  ATOM_IDS.NH2,  ...basePts[0],
  ATOM_IDS.COOH, ...basePts[1],
  ATOM_IDS.CH3,  ...basePts[2],
  ATOM_IDS.H,    ...basePts[3]
));

// L-Cysteine check: NH2(1) > CH2SH(2) > COOH(3) > H(4)!
// Put NH2 top, COOH bottom-right, CH2SH bottom-left (same spatial layout as L-Alanine S -> wait:
// In L-Alanine (S): NH2 top, CH3 bottom-right, COOH bottom-left -> 1(top)->2(BL)->3(BR) = CCW = (S)!
// Now replace CH3 with CH2SH at the EXACT same Fischer position (bottom-right):
// Priority is now 1:NH2(top) -> 2:CH2SH(BR) -> 3:COOH(BL) = CW = (R)!!
const lAla = W.cm_tetra_config_3d(
  ATOM_IDS.NH2,  ...basePts[0],
  ATOM_IDS.CH3,  ...basePts[1],
  ATOM_IDS.COOH, ...basePts[2],
  ATOM_IDS.H,    ...basePts[3]
);
const lCys = W.cm_tetra_config_3d(
  ATOM_IDS.NH2,   ...basePts[0],
  ATOM_IDS.CH2SH, ...basePts[1],
  ATOM_IDS.COOH,  ...basePts[2],
  ATOM_IDS.H,     ...basePts[3]
);
eq('L_Alanine_is_S', lAla, -1);
eq('L_Cysteine_is_R', lCys, 1);

// Verify SO(3) 3D rotation invariance across 36 Euler orientations!
function rot3(p, ax, ay, az) {
  let [x, y, z] = p;
  const cx = Math.cos(ax), sx = Math.sin(ax);
  [y, z] = [y * cx - z * sx, y * sx + z * cx];
  const cy = Math.cos(ay), sy = Math.sin(ay);
  [x, z] = [x * cy + z * sy, -x * sy + z * cy];
  const cz = Math.cos(az), sz = Math.sin(az);
  [x, y] = [x * cz - y * sz, x * sz + y * cz];
  return [x, y, z];
}
for (let k = 0; k < 36; k++) {
  const ax = k * 0.37, ay = k * 0.53, az = k * 0.71;
  const rp = basePts.map((p) => rot3(p, ax, ay, az));
  const wv = W.cm_tetra_config_3d(
    ATOM_IDS.NH2,  ...rp[0],
    ATOM_IDS.COOH, ...rp[1],
    ATOM_IDS.CH3,  ...rp[2],
    ATOM_IDS.H,    ...rp[3]
  );
  const jv = JS_KERNEL.cm_tetra_config_3d(
    ATOM_IDS.NH2,  ...rp[0],
    ATOM_IDS.COOH, ...rp[1],
    ATOM_IDS.CH3,  ...rp[2],
    ATOM_IDS.H,    ...rp[3]
  );
  eq(`rot3_invariance_${k}`, wv, 1);
  eq(`rot3_parity_${k}`, wv, jv);
}

// Reflection flips +1 -> -1
const mirrored = basePts.map(([x, y, z]) => [-x, y, z]);
eq('reflection_flips_R_to_S', W.cm_tetra_config_3d(
  ATOM_IDS.NH2,  ...mirrored[0],
  ATOM_IDS.COOH, ...mirrored[1],
  ATOM_IDS.CH3,  ...mirrored[2],
  ATOM_IDS.H,    ...mirrored[3]
), -1);

// Achiral (two identical groups) => 0
eq('achiral_duplicate_H', W.cm_tetra_config_3d(
  ATOM_IDS.H, ...basePts[0], ATOM_IDS.H, ...basePts[1],
  ATOM_IDS.Cl, ...basePts[2], ATOM_IDS.Br, ...basePts[3]
), 0);

// 4. Alkene (E)/(Z)
eq('alkene_Z', W.cm_alkene_ez(ATOM_IDS.Br, ATOM_IDS.H, ATOM_IDS.Cl, ATOM_IDS.CH3), -1);
eq('alkene_E', W.cm_alkene_ez(ATOM_IDS.Br, ATOM_IDS.H, ATOM_IDS.CH3, ATOM_IDS.Cl), 1);
eq('alkene_none', W.cm_alkene_ez(ATOM_IDS.H, ATOM_IDS.H, ATOM_IDS.Cl, ATOM_IDS.CH3), 0);
eq('alkene_parity', W.cm_alkene_ez(ATOM_IDS.COOH, ATOM_IDS.H, ATOM_IDS.Ph, ATOM_IDS.CH3),
  JS_KERNEL.cm_alkene_ez(ATOM_IDS.COOH, ATOM_IDS.H, ATOM_IDS.Ph, ATOM_IDS.CH3));

// 5. Square-planar Cisplatin vs Transplatin
eq('cisplatin_cis', W.cm_square_planar(ATOM_IDS.Cl, ATOM_IDS.Cl, ATOM_IDS.NH2, ATOM_IDS.NH2), 1);
eq('transplatin_trans', W.cm_square_planar(ATOM_IDS.Cl, ATOM_IDS.NH2, ATOM_IDS.Cl, ATOM_IDS.NH2), -1);
eq('sq_parity', W.cm_square_planar(ATOM_IDS.NH2, ATOM_IDS.Cl, ATOM_IDS.NH2, ATOM_IDS.Cl),
  JS_KERNEL.cm_square_planar(ATOM_IDS.NH2, ATOM_IDS.Cl, ATOM_IDS.NH2, ATOM_IDS.Cl));

// 6. Dual-center Meso Tartaric Acid
eq('meso_tartaric', W.cm_dual_center_class(1, -1, 1), 0);
eq('active_RR_tartaric', W.cm_dual_center_class(1, 1, 1), 1);
eq('active_SS_tartaric', W.cm_dual_center_class(-1, -1, 1), 2);
eq('diastereomer_RS_threonine', W.cm_dual_center_class(1, -1, 0), 3);

// 7. Protonation (pH 2 / 7 / 11) & Chair A-values
eq('aa_pH2', W.cm_protonation_charge(0, 0), 1);
eq('aa_pH7_zwitterion', W.cm_protonation_charge(1, 0), 0);
eq('aa_pH11', W.cm_protonation_charge(2, 0), -1);
eq('chair_Ph_axial_vs_eq', W.cm_chair_strain_x10(ATOM_IDS.Ph, 1, ATOM_IDS.OH, 0), 120);
eq('chair_eq_eq', W.cm_chair_strain_x10(ATOM_IDS.Ph, 0, ATOM_IDS.OH, 0), 0);
eq('chair_parity', W.cm_chair_strain_x10(ATOM_IDS.CH3, 1, ATOM_IDS.OH, 1),
  JS_KERNEL.cm_chair_strain_x10(ATOM_IDS.CH3, 1, ATOM_IDS.OH, 1));

// 8. Gates, Polarimeter & Chain
eq('polarimeter_blocks_meso', W.cm_eval_chain_ok(1, 6,0,0,0,0,0, 1, 0, 1, 1, 0, 0), -1);
eq('polarimeter_passes_active', W.cm_eval_chain_ok(1, 6,0,0,0,0,0, 1, 0, 0, 1, 0, 0), 1);
eq('ngp_retains', W.cm_eval_chain_ok(1, 5,0,0,0,0,0, -1, 0, 0, -1, 0, 0), 1);
eq('chain_5gate_ruthenium', W.cm_eval_chain_ok(5, 1,2,3,1,2,0, 1, -1, 0, 1, 1, -1), 1);
eq('chain_parity', W.cm_eval_chain_ok(5, 1,2,3,1,2,0, 1, -1, 0, 1, 1, -1),
  JS_KERNEL.cm_eval_chain_ok(5, 1,2,3,1,2,0, 1, -1, 0, 1, 1, -1));

// 9. Scoring, Stars, Optical rotation, Level/Act counts
eq('endless_score_s5', W.cm_endless_score(5, 2, 0, 2), JS_KERNEL.cm_endless_score(5, 2, 0, 2));
eq('par_stars_3', W.cm_par_stars(2, 3, 0, 0), 3);
eq('optical_meso_0', W.cm_optical_angle_x10(1, 1, 127), 0);
eq('optical_R', W.cm_optical_angle_x10(1, 0, 127), 127);
eq('total_levels', W.cm_total_levels(), 73);
eq('act_72', W.cm_act_for_level(72), 7);
eq('act_73', W.cm_act_for_level(73), 8);
eq('kernel_version', W.cm_kernel_version(), 300);

console.log(`CHIRAL KERNEL PARITY PASS: ${checks} assertions · 16 exports · C99 WASM === JS Twin (v3.00)`);
