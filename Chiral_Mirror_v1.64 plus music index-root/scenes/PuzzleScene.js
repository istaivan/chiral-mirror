import Phaser from 'phaser';
import {
  GAME_W, GAME_H, COLORS, LEVELS, CHIRAL_L, CHIRAL_R, ATOM_TYPES,
} from '../config.js';
import {
  computeChirality, drawTetrahedralMolecule, drawAtomLabels,
  drawOrbitalLabels, mirrorAtoms, formatCharge, easeInOut,
} from '../utils.js';
import { ENANTIOMERS } from '../enantiomers.js';
import { MOLECULE_CHAINS } from '../moleculeChains.js';
import { isLeaderboardScore, submitScore } from '../leaderboard.js';

// ─── Layout ────────────────────────────────────────────────────────────────────
const SB_L    = 206;                        // left sidebar width
const SB_R    = 210;                        // right sidebar width
const MID     = GAME_W / 2;                 // mirror line x
const PLAY_W  = GAME_W - SB_L - SB_R;      // 864
const HALF_W  = PLAY_W / 2;                 // 432
const L_CX    = SB_L + HALF_W / 2;         // left molecule centre
const R_CX    = SB_L + HALF_W + HALF_W / 2;// right molecule centre
const MOL_CY  = GAME_H / 2 + 20;           // molecule Y centre
const BOND    = 90;                         // bond arm length in pixels

// Gate metadata
const GATE_META = {
  mirror:   { color: 0x00e5ff, label: 'MIRROR',   desc: 'Flips chirality (L ↔ R)' },
  charge:   { color: 0xb388ff, label: 'CHARGE −', desc: 'Inverts charge sign' },
  filter_l: { color: 0x00e5ff, label: 'FILTER L', desc: 'Blocks R-enantiomers' },
  filter_r: { color: 0xffab00, label: 'FILTER R', desc: 'Blocks L-enantiomers' },
};

export class PuzzleScene extends Phaser.Scene {
  constructor() { super('PuzzleScene'); }

  // ─────────────────────────────────────────────────────── Lifecycle ──

  init(data) {
    this._levelId = data.levelId || 1;
    this._level   = LEVELS.find(l => l.id === this._levelId);
    if (!this._level) this._level = LEVELS[0];
  }

  create() {
    // Null all persistent object refs — prevents stale-reference crashes when
    // PuzzleScene is restarted (Phaser destroys old game objects but JS vars persist).
    this._t            = 0;
    this._solved       = false;
    this._animating    = false;
    this._particles    = [];
    this._labels       = [];
    this._selIdx       = 0;
    this._dragging     = false;
    this._sendProgress = 0;
    this._sentAtoms    = null;
    this._sentChiral   = null;
    this._sentCharge   = 0;
    this._gatesPassed  = 0;
    this._animX        = L_CX;
    this._animY        = MOL_CY;
    this._feedbackText = null;
    this._lockLabel    = null;
    this._lockReqLabel = null;
    this._hintOverlay  = null;
    // Text/graphics objects from previous scene run — must be nulled before _pickEndlessTarget
    this._lockReqText      = null;
    this._yourChiralText   = null;
    this._mirrorChiralText = null;
    this._chargeText       = null;
    this._matchGfx         = null;
    this._matchText        = null;
    this._compoundNameText  = null;
    this._compoundSectorText = null;
    this._narText          = null;
    this._scoreText        = null;
    this._highScoreText    = null;
    this._sendBtnGfx       = null;
    this._sendBtnText      = null;
    this._molGfxL          = null;
    this._molGfxR          = null;
    this._animGfx          = null;
    // Endless-mode per-round gate variety
    this._endlessGates      = [];    // gate sequence for this round (e.g. ['mirror'] or ['charge','mirror'])
    this._endlessLockCharge = null;  // required charge at lock for this round (null = no charge req)

    // Endless mode — must be initialised BEFORE atoms so compound atoms can be used
    this._endlessScore    = 0;
    this._endlessTarget   = null;
    this._endlessCompound = null;          // current ENANTIOMERS entry
    this._endlessQueue    = [];            // shuffled index queue
    this._endlessHighScore = parseInt(localStorage.getItem('chiralEndlessHigh') || '0', 10);
    if (this._level.endless) this._pickEndlessTarget();

    // Clone atoms — use compound atoms in endless mode if available
    this._atoms  = (this._level.endless && this._endlessCompound)
      ? this._endlessCompound.atoms.map(a => ({ ...a }))
      : this._level.atoms.map(a => ({ ...a }));
    this._charge = this._level.inputCharge ?? 0;

    // Build static scene
    this._buildBG();
    this._buildMirrorLine();
    this._buildLeftSidebar();
    this._buildRightSidebar();
    this._buildPipeAndLock();
    this._buildNarrativeStrip();
    this._buildControls();
    this._buildMobileControls();

    // Push compound info into sidebar/strip now that those text objects exist
    if (this._level.endless && this._endlessCompound) {
      const c = this._endlessCompound;
      if (this._narText) this._narText.setText(`${c.name} · ${c.discovered}`);
      if (this._compoundNameText) {
        this._compoundNameText.setText(c.name);
        this._compoundNameText.setColor(c.chirality === 'L' ? COLORS.TEXT_CYAN : COLORS.TEXT_AMBER);
      }
      if (this._compoundSectorText) this._compoundSectorText.setText(c.sector);
    }

    // Dynamic graphics layers
    this._molGfxL = this.add.graphics().setDepth(4);
    this._molGfxR = this.add.graphics().setDepth(4);
    this._animGfx = this.add.graphics().setDepth(7);

    // ── Music ──────────────────────────────────────────────────────────────
    this._musicManager = this.registry.get('musicManager');
    if (this._musicManager) {
      // Always shuffle to a new track on every experiment load
      this._musicManager.playRandomTrack(this);
      this._musicManager.createNowPlayingText(this);
      this._musicManager.createVolumeSlider(this);
    }

    this.cameras.main.fadeIn(550, 2, 7, 16);
  }

  // ─────────────────────────────────────────────────── Static scene ──

  _buildBG() {
    const g = this.add.graphics().setDepth(0);
    // Fill
    g.fillStyle(COLORS.BG, 1);
    g.fillRect(0, 0, GAME_W, GAME_H);
    // Grid (play area only)
    g.lineStyle(1, COLORS.GRID, 0.85);
    for (let x = SB_L; x <= GAME_W - SB_R; x += 64) g.lineBetween(x, 0, x, GAME_H);
    for (let y = 0; y <= GAME_H; y += 64) g.lineBetween(SB_L, y, GAME_W - SB_R, y);
    // Half tints
    g.fillStyle(0x00e5ff, 0.025);
    g.fillRect(SB_L, 0, HALF_W, GAME_H);
    g.fillStyle(0xffab00, 0.025);
    g.fillRect(SB_L + HALF_W, 0, HALF_W, GAME_H);
    // Sidebars
    g.fillStyle(COLORS.BG_PANEL, 1);
    g.fillRect(0, 0, SB_L, GAME_H);
    g.fillRect(GAME_W - SB_R, 0, SB_R, GAME_H);
    // Sidebar borders
    g.lineStyle(1, COLORS.PANEL_BORDER, 1);
    g.lineBetween(SB_L, 0, SB_L, GAME_H);
    g.lineBetween(GAME_W - SB_R, 0, GAME_W - SB_R, GAME_H);
  }

  _buildMirrorLine() {
    const g = this.add.graphics().setDepth(2);
    // Dashed line
    const dash = 12, gap = 9;
    g.lineStyle(1, 0x1a3344, 1);
    for (let y = 0; y < GAME_H; y += dash + gap) {
      g.lineBetween(MID, y, MID, Math.min(y + dash, GAME_H));
    }
    // Subtle glow
    g.lineStyle(2, 0x00e5ff, 0.06);
    g.lineBetween(MID, 0, MID, GAME_H);

    this.add.text(MID, 16, '— MIRROR PLANE —', {
      fontFamily: 'Space Mono', fontSize: '8px',
      color: '#1e3a4a', letterSpacing: 4,
    }).setOrigin(0.5).setDepth(3);

    this.add.text(L_CX, 34, 'YOUR MOLECULE', {
      fontFamily: 'Space Mono', fontSize: '9px',
      color: COLORS.TEXT_CYAN, letterSpacing: 3,
    }).setOrigin(0.5).setDepth(3);

    this.add.text(R_CX, 34, 'MIRROR IMAGE', {
      fontFamily: 'Space Mono', fontSize: '9px',
      color: COLORS.TEXT_AMBER, letterSpacing: 3,
    }).setOrigin(0.5).setDepth(3);
  }

  // ──────────────────────────────────────────────────── Left sidebar ──

  _buildLeftSidebar() {
    const lv = this._level;
    const x = 9, w = SB_L - 14;
    // Declare here so it's available throughout this method (used at lines 236 and 260)
    const _sidebarCharge = this._getLockCharge();

    this.add.text(x, 9, `EXP ${String(lv.id).padStart(2, '0')}`, {
      fontFamily: 'Space Mono', fontSize: '9px', color: COLORS.TEXT_DIM, letterSpacing: 4,
    }).setDepth(5);

    this.add.text(x, 26, lv.title, {
      fontFamily: 'Space Mono', fontSize: '11px', fontStyle: 'bold',
      color: COLORS.TEXT_BRIGHT, wordWrap: { width: w },
    }).setDepth(5);

    this.add.text(x, 52, lv.subtitle, {
      fontFamily: 'Rajdhani', fontSize: '11px', fontStyle: 'italic',
      color: COLORS.TEXT_DIM, wordWrap: { width: w },
    }).setDepth(5);

    // Divider
    this.add.graphics().setDepth(5)
      .lineStyle(1, COLORS.PANEL_BORDER, 1)
      .lineBetween(x, 76, SB_L - x, 76);

    // Readout labels
    this.add.text(x, 83, 'INVARIANT READOUT', {
      fontFamily: 'Space Mono', fontSize: '7px', color: COLORS.TEXT_DIM, letterSpacing: 4,
    }).setDepth(5);

    // Chirality rows
    this.add.text(x, 98, 'YOUR CHIRALITY', {
      fontFamily: 'Space Mono', fontSize: '8px', color: COLORS.TEXT_DIM,
    }).setDepth(5);
    this._yourChiralText = this.add.text(SB_L - x, 98, '—', {
      fontFamily: 'Space Mono', fontSize: '11px', fontStyle: 'bold', color: COLORS.TEXT_CYAN,
    }).setOrigin(1, 0).setDepth(5);

    this.add.text(x, 114, 'MIRROR CHIRALITY', {
      fontFamily: 'Space Mono', fontSize: '8px', color: COLORS.TEXT_DIM,
    }).setDepth(5);
    this._mirrorChiralText = this.add.text(SB_L - x, 114, '—', {
      fontFamily: 'Space Mono', fontSize: '11px', fontStyle: 'bold', color: COLORS.TEXT_AMBER,
    }).setOrigin(1, 0).setDepth(5);

    if (_sidebarCharge !== null && _sidebarCharge !== undefined) {
      this.add.text(x, 130, 'CHARGE', {
        fontFamily: 'Space Mono', fontSize: '8px', color: COLORS.TEXT_DIM,
      }).setDepth(5);
      this._chargeText = this.add.text(SB_L - x, 130, formatCharge(this._charge), {
        fontFamily: 'Space Mono', fontSize: '11px', fontStyle: 'bold', color: COLORS.TEXT_VIOLET,
      }).setOrigin(1, 0).setDepth(5);
    }

    this.add.graphics().setDepth(5)
      .lineStyle(1, COLORS.PANEL_BORDER, 1)
      .lineBetween(x, 148, SB_L - x, 148);

    // Lock requirement
    this.add.text(x, 155, 'LOCK REQUIRES', {
      fontFamily: 'Space Mono', fontSize: '7px', color: COLORS.TEXT_DIM, letterSpacing: 4,
    }).setDepth(5);

    const lockLabel = lv.endless ? '?' : (lv.lockChirality || '?');
    const lockColor = lv.lockChirality === CHIRAL_L ? COLORS.TEXT_CYAN : COLORS.TEXT_AMBER;
    this._lockReqText = this.add.text(x, 168, `Chirality: ${lockLabel}`, {
      fontFamily: 'Space Mono', fontSize: '10px', fontStyle: 'bold', color: lockColor,
    }).setDepth(5);

    if (_sidebarCharge !== null && _sidebarCharge !== undefined) {
      this.add.text(x, 184, `Charge: ${formatCharge(_sidebarCharge)}`, {
        fontFamily: 'Space Mono', fontSize: '10px', fontStyle: 'bold', color: COLORS.TEXT_VIOLET,
      }).setDepth(5);
    }

    // For gated levels: also show the pre-gate BUILD TARGET so the player
    // understands what arrangement to actually make BEFORE sending.
    if (!lv.endless && lv.gates && lv.gates.length > 0) {
      // Compute pre-gate target (same logic as match indicator)
      const _buildTarget = (() => {
        let c = lv.lockChirality, q = (lv.lockCharge != null) ? lv.lockCharge : null;
        for (let i = lv.gates.length - 1; i >= 0; i--) {
          const g = lv.gates[i];
          if      (g === 'mirror')   c = (c === CHIRAL_L) ? CHIRAL_R : CHIRAL_L;
          else if (g === 'charge')   q = (q != null) ? -q : q;
          else if (g === 'filter_l') c = CHIRAL_L;
          else if (g === 'filter_r') c = CHIRAL_R;
        }
        return { c, q };
      })();
      const buildColor = _buildTarget.c === CHIRAL_L ? COLORS.TEXT_CYAN : COLORS.TEXT_AMBER;
      const buildY = (lv.lockCharge != null) ? 204 : 188;
      this.add.text(x, buildY - 14, 'BUILD THIS FIRST', {
        fontFamily: 'Space Mono', fontSize: '7px', color: COLORS.TEXT_DIM, letterSpacing: 3,
      }).setDepth(5);
      const buildStr = `${_buildTarget.c}${_buildTarget.q != null ? ' / ' + formatCharge(_buildTarget.q) : ''}`;
      this.add.text(x, buildY, buildStr, {
        fontFamily: 'Space Mono', fontSize: '11px', fontStyle: 'bold', color: buildColor,
      }).setDepth(5);
    }

    // Match box
    this._matchGfx  = this.add.graphics().setDepth(5);
    this._matchText = this.add.text(x, 208, '', {
      fontFamily: 'Space Mono', fontSize: '9px', color: COLORS.TEXT_DIM,
      wordWrap: { width: w },
    }).setDepth(5);

    this.add.graphics().setDepth(5)
      .lineStyle(1, COLORS.PANEL_BORDER, 1)
      .lineBetween(x, 268, SB_L - x, 268);

    // Invariant section
    this.add.text(x, 275, '◈ INVARIANT', {
      fontFamily: 'Space Mono', fontSize: '7px', color: COLORS.TEXT_VIOLET, letterSpacing: 4,
    }).setDepth(5);
    this.add.text(x, 288, lv.invariantTag, {
      fontFamily: 'Space Mono', fontSize: '12px', fontStyle: 'bold', color: COLORS.TEXT_VIOLET,
    }).setDepth(5);

    // BOTH / CP_SYMMETRY: show explicit charge explanation
    if (lv.invariantTag === 'BOTH' || lv.invariantTag === 'CP_SYMMETRY') {
      this.add.text(x, 305, 'Chirality AND Charge must both match the lock.', {
        fontFamily: 'Space Mono', fontSize: '8px', color: COLORS.TEXT_VIOLET,
        wordWrap: { width: w },
      }).setDepth(5);
      this.add.text(x, 333, '[ Z ] toggles your charge', {
        fontFamily: 'Space Mono', fontSize: '8px', color: '#7060a0',
        wordWrap: { width: w },
      }).setDepth(5);
    }

    this.add.text(x, 350, lv.teachingMoment || '', {
      fontFamily: 'Rajdhani', fontSize: '11px', fontStyle: 'italic', color: '#3a5a6a',
      wordWrap: { width: w },
    }).setDepth(5);

    this.add.graphics().setDepth(5)
      .lineStyle(1, COLORS.PANEL_BORDER, 1)
      .lineBetween(x, 410, SB_L - x, 410);

    // Atom key — show only types present in this level (+ always C for centre)
    this.add.text(x, 416, 'ATOM KEY', {
      fontFamily: 'Space Mono', fontSize: '7px', color: COLORS.TEXT_DIM, letterSpacing: 4,
    }).setDepth(5);

    const levelAtomTypes = new Set(['C', ...(lv.atoms || []).map(a => a.type)]);
    let ky = 430;
    for (const [key, v] of Object.entries(ATOM_TYPES)) {
      if (!levelAtomTypes.has(key)) continue;
      const dot = this.add.graphics().setDepth(5);
      if (v.isMetal) {
        // Hexagonal dot for metals
        dot.fillStyle(v.color, 1);
        const hexPts = [];
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
          hexPts.push({ x: x + 6 + Math.cos(a) * 6, y: ky + 5 + Math.sin(a) * 6 });
        }
        dot.fillPoints(hexPts, true);
        dot.lineStyle(1, 0xffffff, 0.4);
        dot.strokePoints(hexPts, true);
      } else {
        dot.fillStyle(v.color, 1);
        dot.fillCircle(x + 6, ky + 5, 6);
      }
      const keyLabel = v.isMetal ? `${v.label}  ${v.name}` : `${v.label}  ${v.name}`;
      this.add.text(x + 16, ky, keyLabel, {
        fontFamily: 'Space Mono', fontSize: '8px',
        color: v.isMetal ? ('#' + v.color.toString(16).padStart(6,'0')) : '#2a4455',
      }).setDepth(5);
      ky += 16;
    }

    // Endless score display + current compound name
    if (lv.endless) {
      this.add.graphics().setDepth(5)
        .lineStyle(1, COLORS.PANEL_BORDER, 1)
        .lineBetween(x, 555, SB_L - x, 555);

      this.add.text(x, 562, 'CURRENT TARGET', {
        fontFamily: 'Space Mono', fontSize: '7px', color: COLORS.TEXT_DIM, letterSpacing: 4,
      }).setDepth(5);

      this._compoundNameText = this.add.text(x, 576, '—', {
        fontFamily: 'Space Mono', fontSize: '9px', fontStyle: 'bold',
        color: COLORS.TEXT_CYAN, wordWrap: { width: w },
      }).setDepth(5);

      this._compoundSectorText = this.add.text(x, 594, '', {
        fontFamily: 'Rajdhani', fontSize: '10px', fontStyle: 'italic',
        color: COLORS.TEXT_DIM, wordWrap: { width: w },
      }).setDepth(5);

      this.add.graphics().setDepth(5)
        .lineStyle(1, COLORS.PANEL_BORDER, 1)
        .lineBetween(x, 638, SB_L - x, 638);

      this._scoreText = this.add.text(x, GAME_H - 84, 'SCORE: 0', {
        fontFamily: 'Space Mono', fontSize: '13px', fontStyle: 'bold', color: COLORS.TEXT_CYAN,
      }).setDepth(5);
      this._highScoreText = this.add.text(x, GAME_H - 64, `BEST: ${this._endlessHighScore}`, {
        fontFamily: 'Space Mono', fontSize: '9px', color: COLORS.TEXT_DIM,
      }).setDepth(5);
    }
  }

  // ─────────────────────────────────────────────────── Right sidebar ──

  _buildRightSidebar() {
    const lv = this._level;
    const x  = GAME_W - SB_R + 8;
    const w  = SB_R - 14;

    this.add.text(x, 9, 'CONTROLS', {
      fontFamily: 'Space Mono', fontSize: '7px', color: COLORS.TEXT_DIM, letterSpacing: 5,
    }).setDepth(5);

    const ctrl = [
      ['← → / A D', 'Rotate arm'],
      ['Click atom', 'Select + drag'],
      ['TAB',        'Next atom'],
      ['Q',          'Swap arms'],
      ['Z',          'Toggle charge'],
      ['H',          'Hint'],
      ['M',          'Shuffle music'],
      ['SPACE',      'Send'],
      ['R',          'Reset'],
      ['C',          'Codex'],
      ['ESC',        'Back'],
    ];
    let cy = 24;
    for (const [k, d] of ctrl) {
      this.add.text(x, cy, k, {
        fontFamily: 'Space Mono', fontSize: '8px', color: COLORS.TEXT_CYAN,
      }).setDepth(5);
      this.add.text(x + 72, cy, d, {
        fontFamily: 'Rajdhani', fontSize: '10px', color: COLORS.TEXT_DIM,
      }).setDepth(5);
      cy += 15;
    }

    this.add.graphics().setDepth(5)
      .lineStyle(1, COLORS.PANEL_BORDER, 1)
      .lineBetween(x, cy + 3, GAME_W - 8, cy + 3);
    cy += 12;

    // Gate sequence — show for both numbered levels AND endless rounds
    const _sidebarGates = this._getGates();
    if (_sidebarGates.length > 0) {
      this.add.text(x, cy, lv.endless ? 'THIS ROUND' : 'GATE SEQUENCE', {
        fontFamily: 'Space Mono', fontSize: '7px', color: COLORS.TEXT_DIM, letterSpacing: 4,
      }).setDepth(5);
      cy += 14;

      for (let i = 0; i < _sidebarGates.length; i++) {
        const gate = _sidebarGates[i];
        const meta = GATE_META[gate] || GATE_META.mirror;
        const gg = this.add.graphics().setDepth(5);
        gg.fillStyle(meta.color, 0.08);
        gg.fillRoundedRect(x, cy, w, 22, 3);
        gg.lineStyle(1, meta.color, 0.3);
        gg.strokeRoundedRect(x, cy, w, 22, 3);
        this.add.text(x + 5, cy + 4, `${i + 1}. ${meta.label}`, {
          fontFamily: 'Space Mono', fontSize: '8px',
          color: '#' + meta.color.toString(16).padStart(6, '0'),
        }).setDepth(5);
        cy += 26;
      }

      this.add.graphics().setDepth(5)
        .lineStyle(1, COLORS.PANEL_BORDER, 1)
        .lineBetween(x, cy + 2, GAME_W - 8, cy + 2);
    }

    // SEND button
    const sendY = GAME_H - 132;
    this._sendBtnGfx  = this.add.graphics().setDepth(5);
    this._sendBtnText = this.add.text(x + w / 2, sendY, 'SEND →', {
      fontFamily: 'Space Mono', fontSize: '12px', fontStyle: 'bold',
      color: COLORS.TEXT_BRIGHT, letterSpacing: 4,
    }).setOrigin(0.5).setDepth(6);
    this._sbX = x; this._sbW = w; this._sbY = sendY;
    this._drawSendBtn(false);

    const sendHit = this.add.rectangle(x + w / 2, sendY, w, 42, 0x000000, 0)
      .setInteractive({ useHandCursor: true }).setDepth(7);
    sendHit.on('pointerover', () => { this._drawSendBtn(true);  this._sendBtnText.setColor(COLORS.TEXT_CYAN); });
    sendHit.on('pointerout',  () => { this._drawSendBtn(false); this._sendBtnText.setColor(COLORS.TEXT_BRIGHT); });
    sendHit.on('pointerdown', () => { if (!this._animating && !this._solved) this._sendMolecule(); });

    // RESET button
    const resetTxt = this.add.text(x + w / 2, GAME_H - 78, 'RESET', {
      fontFamily: 'Space Mono', fontSize: '10px', color: COLORS.TEXT_DIM, letterSpacing: 4,
    }).setOrigin(0.5).setDepth(6).setInteractive({ useHandCursor: true });
    resetTxt.on('pointerover', () => resetTxt.setColor(COLORS.TEXT_BRIGHT));
    resetTxt.on('pointerout',  () => resetTxt.setColor(COLORS.TEXT_DIM));
    resetTxt.on('pointerdown', () => this._reset());

    // CODEX button
    const codexTxt = this.add.text(x + w / 2, GAME_H - 52, '📖 CODEX', {
      fontFamily: 'Space Mono', fontSize: '9px', color: COLORS.TEXT_DIM, letterSpacing: 3,
    }).setOrigin(0.5).setDepth(6).setInteractive({ useHandCursor: true });
    codexTxt.on('pointerover', () => codexTxt.setColor(COLORS.TEXT_VIOLET));
    codexTxt.on('pointerout',  () => codexTxt.setColor(COLORS.TEXT_DIM));
    codexTxt.on('pointerdown', () => this._openCodex(false));
  }

  _drawSendBtn(hover) {
    if (!this._sendBtnGfx) return;
    const { _sbX: x, _sbY: y, _sbW: w } = this;
    this._sendBtnGfx.clear();
    this._sendBtnGfx.fillStyle(hover ? 0x00e5ff : 0x0a1628, hover ? 0.14 : 1);
    this._sendBtnGfx.fillRoundedRect(x, y - 21, w, 42, 5);
    this._sendBtnGfx.lineStyle(hover ? 2 : 1, hover ? 0x00e5ff : COLORS.CYAN_DIM, 1);
    this._sendBtnGfx.strokeRoundedRect(x, y - 21, w, 42, 5);
  }

  // ───────────────────────────────────────────────────── Pipe & lock ──

  _buildPipeAndLock() {
    this._pipeGfx = this.add.graphics().setDepth(1);
    this._lockGfx = this.add.graphics().setDepth(5);

    this._lockX = GAME_W - SB_R / 2;
    this._lockY = GAME_H / 2 - 10;

    this._drawPipe();
    this._drawLock(null);
  }

  // ── Endless-aware gate/charge getters ────────────────────────────────────
  // Returns the current round's gate array (lv.gates for numbered; _endlessGates for endless)
  _getGates() {
    return this._level.endless ? (this._endlessGates || []) : (this._level.gates || []);
  }
  // Returns the current lock charge requirement (null = none)
  _getLockCharge() {
    return this._level.endless ? this._endlessLockCharge : this._level.lockCharge;
  }

  _drawPipe() {
    const g = this._pipeGfx;
    g.clear();
    g.lineStyle(4, 0x0d2030, 1);
    g.lineBetween(L_CX, MOL_CY, GAME_W - SB_R, this._lockY);
    g.fillStyle(0x0d2030, 1);
    g.fillCircle(L_CX, MOL_CY, 4);
    g.fillCircle(GAME_W - SB_R, this._lockY, 4);
  }

  _drawLock(state) {
    const g  = this._lockGfx;
    const lx = this._lockX, ly = this._lockY;
    const r  = 36;
    const lv = this._level;
    g.clear();

    const target = lv.endless ? this._endlessTarget : lv.lockChirality;

    const ringCol =
      state === 'success' ? COLORS.GREEN_OK :
      state === 'fail'    ? COLORS.RED_ERR  :
      state === 'pending' ? COLORS.CYAN     :
      target === CHIRAL_L ? COLORS.CYAN_DIM : COLORS.AMBER_DIM;

    if (state === 'success') {
      g.fillStyle(COLORS.GREEN_OK, 0.16); g.fillCircle(lx, ly, r + 14);
    } else if (state === 'fail') {
      g.fillStyle(COLORS.RED_ERR, 0.16);  g.fillCircle(lx, ly, r + 14);
    }

    const bodyFill = state === 'success' ? 0x001508
                   : state === 'fail'    ? 0x160004 : 0x030c18;
    g.fillStyle(bodyFill, 1);
    g.fillCircle(lx, ly, r);
    g.lineStyle(state ? 2 : 1, ringCol, state ? 1 : 0.55);
    g.strokeCircle(lx, ly, r);

    // Asymmetric key-notch
    const notch = target === CHIRAL_L ? -11 : 11;
    g.lineStyle(2, ringCol, state ? 0.7 : 0.28);
    g.strokeCircle(lx + notch * 0.35, ly - 5, r * 0.4);
    g.lineStyle(3, ringCol, state ? 0.9 : 0.28);
    g.lineBetween(lx + notch * 0.35, ly - 5, lx + notch * 0.35, ly + r * 0.5);

    // Labels — created once
    if (!this._lockLabel) {
      this._lockLabel = this.add.text(lx, ly - r - 14, 'RECEPTOR', {
        fontFamily: 'Space Mono', fontSize: '8px',
        color: COLORS.TEXT_DIM, letterSpacing: 4,
      }).setOrigin(0.5).setDepth(6);

      this._lockReqLabel = this.add.text(lx, ly + r + 10, '', {
        fontFamily: 'Space Mono', fontSize: '9px', color: COLORS.TEXT_CYAN,
      }).setOrigin(0.5).setDepth(6);
    }

    const reqStr = lv.endless
      ? `Requires: ${this._endlessTarget ?? '?'}`
      : `Requires: ${lv.lockChirality ?? '?'}${this._getLockCharge() != null ? ' / ' + formatCharge(this._getLockCharge()) : ''}`;
    this._lockReqLabel.setText(reqStr);
    this._lockReqLabel.setColor(target === CHIRAL_L ? COLORS.TEXT_CYAN : COLORS.TEXT_AMBER);
  }

  // ──────────────────────────────────────────────── Narrative strip ──

  _buildNarrativeStrip() {
    const lv = this._level;
    if (!lv.narrative || !lv.narrative.length) return;

    const sy = GAME_H - 48;
    const sg = this.add.graphics().setDepth(4);
    sg.fillStyle(0x020912, 0.88);
    sg.fillRect(SB_L, sy, PLAY_W, 48);
    sg.lineStyle(1, COLORS.PANEL_BORDER, 1);
    sg.lineBetween(SB_L, sy, GAME_W - SB_R, sy);

    this._narIdx  = 0;
    this._narText = this.add.text(SB_L + PLAY_W / 2, sy + 10, '', {
      fontFamily: 'Rajdhani', fontSize: '13px', fontStyle: 'italic',
      color: COLORS.TEXT_DIM, align: 'center',
      wordWrap: { width: PLAY_W - 48 },
    }).setOrigin(0.5, 0).setDepth(5);

    this._advanceNarrative();

    this.add.rectangle(SB_L + PLAY_W / 2, sy + 24, PLAY_W, 48, 0x000000, 0)
      .setInteractive({ useHandCursor: true }).setDepth(6)
      .on('pointerdown', () => this._advanceNarrative());
  }

  _advanceNarrative() {
    if (!this._narText) return;
    const lines = this._level.narrative;
    if (!lines || !lines.length) return;
    this._narText.setText(lines[this._narIdx % lines.length]);
    this._narIdx++;
  }

  // ──────────────────────────────────────────────────── Controls ──

  _buildControls() {
    const kb = this.input.keyboard;

    // Cursor keys + A/D for rotation
    this._cursors = kb.createCursorKeys();
    this._adKeys  = kb.addKeys({ left: 'A', right: 'D' });

    kb.on('keydown-Q',     () => this._swapArms());
    kb.on('keydown-SPACE', () => { if (!this._animating && !this._solved) this._sendMolecule(); });
    kb.on('keydown-R',     () => this._reset());
    kb.on('keydown-C',     () => this._openCodex(false));
    kb.on('keydown-Z',     () => { if (!this._animating && !this._solved) this._toggleCharge(); });
    kb.on('keydown-H',     () => this._toggleHint());
    kb.on('keydown-M',     () => {
      // M key: shuffle to next random track during gameplay
      if (this._musicManager) {
        this._musicManager.playRandomTrack(this);
        this._musicManager.updateNowPlayingText(this);
        this._showFeedback('♪ shuffling track…', true);
      }
    });
    kb.on('keydown-ESC',   () => {
      if (this._level.endless && this._endlessScore > 0) {
        this._endlessExit();
      } else {
        this.cameras.main.fadeOut(380, 2, 7, 16);
        this.time.delayedCall(400, () => this.scene.start('LevelSelectScene'));
      }
    });
    kb.on('keydown-TAB', () => {
      this._selIdx = (this._selIdx + 1) % this._atoms.length;
    });

    // Drag to reposition atom arms
    this.input.on('pointerdown', (ptr) => {
      if (ptr.x < SB_L || ptr.x > MID) return;
      this._trySelectAtom(ptr.x, ptr.y);
    });
    this.input.on('pointermove', (ptr) => {
      if (!this._dragging || this._animating) return;
      const dx = ptr.x - L_CX;
      const dy = ptr.y - MOL_CY;
      this._atoms[this._selIdx].angle = Math.atan2(dy, dx);
    });
    this.input.on('pointerup', () => { this._dragging = false; });
  }

  _trySelectAtom(px, py) {
    for (let i = 0; i < this._atoms.length; i++) {
      const a = this._atoms[i];
      const ax = L_CX + Math.cos(a.angle) * BOND;
      const ay = MOL_CY + Math.sin(a.angle) * BOND;
      if (Math.hypot(px - ax, py - ay) < 26) {
        this._selIdx  = i;
        this._dragging = true;
        return;
      }
    }
  }

  // ─────────────────────────────────── Mobile on-screen controls ──
  // Shown only on touch-primary devices. Each button maps to an existing
  // keyboard action so no game logic needs to change.
  _buildMobileControls() {
    // Detect touch capability
    const hasTouch = this.sys.game.device.input.touch;
    if (!hasTouch) return;   // desktop — keyboard controls are sufficient

    const lv   = this._level;
    const GAME_W = this.scale.width;
    const GAME_H = this.scale.height;

    // Button layout constants
    const BTN_W = 76, BTN_H = 48, GAP = 6;
    const ROW_Y = GAME_H - BTN_H / 2 - 8;       // bottom row
    const ROW2_Y = ROW_Y - BTN_H - GAP;          // second row (charge/hint)

    // Helper: draw a tappable rounded-rect button
    const makeBtn = (label, cx, cy, w, h, accentCol, onTap) => {
      const depth = 30;
      const bg  = this.add.graphics().setDepth(depth);
      const drawBg = (hover) => {
        bg.clear();
        bg.fillStyle(hover ? accentCol : 0x040b18, hover ? 0.22 : 0.88);
        bg.fillRoundedRect(cx - w/2, cy - h/2, w, h, 8);
        bg.lineStyle(hover ? 2 : 1, accentCol, hover ? 1.0 : 0.45);
        bg.strokeRoundedRect(cx - w/2, cy - h/2, w, h, 8);
      };
      drawBg(false);

      const txt = this.add.text(cx, cy, label, {
        fontFamily: 'Space Mono', fontSize: '10px', fontStyle: 'bold',
        color: '#' + accentCol.toString(16).padStart(6, '0'),
        letterSpacing: 1,
      }).setOrigin(0.5).setDepth(depth + 1);

      const hit = this.add.rectangle(cx, cy, w, h, 0x000000, 0)
        .setInteractive({ useHandCursor: true }).setDepth(depth + 2);
      hit.on('pointerover',  () => { drawBg(true);  txt.setStyle({ color: '#ffffff' }); });
      hit.on('pointerout',   () => { drawBg(false); txt.setStyle({ color: '#' + accentCol.toString(16).padStart(6,'0') }); });
      hit.on('pointerdown',  () => { onTap(); drawBg(true); });
      hit.on('pointerup',    () => drawBg(false));

      return { bg, txt, hit };
    };

    // ── Row 1 — core actions across the bottom ────────────────────────────
    // Spread buttons across the PLAY area (between sidebars)
    const SB_L = 206, SB_R_START = GAME_W - 210;
    const PLAY_W = SB_R_START - SB_L;
    const btnCount = 5;
    const totalW   = btnCount * BTN_W + (btnCount - 1) * GAP;
    const startX   = SB_L + (PLAY_W - totalW) / 2 + BTN_W / 2;
    const step     = BTN_W + GAP;

    makeBtn('◀ ROT', startX + step * 0, ROW_Y, BTN_W, BTN_H, 0x00e5ff,
      () => { this._atoms[this._selIdx].angle -= 0.28; });

    makeBtn('ROT ▶', startX + step * 1, ROW_Y, BTN_W, BTN_H, 0x00e5ff,
      () => { this._atoms[this._selIdx].angle += 0.28; });

    makeBtn('SWAP', startX + step * 2, ROW_Y, BTN_W, BTN_H, 0xb388ff,
      () => this._swapArms());

    makeBtn('SEND', startX + step * 3, ROW_Y, BTN_W, BTN_H, 0x00e676,
      () => { if (!this._animating && !this._solved) this._sendMolecule(); });

    makeBtn('RESET', startX + step * 4, ROW_Y, BTN_W, BTN_H, 0xff6e40,
      () => this._reset());

    // ── Row 2 — auxiliary actions (charge, hint, next atom) ───────────────
    const aux = [];
    aux.push({ label: 'NEXT ATOM', col: 0x4a8090, fn: () => {
      this._selIdx = (this._selIdx + 1) % this._atoms.length;
    }});

    if (this._getLockCharge() != null) {
      aux.push({ label: '± CHARGE', col: 0xb388ff, fn: () => {
        if (!this._animating && !this._solved) this._toggleCharge();
      }});
    }

    aux.push({ label: '? HINT', col: 0x7060a0, fn: () => this._toggleHint() });

    if (!lv.endless) {
      aux.push({ label: '📖 CODEX', col: 0x4a6a7a, fn: () => this._openCodex(false) });
    }

    const auxTotalW = aux.length * BTN_W + (aux.length - 1) * GAP;
    const auxStartX = SB_L + (PLAY_W - auxTotalW) / 2 + BTN_W / 2;
    aux.forEach((b, i) => {
      makeBtn(b.label, auxStartX + i * step, ROW2_Y, BTN_W, BTN_H, b.col, b.fn);
    });
  }

  // ─── Real molecular context chain renderer ─────────────────────────────────
  // Draws the actual molecular context extending from each substituent, based
  // on chemically accurate chain data in moleculeChains.js.
  // Nodes use CPK colouring. Rings drawn as polygons. Polymer (n) as text badge.
  // Double/triple bonds drawn as parallel lines. Branches drawn perpendicular.
  // All drawing is passive (depth 2, low alpha) — never interactive.
  _drawContextChain(gfx, cx, cy, atoms, alpha = 0.20) {
    if (!atoms || atoms.length === 0) return;

    const BOND   = 90;     // main bond length (px) — matches drawTetrahedralMolecule
    const STEP   = 30;     // chain segment length (px)
    const NODE_R = 4.5;    // element node radius

    // CPK element colours
    const EL_COL = {
      C:0x4a6a6a, N:0x2255bb, O:0xcc3333, S:0xbbaa00, Cl:0x22aa44,
      Br:0x993300, F:0x33cc44, P:0xee7700, H:0x777777,
      ring:0x3a5a6a, ring6:0x3a5a6a, ring5d:0x5a4a2a, Ar:0x5a3a8a,
      '...':0x2a3a4a, '(n)':0x3a4a3a,
    };
    const getCol = (el, override) => override || EL_COL[el] || EL_COL.C;

    // Look up chain data.
    // For numbered levels: use level-specific data from MOLECULE_CHAINS[id].
    // For endless mode: no per-compound chains exist, so fall back to a
    // type-keyed generic dictionary built from the existing level data.
    const lv = this._level;
    let chainData;
    if (lv.endless && this._endlessCompound) {
      // Build a type-keyed lookup from whichever numbered level has the same
      // atom types as this compound (rough match), or use level 5 as fallback.
      const compTypes = (this._endlessCompound.atoms || []).map(a => a.type).sort().join(',');
      // Find the numbered level whose atoms best match this compound
      let bestLv = null, bestScore = -1;
      for (const numLv of Object.keys(MOLECULE_CHAINS)) {
        if (numLv === '47') continue;
        const nlv = this.scene.manager.getScene ? null : null; // can't import LEVELS here
        // Use the chain data keyed by type directly
        const cd = MOLECULE_CHAINS[numLv];
        const cdTypes = Object.keys(cd).sort().join(',');
        const score = compTypes.split(',').filter(t => cd[t] !== undefined).length;
        if (score > bestScore) { bestScore = score; bestLv = numLv; }
      }
      chainData = MOLECULE_CHAINS[bestLv] || MOLECULE_CHAINS['5'] || {};
    } else {
      chainData = MOLECULE_CHAINS[lv.id] || {};
    }

    gfx.setAlpha(alpha);

    // ── Draw one chain arm from a substituent tip ──────────────────────────
    const drawArm = (tipX, tipY, dirAngle, nodes, armAlpha) => {
      if (!nodes || nodes.length === 0) return;

      let curX = tipX, curY = tipY;
      const dirX = Math.cos(dirAngle), dirY = Math.sin(dirAngle);
      const perpX = -dirY, perpY = dirX;    // perpendicular for zigzag
      let zigSign = 1;

      // Scale: if many nodes, reduce step so chain fits on screen
      const SB_L_px = 206, PLAY_RIGHT = 640, PLAY_TOP = 88, PLAY_BOT = 672;
      // Estimate end position and scale down if needed
      const estEndX = tipX + dirX * nodes.length * STEP * 1.3;
      const estEndY = tipY + dirY * nodes.length * STEP * 1.3;
      let scale = 1.0;
      const marginX = Math.min(
        estEndX > tipX ? PLAY_RIGHT - tipX : tipX - SB_L_px,
        1e9
      );
      const marginY = Math.min(
        estEndY > tipY ? PLAY_BOT - tipY : tipY - PLAY_TOP,
        1e9
      );
      const needed = nodes.length * STEP * 1.3;
      const available = Math.min(Math.abs(dirX) > 0.1 ? marginX / Math.abs(dirX) : 1e9,
                                  Math.abs(dirY) > 0.1 ? marginY / Math.abs(dirY) : 1e9);
      if (needed > available && available > 10) {
        scale = Math.max(0.35, available / needed);
      }
      const s = STEP * scale;
      const nr = NODE_R * Math.sqrt(scale);

      nodes.forEach((node, ni) => {
        const el    = node.el;
        const bond  = node.bond || 1;
        const col   = getCol(el, node.col);
        const label = node.label || el;

        // ── Determine next node position ─────────────────────────────────
        // Skeletal notation: alternate direction slightly (30° zigzag)
        // Straight chain stays along dir; zigzag alternates ±15°
        const zigAngle = dirAngle + (zigSign * Math.PI / 12);
        const nxDir = Math.cos(zigAngle), nyDir = Math.sin(zigAngle);
        const nx = curX + nxDir * s;
        const ny = curY + nyDir * s;
        zigSign = -zigSign;

        // ── Special nodes ─────────────────────────────────────────────────
        if (el === '...') {
          // Ellipsis — three fading dots
          gfx.fillStyle(0x3a4a5a, 0.5 * armAlpha);
          for (let d = 1; d <= 3; d++) {
            gfx.fillCircle(curX + dirX * s * 0.28 * d, curY + dirY * s * 0.28 * d, 2.0 - d*0.4);
          }
          curX = nx; curY = ny;
          return;
        }

        if (el === '(n)') {
          // Polymer repeat marker — small bracket text (drawn via labels pool)
          gfx.fillStyle(0x3a4a3a, 0.6 * armAlpha);
          gfx.fillRoundedRect(curX - 14, curY - 9, 28, 18, 3);
          gfx.lineStyle(1, 0x4a6a4a, 0.5 * armAlpha);
          gfx.strokeRoundedRect(curX - 14, curY - 9, 28, 18, 3);
          // label added to _labels pool by caller
          curX = nx; curY = ny;
          return;
        }

        if (el === 'ring6' || el === 'ring5d' || el === 'ring') {
          // Draw a small hexagon or pentagon at current position
          const sides = el === 'ring5d' ? 5 : 6;
          const rr = nr * 2.8 * scale;
          const pts = [];
          for (let i = 0; i < sides; i++) {
            const a = (i / sides) * Math.PI * 2 - Math.PI / 2;
            pts.push({ x: curX + dirX * s * 0.5 + Math.cos(a) * rr,
                       y: curY + dirY * s * 0.5 + Math.sin(a) * rr });
          }
          // Bond to ring
          gfx.lineStyle(1.2, col, 0.45 * armAlpha);
          gfx.lineBetween(curX, curY, pts[0].x, pts[0].y);
          // Ring outline
          gfx.lineStyle(1.2, col, 0.55 * armAlpha);
          gfx.fillStyle(col, 0.06 * armAlpha);
          gfx.fillPoints(pts, true);
          gfx.strokePoints(pts, true);
          // Double bond inside ring for ring5d
          if (el === 'ring5d') {
            const midA = pts[1], midB = pts[2];
            const mxA = (midA.x + midB.x) / 2, myA = (midA.y + midB.y) / 2;
            gfx.lineStyle(1, col, 0.45 * armAlpha);
            gfx.lineBetween(midA.x, midA.y, midB.x, midB.y);
          }
          curX = pts[0].x + dirX * s * 0.5;
          curY = pts[0].y + dirY * s * 0.5;
          return;
        }

        // ── Normal element node ───────────────────────────────────────────
        // Bond line(s)
        gfx.lineStyle(1.5, col, 0.50 * armAlpha);
        if (bond === 1) {
          gfx.lineBetween(curX, curY, nx, ny);
        } else if (bond === 2) {
          const off = 2.0;
          gfx.lineBetween(curX + perpX*off, curY + perpY*off, nx + perpX*off, ny + perpY*off);
          gfx.lineBetween(curX - perpX*off, curY - perpY*off, nx - perpX*off, ny - perpY*off);
        } else if (bond === 3) {
          const off = 2.5;
          gfx.lineBetween(curX, curY, nx, ny);
          gfx.lineBetween(curX + perpX*off, curY + perpY*off, nx + perpX*off, ny + perpY*off);
          gfx.lineBetween(curX - perpX*off, curY - perpY*off, nx - perpX*off, ny - perpY*off);
        }

        // Node glow
        gfx.fillStyle(col, 0.07 * armAlpha);
        gfx.fillCircle(nx, ny, nr * 2.4);
        // Node body
        gfx.fillStyle(col, 0.75 * armAlpha);
        gfx.fillCircle(nx, ny, nr);
        // Rim
        gfx.lineStyle(0.8, col, 0.4 * armAlpha);
        gfx.strokeCircle(nx, ny, nr);

        // ── Branch ───────────────────────────────────────────────────────
        if (node.branch && node.branch.length > 0) {
          // Branch direction: perpendicular to main chain, alternating side
          const branchAngle = dirAngle + Math.PI / 2 * zigSign;
          const bDirX = Math.cos(branchAngle), bDirY = Math.sin(branchAngle);
          const bs = s * 0.75;
          let bx = nx, by = ny;
          node.branch.forEach((b, bi) => {
            const bCol = getCol(b.el, b.col);
            const bBond = b.bond || 1;
            const bnx = bx + bDirX * bs, bny = by + bDirY * bs;
            gfx.lineStyle(1.2, bCol, 0.45 * armAlpha);
            if (bBond === 2) {
              const bpx = -bDirY * 1.8, bpy = bDirX * 1.8;
              gfx.lineBetween(bx + bpx, by + bpy, bnx + bpx, bny + bpy);
              gfx.lineBetween(bx - bpx, by - bpy, bnx - bpx, bny - bpy);
            } else {
              gfx.lineBetween(bx, by, bnx, bny);
            }
            gfx.fillStyle(bCol, 0.70 * armAlpha);
            gfx.fillCircle(bnx, bny, nr * 0.85);
            bx = bnx; by = bny;
          });
        }

        curX = nx; curY = ny;
      });
    };

    // ── Draw each substituent arm ──────────────────────────────────────────
    atoms.forEach((atom, idx) => {
      const nodes = chainData[atom.type];
      if (!nodes || nodes.length === 0) return;  // no chain for this substituent

      const tipX = cx + Math.cos(atom.angle) * BOND;
      const tipY = cy + Math.sin(atom.angle) * BOND;
      // Arm alpha fades slightly for lower-priority atoms (H is usually absent)
      const armAlpha = atom.type === 'H' ? 0 : 1.0;

      drawArm(tipX, tipY, atom.angle, nodes, armAlpha);
    });

    gfx.setAlpha(1);
  }
  // ─── Steric clash detection ──────────────────────────────────────────────
  // Returns true if atom at selIdx overlaps any other atom within MIN_ANGLE (15°).
  // In real sp³ chemistry, substituents cannot collapse to the same angle —
  // the van der Waals repulsion creates an effectively infinite barrier.
  _hasStericClash(selIdx) {
    const MIN_ANGLE = 15 * Math.PI / 180;   // 15° minimum separation
    const me = this._atoms[selIdx];
    const myA = ((me.angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    for (let i = 0; i < this._atoms.length; i++) {
      if (i === selIdx) continue;
      const other = this._atoms[i];
      const otA = ((other.angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      let diff = Math.abs(myA - otA);
      if (diff > Math.PI) diff = Math.PI * 2 - diff;
      if (diff < MIN_ANGLE) return true;
    }
    return false;
  }

  // ─── sp³ 3D perspective projection ──────────────────────────────────────
  // Applies a mild axial tilt to simulate viewing a tetrahedral centre from
  // slightly above the equatorial plane, giving wedge-and-dash depth cues.
  // Atoms near angle=π/2 (pointing down on screen) are foreshortened
  // (shorter bond = going into screen); atoms near angle=-π/2 are lengthened
  // (longer bond + drawn wider = coming toward viewer).
  // The chirality calculation uses the ORIGINAL angles, not projected ones,
  // so the tilt is purely cosmetic.
  _projectSp3(atoms) {
    const TILT = 0.22;   // 0 = flat top-down; 1 = viewed from side; 0.22 ≈ 20° elevation
    return atoms.map(a => {
      // Vertical component of bond direction
      const sinA = Math.sin(a.angle);
      // Foreshorten bonds that go "into screen" (sin > 0 = down on screen = away)
      // and lengthen bonds coming "out of screen" (sin < 0 = up on screen = toward viewer)
      const depthScale = 1 - TILT * sinA;
      return { ...a, dist: (a.dist || 90) * depthScale };
    });
  }

  _swapArms() {
    if (this._atoms.length < 2) return;
    const j = (this._selIdx + 1) % this._atoms.length;
    const tmp = this._atoms[this._selIdx].angle;
    this._atoms[this._selIdx].angle = this._atoms[j].angle;
    this._atoms[j].angle = tmp;
  }

  _toggleCharge() {
    const lv = this._level;
    if (this._getLockCharge() == null) return;   // this level has no charge mechanic
    this._charge = -this._charge;
    if (this._chargeText) {
      this._chargeText.setText(formatCharge(this._charge));
      // Flash the charge text to confirm the toggle
      this.tweens.add({
        targets: this._chargeText,
        scaleX: 1.4, scaleY: 1.4,
        yoyo: true, duration: 140, ease: 'Power2',
      });
    }
    this._showFeedback(`Charge toggled: ${formatCharge(this._charge)}`, true);
  }

  _toggleHint() {
    const lv = this._level;
    if (!lv.hintText) return;

    if (this._hintOverlay) {
      this._hintOverlay.destroy();
      this._hintOverlay = null;
      return;
    }

    const pw = 760, ph = 80;
    const cx = GAME_W / 2, cy = 72;

    const cont = this.add.container(cx, cy).setDepth(18);
    const bg = this.add.graphics();
    bg.fillStyle(0x020c18, 0.96);
    bg.fillRoundedRect(-pw / 2, -ph / 2, pw, ph, 8);
    bg.lineStyle(1, COLORS.VIOLET, 0.5);
    bg.strokeRoundedRect(-pw / 2, -ph / 2, pw, ph, 8);
    cont.add(bg);

    cont.add(this.add.text(-pw / 2 + 14, -ph / 2 + 8, '◈ HINT  [ H ] to dismiss', {
      fontFamily: 'Space Mono', fontSize: '7px', color: COLORS.TEXT_VIOLET, letterSpacing: 4,
    }));
    cont.add(this.add.text(0, 4, lv.hintText, {
      fontFamily: 'Rajdhani', fontSize: '13px', fontStyle: 'italic',
      color: COLORS.TEXT_BRIGHT, wordWrap: { width: pw - 28 }, align: 'center',
    }).setOrigin(0.5));

    this._hintOverlay = cont;
    cont.setAlpha(0);
    this.tweens.add({ targets: cont, alpha: 1, duration: 220 });

    // Auto-dismiss after 6 seconds
    this.time.delayedCall(6000, () => {
      if (this._hintOverlay === cont) {
        this.tweens.add({
          targets: cont, alpha: 0, duration: 380,
          onComplete: () => { cont.destroy(); if (this._hintOverlay === cont) this._hintOverlay = null; },
        });
      }
    });
  }

  // ─────────────────────────────────────────────────────── Sending ──

  _sendMolecule() {
    this._animating    = true;
    this._sendProgress = 0;
    this._gatesPassed  = 0;
    this._sentAtoms    = this._atoms.map(a => ({ ...a }));
    this._sentChiral   = computeChirality(this._sentAtoms);
    this._sentCharge   = this._charge;
    this._animX        = L_CX;
    this._animY        = MOL_CY;
    this._drawLock('pending');
  }

  _applyGate(gateType) {
    switch (gateType) {
      case 'mirror':
        this._sentChiral  = this._sentChiral === CHIRAL_L ? CHIRAL_R : CHIRAL_L;
        this._sentAtoms   = mirrorAtoms(this._sentAtoms);
        break;
      case 'charge':
        this._sentCharge  = -this._sentCharge;
        break;
      case 'filter_l':
        if (this._sentChiral !== CHIRAL_L) {
          this._reject(`FILTERED — L-only gate blocked the ${this._sentChiral}-enantiomer.`);
          return false;
        }
        break;
      case 'filter_r':
        if (this._sentChiral !== CHIRAL_R) {
          this._reject(`FILTERED — R-only gate blocked the ${this._sentChiral}-enantiomer.`);
          return false;
        }
        break;
    }
    return true;
  }

  _arriveAtLock() {
    const lv     = this._level;
    const target = lv.endless ? this._endlessTarget : lv.lockChirality;
    const cOk    = this._sentChiral === target;
    const qOk    = (this._getLockCharge() == null) || (this._sentCharge === this._getLockCharge());

    if (cOk && qOk) {
      this._accept();
    } else {
      let msg = 'REJECTED — ';
      if (!cOk) msg += `chirality ${this._sentChiral} ≠ ${target}. `;
      if (!qOk) msg += `charge ${formatCharge(this._sentCharge)} ≠ ${formatCharge(this._getLockCharge())}.`;
      this._reject(msg.trim());
    }
  }

  _accept() {
    this._animating = false;
    this._drawLock('success');
    this._spawnParticles(this._lockX, this._lockY, COLORS.GREEN_OK, 28);
    this._showFeedback('✓ MOLECULE ACCEPTED — invariant satisfied', true);

    if (this._level.endless) {
      this._endlessScore++;

      // Save high score
      if (this._endlessScore > this._endlessHighScore) {
        this._endlessHighScore = this._endlessScore;
        localStorage.setItem('chiralEndlessHigh', String(this._endlessHighScore));
        if (this._highScoreText) this._highScoreText.setText(`BEST: ${this._endlessHighScore}`);
      }
      if (this._scoreText) this._scoreText.setText(`SCORE: ${this._endlessScore}`);

      // Show compound info card, then advance to next round
      const solved = this._endlessCompound;
      this.time.delayedCall(500, () => {
        this._showCompoundCard(solved, () => {
          this._pickEndlessTarget();
          this._atoms = this._endlessCompound
            ? this._endlessCompound.atoms.map(a => ({ ...a }))
            : this._level.atoms.map(a => ({ ...a }));
          this._drawLock(null);
        });
      });
    } else {
      this._solved = true;

      // Persist completion and unlock next level
      const done = JSON.parse(localStorage.getItem('chiralCompleted') || '[]');
      const isNewCompletion = !done.includes(this._level.id);
      if (isNewCompletion) {
        done.push(this._level.id);
        localStorage.setItem('chiralCompleted', JSON.stringify(done));
      }

      const nextLv = LEVELS.find(l => l.id === this._level.id + 1);
      const unlockedNew = isNewCompletion && nextLv;

      // Level 9 epilogue: show the closing narrative screen first
      if (this._level.epilogue) {
        this.time.delayedCall(1200, () => this._openEpilogue());
        return;
      }

      // Show unlock banner then open codex / victory screen
      if (unlockedNew) {
        this.time.delayedCall(900, () => this._showUnlockBanner(nextLv));
        this.time.delayedCall(2400, () => this._openVictory());
      } else {
        this.time.delayedCall(1300, () => this._openVictory());
      }
    }
  }

  _reject(msg) {
    this._animating = false;
    this._drawLock('fail');
    this._spawnParticles(this._animX, this._animY, COLORS.RED_ERR, 16);
    this._showFeedback(msg, false);
    this.cameras.main.shake(220, 0.005);
    this.time.delayedCall(1400, () => this._drawLock(null));
  }

  _reset() {
    this._animating    = false;
    this._solved       = false;
    this._sendProgress = 0;
    this._gatesPassed  = 0;
    // In endless mode, restore the current compound's atom arrangement
    this._atoms = (this._level.endless && this._endlessCompound)
      ? this._endlessCompound.atoms.map(a => ({ ...a }))
      : this._level.atoms.map(a => ({ ...a }));
    this._charge       = this._level.inputCharge ?? 0;
    if (this._chargeText) this._chargeText.setText(formatCharge(this._charge));
    if (this._feedbackText) { this._feedbackText.destroy(); this._feedbackText = null; }
    this._drawLock(null);
    this._drawPipe();
  }

  _pickEndlessTarget() {
    // Refill shuffled queue when exhausted
    if (this._endlessQueue.length === 0) {
      const indices = ENANTIOMERS.map((_, i) => i);
      // Fisher-Yates shuffle
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      this._endlessQueue = indices;
    }

    const idx = this._endlessQueue.pop();
    const compound = ENANTIOMERS[idx];
    this._endlessCompound = compound;
    this._endlessTarget   = compound.chirality; // 'L' or 'R' from catalogue

    // ── Assign a random gate pattern for this round ───────────────────────
    // Matches the variety of gate types from the numbered experiments:
    //   ~40% simple mirror only
    //   ~20% charge gate + mirror (BOTH-style)
    //   ~20% filter (L or R) then mirror
    //   ~10% charge only (tests Z key)
    //   ~10% double mirror (identity round — teaches chirality)
    const gateRoll = Math.random();
    if (gateRoll < 0.40) {
      this._endlessGates      = ['mirror'];
      this._endlessLockCharge = null;
    } else if (gateRoll < 0.60) {
      // Charge + chirality: lock wants opposite chirality AND a specific charge
      this._endlessGates      = ['charge', 'mirror'];
      this._endlessLockCharge = (Math.random() < 0.5) ? 1 : -1;
    } else if (gateRoll < 0.75) {
      // Filter gate: only one enantiomer passes, then mirror
      const filterGate = (Math.random() < 0.5) ? 'filter_l' : 'filter_r';
      this._endlessGates      = [filterGate, 'mirror'];
      this._endlessLockCharge = null;
    } else if (gateRoll < 0.85) {
      // Charge gate only — chirality passes through unchanged
      this._endlessGates      = ['charge'];
      this._endlessLockCharge = (Math.random() < 0.5) ? 1 : -1;
    } else {
      // Double mirror = identity: build the exact chirality you want
      this._endlessGates      = ['mirror', 'mirror'];
      this._endlessLockCharge = null;
    }

    if (this._lockReqLabel) {
      const _reqCharge = this._endlessLockCharge;
      const _reqStr = `Requires: ${this._endlessTarget}${_reqCharge != null ? ' / ' + formatCharge(_reqCharge) : ''}`;
      this._lockReqLabel.setText(_reqStr);
      this._lockReqLabel.setColor(this._endlessTarget === CHIRAL_L ? COLORS.TEXT_CYAN : COLORS.TEXT_AMBER);
    }
    if (this._lockReqText) {
      this._lockReqText.setText(`Chirality: ${this._endlessTarget}`);
      this._lockReqText.setColor(this._endlessTarget === CHIRAL_L ? COLORS.TEXT_CYAN : COLORS.TEXT_AMBER);
    }

    // Update sidebar compound labels
    if (this._compoundNameText && compound) {
      this._compoundNameText.setText(compound.name);
      this._compoundNameText.setColor(
        compound.chirality === 'L' ? COLORS.TEXT_CYAN : COLORS.TEXT_AMBER
      );
    }
    if (this._compoundSectorText && compound) {
      this._compoundSectorText.setText(compound.sector);
    }

    // Update narrative strip with compound context
    if (this._narText && compound) {
      this._narText.setText(`${compound.name} · ${compound.discovered}`);
    }
  }

  // ─────────────────────────────────── Compound info card (Endless) ──

  _showCompoundCard(compound, onClose) {
    if (!compound) { onClose(); return; }

    const pw = 780, ph = 300;
    const cx = GAME_W / 2, cy = GAME_H / 2;

    const ov = this.add.graphics().setDepth(22).setAlpha(0);
    ov.fillStyle(0x000000, 0.72);
    ov.fillRect(0, 0, GAME_W, GAME_H);

    const pan = this.add.container(cx, cy).setDepth(23).setAlpha(0);

    // Panel BG
    const pbg = this.add.graphics();
    pbg.fillStyle(0x020c18, 1);
    pbg.fillRoundedRect(-pw / 2, -ph / 2, pw, ph, 10);
    pbg.lineStyle(1, COLORS.CYAN_DIM, 0.45);
    pbg.strokeRoundedRect(-pw / 2, -ph / 2, pw, ph, 10);
    // Accent stripe colour by chirality
    const accentCol = compound.chirality === 'L' ? COLORS.CYAN : COLORS.AMBER;
    pbg.lineStyle(3, accentCol, 0.7);
    pbg.lineBetween(-pw / 2 + 10, -ph / 2 + 2, pw / 2 - 10, -ph / 2 + 2);
    pan.add(pbg);

    // ── Score confirmation ──────────────────────────────────────────
    pan.add(this.add.text(0, -ph / 2 + 16, `✓ CORRECT  ·  SCORE: ${this._endlessScore}  ·  BEST: ${this._endlessHighScore}`, {
      fontFamily: 'Space Mono', fontSize: '9px', color: COLORS.TEXT_GREEN, letterSpacing: 5,
    }).setOrigin(0.5));

    // ── Compound name ────────────────────────────────────────────────
    pan.add(this.add.text(0, -ph / 2 + 38, compound.name, {
      fontFamily: 'Space Mono', fontSize: '20px', fontStyle: 'bold',
      color: COLORS.TEXT_BRIGHT, letterSpacing: 2,
    }).setOrigin(0.5));

    // IUPAC + CIP
    pan.add(this.add.text(0, -ph / 2 + 66, `${compound.iupac}  ·  CIP: ${compound.cip}`, {
      fontFamily: 'Rajdhani', fontSize: '11px', fontStyle: 'italic', color: COLORS.TEXT_DIM,
      wordWrap: { width: pw - 60 }, align: 'center',
    }).setOrigin(0.5));

    // Divider
    pan.add(this.add.graphics()
      .lineStyle(1, COLORS.PANEL_BORDER, 1)
      .lineBetween(-pw / 2 + 28, -ph / 2 + 88, pw / 2 - 28, -ph / 2 + 88));

    // Two-column layout: significance (left) | history (right)
    const colW = (pw - 80) / 2;
    const colY = -ph / 2 + 96;

    // Left column header + text
    pan.add(this.add.text(-pw / 2 + 30, colY, '◈ SIGNIFICANCE', {
      fontFamily: 'Space Mono', fontSize: '7px', color: COLORS.TEXT_VIOLET, letterSpacing: 4,
    }));
    pan.add(this.add.text(-pw / 2 + 30, colY + 16, compound.significance, {
      fontFamily: 'Rajdhani', fontSize: '12px', color: '#4a6a8a',
      wordWrap: { width: colW }, lineSpacing: 2,
    }));

    // Vertical divider
    pan.add(this.add.graphics()
      .lineStyle(1, COLORS.PANEL_BORDER, 0.6)
      .lineBetween(0, colY - 4, 0, ph / 2 - 54));

    // Right column header + text
    pan.add(this.add.text(14, colY, '◉ HISTORY', {
      fontFamily: 'Space Mono', fontSize: '7px', color: COLORS.TEXT_GREEN, letterSpacing: 4,
    }));
    pan.add(this.add.text(14, colY + 16, compound.history, {
      fontFamily: 'Rajdhani', fontSize: '12px', color: '#2a6a4a',
      wordWrap: { width: colW }, lineSpacing: 2,
    }));

    // ── Sector / discovered footer ────────────────────────────────────
    pan.add(this.add.graphics()
      .lineStyle(1, COLORS.PANEL_BORDER, 1)
      .lineBetween(-pw / 2 + 28, ph / 2 - 50, pw / 2 - 28, ph / 2 - 50));

    pan.add(this.add.text(-pw / 2 + 30, ph / 2 - 42, `SECTOR: ${compound.sector}`, {
      fontFamily: 'Space Mono', fontSize: '8px', color: COLORS.TEXT_DIM, letterSpacing: 2,
    }));
    pan.add(this.add.text(pw / 2 - 30, ph / 2 - 42, `DISCOVERED: ${compound.discovered}`, {
      fontFamily: 'Space Mono', fontSize: '8px', color: COLORS.TEXT_DIM, letterSpacing: 2,
    }).setOrigin(1, 0));

    // ── Continue button ───────────────────────────────────────────────
    const bY = ph / 2 - 18;
    const bbg = this.add.graphics();
    bbg.fillStyle(0x0a1628, 1);
    bbg.fillRoundedRect(-120, bY - 16, 240, 32, 5);
    bbg.lineStyle(1, accentCol, 0.55);
    bbg.strokeRoundedRect(-120, bY - 16, 240, 32, 5);
    pan.add(bbg);

    const btxt = this.add.text(0, bY, 'NEXT MOLECULE  →', {
      fontFamily: 'Space Mono', fontSize: '11px', fontStyle: 'bold',
      color: COLORS.TEXT_BRIGHT, letterSpacing: 4,
    }).setOrigin(0.5);
    pan.add(btxt);

    const bhit = this.add.rectangle(0, bY, 240, 32, 0, 0)
      .setInteractive({ useHandCursor: true });
    pan.add(bhit);

    bhit.on('pointerover', () => {
      bbg.clear();
      bbg.fillStyle(accentCol, 0.14);
      bbg.fillRoundedRect(-120, bY - 16, 240, 32, 5);
      bbg.lineStyle(2, accentCol, 1);
      bbg.strokeRoundedRect(-120, bY - 16, 240, 32, 5);
      btxt.setColor('#' + accentCol.toString(16).padStart(6, '0'));
    });
    bhit.on('pointerout', () => {
      bbg.clear();
      bbg.fillStyle(0x0a1628, 1);
      bbg.fillRoundedRect(-120, bY - 16, 240, 32, 5);
      bbg.lineStyle(1, accentCol, 0.55);
      bbg.strokeRoundedRect(-120, bY - 16, 240, 32, 5);
      btxt.setColor(COLORS.TEXT_BRIGHT);
    });

    const dismiss = () => {
      this.tweens.add({
        targets: [ov, pan], alpha: 0, duration: 260,
        onComplete: () => { ov.destroy(); pan.destroy(); onClose(); },
      });
    };

    bhit.on('pointerdown', dismiss);

    // Also allow SPACE / ENTER to dismiss
    const spaceKey  = this.input.keyboard.addKey('SPACE');
    const enterKey  = this.input.keyboard.addKey('ENTER');
    const keyDismiss = () => {
      spaceKey.removeAllListeners();
      enterKey.removeAllListeners();
      dismiss();
    };
    spaceKey.once('down', keyDismiss);
    enterKey.once('down', keyDismiss);

    this.tweens.add({ targets: [ov, pan], alpha: 1, duration: 320, ease: 'Power2' });
  }

  // ─────────────────────────────────── Endless exit / name entry ──

  _endlessExit() {
    // If the score qualifies for the leaderboard, show name entry; otherwise just go back.
    if (isLeaderboardScore(this._endlessScore)) {
      this._showNameEntry(this._endlessScore);
    } else {
      this.cameras.main.fadeOut(380, 2, 7, 16);
      this.time.delayedCall(400, () => this.scene.start('LevelSelectScene'));
    }
  }

  _showNameEntry(score) {
    // Play hi-entry-bgm for the leaderboard name entry — same as Clover Delve
    if (this._musicManager) {
      this._musicManager.playTrack('hi-entry-bgm');
      this._musicManager.updateNowPlayingText(this);
    }

    const pw = 560, ph = 280;
    const cx = GAME_W / 2, cy = GAME_H / 2;

    const ov = this.add.graphics().setDepth(28).setAlpha(0);
    ov.fillStyle(0x000000, 0.88);
    ov.fillRect(0, 0, GAME_W, GAME_H);

    const pan = this.add.container(cx, cy).setDepth(29).setAlpha(0);

    const pbg = this.add.graphics();
    pbg.fillStyle(0x020c18, 1);
    pbg.fillRoundedRect(-pw / 2, -ph / 2, pw, ph, 10);
    pbg.lineStyle(2, COLORS.AMBER, 0.5);
    pbg.strokeRoundedRect(-pw / 2, -ph / 2, pw, ph, 10);
    pbg.lineStyle(3, COLORS.AMBER, 0.7);
    pbg.lineBetween(-pw / 2 + 10, -ph / 2 + 2, pw / 2 - 10, -ph / 2 + 2);
    pan.add(pbg);

    pan.add(this.add.text(0, -ph / 2 + 18, '◈  LEADERBOARD SCORE', {
      fontFamily: 'Space Mono', fontSize: '9px', color: COLORS.TEXT_AMBER, letterSpacing: 6,
    }).setOrigin(0.5));

    pan.add(this.add.text(0, -ph / 2 + 42, `SCORE: ${score}`, {
      fontFamily: 'Space Mono', fontSize: '32px', fontStyle: 'bold',
      color: COLORS.TEXT_BRIGHT, letterSpacing: 4,
    }).setOrigin(0.5).setShadow(0, 0, '#ffab00', 14, false, true));

    pan.add(this.add.text(0, -ph / 2 + 92, 'Enter your name for the leaderboard:', {
      fontFamily: 'Rajdhani', fontSize: '14px', color: COLORS.TEXT_DIM,
    }).setOrigin(0.5));

    // ── HTML input overlay ──────────────────────────────────────────────
    // We use a temporary DOM input element positioned over the canvas.
    const gameCanvas = this.game.canvas;
    const rect       = gameCanvas.getBoundingClientRect();
    const scaleX     = rect.width  / GAME_W;
    const scaleY     = rect.height / GAME_H;

    const inp = document.createElement('input');
    inp.type        = 'text';
    inp.maxLength   = 18;
    inp.placeholder = 'YOUR NAME';
    inp.value       = '';
    Object.assign(inp.style, {
      position:         'fixed',
      left:             `${rect.left + (cx - 140) * scaleX}px`,
      top:              `${rect.top  + (cy - 18)  * scaleY}px`,
      width:            `${280 * scaleX}px`,
      height:           `${Math.max(36, 36 * scaleY)}px`,
      fontSize:         `${Math.max(14, 14 * scaleY)}px`,
      fontFamily:       '"Space Mono", monospace',
      textAlign:        'center',
      background:       '#020c18',
      color:            '#e8f4f8',
      border:           '1px solid #ffab00',
      borderRadius:     '4px',
      outline:          'none',
      letterSpacing:    '3px',
      textTransform:    'uppercase',
      zIndex:           '9999',
      padding:          '0 8px',
      webkitAppearance: 'none',
      appearance:       'none',
    });
    inp.setAttribute('inputmode', 'text');
    inp.setAttribute('autocomplete', 'off');
    inp.setAttribute('autocorrect', 'off');
    inp.setAttribute('autocapitalize', 'characters');
    inp.setAttribute('spellcheck', 'false');
    document.body.appendChild(inp);

    // Disable Phaser keyboard capture while DOM input is focused so that
    // game-bound keys (A, D, Q, Z, R, H, M, C, TAB, SPACE, ESC, etc.) pass
    // through to the browser input element rather than being swallowed by Phaser.
    const _disableKeys = () => {
      if (this.input && this.input.keyboard) {
        this.input.keyboard.enabled = false;
      }
    };
    const _enableKeys = () => {
      if (this.input && this.input.keyboard) {
        this.input.keyboard.enabled = true;
      }
    };
    inp.addEventListener('focus', _disableKeys);
    inp.addEventListener('blur',  _enableKeys);

    setTimeout(() => inp.focus(), 60);

    // Confirm button
    const confirmScore = () => {
      const name = inp.value.trim() || 'ANONYMOUS';
      document.body.removeChild(inp);
      // Re-enable Phaser keyboard before we navigate away
      if (this.input && this.input.keyboard) this.input.keyboard.enabled = true;
      submitScore(name, score);
      this.tweens.add({
        targets: [ov, pan], alpha: 0, duration: 300,
        onComplete: () => {
          ov.destroy(); pan.destroy();
          this.cameras.main.fadeOut(380, 2, 7, 16);
          this.time.delayedCall(400, () =>
            this.scene.start('LevelSelectScene', { showLeaderboard: true })
          );
        },
      });
    };

    // Enter key submits
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') confirmScore();
    });

    const bY = ph / 2 - 28;
    const bbg = this.add.graphics();
    bbg.fillStyle(0x0a1628, 1);
    bbg.fillRoundedRect(-110, bY - 18, 220, 36, 5);
    bbg.lineStyle(1, COLORS.AMBER, 0.55);
    bbg.strokeRoundedRect(-110, bY - 18, 220, 36, 5);
    pan.add(bbg);

    const btxt = this.add.text(0, bY, 'SUBMIT SCORE  →', {
      fontFamily: 'Space Mono', fontSize: '11px', fontStyle: 'bold',
      color: COLORS.TEXT_BRIGHT, letterSpacing: 4,
    }).setOrigin(0.5);
    pan.add(btxt);

    const bhit = this.add.rectangle(0, bY, 220, 36, 0, 0)
      .setInteractive({ useHandCursor: true });
    pan.add(bhit);

    bhit.on('pointerover', () => {
      bbg.clear();
      bbg.fillStyle(COLORS.AMBER, 0.14);
      bbg.fillRoundedRect(-110, bY - 18, 220, 36, 5);
      bbg.lineStyle(2, COLORS.AMBER, 1);
      bbg.strokeRoundedRect(-110, bY - 18, 220, 36, 5);
      btxt.setColor(COLORS.TEXT_AMBER);
    });
    bhit.on('pointerout', () => {
      bbg.clear();
      bbg.fillStyle(0x0a1628, 1);
      bbg.fillRoundedRect(-110, bY - 18, 220, 36, 5);
      bbg.lineStyle(1, COLORS.AMBER, 0.55);
      bbg.strokeRoundedRect(-110, bY - 18, 220, 36, 5);
      btxt.setColor(COLORS.TEXT_BRIGHT);
    });
    bhit.on('pointerdown', confirmScore);

    this.tweens.add({ targets: [ov, pan], alpha: 1, duration: 320, ease: 'Power2' });
  }

  _showFeedback(msg, success) {
    if (this._feedbackText) this._feedbackText.destroy();
    this._feedbackText = this.add.text(MID, GAME_H - 64, msg, {
      fontFamily: 'Space Mono', fontSize: '11px',
      color: success ? COLORS.TEXT_GREEN : COLORS.TEXT_RED,
      letterSpacing: 1,
    }).setOrigin(0.5).setAlpha(0).setDepth(9);
    this.tweens.add({ targets: this._feedbackText, alpha: 1, duration: 280 });
  }

  // ──────────────────────────────────────── Unlock banner ──

  _showUnlockBanner(nextLv) {
    const bw = 520, bh = 72;
    const bx = GAME_W / 2, by = GAME_H / 2 - 140;

    const bg = this.add.graphics().setDepth(25).setAlpha(0);
    bg.fillStyle(0x001a0a, 1);
    bg.fillRoundedRect(bx - bw / 2, by - bh / 2, bw, bh, 8);
    bg.lineStyle(2, COLORS.GREEN_OK, 1);
    bg.strokeRoundedRect(bx - bw / 2, by - bh / 2, bw, bh, 8);

    const label = this.add.text(bx, by - 14, '◉  EXPERIMENT UNLOCKED', {
      fontFamily: 'Space Mono', fontSize: '10px',
      color: COLORS.TEXT_GREEN, letterSpacing: 6,
    }).setOrigin(0.5).setDepth(26).setAlpha(0);

    const title = this.add.text(bx, by + 10, nextLv.title.toUpperCase(), {
      fontFamily: 'Space Mono', fontSize: '16px', fontStyle: 'bold',
      color: COLORS.TEXT_BRIGHT, letterSpacing: 2,
    }).setOrigin(0.5).setDepth(26).setAlpha(0);

    const sub = this.add.text(bx, by + 28, nextLv.subtitle, {
      fontFamily: 'Rajdhani', fontSize: '12px', fontStyle: 'italic',
      color: COLORS.TEXT_DIM,
    }).setOrigin(0.5).setDepth(26).setAlpha(0);

    const targets = [bg, label, title, sub];
    this.tweens.add({ targets, alpha: 1, duration: 340, ease: 'Power2' });
    this.time.delayedCall(1100, () => {
      this.tweens.add({ targets, alpha: 0, duration: 380, ease: 'Power2' });
    });
  }

  // ──────────────────────────────────────── Epilogue ──

  _openEpilogue() {
    const lines = [
      { text: 'Pasteur sorted crystals by tweezers in a cold laboratory.', color: COLORS.TEXT_DIM },
      { text: 'Franklin photographed DNA for 100 hours alone in a basement.', color: '#5a8090' },
      { text: 'Hodgkin mapped insulin across 34 years and a degenerating body.', color: '#6a8060' },
      { text: 'Noddack published the prediction that built the atomic age.', color: '#6a6080' },
      { text: 'Kelsey held the line while industry called her obstructionist.', color: '#806060' },
      { text: 'Julian synthesised cortisone while his home burned.', color: '#806040' },
      { text: 'Noether wrote theorems that held all of physics together,', color: '#7060a0' },
      { text: 'unpaid, unrecognised, until there was no longer any choice.', color: '#7060a0' },
      { text: 'Wu proved the universe was asymmetric. The Nobel went elsewhere.', color: '#a06060' },
      { text: '', color: COLORS.TEXT_DIM },
      { text: 'Chirality is the shape of things that cannot be superimposed on their mirror.', color: COLORS.TEXT_BRIGHT },
      { text: 'So is injustice. So is courage.', color: COLORS.TEXT_CYAN },
      { text: 'The molecules endure. The names deserve to also.', color: COLORS.TEXT_BRIGHT },
    ];

    const ov = this.add.graphics().setDepth(30).setAlpha(0);
    ov.fillStyle(0x000000, 1);
    ov.fillRect(0, 0, GAME_W, GAME_H);

    this.tweens.add({ targets: ov, alpha: 1, duration: 800, ease: 'Power2', onComplete: () => {
      const container = this.add.container(GAME_W / 2, GAME_H / 2).setDepth(31).setAlpha(0);

      // Decorative mirror line
      const deco = this.add.graphics();
      deco.lineStyle(1, COLORS.CYAN_DIM, 0.3);
      deco.lineBetween(-360, -GAME_H / 2 + 48, -360, GAME_H / 2 - 80);
      deco.lineBetween(360,  -GAME_H / 2 + 48, 360,  GAME_H / 2 - 80);
      container.add(deco);

      // Header
      container.add(this.add.text(0, -GAME_H / 2 + 18, 'E P I L O G U E', {
        fontFamily: 'Space Mono', fontSize: '10px', color: COLORS.TEXT_DIM, letterSpacing: 14,
      }).setOrigin(0.5));

      container.add(this.add.text(0, -GAME_H / 2 + 42, 'The Invariants', {
        fontFamily: 'Space Mono', fontSize: '28px', fontStyle: 'bold',
        color: COLORS.TEXT_BRIGHT, letterSpacing: 4,
      }).setOrigin(0.5).setShadow(0, 0, '#00e5ff', 14, false, true));

      // Narrative lines — staggered fade-in
      let lineY = -GAME_H / 2 + 104;
      const textObjs = lines.map((l) => {
        const t = this.add.text(0, lineY, l.text, {
          fontFamily: l.text === '' ? 'Space Mono' : 'Rajdhani',
          fontSize: l.text === '' ? '8px' : '15px',
          fontStyle: l.color === COLORS.TEXT_BRIGHT || l.color === COLORS.TEXT_CYAN ? 'bold' : 'normal',
          color: l.color,
          align: 'center',
          wordWrap: { width: 700 },
        }).setOrigin(0.5, 0).setAlpha(0);
        container.add(t);
        lineY += l.text === '' ? 12 : 22;
        return t;
      });

      // Bottom buttons
      const endlessLv = LEVELS.find(l => l.endless);
      const bY = GAME_H / 2 - 44;

      const makeFinalBtn = (label, offsetX, width, accent, onPress) => {
        const bbg = this.add.graphics();
        bbg.fillStyle(0x040a14, 1);
        bbg.fillRoundedRect(offsetX - width / 2, bY - 19, width, 38, 5);
        bbg.lineStyle(1, accent, 0.5);
        bbg.strokeRoundedRect(offsetX - width / 2, bY - 19, width, 38, 5);
        container.add(bbg);

        const btxt = this.add.text(offsetX, bY, label, {
          fontFamily: 'Space Mono', fontSize: '10px', fontStyle: 'bold',
          color: COLORS.TEXT_DIM, letterSpacing: 3,
        }).setOrigin(0.5);
        container.add(btxt);

        const bhit = this.add.rectangle(offsetX, bY, width, 38, 0, 0)
          .setInteractive({ useHandCursor: true });
        container.add(bhit);

        bhit.on('pointerover', () => {
          bbg.clear();
          bbg.fillStyle(accent, 0.14);
          bbg.fillRoundedRect(offsetX - width / 2, bY - 19, width, 38, 5);
          bbg.lineStyle(2, accent, 1);
          bbg.strokeRoundedRect(offsetX - width / 2, bY - 19, width, 38, 5);
          btxt.setColor('#' + accent.toString(16).padStart(6, '0'));
        });
        bhit.on('pointerout', () => {
          bbg.clear();
          bbg.fillStyle(0x040a14, 1);
          bbg.fillRoundedRect(offsetX - width / 2, bY - 19, width, 38, 5);
          bbg.lineStyle(1, accent, 0.5);
          bbg.strokeRoundedRect(offsetX - width / 2, bY - 19, width, 38, 5);
          btxt.setColor(COLORS.TEXT_DIM);
        });
        bhit.on('pointerdown', () => {
          this.tweens.add({
            targets: [ov, container], alpha: 0, duration: 400,
            onComplete: () => { ov.destroy(); container.destroy(); onPress(); },
          });
        });
      };

      // Also show the codex for level 9 before going to endless
      makeFinalBtn('READ CODEX', -180, 200, COLORS.VIOLET, () => {
        this._openVictory();
      });
      makeFinalBtn('← LEVEL SELECT', 20, 200, COLORS.CYAN_DIM, () => {
        this.cameras.main.fadeOut(420, 2, 7, 16);
        this.time.delayedCall(440, () => this.scene.start('LevelSelectScene', {
          justUnlocked: endlessLv ? endlessLv.id : null,
        }));
      });
      makeFinalBtn('∞ ENDLESS →', 230, 160, COLORS.AMBER, () => {
        this.cameras.main.fadeOut(420, 2, 7, 16);
        this.time.delayedCall(440, () => this.scene.start('PuzzleScene', {
          levelId: endlessLv ? endlessLv.id : 47,
        }));
      });

      // Fade in container, then stagger each text line
      this.tweens.add({ targets: container, alpha: 1, duration: 500, ease: 'Power2', onComplete: () => {
        textObjs.forEach((t, i) => {
          this.time.delayedCall(i * 90, () => {
            this.tweens.add({ targets: t, alpha: 1, duration: 420, ease: 'Power2' });
          });
        });
      }});
    }});
  }

  // ──────────────────────────────────────── Victory / Codex ──

  _openVictory() {
    const lv = this._level;
    const c  = lv.codex;    // may be undefined

    const ov = this.add.graphics().setDepth(20).setAlpha(0);
    ov.fillStyle(0x000000, 0.88);
    ov.fillRect(0, 0, GAME_W, GAME_H);

    const pan = this.add.container(GAME_W / 2, GAME_H / 2).setDepth(21).setAlpha(0);
    const pw = 860, ph = c ? (c.industry ? 620 : 560) : 360;

    // Panel background
    const pbg = this.add.graphics();
    pbg.fillStyle(0x030c18, 1);
    pbg.fillRoundedRect(-pw / 2, -ph / 2, pw, ph, 10);
    pbg.lineStyle(1, COLORS.CYAN_DIM, 0.45);
    pbg.strokeRoundedRect(-pw / 2, -ph / 2, pw, ph, 10);
    // Green top accent
    pbg.lineStyle(2, COLORS.GREEN_OK, 0.5);
    pbg.lineBetween(-pw / 2 + 10, -ph / 2 + 2, pw / 2 - 10, -ph / 2 + 2);
    pan.add(pbg);

    // Header
    pan.add(this.add.text(0, -ph / 2 + 18, c ? 'CODEX ENTRY' : 'EXPERIMENT COMPLETE', {
      fontFamily: 'Space Mono', fontSize: '9px', color: COLORS.TEXT_GREEN, letterSpacing: 8,
    }).setOrigin(0.5));

    if (c) {
      // ── Codex variant ──────────────────────────────────────────────
      pan.add(this.add.text(0, -ph / 2 + 40, c.title, {
        fontFamily: 'Space Mono', fontSize: '22px', fontStyle: 'bold',
        color: COLORS.TEXT_BRIGHT, letterSpacing: 2,
      }).setOrigin(0.5));

      pan.add(this.add.graphics()
        .lineStyle(1, COLORS.PANEL_BORDER, 1)
        .lineBetween(-pw / 2 + 28, -ph / 2 + 68, pw / 2 - 28, -ph / 2 + 68));

      pan.add(this.add.text(0, -ph / 2 + 82, c.text, {
        fontFamily: 'Rajdhani', fontSize: '14px', color: '#4a8090',
        wordWrap: { width: pw - 72 }, align: 'center', lineSpacing: 4,
      }).setOrigin(0.5, 0));

      // Benefactors panel (if present)
      if (c.benefactors) {
        const bbg = this.add.graphics();
        bbg.fillStyle(0x0a0a20, 1);
        bbg.fillRoundedRect(-pw / 2 + 22, ph / 2 - 248, pw - 44, 56, 7);
        bbg.lineStyle(1, COLORS.CYAN_DIM, 0.25);
        bbg.strokeRoundedRect(-pw / 2 + 22, ph / 2 - 248, pw - 44, 56, 7);
        pan.add(bbg);

        pan.add(this.add.text(-pw / 2 + 34, ph / 2 - 244, '◆ BENEFACTORS', {
          fontFamily: 'Space Mono', fontSize: '8px', color: COLORS.TEXT_CYAN, letterSpacing: 5,
        }));
        pan.add(this.add.text(0, ph / 2 - 214, c.benefactors, {
          fontFamily: 'Rajdhani', fontSize: '11px', color: '#2a6a7a',
          wordWrap: { width: pw - 72 }, align: 'center',
        }).setOrigin(0.5));
      }

      // Insight panel
      const ibg = this.add.graphics();
      ibg.fillStyle(COLORS.VIOLET_DIM, 0.2);
      ibg.fillRoundedRect(-pw / 2 + 22, ph / 2 - 178, pw - 44, 56, 7);
      ibg.lineStyle(1, COLORS.VIOLET, 0.3);
      ibg.strokeRoundedRect(-pw / 2 + 22, ph / 2 - 178, pw - 44, 56, 7);
      pan.add(ibg);

      pan.add(this.add.text(-pw / 2 + 34, ph / 2 - 174, '◈ INVARIANT INSIGHT', {
        fontFamily: 'Space Mono', fontSize: '8px', color: COLORS.TEXT_VIOLET, letterSpacing: 5,
      }));
      pan.add(this.add.text(0, ph / 2 - 144, c.insight, {
        fontFamily: 'Rajdhani', fontSize: '12px', fontStyle: 'italic',
        color: COLORS.TEXT_VIOLET, wordWrap: { width: pw - 72 }, align: 'center',
      }).setOrigin(0.5));

      // Industry panel
      if (c.industry) {
        const indBg = this.add.graphics();
        indBg.fillStyle(0x0a1a08, 1);
        indBg.fillRoundedRect(-pw / 2 + 22, ph / 2 - 116, pw - 44, 52, 7);
        indBg.lineStyle(1, COLORS.GREEN_OK, 0.22);
        indBg.strokeRoundedRect(-pw / 2 + 22, ph / 2 - 116, pw - 44, 52, 7);
        pan.add(indBg);

        pan.add(this.add.text(-pw / 2 + 34, ph / 2 - 112, '◉ INDUSTRIAL LEGACY', {
          fontFamily: 'Space Mono', fontSize: '8px', color: COLORS.TEXT_GREEN, letterSpacing: 5,
        }));
        pan.add(this.add.text(0, ph / 2 - 82, c.industry, {
          fontFamily: 'Rajdhani', fontSize: '11px', color: '#2a7a4a',
          wordWrap: { width: pw - 72 }, align: 'center',
        }).setOrigin(0.5));
      }
    } else {
      // ── Simple victory variant (no codex) ─────────────────────────
      pan.add(this.add.text(0, -ph / 2 + 52, lv.title, {
        fontFamily: 'Space Mono', fontSize: '22px', fontStyle: 'bold',
        color: COLORS.TEXT_BRIGHT, letterSpacing: 2,
      }).setOrigin(0.5));

      pan.add(this.add.text(0, -ph / 2 + 84, lv.subtitle, {
        fontFamily: 'Rajdhani', fontSize: '15px', fontStyle: 'italic',
        color: COLORS.TEXT_DIM,
      }).setOrigin(0.5));

      pan.add(this.add.text(0, -ph / 2 + 120, lv.teachingMoment || '', {
        fontFamily: 'Rajdhani', fontSize: '16px', color: '#4a8090',
        wordWrap: { width: pw - 80 }, align: 'center', lineSpacing: 5,
      }).setOrigin(0.5, 0));
    }

    // ── Navigation buttons ──────────────────────────────────────────
    const nextLv = LEVELS.find(l => l.id === lv.id + 1);
    const bY     = ph / 2 - 28;

    // Helper to build a button inside the container
    const makeBtn = (label, offsetX, width, onPress) => {
      const bbg = this.add.graphics();
      bbg.fillStyle(0x0a1628, 1);
      bbg.fillRoundedRect(offsetX - width / 2, bY - 19, width, 38, 5);
      bbg.lineStyle(1, COLORS.CYAN_DIM, 0.65);
      bbg.strokeRoundedRect(offsetX - width / 2, bY - 19, width, 38, 5);
      pan.add(bbg);

      const btxt = this.add.text(offsetX, bY, label, {
        fontFamily: 'Space Mono', fontSize: '11px', fontStyle: 'bold',
        color: COLORS.TEXT_BRIGHT, letterSpacing: 3,
      }).setOrigin(0.5);
      pan.add(btxt);

      const bhit = this.add.rectangle(offsetX, bY, width, 38, 0, 0)
        .setInteractive({ useHandCursor: true });
      pan.add(bhit);

      bhit.on('pointerover', () => {
        bbg.clear();
        bbg.fillStyle(0x00e5ff, 0.12);
        bbg.fillRoundedRect(offsetX - width / 2, bY - 19, width, 38, 5);
        bbg.lineStyle(2, COLORS.CYAN, 1);
        bbg.strokeRoundedRect(offsetX - width / 2, bY - 19, width, 38, 5);
        btxt.setColor(COLORS.TEXT_CYAN);
      });
      bhit.on('pointerout', () => {
        bbg.clear();
        bbg.fillStyle(0x0a1628, 1);
        bbg.fillRoundedRect(offsetX - width / 2, bY - 19, width, 38, 5);
        bbg.lineStyle(1, COLORS.CYAN_DIM, 0.65);
        bbg.strokeRoundedRect(offsetX - width / 2, bY - 19, width, 38, 5);
        btxt.setColor(COLORS.TEXT_BRIGHT);
      });
      bhit.on('pointerdown', () => {
        this.tweens.add({
          targets: [ov, pan], alpha: 0, duration: 260,
          onComplete: () => { ov.destroy(); pan.destroy(); onPress(); },
        });
      });
    };

    // Determine if this solve just unlocked the next level for the first time
    const done = JSON.parse(localStorage.getItem('chiralCompleted') || '[]');
    const justUnlockedId = nextLv && done.includes(lv.id) ? nextLv.id : null;

    if (nextLv) {
      // Two buttons: back to select + next level
      makeBtn('← LEVEL SELECT', -150, 240, () => {
        this.cameras.main.fadeOut(420, 2, 7, 16);
        this.time.delayedCall(440, () => this.scene.start('LevelSelectScene', { justUnlocked: justUnlockedId }));
      });
      makeBtn('NEXT EXPERIMENT →', 140, 258, () => {
        this.cameras.main.fadeOut(420, 2, 7, 16);
        this.time.delayedCall(440, () => this.scene.start('PuzzleScene', { levelId: nextLv.id }));
      });
    } else {
      // Final level — only back button
      makeBtn('← LEVEL SELECT', 0, 240, () => {
        this.cameras.main.fadeOut(420, 2, 7, 16);
        this.time.delayedCall(440, () => this.scene.start('LevelSelectScene'));
      });
    }

    this.tweens.add({ targets: [ov, pan], alpha: 1, duration: 360, ease: 'Power2' });
  }

  // Keep the old _openCodex as a passthrough for the C-key
  _openCodex(afterSolve) {
    // When triggered by keypress outside of solve flow, use the full victory screen
    // if already solved, or a codex-only view if not yet solved
    const lv = this._level;
    if (!lv.codex) return;
    if (afterSolve) { this._openVictory(); return; }

    // Read-only codex peek (C key mid-puzzle — only show if already completed)
    const done = JSON.parse(localStorage.getItem('chiralCompleted') || '[]');
    if (!done.includes(lv.id)) return;
    this._openVictory();
  }

  // ───────────────────────────────────────────────────── Particles ──

  _spawnParticles(x, y, color, n) {
    for (let i = 0; i < n; i++) {
      this._particles.push({
        x, y,
        vx:    Phaser.Math.FloatBetween(-3.5, 3.5),
        vy:    Phaser.Math.FloatBetween(-4.5, 0.5),
        size:  Phaser.Math.FloatBetween(2, 5),
        life:  1,
        decay: Phaser.Math.FloatBetween(0.014, 0.028),
        color,
      });
    }
  }

  // ──────────────────────────────────────────────────────── Update ──

  update(time, delta) {
    this._t += delta / 1000;
    const dt = delta / 1000;

    // ── Keyboard arm rotation ──────────────────────────────────────────────
    const leftHeld  = (this._cursors.left.isDown)  || (this._adKeys.left  && this._adKeys.left.isDown);
    const rightHeld = (this._cursors.right.isDown) || (this._adKeys.right && this._adKeys.right.isDown);

    if (!this._animating && !this._solved) {
      const spd = 1.9;
      if (leftHeld || rightHeld) {
        const prev = this._atoms[this._selIdx].angle;
        if (leftHeld)  this._atoms[this._selIdx].angle -= spd * dt;
        if (rightHeld) this._atoms[this._selIdx].angle += spd * dt;
        // Steric clash: if this atom now overlaps another within 15° → block
        if (this._hasStericClash(this._selIdx)) {
          this._atoms[this._selIdx].angle = prev;  // revert
          this._stericFlash = Math.min(1, (this._stericFlash || 0) + 0.8);
        } else {
          this._stericFlash = Math.max(0, (this._stericFlash || 0) - 0.05);
        }
      } else {
        this._stericFlash = Math.max(0, (this._stericFlash || 0) - 0.05);
      }
    }

    // ── Compute current chiralities ───────────────────────────────────────
    const leftAtoms  = this._atoms;
    const rightAtoms = mirrorAtoms(leftAtoms);
    const leftChiral  = computeChirality(leftAtoms);
    const rightChiral = computeChirality(rightAtoms);

    // Update sidebar readouts
    if (this._yourChiralText) {
      this._yourChiralText.setText(leftChiral);
      this._yourChiralText.setColor(leftChiral === CHIRAL_L ? COLORS.TEXT_CYAN : COLORS.TEXT_AMBER);
    }
    if (this._mirrorChiralText) {
      this._mirrorChiralText.setText(rightChiral);
      this._mirrorChiralText.setColor(rightChiral === CHIRAL_L ? COLORS.TEXT_CYAN : COLORS.TEXT_AMBER);
    }

    // Match indicator — simulate gate chain to find the required PRE-gate build state.
    // For gated levels the player builds a molecule that will be TRANSFORMED during
    // flight; the indicator must compare the player's current state against what they
    // need to have BEFORE the gates, not against the lock directly.
    const _simGates = (gates, lockCh, lockQ) => {
      let c = lockCh, q = lockQ;
      for (let i = (gates || []).length - 1; i >= 0; i--) {
        const g = gates[i];
        if      (g === 'mirror')   c = (c === CHIRAL_L) ? CHIRAL_R : CHIRAL_L;
        else if (g === 'charge')   q = (q != null) ? -q : q;
        else if (g === 'filter_l') c = CHIRAL_L;   // only L survives → must build L
        else if (g === 'filter_r') c = CHIRAL_R;   // only R survives → must build R
      }
      return { needChiral: c, needCharge: q };
    };
    const lv_ = this._level;
    const _lockCh = lv_.endless ? this._endlessTarget : lv_.lockChirality;
    const _lockQ  = this._getLockCharge();
    const { needChiral, needCharge } = _simGates(this._getGates(), _lockCh, _lockQ);

    const cMatch   = leftChiral === needChiral;
    const qMatch   = (needCharge == null) || (this._charge === needCharge);
    const allMatch = cMatch && qMatch;

    if (this._matchGfx) {
      this._matchGfx.clear();
      this._matchGfx.fillStyle(allMatch ? COLORS.GREEN_OK : COLORS.RED_ERR, 0.08);
      this._matchGfx.fillRoundedRect(7, 202, SB_L - 12, 52, 4);
      this._matchGfx.lineStyle(1, allMatch ? COLORS.GREEN_OK : 0x280a0a, 1);
      this._matchGfx.strokeRoundedRect(7, 202, SB_L - 12, 52, 4);
    }
    if (this._matchText) {
      this._matchText.setText(allMatch ? '✓ MATCHES LOCK\nReady to send!' : '✗ NO MATCH\nAdjust molecule');
      this._matchText.setColor(allMatch ? COLORS.TEXT_GREEN : COLORS.TEXT_RED);
    }

    // ── Draw left (player) molecule ───────────────────────────────────────
    this._molGfxL.clear();
    this._labels.forEach(l => l.destroy());
    this._labels = [];

    if (!this._animating) {
      // Selection highlight
      const sa = leftAtoms[this._selIdx];
      if (sa) {
        const sx = L_CX + Math.cos(sa.angle) * BOND;
        const sy = MOL_CY + Math.sin(sa.angle) * BOND;
        const pulse = 0.28 + 0.28 * Math.sin(this._t * 5);
        this._molGfxL.lineStyle(2, COLORS.CYAN, 0.5);
        this._molGfxL.strokeCircle(sx, sy, 26);
        this._molGfxL.lineStyle(1, COLORS.CYAN, pulse);
        this._molGfxL.strokeCircle(sx, sy, 35);
      }

      // Passive context chain — shows stereocentre embedded in larger molecule
      this._drawContextChain(this._molGfxL, L_CX, MOL_CY, leftAtoms, 0.20);
      // Apply sp³ 3D perspective: slight elevation tilt gives wedge/dash feel
      const projL = this._projectSp3(leftAtoms);
      drawTetrahedralMolecule(this._molGfxL, L_CX, MOL_CY, projL, 1, 1);
      const ll = drawAtomLabels(this, L_CX, MOL_CY, leftAtoms, 1, 1);
      this._labels.push(...ll);

      // Eₐ activation-energy labels on each bond (passive eye-candy)
      const ol = drawOrbitalLabels(this, L_CX, MOL_CY, leftAtoms, 1, 0.9);
      this._labels.push(...ol);

      // Chirality badge
      const bc = leftChiral === CHIRAL_L ? COLORS.CYAN : COLORS.AMBER;
      this._molGfxL.fillStyle(bc, 0.15);
      this._molGfxL.fillRoundedRect(L_CX - 38, MOL_CY - 128, 76, 26, 4);
      this._molGfxL.lineStyle(1, bc, 0.55);
      this._molGfxL.strokeRoundedRect(L_CX - 38, MOL_CY - 128, 76, 26, 4);
      const bl = this.add.text(L_CX, MOL_CY - 115, leftChiral === CHIRAL_L ? 'L' : 'R', {
        fontFamily: 'Space Mono', fontSize: '11px', fontStyle: 'bold',
        color: leftChiral === CHIRAL_L ? COLORS.TEXT_CYAN : COLORS.TEXT_AMBER,
      }).setOrigin(0.5).setDepth(5);
      this._labels.push(bl);

      // ── Dynamic bond energy labels ───────────────────────────────────────
      // Show actual C–X bond dissociation energy (kJ/mol) at each bond midpoint.
      // Additionally show torsion strain when atoms approach within 60° (gauche).
      leftAtoms.forEach((atom) => {
        const ea = (ATOM_TYPES[atom.type] && ATOM_TYPES[atom.type].bondEa) || 350;
        // Check for gauche/eclipsed strain with nearest other atom
        const myA  = ((atom.angle % (Math.PI*2)) + Math.PI*2) % (Math.PI*2);
        let minSep = Math.PI*2;
        leftAtoms.forEach(other => {
          if (other === atom) return;
          const otA = ((other.angle % (Math.PI*2)) + Math.PI*2) % (Math.PI*2);
          let d = Math.abs(myA - otA);
          if (d > Math.PI) d = Math.PI*2 - d;
          minSep = Math.min(minSep, d);
        });
        const STERIC_DEG = minSep * 180 / Math.PI;
        // Torsion strain: ~12 kJ/mol at 60° gauche, rises sharply below 30°
        const torsionStrain = STERIC_DEG < 60 ? Math.round(12 * Math.pow((60 - STERIC_DEG) / 60, 2) * 4) : 0;
        const isClash = STERIC_DEG < 15;
        const energyLabel = isClash
          ? '∞ kJ'
          : torsionStrain > 0
            ? `${ea}+${torsionStrain}`
            : `${ea}`;
        const labelColor = isClash ? '#ff1744' : torsionStrain > 8 ? '#ffab00' : '#1e3a4a';
        const midX = L_CX + Math.cos(atom.angle) * 56;
        const midY = MOL_CY + Math.sin(atom.angle) * 56;
        const perpX = Math.cos(atom.angle + Math.PI/2) * 12;
        const perpY = Math.sin(atom.angle + Math.PI/2) * 12;
        const eaTxt = this.add.text(midX + perpX, midY + perpY, energyLabel, {
          fontFamily: 'Space Mono', fontSize: '7px', color: labelColor,
        }).setOrigin(0.5).setAlpha(isClash ? 0.95 : 0.60).setDepth(6);
        this._labels.push(eaTxt);
      });

      // ── Steric clash red glow ─────────────────────────────────────────────
      if (this._stericFlash > 0.05) {
        this._molGfxL.fillStyle(0xff1744, this._stericFlash * 0.18);
        this._molGfxL.fillCircle(L_CX, MOL_CY, 100);
        this._molGfxL.lineStyle(2, 0xff1744, this._stericFlash * 0.7);
        this._molGfxL.strokeCircle(L_CX, MOL_CY, 105);
        // "STERIC BLOCK" text flash
        if (this._stericFlash > 0.5) {
          const stTxt = this.add.text(L_CX, MOL_CY - 148, '⚠ STERIC BLOCK', {
            fontFamily: 'Space Mono', fontSize: '8px', fontStyle: 'bold', color: '#ff1744',
            letterSpacing: 2,
          }).setOrigin(0.5).setAlpha(this._stericFlash * 0.9).setDepth(8);
          this._labels.push(stTxt);
        }
      }
    }

    // ── Draw right (mirror) molecule ──────────────────────────────────────
    this._molGfxR.clear();
    // Passive context chain — mirror side, more transparent
    this._drawContextChain(this._molGfxR, R_CX, MOL_CY, rightAtoms, 0.10);
    const projR = this._projectSp3(rightAtoms);
    drawTetrahedralMolecule(this._molGfxR, R_CX, MOL_CY, projR, 1, 0.55);
    const rl = drawAtomLabels(this, R_CX, MOL_CY, rightAtoms, 1, 0.45, COLORS.TEXT_DIM);
    this._labels.push(...rl);

    // Mirror badge
    const rc = rightChiral === CHIRAL_L ? COLORS.CYAN : COLORS.AMBER;
    this._molGfxR.fillStyle(rc, 0.08);
    this._molGfxR.fillRoundedRect(R_CX - 38, MOL_CY - 128, 76, 26, 4);
    this._molGfxR.lineStyle(1, rc, 0.25);
    this._molGfxR.strokeRoundedRect(R_CX - 38, MOL_CY - 128, 76, 26, 4);
    const rlbl = this.add.text(R_CX, MOL_CY - 115, rightChiral === CHIRAL_L ? 'L' : 'R', {
      fontFamily: 'Space Mono', fontSize: '11px', fontStyle: 'bold',
      color: rightChiral === CHIRAL_L ? COLORS.TEXT_CYAN : COLORS.TEXT_AMBER,
    }).setOrigin(0.5).setDepth(5).setAlpha(0.45);
    this._labels.push(rlbl);

    // ── Animate traveling molecule ────────────────────────────────────────
    this._animGfx.clear();

    if (this._animating) {
      const gates   = this._getGates();
      const total   = gates.length + 1;          // segments
      const segLen  = 1 / total;
      const speed   = 1.2;                        // progress/sec

      // Build waypoints: source → [gate positions] → lock
      const pts = [
        { x: L_CX, y: MOL_CY },
        ...gates.map((_, i) => ({
          x: L_CX + (this._lockX - L_CX) * ((i + 1) / (gates.length + 1)),
          y: MOL_CY + (this._lockY - MOL_CY) * ((i + 1) / (gates.length + 1)),
        })),
        { x: this._lockX, y: this._lockY },
      ];

      const prevProg = this._sendProgress;
      this._sendProgress = Math.min(this._sendProgress + speed * dt, 1);

      // Detect gate crossings
      for (let gi = 0; gi < gates.length; gi++) {
        const threshold = (gi + 1) * segLen;
        if (prevProg < threshold && this._sendProgress >= threshold && gi >= this._gatesPassed) {
          this._gatesPassed = gi + 1;
          const ok = this._applyGate(gates[gi]);
          if (!ok) return;   // rejected mid-flight
        }
      }

      // Arrived at lock
      if (this._sendProgress >= 1) {
        this._animating = false;
        this._arriveAtLock();
        return;
      }

      // Interpolate position
      const segIdx = Math.min(Math.floor(this._sendProgress / segLen), pts.length - 2);
      const segT   = (this._sendProgress - segIdx * segLen) / segLen;
      const from   = pts[segIdx];
      const to     = pts[segIdx + 1];
      const et     = easeInOut(Math.min(segT, 1));
      this._animX  = from.x + (to.x - from.x) * et;
      this._animY  = from.y + (to.y - from.y) * et;

      // Trail
      this._animGfx.lineStyle(3, COLORS.CYAN, 0.35);
      this._animGfx.lineBetween(L_CX, MOL_CY, this._animX, this._animY);

      // Molecule in flight
      const pulse = 0.82 + 0.18 * Math.sin(this._t * 9);
      drawTetrahedralMolecule(this._animGfx, this._animX, this._animY,
        this._sentAtoms, 0.62 * pulse, 1);
    }

    // ── Particles ─────────────────────────────────────────────────────────
    for (let i = this._particles.length - 1; i >= 0; i--) {
      const p = this._particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.1;
      p.life -= p.decay;
      if (p.life <= 0) { this._particles.splice(i, 1); continue; }
      this._animGfx.fillStyle(p.color, p.life);
      this._animGfx.fillCircle(p.x, p.y, p.size);
    }
  }
}
