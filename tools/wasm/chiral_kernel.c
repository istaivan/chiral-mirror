/*
 * chiral_kernel.c — Single-source C99 real-chemistry kernel for Chiral Mirror: Noether's Logic (v3.00)
 *
 * Shared byte-identically between:
 *   1) tools/wasm/chiral_kernel.c  -> compiled via clang --target=wasm32 -O3 -nostdlib -> live/chiral_kernel.wasm
 *   2) ue5/Source/ChiralMirror/Private/chiral_kernel.c -> compiled into UnrealEditor-ChiralMirror.dll (UE 5.8 L3)
 *   3) live/chiral-kernel.js       -> 1e-9 parity JavaScript twin verified by tools/wasm/test_chiral_kernel.mjs
 *
 * Strictly undergraduate stereochemistry 101 (IUPAC CIP 2013 Blue Book, 3D signed-volume determinant,
 * E/Z alkenes, square-planar coordination, diastereomer/meso polarimetry, cyclohexane chair A-values,
 * Henderson-Hasselbalch protonation & transition-metal redox).
 */

#include <stdint.h>

/* ---- Atom IDs (0..28) ----
 *  0:H    1:D     2:CH3   3:Et    4:C     5:CCH   6:Ph    7:CN    8:CH2OH  9:CHO
 * 10:COOH 11:CF3  12:CH2SH 13:NH2 14:NO2 15:OH  16:OCH3  17:F   18:Mg2   19:SH
 * 20:Cl   21:Fe3  22:Co3  23:Cu2  24:Zn2 25:Br   26:Ru2  27:I    28:Pt2
 */

/* 1. Exact IUPAC CIP priority rank (strictly monotonic with atomic number Z + sphere-2 tie-breaking) */
int cm_cip_rank(int atom_id) {
    switch (atom_id) {
        case 0:  return 10;   /* H      (Z=1, A=1) */
        case 1:  return 15;   /* D      (Z=1, A=2) */
        case 2:  return 60;   /* CH3    (C: H,H,H) */
        case 3:  return 62;   /* Et     (C: C,H,H) */
        case 4:  return 64;   /* C/R    (C: C,C,H) */
        case 5:  return 67;   /* -C#CH  (C: C,C,C alkynyl) */
        case 6:  return 68;   /* Ph     (C: C,C,C phenyl, wins sphere-3) */
        case 7:  return 72;   /* -CN    (C: N,N,N) */
        case 8:  return 74;   /* -CH2OH (C: O,H,H) */
        case 9:  return 76;   /* -CHO   (C: O,O,H) */
        case 10: return 78;   /* -COOH  (C: O,O,O) */
        case 11: return 79;   /* -CF3   (C: F,F,F) */
        case 12: return 80;   /* -CH2SH (C: S,H,H — why L-Cysteine is (R)!) */
        case 13: return 85;   /* -NH2   (Z=7: H,H) */
        case 14: return 88;   /* -NO2   (Z=7: O,O,O) */
        case 15: return 92;   /* -OH    (Z=8: H) */
        case 16: return 95;   /* -OCH3  (Z=8: C) */
        case 17: return 105;  /* -F     (Z=9) */
        case 18: return 120;  /* Mg2+   (Z=12) */
        case 19: return 160;  /* -SH    (Z=16) */
        case 20: return 170;  /* -Cl    (Z=17) */
        case 21: return 260;  /* Fe3+   (Z=26) */
        case 22: return 270;  /* Co3+   (Z=27) */
        case 23: return 290;  /* Cu2+   (Z=29) */
        case 24: return 300;  /* Zn2+   (Z=30) */
        case 25: return 350;  /* -Br    (Z=35) */
        case 26: return 440;  /* Ru2+   (Z=44) */
        case 27: return 530;  /* -I     (Z=53) */
        case 28: return 780;  /* Pt2+   (Z=78) */
        default: return 0;
    }
}

/* 2. True 3D Tetrahedral (R)/(S) signed-volume determinant.
 * Screen coords: +x right, +y down, +z toward viewer (wedge).
 * Convert to right-handed (X=x, Y=-y, Z=z).
 * Sort 4 substituents descending by CIP rank: P1 > P2 > P3 > P4.
 * det([P1-P4, P2-P4, P3-P4]) < 0 => +1 ('R'), > 0 => -1 ('S'), |det|<=1e-6 or tie => 0 (achiral).
 * Guaranteed invariant under all SO(3) 3D rotations (det(R) = +1).
 */
int cm_tetra_config_3d(
    int id0, double x0, double y0, double z0,
    int id1, double x1, double y1, double z1,
    int id2, double x2, double y2, double z2,
    int id3, double x3, double y3, double z3
) {
    int r[4];
    double px[4], py[4], pz[4];
    r[0] = cm_cip_rank(id0); px[0] = x0; py[0] = -y0; pz[0] = z0;
    r[1] = cm_cip_rank(id1); px[1] = x1; py[1] = -y1; pz[1] = z1;
    r[2] = cm_cip_rank(id2); px[2] = x2; py[2] = -y2; pz[2] = z2;
    r[3] = cm_cip_rank(id3); px[3] = x3; py[3] = -y3; pz[3] = z3;

    /* Insertion sort descending by CIP rank */
    for (int i = 1; i < 4; i++) {
        int tr = r[i];
        double tx = px[i], ty = py[i], tz = pz[i];
        int j = i - 1;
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

    /* Duplicate CIP ranks => achiral center */
    if (r[0] == r[1] || r[1] == r[2] || r[2] == r[3]) {
        return 0;
    }

    double v1x = px[0] - px[3], v1y = py[0] - py[3], v1z = pz[0] - pz[3];
    double v2x = px[1] - px[3], v2y = py[1] - py[3], v2z = pz[1] - pz[3];
    double v3x = px[2] - px[3], v3y = py[2] - py[3], v3z = pz[2] - pz[3];

    double cx = v2y * v3z - v2z * v3y;
    double cy = v2z * v3x - v2x * v3z;
    double cz = v2x * v3y - v2y * v3x;
    double det = v1x * cx + v1y * cy + v1z * cz;

    if (det < -1e-6) return 1;   /* (R) rectus */
    if (det >  1e-6) return -1;  /* (S) sinister */
    return 0;
}

/* 3. Alkene (E)/(Z) rigid pi-bond isomerism.
 * Returns: +1 = (E) entgegen (opposite), -1 = (Z) zusammen (same side), 0 = no E/Z isomerism.
 */
int cm_alkene_ez(int left_top, int left_bot, int right_top, int right_bot) {
    int lt = cm_cip_rank(left_top);
    int lb = cm_cip_rank(left_bot);
    int rt = cm_cip_rank(right_top);
    int rb = cm_cip_rank(right_bot);
    if (lt == lb || rt == rb) return 0;
    int left_hi_top = (lt > lb) ? 1 : 0;
    int right_hi_top = (rt > rb) ? 1 : 0;
    return (left_hi_top == right_hi_top) ? -1 : 1; /* -1 = (Z), +1 = (E) */
}

/* 4. Square-planar coordination geometry (MA2B2, cyclic corners ne, se, sw, nw).
 * Returns: +1 = CIS (adjacent 90 deg), -1 = TRANS (opposite 180 deg), 0 = invalid/homoleptic.
 */
int cm_square_planar(int ne, int se, int sw, int nw) {
    if (ne == se && se == sw && sw == nw) return 0;
    /* Opposite diagonals matching => TRANS */
    if (ne == sw && nw == se && ne != nw) return -1;
    /* Any adjacent identical pair (with the other pair matching or distinct) => CIS */
    if ((ne == nw && se == sw) || (ne == se && nw == sw)) return 1;
    /* Generalized MA2BC: find highest-rank duplicate pair */
    int arr[4] = { ne, se, sw, nw };
    for (int i = 0; i < 4; i++) {
        for (int j = i + 1; j < 4; j++) {
            if (arr[i] == arr[j]) {
                int diff = j - i;
                return (diff == 2) ? -1 : 1;
            }
        }
    }
    return 0;
}

/* 5. Dual-center diastereomer & meso classifier (C2 and C3, each -1='S' or +1='R').
 * Returns: 0 = MESO (symmetric ends & opposite hands -> internal mirror plane, [alpha]_D = 0),
 *          1 = (R,R), 2 = (S,S), 3 = (R,S), 4 = (S,R).
 */
int cm_dual_center_class(int c1_cfg, int c2_cfg, int symmetric_ends) {
    if (c1_cfg == 0 || c2_cfg == 0) return 0;
    if (symmetric_ends && (c1_cfg == -c2_cfg)) return 0; /* MESO */
    if (c1_cfg > 0 && c2_cfg > 0) return 1;  /* (R,R) */
    if (c1_cfg < 0 && c2_cfg < 0) return 2;  /* (S,S) */
    if (c1_cfg > 0 && c2_cfg < 0) return 3;  /* (R,S) */
    return 4;                                 /* (S,R) */
}

/* 6. Henderson-Hasselbalch protonation state & metal redox state.
 * ph_bucket: 0=pH 2 (Acidic), 1=pH 7 (Neutral), 2=pH 11 (Basic)
 * pka_mode : 0=Amino Acid (+1/0/-1), 1=Carboxylic Acid (0/-1/-1),
 *            2=Amine Base (+1/+1/0), 3=Metal Redox (-1 reduced, 0 neutral, +1 oxidized)
 */
int cm_protonation_charge(int ph_bucket, int pka_mode) {
    if (ph_bucket < 0) ph_bucket = 0;
    if (ph_bucket > 2) ph_bucket = 2;
    if (pka_mode == 0) { /* Amino acid */
        if (ph_bucket == 0) return 1;
        if (ph_bucket == 1) return 0;
        return -1;
    } else if (pka_mode == 1) { /* Carboxylic acid */
        return (ph_bucket == 0) ? 0 : -1;
    } else if (pka_mode == 2) { /* Amine base */
        return (ph_bucket == 2) ? 0 : 1;
    } else { /* Metal redox: 0 -> reduced (-1), 1 -> 0, 2 -> oxidized (+1) */
        if (ph_bucket == 0) return -1;
        if (ph_bucket == 2) return 1;
        return 0;
    }
}

/* 7. Transition-metal redox toggle helper (+1 <-> -1) */
int cm_redox_state(int current_state, int step_dir) {
    if (step_dir == 0) return -current_state;
    if (step_dir > 0) return 1;
    return -1;
}

/* Internal A-value lookup (0.1 kJ/mol per axial substituent on cyclohexane chair) */
static int cm_a_value_x10(int atom_id) {
    switch (atom_id) {
        case 0:  return 0;    /* H */
        case 1:  return 0;    /* D */
        case 17: return 6;    /* F: 0.6 kJ/mol */
        case 7:  return 8;    /* CN: 0.8 kJ/mol */
        case 20: return 20;   /* Cl: 2.0 kJ/mol */
        case 25: return 20;   /* Br: 2.0 kJ/mol */
        case 27: return 19;   /* I: 1.9 kJ/mol */
        case 15: return 39;   /* OH: 3.9 kJ/mol */
        case 16: return 31;   /* OCH3: 3.1 kJ/mol */
        case 19: return 38;   /* SH: 3.8 kJ/mol */
        case 14: return 46;   /* NO2: 4.6 kJ/mol */
        case 10: return 57;   /* COOH: 5.7 kJ/mol */
        case 13: return 59;   /* NH2: 5.9 kJ/mol */
        case 2:  return 73;   /* CH3: 7.3 kJ/mol */
        case 3:  return 75;   /* Et: 7.5 kJ/mol */
        case 8:  return 75;   /* CH2OH: 7.5 kJ/mol */
        case 4:  return 92;   /* iPr/C-branch: 9.2 kJ/mol */
        case 11: return 100;  /* CF3: 10.0 kJ/mol */
        case 6:  return 120;  /* Ph: 12.0 kJ/mol */
        default: return 45;
    }
}

/* 8. Cyclohexane chair conformational steric strain (0.1 kJ/mol) */
int cm_chair_strain_x10(int sub1_id, int sub1_axial, int sub2_id, int sub2_axial) {
    int s = 0;
    if (sub1_axial) s += cm_a_value_x10(sub1_id);
    if (sub2_axial) s += cm_a_value_x10(sub2_id);
    return s;
}

/* 9. Single reaction-beamline gate evaluator.
 * gate_type:
 *   1 = SN2_WALDEN   (inverts chiral: +1<->-1)
 *   2 = REDOX_CHARGE (inverts charge: +1<->-1; 0 stays 0 unless ph shift)
 *   3 = HPLC_S       (chiral column: passes chiral == -1 ONLY)
 *   4 = HPLC_R       (chiral column: passes chiral == +1 ONLY)
 *   5 = NGP_RETAIN   (double inversion -> net retention of chirality)
 *   6 = POLARIMETER  (optical activity [alpha]_D != 0 -> blocks is_meso or chiral == 0)
 *   7 = PH_ACIDIFY   (shifts charge up by +1, clamped to +1)
 *   8 = PH_BASIFY    (shifts charge down by -1, clamped to -1)
 *
 * Returns packed int32:
 *   bit 0: pass (1) / blocked (0)
 *   bits 4..5: out_chiral encoded (0 -> 0, 1 -> +1, 2 -> -1)
 *   bits 8..9: out_charge encoded (0 -> 0, 1 -> +1, 2 -> -1)
 */
static int pack_gate_out(int pass, int ch, int q) {
    int ec = (ch > 0) ? 1 : (ch < 0 ? 2 : 0);
    int eq = (q  > 0) ? 1 : (q  < 0 ? 2 : 0);
    return (pass ? 1 : 0) | (ec << 4) | (eq << 8);
}

int cm_eval_gate(int gate_type, int chiral_state, int charge_state, int is_meso) {
    int ch = chiral_state;
    int q  = charge_state;
    switch (gate_type) {
        case 1: /* SN2_WALDEN */
            ch = -ch;
            return pack_gate_out(1, ch, q);
        case 2: /* REDOX_CHARGE */
            q = (q == 0) ? 0 : -q;
            return pack_gate_out(1, ch, q);
        case 3: /* HPLC_S */
            return pack_gate_out((ch < 0 && !is_meso) ? 1 : 0, ch, q);
        case 4: /* HPLC_R */
            return pack_gate_out((ch > 0 && !is_meso) ? 1 : 0, ch, q);
        case 5: /* NGP_RETAIN */
            return pack_gate_out(1, ch, q);
        case 6: /* POLARIMETER */
            return pack_gate_out((!is_meso && ch != 0) ? 1 : 0, ch, q);
        case 7: /* PH_ACIDIFY */
            if (q < 1) q += 1;
            return pack_gate_out(1, ch, q);
        case 8: /* PH_BASIFY */
            if (q > -1) q -= 1;
            return pack_gate_out(1, ch, q);
        default:
            return pack_gate_out(1, ch, q);
    }
}

/* 10. Evaluate up to 6 sequential gates + receptor lock match.
 * Returns: 1 = LOCK MATCH, 0 = RECEPTOR MISMATCH, -(gate_idx + 1) = BLOCKED AT GATE gate_idx (0-based).
 */
int cm_eval_chain_ok(
    int n_gates,
    int g0, int g1, int g2, int g3, int g4, int g5,
    int in_chiral, int in_charge, int is_meso,
    int want_chiral, int check_charge, int want_charge
) {
    int gates[6] = { g0, g1, g2, g3, g4, g5 };
    if (n_gates < 0) n_gates = 0;
    if (n_gates > 6) n_gates = 6;
    int ch = in_chiral;
    int q  = in_charge;
    for (int i = 0; i < n_gates; i++) {
        int res = cm_eval_gate(gates[i], ch, q, is_meso);
        if ((res & 1) == 0) {
            return -(i + 1);
        }
        int ec = (res >> 4) & 3;
        int eq = (res >> 8) & 3;
        ch = (ec == 1) ? 1 : (ec == 2 ? -1 : 0);
        q  = (eq == 1) ? 1 : (eq == 2 ? -1 : 0);
    }
    if (is_meso && want_chiral != 0) return 0;
    if (ch != want_chiral) return 0;
    if (check_charge && q != want_charge) return 0;
    return 1;
}

/* 11. Endless Mode real streak-multiplied score (fixes v1.64's ++ bug!).
 * Formula: base 100 * clamp(streak, 1..25) + fast_bonus + no_hint_bonus + gate_bonus.
 */
int cm_endless_score(int streak, int moves, int used_hint, int n_gates) {
    int mult = streak < 1 ? 1 : (streak > 25 ? 25 : streak);
    int score = 100 * mult;
    if (moves <= 3) score += 50;
    else if (moves <= 6) score += 25;
    if (!used_hint) score += 40;
    if (n_gates > 0) score += 30 * n_gates;
    return score;
}

/* 12. Experiment mastery star rating (1..3 stars) */
int cm_par_stars(int moves, int par_moves, int used_hint, int wrongs) {
    if (par_moves < 1) par_moves = 1;
    if (!used_hint && wrongs == 0 && moves <= par_moves) return 3;
    if (wrongs <= 1 && moves <= par_moves + 3) return 2;
    return 1;
}

/* 13. Simulated polarimeter optical rotation [alpha]_D (0.1 deg units).
 * Meso or achiral => 0; enantiomers have equal magnitude, opposite sign.
 */
int cm_optical_angle_x10(int chiral_state, int is_meso, int base_mag_x10) {
    if (is_meso || chiral_state == 0) return 0;
    return (chiral_state > 0) ? base_mag_x10 : -base_mag_x10;
}

/* 14. Total levels in v3.00 (72 structured experiments across 7 Acts + Level 73 Endless Mode) */
int cm_total_levels(void) {
    return 73;
}

/* 15. Act number (1..8, where 8 = Endless Mode) for a 1-based level ID */
int cm_act_for_level(int level_id) {
    if (level_id <= 10) return 1;  /* Act I: Foundations of Chirality & CIP (1-10) */
    if (level_id <= 20) return 2;  /* Act II: Protonation, pH & Chiral Filters (11-20) */
    if (level_id <= 30) return 3;  /* Act III: Multi-Gate Pipelines & Conservation (21-30) */
    if (level_id <= 40) return 4;  /* Act IV: Coordination Chemistry & Redox (31-40) */
    if (level_id <= 50) return 5;  /* Act V: Mechanisms — SN2, NGP, E2 Alkenes & Chairs (41-50) */
    if (level_id <= 62) return 6;  /* Act VI: Diastereomers, Meso Compounds & Polarimetry (51-62) */
    if (level_id <= 72) return 7;  /* Act VII: Asymmetric Catalysis & Noether's Grand Theorem (63-72) */
    return 8;                      /* Level 73: Endless Racemic Resolution */
}

/* 16. Kernel version integer (300 = v3.00) */
int cm_kernel_version(void) {
    return 300;
}
