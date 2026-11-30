import Phaser from 'phaser';
import { GAME_W, GAME_H, COLORS, ATOM_TYPES } from '../config.js';
import { drawTetrahedralMolecule, mirrorAtoms, rotateAtoms } from '../utils.js';
import { getLeaderboard } from '../leaderboard.js';

// Atom palette — exactly the hex strings used for atom circles throughout the game
const ATOM_COLORS = Object.values(ATOM_TYPES).map(a => a.hex);
// ['#607d8b','#eceff1','#ef5350','#42a5f5','#ffa726']

// Wider neon palette for the (c) 2026 glow — full spectrum neon stops
const NEON_COLORS = [
  '#ff0080',  // hot pink
  '#ff4400',  // neon orange-red
  '#ffaa00',  // amber
  '#aaff00',  // chartreuse
  '#00ffaa',  // neon mint
  '#00e5ff',  // cyan (matches game)
  '#0088ff',  // electric blue
  '#aa00ff',  // violet
  '#ff00cc',  // magenta
];

// Parse '#rrggbb' → {r,g,b}  (module-level for NEON_COLORS too)
function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16),
  };
}

export class MenuScene extends Phaser.Scene {
  constructor() { super('MenuScene'); }

  create() {
    this._t = 0;
    this._rotation = 0;
    this._particles = [];
    this._labels = [];
    this._creditLetters = [];   // { obj: Text, colorPhase: number, dir: 1|-1, neon?: bool }
    this._neonPhase = 0;        // shared phase for (c) 2026 neon cycle
    this._glowGfx   = null;     // graphics layer for neon bloom (drawn under text)

    // ── Background ──────────────────────────────────────────────────────────
    this.add.image(GAME_W / 2, GAME_H / 2, 'menu-bg')
      .setDisplaySize(GAME_W, GAME_H).setAlpha(0.4);

    // Vignette overlay
    const vig = this.add.graphics();
    vig.fillGradientStyle(0x020710, 0x020710, 0x020710, 0x020710, 1, 1, 0.2, 0.2);
    vig.fillRect(0, 0, GAME_W, GAME_H);

    // Grid
    const grid = this.add.graphics();
    grid.lineStyle(1, COLORS.GRID, 1);
    for (let x = 0; x <= GAME_W; x += 64) grid.lineBetween(x, 0, x, GAME_H);
    for (let y = 0; y <= GAME_H; y += 64) grid.lineBetween(0, y, GAME_W, y);

    // Mirror line
    this.add.graphics()
      .lineStyle(1, 0x1e3444, 1)
      .lineBetween(GAME_W / 2, 0, GAME_W / 2, GAME_H);

    // Molecule graphics layer (updated in update())
    this._molGfx  = this.add.graphics();
    // Neon glow layer — drawn on top of molecules but under text (depth 0.5 = default 0)
    this._glowGfx = this.add.graphics().setDepth(0);

    // ── Static UI ──────────────────────────────────────────────────────────
    this._buildTitle();
    this._buildButtons();
    this._buildFooter();

    // Demo molecule atoms
    this._atoms = [
      { type: 'H',    angle: -Math.PI / 2, dist: 90 },
      { type: 'OH',   angle: 0,             dist: 90 },
      { type: 'COOH', angle: Math.PI / 2,  dist: 90 },
      { type: 'NH2',  angle: Math.PI,       dist: 90 },
    ];

    // Spawn ambient particles
    for (let i = 0; i < 40; i++) this._spawnParticle(true);

    // ── Music ──────────────────────────────────────────────────────────────
    this._musicManager = this.registry.get('musicManager');
    if (this._musicManager) {
      this._musicManager.stopAllMusic();
      this._musicManager.playTrack('titlebgm');
      this._musicManager.createNowPlayingText(this);
      this._musicManager.createVolumeSlider(this);
    }

    this.cameras.main.fadeIn(800, 2, 7, 16);
  }

  _buildTitle() {
    this.add.text(GAME_W / 2, 48, "NOETHER'S INVARIANTS  ·  A PUZZLE OF HANDEDNESS", {
      fontFamily: 'Space Mono', fontSize: '11px',
      color: COLORS.TEXT_DIM, letterSpacing: 4,
    }).setOrigin(0.5);

    this.add.text(GAME_W / 2, 124, 'CHIRAL\nMIRROR', {
      fontFamily: 'Space Mono', fontSize: '70px', fontStyle: 'bold',
      color: COLORS.TEXT_BRIGHT, letterSpacing: 8,
      align: 'center', lineSpacing: -8,
    }).setOrigin(0.5).setShadow(0, 0, '#00e5ff', 20, false, true);

    // ── Rotating copyright credit ──────────────────────────────────────────
    // Each letter orbits its own centre-point at the same angular rate as the
    // demo molecules. "Douglas" / "P." rotate CW; "Stoothoff" CCW. Space chars
    // are invisible spacers. Color cycles independently per letter through the
    // atom palette.
    this._buildCreditLine();

    this.add.graphics()
      .lineStyle(1, COLORS.CYAN_DIM, 0.4)
      .lineBetween(GAME_W / 2 - 300, 224, GAME_W / 2 + 300, 224);

    this.add.text(GAME_W / 2, 240, 'In 1848, Pasteur discovered that life is left-handed.', {
      fontFamily: 'Rajdhani', fontSize: '18px', color: '#5a8a9a',
    }).setOrigin(0.5);

    this.add.text(GAME_W / 2, 264, 'Build molecules · Mirror them · Only one fits the lock.', {
      fontFamily: 'Rajdhani', fontSize: '17px', color: '#3a5a6a',
    }).setOrigin(0.5);

    // Molecule half labels
    this.add.text(GAME_W / 2 - 165, GAME_H - 88, 'L-ENANTIOMER', {
      fontFamily: 'Space Mono', fontSize: '10px',
      color: COLORS.TEXT_CYAN, letterSpacing: 3,
    }).setOrigin(0.5);
    this.add.text(GAME_W / 2 + 165, GAME_H - 88, 'R-ENANTIOMER', {
      fontFamily: 'Space Mono', fontSize: '10px',
      color: COLORS.TEXT_AMBER, letterSpacing: 3,
    }).setOrigin(0.5);
    this.add.text(GAME_W / 2, GAME_H - 88, 'mirror plane', {
      fontFamily: 'Space Mono', fontSize: '9px',
      color: COLORS.TEXT_DIM, fontStyle: 'italic',
    }).setOrigin(0.5);
  }

  _buildCreditLine() {
    const FONT_SIZE  = '11px';
    const CHAR_W     = 7.7;
    const LETTER_GAP = 0.5;
    const STEP       = CHAR_W + LETTER_GAP;
    const LINE_Y     = 200;

    // neon:true = belongs to the bright "(c) 2026" glow group (wider palette, no rotation)
    const segments = [
      { text: '(c)',       dir: 0, neon: true  },
      { text: ' ',         dir: 0, neon: false },
      { text: '2026',      dir: 0, neon: true  },
      { text: ' ',         dir: 0, neon: false },
      { text: 'Douglas',   dir:  1, neon: false },
      { text: ' ',         dir: 0, neon: false },
      { text: 'P.',        dir:  1, neon: false },
      { text: ' ',         dir: 0, neon: false },
      { text: 'Stoothoff', dir: -1, neon: false },
    ];

    const chars = [];
    for (const seg of segments) {
      for (const ch of seg.text) {
        chars.push({ ch, dir: seg.dir, neon: seg.neon });
      }
    }

    const totalW = chars.length * STEP - LETTER_GAP;
    let curX     = GAME_W / 2 - totalW / 2 + CHAR_W / 2;

    chars.forEach(({ ch, dir, neon }, i) => {
      if (ch === ' ') { curX += STEP; return; }

      const colorPhase = (i / chars.length) * Math.PI * 2;
      const startIdx   = Math.floor(Math.random() * ATOM_COLORS.length);

      const obj = this.add.text(curX, LINE_Y, ch, {
        fontFamily: 'Space Mono',
        fontSize: neon ? '13px' : FONT_SIZE,
        fontStyle: (dir !== 0 || neon) ? 'bold' : 'normal',
        color: neon ? NEON_COLORS[0] : ATOM_COLORS[startIdx],
        letterSpacing: 0,
      }).setOrigin(0.5, 0.5).setDepth(2);

      this._creditLetters.push({
        obj,
        x: curX,
        y: LINE_Y,
        colorPhase,
        colorSpeed: neon ? 0.55 + Math.random() * 0.25   // neon cycles faster
                         : 0.18 + Math.random() * 0.14,
        dir,
        neon,
      });

      curX += STEP;
    });
  }

  _buildButtons() {
    const bx = GAME_W / 2, by = GAME_H / 2 + 4;
    const bw = 290, bh = 48;

    const bg = this.add.graphics();
    const txt = this.add.text(bx, by, 'BEGIN EXPERIMENT', {
      fontFamily: 'Space Mono', fontSize: '14px', fontStyle: 'bold',
      color: COLORS.TEXT_BRIGHT, letterSpacing: 5,
    }).setOrigin(0.5).setDepth(2);

    const draw = (hover) => {
      bg.clear();
      bg.fillStyle(hover ? 0x00e5ff : 0x071422, hover ? 0.15 : 0.9);
      bg.fillRoundedRect(bx - bw / 2, by - bh / 2, bw, bh, 6);
      bg.lineStyle(hover ? 2 : 1, hover ? 0x00e5ff : COLORS.CYAN_DIM, 1);
      bg.strokeRoundedRect(bx - bw / 2, by - bh / 2, bw, bh, 6);
      txt.setColor(hover ? COLORS.TEXT_CYAN : COLORS.TEXT_BRIGHT);
    };
    draw(false);

    const hit = this.add.rectangle(bx, by, bw, bh, 0x000000, 0)
      .setInteractive({ useHandCursor: true }).setDepth(3);
    hit.on('pointerover', () => draw(true));
    hit.on('pointerout',  () => draw(false));
    hit.on('pointerdown', () => {
      this.cameras.main.fadeOut(500, 2, 7, 16);
      this.time.delayedCall(520, () => this.scene.start('LevelSelectScene'));
    });

    // ── Secondary buttons row ─────────────────────────────────────────────
    const row2Y = by + bh / 2 + 24;
    const btnW2 = 170, btnH2 = 34;
    const GAP2  = 14;

    // Helper to make a small secondary button
    const makeBtn2 = (cx, label, textColor, accentHex, accentDim, onClick) => {
      const bbg = this.add.graphics();
      const btxt = this.add.text(cx, row2Y, label, {
        fontFamily: 'Space Mono', fontSize: '10px', fontStyle: 'bold',
        color: textColor, letterSpacing: 4,
      }).setOrigin(0.5).setDepth(2);

      const redraw = (hover) => {
        bbg.clear();
        bbg.fillStyle(hover ? accentHex : 0x0a0e14, hover ? 0.12 : 0.8);
        bbg.fillRoundedRect(cx - btnW2 / 2, row2Y - btnH2 / 2, btnW2, btnH2, 5);
        bbg.lineStyle(hover ? 2 : 1, accentHex, hover ? 0.9 : accentDim);
        bbg.strokeRoundedRect(cx - btnW2 / 2, row2Y - btnH2 / 2, btnW2, btnH2, 5);
        btxt.setColor(hover ? COLORS.TEXT_BRIGHT : textColor);
      };
      redraw(false);

      const bhit = this.add.rectangle(cx, row2Y, btnW2, btnH2, 0, 0)
        .setInteractive({ useHandCursor: true }).setDepth(3);
      bhit.on('pointerover', () => redraw(true));
      bhit.on('pointerout',  () => redraw(false));
      bhit.on('pointerdown', onClick);
    };

    // Leaderboard button (left of pair)
    const lbCX = bx - btnW2 / 2 - GAP2 / 2;
    makeBtn2(lbCX, '◈ LEADERBOARD', COLORS.TEXT_AMBER, COLORS.AMBER, 0.3,
      () => this._openLeaderboardOverlay());

    // Help / Splash button (right of pair)
    const helpCX = bx + btnW2 / 2 + GAP2 / 2;
    makeBtn2(helpCX, '?  HOW TO PLAY', COLORS.TEXT_CYAN, COLORS.CYAN, 0.28,
      () => {
        if (this._musicManager && this._musicManager.nowPlayingContainer) {
          try { if (this._musicManager.nowPlayingContainer.active) this._musicManager.nowPlayingContainer.destroy(); } catch(e) {}
          this._musicManager.nowPlayingContainer = null;
        }
        this.cameras.main.fadeOut(400, 2, 7, 16);
        this.time.delayedCall(420, () => this.scene.start('SplashScene', { page: 0 }));
      });

    // ── Attract-mode hint: "Press X for help" ────────────────────────────
    this._xHint = this.add.text(GAME_W / 2, row2Y + btnH2 / 2 + 18, '[ X ] — Command Reference & Guide', {
      fontFamily: 'Space Mono', fontSize: '9px',
      color: COLORS.TEXT_DIM, letterSpacing: 3,
    }).setOrigin(0.5).setDepth(2);

    // X key launches splash from page 0
    this._keyX = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.X);
  }

  _openLeaderboardOverlay() {
    // Transition to LevelSelectScene and auto-open the leaderboard panel there
    this.cameras.main.fadeOut(400, 2, 7, 16);
    this.time.delayedCall(420, () =>
      this.scene.start('LevelSelectScene', { showLeaderboard: true })
    );
  }

  _buildFooter() {
    this.add.graphics()
      .lineStyle(1, COLORS.PANEL_BORDER, 1)
      .lineBetween(60, GAME_H - 26, GAME_W - 60, GAME_H - 26);

    this.add.text(GAME_W / 2, GAME_H - 14,
      'Pasteur · Noddack · Kelsey · Julian · Noether · Wu · Franklin · Hodgkin · Meitner · Djerassi · Cornforth · Prelog', {
      fontFamily: 'Space Mono', fontSize: '9px',
      color: '#8abacc', letterSpacing: 2,
    }).setOrigin(0.5);
  }

  _spawnParticle(init) {
    this._particles.push({
      x:     Phaser.Math.Between(0, GAME_W),
      y:     init ? Phaser.Math.Between(0, GAME_H) : GAME_H + 6,
      vx:    Phaser.Math.FloatBetween(-0.2, 0.2),
      vy:    Phaser.Math.FloatBetween(-0.45, -0.12),
      size:  Phaser.Math.FloatBetween(1, 2.5),
      alpha: Phaser.Math.FloatBetween(0.06, 0.32),
      color: Phaser.Math.Between(0, 1) ? COLORS.CYAN : COLORS.AMBER,
    });
  }

  update(time, delta) {
    this._t += delta / 1000;
    const dt = delta / 1000;

    // X key → open splash at page 0
    if (this._keyX && Phaser.Input.Keyboard.JustDown(this._keyX)) {
      if (this._musicManager && this._musicManager.nowPlayingContainer) {
        try { if (this._musicManager.nowPlayingContainer.active) this._musicManager.nowPlayingContainer.destroy(); } catch(e) {}
        this._musicManager.nowPlayingContainer = null;
      }
      this.cameras.main.fadeOut(400, 2, 7, 16);
      this.time.delayedCall(420, () => this.scene.start('SplashScene', { page: 0 }));
    }

    // Pulse the X hint text
    if (this._xHint) {
      this._xHint.setAlpha(0.35 + 0.35 * Math.sin(this._t * 2.2));
    }

    const g  = this._molGfx;
    g.clear();
    this._glowGfx.clear();

    // Rotate and mirror demo molecules
    this._rotation += 0.0025;
    const rAtoms = rotateAtoms(this._atoms, this._rotation);
    const mAtoms = mirrorAtoms(rAtoms);
    const molY   = GAME_H / 2 + 82 + Math.sin(this._t * 0.55) * 10;

    drawTetrahedralMolecule(g, GAME_W / 2 - 160, molY, rAtoms, 0.76, 0.92);
    drawTetrahedralMolecule(g, GAME_W / 2 + 160, molY, mAtoms, 0.76, 0.92);

    // ── Shared neon phase (faster than atom cycle) ────────────────────────
    this._neonPhase += 0.72 * dt;

    // ── Animate credit letters ────────────────────────────────────────────
    const nAtom  = ATOM_COLORS.length;
    const nNeon  = NEON_COLORS.length;

    for (const ltr of this._creditLetters) {
      if (ltr.dir !== 0) {
        ltr.obj.setRotation(this._rotation * ltr.dir);
      }

      ltr.colorPhase += ltr.colorSpeed * dt;

      if (ltr.neon) {
        // ── Neon chars: cycle through full NEON_COLORS palette ───────────
        const fi   = ((this._neonPhase % (Math.PI * 2)) / (Math.PI * 2)) * nNeon;
        const idxA = Math.floor(fi) % nNeon;
        const idxB = (idxA + 1) % nNeon;
        const t    = fi - Math.floor(fi);

        const ca = hexToRgb(NEON_COLORS[idxA]);
        const cb = hexToRgb(NEON_COLORS[idxB]);
        const r  = Math.round(ca.r + (cb.r - ca.r) * t);
        const gg = Math.round(ca.g + (cb.g - ca.g) * t);
        const b  = Math.round(ca.b + (cb.b - ca.b) * t);
        const col = `rgb(${r},${gg},${b})`;
        ltr.obj.setColor(col);
        ltr.obj.setAlpha(1);

        // Phaser setShadow for text bloom glow
        ltr.obj.setShadow(0, 0, col, 10, false, true);

        // Extra soft radial bloom on the glow layer (concentric circles fading out)
        const hexCol = (r << 16) | (gg << 8) | b;
        const pulse  = 0.7 + 0.3 * Math.sin(this._t * 3.2 + ltr.x * 0.04);
        for (let ring = 3; ring >= 1; ring--) {
          this._glowGfx.fillStyle(hexCol, (0.04 * ring) * pulse);
          this._glowGfx.fillCircle(ltr.x, ltr.y, ring * 9);
        }

      } else {
        // ── Normal name letters: cycle through atom palette ───────────────
        const fi   = ((ltr.colorPhase % (Math.PI * 2)) / (Math.PI * 2)) * nAtom;
        const idxA = Math.floor(fi) % nAtom;
        const idxB = (idxA + 1) % nAtom;
        const t    = fi - Math.floor(fi);

        const ca = hexToRgb(ATOM_COLORS[idxA]);
        const cb = hexToRgb(ATOM_COLORS[idxB]);
        const r  = Math.round(ca.r + (cb.r - ca.r) * t);
        const gg = Math.round(ca.g + (cb.g - ca.g) * t);
        const b  = Math.round(ca.b + (cb.b - ca.b) * t);
        ltr.obj.setColor(`rgb(${r},${gg},${b})`);
        ltr.obj.setShadow(0, 0, null, 0);   // no glow on name letters

        // Static punctuation (dir===0, not neon) stays dim
        if (ltr.dir === 0) ltr.obj.setAlpha(0.38);
      }
    }

    // Ambient particles
    for (let i = this._particles.length - 1; i >= 0; i--) {
      const p = this._particles[i];
      p.x += p.vx;
      p.y += p.vy;
      g.fillStyle(p.color, p.alpha);
      g.fillCircle(p.x, p.y, p.size);
      if (p.y < -6) { this._particles.splice(i, 1); this._spawnParticle(false); }
    }
  }
}
