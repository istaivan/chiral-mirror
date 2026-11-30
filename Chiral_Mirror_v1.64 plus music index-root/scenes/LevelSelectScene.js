import Phaser from 'phaser';
import { GAME_W, GAME_H, COLORS, LEVELS } from '../config.js';
import { drawTetrahedralMolecule } from '../utils.js';
import { getLeaderboard, clearLeaderboard } from '../leaderboard.js';

const CARD_W = 234, CARD_H = 192;
const COLS    = 5;
const PAD_X   = 14, PAD_Y = 18;
const START_Y = 80;

const INV_COLORS = {
  CHIRALITY:   0x00e5ff,
  CHARGE:      0xb388ff,
  BOTH:        0x00e676,
  CP_SYMMETRY: 0xff4081,
};

export class LevelSelectScene extends Phaser.Scene {
  constructor() { super('LevelSelectScene'); }

  create() {
    this._completed  = JSON.parse(localStorage.getItem('chiralCompleted') || '[]');
    // Track which level was just unlocked (passed via scene data)
    const data       = this.scene.settings.data || {};
    this._justUnlocked   = data.justUnlocked   || null;
    this._showLeaderboard = data.showLeaderboard || false;

    // ── Background ──────────────────────────────────────────────────────────
    this.add.image(GAME_W / 2, GAME_H / 2, 'menu-bg')
      .setDisplaySize(GAME_W, GAME_H).setAlpha(0.22);
    this.add.graphics().fillStyle(COLORS.BG, 0.8).fillRect(0, 0, GAME_W, GAME_H);

    const grid = this.add.graphics();
    grid.lineStyle(1, COLORS.GRID, 0.6);
    for (let x = 0; x <= GAME_W; x += 64) grid.lineBetween(x, 0, x, GAME_H);
    for (let y = 0; y <= GAME_H; y += 64) grid.lineBetween(0, y, GAME_W, y);

    this._buildHeader();
    this._buildScrollableCards();
    this._buildFooter();
    this._buildScrollbar();

    // ── Scroll input ────────────────────────────────────────────────────────
    this._scrollY    = 0;
    this._scrollVel  = 0;  // for inertia
    this._dragStartY = null;
    this._dragScrollStart = 0;

    // Mouse wheel
    this.input.on('wheel', (ptr, objs, dx, dy) => {
      this._scrollVel += dy * 0.8;
    });

    // Touch / pointer drag on the card area
    this.input.on('pointerdown', (ptr) => {
      if (ptr.y > this.scale.height - 30) return;  // ignore footer
      this._dragStartY      = ptr.y;
      this._dragScrollStart = this._scrollY;
    });
    this.input.on('pointermove', (ptr) => {
      if (this._dragStartY === null || !ptr.isDown) return;
      this._scrollY   = this._dragScrollStart - (ptr.y - this._dragStartY);
      this._scrollVel = 0;
      this._clampScroll();
      this._updateScrollbarThumb();
    });
    this.input.on('pointerup', () => { this._dragStartY = null; });

    // Keyboard arrow / page up/down
    const kb = this.input.keyboard;
    kb.on('keydown-UP',    () => { this._scrollVel -= 40; });
    kb.on('keydown-DOWN',  () => { this._scrollVel += 40; });
    kb.on('keydown-PRIOR', () => { this._scrollVel -= 200; });  // Page Up
    kb.on('keydown-NEXT',  () => { this._scrollVel += 200; });  // Page Down
    kb.on('keydown-HOME',  () => { this._scrollY = 0;           this._scrollVel = 0; this._updateScrollbarThumb(); });
    kb.on('keydown-END',   () => { this._scrollY = this._maxScroll; this._scrollVel = 0; this._updateScrollbarThumb(); });

    this.cameras.main.fadeIn(450, 2, 7, 16);

    // Auto-open leaderboard if navigated here after a score submission
    if (this._showLeaderboard) {
      this.time.delayedCall(500, () => this._openLeaderboard());
    }
  }

  _buildHeader() {
    this.add.graphics()
      .fillStyle(COLORS.BG_PANEL, 0.96)
      .fillRect(0, 0, GAME_W, 62)
      .lineStyle(1, COLORS.PANEL_BORDER, 1)
      .lineBetween(0, 62, GAME_W, 62);

    this.add.text(GAME_W / 2, 18, 'SELECT EXPERIMENT', {
      fontFamily: 'Space Mono', fontSize: '11px',
      color: COLORS.TEXT_DIM, letterSpacing: 10,
    }).setOrigin(0.5);

    this.add.text(GAME_W / 2, 42, 'CHIRAL MIRROR', {
      fontFamily: 'Space Mono', fontSize: '19px', fontStyle: 'bold',
      color: COLORS.TEXT_BRIGHT, letterSpacing: 5,
    }).setOrigin(0.5);

    // Back button
    const back = this.add.text(20, 30, '← MENU', {
      fontFamily: 'Space Mono', fontSize: '11px',
      color: COLORS.TEXT_DIM, letterSpacing: 4,
    }).setOrigin(0, 0.5).setInteractive({ useHandCursor: true });
    back.on('pointerover', () => back.setColor(COLORS.TEXT_BRIGHT));
    back.on('pointerout',  () => back.setColor(COLORS.TEXT_DIM));
    back.on('pointerdown', () => {
      this.cameras.main.fadeOut(380, 2, 7, 16);
      this.time.delayedCall(400, () => this.scene.start('MenuScene'));
    });

    // Leaderboard button (top-right of header)
    const lbBtn = this.add.text(GAME_W - 16, 18, '◈ LEADERBOARD', {
      fontFamily: 'Space Mono', fontSize: '9px',
      color: COLORS.TEXT_AMBER, letterSpacing: 3,
    }).setOrigin(1, 0.5).setInteractive({ useHandCursor: true });
    lbBtn.on('pointerover', () => lbBtn.setStyle({ color: COLORS.TEXT_BRIGHT }));
    lbBtn.on('pointerout',  () => lbBtn.setStyle({ color: COLORS.TEXT_AMBER }));
    lbBtn.on('pointerdown', () => this._openLeaderboard());

    // Progress reset button (top-right of header, below leaderboard)
    const resetBtn = this.add.text(GAME_W - 16, 46, 'RESET PROGRESS', {
      fontFamily: 'Space Mono', fontSize: '9px',
      color: '#2a3a4a', letterSpacing: 3,
    }).setOrigin(1, 0.5).setInteractive({ useHandCursor: true });
    resetBtn.on('pointerover', () => resetBtn.setColor(COLORS.TEXT_RED));
    resetBtn.on('pointerout',  () => resetBtn.setColor('#2a3a4a'));
    resetBtn.on('pointerdown', () => this._confirmReset());

    // Help / splash button (left side of header, next to back button)
    const helpBtn = this.add.text(160, 30, '?  HOW TO PLAY', {
      fontFamily: 'Space Mono', fontSize: '10px', fontStyle: 'bold',
      color: COLORS.TEXT_CYAN, letterSpacing: 3,
    }).setOrigin(0, 0.5).setInteractive({ useHandCursor: true });
    helpBtn.on('pointerover', () => helpBtn.setColor(COLORS.TEXT_BRIGHT));
    helpBtn.on('pointerout',  () => helpBtn.setColor(COLORS.TEXT_CYAN));
    helpBtn.on('pointerdown', () => {
      this.cameras.main.fadeOut(380, 2, 7, 16);
      this.time.delayedCall(400, () => this.scene.start('SplashScene', { page: 0 }));
    });

    // X key shortcut → splash help screen
    this.input.keyboard.on('keydown-X', () => {
      this.cameras.main.fadeOut(380, 2, 7, 16);
      this.time.delayedCall(400, () => this.scene.start('SplashScene', { page: 0 }));
    });

    // R key — reset all experiment progress (same as RESET PROGRESS button)
    this.input.keyboard.on('keydown-R', () => {
      this._confirmReset();
    });
  }

  _openLeaderboard() {
    const board = getLeaderboard();
    const pw = 620, ph = 480;
    const cx = GAME_W / 2, cy = GAME_H / 2;

    const ov = this.add.graphics().setDepth(40).setAlpha(0);
    ov.fillStyle(0x000000, 0.88);
    ov.fillRect(0, 0, GAME_W, GAME_H);

    const pan = this.add.container(cx, cy).setDepth(41).setAlpha(0);

    // Panel bg
    const pbg = this.add.graphics();
    pbg.fillStyle(0x020c18, 1);
    pbg.fillRoundedRect(-pw / 2, -ph / 2, pw, ph, 10);
    pbg.lineStyle(1, COLORS.CYAN_DIM, 0.45);
    pbg.strokeRoundedRect(-pw / 2, -ph / 2, pw, ph, 10);
    // Amber top accent
    pbg.lineStyle(3, COLORS.AMBER, 0.7);
    pbg.lineBetween(-pw / 2 + 10, -ph / 2 + 2, pw / 2 - 10, -ph / 2 + 2);
    pan.add(pbg);

    // Header
    pan.add(this.add.text(0, -ph / 2 + 18, '∞  ENDLESS MODE  ·  ALL-TIME SCORES', {
      fontFamily: 'Space Mono', fontSize: '9px', color: COLORS.TEXT_AMBER, letterSpacing: 6,
    }).setOrigin(0.5));

    pan.add(this.add.text(0, -ph / 2 + 40, 'LEADERBOARD', {
      fontFamily: 'Space Mono', fontSize: '26px', fontStyle: 'bold',
      color: COLORS.TEXT_BRIGHT, letterSpacing: 6,
    }).setOrigin(0.5).setShadow(0, 0, '#ffab00', 12, false, true));

    // Divider
    pan.add(this.add.graphics()
      .lineStyle(1, COLORS.PANEL_BORDER, 1)
      .lineBetween(-pw / 2 + 24, -ph / 2 + 70, pw / 2 - 24, -ph / 2 + 70));

    // Column headers
    const hY = -ph / 2 + 82;
    pan.add(this.add.text(-pw / 2 + 28, hY, 'RANK', {
      fontFamily: 'Space Mono', fontSize: '8px', color: COLORS.TEXT_DIM, letterSpacing: 3,
    }));
    pan.add(this.add.text(-pw / 2 + 88, hY, 'NAME', {
      fontFamily: 'Space Mono', fontSize: '8px', color: COLORS.TEXT_DIM, letterSpacing: 3,
    }));
    pan.add(this.add.text(pw / 2 - 28, hY, 'SCORE', {
      fontFamily: 'Space Mono', fontSize: '8px', color: COLORS.TEXT_DIM, letterSpacing: 3,
    }).setOrigin(1, 0));
    pan.add(this.add.text(pw / 2 - 130, hY, 'DATE', {
      fontFamily: 'Space Mono', fontSize: '8px', color: COLORS.TEXT_DIM, letterSpacing: 3,
    }).setOrigin(1, 0));

    pan.add(this.add.graphics()
      .lineStyle(1, COLORS.PANEL_BORDER, 0.6)
      .lineBetween(-pw / 2 + 24, -ph / 2 + 98, pw / 2 - 24, -ph / 2 + 98));

    // Rows
    const rowH = 34;
    const startY = -ph / 2 + 106;

    if (board.length === 0) {
      pan.add(this.add.text(0, startY + 60, 'No scores yet.\nComplete Endless Mode to appear here.', {
        fontFamily: 'Rajdhani', fontSize: '15px', color: COLORS.TEXT_DIM,
        align: 'center', lineSpacing: 6,
      }).setOrigin(0.5, 0));
    } else {
      board.forEach((entry, i) => {
        const ry      = startY + i * rowH;
        const isTop3  = i < 3;
        const rowCol  = i === 0 ? COLORS.TEXT_AMBER
                      : i === 1 ? '#c0c0c0'
                      : i === 2 ? '#cd7f32'
                      : COLORS.TEXT_DIM;

        // Subtle row bg for top 3
        if (isTop3) {
          const rbg = this.add.graphics();
          rbg.fillStyle(i === 0 ? 0x1a1000 : 0x0a0a0a, 1);
          rbg.fillRoundedRect(-pw / 2 + 20, ry - 2, pw - 40, rowH - 4, 3);
          pan.add(rbg);
        }

        // Medal / rank
        const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `  ${i + 1}.`;
        pan.add(this.add.text(-pw / 2 + 28, ry + rowH / 2 - 8,
          i < 3 ? medal : `${i + 1}.`, {
          fontFamily: i < 3 ? 'Arial' : 'Space Mono',
          fontSize: i < 3 ? '18px' : '11px',
          color: rowCol,
        }));

        // Name
        pan.add(this.add.text(-pw / 2 + 88, ry + rowH / 2 - 7, entry.name, {
          fontFamily: 'Space Mono', fontSize: '12px', fontStyle: isTop3 ? 'bold' : 'normal',
          color: isTop3 ? COLORS.TEXT_BRIGHT : COLORS.TEXT_DIM,
        }));

        // Date
        pan.add(this.add.text(pw / 2 - 130, ry + rowH / 2 - 7, entry.date, {
          fontFamily: 'Space Mono', fontSize: '9px', color: '#2a4a5a',
        }).setOrigin(1, 0));

        // Score
        pan.add(this.add.text(pw / 2 - 28, ry + rowH / 2 - 7,
          String(entry.score).padStart(4, ' '), {
          fontFamily: 'Space Mono', fontSize: '14px', fontStyle: 'bold',
          color: rowCol,
        }).setOrigin(1, 0));
      });
    }

    // Divider above buttons
    pan.add(this.add.graphics()
      .lineStyle(1, COLORS.PANEL_BORDER, 1)
      .lineBetween(-pw / 2 + 24, ph / 2 - 58, pw / 2 - 24, ph / 2 - 58));

    // ── Buttons ──────────────────────────────────────────────────────
    const bY = ph / 2 - 28;

    const makeBtn = (label, offsetX, width, accent, onPress) => {
      const bbg = this.add.graphics();
      bbg.fillStyle(0x0a1628, 1);
      bbg.fillRoundedRect(offsetX - width / 2, bY - 16, width, 32, 5);
      bbg.lineStyle(1, accent, 0.55);
      bbg.strokeRoundedRect(offsetX - width / 2, bY - 16, width, 32, 5);
      pan.add(bbg);

      const btxt = this.add.text(offsetX, bY, label, {
        fontFamily: 'Space Mono', fontSize: '10px', fontStyle: 'bold',
        color: COLORS.TEXT_DIM, letterSpacing: 3,
      }).setOrigin(0.5);
      pan.add(btxt);

      const bhit = this.add.rectangle(offsetX, bY, width, 32, 0, 0)
        .setInteractive({ useHandCursor: true });
      pan.add(bhit);

      bhit.on('pointerover', () => {
        bbg.clear();
        bbg.fillStyle(accent, 0.14);
        bbg.fillRoundedRect(offsetX - width / 2, bY - 16, width, 32, 5);
        bbg.lineStyle(2, accent, 1);
        bbg.strokeRoundedRect(offsetX - width / 2, bY - 16, width, 32, 5);
        btxt.setColor('#' + accent.toString(16).padStart(6, '0'));
      });
      bhit.on('pointerout', () => {
        bbg.clear();
        bbg.fillStyle(0x0a1628, 1);
        bbg.fillRoundedRect(offsetX - width / 2, bY - 16, width, 32, 5);
        bbg.lineStyle(1, accent, 0.55);
        bbg.strokeRoundedRect(offsetX - width / 2, bY - 16, width, 32, 5);
        btxt.setColor(COLORS.TEXT_DIM);
      });
      bhit.on('pointerdown', () => {
        this.tweens.add({
          targets: [ov, pan], alpha: 0, duration: 260,
          onComplete: () => { ov.destroy(); pan.destroy(); onPress(); },
        });
      });
    };

    makeBtn('CLOSE', -120, 170, COLORS.CYAN_DIM, () => {});
    makeBtn('PLAY ENDLESS  →', 100, 200, COLORS.AMBER, () => {
      const endlessLv = LEVELS.find(l => l.endless);
      if (endlessLv) {
        this.cameras.main.fadeOut(420, 2, 7, 16);
        this.time.delayedCall(440, () =>
          this.scene.start('PuzzleScene', { levelId: endlessLv.id })
        );
      }
    });

    this.tweens.add({ targets: [ov, pan], alpha: 1, duration: 340, ease: 'Power2' });
  }

  _confirmReset() {
    // Overlay
    const ov = this.add.graphics().setDepth(30);
    ov.fillStyle(0x000000, 0.82);
    ov.fillRect(0, 0, GAME_W, GAME_H);

    const pw = 480, ph = 200;
    const cx = GAME_W / 2, cy = GAME_H / 2;

    const bg = this.add.graphics().setDepth(31);
    bg.fillStyle(0x060d1a, 1);
    bg.fillRoundedRect(cx - pw / 2, cy - ph / 2, pw, ph, 8);
    bg.lineStyle(2, COLORS.RED_ERR, 0.6);
    bg.strokeRoundedRect(cx - pw / 2, cy - ph / 2, pw, ph, 8);

    this.add.text(cx, cy - 66, 'RESET ALL PROGRESS?', {
      fontFamily: 'Space Mono', fontSize: '13px', fontStyle: 'bold',
      color: COLORS.TEXT_BRIGHT, letterSpacing: 4,
    }).setOrigin(0.5).setDepth(32);

    this.add.text(cx, cy - 38, 'All completed experiments will be locked again.\nThis cannot be undone.', {
      fontFamily: 'Rajdhani', fontSize: '14px', color: COLORS.TEXT_DIM, align: 'center',
    }).setOrigin(0.5).setDepth(32);

    const makeDialogBtn = (label, offsetX, color, dimColor, onPress) => {
      const bw = 180, bh = 38;
      const bbg = this.add.graphics().setDepth(32);
      const redraw = (hover) => {
        bbg.clear();
        bbg.fillStyle(hover ? color : 0x040a12, hover ? 0.18 : 1);
        bbg.fillRoundedRect(cx + offsetX - bw / 2, cy + 30, bw, bh, 5);
        bbg.lineStyle(hover ? 2 : 1, hover ? color : dimColor, 1);
        bbg.strokeRoundedRect(cx + offsetX - bw / 2, cy + 30, bw, bh, 5);
      };
      redraw(false);

      const btxt = this.add.text(cx + offsetX, cy + 49, label, {
        fontFamily: 'Space Mono', fontSize: '10px', fontStyle: 'bold',
        color: COLORS.TEXT_DIM, letterSpacing: 3,
      }).setOrigin(0.5).setDepth(33);

      const hit = this.add.rectangle(cx + offsetX, cy + 49, bw, bh, 0, 0)
        .setInteractive({ useHandCursor: true }).setDepth(34);
      hit.on('pointerover', () => { redraw(true); btxt.setColor('#' + color.toString(16).padStart(6, '0')); });
      hit.on('pointerout',  () => { redraw(false); btxt.setColor(COLORS.TEXT_DIM); });
      hit.on('pointerdown', () => {
        [ov, bg, hit].forEach(o => o.destroy());
        this.children.list
          .filter(c => c.depth >= 31)
          .forEach(c => c.destroy());
        onPress();
      });
    };

    makeDialogBtn('CANCEL', -105, COLORS.CYAN, COLORS.CYAN_DIM, () => {
      // just destroyed above — nothing else needed
    });
    makeDialogBtn('RESET ALL', 105, COLORS.RED_ERR, 0x5a0010, () => {
      localStorage.removeItem('chiralCompleted');
      this.cameras.main.flash(300, 255, 20, 40);
      this.time.delayedCall(320, () => this.scene.start('LevelSelectScene'));
    });
  }

  _buildScrollableCards() {
    const FOOTER_H   = 24;
    const VIEWPORT_H = GAME_H - FOOTER_H - START_Y;
    const rows       = Math.ceil(LEVELS.length / COLS);
    const CONTENT_H  = rows * (CARD_H + PAD_Y) - PAD_Y;
    this._maxScroll  = Math.max(0, CONTENT_H - VIEWPORT_H);

    // Clip mask — cards are only visible between START_Y and GAME_H-FOOTER_H
    const maskGfx = this.make.graphics({ x: 0, y: 0, add: false });
    maskGfx.fillStyle(0xffffff);
    maskGfx.fillRect(0, START_Y, GAME_W - 16, VIEWPORT_H);
    const mask = maskGfx.createGeometryMask();

    // Container: cards are added relative to (0, START_Y).
    // Scrolling shifts container.y up by scrollY.
    this._cardCont = this.add.container(0, START_Y).setDepth(5).setMask(mask);

    const totalW = COLS * CARD_W + (COLS - 1) * PAD_X;
    const startX = Math.floor((GAME_W - totalW) / 2);

    LEVELS.forEach((level, idx) => {
      const col  = idx % COLS;
      const row  = Math.floor(idx / COLS);
      const cx   = startX + col * (CARD_W + PAD_X);
      const cy   = row * (CARD_H + PAD_Y);       // relative to container (no START_Y)
      const done       = this._completed.includes(level.id);
      const prevDone   = idx === 0 || this._completed.includes(LEVELS[idx - 1].id);
      const locked     = !prevDone && !done;
      const justUnlocked = level.id === this._justUnlocked;

      this._buildCard(cx, cy, level, done, locked, justUnlocked);
    });
  }

  _buildCard(cx, cy, level, done, locked, justUnlocked = false) {
    // Capture all game objects created in this method and add to _cardCont
    const _captured = [];
    const _origAdd = this.add;
    this.add = new Proxy(_origAdd, {
      get(target, prop) {
        const orig = target[prop];
        if (typeof orig !== 'function') return orig;
        return function(...args) {
          const obj = orig.apply(target, args);
          if (obj && typeof obj.setDepth === 'function') _captured.push(obj);
          return obj;
        };
      }
    });

    const invColor = INV_COLORS[level.invariantTag] || 0x00e5ff;
    const cardBg   = this.add.graphics();

    const redrawBg = (hover, glowAlpha = 0) => {
      cardBg.clear();
      const fill = locked ? 0x020608 : hover ? 0x0d1e30 : 0x060d1a;
      const border = justUnlocked ? COLORS.GREEN_OK
                   : done         ? COLORS.GREEN_OK
                   : locked       ? 0x111e28
                   : hover        ? COLORS.CYAN
                   :                COLORS.PANEL_BORDER;
      cardBg.fillStyle(fill, 1);
      cardBg.fillRoundedRect(cx, cy, CARD_W, CARD_H, 6);
      cardBg.lineStyle(hover || justUnlocked ? 2 : 1, border, 1);
      cardBg.strokeRoundedRect(cx, cy, CARD_W, CARD_H, 6);
      if (glowAlpha > 0) {
        cardBg.lineStyle(7, COLORS.GREEN_OK, glowAlpha);
        cardBg.strokeRoundedRect(cx - 1, cy - 1, CARD_W + 2, CARD_H + 2, 7);
      }
    };
    redrawBg(false);

    // Invariant colour stripe (top edge)
    const stripe = this.add.graphics();
    stripe.fillStyle(invColor, locked ? 0.04 : 0.18);
    stripe.fillRect(cx + 6, cy, CARD_W - 12, 3);

    // Level number (top-left)
    const numStr = String(level.id).padStart(2, '0');
    this.add.text(cx + 8, cy + 8, numStr, {
      fontFamily: 'Space Mono', fontSize: '9px',
      color: locked ? '#1a2a3a' : '#' + invColor.toString(16).padStart(6, '0'),
      letterSpacing: 2,
    });

    // Top-right badges — only one shows (priority: NEW > DONE > ENDLESS)
    if (justUnlocked) {
      this.add.graphics()
        .fillStyle(COLORS.GREEN_OK, 0.18)
        .fillRoundedRect(cx + CARD_W - 46, cy + 6, 38, 16, 3);
      this.add.text(cx + CARD_W - 27, cy + 8, '✦ NEW', {
        fontFamily: 'Space Mono', fontSize: '7px', color: COLORS.TEXT_GREEN,
      }).setOrigin(0.5, 0);
    } else if (done) {
      this.add.graphics()
        .fillStyle(COLORS.GREEN_OK, 0.15)
        .fillRoundedRect(cx + CARD_W - 52, cy + 6, 44, 16, 3);
      this.add.text(cx + CARD_W - 30, cy + 8, '✓ DONE', {
        fontFamily: 'Space Mono', fontSize: '7px', color: COLORS.TEXT_GREEN,
      }).setOrigin(0.5, 0);
    } else if (level.endless) {
      this.add.graphics()
        .fillStyle(COLORS.AMBER, 0.14)
        .fillRoundedRect(cx + CARD_W - 62, cy + 6, 54, 16, 3);
      this.add.text(cx + CARD_W - 35, cy + 8, '∞ ENDLESS', {
        fontFamily: 'Space Mono', fontSize: '7px', color: COLORS.TEXT_AMBER,
      }).setOrigin(0.5, 0);
    }

    // Title
    this.add.text(cx + 8, cy + 26, level.title, {
      fontFamily: 'Space Mono', fontSize: '10px', fontStyle: 'bold',
      color: locked ? '#1a2a3a' : COLORS.TEXT_BRIGHT,
      wordWrap: { width: CARD_W - 14 },
    });

    // Subtitle
    this.add.text(cx + 8, cy + 52, level.subtitle, {
      fontFamily: 'Rajdhani', fontSize: '11px', fontStyle: 'italic',
      color: locked ? '#0e1820' : COLORS.TEXT_DIM,
      wordWrap: { width: CARD_W - 14 },
    });

    // Invariant tag pill
    if (!locked) {
      const tagW = 7 * level.invariantTag.length + 12;
      this.add.graphics()
        .fillStyle(invColor, 0.1)
        .fillRoundedRect(cx + 8, cy + 74, tagW, 14, 3);
      this.add.text(cx + 12, cy + 75, level.invariantTag, {
        fontFamily: 'Space Mono', fontSize: '7px',
        color: '#' + invColor.toString(16).padStart(6, '0'),
      });
    }

    // Hint text (compact, truncated)
    if (!locked) {
      const maxHint = 55;
      const hint = level.hintText.length > maxHint
        ? level.hintText.substring(0, maxHint) + '…'
        : level.hintText;
      this.add.text(cx + 8, cy + 94, hint, {
        fontFamily: 'Rajdhani', fontSize: '10px', color: '#2a4a5a',
        wordWrap: { width: CARD_W - 50 },
      });

      // Mini molecule preview (bottom-right)
      const previewGfx = this.add.graphics();
      drawTetrahedralMolecule(previewGfx,
        cx + CARD_W - 28, cy + CARD_H - 32,
        level.atoms, 0.25, 0.6);
    }

    // Lock icon
    if (locked) {
      this.add.text(cx + CARD_W / 2, cy + CARD_H / 2 + 8, '🔒', {
        fontSize: '22px',
      }).setOrigin(0.5);
    }

    // Epilogue marker (level 9)
    if (level.epilogue && !locked) {
      this.add.text(cx + 8, cy + CARD_H - 16, '★ FINAL STORY LEVEL', {
        fontFamily: 'Space Mono', fontSize: '7px',
        color: COLORS.TEXT_AMBER, letterSpacing: 1,
      });
    }

    // Hit area
    if (!locked) {
      const hit = this.add.rectangle(
        cx + CARD_W / 2, cy + CARD_H / 2, CARD_W, CARD_H, 0x000000, 0
      ).setInteractive({ useHandCursor: true });

      hit.on('pointerover', () => redrawBg(true));
      hit.on('pointerout',  () => redrawBg(false));
      hit.on('pointerdown', () => {
        this.cameras.main.fadeOut(420, 2, 7, 16);
        this.time.delayedCall(440, () => {
          this.scene.start('PuzzleScene', { levelId: level.id });
        });
      });
    }

    // Pulse glow animation for just-unlocked card
    if (justUnlocked) {
      let glowDir = 1, glowVal = 0;
      const glowTimer = this.time.addEvent({
        delay: 16, loop: true, callback: () => {
          glowVal += glowDir * 0.04;
          if (glowVal >= 0.6) { glowVal = 0.6; glowDir = -1; }
          if (glowVal <= 0)   { glowVal = 0;   glowDir =  1; }
          redrawBg(false, glowVal);
        },
      });
      this.time.delayedCall(4000, () => { glowTimer.remove(); redrawBg(false, 0); });
    }

    // Restore this.add and add all captured objects to the scrollable container
    this.add = _origAdd;
    if (this._cardCont) {
      this._cardCont.add(_captured);
    }
  }

  _buildFooter() {
    this.add.graphics()
      .lineStyle(1, COLORS.PANEL_BORDER, 1)
      .lineBetween(0, GAME_H - 24, GAME_W, GAME_H - 24);
    this.add.text(GAME_W / 2, GAME_H - 12,
      '← → to rotate arm  ·  Click atom to select  ·  SPACE to send  ·  R to reset  ·  TAB to cycle atom', {
      fontFamily: 'Space Mono', fontSize: '9px',
      color: COLORS.TEXT_DIM, letterSpacing: 1,
    }).setOrigin(0.5);
  }

  _buildScrollbar() {
    const FOOTER_H   = 24;
    const SB_X       = GAME_W - 10;
    const SB_W       = 6;
    const TRACK_Y1   = START_Y + 2;
    const TRACK_Y2   = GAME_H - FOOTER_H - 2;
    const TRACK_H    = TRACK_Y2 - TRACK_Y1;

    // Track background
    const trackGfx = this.add.graphics().setDepth(20);
    trackGfx.fillStyle(0x0a1824, 0.9);
    trackGfx.fillRoundedRect(SB_X - SB_W, TRACK_Y1, SB_W, TRACK_H, 3);
    trackGfx.lineStyle(1, 0x1a3a4a, 0.6);
    trackGfx.strokeRoundedRect(SB_X - SB_W, TRACK_Y1, SB_W, TRACK_H, 3);

    // Thumb
    this._sbThumb = this.add.graphics().setDepth(21);
    this._sbTrackY1 = TRACK_Y1;
    this._sbTrackH  = TRACK_H;
    this._sbX       = SB_X;
    this._sbW       = SB_W;
    this._updateScrollbarThumb();

    // Click on track to jump scroll position
    const trackHit = this.add.rectangle(SB_X - SB_W / 2, TRACK_Y1 + TRACK_H / 2,
      SB_W + 8, TRACK_H, 0x000000, 0).setDepth(22).setInteractive({ useHandCursor: true });
    trackHit.on('pointerdown', (ptr) => {
      const frac = Math.max(0, Math.min(1, (ptr.y - this._sbTrackY1) / this._sbTrackH));
      this._scrollY   = frac * this._maxScroll;
      this._scrollVel = 0;
      this._clampScroll();
      this._updateScrollbarThumb();
    });
  }

  _clampScroll() {
    this._scrollY = Math.max(0, Math.min(this._maxScroll || 0, this._scrollY));
  }

  _updateScrollbarThumb() {
    if (!this._sbThumb) return;
    const FOOTER_H   = 24;
    const VIEWPORT_H = GAME_H - FOOTER_H - START_Y;
    const rows       = Math.ceil(LEVELS.length / COLS);
    const CONTENT_H  = rows * (CARD_H + PAD_Y) - PAD_Y;

    const thumbH   = Math.max(28, Math.round(this._sbTrackH * VIEWPORT_H / CONTENT_H));
    const scrollFrac = this._maxScroll > 0 ? this._scrollY / this._maxScroll : 0;
    const thumbY   = this._sbTrackY1 + scrollFrac * (this._sbTrackH - thumbH);

    this._sbThumb.clear();
    this._sbThumb.fillStyle(0x00bcd4, 0.55);
    this._sbThumb.fillRoundedRect(this._sbX - this._sbW, thumbY, this._sbW, thumbH, 3);
    this._sbThumb.lineStyle(1, 0x00e5ff, 0.5);
    this._sbThumb.strokeRoundedRect(this._sbX - this._sbW, thumbY, this._sbW, thumbH, 3);
  }

  update(delta) {
    if (!this._cardCont) return;

    // Apply inertia
    if (Math.abs(this._scrollVel) > 0.2) {
      this._scrollY   += this._scrollVel;
      this._scrollVel *= 0.88;   // damping
      this._clampScroll();
      this._updateScrollbarThumb();
    } else {
      this._scrollVel = 0;
    }

    // Reposition container so cards scroll
    this._cardCont.setY(START_Y - this._scrollY);
  }
}
