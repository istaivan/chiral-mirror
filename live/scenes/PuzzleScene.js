// live/scenes/PuzzleScene.js — Real 5-Mode Stereochemistry Bench, Beamline, Codex, Pause & Initials Flow (v3.00)
import Phaser from 'phaser';
import { COLORS, GAME_W, GAME_H, LEVELS, ACTS, ATOM_TYPES, GATE_META } from '../config.js';
import { ENANTIOMERS } from '../enantiomers.js';
import { CHIRAL } from '../chiral-wasm.js';
import { saveManager } from '../saveManager.js';
import { leaderboard } from '../leaderboard.js';
import {
  computeChirality, invertTetra3D, rotateAtoms3D,
  computeAlkeneEZ, flipAlkeneEZ,
  computeSquarePlanar, toggleSquarePlanar,
  computeDualCenter,
  computeChairState, flipChair,
  evalBeamline,
  drawTetraMolecule, drawAlkeneMolecule, drawSquarePlanarMolecule,
  drawDualCenterMolecule, drawChairMolecule, drawBeamlineGates,
} from '../utils.js';

const TETRA_SLOTS = [
  [0.0, -0.92, 0.26],
  [0.84, 0.48, 0.34],
  [-0.84, 0.48, 0.16],
  [0.0, -0.06, -0.96],
];

function cloneTetra(atoms) {
  return atoms.map((a) => ({ type: a.type, x: a.x, y: a.y, z: a.z }));
}

function buildEndlessTetra(types4, wantStartCfg) {
  const sorted = [...types4].sort((a, b) => (ATOM_TYPES[b]?.cipRank || 0) - (ATOM_TYPES[a]?.cipRank || 0));
  const order = wantStartCfg === 'R' ? [sorted[0], sorted[1], sorted[2], sorted[3]] : [sorted[0], sorted[2], sorted[1], sorted[3]];
  return order.map((type, i) => ({ type, x: TETRA_SLOTS[i][0], y: TETRA_SLOTS[i][1], z: TETRA_SLOTS[i][2] }));
}

export class PuzzleScene extends Phaser.Scene {
  constructor() { super({ key: 'PuzzleScene' }); }

  init(data) {
    this._levelId = (data && data.levelId) ? Number(data.levelId) : 1;
    this._level = LEVELS.find((l) => l.id === this._levelId) || LEVELS[0];
    this._endlessScore = (data && data.endlessScore) || 0;
    this._endlessStreak = (data && data.endlessStreak) || 0;
    this._endlessRound = (data && data.endlessRound) || 0;
  }

  create() {
    this.cameras.main.setBackgroundColor(COLORS.BG);
    this._dynLabels = [];
    this._overlay = null;
    this._overlayKind = null;
    this._animating = false;
    this._solved = false;
    this._moves = 0;
    this._wrongs = 0;
    this._usedHint = false;
    this._showCip = false;
    this._activeCenter = 0;
    this._escArmed = false;
    this._urgencyLeft = this._level.urgency ? 35.0 : 0;
    this._dragging = false;
    this._lastPtr = { x: 0, y: 0 };
    this._currentCompoundObj = null;

    const mm = this.registry.get('musicManager');
    if (mm && (!mm.currentTrack || mm.currentTrack.key === 'titlebgm' || mm.currentTrack.key === 'hi-entry-bgm')) {
      mm.playRandomTrack();
    }

    this._initLevelState();
    this._buildStaticLayout();
    this._buildActionButtons();
    this._setupInput();
    this._redrawStage();
  }

  _initLevelState() {
    const L = this._level;
    this._mode = L.mode || 'TETRA_3D';
    this._gates = [...(L.gates || [])];
    this._checkCharge = Boolean(L.checkCharge);
    this._pkaMode = L.pkaMode ?? null;
    this._lockCharge = L.lockCharge || 0;
    this._lockChirality = L.lockChirality;
    this._compoundLabel = L.compound;
    this._opticalMagX10 = L.opticalMagX10 || 180;

    if (this._mode === 'ENDLESS') {
      this._setupEndlessRound();
    } else if (this._mode === 'TETRA_3D') {
      this._atoms = cloneTetra(L.atoms);
      this._charge = this._checkCharge ? (L.inputCharge ?? 1) : 0;
    } else if (this._mode === 'ALKENE_EZ') {
      this._alkene = { ...L.alkene };
      this._charge = 0;
    } else if (this._mode === 'SQUARE_PLANAR') {
      this._sq = { metal: L.squarePlanar.metal, corners: [...L.squarePlanar.corners] };
      this._charge = 0;
    } else if (this._mode === 'DUAL_CENTER') {
      this._dual = {
        c1Atoms: cloneTetra(L.dualCenter.c1Atoms),
        c2Atoms: cloneTetra(L.dualCenter.c2Atoms),
        symmetricEnds: Boolean(L.dualCenter.symmetricEnds),
      };
      this._activeCenter = 0;
      this._charge = 0;
    } else if (this._mode === 'CONFORMER_CHAIR') {
      this._chair = { ...L.chair };
      this._charge = 0;
    }
  }

  _setupEndlessRound() {
    this._endlessRound++;
    const idx = Math.floor(Math.random() * ENANTIOMERS.length);
    const comp = ENANTIOMERS[idx];
    this._currentCompoundObj = comp;
    this._compoundLabel = `${comp.name} (${comp.sector})`;
    this._lockChirality = comp.cip === 'R' ? 'R' : 'S';
    this._checkCharge = this._endlessRound >= 4 && (this._endlessRound % 3 === 0);
    this._pkaMode = this._checkCharge ? 0 : null;
    this._lockCharge = this._checkCharge ? [1, 0, -1][this._endlessRound % 3] : 0;
    this._charge = this._checkCharge ? 1 : 0;

    // Progressive gate complexity as streak grows!
    const gatePools = [
      [],
      ['mirror'],
      ['filter_l'],
      ['filter_r'],
      ['ngp'],
      ['filter_l', 'mirror'],
      ['filter_r', 'mirror'],
      ['mirror', 'mirror'],
    ];
    let pickGates = [];
    if (this._endlessRound >= 2) {
      const poolIdx = Math.min(gatePools.length - 1, 1 + (this._endlessRound % (gatePools.length - 1)));
      pickGates = [...gatePools[poolIdx]];
      // Ensure gate chain is solvable for target lockChirality
      if (pickGates.includes('filter_l') && !pickGates.includes('mirror')) this._lockChirality = 'S';
      if (pickGates.includes('filter_r') && !pickGates.includes('mirror')) this._lockChirality = 'R';
      if (pickGates.length === 2 && pickGates[0] === 'filter_l' && pickGates[1] === 'mirror') this._lockChirality = 'R';
      if (pickGates.length === 2 && pickGates[0] === 'filter_r' && pickGates[1] === 'mirror') this._lockChirality = 'S';
    }
    this._gates = pickGates;
    // Start on opposite hand so every round requires real reasoning
    const startCfg = this._lockChirality === 'R' ? 'S' : 'R';
    this._atoms = buildEndlessTetra(comp.types, startCfg);
    this._moves = 0;
    this._usedHint = false;
    this._solved = false;
  }

  _buildStaticLayout() {
    const bg = this.add.graphics().setDepth(0);
    bg.lineStyle(1, COLORS.GRID, 0.5);
    for (let x = 0; x <= GAME_W; x += 40) bg.lineBetween(x, 0, x, GAME_H);
    for (let y = 0; y <= GAME_H; y += 40) bg.lineBetween(0, y, GAME_W, y);

    // Top HUD Header Bar
    bg.fillStyle(0x05101f, 0.96);
    bg.fillRect(0, 0, GAME_W, 48);
    bg.lineStyle(1.5, COLORS.PANEL_BORDER, 1);
    bg.lineBetween(0, 48, GAME_W, 48);

    const act = ACTS.find((a) => a.id === this._level.act) || ACTS[0];
    this.add.text(18, 14, `${act.roman}  ·  EXP ${String(this._level.id).padStart(2, '0')}/73`, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '14px', fontStyle: 'bold', color: act.color,
    }).setDepth(5);

    this._titleTxt = this.add.text(235, 14, `${this._level.title}  —  ${this._level.subtitle}`, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '14px', fontStyle: 'bold', color: '#e8f4f8',
    }).setDepth(5);

    this._hudRightTxt = this.add.text(GAME_W - 18, 14, '', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '13px', fontStyle: 'bold', color: '#ffab00',
    }).setOrigin(1, 0).setDepth(5);

    // Left Bench Telemetry Panel (NO AUTO-SPOILER!)
    bg.fillStyle(0x061020, 0.94);
    bg.fillRoundedRect(14, 58, 256, 526, 8);
    bg.lineStyle(1.5, COLORS.PANEL_BORDER, 1);
    bg.strokeRoundedRect(14, 58, 256, 526, 8);

    // Main Reaction Stage Frame
    bg.fillStyle(0x040b16, 0.88);
    bg.fillRoundedRect(280, 58, 986, 526, 8);
    bg.lineStyle(1.5, 0x18344c, 1);
    bg.strokeRoundedRect(280, 58, 986, 526, 8);

    // Subtle bench & receptor sprites
    if (this.textures.exists('lock-receptor')) {
      this._receptorSprite = this.add.image(1152, 310, 'lock-receptor').setScale(0.62).setAlpha(0.75).setDepth(6);
    }

    // Beamline guide channel
    bg.lineStyle(2, 0x0d2b40, 0.9);
    bg.lineBetween(540, 310, 1085, 310);

    // Left sidebar dynamic text slots
    this._sideCompound = this.add.text(26, 70, '', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold', color: '#00e5ff',
      wordWrap: { width: 232 },
    }).setDepth(10);

    this._sideBenchBox = this.add.text(26, 118, '', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11.5px', color: '#e8f4f8',
      backgroundColor: '#091a2d', padding: { x: 8, y: 8 }, fixedWidth: 232, lineSpacing: 4,
    }).setDepth(10);

    this._sideTargetBox = this.add.text(26, 246, '', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11.5px', color: '#ffea00',
      backgroundColor: '#1b1406', padding: { x: 8, y: 8 }, fixedWidth: 232, lineSpacing: 4,
    }).setDepth(10);

    this._sideBrief = this.add.text(26, 356, '', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '10.5px', color: '#9ab9cc',
      wordWrap: { width: 232 }, lineSpacing: 3,
    }).setDepth(10);

    // Stage dynamic graphics & diagnostic feedback banner
    this._stageGfx = this.add.graphics().setDepth(12);
    this._beamGfx = this.add.graphics().setDepth(30);
    this._feedbackTxt = this.add.text(772, 548, '', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold',
      color: '#ffea00', backgroundColor: '#071424', padding: { x: 12, y: 5 }, align: 'center',
      wordWrap: { width: 920 },
    }).setOrigin(0.5).setDepth(35);

    // Level 3 Thalidomide Urgency Stability Bar
    if (this._level.urgency) {
      this._urgTxt = this.add.text(772, 76, '', {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold',
        color: '#ff5252', backgroundColor: '#24080e', padding: { x: 10, y: 3 },
      }).setOrigin(0.5).setDepth(25);
    }
  }

  _buildActionButtons() {
    const y = 626;
    const invertLbl = this._mode === 'ALKENE_EZ' ? 'FLIP (E↔Z) [Q]'
      : this._mode === 'SQUARE_PLANAR' ? 'CIS ↔ TRANS [Q]'
      : this._mode === 'CONFORMER_CHAIR' ? 'RING-FLIP [Q]'
      : this._mode === 'DUAL_CENTER' ? 'INVERT C* [Q]'
      : 'INVERT (R↔S) [Q]';

    const specs = [
      { x: 112, w: 176, label: invertLbl, stroke: 0xb388ff, fill: 0x160f2d, cb: () => this._actionInvert() },
      { x: 292, w: 162, label: this._pkaMode === 3 ? 'REDOX [Z]' : 'pH BUFFER [Z]', stroke: this._checkCharge ? 0xffab00 : 0x263848, fill: 0x1a1306, cb: () => this._actionCharge() },
      { x: 454, w: 140, label: this._mode === 'DUAL_CENTER' ? 'C2 ↔ C3 [TAB]' : 'CIP RING [I]', stroke: 0x40c4ff, fill: 0x071a2b, cb: () => this._mode === 'DUAL_CENTER' ? this._actionTabCenter() : this._actionToggleCip() },
      { x: 642, w: 214, label: '▶ SEND BEAMLINE [SPACE]', stroke: 0x00e676, fill: 0x06291a, cb: () => this._actionSend() },
      { x: 826, w: 126, label: 'CIP [I]', stroke: 0xffea00, fill: 0x1e1a06, cb: () => this._actionToggleCip() },
      { x: 956, w: 112, label: 'HINT [H]', stroke: 0x00e5ff, fill: 0x061c2e, cb: () => this._toggleHint() },
      { x: 1076, w: 112, label: 'CODEX [C]', stroke: 0xff80ab, fill: 0x240b19, cb: () => this._toggleCodex() },
      { x: 1196, w: 112, label: 'PAUSE [P]', stroke: 0x90a4ae, fill: 0x121d26, cb: () => this._togglePause() },
    ];

    this._actionBtns = specs.map((s) => {
      const r = this.add.rectangle(s.x, y, s.w, 34, s.fill, 0.96)
        .setStrokeStyle(1.8, s.stroke, 0.92).setInteractive({ useHandCursor: true }).setDepth(20);
      const t = this.add.text(s.x, y, s.label, {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', fontStyle: 'bold', color: '#e8f4f8',
      }).setOrigin(0.5).setDepth(21);
      r.on('pointerover', () => r.setFillStyle(s.stroke, 0.25));
      r.on('pointerout', () => r.setFillStyle(s.fill, 0.96));
      r.on('pointerdown', () => s.cb());
      return { r, t };
    });
  }

  _setupInput() {
    this._cursors = this.input.keyboard.createCursorKeys();
    this._keys = this.input.keyboard.addKeys('A,D,W,S');

    // Drag-to-rotate 3D molecule on bench zone (x: 280..620)
    this.input.on('pointerdown', (ptr) => {
      if (this._overlay || this._animating) return;
      if (ptr.x >= 280 && ptr.x <= 620 && ptr.y >= 80 && ptr.y <= 560) {
        this._dragging = true;
        this._lastPtr = { x: ptr.x, y: ptr.y };
      }
    });
    this.input.on('pointermove', (ptr) => {
      if (!this._dragging || this._overlay || this._animating) return;
      const dx = ptr.x - this._lastPtr.x;
      const dy = ptr.y - this._lastPtr.y;
      this._lastPtr = { x: ptr.x, y: ptr.y };
      this._rotateActive(dx * 0.014, dy * 0.014);
    });
    this.input.on('pointerup', () => { this._dragging = false; });

    this.input.keyboard.on('keydown', (ev) => {
      const mm = this.registry.get('musicManager');
      // Handle Initials Entry modal keys first!
      if (this._overlayKind === 'initials') {
        this._handleInitialsKey(ev);
        return;
      }
      if (ev.code === 'KeyM' && mm) { mm.playRandomTrack(); return; }
      if (ev.code === 'BracketLeft' && mm) { mm.previousTrack(); return; }
      if (ev.code === 'BracketRight' && mm) { mm.nextTrack(); return; }

      if (this._overlayKind === 'victory') {
        if (ev.code === 'Enter' || ev.code === 'Space') this._goNextLevel();
        else if (ev.code === 'KeyC') this._toggleCodex();
        else if (ev.code === 'KeyR') this.scene.restart({ levelId: this._levelId });
        else if (ev.code === 'Escape') this.scene.start('MenuScene');
        return;
      }
      if (this._overlayKind === 'pause') {
        if (ev.code === 'KeyP') this._closeOverlay();
        else if (ev.code === 'KeyR') this.scene.restart({ levelId: this._levelId });
        else if (ev.code === 'Escape') this._openInitialsEntry();
        return;
      }
      if (this._overlay) {
        if (ev.code === 'Escape' || ev.code === 'KeyH' || ev.code === 'KeyC') this._closeOverlay();
        return;
      }

      if (ev.code === 'KeyQ') this._actionInvert();
      else if (ev.code === 'KeyZ') this._actionCharge();
      else if (ev.code === 'Tab') { ev.preventDefault(); this._actionTabCenter(); }
      else if (ev.code === 'KeyI') this._actionToggleCip();
      else if (ev.code === 'Space' || ev.code === 'Enter') this._actionSend();
      else if (ev.code === 'KeyH') this._toggleHint();
      else if (ev.code === 'KeyC') this._toggleCodex();
      else if (ev.code === 'KeyP') this._togglePause();
      else if (ev.code === 'KeyR') this.scene.restart({ levelId: this._levelId });
      else if (ev.code === 'Escape') this._handleEscEndRun();
    });
  }

  _rotateActive(dYaw, dPitch) {
    if (this._mode === 'TETRA_3D' || this._mode === 'ENDLESS') {
      rotateAtoms3D(this._atoms, dYaw, dPitch, 0);
      this._redrawStage();
    } else if (this._mode === 'DUAL_CENTER') {
      const target = this._activeCenter === 0 ? this._dual.c1Atoms : this._dual.c2Atoms;
      rotateAtoms3D(target, dYaw, dPitch, 0);
      this._redrawStage();
    }
  }

  _actionInvert() {
    if (this._animating || this._solved) return;
    const allowed = this._level.allowedMoves || ['rotate', 'swap', 'mirror'];
    if (!allowed.includes('swap') && !allowed.includes('mirror')) {
      this._setFeedback('Bench inversion locked on this experiment — inspect 3D geometry!', '#ffab00');
      return;
    }
    const mm = this.registry.get('musicManager');
    if (mm) mm.playSfx('invert');
    this._moves++;
    if (this._mode === 'TETRA_3D' || this._mode === 'ENDLESS') {
      invertTetra3D(this._atoms);
    } else if (this._mode === 'ALKENE_EZ') {
      flipAlkeneEZ(this._alkene);
    } else if (this._mode === 'SQUARE_PLANAR') {
      toggleSquarePlanar(this._sq);
    } else if (this._mode === 'CONFORMER_CHAIR') {
      flipChair(this._chair);
    } else if (this._mode === 'DUAL_CENTER') {
      invertTetra3D(this._activeCenter === 0 ? this._dual.c1Atoms : this._dual.c2Atoms);
    }
    this._redrawStage();
  }

  _actionCharge() {
    if (this._animating || this._solved) return;
    const mm = this.registry.get('musicManager');
    if (!this._checkCharge) {
      this._setFeedback('This experiment checks stereochemistry only (no pH / Redox gate active).', '#7ea8be');
      return;
    }
    if (mm) mm.playSfx('ph');
    this._moves++;
    if (this._pkaMode === 0) {
      // Amino acid real Henderson-Hasselbalch cycle: +1 (pH 2) -> 0 (pH 7 zwitterion) -> -1 (pH 11) -> +1
      this._charge = this._charge === 1 ? 0 : (this._charge === 0 ? -1 : 1);
    } else {
      // Redox or 2-state flip: +1 <-> -1
      this._charge = this._charge >= 0 ? -1 : 1;
    }
    this._redrawStage();
  }

  _actionTabCenter() {
    if (this._animating || this._solved) return;
    const mm = this.registry.get('musicManager');
    if (this._mode === 'DUAL_CENTER') {
      if (mm) mm.playSfx('tab');
      this._activeCenter = this._activeCenter === 0 ? 1 : 0;
      this._setFeedback(`Active Stereocenter switched to ${this._activeCenter === 0 ? 'C2 (left)' : 'C3 (right)'}. Press [Q] to invert it.`, '#ffea00');
      this._redrawStage();
    } else {
      this._actionToggleCip();
    }
  }

  _actionToggleCip() {
    const mm = this.registry.get('musicManager');
    if (mm) mm.playSfx('click');
    this._showCip = !this._showCip;
    this._redrawStage();
  }

  // Evaluate current bench state in unified integer form for the WASM kernel
  _currentBenchSummary() {
    if (this._mode === 'TETRA_3D' || this._mode === 'ENDLESS') {
      const cfg = computeChirality(this._atoms);
      const chiralInt = cfg === 'R' ? 1 : (cfg === 'S' ? -1 : 0);
      const wantInt = this._lockChirality === 'R' ? 1 : -1;
      const optDeg = CHIRAL.cm_optical_angle_x10(chiralInt, 0, this._opticalMagX10) / 10;
      return {
        label: `(${cfg})`, chiralInt, isMeso: false, wantInt,
        wantLabel: `(${this._lockChirality})`,
        optStr: `${optDeg >= 0 ? '+' : ''}${optDeg.toFixed(1)}°`,
      };
    }
    if (this._mode === 'ALKENE_EZ') {
      const cfg = computeAlkeneEZ(this._alkene);
      const chiralInt = cfg === 'E' ? 1 : -1;
      const wantInt = this._lockChirality === 'E' ? 1 : -1;
      return { label: `(${cfg})-Alkene`, chiralInt, isMeso: false, wantInt, wantLabel: `(${this._lockChirality})-Alkene`, optStr: '0.0° (achiral π)' };
    }
    if (this._mode === 'SQUARE_PLANAR') {
      const cfg = computeSquarePlanar(this._sq);
      const chiralInt = cfg === 'CIS' ? 1 : -1;
      const wantInt = this._lockChirality === 'CIS' ? 1 : -1;
      return { label: cfg, chiralInt, isMeso: false, wantInt, wantLabel: this._lockChirality, optStr: '0.0° (planar d8)' };
    }
    if (this._mode === 'CONFORMER_CHAIR') {
      const st = computeChairState(this._chair);
      const chiralInt = st.isLowest ? 1 : -1;
      const wantInt = 1;
      return {
        label: `${st.label} (ΔG ${st.strainKj.toFixed(1)} kJ)`,
        chiralInt, isMeso: false, wantInt, wantLabel: 'LOWEST-ΔG CHAIR (EQ)',
        optStr: `ΔG = ${st.strainKj.toFixed(1)} kJ/mol`,
      };
    }
    // DUAL_CENTER
    const dc = computeDualCenter(this._dual);
    const wantMap = { MESO: 0, RR: 1, SS: -1, RS: 1, SR: -1 };
    const optDeg = CHIRAL.cm_optical_angle_x10(dc.chiralInt, dc.isMeso ? 1 : 0, this._opticalMagX10) / 10;
    return {
      label: dc.isMeso ? 'MESO (2R,3S)' : `(${dc.c1},${dc.c2})`,
      dualClass: dc.cls,
      chiralInt: dc.chiralInt,
      isMeso: dc.isMeso,
      wantInt: wantMap[this._lockChirality] ?? 1,
      wantLabel: this._lockChirality === 'MESO' ? 'MESO (σ plane)' : `(${this._lockChirality[0]},${this._lockChirality[1]})`,
      optStr: dc.isMeso ? '0.0° (MESO σ)' : `${optDeg >= 0 ? '+' : ''}${optDeg.toFixed(1)}°`,
    };
  }

  _chargeDisplay(q) {
    if (this._pkaMode === 0) {
      if (q > 0) return 'pH 2 Acidic (+1)';
      if (q === 0) return 'pH 7 Zwitterion (0)';
      return 'pH 11 Basic (−1)';
    }
    if (this._pkaMode === 3) {
      const isFe = this._level.compound && this._level.compound.includes('Fe');
      if (isFe) return q > 0 ? 'Fe³⁺ Oxidized (+1)' : 'Fe²⁺ Reduced (−1)';
      return q > 0 ? 'Oxidized (+1)' : 'Reduced (−1)';
    }
    return q > 0 ? '+1' : (q < 0 ? '−1' : '0');
  }

  _actionSend() {
    if (this._animating || this._solved) return;
    const mm = this.registry.get('musicManager');
    if (mm) mm.playSfx('send');
    this._animating = true;

    const sum = this._currentBenchSummary();
    let verdict = evalBeamline(
      this._gates, sum.chiralInt, this._charge, sum.isMeso,
      sum.wantInt, this._checkCharge, this._lockCharge
    );

    // Extra exact check for Dual-Center diastereomers (RR vs RS etc.)
    if (this._mode === 'DUAL_CENTER' && verdict === 1) {
      let finalClass = sum.dualClass;
      // Apply global mirror flips on RR <-> SS, RS <-> SR
      const mirrorCount = this._gates.filter((g) => g === 'mirror').length;
      if (mirrorCount % 2 === 1) {
        const flipMap = { RR: 'SS', SS: 'RR', RS: 'SR', SR: 'RS', MESO: 'MESO' };
        finalClass = flipMap[finalClass] || finalClass;
      }
      if (finalClass !== this._lockChirality) verdict = 0;
    }

    // Animate glowing particle beam across reaction tube
    const stopX = verdict < 0
      ? 550 + ((1050 - 550) * (-verdict)) / (this._gates.length + 1)
      : 1120;
    const trail = this.textures.exists('particle-trail')
      ? this.add.image(520, 310, 'particle-trail').setScale(0.32).setDepth(32)
      : this.add.circle(520, 310, 12, 0x00e5ff).setDepth(32);

    this.tweens.add({
      targets: trail,
      x: stopX,
      duration: 380,
      ease: 'Cubic.easeOut',
      onComplete: () => {
        trail.destroy();
        this._animating = false;
        if (verdict === 1) {
          this._onLevelSuccess();
        } else {
          this._wrongs++;
          if (mm) mm.playSfx('gate_block');
          this._explainFailure(verdict, sum);
        }
      },
    });
  }

  _explainFailure(verdict, sum) {
    if (verdict < 0) {
      const gi = -verdict - 1;
      const gKey = this._gates[gi];
      const meta = GATE_META[gKey] || { label: gKey };
      if (gKey === 'polarimeter') {
        this._setFeedback(`BLOCKED AT G${gi + 1} POLARIMETER: ${sum.label} has [α]_D = 0.0° (internal mirror plane σ)! Press [TAB]+[Q] to make an optically active isomer.`, '#ff5252');
      } else {
        this._setFeedback(`BLOCKED AT G${gi + 1} ${meta.label}: incoming stereochemistry rejected. Invert [Q] or trace upstream gates before G${gi + 1}!`, '#ff5252');
      }
      return;
    }
    if (this._mode === 'CONFORMER_CHAIR') {
      this._setFeedback(`RECEPTOR STERIC CLASH: Chair still has bulky axial strain (${sum.optStr}). Press [Q] to ring-flip to equatorial!`, '#ff5252');
    } else if (this._checkCharge) {
      this._setFeedback(`RECEPTOR MISMATCH: Check BOTH stereochemistry (${sum.wantLabel}) AND ${this._pkaMode === 3 ? 'Redox' : 'pH Buffer'} (${this._chargeDisplay(this._lockCharge)}) after gates!`, '#ff5252');
    } else {
      this._setFeedback(`RECEPTOR MISMATCH: Delivered wrong stereoisomer for ${sum.wantLabel} lock. Trace gates backwards or press [H] for Lab Notebook!`, '#ff5252');
    }
  }

  _onLevelSuccess() {
    const mm = this.registry.get('musicManager');
    if (mm) mm.playSfx('lock');
    this._solved = true;

    if (this._mode === 'ENDLESS') {
      this._endlessStreak++;
      const gained = CHIRAL.cm_endless_score(this._endlessStreak, this._moves, this._usedHint ? 1 : 0, this._gates.length);
      this._endlessScore += gained;
      saveManager.recordEndlessRun(this._endlessScore, this._endlessStreak, this._currentCompoundObj?.name || '');
      this._setFeedback(`✓ RESOLVED ${this._currentCompoundObj?.name}! +${gained} PTS (${this._endlessStreak}× STREAK) — Loading next racemate...`, '#00e676');
      this.time.delayedCall(900, () => {
        if (!this.scene.isActive()) return;
        this._setupEndlessRound();
        this._redrawStage();
      });
      return;
    }

    const stars = CHIRAL.cm_par_stars(this._moves, this._level.parMoves || 3, this._usedHint ? 1 : 0, this._wrongs);
    saveManager.recordLevelSolve(this._level.id, stars, this._moves);
    this._showVictoryModal(stars);
  }

  _showVictoryModal(stars) {
    this._closeOverlay();
    this._overlayKind = 'victory';
    const c = this.add.container(0, 0).setDepth(60);
    c.add(this.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, 0x01060e, 0.80).setInteractive());
    c.add(this.add.rectangle(GAME_W / 2, 315, 720, 380, 0x061324, 0.98).setStrokeStyle(2.5, 0x00e676, 0.98));

    c.add(this.add.text(GAME_W / 2, 165, `✓ RECEPTOR LOCKED — EXPERIMENT ${String(this._level.id).padStart(2, '0')} COMPLETE`, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '18px', fontStyle: 'bold', color: '#00e676',
    }).setOrigin(0.5));

    c.add(this.add.text(GAME_W / 2, 206, '★'.repeat(stars) + '☆'.repeat(3 - stars) + `   (${this._moves} moves · Par ${this._level.parMoves || 3})`, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '20px', fontStyle: 'bold', color: '#ffea00',
    }).setOrigin(0.5));

    c.add(this.add.text(GAME_W / 2, 244, this._level.compound, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '13px', fontStyle: 'bold', color: '#00e5ff',
    }).setOrigin(0.5));

    c.add(this.add.text(GAME_W / 2, 306, this._level.teachingMoment || this._level.codex?.insight || '', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12.5px', color: '#e8f4f8',
      align: 'center', wordWrap: { width: 640 }, lineSpacing: 4,
    }).setOrigin(0.5));

    const mkBtn = (x, y, w, lbl, col, cb) => {
      const r = this.add.rectangle(x, y, w, 38, 0x091f33).setStrokeStyle(1.8, col).setInteractive({ useHandCursor: true });
      const t = this.add.text(x, y, lbl, {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold', color: '#ffffff',
      }).setOrigin(0.5);
      r.on('pointerdown', cb);
      c.add([r, t]);
    };

    mkBtn(GAME_W / 2 - 190, 444, 210, 'NEXT EXPERIMENT [ENTER]', 0x00e676, () => this._goNextLevel());
    mkBtn(GAME_W / 2 + 40,  444, 180, 'READ CODEX [C]',         0xff80ab, () => this._toggleCodex());
    mkBtn(GAME_W / 2 + 225, 444, 150, 'ARCHIVE',                0x00e5ff, () => this.scene.start('LevelSelectScene', { act: this._level.act }));
    this._overlay = c;
  }

  _goNextLevel() {
    const nextId = this._level.id < 73 ? this._level.id + 1 : 73;
    this.scene.start('PuzzleScene', { levelId: nextId });
  }

  _toggleHint() {
    if (this._overlayKind === 'hint') { this._closeOverlay(); return; }
    this._usedHint = true;
    this._closeOverlay();
    this._overlayKind = 'hint';
    const c = this.add.container(0, 0).setDepth(65);
    c.add(this.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, 0x01050c, 0.78).setInteractive());
    c.add(this.add.rectangle(GAME_W / 2, 315, 760, 290, 0x071526, 0.98).setStrokeStyle(2, 0x00e5ff));
    c.add(this.add.text(GAME_W / 2, 200, 'LAB NOTEBOOK — STEP-BY-STEP DEDUCTION', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '16px', fontStyle: 'bold', color: '#00e5ff',
    }).setOrigin(0.5));
    const hintBody = this._mode === 'ENDLESS' && this._currentCompoundObj
      ? `${this._currentCompoundObj.name} (${this._currentCompoundObj.iupac})\nTarget Receptor: (${this._lockChirality})${this._checkCharge ? ` / ${this._chargeDisplay(this._lockCharge)}` : ''}\n${this._currentCompoundObj.significance}`
      : this._level.hintText;
    c.add(this.add.text(GAME_W / 2, 294, hintBody, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '13px', color: '#e8f4f8',
      align: 'center', wordWrap: { width: 680 }, lineSpacing: 5,
    }).setOrigin(0.5));
    const rb = this.add.rectangle(GAME_W / 2, 412, 200, 36, 0x0a243a).setStrokeStyle(1.6, 0x00e5ff).setInteractive({ useHandCursor: true });
    const rt = this.add.text(GAME_W / 2, 412, 'RETURN TO BENCH [H/ESC]', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', fontStyle: 'bold', color: '#00e5ff',
    }).setOrigin(0.5);
    rb.on('pointerdown', () => this._closeOverlay());
    c.add([rb, rt]);
    this._overlay = c;
  }

  _toggleCodex() {
    if (this._overlayKind === 'codex') { this._closeOverlay(); return; }
    this._closeOverlay();
    this._overlayKind = 'codex';
    const cx = this._level.codex || {};
    const unlocked = this._solved || saveManager.isCompleted(this._level.id);
    const c = this.add.container(0, 0).setDepth(66);
    c.add(this.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, 0x01050c, 0.84).setInteractive());
    c.add(this.add.rectangle(GAME_W / 2, 316, 860, 470, 0x061020, 0.98).setStrokeStyle(2, 0xff80ab));
    c.add(this.add.text(GAME_W / 2, 110, cx.title || this._level.title, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '17px', fontStyle: 'bold', color: '#ff80ab',
    }).setOrigin(0.5));

    const body = [
      cx.text || '',
      '',
      `BENEFACTORS & ALLIES:  ${cx.benefactors || 'Scientific colleagues.'}`,
      '',
      unlocked
        ? `${cx.insight || ''}\n\nREAL-WORLD IMPACT:  ${cx.industry || ''}`
        : '[Solve this experiment to unlock the full Invariant & Industry Archive notes.]',
    ].join('\n');

    c.add(this.add.text(245, 144, body, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', color: '#dcecf5',
      wordWrap: { width: 790 }, lineSpacing: 4,
    }));

    const rb = this.add.rectangle(GAME_W / 2, 514, 210, 36, 0x1e0e1e).setStrokeStyle(1.6, 0xff80ab).setInteractive({ useHandCursor: true });
    const rt = this.add.text(GAME_W / 2, 514, 'CLOSE DOSSIER [C/ESC]', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', fontStyle: 'bold', color: '#ff80ab',
    }).setOrigin(0.5);
    rb.on('pointerdown', () => this._closeOverlay());
    c.add([rb, rt]);
    this._overlay = c;
  }

  _togglePause() {
    if (this._overlayKind === 'pause') { this._closeOverlay(); return; }
    this._closeOverlay();
    this._overlayKind = 'pause';
    const c = this.add.container(0, 0).setDepth(68);
    c.add(this.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, 0x01050c, 0.84).setInteractive());
    c.add(this.add.rectangle(GAME_W / 2, 315, 440, 360, 0x061020, 0.98).setStrokeStyle(2, 0x00e5ff));
    c.add(this.add.text(GAME_W / 2, 166, 'LABORATORY PAUSED', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '20px', fontStyle: 'bold', color: '#00e5ff',
    }).setOrigin(0.5));

    const opts = [
      { y: 222, lbl: 'RESUME EXPERIMENT  [P]',          col: 0x00e676, cb: () => this._closeOverlay() },
      { y: 270, lbl: 'RESTART EXPERIMENT  [R]',         col: 0x40c4ff, cb: () => this.scene.restart({ levelId: this._levelId }) },
      { y: 318, lbl: '7-ACT EXPERIMENT ARCHIVE',        col: 0xb388ff, cb: () => this.scene.start('LevelSelectScene', { act: this._level.act }) },
      { y: 366, lbl: 'END RUN → HIGH SCORE INITIALS [ESC]', col: 0xffab00, cb: () => this._openInitialsEntry() },
      { y: 414, lbl: 'RETURN TO TITLE SCREEN',          col: 0xff5252, cb: () => this.scene.start('MenuScene') },
    ];
    opts.forEach((o) => {
      const r = this.add.rectangle(GAME_W / 2, o.y, 350, 36, 0x091b2e).setStrokeStyle(1.6, o.col).setInteractive({ useHandCursor: true });
      const t = this.add.text(GAME_W / 2, o.y, o.lbl, {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold', color: '#e8f4f8',
      }).setOrigin(0.5);
      r.on('pointerdown', o.cb);
      c.add([r, t]);
    });
    this._overlay = c;
  }

  _handleEscEndRun() {
    if (!this._escArmed) {
      this._escArmed = true;
      this._setFeedback('Press [ESC] again to END RUN & record High Score Initials (or [P] for Pause Menu).', '#ffab00');
      this.time.delayedCall(3500, () => { this._escArmed = false; });
      return;
    }
    this._escArmed = false;
    this._openInitialsEntry();
  }

  _openInitialsEntry() {
    this._closeOverlay();
    this._overlayKind = 'initials';
    const mm = this.registry.get('musicManager');
    if (mm) mm.playTrack('hi-entry-bgm');

    const prof = saveManager.getActive();
    const runScore = this._mode === 'ENDLESS'
      ? Math.max(this._endlessScore, 100)
      : Math.max(250, prof.completed.length * 350 + saveManager.totalStars() * 120);
    this._pendingScore = runScore;
    this._pendingStreak = this._mode === 'ENDLESS' ? this._endlessStreak : prof.completed.length;
    const defInit = (prof.callsign || 'DPS').replace(/[^A-Z]/g, '').padEnd(3, 'A').slice(0, 3);
    this._initChars = [defInit[0] || 'D', defInit[1] || 'P', defInit[2] || 'S'];
    this._initCursor = 0;

    const c = this.add.container(0, 0).setDepth(75);
    c.add(this.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, 0x01040b, 0.92).setInteractive());
    c.add(this.add.rectangle(GAME_W / 2, 315, 620, 360, 0x061020, 0.98).setStrokeStyle(2.5, 0xffab00));
    c.add(this.add.text(GAME_W / 2, 174, 'RECORD RESEARCHER INITIALS — HIGH SCORES HALL', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '16px', fontStyle: 'bold', color: '#ffab00',
    }).setOrigin(0.5));
    c.add(this.add.text(GAME_W / 2, 214, `FINAL SCORE: ${runScore.toLocaleString()}   ·   ${this._mode === 'ENDLESS' ? `STREAK ${this._pendingStreak}×` : `${prof.completed.length}/72 SOLVED`}`, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '14px', fontStyle: 'bold', color: '#00e676',
    }).setOrigin(0.5));

    this._initSlots = [];
    for (let i = 0; i < 3; i++) {
      const sx = GAME_W / 2 + (i - 1) * 86;
      const box = this.add.rectangle(sx, 294, 64, 74, 0x0a1e33).setStrokeStyle(2.5, i === 0 ? 0xffea00 : 0x264866);
      const ch = this.add.text(sx, 294, this._initChars[i], {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '38px', fontStyle: 'bold', color: '#ffffff',
      }).setOrigin(0.5);
      c.add([box, ch]);
      this._initSlots.push({ box, ch });
    }

    c.add(this.add.text(GAME_W / 2, 362, 'Type A–Z or use [↑/↓] + [←/→]   ·   [ENTER] Submit to Hall', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', color: '#8ab4c9',
    }).setOrigin(0.5));

    const sb = this.add.rectangle(GAME_W / 2 - 105, 422, 190, 38, 0x082a1c).setStrokeStyle(2, 0x00e676).setInteractive({ useHandCursor: true });
    const st = this.add.text(GAME_W / 2 - 105, 422, 'SUBMIT SCORE [ENTER]', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold', color: '#00e676',
    }).setOrigin(0.5);
    sb.on('pointerdown', () => this._submitInitials());

    const tb = this.add.rectangle(GAME_W / 2 + 105, 422, 190, 38, 0x1a1426).setStrokeStyle(1.6, 0x00e5ff).setInteractive({ useHandCursor: true });
    const tt = this.add.text(GAME_W / 2 + 105, 422, 'SKIP → TITLE [ESC]', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold', color: '#00e5ff',
    }).setOrigin(0.5);
    tb.on('pointerdown', () => this.scene.start('MenuScene'));

    c.add([sb, st, tb, tt]);
    this._overlay = c;
  }

  _handleInitialsKey(ev) {
    if (ev.code === 'Escape') { this.scene.start('MenuScene'); return; }
    if (ev.code === 'Enter' || ev.code === 'Space') { this._submitInitials(); return; }
    if (ev.code === 'ArrowLeft') this._initCursor = (this._initCursor + 2) % 3;
    else if (ev.code === 'ArrowRight') this._initCursor = (this._initCursor + 1) % 3;
    else if (ev.code === 'ArrowUp' || ev.code === 'ArrowDown') {
      const code = this._initChars[this._initCursor].charCodeAt(0) - 65;
      const next = (code + (ev.code === 'ArrowUp' ? 1 : 25)) % 26;
      this._initChars[this._initCursor] = String.fromCharCode(65 + next);
    } else if (/^[a-zA-Z]$/.test(ev.key)) {
      this._initChars[this._initCursor] = ev.key.toUpperCase();
      this._initCursor = Math.min(2, this._initCursor + 1);
    } else if (ev.code === 'Backspace') {
      this._initCursor = Math.max(0, this._initCursor - 1);
    }
    this._initSlots.forEach((s, i) => {
      s.ch.setText(this._initChars[i]);
      s.box.setStrokeStyle(2.5, i === this._initCursor ? 0xffea00 : 0x264866);
    });
  }

  _submitInitials() {
    const initials = this._initChars.join('');
    const act = ACTS.find((a) => a.id === this._level.act);
    leaderboard.submit(initials, this._pendingScore, this._pendingStreak, act ? act.roman : 'LAB', this._mode === 'ENDLESS' ? 'ENDLESS' : 'CAMPAIGN');
    this.scene.start('SplashScene', { page: 1 });
  }

  _closeOverlay() {
    if (this._overlay) { this._overlay.destroy(true); this._overlay = null; }
    this._overlayKind = null;
  }

  _setFeedback(msg, color = '#ffea00') {
    if (this._feedbackTxt && this._feedbackTxt.active) {
      this._feedbackTxt.setText(msg).setColor(color);
    }
  }

  _redrawStage() {
    this._stageGfx.clear();
    this._dynLabels.forEach((l) => { if (l && l.active) l.destroy(); });
    this._dynLabels = [];

    const sum = this._currentBenchSummary();
    const benchX = 430, benchY = 310;

    // Draw Molecule in its authentic chemistry geometry!
    if (this._mode === 'TETRA_3D' || this._mode === 'ENDLESS') {
      drawTetraMolecule(this._stageGfx, this._dynLabels, this, benchX, benchY, this._atoms, {
        bondLen: 92, showCip: this._showCip, depth: 18,
      });
    } else if (this._mode === 'ALKENE_EZ') {
      drawAlkeneMolecule(this._stageGfx, this._dynLabels, this, benchX, benchY, this._alkene, { showCip: this._showCip });
    } else if (this._mode === 'SQUARE_PLANAR') {
      drawSquarePlanarMolecule(this._stageGfx, this._dynLabels, this, benchX, benchY, this._sq);
    } else if (this._mode === 'DUAL_CENTER') {
      drawDualCenterMolecule(this._stageGfx, this._dynLabels, this, benchX, benchY, this._dual, {
        activeCenter: this._activeCenter, showCip: this._showCip,
      });
    } else if (this._mode === 'CONFORMER_CHAIR') {
      drawChairMolecule(this._stageGfx, this._dynLabels, this, benchX, benchY, this._chair);
    }

    // Draw Named Real-Chemistry Beamline Gates
    drawBeamlineGates(this._stageGfx, this._dynLabels, this, 550, 1050, 310, this._gates, this._mode);

    // Receptor Dock Readout (right side, no spoiler!)
    this._stageGfx.lineStyle(2.4, 0x00e676, 0.85);
    this._stageGfx.strokeCircle(1152, 310, 68);
    this._dynLabels.push(this.add.text(1152, 224, 'CHIRAL RECEPTOR', {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '11px', fontStyle: 'bold', color: '#00e676',
    }).setOrigin(0.5).setDepth(20));
    this._dynLabels.push(this.add.text(1152, 310, sum.wantLabel, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '16px', fontStyle: 'bold', color: '#ffffff',
      stroke: '#020710', strokeThickness: 4,
    }).setOrigin(0.5).setDepth(22));
    if (this._checkCharge) {
      this._dynLabels.push(this.add.text(1152, 396, this._chargeDisplay(this._lockCharge), {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '10.5px', fontStyle: 'bold',
        color: '#ffab00', backgroundColor: '#1a1204', padding: { x: 6, y: 2 },
      }).setOrigin(0.5).setDepth(22));
    }

    // Update Left Telemetry Panel (purely informative, ZERO auto-spoiler!)
    this._sideCompound.setText(this._compoundLabel);
    const benchLines = [
      'ON BENCH NOW:',
      `  Stereo : ${sum.label}`,
      `  [α]_D  : ${sum.optStr}`,
    ];
    if (this._checkCharge) benchLines.push(`  State  : ${this._chargeDisplay(this._charge)}`);
    this._sideBenchBox.setText(benchLines.join('\n'));

    const targetLines = [
      'RECEPTOR LOCK TARGET:',
      `  Needs  : ${sum.wantLabel}`,
      this._checkCharge ? `  State  : ${this._chargeDisplay(this._lockCharge)}` : '  State  : Any (Neutral)',
      `  Gates  : ${this._gates.length ? this._gates.length + ' unit op(s)' : 'Direct Bench'}`,
    ];
    this._sideTargetBox.setText(targetLines.join('\n'));

    const briefLines = this._mode === 'ENDLESS' && this._currentCompoundObj
      ? [
          `${this._currentCompoundObj.iupac}`,
          `Discovered: ${this._currentCompoundObj.discovered}`,
          '',
          this._currentCompoundObj.significance,
        ]
      : (this._level.narrative || []);
    this._sideBrief.setText(briefLines.join('\n'));

    // Top-right HUD stats
    if (this._mode === 'ENDLESS') {
      this._hudRightTxt.setText(`SCORE: ${this._endlessScore}   ·   STREAK: ${this._endlessStreak}×   ·   ROUND #${this._endlessRound}`);
    } else {
      this._hudRightTxt.setText(`MOVES: ${this._moves} / PAR ${this._level.parMoves || 3}   ·   MODE: ${this._mode}`);
    }
  }

  update(_t, dt) {
    if (this._overlay || this._animating || this._solved) return;
    const step = Math.min(0.05, dt / 1000);

    // Smooth keyboard 3D rotation
    let dYaw = 0, dPitch = 0;
    if (this._cursors.left.isDown || this._keys.A.isDown) dYaw -= 1.8 * step;
    if (this._cursors.right.isDown || this._keys.D.isDown) dYaw += 1.8 * step;
    if (this._cursors.up.isDown || this._keys.W.isDown) dPitch -= 1.8 * step;
    if (this._cursors.down.isDown || this._keys.S.isDown) dPitch += 1.8 * step;
    if (dYaw || dPitch) this._rotateActive(dYaw, dPitch);

    // Level 3 Thalidomide in-vivo racemization stability countdown!
    if (this._level.urgency && this._urgTxt) {
      this._urgencyLeft = Math.max(0, this._urgencyLeft - step);
      const pct = Math.round((this._urgencyLeft / 35.0) * 100);
      this._urgTxt.setText(`⏱ IN VIVO RACEMIZATION STABILITY: ${pct}% (${this._urgencyLeft.toFixed(1)}s)`);
      if (this._urgencyLeft <= 0) {
        this._urgencyLeft = 35.0;
        invertTetra3D(this._atoms);
        this._setFeedback('RACEMIZATION EVENT! Thermal enolization flipped stereochemistry — verify hand before sending!', '#ff5252');
        this._redrawStage();
      }
    }
  }
}
