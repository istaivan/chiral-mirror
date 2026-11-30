# Playthrough Learnings — Chiral Mirror (`v1.64`)

## Reconnaissance Summary
- **Primary Sources Read:** `index.html`, `main.js`, `config.js`, `utils.js`, `scenes/BootScene.js`, `MenuScene.js`, `LevelSelectScene.js`, `PuzzleScene.js`, `SplashScene.js`, `music/MusicSystem.js`.
- **Secondary Sources:** `MenuScene` rotating neon tetrahedral title, `LevelSelectScene` 47-experiment grid, 6-page `SplashScene` (Command Reference, Auto-Scrolling High Score Leaderboard, How to Play, Gates & Molecule Mechanics, Scientists & Invariants, Endless Mode & Scoring).
- **Music Display System:** Phaser `MusicManager.nowPlayingContainer` (Clover Delve lineage, already patched against orphan containers!) backed by **13 real Douglas P. Stoothoff MP3s** (`titlebgm`, `hi-entry-bgm`, `bgm01..11`) plus 7 Baroque MIDI tracks (`MidiSynth`). Our playthrough uses strictly Douglas's 12 MP3s synced 1:1 with `updateNowPlayingText()`.
- **Utility `v0.19` Recursive Upgrade (`startStaticServer` `opts.rewrite`):** Because `main.js` is an ES module instantiating `new Phaser.Game(config)` without assigning `window.game`, adding an optional in-memory `rewrite(rel, buf)` hook to `startStaticServer()` in `D:\DPS Playthrough Utility\lib\cdp.mjs` exposes `window.__chiralGame` & `computeChirality` with **ZERO modifications to game files on disk**!

## Roadmap Feedback Deferral Candidates (Non-Blocking Observations for Future Patches)
1. **Assign `window.__chiralGame = new Phaser.Game(config)` in `main.js`:** Enables automated test harnesses and accessibility tools to inspect active scenes cleanly without server-side module rewriting.
2. **Optional `musicManager.lockTrack(key)`:** Cleanly disables scene-change auto-shuffles during automated trailers and attract-mode recordings.
