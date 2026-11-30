// ─── SplashScene — Cyclic splash / help screens ────────────────────────────────
// Press X or SPACE to advance through all 6 pages then return to MenuScene.
// ESC exits directly to MenuScene from any page.
//
// Pages:
//   0 — Command Reference
//   1 — High Score Leaderboard  (auto-scrolling)
//   2 — How to Play
//   3 — Gates & Molecule Mechanics
//   4 — Scientists & Invariants  (Acts I–V)
//   5 — Endless Mode & Scoring   → X on last page → MenuScene

import Phaser from 'phaser';
import { GAME_W, GAME_H, COLORS } from '../config.js';
import { getLeaderboard } from '../leaderboard.js';

const C = COLORS;

const CYAN   = '#00e5ff';
const AMBER  = '#ffab00';
const VIO    = '#b388ff';
const GREEN  = '#00e676';
const DIM    = '#6a9aaa';
const BRIGHT = '#e8f4f8';
const RED    = '#ff1744';

const TOTAL = 6;

const PAGE_META = [
  { tag: '01 / 06', title: 'COMMAND REFERENCE',       accent: CYAN  },
  { tag: '02 / 06', title: 'HIGH SCORE LEADERBOARD',  accent: AMBER },
  { tag: '03 / 06', title: 'HOW TO PLAY',             accent: CYAN  },
  { tag: '04 / 06', title: 'GATES & MOLECULE MECHANICS', accent: VIO },
  { tag: '05 / 06', title: 'SCIENTISTS & INVARIANTS', accent: AMBER },
  { tag: '06 / 06', title: 'ENDLESS MODE & SCORING',  accent: GREEN },
];

function accentInt(hex) { return parseInt(hex.replace('#',''), 16); }

export class SplashScene extends Phaser.Scene {
  constructor() { super('SplashScene'); }

  init(data) {
    this._startPage = (data && data.page != null) ? data.page : 0;
  }

  create() {
    this._page       = this._startPage;
    this._t          = 0;
    this._transiting = false;
    this._pageObjs   = [];
    this._accentBar  = null;
    this._xPrompt    = null;
    this._lbCont     = null;
    this._lbTotalH   = 0;
    this._lbScrollY  = 0;
    this._pageScrollY   = 0;
    this._pageMaxScroll = 0;
    this._scrollCont    = null;
    this._sbGfx         = null;
    this._contentCont   = null;   // pre-built container; helpers add objects here

    this._buildBackground();
    this._buildNavBar();
    this._showPage(this._page);

    this._keyX   = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.X);
    this._keySpc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this._keyEsc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

    this.input.on('pointerdown', (ptr) => {
      if (ptr.y > GAME_H - 40) return;
      if (this._page !== 1 && this._pageMaxScroll > 0) {
        // touch-drag start for page scroll
        this._dragStart   = ptr.y;
        this._dragBase    = this._pageScrollY;
      }
    });
    this.input.on('pointermove', (ptr) => {
      if (!ptr.isDown || this._dragStart == null || this._page === 1) return;
      this._pageScrollY = Math.max(0, Math.min(this._pageMaxScroll,
        this._dragBase - (ptr.y - this._dragStart)));
      this._applyPageScroll();
    });
    this.input.on('pointerup', () => { this._dragStart = null; });
    this.input.on('wheel', (ptr, objs, dx, dy) => {
      if (this._page === 1) return;  // leaderboard handles its own scroll
      this._pageScrollY = Math.max(0, Math.min(this._pageMaxScroll,
        this._pageScrollY + dy * 0.6));
      this._applyPageScroll();
    });

    // ── Music ──────────────────────────────────────────────────────────────
    this._musicManager = this.registry.get('musicManager');
    // Kill any now-playing display that belongs to the previous scene
    // (MenuScene/LevelSelectScene may still be fading when we arrive)
    if (this._musicManager && this._musicManager.nowPlayingContainer) {
      try {
        if (this._musicManager.nowPlayingContainer.active) {
          this._musicManager.nowPlayingContainer.destroy();
        }
      } catch(e) {}
      this._musicManager.nowPlayingContainer = null;
    }
    this._applySplashMusic(this._page);

    this.cameras.main.fadeIn(600, 2, 7, 16);
  }

  // Play hi-entry-bgm on the leaderboard page; titlebgm everywhere else.
  _applySplashMusic(pageIdx) {
    if (!this._musicManager) return;
    if (pageIdx === 1) {
      this._musicManager.playTrack('hi-entry-bgm');
    } else {
      this._musicManager.playTrack('titlebgm');
    }
    this._musicManager.createNowPlayingText(this, false);  // no streaming buttons on splash
  }

  update(time, delta) {
    this._t += delta / 1000;

    if (Phaser.Input.Keyboard.JustDown(this._keyX) ||
        Phaser.Input.Keyboard.JustDown(this._keySpc)) this._advance();
    if (Phaser.Input.Keyboard.JustDown(this._keyEsc)) this._exitToMenu();

    if (this._page === 1 && this._lbCont) {
      this._lbScrollY += 0.30;
      const maxScroll = Math.max(0, this._lbTotalH - (GAME_H - 165));
      if (this._lbScrollY > maxScroll + 80) this._lbScrollY = -80;
      this._lbCont.setY(130 - this._lbScrollY);
    }

    this._bgGfx.clear();
    this._drawBgDecor();

    if (this._accentBar) this._accentBar.setAlpha(0.55 + 0.45 * Math.sin(this._t * 2.4));
    if (this._xPrompt)   this._xPrompt.setAlpha(0.4 + 0.6 * Math.sin(this._t * 3.0));

    this._ptGfx.clear();
    for (let i = this._particles.length - 1; i >= 0; i--) {
      const p = this._particles[i];
      p.x += p.vx; p.y += p.vy; p.life++;
      this._ptGfx.fillStyle(p.color, p.alpha * Math.max(0, 1 - p.life / p.maxLife));
      this._ptGfx.fillCircle(p.x, p.y, p.size);
      if (p.y < -8 || p.life > p.maxLife) {
        this._particles.splice(i, 1);
        this._spawnParticle(false);
      }
    }
  }

  // ─── background ────────────────────────────────────────────────────────────
  _buildBackground() {
    this.add.graphics().fillStyle(C.BG, 1).fillRect(0, 0, GAME_W, GAME_H).setDepth(-10);
    this._bgGfx = this.add.graphics().setDepth(-8);
    this._ptGfx = this.add.graphics().setDepth(-7);
    this._particles = [];
    for (let i = 0; i < 38; i++) this._spawnParticle(true);
  }

  _drawBgDecor() {
    const g = this._bgGfx;
    g.lineStyle(1, C.GRID, 0.5);
    for (let x = 0; x <= GAME_W; x += 64) g.lineBetween(x, 0, x, GAME_H);
    for (let y = 0; y <= GAME_H; y += 64) g.lineBetween(0, y, GAME_W, y);
    const sy = ((this._t * 70) % (GAME_H + 40)) - 20;
    g.lineStyle(1, 0x00e5ff, 0.035);
    for (let row = sy; row < GAME_H; row += 14) g.lineBetween(0, row, GAME_W, row);
    g.fillGradientStyle(C.BG, C.BG, C.BG, C.BG, 0.88, 0.88, 0, 0);
    g.fillRect(0, 0, GAME_W, GAME_H / 3);
    g.fillGradientStyle(C.BG, C.BG, C.BG, C.BG, 0, 0, 0.88, 0.88);
    g.fillRect(0, (GAME_H * 2) / 3, GAME_W, GAME_H / 3);
  }

  _spawnParticle(init) {
    this._particles.push({
      x: Phaser.Math.Between(0, GAME_W),
      y: init ? Phaser.Math.Between(0, GAME_H) : GAME_H + 4,
      vx: Phaser.Math.FloatBetween(-0.16, 0.16),
      vy: Phaser.Math.FloatBetween(-0.38, -0.10),
      size: Phaser.Math.FloatBetween(0.8, 2.0),
      alpha: Phaser.Math.FloatBetween(0.04, 0.20),
      color: Phaser.Math.Between(0, 1) ? C.CYAN : C.AMBER,
      life: 0, maxLife: Phaser.Math.Between(220, 540),
    });
  }

  // ─── nav bar ───────────────────────────────────────────────────────────────
  _buildNavBar() {
    const g = this.add.graphics().setDepth(50);
    g.fillStyle(0x020c18, 0.97);
    g.fillRect(0, GAME_H - 38, GAME_W, 38);
    g.lineStyle(1, C.PANEL_BORDER, 1);
    g.lineBetween(0, GAME_H - 38, GAME_W, GAME_H - 38);

    this.add.text(32, GAME_H - 19,
      '[ X ] or [ SPACE ] — advance page      [ ESC ] — return to title', {
      fontFamily: 'Space Mono', fontSize: '9px', color: DIM, letterSpacing: 2,
    }).setOrigin(0, 0.5).setDepth(51);

    this._xPrompt = this.add.text(GAME_W - 32, GAME_H - 19, 'PRESS  X  TO CONTINUE  ›', {
      fontFamily: 'Space Mono', fontSize: '9px', fontStyle: 'bold',
      color: CYAN, letterSpacing: 3,
    }).setOrigin(1, 0.5).setDepth(51);
  }

  // ─── page routing ──────────────────────────────────────────────────────────
  _clearPage() {
    for (const o of this._pageObjs) if (o && o.active) o.destroy();
    this._pageObjs  = [];
    this._accentBar = null;
    this._lbCont    = null;
  }
  _track(...objs) { for (const o of objs) if (o) this._pageObjs.push(o); }

  // Route a newly-created display object into the content container (if active)
  // and also track it for cleanup. Returns the object.
  _addObj(obj) {
    if (obj) {
      this._pageObjs.push(obj);
      if (this._contentCont) this._contentCont.add(obj);
    }
    return obj;
  }
  _showPage(idx) {
    this._clearPage();
    this._page          = idx;
    this._lbScrollY     = 0;
    this._pageScrollY   = 0;
    this._pageMaxScroll = 0;
    this._scrollCont    = null;
    this._contentCont   = null;
    this._applySplashMusic(idx);
    this._buildPageHeader(PAGE_META[idx]);

    // For all pages except leaderboard, pre-create a masked container.
    // All helper calls (_text, _box, _dot, _sectionHead) add directly into
    // it — no post-hoc re-parenting, so Graphics fills render correctly.
    if (idx !== 1) {
      const HEADER_BOTTOM = 118;
      const NAV_TOP       = GAME_H - 38;
      const VIEWPORT_H    = NAV_TOP - HEADER_BOTTOM;
      const maskGfx = this.make.graphics({ x: 0, y: 0, add: false });
      maskGfx.fillStyle(0xffffff);
      maskGfx.fillRect(0, HEADER_BOTTOM, GAME_W - 14, VIEWPORT_H);
      const mask = maskGfx.createGeometryMask();
      const cont = this.add.container(0, 0).setDepth(15).setMask(mask);
      this._contentCont = cont;
      this._scrollCont  = cont;
      this._track(cont);
    }

    switch (idx) {
      case 0: this._buildCommandRef();  break;
      case 1: this._buildLeaderboard(); break;
      case 2: this._buildHowToPlay();   break;
      case 3: this._buildMechanics();   break;
      case 4: this._buildScientists();  break;
      case 5: this._buildEndlessMode(); break;
    }

    // After building, measure content depth and set up scrollbar if needed
    if (idx !== 1) {
      this._finalisePageScroll();
    }
  }
  // ── Post-build scroll finalisation ──────────────────────────────────────────
  // Called after each non-leaderboard page builder finishes.
  // Measures content depth in the pre-built _contentCont, sets _pageMaxScroll,
  // and draws a scrollbar if content overflows. No object re-parenting.
  _finalisePageScroll() {
    const HEADER_BOTTOM = 118;
    const NAV_TOP       = GAME_H - 38;
    const VIEWPORT_H    = NAV_TOP - HEADER_BOTTOM;
    const SB_X          = GAME_W - 8;
    const SB_W          = 5;

    // Measure deepest y of all content objects
    let maxY = HEADER_BOTTOM;
    if (this._contentCont) {
      this._contentCont.list.forEach(o => {
        if (!o || !o.active) return;
        try {
          const b = (typeof o.getBounds === 'function') ? o.getBounds() : null;
          if (b) maxY = Math.max(maxY, b.bottom);
          else if (o.y != null) maxY = Math.max(maxY, o.y + 40);
        } catch(e) {}
      });
    }

    const contentH = maxY - HEADER_BOTTOM + 16;
    this._pageMaxScroll = Math.max(0, contentH - VIEWPORT_H);
    if (this._pageMaxScroll === 0) return;  // fits — no scrollbar needed

    // Draw scrollbar (outside content container, always visible)
    if (this._sbGfx && this._sbGfx.active) { try { this._sbGfx.destroy(); } catch(e) {} }
    this._sbGfx = this.add.graphics().setDepth(55);
    this._track(this._sbGfx);
    this._sbTrackY1 = HEADER_BOTTOM + 2;
    this._sbTrackH  = VIEWPORT_H - 4;
    this._sbSX = SB_X;
    this._sbSW = SB_W;
    this._sbContentH = contentH;

    this._applyPageScroll();
  }

  _applyPageScroll() {
    if (!this._scrollCont || !this._scrollCont.active) return;
    this._scrollCont.setY(-this._pageScrollY);
    if (!this._sbGfx || !this._sbGfx.active) return;
    const VIEWPORT_H = GAME_H - 38 - 118;
    const thumbH = Math.max(24, Math.round(this._sbTrackH * VIEWPORT_H / this._sbContentH));
    const frac   = this._pageMaxScroll > 0 ? this._pageScrollY / this._pageMaxScroll : 0;
    const thumbY = this._sbTrackY1 + frac * (this._sbTrackH - thumbH);
    this._sbGfx.clear();
    this._sbGfx.fillStyle(0x0a1824, 0.85);
    this._sbGfx.fillRoundedRect(this._sbSX - this._sbSW, this._sbTrackY1, this._sbSW, this._sbTrackH, 2);
    this._sbGfx.lineStyle(1, 0x1a3040, 0.5);
    this._sbGfx.strokeRoundedRect(this._sbSX - this._sbSW, this._sbTrackY1, this._sbSW, this._sbTrackH, 2);
    this._sbGfx.fillStyle(0x00bcd4, 0.50);
    this._sbGfx.fillRoundedRect(this._sbSX - this._sbSW, thumbY, this._sbSW, thumbH, 2);
    this._sbGfx.lineStyle(1, 0x00e5ff, 0.45);
    this._sbGfx.strokeRoundedRect(this._sbSX - this._sbSW, thumbY, this._sbSW, thumbH, 2);
  }

  _advance() {
    if (this._transiting) return;
    const next = (this._page + 1) % TOTAL;
    if (next === 0) { this._exitToMenu(); return; }
    this._transiting = true;
    this.cameras.main.flash(160, 0, 18, 28, true);
    this.time.delayedCall(150, () => { this._showPage(next); this._transiting = false; });
  }
  _exitToMenu() {
    if (this._transiting) return;
    this._transiting = true;
    // Restore title music before returning — same as CD behavior
    if (this._musicManager) this._musicManager.playTrack('titlebgm');
    this.cameras.main.fadeOut(500, 2, 7, 16);
    this.time.delayedCall(520, () => this.scene.start('MenuScene'));
  }

  // ─── shared header ─────────────────────────────────────────────────────────
  _buildPageHeader({ tag, title, accent }) {
    const strip = this.add.graphics().setDepth(10);
    strip.fillStyle(0x020c18, 0.96);
    strip.fillRect(0, 0, GAME_W, 80);
    strip.lineStyle(1, C.PANEL_BORDER, 1);
    strip.lineBetween(0, 80, GAME_W, 80);
    this._track(strip);

    const acc = this.add.graphics().setDepth(11);
    acc.lineStyle(3, accentInt(accent), 1);
    acc.lineBetween(40, 2, GAME_W - 40, 2);
    this._accentBar = acc;
    this._track(acc);

    this._track(
      this.add.text(24, 14, tag, {
        fontFamily: 'Space Mono', fontSize: '9px', color: accent, letterSpacing: 4,
      }).setDepth(12),
      this.add.text(GAME_W - 24, 14, "NOETHER'S INVARIANTS", {
        fontFamily: 'Space Mono', fontSize: '9px', color: DIM, letterSpacing: 4,
      }).setOrigin(1, 0).setDepth(12),
      this.add.text(GAME_W / 2, 52, title, {
        fontFamily: 'Space Mono', fontSize: '18px', fontStyle: 'bold',
        color: BRIGHT, letterSpacing: 6,
      }).setOrigin(0.5).setDepth(12).setShadow(0, 0, accent, 12, false, true)
    );
  }

  // ─── utilities ─────────────────────────────────────────────────────────────
  _sectionHead(x, y, label, accent, lineW) {
    this._addObj(
      this.add.text(x, y, label, {
        fontFamily: 'Space Mono', fontSize: '9px', fontStyle: 'bold',
        color: accent, letterSpacing: 5,
      }).setDepth(15)
    );
    const rule = this.add.graphics().setDepth(15);
    rule.lineStyle(1, accentInt(accent), 0.28);
    rule.lineBetween(x, y + 17, x + (lineW || 480), y + 17);
    this._addObj(rule);
  }
  _text(x, y, txt, opts) {
    const obj = this.add.text(x, y, txt, {
      fontFamily: opts.mono ? 'Space Mono' : 'Rajdhani',
      fontSize: opts.size || '13px',
      color: opts.color || BRIGHT,
      fontStyle: opts.bold ? 'bold' : 'normal',
      letterSpacing: opts.ls || 0,
      lineSpacing: opts.lsp || 3,
      wordWrap: opts.wrap ? { width: opts.wrap } : undefined,
    }).setDepth(15);
    if (opts.anchor) obj.setOrigin(...opts.anchor);
    this._addObj(obj);
    return obj;
  }
  _dot(x, y, r, color) {
    const g = this.add.graphics().setDepth(15);
    g.fillStyle(accentInt(color), 0.88);
    g.fillCircle(x, y, r);
    this._addObj(g);
  }
  _box(x, y, w, h, accent, alpha) {
    const g = this.add.graphics().setDepth(15);
    g.fillStyle(0x040c18, 1);
    g.fillRoundedRect(x, y, w, h, 6);
    g.lineStyle(1, accentInt(accent), alpha ?? 0.35);
    g.strokeRoundedRect(x, y, w, h, 6);
    this._addObj(g);
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // PAGE 0 — COMMAND REFERENCE
  // ═══════════════════════════════════════════════════════════════════════════
  _buildCommandRef() {
    const L = 56, R = GAME_W / 2 + 52;
    const T = 98;
    const KW = 138;

    // ── LEFT: In-Experiment Controls ────────────────────────────────────
    this._sectionHead(L, T, '  IN-EXPERIMENT CONTROLS', CYAN, 540);

    const controls = [
      ['← / → or A/D', 'Rotate selected atom arm (hold for continuous)'],
      ['TAB',           'Select next atom (cycles through all four)'],
      ['Q',             'Swap angles of selected atom and next atom'],
      ['Z',             'Toggle molecule charge  +1 ↔ −1  (charge levels only)'],
      ['SPACE',         'Send molecule into the pipe toward the lock'],
      ['H',             'Toggle hint text overlay for this level'],
      ['M',             'Shuffle to next random music track (gameplay only)'],
      ['C',             'Open Codex — scientist history & invariant insight'],
      ['R  (in-level)', 'Reset molecule atoms to default starting positions'],
      ['ESC',           'Exit experiment → return to Level Select'],
    ];

    controls.forEach(([key, desc], i) => {
      const y = T + 26 + i * 29;
      this._box(L + 4, y - 2, KW - 8, 22, AMBER, 0.4);
      this._text(L + KW / 2 - 4, y + 1, key, { mono: true, size: '9px', bold: true, color: AMBER, anchor: [0.5, 0] });
      this._text(L + KW + 10, y + 2, desc, { size: '12px', color: BRIGHT });
    });

    // ── LEFT lower: Level Select / Outside Gameplay ──────────────────────
    this._sectionHead(L, T + 286, '  LEVEL SELECT SCREEN', AMBER, 540);

    const lsControls = [
      ['R  (Level Select)', 'Reset ALL experiment progress — opens confirmation dialog'],
      ['X / SPACE',         'Open this help / splash screen from Level Select'],
      ['Click card',        'Launch experiment or view leaderboard'],
    ];

    lsControls.forEach(([key, desc], i) => {
      const y = T + 310 + i * 29;
      this._box(L + 4, y - 2, KW - 8, 22, RED, 0.35);
      this._text(L + KW / 2 - 4, y + 1, key, { mono: true, size: '9px', bold: true, color: RED, anchor: [0.5, 0] });
      this._text(L + KW + 10, y + 2, desc, { size: '12px', color: BRIGHT });
    });

    // reset warning note
    this._box(L + 4, T + 402, 540, 38, RED, 0.2);
    this._text(L + 16, T + 410,
      '⚠  R on Level Select shows a confirmation before resetting — it cannot be undone. '
    + 'Leaderboard scores are NOT affected.',
      { size: '11px', color: RED, wrap: 516 });

    // ── LEFT bottom: splash controls ────────────────────────────────────
    this._sectionHead(L, T + 456, '  THESE SPLASH SCREENS', DIM, 540);
    this._text(L + 12, T + 478,
      'X or SPACE advances pages.  ESC returns to title.  Click anywhere on page.',
      { size: '12px', color: DIM, wrap: 520 });

    // ── RIGHT: Gates + Extended Atom Key ────────────────────────────────
    this._sectionHead(R, T, '  GATE TYPES', VIO, 520);

    const gates = [
      [CYAN,  'MIRROR GATE',  'Flips chirality  L ↔ R',
               'Even number of mirror gates restores original chirality.'],
      [VIO,   'CHARGE GATE',  'Inverts charge sign  +1 ↔ −1',
               'Applies to BOTH-invariant levels. Press Z to set starting charge.'],
      [CYAN,  'FILTER  L',    'Blocks R-enantiomers — only L passes',
               'R-form is destroyed mid-flight. Build L before this gate.'],
      [AMBER, 'FILTER  R',    'Blocks L-enantiomers — only R passes',
               'L-form is destroyed mid-flight. Build R before this gate.'],
    ];

    gates.forEach(([accent, name, oneLine, detail], i) => {
      const gy = T + 26 + i * 72;
      this._dot(R + 8, gy + 8, 5, accent);
      this._text(R + 20, gy,      name,    { mono: true, size: '11px', bold: true, color: accent, ls: 2 });
      this._text(R + 20, gy + 18, oneLine, { size: '13px', color: BRIGHT });
      this._text(R + 20, gy + 36, detail,  { size: '12px', color: DIM, wrap: 490 });
    });

    this._sectionHead(R, T + 318, '  ATOM COLOUR KEY', GREEN, 460);

    const atoms = [
      ['#607d8b', 'C',    'Carbon  (central + alkyl substituent)'],
      ['#eceff1', 'H',    'Hydrogen'],
      ['#ef5350', 'OH',   'Hydroxyl group'],
      ['#42a5f5', 'NH₂',  'Amino group'],
      ['#ffa726', 'COOH', 'Carboxyl group'],
      ['#d4e157', 'SH',   'Thiol  (sulfur — outranks O in CIP priority)'],
      ['#66bb6a', 'Cl',   'Chloro  (halogen — high CIP priority)'],
      ['#d4433a', 'Br',   'Bromo  (heaviest halogen in set)'],
      ['#ab47bc', 'Ph',   'Phenyl  (aromatic ring — conjugated π system)'],
    ];

    atoms.forEach(([col, sym, name], i) => {
      const ay = T + 344 + i * 24;
      this._dot(R + 9, ay + 9, 7, col);
      this._text(R + 24, ay + 2,  sym,  { mono: true, size: '10px', bold: true, color: col });
      this._text(R + 68, ay + 4,  name, { size: '11px', color: DIM });
    });

    // Metal ion note
    this._box(R + 8, T + 566, 520, 38, AMBER, 0.22);
    this._text(R + 20, T + 574,
      '◆  Metal ions (Fe³⁺ Cu²⁺ Zn²⁺ Co³⁺ Pt²⁺ Ru²⁺ Mg²⁺) appear as hexagonal nodes '
    + 'with charge badge in Act V coordination chemistry levels.',
      { size: '11px', color: AMBER, wrap: 500 });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // PAGE 1 — LEADERBOARD
  // ═══════════════════════════════════════════════════════════════════════════
  _buildLeaderboard() {
    const board = getLeaderboard();
    const pw    = 700;
    const cx    = GAME_W / 2;
    const LEFT  = cx - pw / 2;

    const colY = 96;
    this._text(LEFT + 14,       colY, 'RANK',  { mono: true, size: '8px', color: DIM, ls: 4 });
    this._text(LEFT + 80,       colY, 'NAME',  { mono: true, size: '8px', color: DIM, ls: 4 });
    this._text(LEFT + pw - 180, colY, 'DATE',  { mono: true, size: '8px', color: DIM, ls: 4 });
    this._text(LEFT + pw - 14,  colY, 'SCORE', { mono: true, size: '8px', color: DIM, ls: 4, anchor: [1, 0] });

    const rule = this.add.graphics().setDepth(15);
    rule.lineStyle(1, C.PANEL_BORDER, 0.8);
    rule.lineBetween(LEFT + 8, colY + 18, LEFT + pw - 8, colY + 18);
    this._track(rule);

    const maskShape = this.make.graphics({ x: 0, y: 0, add: false });
    maskShape.fillStyle(0xffffff);
    maskShape.fillRect(0, 120, GAME_W, GAME_H - 158);
    const mask = maskShape.createGeometryMask();

    const cont = this.add.container(cx, 130).setDepth(15).setMask(mask);
    this._lbCont    = cont;
    this._lbScrollY = 0;
    this._track(cont);

    if (board.length === 0) {
      const e = this.add.text(0, 60,
        'No scores recorded yet.\n\nPlay Endless Mode and press ESC to exit — if your score qualifies,\nyou will be prompted to enter your name.', {
        fontFamily: 'Rajdhani', fontSize: '15px', color: DIM,
        align: 'center', lineSpacing: 8,
      }).setOrigin(0.5, 0);
      cont.add(e);
      this._lbTotalH = 200;
      return;
    }

    const rowH   = 48;
    const MEDALS = ['🥇','🥈','🥉'];
    const RCOLS  = [AMBER, '#c0c0c0', '#cd7f32'];

    board.forEach((entry, i) => {
      const ry   = i * rowH;
      const isT3 = i < 3;
      const col  = isT3 ? RCOLS[i] : DIM;

      if (isT3) {
        const rbg = this.add.graphics();
        rbg.fillStyle(i === 0 ? 0x1a1000 : i === 1 ? 0x0e0e0e : 0x120800, 1);
        rbg.fillRoundedRect(-pw / 2 + 8, ry, pw - 16, rowH - 4, 4);
        cont.add(rbg);
      }

      if (isT3) {
        cont.add(this.add.text(-pw / 2 + 16, ry + rowH / 2 - 12, MEDALS[i], {
          fontFamily: 'Arial', fontSize: '22px',
        }));
      } else {
        cont.add(this.add.text(-pw / 2 + 16, ry + rowH / 2 - 8, `${i + 1}.`, {
          fontFamily: 'Space Mono', fontSize: '11px', color: col,
        }));
      }

      cont.add(this.add.text(-pw / 2 + 80, ry + rowH / 2 - 8, entry.name, {
        fontFamily: 'Space Mono', fontSize: '13px', fontStyle: isT3 ? 'bold' : 'normal',
        color: isT3 ? BRIGHT : DIM,
      }));
      cont.add(this.add.text(-pw / 2 + pw - 180, ry + rowH / 2 - 8, entry.date, {
        fontFamily: 'Space Mono', fontSize: '10px', color: '#5a8a9a',
      }));
      cont.add(this.add.text(pw / 2 - 14, ry + rowH / 2 - 8,
        String(entry.score).padStart(5, ' '), {
        fontFamily: 'Space Mono', fontSize: '16px', fontStyle: 'bold', color: col,
      }).setOrigin(1, 0));

      if (i < board.length - 1) {
        const sep = this.add.graphics();
        sep.lineStyle(1, C.PANEL_BORDER, 0.35);
        sep.lineBetween(-pw / 2 + 12, ry + rowH - 3, pw / 2 - 12, ry + rowH - 3);
        cont.add(sep);
      }
    });

    this._lbTotalH = board.length * rowH + 40;
    this._text(GAME_W / 2, GAME_H - 54, '▼  AUTO-SCROLLING  ▼', {
      mono: true, size: '8px', color: DIM, ls: 4, anchor: [0.5, 0],
    });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // PAGE 2 — HOW TO PLAY
  // ═══════════════════════════════════════════════════════════════════════════
  _buildHowToPlay() {
    const L = 56, R = GAME_W / 2 + 52;
    const T = 98;

    // ── LEFT: Core concept ───────────────────────────────────────────────
    this._sectionHead(L, T, '  THE CORE CONCEPT', CYAN, 540);

    this._text(L + 12, T + 26,
      'Chiral Mirror is a puzzle game about molecular handedness — chirality. '
    + 'Many molecules exist as two mirror-image forms called enantiomers that are '
    + 'identical in formula but rotate polarised light in opposite directions. '
    + 'In biology, each enantiomer binds entirely differently to chiral receptors.',
      { size: '13px', color: BRIGHT, wrap: 510 });

    this._text(L + 12, T + 110,
      'The "wrong hand" of a drug can be inert — or lethal. See thalidomide (Level 3). '
    + 'The right hand literally fits the lock. Build it. Send it.',
      { size: '13px', color: DIM, wrap: 510 });

    // Mini diagram
    const DX = L + 520, DY = T + 18;
    const dg = this.add.graphics().setDepth(15);
    dg.lineStyle(2, C.MIRROR_LINE, 0.8);
    dg.lineBetween(DX, DY, DX, DY + 110);
    const drawMini = (cx, cy, flip) => {
      const f = flip ? -1 : 1;
      dg.lineStyle(2, 0x334455, 0.6);
      dg.lineBetween(cx, cy, cx + f * 26, cy - 30);
      dg.lineBetween(cx, cy, cx + f * 26, cy + 30);
      dg.lineBetween(cx, cy, cx - f * 24, cy - 28);
      dg.fillStyle(C.CYAN, 0.7);   dg.fillCircle(cx, cy, 13);
      dg.fillStyle(0xef5350, 0.7); dg.fillCircle(cx + f * 26, cy - 30, 9);
      dg.fillStyle(0xeceff1, 0.7); dg.fillCircle(cx + f * 26, cy + 30, 9);
      dg.fillStyle(0xffa726, 0.7); dg.fillCircle(cx - f * 24, cy - 28, 9);
    };
    drawMini(DX - 40, DY + 55, false);
    drawMini(DX + 40, DY + 55, true);
    this._track(dg);
    this._text(DX - 40, DY - 10, 'L', { mono: true, size: '10px', color: CYAN,  anchor: [0.5, 0] });
    this._text(DX + 40, DY - 10, 'R', { mono: true, size: '10px', color: AMBER, anchor: [0.5, 0] });
    this._text(DX, DY + 120, 'mirror\nplane', { mono: true, size: '8px', color: DIM, anchor: [0.5, 0] });

    // ── Experiment structure ─────────────────────────────────────────────
    this._sectionHead(L, T + 154, '  EXPERIMENT STRUCTURE', AMBER, 560);

    this._text(L + 12, T + 178,
      '46 structured experiments across five Acts, each featuring real scientists whose '
    + 'contributions were suppressed, stolen, or delayed. Level 47 is Endless Mode. '
    + 'Acts I–IV cover organic chirality, charge, and symmetry breaking. '
    + 'Act V introduces metal coordination chemistry and orbital theory.',
      { size: '13px', color: BRIGHT, wrap: 520 });

    // Act strip
    const acts = [
      { label: 'ACT I', sub: 'L 1–9',  color: CYAN,  note: 'Chirality fundamentals' },
      { label: 'ACT II',sub: 'L10–18', color: VIO,   note: 'Synthesis & resistance' },
      { label: 'ACT III',sub:'L19–27', color: AMBER, note: 'Advanced invariants' },
      { label: 'ACT IV', sub: 'L28–36',color: GREEN, note: 'Grand synthesis' },
      { label: 'ACT V',  sub: 'L37–46',color: AMBER, note: 'Metals & orbitals' },
      { label: '∞',      sub: 'L47',   color: DIM,   note: 'Endless Mode' },
    ];
    const AX = L + 12, AY = T + 264, AW = (GAME_W / 2 - L - 24) / acts.length;
    acts.forEach(({ label, sub, color, note }, i) => {
      const bx = AX + i * AW;
      this._box(bx, AY, AW - 6, 62, color, 0.28);
      this._text(bx + (AW - 6) / 2, AY + 4,  label, { mono: true, size: '10px', bold: true, color, anchor: [0.5, 0] });
      this._text(bx + (AW - 6) / 2, AY + 22, sub,   { mono: true, size: '8px',  color: DIM,   anchor: [0.5, 0] });
      this._text(bx + (AW - 6) / 2, AY + 38, note,  { size: '10px', color: DIM, anchor: [0.5, 0] });
    });

    // ── Steps ────────────────────────────────────────────────────────────
    this._sectionHead(L, T + 346, '  EACH EXPERIMENT — FOUR STEPS', CYAN, 540);

    const steps = [
      ['①', 'Read the narrative',  "Historical context; the scientist's story of resistance."],
      ['②', 'Build your molecule', 'Use ← → and Q to position atoms. Z toggles charge if applicable.'],
      ['③', 'Send to the lock',    'Press SPACE. The molecule travels through any gates. Both chirality\nand charge (BOTH levels) must match the receptor lock.'],
      ['④', 'Unlock the Codex',    'Full history, benefactors, invariant insight + industry impact unlocked.'],
    ];

    steps.forEach(([num, title, desc], i) => {
      const sy = T + 372 + i * 48;
      this._text(L + 12, sy,      num,   { mono: true, size: '18px', bold: true, color: CYAN });
      this._text(L + 44, sy + 2,  title, { mono: true, size: '11px', bold: true, color: BRIGHT, ls: 2 });
      this._text(L + 44, sy + 20, desc,  { size: '12px', color: DIM, wrap: 480, lsp: 2 });
    });

    // ── RIGHT: CIP chirality system ──────────────────────────────────────
    this._sectionHead(R, T, '  CIP RULES & CHIRALITY', VIO, 520);

    const cipRows = [
      ['CIP Rules',    'Cahn-Ingold-Prelog priority rules assign R or L to a\nchiral centre by substituent atomic number (highest = 1).'],
      ['L (S-form)',   'Substituents counter-clockwise in priority order = L.\nLife\'s universal choice: all 20 amino acids are L-form.'],
      ['R (R-form)',   'Substituents clockwise in priority order = R.\nMost natural sugars (D-glucose, D-ribose) are R-configured.'],
      ['Homochirality','Life chose L-amino acids and D-sugars universally.\nThe reason is still one of biology\'s deepest open questions.'],
      ['Metal ions',   'Coordination chirality (Λ/Δ) follows the same CIP mirror\nrules as carbon. Metal centre = highest CIP priority.'],
    ];

    cipRows.forEach(([title, body], i) => {
      const ry = T + 26 + i * 72;
      this._text(R + 12, ry,      title, { mono: true, size: '10px', bold: true, color: VIO, ls: 2 });
      this._text(R + 12, ry + 18, body,  { size: '12px', color: DIM, wrap: 490, lsp: 3 });
    });

    this._sectionHead(R, T + 388, '  THE BUILD TARGET', AMBER, 520);

    this._text(R + 12, T + 410,
      'The left sidebar shows two separate readouts:\n'
    + '  "LOCK REQUIRES" — the final chirality/charge the receptor demands.\n'
    + '  "BUILD THIS FIRST" — appears on gated levels. This is the state your\n'
    + '   molecule must be in BEFORE entering the gate chain, so it arrives correctly.\n'
    + 'The green ✓ / red ✗ indicator tracks your current pre-gate state.',
      { size: '12px', color: BRIGHT, wrap: 490, lsp: 4 });

    this._text(R + 12, T + 516,
      'BOTH invariant (Emmy Noether levels): chirality AND charge must both match.\n'
    + 'Press Z to toggle charge. The sidebar charge readout and BUILD TARGET\n'
    + 'update immediately. Charge is independent of chirality — track each separately.',
      { size: '12px', color: DIM, wrap: 490, lsp: 3 });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // PAGE 3 — GATES & MOLECULE MECHANICS
  // ═══════════════════════════════════════════════════════════════════════════
  _buildMechanics() {
    const L = 56, R = GAME_W / 2 + 52;
    const T = 98;

    // ── LEFT: Screen layout ──────────────────────────────────────────────
    this._sectionHead(L, T, '  PUZZLE SCREEN LAYOUT', CYAN, 540);

    const regions = [
      [CYAN,  'LEFT SIDEBAR',   'Chirality readout, charge, build target, invariant tag, atom key'],
      [AMBER, 'LEFT HALF',      'Your molecule — four atoms around the central carbon/metal'],
      [DIM,   'MIRROR LINE',    'Vertical centreline — right half mirrors left in real-time'],
      [VIO,   'RIGHT HALF',     'Enantiomer auto-generated — read-only visual reference'],
      [GREEN, 'PIPE & LOCK',    'Animation pipe leads to the chiral receptor lock (right edge)'],
      [AMBER, 'RIGHT SIDEBAR',  'Gate sequence, controls list, SEND button, RESET, CODEX'],
    ];

    regions.forEach(([accent, label, desc], i) => {
      const iy = T + 28 + i * 40;
      this._dot(L + 10, iy + 10, 5, accent);
      this._text(L + 24, iy + 2,  label, { mono: true, size: '10px', bold: true, color: accent, ls: 2 });
      this._text(L + 24, iy + 18, desc,  { size: '12px', color: DIM });
    });

    // ── Gates ────────────────────────────────────────────────────────────
    this._sectionHead(L, T + 270, '  PLANNING GATE SEQUENCES', AMBER, 540);

    this._text(L + 12, T + 294,
      'Gates transform your molecule during flight. The CORRECT strategy is to work '
    + 'BACKWARDS from the lock: what must my molecule be just before the lock? Before the '
    + 'last gate? Before the second-to-last? That final answer is what you BUILD.',
      { size: '13px', color: BRIGHT, wrap: 510 });

    // Mirror parity table
    const tableY = T + 362;
    this._box(L + 12, tableY, 500, 120, CYAN, 0.3);
    const tRows = [
      ['GATE COUNT',  'NET CHIRALITY EFFECT',        'NOTES'],
      ['0 gates',     'Unchanged',                    'Build the pre-gate = lock directly'],
      ['1 mirror',    'Inverted',                     'Build opposite chirality from lock'],
      ['2 mirrors',   'Restored (identity)',           'Build same chirality as lock'],
      ['filter_l',    'Only L survives (constraint)',  'Must build L before this gate'],
      ['filter_r',    'Only R survives (constraint)',  'Must build R before this gate'],
      ['charge gate', 'Charge sign inverted',          'Chirality UNCHANGED; use Z key'],
    ];

    tRows.forEach(([a, b, c], i) => {
      const ty = tableY + 10 + i * 16;
      const hdr = i === 0;
      this._text(L + 24,  ty, a, { mono: true, size: hdr ? '7px' : '9px', color: hdr ? DIM : BRIGHT, bold: !hdr, ls: hdr ? 2 : 0 });
      this._text(L + 190, ty, b, { size: hdr ? '11px' : '12px', color: hdr ? DIM : BRIGHT });
      this._text(L + 380, ty, c, { size: '11px', color: DIM });
    });

    // ── RIGHT: Scoring system ─────────────────────────────────────────────
    this._sectionHead(R, T, '  SCORING  (ENDLESS MODE)', VIO, 520);

    const scoreRows = [
      ['+10',   'pts',  CYAN,  'Base score — every correct chirality solve'],
      ['×N',    'str',  AMBER, 'Streak multiplier — consecutive correct solves'],
      ['saved', 'best', CYAN,  'High score stored in browser localStorage'],
      ['top 10','LB',   VIO,   'Leaderboard — submit name on ESC exit from Endless'],
    ];

    scoreRows.forEach(({ 0: val, 1: unit, 2: accent, 3: desc }, i) => {
      const sy = T + 28 + i * 58;
      this._box(R + 8, sy - 4, 80, 46, accent, 0.3);
      this._text(R + 48, sy + 2,  val,  { mono: true, size: '18px', bold: true, color: accent, anchor: [0.5, 0] });
      this._text(R + 48, sy + 26, unit, { mono: true, size: '8px',  color: DIM, ls: 2, anchor: [0.5, 0] });
      this._text(R + 98, sy + 12, desc, { size: '13px', color: BRIGHT, wrap: 450 });
    });

    // ── Invariant law ─────────────────────────────────────────────────────
    this._sectionHead(R, T + 264, '  INVARIANT LAW  (Noether)', AMBER, 520);

    this._text(R + 12, T + 288,
      'Chirality is conserved under rotation & translation '
    + 'but INVERTED under reflection. '
    + 'Noether\'s theorem: every symmetry → conservation law. '
    + 'Chirality is the conserved quantity of mirror symmetry.',
      { size: '13px', color: BRIGHT, wrap: 490 });

    this._box(R + 12, T + 356, 480, 40, CYAN, 0.45);
    this._text(R + 12 + 240, T + 368,
      'rotate(M) = M          reflect(M) = M̄', {
      mono: true, size: '12px', bold: true, color: CYAN, ls: 1, anchor: [0.5, 0],
    });

    // ── Charge mechanics ──────────────────────────────────────────────────
    this._sectionHead(R, T + 416, '  CHARGE MECHANICS  (BOTH Levels)', VIO, 520);

    this._text(R + 12, T + 440,
      'Levels marked BOTH require both correct chirality AND correct charge at the lock. '
    + 'The CHARGE gate inverts sign (+1 → −1 or vice versa). '
    + 'Press Z to toggle your molecule\'s starting charge before sending. '
    + 'Charge and chirality are independent — each transforms separately.',
      { size: '12px', color: DIM, wrap: 490, lsp: 3 });

    this._sectionHead(R, T + 516, '  CP_SYMMETRY LEVELS  (Wu)', AMBER, 520);

    this._text(R + 12, T + 540,
      'CP_SYMMETRY tag: charge conjugation (C) and parity (P) are both broken. '
    + 'Three gates: mirror → charge → mirror. Two mirrors cancel chirality; '
    + 'one charge gate inverts sign. Net effect: same chirality as start, inverted charge.',
      { size: '12px', color: DIM, wrap: 490, lsp: 3 });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // PAGE 4 — SCIENTISTS & INVARIANTS
  // ═══════════════════════════════════════════════════════════════════════════
  _buildScientists() {
    const L  = 40;
    const T  = 94;
    const PW = GAME_W - L * 2;

    this._text(L + 12, T,
      'Every experiment is grounded in real suppressed or stolen science. '
    + 'Each Codex entry names the scientist\'s benefactors — the people who believed in them against the current. '
    + 'Five Acts. 46 experiments. 33+ scientists.',
      { size: '12px', color: DIM, wrap: PW - 20 });

    // ── 3-column scientist grid — all Acts ───────────────────────────────
    const COLS = 3;
    const CW   = (PW - 12 * (COLS - 1)) / COLS;
    const RH   = 112;
    const GY   = T + 46;

    const scientists = [
      // Act I
      { lv:'01', act:'I',  name:'Louis Pasteur',          year:'1848', inv:'CHIRALITY',    accent:CYAN,
        note:'Discovered molecular handedness by sorting tartrate crystals by hand. Founded stereochemistry.' },
      { lv:'02', act:'I',  name:'Ida Noddack',             year:'1934', inv:'CHIRALITY',    accent:CYAN,
        note:'Predicted nuclear fission 4 years before Hahn. Credit denied. Also co-discovered element 75.' },
      { lv:'03', act:'I',  name:'Frances Kelsey',          year:'1960', inv:'CHIRALITY',    accent:AMBER,
        note:'FDA pharmacologist who blocked thalidomide in the US for 20 months under industry pressure.' },
      { lv:'04', act:'I',  name:'Percy Julian',            year:'1949', inv:'CHIRALITY',    accent:GREEN,
        note:'Synthesised cortisone from soybeans. Home bombed twice by racists. Held 130+ patents.' },
      { lv:'05', act:'I',  name:'Emmy Noether',            year:'1915', inv:'BOTH',         accent:VIO,
        note:'Every symmetry → conservation law. Taught unpaid under Hilbert\'s name. Exiled 1933.' },
      { lv:'06', act:'I',  name:'Chien-Shiung Wu',         year:'1956', inv:'CP SYMMETRY',  accent:AMBER,
        note:'Proved parity violation in beta decay. Lee & Yang received the Nobel. Wu was not included.' },
      { lv:'07', act:'I',  name:'Rosalind Franklin',       year:'1952', inv:'CHIRALITY',    accent:CYAN,
        note:'Photo 51 — sharpest X-ray of DNA ever made. Watson & Crick used it without consent.' },
      { lv:'08', act:'I',  name:'Franklin (cont.)',         year:'1953', inv:'CHIRALITY',    accent:CYAN,
        note:'Unit cell data shared by MRC without her knowledge. Was decisive to the double helix.' },
      { lv:'09', act:'I',  name:'Dorothy Hodgkin',         year:'1969', inv:'BOTH',         accent:GREEN,
        note:'Solved insulin (34-yr project), penicillin, B12 — with severe rheumatoid arthritis. Nobel 1964.' },
      // Act II
      { lv:'10', act:'II', name:'Lise Meitner',            year:'1938', inv:'CHIRALITY',    accent:CYAN,
        note:'Provided theory of nuclear fission. Fled Nazis. Nominated 48× for Nobel. Never received it.' },
      { lv:'11', act:'II', name:'Carl Djerassi',           year:'1951', inv:'CHIRALITY',    accent:VIO,
        note:'Synthesised norethindrone — the first oral contraceptive. Founded Syntex.' },
      { lv:'12', act:'II', name:'Stephanie Kwolek',        year:'1965', inv:'CHIRALITY',    accent:CYAN,
        note:'Discovered Kevlar — 5× stronger than steel per weight. Supervisor refused to spin her solution.' },
      { lv:'13', act:'II', name:'Cecilia Payne-Gaposchkin',year:'1925', inv:'CHIRALITY',    accent:AMBER,
        note:'Proved stars are mostly hydrogen. Advisor called it impossible. Published it 4 years later.' },
      { lv:'14', act:'II', name:'Alice Ball',              year:'1915', inv:'CHIRALITY',    accent:GREEN,
        note:'First injectable leprosy treatment. Died at 23. Supervisor published her method as his own.' },
      { lv:'15', act:'II', name:'Katharine Burr Blodgett', year:'1938', inv:'CHIRALITY',    accent:CYAN,
        note:'Invented non-reflective glass. First woman scientist at GE Research. PhD from Cambridge.' },
      { lv:'16', act:'II', name:'Chika Kuroda',            year:'1913', inv:'BOTH',         accent:VIO,
        note:'Isolated carthamin and shikonin. 2nd Japanese woman to earn a chemistry doctorate.' },
      { lv:'17', act:'II', name:'Wang Zhenyi',             year:'1793', inv:'CHIRALITY',    accent:AMBER,
        note:'Astronomer, mathematician, poet — died at 29. Demonstrated lunar eclipses with a lamp and mirror.' },
      { lv:'18', act:'II', name:'Nettie Stevens',          year:'1905', inv:'BOTH',         accent:GREEN,
        note:'Identified X/Y sex chromosomes. Credit given to Wilson. Stevens called a "mere observer".' },
      // Act III
      { lv:'19', act:'III',name:'Hertha Ayrton',           year:'1901', inv:'CHIRALITY',    accent:CYAN,
        note:'First woman to present to the Royal Society. Electric arc research lit every city. WWI: Ayrton fan.' },
      { lv:'20', act:'III',name:'Kathleen Lonsdale',       year:'1929', inv:'CHIRALITY',    accent:VIO,
        note:'Proved benzene is planar. First women elected to the Royal Society (with Stephenson). Quaker pacifist.' },
      { lv:'21', act:'III',name:'Maud Menten',             year:'1913', inv:'BOTH',         accent:AMBER,
        note:'Co-derived the Michaelis-Menten equation. Most cited equation in biochemistry. Never given a chair.' },
      { lv:'22', act:'III',name:'Tu Youyou',               year:'1972', inv:'CHIRALITY',    accent:GREEN,
        note:'Discovered artemisinin — the most effective antimalarial ever. Tested it on herself. Nobel 2015.' },
      { lv:'23', act:'III',name:'Flossie Wong-Staal',      year:'1984', inv:'BOTH',         accent:CYAN,
        note:'First to clone HIV and map its genome. Foundation for all HIV diagnostics and antiretrovirals.' },
      { lv:'24', act:'III',name:'Jocelyn Bell Burnell',    year:'1967', inv:'CHIRALITY',    accent:VIO,
        note:'Discovered pulsars as a graduate student. Hewish & Ryle received the Nobel. Donated prize money.' },
      { lv:'25', act:'III',name:'Chandra Prescod-Weinstein',year:'2010s',inv:'BOTH',        accent:AMBER,
        note:'Axion dark matter physicist and science justice advocate. Identity transformation level.' },
      { lv:'26', act:'III',name:'Cornelia Bargmann',       year:'1993', inv:'CHIRALITY',    accent:GREEN,
        note:'Mapped olfactory circuits of C. elegans — showed single neurons distinguish enantiomers.' },
      { lv:'27', act:'III',name:'Jennifer Doudna',         year:'2012', inv:'BOTH',         accent:CYAN,
        note:'Co-developed CRISPR-Cas9. First all-female Nobel pair in chemistry (with Charpentier, 2020).' },
    ];

    scientists.forEach(({ lv, act, name, year, inv, accent, note }, i) => {
      const col  = i % COLS;
      const row  = Math.floor(i / COLS);
      const cx2  = L + col * (CW + 12);
      const cy2  = GY + row * RH;

      this._box(cx2, cy2, CW, RH - 6, accent, 0.18);
      this._text(cx2 + 8,    cy2 + 4,  `L${lv}·${act}`,  { mono: true, size: '7px',  color: accent, ls: 1 });
      this._text(cx2 + CW - 8, cy2 + 4, year,             { mono: true, size: '7px',  color: DIM, anchor: [1, 0] });
      this._text(cx2 + 8,    cy2 + 18, name,              { mono: true, size: '9px',  bold: true, color: BRIGHT, wrap: CW - 16 });
      this._text(cx2 + 8,    cy2 + 34, inv,               { mono: true, size: '6px',  color: accent, ls: 2 });
      this._text(cx2 + 8,    cy2 + 46, note,              { size: '10px', color: DIM, wrap: CW - 16, lsp: 1 });
    });

    // Acts IV & V note below grid
    const noteY = GY + 9 * RH + 4;
    this._box(L + 12, noteY, PW - 24, 48, AMBER, 0.25);
    this._text(L + 24, noteY + 6,
      'Act IV (L28–36): Vera Rubin · Margaret Dayhoff · Isabella Karle · Gertrude Elion · June Almeida · Robert Corey · Stanley Prusiner\n'
    + 'Act V (L37–46): Alfred Werner · Barnett Rosenberg · Hans Fischer · Kathleen Copper Enzymes · Nicolaus Epiotis · Paul Walden · Derek Barton · Corey/Noyori · Noyori/Rhenium',
      { size: '10px', color: AMBER, wrap: PW - 48, lsp: 2 });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // PAGE 5 — ENDLESS MODE & SCORING
  // ═══════════════════════════════════════════════════════════════════════════
  _buildEndlessMode() {
    const L = 56, R = GAME_W / 2 + 52;
    const T = 98;

    // ── LEFT ─────────────────────────────────────────────────────────────
    this._sectionHead(L, T, '  ENDLESS MODE OVERVIEW', AMBER, 540);

    this._text(L + 12, T + 26,
      'Endless Mode (Level 47) unlocks after completing any structured experiment '
    + 'or by clicking the ∞ card on Level Select. '
    + 'It draws from a catalogue of 238 real chiral molecules shuffled via Fisher-Yates. '
    + 'Each round gives you a different compound\'s actual atom layout.',
      { size: '13px', color: BRIGHT, wrap: 510 });

    this._text(L + 12, T + 108,
      'The lock chirality is set to match that compound\'s natural form. '
    + 'After each correct solve, a compound info card shows its scientific history. '
    + 'The queue reshuffles when exhausted — the game never ends.',
      { size: '13px', color: DIM, wrap: 510 });

    // Catalogue breakdown
    this._sectionHead(L, T + 164, '  COMPOUND CATALOGUE  (238 entries)', GREEN, 540);

    const sectors = [
      [GREEN,  'Amino acids & analogues', '~30 compounds — L/D forms, unusual amino acids, collagen chemistry'],
      [CYAN,   'Sugars & carbohydrates',  '~12 — D-glucose, L-fucose, D-ribose, D-fructose, D-galactose'],
      [VIO,    'Steroids & hormones',     '~14 — testosterone, estradiol, cortisol, DHEA, diosgenin'],
      [AMBER,  'Antibiotics',             '~10 — ampicillin, vancomycin, chloramphenicol, cephalexin'],
      [RED,    'Analgesics & CNS drugs',  '~18 — morphine, ketamine, LSD, thalidomide, fluoxetine, MDMA'],
      [CYAN,   'Cardiovascular drugs',    '~8  — metoprolol, atorvastatin, warfarin, amlodipine'],
      [GREEN,  'Antivirals',              '~10 — oseltamivir, abacavir, efavirenz, ribavirin, artemisinin'],
      [VIO,    'Terpenes & pheromones',   '~12 — limonene, menthol, carvone, disparlure, muscone'],
      [AMBER,  'Agrochemicals & catalysts','~10 — BINAP, DIPAMP, Sharpless tartrate, metolachlor'],
      [DIM,    'Metal coordination',      '~8  — Werner Co³⁺, oxaliplatin, Ru-BINAP, haemoglobin, chlorophyll'],
    ];

    sectors.forEach(([accent, sector, desc], i) => {
      const sy = T + 192 + i * 34;
      this._dot(L + 12, sy + 9, 5, accent);
      this._text(L + 26, sy + 1,  sector, { mono: true, size: '10px', bold: true, color: accent, ls: 2 });
      this._text(L + 26, sy + 17, desc,   { size: '11px', color: DIM, wrap: 480 });
    });

    // Loop explanation
    this._sectionHead(L, T + 540, '  THE ENDLESS LOOP', CYAN, 540);
    this._text(L + 12, T + 562,
      'When the queue empties it refills and reshuffles. '
    + 'Press ESC to exit — if score qualifies for the top 10 a name entry appears.',
      { size: '12px', color: DIM, wrap: 510 });

    // ── RIGHT ─────────────────────────────────────────────────────────────
    this._sectionHead(R, T, '  SCORING', GREEN, 520);

    const sboxes = [
      { val: '+10', label: 'BASE',   accent: GREEN, desc: 'Points per correct chirality match' },
      { val: '×N',  label: 'STREAK', accent: AMBER, desc: 'Multiplier: N consecutive wins without reset' },
      { val: 'best',label: 'SAVED',  accent: CYAN,  desc: 'High score persists in browser localStorage' },
      { val: 'top\n10', label: 'LB', accent: VIO,   desc: 'Enter name on ESC — placed in leaderboard' },
    ];

    sboxes.forEach(({ val, label, accent, desc }, i) => {
      const by = T + 28 + i * 64;
      this._box(R + 8, by, 88, 54, accent, 0.4);
      this._text(R + 8 + 44, by + 6,  val,   { mono: true, size: '18px', bold: true, color: accent, anchor: [0.5, 0] });
      this._text(R + 8 + 44, by + 36, label, { mono: true, size: '7px',  color: DIM, ls: 2, anchor: [0.5, 0] });
      this._text(R + 104, by + 16, desc, { size: '13px', color: BRIGHT, wrap: 440 });
    });

    // Leaderboard flow
    this._sectionHead(R, T + 292, '  LEADERBOARD FLOW', AMBER, 520);

    const flowSteps = [
      '1.  Launch Endless Mode from Level Select or any experiment that unlocks it.',
      '2.  Solve rounds — chirality badge must match the lock. Streaks multiply score.',
      '3.  Press ESC to exit at any time.',
      '4.  If your score qualifies for the top 10, a name entry box appears.',
      '5.  Type name (max 18 chars) and press ENTER or tap SUBMIT.',
      '6.  The Leaderboard page opens automatically showing your placement.',
    ];

    flowSteps.forEach((step, i) => {
      this._text(R + 12, T + 320 + i * 30, step, {
        size: '12px', color: i % 2 === 0 ? BRIGHT : DIM, wrap: 500,
      });
    });

    // Reset note
    this._box(R + 8, T + 506, 540, 72, RED, 0.22);
    this._text(R + 20, T + 516,
      '⚠  RESET PROGRESS  (R key on Level Select or button top-right):\n'
    + 'Clears all completed experiment records and relocks levels. '
    + 'Leaderboard scores are NOT affected — they live in separate storage. '
    + 'A confirmation dialog appears before any data is erased.',
      { size: '11px', color: RED, wrap: 516, lsp: 3 });

    // localStorage note
    this._box(R + 8, T + 592, 540, 52, DIM, 0.18);
    this._text(R + 20, T + 602,
      'All progress is stored in your browser\'s localStorage. '
    + 'Clearing site data in browser settings will erase everything. '
    + 'Export / backup is not currently supported.',
      { size: '11px', color: DIM, wrap: 516, lsp: 3 });
  }
}
