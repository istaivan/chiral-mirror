#pragma once
#include <stdint.h>

extern "C" {
    int cm_cip_rank(int atom_id);
    int cm_tetra_config_3d(
        int id0, double x0, double y0, double z0,
        int id1, double x1, double y1, double z1,
        int id2, double x2, double y2, double z2,
        int id3, double x3, double y3, double z3);
    int cm_alkene_ez(int left_top, int left_bot, int right_top, int right_bot);
    int cm_square_planar(int ne, int se, int sw, int nw);
    int cm_dual_center_class(int c1_cfg, int c2_cfg, int symmetric_ends);
    int cm_protonation_charge(int ph_bucket, int pka_mode);
    int cm_redox_state(int current_state, int step_dir);
    int cm_chair_strain_x10(int sub1_id, int sub1_axial, int sub2_id, int sub2_axial);
    int cm_eval_gate(int gate_type, int chiral_state, int charge_state, int is_meso);
    int cm_eval_chain_ok(
        int n_gates,
        int g0, int g1, int g2, int g3, int g4, int g5,
        int in_chiral, int in_charge, int is_meso,
        int want_chiral, int check_charge, int want_charge);
    int cm_endless_score(int streak, int moves, int used_hint, int n_gates);
    int cm_par_stars(int moves, int par_moves, int used_hint, int wrongs);
    int cm_optical_angle_x10(int chiral_state, int is_meso, int base_mag_x10);
    int cm_total_levels(void);
    int cm_act_for_level(int level_id);
    int cm_kernel_version(void);
}
