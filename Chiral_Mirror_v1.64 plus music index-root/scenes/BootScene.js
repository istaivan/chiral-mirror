import Phaser from 'phaser';
import { GAME_W, GAME_H } from '../config.js';
import { MusicManager } from '../music/MusicSystem.js';

export class BootScene extends Phaser.Scene {
  constructor() { super('BootScene'); }

  preload() {
    // The HTML pre-boot overlay in index.html handles the visible loading bar.
    // It fades out when we dispatch 'chiralMirrorBooted' in create() below,
    // i.e. after all assets have fully loaded — giving exactly one loading bar.

    // Drive the HTML overlay's progress bar from Phaser's actual load progress
    this.load.on('progress', (v) => {
      const bar = document.getElementById('game-loading-bar');
      if (bar) bar.style.width = Math.round(v * 100) + '%';
    });

    // ── Visual assets ───────────────────────────────────────────────────────
    this.load.image('menu-bg', 'assets/menu-background.webp');

    // ── Music system ────────────────────────────────────────────────────────
    const musicManager = new MusicManager(this.game);
    this.registry.set('musicManager', musicManager);
    musicManager.preload();
  }

  create() {
    // All assets loaded — finalise music and signal the HTML overlay to fade out
    const musicManager = this.registry.get('musicManager');
    if (musicManager) musicManager.create();

    // Dismiss the HTML loading overlay now that Phaser has everything it needs
    window.dispatchEvent(new CustomEvent('chiralMirrorBooted'));

    this.scene.start('MenuScene');
  }
}
