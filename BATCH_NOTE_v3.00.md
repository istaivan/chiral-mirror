# BATCH NOTE — Chiral Mirror: Noether's Logic `v3.00` (2026-11-26)

- **Version Arithmetic:** `1.64 + 0.01 × 136 = 3.00` (Full DPS Phaser Games UE 5.8 + WASM + Real-Chemistry 5-Mode + 73-Level + 256-Compound + 39-Track + Rider Spec Splash/Music/Save/Initials/Exit + 4-Zip/Win64 EXE + 5-Min Playthrough & Promo Modernization).
- **Keep-Forever Baseline:** `Chiral_Mirror_v1.64 plus music index-root/`, `Chiral_Mirror_v1.64 plus music index-root.zip`, and `promo/v1.64/` preserved untouched.

## What Changed in `v3.00`
1. **Real Undergraduate Organic Chemistry 101 Engine (Single-Source C99/WASM + UE 5.8 C++ L3 + JS Twin):**
   - `tools/wasm/chiral_kernel.c` (byte-identical to `ue5/Source/ChiralMirror/Private/chiral_kernel.c`) exports 16 deterministic functions (`cm_cip_rank`, `cm_tetra_config_3d`, `cm_alkene_ez`, `cm_square_planar`, `cm_dual_center_class`, `cm_protonation_charge`, `cm_redox_state`, `cm_chair_strain_x10`, `cm_eval_gate`, `cm_eval_chain_ok`, `cm_endless_score`, `cm_par_stars`, `cm_optical_angle_x10`, `cm_total_levels`, `cm_act_for_level`, `cm_kernel_version`), verified at `1e-9` parity (`167` assertions).
   - **Exact 29-atom IUPAC 2013 CIP ranks** (`Pt(78)` down to `H(1)`, isotope `D > H`, sphere-2 first-point-of-difference including `−CH₂SH > −COOH` so L-Cysteine evaluates authentically to `(R)`!).
   - **True 3D `SO(3)` Tetrahedral Wedge/Dash Rotation** (`det(R) = +1`, proving rotation NEVER changes `(R) ↔ (S)`).
   - **5 Authentic Interactive Chemistry Modes** while preserving snappy 1-screen fun (`←/→`/drag, `Q`, `Z`, `TAB`, `I`, `SPACE`, `H`, `C`):
     - `TETRA_3D` (3D wedges/dashes + optional `[I]` CIP `1→2→3→4` ring)
     - `SQUARE_PLANAR` (`Pt²⁺` Cisplatin 90° `CIS` vs 180° `TRANS` + Chernyaev Trans Effect)
     - `ALKENE_EZ` (Rigid `C=C` π-bond `(E)` vs `(Z)` — E2 Elimination, Retinal & Tamoxifen)
     - `CONFORMER_CHAIR` (Derek Barton 3D cyclohexane chair ring-flip with real A-value 1,3-diaxial strain `ΔG` kJ/mol)
     - `DUAL_CENTER` (Two linked stereocenters `C2—C3`, `[TAB]` switching, automatic amber internal mirror plane `σ` detecting optically inactive **`MESO`** `[α]_D = 0.0°` blocked by the **`Polarimeter [α]_D ≠ 0`** gate!)
   - Real **Henderson–Hasselbalch pH Buffers** (`pH 2 [+1]` / `pH 7 Zwitterion [0]` / `pH 11 [−1]`), **Metal Redox** (`Fe³⁺↔Fe²⁺`, `Cu²⁺↔Cu⁺`), **`NGP Retention`**, and **Chiral HPLC `(S)/(R)`** columns.
   - Removed `v1.64`'s trivializing auto-spoiler cheat-box (`BUILD THIS FIRST` / `MATCHES LOCK`), fixed `v1.64`'s `endlessScore++` bug, fixed contradictory hints/duplicate keys (L12, L35, L40), wired `urgency` stability clock on L3, wired pre-solve `[C]` Scientist Dossier, and wired all 5 `.webp` sprites.
2. **Content & Audio Expansion:**
   - Expanded campaign from `47 → 73` (`72` audited experiments across **7 Acts** + **Level 73 Endless Mode**).
   - Audited, deduplicated, and safety-screened Endless archive to **256 harmless everyday Organic Chemistry 101 textbook stereoisomers** (zero controlled substances, zero duplicates).
   - Expanded soundtrack from `13 → 32` verified Douglas P. Stoothoff pure-instrumental tracks (fixing `bgm04` duplicate Roman numeral to `CCCXCI` / `#0961`, removing duplicate `hiscorebgm.mp3`, encoding 32 Vorbis `.ogg` + 32 `.opus` via `polyitch -opus`) + all `7` Baroque counterpoint MIDIs (**39 tracks total**), with Rider-spec persistent `#musicDisplay` bar (`#NNNN` serial, `[ROMAN]`, readable serif Greek `α/β/γ` remasters, MUS/SFX sliders, Steam-safe outbound links).
   - Ran `polyasset` (`invent`, `ornament`, `graft`, `bridge`, `inventory --write`, `budget --write`) adding house-format lab ornaments & UE5 ImportStaging twins.
3. **Full Modernized Flow & Packaging:**
   - Rider-spec **12-page clickable-dot Briefing Deck** (`SplashScene.js`), **Dual-Layer Save Register** (`5` web / `8` desktop `[J]`), **Pause Menu (`[P]`)**, **2-step `[ESC]` End Run → Arcade 3-Letter Initials Entry → High Scores Hall → Clean Title Return**, and **2-step `[Q]` Exit App / Standby**.
   - **UE 5.8 C++ L3 DLL**, **4 Release ZIPs** (`-itch.zip`, `_FULL.zip`, `_ARCHIVE_FULL.zip`, `-win-unpacked.zip`) + **Electron Win64 Portable EXE** (`chiral-mirror-v3_00-win64.exe`), plus **5-minute playthrough video & 39-image store-art suite** in `promo/v3.00/`.
