// ─── Chiral Mirror: Noether's Invariants ─────────────────────────────────────
//     Main entry point — boots Phaser and registers all scenes

import Phaser from 'phaser';
import { GAME_W, GAME_H } from './config.js';
import { BootScene }        from './scenes/BootScene.js';
import { MenuScene }        from './scenes/MenuScene.js';
import { LevelSelectScene } from './scenes/LevelSelectScene.js';
import { PuzzleScene }      from './scenes/PuzzleScene.js';
import { SplashScene }      from './scenes/SplashScene.js';

const config = {
  type: Phaser.AUTO,
  width:  GAME_W,
  height: GAME_H,
  backgroundColor: '#020710',

  // ── Responsive scaling for every screen size ──────────────────────────────
  // FIT keeps the game's aspect ratio intact on any device.
  // CENTER_BOTH places it in the middle of the available area.
  // min/max let it scale from tiny phones to large 4K monitors.
  scale: {
    mode:       Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    min: { width: 320,  height: 180  },
    max: { width: 3840, height: 2160 },
  },

  // ── Input ─────────────────────────────────────────────────────────────────
  input: {
    // Pointer (touch + mouse) — always on
    pointer: true,
    // Active pointers: support up to 10 simultaneous touch points
    activePointers: 10,
    // Keyboard — still works on desktop; gracefully absent on mobile
    keyboard: true,
    // Gamepad support (modern browsers)
    gamepad: true,
  },

  // ── Rendering ─────────────────────────────────────────────────────────────
  antialias: true,
  roundPixels: false,

  // ── DOM ───────────────────────────────────────────────────────────────────
  // parent defaults to document.body; canvas will fill the body correctly
  // given the CSS in index.html (touch-action:none on canvas).

  scene: [BootScene, MenuScene, LevelSelectScene, PuzzleScene, SplashScene],
};

new Phaser.Game(config);

// Note: 'chiralMirrorBooted' is dispatched by BootScene.create() once all
// assets are loaded — not here. That way the HTML loading bar stays visible
// during the real load and only fades when Phaser is actually ready.
