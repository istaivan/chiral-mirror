// live/scenes/SplashScene.js — Rider-of-the-Nine-Planes Spec 12-Page Clickable-Dot Briefing Deck
import Phaser from 'phaser';
import { COLORS, GAME_W, GAME_H } from '../config.js';
import { VERSION, BUILD_DATE } from '../version.js';
import { leaderboard } from '../leaderboard.js';
import { TALLY_TOTAL_LINES } from '../linecount.js';
import { CHIRAL } from '../chiral-wasm.js';

const TOTAL_PAGES = 12;

const PAGES = [
  {
    title: '01 / 12  ·  COMMAND REFERENCE',
    accent: '#00e5ff',
    lines: [
      'Snappy 1-screen laboratory controls — learn real stereochemistry at arcade pace:',
      '',
      '  [ ← / → ] or [ A / D ] or Drag   Smooth 3D SO(3) rotation (NEVER changes (R) ↔ (S)!)',
      '  [ ↑ / ↓ ] or [ W / S ]           Tilt 3D molecule pitch to inspect wedges & dashes',
      '  [ Q ]                            Invert stereocenter / Flip (E)↔(Z) / CIS↔TRANS / Chair Ring-Flip',
      '  [ Z ]                            Step pH Buffer (pH 2 [+1] / pH 7 [0] / pH 11 [−1]) or Metal Redox',
      '  [ TAB ]                          Switch active carbon (C2 ↔ C3) on Dual-Center levels',
      '  [ I ]                            Toggle IUPAC CIP Priority Ring (1 → 2 → 3 → 4)',
      '  [ SPACE ]                        Launch molecule down the Reaction Beamline',
      '  [ H ]  Lab Notebook Trace        [ C ]  Scientist Dossier & Historical Codex',
      '  [ P ]  Pause Menu                [ ESC ] End Run → Initials Entry → Title',
      '  [ [ / M / ] ]                    Previous / Shuffle / Next Track (39 tracks)',
    ],
  },
  {
    title: '02 / 12  ·  HIGH SCORES HALL (RACEMIC RESOLUTION)',
    accent: '#ffab00',
    isLeaderboard: true,
  },
  {
    title: '03 / 12  ·  REAL IUPAC CAHN–INGOLD–PRELOG (CIP) PRIORITY',
    accent: '#00e676',
    lines: [
      'Every stereocenter in v3.00 obeys the authentic IUPAC 2013 Blue Book sequence rules:',
      '',
      '  RULE 1 (Atomic Number Z):  Heavier directly bonded atom wins!',
      '    Pt(78) > I(53) > Ru(44) > Br(35) > Zn(30) > Cu(29) > Co(27) > Fe(26)',
      '    > Cl(17) > SH(16) > Mg(12) > F(9) > OCH₃/OH(8) > NO₂/NH₂(7) > C(6) > H(1)',
      '',
      '  RULE 2 (Isotopic Mass):    Same Z? Heavier mass number wins:  ²H (D) > ¹H (H)!',
      '',
      '  RULE 3 (Sphere-2 First Point of Difference):  All attached via Carbon (Z=6)?',
      '    Compare the SINGLE highest-Z neighbor first (multiple bonds count ghost atoms):',
      '    −CH₂SH (S) > −CF₃ (F,F,F) > −COOH (O,O,O) > −CHO (O,O,H) > −CH₂OH (O,H,H)',
      '    > −CN (N,N,N) > −Ph (C,C,C) > −C≡CH > −R > −Et > −CH₃ (H,H,H)',
      '',
      '  FAMOUS FACT:  L-Cysteine is (R) because −CH₂SH (C→S, Z=16) outranks −COOH (C→O, Z=8)!',
    ],
  },
  {
    title: '04 / 12  ·  3D TETRAHEDRA, WEDGES & NOETHER INVARIANCE',
    accent: '#b388ff',
    lines: [
      'Real molecules are 3D tetrahedra (109.5° bond angles), never flat squares!',
      '',
      '  SOLID WEDGE (thick cyan triangle)    Bond points TOWARD you (+z).',
      '  HASHED DASH (parallel ticks)         Bond recedes AWAY from you (−z).',
      '  IN-PLANE LINE                        Bond lies in the plane of the glass.',
      '',
      '  NOETHER INVARIANCE:  Rotating in 3D applies an SO(3) matrix with det(R) = +1.',
      '  No rotation can EVER turn (R) into (S) — just as a left glove never becomes a right glove.',
      '  Sighting down C→#4 (away on a dash):  1 → 2 → 3 clockwise = (R), counter-clockwise = (S).',
      '  Press [I] anytime to illuminate CIP ranks 1→2→3→4 while you tumble the molecule!',
    ],
  },
  {
    title: '05 / 12  ·  HENDERSON–HASSELBALCH pH BUFFERS & REDOX',
    accent: '#40c4ff',
    lines: [
      'Molecular net charge is real acid-base equilibrium and transition-metal redox:',
      '',
      '  AMINO ACIDS (pH Buffer stepped with [Z]):',
      '    pH 2  (Acidic)        +1   H₃N⁺–CH(R)–COOH   (fully protonated cation)',
      '    pH 7  (Physiological)  0   H₃N⁺–CH(R)–COO⁻   (neutral zwitterion)',
      '    pH 11 (Basic)         −1   H₂N–CH(R)–COO⁻    (deprotonated carboxylate anion)',
      '',
      '  METALLOENZYME REDOX ([Z] toggles oxidation state):',
      '    Hemoglobin Iron:      Fe³⁺ (Met-Hb, oxidized +1)  ↔  Fe²⁺ (Active O₂ carrier, −1)',
      '    Copper / Ruthenium:   Cu²⁺ ↔ Cu⁺   and   Ru³⁺ ↔ Ru²⁺ catalytic cycles.',
    ],
  },
  {
    title: '06 / 12  ·  THE REACTION BEAMLINE APPARATUS',
    accent: '#ffab00',
    lines: [
      'Every gate along the beamline models a real textbook chemical unit operation:',
      '',
      '  SN2 WALDEN        Back-side nucleophilic attack — flips (R) ↔ (S) like an umbrella.',
      '  NGP RETAIN        Neighbouring Group Participation — double inversion = NET RETENTION!',
      '  HPLC (S) / (R)    Chiral stationary-phase column — passes one enantiomer, rejects the other.',
      '  ACID / BASE BUF   Steps protonation up (+1) or down (−1) along the pH ladder.',
      '  REDOX CELL        Transfers electrons across Fe³⁺/Fe²⁺, Cu²⁺/Cu⁺, or charge states.',
      '  POLARIMETER [α]≠0 Measures optical rotation — BLOCKS achiral & MESO ([α]_D = 0.0°)!',
      '',
      '  PRO TIP:  Trace multi-gate pipelines BACKWARDS from the Receptor to your Lab Bench!',
    ],
  },
  {
    title: '07 / 12  ·  SQUARE-PLANAR Pt(II) & RIGID ALKENE (E)/(Z)',
    accent: '#00e676',
    lines: [
      'Stereochemistry extends far beyond tetrahedral carbon:',
      '',
      '  SQUARE-PLANAR Pt²⁺ (Act IV — Cisplatin & Chernyaev Trans Effect):',
      '    d8 Platinum(II) locks four ligands at 90° corners of a flat square.',
      '    CIS (90° adjacent Cl ligands) crosslinks DNA cleanly; TRANS (180°) is inactive!',
      '    Press [Q] to isomerize CIS ↔ TRANS.',
      '',
      '  RIGID C=C π-BOND ALKENES (Act V — E2 Elimination, Retinal & Tamoxifen):',
      '    The π bond forbids free rotation. Rank the two groups on EACH carbon by CIP:',
      '    (Z) Zusammen = both high-priority groups on the SAME side.',
      '    (E) Entgegen = high-priority groups on OPPOSITE sides. Press [Q] to switch (E) ↔ (Z)!',
    ],
  },
  {
    title: '08 / 12  ·  CYCLOHEXANE CHAIR CONFORMERS & A-VALUES',
    accent: '#80cbc4',
    lines: [
      'Derek Barton & Odd Hassel (1969 Nobel) proved six-membered rings adopt 3D chairs:',
      '',
      '  AXIAL BONDS        Point straight up/down — colliding with 1,3-diaxial hydrogens.',
      '  EQUATORIAL BONDS   Point safely outward around the ring equator (0.0 kJ/mol clash).',
      '',
      '  REAL A-VALUE ENERGY COSTS (1,3-diaxial steric penalty ΔG°):',
      '    Phenyl (Ph)  12.0 kJ/mol    ·    Isopropyl (R-C)  9.2 kJ/mol',
      '    Methyl (CH₃)  7.3 kJ/mol    ·    Hydroxyl (OH)    3.9 kJ/mol',
      '',
      '  Press [Q] to RING-FLIP the chair — turning every axial bond equatorial and minimizing ΔG!',
    ],
  },
  {
    title: '09 / 12  ·  DUAL-CENTER DIASTEREOMERS, MESO & POLARIMETRY',
    accent: '#ff80ab',
    lines: [
      'Act VI introduces molecules with TWO linked stereocenters (C2 — C3):',
      '',
      '  Press [TAB] to switch active carbon (C2 ↔ C3) and [Q] to invert only that center!',
      '',
      '  ENANTIOMERS       Invert BOTH centers:  (2R,3R) ↔ (2S,3S).',
      '  DIASTEREOMERS     Invert ONE center:    (2R,3R) vs (2R,3S) — different melting points!',
      '',
      '  THE MESO PHENOMENON (Tartaric Acid, 2,3-Dibromobutane):',
      '    When both ends carry IDENTICAL groups and C2 = (R), C3 = (S), an internal mirror plane σ',
      '    bisects the molecule! Internal rotations cancel exactly: [α]_D = 0.0° (optically inactive).',
      '    The Polarimeter Gate rejects MESO — break σ with [TAB]+[Q] to restore optical activity!',
    ],
  },
  {
    title: '10 / 12  ·  THE ARCHIVE OF SCIENTISTS & BENEFACTORS',
    accent: '#b388ff',
    lines: [
      'Every experiment celebrates pioneers of symmetry, crystallography, and synthesis —',
      'together with the mentors, collaborators, and allies who stood beside them:',
      '',
      '  ACT I–II   Louis Pasteur, Ida Noddack, Frances Kelsey, Percy Julian, Lise Meitner,',
      '             Rosalind Franklin, Emmy Noether, Chien-Shiung Wu, Dorothy Hodgkin,',
      '             Carl Djerassi, Stephanie Kwolek, Cecilia Payne-Gaposchkin, Alice Ball,',
      '             Katharine Burr Blodgett, Chika Kuroda, Wang Zhenyi.',
      '  ACT III–IV Nettie Stevens, Hertha Ayrton, Kathleen Lonsdale, Maud Menten, Tu Youyou,',
      '             Jocelyn Bell Burnell, Chandra Prescod-Weinstein, Jennifer Doudna, Vera Rubin,',
      '             Margaret Dayhoff, Isabella Karle, Gertrude Elion, June Almeida, Alfred Werner,',
      '             Barnett Rosenberg, Hans Fischer, Ilya Chernyaev, David Keilin.',
      '  ACT V–VII  Paul Walden, Derek Barton, Dora Richardson, Saul Winstein, William Knowles,',
      '             K. Barry Sharpless, Benjamin List, David MacMillan, E.J. Corey, Ryoji Noyori.',
      '',
      '  Press [C] in ANY experiment to read the complete Scientist Dossier & Benefactors!',
    ],
  },
  {
    title: '11 / 12  ·  ENDLESS RACEMIC RESOLUTION & SCORING',
    accent: '#ff5252',
    lines: [
      'Level 73 draws endlessly from 256 verified everyday Organic Chemistry 101 stereoisomers',
      '(amino acids, sugars, citrus terpenes, culinary aromas, vitamins, and haloalkanes).',
      '',
      '  REAL WASM STREAK FORMULA (chiral_kernel.c -> cm_endless_score):',
      '    Base Points     +100 × Streak (up to 25× multiplier!)',
      '    Speed Bonus     +50 (≤3 moves)  or  +25 (≤6 moves)',
      '    No-Hint Bonus   +40 (pure deduction without opening Lab Notebook)',
      '    Gate Bonus      +30 per active reaction gate on the beamline',
      '',
      '  Press [ESC] twice during Endless Mode to lock in your score on the 3-Letter Initials Hall!',
    ],
  },
  {
    title: '12 / 12  ·  LABORATORY LEDGER & CREDITS',
    accent: '#00e5ff',
    isCredits: true,
  },
];

export class SplashScene extends Phaser.Scene {
  constructor() { super({ key: 'SplashScene' }); }

  init(data) {
    this._page = Math.max(0, Math.min(TOTAL_PAGES - 1, (data && data.page) ? data.page : 0));
  }

  create() {
    this.cameras.main.setBackgroundColor(COLORS.BG);
    const bg = this.add.graphics();
    bg.lineStyle(1, COLORS.GRID, 0.5);
    for (let x = 0; x <= GAME_W; x += 40) bg.lineBetween(x, 0, x, GAME_H);
    for (let y = 0; y <= GAME_H; y += 40) bg.lineBetween(0, y, GAME_W, y);

    this._content = this.add.container(0, 0);
    this._dots = this.add.container(0, 0);

    // Navigation chrome
    this._makeNavBtn(110, 616, 150, 34, '◀ PREV [←]', () => this._go(this._page - 1));
    this._makeNavBtn(GAME_W - 110, 616, 150, 34, 'NEXT [→] ▶', () => this._go(this._page + 1));
    this._makeNavBtn(GAME_W / 2, 616, 190, 34, 'TITLE MENU [ESC]', () => this.scene.start('MenuScene'), 0xffab00);

    this._renderPage();

    this.input.keyboard.on('keydown', (ev) => {
      if (ev.code === 'Escape') this.scene.start('MenuScene');
      else if (ev.code === 'ArrowRight' || ev.code === 'Space' || ev.code === 'KeyX' || ev.code === 'KeyD') this._go(this._page + 1);
      else if (ev.code === 'ArrowLeft' || ev.code === 'KeyA') this._go(this._page - 1);
    });
  }

  _makeNavBtn(x, y, w, h, label, cb, stroke = 0x00e5ff) {
    const r = this.add.rectangle(x, y, w, h, 0x08192c, 0.96).setStrokeStyle(1.6, stroke).setInteractive({ useHandCursor: true });
    this.add.text(x, y, label, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '12px', fontStyle: 'bold', color: '#e8f4f8',
    }).setOrigin(0.5);
    r.on('pointerdown', () => {
      const mm = this.registry.get('musicManager');
      if (mm) mm.playSfx('click');
      cb();
    });
  }

  _go(idx) {
    this._page = (idx + TOTAL_PAGES) % TOTAL_PAGES;
    this._renderPage();
  }

  _renderPage() {
    this._content.removeAll(true);
    this._dots.removeAll(true);

    const p = PAGES[this._page];
    const mm = this.registry.get('musicManager');
    if (p.isLeaderboard && mm) mm.playTrack('hi-entry-bgm');

    // Main framed plate
    this._content.add(this.add.rectangle(GAME_W / 2, 316, 1140, 500, 0x061020, 0.96)
      .setStrokeStyle(2, Phaser.Display.Color.HexStringToColor(p.accent).color, 0.9));

    this._content.add(this.add.text(98, 92, p.title, {
      fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '20px', fontStyle: 'bold', color: p.accent,
    }));

    if (p.isLeaderboard) {
      const rows = leaderboard.getAll().slice(0, 12);
      this._content.add(this.add.text(120, 138, 'RANK    INITIALS     SCORE       STREAK     SECTOR       MODE', {
        fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '13px', fontStyle: 'bold', color: '#00e5ff',
      }));
      rows.forEach((r, i) => {
        const y = 170 + i * 29;
        const col = i === 0 ? '#ffea00' : (i < 3 ? '#00e676' : '#d6eaf8');
        const line = `#${String(i + 1).padStart(2, '0')}       ${r.initials}       ${String(r.score).padStart(7, ' ')}        ${String(r.streak).padStart(3, ' ')}×      ${String(r.act || '').padEnd(10, ' ')}   ${r.mode || 'ENDLESS'}`;
        this._content.add(this.add.text(120, y, line, {
          fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '13px', color: col,
        }));
      });
    } else if (p.isCredits) {
      const lines = [
        `CHIRAL MIRROR: NOETHER'S LOGIC   ·   Version ${VERSION} (${BUILD_DATE})`,
        '',
        '  Design, Direction & Original Soundtrack   Douglas P. Stoothoff',
        '  Original Instrumental Score               32 Catalogue Releases (Kantakainen, Milostivъ,',
        '                                            Strastьnъ, SamāššEšrā, Směrěnъ, Hepta, TreDeka,',
        '                                            SebēšEšrā, ŠeššEšrā, ŠalāšEšrā, Blagъ & Věrьnъ)',
        '  Baroque Counterpoint MIDI Archive         J.S. Bach (BWV 1000, 793, 1087), H. Purcell, D. Scarlatti',
        '  Stereochemistry Engine                    Single-Source C99 Kernel (WASM + UE 5.8 C++ + JS Twin)',
        `  Active Runtime Kernel                     ${CHIRAL.source.toUpperCase()} (16 deterministic chemistry exports)`,
        `  Source Line Ledger                        ${TALLY_TOTAL_LINES > 0 ? TALLY_TOTAL_LINES.toLocaleString() : 'Verified at ship'} lines across live/, tools/, ue5/`,
        '',
        '  Dedicated to the chemists, crystallographers, and mathematicians who held fast',
        '  to the invariants of nature against the mirrors of their time.',
      ];
      lines.forEach((ln, i) => {
        this._content.add(this.add.text(104, 146 + i * 28, ln, {
          fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '13px',
          color: i === 0 ? '#00e5ff' : (ln.startsWith('  Dedicated') || ln.startsWith('  to the') ? '#ffab00' : '#d8edf5'),
        }));
      });
    } else {
      p.lines.forEach((ln, i) => {
        this._content.add(this.add.text(104, 140 + i * 31, ln, {
          fontFamily: 'Cascadia Mono, Consolas, monospace', fontSize: '13px',
          color: ln.trim().startsWith('RULE') || ln.trim().startsWith('FAMOUS') || ln.trim().startsWith('PRO TIP') || ln.trim().startsWith('NOETHER')
            ? '#ffea00' : '#d8edf5',
        }));
      });
    }

    // 12 Clickable Page Dots along top-right of the card
    for (let i = 0; i < TOTAL_PAGES; i++) {
      const dx = 824 + i * 28;
      const dy = 102;
      const active = i === this._page;
      const dot = this.add.circle(dx, dy, active ? 7 : 5, active ? 0x00e5ff : 0x20405a)
        .setStrokeStyle(1.5, active ? 0xffffff : 0x4a708a).setInteractive({ useHandCursor: true });
      dot.on('pointerdown', () => this._go(i));
      this._dots.add(dot);
    }
  }
}
