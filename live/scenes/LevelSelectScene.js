// live/scenes/LevelSelectScene.js — 7-Act + Endless Laboratory Archive (73 Experiments)
import Phaser from 'phaser';
import { COLORS, GAME_W, GAME_H, LEVELS, ACTS } from '../config.js';
import { saveManager } from '../saveManager.js';

const MODE_BADGE = {
  TETRA_3D:        { label: '3D CIP',  color: '#00e5ff' },
  SQUARE_PLANAR:   { label: 'Pt²⁺ SQ', color: '#ffab00' },
  ALKENE_EZ:       { label: 'C=C E/Z', color: '#00e676' },
  CONFORMER_CHAIR: { label: 'CHAIR',   color: '#80cbc4' },
  DUAL_CENTER:     { label: '2C/MESO', color: '#ff80ab' },
  ENDLESS:         { label: 'ENDLESS', color: '#ff5252' },
};

export class LevelSelectScene extends Phaser.Scene {
  constructor() { super({ key: 'LevelSelectScene' }); }

  init(data) {
    this._actId = (data && data.act) ? data.act : 1;
  }

  create() {
    this.cameras.main.setBackgroundColor(COLORS.BG);
    const bg = this.add.graphics();
    bg.lineStyle(1, COLORS.GRID, 0.5);
    for (let x = 0; x <= GAME_W; x += 40) bg.lineBetween(x, 0, x, GAME_H);
    for (let y = 0; y <= GAME_H; y += 40) bg.lineBetween(0, y, GAME_W, y);

    const prof = saveManager.getActive();
    this.add.text(32, 20, 'LABORATORY EXPERIMENT ARCHIVE (7 ACTS · 73 EXPERIMENTS)', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '20px', fontStyle: 'bold', color: COLORS.TEXT_CYAN,
    });
    this.add.text(GAME_W - 32, 24, `CALLSIGN: ${prof.callsign}  ·  ${prof.completed.length}/72 SOLVED  ·  ★ ${saveManager.totalStars()}/216`, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', color: COLORS.TEXT_AMBER,
    }).setOrigin(1, 0);

    // Back button
    const backBg = this.add.rectangle(GAME_W - 96, 610, 150, 34, 0x0c1e33).setStrokeStyle(1.5, 0x00e5ff).setInteractive({ useHandCursor: true });
    this.add.text(GAME_W - 96, 610, '← TITLE [ESC]', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold', color: '#00e5ff',
    }).setOrigin(0.5);
    backBg.on('pointerdown', () => this.scene.start('MenuScene'));

    // Act Tabs Bar
    this._tabContainer = this.add.container(0, 0);
    this._gridContainer = this.add.container(0, 0);
    this._renderActTabs();
    this._renderActGrid(this._actId);

    this.input.keyboard.on('keydown', (ev) => {
      if (ev.code === 'Escape') this.scene.start('MenuScene');
      else if (ev.code === 'ArrowRight' || ev.code === 'KeyD') {
        this._actId = this._actId >= 8 ? 1 : this._actId + 1;
        this._renderActTabs(); this._renderActGrid(this._actId);
      } else if (ev.code === 'ArrowLeft' || ev.code === 'KeyA') {
        this._actId = this._actId <= 1 ? 8 : this._actId - 1;
        this._renderActTabs(); this._renderActGrid(this._actId);
      }
    });
  }

  _renderActTabs() {
    this._tabContainer.removeAll(true);
    const tabW = 144, gap = 8;
    const startX = 32;
    ACTS.forEach((act, idx) => {
      const x = startX + idx * (tabW + gap) + tabW / 2;
      const sel = act.id === this._actId;
      const bg = this.add.rectangle(x, 76, tabW, 38, sel ? 0x0e2a45 : 0x061121, 0.96)
        .setStrokeStyle(sel ? 2.2 : 1, Phaser.Display.Color.HexStringToColor(act.color).color, sel ? 1 : 0.45)
        .setInteractive({ useHandCursor: true });
      const t1 = this.add.text(x, 69, act.roman, {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold', color: act.color,
      }).setOrigin(0.5);
      const t2 = this.add.text(x, 85, `Exp ${act.range[0]}–${act.range[1]}`, {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '9px', color: sel ? '#e8f4f8' : '#628399',
      }).setOrigin(0.5);
      bg.on('pointerdown', () => {
        const mm = this.registry.get('musicManager');
        if (mm) mm.playSfx('click');
        this._actId = act.id;
        this._renderActTabs();
        this._renderActGrid(act.id);
      });
      this._tabContainer.add([bg, t1, t2]);
    });
  }

  _renderActGrid(actId) {
    this._gridContainer.removeAll(true);
    const act = ACTS.find((a) => a.id === actId) || ACTS[0];
    this._gridContainer.add(this.add.text(32, 110, `${act.roman}: ${act.name}`, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '15px', fontStyle: 'bold', color: act.color,
    }));

    const list = LEVELS.filter((l) => l.act === actId);
    const prof = saveManager.getActive();
    const cols = list.length === 1 ? 1 : 3;
    const cardW = list.length === 1 ? 760 : 390;
    const cardH = list.length === 1 ? 220 : 102;
    const startX = list.length === 1 ? (GAME_W - cardW) / 2 : 32;
    const startY = 144;

    list.forEach((lvl, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = startX + col * (cardW + 22) + cardW / 2;
      const y = startY + row * (cardH + 14) + cardH / 2;
      const solved = prof.completed.includes(lvl.id);
      const stars = prof.stars[lvl.id] || 0;
      const badge = MODE_BADGE[lvl.mode] || MODE_BADGE.TETRA_3D;

      const card = this.add.rectangle(x, y, cardW, cardH, solved ? 0x082330 : 0x061020, 0.96)
        .setStrokeStyle(solved ? 2 : 1.3, solved ? 0x00e676 : 0x20405a)
        .setInteractive({ useHandCursor: true });

      const header = this.add.text(x - cardW / 2 + 12, y - cardH / 2 + 10,
        `EXP ${String(lvl.id).padStart(2, '0')} · ${lvl.title}`, {
          fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '13px', fontStyle: 'bold',
          color: solved ? '#00e676' : '#e8f4f8',
        });
      const sub = this.add.text(x - cardW / 2 + 12, y - cardH / 2 + 30, lvl.subtitle, {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '10px', color: '#7ea8be',
      });
      const cmp = this.add.text(x - cardW / 2 + 12, y - cardH / 2 + 49, lvl.compound, {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '10px', color: '#b388ff',
      });
      const modeTag = this.add.text(x + cardW / 2 - 12, y - cardH / 2 + 12, badge.label, {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '10px', fontStyle: 'bold',
        color: '#020710', backgroundColor: badge.color, padding: { x: 5, y: 1 },
      }).setOrigin(1, 0);
      const starStr = lvl.endless
        ? `BEST: ${prof.endlessBestScore} · STREAK ${prof.endlessBestStreak}`
        : (solved ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : `${(lvl.gates || []).length} GATE${(lvl.gates || []).length === 1 ? '' : 'S'}`);
      const starTxt = this.add.text(x - cardW / 2 + 12, y + cardH / 2 - 22, starStr, {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', fontStyle: 'bold',
        color: solved ? '#ffea00' : '#628399',
      });

      card.on('pointerover', () => card.setStrokeStyle(2.4, 0x00e5ff));
      card.on('pointerout', () => card.setStrokeStyle(solved ? 2 : 1.3, solved ? 0x00e676 : 0x20405a));
      card.on('pointerdown', () => {
        const mm = this.registry.get('musicManager');
        if (mm) mm.playSfx('click');
        this.scene.start('PuzzleScene', { levelId: lvl.id });
      });

      this._gridContainer.add([card, header, sub, cmp, modeTag, starTxt]);
    });
  }
}
