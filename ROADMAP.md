# ROADMAP — Chiral Mirror: Noether's Logic (`v3.02`)

## HANDOFF CARD
- **Game:** *Chiral Mirror: Noether's Logic* (Douglas P. Stoothoff)
- **Active Version:** `v3.02` (arithmetic from `v3.01`: `3.01 + 0.01 × 1 = 3.02` — added 5-full-rotation L/R enantiomer molecule cycling on Title Screen (`MenuScene.js`) with extended 3D representations across all 5 stereochemistry modes (`TETRA_3D`, `SQUARE_PLANAR Pt²⁺`, `ALKENE_EZ C=C`, `CONFORMER_CHAIR` puckered 6-C ring, `DUAL_CENTER C2–C3` + ionic halos) and cohesive holographic fade-out/fade-in variations across 16×16 kinetic methods, 24 dual-tone spectral families + continuous HSL drift, 8 laboratory ornaments, and 5 easings; cycles 1–73 pick randomly from all 73 missions, and starting at cycle 74 picks from the full 329-molecule aggregate of 73 missions + 256 endless stereoisomers; entire rest of game unchanged)
- **Baseline Preserved (Keep-Forever):** `Chiral_Mirror_v1.64 plus music index-root/`, `Chiral_Mirror_v1.64 plus music index-root.zip`, `promo/v1.64/` — untouched.
- **Engine & Pipeline:** Offline Zero-CDN Phaser 3 (`live/vendor/phaser.min.js`) + Single-Source C99 Chemistry Kernel (`tools/wasm/chiral_kernel.c` ≡ `ue5/Source/ChiralMirror/Private/chiral_kernel.c`) compiled to `live/chiral_kernel.wasm` + `1e-9` parity JS Twin + UE 5.8 C++ L3 DLL + Electron Desktop Windows EXE + 4 Release ZIPs + `polyitch -opus` + `polyasset`.

## Argon Forensic Audit of `v1.64` (Promised-but-Failed & Real-Chemistry Defects Quashed in `v3.00`)
1. **Broken CIP Priority & Backwards 2D Chirality:** `v1.64` `config.js` ranked `COOH/Ph/CN = 1` over `OH/SH/Cl/Br = 2` and `utils.js` used a flat 2D screen cross-product ignoring depth (`+z`/`-z`) and flipping CW/CCW. **Fixed:** Exact 29-atom IUPAC 2013 CIP ranks (atomic number `Z` + isotope `D > H` + sphere-2 tie-breaking including `CH₂SH > COOH` making L-Cysteine `(R)`) and true 3D `SO(3)` signed-volume tetrahedral determinant in C99/WASM (`det(R)=+1` rotation invariance!).
2. **Trivializing Auto-Spoiler Cheat-Box:** `v1.64` `PuzzleScene.js` printed `BUILD THIS FIRST: R/-1` and `✓ MATCHES LOCK` before sending, turning puzzles into blind spamming. **Fixed:** Removed spoiler box; players see current bench stereochemistry & receptor target cleanly while keeping identical snappy 1-key controls (`←/→`/drag, `Q`, `Z`, `TAB`, `I`, `SPACE`, `H`, `C`).
3. **Promised Chemistry Modes Never Wired:** `v1.64` talked about square-planar Cisplatin (L38), E/Z alkenes (L43), cyclohexane chairs (L44), and diastereomer/*meso* tartaric acid yet ran fake tetrahedral carbon on all of them. **Fixed:** Built all 5 authentic interactive modes (`TETRA_3D`, `SQUARE_PLANAR`, `ALKENE_EZ`, `CONFORMER_CHAIR`, `DUAL_CENTER` with internal mirror plane `σ` & `Polarimeter [α]_D ≠ 0` gate) plus real Henderson–Hasselbalch pH Buffers (`pH 2 / 7 / 11`), Redox (`Fe³⁺↔Fe²⁺`), and `NGP Retention`!
4. **Broken Scoring, Contradictory Hints & Unwired Systems:** Fixed `v1.64`'s `endlessScore++` bug (`cm_endless_score`), fixed L12/L35/L40 duplicate keys & dev scratchpad rants, wired `urgency: true` in-vivo racemization stability timer on L3, wired `[C]` Codex dossier pre-solve, wired all 5 `.webp` sprites (`lock-receptor`, `molecule-l`, `molecule-r`, `particle-trail`, `menu-background`), fixed `bgm04` Halcyon Serenity duplicate Roman numeral (`CCCXCI` / `#0961`), dropped byte-duplicate `hiscorebgm.mp3`, and scrubbed controlled-substance entries from `enantiomers.js` (expanding to 256 unique harmless Organic Chemistry 101 textbook stereoisomers).

## Organized Deferrals Ledger (`v3.00`)
| ID | Scope | Target | Status |
|---|---|---|---|
| D01 | Offline zero-CDN Phaser vendor + 5 `.webp` assets + desktop icon | `live/vendor/`, `desktop/icon.png` | SERVICED |
| D02 | Single-source 16-export C99 chemistry kernel (`chiral_kernel.c` ≡ WASM ≡ JS Twin ≡ UE 5.8 C++ L3 DLL) | `tools/wasm/`, `ue5/` | SERVICED (`L3 REACHED`, `UnrealEditor-ChiralMirror.dll`) |
| D03 | Real 5-mode stereochemistry engine (`TETRA_3D`, `SQUARE_PLANAR`, `ALKENE_EZ`, `CONFORMER_CHAIR`, `DUAL_CENTER/MESO`) | `live/utils.js`, `live/scenes/PuzzleScene.js` | SERVICED |
| D04 | 73-level campaign expansion across 7 Acts + Level 73 Endless + 256 harmless textbook stereoisomers | `live/config.js`, `live/enantiomers.js` | SERVICED |
| D05 | Remove auto-spoiler cheat-box while preserving snappy fun ease-of-interaction + `[I]` CIP ring + live diagnostics | `live/scenes/PuzzleScene.js` | SERVICED |
| D06 | 32 verified Douglas P. Stoothoff tracks (`polyitch -opus` `.ogg` + `.opus`) + 7 Baroque MIDIs (39 tracks) + Rider-spec `#musicDisplay` | `live/music/MusicSystem.js` | SERVICED |
| D07 | Rider-spec 12-page clickable-dot Briefing Deck + dry Credits | `live/scenes/SplashScene.js` | SERVICED |
| D08 | Dual-layer Save Register (`5` web / `8` desktop `[J]`), Pause (`[P]`), 2-step `[ESC]` Initials→Hall→Title, 2-step `[Q]` Exit/Standby | `live/saveManager.js`, `live/leaderboard.js`, `MenuScene.js`, `PuzzleScene.js` | SERVICED |
| D09 | `polyasset` innovation/ornaments + `polyasset budget` & `inventory` + 4 release ZIPs + Electron Windows EXE (`ship.sh` 9-step) | `tools/ship.sh`, `desktop/`, `package.json` | SERVICED (`SHIP DONE v3.00 (9/9)`, 4 ZIPs + Win64 EXE + probe PASS) |
| D10 | 2-lane RAM-aware `battery.sh` (`6/6` PASS) + 5-min playthrough video & 39-image store-art promo pack (`promo/v3.00/`, Out-Tickler `#039`) | `tools/battery.sh`, `tools/record_take.mjs`, `promo/v3.00/` | SERVICED (`6/6` battery PASS, `300s` `24.31 MB` 16:9 + `24.38 MB` 4:3, `39` imgs `PACK PASS`) |

## Interaction & Version Log
- **2026-11-26 (`v3.01 → v3.02`, `3.01 + 0.01 × 1 = 3.02`):** Enhanced Title Screen (`live/scenes/MenuScene.js`) L & R enantiomer pair to cycle every exact `5` full rotations (`10π` rad) via a unified-style holographic fade-out / fade-in animation engine (`16×16` kinetic methods × `24` spectral families + continuous HSL drift × `6` color modes × `8` laboratory ornaments × `5` easings × `3` L/R phase timings = `>4.4M` harmonious variations); Cycles `1..73` pick randomly from all `73` campaign mission molecules and starting at Cycle `74` pick randomly from the aggregate of all `329` game molecules (`73` missions + `256` endless stereoisomers). Rest of game untouched; re-ran 2-lane battery + 9-step ship (4 keep-forever ZIPs + Win64 EXE) + full `promo/v3.02/` suite (5-min videos + Catty Y8/Itch/GJ + 15-file Steam pack).
- **2026-11-26 (`v3.00 → v3.01`, `3.00 + 0.01 × 1 = 3.01`):** Restored exact `v1.64` `_buildCreditLine()` + `update()` neon `(c) 2026` glow bloom and slow CW/CCW vertically spinning `Douglas P. Stoothoff` per-letter atom-palette credit line at harmonious coordinates (`y=136`) in `live/scenes/MenuScene.js`; all gameplay, chemistry, audio, levels, and UE5 L3 untouched; re-ran 2-lane battery + 9-step ship (4 keep-forever ZIPs + Win64 EXE).
- **2026-11-26 (`v1.64 → v3.00`, `1.64 + 0.01 × 136 = 3.00`):** Full UE 5.8 + WASM + Real-Chemistry 5-Mode + 73-Level + 256-Compound + 39-Track + Rider Splash/Music/Save/Initials/Exit + 4-Zip/EXE + 5-Min Playthrough Modernization.

<!-- LINECOUNT:START -->
**Authored Source Ledger (`v3.02`):** `21,910` lines across `67` source files (`live/`, `desktop/`, `tools/`, `ue5/Source/`).
<!-- LINECOUNT:END -->

<!-- POLYASSET:START -->

## Unusual formats — v3.00

*Regenerated by `polyasset inventory`, in this spot. Every house file below has a PNG/WAV twin beside it, so the page plays even if every decoder misses.*

| Ext | Files | Bytes | What it is, and why it was worth making |
|---|---:|---:|---|
| **`.doa`** | 2 | 14.5 KB | **DPS OK Audio** — IMA ADPCM — the 4-bit codec every 90s console shipped. A quarter the size of PCM and decodes in a loop you could write on a napkin. |
| **`.doi`** | 2 | 47.3 KB | **DPS OK Image** — house still. QOI-shaped, indexed palette + animation in one container — a sprite sheet that knows it is a sprite sheet. |
| **`.gld`** | 2 | 2.7 KB | **Grain Ledger** — sound tokenization. A hoofbeat that is the same 40 ms twelve times becomes one grain and a sequence. |
| **`.tld`** | 1 | 1.5 KB | **Tile Ledger** — picture tokenization. Two identical 8×8 cells become one tile; the map is just indices. A roguelike sheet collapses into almost nothing. |
| | **7** | **65.9 KB** | across 4 unusual format(s) |

Doctrine: `POLYASSET_PLAYBOOK` §The brag-board.

<!-- POLYASSET:END -->

<!-- POLYBUDGET:START -->

## Budget — the itch ceilings

*Regenerated by `polyasset budget --write`. Do not hand-edit.*

| | now | cap | left |
|---|---:|---:|---:|
| Files | **161** | 1000 | 839 |
| Size | **331.9 MB** | 500.0 MB | 168.1 MB |

Both ceilings comfortable. Nothing to do — but when a pass pushes past 800 files or 400 MB, the tactics above are the order to reach for them in.

Doctrine: `POLYASSET_PLAYBOOK` §Two tools, one file budget · §Buying room (the compression menu).

<!-- POLYBUDGET:END -->
