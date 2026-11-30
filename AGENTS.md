# AGENTS — working on Chiral Mirror: Noether's Logic

Read `ROADMAP.md` first (the HANDOFF CARD, Argon Forensic Audit, and Deferrals Ledger).

- **Keep-Forever Rule:** NEVER edit, move, or delete `Chiral_Mirror_v1.64 plus music index-root/`, `Chiral_Mirror_v1.64 plus music index-root.zip`, `promo/v1.64/`, or any prior release `.zip` / `.exe`.
- **Additive versioning:** Bump `VERSION` (and `live/version.js`, `package.json`) by `0.01 × magnitude` and state the exact arithmetic in the `ROADMAP.md` log.
- **Single-source C99 Chemistry Kernel:** `tools/wasm/chiral_kernel.c` MUST stay byte-identical to `ue5/Source/ChiralMirror/Private/chiral_kernel.c`, compiled to `live/chiral_kernel.wasm` via `clang --target=wasm32 -O3 -nostdlib "-Wl,--no-entry" "-Wl,--export-all"`, and paired with `1e-9` parity JS twin `live/chiral-kernel.js`. Run `node tools/wasm/test_chiral_kernel.mjs` after touching either.
- **Real Chemistry & Fun Edutainment Boundary:** Every stereochemical rule (IUPAC CIP atomic-number priority + sphere-2 ties, 3D tetrahedral determinant, E/Z alkenes, square-planar cis/trans, diastereomer/meso polarimetry, cyclohexane chair A-values, pH Henderson-Hasselbalch protonation, metal redox) MUST be authentic undergraduate organic chemistry 101 — strictly harmless everyday molecules (zero controlled substances, toxins, weapons, or synthesis instructions) — while preserving Chiral Mirror's snappy, immediate 1-screen tactile fun (`←/→`/`A/D`/drag, `Q`, `Z`, `TAB`, `SPACE`, `H`, `C`, `M`).
- **Offline Zero-CDN:** `live/index.html` loads local `live/vendor/phaser.min.js` + `live/vendor/phaser-esm.js` with zero external CDN requests.
- **Audio & Packaging Policy:** `polyitch -opus` encodes all 32 Douglas P. Stoothoff pure-instrumental MP3 masters into Vorbis `.ogg` (for `-itch.zip` and `_FULL.zip`) and `.opus` (for Electron desktop `.exe` / `-win-unpacked.zip`), alongside the 7 public-domain Baroque counterpoint `.mid` files (39 tracks total).
- **After code changes:** Run `python tools/linecount.py --write` (updates `ROADMAP.md` + `live/linecount.js` in tandem).
- **Heavy work (UBT, polyitch, battery, electron-builder, playthrough capture):** Run through `python "D:/dps phaser projects/tools/gentle.py"` with `--release` and relay EVERY `GENTLE-RELEASE RAM before X GB available -> after Y GB available` line verbatim in chat.
