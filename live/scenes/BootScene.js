// live/scenes/BootScene.js — Loads vendored WebP sprites, boots C99/WASM kernel & 39-track MusicManager
import Phaser from 'phaser';
import { COLORS, GAME_W, GAME_H, LEVELS } from '../config.js';
import { VERSION, GAME_TITLE } from '../version.js';
import { MusicManager } from '../music/MusicSystem.js';
import { bootChiralWasm, CHIRAL } from '../chiral-wasm.js';
import { saveManager } from '../saveManager.js';
import { leaderboard } from '../leaderboard.js';

export class BootScene extends Phaser.Scene {
  constructor() { super({ key: 'BootScene' }); }

  preload() {
    this.cameras.main.setBackgroundColor(COLORS.BG);
    this.add.text(GAME_W / 2, GAME_H / 2 - 24, GAME_TITLE.toUpperCase(), {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '22px', fontStyle: 'bold', color: COLORS.TEXT_CYAN,
    }).setOrigin(0.5);
    this.add.text(GAME_W / 2, GAME_H / 2 + 12, `Initializing Real-Chemistry Kernel v${VERSION}...`, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', color: COLORS.TEXT_DIM,
    }).setOrigin(0.5);

    // Load ALL 5 WebP art assets (all 5 wired into Menu & Puzzle scenes in v3.00!)
    this.load.image('menu-background', 'assets/menu-background.webp');
    this.load.image('lock-receptor',   'assets/lock-receptor.webp');
    this.load.image('molecule-l',      'assets/molecule-l.webp');
    this.load.image('molecule-r',      'assets/molecule-r.webp');
    this.load.image('particle-trail',  'assets/particle-trail.webp');
  }

  async create() {
    await bootChiralWasm('./chiral_kernel.wasm');

    let mm = this.registry.get('musicManager');
    if (!mm) {
      mm = new MusicManager(this.game);
      mm.create();
      this.registry.set('musicManager', mm);
    }

    // Expose clean global runtime & test inspection handle
    window.CHIRALGAME = {
      version: VERSION,
      title: GAME_TITLE,
      ready: true,
      kernel: CHIRAL,
      kernelSource: CHIRAL.source,
      totalLevels: LEVELS.length,
      trackCount: mm.music.length,
      game: this.game,
      musicManager: mm,
      saveManager,
      leaderboard,
      activeScene: () => {
        const active = this.game.scene.getScenes(true);
        return active.length ? active[active.length - 1].scene.key : null;
      },
      startScene: (key, data = {}) => {
        const sm = this.game.scene;
        for (const sc of sm.getScenes(true)) {
          if (sc.scene.key !== key) { try { sm.stop(sc.scene.key); } catch (_) {} }
        }
        sm.start(key, data);
      },
    };

    this.scene.start('MenuScene');
  }
}
