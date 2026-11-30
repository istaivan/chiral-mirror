// live/main.js — Phaser 3 Offline Entrypoint for Chiral Mirror: Noether's Logic (v3.00)
import Phaser from 'phaser';
import { GAME_W, GAME_H, COLORS } from './config.js';
import { BootScene } from './scenes/BootScene.js';
import { MenuScene } from './scenes/MenuScene.js';
import { LevelSelectScene } from './scenes/LevelSelectScene.js';
import { PuzzleScene } from './scenes/PuzzleScene.js';
import { SplashScene } from './scenes/SplashScene.js';

const config = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: GAME_W,
  height: GAME_H,
  backgroundColor: COLORS.BG,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [BootScene, MenuScene, LevelSelectScene, PuzzleScene, SplashScene],
};

window.__chiralGame = new Phaser.Game(config);
